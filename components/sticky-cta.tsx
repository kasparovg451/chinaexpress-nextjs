import Link from 'next/link';
import { siteConfig } from '@/lib/site';

export function StickyCta() {
  return (
    <div className="sticky-cta">
      <Link href="/#contacts" className="button button-primary">Рассчитать</Link>
      <a href={siteConfig.telegram} target="_blank" rel="noreferrer" className="button button-secondary">
        Написать
      </a>
    </div>
  );
}
