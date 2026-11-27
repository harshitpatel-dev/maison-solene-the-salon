// Illustrative values. Replace with the salon's real hours before launch.
// There is no availability check: visitors request a time and the salon confirms it.

export const BOOKING_HOURS = {
  firstStart: "10:00",
  lastStart: "18:00",
  intervalMinutes: 30,
  leadMinutes: 60, // earliest same-day request, counted from now
  daysAhead: 60,
  closedWeekdays: [], // 0 = Sunday … 6 = Saturday
};
