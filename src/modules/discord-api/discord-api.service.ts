import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DiscordService } from '../discord/discord.service';

@Injectable()
export class DiscordApiService {
	private readonly guildId: string;
	private readonly commandChannelId: string;
	private readonly firewallChannelId: string;

	constructor(
		private readonly discordService: DiscordService,
		private readonly configService: ConfigService,
	) {
		this.guildId = this.configService.getOrThrow<string>('discord.guildId');
		this.commandChannelId = this.configService.getOrThrow<string>(
			'discord.commandChannelId',
		);
		this.firewallChannelId = this.configService.getOrThrow<string>(
			'discord.firewallChannelId',
		);
	}

	async sendMessage(userId?: string, channelId?: string, message?: string) {
		if (!message) {
			throw new Error('Message is required');
		}

		if (userId) {
			return this.discordService.sendDM(userId, message);
		}

		const targetChannel = channelId ?? this.commandChannelId;

		return this.discordService.sendToChannel(targetChannel, message);
	}

	async bulkMessage(userIds: string[], message: string) {
		return Promise.all(userIds.map((id) => this.discordService.sendDM(id, message)));
	}

	async getUser(userId: string) {
		return this.discordService.getUser(userId);
	}

	async getUserByName(username: string) {
		return this.discordService.searchUserByName(this.guildId, username);
	}

	async sendFirewallLog(message: string) {
		return this.discordService.sendToChannel(this.firewallChannelId, message);
	}
}
