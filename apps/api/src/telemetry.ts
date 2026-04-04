import { initNodeTelemetry } from '@ardtire/observability/node';
import { SERVICE_NAME } from '@ardtire/shared';

export const telemetryReady = initNodeTelemetry({
  serviceName: SERVICE_NAME,
  environment: process.env.NODE_ENV ?? 'development'
});
