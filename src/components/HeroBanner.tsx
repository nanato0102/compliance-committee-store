"use client";

import React from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Scale,
} from "lucide-react";

interface HeroBannerProps {
  onOpenCharter: () => void;
  productCount: number;
}

export function HeroBanner({ onOpenCharter, productCount }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#132448] to-[#1E3A8A] text-white border-b-4 border-[#0F172A]">
      {/* Subtle Blueprint Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Right Decorative Seal Watermark */}
      <div className="hidden lg:flex absolute -right-12 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full border-2 border-amber-400/15 items-center justify-center pointer-events-none">
        <div className="w-80 h-80 rounded-full border border-dashed border-amber-400/15 flex items-center justify-center">
          <Scale className="w-36 h-36 text-white/[0.04]" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Main Copy */}
          <div className="lg:col-span-8">
            {/* Official Designation Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#D97706] text-[#0F172A] text-xs font-black tracking-wide shadow-sm">
                <Award className="w-3.5 h-3.5" />
                令和8年度 推奨対策資材指定
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/10 border border-white/20 text-slate-200 text-xs font-bold tracking-wider">
                <FileCheck2 className="w-3.5 h-3.5 text-amber-400" />
                公式調達カタログ（第8版）
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.25] text-white mb-4">
              その言動、
              <span className="text-amber-400">コンプライアンス違反</span>
              <br className="hidden sm:inline" />
              ではありませんか？
            </h1>

            <p className="text-base sm:text-xl font-bold text-slate-100 border-l-4 border-[#D97706] pl-4 mb-5">
              健全な職場環境と飲み会の秩序を、物理グッズで守る。
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mb-8">
              当委員会販売部では、現代の企業組織において散見される「無言の同調圧力」「根拠のない精神論」「終業間際の突発業務」等のリスク事案に対し、直接的な口論を回避しつつ秩序を維持するための公式指定資材を厳正なる審査のもと頒布しております。
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#D97706] hover:bg-amber-500 text-[#0F172A] font-black text-sm shadow-lg transition-colors"
              >
                <span>指定対策資材を閲覧する（全{productCount}点）</span>
                <ChevronDown className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenCharter}
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-white/10 hover:bg-white/15 border border-white/25 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>コンプライアンス憲章を確認</span>
              </button>
            </div>
          </div>

          {/* Right Official Status Dossier Card */}
          <div className="lg:col-span-4">
            <div className="bg-[#0F172A]/85 backdrop-blur-sm border border-slate-700/80 rounded-lg p-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-4">
                <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                  Compliance Audit Status
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  稼働正常
                </span>
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="flex items-baseline justify-between border-b border-slate-800 pb-2.5">
                  <dt className="text-slate-400 text-xs font-medium">
                    導入推奨・仮想組織数
                  </dt>
                  <dd className="font-black text-white text-base tabular-nums">
                    1,480 <span className="text-xs font-normal text-slate-400">社（自称）</span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-slate-800 pb-2.5">
                  <dt className="text-slate-400 text-xs font-medium">
                    アルハラ・精神論抑止目標
                  </dt>
                  <dd className="font-black text-amber-400 text-base tabular-nums">
                    99.8% <span className="text-xs font-normal text-slate-400">（願望値）</span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-slate-800 pb-2.5">
                  <dt className="text-slate-400 text-xs font-medium">
                    購買申請の審査リードタイム
                  </dt>
                  <dd className="font-black text-emerald-400 text-base">
                    即時決裁 <span className="text-xs font-normal text-slate-400">（デモ）</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-4 pt-3 bg-slate-800/60 -mx-5 -mb-5 px-5 py-3 rounded-b-lg border-t border-slate-700/70">
                <ul className="space-y-1.5 text-[11px] text-slate-300">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    全資材に管理番号・準拠規程を付与済
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    実際の決済・請求は一切発生いたしません
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
