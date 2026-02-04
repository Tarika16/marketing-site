import './Hero.css';

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            <div className="container hero-content">
                <div className="hero-text animate-fadeInUp">
                    <h1>
                        Transform Your Digital
                        <br />
                        <span className="gradient-text">Marketing Strategy</span>
                    </h1>
                    <p className="hero-description">
                        Elevate your brand with data-driven marketing solutions that deliver
                        measurable results. We help businesses grow through innovative strategies
                        and cutting-edge technology.
                    </p>
                    <div className="hero-buttons">
                        <a href="#contact" className="btn btn-primary">Start Growing Today</a>
                        <a href="#services" className="btn btn-secondary">Explore Services</a>
                    </div>

                    <div className="hero-stats">
                        <div className="stat">
                            <div className="stat-number gradient-text">500+</div>
                            <div className="stat-label">Happy Clients</div>
                        </div>
                        <div className="stat">
                            <div className="stat-number gradient-text">250%</div>
                            <div className="stat-label">Avg ROI Increase</div>
                        </div>
                        <div className="stat">
                            <div className="stat-number gradient-text">98%</div>
                            <div className="stat-label">Client Satisfaction</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
