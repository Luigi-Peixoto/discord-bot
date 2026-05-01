import { Injectable } from '@nestjs/common';
import { DiscordClientProvider } from './discord.client';

@Injectable()
export class DiscordService {
	constructor(private readonly clientProvider: DiscordClientProvider) {}

	get client() {
		return this.clientProvider.client;
	}

	async sendDM(userId: string, message: string) {
		const user = await this.client.users.fetch(userId);
		return user.send(message);
	}

	async sendToChannel(channelId: string, message: string, options?: any) {
		const channel = await this.client.channels.fetch(channelId);

		if (!channel) {
			throw new Error('Channel not found');
		}

		if (!channel.isSendable()) {
			throw new Error('Channel is not sendable');
		}

		return channel.send({
			content: message,
			...options,
		});
	}

	async getUser(userId: string) {
		return this.client.users.fetch(userId);
	}

	async searchUserByName(guildId: string, username: string) {
		const guild = await this.client.guilds.fetch(guildId);
		const members = await guild.members.search({ query: username });
		return members.first();
	}
}
