import { describe, expect, it } from 'vitest';

import { utcBatchDate } from './dates';

describe('utcBatchDate', () => {
  it('returns the UTC day for a timestamp already in UTC', () => {
    expect(utcBatchDate('2026-09-08T14:22:10Z')).toBe('2026-09-08');
  });

  it('rolls back a record stored just after midnight in a positive offset', () => {
    // 2026-09-09T00:30:00+02:00 is 2026-09-08T22:30:00Z, so the anchor job
    // batched it under the 8th, not the 9th.
    expect(utcBatchDate('2026-09-09T00:30:00+02:00')).toBe('2026-09-08');
  });

  it('rolls forward a record stored late at night in a negative offset', () => {
    // 2026-09-08T23:30:00-05:00 is 2026-09-09T04:30:00Z.
    expect(utcBatchDate('2026-09-08T23:30:00-05:00')).toBe('2026-09-09');
  });

  it('keeps the last instant of a UTC day on that day', () => {
    expect(utcBatchDate('2026-09-08T23:59:59.999Z')).toBe('2026-09-08');
  });

  it('keeps the first instant of a UTC day on that day', () => {
    expect(utcBatchDate('2026-09-09T00:00:00Z')).toBe('2026-09-09');
  });

  it('agrees with the day the stored string shows when there is no offset', () => {
    const stored = '2026-09-08T23:59:59Z';
    expect(utcBatchDate(stored)).toBe(stored.slice(0, 10));
  });

  it('rejects a value that is not a timestamp', () => {
    expect(() => utcBatchDate('not-a-date')).toThrow();
  });
});
