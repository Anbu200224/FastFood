import React from 'react'

interface SilverClocheSvgProps {
  className?: string
  idPrefix?: string
}

export const SilverClocheSvg: React.FC<SilverClocheSvgProps> = ({
  className,
  idPrefix = 'cloche',
}) => {
  const domeId = `${idPrefix}-dome`
  const knobId = `${idPrefix}-knob`
  const rimId = `${idPrefix}-rim`

  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={domeId} x1="40" y1="60" x2="320" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8E969E" />
          <stop offset="18%" stopColor="#F5F7FA" />
          <stop offset="34%" stopColor="#C8CFD6" />
          <stop offset="52%" stopColor="#6E757C" />
          <stop offset="70%" stopColor="#EAEEF2" />
          <stop offset="86%" stopColor="#9FA6AD" />
          <stop offset="100%" stopColor="#4A5056" />
        </linearGradient>
        <linearGradient id={knobId} x1="158" y1="8" x2="202" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#B8C0C8" />
          <stop offset="100%" stopColor="#495057" />
        </linearGradient>
        <linearGradient id={rimId} x1="16" y1="184" x2="344" y2="184" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5C636A" />
          <stop offset="22%" stopColor="#F8F9FA" />
          <stop offset="50%" stopColor="#9AA2A9" />
          <stop offset="78%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#495057" />
        </linearGradient>
      </defs>

      {/* Handle neck */}
      <rect x="169" y="34" width="22" height="14" rx="4" fill="#5D646B" />
      <rect x="172" y="34" width="7" height="14" rx="2" fill="#E9ECEF" fillOpacity="0.65" />

      {/* Knob handle */}
      <ellipse cx="180" cy="24" rx="22" ry="13" fill={`url(#${knobId})`} />
      <ellipse cx="174" cy="19" rx="9" ry="4" fill="#FFFFFF" fillOpacity="0.82" />

      {/* Main chrome dome */}
      <path
        d="M32 182 C32 96, 98 42, 180 42 C262 42, 328 96, 328 182 Z"
        fill={`url(#${domeId})`}
      />

      {/* Crisp vertical studio specular reflection */}
      <path
        d="M92 178 C98 112, 128 66, 162 48 C142 74, 126 118, 124 178 Z"
        fill="#FFFFFF"
        fillOpacity="0.62"
      />
      <path
        d="M236 178 C236 122, 224 80, 206 54 C242 74, 268 118, 272 178 Z"
        fill="#2B3035"
        fillOpacity="0.22"
      />
      <path
        d="M286 176 C284 134, 270 98, 248 74 C278 96, 300 132, 306 176 Z"
        fill="#FFFFFF"
        fillOpacity="0.35"
      />

      {/* Subtle rim */}
      <rect x="18" y="176" width="324" height="15" rx="7.5" fill={`url(#${rimId})`} />
      <rect x="26" y="179" width="308" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.65" />
    </svg>
  )
}
