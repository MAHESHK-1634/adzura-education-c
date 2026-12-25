import {
  Building2,
  CheckCircle2,
  ClipboardList,
  Compass,
  Wallet,
} from 'lucide-react';
import { ADMISSION_JOURNEY_STEPS } from '../../data/services';

const STEP_ICONS = [ClipboardList, Compass, Building2, Wallet, CheckCircle2];

export function AdmissionTimeline({ steps = ADMISSION_JOURNEY_STEPS }) {
  return (
    <ol className="space-y-4 reveal-stagger">
      {steps.map((item, idx) => {
        const Icon = STEP_ICONS[idx % STEP_ICONS.length];
        const isLast = idx === steps.length - 1;

        return (
          <li key={item.step} className="relative flex items-stretch gap-3 sm:gap-5">
            {/* Step Node + Inter-Step Connector Line */}
            <div className="flex flex-col items-center shrink-0">
              <span className="relative z-10 inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-navy font-heading text-xs sm:text-sm font-extrabold text-gold shadow-xs tabular-nums">
                {item.step}
              </span>
              {!isLast && (
                <span
                  className="mt-2 w-[2px] flex-1 rounded-full bg-gradient-to-b from-teal/50 to-border"
                  aria-hidden="true"
                />
              )}
            </div>

            {/* Wide Horizontal Step Card */}
            <div className="flex-1 min-w-0 pb-1">
              <div className="group rounded-2xl border border-border bg-soft p-4 sm:p-6 shadow-2xs transition-all duration-200 hover:bg-surface hover:shadow-card hover:border-teal/35">
                <div className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4">
                  <div className="flex items-center gap-2.5 sm:block">
                    <span className="inline-flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-surface text-teal border border-border shadow-2xs transition-transform duration-200 group-hover:scale-105 group-hover:bg-teal-soft group-hover:border-teal/20">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <h3 className="sm:hidden font-heading text-[15px] font-bold text-navy group-hover:text-teal transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <div className="min-w-0">
                    <h3 className="hidden sm:block font-heading text-lg font-bold text-navy group-hover:text-teal transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="sm:mt-1.5 text-sm text-slate leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
