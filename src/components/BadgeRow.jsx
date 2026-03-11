import React from 'react'

const badges = [
  { src: '/assets/badge1.gif', alt: 'Badge 1' },
  { src: '/assets/badge2.gif', alt: 'Badge 2' },
  { src: '/assets/badge3.gif', alt: 'Badge 3' },
]

export default function BadgeRow() {
  return (
    <div className="badge-row">
      {badges.map((badge, i) => (
        <div
          key={i}
          className="badge-item"
          title={badge.alt}
          style={{ animationDelay: `${0.35 + i * 0.08}s` }}
        >
          <img src={badge.src} alt={badge.alt} />
        </div>
      ))}
    </div>
  )
}
