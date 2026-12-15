"use client";

import React, { useEffect, useState } from "react";
import {
  FileText,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  X,
} from "lucide-react";
import { Product, formatYen } from "@/data/products";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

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
  useBodyScrollLock(Boolean(product));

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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-white shadow-2xl border border-slate-400 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Official Specification Sheet Header */}
        <div className="bg-white px-6 py-4 flex items-center justify-between border-t-4 border-t-[#1B2A4A] border-b border-slate-300 shrink-0">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#1B2A4A] shrink-0" />
            <div>
              <p className="text-[11px] text-slate-500">
                コンプライアンス委員会販売部 ／ 管理番号：{product.code}
              </p>
              <h2 className="font-document text-sm sm:text-base font-bold text-[#111827]">
                指定対策資材 仕様書
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-[#111827] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="モーダルを閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-7">
          {/* Top Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5">
              <div className="border border-slate-300 bg-white overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                <span>区分：{product.category}</span>
                <span>{product.complianceClause}</span>
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
                  <span className="px-2 py-0.5 bg-[#F3F4F6] border border-slate-300 text-slate-700 font-medium">
                    {product.category}
                  </span>
                  <span className="font-mono text-slate-600">
                    管理番号：{product.code}
                  </span>
                  <span className="text-slate-300">｜</span>
                  <span
                    className={`font-medium ${
                      product.stockType === "available"
                        ? "text-emerald-800"
                        : product.stockType === "low"
                          ? "text-[#7C6233]"
                          : "text-[#991B1B]"
                    }`}
                  >
                    {product.stockStatus}
                  </span>
                </div>

                <h3
                  id="modal-product-title"
                  className="font-document text-lg sm:text-[21px] font-bold text-[#111827] leading-snug mb-3"
                >
                  {product.name}
                </h3>

                <div className="flex items-center gap-2 mb-4 text-xs">
                  <span className="text-slate-600 font-medium">
                    推奨等級：{product.recommendationGrade}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-3.5 h-3.5 ${
                          idx < product.rating
                            ? "fill-[#7C6233] text-[#7C6233]"
                            : "fill-slate-200 text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-[1.8] bg-[#FAFAF8] border border-slate-200 p-3.5 mb-3">
                  {product.summary}
                </p>

                <dl className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                  <div className="bg-[#F7F7F5] border border-slate-200 px-3 py-1.5">
                    <dt className="text-slate-500">発注単位</dt>
                    <dd className="font-medium text-[#111827]">
                      {product.unit}
                    </dd>
                  </div>
                  <div className="bg-[#F7F7F5] border border-slate-200 px-3 py-1.5">
                    <dt className="text-slate-500">納品目安</dt>
                    <dd className="font-medium text-[#111827]">
                      {product.deliveryLeadTime}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200 flex items-baseline justify-between">
                <span className="text-xs text-slate-500">
                  標準頒布価格（消費税10%込）
                </span>
                <span className="text-2xl font-bold text-[#111827] tabular-nums">
                  {formatYen(product.price)}
                </span>
              </div>
            </div>
          </div>

          {/* Official Document Sections */}
          <div className="space-y-6 border-t border-slate-300 pt-6">
            <section>
              <h4 className="font-document text-sm font-bold text-[#1B2A4A] border-b border-slate-300 pb-1.5 mb-2.5">
                【目的】
              </h4>
              <p className="text-sm text-slate-700 leading-[1.85]">
                {product.purpose}
              </p>
            </section>

            <section>
              <h4 className="font-document text-sm font-bold text-[#1B2A4A] border-b border-slate-300 pb-1.5 mb-2.5">
                【期待される効果】
              </h4>
              <ul className="space-y-2">
                {product.expectedEffects.map((effect, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                  >
                    <span className="font-mono text-xs text-[#1B2A4A] font-bold mt-0.5 shrink-0">
                      ({idx + 1})
                    </span>
                    <span>{effect}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="font-document text-sm font-bold text-[#991B1B] border-b border-[#991B1B]/30 pb-1.5 mb-2.5">
                【使用上の注意】
              </h4>
              <div className="bg-[#FAFAF8] border border-slate-300 border-l-[3px] border-l-[#991B1B] p-4 space-y-2">
                {product.cautions.map((caution, idx) => (
                  <p
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                  >
                    <span className="text-[#991B1B] font-bold shrink-0">※</span>
                    <span>{caution}</span>
                  </p>
                ))}
              </div>
            </section>

            <section>
              <h4 className="font-document text-sm font-bold text-[#1B2A4A] border-b border-slate-300 pb-1.5 mb-2.5">
                【仕様・規格】
              </h4>
              <div className="border border-slate-300">
                <table className="w-full text-sm text-left border-collapse">
                  <tbody className="divide-y divide-slate-200">
                    {product.specs.map((spec) => (
                      <tr key={spec.label}>
                        <th className="w-1/3 bg-[#F7F7F5] px-4 py-2.5 text-xs font-bold text-slate-700 border-r border-slate-200">
                          {spec.label}
                        </th>
                        <td className="px-4 py-2.5 text-xs sm:text-sm text-slate-800">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <th className="w-1/3 bg-[#F7F7F5] px-4 py-2.5 text-xs font-bold text-slate-700 border-r border-slate-200">
                        推奨経費科目
                      </th>
                      <td className="px-4 py-2.5 text-xs sm:text-sm text-slate-800">
                        {product.budgetCategory}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>

        {/* Sticky Bottom Purchase Bar */}
        <div className="bg-[#F7F7F5] border-t border-slate-300 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shrink-0">
          <div className="flex items-center justify-between sm:justify-start gap-4">
            <span className="text-xs font-medium text-slate-600">申請数量</span>
            <div className="inline-flex items-center border border-slate-300 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-slate-600 hover:bg-slate-100 hover:text-[#111827] cursor-pointer"
                aria-label="数量を減らす"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-10 text-center text-sm font-bold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                className="p-2 text-slate-600 hover:bg-slate-100 hover:text-[#111827] cursor-pointer"
                aria-label="数量を増やす"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="text-right sm:text-left">
              <span className="text-[11px] text-slate-500 block">小計</span>
              <span className="text-base font-bold text-[#111827] tabular-nums">
                {formatYen(product.price * quantity)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-sm font-medium tracking-wide rounded-xs transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>承認済みカートへ追加</span>
          </button>
        </div>
      </div>
    </div>
  );
}
