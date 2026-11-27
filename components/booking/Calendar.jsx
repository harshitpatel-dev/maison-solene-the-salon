"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BOOKING_HOURS } from "@/data/bookingSlots";
import { addDays, formatDateLong, fromDateKey, getSlots, toDateKey } from "@/lib/booking";

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const monthStart = (date) => new Date(date.getFullYear(), date.getMonth(), 1);
const addMonths = (date, months) => {
  // Keeps the day where the target month has it, e.g. 31 Jan → 28 Feb.
  const last = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate();
  return new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), last));
};

/**
 * Month grid. Arrow keys move by day and week, Home/End within the week,
 * Page Up/Down by month; Enter or Space selects.
 */
export default function Calendar({ value, onChange, now }) {
  const min = toDateKey(now);
  const max = toDateKey(addDays(now, BOOKING_HOURS.daysAhead));
  const firstOpen = () => {
    for (let offset = 0; offset <= BOOKING_HOURS.daysAhead; offset += 1) {
      const key = toDateKey(addDays(now, offset));
      if (getSlots(key, now).length) return key;
    }
    return min;
  };

  // The one day reachable with Tab; arrows move it.
  const [cursor, setCursor] = useState(() => value ?? firstOpen());
  const moveFocus = useRef(false);
  const gridRef = useRef(null);
  const month = monthStart(fromDateKey(cursor));

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current?.querySelector(`[data-date="${cursor}"]`)?.focus();
  }, [cursor]);

  const clamp = (key) => (key < min ? min : key > max ? max : key);

  const onKeyDown = (event) => {
    const date = fromDateKey(cursor);
    const weekday = (date.getDay() + 6) % 7; // Monday first
    const next = {
      ArrowLeft: () => addDays(date, -1),
      ArrowRight: () => addDays(date, 1),
      ArrowUp: () => addDays(date, -7),
      ArrowDown: () => addDays(date, 7),
      Home: () => addDays(date, -weekday),
      End: () => addDays(date, 6 - weekday),
      PageUp: () => addMonths(date, -1),
      PageDown: () => addMonths(date, 1),
    }[event.key];
    if (!next) return;
    event.preventDefault();
    moveFocus.current = true;
    setCursor(clamp(toDateKey(next())));
  };

  const showMonth = (step) => setCursor(clamp(toDateKey(addMonths(fromDateKey(cursor), step))));

  const lead = (month.getDay() + 6) % 7;
  const length = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [
    ...Array(lead).fill(null),
    ...Array.from({ length }, (_, index) =>
      toDateKey(new Date(month.getFullYear(), month.getMonth(), index + 1)),
    ),
  ];
  // Weeks that are entirely in the past are left out.
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => cells[week * 7 + day] ?? null),
  ).filter((week) => week.some((key) => key && key >= min));
  const title = month.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const arrowClass =
    "grid size-11 cursor-pointer place-items-center border border-brandy/30 text-brandy disabled:cursor-default disabled:opacity-30";

  return (
    <div className="max-w-md">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          className={arrowClass}
          onClick={() => showMonth(-1)}
          disabled={toDateKey(month) <= toDateKey(monthStart(now))}
          aria-label="Previous month"
        >
          <ChevronLeft size={18} strokeWidth={1.25} />
        </button>
        <p id="calendar-month" className="font-serif text-2xl whitespace-nowrap text-brandy sm:text-3xl" aria-live="polite">
          {title}
        </p>
        <button
          type="button"
          className={arrowClass}
          onClick={() => showMonth(1)}
          disabled={toDateKey(month) >= toDateKey(monthStart(fromDateKey(max)))}
          aria-label="Next month"
        >
          <ChevronRight size={18} strokeWidth={1.25} />
        </button>
      </div>

      <table
        ref={gridRef}
        role="grid"
        aria-labelledby="calendar-month"
        className="mt-5 w-full table-fixed border-collapse"
        onKeyDown={onKeyDown}
      >
        <thead>
          <tr>
            {WEEKDAYS.map((day) => (
              <th key={day} scope="col" abbr={day} className="eyebrow pb-3 text-center font-medium">
                {day.slice(0, 2)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week.find(Boolean)}>
              {week.map((key, day) => {
                if (!key) return <td key={`blank-${day}`} />;
                const open = getSlots(key, now).length > 0;
                const selected = key === value;
                return (
                  <td key={key} className="p-0.5 text-center">
                    <button
                      type="button"
                      data-date={key}
                      tabIndex={key === cursor ? 0 : -1}
                      aria-disabled={!open}
                      aria-pressed={selected}
                      aria-label={`${formatDateLong(key)}${open ? "" : ", unavailable"}`}
                      onClick={() => {
                        if (!open) return;
                        setCursor(key);
                        onChange(key);
                      }}
                      className={`h-11 w-full scroll-mt-28 scroll-mb-32 text-sm transition-colors duration-300 ${
                        selected
                          ? "cursor-pointer bg-brandy text-ivory"
                          : open
                            ? "cursor-pointer hover:bg-rose"
                            : "text-ink/35"
                      } ${key === min && !selected ? "underline underline-offset-4" : ""}`}
                    >
                      {Number(key.slice(8))}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
