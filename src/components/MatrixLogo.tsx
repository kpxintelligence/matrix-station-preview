interface MatrixLogoProps {
  variant?: "light" | "dark"
  size?: "sm" | "md" | "lg"
  showTagline?: boolean
}

export function MatrixLogo({
  variant = "dark",
  size = "md",
  showTagline = false,
}: MatrixLogoProps) {
  const letterColor = variant === "light" ? "#FFFFFF" : "#0C1A2F"
  const subtitleColor = variant === "light" ? "#C4CBD0" : "#526074"
  const goldMarkColor = variant === "light" ? "#E0B054" : "#B8862A"

  if (size === "sm") {
    return (
      <div className="inline-flex items-center gap-2.5 select-none">
        <svg
          width="46"
          height="20"
          viewBox="0 0 116 48"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 44V4H14.5L26 24.5L37.5 4H48V44H39.5V17.5L28.8 36H23.2L12.5 17.5V44H4Z"
            fill={letterColor}
          />
          <path
            d="M57.5 13L64 19.5L70.5 13L75 17.5L68.5 24L75 30.5L70.5 35L64 28.5L57.5 35L53 30.5L59.5 24L53 17.5L57.5 13Z"
            fill={goldMarkColor}
          />
          <path
            d="M84.5 35.5C87.2 37.2 91.2 38.2 95.3 38.2C101 38.2 104 36.2 104 32.8C104 29.7 101.6 28.3 94.8 27.3C85.6 25.9 81 22.8 81 15.6C81 8.3 87.1 3.6 96.3 3.6C101.8 3.6 106.5 4.9 110 7.1L106.6 13.7C103.5 11.8 99.8 10.7 96.1 10.7C91.5 10.7 89.2 12.4 89.2 15.2C89.2 18.1 91.4 19.3 98.2 20.4C107.6 21.8 112.4 25 112.4 32.3C112.4 40.1 106.1 45 95.4 45C89.4 45 84.1 43.5 80.5 41L84.5 35.5Z"
            fill={letterColor}
          />
        </svg>
        <span
          className="h-4 w-px shrink-0"
          style={{ backgroundColor: goldMarkColor }}
          aria-hidden="true"
        />
        <span
          className="whitespace-nowrap text-xs font-semibold tracking-[0.14em]"
          style={{ color: letterColor }}
        >
          MATRIX STATION
        </span>
      </div>
    )
  }

  const svgWidth = size === "lg" ? 148 : 96
  const svgHeight = size === "lg" ? 62 : 40

  return (
    <div className="inline-flex flex-col items-start select-none">
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox="0 0 116 48"
        fill="none"
        aria-label="Matrix Station"
      >
        <path
          d="M4 44V4H14.5L26 24.5L37.5 4H48V44H39.5V17.5L28.8 36H23.2L12.5 17.5V44H4Z"
          fill={letterColor}
        />
        <path
          d="M57.5 13L64 19.5L70.5 13L75 17.5L68.5 24L75 30.5L70.5 35L64 28.5L57.5 35L53 30.5L59.5 24L53 17.5L57.5 13Z"
          fill={goldMarkColor}
        />
        <path
          d="M84.5 35.5C87.2 37.2 91.2 38.2 95.3 38.2C101 38.2 104 36.2 104 32.8C104 29.7 101.6 28.3 94.8 27.3C85.6 25.9 81 22.8 81 15.6C81 8.3 87.1 3.6 96.3 3.6C101.8 3.6 106.5 4.9 110 7.1L106.6 13.7C103.5 11.8 99.8 10.7 96.1 10.7C91.5 10.7 89.2 12.4 89.2 15.2C89.2 18.1 91.4 19.3 98.2 20.4C107.6 21.8 112.4 25 112.4 32.3C112.4 40.1 106.1 45 95.4 45C89.4 45 84.1 43.5 80.5 41L84.5 35.5Z"
          fill={letterColor}
        />
      </svg>
      <div
        className={
          size === "lg"
            ? "mt-2 text-sm font-semibold tracking-[0.18em]"
            : "mt-1.5 text-xs font-semibold tracking-[0.16em]"
        }
        style={{ color: letterColor }}
      >
        MATRIX STATION
      </div>
      {showTagline && (
        <div
          className="mt-1 text-xs font-medium tracking-[0.1em]"
          style={{ color: subtitleColor }}
        >
          CONNECTING BUSINESS. TRANSFORMING LIVES.
        </div>
      )}
    </div>
  )
}
