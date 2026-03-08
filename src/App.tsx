import { useState, useEffect, useCallback } from 'react';
import { Menu } from 'lucide-react';
import { User, Order, Page } from './types';
import {
  getCurrentUser,
  logoutUser,
  updateUser,
  getUserOrders,
  createOrder,
  cancelOrder,
  getOrderById,
  seedDemoOrders,
  seedTestUser,
  seedDemoPayments,
  confirmOrderCalculation,
  addMessageToOrder,
  reorderFromExisting,
  CreateOrderData,
} from './store';
import { Landing } from './components/Landing';
import { Auth } from './components/Auth';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { NewOrder } from './components/NewOrder';
import { OrderList } from './components/OrderList';
import { OrderDetail } from './components/OrderDetail';
import { Profile } from './components/Profile';
import { ProductSearch } from './components/ProductSearch';
import { SearchRequest } from './components/SearchRequest';
import { Balance } from './components/Balance';

export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [page, setPage] = useState<Page>('landing');
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    seedTestUser();
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setPage('dashboard');
      seedDemoOrders(currentUser.id);
      seedDemoPayments(currentUser.id);
      setOrders(getUserOrders(currentUser.id));
    }
  }, []);

  const refreshOrders = useCallback(() => {
    if (user) {
      setOrders(getUserOrders(user.id));
    }
  }, [user]);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    seedDemoOrders(loggedInUser.id);
    seedDemoPayments(loggedInUser.id);
    setOrders(getUserOrders(loggedInUser.id));
    setPage('dashboard');
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setPage('landing');
    setOrders([]);
  };

  const handleNavigate = (targetPage: string, data?: string) => {
    if (targetPage === 'order-detail' && data) {
      setSelectedOrderId(data);
    }
    setPage(targetPage as Page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleCreateOrder = (data: CreateOrderData) => {
    if (!user) return;
    createOrder(user.id, data);
    refreshOrders();
  };

  const handleCancelOrder = (orderId: string) => {
    cancelOrder(orderId);
    refreshOrders();
    setPage('orders');
  };

  const handleConfirmCalculation = (orderId: string) => {
    confirmOrderCalculation(orderId);
    refreshOrders();
  };

  const handleReorder = (sourceOrder: Order) => {
    if (!user) return;
    reorderFromExisting(user.id, sourceOrder);
    refreshOrders();
    setPage('orders');
  };

  const handleSendMessage = (orderId: string, text: string) => {
    if (!user) return;
    addMessageToOrder(orderId, {
      orderId,
      sender: 'user',
      senderName: user.name,
      text,
      attachments: [],
      isCalculation: false,
    });
    refreshOrders();
  };

  const handleUpdateUser = (updatedUser: User) => {
    updateUser(updatedUser);
    setUser(updatedUser);
  };

  const handleBalanceUpdate = () => {
    const fresh = getCurrentUser();
    if (fresh) setUser(fresh);
  };

  // Landing page
  if (page === 'landing') {
    return <Landing onNavigate={handleNavigate} />;
  }

  // Auth page
  if (page === 'auth') {
    return <Auth onLogin={handleLogin} onBack={() => setPage('landing')} />;
  }

  // Product Search page (public)
  if (page === 'product-search') {
    return <ProductSearch onNavigate={handleNavigate} isLoggedIn={!!user} />;
  }

  // Dashboard pages (need auth)
  if (!user) {
    setPage('landing');
    return null;
  }

  const selectedOrder = selectedOrderId ? getOrderById(selectedOrderId) : undefined;

  const renderContent = () => {
    switch (page) {
      case 'dashboard':
        return <Dashboard orders={orders} onNavigate={handleNavigate} />;
      case 'new-order':
        return <NewOrder onSubmit={handleCreateOrder} onNavigate={handleNavigate} />;
      case 'medicine-order':
        return <NewOrder onSubmit={handleCreateOrder} onNavigate={handleNavigate} initialOrderType="medicine" />;
      case 'orders':
        return <OrderList orders={orders} onNavigate={handleNavigate} />;
      case 'order-detail':
        if (!selectedOrder) {
          return (
            <div className="text-center py-16">
              <p className="text-gray-500">Заказ не найден</p>
              <button
                onClick={() => setPage('orders')}
                className="mt-4 text-red-500 hover:text-red-600 font-medium"
              >
                Вернуться к заказам
              </button>
            </div>
          );
        }
        return (
          <OrderDetail
            order={selectedOrder}
            onBack={() => setPage('orders')}
            onCancel={handleCancelOrder}
            onConfirmCalculation={handleConfirmCalculation}
            onReorder={handleReorder}
            onSendMessage={handleSendMessage}
            onNavigate={handleNavigate}
          />
        );
      case 'search-request':
        return <SearchRequest onNavigate={handleNavigate} />;
      case 'balance':
        return <Balance userId={user.id} balance={user.balance || 0} onBalanceUpdate={handleBalanceUpdate} />;
      case 'profile':
        return <Profile user={user} onUpdate={handleUpdateUser} />;
      default:
        return <Dashboard orders={orders} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        currentPage={page}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        userName={user.name}
        userEmail={user.email}
        userAvatar={user.avatar}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Mobile header */}
        <div className="lg:hidden sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-sm font-bold text-gray-900">
              Turk<span className="text-red-500">Buy</span>
            </span>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-red-500/20 overflow-hidden">
              {user.avatar ? (
                <img src={user.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </div>
        </div>

        <main className="p-4 sm:p-6 lg:p-8">{renderContent()}</main>
      </div>
    </div>
  );
}
