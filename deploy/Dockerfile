# 依赖清单先复制，源码变动时可复用安装层。
FROM node:26-bookworm-slim AS build
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN npm install -g "$(node -p 'require("./package.json").packageManager')" \
    && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build && pnpm size

# 运行时只保留静态资源。此示例部署在域名根目录。
FROM nginx:alpine
ENV API_UPSTREAM=http://127.0.0.1:8080
COPY deploy/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist/ /usr/share/nginx/html/
EXPOSE 80
