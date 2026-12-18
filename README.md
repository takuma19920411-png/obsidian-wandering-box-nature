# Wandering Box & Nature Corner（Obsidian の拡張機能）

画面に小さな遊び心を足す拡張機能です。ノートの中身は読み書きしません（見るのはファイル名だけ）。

## できること
| エフェクト | 動き |
|---|---|
| ポリスボックス | 左のファイル一覧の後ろに小さな青いポリスボックス。Obsidianを開くたびに位置と傾き（±30度）が変わり、ランプを点滅させながら数秒で現れる |
| 時間帯の色 | 朝 5:00〜11:30／昼〜17:30／夕方〜19:00／夜 で本文の背景色が変わる（明るい表示のときだけ） |
| 今日の花木 | ふつうのページの右下に、その月の花木（各月7〜8種）から日替わりで1枚の写真と、縦書きの名札（漢字・カタカナ） |
| 蝶・蛾 | 「蝶・蛾を出すページ」（初期値：ファイル名が `1_タスク` で始まる）の右下に、13時までは蝶、13時からは蛾。名前の色で珍しさ（青＝よくいる／黄＝珍しい／赤＝滅多にいない）、科・成虫の時期・生息地。日本の中型以上の蝶268・蛾430（季節型を含む） |
| 食草 | 「食草を出すページ」（初期値：`2_メモ` で始まる）の右下に、その日の蝶・蛾の幼虫が食べる植物 |
| 写真のなじませ方 | 写真の主役（蝶・花）を見つけて右下の角に寄せ、角ほど濃く左上へ三角形に薄くなるように紙に溶かす。縦長の写真は左へ90度倒す。画面幅1150px未満では出さない |
| 入力中の行 | 編集中の行をうすい緑でなぞる |
| チェックした行 | チェックを入れた行は薄くなり 🌿 が付く |

設定画面（設定 → Wandering Box & Nature Corner）で、ページ名と各エフェクトのオン・オフを変えられます。

## 入れ方
### A. BRAT で入れる（URLを入れるだけ）
1. コミュニティプラグインの一覧から「BRAT」を入れてオンにする
2. BRAT の設定で「Add beta plugin」を押し、`https://github.com/takuma19920411-png/obsidian-wandering-box-nature` を入れる
3. 設定 → コミュニティプラグイン で「Wandering Box & Nature Corner」をオン

### B. 手で置く
1. [Releases](https://github.com/takuma19920411-png/obsidian-wandering-box-nature/releases) から `main.js`・`manifest.json`・`styles.css`（Macなら `vision.js` も）を取る
2. 保管庫の `.obsidian/plugins/wandering-box-nature/` というフォルダを作って、そこに置く
3. Obsidianを再起動し、設定 → コミュニティプラグイン で「Wandering Box & Nature Corner」をオン（制限モードがオンなら先にオフにする）

## English (short)
A small Obsidian plugin: a blue police box that wanders behind the file explorer each launch, time-of-day background tints, and a daily photo (from Japanese Wikipedia / iNaturalist) of a seasonal plant, a Japanese butterfly or moth, or its larval food plant, blended into the bottom-right corner of the note. Install with BRAT using this repository URL, or copy `main.js`, `manifest.json`, `styles.css` into `.obsidian/plugins/wandering-box-nature/`. Settings let you choose which note-name prefixes show butterflies/moths and food plants, and toggle each effect. Notes are never read or modified.

## 通信と写真
- 1日1回、日本語版ウィキペディアの記事の写真（無ければ iNaturalist の写真）を取りに行きます。通信先はこの2つだけです
- 写真の著作権は撮影者にあります（多くはクリエイティブ・コモンズ）。画面に表示するだけで、保管庫には保存しません
- 取りに行った写真の場所と、写真の主役の位置は `data.json` に覚えます

## Macだけの機能
`vision.js` は、Mac標準の画像認識（Vision）を `osascript` で呼んで、写真の主役の位置を見つけます。Mac以外では、色の目立ち具合で代わりに判断します。

## 注意
- テーマの背景色の上に重ねる作りです。緑系・生成り色の明るいテーマで調整しています
- 蝶・蛾の珍しさと食草は、作った時点での判断です。有名でない蛾ほど食草の正確さは下がります
- 「ポリスボックス」は昔のイギリスの電話ボックス型の交番を描いた絵です

## ライセンス
MIT
