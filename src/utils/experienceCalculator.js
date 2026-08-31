/**
 * Dynamic Experience Calculator
 * Calculates exact career durations dynamically based on joining dates.
 */

// Timeline constants
export const CAREER_START_DATE = new Date('2021-06-01T00:00:00'); // Tata Elxsi start
export const TATA_ELXSI_START = new Date('2021-06-01T00:00:00');
export const TATA_ELXSI_END = new Date('2024-08-31T23:59:59');

export const BOSCH_START = new Date('2024-09-01T00:00:00');
export const BOSCH_END = new Date('2025-02-28T23:59:59');

export const SIXD_TECH_START = new Date('2025-03-01T00:00:00');

export function calculateExperience(startDate, endDate = new Date()) {
  const diffMs = endDate.getTime() - startDate.getTime();
  if (diffMs <= 0) return { years: 0, months: 0, days: 0, hours: 0, totalYearsFormatted: '0.0 Yrs' };

  const start = new Date(startDate);
  const end = new Date(endDate);

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    // Days in previous month
    const prevMonthLastDay = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    days += prevMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const hours = end.getHours();
  const totalYearsDecimal = (years + (months / 12) + (days / 365.25)).toFixed(1);

  return {
    years,
    months,
    days,
    hours,
    totalYearsFormatted: `${totalYearsDecimal}+ Yrs`,
    totalYearsDecimal: parseFloat(totalYearsDecimal),
    detailedString: `${years}y ${months}m ${days}d`,
    liveDurationString: `${years} Yrs, ${months} Mos, ${days} Days`,
  };
}

export function getTotalCareerExperience() {
  // Tata Elxsi duration
  const tataMs = TATA_ELXSI_END.getTime() - TATA_ELXSI_START.getTime();
  // Bosch duration
  const boschMs = BOSCH_END.getTime() - BOSCH_START.getTime();
  // 6D Tech duration (live)
  const sixdMs = Math.max(0, new Date().getTime() - SIXD_TECH_START.getTime());

  const totalMs = tataMs + boschMs + sixdMs;
  const totalDays = Math.floor(totalMs / (1000 * 60 * 60 * 24));
  
  const years = Math.floor(totalDays / 365.25);
  const remainingDays = Math.floor(totalDays % 365.25);
  const months = Math.floor(remainingDays / 30.4375);
  const days = Math.floor(remainingDays % 30.4375);
  const hours = new Date().getHours();

  const totalYearsDecimal = (years + (months / 12) + (days / 365.25)).toFixed(1);

  return {
    years,
    months,
    days,
    hours,
    totalYearsFormatted: `${totalYearsDecimal}+ Yrs`,
    totalYearsDecimal: parseFloat(totalYearsDecimal),
    detailedString: `${years}y ${months}m ${days}d`,
    liveDurationString: `${years} Yrs, ${months} Mos, ${days} Days`,
  };
}

export function getRoleDurations() {
  const currentRole = calculateExperience(SIXD_TECH_START);
  const tataRole = calculateExperience(TATA_ELXSI_START, TATA_ELXSI_END);
  const boschRole = calculateExperience(BOSCH_START, BOSCH_END);

  return {
    sixdTech: {
      dateRange: 'Mar 2025 – Present',
      calculatedDuration: `${currentRole.years > 0 ? `${currentRole.years}y ` : ''}${currentRole.months}m ${currentRole.days}d (Live)`,
      fullString: `${currentRole.months} Months, ${currentRole.days} Days`,
    },
    bosch: {
      dateRange: 'Sep 2024 – Feb 2025',
      calculatedDuration: '6 Months',
      fullString: '6 Months (Sep 2024 – Feb 2025)',
    },
    tataElxsi: {
      dateRange: 'Jun 2021 – Aug 2024',
      calculatedDuration: '3.2 Years',
      fullString: '3 Years, 3 Months (3.2 Yrs)',
    },
  };
}
