import { User, Order, OrderStatus, OrderType, DeliveryMethod, Urgency, MedicineForm, OrderMessage, Payment, PaymentMethod, PaymentStatus, PaymentCurrency } from './types';

const USERS_KEY = 'turkbuy_users';
const CURRENT_USER_KEY = 'turkbuy_current_user';
const ORDERS_KEY = 'turkbuy_orders';
const PAYMENTS_KEY = 'turkbuy_payments';

let orderCounter = 1250;

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function generateOrderNumber(): string {
  orderCounter++;
  return `#${orderCounter}`;
}

// Seed test user
export function seedTestUser(): void {
  const users = getUsers();
  const testEmail = 'demo@turkbuy.ru';
  if (users.find(u => u.email === testEmail)) return;

  const testUser: User = {
    id: 'test-user-001',
    name: 'Иван Петров',
    firstName: 'Иван',
    lastName: 'Петров',
    patronymic: 'Сергеевич',
    avatar: '',
    email: testEmail,
    phone: '+7 (999) 123-45-67',
    whatsapp: '+7 (999) 123-45-67',
    telegram: '@ivan_petrov',
    vk: 'ivan.petrov',
    balance: 5000,
    deliveryType: 'cdek_pickup',
    address: '',
    profileCdekCity: 'Москва',
    profileCdekStreet: 'ул. Арбат',
    profileCdekHouse: 'д. 12',
    profileCdekBuilding: 'стр. 1',
    profileCdekOffice: '',
    profileCdekBranchNumber: 'MSK-001',
    password: 'demo123',
    createdAt: new Date().toISOString(),
  };
  users.push(testUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Users
export function getUsers(): User[] {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveUsers(users: User[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function registerUser(name: string, email: string, phone: string, password: string): User | string {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return 'Пользователь с таким email уже существует';
  }
  const user: User = {
    id: generateId(),
    name,
    firstName: name.split(' ')[0] || name,
    lastName: name.split(' ')[1] || '',
    patronymic: '',
    avatar: '',
    email,
    phone,
    whatsapp: phone,
    telegram: '',
    vk: '',
    balance: 0,
    deliveryType: '',
    address: '',
    profileCdekCity: '',
    profileCdekStreet: '',
    profileCdekHouse: '',
    profileCdekBuilding: '',
    profileCdekOffice: '',
    profileCdekBranchNumber: '',
    password,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  saveUsers(users);
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  return user;
}

export function loginUser(email: string, password: string): User | string {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return 'Неверный email или пароль';
  }
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  return user;
}

export function getCurrentUser(): User | null {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  return data ? JSON.parse(data) : null;
}

export function logoutUser(): void {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function updateUser(user: User): void {
  const users = getUsers();
  const index = users.findIndex(u => u.id === user.id);
  if (index !== -1) {
    users[index] = user;
    saveUsers(users);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  }
}

// Orders
export function getOrders(): Order[] {
  const data = localStorage.getItem(ORDERS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveOrders(orders: Order[]): void {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function getUserOrders(userId: string): Order[] {
  return getOrders()
    .filter(o => o.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getOrderById(orderId: string): Order | undefined {
  return getOrders().find(o => o.id === orderId);
}

export interface CreateOrderData {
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
  comment: string;
  deliveryMethod: DeliveryMethod | '';
  urgency: Urgency;
  // Medicine
  medicineName: string;
  dosage: string;
  packagesCount: number;
  medicineForm: MedicineForm | '';
  // Images
  images: string[];
  prescriptionPhotoUrl: string;
  packagePhotoUrl: string;
  // CDEK адрес (ручной ввод)
  cdekCity?: string;
  cdekStreet?: string;
  cdekHouse?: string;
  cdekBuilding?: string;
  cdekOffice?: string;
  cdekBranchNumber?: string;
}

export function createOrder(userId: string, data: CreateOrderData): Order {
  const orders = getOrders();
  const commission = data.price > 0 ? Math.round(data.price * 0.1) : 0;
  const order: Order = {
    id: generateId(),
    orderNumber: generateOrderNumber(),
    userId,
    orderType: data.orderType,
    productUrl: data.productUrl,
    productName: data.productName || data.medicineName || 'Без названия',
    storeName: data.storeName,
    brand: data.brand,
    size: data.size,
    color: data.color,
    quantity: data.quantity || data.packagesCount || 1,
    maxPrice: data.maxPrice,
    price: data.price,
    currency: data.currency || '₺',
    commission,
    totalAmount: data.price + commission,
    comment: data.comment,
    status: 'pending_review',
    deliveryMethod: data.deliveryMethod,
    urgency: data.urgency,
    medicineName: data.medicineName,
    dosage: data.dosage,
    packagesCount: data.packagesCount,
    medicineForm: data.medicineForm,
    images: data.images,
    prescriptionPhotoUrl: data.prescriptionPhotoUrl,
    packagePhotoUrl: data.packagePhotoUrl,
    messages: [],
    calculationConfirmed: false,
    // CDEK адрес
    cdekCity: data.cdekCity,
    cdekStreet: data.cdekStreet,
    cdekHouse: data.cdekHouse,
    cdekBuilding: data.cdekBuilding,
    cdekOffice: data.cdekOffice,
    cdekBranchNumber: data.cdekBranchNumber,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  orders.push(order);
  saveOrders(orders);
  return order;
}

export function updateOrderStatus(orderId: string, status: OrderStatus): void {
  const orders = getOrders();
  const index = orders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    orders[index].status = status;
    orders[index].updatedAt = new Date().toISOString();
    saveOrders(orders);
  }
}

export function confirmOrderCalculation(orderId: string): void {
  const orders = getOrders();
  const index = orders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    orders[index].calculationConfirmed = true;
    orders[index].status = 'awaiting_payment';
    orders[index].updatedAt = new Date().toISOString();
    saveOrders(orders);
  }
}

export function addMessageToOrder(orderId: string, message: Omit<OrderMessage, 'id' | 'createdAt'>): void {
  const orders = getOrders();
  const index = orders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    const newMessage: OrderMessage = {
      ...message,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    if (!orders[index].messages) orders[index].messages = [];
    orders[index].messages.push(newMessage);
    orders[index].updatedAt = new Date().toISOString();
    saveOrders(orders);
  }
}

export function cancelOrder(orderId: string): void {
  updateOrderStatus(orderId, 'cancelled');
}

export function reorderFromExisting(userId: string, sourceOrder: Order): Order {
  const data: CreateOrderData = {
    orderType: sourceOrder.orderType,
    productUrl: sourceOrder.productUrl,
    productName: sourceOrder.productName,
    storeName: sourceOrder.storeName,
    brand: sourceOrder.brand,
    size: sourceOrder.size,
    color: sourceOrder.color,
    quantity: sourceOrder.quantity,
    maxPrice: sourceOrder.maxPrice,
    price: sourceOrder.price,
    currency: sourceOrder.currency || '₺',
    comment: sourceOrder.comment,
    deliveryMethod: sourceOrder.deliveryMethod,
    urgency: sourceOrder.urgency || 'normal',
    medicineName: sourceOrder.medicineName,
    dosage: sourceOrder.dosage,
    packagesCount: sourceOrder.packagesCount,
    medicineForm: sourceOrder.medicineForm,
    images: sourceOrder.images || [],
    prescriptionPhotoUrl: sourceOrder.prescriptionPhotoUrl || '',
    packagePhotoUrl: sourceOrder.packagePhotoUrl || '',
    cdekCity: sourceOrder.cdekCity,
    cdekStreet: sourceOrder.cdekStreet,
    cdekHouse: sourceOrder.cdekHouse,
    cdekBuilding: sourceOrder.cdekBuilding,
    cdekOffice: sourceOrder.cdekOffice,
    cdekBranchNumber: sourceOrder.cdekBranchNumber,
  };
  return createOrder(userId, data);
}

function makeDefaultOrder(): Omit<Order, 'id' | 'orderNumber' | 'userId' | 'createdAt' | 'updatedAt'> {
  return {
    orderType: 'link_purchase',
    productUrl: '',
    productName: '',
    storeName: '',
    brand: '',
    size: '',
    color: '',
    quantity: 1,
    maxPrice: '',
    price: 0,
    currency: '₺',
    commission: 0,
    totalAmount: 0,
    comment: '',
    status: 'pending_review',
    deliveryMethod: 'cdek_pvz',
    urgency: 'normal',
    medicineName: '',
    dosage: '',
    packagesCount: 1,
    medicineForm: '',
    images: [],
    prescriptionPhotoUrl: '',
    packagePhotoUrl: '',
    messages: [],
    calculationConfirmed: false,
  };
}

export function seedDemoOrders(userId: string): void {
  const existing = getUserOrders(userId);
  if (existing.length > 0) return;

  const defaults = makeDefaultOrder();

  const demoOrders: Partial<Order>[] = [
    {
      orderNumber: '#1254',
      orderType: 'link_purchase',
      productUrl: 'https://www.trendyol.com/zara/kurtka-p-123456',
      productName: 'Куртка Zara',
      storeName: 'Trendyol',
      brand: 'Zara',
      size: 'M',
      color: 'Чёрный',
      quantity: 1,
      price: 3500,
      currency: '₺',
      commission: 350,
      totalAmount: 3850,
      comment: 'Оригинал, пожалуйста проверьте',
      status: 'pending_review' as OrderStatus,
      deliveryMethod: 'cdek_pvz' as const,
      urgency: 'normal' as const,
      cdekCity: 'Москва',
      cdekStreet: 'ул. Арбат',
      cdekHouse: 'д. 12',
      cdekBuilding: 'стр. 1',
      cdekOffice: '',
      cdekBranchNumber: 'MSK-E1',
      messages: [
        {
          id: 'msg-1',
          orderId: '',
          sender: 'admin' as const,
          senderName: 'Оператор Айше',
          text: 'Здравствуйте! Мы получили ваш заказ. Проверяем наличие и цену товара.',
          attachments: [],
          isCalculation: false,
          createdAt: new Date(2026, 2, 8, 14, 30).toISOString(),
        },
      ],
      createdAt: new Date(2026, 2, 8).toISOString(),
    },
    {
      orderNumber: '#1253',
      orderType: 'link_purchase',
      productUrl: 'https://www.hepsiburada.com/nike/krossovki-p-789',
      productName: 'Кроссовки Nike',
      storeName: 'Hepsiburada',
      brand: 'Nike',
      size: '42',
      color: 'Белый',
      quantity: 1,
      price: 95,
      currency: '$',
      commission: 10,
      totalAmount: 105,
      comment: '',
      status: 'purchased' as OrderStatus,
      deliveryMethod: 'cdek_pvz' as const,
      urgency: 'normal' as const,
      cdekCity: 'Москва',
      cdekStreet: 'ул. Тверская',
      cdekHouse: 'д. 25',
      cdekBuilding: '',
      cdekOffice: 'оф. 3',
      cdekBranchNumber: 'MSK-E2',
      trackingNumber: '123456789',
      deliveryService: 'СДЭК',
      calculationConfirmed: true,
      messages: [
        {
          id: 'msg-2',
          orderId: '',
          sender: 'admin' as const,
          senderName: 'Оператор Айше',
          text: 'Товар найден и выкуплен. Прикрепляю расчёт заказа.',
          attachments: [
            { name: 'raschet_zakaza_1253.jpg', url: '', type: 'document' as const },
          ],
          isCalculation: true,
          createdAt: new Date(2026, 2, 7, 16, 0).toISOString(),
        },
        {
          id: 'msg-3',
          orderId: '',
          sender: 'user' as const,
          senderName: 'Иван Петров',
          text: 'Отлично, спасибо! Подтверждаю заказ.',
          attachments: [],
          isCalculation: false,
          createdAt: new Date(2026, 2, 7, 18, 0).toISOString(),
        },
      ],
      createdAt: new Date(2026, 2, 7).toISOString(),
    },
    {
      orderNumber: '#1252',
      orderType: 'link_purchase',
      productUrl: 'https://www.lcwaikiki.com.tr/sumka-mango-p-456',
      productName: 'Сумка Mango',
      storeName: 'LC Waikiki',
      brand: 'Mango',
      size: '-',
      color: 'Бежевый',
      quantity: 1,
      price: 60,
      currency: '€',
      commission: 8,
      totalAmount: 68,
      comment: '',
      status: 'shipped' as OrderStatus,
      deliveryMethod: 'cdek_courier' as const,
      urgency: 'normal' as const,
      trackingNumber: '987654321',
      deliveryService: 'СДЭК',
      calculationConfirmed: true,
      createdAt: new Date(2026, 2, 5).toISOString(),
    },
    {
      orderNumber: '#1251',
      orderType: 'wholesale',
      productUrl: 'https://www.trendyol.com/adidas/futbolka-p-111',
      productName: 'Футболка Adidas',
      storeName: 'Trendyol',
      brand: 'Adidas',
      size: 'L',
      color: 'Синий',
      quantity: 50,
      price: 2250,
      currency: '$',
      commission: 225,
      totalAmount: 2475,
      comment: 'Оптовая партия для магазина',
      status: 'awaiting_payment' as OrderStatus,
      deliveryMethod: 'cargo' as const,
      urgency: 'normal' as const,
      messages: [
        {
          id: 'msg-4',
          orderId: '',
          sender: 'admin' as const,
          senderName: 'Оператор Мехмет',
          text: 'Добрый день! Рассчитали ваш оптовый заказ. Итого: 2475€ с комиссией. Прикрепляю файл расчёта.',
          attachments: [
            { name: 'raschet_zakaza_1251.jpg', url: '', type: 'document' as const },
          ],
          isCalculation: true,
          createdAt: new Date(2026, 2, 6, 11, 0).toISOString(),
        },
      ],
      createdAt: new Date(2026, 2, 6).toISOString(),
    },
    {
      orderNumber: '#1250',
      orderType: 'medicine',
      productUrl: '',
      productName: 'Xarelto (Ривароксабан)',
      storeName: 'Аптека Турция',
      brand: 'Bayer',
      size: '',
      color: '',
      quantity: 3,
      price: 5400,
      currency: '₺',
      commission: 540,
      totalAmount: 5940,
      comment: 'Нужно 3 упаковки',
      status: 'delivered' as OrderStatus,
      deliveryMethod: 'cdek_pvz' as const,
      urgency: 'urgent' as const,
      medicineName: 'Xarelto',
      dosage: '20 mg',
      packagesCount: 3,
      medicineForm: 'tablets' as const,
      cdekCity: 'Москва',
      cdekStreet: 'ул. Бауманская',
      cdekHouse: 'д. 33/2',
      cdekBuilding: '',
      cdekOffice: '',
      cdekBranchNumber: 'MSK-E4',
      trackingNumber: '555666777',
      deliveryService: 'СДЭК',
      calculationConfirmed: true,
      createdAt: new Date(2026, 1, 20).toISOString(),
    },
  ];

  const orders = getOrders();
  demoOrders.forEach(d => {
    const id = generateId() + Math.random().toString(36).substr(2, 3);
    const created = d.createdAt || new Date().toISOString();
    orders.push({
      ...defaults,
      ...d,
      id,
      userId,
      createdAt: created,
      updatedAt: created,
      messages: (d.messages || []).map(m => ({ ...m, orderId: id })),
    } as Order);
  });
  saveOrders(orders);
}

// ============================================================
// Payments
// ============================================================

export function getPayments(): Payment[] {
  const data = localStorage.getItem(PAYMENTS_KEY);
  return data ? JSON.parse(data) : [];
}

function savePayments(payments: Payment[]): void {
  localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments));
}

export function getUserPayments(userId: string): Payment[] {
  return getPayments()
    .filter(p => p.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function createPayment(
  userId: string,
  amount: number,
  currency: PaymentCurrency,
  method: PaymentMethod,
  receiptUrl?: string
): Payment {
  const payments = getPayments();
  const payment: Payment = {
    id: generateId(),
    userId,
    amount,
    currency,
    method,
    status: receiptUrl ? 'awaiting_verification' : 'awaiting_payment',
    receiptUrl,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  payments.push(payment);
  savePayments(payments);
  return payment;
}

export function confirmPaymentByUser(paymentId: string, receiptUrl?: string): void {
  const payments = getPayments();
  const idx = payments.findIndex(p => p.id === paymentId);
  if (idx !== -1) {
    payments[idx].status = 'awaiting_verification';
    if (receiptUrl) payments[idx].receiptUrl = receiptUrl;
    payments[idx].updatedAt = new Date().toISOString();
    savePayments(payments);
  }
}

export function adminConfirmPayment(paymentId: string): void {
  const payments = getPayments();
  const idx = payments.findIndex(p => p.id === paymentId);
  if (idx !== -1) {
    payments[idx].status = 'completed' as PaymentStatus;
    payments[idx].updatedAt = new Date().toISOString();
    savePayments(payments);
    // Update user balance
    const users = getUsers();
    const userIdx = users.findIndex(u => u.id === payments[idx].userId);
    if (userIdx !== -1) {
      users[userIdx].balance = (users[userIdx].balance || 0) + payments[idx].amount;
      saveUsers(users);
      const currentUser = getCurrentUser();
      if (currentUser && currentUser.id === users[userIdx].id) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(users[userIdx]));
      }
    }
  }
}

export function seedDemoPayments(userId: string): void {
  const existing = getUserPayments(userId);
  if (existing.length > 0) return;

  const demoPayments: Partial<Payment>[] = [
    {
      amount: 5000,
      currency: 'RUB' as PaymentCurrency,
      method: 'sbp' as PaymentMethod,
      status: 'completed' as PaymentStatus,
      createdAt: new Date(2026, 2, 1).toISOString(),
      updatedAt: new Date(2026, 2, 1).toISOString(),
    },
    {
      amount: 120,
      currency: 'USDT' as PaymentCurrency,
      method: 'crypto' as PaymentMethod,
      status: 'awaiting_verification' as PaymentStatus,
      createdAt: new Date(2026, 2, 7).toISOString(),
      updatedAt: new Date(2026, 2, 7).toISOString(),
    },
    {
      amount: 10000,
      currency: 'RUB' as PaymentCurrency,
      method: 'card' as PaymentMethod,
      status: 'completed' as PaymentStatus,
      createdAt: new Date(2026, 1, 15).toISOString(),
      updatedAt: new Date(2026, 1, 15).toISOString(),
    },
  ];

  const payments = getPayments();
  demoPayments.forEach(d => {
    payments.push({
      id: generateId(),
      userId,
      amount: d.amount || 0,
      currency: d.currency || 'RUB',
      method: d.method || 'sbp',
      status: d.status || 'awaiting_payment',
      createdAt: d.createdAt || new Date().toISOString(),
      updatedAt: d.updatedAt || new Date().toISOString(),
    });
  });
  savePayments(payments);
}
