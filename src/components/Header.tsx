"use client";

import React, { useEffect, useState } from "react";
import { ChevronRight, Search, Shield, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ProductCategory } from "@/data/products";

interface HeaderProps {
  searchQuery: string;
  selectedCategory: ProductCategory;
  onSearchChange: (value: string) => void;
  onResetFilters: () => void;
}

export function Header({
  searchQuery,
  selectedCategory,
  onSearchChange,
  onResetFilters,
}: HeaderProps) {
  const { totalItems, openCart } = useCart();
  const [largeFont, setLargeFont] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("font-size-large", largeFont);
    return () => {
      document.documentElement.classList.remove("font-size-large");
    };
  }, [largeFont]);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-300">
      {/* Top Institutional Utility Strip */}
      <div className="bg-[#1B2A4A] text-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="border border-slate-400/70 px-1.5 py-0.5 text-[10px] text-slate-200 shrink-0">
              公式ポータル
            </span>
            <span className="truncate text-slate-100">
              令和8年度 職場環境健全化および会食秩序維持 推奨資材頒布窓口
            </span>
          </div>

          <div className="hidden md:flex items-center gap-3 text-slate-200 shrink-0">
            <span>法令遵守推進室 直轄</span>
            <span className="text-slate-500">｜</span>
            <div className="inline-flex items-center gap-1.5">
              <span className="text-slate-300">文字サイズ</span>
              <button
                type="button"
                onClick={() => setLargeFont(false)}
                aria-pressed={!largeFont}
                className={`px-1.5 py-0.5 border text-[10px] transition-colors cursor-pointer ${
                  !largeFont
                    ? "bg-white text-[#1B2A4A] border-white font-bold"
                    : "border-slate-500 text-slate-300 hover:border-slate-300"
                }`}
              >
                標準
              </button>
              <button
                type="button"
                onClick={() => setLargeFont(true)}
                aria-pressed={largeFont}
                className={`px-1.5 py-0.5 border text-[10px] transition-colors cursor-pointer ${
                  largeFont
                    ? "bg-white text-[#1B2A4A] border-white font-bold"
                    : "border-slate-500 text-slate-300 hover:border-slate-300"
                }`}
              >
                大
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main White Institutional Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3.5">
          {/* Crest & Organization Title */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onResetFilters}
              className="flex items-center gap-3.5 text-left group focus:outline-none cursor-pointer"
              aria-label="トップへ戻る"
            >
              <div className="flex items-center justify-center w-10 h-10 border-2 border-[#1B2A4A] bg-[#F7F7F5] shrink-0 group-hover:bg-[#1B2A4A] transition-colors">
                <Shield className="w-5 h-5 text-[#1B2A4A] group-hover:text-white transition-colors" />
              </div>
              <div>
                <span className="font-document text-lg sm:text-[21px] font-bold tracking-wider text-[#111827] leading-tight block">
                  コンプライアンス委員会販売部
                </span>
                <p className="text-[10px] tracking-[0.14em] text-slate-500 mt-0.5">
                  Compliance Committee Sales Division
                </p>
              </div>
            </button>

            {/* Mobile Cart Button */}
            <button
              type="button"
              onClick={openCart}
              className="md:hidden inline-flex items-center gap-1.5 px-3 py-2 border border-[#1B2A4A] bg-white text-xs font-bold text-[#1B2A4A] hover:bg-slate-50 transition-colors cursor-pointer"
              aria-label="承認済みカートを開く"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>カート</span>
              <span
                className={`ml-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1 text-[11px] font-bold tabular-nums ${
                  totalItems > 0
                    ? "bg-[#991B1B] text-white"
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                {totalItems}
              </span>
            </button>
          </div>

          {/* Search Bar + Desktop Cart Button */}
          <div className="flex items-center gap-3 flex-1 md:max-w-xl md:justify-end">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="資材名・管理番号を検索（例：モザイク、雑談）"
                className="w-full pl-9 pr-8 py-2 bg-[#F9FAFB] border border-slate-300 rounded-xs text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#1B2A4A] transition-colors"
                aria-label="違反事例・対策グッズを検索"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="検索条件をクリア"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={openCart}
              className="hidden md:inline-flex items-center gap-2.5 px-4 py-2 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-xs sm:text-sm font-medium tracking-wide rounded-xs transition-colors shrink-0 cursor-pointer"
              aria-label="承認済みカートを開く"
            >
              <ShoppingBag className="w-4 h-4 text-slate-200" />
              <span>承認済みカート</span>
              <span
                className={`inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 text-xs font-bold tabular-nums rounded-xs ${
                  totalItems > 0
                    ? "bg-[#991B1B] text-white"
                    : "bg-white/15 text-slate-200"
                }`}
              >
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Institutional Breadcrumb Bar */}
      <nav
        aria-label="パンくずリスト"
        className="bg-[#F3F4F6] border-t border-slate-200"
      >
        <ol className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600">
          <li>
            <button
              type="button"
              onClick={onResetFilters}
              className="hover:text-[#1B2A4A] hover:underline cursor-pointer"
            >
              ホーム
            </button>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3 h-3 text-slate-400" />
          </li>
          <li>
            <button
              type="button"
              onClick={onResetFilters}
              className={
                selectedCategory === "すべて"
                  ? "font-bold text-[#111827] cursor-pointer"
                  : "hover:text-[#1B2A4A] hover:underline cursor-pointer"
              }
            >
              指定対策資材一覧
            </button>
          </li>
          {selectedCategory !== "すべて" && (
            <>
              <li aria-hidden="true">
                <ChevronRight className="w-3 h-3 text-slate-400" />
              </li>
              <li className="font-bold text-[#111827]">{selectedCategory}</li>
            </>
          )}
        </ol>
      </nav>
    </header>
  );
}
