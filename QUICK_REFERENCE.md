# ⚡ Quick Reference - Cheat Sheet

## 🔧 Comandos Essenciais

```bash
# Backend - Setup
cd backend
npm install              # Instalar dependências
npm run migrate          # Criar tabelas no banco
npm run dev             # Rodar servidor

# Backend - Verificar
curl http://localhost:3000/api/health
```

## 📋 Variáveis de Ambiente (.env)

```env
DATABASE_URL=postgresql://user:pass@ep-xxx.neon.tech/dbname?sslmode=require
JWT_SECRET=chave_super_segura_aqui
PORT=3000
NODE_ENV=development
```

## 🔌 Endpoints Rápidos

| Método | URL | Descrição |
|--------|-----|-----------|
| POST | `/api/auth/signup` | Criar conta |
| POST | `/api/auth/login` | Fazer login |
| GET | `/api/users/profile` | Perfil (token) |
| POST | `/api/users/update-score` | Score (token) |
| GET | `/api/users/leaderboard` | Ranking |

## 📝 Request/Response Exemplos

**Login:**
```json
// Request
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "senha123"
}

// Response
{
  "success": true,
  "token": "eyJ...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "nickname": "username",
    "full_name": "Full Name",
    "high_score": 0
  }
}
```

**Signup:**
```json
// Request
POST /api/auth/signup
{
  "email": "user@example.com",
  "phone": "+55 11 99999-9999",
  "full_name": "Full Name",
  "nickname": "username",
  "password": "senha123"
}

// Response (igual ao login)
```

## 🎮 GDScript Rápido

```gdscript
var api = GameBackendAPI.new()
add_child(api)

# Login
api.login("email@example.com", "senha")
api.login_completed.connect(_on_login)

# Signup
api.signup(email, phone, name, nickname, pass)
api.signup_completed.connect(_on_signup)

# Score
api.update_score(1500)
api.score_updated.connect(_on_score)

# Leaderboard
api.get_leaderboard(10)
api.leaderboard_loaded.connect(_on_leaderboard)

# Check if logged in
if api.is_logged_in():
    print("Usuário logado!")
```

## 🗄️ Schema Banco de Dados

```sql
users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  full_name VARCHAR(255),
  nickname VARCHAR(100) UNIQUE,
  password_hash VARCHAR(255),
  high_score INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
)
```

## 🔐 Headers

```
Authorization: Bearer {token}
Content-Type: application/json
```

## 🐛 Erros Comuns

| Erro | Solução |
|------|---------|
| Connection refused | Backend não está rodando |
| CORS error | Backend já tem CORS habilitado |
| Invalid token | Token expirou (7 dias) |
| Cannot find module | Rodar `npm install` |

## 📚 Arquivos Importantes

| Arquivo | Propósito |
|---------|-----------|
| COMECE_AQUI.md | Começar em 4 passos |
| EXEMPLO_INTEGRACAO_GODOT.md | Integrar com Godot |
| backend/src/server.js | Servidor |
| backend/src/routes/auth.js | Login/Signup |
| Scripts/GameBackendAPI.gd | Cliente API |

## 🚀 Deploy (Opcional)

```bash
# Railway
git push origin main
# Deploy automático do GitHub

# Variáveis em produção
NODE_ENV=production
DATABASE_URL=postgresql://...
JWT_SECRET=chave_segura_aleatorio
```

---

**Precisar mais?** Veja SETUP_COMPLETO.md ou EXEMPLO_INTEGRACAO_GODOT.md
