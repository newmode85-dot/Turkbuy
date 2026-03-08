import React, { useState, useEffect } from 'react';
import {
  Wallet,
  ArrowLeft,
  CreditCard,
  Smartphone,
  Bitcoin,
  Globe,
  Banknote,
  CheckCircle2,
  Upload,
  Copy,
  Clock,
  ArrowUpRight,
  Shield,
  AlertCircle,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  Payment,
  PaymentMethod,
  PaymentCurrency,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS,
  PAYMENT_STATUS_COLORS,
  PAYMENT_STATUS_ICONS,
  PAYMENT_CURRENCY_SYMBOLS,
} from '../types';
import { getUserPayments, createPayment, confirmPaymentByUser } from '../store';

interface BalanceProps {
  userId: string;
  balance: number;
  onBalanceUpdate: () => void;
}

type BalanceView = 'overview' | 'amount' | 'method' | 'instructions';

const PAYMENT_METHODS: {
  id: PaymentMethod;
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  bgColor: string;
}[] = [
  {
    id: 'yoomoney',
    icon: Wallet,
    title: 'ЮMoney',
    description: 'Оплата через кошелёк ЮMoney (Яндекс Деньги)',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    id: 'sbp',
    icon: Smartphone,
    title: 'Перевод через СБП',
    description: 'Быстрый перевод через банковское приложение',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    id: 'card',
    icon: CreditCard,
    title: 'Банковская карта',
    description: 'Оплата картой Visa, MasterCard, МИР',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    id: 'crypto',
    icon: Bitcoin,
    title: 'Криптовалюта',
    description: 'USDT (TRC20), BTC и другие криптовалюты',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    id: 'foreign_transfer',
    icon: Globe,
    title: 'Зарубежный перевод',
    description: 'Перевод на зарубежные банковские реквизиты',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
];

const CURRENCIES: { id: PaymentCurrency; label: string; symbol: string }[] = [
  { id: 'RUB', label: 'Рубли', symbol: '₽' },
  { id: 'USD', label: 'Доллары', symbol: '$' },
  { id: 'EUR', label: 'Евро', symbol: '€' },
  { id: 'USDT', label: 'USDT', symbol: 'USDT' },
];

const QUICK_AMOUNTS: Record<PaymentCurrency, number[]> = {
  RUB: [2000, 5000, 10000, 20000, 50000],
  USD: [50, 100, 200, 500, 1000],
  EUR: [50, 100, 200, 500, 1000],
  USDT: [50, 100, 200, 500, 1000],
};

export const Balance: React.FC<BalanceProps> = ({ userId, balance, onBalanceUpdate }) => {
  const [view, setView] = useState<BalanceView>('overview');
  const [payments, setPayments] = useState<Payment[]>([]);
  const [amount, setAmount] = useState<string>('');
  const [currency, setCurrency] = useState<PaymentCurrency>('RUB');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [receiptFile, setReceiptFile] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [createdPaymentId, setCreatedPaymentId] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setPayments(getUserPayments(userId));
  }, [userId]);

  const refreshPayments = () => {
    setPayments(getUserPayments(userId));
    onBalanceUpdate();
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

  const formatTime = (dateStr: string) =>
    new Date(dateStr).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('Файл слишком большой. Максимум 5 МБ');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setReceiptFile(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleCreatePayment = () => {
    if (!selectedMethod || !amount || parseFloat(amount) <= 0) return;
    const payment = createPayment(userId, parseFloat(amount), currency, selectedMethod);
    setCreatedPaymentId(payment.id);
    setView('instructions');
  };

  const handleConfirmPayment = () => {
    if (!createdPaymentId) return;
    confirmPaymentByUser(createdPaymentId, receiptFile || undefined);
    setPaymentConfirmed(true);
    setShowSuccess(true);
    refreshPayments();
    setTimeout(() => {
      setShowSuccess(false);
      resetForm();
      setView('overview');
    }, 3000);
  };

  const resetForm = () => {
    setAmount('');
    setCurrency('RUB');
    setSelectedMethod(null);
    setReceiptFile('');
    setPaymentConfirmed(false);
    setCreatedPaymentId(null);
  };

  const goBack = () => {
    if (view === 'instructions') setView('method');
    else if (view === 'method') setView('amount');
    else if (view === 'amount') { resetForm(); setView('overview'); }
    else setView('overview');
  };

  const completedPayments = payments.filter(p => p.status === 'completed');
  const pendingPayments = payments.filter(p => p.status === 'awaiting_verification' || p.status === 'awaiting_payment');
  const totalDeposited = completedPayments.filter(p => p.currency === 'RUB').reduce((s, p) => s + p.amount, 0);

  // =============================================
  // SUCCESS OVERLAY
  // =============================================
  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-50 bg-white/90 backdrop-blur-sm flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Платёж отправлен!</h2>
          <p className="text-gray-500 max-w-sm mx-auto">
            Ваш платёж ожидает проверки. После подтверждения администратором средства будут зачислены на баланс.
          </p>
        </div>
      </div>
    );
  }

  // =============================================
  // OVERVIEW
  // =============================================
  if (view === 'overview') {
    return (
      <div>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-gray-900">Баланс</h1>
          <p className="text-sm text-gray-500 mt-1">Управление балансом и пополнение счёта</p>
        </div>

        {/* Balance Card */}
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 sm:p-8 mb-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-red-500/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-orange-500/10 to-transparent rounded-full translate-y-1/2 -translate-x-1/4" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm text-white/70 font-medium">Ваш баланс</span>
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold mb-1">
              {balance.toLocaleString('ru-RU')} <span className="text-2xl sm:text-3xl text-white/60">₽</span>
            </div>
            <p className="text-white/40 text-sm mb-6">Доступно для оплаты заказов</p>
            <button
              onClick={() => setView('amount')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/30 text-sm"
            >
              <ArrowUpRight className="w-4 h-4" />
              Пополнить баланс
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
              </div>
              <span className="text-sm text-gray-500 font-medium">Всего пополнено</span>
            </div>
            <div className="text-2xl font-extrabold text-gray-900">{totalDeposited.toLocaleString('ru-RU')} ₽</div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
                <Clock className="w-4 h-4 text-blue-500" />
              </div>
              <span className="text-sm text-gray-500 font-medium">На проверке</span>
            </div>
            <div className="text-2xl font-extrabold text-gray-900">{pendingPayments.length}</div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 bg-orange-50 rounded-xl flex items-center justify-center">
                <Banknote className="w-4 h-4 text-orange-500" />
              </div>
              <span className="text-sm text-gray-500 font-medium">Операций</span>
            </div>
            <div className="text-2xl font-extrabold text-gray-900">{payments.length}</div>
          </div>
        </div>

        {/* Payment History */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">История платежей</h2>
          </div>

          {payments.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Banknote className="w-7 h-7 text-gray-400" />
              </div>
              <p className="text-gray-500 text-sm mb-4">У вас пока нет платежей</p>
              <button
                onClick={() => setView('amount')}
                className="text-red-500 hover:text-red-600 font-medium text-sm"
              >
                Пополнить баланс
              </button>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Дата</th>
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Способ оплаты</th>
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Сумма</th>
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Статус</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {payments.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{formatDate(p.createdAt)}</div>
                          <div className="text-xs text-gray-400">{formatTime(p.createdAt)}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {(() => {
                              const m = PAYMENT_METHODS.find(pm => pm.id === p.method);
                              if (!m) return null;
                              return (
                                <>
                                  <div className={`w-8 h-8 ${m.bgColor} rounded-lg flex items-center justify-center`}>
                                    <m.icon className={`w-4 h-4 ${m.color}`} />
                                  </div>
                                  <span className="text-sm font-medium text-gray-900">{PAYMENT_METHOD_LABELS[p.method]}</span>
                                </>
                              );
                            })()}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-semibold text-gray-900">
                            {p.amount.toLocaleString('ru-RU')} {PAYMENT_CURRENCY_SYMBOLS[p.currency]}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${PAYMENT_STATUS_COLORS[p.status]}`}>
                            {PAYMENT_STATUS_ICONS[p.status]} {PAYMENT_STATUS_LABELS[p.status]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="md:hidden divide-y divide-gray-50">
                {payments.map(p => {
                  const m = PAYMENT_METHODS.find(pm => pm.id === p.method);
                  return (
                    <div key={p.id} className="px-5 py-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {m && (
                            <div className={`w-8 h-8 ${m.bgColor} rounded-lg flex items-center justify-center`}>
                              <m.icon className={`w-4 h-4 ${m.color}`} />
                            </div>
                          )}
                          <div>
                            <div className="text-sm font-medium text-gray-900">{PAYMENT_METHOD_LABELS[p.method]}</div>
                            <div className="text-xs text-gray-400">{formatDate(p.createdAt)}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-gray-900">
                            {p.amount.toLocaleString('ru-RU')} {PAYMENT_CURRENCY_SYMBOLS[p.currency]}
                          </div>
                        </div>
                      </div>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${PAYMENT_STATUS_COLORS[p.status]}`}>
                        {PAYMENT_STATUS_ICONS[p.status]} {PAYMENT_STATUS_LABELS[p.status]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // =============================================
  // AMOUNT SELECTION
  // =============================================
  if (view === 'amount') {
    const sym = CURRENCIES.find(c => c.id === currency)?.symbol || '₽';
    return (
      <div>
        <button onClick={goBack} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 text-sm font-medium transition">
          <ArrowLeft className="w-4 h-4" /> Назад
        </button>

        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-gray-900">Пополнение баланса</h1>
          <p className="text-sm text-gray-500 mt-1">Укажите сумму и валюту пополнения</p>
        </div>

        <div className="max-w-lg">
          {/* Currency */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Валюта</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CURRENCIES.map(c => (
                <button
                  key={c.id}
                  onClick={() => { setCurrency(c.id); setAmount(''); }}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold border-2 transition ${
                    currency === c.id
                      ? 'border-red-500 bg-red-50 text-red-600'
                      : 'border-gray-100 bg-white text-gray-600 hover:border-gray-200'
                  }`}
                >
                  <div className="text-lg mb-0.5">{c.symbol}</div>
                  <div className="text-xs">{c.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Amount Input */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Сумма пополнения</label>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Введите сумму"
                className="w-full px-4 py-3 pr-14 border border-gray-200 rounded-xl text-lg font-semibold focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">{sym}</span>
            </div>

            {/* Quick Amounts */}
            <div className="flex flex-wrap gap-2 mt-4">
              {QUICK_AMOUNTS[currency].map(qa => (
                <button
                  key={qa}
                  onClick={() => setAmount(String(qa))}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                    amount === String(qa)
                      ? 'border-red-300 bg-red-50 text-red-600'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {qa.toLocaleString('ru-RU')} {sym}
                </button>
              ))}
            </div>
          </div>

          {/* Continue Button */}
          <button
            onClick={() => { if (amount && parseFloat(amount) > 0) setView('method'); }}
            disabled={!amount || parseFloat(amount) <= 0}
            className="w-full px-6 py-3.5 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 disabled:from-gray-300 disabled:to-gray-300 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25 disabled:shadow-none flex items-center justify-center gap-2"
          >
            Выбрать способ оплаты
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // =============================================
  // METHOD SELECTION
  // =============================================
  if (view === 'method') {
    const sym = CURRENCIES.find(c => c.id === currency)?.symbol || '₽';
    return (
      <div>
        <button onClick={goBack} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 text-sm font-medium transition">
          <ArrowLeft className="w-4 h-4" /> Назад
        </button>

        <div className="mb-4">
          <h1 className="text-2xl font-extrabold text-gray-900">Выберите способ оплаты</h1>
          <p className="text-sm text-gray-500 mt-1">
            Сумма к оплате: <span className="font-bold text-gray-900">{parseFloat(amount).toLocaleString('ru-RU')} {sym}</span>
          </p>
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-4 mb-6 border border-red-100/50 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
            <Wallet className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <div className="text-sm text-gray-600">Пополнение баланса</div>
            <div className="text-lg font-extrabold text-gray-900">{parseFloat(amount).toLocaleString('ru-RU')} {sym}</div>
          </div>
        </div>

        {/* Method Cards */}
        <div className="space-y-3 max-w-lg">
          {PAYMENT_METHODS.map(method => (
            <button
              key={method.id}
              onClick={() => {
                setSelectedMethod(method.id);
                handleCreatePayment();
              }}
              onMouseDown={() => setSelectedMethod(method.id)}
              className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-red-100 transition text-left group flex items-center gap-4"
            >
              <div className={`w-12 h-12 ${method.bgColor} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition`}>
                <method.icon className={`w-6 h-6 ${method.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm">{method.title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{method.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-red-400 transition flex-shrink-0" />
            </button>
          ))}
        </div>

        {/* Security Note */}
        <div className="mt-6 flex items-start gap-3 bg-gray-50 rounded-xl p-4 max-w-lg">
          <Shield className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-gray-500">
            Все платежи обрабатываются безопасно. После оплаты средства зачисляются на ваш баланс после проверки администратором.
          </p>
        </div>
      </div>
    );
  }

  // =============================================
  // PAYMENT INSTRUCTIONS
  // =============================================
  if (view === 'instructions' && selectedMethod) {
    const sym = CURRENCIES.find(c => c.id === currency)?.symbol || '₽';
    const methodInfo = PAYMENT_METHODS.find(m => m.id === selectedMethod);

    return (
      <div>
        <button onClick={goBack} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 text-sm font-medium transition">
          <ArrowLeft className="w-4 h-4" /> Назад
        </button>

        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-gray-900">Инструкция по оплате</h1>
          <p className="text-sm text-gray-500 mt-1">Следуйте инструкции для завершения платежа</p>
        </div>

        {/* Payment Summary */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-4 mb-6 border border-red-100/50 max-w-xl">
          <div className="flex items-center gap-3">
            {methodInfo && (
              <div className={`w-10 h-10 ${methodInfo.bgColor} rounded-xl flex items-center justify-center`}>
                <methodInfo.icon className={`w-5 h-5 ${methodInfo.color}`} />
              </div>
            )}
            <div className="flex-1">
              <div className="text-sm text-gray-600">{PAYMENT_METHOD_LABELS[selectedMethod]}</div>
              <div className="text-lg font-extrabold text-gray-900">{parseFloat(amount).toLocaleString('ru-RU')} {sym}</div>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
              <Clock className="w-3.5 h-3.5" />
              Ожидает оплаты
            </div>
          </div>
        </div>

        <div className="max-w-xl">
          {/* ============ SBP ============ */}
          {selectedMethod === 'sbp' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-blue-500" />
                Перевод через СБП
              </h3>
              <ol className="space-y-4 mb-6">
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">1</span>
                  <div>
                    <p className="text-sm text-gray-700">Откройте банковское приложение и выберите «Перевод по СБП»</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">2</span>
                  <div>
                    <p className="text-sm text-gray-700 mb-2">Переведите на номер телефона:</p>
                    <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 font-mono text-base font-bold text-gray-900">
                      +7 (900) 123-45-67
                      <button onClick={() => handleCopy('+79001234567')} className="ml-auto text-gray-400 hover:text-red-500 transition">
                        {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Банк получателя: Т-Банк</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">3</span>
                  <div>
                    <p className="text-sm text-gray-700 mb-2">Сумма перевода:</p>
                    <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 font-mono text-base font-bold text-gray-900">
                      {parseFloat(amount).toLocaleString('ru-RU')} {sym}
                      <button onClick={() => handleCopy(amount)} className="ml-auto text-gray-400 hover:text-red-500 transition">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">4</span>
                  <p className="text-sm text-gray-700">В комментарии к переводу укажите ваш <strong>email</strong></p>
                </li>
              </ol>
              <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-3 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-yellow-700">После перевода нажмите кнопку «Я оплатил» ниже. Средства будут зачислены после проверки администратором.</p>
              </div>
            </div>
          )}

          {/* ============ YooMoney ============ */}
          {selectedMethod === 'yoomoney' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-purple-500" />
                Оплата через ЮMoney
              </h3>

              {/* Direct payment link */}
              <div className="mb-6">
                <a
                  href={`https://yoomoney.ru/to/4100118357723899?sum=${amount}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold rounded-xl transition shadow-lg shadow-purple-500/25 text-base"
                >
                  <Wallet className="w-5 h-5" />
                  Оплатить {parseFloat(amount).toLocaleString('ru-RU')} {sym} через ЮMoney
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <p className="text-xs text-gray-400 text-center mt-2">Откроется страница оплаты ЮMoney</p>
              </div>

              <div className="relative flex items-center mb-6">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="flex-shrink mx-4 text-xs text-gray-400 font-medium">или переведите вручную</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              <ol className="space-y-4 mb-6">
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">1</span>
                  <div>
                    <p className="text-sm text-gray-700 mb-2">Переведите на кошелёк ЮMoney:</p>
                    <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 font-mono text-base font-bold text-gray-900">
                      4100 1183 5772 3899
                      <button onClick={() => handleCopy('4100118357723899')} className="ml-auto text-gray-400 hover:text-red-500 transition">
                        {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">2</span>
                  <p className="text-sm text-gray-700">Сумма: <strong>{parseFloat(amount).toLocaleString('ru-RU')} {sym}</strong></p>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">3</span>
                  <p className="text-sm text-gray-700">В комментарии укажите ваш <strong>email</strong></p>
                </li>
              </ol>

              <div className="bg-purple-50 border border-purple-100 rounded-xl p-3 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-purple-700">После оплаты вернитесь на эту страницу и нажмите кнопку «Я оплатил» для подтверждения платежа.</p>
              </div>
            </div>
          )}

          {/* ============ Card ============ */}
          {selectedMethod === 'card' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-green-500" />
                Оплата банковской картой
              </h3>
              <ol className="space-y-4 mb-6">
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">1</span>
                  <div>
                    <p className="text-sm text-gray-700 mb-2">Переведите на карту:</p>
                    <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 font-mono text-base font-bold text-gray-900">
                      2200 7001 2345 6789
                      <button onClick={() => handleCopy('2200700123456789')} className="ml-auto text-gray-400 hover:text-red-500 transition">
                        {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Т-Банк · Получатель: Иванов И.И.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">2</span>
                  <p className="text-sm text-gray-700">Сумма: <strong>{parseFloat(amount).toLocaleString('ru-RU')} {sym}</strong></p>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">3</span>
                  <p className="text-sm text-gray-700">В сообщении к переводу укажите ваш <strong>email</strong></p>
                </li>
              </ol>
            </div>
          )}

          {/* ============ Crypto ============ */}
          {selectedMethod === 'crypto' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Bitcoin className="w-5 h-5 text-orange-500" />
                Криптовалюта
              </h3>

              <div className="mb-5">
                <p className="text-sm font-semibold text-gray-700 mb-2">USDT (TRC20):</p>
                <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 font-mono text-sm font-bold text-gray-900 break-all">
                  TXyz1234567890abcdef1234567890ABCD
                  <button onClick={() => handleCopy('TXyz1234567890abcdef1234567890ABCD')} className="ml-auto text-gray-400 hover:text-red-500 transition flex-shrink-0">
                    {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="mb-5">
                <p className="text-sm font-semibold text-gray-700 mb-2">BTC:</p>
                <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 font-mono text-sm font-bold text-gray-900 break-all">
                  bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
                  <button onClick={() => handleCopy('bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh')} className="ml-auto text-gray-400 hover:text-red-500 transition flex-shrink-0">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <ol className="space-y-3 mb-6">
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">1</span>
                  <p className="text-sm text-gray-700">Отправьте <strong>{parseFloat(amount).toLocaleString('ru-RU')} {sym}</strong> на один из адресов выше</p>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">2</span>
                  <p className="text-sm text-gray-700">Сохраните скриншот или хеш транзакции</p>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-red-500">3</span>
                  <p className="text-sm text-gray-700">Нажмите кнопку «Я отправил платёж» и загрузите подтверждение</p>
                </li>
              </ol>

              <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-orange-700">Убедитесь, что вы отправляете на правильную сеть (TRC20 для USDT). Отправка на неверную сеть может привести к потере средств.</p>
              </div>
            </div>
          )}

          {/* ============ Foreign Transfer ============ */}
          {selectedMethod === 'foreign_transfer' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-red-500" />
                Перевод на зарубежные реквизиты
              </h3>

              <div className="space-y-4 mb-6">
                {[
                  { label: 'Получатель', value: 'TurkBuy Trading LLC' },
                  { label: 'IBAN / Счёт', value: 'TR12 3456 7890 1234 5678 9012 34' },
                  { label: 'SWIFT', value: 'TGBATRIS' },
                  { label: 'Банк', value: 'Türkiye Garanti Bankası' },
                  { label: 'Адрес банка', value: 'Istanbul, Turkey' },
                ].map(item => (
                  <div key={item.label}>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{item.label}</p>
                    <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 font-mono text-sm font-medium text-gray-900">
                      {item.value}
                      <button onClick={() => handleCopy(item.value)} className="ml-auto text-gray-400 hover:text-red-500 transition flex-shrink-0">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-red-50 border border-red-100 rounded-xl p-3 flex items-start gap-2 mb-4">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-red-600">После перевода обязательно загрузите подтверждение платежа (квитанцию или скриншот).</p>
              </div>
            </div>
          )}

          {/* Upload Receipt */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <h3 className="font-bold text-gray-900 mb-3 text-sm">📷 Загрузить подтверждение платежа</h3>
            <p className="text-xs text-gray-500 mb-4">Загрузите скриншот или фото квитанции об оплате (необязательно для СБП)</p>

            {receiptFile ? (
              <div className="relative">
                <img src={receiptFile} alt="Чек" className="w-full max-w-xs rounded-xl border border-gray-200" />
                <button
                  onClick={() => setReceiptFile('')}
                  className="absolute top-2 right-2 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-red-50 transition"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-red-300 hover:bg-red-50/30 transition">
                <Upload className="w-8 h-8 text-gray-300 mb-2" />
                <span className="text-sm text-gray-400">Нажмите для загрузки</span>
                <span className="text-xs text-gray-300 mt-1">JPG, PNG до 5 МБ</span>
                <input type="file" accept="image/*" onChange={handleReceiptUpload} className="hidden" />
              </label>
            )}
          </div>

          {/* Confirm Button */}
          {!paymentConfirmed && (
            <button
              onClick={handleConfirmPayment}
              className="w-full px-6 py-3.5 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25 flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              {selectedMethod === 'crypto' ? 'Я отправил платёж' : 'Я оплатил'}
            </button>
          )}
        </div>
      </div>
    );
  }

  return null;
};
