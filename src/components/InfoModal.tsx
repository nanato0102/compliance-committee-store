"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

export type InfoModalType = "charter" | "privacy" | "whistleblower" | null;

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

export function InfoModal({ type, onClose }: InfoModalProps) {
  useBodyScrollLock(Boolean(type));

  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const content = {
    charter: {
      docNo: "規程第1号（令和8年4月改定）",
      title: "コンプライアンス委員会販売部 憲章",
      sections: [
        {
          heading: "第1条（基本理念）",
          body: "当委員会販売部は、職場および会食の場において口頭では主張しづらい正当な配慮要請を、明確かつ穏健な物理資材として標準化し、円滑な組織運営を支えることを使命とします。",
        },
        {
          heading: "第2条（会食・配席の公正）",
          body: "当委員会は、懇親会・忘年会等の飲食の場において、飲酒意思の尊重および役職・年次にとらわれない公正な席次運用が図られるよう、簡易かつ実用的な標準資材を整備します。",
        },
        {
          heading: "第3条（誤認・気まずさ・肖像権への配慮）",
          body: "執務中の無表情による不機嫌誤認、初対面での不適切話題、集合写真のSNS顔出し問題、および奢り・お詫びの礼節など、日常の些細な気まずさを無理なく解く簡易資材の整備を優先します。",
        },
      ],
    },
    privacy: {
      docNo: "情報管理規程（デモサイト適用版）",
      title: "プライバシーポリシー",
      sections: [
        {
          heading: "1. 個人情報の非取得",
          body: "当サイトはフロントエンドのみで動作するジョーク・デモサイトです。氏名・住所・決済情報等の個人情報を外部サーバーへ送信・保存する機能は実装しておりません。",
        },
        {
          heading: "2. ブラウザ内保存（LocalStorage）の利用",
          body: "承認済みカートの品目および数量を保持する目的でのみ、ご利用ブラウザの LocalStorage を使用しています。カート内の「すべて取り下げる」またはブラウザ履歴消去よりいつでも削除できます。",
        },
        {
          heading: "3. 閲覧履歴の取り扱い",
          body: "当サイトの閲覧履歴やカート追加内容が、所属企業の人事部・法務部等へ自動送信されることはありません。",
        },
      ],
    },
    whistleblower: {
      docNo: "相談窓口案内（ダミーリンク）",
      title: "内部通報窓口（ダミーリンク）",
      sections: [
        {
          heading: "ご案内（実在の通報窓口ではありません）",
          body: "こちらはデモサイトの構成要素として設置されたダミー窓口であり、実際の通報受付・相談対応は行っておりません。実在の職場トラブル・ハラスメント等については、勤務先の正規相談窓口や公的機関（総合労働相談コーナー等）へご相談ください。",
        },
        {
          heading: "参考：想定している職場の典型事案",
          body: "「30分予定の定例会議が結論のないまま90分に延長された」「確認不要な関係者まで全員に返信が連続した」「口頭での仕様変更が後日『言っていない』扱いになった」など。",
        },
      ],
    },
  }[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 animate-fade-in"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white shadow-2xl border border-slate-400 border-t-4 border-t-[#1B2A4A] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white px-6 py-4 border-b border-slate-300 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-slate-500">{content.docNo}</p>
            <h2 className="font-document text-base font-bold text-[#111827]">
              {content.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-[#111827] hover:bg-slate-100 cursor-pointer"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto overscroll-contain">
          {content.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="font-document text-sm font-bold text-[#1B2A4A] border-b border-slate-200 pb-1">
                {section.heading}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-[1.85]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#F7F7F5] border-t border-slate-300 px-6 py-3.5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#1B2A4A] hover:bg-[#263B66] text-white text-xs font-medium rounded-xs transition-colors cursor-pointer"
          >
            確認して閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
