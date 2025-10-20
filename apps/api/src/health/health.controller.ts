import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { Public } from '../auth/decorators/public.decorator';

@ApiTags('System')
@Controller()
export class HealthController {
  @Public()
  @Get('health')
  @ApiOperation({ summary: 'Health check' })
  @ApiResponse({ status: 200, description: 'Service is healthy' })
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      checks: {
        database: 'ok', // TODO: real check
        redis: 'ok', // TODO: real check
      },
    };
  }

  @Public()
  @Get('metrics')
  @ApiOperation({ summary: 'Prometheus metrics' })
  @ApiResponse({
    status: 200,
    description: 'Metrics in Prometheus format',
    content: { 'text/plain': {} },
  })
  getMetrics() {
    // TODO: Implementar métricas reales con prom-client
    return `# TYPE api_requests_total counter
api_requests_total{method="GET",endpoint="/health"} 100
# TYPE api_response_time_ms histogram
api_response_time_ms_sum 5000
api_response_time_ms_count 100`;
  }
}

