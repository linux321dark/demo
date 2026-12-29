#!/usr/bin/env bash
# 开源合规扫描：发布材料齐备性、开源内容边界、敏感信息、第三方许可证清单与传染性依赖拦截
# 用法：bash scripts/compliance-scan.sh backend|frontend
set -euo pipefail

MODE="${1:-all}"
ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
cd "$ROOT"
mkdir -p compliance
REPORT="compliance/report-${MODE}.md"
: > "$REPORT"

log() { echo "$*" | tee -a "$REPORT"; }
fail() { echo "[FAIL] $*" | tee -a "$REPORT"; exit 1; }

log "# 合规扫描报告 (${MODE})"
log ""

# 1. 发布材料齐备性：README、安装文档、NOTICE、贡献指南、许可证声明
log "## 1. 发布材料"
MISSING=()
for f in README.md LICENSE NOTICE CONTRIBUTING.md docs/INSTALL.md fullstack-demo/README.md; do
  if [ -f "$f" ]; then
    log "- OK  $f"
  else
    MISSING+=("$f")
    log "- MISSING  $f"
  fi
done
[ "${#MISSING[@]}" -eq 0 ] || fail "缺少发布材料: ${MISSING[*]}"
log ""

# 2. 开源内容边界：不得包含需求文档、设计文档、测试案例等非开源材料
log "## 2. 开源内容边界"
BAD_DOCS="$(git ls-files | grep -Ei '\.(docx|pdf|xlsx|pptx)$|(^|/)(specs|requirements|test-cases|design-docs)/' || true)"
[ -z "$BAD_DOCS" ] || fail "仓库包含非开源范围文档: $BAD_DOCS"
BAD_ARTIFACTS="$(find fullstack-demo/backend/target fullstack-demo/frontend/dist -type f \( -iname '*.docx' -o -iname '*.pdf' -o -iname '*.xlsx' -o -iname '*.pptx' \) 2>/dev/null || true)"
[ -z "$BAD_ARTIFACTS" ] || fail "构建产物包含非开源范围文档: $BAD_ARTIFACTS"
log "- OK  未发现需求/设计/测试案例文档或非开源附件"
log ""

# 3. 敏感信息与令牌泄露检查
log "## 3. 敏感信息检查"
SECRET_HITS="$(git ls-files -z | xargs -0 grep -Il -E 'ARTIFACT-TOKEN|NpmToken\.|ghp_[A-Za-z0-9]{20,}|github_pat_|-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----|spring\.datasource\.password=[^[:space:]]+' --exclude=compliance-scan.sh --exclude=LICENSE 2>/dev/null || true)"
[ -z "$SECRET_HITS" ] || fail "检测到疑似敏感信息: $SECRET_HITS"
log "- OK  未发现令牌、私钥或明文密码"
log ""

# 4. 第三方依赖许可证清单与传染性依赖检查
log "## 4. 许可证合规"
case "$MODE" in
  backend)
    TP="fullstack-demo/backend/target/generated-sources/license/THIRD-PARTY.txt"
    [ -f "$TP" ] || fail "缺少 Maven 第三方依赖清单: $TP（请先执行 license-maven-plugin:add-third-party）"
    awk '/^ *\(/ {
      line=$0; sub(/^ */, "", line)
      while (match(line, /^\([^)]*\)/)) {
        print substr(line, 2, RLENGTH-2)
        line=substr(line, RLENGTH+1); sub(/^ */, "", line)
      }
    }' "$TP" | sort -u > compliance/backend-licenses.txt
    cp compliance/backend-licenses.txt compliance/license-inventory.md
    ;;
  frontend)
    JSON="$(cd fullstack-demo/frontend && corepack pnpm licenses list --json)"
    echo "$JSON" | grep -E '^  "[^"]+"' | sed 's/^  "//;s/": \[//' | sort -u > compliance/frontend-licenses.txt
    cp compliance/frontend-licenses.txt compliance/license-inventory.md
    ;;
  *)
    fail "未知模式: $MODE（仅支持 backend / frontend）"
    ;;
esac

FORBIDDEN="$(grep -Ei 'agpl|sspl|affero|gpl' "compliance/${MODE}-licenses.txt" | grep -Evi 'lesser|lgpl|w/ cpe|classpath exception' || true)"
[ -z "$FORBIDDEN" ] || fail "检测到传染性许可证（GPL/AGPL/SSPL）: $FORBIDDEN"
WARN="$(grep -Ei 'lesser|lgpl|w/ cpe|classpath exception' compliance/license-inventory.md || true)"
if [ -n "$WARN" ]; then
  log "- WARN 需人工复核的弱传染性/带例外许可证（未阻断）: $WARN"
fi
log "- OK  未发现纯 GPL/AGPL/SSPL 等强传染性依赖"
log ""
log "许可证清单："
sed 's/^/- /' compliance/license-inventory.md
log ""
log "## 结论"
log "PASS"
