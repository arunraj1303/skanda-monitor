#!/bin/bash
FROM --platform=linux/x86-64 node:lts-hydrogen
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
COPY ./package.json /app/
COPY ./yarn.lock /app/
RUN yarn
COPY . /app
RUN yarn build
EXPOSE 7080
CMD ["yarn", "start"]
    
