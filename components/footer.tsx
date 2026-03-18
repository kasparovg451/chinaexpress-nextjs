import { siteConfig } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">

          <div className="footer-brand">
            <a href="/" className="footer-logo">
              <span className="site-logo-china">China</span>
              <span className="site-logo-express">Express</span>
            </a>
            <p className="footer-desc">
              Доставка из Китая в Россию и Беларусь. Выкуп, документы,
              сопровождение — всё под ключ с одним менеджером.
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Контакты</p>
            <a href={siteConfig.phoneLink}>{siteConfig.phone}</a>
            <a href={siteConfig.emailLink}>{siteConfig.email}</a>
            <a href={siteConfig.telegram} target="_blank" rel="noreferrer">Telegram</a>
            <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Адреса</p>
            <span>{siteConfig.addressMinsk}</span>
            <span>{siteConfig.addressChina}</span>
            <span>{siteConfig.workingHours}</span>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ChinaExpress</span>
          <a href="/privacy" style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem' }}>Политика конфиденциальности</a>
          <span>Доставка из Китая под ключ</span>
        </div>
      </div>
    </footer>
  );
}
