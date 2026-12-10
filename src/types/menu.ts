export type AppView = 'menu' | 'detail' | 'checkout' | 'tracking';

export type OrderMode = 'delivery' | 'pickup';

export type DishCategory = 'all' | 'stew' | 'burger' | 'pasta' | 'salad' | 'drink';

export interface CustomizationOption {
  id: string;
  label: string;
  priceDelta: number;
  defaultLabel?: string;
  isDefault?: boolean;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  type: 'single' | 'multi';
  required: boolean;
  options: CustomizationOption[];
}

export interface Dish {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<DishCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  prepMinutes: number;
  rating: string;
  reviewCount: number;
  calories: string;
  dietaryNote: string;
  image: string;
  badge?: {
    text: string;
    detailText?: string;
    variant: 'warning' | 'error' | 'success';
  };
  defaultNote: string;
  customizationGroups: CustomizationGroup[];
}

export interface UpsellItem {
  id: string;
  title: string;
  note: string;
  price: number;
  image: string;
}

export interface CartItem {
  dishId: string;
  title: string;
  note: string;
  unitPrice: number;
  qty: number;
  selectedSingle: Record<string, string>;
  selectedMulti: Record<string, string[]>;
  customNote: string;
}

export interface DeliveryAddress {
  id: string;
  label: string;
  area: string;
  fullAddress: string;
  shortDestination: string;
  recipientName: string;
  recipientPhone: string;
}

export type DeliverySlot = 'asap' | 'scheduled';
export type PaymentMethod = 'online' | 'wallet' | 'cod';

export interface ActiveOrder {
  orderNumber: string;
  handoffCode: string;
  placedAt: string;
  prepTime?: string;
  dispatchTime?: string;
  etaTime?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  totalPaid: number;
  orderMode: OrderMode;
  address: DeliveryAddress;
  deliverySlot: DeliverySlot;
  paymentMethod: PaymentMethod;
  orderNote: string;
  currentStep: 1 | 2 | 3 | 4;
}
