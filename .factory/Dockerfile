# O ambiente em que a Factory trabalha neste repositório. Não é um Dockerfile de produção.
# O Debian 13 traz o git 2.47, que a Factory aceita.
FROM debian:trixie-slim

# O que a Factory precisa: bash e git. docker.io e docker-cli são para testes que sobem containers.
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      bash ca-certificates curl docker-cli docker.io git xz-utils \
 && rm -rf /var/lib/apt/lists/*

# O que o projeto precisa, na versão dele. Exemplo com Node; troque pelo que o seu usa.
ENV NODE_VERSION=24.15.0
RUN curl -fsSL "https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-x64.tar.xz" \
  | tar -xJ --no-same-owner -C /usr/local --strip-components=1
