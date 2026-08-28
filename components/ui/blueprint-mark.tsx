export function BlueprintMark({
  className = "",
}: {
  readonly className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 180 180"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="90"
        cy="90"
        r="60"
        stroke="currentColor"
        strokeDasharray="4 7"
      />
      <circle cx="90" cy="90" r="28" stroke="currentColor" />
      <path
        d="M0 90h180M90 0v180M47 47l86 86M133 47l-86 86"
        stroke="currentColor"
        strokeWidth=".75"
      />
      <path d="M16 20h28M30 6v28M136 160h28M150 146v28" stroke="currentColor" />
    </svg>
  );
}
