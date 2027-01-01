import { Moon, Sun } from 'lucide-react'
import { useProfile } from '../context/ProfileContext'
import { navItems } from '../data/content'
import { useTheme } from '../hooks/useTheme'
import './SiteHeader.css'

type SiteHeaderProps = {
  activeId: string
}

export function SiteHeader({ activeId }: SiteHeaderProps) {
  const { theme, toggle } = useTheme()
  const { profile } = useProfile()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href="#home">
          {profile?.name}
        </a>

        <nav className="site-header__nav" aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="site-header__link"
                  aria-current={activeId === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="site-header__icon-btn"
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
          </button>
          {profile && (
            <a className="site-header__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          )}
        </div>
      </div>
    </header>
  )
}
