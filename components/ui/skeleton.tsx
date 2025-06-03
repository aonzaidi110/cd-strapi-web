import { cn } from "@/lib/utils"
import type React from "react"

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("skeleton-element", className)} // .skeleton-element applies base style and shimmer pseudo-element
      {...props}
    />
  )
}

export { Skeleton }
