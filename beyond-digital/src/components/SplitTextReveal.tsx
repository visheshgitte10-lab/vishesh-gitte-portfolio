interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  mode?: 'words' | 'chars';
}

// Keep the text readable immediately. Section headings are animated together
// by the scroll choreography, so line wrapping stays natural.
export function SplitTextReveal({ text, className = '' }: SplitTextRevealProps) {
  return <span className={className}>{text}</span>;
}
