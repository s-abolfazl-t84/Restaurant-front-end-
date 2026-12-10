import React, { useMemo, useState } from 'react';
import { CartItem, Dish, OrderMode } from '../types/menu';
import { formatToman, toPersianDigits } from '../data/menuData';
import { DishImage } from '../components/DishImage';
import { OrderBag } from '../components/OrderBag';

interface DishDetailViewProps {
  dish: Dish;
  existingCartItem?: CartItem;
  cart: CartItem[];
  orderMode: OrderMode;
  orderNote: string;
  onOrderNoteChange: (note: string) => void;
  onSaveDishToCart: (item: CartItem) => void;
  onSelectDish: (dishId: string) => void;
  onUpdateQty: (dishId: string, delta: number) => void;
  onAddUpsell: (upsellId: string) => void;
  onCheckout: () => void;
}

export const DishDetailView: React.FC<DishDetailViewProps> = ({
  dish,
  existingCartItem,
  cart,
  orderMode,
  orderNote,
  onOrderNoteChange,
  onSaveDishToCart,
  onSelectDish,
  onUpdateQty,
  onAddUpsell,
  onCheckout,
}) => {
  const initialSingles = useMemo(() => {
    const map: Record<string, string> = {};
    dish.customizationGroups
      .filter((g) => g.type === 'single')
      .forEach((g) => {
        const existing = existingCartItem?.selectedSingle?.[g.id];
        const def = g.options.find((o) => o.isDefault) || g.options[0];
        map[g.id] = existing || def?.id || '';
      });
    return map;
  }, [dish, existingCartItem]);

  const initialMultis = useMemo(() => {
    const map: Record<string, string[]> = {};
    dish.customizationGroups
      .filter((g) => g.type === 'multi')
      .forEach((g) => {
        const existing = existingCartItem?.selectedMulti?.[g.id];
        if (existing) {
          map[g.id] = existing;
        } else {
          map[g.id] = g.options.filter((o) => o.isDefault).map((o) => o.id);
        }
      });
    return map;
  }, [dish, existingCartItem]);

  const [selectedSingle, setSelectedSingle] = useState<Record<string, string>>(initialSingles);
  const [selectedMulti, setSelectedMulti] = useState<Record<string, string[]>>(initialMultis);
  const [customNote, setCustomNote] = useState<string>(existingCartItem?.customNote ?? dish.defaultNote);
  const [qty, setQty] = useState<number>(existingCartItem?.qty && existingCartItem.qty > 0 ? existingCartItem.qty : 1);

  const unitPrice = useMemo(() => {
    let total = dish.price;
    dish.customizationGroups.forEach((group) => {
      if (group.type === 'single') {
        const optId = selectedSingle[group.id];
        const opt = group.options.find((o) => o.id === optId);
        if (opt) total += opt.priceDelta;
      } else {
        const chosenIds = selectedMulti[group.id] || [];
        chosenIds.forEach((optId) => {
          const opt = group.options.find((o) => o.id === optId);
          if (opt) total += opt.priceDelta;
        });
      }
    });
    return Math.max(0, total);
  }, [dish, selectedSingle, selectedMulti]);

  const totalLinePrice = unitPrice * qty;

  const toggleMulti = (groupId: string, optionId: string) => {
    setSelectedMulti((prev) => {
      const current = prev[groupId] || [];
      const exists = current.includes(optionId);
      return {
        ...prev,
        [groupId]: exists ? current.filter((id) => id !== optionId) : [...current, optionId],
      };
    });
  };

  const buildSummaryNote = () => {
    const parts: string[] = [];
    dish.customizationGroups.forEach((group) => {
      if (group.type === 'single') {
        const opt = group.options.find((o) => o.id === selectedSingle[group.id]);
        if (opt) parts.push(opt.label);
      } else {
        const ids = selectedMulti[group.id] || [];
        ids.forEach((id) => {
          const opt = group.options.find((o) => o.id === id);
          if (opt) parts.push(opt.label);
        });
      }
    });
    if (customNote.trim()) {
      return customNote.trim();
    }
    return parts.slice(0, 2).join(' · ') || dish.defaultNote;
  };

  const handleSave = () => {
    onSaveDishToCart({
      dishId: dish.id,
      title: dish.shortTitle,
      note: buildSummaryNote(),
      unitPrice,
      qty,
      selectedSingle,
      selectedMulti,
      customNote: customNote.trim() || dish.defaultNote,
    });
  };

  const getBadgeClasses = (variant: 'warning' | 'error' | 'success') => {
    if (variant === 'error') return 'bg-error-soft text-on-error-soft';
    if (variant === 'success') return 'bg-success-soft text-on-success-soft';
    return 'bg-warning-soft text-on-warning-soft';
  };

  const formatDelta = (delta: number, defaultLabel?: string) => {
    if (delta === 0) return defaultLabel || 'رایگان';
    if (delta > 0) return `+ ${formatToman(delta)}`;
    return `- ${formatToman(Math.abs(delta))}`;
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl pb-24 lg:pb-gutter-xl flex-1 flex flex-col lg:flex-row items-start gap-gutter-xl">
      {/* Right Column: Dish Showcase & Modifiers */}
      <main className="flex-1 min-w-0 w-full flex flex-col gap-gutter-lg md:gap-gutter-xl">
        {/* Dish Top Card */}
        <section className="bg-surface border border-outline-variant rounded-md overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 relative h-56 md:h-auto md:min-h-[280px] bg-surface-subtle border-b md:border-b-0 md:border-l border-outline-variant">
            <DishImage src={dish.image} alt={dish.title} className="w-full h-full object-cover" />
            {dish.badge && (
              <span
                className={`absolute top-3 right-3 px-gutter-md py-1 rounded-full font-label text-label-sm ${getBadgeClasses(
                  dish.badge.variant
                )}`}
              >
                <span className="md:hidden">{dish.badge.text}</span>
                <span className="hidden md:inline">{dish.badge.detailText || dish.badge.text}</span>
              </span>
            )}
          </div>

          <div className="md:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md md:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm md:gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between md:justify-start gap-gutter-sm">
                <span className="md:px-gutter-md md:py-1 md:rounded-full md:bg-surface-subtle md:border md:border-outline-variant font-label text-label-sm text-on-surface-muted">
                  {dish.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-muted tabular-nums">
                  <span className="text-warning" aria-hidden="true">
                    ★
                  </span>
                  <span className="md:hidden">
                    {dish.rating} · {toPersianDigits(dish.prepMinutes)} دقیقه
                  </span>
                  <span className="hidden md:inline">
                    {dish.rating} ({toPersianDigits(dish.reviewCount)} نظر) · زمان آماده‌سازی{' '}
                    {toPersianDigits(dish.prepMinutes)} دقیقه
                  </span>
                </span>
              </div>

              <h1 className="font-display text-headline-md md:text-headline-lg text-on-surface">{dish.title}</h1>

              <p className="font-body text-body-sm md:text-body-lg text-on-surface-muted text-pretty">
                {dish.fullDescription}
              </p>
            </div>

            <div className="hidden md:flex flex-wrap items-center justify-between pt-gutter-md border-t border-outline-variant gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-on-surface-subtle">قیمت پایه پرس کامل</span>
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  {formatToman(dish.price)}
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm text-label-sm text-on-surface-subtle tabular-nums">
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  local_fire_department
                </span>
                <span>
                  {dish.calories} · {dish.dietaryNote}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Customization Groups */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {dish.customizationGroups.map((group) => (
            <div
              key={group.id}
              className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-title text-title-md text-on-surface">{group.title}</h2>
                {group.required ? (
                  <span className="px-gutter-sm py-0.5 rounded-xs bg-primary-soft text-on-primary-soft font-label text-label-sm">
                    الزامی
                  </span>
                ) : (
                  <span className="px-gutter-sm py-0.5 rounded-xs md:bg-surface-subtle md:border md:border-outline-variant text-on-surface-muted font-label text-label-sm">
                    اختیاری
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {group.options.map((opt) => {
                  const isSelected =
                    group.type === 'single'
                      ? selectedSingle[group.id] === opt.id
                      : (selectedMulti[group.id] || []).includes(opt.id);

                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center justify-between p-gutter-md rounded-sm border cursor-pointer transition-colors ${
                        isSelected
                          ? 'border-primary bg-primary-soft/50'
                          : 'border-outline-variant hover:border-outline'
                      }`}
                    >
                      <div className="flex items-center gap-gutter-sm min-w-0">
                        {group.type === 'single' ? (
                          <input
                            type="radio"
                            name={group.id}
                            value={opt.id}
                            checked={isSelected}
                            onChange={() =>
                              setSelectedSingle((prev) => ({
                                ...prev,
                                [group.id]: opt.id,
                              }))
                            }
                            className="text-primary focus:ring-primary accent-[#C2410C]"
                          />
                        ) : (
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleMulti(group.id, opt.id)}
                            className="rounded text-primary focus:ring-primary accent-[#C2410C]"
                          />
                        )}
                        <span className="font-label text-label-md text-on-surface">{opt.label}</span>
                      </div>
                      <span
                        className={`font-label text-label-sm tabular-nums shrink-0 mr-2 ${
                          opt.priceDelta < 0 || (opt.priceDelta === 0 && !opt.defaultLabel)
                            ? 'text-success'
                            : opt.defaultLabel && isSelected
                            ? 'text-on-primary-soft'
                            : 'text-on-surface-muted'
                        }`}
                      >
                        {formatDelta(opt.priceDelta, opt.defaultLabel)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {/* Kitchen Note & Add Action Bar (Desktop) */}
        <section className="hidden lg:flex bg-surface border border-outline-variant rounded-md p-gutter-lg flex-col xl:flex-row items-stretch xl:items-end justify-between gap-gutter-lg">
          <label className="flex-1 min-w-0 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">توضیحات ویژه برای سرآشپز</span>
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="مثلاً: گوجه کبابی آبدارتر باشد یا کره جدا بفرستید..."
              className="w-full min-w-0 rounded-sm bg-surface-subtle border border-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary focus:bg-surface"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between xl:justify-end gap-gutter-md shrink-0">
            <div className="inline-flex items-center rounded-sm border border-outline-variant bg-surface-subtle p-1 gap-2">
              <button
                type="button"
                aria-label="کاهش تعداد"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-xs bg-surface border border-outline-variant text-on-surface flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  remove
                </span>
              </button>
              <span className="w-8 text-center font-title text-title-md text-on-surface tabular-nums">
                {toPersianDigits(qty)}
              </span>
              <button
                type="button"
                aria-label="افزودن یک عدد"
                onClick={() => setQty((q) => q + 1)}
                className="w-9 h-9 rounded-xs bg-surface border border-outline-variant text-on-surface flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  add
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 tabular-nums whitespace-nowrap"
            >
              <span>
                {existingCartItem ? 'به‌روزرسانی در سبد' : 'افزودن به سبد'} · {formatToman(totalLinePrice)}
              </span>
            </button>
          </div>
        </section>

        {/* Mobile Kitchen Note Input */}
        <section className="lg:hidden bg-surface border border-outline-variant rounded-md p-gutter-lg">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">توضیحات ویژه برای سرآشپز</span>
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="مثلاً: گوجه کبابی آبدارتر باشد..."
              className="w-full rounded-sm bg-surface-subtle border border-outline-variant px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </label>
        </section>
      </main>

      {/* Desktop Docked Live Order Bag */}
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
          showUpsells={false}
          showNoteInput={false}
        />
      </div>

      {/* Mobile Sticky Bottom Action */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-outline-variant px-gutter-lg py-gutter-md flex items-center gap-gutter-md">
        <div className="inline-flex items-center rounded-sm border border-outline-variant bg-surface-subtle p-1 gap-1.5 shrink-0">
          <button
            type="button"
            aria-label="کاهش تعداد"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-8 h-8 rounded-xs bg-surface border border-outline-variant text-on-surface flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              remove
            </span>
          </button>
          <span className="w-5 text-center font-title text-title-md text-on-surface tabular-nums">
            {toPersianDigits(qty)}
          </span>
          <button
            type="button"
            aria-label="افزایش تعداد"
            onClick={() => setQty((q) => q + 1)}
            className="w-8 h-8 rounded-xs bg-surface border border-outline-variant text-on-surface flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              add
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="flex-1 inline-flex items-center justify-center py-gutter-md px-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md tabular-nums transition-colors"
        >
          <span>افزودن · {formatToman(totalLinePrice)}</span>
        </button>
      </div>
    </div>
  );
};
