/**
 * ==========================================================================
 * Plant Safe Discus — サイト設定・コンテンツデータ定義
 * --------------------------------------------------------------------------
 * URL・価格・ディスカス品種データ・YouTube動画・記事枠を1箇所に集約しています。
 * 将来 Cloudflare D1 / Workers の API へ移行する際は、このファイル内の
 * 静的配列を fetch('/api/...') に差し替えるだけで各セクションへ反映できます。
 * ==========================================================================
 */

window.PSD_CONFIG = {
  // ブランド基本情報
  brand: {
    name: "Plant Safe Discus",
    subName: "プラントセーフ ディスカス",
    operator: "YouTube水族館",
    tagline: "熱帯魚の王様と、もっと気軽に出会おう。",
    contactEmail: "info@plantsafediscus.example"
  },

  // 外部リンク集（本番公開時にここを書き換えるだけで全ボタンに反映されます）
  links: {
    // オンラインストアURL（本番公開時にここを書き換えるだけで全ボタンに反映されます）
    shopifyStore: "https://plantsafediscus.myshopify.com/",
    shopifyCollection: "https://plantsafediscus.myshopify.com/collections/discus",
    // 自作ディスカス飼育体験アプリ『はじめてのディスカス』（実URL）
    // ※現在のホスティング先（chatgpt.site）は iframe 埋め込み制限があるため、
    //   実画面プレビュー＋クリック起動で表示しています。
    //   今後 Cloudflare Pages 等へアプリを移行したら gameEmbedUrl にURLを入れるだけで自動 iframe 埋め込みになります。
    gameApp: "https://discus-life-chapter-one.roanchestnut2.chatgpt.site/",
    gameEmbedUrl: "",
    // YouTube水族館 公式チャンネル（実URL）
    youtubeChannel: "https://youtube.com/channel/UCytt6uVj21CMtsf7r18O2Dw?si=SIV1mS9ROfCM_1m0",
    youtubeSubscribe: "https://youtube.com/channel/UCytt6uVj21CMtsf7r18O2Dw?sub_confirmation=1",
    // 法人・業者様向けお問い合わせフォーム（Googleフォーム等の仮URL）
    b2bForm: "https://forms.gle/example-plantsafediscus-b2b",
    // 一般お問い合わせ・SNS（仮URL）
    contactForm: "https://forms.gle/example-plantsafediscus-contact",
    social: {
      youtube: "https://youtube.com/channel/UCytt6uVj21CMtsf7r18O2Dw?si=SIV1mS9ROfCM_1m0",
      x: "https://x.com/",
      instagram: "https://www.instagram.com/",
      line: "https://line.me/"
    }
  },

  // 画像パス定義（psd_hp/images/ の元ファイル名をそのまま参照 + 切り出したYouTubeアイコン）
  images: {
    heroTank: "./images/hero-youtube-tank.jpg",
    storyAnacharis: "./images/Image 10.jpeg",
    storyQuality: "./images/Image 12.jpeg",
    storyYoutube: "./images/Image 13.jpeg",
    youtubeIcon: "./images/youtube-channel-icon.png"
  },

  // ディスカス定番12品種データ
  // ※将来 Cloudflare D1 の products テーブルから取得する構造に合わせています
  discusList: [
    {
      id: "blue-diamond",
      no: "01",
      name: "ブルーダイヤモンド",
      enName: "Blue Diamond",
      category: "blue",
      categoryLabel: "ブルー系",
      beginner: true,
      featured: true,
      price: "¥4,400〜",
      size: "約 6〜7cm（若魚）",
      image: "./images/Image 12.jpeg",
      catch: "模様のない澄み切ったメタリックブルー。王道の透明感。",
      description:
        "全身が澄んだ青に染まる定番人気種。黒背景の水槽に入れると、光を反射したメタリックブルーの体色がひときわ際立ちます。性格も穏やかで、初めての1匹に最も選ばれています。",
      waterTemp: "28〜30℃",
      anacharisNote: "黒背景のベアタンクでも青がくっきり映える定番種",
      shopifyPath: "products/blue-diamond"
    },
    {
      id: "red-turquoise",
      no: "02",
      name: "レッドターコイズ",
      enName: "Red Turquoise",
      category: "blue",
      categoryLabel: "ブルー系",
      beginner: true,
      featured: false,
      price: "¥3,980〜",
      size: "約 6〜7cm（若魚）",
      image: "./images/Image 13.jpeg",
      catch: "赤褐色の地に走る、波打つターコイズブルーのライン。",
      description:
        "ディスカスらしさを象徴するクラシックな改良品種。成長とともに青のラインが太く鮮やかに発色していく過程をじっくり楽しめます。丈夫で環境順応力も高い系統です。",
      waterTemp: "28〜30℃",
      anacharisNote: "丈夫で人にも慣れやすく、初めての飼育にも安心",
      shopifyPath: "products/red-turquoise"
    },
    {
      id: "pigeon-blood",
      no: "03",
      name: "ピジョンブラッド",
      enName: "Pigeon Blood",
      category: "pigeon",
      categoryLabel: "ピジョン・模様系",
      beginner: true,
      featured: false,
      price: "¥4,200〜",
      size: "約 6〜7cm（若魚）",
      image: "./images/Image 11.jpeg",
      catch: "鮮やかな朱赤に白の唐草模様が浮かぶ、水槽の華。",
      description:
        "ストレスバンド（黒い縦縞）が出にくい系統で、水槽導入直後から明るい発色を保ちやすいのが魅力。水槽の中央をゆったり泳ぐだけでパッと華やぎます。",
      waterTemp: "28〜30℃",
      anacharisNote: "黒ずみが出にくく、初心者でも鮮やかな発色を保ちやすい",
      shopifyPath: "products/pigeon-blood"
    },
    {
      id: "red-melon",
      no: "04",
      name: "レッドメロン",
      enName: "Red Melon",
      category: "red",
      categoryLabel: "レッド系",
      beginner: true,
      featured: false,
      price: "¥4,600〜",
      size: "約 6〜7cm（若魚）",
      image: "./images/Image 9.jpeg",
      catch: "すっきりとした淡い顔立ちと、熟した果実のような深い赤。",
      description:
        "体の大部分が均一で深みのある赤に染まり、頭部にかけて柔らかなクリーム色へと移ろう上品なグラデーションが特徴。群泳の主役として高い人気を誇ります。",
      waterTemp: "28〜30℃",
      anacharisNote: "単色系ならではの鮮やかな赤が水槽のアクセントに",
      shopifyPath: "products/red-melon"
    },
    {
      id: "leopard-skin",
      no: "05",
      name: "レオパードスキン",
      enName: "Leopard Skin",
      category: "pigeon",
      categoryLabel: "ピジョン・模様系",
      beginner: false,
      featured: false,
      price: "¥5,800〜",
      size: "約 7〜8cm（若魚）",
      image: "./images/Image 8.jpeg",
      catch: "ターコイズのキャンバスに散りばめられた繊細な紅いスポット。",
      description:
        "全身に細かな赤点が密に入る華麗な品種。成長するにつれてスポットがリング状に整い、見応えが増していきます。じっくり仕上げる楽しみを味わいたい方におすすめです。",
      waterTemp: "28〜30℃",
      anacharisNote: "安定した水質を保つことで細かな赤点がきれいに発色",
      shopifyPath: "products/leopard-skin"
    },
    {
      id: "blue-snakeskin",
      no: "06",
      name: "ブルースネークスキン",
      enName: "Blue Snakeskin",
      category: "blue",
      categoryLabel: "ブルー系",
      beginner: false,
      featured: false,
      price: "¥5,200〜",
      size: "約 6〜8cm（若魚）",
      image: "./images/Image 7.jpeg",
      catch: "頬から尾まで緻密に織りなす、繊細な青の細線模様。",
      description:
        "通常のターコイズよりもはるかに細かい波状ライン（スネーク柄）が全身に入る知的な美しさ。光の角度によって青の表情が変わるため、観察の奥深さは格別です。",
      waterTemp: "28〜30℃",
      anacharisNote: "光の角度で変わる繊細な青ラインが観察していて楽しい",
      shopifyPath: "products/blue-snakeskin"
    },
    {
      id: "cobalt-blue",
      no: "07",
      name: "コバルトブルー",
      enName: "Cobalt Blue",
      category: "blue",
      categoryLabel: "ブルー系",
      beginner: true,
      featured: false,
      price: "¥4,200〜",
      size: "約 6〜7cm（若魚）",
      image: "./images/Image 4.jpeg",
      catch: "深海を思わせる重厚なコバルトの青と、静かな佇まい。",
      description:
        "ブルーダイヤモンドよりも少し深く渋みのある青色が特徴。うっすらと浮かぶ縦縞が自然味を感じさせ、落ち着いたトーンのアクアリウムにすっと馴染みます。",
      waterTemp: "28〜30℃",
      anacharisNote: "静かな森の水辺のような雰囲気をつくる一匹",
      shopifyPath: "products/cobalt-blue"
    },
    {
      id: "checkerboard-pigeon",
      no: "08",
      name: "チェッカーボードピジョン",
      enName: "Checkerboard Pigeon",
      category: "pigeon",
      categoryLabel: "ピジョン・模様系",
      beginner: true,
      featured: false,
      price: "¥4,800〜",
      size: "約 6〜7cm（若魚）",
      image: "./images/Image.jpeg",
      catch: "市松模様のように整う、白と朱色のモダンな幾何学柄。",
      description:
        "白い地肌に鮮やかなオレンジレッドの網目模様がくっきりと描かれる人気品種。個体ごとに模様の入り方が異なるため、一点ものの工芸品を選ぶような楽しさがあります。",
      waterTemp: "28〜30℃",
      anacharisNote: "明るい体色でリビングの水槽をパッと華やかに",
      shopifyPath: "products/checkerboard-pigeon"
    },
    {
      id: "marlboro-red",
      no: "09",
      name: "マルボロレッド",
      enName: "Marlboro Red",
      category: "red",
      categoryLabel: "レッド系",
      beginner: true,
      featured: false,
      price: "¥4,400〜",
      size: "約 6〜7cm（若魚）",
      image: "./images/Image 2.jpeg",
      catch: "燃えるような濃密な朱紅。遠くからでも目を惹く存在感。",
      description:
        "ピジョン系から改良された赤系ディスカスの名門。ヒレ先まで力強く発色し、群泳の中に1〜2匹加えるだけで水槽全体の色彩バランスがぐっと引き締まります。",
      waterTemp: "28〜30℃",
      anacharisNote: "ブルー系との混泳で色彩の奥行きが広がる",
      shopifyPath: "products/marlboro-red"
    },
    {
      id: "golden-yellow-diamond",
      no: "10",
      name: "ゴールデンイエローダイヤ",
      enName: "Golden Yellow Diamond",
      category: "special",
      categoryLabel: "イエロー・白・ワイルド",
      beginner: true,
      featured: false,
      price: "¥4,800〜",
      size: "約 6〜7cm（若魚）",
      image: "./images/Image 6.jpeg",
      catch: "やわらかな陽だまりのように輝く、澄んだ黄金色。",
      description:
        "くすみのない透き通るイエローが水槽に軽やかな光をもたらします。赤い瞳とのコントラストが愛らしく、他のどの品種と合わせてもケンカせず上品にまとまります。",
      waterTemp: "28〜30℃",
      anacharisNote: "赤系やブルー系と混泳させると水槽全体がぐっと明るく",
      shopifyPath: "products/golden-yellow-diamond"
    },
    {
      id: "wild-green",
      no: "11",
      name: "ワイルドグリーン",
      enName: "Wild Green (Tefe Type)",
      category: "special",
      categoryLabel: "イエロー・白・ワイルド",
      beginner: false,
      featured: false,
      price: "¥7,800〜",
      size: "約 8〜10cm",
      image: "./images/Image 3.jpeg",
      catch: "アマゾンの原風景を宿す、オリーブの体色と赤点の美学。",
      description:
        "自然界の気品を色濃く残すグリーンディスカス。落ち着いた黄土〜オリーブ色の体に浮かぶ9本のバーと、下腹部に入る赤いスポットが、愛好家を惹きつけてやみません。",
      waterTemp: "28〜30℃",
      anacharisNote: "植物の力を活かした自然志向の環境に最も似合う",
      shopifyPath: "products/wild-green"
    },
    {
      id: "snow-white",
      no: "12",
      name: "スノーホワイト",
      enName: "Snow White",
      category: "special",
      categoryLabel: "イエロー・白・ワイルド",
      beginner: true,
      featured: false,
      price: "¥4,980〜",
      size: "約 6〜7cm（若魚）",
      image: "./images/Image 5.jpeg",
      catch: "真珠のような光沢をまとう、純白の静謐なシルエット。",
      description:
        "余計な模様を持たない潔い白さが、暗い背景の水槽の中で静かな輝きを放ちます。真っ白な体色とルビー色の瞳の組み合わせは、ひときわ上品な佇まいです。",
      waterTemp: "28〜30℃",
      anacharisNote: "黒背景の水槽に純白のシルエットが美しく映える",
      shopifyPath: "products/snow-white"
    }
  ],

  // YouTube水族館 紹介動画リスト
  // ※動画ID（例: "dQw4w9WgXcQ"）を入れると、クリック時にそのまま埋め込み再生できます。
  // 空文字 "" の場合は公式チャンネルへ誘導するギャラリーカードとして美しく表示されます。
  youtubeVideos: [
    {
      id: "yt-chibi-1year",
      videoId: "YKHpMDerfVA",
      tag: "成長記録",
      duration: "人気動画",
      title: "千円の格安ちびディスカス、1年でこうなりました",
      summary:
        "小さな若魚からじっくり育てたディスカスたちの1年後の姿。始めやすい価格の個体でも、手をかければ見事な主役へと育ちます。",
      thumbnail: "./images/hero-youtube-tank.jpg",
      featured: true
    },
    {
      id: "yt-180cm-tank",
      videoId: "njp92RBDR0Q",
      tag: "大型水槽",
      duration: "水槽紹介",
      title: "夢の180cmディスカス水槽が動き始めました",
      summary:
        "色とりどりのディスカスがゆったり群泳する180cm水槽の立ち上げ記録。水槽のリアルな雰囲気をご覧いただけます。",
      thumbnail: "./images/Image 12.jpeg",
      featured: false
    },
    {
      id: "yt-100days",
      videoId: "kkAGhj55s3Y",
      tag: "100日検証",
      duration: "飼育ログ",
      title: "水草濾過装置で100日飼育したディスカス水槽のリアル",
      summary:
        "アナカリスやナヤスを使った水草濾過の長期レポート。水質の変化やメンテナンスのコツまで包み隠さず公開しています。",
      thumbnail: "./images/Image 3.jpeg",
      featured: false
    },
    {
      id: "yt-discus-game",
      videoId: "YCXhYi5JLok",
      tag: "アプリ紹介",
      duration: "新着動画",
      title: "ディスカス好きすぎて、ついに飼育体験ゲームを作りました",
      summary:
        "無料ゲーム『はじめてのディスカス』の遊び方や制作への想いを紹介。お迎え前の予習にもぴったりな1本です。",
      thumbnail: "./images/Image 10.jpeg",
      featured: false
    }
  ],

  // よくある質問（FAQ：後から文言・項目を簡単に差し替え・追加可能）
  faqList: [
    {
      id: "faq-shipping",
      question: "配送中の死着や、季節ごとの梱包が心配です。",
      answer:
        "季節や気温に合わせて保温カイロ・保冷剤・断熱箱を使い分け、ディスカスに負担のかからない状態でお届けします。万が一到着時に死着があった場合の死着保証ルールや、発送可能エリア・受け取り時の水合わせ手順についてもオンラインストアにて分かりやすくご案内しています。"
    },
    {
      id: "faq-beginner",
      question: "初心者でも飼えますか？事前に準備が必要なものは？",
      answer:
        "基本の環境を整えれば初めての方でも十分に育てられます。ディスカスは高水温を好むため「水温28〜30℃を安定して保てるヒーター」と、掃除や水質管理がしやすい「ベアタンク水槽＋上部濾過（アナカリス等の植物濾過の併用もおすすめ）」の準備が安心です。低水温の魚との混泳は向かないため、まずは無料ゲームやYouTube水族館の動画で飼育イメージを掴んでからのお迎えをおすすめしています。"
    },
    {
      id: "faq-flow",
      question: "このサイトの「ディスカス図鑑」と「オンラインストア」の違い・購入の流れは？",
      answer:
        "このページの「ディスカス図鑑」では、代表的な人気品種の特徴・サイズ目安・参考価格を分かりやすくご紹介しています。実際のご購入は「オンラインストア」にて、現在の在庫状況・お届けサイズ・発送予定日をご確認のうえご注文いただく流れです。"
    }
  ],

  // 将来のブログ・読み物（Cloudflare D1 連携予定の拡張枠）
  journalPosts: [
    {
      date: "Coming Soon",
      category: "水質と水草",
      title: "水草と楽しむディスカス水槽。水温と浄化バランスの話",
      excerpt: "高水温環境でも扱いやすい水草の選び方と、無理なく水質を保つコツを整理します。"
    },
    {
      date: "Coming Soon",
      category: "はじめてのお迎え",
      title: "60cm水槽から始めるディスカス飼育。最初に揃える5つの道具",
      excerpt: "高価な専用機器をいきなり揃える前に、本当に必要な設備だけをシンプルにまとめました。"
    },
    {
      date: "Coming Soon",
      category: "個体選びのヒント",
      title: "若魚から育てる楽しさ。発色が変わる3ヶ月間の成長記録",
      excerpt: "お迎えした日の淡い色合いが、少しずつ王者の風格へと変化していく様子を紹介します。"
    }
  ],

  // 将来のコミュニティ・ディスカスシェア（SNS風交流の拡張枠）
  communitySnapshots: [
    {
      image: "./images/Image 10.jpeg",
      handwritten: "お迎え2週間目。水草の間からエサをねだるようになりました！",
      author: "@aqua_mori（サンプル）",
      tag: "チェッカーボードピジョン"
    },
    {
      image: "./images/Image 6.jpeg",
      handwritten: "朝の光が入った瞬間がいちばんきれい。毎日眺めるのが楽しみです。",
      author: "@discus_note（サンプル）",
      tag: "ゴールデンイエローダイヤ"
    }
  ]
};
