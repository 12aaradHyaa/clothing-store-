import React, { useState, useEffect } from 'react'

const Homepage = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = [
    {
      img: '/carousel1.webp',
      alt: 'Nawazish Bridal Collection',
      title: 'Celebrate Traditions in Style!',
      subtitle: 'Must-See Style Trends',
      objectPosition: 'center 30%'
    },
    {
      img: '/carousel2.webp',
      alt: 'Nawazish Modern Gowns',
      title: 'Come, Savor the Festive Bliss',
      subtitle: 'Designer Collections',
      objectPosition: 'center center'
    },
    {
      img: '/carousel3.png',
      alt: 'Nawazish Elegant Couture',
      title: 'Traditional Elegance Redefined',
      subtitle: 'Premium Quality',
      objectPosition: 'center 40%'
    },
  ]
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <div className="homepage">
      {/* Promotional Banner */}
      <div className="promo-banner">
        <p>FLAT 50% OFF + FREE SHIPPING ON USD 399* | USE CODE: FREESHIP</p>
      </div>

      {/* Hero Section - Carousel */}
      <section className="hero-section">
        <div className="hero-carousel">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className={`carousel-slide${idx === currentSlide ? ' active' : ''}`}
              style={{ display: idx === currentSlide ? 'block' : 'none' }}
            >
              <img
                src={slide.img}
                alt={slide.alt}
                style={{
                  width: '100%',
                  height: '600px',
                  objectFit: 'cover',
                  objectPosition: slide.objectPosition
                }}
              />
              <div className="carousel-content">
                <h1>{slide.title}</h1>
                <p>{slide.subtitle}</p>
                <button className="cta-button">Shop Now</button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Carousel Navigation */}
        <div className="carousel-nav">
          {slides.map((_, idx) => (
            <button
              key={idx}
              className={`nav-dot${idx === currentSlide ? ' active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
            />
          ))}
        </div>
      </section>

      {/* Category Showcase */}
      <section className="category-showcase">
        <div className="category-grid">
          <div className="category-card category-card-1">
            <img src="/ml1.webp" alt="Salwar Kameez Collection" />
            <div className="category-content">
              <h3>Salwar Kameez</h3>
              <p>Traditional elegance reimagined</p>
              <button className="category-btn">Explore Collection</button>
            </div>
          </div>
          <div className="category-card category-card-2">
            <img src="/ml2.webp" alt="Lehenga Collection" />
            <div className="category-content">
              <h3>Lehengas</h3>
              <p>Graceful twirls and timeless beauty</p>
              <button className="category-btn">Explore Collection</button>
            </div>
          </div>
          <div className="category-card category-card-3">
            <img src="/ml3.webp" alt="Sarees Collection" />
            <div className="category-content">
              <h3>Sarees</h3>
              <p>Six yards of pure sophistication</p>
              <button className="category-btn">Explore Collection</button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <h2>Featured Products</h2>
          <div className="products-grid">
            <div className="product-card">
              <img src="/inw1.webp" alt="Designer Salwar Suit" />
              <div className="product-info">
                <h3>Designer Salwar Suit</h3>
                <p className="price">$299</p>
                <button className="product-btn">Add to Cart</button>
              </div>
            </div>
            <div className="product-card">
              <img src="/inw2.webp" alt="Embroidered Lehenga" />
              <div className="product-info">
                <h3>Embroidered Lehenga</h3>
                <p className="price">$599</p>
                <button className="product-btn">Add to Cart</button>
              </div>
            </div>
            <div className="product-card">
              <img src="/inw3.webp" alt="Silk Saree" />
              <div className="product-info">
                <h3>Silk Saree</h3>
                <p className="price">$249</p>
                <button className="product-btn">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews-section">
        <div className="container">
          <h2>Happy Customers ❤️</h2>
          <div className="reviews-grid">
            <div className="review-card">
              <div className="reviewer-info">
                <img src="/client1.webp" alt="Customer" />
                <div>
                  <h4>Aisha Khan</h4>
                  <div className="stars">★★★★★</div>
                </div>
              </div>
              <p>"Absolutely stunning collection! The quality exceeded my expectations and the fit was perfect."</p>
            </div>
            <div className="review-card">
              <div className="reviewer-info">
                <img src="/client2.jpg" alt="Customer" />
                <div>
                  <h4>Priya Sharma</h4>
                  <div className="stars">★★★★★</div>
                </div>
              </div>
              <p>"Beautiful designs and excellent craftsmanship. I received so many compliments wearing Nawazish!"</p>
            </div>
            <div className="review-card">
              <div className="reviewer-info">
                <img src="/client3.webp" alt="Customer" />
                <div>
                  <h4>Fatima Ali</h4>
                  <div className="stars">★★★★★</div>
                </div>
              </div>
              <p>"The attention to detail is remarkable. Every piece tells a story of tradition and elegance."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Our Store Section */}
      <section className="store-section">
        <div className="store-container">
          <div className="store-content">
            <h2>Visit Our Store</h2>
            <p>Experience the beauty of traditional wear in person. Our expert stylists are here to help you find the perfect outfit for any occasion.</p>
            <div className="store-features">
              <div className="feature">
                <h4>🏪 Physical Store</h4>
                <p>Visit our beautiful showroom in the heart of the fashion district</p>
              </div>
              <div className="feature">
                <h4>👗 Personal Styling</h4>
                <p>Get personalized styling advice from our fashion experts</p>
              </div>
              <div className="feature">
                <h4>✂️ Custom Tailoring</h4>
                <p>Perfect fit guaranteed with our custom tailoring services</p>
              </div>
            </div>
            <button className="store-btn">Get Directions</button>
          </div>
          <div className="store-images">
            <div className="store-img-grid">
              <img src="/store1.webp" alt="Nawazish Store Interior" className="store-img-1" />
              <img src="/store2.webp" alt="Nawazish Store Display" className="store-img-2" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Homepage
