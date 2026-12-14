"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  FileCheck,
  Minus,
  Plus,
  ShieldAlert,
  ShoppingCart,
  Star,
  X,
} from "lucide-react";
import { Product, formatYen } from "@/data/products";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-lg shadow-2xl border border-slate-300 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Official Specification Sheet Header */}
        <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#D97706] shrink-0">
          <div className="flex items-center gap-2.5">
            <FileCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-amber-400 uppercase">
                Official Equipment Specification Sheet
              </p>
              <h2 className="text-sm sm:text-base font-black tracking-wide">
                指定対策資材 仕様書（管理番号：{product.code}）
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="モーダルを閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* Top Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5">
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 px-1">
                <span>区分：{product.category}</span>
                <span>{product.complianceClause}</span>
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="px-2.5 py-0.5 rounded bg-[#1E3A8A] text-white text-xs font-bold">
                    {product.category}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded text-xs font-bold border ${
                      product.stockType === "available"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : product.stockType === "low"
                          ? "bg-amber-50 text-amber-800 border-amber-300"
                          : "bg-red-50 text-red-800 border-red-200"
                    }`}
                  >
                    在庫状況：{product.stockStatus}
                  </span>
                </div>

                <h3
                  id="modal-product-title"
                  className="text-xl sm:text-2xl font-black text-[#0F172A] leading-snug mb-3"
                >
                  {product.name}
                </h3>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-bold text-slate-600">
                    委員会推奨度：
                  </span>
                  <div className="flex items-center">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < product.rating
                            ? "fill-[#D97706] text-[#D97706]"
                            : "fill-slate-200 text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-black text-[#0F172A]">
                    {product.rating}.0 / 5.0
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded p-3.5">
                  {product.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200 flex items-baseline justify-between">
                <span className="text-xs font-bold text-slate-500">
                  標準頒布価格（消費税10%込）
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#0F172A] tabular-nums">
                  {formatYen(product.price)}
                </span>
              </div>
            </div>
          </div>

          {/* Official Document Sections */}
          <div className="space-y-5 border-t border-slate-200 pt-6">
            {/* 【目的】 */}
            <section>
              <h4 className="text-sm font-black text-[#0F172A] bg-slate-100 border-l-4 border-[#1E3A8A] px-3 py-1.5 mb-2.5">
                【目的】
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed px-1">
                {product.purpose}
              </p>
            </section>

            {/* 【期待される効果】 */}
            <section>
              <h4 className="text-sm font-black text-[#0F172A] bg-slate-100 border-l-4 border-[#1E3A8A] px-3 py-1.5 mb-2.5">
                【期待される効果】
              </h4>
              <ul className="space-y-2 px-1">
                {product.expectedEffects.map((effect, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{effect}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 【使用上の注意】 */}
            <section>
              <h4 className="text-sm font-black text-[#991B1B] bg-red-50 border-l-4 border-[#DC2626] px-3 py-1.5 mb-2.5 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-[#DC2626]" />
                【使用上の注意】
              </h4>
              <div className="bg-amber-50/70 border border-amber-200 rounded p-3.5 space-y-2">
                {product.cautions.map((caution, idx) => (
                  <p
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 leading-relaxed"
                  >
                    <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                    <span>{caution}</span>
                  </p>
                ))}
              </div>
            </section>

            {/* 【仕様・規格】 */}
            <section>
              <h4 className="text-sm font-black text-[#0F172A] bg-slate-100 border-l-4 border-[#1E3A8A] px-3 py-1.5 mb-2.5">
                【仕様・規格】
              </h4>
              <div className="overflow-hidden rounded border border-slate-200">
                <table className="w-full text-sm text-left">
                  <tbody className="divide-y divide-slate-200">
                    {product.specs.map((spec) => (
                      <tr key={spec.label}>
                        <th className="w-1/3 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-700 border-r border-slate-200">
                          {spec.label}
                        </th>
                        <td className="px-3.5 py-2.5 text-xs sm:text-sm text-slate-800">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>

        {/* Sticky Bottom Purchase Bar */}
        <div className="bg-slate-50 border-t border-slate-200 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shrink-0">
          <div className="flex items-center justify-between sm:justify-start gap-4">
            <span className="text-xs font-bold text-slate-600">申請数量</span>
            <div className="inline-flex items-center border border-slate-300 rounded bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                aria-label="数量を減らす"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-black tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                className="p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                aria-label="数量を増やす"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="text-right sm:text-left">
              <span className="text-[11px] text-slate-500 block">小計</span>
              <span className="text-base font-black text-[#0F172A] tabular-nums">
                {formatYen(product.price * quantity)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-sm font-black shadow transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4 text-amber-400" />
            <span>承認済みカートへ追加</span>
          </button>
        </div>
      </div>
    </div>
  );
}
