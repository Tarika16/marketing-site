import Navigation from '../components/Navigation';
import BlogCard from '../components/BlogCard';
import Footer from '../components/Footer';
import './blog.css';

export default function Blog() {
    const blogPosts = [
        {
            title: '10 Essential Digital Marketing Strategies for 2024',
            excerpt: 'Discover the latest trends and proven tactics that will help your business stay ahead in the competitive digital landscape.',
            date: 'Feb 1, 2024',
            category: 'Strategy',
            slug: 'digital-marketing-strategies-2024',
            readTime: '5 min read'
        },
        {
            title: 'The Power of Data-Driven Marketing',
            excerpt: 'Learn how to leverage analytics and insights to make informed decisions that drive real business results.',
            date: 'Jan 28, 2024',
            category: 'Analytics',
            slug: 'power-of-data-driven-marketing',
            readTime: '7 min read'
        },
        {
            title: 'Building a Strong Brand Identity Online',
            excerpt: 'A comprehensive guide to creating a memorable brand presence that resonates with your target audience.',
            date: 'Jan 25, 2024',
            category: 'Branding',
            slug: 'building-brand-identity',
            readTime: '6 min read'
        },
        {
            title: 'SEO Best Practices That Actually Work',
            excerpt: 'Cut through the noise with these proven SEO techniques that will improve your search rankings and organic traffic.',
            date: 'Jan 20, 2024',
            category: 'SEO',
            slug: 'seo-best-practices',
            readTime: '8 min read'
        },
        {
            title: 'Social Media Marketing: A Complete Guide',
            excerpt: 'Master the art of social media marketing with strategies for each major platform and content creation tips.',
            date: 'Jan 15, 2024',
            category: 'Social Media',
            slug: 'social-media-marketing-guide',
            readTime: '10 min read'
        },
        {
            title: 'Content Marketing Strategies That Convert',
            excerpt: 'Create compelling content that engages your audience and drives them through your marketing funnel.',
            date: 'Jan 10, 2024',
            category: 'Content',
            slug: 'content-marketing-strategies',
            readTime: '6 min read'
        }
    ];

    return (
        <>
            <Navigation />
            <main className="blog-page">
                <section className="blog-hero">
                    <div className="container">
                        <h1>
                            Marketing <span className="gradient-text">Insights</span>
                        </h1>
                        <p className="blog-hero-description">
                            Expert advice, industry trends, and actionable strategies to grow your business
                        </p>
                    </div>
                </section>

                <section className="blog-content section">
                    <div className="container">
                        <div className="blog-grid">
                            {blogPosts.map((post, index) => (
                                <BlogCard key={index} {...post} />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
