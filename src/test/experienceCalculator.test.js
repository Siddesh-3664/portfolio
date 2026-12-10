import { describe, expect, it } from 'vitest';
import {
  calculateExperience,
  formatDurationParts,
  getRoleDurations,
  TATA_ELXSI_START,
  TATA_ELXSI_END,
  BOSCH_START,
  BOSCH_END,
} from '../utils/experienceCalculator';

describe('experienceCalculator', () => {
  it('calculates the Tata Elxsi role as exactly 3 years and 3 months', () => {
    const result = calculateExperience(TATA_ELXSI_START, TATA_ELXSI_END);
    expect({ years: result.years, months: result.months, days: result.days }).toEqual({ years: 3, months: 3, days: 0 });
    expect(result.fullString).toBe('3 Years, 3 Months');
    expect(result.compactString).toBe('3y 3m');
  });

  it('calculates the Bosch deployment as exactly 6 months', () => {
    const result = calculateExperience(BOSCH_START, BOSCH_END);
    expect({ years: result.years, months: result.months, days: result.days }).toEqual({ years: 0, months: 6, days: 0 });
    expect(result.fullString).toBe('6 Months');
  });

  it('keeps years in full duration strings for roles longer than one year', () => {
    const roles = getRoleDurations();
    expect(roles.tataElxsi.fullString).toContain('3 Years');
    expect(roles.tataElxsi.fullString).toContain('Jun 2021 – Aug 2024');
  });

  it('formats zero and partial durations without dropping larger units', () => {
    expect(formatDurationParts({ years: 2, months: 0, days: 4 })).toBe('2 Years, 4 Days');
    expect(formatDurationParts({ years: 0, months: 0, days: 0 })).toBe('0 Days');
  });

  it('returns a safe zero duration for future start dates', () => {
    const result = calculateExperience(new Date('2999-01-01T00:00:00'), new Date('2026-01-01T00:00:00'));
    expect(result.fullString).toBe('0 Days');
    expect(result.compactString).toBe('0d');
  });
});
