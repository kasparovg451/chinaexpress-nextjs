'use client';
import { useState } from 'react';

const CARGO_TYPES = [
  'Электроника',
  'Одежда и обувь',
  'Текстиль',
  'Мебель',
  'Посуда',
  'Игрушки',
  'Косметика',
  'Запчасти',
];

const DELIVERY_METHODS = [
  { name: 'Авиа',     abbr: 'АВ', pricePerKg: 8.5, days: '7–10'  },
  { name: 'Море',     abbr: 'МО', pricePerKg: 2.1, days: '25–35' },
  { name: 'Поезд',    abbr: 'ЖД', pricePerKg: 3.2, days: '15–20' },
  { name: 'Грузовик', abbr: 'АВТ',pricePerKg: 2.8, days: '12–18' },
];

export function Calculator() {
  const [weight, setWeight]       = useState('');
  const [cargoType, setCargoType] = useState('Электроника');
  const [city, setCity]           = useState('');
  const [method, setMethod]       = useState(0);

  const weightNum = parseFloat(weight) || 0;
  const total = (weightNum * DELIVERY_METHODS[method].pricePerKg).toFixed(2);

  return (
    <section className="calculator-section">
      <div className="container">
        <div className="calc-header">
          <p className="calc-eyebrow">Калькулятор</p>
          <h2>Цена за 10 секунд</h2>
        </div>

        <div className="calculator-grid">
          {/* Параметры */}
          <div className="calc-col">
            <div className="calc-field">
              <label>Вес (кг)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="50"
                min="0"
                step="0.1"
              />
            </div>

            <div className="calc-field">
              <label>Тип</label>
              <select value={cargoType} onChange={(e) => setCargoType(e.target.value)}>
                {CARGO_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="calc-field">
              <label>Город</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Москва"
              />
            </div>
          </div>

          {/* Доставка */}
          <div className="calc-col">
            <div className="calc-methods-grid">
              {DELIVERY_METHODS.map((m, i) => (
                <button
                  key={i}
                  className={`calc-method-card${method === i ? ' active' : ''}`}
                  onClick={() => setMethod(i)}
                >
                  <strong>{m.name}</strong>
                  <span>${m.pricePerKg}/кг</span>
                  <span className="method-days">{m.days}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Результат */}
          <div className="calc-col">
            <div className="result-box">
              <div className="result-amount">${total}</div>
              <div className="result-detail">
                {weightNum > 0 && (
                  <>
                    <div>{cargoType} • {weight} кг</div>
                    <div>{DELIVERY_METHODS[method].name} → {city || 'Россия'}</div>
                  </>
                )}
              </div>
              <button className="result-button">Оставить заявку</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
