# Discord Bot

Bot do Discord construído com NestJS, projetado para ser **genérico, modular e fácil de escalar**. A arquitetura permite adicionar novos comandos, integrações e funcionalidades sem impacto nas partes existentes.

## O que o bot faz

- **Responde comandos de texto** com prefixo `.g` em um canal configurável
- **Suporta slash commands** do Discord (ex: `/id`)
- **Envia mensagens automáticas** para canais específicos via serviços internos
- **Integra com o WAF da Sucuri** para mitigação automática de ataques HTTP Flood, com notificações em tempo real no Discord
- **Exibe status de presença** personalizado ao iniciar

## Estrutura modular

O projeto é dividido em módulos independentes:

```
src/
├── discord/        # Cliente, gateway e comandos do bot
│   └── commands/   # Cada comando em seu próprio arquivo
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
