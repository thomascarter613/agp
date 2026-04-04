import { context, propagation, trace } from '@opentelemetry/api';

export const TRACEPARENT_HEADER = 'traceparent';
export const TRACESTATE_HEADER = 'tracestate';

export type Carrier = Record<string, string>;

export function getActiveTraceparent(): string | null {
  const carrier: Carrier = {};
  propagation.inject(context.active(), carrier);
  return carrier[TRACEPARENT_HEADER] ?? null;
}

export function getActiveTracestate(): string | null {
  const carrier: Carrier = {};
  propagation.inject(context.active(), carrier);
  return carrier[TRACESTATE_HEADER] ?? null;
}

export function getActiveTraceId(): string | null {
  const span = trace.getActiveSpan();
  if (!span) {
    return null;
  }

  return span.spanContext().traceId;
}

export function injectTraceHeaders(headers: HeadersInit = {}): Record<string, string> {
  const normalized: Record<string, string> = {};

  if (headers instanceof Headers) {
    for (const [key, value] of headers.entries()) {
      normalized[key] = value;
    }
  } else if (Array.isArray(headers)) {
    for (const [key, value] of headers) {
      normalized[key] = value;
    }
  } else {
    Object.assign(normalized, headers);
  }

  propagation.inject(context.active(), normalized);
  return normalized;
}

export function withTraceHeaders(
  init: RequestInit = {}
): RequestInit {
  return {
    ...init,
    headers: injectTraceHeaders(init.headers)
  };
}
