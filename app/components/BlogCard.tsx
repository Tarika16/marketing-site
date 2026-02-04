import Link from 'next/link';
import './BlogCard.css';

interface BlogCardProps {
    title: string;
    excerpt: string;
    date: string;
    category: string;
    slug: string;
    readTime: string;
}

export default function BlogCard({ title, excerpt, date, category, slug, readTime }: BlogCardProps) {
    return (
        <article className="blog-card card">
            <div className="blog-card-header">
                <span className="blog-category">{category}</span>
                <span className="blog-read-time">{readTime}</span>
            </div>

            <h3 className="blog-title">{title}</h3>
            <p className="blog-excerpt">{excerpt}</p>

            <div className="blog-card-footer">
                <span className="blog-date">{date}</span>
                <Link href={`/blog/${slug}`} className="blog-link">
                    Read More →
                </Link>
            </div>
        </article>
    );
}
