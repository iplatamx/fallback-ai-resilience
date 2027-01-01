# Base local aprobada con Node 24, Edge estable y cach? npm Linux en /opt/npm-cache.
FROM fallback-edge-base:local
USER root
WORKDIR /tmp/editor
COPY package.json package-lock.json ./
RUN --network=none npm ci --ignore-scripts --offline --cache=/opt/npm-cache --no-audit --no-fund \
    && mkdir -p /opt/editor scripts \
    && cp package-lock.json /opt/editor/ \
    && chown -R 1000:1000 /tmp/editor
USER 1000:1000
