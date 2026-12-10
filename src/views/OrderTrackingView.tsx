import React, { useEffect, useState } from 'react';
import { ActiveOrder } from '../types/menu';
import { formatToman, toPersianDigits } from '../data/menuData';

interface OrderTrackingViewProps {
  order: ActiveOrder;
  onAdvanceStep: (step: 1 | 2 | 3 | 4) => void;
  onBackToMenu: () => void;
}

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({
  order,
  onAdvanceStep,
  onBackToMenu,
}) => {
  const [showCourierCall, setShowCourierCall] = useState(false);
  const [showSupportBox, setShowSupportBox] = useState(false);
  const [supportText, setSupportText] = useState('');
  const [supportSent, setSupportSent] = useState(false);

  // Subtle realistic progress simulation through the 4 stages
  useEffect(() => {
    if (order.currentStep >= 4) return;
    const timer = window.setTimeout(() => {
      const next = (order.currentStep + 1) as 1 | 2 | 3 | 4;
      onAdvanceStep(next);
    }, 15000);
    return () => window.clearTimeout(timer);
  }, [order.currentStep, onAdvanceStep]);

  const stepHeadline =
    order.currentStep === 1
      ? 'سفارش شما ثبت و تایید شد'
      : order.currentStep === 2
      ? 'سفارش شما در حال آماده‌سازی است'
      : order.currentStep === 3
      ? 'پیک تنور در مسیر تحویل است'
      : 'سفارش با موفقیت تحویل داده شد';

  const stepSubtext =
    order.currentStep === 1
      ? 'قبض سفارش در آشپزخانه تنور ثبت شد و به سرآشپز ارسال گردید.'
      : order.currentStep === 2
      ? 'آشپزخانه تنور سفارش شما را تایید کرد. کباب‌ها هم‌اکنون روی آتش ذغال در حال پخت هستند.'
      : order.currentStep === 3
      ? 'سهراب کریمی با باکس عایق حرارتی در حال حرکت به سمت نشانی شماست.'
      : 'نوش جان! امیدواریم از طعم غذای آشپزخانه تنور لذت ببرید.';

  const etaText =
    order.currentStep === 1
      ? '۳۲ تا ۴۰ دقیقه'
      : order.currentStep === 2
      ? '۲۸ تا ۳۵ دقیقه'
      : order.currentStep === 3
      ? '۸ تا ۱۲ دقیقه'
      : 'تحویل شده';

  // Courier SVG dot position along route: M470 70 H340 V130 H185 V185 H130
  const courierCoords =
    order.currentStep <= 2
      ? { x: 470, y: 70 }
      : order.currentStep === 3
      ? { x: 260, y: 130 }
      : { x: 130, y: 185 };

  const prepTime = order.prepTime || '۱۲:۱۸';
  const dispatchTime = order.dispatchTime || '۱۲:۲۲';
  const etaTime = order.etaTime || '۱۲:۳۶';

  const steps = [
    {
      num: 1 as const,
      icon: 'done',
      title: 'تایید آشپزخانه',
      mobileTitle: '۱. تایید آشپزخانه',
      desc: 'قبض سفارش ثبت و بررسی شد',
      timeDone: order.placedAt,
      timePending: order.placedAt,
    },
    {
      num: 2 as const,
      icon: 'skillet',
      title: 'پخت و بسته‌بندی گرم',
      mobileTitle: '۲. پخت و بسته‌بندی گرم',
      desc: 'پخت تازه در باکس سه‌لایه',
      timeDone: prepTime,
      timePending: `~ ${prepTime}`,
    },
    {
      num: 3 as const,
      icon: 'two_wheeler',
      title: order.orderMode === 'delivery' ? 'تحویل به پیک تنور' : 'آماده در کانتر تحویل',
      mobileTitle: order.orderMode === 'delivery' ? '۳. تحویل به پیک اختصاصی' : '۳. آماده در شعبه',
      desc: order.orderMode === 'delivery' ? 'ارسال مستقیم بدون توقف' : 'آماده تحویل با شماره سفارش',
      timeDone: dispatchTime,
      timePending: `~ ${dispatchTime}`,
    },
    {
      num: 4 as const,
      icon: 'home_pin',
      title: order.orderMode === 'delivery' ? 'تحویل درب منزل' : 'تحویل نهایی سفارش',
      mobileTitle: order.orderMode === 'delivery' ? '۴. تحویل درب منزل' : '۴. تحویل به مشتری',
      desc: `تایید با کد ۴ رقمی ${toPersianDigits(order.handoffCode)}`,
      timeDone: etaTime,
      timePending: `~ ${etaTime}`,
    },
  ];

  const handleSendSupport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportText.trim()) return;
    setSupportSent(true);
    setSupportText('');
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex-1 flex flex-col lg:flex-row items-start gap-gutter-xl">
      {/* Right Column: Live Status Timeline + Route Map + Courier */}
      <main className="flex-1 min-w-0 w-full flex flex-col gap-gutter-lg">
        {/* Confirmation & ETA Banner */}
        <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md md:gap-gutter-lg">
          <div className="flex items-start gap-gutter-sm md:gap-gutter-md">
            <span className="w-10 h-10 md:w-12 md:h-12 rounded-md bg-success-soft text-success flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl md:text-2xl" aria-hidden="true">
                check_circle
              </span>
            </span>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h1 className="font-headline text-title-lg md:text-headline-lg text-on-surface">{stepHeadline}</h1>
                <span className="hidden md:inline-block px-gutter-md py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm tabular-nums">
                  سفارش #{toPersianDigits(order.orderNumber)}
                </span>
              </div>
              <p className="font-body text-body-sm md:text-body-md text-on-surface-muted">{stepSubtext}</p>
            </div>
          </div>

          <div className="w-full md:w-auto grid grid-cols-2 md:flex md:items-center gap-gutter-sm md:gap-gutter-lg shrink-0 bg-surface-subtle border border-outline-variant rounded-sm md:rounded-md p-gutter-md md:px-gutter-lg md:py-gutter-md">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-on-surface-muted">زمان تقریبی تحویل</span>
              <span className="font-title md:font-headline text-title-md md:text-headline-md text-primary tabular-nums">
                {etaText}
              </span>
            </div>
            <div className="hidden md:block w-px h-9 bg-outline-variant" />
            <div className="flex flex-col md:items-center border-r md:border-r-0 border-outline-variant pr-gutter-md md:pr-0">
              <span className="font-label text-label-sm text-on-surface-muted">کد تحویل پیک</span>
              <span className="font-title md:font-headline text-title-md md:text-headline-md text-on-surface tabular-nums">
                {toPersianDigits(order.handoffCode)}
              </span>
            </div>
          </div>
        </section>

        {/* 4-Step Live Progress Bar (Desktop Grid + Mobile Stacked List) */}
        <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-on-surface">وضعیت لحظه‌ای آماده‌سازی و ارسال</h2>
            {order.currentStep < 4 ? (
              <button
                type="button"
                onClick={() => onAdvanceStep((order.currentStep + 1) as 1 | 2 | 3 | 4)}
                className="font-label text-label-sm text-primary hover:underline"
              >
                به‌روزرسانی وضعیت
              </button>
            ) : (
              <button
                type="button"
                onClick={onBackToMenu}
                className="font-label text-label-sm text-primary hover:underline"
              >
                ثبت سفارش جدید
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-gutter-sm md:gap-gutter-md">
            {steps.map((s) => {
              const isDone = order.currentStep > s.num || (order.currentStep === 4 && s.num === 4);
              const isActive = order.currentStep === s.num && order.currentStep < 4;

              return (
                <div
                  key={s.num}
                  className={`flex sm:flex-col items-center sm:items-stretch justify-between sm:justify-start gap-gutter-sm p-gutter-sm md:p-gutter-md rounded-sm border transition-colors ${
                    isDone
                      ? 'bg-success-soft/40 border-success/30'
                      : isActive
                      ? 'bg-primary-soft/50 border-primary'
                      : 'bg-surface-subtle border-outline-variant'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`hidden sm:flex w-7 h-7 rounded-full items-center justify-center ${
                        isDone
                          ? 'bg-success text-on-success'
                          : isActive
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface border border-outline text-on-surface-muted'
                      }`}
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        {isDone ? 'done' : s.icon}
                      </span>
                    </span>

                    <span
                      className={`font-label text-label-sm tabular-nums ${
                        isDone
                          ? 'text-on-success-soft'
                          : isActive
                          ? 'text-on-primary-soft'
                          : 'text-on-surface-muted'
                      }`}
                    >
                      <span className="hidden sm:inline">
                        {isDone ? s.timeDone : isActive ? 'در حال انجام' : s.timePending}
                      </span>
                    </span>
                  </div>

                  <span
                    className={`sm:hidden font-label text-label-md ${
                      isDone || isActive ? 'text-on-surface' : 'text-on-surface-muted'
                    }`}
                  >
                    {s.mobileTitle}
                  </span>
                  <span
                    className={`sm:hidden font-label text-label-sm tabular-nums ${
                      isDone
                        ? 'text-on-success-soft'
                        : isActive
                        ? 'text-on-primary-soft'
                        : 'text-on-surface-muted'
                    }`}
                  >
                    {isDone ? s.timeDone : isActive ? 'در حال انجام' : s.timePending}
                  </span>

                  <span
                    className={`hidden sm:block font-title text-label-lg ${
                      isDone || isActive ? 'text-on-surface' : 'text-on-surface-muted'
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className="hidden sm:block font-body text-body-sm text-on-surface-muted">{s.desc}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Route Map & Courier Card */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
          {/* Stylized Clean Route Map */}
          <div className="md:col-span-7 bg-surface border border-outline-variant rounded-md overflow-hidden flex flex-col">
            <div className="hidden md:flex px-gutter-lg py-gutter-md border-b border-outline-variant bg-surface-subtle items-center justify-between">
              <span className="font-title text-label-lg text-on-surface">
                مسیر ارسال · {order.address.area}
              </span>
              <span className="font-label text-label-sm text-on-surface-muted tabular-nums">فاصله: ۲.۴ کیلومتر</span>
            </div>
            <div className="relative h-44 md:h-56 bg-surface-canvas overflow-hidden">
              <svg
                viewBox="0 0 600 260"
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full block"
                role="img"
                aria-label={`نقشه مسیر ارسال از آشپزخانه تنور تا ${order.address.area}`}
              >
                <rect width="600" height="260" fill="#FAF7F2" />
                <path
                  d="M0 60 H600 M0 130 H600 M0 200 H600 M110 0 V260 M260 0 V260 M420 0 V260 M520 0 V260"
                  stroke="#E2E8F0"
                  strokeWidth="6"
                />
                <path d="M0 95 H600 M185 0 V260 M340 0 V260" stroke="#F1F5F9" strokeWidth="3" />
                <path
                  d="M470 70 H340 V130 H185 V185 H130"
                  fill="none"
                  stroke="#C2410C"
                  strokeWidth="4"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Kitchen Origin Marker */}
                <circle cx="470" cy="70" r="14" fill="#0F172A" />
                <circle cx="470" cy="70" r="5" fill="#FFFFFF" />
                {/* Destination Marker */}
                <circle cx="130" cy="185" r="16" fill="#C2410C" fillOpacity="0.18" />
                <circle cx="130" cy="185" r="8" fill="#C2410C" />
                <circle cx="130" cy="185" r="3" fill="#FFFFFF" />
                {/* Live Courier Marker when on route */}
                {order.currentStep >= 3 && order.currentStep < 4 && (
                  <g>
                    <circle cx={courierCoords.x} cy={courierCoords.y} r="14" fill="#15803D" fillOpacity="0.22" />
                    <circle cx={courierCoords.x} cy={courierCoords.y} r="8" fill="#15803D" />
                    <circle cx={courierCoords.x} cy={courierCoords.y} r="3" fill="#FFFFFF" />
                  </g>
                )}
              </svg>
              <div className="hidden md:block absolute top-3 right-3 px-gutter-md py-1 rounded-full bg-surface border border-outline-variant font-label text-label-sm text-on-surface">
                مبدا: آشپزخانه تنور
              </div>
              <div className="absolute bottom-2.5 md:bottom-3 left-2.5 md:left-3 px-gutter-md py-1 rounded-full bg-surface border border-primary/40 font-label text-label-sm text-primary">
                مقصد: {order.address.shortDestination}
              </div>
            </div>
          </div>

          {/* Courier & Support Info */}
          <div className="md:col-span-5 bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <h2 className="hidden md:block font-title text-title-md text-on-surface">مشخصات پیک اختصاصی</h2>
              <div className="flex items-center justify-between md:justify-start gap-gutter-md md:p-gutter-md md:rounded-sm md:bg-surface-subtle md:border md:border-outline-variant">
                <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
                  <span className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-primary-soft text-on-primary-soft flex items-center justify-center font-headline text-label-lg md:text-title-md shrink-0">
                    س‌ک
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-label-lg text-on-surface">سهراب کریمی</span>
                    <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      پیک اختصاصی تنور · امتیاز ۴.۹ ★
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowCourierCall((v) => !v);
                    setShowSupportBox(false);
                  }}
                  className="md:hidden px-gutter-md py-gutter-sm rounded-sm bg-surface-subtle border border-outline-variant text-on-surface font-label text-label-sm"
                >
                  تماس
                </button>
              </div>
              <p className="hidden md:block font-body text-body-sm text-on-surface-muted">
                سفارش با باکس عایق حرارتی حمل می‌شود. هنگام تحویل لطفاً کد چهار رقمی را به پیک اعلام فرمایید.
              </p>

              {showCourierCall && (
                <div className="p-gutter-md rounded-sm bg-primary-soft/50 border border-primary/30 flex items-center justify-between gap-2">
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-on-primary-soft">شماره تماس مستقیم پیک</span>
                    <span className="font-title text-title-md text-on-surface tabular-nums" dir="ltr">
                      ۰۹۱۲ ۳۴۵ ۶۷۸۹
                    </span>
                  </div>
                  <a
                    href="tel:09123456789"
                    className="px-gutter-md py-1.5 rounded-xs bg-primary text-on-primary font-label text-label-sm"
                  >
                    برقراری تماس
                  </a>
                </div>
              )}

              {showSupportBox && (
                <form
                  onSubmit={handleSendSupport}
                  className="p-gutter-md rounded-sm bg-surface-subtle border border-outline-variant flex flex-col gap-gutter-sm"
                >
                  {supportSent ? (
                    <span className="font-label text-label-sm text-success">
                      پیام شما به پشتیبانی تنور ارسال شد. همکاران ما تا لحظاتی دیگر با شما تماس می‌گیرند.
                    </span>
                  ) : (
                    <>
                      <input
                        type="text"
                        value={supportText}
                        onChange={(e) => setSupportText(e.target.value)}
                        placeholder="پیام خود را برای پشتیبانی بنویسید..."
                        className="w-full rounded-xs bg-surface border border-outline-variant px-gutter-sm py-1.5 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="self-start px-gutter-md py-1 rounded-xs bg-primary text-on-primary font-label text-label-sm"
                      >
                        ارسال پیام به پشتیبانی
                      </button>
                    </>
                  )}
                </form>
              )}
            </div>

            <div className="hidden md:flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <button
                type="button"
                onClick={() => {
                  setShowCourierCall((v) => !v);
                  setShowSupportBox(false);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-gutter-md py-gutter-sm rounded-sm bg-surface-subtle border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  call
                </span>
                <span>تماس با پیک</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSupportBox((v) => !v);
                  setShowCourierCall(false);
                  setSupportSent(false);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-gutter-md py-gutter-sm rounded-sm bg-surface-subtle border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  support_agent
                </span>
                <span>پشتیبانی</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Left Column: Order Receipt Summary */}
      <aside
        aria-label="رسید سفارش"
        className="w-full lg:w-[360px] shrink-0 lg:sticky lg:top-[92px] bg-surface border border-outline-variant rounded-md flex flex-col overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant bg-surface-subtle flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-on-surface">جزئیات فاکتور</h2>
          <span className="px-gutter-md py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
            {order.paymentMethod === 'cod' ? 'پرداخت در محل' : 'پرداخت‌شده'}
          </span>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md divide-y divide-outline-variant">
          {order.items.map((item, idx) => (
            <div
              key={item.dishId}
              className={`flex items-start justify-between gap-gutter-sm ${idx === 0 ? '' : 'pt-gutter-md'}`}
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-label-lg text-on-surface tabular-nums">
                  {item.title} (×{toPersianDigits(item.qty)})
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">{item.note}</span>
              </div>
              <span className="font-label text-label-md text-on-surface tabular-nums shrink-0">
                {formatToman(item.unitPrice * item.qty)}
              </span>
            </div>
          ))}
        </div>

        <div className="p-gutter-lg bg-surface-subtle border-t border-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between text-body-sm text-on-surface-muted tabular-nums">
            <span>جمع غذاها</span>
            <span>{formatToman(order.subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-body-sm text-on-surface-muted tabular-nums">
            <span>{order.orderMode === 'delivery' ? 'بسته‌بندی و پیک' : 'تحویل حضوری'}</span>
            <span>{order.orderMode === 'delivery' ? formatToman(order.deliveryFee) : 'رایگان'}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex items-center justify-between text-body-sm text-success tabular-nums">
              <span>تخفیف</span>
              <span>{formatToman(-order.discount)}</span>
            </div>
          )}
          <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant font-title text-title-md text-on-surface tabular-nums">
            <span>{order.paymentMethod === 'cod' ? 'مبلغ قابل پرداخت در محل' : 'مبلغ پرداخت‌شده'}</span>
            <span className="text-primary">{formatToman(order.totalPaid)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
};
