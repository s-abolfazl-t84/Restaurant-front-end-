import { useCallback, useEffect, useState } from 'react';
import {
  ActiveOrder,
  AppView,
  CartItem,
  DeliveryAddress,
  DeliverySlot,
  DishCategory,
  OrderMode,
  PaymentMethod,
} from './types/menu';
import {
  DELIVERY_FEE,
  DISHES,
  INITIAL_ADDRESSES,
  INITIAL_CART,
  UPSELL_ITEMS,
  toPersianDigits,
} from './data/menuData';
import { Header } from './components/Header';
import { MenuHomeView } from './views/MenuHomeView';
import { DishDetailView } from './views/DishDetailView';
import { CheckoutView } from './views/CheckoutView';
import { OrderTrackingView } from './views/OrderTrackingView';

const STORAGE_KEYS = {
  cart: 'tanoor_cart_v1',
  orderMode: 'tanoor_order_mode_v1',
  addresses: 'tanoor_addresses_v1',
  selectedAddressId: 'tanoor_selected_address_v1',
  orderNote: 'tanoor_order_note_v1',
  activeOrder: 'tanoor_active_order_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function formatClockOffset(baseDate: Date, addMinutes: number): string {
  const d = new Date(baseDate.getTime() + addMinutes * 60000);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return toPersianDigits(`${hh}:${mm}`);
}

function parseHashRoute(hasActiveOrder: boolean): { view: AppView; dishId?: string } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('dish/')) {
    const id = hash.slice(5);
    if (DISHES.some((d) => d.id === id)) {
      return { view: 'detail', dishId: id };
    }
  }
  if (hash === 'checkout') return { view: 'checkout' };
  if (hash === 'tracking' && hasActiveOrder) return { view: 'tracking' };
  return { view: 'menu' };
}

export default function App() {
  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(() =>
    readStorage(STORAGE_KEYS.activeOrder, null)
  );
  const initialRoute = parseHashRoute(Boolean(activeOrder));
  const [currentView, setCurrentView] = useState<AppView>(initialRoute.view);
  const [selectedDishId, setSelectedDishId] = useState<string>(initialRoute.dishId || 'koobideh');
  const [activeCategory, setActiveCategory] = useState<DishCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, INITIAL_CART));
  const [orderMode, setOrderMode] = useState<OrderMode>(() =>
    readStorage(STORAGE_KEYS.orderMode, 'delivery')
  );
  const [addresses, setAddresses] = useState<DeliveryAddress[]>(() =>
    readStorage(STORAGE_KEYS.addresses, INITIAL_ADDRESSES)
  );
  const [selectedAddressId, setSelectedAddressId] = useState<string>(() =>
    readStorage(STORAGE_KEYS.selectedAddressId, INITIAL_ADDRESSES[0].id)
  );
  const [orderNote, setOrderNote] = useState<string>(() => readStorage(STORAGE_KEYS.orderNote, ''));

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orderMode, JSON.stringify(orderMode));
    } catch {
      // Ignore
    }
  }, [orderMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
    } catch {
      // Ignore
    }
  }, [addresses]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.selectedAddressId, JSON.stringify(selectedAddressId));
    } catch {
      // Ignore
    }
  }, [selectedAddressId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orderNote, JSON.stringify(orderNote));
    } catch {
      // Ignore
    }
  }, [orderNote]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.activeOrder, JSON.stringify(activeOrder));
    } catch {
      // Ignore
    }
  }, [activeOrder]);

  useEffect(() => {
    const titles: Record<AppView, string> = {
      menu: 'آشپزخانه تنور — منو و سفارش آنلاین غذا',
      detail: 'جزئیات و شخصی‌سازی غذا — آشپزخانه تنور',
      checkout: 'تکمیل سفارش و پرداخت — آشپزخانه تنور',
      tracking: 'پیگیری زنده سفارش — آشپزخانه تنور',
    };
    document.title = titles[currentView];
  }, [currentView]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(Boolean(activeOrder));
      setCurrentView(parsed.view);
      if (parsed.dishId) {
        setSelectedDishId(parsed.dishId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [activeOrder]);

  const navigate = useCallback((view: AppView, dishIdOverride?: string) => {
    const targetDishId = dishIdOverride || selectedDishId;
    const nextHash =
      view === 'detail'
        ? `#/dish/${targetDishId}`
        : view === 'checkout'
        ? '#/checkout'
        : view === 'tracking'
        ? '#/tracking'
        : '#/menu';
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedDishId]);

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];
  const selectedDish = DISHES.find((d) => d.id === selectedDishId) || DISHES[0];

  const handleCategoryJump = (cat: DishCategory, anchorId?: string) => {
    setActiveCategory(cat);
    if (currentView !== 'menu') {
      navigate('menu');
    }
    if (anchorId) {
      window.setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  const handleSelectDish = (dishId: string) => {
    setSelectedDishId(dishId);
    navigate('detail', dishId);
  };

  const handleUpdateQty = (dishId: string, delta: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.dishId === dishId);
      if (existing) {
        const nextQty = existing.qty + delta;
        if (nextQty <= 0) {
          return prev.filter((i) => i.dishId !== dishId);
        }
        return prev.map((i) => (i.dishId === dishId ? { ...i, qty: nextQty } : i));
      }

      if (delta <= 0) return prev;

      const dish = DISHES.find((d) => d.id === dishId);
      if (dish) {
        const defaultSingle: Record<string, string> = {};
        const defaultMulti: Record<string, string[]> = {};
        dish.customizationGroups.forEach((g) => {
          if (g.type === 'single') {
            const def = g.options.find((o) => o.isDefault) || g.options[0];
            if (def) defaultSingle[g.id] = def.id;
          } else {
            defaultMulti[g.id] = g.options.filter((o) => o.isDefault).map((o) => o.id);
          }
        });
        return [
          ...prev,
          {
            dishId: dish.id,
            title: dish.shortTitle,
            note: dish.defaultNote,
            unitPrice: dish.price,
            qty: delta,
            selectedSingle: defaultSingle,
            selectedMulti: defaultMulti,
            customNote: dish.defaultNote,
          },
        ];
      }

      const upsell = UPSELL_ITEMS.find((u) => u.id === dishId);
      if (upsell) {
        return [
          ...prev,
          {
            dishId: upsell.id,
            title: upsell.title,
            note: upsell.note,
            unitPrice: upsell.price,
            qty: delta,
            selectedSingle: {},
            selectedMulti: {},
            customNote: upsell.note,
          },
        ];
      }

      return prev;
    });
  };

  const handleAddUpsell = (upsellId: string) => {
    handleUpdateQty(upsellId, 1);
  };

  const handleSaveDishToCart = (updatedItem: CartItem) => {
    setCart((prev) => {
      const exists = prev.some((i) => i.dishId === updatedItem.dishId);
      if (exists) {
        return prev.map((i) => (i.dishId === updatedItem.dishId ? updatedItem : i));
      }
      return [...prev, updatedItem];
    });
    navigate('menu');
  };

  const handleAddAddress = (addr: Omit<DeliveryAddress, 'id'>) => {
    const newId = `addr_${Date.now()}`;
    const created: DeliveryAddress = { id: newId, ...addr };
    setAddresses((prev) => [...prev, created]);
    setSelectedAddressId(newId);
  };

  const handlePlaceOrder = ({
    deliverySlot,
    paymentMethod,
    discount,
  }: {
    deliverySlot: DeliverySlot;
    paymentMethod: PaymentMethod;
    discount: number;
  }) => {
    const activeItems = cart.filter((i) => i.qty > 0);
    if (activeItems.length === 0) return;

    const subtotal = activeItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const deliveryFee = orderMode === 'delivery' ? DELIVERY_FEE : 0;
    const totalPaid = Math.max(0, subtotal + deliveryFee - discount);

    const now = new Date();

    const orderNum = activeOrder
      ? String(Math.floor(10000 + Math.random() * 89999))
      : '84291';
    const handoff = activeOrder
      ? String(Math.floor(1000 + Math.random() * 8999))
      : '4812';

    const newOrder: ActiveOrder = {
      orderNumber: orderNum,
      handoffCode: handoff,
      placedAt: formatClockOffset(now, 0),
      prepTime: formatClockOffset(now, 14),
      dispatchTime: formatClockOffset(now, 18),
      etaTime: formatClockOffset(now, 32),
      items: activeItems,
      subtotal,
      deliveryFee,
      discount,
      totalPaid,
      orderMode,
      address: selectedAddress,
      deliverySlot,
      paymentMethod,
      orderNote,
      currentStep: 2,
    };

    setActiveOrder(newOrder);
    setCart([]);
    setOrderNote('');
    navigate('tracking');
  };

  const handleAdvanceStep = useCallback((step: 1 | 2 | 3 | 4) => {
    setActiveOrder((prev) => (prev ? { ...prev, currentStep: step } : prev));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface-canvas text-on-surface font-body">
      <Header
        currentView={currentView}
        onNavigate={navigate}
        orderMode={orderMode}
        onOrderModeChange={setOrderMode}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCategoryJump={handleCategoryJump}
        selectedAddress={selectedAddress}
        trackingOrderNumber={activeOrder?.orderNumber}
      />

      {currentView === 'menu' && (
        <MenuHomeView
          dishes={DISHES}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onResetFilters={() => {
            setActiveCategory('all');
            setSearchQuery('');
          }}
          cart={cart}
          orderMode={orderMode}
          orderNote={orderNote}
          onOrderNoteChange={setOrderNote}
          onSelectDish={handleSelectDish}
          onUpdateQty={handleUpdateQty}
          onAddUpsell={handleAddUpsell}
          onCheckout={() => navigate('checkout')}
          activeOrder={activeOrder}
          onViewTracking={() => navigate('tracking')}
        />
      )}

      {currentView === 'detail' && (
        <DishDetailView
          key={selectedDish.id}
          dish={selectedDish}
          existingCartItem={cart.find((i) => i.dishId === selectedDish.id)}
          cart={cart}
          orderMode={orderMode}
          orderNote={orderNote}
          onOrderNoteChange={setOrderNote}
          onSaveDishToCart={handleSaveDishToCart}
          onSelectDish={handleSelectDish}
          onUpdateQty={handleUpdateQty}
          onAddUpsell={handleAddUpsell}
          onCheckout={() => navigate('checkout')}
        />
      )}

      {currentView === 'checkout' && (
        <CheckoutView
          cart={cart}
          orderMode={orderMode}
          onOrderModeChange={setOrderMode}
          addresses={addresses}
          selectedAddress={selectedAddress}
          onSelectAddress={setSelectedAddressId}
          onAddAddress={handleAddAddress}
          onPlaceOrder={handlePlaceOrder}
          onBackToMenu={() => navigate('menu')}
        />
      )}

      {currentView === 'tracking' && activeOrder && (
        <OrderTrackingView
          order={activeOrder}
          onAdvanceStep={handleAdvanceStep}
          onBackToMenu={() => navigate('menu')}
        />
      )}
    </div>
  );
}
