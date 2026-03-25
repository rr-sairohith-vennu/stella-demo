# syntax = docker/dockerfile:1.0-experimental

# placeholder for dependabot to check new version of alpine
# NOTICE: please manually update the alpine version in node image tag below when dependabot detects new version
FROM public.ecr.aws/docker/library/alpine:3.22.1 AS detector

# install npm packages
FROM public.ecr.aws/docker/library/node:20.19.2-alpine3.22 AS installer
RUN mkdir -p /app
WORKDIR /app
COPY ./.yarnrc.yml .
COPY ./package.json .
COPY ./yarn.lock .
RUN corepack enable
RUN yarn install --immutable

# start app
FROM installer
ENV HOST 0.0.0.0
WORKDIR /app
COPY ./ .
EXPOSE 3000
EXPOSE 3001
CMD ["yarn", "dev"]
