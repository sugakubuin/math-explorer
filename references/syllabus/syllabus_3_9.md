# 3-9: 環論

**前提科目:** 2-8（群論I）

---

## Chapter 1: 環の基本概念
**テーマ:** 環、部分環、整域、単元群と体

### §1.1 環の定義
**内容:** 加法群かつ乗法半群としての環構造と分配法則

- **1. 環の公理**
  - Definition 1.1-1 (環（ring）：加法についてアーベル群、乗法について結合律と単位元 $1$ をもち、分配法則を満たす集合；本コースでは環は乗法の単位元をもつものとする)
  - Example 1.1-1 ($\mathbb{Z}$ と $\mathbb{Z}/n\mathbb{Z}$ が環の公理を満たすことの確認)
  - Definition 1.1-2 (可換環（commutative ring）：乗法が可換な環)
  - Example 1.1-2 ($2 \times 2$ 実行列の環で $AB \neq BA$ となる行列の組を計算し、非可換環であることを確認)
  - Remark (単位元を仮定しない流儀（rng、擬環）と、本コースの約束)

- **2. 環の基本性質と部分環**
  - Proposition 1.1-1 (零元と符号の規則：$0a = a0 = 0$、$(-a)b = -(ab)$、$(-a)(-b) = ab$)
  - Proof (分配法則から $0a = 0a + 0a$ を導き、加法群の消去を使う)
  - Example 1.1-3 ($\mathbb{Z}/6\mathbb{Z}$ で $(-2)(-3) = 6 = 0$ を確かめる計算)
  - Proposition 1.1-2 ($1 = 0$ となる環は零環 $\{0\}$ に限る)
  - Proof ($a = a \cdot 1 = a \cdot 0 = 0$)
  - Example 1.1-4 (零環が環の公理を満たし、$1 = 0$ であることの確認)
  - Definition 1.1-3 (部分環（subring）：加法と乗法で閉じ、$1$ を含む部分集合)
  - Example 1.1-5 ($\mathbb{Z} \subset \mathbb{Q}$、ガウス整数 $\mathbb{Z}[i] \subset \mathbb{C}$ は部分環；$2\mathbb{Z}$ は $1$ を含まないので部分環でないことの確認)

### §1.2 様々な環の例
**内容:** 整数環・多項式環・行列環の紹介と相互比較

- **1. 数の環と剰余類環**
  - Proposition 1.2-1 ($\mathbb{Z}/n\mathbb{Z}$ の加法と乗法は代表元の取り方によらずに定まり、環をなす)
  - Proof ($a \equiv a'$、$b \equiv b'$ なら $ab - a'b' = a(b - b') + (a - a')b'$ が $n$ の倍数)
  - Example 1.2-1 ($\mathbb{Z}/4\mathbb{Z}$ の乗法表の計算)
  - Definition 1.2-1 (二次整数環 $\mathbb{Z}[\sqrt{d}] = \{a + b\sqrt{d}\}$（$d$ は平方数でない整数）)
  - Example 1.2-2 ($\mathbb{Z}[\sqrt{2}]$ と $\mathbb{Z}[\sqrt{-5}]$ が積で閉じることの計算)

- **2. 多項式環・行列環・直積環・関数環**
  - Example 1.2-3 (多項式環 $\mathbb{Z}[x]$ での積と次数の計算（厳密な構成は §4.1）)
  - Example 1.2-4 (環 $R$ 上の行列環 $M_n(R)$；$M_2(\mathbb{Z}/2\mathbb{Z})$ が 16 個の元をもつ非可換環であることの確認)
  - Definition 1.2-2 (直積環 $R \times S$：成分ごとの演算)
  - Example 1.2-5 ($\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ の演算と、$(1, 0)(0, 1) = (0, 0)$ の計算)
  - Example 1.2-6 (区間上の連続関数全体 $C([0, 1])$ が各点ごとの演算で可換環になることの確認)
  - Remark (可換環論（4-12 可換環論）と非可換環（行列環、第 12 章）の 2 つの流れ)

### §1.3 零因子と整域
**内容:** 零因子の定義と整域の特徴

- **1. 零因子と冪零元**
  - Definition 1.3-1 (零因子（zero divisor）：$a \neq 0$ で、$ab = 0$ または $ba = 0$ となる $b \neq 0$ があるもの)
  - Example 1.3-1 ($\mathbb{Z}/6\mathbb{Z}$ の零因子 $2, 3, 4$ と、$M_2(\mathbb{R})$ の零因子の計算)
  - Proposition 1.3-1 ($\mathbb{Z}/n\mathbb{Z}$ の $0$ でない元 $\bar{a}$ が零因子であることと $\gcd(a, n) > 1$ は同値)
  - Proof ($d = \gcd(a, n) > 1$ なら $a \cdot (n/d) \equiv 0$；$\gcd = 1$ なら $n \mid ab$ から $n \mid b$)
  - Example 1.3-2 ($\mathbb{Z}/12\mathbb{Z}$ の零因子の列挙)
  - Definition 1.3-2 (冪零元（nilpotent element）：$a^n = 0$ となる $n$ があるもの)
  - Example 1.3-3 ($\mathbb{Z}/8\mathbb{Z}$ の冪零元 $2, 4, 6$ と、$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ の確認)

- **2. 整域**
  - Definition 1.3-3 (整域（integral domain）：$1 \neq 0$ で零因子をもたない可換環)
  - Example 1.3-4 ($\mathbb{Z}$、$\mathbb{Z}[i]$、$\mathbb{Z}/5\mathbb{Z}$ は整域；$\mathbb{Z}/6\mathbb{Z}$ と $\mathbb{Z} \times \mathbb{Z}$ は整域でないことの確認)
  - Proposition 1.3-2 (消去法則：可換環 $R$ が $1 \neq 0$ を満たすとき、$R$ が整域であることと、$a \neq 0$、$ab = ac$ から $b = c$ が従うことは同値)
  - Proof ($ab - ac = a(b - c)$ を使う)
  - Example 1.3-5 ($\mathbb{Z}/6\mathbb{Z}$ で $2 \cdot 1 = 2 \cdot 4$ だが $1 \neq 4$ となり、消去法則が成り立たないことの確認)
  - Remark (体の部分環は整域；$\mathbb{Z}/n\mathbb{Z}$ が整域であるのは $n$ が素数のときに限る)

### §1.4 可逆元と単元群
**内容:** 可逆元と単元群の概念、体の定義

- **1. 単元群**
  - Definition 1.4-1 (可逆元（単元、unit）と単元群（乗法群）$R^\times$)
  - Example 1.4-1 ($\mathbb{Z}^\times = \{\pm 1\}$、$\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$、$M_2(\mathbb{R})^\times = GL_2(\mathbb{R})$ の確認)
  - Proposition 1.4-1 ($R^\times$ は乗法について群をなす)
  - Proof (積 $ab$ の逆元は $b^{-1}a^{-1}$)
  - Example 1.4-2 ($(\mathbb{Z}/n\mathbb{Z})^\times = \{\bar{a} \mid \gcd(a, n) = 1\}$；$(\mathbb{Z}/8\mathbb{Z})^\times$ と $(\mathbb{Z}/12\mathbb{Z})^\times$ の計算)
  - Proposition 1.4-2 (単元は零因子でない)
  - Proof ($ab = 0$ に $a^{-1}$ をかける)
  - Example 1.4-3 ($\mathbb{Z}/n\mathbb{Z}$ の $0$ でない元は単元か零因子のいずれかであり、$\mathbb{Z}$ の $2$ はどちらでもないことの確認)

- **2. 体と斜体**
  - Definition 1.4-2 (体（field）：$1 \neq 0$ で $0$ 以外の元がすべて可逆な可換環；斜体（division ring、可除環、skew field）：可換性を仮定しないもの)
  - Example 1.4-4 ($\mathbb{Q}$、$\mathbb{R}$、$\mathbb{C}$、$\mathbb{Z}/p\mathbb{Z}$ は体；ハミルトンの四元数 $\mathbb{H}$ が斜体であることの計算)
  - Proposition 1.4-3 (体は整域である)
  - Proof (Proposition 1.4-2 による)
  - Theorem 1.4-1 (有限整域は体である)
  - Proof ($a \neq 0$ 倍写像は単射なので、有限集合上で全射)
  - Example 1.4-5 ($\mathbb{Z}/7\mathbb{Z}$ の各元の逆元の計算)
  - Remark (有限斜体は可換であるというウェダーバーンの小定理（§12.4）)

---

## Chapter 2: イデアルと剰余環・同型定理
**テーマ:** イデアルによる剰余環の構成と環準同型の基本定理

### §2.1 イデアルの定義
**内容:** 左・右および両側イデアルの定義

- **1. 左イデアル・右イデアル・両側イデアル**
  - Definition 2.1-1 (左イデアル・右イデアル・両側イデアル（ideal）)
  - Example 2.1-1 ($\mathbb{Z}$ の $n\mathbb{Z}$；$M_2(\mathbb{R})$ で第 2 列が $0$ の行列全体が左イデアルだが右イデアルでないことの計算)
  - Proposition 2.1-1 (イデアルの判定：空でなく、差と $R$ の元の積で閉じる部分集合)
  - Proof (加法部分群の判定法（2-8 群論I）を使う)
  - Example 2.1-2 ($\{f \in \mathbb{R}[x] \mid f(1) = 0\}$ がイデアルであることの確認)

- **2. イデアルの基本性質**
  - Proposition 2.1-2 (単元を含むイデアルは環全体である)
  - Proof ($u \in I$ なら $1 = u^{-1}u \in I$)
  - Example 2.1-3 (体のイデアルは $\{0\}$ と体全体だけであることの確認)
  - Proposition 2.1-3 ($\mathbb{Z}$ のイデアルはすべて $n\mathbb{Z}$（$n \geq 0$）の形である)
  - Proof (最小の正の元による割り算)
  - Example 2.1-4 ($12$ と $18$ を含む $\mathbb{Z}$ のイデアルは $6$ を含むことの計算)
  - Remark (イデアルの語源（クンマーの理想数とデデキント）と、$M_n(F)$ が自明でない両側イデアルをもたないこと)

### §2.2 生成されたイデアル
**内容:** 主イデアルの概念やイデアルの各種演算

- **1. 生成されたイデアルと主イデアル**
  - Definition 2.2-1 (可換環で部分集合 $S$ が生成するイデアル $(S)$、主イデアル $(a) = aR$)
  - Example 2.2-1 ($\mathbb{Z}$ で $(4, 6) = (2)$ となることの計算)
  - Proposition 2.2-1 ($(S)$ は $S$ を含む最小のイデアルである)
  - Proof (線形結合全体がイデアルであり、$S$ を含むイデアルに含まれる)
  - Example 2.2-2 ($\mathbb{Z}[x]$ のイデアル $(2, x)$ が主イデアルでないことの証明)

- **2. イデアルの演算**
  - Definition 2.2-2 (イデアルの和 $I + J$、積 $IJ$、共通部分 $I \cap J$)
  - Example 2.2-3 ($\mathbb{Z}$ で $(4) + (6) = (2)$、$(4) \cap (6) = (12)$、$(4)(6) = (24)$ の計算)
  - Proposition 2.2-2 ($I + J$、$IJ$、$I \cap J$ はイデアルで、$IJ \subset I \cap J$)
  - Proof (定義に従って閉性を確かめる)
  - Example 2.2-4 ($IJ \neq I \cap J$ となる例 $(4)(6) \subsetneq (4) \cap (6)$ と、$(2)(3) = (2) \cap (3)$ の比較)
  - Remark (以後、第 11 章までは断りのない限り環は可換とする)

### §2.3 剰余環（Quotient Ring）
**内容:** イデアルを法とした剰余環の構成と正当性

- **1. 剰余環の構成**
  - Proposition 2.3-1 (両側イデアル $I$ について、剰余類 $a + I$ の和と積 $(a + I)(b + I) = ab + I$ は代表元によらずに定まる)
  - Proof ($a' = a + i$、$b' = b + j$ として $a'b' - ab = aj + ib + ij \in I$)
  - Definition 2.3-1 (剰余環（quotient ring、商環、factor ring）$R/I$ と自然な射影 $\pi$)
  - Example 2.3-1 ($\mathbb{R}[x]/(x^2 + 1)$ の元が $a + bx$ と表され、積が複素数の積と同じ形になることの計算)
  - Example 2.3-2 ($\mathbb{Z}[i]/(2)$ が 4 個の元からなり、$(1 + i)^2 = 0$ となることの計算)

- **2. 剰余環での計算**
  - Proposition 2.3-2 ($R/I$ は $R$ が可換なら可換；$R/I$ が零環であることと $I = R$ は同値)
  - Proof (代表元の計算と、$1 + I = 0 + I \Leftrightarrow 1 \in I$)
  - Example 2.3-3 ($\mathbb{Q}[x]/(x^2 - 2)$ で $1 + x$ の逆元が $x - 1$ であることの計算)
  - Example 2.3-4 ($\mathbb{R}[x]/(x^2)$ で $x$ が冪零元になることの確認)
  - Remark (剰余環は「$I$ の元を $0$ とみなす」操作；群の剰余群（2-8 群論I）との対応)

### §2.4 第一同型定理
**内容:** 環における第一同型定理の証明

- **1. 環準同型**
  - Definition 2.4-1 (環準同型（ring homomorphism）：和・積を保ち $1$ を $1$ に送る写像；核と像)
  - Example 2.4-1 ($\mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}$、代入 $\mathbb{R}[x] \to \mathbb{C}$、$x \mapsto i$、複素共役は環準同型；$x \mapsto 2x$ は環準同型でないことの確認)
  - Proposition 2.4-1 (核は両側イデアル、像は部分環；単元は単元に写る)
  - Proof (定義に従って確かめる)
  - Definition 2.4-2 (環同型と同型な環)
  - Example 2.4-2 ($\mathbb{Z}/6\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ が同型であることの計算)

- **2. 第一同型定理と標数**
  - Theorem 2.4-1 (第一同型定理：$R/\ker f \cong \mathrm{Im}\, f$)
  - Proof (群の第一同型定理（2-8 群論I）の写像が積も保つことを確かめる)
  - Example 2.4-3 ($\mathbb{R}[x]/(x^2 + 1) \cong \mathbb{C}$ を代入写像の核の計算から示す)
  - Example 2.4-4 ($\mathbb{Z}[x]/(x) \cong \mathbb{Z}$ の確認)
  - Definition 2.4-3 (標数（characteristic）：$\mathbb{Z} \to R$ の核の非負生成元)
  - Example 2.4-5 ($\mathbb{Z}/n\mathbb{Z}$ の標数 $n$、$\mathbb{Q}$ の標数 $0$ の確認)
  - Proposition 2.4-2 (整域の標数は $0$ か素数である)
  - Proof ($n = ab$ なら $(a \cdot 1)(b \cdot 1) = 0$)
  - Remark (標数 $p$ の体での $(a + b)^p = a^p + b^p$ と体論（3-10 体論I）への接続)

### §2.5 第二・第三同型定理
**内容:** イデアル間における同型定理の拡張

- **1. 第二同型定理**
  - Theorem 2.5-1 (第二同型定理：部分環 $S$ とイデアル $I$ について $(S + I)/I \cong S/(S \cap I)$)
  - Proof ($S \to (S + I)/I$ に第一同型定理を適用する)
  - Example 2.5-1 ($S = \mathbb{Z}$、$I = 2\mathbb{Z}[i]$ のとき両辺が $\mathbb{Z}/2\mathbb{Z}$ となることの計算)

- **2. 第三同型定理**
  - Theorem 2.5-2 (第三同型定理：$I \subset J$ なら $(R/I)/(J/I) \cong R/J$)
  - Proof ($R/I \to R/J$ に第一同型定理を適用する)
  - Example 2.5-2 ($(\mathbb{Z}/12\mathbb{Z})/(2\mathbb{Z}/12\mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$ の元の個数による確認)
  - Example 2.5-3 ($\mathbb{Z}[x]/(2, x) \cong \mathbb{Z}/2\mathbb{Z}$ を 2 段階の剰余で示す計算)
  - Remark (群の同型定理（2-8 群論I）との対応)

### §2.6 対応定理と中国剰余定理
**内容:** イデアルの全単射な対応と、互いに素なイデアルに対する直積分解

- **1. 対応定理**
  - Theorem 2.6-1 (対応定理：$R/I$ のイデアルと $I$ を含む $R$ のイデアルの包含を保つ全単射)
  - Proof (自然な射影による像と逆像)
  - Example 2.6-1 ($\mathbb{Z}/12\mathbb{Z}$ のイデアルが 12 の約数 6 個に対応することの確認)

- **2. 中国剰余定理**
  - Definition 2.6-1 (互いに素なイデアル（comaximal ideals）：$I + J = R$)
  - Example 2.6-2 ($(m) + (n) = \mathbb{Z}$ と $\gcd(m, n) = 1$ の同値性の確認；$\mathbb{Q}[x]$ の $(x)$ と $(x - 1)$)
  - Proposition 2.6-1 ($I + J = R$ なら $IJ = I \cap J$)
  - Proof ($1 = a + b$ を使って $c = ca + cb$)
  - Theorem 2.6-2 (中国剰余定理：互いに素なイデアル $I_1, \ldots, I_n$ について $R/(I_1 \cap \cdots \cap I_n) \cong R/I_1 \times \cdots \times R/I_n$)
  - Proof (全射性を $1 = a + b$ から作る元で示し、第一同型定理を使う；$n$ についての帰納法)
  - Example 2.6-3 ($x \equiv 2 \pmod 3$、$x \equiv 3 \pmod 5$ の解 $x \equiv 8 \pmod{15}$ の計算)
  - Example 2.6-4 ($\mathbb{Q}[x]/(x^2 - x) \cong \mathbb{Q} \times \mathbb{Q}$ を $f \mapsto (f(0), f(1))$ で確かめる計算)
  - Remark (ラグランジュ補間と、オイラー関数の乗法性（2-7 整数論I）)

---

## Chapter 3: 素イデアルと極大イデアル
**テーマ:** 整域と体を剰余環として与えるイデアル

### §3.1 素イデアル
**内容:** 素因数に相当するイデアルと整域との関係

- **1. 素イデアルの定義**
  - Definition 3.1-1 (素イデアル（prime ideal）：$P \neq R$ で、$ab \in P$ なら $a \in P$ または $b \in P$)
  - Example 3.1-1 ($p\mathbb{Z}$ と $(0)$ は $\mathbb{Z}$ の素イデアル、$6\mathbb{Z}$ は素イデアルでないことの確認)
  - Theorem 3.1-1 ($P$ が素イデアルであることと $R/P$ が整域であることは同値)
  - Proof (剰余環での積が $0$ になる条件を書き換える)
  - Example 3.1-2 ($\mathbb{Z}[x]$ で $(x)$ は素イデアル、$(x^2)$ は素イデアルでないことの確認)

- **2. 素イデアルと準同型**
  - Proposition 3.1-1 (環準同型による素イデアルの逆像は素イデアル)
  - Proof (逆像の定義と $f(ab) = f(a)f(b)$)
  - Example 3.1-3 ($\mathbb{Z} \subset \mathbb{Z}[i]$ で $(1 + i)$ の逆像が $(2)$ になることの計算)
  - Proposition 3.1-2 ($R/I$ の素イデアルと $I$ を含む $R$ の素イデアルが対応する)
  - Proof (対応定理と第三同型定理)
  - Example 3.1-4 ($\mathbb{Z}/12\mathbb{Z}$ の素イデアルが $(\bar{2})$、$(\bar{3})$ の 2 つであることの確認)
  - Remark (素イデアル全体の集合（スペクトル）と代数幾何学（4-13 代数幾何I）)

### §3.2 極大イデアル
**内容:** 極大なイデアルと体との関係

- **1. 極大イデアルの定義**
  - Definition 3.2-1 (極大イデアル（maximal ideal）)
  - Example 3.2-1 ($p\mathbb{Z}$ は極大；$\mathbb{Z}[x]$ の $(x)$ は $(2, x)$ に含まれるので極大でないことの確認)
  - Theorem 3.2-1 ($M$ が極大イデアルであることと $R/M$ が体であることは同値)
  - Proof ($a \notin M$ なら $M + (a) = R$ から逆元を作る)
  - Example 3.2-2 ($\mathbb{Z}[x]$ の $(2, x)$ と $\mathbb{R}[x]$ の $(x^2 + 1)$ が極大イデアルであることの確認)

- **2. 極大イデアルと素イデアル**
  - Corollary 3.2-1 (極大イデアルは素イデアルである)
  - Proof (体は整域；Theorem 3.1-1)
  - Example 3.2-3 ($\mathbb{Z}[x]$ の $(x)$ は素イデアルだが極大でないことの確認)
  - Proposition 3.2-1 (有限可換環では素イデアルと極大イデアルは一致する)
  - Proof (有限整域は体（Theorem 1.4-1）)
  - Example 3.2-4 ($C([0, 1])$ で $\{f \mid f(a) = 0\}$ が極大イデアルであることを代入写像で確かめる)
  - Remark (ヒルベルトの零点定理による $\mathbb{C}[x_1, \ldots, x_n]$ の極大イデアルの記述（4-12 可換環論）)

### §3.3 ツォルンの補題と極大イデアルの存在
**内容:** 選択公理を用いた極大イデアル存在定理

- **1. ツォルンの補題**
  - Definition 3.3-1 (半順序集合の鎖（全順序部分集合）、上界、極大元、帰納的順序集合)
  - Example 3.3-1 ($\{1, 2, 3\}$ の部分集合の包含順序での鎖と極大元；$\mathbb{N}$ は帰納的でないことの確認)
  - Theorem 3.3-1 (ツォルンの補題：帰納的順序集合は極大元をもつ（2-4 素朴集合論で選択公理から証明済み）)
  - Proof (2-4 素朴集合論の証明を参照し、選択公理との関係を述べる)
  - Example 3.3-2 (ツォルンの補題を使わずに極大元が得られる有限の場合との比較)

- **2. 極大イデアルの存在**
  - Theorem 3.3-2 (クルルの定理：真のイデアルは極大イデアルに含まれる)
  - Proof (真のイデアルの集合の鎖の和集合は $1$ を含まない真のイデアル)
  - Corollary 3.3-1 (零環でない環は極大イデアルをもち、単元でない元は極大イデアルに含まれる)
  - Proof (Theorem 3.3-2 を $(0)$ と $(a)$ に適用する)
  - Example 3.3-3 ($\mathbb{Z}$ で $(6) \subset (2)$、$\mathbb{Z}[x]$ で $(x) \subset (2, x)$ となることの確認)
  - Definition 3.3-2 (局所環（local ring）：極大イデアルがただ 1 つの環)
  - Example 3.3-4 ($\mathbb{Z}/8\mathbb{Z}$ が局所環で、極大イデアルが $(\bar{2})$ であることの確認)
  - Proposition 3.3-1 ($R$ が局所環であることと、単元でない元全体がイデアルをなすことは同値)
  - Proof (Corollary 3.3-1 を使う)
  - Remark (ネーター環（第 9 章）ではツォルンの補題なしで極大イデアルが得られること)

---

## Chapter 4: 多項式環と商体
**テーマ:** 多項式環・商体・局所化による環の拡張

### §4.1 多項式環 $R[x]$
**内容:** 多項式環の構成と整域性の引き継ぎ

- **1. 多項式環の構成**
  - Definition 4.1-1 (多項式環 $R[x]$：有限個を除いて $0$ である係数列に畳み込みの積を入れたもの)
  - Example 4.1-1 ($\mathbb{Z}[x]$ での積 $(1 + 2x)(3 - x + x^2)$ の係数を畳み込みで計算)
  - Proposition 4.1-1 ($R[x]$ は環であり、$R$ は定数多項式として部分環になる)
  - Proof (畳み込みの結合律を添字の和で確かめる)
  - Definition 4.1-2 (次数 $\deg f$、最高次係数、モニック多項式)
  - Example 4.1-2 ($\deg$ と最高次係数の確認；零多項式の次数の約束)

- **2. 次数と整域性・割り算**
  - Theorem 4.1-1 ($R$ が整域なら $R[x]$ も整域で、$\deg(fg) = \deg f + \deg g$、$R[x]^\times = R^\times$)
  - Proof (最高次係数の積が $0$ でない)
  - Example 4.1-3 ($\mathbb{Z}/4\mathbb{Z}[x]$ で $(1 + 2x)^2 = 1$ となり、$1 + 2x$ が単元になることの計算)
  - Theorem 4.1-2 (除法の原理：最高次係数が単元の $g$ について $f = qg + r$、$\deg r < \deg g$ を満たす $q, r$ がただ 1 組存在する)
  - Proof ($\deg f$ についての帰納法)
  - Example 4.1-4 ($x^3 + 2x + 1$ を $x^2 + 1$ で割る計算)
  - Remark (形式的冪級数環 $R[[x]]$ との違い)

### §4.2 多項式環の普遍性
**内容:** 代入準同型に基づく普遍性の整理

- **1. 代入準同型と普遍性**
  - Theorem 4.2-1 (多項式環の普遍性：環準同型 $\varphi : R \to S$（$S$ は可換）と $s \in S$ について、$\varphi$ を延長し $x \mapsto s$ となる環準同型 $R[x] \to S$ がただ 1 つ存在する)
  - Proof ($\sum a_i x^i \mapsto \sum \varphi(a_i)s^i$ が積を保つことを確かめる)
  - Definition 4.2-1 (代入準同型（評価写像）と多項式の根)
  - Example 4.2-1 ($\mathbb{Z}[x] \to \mathbb{Z}/5\mathbb{Z}$、$x \mapsto 2$ での $x^2 + 1$ の値と、根の確認)

- **2. 因数定理と根の個数**
  - Theorem 4.2-2 (因数定理：$f(a) = 0$ と $(x - a) \mid f$ は同値)
  - Proof (モニックな $x - a$ による除法の原理)
  - Example 4.2-2 ($x^3 - 6x^2 + 11x - 6$ が $x - 1$ で割り切れることの計算)
  - Corollary 4.2-1 (整域上の $0$ でない多項式の根は高々 $\deg f$ 個)
  - Proof (因数定理と次数の加法性による帰納法)
  - Example 4.2-3 ($\mathbb{Z}/8\mathbb{Z}$ 上で $x^2 - 1$ が 4 個の根をもち、整域の仮定が必要なことの確認)
  - Example 4.2-4 ($\mathbb{Z}/p\mathbb{Z}$ 上で $x^p - x$ が $p$ 個の根をもつこと（フェルマーの小定理）の確認)
  - Remark (多項式と多項式関数の違い：$\mathbb{Z}/p\mathbb{Z}$ 上で $x^p$ と $x$ は同じ関数)

### §4.3 商体（Field of Fractions）
**内容:** 整域に基づく分数体の一般構成と普遍性

- **1. 商体の構成**
  - Theorem 4.3-1 (整域 $D$ について、組 $(a, b)$（$b \neq 0$）に同値関係 $ad = bc$ を入れた商集合は分数の演算で体になり、$a \mapsto a/1$ は単射な環準同型である)
  - Proof (推移律に整域性を使い、演算の well-definedness を確かめる)
  - Definition 4.3-1 (商体（field of fractions、分数体）$\mathrm{Frac}(D)$、$Q(D)$)
  - Example 4.3-1 ($\mathrm{Frac}(\mathbb{Z}) = \mathbb{Q}$、$\mathrm{Frac}(\mathbb{Z}[i]) = \{a + bi \mid a, b \in \mathbb{Q}\}$、$\mathrm{Frac}(F[x]) = F(x)$ の確認)

- **2. 商体の普遍性**
  - Theorem 4.3-2 (整域から体への単射な環準同型は、商体からの環準同型にただ 1 通りに延長される)
  - Proof ($a/b \mapsto f(a)f(b)^{-1}$ の well-definedness)
  - Example 4.3-2 ($\mathbb{Z}[\sqrt{2}] \subset \mathbb{R}$ から $\mathrm{Frac}(\mathbb{Z}[\sqrt{2}]) \cong \mathbb{Q}(\sqrt{2})$ を得る計算)
  - Corollary 4.3-1 (整域 $D$ を含む体は $\mathrm{Frac}(D)$ と同型な部分体を含む)
  - Proof (体の準同型は単射；Theorem 4.3-2)
  - Example 4.3-3 (体 $F$ の商体は $F$ 自身であることの確認)
  - Remark (零因子をもつ環は体に埋め込めないこと)

### §4.4 局所化
**内容:** 積閉集合を用いた環の局所化の概要

- **1. 積閉集合と局所化**
  - Definition 4.4-1 (積閉集合（multiplicative set）：$1$ を含み積で閉じる部分集合)
  - Example 4.4-1 ($D \setminus \{0\}$、$\{1, f, f^2, \ldots\}$、素イデアルの補集合 $R \setminus P$ の確認)
  - Proposition 4.4-1 ($(a, s) \sim (b, t) \Leftrightarrow u(at - bs) = 0$（ある $u \in S$）は同値関係で、商集合は分数の演算で環になる)
  - Proof (推移律で $u$ が必要になる理由を示す)
  - Definition 4.4-2 (局所化（localization）$S^{-1}R$、$R_f$、$R_P$)
  - Example 4.4-2 ($\mathbb{Z}_{(2)} = \{a/b \mid b \text{ は奇数}\}$ と $\mathbb{Z}[1/2]$ の確認)

- **2. 局所化の性質**
  - Proposition 4.4-2 (局所化の普遍性：$S$ の元を単元に送る準同型は $S^{-1}R$ を経由する)
  - Proof ($a/s \mapsto f(a)f(s)^{-1}$)
  - Example 4.4-3 (包含 $\mathbb{Z} \to \mathbb{Q}$ から単射 $\mathbb{Z}_{(2)} \to \mathbb{Q}$ が得られることの確認)
  - Proposition 4.4-3 ($R_P$ は局所環で、極大イデアルは $PR_P$)
  - Proof (分子が $P$ に属さない分数は単元)
  - Example 4.4-4 ($\mathbb{Z}_{(2)}$ の極大イデアル $2\mathbb{Z}_{(2)}$ と剰余体 $\mathbb{Z}/2\mathbb{Z}$ の計算)
  - Example 4.4-5 ($\mathbb{Z}/6\mathbb{Z}$ の $\{1, 2, 4\}$ による局所化が $\mathbb{Z}/3\mathbb{Z}$ になることの計算)
  - Remark (「局所化」の名前の幾何学的由来（4-12 可換環論）)

---

## Chapter 5: ユークリッド整域（ED）
**テーマ:** 割り算ができる整域

### §5.1 ユークリッド整域の定義
**内容:** 除法の原理を利用可能な整域の概念

- **1. 定義と基本例**
  - Definition 5.1-1 (ユークリッド整域（Euclidean domain、ED）とユークリッド関数 $\delta$)
  - Example 5.1-1 ($\mathbb{Z}$ で $\delta = |\cdot|$ による割り算；商と余りが一意でないことの計算)
  - Proposition 5.1-1 (体 $F$ 上の多項式環 $F[x]$ は $\delta = \deg$ で ED である)
  - Proof (Theorem 4.1-2)
  - Example 5.1-2 ($\mathbb{Q}[x]$ で $x^3 + 1$ を $2x + 1$ で割る計算)

- **2. ユークリッド関数と単元**
  - Proposition 5.1-2 ($\delta(a) \leq \delta(ab)$ を満たす ED では、$u$ が単元であることと $\delta(u) = \delta(1)$ は同値)
  - Proof ($1$ を $u$ で割った余りを考える)
  - Example 5.1-3 ($\mathbb{Z}$ と $F[x]$ での単元の確認)
  - Remark ($\mathbb{Z}[x]$ は ED でない（§6.1）；$\mathbb{Z}[(1 + \sqrt{-19})/2]$ は PID だが ED でない)

### §5.2 ガウス整数環 $\mathbb{Z}[i]$
**内容:** ガウス整数環がユークリッド整域であることの解説

- **1. ガウス整数とノルム**
  - Definition 5.2-1 (ガウス整数環 $\mathbb{Z}[i]$ とノルム $N(a + bi) = a^2 + b^2$)
  - Example 5.2-1 ($N(3 + 4i) = 25$、$N(1 + i) = 2$ の計算)
  - Proposition 5.2-1 ($N(\alpha\beta) = N(\alpha)N(\beta)$；単元は $N = 1$ の元 $\pm 1, \pm i$)
  - Proof ($N(\alpha) = \alpha\bar{\alpha}$)
  - Example 5.2-2 ($5 = (2 + i)(2 - i)$、$2 = -i(1 + i)^2$ の計算)

- **2. $\mathbb{Z}[i]$ はユークリッド整域**
  - Theorem 5.2-1 ($\mathbb{Z}[i]$ はノルムをユークリッド関数とする ED である)
  - Proof ($\alpha/\beta \in \mathbb{Q}(i)$ に最も近いガウス整数を商にとる)
  - Example 5.2-3 ($7 + 2i$ を $2 - i$ で割って商 $2 + 2i$、余り $1$ を得る計算)
  - Example 5.2-4 ($\mathbb{Z}[\sqrt{-2}]$ も同じ方法で ED になることの評価 $1/4 + 2/4 < 1$)
  - Remark (フェルマーの二平方定理と、2-7 整数論I・4-16 整数論II への接続)

### §5.3 ユークリッドの互除法
**内容:** 最大公約数の一般的な計算方法

- **1. 約数と最大公約数**
  - Definition 5.3-1 (整除 $a \mid b$、同伴（associate）、最大公約数（gcd）)
  - Example 5.3-1 ($\mathbb{Z}$ で $\gcd(12, 18) = \pm 6$；$\mathbb{Z}[i]$ で $1 + i$ の同伴元の確認)
  - Proposition 5.3-1 (整域で $a \sim b$、$(a) = (b)$、$a = ub$（$u$ 単元）は同値；最大公約数は同伴を除いて一意)
  - Proof (消去法則)
  - Example 5.3-2 ($2 + i$ と $-1 + 2i$ が同伴であることの確認)

- **2. 互除法**
  - Theorem 5.3-1 (ユークリッドの互除法：ED で余りの列は有限回で $0$ になり、最後の $0$ でない余りが最大公約数で、$ax + by$ の形に書ける)
  - Proof ($\gcd(a, b) = \gcd(b, r)$ と $\delta$ の減少)
  - Example 5.3-3 ($\gcd(252, 198) = 18 = 4 \cdot 252 - 5 \cdot 198$ の計算)
  - Example 5.3-4 ($\mathbb{Q}[x]$ で $\gcd(x^3 - 1, x^2 - 1) = x - 1$ の計算)
  - Example 5.3-5 ($\mathbb{Z}[i]$ で $\gcd(11 + 3i, 1 + 8i) \sim 2 + i$ の計算)
  - Remark (互除法の計算量（ラメの定理）と暗号（A-7 暗号理論）での逆元計算)

---

## Chapter 6: 単項イデアル整域（PID）
**テーマ:** すべてのイデアルが単項な整域

### §6.1 PID の定義
**内容:** すべてのイデアルが 1 つの元で生成される整域

- **1. 単項イデアル整域**
  - Definition 6.1-1 (単項イデアル整域（principal ideal domain、PID）)
  - Example 6.1-1 ($\mathbb{Z}$ と体は PID であることの確認)
  - Proposition 6.1-1 ($\mathbb{Z}[x]$ は PID でない)
  - Proof ($(2, x)$ が単項でない（Example 2.2-2）)
  - Example 6.1-2 ($\mathbb{Z}[\sqrt{-5}]$ のイデアル $(2, 1 + \sqrt{-5})$ が単項でないことのノルムによる証明)

- **2. PID の基本性質**
  - Proposition 6.1-2 (PID では $(a) + (b) = (d)$ となる $d$ が最大公約数である)
  - Proof (イデアルの包含と整除の言い換え)
  - Example 6.1-3 ($\mathbb{Z}$ で $(12) + (18) = (6)$ の確認)
  - Proposition 6.1-3 (PID の剰余環のイデアルはすべて単項である)
  - Proof (対応定理)
  - Example 6.1-4 ($\mathbb{Z}/12\mathbb{Z}$ のイデアルが $(\bar{d})$ と書けることの確認)
  - Remark (デデキント整域とイデアル類群（5-18 代数数論）)

### §6.2 $\mathrm{ED} \Rightarrow \mathrm{PID}$
**内容:** ユークリッド整域は PID であることの証明

- **1. 定理と証明**
  - Theorem 6.2-1 (ED は PID である)
  - Proof (イデアルの中で $\delta$ が最小の元が生成する)
  - Example 6.2-1 ($\mathbb{Z}[i]$ のイデアル $(3 + i, 2)$ が $(1 + i)$ であることを互除法で求める計算)
  - Example 6.2-2 ($\mathbb{Q}[x]$ のイデアル $(x^2 - 1, x^2 + x - 2) = (x - 1)$ の計算)

- **2. 系と逆が成り立たないこと**
  - Corollary 6.2-1 ($F[x]$、$\mathbb{Z}[i]$ は PID である)
  - Proof (Proposition 5.1-1 と Theorem 5.2-1)
  - Example 6.2-3 ($\mathbb{Z}[x]$ は PID でないので、どのような関数をとっても ED にならないことの確認)
  - Remark (PID だが ED でない整域の例とモツキンの判定法)

### §6.3 PID における素イデアル
**内容:** 非零素イデアルが極大イデアルとなる性質

- **1. 非零素イデアルは極大**
  - Theorem 6.3-1 (PID の $0$ でない素イデアルは極大イデアルである)
  - Proof ($(p) \subset (a)$ なら $p = ab$ から $a$ か $b$ が単元)
  - Example 6.3-1 ($\mathbb{Q}[x]$ で $(x^2 - 2)$ が極大で、$\mathbb{Q}[x]/(x^2 - 2)$ が体になることの確認)
  - Example 6.3-2 ($\mathbb{Z}[x]$ では $(x)$ が素だが極大でなく、PID の仮定が必要なことの確認)

- **2. 剰余体の例**
  - Corollary 6.3-1 (PID $R$ と $0$ でない素イデアル $(p)$ について $R/(p)$ は体)
  - Proof (Theorem 6.3-1 と Theorem 3.2-1)
  - Example 6.3-3 ($\mathbb{Z}[i]/(2 + i) \cong \mathbb{Z}/5\mathbb{Z}$ の計算)
  - Example 6.3-4 ($\mathbb{Z}[i]/(3)$ が 9 個の元からなる体であることの確認)
  - Remark (PID の素イデアルの鎖は長さ 1 以下（クルル次元 1）)

### §6.4 ベズーの等式
**内容:** 最大公約数の線形結合の保証

- **1. ベズーの等式**
  - Theorem 6.4-1 (ベズーの等式：PID で $a, b$ の最大公約数 $d$ は $d = ax + by$ と書ける)
  - Proof (Proposition 6.1-2)
  - Example 6.4-1 ($1 = 3 \cdot 12 - 35$ の確認)
  - Corollary 6.4-1 ($a, b$ が互いに素であることと $ax + by = 1$ となる $x, y$ の存在は同値)
  - Proof (ベズーの等式と、公約数が $1$ を割ること)
  - Example 6.4-2 ($\mathbb{Z}/35\mathbb{Z}$ での $12$ の逆元 $3$ の計算)

- **2. 応用**
  - Proposition 6.4-1 (ユークリッドの補題：$a \mid bc$ かつ $\gcd(a, b) = 1$ なら $a \mid c$)
  - Proof ($c = c(ax + by)$)
  - Example 6.4-3 ($\mathbb{Q}[x]$ で $x - 1 \mid (x + 1)f$ から $x - 1 \mid f$ を導く確認)
  - Proposition 6.4-2 (一次方程式 $ax + by = c$ が解をもつことと $\gcd(a, b) \mid c$ は同値)
  - Proof (ベズーの等式)
  - Example 6.4-4 ($6x + 10y = 8$ の整数解の計算)
  - Example 6.4-5 ($\mathbb{Z}[x]$ で $\gcd(2, x) = 1$ だが $1 \notin (2, x)$ となり、ベズーの等式が成り立たないことの確認)
  - Remark (ベズーの等式と中国剰余定理の構成的証明)

---

## Chapter 7: 一意分解整域（UFD）
**テーマ:** 素因数分解の一意性

### §7.1 既約元と素元
**内容:** 既約元と素元の定義、PID で両者が一致すること

- **1. 既約元と素元の定義**
  - Definition 7.1-1 (既約元（irreducible element）)
  - Example 7.1-1 ($\mathbb{Z}$ の $\pm p$、$\mathbb{R}[x]$ の $x^2 + 1$；$\mathbb{Z}[i]$ の $2$ は既約でないことの確認)
  - Definition 7.1-2 (素元（prime element）：$(p)$ が $0$ でない素イデアル)
  - Example 7.1-2 ($\mathbb{Z}$ の素数が素元であることの確認)
  - Proposition 7.1-1 (整域で素元は既約元である)
  - Proof ($p = ab$ なら $p \mid a$ として $b$ が単元)
  - Example 7.1-3 ($\mathbb{Z}[\sqrt{-5}]$ の $2$ は既約だが素元でないことのノルムによる証明)

- **2. PID で既約元と素元が一致すること**
  - Theorem 7.1-1 (PID では既約元と素元は一致し、$(p)$ は極大イデアル)
  - Proof (既約元 $p$ の生成するイデアルは極大)
  - Example 7.1-4 ($\mathbb{Z}[i]$ で $1 + i$ と $3$ が素元であることの確認)
  - Remark (既約元が素元でない環では素因数分解が一意にならないこと（§7.2）)

### §7.2 UFD の定義
**内容:** 分解の存在と（単元を除いた）一意性が保たれる整域

- **1. 一意分解整域**
  - Definition 7.2-1 (一意分解整域（unique factorization domain、UFD）)
  - Example 7.2-1 ($\mathbb{Z}$ で $12 = 2 \cdot 2 \cdot 3 = (-2) \cdot 2 \cdot (-3)$ が同伴と並べ替えを除いて一致することの確認)
  - Example 7.2-2 ($\mathbb{Z}[\sqrt{-5}]$ で $6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$ が異なる既約分解であることの確認)

- **2. 素元による特徴づけ**
  - Theorem 7.2-1 (既約分解が存在する整域が UFD であることと、既約元がすべて素元であることは同値)
  - Proof (一意性は素元の性質で分解の長さの帰納法；逆は分解の比較)
  - Example 7.2-3 ($\mathbb{Z}[\sqrt{-5}]$ が UFD でないことを Theorem 7.2-1 と Example 7.1-3 から確認)
  - Remark (クンマーの理想数とフェルマーの最終定理の歴史)

### §7.3 $\mathrm{PID} \Rightarrow \mathrm{UFD}$
**内容:** PID が必ず一意分解の性質を持つことの証明

- **1. 分解の存在**
  - Lemma 7.3-1 (PID の単項イデアルの昇鎖は停止する)
  - Proof (和集合がイデアルで単項)
  - Proposition 7.3-1 (PID では $0$ でも単元でもない元は既約元の積に分解される)
  - Proof (分解できない元が存在すると無限昇鎖ができる)
  - Example 7.3-1 ($\mathbb{Z}[i]$ で $10 = -i(1 + i)^2(2 + i)(2 - i)$ の計算)

- **2. 一意性**
  - Theorem 7.3-1 (PID は UFD である)
  - Proof (Theorem 7.1-1 と Theorem 7.2-1)
  - Corollary 7.3-1 ($\mathbb{Z}$、$F[x]$、$\mathbb{Z}[i]$ は UFD である)
  - Proof (Corollary 6.2-1)
  - Example 7.3-2 ($x^4 - 1$ の $\mathbb{Q}[x]$、$\mathbb{C}[x]$ での既約分解の比較)
  - Example 7.3-3 ($\mathbb{Z}[i]$ で $1 + 3i = (1 + i)(2 + i)$ の分解をノルムから求める計算)
  - Remark (UFD だが PID でない例 $\mathbb{Z}[x]$（第 8 章）)

### §7.4 最大公約数の存在
**内容:** UFD 内で定義される最大公約数の概念

- **1. UFD の最大公約数と最小公倍数**
  - Theorem 7.4-1 (UFD では任意の 2 元の最大公約数が存在し、素因数の指数の最小値で与えられる)
  - Proof (素元分解の指数の比較)
  - Example 7.4-1 ($\mathbb{Z}[x]$ で $\gcd(2x + 2, x^2 - 1) = x + 1$ の計算)
  - Definition 7.4-1 (最小公倍数（lcm）)
  - Example 7.4-2 ($\mathrm{lcm}(12, 18) = 36$ と $\gcd \cdot \mathrm{lcm} = 216$ の確認)
  - Proposition 7.4-1 (UFD で $\gcd(a, b)\,\mathrm{lcm}(a, b) \sim ab$)
  - Proof ($\min + \max = $ 和)

- **2. ベズーの等式との比較**
  - Proposition 7.4-2 (UFD で $\gcd(a, b) = 1$ かつ $a \mid bc$ なら $a \mid c$)
  - Proof (素因数の指数の比較)
  - Example 7.4-3 ($\mathbb{Z}[x]$ で $\gcd(2, x) = 1$ だが $2u + xv = 1$ とは書けないことの確認)
  - Remark (gcd 整域とベズー整域)

### §7.5 整域のクラスの包含関係
**内容:** 体、ED、PID、UFD、整域の包含関係の総括

- **1. 包含関係**
  - Theorem 7.5-1 (体 $\subset$ ED $\subset$ PID $\subset$ UFD $\subset$ 整域)
  - Proof (Theorem 6.2-1、Theorem 7.3-1 と、体が ED であることの確認)
  - Example 7.5-1 (体で $\delta \equiv 0$ がユークリッド関数になることの確認)

- **2. 包含が真であることを示す例**
  - Example 7.5-2 ($\mathbb{Z}$ は ED だが体でない)
  - Example 7.5-3 ($\mathbb{Z}[x]$ は UFD（Theorem 8.3-1）だが PID でない)
  - Example 7.5-4 ($\mathbb{Z}[\sqrt{-5}]$ は整域だが UFD でない)
  - Example 7.5-5 ($\mathbb{Z}[(1 + \sqrt{-19})/2]$ は PID だが ED でない（主張の紹介）)
  - Remark (各クラスの性質の比較表と代数的整数論への接続)

---

## Chapter 8: 多項式環の性質と因数分解
**テーマ:** 既約性の判定

### §8.1 多変数多項式環 $R[x_1, \ldots, x_n]$
**内容:** 多変数化への拡張と多項式環の構造

- **1. 多変数多項式環の構成**
  - Definition 8.1-1 (多変数多項式環 $R[x_1, \ldots, x_n] = R[x_1, \ldots, x_{n-1}][x_n]$、単項式、全次数)
  - Example 8.1-1 ($\mathbb{Z}[x, y]$ での積と全次数の計算)
  - Proposition 8.1-1 ($R[x_1, \ldots, x_n]$ の元は単項式の $R$ 係数の有限和としてただ 1 通りに書ける)
  - Proof ($n$ についての帰納法)
  - Example 8.1-2 ($R[x][y]$ と $R[y][x]$ が同じ環であることの確認)

- **2. 整域性と普遍性**
  - Theorem 8.1-1 ($R$ が整域なら $R[x_1, \ldots, x_n]$ も整域で、単元群は $R^\times$)
  - Proof (Theorem 4.1-1 と帰納法)
  - Theorem 8.1-2 (多変数の普遍性：$x_i \mapsto s_i$ となる準同型がただ 1 つ存在する)
  - Proof (Theorem 4.2-1 を繰り返す)
  - Example 8.1-3 ($F[x, y]$ のイデアル $(x, y)$ は単項でなく、$F[x, y]$ が PID でないことの確認)
  - Remark (多項式の零点集合と代数幾何学（4-13 代数幾何I）)

### §8.2 ガウスの補題
**内容:** 原始多項式の積が原始的であること、商体上の既約性との関係

- **1. 内容と原始多項式**
  - Definition 8.2-1 (UFD 上の多項式の内容（content）$c(f)$ と原始多項式（primitive polynomial）)
  - Example 8.2-1 ($6x^2 + 4x + 2$ の内容 $2$；$3x^2 + 2x + 1$ が原始的であることの確認)
  - Lemma 8.2-1 ($K = \mathrm{Frac}(R)$ 上の $0$ でない多項式は $f = c f_0$（$c \in K$、$f_0$ 原始的）と単元倍を除いて一意に書ける)
  - Proof (分母を払って内容で割る)
  - Example 8.2-2 ($\frac{2}{3}x^2 + \frac{1}{2}x = \frac{1}{6}(4x^2 + 3x)$ の計算)

- **2. ガウスの補題とその帰結**
  - Theorem 8.2-1 (ガウスの補題：原始多項式の積は原始的；$c(fg) \sim c(f)c(g)$)
  - Proof (素元 $p$ で割った剰余環 $R/(p)$ が整域であることを使う)
  - Example 8.2-3 ($(2x + 1)(3x + 2)$ が原始的であることの確認)
  - Corollary 8.2-1 (次数正の原始多項式が $R[x]$ で既約であることと $K[x]$ で既約であることは同値)
  - Proof (Lemma 8.2-1 と Theorem 8.2-1)
  - Proposition 8.2-1 (有理根定理：$f \in \mathbb{Z}[x]$ の有理根 $p/q$（既約分数）は $p \mid a_0$、$q \mid a_n$ を満たす)
  - Proof ($q^n f(p/q) = 0$ を整理する)
  - Example 8.2-4 ($x^3 + x + 1$ が $\mathbb{Q}[x]$ で既約であることの確認)
  - Remark (ガウスの補題の名前の由来と整数係数の因数分解)

### §8.3 $R$ が $\mathrm{UFD} \Rightarrow R[x]$ も UFD
**内容:** 多項式環の一意分解性の継承

- **1. $R[x]$ の既約元**
  - Proposition 8.3-1 ($R[x]$ の既約元は $R$ の既約元と、$K[x]$ で既約な次数正の原始多項式である)
  - Proof (内容による分解と Corollary 8.2-1)
  - Example 8.3-1 ($\mathbb{Z}[x]$ で $2$、$x$、$2x + 1$ は既約、$2x + 2$ は既約でないことの確認)

- **2. 一意分解性の継承**
  - Theorem 8.3-1 ($R$ が UFD なら $R[x]$ も UFD である)
  - Proof (既約元が素元であることを Theorem 7.2-1 で示す)
  - Corollary 8.3-1 ($\mathbb{Z}[x_1, \ldots, x_n]$、$F[x_1, \ldots, x_n]$ は UFD)
  - Proof (帰納法)
  - Example 8.3-2 ($6x^2 + 6x - 12 = 2 \cdot 3 \cdot (x + 2)(x - 1)$ の $\mathbb{Z}[x]$ での既約分解)
  - Remark (UFD だが PID でない例としての $\mathbb{Z}[x]$ と $F[x, y]$)

### §8.4 アイゼンシュタインの判定法
**内容:** 強力な既約性判定条件と応用的な使用例

- **1. アイゼンシュタインの判定法**
  - Theorem 8.4-1 (アイゼンシュタインの判定法)
  - Proof ($R/(p)$ での還元と積の最低次係数の比較)
  - Example 8.4-1 ($x^5 - 6x + 3$ が $p = 3$ で既約であることの確認)
  - Example 8.4-2 ($x^n - p$ の既約性と $\sqrt[n]{p}$ の無理性の確認)

- **2. 変数変換と法 $p$ での還元**
  - Proposition 8.4-1 ($f(x)$ が既約であることと $f(x + a)$ が既約であることは同値)
  - Proof ($x \mapsto x + a$ は $R[x]$ の自己同型)
  - Example 8.4-3 (円分多項式 $\Phi_p(x) = x^{p-1} + \cdots + 1$ の既約性を $x + 1$ の代入で示す計算)
  - Proposition 8.4-2 (モニックな $f \in \mathbb{Z}[x]$ を素数 $p$ で還元した多項式が $\mathbb{Z}/p\mathbb{Z}$ 上既約なら、$f$ は $\mathbb{Q}$ 上既約)
  - Proof (分解を還元すると次数が保たれる)
  - Example 8.4-4 ($x^3 + 3x^2 + 4x + 7$ を法 $2$ で還元して既約性を確かめる計算)
  - Remark (既約性判定のアルゴリズムと計算代数（A-8 計算代数）)

---

## Chapter 9: ネーター環
**テーマ:** イデアルの有限生成性

### §9.1 昇鎖条件（ACC）
**内容:** イデアルの昇順列が停止する条件の定式化

- **1. 昇鎖条件**
  - Definition 9.1-1 (昇鎖条件（ascending chain condition、ACC）)
  - Example 9.1-1 ($\mathbb{Z}$ の鎖 $(12) \subset (6) \subset (3)$ が停止すること；無限変数多項式環で $(x_1) \subset (x_1, x_2) \subset \cdots$ が停止しないことの確認)
  - Proposition 9.1-1 (ACC と極大条件（空でないイデアルの集合が極大元をもつ）は同値)
  - Proof (極大元のない集合から真に増大する列を作る)
  - Example 9.1-2 ($\mathbb{Z}$ の $(0)$ でない真のイデアルの集合の極大元が素数の生成するイデアルであることの確認)

- **2. 昇鎖条件を満たす環と満たさない環**
  - Proposition 9.1-2 (PID は ACC を満たす)
  - Proof (Lemma 7.3-1)
  - Example 9.1-3 ($C([0, 1])$ のイデアル $I_n = \{f \mid [0, 1/n] \text{ で } f = 0\}$ の鎖が停止しないことの確認)
  - Remark (降鎖条件とアルティン環；$\mathbb{Z}$ は降鎖条件を満たさない)

### §9.2 ネーター環の定義
**内容:** すべてのイデアルの有限生成性と昇鎖条件との同値性

- **1. ネーター環**
  - Definition 9.2-1 (ネーター環（Noetherian ring）：すべてのイデアルが有限生成な環)
  - Example 9.2-1 (体、PID、$\mathbb{Z}/n\mathbb{Z}$ がネーター環であることの確認)
  - Theorem 9.2-1 (ネーター環であること、ACC、極大条件は同値)
  - Proof (鎖の和集合の有限個の生成元)
  - Example 9.2-2 (無限変数多項式環がネーター環でないことの確認)

- **2. 剰余環と局所化**
  - Proposition 9.2-1 (ネーター環の剰余環はネーター環)
  - Proof (対応定理)
  - Example 9.2-3 ($\mathbb{Z}[x]/(x^2 + 1) \cong \mathbb{Z}[i]$ の確認)
  - Proposition 9.2-2 (ネーター環の局所化はネーター環)
  - Proof ($S^{-1}R$ のイデアル $J$ は $R$ のイデアル $J \cap R$ の局所化)
  - Example 9.2-4 ($\mathbb{Z}_{(p)}$ のイデアルが $(p^k)$ と $(0)$ であることの確認)
  - Remark (ネーター環の部分環はネーター環とは限らないこと)

### §9.3 ヒルベルトの基底定理
**内容:** ネーター環上の多項式環もネーター環であること

- **1. 基底定理**
  - Theorem 9.3-1 (ヒルベルトの基底定理：$R$ がネーター環なら $R[x]$ もネーター環)
  - Proof (最高次係数のイデアルの昇鎖を使う)
  - Example 9.3-1 ($\mathbb{Z}[x]$ のイデアル $(2x, x^2)$ の次数ごとの最高次係数のイデアルの計算)

- **2. 系と応用**
  - Corollary 9.3-1 ($R[x_1, \ldots, x_n]$ とその剰余環はネーター環)
  - Proof (帰納法と Proposition 9.2-1)
  - Example 9.3-2 ($\mathbb{Z}[x, y]/(xy - 1)$ がネーター環であることの確認)
  - Example 9.3-3 (無限個の多項式 $x^n(y - 1)$（$n \geq 1$）が生成するイデアルが $x(y - 1)$ で生成されることの確認)
  - Remark (ヒルベルトの不変式論とグレブナー基底（A-8 計算代数）)

---

## Chapter 10: 加群の基礎
**テーマ:** 環上の加群と、その基本的な構成

### §10.1 加群の定義と例
**内容:** 左加群の定義、ベクトル空間・アーベル群・イデアルの例

- **1. 加群の定義**
  - Definition 10.1-1 (左 $R$-加群（left $R$-module）)
  - Example 10.1-1 (体上のベクトル空間、アーベル群（$\mathbb{Z}$-加群）、イデアル、$R^n$ の確認)
  - Proposition 10.1-1 ($0m = 0$、$r0 = 0$、$(-r)m = -(rm)$)
  - Proof (分配法則と加法群の消去)
  - Example 10.1-2 ($\mathbb{Z}$-加群 $\mathbb{Z}/6\mathbb{Z}$ で $4 \cdot \bar{2} = \bar{2}$、$3 \cdot \bar{2} = \bar{0}$ の計算)

- **2. 線形変換と多項式環上の加群**
  - Proposition 10.1-2 ($k[x]$-加群と、$k$-ベクトル空間と線形変換の組が対応する)
  - Proof ($x \cdot v = T(v)$ と多項式環の普遍性)
  - Example 10.1-3 ($\mathbb{R}^2$ と回転行列から定まる $\mathbb{R}[x]$-加群で $(x^2 + 1) \cdot v = 0$ の計算)
  - Example 10.1-4 (剰余環 $R/I$ が $R$-加群になることの確認)
  - Remark (加群がベクトル空間とアーベル群を統一すること；右加群)

### §10.2 部分加群と商加群
**内容:** 部分加群、商加群、加群の準同型と準同型定理

- **1. 部分加群と準同型**
  - Definition 10.2-1 (部分加群（submodule）、生成された部分加群、巡回加群、有限生成加群)
  - Example 10.2-1 ($R$ の部分加群がイデアルであること；$T$-不変部分空間が $k[x]$-部分加群であることの確認)
  - Definition 10.2-2 ($R$-加群の準同型、核、像)
  - Example 10.2-2 ($\mathbb{Z}/6\mathbb{Z}$ から $\mathbb{Z}/4\mathbb{Z}$ への $\mathbb{Z}$-加群の準同型が 2 個であることの計算)
  - Proposition 10.2-1 (核と像は部分加群である)
  - Proof (定義から確かめる)

- **2. 商加群と準同型定理**
  - Proposition 10.2-2 (部分加群 $N$ による商加群 $M/N$ が定まる)
  - Proof (加法群の剰余群にスカラー倍が well-defined に入る)
  - Theorem 10.2-1 (準同型定理：$M/\ker f \cong \mathrm{Im}\, f$)
  - Proof (アーベル群の第一同型定理の写像がスカラー倍を保つ)
  - Example 10.2-3 ($\mathbb{Z}^2/\langle (2, 0), (0, 3) \rangle \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ の計算)
  - Proposition 10.2-3 (巡回加群 $Rm$ は $R/\mathrm{Ann}(m)$ と同型)
  - Proof ($r \mapsto rm$ に準同型定理を適用する)
  - Example 10.2-4 ($\mathbb{Z}/6\mathbb{Z}$ の元 $\bar{2}$ の零化イデアルが $3\mathbb{Z}$ であることの確認)
  - Remark (第二・第三同型定理と対応定理も加群で成り立つこと)

### §10.3 直和と自由加群
**内容:** 直和分解、自由加群と基底、ベクトル空間との違い

- **1. 直和**
  - Definition 10.3-1 (外部直和 $M \oplus N$ と内部直和)
  - Example 10.3-1 ($\mathbb{Z}/6\mathbb{Z} = \langle \bar{3} \rangle \oplus \langle \bar{2} \rangle$ の確認)
  - Proposition 10.3-1 ($N + L = M$、$N \cap L = 0$ なら $M \cong N \oplus L$)
  - Proof ($(n, l) \mapsto n + l$)
  - Example 10.3-2 ($\mathbb{Z} = 2\mathbb{Z} + 3\mathbb{Z}$ だが $2\mathbb{Z} \cap 3\mathbb{Z} \neq 0$ で直和でないことの確認)

- **2. 自由加群**
  - Definition 10.3-2 (一次独立、基底、自由加群（free module））
  - Example 10.3-3 ($R^n$ の標準基底；$\mathbb{Z}/2\mathbb{Z}$ と $\mathbb{Q}$ が自由 $\mathbb{Z}$-加群でないことの確認)
  - Proposition 10.3-2 (自由加群の普遍性と、任意の加群が自由加群の商であること)
  - Proof (基底の行き先で準同型を定める)
  - Theorem 10.3-1 (零環でない可換環 $R$ について $R^m \cong R^n$ なら $m = n$)
  - Proof (極大イデアル $M$ で割ってベクトル空間の次元を比べる)
  - Example 10.3-4 ($\mathbb{Z}^2$ の基底 $\{(2, 1), (1, 1)\}$ と、一次独立だが基底に延長できない $\{(2, 0)\}$ の比較)
  - Remark (自由加群の部分加群が自由とは限らないこと：$\mathbb{Z}[x]$ のイデアル $(2, x)$)

### §10.4 ネーター加群
**内容:** 昇鎖条件、ネーター環上の有限生成加群のネーター性

- **1. ネーター加群**
  - Definition 10.4-1 (ネーター加群：部分加群の昇鎖条件)
  - Example 10.4-1 ($\mathbb{Z}$ はネーター $\mathbb{Z}$-加群；$\mathbb{Q}$ は $\frac{1}{2}\mathbb{Z} \subset \frac{1}{4}\mathbb{Z} \subset \cdots$ によりネーターでないことの確認)
  - Proposition 10.4-1 (ネーター加群であることと、すべての部分加群が有限生成であることは同値)
  - Proof (Theorem 9.2-1 と同じ議論)
  - Example 10.4-2 ($\mathbb{Z}^2$ の部分加群 $\{(a, b) \mid a + b \text{ は偶数}\}$ が $(2, 0)$、$(1, 1)$ で生成されることの確認)

- **2. ネーター環上の有限生成加群**
  - Proposition 10.4-2 (部分加群 $N$ について、$M$ がネーターであることと $N$、$M/N$ がネーターであることは同値)
  - Proof (鎖を $N$ との共通部分と $M/N$ への像に分ける)
  - Theorem 10.4-1 (ネーター環上の有限生成加群はネーター加群であり、その部分加群は有限生成)
  - Proof ($R^n$ について帰納法、商加群は Proposition 10.4-2)
  - Example 10.4-3 (無限変数多項式環 $R$ では、有限生成加群 $R$ が有限生成でない部分加群をもつことの確認)
  - Remark (アルティン加群と組成列（3-8 群論II 第 6 章との類似）)

### §10.5 完全系列
**内容:** 短完全系列、分裂する条件

- **1. 完全系列**
  - Definition 10.5-1 (完全系列（exact sequence）と短完全系列)
  - Example 10.5-1 ($0 \to \mathbb{Z} \xrightarrow{\times n} \mathbb{Z} \to \mathbb{Z}/n\mathbb{Z} \to 0$ の確認)
  - Proposition 10.5-1 ($0 \to A \to B$ の完全性は単射、$B \to C \to 0$ は全射；短完全系列では $C \cong B/A$)
  - Proof (定義と準同型定理)
  - Example 10.5-2 ($0 \to \mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \to 0$ の確認)

- **2. 分裂**
  - Theorem 10.5-1 (分裂補題：レトラクション、切断、両立する直和分解の存在は同値)
  - Proof (切断の像と核で直和分解する)
  - Example 10.5-3 (Example 10.5-2 の系列が分裂しないことの確認)
  - Proposition 10.5-2 ($C$ が自由加群なら $0 \to A \to B \to C \to 0$ は分裂する)
  - Proof (基底の持ち上げで切断を作る)
  - Example 10.5-4 ($\mathbb{Z}^2 \to \mathbb{Z}$、$(a, b) \mapsto a + b$ の切断の構成)
  - Remark (群の拡大（3-8 群論II §4.4）との比較と、ホモロジー代数（5-13 ホモロジー代数）)

---

## Chapter 11: 単項イデアル整域上の有限生成加群
**テーマ:** スミス標準形、構造定理、アーベル群と線形変換への応用

### §11.1 有限生成加群と表示行列
**内容:** 生成元と関係による記述、表示行列

- **1. 生成元と関係**
  - Proposition 11.1-1 (有限生成加群は $R^n/K$ と同型であり、$R$ がネーター環なら $K$ も有限生成)
  - Proof (生成元の行き先で全射 $R^n \to M$ を作る；Theorem 10.4-1)
  - Definition 11.1-1 (表示行列（presentation matrix）：$M \cong R^n / AR^m$ となる $n \times m$ 行列 $A$)
  - Example 11.1-1 (生成元 $e_1, e_2$、関係 $2e_1 + 6e_2 = 0$、$4e_1 + 8e_2 = 0$ の $\mathbb{Z}$-加群の表示行列)

- **2. 表示行列の変形**
  - Proposition 11.1-2 (可逆行列 $P, Q$ について $R^n/AR^m \cong R^n/PAQR^m$)
  - Proof ($P$ 倍写像による同型)
  - Definition 11.1-2 (基本変形：行・列の入れ替え、単元倍、他の行・列の倍の加算)
  - Example 11.1-2 (Example 11.1-1 の表示行列の基本変形による簡約の計算)
  - Remark (表示行列はベクトル空間の場合の線形写像の行列表示の一般化であること)

### §11.2 スミス標準形
**内容:** PID 上の行列の基本変形とスミス標準形の存在

- **1. 存在**
  - Theorem 11.2-1 (スミス標準形：PID 上の行列 $A$ に対し可逆行列 $P, Q$ で $PAQ = \mathrm{diag}(d_1, \ldots, d_r, 0, \ldots)$、$d_1 \mid d_2 \mid \cdots \mid d_r$ となるものがある)
  - Proof (左上成分の $\delta$ または素因数の個数を減らす変形の繰り返し)
  - Example 11.2-1 ($\begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}$ のスミス標準形 $\mathrm{diag}(2, 4)$ の計算)

- **2. 一意性と計算**
  - Definition 11.2-1 (行列式因子 $D_k(A)$：$k$ 次小行列式全体の最大公約数)
  - Example 11.2-2 ($\begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}$ で $D_1 = 2$、$D_2 = 8$ の計算)
  - Proposition 11.2-1 ($D_k(PAQ) \sim D_k(A)$；したがって $d_k \sim D_k/D_{k-1}$ でスミス標準形は単元倍を除き一意)
  - Proof ($PA$ の小行列式は $A$ の小行列式の一次結合)
  - Example 11.2-3 ($\mathbb{Q}[x]$ 上の行列 $xI - A$ のスミス標準形の計算)
  - Remark (単因子（invariant factor）という名前と、計算機での計算)

### §11.3 構造定理
**内容:** PID 上の有限生成加群の構造定理、単因子版と素因子版

- **1. 単因子版**
  - Definition 11.3-1 (ねじれ元、ねじれ部分加群 $T(M)$、ねじれのない加群)
  - Example 11.3-1 ($\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$ のねじれ部分加群の確認)
  - Theorem 11.3-1 (構造定理（単因子版）：$M \cong R^r \oplus R/(d_1) \oplus \cdots \oplus R/(d_k)$、$d_1 \mid \cdots \mid d_k$ は単元でなく、$r$ と $(d_i)$ は一意)
  - Proof (スミス標準形から存在；一意性は素因子版から)
  - Example 11.3-2 (Example 11.1-1 の加群が $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}$ であることの確認)
  - Corollary 11.3-1 (有限生成でねじれのない加群は自由；$M \cong T(M) \oplus R^r$)
  - Proof (Theorem 11.3-1)

- **2. 素因子版**
  - Theorem 11.3-2 (構造定理（素因子版）：$M \cong R^r \oplus \bigoplus R/(p_i^{e_i})$ で、$r$ と $(p_i^{e_i})$ は並べ替えと同伴を除いて一意)
  - Proof (中国剰余定理で分解し、$p^j M/p^{j+1} M$ の次元で一意性を示す)
  - Example 11.3-3 ($\mathbb{Z}/12\mathbb{Z} \oplus \mathbb{Z}/18\mathbb{Z}$ の素因子 $4, 3, 2, 9$ と単因子 $6, 36$ の計算)
  - Remark (単因子と素因子の相互変換)

### §11.4 有限生成アーベル群の基本定理
**内容:** 構造定理の $\mathbb{Z}$ への応用

- **1. 基本定理**
  - Theorem 11.4-1 (有限生成アーベル群の基本定理)
  - Proof (Theorem 11.3-1、Theorem 11.3-2 を $R = \mathbb{Z}$ に適用する)
  - Example 11.4-1 (位数 72 のアーベル群が 6 種類であることの数え上げ)
  - Example 11.4-2 (関係 $2x + 4y = 0$、$6x + 8y = 0$ をもつアーベル群の決定)

- **2. 応用**
  - Corollary 11.4-1 (有限アーベル群は位数の任意の約数を位数とする部分群をもつ)
  - Proof (巡回群の直和の部分群を作る)
  - Corollary 11.4-2 (体の乗法群の有限部分群は巡回群である)
  - Proof ($x^m = 1$ の根の個数（Corollary 4.2-1）と基本定理)
  - Example 11.4-3 ($(\mathbb{Z}/7\mathbb{Z})^\times$ が $3$ で生成され、$(\mathbb{Z}/8\mathbb{Z})^\times$ が巡回群でないことの確認)
  - Remark (3-8 群論II §4.1 との関係と、有限生成でないアーベル群 $\mathbb{Q}$)

### §11.5 線形変換の標準形
**内容:** $k[x]$ 加群としての線形変換、ジョルダン標準形と有理標準形の導出

- **1. $k[x]$-加群としての線形変換**
  - Proposition 11.5-1 (行列 $A$ の定める $k[x]$-加群 $V_A$ は $xI - A$ を表示行列にもつ)
  - Proof (列が核に入ることと、商の次元の評価)
  - Example 11.5-1 ($A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ で $V_A \cong \mathbb{R}[x]/(x^2 + 1)$ の計算)
  - Definition 11.5-1 (不変因子とコンパニオン行列 $C(f)$)
  - Example 11.5-2 ($x^3 - 2x + 1$ のコンパニオン行列とその特性多項式の計算)

- **2. 有理標準形とジョルダン標準形**
  - Theorem 11.5-1 (有理標準形：$A$ は不変因子のコンパニオン行列の直和に相似で、相似であることと不変因子が一致することは同値)
  - Proof ($k[x]/(f)$ の基底 $1, x, \ldots$ と構造定理)
  - Theorem 11.5-2 (ジョルダン標準形：$k$ が代数閉体なら $A$ はジョルダン細胞の直和に相似)
  - Proof (素因子 $(x - \lambda)^e$ と基底 $(x - \lambda)^{e-1}, \ldots, 1$)
  - Example 11.5-3 ($A = \begin{pmatrix} 3 & 1 \\ -1 & 1 \end{pmatrix}$ の $xI - A$ のスミス標準形 $\mathrm{diag}(1, (x - 2)^2)$ とジョルダン標準形の計算)
  - Corollary 11.5-1 (ケーリー＝ハミルトンの定理：特性多項式は不変因子の積で、最小多項式は最後の不変因子)
  - Proof (コンパニオン行列の特性多項式)
  - Remark (2-1 線形代数学II のジョルダン標準形との比較)

---

## Chapter 12: 半単純環と中心的単純環
**テーマ:** 半単純性、ウェダーバーンの構造定理、ブラウアー群

### §12.1 単純加群と半単純加群
**内容:** 単純加群、半単純加群の特徴づけ、シューアの補題

- **1. 単純加群とシューアの補題**
  - Definition 12.1-1 (単純加群（simple module）)
  - Example 12.1-1 ($\mathbb{Z}/p\mathbb{Z}$ は単純 $\mathbb{Z}$-加群；$k^n$ は単純 $M_n(k)$-加群であることの確認)
  - Lemma 12.1-1 (シューアの補題：単純加群の間の準同型は $0$ か同型；単純加群の自己準同型環は斜体)
  - Proof (核と像が部分加群)
  - Example 12.1-2 ($k^n$ の $M_n(k)$-加群としての自己準同型がスカラー倍に限ることの計算)

- **2. 半単純加群**
  - Definition 12.1-2 (半単純加群（semisimple module）：単純加群の直和)
  - Example 12.1-3 ($\mathbb{Z}/6\mathbb{Z}$ は半単純、$\mathbb{Z}/4\mathbb{Z}$ は半単純でないことの確認)
  - Theorem 12.1-1 (単純加群の和であること、単純加群の直和であること、すべての部分加群が直和因子であることは同値)
  - Proof (ツォルンの補題で極大な直和をとる)
  - Corollary 12.1-1 (半単純加群の部分加群と商加群は半単純)
  - Proof (直和因子は商と同型)
  - Example 12.1-4 ($\mathbb{Z}$ は $2\mathbb{Z}$ が直和因子でないので半単純でないことの確認)
  - Remark (マシュケの定理（§12.5）との関係)

### §12.2 半単純環とウェダーバーンの構造定理
**内容:** アルティン＝ウェダーバーンの定理、行列環と可除環

- **1. 半単純環**
  - Definition 12.2-1 (半単純環（semisimple ring）：左正則加群 $R$ が半単純な環)
  - Example 12.2-1 (斜体 $D$ 上の行列環 $M_n(D)$ が列ベクトルの左イデアルの直和として半単純であることの確認)
  - Proposition 12.2-1 (半単純環上の左加群はすべて半単純)
  - Proof (自由加群の商は $R$ の写しの和)
  - Example 12.2-2 ($\mathbb{Z}/6\mathbb{Z}$-加群が半単純であることの確認)

- **2. アルティン＝ウェダーバーンの定理**
  - Lemma 12.2-1 ($\mathrm{End}_R(R) \cong R^{\mathrm{op}}$、$\mathrm{End}_R(L^n) \cong M_n(\mathrm{End}_R(L))$)
  - Proof (右からの積と、成分ごとの準同型の行列表示)
  - Theorem 12.2-1 (アルティン＝ウェダーバーンの定理：半単純環は斜体上の行列環の有限直積と同型)
  - Proof (単純加群の同型類ごとにまとめ、自己準同型環を計算する)
  - Example 12.2-3 ($\mathbb{Q}[x]/(x^3 - 1) \cong \mathbb{Q} \times \mathbb{Q}(\omega)$ の中国剰余定理による確認)
  - Example 12.2-4 (群環 $\mathbb{C}[S_3]$ が $\mathbb{C} \times \mathbb{C} \times M_2(\mathbb{C})$ と同型であることの次元の確認（§12.5）)
  - Remark (ウェダーバーン（1907 年）とアルティン（1927 年）の仕事)

### §12.3 中心的単純環
**内容:** 定義、四元数環などの例、スコレム＝ネーターの定理の主張

- **1. 定義と例**
  - Definition 12.3-1 (体 $k$ 上の多元環（$k$-代数）、単純環、中心的単純環（central simple algebra）)
  - Example 12.3-1 ($M_n(k)$ が中心的単純環であることを行列単位で確かめる計算)
  - Definition 12.3-2 (四元数環 $(a, b)_k$：$i^2 = a$、$j^2 = b$、$ij = -ji$)
  - Example 12.3-2 ($(-1, -1)_{\mathbb{R}} = \mathbb{H}$ と $(1, 1)_k \cong M_2(k)$ の計算)
  - Proposition 12.3-1 (標数 $2$ でない体上の四元数環は 4 次元の中心的単純環)
  - Proof (中心と両側イデアルを基底の元との交換子で調べる)

- **2. 構造とスコレム＝ネーターの定理**
  - Proposition 12.3-2 (中心的単純環は中心的斜体 $D$ 上の行列環 $M_n(D)$ と同型)
  - Proof (極小左イデアルの和が両側イデアルになることから半単純；Theorem 12.2-1)
  - Example 12.3-3 ($\mathbb{H}$ と $M_2(\mathbb{R})$ の比較)
  - Theorem 12.3-1 (スコレム＝ネーターの定理：中心的単純環の単純部分環の間の同型は内部自己同型で実現される（主張と概略）)
  - Proof (概略：テンソル積上の加群の一意性)
  - Example 12.3-4 ($M_n(k)$ の自己同型が共役で与えられること、$\mathbb{H}$ で $i$ を $j$ に送る共役の計算)
  - Remark (フロベニウスの定理：$\mathbb{R}$ 上の有限次元斜体は $\mathbb{R}$、$\mathbb{C}$、$\mathbb{H}$)

### §12.4 ブラウアー群
**内容:** 同値関係と群構造、$\mathbb{R}$ や有限体のブラウアー群

- **1. 同値関係と群構造**
  - Definition 12.4-1 (多元環のテンソル積 $A \otimes_k B$：基底の積で定める多元環)
  - Example 12.4-1 ($M_m(k) \otimes M_n(k) \cong M_{mn}(k)$ と $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \cong \mathbb{C} \times \mathbb{C}$ の確認)
  - Definition 12.4-2 (ブラウアー同値と、ブラウアー群 $\mathrm{Br}(k)$)
  - Example 12.4-2 ($M_n(k)$ が単位元のクラスに属すること；$M_2(\mathbb{H}) \sim \mathbb{H}$ の確認)
  - Theorem 12.4-1 ($\mathrm{Br}(k)$ はテンソル積で群になり、$[A]$ の逆元は $[A^{\mathrm{op}}]$)
  - Proof ($A \otimes A^{\mathrm{op}} \cong \mathrm{End}_k(A)$ の証明；中心的単純環のテンソル積が中心的単純であることは概略)

- **2. 計算例**
  - Proposition 12.4-1 (代数閉体 $k$ では $\mathrm{Br}(k) = 0$)
  - Proof (有限次元斜体の元 $d$ の生成する部分体は $k$)
  - Theorem 12.4-2 (ウェダーバーンの小定理：有限斜体は可換である；したがって有限体のブラウアー群は自明)
  - Proof (類等式と円分多項式による証明)
  - Example 12.4-3 ($\mathrm{Br}(\mathbb{R}) \cong \mathbb{Z}/2\mathbb{Z}$（フロベニウスの定理）と $\mathbb{H} \otimes \mathbb{H} \cong M_4(\mathbb{R})$ の次元の確認)
  - Remark (局所体のブラウアー群と類体論)

### §12.5 マシュケの定理
**内容:** 群環の半単純性、表現論I（4-15）への接続

- **1. 群環と表現**
  - Definition 12.5-1 (群環 $k[G]$)
  - Example 12.5-1 ($\mathrm{char}\, k \neq 2$ で $k[\mathbb{Z}/2\mathbb{Z}] \cong k \times k$ となることを冪等元 $(1 \pm g)/2$ で確かめる計算)
  - Proposition 12.5-1 ($k[G]$-加群と $G$ の $k$ 上の表現が対応する)
  - Proof (群環の普遍性)
  - Example 12.5-2 ($S_3$ の $k^3$ への置換表現と、不変部分空間 $\langle (1, 1, 1) \rangle$、和が $0$ の部分空間の確認)

- **2. マシュケの定理**
  - Theorem 12.5-1 (マシュケの定理：$\mathrm{char}\, k \nmid |G|$ なら $k[G]$ は半単純環)
  - Proof (射影の平均化で $G$-不変な補空間を作る)
  - Example 12.5-3 ($\mathbb{F}_2[\mathbb{Z}/2\mathbb{Z}]$ で $1 + g$ の生成する部分加群が直和因子でないことの確認)
  - Corollary 12.5-1 ($\mathbb{C}[G] \cong \prod M_{n_i}(\mathbb{C})$、$\sum n_i^2 = |G|$)
  - Proof (Theorem 12.2-1 と Proposition 12.4-1)
  - Example 12.5-4 ($S_3$ で $6 = 1 + 1 + 4$ となることの確認)
  - Remark (4-15 表現論I への接続)
