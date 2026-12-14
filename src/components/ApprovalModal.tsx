"use client";

import React, { useEffect } from "react";
import { CheckCircle2, FileCheck2, ShieldCheck, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatYen } from "@/data/products";

export function ApprovalModal() {
  const { lastReceipt, closeReceipt } = useCart();

  useEffect(() => {
    if (!lastReceipt) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeReceipt();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lastReceipt, closeReceipt]);

  if (!lastReceipt) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="approval-modal-title"
      onClick={closeReceipt}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] bg-white rounded-lg shadow-2xl border-2 border-[#0F172A] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Formal Header */}
        <div className="bg-[#0F172A] text-white px-5 py-4 border-b-4 border-[#DC2626] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <FileCheck2 className="w-5 h-5 text-amber-400" />
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-amber-400 uppercase">
                Notice of Official Purchase Approval
              </p>
              <h2
                id="approval-modal-title"
                className="text-base font-black tracking-wide"
              >
                購買申請 決裁完了通知書
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={closeReceipt}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
            aria-label="通知書を閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formal Notice Body */}
        <div className="overflow-y-auto p-6 space-y-5 relative">
          {/* Official Red Hanko Approval Stamp */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="space-y-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                即時審査・全会一致承認
              </div>
              <p className="text-xs text-slate-500 font-mono">
                決裁番号：{lastReceipt.approvalCode}
              </p>
              <p className="text-xs text-slate-500 font-mono">
                決裁日時：{lastReceipt.approvedAt}
              </p>
              <p className="text-xs text-slate-600 font-bold">
                決裁権者：コンプライアンス委員会 委員長（自動決裁印）
              </p>
            </div>

            {/* Animated Red Approval Seal */}
            <div className="animate-stamp shrink-0 w-24 h-24 rounded-full border-4 border-[#DC2626] flex flex-col items-center justify-center text-[#DC2626] bg-red-50/40 select-none shadow-sm">
              <div className="w-[82px] h-[82px] rounded-full border border-[#DC2626] flex flex-col items-center justify-center">
                <span className="text-[10px] font-black tracking-widest leading-none">
                  委員会
                </span>
                <span className="text-lg font-black tracking-wider border-y border-[#DC2626] py-0.5 my-0.5 leading-none">
                  決裁済
                </span>
                <span className="text-[9px] font-mono font-bold leading-none">
                  APPROVED
                </span>
              </div>
            </div>
          </div>

          {/* Required Official Approval Statement */}
          <div className="bg-slate-50 border-l-4 border-[#1E3A8A] p-4 rounded-r">
            <p className="text-sm sm:text-base font-bold text-[#0F172A] leading-relaxed">
              コンプライアンス委員会の厳正なる審査の結果、購入が承認されました
              <span className="block mt-1 text-xs sm:text-sm font-medium text-[#DC2626]">
                （※デモサイトのため実際の決済・発送は行われません）
              </span>
            </p>
          </div>

          {/* Approved Items Breakdown */}
          <div>
            <h3 className="text-xs font-black text-slate-600 uppercase tracking-wider mb-2">
              承認済み資材明細（計 {lastReceipt.totalItems} 点）
            </h3>
            <div className="border border-slate-200 rounded overflow-hidden">
              <table className="w-full text-xs sm:text-sm">
                <thead className="bg-slate-100 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-3 py-2 font-bold">資材名</th>
                    <th className="text-center px-2 py-2 font-bold w-14">数量</th>
                    <th className="text-right px-3 py-2 font-bold w-24">金額</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {lastReceipt.items.map(({ product, quantity }) => (
                    <tr key={product.id}>
                      <td className="px-3 py-2">
                        <span className="font-mono text-[10px] text-slate-400 block">
                          {product.code}
                        </span>
                        <span className="font-bold text-[#0F172A]">
                          {product.shortName}
                        </span>
                      </td>
                      <td className="px-2 py-2 text-center font-bold tabular-nums">
                        {quantity}
                      </td>
                      <td className="px-3 py-2 text-right font-bold tabular-nums">
                        {formatYen(product.price * quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50 border-t-2 border-slate-300">
                  <tr>
                    <td
                      colSpan={2}
                      className="px-3 py-2.5 text-right font-black text-[#0F172A]"
                    >
                      承認合計金額（税込）
                    </td>
                    <td className="px-3 py-2.5 text-right font-black text-base text-[#0F172A] tabular-nums">
                      {formatYen(lastReceipt.totalPrice)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#1E3A8A] shrink-0" />
            <span>
              本通知書はスクリーンショット等で社内チャットへ共有いただいても一切の法的効力は発生しません。
            </span>
          </p>
        </div>

        {/* Footer Button */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex justify-end shrink-0">
          <button
            type="button"
            onClick={closeReceipt}
            className="w-full sm:w-auto px-6 py-2.5 rounded bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-sm font-black transition-colors cursor-pointer"
          >
            調達ポータルへ戻る
          </button>
        </div>
      </div>
    </div>
  );
}
