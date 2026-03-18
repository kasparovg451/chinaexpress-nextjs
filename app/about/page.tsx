import type { Metadata } from 'next';
import Link from 'next/link';
import { Section } from '@/components/section';
import { aboutFacts, aboutPrinciples, officeLocations, siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'О компании',
  description:
    'ChinaExpress помогает с выкупом, документами и доставкой из Китая, сохраняя понятный процесс и ставку ниже рынка.',
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Главная</Link> / О нас
          </div>
          <h1>Небольшая команда, которая делает поставки спокойнее и дешевле</h1>
          <p>
            Нам не нужен сложный корпоративный фасад, чтобы хорошо делать работу. Мы выстраиваем сервис вокруг одной
            идеи: клиенту нужен не просто транспорт, а предсказуемая поставка с выкупом, документами и понятной ценой.
          </p>
        </div>
      </section>

      <Section
        eyebrow="Подход"
        title="Что для нас значит хороший сервис"
        description="На этой странице только факты и рабочие принципы, без длинной самопрезентации."
      >
        <div className="three-grid">
          {aboutFacts.map((item) => (
            <div key={item.title} className="card accent-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Принципы"
        title="Как мы строим работу с клиентом"
        description="Эти правила и формируют тот самый лаконичный сервис, который вы хотели видеть и на сайте."
        muted
      >
        <div className="dark-card">
          <div className="list">
            {aboutPrinciples.map((item) => (
              <div key={item} className="list-item">{item}</div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Адреса"
        title="Где мы работаем"
        description="Офис в Могилёве (Беларусь) — работаем с клиентами из России и Беларуси. Доставляем по всей РФ и РБ."
      >
        <div className="two-column-grid">
          {officeLocations.map((item) => (
            <div key={item.title} className="card office-card">
              <h3>{item.title}</h3>
              <p>{item.line1}</p>
              <p>{item.line2}</p>
            </div>
          ))}
        </div>

        <div className="cta-strip">
          <div>
            <strong>{siteConfig.tagline}</strong>
            <span>Если хотите, основной сценарий все равно остается на главной странице через короткую форму расчета.</span>
          </div>
          <Link href="/#contacts" className="button button-primary">Перейти к заявке</Link>
        </div>
      </Section>
    </main>
  );
}
