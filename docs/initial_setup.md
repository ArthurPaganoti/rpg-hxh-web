# Setup Inicial

## Pre-requisitos

- Node.js 20+
- Backend [rpg-hxh](https://github.com/ArthurPaganoti/rpg-hxh) rodando em `http://localhost:8080`

## Passos

```bash
npm install
cp .env.example .env
npm run dev
```

## Variaveis de ambiente

| Variavel | Padrao | Descricao |
|----------|--------|-----------|
| `VITE_API_URL` | `http://localhost:8080` | Base URL da API rpg-hxh |

> Vite so expoe variaveis com prefixo `VITE_`.

## Integracao com o backend

No `.env` do **backend**, configure `FRONTEND_ORIGIN=http://localhost:5173` — o SecurityConfig usa esse valor para liberar o CORS e expor o header `Authorization` (de onde o front le o JWT no login).