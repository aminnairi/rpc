# rpc

Mono repository for `@aminnairi/rpc` and related packages.

## Packages

| Package                                      | Description                              |
| -------------------------------------------- | ---------------------------------------- |
| [`@aminnairi/rpc`](./packages/rpc)           | RPC implementation written in TypeScript |
| [`@aminnairi/rpc-node`](./packages/rpc-node) | Node.js adapter for `@aminnairi/rpc`     |
| [`@aminnairi/rpc-web`](./packages/rpc-web)   | Web adapter for `@aminnairi/rpc`         |

## Examples

| Path                              | Description  |
| --------------------------------- | ------------ |
| [`example/node`](./examples/node) | Node example |
| [`example/web`](./examples/web)   | Web example  |

## Development

### Requirements

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/)
- [NPM](https://www.npmjs.com/)

### Clone

```bash
git clone https://github.com/aminnairi/rpc
cd rpc
```

### Node modules installation

```bash
npm i
```

### Start the development build for the `@aminnairi/rpc` package

```bash
npm -w packages/rpc run dev
```

### Start the development build for the `@aminnairi/rpc-node` package

```bash
npm -w packages/rpc-node run dev
```

### Start the development build for the `@aminnairi/rpc-web` package

```bash
npm -w packages/rpc-web run dev
```

### Run the node example

```bash
npm -w examples/node run dev
```

### Run the web example

```bash
npm -w examples/web run dev
```

### Build the `@aminnairi/rpc` package

```bash
npm -w packages/rpc run build
```

### Build the `@aminnairi/rpc-node` package

```bash
npm -w packages/rpc-node run build
```

### Build the `@aminnairi/rpc-web` package

```bash
npm -w packages/rpc-web run build
```
