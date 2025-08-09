# backend/Dockerfile

FROM golang:1.20-alpine AS builder

WORKDIR /app

COPY go.mod go.sum ./

RUN go mod download

COPY . .

# 在这个“工作台”上编译我们的 Go 应用
# CGO_ENABLED=0 创建一个静态链接的二进制文件
# -o /app/main 指定编译后的输出文件为 /app/main
RUN CGO_ENABLED=0 GOOS=linux go build -o /app/main .

# 使用一个极度精简的 alpine 镜像作为我们最终的“运行环境”
FROM alpine:latest

WORKDIR /app

COPY --from=builder /app/main .

# 暴露后端 API 的 8000 端口
EXPOSE 8000

CMD ["/app/main"]
