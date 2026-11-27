import { BOOKING_HOURS } from "@/data/bookingSlots";

// Dates are "YYYY-MM-DD" in local time. Don't use toISOString: it converts to UTC
// and can move the date by a day.

const pad = (value) => String(value).padStart(2, "0");

export const toDateKey = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export function fromDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export const addDays = (date, days) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

const toMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

/** Start times ("HH:MM") that can still be requested on a date. */
export function getSlots(key, now = new Date()) {
  const date = fromDateKey(key);
  if (BOOKING_HOURS.closedWeekdays.includes(date.getDay())) return [];
  if (key < toDateKey(now) || key > toDateKey(addDays(now, BOOKING_HOURS.daysAhead))) return [];

  const earliest = new Date(now.getTime() + BOOKING_HOURS.leadMinutes * 60000);
  const slots = [];
  for (
    let minutes = toMinutes(BOOKING_HOURS.firstStart);
    minutes <= toMinutes(BOOKING_HOURS.lastStart);
    minutes += BOOKING_HOURS.intervalMinutes
  ) {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, minutes);
    if (start >= earliest) slots.push(`${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`);
  }
  return slots;
}

export const isSlotAvailable = (date, time, now) =>
  Boolean(date && time) && getSlots(date, now).includes(time);

export const formatDateLong = (key) =>
  fromDateKey(key).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export function formatTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return `${hours % 12 || 12}:${pad(minutes)} ${hours < 12 ? "am" : "pm"}`;
}

export const EMPTY_DETAILS = { name: "", email: "", phone: "", notes: "" };

/** Returns { field: message } for anything that needs correcting. */
export function validateDetails({ name, email, phone }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
    errors.email = "Please enter an email address, such as name@example.com.";
  }
  const digits = phone.replace(/\D/g, "").length;
  if (!/^[+\d\s().-]+$/.test(phone.trim()) || digits < 7 || digits > 15) {
    errors.phone = "Please enter a phone number we can reach you on.";
  }
  return errors;
}

/** The furthest step the visitor has earned, so a URL can't skip ahead. */
export function furthestStep({ items, date, time, details }) {
  if (items.length === 0) return 1;
  if (!isSlotAvailable(date, time)) return 2;
  if (Object.keys(validateDetails(details)).length > 0) return 3;
  return 4;
}
