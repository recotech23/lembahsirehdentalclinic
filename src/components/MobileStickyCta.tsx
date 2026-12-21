import { BookOpen, Calendar, Home, Sparkles, User } from 'lucide-react';
import { buildPath } from '../lib/routing';
import type { Lang, RouteId } from '../types/site';

export function MobileStickyCta({
  lang,
  route,
  visible,
  onNavigate,
  onBookClick,
}: {
  lang: Lang;
  route: RouteId;
  visible: boolean;
  onNavigate: (href: string) => void;
  onBookClick: () => void;
}) {
  const isBm = lang === 'bm';

  const items: Array<{
    id: RouteId;
    label: string;
    href: string;
    isActive: boolean;
    Icon: typeof Home;
  }> = [
    {
      id: 'home',
      label: isBm ? 'Utama' : 'Home',
      href: buildPath('home', lang),
      isActive: route === 'home',
      Icon: Home,
    },
    {
      id: 'treatments',
      label: isBm ? 'Rawatan' : 'Treatments',
      href: buildPath('treatments', lang),
      isActive: route === 'treatments' || route === 'braces',
      Icon: Sparkles,
    },
    {
      id: 'guide',
      label: isBm ? 'Panduan' : 'Guide',
      href: buildPath('guide', lang),
      isActive: route === 'guide',
      Icon: BookOpen,
    },
    {
      id: 'dentist',
      label: isBm ? 'Doktor' : 'Dentist',
      href: buildPath('dentist', lang),
      isActive: route === 'dentist',
      Icon: User,
    },
  ];

  return (
    <nav
      aria-label={isBm ? 'Navigasi bawah mudah alih' : 'Mobile bottom navigation'}
      data-shown={visible ? 'true' : 'false'}
      aria-hidden={!visible}
      inert={!visible}
      className="mobile-sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-[var(--hairline-strong)] bg-[var(--dock-bg)] pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-center px-1.5 py-1.5">
        {items.map(({ id, label, href, isActive, Icon }) => (
          <a
            key={id}
            href={href}
            aria-current={isActive ? 'page' : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate(href);
            }}
            className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-semibold transition-colors duration-150 ${
              isActive
                ? 'text-[var(--brand-text)]'
                : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
            }`}
          >
            <span
              className={`inline-flex h-6 w-10 items-center justify-center rounded-full transition-colors duration-150 ${
                isActive ? 'bg-[var(--surface-lavender)]' : ''
              }`}
            >
              <Icon size={17} strokeWidth={isActive ? 2.2 : 1.75} aria-hidden="true" />
            </span>
            <span className="truncate">{label}</span>
          </a>
        ))}

        <button
          type="button"
          onClick={onBookClick}
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-semibold text-[var(--brand-text)] cursor-pointer active:scale-95 transition-transform"
        >
          <span className="inline-flex h-7 w-11 items-center justify-center rounded-full bg-[var(--indigo)] text-[var(--indigo-fg)] shadow-xs">
            <Calendar size={15} strokeWidth={2} aria-hidden="true" />
          </span>
          <span>{isBm ? 'Tempah' : 'Book'}</span>
        </button>
      </div>
    </nav>
  );
}
