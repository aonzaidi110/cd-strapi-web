import React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-printibay-charcoal text-printibay-white hover:bg-printibay-charcoal/80 active:bg-printibay-charcoal", // Default charcoal
        primary:
          "bg-printibay-orange text-printibay-white hover:bg-printibay-orange/90 active:bg-printibay-orange/80 shadow-md hover:shadow-lg", // Primary Orange
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: // Charcoal Outline
          "border border-printibay-charcoal bg-transparent text-printibay-charcoal hover:bg-printibay-charcoal hover:text-printibay-white active:bg-printibay-charcoal/90",
        "outline-orange": // New Orange Outline
          "border-2 border-printibay-orange bg-transparent text-printibay-orange hover:bg-printibay-orange hover:text-printibay-white active:bg-printibay-orange/90",
        secondary: "bg-printibay-charcoal/10 text-printibay-charcoal hover:bg-printibay-charcoal/20", // Using charcoal as secondary fill
        ghost: "hover:bg-printibay-orange/10 hover:text-printibay-orange",
        link: "text-printibay-orange underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-6 py-2 md:h-11 md:px-8 md:py-2.5 text-sm md:text-base", // Adjusted default padding
        sm: "h-9 rounded-full px-4 text-xs",
        lg: "h-12 px-10 py-3 md:h-14 md:px-12 md:py-3.5 text-base md:text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
