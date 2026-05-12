import React from 'react'
import icedDrink from '../assets/iced-drink.svg'

// Import all images
import img1 from '../assets/1000038612.jpg' // Spring rolls
import img2 from '../assets/1000038613.jpg' // Masala chai
import img3 from '../assets/1000038677.jpg' // Pakora
import img4 from '../assets/1000038678.jpg' // Lassi
import img5 from '../assets/1000038679.jpg' // Jal jeera
import img6 from '../assets/1000038680.jpg' // Nimbu pani
import img7 from '../assets/1000038681.jpg' // Butter chicken
import img8 from '../assets/1000038682.jpg' // Paneer tikka masala
import img9 from '../assets/1000038683.jpg' // Chole bhature
import img10 from '../assets/1000038684.jpg' // Biryani
import img11 from '../assets/1000038685.jpg' // Dosa
import img12 from '../assets/1000038686.jpg' // Naan
import img13 from '../assets/1000038687.jpg' // Additional item
import img14 from '../assets/1000038688.jpg' // Paneer pakora
import img15 from '../assets/1000038689.jpg' // Additional item
import img16 from '../assets/1000038690.jpg' // Additional item
import img17 from '../assets/1000038691.jpg' // Bread
import img18 from '../assets/1000038692.jpg' // Bread
import imgSamosa from '../assets/samosa.jpg' // Samosa

// Map item names to images
const itemImages = {
  // Beverages
  'Masala Chai': img2,
  'Sweet Lassi': img4,
  'Salted Lassi': img4,
  'Jal Jeera': img5,
  'Aam Panna': img15,
  'Nimbu Pani': img6,
  
  // Main Courses
  'Butter Chicken': img7,
  'Paneer Tikka Masala': img8,
  'Chicken Biryani': img10,
  'Masala Dosa': img11,
  'Chole Bhature': img9,
  
  // Appetizers
  'Samosa (4 pcs)': imgSamosa,
  'Pakora Mix': img3,
  'Spring Roll (4 pcs)': img1,
  'Paneer Pakora': img14,
  
  // Breads
  'Garlic Naan': img12,
  'Tandoori Roti': img17,
  'Butter Naan': img12,
  'Aloo Paratha': img18,
}

const menuSections = [
  {
    title: 'Beverages',
    description: 'Refreshing Indian drinks to quench your thirst.',
    items: [
      { name: 'Masala Chai', price: '₹120' },
      { name: 'Sweet Lassi', price: '₹150' },
      { name: 'Salted Lassi', price: '₹150' },
      { name: 'Jal Jeera', price: '₹100' },
      { name: 'Aam Panna', price: '₹130' },
      { name: 'Nimbu Pani', price: '₹80' },
    ],
  },
  {
    title: 'Main Courses',
    description: 'Authentic Indian curries and dishes.',
    items: [
      { name: 'Butter Chicken', price: '₹450' },
      { name: 'Paneer Tikka Masala', price: '₹420' },
      { name: 'Chicken Biryani', price: '₹380' },
      { name: 'Masala Dosa', price: '₹320' },
      { name: 'Chole Bhature', price: '₹300' },
    ],
  },
  {
    title: 'Appetizers',
    description: 'Delicious starters to begin your meal.',
    items: [
      { name: 'Samosa (4 pcs)', price: '₹120' },
      { name: 'Pakora Mix', price: '₹150' },
      { name: 'Spring Roll (4 pcs)', price: '₹140' },
      { name: 'Paneer Pakora', price: '₹180' },
    ],
  },
  {
    title: 'Breads',
    description: 'Freshly baked Indian breads.',
    items: [
      { name: 'Garlic Naan', price: '₹80' },
      { name: 'Tandoori Roti', price: '₹60' },
      { name: 'Butter Naan', price: '₹70' },
      { name: 'Aloo Paratha', price: '₹90' },
    ],
  },
]

export default function Menu() {
  return (
    <section className="page-section menu-section" id="menu">
      <div className="container">
        <div className="drink-menu-header">
          <p className="menu-label">Thanksgiving</p>
          <h2>Our Menu</h2>
          <img src={icedDrink} alt="Iced drink" className="drink-header-image" />
        </div>
        {menuSections.map((section, sectionIndex) => (
          <div className="menu-category" key={section.title}>
            <div className="menu-category-header">
              <h3>{section.title}</h3>
              <p>{section.description}</p>
            </div>
            <div className="drink-grid">
              {section.items.map((item, itemIndex) => {
                return (
                  <article className="drink-card" key={item.name}>
                    <img
                      src={itemImages[item.name]}
                      alt={item.name}
                      className="drink-image"
                    />
                    <div className="drink-copy">
                      <strong>{item.name}</strong>
                      <span className="drink-price">{item.price}</span>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
