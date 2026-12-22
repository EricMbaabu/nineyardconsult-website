/** Kente-inspired woven line pattern overlay. Parent must be position: relative. */
export function KentePattern({ opacity }: { opacity?: number }) {
  return <div className="kente-pattern" aria-hidden="true" style={opacity !== undefined ? { opacity } : undefined} />;
}
