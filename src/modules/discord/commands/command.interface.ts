import { ChatInputCommandInteraction } from 'discord.js';

export interface DiscordCommand {
	execute(interaction: ChatInputCommandInteraction): Promise<void>;
}
