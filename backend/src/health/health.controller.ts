import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
  @Get()
  getHealth() {
    return { status: 'ok', service: 'browclip', timestamp: new Date().toISOString() };
  }

  @Get('health')
  health() {
    return { status: 'ok' };
  }
}
