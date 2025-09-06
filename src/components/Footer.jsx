import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <>
      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-container">
          <h2>Stay Updated 🎀</h2>
          <p>Subscribe to our newsletter for exclusive offers and latest collections</p>
          <div className="newsletter-form">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="newsletter-input"
            />
            <button className="newsletter-btn">Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            {/* Download App Section */}
            <div className="footer-section">
              <h3>Download Our APP</h3>
              <div className="app-links">
                <a href="#" className="app-link">Google Play Store</a>
                <a href="#" className="app-link">App Store</a>
              </div>
            </div>

            {/* Information */}
            <div className="footer-section">
              <h3>Information</h3>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Influencer Collab</a></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Shipping & Delivery</a></li>
                <li><a href="#">Disclaimer</a></li>
                <li><a href="#">Return Policy</a></li>
                <li><a href="#">Refunds & Cancellations</a></li>
                <li><a href="#">Terms & Conditions</a></li>
              </ul>
            </div>

            {/* Get In Touch */}
            <div className="footer-section">
              <h3>Get In Touch</h3>
              <div className="contact-info">
                <p><strong>Call or WhatsApp:</strong> <a href="tel:+919999899908">+91-99998 99908</a></p>
                <p><strong>Email Us:</strong> <a href="mailto:info@nawazish.com">info@nawazish.com</a></p>
                <div className="address">
                  <p><strong>Address:</strong></p>
                  <p>C-741, L Road, Mahanagar, Near Channilal Chauraha, Mahanagar Extension, Lucknow – 226006, Uttar Pradesh, India</p>
                </div>
                <a href="#" className="faq-link">Have Confusion? Frequently Ask Questions</a>
              </div>
            </div>
          </div>

          {/* Email Subscription Row */}
          <div className="footer-subscribe">
            <span>Subscribe & get special offers.</span>
            <div className="subscribe-form">
              <input type="email" placeholder="Email" className="subscribe-input" />
              <button type="submit" className="subscribe-btn">→</button>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="payment-methods">
            <div className="payment-icons">
              <span className="payment-icon">Amazon</span>
              <span className="payment-icon">Visa</span>
              <span className="payment-icon">Mastercard</span>
              <span className="payment-icon">PayPal</span>
              <span className="payment-icon">Google Pay</span>
              <span className="payment-icon">Apple Pay</span>
            </div>
          </div>

          {/* Social Media & Copyright */}
          <div className="footer-bottom">
            <div className="social-links">
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">YouTube</a>
              <a href="#" className="social-link">Pinterest</a>
            </div>
            <p>&copy; 2025 Nawazish, All rights reserved. Powered by NirvoTech.com</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
