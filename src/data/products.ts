export type ProductCategory =
  | "すべて"
  | "飲み会・会食対策"
  | "ハラスメント防止"
  | "会議・業務効率化"
  | "内部通報・証拠保全";

export type StockStatusType = "available" | "low" | "auditing";

export interface Product {
  id: string;
  code: string;
  name: string;
  shortName: string;
  price: number;
  unit: string;
  deliveryLeadTime: string;
  budgetCategory: string;
  category: Exclude<ProductCategory, "すべて">;
  rating: number;
  recommendationGrade: "特級推奨" | "標準推奨";
  stockStatus: string;
  stockType: StockStatusType;
  badge?: string;
  image: string;
  summary: string;
  purpose: string;
  expectedEffects: string[];
  cautions: string[];
  specs: {
    label: string;
    value: string;
  }[];
  complianceClause: string;
}

export interface OfficialNotice {
  id: string;
  date: string;
  tag: "重要" | "通達" | "事務連絡" | "改定";
  title: string;
  documentNo: string;
  body: string;
  relatedProductId?: string;
}

export const CATEGORIES: ProductCategory[] = [
  "すべて",
  "飲み会・会食対策",
  "ハラスメント防止",
  "会議・業務効率化",
  "内部通報・証拠保全",
];

export const DEPARTMENTS = [
  "営業部",
  "開発・技術部",
  "企画・マーケティング部",
  "総務・人事部",
  "経理・法務部",
  "部署名非公開（事情あり）",
] as const;

export const USE_CASES = [
  "忘年会・歓送迎会・懇親会",
  "定例会議・企画レビュー",
  "1on1面談・個別業務指導",
  "通常業務・定時退社時の備え",
  "部署内備品としての常備",
] as const;

export const BUDGET_ACCOUNTS = [
  "福利厚生費",
  "会議費（経理確認要）",
  "消耗品費・事務用品費",
  "個人負担（経費精算なし）",
] as const;

export const OFFICIAL_NOTICES: OfficialNotice[] = [
  {
    id: "notice-2026-1214",
    date: "令和8年12月14日",
    tag: "重要",
    title:
      "忘年会シーズンに伴う「無礼講キャンセラー」増産遅延および出荷目安変更のお知らせ",
    documentNo: "販総第2026-114号",
    body: "12月に入り各部署からの緊急申請が集中した影響により、「無礼講キャンセラー（CMP-2026-005）」の在庫が僅少となっております。現在、印刷工場への追加発注稟議を回覧中ですが、課長決裁以降の手続きに日数を要しております。会食予定のある職員におかれましては、お早めの申請をお願いいたします。",
    relatedProductId: "bureiko-canceller-card",
  },
  {
    id: "notice-2026-1208",
    date: "令和8年12月08日",
    tag: "通達",
    title: "17時55分以降の駆け込み業務依頼に関する重点監視期間の実施について",
    documentNo: "労務通達第2026-42号",
    body: "終業時刻直前に発生する突発的な業務依頼、ならびに「5分だけ」と称して長時間に及ぶ口頭相談について、今月を重点監視期間と定めます。該当時間帯に退勤動線上で声掛けを受けやすい職場においては、「定時退社実行中」高輝度LEDアームバンド（CMP-2026-006）の事前装着を推奨いたします。",
    relatedProductId: "teiji-taisha-armband",
  },
  {
    id: "notice-2026-1201",
    date: "令和8年12月01日",
    tag: "事務連絡",
    title:
      "定期棚卸し監査に伴う一部資材の「監査中（先行申請可）」表記について",
    documentNo: "監査連第2026-19号",
    body: "現在、四半期ごとの倉庫棚卸しおよび印面耐久試験を実施しているため、一部資材の在庫区分を「監査中（先行申請可）」としております。期間中もカートからの購買申請および決裁手続きは通常どおり受け付けておりますので、必要部数をまとめてご申請ください。",
    relatedProductId: "verbal-evidence-stamp",
  },
  {
    id: "notice-2026-1118",
    date: "令和8年11月18日",
    tag: "改定",
    title:
      "「お気持ち表明」専用 議事録フォーマットの綴り枚数改定（30枚→50枚）のご案内",
    documentNo: "規格改第2026-07号",
    body: "昨年度の定例会議実態調査において「結論の出ない定例会議の頻度に対して30枚綴りでは1四半期もたない」との意見が多数寄せられたため、今期納入分より50枚綴りへ仕様改定いたしました。価格の据え置きに努めておりますので、引き続きご活用ください。",
    relatedProductId: "okimochi-minutes-pad",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "drinking-status-stickers",
    code: "CMP-2026-001",
    name: "飲み会用「飲みます・飲めません」意思表示シール（100枚綴り）",
    shortName: "「飲みます・飲めません」意思表示シール",
    price: 1200,
    unit: "1冊（100枚綴り）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "交際費・福利厚生費",
    category: "飲み会・会食対策",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    badge: "令和8年度 推奨指定",
    image: "/images/products/cmp-001.svg",
    summary:
      "胸元やグラスに貼ることで、アルコールハラスメントを未然に防止する委員会指定資材。「飲めます（上限3杯）」「今日は烏龍茶一択」「終電厳守（23:00自動退出）」の3種セット。",
    purpose:
      "懇親会・忘年会・歓送迎会等の会食の場において、参加者の飲酒意思・上限杯数・退席予定時刻をあらかじめ視覚的に明示し、同調圧力に基づく不適切な勧酒行為を防ぐための標準資材です。",
    expectedEffects: [
      "乾杯前の「とりあえず生でいいか」という確認手順を省略し、注文時の気まずさを軽減します。",
      "空いたグラスへの無断注ぎ足しや、本人の意向に沿わないお代わり注文を未然に防ぎます。",
      "23時00分到達時の退席について、都度の説明や引き止め対応を不要にします。",
    ],
    cautions: [
      "本シールを貼付した職員に対し「ノリが悪い」等の発言を行うことは、社内会食規範第14条の指導対象となります。",
      "「今日は烏龍茶一択」シールの上から別のシールを重ね貼りする改ざん行為は厳禁です。",
      "耐水粘着仕様のため、ウール・シルク等のスーツ生地へ直接貼付する際は、目立たない箇所で剥離性をお確かめください。",
    ],
    specs: [
      { label: "発注単位・内容量", value: "1冊100枚綴り（3種均等アソート・ミシン目入）" },
      { label: "寸法", value: "幅60mm × 高さ30mm（角丸加工）" },
      { label: "材質", value: "耐水・耐結露ユポ紙（冷ジョッキ・結露グラス対応）" },
      { label: "指定区分", value: "飲食秩序維持資材・第1類" },
    ],
    complianceClause: "社内会食規範 第14条第2項準拠",
  },
  {
    id: "personal-opinion-plate",
    code: "CMP-2026-002",
    name: "「それ、個人の感想ですよね？」物理プレート（卓上スタンド型）",
    shortName: "「それ、個人の感想ですよね？」物理プレート",
    price: 2480,
    unit: "1台（自立式）",
    deliveryLeadTime: "増産稟議中（約5営業日）",
    budgetCategory: "会議費・事務用品費",
    category: "会議・業務効率化",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "残りわずか（増産稟議中）",
    stockType: "low",
    badge: "会議室常備推奨",
    image: "/images/products/cmp-002.svg",
    summary:
      "根拠のない精神論や昭和の価値観が飛び出した際、無言で机上に提示することで議論を正常化するアクリルスタンド。",
    purpose:
      "定例会議や企画レビューにおいて、一次情報や数値を伴わない「気合」「前例」「昔はこうだった」といった主観的発言が続いた際、口頭での反論に伴う摩擦を避けつつ議論を事実確認へ戻すために配備します。",
    expectedEffects: [
      "発言者の感情を直接刺激せず、会議室内の論点を静かに客観データ側へ引き戻します。",
      "本題から逸れた過去の成功体験トークが長引く傾向を抑え、定刻終了を促します。",
      "議事録作成時に「決定事項」「事実」「個人の感想」を切り分けやすくします。",
    ],
    cautions: [
      "役員会議および人事評価面談での使用時は、事前に所属部門のコンプライアンス推進担当者へご相談ください。",
      "机上へ勢いよく叩きつける動作は威圧行為と誤解されるおそれがあるため、静かに滑らせて提示してください。",
      "裏面には「※根拠資料のご提示をお願いします」の補助文言が刻印されています。",
    ],
    specs: [
      { label: "寸法", value: "幅180mm × 高さ85mm × 厚さ5mm（L字自立式）" },
      { label: "材質", value: "高透過キャスト・アクリル（レーザー彫刻＋墨入れ）" },
      { label: "質量", value: "約145g（空調の風で倒れない安定設計）" },
      { label: "指定区分", value: "会議適正化資材・特級" },
    ],
    complianceClause: "合理的議論推進ガイドライン 第7条準拠",
  },
  {
    id: "cc-bomb-deterrent-sticker",
    code: "CMP-2026-003",
    name: "CC（カーボンコピー）爆撃抑止ステッカー（PC背面貼付用）",
    shortName: "CC爆撃抑止ステッカー",
    price: 880,
    unit: "1組（2枚入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "情報システム備品費",
    category: "ハラスメント防止",
    rating: 4,
    recommendationGrade: "標準推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    image: "/images/products/cmp-003.svg",
    summary:
      "「不要な関係者へのCC追加は情報セキュリティおよび精神衛生上のリスクです」と記載された警告ステッカー。",
    purpose:
      "些細な確認連絡や責任回避を目的として、関連性の薄い上長・他部門職員を多数CCへ追加する慣行を牽制し、全社的なメール確認工数および心理的負荷を抑えるための啓発ステッカーです。",
    expectedEffects: [
      "フリーアドレス席や会議室での作業中、周囲の関係者へ過度なCC追加への問題意識を自然に周知できます。",
      "「念のため部長もCCに入れました」といった牽制目的の送信を思い留まらせる抑止力となります。",
      "不要な「全員に返信」の連鎖による受信トレイ圧迫の緩和に寄与します。",
    ],
    cautions: [
      "会社貸与PCへ貼付する場合は、各社の情報システム部規程を確認のうえ再剥離可能な範囲でご使用ください。",
      "貼付面の皮脂・埃を乾いた布で拭き取ってから貼り付けると端部が剥がれにくくなります。",
      "BCCによる不可視共有については本資材の抑止範囲外となります。",
    ],
    specs: [
      { label: "寸法", value: "幅120mm × 高さ45mm（13〜16インチノートPC天板向け）" },
      { label: "表面加工", value: "耐候マットラミネート・再剥離粘着剤" },
      { label: "入数", value: "2枚入（貸与PC用1枚・モニターまたは予備1枚）" },
      { label: "指定区分", value: "電子通信適正運用資材・第2類" },
    ],
    complianceClause: "電子通信適正運用規程 第22条準拠",
  },
  {
    id: "okimochi-minutes-pad",
    code: "CMP-2026-004",
    name: "「お気持ち表明」専用 議事録フォーマット（A4・50枚綴り）",
    shortName: "「お気持ち表明」専用 議事録フォーマット",
    price: 1500,
    unit: "1冊（50枚綴り）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "会議費・事務用品費",
    category: "会議・業務効率化",
    rating: 4,
    recommendationGrade: "標準推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    image: "/images/products/cmp-004.svg",
    summary:
      "結論のない定例会議において、参加者の「お気持ち」のみを綺麗に分類・記録できる特製メモパッド。",
    purpose:
      "具体的な意思決定や担当割り振りが発生しない定例会議において、書記担当者が記録内容に窮する事態を防ぎ、参加者の懸念・違和感・所感を所定の書式へ整然と記録・保管するための用紙です。",
    expectedEffects: [
      "「モヤモヤする」「温度感が違う」「違和感がある（代案なし）」等の頻出表現をチェック欄で速やかに分類できます。",
      "会議後の報告において「各位の所感共有を完了した」旨を体裁よく記録に残せます。",
      "今期より30枚綴りから50枚綴りへ増量改定し、週次定例での長期運用に対応しました。",
    ],
    cautions: [
      "記入済み用紙を全社共有フォルダへ無編集で格納すると、部門間調整が必要となる場合があります。",
      "最下段の「決定事項・次期対応」欄は意図的に縦1行分の省スペース設計としております。仕様であり乱丁ではありません。",
      "本来の課題解決・合意形成が行われた会議では、通常の標準議事録書式をご使用ください。",
    ],
    specs: [
      { label: "判型・枚数", value: "A4縦型・天のり製本・50枚綴り（昨年度比20枚増）" },
      { label: "用紙", value: "上質紙90kg（万年筆・水性ボールペン裏抜け軽減）" },
      { label: "印刷項目", value: "発言者／お気持ち分類チェック／主語の大きさ／代案の有無" },
      { label: "指定区分", value: "記録標準化資材・第3類" },
    ],
    complianceClause: "会議生産性監査基準 第9条準拠",
  },
  {
    id: "bureiko-canceller-card",
    code: "CMP-2026-005",
    name: "無礼講キャンセラー（名刺サイズ・提示カード）",
    shortName: "無礼講キャンセラー（提示カード）",
    price: 980,
    unit: "1枚（保護スリーブ付）",
    deliveryLeadTime: "増産稟議中（約5〜7営業日）",
    budgetCategory: "交際費・福利厚生費",
    category: "飲み会・会食対策",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "残りわずか（増産稟議中）",
    stockType: "low",
    badge: "新入社員 必携指定",
    image: "/images/products/cmp-005.svg",
    summary:
      "上司からの「今日は無礼講だから！」という発言を無効化し、通常の社内規定および敬語ルールを即時適用させるための提示用カード。",
    purpose:
      "口頭による「今日は無礼講」宣言を真に受けた発言が、翌営業日以降の人間関係や業務評価へ思わぬ影響を及ぼす事案を防ぐため、通常の社内秩序および敬語運用を即座に再確認する携帯用カードです。",
    expectedEffects: [
      "無礼講宣言がなされた直後に机上へ静かに提示することで、双方の心理的安全と敬語ルールを維持します。",
      "JIS標準名刺サイズのため、名刺入れの最前面に常備し必要な場面で速やかに取り出せます。",
      "翌朝の不要な発言後悔や自己嫌悪を未然に回避する予防線として機能します。",
    ],
    cautions: [
      "本カードの提示に法令上の拘束力はありません。あくまで円滑な秩序維持のための意思表示資材としてご活用ください。",
      "二次会以降では周囲の視認性および注意力が低下するため、一次会終了時点でのご帰宅を推奨いたします。",
      "折り曲げや高温環境（暖房器具付近への放置）はPVC樹脂の変形原因となります。",
    ],
    specs: [
      { label: "寸法", value: "幅91mm × 高さ55mm × 厚さ0.76mm（JIS名刺規格）" },
      { label: "材質", value: "マットPVCハードカード（箔押し風縁取り・連番印字）" },
      { label: "付属品", value: "半透明保護スリーブ 1枚" },
      { label: "指定区分", value: "危機回避携帯資材・特級" },
    ],
    complianceClause: "就業外安全配慮指針 第4条準拠",
  },
  {
    id: "teiji-taisha-armband",
    code: "CMP-2026-006",
    name: "「定時退社実行中」高輝度LEDアームバンド",
    shortName: "「定時退社実行中」高輝度LEDアームバンド",
    price: 3200,
    unit: "1本（充電ケーブル同梱）",
    deliveryLeadTime: "棚卸し監査終了後 順次発送",
    budgetCategory: "労務安全衛生費",
    category: "ハラスメント防止",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "監査中（先行申請可）",
    stockType: "auditing",
    badge: "労務管理 重点装備",
    image: "/images/products/cmp-006.svg",
    summary:
      "18:00を過ぎた瞬間に発光し、駆け込みの業務依頼や「ちょっと今いい？」を物理的に牽制するセキュリティ装備。",
    purpose:
      "終業時刻直前（17時52分〜17時59分）に集中しやすい突発的な業務依頼や、「少しだけ」と言いながら長時間化する立ち話を抑止し、所定労働時間の厳守を視覚的に支援する装着型資材です。",
    expectedEffects: [
      "執務室の通路やエレベーターホールにおいて、退勤行動中であることを離れた位置からも明確に伝達します。",
      "常時点灯・低速点滅・高速点滅の3段階切替により、通常退勤から保育園のお迎え等の急用まで状況を表現できます。",
      "部門内で複数名が装着することで、定時退社を前提とした業務配分への意識定着を後押しします。",
    ],
    cautions: [
      "17時59分以前の点灯は勤怠管理規程上の確認対象となる場合がありますので、所定終業時刻以降の点灯を原則としてください。",
      "USB充電用のACアダプタは付属しません。業務用PCまたは市販の5V/1Aアダプタをご利用ください。",
      "生活防水仕様ですが、豪雨下での長時間使用や水洗いは故障の原因となります。",
    ],
    specs: [
      { label: "発光方式", value: "高輝度LEDパネル（常時点灯／低速点滅／高速点滅）" },
      { label: "電源・稼働", value: "USB Type-C充電式（満充電時・連続点灯約12時間）" },
      { label: "対応サイズ", value: "腕周り22cm〜42cm（面ファスナー調整・ジャケット上装着可）" },
      { label: "指定区分", value: "労務保護光学資材・第1類" },
    ],
    complianceClause: "所定労働時間厳守要綱 第11条準拠",
  },
  {
    id: "dummy-rec-desk-object",
    code: "CMP-2026-007",
    name: "「念のため録音中」卓上ダミーマイク型オブジェ（LED点滅仕様）",
    shortName: "「念のため録音中」卓上ダミーマイク",
    price: 2980,
    unit: "1台（乾電池別売）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "法務・監査対応費",
    category: "内部通報・証拠保全",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    badge: "1on1面談 推奨装備",
    image: "/images/products/cmp-007.svg",
    summary:
      "実際の録音機能は非搭載ながら、赤いRECランプの規則的な点滅により1on1面談や指導時の暴言・言った言わない問題を未然に抑止する心理的牽制資材。",
    purpose:
      "会議室や個室で行われる1on1面談・業務指導・条件確認において、感情的な発言や不適切な表現が生じるリスクをあらかじめ下げ、双方にとって丁寧で建設的な対話環境を保つための卓上オブジェです。",
    expectedEffects: [
      "机の中央付近へ静置するだけで、発言内容の慎重さと丁寧語の維持を自然に促します。",
      "集音マイクおよび記録媒体を一切内蔵していないため、秘密保持規程（NDA）や音声データ漏洩リスクが生じません。",
      "尋ねられた際も「単なる卓上オブジェです」と事実そのままを回答でき、不要な誤解を避けられます。",
    ],
    cautions: [
      "本製品には録音・集音機能は一切搭載されておりません。真に証拠保全が必要な事案では正規の記録手段をご使用ください。",
      "単4形乾電池2本は付属しません。各部署の備品庫より別途調達してください。",
      "電池残量低下によりLEDが消灯すると牽制効果が失われますので、面談前の点灯確認をお願いいたします。",
    ],
    specs: [
      { label: "外形寸法", value: "直径68mm × 高さ115mm（底面滑り止めゴム付）" },
      { label: "機能", value: "赤色LED規則点滅のみ（録音・通信機能完全非搭載）" },
      { label: "電源", value: "単4形アルカリ乾電池 × 2本（連続点滅 約180時間・別売）" },
      { label: "指定区分", value: "対話秩序保全資材・第1類" },
    ],
    complianceClause: "適正指導環境確保基準 第5条準拠",
  },
  {
    id: "verbal-evidence-stamp",
    code: "CMP-2026-008",
    name: "「言った・言わない」即時証拠化スタンプ（日付・証人欄付き）",
    shortName: "「言った・言わない」即時証拠化スタンプ",
    price: 1680,
    unit: "1本（インク内蔵済）",
    deliveryLeadTime: "棚卸し監査終了後 順次発送",
    budgetCategory: "法務・監査対応費",
    category: "内部通報・証拠保全",
    rating: 4,
    recommendationGrade: "標準推奨",
    stockStatus: "監査中（先行申請可）",
    stockType: "auditing",
    image: "/images/products/cmp-008.svg",
    summary:
      "口頭での曖昧な指示・仕様変更を受けたその場でメモに押印し、「発言者サイン欄」「承認日時」「言質取得済」を記録できるセルフインキング印。",
    purpose:
      "廊下でのすれ違いざまの仕様変更や、「あとでいい感じにしておいて」等の曖昧な口頭指示に起因する後日の認識齟齬・責任転嫁を防ぎ、その場で簡潔に書面化するための浸透印です。",
    expectedEffects: [
      "メモ用紙や付箋に押印し「念のため確認印をお願いできますか」と差し出すことで、要件の曖昧さをその場で解消できます。",
      "日時・指示概要・発言者確認欄・第三者証人欄の4項目を1回の押印で均一に印字できます。",
      "仕様変更の経緯を後から追う必要がある案件の振り返り・監査対応に役立ちます。",
    ],
    cautions: [
      "耐水朱色顔料インクを採用しています。衣服や書類以外の箇所への付着にご注意ください。",
      "押印時に「言質を取りました」と大声で宣言する行為は職場調和の観点から非推奨です。",
      "重要契約や金額変更を伴う決裁については、本印ではなく必ず社内ワークフローシステムをご利用ください。",
    ],
    specs: [
      { label: "印面寸法", value: "幅48mm × 高さ28mm（浸透印・約3,000回押印可能）" },
      { label: "印字構成", value: "【言質記録】日時／指示内容／発言者確認印／第三者証人欄" },
      { label: "インク色", value: "公文書用朱色顔料（市販の顔料系補充インク対応）" },
      { label: "指定区分", value: "証拠保全事務資材・第2類" },
    ],
    complianceClause: "業務指示明確化規程 第18条準拠",
  },
];

export function formatYen(amount: number): string {
  return `¥${amount.toLocaleString("ja-JP")}`;
}

export function formatWarekiDateTime(date: Date): string {
  const year = date.getFullYear();
  const reiwaYear = Math.max(1, year - 2018);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hour = String(date.getHours()).padStart(2, "0");
  const minute = String(date.getMinutes()).padStart(2, "0");
  return `令和${reiwaYear}年${month}月${day}日 ${hour}時${minute}分`;
}
