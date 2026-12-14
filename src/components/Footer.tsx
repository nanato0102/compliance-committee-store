"use client";

import React from "react";
import { Shield } from "lucide-react";
import { InfoModalType } from "./InfoModal";

interface FooterProps {
  onOpenInfo: (type: Exclude<InfoModalType, null>) => void;
}

export function Footer({ onOpenInfo }: FooterProps) {
  return (
    <footer className="bg-[#1B2A4A] text-slate-300 border-t border-slate-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-700/80">
          {/* Organization Brand */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border border-slate-400 flex items-center justify-center shrink-0">
                <Shield className="w-4 h-4 text-slate-200" />
              </div>
              <div>
                <p className="font-document text-base font-bold text-white tracking-wider">
                  コンプライアンス委員会販売部
                </p>
                <p className="text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                  Compliance Committee Sales Division
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-300/90 leading-[1.8]">
              所在地：〒100-0000 東京都千代田区架空町1-1-1
              <br />
              コンプライアンス推進センター 地下2階（原則立ち入り不可）
              <br />
              開庁時間：平日 09:00〜18:00（18:00以降は定時退社実行中につき対応不可）
            </p>
          </div>

          {/* Official Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs font-bold tracking-widest text-slate-200 border-b border-slate-700 pb-1.5">
              規程・公式窓口
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("charter")}
                  className="text-slate-300 hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  コンプライアンス憲章
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("privacy")}
                  className="text-slate-300 hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  プライバシーポリシー
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("whistleblower")}
                  className="text-slate-300 hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  内部通報窓口（ダミーリンク）
                </button>
              </li>
            </ul>
          </div>

          {/* Disclaimer Notice */}
          <div className="md:col-span-4">
            <div className="border border-slate-600 bg-slate-900/35 p-4 space-y-1.5">
              <p className="text-xs font-bold text-white tracking-wide">
                ご注意事項
              </p>
              <p className="text-xs text-slate-300 leading-[1.8]">
                ※当サイトはジョーク・デモサイトです。掲載されている組織・商品・規程はすべて架空のものであり、実際の販売・決済・発送は一切行われません。
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <p>
            &copy; 2026 コンプライアンス委員会販売部（Compliance Committee Sales
            Division）
          </p>
          <p>Demo Application — Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
