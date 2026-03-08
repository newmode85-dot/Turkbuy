import React from 'react';
import {
  Package,
  Clock,
  PlusCircle,
  ArrowRight,
  CreditCard,
  ShoppingCart,
  Send,
  Pill,
  Search,
  Wallet,
} from 'lucide-react';
import { Order, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS, ORDER_STATUS_ICONS, ORDER_TYPE_ICONS, ORDER_TYPE_LABELS } from '../types';

interface DashboardProps {
  orders: Order[];
  balance: number;
  onNavigate: (page: string, data?: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ orders, balance, onNavigate }) => {
  const stats = {
    inProcessing: orders.filter(o =>
      ['pending_review', 'price_confirmed'].includes(o.status)
    ).length,
    awaitingPayment: orders.filter(o => o.status === 'awaiting_payment').length,
    purchased: orders.filter(o => o.status === 'purchased').length,
    shipped: orders.filter(o =>
      ['preparing_shipment', 'shipped'].includes(o.status)
    ).length,
  };

  const recentOrders = orders.slice(0, 5);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Личный кабинет</h1>
          <p className="text-sm text-gray-500 mt-1">
            Добро пожаловать в личный кабинет. Здесь вы можете создавать заказы, отслеживать статусы и управлять своими данными.
          </p>
        </div>
        <button
          onClick={() => onNavigate('new-order')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25 text-sm whitespace-nowrap"
        >
          <PlusCircle className="w-4 h-4" />
          Создать заказ
        </button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: 'Заказы в обработке',
            value: stats.inProcessing,
            icon: Clock,
            bg: 'bg-yellow-50',
            iconBg: 'bg-yellow-100',
            iconColor: 'text-yellow-600',
            borderColor: 'border-yellow-100',
          },
          {
            label: 'Ожидают оплаты',
            value: stats.awaitingPayment,
            icon: CreditCard,
            bg: 'bg-orange-50',
            iconBg: 'bg-orange-100',
            iconColor: 'text-orange-600',
            borderColor: 'border-orange-100',
          },
          {
            label: 'Выкупленные товары',
            value: stats.purchased,
            icon: ShoppingCart,
            bg: 'bg-green-50',
            iconBg: 'bg-green-100',
            iconColor: 'text-green-600',
            borderColor: 'border-green-100',
          },
          {
            label: 'Отправленные посылки',
            value: stats.shipped,
            icon: Send,
            bg: 'bg-blue-50',
            iconBg: 'bg-blue-100',
            iconColor: 'text-blue-600',
            borderColor: 'border-blue-100',
          },
        ].map((stat, i) => (
          <div
            key={i}
            className={`${stat.bg} rounded-2xl p-5 border ${stat.borderColor} shadow-sm hover:shadow-md transition`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${stat.iconBg} rounded-xl flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
            </div>
            <div className="text-2xl font-extrabold text-gray-900">{stat.value}</div>
            <div className="text-xs text-gray-600 mt-1 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {orders.length === 0 && (
        <div className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 rounded-2xl p-8 text-center mb-8 border border-red-100">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Добро пожаловать!</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            У вас пока нет заказов. Создайте свой первый заказ на покупку товара из Турции!
          </p>
          <button
            onClick={() => onNavigate('new-order')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25"
          >
            <PlusCircle className="w-5 h-5" />
            Создать заказ
          </button>
        </div>
      )}

      {/* Quick Actions */}
      {orders.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <button
            onClick={() => onNavigate('new-order')}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-red-100 transition text-left group"
          >
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-red-100 transition">
              <PlusCircle className="w-5 h-5 text-red-500" />
            </div>
            <h3 className="font-bold text-gray-900 text-sm">Создать заказ</h3>
            <p className="text-xs text-gray-500 mt-1">Новая заявка</p>
          </button>
          <button
            onClick={() => onNavigate('orders')}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-red-100 transition text-left group"
          >
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-orange-100 transition">
              <Package className="w-5 h-5 text-orange-500" />
            </div>
            <h3 className="font-bold text-gray-900 text-sm">Мои заказы</h3>
            <p className="text-xs text-gray-500 mt-1">Все заказы и статусы</p>
          </button>
          <button
            onClick={() => onNavigate('search-request')}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-red-100 transition text-left group"
          >
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-blue-100 transition">
              <Search className="w-5 h-5 text-blue-500" />
            </div>
            <h3 className="font-bold text-gray-900 text-sm">Поиск товара</h3>
            <p className="text-xs text-gray-500 mt-1">Не нашли? Мы поможем</p>
          </button>
          <button
            onClick={() => onNavigate('medicine-order')}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-red-100 transition text-left group"
          >
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-green-100 transition">
              <Pill className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="font-bold text-gray-900 text-sm">Лекарства</h3>
            <p className="text-xs text-gray-500 mt-1">Витамины из Турции</p>
          </button>
        </div>
      )}

      {/* Recent orders table */}
      {recentOrders.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">Последние заказы</h2>
            <button
              onClick={() => onNavigate('orders')}
              className="text-sm text-red-500 hover:text-red-600 font-medium flex items-center gap-1 transition"
            >
              Все заказы
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Номер заказа</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Название товара</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Тип</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Цена товара</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Комиссия</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Статус заказа</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Дата</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map(order => (
                  <tr
                    key={order.id}
                    onClick={() => onNavigate('order-detail', order.id)}
                    className="hover:bg-gray-50 cursor-pointer transition"
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-red-500">{order.orderNumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{order.productName}</td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                        {ORDER_TYPE_ICONS[order.orderType]} {ORDER_TYPE_LABELS[order.orderType]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{order.price}{order.currency}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{order.commission}{order.currency}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${ORDER_STATUS_COLORS[order.status]}`}>
                        {ORDER_STATUS_ICONS[order.status]} {ORDER_STATUS_LABELS[order.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{formatDate(order.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-gray-50">
            {recentOrders.map(order => (
              <button
                key={order.id}
                onClick={() => onNavigate('order-detail', order.id)}
                className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition text-left"
              >
                <div className="w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Package className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-red-500">{order.orderNumber}</span>
                    <span className="font-semibold text-gray-900 text-sm truncate">{order.productName}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${ORDER_STATUS_COLORS[order.status]}`}>
                      {ORDER_STATUS_ICONS[order.status]} {ORDER_STATUS_LABELS[order.status]}
                    </span>
                    <span className="text-xs text-gray-400">{formatDate(order.createdAt)}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-sm font-semibold text-gray-900">{order.price}{order.currency}</div>
                  <div className="text-xs text-gray-400">+{order.commission}{order.currency}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
