import React from 'react';
import {
  ShoppingBag,
  Truck,
  Shield,
  Globe,
  ArrowRight,
  Package,
  CreditCard,
  CheckCircle2,
  Star,
  MapPin,
  Search,
} from 'lucide-react';

interface LandingProps {
  onNavigate: (page: string) => void;
}

export const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">
                Turk<span className="text-red-500">Buy</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#how" className="text-gray-600 hover:text-gray-900 transition text-sm font-medium">
                Как это работает
              </a>
              <a href="#advantages" className="text-gray-600 hover:text-gray-900 transition text-sm font-medium">
                Преимущества
              </a>
              <a href="#stores" className="text-gray-600 hover:text-gray-900 transition text-sm font-medium">
                Магазины
              </a>
              <button
                onClick={() => onNavigate('product-search')}
                className="text-gray-600 hover:text-gray-900 transition text-sm font-medium"
              >
                Поиск товара
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('auth')}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition"
              >
                Войти
              </button>
              <button
                onClick={() => onNavigate('auth')}
                className="px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-xl transition shadow-lg shadow-red-500/25"
              >
                Регистрация
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-red-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-200 rounded-full blur-3xl opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur rounded-full px-4 py-2 mb-6 shadow-sm">
              <span className="text-2xl">🇹🇷</span>
              <span className="text-sm font-medium text-gray-700">Доставка из Турции от 5 дней</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Покупайте товары
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                из Турции
              </span>{' '}
              легко
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
              Выкупаем товары из турецких интернет-магазинов и доставляем прямо к вашей двери.
              Trendyol, Hepsiburada, LC Waikiki и другие — всё доступно для вас.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('auth')}
                className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-2xl transition shadow-xl shadow-red-500/30 flex items-center justify-center gap-2 text-lg"
              >
                Оставить заявку
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="#how"
                className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-2xl transition shadow-lg border border-gray-200 flex items-center justify-center text-lg"
              >
                Как это работает?
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Без предоплаты</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Гарантия оригинала</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Трекинг посылки</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '15 000+', label: 'Доставленных заказов' },
              { value: '5-10', label: 'Дней доставки' },
              { value: '500+', label: 'Магазинов Турции' },
              { value: '98%', label: 'Довольных клиентов' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-extrabold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Как это работает
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Четыре простых шага от выбора товара до получения посылки
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: Globe,
                title: 'Найдите товар',
                desc: 'Выберите товар в любом турецком интернет-магазине и скопируйте ссылку',
                color: 'from-blue-500 to-blue-600',
                shadow: 'shadow-blue-500/25',
              },
              {
                icon: CreditCard,
                title: 'Оставьте заявку',
                desc: 'Укажите ссылку, размер, цвет, количество и отправьте заявку нам',
                color: 'from-red-500 to-red-600',
                shadow: 'shadow-red-500/25',
              },
              {
                icon: Package,
                title: 'Мы выкупим',
                desc: 'Наши менеджеры выкупят товар в магазине и отправят на склад',
                color: 'from-orange-500 to-orange-600',
                shadow: 'shadow-orange-500/25',
              },
              {
                icon: Truck,
                title: 'Доставка вам',
                desc: 'Мы доставим посылку из Турции прямо к вашей двери за 5-10 дней',
                color: 'from-green-500 to-green-600',
                shadow: 'shadow-green-500/25',
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                {i < 3 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] border-t-2 border-dashed border-gray-300"></div>
                )}
                <div className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition group">
                  <div className="text-xs font-bold text-gray-300 mb-4">0{i + 1}</div>
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg ${step.shadow} group-hover:scale-110 transition`}
                  >
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section id="advantages" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Почему выбирают нас
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Мы делаем покупки из Турции простыми, безопасными и выгодными
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Гарантия оригинала',
                desc: 'Проверяем каждый товар перед отправкой. Фотоотчёт на каждом этапе.',
              },
              {
                icon: Truck,
                title: 'Быстрая доставка',
                desc: 'Доставляем от 5 дней. Еженедельные отправки грузов из Стамбула.',
              },
              {
                icon: CreditCard,
                title: 'Прозрачные цены',
                desc: 'Стоимость товара + фиксированная комиссия. Никаких скрытых платежей.',
              },
              {
                icon: Star,
                title: 'Личный менеджер',
                desc: 'Персональный менеджер на связи 24/7 для решения любых вопросов.',
              },
              {
                icon: Package,
                title: 'Консолидация',
                desc: 'Объединяем несколько заказов в одну посылку — экономьте на доставке.',
              },
              {
                icon: MapPin,
                title: 'Адрес в Турции',
                desc: 'Предоставляем адрес склада в Стамбуле для самостоятельного заказа.',
              },
            ].map((adv, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-lg border border-transparent hover:border-gray-100 transition group"
              >
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-100 transition">
                  <adv.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{adv.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Stores */}
      <section id="stores" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Title */}
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Популярные магазины
            </h2>
          </div>

          {/* Description */}
          <div className="text-center mb-14 max-w-3xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed mb-3">
              Выкупаем товары из любых турецких интернет-магазинов.
            </p>
            <p className="text-base text-gray-500 leading-relaxed mb-3">
              Помогаем заказать одежду, обувь, аксессуары, косметику, ювелирные изделия и товары для дома из популярных брендов Турции.
            </p>
            <p className="text-base text-gray-500 leading-relaxed">
              Работаем как с официальными интернет-магазинами, так и с локальными турецкими брендами.
            </p>
          </div>

          {/* Store Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mb-10">

            {/* H&M */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-white border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300">
                <svg viewBox="0 0 120 60" className="w-24 h-12 group-hover:scale-110 transition-transform duration-300">
                  <text x="60" y="45" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="48" fontWeight="bold" fill="#E50010" letterSpacing="-2">H&amp;M</text>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">H&M</h3>
              <span className="inline-block px-3 py-1 bg-red-50 text-red-500 text-xs font-medium rounded-full">Одежда</span>
            </div>

            {/* ZARA */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-black border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300">
                <svg viewBox="0 0 120 50" className="w-24 h-10 group-hover:scale-110 transition-transform duration-300">
                  <text x="60" y="40" textAnchor="middle" fontFamily="'Times New Roman', Georgia, serif" fontSize="42" fontWeight="normal" fill="white" letterSpacing="8">ZARA</text>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">ZARA</h3>
              <span className="inline-block px-3 py-1 bg-red-50 text-red-500 text-xs font-medium rounded-full">Одежда</span>
            </div>

            {/* Massimo Dutti */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300 p-2">
                <svg viewBox="0 0 140 50" className="w-full group-hover:scale-110 transition-transform duration-300">
                  <text x="70" y="22" textAnchor="middle" fontFamily="'Times New Roman', Georgia, serif" fontSize="16" fontWeight="normal" fill="#C9A96E" letterSpacing="5">MASSIMO</text>
                  <text x="70" y="42" textAnchor="middle" fontFamily="'Times New Roman', Georgia, serif" fontSize="16" fontWeight="normal" fill="#C9A96E" letterSpacing="5">DUTTI</text>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">Massimo Dutti</h3>
              <span className="inline-block px-3 py-1 bg-red-50 text-red-500 text-xs font-medium rounded-full">Одежда</span>
            </div>

            {/* Mango */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-white border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300">
                <svg viewBox="0 0 140 40" className="w-24 h-8 group-hover:scale-110 transition-transform duration-300">
                  <text x="70" y="30" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="28" fontWeight="bold" fill="#222" letterSpacing="8">MANGO</text>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">Mango</h3>
              <span className="inline-block px-3 py-1 bg-red-50 text-red-500 text-xs font-medium rounded-full">Одежда</span>
            </div>

            {/* Nike */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-black border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300">
                <svg viewBox="0 0 100 40" className="w-20 h-8 group-hover:scale-110 transition-transform duration-300">
                  <path d="M9.5 29.5c-1.2 0-2.1-.3-2.7-.8-.5-.5-.6-1.2-.3-2.1L15.3 6.9c.4-1.1 1.1-2 2.1-2.7 1-.7 2-1 3-1h.3L9.5 29.5zm12.1-26.2c-.5.1-1 .4-1.3 1L11 28.8c1.1-.2 2.8-1 5.2-2.5 3.6-2.3 7.7-5.5 12-9.5 4.4-4 7.8-7.7 10.1-11 1.5-2.2 2.2-3.8 2-4.5 0 0-.2-.1-.5-.1-1 0-2.6.4-4.8 1.3-3.1 1.2-7 3.2-11.6 5.8-2.8 1.6-5.1 3-6.9 4.2L21.6 3.3z" fill="white" transform="translate(15, 5) scale(0.7)"/>
                  <path d="M21 35c-2.3 0-3.8-.5-4.5-1.6-.7-1-.6-2.5.2-4.3L29.3 4.5c.8-1.7 2-3.2 3.7-4.3C34.7.1 36.3-.3 37.8 0c1.5.2 2.5.8 3 1.9.5 1 .4 2.5-.4 4.3-1.2 2.8-3.8 6.3-7.8 10.5-4 4.3-8 7.8-11.9 10.5C18.5 28.7 16.8 30 15 31l6-28" fill="none"/>
                  <path d="M100 10 C85 10, 60 25, 25 38 L20 35 C60 20, 80 8, 95 5 Z" fill="white" transform="translate(-12, -2) scale(0.95)"/>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">Nike</h3>
              <span className="inline-block px-3 py-1 bg-orange-50 text-orange-500 text-xs font-medium rounded-full">Обувь</span>
            </div>

            {/* Adidas */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-black border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300">
                <svg viewBox="0 0 100 60" className="w-20 h-12 group-hover:scale-110 transition-transform duration-300">
                  <polygon points="22,38 22,18 30,10 30,38" fill="white"/>
                  <polygon points="34,38 34,12 42,4 42,38" fill="white"/>
                  <polygon points="46,38 46,6 54,0 54,38" fill="white"/>
                  <text x="50" y="54" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="13" fontWeight="bold" fill="white" letterSpacing="5">adidas</text>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">Adidas</h3>
              <span className="inline-block px-3 py-1 bg-orange-50 text-orange-500 text-xs font-medium rounded-full">Обувь</span>
            </div>

            {/* LC Waikiki */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 to-blue-700 border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300 p-2">
                <svg viewBox="0 0 120 50" className="w-full group-hover:scale-110 transition-transform duration-300">
                  <text x="60" y="22" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="20" fontWeight="900" fill="white" letterSpacing="2">LC</text>
                  <text x="60" y="42" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="14" fontWeight="bold" fill="white" letterSpacing="3">WAIKIKI</text>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">LC Waikiki</h3>
              <span className="inline-block px-3 py-1 bg-red-50 text-red-500 text-xs font-medium rounded-full">Одежда</span>
            </div>

            {/* DeFacto */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-600 to-green-700 border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300 p-2">
                <svg viewBox="0 0 120 40" className="w-full group-hover:scale-110 transition-transform duration-300">
                  <text x="60" y="18" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="14" fontWeight="300" fill="white" letterSpacing="1">De</text>
                  <text x="60" y="36" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="20" fontWeight="900" fill="white" letterSpacing="2">FACTO</text>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">DeFacto</h3>
              <span className="inline-block px-3 py-1 bg-red-50 text-red-500 text-xs font-medium rounded-full">Одежда</span>
            </div>

            {/* Koton */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-white border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300">
                <svg viewBox="0 0 120 40" className="w-24 h-8 group-hover:scale-110 transition-transform duration-300">
                  <text x="60" y="30" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="28" fontWeight="bold" fill="#E91E63" letterSpacing="4">KOTON</text>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">Koton</h3>
              <span className="inline-block px-3 py-1 bg-red-50 text-red-500 text-xs font-medium rounded-full">Одежда</span>
            </div>

            {/* Beymen */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 to-black border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300">
                <svg viewBox="0 0 140 40" className="w-24 h-8 group-hover:scale-110 transition-transform duration-300">
                  <text x="70" y="28" textAnchor="middle" fontFamily="'Times New Roman', Georgia, serif" fontSize="22" fontWeight="normal" fill="#D4AF37" letterSpacing="8">BEYMEN</text>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">Beymen</h3>
              <span className="inline-block px-3 py-1 bg-amber-50 text-amber-600 text-xs font-medium rounded-full">Премиум</span>
            </div>

            {/* Trendyol */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 rounded-2xl flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 border-2 border-gray-50 group-hover:border-red-100 transition-all duration-300 p-2">
                <svg viewBox="0 0 140 50" className="w-full group-hover:scale-110 transition-transform duration-300">
                  <text x="70" y="20" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="12" fontWeight="300" fill="white" letterSpacing="1">Trendy</text>
                  <text x="70" y="40" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="22" fontWeight="900" fill="white" letterSpacing="2">TRENDYOL</text>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">Trendyol</h3>
              <span className="inline-block px-3 py-1 bg-orange-50 text-orange-500 text-xs font-medium rounded-full">Маркетплейс</span>
            </div>

            {/* Ювелирные изделия */}
            <div className="bg-white rounded-2xl p-5 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center group-hover:from-yellow-300 group-hover:to-amber-400 group-hover:scale-105 transition-all duration-300">
                <svg viewBox="0 0 60 60" className="w-12 h-12">
                  <polygon points="30,5 38,22 55,22 41,33 46,50 30,40 14,50 19,33 5,22 22,22" fill="none" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                  <polygon points="30,12 35,22 47,22 37,30 41,42 30,35 19,42 23,30 13,22 25,22" fill="white" opacity="0.3"/>
                  <circle cx="30" cy="28" r="6" fill="white" opacity="0.6"/>
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 text-base">Ювелирные изделия</h3>
              <span className="inline-block px-3 py-1 bg-amber-50 text-amber-600 text-xs font-medium rounded-full">Аксессуары</span>
            </div>

            {/* Любой магазин */}
            <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl p-5 text-center border border-red-400 hover:shadow-xl hover:from-red-600 hover:to-orange-600 transition-all duration-300 group cursor-pointer">
              <div className="w-28 h-28 mx-auto mb-4 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center group-hover:bg-white/30 group-hover:scale-105 transition-all duration-300">
                <span className="text-5xl">🇹🇷</span>
              </div>
              <h3 className="font-bold text-white mb-1.5 text-base">Любой магазин</h3>
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur text-white text-xs font-medium rounded-full">Турецкие бренды</span>
            </div>
          </div>

          {/* Extra text block */}
          <div className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm text-center mt-6">
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6 max-w-2xl mx-auto">
              Если нужного магазина нет в списке — отправьте ссылку или фото товара,<br className="hidden md:block" />
              и мы выкупим его для вас в Турции.
            </p>
            <button
              onClick={() => onNavigate('auth')}
              className="px-8 py-3.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25 inline-flex items-center gap-2 text-base"
            >
              Создать заказ
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Product Search Promo */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 rounded-3xl p-8 md:p-12 relative overflow-hidden border border-red-100">
            <div className="absolute top-0 right-0 w-72 h-72 bg-red-200 rounded-full blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-orange-200 rounded-full blur-3xl opacity-20"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur rounded-full px-4 py-2 mb-4 shadow-sm">
                  <Search className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium text-gray-700">Новая услуга</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
                  Не можете найти товар?
                </h3>
                <p className="text-gray-600 mb-6 max-w-lg">
                  Воспользуйтесь нашей услугой поиска — отправьте фото, название или описание, и мы найдём лучшие варианты покупки.
                </p>
                <button
                  onClick={() => onNavigate('product-search')}
                  className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25 inline-flex items-center gap-2"
                >
                  Поиск товара
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="hidden md:flex items-center justify-center">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { emoji: '📷', text: 'По фото' },
                    { emoji: '📝', text: 'По описанию' },
                    { emoji: '🏢', text: 'Для бизнеса' },
                    { emoji: '✅', text: 'Проверка' },
                  ].map((item, i) => (
                    <div key={i} className="bg-white/70 border border-red-100 rounded-xl px-4 py-3 text-center shadow-sm">
                      <div className="text-2xl mb-1">{item.emoji}</div>
                      <div className="text-xs text-gray-600 font-medium">{item.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-red-500 to-orange-500 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Готовы сделать заказ?
          </h2>
          <p className="text-lg text-red-100 mb-8 max-w-2xl mx-auto">
            Зарегистрируйтесь и оставьте первую заявку прямо сейчас. Первый заказ — бесплатная доставка!
          </p>
          <button
            onClick={() => onNavigate('auth')}
            className="px-10 py-4 bg-white hover:bg-gray-50 text-red-500 font-bold rounded-2xl transition shadow-2xl text-lg inline-flex items-center gap-2"
          >
            Начать покупки
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Turk<span className="text-red-500">Buy</span>
              </span>
            </div>
            <p className="text-sm">© 2024 TurkBuy. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
