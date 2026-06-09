import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ } from "@/data/spellbound";

const FAQAccordion = ({ items }: { items: FAQ[] }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="rounded-2xl bg-card border border-border overflow-hidden">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 text-left p-5 hover:bg-muted/40 transition-colors"
            >
              <span className="font-medium text-base">{f.q}</span>
              <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-muted-foreground leading-relaxed text-sm">{f.a}</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default FAQAccordion;
