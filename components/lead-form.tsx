export function LeadForm({ compact = false }: { compact?: boolean }) {
  return (
    <form className={compact ? 'lead-form lead-form-compact' : 'lead-form'}>
      <input type="text" placeholder="Имя или название компании" aria-label="Имя или название компании" />
      <input type="tel" placeholder="Телефон, Telegram или WhatsApp" aria-label="Телефон, Telegram или WhatsApp" />
      {!compact ? (
        <input
          type="text"
          placeholder="Что везете: запчасти, технику, товары для дома, электронику"
          aria-label="Категория груза"
        />
      ) : null}
      <textarea
        placeholder="Опишите задачу: ссылка на товар, вес, объем, город, нужен ли выкуп и полный пакет документов"
        aria-label="Описание задачи"
        rows={compact ? 4 : 6}
      />
      <button type="submit" className="button button-primary">Получить расчет</button>
      <p className="form-note">
        Сейчас это демо-форма без backend. На боевом запуске сюда можно подключить CRM, Telegram-бота или email менеджера.
      </p>
    </form>
  );
}
