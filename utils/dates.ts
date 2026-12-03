/**
 * The batch date a record belongs to.
 *
 * The anchor job selects a day's records with a UTC window: it takes
 * `YYYY-MM-DDT00:00:00.000Z` as the start and the same time 24 hours later as
 * the end. So the day a record falls in is its UTC calendar day, not the day
 * written in the stored string. A record stored as
 * `2026-09-09T00:30:00+02:00` happened at `2026-09-08T22:30:00Z` and was
 * anchored under `2026-09-08`; slicing the first ten characters of the stored
 * string would look for it under the wrong root.
 */
export function utcBatchDate(occurredAt: string): string {
  const instant = new Date(occurredAt);

  if (Number.isNaN(instant.getTime())) {
    throw new Error(`occurred_at is not a timestamp: ${occurredAt}`);
  }

  return instant.toISOString().slice(0, 10);
}
