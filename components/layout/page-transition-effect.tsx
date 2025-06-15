"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { cn } from "@/lib/utils"

type AnimationStage = "idle" | "barLoading" | "logoIn" | "logoOut" | "bgUp" | "contentIn"

export default function PageTransitionEffect({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isAnimating, setIsAnimating] = useState(true)
  const [animationStage, setAnimationStage] = useState<AnimationStage>("barLoading")
  const [isPageVisible, setIsPageVisible] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)

  const animationTimersRef = useRef<(NodeJS.Timeout | number)[]>([])

  useEffect(() => {
    animationTimersRef.current.forEach((id) => {
      if (typeof id === "number") clearInterval(id)
      else clearTimeout(id)
    })
    animationTimersRef.current = []

    setIsAnimating(true)
    setIsPageVisible(false)
    setLoadingProgress(0)
    setAnimationStage("barLoading")

    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        const newProgress = prev + 5
        if (newProgress >= 100) {
          clearInterval(progressInterval as number)
          setLoadingProgress(100)
          const t1 = setTimeout(() => setAnimationStage("logoIn"), 200)
          animationTimersRef.current.push(t1)
          return 100
        }
        return newProgress
      })
    }, 30)
    animationTimersRef.current.push(progressInterval as unknown as number)

    return () => {
      animationTimersRef.current.forEach((id) => {
        if (typeof id === "number") clearInterval(id)
        else clearTimeout(id)
      })
    }
  }, [pathname])

  useEffect(() => {
    let timerId: NodeJS.Timeout

    if (animationStage === "logoIn") {
      timerId = setTimeout(() => setAnimationStage("logoOut"), 600)
    } else if (animationStage === "logoOut") {
      timerId = setTimeout(() => setAnimationStage("bgUp"), 400)
    } else if (animationStage === "bgUp") {
      timerId = setTimeout(() => {
        setAnimationStage("contentIn")
        setIsPageVisible(true)
      }, 600)
    } else if (animationStage === "contentIn") {
      timerId = setTimeout(() => {
        setIsAnimating(false)
        setAnimationStage("idle")
      }, 400)
    }

    if (timerId) {
      animationTimersRef.current.push(timerId)
    }

    return () => {
      if (timerId) clearTimeout(timerId)
    }
  }, [animationStage])

  const showLoaderOverlay = isAnimating && animationStage !== "contentIn" && animationStage !== "idle"

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-[200] transition-opacity duration-300",
          showLoaderOverlay ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-printibay-white transition-transform duration-500 ease-in-out z-[1]",
            animationStage === "bgUp" || animationStage === "contentIn" ? "-translate-y-full" : "translate-y-0",
          )}
        />
        {animationStage === "barLoading" && (
          <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-1.5 bg-printibay-gray-medium rounded-full overflow-hidden z-[3]">
            <div
              className="h-full bg-printibay-orange rounded-full transition-all duration-150 ease-linear"
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
        )}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out z-[2]",
            animationStage === "logoIn"
              ? "opacity-100 translate-y-0"
              : animationStage === "logoOut"
                ? "opacity-0 translate-y-0"
                : "opacity-0 translate-y-12",
          )}
        >
          <Image
            src="/images/creative-design-logo.png"
            alt="Creative Design Logo"
            width={280}
            height={70}
            className="h-auto"
            priority
          />
        </div>
      </div>

      <div
        className={cn(
          "transition-all duration-300 ease-out",
          // If animation is fully complete OR (it's content-in stage AND page is meant to be visible):
          !isAnimating || (animationStage === "contentIn" && isPageVisible)
            ? "opacity-100 translate-y-0 visible"
            : // Otherwise (animating & not contentIn, OR page not meant to be visible yet):
              "opacity-0 translate-y-8 invisible",
        )}
      >
        {children}
      </div>
    </>
  )
}
