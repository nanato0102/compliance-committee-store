"use client";

import React from "react";
import { ArrowDown, BookOpen, ChevronRight } from "lucide-react";
import { OFFICIAL_NOTICES, OfficialNotice } from "@/data/products";

interface HeroBannerProps {
  onOpenCharter: () => void;
  onSelectNotice: (notice: OfficialNotice) => void;
  productCount: number;
}

export function HeroBanner({
  onOpenCharter,
  onSelectNotice,
  productCount,
}: HeroBannerProps) {
  return (
    <section className="bg-white border-b border-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Official Announcement Statement */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 pb-3.5 mb-5 border-b border-slate-200 text-xs">
              <span className="px-2.5 py-0.5 border border-[#1B2A4A] text-[#1B2A4A] font-bold">
                令和8年度 推奨対策資材指定
              </span>
              <span className="text-slate-600">総務通達第2026-08号</span>
              <span className="text-slate-300 hidden sm:inline">｜</span>
              <span className="text-slate-500 hidden sm:inline">
                公式調達目録（第8版）
              </span>
            </div>

            <h1 className="font-document text-2xl sm:text-[34px] font-bold tracking-wide leading-[1.38] text-[#111827] mb-4">
              その言動、コンプライアンス違反
              <br className="hidden sm:inline" />
              ではありませんか？
            </h1>

            <p className="text-base sm:text-[17px] font-bold text-[#1B2A4A] border-l-[3px] border-[#1B2A4A] pl-3.5 mb-4">
              健全な職場環境と飲み会の秩序を、物理グッズで守る。
            </p>

            <p className="text-sm text-slate-600 leading-[1.9] mb-6">
              当委員会販売部では、飲み会での勧酒や席次問題、職場の差し入れ・集金・備品貸出における細かな摩擦、ならびにテレワーク時の視覚情報漏洩リスクに対し、日々の実務で無理なく活用できる指定対策資材を頒布しております。各部署の備品調達または個人配備にご活用ください。
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-sm font-medium rounded-xs transition-colors"
              >
                <span>指定対策資材一覧へ（全{productCount}品目）</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenCharter}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-400 text-[#111827] text-sm font-medium rounded-xs transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#1B2A4A]" />
                <span>コンプライアンス憲章</span>
              </button>
            </div>
          </div>

          {/* Right Official Bulletins & Notices Box */}
          <div className="lg:col-span-5">
            <div className="border border-slate-300 bg-[#FAFAF8]">
              <div className="px-4 py-2.5 bg-[#F1F2F4] border-b border-slate-300 flex items-center justify-between">
                <h2 className="font-document text-xs font-bold tracking-wider text-[#1B2A4A]">
                  新着通達・事務局からのお知らせ
                </h2>
                <span className="text-[11px] text-slate-500">令和8年12月更新</span>
              </div>

              <ul className="divide-y divide-slate-200 bg-white">
                {OFFICIAL_NOTICES.map((notice) => (
                  <li key={notice.id}>
                    <button
                      type="button"
                      onClick={() => onSelectNotice(notice)}
                      className="w-full text-left px-4 py-3 hover:bg-[#FAFAF8] transition-colors flex items-start justify-between gap-2 group cursor-pointer"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 text-[11px]">
                          <span className="text-slate-500 tabular-nums">
                            {notice.date}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 text-[10px] font-bold border leading-none ${
                              notice.tag === "重要"
                                ? "border-[#991B1B] text-[#991B1B] bg-red-50/40"
                                : "border-slate-400 text-slate-700 bg-slate-50"
                            }`}
                          >
                            {notice.tag}
                          </span>
                        </div>
                        <p className="text-xs text-[#111827] leading-relaxed group-hover:text-[#1B2A4A] group-hover:underline">
                          {notice.title}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#1B2A4A] shrink-0 mt-1" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
