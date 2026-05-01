import { Injectable } from '@nestjs/common';
import { ChatInputCommandInteraction } from 'discord.js';
import { DiscordCommand } from './command.interface';

@Injectable()
export class IdCommand implements DiscordCommand {
	async execute(interaction: ChatInputCommandInteraction) {
		await interaction.reply(`Seu ID é: ${interaction.user.id}`);
	}
}
