import { WORDMARK } from "@/lib/site";

type WordmarkProps = {
  className?: string;
};

export function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span className={`font-serif ${className}`}>
      {WORDMARK.lead}
      <em className="italic">
        {WORDMARK.open}
        {WORDMARK.name}
        {WORDMARK.close}
      </em>
    </span>
  );
}
