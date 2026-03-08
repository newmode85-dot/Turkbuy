import React, { useState } from 'react';
import {
  Package,
  Search,
  Filter,
  PlusCircle,
  ChevronRight,
} from 'lucide-react';
import { Order, OrderStatus, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS, ORDER_STATUS_ICONS, ORDER_TYPE_ICONS, ORDER_TYPE_LABELS } from '../types';

interface OrderListProps {
  orders: Order[];
  onNavigate: (page: string, data?: string) => void;
}

export const OrderList: React.FC<OrderListProps> = ({ orders, onNavigate }) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');

  const filteredOrders = orders.filter(order => {
    const matchesSearch =
      order.productName.toLowerCase().includes(search.toLowerCase()) ||
      order.storeName.toLowerCase().includes(search.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const statusFilterOptions: { value: OrderStatus | 'all'; label: string }[] = [
    { value: 'all', label: 'Все статусы' },
    { value: 'pending_review', label: '🟡 Ожидает проверки' },
    { value: 'price_confirmed', label: '🔵 Цена подтверждена' },
    { value: 'awaiting_payment', label: '🟠 Ожидает оплаты' },
    { value: 'purchased', label: '🟢 Выкуплен' },
    { value: 'preparing_shipment', label: '📦 Готовится к отправке' },
    { value: 'shipped', label: '🚚 Отправлен' },
    { value: 'delivered', label: '✅ Доставлен' },
    { value: 'cancelled', label: '❌ Отменён' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Мои заказы</h1>
          <p className="text-sm text-gray-500 mt-1">
            {orders.length} {orders.length === 1 ? 'заказ' : orders.length < 5 ? 'заказа' : 'заказов'}
          </p>
        </div>
        <button
          onClick={() => onNavigate('new-order')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25 text-sm"
        >
          <PlusCircle className="w-4 h-4" />
          Создать заказ
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Поиск по названию, магазину или номеру..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value as OrderStatus | 'all')}
              className="pl-10 pr-8 py-2.5 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm appearance-none bg-white"
            >
              {statusFilterOptions.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Orders */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {orders.length === 0 ? 'Нет заказов' : 'Ничего не найдено'}
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            {orders.length === 0
              ? 'Создайте свой первый заказ на покупку товара из Турции'
              : 'Попробуйте изменить параметры поиска'}
          </p>
          {orders.length === 0 && (
            <button
              onClick={() => onNavigate('new-order')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25"
            >
              <PlusCircle className="w-5 h-5" />
              Создать заказ
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Номер заказа
                  </th>
                  <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Название товара
                  </th>
                  <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Тип
                  </th>
                  <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Цена товара
                  </th>
                  <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Комиссия
                  </th>
                  <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Статус заказа
                  </th>
                  <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Дата
                  </th>
                  <th className="px-4 py-3.5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredOrders.map(order => (
                  <tr
                    key={order.id}
                    onClick={() => onNavigate('order-detail', order.id)}
                    className="hover:bg-red-50/30 cursor-pointer transition group"
                  >
                    <td className="px-6 py-4 text-sm font-bold text-red-500">
                      {order.orderNumber}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{order.productName}</div>
                      {order.storeName && <div className="text-xs text-gray-400 mt-0.5">{order.storeName}</div>}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 whitespace-nowrap">
                        {ORDER_TYPE_ICONS[order.orderType]} {ORDER_TYPE_LABELS[order.orderType]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-700">
                      {order.price > 0 ? `${order.price}${order.currency}` : '—'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {order.commission > 0 ? `${order.commission}${order.currency}` : '—'}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${
                          ORDER_STATUS_COLORS[order.status]
                        }`}
                      >
                        {ORDER_STATUS_ICONS[order.status]} {ORDER_STATUS_LABELS[order.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-4 py-4">
                      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-red-400 transition" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {filteredOrders.map(order => (
              <button
                key={order.id}
                onClick={() => onNavigate('order-detail', order.id)}
                className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-red-100 transition text-left group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-red-50 transition">
                    <Package className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-red-500">{order.orderNumber}</span>
                      <span className="font-semibold text-gray-900 text-sm truncate">
                        {order.productName}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mb-2">
                      {ORDER_TYPE_ICONS[order.orderType]} {ORDER_TYPE_LABELS[order.orderType]}
                      {order.storeName ? ` • ${order.storeName}` : ''}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          ORDER_STATUS_COLORS[order.status]
                        }`}
                      >
                        {ORDER_STATUS_ICONS[order.status]} {ORDER_STATUS_LABELS[order.status]}
                      </span>
                      <span className="text-xs text-gray-400">{formatDate(order.createdAt)}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    {order.price > 0 ? (
                      <>
                        <div className="text-sm font-bold text-gray-900">{order.price}{order.currency}</div>
                        <div className="text-xs text-gray-400 mt-0.5">+{order.commission}{order.currency}</div>
                      </>
                    ) : (
                      <div className="text-xs text-gray-400">Цена уточняется</div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
