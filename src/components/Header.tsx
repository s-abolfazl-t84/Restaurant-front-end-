import React from 'react';
import { AppView, DeliveryAddress, DishCategory, OrderMode } from '../types/menu';
import { toPersianDigits } from '../data/menuData';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  orderMode: OrderMode;
  onOrderModeChange: (mode: OrderMode) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onCategoryJump: (cat: DishCategory, anchorId?: string) => void;
  selectedAddress: DeliveryAddress;
  trackingOrderNumber?: string;
}

const BrandMark: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <span
    className={`${
      compact ? 'w-8 h-8' : 'w-9 h-9'
    } rounded-sm bg-primary flex items-center justify-center text-on-primary shrink-0`}
  >
    <svg width={compact ? 18 : 20} height={compact ? 18 : 20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3C7.5 3 4 6.5 4 11C4 15.8 8.2 19.8 12 21C15.8 19.8 20 15.8 20 11C20 6.5 16.5 3 12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 7V15M9 10.5C10.5 12 13.5 12 15 10.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  </span>
);

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  orderMode,
  onOrderModeChange,
  searchQuery,
  onSearchChange,
  onCategoryJump,
  selectedAddress,
  trackingOrderNumber = '۸۴۲۹۱',
}) => {
  if (currentView === 'menu') {
    return (
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        {/* Desktop Header (68px) */}
        <div className="hidden md:flex max-w-[1440px] mx-auto h-[68px] px-gutter-xl items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="flex items-center gap-gutter-sm group text-right"
            >
              <BrandMark />
              <span className="font-headline text-title-lg text-on-surface whitespace-nowrap">آشپزخانه تنور</span>
            </button>

            <span
              role="status"
              className="hidden xl:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-success-soft text-on-success-soft font-label text-label-sm whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              <span>باز است · آماده تحویل</span>
            </span>
          </div>

          <nav aria-label="دسترسی سریع منو" className="hidden lg:flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onCategoryJump('all', 'hero-special')}
              className="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap"
            >
              پیشنهاد سرآشپز
            </button>
            <button
              type="button"
              onClick={() => onCategoryJump('stew', 'menu-grid')}
              className="font-label text-label-md text-on-surface-muted hover:text-primary transition-colors duration-150 whitespace-nowrap"
            >
              غذاهای اصلی
            </button>
            <button
              type="button"
              onClick={() => onCategoryJump('salad', 'menu-grid')}
              className="font-label text-label-md text-on-surface-muted hover:text-primary transition-colors duration-150 whitespace-nowrap"
            >
              پیش‌غذا و سالاد
            </button>
            <button
              type="button"
              onClick={() => onCategoryJump('drink', 'menu-grid')}
              className="font-label text-label-md text-on-surface-muted hover:text-primary transition-colors duration-150 whitespace-nowrap"
            >
              نوشیدنی و دسر
            </button>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <label className="relative flex items-center w-48 xl:w-60">
              <span
                className="material-symbols-outlined text-on-surface-subtle text-lg absolute right-2.5 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجوی غذا یا مواد اولیه..."
                className="w-full rounded-sm bg-surface-subtle border border-outline-variant pr-9 pl-gutter-sm py-1.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-subtle focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary focus:bg-surface transition-colors duration-150"
              />
            </label>

            <div
              role="tablist"
              aria-label="حالت تحویل سفارش"
              className="inline-flex items-center p-1 rounded-sm bg-surface-subtle border border-outline-variant gap-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={orderMode === 'delivery'}
                onClick={() => onOrderModeChange('delivery')}
                className={`inline-flex items-center gap-1 px-gutter-sm py-1 rounded-xs font-label text-label-sm whitespace-nowrap transition-colors duration-150 ${
                  orderMode === 'delivery'
                    ? 'bg-surface border border-outline-variant text-primary'
                    : 'text-on-surface-muted hover:text-on-surface border border-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  two_wheeler
                </span>
                <span>ارسال با پیک</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={orderMode === 'pickup'}
                onClick={() => onOrderModeChange('pickup')}
                className={`inline-flex items-center gap-1 px-gutter-sm py-1 rounded-xs font-label text-label-sm whitespace-nowrap transition-colors duration-150 ${
                  orderMode === 'pickup'
                    ? 'bg-surface border border-outline-variant text-primary'
                    : 'text-on-surface-muted hover:text-on-surface border border-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  storefront
                </span>
                <span>تحویل حضوری یا میز</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('checkout')}
              className="hidden xl:inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-surface-subtle border border-outline-variant text-on-surface hover:border-outline transition-colors duration-150 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-primary text-base" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-label-sm tabular-nums">
                {orderMode === 'delivery' ? `${selectedAddress.area} · حدود ۳۵ دقیقه` : 'تحویل حضوری · شعبه مرکزی تنور'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Compact Header */}
        <div className="md:hidden">
          <div className="px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="flex items-center gap-gutter-sm text-right"
            >
              <BrandMark compact />
              <div className="flex flex-col">
                <span className="font-headline text-title-md text-on-surface leading-tight">آشپزخانه تنور</span>
                <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-success-soft">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                  باز است · آماده تحویل
                </span>
              </div>
            </button>

            <div
              role="tablist"
              aria-label="حالت تحویل"
              className="inline-flex items-center p-0.5 rounded-sm bg-surface-subtle border border-outline-variant"
            >
              <button
                type="button"
                role="tab"
                aria-selected={orderMode === 'delivery'}
                onClick={() => onOrderModeChange('delivery')}
                className={`px-2 py-1 rounded-xs font-label text-label-sm transition-colors ${
                  orderMode === 'delivery'
                    ? 'bg-surface border border-outline-variant text-primary'
                    : 'text-on-surface-muted border border-transparent'
                }`}
              >
                پیک
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={orderMode === 'pickup'}
                onClick={() => onOrderModeChange('pickup')}
                className={`px-2 py-1 rounded-xs font-label text-label-sm transition-colors ${
                  orderMode === 'pickup'
                    ? 'bg-surface border border-outline-variant text-primary'
                    : 'text-on-surface-muted border border-transparent'
                }`}
              >
                حضوری
              </button>
            </div>
          </div>

          <div className="px-gutter-lg pb-gutter-md flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('checkout')}
              className="flex items-center justify-between px-gutter-md py-1.5 rounded-sm bg-surface-subtle border border-outline-variant text-right"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="material-symbols-outlined text-primary text-base shrink-0" aria-hidden="true">
                  location_on
                </span>
                <span className="font-label text-label-sm text-on-surface truncate tabular-nums">
                  {orderMode === 'delivery' ? `${selectedAddress.area} · حدود ۳۵ دقیقه` : 'تحویل حضوری · شعبه مرکزی تنور'}
                </span>
              </div>
              <span className="material-symbols-outlined text-on-surface-muted text-base shrink-0" aria-hidden="true">
                chevron_left
              </span>
            </button>

            <label className="relative flex items-center">
              <span
                className="material-symbols-outlined text-on-surface-subtle text-lg absolute right-3 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجوی غذا یا مواد اولیه..."
                className="w-full rounded-sm bg-surface-subtle border border-outline-variant pr-10 pl-gutter-md py-2 font-body text-body-sm text-on-surface placeholder:text-on-surface-subtle focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>
        </div>
      </header>
    );
  }

  // Contextual sub-page headers (detail, checkout, tracking)
  const navLabel =
    currentView === 'detail'
      ? 'بازگشت به منوی کامل'
      : currentView === 'checkout'
      ? 'بازگشت و ویرایش سبد'
      : 'بازگشت به منوی اصلی';

  const mobileBackLabel =
    currentView === 'detail'
      ? 'بازگشت به منو'
      : currentView === 'checkout'
      ? 'بازگشت و ویرایش'
      : 'منوی اصلی';

  const statusText =
    currentView === 'detail'
      ? 'باز است · آماده تحویل'
      : currentView === 'checkout'
      ? 'پیک اختصاصی فعال است'
      : 'سفارش ثبت و تایید شد';

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      {/* Desktop 68px Header */}
      <div className="hidden md:flex max-w-[1440px] mx-auto h-[68px] px-gutter-xl items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="flex items-center gap-gutter-sm"
          >
            <BrandMark />
            <span className="font-headline text-title-lg text-on-surface whitespace-nowrap">آشپزخانه تنور</span>
          </button>
          <span
            role="status"
            className="hidden xl:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-success-soft text-on-success-soft font-label text-label-sm whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
            <span>{statusText}</span>
          </span>
        </div>

        <nav aria-label="مسیر بازگشت" className="flex items-center gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-sm bg-surface-subtle border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              {currentView === 'tracking' ? 'restaurant_menu' : 'arrow_forward'}
            </span>
            <span>{navLabel}</span>
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          {currentView === 'detail' && (
            <button
              type="button"
              onClick={() => onNavigate('checkout')}
              className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-surface-subtle border border-outline-variant text-on-surface hover:border-outline whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-primary text-base" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-label-sm tabular-nums">{selectedAddress.area} · حدود ۳۵ دقیقه</span>
            </button>
          )}
          {currentView === 'checkout' && (
            <div className="flex items-center gap-gutter-sm text-label-sm text-on-surface-muted">
              <span className="material-symbols-outlined text-success text-base" aria-hidden="true">
                verified_user
              </span>
              <span>پرداخت امن شاپرکی</span>
            </div>
          )}
          {currentView === 'tracking' && (
            <div className="flex items-center gap-gutter-sm text-label-sm text-on-surface-muted tabular-nums">
              <span className="material-symbols-outlined text-primary text-base" aria-hidden="true">
                receipt_long
              </span>
              <span>شماره پیگیری: {toPersianDigits(trackingOrderNumber)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Contextual Header */}
      <div className="md:hidden px-gutter-lg py-gutter-md flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            {currentView === 'tracking' ? 'restaurant_menu' : 'arrow_forward'}
          </span>
          <span>{mobileBackLabel}</span>
        </button>

        {currentView === 'tracking' ? (
          <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
            سفارش #{toPersianDigits(trackingOrderNumber)}
          </span>
        ) : (
          <span className="font-title text-title-md text-on-surface">
            {currentView === 'checkout' ? 'تکمیل سفارش' : 'آشپزخانه تنور'}
          </span>
        )}
      </div>
    </header>
  );
};
