import { foodMenu } from "@/lib/mockData";
import { useAppState } from "@/lib/AppStateContext";
import { Plus, ShoppingBag, Coffee, BellRing } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Food() {
  const { cart, addToCart, clearCart } = useAppState();
  const [orderSent, setOrderSent] = useState(false);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const categories = Array.from(new Set(foodMenu.map(item => item.category)));

  const handleSendOrder = () => {
    setOrderSent(true);
    clearCart();
    setTimeout(() => setOrderSent(false), 3000);
  };

  return (
    <div className="p-4 flex flex-col min-h-full pb-32">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-white mb-2">Table Service</h2>
        <p className="text-sm text-muted-foreground">Order to your seat or request assistance.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8">
        <button className="bg-secondary border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-primary/50 transition-colors active:scale-95">
          <Coffee className="w-6 h-6 text-primary" />
          <span className="text-sm font-medium text-white">Drink Refill</span>
        </button>
        <button className="bg-secondary border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-primary/50 transition-colors active:scale-95">
          <BellRing className="w-6 h-6 text-primary" />
          <span className="text-sm font-medium text-white">Call Floor</span>
        </button>
      </div>

      <div className="space-y-8">
        {categories.map(category => (
          <div key={category}>
            <h3 className="text-lg font-serif text-white mb-4">{category}</h3>
            <div className="space-y-3">
              {foodMenu.filter(item => item.category === category).map(item => (
                <div key={item.id} className="bg-card border border-border rounded-2xl p-4 flex justify-between items-center">
                  <div className="flex-1 pr-4">
                    <h4 className="font-medium text-white mb-1">{item.name}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>
                    <p className="text-sm text-primary font-medium mt-2">${item.price}</p>
                  </div>
                  <button 
                    onClick={() => addToCart(item)}
                    className="w-10 h-10 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors shrink-0"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Cart floating bar */}
      <AnimatePresence>
        {cartCount > 0 && !orderSent && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-24 left-4 right-4 z-50 max-w-[358px] mx-auto md:left-auto md:right-auto md:w-[358px]"
          >
            <div className="bg-primary text-primary-foreground rounded-2xl p-4 shadow-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black/20 rounded-full flex items-center justify-center relative">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold">Table 4, Seat 2</p>
                  <p className="text-xs opacity-80">${cartTotal.toFixed(2)} Total</p>
                </div>
              </div>
              <button 
                onClick={handleSendOrder}
                className="bg-black text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-black/80 transition-colors"
              >
                Send Order
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {orderSent && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <div className="bg-card border border-border p-6 rounded-3xl flex flex-col items-center text-center max-w-sm w-full shadow-2xl">
              <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif text-white mb-2">Order Sent</h3>
              <p className="text-sm text-muted-foreground mb-6">Your items will be brought to your table shortly.</p>
              <button onClick={() => setOrderSent(false)} className="w-full py-3 bg-secondary text-white rounded-xl">Dismiss</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Check(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
