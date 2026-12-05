"use client"

import { useEffect, useRef } from "react"

import { ADSENSE_CLIENT } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * A responsive AdSense display unit. Renders nothing until `slot` is set, so it is safe to
 * leave in place before the ad unit exists. Hidden again if Google has no ad to show.
 */
export function AdUnit({ slot, className }) {
  const pushed = useRef(false)

  useEffect(() => {
    if (!slot || pushed.current) return
    pushed.current = true
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      // Ad blockers and CSP errors land here; the page works fine without ads.
    }
  }, [slot])

  if (!slot) return null

  return (
    <aside aria-label="Advertisement" className={cn("ad-wrap mx-auto w-full max-w-3xl", className)}>
      <p className="mb-1 text-center text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
        Advertisement
      </p>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  )
}
