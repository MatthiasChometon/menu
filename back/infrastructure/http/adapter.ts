import { FastifyAdapter } from '@nestjs/platform-fastify';
import type { FastifyServerOptions } from 'fastify';
import { BODY_LIMIT_BYTES } from './constants';

export const adapterOptions = (): FastifyServerOptions => ({
  bodyLimit: BODY_LIMIT_BYTES,
  // Hosted behind the o2switch proxy, so the client address arrives in
  // X-Forwarded-For. Without this every caller looks like the proxy and rate
  // limiting would throttle everyone at once.
  trustProxy: true,
});

export const createAdapter = (): FastifyAdapter => new FastifyAdapter(adapterOptions());
