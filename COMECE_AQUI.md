# ✅ COMECE AQUI - Seu Backend está Pronto!

## 🎯 O que você precisa fazer agora (4 passos simples)

### **PASSO 1: Criar conta no Neon PostgreSQL**
1. Abra: https://neon.tech
2. Clique em "Sign Up"
3. Crie uma conta (pode usar GitHub)
4. Crie um novo projeto
5. **Copie a URL de conexão** - vai parecer assim:
```
postgresql://neondb_owner:AbCdEfGhIjKlM@ep-nameless-lab-12345.us-east-1.neon.tech/neondb?sslmode=require
```
6. Guarde essa URL! Você vai precisar dela no passo 2.

---

### **PASSO 2: Configurar arquivo .env**
1. Navegue até a pasta `backend/`
2. Crie um novo arquivo chamado `.env` (note o ponto no início)
3. Copie e cole isto:
```env
DATABASE_URL=COLE_AQUI_A_URL_DO_NEON
JWT_SECRET=minhasenhasecretary123456789abcdefghijk
PORT=3000
NODE_ENV=development
```
4. **Substitua** `COLE_AQUI_A_URL_DO_NEON` pela URL que você copiou no passo 1
5. Salve o arquivo

**Exemplo completo do .env:**
```env
DATABASE_URL=postgresql://neondb_owner:AbCdEfGhIjKlM@ep-nameless-lab-12345.us-east-1.neon.tech/neondb?sslmode=require
JWT_SECRET=minhasenhasecretary123456789abcdefghijk
PORT=3000
NODE_ENV=development
```

---

### **PASSO 3: Instalar dependências**
Abra o terminal/PowerShell na pasta `backend/` e rode:
```bash
npm install
```

Isso vai baixar todas as dependências (vai levar uns 30 segundos).

---

### **PASSO 4: Criar as tabelas no banco**
Ainda na pasta `backend/`, rode:
```bash
npm run migrate
```

Se viu isto, **deu certo!** ✅
```
Starting database migration...
✓ Database tables created successfully!
```

Se não funcionou, verifique:
- ✓ O .env está preenchido corretamente
- ✓ Tem internet ativa
- ✓ Copiou a URL do Neon certinho (sem espaços)

---

## 🚀 Rodahr o Backend

Ainda na pasta `backend/`, execute:
```bash
npm run dev
```

Você vai ver:
```
✓ Server running on http://localhost:3000
```

**Pronto!** Seu backend está rodando! 🎉

---

## ✨ Próximas ações

### Testar se está funcionando
Abra outro terminal e rode:
```bash
curl http://localhost:3000/api/health
```

Resposta esperada:
```json
{"status":"OK","message":"Backend is running"}
```

### Integrar com Godot
1. Vá em `Scripts/GameBackendAPI.gd` - já está pronto!
2. Vá em `Scripts/LoginUI.gd` - exemplo de login
3. Crie uma tela de login em Godot e siga as instruções no arquivo

---

## 📚 Documentação Completa

- **SETUP_COMPLETO.md** - Guia passo a passo com tudo
- **BACKEND_SETUP.md** - Instruções detalhadas de endpoints
- **README_BACKEND.md** - Documentação técnica

---

## 🆘 Problemas?

**"Failed to connect to database"**
- Verifique o DATABASE_URL no .env
- Teste a senha no console do Neon

**"Cannot find module 'pg'"**
- Rode `npm install` na pasta backend/

**"Port 3000 already in use"**
- Mude para outra porta: `PORT=3001` no .env
- Ou mate o processo na porta 3000

---

## ✅ Checklist Final

Você completou este arquivo? Parabéns! 🎉

☑ Neon conta criada
☑ .env configurado
☑ npm install executado
☑ npm run migrate com sucesso
☑ npm run dev rodando
☑ curl http://localhost:3000/api/health funcionando

---

## 🎮 Próximos passos com Godot

1. Crie uma cena com LineEdits para login
2. Attach `LoginUI.gd` 
3. Configure as referências no inspector
4. Conecte os botões
5. Teste o signup e login!

Boa sorte! 🚀
