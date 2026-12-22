/** Mudcloth-inspired dot pattern overlay. Parent must be position: relative. */
export function MudclothPattern({ opacity }: { opacity?: number }) {
  return <div className="mudcloth-pattern" aria-hidden="true" style={opacity !== undefined ? { opacity } : undefined} />;
}
