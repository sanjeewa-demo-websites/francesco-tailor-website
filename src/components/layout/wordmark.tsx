import Link from "next/link";

export function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="wordmark" onClick={onClick}>
      <svg className="wordmark-mark" viewBox="0 0 44 52" fill="none" aria-hidden="true">
        <path d="M5 48V4h32v11M5 25h23M16 4v44M1 48h20" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M24 39h15m-7.5-7.5V46.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M26 8h7" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
      <span className="wordmark-type">
        <span className="wordmark-name">FRANCESCO</span>
        <span className="wordmark-subtitle">TAILOR <span aria-hidden="true">·</span> LONDON</span>
      </span>
    </Link>
  );
}
