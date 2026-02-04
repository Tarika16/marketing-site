import Link from 'next/link';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <div className="footer-logo">
                            <span className="logo-icon">⚡</span>
                            <span className="logo-text">GrowthLab</span>
                        </div>
                        <p className="footer-description">
                            Empowering businesses with innovative digital marketing solutions that drive growth and deliver results.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/blog">Blog</Link></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#about">About Us</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Services</h4>
                        <ul className="footer-links">
                            <li><a href="#services">SEO Marketing</a></li>
                            <li><a href="#services">Social Media</a></li>
                            <li><a href="#services">Content Creation</a></li>
                            <li><a href="#services">Analytics</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Connect</h4>
                        <ul className="footer-links">
                            <li><a href="#contact">Contact Us</a></li>
                            <li><a href="mailto:hello@growthlab.com">hello@growthlab.com</a></li>
                            <li><a href="tel:+1234567890">+1 (234) 567-890</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2024 GrowthLab. All rights reserved.</p>
                    <div className="footer-social">
                        <a href="#" className="social-link">Twitter</a>
                        <a href="#" className="social-link">LinkedIn</a>
                        <a href="#" className="social-link">Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
