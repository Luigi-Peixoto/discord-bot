import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ActivityType, Events } from 'discord.js';
import { IdCommand } from './commands/id.command';
import { DiscordClientProvider } from './discord.client';

@Injectable()
export class DiscordGateway implements OnModuleInit {
	private prefix = '.g';
	private readonly commandChannelId: string;

	constructor(
		private readonly clientProvider: DiscordClientProvider,
		private readonly idCommand: IdCommand,
		private readonly configService: ConfigService,
	) {
		this.commandChannelId = this.configService.getOrThrow<string>(
			'discord.commandChannelId',
		);
	}

	onModuleInit() {
		const client = this.clientProvider.client;

		client.once(Events.ClientReady, () => {
			client.user?.setPresence({
				status: 'online',
				activities: [
					{
						name: 'Estou sempre online!',
						type: ActivityType.Watching,
					},
				],
			});
		});

		client.on(Events.InteractionCreate, async (interaction) => {
			if (!interaction.isChatInputCommand()) return;

			if (interaction.commandName === 'id') {
				await this.idCommand.execute(interaction);
			}
		});

		client.on(Events.MessageCreate, async (message) => {
			if (message.author.bot) return;
			if (!message.content.startsWith(this.prefix)) return;

			if (message.channelId !== this.commandChannelId) return;

			const regex = new RegExp('"[^"]+"|[\\S]+', 'g');
			const args: string[] = [];
			const messageText = message.content.split('\n')[0];

			messageText.match(regex)?.forEach((el) => {
				args.push(el.replace(/"/g, ''));
			});

			if (
				args[1] === 'id' ||
				(args[1] === 'discord' && args[2] === 'id') ||
				(args[1] === 'meu' && args[2] === 'discord' && args[3] === 'id')
			) {
				try {
					await message.author.send(
						`Oiii! O seu ID do Discord é: \`${message.author.id}\`.`,
					);

					return message.reply(':green_circle: ID do Discord enviado.');
				} catch {
					return message.reply(
						':red_circle: Hmmm... Não consegui te enviar mensagem privada.',
					);
				}
			}

			return message.reply(':red_circle: Comando desconhecido.');
		});
	}
}
