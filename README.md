# Discord Bot

Bot do Discord construído com NestJS, projetado para ser **genérico, modular e fácil de escalar**. A arquitetura permite adicionar novos comandos, integrações e funcionalidades sem impacto nas partes existentes.

## O que o bot faz

- **Responde comandos de texto** com prefixo `.g` em um canal configurável
- **Suporta slash commands** do Discord (ex: `/id`)
- **Envia mensagens automáticas** para canais específicos via serviços internos
- **Envia DMs e mensagens em massa** para usuários via HTTP
- **Consulta usuários** do servidor por ID ou nome de usuário
- **Integra com o WAF da Sucuri** para mitigação automática de ataques HTTP Flood, com notificações em tempo real no Discord
- **Exibe status de presença** personalizado ao iniciar

## Estrutura modular

O projeto é dividido em módulos independentes:

```
src/
├── discord/        # Cliente, gateway e comandos do bot
│   └── commands/   # Cada comando em seu próprio arquivo
├── discord-api/    # API HTTP para interagir com o Discord externamente
├── firewall/       # Integração com Sucuri WAF
└── ...             # Novos módulos podem ser adicionados aqui
```

Cada funcionalidade vive no seu próprio módulo — adicionar um novo comando ou integração não afeta o restante da aplicação.

## Setup

```bash
npm install
```

Configure as variáveis de ambiente necessárias:

```env
DISCORD_BOT_TOKEN=
DISCORD_GUILD_ID=
DISCORD_FIREWALL_CHANNEL_ID=
DISCORD_COMMAND_CHANNEL_ID=
DISCORD_ROLE_ID=
SUCURI_K=
SUCURI_S=
```

## Rodando o projeto

```bash
npm run start:dev
```

## Comandos disponíveis

| Comando | Descrição                               |
| ------- | --------------------------------------- |
| `.g id` | Envia o ID do Discord do usuário via DM |
| `/id`   | Slash command equivalente               |

## Endpoints HTTP

### Discord API

| Método | Rota                                  | Descrição                                            |
| ------ | ------------------------------------- | ---------------------------------------------------- |
| `POST` | `/api/discord/message`                | Envia uma mensagem para um usuário (DM) ou canal     |
| `POST` | `/api/discord/bulk-message`           | Envia uma DM para múltiplos usuários simultaneamente |
| `GET`  | `/api/discord/user/:userId`           | Busca um usuário pelo ID                             |
| `GET`  | `/api/discord/user-by-name/:username` | Busca um usuário pelo nome de usuário                |

**Exemplo — enviar mensagem:**

```json
// POST /api/discord/message
// Para DM: informe userId. Para canal: informe channelId (ou omita para usar o canal padrão)
{ "userId": "123456789", "message": "Olá!" }
```

**Exemplo — mensagem em massa:**

```json
// POST /api/discord/bulk-message
{ "userIds": ["123", "456", "789"], "message": "Aviso importante!" }
```

### Firewall

| Método | Rota               | Descrição                                       |
| ------ | ------------------ | ----------------------------------------------- |
| `POST` | `/api/mitigate`    | Ativa o firewall da Sucuri e notifica o Discord |
| `POST` | `/api/connections` | Reporta conexões ativas no canal do Discord     |

## Escalabilidade

Para adicionar novos comandos, basta criar um arquivo em `discord/commands/` e registrá-lo no gateway — sem alterar a lógica existente. O mesmo vale para novas integrações: cada uma vive no seu próprio módulo NestJS.

## Tecnologias

- [NestJS](https://nestjs.com/)
- [discord.js](https://discord.js.org/)
- [Sucuri WAF API](https://docs.sucuri.net/)
