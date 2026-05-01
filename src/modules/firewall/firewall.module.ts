import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { DiscordModule } from '../discord/discord.module';
import { FirewallController } from './firewall.controller';
import { FirewallService } from './firewall.service';

@Module({
	imports: [HttpModule, DiscordModule],
	controllers: [FirewallController],
	providers: [FirewallService],
})
export class FirewallModule {}
