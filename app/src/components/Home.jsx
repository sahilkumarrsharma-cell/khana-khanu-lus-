import React from 'react'
import freshImg from '../assets/fresh .jpeg'
import deliveryImg from '../assets/fast delivery.jpeg'
import chefImg from '../assets/chef crafted.jpeg'

const features = [
  {
    title: 'Fresh Ingredients',
    description: 'Quality ingredients sourced daily for authentic flavors and taste.',
    image: freshImg,
  },
  {
    title: 'Fast Delivery',
    description: 'Order online and enjoy meals delivered hot and fresh to your door.',
    image: deliveryImg,
  },
  {
    title: 'Chef Crafted',
    description: 'Expert chefs prepare every dish with care and culinary passion.',
    image: chefImg,
  },
]

export default function Home() {
  return (
    <section className="page-section home-section" id="home">
      <div className="container">
        <h2>Welcome Home</h2>
        <p className="home-intro">
          Khana Khanu brings the best of local flavors to your table. Browse our menu, book a reservation, or learn about our story.
        </p>
        <div className="features-grid">
          {features.map((feature) => (
            <article 
              className="feature-card" 
              key={feature.title}
              style={{ backgroundImage: `url(${feature.image})` }}
            >
              <div className="feature-card-overlay">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
