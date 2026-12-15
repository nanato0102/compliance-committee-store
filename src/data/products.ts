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
  "職場での差し入れ・お詫び対応",
  "会議室・出社時の備品管理",
  "在宅勤務・社外作業時の情報保護",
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
      "忘年会シーズンに伴う「公明正大 ランダム席替えくじ」増産および出荷目安のお知らせ",
    documentNo: "販総第2026-114号",
    body: "12月に入り各部署の幹事担当者より多数の申請が寄せられたため、「公明正大 ランダム席替えくじ（CMP-2026-002）」の在庫が僅少となっております。現在、追加印刷の稟議を回覧中です。歓送迎会・忘年会でのご使用を予定されている場合は、お早めの申請をお願いいたします。",
    relatedProductId: "random-seat-lottery",
  },
  {
    id: "notice-2026-1208",
    date: "令和8年12月08日",
    tag: "通達",
    title: "在宅勤務・社外作業時のWebカメラ誤起動防止に関する注意喚起",
    documentNo: "情安通達第2026-42号",
    body: "オンライン会議システム接続時の意図せぬカメラ起動および私生活空間の映り込み事案が報告されております。ノートPC標準カメラ部へ物理遮断カバー（CMP-2026-007）を装着し、未使用時は「遮断済」表示を維持する運用を推奨いたします。",
    relatedProductId: "webcam-shutter-cover",
  },
  {
    id: "notice-2026-1201",
    date: "令和8年12月01日",
    tag: "事務連絡",
    title:
      "定期棚卸し監査に伴う一部資材の「監査中（先行申請可）」表記について",
    documentNo: "監査連第2026-19号",
    body: "現在、四半期ごとの倉庫棚卸しおよび耐荷重・耐久検査を実施しているため、一部資材の在庫区分を「監査中（先行申請可）」としております。期間中もカートからの購買申請および決裁手続きは通常どおり受け付けております。",
    relatedProductId: "no-confidential-eco-bag",
  },
  {
    id: "notice-2026-1118",
    date: "令和8年11月18日",
    tag: "改定",
    title:
      "「公式お詫びのし紙」収録表書きの3種アソート化（ご査収ください追加）のご案内",
    documentNo: "規格改第2026-07号",
    body: "従来の『大変申し訳ございません』『確認漏れのお詫び』に加え、軽微な差し入れや定例挨拶にも転用しやすい『ご査収ください』を新たに収録いたしました。市販の菓子箱へ巻くだけで速やかに体裁を整えられます。",
    relatedProductId: "official-apology-noshi",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "drinking-status-stickers",
    code: "CMP-2026-001",
    name: "飲み会用「飲みます・飲めません」シール（100枚綴り）",
    shortName: "「飲みます・飲めません」シール",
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
    id: "random-seat-lottery",
    code: "CMP-2026-002",
    name: "公明正大「ランダム席替えくじ」（30名用）",
    shortName: "公明正大「ランダム席替えくじ」",
    price: 880,
    unit: "1組（座席札30枚・抽選封筒付）",
    deliveryLeadTime: "増産稟議中（約5営業日）",
    budgetCategory: "交際費・福利厚生費",
    category: "飲み会・会食対策",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "残りわずか（増産稟議中）",
    stockType: "low",
    badge: "幹事必携指定",
    image: "/images/products/cmp-002.svg",
    summary:
      "忘年会や歓送迎会での「上司の隣に誰が座るか」「同じメンバーで固まる」問題を、委員会公認の厳正抽選によって誰も傷つけず解決する座席抽選セット。",
    purpose:
      "会食・懇親会の席次決定および中盤の席替えにおいて、幹事の恣意的な配席や特定の若手職員への負担集中を排除し、公正かつ円滑な交流機会を確保することを目的とします。",
    expectedEffects: [
      "「委員会規定のランダム抽選です」と案内するだけで、役職・年次を問わず納得感のある席替えを実施できます。",
      "テーブル番号（A〜E卓）と席番号（1〜6番）の印刷済み札に加え、自由に書き込める予備白紙札も同梱しています。",
      "抽選用封筒から引くだけの単純設計のため、店舗の照明や通信環境を問わず即座に進行できます。",
    ],
    cautions: [
      "特定の座席札を事前に抜き取る・折り目を付ける等の不正操作は、公平配席規程に抵触します。",
      "引き直し要求は原則1回までとし、会場の進行を妨げない範囲で運用してください。",
      "紙製品のため、テーブル上の飲料こぼれによる濡れにご注意ください。",
    ],
    specs: [
      { label: "内容量", value: "番号印刷済み抽選札30枚（A〜E卓×6席）＋予備無地札6枚" },
      { label: "付属品", value: "濃紺抽選用封筒（角5サイズ）1枚・進行要領カード1枚" },
      { label: "材質", value: "厚口上質紙 180kg（透け防止加工・繰り返し使用可）" },
      { label: "指定区分", value: "会食公平運用資材・第1類" },
    ],
    complianceClause: "社内会食規範 第19条（配席の公正）準拠",
  },
  {
    id: "souvenir-sharing-stickers",
    code: "CMP-2026-003",
    name: "「お一人様1個厳守」お土産・差し入れ管理シール（50枚組）",
    shortName: "お土産・差し入れ管理シール",
    price: 780,
    unit: "1冊（50枚入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "消耗品費・事務用品費",
    category: "ハラスメント防止",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    badge: "共有スペース推奨",
    image: "/images/products/cmp-003.svg",
    summary:
      "職場の菓子折りや旅行土産にペタッと貼るだけで、「提供者」「ご自由にどうぞ／お一人様1個厳守」「賞味期限」「対象部署」をひと目で明示できる共有管理シール。",
    purpose:
      "給湯室や共有棚に置かれた差し入れ・出張土産をめぐる「食べてよいか分からない」「一部職員による大量持ち帰り」「賞味期限切れの長期放置」といった職場の細かな摩擦を未然に防ぎます。",
    expectedEffects: [
      "毎回付箋に手書きしていた案内メモの作成手間を省き、箱の上へ貼るだけで必要事項を網羅できます。",
      "「ご自由にどうぞ」「お一人様1個厳守」のチェック欄により、配布数の偏りを角を立てずに抑制します。",
      "賞味期限欄の下に「期限超過時は事務局にて適正処分」と印字されており、放置食品の整理を円滑にします。",
    ],
    cautions: [
      "特定のアレルゲン（卵・乳・小麦・落花生・甲殻類等）を含む食品の場合は、備考欄へ明記してください。",
      "冷蔵・冷凍庫内の共有品へ貼付する場合は、結露を拭き取ってから圧着してください。",
      "個人所有の弁当・飲料への誤貼付にご注意ください。",
    ],
    specs: [
      { label: "入数", value: "50枚入（1シート5枚 × 10シート）" },
      { label: "寸法", value: "幅85mm × 高さ55mm（油性ペン・ボールペン筆記対応）" },
      { label: "記載項目", value: "提供者／対象範囲／取得上限チェック／賞味期限／備考" },
      { label: "指定区分", value: "職場共有秩序資材・第2類" },
    ],
    complianceClause: "執務環境衛生管理指針 第8条準拠",
  },
  {
    id: "transparent-collection-envelope",
    code: "CMP-2026-004",
    name: "「明朗会計」集金ミニポチ袋（20枚入）",
    shortName: "「明朗会計」集金ミニポチ袋",
    price: 550,
    unit: "1袋（20枚入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "交際費・消耗品費",
    category: "ハラスメント防止",
    rating: 4,
    recommendationGrade: "標準推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    image: "/images/products/cmp-004.svg",
    summary:
      "飲み会会費の事前徴収、ランチの立替精算、慶弔・送別品カンパの回収に使えるミニ封筒。表面に「氏名・金額・現金／送金済チェック・受領確認欄」を印刷。",
    purpose:
      "職場内での会費徴収や立替精算において、裸のまま硬貨や紙幣を机上に置く気まずさ、および「誰から受領したか不明になる」「お釣り・端数の認識が食い違う」といった金銭授受トラブルを防止します。",
    expectedEffects: [
      "氏名と金額を明記したうえで渡せるため、幹事側の回収チェックおよびお釣り確認の手間を大幅に減らせます。",
      "「現金封入済」「キャッシュレス送金済」のチェック欄を備えており、現金派・送金派が混在する職場でも一元管理できます。",
      "お祝い・送別品のカンパ集めなど、かしこまりすぎず丁寧に渡したい場面にもそのまま活用できます。",
    ],
    cautions: [
      "本封筒は職場内の少額集金・立替精算向けです。税法上の正式な領収書としては使用できません。",
      "現金を封入した状態での机上放置および無施錠保管は避けてください。",
      "硬貨を大量に封入すると底部が破れるおそれがありますので、お札と併用してください。",
    ],
    specs: [
      { label: "入数", value: "20枚入（同一デザイン）" },
      { label: "寸法", value: "幅65mm × 高さ115mm（三つ折り紙幣対応・標準ポチ袋判）" },
      { label: "材質", value: "奉書紙風上質紙 105kg（濃紺単色印刷）" },
      { label: "指定区分", value: "金銭授受透明化資材・第2類" },
    ],
    complianceClause: "社内懇親会費適正管理要領 第3条準拠",
  },
  {
    id: "official-apology-noshi",
    code: "CMP-2026-005",
    name: "どんなお菓子も謝罪になる「公式お詫びのし紙」（10枚入）",
    shortName: "「公式お詫びのし紙」（10枚入）",
    price: 680,
    unit: "1組（3種計10枚入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "消耗品費・交際費",
    category: "会議・業務効率化",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    badge: "事務局おすすめ",
    image: "/images/products/cmp-005.svg",
    summary:
      "コンビニや売店で買った市販のお菓子に1枚巻くだけで、重厚な謝罪菓子折りの体裁へ整えられるのし紙セット。『大変申し訳ございません』『確認漏れのお詫び』『ご査収ください』の3種入り。",
    purpose:
      "軽微な確認漏れ・スケジュール調整の依頼・ちょっとしたミスのお詫び等において、仰々しい高級菓子折りを用意するほどではないものの誠意を形にしたい場面で、速やかに適切な礼節を演出します。",
    expectedEffects: [
      "身近な市販菓子へ巻くだけで、場の空気を和らげつつ反省と感謝の意思を明確に伝えられます。",
      "『大変申し訳ございません（4枚）』『確認漏れのお詫び（3枚）』『ご査収ください（3枚）』の3種構成で、深刻度に応じた使い分けが可能です。",
      "裏面に折り位置ガイド線が印刷されているため、箱サイズに合わせて迷わず綺麗に巻けます。",
    ],
    cautions: [
      "取引先への重大な契約違反・障害報告など本格的な謝罪訪問においては、本資材ではなく正規の贈答用掛け紙をご使用ください。",
      "お菓子本体は付属しません。最寄りの売店・コンビニエンスストア等で別途ご調達ください。",
      "水引は印刷仕様です。結び切り・蝶結びの厳密な慶弔用途には転用しないでください。",
    ],
    specs: [
      { label: "内容量", value: "計10枚入（大変申し訳ございません4枚／確認漏れのお詫び3枚／ご査収ください3枚）" },
      { label: "寸法", value: "A4横判（幅297mm × 高さ210mm・小型箱用カットガイド付）" },
      { label: "材質", value: "奉書紙風マット紙 70kg（筆ペン・サインペン筆記可）" },
      { label: "指定区分", value: "対人関係修復補助資材・第3類" },
    ],
    complianceClause: "業務連絡礼節基準 第6条準拠",
  },
  {
    id: "return-cable-tags",
    code: "CMP-2026-006",
    name: "「貸出可・当日返却」ケーブル識別タグ（10本組）",
    shortName: "「貸出可・当日返却」ケーブル識別タグ",
    price: 980,
    unit: "1組（10本入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "情報システム備品費",
    category: "会議・業務効率化",
    rating: 4,
    recommendationGrade: "標準推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    image: "/images/products/cmp-006.svg",
    summary:
      "USB-Cケーブルや充電アダプタに巻くだけの面ファスナー結束バンド。普段の整理バンドとして使いつつ、氏名・返却先欄と『貸出可（当日返却厳守）』印字で行方不明を防止。",
    purpose:
      "会議室・フリーアドレス・出張先で頻発する「誰の充電ケーブルか分からない」「ちょっと貸した変換アダプタが戻ってこない」といった備品・私物の混同および紛失を防止します。",
    expectedEffects: [
      "日常のケーブル結束バンドとして繰り返し使え、ノートPCや充電器まわりの持ち運びをすっきり整理できます。",
      "油性ペンで記入できる所有者・部署欄の横に「貸出可・当日返却厳守」と明記されており、口頭で催促しなくても返却意識が働きます。",
      "10本組のため、個人のガジェット一式から会議室の共有HDMI・電源コード管理まで幅広く対応します。",
    ],
    cautions: [
      "氏名記入欄には油性細字マーカーをご使用ください（水性ペンは擦れで消える場合があります）。",
      "高出力ACアダプタの発熱部へ直接強く巻き付けないでください。",
      "衣類のニット生地などに面ファスナーのフック面が引っ掛からないようご注意ください。",
    ],
    specs: [
      { label: "入数", value: "10本組（濃紺ベルト × 白タグ印字）" },
      { label: "寸法", value: "全長150mm × 幅16mm（太めの電源コードにも対応）" },
      { label: "材質", value: "ナイロン面ファスナー・耐摩耗タグラベル" },
      { label: "指定区分", value: "備品所有権保全資材・第2類" },
    ],
    complianceClause: "貸与情報機器管理規程 第12条準拠",
  },
  {
    id: "webcam-shutter-cover",
    code: "CMP-2026-007",
    name: "「遮断済」スライド式Webカメラカバー（3個組）",
    shortName: "「遮断済」Webカメラカバー",
    price: 880,
    unit: "1組（3個入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "情報システム備品費",
    category: "内部通報・証拠保全",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "残りわずか（増産稟議中）",
    stockType: "low",
    badge: "テレワーク推奨",
    image: "/images/products/cmp-007.svg",
    summary:
      "ノートPCのカメラ部に貼る極薄0.7mmのスライドカバー。指先ひとつで閉じると赤字で小さく『遮断済』と表示され、Web会議の誤オンや私生活の映り込みを物理的に防止。",
    purpose:
      "在宅勤務やハイブリッドワークにおいて多発する、オンライン会議入室時のカメラ誤起動・切り忘れに伴う私生活空間の映り込みおよび意図せぬ映像流出リスクを物理的に遮断します。",
    expectedEffects: [
      "閉じた状態ではシャッター面に『遮断済』の文字が現れるため、会議参加前の安心感をひと目で確認できます。",
      "厚さ0.7mmの極薄設計により、装着したままノートPCのディスプレイを閉じても画面を圧迫しにくい構造です。",
      "3個組のため、業務用PC・個人PC・タブレット端末へまとめて配備できます。",
    ],
    cautions: [
      "貼付前にカメラ周囲の皮脂や埃を乾いた布で拭き取り、レンズ中央と開口部を合わせて貼り付けてください。",
      "狭額縁・極薄ベゼルの一部ノートPCでは、画面とキーボードの隙間が0.7mm未満の場合があるため事前にご確認ください。",
      "本資材は映像の物理遮断専用であり、マイク音声のミュート機能はありません。",
    ],
    specs: [
      { label: "入数", value: "3個組（マットブラック本体・赤字『遮断済』印字）" },
      { label: "寸法", value: "幅18mm × 高さ9mm × 厚さ0.7mm（開口径5mm）" },
      { label: "材質", value: "ABS樹脂・再剥離アクリル粘着シート" },
      { label: "指定区分", value: "視覚情報漏洩防止資材・第1類" },
    ],
    complianceClause: "テレワーク情報セキュリティ指針 第9条準拠",
  },
  {
    id: "no-confidential-eco-bag",
    code: "CMP-2026-008",
    name: "「社外秘は入っていません」折りたたみエコバッグ",
    shortName: "「社外秘は入っていません」エコバッグ",
    price: 1480,
    unit: "1個（本体収納ポケット一体型）",
    deliveryLeadTime: "棚卸し監査終了後 順次発送",
    budgetCategory: "福利厚生費・消耗品費",
    category: "内部通報・証拠保全",
    rating: 4,
    recommendationGrade: "標準推奨",
    stockStatus: "監査中（先行申請可）",
    stockType: "auditing",
    image: "/images/products/cmp-008.svg",
    summary:
      "普段のコンビニ・通勤サブバッグとして毎日使えるシンプルな濃紺エコバッグ。表面に小さく「※本袋内に機密書類・貸与PCは格納されておりません」と控えめに印字。",
    purpose:
      "昼休みの買い物や退勤後の立ち寄り時に使用するサブバッグとして実用性を確保しつつ、機密書類や貸与端末を無防備な布袋で持ち歩かないという情報管理意識を日常的に周知します。",
    expectedEffects: [
      "A4資料や弁当箱・2Lペットボトルが余裕で収まる実用サイズ（耐荷重10kg）で、毎日気兼ねなく使えます。",
      "内ポケットへ折り畳んで手のひらサイズに収納できるため、通勤鞄に常備しても場所を取りません。",
      "遠目には端正な濃紺無地バッグに見え、近づいた人だけが控えめな注意書きに気づく抑制の効いたデザインです。",
    ],
    cautions: [
      "注意書きのとおり、社外秘書類・個人情報媒体・貸与PCの運搬には施錠可能な正規ビジネスバッグをご使用ください。",
      "耐荷重（約10kg）を超える重量物や鋭利な物品の収納は破損の原因となります。",
      "洗濯は中性洗剤での手洗いを推奨します（乾燥機・アイロン不可）。",
    ],
    specs: [
      { label: "展開寸法", value: "幅380mm × 高さ420mm × マチ120mm（収納時：120×130mm）" },
      { label: "耐荷重", value: "約10kg（底マチ補強縫製）" },
      { label: "材質", value: "撥水リップストップポリエステル（濃紺・白単色印字）" },
      { label: "指定区分", value: "情報管理啓発携帯資材・第2類" },
    ],
    complianceClause: "機密情報社外持出規程 第15条準拠",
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
