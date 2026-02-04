import Link from 'next/link';
import './Navigation.css';

export default function Navigation() {
    return (
        <nav className="navigation">
            <div className="container nav-container">
                <Link href="/" className="logo">
                    <span className="logo-icon">⚡</span>
                    <span className="logo-text">GrowthLab</span>
                </Link>

                <div className="nav-links">
                    <Link href="/" className="nav-link">Home</Link>
                    <Link href="/blog" className="nav-link">Blog</Link>
                    <a href="#services" className="nav-link">Services</a>
                    <a href="#about" className="nav-link">About</a>
                    <a href="#contact" className="btn btn-primary">Get Started</a>
                </div>
            </div>
        </nav>
    );
}
