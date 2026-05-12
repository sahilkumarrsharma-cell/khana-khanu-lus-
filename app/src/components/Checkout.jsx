import React, { useState } from 'react'

export default function Checkout({ cart, orderItems, orderType, onOrderConfirmed, setCurrentPage }) {
  const isTakeaway = orderType === 'takeaway'
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Phone must be 10 digits'
    if (!isTakeaway && !formData.address.trim()) newErrors.address = 'Address is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const getTotal = () => {
    return Object.keys(cart).reduce((total, id) => {
      const item = orderItems.find((item) => item.id === parseInt(id))
      return total + item.price * cart[id]
    }, 0)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      onOrderConfirmed({ ...formData, cart, total: getTotal(), orderType })
      setCurrentPage('orderConfirmed')
    }
  }

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0)

  return (
    <section className="page-section checkout-section" id="checkout">
      <div className="container">
        <h2>Delivery Details</h2>
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h3 className="checkout-mode">{isTakeaway ? 'Takeaway Details' : 'Delivery Details'}</h3>
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit phone number"
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="address">{isTakeaway ? 'Pickup Notes' : 'Delivery Address *'}</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder={isTakeaway ? 'Note any pickup instructions' : 'Enter your delivery address'}
                rows="3"
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="postalCode">Postal Code *</label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="Postal code"
                />
                {errors.postalCode && <span className="error-message">{errors.postalCode}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="notes">Delivery Notes (Optional)</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any special instructions for delivery"
                rows="2"
              />
            </div>

            <button type="submit" className="submit-btn">Place Order</button>
          </form>

          <aside className="order-summary-checkout">
            <h3>Order Summary</h3>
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
            <p className="delivery-note">Estimated delivery time: 30-45 minutes</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
