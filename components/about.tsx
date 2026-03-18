export function About() {
  return (
    <section className="about-section">
      <div className="container">

        <div className="about-grid">
          <div className="about-copy">
            <p className="about-eyebrow">О компании</p>
            <h2>Доставляем из Китая<br />в Россию и Беларусь</h2>
            <p className="about-text">
              Работаем напрямую с производителями и складами в Иу, Гуанчжоу и Шэньчжэне.
              Берём на себя весь путь: от выкупа товара до передачи его вам в Москве, регионах России или Беларуси.
            </p>
            <p className="about-text">
              Один менеджер ведёт вашу поставку от начала до конца — никаких потерянных
              сообщений и переключений между отделами.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-number">8+</span>
              <span className="stat-label">лет на рынке доставки из Китая</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">20</span>
              <span className="stat-label">постоянных клиентов, которые возвращаются</span>
            </div>
            <div className="stat-card stat-card--accent">
              <span className="stat-number">−25%</span>
              <span className="stat-label">ниже рыночной цены на доставку</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
