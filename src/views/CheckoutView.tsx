import React, { useState } from 'react';
import {
  CartItem,
  DeliveryAddress,
  DeliverySlot,
  OrderMode,
  PaymentMethod,
} from '../types/menu';
import { DELIVERY_FEE, WALLET_BALANCE, formatToman, toPersianDigits } from '../data/menuData';

interface CheckoutViewProps {
  cart: CartItem[];
  orderMode: OrderMode;
  onOrderModeChange: (mode: OrderMode) => void;
  addresses: DeliveryAddress[];
  selectedAddress: DeliveryAddress;
  onSelectAddress: (addressId: string) => void;
  onAddAddress: (addr: Omit<DeliveryAddress, 'id'>) => void;
  onPlaceOrder: (payload: {
    deliverySlot: DeliverySlot;
    paymentMethod: PaymentMethod;
    discount: number;
  }) => void;
  onBackToMenu: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cart,
  orderMode,
  onOrderModeChange,
  addresses,
  selectedAddress,
  onSelectAddress,
  onAddAddress,
  onPlaceOrder,
  onBackToMenu,
}) => {
  const [deliverySlot, setDeliverySlot] = useState<DeliverySlot>('asap');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('online');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoMessage, setPromoMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newFullAddress, setNewFullAddress] = useState('');
  const [newRecipient, setNewRecipient] = useState(selectedAddress.recipientName);
  const [newPhone, setNewPhone] = useState(selectedAddress.recipientPhone);

  const activeItems = cart.filter((item) => item.qty > 0);
  const totalQty = activeItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = activeItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const deliveryCost = subtotal > 0 && orderMode === 'delivery' ? DELIVERY_FEE : 0;
  const discountAmount = appliedPromo ? appliedPromo.discount : 0;
  const totalPayable = Math.max(0, subtotal + deliveryCost - discountAmount);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoMessage({ type: 'error', text: 'لطفاً کد تخفیف را وارد کنید.' });
      return;
    }
    if (code === 'TANOOR10') {
      const discount = Math.round(subtotal * 0.1);
      setAppliedPromo({ code, discount });
      setPromoMessage({
        type: 'success',
        text: `کد تخفیف ۱۰٪ (${formatToman(discount)}) با موفقیت اعمال شد.`,
      });
    } else if (code === 'TANOOR50') {
      const discount = Math.min(subtotal, 50000);
      setAppliedPromo({ code, discount });
      setPromoMessage({
        type: 'success',
        text: `تخفیف ${formatToman(discount)} با موفقیت اعمال شد.`,
      });
    } else {
      setPromoMessage({
        type: 'error',
        text: 'کد تخفیف معتبر نیست. می‌توانید از کد TANOOR10 استفاده کنید.',
      });
    }
  };

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newFullAddress.trim()) return;
    onAddAddress({
      label: newLabel.trim(),
      area: newLabel.trim(),
      fullAddress: newFullAddress.trim(),
      shortDestination: newFullAddress.trim().slice(0, 32),
      recipientName: newRecipient.trim() || 'سارا محمدی',
      recipientPhone: toPersianDigits(newPhone.trim() || '۰۹۱۲۰۰۰۰۰۰۰'),
    });
    setNewLabel('');
    setNewFullAddress('');
    setShowNewAddressForm(false);
    setIsEditingAddress(false);
  };

  if (activeItems.length === 0) {
    return (
      <div className="max-w-[1440px] w-full mx-auto px-gutter-xl py-section flex-1 flex flex-col items-center justify-center text-center gap-gutter-md">
        <span className="w-16 h-16 rounded-full bg-surface border border-outline-variant flex items-center justify-center text-on-surface-subtle">
          <span className="material-symbols-outlined text-3xl" aria-hidden="true">
            shopping_bag
          </span>
        </span>
        <h1 className="font-headline text-headline-md text-on-surface">سبد سفارش شما خالی است</h1>
        <p className="font-body text-body-md text-on-surface-muted max-w-md">
          برای تکمیل خرید، ابتدا از منوی آشپزخانه تنور غذاهای دلخواه خود را انتخاب کنید.
        </p>
        <button
          type="button"
          onClick={onBackToMenu}
          className="px-gutter-xl py-gutter-md rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
        >
          بازگشت به منوی کامل
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl pb-24 lg:pb-gutter-xl flex-1 flex flex-col lg:flex-row items-start gap-gutter-xl">
      {/* Right Column: Delivery Address, Time Slot, Payment */}
      <main className="flex-1 min-w-0 w-full flex flex-col gap-gutter-lg">
        <div className="hidden md:flex flex-col gap-1">
          <h1 className="font-headline text-headline-lg text-on-surface">تکمیل اطلاعات ارسال و پرداخت</h1>
          <p className="font-body text-body-md text-on-surface-muted">
            سفارش شما بلافاصله پس از تایید، در آشپزخانه مرکزی تنور آماده‌سازی می‌شود.
          </p>
        </div>

        {/* Step 1: Delivery Address & Recipient */}
        <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex items-center justify-between md:border-b md:border-outline-variant md:pb-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="hidden md:inline-block material-symbols-outlined text-primary text-xl" aria-hidden="true">
                location_on
              </span>
              <h2 className="font-title md:font-headline text-title-md md:text-headline-md text-on-surface">
                {orderMode === 'delivery' ? 'آدرس تحویل سفارش' : 'تحویل حضوری در شعبه'}
              </h2>
            </div>

            {orderMode === 'delivery' ? (
              <div className="flex items-center gap-gutter-sm">
                <span className="md:hidden px-2 py-0.5 rounded-xs bg-primary-soft text-on-primary-soft font-label text-label-sm">
                  ارسال فوری
                </span>
                <button
                  type="button"
                  onClick={() => setIsEditingAddress((v) => !v)}
                  className="font-label text-label-md text-primary hover:underline"
                >
                  {isEditingAddress ? 'بستن' : 'تغییر آدرس'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onOrderModeChange('delivery')}
                className="font-label text-label-md text-primary hover:underline"
              >
                تغییر به ارسال با پیک
              </button>
            )}
          </div>

          {isEditingAddress && orderMode === 'delivery' && (
            <div className="p-gutter-md rounded-sm bg-surface-subtle border border-outline-variant flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
                {addresses.map((addr) => {
                  const active = addr.id === selectedAddress.id;
                  return (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => {
                        onSelectAddress(addr.id);
                        setIsEditingAddress(false);
                      }}
                      className={`p-gutter-md rounded-sm border text-right flex flex-col gap-1 transition-colors ${
                        active ? 'border-primary bg-surface' : 'border-outline-variant bg-surface hover:border-outline'
                      }`}
                    >
                      <span className="font-title text-label-lg text-on-surface">{addr.label}</span>
                      <span className="font-body text-body-sm text-on-surface-muted line-clamp-2">
                        {addr.fullAddress}
                      </span>
                    </button>
                  );
                })}
              </div>

              {!showNewAddressForm ? (
                <button
                  type="button"
                  onClick={() => setShowNewAddressForm(true)}
                  className="self-start inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    add_location_alt
                  </span>
                  <span>افزودن آدرس جدید</span>
                </button>
              ) : (
                <form onSubmit={handleSaveNewAddress} className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm pt-2 border-t border-outline-variant">
                  <input
                    type="text"
                    required
                    value={newLabel}
                    onChange={(e) => setNewLabel(e.target.value)}
                    placeholder="عنوان آدرس (مثلاً: منزل نیاوران)"
                    className="rounded-sm bg-surface border border-outline-variant px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-gutter-sm">
                    <input
                      type="text"
                      value={newRecipient}
                      onChange={(e) => setNewRecipient(e.target.value)}
                      placeholder="نام گیرنده"
                      className="rounded-sm bg-surface border border-outline-variant px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface focus:border-primary focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="شماره تماس"
                      className="rounded-sm bg-surface border border-outline-variant px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface tabular-nums focus:border-primary focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={newFullAddress}
                    onChange={(e) => setNewFullAddress(e.target.value)}
                    placeholder="نشانی کامل (خیابان، کوچه، پلاک، واحد)"
                    className="md:col-span-2 rounded-sm bg-surface border border-outline-variant px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                  <div className="md:col-span-2 flex items-center gap-gutter-sm">
                    <button
                      type="submit"
                      className="px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover"
                    >
                      ذخیره آدرس
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNewAddressForm(false)}
                      className="px-gutter-md py-gutter-sm rounded-sm bg-surface border border-outline-variant text-on-surface-muted font-label text-label-md"
                    >
                      انصراف
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {orderMode === 'delivery' ? (
              <div className="p-gutter-md md:p-gutter-lg rounded-sm border border-primary bg-primary-soft/40 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title text-label-lg md:text-title-md text-on-surface">
                    {selectedAddress.label}
                  </span>
                  <span className="hidden md:inline-block px-2 py-0.5 rounded-xs bg-primary-soft text-on-primary-soft font-label text-label-sm shrink-0">
                    انتخاب‌شده
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-muted">{selectedAddress.fullAddress}</p>
                <span className="font-label text-label-sm text-on-surface-muted tabular-nums mt-1">
                  گیرنده: {selectedAddress.recipientName} · {selectedAddress.recipientPhone}
                </span>
              </div>
            ) : (
              <div className="p-gutter-md md:p-gutter-lg rounded-sm border border-primary bg-primary-soft/40 flex flex-col gap-1.5">
                <span className="font-title text-title-md text-on-surface">شعبه مرکزی آشپزخانه تنور</span>
                <p className="font-body text-body-sm text-on-surface-muted">
                  تهران، خیابان بهارستان، نبش کوچه تنور، پلاک ۲ · تحویل مستقیم از کانتر آشپزخانه
                </p>
                <span className="font-label text-label-sm text-primary tabular-nums mt-1">
                  آماده تحویل حدود ۲۰ دقیقه پس از ثبت
                </span>
              </div>
            )}

            <div className="p-gutter-md md:p-gutter-lg rounded-sm border border-outline-variant bg-surface-subtle flex flex-col justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-on-surface-muted text-lg" aria-hidden="true">
                  schedule
                </span>
                <span className="font-title text-title-md text-on-surface">
                  {orderMode === 'delivery' ? 'زمان ارسال' : 'زمان تحویل حضوری'}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  className={`flex items-center justify-between p-gutter-sm rounded-xs bg-surface border cursor-pointer ${
                    deliverySlot === 'asap' ? 'border-primary' : 'border-outline-variant hover:border-outline'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="delivery_slot"
                      value="asap"
                      checked={deliverySlot === 'asap'}
                      onChange={() => setDeliverySlot('asap')}
                      className="text-primary focus:ring-primary accent-[#C2410C]"
                    />
                    <span className="font-label text-label-md text-on-surface">
                      {orderMode === 'delivery' ? 'ارسال فوری با پیک اختصاصی' : 'آماده‌سازی فوری'}
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-primary tabular-nums">
                    {orderMode === 'delivery' ? 'حدود ۳۵ دقیقه' : 'حدود ۲۰ دقیقه'}
                  </span>
                </label>

                <label
                  className={`flex items-center justify-between p-gutter-sm rounded-xs bg-surface border cursor-pointer ${
                    deliverySlot === 'scheduled' ? 'border-primary' : 'border-outline-variant hover:border-outline'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="delivery_slot"
                      value="scheduled"
                      checked={deliverySlot === 'scheduled'}
                      onChange={() => setDeliverySlot('scheduled')}
                      className="text-primary focus:ring-primary accent-[#C2410C]"
                    />
                    <span className="font-label text-label-md text-on-surface">زمان‌بندی شده</span>
                  </div>
                  <span className="font-label text-label-sm text-on-surface-muted tabular-nums">۱۳:۰۰ تا ۱۳:۳۰</span>
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Step 2: Payment Method */}
        <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm md:border-b md:border-outline-variant md:pb-gutter-md">
            <span className="hidden md:inline-block material-symbols-outlined text-primary text-xl" aria-hidden="true">
              credit_card
            </span>
            <h2 className="font-title md:font-headline text-title-md md:text-headline-md text-on-surface">روش پرداخت</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-sm md:gap-gutter-md">
            <label
              className={`p-gutter-md md:p-gutter-lg rounded-sm border flex md:flex-col items-center md:items-stretch justify-between gap-gutter-sm cursor-pointer transition-colors ${
                paymentMethod === 'online'
                  ? 'border-primary bg-primary-soft/40'
                  : 'border-outline-variant hover:border-outline'
              }`}
            >
              <div className="flex items-center md:justify-between gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === 'online'}
                  onChange={() => setPaymentMethod('online')}
                  className="text-primary focus:ring-primary accent-[#C2410C]"
                />
                <span className="md:hidden font-label text-label-md text-on-surface">پرداخت آنلاین بانکی</span>
                <span
                  className={`hidden md:inline-block material-symbols-outlined text-xl ${
                    paymentMethod === 'online' ? 'text-primary' : 'text-on-surface-muted'
                  }`}
                  aria-hidden="true"
                >
                  account_balance
                </span>
              </div>
              <span className="hidden md:block font-title text-title-md text-on-surface">پرداخت آنلاین بانکی</span>
              <span className="hidden md:block font-body text-body-sm text-on-surface-muted">
                کلیه کارت‌های عضو شتاب
              </span>
              <span
                className={`md:hidden material-symbols-outlined text-lg ${
                  paymentMethod === 'online' ? 'text-primary' : 'text-on-surface-muted'
                }`}
                aria-hidden="true"
              >
                account_balance
              </span>
            </label>

            <label
              className={`p-gutter-md md:p-gutter-lg rounded-sm border flex md:flex-col items-center md:items-stretch justify-between gap-gutter-sm cursor-pointer transition-colors ${
                paymentMethod === 'wallet'
                  ? 'border-primary bg-primary-soft/40'
                  : 'border-outline-variant hover:border-outline'
              }`}
            >
              <div className="flex items-center md:justify-between gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="wallet"
                  checked={paymentMethod === 'wallet'}
                  onChange={() => setPaymentMethod('wallet')}
                  className="text-primary focus:ring-primary accent-[#C2410C]"
                />
                <span className="md:hidden font-label text-label-md text-on-surface tabular-nums">
                  کیف پول تنور ({formatToman(WALLET_BALANCE)})
                </span>
                <span
                  className={`hidden md:inline-block material-symbols-outlined text-xl ${
                    paymentMethod === 'wallet' ? 'text-primary' : 'text-on-surface-muted'
                  }`}
                  aria-hidden="true"
                >
                  account_balance_wallet
                </span>
              </div>
              <span className="hidden md:block font-title text-title-md text-on-surface">کیف پول تنور</span>
              <span className="hidden md:block font-body text-body-sm text-on-surface-muted tabular-nums">
                موجودی: {formatToman(WALLET_BALANCE)}
              </span>
              <span
                className={`md:hidden material-symbols-outlined text-lg ${
                  paymentMethod === 'wallet' ? 'text-primary' : 'text-on-surface-muted'
                }`}
                aria-hidden="true"
              >
                account_balance_wallet
              </span>
            </label>

            <label
              className={`p-gutter-md md:p-gutter-lg rounded-sm border flex md:flex-col items-center md:items-stretch justify-between gap-gutter-sm cursor-pointer transition-colors ${
                paymentMethod === 'cod'
                  ? 'border-primary bg-primary-soft/40'
                  : 'border-outline-variant hover:border-outline'
              }`}
            >
              <div className="flex items-center md:justify-between gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="text-primary focus:ring-primary accent-[#C2410C]"
                />
                <span className="md:hidden font-label text-label-md text-on-surface">پرداخت در محل</span>
                <span
                  className={`hidden md:inline-block material-symbols-outlined text-xl ${
                    paymentMethod === 'cod' ? 'text-primary' : 'text-on-surface-muted'
                  }`}
                  aria-hidden="true"
                >
                  point_of_sale
                </span>
              </div>
              <span className="hidden md:block font-title text-title-md text-on-surface">پرداخت در محل</span>
              <span className="hidden md:block font-body text-body-sm text-on-surface-muted">با کارتخوان سیار پیک</span>
              <span
                className={`md:hidden material-symbols-outlined text-lg ${
                  paymentMethod === 'cod' ? 'text-primary' : 'text-on-surface-muted'
                }`}
                aria-hidden="true"
              >
                point_of_sale
              </span>
            </label>
          </div>

          {paymentMethod === 'wallet' && totalPayable > WALLET_BALANCE && (
            <p className="font-body text-body-sm text-on-warning-soft bg-warning-soft/60 px-gutter-md py-gutter-sm rounded-sm tabular-nums">
              موجودی کیف پول ({formatToman(WALLET_BALANCE)}) کسر شده و مابقی مبلغ ({formatToman(totalPayable - WALLET_BALANCE)}) از طریق درگاه بانکی تسویه می‌شود.
            </p>
          )}

          {/* Promo Code */}
          <div className="flex flex-col gap-gutter-xs pt-gutter-sm">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="کد تخفیف دارید؟ وارد کنید (مثلاً: TANOOR10)"
                className="flex-1 min-w-0 rounded-sm bg-surface-subtle border border-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-subtle focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {appliedPromo ? (
                <button
                  type="button"
                  onClick={() => {
                    setAppliedPromo(null);
                    setPromoInput('');
                    setPromoMessage(null);
                  }}
                  className="px-gutter-xl py-gutter-sm rounded-sm bg-error-soft text-on-error-soft font-label text-label-md transition-colors shrink-0"
                >
                  حذف کد ({appliedPromo.code})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-gutter-xl py-gutter-sm rounded-sm bg-surface-subtle border border-outline-variant text-on-surface font-label text-label-md hover:border-primary hover:text-primary transition-colors duration-150 shrink-0"
                >
                  اعمال کد
                </button>
              )}
            </div>
            {promoMessage && (
              <span
                className={`font-label text-label-sm ${
                  promoMessage.type === 'success' ? 'text-success' : 'text-error'
                }`}
              >
                {promoMessage.text}
              </span>
            )}
          </div>
        </section>
      </main>

      {/* Left Column: Final Order Summary & Pay CTA */}
      <aside
        aria-label="خلاصه صورت‌حساب"
        className="w-full lg:w-[400px] shrink-0 lg:sticky lg:top-[92px] bg-surface border border-outline-variant rounded-md flex flex-col overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant bg-surface-subtle flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-on-surface">خلاصه صورت‌حساب</h2>
          <span className="inline-flex items-center px-gutter-md py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm tabular-nums">
            {toPersianDigits(totalQty)} قلم
          </span>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md divide-y divide-outline-variant">
          {activeItems.map((item, idx) => (
            <div
              key={item.dishId}
              className={`flex items-start justify-between gap-gutter-sm ${idx === 0 ? '' : 'pt-gutter-md'}`}
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-label-lg text-on-surface tabular-nums">
                  {item.title} (×{toPersianDigits(item.qty)})
                </span>
                <span className="font-body text-body-sm text-on-surface-subtle">{item.note}</span>
              </div>
              <span className="font-label text-label-md text-on-surface tabular-nums shrink-0">
                {formatToman(item.unitPrice * item.qty)}
              </span>
            </div>
          ))}
        </div>

        <div className="p-gutter-lg bg-surface-subtle border-t border-outline-variant flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between text-body-sm text-on-surface-muted tabular-nums">
              <span>جمع غذاها</span>
              <span>{formatToman(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-body-sm text-on-surface-muted tabular-nums">
              <span>{orderMode === 'delivery' ? 'بسته‌بندی و پیک اختصاصی' : 'تحویل حضوری'}</span>
              <span>{orderMode === 'delivery' ? formatToman(deliveryCost) : 'رایگان'}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex items-center justify-between text-body-sm text-success tabular-nums">
                <span>تخفیف ({appliedPromo?.code})</span>
                <span>{formatToman(-discountAmount)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-body-sm text-success tabular-nums">
              <span>مالیات بر ارزش افزوده</span>
              <span>شامل‌شده</span>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant font-title text-title-lg text-on-surface tabular-nums">
              <span>مبلغ قابل پرداخت</span>
              <span className="text-primary">{formatToman(totalPayable)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onPlaceOrder({
                deliverySlot,
                paymentMethod,
                discount: discountAmount,
              })
            }
            className="hidden lg:inline-flex w-full items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 tabular-nums"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              lock
            </span>
            <span>پرداخت و ثبت نهایی · {formatToman(totalPayable)}</span>
          </button>

          <p className="font-body text-body-sm text-on-surface-muted text-center">
            تضمین تحویل گرم · در صورت تاخیر بیش از ۱۵ دقیقه هزینه پیک بازگشت داده می‌شود.
          </p>
        </div>
      </aside>

      {/* Mobile Sticky Bottom Pay CTA */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-outline-variant px-gutter-lg py-gutter-md">
        <button
          type="button"
          onClick={() =>
            onPlaceOrder({
              deliverySlot,
              paymentMethod,
              discount: discountAmount,
            })
          }
          className="w-full inline-flex items-center justify-center gap-gutter-sm py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg tabular-nums transition-colors"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            lock
          </span>
          <span>پرداخت و ثبت نهایی · {formatToman(totalPayable)}</span>
        </button>
      </div>
    </div>
  );
};
