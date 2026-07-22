interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
}

export function StarRating({ rating, reviewCount, size = "sm" }: StarRatingProps) {
  const stars = [0, 1, 2, 3, 4];
  const dimension = size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5";

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {stars.map((i) => {
          const fill = Math.min(Math.max(rating - i, 0), 1);
          return (
            <div key={i} className={`relative ${dimension}`}>
              <svg viewBox="0 0 20 20" className={`${dimension} text-slate-300 dark:text-slate-600`} fill="currentColor">
                <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1 1 5.8L10 14.9l-5.21 2.62 1-5.8-4.21-4.1 5.82-.85z" />
              </svg>
              <div className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <svg viewBox="0 0 20 20" className={`${dimension} text-amber-400`} fill="currentColor">
                  <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1 1 5.8L10 14.9l-5.21 2.62 1-5.8-4.21-4.1 5.82-.85z" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
      {reviewCount !== undefined && (
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {rating.toFixed(1)} ({reviewCount})
        </span>
      )}
    </div>
  );
}
