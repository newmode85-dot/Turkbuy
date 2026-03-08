import React, { useState } from 'react';
import {
  ArrowLeft,
  Package,
  ExternalLink,
  Ruler,
  Palette,
  Hash,
  MessageSquare,
  Calendar,
  Store,
  XCircle,
  CheckCircle2,
  Clock,
  Truck,
  Box,
  ShoppingCart,
  Search,
  CreditCard,
  Camera,
  Receipt,
  MapPin,
  Send,
  Paperclip,
  RefreshCw,
  FileText,
  Pill,
  Tag,
  Edit3,
  DollarSign,
  Image,
} from 'lucide-react';
import {
  Order,
  OrderStatus,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_COLORS,
  ORDER_STATUS_ICONS,
  ORDER_TYPE_LABELS,
  ORDER_TYPE_ICONS,
  DELIVERY_METHOD_LABELS,
  URGENCY_LABELS,
  MEDICINE_FORM_LABELS,
  MedicineForm,
  DeliveryMethod,
} from '../types';

interface OrderDetailProps {
  order: Order;
  onBack: () => void;
  onCancel: (orderId: string) => void;
  onConfirmCalculation: (orderId: string) => void;
  onReorder: (order: Order) => void;
  onSendMessage: (orderId: string, text: string) => void;
  onNavigate: (page: string, data?: string) => void;
}

const statusSteps: { status: OrderStatus; icon: React.ElementType; label: string }[] = [
  { status: 'pending_review', icon: Clock, label: 'Ожидает проверки' },
  { status: 'price_confirmed', icon: Search, label: 'Цена подтверждена' },
  { status: 'awaiting_payment', icon: CreditCard, label: 'Ожидает оплаты' },
  { status: 'purchased', icon: ShoppingCart, label: 'Выкуплен' },
  { status: 'preparing_shipment', icon: Box, label: 'Готовится к отправке' },
  { status: 'shipped', icon: Truck, label: 'Отправлен' },
  { status: 'delivered', icon: CheckCircle2, label: 'Доставлен' },
];

export const OrderDetail: React.FC<OrderDetailProps> = ({
  order,
  onBack,
  onCancel,
  onConfirmCalculation,
  onReorder,
  onSendMessage,
  onNavigate,
}) => {
  const [messageText, setMessageText] = useState('');

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatShortDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const currentStepIndex = statusSteps.findIndex(s => s.status === order.status);
  const isCancelled = order.status === 'cancelled';
  const isDelivered = order.status === 'delivered';
  const canCancel = ['pending_review', 'price_confirmed'].includes(order.status);
  const isMedicine = order.orderType === 'medicine';
  const hasCalculationMessage = (order.messages || []).some(m => m.isCalculation);
  const showConfirmButtons = hasCalculationMessage && !order.calculationConfirmed && order.status !== 'cancelled';

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    onSendMessage(order.id, messageText);
    setMessageText('');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition mb-6 text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Назад к заказам
      </button>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl flex items-center justify-center flex-shrink-0 border border-red-100">
              <Package className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-gray-900">Детали заказа</h1>
              <p className="text-sm text-gray-500 mt-1">
                Заказ {order.orderNumber} • {order.productName}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                  {ORDER_TYPE_ICONS[order.orderType]} {ORDER_TYPE_LABELS[order.orderType]}
                </span>
                {order.urgency === 'urgent' && (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-orange-100 text-orange-700">
                    ⚡ {URGENCY_LABELS[order.urgency]}
                  </span>
                )}
                {order.deliveryMethod && (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                    🚚 {DELIVERY_METHOD_LABELS[order.deliveryMethod as DeliveryMethod]}
                  </span>
                )}
              </div>
            </div>
          </div>
          <span
            className={`text-sm font-medium px-3 py-1.5 rounded-full flex-shrink-0 ${
              ORDER_STATUS_COLORS[order.status]
            }`}
          >
            {ORDER_STATUS_ICONS[order.status]} {ORDER_STATUS_LABELS[order.status]}
          </span>
        </div>
      </div>

      {/* Status block */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-2">Статус заказа</h2>
        <p className="text-sm text-gray-500 mb-6">
          Текущий статус:{' '}
          <span className="font-semibold text-gray-700">
            {ORDER_STATUS_ICONS[order.status]} {ORDER_STATUS_LABELS[order.status]}
          </span>
        </p>

        {!isCancelled && (
          <div className="relative">
            {/* Desktop */}
            <div className="hidden sm:flex items-center justify-between">
              {statusSteps.map((step, i) => {
                const isActive = i <= currentStepIndex;
                const isCurrent = i === currentStepIndex;
                return (
                  <div key={step.status} className="flex flex-col items-center relative z-10 flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
                        isCurrent
                          ? 'bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-lg shadow-red-500/30'
                          : isActive
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      <step.icon className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-[10px] mt-2 font-medium text-center leading-tight max-w-[70px] ${
                        isActive ? 'text-gray-900' : 'text-gray-400'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="hidden sm:block absolute top-5 left-[7%] right-[7%] h-0.5 bg-gray-100 -translate-y-1/2">
              <div
                className="h-full bg-green-500 transition-all duration-500 rounded-full"
                style={{
                  width: `${currentStepIndex >= 0 ? (currentStepIndex / (statusSteps.length - 1)) * 100 : 0}%`,
                }}
              />
            </div>

            {/* Mobile */}
            <div className="sm:hidden space-y-3">
              {statusSteps.map((step, i) => {
                const isActive = i <= currentStepIndex;
                const isCurrent = i === currentStepIndex;
                return (
                  <div key={step.status} className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isCurrent
                          ? 'bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-lg shadow-red-500/30'
                          : isActive
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      <step.icon className="w-3.5 h-3.5" />
                    </div>
                    <span className={`text-sm font-medium ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>
                      {step.label}
                    </span>
                    {isCurrent && (
                      <span className="text-xs text-red-500 font-medium ml-auto">Текущий</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {isCancelled && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-start gap-3">
            <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-700">Заказ отменён</p>
              <p className="text-sm text-red-600 mt-1">Этот заказ был отменён. Вы можете создать новый заказ.</p>
            </div>
          </div>
        )}
      </div>

      {/* Product / Medicine info */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          {isMedicine ? <Pill className="w-5 h-5 text-red-500" /> : <Package className="w-5 h-5 text-red-500" />}
          {isMedicine ? 'Информация о лекарстве' : 'Информация о товаре'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
            {isMedicine ? <Pill className="w-5 h-5 text-red-400 mt-0.5" /> : <Package className="w-5 h-5 text-red-400 mt-0.5" />}
            <div>
              <p className="text-xs text-gray-500">{isMedicine ? 'Название лекарства' : 'Название товара'}</p>
              <p className="text-sm font-semibold text-gray-900">{order.productName}</p>
            </div>
          </div>

          {order.storeName && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <Store className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Магазин</p>
                <p className="text-sm font-semibold text-gray-900">{order.storeName}</p>
              </div>
            </div>
          )}

          {order.productUrl && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <ExternalLink className="w-5 h-5 text-red-400 mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs text-gray-500">Ссылка на товар</p>
                <a
                  href={order.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-red-500 hover:text-red-600 truncate block"
                >
                  Открыть товар ↗
                </a>
              </div>
            </div>
          )}

          {order.brand && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <Tag className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Бренд</p>
                <p className="text-sm font-semibold text-gray-900">{order.brand}</p>
              </div>
            </div>
          )}

          {isMedicine && order.dosage && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <FileText className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Дозировка</p>
                <p className="text-sm font-semibold text-gray-900">{order.dosage}</p>
              </div>
            </div>
          )}

          {isMedicine && order.medicineForm && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <Pill className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Форма выпуска</p>
                <p className="text-sm font-semibold text-gray-900">{MEDICINE_FORM_LABELS[order.medicineForm as MedicineForm]}</p>
              </div>
            </div>
          )}

          {order.size && order.size !== '-' && !isMedicine && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <Ruler className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Размер / модель</p>
                <p className="text-sm font-semibold text-gray-900">{order.size}</p>
              </div>
            </div>
          )}

          {order.color && !isMedicine && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <Palette className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Цвет</p>
                <p className="text-sm font-semibold text-gray-900">{order.color}</p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
            <Hash className="w-5 h-5 text-red-400 mt-0.5" />
            <div>
              <p className="text-xs text-gray-500">{isMedicine ? 'Количество упаковок' : 'Количество'}</p>
              <p className="text-sm font-semibold text-gray-900">
                {isMedicine ? order.packagesCount : order.quantity} {isMedicine ? 'уп.' : 'шт.'}
              </p>
            </div>
          </div>

          {order.maxPrice && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <DollarSign className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Цена товара</p>
                <p className="text-sm font-semibold text-gray-900">{order.maxPrice} {order.currency || '₺'}</p>
              </div>
            </div>
          )}
        </div>

        {order.comment && (
          <div className="mt-4 flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
            <MessageSquare className="w-5 h-5 text-red-400 mt-0.5" />
            <div>
              <p className="text-xs text-gray-500">Комментарий</p>
              <p className="text-sm text-gray-900 mt-1">{order.comment}</p>
            </div>
          </div>
        )}
      </div>

      {/* Pricing */}
      {order.price > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h2 className="font-bold text-gray-900 mb-4">Стоимость</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600">Цена товара</span>
              <span className="text-sm font-semibold text-gray-900">{order.price}{order.currency}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600">Комиссия сервиса</span>
              <span className="text-sm font-semibold text-gray-900">{order.commission}{order.currency}</span>
            </div>
            <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-900">Итоговая сумма</span>
              <span className="text-lg font-extrabold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                {order.totalAmount}{order.currency}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Uploaded images */}
      {order.images && order.images.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Image className="w-4 h-4 text-red-500" />
            Фото товара
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {order.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Фото ${i + 1}`}
                className="w-full h-32 object-cover rounded-xl border border-gray-200"
              />
            ))}
          </div>
        </div>
      )}

      {/* Medicine photos */}
      {isMedicine && (order.packagePhotoUrl || order.prescriptionPhotoUrl) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          {order.packagePhotoUrl && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Image className="w-4 h-4 text-red-500" />
                Фото упаковки
              </h2>
              <img src={order.packagePhotoUrl} alt="Упаковка" className="w-full h-48 object-contain rounded-xl border border-gray-200" />
            </div>
          )}
          {order.prescriptionPhotoUrl && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-red-500" />
                Фото рецепта
              </h2>
              <img src={order.prescriptionPhotoUrl} alt="Рецепт" className="w-full h-48 object-contain rounded-xl border border-gray-200" />
            </div>
          )}
        </div>
      )}

      {/* Admin photos — purchase & receipt */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Camera className="w-4 h-4 text-red-500" />
            Фото товара после выкупа
          </h2>
          {order.purchasePhotoUrl ? (
            <img src={order.purchasePhotoUrl} alt="Фото товара" className="w-full h-48 object-cover rounded-xl border border-gray-200" />
          ) : (
            <div className="w-full h-48 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center">
              <Camera className="w-8 h-8 text-gray-300 mb-2" />
              <p className="text-xs text-gray-400 font-medium">Фото будет добавлено после выкупа</p>
            </div>
          )}
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-red-500" />
            Фото чека
          </h2>
          {order.receiptPhotoUrl ? (
            <img src={order.receiptPhotoUrl} alt="Фото чека" className="w-full h-48 object-cover rounded-xl border border-gray-200" />
          ) : (
            <div className="w-full h-48 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center">
              <Receipt className="w-8 h-8 text-gray-300 mb-2" />
              <p className="text-xs text-gray-400 font-medium">Чек будет добавлен после выкупа</p>
            </div>
          )}
        </div>
      </div>

      {/* Shipping info */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Truck className="w-4 h-4 text-red-500" />
          Информация о доставке
        </h2>

        <div className="space-y-3">
          {/* Delivery method */}
          {order.deliveryMethod && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <Truck className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Способ доставки</p>
                <p className="text-sm font-semibold text-gray-900">
                  {DELIVERY_METHOD_LABELS[order.deliveryMethod as DeliveryMethod] || order.deliveryMethod}
                </p>
              </div>
            </div>
          )}

          {/* CDEK Office Address */}
          {order.cdekCity && order.cdekStreet && (
            <div className="flex items-start gap-3 p-3 bg-red-50 rounded-xl border border-red-100">
              <MapPin className="w-5 h-5 text-red-500 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Офис СДЭК</p>
                <p className="text-sm font-bold text-gray-900">
                  г. {order.cdekCity}, {order.cdekStreet}, {order.cdekHouse}
                </p>
                {(order.cdekBuilding || order.cdekOffice) && (
                  <p className="text-xs text-gray-600 mt-0.5">
                    {[order.cdekBuilding, order.cdekOffice].filter(Boolean).join(', ')}
                  </p>
                )}
                {order.cdekBranchNumber && (
                  <p className="text-[10px] text-gray-400 mt-1 font-mono">
                    Отделение №{order.cdekBranchNumber}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Tracking info */}
          {order.trackingNumber && order.deliveryService ? (
            <>
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
                <MapPin className="w-5 h-5 text-green-500 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Служба доставки</p>
                  <p className="text-sm font-semibold text-gray-900">{order.deliveryService}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <Truck className="w-5 h-5 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Трек-номер</p>
                  <p className="text-sm font-bold text-blue-600">{order.trackingNumber}</p>
                </div>
              </div>
            </>
          ) : (
            !order.cdekCity && (
              <div className="bg-gray-50 rounded-xl p-6 text-center border-2 border-dashed border-gray-200">
                <Truck className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-400 font-medium">Информация о доставке появится после отправки</p>
              </div>
            )
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-red-500" />
          Сообщения по заказу
        </h2>

        {(!order.messages || order.messages.length === 0) ? (
          <div className="bg-gray-50 rounded-xl p-6 text-center border-2 border-dashed border-gray-200 mb-4">
            <MessageSquare className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-400 font-medium">Пока нет сообщений</p>
            <p className="text-xs text-gray-400 mt-1">Оператор свяжется с вами после проверки заказа</p>
          </div>
        ) : (
          <div className="space-y-4 mb-4 max-h-[500px] overflow-y-auto pr-1">
            {order.messages.map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-4 ${
                    msg.sender === 'user'
                      ? 'bg-red-50 border border-red-100'
                      : msg.isCalculation
                      ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200'
                      : 'bg-gray-50 border border-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold ${msg.sender === 'user' ? 'text-red-600' : 'text-blue-600'}`}>
                      {msg.senderName}
                    </span>
                    <span className="text-xs text-gray-400">{formatShortDate(msg.createdAt)}</span>
                  </div>
                  <p className="text-sm text-gray-800">{msg.text}</p>

                  {/* Attachments */}
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {msg.attachments.map((att, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-white rounded-lg p-2 border border-gray-200">
                          <Paperclip className="w-4 h-4 text-gray-400" />
                          <span className="text-xs text-gray-700 font-medium truncate">{att.name}</span>
                          {msg.isCalculation && (
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full ml-auto font-medium">
                              📎 Расчёт заказа
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Calculation confirm buttons */}
                  {msg.isCalculation && showConfirmButtons && (
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => onConfirmCalculation(order.id)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-xs font-semibold rounded-xl transition shadow-sm"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Подтвердить заказ
                      </button>
                      <button
                        onClick={() => onNavigate('new-order', order.id)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-xl transition"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Изменить заказ
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Message input */}
        {!isCancelled && (
          <div className="flex gap-2">
            <input
              type="text"
              value={messageText}
              onChange={e => setMessageText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
              placeholder="Напишите сообщение..."
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
            />
            <button
              onClick={handleSendMessage}
              disabled={!messageText.trim()}
              className="px-4 py-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold rounded-xl transition shadow-sm disabled:shadow-none"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* File history */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Paperclip className="w-4 h-4 text-red-500" />
          Файлы заказа
        </h2>
        <div className="space-y-2">
          {order.images && order.images.length > 0 && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <Image className="w-5 h-5 text-red-400" />
              <span className="text-sm text-gray-700">Фото товара — {order.images.length} шт.</span>
            </div>
          )}
          {order.purchasePhotoUrl && (
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
              <Camera className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-700">Фото товара после выкупа</span>
            </div>
          )}
          {order.receiptPhotoUrl && (
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
              <Receipt className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-gray-700">Фото чека</span>
            </div>
          )}
          {(order.messages || []).filter(m => m.attachments.length > 0).map((m, i) => (
            m.attachments.map((att, j) => (
              <div key={`${i}-${j}`} className="flex items-center gap-3 p-3 bg-indigo-50 rounded-xl">
                <FileText className="w-5 h-5 text-indigo-500" />
                <span className="text-sm text-gray-700">{att.name}</span>
              </div>
            ))
          ))}
          {order.trackingNumber && (
            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
              <Truck className="w-5 h-5 text-purple-500" />
              <span className="text-sm text-gray-700">
                Трек-номер: {order.deliveryService} — {order.trackingNumber}
              </span>
            </div>
          )}
          {isMedicine && order.packagePhotoUrl && (
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
              <Image className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-700">Фото упаковки лекарства</span>
            </div>
          )}
          {isMedicine && order.prescriptionPhotoUrl && (
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl">
              <FileText className="w-5 h-5 text-orange-500" />
              <span className="text-sm text-gray-700">Фото рецепта</span>
            </div>
          )}
          {!order.images?.length && !order.purchasePhotoUrl && !order.receiptPhotoUrl && !order.trackingNumber && !(order.messages || []).some(m => m.attachments.length > 0) && (
            <div className="text-center py-4">
              <p className="text-sm text-gray-400">Пока нет файлов</p>
            </div>
          )}
        </div>
      </div>

      {/* Dates */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-4">Даты</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
            <Calendar className="w-5 h-5 text-red-400 mt-0.5" />
            <div>
              <p className="text-xs text-gray-500">Дата создания</p>
              <p className="text-sm font-semibold text-gray-900">{formatDate(order.createdAt)}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
            <Calendar className="w-5 h-5 text-red-400 mt-0.5" />
            <div>
              <p className="text-xs text-gray-500">Последнее обновление</p>
              <p className="text-sm font-semibold text-gray-900">{formatDate(order.updatedAt)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-bold text-gray-900 mb-4">Действия</h2>
        <div className="flex flex-wrap gap-3">
          {canCancel && (
            <button
              onClick={() => {
                if (confirm('Вы уверены, что хотите отменить заказ?')) {
                  onCancel(order.id);
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-xl transition text-sm border border-red-100"
            >
              <XCircle className="w-4 h-4" />
              Отменить заказ
            </button>
          )}

          {(isDelivered || isCancelled) && (
            <button
              onClick={() => onReorder(order)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition text-sm shadow-lg shadow-red-500/25"
            >
              <RefreshCw className="w-4 h-4" />
              Повторить заказ
            </button>
          )}

          {showConfirmButtons && (
            <>
              <button
                onClick={() => onConfirmCalculation(order.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-xl transition text-sm shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                Подтвердить заказ
              </button>
              <button
                onClick={() => onNavigate('new-order')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition text-sm"
              >
                <Edit3 className="w-4 h-4" />
                Изменить заказ
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
