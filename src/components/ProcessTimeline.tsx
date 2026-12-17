import { PHOTOS } from '../lib/clinic';
import type { TreatmentProcessStep } from '../types/treatment';
import { ProcessStepVisual } from './ProcessStepVisual';
import { ResponsivePhoto } from './ResponsivePhoto';

export function ProcessTimeline({ steps }: { steps: TreatmentProcessStep[] }) {
  const hasVisuals = steps.some((step) => Boolean(step.visualKey || step.photoKey));

  if (!hasVisuals) {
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

  return (
    <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, index) => {
        const photo = step.photoKey ? PHOTOS[step.photoKey] : undefined;
        return (
          <li
            key={step.stepNumber}
            className="group theme-surface relative flex flex-col overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-text)]"
          >
            <div className="relative">
              {photo ? (
                <div className="photo-zoom aspect-[16/10] w-full overflow-hidden border-b border-[var(--hairline)] bg-[var(--surface-lavender)]">
                  <ResponsivePhoto
                    photo={photo}
                    alt={step.photoAlt ?? step.title}
                    sizes="(max-width: 767px) 92vw, 380px"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : step.visualKey ? (
                <ProcessStepVisual visualKey={step.visualKey} />
              ) : null}

              <span
                className="absolute left-4 top-4 inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--header-bg)] px-2.5 text-xs font-bold tracking-[0.08em] text-[var(--brand-text)] backdrop-blur-md"
                aria-hidden="true"
              >
                {step.stepNumber}
              </span>
              <span className="sr-only">Step {index + 1}</span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-serif-editorial text-2xl sm:text-[1.65rem] leading-snug text-[var(--ink)]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
