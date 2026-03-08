import React, { useState } from 'react';
import {
  ShoppingBag,
  ArrowRight,
  Camera,
  FileText,
  Briefcase,
  ShieldCheck,
  Search,
  Globe,
  Package,
  CheckCircle2,
  Upload,
  Send,
  ChevronRight,
  Truck,
  BarChart3,
  Handshake,
  ClipboardCheck,
  BadgeDollarSign,
  Info,
  ArrowLeft,
  Star,
} from 'lucide-react';

interface ProductSearchProps {
  onNavigate: (page: string) => void;
  isLoggedIn?: boolean;
}

export const ProductSearch: React.FC<ProductSearchProps> = ({ onNavigate, isLoggedIn }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
    link: '',
    photo: null as File | null,
  });
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photo: file });
      const reader = new FileReader();
      reader.onload = (ev) => {
        setPhotoPreview(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const scrollToForm = () => {
    document.getElementById('search-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header — same as Landing */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate(isLoggedIn ? 'dashboard' : 'landing')}
                className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition text-sm font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Назад</span>
              </button>
              <div className="h-6 w-px bg-gray-200"></div>
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => onNavigate('landing')}
              >
                <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-gray-900">
                  Turk<span className="text-red-500">Buy</span>
                </span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#what-we-find" className="text-gray-600 hover:text-gray-900 transition text-sm font-medium">
                Услуги
              </a>
              <a href="#business" className="text-gray-600 hover:text-gray-900 transition text-sm font-medium">
                Для бизнеса
              </a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition text-sm font-medium">
                Стоимость
              </a>
              <a href="#search-form" className="text-gray-600 hover:text-gray-900 transition text-sm font-medium">
                Заявка
              </a>
            </div>
            <div className="flex items-center gap-3">
              {!isLoggedIn && (
                <>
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
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ============ SECTION 1: HERO ============ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-red-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-200 rounded-full blur-3xl opacity-20"></div>
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur rounded-full px-4 py-2 mb-6 shadow-sm border border-gray-100">
                <Search className="w-4 h-4 text-red-500" />
                <span className="text-sm font-medium text-gray-700">Профессиональный поиск товаров</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Поиск товара{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                  под заказ
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 font-medium mb-4">
                Не можете найти нужный товар? Мы поможем.
              </p>
              <p className="text-base md:text-lg text-gray-500 mb-8 leading-relaxed max-w-xl">
                Мы предлагаем услугу профессионального поиска товаров по всему миру.
                Если вы не можете найти нужный товар — отправьте нам фото, название или описание,
                и мы найдем лучшие варианты.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={scrollToForm}
                  className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-2xl transition shadow-xl shadow-red-500/30 flex items-center justify-center gap-2 text-lg"
                >
                  Оставить заявку
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="#what-we-find"
                  className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-2xl transition shadow-lg border border-gray-200 flex items-center justify-center gap-2 text-lg"
                >
                  Узнать больше
                  <ChevronRight className="w-5 h-5" />
                </a>
              </div>
              <div className="flex items-center gap-6 mt-10 flex-wrap">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                  <span>Поиск по всему миру</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                  <span>Проверка поставщиков</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                  <span>Оптовые закупки</span>
                </div>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-lg">
                {/* Main illustration card */}
                <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-red-50 to-transparent rounded-bl-full"></div>
                  {/* Globe SVG */}
                  <div className="relative z-10 flex justify-center mb-6">
                    <svg width="180" height="180" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="100" cy="100" r="80" fill="url(#globe_grad_ps)" opacity="0.1"/>
                      <circle cx="100" cy="100" r="70" stroke="url(#globe_stroke_ps)" strokeWidth="2" fill="none" opacity="0.3"/>
                      <circle cx="100" cy="100" r="55" stroke="url(#globe_stroke_ps)" strokeWidth="1.5" fill="none" opacity="0.2"/>
                      <ellipse cx="100" cy="100" rx="35" ry="70" stroke="url(#globe_stroke_ps)" strokeWidth="1.5" fill="none" opacity="0.3"/>
                      <ellipse cx="100" cy="100" rx="55" ry="70" stroke="url(#globe_stroke_ps)" strokeWidth="1" fill="none" opacity="0.2"/>
                      <line x1="30" y1="100" x2="170" y2="100" stroke="url(#globe_stroke_ps)" strokeWidth="1" opacity="0.2"/>
                      <line x1="100" y1="30" x2="100" y2="170" stroke="url(#globe_stroke_ps)" strokeWidth="1" opacity="0.2"/>
                      <line x1="35" y1="75" x2="165" y2="75" stroke="url(#globe_stroke_ps)" strokeWidth="0.8" opacity="0.15"/>
                      <line x1="35" y1="125" x2="165" y2="125" stroke="url(#globe_stroke_ps)" strokeWidth="0.8" opacity="0.15"/>
                      {/* Search icon on globe */}
                      <circle cx="120" cy="80" r="20" fill="white" stroke="#EF4444" strokeWidth="2.5"/>
                      <line x1="134" y1="94" x2="145" y2="105" stroke="#EF4444" strokeWidth="3" strokeLinecap="round"/>
                      {/* Pin markers */}
                      <circle cx="65" cy="90" r="5" fill="#EF4444" opacity="0.9"/>
                      <circle cx="65" cy="90" r="8" fill="#EF4444" opacity="0.2"/>
                      <circle cx="90" cy="130" r="4" fill="#F97316" opacity="0.9"/>
                      <circle cx="90" cy="130" r="7" fill="#F97316" opacity="0.2"/>
                      <circle cx="140" cy="120" r="4" fill="#F59E0B" opacity="0.9"/>
                      <circle cx="140" cy="120" r="7" fill="#F59E0B" opacity="0.2"/>
                      <defs>
                        <linearGradient id="globe_grad_ps" x1="20" y1="20" x2="180" y2="180">
                          <stop stopColor="#EF4444"/>
                          <stop offset="1" stopColor="#F97316"/>
                        </linearGradient>
                        <linearGradient id="globe_stroke_ps" x1="20" y1="20" x2="180" y2="180">
                          <stop stopColor="#EF4444"/>
                          <stop offset="1" stopColor="#F97316"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Глобальный поиск</h3>
                    <p className="text-sm text-gray-500">Находим товары по всему миру</p>
                  </div>
                  {/* Floating cards */}
                  <div className="absolute -left-4 top-1/4 bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 flex items-center gap-2 animate-float-slow">
                    <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                      <Camera className="w-4 h-4 text-red-500" />
                    </div>
                    <span className="text-xs font-medium text-gray-700">По фото</span>
                  </div>
                  <div className="absolute -right-4 top-1/3 bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 flex items-center gap-2 animate-float-delayed">
                    <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4 text-orange-500" />
                    </div>
                    <span className="text-xs font-medium text-gray-700">Проверено</span>
                  </div>
                  <div className="absolute -right-2 bottom-16 bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 flex items-center gap-2 animate-float-slow">
                    <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                      <Package className="w-4 h-4 text-red-500" />
                    </div>
                    <span className="text-xs font-medium text-gray-700">Доставка</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SECTION 2: WHAT WE CAN FIND ============ */}
      <section id="what-we-find" className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-red-50 rounded-full px-4 py-2 mb-4">
              <Search className="w-4 h-4 text-red-500" />
              <span className="text-sm font-semibold text-red-600">Наши услуги</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Что мы можем{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                найти
              </span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Профессиональный поиск любых товаров — от единичных позиций до оптовых партий
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Camera,
                title: 'Поиск товара по фото',
                desc: 'Отправьте нам фотографию товара — мы найдем поставщиков и предложим варианты покупки.',
                gradient: 'from-red-500 to-red-600',
                shadow: 'shadow-red-500/20',
                borderHover: 'hover:border-red-200',
              },
              {
                icon: FileText,
                title: 'Поиск по названию или описанию',
                desc: 'Если у вас есть название товара, модель или описание — мы подберем поставщиков и варианты покупки.',
                gradient: 'from-orange-500 to-orange-600',
                shadow: 'shadow-orange-500/20',
                borderHover: 'hover:border-orange-200',
              },
              {
                icon: Briefcase,
                title: 'Поиск товаров для бизнеса',
                desc: 'Мы помогаем компаниям находить поставщиков и товары для оптовых закупок.',
                gradient: 'from-red-500 to-orange-500',
                shadow: 'shadow-red-500/20',
                borderHover: 'hover:border-red-200',
              },
              {
                icon: ShieldCheck,
                title: 'Проверка поставщиков',
                desc: 'Мы связываемся с поставщиками, запрашиваем прайс-листы, уточняем цены и наличие.',
                gradient: 'from-orange-500 to-red-500',
                shadow: 'shadow-orange-500/20',
                borderHover: 'hover:border-orange-200',
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`group bg-white rounded-2xl p-6 border border-gray-100 ${item.borderHover} hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-red-50/50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mb-5 shadow-lg ${item.shadow} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SECTION 3: BUSINESS SERVICES ============ */}
      <section id="business" className="bg-gray-50 py-20 md:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-50 rounded-full px-4 py-2 mb-6">
                <Briefcase className="w-4 h-4 text-red-500" />
                <span className="text-sm font-semibold text-red-600">Для бизнеса</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
                Поиск товаров{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                  для бизнеса
                </span>
              </h2>
              <p className="text-lg text-gray-500 mb-6 leading-relaxed">
                Мы работаем с компаниями и предпринимателями. Поможем найти надёжных поставщиков, оптимальные цены и условия поставки.
              </p>
              <p className="text-base text-gray-500 mb-8 leading-relaxed">
                Наши услуги включают поиск поставщиков, подбор оптовых партий товаров, запрос прайс-листов, переговоры с поставщиками, уточнение условий поставки и проверку качества товара перед отправкой.
              </p>
              <button
                onClick={scrollToForm}
                className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-2xl transition shadow-xl shadow-red-500/30 inline-flex items-center gap-2"
              >
                Обсудить проект
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Search, title: 'Поиск поставщиков', desc: 'Находим проверенных поставщиков по всему миру' },
                { icon: Package, title: 'Подбор оптовых партий', desc: 'Подбираем товары для оптовых закупок' },
                { icon: BarChart3, title: 'Запрос прайс-листов', desc: 'Получаем актуальные цены от поставщиков' },
                { icon: Handshake, title: 'Переговоры', desc: 'Ведём переговоры и согласовываем условия' },
                { icon: Truck, title: 'Условия поставки', desc: 'Уточняем сроки, логистику и условия' },
                { icon: ClipboardCheck, title: 'Контроль качества', desc: 'Проверяем качество товара перед отправкой' },
              ].map((service, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-lg hover:border-red-100 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-red-100 transition">
                    <service.icon className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">{service.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ SECTION 4: PRICING NOTICE ============ */}
      <section id="pricing" className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 rounded-3xl p-8 md:p-12 relative overflow-hidden border border-red-100">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-200 rounded-full blur-3xl opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-200 rounded-full blur-3xl opacity-20"></div>

              <div className="relative z-10">
                <div className="flex items-start gap-4 md:gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-xl shadow-red-500/25 shrink-0">
                    <BadgeDollarSign className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">
                      Стоимость услуги
                    </h2>
                    <div className="space-y-3 text-gray-600 leading-relaxed">
                      <p className="text-base md:text-lg">
                        Услуга поиска товара является <strong className="text-gray-900">платной</strong>.
                      </p>
                      <p className="text-base md:text-lg">
                        Стоимость зависит от сложности поиска, количества товаров и объема работы.
                      </p>
                      <p className="text-base md:text-lg">
                        После получения вашего запроса мы сообщим стоимость и сроки выполнения.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid sm:grid-cols-3 gap-4">
                  {/* Простой поиск */}
                  <div className="rounded-2xl p-5 border shadow-sm hover:shadow-md transition bg-white border-gray-100">
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2 text-gray-400">Простой поиск</p>
                    <p className="text-xl font-extrabold mb-3 text-gray-900">от 2 000 ₽</p>
                    <ul className="space-y-2">
                      {[
                        'Поиск товара в Интернете',
                        'Поиск интернет-магазина',
                        'Поиск вашего товара в интернет-магазине',
                        'Поиск контактов поставщика',
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-gray-500">
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Расширенный поиск */}
                  <div className="rounded-2xl p-5 border shadow-sm hover:shadow-md transition bg-gradient-to-br from-red-500 to-orange-500 border-transparent text-white relative overflow-hidden">
                    <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                      Популярный
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2 text-red-100">Расширенный поиск</p>
                    <p className="text-xl font-extrabold mb-3 text-white">от 5 000 ₽</p>
                    <ul className="space-y-2">
                      {[
                        'Поиск контактов поставщика',
                        'Прозвон поставщиков',
                        'Запрос прайс-листов',
                        'Поиск онлайн и оффлайн',
                        'Анализ и проверка поставщика',
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-red-100">
                          <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Для бизнеса */}
                  <div className="rounded-2xl p-5 border shadow-sm hover:shadow-md transition bg-white border-gray-100">
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2 text-gray-400">Для бизнеса</p>
                    <p className="text-xl font-extrabold mb-3 text-gray-900">Индивидуально</p>
                    <ul className="space-y-2">
                      {[
                        'Оптовые закупки',
                        'Переговоры с поставщиками',
                        'Проверка качества',
                        'Персональный менеджер',
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-gray-500">
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-2 bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-red-100">
                  <Info className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">
                    Точная стоимость определяется после анализа вашего запроса. Мы свяжемся с вами для согласования условий.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SECTION 5: REQUEST FORM ============ */}
      <section id="search-form" className="bg-gray-50 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left side info */}
            <div>
              <div className="inline-flex items-center gap-2 bg-red-50 rounded-full px-4 py-2 mb-6">
                <Send className="w-4 h-4 text-red-500" />
                <span className="text-sm font-semibold text-red-600">Оставить заявку</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                Расскажите, что вы{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                  ищете
                </span>
              </h2>
              <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                Заполните форму — мы изучим ваш запрос и свяжемся с вами, чтобы предложить лучшие варианты.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: Send,
                    title: 'Отправляете запрос',
                    desc: 'Заполните форму с описанием товара, приложите фото или ссылку',
                  },
                  {
                    icon: Search,
                    title: 'Мы ищем товар',
                    desc: 'Наши специалисты анализируют рынок и находят лучшие предложения',
                  },
                  {
                    icon: Globe,
                    title: 'Получаете результат',
                    desc: 'Мы отправляем вам подборку с ценами, условиями и ссылками',
                  },
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 bg-white border-2 border-red-200 rounded-xl flex items-center justify-center shadow-sm">
                        <step.icon className="w-5 h-5 text-red-500" />
                      </div>
                      {i < 2 && (
                        <div className="absolute top-12 left-1/2 w-0.5 h-6 bg-red-100 -translate-x-1/2"></div>
                      )}
                    </div>
                    <div className="pt-1">
                      <h4 className="font-bold text-gray-900 mb-1">{step.title}</h4>
                      <p className="text-sm text-gray-500">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust badges */}
              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                  <Star className="w-5 h-5 text-orange-400 fill-orange-400" />
                  <span className="text-sm font-medium text-gray-700">98% довольных клиентов</span>
                </div>
                <div className="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                  <ShieldCheck className="w-5 h-5 text-red-500" />
                  <span className="text-sm font-medium text-gray-700">Гарантия качества</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-red-50 to-transparent rounded-bl-full"></div>

              {submitted ? (
                <div className="relative z-10 text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Заявка отправлена!</h3>
                  <p className="text-gray-500 max-w-sm mx-auto">
                    Мы получили ваш запрос и свяжемся с вами в ближайшее время для обсуждения деталей.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Имя *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ваше имя"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition outline-none text-sm bg-gray-50/50 hover:bg-white"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="email@example.com"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition outline-none text-sm bg-gray-50/50 hover:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Телефон / WhatsApp *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+7 (999) 123-45-67"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition outline-none text-sm bg-gray-50/50 hover:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Описание товара *</label>
                    <textarea
                      name="description"
                      required
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Опишите товар, который вы ищете: название, модель, характеристики, желаемое количество..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition outline-none text-sm bg-gray-50/50 hover:bg-white resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Ссылка (если есть)</label>
                    <input
                      type="url"
                      name="link"
                      value={formData.link}
                      onChange={handleInputChange}
                      placeholder="https://..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition outline-none text-sm bg-gray-50/50 hover:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Загрузить фото товара</label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                        id="photo-upload"
                      />
                      <label
                        htmlFor="photo-upload"
                        className="flex flex-col items-center justify-center w-full border-2 border-dashed border-gray-200 rounded-xl p-6 cursor-pointer hover:border-red-400 hover:bg-red-50/30 transition group"
                      >
                        {photoPreview ? (
                          <div className="relative">
                            <img
                              src={photoPreview}
                              alt="Preview"
                              className="w-24 h-24 object-cover rounded-xl shadow-md"
                            />
                            <div className="mt-2 text-xs text-red-500 font-medium">Нажмите, чтобы заменить</div>
                          </div>
                        ) : (
                          <>
                            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-red-100 transition">
                              <Upload className="w-6 h-6 text-gray-400 group-hover:text-red-500 transition" />
                            </div>
                            <p className="text-sm text-gray-500 font-medium">
                              Нажмите для загрузки или перетащите файл
                            </p>
                            <p className="text-xs text-gray-400 mt-1">PNG, JPG, WEBP до 10MB</p>
                          </>
                        )}
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 text-base"
                  >
                    <Send className="w-5 h-5" />
                    Отправить запрос
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============ SECTION 6: CTA ============ */}
      <section className="bg-gradient-to-br from-red-500 to-orange-500 py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl opacity-5"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl opacity-5"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-2 mb-6">
            <Globe className="w-4 h-4 text-red-100" />
            <span className="text-sm font-medium text-red-100">Глобальный поиск товаров</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
            Нужен редкий товар?
          </h2>
          <p className="text-lg md:text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Отправьте нам фото или описание товара — мы найдем поставщиков и предложим лучшие варианты.
          </p>
          <button
            onClick={scrollToForm}
            className="px-10 py-4 bg-white hover:bg-gray-50 text-red-500 font-bold rounded-2xl transition shadow-2xl text-lg inline-flex items-center gap-3"
          >
            Оставить заявку
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer — same as Landing */}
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
            <div className="flex items-center gap-6 text-sm">
              <button onClick={() => onNavigate('landing')} className="hover:text-white transition">
                Главная
              </button>
              <button onClick={scrollToForm} className="hover:text-white transition">
                Оставить заявку
              </button>
            </div>
            <p className="text-sm">© 2024 TurkBuy. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
