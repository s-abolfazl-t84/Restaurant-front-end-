import React from 'react';
import { CartItem, OrderMode } from '../types/menu';
import { DELIVERY_FEE, DISHES, UPSELL_ITEMS, formatToman, toPersianDigits } from '../data/menuData';
import { DishImage } from './DishImage';

interface OrderBagProps {
  cart: CartItem[];
  orderMode: OrderMode;
  orderNote: string;
  onOrderNoteChange: (note: string) => void;
  onEditItem: (dishId: string) => void;
  onUpdateQty: (dishId: string, delta: number) => void;
  onAddUpsell: (upsellId: string) => void;
  onCheckout: () => void;
  showUpsells?: boolean;
  showNoteInput?: boolean;
}

export const OrderBag: React.FC<OrderBagProps> = ({
  cart,
  orderMode,
  orderNote,
  onOrderNoteChange,
  onEditItem,
  onUpdateQty,
  onAddUpsell,
  onCheckout,
  showUpsells = true,
  showNoteInput = true,
}) => {
  const activeItems = cart.filter((item) => item.qty > 0);
  const totalQty = activeItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = activeItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const deliveryCost = subtotal > 0 && orderMode === 'delivery' ? DELIVERY_FEE : 0;
  const totalPayable = subtotal + deliveryCost;

  return (
    <>
      {/* Desktop Docked Live Order Bag */}
      <aside
        aria-label="سبد سفارش شما"
        className="w-full lg:w-[360px] shrink-0 lg:sticky lg:top-[92px] bg-surface border border-outline-variant rounded-md flex flex-col overflow-hidden"
      >
        {/* Bag Header */}
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant bg-surface-subtle flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-primary text-xl" aria-hidden="true">
              shopping_bag
            </span>
            <h2 className="font-headline text-title-lg text-on-surface">سبد سفارش شما</h2>
          </div>
          <span
            role="status"
            className="inline-flex items-center px-gutter-md py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm tabular-nums"
          >
            <span>{toPersianDigits(totalQty)} قلم</span>
          </span>
        </div>

        {/* Selected Items List */}
        {activeItems.length === 0 ? (
          <div className="p-gutter-xl flex flex-col items-center text-center gap-gutter-sm">
            <span className="w-12 h-12 rounded-full bg-surface-subtle border border-outline-variant flex items-center justify-center text-on-surface-subtle">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                shopping_bag
              </span>
            </span>
            <p className="font-title text-label-lg text-on-surface">سبد سفارش شما خالی است</p>
            <p className="font-body text-body-sm text-on-surface-muted">
              از منوی امروز غذاهای دلخواه خود را به سبد اضافه کنید.
            </p>
          </div>
        ) : (
          <div className="p-gutter-lg flex flex-col gap-gutter-md divide-y divide-outline-variant">
            {activeItems.map((item, idx) => {
              const isDish = DISHES.some((d) => d.id === item.dishId);
              return (
                <div key={item.dishId} className={`flex flex-col gap-1.5 ${idx === 0 ? 'pt-0' : 'pt-gutter-md'}`}>
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-title text-label-lg text-on-surface">{item.title}</span>
                      <span className="font-body text-body-sm text-on-surface-subtle">{item.note}</span>
                    </div>
                    <span className="font-label text-label-md text-on-surface tabular-nums shrink-0">
                      {formatToman(item.unitPrice * item.qty)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <div className="inline-flex items-center gap-2">
                      <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                        تعداد: ×{toPersianDigits(item.qty)}
                      </span>
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={`کاهش تعداد ${item.title}`}
                          onClick={() => onUpdateQty(item.dishId, -1)}
                          className="w-6 h-6 rounded-xs bg-surface-subtle border border-outline-variant text-on-surface-muted hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-label={`افزایش تعداد ${item.title}`}
                          onClick={() => onUpdateQty(item.dishId, 1)}
                          className="w-6 h-6 rounded-xs bg-surface-subtle border border-outline-variant text-on-surface-muted hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>
                    </div>
                    {isDish && (
                      <button
                        type="button"
                        onClick={() => onEditItem(item.dishId)}
                        className="font-label text-label-sm text-primary hover:underline"
                      >
                        ویرایش مخلفات
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Cross-sell Sides */}
        {showUpsells && (
          <div className="px-gutter-lg pb-gutter-md flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-muted">پیشنهاد سرآشپز کنار غذا</span>
            <div className="grid grid-cols-1 gap-gutter-xs">
              {UPSELL_ITEMS.map((upsell) => {
                const inBag = activeItems.find((i) => i.dishId === upsell.id);
                return (
                  <div
                    key={upsell.id}
                    className="flex items-center justify-between gap-gutter-sm p-2 rounded-sm bg-surface-subtle border border-outline-variant"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-9 h-9 rounded-xs overflow-hidden shrink-0 border border-outline-variant/60">
                        <DishImage src={upsell.image} alt={upsell.title} />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-label text-label-sm text-on-surface truncate">{upsell.title}</span>
                        <span className="font-body text-label-sm text-on-surface-muted tabular-nums">
                          {formatToman(upsell.price)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddUpsell(upsell.id)}
                      className="px-2.5 py-1 rounded-xs bg-surface border border-outline-variant text-primary font-label text-label-sm hover:bg-primary hover:text-on-primary transition-colors duration-150 shrink-0 tabular-nums"
                    >
                      {inBag ? `+ افزودن (${toPersianDigits(inBag.qty)})` : '+ افزودن'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Order Note Input */}
        {showNoteInput && (
          <div className="px-gutter-lg pb-gutter-lg">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface-muted">یادداشت سفارش</span>
              <input
                type="text"
                value={orderNote}
                onChange={(e) => onOrderNoteChange(e.target.value)}
                placeholder="توضیحات آشپز یا پیک (مثلاً: زنگ واحد را بزنید)..."
                className="w-full rounded-sm bg-surface-subtle border border-outline-variant px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-subtle focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary focus:bg-surface transition-colors duration-150"
              />
            </label>
          </div>
        )}

        {/* Cost Breakdown & Checkout CTA */}
        <div className="p-gutter-lg bg-surface-subtle border-t border-outline-variant flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between text-body-sm text-on-surface-muted tabular-nums">
              <span>جمع غذاها</span>
              <span>{formatToman(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-body-sm text-on-surface-muted tabular-nums">
              <span>{orderMode === 'delivery' ? 'بسته‌بندی و پیک' : 'تحویل حضوری'}</span>
              <span>{orderMode === 'delivery' ? formatToman(deliveryCost) : 'رایگان'}</span>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant font-title text-title-md text-on-surface tabular-nums">
              <span>مبلغ قابل پرداخت</span>
              <span className="text-primary">{formatToman(totalPayable)}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={activeItems.length === 0}
            onClick={onCheckout}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
          >
            <span>ثبت و پرداخت سفارش</span>
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              arrow_back
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};
