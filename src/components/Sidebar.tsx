import React from 'react';
import {
  ShoppingBag,
  LayoutDashboard,
  PlusCircle,
  ClipboardList,
  User,
  LogOut,
  X,
  Search,
  Pill,
  Wallet,
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  userName: string;
  userEmail: string;
  userAvatar?: string;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  onLogout,
  userName,
  userEmail,
  userAvatar,
  mobileOpen,
  onMobileClose,
}) => {
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Личный кабинет' },
    { id: 'new-order', icon: PlusCircle, label: 'Создать заказ' },
    { id: 'orders', icon: ClipboardList, label: 'Мои заказы' },
    { id: 'search-request', icon: Search, label: 'Поиск товара' },
    { id: 'medicine-order', icon: Pill, label: 'Лекарства / витамины' },
    { id: 'balance', icon: Wallet, label: 'Баланс' },
    { id: 'profile', icon: User, label: 'Профиль' },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between p-6 pb-4">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 hover:opacity-80 transition"
        >
          <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
            <ShoppingBag className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900">
            Turk<span className="text-red-500">Buy</span>
          </span>
        </button>
        <button onClick={onMobileClose} className="lg:hidden text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* User Info */}
      <div className="mx-4 mb-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-3 border border-red-100/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-red-500/20 overflow-hidden flex-shrink-0">
            {userAvatar ? (
              <img src={userAvatar} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                {userName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-gray-900 text-sm truncate">{userName}</div>
            <div className="text-xs text-gray-500 truncate">{userEmail}</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(item => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                onMobileClose();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive
                  ? 'bg-red-50 text-red-600 border border-red-100'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-red-500' : ''}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-gray-100">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition"
        >
          <LogOut className="w-5 h-5" />
          Выйти
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-gray-100">
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={onMobileClose}></div>
          <aside className="relative w-72 h-full bg-white shadow-xl">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
};
