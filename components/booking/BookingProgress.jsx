import { Check } from "lucide-react";

/** Four markers on a line. Steps already reached can be revisited. */
export default function BookingProgress({ steps, current, furthest, onSelect }) {
  const filled = (current - 1) / (steps.length - 1);

  return (
    <nav aria-label="Booking progress" className="relative">
      {/* The line runs from the first marker to the last, three quarters across. */}
      <span className="absolute top-[0.8rem] right-1/4 left-0 h-px bg-brandy/25" aria-hidden="true">
        <span
          className="block h-full origin-left bg-brandy motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-silk"
          style={{ transform: `scaleX(${filled})` }}
        />
      </span>
      <ol className="relative grid grid-cols-4">
        {steps.map((step, index) => {
          const number = index + 1;
          const active = number === current;
          const done = number < furthest && !active;
          const reachable = number <= furthest && !active;
          const Tag = reachable ? "button" : "span";

          return (
            <li key={step.label}>
              <Tag
                {...(reachable ? { type: "button", onClick: () => onSelect(number) } : {})}
                aria-current={active ? "step" : undefined}
                className={`group flex min-h-11 flex-col items-start gap-3 pr-2 text-left ${
                  reachable ? "cursor-pointer" : ""
                }`}
              >
                <span
                  className={`ml-1 grid size-[1.15rem] rotate-45 place-items-center border border-brandy transition-colors duration-500 ${
                    active ? "bg-brandy" : done ? "bg-rose" : "bg-ivory"
                  }`}
                  style={{ marginTop: "0.25rem" }}
                  aria-hidden="true"
                >
                  {done && <Check size={11} strokeWidth={2.5} className="-rotate-45 text-ink" />}
                </span>
                <span
                  className={`eyebrow whitespace-nowrap group-hover:underline group-hover:underline-offset-4 ${
                    active ? "text-brandy" : "text-ink/75"
                  } ${active ? "" : "max-sm:sr-only"}`}
                >
                  <span className="max-sm:hidden">0{number} </span>
                  {step.label}
                  {done && <span className="sr-only"> (completed)</span>}
                </span>
              </Tag>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
