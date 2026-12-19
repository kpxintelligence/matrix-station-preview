interface GuideRailsProps {
  variant?: "light" | "dark"
}

export function GuideRails({ variant = "light" }: GuideRailsProps) {
  const borderClass =
    variant === "dark" ? "border-[#1F3B5C]/70" : "border-[#E3E8EE]/80"

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mx-auto hidden max-w-6xl grid-cols-4 md:grid"
    >
      <div className={`border-l ${borderClass}`} />
      <div className={`border-l border-dashed ${borderClass}`} />
      <div className={`border-l border-dashed ${borderClass}`} />
      <div className={`border-x border-dashed ${borderClass} border-r-solid`} />
    </div>
  )
}
