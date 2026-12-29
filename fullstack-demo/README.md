# 全栈 Demo 项目

一个简单的前后端分离 Demo 项目，展示 Spring Boot 后端与 Node.js/React 前端的集成。

## 技术栈

### 后端
- Spring Boot 3.2
- Spring Data JPA
- H2 内存数据库
- RESTful API

### 前端
- React 18
- Vite 5
- Axios
- pnpm 10.13.1
- 现代 CSS

### 版本基线
- JDK 17 / Maven 3.8.8（通过项目自带的 `mvnw` wrapper 锁定）
- Node.js 20.20.2 / pnpm 10.13.1（`package.json` 中 `engines.node=20.x`、`packageManager=pnpm@10.13.1`）

## 项目结构

```
fullstack-demo/
├── backend/          # Spring Boot 后端
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/example/demo/
│   │       │       ├── DemoBackendApplication.java
│   │       │       ├── controller/
│   │       │       ├── service/
│   │       │       ├── repository/
│   │       │       ├── model/
│   │       │       └── config/
│   │       └── resources/
│   │           └── application.properties
│   ├── pom.xml
│   ├── mvnw / mvnw.cmd
│   └── .mvn/wrapper/maven-wrapper.properties
├── frontend/         # React 前端
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── pnpm-lock.yaml
│   └── vite.config.js
└── README.md
```

## 快速开始

### 前置要求
- Java 17+
- Maven 3.8.8（项目自带 `mvnw` wrapper，无需单独安装 Maven）
- Node.js 20.20.2
- pnpm 10.13.1（推荐通过 `corepack enable && corepack prepare pnpm@10.13.1 --activate` 启用）

### 启动后端

```bash
cd backend
./mvnw spring-boot:run    # Windows: mvnw.cmd spring-boot:run
```

后端将在 http://localhost:8080 启动

### 启动前端

```bash
cd frontend
pnpm install
pnpm run dev
```

前端将在 http://localhost:3000 启动

## API 接口

### 用户管理

- `GET /api/users` - 获取所有用户
- `GET /api/users/{id}` - 获取单个用户
- `POST /api/users` - 创建用户
- `PUT /api/users/{id}` - 更新用户
- `DELETE /api/users/{id}` - 删除用户
- `GET /api/users/health` - 健康检查

### 示例请求

创建用户：
```bash
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"张三","email":"zhangsan@example.com","phone":"13800138000"}'
```

## 功能特性

✅ 用户列表展示  
✅ 创建新用户  
✅ 编辑用户信息  
✅ 删除用户  
✅ 错误处理  
✅ 响应式设计  
✅ CORS 跨域支持  
✅ Vite 开发代理  

## 开发说明

### 数据库

项目使用 H2 内存数据库，适合开发和演示。生产环境请替换为持久化数据库（如 MySQL、PostgreSQL）。

访问 H2 Console：http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:demo`
- 用户名: `sa`
- 密码: （空）

### CORS 配置

后端已配置 CORS 支持，允许来自任何源的请求。生产环境请根据实际需求调整 `CorsConfig.java` 中的配置。

### 前端代理

开发环境下，Vite 配置了代理将 `/api` 请求转发到后端，避免 CORS 问题。生产部署时需要配置反向代理或使用环境变量。

## 构建生产版本

### 后端
```bash
cd backend
./mvnw clean package    # Windows: mvnw.cmd clean package
java -jar target/demo-backend-0.0.1-SNAPSHOT.jar
```

### 前端
```bash
cd frontend
pnpm install --frozen-lockfile
pnpm run build
# 构建产物在 dist/ 目录
```

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！