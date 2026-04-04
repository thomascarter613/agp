export {
  initNodeTelemetry,
  shutdownNodeTelemetry,
  extractIncomingContext,
  type NodeTelemetryOptions
} from './node.js';

export {
  TRACEPARENT_HEADER,
  TRACESTATE_HEADER,
  getActiveTraceId,
  getActiveTraceparent,
  getActiveTracestate,
  injectTraceHeaders,
  withTraceHeaders,
  type Carrier
} from './propagation.js';
