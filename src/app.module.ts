import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import discordConfig from './config/discord.config';
import { DiscordApiModule } from './modules/discord-api/discord-api.module';
import { DiscordModule } from './modules/discord/discord.module';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			load: [discordConfig],
		}),
		DiscordModule,
		DiscordApiModule,
	],
})
export class AppModule {}
