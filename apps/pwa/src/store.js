import { useEffect, useState } from 'react';

// Pequeño hook de estado persistido en localStorage.
export function usePersistentState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* almacenamiento lleno o bloqueado: se ignora en la simulación */
    }
  }, [key, value]);

  return [value, setValue];
}

export const DELIVERY_FEE = 2.5;

// Etapas simuladas de una orden (segundos desde su creación).
export const ORDER_STAGES = [
  { key: 'received', label: 'Recibida', until: 20 },
  { key: 'preparing', label: 'En preparación', until: 50 },
  { key: 'onroute', label: 'En camino', until: 90 },
  { key: 'delivered', label: 'Entregada', until: Infinity }
];

export function orderStage(order, now = Date.now()) {
  const elapsed = (now - order.createdAt) / 1000;
  const stages = order.mode === 'pickup'
    ? ORDER_STAGES.map((s) => (s.key === 'onroute' ? { ...s, label: 'Lista para recoger' } : s.key === 'delivered' ? { ...s, label: 'Recogida' } : s))
    : ORDER_STAGES;
  const index = stages.findIndex((s) => elapsed < s.until);
  return { index, stage: stages[index], stages };
}

export const OFFERS = [
  {
    id: 'combo-real',
    title: 'Combo Real',
    subtitle: 'Burger Real Clásica + Burger Real Doble',
    items: [2, 3],
    discount: 0.15,
    badge: '-15%',
    note: 'Ideal para compartir'
  },
  {
    id: 'rey-signature',
    title: 'Martes de Rey',
    subtitle: 'Rey de las Burgers con descuento Signature',
    items: [1],
    discount: 0.2,
    badge: '-20%',
    note: 'Solo en la app'
  },
  {
    id: 'clasicas-2x1',
    title: '2×1 Clásicas',
    subtitle: 'Dos Clásica de la Casa, pagas una',
    items: [5, 5],
    discount: 0.5,
    badge: '2×1',
    note: 'Todos los días hasta las 17:00'
  },
  {
    id: 'duo-crispy',
    title: 'Dúo Crispy',
    subtitle: 'Dos Crispy Chicken para el antojo',
    items: [8, 8],
    discount: 0.25,
    badge: '-25%',
    note: 'Nuevo'
  }
];
