import * as React from "react"
import { cn } from "@/lib/utils"

export interface SonarGridProps extends React.ComponentProps<"div"> {
  /** Distance between dots in CSS pixels. */
  spacing?: number
  /** Dot radius in CSS pixels. */
  dotRadius?: number
  /** Dot opacity (0–1). */
  baseOpacity?: number
  /** Any CSS color. Defaults to the theme's foreground color, so it adapts to light/dark. */
  color?: string
}

/** A static, single-color dot grid. Pure CSS: no canvas, no JavaScript, no animation. */
export function SonarGrid({
  spacing = 26,
  dotRadius = 1.4,
  baseOpacity = 0.28,
  color,
  className,
  children,
  style,
  ...rest
}: SonarGridProps) {
  const gap = Math.max(4, spacing)
  const edge = dotRadius + 0.75 // soft edge so the dots don't look jagged

  return (
    <div
      data-slot="sonar-grid"
      className={cn("relative isolate overflow-hidden", className)}
      style={style}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="text-foreground pointer-events-none absolute inset-0 -z-10"
        style={{
          ...(color ? { color } : null),
          opacity: baseOpacity,
          backgroundImage: `radial-gradient(circle, currentColor ${dotRadius}px, transparent ${edge}px)`,
          backgroundSize: `${gap}px ${gap}px`,
          backgroundPosition: "center",
        }}
      />
      {children}
    </div>
  )
}

export default SonarGrid