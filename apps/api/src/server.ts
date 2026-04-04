import './telemetry.js';

import { serve } from '@hono/node-server';
import { createApp } from './app.js';
import { telemetryReady } from './telemetry.js';

const port = Number(process.env.API_PORT ?? 3000);
const app = createApp();

await telemetryReady;

serve(
  {
    fetch: app.fetch,
    port
  },
  (info) => {
    process.stdout.write(`Ardtire API listening on http://localhost:${info.port}\n`);
  }
);
