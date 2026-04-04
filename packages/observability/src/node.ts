import { context, propagation } from '@opentelemetry/api';
import { NodeSDK } from '@opentelemetry/sdk-node';

export interface NodeTelemetryOptions {
  serviceName: string;
  environment?: string;
  headers?: Record<string, string>;
  additionalResourceAttributes?: Record<string, string>;
}

let sdk: NodeSDK | null = null;
let started = false;

function mergeResourceAttributes(options: NodeTelemetryOptions): string {
  const base: Record<string, string> = {
    'service.name': options.serviceName,
    'deployment.environment': options.environment ?? process.env.NODE_ENV ?? 'development',
    ...options.additionalResourceAttributes
  };

  const current = process.env.OTEL_RESOURCE_ATTRIBUTES?.trim();
  const merged = new Map<string, string>();

  if (current) {
    for (const pair of current.split(',')) {
      const [key, ...rest] = pair.split('=');
      if (key && rest.length > 0) {
        merged.set(key.trim(), rest.join('=').trim());
      }
    }
  }

  for (const [key, value] of Object.entries(base)) {
    merged.set(key, value);
  }

  return Array.from(merged.entries())
    .map(([key, value]) => `${key}=${value}`)
    .join(',');
}

export async function initNodeTelemetry(options: NodeTelemetryOptions): Promise<NodeSDK> {
  if (started && sdk) {
    return sdk;
  }

  process.env.OTEL_RESOURCE_ATTRIBUTES = mergeResourceAttributes(options);

  sdk = new NodeSDK();
  await sdk.start();
  started = true;

  return sdk;
}

export async function shutdownNodeTelemetry(): Promise<void> {
  if (!sdk) {
    return;
  }

  await sdk.shutdown();
  started = false;
  sdk = null;
}

export function extractIncomingContext(headers: Record<string, string | string[] | undefined>) {
  const carrier: Record<string, string> = {};

  for (const [key, value] of Object.entries(headers)) {
    if (typeof value === 'string') {
      carrier[key.toLowerCase()] = value;
    } else if (Array.isArray(value) && value.length > 0) {
      carrier[key.toLowerCase()] = value[0] ?? '';
    }
  }

  return propagation.extract(context.active(), carrier);
}
