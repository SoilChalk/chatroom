# frontend/Dockerfile

# 使用一个轻量级的 Node.js 官方镜像作为基础镜像
FROM node:18-alpine

# 在容器内部创建一个 /app 文件夹作为我们应用的工作目录
WORKDIR /app

# 复制 package.json 和 package-lock.json (如果存在)
# 这一步是为了利用 Docker 的层缓存机制。只要这两个文件没变，Docker 就不会重新安装依赖，从而加快后续构建速度。
COPY package*.json ./

# 安装项目依赖。
# 如果您使用 yarn，可以将 "RUN npm install" 改为 "RUN yarn install"
RUN npm install

# 将当前目录下的所有剩余文件（前端项目的源代码）复制到工作目录 /app
COPY . .

# 暴露容器的 3000 端口，这是 React 开发服务器的默认端口
EXPOSE 3000

# 设置容器启动时要执行的默认命令
# "npm start" 是 create-react-app 等脚手架启动开发服务器的通用命令
CMD ["npm", "start"]
