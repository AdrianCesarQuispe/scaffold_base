import React from 'react';
import { BURGERS, formatPrice } from '../data/burgers.js';

export function OffersScreen({ offers, onAdd }) {
  return (
    <>
      <header className="screen-head">
        <p className="muted small">Exclusivas de la app</p>
        <h1>Ofertas</h1>
      </header>

      <ul className="offer-list">
        {offers.map((offer) => {
          const items = offer.items.map((id) => BURGERS.find((b) => b.id === id));
          const base = items.reduce((s, b) => s + b.price, 0);
          const final = Math.round(base * (1 - offer.discount) * 100) / 100;
          return (
            <li key={offer.id} className="offer-card">
              <div className="offer-media">
                <img src={items[0].image} alt="" loading="lazy" />
                <span className="offer-badge">{offer.badge}</span>
              </div>
              <div className="offer-body">
                <span className="muted small">{offer.note}</span>
                <strong>{offer.title}</strong>
                <span className="muted small">{offer.subtitle}</span>
                <div className="offer-foot">
                  <div>
                    <s className="muted small">{formatPrice(base)}</s>
                    <span className="price">{formatPrice(final)}</span>
                  </div>
                  <button className="btn primary sm" onClick={() => onAdd(offer)}>Agregar</button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
