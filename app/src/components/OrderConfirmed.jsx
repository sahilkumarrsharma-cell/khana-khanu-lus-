import React from 'react'

export default function OrderConfirmed({ orderData, setCurrentPage }) {
  const orderNumber = Math.floor(Math.random() * 1000000)

  return (
    <section className="page-section order-confirmed-section" id="orderConfirmed">
      <div className="container">
        <div className="confirmed-container">
          <div className="confirmed-icon">✓</div>
          <h2>Order Confirmed!</h2>
          <p className="confirmed-message">Thank you for your order. We're preparing your delicious drinks!</p>

          <div className="order-number">
            <p>Order Number</p>
            <h3>#{orderNumber}</h3>
          </div>

          <div className="delivery-info">
            <div className="info-block">
              <h4>{orderData.orderType === 'takeaway' ? 'Takeaway Info' : 'Delivery To'}</h4>
              <p>{orderData.fullName}</p>
              {orderData.orderType !== 'takeaway' && <p>{orderData.address}</p>}
              <p>{orderData.city} - {orderData.postalCode}</p>
            </div>

            <div className="info-block">
              <h4>Contact</h4>
              <p>Email: {orderData.email}</p>
              <p>Phone: {orderData.phone}</p>
            </div>

            <div className="info-block">
              <h4>Estimated Delivery</h4>
              <p>30-45 minutes</p>
              <p className="delivery-time">We'll notify you with live tracking</p>
            </div>
          </div>

          <div className="order-summary-confirmed">
            <h3>Order Details</h3>
            <div className="summary-items">
              {Object.keys(orderData.cart).map((id) => {
                const item = orderData.orderItems.find((item) => item.id === parseInt(id))
                return (
                  <div className="summary-item" key={id}>
                    <span>{item.name} x {orderData.cart[id]}</span>
                    <span>₹{item.price * orderData.cart[id]}</span>
                  </div>
                )
              })}
            </div>
            <div className="summary-total">
              <strong>Total: ₹{orderData.total}</strong>
            </div>
          </div>

          <div className="confirmed-actions">
            <button className="btn-continue" onClick={() => setCurrentPage('home')}>
              Back to Home
            </button>
            <button className="btn-menu" onClick={() => setCurrentPage('menu')}>
              View Menu
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
