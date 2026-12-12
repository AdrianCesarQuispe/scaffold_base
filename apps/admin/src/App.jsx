import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BURGERS, LEVELS, formatPrice } from './data/burgers.js';
import { buildDemoSales, SEGMENTS } from './data/demoSales.js';
import { BarChart } from './components/BarChart.jsx';

const LOW_STOCK = 20;
const fmtInt = (n) => Math.round(n).toLocaleString('es');

// Une los productos de la API con el catálogo local (nivel, imagen) por nombre.
function mergeCatalog(apiProducts) {
  if (!apiProducts) return BURGERS.map((b) => ({ ...b, stock: null }));
  const burgers = apiProducts
    .map((p) => {
      const local = BURGERS.find((b) => b.name.toLowerCase() === String(p.name).toLowerCase());
      if (!local) return null;
      return { ...local, price: Number(p.price), stock: Number(p.stock), dbId: p.id };
    })
    .filter(Boolean);
  return burgers.length ? burgers : BURGERS.map((b) => ({ ...b, stock: null }));
}

export default function App() {
  const sales = useMemo(() => buildDemoSales(30), []);
  const [health, setHealth] = useState(null);
  const [apiProducts, setApiProducts] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [latency, setLatency] = useState(null);
  const [checkedAt, setCheckedAt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [segment, setSegment] = useState('all');

  const refresh = useCallback(async () => {
    setLoading(true);
    const t0 = performance.now();
    try {
      const [h, p] = await Promise.all([
        fetch('/api/health').then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); }),
        fetch('/api/products').then((r) => (r.ok ? r.json() : null)).catch(() => null)
      ]);
      setLatency(Math.round(performance.now() - t0));
      setHealth(h);
      setApiProducts(p?.data ?? null);
      setApiError(null);
    } catch (err) {
      setHealth(null);
      setApiProducts(null);
      setLatency(null);
      setApiError(err.message || 'Sin respuesta');
    } finally {
      setCheckedAt(new Date());
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const t = setInterval(refresh, 30000);
    return () => clearInterval(t);
  }, [refresh]);

  const catalog = useMemo(() => mergeCatalog(apiProducts), [apiProducts]);
  const usingApi = Boolean(apiProducts) && catalog.some((b) => b.dbId !== undefined);

  const burgerRows = catalog
    .map((b) => ({ ...b, sold: sales.unitsByBurger[b.id] || 0 }))
    .sort((a, b) => b.sold - a.sold);

  const segmentStats = SEGMENTS.map((s) => {
    const list = sales.customers.filter((c) => c.segment.key === s.key);
    const spent = list.reduce((a, c) => a + c.spent, 0);
    return { ...s, count: list.length, spent, share: spent / sales.revenue };
  });

  const visibleCustomers = sales.customers.filter((c) => segment === 'all' || c.segment.key === segment);
  const db = health?.database;
  const dbState = apiError ? 'down' : db?.connected ? 'ok' : health ? 'warn' : 'idle';
  const dbLabel = {
    ok: 'MySQL conectado',
    warn: 'Modo In-Memory',
    down: 'API sin conexión',
    idle: 'Comprobando…'
  }[dbState];

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">HR</span>
          <div>
            <strong>Hamburger Rapid</strong>
            <small>Panel de administración</small>
          </div>
        </div>
        <nav className="side-nav">
          <a href="#resumen">Resumen</a>
          <a href="#hamburguesas">Hamburguesas</a>
          <a href="#clientes">Clientes</a>
          <a href="#base-de-datos">Base de datos</a>
        </nav>
        <div className="side-foot">
          <a href="/">Ver sitio web ↗</a>
          <a href="/app">Ver app móvil ↗</a>
        </div>
      </aside>

      <main className="content">
        <header className="topbar" id="resumen">
          <div>
            <p className="eyebrow">Últimos {sales.days} días</p>
            <h1>Resumen del negocio</h1>
          </div>
          <span className={`status status-${dbState}`}>
            <span className="status-icon" aria-hidden="true">{dbState === 'ok' ? '✓' : dbState === 'down' ? '✕' : '!'}</span>
            {dbLabel}
          </span>
        </header>

        <p className="demo-note">
          Las métricas de consumo usan datos de demostración generados localmente hasta conectar el registro real de órdenes.
        </p>

        <section className="kpis">
          <div className="kpi"><span>Ingresos</span><strong>{formatPrice(sales.revenue)}</strong></div>
          <div className="kpi"><span>Órdenes</span><strong>{fmtInt(sales.orders)}</strong></div>
          <div className="kpi"><span>Clientes activos</span><strong>{sales.customers.length}</strong></div>
          <div className="kpi"><span>Ticket promedio</span><strong>{formatPrice(sales.avgTicket)}</strong></div>
        </section>

        <section className="panel" id="hamburguesas">
          <div className="panel-head">
            <div>
              <h2>Hamburguesas disponibles</h2>
              <p className="muted">
                {catalog.length} productos · fuente: {usingApi ? `API (${db?.mode === 'mysql' ? 'MySQL' : 'in-memory'})` : 'catálogo local'}
              </p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Hamburguesa</th>
                  <th>Nivel</th>
                  <th>Categoría</th>
                  <th className="num">Precio</th>
                  <th className="num">Stock</th>
                  <th className="num">Vendidas</th>
                  <th className="num">Ingresos</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {burgerRows.map((b) => {
                  const low = b.stock !== null && b.stock < LOW_STOCK;
                  const out = b.stock === 0;
                  return (
                    <tr key={b.id}>
                      <td>
                        <div className="cell-product">
                          <img src={b.image} alt="" loading="lazy" />
                          <strong>{b.name}</strong>
                        </div>
                      </td>
                      <td><span className={`level-badge level-${LEVELS[b.level].tone}`}>{LEVELS[b.level].label}</span></td>
                      <td className="muted">{b.category}</td>
                      <td className="num">{formatPrice(b.price)}</td>
                      <td className="num">{b.stock === null ? '—' : b.stock}</td>
                      <td className="num">{fmtInt(b.sold)}</td>
                      <td className="num">{formatPrice(b.sold * b.price)}</td>
                      <td>
                        <span className={`status status-sm status-${out ? 'down' : low ? 'warn' : 'ok'}`}>
                          <span className="status-icon" aria-hidden="true">{out ? '✕' : low ? '!' : '✓'}</span>
                          {out ? 'Agotada' : low ? 'Stock bajo' : 'Disponible'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <div className="two-col">
          <section className="panel">
            <h2>Unidades vendidas por hamburguesa</h2>
            <p className="muted">Pasa el cursor sobre una barra para ver el detalle.</p>
            <BarChart
              ariaLabel="Unidades vendidas por hamburguesa"
              rows={burgerRows.map((b) => ({
                key: b.id,
                label: b.name,
                value: b.sold,
                valueLabel: fmtInt(b.sold),
                tooltip: [
                  ['Unidades', fmtInt(b.sold)],
                  ['Ingresos', formatPrice(b.sold * b.price)],
                  ['Participación', `${((b.sold * b.price / sales.revenue) * 100).toFixed(1)}%`]
                ]
              }))}
            />
          </section>

          <section className="panel">
            <h2>Clientes según consumo</h2>
            <p className="muted">Segmentación por gasto acumulado en el periodo.</p>
            <BarChart
              ariaLabel="Clientes por segmento de consumo"
              rows={segmentStats.map((s) => ({
                key: s.key,
                label: s.label,
                value: s.count,
                valueLabel: `${s.count} clientes`,
                tooltip: [
                  ['Regla', s.rule],
                  ['Clientes', s.count],
                  ['Consumo', formatPrice(s.spent)],
                  ['% de ingresos', `${(s.share * 100).toFixed(1)}%`]
                ]
              }))}
            />
            <ul className="segment-legend">
              {segmentStats.map((s) => (
                <li key={s.key}><strong>{s.label}</strong><span>{s.rule}</span><span>{(s.share * 100).toFixed(0)}% ingresos</span></li>
              ))}
            </ul>
          </section>
        </div>

        <section className="panel" id="clientes">
          <div className="panel-head">
            <div>
              <h2>Consumidores</h2>
              <p className="muted">{visibleCustomers.length} clientes ordenados por consumo</p>
            </div>
            <div className="filters" role="tablist" aria-label="Filtrar por segmento">
              <button className={segment === 'all' ? 'active' : ''} onClick={() => setSegment('all')}>Todos</button>
              {SEGMENTS.map((s) => (
                <button key={s.key} className={segment === s.key ? 'active' : ''} onClick={() => setSegment(s.key)}>{s.label}</button>
              ))}
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Segmento</th>
                  <th className="num">Órdenes</th>
                  <th className="num">Consumo</th>
                  <th>Favorita</th>
                  <th className="num">Última visita</th>
                </tr>
              </thead>
              <tbody>
                {visibleCustomers.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.name}</strong></td>
                    <td><span className={`segment segment-${c.segment.key}`}>{c.segment.label}</span></td>
                    <td className="num">{c.orders}</td>
                    <td className="num">{formatPrice(c.spent)}</td>
                    <td className="muted">{c.favorite}</td>
                    <td className="num muted">{c.lastVisit === 0 ? 'Hoy' : `Hace ${c.lastVisit} d`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel" id="base-de-datos">
          <div className="panel-head">
            <div>
              <h2>Estado de la base de datos</h2>
              <p className="muted">
                Última comprobación: {checkedAt ? checkedAt.toLocaleTimeString('es') : '—'} · se actualiza cada 30 s
              </p>
            </div>
            <button className="btn" onClick={refresh} disabled={loading}>{loading ? 'Comprobando…' : 'Comprobar ahora'}</button>
          </div>
          <div className="db-grid">
            <div className="db-item"><span>Estado</span><strong><span className={`status status-${dbState}`}><span className="status-icon" aria-hidden="true">{dbState === 'ok' ? '✓' : dbState === 'down' ? '✕' : '!'}</span>{dbLabel}</span></strong></div>
            <div className="db-item"><span>Motor</span><strong>{db ? (db.mode === 'mysql' ? 'MySQL' : 'Memoria (demo)') : '—'}</strong></div>
            <div className="db-item"><span>Host</span><strong>{db?.host || '—'}</strong></div>
            <div className="db-item"><span>Base de datos</span><strong>{db?.database || '—'}</strong></div>
            <div className="db-item"><span>Latencia API</span><strong>{latency !== null ? `${latency} ms` : '—'}</strong></div>
            <div className="db-item"><span>Registros (products)</span><strong>{apiProducts ? apiProducts.length : '—'}</strong></div>
            <div className="db-item"><span>Uptime servidor</span><strong>{health ? `${Math.floor(health.uptime / 60)} min` : '—'}</strong></div>
            <div className="db-item"><span>Versión API</span><strong>{health?.version || '—'}</strong></div>
          </div>
          {(apiError || db?.error) && (
            <p className={`db-error ${apiError ? "" : "db-info"}`}>
              <strong>Detalle:</strong> {apiError ? `No se pudo contactar /api/health (${apiError}). El panel muestra el catálogo local.` : db.error}
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
