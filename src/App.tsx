import { useEffect, useMemo, useRef, useState } from 'react'
import { models } from './data/models'

type View = { type: 'home' } | { type: 'detail', slug: string }

function useHashRouting() {
  const [view, setView] = useState<View>(() => {
    const hash = window.location.hash.replace(/^#/, '')
    if (hash.startsWith('/detail/')) {
      const slug = hash.split('/detail/')[1]
      if (slug) return { type: 'detail', slug }
    }
    return { type: 'home' }
  })

  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash.replace(/^#/, '')
      if (h.startsWith('/detail/')) {
        const slug = h.split('/detail/')[1]
        setView(slug ? { type: 'detail', slug } : { type: 'home' })
      } else {
        setView({ type: 'home' })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (next: View) => {
    if (next.type === 'home') window.location.hash = '/'
    else window.location.hash = `/detail/${next.slug}`
  }
  return { view, navigate }
}

// music removed

function App() {
  const { view, navigate } = useHashRouting()

  const current = useMemo(() => view.type === 'detail' ? models.find(m => m.slug === (view as any).slug) : null, [view])
  const [detailImage, setDetailImage] = useState<string | null>(null)
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    if (view.type === 'detail' && current) {
      setDetailImage(current.image)
    } else {
      setDetailImage(null)
    }
  }, [view, (current && current.slug)])

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const onImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const el = e.currentTarget
    if (el.dataset.fallbackApplied === 'true') return
    el.src = '/shantistupa1.jpg'
    el.dataset.fallbackApplied = 'true'
  }

  return (
    <div className="app-container">
      <div className="flag-banner">
        <div className="topbar">
          <div />
          <div>
            <h1 className="title">🌏 ONE INDIA — LADAKH</h1>
          </div>
          <div />
        </div>
      </div>
      

      {view.type === 'home' && (
        <div className="grid" role="list">
          {models.map(m => (
            <article key={m.slug} className="card" role="listitem" onClick={() => navigate({ type: 'detail', slug: m.slug })}>
              <img src={m.image} alt={m.name} loading="lazy" onError={onImgError} />
              <div className="card-body">
                <h3 className="name">{m.name}</h3>
                <p className="desc">
                  {m.description.length > 180 ? `${m.description.slice(0, 180)}…` : m.description}
                </p>
                <button
                  className="btn"
                  style={{ marginTop: 8, padding: '6px 10px' }}
                  onClick={(e) => { e.stopPropagation(); navigate({ type: 'detail', slug: m.slug }) }}
                >
                  Read more →
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {view.type === 'detail' && current && (
        <div className="detail">
          <button className="btn" onClick={() => navigate({ type: 'home' })}>← Back</button>
          <img src={detailImage || current.image} alt={current.name} onError={onImgError} />
          <div>
            <h2 className="title" style={{ textAlign: 'left' }}>{current.name}</h2>
            <p>{current.description}</p>
          </div>
          {current.gallery && current.gallery.length > 0 && (
            <div className="gallery">
              {current.gallery.map((src) => (
                <button key={src} className="thumb" onClick={() => setDetailImage(src)}>
                  <img src={src} alt={`${current.name} photo`} onError={onImgError} />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {showBackToTop && (
        <button
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑ Top
        </button>
      )}
    </div>
  )
}

export default App
