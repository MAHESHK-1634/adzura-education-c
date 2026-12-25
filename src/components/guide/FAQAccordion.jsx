import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export function FAQAccordion({ items = [] }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const numberLabel = String(idx + 1).padStart(2, '0');

        return (
          <article
            key={item.id}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden bg-surface ${
              isOpen
                ? 'border-teal/40 shadow-card ring-1 ring-teal/10'
                : 'border-border hover:border-teal/35 hover:shadow-xs'
            }`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                id={`faq-button-${item.id}`}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-start sm:items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer group"
              >
                <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-heading text-xs font-extrabold tabular-nums transition-colors ${
                      isOpen
                        ? 'bg-teal text-surface'
                        : 'bg-teal-soft text-teal group-hover:bg-teal group-hover:text-surface'
                    }`}
                  >
                    {numberLabel}
                  </span>

                  <div className="min-w-0">
                    {item.category && (
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-teal mb-0.5">
                        {item.category}
                      </span>
                    )}
                    <span className="block font-heading text-[15px] sm:text-base lg:text-[17px] font-bold text-navy leading-snug group-hover:text-teal transition-colors">
                      {item.question}
                    </span>
                  </div>
                </div>

                <span
                  className={`mt-0.5 sm:mt-0 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
                    isOpen
                      ? 'bg-navy border-navy text-gold'
                      : 'bg-soft border-border text-navy group-hover:border-teal/40 group-hover:bg-teal-soft group-hover:text-teal'
                  }`}
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={`faq-panel-${item.id}`}
              role="region"
              aria-labelledby={`faq-button-${item.id}`}
              data-open={isOpen}
              className="accordion-content"
            >
              <div className="accordion-inner">
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pl-5 sm:pl-[4.5rem] border-t border-border/70 bg-ivory">
                  <p className="pt-4 text-sm sm:text-[15px] text-slate leading-relaxed">
                    {item.answer}
                  </p>
                  {item.ctaTo && item.ctaLabel && (
                    <div className="mt-4">
                      <Link
                        to={item.ctaTo}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teal hover:text-navy transition-colors"
                      >
                        {item.ctaLabel}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
