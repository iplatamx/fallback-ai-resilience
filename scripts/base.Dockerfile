FROM node:24-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl gpg fonts-liberation \
    && curl -fsSL https://packages.microsoft.com/keys/microsoft.asc -o /tmp/microsoft.asc \
    && gpg --dearmor -o /usr/share/keyrings/edge.gpg /tmp/microsoft.asc \
    && chmod 644 /usr/share/keyrings/edge.gpg \
    && echo 'deb [arch=amd64 signed-by=/usr/share/keyrings/edge.gpg] https://packages.microsoft.com/repos/edge stable main' > /etc/apt/sources.list.d/edge.list \
    && apt-get update && apt-get install -y --no-install-recommends microsoft-edge-stable \
    && test -x /opt/microsoft/msedge/msedge \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /opt/editor
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund --cache=/opt/npm-cache \
    && rm -rf node_modules
