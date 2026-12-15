"use client";

import React from "react";
import { Shield } from "lucide-react";
import { InfoModalType } from "./InfoModal";

interface FooterProps {
  onOpenInfo: (type: Exclude<InfoModalType, null>) => void;
}

export function Footer({ onOpenInfo }: FooterProps) {
  return (
    <footer className="bg-[#1B2A4A] text-slate-200 border-t border-slate-400 mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11">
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
                <p className="text-[10px] tracking-[0.14em] text-slate-300">
                  Compliance Committee Sales Division
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-[1.85]">
              所在地：〒100-0000 東京都千代田区架空町1-1-1 コンプライアンス推進庁舎 地下2階
              <br />
              開庁時間：平日 09:00〜18:00（土日祝・年末年始および18時以降は閉庁）
              <br />
              管理部署：コンプライアンス委員会販売部 事務局（法人番号：0000-00-000000）
            </p>
          </div>

          {/* Official Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs font-bold tracking-widest text-white border-b border-slate-600 pb-1.5">
              規程・公式窓口
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("charter")}
                  className="text-slate-200 hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  コンプライアンス憲章
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("privacy")}
                  className="text-slate-200 hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  プライバシーポリシー
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("whistleblower")}
                  className="text-slate-200 hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  内部通報窓口（ダミーリンク）
                </button>
              </li>
            </ul>
          </div>

          {/* Disclaimer Notice */}
          <div className="md:col-span-4">
            <div className="border border-slate-500/80 bg-slate-900/35 p-4 space-y-1.5">
              <p className="text-xs font-bold text-white tracking-wide">
                当サイトについてのご注意
              </p>
              <p className="text-xs text-slate-200 leading-[1.8]">
                ※当サイトはジョーク・デモサイトです。掲載されている組織・商品・規程・文書番号はすべて架空のものであり、実際の販売・決済・発送は一切行われません。
              </p>
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <p>&copy; 令和8年 コンプライアンス委員会販売部 事務局</p>
          <p>本サイトの無断転載・架空稟議への悪用を禁じます</p>
        </div>
      </div>
    </footer>
  );
}
