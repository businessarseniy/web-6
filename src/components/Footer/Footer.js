import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail } from 'react-icons/fi';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin 
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          {/* Колонка 1 - О компании */}
          <div className="footer__column">
            <h3 className="footer__title">BuildMart</h3>
            <p className="footer__text">
              Your trusted source for premium building materials and construction supplies since 1995.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Facebook">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="footer__social-link" aria-label="Twitter">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="footer__social-link" aria-label="Instagram">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="footer__social-link" aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Колонка 2 - Быстрые ссылки */}
          <div className="footer__column">
            <h3 className="footer__title">Quick Links</h3>
            <ul className="footer__links">
              <li><Link to="/" className="footer__link">About Us</Link></li>
              <li><Link to="/" className="footer__link">Products</Link></li>
              <li><Link to="/" className="footer__link">Delivery Info</Link></li>
              <li><Link to="/" className="footer__link">Returns Policy</Link></li>
            </ul>
          </div>

          {/* Колонка 3 - Поддержка */}
          <div className="footer__column">
            <h3 className="footer__title">Customer Service</h3>
            <ul className="footer__links">
              <li><Link to="/" className="footer__link">Contact Us</Link></li>
              <li><Link to="/" className="footer__link">FAQs</Link></li>
              <li><Link to="/" className="footer__link">Shipping & Tracking</Link></li>
              <li><Link to="/" className="footer__link">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Колонка 4 - Рассылка */}
          <div className="footer__column">
            <h3 className="footer__title">Newsletter</h3>
            <p className="footer__text">
              Subscribe for updates and exclusive deals.
            </p>
            <div className="footer__newsletter">
              <input
                type="email"
                placeholder="Your email"
                className="footer__input"
              />
              <button className="footer__newsletter-btn">
                <FiMail size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Контактная информация */}
        <div className="footer__contact">
          <div className="footer__contact-grid">
            <div className="footer__contact-item">
              <p className="footer__contact-label">Phone</p>
              <p className="footer__contact-value">1-800-BUILD-MART</p>
            </div>
            <div className="footer__contact-item">
              <p className="footer__contact-label">Email</p>
              <p className="footer__contact-value">support@buildmart.com</p>
            </div>
            <div className="footer__contact-item">
              <p className="footer__contact-label">Address</p>
              <p className="footer__contact-value">123 Construction Ave, Builder City, BC 12345</p>
            </div>
          </div>
        </div>

        {/* Копирайт */}
        <div className="footer__bottom">
          <p>© 2026 BuildMart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;