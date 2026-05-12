import React from 'react'
import Hero from './Hero.jsx'
import Home from './Home.jsx'
import About from './About.jsx'

export default function LandingPage() {
  return (
    <div className="landing-page">
      <Hero />
      <Home />
      <About />
    </div>
  )
}
