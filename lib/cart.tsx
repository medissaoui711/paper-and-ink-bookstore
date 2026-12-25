"use client";

/**
 * Cart state, persisted in the visitor's browser under the same
 * localStorage key as the single-file prototype: "paper-ink-cart".
 * Lines are { id, qty } exactly as the prototype stored them, so an
 * existing visitor cart carries over.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getBookById } from "./books";

export interface CartLine {
  id: number;
  qty: number;
}

const CART_KEY = "paper-ink-cart";
const MAX_QTY = 10;

interface CartContextValue {
  lines: CartLine[];
  count: number;
  addToCart: (id: number, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  removeLine: (id: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [toast, setToast] = useState<string>("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setLines(loadCart());
  }, []);

  const persist = useCallback((next: CartLine[]) => {
    setLines(next);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable (private mode): cart lives in memory only.
    }
  }, []);

  const addToCart = useCallback(
    (id: number, qty = 1) => {
      const current = loadCart();
      const line = current.find((i) => i.id === id);
      if (line) {
        line.qty = Math.min(MAX_QTY, line.qty + qty);
      } else {
        current.push({ id, qty });
      }
      persist(current);
      const book = getBookById(id);
      if (book) {
        setToast(`Added “${book.title}” to your cart`);
        if (toastTimer.current) clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(() => setToast(""), 2200);
      }
    },
    [persist],
  );

  const setQty = useCallback(
    (id: number, qty: number) => {
      const current = loadCart();
      const line = current.find((i) => i.id === id);
      if (!line) return;
      line.qty = Math.min(MAX_QTY, qty);
      persist(line.qty < 1 ? current.filter((i) => i.id !== id) : current);
    },
    [persist],
  );

  const removeLine = useCallback(
    (id: number) => persist(loadCart().filter((i) => i.id !== id)),
    [persist],
  );

  const clearCart = useCallback(() => persist([]), [persist]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((s, i) => s + i.qty, 0),
      addToCart,
      setQty,
      removeLine,
      clearCart,
    }),
    [lines, addToCart, setQty, removeLine, clearCart],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
