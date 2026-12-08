type Direction = "diagonal" | "down" | "up";

export function ArrowIcon({ direction = "diagonal", className = "" }: { direction?: Direction; className?: string }) {
  const path = direction === "down" ? "M12 4v15m-6-6 6 6 6-6" : direction === "up" ? "M12 20V5m-6 6 6-6 6 6" : "M5 19 19 5M8 5h11v11";
  return (
    <svg className={`link-arrow ${className}`} viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true" focusable="false">
      <path d={path} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RatingStars() {
  return (
    <svg className="rating-star-icon" viewBox="0 0 108 20" width="108" height="20" fill="currentColor" aria-hidden="true" focusable="false">
      {[0, 22, 44, 66, 88].map(x => <path key={x} transform={`translate(${x} 0)`} d="m10 1.5 2.6 5.3 5.9.85-4.25 4.15 1 5.86L10 14.9l-5.25 2.76 1-5.86L1.5 7.65l5.9-.85L10 1.5Z" />)}
    </svg>
  );
}
