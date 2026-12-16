# コンテンツ改善点リスト

点検日: 2026-12-15
対象: 作成済みの全トピック（1-1〜4-21、A-1）の教材（`section*.tsx`）と演習（`exercises*.tsx`）

## 対応状況（2026-12-16）

- A1〜A9、B1〜B7、C1〜C4、D1〜D6 は、指示に従って修正済み。機械的に確かめられる項目は、`app` で `npx tsx scripts/audit-content.ts` を実行すると error 0 件になる（warn は、言葉どうしの積の ×、表の ×、改行の余地がない長い式だけ）。
- B7 は、地の文の平均が 400 字以下の章がなくなるまで加筆した。
- B8 は、2-4 §6.2 と 3-13 §2.1・§2.2 に図を追加した。他の図のない章は未対応。
- 再発防止として、各ガイドラインと `CLAUDE.md` に方針を追記し、点検スクリプト `app/scripts/audit-content.ts` をチェックリストに加えた。
- 以下の本文と付録は、点検した時点（2026-12-15）の記録で、修正後の状態には更新していない。

## このリストの使い方

- 各項目には、A1、B2 のような番号を付けています。直すもの、直さないものを、番号で指定してください。
- 「件数」は機械的な点検の結果です。誤検出を除いた件数ですが、直すときに1件ずつ確かめます。
- 該当箇所の一覧（ファイルと行番号）は、末尾の付録にあります。パスは `app/src/contents/` からの相対パスです。
- 「本文で確認」と書いた項目は、本文を読んで実際に問題があることを確かめたものです。

## 点検の基準と方法

- 基準は `CLAUDE.md`、コンテンツガイド、演習ガイドに従いました。ただし、次の2点は、今回の指示に合わせて緩めています。
  - 地の文の Unicode 記号は、矢印（⇒、→ など）を許します。
  - 1行が40字を超える BlockMath でも、これ以上改行できない行（1つの大きな分数、行列、括弧でくくった1項など）は許します。
- 方法は2段階です。
  1. 全ファイルをスクリプトで点検しました（記号、構成、数式の幅、相互参照、前提科目など）。
  2. 改善点が残っていそうな箇所の本文を読みました。具体的には、説明なしに記号が初めて使われる約70箇所と、1-1・1-2 の冒頭の節、3-12 §4.1・§6.3、4-20 §3.1 です。
- 全節の通読はしていません。証明の誤りや、図と本文のずれは、読んだ節の範囲でしか確認できていません（「E. 点検の限界」）。

## 一覧

| 番号 | 内容 | 件数 | 主な対象 |
| :-- | :-- | --: | :-- |
| A1 | 3-12 §4.1 の ℝ(x, y, 1) などの記号に説明がない | 3箇所 | 3-12 |
| A2 | 「尤度」に読みがない | 3トピック | 4-5、4-19、4-20 |
| A3 | ほかの難読語にも読みがない | 約30語 | 全体 |
| A4 | 定義より前に記号を使っている | 5件 | 1-1、1-2、2-1、2-2、2-3 |
| A5 | 説明のない記号 | 13件 | 2-3〜4-20 |
| A6 | 前提科目にない知識を使っている | 7件 | 2-8、3-3、3-12 ほか |
| A7 | 科目の呼び方がガイドに合わない | 28件 | 全体 |
| A8 | 演習の問題文がラベル番号を前提にしている | 17問 | 3-9、3-13、4-7、4-8、4-9 |
| A9 | 他トピックの定理の引用の形式が規定と違う | 131件 | 3-7、3-10、3-11、3-12、4-1 ほか |
| B1 | ボックスの種類とタイトルが一致しない | 111件 | 4-11〜4-21、A-1 |
| B2 | 定理・命題の直後に Proof がない | 175件 | 2-1、1-2、1-1 |
| B3 | 定義の直後に Example がない | 90件 | 1-2、1-1、4-10、2-4、2-5 |
| B4 | ボックスが地の文なしで連続している | 792件 | 2-3、1-2、2-1 ほか21トピック |
| B5 | Remark・まとめ・タイトルの形式 | 44件 | 1-1、1-2、2-1 |
| B6 | 常体で書くボックスに敬体が混ざっている | 141ボックス | 1-2、1-1、2-5、2-4 |
| B7 | 地の文の平均が600字未満の章 | 172章 | 28トピック |
| B8 | 図が1枚もない章 | 60章 | 29トピック |
| C1 | BlockMath の1行が40字を超える（改行できるもの） | 118件 | 4-7、2-2、2-1 ほか |
| C2 | 極限・総和などの InlineMath に \displaystyle がない | 22件＋244件 | 3-12、4-7、4-9 ほか |
| C3 | 地の文・タイトルの Unicode 数学記号（矢印以外） | 23件 | 1-2、3-3、2-6 ほか |
| C4 | 冗長な「§X.X の Theorem …」 | 15件 | 2-6、3-4 ほか |
| D1〜D6 | 本文を読んで見つけた個別の問題 | 6件 | 1-1、1-2、2-1、4-20 |

---

## A. 説明・読み・前提の不足

### A1 3-12 §4.1 の ℝ(x, y, 1) などの記号に説明がない（本文で確認）

`topic3_12/chapter4/section3_12_4.1.tsx`

- L61（Example 4.1-2）、L70（Proposition 4.1-1）、L75（Proof）: ℝ(x, y, 1) は「ベクトル (x, y, 1) が張る直線、すなわち t(x, y, 1)（t は実数）の全体」という意味ですが、説明がありません。Definition 4.1-2 の直後で、この書き方を定める必要があります。
- L70: 同じ式の [(a, b)]（方向 (a, b) の平行類、つまり無限遠点）も、定義していない記号です。
- L94（Example 4.1-3）: ファノ平面で2元体 𝔽₂ を使っていますが、前提科目（2-1、1-1）では有限体を扱っていません。「0 と 1 からなり、1 + 1 = 0 とする体」と一言添えるのが簡単です。

### A2 「尤度」に読みがない

- 定義があるのは 4-20 §3.1 です（`topic4_20/chapter3/section4_20_3.1.tsx` L13 の地の文、L17 の見出し、L19 の Definition 3.1-1）。
- それより前に、4-5 §3.1 L115（「対数尤度」）と 4-19 §4.4 L13 にも出てきます。
- 提案: 各トピックの初出に「尤度（ゆうど）」と書き、4-20 の Definition 3.1-1 では英語名と並べて読みを示します。

### A3 ほかの難読語にも読みがない

サイト全体で、読みが一度も書かれていない語です。初出の位置に、読みを添えることを提案します。

**珍しい語（読みを添えることを推奨）**

| 語 | 読み | 初出 |
| :-- | :-- | :-- |
| 臍点 | さいてん | 3-14 §4.2 |
| 範疇（ベールの範疇定理） | はんちゅう | 3-3 §1.6 |
| 陪ラゲール多項式（陪） | ばい | 4-4 §4.2 |
| 楔和 | くさびわ | 4-9 §1.3 |
| 冠頭標準形 | かんとうひょうじゅんけい | 3-15 §3.4 |
| 配景 | はいけい | 3-12 §5.1 |
| 湧点・沈点 | ゆうてん・ちんてん | 4-8 §3.1 |
| 馬蹄 | ばてい | 4-8 §3.5 |
| エラトステネスの篩 | ふるい | 2-7 §3.5 |
| 首座小行列式 | しゅざしょうぎょうれつしき | 2-1 §12.2 |
| 歪度 | わいど | 3-7 §3.4 |
| 歪対称 | わいたいしょう | 4-5 §7.4 |
| 散逸 | さんいつ | 4-1 §12.3 |
| 輪体 | りんたい | 3-16 §8.4 |
| 懸垂線 | けんすいせん | 1-2 §2.4 |
| 演繹 | えんえき | 2-3 §2.4 |
| 劣調和 | れつちょうわ | 4-2 §5.2 |
| 劣加法性 | れつかほうせい | 3-3 §1.2 |
| 閾値 | いきち | 4-18 §6.4 |
| 捩れ | ねじれ | 3-14 §1.1 |
| 捩率 | れいりつ | 2-2 §11.4 |
| 摂動 | せつどう | 2-1 §11.5 |
| 基本亜群 | きほんあぐん | 3-13 §4.2 |
| 擬似乱数 | ぎじらんすう | 4-11 §5.1 |
| 擬逆行列 | ぎぎゃくぎょうれつ | 2-1 §14.4 |

**大学数学ではよく使うが、初学者は読めないかもしれない語（初出のみ読みを添えるかを判断してください）**

| 語 | 読み | 初出 |
| :-- | :-- | :-- |
| 冪・冪零・冪等 | べき・べきれい・べきとう | 2-1 §6.4（冪零）、2-1 §13.1（冪等） |
| 斉次 | せいじ | 1-1 §6.3 |
| 双対 | そうつい | 2-1 §4.1 |
| 剰余 | じょうよ | 1-2 §4.4 |
| 遷移 | せんい | 4-17 §1.1 |
| 鏡映 | きょうえい | 2-1 §11.3 |

### A4 定義より前に記号を使っている（本文で確認）

- 1-2 §4.4 L170（Example）: sin x = x − x³/3! + O(x⁵) で、ランダウの記号 O を使っています。O が定義されるのは 2-2 §3.5 で、1-2 の前提科目ではありません。
- 2-2 §3.4 L25（Proof）: o(1) を使っていますが、定義は次の §3.5 です。
- 2-3 §11.1 L118（Example）: 指示関数 𝟏_{[0, n]} と天井関数 ⌈x⌉ を使っていますが、2-3 にも前提科目にも定義がありません。
- 2-1 §1.1 L115（Example 1.1-4）: 多項式空間 ℝ[x]_{≤2} を使っていますが、定義は §1.2 L35 です。
- 1-1 §4.6 L85（Note）: 計算量 O(n³) が説明なしに出てきます（Note の中の補足なので、優先度は低いです）。

### A5 説明のない記号（本文で確認）

| 場所 | 記号 | 状況 |
| :-- | :-- | :-- |
| 2-3 §4.5 L38 | 床関数 ⌊x⌋ | 「床関数 ⌊x⌋ は…」と使うだけで、「x 以下の最大の整数」という定義がない |
| 2-5 §3.3 L79 | 床関数 ⌊x⌋ | 同上。2-5 の前提科目（2-4）にも定義がない |
| 2-3 §4.1 L95 | sgn(x) | 1-2 では符号関数を言葉で触れるだけで、記号 sgn を定義していない |
| 2-4 §3.1 L98 | a ≡ b (mod n) | 合同式を例で使うが定義がない（2-4 の前提は高校数学） |
| 2-4 §4.1 L41 | ∤ | 「割り切らない」の記号の説明がない（軽微） |
| 2-4 §6.2 L109 | 制限 f\|_S | 写像の制限が 2-4 で定義されていない |
| 2-8 §5.1 L105 | diag(t, 1, …, 1) | 対角行列の記号の説明がない（軽微） |
| 3-12 §4.2 L37 | ⊔ | 交わりのない和集合の記号の説明がない |
| 3-13 §1.1 L149 | {pt} | 1点集合であることの説明がない（軽微） |
| 3-13 §4.1 L60 | Sym(W) | 集合 W の対称群。2-8、3-8 では S_n しか定義していない |
| 4-9 §7.3 L44 | Tors(A) | ねじれ部分群の記号が未定義 |
| 4-20 §4.4 L23 | div h | 発散の定義がない（4-20 の前提に 3-1 ベクトル解析は入っていない） |
| 4-7 §6.4 L84 | Sym_n | 実対称行列の空間。L81 に説明はあるが、3-13 の Sym(W)（対称群）と記号が衝突するので、注意書きがあるとよい（軽微） |

### A6 前提科目にない知識を使っている（ロードマップの見直し候補）

前提科目を再帰的にたどった範囲に、その知識を扱うトピックがない箇所です。直し方は、ロードマップの前提科目に追加するか、本文でその場で導入するかのどちらかです。

| トピック | 使っている知識 | 主な箇所 | 状況 |
| :-- | :-- | :-- | :-- |
| 2-8 群論I | 行列式とその性質（det(AB) = det A det B など）、GL_n | §1.2 L123〜131、§5.1、§7.5 ほか（det が53回） | 前提は 2-4 と 2-7 で、1-1 を含まない。前提に 1-1 を加えるのが自然 |
| 3-9 環論 | 小行列式、行列式因子 | §11.2 ほか（「行列式」が26回） | 前提は 2-8 のみ。2-8 に 1-1 を加えれば解消する |
| 3-3 測度論 | 線形変換の行列式と体積（\|det T\|） | §5.5 L75〜83 | 前提は 2-3、2-5 で、1-1 を含まない |
| 3-12 古典幾何学 | 積分（曲線の長さ・面積）、log、cosh・sinh・arccosh | 第6章（§6.3〜§6.5）、§7.4 | 前提は 2-1 のみで、1-2 を含まない。前提に 1-2 を加えるのが自然 |
| 2-5 位相空間論 | 微分方程式と積分（縮小写像の応用） | §10.4 L124〜135 | 前提は 2-4 のみ。応用の節なので、注記で済ませる方法もある |
| 3-13 位相幾何学 | 複素指数関数 e^{2πit}（オイラーの公式） | §3.2 ほか（約60回） | 前提の範囲（2-5、3-8 など）に e^{iθ} の説明がない |
| 2-1 線形代数学II | トレースの巡回性 tr(XY) = tr(YX) | §3.5 L151（Proof の中） | 1-1 §6.2 はトレースの定義だけで、この性質を証明していない |

1-2 §5.5・§6.3 も、前提科目にない行列式を使っています。ただし、2×2 の計算式をその場で示しているので、軽微です。

### A7 科目の呼び方がガイドに合わない（28件）

ガイドでは、他の科目を「番号なしの科目名」で呼び、「〜で学んだ」とは書かないことになっています。

- 「〜で学んだ／扱った／習った」（過去形）: 12件（2-1 §8.1、2-2 §7.3、3-5 §2.2、3-9 §11.1・§11.5、4-5 §6.3、4-7 §7.1、4-12 §4.3、4-13 §4.1、4-14 §1.1、4-17 §4.4、4-20 §4.1）
- 「〜で学ぶ」（予告）: 7件。過去形ほど不自然ではないので、直すかどうかを判断してください。このうち 1-2 §6.1 の「高校数学で学ぶ」は、サイトの科目を指していないので、直さなくてよいと考えます。
- 「幾何学の授業で」「集合論の講義で」: 2件（2-1 §8.2、2-3 §1.3）
- 番号付きで、定理番号のない引用: 7件（4-10 の §3.1・§3.4・§4.3・§5.1・§6.4・§7.1・§7.2）。「2-1 線形代数」のように、科目名が正式名と違うものもあります。

一覧は付録 A7 にあります。

### A8 演習の問題文がラベル番号を前提にしている（17問）

演習ガイドでは、問題文は数学的に自己完結させ、ラベルは末尾の括弧で引用するだけにすることになっています。「Theorem 5.2-1 の公式を用いて」「Example 3.3-2 の式から」のように、番号を知らないと解けない書き方の問題です。内訳は、4-8 が8問、4-7 が4問、4-9 が3問、3-9 と 3-13 が1問ずつです。一覧は付録 A8 にあります。

### A9 他トピックの定理の引用の形式が規定と違う（131件）

規定の形は「2-2 微分積分学II の Theorem 9.2-2」です。

- 科目名がない（「2-8 Theorem 7.1-2」）: 42件。内訳は 3-7 が17件、3-12 が16件、3-11 が9件です。
- 「の」がない（「3-9 環論 Theorem 8.4-1」）: 89件。内訳は 3-10 が35件、4-1 が21件、3-7 が19件、3-11 が5件、4-2・4-5 が4件ずつ、4-3 が1件です。

引用先のラベルは、すべて実在することを確認しました（参照切れはありません）。

---

## B. 節の構成

### B1 ボックスの種類とタイトルが一致しない（111件）

- Corollary のボックスが `type="theorem"` になっている: 108件。新しいトピックに集中しています（4-12 が20件、4-13 が16件、A-1 が13件、4-11 が10件、4-15・4-21 が9件ずつ、4-19 が8件など）。古いトピックでは、1-2 §1.1 と 2-2 §2.2 に1件ずつあります。
- theorem 型に「Proposition 1.1-1」とタイトルを付けたもの: 1件（1-2 §1.1）
- Note 型に「Remark」とタイトルを付けたもの: 2件（1-2 §1.1）

種類を直すだけで済み、ラベルの番号は変わりません。一覧は付録 B1 にあります。

### B2 定理・命題の直後に Proof がない（175件）

内訳は、2-1 が116件、1-2 が39件、1-1 が12件、2-2 が5件、2-3 が2件、2-4 が1件です。種類別では、Proposition が96件、Theorem が69件、Corollary が7件、Lemma が3件です。初期に作ったトピックに集中しています。証明を足すか、証明が範囲を超えるものは「Proof（概略）」で方針を示すことになります。

### B3 定義の直後に Example がない（90件）

内訳は、1-2 が35件、1-1 が18件、4-10 が10件、2-4 が9件、2-5 が8件、2-3・4-15 が3件ずつ、A-1 が2件、4-7・4-16 が1件ずつです。定義の直後が、地の文のもの（63件）と、別のボックスのもの（27件）があります。

### B4 ボックスが地の文なしで連続している（792件）

例どうしと、定理の直後の証明は除いています。

| 連続の形 | 件数 |
| :-- | --: |
| Remark の直後にまとめ（Note） | 515 |
| Proof の直後に Example | 102 |
| Example の直後にまとめ | 50 |
| Example の直後に Remark | 22 |
| その他 | 103 |

トピック別では、2-3 が166件で最多です。続いて、1-2 が62件、2-1 が58件、2-5 が49件、2-2 が46件です。3-12 の1件を除き、3-12 以降のトピックにはありません。「以上を整理します。」のような短い地の文を挟めば、大半は解消します。

### B5 Remark・まとめ・タイトルの形式（44件）

- まとめ以外の Remark がない節: 30節（1-1 が15節、1-2 が11節、2-1 が4節）
- 「§N.M のまとめ」がない節: 2節（1-2）
- まとめが Note でなく Remark のボックス: 1節（1-1 §1.1）
- 内容を表さないタイトル（「Note」「Remark」だけ）: 9件（1-1 が8件、1-2 が1件）
- Proof のタイトルが「Proof」でない: 2件（1-1 §6.4 は小文字の「proof」、1-2 §1.1 は「証明の概略」）

### B6 常体で書くボックスに敬体が混ざっている（141ボックス）

定義・定理・証明・例・まとめのボックスは常体で書く規定ですが、「〜といいます」「〜です」が混ざっています。内訳は、1-2 が78、1-1 が31、2-5 が16、2-4 が10、4-13 が3、2-2・4-12・4-21 が1ずつです。

### B7 地の文の平均が600字未満の章（172章、28トピック）

特に少ないのは、3-9（全12章が380〜470字）、4-8（第5・8・9章が350字前後）、3-15・3-16・4-1（多くの章が400字前後）、2-5、2-7 第7章（338字）です。章ごとの数値は付録 B7 にあります。

### B8 図が1枚もない章（60章、29トピック）

多いのは、3-9（7章）、3-15（6章）、3-10・2-1・4-2（3章ずつ）です。式変形が中心で図が役に立たない章も含まれているので、章ごとに判断が必要です。一覧は付録 B8 にあります。

---

## C. 数式の書き方

### C1 BlockMath の1行が40字を超える（改行できるもの 118件）

内訳は、4-7 が23件、2-2 が20件、2-1 が13件、2-6・2-7 が8件ずつ、3-1 が7件などです。等号や「+」の前で改行できるのに、1行に収めているものです。改行の余地がないもの5件は、対象から外しました（付録 C1 の末尾に記載）。

### C2 極限・総和などの InlineMath に \displaystyle がない

- (a) lim、Σ、∫、⋃ など: 22件。内訳は、3-12 が5件、4-7・4-9 が4件ずつ、3-13・4-3 が3件ずつ、2-2・3-11・4-11 が1件ずつです。規定に明確に反するので、直すことを推奨します。
- (b) max、min、sup、inf に下付きの添字があるもの: 244件（22トピック）。ガイドの例には挙がっていない演算子なので、直すかどうかを判断してください。

### C3 地の文・タイトルの Unicode 数学記号（矢印以外 23件）

内訳は、次の4種類です。

- 「値 × 測度」「質量 × 速度」のように、言葉どうしの積を × で表したもの: 14件（タイトルの「多項式 × 指数関数の右辺」を含む）
- ボックスのタイトル内の「∞ / ∞ 型」「0 × ∞ 型」「L²」: 3件
- 地の文の「2×2 行列」「4/3πR³」「ε近傍」: 3件
- その他: 3件（1-1 §2.2 の行列の型を図示する部品の中の「×」、3-7 §9.3 の「誤差は ±3 ポイント」、4-9 §2.1 の「Δ 複体」）

言葉どうしの積は、数式にすると読みにくくなります。直すかどうかを判断してください。

### C4 冗長な「§X.X の Theorem …」（15件）

「§1.2 の Theorem 1.2-1」は、「Theorem 1.2-1」だけで足ります。番号のない「§1.1 の Remark」は、正しい書き方なので除いています。

---

## D. 本文を読んで見つけた個別の問題

### D1 4-20 §3.1 の記号の重複とモデルの書き漏らし

`topic4_20/chapter3/section4_20_3.1.tsx`

- L66〜70（Proposition 3.1-2 と Proof）: 記号 g を、パラメータの全単射 g: Θ → Λ と、分解定理の因子 g_θ(T(x)) の両方に使っています。どちらかの文字を変える必要があります。
- L24（Example 3.1-1）: 「ベルヌーイ標本」とタイトルにあるだけで、モデル（各観測値 x_i が確率 θ で 1、確率 1 − θ で 0 をとる独立な標本）が書かれていません。

### D2 1-2 §1.1 の証明と記述の食い違い

`topic1_2/chapter1/section1_2_1.1.tsx`

- L274（Theorem 1.1-2 の「証明の概略」）: 4つの場合のうち、r > 1 の場合しか扱っていません。
- L22〜23 と L117: 冒頭では「厳密な理論は実解析などで扱います」と書き、Definition 1.1-2 では「厳密な定義（ε-N 論法）は微積分学IIで扱う」と書いています。実際に ε-N 論法を扱うのは 2-2 第1章なので、冒頭の記述と食い違っています。また「微積分学II」は、正式な科目名の「微分積分学II」と違います。
- Definition 1.1-3（発散）は、定義ボックスなのに敬体で書かれています（B6 に含めています）。

### D3 1-1 §1.1 の Remark「矢印の始点は任意」

`topic1_1/chapter1/section1_1_1.1.tsx` L169〜173

ベクトルを「数を縦に並べたもの」と定義した直後に、「ベクトルは向きと大きさのみで決まります」と書いています。高校の幾何ベクトルの話であることを明記しないと、Definition 1.1-1 と食い違って読めます。

### D4 2-1 §3.6 の Remark で直交補空間を先取りしている

`topic2_1/chapter3/section2_1_3.6.tsx` L101

内積を定義するのは第8章ですが、第3章の Remark で直交補空間 W^⊥ を使っています。「第8章で扱う内積を使うと」のように、先取りであることを書くとよいです（軽微）。

### D5 3-12 §4.1 のファノ平面

A1 に含めました（2元体 𝔽₂ が前提科目にない）。

### D6 1-2 §1.1 の Note の使い方

`topic1_2/chapter1/section1_2_1.1.tsx` L139、L168

注意書きを、Note 型のボックスに「Remark」というタイトルで書いています。B1 と B5 に含めています。Remark 型にして、内容を表すタイトルを付けるのが規定の形です。

---

## E. 点検の限界

- 全節の通読はしていません。本文を読んだのは、記号が説明なしに初めて使われる約70箇所の前後、1-1 §1.1、1-2 §1.1、3-12 §4.1・§6.3、4-20 §3.1 です。
- 3-12 §6.3 と 4-20 §3.1 は、数値例と証明の筋を手で検算し、誤りはありませんでした（記号の問題を除く）。それ以外の節の証明と数値例は、確認していません。
- 図と本文の数値が一致しているかは、確認していません。
- 機械的な点検には誤検出が残っている可能性があります。直すときに1件ずつ確かめます。
- 演習の解答の正しさは確認していません。点検したのは、問題文の形式（A8）だけです。

---

## 付録 該当箇所の一覧

パスは `app/src/contents/` からの相対パス、数字は行番号です。

### 付録 B1 ボックスの種類とタイトルの不一致

- **1-2**（4件）
  - `topic1_2/chapter1/section1_2_1.1.tsx`: L139（type="note"、Remark）; L155（type="theorem"、Proposition 1.1-1）; L168（type="note"、Remark）; L184（type="theorem"、Corollary 1.1-1）
- **2-2**（1件）
  - `topic2_2/chapter2/section2_2_2.2.tsx`: L95（type="theorem"、Corollary 2.2-1）
- **4-11**（10件）
  - `topic4_11/chapter2/section4_11_2.1.tsx`: L76（type="theorem"、Corollary 2.1-1）
  - `topic4_11/chapter2/section4_11_2.2.tsx`: L75（type="theorem"、Corollary 2.2-1）; L104（type="theorem"、Corollary 2.2-2）
  - `topic4_11/chapter3/section4_11_3.3.tsx`: L50（type="theorem"、Corollary 3.3-1）
  - `topic4_11/chapter4/section4_11_4.2.tsx`: L72（type="theorem"、Corollary 4.2-1）
  - `topic4_11/chapter6/section4_11_6.1.tsx`: L59（type="theorem"、Corollary 6.1-1）
  - `topic4_11/chapter6/section4_11_6.2.tsx`: L47（type="theorem"、Corollary 6.2-1）
  - `topic4_11/chapter6/section4_11_6.3.tsx`: L46（type="theorem"、Corollary 6.3-1）
  - `topic4_11/chapter7/section4_11_7.2.tsx`: L65（type="theorem"、Corollary 7.2-1）
  - `topic4_11/chapter7/section4_11_7.3.tsx`: L65（type="theorem"、Corollary 7.3-1）
- **4-12**（20件）
  - `topic4_12/chapter1/section4_12_1.4.tsx`: L96（type="theorem"、Corollary 1.4-1）
  - `topic4_12/chapter2/section4_12_2.1.tsx`: L69（type="theorem"、Corollary 2.1-1）
  - `topic4_12/chapter2/section4_12_2.2.tsx`: L81（type="theorem"、Corollary 2.2-1）
  - `topic4_12/chapter3/section4_12_3.2.tsx`: L101（type="theorem"、Corollary 3.2-1）
  - `topic4_12/chapter4/section4_12_4.2.tsx`: L36（type="theorem"、Corollary 4.2-1）
  - `topic4_12/chapter4/section4_12_4.3.tsx`: L45（type="theorem"、Corollary 4.3-1）
  - `topic4_12/chapter4/section4_12_4.4.tsx`: L31（type="theorem"、Corollary 4.4-1）; L70（type="theorem"、Corollary 4.4-2）
  - `topic4_12/chapter6/section4_12_6.2.tsx`: L69（type="theorem"、Corollary 6.2-1）
  - `topic4_12/chapter6/section4_12_6.3.tsx`: L74（type="theorem"、Corollary 6.3-1）
  - `topic4_12/chapter6/section4_12_6.4.tsx`: L61（type="theorem"、Corollary 6.4-1）; L93（type="theorem"、Corollary 6.4-2）
  - `topic4_12/chapter7/section4_12_7.3.tsx`: L41（type="theorem"、Corollary 7.3-1）
  - `topic4_12/chapter7/section4_12_7.4.tsx`: L100（type="theorem"、Corollary 7.4-1）
  - `topic4_12/chapter8/section4_12_8.1.tsx`: L94（type="theorem"、Corollary 8.1-1）
  - `topic4_12/chapter8/section4_12_8.2.tsx`: L60（type="theorem"、Corollary 8.2-1）; L102（type="theorem"、Corollary 8.2-2）
  - `topic4_12/chapter8/section4_12_8.3.tsx`: L45（type="theorem"、Corollary 8.3-1）
  - `topic4_12/chapter8/section4_12_8.4.tsx`: L121（type="theorem"、Corollary 8.4-1）
  - `topic4_12/chapter8/section4_12_8.5.tsx`: L57（type="theorem"、Corollary 8.5-1）
- **4-13**（16件）
  - `topic4_13/chapter1/section4_13_1.4.tsx`: L56（type="theorem"、Corollary 1.4-1）
  - `topic4_13/chapter2/section4_13_2.2.tsx`: L54（type="theorem"、Corollary 2.2-1）; L77（type="theorem"、Corollary 2.2-2）
  - `topic4_13/chapter2/section4_13_2.3.tsx`: L32（type="theorem"、Corollary 2.3-1）
  - `topic4_13/chapter3/section4_13_3.3.tsx`: L73（type="theorem"、Corollary 3.3-1）
  - `topic4_13/chapter3/section4_13_3.5.tsx`: L48（type="theorem"、Corollary 3.5-1）; L109（type="theorem"、Corollary 3.5-2）
  - `topic4_13/chapter4/section4_13_4.1.tsx`: L41（type="theorem"、Corollary 4.1-1）
  - `topic4_13/chapter4/section4_13_4.3.tsx`: L68（type="theorem"、Corollary 4.3-1）
  - `topic4_13/chapter5/section4_13_5.2.tsx`: L113（type="theorem"、Corollary 5.2-1）
  - `topic4_13/chapter5/section4_13_5.3.tsx`: L60（type="theorem"、Corollary 5.3-1）; L95（type="theorem"、Corollary 5.3-2）
  - `topic4_13/chapter5/section4_13_5.4.tsx`: L70（type="theorem"、Corollary 5.4-1）
  - `topic4_13/chapter5/section4_13_5.5.tsx`: L155（type="theorem"、Corollary 5.5-1）
  - `topic4_13/chapter6/section4_13_6.1.tsx`: L70（type="theorem"、Corollary 6.1-1）
  - `topic4_13/chapter6/section4_13_6.2.tsx`: L78（type="theorem"、Corollary 6.2-1）
- **4-14**（3件）
  - `topic4_14/chapter1/section4_14_1.2.tsx`: L36（type="theorem"、Corollary 1.2-1）
  - `topic4_14/chapter2/section4_14_2.1.tsx`: L62（type="theorem"、Corollary 2.1-1）
  - `topic4_14/chapter2/section4_14_2.3.tsx`: L76（type="theorem"、Corollary 2.3-1）
- **4-15**（9件）
  - `topic4_15/chapter1/section4_15_1.2.tsx`: L87（type="theorem"、Corollary 1.2-1）
  - `topic4_15/chapter1/section4_15_1.3.tsx`: L77（type="theorem"、Corollary 1.3-1）
  - `topic4_15/chapter2/section4_15_2.2.tsx`: L67（type="theorem"、Corollary 2.2-1）
  - `topic4_15/chapter3/section4_15_3.1.tsx`: L96（type="theorem"、Corollary 3.1-1）
  - `topic4_15/chapter3/section4_15_3.2.tsx`: L38（type="theorem"、Corollary 3.2-1）
  - `topic4_15/chapter3/section4_15_3.4.tsx`: L93（type="theorem"、Corollary 3.4-1）
  - `topic4_15/chapter3/section4_15_3.5.tsx`: L151（type="theorem"、Corollary 3.5-1）
  - `topic4_15/chapter5/section4_15_5.3.tsx`: L92（type="theorem"、Corollary 5.3-1）
  - `topic4_15/chapter5/section4_15_5.5.tsx`: L129（type="theorem"、Corollary 5.5-1）
- **4-16**（2件）
  - `topic4_16/chapter1/section4_16_1.1.tsx`: L50（type="theorem"、Corollary 1.1-1）
  - `topic4_16/chapter7/section4_16_7.4.tsx`: L43（type="theorem"、Corollary 7.4-1）
- **4-17**（4件）
  - `topic4_17/chapter3/section4_17_3.1.tsx`: L96（type="theorem"、Corollary 3.1-1）
  - `topic4_17/chapter3/section4_17_3.3.tsx`: L64（type="theorem"、Corollary 3.3-1）
  - `topic4_17/chapter4/section4_17_4.2.tsx`: L83（type="theorem"、Corollary 4.2-1）
  - `topic4_17/chapter5/section4_17_5.4.tsx`: L72（type="theorem"、Corollary 5.4-1）
- **4-18**（6件）
  - `topic4_18/chapter1/section4_18_1.4.tsx`: L94（type="theorem"、Corollary 1.4-1）
  - `topic4_18/chapter2/section4_18_2.1.tsx`: L84（type="theorem"、Corollary 2.1-1）
  - `topic4_18/chapter2/section4_18_2.4.tsx`: L93（type="theorem"、Corollary 2.4-1）
  - `topic4_18/chapter4/section4_18_4.4.tsx`: L83（type="theorem"、Corollary 4.4-1）
  - `topic4_18/chapter4/section4_18_4.5.tsx`: L102（type="theorem"、Corollary 4.5-1）
  - `topic4_18/chapter5/section4_18_5.5.tsx`: L94（type="theorem"、Corollary 5.5-1）
- **4-19**（8件）
  - `topic4_19/chapter1/section4_19_1.2.tsx`: L66（type="theorem"、Corollary 1.2-1）
  - `topic4_19/chapter2/section4_19_2.1.tsx`: L59（type="theorem"、Corollary 2.1-1）
  - `topic4_19/chapter2/section4_19_2.4.tsx`: L60（type="theorem"、Corollary 2.4-1）
  - `topic4_19/chapter2/section4_19_2.5.tsx`: L53（type="theorem"、Corollary 2.5-1）; L66（type="theorem"、Corollary 2.5-2）
  - `topic4_19/chapter3/section4_19_3.3.tsx`: L57（type="theorem"、Corollary 3.3-1）
  - `topic4_19/chapter3/section4_19_3.4.tsx`: L74（type="theorem"、Corollary 3.4-1）
  - `topic4_19/chapter4/section4_19_4.2.tsx`: L92（type="theorem"、Corollary 4.2-1）
- **4-20**（6件）
  - `topic4_20/chapter3/section4_20_3.3.tsx`: L46（type="theorem"、Corollary 3.3-1）
  - `topic4_20/chapter4/section4_20_4.2.tsx`: L60（type="theorem"、Corollary 4.2-1）
  - `topic4_20/chapter5/section4_20_5.4.tsx`: L78（type="theorem"、Corollary 5.4-1）
  - `topic4_20/chapter6/section4_20_6.2.tsx`: L46（type="theorem"、Corollary 6.2-1）
  - `topic4_20/chapter7/section4_20_7.2.tsx`: L73（type="theorem"、Corollary 7.2-1）
  - `topic4_20/chapter8/section4_20_8.3.tsx`: L57（type="theorem"、Corollary 8.3-1）
- **4-21**（9件）
  - `topic4_21/chapter1/section4_21_1.4.tsx`: L60（type="theorem"、Corollary 1.4-1）
  - `topic4_21/chapter2/section4_21_2.5.tsx`: L88（type="theorem"、Corollary 2.5-1）
  - `topic4_21/chapter2/section4_21_2.7.tsx`: L85（type="theorem"、Corollary 2.7-1）
  - `topic4_21/chapter3/section4_21_3.7.tsx`: L78（type="theorem"、Corollary 3.7-1）
  - `topic4_21/chapter4/section4_21_4.4.tsx`: L88（type="theorem"、Corollary 4.4-1）
  - `topic4_21/chapter5/section4_21_5.4.tsx`: L94（type="theorem"、Corollary 5.4-1）
  - `topic4_21/chapter6/section4_21_6.2.tsx`: L36（type="theorem"、Corollary 6.2-1）; L97（type="theorem"、Corollary 6.2-2）
  - `topic4_21/chapter6/section4_21_6.4.tsx`: L50（type="theorem"、Corollary 6.4-1）
- **A-1**（13件）
  - `topicA_1/chapter10/sectionA_1_10.2.tsx`: L93（type="theorem"、Corollary 10.2-1）
  - `topicA_1/chapter10/sectionA_1_10.3.tsx`: L81（type="theorem"、Corollary 10.3-1）
  - `topicA_1/chapter1/sectionA_1_1.4.tsx`: L69（type="theorem"、Corollary 1.4-1）
  - `topicA_1/chapter5/sectionA_1_5.3.tsx`: L44（type="theorem"、Corollary 5.3-1）
  - `topicA_1/chapter5/sectionA_1_5.5.tsx`: L56（type="theorem"、Corollary 5.5-1）
  - `topicA_1/chapter6/sectionA_1_6.2.tsx`: L42（type="theorem"、Corollary 6.2-1）
  - `topicA_1/chapter6/sectionA_1_6.3.tsx`: L43（type="theorem"、Corollary 6.3-1）; L56（type="theorem"、Corollary 6.3-2）; L95（type="theorem"、Corollary 6.3-3）
  - `topicA_1/chapter8/sectionA_1_8.2.tsx`: L55（type="theorem"、Corollary 8.2-1）
  - `topicA_1/chapter9/sectionA_1_9.3.tsx`: L73（type="theorem"、Corollary 9.3-1）
  - `topicA_1/chapter9/sectionA_1_9.4.tsx`: L61（type="theorem"、Corollary 9.4-1）
  - `topicA_1/chapter9/sectionA_1_9.5.tsx`: L74（type="theorem"、Corollary 9.5-1）

### 付録 B2 定理・命題の直後に Proof がない

- **1-1**（12件）
  - `topic1_1/chapter1/section1_1_1.2.tsx`: L158 Proposition 1.2-1
  - `topic1_1/chapter1/section1_1_1.3.tsx`: L51 Proposition 1.3-1; L103 Proposition 1.3-2; L166 Proposition 1.3-3
  - `topic1_1/chapter2/section1_1_2.4.tsx`: L36 Theorem 2.4-1; L72 Theorem 2.4-2
  - `topic1_1/chapter3/section1_1_3.3.tsx`: L25 Proposition 3.3-1
  - `topic1_1/chapter4/section1_1_4.5.tsx`: L24 Theorem 4.5-1; L40 Theorem 4.5-2
  - `topic1_1/chapter5/section1_1_5.2.tsx`: L26 Proposition 5.2-1; L91 Theorem 5.2-1
  - `topic1_1/chapter5/section1_1_5.3.tsx`: L26 Proposition 5.3-1
- **1-2**（39件）
  - `topic1_2/chapter1/section1_2_1.1.tsx`: L134 Theorem 1.1-1; L155 Proposition 1.1-1; L184 Corollary 1.1-1; L310 Theorem 1.1-3
  - `topic1_2/chapter1/section1_2_1.2.tsx`: L27 Theorem 1.2-1; L148 Theorem 1.2-2; L203 Theorem 1.2-3; L311 Theorem 1.2-4; L352 Corollary 1.2-1
  - `topic1_2/chapter1/section1_2_1.3.tsx`: L113 Theorem 1.3-1; L235 Proposition 1.3-1
  - `topic1_2/chapter1/section1_2_1.4.tsx`: L104 Proposition 1.4-1; L165 Theorem 1.4-1; L244 Theorem 1.4-2
  - `topic1_2/chapter2/section1_2_2.2.tsx`: L28 Proposition 2.2-1
  - `topic1_2/chapter2/section1_2_2.5.tsx`: L84 Theorem 2.5-1
  - `topic1_2/chapter2/section1_2_2.7.tsx`: L127 Proposition 2.7-1; L219 Proposition 2.7-2
  - `topic1_2/chapter3/section1_2_3.2.tsx`: L124 Proposition 3.2-2; L135 Proposition 3.2-3
  - `topic1_2/chapter3/section1_2_3.4.tsx`: L98 Proposition 3.4-1
  - `topic1_2/chapter3/section1_2_3.5.tsx`: L94 Proposition 3.5-1
  - `topic1_2/chapter3/section1_2_3.6.tsx`: L29 Proposition 3.6-1; L76 Proposition 3.6-2
  - `topic1_2/chapter4/section1_2_4.2.tsx`: L117 Theorem 4.2-3
  - `topic1_2/chapter4/section1_2_4.3.tsx`: L140 Proposition 4.3-1
  - `topic1_2/chapter5/section1_2_5.2.tsx`: L101 Theorem 5.2-1
  - `topic1_2/chapter5/section1_2_5.3.tsx`: L105 Proposition 5.3-1
  - `topic1_2/chapter5/section1_2_5.4.tsx`: L94 Proposition 5.4-1
  - `topic1_2/chapter5/section1_2_5.5.tsx`: L34 Proposition 5.5-1; L65 Theorem 5.5-1; L124 Theorem 5.5-2
  - `topic1_2/chapter6/section1_2_6.1.tsx`: L48 Proposition 6.1-1
  - `topic1_2/chapter6/section1_2_6.2.tsx`: L69 Theorem 6.2-1
  - `topic1_2/chapter6/section1_2_6.3.tsx`: L41 Theorem 6.3-1; L52 Theorem 6.3-2
  - `topic1_2/chapter6/section1_2_6.4.tsx`: L31 Proposition 6.4-1; L95 Proposition 6.4-2; L126 Proposition 6.4-3
- **2-1**（116件）
  - `topic2_1/chapter10/section2_1_10.1.tsx`: L41 Theorem 10.1-1; L79 Proposition 10.1-1; L107 Proposition 10.1-2
  - `topic2_1/chapter10/section2_1_10.2.tsx`: L69 Proposition 10.2-1; L99 Proposition 10.2-2
  - `topic2_1/chapter10/section2_1_10.3.tsx`: L43 Proposition 10.3-1; L64 Proposition 10.3-2
  - `topic2_1/chapter11/section2_1_11.1.tsx`: L19 Lemma 11.1-1; L52 Theorem 11.1-1
  - `topic2_1/chapter11/section2_1_11.2.tsx`: L22 Theorem 11.2-1; L98 Proposition 11.2-1
  - `topic2_1/chapter11/section2_1_11.3.tsx`: L22 Theorem 11.3-1; L62 Proposition 11.3-1
  - `topic2_1/chapter11/section2_1_11.4.tsx`: L67 Lemma 11.4-1; L105 Theorem 11.4-1; L148 Corollary 11.4-1
  - `topic2_1/chapter12/section2_1_12.1.tsx`: L49 Proposition 12.1-1; L119 Proposition 12.1-2
  - `topic2_1/chapter12/section2_1_12.2.tsx`: L78 Theorem 12.2-1; L126 Theorem 12.2-2
  - `topic2_1/chapter12/section2_1_12.3.tsx`: L22 Theorem 12.3-1; L125 Proposition 12.3-1
  - `topic2_1/chapter12/section2_1_12.4.tsx`: L41 Theorem 12.4-1; L75 Proposition 12.4-1
  - `topic2_1/chapter13/section2_1_13.1.tsx`: L22 Theorem 13.1-1; L100 Proposition 13.1-1; L135 Proposition 13.1-2
  - `topic2_1/chapter13/section2_1_13.2.tsx`: L24 Theorem 13.2-1; L91 Proposition 13.2-1
  - `topic2_1/chapter13/section2_1_13.3.tsx`: L60 Proposition 13.3-1
  - `topic2_1/chapter13/section2_1_13.4.tsx`: L23 Theorem 13.4-1; L96 Proposition 13.4-1
  - `topic2_1/chapter14/section2_1_14.1.tsx`: L70 Theorem 14.1-1; L172 Proposition 14.1-1
  - `topic2_1/chapter14/section2_1_14.2.tsx`: L19 Proposition 14.2-1; L126 Proposition 14.2-2
  - `topic2_1/chapter14/section2_1_14.3.tsx`: L42 Proposition 14.3-1; L77 Theorem 14.3-1
  - `topic2_1/chapter14/section2_1_14.4.tsx`: L54 Proposition 14.4-1; L95 Proposition 14.4-2
  - `topic2_1/chapter14/section2_1_14.5.tsx`: L18 Theorem 14.5-1; L53 Proposition 14.5-1
  - `topic2_1/chapter1/section2_1_1.1.tsx`: L79 Proposition 1.1-1
  - `topic2_1/chapter1/section2_1_1.3.tsx`: L39 Theorem 1.3-1
  - `topic2_1/chapter1/section2_1_1.4.tsx`: L74 Proposition 1.4-1
  - `topic2_1/chapter1/section2_1_1.5.tsx`: L53 Proposition 1.5-1; L106 Theorem 1.5-1; L196 Theorem 1.5-2
  - `topic2_1/chapter2/section2_1_2.1.tsx`: L121 Proposition 2.1-1; L153 Proposition 2.1-2
  - `topic2_1/chapter2/section2_1_2.2.tsx`: L25 Proposition 2.2-1; L107 Theorem 2.2-1; L146 Proposition 2.2-2
  - `topic2_1/chapter2/section2_1_2.3.tsx`: L85 Proposition 2.3-1; L113 Lemma 2.3-1; L135 Theorem 2.3-1
  - `topic2_1/chapter2/section2_1_2.4.tsx`: L63 Theorem 2.4-1; L107 Proposition 2.4-1; L145 Proposition 2.4-2
  - `topic2_1/chapter2/section2_1_2.5.tsx`: L58 Proposition 2.5-1; L113 Theorem 2.5-1
  - `topic2_1/chapter3/section2_1_3.1.tsx`: L80 Proposition 3.1-1; L117 Proposition 3.1-2
  - `topic2_1/chapter3/section2_1_3.2.tsx`: L84 Proposition 3.2-1; L126 Proposition 3.2-2; L167 Proposition 3.2-3; L207 Proposition 3.2-4
  - `topic2_1/chapter3/section2_1_3.3.tsx`: L20 Theorem 3.3-1; L144 Corollary 3.3-1; L201 Corollary 3.3-2
  - `topic2_1/chapter3/section2_1_3.4.tsx`: L84 Proposition 3.4-1; L117 Proposition 3.4-2
  - `topic2_1/chapter3/section2_1_3.5.tsx`: L35 Theorem 3.5-1; L141 Proposition 3.5-1
  - `topic2_1/chapter4/section2_1_4.1.tsx`: L81 Proposition 4.1-1
  - `topic2_1/chapter4/section2_1_4.2.tsx`: L57 Theorem 4.2-1
  - `topic2_1/chapter4/section2_1_4.3.tsx`: L69 Proposition 4.3-1; L143 Proposition 4.3-2
  - `topic2_1/chapter4/section2_1_4.4.tsx`: L67 Proposition 4.4-1; L95 Theorem 4.4-1
  - `topic2_1/chapter5/section2_1_5.2.tsx`: L47 Proposition 5.2-1; L107 Theorem 5.2-1
  - `topic2_1/chapter5/section2_1_5.3.tsx`: L100 Proposition 5.3-1; L132 Proposition 5.3-2
  - `topic2_1/chapter5/section2_1_5.4.tsx`: L44 Proposition 5.4-1; L133 Proposition 5.4-2
  - `topic2_1/chapter5/section2_1_5.5.tsx`: L21 Theorem 5.5-1; L119 Corollary 5.5-1
  - `topic2_1/chapter6/section2_1_6.1.tsx`: L46 Proposition 6.1-1; L72 Theorem 6.1-1; L116 Corollary 6.1-1
  - `topic2_1/chapter6/section2_1_6.2.tsx`: L101 Proposition 6.2-1
  - `topic2_1/chapter6/section2_1_6.4.tsx`: L64 Proposition 6.4-1
  - `topic2_1/chapter7/section2_1_7.1.tsx`: L56 Theorem 7.1-1
  - `topic2_1/chapter7/section2_1_7.2.tsx`: L98 Theorem 7.2-1
  - `topic2_1/chapter7/section2_1_7.3.tsx`: L41 Proposition 7.3-1; L63 Theorem 7.3-1; L108 Proposition 7.3-2
  - `topic2_1/chapter7/section2_1_7.4.tsx`: L44 Proposition 7.4-1
  - `topic2_1/chapter8/section2_1_8.2.tsx`: L71 Proposition 8.2-1; L107 Theorem 8.2-1
  - `topic2_1/chapter8/section2_1_8.3.tsx`: L18 Theorem 8.3-1
  - `topic2_1/chapter8/section2_1_8.4.tsx`: L43 Proposition 8.4-1; L97 Proposition 8.4-2; L145 Theorem 8.4-1
  - `topic2_1/chapter8/section2_1_8.5.tsx`: L50 Proposition 8.5-1; L84 Theorem 8.5-1; L179 Proposition 8.5-2
  - `topic2_1/chapter9/section2_1_9.1.tsx`: L60 Proposition 9.1-1; L102 Proposition 9.1-2; L155 Proposition 9.1-3
  - `topic2_1/chapter9/section2_1_9.2.tsx`: L28 Theorem 9.2-1
  - `topic2_1/chapter9/section2_1_9.3.tsx`: L78 Corollary 9.3-1
  - `topic2_1/chapter9/section2_1_9.4.tsx`: L21 Theorem 9.4-1; L92 Proposition 9.4-1; L118 Proposition 9.4-2
- **2-2**（5件）
  - `topic2_2/chapter5/section2_2_5.4.tsx`: L56 Proposition 5.4-1
  - `topic2_2/chapter7/section2_2_7.2.tsx`: L22 Theorem 7.2-1
  - `topic2_2/chapter7/section2_2_7.3.tsx`: L22 Theorem 7.3-1
  - `topic2_2/chapter8/section2_2_8.1.tsx`: L32 Theorem 8.1-1
  - `topic2_2/chapter9/section2_2_9.2.tsx`: L52 Theorem 9.2-2
- **2-3**（2件）
  - `topic2_3/chapter5/section2_3_5.2.tsx`: L18 Theorem 5.2-1
  - `topic2_3/chapter5/section2_3_5.3.tsx`: L23 Theorem 5.3-1
- **2-4**（1件）
  - `topic2_4/chapter6/section2_4_6.4.tsx`: L22 Theorem 6.4-1

### 付録 B3 定義の直後に Example がない

- **1-1**（18件）
  - `topic1_1/chapter1/section1_1_1.1.tsx`: L62 Definition 1.1-1（次は地の文）; L118 Definition 1.1-2（次は地の文）
  - `topic1_1/chapter1/section1_1_1.2.tsx`: L27 Definition 1.2-1（次はremark）; L90 Definition 1.2-2（次はremark）
  - `topic1_1/chapter1/section1_1_1.4.tsx`: L150 Definition 1.4-1（次はnote）
  - `topic1_1/chapter2/section1_1_2.1.tsx`: L25 Definition 2.1-1（次はremark）; L134 Definition 2.1-3（次は地の文）
  - `topic1_1/chapter2/section1_1_2.2.tsx`: L90 Definition 2.2-2（次はnote）
  - `topic1_1/chapter2/section1_1_2.4.tsx`: L27 Definition 2.4-1（次は地の文）; L60 Definition 2.4-2（次はtheorem）; L97 Definition 2.4-3（次はremark）
  - `topic1_1/chapter4/section1_1_4.2.tsx`: L28 Definition 4.2-1（次はremark）
  - `topic1_1/chapter4/section1_1_4.3.tsx`: L27 Definition 4.3-1（次は地の文）
  - `topic1_1/chapter4/section1_1_4.5.tsx`: L83 Definition 4.5-1（次はtheorem）
  - `topic1_1/chapter5/section1_1_5.1.tsx`: L28 Definition 5.1-1（次はnote）
  - `topic1_1/chapter5/section1_1_5.2.tsx`: L78 Definition 5.2-1（次はtheorem）
  - `topic1_1/chapter6/section1_1_6.2.tsx`: L122 Definition 6.2-2（次は地の文）
  - `topic1_1/chapter6/section1_1_6.4.tsx`: L26 Definition 6.4-1（次は地の文）
- **1-2**（35件）
  - `topic1_2/chapter1/section1_2_1.1.tsx`: L42 Definition 1.1-1（次は地の文）; L110 Definition 1.1-2（次は地の文）
  - `topic1_2/chapter1/section1_2_1.2.tsx`: L104 Definition 1.2-1（次は地の文）; L241 Definition 1.2-2（次は地の文）
  - `topic1_2/chapter1/section1_2_1.3.tsx`: L30 Definition 1.3-1（次は地の文）; L95 Definition 1.3-2（次は地の文）; L182 Definition 1.3-3（次は地の文）
  - `topic1_2/chapter1/section1_2_1.4.tsx`: L26 Definition 1.4-1（次は地の文）
  - `topic1_2/chapter2/section1_2_2.1.tsx`: L30 Definition 2.1-1（次はremark）
  - `topic1_2/chapter2/section1_2_2.6.tsx`: L25 Definition 2.6-1（次はremark）
  - `topic1_2/chapter2/section1_2_2.7.tsx`: L138 Definition 2.7-1（次は地の文）; L203 Definition 2.7-2（次はproposition）
  - `topic1_2/chapter3/section1_2_3.1.tsx`: L26 Definition 3.1-1（次はremark）; L46 Definition 3.1-2（次は地の文）
  - `topic1_2/chapter3/section1_2_3.2.tsx`: L28 Definition 3.2-1（次は地の文）; L42 Definition 3.2-2（次はremark）; L74 Definition 3.2-3（次は地の文）
  - `topic1_2/chapter4/section1_2_4.1.tsx`: L29 Definition 4.1-1（次はdefinition）
  - `topic1_2/chapter4/section1_2_4.2.tsx`: L181 Definition 4.2-1（次はproposition）
  - `topic1_2/chapter4/section1_2_4.3.tsx`: L25 Definition 4.3-1（次はremark）
  - `topic1_2/chapter4/section1_2_4.4.tsx`: L30 Definition 4.4-1（次は地の文）; L86 Definition 4.4-2（次は地の文）
  - `topic1_2/chapter5/section1_2_5.1.tsx`: L29 Definition 5.1-1（次はdefinition）; L134 Definition 5.1-4（次はnote）
  - `topic1_2/chapter5/section1_2_5.2.tsx`: L71 Definition 5.2-2（次は地の文）
  - `topic1_2/chapter5/section1_2_5.3.tsx`: L28 Definition 5.3-1（次はdefinition）; L46 Definition 5.3-2（次は地の文）
  - `topic1_2/chapter5/section1_2_5.5.tsx`: L22 Definition 5.5-1（次は地の文）; L54 Definition 5.5-2（次は地の文）
  - `topic1_2/chapter6/section1_2_6.1.tsx`: L25 Definition 6.1-1（次はremark）
  - `topic1_2/chapter6/section1_2_6.2.tsx`: L23 Definition 6.2-1（次はremark）
  - `topic1_2/chapter6/section1_2_6.3.tsx`: L29 Definition 6.3-1（次は地の文）
  - `topic1_2/chapter6/section1_2_6.4.tsx`: L24 Definition 6.4-1（次はproposition）; L88 Definition 6.4-2（次はproposition）; L112 Definition 6.4-3（次は地の文）
- **2-3**（3件）
  - `topic2_3/chapter10/section2_3_10.1.tsx`: L125 Definition 10.1-2（次はproposition）
  - `topic2_3/chapter5/section2_3_5.4.tsx`: L23 Definition 5.4-1（次は地の文）
  - `topic2_3/chapter7/section2_3_7.1.tsx`: L24 Definition 7.1-1（次は地の文）
- **2-4**（9件）
  - `topic2_4/chapter1/section2_4_1.3.tsx`: L22 Definition 1.3-1（次は地の文）
  - `topic2_4/chapter2/section2_4_2.1.tsx`: L23 Definition 2.1-1（次は地の文）; L112 Definition 2.1-2（次は地の文）; L184 Definition 2.1-3（次は地の文）; L246 Definition 2.1-4（次は地の文）
  - `topic2_4/chapter2/section2_4_2.2.tsx`: L23 Definition 2.2-1（次は地の文）
  - `topic2_4/chapter2/section2_4_2.3.tsx`: L23 Definition 2.3-1（次は地の文）
  - `topic2_4/chapter4/section2_4_4.4.tsx`: L22 Definition 4.4-1（次は地の文）
  - `topic2_4/chapter5/section2_4_5.3.tsx`: L24 Definition 5.3-1（次は地の文）
- **2-5**（8件）
  - `topic2_5/chapter10/section2_5_10.1.tsx`: L86 Definition 10.1-2（次は地の文）
  - `topic2_5/chapter10/section2_5_10.5.tsx`: L23 Definition 10.5-1（次は地の文）
  - `topic2_5/chapter10/section2_5_10.6.tsx`: L22 Definition 10.6-1（次は地の文）
  - `topic2_5/chapter7/section2_5_7.3.tsx`: L121 Definition 7.3-1（次は地の文）
  - `topic2_5/chapter8/section2_5_8.1.tsx`: L21 Definition 8.1-1（次は地の文）
  - `topic2_5/chapter8/section2_5_8.4.tsx`: L61 Definition 8.4-2（次は地の文）
  - `topic2_5/chapter9/section2_5_9.1.tsx`: L24 Definition 9.1-1（次は地の文）
  - `topic2_5/chapter9/section2_5_9.3.tsx`: L21 Definition 9.3-1（次は地の文）
- **4-7**（1件）
  - `topic4_7/chapter1/section4_7_1.3.tsx`: L84 Definition 1.3-3（次は地の文）
- **4-10**（10件）
  - `topic4_10/chapter4/section4_10_4.4.tsx`: L16 Definition 4.4-1（次は地の文）
  - `topic4_10/chapter5/section4_10_5.3.tsx`: L85 Definition 5.3-2（次は地の文）
  - `topic4_10/chapter6/section4_10_6.1.tsx`: L67 Definition 6.1-2（次は地の文）
  - `topic4_10/chapter6/section4_10_6.2.tsx`: L16 Definition 6.2-1（次は地の文）
  - `topic4_10/chapter6/section4_10_6.3.tsx`: L27 Definition 6.3-2（次は地の文）; L71 Definition 6.3-4（次は地の文）
  - `topic4_10/chapter6/section4_10_6.5.tsx`: L16 Definition 6.5-1（次は地の文）
  - `topic4_10/chapter7/section4_10_7.2.tsx`: L16 Definition 7.2-1（次は地の文）
  - `topic4_10/chapter7/section4_10_7.3.tsx`: L16 Definition 7.3-1（次は地の文）
  - `topic4_10/chapter7/section4_10_7.4.tsx`: L16 Definition 7.4-1（次は地の文）
- **4-15**（3件）
  - `topic4_15/chapter1/section4_15_1.2.tsx`: L17 Definition 1.2-1（次は地の文）
  - `topic4_15/chapter4/section4_15_4.2.tsx`: L119 Definition 4.2-3（次は地の文）
  - `topic4_15/chapter4/section4_15_4.4.tsx`: L69 Definition 4.4-1（次は地の文）
- **4-16**（1件）
  - `topic4_16/chapter6/section4_16_6.1.tsx`: L60 Definition 6.1-2（次は地の文）
- **A-1**（2件）
  - `topicA_1/chapter1/sectionA_1_1.3.tsx`: L37 Definition 1.3-2（次は地の文）
  - `topicA_1/chapter2/sectionA_1_2.1.tsx`: L56 Definition 2.1-2（次は地の文）

### 付録 B4 ボックスが地の文なしで連続（節ごとの件数）

- **1-1**（34件）: `section1_1_1.1.tsx` 2, `section1_1_1.2.tsx` 6, `section1_1_1.3.tsx` 1, `section1_1_1.4.tsx` 2, `section1_1_2.1.tsx` 2, `section1_1_2.2.tsx` 3, `section1_1_2.3.tsx` 1, `section1_1_2.4.tsx` 2, `section1_1_3.1.tsx` 1, `section1_1_3.2.tsx` 1, `section1_1_3.3.tsx` 1, `section1_1_4.2.tsx` 1, `section1_1_4.3.tsx` 1, `section1_1_4.5.tsx` 2, `section1_1_5.1.tsx` 2, `section1_1_5.2.tsx` 3, `section1_1_6.2.tsx` 2, `section1_1_6.4.tsx` 1
- **1-2**（62件）: `section1_2_1.1.tsx` 5, `section1_2_1.3.tsx` 1, `section1_2_2.1.tsx` 3, `section1_2_2.2.tsx` 3, `section1_2_2.3.tsx` 4, `section1_2_2.5.tsx` 1, `section1_2_2.6.tsx` 3, `section1_2_2.7.tsx` 3, `section1_2_3.1.tsx` 2, `section1_2_3.2.tsx` 3, `section1_2_3.4.tsx` 4, `section1_2_3.5.tsx` 4, `section1_2_3.6.tsx` 2, `section1_2_4.1.tsx` 1, `section1_2_4.2.tsx` 3, `section1_2_4.3.tsx` 3, `section1_2_4.4.tsx` 1, `section1_2_5.1.tsx` 2, `section1_2_5.2.tsx` 1, `section1_2_5.3.tsx` 2, `section1_2_5.4.tsx` 2, `section1_2_5.5.tsx` 2, `section1_2_6.1.tsx` 1, `section1_2_6.2.tsx` 2, `section1_2_6.3.tsx` 1, `section1_2_6.4.tsx` 3
- **2-1**（58件）: `section2_1_10.1.tsx` 1, `section2_1_10.2.tsx` 1, `section2_1_11.1.tsx` 1, `section2_1_11.2.tsx` 1, `section2_1_11.3.tsx` 1, `section2_1_11.4.tsx` 1, `section2_1_12.1.tsx` 1, `section2_1_12.2.tsx` 1, `section2_1_12.3.tsx` 1, `section2_1_12.4.tsx` 1, `section2_1_13.1.tsx` 1, `section2_1_13.2.tsx` 1, `section2_1_13.3.tsx` 1, `section2_1_13.4.tsx` 1, `section2_1_14.1.tsx` 1, `section2_1_14.2.tsx` 1, `section2_1_14.3.tsx` 1, `section2_1_14.4.tsx` 1, `section2_1_14.5.tsx` 1, `section2_1_1.1.tsx` 1, `section2_1_1.2.tsx` 1, `section2_1_1.3.tsx` 1, `section2_1_1.4.tsx` 1, `section2_1_2.1.tsx` 1, `section2_1_2.2.tsx` 1, `section2_1_2.3.tsx` 1, `section2_1_2.4.tsx` 1, `section2_1_2.5.tsx` 1, `section2_1_3.1.tsx` 1, `section2_1_3.2.tsx` 1, `section2_1_3.3.tsx` 1, `section2_1_3.4.tsx` 1, `section2_1_3.5.tsx` 1, `section2_1_4.1.tsx` 1, `section2_1_4.2.tsx` 1, `section2_1_4.3.tsx` 1, `section2_1_4.4.tsx` 1, `section2_1_5.1.tsx` 1, `section2_1_5.2.tsx` 1, `section2_1_5.3.tsx` 1, `section2_1_5.4.tsx` 1, `section2_1_5.5.tsx` 1, `section2_1_6.1.tsx` 1, `section2_1_6.2.tsx` 1, `section2_1_6.4.tsx` 1, `section2_1_7.1.tsx` 1, `section2_1_7.2.tsx` 1, `section2_1_7.3.tsx` 1, `section2_1_7.4.tsx` 1, `section2_1_8.1.tsx` 1, `section2_1_8.2.tsx` 1, `section2_1_8.3.tsx` 1, `section2_1_8.4.tsx` 1, `section2_1_8.5.tsx` 1, `section2_1_9.1.tsx` 1, `section2_1_9.2.tsx` 1, `section2_1_9.3.tsx` 1, `section2_1_9.4.tsx` 1
- **2-2**（46件）: `section2_2_10.1.tsx` 1, `section2_2_10.2.tsx` 1, `section2_2_10.3.tsx` 1, `section2_2_10.4.tsx` 1, `section2_2_10.5.tsx` 1, `section2_2_11.1.tsx` 1, `section2_2_11.2.tsx` 1, `section2_2_11.3.tsx` 1, `section2_2_11.4.tsx` 1, `section2_2_12.1.tsx` 1, `section2_2_12.2.tsx` 1, `section2_2_12.3.tsx` 1, `section2_2_12.4.tsx` 1, `section2_2_1.1.tsx` 1, `section2_2_1.2.tsx` 1, `section2_2_1.3.tsx` 1, `section2_2_1.4.tsx` 1, `section2_2_2.1.tsx` 1, `section2_2_2.2.tsx` 1, `section2_2_2.3.tsx` 1, `section2_2_2.4.tsx` 1, `section2_2_3.1.tsx` 1, `section2_2_3.2.tsx` 1, `section2_2_3.3.tsx` 1, `section2_2_3.4.tsx` 1, `section2_2_4.1.tsx` 1, `section2_2_4.2.tsx` 1, `section2_2_4.3.tsx` 1, `section2_2_4.4.tsx` 1, `section2_2_5.1.tsx` 1, `section2_2_5.2.tsx` 1, `section2_2_5.3.tsx` 1, `section2_2_5.4.tsx` 1, `section2_2_6.1.tsx` 1, `section2_2_6.2.tsx` 1, `section2_2_6.3.tsx` 1, `section2_2_6.4.tsx` 1, `section2_2_7.2.tsx` 1, `section2_2_7.3.tsx` 1, `section2_2_7.5.tsx` 1, `section2_2_8.1.tsx` 1, `section2_2_8.3.tsx` 1, `section2_2_8.4.tsx` 1, `section2_2_9.2.tsx` 1, `section2_2_9.3.tsx` 1, `section2_2_9.4.tsx` 1
- **2-3**（166件）: `section2_3_10.1.tsx` 4, `section2_3_10.2.tsx` 3, `section2_3_10.3.tsx` 6, `section2_3_10.4.tsx` 3, `section2_3_11.1.tsx` 3, `section2_3_11.2.tsx` 4, `section2_3_11.3.tsx` 6, `section2_3_1.2.tsx` 2, `section2_3_1.3.tsx` 2, `section2_3_1.4.tsx` 1, `section2_3_2.1.tsx` 4, `section2_3_2.2.tsx` 1, `section2_3_2.3.tsx` 6, `section2_3_2.4.tsx` 5, `section2_3_3.1.tsx` 5, `section2_3_3.2.tsx` 3, `section2_3_3.3.tsx` 3, `section2_3_3.4.tsx` 3, `section2_3_3.5.tsx` 6, `section2_3_4.1.tsx` 2, `section2_3_4.2.tsx` 2, `section2_3_4.3.tsx` 3, `section2_3_4.4.tsx` 2, `section2_3_4.5.tsx` 4, `section2_3_5.1.tsx` 1, `section2_3_5.2.tsx` 2, `section2_3_5.3.tsx` 3, `section2_3_5.4.tsx` 1, `section2_3_6.1.tsx` 4, `section2_3_6.2.tsx` 10, `section2_3_6.3.tsx` 6, `section2_3_6.4.tsx` 3, `section2_3_7.1.tsx` 1, `section2_3_7.2.tsx` 3, `section2_3_7.3.tsx` 3, `section2_3_7.4.tsx` 2, `section2_3_8.1.tsx` 4, `section2_3_8.2.tsx` 6, `section2_3_8.3.tsx` 8, `section2_3_8.4.tsx` 5, `section2_3_9.1.tsx` 2, `section2_3_9.2.tsx` 6, `section2_3_9.3.tsx` 10, `section2_3_9.4.tsx` 3
- **2-4**（32件）: `section2_4_1.1.tsx` 1, `section2_4_1.2.tsx` 1, `section2_4_1.3.tsx` 1, `section2_4_1.5.tsx` 1, `section2_4_1.6.tsx` 5, `section2_4_2.1.tsx` 1, `section2_4_2.3.tsx` 1, `section2_4_2.4.tsx` 1, `section2_4_3.1.tsx` 1, `section2_4_3.2.tsx` 1, `section2_4_3.3.tsx` 1, `section2_4_3.4.tsx` 1, `section2_4_4.1.tsx` 1, `section2_4_4.2.tsx` 1, `section2_4_4.3.tsx` 1, `section2_4_4.4.tsx` 1, `section2_4_4.5.tsx` 1, `section2_4_5.1.tsx` 1, `section2_4_5.2.tsx` 1, `section2_4_5.3.tsx` 1, `section2_4_5.4.tsx` 1, `section2_4_5.5.tsx` 1, `section2_4_5.6.tsx` 1, `section2_4_6.1.tsx` 2, `section2_4_6.2.tsx` 1, `section2_4_6.3.tsx` 1, `section2_4_6.4.tsx` 1
- **2-5**（49件）: `section2_5_10.1.tsx` 1, `section2_5_10.2.tsx` 1, `section2_5_10.3.tsx` 1, `section2_5_10.4.tsx` 1, `section2_5_10.5.tsx` 1, `section2_5_10.6.tsx` 1, `section2_5_1.1.tsx` 1, `section2_5_1.2.tsx` 1, `section2_5_1.3.tsx` 1, `section2_5_1.4.tsx` 1, `section2_5_2.1.tsx` 1, `section2_5_2.2.tsx` 1, `section2_5_2.3.tsx` 1, `section2_5_2.4.tsx` 1, `section2_5_2.5.tsx` 1, `section2_5_2.6.tsx` 1, `section2_5_3.1.tsx` 1, `section2_5_3.2.tsx` 1, `section2_5_3.3.tsx` 1, `section2_5_3.4.tsx` 1, `section2_5_4.1.tsx` 1, `section2_5_4.2.tsx` 1, `section2_5_4.3.tsx` 1, `section2_5_4.4.tsx` 1, `section2_5_5.1.tsx` 1, `section2_5_5.2.tsx` 1, `section2_5_5.3.tsx` 1, `section2_5_5.4.tsx` 1, `section2_5_6.1.tsx` 1, `section2_5_6.2.tsx` 1, `section2_5_6.3.tsx` 1, `section2_5_6.4.tsx` 1, `section2_5_6.5.tsx` 1, `section2_5_7.1.tsx` 1, `section2_5_7.2.tsx` 1, `section2_5_7.3.tsx` 1, `section2_5_7.4.tsx` 1, `section2_5_7.5.tsx` 1, `section2_5_7.6.tsx` 1, `section2_5_7.8.tsx` 1, `section2_5_7.9.tsx` 1, `section2_5_8.1.tsx` 1, `section2_5_8.2.tsx` 1, `section2_5_8.3.tsx` 1, `section2_5_8.4.tsx` 1, `section2_5_9.1.tsx` 1, `section2_5_9.2.tsx` 1, `section2_5_9.3.tsx` 1, `section2_5_9.4.tsx` 1
- **2-6**（26件）: `section2_6_1.1.tsx` 1, `section2_6_1.3.tsx` 1, `section2_6_1.4.tsx` 1, `section2_6_1.5.tsx` 1, `section2_6_2.1.tsx` 1, `section2_6_2.2.tsx` 1, `section2_6_2.3.tsx` 1, `section2_6_2.4.tsx` 1, `section2_6_3.1.tsx` 1, `section2_6_3.2.tsx` 1, `section2_6_3.3.tsx` 1, `section2_6_3.4.tsx` 1, `section2_6_4.1.tsx` 1, `section2_6_4.2.tsx` 1, `section2_6_4.3.tsx` 1, `section2_6_4.4.tsx` 1, `section2_6_5.1.tsx` 1, `section2_6_5.3.tsx` 1, `section2_6_5.4.tsx` 1, `section2_6_6.1.tsx` 1, `section2_6_6.2.tsx` 1, `section2_6_6.3.tsx` 1, `section2_6_7.1.tsx` 1, `section2_6_7.2.tsx` 1, `section2_6_7.3.tsx` 1, `section2_6_7.4.tsx` 1
- **2-7**（32件）: `section2_7_1.1.tsx` 1, `section2_7_1.2.tsx` 1, `section2_7_1.3.tsx` 1, `section2_7_1.4.tsx` 1, `section2_7_2.1.tsx` 1, `section2_7_2.2.tsx` 1, `section2_7_2.3.tsx` 1, `section2_7_2.4.tsx` 1, `section2_7_3.1.tsx` 1, `section2_7_3.2.tsx` 1, `section2_7_3.4.tsx` 1, `section2_7_3.5.tsx` 1, `section2_7_4.1.tsx` 1, `section2_7_4.2.tsx` 1, `section2_7_4.3.tsx` 1, `section2_7_4.4.tsx` 1, `section2_7_5.1.tsx` 1, `section2_7_5.2.tsx` 1, `section2_7_5.3.tsx` 1, `section2_7_5.4.tsx` 1, `section2_7_6.1.tsx` 1, `section2_7_6.2.tsx` 1, `section2_7_6.3.tsx` 1, `section2_7_6.4.tsx` 1, `section2_7_8.1.tsx` 1, `section2_7_8.2.tsx` 1, `section2_7_8.3.tsx` 1, `section2_7_8.4.tsx` 1, `section2_7_9.1.tsx` 1, `section2_7_9.2.tsx` 1, `section2_7_9.3.tsx` 1, `section2_7_9.4.tsx` 1
- **2-8**（28件）: `section2_8_1.1.tsx` 1, `section2_8_1.3.tsx` 1, `section2_8_1.4.tsx` 1, `section2_8_2.1.tsx` 1, `section2_8_2.2.tsx` 1, `section2_8_2.3.tsx` 1, `section2_8_2.4.tsx` 1, `section2_8_3.1.tsx` 1, `section2_8_3.2.tsx` 1, `section2_8_3.3.tsx` 1, `section2_8_3.4.tsx` 1, `section2_8_4.1.tsx` 1, `section2_8_4.2.tsx` 1, `section2_8_4.3.tsx` 1, `section2_8_4.4.tsx` 1, `section2_8_5.1.tsx` 1, `section2_8_5.2.tsx` 1, `section2_8_5.3.tsx` 1, `section2_8_5.4.tsx` 1, `section2_8_6.1.tsx` 1, `section2_8_6.2.tsx` 1, `section2_8_6.3.tsx` 1, `section2_8_6.4.tsx` 1, `section2_8_7.1.tsx` 1, `section2_8_7.2.tsx` 1, `section2_8_7.3.tsx` 1, `section2_8_7.4.tsx` 1, `section2_8_7.5.tsx` 1
- **3-1**（12件）: `section3_1_1.1.tsx` 1, `section3_1_1.3.tsx` 1, `section3_1_1.4.tsx` 1, `section3_1_2.2.tsx` 1, `section3_1_2.3.tsx` 1, `section3_1_4.1.tsx` 1, `section3_1_4.3.tsx` 1, `section3_1_6.3.tsx` 1, `section3_1_7.1.tsx` 1, `section3_1_7.2.tsx` 1, `section3_1_7.3.tsx` 1, `section3_1_7.4.tsx` 1
- **3-3**（39件）: `section3_3_1.1.tsx` 1, `section3_3_1.2.tsx` 1, `section3_3_1.3.tsx` 1, `section3_3_1.4.tsx` 1, `section3_3_1.5.tsx` 1, `section3_3_1.6.tsx` 1, `section3_3_2.1.tsx` 1, `section3_3_2.2.tsx` 1, `section3_3_2.3.tsx` 1, `section3_3_2.4.tsx` 1, `section3_3_2.5.tsx` 1, `section3_3_2.6.tsx` 1, `section3_3_3.1.tsx` 1, `section3_3_3.2.tsx` 1, `section3_3_3.3.tsx` 1, `section3_3_3.4.tsx` 1, `section3_3_3.5.tsx` 1, `section3_3_3.6.tsx` 1, `section3_3_4.1.tsx` 1, `section3_3_4.2.tsx` 1, `section3_3_4.3.tsx` 1, `section3_3_4.4.tsx` 1, `section3_3_4.5.tsx` 1, `section3_3_4.6.tsx` 1, `section3_3_5.1.tsx` 1, `section3_3_5.2.tsx` 1, `section3_3_5.3.tsx` 1, `section3_3_5.4.tsx` 1, `section3_3_5.5.tsx` 1, `section3_3_6.1.tsx` 1, `section3_3_6.2.tsx` 1, `section3_3_6.3.tsx` 1, `section3_3_6.4.tsx` 1, `section3_3_6.5.tsx` 1, `section3_3_7.1.tsx` 1, `section3_3_7.2.tsx` 1, `section3_3_7.3.tsx` 1, `section3_3_7.4.tsx` 1, `section3_3_7.5.tsx` 1
- **3-4**（29件）: `section3_4_1.1.tsx` 1, `section3_4_1.2.tsx` 1, `section3_4_1.3.tsx` 1, `section3_4_1.4.tsx` 1, `section3_4_2.1.tsx` 1, `section3_4_2.2.tsx` 1, `section3_4_2.3.tsx` 1, `section3_4_2.4.tsx` 1, `section3_4_3.1.tsx` 1, `section3_4_3.2.tsx` 1, `section3_4_3.3.tsx` 1, `section3_4_3.4.tsx` 1, `section3_4_3.5.tsx` 1, `section3_4_4.2.tsx` 1, `section3_4_4.3.tsx` 1, `section3_4_4.4.tsx` 1, `section3_4_5.1.tsx` 1, `section3_4_5.2.tsx` 1, `section3_4_5.3.tsx` 1, `section3_4_5.4.tsx` 1, `section3_4_6.2.tsx` 1, `section3_4_6.3.tsx` 1, `section3_4_6.4.tsx` 1, `section3_4_6.5.tsx` 1, `section3_4_7.1.tsx` 1, `section3_4_7.2.tsx` 1, `section3_4_7.3.tsx` 1, `section3_4_7.4.tsx` 1, `section3_4_8.4.tsx` 1
- **3-5**（37件）: `section3_5_1.1.tsx` 1, `section3_5_1.2.tsx` 1, `section3_5_1.3.tsx` 1, `section3_5_1.4.tsx` 1, `section3_5_1.5.tsx` 1, `section3_5_2.1.tsx` 1, `section3_5_2.2.tsx` 1, `section3_5_2.3.tsx` 1, `section3_5_2.4.tsx` 1, `section3_5_3.2.tsx` 1, `section3_5_3.3.tsx` 1, `section3_5_3.4.tsx` 1, `section3_5_3.5.tsx` 1, `section3_5_3.6.tsx` 1, `section3_5_4.1.tsx` 1, `section3_5_4.2.tsx` 1, `section3_5_4.3.tsx` 1, `section3_5_4.4.tsx` 1, `section3_5_5.1.tsx` 1, `section3_5_5.2.tsx` 1, `section3_5_5.3.tsx` 1, `section3_5_5.4.tsx` 1, `section3_5_6.2.tsx` 1, `section3_5_6.3.tsx` 1, `section3_5_6.4.tsx` 1, `section3_5_6.5.tsx` 1, `section3_5_7.1.tsx` 1, `section3_5_7.3.tsx` 1, `section3_5_7.4.tsx` 1, `section3_5_7.5.tsx` 1, `section3_5_8.1.tsx` 1, `section3_5_8.2.tsx` 1, `section3_5_8.3.tsx` 1, `section3_5_8.4.tsx` 1, `section3_5_9.1.tsx` 1, `section3_5_9.2.tsx` 1, `section3_5_9.3.tsx` 1
- **3-6**（20件）: `section3_6_1.1.tsx` 1, `section3_6_1.2.tsx` 1, `section3_6_1.3.tsx` 1, `section3_6_2.3.tsx` 1, `section3_6_3.1.tsx` 1, `section3_6_3.2.tsx` 1, `section3_6_3.3.tsx` 1, `section3_6_3.4.tsx` 1, `section3_6_4.1.tsx` 1, `section3_6_4.2.tsx` 1, `section3_6_4.3.tsx` 1, `section3_6_5.1.tsx` 1, `section3_6_5.3.tsx` 1, `section3_6_6.1.tsx` 1, `section3_6_6.3.tsx` 1, `section3_6_7.1.tsx` 1, `section3_6_7.3.tsx` 1, `section3_6_8.1.tsx` 1, `section3_6_8.2.tsx` 1, `section3_6_8.3.tsx` 1
- **3-7**（35件）: `section3_7_1.1.tsx` 1, `section3_7_1.2.tsx` 1, `section3_7_1.3.tsx` 1, `section3_7_1.4.tsx` 1, `section3_7_2.1.tsx` 1, `section3_7_2.2.tsx` 1, `section3_7_2.3.tsx` 1, `section3_7_2.4.tsx` 1, `section3_7_2.5.tsx` 1, `section3_7_3.2.tsx` 1, `section3_7_3.3.tsx` 1, `section3_7_3.4.tsx` 1, `section3_7_4.2.tsx` 1, `section3_7_4.3.tsx` 1, `section3_7_4.4.tsx` 1, `section3_7_5.1.tsx` 1, `section3_7_5.2.tsx` 1, `section3_7_5.3.tsx` 1, `section3_7_5.4.tsx` 1, `section3_7_6.1.tsx` 1, `section3_7_6.2.tsx` 1, `section3_7_6.3.tsx` 1, `section3_7_6.4.tsx` 1, `section3_7_7.1.tsx` 1, `section3_7_7.2.tsx` 1, `section3_7_7.3.tsx` 1, `section3_7_7.4.tsx` 1, `section3_7_8.1.tsx` 1, `section3_7_8.2.tsx` 1, `section3_7_8.3.tsx` 1, `section3_7_8.5.tsx` 1, `section3_7_9.1.tsx` 1, `section3_7_9.2.tsx` 1, `section3_7_9.3.tsx` 1, `section3_7_9.4.tsx` 1
- **3-8**（22件）: `section3_8_1.1.tsx` 1, `section3_8_1.3.tsx` 1, `section3_8_1.4.tsx` 1, `section3_8_2.1.tsx` 1, `section3_8_2.2.tsx` 1, `section3_8_2.3.tsx` 1, `section3_8_3.1.tsx` 1, `section3_8_3.2.tsx` 1, `section3_8_3.3.tsx` 1, `section3_8_3.4.tsx` 1, `section3_8_4.1.tsx` 1, `section3_8_4.2.tsx` 1, `section3_8_4.3.tsx` 1, `section3_8_4.4.tsx` 1, `section3_8_5.1.tsx` 1, `section3_8_5.2.tsx` 1, `section3_8_5.3.tsx` 1, `section3_8_5.4.tsx` 1, `section3_8_6.2.tsx` 1, `section3_8_6.3.tsx` 1, `section3_8_6.4.tsx` 1, `section3_8_6.5.tsx` 1
- **3-11**（17件）: `section3_11_1.1.tsx` 1, `section3_11_1.2.tsx` 1, `section3_11_1.3.tsx` 1, `section3_11_2.1.tsx` 1, `section3_11_2.3.tsx` 1, `section3_11_2.4.tsx` 1, `section3_11_3.2.tsx` 1, `section3_11_3.3.tsx` 1, `section3_11_4.1.tsx` 1, `section3_11_4.2.tsx` 1, `section3_11_4.4.tsx` 1, `section3_11_5.1.tsx` 1, `section3_11_5.2.tsx` 1, `section3_11_5.3.tsx` 1, `section3_11_6.1.tsx` 1, `section3_11_6.2.tsx` 1, `section3_11_6.3.tsx` 1
- **3-12**（1件）: `section3_12_6.1.tsx` 1
- **3-13**（23件）: `section3_13_1.1.tsx` 1, `section3_13_1.2.tsx` 1, `section3_13_1.3.tsx` 1, `section3_13_2.1.tsx` 1, `section3_13_2.2.tsx` 1, `section3_13_2.3.tsx` 1, `section3_13_3.1.tsx` 1, `section3_13_3.2.tsx` 1, `section3_13_3.3.tsx` 1, `section3_13_3.4.tsx` 1, `section3_13_4.1.tsx` 1, `section3_13_4.2.tsx` 1, `section3_13_4.3.tsx` 1, `section3_13_5.1.tsx` 1, `section3_13_5.2.tsx` 1, `section3_13_5.3.tsx` 1, `section3_13_5.4.tsx` 1, `section3_13_6.1.tsx` 1, `section3_13_6.2.tsx` 1, `section3_13_6.3.tsx` 1, `section3_13_7.1.tsx` 1, `section3_13_7.2.tsx` 1, `section3_13_7.3.tsx` 1
- **3-14**（24件）: `section3_14_1.1.tsx` 1, `section3_14_1.2.tsx` 1, `section3_14_1.3.tsx` 1, `section3_14_1.4.tsx` 1, `section3_14_1.5.tsx` 1, `section3_14_2.1.tsx` 1, `section3_14_2.2.tsx` 1, `section3_14_2.3.tsx` 1, `section3_14_3.1.tsx` 1, `section3_14_3.2.tsx` 1, `section3_14_3.3.tsx` 1, `section3_14_4.1.tsx` 1, `section3_14_4.2.tsx` 1, `section3_14_4.3.tsx` 1, `section3_14_4.4.tsx` 1, `section3_14_5.1.tsx` 1, `section3_14_5.2.tsx` 1, `section3_14_5.3.tsx` 1, `section3_14_6.1.tsx` 1, `section3_14_6.2.tsx` 1, `section3_14_6.3.tsx` 1, `section3_14_7.1.tsx` 1, `section3_14_7.2.tsx` 1, `section3_14_7.3.tsx` 1

### 付録 B5 Remark・まとめ・タイトルの形式

- Remark（まとめ以外）がない節: `section1_1_3.1.tsx`、`section1_1_3.2.tsx`、`section1_1_3.3.tsx`、`section1_1_3.4.tsx`、`section1_1_4.1.tsx`、`section1_1_4.3.tsx`、`section1_1_4.5.tsx`、`section1_1_4.6.tsx`、`section1_1_5.1.tsx`、`section1_1_5.2.tsx`、`section1_1_5.3.tsx`、`section1_1_6.1.tsx`、`section1_1_6.2.tsx`、`section1_1_6.3.tsx`、`section1_1_6.4.tsx`、`section1_2_1.1.tsx`、`section1_2_2.2.tsx`、`section1_2_3.3.tsx`、`section1_2_3.6.tsx`、`section1_2_5.1.tsx`、`section1_2_5.2.tsx`、`section1_2_5.3.tsx`、`section1_2_5.4.tsx`、`section1_2_5.5.tsx`、`section1_2_6.3.tsx`、`section1_2_6.4.tsx`、`section2_1_14.1.tsx`、`section2_1_1.5.tsx`、`section2_1_3.2.tsx`、`section2_1_4.1.tsx`
- 「§N.M のまとめ」がない節: `section1_2_3.1.tsx`、`section1_2_3.2.tsx`
- まとめが Note でなく Remark のボックス: `section1_1_1.1.tsx`
- 内容を表さないタイトル（「Note」「Remark」だけ）: `section1_1_3.1.tsx` L99、`section1_1_4.2.tsx` L90、`section1_1_5.1.tsx` L38、`section1_1_5.2.tsx` L123、`section1_1_5.3.tsx` L123、`section1_1_6.1.tsx` L73、`section1_1_6.2.tsx` L100、`section1_1_6.3.tsx` L149、`section1_2_1.1.tsx` L139
- Proof のタイトルが「Proof」で始まらない: `section1_1_6.4.tsx` L71（proof）、`section1_2_1.1.tsx` L274（証明の概略）

### 付録 B6 常体で書くボックスの中の敬体（ボックス単位）

- **1-1**（31件）
  - `topic1_1/chapter1/section1_1_1.1.tsx`: L87
  - `topic1_1/chapter1/section1_1_1.2.tsx`: L111; L200
  - `topic1_1/chapter1/section1_1_1.4.tsx`: L163
  - `topic1_1/chapter2/section1_1_2.1.tsx`: L102
  - `topic1_1/chapter2/section1_1_2.2.tsx`: L28
  - `topic1_1/chapter3/section1_1_3.1.tsx`: L99
  - `topic1_1/chapter3/section1_1_3.3.tsx`: L54
  - `topic1_1/chapter3/section1_1_3.4.tsx`: L27
  - `topic1_1/chapter4/section1_1_4.2.tsx`: L90
  - `topic1_1/chapter4/section1_1_4.3.tsx`: L57; L90; L101
  - `topic1_1/chapter4/section1_1_4.5.tsx`: L24; L62
  - `topic1_1/chapter4/section1_1_4.6.tsx`: L83
  - `topic1_1/chapter5/section1_1_5.1.tsx`: L38
  - `topic1_1/chapter5/section1_1_5.2.tsx`: L54; L78; L123
  - `topic1_1/chapter5/section1_1_5.3.tsx`: L44; L123
  - `topic1_1/chapter6/section1_1_6.1.tsx`: L33; L50; L73
  - `topic1_1/chapter6/section1_1_6.2.tsx`: L100; L179
  - `topic1_1/chapter6/section1_1_6.3.tsx`: L83; L111; L149
  - `topic1_1/chapter6/section1_1_6.4.tsx`: L159
- **1-2**（78件）
  - `topic1_2/chapter1/section1_2_1.1.tsx`: L54; L139; L168; L195; L237; L248; L274; L282; L323
  - `topic1_2/chapter1/section1_2_1.3.tsx`: L44
  - `topic1_2/chapter2/section1_2_2.1.tsx`: L63; L107; L121; L181
  - `topic1_2/chapter2/section1_2_2.2.tsx`: L28; L80; L127
  - `topic1_2/chapter2/section1_2_2.3.tsx`: L43; L103; L162; L223
  - `topic1_2/chapter2/section1_2_2.6.tsx`: L73
  - `topic1_2/chapter2/section1_2_2.7.tsx`: L41; L69; L80; L138; L153; L165
  - `topic1_2/chapter3/section1_2_3.1.tsx`: L46; L96; L134
  - `topic1_2/chapter3/section1_2_3.2.tsx`: L74; L113
  - `topic1_2/chapter3/section1_2_3.3.tsx`: L39; L84; L94
  - `topic1_2/chapter3/section1_2_3.4.tsx`: L37
  - `topic1_2/chapter3/section1_2_3.5.tsx`: L33; L62; L101
  - `topic1_2/chapter3/section1_2_3.6.tsx`: L29; L93; L132
  - `topic1_2/chapter4/section1_2_4.1.tsx`: L57; L83; L94; L146
  - `topic1_2/chapter4/section1_2_4.2.tsx`: L37; L89; L117; L161; L181; L202
  - `topic1_2/chapter4/section1_2_4.3.tsx`: L25; L56; L72
  - `topic1_2/chapter4/section1_2_4.4.tsx`: L30; L61; L125; L158
  - `topic1_2/chapter5/section1_2_5.2.tsx`: L26; L101
  - `topic1_2/chapter5/section1_2_5.3.tsx`: L28; L70; L80; L105
  - `topic1_2/chapter5/section1_2_5.4.tsx`: L41; L60; L129
  - `topic1_2/chapter5/section1_2_5.5.tsx`: L34; L54; L124
  - `topic1_2/chapter6/section1_2_6.1.tsx`: L79; L89; L128
  - `topic1_2/chapter6/section1_2_6.2.tsx`: L69
  - `topic1_2/chapter6/section1_2_6.3.tsx`: L29; L41
- **2-2**（1件）
  - `topic2_2/chapter1/section2_2_1.4.tsx`: L124
- **2-4**（10件）
  - `topic2_4/chapter2/section2_4_2.2.tsx`: L62
  - `topic2_4/chapter2/section2_4_2.4.tsx`: L58
  - `topic2_4/chapter3/section2_4_3.1.tsx`: L87
  - `topic2_4/chapter3/section2_4_3.2.tsx`: L55; L72
  - `topic2_4/chapter4/section2_4_4.1.tsx`: L90
  - `topic2_4/chapter4/section2_4_4.4.tsx`: L35
  - `topic2_4/chapter4/section2_4_4.6.tsx`: L69
  - `topic2_4/chapter5/section2_4_5.5.tsx`: L52
  - `topic2_4/chapter6/section2_4_6.1.tsx`: L85
- **2-5**（16件）
  - `topic2_5/chapter10/section2_5_10.6.tsx`: L34
  - `topic2_5/chapter4/section2_5_4.2.tsx`: L92
  - `topic2_5/chapter6/section2_5_6.1.tsx`: L30; L37; L64
  - `topic2_5/chapter6/section2_5_6.2.tsx`: L32; L45
  - `topic2_5/chapter7/section2_5_7.1.tsx`: L40; L124
  - `topic2_5/chapter7/section2_5_7.2.tsx`: L56
  - `topic2_5/chapter7/section2_5_7.3.tsx`: L140
  - `topic2_5/chapter7/section2_5_7.5.tsx`: L52; L59
  - `topic2_5/chapter8/section2_5_8.1.tsx`: L37
  - `topic2_5/chapter8/section2_5_8.4.tsx`: L21; L75
- **4-12**（1件）
  - `topic4_12/chapter2/section4_12_2.4.tsx`: L48
- **4-13**（3件）
  - `topic4_13/chapter6/section4_13_6.2.tsx`: L92
  - `topic4_13/chapter6/section4_13_6.4.tsx`: L48; L72
- **4-21**（1件）
  - `topic4_21/chapter4/section4_21_4.4.tsx`: L101

### 付録 B7 地の文の平均が600字未満の章（進捗表より）

- **2-1**: 第3章 559字、第4章 490字、第5章 451字、第6章 484字、第7章 556字、第8章 508字、第9章 441字、第10章 504字、第11章 520字、第12章 517字、第13章 509字、第14章 478字
- **2-2**: 第2章 540字、第3章 535字、第5章 398字、第6章 426字、第8章 552字、第9章 463字、第10章 513字、第11章 553字、第12章 497字
- **2-3**: 第3章 590字、第10章 533字、第11章 446字
- **2-4**: 第3章 464字、第4章 573字、第5章 518字、第6章 377字
- **2-5**: 第1章 416字、第2章 394字、第3章 460字、第4章 374字、第5章 477字、第6章 435字、第8章 441字、第9章 431字、第10章 442字
- **2-6**: 第2章 594字、第4章 543字、第5章 562字
- **2-7**: 第2章 573字、第3章 553字、第4章 515字、第5章 475字、第6章 446字、第7章 338字、第9章 416字
- **2-8**: 第3章 507字、第4章 531字、第5章 568字、第6章 376字、第7章 541字
- **3-3**: 第2章 490字、第3章 501字、第4章 505字、第5章 547字、第7章 502字
- **3-4**: 第2章 460字、第3章 463字、第4章 497字、第5章 518字、第6章 477字、第7章 387字、第8章 411字
- **3-6**: 第1章 462字、第2章 516字、第3章 458字、第4章 505字、第5章 481字、第6章 463字、第7章 428字、第8章 494字
- **3-7**: 第9章 572字
- **3-8**: 第1章 599字、第2章 546字、第3章 478字、第4章 498字、第5章 570字、第6章 496字
- **3-9**: 第1章 445字、第2章 407字、第3章 460字、第4章 397字、第5章 386字、第6章 406字、第7章 384字、第8章 464字、第9章 437字、第10章 448字、第11章 442字、第12章 473字
- **3-10**: 第1章 592字、第2章 456字、第3章 486字、第4章 461字、第5章 416字、第6章 468字、第7章 491字
- **3-11**: 第4章 566字、第5章 552字、第6章 559字
- **3-12**: 第2章 567字、第3章 570字、第4章 557字、第6章 399字、第7章 395字
- **3-13**: 第1章 555字、第3章 501字、第4章 544字、第5章 492字、第6章 385字、第7章 434字
- **3-14**: 第1章 503字、第2章 448字、第3章 415字、第4章 407字、第5章 587字、第6章 524字
- **3-15**: 第1章 524字、第2章 470字、第3章 403字、第4章 443字、第5章 442字、第6章 387字、第7章 500字、第8章 362字
- **3-16**: 第1章 484字、第2章 461字、第3章 497字、第4章 414字、第5章 405字、第6章 390字、第7章 383字、第8章 463字、第9章 364字
- **4-1**: 第1章 546字、第2章 472字、第3章 439字、第4章 429字、第5章 460字、第6章 381字、第7章 386字、第8章 436字、第9章 401字、第10章 417字、第11章 448字、第12章 340字
- **4-7**: 第5章 504字、第6章 513字、第8章 478字、第9章 522字
- **4-8**: 第1章 505字、第2章 487字、第3章 437字、第4章 428字、第5章 357字、第6章 474字、第7章 399字、第8章 344字、第9章 349字
- **4-9**: 第4章 577字、第5章 565字、第6章 575字
- **4-10**: 第3章 570字、第5章 527字、第6章 509字、第7章 576字
- **4-11**: 第4章 589字、第7章 516字
- **4-12**: 第5章 591字、第6章 557字、第7章 520字

### 付録 B8 図が1枚もない章（進捗表より）

- **1-1**: 第2章、第5章
- **2-1**: 第10章、第11章、第13章
- **2-2**: 第5章
- **2-3**: 第6章、第11章
- **2-4**: 第6章
- **2-6**: 第3章、第5章
- **2-7**: 第5章
- **3-2**: 第5章
- **3-3**: 第7章
- **3-5**: 第2章、第9章
- **3-6**: 第6章
- **3-7**: 第1章、第3章
- **3-8**: 第3章、第4章
- **3-9**: 第1章、第6章、第8章、第9章、第10章、第11章、第12章
- **3-10**: 第2章、第3章、第4章
- **3-11**: 第4章、第6章
- **3-13**: 第2章
- **3-14**: 第5章
- **3-15**: 第1章、第2章、第4章、第5章、第6章、第7章
- **4-1**: 第3章、第11章
- **4-2**: 第5章、第8章、第9章
- **4-3**: 第4章
- **4-4**: 第3章、第6章
- **4-6**: 第5章、第6章
- **4-7**: 第2章、第9章
- **4-9**: 第5章、第7章
- **4-10**: 第6章、第7章
- **4-12**: 第1章、第4章
- **4-15**: 第2章

### 付録 C1 BlockMath の1行が40字を超える（改行の余地があるもの）

- **1-1**（1件）
  - `topic1_1/chapter1/section1_1_1.4.tsx`: L46（48字）
- **1-2**（2件）
  - `topic1_2/chapter4/exercises1_2_4.tsx`: L66（42字）
  - `topic1_2/chapter4/section1_2_4.3.tsx`: L77（48字）
- **2-1**（13件）
  - `topic2_1/chapter12/section2_1_12.1.tsx`: L76（44字）; L80（41字）; L84（53字）
  - `topic2_1/chapter13/section2_1_13.1.tsx`: L51（47字）
  - `topic2_1/chapter2/section2_1_2.5.tsx`: L133（46字）
  - `topic2_1/chapter4/section2_1_4.1.tsx`: L94（42字）
  - `topic2_1/chapter4/section2_1_4.2.tsx`: L106（42字）
  - `topic2_1/chapter8/exercises2_1_8.tsx`: L90（43字）
  - `topic2_1/chapter8/section2_1_8.3.tsx`: L35（44字）
  - `topic2_1/chapter9/exercises2_1_9.tsx`: L30（41字）
  - `topic2_1/chapter9/section2_1_9.4.tsx`: L56（43字）; L58（44字）; L63（41字）
- **2-2**（20件）
  - `topic2_2/chapter10/section2_2_10.4.tsx`: L29（48字）; L186（43字）
  - `topic2_2/chapter11/section2_2_11.1.tsx`: L117（44字）
  - `topic2_2/chapter11/section2_2_11.3.tsx`: L108（45字）
  - `topic2_2/chapter12/exercises2_2_12.tsx`: L79（45字）
  - `topic2_2/chapter12/section2_2_12.1.tsx`: L33（42字）; L62（41字）
  - `topic2_2/chapter12/section2_2_12.3.tsx`: L84（43字）
  - `topic2_2/chapter12/section2_2_12.4.tsx`: L30（55字）; L33（54字）
  - `topic2_2/chapter3/section2_2_3.1.tsx`: L95（43字）
  - `topic2_2/chapter4/section2_2_4.3.tsx`: L163（45字）
  - `topic2_2/chapter4/section2_2_4.4.tsx`: L58（48字）
  - `topic2_2/chapter5/section2_2_5.2.tsx`: L94（44字）
  - `topic2_2/chapter6/section2_2_6.1.tsx`: L123（41字）; L129（44字）
  - `topic2_2/chapter8/section2_2_8.3.tsx`: L24（42字）
  - `topic2_2/chapter8/section2_2_8.4.tsx`: L96（45字）
  - `topic2_2/chapter9/section2_2_9.2.tsx`: L29（43字）; L115（50字）
- **2-3**（5件）
  - `topic2_3/chapter10/section2_3_10.4.tsx`: L94（42字）
  - `topic2_3/chapter6/section2_3_6.1.tsx`: L77（41字）
  - `topic2_3/chapter6/section2_3_6.3.tsx`: L117（49字）
  - `topic2_3/chapter6/section2_3_6.4.tsx`: L125（45字）
  - `topic2_3/chapter7/section2_3_7.3.tsx`: L35（42字）
- **2-5**（1件）
  - `topic2_5/chapter9/section2_5_9.3.tsx`: L71（43字）
- **2-6**（8件）
  - `topic2_6/chapter1/section2_6_1.3.tsx`: L84（46字）
  - `topic2_6/chapter2/exercises2_6_2.tsx`: L119（43字）; L119（53字）
  - `topic2_6/chapter2/section2_6_2.3.tsx`: L136（43字）
  - `topic2_6/chapter4/section2_6_4.4.tsx`: L30（43字）
  - `topic2_6/chapter5/exercises2_6_5.tsx`: L118（43字）
  - `topic2_6/chapter6/exercises2_6_6.tsx`: L84（48字）
  - `topic2_6/chapter7/section2_6_7.2.tsx`: L152（42字）
- **2-7**（8件）
  - `topic2_7/chapter1/exercises2_7_1.tsx`: L28（45字）
  - `topic2_7/chapter8/exercises2_7_8.tsx`: L103（43字）
  - `topic2_7/chapter8/section2_7_8.1.tsx`: L161（49字）
  - `topic2_7/chapter8/section2_7_8.2.tsx`: L122（43字）
  - `topic2_7/chapter8/section2_7_8.3.tsx`: L63（44字）; L168（51字）
  - `topic2_7/chapter8/section2_7_8.4.tsx`: L181（48字）; L184（45字）
- **2-8**（2件）
  - `topic2_8/chapter1/section2_8_1.2.tsx`: L246（43字）
  - `topic2_8/chapter4/section2_8_4.4.tsx`: L50（42字）
- **3-1**（7件）
  - `topic3_1/chapter3/section3_1_3.3.tsx`: L120（44字）
  - `topic3_1/chapter4/exercises3_1_4.tsx`: L138（41字）
  - `topic3_1/chapter4/section3_1_4.2.tsx`: L82（41字）
  - `topic3_1/chapter5/exercises3_1_5.tsx`: L106（42字）
  - `topic3_1/chapter5/section3_1_5.2.tsx`: L55（45字）
  - `topic3_1/chapter5/section3_1_5.3.tsx`: L53（43字）
  - `topic3_1/chapter7/exercises3_1_7.tsx`: L103（41字）
- **3-2**（2件）
  - `topic3_2/chapter4/exercises3_2_4.tsx`: L37（44字）
  - `topic3_2/chapter7/section3_2_7.1.tsx`: L82（41字）
- **3-4**（3件）
  - `topic3_4/chapter3/section3_4_3.3.tsx`: L50（43字）; L81（41字）
  - `topic3_4/chapter4/section3_4_4.2.tsx`: L79（41字）
- **3-5**（1件）
  - `topic3_5/chapter6/section3_5_6.4.tsx`: L71（41字）
- **3-13**（6件）
  - `topic3_13/chapter2/exercises3_13_2.tsx`: L15（73字）
  - `topic3_13/chapter3/section3_13_3.1.tsx`: L49（48字）
  - `topic3_13/chapter3/section3_13_3.2.tsx`: L101（59字）
  - `topic3_13/chapter5/exercises3_13_5.tsx`: L46（63字）
  - `topic3_13/chapter5/section3_13_5.2.tsx`: L22（53字）
  - `topic3_13/chapter5/section3_13_5.3.tsx`: L87（46字）
- **3-14**（1件）
  - `topic3_14/chapter3/exercises3_14_3.tsx`: L117（41字）
- **4-1**（1件）
  - `topic4_1/chapter12/section4_1_12.1.tsx`: L95（41字）
- **4-2**（1件）
  - `topic4_2/chapter5/section4_2_5.1.tsx`: L53（42字）
- **4-4**（1件）
  - `topic4_4/chapter4/section4_4_4.4.tsx`: L69（41字）
- **4-7**（23件）
  - `topic4_7/chapter1/section4_7_1.2.tsx`: L39（44字）
  - `topic4_7/chapter1/section4_7_1.3.tsx`: L107（41字）
  - `topic4_7/chapter1/section4_7_1.4.tsx`: L102（41字）
  - `topic4_7/chapter2/exercises4_7_2.tsx`: L70（42字）
  - `topic4_7/chapter2/section4_7_2.2.tsx`: L70（44字）
  - `topic4_7/chapter2/section4_7_2.3.tsx`: L17（41字）
  - `topic4_7/chapter2/section4_7_2.4.tsx`: L46（46字）; L87（41字）
  - `topic4_7/chapter3/section4_7_3.1.tsx`: L108（48字）
  - `topic4_7/chapter3/section4_7_3.2.tsx`: L60（43字）
  - `topic4_7/chapter4/section4_7_4.1.tsx`: L45（43字）; L47（41字）; L73（53字）; L78（41字）
  - `topic4_7/chapter4/section4_7_4.4.tsx`: L24（42字）; L50（52字）
  - `topic4_7/chapter5/section4_7_5.1.tsx`: L22（43字）; L24（51字）
  - `topic4_7/chapter5/section4_7_5.2.tsx`: L23（50字）; L25（41字）
  - `topic4_7/chapter6/section4_7_6.2.tsx`: L55（44字）
  - `topic4_7/chapter8/section4_7_8.2.tsx`: L95（41字）
  - `topic4_7/chapter9/section4_7_9.3.tsx`: L22（49字）
- **4-8**（2件）
  - `topic4_8/chapter8/section4_8_8.1.tsx`: L51（42字）
  - `topic4_8/chapter9/section4_8_9.1.tsx`: L73（42字）
- **4-9**（6件）
  - `topic4_9/chapter2/section4_9_2.2.tsx`: L93（41字）
  - `topic4_9/chapter3/section4_9_3.2.tsx`: L52（41字）
  - `topic4_9/chapter5/section4_9_5.1.tsx`: L67（47字）
  - `topic4_9/chapter5/section4_9_5.3.tsx`: L28（54字）
  - `topic4_9/chapter7/section4_9_7.3.tsx`: L95（41字）
  - `topic4_9/chapter7/section4_9_7.4.tsx`: L93（43字）
- **4-10**（4件）
  - `topic4_10/chapter2/section4_10_2.4.tsx`: L25（41字）
  - `topic4_10/chapter3/exercises4_10_3.tsx`: L76（45字）
  - `topic4_10/chapter3/section4_10_3.2.tsx`: L53（42字）
  - `topic4_10/chapter3/section4_10_3.5.tsx`: L73（51字）

改行の余地がないため対象外とした5件: `topic2_7/chapter8/section2_7_8.2.tsx` L89（52字）、`topic3_1/chapter1/section3_1_1.3.tsx` L117（49字）、`topic3_1/chapter1/section3_1_1.3.tsx` L117（45字）、`topic3_2/chapter7/section3_2_7.4.tsx` L31（42字）、`topic4_9/chapter3/exercises4_9_3.tsx` L93（44字）

### 付録 C2 \displaystyle がない InlineMath

(a) 極限・総和・積分・大きな演算子（lim、sum、int、bigcup など）

- **2-2**（1件）
  - `topic2_2/chapter1/section2_2_1.1.tsx`: L59 `\lim_{x\to 3}(2x+1)=7`
- **3-11**（1件）
  - `topic3_11/chapter4/section3_11_4.1.tsx`: L67 `\bigwedge^k V`
- **3-12**（5件）
  - `topic3_12/chapter2/section3_12_2.3.tsx`: L56 `\sum_i \lambda_i = 1`; L56 `O' + \overrightarrow{O'O} + \sum_i \lambda_i\overr`
  - `topic3_12/chapter3/section3_12_3.4.tsx`: L44 `\sum_i\lambda_ix_i^2 + 2\sum_ib_ix_i + c = 0`
  - `topic3_12/chapter4/section3_12_4.3.tsx`: L87 `v_{n + 1} = \sum_{i = 0}^{n} c_iv_i`
  - `topic3_12/chapter4/section3_12_4.4.tsx`: L40 `\varphi = \sum_i\varphi_ie^i`
- **3-13**（3件）
  - `topic3_13/chapter6/exercises3_13_6.tsx`: L84 `q^{-1}(W'_i) = \bigsqcup_j W'_{ij}`; L85 `(p \circ q)^{-1}(U') = \bigsqcup_{i, j} W'_{ij}`
  - `topic3_13/chapter6/section3_13_6.1.tsx`: L79 `p^{-1}(U) = \bigsqcup_{\alpha \in A} V_\alpha`
- **4-3**（3件）
  - `topic4_3/chapter2/section4_3_2.4.tsx`: L42 `\frac{1}{2\pi i}\oint_{\partial P}f\,dz`; L94 `I = \frac{1}{2\pi i}\oint_{\partial P}zf'/f\,dz`
  - `topic4_3/chapter4/section4_3_4.2.tsx`: L22 `\oint_{\partial P}\zeta\,dz = 2\pi i`
- **4-7**（4件）
  - `topic4_7/chapter7/section4_7_7.1.tsx`: L20 `\bigsqcup_\alpha U_\alpha\times\mathbb{K}^r`
  - `topic4_7/chapter9/section4_7_9.1.tsx`: L57 `\Omega^*(M) = \bigoplus_k\Omega^k(M)`
  - `topic4_7/chapter9/section4_7_9.2.tsx`: L79 `\ker D = \bigoplus_{k\,\mathrm{even}}\mathcal{H}^k`; L79 `\bigoplus_{k\,\mathrm{odd}}\mathcal{H}^k`
- **4-9**（4件）
  - `topic4_9/chapter4/section4_9_4.1.tsx`: L104 `\bigvee_m S^n`
  - `topic4_9/chapter5/section4_9_5.1.tsx`: L24 `\bigvee_\alpha (D^n_\alpha / S^{n-1}) \to X^n / X^`
  - `topic4_9/chapter5/section4_9_5.3.tsx`: L88 `\bigvee_m S^1`
  - `topic4_9/chapter5/section4_9_5.5.tsx`: L55 `\bigvee_m S^1`
- **4-11**（1件）
  - `topic4_11/chapter4/exercises4_11_4.tsx`: L45 `\mathrm{Gal}(K/F) = \bigsqcup_i \sigma_i \mathrm{G`

(b) max、min、sup、inf に下付きの添字があるもの（トピックごとの件数）

- 1-2: 1、2-2: 5、2-3: 31、2-5: 9、2-6: 10、3-1: 1、3-2: 15、3-3: 27、3-4: 12、3-5: 10、3-6: 3、3-7: 28、3-9: 1、4-1: 11、4-5: 12、4-13: 1、4-17: 5、4-18: 26、4-19: 19、4-20: 14、4-21: 2、A-1: 1

### 付録 C3 地の文・タイトルの Unicode 数学記号（矢印を除く）

- **1-1**（2件）
  - `topic1_1/chapter2/section1_1_2.2.tsx`: L110「an >×</span>」
  - `topic1_1/chapter4/section1_1_4.5.tsx`: L41「性質を持つ。（以下の例は2×2行列の場合だが、一般のn×n行列でも同」
- **1-2**（4件）
  - `topic1_2/chapter2/section1_2_2.3.tsx`: L263「連鎖律：</strong> 合成関数の微分は「外の微分×中の微分」。」
  - `topic1_2/chapter2/section1_2_2.6.tsx`: L114「mple 2.6-2 （ ∞ / ∞ 型への適用、複数回の使用）">」; L146「e="Example 2.6-3 （ 0 × ∞ 型からの変形）">」
  - `topic1_2/chapter3/section1_2_3.6.tsx`: L103「「身の上に心配（4/3πR³）」が微積分から証明されました。</p>」
- **2-2**（2件）
  - `topic2_2/chapter12/section2_2_12.1.tsx`: L40「質量を（その小片の線密度）×（長さ）で近似して足し合わせたものが定義」
  - `topic2_2/chapter5/section2_2_5.1.tsx`: L66「（「0に収束するもの」×「有界なもの」は」
- **2-6**（3件）
  - `topic2_6/chapter4/section2_6_4.2.tsx`: L17「を「指数関数 × 別の関数」に作用させたとき、指数関数を」
  - `topic2_6/chapter5/section2_6_5.1.tsx`: L61「<p> 右辺が「多項式 × 指数関数」の場合に、特殊解の形を一般的」; L87「e="Example 5.1-2 (多項式 × 指数関数の右辺)">」
- **3-1**（1件）
  - `topic3_1/chapter5/section3_1_5.2.tsx`: L143「× 曲線の長さ」を積分した形です。これはパ」
- **3-2**（1件）
  - `topic3_2/chapter1/section3_2_1.4.tsx`: L23「を の<b>ε近傍（ε-neighborhood）</」
- **3-3**（4件）
  - `topic3_3/chapter2/section3_3_2.3.tsx`: L11「数（単関数）に対して「値 × 測度」の和として定義し、次に一般の関数」
  - `topic3_3/chapter3/section3_3_3.1.tsx`: L11「非負値単関数の積分を「値 × 測度」の和で定め（この節）、次に非負値」
  - `topic3_3/chapter5/section3_3_5.1.tsx`: L19「面積は、長方形の面積「縦 × 横」から出発して定めるのが自然です。そ」
  - `topic3_3/chapter5/section3_3_5.2.tsx`: L9「長方形の測度が「縦の測度 × 横の測度」となる測度を構成します。方針」
- **3-6**（2件）
  - `topic3_6/chapter5/section3_6_5.1.tsx`: L27「で、通常の運動量（質量 × 速度）である。</p>」
  - `topic3_6/chapter5/section3_6_5.3.tsx`: L72「き、正準運動量は通常の運動量（質量 × 速度）と一致しなくなります。」
- **3-7**（2件）
  - `topic3_7/chapter3/section3_7_3.1.tsx`: L17「確率変数では、平均は「値 × その値をとる確率」の和として自然に定ま」
  - `topic3_7/chapter9/section3_7_9.3.tsx`: L120「000 人の調査で誤差は ±3 ポイント」という説明は、この計算に基」
- **4-1**（1件）
  - `topic4_1/chapter7/section4_1_7.5.tsx`: L33「title="Example 7.5-1 (L²上の汎関数)">」
- **4-9**（1件）
  - `topic4_9/chapter2/section4_9_2.1.tsx`: L133「や面の貼り合わせを緩めた Δ 複体や、単体的集合が使われます。本章で」

3-9 §7.5 の表の「○」「×」は、記号ではなく表の印なので除いた。

### 付録 C4 冗長な「§X.X の Theorem …」

- **2-6**（4件）
  - `topic2_6/chapter1/section2_6_1.3.tsx`: L189「1.2 の Theorem 1.2-1 の積分因子と一致します。線形方程式の」
  - `topic2_6/chapter3/section2_6_3.1.tsx`: L41「4 の Corollary 3.4-2 で証明します。その証明は Chapt」
  - `topic2_6/chapter3/section2_6_3.3.tsx`: L79「1.2 の Theorem 1.2-1 と同じ公式になります。積分因子法と定」
  - `topic2_6/chapter5/section2_6_5.4.tsx`: L9「<p> §5.3 の Example 5.3-3 では、定数変化法の結果が」
- **2-7**（1件）
  - `topic2_7/chapter6/section2_7_6.3.tsx`: L123「という仮定が必要です。§5.3 の Theorem 5.3-1 は、」
- **3-3**（1件）
  - `topic3_3/chapter1/section3_3_1.1.tsx`: L236「1.2 の Theorem 1.2-2（測度の一意性）でそのまま使われる。<」
- **3-4**（3件）
  - `topic3_4/chapter1/section3_4_1.1.tsx`: L235「3 の Corollary 1.3-1 と §1.4 の Corollary」; L235「-1 と §1.4 の Corollary 1.4-1 で答えます。</p>」
  - `topic3_4/chapter3/section3_4_3.3.tsx`: L19「> §3.2 の Lemma 3.2-2 で現れた積分」
- **3-7**（1件）
  - `topic3_7/chapter8/section3_7_8.1.tsx`: L17「6.1 の Theorem 6.1-2 の証明で使った議論を、独立した補題と」
- **3-8**（1件）
  - `topic3_8/chapter3/section3_8_3.4.tsx`: L92「1 の非可換群が存在する（§4.2 の Example 4.2-2）。同様に」
- **3-12**（1件）
  - `topic3_12/chapter3/section3_12_3.4.tsx`: L31「されます。証明は §3.1 の Theorem 3.1-1 と同じ方法です。」
- **3-14**（1件）
  - `topic3_14/chapter2/section3_14_2.2.tsx`: L41「とは、§2.3 の Theorem 2.3-1 と同様に示される）。</p>」
- **4-7**（1件）
  - `topic4_7/chapter6/section4_7_6.2.tsx`: L45「は、§6.3 の Example 6.3-3 で計算するように、正規直交な」
- **4-10**（1件）
  - `topic4_10/chapter5/section4_10_5.2.tsx`: L120「ることから従う（§6.4 の Theorem 6.4-2 を参照）。</p>」

### 付録 A7 科目の呼び方

- `topic1_2/chapter6/section1_2_6.1.tsx` L93「\, dx" /> が全体の体積になる、というのは高校数学で学ぶ体積の求め方（カヴァリエリの原理）そのも」
- `topic2_1/chapter8/section2_1_8.1.tsx` L19「す。<br /> 高校数学で習った内積の性質を抽象化し、以下の条件（公理）」
- `topic2_1/chapter8/section2_1_8.2.tsx` L18「<p> 私たちは幾何学の授業で、平面ベクトルの長さが <Inline」
- `topic2_2/chapter7/section2_2_7.3.tsx` L67「複数の制約がある場合の具体例を2つ見ます。後者は、線形代数で学んだ対称行列の固有値問題が、制約付き最適化と」
- `topic2_3/chapter1/section2_3_1.3.tsx` L122「同値関係や商集合については、集合論の講義で詳しく学ぶので、今はなんとなくの理解で」
- `topic2_5/chapter7/section2_5_7.6.tsx` L74「逐次コンパクト性は、実解析で学ぶ定理とも関わっています。」
- `topic2_6/chapter2/section2_6_2.4.tsx` L11「は、誤差の見積もりを与えるだけでなく、位相空間論や関数解析で学ぶ不動点定理への入り口にもなります。」
- `topic2_7/chapter1/section2_7_1.1.tsx` L156「-4）をみたします。このような関係を半順序といい、素朴集合論で学ぶ順序集合の典型例です。ただし大小関係 <」
- `topic3_5/chapter2/section3_5_2.2.tsx` L9「求めるのは、対角行列やべき零行列以外では困難です。線形代数で学んだジョルダン標準形を使うと、任意の行列を「」
- `topic3_7/chapter7/section3_7_7.1.tsx` L47「"> 特性関数は、解析学で学ぶフーリエ変換と本質的に同じものです。」
- `topic3_9/chapter11/section3_9_11.1.tsx` L87「表示行列の考え方は、線形代数で学んだ行列表示を拡張したものです。」
- `topic3_9/chapter11/section3_9_11.5.tsx` L132「elaxed"> 線形代数で学んだジョルダン標準形と比べてみましょう。」
- `topic4_10/chapter3/section4_10_3.1.tsx` L32「ヘッシアン行列の退化・非退化と、負の固有値の個数（2-1 線形代数 のシルベスターの慣性法則）は、座標のとり方」
- `topic4_10/chapter3/section4_10_3.4.tsx` L14「math="F" /> を係数とするホモロジー群（4-9 代数的トポロジー のユニバーサル係数定理の節で扱う）を <I」
- `topic4_10/chapter4/section4_10_4.3.tsx` L84「lineMath math="0" /> である（4-9 代数的トポロジー の写像度の基本性質：基本類の境界が <In」
- `topic4_10/chapter5/section4_10_5.1.tsx` L132「-1 の証明は概略のみで、局所ホモロジーの詳細は、4-9 代数的トポロジー の Section 7.1 を参照してくだ」
- `topic4_10/chapter6/section4_10_6.4.tsx` L73「th="[S^m, S^k]" /> と一致する（4-9 代数的トポロジー の、基本群の議論）。(2) は、Theor」
- `topic4_10/chapter7/section4_10_7.1.tsx` L76「ath="k" /> 個の射影平面の連結和である（4-9 代数的トポロジー の標準的な閉曲面）。</p>」
- `topic4_10/chapter7/section4_10_7.2.tsx` L86「h="b_1 = b_2 = 1" /> である（4-9 代数的トポロジー の キュネットの公式）。これは、<Inli」
- `topic4_12/chapter4/section4_12_4.3.tsx` L17「の定義と、非単元がイデアルをなすという特徴づけは、環論で扱いました（3-9 環論 の Definition」
- `topic4_13/chapter4/section4_13_4.1.tsx` L11「局所的な性質の情報をすべてもちます。幾何の性質を、可換環論で学んだ局所環の性質に翻訳するのが、この章の方針」
- `topic4_14/chapter1/section4_14_1.1.tsx` L13「th="0" /> とみなしてしまえばよいのです。環論で学んだように、ある元たちを <InlineMa」
- `topic4_17/chapter4/section4_17_4.4.tsx` L13「>ゴルトン＝ワトソン過程の定義と絶滅確率の定理は、確率論で扱った基本事項です（3-7 確率論I の De」
- `topic4_20/chapter4/section4_20_4.1.tsx` L13「る確率」を直接述べることができます。更新の規則は、確率論で学んだベイズの定理を密度で書いたものです。</」
- `topic4_5/chapter6/section4_5_6.3.tsx` L8「"leading-relaxed">前節の乗数は、微積分で学んだラグランジュの未定乗数と同じものです。ラ」
- `topic4_5/chapter7/section4_5_7.4.tsx` L81「ルベルト空間でそのまま成り立つものが多くあります。関数解析で学ぶ弱収束を使うと、無限次元の最適化や偏微分」
- `topic4_6/chapter1/section4_6_1.1.tsx` L82「多様体でのこの事実（次元の位相不変性）の証明には、代数的トポロジーで学ぶホモロジーなどの道具が必要です。本科目で」
- `topic4_7/chapter7/section4_7_7.1.tsx` L10「接続という一般的な枠組みで捉え直します。本節では、多様体論で学んだベクトル束の定義を、変換関数の言葉で整理」

### 付録 A8 演習の問題文がラベル番号を前提にしているもの

- `topic3_13/chapter7/exercises3_13_7.tsx` L50「□（□）について、□ を満たす □ に対し、□ を □ に送る被覆変換が存在することを、Theorem 7.1-1 の条件の確認と、具体的な」
- `topic3_9/chapter7/exercises3_9_7.tsx` L29「素因数分解を用いて □ と □ を求め、Proposition 7.4-1 の等式を確かめよ。」
- `topic4_7/chapter4/exercises4_7_4.tsx` L52「単位球面 □ で、□ と □、□、□ をとる。Example 3.3-2 の指数写像の式から、□ を求め、Proposition 4.4-2」
- `topic4_7/chapter4/exercises4_7_4.tsx` L61「□ で、□、□ となるキリング場 □ を求め、□ のキリング場全体の次元が □ であることを、Theorem 4.4-1 から導け。」
- `topic4_7/chapter5/exercises4_7_5.tsx` L47「積 □（積計量）は完備で、□ であるが、コンパクトでないことを確かめ、これが Theorem 5.2-1 の仮定を、どの 0" /> でも満」
- `topic4_7/chapter5/exercises4_7_5.tsx` L54「単位球面 □ の赤道 □（□）に沿って、閉曲線の変分 □（□）のエネルギーの2階微分を、Theorem 5.1-1 の公式（閉曲線版）で計算」
- `topic4_8/chapter2/exercises4_8_2.tsx` L51「Example 2.3-3 のリフト □ で、□ のとき固定点を求め、回転数を答えよ。」
- `topic4_8/chapter5/exercises4_8_5.tsx` L35「□ について、Theorem 5.2-1 の条件を確かめ、平衡点が存在する □ の符号と、各平衡点の安定性を答えよ。」
- `topic4_8/chapter5/exercises4_8_5.tsx` L42「□ について、Theorem 5.2-2 の公式を用いて □ を求め、それが正確な平衡点であることを確かめ、□ と □ の安定性を調べよ。」
- `topic4_8/chapter6/exercises4_8_6.tsx` L44「□ の単位円 □ が周期軌道であることを確かめ、Corollary 6.3-1 を用いて自明でないフロケ乗数を求めよ。」
- `topic4_8/chapter6/exercises4_8_6.tsx` L54「鞍点の固有値が □ の場合と □ の場合について、Theorem 6.4-1 により、ホモクリニック軌道の近くに生じる周期軌道の安定性を答え」
- `topic4_8/chapter6/exercises4_8_6.tsx` L61「Proposition 6.4-1 のモデル写像 □（□）について、□ のときの不動点をすべて求め、□ に近い方の不動点が吸引的であることを」
- `topic4_8/chapter7/exercises4_8_7.tsx` L44「円周上の写像 □ について、すべての点でのリャプノフ指数を求め、Proposition 7.2-2 により、鋭敏性定数を1つ与えよ。」
- `topic4_8/chapter8/exercises4_8_8.tsx` L51「流れ □ が、□ 上で、密度 □ の測度を保存することを、Proposition 8.1-2 を用いて示せ。」
- `topic4_9/chapter2/exercises4_9_2.tsx` L57「四面体の表面 □（頂点4個、辺6個、三角形4個）について、Proposition 2.3-3 を用いて、ベッチ数 □ を計算せよ。ただし、□」
- `topic4_9/chapter4/exercises4_9_4.tsx` L17「球面 □、トーラス □、実射影平面 □ の、ホモロジーによるオイラー標数を求めよ。ただし、ホモロジー群は、Theorem 3.5-3、Pro」
- `topic4_9/chapter5/exercises4_9_5.tsx` L35「実射影空間 □ は、各次元 □ に1個ずつの胞体をもち、胞体境界写像は □ 倍であるとして（Theorem 5.4-1 の証明）、そのホモロ」

