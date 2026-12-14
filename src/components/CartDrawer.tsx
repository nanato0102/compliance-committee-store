"use client";

import React, { useEffect } from "react";
import {
  FileSignature,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatYen } from "@/data/products";

export function CartDrawer() {
  const {
    items,
    totalItems,
    totalPrice,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    submitPurchaseRequest,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="承認済みカート"
      onClick={closeCart}
    >
      <aside
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-300 animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="bg-[#0F172A] text-white px-5 py-4 border-b-2 border-[#D97706] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-base font-black tracking-wide">
                承認済みカート
              </h2>
              <p className="text-[11px] text-slate-400">
                購買申請対象資材：{totalItems}点
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="カートを閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-slate-400" />
              </div>
              <p className="text-sm font-bold text-slate-700 mb-1.5">
                現在、購買申請対象の資材はありません
              </p>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs mb-6">
                職場の秩序維持および飲み会での安全確保に必要な対策資材をカタログより選定し、カートへ追加してください。
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="px-4 py-2 rounded bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                資材カタログへ戻る
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between text-xs text-slate-500 pb-1 border-b border-slate-200">
                <span>申請明細（税込）</span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-slate-400 hover:text-[#DC2626] underline transition-colors cursor-pointer"
                >
                  すべて取り下げる
                </button>
              </div>

              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 flex gap-3"
                >
                  <img
                    src={product.image}
                    alt={product.shortName}
                    className="w-20 h-16 object-cover rounded border border-slate-200 bg-white shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-slate-500 block">
                          {product.code}
                        </span>
                        <h3 className="text-xs font-bold text-[#0F172A] leading-snug line-clamp-2">
                          {product.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="p-1 text-slate-400 hover:text-[#DC2626] transition-colors shrink-0 cursor-pointer"
                        aria-label={`${product.shortName}を削除`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-slate-300 rounded bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          className="p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                          aria-label="数量を1減らす"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-black tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          className="p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                          aria-label="数量を1増やす"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 block">
                          単価 {formatYen(product.price)}
                        </span>
                        <span className="text-sm font-black text-[#0F172A] tabular-nums">
                          {formatYen(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer Summary & Checkout Button */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 p-5 space-y-4 shrink-0">
            <dl className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>資材小計（{totalItems}点）</dt>
                <dd className="font-bold tabular-nums">
                  {formatYen(totalPrice)}
                </dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>委員会審査・配送料</dt>
                <dd className="font-bold text-emerald-700">
                  ¥0（法令遵守特別免除）
                </dd>
              </div>
              <div className="flex justify-between items-baseline pt-2.5 border-t border-slate-300 text-[#0F172A]">
                <dt className="font-black text-sm">合計申請金額（税込）</dt>
                <dd className="font-black text-2xl tabular-nums">
                  {formatYen(totalPrice)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={submitPurchaseRequest}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded bg-[#DC2626] hover:bg-red-700 text-white font-black text-sm shadow-md transition-colors cursor-pointer"
            >
              <FileSignature className="w-4 h-4" />
              <span>購買申請（チェックアウト）へ進む</span>
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0" />
              <span>
                ※デモサイトのため実際の決済・発送・稟議回覧は行われません
              </span>
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
