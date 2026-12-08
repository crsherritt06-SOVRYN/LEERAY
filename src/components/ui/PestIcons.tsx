interface IconProps {
  className?: string;
}

export const AntIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    {/* Abdomen */}
    <ellipse cx="12" cy="18" rx="3.5" ry="4" />
    {/* Thorax */}
    <ellipse cx="12" cy="11.5" rx="2.5" ry="3" />
    {/* Head */}
    <circle cx="12" cy="7" r="2" />
    {/* Legs & Antennae */}
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 10.5L6 8.5" />
      <path d="M14 10.5L18 8.5" />
      <path d="M9.5 12H5" />
      <path d="M14.5 12H19" />
      <path d="M10 13.5L7 17.5" />
      <path d="M14 13.5L17 17.5" />
      <path d="M11 5.5c-1-1-2.5-1.5-4-1" />
      <path d="M13 5.5c1-1 2.5-1.5 4-1" />
    </g>
  </svg>
);

export const PestAntIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="2.5" />
    <circle cx="17.5" cy="12" r="2.5" />
    <circle cx="6.5" cy="12" r="2.5" />
    <path d="M6.5 14.5v3M6.5 9.5v-3M12 14.5v3M12 9.5v-3M17.5 14.5v3M17.5 9.5v-3M4 10l-2-2M4 14l-2 2" />
  </svg>
);

export const TermiteIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="2" />
    <circle cx="16" cy="12" r="2" />
    <circle cx="8" cy="12" r="2" />
    {/* Wings */}
    <path d="M10 10c-2-4-6-4-8 0 2 4 6 4 8 0z" opacity="0.4" />
    <path d="M10 14c-2 4-6 4-8 0 2-4 6-4 8 0z" opacity="0.4" />
    <path d="M14 10c2-4 6-4 8 0-2 4-6 4-8 0z" opacity="0.4" />
    <path d="M14 14c2 4 6 4 8 0-2-4-6-4-8 0z" opacity="0.4" />
    {/* Legs */}
    <path d="M8 14v2M8 10v-2M12 14v2M12 10v-2M16 14v2M16 10v-2" />
  </svg>
);

export const MouseIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Rat Body & Head */}
    <path d="M4 18c2-2 4-3 8-3 4 0 7 2 8 5" />
    <path d="M4 18c-1-1-3-1-3-2 0-2 2-3 4-3 1 0 2 1 3 2" />
    {/* Tail */}
    <path d="M20 20c2 0 3-1 3-3 0-3-4-5-8-5" />
    {/* Ear */}
    <circle cx="8" cy="13" r="1.5" />
    {/* Eye */}
    <circle cx="3" cy="15" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

export const SpiderIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="14" r="4" />
    <circle cx="12" cy="7" r="2" />
    {/* 8 Legs */}
    <path d="M8 14l-5-2M8 16l-5 4M16 14l5-2M16 16l5 4M10 7L5 3M14 7l5-4M9 14l-4 8M15 14l4 8" />
  </svg>
);

export const MosquitoIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 10l-4-4-4 4 4 4 4-4z" /> {/* Body */}
    <path d="M12 10l8-2" /> {/* Proboscis */}
    <path d="M10 8l-2-6M10 12l-2 6" /> {/* Wings */}
    <path d="M8 10l-6-2M8 10l-6 2" /> {/* Legs */}
    <path d="M10 10l-2-8M10 10l-2 8" />
  </svg>
);

export const RoachIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="12" cy="12" rx="4" ry="7" />
    <path d="M12 5l-2-3M12 5l2-3" /> {/* Antennae */}
    <path d="M8 10l-4-2M8 13l-4 0M8 16l-4 2" /> {/* Left Legs */}
    <path d="M16 10l4-2M16 13l4 0M16 16l4 2" /> {/* Right Legs */}
  </svg>
);
