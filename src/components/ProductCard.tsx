"use client";

import React from "react";
import { FileText, ShoppingCart, Star } from "lucide-react";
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
  const stockColor =
    product.stockType === "available"
      ? "text-emerald-800"
      : product.stockType === "low"
        ? "text-[#7C6233]"
        : "text-[#991B1B]";

  const stockSymbol =
    product.stockType === "available"
      ? "●"
      : product.stockType === "low"
        ? "▲"
        : "■";

  const match = product.name.match(/^(.*?)(（[^）]+）)$/);
  const baseTitle = match ? match[1] : product.name;
  const suffixTitle = match ? match[2] : null;

  return (
    <article className="group bg-white border border-slate-300 hover:border-[#1B2A4A] transition-colors flex flex-col">
      {/* Top Specification Plate Visual */}
      <div
        onClick={() => onSelectProduct(product)}
        className="relative aspect-[16/10] bg-[#FAFAF8] border-b border-slate-200 overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-300"
        />
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Top Metadata Line: Management Code & Stock */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-200 text-[11px]">
          <span className="font-mono font-semibold text-slate-600">
            {product.code}
          </span>
          <span className={`font-medium ${stockColor}`}>
            <span className="mr-1 text-[9px]">{stockSymbol}</span>
            {product.stockStatus}
          </span>
        </div>

        {/* Category & Optional Official Designation */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          <span className="px-2 py-0.5 bg-[#F3F4F6] border border-slate-300 text-slate-700 text-[10px] font-medium">
            {product.category}
          </span>
          {product.badge && (
            <span className="px-2 py-0.5 bg-white border border-[#7C6233]/60 text-[#7C6233] text-[10px] font-bold">
              {product.badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-document text-[15px] font-bold text-[#111827] leading-[1.45] min-h-[2.8rem] mb-2.5 group-hover:text-[#1B2A4A] transition-colors">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-left focus:outline-none cursor-pointer"
          >
            {baseTitle}
            {suffixTitle && (
              <span className="inline-block">{suffixTitle}</span>
            )}
          </button>
        </h3>

        {/* Recommendation Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-[11px] text-slate-500">推奨度</span>
          <div
            className="flex items-center gap-0.5"
            aria-label={`推奨度 ${product.rating} / 5`}
          >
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
          <span className="text-xs font-medium text-slate-700 tabular-nums">
            {product.rating}.0
          </span>
        </div>

        {/* Summary */}
        <p className="text-xs text-slate-600 leading-[1.75] line-clamp-3 mb-4 flex-1">
          {product.summary}
        </p>

        {/* Compliance Clause & Price */}
        <div className="border-t border-slate-200 pt-3 mb-4">
          <p className="text-[11px] text-slate-500 mb-2">
            準拠：{product.complianceClause}
          </p>
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] text-slate-500">
              標準頒布価格（税込）
            </span>
            <span className="text-lg font-bold text-[#111827] tabular-nums">
              {formatYen(product.price)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-slate-300 bg-white hover:border-[#1B2A4A] hover:text-[#1B2A4A] text-slate-700 text-xs font-medium rounded-xs transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>仕様書・詳細</span>
          </button>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-xs font-medium rounded-xs transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>カートに追加</span>
          </button>
        </div>
      </div>
    </article>
  );
}
