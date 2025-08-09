# Xlab 实时聊天室项目

## 项目概述

本项目是一个功能完善的、实时的、基于 Web 的多人聊天应用。旨在综合运用 Xlab 内训课程中所学的各项前后端技术，构建一个符合现代化标准的单页应用 (SPA)。

## 技术栈

本项目严格遵循内训的强制技术要求进行开发。

### 前端 (Frontend)

*   **框架**: React (v18.2.0)
*   **语言**: TypeScript
*   **状态管理**: React Hooks
*   **数据请求**: SWR
*   **构建工具**: Create React App (react-scripts)
*   **包管理器**: npm

### 后端 (Backend)

*   **语言**: Go (v1.20)
*   **数据库**: PostgreSQL
*   **数据访问**: GORM
*   **实时通信**: WebSocket
*   **包管理器**: Go Modules

### 部署 (Deployment)

*   **容器化**: Docker
*   **编排**: Docker Compose

## 如何运行

在运行本项目前，请确保您的系统中已安装 **Docker** 和 **Docker Compose**。

1.  **克隆或下载项目**到您的本地。
2.  **进入项目根目录**:
    ```bash
    cd path/to/chatroom
    ```
3.  **使用 Docker Compose 构建并启动所有服务**:
    ```bash
    docker-compose up --build
    ```
    *   `--build` 参数会强制 Docker 重新构建镜像，确保应用最新代码。
    *   首次运行会花费一些时间，因为 Docker 需要下载基础镜像并安装所有前后端依赖。

4.  **访问应用**:
    *   **前端界面**: [http://localhost:3000](http://localhost:3000)
    *   **后端 API**: `http://localhost:8000`

## 项目结构

```
chatroom/
|-- docker-compose.yml  # Docker 编排文件
|-- README.md           # 项目说明文档
|-- backend/            # 后端 Go 代码
|   |-- Dockerfile
|   |-- go.mod
|   `-- ...
`-- frontend/           # 前端 React & TypeScript 代码
    |-- Dockerfile
    |-- package.json
    |-- tsconfig.json
    |-- public/
    `-- src/
```
