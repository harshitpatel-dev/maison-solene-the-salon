import Image from "next/image";
import { Check } from "lucide-react";
import QuantityStepper from "@/components/QuantityStepper";
import { useCart } from "@/context/CartContext";
import { TREATMENT_CATEGORIES } from "@/data/treatmentCategories";
import { formatDuration, formatPrice } from "@/lib/format";

/** Reads and writes the cart directly, so the two can never disagree. */
export default function StepTreatment() {
  const { items, add, remove, setQuantity } = useCart();

  return (
    <div className="space-y-12">
      {TREATMENT_CATEGORIES.map((category) => (
        <fieldset key={category.id} data-step-item>
          <legend className="eyebrow mb-4 flex w-full items-center gap-4 text-brandy">
            <span>
              {category.number} · {category.name}
            </span>
            <span className="h-px grow bg-brandy/25" aria-hidden="true" />
          </legend>
          <ul className="space-y-2">
            {category.treatments.map((treatment) => {
              const chosen = items.find((item) => item.id === treatment.id);
              return (
                <li
                  key={treatment.id}
                  className={`flex flex-wrap items-center justify-end gap-x-4 border transition-colors duration-500 ${
                    chosen ? "border-brandy bg-cream" : "border-brandy/15 hover:bg-cream/70"
                  }`}
                >
                  <label className="relative flex min-w-0 grow basis-64 cursor-pointer items-center gap-4 p-3 has-focus-visible:outline-2 has-focus-visible:outline-brandy">
                    <input
                      type="checkbox"
                      className="sr-only scroll-mt-28 scroll-mb-32"
                      checked={Boolean(chosen)}
                      onChange={() =>
                        chosen ? remove(treatment.id) : add(treatment.id, { silent: true })
                      }
                    />
                    <span
                      className={`grid size-6 flex-none place-items-center border border-brandy transition-colors duration-300 ${
                        chosen ? "bg-brandy text-ivory" : ""
                      }`}
                      aria-hidden="true"
                    >
                      {chosen && <Check size={15} strokeWidth={2} />}
                    </span>
                    <span className="relative size-16 flex-none overflow-hidden max-[26rem]:hidden">
                      <Image src={treatment.image} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-serif text-2xl leading-tight text-brandy">
                        {treatment.name}
                      </span>
                      <span className="mt-1 block text-sm">
                        {[formatDuration(treatment.duration), formatPrice(treatment.price)]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    </span>
                  </label>
                  {chosen && (
                    <div className="pr-3 pb-3 sm:pb-0">
                      <QuantityStepper
                        name={treatment.name}
                        quantity={chosen.quantity}
                        onChange={(quantity) => setQuantity(treatment.id, quantity)}
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}
    </div>
  );
}
