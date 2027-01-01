import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import './BlogPage.css'

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.notFound.title}
        description={pageMeta.notFound.description}
        path={pageMeta.notFound.path}
        noindex
      />
      <Header />
      <main className="blog-page">
        <section className="blog-hero">
          <div className="container">
            <h1>Page not found</h1>
            <p>
              That page may have moved or never existed. Step back to the
              main tracker, calculate your fasting window, or read our Ramadan
              guides.
            </p>
            <p style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
              <Link to="/" className="blog-card-link">
                Back to home
              </Link>
              <Link to="/autophagy-calculator" className="blog-card-link">
                Autophagy Calculator
              </Link>
              <Link to="/blog" className="blog-card-link">
                Read Ramadan Blog
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
