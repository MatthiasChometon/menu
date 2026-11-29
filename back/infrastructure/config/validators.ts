import { MAX_TCP_PORT } from './constants';

export const isBlank = (value: unknown): boolean =>
  typeof value !== 'string' || value.trim() === '';

export const isPort = (value: string): boolean => {
  const port = Number(value);
  return Number.isInteger(port) && port > 0 && port <= MAX_TCP_PORT;
};

export const isCount = (value: string): boolean => /^\d+$/.test(value.trim());
