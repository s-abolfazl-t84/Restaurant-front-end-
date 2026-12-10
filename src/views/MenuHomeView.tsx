import React from 'react';
import { ActiveOrder, CartItem, Dish, DishCategory, OrderMode } from '../types/menu';
import { CATEGORIES, HERO_IMAGE, formatToman, toPersianDigits } from '../data/menuData';
import { DishImage } from '../components/DishImage';
import { OrderBag } from '../components/OrderBag';

interface MenuHomeViewProps {
  dishes: Dish[];
  activeCategory: DishCategory;
  onCategoryChange: (cat: DishCategory) => void;
  searchQuery: string;
  onResetFilters: () => void;
  cart: CartItem[];
  orderMode: OrderMode;
  orderNote: string;
  onOrderNoteChange: (note: string) => void;
  onSelectDish: (dishId: string) => void;
  onUpdateQty: (dishId: string, delta: number) => void;
  onAddUpsell: (upsellId: string) => void;
  onCheckout: () => void;
  activeOrder: ActiveOrder | null;
  onViewTracking: () => void;
}

export const MenuHomeView: React.FC<MenuHomeViewProps> = ({
  dishes,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onResetFilters,
  cart,
  orderMode,
  orderNote,
  onOrderNoteChange,
  onSelectDish,
  onUpdateQty,
  onAddUpsell,
  onCheckout,
  activeOrder,
  onViewTracking,
}) => {
  const filteredDishes = dishes.filter((dish) => {
    const matchCategory = activeCategory === 'all' || dish.category === activeCategory;
    const q = searchQuery.trim();
    const matchQuery =
      !q ||
      dish.title.includes(q) ||
      dish.shortDescription.includes(q) ||
      dish.categoryLabel.includes(q);
    return matchCategory && matchQuery;
  });

  const activeItems = cart.filter((item) => item.qty > 0);
  const totalQty = activeItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = activeItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const deliveryCost = subtotal > 0 && orderMode === 'delivery' ? 45000 : 0;
  const totalPayable = subtotal + deliveryCost;

  const getDishQty = (dishId: string) => {
    return cart.find((item) => item.dishId === dishId)?.qty || 0;
  };

  const getBadgeClasses = (variant: 'warning' | 'error' | 'success') => {
    if (variant === 'error') return 'bg-error-soft text-on-error-soft';
    if (variant === 'success') return 'bg-success-soft text-on-success-soft';
    return 'bg-warning-soft text-on-warning-soft';
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl pb-28 lg:pb-gutter-xl flex-1 flex flex-col lg:flex-row items-start gap-gutter-xl">
      {/* Main Menu Content */}
      <main className="flex-1 min-w-0 w-full flex flex-col gap-gutter-lg md:gap-gutter-xl">
        {/* Active Order Quick Return Strip (if an order was placed) */}
        {activeOrder && (
          <div className="bg-surface border border-primary/30 rounded-md px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-8 h-8 rounded-sm bg-success-soft text-success flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  two_wheeler
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-title text-label-lg text-on-surface tabular-nums">
                  سفارش فعال #{toPersianDigits(activeOrder.orderNumber)} در جریان است
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  کد تحویل پیک: {toPersianDigits(activeOrder.handoffCode)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onViewTracking}
              className="px-gutter-md py-1.5 rounded-sm bg-primary text-on-primary font-label text-label-sm hover:bg-primary-hover transition-colors whitespace-nowrap"
            >
              پیگیری زنده سفارش
            </button>
          </div>
        )}

        {/* Split Hero Banner */}
        <section
          id="hero-special"
          className="bg-surface border border-outline-variant rounded-md overflow-hidden grid grid-cols-1 md:grid-cols-12"
        >
          <div className="order-2 md:order-1 md:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md md:gap-gutter-lg bg-surface md:bg-surface-subtle">
            <div className="flex flex-col items-start gap-gutter-sm md:gap-gutter-md">
              <span className="hidden md:inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  local_fire_department
                </span>
                منوی ویژه امروز
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                طعم اصیل و تازه، آماده ارسال در کمتر از ۴۰ دقیقه
              </h1>
              <p className="font-body text-body-sm md:text-body-lg text-on-surface-muted text-pretty max-w-prose">
                تهیه‌شده با گوشت تازه کشتار روز، برنج هاشمی گیلان و زعفران قائنات؛ پخته‌شده در لحظه سفارش با بسته‌بندی سه‌لایه حفظ دما تا درب منزل شما.
              </p>
            </div>
            <div className="hidden md:flex flex-wrap items-center gap-gutter-md">
              <a
                href="#menu-grid"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
              >
                <span>مشاهده منوی کامل</span>
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  arrow_downward
                </span>
              </a>
              <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-sm bg-surface border border-outline-variant">
                <span
                  className="material-symbols-outlined text-warning text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  star
                </span>
                <span className="font-label text-label-md text-on-surface tabular-nums">
                  ۴.۹ امتیاز از ۱,۲۴۰ سفارش
                </span>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 md:col-span-5 relative h-40 md:h-auto md:min-h-full bg-surface-canvas border-b md:border-b-0 md:border-r border-outline-variant">
            <DishImage
              src={HERO_IMAGE}
              alt="سینی کباب کوبیده زعفرانی با برنج ایرانی، سبزی خوردن و زیتون پرورده"
              className="w-full h-full object-cover"
            />
            <span className="md:hidden absolute top-2.5 right-2.5 px-gutter-md py-1 rounded-full bg-surface border border-outline-variant text-on-primary-soft font-label text-label-sm">
              منوی ویژه امروز
            </span>
          </div>
        </section>

        {/* Interactive Category Tabs Strip */}
        <section aria-label="فیلتر دسته‌بندی غذاها" className="flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="w-full">
            <div
              role="tablist"
              aria-label="دسته‌بندی منوی آشپزخانه تنور"
              className="flex items-center md:flex-wrap gap-gutter-sm overflow-x-auto no-scrollbar py-0.5"
            >
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onCategoryChange(cat.id)}
                    className={`px-gutter-lg py-1.5 md:py-gutter-sm rounded-full font-label text-label-md md:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-on-surface text-surface'
                        : 'bg-surface border border-outline-variant text-on-surface-muted hover:border-outline hover:text-on-surface'
                    }`}
                  >
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section Header */}
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg md:text-headline-md text-on-surface">منوی منتخب امروز</h2>
            <span className="font-label text-label-sm text-on-surface-subtle tabular-nums">
              {toPersianDigits(filteredDishes.length)} آیتم موجود
            </span>
          </div>

          {/* 2-Column Dish Cards Grid */}
          {filteredDishes.length === 0 ? (
            <div className="bg-surface border border-outline-variant rounded-md p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md">
              <span className="material-symbols-outlined text-3xl text-on-surface-subtle" aria-hidden="true">
                search_off
              </span>
              <div className="flex flex-col gap-1">
                <p className="font-title text-title-md text-on-surface">غذایی با این مشخصات پیدا نشد</p>
                <p className="font-body text-body-sm text-on-surface-muted">
                  عبارت جستجو را تغییر دهید یا فیلتر دسته‌بندی را بازنشانی کنید.
                </p>
              </div>
              <button
                type="button"
                onClick={onResetFilters}
                className="px-gutter-lg py-gutter-sm rounded-sm bg-primary-soft text-on-primary-soft border border-primary/20 font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors"
              >
                نمایش همه غذاها
              </button>
            </div>
          ) : (
            <div id="menu-grid" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
              {filteredDishes.map((dish) => {
                const qty = getDishQty(dish.id);
                return (
                  <article
                    key={dish.id}
                    className="bg-surface border border-outline-variant rounded-md p-gutter-md flex gap-gutter-md hover:border-outline transition-colors duration-150"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectDish(dish.id)}
                      className="relative w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-sm overflow-hidden bg-surface-subtle border border-outline-variant block text-right"
                    >
                      <DishImage src={dish.image} alt={dish.title} className="w-full h-full object-cover" />
                      {dish.badge && (
                        <span
                          className={`absolute top-1 right-1 md:top-1.5 md:right-1.5 px-1.5 md:px-2 py-0.5 rounded-xs font-label text-label-sm ${getBadgeClasses(
                            dish.badge.variant
                          )}`}
                        >
                          {dish.badge.text}
                        </span>
                      )}
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5 md:gap-gutter-sm">
                      <div className="flex flex-col gap-1">
                        <button
                          type="button"
                          onClick={() => onSelectDish(dish.id)}
                          className="font-title text-label-lg md:text-title-md text-on-surface hover:text-primary transition-colors duration-150 text-right truncate md:whitespace-normal"
                        >
                          {dish.title}
                        </button>
                        <p className="font-body text-body-sm text-on-surface-muted truncate md:whitespace-normal md:line-clamp-2">
                          {dish.shortDescription}
                        </p>
                        <div className="hidden md:flex items-center gap-1.5 font-label text-label-sm text-on-surface-subtle tabular-nums mt-0.5">
                          <span className="text-warning" aria-hidden="true">
                            ★
                          </span>
                          <span>
                            {dish.rating} · {toPersianDigits(dish.prepMinutes)} دقیقه
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 md:pt-gutter-sm md:border-t md:border-outline-variant gap-gutter-sm">
                        <span className="font-title text-label-lg md:text-title-md text-on-surface tabular-nums">
                          {formatToman(dish.price)}
                        </span>

                        {qty > 0 ? (
                          <div className="inline-flex items-center rounded-sm border border-primary/30 bg-primary-soft p-0.5 gap-1">
                            <button
                              type="button"
                              aria-label={`کاهش تعداد ${dish.title}`}
                              onClick={() => onUpdateQty(dish.id, -1)}
                              className="w-6 h-6 md:w-7 md:h-7 rounded-xs bg-surface text-primary flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-150"
                            >
                              <span className="material-symbols-outlined text-sm md:text-base" aria-hidden="true">
                                remove
                              </span>
                            </button>
                            <span className="w-5 md:w-6 text-center font-label text-label-sm md:text-label-md text-on-primary-soft tabular-nums">
                              {toPersianDigits(qty)}
                            </span>
                            <button
                              type="button"
                              aria-label={`افزایش تعداد ${dish.title}`}
                              onClick={() => onUpdateQty(dish.id, 1)}
                              className="w-6 h-6 md:w-7 md:h-7 rounded-xs bg-surface text-primary border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-150"
                            >
                              <span className="material-symbols-outlined text-sm md:text-base" aria-hidden="true">
                                add
                              </span>
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onUpdateQty(dish.id, 1)}
                            className="px-gutter-md md:px-gutter-lg py-1 md:py-1.5 rounded-sm bg-primary-soft text-on-primary-soft border border-primary/20 font-label text-label-sm md:text-label-md hover:bg-primary hover:text-on-primary transition-colors duration-150"
                          >
                            + افزودن
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Desktop Docked Order Bag */}
      <div className="hidden lg:block shrink-0">
        <OrderBag
          cart={cart}
          orderMode={orderMode}
          orderNote={orderNote}
          onOrderNoteChange={onOrderNoteChange}
          onEditItem={onSelectDish}
          onUpdateQty={onUpdateQty}
          onAddUpsell={onAddUpsell}
          onCheckout={onCheckout}
        />
      </div>

      {/* Mobile Sticky Bottom Cart Bar */}
      {totalQty > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-outline-variant px-gutter-lg py-gutter-md">
          <button
            type="button"
            onClick={onCheckout}
            className="w-full flex items-center justify-between px-gutter-lg py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-hover transition-colors"
          >
            <div className="flex items-center gap-gutter-sm">
              <span className="px-2 py-0.5 rounded-xs bg-primary-hover text-on-primary font-label text-label-sm tabular-nums">
                {toPersianDigits(totalQty)} قلم
              </span>
              <span className="font-label text-label-lg">مشاهده سبد و پرداخت</span>
            </div>
            <span className="font-title text-title-md tabular-nums">{formatToman(totalPayable)}</span>
          </button>
        </div>
      )}
    </div>
  );
};
