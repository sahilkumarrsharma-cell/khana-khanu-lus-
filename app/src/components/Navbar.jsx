import React from 'react'

export default function Navbar({ currentPage, setCurrentPage }) {
  const handleNav = (page, section) => {
    setCurrentPage(page)
    if (section) {
      setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
      }, 20)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand" onClick={() => handleNav('home')}>
          Khana Khanu Lus
        </div>
        <nav className="nav-links">
          <button className={currentPage === 'home' ? 'active' : ''} onClick={() => handleNav('home')}>
            Home
          </button>
          <button className={currentPage === 'menu' ? 'active' : ''} onClick={() => handleNav('menu')}>
            Menu
          </button>
          <button className={currentPage === 'home' ? 'active' : ''} onClick={() => handleNav('home', 'about')}>
            About
          </button>
          <button className={currentPage === 'order' ? 'active' : ''} onClick={() => handleNav('order')}>
            Order
          </button>
        </nav>
      </div>
    </header>
  )
}
