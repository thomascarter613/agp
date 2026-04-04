import { context as otelContext, trace } from '@opentelemetry/api';
import { Hono } from 'hono';
import { extractIncomingContext, getActiveTraceId } from '@ardtire/observability';
import { getHealthResponse, getMetaResponse } from '@ardtire/shared';

const tracer = trace.getTracer('ardtire.api');

export function createApp(): Hono {
  const app = new Hono();

  app.use('*', async (c, next) => {
    const headers = Object.fromEntries(c.req.raw.headers.entries());
    const parentContext = extractIncomingContext(headers);

    return await otelContext.with(parentContext, async () => {
      return await tracer.startActiveSpan(`${c.req.method} ${c.req.path}`, async (span) => {
        try {
          await next();
        } finally {
          span.end();
        }
      });
    });
  });

  app.get('/v1/health', (c) => {
    const traceId = getActiveTraceId();

    if (traceId) {
      c.header('x-trace-id', traceId);
    }

    const incomingTraceparent = c.req.header('traceparent');
    if (incomingTraceparent) {
      c.header('x-traceparent-received', incomingTraceparent);
    }

    return c.json(getHealthResponse());
  });

  app.get('/v1/meta', (c) => {
    const environment = process.env.NODE_ENV ?? 'development';
    return c.json(getMetaResponse(environment));
  });

  return app;
}
