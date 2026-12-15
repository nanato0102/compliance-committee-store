"use client";

import React, { useEffect } from "react";
import { Printer, X } from "lucide-react";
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

  const approvalStamps = [
    { role: "起案", label: "申請", tilt: "-rotate-3", animated: false },
    { role: "課長", label: "確認", tilt: "rotate-4", animated: false },
    { role: "部長", label: "承認", tilt: "-rotate-5", animated: false },
    { role: "委員長", label: "決裁済", tilt: "-rotate-6", animated: true },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/65 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="approval-modal-title"
      onClick={closeReceipt}
    >
      <div
        id="printable-approval-sheet"
        className="relative w-full max-w-2xl max-h-[92vh] bg-[#FAFAF8] shadow-2xl border-2 border-[#1B2A4A] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Formal Certificate Header */}
        <div className="bg-white px-6 py-3.5 border-b border-slate-300 flex items-center justify-between shrink-0">
          <div>
            <p className="text-[11px] text-slate-500">
              コンプライアンス委員会販売部 事務局 発行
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
            className="no-print p-1.5 text-slate-500 hover:text-[#111827] hover:bg-slate-100 cursor-pointer"
            aria-label="通知書を閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Official Document Body */}
        <div className="overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-4 bg-white m-2.5 border border-slate-300">
          {/* Document Meta + Authentic 4-Stamp Japanese Ringi Approval Box */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-300 pb-4">
            <dl className="space-y-1 text-xs">
              <div className="flex gap-2">
                <dt className="text-slate-500 w-16 shrink-0">決裁番号</dt>
                <dd className="font-mono font-semibold text-[#111827]">
                  {lastReceipt.approvalCode}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-500 w-16 shrink-0">決裁日時</dt>
                <dd className="text-[#111827] tabular-nums">
                  {lastReceipt.approvedAt}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-500 w-16 shrink-0">申請部署</dt>
                <dd className="font-medium text-[#111827]">
                  {lastReceipt.meta.department}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-500 w-16 shrink-0">使用場面</dt>
                <dd className="text-[#111827]">{lastReceipt.meta.useCase}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-500 w-16 shrink-0">計上科目</dt>
                <dd className="text-[#111827]">
                  {lastReceipt.meta.budgetAccount}
                </dd>
              </div>
            </dl>

            {/* 4-Column Japanese Ringi Hanko Table */}
            <div className="shrink-0 self-center md:self-auto">
              <table className="border-collapse border border-slate-400 text-center bg-white select-none">
                <thead>
                  <tr className="bg-[#F7F7F5] text-[10px] text-slate-600">
                    {approvalStamps.map((s) => (
                      <th
                        key={s.role}
                        className="border border-slate-400 px-2 py-1 font-medium w-[62px]"
                      >
                        {s.role}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {approvalStamps.map((s) => (
                      <td
                        key={s.role}
                        className="border border-slate-400 h-[62px] w-[62px] p-1 align-middle"
                      >
                        <div
                          className={`mx-auto w-[48px] h-[48px] rounded-full border-[1.8px] border-[#991B1B] text-[#991B1B] flex flex-col items-center justify-center leading-none ${
                            s.animated ? "animate-stamp" : s.tilt
                          }`}
                        >
                          <span className="font-document text-[10px] font-bold tracking-wider border-b border-[#991B1B]/70 pb-0.5 mb-0.5">
                            {s.label}
                          </span>
                          <span className="font-mono text-[7.5px] font-bold tracking-tighter">
                            {lastReceipt.approvedDateShort}
                          </span>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Required Official Approval Statement */}
          <div className="bg-[#FAFAF8] border border-slate-300 border-l-[3px] border-l-[#1B2A4A] p-3.5">
            <p className="font-document text-sm font-bold text-[#111827] leading-relaxed">
              コンプライアンス委員会の厳正なる審査の結果、購入が承認されました
              <span className="block mt-1 font-sans text-xs font-medium text-[#991B1B]">
                （※デモサイトのため実際の決済・発送は行われません）
              </span>
            </p>
          </div>

          {/* Approved Items Breakdown */}
          <div>
            <h3 className="font-document text-xs font-bold text-slate-700 tracking-wider mb-1.5">
              承認済み資材明細（計 {lastReceipt.totalItems} 点）
            </h3>
            <div className="border border-slate-300">
              <table className="w-full text-xs border-collapse">
                <thead className="bg-[#F7F7F5] text-slate-600 border-b border-slate-300">
                  <tr>
                    <th className="text-left px-3 py-2 font-bold">
                      管理番号／品目
                    </th>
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
                        <span className="font-mono text-[10px] text-slate-500 mr-2">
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
                      className="px-3 py-2 text-right font-bold text-[#111827]"
                    >
                      承認合計金額（税込）
                    </td>
                    <td className="px-3 py-2 text-right font-bold text-sm text-[#111827] tabular-nums">
                      {formatYen(lastReceipt.totalPrice)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            ※本通知書はデモ画面上の模擬発行物です。実際の経費精算や社内稟議の証憑としてはご利用いただけません。
          </p>
        </div>

        {/* Footer Actions (Hidden when printing) */}
        <div className="no-print bg-[#FAFAF8] border-t border-slate-300 px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 border border-slate-400 bg-white hover:bg-slate-50 text-[#111827] text-xs font-medium rounded-xs transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>この通知書を印刷する</span>
          </button>

          <button
            type="button"
            onClick={closeReceipt}
            className="w-full sm:w-auto px-6 py-2 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-xs sm:text-sm font-medium rounded-xs transition-colors cursor-pointer"
          >
            調達ポータルへ戻る
          </button>
        </div>
      </div>
    </div>
  );
}
