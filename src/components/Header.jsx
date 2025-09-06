import React, { useState } from 'react'
import './Header.css'

const Header = () => {
  const [isSareesDropdownOpen, setIsSareesDropdownOpen] = useState(false)

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-container">
          <div className="top-bar-left">
            <span className="phone-number">Contact📞 +91-6307652564</span>
            <a href="#" className="social-link instagram">
              <img src="/instagram-icon.svg" alt="Instagram" />
            </a>
          </div>
          <div className="top-bar-center">
            <button className="video-call-btn">SCHEDULE A VIDEO CALL</button>
          </div>
          <div className="top-bar-right">
            <a href="#" className="social-link facebook">
              <img src="/facebook-icon.svg" alt="Facebook" />
            </a>
            <span className="shipping-text">SHIPPING WORLDWIDE</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="main-header">
        <div className="header-container">
          {/* Logo */}
          <div className="logo">
            <img src="/logo.webp" alt="Nawazish" className="logo-img" />
          </div>

          {/* Navigation */}
          <nav className="main-nav">
            <ul className="nav-list">
              <li><a href="#" className="nav-link">Home</a></li>
              <li><a href="#" className="nav-link">Bridal</a></li>
              <li><a href="#" className="nav-link">Lehengas</a></li>
              <li><a href="#" className="nav-link">Gowns</a></li>
              <li><a href="#" className="nav-link">Salwaar Kameez</a></li>
              <li><a href="#" className="nav-link">Crop Tops</a></li>
              <li><a href="#" className="nav-link">Indowesterns</a></li>
              <li><a href="#" className="nav-link">Co-Ord Sets</a></li>
              <li className="dropdown-wrapper">
                <button 
                  className="nav-link dropdown-toggle"
                  onClick={() => setIsSareesDropdownOpen(!isSareesDropdownOpen)}
                >
                  SAREES
                  <svg 
                    className={`dropdown-arrow ${isSareesDropdownOpen ? 'open' : ''}`}
                    width="12" 
                    height="12" 
                    viewBox="0 0 12 12" 
                    fill="none"
                  >
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                {isSareesDropdownOpen && (
                  <div className="dropdown-menu">
                    <a href="#" className="dropdown-item">Silk Sarees</a>
                    <a href="#" className="dropdown-item">Cotton Sarees</a>
                    <a href="#" className="dropdown-item">Designer Sarees</a>
                    <a href="#" className="dropdown-item">Party Wear Sarees</a>
                  </div>
                )}
              </li>
            </ul>
          </nav>

          {/* Right Icons */}
          <div className="header-icons">
            <button className="icon-btn search-btn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="icon-btn account-btn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="icon-btn cart-btn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 13V17C17 18.1 16.1 19 15 19H9C7.9 19 7 18.1 7 17V13H17ZM15 21C15.5523 21 16 20.5523 16 20C16 19.4477 15.5523 19 15 19C14.4477 19 14 19.4477 14 20C14 20.5523 14.4477 21 15 21ZM9 21C9.55228 21 10 20.5523 10 20C10 19.4477 9.55228 19 9 19C8.44772 19 8 19.4477 8 20C8 20.5523 8.44772 21 9 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Secondary Navigation */}
        <div className="secondary-nav">
          <div className="secondary-nav-container">
            {/* <a href="#" className="nav-link">CONTACT</a> */}
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
