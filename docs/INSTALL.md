# 安装与运行指南

## 环境要求

- JDK 17+
- Maven 3.8.8（项目自带 `mvnw` wrapper，无需单独安装）
- Node.js 20.20.2
- pnpm 10.13.1（可通过 `corepack enable && corepack prepare pnpm@10.13.1 --activate` 启用）

## 从源码运行

```bash
# 后端
cd fullstack-demo/backend
sh ./mvnw -B spring-boot:run     # Windows: mvnw.cmd spring-boot:run

# 前端（另开终端）
cd fullstack-demo/frontend
pnpm install --frozen-lockfile
pnpm run dev
```

后端监听 `http://localhost:8080`，前端开发服务器默认监听 `http://localhost:3000`，
并将 `/api` 代理到后端。

## 构建与运行制品

```bash
cd fullstack-demo/backend && sh ./mvnw -B clean package
java -jar target/demo-backend-0.0.1-SNAPSHOT.jar

cd ../frontend && pnpm install --frozen-lockfile && pnpm run build
# 静态产物位于 dist/，需由支持 /api 反向代理的静态服务器托管
```

## 运行测试

```bash
cd fullstack-demo/backend && sh ./mvnw -B test
cd ../frontend && pnpm test
```
