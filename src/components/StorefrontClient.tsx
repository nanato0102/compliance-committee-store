"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpDown,
  CheckCircle2,
  RotateCcw,
  SearchX,
} from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  Product,
  ProductCategory,
} from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Header } from "./Header";
import { HeroBanner } from "./HeroBanner";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";
import { CartDrawer } from "./CartDrawer";
import { ApprovalModal } from "./ApprovalModal";
import { Footer } from "./Footer";
import { InfoModal, InfoModalType } from "./InfoModal";

type SortOption = "code" | "rating" | "price-asc" | "price-desc";

export function StorefrontClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("すべて");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("code");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  const { addItem, toastMessage, openCart } = useCart();

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "すべて" || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        product.code,
        product.name,
        product.category,
        product.summary,
        product.purpose,
        product.complianceClause,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating")
        return b.rating - a.rating || a.code.localeCompare(b.code);
      return a.code.localeCompare(b.code);
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      すべて: PRODUCTS.length,
      "飲み会・会食対策": 0,
      ハラスメント防止: 0,
      "会議・業務効率化": 0,
      "内部通報・証拠保全": 0,
    };
    for (const p of PRODUCTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const handleResetFilters = () => {
    setSelectedCategory("すべて");
    setSearchQuery("");
    setSortBy("code");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onResetFilters={handleResetFilters}
      />

      <HeroBanner
        onOpenCharter={() => setInfoModal("charter")}
        productCount={PRODUCTS.length}
      />

      {/* Main Catalog Section */}
      <main
        id="catalog"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12"
      >
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-400 pb-4 mb-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-slate-500 uppercase mb-1">
              Approved Equipment Registry
            </p>
            <h2 className="font-document text-xl sm:text-2xl font-bold text-[#111827]">
              指定対策資材一覧
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-slate-600 bg-white border border-slate-300 px-3 py-1.5">
              該当資材：
              <strong className="text-[#111827] font-bold mx-0.5 tabular-nums">
                {filteredProducts.length}
              </strong>
              件
            </span>

            <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 bg-white border border-slate-300 px-2.5 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
              <span className="sr-only">並び替え</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs font-medium text-[#111827] focus:outline-none cursor-pointer"
                aria-label="並び替え"
              >
                <option value="code">管理番号順</option>
                <option value="rating">委員会推奨度順</option>
                <option value="price-asc">価格が安い順</option>
                <option value="price-desc">価格が高い順</option>
              </select>
            </label>
          </div>
        </div>

        {/* Restrained Category Filter Bar */}
        <div className="mb-8">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="商品カテゴリーフィルター"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium border rounded-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#1B2A4A] text-white border-[#1B2A4A]"
                      : "bg-white text-slate-700 border-slate-300 hover:border-[#1B2A4A] hover:text-[#1B2A4A]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      isActive ? "text-slate-300" : "text-slate-400"
                    }`}
                  >
                    ({categoryCounts[category]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Search Notice */}
        {searchQuery.trim() && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 bg-white border border-slate-300 border-l-[3px] border-l-[#1B2A4A] px-4 py-2.5 text-xs text-slate-700">
            <span>
              キーワード「
              <strong className="text-[#111827]">{searchQuery}</strong>
              」の照合結果を表示中（{filteredProducts.length}件）
            </span>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-[#1B2A4A] font-bold hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              条件をリセット
            </button>
          </div>
        )}

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={setSelectedProduct}
                onAddToCart={(item) => addItem(item, 1)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-300 p-12 text-center">
            <SearchX className="w-9 h-9 text-slate-400 mx-auto mb-3" />
            <h3 className="font-document text-base font-bold text-[#111827] mb-1">
              該当する対策資材は見つかりませんでした
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-5">
              検索キーワードを変更するか、カテゴリー選択を「すべて」に戻して再度ご照会ください。
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-xs font-medium rounded-xs transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              すべての資材を表示する
            </button>
          </div>
        )}
      </main>

      <Footer onOpenInfo={(type) => setInfoModal(type)} />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, qty) => addItem(product, qty)}
      />

      <CartDrawer />
      <ApprovalModal />
      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />

      {/* Understated Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-white text-[#111827] border border-slate-300 border-l-4 border-l-[#1B2A4A] shadow-lg px-4 py-3 flex items-center gap-3 animate-fade-in"
        >
          <CheckCircle2 className="w-4 h-4 text-[#1B2A4A] shrink-0" />
          <div className="text-xs font-medium leading-snug flex-1">
            {toastMessage}
          </div>
          <button
            type="button"
            onClick={openCart}
            className="text-xs font-bold text-[#1B2A4A] hover:underline shrink-0 cursor-pointer"
          >
            カート確認
          </button>
        </div>
      )}
    </div>
  );
}
