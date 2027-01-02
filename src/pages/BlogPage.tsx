import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { blogPosts } from '../data/blogPosts'
import { pageMeta } from '../data/pageMeta'
import { blogIndexSchema } from '../data/schema'
import './BlogPage.css'

export default function BlogPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.blog.title}
        description={pageMeta.blog.description}
        path={pageMeta.blog.path}
        jsonLd={blogIndexSchema()}
      />
      <Header />
      <div className="blog-page">
        <section className="blog-hero">
          <div className="container">
            <h1>Blog</h1>
            <p>
              Guides on fasting, worship rhythm, and the science behind
              RamadanFastTrack — written for Muslims who want clarity without
              the noise.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="blog-card">
                <div className="blog-card-image">
                  <img src={post.image} alt="" />
                </div>
                <div className="blog-card-meta">
                  <span className="blog-card-tag">{post.tag}</span>
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <span className="blog-card-link">Read article</span>
              </Link>
            ))}
          </div>

          <p className="blog-footer-note">
            Planning ahead? Check the{' '}
            <Link to="/ramadan-2027-calendar">2027 Ramadan &amp; White Days calendar</Link>
            {' · '}
            <Link to="/autophagy-calculator">Autophagy calculator</Link>
            {' · '}
            Follow us on{' '}
            <a
              href="https://www.facebook.com/ramadanfasttrack"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            {' · '}
            <Link to="/contact">Contact us</Link>
          </p>
        </section>
      </div>
      <Footer />
    </>
  )
}
