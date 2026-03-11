import React from 'react'
import ProfileCard from './components/ProfileCard'
import Particles from './components/Particles'

export default function App() {
  return (
    <>
      {/* ── Background Video ── */}
      <div className="bg-video-wrapper">
        <video
          className="bg-video"
          src="/assets/background.mov"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="bg-overlay" />
      </div>

      {/* ── Floating Particles ── */}
      <Particles />

      {/* ── Main Content ── */}
      <main className="app">
        <ProfileCard />
      </main>
    </>
  )
}
