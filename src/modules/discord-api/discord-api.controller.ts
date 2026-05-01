import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { DiscordApiService } from './discord-api.service';

@Controller('api/discord')
export class DiscordApiController {
	constructor(private readonly service: DiscordApiService) {}

	@Post('message')
	async sendMessage(@Body() body: any) {
		await this.service.sendMessage(body.userId, body.channelId, body.message);
		return { status: 'ok' };
	}

	@Post('bulk-message')
	async bulk(@Body() body: any) {
		await this.service.bulkMessage(body.userIds, body.message);
		return { status: 'ok' };
	}

	@Get('user/:userId')
	async getUser(@Param('userId') userId: string) {
		const user = await this.service.getUser(userId);
		return { user };
	}

	@Get('user-by-name/:username')
	async getByName(@Param('username') username: string) {
		const user = await this.service.getUserByName(username);
		return { user };
	}
}
