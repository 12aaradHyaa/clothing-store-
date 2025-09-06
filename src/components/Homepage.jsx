import React, { useState, useEffect } from 'react'
import './Homepage.css'

const Homepage = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentReview, setCurrentReview] = useState(0)
  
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

  const reviews = [
    {
      img: '/client1.webp',
      name: 'Aisha Khan',
      rating: '★★★★★',
      text: 'Absolutely stunning collection! The quality exceeded my expectations and the fit was perfect.'
    },
    {
      img: '/client2.jpg',
      name: 'Priya Sharma',
      rating: '★★★★★',
      text: 'Beautiful designs and excellent craftsmanship. I received so many compliments wearing Nawazish!'
    },
    {
      img: '/client3.webp',
      name: 'Fatima Ali',
      rating: '★★★★★',
      text: 'The attention to detail is remarkable. Every piece tells a story of tradition and elegance.'
    },
    {
      img: '/client4.webp',
      name: 'Meera Patel',
      rating: '★★★★★',
      text: 'Excellent customer service and fast delivery. The dress was exactly as shown in pictures.'
    },
    {
      img: '/client5.webp',
      name: 'Anita Desai',
      rating: '★★★★★',
      text: 'Amazing fabric quality and unique designs. Will definitely shop again from Nawazish!'
    },
    {
      img: '/client6.webp',
      name: 'Rahini Chand',
      rating: '★★★★★',
      text: 'Perfect for my wedding! The embroidery work is absolutely gorgeous and fits like a dream.'
    },
    {
      img: '/client7.webp',
      name: 'Deepika Roy',
      rating: '★★★★★',
      text: 'Nawazish has the most beautiful ethnic wear collection. The colors are vibrant and rich.'
    },
    {
      img: '/client8.webp',
      name: 'Kavya Singh',
      rating: '★★★★★',
      text: 'Outstanding quality and timely delivery. The lehenga was perfect for my sister\'s engagement.'
    },
    {
      img: '/client9.webp',
      name: 'Neha Gupta',
      rating: '★★★★★',
      text: 'Excellent shopping experience! The saree quality is premium and the designs are unique.'
    },
    {
      img: '/client10.webp',
      name: 'Sanya Malhotra',
      rating: '★★★★★',
      text: 'Loved the traditional touch with modern cuts. Perfect blend of style and comfort.'
    },
    {
      img: '/client11.webp',
      name: 'Riya Jain',
      rating: '★★★★★',
      text: 'The fabric quality is exceptional and the stitching is perfect. Highly recommended!'
    },
    {
      img: '/client1.webp',
      name: 'Shreya Nair',
      rating: '★★★★★',
      text: 'Beautiful collection with reasonable prices. The dupatta work is simply amazing.'
    }
  ]
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [slides.length])

  useEffect(() => {
    const reviewInterval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length)
    }, 3000)
    return () => clearInterval(reviewInterval)
  }, [reviews.length])

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length)
  }

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  return (
    <div className="homepage">
      {/* Promotional Banner */}
      <div className="promo-banner">
        <p>FLAT 50% OFF + FREE SHIPPING ON USD 399* | USE CODE: FREESHIP</p>
      </div>

      {/* Hero Section - Slideshow */}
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

      {/* Shop by Category Section */}
      <section className="category-showcase">
        <div className="container">
          <h2>Shop by Category</h2>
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
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="bestsellers-section">
        <div className="container">
          <h2>Bestsellers</h2>
          <div className="products-grid">
            <div className="product-card">
              <img src="/inw1.webp" alt="Designer Salwar Suit" />
              <div className="product-info">
                <h3>Designer Salwar Suit</h3>
                <div className="price-section">
                  <span className="current-price">₹15,999</span>
                  <span className="original-price">₹29,999</span>
                  <span className="discount">47% OFF</span>
                </div>
                <button className="product-btn">Add to Cart</button>
              </div>
            </div>
            <div className="product-card">
              <img src="/inw2.webp" alt="Embroidered Lehenga" />
              <div className="product-info">
                <h3>Embroidered Lehenga</h3>
                <div className="price-section">
                  <span className="current-price">₹25,999</span>
                  <span className="original-price">₹49,999</span>
                  <span className="discount">48% OFF</span>
                </div>
                <button className="product-btn">Add to Cart</button>
              </div>
            </div>
            <div className="product-card">
              <img src="/inw3.webp" alt="Silk Saree" />
              <div className="product-info">
                <h3>Premium Silk Saree</h3>
                <div className="price-section">
                  <span className="current-price">₹12,999</span>
                  <span className="original-price">₹24,999</span>
                  <span className="discount">48% OFF</span>
                </div>
                <button className="product-btn">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Find Our Location - Store Section */}
      <section className="store-section">
        <div className="container">
          <h2>Find Our Location</h2>
          <div className="store-container">
            <div className="store-content">
              <h3>Visit Our Store</h3>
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
        </div>
      </section>

      {/* Customer Reviews Section with Carousel */}
      <section className="reviews-section">
        <div className="container">
          <h2>Happy Customers ❤️</h2>
          <div className="reviews-carousel-container">
            <button className="carousel-nav-btn prev-btn" onClick={prevReview}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="reviews-carousel">
              <div 
                className="reviews-track" 
                style={{ 
                  transform: `translateX(-${currentReview * (100 / 3)}%)`,
                  transition: 'transform 0.6s ease-in-out'
                }}
              >
                {reviews.map((review, idx) => (
                  <div key={idx} className="review-card">
                    <div className="review-image">
                      <img src={review.img} alt={review.name} />
                    </div>
                    <div className="review-content">
                      <div className="reviewer-info">
                        <h4>{review.name}</h4>
                        <div className="stars">{review.rating}</div>
                      </div>
                      <p>"{review.text}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button className="carousel-nav-btn next-btn" onClick={nextReview}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Homepage
