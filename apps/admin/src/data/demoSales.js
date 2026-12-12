// Datos de consumo de DEMOSTRACIÓN (generados de forma determinista).
// Sustituir por un endpoint real (p. ej. /api/orders) cuando exista la tabla de órdenes.
import { BURGERS } from './burgers.js';

function mulberry32(seed) {
  return function rand() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FIRST = ['Lucía', 'Mateo', 'Valentina', 'Santiago', 'Camila', 'Diego', 'Sofía', 'Andrés', 'Isabella', 'Gabriel', 'Mariana', 'Joaquín', 'Daniela', 'Tomás', 'Renata', 'Emilio', 'Paula', 'Nicolás', 'Ximena', 'Bruno', 'Antonella', 'Rodrigo', 'Fernanda', 'Martín', 'Carla', 'Sebastián', 'Elena', 'Iván'];
const LAST = ['Rojas', 'Flores', 'Torres', 'Vargas', 'Castillo', 'Mendoza', 'Ramos', 'Chávez', 'Herrera', 'Silva', 'Morales', 'Gutiérrez', 'Díaz', 'Paredes'];

// Popularidad relativa por hamburguesa (id -> peso)
const POPULARITY = { 1: 9, 2: 14, 3: 11, 4: 8, 5: 12, 6: 10, 7: 6, 8: 7, 9: 4, 10: 3 };

export const SEGMENTS = [
  { key: 'vip', label: 'VIP', rule: 'Consumo ≥ $400', min: 400 },
  { key: 'frequent', label: 'Frecuente', rule: '$150 – $399', min: 150 },
  { key: 'occasional', label: 'Ocasional', rule: '$50 – $149', min: 50 },
  { key: 'new', label: 'Nuevo', rule: 'Menos de $50', min: 0 }
];

export const segmentOf = (spent) => SEGMENTS.find((s) => spent >= s.min);

export function buildDemoSales(days = 30) {
  const rand = mulberry32(20261211);
  const pickWeighted = () => {
    const total = Object.values(POPULARITY).reduce((a, b) => a + b, 0);
    let r = rand() * total;
    for (const [id, w] of Object.entries(POPULARITY)) {
      r -= w;
      if (r <= 0) return Number(id);
    }
    return 2;
  };

  const customers = FIRST.map((first, i) => ({
    id: i + 1,
    name: `${first} ${LAST[Math.floor(rand() * LAST.length)]}`,
    // Frecuencia de visita: algunos clientes piden mucho más que otros
    appetite: Math.pow(rand(), 2.2) * 26 + 1
  }));

  const orders = [];
  customers.forEach((c) => {
    const count = Math.max(1, Math.round(c.appetite));
    for (let k = 0; k < count; k++) {
      const lines = {};
      const items = 1 + Math.floor(rand() * 3);
      for (let j = 0; j < items; j++) {
        const id = pickWeighted();
        lines[id] = (lines[id] || 0) + 1;
      }
      const total = Object.entries(lines).reduce((s, [id, q]) => s + BURGERS.find((b) => b.id === Number(id)).price * q, 0);
      orders.push({ customerId: c.id, daysAgo: Math.floor(rand() * days), lines, total });
    }
  });

  const unitsByBurger = Object.fromEntries(BURGERS.map((b) => [b.id, 0]));
  orders.forEach((o) => Object.entries(o.lines).forEach(([id, q]) => { unitsByBurger[id] += q; }));

  const customerStats = customers.map((c) => {
    const own = orders.filter((o) => o.customerId === c.id);
    const spent = own.reduce((s, o) => s + o.total, 0);
    const units = {};
    own.forEach((o) => Object.entries(o.lines).forEach(([id, q]) => { units[id] = (units[id] || 0) + q; }));
    const favId = Number(Object.entries(units).sort((a, b) => b[1] - a[1])[0][0]);
    return {
      id: c.id,
      name: c.name,
      orders: own.length,
      spent,
      lastVisit: Math.min(...own.map((o) => o.daysAgo)),
      favorite: BURGERS.find((b) => b.id === favId).name,
      segment: segmentOf(spent)
    };
  }).sort((a, b) => b.spent - a.spent);

  const revenue = orders.reduce((s, o) => s + o.total, 0);

  return {
    days,
    orders: orders.length,
    revenue,
    avgTicket: revenue / orders.length,
    customers: customerStats,
    unitsByBurger
  };
}
