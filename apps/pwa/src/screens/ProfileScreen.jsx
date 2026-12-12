import React, { useEffect, useState } from 'react';
import { formatPrice } from '../data/burgers.js';

export function ProfileScreen({ profile, onSave, stats, isOnline, onReset }) {
  const [form, setForm] = useState(profile);
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const initials = profile.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  const tier = stats.points >= 1500 ? 'Oro' : stats.points >= 500 ? 'Plata' : 'Bronce';
  const dirty = JSON.stringify(form) !== JSON.stringify(profile);

  const install = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <>
      <header className="profile-head">
        <span className="avatar">{initials || 'HR'}</span>
        <div>
          <h1>{profile.name}</h1>
          <span className="muted small">Miembro Rapid · Nivel {tier}</span>
        </div>
      </header>

      <div className="stat-grid">
        <div className="stat"><span>{stats.points}</span><small>Puntos Rapid</small></div>
        <div className="stat"><span>{stats.orders}</span><small>Órdenes</small></div>
        <div className="stat"><span>{formatPrice(stats.spent)}</span><small>Consumo total</small></div>
      </div>

      {stats.favorite && (
        <div className="card fav">
          <img src={stats.favorite.image} alt="" />
          <div>
            <span className="muted small">Tu favorita</span>
            <strong>{stats.favorite.name}</strong>
          </div>
        </div>
      )}

      <section className="card">
        <h2 className="card-title">Mis datos</h2>
        <label className="field">
          <span>Nombre</span>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label className="field">
          <span>Dirección principal</span>
          <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </label>
        <label className="field">
          <span>Teléfono</span>
          <input value={form.phone} inputMode="tel" onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Opcional" />
        </label>
        <button className="btn primary block" disabled={!dirty || !form.name.trim()} onClick={() => onSave(form)}>
          Guardar cambios
        </button>
      </section>

      <section className="card list-card">
        <div className="row"><span>Conexión</span><span className={`status-pill ${isOnline ? 'ok' : 'off'}`}>{isOnline ? 'En línea' : 'Sin conexión'}</span></div>
        {installPrompt && <button className="row link" onClick={install}><span>Instalar app en el inicio</span><span>›</span></button>}
        <a className="row link" href="/"><span>Visitar la web</span><span>›</span></a>
        <button
          className="row link danger"
          onClick={() => {
            if (window.confirm('¿Borrar carrito, órdenes y perfil de esta demo?')) {
              onReset();
              setForm({ name: 'Invitado Rapid', address: 'Av. Principal 123', phone: '' });
            }
          }}
        >
          <span>Restablecer datos de la demo</span><span>›</span>
        </button>
      </section>
    </>
  );
}
