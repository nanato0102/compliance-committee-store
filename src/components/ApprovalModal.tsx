"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatYen } from "@/data/products";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

export function ApprovalModal() {
  const { lastReceipt, closeReceipt } = useCart();
  useBodyScrollLock(Boolean(lastReceipt));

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="approval-modal-title"
      onClick={closeReceipt}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] bg-[#FAFAF8] shadow-2xl border-2 border-[#1B2A4A] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Formal Certificate Header */}
        <div className="bg-white px-6 py-4 border-b border-slate-300 flex items-center justify-between shrink-0">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
              Notice of Official Purchase Approval
            </p>
            <h2
              id="approval-modal-title"
              className="font-document text-lg font-bold text-[#111827] tracking-wider"
            >
              購買申請 決裁完了通知書
            </h2>
          </div>
          <button
            type="button"
            onClick={closeReceipt}
            className="p-1.5 text-slate-500 hover:text-[#111827] hover:bg-slate-100 cursor-pointer"
            aria-label="通知書を閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formal Notice Body */}
        <div className="overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-4 bg-white m-2.5 border border-slate-300">
          {/* Document Meta + Authentic Vermilion Hanko Stamp */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="space-y-1 text-center sm:text-left">
              <p className="text-xs text-slate-600 font-mono">
                決裁番号：{lastReceipt.approvalCode}
              </p>
              <p className="text-xs text-slate-600 font-mono">
                決裁日時：{lastReceipt.approvedAt}
              </p>
              <p className="text-xs text-slate-700 font-medium">
                決裁権者：コンプライアンス委員会 委員長（自動決裁印）
              </p>
              <p className="text-xs text-emerald-800 font-bold">
                審査結果：即時審査・全会一致承認
              </p>
            </div>

            {/* Traditional Vermilion Hanko Stamp */}
            <div className="animate-stamp shrink-0 w-20 h-20 rounded-full border-[3px] border-[#991B1B] flex flex-col items-center justify-center text-[#991B1B] bg-white select-none">
              <div className="w-[70px] h-[70px] rounded-full border border-[#991B1B] flex flex-col items-center justify-center">
                <span className="font-document text-[9px] font-bold tracking-widest leading-none">
                  委員会
                </span>
                <span className="font-document text-base font-bold tracking-widest border-y border-[#991B1B] py-0.5 my-0.5 leading-none">
                  決裁済
                </span>
                <span className="font-mono text-[7.5px] font-bold tracking-wider leading-none">
                  APPROVED
                </span>
              </div>
            </div>
          </div>

          {/* Required Official Approval Statement */}
          <div className="bg-[#FAFAF8] border border-slate-300 border-l-[3px] border-l-[#1B2A4A] p-3.5">
            <p className="font-document text-sm sm:text-[15px] font-bold text-[#111827] leading-relaxed">
              コンプライアンス委員会の厳正なる審査の結果、購入が承認されました
              <span className="block mt-1.5 font-sans text-xs font-medium text-[#991B1B]">
                （※デモサイトのため実際の決済・発送は行われません）
              </span>
            </p>
          </div>

          {/* Approved Items Breakdown */}
          <div>
            <h3 className="font-document text-xs font-bold text-slate-700 tracking-wider mb-2">
              承認済み資材明細（計 {lastReceipt.totalItems} 点）
            </h3>
            <div className="border border-slate-300">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead className="bg-[#F7F7F5] text-slate-600 border-b border-slate-300">
                  <tr>
                    <th className="text-left px-3 py-2 font-bold">資材名</th>
                    <th className="text-center px-2 py-2 font-bold w-14">
                      数量
                    </th>
                    <th className="text-right px-3 py-2 font-bold w-24">
                      金額
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {lastReceipt.items.map(({ product, quantity }) => (
                    <tr key={product.id}>
                      <td className="px-3 py-2">
                        <span className="font-mono text-[10px] text-slate-400 block">
                          {product.code}
                        </span>
                        <span className="font-medium text-[#111827]">
                          {product.shortName}
                        </span>
                      </td>
                      <td className="px-2 py-2 text-center tabular-nums">
                        {quantity}
                      </td>
                      <td className="px-3 py-2 text-right font-medium tabular-nums">
                        {formatYen(product.price * quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-[#F7F7F5] border-t border-slate-300">
                  <tr>
                    <td
                      colSpan={2}
                      className="px-3 py-2.5 text-right font-bold text-[#111827]"
                    >
                      承認合計金額（税込）
                    </td>
                    <td className="px-3 py-2.5 text-right font-bold text-base text-[#111827] tabular-nums">
                      {formatYen(lastReceipt.totalPrice)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            ※本通知書を社内チャット等へ共有いただいても法的効力は発生いたしません。あらかじめご了承ください。
          </p>
        </div>

        {/* Footer Button */}
        <div className="bg-[#FAFAF8] border-t border-slate-300 px-6 py-3.5 flex justify-end shrink-0">
          <button
            type="button"
            onClick={closeReceipt}
            className="w-full sm:w-auto px-6 py-2 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-sm font-medium rounded-xs transition-colors cursor-pointer"
          >
            調達ポータルへ戻る
          </button>
        </div>
      </div>
    </div>
  );
}
