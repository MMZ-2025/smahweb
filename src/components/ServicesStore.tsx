import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, CheckCheck, Trash2, ArrowRight, ShieldCheck, X, CreditCard, Lock, Sparkles, Building2 } from 'lucide-react';
import { ServicePackage, StoreOrder } from '../types';
import { translations } from '../translations';

interface ServicesStoreProps {
  packages: ServicePackage[];
  cart: ServicePackage[];
  onAddToCart: (pkg: ServicePackage) => void;
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  language: 'en' | 'es' | 'fr';
  theme: string;
  onAddNotification: (title: string, message: string, type: 'inquiry' | 'order' | 'booking' | 'system' | 'security') => void;
  onSubmitOrder: (orderPayload: any) => Promise<boolean>;
}

export default function ServicesStore({
  packages,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
  language,
  theme,
  onAddNotification,
  onSubmitOrder
}: ServicesStoreProps) {
  const t = translations[language];

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState<StoreOrder | null>(null);

  // Checkout inputs
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvc, setCvc] = useState('654');
  const [fiverrUsername, setFiverrUsername] = useState('');
  const [linkFiverr, setLinkFiverr] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const cartTotal = cart.reduce((acc, curr) => acc + curr.price, 0);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || cart.length === 0) return;
    setCheckoutLoading(true);
    try {
      const primaryItem = cart[0];
      const orderPayload = {
        clientName,
        clientEmail,
        packageId: primaryItem.id,
        packageTitle: primaryItem.title,
        amount: cartTotal,
        fiverrUsername: fiverrUsername || undefined,
        fiverrOrderLinked: linkFiverr
      };

      const success = await onSubmitOrder(orderPayload);
      if (success) {
        const mockOrder: StoreOrder = {
          id: `ord-${Date.now()}`,
          clientName,
          clientEmail,
          packageId: primaryItem.id,
          packageTitle: primaryItem.title,
          amount: cartTotal,
          paymentStatus: 'paid',
          orderStatus: 'pending',
          fiverrUsername: fiverrUsername || undefined,
          fiverrOrderLinked: linkFiverr,
          createdAt: new Date().toISOString()
        };

        setCheckoutSuccess(mockOrder);
        onClearCart();
        setCheckoutOpen(false);
        onAddNotification(
          "Secure Checkout Completed",
          `Client ${clientName} purchased ${primaryItem.title}. Transferred securely.`,
          "order"
        );
      }
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="font-sans px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 space-y-12" id="store-root">
      
      {/* Intro section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-red-900 bg-red-950/20 text-[10px] uppercase font-mono text-red-500 font-extrabold tracking-wider">
          <Sparkles className="w-3 C-3 animate-pulse text-red-500" />
          <span>Secured Service Architecture Marketplace</span>
        </div>
        <h2 className="text-4xl font-black tracking-tighter text-white">
          SmahWeb <span className="text-red-650">E-Commerce Marketplace</span>
        </h2>
        <p className="text-sm text-neutral-400 leading-relaxed">
          Select premium customized application architectures, secure Shopify/React platforms, or technical SEO algorithm updates. Check out safely below or hire directly via our validated Fiverr portal links.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core Product Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6" id="product-cards-grid">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="group p-6 rounded-2xl border bg-neutral-950/40 border-neutral-900 flex flex-col justify-between transition-all hover:border-red-650 hover:shadow-2xl hover:shadow-red-950/10"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-red-500 font-bold">
                      {pkg.category}
                    </span>
                    <h3 className="font-extrabold text-lg text-white mt-1 group-hover:text-red-500 transition-colors">
                      {pkg.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-red-500 font-mono">
                      ${pkg.price}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  {pkg.description}
                </p>

                {/* Delivery details badge metrics */}
                <div className="flex gap-4 text-[11px] text-neutral-500 font-mono border-y py-2 border-neutral-900">
                  <span>Delivery: <strong className="text-white">{pkg.deliveryDays} Days</strong></span>
                  <span>Revisions: <strong className="text-white">{pkg.revisions} Revisions</strong></span>
                </div>

                {/* Listing check ticks */}
                <ul className="space-y-2 pt-1">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                      <CheckCheck className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 space-y-2.5">
                <button
                  onClick={() => onAddToCart(pkg)}
                  id={`add-cart-${pkg.id}`}
                  className="w-full py-2.5 bg-red-650 hover:bg-red-600 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] transition-transform shadow-lg shadow-red-950"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add To Selection</span>
                </button>
                <a
                  href={pkg.fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-center mt-2 border border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-900 hover:border-red-950 transition-colors"
                >
                  Order Securely on Fiverr
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Shopping Cart Side panel */}
        <div className="p-6 rounded-2xl border bg-neutral-950/60 border-neutral-900 h-fit space-y-6">
          <div>
            <h3 className="font-extrabold text-base text-white flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-red-500" />
              <span>{t.cartTitle}</span>
            </h3>
            <p className="text-[11px] text-neutral-500">
              Manage your selected digital packages before launching checkout.
            </p>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {cart.length === 0 ? (
              <div className="text-center py-10 text-neutral-500 border border-dashed rounded-xl border-neutral-900 space-y-2">
                <ShoppingCart className="w-5 h-5 mx-auto opacity-30 text-red-500 animate-pulse" />
                <p className="text-xs">No packages selected style list.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border flex items-center justify-between text-xs bg-black/60 border-neutral-910 transition-colors"
                >
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <span className="text-[10px] text-red-500 font-mono font-bold">${item.price}</span>
                  </div>
                  <button
                    onClick={() => onRemoveFromCart(item.id)}
                    id={`remove-cart-${item.id}`}
                    className="text-neutral-500 hover:text-red-500 p-1 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="pt-4 border-t border-neutral-900 space-y-4">
              <div className="flex items-center justify-between font-bold text-sm">
                <span>{t.checkoutPrice}</span>
                <span className="text-lg font-mono text-red-500">${cartTotal}</span>
              </div>
              <button
                onClick={() => setCheckoutOpen(true)}
                id="cart-checkout-trigger"
                className="w-full py-3 bg-red-650 hover:bg-red-600 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-red-950 hover:scale-[1.01] transition-transform"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Receipt Pop-up Modal */}
      <AnimatePresence>
        {checkoutSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              id="checkout-success-modal"
              className="max-w-md w-full p-6 rounded-2xl shadow-3xl text-center space-y-4 border bg-neutral-950 border-red-650 text-white"
            >
              <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center mx-auto shadow-md shadow-red-500/20">
                <ShieldCheck className="w-6 h-6 animate-pulse" />
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-red-500 font-bold">Secure Order Verified</span>
                <h3 className="font-extrabold text-xl text-white mt-1">
                  Payment Receipt Generated!
                </h3>
              </div>

              <div className="p-4 rounded-xl text-left space-y-2 text-xs font-mono bg-black border border-neutral-900">
                <div className="flex justify-between border-b border-neutral-900 pb-1.5 opacity-80">
                  <span>Order Reference ID:</span>
                  <span className="font-bold text-red-500">{checkoutSuccess.id}</span>
                </div>
                <div className="flex justify-between border-b border-neutral-900 pb-1.5 opacity-80">
                  <span>Client Dossier:</span>
                  <span className="font-bold text-white">{checkoutSuccess.clientName}</span>
                </div>
                <div className="flex justify-between border-b border-neutral-900 pb-1.5 opacity-80">
                  <span>Product Package:</span>
                  <span className="font-bold text-white text-right line-clamp-1">{checkoutSuccess.packageTitle}</span>
                </div>
                <div className="flex justify-between border-b border-neutral-900 pb-1.5 opacity-80">
                  <span>Fiverr Order Link:</span>
                  <span className="font-bold text-red-500">{checkoutSuccess.fiverrOrderLinked ? `ACTIVE (@${checkoutSuccess.fiverrUsername || 'pending'})` : 'OFFLINE'}</span>
                </div>
                <div className="flex justify-between pt-1 font-bold text-sm text-red-500">
                  <span>Cleared Amount:</span>
                  <span>${checkoutSuccess.amount}</span>
                </div>
              </div>

              <p className="text-xs text-neutral-400 leading-relaxed">
                Thank you! Your custom code architecture is officially scheduled. If you provided your Fiverr details, SmahWeb will instantly synchronize progress streams to your client project thread.
              </p>

              <button
                onClick={() => setCheckoutSuccess(null)}
                id="close-success-btn"
                className="w-full py-2.5 bg-red-650 text-white font-bold rounded-xl text-xs hover:bg-red-600 transition-colors"
              >
                Return to Store
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Checkout Input Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              id="checkout-billing-modal"
              className="max-w-md w-full rounded-2xl shadow-3xl overflow-hidden border bg-neutral-950 border-red-650 text-white"
            >
              {/* Header */}
              <div className="p-4 border-b flex items-center justify-between bg-black border-neutral-900">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-red-500" />
                  <h3 className="font-bold text-sm">Secure Stripe Payment Gateway</h3>
                </div>
                <button
                  onClick={() => setCheckoutOpen(false)}
                  id="close-billing-btn"
                  className="text-neutral-550 hover:text-white transition-colors p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body form */}
              <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-4">
                <div className="text-center pb-2 border-b border-dashed border-neutral-900">
                  <span className="text-xs text-neutral-500">Cleared Package Cost</span>
                  <div className="text-3xl font-black font-mono text-red-500 mt-0.5">
                    ${cartTotal}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-neutral-400">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Sarah Mitchell"
                    id="checkout-client-name"
                    className="w-full px-3 py-2 text-xs rounded-lg outline-none border bg-black border-neutral-900 text-white focus:border-red-500 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-neutral-400">Contact Email Address</label>
                  <input
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="e.g. sarah@dailygrind.coffee"
                    id="checkout-client-email"
                    className="w-full px-3 py-2 text-xs rounded-lg outline-none border bg-black border-neutral-900 text-white focus:border-red-500 transition-all"
                  />
                </div>

                {/* Credit card billing inputs layout */}
                <div className="p-4 rounded-xl border space-y-3 bg-black/60 border-neutral-900">
                  <div className="flex items-center justify-between text-[11px] text-neutral-400 font-bold border-b pb-1 border-neutral-900">
                    <span className="flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-red-500" />
                      <span>Card Details (Secured Sandboxed Demo)</span>
                    </span>
                    <Lock className="w-3.5 h-3.5 text-red-500" />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-neutral-500">Card Number</label>
                    <input
                      type="text"
                      className="w-full px-2.5 py-1 text-xs outline-none bg-transparent border-b font-mono text-white border-neutral-900 focus:border-red-500"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-neutral-500">Expiry Date</label>
                      <input
                        type="text"
                        className="w-full px-2.5 py-1 text-xs outline-none bg-transparent border-b font-mono text-white border-neutral-900 focus:border-red-500"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-neutral-500">CVC Code</label>
                      <input
                        type="text"
                        className="w-full px-2.5 py-1 text-xs outline-none bg-transparent border-b font-mono text-white border-neutral-900 focus:border-red-500"
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Fiverr options */}
                <div className="p-3.5 rounded-lg border border-red-500/10 bg-red-500/5 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-[11px] font-bold text-red-500">
                        Link Fiverr Account Pipeline?
                      </h4>
                      <p className="text-[9px] text-neutral-400">
                        Deliver code revisions and track issues directly through SmahWeb’s registered gig thread.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={linkFiverr}
                      onChange={(e) => setLinkFiverr(e.target.checked)}
                      id="checkout-fiverr-link-option"
                      className="w-4 h-4 rounded Accent-red-650 cursor-pointer"
                    />
                  </div>
                  {linkFiverr && (
                    <input
                      type="text"
                      required
                      value={fiverrUsername}
                      onChange={(e) => setFiverrUsername(e.target.value)}
                      placeholder="Your Fiverr user ID (e.g. m_ortiz)"
                      id="checkout-fiverr-user"
                      className="px-3 py-1 text-xs rounded border border-neutral-900 bg-black text-white outline-none focus:border-red-500"
                    />
                  )}
                </div>

                <button
                  type="submit"
                  id="checkout-payload-submit"
                  disabled={checkoutLoading}
                  className="w-full py-2.5 bg-red-650 hover:bg-red-600 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-lg active:scale-95 transition-transform"
                >
                  <Lock className="w-3.5 h-3.5 text-white" />
                  <span>{checkoutLoading ? 'Processing secure tokens...' : `Confirm Payment of $${cartTotal}`}</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
