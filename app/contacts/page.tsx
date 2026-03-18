import type { Metadata } from 'next';
import Link from 'next/link';
import { LeadForm } from '@/components/lead-form';
import { Section } from '@/components/section';
import { contactAdvantages, contactChannels, officeLocations } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Контакты',
  description:
    'Телефон, Telegram, WhatsApp и форма расчета. Доставка из Китая в Россию и Беларусь — напишите менеджеру.',
};

export default function ContactsPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Главная</Link> / Контакты
          </div>
          <h1>Контакты без лабиринта: один экран, один менеджер, одна форма</h1>
          <p>
            Если хотите быстро получить расчет, не нужно искать нужный отдел. Напишите в мессенджер или оставьте заявку
            в форме ниже, а мы предложим подходящий маршрут и пакет услуг.
          </p>
        </div>
      </section>

      <Section
        eyebrow="Каналы связи"
        title="Как с нами связаться"
        description="Оставили только рабочие способы связи и адреса, которые можно быстро использовать."
      >
        <div className="two-column-grid">
          <div className="channel-grid">
            {contactChannels.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="card channel-card"
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                <h3>{item.title}</h3>
                <p>{item.value}</p>
              </a>
            ))}
          </div>

          <div className="card contact-card">
            <h3>Зачем писать сразу нам</h3>
            <div className="list">
              {contactAdvantages.map((item) => (
                <div key={item} className="list-item">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Адреса"
        title="Россия, Беларусь и Китай"
        description="Работаем с клиентами из России и Беларуси. Офис в Могилёве, склады в Иу, Гуанчжоу и Шэньчжэне."
        muted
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
      </Section>

      <Section
        eyebrow="Форма"
        title="Получите расчет на этой странице"
        description="Если удобнее оставить текстом, просто опишите товар, ссылку, вес и город получения."
      >
        <div className="final-grid">
          <div className="card cta-form-card">
            <h3>Заявка на расчет</h3>
            <LeadForm />
          </div>
          <div className="dark-card">
            <h3>Что лучше прислать сразу</h3>
            <div className="list">
              <div className="list-item">Ссылку на товар или фото спецификации.</div>
              <div className="list-item">Вес, объем и город доставки, если они уже известны.</div>
              <div className="list-item">Нужно ли выкупать товар и оформлять документы под ключ.</div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
