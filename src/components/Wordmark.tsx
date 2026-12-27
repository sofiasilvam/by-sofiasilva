import { WORDMARK } from "@/lib/site";

type WordmarkProps = {
  className?: string;
};

export function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span className={`font-serif ${className}`}>
      <em className="italic">{WORDMARK.lead}</em>
      {WORDMARK.open}
      {WORDMARK.name}
      {WORDMARK.close}
    </span>
  );
}
