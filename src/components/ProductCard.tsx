"use client";

import React from "react";
import {
  FileText,
  ShoppingCart,
  Star,
  AlertCircle,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Product, formatYen } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({
  product,
  onSelectProduct,
  onAddToCart,
}: ProductCardProps) {
  const stockBadgeStyle =
    product.stockType === "available"
      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
      : product.stockType === "low"
        ? "bg-amber-50 text-amber-800 border-amber-300"
        : "bg-red-50 text-red-800 border-red-200";

  const StockIcon =
    product.stockType === "available"
      ? CheckCircle2
      : product.stockType === "low"
        ? AlertCircle
        : Clock;

  return (
    <article className="group bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-lg hover:border-[#1E3A8A]/60 transition-all flex flex-col overflow-hidden">
      {/* Top Visual Area */}
      <div
        onClick={() => onSelectProduct(product)}
        className="relative aspect-[16/10] bg-slate-100 border-b border-slate-200 overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {/* Category & Special Designation Tags */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
          <span className="px-2 py-0.5 rounded bg-[#0F172A] text-white text-[10px] font-bold tracking-wide">
            {product.category}
          </span>
          {product.badge && (
            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black tracking-wide">
              {product.badge}
            </span>
          )}
        </div>

        {/* Management Code & Stock Status */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="font-mono text-[11px] font-bold text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
            管理番号: {product.code}
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-bold ${stockBadgeStyle}`}
          >
            <StockIcon className="w-3 h-3 shrink-0" />
            {product.stockStatus}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-[#0F172A] leading-snug mb-2 group-hover:text-[#1E3A8A] transition-colors">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-left focus:outline-none cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        {/* Recommendation Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-[11px] font-bold text-slate-500">委員会推奨度</span>
          <div className="flex items-center" aria-label={`推奨度 ${product.rating} / 5`}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`w-3.5 h-3.5 ${
                  idx < product.rating
                    ? "fill-[#D97706] text-[#D97706]"
                    : "fill-slate-200 text-slate-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-bold text-slate-700 tabular-nums">
            {product.rating}.0
          </span>
        </div>

        {/* Summary */}
        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-3 mb-4 flex-1">
          {product.summary}
        </p>

        {/* Compliance Clause */}
        <div className="text-[11px] text-slate-500 border-t border-slate-100 pt-2.5 mb-3">
          準拠規程：{product.complianceClause}
        </div>

        {/* Price & Actions */}
        <div className="pt-1 flex items-end justify-between gap-2 mb-3.5">
          <div>
            <span className="text-[10px] font-bold text-slate-500 block">
              標準頒布価格（税込）
            </span>
            <span className="text-xl font-black text-[#0F172A] tabular-nums">
              {formatYen(product.price)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#1E3A8A]" />
            <span>仕様書・詳細</span>
          </button>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-xs font-bold transition-colors shadow-sm cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5 text-amber-400" />
            <span>カートに追加</span>
          </button>
        </div>
      </div>
    </article>
  );
}
