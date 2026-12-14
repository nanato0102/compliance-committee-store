"use client";

import React from "react";
import { ArrowDown, BookOpen } from "lucide-react";

interface HeroBannerProps {
  onOpenCharter: () => void;
  productCount: number;
}

export function HeroBanner({ onOpenCharter, productCount }: HeroBannerProps) {
  return (
    <section className="bg-white border-b border-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Main Official Statement */}
          <div className="lg:col-span-8">
            {/* Document Classification Metadata */}
            <div className="flex flex-wrap items-center gap-3 pb-4 mb-6 border-b border-slate-200 text-xs">
              <span className="px-2.5 py-0.5 border border-[#1B2A4A] text-[#1B2A4A] font-bold tracking-wider">
                令和8年度 推奨対策資材指定
              </span>
              <span className="font-mono text-slate-500">
                文書番号：通達第 2026-08 号
              </span>
              <span className="text-slate-400 hidden sm:inline">｜</span>
              <span className="text-slate-600 hidden sm:inline">
                公式調達カタログ（第8版）
              </span>
            </div>

            <h1 className="font-document text-2xl sm:text-4xl lg:text-[38px] font-bold tracking-wide leading-[1.35] text-[#111827] mb-5">
              その言動、コンプライアンス違反
              <br className="hidden sm:inline" />
              ではありませんか？
            </h1>

            <p className="text-base sm:text-lg font-bold text-[#1B2A4A] border-l-[3px] border-[#1B2A4A] pl-4 mb-5">
              健全な職場環境と飲み会の秩序を、物理グッズで守る。
            </p>

            <p className="text-sm text-slate-600 leading-[1.9] max-w-2xl mb-8">
              当委員会販売部では、現代の企業組織において散見される「無言の同調圧力」「根拠のない精神論」「終業間際の突発業務」等のリスク事案に対し、直接的な口論を回避しつつ秩序を維持するための公式指定資材を、厳正なる審査のもと頒布しております。
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-sm font-medium tracking-wide rounded-xs transition-colors"
              >
                <span>指定対策資材一覧を見る（全{productCount}点）</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenCharter}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-400 text-[#111827] text-sm font-medium tracking-wide rounded-xs transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#1B2A4A]" />
                <span>コンプライアンス憲章を確認</span>
              </button>
            </div>
          </div>

          {/* Right Official Summary Table (Archival Dossier Style) */}
          <div className="lg:col-span-4">
            <div className="border border-slate-300 bg-[#FAFAF8]">
              <div className="px-4 py-2.5 bg-[#F1F2F4] border-b border-slate-300 flex items-center justify-between">
                <h2 className="font-document text-xs font-bold tracking-widest text-[#1B2A4A]">
                  資材調達要綱（概要）
                </h2>
                <span className="font-mono text-[10px] text-slate-500">
                  REV. 2026.12
                </span>
              </div>

              <dl className="divide-y divide-slate-200 text-xs">
                <div className="px-4 py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">導入推奨組織数</dt>
                  <dd className="font-bold text-[#111827] text-right tabular-nums">
                    1,480社{" "}
                    <span className="font-normal text-slate-500">（自称）</span>
                  </dd>
                </div>
                <div className="px-4 py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">
                    アルハラ・精神論抑止目標
                  </dt>
                  <dd className="font-bold text-[#1B2A4A] text-right tabular-nums">
                    99.8%{" "}
                    <span className="font-normal text-slate-500">（願望値）</span>
                  </dd>
                </div>
                <div className="px-4 py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">購買申請の決裁期間</dt>
                  <dd className="font-bold text-[#111827] text-right">
                    即時承認{" "}
                    <span className="font-normal text-slate-500">（デモ仕様）</span>
                  </dd>
                </div>
                <div className="px-4 py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">決済・発送の扱い</dt>
                  <dd className="text-slate-700 text-right">
                    実際の請求・発送なし
                  </dd>
                </div>
              </dl>

              <div className="px-4 py-2.5 bg-white border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed">
                ※全資材に管理番号および準拠規程を付与しております。詳細は各資材の仕様書をご参照ください。
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
