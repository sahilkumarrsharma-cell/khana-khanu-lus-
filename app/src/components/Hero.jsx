import React from 'react'
import heroImage from '../assets/home .jpeg'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <img src={heroImage} alt="Fresh meals" />
      </div>
      <div className="container hero-content">
        <p className="hero-label">Welcome to Khana Khanu</p>
        <h1>Fresh meals made easy</h1>
        <p className="hero-copy">
          Discover our chef-crafted menu, order online, and enjoy delicious food delivered fast.
        </p>
      </div>
    </section>
  )
}
