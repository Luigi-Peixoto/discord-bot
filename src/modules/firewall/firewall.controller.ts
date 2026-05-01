import { Body, Controller, Post } from '@nestjs/common';
import { FirewallService } from './firewall.service';

@Controller('api')
export class FirewallController {
	constructor(private readonly service: FirewallService) {}

	@Post('mitigate')
	mitigate(@Body() body: any) {
		return this.service.mitigate(body.connections, body.limit);
	}

	@Post('connections')
	connections(@Body() body: any) {
		return this.service.connections(body.connections, body.limit);
	}
}
