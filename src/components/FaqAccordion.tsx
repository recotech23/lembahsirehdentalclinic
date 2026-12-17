import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqItem } from '../types/site';

export function FaqAccordion({
  items,
  idPrefix = 'faq',
  defaultOpenId,
}: {
  items: FaqItem[];
  idPrefix?: string;
  defaultOpenId?: string | null;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="hairline-t">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `${idPrefix}-trigger-${item.id}`;
        const panelId = `${idPrefix}-panel-${item.id}`;
        return (
          <article
            key={item.id}
            data-open={isOpen}
            className="service-row hairline-b transition-colors hover:bg-[var(--surface-faq-hover)]"
          >
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 py-5 sm:py-6 text-left cursor-pointer"
            >
              <h3 className="font-serif-editorial text-2xl sm:text-[1.75rem] leading-snug text-[var(--ink)]">
                {item.q}
              </h3>
              <span
                className={`inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border transition-colors duration-300 ${
                  isOpen
                    ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                    : 'border-[var(--hairline-subtle)] bg-[var(--surface-white)] text-[var(--brand-text)]'
                }`}
                aria-hidden="true"
              >
                <Plus size={17} className="service-plus-icon" />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className="service-accordion"
            >
              <div className="service-accordion-inner">
                <p className="pb-6 pr-8 sm:pr-12 text-sm sm:text-base leading-relaxed text-[var(--muted)]">{item.a}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
