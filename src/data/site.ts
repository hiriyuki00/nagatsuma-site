// サイト全体で使う文言・会社情報を1か所にまとめる。
// 出典：会社から受け取った「HP掲載内容」Excel（2026-11-26）。明らかな誤記のみ直している（設計書 v4 1章）。
// 未確定の値は null にし、画面では「確認中」と表示する。

export const company = {
  name: '株式会社ナガツマ観光バス',
  nameShort: 'ナガツマ観光バス',
  nameEn: 'Nagatsuma kanko Bus', // 「Nagatsuma Kanko Bus」に直すか確認中（設計書 v4 10章 No.10）
  logoEn: 'NAGATSUMA KANKO BUS',
  // トップの写真（public/ 以下のパス。例 '/images/hero.jpg'）。null の間は写真の代わりの背景を出す
  heroImage: null as string | null,
  representative: '長妻 重典',
  founded: null as string | null,
  capital: null as string | null,
  // 一般貸切旅客自動車運送事業
  busLicense: { number: null as string | null, area: '茨城県、千葉県' },
  travel: {
    number: '茨城県知事登録 旅行業第2-455号',
    type: '第2種',
    term: '令和6年6月13日から令和11年6月12日まで',
    manager: '高橋 裕一',
  },
  tel: '0297-38-1223', // 本社・千葉営業所で共通
  email: 'info@nagatsuma-kb.co.jp',
  hours: '平日9:00～18:00',
  // Excel「TOP」
  catch: ['貸切バスから', '旅行手配まで、', 'まとめておまかせ。'],
  lead: [
    '観光旅行、企業研修、学校行事、スポーツ遠征、各種送迎など、幅広い団体移動に対応しています。',
    '貸切バスの運行に加え、旅行業の機能を活かし、行程づくりから宿泊・食事・観光施設の手配まで一括してサポート。',
    '安全で快適な移動と、幹事様の負担を軽減するサービスをお届けします。',
  ],
};

export const notYet = '確認中';

// 停留所（トップのセクション）。並び順がそのままルートの順になる。
export const stops = [
  { id: 'about', label: 'ABOUT', title: '私たちを知る', nav: '私たちを知る' },
  { id: 'service', label: 'SERVICE', title: '事業内容', nav: '事業内容' },
  { id: 'scene', label: 'SCENE', title: '利用シーン', nav: '利用シーン' },
  { id: 'fleet', label: 'FLEET', title: '保有車両', nav: '保有車両' },
  { id: 'safety', label: 'SAFETY', title: '安全を知る', nav: '安全を知る' },
  { id: 'company', label: 'COMPANY', title: '会社概要', nav: '会社概要' },
  { id: 'access', label: 'ACCESS', title: 'アクセス', nav: 'アクセス' },
  { id: 'contact', label: 'CONTACT', title: 'お問い合わせ・お見積り', nav: 'お問い合わせ' },
] as const;

// 私たちを知る：理念（プロジェクトの理念）と、Excel「TOP」の内容から組み立てた選ばれる理由
export const about = {
  message: ['移動を、', '旅の計画からデザインする。'],
  body: '私たちは、旅行計画とともに観光バスを運営し、人々の移動をデザインすることを大切にしています。行き先と人数だけでなく、行程や時間の流れまで一緒に考え、移動そのものを旅の一部に変えていきます。',
  reasons: [
    { no: '01', title: '貸切バスから旅行手配まで、まとめて', text: '旅行業の機能を活かし、行程づくりから宿泊・食事・観光施設の手配まで一括してサポートします。' },
    { no: '02', title: '幹事様の負担を軽く', text: '窓口はひとつ。行程が決まっていなくても、ご希望に合わせてご提案します。' },
    { no: '03', title: '安全で快適な移動', text: '大型・中型・小型の車両で、人数と目的に合わせた安全で快適な移動をお届けします。' },
  ],
};

// 利用シーン：写真を使わず行程カードで見せる。実例が届くまでは「ご利用イメージ」として表示する
export const scenes = {
  lead: '行き先と立ち寄り先、時間の配分まで。ご利用のイメージです。',
  note: '掲載している行程は一例です。',
  items: [
    { title: '社員旅行', days: '1泊2日', bus: '大型バス', people: '45名', route: ['本社', '観光地', '旅館', '本社'], text: '宿泊と食事、観光施設の手配までまとめて。' },
    { title: '修学旅行・校外学習', days: '日帰り', bus: '大型バス2台', people: '80名', route: ['学校', '見学先', '昼食会場', '学校'], text: '見学と昼食の時間割に合わせた運行。' },
    { title: '結婚式の送迎', days: '日帰り', bus: '中型バス', people: '25名', route: ['集合場所', '式場', '披露宴会場', '集合場所'], text: '集合場所と会場に合わせた運行。' },
    { title: 'ゴルフ場の定期送迎', days: '毎日', bus: 'マイクロバス', people: '20名', route: ['駅', 'ゴルフ場', '駅'], text: '利用人数と時間帯に合わせた送迎プラン。' },
  ],
};

// 安全を知る（要約）：詳しくは /safety/。取り組みの具体的な内容は確認中（設計書 v4 10章）
export const safetySummary = {
  lead: '毎日の運行を、決められた手順で安全に。輸送の安全にかかわる情報は「安全への取り組み・公表事項」で公表しています。',
  items: [
    { title: '出庫前の点呼', text: '運転者の健康状態と酒気帯びの有無を、出庫のたびに確認します。' },
    { title: '車両の点検整備', text: '日常点検と定期点検を行い、整った車両でお迎えします。' },
    { title: '安全情報の公表', text: '輸送の安全に関する方針や目標、事故の統計などを毎年公表します。' },
  ],
};

// Excel「01事業内容」
export const services = {
  intro: '貸切バスによる団体旅行や冠婚葬祭の送迎、学校・企業の定期送迎など、さまざまな移動を安心・快適にサポートします。',
  items: [
    {
      en: 'GROUP TOUR',
      title: '団体旅行',
      text: '社員旅行や親睦旅行、町内会、サークルのお出かけなど、団体旅行をお手伝いします。人数や目的に合わせた貸切バスで、思い出に残る旅をサポートします。',
    },
    {
      en: 'CEREMONY',
      title: '冠婚葬祭',
      text: '結婚式・披露宴から葬儀・法要までご親族やご参列の皆様の送迎を承ります。人数や集合場所、会場に合わせた運行で、大切な一日の移動をお手伝いします。',
    },
    {
      en: 'SCHOOL',
      title: '学校',
      text: '修学旅行・遠足・校外学習から部活動の大会・合宿まで、学校行事の移動をサポートします。安全で快適なバスの旅を通じて、子供たちの学びと思い出づくりをお手伝いします。',
    },
    {
      en: 'SHUTTLE',
      title: '送迎',
      text: 'ゴルフ場やショッピングモール、企業・施設などの定期送迎に対応します。ご利用人数や運行ルート、時間帯に合わせた送迎プランで、毎日の移動を安全で快適にサポートします。',
    },
  ],
  priceNote: '料金は、国に届け出た運賃に基づきお見積りします。',
};

// Excel「02保有車両」
export const fleet = [
  { id: 'large', name: '大型バス', count: 3, seats: 53, regular: 45, aux: 8, equipment: ['モニター', '冷蔵庫', '貫通トランク2本'] },
  { id: 'medium', name: '中型バス', count: 1, seats: 27, regular: 27, aux: 0, equipment: ['モニター', '冷蔵庫', 'トランク（小）'] },
  { id: 'small', name: '小型（マイクロバス）', count: 4, seats: 27, regular: 20, aux: 7, equipment: ['冷蔵庫'] },
];

// Excel「04アクセス」
export const offices = [
  {
    id: 'honsha',
    name: '本社',
    zip: '〒306-0624',
    address: '茨城県坂東市矢作105-7',
    access: [
      {
        mode: 'car',
        label: 'お車でお越しの場合',
        lines: [
          '常磐自動車道「谷和原IC」から約20分',
          '圏央道「坂東IC」から約25分',
          'カーナビご利用の際は「茨城県坂東市矢作105-7」とご入力ください。',
        ],
      },
    ],
  },
  {
    id: 'chiba',
    name: '千葉営業所',
    zip: '〒277-0854',
    address: '千葉県柏市豊町2-5-25 イオンモール柏内',
    access: [
      {
        mode: 'train',
        label: '電車でお越しの場合',
        lines: [
          'JR常磐線「南柏駅」西口より徒歩約15分',
          '「柏駅」西口からは、イオンモール柏行きのお買い物バスも運行しています。',
          '乗車条件・時刻表はイオンモール柏公式ホームページをご確認ください。',
        ],
      },
      {
        mode: 'car',
        label: 'お車でお越しの場合',
        lines: [
          '国道6号線沿いにございます。東京方面からは柏・我孫子方面へ進んだ右手、我孫子方面からは東京方面へ進んだ左手がイオンモール柏です。',
          '駐車場はイオンモール柏の駐車場をご利用ください。入庫後2時間は無料です。',
        ],
      },
    ],
  },
];

// Excel「05お問い合わせ お見積り」
export const contact = {
  intro: [
    '貸切バスのご相談・お見積りはお電話またはメールでお気軽にお問い合わせください。',
    '以下の内容をお知らせいただくと、スムーズにご案内できます。',
  ],
  items: ['ご利用目的', 'ご利用日', 'ご利用人数', '出発地・目的地', 'おおよその行程・時間', '団体名・お名前'],
  note: ['行程がお決まりでない場合も、ご希望に合わせてご提案いたします。', 'まずはお気軽にご相談ください。'],
};

// Excel「03会社概要」。値が null の行は「確認中」と表示する
export const profile: [string, string | null][] = [
  ['商号', company.name],
  ['英文表記', company.nameEn],
  ['代表者', company.representative],
  ['所在地', offices.map((o) => `${o.name}\n${o.zip} ${o.address}`).join('\n')],
  ['設立', company.founded],
  ['資本金', company.capital],
  ['一般貸切旅客自動車運送事業', `許可番号：${company.busLicense.number ?? notYet}\n営業区域：${company.busLicense.area}`],
  [
    '旅行業登録',
    `登録番号：${company.travel.number}\n登録種別：${company.travel.type}\n有効期間：${company.travel.term}\n旅行業務取扱管理者：${company.travel.manager}`,
  ],
];

// イラスト（Loose Drawing の絵を、サイトの色に塗り替えて使う）
// ファイルは `npm run illust`（tools/fetch-illust.mjs）で public/illust/ に保存する。
// ファイルが無い間は「置き場所」の枠を表示する（Illust.astro がビルド時に確かめる）。
export type IllustSlot = { src: string; alt: string; need: string };
export const illust = {
  statement: { src: '/illust/statement.png', alt: '旗を持ったガイドと団体旅行の人たちのイラスト', need: 'ガイドと団体旅行の人たち' },
  about: { src: '/illust/about.png', alt: '地図の上で行き先を考える人のイラスト', need: '地図と行き先' },
  services: [
    { src: '/illust/service-1.png', alt: 'バスの車窓から景色を眺める旅行客のイラスト', need: '車窓と旅行客' },
    { src: '/illust/service-2.png', alt: '新郎新婦のイラスト', need: '結婚式' },
    { src: '/illust/service-3.png', alt: '修学旅行で名所を指さす学生のイラスト', need: '修学旅行' },
    { src: '/illust/service-4.png', alt: 'バスを運転する運転手のイラスト', need: '運転手' },
  ],
} satisfies Record<string, IllustSlot | IllustSlot[]>;
