# 🎮 Exemplo Prático: Integrar Login com Godot

## Passo 1: Criar Cena de Login

1. No Godot, crie uma nova Scene:
   - Root: `Control` (renomeie para "LoginScene")
   - Add Child: `VBoxContainer`
     - Add Child: `Label` (nome: "TitleLabel")
     - Add Child: `LineEdit` (name: "EmailInput", placeholder: "Email")
     - Add Child: `LineEdit` (name: "PasswordInput", placeholder: "Senha", secret: true)
     - Add Child: `LineEdit` (name: "PhoneInput", placeholder: "Telefone")
     - Add Child: `LineEdit` (name: "NameInput", placeholder: "Nome Completo")
     - Add Child: `LineEdit` (name: "NicknameInput", placeholder: "Apelido")
     - Add Child: `Button` (name: "LoginButton", text: "Entrar")
     - Add Child: `Button` (name: "SignupButton", text: "Registrar")
     - Add Child: `Button` (name: "ToggleButton", text: "Não tenho conta")
     - Add Child: `Label` (name: "ErrorLabel")
     - Add Child: `Label` (name: "LoadingLabel")

2. Salve como: `res://Scenes/LoginScene.tscn`

---

## Passo 2: Attach Script

Attach o script `LoginUI.gd` ao nó raiz (LoginScene).

No inspector, configure:
- **email_input_node**: EmailInput
- **phone_input_node**: PhoneInput
- **name_input_node**: NameInput
- **nickname_input_node**: NicknameInput
- **password_input_node**: PasswordInput
- **error_label**: ErrorLabel
- **loading_label**: LoadingLabel

---

## Passo 3: Conectar Sinais dos Botões

Selecione o `LoginButton` e no painel "Node" (direita), abra "Signals":
- Clique em `pressed()` → Connect
- Selecione LoginScene (script) → `_on_login_button_pressed()`

Repita para `SignupButton`:
- Selecione SignupButton
- Sinal `pressed()` → Connect → `_on_signup_button_pressed()`

---

## Passo 4: Testar!

1. Certifique-se que o backend está rodando:
```bash
cd backend
npm run dev
```

2. No Godot, execute a cena LoginScene (F5)

3. Tente fazer um signup:
   - Email: `teste@example.com`
   - Telefone: `+55 11 99999-9999`
   - Nome Completo: `João Silva`
   - Apelido: `joao123`
   - Senha: `senha123`

Você vai ver:
- ✓ Sucesso e vai para o jogo
- ✗ Erro mostrando qual é o problema

---

## Exemplo: Salvar Score após Jogo

No seu script principal do jogo (ex: `player.gd`):

```gdscript
extends CharacterBody2D

var backend_api: GameBackendAPI

func _ready():
	backend_api = get_node("/root/LoginScene").backend_api

func _on_game_over():
	var final_score = 1500  # seu score
	
	if backend_api.is_logged_in():
		backend_api.update_score(final_score)
		backend_api.score_updated.connect(_on_score_updated)

func _on_score_updated(success: bool, new_score: int):
	if success:
		print("Score salvo no servidor: ", new_score)
```

---

## Exemplo: Mostrar Ranking

```gdscript
extends Control

var backend_api: GameBackendAPI

func _ready():
	backend_api = GameBackendAPI.new()
	add_child(backend_api)
	backend_api.leaderboard_loaded.connect(_on_leaderboard_loaded)

func _on_show_leaderboard_button_pressed():
	backend_api.get_leaderboard(10)

func _on_leaderboard_loaded(players: Array):
	var rank_text = "🏆 RANKING\n\n"
	for i in range(players.size()):
		var player = players[i]
		var position = i + 1
		rank_text += "%d. %s - %d pontos\n" % [position, player.nickname, player.high_score]
	
	$LeaderboardLabel.text = rank_text
```

---

## Teste com cURL (Antes de Integrar)

Antes de integrar com Godot, teste os endpoints:

### Signup:
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "teste@example.com",
    "phone": "+55 11 99999-9999",
    "full_name": "João Silva",
    "nickname": "joao123",
    "password": "senha123"
  }'
```

Resposta esperada:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "teste@example.com",
    "nickname": "joao123",
    "full_name": "João Silva"
  }
}
```

### Login:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "teste@example.com",
    "password": "senha123"
  }'
```

### Atualizar Score:
```bash
curl -X POST http://localhost:3000/api/users/update-score \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{"score": 2500}'
```

### Ver Ranking:
```bash
curl http://localhost:3000/api/users/leaderboard?limit=5
```

---

## Estrutura de Pastas Esperada

```
jogo-fiu-fiu/
├── Scripts/
│   ├── GameBackendAPI.gd        ← API client
│   ├── LoginUI.gd               ← Script do login
│   ├── player.gd                ← Seu script (modificado)
│   └── ...
│
├── Scenes/
│   ├── LoginScene.tscn           ← Nova cena de login
│   ├── brigadeiro_game.tscn      ← Jogo principal
│   └── ...
│
└── backend/
    ├── src/
    ├── package.json
    ├── .env                      ← Configurado
    └── ...
```

---

## Checklist de Integração

- ☑ Backend rodando em http://localhost:3000
- ☑ GameBackendAPI.gd na pasta Scripts/
- ☑ LoginUI.gd na pasta Scripts/
- ☑ Cena LoginScene criada
- ☑ Script attached à cena
- ☑ Referências configuradas no inspector
- ☑ Botões conectados aos sinais
- ☑ Testado signup/login no cURL
- ☑ Testado signup/login no Godot
- ☑ Score being saved after game
- ☑ Ranking funcionando

---

## Troubleshooting

**"Connection refused"**
→ Backend não está rodando. Execute `npm run dev` em backend/

**"CORS error"**
→ CORS já está habilitado. Se erro persiste, verifique console do navegador

**"Invalid token"**
→ Token expirou ou usuário fez logout. Faça login novamente

**Score não atualiza**
→ Verifique se `is_logged_in()` retorna true antes de chamar `update_score()`

---

## Próximas Melhorias (Opcional)

1. Adicionar tela de recuperação de senha
2. Social login (Google, GitHub)
3. Avatar/perfil do usuário
4. Estatísticas detalhadas
5. Conquistas/achievements
6. Cache local de token

Boa sorte! 🚀
