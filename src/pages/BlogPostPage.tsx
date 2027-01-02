import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { getBlogPost, getRelatedPosts } from '../data/blogPosts'
import { blogPageMeta, pageMeta } from '../data/pageMeta'
import { blogPostSchema } from '../data/schema'
import './BlogPage.css'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getBlogPost(slug) : undefined
  const meta = slug ? blogPageMeta[slug] : undefined

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!post || !meta) {
    return (
      <>
        <PageMeta
          title={`Post not found | ${pageMeta.blog.title}`}
          description={pageMeta.blog.description}
          path="/blog"
          noindex
        />
        <Header />
        <div className="blog-page">
          <section className="blog-hero">
            <div className="container">
              <h1>Post not found</h1>
              <p>That article may have moved or no longer exists.</p>
              <p style={{ marginTop: 20 }}>
                <Link to="/blog" className="blog-card-link">
                  Back to blog
                </Link>
              </p>
            </div>
          </section>
        </div>
        <Footer />
      </>
    )
  }

  const related = getRelatedPosts(post.slug)

  return (
    <>
      <PageMeta
        title={meta.title}
        description={meta.description}
        path={meta.path}
        image={post.image}
        jsonLd={blogPostSchema(post)}
      />
      <Header />
      <article className="blog-page blog-post-page">
        <section className="blog-post-hero">
          <div className="container blog-post-hero-inner">
            <Link to="/blog" className="blog-back-link">
              ← All posts
            </Link>
            <div className="blog-card-meta">
              <span className="blog-card-tag">{post.tag}</span>
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
            <h1>{post.title}</h1>
            <p className="blog-post-excerpt">{post.excerpt}</p>
          </div>
        </section>

        <div className="container">
          <figure className="blog-post-cover">
            <img src={post.image} alt={post.imageAlt} />
          </figure>

          <div className="blog-post-body">
            {post.sections.map((section, index) => {
              if (section.type === 'h2') {
                return <h2 key={index}>{section.text}</h2>
              }
              if (section.type === 'ul') {
                return (
                  <ul key={index}>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )
              }
              return <p key={index}>{section.text}</p>
            })}

            <p className="blog-post-cta">
              <strong>Health &amp; worship note:</strong> Educational guidance
              only, not medical advice — talk to your doctor before fasting if
              you have diabetes, another medical condition, are pregnant or
              nursing, or are under 18. Ready to put this into practice?{' '}
              <Link to="/ramadan-2027-calendar">
                Check the 2027 Ramadan &amp; White Days calendar
              </Link>
              ,{' '}
              <Link to="/autophagy-calculator">
                estimate your Ramadan fasting window
              </Link>{' '}
              or <Link to="/#download">download RamadanFastTrack</Link>.
            </p>
          </div>

          {related.length > 0 && (
            <section className="blog-related">
              <h2>More to read</h2>
              <div className="blog-grid blog-grid--related">
                {related.map((item) => (
                  <Link key={item.slug} to={`/blog/${item.slug}`} className="blog-card">
                    <div className="blog-card-image">
                      <img src={item.image} alt="" />
                    </div>
                    <div className="blog-card-meta">
                      <span className="blog-card-tag">{item.tag}</span>
                      <span>{item.date}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.excerpt}</p>
                    <span className="blog-card-link">Read article</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
      <Footer />
    </>
  )
}
