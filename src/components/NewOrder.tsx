import React, { useState } from 'react';
import {
  Link,
  ShoppingBag,
  Ruler,
  Palette,
  Hash,
  MessageSquare,
  CheckCircle2,
  ArrowLeft,
  Info,
  Camera,
  Upload,
  Truck,
  Zap,
  Pill,
  Tag,
  X,
  Package,
  Search,
  FileText,
  Image,
  MapPin,
  Building2,
  Home,
} from 'lucide-react';
import {
  OrderType,
  ORDER_TYPE_LABELS,
  ORDER_TYPE_ICONS,
  DeliveryMethod,
  DELIVERY_METHOD_LABELS,
  Urgency,
  URGENCY_LABELS,
  MedicineForm,
  MEDICINE_FORM_LABELS,
} from '../types';
import { CreateOrderData } from '../store';

interface NewOrderProps {
  onSubmit: (data: CreateOrderData) => void;
  onNavigate: (page: string) => void;
  initialOrderType?: OrderType;
}

const MAX_IMAGES = 5;

export const NewOrder: React.FC<NewOrderProps> = ({ onSubmit, onNavigate, initialOrderType }) => {
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [images, setImages] = useState<string[]>([]);
  const [prescriptionPhoto, setPrescriptionPhoto] = useState<string>('');
  const [packagePhoto, setPackagePhoto] = useState<string>('');

  const [form, setForm] = useState({
    orderType: (initialOrderType || 'link_purchase') as OrderType,
    productUrl: '',
    productName: '',
    storeName: '',
    brand: '',
    size: '',
    color: '',
    quantity: 1,
    maxPrice: '',
    currency: '₺' as string,
    comment: '',
    deliveryMethod: 'cdek_pvz' as DeliveryMethod | '',
    urgency: 'normal' as Urgency,
    // Medicine
    medicineName: '',
    dosage: '',
    packagesCount: 1,
    medicineForm: '' as MedicineForm | '',
    // CDEK address (manual input)
    cdekCity: '',
    cdekStreet: '',
    cdekHouse: '',
    cdekBuilding: '',
    cdekOffice: '',
    cdekBranchNumber: '',
  });

  const updateForm = (field: string, value: string | number) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const remaining = MAX_IMAGES - images.length;
    const filesToProcess = Array.from(files).slice(0, remaining);
    filesToProcess.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => {
          if (prev.length >= MAX_IMAGES) return prev;
          return [...prev, reader.result as string];
        });
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSpecialPhotoUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (v: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const isMedicine = form.orderType === 'medicine';
  const isPhotoOrder = form.orderType === 'photo_purchase';
  const isSearchOrder = form.orderType === 'product_search';
  const isWholesale = form.orderType === 'wholesale';
  const isCdekPvz = form.deliveryMethod === 'cdek_pvz';

  const validate = () => {
    const e: Record<string, string> = {};
    if (isMedicine) {
      if (!form.medicineName.trim()) e.medicineName = 'Укажите название лекарства';
      if (!form.dosage.trim()) e.dosage = 'Укажите дозировку';
      if (!form.medicineForm) e.medicineForm = 'Выберите форму выпуска';
      if (form.packagesCount < 1) e.packagesCount = 'Минимум 1 упаковка';
    } else {
      if (!isPhotoOrder && !isSearchOrder && !form.productUrl.trim())
        e.productUrl = 'Вставьте ссылку на товар';
      if (!isSearchOrder && !form.productName.trim()) e.productName = 'Укажите название товара';
      if (form.quantity < 1) e.quantity = 'Минимум 1 штука';
    }
    if (!form.deliveryMethod) e.deliveryMethod = 'Выберите способ доставки';
    if (isCdekPvz) {
      if (!form.cdekCity.trim()) e.cdekCity = 'Укажите город';
      if (!form.cdekStreet.trim()) e.cdekStreet = 'Укажите улицу';
      if (!form.cdekHouse.trim()) e.cdekHouse = 'Укажите номер дома';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const data: CreateOrderData = {
      orderType: form.orderType,
      productUrl: form.productUrl,
      productName: isMedicine ? form.medicineName : form.productName,
      storeName: form.storeName,
      brand: form.brand,
      size: form.size,
      color: form.color,
      quantity: isMedicine ? form.packagesCount : form.quantity,
      maxPrice: form.maxPrice,
      price: parseFloat(form.maxPrice) || 0,
      currency: form.currency,
      comment: form.comment,
      deliveryMethod: form.deliveryMethod,
      urgency: form.urgency,
      medicineName: form.medicineName,
      dosage: form.dosage,
      packagesCount: form.packagesCount,
      medicineForm: form.medicineForm,
      images,
      prescriptionPhotoUrl: prescriptionPhoto,
      packagePhotoUrl: packagePhoto,
      // CDEK address
      cdekCity: isCdekPvz ? form.cdekCity : undefined,
      cdekStreet: isCdekPvz ? form.cdekStreet : undefined,
      cdekHouse: isCdekPvz ? form.cdekHouse : undefined,
      cdekBuilding: isCdekPvz ? form.cdekBuilding : undefined,
      cdekOffice: isCdekPvz ? form.cdekOffice : undefined,
      cdekBranchNumber: isCdekPvz ? form.cdekBranchNumber : undefined,
    };
    onSubmit(data);
    setSuccess(true);
  };

  if (success) {
    const cdekAddress = isCdekPvz && form.cdekCity
      ? `г. ${form.cdekCity}, ${form.cdekStreet}, ${form.cdekHouse}${form.cdekBuilding ? ', ' + form.cdekBuilding : ''}${form.cdekOffice ? ', ' + form.cdekOffice : ''}${form.cdekBranchNumber ? ' (отд. №' + form.cdekBranchNumber + ')' : ''}`
      : null;

    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-3">
          {isMedicine ? 'Заказ на лекарство создан!' : 'Заказ создан!'}
        </h2>
        <p className="text-gray-500 mb-2">
          Ваш заказ успешно создан и ожидает проверки.
        </p>
        {cdekAddress && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-4 text-left max-w-sm mx-auto">
            <p className="text-xs font-bold text-green-800 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Офис СДЭК
            </p>
            <p className="text-xs text-green-700 mt-1">{cdekAddress}</p>
          </div>
        )}
        <p className="text-gray-400 text-sm mb-8">
          Мы свяжемся с вами для подтверждения деталей и стоимости.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => onNavigate('orders')}
            className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25"
          >
            Мои заказы
          </button>
          <button
            onClick={() => {
              setSuccess(false);
              setImages([]);
              setPrescriptionPhoto('');
              setPackagePhoto('');
              setForm({
                orderType: 'link_purchase',
                productUrl: '',
                productName: '',
                storeName: '',
                brand: '',
                size: '',
                color: '',
                quantity: 1,
                maxPrice: '',
                currency: '₺',
                comment: '',
                deliveryMethod: 'cdek_pvz',
                urgency: 'normal',
                medicineName: '',
                dosage: '',
                packagesCount: 1,
                medicineForm: '',
                cdekCity: '',
                cdekStreet: '',
                cdekHouse: '',
                cdekBuilding: '',
                cdekOffice: '',
                cdekBranchNumber: '',
              });
            }}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition"
          >
            Создать ещё
          </button>
        </div>
      </div>
    );
  }

  const orderTypes: OrderType[] = ['link_purchase', 'photo_purchase', 'product_search', 'medicine', 'wholesale', 'other'];

  const deliveryOptions: { key: DeliveryMethod; icon: string; desc: string }[] = [
    { key: 'cdek_pvz', icon: '📦', desc: 'Получите в ближайшем отделении' },
    { key: 'cdek_courier', icon: '🚚', desc: 'Доставка до двери' },
    { key: 'cargo', icon: '🏗️', desc: 'Для крупных и оптовых грузов' },
    { key: 'courier_moscow', icon: '🏙️', desc: 'Экспресс по Москве' },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => onNavigate('dashboard')}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition mb-6 text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Назад
      </button>

      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900">Создать заказ</h1>
        <p className="text-sm text-gray-500 mt-1">
          Заполните информацию о товаре, который хотите приобрести из Турции
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* ORDER TYPE SELECTION */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <Package className="w-4 h-4 text-red-500" />
            Тип заказа
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {orderTypes.map(type => (
              <button
                key={type}
                type="button"
                onClick={() => updateForm('orderType', type)}
                className={`p-3 rounded-xl border-2 text-left transition ${
                  form.orderType === type
                    ? 'border-red-400 bg-red-50 shadow-sm'
                    : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl mb-1 block">{ORDER_TYPE_ICONS[type]}</span>
                <span className={`text-xs font-semibold ${form.orderType === type ? 'text-red-700' : 'text-gray-700'}`}>
                  {ORDER_TYPE_LABELS[type]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* DELIVERY METHOD */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <Truck className="w-4 h-4 text-red-500" />
            Доставка и срочность
          </h3>

          {/* Delivery method cards */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">
              Способ доставки <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {deliveryOptions.map(opt => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => updateForm('deliveryMethod', opt.key)}
                  className={`p-3 rounded-xl border-2 text-left transition ${
                    form.deliveryMethod === opt.key
                      ? 'border-red-400 bg-red-50 shadow-sm'
                      : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{opt.icon}</span>
                    <div>
                      <p className={`text-xs font-bold ${form.deliveryMethod === opt.key ? 'text-red-700' : 'text-gray-800'}`}>
                        {DELIVERY_METHOD_LABELS[opt.key]}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{opt.desc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            {errors.deliveryMethod && <p className="text-xs text-red-500 mt-1">{errors.deliveryMethod}</p>}
          </div>

          {/* CDEK MANUAL ADDRESS */}
          {isCdekPvz && (
            <div className="bg-red-50/50 border border-red-100 rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-red-500" />
                <h4 className="font-bold text-gray-900 text-sm">Адрес офиса СДЭК</h4>
              </div>
              <p className="text-xs text-gray-500 -mt-2">
                Укажите адрес ближайшего отделения СДЭК, в котором хотите получить посылку
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    <Building2 className="w-3.5 h-3.5 inline mr-1" />
                    Город <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.cdekCity}
                    onChange={e => updateForm('cdekCity', e.target.value)}
                    placeholder="Москва"
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.cdekCity ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm`}
                  />
                  {errors.cdekCity && <p className="text-xs text-red-500 mt-1">{errors.cdekCity}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    <MapPin className="w-3.5 h-3.5 inline mr-1" />
                    Улица <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.cdekStreet}
                    onChange={e => updateForm('cdekStreet', e.target.value)}
                    placeholder="ул. Тверская"
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.cdekStreet ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm`}
                  />
                  {errors.cdekStreet && <p className="text-xs text-red-500 mt-1">{errors.cdekStreet}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    <Home className="w-3.5 h-3.5 inline mr-1" />
                    Дом <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.cdekHouse}
                    onChange={e => updateForm('cdekHouse', e.target.value)}
                    placeholder="д. 25"
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.cdekHouse ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm`}
                  />
                  {errors.cdekHouse && <p className="text-xs text-red-500 mt-1">{errors.cdekHouse}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Помещение / строение
                  </label>
                  <input
                    type="text"
                    value={form.cdekBuilding}
                    onChange={e => updateForm('cdekBuilding', e.target.value)}
                    placeholder="стр. 1, корп. 2..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Офис
                  </label>
                  <input
                    type="text"
                    value={form.cdekOffice}
                    onChange={e => updateForm('cdekOffice', e.target.value)}
                    placeholder="оф. 5"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    <Package className="w-3.5 h-3.5 inline mr-1" />
                    Номер отделения СДЭК
                  </label>
                  <input
                    type="text"
                    value={form.cdekBranchNumber}
                    onChange={e => updateForm('cdekBranchNumber', e.target.value)}
                    placeholder="MSK-E1, NSK-5..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>
              </div>

              <div className="bg-white/80 border border-red-100 rounded-lg p-3 flex gap-2 mt-2">
                <Info className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600">
                  Найти ближайший офис СДЭК можно на сайте{' '}
                  <a
                    href="https://www.cdek.ru/ru/offices"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-500 hover:text-red-600 underline font-medium"
                  >
                    cdek.ru/offices
                  </a>
                </p>
              </div>
            </div>
          )}

          {/* Urgency */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">
              <Zap className="w-3.5 h-3.5 inline mr-1" />
              Срочность заказа
            </label>
            <div className="flex gap-3">
              {(Object.entries(URGENCY_LABELS) as [Urgency, string][]).map(([k, v]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => updateForm('urgency', k)}
                  className={`flex-1 px-4 py-3 rounded-xl border-2 text-sm font-medium transition ${
                    form.urgency === k
                      ? k === 'urgent'
                        ? 'border-orange-400 bg-orange-50 text-orange-700'
                        : 'border-red-400 bg-red-50 text-red-700'
                      : 'border-gray-100 text-gray-600 hover:border-gray-200'
                  }`}
                >
                  {k === 'urgent' ? '⚡ ' : '📋 '}{v}
                </button>
              ))}
            </div>
          </div>

          {form.urgency === 'urgent' && (
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 flex gap-2">
              <Zap className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-orange-700">
                Срочные заказы обрабатываются в приоритетном порядке. Стоимость доставки может быть выше.
              </p>
            </div>
          )}
        </div>

        {/* MEDICINE FORM */}
        {isMedicine && (
          <>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-4 flex gap-3">
              <Info className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-green-800">
                <p className="font-semibold mb-1">Важно</p>
                <p>Указывайте название препарата на латинице — это ускоряет поиск лекарства в аптеках Турции.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Pill className="w-4 h-4 text-red-500" />
                Информация о лекарстве
              </h3>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">
                  Название лекарства (на латинице) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.medicineName}
                  onChange={e => updateForm('medicineName', e.target.value)}
                  placeholder="Например: Xarelto, Augmentin, Voltaren..."
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.medicineName ? 'border-red-300 bg-red-50' : 'border-gray-200'
                  } focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm`}
                />
                {errors.medicineName && <p className="text-xs text-red-500 mt-1">{errors.medicineName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Дозировка <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.dosage}
                    onChange={e => updateForm('dosage', e.target.value)}
                    placeholder="100 mg"
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.dosage ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm`}
                  />
                  {errors.dosage && <p className="text-xs text-red-500 mt-1">{errors.dosage}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Количество упаковок <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.packagesCount}
                    onChange={e => updateForm('packagesCount', parseInt(e.target.value) || 1)}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.packagesCount ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm`}
                  />
                  {errors.packagesCount && <p className="text-xs text-red-500 mt-1">{errors.packagesCount}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Форма выпуска <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={form.medicineForm}
                    onChange={e => updateForm('medicineForm', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.medicineForm ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm appearance-none bg-white`}
                  >
                    <option value="">Выберите</option>
                    {(Object.entries(MEDICINE_FORM_LABELS) as [MedicineForm, string][]).map(([k, v]) => (
                      <option key={k} value={k}>{v}</option>
                    ))}
                  </select>
                  {errors.medicineForm && <p className="text-xs text-red-500 mt-1">{errors.medicineForm}</p>}
                </div>
              </div>
            </div>

            {/* Medicine photos */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Camera className="w-4 h-4 text-red-500" />
                Фото лекарства
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    <Image className="w-3.5 h-3.5 inline mr-1" />
                    Фото упаковки лекарства
                  </label>
                  {packagePhoto ? (
                    <div className="relative">
                      <img src={packagePhoto} alt="Упаковка" className="w-full h-40 object-contain rounded-xl border border-gray-200" />
                      <button
                        type="button"
                        onClick={() => setPackagePhoto('')}
                        className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl p-6 cursor-pointer hover:border-red-300 hover:bg-red-50/30 transition">
                      <Upload className="w-6 h-6 text-gray-400 mb-1" />
                      <span className="text-xs text-gray-500 font-medium">Загрузить фото</span>
                      <input type="file" accept="image/*" onChange={e => handleSpecialPhotoUpload(e, setPackagePhoto)} className="hidden" />
                    </label>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    <FileText className="w-3.5 h-3.5 inline mr-1" />
                    Фото рецепта (если есть)
                  </label>
                  {prescriptionPhoto ? (
                    <div className="relative">
                      <img src={prescriptionPhoto} alt="Рецепт" className="w-full h-40 object-contain rounded-xl border border-gray-200" />
                      <button
                        type="button"
                        onClick={() => setPrescriptionPhoto('')}
                        className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl p-6 cursor-pointer hover:border-red-300 hover:bg-red-50/30 transition">
                      <Upload className="w-6 h-6 text-gray-400 mb-1" />
                      <span className="text-xs text-gray-500 font-medium">Загрузить рецепт</span>
                      <input type="file" accept="image/*" onChange={e => handleSpecialPhotoUpload(e, setPrescriptionPhoto)} className="hidden" />
                    </label>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* STANDARD PRODUCT FORM (non-medicine) */}
        {!isMedicine && (
          <>
            {isSearchOrder && (
              <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-2xl p-4 flex gap-3">
                <Search className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-700">
                  <p className="font-semibold mb-1 text-gray-900">Поиск товара</p>
                  <p>Опишите товар максимально подробно. Мы найдём поставщиков и предложим лучшие варианты.</p>
                </div>
              </div>
            )}

            {isPhotoOrder && (
              <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-2xl p-4 flex gap-3">
                <Camera className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-700">
                  <p className="font-semibold mb-1 text-gray-900">Покупка по фото</p>
                  <p>Загрузите фото товара (до 5 шт.), и мы найдём его в магазинах Турции.</p>
                </div>
              </div>
            )}

            {!isPhotoOrder && !isSearchOrder && (
              <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-2xl p-4 flex gap-3">
                <Info className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-700">
                  <p className="font-semibold mb-1 text-gray-900">Как создать заказ</p>
                  <p>
                    Скопируйте ссылку на товар из турецкого интернет-магазина (Trendyol, Hepsiburada, LC Waikiki и др.),
                    укажите нужный размер, цвет и количество.
                  </p>
                </div>
              </div>
            )}

            {/* Product info */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Link className="w-4 h-4 text-red-500" />
                Информация о товаре
              </h3>

              {!isPhotoOrder && !isSearchOrder && (
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Ссылка на товар <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="url"
                    value={form.productUrl}
                    onChange={e => updateForm('productUrl', e.target.value)}
                    placeholder="https://www.trendyol.com/..."
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.productUrl ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm`}
                  />
                  {errors.productUrl && <p className="text-xs text-red-500 mt-1">{errors.productUrl}</p>}
                </div>
              )}

              {(isPhotoOrder || isSearchOrder) && (
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Ссылка на товар <span className="text-gray-400 font-normal">(если есть)</span>
                  </label>
                  <input
                    type="url"
                    value={form.productUrl}
                    onChange={e => updateForm('productUrl', e.target.value)}
                    placeholder="https://..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    <ShoppingBag className="w-3.5 h-3.5 inline mr-1" />
                    Название товара {!isSearchOrder && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type="text"
                    value={form.productName}
                    onChange={e => updateForm('productName', e.target.value)}
                    placeholder={isSearchOrder ? 'Если знаете название...' : 'Куртка Zara'}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.productName ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm`}
                  />
                  {errors.productName && <p className="text-xs text-red-500 mt-1">{errors.productName}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Название магазина
                  </label>
                  <input
                    type="text"
                    value={form.storeName}
                    onChange={e => updateForm('storeName', e.target.value)}
                    placeholder="Trendyol, Hepsiburada..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">
                  <Tag className="w-3.5 h-3.5 inline mr-1" />
                  Бренд <span className="text-gray-400 font-normal">(если есть)</span>
                </label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={e => updateForm('brand', e.target.value)}
                  placeholder="Zara, Nike, Mango..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                />
              </div>
            </div>

            {/* Parameters */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Ruler className="w-4 h-4 text-red-500" />
                Параметры заказа
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Размер / модель
                  </label>
                  <input
                    type="text"
                    value={form.size}
                    onChange={e => updateForm('size', e.target.value)}
                    placeholder="42 / M / EU 38..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    <Palette className="w-3.5 h-3.5 inline mr-1" />
                    Цвет
                  </label>
                  <input
                    type="text"
                    value={form.color}
                    onChange={e => updateForm('color', e.target.value)}
                    placeholder="Белый, чёрный..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    <Hash className="w-3.5 h-3.5 inline mr-1" />
                    Количество {!isSearchOrder && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.quantity}
                    onChange={e => updateForm('quantity', parseInt(e.target.value) || 1)}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.quantity ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm`}
                  />
                  {errors.quantity && <p className="text-xs text-red-500 mt-1">{errors.quantity}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Цена товара
                  </label>
                  <div className="relative flex">
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.maxPrice}
                      onChange={e => updateForm('maxPrice', e.target.value)}
                      placeholder="Укажите цену"
                      className="w-full px-4 py-3 pr-36 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                    />
                    <select
                      value={form.currency}
                      onChange={e => updateForm('currency', e.target.value)}
                      className="absolute right-0 top-0 bottom-0 px-3 rounded-r-xl border-l border-gray-200 bg-gray-50 hover:bg-gray-100 focus:outline-none transition text-sm font-semibold text-gray-700 cursor-pointer appearance-none text-center w-32"
                    >
                      <option value="₺">₺  Тур. лира</option>
                      <option value="$">$  Доллар</option>
                      <option value="€">€  Евро</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </div>
                  </div>
                </div>
              </div>

              {isWholesale && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex gap-2">
                  <Package className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-blue-700">
                    Для оптовых заказов укажите желаемое количество единиц. Мы подберём лучшие условия у поставщиков.
                  </p>
                </div>
              )}
            </div>

            {/* Photo upload */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Camera className="w-4 h-4 text-red-500" />
                Фото товара
                <span className="text-xs text-gray-400 font-normal ml-1">
                  (до {MAX_IMAGES} изображений)
                </span>
              </h3>

              {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((img, i) => (
                    <div key={i} className="relative group">
                      <img
                        src={img}
                        alt={`Фото ${i + 1}`}
                        className="w-full h-32 object-cover rounded-xl border border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-1.5 right-1.5 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {images.length < MAX_IMAGES && (
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl p-6 cursor-pointer hover:border-red-300 hover:bg-red-50/30 transition">
                  <Upload className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-500 font-medium">Нажмите для загрузки фото</span>
                  <span className="text-xs text-gray-400 mt-1">JPG, PNG до 10 МБ • Осталось: {MAX_IMAGES - images.length}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </>
        )}

        {/* COMMENT */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-red-500" />
            Комментарий
          </h3>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">
              Комментарий к заказу
            </label>
            <textarea
              value={form.comment}
              onChange={e => updateForm('comment', e.target.value)}
              placeholder={
                isMedicine
                  ? 'Любые уточнения по лекарству, аналоги, особые требования...'
                  : isSearchOrder
                  ? 'Подробно опишите товар: характеристики, материал, назначение...'
                  : 'Любые пожелания или уточнения по заказу...'
              }
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25 text-sm"
        >
          Создать заказ
        </button>
      </form>
    </div>
  );
};
