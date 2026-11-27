"use client";

import Calendar from "@/components/booking/Calendar";
import { useBooking } from "@/context/BookingContext";
import { formatDateLong, formatTime, getSlots } from "@/lib/booking";

const PERIODS = [
  { label: "Morning", includes: (time) => time < "12:00" },
  { label: "Afternoon", includes: (time) => time >= "12:00" && time < "17:00" },
  { label: "Evening", includes: (time) => time >= "17:00" },
];

export default function StepDateTime() {
  const { date, setDate, time, setTime } = useBooking();
  const now = new Date();
  const slots = date ? getSlots(date, now) : [];

  const chooseDate = (key) => {
    setDate(key);
    if (time && !getSlots(key, now).includes(time)) setTime(null);
  };

  return (
    <div className="space-y-12">
      <div data-step-item>
        <Calendar value={date} onChange={chooseDate} now={now} />
      </div>

      <div data-step-item>
        {!date ? (
          <p className="text-sm">Choose a date to see the times.</p>
        ) : slots.length === 0 ? (
          <p className="text-sm">No times are left on this date. Please choose another.</p>
        ) : (
          <fieldset>
            <legend className="font-serif text-2xl text-brandy">{formatDateLong(date)}</legend>
            {PERIODS.map(({ label, includes }) => {
              const times = slots.filter(includes);
              if (!times.length) return null;
              return (
                <div key={label} className="mt-5">
                  <p className="eyebrow mb-3">{label}</p>
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
                    {times.map((slot) => (
                      <label
                        key={slot}
                        className="relative flex min-h-11 cursor-pointer items-center justify-center border border-brandy/30 text-sm transition-colors duration-300 hover:bg-rose has-checked:border-brandy has-checked:bg-brandy has-checked:text-ivory has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brandy"
                      >
                        <input
                          type="radio"
                          name="time"
                          value={slot}
                          checked={time === slot}
                          onChange={() => setTime(slot)}
                          className="sr-only scroll-mt-28 scroll-mb-32"
                        />
                        {formatTime(slot)}
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </fieldset>
        )}
        <p className="mt-6 text-sm">
          Times are requests, not confirmed availability. The salon will confirm yours.
        </p>
      </div>
    </div>
  );
}
