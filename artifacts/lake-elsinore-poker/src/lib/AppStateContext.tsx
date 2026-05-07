import { createContext, useContext, useState, ReactNode } from "react";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  kind?: "merch" | "food";
};

type WaitlistEntry = {
  gameId: string;
  gameName: string;
  position: number;
  etaMinutes: number;
};

type SeatInfo = { table: string; seat: string };

type AppState = {
  waitlist: WaitlistEntry | null;
  joinWaitlist: (gameId: string, gameName: string) => void;
  leaveWaitlist: () => void;
  
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  decrementFromCart: (id: string) => void;
  clearCart: () => void;
  
  alerts: Record<string, boolean>;
  toggleAlert: (alertId: string) => void;

  playerName: string;
  seat: SeatInfo | null;
  setSeat: (seat: SeatInfo | null) => void;
};

const AppStateContext = createContext<AppState | undefined>(undefined);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [waitlist, setWaitlist] = useState<WaitlistEntry | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [alerts, setAlerts] = useState<Record<string, boolean>>({
    "1-2-nlh": true,
    "2-5-nlh": false,
    "5-10-nlh": false,
    "plo": false,
    "tournaments": true,
  });
  const [seat, setSeat] = useState<SeatInfo | null>(null);
  const playerName = "James Bond";

  const joinWaitlist = (gameId: string, gameName: string) => {
    setWaitlist({
      gameId,
      gameName,
      position: Math.floor(Math.random() * 5) + 3,
      etaMinutes: Math.floor(Math.random() * 30) + 15,
    });
  };

  const leaveWaitlist = () => setWaitlist(null);

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const decrementFromCart = (id: string) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const toggleAlert = (alertId: string) => {
    setAlerts((prev) => ({ ...prev, [alertId]: !prev[alertId] }));
  };

  return (
    <AppStateContext.Provider
      value={{
        waitlist,
        joinWaitlist,
        leaveWaitlist,
        cart,
        addToCart,
        removeFromCart,
        decrementFromCart,
        clearCart,
        alerts,
        toggleAlert,
        playerName,
        seat,
        setSeat,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error("useAppState must be used within an AppStateProvider");
  }
  return context;
}
