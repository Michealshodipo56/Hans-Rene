export function Arrow({
  diagonal = false,
  className = "",
}: {
  diagonal?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function Pin() {
  return (
    <svg
      width="16"
      height="18"
      viewBox="0 0 20 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M17 9c0 6-7 12-7 12S3 15 3 9a7 7 0 1 1 14 0Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="10" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function DessertIcon({
  kind = "gelato",
  size = 24,
  className = "",
}: {
  kind?: "gelato" | "cake" | "cupcake" | "cookie";
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "gelato" ? (
        <>
          <path d="M10 17 16 30l6-13M11 20l8 5m-6-8 7 4M8 16h16v-3a8 8 0 0 0-16 0Z" />
          <path d="M11 8c0-2 2-4 5-4" />
        </>
      ) : kind === "cake" ? (
        <>
          <path d="M5 16 26 9v18H5Zm0 0 21 2M5 22h21M12 12V6m-2 0h4" />
          <path d="M12 2c-2 2-1 3 0 3s2-1 0-3Z" />
        </>
      ) : kind === "cupcake" ? (
        <>
          <path d="m7 18 3 11h12l3-11ZM12 21l1 6m7-6-1 6M6 18h20c3-5-1-8-4-8 1-4-3-7-6-5-3-2-7 1-6 5-4 0-6 4-4 8Z" />
          <circle cx="16" cy="3" r="2" />
        </>
      ) : (
        <>
          <path d="M25 10a5 5 0 0 1-6-6A12 12 0 1 0 28 18a5 5 0 0 1-3-8Z" />
          <circle cx="11" cy="11" r="1.3" />
          <circle cx="9" cy="20" r="1.3" />
          <circle cx="18" cy="23" r="1.3" />
          <circle cx="17" cy="15" r="1.3" />
        </>
      )}
    </svg>
  );
}
