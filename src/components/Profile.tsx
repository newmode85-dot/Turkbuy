import React, { useState, useRef } from 'react';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Save,
  CheckCircle2,
  MessageCircle,
  Camera,
  Send,
  Globe,
  Package,
  Truck,
  X,
  Building2,
  Hash,
  Info,
} from 'lucide-react';
import { User as UserType, DeliveryType, DELIVERY_TYPE_LABELS } from '../types';

interface ProfileProps {
  user: UserType;
  onUpdate: (user: UserType) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, onUpdate }) => {
  const [saved, setSaved] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(user.avatar || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    firstName: user.firstName || user.name.split(' ')[0] || '',
    lastName: user.lastName || user.name.split(' ').slice(1).join(' ') || '',
    patronymic: user.patronymic || '',
    email: user.email,
    phone: user.phone,
    whatsapp: user.whatsapp || user.phone,
    telegram: user.telegram || '',
    vk: user.vk || '',
    deliveryType: (user.deliveryType || '') as DeliveryType | '',
    address: user.address || '',
    // Ручной ввод СДЭК
    profileCdekCity: user.profileCdekCity || '',
    profileCdekStreet: user.profileCdekStreet || '',
    profileCdekHouse: user.profileCdekHouse || '',
    profileCdekBuilding: user.profileCdekBuilding || '',
    profileCdekOffice: user.profileCdekOffice || '',
    profileCdekBranchNumber: user.profileCdekBranchNumber || '',
  });

  const updateForm = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Максимальный размер файла — 5 МБ');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setAvatarPreview(result);
        setSaved(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAvatar = () => {
    setAvatarPreview('');
    setSaved(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = [form.lastName, form.firstName, form.patronymic].filter(Boolean).join(' ');
    onUpdate({
      ...user,
      name: fullName || user.name,
      firstName: form.firstName,
      lastName: form.lastName,
      patronymic: form.patronymic,
      avatar: avatarPreview,
      phone: form.phone,
      whatsapp: form.whatsapp,
      telegram: form.telegram,
      vk: form.vk,
      deliveryType: form.deliveryType,
      address: form.address,
      profileCdekCity: form.profileCdekCity,
      profileCdekStreet: form.profileCdekStreet,
      profileCdekHouse: form.profileCdekHouse,
      profileCdekBuilding: form.profileCdekBuilding,
      profileCdekOffice: form.profileCdekOffice,
      profileCdekBranchNumber: form.profileCdekBranchNumber,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const getInitials = () => {
    const f = form.firstName?.charAt(0) || '';
    const l = form.lastName?.charAt(0) || '';
    return (l + f).toUpperCase() || user.name.charAt(0).toUpperCase();
  };

  // Build CDEK address preview
  const cdekAddressPreview = [
    form.profileCdekCity && `г. ${form.profileCdekCity}`,
    form.profileCdekStreet,
    form.profileCdekHouse,
    form.profileCdekBuilding,
    form.profileCdekOffice,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900">Профиль</h1>
        <p className="text-sm text-gray-500 mt-1">
          Управляйте вашими личными данными, контактами и адресом доставки
        </p>
      </div>

      {/* Avatar Section */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Avatar */}
          <div className="relative group">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-xl ring-2 ring-red-100">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="Аватар"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white font-bold text-3xl">
                  {getInitials()}
                </div>
              )}
            </div>
            {/* Overlay */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
            >
              <Camera className="w-7 h-7 text-white" />
            </button>
            {avatarPreview && (
              <button
                type="button"
                onClick={removeAvatar}
                className="absolute -top-1 -right-1 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition opacity-0 group-hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </div>

          {/* User info */}
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-xl font-bold text-gray-900">
              {[form.lastName, form.firstName, form.patronymic].filter(Boolean).join(' ') || user.name}
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">{user.email}</p>
            <p className="text-xs text-gray-400 mt-1.5">
              Зарегистрирован:{' '}
              {new Date(user.createdAt).toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 font-medium transition"
            >
              <Camera className="w-4 h-4" />
              {avatarPreview ? 'Изменить фото' : 'Загрузить фото'}
            </button>
            <p className="text-xs text-gray-400 mt-1">JPG, PNG до 5 МБ</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        {/* ФИО Section */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5 mb-6">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
              <User className="w-4 h-4 text-red-500" />
            </div>
            ФИО
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                Фамилия <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={form.lastName}
                onChange={e => updateForm('lastName', e.target.value)}
                placeholder="Петров"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                Имя <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={form.firstName}
                onChange={e => updateForm('firstName', e.target.value)}
                placeholder="Иван"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Отчество</label>
              <input
                type="text"
                value={form.patronymic}
                onChange={e => updateForm('patronymic', e.target.value)}
                placeholder="Сергеевич"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">
              <Mail className="w-3.5 h-3.5 inline mr-1" />
              Email
            </label>
            <input
              type="email"
              value={form.email}
              disabled
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 text-sm cursor-not-allowed"
            />
            <p className="text-xs text-gray-400 mt-1">Email нельзя изменить</p>
          </div>
        </div>

        {/* Contacts Section */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5 mb-6">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
              <Phone className="w-4 h-4 text-red-500" />
            </div>
            Контакты
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                <Phone className="w-3.5 h-3.5 inline mr-1" />
                Телефон <span className="text-red-400">*</span>
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={e => updateForm('phone', e.target.value)}
                placeholder="+7 (999) 123-45-67"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                <MessageCircle className="w-3.5 h-3.5 inline mr-1" />
                WhatsApp
              </label>
              <input
                type="tel"
                value={form.whatsapp}
                onChange={e => updateForm('whatsapp', e.target.value)}
                placeholder="+7 (999) 123-45-67"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                <Send className="w-3.5 h-3.5 inline mr-1" />
                Telegram
              </label>
              <input
                type="text"
                value={form.telegram}
                onChange={e => updateForm('telegram', e.target.value)}
                placeholder="@username"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
              />
              <p className="text-xs text-gray-400 mt-1">Введите ваш username или номер телефона</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                <Globe className="w-3.5 h-3.5 inline mr-1" />
                ВКонтакте
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                  vk.com/
                </span>
                <input
                  type="text"
                  value={form.vk}
                  onChange={e => updateForm('vk', e.target.value)}
                  placeholder="id или username"
                  className="w-full pl-[72px] pr-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">Ваш ID или короткое имя</p>
            </div>
          </div>
        </div>

        {/* Delivery Section */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5 mb-6">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
              <Truck className="w-4 h-4 text-red-500" />
            </div>
            Адрес доставки
          </h3>

          {/* Delivery Type */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">
              Способ доставки <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(Object.entries(DELIVERY_TYPE_LABELS) as [DeliveryType, string][]).map(
                ([key, label]) => {
                  const icons: Record<DeliveryType, React.ReactNode> = {
                    cdek_pickup: <Package className="w-5 h-5" />,
                    cdek_door: <Truck className="w-5 h-5" />,
                    cargo: <Package className="w-5 h-5" />,
                    courier_moscow: <Truck className="w-5 h-5" />,
                  };
                  const descriptions: Record<DeliveryType, string> = {
                    cdek_pickup: 'Забрать из пункта СДЭК',
                    cdek_door: 'Курьер СДЭК до двери',
                    cargo: 'Карго-доставка',
                    courier_moscow: 'Курьер по Москве',
                  };
                  const isSelected = form.deliveryType === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        updateForm('deliveryType', key);
                      }}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 transition text-left ${
                        isSelected
                          ? 'border-red-400 bg-red-50/50 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isSelected
                            ? 'bg-gradient-to-br from-red-500 to-orange-500 text-white'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {icons[key]}
                      </div>
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            isSelected ? 'text-red-600' : 'text-gray-700'
                          }`}
                        >
                          {label}
                        </p>
                        <p className="text-xs text-gray-400">{descriptions[key]}</p>
                      </div>
                      <div className="ml-auto">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isSelected ? 'border-red-500' : 'border-gray-300'
                          }`}
                        >
                          {isSelected && (
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                          )}
                        </div>
                      </div>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* CDEK Manual Address */}
          {form.deliveryType === 'cdek_pickup' && (
            <div className="bg-orange-50/50 rounded-xl p-5 border border-orange-100 space-y-4">
              <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500" />
                Адрес офиса СДЭК
              </h4>

              <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-blue-700">
                  Найдите ближайший пункт выдачи на сайте{' '}
                  <a
                    href="https://www.cdek.ru/ru/offices"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline hover:text-blue-800"
                  >
                    cdek.ru/offices
                  </a>{' '}
                  и укажите его данные ниже.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    <Building2 className="w-3.5 h-3.5 inline mr-1" />
                    Город <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.profileCdekCity}
                    onChange={e => updateForm('profileCdekCity', e.target.value)}
                    placeholder="Москва"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    <MapPin className="w-3.5 h-3.5 inline mr-1" />
                    Улица <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.profileCdekStreet}
                    onChange={e => updateForm('profileCdekStreet', e.target.value)}
                    placeholder="ул. Тверская"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Дом <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.profileCdekHouse}
                    onChange={e => updateForm('profileCdekHouse', e.target.value)}
                    placeholder="д. 25"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Помещение / строение
                  </label>
                  <input
                    type="text"
                    value={form.profileCdekBuilding}
                    onChange={e => updateForm('profileCdekBuilding', e.target.value)}
                    placeholder="стр. 1, корп. 2"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Офис
                  </label>
                  <input
                    type="text"
                    value={form.profileCdekOffice}
                    onChange={e => updateForm('profileCdekOffice', e.target.value)}
                    placeholder="оф. 5"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">
                  <Hash className="w-3.5 h-3.5 inline mr-1" />
                  Номер отделения СДЭК
                </label>
                <input
                  type="text"
                  value={form.profileCdekBranchNumber}
                  onChange={e => updateForm('profileCdekBranchNumber', e.target.value)}
                  placeholder="MSK-E1, NSK-5 и т.д."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Код отделения можно узнать на сайте СДЭК
                </p>
              </div>

              {/* Preview of entered address */}
              {cdekAddressPreview && (
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    Ваш адрес СДЭК
                  </p>
                  <p className="text-sm font-medium text-gray-800">{cdekAddressPreview}</p>
                  {form.profileCdekBranchNumber && (
                    <p className="text-xs text-gray-500 mt-1">
                      Отделение №{form.profileCdekBranchNumber}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Address field for non-pickup delivery */}
          {form.deliveryType && form.deliveryType !== 'cdek_pickup' && (
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                <MapPin className="w-3.5 h-3.5 inline mr-1" />
                Адрес доставки
              </label>
              <textarea
                value={form.address}
                onChange={e => updateForm('address', e.target.value)}
                placeholder="Город, улица, дом, квартира, индекс"
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm resize-none"
              />
            </div>
          )}

          {form.deliveryType === 'cdek_pickup' && (
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                <MapPin className="w-3.5 h-3.5 inline mr-1" />
                Дополнительная информация
              </label>
              <textarea
                value={form.address}
                onChange={e => updateForm('address', e.target.value)}
                placeholder="ФИО получателя (если отличается), телефон для связи"
                rows={2}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm resize-none"
              />
            </div>
          )}
        </div>

        {/* Save */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25 text-sm"
          >
            <Save className="w-4 h-4" />
            Сохранить изменения
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-green-600 text-sm font-medium bg-green-50 px-4 py-2 rounded-xl">
              <CheckCircle2 className="w-4 h-4" />
              Данные успешно сохранены!
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
