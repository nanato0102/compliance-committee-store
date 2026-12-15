"use client";

import React, { useEffect } from "react";
import { FileText, X } from "lucide-react";
import { OfficialNotice, PRODUCTS, Product } from "@/data/products";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

interface NoticeModalProps {
  notice: OfficialNotice | null;
  onClose: () => void;
  onOpenProduct: (product: Product) => void;
}

export function NoticeModal({
  notice,
  onClose,
  onOpenProduct,
}: NoticeModalProps) {
  useBodyScrollLock(Boolean(notice));

  useEffect(() => {
    if (!notice) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [notice, onClose]);

  if (!notice) return null;

  const relatedProduct = notice.relatedProductId
    ? PRODUCTS.find((p) => p.id === notice.relatedProductId)
    : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white shadow-2xl border border-slate-400 border-t-4 border-t-[#1B2A4A] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white px-6 py-4 border-b border-slate-300 flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 mb-1">
              <span
                className={`px-1.5 py-0.5 font-bold border ${
                  notice.tag === "重要"
                    ? "border-[#991B1B] text-[#991B1B]"
                    : "border-[#1B2A4A] text-[#1B2A4A]"
                }`}
              >
                {notice.tag}
              </span>
              <span>{notice.date}</span>
              <span>文書番号：{notice.documentNo}</span>
            </div>
            <h2
              id="notice-modal-title"
              className="font-document text-base font-bold text-[#111827] leading-snug"
            >
              {notice.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-[#111827] hover:bg-slate-100 shrink-0 cursor-pointer"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[65vh] overflow-y-auto overscroll-contain">
          <p className="text-sm text-slate-700 leading-[1.9]">{notice.body}</p>

          <p className="text-right text-xs text-slate-500 font-document">
            コンプライアンス委員会販売部 事務局
          </p>

          {relatedProduct && (
            <div className="border border-slate-300 bg-[#FAFAF8] p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] text-slate-500">関連指定資材</p>
                <p className="text-xs font-bold text-[#111827] truncate">
                  {relatedProduct.code}　{relatedProduct.shortName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenProduct(relatedProduct);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-xs font-medium rounded-xs shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>仕様書を見る</span>
              </button>
            </div>
          )}
        </div>

        <div className="bg-[#F7F7F5] border-t border-slate-300 px-6 py-3 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-1.5 border border-slate-400 bg-white hover:bg-slate-50 text-[#111827] text-xs font-medium rounded-xs cursor-pointer"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
