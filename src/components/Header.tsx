"use client";

import React from "react";
import {
  Search,
  ShieldCheck,
  ShoppingBag,
  X,
  AlertTriangle,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onResetFilters: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  onResetFilters,
}: HeaderProps) {
  const { totalItems, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 shadow-md">
      {/* Top Official Announcement Ribbon */}
      <div className="bg-[#020617] text-slate-300 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#D97706]/20 text-amber-400 border border-amber-500/40 px-1.5 py-0.5 rounded font-bold tracking-wider">
              <AlertTriangle className="w-3 h-3" />
              公式通達
            </span>
            <span className="truncate">
              令和8年度 職場環境健全化・飲み会秩序維持 重点推進期間実施中
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-slate-400">
            <span>法令遵守推進室 直轄</span>
            <span className="text-slate-600">|</span>
            <span className="text-amber-300/90 font-medium">
              ※当サイトはジョーク・デモサイトです
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-[#0F172A] text-white border-b-2 border-[#D97706]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3.5">
            {/* Emblem & Organization Title */}
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="flex items-center gap-3 text-left group focus:outline-none cursor-pointer"
                aria-label="トップへ戻る"
              >
                <div className="relative flex items-center justify-center w-11 h-11 rounded bg-gradient-to-br from-[#1E3A8A] to-[#0F172A] border-2 border-[#D97706] shadow-inner shrink-0 group-hover:border-amber-400 transition-colors">
                  <ShieldCheck className="w-6 h-6 text-amber-400" />
                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#DC2626] border border-[#0F172A] flex items-center justify-center text-[8px] font-black text-white">
                    公
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base sm:text-lg font-black tracking-wide text-white leading-tight">
                      コンプライアンス委員会販売部
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-slate-400 uppercase mt-0.5">
                    Compliance Committee Sales Division
                  </p>
                </div>
              </button>

              {/* Mobile Cart Button */}
              <button
                type="button"
                onClick={openCart}
                className="md:hidden relative inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#1E3A8A] hover:bg-blue-800 border border-blue-700 text-xs font-bold text-white transition-colors cursor-pointer"
                aria-label="承認済みカートを開く"
              >
                <ShoppingBag className="w-4 h-4 text-amber-400" />
                <span>カート</span>
                {totalItems > 0 && (
                  <span className="ml-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#DC2626] text-[11px] font-black text-white">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>

            {/* Search Bar + Desktop Cart Button */}
            <div className="flex items-center gap-3 flex-1 md:max-w-xl md:justify-end">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="違反事例・対策グッズ・管理番号を検索（例：無礼講、CC、定時）"
                  className="w-full pl-10 pr-9 py-2.5 rounded bg-slate-800/90 border border-slate-700 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                  aria-label="違反事例・対策グッズを検索"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                    aria-label="検索条件をクリア"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={openCart}
                className="hidden md:inline-flex items-center gap-2.5 px-4 py-2.5 rounded bg-[#1E3A8A] hover:bg-blue-800 border border-blue-700/80 text-sm font-bold text-white shadow-sm transition-colors shrink-0 cursor-pointer"
                aria-label="承認済みカートを開く"
              >
                <ShoppingBag className="w-4 h-4 text-amber-400" />
                <span>承認済みカート</span>
                <span
                  className={`inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full text-xs font-black transition-colors ${
                    totalItems > 0
                      ? "bg-[#DC2626] text-white"
                      : "bg-slate-700 text-slate-300"
                  }`}
                >
                  {totalItems}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
