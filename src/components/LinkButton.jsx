import React from 'react'

export default function LinkButton({ href, icon, label, sublabel, delay = 0 }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-btn"
      style={{ '--delay': `${delay}s` }}
    >
      <div className="btn-icon">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d={icon} />
        </svg>
      </div>
      <div className="btn-text">
        <span className="btn-label">{label}</span>
        {sublabel && <span className="btn-sublabel">{sublabel}</span>}
      </div>
      <span className="btn-arrow">→</span>
    </a>
  )
}
