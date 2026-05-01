import { Module } from '@nestjs/common';
import { IdCommand } from './commands/id.command';
import { DiscordClientProvider } from './discord.client';
import { DiscordGateway } from './discord.gateway';
import { DiscordService } from './discord.service';

@Module({
	providers: [DiscordClientProvider, DiscordGateway, DiscordService, IdCommand],
	exports: [DiscordService],
})
export class DiscordModule {}
