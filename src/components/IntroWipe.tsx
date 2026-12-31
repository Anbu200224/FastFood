import React, { useEffect, useState } from 'react'

interface IntroWipeProps {
  onWipeComplete: () => void
}

export const IntroWipe: React.FC<IntroWipeProps> = ({ onWipeComplete }) => {
  const [wiping, setWiping] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const startWipe = window.setTimeout(() => {
      setWiping(true)
    }, 650)

    const finishWipe = window.setTimeout(() => {
      setHidden(true)
      onWipeComplete()
    }, 1520)

    return () => {
      window.clearTimeout(startWipe)
      window.clearTimeout(finishWipe)
    }
  }, [onWipeComplete])

  if (hidden) return null

  return (
    <div className={`intro-wipe ${wiping ? 'is-wiping' : ''}`} aria-hidden="true">
      <div className="intro-wipe__logo">JAMA</div>
    </div>
  )
}
