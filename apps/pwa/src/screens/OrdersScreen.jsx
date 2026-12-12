import React, { useEffect, useState } from 'react';
import { formatPrice } from '../data/burgers.js';
import { DELIVERY_FEE, orderStage } from '../store.js';
import { Icon } from '../components/Icon.jsx';

const PAYMENTS = ['Efectivo', 'Tarjeta (simulada)', 'Billetera digital'];

export function OrdersScreen({ cart, orders, subtotal, profile, onQty, onPlace, onBrowse }) {
  const [mode, setMode] = useState('delivery');
  const [payment, setPayment] = useState(PAYMENTS[0]);
  const [address, setAddress] = useState(profile.address);
  const [now, setNow] = useState(Date.now());

  // Refresca el estado simulado de las órdenes activas.
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 2000);
    return () => clearInterval(t);
  }, []);

  const delivery = mode === 'delivery' ? DELIVERY_FEE : 0;
  const canPlace = cart.length > 0 && (mode === 'pickup' || address.trim().length > 3);

  return (
    <>
      <header className="screen-head">
        <p className="muted small">Carrito e historial</p>
        <h1>Órdenes</h1>
      </header>

      <section className="card">
        <h2 className="card-title">Tu carrito</h2>
        {cart.length === 0 ? (
          <div className="empty">
            <p>Tu carrito está vacío.</p>
            <button className="btn ghost" onClick={onBrowse}>Explorar el menú</button>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map((l) => (
                <li key={l.key}>
                  <img src={l.image} alt="" />
                  <div className="grow">
                    <strong>{l.name}</strong>
                    <span className="muted small">{l.isOffer ? `Oferta · ${l.detail}` : l.detail}</span>
                    <span className="price small">{formatPrice(l.unitPrice * l.qty)}</span>
                  </div>
                  <div className="stepper sm">
                    <button onClick={() => onQty(l.key, -1)} aria-label="Quitar uno"><Icon name="minus" size={14} /></button>
                    <span>{l.qty}</span>
                    <button onClick={() => onQty(l.key, 1)} aria-label="Agregar uno"><Icon name="plus" size={14} /></button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="segmented" role="radiogroup" aria-label="Tipo de entrega">
              <button className={mode === 'delivery' ? 'active' : ''} onClick={() => setMode('delivery')}>Delivery</button>
              <button className={mode === 'pickup' ? 'active' : ''} onClick={() => setMode('pickup')}>Recojo en tienda</button>
            </div>

            {mode === 'delivery' && (
              <label className="field">
                <span>Dirección de entrega</span>
                <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Calle, número, referencia" />
              </label>
            )}

            <label className="field">
              <span>Método de pago (simulado)</span>
              <select value={payment} onChange={(e) => setPayment(e.target.value)}>
                {PAYMENTS.map((p) => <option key={p}>{p}</option>)}
              </select>
            </label>

            <dl className="totals">
              <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
              <div><dt>Envío</dt><dd>{delivery ? formatPrice(delivery) : 'Gratis'}</dd></div>
              <div className="total"><dt>Total</dt><dd>{formatPrice(subtotal + delivery)}</dd></div>
            </dl>

            <button className="btn primary block" disabled={!canPlace} onClick={() => onPlace({ mode, payment, address })}>
              Confirmar pedido
            </button>
            <p className="muted small center">Compra simulada: no se realiza ningún cobro.</p>
          </>
        )}
      </section>

      <section>
        <h2 className="section-title">Historial</h2>
        {orders.length === 0 && <p className="muted small">Aún no tienes órdenes.</p>}
        <ul className="order-list">
          {orders.map((o) => {
            const { index, stage, stages } = orderStage(o, now);
            const done = stage.key === 'delivered';
            return (
              <li key={o.id} className="card order">
                <div className="order-head">
                  <div>
                    <strong>{o.id}</strong>
                    <span className="muted small">
                      {new Date(o.createdAt).toLocaleString('es', { dateStyle: 'short', timeStyle: 'short' })} · {o.payment}
                    </span>
                  </div>
                  <span className={`status-pill ${done ? 'ok' : 'live'}`}>
                    <Icon name={done ? 'check' : 'clock'} size={14} /> {stage.label}
                  </span>
                </div>
                <ol className="progress" aria-label="Progreso de la orden">
                  {stages.map((s, i) => <li key={s.key} className={i <= index ? 'on' : ''} title={s.label} />)}
                </ol>
                <p className="small muted">
                  {o.lines.map((l) => `${l.qty}× ${l.name}`).join(' · ')}
                </p>
                <div className="order-foot">
                  <span className="small muted">{o.address}</span>
                  <strong>{formatPrice(o.total)}</strong>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
