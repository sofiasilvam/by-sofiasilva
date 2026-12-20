type WordmarkProps = {
  className?: string;
};

export function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span className={`font-serif ${className}`}>
      <em className="italic">by</em>.sofiasilva
    </span>
  );
}
