import { SiteHeader } from './components/SiteHeader'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { SiteFooter } from './components/SiteFooter'
import { navItems } from './data/content'
import { useActiveSection } from './hooks/useActiveSection'
import { ProfileProvider, useProfile } from './context/ProfileContext'

export default function App() {
  return (
    <ProfileProvider>
      <PortfolioPage />
    </ProfileProvider>
  )
}

function PortfolioPage() {
  const activeId = useActiveSection(navItems.map((item) => item.id))
  const { loading, error } = useProfile()

  return (
    <>
      {loading || error ? (
        <main className="doc" aria-live="polite">
          {loading ? (
            <p>Loading portfolio…</p>
          ) : (
            <p role="alert">Could not load portfolio data: {error}</p>
          )}
        </main>
      ) : (
        <>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader activeId={activeId} />
          <main id="main" className="doc">
            <Hero />
            <hr className="rule" />
            <Work />
            <hr className="rule" />
            <About />
            <hr className="rule" />
            <Contact />
          </main>
          <SiteFooter />
        </>
      )}
    </>
  )
}