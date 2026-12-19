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
  "初対面・他部署との交流会",
  "職場での差し入れ・お詫び・お礼",
  "社内イベント・勉強会の集合撮影",
  "日常執務時の誤解防止・備品常備",
] as const;

export const BUDGET_ACCOUNTS = [
  "福利厚生費",
  "会議費（経理確認要）",
  "消耗品費・事務用品費",
  "個人負担（経費精算なし）",
] as const;

export const OFFICIAL_NOTICES: OfficialNotice[] = [
  {
    id: "notice-2026-1219",
    date: "令和8年12月19日",
    tag: "重要",
    title:
      "忘年会シーズンに伴う「公明正大 ランダム席替えくじ」増産および出荷目安のお知らせ",
    documentNo: "販総第2026-118号",
    body: "12月に入り各部署の幹事担当者より多数の申請が寄せられたため、「公明正大 ランダム席替えくじ（CMP-2026-002）」の在庫が僅少となっております。現在、追加印刷の稟議を回覧中です。忘年会・新年会でのご使用を予定されている場合は、お早めの申請をお願いいたします。",
    relatedProductId: "random-seat-lottery",
  },
  {
    id: "notice-2026-1212",
    date: "令和8年12月12日",
    tag: "通達",
    title:
      "社内イベント・懇親会での集合写真SNS掲載に伴う肖像権配慮の徹底について",
    documentNo: "情安通達第2026-45号",
    body: "公式SNSや採用広報への集合写真掲載に際し、顔出しを希望しない職員への事前確認漏れが報告されております。撮影時に顔前へかざすだけで加工不要となる「リアル・モザイク処理済」顔隠しカード（CMP-2026-007）の幹事常備を推奨いたします。",
    relatedProductId: "real-mosaic-face-card",
  },
  {
    id: "notice-2026-1204",
    date: "令和8年12月04日",
    tag: "事務連絡",
    title:
      "定期棚卸し監査に伴う「公式恩返し引換券」の先行申請受付について",
    documentNo: "監査連第2026-22号",
    body: "現在、四半期ごとの印刷物棚卸しおよびミシン目切離し強度確認を実施しているため、「次回コーヒー1杯進呈 公式恩返し引換券（CMP-2026-008）」を「監査中（先行申請可）」としております。期間中もカートからの購買申請および決裁手続きは通常どおり可能です。",
    relatedProductId: "coffee-repayment-voucher",
  },
  {
    id: "notice-2026-1120",
    date: "令和8年11月20日",
    tag: "改定",
    title:
      "「公式掛け紙・本音アソート」収録表書きの4種構成（有給罪悪感・お一人様1個追加）のご案内",
    documentNo: "規格改第2026-09号",
    body: "市販菓子へ1枚巻くだけで体裁を整えられる「公式掛け紙・本音アソート（CMP-2026-006）」につきまして、お詫び用途に加え『有給をいただいた罪悪感』『お一人様1個厳守』を新規収録し、4種×各3枚（計12枚）の使い切り構成へ改定いたしました。",
    relatedProductId: "honne-apology-noshi",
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
    id: "fukihara-misunderstanding-stickers",
    code: "CMP-2026-003",
    name: "「不機嫌ハラスメント誤認防止」PC背面ステッカー（3種組）",
    shortName: "不機嫌ハラスメント誤認防止ステッカー",
    price: 680,
    unit: "1組（3種各1枚・計3枚入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "消耗品費・福利厚生費",
    category: "ハラスメント防止",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    badge: "執務室推奨",
    image: "/images/products/cmp-003.svg",
    summary:
      "真顔でPCを見ているだけなのに「怒っている？」と誤解されがちな職員を守る注意喚起ステッカー。『集中して目が死んでいるだけです』『ため息は酸素摂取です』など3種組。",
    purpose:
      "業務への高度な集中や疲労に伴う無表情・深呼吸・短文返信が、周囲から不機嫌ハラスメント（フキハラ）と誤認されるすれ違いを防ぎ、職場の心理的安全性を穏やかに保つための表示資材です。",
    expectedEffects: [
      "ノートPC背面やモニター枠へ貼付することで、対面着席時の「今話しかけて大丈夫だろうか」という不要な緊張を和らげます。",
      "『※怒っていません。集中して目が死んでいるだけです』『※ため息は不満ではなく酸素摂取です』『※返信が短いのはタイピングが遅いだけです』の3種から状況に合う1枚を選べます。",
      "再剥離マット粘着のため、会社貸与PCにも糊残りを抑えて貼付できます。",
    ],
    cautions: [
      "本ステッカー貼付中であっても、実際に不機嫌な態度や強い口調を取ることは免責されません。",
      "貸与PCへの貼付可否は、各社の情報システム部門規程をご確認のうえご使用ください。",
      "極端な凹凸面や布地には貼り付きにくい場合があります。",
    ],
    specs: [
      { label: "入数", value: "3種 × 各1枚（計3枚入）" },
      { label: "寸法", value: "幅105mm × 高さ35mm（13〜16型ノートPC天板対応）" },
      { label: "材質", value: "耐候マット塩ビ・再剥離粘着シート" },
      { label: "指定区分", value: "職場誤認解消啓発資材・第2類" },
    ],
    complianceClause: "心理的安全性確保ガイドライン 第6条準拠",
  },
  {
    id: "safe-smalltalk-cards",
    code: "CMP-2026-004",
    name: "法務部審査済「絶対に炎上しない」無害な雑談テーマカード（50枚組）",
    shortName: "「絶対に炎上しない」無害な雑談カード",
    price: 1100,
    unit: "1箱（テーマカード50枚入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "交際費・福利厚生費",
    category: "ハラスメント防止",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    badge: "新歓・懇親会推奨",
    image: "/images/products/cmp-004.svg",
    summary:
      "政治・宗教・恋愛・年収・年齢などコンプライアンス上の地雷話題を完全排除し、法務部が全50問を審査済みの安全な雑談テーマだけを収録したカードセット。",
    purpose:
      "新入社員歓迎会、他部署交流ランチ、初対面の懇親会等において、不適切なプライベート詮索や思想信条への踏み込みを避けつつ、気まずい沈黙を解消するための公認会話補助資材です。",
    expectedEffects: [
      "『一番好きなコンビニのパン』『買ってよかった3,000円以下のもの』『地元にしかない謎ルール』など、世代・役職を問わず安全に盛り上がる50題を収録しています。",
      "カードを引く形式のため、口下手な参加者や若手職員にも自然に発言の順番が回ります。",
      "各カード下部に「※派閥争い・マウント発言禁止」等の小さな注意書きを添え、場の空気を和らげます。",
    ],
    cautions: [
      "「きのこの山・たけのこの里」等の定番論争カードが出た際は、平和的共存の範囲内で議論を終了してください。",
      "回答を強要する運用は避け、パス権（無条件スキップ）を必ず認めてください。",
      "防水加工ではありませんので、飲食テーブル上の水滴にご注意ください。",
    ],
    specs: [
      { label: "内容量", value: "審査済み雑談テーマカード50枚 ＋ 運用要領カード1枚（専用紙箱入）" },
      { label: "寸法", value: "幅58mm × 高さ89mm（ブリッジトランプ標準判）" },
      { label: "除外領域", value: "政治・宗教・恋愛・婚姻・年収・年齢・容姿・出身校比較（完全除外）" },
      { label: "指定区分", value: "ハラスメント予防交流資材・第1類" },
    ],
    complianceClause: "適正懇親コミュニケーション基準 第3条準拠",
  },
  {
    id: "final-karaage-roulette-coaster",
    code: "CMP-2026-005",
    name: "「最後の唐揚げ・お会計の端数」厳正裁定ルーレットコースター（20枚組）",
    shortName: "「最後の唐揚げ・端数」裁定コースター",
    price: 780,
    unit: "1袋（丸型紙コースター20枚入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "交際費・会議費",
    category: "会議・業務効率化",
    rating: 4,
    recommendationGrade: "標準推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    image: "/images/products/cmp-005.svg",
    summary:
      "「大皿に残った最後の唐揚げ1個」「割り勘の端数320円」といった決まらない遠慮合戦を、中央に割り箸を載せて回すだけで0.5秒で厳正裁定できる丸型紙コースター。",
    purpose:
      "会食終盤の食品ロス（遠慮の塊）および会計時の端数処理・次回幹事選定に伴う無駄な譲り合い時間を短縮し、公平かつ明朗な即決を促す意思決定補助資材です。",
    expectedEffects: [
      "普段は通常の吸水紙コースターとしてグラスの下に敷いて使用でき、必要な瞬間だけテーブル中央へ出して裁定装置として機能します。",
      "6区画の裁定項目（『一番年上』『今月一番残業した人』『一番幸せそうな人』『一番年下』『一番近い席』『全員で分け合う』）により、誰に当たっても笑って収まります。",
      "20枚入のため、複数テーブルに分かれる大人数の飲み会でも各卓へ配布できます。",
    ],
    cautions: [
      "割り箸を回転させる際は、周囲のグラスや醤油差しへ接触しないよう安全半径を確保してください。",
      "「一番幸せそうな人」が指された場合、本人の自己申告に基づき平和的に決定してください。",
      "使い捨て吸水紙仕様のため、濡れた状態での長期間再利用には適しません。",
    ],
    specs: [
      { label: "入数", value: "20枚入（同一デザイン・片面単色印刷）" },
      { label: "寸法", value: "直径90mm × 厚さ1.0mm（標準丸型コースター規格）" },
      { label: "材質", value: "高吸水コースター原紙（パルプ100%）" },
      { label: "指定区分", value: "迅速意思決定補助資材・第3類" },
    ],
    complianceClause: "会食資源有効活用および迅速決済指針 第5条準拠",
  },
  {
    id: "honne-apology-noshi",
    code: "CMP-2026-006",
    name: "どんなお菓子も謝罪になる「公式掛け紙・本音アソート」（12枚入）",
    shortName: "「公式掛け紙・本音アソート」（12枚入）",
    price: 680,
    unit: "1組（4種各3枚・計12枚入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "消耗品費・交際費",
    category: "会議・業務効率化",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "在庫あり（即時配備可）",
    stockType: "available",
    badge: "事務局おすすめ",
    image: "/images/products/cmp-006.svg",
    summary:
      "コンビニや売店で買った市販のお菓子に1枚巻くだけで、重厚な謝罪品や職場差し入れへ整えられる掛け紙セット。『大変申し訳ございません（軽微）』『有給をいただいた罪悪感』『お一人様1個厳守』『ご査収ください（美味しいです）』の4種入り。",
    purpose:
      "軽微な確認漏れのお詫び、有給休暇明けの挨拶、旅行土産の共有配布など、わざわざ百貨店の菓子折りを用意するほどではないものの礼節とユーモアを添えたい場面で速やかに体裁を整えます。",
    expectedEffects: [
      "身近な市販菓子箱へ1枚巻くだけで、謝罪・感謝・配布ルール（1人1個）を同時に伝えられます。",
      "用途の異なる4種×各3枚（計12枚）の使い切りボリュームで、デスクの引き出しに1組常備しておくと年間を通じて重宝します。",
      "裏面に小型箱向けのカット・折り位置ガイド線が印刷されており、箱サイズに合わせて綺麗に巻けます。",
    ],
    cautions: [
      "取引先への重大な契約違反・障害報告など本格的な謝罪訪問においては、本資材ではなく正規の贈答用掛け紙をご使用ください。",
      "お菓子本体は付属しません。最寄りの売店・コンビニエンスストア等で別途ご調達ください。",
      "水引は印刷仕様のため、厳密な慶弔用途への転用はお控えください。",
    ],
    specs: [
      { label: "内容量", value: "4種 × 各3枚（計12枚入）" },
      { label: "収録表書き", value: "大変申し訳ございません（軽微）／有給をいただいた罪悪感／お一人様1個厳守／ご査収ください（美味しいです）" },
      { label: "寸法・材質", value: "A4横判（297×210mm）／ 奉書紙風マット紙70kg" },
      { label: "指定区分", value: "職場礼節円滑化資材・第3類" },
    ],
    complianceClause: "業務連絡礼節基準 第6条準拠",
  },
  {
    id: "real-mosaic-face-card",
    code: "CMP-2026-007",
    name: "集合写真用「リアル・モザイク処理済」顔隠しカード（2枚組）",
    shortName: "「リアル・モザイク処理済」顔隠しカード",
    price: 580,
    unit: "1組（折りたたみカード2枚入）",
    deliveryLeadTime: "決裁後 2〜3営業日",
    budgetCategory: "広報費・福利厚生費",
    category: "内部通報・証拠保全",
    rating: 5,
    recommendationGrade: "特級推奨",
    stockStatus: "残りわずか（増産稟議中）",
    stockType: "low",
    badge: "広報・イベント推奨",
    image: "/images/products/cmp-007.svg",
    summary:
      "表面全面に本物の粗いモザイク柄と『【肖像権保護済】』を印刷した二つ折りポケットカード。懇親会や勉強会の集合写真で顔の前にかざすだけで、無加工でモザイク写真が完成。",
    purpose:
      "社内イベント・技術勉強会・懇親会における集合写真のSNS公開に際し、顔出しを希望しない参加者が場の空気を止めずに意思表示でき、あわせて撮影・広報担当者の事後スタンプ加工工数を削減します。",
    expectedEffects: [
      "撮影時に顔の前へサッと構えるだけで、画像編集アプリを使わずにその場でモザイク処理済みの集合写真が完成します。",
      "折りたたむと名刺入れや胸ポケットに収まるコンパクト設計（展開時はA5相当で顔面をしっかりカバー）です。",
      "2枚組のため、自分用1枚と隣席の顔出しNG仲間への貸出用1枚として常備できます。",
    ],
    cautions: [
      "撮影角度やカメラとの距離によっては輪郭の一部が映り込む場合がありますので、撮影後に画面をご確認ください。",
      "本カードをかざしている間は前方が見えなくなるため、段差のある場所や歩行中の使用は避けてください。",
      "公的身分証の証明写真撮影には使用できません。",
    ],
    specs: [
      { label: "入数", value: "2枚組（同一デザイン・中央二つ折りスジ加工済）" },
      { label: "寸法", value: "展開時：幅148mm × 高さ210mm（A5判）／ 折畳時：148×105mm" },
      { label: "材質", value: "マットコート厚紙 220kg（フラッシュ反射軽減仕様）" },
      { label: "指定区分", value: "肖像権物理保護資材・第1類" },
    ],
    complianceClause: "広報撮影および肖像権配慮規程 第11条準拠",
  },
  {
    id: "coffee-repayment-voucher",
    code: "CMP-2026-008",
    name: "奢られ専用「次回コーヒー1杯進呈」公式恩返し引換券（20枚綴り）",
    shortName: "「次回コーヒー1杯進呈」公式恩返し引換券",
    price: 650,
    unit: "1冊（ミシン目付20枚綴り）",
    deliveryLeadTime: "棚卸し監査終了後 順次発送",
    budgetCategory: "交際費・個人負担",
    category: "内部通報・証拠保全",
    rating: 4,
    recommendationGrade: "標準推奨",
    stockStatus: "監査中（先行申請可）",
    stockType: "auditing",
    image: "/images/products/cmp-008.svg",
    summary:
      "上司や先輩にランチ・飲み会を奢ってもらった際、現金を返すのは失礼だが言葉だけでは恐縮してしまう場面で渡せる公文書風チケット。有効期限は『退職日まで』。",
    purpose:
      "職場内での飲食の奢り・奢られに伴う「借りっぱなしの心理的負債」を可視化・証拠保全し、後日コーヒー1杯等の穏当な返礼へ自然につなげるための礼節管理証票です。",
    expectedEffects: [
      "会計後のお礼とともにミシン目から1枚切り離して渡すだけで、相手を笑顔にしつつ次回コミュニケーションの契機を作れます。",
      "左側の控え欄に「進呈先・日付」を残せるため、誰に何をご馳走になったかを忘れずに管理できます。",
      "名刺入れに数枚忍ばせておけるコンパクトサイズ（チケット幅140mm・控え含む）です。",
    ],
    cautions: [
      "本券は有価証券および法定金券ではなく、実際のコーヒー購入代金は進呈者ご本人の負担となります。",
      "利害関係者（取引先・公務員等）への接待返礼としての使用は、各社の贈答規程をご確認のうえ判断してください。",
      "「有効期限：退職日まで」と印字されていますが、異動前のお早めの履行を推奨します。",
    ],
    specs: [
      { label: "内容量", value: "1冊20枚綴り（左端糊綴じ・切り取りミシン目入）" },
      { label: "寸法", value: "幅140mm × 高さ60mm（控え40mm＋引換券本体100mm）" },
      { label: "材質", value: "証票風上質紙 135kg（連番ダミー枠・印影枠印刷済）" },
      { label: "指定区分", value: "職場礼節証拠保全資材・第2類" },
    ],
    complianceClause: "社内贈答および返礼適正基準 第4条準拠",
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
