import React, { useState } from 'react';
import {
  Search,
  Upload,
  Camera,
  Tag,
  DollarSign,
  MessageSquare,
  CheckCircle2,
  ArrowLeft,
  AlertCircle,
} from 'lucide-react';

interface SearchRequestProps {
  onNavigate: (page: string) => void;
}

export const SearchRequest: React.FC<SearchRequestProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [form, setForm] = useState({
    description: '',
    desiredPrice: '',
    brand: '',
  });

  const updateForm = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.description.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Запрос отправлен!</h2>
        <p className="text-gray-500 mb-2">
          Ваш запрос на поиск товара успешно отправлен.
        </p>
        <p className="text-sm text-gray-400 mb-8">
          Мы свяжемся с вами после обработки запроса и сообщим стоимость и сроки.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => onNavigate('dashboard')}
            className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25"
          >
            Личный кабинет
          </button>
          <button
            onClick={() => {
              setSubmitted(false);
              setPhotoPreview(null);
              setForm({ description: '', desiredPrice: '', brand: '' });
            }}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition"
          >
            Новый запрос
          </button>
        </div>
      </div>
    );
  }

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
        <h1 className="text-2xl font-extrabold text-gray-900">Поиск товара</h1>
        <p className="text-sm text-gray-500 mt-1">
          Не нашли нужный товар? Отправьте фото, описание или желаемую цену, и мы поможем найти его в Турции.
        </p>
      </div>

      {/* How it works */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-2xl p-5 mb-8">
        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
          <Search className="w-4 h-4 text-red-500" />
          Как это работает
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { step: '1', text: 'Опишите товар, загрузите фото или укажите бренд' },
            { step: '2', text: 'Мы найдём поставщиков и предложим варианты' },
            { step: '3', text: 'Согласуем цену и оформим заказ' },
          ].map((item) => (
            <div key={item.step} className="flex items-start gap-3">
              <div className="w-7 h-7 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                {item.step}
              </div>
              <p className="text-sm text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Paid service notice */}
      <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-8 flex gap-3">
        <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-orange-800">
          <p className="font-semibold mb-1">Услуга поиска товара является платной</p>
          <p>Стоимость согласовывается отдельно и зависит от сложности поиска. После получения вашего запроса мы сообщим стоимость и сроки выполнения.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <Camera className="w-4 h-4 text-red-500" />
            Загрузить фото
          </h3>
          <p className="text-sm text-gray-500">Загрузите фото товара, который вы ищете (если есть)</p>
          <div className="relative">
            {photoPreview ? (
              <div className="relative">
                <img
                  src={photoPreview}
                  alt="Превью"
                  className="w-full max-h-64 object-contain rounded-xl border border-gray-200"
                />
                <button
                  type="button"
                  onClick={() => setPhotoPreview(null)}
                  className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm hover:bg-red-600 transition"
                >
                  ✕
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl p-8 cursor-pointer hover:border-red-300 hover:bg-red-50/30 transition">
                <Upload className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-sm text-gray-500 font-medium">Нажмите для загрузки фото</span>
                <span className="text-xs text-gray-400 mt-1">JPG, PNG до 10 МБ</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-red-500" />
            Описание товара
          </h3>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">
              Описание товара <span className="text-red-500">*</span>
            </label>
            <textarea
              value={form.description}
              onChange={e => updateForm('description', e.target.value)}
              placeholder="Опишите товар, который вы ищете: название, модель, характеристики, материал и т.д."
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                <DollarSign className="w-3.5 h-3.5 inline mr-1" />
                Желаемая цена
              </label>
              <input
                type="text"
                value={form.desiredPrice}
                onChange={e => updateForm('desiredPrice', e.target.value)}
                placeholder="Например: до 100€"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition text-sm"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                <Tag className="w-3.5 h-3.5 inline mr-1" />
                Бренд <span className="text-gray-400 font-normal">(необязательно)</span>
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
        </div>

        <button
          type="submit"
          disabled={!form.description.trim()}
          className="w-full py-3.5 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold rounded-xl transition shadow-lg shadow-red-500/25 disabled:shadow-none text-sm"
        >
          Отправить запрос
        </button>
      </form>
    </div>
  );
};
