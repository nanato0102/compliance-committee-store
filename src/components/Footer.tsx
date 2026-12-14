"use client";

import React from "react";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { InfoModalType } from "./InfoModal";

interface FooterProps {
  onOpenInfo: (type: Exclude<InfoModalType, null>) => void;
}

export function Footer({ onOpenInfo }: FooterProps) {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t-4 border-[#D97706] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          {/* Organization Brand */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-[#1E3A8A] border-2 border-[#D97706] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-base font-black text-white">
                  コンプライアンス委員会販売部
                </p>
                <p className="text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  Compliance Committee Sales Division
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              所在地：〒100-0000 東京都千代田区架空町1-1-1
              <br />
              コンプライアンス推進センター 地下2階（原則立ち入り不可）
              <br />
              開庁時間：平日 09:00〜18:00（18:00以降はLED点灯により対応不可）
            </p>
          </div>

          {/* Official Links */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-xs font-black tracking-wider text-amber-400 uppercase">
              規程・公式窓口
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("charter")}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  コンプライアンス憲章
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("privacy")}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  プライバシーポリシー
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("whistleblower")}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  内部通報窓口（ダミーリンク）
                </button>
              </li>
            </ul>
          </div>

          {/* Disclaimer Box */}
          <div className="md:col-span-3">
            <div className="rounded-lg bg-slate-900/90 border border-amber-500/40 p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-amber-400 text-xs font-black">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>重要なお知らせ</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                ※当サイトはジョーク・デモサイトです。掲載されている組織・商品・規程はすべて架空のものであり、実際の販売・決済・発送は一切行われません。
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; 2026 コンプライアンス委員会販売部（Compliance Committee Sales
            Division）All Rights Reserved.
          </p>
          <p className="text-slate-400 font-medium">
            Demo EC Application — Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
