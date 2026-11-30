# 塗装工事 総合管理システム 紹介サイト（GitHub Pages 用）

## ファイル
- index.html：トップ（触れるボードの見本）
- board.html／estimate.html／photo.html／alert.html：機能ごとのページ
- faq.html：料金・導入の流れ・よくある質問・お問い合わせ
- style.css：全ページ共通の見た目
- robots.txt／sitemap.xml：検索エンジン向け（公開したアドレスに書き換える）

## 公開の手順（無料）
1. github.com でアカウントを作る（無料）。
2. 右上の「＋」→「New repository」。Repository name に「toso-kanri」など英小文字の名前を入れ、Public を選んで「Create repository」。
3. 「uploading an existing file」を押し、このフォルダの中のファイルを全部ドラッグして「Commit changes」。
4. 「Settings」→ 左の「Pages」→ Branch を「main」「/(root)」にして「Save」。
5. 数分後、`https://（アカウント名）.github.io/（リポジトリ名）/` で開けるようになる。

## 公開したあとにすること
1. （済み）faq.html の「お問い合わせフォームを開く」は https://forms.gle/1SWP5tyWXvuwTA8k7 につないである。
2. （済み）アドレスは https://tachikawa-sys.github.io/toso-kanri/ 。robots.txt・sitemap.xml・各ページの canonical に入れてある。
3. Google Search Console（無料）にこのアドレスを登録し、「サイトマップ」に sitemap.xml を送る。

## 直すとき
- 文を直すときは、GitHub の画面でファイルを開き、鉛筆のボタンで直して「Commit changes」。数分で反映される。
