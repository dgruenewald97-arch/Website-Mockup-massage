type Tone = "showcase" | "about";

type ImagePlaceholderProps = {
  label: string;
  tone: Tone;
  className?: string;
};

// Statische Klassennamen, damit Tailwinds JIT-Scanner sie im Quelltext
// findet (dynamisch zusammengesetzte Klassen wie `text-${tone}-type/50`
// werden beim Scannen nicht erkannt).
const TONE_CLASSES: Record<Tone, { bg: string; border: string; corner: string; label: string }> = {
  showcase: {
    bg: "bg-showcase-type/5",
    border: "border-showcase-type/15",
    corner: "border-showcase-type/40",
    label: "text-showcase-type/50",
  },
  about: {
    bg: "bg-about-type/5",
    border: "border-about-type/15",
    corner: "border-about-type/40",
    label: "text-about-type/50",
  },
};

/**
 * Markierter Bild-Slot, solange noch keine echten Fotos vorliegen.
 */
export function ImagePlaceholder({ label, tone, className = "" }: ImagePlaceholderProps) {
  const t = TONE_CLASSES[tone];

  return (
    <div className={`relative overflow-hidden border ${t.border} ${t.bg} ${className}`}>
      <span className={`absolute left-3 top-3 h-3 w-3 border-l border-t ${t.corner}`} />
      <span className={`absolute right-3 top-3 h-3 w-3 border-r border-t ${t.corner}`} />
      <span className={`absolute bottom-3 left-3 h-3 w-3 border-b border-l ${t.corner}`} />
      <span className={`absolute bottom-3 right-3 h-3 w-3 border-b border-r ${t.corner}`} />
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <span className={`text-center font-body text-label uppercase tracking-[0.15em] ${t.label}`}>
          {label}
        </span>
      </div>
    </div>
  );
}
