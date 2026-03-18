import type { Metadata } from 'next';
import Link from 'next/link';
import { LeadForm } from '@/components/lead-form';
import { Section } from '@/components/section';
import { pricingFaq, pricingNotes, rateCards, siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Тарифы и расчет',
  description:
    'Форматы доставки из Китая, ориентиры по ставкам от и понятное объяснение, как считается цена поставки.',
};

export default function PricingPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Главная</Link> / Тарифы
          </div>
          <h1>Тарифы без перегруза: только форматы, ориентиры и логика расчета</h1>
          <p>
            На этой странице собрали нужный минимум: какие линии используем, что входит в базовый расчет и почему
            цена может оставаться ниже рынка без потери в сопровождении и документах.
          </p>
          <div className="service-meta">
            {pricingNotes.map((item) => (
              <div key={item.title} className="mini-stat">
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section
        eyebrow="Форматы"
        title="Основные сценарии доставки"
        description="Ориентиры по ставкам даны для быстрого понимания. Точную стоимость считаем после короткой заявки."
      >
        <div className="rate-grid">
          {rateCards.map((item) => (
            <div key={item.title} className="card mode-card">
              <div className="badge">{item.term}</div>
              <h3>{item.title}</h3>
              <p className="mode-rate">{item.rate}</p>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Вопросы"
        title="Что чаще всего спрашивают перед расчетом"
        description="Оставили только частые вопросы, которые реально влияют на ожидания по цене и срокам."
        muted
      >
        <div className="faq-grid">
          {pricingFaq.map((item) => (
            <div key={item.question} className="card faq-card">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Заявка"
        title="Если нужна точная цифра, лучше сразу прислать товар"
        description="Достаточно ссылки, фото спецификации или описания задачи. В ответ дадим маршрут, ставку и список документов."
      >
        <div className="final-grid">
          <div className="dark-card">
            <h3>{siteConfig.pricePromise}</h3>
            <p>
              Мы не растягиваем расчет на длинную переписку. Если вводные понятны, вы быстро получаете рабочий ориентир
              и понимаете, подходит ли поставка по бюджету.
            </p>
            <div className="hero-actions">
              <Link href="/#contacts" className="button button-primary">На форму на главной</Link>
              <a href={siteConfig.telegram} target="_blank" rel="noreferrer" className="button button-secondary button-on-dark">
                Написать менеджеру
              </a>
            </div>
          </div>
          <div className="card cta-form-card">
            <h3>Короткая заявка</h3>
            <LeadForm compact />
          </div>
        </div>
      </Section>
    </main>
  );
}
