import React, { useEffect, useMemo, useState } from 'react';
import { BURGERS, formatPrice } from './data/burgers.js';
import { usePersistentState, DELIVERY_FEE, OFFERS } from './store.js';
import { MenuScreen } from './screens/MenuScreen.jsx';
import { OffersScreen } from './screens/OffersScreen.jsx';
import { OrdersScreen } from './screens/OrdersScreen.jsx';
import { ProfileScreen } from './screens/ProfileScreen.jsx';
import { Icon } from './components/Icon.jsx';

const TABS = [
  { key: 'menu', label: 'Menú', icon: 'menu' },
  { key: 'offers', label: 'Ofertas', icon: 'tag' },
  { key: 'orders', label: 'Órdenes', icon: 'bag' },
  { key: 'profile', label: 'Perfil', icon: 'user' }
];

const DEFAULT_PROFILE = { name: 'Invitado Rapid', address: 'Av. Principal 123', phone: '' };

export default function App() {
  const [tab, setTab] = useState('menu');
  const [cart, setCart] = usePersistentState('hr.cart', []);
  const [orders, setOrders] = usePersistentState('hr.orders', []);
  const [profile, setProfile] = usePersistentState('hr.profile', DEFAULT_PROFILE);
  const [toast, setToast] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  // Cada pestaña empieza arriba, sin heredar el scroll de la anterior.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const cartCount = cart.reduce((n, l) => n + l.qty, 0);
  const subtotal = cart.reduce((s, l) => s + l.unitPrice * l.qty, 0);

  const addBurger = (burger, qty = 1) => {
    setCart((prev) => {
      const key = `burger-${burger.id}`;
      const found = prev.find((l) => l.key === key);
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
      return [...prev, { key, name: burger.name, detail: burger.category, unitPrice: burger.price, qty, image: burger.image, burgerIds: [burger.id] }];
    });
    setToast(`${qty} × ${burger.name} agregada`);
  };

  const addOffer = (offer) => {
    const items = offer.items.map((id) => BURGERS.find((b) => b.id === id));
    const base = items.reduce((s, b) => s + b.price, 0);
    const unitPrice = Math.round(base * (1 - offer.discount) * 100) / 100;
    setCart((prev) => {
      const key = `offer-${offer.id}`;
      const found = prev.find((l) => l.key === key);
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { key, name: offer.title, detail: offer.subtitle, unitPrice, qty: 1, image: items[0].image, burgerIds: offer.items, isOffer: true }];
    });
    setToast(`Oferta "${offer.title}" agregada`);
  };

  const updateQty = (key, delta) => {
    setCart((prev) => prev.map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0));
  };

  const placeOrder = ({ mode, payment, address }) => {
    const delivery = mode === 'delivery' ? DELIVERY_FEE : 0;
    const order = {
      id: `HR-${String(Date.now()).slice(-5)}`,
      createdAt: Date.now(),
      lines: cart,
      subtotal,
      delivery,
      total: Math.round((subtotal + delivery) * 100) / 100,
      mode,
      payment,
      address: mode === 'delivery' ? address : 'Recojo en tienda'
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setToast(`Orden ${order.id} confirmada`);
    return order;
  };

  const resetData = () => {
    setCart([]);
    setOrders([]);
    setProfile(DEFAULT_PROFILE);
    setToast('Datos de la demo restablecidos');
  };

  const stats = useMemo(() => {
    const spent = orders.reduce((s, o) => s + o.total, 0);
    const counts = {};
    orders.forEach((o) => o.lines.forEach((l) => l.burgerIds.forEach((id) => { counts[id] = (counts[id] || 0) + l.qty; })));
    const favId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
    return {
      spent,
      points: Math.floor(spent * 10),
      orders: orders.length,
      favorite: favId ? BURGERS.find((b) => b.id === Number(favId)) : null
    };
  }, [orders]);

  return (
    <div className="shell">
      <main className="screen" key={tab}>
        {tab === 'menu' && <MenuScreen profile={profile} onAdd={addBurger} isOnline={isOnline} />}
        {tab === 'offers' && <OffersScreen offers={OFFERS} onAdd={addOffer} />}
        {tab === 'orders' && (
          <OrdersScreen
            cart={cart}
            orders={orders}
            subtotal={subtotal}
            profile={profile}
            onQty={updateQty}
            onPlace={placeOrder}
            onBrowse={() => setTab('menu')}
          />
        )}
        {tab === 'profile' && (
          <ProfileScreen profile={profile} onSave={setProfile} stats={stats} isOnline={isOnline} onReset={resetData} />
        )}
      </main>

      {cartCount > 0 && tab !== 'orders' && (
        <button className="cart-bar" onClick={() => setTab('orders')}>
          <span className="cart-bar-count">{cartCount}</span>
          <span>Ver carrito</span>
          <strong>{formatPrice(subtotal)}</strong>
        </button>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}

      <nav className="tabbar" aria-label="Navegación principal">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`tab ${tab === t.key ? 'active' : ''}`}
            onClick={() => setTab(t.key)}
            aria-current={tab === t.key ? 'page' : undefined}
          >
            <span className="tab-icon">
              <Icon name={t.icon} />
              {t.key === 'orders' && cartCount > 0 && <span className="tab-dot">{cartCount}</span>}
            </span>
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
