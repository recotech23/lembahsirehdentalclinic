export type ConversionEventName =
  | 'whatsapp_enquiry_click'
  | 'booking_modal_open'
  | 'booking_request_click'
  | 'directions_click';

/**
 * Privacy-preserving conversion event hook.
 * Strictly emits only the event name and UI placement source.
 * Never transmits patient names, symptoms, selected treatments, dates, or PHI.
 * Does not load or activate any third-party analytics scripts.
 */
export function trackConversionEvent(event: ConversionEventName, source: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(
      new CustomEvent('lsdc:conversion', {
        detail: { event, source },
      })
    );
  } catch {
    // ignore event dispatch errors
  }
}
