import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export interface AccordionLink {
  label: string;
  to: string;
}

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
  links?: AccordionLink[];
}

interface AccordionGroupProps {
  items: AccordionEntry[];
  defaultOpenId?: string;
  compact?: boolean;
}

export function AccordionGroup({
  items,
  defaultOpenId,
  compact = false,
}: AccordionGroupProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    defaultOpenId ? { [defaultOpenId]: true } : {}
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div
      data-component-id="accordion-group"
      data-component-type="accordion"
      data-component-variant="group"
      className={`flex flex-col ${compact ? "gap-gutter-sm" : "gap-gutter-md"}`}
    >
      {items.map((item) => {
        const isOpen = Boolean(openIds[item.id]);
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-btn-${item.id}`;

        // The trigger bleeds into the card padding so the whole header band is
        // tappable (48px tall on desktop, 44px in the compact variant). While
        // the panel is closed the trigger fills the entire card, so a tap
        // anywhere on the card opens it.
        // While the panel is closed the trigger also absorbs the card's bottom
        // padding, so the entire card is one 56px+ touch target.
        const triggerSpacing = compact
          ? `-mx-gutter-md -mt-gutter-md w-[calc(100%_+_2rem)] px-gutter-md pt-gutter-md ${
              isOpen ? "pb-1" : "-mb-gutter-md pb-gutter-md"
            }`
          : `-mx-gutter-lg -mt-gutter-lg w-[calc(100%_+_3rem)] px-gutter-lg pt-gutter-lg ${
              isOpen ? "" : "-mb-gutter-lg pb-gutter-lg"
            }`;

        return (
          <div
            key={item.id}
            className={`rounded-md border border-outline-variant bg-surface ${
              compact ? "p-gutter-md" : "p-gutter-lg"
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className={`flex cursor-pointer items-center justify-between gap-gutter-md text-left font-title text-title-md text-on-surface ${triggerSpacing}`}
            >
              <span>{item.question}</span>
              <ChevronDown
                size={20}
                className={`shrink-0 text-on-surface-variant transition-transform duration-surface-enter ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className={`${
                compact ? "mt-2 pt-2" : "mt-gutter-md pt-gutter-md"
              } border-t border-outline-variant`}
            >
              <p
                className={`font-body ${
                  compact ? "text-body-sm" : "text-body-md"
                } text-on-surface-variant`}
              >
                {item.answer}
              </p>
              {item.links && item.links.length > 0 && (
                <ul className="mt-2 flex flex-wrap gap-x-gutter-md gap-y-1">
                  {item.links.map((link) => (
                    <li key={link.to + link.label}>
                      <Link
                        to={link.to}
                        className="font-label text-label-md text-primary hover:underline"
                      >
                        {link.label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
