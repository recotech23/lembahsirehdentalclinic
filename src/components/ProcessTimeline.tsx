import type { TreatmentProcessStep } from '../types/treatment';

export function ProcessTimeline({ steps }: { steps: TreatmentProcessStep[] }) {
  return (
    <ol className="hairline-t divide-y divide-[var(--hairline)]">
      {steps.map((step, index) => (
        <li
          key={step.stepNumber}
          className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-7"
        >
          <div className="flex items-center gap-3 sm:col-span-2">
            <span
              className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-xs font-bold tracking-[0.08em] text-[var(--brand-text)]"
              aria-hidden="true"
            >
              {step.stepNumber}
            </span>
            <span className="sr-only">Step {index + 1}</span>
          </div>

          <div className="sm:col-span-4">
            <h3 className="font-serif-editorial text-2xl sm:text-[1.75rem] leading-snug text-[var(--ink)]">
              {step.title}
            </h3>
          </div>

          <div className="sm:col-span-6">
            <p className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
