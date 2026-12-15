"use client";

import React, { useEffect, useState } from "react";
import {
  FileSignature,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  BUDGET_ACCOUNTS,
  DEPARTMENTS,
  USE_CASES,
  formatYen,
} from "@/data/products";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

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

  const [department, setDepartment] = useState<string>(DEPARTMENTS[0]);
  const [useCase, setUseCase] = useState<string>(USE_CASES[0]);
  const [budgetAccount, setBudgetAccount] = useState<string>(
    BUDGET_ACCOUNTS[0]
  );

  useBodyScrollLock(isCartOpen);

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const handleSubmit = () => {
    submitPurchaseRequest({
      department,
      useCase,
      budgetAccount,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="承認済みカート"
      onClick={closeCart}
    >
      <aside
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-400 animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="bg-white px-5 py-4 border-t-4 border-t-[#1B2A4A] border-b border-slate-300 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#1B2A4A]" />
            <div>
              <h2 className="font-document text-base font-bold text-[#111827]">
                承認済みカート
              </h2>
              <p className="text-[11px] text-slate-500">
                購買申請対象資材：{totalItems}点
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-1.5 text-slate-500 hover:text-[#111827] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="カートを閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items + Request Form */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 border border-slate-300 bg-[#F7F7F5] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-slate-400" />
              </div>
              <p className="font-document text-sm font-bold text-[#111827] mb-1.5">
                現在、購買申請対象の資材はありません
              </p>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs mb-6">
                職場の秩序維持および会食時の安全確保に必要な対策資材を目録より選定し、カートへ追加してください。
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="px-4 py-2 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-xs font-medium rounded-xs transition-colors cursor-pointer"
              >
                資材一覧へ戻る
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-300">
                  <span>申請明細（税込）</span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-slate-500 hover:text-[#991B1B] underline transition-colors cursor-pointer"
                  >
                    すべて取り下げる
                  </button>
                </div>

                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="p-3 border border-slate-200 bg-[#FAFAF8] flex gap-3"
                  >
                    <img
                      src={product.image}
                      alt={product.shortName}
                      className="w-20 h-14 object-cover border border-slate-200 bg-white shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-[10px] text-slate-500 block">
                            {product.code}
                          </span>
                          <h3 className="text-xs font-bold text-[#111827] leading-snug line-clamp-2">
                            {product.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          className="p-1 text-slate-400 hover:text-[#991B1B] transition-colors shrink-0 cursor-pointer"
                          aria-label={`${product.shortName}を削除`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-slate-300 bg-white">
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
                          <span className="w-8 text-center text-xs font-bold tabular-nums">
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
                          <span className="text-sm font-bold text-[#111827] tabular-nums">
                            {formatYen(product.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Japanese Internal Requisition Metadata Form */}
              <div className="border border-slate-300 bg-white p-3.5 space-y-3">
                <h3 className="font-document text-xs font-bold text-[#1B2A4A] border-b border-slate-200 pb-1.5">
                  購買申請事項（稟議書記載項目）
                </h3>

                <div className="space-y-2.5 text-xs">
                  <label className="block">
                    <span className="text-[11px] font-medium text-slate-600 block mb-1">
                      申請部署
                    </span>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-300 bg-[#F9FAFB] text-[#111827] text-xs focus:outline-none focus:bg-white focus:border-[#1B2A4A]"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[11px] font-medium text-slate-600 block mb-1">
                      想定される使用場面
                    </span>
                    <select
                      value={useCase}
                      onChange={(e) => setUseCase(e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-300 bg-[#F9FAFB] text-[#111827] text-xs focus:outline-none focus:bg-white focus:border-[#1B2A4A]"
                    >
                      {USE_CASES.map((scene) => (
                        <option key={scene} value={scene}>
                          {scene}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[11px] font-medium text-slate-600 block mb-1">
                      計上予定科目
                    </span>
                    <select
                      value={budgetAccount}
                      onChange={(e) => setBudgetAccount(e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-300 bg-[#F9FAFB] text-[#111827] text-xs focus:outline-none focus:bg-white focus:border-[#1B2A4A]"
                    >
                      {BUDGET_ACCOUNTS.map((account) => (
                        <option key={account} value={account}>
                          {account}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer Summary & Checkout Button */}
        {items.length > 0 && (
          <div className="border-t border-slate-300 bg-[#F7F7F5] p-5 space-y-3.5 shrink-0">
            <dl className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>資材小計（{totalItems}点）</dt>
                <dd className="font-medium tabular-nums">
                  {formatYen(totalPrice)}
                </dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>委員会審査・配送料</dt>
                <dd className="text-slate-700">¥0（社内便発送）</dd>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-slate-300 text-[#111827]">
                <dt className="font-bold text-sm">合計申請金額（税込）</dt>
                <dd className="font-bold text-xl tabular-nums">
                  {formatYen(totalPrice)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#1B2A4A] hover:bg-[#263B66] text-white font-medium text-sm tracking-wide rounded-xs transition-colors cursor-pointer"
            >
              <FileSignature className="w-4 h-4" />
              <span>購買申請（チェックアウト）へ進む</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
