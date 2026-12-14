"use client";

import React, { useEffect } from "react";
import { BookOpen, Lock, PhoneCall, X } from "lucide-react";

export type InfoModalType = "charter" | "privacy" | "whistleblower" | null;

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

export function InfoModal({ type, onClose }: InfoModalProps) {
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
      icon: BookOpen,
      enTitle: "Compliance Committee Charter",
      title: "コンプライアンス委員会販売部 憲章",
      sections: [
        {
          heading: "第1条（基本理念）",
          body: "われわれは、職場および飲食の場における『言いたいけれど角が立つ』すべての正当な主張を、厳格かつユーモラスな物理資材へと昇華させることを使命とします。",
        },
        {
          heading: "第2条（無礼講の否認）",
          body: "当委員会は、歴史的経緯および数多の証言に基づき、口頭での「今日は無礼講」宣言には原則として免責効力が存在しないものとして各種対策資材を設計します。",
        },
        {
          heading: "第3条（定時退社の尊厳）",
          body: "17時55分以降の『ちょっと今いい？』および『今日中じゃなくていいけど明日の朝イチまで』という表現は、労務上の重大リスクとして重点監視対象に指定します。",
        },
      ],
    },
    privacy: {
      icon: Lock,
      enTitle: "Privacy & Security Policy",
      title: "プライバシーポリシー（デモサイト規定）",
      sections: [
        {
          heading: "1. 個人情報の非取得",
          body: "当サイトはフロントエンド完結のジョーク・デモサイトです。氏名・住所・クレジットカード情報等の個人情報をサーバーへ送信・保存する機能は一切実装しておりません。",
        },
        {
          heading: "2. ブラウザ内データ保存（LocalStorage）",
          body: "承認済みカートの状態保持のみを目的として、お客様のブラウザのLocalStorageを利用しております。ブラウザデータ削除またはカート内の「すべて取り下げる」より随時消去可能です。",
        },
        {
          heading: "3. 社内監視について",
          body: "勤務時間中に当サイトを閲覧した事実が所属企業の人事部・法務部へ自動通報される仕組みはありませんのでご安心ください。",
        },
      ],
    },
    whistleblower: {
      icon: PhoneCall,
      enTitle: "Internal Whistleblowing Hotline (Dummy)",
      title: "内部通報窓口（ダミーリンク）",
      sections: [
        {
          heading: "【重要】こちらはダミー窓口です",
          body: "本リンクは世界観演出のためのダミーであり、実際の通報受付・相談対応は行っておりません。実在の職場トラブル・ハラスメント被害については、勤務先の正式な相談窓口や公的機関（総合労働相談コーナー等）へご相談ください。",
        },
        {
          heading: "よくある架空の通報事例（参考）",
          body: "・「30分の予定だった定例会議が、結論ゼロのまま90分続いた」／・「全員に返信で『承知しました』が42通届いた」／・「『俺の若い頃は』が3周目に突入した」",
        },
      ],
    },
  }[type];

  const Icon = content.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-lg shadow-2xl border border-slate-300 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0F172A] text-white px-5 py-4 border-b-2 border-[#D97706] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Icon className="w-5 h-5 text-amber-400" />
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] text-amber-400 uppercase">
                {content.enTitle}
              </p>
              <h2 className="text-base font-black">{content.title}</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {content.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="text-sm font-black text-[#0F172A] border-l-4 border-[#1E3A8A] pl-2.5">
                {section.heading}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-3.5">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 border-t border-slate-200 px-6 py-3.5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            確認して閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
