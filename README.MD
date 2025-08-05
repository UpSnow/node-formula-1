# 🏎️ Formula 1 API

Este projeto é uma API simples construída com **Node.js**, **Fastify** e **TypeScript**, projetada para fornecer dados simulados sobre equipes e pilotos de Fórmula 1. É ideal para fins educativos ou como base para projetos que lidam com consumo de APIs REST.

## 🚀 Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Fastify](https://www.fastify.io/)
- [TypeScript](https://www.typescriptlang.org/)
- [tsx](https://github.com/esbuild-kit/tsx) – Execução direta de arquivos TS com suporte a `.env`
- [tsup](https://tsup.egoist.dev/) – Bundler moderno para TypeScript
- [@fastify/cors](https://github.com/fastify/fastify-cors) – Middleware CORS para Fastify


## 📜 Endpoints Disponíveis

| Método | Rota         | Descrição                      |
|--------|--------------|---------------------------------|
| GET    | `/teams`     | Retorna a lista de equipes      |
| GET    | `/drivers`   | Retorna a lista de pilotos      |
| GET	 |`/drivers/:id`| Retorna os dados de um piloto específico|

> Os dados são simulados (mockados) em arquivos `.ts` dentro da pasta `repository`.

## 📦 Scripts Disponíveis

| Script              | Descrição                                                       |
|---------------------| -----------------------------------------------------------------|
| `npm run start:dev` | Inicia o servidor em modo desenvolvimento                       |
| `npm run start:watch` | Inicia o servidor com hot-reload                                |
| `npm run dist`      | Gera a versão empacotada da aplicação usando o `tsup`           |
| `npm run start:dist`| Compila e executa a versão de produção (`dist`)                 |

## ✅ Pré-requisitos

- Node.js 18+
- npm 

## 🔧 Instalação e Execução

```bash
git clone 
cd formula-1
npm install


