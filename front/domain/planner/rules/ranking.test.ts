import { describe, expect, it } from 'vitest';
import { topRecommended } from './ranking';

describe('topRecommended', () => {
  it('keeps the three lowest errors', () => {
    const ranked = [
      { id: 'a', error: 4 },
      { id: 'b', error: 1 },
      { id: 'c', error: 3 },
      { id: 'd', error: 2 },
    ];

    expect([...topRecommended(ranked)].sort()).toEqual(['b', 'c', 'd']);
  });
});
