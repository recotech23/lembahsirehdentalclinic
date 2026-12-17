import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '../types/site';

export function Breadcrumbs({
  items,
  onNavigate,
  className = '',
}: {
  items: BreadcrumbItem[];
  onNavigate: (href: string) => void;
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight size={13} className="text-[var(--subtle-text)]" aria-hidden="true" />}
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.href!);
                  }}
                  className="transition-colors hover:text-[var(--brand-text)]"
                >
                  {item.label}
                </a>
              ) : (
                <span aria-current={isLast ? 'page' : undefined} className="font-semibold text-[var(--brand-text)]">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
