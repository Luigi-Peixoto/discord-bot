import { registerAs } from '@nestjs/config';

export default registerAs('discord', () => ({
	botToken: process.env.BOT_TOKEN,
	guildId: process.env.GUILD_ID,
	commandChannelId: process.env.COMMAND_CHANNEL_ID,
	firewallChannelId: process.env.FIREWALL_CHANNEL_ID,
	roleId: process.env.ROLE_ID,
	sucuriK: process.env.SUCURI_K,
	sucuriS: process.env.SUCURI_S,
}));
