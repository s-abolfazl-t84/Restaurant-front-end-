import { CartItem, DeliveryAddress, Dish, DishCategory, UpsellItem } from '../types/menu';

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrA86y6FJNyblVp5NjIw7MNSQUufwa65cF9WnePofyoa5M68jeWZZTGE2qbUHvqGBJVtmRc_7Q4PxGIrAshnhn1J2smAkIzJXIKDO30AdTh3q3aZWB3UeBAyqtAr9hPkXYGV26tQ-pWEbBwhVUxct5P25fSj9zeoYLY9WZd4aUI3Tvc33kB_cVVEuyNLcgiel9ZIsOQZkzBpKbK4MXEXhOW5hEQCPezv6acd0zeMZRQpyumwCojpuOBfHgtXyw';

export const DELIVERY_FEE = 45000;
export const WALLET_BALANCE = 420000;

export function toPersianDigits(input: string | number): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input).replace(/\d/g, (d) => persianDigits[Number(d)]);
}

export function formatToman(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = abs.toLocaleString('en-US');
  return `${amount < 0 ? '-' : ''}${toPersianDigits(formatted)} تومان`;
}

export const CATEGORIES: { id: DishCategory; label: string }[] = [
  { id: 'all', label: 'همه آیتم‌ها' },
  { id: 'stew', label: 'پلو و خورشت' },
  { id: 'burger', label: 'برگر و ساندویچ' },
  { id: 'pasta', label: 'پاستا و گریل' },
  { id: 'salad', label: 'پیش‌غذا و سالاد' },
  { id: 'drink', label: 'نوشیدنی و دسر' },
];

export const DISHES: Dish[] = [
  {
    id: 'koobideh',
    title: 'چلوکباب کوبیده زعفرانی مخصوص',
    shortTitle: 'چلوکباب کوبیده زعفرانی',
    category: 'stew',
    categoryLabel: 'پلو و خورشت',
    shortDescription: 'دو سیخ گوشت گوسفندی تازه، برنج ایرانی، گوجه کبابی، سماق و ریحان',
    fullDescription:
      'دو سیخ کباب کوبیده دست‌ساز از گوشت تازه راسته و قلوه‌گاه گوسفندی (۲۶۰ گرم)، مزه‌دارشده با پیاز رنده‌شده و زعفران دم‌کرده قائنات، همراه با برنج هاشمی درجه یک گیلان، گوجه‌فرنگی کبابی، سماق قرمز و ریحان تازه.',
    price: 485000,
    prepMinutes: 25,
    rating: '۴.۹',
    reviewCount: 340,
    calories: '۷۸۰ کیلوکالری',
    dietaryNote: 'بدون گلوتن',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBpQ2BuuHNpwYpHX47z8Ubmj5LsAH3UY4jdkvIfvqTvqrD2tkgK93oRn5y3H7LSh_W3gGqrCg-Rq3Q9laPxapCWH1D1biuEIrmR8Duw8aUWKQhDv9GyO5uXZBeTSv8W5UFVDoW0YhcoAZdVhXqYYr2aJun3YQG3hXA6bAp9s40mThdhTeZgtaY_vGokwJqX9OOl0J-LaL9kAMAissEycw_SCfsxBMKxZfJKORdI6tZUmzC3jJSXIQ',
    badge: {
      text: 'پرفروش',
      detailText: 'پرفروش‌ترین غذای امروز',
      variant: 'warning',
    },
    defaultNote: 'برنج ایرانی · سماق و ریحان جدا',
    customizationGroups: [
      {
        id: 'rice_type',
        title: 'انتخاب نوع برنج و سرو',
        type: 'single',
        required: true,
        options: [
          {
            id: 'irani',
            label: 'برنج ایرانی هاشمی با کره حیوانی',
            priceDelta: 0,
            defaultLabel: 'پیش‌فرض',
            isDefault: true,
          },
          {
            id: 'tahdig',
            label: 'چلو با ته‌دیگ زعفرانی اضافه',
            priceDelta: 35000,
          },
          {
            id: 'sangak',
            label: 'سرو با دو عدد نان سنگک تازه (بدون برنج)',
            priceDelta: -40000,
          },
        ],
      },
      {
        id: 'sides',
        title: 'مخلفات و دورچین همراه',
        type: 'multi',
        required: false,
        options: [
          {
            id: 'sumac_basil',
            label: 'سماق و ریحان بنفش بسته‌بندی جدا',
            priceDelta: 0,
            isDefault: true,
          },
          {
            id: 'zeytoon',
            label: 'زیتون پرورده گیلانی (۱۵۰ گرم)',
            priceDelta: 65000,
          },
          {
            id: 'mast_mousir',
            label: 'ماست موسیر دست‌ساز',
            priceDelta: 48000,
          },
        ],
      },
    ],
  },
  {
    id: 'burger',
    title: 'برگر ذغالی دوبل با پنیر چدار',
    shortTitle: 'برگر ذغالی دوبل',
    category: 'burger',
    categoryLabel: 'برگر و ساندویچ',
    shortDescription: 'دو برگر دست‌ساز ذغالی، چدار کهنه، پیاز کاراملی و سیب‌زمینی سرخ‌کرده',
    fullDescription:
      'دو عدد برگر ۱۵۰ گرمی گوشت گوساله تازه گریل‌شده روی آتش ذغال با دو ورق پنیر چدار انگلیسی، پیاز کاراملی شده، خیارشور خانگی و سس مخصوص تنور در نان بریوش تازه، همراه با سیب‌زمینی سرخ‌کرده.',
    price: 395000,
    prepMinutes: 22,
    rating: '۴.۸',
    reviewCount: 215,
    calories: '۸۶۰ کیلوکالری',
    dietaryNote: 'گریل ذغالی',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDEvCmPmc8NGavDzBuXEHO7gS8zvyRH0EePok6GK9gAEXMMAxA3HOG7XoXjEvDOC_cN0b2JlFhdRMwnfOo3bjwZ7MWf-dTzChqyDUp9bD-y6LfHb1g5e-klroy4Ndv-MoBWZLxE661tl0Bw7_ax7glySdXT2rWWnegyXAKk7gZpJq8xkcRDyV3ajL-Uay_o4twYjRt0lLqxWwYOBnV1XwY4DIkB0oA0KE1qylqISdZEQYFE4iU',
    badge: {
      text: 'تند ملایم',
      detailText: 'سس دودی و فلفل هالوپینو',
      variant: 'error',
    },
    defaultNote: 'بدون پیاز · سیب‌زمینی اضافه',
    customizationGroups: [
      {
        id: 'bun_cook',
        title: 'انتخاب نان و درجه پخت',
        type: 'single',
        required: true,
        options: [
          {
            id: 'brioche_well',
            label: 'نان بریوش کره‌ای · پخت کامل',
            priceDelta: 0,
            defaultLabel: 'پیش‌فرض',
            isDefault: true,
          },
          {
            id: 'brioche_medium',
            label: 'نان بریوش کره‌ای · آبدار (مدیوم)',
            priceDelta: 0,
          },
          {
            id: 'sesame_double',
            label: 'نان کنجدی تنوری با پنیر اضافه',
            priceDelta: 30000,
          },
        ],
      },
      {
        id: 'burger_extras',
        title: 'مخلفات و سس‌های اضافه',
        type: 'multi',
        required: false,
        options: [
          {
            id: 'extra_fries',
            label: 'سیب‌زمینی سرخ‌کرده اضافه',
            priceDelta: 0,
            isDefault: true,
          },
          {
            id: 'bacon',
            label: 'بیکن دودی گوساله گریل‌شده',
            priceDelta: 55000,
          },
          {
            id: 'jalapeno_sauce',
            label: 'سس هالوپینو و پنیر دیپ جدا',
            priceDelta: 32000,
          },
        ],
      },
    ],
  },
  {
    id: 'alfredo',
    title: 'پاستا آلفردو مرغ و قارچ گریل‌شده',
    shortTitle: 'پاستا آلفردو مرغ و قارچ',
    category: 'pasta',
    categoryLabel: 'پاستا و گریل',
    shortDescription: 'فتوچینی تازه، فیله مرغ گریل، قارچ تفت‌داده، سس خامه و پارمسان',
    fullDescription:
      'پاستای فتوچینی ایتالیایی پخته‌شده در سس خامه تازه و سیر رشته‌شده با فیله مرغ مزه‌دار شده روی گریل، قارچ ورقه‌ای تفت‌داده شده در کره، جعفری تازه و پنیر پارمسان رنده‌شده.',
    price: 375000,
    prepMinutes: 20,
    rating: '۴.۷',
    reviewCount: 168,
    calories: '۷۲۰ کیلوکالری',
    dietaryNote: 'سرو گرم',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDQvDajr3aEYayTFGneZDfEzWPMWOOb-i0DgP4GboW6BsDe0TV-kGcnjx2srq4ceFQB8gJEprtcMHAWb0tOwwLfvfGRd3H5-fx1QluY2GUXgFBVq5uc36btwCcqE_CJnCARjM7eK6DNjI1PBJDnKHhIbAnpdpEuNOybF8wvA2pS9h-UlIITDtj3rfIfrRlQ4pm8DAUCkUH1_Mnn3tr3p_mQNUAy7QxGUz6DnPFRjCdLi4Ob74o',
    defaultNote: 'پنیر پارمسان اضافه · جعفری تازه',
    customizationGroups: [
      {
        id: 'pasta_sauce',
        title: 'نوع پاستا و غلظت سس',
        type: 'single',
        required: true,
        options: [
          {
            id: 'fettuccine_classic',
            label: 'فتوچینی کلاسیک با سس خامه غلیظ',
            priceDelta: 0,
            defaultLabel: 'پیش‌فرض',
            isDefault: true,
          },
          {
            id: 'penne_spicy',
            label: 'پاستا پنه با سس آلفردو و فلفل پول‌بیبر',
            priceDelta: 0,
          },
          {
            id: 'extra_chicken',
            label: 'فتوچینی با فیله مرغ گریل دو برابر',
            priceDelta: 75000,
          },
        ],
      },
      {
        id: 'pasta_extras',
        title: 'مخلفات همراه پاستا',
        type: 'multi',
        required: false,
        options: [
          {
            id: 'parmesan_cup',
            label: 'پنیر پارمسان بسته‌بندی جدا',
            priceDelta: 0,
            isDefault: true,
          },
          {
            id: 'garlic_bread',
            label: 'دو تکه نان سیر تنوری داغ',
            priceDelta: 45000,
          },
        ],
      },
    ],
  },
  {
    id: 'gheymeh',
    title: 'خورشت قیمه بادمجان با سیب‌زمینی خلالی',
    shortTitle: 'خورشت قیمه بادمجان',
    category: 'stew',
    categoryLabel: 'پلو و خورشت',
    shortDescription: 'لپه و گوشت گوسفندی، بادمجان سرخ‌شده، خلال ترد و برنج زعفرانی',
    fullDescription:
      'خورشت قیمه جاافتاده با گوشت گوسفندی، لپه ریز، لیموعمانی بندری و دارچین معطر، همراه با دو تکه بادمجان سرخ‌شده، سیب‌زمینی خلالی ترد دست‌ساز و یک پرس کامل برنج ایرانی زعفرانی.',
    price: 365000,
    prepMinutes: 30,
    rating: '۴.۹',
    reviewCount: 289,
    calories: '۷۱۰ کیلوکالری',
    dietaryNote: 'پخت آرام ۶ ساعته',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrABg0iCvyHge43hYKNzzAwXnSx3RNL9MmYwqadPU3pqCP_NQCaSFaZWRa4wtbdYhkz-UbmnR9qyzekpy0JPtnrCmaWxIerEUFFFyGarj3GL2DYQ3Wi1hf9CtVLaL4JB4yZKwvhFuParSgBfm-Z1evBBbMBNj2VXkDlin0tLlhqtD9yPZ5yGEeaGU_Od1fsCDQmpzC-BHB46UWqaxAdnX6-PZv8I_y4tuQQBOvK4aHqr_93UNRw',
    badge: {
      text: 'پرفروش',
      detailText: 'انتخاب محبوب ناهار',
      variant: 'warning',
    },
    defaultNote: 'برنج زعفرانی · خلال سیب‌زمینی جدا',
    customizationGroups: [
      {
        id: 'gheymeh_rice',
        title: 'انتخاب برنج و ته‌دیگ',
        type: 'single',
        required: true,
        options: [
          {
            id: 'irani_rice',
            label: 'برنج ایرانی هاشمی زعفرانی',
            priceDelta: 0,
            defaultLabel: 'پیش‌فرض',
            isDefault: true,
          },
          {
            id: 'tahdig_potato',
            label: 'چلو با ته‌دیگ سیب‌زمینی طلایی',
            priceDelta: 35000,
          },
        ],
      },
      {
        id: 'gheymeh_sides',
        title: 'مخلفات سنتی کنار خورشت',
        type: 'multi',
        required: false,
        options: [
          {
            id: 'extra_khalal',
            label: 'سیب‌زمینی خلالی ترد بسته‌بندی جدا',
            priceDelta: 0,
            isDefault: true,
          },
          {
            id: 'torshi_lite',
            label: 'ترشی لیته خانگی',
            priceDelta: 38000,
          },
          {
            id: 'sabzi',
            label: 'سبزی خوردن تازه شسته‌شده',
            priceDelta: 42000,
          },
        ],
      },
    ],
  },
  {
    id: 'caesar',
    title: 'سالاد سزار گریل با سس مخصوص',
    shortTitle: 'سالاد سزار گریل',
    category: 'salad',
    categoryLabel: 'پیش‌غذا و سالاد',
    shortDescription: 'کاهو رسمی تازه، فیله مرغ گریل، نان کروتان سیر، پارمسان و سس دست‌ساز',
    fullDescription:
      'برگ‌های ترد کاهو رسمی شسته‌شده همراه با فیله مرغ مزه‌دار شده و گریل روی ذغال، نان تست برشته‌شده با کره و سیر، گوجه گیلاسی، پنیر پارمسان کهنه و سس سزار دست‌ساز در ظرف جداگانه.',
    price: 295000,
    prepMinutes: 15,
    rating: '۴.۸',
    reviewCount: 142,
    calories: '۴۳۰ کیلوکالری',
    dietaryNote: 'سس بسته‌بندی جدا',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD7rw28ql53B2wU-wxy4V_weZEcRUphbKZaRRgZv9C87AbuL1FbPPJxWIs8eK_MPKzZMxm5xrnCPnBMup9R6JjsP7TkFpIieRi-ZQWKx0zCrghmBGJkZCfMpPQgiowFLeNPR9vXPKrN3PD4gDbF2ZsLePQI_fozhR3Mu3vBI9H1xdVV3llDUGL6Gd0LFYwO2Sxi-8St2cxAt4uR6zv7DgRkKwQ6Pd2ZYFNL-bFH15gFqnABrgA',
    defaultNote: 'سس سزار جدا · بدون آنچوی',
    customizationGroups: [
      {
        id: 'caesar_protein',
        title: 'انتخاب پروتئین سالاد',
        type: 'single',
        required: true,
        options: [
          {
            id: 'grilled_chicken',
            label: 'فیله مرغ گریل‌شده روی ذغال',
            priceDelta: 0,
            defaultLabel: 'پیش‌فرض',
            isDefault: true,
          },
          {
            id: 'crispy_chicken',
            label: 'فیله مرغ سوخاری ترد',
            priceDelta: 25000,
          },
        ],
      },
      {
        id: 'caesar_extras',
        title: 'افزودنی‌های سالاد',
        type: 'multi',
        required: false,
        options: [
          {
            id: 'separate_sauce',
            label: 'ارسال سس سزار در ظرف جداگانه',
            priceDelta: 0,
            isDefault: true,
          },
          {
            id: 'extra_crouton',
            label: 'نان کروتان سیر اضافه',
            priceDelta: 22000,
          },
        ],
      },
    ],
  },
  {
    id: 'lemonade',
    title: 'لیموناد نعناع تازه و یخ',
    shortTitle: 'لیموناد نعناع تازه',
    category: 'drink',
    categoryLabel: 'نوشیدنی و دسر',
    shortDescription: 'عصاره لیموترش تازه، برگ نعناع معطر، شربت نیشکر و یخ خردشده',
    fullDescription:
      'نوشیدنی خنک و طبیعی تهیه‌شده از آب لیموترش تازه، برگ نعناع معطر باغی، شربت نیشکر ملایم و آب گازدار خنک در بطری شیشه‌ای دربسته با یخ جداگانه.',
    price: 95000,
    prepMinutes: 10,
    rating: '۴.۹',
    reviewCount: 194,
    calories: '۱۱۵ کیلوکالری',
    dietaryNote: '۱۰۰٪ طبیعی و گیاهی',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCghMfrOsbEUUcHJBcutXJTB-vkPLtkHFpvDaWyHmZHxUPXgIsB-vM7GQEaTEUEeiTeo7KNi-sbBhtIJPonsmCP2q9fAagT5kVfis4CoD58kfRFv7QixApyNjTb1x5WZ5osmXElb9Dgu_fsAzRfYDTDdGzeUiV5R48mugJ6hLlbSW9KqlyZjwcRmcFhg6NZT4UvImmfsgmNzzxkEgLBOCoBfnce2rkUgW2zbawIIWZKUhRkN920hA',
    badge: {
      text: 'گیاهی',
      detailText: 'کاملاً طبیعی بدون اسانس',
      variant: 'success',
    },
    defaultNote: 'شیرینی متعادل · نعناع تازه',
    customizationGroups: [
      {
        id: 'lemonade_sweetness',
        title: 'میزان شیرینی و یخ',
        type: 'single',
        required: true,
        options: [
          {
            id: 'balanced',
            label: 'شیرینی متعادل با یخ خردشده',
            priceDelta: 0,
            defaultLabel: 'پیش‌فرض',
            isDefault: true,
          },
          {
            id: 'less_sugar',
            label: 'کم‌شیرین و ملس',
            priceDelta: 0,
          },
        ],
      },
      {
        id: 'lemonade_addons',
        title: 'طعم‌دهنده‌های اضافه',
        type: 'multi',
        required: false,
        options: [
          {
            id: 'chia',
            label: 'دانه چیا و تخم شربتی',
            priceDelta: 18000,
          },
          {
            id: 'ginger',
            label: 'عصاره زنجبیل تازه',
            priceDelta: 15000,
          },
        ],
      },
    ],
  },
];

export const UPSELL_ITEMS: UpsellItem[] = [
  {
    id: 'zeytoon',
    title: 'زیتون پرورده گیلانی',
    note: 'مخلفات کنار غذا',
    price: 65000,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAkhAy3y6chjAfelJZNo4kYgnrhRaJ4D0x3L2SaaQHu7FfP-sxLRkjjiHI2V8nAhv03gq_lzW9Nk34dWwqAIvd_ExtuF53YQ2Dlb0kGGXUvNRHRvob77VgnsLHIGN7uZQyaD3g9wMrXDVOO30ScMOpKe8uAINW2QgbYcPOsKV01jIjrTrR5j5TCqYOjkwLun9UsZCoFNCDUnTJo6e5lkHPigWtJ8WMgDsIFdwamARofHHO3nDu7',
  },
  {
    id: 'doogh',
    title: 'دوغ محلی نعناع',
    note: 'مخلفات کنار غذا',
    price: 45000,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB7Gew-UMo2eshBSIZ_zofPWLFtOHON3frHE32Gh1lcQ5114d8-kKj0lO2J6_QWC1bZAlsOm1eQGBay-yHw4deWJiFYNYPUmMhFN1myUHUYZnyVnUM5ZrTKEiq6vb1kKmImhmP4uU7oCKgvKHiL05IfSBi0oCfvzHcqLz02ErW8ZqAmFGvFvQ3fteWB3nN17cPuoEIcp-khUFX89nZZUPDMqzcEmxLs9HzxmN1IeLF4V9Qi6A',
  },
];

export const INITIAL_ADDRESSES: DeliveryAddress[] = [
  {
    id: 'home',
    label: 'منزل · شهرک شهدای ایرانیت',
    area: 'تهران، شهرک شهدای ایرانیت',
    fullAddress: 'تهران، شهرک شهدای ایرانیت، خیابان بهارستان، پلاک ۱۴، طبقه سوم، واحد ۳',
    shortDestination: 'خیابان بهارستان، پلاک ۱۴',
    recipientName: 'سارا محمدی',
    recipientPhone: '۰۹۱۲۰۰۰۰۰۰۰',
  },
  {
    id: 'work',
    label: 'محل کار · میدان ونک',
    area: 'تهران، میدان ونک',
    fullAddress: 'تهران، میدان ونک، خیابان گاندی جنوبی، کوچه دوازدهم، پلاک ۸، واحد ۴',
    shortDestination: 'میدان ونک، خیابان گاندی',
    recipientName: 'سارا محمدی',
    recipientPhone: '۰۹۱۲۰۰۰۰۰۰۰',
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    dishId: 'koobideh',
    title: 'چلوکباب کوبیده زعفرانی',
    note: 'برنج ایرانی · سماق و ریحان جدا',
    unitPrice: 485000,
    qty: 1,
    selectedSingle: { rice_type: 'irani' },
    selectedMulti: { sides: ['sumac_basil'] },
    customNote: 'برنج ایرانی · سماق و ریحان جدا',
  },
  {
    dishId: 'burger',
    title: 'برگر ذغالی دوبل',
    note: 'بدون پیاز · سیب‌زمینی اضافه',
    unitPrice: 395000,
    qty: 2,
    selectedSingle: { bun_cook: 'brioche_well' },
    selectedMulti: { burger_extras: ['extra_fries'] },
    customNote: 'بدون پیاز · سیب‌زمینی اضافه',
  },
];
