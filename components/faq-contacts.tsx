'use client';
import { useState } from 'react';
import { siteConfig } from '@/lib/site';

const FAQ_ITEMS = [
  {
    q: 'Как рассчитать стоимость доставки?',
    a: 'Стоимость зависит от веса, объёма и способа доставки. Воспользуйтесь калькулятором на сайте или напишите менеджеру — рассчитаем под ваш товар за несколько минут.',
  },
  {
    q: 'Какие товары вы доставляете?',
    a: 'Доставляем электронику, одежду, обувь, текстиль, мебель, запчасти, косметику, игрушки и большинство других категорий. Если у вас нестандартный груз — уточним условия индивидуально.',
  },
  {
    q: 'Сколько времени занимает доставка?',
    a: 'Авиа — 7–10 дней, поезд — 15–20 дней, грузовик — 12–18 дней, море — 25–35 дней. Сроки отсчитываются с момента отгрузки со склада в Китае.',
  },
  {
    q: 'Вы помогаете с выкупом товара?',
    a: 'Да. Оплачиваем товар у поставщика, проверяем качество, комплектность и документы перед отправкой. Работаем с любыми китайскими платформами и складами.',
  },
  {
    q: 'Как отслеживать груз?',
    a: 'После отправки менеджер предоставляет трек-номер и держит вас в курсе на каждом ключевом этапе — от склада в Китае до выдачи в России или Беларуси.',
  },
  {
    q: 'Нужен ли договор для работы?',
    a: 'Работаем как по договору, так и без него — в зависимости от ваших требований. Для юрлиц оформляем полный пакет документов.',
  },
];

export function FaqContacts() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="faq-section">
      <div className="container">

        <div className="faq-grid">
          {/* FAQ */}
          <div className="faq-col">
            <p className="faq-eyebrow">Частые вопросы</p>
            <h2 className="faq-heading">Всё, что нужно знать</h2>
            <div className="faq-list">
              {FAQ_ITEMS.map((item, i) => (
                <div
                  key={i}
                  className={`faq-item${open === i ? ' faq-item--open' : ''}`}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <div className="faq-question">
                    <span>{item.q}</span>
                    <span className="faq-icon">{open === i ? '−' : '+'}</span>
                  </div>
                  {open === i && <p className="faq-answer">{item.a}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Contacts */}
          <div className="faq-contacts">
            <p className="faq-eyebrow">Контакты</p>
            <h2 className="faq-heading">Свяжитесь с нами</h2>
            <p className="faq-contacts-sub">
              Менеджер отвечает 7 дней в неделю — напишите удобным способом.
            </p>

            <div className="contacts-list">
              <a href={siteConfig.phoneLink} className="contact-row">
                <div className="contact-icon">P</div>
                <div>
                  <p className="contact-label">Телефон</p>
                  <p className="contact-value">{siteConfig.phone}</p>
                </div>
              </a>
              <a href={siteConfig.telegram} target="_blank" rel="noreferrer" className="contact-row">
                <div className="contact-icon">T</div>
                <div>
                  <p className="contact-label">Telegram</p>
                  <p className="contact-value">{siteConfig.telegramHandle}</p>
                </div>
              </a>
              <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer" className="contact-row">
                <div className="contact-icon">W</div>
                <div>
                  <p className="contact-label">WhatsApp</p>
                  <p className="contact-value">{siteConfig.phone}</p>
                </div>
              </a>
              <a href={siteConfig.emailLink} className="contact-row">
                <div className="contact-icon">E</div>
                <div>
                  <p className="contact-label">Email</p>
                  <p className="contact-value">{siteConfig.email}</p>
                </div>
              </a>
            </div>

            <div className="contacts-method">
              <p className="contact-label">Как заказать</p>
              <p className="contact-value-small">
                Пришлите ссылку на товар из AliExpress, 1688, Taobao или другого китайского сайта — мы найдём, рассчитаем стоимость доставки и оформим заказ.
              </p>
            </div>

            <div className="contacts-address">
              <p className="contact-label">Адрес</p>
              <p className="contact-value">{siteConfig.addressMinsk}</p>
              <p className="contact-label" style={{ marginTop: 8 }}>Режим работы</p>
              <p className="contact-value">{siteConfig.workingHours}</p>
            </div>

            <a href={siteConfig.telegram} target="_blank" rel="noreferrer" className="faq-cta">
              Написать менеджеру
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
