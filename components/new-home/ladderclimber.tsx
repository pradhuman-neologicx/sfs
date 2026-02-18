"use client"
import { useEffect, useRef, useCallback } from "react"
// import "@lottiefiles/dotlottie-wc" // Removed static import to fix SSR error

const STOP_DELAY = 700
const LADDER_OFFSET_BOTTOM = 80
const LADDER_OFFSET_TOP = 20 // Buffer to keep character from going off-screen at the top
const CLIMB_ANIMATION_DURATION = 1500 // ms for the climb-to-position animation

export default function LadderClimb() {
  const charRef = useRef<HTMLDivElement>(null)
  const ladderRef = useRef<HTMLDivElement>(null)

  const idleRef = useRef<HTMLDivElement>(null)
  const climbRef = useRef<HTMLDivElement>(null)
  const jumpRef = useRef<HTMLDivElement>(null)

  const ladderMaxTravel = useRef(0)
  const activeState = useRef<"idle" | "climbing" | "jumping">("idle")
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null)
  const isFalling = useRef(false)
  const isClimbingToPosition = useRef(false)
  const hasInitialized = useRef(false)

  const switchAnimation = (newState: "idle" | "climbing" | "jumping") => {
    if (activeState.current === newState) return
    activeState.current = newState

    if (!idleRef.current || !climbRef.current || !jumpRef.current) return

    if (!idleRef.current || !climbRef.current || !jumpRef.current) return

    // Use opacity to toggle visibility without unmounting the Lottie component
    // Using 0.01 instead of 0 ensures some browsers/Lotties don't optimize it away (sleep)
    idleRef.current.style.opacity = "0.01"
    climbRef.current.style.opacity = "0.01"
    jumpRef.current.style.opacity = "0.01"

    idleRef.current.style.pointerEvents = "none"
    climbRef.current.style.pointerEvents = "none"
    jumpRef.current.style.pointerEvents = "none"

    if (newState === "idle") {
      idleRef.current.style.opacity = "1"
      idleRef.current.style.pointerEvents = "auto"
    }
    else if (newState === "climbing") {
      climbRef.current.style.opacity = "1"
      climbRef.current.style.pointerEvents = "auto"
    }
    else if (newState === "jumping") {
      jumpRef.current.style.opacity = "1"
      jumpRef.current.style.pointerEvents = "auto"
    }
  }

  /** Calculate the current scroll-based target Y */
  const getScrollTargetY = useCallback(() => {
    const scrollTop = window.scrollY
    const docHeight = document.body.scrollHeight - window.innerHeight
    let progress = docHeight > 0 ? scrollTop / docHeight : 0
    progress = Math.max(0, Math.min(1, progress))
    return progress * ladderMaxTravel.current
  }, [])

  /** Animate the robot from its current position up to the target scroll position */
  const climbToPosition = useCallback(() => {
    if (!charRef.current) return

    const targetY = getScrollTargetY()

    // If already at the bottom, no need for the animation
    if (targetY < 5) {
      switchAnimation("idle")
      return
    }

    isClimbingToPosition.current = true

    // Remove any existing transition classes cleanly
    charRef.current.classList.remove("falling", "climb-to-position")
    charRef.current.style.transition = ""

    // Animate directly from current position to target — no instant snap
    requestAnimationFrame(() => {
      if (!charRef.current) return
      switchAnimation("climbing")
      charRef.current.classList.add("climb-to-position")
      charRef.current.style.transform = `translateY(-${targetY}px)`
    })

    // Step 3: When climb-to-position transition ends, clean up
    const handleClimbEnd = (e: TransitionEvent) => {
      if (e.propertyName !== "transform") return
      isClimbingToPosition.current = false
      charRef.current?.classList.remove("climb-to-position")
      switchAnimation("idle")
      charRef.current?.removeEventListener("transitionend", handleClimbEnd)
    }
    charRef.current.addEventListener("transitionend", handleClimbEnd)

    // Safety timeout in case transitionend doesn't fire
    setTimeout(() => {
      if (isClimbingToPosition.current) {
        isClimbingToPosition.current = false
        charRef.current?.classList.remove("climb-to-position")
        switchAnimation("idle")
      }
    }, CLIMB_ANIMATION_DURATION + 200)
  }, [getScrollTargetY])

  const triggerFall = (onLanded?: () => void) => {
    if (!charRef.current || isFalling.current) return

    const style = window.getComputedStyle(charRef.current)
    const matrix = new DOMMatrix(style.transform)
    const currentVisualY = Math.abs(matrix.m42)

    if (currentVisualY < 5) {
      switchAnimation("idle")
      onLanded?.()
      return
    }

    isFalling.current = true
    switchAnimation("jumping")

    charRef.current.classList.add("falling")
    charRef.current.style.transform = `translateY(0px)`

    const handleLanding = (e: TransitionEvent) => {
      if (e.propertyName !== "transform") return
      isFalling.current = false
      charRef.current?.classList.remove("falling")
      switchAnimation("idle")
      charRef.current?.removeEventListener("transitionend", handleLanding)
      onLanded?.()
    }
    charRef.current.addEventListener("transitionend", handleLanding)

    // Safety timeout in case transitionend doesn't fire
    setTimeout(() => {
      if (isFalling.current) {
        isFalling.current = false
        charRef.current?.classList.remove("falling")
        switchAnimation("idle")
        onLanded?.()
      }
    }, 1200)
  }

  /** Handle click on the robot — fall to bottom naturally, then climb back up */
  const handleCharacterClick = useCallback(() => {
    if (isFalling.current || isClimbingToPosition.current) return
    // Fall down first, then climb back to scroll position once landed
    triggerFall(() => {
      setTimeout(() => climbToPosition(), 200)
    })
  }, [climbToPosition])

  const updateDimensions = () => {
    if (ladderRef.current) {
      // Logic: The character can only travel the height of the ladder minus the offsets
      ladderMaxTravel.current = ladderRef.current.clientHeight - LADDER_OFFSET_BOTTOM - LADDER_OFFSET_TOP
    }
  }

  useEffect(() => {
    import("@lottiefiles/dotlottie-wc")
    updateDimensions()
    window.addEventListener("resize", updateDimensions)

    const handleScroll = () => {
      if (!charRef.current) return

      // Don't fight the climb-to-position animation
      if (isClimbingToPosition.current) return

      const targetY = getScrollTargetY()

      // Interrupt fall if user starts scrolling
      if (isFalling.current) {
        isFalling.current = false
        charRef.current.classList.remove("falling")
      }

      // Apply transformation (constrained to the top of the ladder)
      charRef.current.style.transform = `translateY(-${targetY}px)`

      // Set climbing animation
      if (activeState.current !== "climbing") switchAnimation("climbing")

      // Stop detection
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current)
      scrollTimeout.current = setTimeout(() => {
        if (targetY > 2) {
          triggerFall()
        } else {
          switchAnimation("idle")
        }
      }, STOP_DELAY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    // On initial load: animate from bottom to correct scroll position
    // Use a short delay to ensure DOM is fully ready
    if (!hasInitialized.current) {
      hasInitialized.current = true
      setTimeout(() => {
        updateDimensions()
        climbToPosition()
      }, 300)
    }

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", updateDimensions)
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current)
    }
  }, [getScrollTargetY, climbToPosition])

  return (
    <>
      <div
        ref={ladderRef}
        style={{
          position: "fixed",
          right: 10,
          top: 80, // Top margin of the ladder rail
          height: "calc(100vh - 80px)", // Ladder length
          width: "40px",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          zIndex: 999,
          pointerEvents: "none"
        }}
      >
        {/* The Visual Ladder */}
        <div
          style={{
            height: "100%",
            width: "30px",
            background: "repeating-linear-gradient(to bottom, #444 0, #444 4px, transparent 4px, transparent 30px)",
            borderLeft: "4px solid #444",
            borderRight: "4px solid #444",
            zIndex: 1
          }}
        />

        {/* The Character Container */}
        <div
          ref={charRef}
          onClick={handleCharacterClick}
          style={{
            position: "absolute",
            bottom: 0, // Starts at the bottom of the ladderRef
            left: "50%",
            marginLeft: "-90px",
            zIndex: 10,
            willChange: "transform",
            cursor: "pointer",
            pointerEvents: "auto"
          }}
        >
          <style>{`
            .falling {
              transition: transform 0.8s cubic-bezier(0.55, 0.055, 0.675, 0.19) !important;
            }
            .climb-to-position {
              transition: transform 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) !important;
            }
          `}</style>

          {/* Container for animations - using absolute positioning to stack them */}
          <div style={{ position: 'relative', width: '180px', height: '180px' }}>
            <div ref={idleRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 1 }}>
              <dotlottie-wc src="https://lottie.host/13145c5f-8acc-4ea9-8842-58a458ef5553/b1W7KoG3lt.lottie" autoplay loop style={{ width: '100%', height: '100%' }} />
            </div>

            <div ref={climbRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.01, pointerEvents: 'none' }}>
              <dotlottie-wc src="https://lottie.host/97e44afd-2200-44a5-8d60-8db614c54362/cqzrUWVWdo.lottie" autoplay loop style={{ width: '100%', height: '100%' }} />
            </div>

            <div ref={jumpRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.01, pointerEvents: 'none' }}>
              <dotlottie-wc src="https://lottie.host/5fc8dea4-e109-4c3b-813d-afd4da96973b/fdslVCb92l.lottie" autoplay loop style={{ width: '100%', height: '100%' }} />
            </div>
          </div>
        </div>
      </div>

    </>
  )
}
