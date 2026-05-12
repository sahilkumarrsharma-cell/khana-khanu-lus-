import React from 'react'
import drink1 from '../assets/WhatsApp Image 2026-05-10 at 8.12.52 PM.jpeg'
import drink2 from '../assets/WhatsApp Image 2026-05-10 at 8.12.53 PM (1).jpeg'
import drink3 from '../assets/WhatsApp Image 2026-05-10 at 8.12.53 PM (2).jpeg'
import drink4 from '../assets/WhatsApp Image 2026-05-10 at 8.12.53 PM.jpeg'
import drink5 from '../assets/WhatsApp Image 2026-05-10 at 8.12.54 PM (1).jpeg'
import drink6 from '../assets/WhatsApp Image 2026-05-10 at 8.12.54 PM.jpeg'

const drinkImages = [drink1, drink2, drink3, drink4, drink5, drink6]

export default function Order({ cart, setCart, setCurrentPage, orderItems }) {
  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      const newCart = { ...cart }
      delete newCart[id]
      setCart(newCart)
    } else {
      setCart({ ...cart, [id]: quantity })
    }
  }

  const getTotal = () => {
    return Object.keys(cart).reduce((total, id) => {
      const item = orderItems.find((item) => item.id === parseInt(id))
      return total + item.price * cart[id]
    }, 0)
  }

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0)

  const handleCheckout = () => {
    if (cartCount > 0) {
      setCurrentPage('checkout')
    }
  }

  return (
    <section className="page-section order-section" id="order">
      <div className="container">
        <h2>Place Your Order</h2>
        <div className="order-layout">
          <div className="order-items">
            {orderItems.map((item) => (
              <div className="order-item" key={item.id}>
                <img
                  src={drinkImages[(item.id - 1) % drinkImages.length]}
                  alt={item.name}
                  className="order-item-image"
                />
                <div className="item-info">
                  <strong>{item.name}</strong>
                  <span className="item-price">₹{item.price}</span>
                </div>
                <div className="quantity-control">
                  <button onClick={() => updateQuantity(item.id, (cart[item.id] || 0) - 1)}>−</button>
                  <input
                    type="number"
                    min="0"
                    value={cart[item.id] || 0}
                    onChange={(e) => updateQuantity(item.id, Math.max(0, parseInt(e.target.value) || 0))}
                  />
                  <button onClick={() => updateQuantity(item.id, (cart[item.id] || 0) + 1)}>+</button>
                </div>
              </div>
            ))}
          </div>
          <aside className="order-summary">
            <h3>Order Summary</h3>
            {cartCount > 0 ? (
              <>
                <div className="summary-items">
                  {Object.keys(cart).map((id) => {
                    const item = orderItems.find((item) => item.id === parseInt(id))
                    return (
                      <div className="summary-item" key={id}>
                        <span>{item.name} x {cart[id]}</span>
                        <span>₹{item.price * cart[id]}</span>
                      </div>
                    )
                  })}
                </div>
                <div className="summary-total">
                  <strong>Total: ₹{getTotal()}</strong>
                </div>
                <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
              </>
            ) : (
              <p className="empty-cart">Your cart is empty</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
