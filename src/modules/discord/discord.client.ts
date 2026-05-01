import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client, GatewayIntentBits } from 'discord.js';

@Injectable()
export class DiscordClientProvider implements OnModuleInit {
	public client: Client;

	constructor(private readonly configService: ConfigService) {}

	async onModuleInit() {
		this.client = new Client({
			intents: [
				GatewayIntentBits.Guilds,
				GatewayIntentBits.GuildMessages,
				GatewayIntentBits.MessageContent,
			],
		});

		const token = this.configService.get<string>('discord.botToken');

		if (!token) {
			throw new Error('BOT_TOKEN not defined');
		}

		await this.client.login(token);
	}
}
