# Plant Safe Discus 公式サイト

YouTube水族館が届けるディスカス専門店 **Plant Safe Discus** の公式Webサイト（静的HTML / CSS / JS の基本3ページ構成）です。
ビルド不要の純粋な静的サイト構成かつ**すべて相対パス**で組んでいるため、GitHubアカウントの移管（Transfer / 別リポジトリへのコピー）や Cloudflare Pages での独自ドメイン本番公開でもコード修正なしでそのまま動作します。

---

## 1. ファイル構成

```text
.
├── index.html          # TOPページ（ファーストビュー・3つの理由・人気ピックアップ・FAQ・ゲーム・YouTube・法人導線）
├── catalog.html        # ラインナップ・ディスカス図鑑ページ（カテゴリー/初心者絞り込み・全品種詳細・発送/死着保証）
├── business.html       # 法人・業者様ページ（生体卸売のご案内・ご相談フォーム導線）
├── store.html          # オンラインストア準備中（Coming Soon）ページ（noindex 設定済み）
├── coming-soon.html    # フォーム・SNS等の準備中（Coming Soon）共通ページ（noindex 設定済み）
├── robots.txt          # 検索クローラー設定（本番ドメイン確定後に Sitemap URL を差し替え）
├── sitemap.xml         # XML サイトマップ（主要3ページを定義・本番ドメイン確定後に差し替え）
├── css/
│   ├── reset.css       # リセットCSS・カラー/フォントトークン定義
│   ├── style.css       # 3ページ共通レイアウト・レスポンシブスタイル
│   └── motion.css      # 軽量アニメーション（波打ちボタン・水流・スクロール演出）
├── js/
│   ├── config.js       # 外部URL・品種データ・YouTube動画・FAQの一元設定ファイル
│   ├── components.js   # カード・詳細モーダル・FAQ・YouTube描画ロジック
│   └── main.js         # メニュー開閉・フィルター・モーダル・リンク一括反映
└── images/             # 本番配信用の画像素材のみを格納
```

---

## 2. 外部リンク・コンテンツの変更箇所

外部URLや品種情報・FAQはすべて **`js/config.js`** の1箇所に集約しています。
下記のキーを書き換えるだけで、全3ページのヘッダー・ボタン・モーダル・フッターへ自動的に反映されます。

| `js/config.js` のキー | 用途 |
| --- | --- |
| `links.shopifyStore` | オンラインストアのトップURL（現在は `./store.html` の準備中ページ。正式オープン時に本番ストアURLへ書き換えるだけで全ページ一括切替） |
| `links.shopifyCollection` | ディスカス商品一覧ページのURL（同上） |
| `links.gameApp` | 無料3D飼育体験ゲーム『はじめてのディスカス』のURL |
| `links.contactForm` | 個人のお客様向けお問い合わせフォームURL（現在は `./coming-soon.html?type=contact`。正式公開時に差し替え） |
| `links.b2bForm` | 法人・業者様向け（生体卸売）ご相談フォームURL（現在は `./coming-soon.html?type=b2b`。正式公開時に差し替え） |
| `links.youtubeChannel` / `youtubeSubscribe` | YouTube水族館 公式チャンネルURL |
| `links.social.*` | 公式SNS（YouTubeは実URL、Instagram / X / LINE は現在準備中ページ。正式公開時に差し替え） |
| `discusList` | ディスカス品種データ（`homeGroup: "beginner"` / `"owner"` でTOPページの「初心者おすすめ」「オーナー推し」各2品種を指定、品種件数は自動表示、`shopifyPath` で個別商品パスを指定） |
| `youtubeVideos` | YouTube紹介動画（`pickupHome: true` の先頭2本をTOPページに2列表示） |
| `faqList` | TOPページの「購入前の安心ガイド（FAQ）」アコーディオン項目 |

> **キャッシュ対策**：CSSやJSを更新した際は、3つのHTML（`index.html` / `catalog.html` / `business.html`）末尾のクエリ番号（例：`?v=14` → `?v=15`）を揃えて上げてください。

---

## 3. ローカル確認方法

本フォルダをルートとしてローカルHTTPサーバーを起動してください（`file://` 直開きではなくローカルサーバー経由での確認を推奨します）。

```bash
python3 -m http.server 8765
```

ブラウザで以下を開いて確認します。
- TOPページ：`http://localhost:8765/index.html`
- ラインナップ・図鑑：`http://localhost:8765/catalog.html`
- 法人・業者様：`http://localhost:8765/business.html`

デベロッパーツール等で **PC幅（1280px）** と **スマホ幅（375px / 390px）** の両方を確認してください。

---

## 4. 公開・移行手順

### A. GitHub Pages でのテスト公開
1. リポジトリの `Settings` → `Pages` を開きます。
2. **Source** に `Deploy from a branch`、**Branch** に `main` / `/ (root)` を選択して保存します。
3. `main` ブランチへ push すると自動的に公開・更新されます。

### B. 会社用アカウントへの移管 & Cloudflare Pages 本番公開
1. 本リポジトリを会社用（先方名義）のGitHubアカウントへ **Transfer** または新規リポジトリとしてプッシュします（すべて相対パス構成のため、リポジトリ名やアカウント名が変わってもリンク切れしません）。
2. Cloudflare ダッシュボードから **Workers & Pages** → **Create** → **Pages** → **Connect to Git** を選択し、対象リポジトリを連携します。
3. ビルド設定は以下の通りにします。
   - **Framework preset**：`None`
   - **Build command**：空欄
   - **Build output directory**：`/`（または空欄）
4. デプロイ完了後、**Custom domains** から独自ドメインを設定すれば本番公開完了です。

---

## 5. 独自ドメイン確定後の SEO・OGP 差し替え手順

公開ドメインが確定したら、以下の **5 ファイル内にある `https://example.com`** を本番ドメイン（例：`https://plantsafediscus.com`、末尾スラッシュなし）へ一括置換してください。

- `index.html`（`canonical` / `og:url` / `og:image` / `twitter:image` / JSON-LD 構造化データ）
- `catalog.html`（`canonical` / `og:url` / `og:image` / `twitter:image`）
- `business.html`（`canonical` / `og:url` / `og:image` / `twitter:image`）
- `robots.txt`（`Sitemap:` 行）
- `sitemap.xml`（各 `<loc>`）

### 公開後の仕上げ（手動）
1. **Google サーチコンソール**（https://search.google.com/search-console）に本番ドメインを登録（所有権確認）します。
2. 左メニューの「サイトマップ」から `sitemap.xml` を送信します。
3. YouTube 概要欄・X・LINE などで URL を共有し、OGP サムネイルとタイトルが意図通り表示されることを確認します。
