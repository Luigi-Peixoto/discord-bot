import { Module } from '@nestjs/common';
import { DiscordModule } from '../discord/discord.module';
import { DiscordApiController } from './discord-api.controller';
import { DiscordApiService } from './discord-api.service';

@Module({
	imports: [DiscordModule],
	controllers: [DiscordApiController],
	providers: [DiscordApiService],
})
export class DiscordApiModule {}
