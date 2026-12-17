import { Award, Globe, ShieldCheck, Stethoscope, UserRound } from 'lucide-react';
import { PHOTOS } from '../lib/clinic';
import type { DentistProfile, Lang } from '../types/site';
import { ResponsivePhoto } from './ResponsivePhoto';

const LABELS = {
  en: {
    qualifications: 'Qualifications',
    credentials: 'Professional Credentials',
    areas: 'Areas of Practice',
    languages: 'Languages Spoken',
    portraitPending: 'Individual portrait awaiting clinic photography',
  },
  bm: {
    qualifications: 'Kelayakan',
    credentials: 'Pendaftaran Profesional',
    areas: 'Bidang Amalan',
    languages: 'Bahasa Pertuturan',
    portraitPending: 'Potret individu menunggu fotografi rasmi klinik',
  },
};

export function DentistProfileCard({
  profile,
  lang,
}: {
  profile: DentistProfile;
  lang: Lang;
}) {
  const labels = LABELS[lang];
  const photo = profile.photoKey ? PHOTOS[profile.photoKey] : undefined;

  return (
    <article className="theme-surface flex flex-col overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)]">
      {/* Portrait / Visual Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--hairline)] bg-[var(--surface-lavender)]">
        {photo && !profile.isPlaceholderPortrait ? (
          <div className="photo-zoom h-full w-full">
            <ResponsivePhoto
              photo={photo}
              alt={profile.photoAlt ?? profile.name}
              sizes="(max-width: 767px) 92vw, 520px"
              className={`h-full w-full object-cover ${profile.photoObjectPosition ?? 'object-center'}`}
            />
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)]">
              <UserRound size={28} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <p className="max-w-xs text-xs font-medium text-[var(--muted)]">{labels.portraitPending}</p>
          </div>
        )}

        {profile.verificationNote && (
          <div className="absolute left-3.5 top-3.5 right-3.5 flex justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--header-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--brand-text)] backdrop-blur-md">
              <ShieldCheck size={12} className="flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
              <span>{profile.verificationNote}</span>
            </span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">{profile.role}</p>
          <h3 className="font-serif-editorial mt-1.5 text-3xl leading-tight text-[var(--ink)]">{profile.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-body)]">{profile.bio}</p>

          <dl className="mt-6 space-y-3.5 border-t border-[var(--hairline)] pt-5 text-sm">
            <div className="flex items-start gap-2.5">
              <Award size={16} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                  {labels.qualifications}
                </dt>
                <dd className="mt-0.5 text-[var(--ink)]">{profile.qualifications}</dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <ShieldCheck size={16} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                  {labels.credentials}
                </dt>
                <dd className="mt-0.5 text-[var(--ink)]">{profile.credentials}</dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Stethoscope size={16} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                  {labels.areas}
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {profile.areasOfPractice.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center rounded-full bg-[var(--surface-lavender)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]"
                    >
                      {area}
                    </span>
                  ))}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Globe size={16} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                  {labels.languages}
                </dt>
                <dd className="mt-0.5 text-[var(--ink)]">{profile.languages.join(' · ')}</dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}
