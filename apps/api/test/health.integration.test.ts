import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { trace } from '@opentelemetry/api';
import { beforeAll, describe, expect, it } from 'vitest';
import YAML from 'yaml';
import { injectTraceHeaders } from '@ardtire/observability';
import { getHealthResponse } from '@ardtire/shared';
import { createApp, telemetryReady } from '../src/index.js';

describe('health endpoint integration', () => {
  beforeAll(async () => {
    await telemetryReady;
  });

  it('matches the generated contract, returns runtime data, and preserves trace propagation', async () => {
    const openApiPath = resolve(process.cwd(), '../../docs/api/openapi.yaml');
    const openApiText = await readFile(openApiPath, 'utf8');
    const openApi = YAML.parse(openApiText) as {
      info: { title: string; version: string };
      paths: Record<string, Record<string, unknown>>;
    };

    expect(openApi.info.title).toBe('Ardtire Governance API');
    expect(openApi.info.version).toBe('0.1.0');
    expect(openApi.paths['/v1/health']).toBeDefined();
    expect(openApi.paths['/v1/meta']).toBeDefined();

    const app = createApp();
    const tracer = trace.getTracer('ardtire.api.integration');

    await tracer.startActiveSpan('integration-request', async (span) => {
      const expectedTraceId = span.spanContext().traceId;
      const headers = injectTraceHeaders();

      const response = await app.request('/v1/health', {
        method: 'GET',
        headers
      });

      expect(response.status).toBe(200);
      expect(await response.json()).toEqual(getHealthResponse());
      expect(response.headers.get('x-trace-id')).toBe(expectedTraceId);
      expect(response.headers.get('x-traceparent-received')).toBe(headers.traceparent);

      span.end();
    });
  });
});
