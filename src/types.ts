export type DeliveryType = 'cdek_pickup' | 'cdek_door' | 'cargo' | 'courier_moscow';

export const DELIVERY_TYPE_LABELS: Record<DeliveryType, string> = {
  cdek_pickup: 'Пункт выдачи СДЭК',
  cdek_door: 'СДЭК до двери',
  cargo: 'Карго',
  courier_moscow: 'Курьер до Москвы',
};

// CDEK address fields are now manual text inputs (no static list)

// ============================================================
// User
// ============================================================

export interface User {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  patronymic: string;
  avatar: string;
  email: string;
  phone: string;
  whatsapp: string;
  telegram: string;
  vk: string;
  balance: number;
  deliveryType: DeliveryType | '';
  address: string;
  // Ручной ввод адреса СДЭК
  profileCdekCity: string;
  profileCdekStreet: string;
  profileCdekHouse: string;
  profileCdekBuilding: string;
  profileCdekOffice: string;
  profileCdekBranchNumber: string;
  password: string;
  createdAt: string;
}

// ============================================================
// Order Types
// ============================================================

export type OrderType =
  | 'link_purchase'
  | 'photo_purchase'
  | 'product_search'
  | 'medicine'
  | 'wholesale'
  | 'other';

export const ORDER_TYPE_LABELS: Record<OrderType, string> = {
  link_purchase: 'Покупка по ссылке',
  photo_purchase: 'Покупка по фото',
  product_search: 'Поиск товара',
  medicine: 'Лекарства / витамины',
  wholesale: 'Оптовый заказ',
  other: 'Другое',
};

export const ORDER_TYPE_ICONS: Record<OrderType, string> = {
  link_purchase: '🔗',
  photo_purchase: '📷',
  product_search: '🔍',
  medicine: '💊',
  wholesale: '📦',
  other: '📋',
};

export type DeliveryMethod = 'cdek_pvz' | 'cdek_courier' | 'cargo' | 'courier_moscow';

export const DELIVERY_METHOD_LABELS: Record<DeliveryMethod, string> = {
  cdek_pvz: 'СДЭК (Пункт выдачи)',
  cdek_courier: 'СДЭК (Курьер)',
  cargo: 'Карго',
  courier_moscow: 'Курьер до Москвы',
};

export type Urgency = 'normal' | 'urgent';

export const URGENCY_LABELS: Record<Urgency, string> = {
  normal: 'Обычный заказ',
  urgent: 'Срочный заказ',
};

export type MedicineForm = 'tablets' | 'capsules' | 'ampoules' | 'cream' | 'other';

export const MEDICINE_FORM_LABELS: Record<MedicineForm, string> = {
  tablets: 'Таблетки',
  capsules: 'Капсулы',
  ampoules: 'Ампулы',
  cream: 'Крем',
  other: 'Другое',
};

// ============================================================
// Order Messages
// ============================================================

export interface OrderMessage {
  id: string;
  orderId: string;
  sender: 'admin' | 'user';
  senderName: string;
  text: string;
  attachments: OrderAttachment[];
  isCalculation: boolean;
  createdAt: string;
}

export interface OrderAttachment {
  name: string;
  url: string;
  type: 'image' | 'document';
}

// ============================================================
// Order
// ============================================================

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  orderType: OrderType;
  productUrl: string;
  productName: string;
  storeName: string;
  brand: string;
  size: string;
  color: string;
  quantity: number;
  maxPrice: string;
  price: number;
  currency: string;
  commission: number;
  totalAmount: number;
  comment: string;
  status: OrderStatus;
  deliveryMethod: DeliveryMethod | '';
  urgency: Urgency;
  // Medicine fields
  medicineName: string;
  dosage: string;
  packagesCount: number;
  medicineForm: MedicineForm | '';
  // Images
  images: string[];
  prescriptionPhotoUrl: string;
  packagePhotoUrl: string;
  // Admin-side
  purchasePhotoUrl?: string;
  receiptPhotoUrl?: string;
  trackingNumber?: string;
  deliveryService?: string;
  messages: OrderMessage[];
  calculationConfirmed: boolean;
  // CDEK адрес (ручной ввод)
  cdekCity?: string;
  cdekStreet?: string;
  cdekHouse?: string;
  cdekBuilding?: string;
  cdekOffice?: string;
  cdekBranchNumber?: string;
  // Dates
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus =
  | 'pending_review'
  | 'price_confirmed'
  | 'awaiting_payment'
  | 'purchased'
  | 'preparing_shipment'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending_review: 'Ожидает проверки',
  price_confirmed: 'Цена подтверждена',
  awaiting_payment: 'Ожидает оплаты',
  purchased: 'Выкуплен',
  preparing_shipment: 'Готовится к отправке',
  shipped: 'Отправлен',
  delivered: 'Доставлен',
  cancelled: 'Отменён',
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pending_review: 'bg-yellow-100 text-yellow-800',
  price_confirmed: 'bg-blue-100 text-blue-800',
  awaiting_payment: 'bg-orange-100 text-orange-800',
  purchased: 'bg-green-100 text-green-800',
  preparing_shipment: 'bg-purple-100 text-purple-800',
  shipped: 'bg-indigo-100 text-indigo-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-800',
};

export const ORDER_STATUS_ICONS: Record<OrderStatus, string> = {
  pending_review: '🟡',
  price_confirmed: '🔵',
  awaiting_payment: '🟠',
  purchased: '🟢',
  preparing_shipment: '📦',
  shipped: '🚚',
  delivered: '✅',
  cancelled: '❌',
};

// ============================================================
// Payment System
// ============================================================

export type PaymentMethod =
  | 'yoomoney'
  | 'sbp'
  | 'card'
  | 'crypto'
  | 'foreign_transfer';

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  yoomoney: 'ЮMoney',
  sbp: 'СБП',
  card: 'Банковская карта',
  crypto: 'Криптовалюта',
  foreign_transfer: 'Зарубежный перевод',
};

export type PaymentStatus =
  | 'awaiting_payment'
  | 'awaiting_verification'
  | 'completed'
  | 'rejected';

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  awaiting_payment: 'Ожидает оплаты',
  awaiting_verification: 'Ожидает проверки',
  completed: 'Зачислено',
  rejected: 'Отклонено',
};

export const PAYMENT_STATUS_COLORS: Record<PaymentStatus, string> = {
  awaiting_payment: 'bg-yellow-100 text-yellow-800',
  awaiting_verification: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
};

export const PAYMENT_STATUS_ICONS: Record<PaymentStatus, string> = {
  awaiting_payment: '🟡',
  awaiting_verification: '🔵',
  completed: '✅',
  rejected: '❌',
};

export type PaymentCurrency = 'RUB' | 'USD' | 'EUR' | 'USDT';

export const PAYMENT_CURRENCY_LABELS: Record<PaymentCurrency, string> = {
  RUB: '₽ Рубли',
  USD: '$ Доллары',
  EUR: '€ Евро',
  USDT: 'USDT',
};

export const PAYMENT_CURRENCY_SYMBOLS: Record<PaymentCurrency, string> = {
  RUB: '₽',
  USD: '$',
  EUR: '€',
  USDT: 'USDT',
};

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: PaymentCurrency;
  method: PaymentMethod;
  status: PaymentStatus;
  receiptUrl?: string;
  adminComment?: string;
  createdAt: string;
  updatedAt: string;
}

export type Page =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'new-order'
  | 'orders'
  | 'order-detail'
  | 'profile'
  | 'product-search'
  | 'search-request'
  | 'medicine-order'
  | 'balance';
