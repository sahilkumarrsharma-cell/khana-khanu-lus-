import './App.css'
import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import LandingPage from './components/LandingPage.jsx'
import Menu from './components/Menu.jsx'
import Order from './components/Reservation.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [cart, setCart] = useState({})

  return (
    <div className="app">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {currentPage === 'home' && <LandingPage />}
        {currentPage === 'menu' && <Menu />}
        {currentPage === 'order' && <Order cart={cart} setCart={setCart} setCurrentPage={setCurrentPage} />}
      </main>
      <Footer />
    </div>
  )
}

export default App
