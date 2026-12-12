import React, { useMemo, useState } from 'react';
import { BURGERS, formatPrice } from '../data/burgers.js';
import { Icon } from '../components/Icon.jsx';
import { LevelBadge } from '../components/LevelBadge.jsx';

const CATEGORIES = ['Todas', ...new Set(BURGERS.map((b) => b.category))];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Buenos días';
  if (h < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

export function MenuScreen({ profile, onAdd, isOnline }) {
  const [category, setCategory] = useState('Todas');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [qty, setQty] = useState(1);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BURGERS.filter((b) => (category === 'Todas' || b.category === category) && (!q || b.name.toLowerCase().includes(q)));
  }, [category, query]);

  const open = (b) => {
    setSelected(b);
    setQty(1);
  };

  return (
    <>
      <header className="screen-head">
        <div className="head-row">
          <div>
            <p className="muted small">{greeting()},</p>
            <h1>{profile.name.split(' ')[0]}</h1>
          </div>
          <span className={`status-pill ${isOnline ? 'ok' : 'off'}`}>{isOnline ? 'En línea' : 'Sin conexión'}</span>
        </div>
        <label className="search">
          <Icon name="search" size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Busca tu burger…" />
        </label>
      </header>

      <button className="feature" onClick={() => open(BURGERS[0])}>
        <img src={BURGERS[0].image} alt="" />
        <div className="feature-copy">
          <LevelBadge level={5} />
          <strong>{BURGERS[0].name}</strong>
          <span>{BURGERS[0].tagline} · {formatPrice(BURGERS[0].price)}</span>
        </div>
      </button>

      <div className="chips">
        {CATEGORIES.map((c) => (
          <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>

      <ul className="menu-list">
        {list.map((b) => (
          <li key={b.id} className="menu-item">
            <button className="menu-item-main" onClick={() => open(b)}>
              <img src={b.image} alt="" loading="lazy" />
              <div>
                <LevelBadge level={b.level} />
                <strong>{b.name}</strong>
                <span className="muted small">{b.kcal} kcal · {b.prepMin} min</span>
                <span className="price">{formatPrice(b.price)}</span>
              </div>
            </button>
            <button className="icon-btn primary" aria-label={`Agregar ${b.name}`} onClick={() => onAdd(b)}>
              <Icon name="plus" size={18} />
            </button>
          </li>
        ))}
        {list.length === 0 && <li className="empty">No encontramos burgers con ese nombre.</li>}
      </ul>

      {selected && (
        <div className="sheet-backdrop" onClick={() => setSelected(null)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={selected.name}>
            <button className="icon-btn sheet-close" aria-label="Cerrar" onClick={() => setSelected(null)}>
              <Icon name="close" size={18} />
            </button>
            <img src={selected.image} alt={selected.name} className="sheet-img" />
            <div className="sheet-body">
              <LevelBadge level={selected.level} />
              <h2>{selected.name}</h2>
              <p className="muted">{selected.description}</p>
              <div className="ingredients">
                {selected.ingredients.map((i) => <span key={i}>{i}</span>)}
              </div>
              <div className="sheet-actions">
                <div className="stepper">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Menos"><Icon name="minus" size={16} /></button>
                  <span>{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} aria-label="Más"><Icon name="plus" size={16} /></button>
                </div>
                <button
                  className="btn primary grow"
                  onClick={() => {
                    onAdd(selected, qty);
                    setSelected(null);
                  }}
                >
                  Agregar · {formatPrice(selected.price * qty)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
