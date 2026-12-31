import { useEffect, RefObject } from 'react'

/**
 * Plays a <video> ONLY when at least 30% of it is visible in the viewport,
 * and immediately pauses it as soon as it scrolls out of view.
 */
export function useViewportVideo(
  videoRef: RefObject<HTMLVideoElement | null>,
  enabled = true,
  threshold = 0.3
) {
  useEffect(() => {
    const video = videoRef.current
    if (!video || !enabled) return

    if (typeof IntersectionObserver === 'undefined') {
      video.play().catch(() => {})
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { threshold: [0, threshold, 0.6] }
    )

    observer.observe(video)

    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [videoRef, enabled, threshold])
}
