/**
 * Deterministic publication-eligibility tests for Field Notes.
 *
 * All calls to isEligibleToPublish receive an explicit `now` argument so the
 * tests never depend on the system clock.
 *
 * Timezone reference for America/New_York in 2026:
 *   EDT (UTC-4): until 2026-11-01T06:00:00Z  (2:00 AM EDT → 1:00 AM EST)
 *   EST (UTC-5): 2026-11-01T06:00:00Z onward
 *
 * Midnight ET boundaries:
 *   Oct 28 midnight ET (EDT) = 2026-10-28T04:00:00Z
 *   Oct 30 midnight ET (EDT) = 2026-10-30T04:00:00Z
 *   Nov 02 midnight ET (EST) = 2026-11-02T05:00:00Z
 *   Nov 04 midnight ET (EST) = 2026-11-04T05:00:00Z
 *   Nov 01 midnight ET       = 2026-11-01T05:00:00Z  (DST ends that morning;
 *                               noon UTC on Nov 1 is already in EST so the
 *                               formula returns midnight EST = 05:00Z)
 */

import { describe, it, expect } from 'vitest'
import { isEligibleToPublish } from './field-notes'

// ── Actual article configs from content/field-notes ────────────────────────

/** publishedAt 2026-10-19, no scheduledAt — already published */
const hiring = { publishedAt: '2026-10-19' }

/** publishedAt 2026-10-21, scheduledAt 2026-10-21T13:00:00Z — already published */
const closings = { publishedAt: '2026-10-21', scheduledAt: '2026-10-21T13:00:00.000Z' }

/** publishedAt 2026-10-28, scheduledAt 2026-10-28T13:00:00Z */
const doWhatYouCan = { publishedAt: '2026-10-28', scheduledAt: '2026-10-28T13:00:00.000Z' }

/** publishedAt 2026-10-30, scheduledAt 2026-10-30T13:00:00Z */
const talkingShop = { publishedAt: '2026-10-30', scheduledAt: '2026-10-30T13:00:00.000Z' }

/** publishedAt 2026-11-02, scheduledAt 2026-11-02T14:00:00Z */
const offBrand = { publishedAt: '2026-11-02', scheduledAt: '2026-11-02T14:00:00.000Z' }

/** publishedAt 2026-11-04, scheduledAt 2026-11-04T14:00:00Z */
const americas = { publishedAt: '2026-11-04', scheduledAt: '2026-11-04T14:00:00.000Z' }

// Synthetic: date-only articles (no scheduledAt) for midnightET boundary tests
const oct28pubOnly = { publishedAt: '2026-10-28' }
const oct30pubOnly = { publishedAt: '2026-10-30' }
const nov02pubOnly = { publishedAt: '2026-11-02' }
const nov04pubOnly = { publishedAt: '2026-11-04' }
const nov01pubOnly = { publishedAt: '2026-11-01' } // DST transition day

// ── Helper: UTC date builder ───────────────────────────────────────────────

function utc(iso: string): Date {
  return new Date(iso)
}

// ── October 27, 2026 (all articles after Oct 27 should be future) ──────────

describe('October 27, 2026 — noon UTC', () => {
  const now = utc('2026-10-27T12:00:00.000Z')

  it('previously published articles (Oct 19, Oct 21) are eligible', () => {
    expect(isEligibleToPublish(hiring,   now)).toBe(true)
    expect(isEligibleToPublish(closings, now)).toBe(true)
  })

  it('Oct 28 article (scheduledAt) is not yet eligible', () => {
    expect(isEligibleToPublish(doWhatYouCan, now)).toBe(false)
  })

  it('Oct 30, Nov 02, Nov 04 articles are not yet eligible', () => {
    expect(isEligibleToPublish(talkingShop, now)).toBe(false)
    expect(isEligibleToPublish(offBrand,    now)).toBe(false)
    expect(isEligibleToPublish(americas,    now)).toBe(false)
  })
})

// ── October 28, 2026 — before and after scheduledAt 13:00 UTC ─────────────

describe('October 28, 2026 — before scheduledAt (12:59:59Z)', () => {
  const now = utc('2026-10-28T12:59:59.000Z')

  it('Oct 28 article is not yet eligible (scheduledAt has not passed)', () => {
    expect(isEligibleToPublish(doWhatYouCan, now)).toBe(false)
  })

  it('Oct 30, Nov 02, Nov 04 articles are not eligible', () => {
    expect(isEligibleToPublish(talkingShop, now)).toBe(false)
    expect(isEligibleToPublish(offBrand,    now)).toBe(false)
    expect(isEligibleToPublish(americas,    now)).toBe(false)
  })
})

describe('October 28, 2026 — after scheduledAt (13:00:01Z)', () => {
  const now = utc('2026-10-28T13:00:01.000Z')

  it('Oct 28 article is eligible (scheduledAt has passed)', () => {
    expect(isEligibleToPublish(doWhatYouCan, now)).toBe(true)
  })

  it('Oct 30, Nov 02, Nov 04 articles are still not eligible', () => {
    expect(isEligibleToPublish(talkingShop, now)).toBe(false)
    expect(isEligibleToPublish(offBrand,    now)).toBe(false)
    expect(isEligibleToPublish(americas,    now)).toBe(false)
  })
})

// ── October 29, 2026 (future relative to Nov articles) ────────────────────

describe('October 29, 2026 — noon UTC', () => {
  const now = utc('2026-10-29T12:00:00.000Z')

  it('Oct 28 and earlier articles are eligible', () => {
    expect(isEligibleToPublish(hiring,       now)).toBe(true)
    expect(isEligibleToPublish(doWhatYouCan, now)).toBe(true)
  })

  it('Oct 30, Nov 02, Nov 04 articles are not yet eligible', () => {
    expect(isEligibleToPublish(talkingShop, now)).toBe(false)
    expect(isEligibleToPublish(offBrand,    now)).toBe(false)
    expect(isEligibleToPublish(americas,    now)).toBe(false)
  })
})

// ── November 2, 2026 — before and after scheduledAt 14:00 UTC ─────────────

describe('November 2, 2026 — before scheduledAt (13:59:59Z)', () => {
  const now = utc('2026-11-02T13:59:59.000Z')

  it('Oct 30 article is eligible (scheduledAt 13:00Z has passed)', () => {
    expect(isEligibleToPublish(talkingShop, now)).toBe(true)
  })

  it('Nov 02 article is not yet eligible (14:00Z not reached)', () => {
    expect(isEligibleToPublish(offBrand, now)).toBe(false)
  })

  it('Nov 04 article is not eligible', () => {
    expect(isEligibleToPublish(americas, now)).toBe(false)
  })
})

describe('November 2, 2026 — after scheduledAt (14:00:01Z)', () => {
  const now = utc('2026-11-02T14:00:01.000Z')

  it('Nov 02 article is now eligible', () => {
    expect(isEligibleToPublish(offBrand, now)).toBe(true)
  })

  it('Nov 04 article is still not eligible', () => {
    expect(isEligibleToPublish(americas, now)).toBe(false)
  })
})

// ── November 4, 2026 — before and after scheduledAt 14:00 UTC ─────────────

describe('November 4, 2026 — before scheduledAt (13:59:59Z)', () => {
  const now = utc('2026-11-04T13:59:59.000Z')

  it('Nov 04 article is not yet eligible', () => {
    expect(isEligibleToPublish(americas, now)).toBe(false)
  })
})

describe('November 4, 2026 — after scheduledAt (14:00:01Z)', () => {
  const now = utc('2026-11-04T14:00:01.000Z')

  it('Nov 04 article is now eligible', () => {
    expect(isEligibleToPublish(americas, now)).toBe(true)
  })

  it('all articles are now eligible', () => {
    expect(isEligibleToPublish(hiring,       now)).toBe(true)
    expect(isEligibleToPublish(closings,     now)).toBe(true)
    expect(isEligibleToPublish(doWhatYouCan, now)).toBe(true)
    expect(isEligibleToPublish(talkingShop,  now)).toBe(true)
    expect(isEligibleToPublish(offBrand,     now)).toBe(true)
    expect(isEligibleToPublish(americas,     now)).toBe(true)
  })
})

// ── midnightET boundary tests (date-only publishedAt, no scheduledAt) ──────

describe('midnightET — October 28 (EDT, UTC-4): midnight = 04:00Z', () => {
  it('one second before midnight ET — not eligible', () => {
    expect(isEligibleToPublish(oct28pubOnly, utc('2026-10-28T03:59:59.000Z'))).toBe(false)
  })

  it('exactly at midnight ET — eligible', () => {
    expect(isEligibleToPublish(oct28pubOnly, utc('2026-10-28T04:00:00.000Z'))).toBe(true)
  })

  it('one second after midnight ET — eligible', () => {
    expect(isEligibleToPublish(oct28pubOnly, utc('2026-10-28T04:00:01.000Z'))).toBe(true)
  })
})

describe('midnightET — October 30 (EDT, UTC-4): midnight = 04:00Z', () => {
  it('one second before midnight ET — not eligible', () => {
    expect(isEligibleToPublish(oct30pubOnly, utc('2026-10-30T03:59:59.000Z'))).toBe(false)
  })

  it('exactly at midnight ET — eligible', () => {
    expect(isEligibleToPublish(oct30pubOnly, utc('2026-10-30T04:00:00.000Z'))).toBe(true)
  })
})

describe('midnightET — November 1 (DST ends; noon UTC is already EST, UTC-5): midnight = 05:00Z', () => {
  it('one second before midnight EST Nov 1 — not eligible', () => {
    expect(isEligibleToPublish(nov01pubOnly, utc('2026-11-01T04:59:59.000Z'))).toBe(false)
  })

  it('at midnight EST Nov 1 — eligible', () => {
    expect(isEligibleToPublish(nov01pubOnly, utc('2026-11-01T05:00:00.000Z'))).toBe(true)
  })
})

describe('midnightET — November 2 (EST, UTC-5): midnight = 05:00Z', () => {
  it('one second before midnight EST — not eligible', () => {
    expect(isEligibleToPublish(nov02pubOnly, utc('2026-11-02T04:59:59.000Z'))).toBe(false)
  })

  it('exactly at midnight EST — eligible', () => {
    expect(isEligibleToPublish(nov02pubOnly, utc('2026-11-02T05:00:00.000Z'))).toBe(true)
  })
})

describe('midnightET — November 4 (EST, UTC-5): midnight = 05:00Z', () => {
  it('one second before midnight EST — not eligible', () => {
    expect(isEligibleToPublish(nov04pubOnly, utc('2026-11-04T04:59:59.000Z'))).toBe(false)
  })

  it('exactly at midnight EST — eligible', () => {
    expect(isEligibleToPublish(nov04pubOnly, utc('2026-11-04T05:00:00.000Z'))).toBe(true)
  })

  it('one second after midnight EST — eligible', () => {
    expect(isEligibleToPublish(nov04pubOnly, utc('2026-11-04T05:00:01.000Z'))).toBe(true)
  })
})

// ── Sanity: already-published articles are always eligible ─────────────────

describe('previously published articles are always eligible', () => {
  const past = utc('2026-10-15T00:00:00.000Z')

  it('hiring article (Oct 19, no scheduledAt) was not eligible before Oct 19', () => {
    expect(isEligibleToPublish(hiring, past)).toBe(false)
  })

  it('hiring article is eligible from Oct 19 midnight ET onward', () => {
    // Oct 19 midnight EDT = 2026-10-19T04:00:00Z
    expect(isEligibleToPublish(hiring, utc('2026-10-19T04:00:00.000Z'))).toBe(true)
  })
})
