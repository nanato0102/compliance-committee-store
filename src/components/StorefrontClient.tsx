"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpDown,
  CheckCircle2,
  FileText,
  LayoutGrid,
  List,
  RotateCcw,
  SearchX,
  ShoppingCart,
  Star,
} from "lucide-react";
import {
  CATEGORIES,
  OfficialNotice,
  PRODUCTS,
  Product,
  ProductCategory,
  formatYen,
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
import { NoticeModal } from "./NoticeModal";

type SortOption = "code" | "rating" | "price-asc" | "price-desc";
type ViewMode = "catalog" | "ledger";

export function StorefrontClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("すべて");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("code");
  const [viewMode, setViewMode] = useState<ViewMode>("catalog");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedNotice, setSelectedNotice] = useState<OfficialNotice | null>(
    null
  );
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
        product.budgetCategory,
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
        selectedCategory={selectedCategory}
        onSearchChange={setSearchQuery}
        onResetFilters={handleResetFilters}
      />

      <HeroBanner
        onOpenCharter={() => setInfoModal("charter")}
        onSelectNotice={(notice) => setSelectedNotice(notice)}
        productCount={PRODUCTS.length}
      />

      {/* Main 2-Column Institutional Procurement Portal Body */}
      <main
        id="catalog"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Institutional Navigation Sidebar */}
          <aside className="lg:col-span-3 space-y-5">
            {/* Category Filter Navigation */}
            <div className="bg-white border border-slate-300">
              <div className="px-4 py-2.5 bg-[#1B2A4A] text-white">
                <h2 className="font-document text-xs font-bold tracking-wider">
                  区分カテゴリー
                </h2>
              </div>
              <nav
                role="tablist"
                aria-label="商品カテゴリーフィルター"
                className="divide-y divide-slate-200"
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
                      className={`w-full px-4 py-2.5 text-left text-xs sm:text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#F1F3F7] text-[#1B2A4A] font-bold border-l-[3px] border-l-[#1B2A4A]"
                          : "bg-white text-slate-700 hover:bg-[#FAFAF8] hover:text-[#1B2A4A]"
                      }`}
                    >
                      <span>{category}</span>
                      <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                        {categoryCounts[category]}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bureaucratic Procurement Procedure Guide */}
            <div className="hidden lg:block bg-white border border-slate-300">
              <div className="px-4 py-2.5 bg-[#F1F2F4] border-b border-slate-300">
                <h2 className="font-document text-xs font-bold text-[#1B2A4A] tracking-wider">
                  購買申請の手順
                </h2>
              </div>
              <ol className="p-4 space-y-3 text-xs text-slate-600 leading-relaxed">
                <li className="flex gap-2">
                  <span className="font-mono font-bold text-[#1B2A4A] shrink-0">
                    1.
                  </span>
                  <span>
                    一覧または仕様書より必要な対策資材を選定し、承認済みカートへ追加します。
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="font-mono font-bold text-[#1B2A4A] shrink-0">
                    2.
                  </span>
                  <span>
                    カート内で申請部署・使用場面・計上予定科目を選択のうえ申請を実行します。
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="font-mono font-bold text-[#1B2A4A] shrink-0">
                    3.
                  </span>
                  <span>
                    審査完了後、回覧押印済みの決裁完了通知書が発行されます（印刷対応）。
                  </span>
                </li>
              </ol>
            </div>

            {/* Related Regulations & Desk Links */}
            <div className="hidden lg:block bg-white border border-slate-300">
              <div className="px-4 py-2.5 bg-[#F1F2F4] border-b border-slate-300">
                <h2 className="font-document text-xs font-bold text-[#1B2A4A] tracking-wider">
                  関連規程・窓口
                </h2>
              </div>
              <ul className="divide-y divide-slate-200 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal("charter")}
                    className="w-full text-left px-4 py-2.5 text-slate-700 hover:bg-[#FAFAF8] hover:text-[#1B2A4A] cursor-pointer"
                  >
                    コンプライアンス憲章
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal("privacy")}
                    className="w-full text-left px-4 py-2.5 text-slate-700 hover:bg-[#FAFAF8] hover:text-[#1B2A4A] cursor-pointer"
                  >
                    プライバシーポリシー
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal("whistleblower")}
                    className="w-full text-left px-4 py-2.5 text-slate-700 hover:bg-[#FAFAF8] hover:text-[#1B2A4A] cursor-pointer"
                  >
                    内部通報窓口（ダミーリンク）
                  </button>
                </li>
              </ul>
            </div>
          </aside>

          {/* Right Main Equipment Registry Area */}
          <div className="lg:col-span-9 min-w-0">
            {/* Registry Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-400 pb-3.5 mb-5">
              <div>
                <h2 className="font-document text-xl font-bold text-[#111827]">
                  指定対策資材一覧
                  {selectedCategory !== "すべて" && (
                    <span className="text-sm font-normal text-slate-600 ml-2">
                      （{selectedCategory}）
                    </span>
                  )}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  該当品目：{filteredProducts.length}件（価格はすべて消費税10%込）
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Catalog vs Ledger View Toggle */}
                <div
                  className="inline-flex border border-slate-300 bg-white"
                  role="group"
                  aria-label="表示形式の切り替え"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode("catalog")}
                    aria-pressed={viewMode === "catalog"}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      viewMode === "catalog"
                        ? "bg-[#1B2A4A] text-white"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>カタログ表示</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("ledger")}
                    aria-pressed={viewMode === "ledger"}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border-l border-slate-300 transition-colors cursor-pointer ${
                      viewMode === "ledger"
                        ? "bg-[#1B2A4A] text-white"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    <span>台帳一覧表示</span>
                  </button>
                </div>

                {/* Sort Select */}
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
                    <option value="rating">推奨等級順</option>
                    <option value="price-asc">単価が低い順</option>
                    <option value="price-desc">単価が高い順</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Active Search Notice */}
            {searchQuery.trim() && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 bg-white border border-slate-300 border-l-[3px] border-l-[#1B2A4A] px-4 py-2.5 text-xs text-slate-700">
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

            {/* Empty State OR Catalog Grid OR Bureaucratic Ledger Table */}
            {filteredProducts.length === 0 ? (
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
            ) : viewMode === "catalog" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
              /* Bureaucratic Procurement Ledger Table View */
              <div className="bg-white border border-slate-300 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-[#F1F2F4] text-slate-700 border-b border-slate-300">
                    <tr>
                      <th className="px-3.5 py-2.5 font-bold whitespace-nowrap">
                        管理番号／品目
                      </th>
                      <th className="px-3 py-2.5 font-bold whitespace-nowrap">
                        区分・推奨等級
                      </th>
                      <th className="px-3 py-2.5 font-bold whitespace-nowrap">
                        発注単位／納品目安
                      </th>
                      <th className="px-3 py-2.5 font-bold whitespace-nowrap">
                        在庫状況
                      </th>
                      <th className="px-3 py-2.5 font-bold text-right whitespace-nowrap">
                        単価（税込）
                      </th>
                      <th className="px-3.5 py-2.5 font-bold text-center whitespace-nowrap">
                        手続き
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="hover:bg-[#FAFAF8] transition-colors"
                      >
                        <td className="px-3.5 py-3 min-w-[240px]">
                          <span className="font-mono text-[10px] text-slate-500 block">
                            {product.code}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="font-document font-bold text-[#111827] hover:text-[#1B2A4A] hover:underline text-left cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap">
                          <span className="inline-block px-1.5 py-0.5 bg-[#F3F4F6] border border-slate-300 text-[10px] text-slate-700 mb-1">
                            {product.category}
                          </span>
                          <div className="flex items-center gap-1 text-[11px] text-slate-600">
                            <span>{product.recommendationGrade}</span>
                            <span className="inline-flex items-center">
                              {Array.from({ length: product.rating }).map(
                                (_, idx) => (
                                  <Star
                                    key={idx}
                                    className="w-3 h-3 fill-[#7C6233] text-[#7C6233]"
                                  />
                                )
                              )}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-slate-700">
                          <div>{product.unit}</div>
                          <div className="text-[11px] text-slate-500">
                            {product.deliveryLeadTime}
                          </div>
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap">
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
                        </td>
                        <td className="px-3 py-3 text-right font-bold text-[#111827] whitespace-nowrap tabular-nums">
                          {formatYen(product.price)}
                        </td>
                        <td className="px-3.5 py-3 whitespace-nowrap">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(product)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-slate-300 bg-white hover:border-[#1B2A4A] text-slate-700 text-[11px] rounded-xs cursor-pointer"
                            >
                              <FileText className="w-3 h-3" />
                              <span>仕様書</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => addItem(product, 1)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-[11px] rounded-xs cursor-pointer"
                            >
                              <ShoppingCart className="w-3 h-3" />
                              <span>追加</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer onOpenInfo={(type) => setInfoModal(type)} />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, qty) => addItem(product, qty)}
      />

      <NoticeModal
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
        onOpenProduct={(product) => setSelectedProduct(product)}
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
