# 3-15: 数理論理学I

**前提科目:** 2-4（素朴集合論）

---

## Chapter 1: 命題論理
**テーマ:** 命題と論理結合子に基づく形式的推論

### §1.1 命題と論理結合子
**内容:** 命題変数と論理演算の定義および真理表

- **1. 命題変数と論理式**
  - Definition 1.1-1 (命題変数と論理結合子：可算無限個の記号 $p_0, p_1, p_2, \dots$ を命題変数（propositional variable）と呼ぶ。以下では $p, q, r$ などとも書く。 命題を組み合わせる次の記号を論理結合子（logical connective）と呼ぶ。 否定（negation） $\neg$； 連言（conjunction、論理積） $\land$； 選言（disjunction、論理和） $\lor$； 含意（implication、条件法） $\to$； 同値（biconditional、双条件法） $\leftrightarrow$)
  - Example 1.1-1 (日常の文の記号化：$p$ を「雨が降る」、$q$ を「試合は中止になる」とする。このとき「雨が降れば試合は中止になる」は $p \to q$、「雨が降らないか、試合は中止になる」は $\neg p \lor q$ と表される)
  - Definition 1.1-2 (論理式：次の規則を有限回適用して得られる記号列を、命題論理の論理式（formula、整式、well-formed formula、wff）と呼ぶ。 (i) 命題変数は論理式である。 (ii) $\varphi$ が論理式ならば、$\neg \varphi$ は論理式である。 (iii) $\varphi, \psi$ が論理式ならば、$(\varphi \land \psi)$、$(\varphi \lor \psi)$、$(\varphi \to \psi)$、$(\varphi \leftrightarrow \psi)$ は論理式である)
  - Example 1.1-2 (論理式とそうでない列：$(p \to (q \lor \neg r))$ は、$q \lor \neg r$ の部分を先に作り、次に $p$ と含意で結ぶことで得られる論理式である。一方、$p\, q$ や $(\land p)$ は、どの規則からも作れないので論理式ではない。 なお、最も外側の括弧は省略してよい。また結合の強さを $\neg$、$\land$ と $\lor$、$\to$ と $\leftrightarrow$ の順と定め、$\neg p \land q \to r$ を $((\neg p \land q) \to r)$ の略記とする)
  - Proposition 1.1-1 (構造的帰納法：論理式についての性質 $P$ が次を満たすとする。 (1) すべての命題変数が $P$ をもつ。 (2) $\varphi$ が $P$ をもてば $\neg\varphi$ も $P$ をもつ。 (3) $\varphi, \psi$ が $P$ をもてば、4種類の二項結合子で結んだ論理式も $P$ をもつ。 このとき、すべての論理式が $P$ をもつ)
  - Proof ($P$ をもたない論理式があると仮定する。そのうち、規則の適用回数が最小のもの $\chi$ をとる。$\chi$ は命題変数ではない。(1) に反するからである。 したがって $\chi$ は、より少ない適用回数で作られた論理式から (ii) または (iii) で得られる。最小性により、それらは $P$ をもつ)
  - Lemma 1.1-1 (一意可読性：省略を行わない論理式は、命題変数、$\neg\alpha$、$(\alpha \circ \beta)$ のいずれか一つの形をもち、$\alpha$、$\beta$ と二項結合子 $\circ$ は一意に定まる)
  - Proof (構造的帰納法により、どの論理式でも左括弧と右括弧の個数は等しい。さらに、論理式の空でない真の始切片は、「左括弧が右括弧より多い」か「$\neg$ だけからなる列」のいずれかであることも帰納法でわかる。どちらの場合も、その始切片は論理式ではない。 先頭の記号が命題変数、$\neg$、左括弧のどれであるかで、3つの形は区別される)

- **2. 付値と真理表**
  - Definition 1.1-3 (付値：真を表す値 $\mathrm{T}$ と偽を表す値 $\mathrm{F}$ を真理値（truth value）と呼ぶ。命題変数全体から $\{\mathrm{T}, \mathrm{F}\}$ への写像 $v$ を付値（valuation、真理値割り当て、truth assignment）と呼ぶ。 $v$ は次の規則で論理式全体に拡張し、拡張した写像も $v$ と書く。 $v(\neg\varphi) = \mathrm{T}$ となるのは、$v(\varphi) = \mathrm{F}$ のときである。； $v(\varphi \land \psi) = \mathrm{T}$ となるのは、$v(\varphi) = v(\psi) = \mathrm{T}$ のときである。； $v(\varphi \lor \psi) = \mathrm{F}$ となるのは、$v(\varphi) = v(\psi) = \mathrm{F}$ のときである。； $v(\varphi \to \psi) = \mathrm{F}$ となるのは、$v(\varphi) = \mathrm{T}$ かつ $v(\psi) = \mathrm{F}$ のときである。； $v(\varphi \leftrightarrow \psi) = \mathrm{T}$ となるのは、$v(\varphi) = v(\psi)$ のときである。； Lemma 1.1-1 により、この拡張は一意に定まる)
  - Example 1.1-3 (真理表：付値の値を一覧にした表を真理表（truth table）という。$p \to q$ の真理表は次のようになる。 $\begin{array}{cc|c} p & q & p \to q \\ \hline \mathrm{T} & \mathrm{T} & \mathrm{T} \\ \mathrm{T} & \mathrm{F} & \mathrm{F} \\ \mathrm{F} & \mathrm{T} & \mathrm{T} \\ \mathrm{F} & \mathrm{F} & \mathrm{T} \end{array}$ 前件 $p$ が偽である2つの行では、後件 $q$ によらず $p \to q$ は真である)
  - Proposition 1.1-2 (値は現れる変数だけで決まる：付値 $v, w$ が、論理式 $\varphi$ に現れるすべての命題変数で一致するならば、次が成り立つ。 $v(\varphi) = w(\varphi)$)
  - Proof (構造的帰納法による。$\varphi$ が命題変数の場合は仮定そのものである。$\varphi = \neg\alpha$ や $\varphi = (\alpha \circ \beta)$ の場合、$\alpha, \beta$ に現れる変数は $\varphi$ にも現れる)
  - Remark (「ならば」の真理値はなぜこう定めるのか：日常語の「ならば」には因果関係の響きがありますが、論理学の含意は真理値だけで決まります。前件が偽のときに全体を真とするのは、「$x > 2$ ならば $x > 1$」がすべての実数 $x$ で正しい主張であってほしいからです)

### §1.2 トートロジーと論理的同値
**内容:** 常に真となる論理式とド・モルガン則等の同値変形

- **1. トートロジーと充足可能性**
  - Definition 1.2-1 (トートロジー・矛盾式・充足可能：論理式 $\varphi$ について、次のように定める。 すべての付値 $v$ で $v(\varphi) = \mathrm{T}$ のとき、$\varphi$ はトートロジー（tautology、恒真式）であるといい、$\models \varphi$ と書く。； すべての付値で偽のとき、$\varphi$ は矛盾式（contradiction、恒偽式）であるという。； ある付値で真のとき、$\varphi$ は充足可能（satisfiable）であるという。； 論理式の集合 $\Gamma$ に対し、$\Gamma$ の全要素を真にする付値が $\varphi$ も真にするとき、$\varphi$ は $\Gamma$ の意味論的帰結（semantic consequence）であるといい、$\Gamma \models \varphi$ と書く)
  - Example 1.2-1 (基本的な分類：$p \lor \neg p$（排中律）はトートロジー、$p \land \neg p$ は矛盾式、$p \to q$ は充足可能だがトートロジーではない。また $\{p,\ p \to q\} \models q$ である。2つの仮定を真にする付値では、$q$ も真になるからである)
  - Proposition 1.2-1 (意味論的な演繹定理：論理式の集合 $\Gamma$ と論理式 $\varphi, \psi$ に対して、次の2条件は同値である。 $\Gamma \cup \{\varphi\} \models \psi$ $\Gamma \models \varphi \to \psi$)
  - Proof (第1の条件が成り立つとし、$v$ が $\Gamma$ の全要素を真にするとする。$v(\varphi) = \mathrm{F}$ ならば $v(\varphi \to \psi) = \mathrm{T}$ である)

- **2. 論理的同値と同値変形**
  - Definition 1.2-2 (論理的同値：すべての付値 $v$ で $v(\varphi) = v(\psi)$ となるとき、$\varphi$ と $\psi$ は論理的に同値（logically equivalent）であるといい、$\varphi \equiv \psi$ と書く。これは $\models \varphi \leftrightarrow \psi$ と同じことである)
  - Example 1.2-2 (対偶：$p \to q$ と $\neg q \to \neg p$ は、どちらも「$p$ が真で $q$ が偽」の行だけで偽になる。よって $p \to q \equiv \neg q \to \neg p$ である。これが対偶法の根拠である)
  - Proposition 1.2-2 (基本的な論理的同値：任意の論理式 $\varphi, \psi, \chi$ に対して、次が成り立つ。 (1) 二重否定の法則 $\neg\neg\varphi \equiv \varphi$ (2) ド・モルガンの法則 $\neg(\varphi \land \psi) \equiv \neg\varphi \lor \neg\psi, \neg(\varphi \lor \psi) \equiv \neg\varphi \land \neg\psi$ (3) 含意の書き換え $\varphi \to \psi \equiv \neg\varphi \lor \psi$ (4) 分配法則 $\varphi \land (\psi \lor \chi) \equiv (\varphi \land \psi) \lor (\varphi \land \chi), \varphi \lor (\psi \land \chi) \equiv (\varphi \lor \psi) \land (\varphi \lor \chi)$)
  - Proof (各式の両辺の値は、$\varphi, \psi, \chi$ の値だけで定まる。 (1) 否定を2回行うと元の値に戻る。 (2) 第1式の左辺が真になるのは「$\varphi, \psi$ の少なくとも一方が偽」のときであり、右辺が真になる条件と一致する。第2式の両辺が真になるのは「$\varphi, \psi$ がともに偽」のときである)
  - Theorem 1.2-1 (置換定理：$\varphi \equiv \psi$ とする。論理式 $\chi$ の中の部分論理式 $\varphi$ のいくつかを $\psi$ に置き換えて得られる論理式を $\chi'$ とすると、次が成り立つ。 $\chi \equiv \chi'$)
  - Proof ($\chi$ に関する構造的帰納法による。$\chi$ 全体が置き換えられる場合は、$\chi = \varphi$、$\chi' = \psi$ なので仮定から成り立つ。そうでない場合を考える。$\chi$ が命題変数ならば $\chi' = \chi$ である)
  - Example 1.2-3 (含意の否定：Proposition 1.2-2 と Theorem 1.2-1 を使うと、次のように変形できる。 $\neg(p \to q) \equiv \neg(\neg p \lor q) \equiv \neg\neg p \land \neg q \equiv p \land \neg q$ 「$p$ ならば $q$」の否定は、「$p$ であって、しかも $q$ でない」である)
  - Theorem 1.2-2 (選言標準形：任意の関数 $f \colon \{\mathrm{T}, \mathrm{F}\}^n \to \{\mathrm{T}, \mathrm{F}\}$（$n \geq 1$）に対して、命題変数 $p_1, \dots, p_n$ と $\neg, \land, \lor$ だけを使う論理式 $\varphi$ で、次を満たすものが存在する。 $v(\varphi) = f(v(p_1), \dots, v(p_n))$)
  - Proof ($f$ が常に $\mathrm{F}$ ならば、$\varphi = p_1 \land \neg p_1$ とすればよい。そうでないとする)
  - Example 1.2-4 (排他的選言：$p, q$ の一方だけが真のときに真になる関数を考える。値が真になる組は $(\mathrm{T}, \mathrm{F})$ と $(\mathrm{F}, \mathrm{T})$ なので、次の式がこれを実現する。 $(p \land \neg q) \lor (\neg p \land q)$)
  - Remark (充足可能性の判定と計算の手間：真理表を使えば、どんな論理式がトートロジーかは必ず有限の手順で判定できます。ただし行の数は変数の個数 $n$ に対して $2^n$ と急激に増えます)

### §1.3 推論規則と形式的証明
**内容:** モーダスポネンスなどの推論規則と、形式的証明の考え方

- **1. 推論規則と形式的証明**
  - Definition 1.3-1 (ヒルベルト流の公理体系：任意の論理式 $\varphi, \psi, \chi$ に対する次の形の論理式を公理（axiom）とする。 (H1) $\varphi \to (\psi \to \varphi)$ (H2) $(\varphi \to (\psi \to \chi)) \quad \to ((\varphi \to \psi) \to (\varphi \to \chi))$ (H3) $(\neg\varphi \to \neg\psi) \to (\psi \to \varphi)$ 推論規則（rule of inference）は、$\varphi$ と $\varphi \to \psi$ から $\psi$ を得るモーダス・ポネンス（modus ponens、前件肯定、分離規則、MP）だけとする)
  - Example 1.3-1 (公理図式の例：(H1) は一つの論理式ではなく、無限個の公理をまとめた公理図式（axiom schema）である。たとえば $p \to (q \to p)$ も、$\neg r \to ((p \to q) \to \neg r)$ も (H1) の具体例である)
  - Definition 1.3-2 (形式的証明と証明可能性：$\Gamma$ を論理式の集合とする。有限列 $\alpha_1, \dots, \alpha_n$ の各 $\alpha_i$ が、公理であるか、$\Gamma$ の要素であるか、それより前の2つの項から MP で得られるとき、この列を $\Gamma$ からの $\alpha_n$ の形式的証明（formal proof、導出）と呼ぶ。 $\varphi$ の形式的証明が存在するとき、$\varphi$ は $\Gamma$ から証明可能（provable）であるといい、$\Gamma \vdash \varphi$ と書く。$\Gamma$ が空のときは $\vdash \varphi$ と書き、$\varphi$ を定理（theorem）と呼ぶ)
  - Example 1.3-2 (同一律の形式的証明：$\varphi \to \varphi$ は次の5行で証明できる。$\theta = \varphi \to \varphi$ とおく。 (1) $\varphi \to (\theta \to \varphi)$　（H1） (2) $(\varphi \to (\theta \to \varphi)) \to ((\varphi \to \theta) \to (\varphi \to \varphi))$　（H2） (3) $(\varphi \to \theta) \to (\varphi \to \varphi)$　（1, 2 に MP） (4) $\varphi \to (\varphi \to \varphi)$　（H1、これは $\varphi \to \theta$ である） (5) $\varphi \to \varphi$　（4, 3 に MP）)

- **2. 演繹定理と基本的な導出**
  - Theorem 1.3-1 (演繹定理：論理式の集合 $\Gamma$ と論理式 $\varphi, \psi$ に対して、次の2条件は同値である。 $\Gamma \cup \{\varphi\} \vdash \psi$ $\Gamma \vdash \varphi \to \psi$)
  - Proof (第2の条件を仮定する。$\Gamma \cup \{\varphi\}$ から $\varphi \to \psi$ と $\varphi$ が得られるので、MP により $\psi$ が得られる。 第1の条件を仮定し、$\alpha_1, \dots, \alpha_n = \psi$ をその形式的証明とする)
  - Example 1.3-3 (三段論法：$\{\varphi \to \psi,\ \psi \to \chi,\ \varphi\}$ からは MP を2回使って $\chi$ が得られる。演繹定理により、次がわかる。 $\{\varphi \to \psi,\ \psi \to \chi\} \vdash \varphi \to \chi$)
  - Proposition 1.3-1 (否定に関する導出：任意の論理式 $\varphi, \psi$ に対して、次が成り立つ。 (1) 爆発律 $\{\neg\varphi\} \vdash \varphi \to \psi$ (2) 二重否定の除去 $\{\neg\neg\varphi\} \vdash \varphi$ (3) 二重否定の導入 $\{\varphi\} \vdash \neg\neg\varphi$)
  - Proof ((1) $\neg\varphi$ と (H1) から $\neg\psi \to \neg\varphi$ を得る。(H3) の $(\neg\psi \to \neg\varphi) \to (\varphi \to \psi)$ と MP により $\varphi \to \psi$ を得る)
  - Remark (証明体系はほかにもある：公理を多くして規則を MP だけにする方式は、ヒルベルト流と呼ばれます。体系の性質を数学的に調べるには便利ですが、実際に証明を書くには不向きです。数学の普段の推論に近い体系として、Chapter 4 では自然演繹を扱います)

### §1.4 健全性と完全性（命題論理）
**内容:** 証明可能性と恒真性の同値関係の概要

- **1. 健全性定理**
  - Theorem 1.4-1 (健全性定理：論理式の集合 $\Gamma$ と論理式 $\varphi$ について、$\Gamma \vdash \varphi$ ならば次が成り立つ。 $\Gamma \models \varphi$)
  - Proof (付値 $v$ が $\Gamma$ の全要素を真にするとする。形式的証明 $\alpha_1, \dots, \alpha_n = \varphi$ の各項が $v$ で真であることを、順に示す。$\alpha_i$ が公理の場合、(H1)〜(H3) はいずれもトートロジーなので真である)
  - Example 1.4-1 (証明できないことの示し方：$\vdash p \to q$ は成り立たない。$v(p) = \mathrm{T}$、$v(q) = \mathrm{F}$ とする付値で $p \to q$ は偽になるので、Theorem 1.4-1 の対偶により証明は存在しない)

- **2. 完全性定理**
  - Definition 1.4-1 (無矛盾性：論理式の集合 $\Gamma$ から証明できない論理式があるとき、$\Gamma$ は無矛盾（consistent、整合的）であるという。無矛盾でないとき、矛盾する（inconsistent）という)
  - Example 1.4-2 (無矛盾な集合と矛盾する集合：$\{p, q\}$ は無矛盾である。$p, q$ を真にする付値で $\neg p$ は偽なので、健全性定理により $\neg p$ は証明できない。一方 $\{p, \neg p\}$ は、Proposition 1.3-1 (1) によりすべての論理式を証明するので、矛盾する)
  - Proposition 1.4-1 (証明可能性と無矛盾性：次が成り立つ。 (1) $\Gamma \cup \{\neg\varphi\}$ が矛盾するならば、$\Gamma \vdash \varphi$ である。 (2) $\Gamma \cup \{\varphi\}$ が矛盾するならば、$\Gamma \vdash \neg\varphi$ である)
  - Proof ((1) $\theta$ を公理の一つとする。矛盾する集合はすべての式を証明するので、$\Gamma \cup \{\neg\varphi\} \vdash \neg\theta$ である。演繹定理により $\Gamma \vdash \neg\varphi \to \neg\theta$ となる)
  - Lemma 1.4-1 (リンデンバウムの補題：$\Gamma$ が無矛盾ならば、$\Gamma$ を含む無矛盾な集合 $\Delta$ で、すべての論理式 $\varphi$ について $\varphi \in \Delta$ または $\neg\varphi \in \Delta$ となるものが存在する)
  - Proof (論理式は可算個なので $\varphi_0, \varphi_1, \dots$ と並べる)
  - Lemma 1.4-2 (真理補題：$\Delta$ を Lemma 1.4-1 の性質をもつ無矛盾な集合とし、命題変数 $p$ に対して「$v(p) = \mathrm{T}$ となるのは $p \in \Delta$ のとき」と定める。このとき、すべての論理式 $\varphi$ について次の2条件は同値である。 $v(\varphi) = \mathrm{T}, \qquad \varphi \in \Delta$)
  - Proof (まず、$\Delta \vdash \alpha$ ならば $\alpha \in \Delta$ である。$\alpha \notin \Delta$ ならば $\neg\alpha \in \Delta$ となり、$\Delta$ が矛盾するからである。 主張を構造的帰納法で示す。命題変数の場合は定義そのものである)
  - Theorem 1.4-2 (命題論理の完全性定理：論理式の集合 $\Gamma$ と論理式 $\varphi$ について、$\Gamma \models \varphi$ ならば次が成り立つ。 $\Gamma \vdash \varphi$)
  - Proof (対偶を示す。$\Gamma \vdash \varphi$ でないとすると、Proposition 1.4-1 (1) により $\Gamma \cup \{\neg\varphi\}$ は無矛盾である。Lemma 1.4-1 でこれを極大無矛盾集合 $\Delta$ に拡大し、Lemma 1.4-2 の付値 $v$ をとる)
  - Example 1.4-3 (排中律：$p \lor \neg p$ は、略記を戻すと $\neg p \to \neg p$ であり、Example 1.3-2 により直接証明できる。より複雑なトートロジー、たとえば $((p \to q) \to p) \to p$（パースの法則）も、真理表で恒真性を確かめれば、Theorem 1.4-2 により形式的証明の存在がわかる)
  - Corollary 1.4-1 (命題論理のコンパクト性定理：論理式の集合 $\Gamma$ の任意の有限部分集合が充足可能ならば、$\Gamma$ 全体を同時に真にする付値が存在する)
  - Proof (対偶を示す。$\Gamma$ 全体を真にする付値がないとする。このとき、どんな $\varphi$ についても $\Gamma \models \varphi$ なので、完全性定理により $\Gamma$ は矛盾する。特に $\Gamma \vdash \neg(p \to p)$ である)
  - Remark (証明の方法はそのまま述語論理へ：本節の「無矛盾な集合を極大無矛盾集合に拡大し、そこからモデルを読み取る」という方法は、ヘンキン（L. Henkin）によるものです。述語論理では、真偽を決めるのに付値だけでは足りず、対象の集まりそのものを作る必要があります)

---

## Chapter 2: 述語論理の構文
**テーマ:** 量化子を含む論理式の厳密な構成

### §2.1 言語の設定
**内容:** 定数・関数・述語記号による形式言語と項の定義

- **1. 形式言語の構成要素**
  - Definition 2.1-1 (一階の言語：一階の言語（first-order language、シグネチャ signature） $\mathcal{L}$ とは、次の記号の集合の組である。 定数記号（constant symbol）； 各 $n \geq 1$ についての $n$ 項関数記号（function symbol）； 各 $n \geq 1$ についての $n$ 項述語記号（predicate symbol、関係記号 relation symbol）； どの言語にも共通して、次の論理記号を使う。可算無限個の変数（variable） $v_0, v_1, v_2, \dots$、結合子 $\neg, \to$、全称量化子（universal quantifier） $\forall$、等号 $=$、括弧とコンマである。 記号の個数を $|\mathcal{L}|$ と書き、定数・関数・述語の記号が高々可算個のとき $\mathcal{L}$ を可算な言語という)
  - Example 2.1-1 (代表的な言語：群の言語 $\{e, \cdot, {}^{-1}\}$：定数記号 $e$、2項関数記号 $\cdot$、1項関数記号 ${}^{-1}$； 順序の言語 $\{<\}$：2項述語記号 $<$； 順序環の言語 $\{0, 1, +, -, \cdot, <\}$； 算術の言語 $\{0, S, +, \cdot\}$：$S$ は1項関数記号； 集合論の言語 $\{\in\}$：2項述語記号 $\in$ だけ)

- **2. 項の帰納的定義**
  - Definition 2.1-2 (項：$\mathcal{L}$ の項（term）とは、次の規則を有限回適用して得られる記号列である。 (i) 変数と定数記号は項である。 (ii) $f$ が $n$ 項関数記号で $t_1, \dots, t_n$ が項ならば、$f(t_1, \dots, t_n)$ は項である。 変数を含まない項を閉項（closed term、基礎項 ground term）という)
  - Example 2.1-2 (算術の言語の項：$0$、$v_0$、$S(0)$、$+(v_0, S(0))$ はすべて項である。2項関数記号は、読みやすさのため $v_0 + S(0)$ のように中置で書く。$0$、$S(0)$、$S(S(0)) + 0$ は閉項である。一方 $v_0 = 0$ は、項ではなく次節で定める論理式である)
  - Proposition 2.1-1 (項の帰納法と一意可読性：次が成り立つ。 (1) 変数と定数記号が性質 $P$ をもち、$t_1, \dots, t_n$ が $P$ をもてば $f(t_1, \dots, t_n)$ も $P$ をもつならば、すべての項が $P$ をもつ。 (2) 変数でも定数記号でもない項は、$f(t_1, \dots, t_n)$ の形にただ一通りに表される)
  - Proof ((1) $P$ をもたない項があるとし、規則の適用回数が最小のものを $t$ とする。$t$ は変数でも定数記号でもないので $f(t_1, \dots, t_n)$ の形であり、各 $t_i$ は最小性により $P$ をもつ。仮定から $t$ も $P$ をもち、矛盾する)
  - Proposition 2.1-2 (可算な言語の項の個数：$\mathcal{L}$ が可算な言語ならば、$\mathcal{L}$ の項全体は可算無限集合である)
  - Proof (項は、可算個の記号からなる有限の記号列である。可算集合の有限列全体は可算なので（2-4 素朴集合論）、項全体は高々可算である。一方、変数 $v_0, v_1, \dots$ はすべて項なので、無限個ある)
  - Example 2.1-3 (閉項が表すもの：算術の言語で $S$ を $n$ 回適用した閉項 $S(S(\cdots S(0) \cdots))$ を $\overline{n}$ と書き、$n$ の数項（numeral）と呼ぶ。たとえば $\overline{2} = S(S(0))$ である)
  - Remark (「一階」の意味：一階述語論理では、変数が動くのは対象だけです。対象の集合や関数を変数にして「すべての部分集合について」と量化する論理は二階述語論理と呼ばれます。二階論理は表現力が高い反面、後で扱う完全性定理やコンパクト性定理が成り立ちません)

### §2.2 論理式と量化子
**内容:** 全称・存在量化子を含む述語論理式の帰納的構成

- **1. 原子論理式と論理式**
  - Definition 2.2-1 (原子論理式：次の形の記号列を $\mathcal{L}$ の原子論理式（atomic formula）という。 $t_1 = t_2$（$t_1, t_2$ は項）； $R(t_1, \dots, t_n)$（$R$ は $n$ 項述語記号、$t_i$ は項）)
  - Example 2.2-1 (原子論理式：順序環の言語で $x + 1 = y$ や $x \cdot x < 1 + 1$ は原子論理式である。2項述語記号 $<$ は $<(t_1, t_2)$ の代わりに $t_1 < t_2$ と書く。集合論の言語では、原子論理式は $x \in y$ と $x = y$ の2種類だけである)
  - Definition 2.2-2 (論理式：$\mathcal{L}$ の論理式（formula）とは、次の規則を有限回適用して得られる記号列である。 (i) 原子論理式は論理式である。 (ii) $\varphi, \psi$ が論理式ならば、$\neg\varphi$ と $(\varphi \to \psi)$ は論理式である。 (iii) $\varphi$ が論理式で $x$ が変数ならば、$\forall x\, \varphi$ は論理式である。 他の記号は、次の略記とする。 $\varphi \lor \psi := \neg\varphi \to \psi, \varphi \land \psi := \neg(\varphi \to \neg\psi), \varphi \leftrightarrow \psi := (\varphi \to \psi) \land (\psi \to \varphi), \exists x\, \varphi := \neg\forall x\, \neg\varphi$ $\exists$ を存在量化子（existential quantifier）という。また $\neg(t_1 = t_2)$ を $t_1 \neq t_2$ と書く)
  - Example 2.2-2 (数学の主張の記号化：順序の言語で「任意の2元の間に第3の元がある」（稠密性）は、次の論理式で表される。 $\forall x\, \forall y\, \bigl( x < y \to \exists z\, (x < z \land z < y)\bigr)$ 群の言語で「どの元にも逆元がある」は $\forall x\, \exists y\, (x \cdot y = e \land y \cdot x = e)$ と書ける)
  - Proposition 2.2-1 (論理式の個数：$\mathcal{L}$ が可算な言語ならば、$\mathcal{L}$ の論理式全体は可算無限集合である)
  - Proof (論理式は、可算個の記号からなる有限列なので、高々可算個である。$v_n = v_n$（$n = 0, 1, \dots$）はすべて異なる論理式なので、無限個ある)

- **2. 量化子の順序と記法**
  - Example 2.2-3 (量化子の順序：自然数の通常の大小関係で考える。 $\forall x\, \exists y\, (x < y)$ は「どの数にも、それより大きい数がある」を意味し、正しい。； $\exists y\, \forall x\, (x < y)$ は「すべての数より大きい数がある」を意味し、誤りである。； 前者では $y$ を $x$ に応じて選べるが、後者では先に $y$ を一つ固定しなければならない)
  - Example 2.2-4 (連続性の記号化：順序体の言語に1項関数記号 $f$ を加えると、「$f$ が点 $a$ で連続である」は次の形に書ける。 $\forall \varepsilon > 0\, \exists \delta > 0\, \forall x\, \bigl(|x - a| < \delta \quad \to |f(x) - f(a)| < \varepsilon\bigr)$ ここで $|x - a| < \delta$ は、$-\delta < x - a \land x - a < \delta$ の略記である)
  - Remark (量化子の記号の由来：$\forall$ は「すべて（All）」の A を、$\exists$ は「存在する（Exists）」の E を裏返した記号です。述語と量化子による論理の体系は、1879年にフレーゲが『概念記法』で初めて組織的に与えました)

### §2.3 自由変数と束縛変数
**内容:** 変数スコープの区別と代入の自由性条件

- **1. 自由変数と束縛変数**
  - Definition 2.3-1 (自由変数：$\forall x\, \varphi$ という形の部分論理式において、$\varphi$ を量化子 $\forall x$ のスコープ（scope、作用域）という。変数 $x$ の出現が $\forall x$ のスコープ内（または量化子の直後）にあるとき束縛出現（bound occurrence）、そうでないとき自由出現（free occurrence）という。自由出現をもつ変数を自由変数（free variable）といい、その集合 $\mathrm{FV}(\varphi)$ は次の再帰で定まる。 原子論理式では、現れる変数全体； $\mathrm{FV}(\neg\varphi) = \mathrm{FV}(\varphi)$； $\mathrm{FV}(\varphi \to \psi) = \mathrm{FV}(\varphi) \cup \mathrm{FV}(\psi)$； $\mathrm{FV}(\forall x\, \varphi) = \mathrm{FV}(\varphi) \setminus \{x\}$)
  - Example 2.3-1 (自由と束縛の判定：$\forall x\, (x < y) \to x = z$ では、前半の $x$ は束縛出現、後半の $x$ は自由出現である。自由変数の集合は $\{x, y, z\}$ である。同じ変数が、一つの論理式の中で両方の現れ方をすることがある)

- **2. 代入と自由性の条件**
  - Definition 2.3-2 (代入：論理式 $\varphi$ の中の変数 $x$ の自由出現をすべて項 $t$ に置き換えて得られる論理式を、$\varphi[t/x]$ と書き、$\varphi$ への $t$ の代入（substitution）という。文脈から明らかなときは $\varphi(t)$ とも書く)
  - Example 2.3-2 (代入の計算：$\varphi$ を $\forall x\, (x < y) \to x = z$ とすると、$\varphi[1/x]$ は $\forall x\, (x < y) \to 1 = z$ である。束縛出現の $x$ は置き換えない)
  - Definition 2.3-3 (代入可能：$x$ の自由出現がどれも、$t$ に現れる変数 $y$ に対する量化子 $\forall y$ のスコープ内にないとき、$t$ は $\varphi$ の $x$ に代入可能（substitutable、free for x）であるという)
  - Example 2.3-3 (変数の捕捉：自然数の順序で $\varphi(x)$ を $\exists y\, (x < y)$、つまり「$x$ より大きい数がある」とする。$t = y$ を代入すると $\exists y\, (y < y)$ となり、これは偽である。$y$ が $\exists y$ に捕捉されたためで、$y$ は $\varphi$ の $x$ に代入可能でない。一方、$t = z$ は代入可能で、$\exists y\, (z < y)$ は期待どおり「$z$ より大きい数がある」を意味する)
  - Proposition 2.3-1 (代入可能である十分条件：次のいずれかが成り立てば、$t$ は $\varphi$ の $x$ に代入可能である。 (1) $t$ が閉項である。 (2) $t$ のどの変数も、$\varphi$ の中で量化されていない。 (3) $t = x$ である)
  - Proof (代入可能でないとは、$x$ のある自由出現が、$t$ の変数 $y$ に対する $\forall y$ のスコープ内にあることである。(1) では $t$ に変数がないので起こらない。(2) では、そのような $\forall y$ が $\varphi$ に存在しない)
  - Proposition 2.3-2 (代入と自由変数：$t$ が $\varphi$ の $x$ に代入可能で、$x \in \mathrm{FV}(\varphi)$ とする。$t$ の変数全体を $\mathrm{var}(t)$ と書くと、次が成り立つ。 $\mathrm{FV}(\varphi[t/x]) \quad = (\mathrm{FV}(\varphi) \setminus \{x\}) \cup \mathrm{var}(t)$)
  - Proof ($\varphi[t/x]$ の自由出現は、2種類ある。$\varphi$ にあった $x$ 以外の変数の自由出現は、そのまま残る。これらは右辺の第1の集合を与える。もう一つは、代入された $t$ の中の変数である。代入可能性により、それらはどの量化子にも束縛されず、自由出現となる)
  - Example 2.3-4 (閉項の代入：$\varphi(x, y)$ を $\exists z\, (x + z = y)$ とする。$\varphi[\overline{2}/x]$ は $\exists z\, (\overline{2} + z = y)$ であり、自由変数は $y$ だけになる。自然数の上では、これは「$y$ は2以上である」を意味する)
  - Remark (プログラミングの変数スコープとの類似：束縛変数は、関数の中の局所変数に似ています。名前を一斉に付け替えても意味は変わりません。変数の捕捉は、プログラミング言語のマクロ展開で起こる名前の衝突と同じ現象です。ラムダ計算では、束縛変数の付け替えを「アルファ変換」と呼び、代入の定義の中で扱います)

### §2.4 文と理論
**内容:** 自由変数を持たない論理式（文）と公理系の概念

- **1. 文と閉包**
  - Definition 2.4-1 (文：自由変数をもたない論理式を文（sentence、閉論理式 closed formula）という。論理式 $\varphi$ の自由変数が $x_1, \dots, x_n$ のとき、文 $\forall x_1 \cdots \forall x_n\, \varphi$ を $\varphi$ の全称閉包（universal closure）という)
  - Example 2.4-1 (文と文でない論理式：$\forall x\, \exists y\, (x < y)$ は文である。$\exists y\, (x < y)$ は $x$ が自由なので文ではない。後者の全称閉包が前者である)
  - Proposition 2.4-1 (文の組み立て：$\varphi, \psi$ が文ならば、$\neg\varphi$ と $\varphi \to \psi$ は文である。また $\mathrm{FV}(\varphi) \subseteq \{x\}$ ならば、$\forall x\, \varphi$ は文であり、閉項 $t$ に対して $\varphi[t/x]$ も文である)
  - Proof (Definition 2.3-1 の再帰式により、$\mathrm{FV}(\neg\varphi)$ と $\mathrm{FV}(\varphi \to \psi)$ は空集合の合併であるから空である)

- **2. 理論の例**
  - Definition 2.4-2 (理論：$\mathcal{L}$ の文の集合 $T$ を $\mathcal{L}$ の理論（theory）という。$T$ の要素を $T$ の公理（axiom）といい、$T$ を公理系（axiom system）ともいう)
  - Example 2.4-2 (群の理論：群の言語 $\{e, \cdot, {}^{-1}\}$ で、次の3つの文からなる理論 $T_{\mathrm{grp}}$ を考える。 $\forall x\, \forall y\, \forall z\, \bigl((x \cdot y) \cdot z = x \cdot (y \cdot z)\bigr), \forall x\, (x \cdot e = x \land e \cdot x = x), \forall x\, (x \cdot x^{-1} = e \land x^{-1} \cdot x = e)$ これに $\forall x\, \forall y\, (x \cdot y = y \cdot x)$ を加えると、アーベル群の理論になる)
  - Example 2.4-3 (稠密な全順序の理論：順序の言語 $\{<\}$ で、非反射性 $\forall x\, \neg(x < x)$、推移性、比較可能性 $\forall x\, \forall y\, (x < y \lor x = y \lor y < x)$、稠密性、最大元も最小元もないこと、を述べる文の集合を $\mathrm{DLO}$ と書く。有理数全体の通常の順序は、これらをすべて満たす)
  - Example 2.4-4 (元の個数を述べる文：$n \geq 2$ に対して、次の文を $\lambda_n$ とする。 $\exists x_1 \cdots \exists x_n \bigwedge_{1 \leq i < j \leq n} x_i \neq x_j$ $\lambda_n$ は「異なる元が少なくとも $n$ 個ある」ことを述べる。理論 $\{\lambda_n \mid n \geq 2\}$ は、「元が無限個ある」という条件を表す)
  - Proposition 2.4-2 (有限個の公理の連言：理論 $T = \{\sigma_1, \dots, \sigma_n\}$ が有限個の文からなるとき、$\sigma = \sigma_1 \land \dots \land \sigma_n$ は一つの文である)
  - Proof ($\land$ は $\neg$ と $\to$ の略記なので、Proposition 2.4-1 を繰り返し使えば、$\sigma$ は文である)
  - Remark (公理の意味の変化：古代ギリシアでは、公理は「自明な真理」と考えられていました。現代の数学では、公理はむしろ「どのような構造を考えるかの指定」です。群の公理は何かが真だと主張しているのではなく、群と呼ぶものの条件を定めています)

---

## Chapter 3: 述語論理の意味論
**テーマ:** モデルにおける真偽の判定、冠頭標準形

### §3.1 構造（モデル）の定義
**内容:** 対象領域と記号解釈からなる構造の定義

- **1. 構造の定義**
  - Definition 3.1-1 (構造：言語 $\mathcal{L}$ の構造（structure、$\mathcal{L}$-構造、モデル model） $\mathcal{M}$ とは、空でない集合 $M$ と、次の解釈の指定の組である。 各定数記号 $c$ に対する元 $c^{\mathcal{M}} \in M$； 各 $n$ 項関数記号 $f$ に対する写像 $f^{\mathcal{M}} \colon M^n \to M$； 各 $n$ 項述語記号 $R$ に対する関係 $R^{\mathcal{M}} \subseteq M^n$； $M$ を $\mathcal{M}$ の対象領域（domain、universe、台集合）という。$M$ の濃度を $\mathcal{M}$ の濃度という)
  - Example 3.1-1 (順序の言語の構造：言語 $\{<\}$ の構造は、空でない集合とその上の2項関係の組である。$(\mathbb{N}, <)$、$(\mathbb{Q}, <)$ は通常の大小関係を解釈とする構造である。一方、$M = \{a, b\}$ で $<^{\mathcal{M}} = \{(a, a)\}$ とするものも構造である。構造であるためには、$<$ が順序の性質をもつ必要はない)
  - Example 3.1-2 (群の言語の構造：$(\mathbb{Z}, 0, +, -)$ は、$e$ を $0$、$\cdot$ を加法、${}^{-1}$ を符号の反転と解釈する構造である。また、$(\mathbb{R} \setminus \{0\}, 1, \times, x \mapsto 1/x)$ も同じ言語の構造である。記号 $\cdot$ が何を表すかは、構造が決める)

- **2. 項の値**
  - Definition 3.1-2 (割り当てと項の値：写像 $s \colon \{v_0, v_1, \dots\} \to M$ を変数への割り当て（variable assignment）という。項 $t$ の値 $t^{\mathcal{M}}[s] \in M$ を、次の再帰で定める。 変数 $x$ に対し、$x^{\mathcal{M}}[s] = s(x)$； 定数記号 $c$ に対し、$c^{\mathcal{M}}[s] = c^{\mathcal{M}}$； $f(t_1, \dots, t_n)$ に対し、次の式で定める。； $f(t_1, \dots, t_n)^{\mathcal{M}}[s] \quad = f^{\mathcal{M}}(t_1^{\mathcal{M}}[s], \dots, t_n^{\mathcal{M}}[s])$)
  - Example 3.1-3 (項の値の計算：$\mathcal{M} = (\mathbb{N}, 0, S, +, \times)$、$s(x) = 3$、$s(y) = 2$ とする。項 $S(x) \cdot (y + S(0))$ の値は $4 \times (2 + 1) = 12$ である)
  - Proposition 3.1-1 (項の値の一致：割り当て $s, s'$ が項 $t$ のすべての変数で一致するならば、次が成り立つ。 $t^{\mathcal{M}}[s] = t^{\mathcal{M}}[s']$)
  - Proof (項の帰納法による。$t$ が変数の場合は仮定そのもの、定数記号の場合は値が割り当てによらない。$t = f(t_1, \dots, t_n)$ の場合、各 $t_i$ の変数は $t$ の変数なので、帰納法の仮定から $t_i$ の値が一致する。したがって $t$ の値も一致する)

- **3. 構造の同型**
  - Definition 3.1-3 (同型：$\mathcal{L}$-構造 $\mathcal{M}, \mathcal{N}$ の間の全単射 $h \colon M \to N$ が、次の条件を満たすとき同型写像（isomorphism）という。 $h(c^{\mathcal{M}}) = c^{\mathcal{N}}$； $h(f^{\mathcal{M}}(a_1, \dots, a_n)) = f^{\mathcal{N}}(h(a_1), \dots, h(a_n))$； $(a_1, \dots, a_n) \in R^{\mathcal{M}}$ と $(h(a_1), \dots, h(a_n)) \in R^{\mathcal{N}}$ が同値； 同型写像が存在するとき、$\mathcal{M}$ と $\mathcal{N}$ は同型（isomorphic）であるといい、$\mathcal{M} \cong \mathcal{N}$ と書く)
  - Example 3.1-4 (指数関数による同型：指数関数 $h(x) = e^x$ は、$(\mathbb{R}, 0, +)$ から $(\mathbb{R}_{>0}, 1, \times)$ への同型写像である。$h(0) = 1$ と $h(a + b) = h(a) h(b)$ が成り立つからである)
  - Proposition 3.1-2 (同型と項の値：$h \colon \mathcal{M} \to \mathcal{N}$ が同型写像ならば、任意の項 $t$ と割り当て $s$ に対して次が成り立つ。 $h(t^{\mathcal{M}}[s]) = t^{\mathcal{N}}[h \circ s]$)
  - Proof (項の帰納法による。変数の場合、両辺は $h(s(x))$ である。定数記号の場合、$h(c^{\mathcal{M}}) = c^{\mathcal{N}}$ である。$t = f(t_1, \dots, t_n)$ の場合、同型写像が $f$ の解釈を保つことと、各 $t_i$ に対する帰納法の仮定を順に使えばよい)
  - Remark (対象領域が空でないことの理由：構造の対象領域は空でないと約束します。空の領域を許すと、$\forall x\, \varphi$ から $\exists x\, \varphi$ を導くという普通の推論が成り立たなくなるからです)

### §3.2 充足関係の定義
**内容:** 付値に基づく論理式の充足関係のタルスキによる定義

- **1. 充足関係の帰納的定義**
  - Definition 3.2-1 (充足関係：構造 $\mathcal{M}$ と割り当て $s$ が論理式 $\varphi$ を充足する（satisfy）ことを $\mathcal{M} \models \varphi[s]$ と書き、次の再帰で定める。 $\mathcal{M} \models (t_1 = t_2)[s]$ は、$t_1^{\mathcal{M}}[s] = t_2^{\mathcal{M}}[s]$ のとき； $\mathcal{M} \models R(t_1, \dots, t_n)[s]$ は、$(t_1^{\mathcal{M}}[s], \dots, t_n^{\mathcal{M}}[s]) \in R^{\mathcal{M}}$ のとき； $\mathcal{M} \models \neg\varphi[s]$ は、$\mathcal{M} \models \varphi[s]$ でないとき； $\mathcal{M} \models (\varphi \to \psi)[s]$ は、$\mathcal{M} \models \varphi[s]$ でないか、$\mathcal{M} \models \psi[s]$ のとき； $\mathcal{M} \models \forall x\, \varphi[s]$ は、すべての $a \in M$ で $\mathcal{M} \models \varphi[s(x \mapsto a)]$ のとき)
  - Example 3.2-1 (充足の判定：$\mathcal{M} = (\mathbb{N}, <)$、$s(x) = 0$ とする。$\forall y\, \neg(y < x)$ は、すべての自然数 $a$ について $a < 0$ でないので充足される。$s(x) = 3$ とすると、$a = 0$ が $a < 3$ を満たすので充足されない)
  - Proposition 3.2-1 (略記の意味：次が成り立つ。 (1) $\mathcal{M} \models (\varphi \land \psi)[s]$ は、$\varphi, \psi$ がともに充足されることと同値である。 (2) $\mathcal{M} \models (\varphi \lor \psi)[s]$ は、$\varphi, \psi$ の少なくとも一方が充足されることと同値である。 (3) $\mathcal{M} \models \exists x\, \varphi[s]$ は、ある $a \in M$ で $\mathcal{M} \models \varphi[s(x \mapsto a)]$ となることと同値である)
  - Proof ((1) $\neg(\varphi \to \neg\psi)$ が充足されるのは、$\varphi \to \neg\psi$ が充足されないとき、すなわち $\varphi$ が充足され $\neg\psi$ が充足されないときである)

- **2. 割り当てと代入に関する補題**
  - Theorem 3.2-1 (一致の補題：割り当て $s, s'$ が $\mathrm{FV}(\varphi)$ の上で一致するならば、次の2条件は同値である。 $\mathcal{M} \models \varphi[s], \qquad \mathcal{M} \models \varphi[s']$)
  - Proof ($\varphi$ に関する帰納法で、すべての $s, s'$ について同時に示す。原子論理式の場合は Proposition 3.1-1 による。$\neg$ と $\to$ の場合は帰納法の仮定から明らかに従う)
  - Theorem 3.2-2 (代入の補題：項 $t$ が $\varphi$ の $x$ に代入可能ならば、$a = t^{\mathcal{M}}[s]$ とおくと、次の2条件は同値である。 $\mathcal{M} \models \varphi[t/x]\,[s]$ $\mathcal{M} \models \varphi[s(x \mapsto a)]$)
  - Proof (まず項 $u$ について、$u$ の中の $x$ を $t$ に置き換えた項 $u'$ は $u'^{\mathcal{M}}[s] = u^{\mathcal{M}}[s(x \mapsto a)]$ を満たす。これは項の帰納法でわかる。これにより原子論理式の場合が従い、$\neg$ と $\to$ の場合は帰納法の仮定から従う)
  - Example 3.2-2 (代入可能性が必要な理由：$\mathcal{M} = (\mathbb{N}, <)$、$\varphi = \exists y\, (x < y)$、$t = y$、$s(y) = 0$ とする。$\varphi$ は $s(x \mapsto 0)$ で充足されるが、$\varphi[y/x] = \exists y\, (y < y)$ は充足されない。代入可能でないと、補題は成り立たない)
  - Theorem 3.2-3 (同型不変性：$h \colon \mathcal{M} \to \mathcal{N}$ が同型写像ならば、任意の文 $\sigma$ について次の2条件は同値である。 $\mathcal{M} \models \sigma, \qquad \mathcal{N} \models \sigma$)
  - Proof (より強く、任意の論理式 $\varphi$ と割り当て $s$ について、$\mathcal{M} \models \varphi[s]$ と $\mathcal{N} \models \varphi[h \circ s]$ が同値であることを帰納法で示す)
  - Remark (定義は循環していないか：「$\forall x\, \varphi$ が真とは、すべての $a$ で $\varphi$ が真であること」という定義は、同じことを言い換えているだけに見えるかもしれません)

### §3.3 論理的帰結と妥当式
**内容:** 全モデルでの真偽（意味論的帰結）と妥当性の概念

- **1. 妥当式と論理的帰結**
  - Definition 3.3-1 (妥当式と充足可能性：すべての構造 $\mathcal{M}$ とすべての割り当て $s$ で $\mathcal{M} \models \varphi[s]$ となる論理式を妥当式（valid formula、恒真式）といい、$\models \varphi$ と書く。ある $\mathcal{M}$ と $s$ で $\Gamma$ の全要素が充足されるとき、論理式の集合 $\Gamma$ は充足可能（satisfiable）であるという)
  - Example 3.3-1 (妥当式と妥当でない式：$\forall x\, (x = x)$ は妥当式である。$\exists x\, \exists y\, (x \neq y)$ は充足可能だが妥当でない。対象領域が1点の構造で偽になるからである)
  - Definition 3.3-2 (論理的帰結：論理式の集合 $\Gamma$ の全要素を充足するすべての $\mathcal{M}, s$ が $\varphi$ も充足するとき、$\varphi$ は $\Gamma$ の論理的帰結（logical consequence、意味論的帰結）であるといい、$\Gamma \models \varphi$ と書く。$\varphi \models \psi$ と $\psi \models \varphi$ がともに成り立つとき、両者は論理的に同値であるという)
  - Example 3.3-2 (群論の定理：$T_{\mathrm{grp}}$ を群の公理系、$\sigma$ を「$\forall x\, (x \cdot x = e)$ ならば可換」を表す文とする。すべての元が $x \cdot x = e$ を満たす群は可換であるから、$T_{\mathrm{grp}} \models \sigma$ である)
  - Proposition 3.3-1 (帰結と充足不可能性：理論 $T$ と文 $\sigma$ について、次の2条件は同値である。 (1) $T \models \sigma$ (2) $T \cup \{\neg\sigma\}$ はモデルをもたない)
  - Proof ((1) が成り立てば、$T$ のモデルでは $\sigma$ が真なので $\neg\sigma$ は偽である。よって $T \cup \{\neg\sigma\}$ のモデルはない。逆に (1) が成り立たなければ、$T$ のモデルで $\sigma$ が偽のものがある)
  - Example 3.3-3 (量化子の順序の反例：$\forall x\, \exists y\, R(x, y)$ から $\exists y\, \forall x\, R(x, y)$ は帰結しない。$\mathcal{M} = (\mathbb{N}, <)$ で $R$ を $<$ と解釈すると、前者は真、後者は偽である)

- **2. 基本的な妥当式**
  - Proposition 3.3-2 (量化子に関する妥当式：次の論理式は妥当である。 (1) $t$ が $\varphi$ の $x$ に代入可能なとき $\forall x\, \varphi \to \varphi[t/x]$ (2) $x \notin \mathrm{FV}(\varphi)$ のとき $\forall x\, (\varphi \to \psi) \to (\varphi \to \forall x\, \psi)$ また、$\models \varphi$ ならば $\models \forall x\, \varphi$ である)
  - Proof ((1) $\forall x\, \varphi$ が $s$ で充足されるとする。特に $a = t^{\mathcal{M}}[s]$ について $\varphi$ は $s(x \mapsto a)$ で充足される。代入の補題（Theorem 3.2-2）により、$\varphi[t/x]$ は $s$ で充足される)
  - Proposition 3.3-3 (等号に関する妥当式：次の論理式は妥当である。 (1) $x = x$ (2) $\varphi$ を原子論理式とし、$\varphi'$ を $\varphi$ の中の $x$ のいくつかを $y$ に置き換えたものとするとき $x = y \to (\varphi \to \varphi')$)
  - Proof ((1) $s(x) = s(x)$ である。(2) $s(x) = s(y)$ とする。$\varphi$ と $\varphi'$ に現れる項は、対応する位置で $x$ が $y$ に代わっただけなので、項の帰納法により値が一致する)
  - Proposition 3.3-4 (量化子の双対性と束縛変数の付け替え：次の論理的同値が成り立つ。 (1) $\neg\forall x\, \varphi \ \text{と}\ \exists x\, \neg\varphi$ (2) $y$ が $\varphi$ に現れないとき $\forall x\, \varphi \ \text{と}\ \forall y\, \varphi[y/x]$)
  - Proof ((1) $\exists x\, \neg\varphi$ は $\neg\forall x\, \neg\neg\varphi$ の略記であり、$\neg\neg\varphi$ と $\varphi$ は常に充足が一致する。 (2) $y$ は $\varphi$ に現れないので代入可能である)
  - Remark (妥当性は判定できるか：命題論理のトートロジーは、真理表で必ず有限の手順で判定できました。述語論理では、構造が無限に多く、無限の対象領域もあるので、すべてを調べることはできません)

### §3.4 冠頭標準形とスコーレム化
**内容:** 冠頭標準形への変形とスコーレム関数による全称化、充足可能性の保存

- **1. 冠頭標準形**
  - Definition 3.4-1 (冠頭標準形：量化子を含まない論理式 $\alpha$（母式 matrix）と、$Q_i \in \{\forall, \exists\}$ を使って、次の形に書ける論理式を冠頭標準形（冠頭形、prenex normal form）という。先頭の量化子の列を冠頭部（prefix）という。 $Q_1 x_1 \cdots Q_n x_n\, \alpha$)
  - Example 3.4-1 (冠頭形とそうでない式：$\forall x\, \exists y\, (P(x) \to R(x, y))$ は冠頭形である。$\forall x\, P(x) \to \exists y\, Q(y)$ は、量化子が含意の内側にあるので冠頭形でない)
  - Theorem 3.4-1 (冠頭標準形定理：任意の論理式は、ある冠頭標準形の論理式と論理的に同値である)
  - Proof (論理式の構成に関する帰納法で示す。原子論理式はそのまま冠頭形である)
  - Example 3.4-2 (冠頭形への変形：$\forall x\, P(x) \to \forall x\, Q(x)$ は、まず後件の変数を付け替えて $\forall x\, P(x) \to \forall y\, Q(y)$ とする。量化子を順に出すと $\exists x\, \forall y\, (P(x) \to Q(y))$ を得る。後件の量化子を先に出せば $\forall y\, \exists x\, (P(x) \to Q(y))$ となるので、冠頭形は一意ではない)

- **2. スコーレム化**
  - Definition 3.4-2 (スコーレム化：冠頭形の文で、最初の存在量化子が $\forall x_1 \cdots \forall x_k\, \exists y\, \beta$ の形で現れるとする。新しい $k$ 変数関数記号 $f$（$k = 0$ なら新しい定数記号）を使い、次の文に置き換える。 $\forall x_1 \cdots \forall x_k\, \beta[f(x_1, \dots, x_k)/y]$ これを存在量化子がなくなるまで繰り返して得る全称の文 $\sigma^S$ を、$\sigma$ のスコーレム標準形（Skolem normal form）という。この操作をスコーレム化（Skolemization）、追加した記号をスコーレム関数という)
  - Example 3.4-3 (スコーレム化の計算：$\forall x\, \exists y\, R(x, y)$ は $\forall x\, R(x, f(x))$ になる。$\exists u\, \forall x\, \exists y\, R(u, x, y)$ は、まず定数 $c$ を使って $\forall x\, \exists y\, R(c, x, y)$ となり、次に $\forall x\, R(c, x, g(x))$ となる)
  - Theorem 3.4-2 (スコーレム化と充足可能性：冠頭形の文 $\sigma$ が充足可能であることと、そのスコーレム標準形 $\sigma^S$ が充足可能であることは同値である)
  - Proof (1回の置き換えについて示せばよい。束縛変数を付け替えて、代入 $\beta[f(\bar{x})/y]$ が許されるとしてよい。 構造 $\mathcal{M}'$ が置き換え後の文を満たすならば、各 $\bar{a}$ に対して $f^{\mathcal{M}'}(\bar{a})$ が $y$ の例になる（代入の補題）)
  - Remark (自動定理証明の前処理：$\Gamma \models \varphi$ を示すには、$\Gamma \cup \{\neg\varphi\}$ が充足不可能であることを示せば十分です（Proposition 3.3-1）)

---

## Chapter 4: 自然演繹と公理的証明
**テーマ:** 形式的な証明図と推論規則

### §4.1 自然演繹体系
**内容:** 仮定の導入・除去に基づく直感的な証明体系

- **1. 推論規則**
  - Definition 4.1-1 (自然演繹の規則：次の規則を有限回使って得られる関係を $\Gamma \vdash_{\mathrm{N}} \varphi$ とする。 仮定：$\varphi \in \Gamma$ ならば $\Gamma \vdash_{\mathrm{N}} \varphi$； $\to$ 導入：$\Gamma, \varphi \vdash_{\mathrm{N}} \psi$ から $\Gamma \vdash_{\mathrm{N}} \varphi \to \psi$； $\to$ 除去：$\Gamma \vdash_{\mathrm{N}} \varphi \to \psi$ と $\Gamma \vdash_{\mathrm{N}} \varphi$ から $\Gamma \vdash_{\mathrm{N}} \psi$； $\neg$ 導入：$\Gamma, \varphi \vdash_{\mathrm{N}} \psi$ と $\Gamma, \varphi \vdash_{\mathrm{N}} \neg\psi$ から $\Gamma \vdash_{\mathrm{N}} \neg\varphi$； 二重否定除去：$\Gamma \vdash_{\mathrm{N}} \neg\neg\varphi$ から $\Gamma \vdash_{\mathrm{N}} \varphi$； $\forall$ 導入：$x$ が $\Gamma$ で自由でなく $\Gamma \vdash_{\mathrm{N}} \varphi$ ならば $\Gamma \vdash_{\mathrm{N}} \forall x\, \varphi$； $\forall$ 除去：$\Gamma \vdash_{\mathrm{N}} \forall x\, \varphi$ から $\Gamma \vdash_{\mathrm{N}} \varphi[t/x]$（$t$ は代入可能）； 等号導入：$\Gamma \vdash_{\mathrm{N}} t = t$； 等号除去：$\Gamma \vdash_{\mathrm{N}} t_1 = t_2$ と $\Gamma \vdash_{\mathrm{N}} \varphi[t_1/x]$ から $\Gamma \vdash_{\mathrm{N}} \varphi[t_2/x]$（$t_1, t_2$ は代入可能）； また、$\Gamma$ より大きい仮定の集合に移っても、導出は有効とする（弱化。$\forall$ 導入で使う変数は、必要なら付け替える）)
  - Example 4.1-1 (対偶の導出：$\varphi \to \psi$ と $\neg\psi$ を仮定し、さらに $\varphi$ を仮定する。$\to$ 除去で $\psi$ が得られ、$\neg\psi$ と合わせて $\neg$ 導入により $\neg\varphi$ を得る。よって次が成り立つ。 $\varphi \to \psi,\ \neg\psi \vdash_{\mathrm{N}} \neg\varphi$ さらに $\to$ 導入を2回使えば、$\vdash_{\mathrm{N}} (\varphi \to \psi) \to (\neg\psi \to \neg\varphi)$ となる)
  - Example 4.1-2 (量化子を含む導出：$\forall x\, (P(x) \to Q(x))$ と $\forall x\, P(x)$ を仮定する。$\forall$ 除去で $P(x) \to Q(x)$ と $P(x)$ を得て、$\to$ 除去で $Q(x)$ を得る。$x$ は2つの仮定で自由でないので、$\forall$ 導入により $\forall x\, Q(x)$ を得る)

- **2. 他の結合子の規則**
  - Proposition 4.1-1 (連言と選言の規則：次が成り立つ。 (1) $\varphi, \psi \vdash_{\mathrm{N}} \varphi \land \psi$ (2) $\varphi \land \psi \vdash_{\mathrm{N}} \varphi$ かつ $\varphi \land \psi \vdash_{\mathrm{N}} \psi$ (3) $\varphi \vdash_{\mathrm{N}} \varphi \lor \psi$ かつ $\psi \vdash_{\mathrm{N}} \varphi \lor \psi$ (4) $\Gamma, \varphi \vdash_{\mathrm{N}} \chi$、$\Gamma, \psi \vdash_{\mathrm{N}} \chi$、$\Gamma \vdash_{\mathrm{N}} \varphi \lor \psi$ ならば $\Gamma \vdash_{\mathrm{N}} \chi$)
  - Proof ((1) $\varphi \to \neg\psi$ を仮定すると、$\varphi$ から $\neg\psi$ が出て、仮定の $\psi$ と矛盾する。$\neg$ 導入で $\neg(\varphi \to \neg\psi)$ を得る。 (2) $\varphi \land \psi$ と $\neg\varphi$ を仮定する)
  - Proposition 4.1-2 (存在量化子の規則：次が成り立つ。 (1) $t$ が $\varphi$ の $x$ に代入可能ならば $\varphi[t/x] \vdash_{\mathrm{N}} \exists x\, \varphi$ (2) $x$ が $\Gamma$ と $\chi$ で自由でなく、$\Gamma, \varphi \vdash_{\mathrm{N}} \chi$ かつ $\Gamma \vdash_{\mathrm{N}} \exists x\, \varphi$ ならば $\Gamma \vdash_{\mathrm{N}} \chi$)
  - Proof ((1) $\forall x\, \neg\varphi$ を仮定すると、$\forall$ 除去で $\neg\varphi[t/x]$ を得て、仮定の $\varphi[t/x]$ と矛盾する。$\neg$ 導入で $\neg\forall x\, \neg\varphi$ を得る。 (2) $\neg\chi$ を仮定する)
  - Example 4.1-3 (排中律：$\neg(\varphi \lor \neg\varphi)$ を仮定する。さらに $\varphi$ を仮定すると $\varphi \lor \neg\varphi$ が出て矛盾するので、$\neg\varphi$ を得る。すると再び $\varphi \lor \neg\varphi$ が出て矛盾する。よって $\vdash_{\mathrm{N}} \varphi \lor \neg\varphi$ である)
  - Remark (直観主義論理とカリー＝ハワード対応：二重否定除去の規則を取り除いた体系は直観主義論理の自然演繹になります。そこでは排中律が一般には証明できず、「存在する」ことの証明は具体的な対象の構成を与えます。さらに直観主義の自然演繹の証明は、型付きラムダ計算のプログラムと対応します（カリー＝ハワード対応）)

### §4.2 ヒルベルト流公理体系
**内容:** 公理スキーマを用いた形式的証明体系とその同値性

- **1. 公理と形式的証明**
  - Definition 4.2-1 (述語論理の公理：次の形の論理式、およびそれらに全称量化子をいくつか前置して得られる論理式を論理公理（logical axiom）とする。 (H1)〜(H3)：Definition 1.3-1 の3つの図式； (Q1)：$t$ が $\varphi$ の $x$ に代入可能なとき； $\forall x\, \varphi \to \varphi[t/x]$ (Q2)； $\forall x\, (\varphi \to \psi) \quad \to (\forall x\, \varphi \to \forall x\, \psi)$ (Q3)：$x \notin \mathrm{FV}(\varphi)$ のとき； $\varphi \to \forall x\, \varphi$ (E1)； $x = x$ (E2)：$\varphi$ が原子論理式で、$\varphi'$ が $\varphi$ の中の $x$ のいくつかを $y$ に置き換えたものであるとき； $x = y \to (\varphi \to \varphi')$ 推論規則はモーダス・ポネンスだけとする。$\Gamma \vdash \varphi$ の定義は Definition 1.3-2 と同じで、公理を論理公理とする)
  - Example 4.2-1 (全称から存在へ：(Q1) により $\forall x\, \varphi \to \varphi$ と $\forall x\, \neg\varphi \to \neg\varphi$ は公理である。後者の対偶をとると $\varphi \to \neg\forall x\, \neg\varphi$、すなわち $\varphi \to \exists x\, \varphi$ が得られる。2つを三段論法でつなぐと $\vdash \forall x\, \varphi \to \exists x\, \varphi$ となる)
  - Theorem 4.2-1 (命題論理からの引き継ぎ：次が成り立つ。 (1) トートロジーの命題変数に論理式を代入して得られる論理式は、証明可能である。 (2) 演繹定理：$\Gamma \cup \{\varphi\} \vdash \psi$ と $\Gamma \vdash \varphi \to \psi$ は同値である。 (3) $\Gamma \cup \{\neg\varphi\}$ が矛盾するならば $\Gamma \vdash \varphi$ であり、$\Gamma \cup \{\varphi\}$ が矛盾するならば $\Gamma \vdash \neg\varphi$ である)
  - Proof ((1) 完全性定理（Theorem 1.4-2）により、トートロジーには (H1)〜(H3) と MP による証明がある。その全体で命題変数に論理式を代入すれば、述語論理の証明になる。 (2) Theorem 1.3-1 の証明は、(H1)、(H2)、MP と、公理か仮定である行の扱いだけを使うので、そのまま通用する)

- **2. 一般化に関する定理**
  - Theorem 4.2-2 (一般化定理：$\Gamma \vdash \varphi$ で、$x$ が $\Gamma$ のどの論理式でも自由でないならば、次が成り立つ。 $\Gamma \vdash \forall x\, \varphi$)
  - Proof ($\varphi$ の形式的証明の各行 $\alpha$ について、$\Gamma \vdash \forall x\, \alpha$ を順に示す。 $\alpha$ が論理公理ならば、$\forall x\, \alpha$ も論理公理である)
  - Theorem 4.2-3 (定数に関する一般化：定数記号 $c$ が $\Gamma$ にも $\varphi$ にも現れないとする。$\Gamma \vdash \varphi[c/x]$ ならば、次が成り立つ。 $\Gamma \vdash \forall x\, \varphi$)
  - Proof ($\varphi[c/x]$ の証明で使う仮定の有限集合を $\Gamma_0$ とする。この証明にも $\varphi$ にも現れない変数 $y$ をとり、証明の全体で $c$ を $y$ に置き換える。論理公理は同じ型の論理公理に移り、$\Gamma_0$ の式は変化せず、MP の形も保たれる)

- **3. 自然演繹との同値性**
  - Lemma 4.2-1 (等しい項の置き換え：$t_1, t_2$ が $\varphi$ の $x$ に代入可能ならば、次が成り立つ。 $t_1 = t_2 \vdash \varphi[t_1/x] \to \varphi[t_2/x]$)
  - Proof (まず、(E1) と (E2) の全称閉包を (Q1) で項に当てはめると、$t_1 = t_2 \vdash t_2 = t_1$ が得られる。 $\varphi$ に関する帰納法で、$t_1, t_2$ の役割を入れ替えた主張も同時に示す。原子論理式の場合は、(E2) の全称閉包を (Q1) で項に当てはめればよい)
  - Theorem 4.2-4 (2つの体系の同値性：有限集合 $\Gamma$ と論理式 $\varphi$ について、次の2条件は同値である。 $\Gamma \vdash \varphi, \qquad \Gamma \vdash_{\mathrm{N}} \varphi$)
  - Proof (左から右：自然演繹で論理公理がすべて導ければよい（MP は $\to$ 除去である）。(H1) と (H2) は $\to$ 導入と除去で導ける。(H3) は、$\neg\varphi \to \neg\psi$ と $\psi$ を仮定し、$\neg\varphi$ を仮定して矛盾を導き、二重否定除去で $\varphi$ を得る)
  - Example 4.2-2 (体系の使い分け：$\vdash \forall x\, (P(x) \to P(x))$ は、ヒルベルト流ではトートロジー $P(x) \to P(x)$ に一般化定理を使えば得られる。自然演繹では、$P(x)$ を仮定して解消し、$\forall$ 導入を使う。どちらで考えてもよいことを Theorem 4.2-4 が保証する)
  - Remark (公理系の選び方は一つではない：述語論理のヒルベルト流の体系には、いくつもの流儀があります)

### §4.3 $\vdash$と$\vDash$の区別
**内容:** 構文論的証明と意味論的真偽の差異

- **1. 構文論と意味論**
  - Theorem 4.3-1 (健全性定理：論理式の集合 $\Gamma$ と論理式 $\varphi$ について、$\Gamma \vdash \varphi$ ならば次が成り立つ。 $\Gamma \models \varphi$)
  - Proof (まず論理公理がすべて妥当であることを示す。(H1)〜(H3) はトートロジーの代入例なので妥当である。(Q1) は Proposition 3.3-2 (1) による)
  - Example 4.3-1 (証明できないことの証明：$\vdash \forall x\, \exists y\, R(x, y) \to \exists y\, \forall x\, R(x, y)$ は成り立たない。Example 3.3-3 の構造でこの文は偽になるので、健全性定理の対偶により証明は存在しない)

- **2. 無矛盾性**
  - Definition 4.3-1 (無矛盾な理論：$\Gamma$ から証明できない論理式があるとき、$\Gamma$ は無矛盾（consistent）であるという。そうでないとき矛盾する（inconsistent）という)
  - Example 4.3-2 (群の理論の無矛盾性：$T_{\mathrm{grp}}$ は、1元からなる群というモデルをもつ。もし $T_{\mathrm{grp}}$ がすべての式を証明するなら、特に $e \neq e$ を証明し、健全性定理により、この式がモデルで真になって矛盾する。よって $T_{\mathrm{grp}}$ は無矛盾である)
  - Proposition 4.3-1 (モデルをもてば無矛盾：理論 $T$ がモデルをもつならば、$T$ は無矛盾である)
  - Proof ($\mathcal{M} \models T$ とする。$\sigma$ を任意の文とすると、$\sigma$ と $\neg\sigma$ の一方は $\mathcal{M}$ で偽である。健全性定理により、$\mathcal{M}$ で偽の文は $T$ から証明できない。よって $T$ は無矛盾である)
  - Proposition 4.3-2 (矛盾と有限性：次が成り立つ。 (1) $\Gamma$ が矛盾するための必要十分条件は、ある $\varphi$ について $\Gamma \vdash \varphi$ かつ $\Gamma \vdash \neg\varphi$ となることである。 (2) $\Gamma$ の任意の有限部分集合が無矛盾ならば、$\Gamma$ は無矛盾である)
  - Proof ((1) 矛盾すればすべての式が証明できる。逆に $\varphi$ と $\neg\varphi$ が証明できれば、トートロジー $\neg\varphi \to (\varphi \to \psi)$ により、任意の $\psi$ が証明できる。 (2) 対偶を示す)
  - Example 4.3-3 (無矛盾な理論の増加列：文 $\lambda_n$（異なる元が少なくとも $n$ 個ある）について、$T = \{\lambda_n \mid n \geq 2\}$ の有限部分集合は、十分大きな有限集合をモデルにもつので無矛盾である。(2) により $T$ は無矛盾である)
  - Remark (2つの異なる「完全」：「完全」という言葉は、2つの異なる意味で使われます。完全性定理の完全は、論理の証明体系が妥当な帰結をすべて証明できることです)

---

## Chapter 5: 完全性定理
**テーマ:** 構文と意味論の一致、導出原理

### §5.1 完全性定理の主張
**内容:** 証明可能性と論理的帰結が一致するというゲーデルの定理

- **1. 定理の主張**
  - Theorem 5.1-1 (ゲーデルの完全性定理：任意の言語の論理式の集合 $\Gamma$ と論理式 $\varphi$ について、$\Gamma \models \varphi$ ならば次が成り立つ。 $\Gamma \vdash \varphi$)
  - Proof (次節の Theorem 5.2-2 により、無矛盾な理論はモデルをもつ。この事実から結論を導くことを、以下の Proposition 5.1-1 と Proposition 5.1-2 で示す)
  - Proposition 5.1-1 (モデル存在との関係：すべての無矛盾な理論がモデルをもつならば、理論 $T$ と文 $\sigma$ について、$T \models \sigma$ ならば $T \vdash \sigma$ である)
  - Proof (対偶を示す。$T \vdash \sigma$ でないとする。Theorem 4.2-1 (3) により、$T \cup \{\neg\sigma\}$ は無矛盾である。仮定により、そのモデル $\mathcal{M}$ がある)
  - Example 5.1-1 (群論の定理は証明できる：「すべての元が $x \cdot x = e$ を満たす群は可換である」という文は、すべての群で真なので $T_{\mathrm{grp}}$ の論理的帰結である。完全性定理により、群の公理からの形式的証明が必ず存在する)
  - Proposition 5.1-2 (自由変数がある場合への拡張：すべての言語の理論と文について $T \models \sigma$ から $T \vdash \sigma$ が従うならば、論理式の集合と論理式についても同じことが成り立つ)
  - Proof ($\Gamma \models \varphi$ とする。各変数 $x$ に新しい定数記号 $c_x$ を用意し、$\Gamma$ と $\varphi$ の自由出現を $c_x$ に置き換えたものを $\Gamma'$、$\varphi'$ とする)

- **2. 定理の意味**
  - Corollary 5.1-1 (証明可能性と帰結の一致：論理式の集合 $\Gamma$ と論理式 $\varphi$ について、次の2条件は同値である。 $\Gamma \vdash \varphi, \qquad \Gamma \models \varphi$ 特に、論理式が妥当であることと、論理公理だけから証明できることは同値である)
  - Proof (左から右は健全性定理（Theorem 4.3-1）、右から左は完全性定理（Theorem 5.1-1）である。後半は $\Gamma$ を空集合とした場合である)
  - Corollary 5.1-2 (妥当式の列挙可能性：可算で記号が機械的に列挙できる言語では、妥当な論理式の全体を、アルゴリズムで順に列挙できる)
  - Proof (記号の有限列は順に列挙できる。各列について、それが形式的証明であるかどうかは、公理の形と MP の適用を確かめることで有限の手順で判定できる。証明であれば最後の行を出力する。Corollary 5.1-1 により、出力される式の全体は妥当式の全体と一致する)
  - Example 5.1-2 (半分だけの判定：$\varphi$ が妥当ならば、この列挙はいつか $\varphi$ を出力する。しかし $\varphi$ が妥当でない場合、いくら待っても出力されないだけで、「妥当でない」と判定することはできない。実際、§3.3 の備考で述べたように、妥当性を判定するアルゴリズムは存在しない)
  - Remark (ヒルベルトの問いへの答え：1928年、ヒルベルトとアッケルマンは、述語論理の公理系が妥当式をすべて証明できるかを未解決問題として挙げました。ゲーデルは翌年の学位論文でこれを肯定的に解決しました)

### §5.2 証明の概略（ヘンキン構成）
**内容:** 定数追加と極大無矛盾理論を用いたモデル構成法

- **1. 証人と極大性**
  - Definition 5.2-1 (ヘンキン理論：言語 $\mathcal{L}$ の理論 $\Delta$ について、次のように定める。 すべての文 $\sigma$ で $\sigma \in \Delta$ または $\neg\sigma \in \Delta$ となり、かつ無矛盾なとき、$\Delta$ は極大無矛盾（maximal consistent）であるという。； 自由変数が高々 $x$ だけの任意の論理式 $\varphi$ に対し、ある定数記号 $c$ があって、$\exists x\, \varphi \to \varphi[c/x]$ が $\Delta$ に属するとき、$\Delta$ は証人をもつ（Henkin 性をもつ）という。このときの $c$ を証人（witness）という)
  - Example 5.2-1 (証人がない理論：言語 $\{0, S, P\}$（$P$ は1項述語記号）の理論 $T = \{P(\overline{n}) \mid n \in \mathbb{N}\} \cup \{\exists x\, \neg P(x)\}$ は無矛盾である。自然数に1点を付け加え、その点だけで $P$ が偽になる構造がモデルになるからである。しかし $\neg P$ を満たすと $T$ が指定する閉項はない。閉項からモデルを作るには、そのような元の名前を言語に追加する必要がある)
  - Lemma 5.2-1 (証人の追加：$T$ が無矛盾な $\mathcal{L}$-理論ならば、定数記号を追加した言語 $\mathcal{L}^*$ と、$T$ を含み証人をもつ無矛盾な $\mathcal{L}^*$-理論 $T^*$ が存在する。さらに $\mathcal{L}^*$ の記号の個数は $|\mathcal{L}| + \aleph_0$ 以下にできる)
  - Proof ($\mathcal{L}_0 = \mathcal{L}$ とする。$\mathcal{L}_n$ の自由変数が高々1個の論理式 $\varphi$（その変数を $x$ とする）ごとに、新しい定数 $c_\varphi$ を加えた言語を $\mathcal{L}_{n+1}$ とする)
  - Lemma 5.2-2 (極大無矛盾理論への拡大：無矛盾な理論 $S$ は、同じ言語の極大無矛盾な理論 $\Delta$ に拡大できる)
  - Proof ($S$ を含む無矛盾な理論の全体を、包含関係で順序づける。空でない鎖の合併は、$S$ を含み、Proposition 4.3-2 (2) により無矛盾である。実際、有限部分集合は鎖のある一つの要素に含まれる。ツォルンの補題により、極大な要素 $\Delta$ がある)

- **2. 項モデル**
  - Theorem 5.2-1 (項モデルと真理補題：$\Delta$ の言語の閉項の全体を、関係「$(s = t) \in \Delta$」で割った集合を対象領域とする構造 $\mathcal{M}_\Delta$ が定まり、すべての文 $\sigma$ について次の2条件は同値である。 $\mathcal{M}_\Delta \models \sigma, \qquad \sigma \in \Delta$)
  - Proof ($s \sim t$ を $(s = t) \in \Delta$ と定める。(E1)、(E2) と $\Delta$ が証明について閉じていることから、$\sim$ は同値関係である。$t$ の同値類を $[t]$ と書き、次のように解釈を定める)
  - Theorem 5.2-2 (モデル存在定理：無矛盾な $\mathcal{L}$-理論 $T$ は、濃度が $|\mathcal{L}| + \aleph_0$ 以下のモデルをもつ)
  - Proof (Lemma 5.2-1 で $T^*$ を作り、Lemma 5.2-2 で極大無矛盾な $\Delta$ に拡大する。$\Delta$ は $T$ を含むので、Theorem 5.2-1 により $\mathcal{M}_\Delta$ は $T$ のすべての文を真にする)
  - Example 5.2-2 (項モデルの様子：言語 $\{c, d\}$（定数2個）の理論 $T = \{c = d\}$ では、$\Delta$ の中で $[c] = [d]$ となる。一方、証人の定数がどの類に入るかは、$\Delta$ の選び方による。項モデルは一通りには定まらないが、どの選び方でも $T$ のモデルが得られる)
  - Remark (どこに選択公理を使ったか：極大無矛盾理論への拡大で、ツォルンの補題を使いました。言語が可算なら、文を順に並べて決めていくことができ（Lemma 1.4-1 と同じ方法）、選択公理は不要です)

### §5.3 コンパクト性定理
**内容:** 有限部分の充足可能性から全体の充足可能性を導く定理

- **1. コンパクト性定理**
  - Theorem 5.3-1 (コンパクト性定理：理論 $T$ の任意の有限部分集合がモデルをもつならば、$T$ はモデルをもつ)
  - Proof ($T$ の有限部分集合はモデルをもつので、無矛盾である（Proposition 4.3-1）。Proposition 4.3-2 (2) により $T$ は無矛盾である。モデル存在定理（Theorem 5.2-2）により、$T$ はモデルをもつ)
  - Example 5.3-1 (無限個の元をもつ群：$T = T_{\mathrm{grp}} \cup \{\lambda_n \mid n \geq 2\}$ を考える。有限部分集合は有限個の $\lambda_n$ しか含まないので、位数の大きい巡回群がモデルになる。コンパクト性定理により $T$ はモデル、すなわち無限群をもつ。この例では $\mathbb{Z}$ が直接の例だが、同じ論法は例を思いつけない場合にも使える)
  - Corollary 5.3-1 (帰結の有限性：$T \models \sigma$ ならば、ある有限部分集合 $T_0 \subseteq T$ について $T_0 \models \sigma$ である)
  - Proof ($T \models \sigma$ ならば、$T \cup \{\neg\sigma\}$ はモデルをもたない（Proposition 3.3-1）。コンパクト性定理の対偶により、ある有限部分集合がモデルをもたない)

- **2. 表現力の限界**
  - Theorem 5.3-2 (任意に大きい有限モデル：理論 $T$ に、いくらでも大きい有限モデルがあるならば、$T$ は無限モデルをもつ)
  - Proof ($T' = T \cup \{\lambda_n \mid n \geq 2\}$ とする。$T'$ の有限部分集合は、ある $N$ について $T \cup \{\lambda_2, \dots, \lambda_N\}$ に含まれる。元が $N$ 個以上ある $T$ の有限モデルがこれを満たす)
  - Example 5.3-2 (「有限群」は公理化できない：有限群の全体を、モデルの全体とする理論は存在しない。そのような理論には、いくらでも大きい有限モデルがあるので、Theorem 5.3-2 により無限モデル、すなわち無限群もモデルになってしまう)
  - Theorem 5.3-3 (算術の超準モデル：$\mathrm{Th}(\mathbb{N})$ を、構造 $(\mathbb{N}, 0, S, +, \cdot)$ で真になる文の全体とする。$\mathrm{Th}(\mathbb{N})$ には、$(\mathbb{N}, 0, S, +, \cdot)$ と同型でない可算モデルがある)
  - Proof (新しい定数 $c$ を加え、$T = \mathrm{Th}(\mathbb{N}) \cup \{c \neq \overline{n} \mid n \in \mathbb{N}\}$ とする)
  - Theorem 5.3-4 (グラフの彩色：グラフ $G$（頂点は任意個）のすべての有限部分グラフが $k$ 色で彩色できるならば、$G$ も $k$ 色で彩色できる)
  - Proof (各頂点 $v$ に定数 $c_v$、各色に1項述語 $P_1, \dots, P_k$、辺の関係に2項述語 $E$ を用意する。理論 $T$ を次の文の全体とする。 どの元も、$P_1, \dots, P_k$ のちょうど一つを満たす)
  - Example 5.3-3 (平面グラフ：四色定理は有限の平面グラフについて証明された。すべての有限部分グラフが平面的な無限グラフは、Theorem 5.3-4 により4色で彩色できる)
  - Remark (名前の由来は位相空間のコンパクト性：「有限部分がすべて条件を満たせば全体も満たせる」という形は、位相空間の有限交叉性による特徴づけと同じです)

### §5.4 レーベンハイム＝スコーレムの定理
**内容:** 下方・上方定理の主張、可算モデルの存在とスコーレムのパラドックス

- **1. 下方定理と上方定理**
  - Theorem 5.4-1 (下方レーベンハイム＝スコーレムの定理：可算な言語の理論 $T$ がモデルをもつならば、$T$ は高々可算なモデルをもつ)
  - Proof (モデルをもつ理論は無矛盾である（Proposition 4.3-1）。モデル存在定理（Theorem 5.2-2）により、濃度が $|\mathcal{L}| + \aleph_0 = \aleph_0$ 以下のモデルがある)
  - Example 5.4-1 (実数の理論の可算モデル：$(\mathbb{R}, 0, 1, +, \cdot, <)$ で真な文の全体は、可算な言語の理論でモデルをもつ。よって可算なモデルがある。実は、実代数的数の全体がそのようなモデルになる（実閉体の理論）)
  - Theorem 5.4-2 (上方レーベンハイム＝スコーレムの定理：$\mathcal{L}$-理論 $T$ が無限モデルをもつならば、$\kappa \geq |\mathcal{L}| + \aleph_0$ を満たす任意の基数 $\kappa$ に対し、$T$ は濃度ちょうど $\kappa$ のモデルをもつ)
  - Proof (新しい定数 $c_i$（$i \in I$、$|I| = \kappa$）を加え、$T' = T \cup \{c_i \neq c_j \mid i \neq j\}$ とする。有限部分集合に現れる定数は有限個なので、$T$ の無限モデルでそれらを相異なる元と解釈できる)
  - Example 5.4-2 (非可算な「算術」：$\mathrm{Th}(\mathbb{N})$ は無限モデル $\mathbb{N}$ をもつので、実数の濃度のモデルももつ。一階の文だけでは、自然数の全体を同型を除いて特定することはできない)

- **2. 範疇性と完全性**
  - Definition 5.4-1 (範疇性と完全な理論：無矛盾な理論 $T$ が、任意の文 $\sigma$ について $T \vdash \sigma$ または $T \vdash \neg\sigma$ を満たすとき、$T$ は完全（complete）であるという。濃度 $\kappa$ の $T$ のモデルがすべて同型であるとき（かつそのようなモデルがあるとき）、$T$ は $\kappa$-範疇的（categorical）であるという)
  - Example 5.4-3 (集合の理論：記号のない言語で、$T_\infty = \{\lambda_n \mid n \geq 2\}$ は「無限集合の理論」である。濃度が等しい集合の間には全単射があるので、$T_\infty$ はすべての無限基数 $\kappa$ で $\kappa$-範疇的である)
  - Theorem 5.4-3 (ウォシュ＝ヴォートの判定法：可算な言語の無矛盾な理論 $T$ が有限モデルをもたず、ある無限基数 $\kappa$ で $\kappa$-範疇的ならば、$T$ は完全である)
  - Proof ($T$ が完全でないとすると、ある文 $\sigma$ について $T \cup \{\sigma\}$ と $T \cup \{\neg\sigma\}$ はともに無矛盾である。それぞれのモデルがあり、仮定により無限モデルである)
  - Theorem 5.4-4 (カントールの定理：端点のない稠密な全順序の理論 $\mathrm{DLO}$ は $\aleph_0$-範疇的であり、したがって完全である)
  - Proof (可算なモデル $A = \{a_0, a_1, \dots\}$、$B = \{b_0, b_1, \dots\}$ をとる。順序を保つ有限の対応を、交互に拡張していく（往復論法、back-and-forth）。偶数段階では、まだ対応のない $a_i$ で番号最小のものをとる)
  - Example 5.4-4 (有理数と実数：$(\mathbb{Q}, <)$ と $(\mathbb{R}, <)$ はともに $\mathrm{DLO}$ のモデルである。完全性により、両者は同じ文を真にする。上限の存在のような、両者を区別する性質は、部分集合への量化を必要とし、一階の文では書けない)
  - Example 5.4-5 (スコーレムのパラドックス：集合論の公理系 ZFC が無矛盾ならば、下方定理により可算なモデル $\mathcal{M}$ がある。ところが ZFC は「非可算集合が存在する」ことを証明するので、$\mathcal{M}$ の中にも「非可算」な元がある。これは矛盾ではない。$\mathcal{M}$ での非可算性とは、「自然数からの全射が $\mathcal{M}$ の中に存在しない」ことである。外から見れば全射があっても、それが $\mathcal{M}$ の元でなければよい)
  - Remark (一階述語論理の特徴づけ：コンパクト性と下方レーベンハイム＝スコーレムの性質は、一階述語論理の弱点に見えます。しかしリンドストレームは1969年、この2つの性質をともにもつ論理のうちで、一階述語論理が最も表現力の強いものであることを示しました)

### §5.5 エルブランの定理と導出原理
**内容:** エルブラン領域、エルブランの定理、単一化と導出原理の健全性・完全性

- **1. エルブランの定理**
  - Definition 5.5-1 (エルブラン領域と基礎例：変数を含まない項（基礎項、閉項）の全体をエルブラン領域（Herbrand universe） $H$ という。対象領域が $H$ で、関数記号を $f(t_1, \dots, t_n)$ という項そのものを作る操作と解釈する構造をエルブラン構造（Herbrand structure）という。量化子を含まない $\psi$ の変数に $H$ の元を代入した文を、基礎例（ground instance）という)
  - Example 5.5-1 (エルブラン領域：定数 $a$ と1変数関数記号 $f$ があれば、$H = \{ a, f(a), f(f(a)), \dots \}$ である。$\forall x\, (P(x) \to P(f(x)))$ の基礎例は、$P(a) \to P(f(a))$、$P(f(a)) \to P(f(f(a)))$ などである)
  - Theorem 5.5-1 (エルブランの定理：$\Gamma$ を $\forall \bar{x}\, \psi$（$\psi$ は量化子を含まない）の形の文の集合とする。$\Gamma$ が充足不可能であることと、$\Gamma$ の基礎例の有限集合で充足不可能なものがあることは同値である)
  - Proof ($\Gamma$ の基礎例の全体を $\Gamma_g$ とする。$\Gamma$ が充足可能なことと $\Gamma_g$ が充足可能なことが同値であることを示す。 $\mathcal{M} \models \Gamma$ ならば、全称の文からその基礎例が従うので $\mathcal{M} \models \Gamma_g$ である)

- **2. 単一化と導出**
  - Definition 5.5-2 (単一化：変数に項を代入する操作 $\theta$ が、式の有限集合 $E$ に対して $E\theta$ を1つの式にするとき、$\theta$ を $E$ の単一化子（unifier）という。単一化子 $\theta$ で、どの単一化子 $\tau$ も $\tau = \theta\lambda$ と表せるものを最汎単一化子（mgu、most general unifier）という)
  - Example 5.5-2 (単一化の計算：$P(x, f(y))$ と $P(a, z)$ は、$x \mapsto a$、$z \mapsto f(y)$ で単一化でき、これが mgu である。$x$ と $f(x)$ は、どんな代入でも長さが異なるので単一化できない)
  - Theorem 5.5-2 (単一化定理：原子論理式の有限集合が単一化子をもてば、最汎単一化子をもつ。それは有限回の手順で求められる)
  - Proof (恒等代入 $\theta_0$ から始める。$E\theta_k$ が1つの式でなければ、2つの式が最初に異なる位置を見る。単一化子 $\tau$ があるので、そこに異なる関数記号や述語記号が並ぶことはない。よって一方は変数 $v$ で、他方の部分項を $t$ とすると $v\tau = t\tau$ である)
  - Definition 5.5-3 (導出：節 $C_1, C_2$ の変数を重ならないように付け替える。空でない $L \subseteq C_1$、$K \subseteq C_2$ をとり、$L$ の原子論理式と $K$ の否定を外した原子論理式の全体が mgu $\theta$ をもち、$L$ は肯定、$K$ は否定のリテラルだけからなる（または逆）とする。次の節を導出節（resolvent）といい、これを作る推論を導出（resolution、融合）という。 $(C_1 \setminus L)\theta \cup (C_2 \setminus K)\theta$)
  - Example 5.5-3 (三段論法の反駁：「人はみな死ぬ」「ソクラテスは人である」から「ソクラテスは死ぬ」を導く。結論の否定を加えた節は $\{\neg H(x), M(x)\}$、$\{H(s)\}$、$\{\neg M(s)\}$ である。最初の2つから $x \mapsto s$ で $\{M(s)\}$ を得る。これと $\{\neg M(s)\}$ から空節を得る)
  - Theorem 5.5-3 (導出原理の健全性と完全性：節の集合 $S$ が充足不可能であることと、$S$ から導出を有限回行って空節が得られることは同値である)
  - Proof (健全性を示す。$C_1, C_2$ を満たす構造では $C_1\theta, C_2\theta$ も満たされる。$L\theta$ と $K\theta$ は互いに否定である1つずつのリテラルなので、一方は偽である。偽である側の節は、残りのリテラルのどれかが真になる。よって導出節も満たされる)
  - Remark (論理プログラミング：妥当でない式に対しては手順が止まらないことがあり、これは一階述語論理の決定不可能性（チャーチの定理）と合っています。節を「肯定のリテラルが高々1つ」のホーン節に制限すると、導出は効率のよい計算になります)

---

## Chapter 6: 不完全性定理
**テーマ:** 形式的算術における証明不可能性

### §6.1 形式的算術PA
**内容:** ペアノ算術の形式体系と表現力の概観

- **1. ペアノ算術の公理**
  - Definition 6.1-1 (ペアノ算術：ペアノ算術（Peano arithmetic、PA、一階ペアノ算術）は、次の公理からなる $\mathcal{L}_{\mathrm{A}}$-理論である（自由変数は全称閉包をとる）。 (A1) $S(x) \neq 0$； (A2) $S(x) = S(y) \to x = y$； (A3) $x + 0 = x$； (A4) $x + S(y) = S(x + y)$； (A5) $x \cdot 0 = 0$； (A6) $x \cdot S(y) = x \cdot y + x$； (帰納法の公理図式) すべての論理式 $\varphi(x, \vec{y})$ について； $\varphi(0, \vec{y}) \quad \land \forall x\, (\varphi(x, \vec{y}) \to \varphi(S(x), \vec{y})) \quad \to \forall x\, \varphi(x, \vec{y})$)
  - Example 6.1-1 (標準モデルと帰納法：通常の自然数 $\mathbb{N}$ は PA のモデルであり、標準モデルと呼ばれる。帰納法の公理は、論理式で表せる性質についてだけ帰納法を許す。「すべての部分集合」についての帰納法は一階では書けないため、PA には超準モデルも存在する（Theorem 5.3-3）)
  - Proposition 6.1-1 (加法の基本法則：PA は次の文を証明する。 (1) $\forall x\, (0 + x = x)$ (2) $\forall x\, \forall y\, (S(y) + x = S(y + x))$ (3) $\forall x\, (x = 0 \lor \exists u\, (x = S(u)))$)
  - Proof ((1) $x$ に関する帰納法の公理を使う。$0 + 0 = 0$ は (A3) である。$0 + x = x$ ならば、(A4) により $0 + S(x) = S(0 + x) = S(x)$ である。 (2) $x$ に関する帰納法による。$x = 0$ では両辺とも (A3) により $S(y)$ である)

- **2. 数項と順序**
  - Proposition 6.1-2 (数項の計算：任意の自然数 $m, n$ に対して、PA は次を証明する。 (1) $\overline{m} + \overline{n} = \overline{m + n}$ (2) $\overline{m} \cdot \overline{n} = \overline{m n}$ (3) $m \neq n$ ならば $\overline{m} \neq \overline{n}$)
  - Proof ((1)(2) は、PA の外で $n$ に関する帰納法を行う。$n = 0$ は (A3)、(A5) による)
  - Proposition 6.1-3 (有界な範囲の性質：任意の自然数 $n$ に対して、PA は次を証明する。 (1) $\forall x\, \bigl( x \leq \overline{n} \leftrightarrow x = \overline{0} \lor \dots \lor x = \overline{n}\bigr)$ (2) $\forall x\, (x \leq \overline{n} \lor \overline{n} \leq x)$)
  - Proof ((1) 右から左は、$x = \overline{i}$ のとき $\overline{n - i} + \overline{i} = \overline{n}$（Proposition 6.1-2）による。左から右は、$n$ に関する（PA の外の）帰納法で示す。$z + x = \overline{n}$ とする)
  - Example 6.1-2 (有界量化の扱い：(1) により、PA では $\forall x \leq \overline{2}\, \varphi(x)$ は $\varphi(\overline{0}) \land \varphi(\overline{1}) \land \varphi(\overline{2})$ と同値になる。有界な量化は、有限個の場合の確認に帰着する)
  - Remark (ペアノの公理と一階の公理系：デデキントとペアノが1880年代に与えた自然数の公理は、すべての部分集合についての帰納法を含み、モデルは同型を除いて $\mathbb{N}$ だけでした。これは二階の公理系です)

### §6.2 ゲーデル数化
**内容:** 論理式や証明の自然数への符号化

- **1. 記号列の符号化**
  - Definition 6.2-1 (ゲーデル数：$\mathcal{L}_{\mathrm{A}}$ と論理の各記号に、相異なる正の整数を割り当てる。記号列 $s_1 s_2 \cdots s_k$ の記号の番号を $a_1, \dots, a_k$ とするとき、$p_i$ を $i$ 番目の素数として、次の数をこの列のゲーデル数（Gödel number）という。 $p_1^{a_1}\, p_2^{a_2} \cdots p_k^{a_k}$ 論理式 $\varphi$ のゲーデル数を $\#\varphi$ と書き、その数項 $\overline{\#\varphi}$ を $\ulcorner \varphi \urcorner$ と書く。形式的証明（論理式の列）は、各行のゲーデル数を指数とする同様の積で符号化する)
  - Example 6.2-1 (小さな符号化：記号に $0 \mapsto 1$、$S \mapsto 2$、$= \mapsto 3$ と割り当てると、記号列 $0 = 0$ のゲーデル数は $2^1 \cdot 3^3 \cdot 5^1 = 270$ である。素因数分解の一意性により、$270$ から元の記号列が復元できる)
  - Proposition 6.2-1 (構文の決定可能性：次の関係は決定可能であり、関数は計算可能である。 (1) 「$n$ は論理式のゲーデル数である」 (2) 論理式 $\theta$ の番号と数 $m$ から、$\theta[\overline{m}/x]$ の番号を求める関数 (3) 公理の番号の集合が決定可能な理論 $T$ について、「$p$ は番号 $n$ の論理式の $T$ における証明の番号である」)
  - Proof ((1) $n$ を素因数分解して記号列を復元し、Definition 2.2-2 の規則で分解できるかを調べる。分解のたびに列は短くなるので、手順は必ず終了する。 (2) 記号列を復元し、$x$ の自由出現を $\overline{m}$ の記号列に置き換えて、番号を計算する。 (3) $p$ を復元して論理式の列を得る)

- **2. 表現可能性**
  - Definition 6.2-2 (表現可能性：理論 $T$ が $\mathrm{PA}$ を含むとする。関係 $R \subseteq \mathbb{N}^k$ が論理式 $\varphi$ により $T$ で表現される（represented）とは、$R(\vec{n})$ が成り立てば $T \vdash \varphi(\overline{\vec{n}})$、成り立たなければ $T \vdash \neg\varphi(\overline{\vec{n}})$ となることである。関数 $f$ が $\delta(x, y)$ により表現されるとは、各 $n$ について次が成り立つことである。 $T \vdash \forall y\, \bigl( \delta(\overline{n}, y) \leftrightarrow y = \overline{f(n)}\bigr)$)
  - Example 6.2-2 (偶数の表現：関係「$n$ は偶数」は、$\varphi(x) = \exists y \leq x\, (y + y = x)$ で PA に表現される。$n = 2m$ なら $y = \overline{m}$ が証人になる。$n$ が奇数なら、Proposition 6.1-3 (1) で有限個の場合に分け、Proposition 6.1-2 で各場合が否定できる)
  - Theorem 6.2-1 (表現定理：すべての計算可能関数と決定可能な関係は、PA で表現される)
  - Proof (概略を述べる。完全な証明は計算理論の準備を要するので、ここでは省略する。計算可能関数は、定数・後者・射影から、合成・原始再帰・最小化を繰り返して得られる。基本の関数、合成、最小化は論理式の組み合わせで直接表現できる)
  - Lemma 6.2-1 (対角化補題：自由変数が $y$ だけの任意の論理式 $\varphi(y)$ に対し、次を満たす文 $\psi$ が存在する。 $\mathrm{PA} \vdash \psi \leftrightarrow \varphi(\ulcorner \psi \urcorner)$)
  - Proof (関数 $d$ を、$m$ が自由変数 $x$ の論理式 $\theta$ の番号ならば $d(m) = \#\theta[\overline{m}/x]$、そうでなければ $d(m) = 0$ と定める。Proposition 6.2-1 により $d$ は計算可能なので、表現定理により論理式 $\delta(x, y)$ で表現される)
  - Example 6.2-3 (自己言及の文：$\varphi(y)$ を「$y$ は偶数」を表す論理式とすると、$\psi$ は「私のゲーデル数は偶数である」と述べる文になる。$\#\psi$ が実際に偶数か奇数かで、$\psi$ は PA で証明されるか反証されるかが決まる)
  - Remark (対角線論法の系譜：対角化補題の構成は、カントールの対角線論法と同じ形をしています。表の行を論理式、列を入力とし、対角線上の「$\theta$ に $\theta$ の番号を代入する」操作を利用します)

### §6.3 第一不完全性定理
**内容:** 再帰的に公理化された十分強い無矛盾な体系における決定不能命題の存在

- **1. ゲーデルの第一不完全性定理**
  - Definition 6.3-1 (再帰的公理化と無矛盾性の条件：理論 $T$ の公理のゲーデル数の集合が決定可能であるとき、$T$ は再帰的に公理化されている（recursively axiomatized、計算可能に公理化されている）という。また、どの論理式 $\varphi(x)$ についても、「すべての $n$ で $T \vdash \neg\varphi(\overline{n})$」かつ「$T \vdash \exists x\, \varphi(x)$」となることがないとき、$T$ は $\omega$-無矛盾（$\omega$-consistent）であるという)
  - Example 6.3-1 (PA の場合：PA の公理は、有限個の公理と帰納法の公理図式なので、与えられた文が公理かどうかは形を見て判定できる。また PA は標準モデル $\mathbb{N}$ をもつので、無矛盾かつ $\omega$-無矛盾である（この議論は $\mathbb{N}$ の存在を前提とするメタ理論で行う）)
  - Theorem 6.3-1 (第一不完全性定理：$\mathrm{PA} \vdash G \leftrightarrow \neg\exists p\, \pi(p, \ulcorner G \urcorner)$ を満たす文 $G$ について、次が成り立つ。 (1) $T$ が無矛盾ならば、$T \vdash G$ ではない。 (2) $T$ が $\omega$-無矛盾ならば、$T \vdash \neg G$ ではない)
  - Proof ($G$ は対角化補題（Lemma 6.2-1）により存在する。 (1) $T \vdash G$ とし、その証明の番号を $p_0$ とする)
  - Example 6.3-2 (ゲーデル文は真である：$T = \mathrm{PA}$ とする。(1) により $G$ の証明は存在しない。$G$ は「$G$ の証明は存在しない」と述べる文なので、標準モデル $\mathbb{N}$ で $G$ は真である。PA では証明できない真の算術の文がある)

- **2. ロッサーの改良と真理の定義不可能性**
  - Theorem 6.3-2 (ゲーデル＝ロッサーの定理：$T$ が無矛盾ならば、$T \vdash R$ でも $T \vdash \neg R$ でもない文 $R$ が存在する。したがって $T$ は完全でない)
  - Proof (「$q$ は番号 $n$ の論理式の否定の証明の番号である」を表現する論理式を $\rho(q, n)$ とする。対角化補題により、次の同値を PA で証明できる文 $R$ をとる)
  - Example 6.3-3 (ロッサー文の内容：$R$ は「私の証明があれば、それ以下の番号をもつ私の否定の証明がある」と述べている。証明と反証を番号の順に比べる工夫により、無矛盾性だけで両方向の議論ができる)
  - Theorem 6.3-3 (タルスキの定理：すべての文 $\sigma$ について、次を満たす論理式 $\tau(y)$ は存在しない。 $\mathbb{N} \models \sigma \leftrightarrow \tau(\ulcorner \sigma \urcorner)$)
  - Proof (そのような $\tau$ があるとする。対角化補題を $\neg\tau(y)$ に適用すると、$\mathrm{PA} \vdash \lambda \leftrightarrow \neg\tau(\ulcorner \lambda \urcorner)$ となる文 $\lambda$ がある)
  - Example 6.3-4 (嘘つきのパラドックス：$\lambda$ は「この文は偽である」にあたる。自然言語ではパラドックスになるが、算術では「真」を表す論理式が存在しない、という定理に姿を変える。一方「証明できる」は $\exists p\, \pi(p, y)$ で表せる。真と証明可能が一致しないことは、ここからも従う)
  - Remark (ヒルベルト計画と計算の理論：ヒルベルトは、数学全体を完全で無矛盾な公理系として定式化し、有限的な方法でその無矛盾性を示す計画を立てました。第一不完全性定理は、算術を含む公理系では完全性が望めないことを示します)

### §6.4 第二不完全性定理
**内容:** 体系が自身の無矛盾性を証明できないこととその意義

- **1. 証明可能性述語**
  - Definition 6.4-1 (証明可能性述語と無矛盾性を表す文：$\mathrm{Pr}(y) := \exists p\, \pi(p, y)$ を $T$ の証明可能性述語（provability predicate）という。文 $\sigma$ に対し $\mathrm{Pr}(\ulcorner \sigma \urcorner)$ を $\Box\sigma$ と書く。矛盾した文 $0 = S(0)$ を $\bot$ と書き、次の文を $T$ の無矛盾性を表す文という。 $\mathrm{Con}(T) := \neg\Box\bot$)
  - Example 6.4-1 (Con の内容：$\mathrm{Con}(\mathrm{PA})$ は「どの自然数も、$0 = S(0)$ の PA における証明の番号ではない」と述べる算術の文である。PA は無矛盾なので、この文は標準モデルで真である)
  - Theorem 6.4-1 (ヒルベルト＝ベルナイスの可導性条件：任意の文 $\sigma, \tau$ について、次が成り立つ。 (D1) $T \vdash \sigma$ ならば $T \vdash \Box\sigma$ (D2) $T \vdash \Box(\sigma \to \tau) \to (\Box\sigma \to \Box\tau)$ (D3) $T \vdash \Box\sigma \to \Box\Box\sigma$)
  - Proof ((D1) は、$\sigma$ の証明の番号を $p_0$ とすると、表現の条件から $T \vdash \pi(\overline{p_0}, \ulcorner \sigma \urcorner)$ となることによる。 (D2)、(D3) は概略を述べる。完全な証明は PA 内での構文の形式化を要するので省略する)

- **2. 第二不完全性定理**
  - Theorem 6.4-2 (第二不完全性定理：$T$ が無矛盾ならば、次は成り立たない。 $T \vdash \mathrm{Con}(T)$)
  - Proof ($G$ を $T \vdash G \leftrightarrow \neg\Box G$ を満たすゲーデル文とする。まず $T \vdash \mathrm{Con}(T) \to G$ を示す。 $T \vdash G \to (\Box G \to \bot)$ である)
  - Example 6.4-2 (より強い体系からの証明：ZFC は、自然数の全体を集合として構成し、それが PA のモデルであることを証明できる。したがって $\mathrm{ZFC} \vdash \mathrm{Con}(\mathrm{PA})$ である。しかし同じ定理により、ZFC が無矛盾ならば $\mathrm{Con}(\mathrm{ZFC})$ は ZFC で証明できない)
  - Theorem 6.4-3 (レープの定理：文 $\sigma$ について、$T \vdash \Box\sigma \to \sigma$ ならば次が成り立つ。 $T \vdash \sigma$)
  - Proof (対角化補題により、$T \vdash \psi \leftrightarrow (\Box\psi \to \sigma)$ となる文 $\psi$ をとる)
  - Example 6.4-3 (「私は証明できる」という文：$T \vdash H \leftrightarrow \Box H$ を満たす文 $H$（ヘンキン文）を考える。$T \vdash \Box H \to H$ が成り立つので、レープの定理により $T \vdash H$ である。「私は証明できる」と述べる文は、実際に証明できる)
  - Remark (無矛盾性の証明は無意味なのか：第二不完全性定理は、算術の無矛盾性が示せないと言っているのではありません。ゲンツェンは1936年、順序数 $\varepsilon_0$ までの超限帰納法という、PA を超える一つの原理を使って PA の無矛盾性を証明しました)

---

## Chapter 7: ZFC公理系
**テーマ:** 集合論の公理系の論理的分析

### §7.1 ZF公理系の各公理の役割
**内容:** ZF公理系の論理的動機とパラドックスの回避

- **1. 基本の公理**
  - Axiom 7.1-1 (外延性公理：元がすべて一致する集合は等しい。 $\forall x\, \forall y\, \bigl( \forall z\, (z \in x \leftrightarrow z \in y) \to x = y\bigr)$)
  - Axiom 7.1-2 (空集合・対・和集合・べき集合：次の集合が存在する。 空集合（empty set）：元をもたない集合 $\emptyset$； 対（pairing）：任意の $a, b$ に対し、元が $a, b$ だけの集合 $\{a, b\}$； 和集合（union）：任意の $x$ に対し、$x$ の元の元の全体 $\bigcup x$； べき集合（power set）：任意の $x$ に対し、$x$ の部分集合の全体。$\mathcal{P}(x)$、$2^x$、$\mathfrak{P}(x)$ と書く)
  - Axiom 7.1-3 (分出公理図式：任意の論理式 $\varphi$（パラメータを含んでよい）と集合 $a$ に対し、次の集合が存在する。 $\{ z \in a \mid \varphi(z) \}$)
  - Proposition 7.1-1 (全体集合は存在しない：すべての集合を元とする集合は存在しない)
  - Proof (そのような集合 $V$ があるとする。分出公理により $R = \{ z \in V \mid z \notin z \}$ が存在する。$R$ は集合なので $R \in V$ である。すると $R \in R$ と $R \notin R$ が同値になり、矛盾する)
  - Example 7.1-1 (真のクラス：「すべての集合」「すべての群」のように、集合にならないほど大きな集まりを真のクラス（proper class）という。ZF では、クラスは対象ではなく、論理式 $\varphi(x)$ の言い換えとして扱う)

- **2. 対から関数へ**
  - Definition 7.1-1 (順序対：集合 $a, b$ の順序対（ordered pair）を次で定める（クラトフスキの定義）。 $(a, b) := \{ \{a\}, \{a, b\} \}$)
  - Example 7.1-2 (成分が等しい場合：$a = b$ のとき、$(a, a) = \{\{a\}, \{a, a\}\} = \{\{a\}\}$ である)
  - Proposition 7.1-2 (順序対の特徴的性質：$(a, b) = (c, d)$ ならば $a = c$ かつ $b = d$ である。また、集合 $A, B$ の直積 $A \times B$ は集合である)
  - Proof ($(a, b) = (c, d)$ とする。$a = b$ ならば左辺は $\{\{a\}\}$ なので、$\{c\} = \{c, d\} = \{a\}$ となり、$a = b = c = d$ である。$a \neq b$ ならば、左辺は2元をもち、そのうち1元集合は $\{a\}$ だけである)

- **3. 無限・置換・正則性**
  - Axiom 7.1-4 (無限公理：$\emptyset$ を元にもち、$x$ を元にもてば $S(x) = x \cup \{x\}$ も元にもつ集合（帰納的集合）が存在する)
  - Axiom 7.1-5 (置換公理図式：論理式 $\varphi(x, y)$ が、集合 $a$ の各元 $x$ に対して $y$ をただ一つ定めるならば、それらの $y$ の全体は集合である)
  - Axiom 7.1-6 (正則性公理（基礎の公理）：空でない集合 $x$ は、$x$ と共通の元をもたない元をもつ。 $x \neq \emptyset \to \exists y\, \bigl( y \in x \land y \cap x = \emptyset\bigr)$)
  - Proposition 7.1-3 (所属の循環の排除：どの集合 $a, b$ についても、$a \notin a$ であり、$a \in b$ かつ $b \in a$ となることはない)
  - Proof ($x = \{a\}$ に正則性公理を使うと、$a \cap \{a\} = \emptyset$ なので $a \notin a$ である。次に $a \in b$ かつ $b \in a$ とする)
  - Example 7.1-3 (自然数の構成：$0 = \emptyset$、$1 = \{0\}$、$2 = \{0, 1\}$、$3 = \{0, 1, 2\}$ である。各自然数は、それより小さい自然数の全体であり、$m < n$ は $m \in n$ と同じになる)
  - Remark (公理系の成立：ツェルメロは1908年に集合論の公理系を与え、フレンケルとスコーレムが1920年代に置換公理と「性質」の意味の明確化を加えました。「性質」を一階の論理式と定めることで、ZF は通常の一階の理論になります)

### §7.2 選択公理とその同値命題
**内容:** 選択公理の主張とツォルンの補題や整列定理との同値性

- **1. 選択公理**
  - Axiom 7.2-1 (選択公理：空でない集合の族 $\{A_i\}_{i \in I}$ に対し、すべての $i$ で $f(i) \in A_i$ となる写像 $f$ が存在する。この写像を選択関数（choice function）という。この公理を AC（axiom of choice）と書き、ZF に AC を加えた体系を ZFC という)
  - Example 7.2-1 (靴と靴下：無限組の靴から一足ごとに片方を選ぶには、「左を選ぶ」という規則があるので AC は不要である。無限組の靴下には左右の区別がないので、一般には AC が必要になる（ラッセルのたとえ）)
  - Definition 7.2-1 (鎖と整列順序：半順序集合 $(P, \leq)$ の、どの2元も比較できる部分集合を鎖（chain、全順序部分集合）という。全順序で、空でない部分集合が必ず最小元をもつものを整列順序（well-order）という。$C$ の部分集合 $I$ が「$x \in I$、$y \in C$、$y < x$ ならば $y \in I$」を満たすとき、$I$ を $C$ の始切片（initial segment）という)
  - Example 7.2-2 (整列順序の例：自然数の通常の順序は整列順序である。整数や正の実数の通常の順序は整列順序ではない。最小元のない部分集合があるからである)

- **2. 同値性の証明**
  - Lemma 7.2-1 (比較補題：$P$ を半順序集合とし、$g$ を $P$ の整列な鎖に $P$ の元を対応させる写像とする。整列な鎖 $C$ が、すべての $x \in C$ で $x = g(\{y \in C \mid y < x\})$ を満たすとき $g$-鎖と呼ぶ。2つの $g$-鎖の一方は、他方の始切片である)
  - Proof ($C, D$ を $g$-鎖とし、$C$ と $D$ の両方の始切片であるような集合すべての合併を $I$ とする。$I$ も両方の始切片である。$I \neq C$ かつ $I \neq D$ と仮定し、$c = \min(C \setminus I)$、$d = \min(D \setminus I)$ とする)
  - Theorem 7.2-1 (選択公理からツォルンの補題：AC を仮定すると、ツォルンの補題が成り立つ)
  - Proof ($P$ を空でない半順序集合で、どの鎖も上界をもつとし、極大元がないと仮定する。鎖 $C$ の上界 $u$ に対し、$u < v$ となる $v$ があるので、$C$ のすべての元より真に大きい元がある。AC により、各鎖 $C$ にそのような元 $g(C)$ を対応させる。 すべての $g$-鎖の合併を $U$ とする)
  - Example 7.2-3 (極大イデアルの存在：単位元 $1 \neq 0$ をもつ可換環の真のイデアル全体を、包含で順序づける。鎖の合併は $1$ を含まないイデアルなので上界になる。ツォルンの補題により極大イデアルが存在する（3-9 代数学II）)
  - Theorem 7.2-2 (ツォルンの補題から整列定理：ツォルンの補題を仮定すると、どの集合 $X$ にも整列順序が定義できる)
  - Proof ($X$ の部分集合 $A$ とその上の整列順序の組 $(A, \leq_A)$ 全体を考える。$(A, \leq_A)$ が $(B, \leq_B)$ の始切片（順序も一致）であるとき $(A, \leq_A) \preceq (B, \leq_B)$ と定める。鎖の合併は整列順序になる)
  - Theorem 7.2-3 (整列定理から選択公理：整列定理を仮定すると、AC が成り立つ)
  - Proof ($\{A_i\}_{i \in I}$ を空でない集合の族とする。整列定理により $\bigcup_{i \in I} A_i$ に整列順序を一つ定める。$f(i)$ を $A_i$ の最小元とすれば、$f$ は選択関数である)
  - Example 7.2-4 (実数の整列：整列定理により実数の集合にも整列順序がある。しかしそれは通常の大小関係ではなく、具体的な論理式で定義することは ZFC だけではできないことが知られている)
  - Remark (ZF の上での同値：本節の3つの証明は、いずれも ZF の中で行っています。したがって ZF 上で、AC、ツォルンの補題、整列定理は互いに同値です)

### §7.3 選択公理の応用と独立性
**内容:** バナッハ＝タルスキー等の帰結およびZFからの独立性

- **1. 選択公理の帰結**
  - Theorem 7.3-1 (基底の存在：任意の体上の任意のベクトル空間は、基底をもつ)
  - Proof (一次独立な部分集合の全体を包含で順序づける。鎖の合併は一次独立である。一次関係式は有限個のベクトルしか含まず、それらは鎖の一つの要素に含まれるからである（空の鎖には空集合が上界となる）。ツォルンの補題により、極大な一次独立集合 $B$ がある)
  - Example 7.3-1 (有理数体上の実数：$\mathbb{R}$ を $\mathbb{Q}$ 上のベクトル空間とみると、基底が存在する。基底を使うと、$f(x + y) = f(x) + f(y)$ を満たすのに $f(x) = cx$ の形でない関数が作れる。そのような関数はどの区間でも有界でない)
  - Theorem 7.3-2 (ヴィタリの定理：AC を仮定すると、ルベーグ可測でない $\mathbb{R}$ の部分集合が存在する)
  - Proof ($x, y \in [0, 1]$ に対し、$x - y \in \mathbb{Q}$ を同値関係とする。AC により、各同値類から1点ずつ選んだ集合 $V$ をとる。$[-1, 1]$ の有理数を $q_1, q_2, \dots$ と並べ、$V_n = V + q_n$ とする。$V_n$ は互いに交わらず、次の包含が成り立つ)
  - Example 7.3-2 (測度の理論との関係：3-3 測度論で扱うルベーグ測度は、すべての部分集合には定義できない。可測集合の族（シグマ加法族）を指定する理由の一つがここにある)
  - Theorem 7.3-3 (バナッハ＝タルスキーの定理：AC を仮定すると、3次元の単位球体は有限個の部分に分割でき、それらを回転と平行移動で動かして組み直すと、単位球体2個が得られる)
  - Proof (概略を述べる。完全な証明は群の作用の詳しい議論を要するので省略する。まず、3次元の回転群の中に、2つの回転で生成される自由群が存在する。自由群は、その元を先頭の文字で分類すると、いくつかの部分を取り出して群全体を2回作れるという性質（逆説的分割）をもつ。この分割を、球面への作用の各軌道から AC で代表点を選ぶことで、球面に移す)
  - Example 7.3-3 (体積はどこから来るのか：分割した各部分はルベーグ可測でないので、体積が定義されない。したがって「体積の和が保存される」という議論は適用できず、矛盾は生じない。平面では、同様の分割は不可能であることが知られている)

- **2. 選択公理の独立性**
  - Theorem 7.3-4 (ゲーデルとコーエンの定理：ZF が無矛盾ならば、ZF から AC は証明も反証もできない)
  - Proof (概略を述べる。完全な証明は公理的集合論の準備を要するので省略する。反証できないこと：ゲーデル（1938年）は、ZF のモデルの中で、下の段階から論理式で定義できる集合だけを集めた構成可能宇宙 $L$ を作った。$L$ は ZF を満たし、定義の仕方を並べることで整列順序が与えられるので、AC も満たす)
  - Example 7.3-4 (相対的無矛盾性：定理の前半から、ZF が無矛盾ならば ZFC も無矛盾である。したがって、AC を使ったことで新たに矛盾が生じる心配はない)
  - Remark (選択公理を弱めた原理：解析学の多くの場面で必要なのは、可算個の集合から選ぶ可算選択公理や、順に選んでいく従属選択公理です。たとえば「可算個の可算集合の合併は可算」の証明には、可算選択公理を使います)

---

## Chapter 8: 順序数・基数と連続体仮説
**テーマ:** 無限の大きさと決定不能性

### §8.1 順序数の定義と算術
**内容:** フォン・ノイマン順序数とその超限算術

- **1. フォン・ノイマン順序数**
  - Definition 8.1-1 (順序数：集合 $x$ の元がすべて $x$ の部分集合であるとき、$x$ を推移的集合（transitive set）という。推移的で、$\in$ により整列順序づけられる集合を順序数（ordinal、ordinal number）という。順序数 $\alpha, \beta$ について $\alpha \in \beta$ を $\alpha < \beta$ と書く)
  - Example 8.1-1 (小さい順序数：$0 = \emptyset$、$1 = \{0\}$、$2 = \{0, 1\}$ は順序数である。自然数の全体 $\omega$ も順序数で、最初の無限順序数である。さらに $\omega + 1 = \omega \cup \{\omega\}$ も順序数である。一方、$\{1\}$ は推移的でないので順序数でない)
  - Lemma 8.1-1 (順序数の元と部分集合：$\alpha$ を順序数とする。 (1) $\alpha$ の元は順序数である。 (2) 推移的な集合 $\gamma$ が $\alpha$ の真部分集合ならば、$\gamma \in \alpha$ である)
  - Proof ((1) $\beta \in \alpha$ とする。$\beta \subseteq \alpha$ なので、$\beta$ は $\in$ で整列される。$x \in y \in \beta$ とすると、$y \in \alpha$ より $x \in \alpha$ である)
  - Theorem 8.1-1 (順序数の比較：順序数 $\alpha, \beta$ について、$\alpha < \beta$、$\alpha = \beta$、$\beta < \alpha$ のちょうど一つが成り立つ。また、順序数からなる空でない集合は最小元をもつ)
  - Proof ($\gamma = \alpha \cap \beta$ は推移的で、順序数である)
  - Example 8.1-2 (すべての順序数は集合にならない：順序数全体が集合 $\mathrm{On}$ をなすとすると、Lemma 8.1-1 と Theorem 8.1-1 により $\mathrm{On}$ は順序数となり、$\mathrm{On} \in \mathrm{On}$ となって矛盾する。これをブラリ＝フォルティのパラドックスという)
  - Theorem 8.1-2 (整列集合の順序型：任意の整列集合 $W$ は、ただ一つの順序数と順序同型である。この順序数を $W$ の順序型（order type）という)
  - Proof (一意性：$f \colon \alpha \to \beta$ を順序同型とし、$f(x) \neq x$ となる最小の $x$ があるとする。$f(x)$ の元の全体は、$y \in x$ の像 $f(y) = y$ の全体なので、$f(x) = x$ となり矛盾する)

- **2. 順序数の算術**
  - Definition 8.1-2 (順序数の和と積：$\alpha + \beta$ を、$\alpha$ のコピーの後に $\beta$ のコピーを並べた整列集合の順序型とする。$\alpha \cdot \beta$ を、$\beta \times \alpha$ に辞書式順序（まず第1成分を比較）を入れた整列集合の順序型とする。つまり $\alpha$ のコピーを $\beta$ 個並べたものである)
  - Example 8.1-3 (非可換性：$1 + \omega$ は、1点の後に $\omega$ を並べたもので、全体はやはり $\omega$ と同型である。一方 $\omega + 1$ には最大元があるので $\omega$ と同型でない。 $1 + \omega = \omega < \omega + 1$ 同様に $2 \cdot \omega = \omega$ だが、$\omega \cdot 2 = \omega + \omega > \omega$ である)
  - Proposition 8.1-1 (順序数算術の法則：順序数 $\alpha, \beta, \gamma$ について次が成り立つ。 (1) $(\alpha + \beta) + \gamma = \alpha + (\beta + \gamma)$ (2) $\alpha \cdot (\beta + \gamma) = \alpha \cdot \beta + \alpha \cdot \gamma$)
  - Proof ((1) 両辺は、ともに $\alpha, \beta, \gamma$ のコピーをこの順に並べた整列集合の順序型である。 (2) 左辺は $\alpha$ のコピーを $\beta + \gamma$ 個並べたものである。これは、$\beta$ 個並べた後にさらに $\gamma$ 個並べたものであり、右辺と順序同型である)
  - Example 8.1-4 (右分配法則の失敗：$(1 + 1) \cdot \omega = 2 \cdot \omega = \omega$ であるが、$1 \cdot \omega + 1 \cdot \omega = \omega + \omega$ である。右側の分配法則は一般に成り立たない)
  - Remark (順序数の使いみち：カントールは、フーリエ級数の一意性の問題で、点集合の「極限点をとる」操作を無限回を超えて繰り返す必要に迫られ、順序数を考え出しました。現在では、超限帰納法の添字として、また理論の強さの目盛りとして使われます)

### §8.2 超限帰納法と再帰的定義
**内容:** 整列集合上の帰納法と構成的定義の基本手法

- **1. 超限帰納法**
  - Theorem 8.2-1 (超限帰納法：順序数についての性質 $P$ が、すべての順序数 $\alpha$ について「すべての $\beta < \alpha$ で $P(\beta)$ ならば $P(\alpha)$」を満たすならば、すべての順序数が $P$ をもつ)
  - Proof ($P(\alpha)$ が成り立たない順序数があるとする。$\alpha$ 以下でそのような順序数の全体は空でない集合なので、最小元 $\mu$ をもつ（Theorem 8.1-1）。最小性により、すべての $\beta < \mu$ で $P(\beta)$ が成り立つ。仮定により $P(\mu)$ が成り立ち、矛盾する)
  - Definition 8.2-1 (後続順序数と極限順序数：$\alpha + 1 = \alpha \cup \{\alpha\}$ の形の順序数を後続順序数（successor ordinal）という。$0$ でも後続順序数でもない順序数を極限順序数（limit ordinal）という)
  - Example 8.2-1 (最初の極限順序数：$\omega$ は最小の極限順序数である。$\omega + 1$、$\omega + 2$ は後続順序数で、$\omega + \omega$ は2番目の極限順序数である)

- **2. 超限再帰**
  - Theorem 8.2-2 (超限再帰定理：各集合に集合を対応させる操作 $F$（論理式で定義されるもの）に対し、すべての順序数 $\alpha$ で次を満たす操作 $G$ がただ一つ存在する。 $G(\alpha) = F(G \restriction \alpha)$ ここで $G \restriction \alpha$ は、$G$ を $\alpha$ に制限した写像である)
  - Proof (定義域が順序数 $\delta$ で、すべての $\beta < \delta$ で $g(\beta) = F(g \restriction \beta)$ を満たす写像 $g$ を近似と呼ぶ。2つの近似は、共通の定義域で一致する)
  - Example 8.2-2 (累積階層：超限再帰により、次の集合の列が定義できる。 $V_0 = \emptyset, V_{\alpha + 1} = \mathcal{P}(V_\alpha), V_\lambda = \bigcup_{\alpha < \lambda} V_\alpha \quad (\lambda \text{ は極限})$ 正則性公理のもとで、すべての集合はいずれかの $V_\alpha$ に属する)
  - Proposition 8.2-1 (和の再帰的な性質：順序数 $\alpha, \beta$ と極限順序数 $\lambda$ について次が成り立つ。 (1) $\alpha + 0 = \alpha$ (2) $\alpha + (\beta + 1) = (\alpha + \beta) + 1$ (3) $\alpha + \lambda = \sup_{\beta < \lambda} (\alpha + \beta)$)
  - Proof ((1) は $\alpha$ の後に何も並べないことから、(2) は Proposition 8.1-1 (1) からわかる。(3) の左辺の整列集合は、$\alpha$ の後に $\lambda$ を並べたものである)
  - Example 8.2-3 (上限による計算：(3) により $1 + \omega = \sup_{n < \omega} (1 + n) = \omega$ である。一方、第1引数については連続でなく、$\sup_{n < \omega} (n + 1) = \omega$ は $\omega + 1$ と異なる)
  - Theorem 8.2-3 (ハルトークスの定理：任意の集合 $X$ に対し、$X$ への単射をもたない順序数が存在する。この定理は選択公理を使わない)
  - Proof ($X$ への単射をもつ順序数の全体を考える。そのような順序数 $\alpha$ は、$X$ の部分集合上の整列順序で、順序型が $\alpha$ のものに対応する。$X$ の部分集合上の整列順序の全体は、$\mathcal{P}(X \times X)$ の部分集合なので集合である)
  - Example 8.2-4 (最小の非可算順序数：$X = \omega$ とすると、得られる $h$ は、可算な順序数の全体である。これを $\omega_1$ と書く。$\omega_1$ は最小の非可算順序数である)
  - Remark (グッドスタインの定理：超限順序数は、有限の数についての定理の証明にも現れます。自然数を「遺伝的な底の表示」で書き、底を増やして $1$ を引く操作を繰り返すと、数は爆発的に大きくなりますが、必ず $0$ に到達します（グッドスタインの定理）)

### §8.3 基数と$\aleph$数
**内容:** 濃度に基づく基数の定義とアレフ数の体系

- **1. 基数の定義**
  - Definition 8.3-1 (基数：集合 $X$ と全単射のある順序数のうち最小のものを、$X$ の基数（cardinal、cardinal number）または濃度（cardinality）といい、$|X|$ と書く。整列定理により、そのような順序数は存在する。ある集合の基数となる順序数、すなわち、自分より小さいどの順序数とも全単射がない順序数を基数という)
  - Example 8.3-1 (基数と順序数：自然数はすべて基数であり、$\omega$ も基数である。$\omega + 1$、$\omega \cdot 2$ は $\omega$ と全単射があるので基数でない。基数としての $\omega$ は $\aleph_0$ と書く)
  - Theorem 8.3-1 (カントールの定理：任意の集合 $X$ について次が成り立つ。 $|X| < |\mathcal{P}(X)|$)
  - Proof ($x \mapsto \{x\}$ は単射なので $|X| \leq |\mathcal{P}(X)|$ である。全射 $f \colon X \to \mathcal{P}(X)$ があるとする。$D = \{x \in X \mid x \notin f(x)\}$ とし、$D = f(d)$ となる $d$ をとる)

- **2. アレフ数**
  - Definition 8.3-2 (アレフ数：超限再帰により、無限基数の列 $\aleph_\alpha$（順序数とみるときは $\omega_\alpha$ とも書く）を次で定める。 $\aleph_0 = \omega, \aleph_{\alpha + 1} = \aleph_\alpha \text{ より大きい最小の基数}, \aleph_\lambda = \sup_{\alpha < \lambda} \aleph_\alpha$ ここで $\lambda$ は極限順序数である。次の基数が存在することはカントールの定理による。また、基数の集合の上限は基数である)
  - Example 8.3-2 (最初のアレフ数：$\aleph_1 = \omega_1$ は、最小の非可算順序数である（Example 8.2-4）。$\aleph_\omega$ は $\aleph_0, \aleph_1, \aleph_2, \dots$ の上限である)
  - Proposition 8.3-1 (アレフ数の完全性：すべての無限基数は、ある $\aleph_\alpha$ に等しい)
  - Proof (超限帰納法により $\alpha \leq \aleph_\alpha$ である。無限基数 $\kappa$ に対し、$\aleph_\alpha \geq \kappa$ となる最小の $\alpha$ をとる。$\alpha = 0$ なら $\kappa = \aleph_0$ である)
  - Theorem 8.3-2 (ヘッセンベルクの定理：任意の無限基数 $\kappa$ について次が成り立つ。 $\kappa \cdot \kappa = \kappa$)
  - Proof ($\kappa$ に関する帰納法による。$\kappa \times \kappa$ の元 $(\alpha, \beta)$ を、まず $\max(\alpha, \beta)$、次に $\alpha$、次に $\beta$ の順で比較すると、整列順序になる)
  - Example 8.3-3 (和と積の計算：$\lambda \leq \kappa$ で $\kappa$ が無限、$\lambda \geq 1$ ならば、$\kappa \leq \kappa + \lambda$ および $\kappa \leq \kappa \cdot \lambda \leq \kappa \cdot \kappa = \kappa$ から次を得る。 $\kappa + \lambda = \kappa \cdot \lambda = \kappa$ たとえば $\aleph_1 + \aleph_0 = \aleph_1$ である)
  - Proposition 8.3-2 (実数の濃度：次が成り立つ。 $|\mathbb{R}| = 2^{\aleph_0}$)
  - Proof (実数 $r$ に、$r$ より小さい有理数の集合を対応させる写像は単射なので、$|\mathbb{R}| \leq |\mathcal{P}(\mathbb{Q})| = 2^{\aleph_0}$ である)
  - Example 8.3-4 (平面と直線：$2^{\aleph_0} \cdot 2^{\aleph_0} = 2^{\aleph_0 + \aleph_0} = 2^{\aleph_0}$ なので、$|\mathbb{R}^2| = |\mathbb{R}|$ である。次元は、濃度では区別できない)
  - Remark (選択公理がない場合：AC がないと、整列できない集合には順序数としての基数が定義できません。2つの集合の濃度が比較できないこともあります。実際、「任意の2集合の濃度は比較できる」という命題は AC と同値です)

### §8.4 連続体仮説と決定不能性
**内容:** 連続体仮説のZFCにおける独立性と強制法の概観

- **1. 連続体仮説**
  - Definition 8.4-1 (連続体仮説：命題 $2^{\aleph_0} = \aleph_1$ を連続体仮説（continuum hypothesis、CH）という。すべての順序数 $\alpha$ について $2^{\aleph_\alpha} = \aleph_{\alpha + 1}$ であるという命題を一般連続体仮説（generalized continuum hypothesis、GCH）という)
  - Example 8.4-1 (有限の場合との違い：有限の $n \geq 2$ では $2^n$ と $n$ の間に多くの数がある。GCH は、無限基数ではその間に基数がまったくない、と主張している)
  - Proposition 8.4-1 (部分集合による言い換え：ZFC で、CH は次の命題と同値である。「$\mathbb{R}$ の非可算な部分集合は、すべて $\mathbb{R}$ と全単射をもつ。」)
  - Proof (CH を仮定する。非可算な $A \subseteq \mathbb{R}$ は $\aleph_1 \leq |A| \leq 2^{\aleph_0} = \aleph_1$ を満たすので、$|A| = |\mathbb{R}|$ である。 逆に命題を仮定する)
  - Theorem 8.4-1 (閉集合の連続体仮説：$\mathbb{R}$ の非可算な閉集合 $F$ の濃度は $2^{\aleph_0}$ である)
  - Proof (どの近傍も $F$ の点を非可算個含むような $F$ の点（凝縮点）の全体を $P$ とする。$F \setminus P$ の各点は、$F$ と可算個の点でしか交わらない有理数端点の区間に含まれる。そのような区間は可算個なので、$F \setminus P$ は可算である)
  - Example 8.4-2 (カントール集合：カントールの3進集合は、長さの合計が $0$ であるが、非可算な閉集合なので、実数全体と同じ濃度をもつ)
  - Theorem 8.4-2 (ケーニヒの定理の一例：次が成り立つ。 $2^{\aleph_0} \neq \aleph_\omega$)
  - Proof (まず $\aleph_\omega^{\aleph_0} > \aleph_\omega$ を示す。写像 $f_\xi \colon \omega \to \aleph_\omega$（$\xi < \aleph_\omega$）を任意にとる)
  - Example 8.4-3 (許される値：ZFC と矛盾しない $2^{\aleph_0}$ の値には、$\aleph_1$、$\aleph_2$、$\aleph_{\omega + 1}$ などがある。一方 $\aleph_\omega$ のように、可算個のより小さい基数の上限になる値はとれない)

- **2. ZFC からの独立性**
  - Theorem 8.4-3 (ゲーデルとコーエンの定理：ZFC が無矛盾ならば、ZFC から CH は証明も反証もできない)
  - Proof (概略を述べる。完全な証明は公理的集合論の準備を要するので省略する。反証できないこと：ゲーデルは、構成可能宇宙 $L$ で GCH が成り立つことを示した。$L$ の実数はすべて可算の段階で構成されるので、その個数は $\aleph_1$ になる)
  - Example 8.4-4 (平行線公理との比較：平行線公理が他の公理から独立であることは、非ユークリッド幾何のモデルを作って示された。CH の独立性も同じく、CH が成り立つモデルと成り立たないモデルを作ることで示される。ただし、集合論のモデルの構成には、はるかに精密な技術が必要である)
  - Remark (連続体仮説は解決したのか：独立性は、問題の終わりではなく、新しい公理を探す出発点になりました。巨大基数の公理は ZFC を強めますが、CH の真偽は決定しません。ウッディンをはじめとする研究者は、CH の否定や肯定を支持する新しい原理を提案しており、議論は続いています)
