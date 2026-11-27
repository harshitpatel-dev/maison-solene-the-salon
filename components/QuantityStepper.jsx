import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/context/CartContext";

const stepClass =
  "grid size-11 cursor-pointer place-items-center disabled:cursor-default disabled:opacity-30";

export default function QuantityStepper({ name, quantity, onChange }) {
  return (
    <div className="flex items-center border border-brandy/30 text-brandy">
      <button
        type="button"
        className={stepClass}
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
        aria-label={`Decrease quantity of ${name}`}
      >
        <Minus size={14} />
      </button>
      <span className="w-6 text-center text-sm text-ink" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className={stepClass}
        disabled={quantity >= MAX_QUANTITY}
        onClick={() => onChange(quantity + 1)}
        aria-label={`Increase quantity of ${name}`}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
