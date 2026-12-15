"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  BUDGET_ACCOUNTS,
  DEPARTMENTS,
  PRODUCTS,
  Product,
  USE_CASES,
  formatWarekiDateTime,
} from "@/data/products";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface StoredCartEntry {
  productId?: string;
  product?: { id?: string };
  quantity?: number;
}

export interface PurchaseRequestMeta {
  department: string;
  useCase: string;
  budgetAccount: string;
}

export interface ApprovalReceipt {
  approvalCode: string;
  approvedAt: string;
  approvedDateShort: string;
  meta: PurchaseRequestMeta;
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  toastMessage: string | null;
  lastReceipt: ApprovalReceipt | null;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  submitPurchaseRequest: (meta?: Partial<PurchaseRequestMeta>) => void;
  closeReceipt: () => void;
}

const STORAGE_KEY = "compliance_committee_cart_v1";

const CartContext = createContext<CartContextValue | undefined>(undefined);

const PRODUCT_MAP = new Map<string, Product>(
  PRODUCTS.map((product) => [product.id, product])
);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lastReceipt, setLastReceipt] = useState<ApprovalReceipt | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StoredCartEntry[];
        if (Array.isArray(parsed)) {
          const restored: CartItem[] = [];
          for (const entry of parsed) {
            const id = entry.productId ?? entry.product?.id;
            const qty = Number(entry.quantity);
            if (!id || !Number.isFinite(qty) || qty <= 0) continue;
            const canonical = PRODUCT_MAP.get(id);
            if (canonical) {
              restored.push({
                product: canonical,
                quantity: Math.min(99, Math.floor(qty)),
              });
            }
          }
          setItems(restored);
        }
      }
    } catch {
      // ignore corrupted localStorage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const serialized = items.map(({ product, quantity }) => ({
        productId: product.id,
        quantity,
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // ignore storage quota errors
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addItem = useCallback((product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: Math.min(99, i.quantity + quantity) }
            : i
        );
      }
      return [...prev, { product, quantity: Math.min(99, quantity) }];
    });
    setToastMessage(`「${product.shortName}」を承認済みカートへ追加しました`);
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId
          ? { ...i, quantity: Math.min(99, quantity) }
          : i
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () =>
      items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const submitPurchaseRequest = useCallback(
    (meta?: Partial<PurchaseRequestMeta>) => {
      if (items.length === 0) return;
      const randomNum = Math.floor(100000 + Math.random() * 900000);
      const now = new Date();
      const reiwa = Math.max(1, now.getFullYear() - 2018);
      const shortDate = `R${reiwa}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;

      setLastReceipt({
        approvalCode: `決裁第2026-${randomNum}号`,
        approvedAt: formatWarekiDateTime(now),
        approvedDateShort: shortDate,
        meta: {
          department: meta?.department || DEPARTMENTS[0],
          useCase: meta?.useCase || USE_CASES[0],
          budgetAccount: meta?.budgetAccount || BUDGET_ACCOUNTS[0],
        },
        items: [...items],
        totalPrice,
        totalItems,
      });
      setItems([]);
      setIsCartOpen(false);
    },
    [items, totalItems, totalPrice]
  );

  const openCart = useCallback(() => {
    setToastMessage(null);
    setIsCartOpen(true);
  }, []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const closeReceipt = useCallback(() => setLastReceipt(null), []);

  const value = useMemo(
    () => ({
      items,
      totalItems,
      totalPrice,
      isCartOpen,
      toastMessage,
      lastReceipt,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      submitPurchaseRequest,
      closeReceipt,
    }),
    [
      items,
      totalItems,
      totalPrice,
      isCartOpen,
      toastMessage,
      lastReceipt,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      submitPurchaseRequest,
      closeReceipt,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
