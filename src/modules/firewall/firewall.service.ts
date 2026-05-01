import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { DiscordService } from '../discord/discord.service';

@Injectable()
export class FirewallService {
	private readonly firewallChannelId: string;
	private readonly sucuriK: string;
	private readonly sucuriS: string;
	private readonly roleId: string;

	constructor(
		private readonly http: HttpService,
		private readonly discordService: DiscordService,
		private readonly configService: ConfigService,
	) {
		this.firewallChannelId = this.configService.getOrThrow<string>(
			'discord.firewallChannelId',
		);

		this.sucuriK = this.configService.getOrThrow<string>('discord.sucuriK');
		this.sucuriS = this.configService.getOrThrow<string>('discord.sucuriS');

		this.roleId = this.configService.getOrThrow<string>('discord.roleId');
	}

	async mitigate(connections: number, limit: number) {
		await this.discordService.sendToChannel(
			this.firewallChannelId,
			`🔥 Habilitando Firewall (${connections}/${limit}).`,
		);

		try {
			await firstValueFrom(
				this.http.post('https://waf.sucuri.net/api?v2', null, {
					params: {
						k: this.sucuriK,
						s: this.sucuriS,
						a: 'update_setting',
						http_flood_protection: 'js_filter',
						aggressive_bot_filter: 'enabled',
					},
				}),
			);

			await this.discordService.sendToChannel(
				this.firewallChannelId,
				`:green_circle: Firewall habilitado. <@&${this.roleId}>`,
				{
					allowedMentions: {
						roles: [this.roleId],
					},
				},
			);

			return { status: 'ok' };
		} catch (error) {
			await this.discordService.sendToChannel(
				this.firewallChannelId,
				`:red_circle: Erro ao habilitar o firewall.`,
			);

			throw error;
		}
	}

	async connections(connections: number, limit: number) {
		await this.discordService.sendToChannel(
			this.firewallChannelId,
			`🌐 Conexões ativas: **${connections}/${limit}**.`,
		);

		return { status: 'ok' };
	}
}
