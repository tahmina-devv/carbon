interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: number;
}

export function BrandMark({ variant = 'light', size = 22 }: BrandMarkProps) {
  const leftFill = variant === 'dark' ? '#F7F7F4' : '#285337';
  const rightFill = '#B4E33F';

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M4 5H13V8H7V16H13V19H4V5Z" fill={leftFill} />
      <path d="M20 19H11V16H17V8H11V5H20V19Z" fill={rightFill} />
    </svg>
  );
}
