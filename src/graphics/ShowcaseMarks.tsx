/**
 * Fünf schlanke Wireframe-Linienzeichnungen (kein Icon-Kit) – eine pro
 * Leistung, in der Section per Scroll gegeneinander ausgetauscht.
 * stroke="currentColor" folgt der Textfarbe der Section (Token-basiert).
 */

export function MassageMark() {
  return (
    <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 70 C35 20 55 120 80 70 S125 20 150 70" />
      <path d="M10 100 C35 60 55 140 80 100 S125 60 150 100" opacity="0.55" />
    </svg>
  );
}

export function CranioMark() {
  return (
    <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M80 10 L60 35 L100 60 L60 85 L100 110 L70 150" />
      <circle cx="80" cy="10" r="5" />
      <circle cx="60" cy="35" r="4" />
      <circle cx="100" cy="60" r="4" />
      <circle cx="60" cy="85" r="4" />
      <circle cx="100" cy="110" r="4" />
      <circle cx="70" cy="150" r="5" />
    </svg>
  );
}

export function FasciaMark() {
  return (
    <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="80" cy="80" r="65" />
      <path d="M25 55 L135 105 M25 90 L135 65 M40 25 L110 140 M120 25 L45 140" opacity="0.7" />
    </svg>
  );
}

export function CuppingMark() {
  return (
    <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="55" cy="65" r="38" />
      <circle cx="105" cy="60" r="26" opacity="0.75" />
      <circle cx="85" cy="115" r="30" opacity="0.55" />
    </svg>
  );
}

export function AromaMark() {
  return (
    <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M80 20 C110 55 120 85 95 110 C75 130 45 120 45 95 C45 78 62 70 72 82 C80 92 72 102 62 98" />
      <circle cx="80" cy="20" r="3" />
    </svg>
  );
}
