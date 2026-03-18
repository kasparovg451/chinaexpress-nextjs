import { siteConfig } from '@/lib/site';

export function SiteHeader() {
  return (
    <header className="site-header">
      <a href="/" className="site-logo">
        <span className="site-logo-china">China</span>
        <span className="site-logo-express">Express</span>
      </a>

      <nav className="site-nav">
        <a href={siteConfig.telegram} target="_blank" rel="noreferrer">Telegram</a>
        <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href={siteConfig.phoneLink} className="site-nav-phone">{siteConfig.phone}</a>
      </nav>

      <a href={siteConfig.telegram} target="_blank" rel="noreferrer" className="site-header-cta">
        Написать
      </a>
    </header>
  );
}
