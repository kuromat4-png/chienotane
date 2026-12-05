# ちえのたね 開発の手引き

4歳の子ども向けの知育アプリ。公開先は https://kuromat4-png.github.io/chienotane/ （このリポジトリの直下の `index.html` がそのまま配信される）。
`index.html` は手で書き換えない。`dev/` の元ファイルを直して `build.py` で作り直す。

## ファイル

| ファイル | 役割 |
|---|---|
| `dev/src.html` | 本体。見た目（CSS）、ホーム、共通の仕組み、最初の6種（めいろ など）、あそびの一覧 `GAMES`、区分け `SECTIONS`、対応表 `IMPL`、タイルの絵 `PIC`、新着 `NEWG`、版 `VER`・`NEWS` |
| `dev/games_a.js` … `games_g.js` | 追加のあそび。ファイル名の順に `src.html` の `/*MORE*/` の位置へ差し込まれる。新しい月の分は `games_h.js`、`games_i.js` … と新しいファイルに書く（既存ファイルは大きくしない） |
| `dev/kana.json`, `dev/geo/pref.json` | ひらがなの書き順、都道府県の形。さわらない |
| `dev/build.py` | 組み立て |
| `dev/test.py` | 全あそびを自動で遊ばせるテスト |
| `dev/shot.py` | 画面写真（見た目の確認用） |
| `dev/CHANGELOG.md` | 更新の記録（新しいものを上に） |
| `pon/` | 兄用の別アプリ「さわってぽん」。**さわらない** |

## 作業の流れ

```
python3 dev/build.py test && node --check dev/check.js   # 組み立てと構文チェック
python3 dev/test.py あたらしいid …                        # 足した・直したあそびを全段
python3 dev/test.py --quick                               # 全あそびを3段ずつ（数分。切られたら id を分けて実行）
python3 dev/shot.py ; python3 dev/shot.py あたらしいid 1   # 写真を撮り、Read で開いて目で見る
python3 dev/build.py release                              # index.html を作る
```

`test.py` の最後の行が `runs N bad 0` でなければ公開しない。

## あそびを1つ足すとき（5か所）

1. `games_?.js` に `async function gameXxx(api){…}` を書く。
2. `src.html` の `GAMES` に `xxx:{name:'ひらがなの なまえ',max:段の数,up:何回できたら段が上がるか,col:色}` を足す。色は `maze diff puzzle kana num clock` のどれか。
3. `SECTIONS` の合う区分けに `'xxx'` を足す。
4. `IMPL` に `xxx:gameXxx` を足す。
5. `PIC` に絵文字を1つ足し、`NEWG` を「今回足したあそびの id だけ」に入れ替える。

「きょうの10ぷん」に入れたいときは `startCourse` の `leastPlayed([...])` の合う組に id を足す。

## あそびの書き方

```js
async function gameXxx(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){                       // 1回 = 3〜4問、2〜3分で終わる量
    const ans=…, ops=shuffle([…]);            // 正解と選択肢
    api.prompt('がめんに だす ぶん','読み上げる文（漢字まじりで、読み間違えない書き方）');
    miss+=await cards(api,qT('もんだい',2),ops,ans,oT,2);   // 選ぶ問題の共通部品。まちがえた回数が返る
    await api.cheer('正解のときに読み上げる文');
  }
  api.done(miss);}                             // おわり。miss 0〜1 で段が進み、4以上が続くと下がる
```

- `api.lv` 今の段（1〜max）。段ごとの表は `[…].lv(lv)` で引く（範囲外は端に丸める）。
- `api.prompt(表示, 読み上げ)`、`api.say(文)`、`api.cheer(文)`、`api.wait(ms)`、`api.later(fn,ms)`、`api.done(miss)`。
  画面を離れたあとに動かないよう、待つときは必ず `api.wait` / `api.later` / `api.live(promise)` を使う（素の `setTimeout` は使わない）。
- 共通部品：`cards(api, 問題の要素, 選択肢, 正解, 選択肢の描き方, 列数)`、`qT(文,大きさ)`、`qE(絵文字)`、`oT`（文字の札）、`oW`（ことばの札）、`pic([絵文字,なまえ],true)`、
  `R2(a,b)`（a〜bの乱数）、`nearNums`、`uniq4`、`h(タグ,属性,…子)`（HTML）、`s(タグ,属性,…子)`（SVG）、`emo(…)`、`pick`、`shuffle`、`rnd`、`sfx.ok()/no()/tick()`、`stage`（問題を置く場所）、`foot`（下の帯）。
- **テストのための決まり**：自分で盤面を作るあそびは、正解の要素に `if(TEST)el.dataset.r=1;` を付けるか、`if(TEST)window.__solve=()=>{…正解の手を打つ…};` を用意する。これが無いと `test.py` が最後まで進めず FAIL になる。
- 勝ち負けのあるあそびは、勝ち `api.done(0)`、引き分け `api.done(1)`、負け `api.done(4)`。

## 中身の決まり

- 相手は4歳。文字は ひらがな（カタカナ・漢字のあそびを除く）、分かち書き、1画面に1つのこと。押す場所は 56px 以上。
- 1段目は必ず「初めてでもできる」やさしさにし、上の段ほど少しずつ難しくする（急に跳ねない）。小学校低学年の内容まで伸ばしてよい。
- 絵は絵文字と SVG で描く。外の画像・音・フォント・ライブラリは足さない（1ファイルで動かす）。
- 市販の教材（七田式・公文・学研 など）の文・絵・問題は写さない。取り上げる「ことがらの種類」をまねるだけにする。キャラクターや商標も使わない。
- 読み上げる文は、音声合成が読み間違えない書き方にする（例：「10」は「じゅう」、助詞の「は」は文として書く）。
- 国・地名・生きもの・季節の行事などの知識は、確かなものだけを入れる。あいまいなら入れない。

## こわしてはいけないもの

- 保存の鍵 `chienotane.v1` と、記録 `S` の形。項目は足すだけにし、名前を変えたり消したりしない。子どもの記録（段・おはな・れっしゃ）が消えるため。
- 既存のあそびの id。消したり名前を変えたりしない（段の記録が id にひもづいている）。
- 既存のあそびの段を減らさない（`max` は増やすだけ）。
- 案内役「たねちゃん」（`taneSVG`）、おりがみ風のタイル、紙ふぶき（`fx`）は、このアプリの顔。作り替えず、使い回す。
- `/*KANA*/{}` `/*MORE*/` `/*PREF*/{}` `/*TEST*/false` の目印（増やしても消してもいけない）。

## 見た目の決まり

- 色は `:root` の変数を使う（`--c-maze` など6色、`--good` はなまるの赤、`--go` 進むボタン、`--sun`）。新しい色を増やさない。
- 遊んでいる最中の画面は静かに保つ。動きは「子どもが押したことへの返事」（正解の紙ふぶき、たねちゃんが出る）だけ。勝手に動き続ける飾りは足さない。
- iPhone SE（375×667）で、問題・選択肢・下の帯が1画面に収まること。iPad（820×1180）でも崩れないこと。
