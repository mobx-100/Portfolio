import { useProfile } from '../context/ProfileContext'
import { profileMeta } from '../data/content'
import './SiteFooter.css'

export function SiteFooter() {
  const { profile } = useProfile()

  return (
    <footer className="site-footer">
      <div className="doc">
        <p className="site-footer__inner">
          {profileMeta.domain} · © {new Date().getFullYear()} {profile?.name}
        </p>
      </div>
    </footer>
  )
}
