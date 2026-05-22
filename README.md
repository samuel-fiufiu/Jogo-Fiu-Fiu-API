# Backend do jogo

API Node.js + PostgreSQL para:

- criar conta
- fazer login
- salvar a melhor pontuacao por usuario
- entregar o ranking global

## Endpoints

- `POST ![1779389573229](image/README/1779389573229.png)`
- `POST /api/auth/login`
- `GET /api/users/profile`
- `POST /api/users/update-score`
- `GET /api/users/leaderboard?limit=5`
- `GET /api/health`

## Banco

Rode o schema em `backend/schema.sql` ou execute:

```bash
cd backend
npm run migrate
```

## Ambiente

Crie `backend/.env` com:

```env
DATABASE_URL=postgres://USER:PASSWORD@HOST/DB?sslmode=require
JWT_SECRET=troque-por-uma-chave-forte
PORT=3000
NODE_ENV=development
```

## Executar

```bash
cd backend
npm install
npm run dev
```

## Deploy no Fly.io

Esta pasta ja esta preparada para deploy no Fly.

Arquivos adicionados para isso:

- `Dockerfile`
- `fly.toml`
- `.dockerignore`

Fluxo recomendado:

```bash
cd backend
fly launch --no-deploy
fly secrets set DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require"
fly secrets set JWT_SECRET="troque-por-uma-chave-forte"
fly deploy
```

Notas:

- rode os comandos dentro da pasta `backend`
- troque o valor `app` em `fly.toml` por um nome unico
- o Fly vai executar `npm run migrate` antes de publicar
- nao envie o arquivo `.env` para producao
- a checagem de saude usa `GET /api/health`

## Integracao Godot

O cliente usa `http://localhost:3000/api` por padrao no singleton [GameSession.gd](/C:/Users/devfi/Documents/Games/jogo-fiu-fiu/Scripts/GameSession.gd).
