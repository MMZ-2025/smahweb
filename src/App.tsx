import { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeHero from './components/HomeHero';
import ServicesStore from './components/ServicesStore';
import PortfolioShowcase from './components/PortfolioShowcase';
import BlogsSection from './components/BlogsSection';
import BookingSystem from './components/BookingSystem';
import AdminDashboard from './components/AdminDashboard';
import ChatWidget from './components/ChatWidget';
import NotificationManager, { AppNotification } from './components/NotificationManager';
import { 
  PortfolioItem, 
  ServicePackage, 
  BlogPost, 
  Appointment, 
  LeadInquiry, 
  StoreOrder, 
  Testimonial 
} from './types';
import { ShoppingBag, X } from 'lucide-react';
import { translations } from './translations';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [language, setLanguage] = useState<'en' | 'es' | 'fr'>('en');
  const [theme, setTheme] = useState<string>('red-black-white');

  // Real data state
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
  const [packages, setPackages] = useState<ServicePackage[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  
  // Back-office data states
  const [inquiries, setInquiries] = useState<LeadInquiry[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [orders, setOrders] = useState<StoreOrder[]>([]);

  // Cart & Notifications state
  const [cart, setCart] = useState<ServicePackage[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  // Add Notification toaster helper
  const addNotification = (title: string, message: string, type: 'inquiry' | 'order' | 'booking' | 'system' | 'security') => {
    const newAlert: AppNotification = {
      id: `alert-${Date.now()}`,
      title,
      message,
      type,
      timestamp: new Date().toLocaleTimeString()
    };
    setNotifications((prev) => [newAlert, ...prev]);
  };

  // Synchronize dynamic databases from server.ts
  const fetchAllData = async () => {
    try {
      const [pRes, sRes, tRes, bRes, iRes, kRes, oRes] = await Promise.all([
        fetch('/api/portfolios'),
        fetch('/api/packages'),
        fetch('/api/testimonials'),
        fetch('/api/blogs'),
        fetch('/api/inquiries'),
        fetch('/api/appointments'),
        fetch('/api/orders')
      ]);

      if (pRes.ok) setPortfolios(await pRes.json());
      if (sRes.ok) setPackages(await sRes.json());
      if (tRes.ok) setTestimonials(await tRes.json());
      if (bRes.ok) setBlogs(await bRes.json());
      if (iRes.ok) setInquiries(await iRes.json());
      if (kRes.ok) setAppointments(await kRes.json());
      if (oRes.ok) setOrders(await oRes.json());
    } catch (err) {
      console.warn("Could not retrieve full online dataset, loading cached fallback metrics.", err);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Post blog comment
  const handlePostComment = async (blogId: string, author: string, content: string) => {
    try {
      const res = await fetch(`/api/blogs/${blogId}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, content })
      });
      if (res.ok) {
        const updatedBlog = await res.json();
        setBlogs((prev) => prev.map((b) => (b.id === blogId ? updatedBlog : b)));
        return updatedBlog;
      }
    } catch (err) {
      console.error(err);
    }
    return null;
  };

  // Submit Inquiry
  const handleSubmitInquiry = async (inquiryPayload: any) => {
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiryPayload)
      });
      if (res.ok) {
        await fetchAllData();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  // Submit Booking
  const handleSubmitBooking = async (bookingPayload: any) => {
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload)
      });
      if (res.ok) {
        await fetchAllData();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  // Submit Store Checkout
  const handleSubmitOrder = async (orderPayload: any) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });
      if (res.ok) {
        await fetchAllData();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  // Update Back-office Records
  const handleUpdateInquiryStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/inquiries/${id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        await fetchAllData();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  const handleUpdateAppointmentStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/appointments/${id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        await fetchAllData();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  const handleUpdateOrderStatus = async (id: string, payload: any) => {
    try {
      const res = await fetch(`/api/orders/${id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        await fetchAllData();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  // Cart operations helper
  const handleAddToCart = (pkg: ServicePackage) => {
    setCart((prev) => {
      if (prev.some((item) => item.id === pkg.id)) {
        addNotification("Package already in cart", "You can only select one service package of each type.", "system");
        return prev;
      }
      addNotification(
        "Cart Updated",
        `Successfully added ${pkg.title} to e-commerce checkout.`,
        "system"
      );
      return [...prev, pkg];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    addNotification("Cart Updated", "Service package discarded from cart.", "system");
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const isDark = theme.includes('dark') || theme === 'neon-sunset';

  return (
    <div className={`min-h-screen transition-colors duration-300 flex flex-col ${
      theme === 'red-black-white'
        ? 'bg-black text-white selection:bg-red-600 selection:text-white'
        : theme === 'slate-dark' 
        ? 'bg-slate-950 text-slate-100' 
        : theme === 'slate-light'
        ? 'bg-white text-slate-800'
        : 'bg-zinc-950 text-zinc-100'
    }`}>
      {/* Global Toast Notification Engine */}
      <NotificationManager 
        notifications={notifications} 
        onClear={() => setNotifications([])} 
      />

      {/* Header controls */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
        cartCount={cart.length}
        setCartOpen={setCartOpen}
      />

      {/* Primary body router */}
      <main className="flex-1 w-full">
        {activeTab === 'home' && (
          <HomeHero
            language={language}
            theme={theme}
            setTheme={setTheme}
            onAddNotification={addNotification}
            onSubmitInquiry={handleSubmitInquiry}
          />
        )}

        {activeTab === 'services' && (
          <ServicesStore
            packages={packages}
            cart={cart}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            language={language}
            theme={theme}
            onAddNotification={addNotification}
            onSubmitOrder={handleSubmitOrder}
          />
        )}

        {activeTab === 'portfolio' && (
          <PortfolioShowcase
            portfolios={portfolios}
            language={language}
            theme={theme}
          />
        )}

        {activeTab === 'blogs' && (
          <BlogsSection
            blogs={blogs}
            theme={theme}
            onAddNotification={addNotification}
            onPostComment={handlePostComment}
          />
        )}

        {activeTab === 'booking' && (
          <BookingSystem
            language={language}
            theme={theme}
            onAddNotification={addNotification}
            onSubmitBooking={handleSubmitBooking}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard
            orders={orders}
            inquiries={inquiries}
            appointments={appointments}
            theme={theme}
            onAddNotification={addNotification}
            onUpdateInquiryStatus={handleUpdateInquiryStatus}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}
      </main>

      {/* Interactive Sticky Chatbot support */}
      <ChatWidget theme={theme} />

      {/* Global E-commerce Shopping Cart Drawer slider slide-over */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm" id="cart-drawer-root">
          <div className={`w-full max-w-md h-full p-6 flex flex-col justify-between border-l ${
            isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-4">
                <h3 className="text-base font-bold flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-red-500" />
                  <span>{translations[language].cartTitle}</span>
                </h3>
                <button 
                  onClick={() => setCartOpen(false)}
                  id="close-cart-drawer"
                  className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-850 cursor-pointer"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {cart.length === 0 ? (
                  <p className="text-xs text-slate-500 italic text-center py-10">Your e-commerce shopping cart is empty.</p>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="p-3 rounded-lg border flex items-center justify-between dark:border-slate-800">
                      <div>
                        <h4 className="text-xs font-bold">{item.title}</h4>
                        <span className="text-xs font-mono font-bold text-red-500">${item.price}</span>
                      </div>
                      <button 
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-slate-150 dark:border-slate-850 space-y-4">
                <div className="flex justify-between font-bold text-sm">
                  <span>Subtotal Amount:</span>
                  <span className="font-mono text-red-500 text-base">${cart.reduce((s, i) => s + i.price, 0)}</span>
                </div>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    setActiveTab('services');
                  }}
                  id="checkout-drawer-forward"
                  className="w-full py-2.5 bg-red-650 text-white hover:bg-red-500 text-xs font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Checkout Now</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Universal Footer Block */}
      <footer className={`py-8 text-center border-t transition-colors text-[11px] font-mono select-none ${
        theme === 'red-black-white'
          ? 'border-red-950 bg-black text-white'
          : 'border-slate-900 bg-slate-950 text-slate-500'
      }`}>
        <p className="uppercase tracking-wider font-bold">
          &copy; {new Date().getFullYear()} {translations[language].brand}. All rights reserved.
        </p>
        <p className="opacity-60 mt-1">
          Bespoke Digital Systems • Engineered for High-Performance Architectures, Search Engine Optimization (SEO), Core Latency Reduction, and Custom Software Solutions.
        </p>
      </footer>
    </div>
  );
}
