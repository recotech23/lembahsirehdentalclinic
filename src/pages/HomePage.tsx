import { useEffect, useRef } from 'react';
import { FindYourCareSection } from '../components/FindYourCareSection';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { ClinicExperienceSceneV2 } from '../components/v2/ClinicExperienceSceneV2';
import { ContactSceneV2 } from '../components/v2/ContactSceneV2';
import { DentistSceneV2 } from '../components/v2/DentistSceneV2';
import { HeroSceneV2 } from '../components/v2/HeroSceneV2';
import { PatientJourneySceneV2 } from '../components/v2/PatientJourneySceneV2';
import { TreatmentsSceneV2 } from '../components/v2/TreatmentsSceneV2';
import { trackConversionEvent } from '../lib/analytics';
import { buildGeneralWhatsAppEnquiryUrl } from '../lib/clinic';
import { ensureGsapPlugins, scrollToPosition } from '../lib/smoothScroll';
import type { BookingRequestOptions, DayInfo, Lang, ServiceId } from '../types/site';

let hasPlayedHeroEntranceV2 = false;

export function HomePage({
  lang,
  dayInfo,
  onNavigate,
  onNavigateToService,
  onOpenBooking,
}: {
  lang: Lang;
  dayInfo: DayInfo;
  onNavigate: (href: string) => void;
  onNavigateToService: (serviceId: ServiceId) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isBm = lang === 'bm';
  const generalWhatsAppHref = buildGeneralWhatsAppEnquiryUrl(lang);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof window === 'undefined') return;

    const gsap = ensureGsapPlugins();
    const mm = gsap.matchMedia();

    // Desktop: Full hybrid storytelling motion (hero camera drift, soft masks, layered parallax, staggered entrances)
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Scene 01 — Subtle hero camera entrance & gentle scroll exit parallax
        const heroBg = root.querySelector<HTMLElement>('[data-v2-hero-bg]');
        const heroSection = root.querySelector<HTMLElement>('[data-v2-scene="hero"]');
        if (heroBg && heroSection) {
          gsap.fromTo(
            heroBg,
            { scale: 1.075 },
            { scale: 1.01, duration: 2.1, ease: 'power2.out' }
          );

          gsap.to(heroBg, {
            yPercent: 9,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }

        // Scene 01 — Staggered hero typography reveal (plays once per session load)
        if (!hasPlayedHeroEntranceV2) {
          const heroItems = root.querySelectorAll<HTMLElement>('[data-v2-hero-stagger]');
          if (heroItems.length > 0) {
            gsap.fromTo(
              heroItems,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.72,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              }
            );
          }
          hasPlayedHeroEntranceV2 = true;
        }

        // Scene-scoped staggered text & element reveals
        const scenes = root.querySelectorAll<HTMLElement>('[data-v2-scene]');
        scenes.forEach((scene) => {
          if (scene.dataset.v2Scene === 'hero') return;
          const items = scene.querySelectorAll<HTMLElement>('[data-v2-stagger]');
          if (items.length > 0) {
            gsap.fromTo(
              items,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.56,
                stagger: 0.055,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: scene,
                  start: 'top 90%',
                  once: true,
                },
              }
            );
          }
        });

        // Scene 03 — Staggered treatment category rows
        const treatmentRows = root.querySelectorAll<HTMLElement>('[data-v2-treatment-item]');
        if (treatmentRows.length > 0) {
          gsap.fromTo(
            treatmentRows,
            { opacity: 0, x: -12 },
            {
              opacity: 1,
              x: 0,
              duration: 0.55,
              stagger: 0.07,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: treatmentRows[0],
                start: 'top 86%',
                once: true,
              },
            }
          );
        }

        // Scene 04 — Staggered clinical facility cards
        const facilityCards = root.querySelectorAll<HTMLElement>('[data-v2-facility-card]');
        if (facilityCards.length > 0) {
          gsap.fromTo(
            facilityCards,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: facilityCards[0],
                start: 'top 86%',
                once: true,
              },
            }
          );
        }

        // Soft clip-path image reveal animations (opacity kept at 1 for WCAG contrast at all scroll positions)
        const maskedFrames = root.querySelectorAll<HTMLElement>('[data-v2-mask-reveal]');
        maskedFrames.forEach((frame) => {
          gsap.fromTo(
            frame,
            {
              clipPath: 'inset(6% 0% 6% 0% round 24px)',
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              duration: 0.9,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: frame,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });

        // Subtle layered scrub parallax on architectural clinic photography
        const parallaxNodes = root.querySelectorAll<HTMLElement>('[data-v2-parallax]');
        parallaxNodes.forEach((node) => {
          const mode = node.dataset.v2Parallax;
          const delta = mode === 'deep' ? 5.5 : mode === 'soft' ? 4 : 2.5;
          gsap.fromTo(
            node,
            { yPercent: -delta },
            {
              yPercent: delta,
              ease: 'none',
              scrollTrigger: {
                trigger: node.parentElement ?? node,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      }, root);

      return () => ctx.revert();
    });

    // Tablet: Reduced motion intensity — soft fade-ups only, no scrub parallax, no pinning
    mm.add('(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const scenes = root.querySelectorAll<HTMLElement>('[data-v2-scene]');
        scenes.forEach((scene) => {
          if (scene.dataset.v2Scene === 'hero') return;
          const items = scene.querySelectorAll<HTMLElement>('[data-v2-stagger]');
          if (items.length > 0) {
            gsap.fromTo(
              items,
              { opacity: 0, y: 12 },
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.05,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: scene,
                  start: 'top 88%',
                  once: true,
                },
              }
            );
          }
        });
      }, root);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
    };
  }, [lang]);

  const handleScrollToDentist = () => {
    const target = document.getElementById('meet-dentist');
    if (target) {
      scrollToPosition(target, { offset: -76 });
    }
  };

  return (
    <div ref={containerRef} className="v2-home">
      {/* Scene 01 — Cinematic Editorial Hero + Subtle Trust Marquee */}
      <HeroSceneV2
        lang={lang}
        dayInfo={dayInfo}
        onOpenBooking={onOpenBooking}
        onScrollNext={handleScrollToDentist}
      />

      {/* Scene 02 — Meet the Dentist (Split-Screen Editorial + Authentic Team Portrait) */}
      <DentistSceneV2
        lang={lang}
        onNavigate={onNavigate}
        onOpenBooking={onOpenBooking}
      />

      {/* Scene 03 — Signature Treatments (Interactive Hover Preview + Direct Page Links) */}
      <TreatmentsSceneV2
        lang={lang}
        onNavigate={onNavigate}
        onNavigateToService={onNavigateToService}
        onOpenBooking={onOpenBooking}
      />

      {/* Preserved Interactive Smile Discovery Companion ("Let's Start With Your Smile.") */}
      <div className="hairline-t bg-[var(--canvas)]">
        <FindYourCareSection
          lang={lang}
          onNavigate={onNavigate}
          onOpenBooking={onOpenBooking}
          onExploreTreatment={onNavigateToService}
        />
      </div>

      {/* Scene 04 — Clinic Experience (Large-Format Clinic Photography + 4.8★ Patient Voices) */}
      <ClinicExperienceSceneV2 lang={lang} onNavigate={onNavigate} />

      {/* Scene 05 — Patient Journey (Desktop Pinned Storytelling / Mobile Natural Vertical Steps) */}
      <PatientJourneySceneV2
        lang={lang}
        onNavigate={onNavigate}
        onOpenBooking={onOpenBooking}
      />

      {/* Scene 06 — Contact & Booking Finale */}
      <ContactSceneV2
        lang={lang}
        dayInfo={dayInfo}
        onNavigate={onNavigate}
        onOpenBooking={onOpenBooking}
      />

      {/* Subtle Desktop-Only Floating WhatsApp Quick Enquiry Pill (Mobile uses bottom Contact sheet) */}
      <a
        href={generalWhatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackConversionEvent('whatsapp_enquiry_click', 'floating_desktop_pill')}
        aria-label={isBm ? 'Konsultasi WhatsApp pantas' : 'Quick WhatsApp Consultation'}
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--indigo)] px-4.5 py-3 text-xs font-semibold text-[var(--indigo-fg)] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--indigo-hover)] active:scale-95"
      >
        <WhatsAppIcon size={17} className="flex-none" />
        <span>{isBm ? 'Konsultasi WhatsApp' : 'WhatsApp Consultation'}</span>
      </a>
    </div>
  );
}
