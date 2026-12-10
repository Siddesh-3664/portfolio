/**
 * Dynamic Experience Calculator
 * Calculates exact career durations dynamically based on joining dates.
 */

// Timeline constants. End dates are exclusive so month boundaries calculate cleanly.
export const CAREER_START_DATE = new Date('2021-06-01T00:00:00');
export const TATA_ELXSI_START = new Date('2021-06-01T00:00:00');
export const TATA_ELXSI_END = new Date('2024-09-01T00:00:00');

export const BOSCH_START = new Date('2024-09-01T00:00:00');
export const BOSCH_END = new Date('2025-03-01T00:00:00');

export const SIXD_TECH_START = new Date('2025-03-01T00:00:00');

const pluralize = (value, singular, plural) => `${value} ${value === 1 ? singular : plural}`;

export function formatDurationParts({ years, months, days }) {
  const parts = [];
  if (years > 0) parts.push(pluralize(years, 'Year', 'Years'));
  if (months > 0) parts.push(pluralize(months, 'Month', 'Months'));
  if (days > 0 || parts.length === 0) parts.push(pluralize(days, 'Day', 'Days'));
  return parts.join(', ');
}

export function calculateExperience(startDate, endDate = new Date()) {
  const diffMs = endDate.getTime() - startDate.getTime();
  if (diffMs <= 0) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      totalYearsFormatted: '0.0 Yrs',
      totalYearsDecimal: 0,
      detailedString: '0y 0m 0d',
      liveDurationString: '0 Days',
      fullString: '0 Days',
      compactString: '0d',
    };
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const previousMonthLastDay = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    days += previousMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const totalYearsDecimal = (totalDays / 365.25).toFixed(1);
  const fullString = formatDurationParts({ years, months, days });
  const compactParts = [];
  if (years > 0) compactParts.push(`${years}y`);
  if (months > 0) compactParts.push(`${months}m`);
  if (days > 0 && years === 0) compactParts.push(`${days}d`);
  const compactString = compactParts.length > 0 ? compactParts.join(' ') : `${days}d`;

  return {
    years,
    months,
    days,
    hours: end.getHours(),
    totalYearsFormatted: `${totalYearsDecimal}+ Yrs`,
    totalYearsDecimal: parseFloat(totalYearsDecimal),
    detailedString: `${years}y ${months}m ${days}d`,
    liveDurationString: fullString,
    fullString,
    compactString,
  };
}

export function getTotalCareerExperience() {
  return calculateExperience(CAREER_START_DATE, new Date());
}

// Rounded-down whole-years label for the completed Tata Elxsi role (e.g. "3+ Yrs").
// Derived from the role start/end constants above so all display strings share one source.
export const TATA_ELXSI_YEARS_LABEL = `${calculateExperience(TATA_ELXSI_START, TATA_ELXSI_END).years}+ Yrs`;

export function getRoleDurations() {
  const currentRole = calculateExperience(SIXD_TECH_START);
  const tataRole = calculateExperience(TATA_ELXSI_START, TATA_ELXSI_END);
  const boschRole = calculateExperience(BOSCH_START, BOSCH_END);

  return {
    sixdTech: {
      dateRange: 'Mar 2025 – Present',
      calculatedDuration: `${currentRole.detailedString} (Live)`,
      fullString: currentRole.fullString,
      compactString: currentRole.compactString,
    },
    bosch: {
      dateRange: 'Sep 2024 – Feb 2025',
      calculatedDuration: boschRole.fullString,
      fullString: `${boschRole.fullString} (Sep 2024 – Feb 2025)`,
      compactString: boschRole.compactString,
    },
    tataElxsi: {
      dateRange: 'Jun 2021 – Aug 2024',
      calculatedDuration: tataRole.fullString,
      fullString: `${tataRole.fullString} (Jun 2021 – Aug 2024)`,
      compactString: tataRole.compactString,
    },
  };
}
