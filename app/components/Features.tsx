import './Features.css';

export default function Features() {
    const features = [
        {
            icon: '🎯',
            title: 'Strategic Planning',
            description: 'Data-driven strategies tailored to your business goals and target audience.'
        },
        {
            icon: '📊',
            title: 'Analytics & Insights',
            description: 'Deep dive into metrics that matter with comprehensive reporting and analysis.'
        },
        {
            icon: '🚀',
            title: 'Growth Acceleration',
            description: 'Proven tactics to scale your business and maximize your digital presence.'
        },
        {
            icon: '💡',
            title: 'Creative Content',
            description: 'Engaging content that resonates with your audience and drives conversions.'
        },
        {
            icon: '🎨',
            title: 'Brand Development',
            description: 'Build a memorable brand identity that stands out in the market.'
        },
        {
            icon: '🔧',
            title: 'Optimization',
            description: 'Continuous improvement of campaigns for maximum ROI and performance.'
        }
    ];

    return (
        <section id="services" className="features section">
            <div className="container">
                <div className="section-header">
                    <h2>
                        Our <span className="gradient-text">Services</span>
                    </h2>
                    <p className="section-description">
                        Comprehensive marketing solutions designed to help your business thrive in the digital age
                    </p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
