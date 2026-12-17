import { TreatmentDetailTemplate } from '../components/TreatmentDetailTemplate';
import { BRACES_TREATMENT } from '../data/treatments/braces';
import type { BookingRequestOptions, Lang, ServiceId } from '../types/site';

export function BracesPage({
  lang,
  onNavigate,
  onNavigateToService,
  onOpenBooking,
}: {
  lang: Lang;
  onNavigate: (href: string) => void;
  onNavigateToService: (serviceId: ServiceId) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  return (
    <TreatmentDetailTemplate
      data={BRACES_TREATMENT[lang]}
      lang={lang}
      onNavigate={onNavigate}
      onNavigateToService={onNavigateToService}
      onOpenBooking={onOpenBooking}
    />
  );
}
