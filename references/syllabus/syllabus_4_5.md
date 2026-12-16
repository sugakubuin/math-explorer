# 4-5: 凸解析

**前提科目:** 2-1（線形代数学II）、2-2（微分積分学II）、3-3（測度論）

---

## Chapter 1: 凸集合の基本性質
**テーマ:** 定義と例・凸包と凸錐・カラテオドリの定理・相対的内部

### §1.1 凸集合の定義と例
**内容:** 線分条件による定義、半空間・球・多面体・錐などの例

- **1. 線分条件による定義**
  - Definition 1.1-1 (凸集合：集合 $C \subset \mathbb{R}^n$ が、任意の $x, y \in C$ と $t \in [0,1]$ に対して $(1-t)x + ty \in C$ を満たすとき、$C$ を凸集合（convex set）という。空集合も凸集合である)
  - Example 1.1-1 (球は凸、円周は凸でない：閉球 $B = \{x \mid \|x\| \le r\}$ は凸である。実際、$x, y \in B$ ならば三角不等式より $\|(1-t)x + ty\| \le (1-t)r + tr = r$ となる。一方、$\mathbb{R}^2$ の単位円周は凸でない。$(1,0)$ と $(-1,0)$ の中点は原点で、円周上にない)
  - Proposition 1.1-1 (凸性を保つ操作：(1) 凸集合の任意の族の共通部分は凸である。 (2) アフィン写像 $\Phi(x) = Ax + b$ による凸集合の像と逆像は凸である。 (3) $C, D$ が凸ならば、直積 $C \times D$ と、和 $C + D = \{x + y \mid x \in C, y \in D\}$ は凸である)
  - Proof ((1) 2点が共通部分に属すれば、線分は各集合に含まれる。 (2) $\Phi((1-t)x + ty) = (1-t)\Phi(x) + t\Phi(y)$ である。この等式から、像の2点を結ぶ線分は像に、逆像の2点を結ぶ線分は逆像に含まれる。 (3) 直積は成分ごとに定義を確かめればよい)
  - Proposition 1.1-2 (凸結合に関する閉性：$C$ が凸ならば、$C$ の有限個の点の凸結合はすべて $C$ に属する)
  - Proof (点の個数 $m$ に関する帰納法で示す。$m \le 2$ は定義である。$m$ 個の凸結合で $\lambda_m < 1$ のとき、 $\sum_{i=1}^m \lambda_i x_i = (1-\lambda_m)\,y + \lambda_m x_m$ と書ける)

- **2. 半空間と多面体**
  - Definition 1.1-2 (超平面・半空間・多面体：$a \ne 0$ と $\beta \in \mathbb{R}$ に対し、$\{x \mid \langle a, x\rangle = \beta\}$ を超平面（hyperplane）、$\{x \mid \langle a, x\rangle \le \beta\}$ を閉半空間（half-space）という。有限個の閉半空間の共通部分を多面体（polyhedron）、または凸多面体という)
  - Example 1.1-2 (三角形と単体：$x_1 \ge 0$、$x_2 \ge 0$、$x_1 + x_2 \le 1$ は、$\mathbb{R}^2$ の三角形を定める多面体である。一般に $\Delta_n = \Bigl\{x \in \mathbb{R}^n \Bigm| x_i \ge 0,\ \sum x_i = 1\Bigr\}$ を確率単体（probability simplex）という。等式は2つの不等式で表せるので、これも多面体である)

- **3. 錐と凸錐**
  - Definition 1.1-3 (錐・凸錐：空でない集合 $K \subset \mathbb{R}^n$ が、任意の $x \in K$ と $\lambda \ge 0$ に対して $\lambda x \in K$ を満たすとき、$K$ を錐（cone）という。凸な錐を凸錐（convex cone）という)
  - Example 1.1-3 (代表的な凸錐：非負象限 $\mathbb{R}^n_+ = \{x \mid x_i \ge 0\}$ は凸錐である。2次錐（second-order cone） $\{(x, t) \in \mathbb{R}^{n} \times \mathbb{R} \mid \|x\| \le t\}$ も凸錐である。また、実対称行列の空間で半正定値行列の全体は、$\langle Xv, v\rangle \ge 0$ が非負係数の和で保たれるので凸錐である。一方、$\mathbb{R}^2$ の2本の座標軸の和集合は、錐だが凸でない)
  - Proposition 1.1-3 (凸錐の特徴づけ：錐 $K$ が凸であることと、$K + K \subset K$ であることは同値である)
  - Proof ($K$ が凸ならば、$x, y \in K$ に対し $x + y = 2\cdot\frac{x+y}{2}$ は $K$ に属する。逆に $K + K \subset K$ ならば、$(1-t)x$ と $ty$ は錐の性質より $K$ に属するので、その和も $K$ に属する)
  - Remark (凸性が効く理由：凸集合では、2点を結ぶ線分に沿って移動しても集合から出ません。そのため、ある点がそれ以上改善できるかどうかを、近くの点を調べるだけで判定できます。最適化で「凸問題は解きやすい」と言われるのは、この性質があるからです)

### §1.2 凸包と凸錐
**内容:** 凸包の定義と最小性、凸錐の定義と極錐の概念

- **1. 凸包**
  - Definition 1.2-1 (凸包：集合 $S \subset \mathbb{R}^n$ を含むすべての凸集合の共通部分を、$S$ の凸包（convex hull）といい、$\mathrm{conv}\,S$ または $\mathrm{co}\,S$ と書く)
  - Example 1.2-1 (3点と円周の凸包：同一直線上にない3点の凸包は、それらを頂点とする三角形（内部を含む）である。$\mathbb{R}^2$ の単位円周の凸包は、閉単位円板である)
  - Theorem 1.2-1 (凸包の表示：$\mathrm{conv}\,S$ は、$S$ の有限個の点の凸結合の全体に一致する)
  - Proof (右辺の集合を $T$ とする。$\mathrm{conv}\,S$ は $S$ を含む凸集合なので、Proposition 1.1-2 より $T \subset \mathrm{conv}\,S$ である。逆に $T$ は $S$ を含む。さらに $T$ は凸である)

- **2. 凸錐包**
  - Definition 1.2-2 (凸錐包・有限生成錐：$S$ の有限個の点の非負係数の線形結合 $\displaystyle \sum \lambda_i x_i$（$\lambda_i \ge 0$）の全体を、$S$ の凸錐包（conic hull）といい、$\mathrm{cone}\,S$ と書く。空の和は $0$ とする。有限集合の凸錐包を有限生成錐（finitely generated cone）という)
  - Example 1.2-2 (平面の有限生成錐：$\mathrm{cone}\{(1,0), (1,1)\}$ は、$0 \le x_2 \le x_1$ で表される扇形である。$\mathrm{cone}\{(1,0), (-1,0), (0,1)\}$ は上半平面になる)

- **3. 極錐**
  - Definition 1.2-3 (極錐：錐 $K \subset \mathbb{R}^n$ に対し $K^\circ = \{y \mid \langle y, x\rangle \le 0 \ (x \in K)\}$ を $K$ の極錐（polar cone）という。$K^* = -K^\circ$ を双対錐（dual cone）という)
  - Example 1.2-3 (象限と部分空間：$(\mathbb{R}^n_+)^\circ$ は非正象限 $-\mathbb{R}^n_+$ である。実際 $y_i \le 0$ ならば条件が成り立ち、逆に $x = e_i$ を代入すると $y_i \le 0$ を得る。また部分空間 $V$ では、$x$ と $-x$ がともに $V$ に属するので $V^\circ = V^\perp$（直交補空間）となる)
  - Proposition 1.2-1 (極錐の基本性質：錐 $K, L$ に対し次が成り立つ。 (1) $K^\circ$ は閉凸錐である。 (2) $K \subset L$ ならば $L^\circ \subset K^\circ$ である。 (3) $K \subset K^{\circ\circ}$ である。 (4) 集合 $S$ に対し、次が成り立つ。 $(\mathrm{cone}\,S)^\circ = \{y \mid \langle y, x\rangle \le 0 \ (x \in S)\}$)
  - Proof ((1) $K^\circ$ は、原点を境界にもつ閉半空間 $\{y \mid \langle y, x\rangle \le 0\}$（$x = 0$ のときは全空間）の共通部分で、各集合は閉凸錐である。 (2) 条件を課す点が増えると、満たす $y$ は減る)
  - Remark (双対性という考え方：集合を「含まれる点」で表す代わりに、「満たすべき不等式」で表すことができます。凸包は点による表示、極錐は不等式による表示です。この2つを行き来する双対性は、本書の最後まで繰り返し現れる主題です)

### §1.3 カラテオドリ・ラドン・ヘリーの定理
**内容:** 凸包の点を表すのに必要な点の個数、ラドン分割、凸集合族の共通部分に関するヘリーの定理

- **1. カラテオドリの定理**
  - Theorem 1.3-1 (錐のカラテオドリの定理：$x \in \mathrm{cone}\,S$ は、$S$ の1次独立な有限個の点の非負係数の結合で表せる。とくに、点の個数は $n$ 以下にできる)
  - Proof ($\displaystyle x = \sum_{i=1}^m \lambda_i x_i$（$\lambda_i > 0$）を、点の個数 $m$ が最小の表示とする)
  - Theorem 1.3-2 (カラテオドリの定理：$x \in \mathrm{conv}\,S$ は、$S$ の $n+1$ 個以下の点の凸結合で表せる)
  - Proof ($S' = \{(s, 1) \mid s \in S\} \subset \mathbb{R}^{n+1}$ とする。Theorem 1.2-1 より $(x, 1) \in \mathrm{cone}\,S'$ である)
  - Example 1.3-1 (正方形の中の点：正方形の4頂点 $(\pm1, \pm1)$ の凸包の点は、3頂点の凸結合で表せる。たとえば $(0, 1/2)$ は、$(1,1)$、$(-1,1)$、$(1,-1)$ に係数 $1/4$、$1/2$、$1/4$ を与えた結合である)
  - Corollary 1.3-1 (コンパクト集合の凸包：$S \subset \mathbb{R}^n$ がコンパクトならば、$\mathrm{conv}\,S$ もコンパクトである)
  - Proof (Theorem 1.3-2 より、$\mathrm{conv}\,S$ は、連続写像 $\displaystyle (\lambda, x_1, \ldots, x_{n+1}) \mapsto \sum\lambda_i x_i$ による $\Delta_{n+1} \times S^{n+1}$ の像である)

- **2. ラドンの定理とヘリーの定理**
  - Theorem 1.3-3 (ラドンの定理：$\mathbb{R}^n$ の $m \ge n+2$ 個の点は、凸包が交わる2つの組に分割できる)
  - Proof ($n+1$ 個の未知数より多い $m$ 個のベクトル $(x_i, 1) \in \mathbb{R}^{n+1}$ は1次従属である。よって、すべては $0$ でない $\mu_i$ で $\displaystyle \sum\mu_i x_i = 0$、$\displaystyle \sum \mu_i = 0$ となる)
  - Example 1.3-2 (平面の4点：平面の4点は、1点が他の3点の三角形に含まれるか、4点が凸四角形をなして2本の対角線が交わるかである。同一直線上にある場合も含めて、いずれも2組の凸包が交わる)
  - Theorem 1.3-4 (ヘリーの定理：$C_1, \ldots, C_m$（$m \ge n+1$）を $\mathbb{R}^n$ の凸集合とする。どの $n+1$ 個も共通点をもつならば、$m$ 個すべてが共通点をもつ)
  - Proof ($m$ に関する帰納法で示す。$m = n+1$ は仮定そのものである。$m \ge n+2$ とする。帰納法の仮定より、$C_i$ を除いた $m-1$ 個は共通点 $x_i$ をもつ。Theorem 1.3-3 により、$x_1, \ldots, x_m$ は凸包が点 $z$ で交わる2組 $I, J$ に分かれる)
  - Corollary 1.3-2 (無限族のヘリーの定理：$\mathbb{R}^n$ のコンパクト凸集合の族（$n+1$ 個以上）で、どの $n+1$ 個も共通点をもつならば、族全体が共通点をもつ)
  - Proof (Theorem 1.3-4 より、任意の有限個は共通点をもつ。コンパクト集合の閉部分集合の族が有限交叉性をもてば、全体の共通部分は空でない（位相空間論）)
  - Remark (組合せ的な凸幾何：カラテオドリ、ラドン、ヘリーの3定理は、いずれも次元 $n$ だけで決まる個数が現れます。これらは離散幾何や計算幾何の出発点で、色つき版やトヴェルベリの定理など、多くの一般化が研究されています)

### §1.4 凸集合の位相的性質
**内容:** 内部・閉包・相対的内部の関係、凸集合の連結性

- **1. 閉包と内部**
  - Lemma 1.4-1 (線分の原理：$C$ を凸集合、$x \in \mathrm{int}\,C$、$y \in \overline{C}$ とする。このとき $0 \le t < 1$ に対して $(1-t)x + ty \in \mathrm{int}\,C$ である)
  - Proof (中心 $x$、半径 $r$ の開球が $C$ に含まれるとする。$z = (1-t)x + ty$ とおく。$y \in \overline{C}$ より、$\|y' - y\|$ がいくらでも小さい $y' \in C$ がある)
  - Proposition 1.4-1 (閉包と内部の凸性：凸集合 $C$ の閉包と内部は凸である。また凸集合は弧状連結である)
  - Proof ($x, y \in \overline{C}$ に対し $x_k \to x$、$y_k \to y$ となる点列を $C$ にとると、$(1-t)x_k + ty_k$ は $C$ の点で $(1-t)x + ty$ に収束する。内部の凸性は Lemma 1.4-1 から従う。弧状連結性は、線分が2点を結ぶ道であることによる)

- **2. アフィン包と相対的内部**
  - Definition 1.4-1 (アフィン集合・アフィン包・次元：任意の $x, y \in M$ と任意の $t \in \mathbb{R}$ で $(1-t)x + ty \in M$ となる集合 $M$ をアフィン集合（affine set）という。空でないアフィン集合は、部分空間 $V$ により $M = a + V$ と書ける。$S$ を含む最小のアフィン集合をアフィン包（affine hull）といい $\mathrm{aff}\,S$ と書く。凸集合 $C \ne \emptyset$ の次元 $\dim C$ は、$\mathrm{aff}\,C = a + V$ の $\dim V$ とする)
  - Example 1.4-1 (空間内の三角形：$\Delta_3 \subset \mathbb{R}^3$ のアフィン包は平面 $x_1 + x_2 + x_3 = 1$ で、$\dim\Delta_3 = 2$ である。1点の次元は $0$、線分の次元は $1$ である)
  - Definition 1.4-2 (相対的内部：凸集合 $C$ に対し、点 $x \in C$ のある近傍 $U$ で $U \cap \mathrm{aff}\,C \subset C$ となるものがあるとき、$x$ を相対的内点という。その全体を相対的内部（relative interior）といい $\mathrm{ri}\,C$ と書く)
  - Example 1.4-2 (線分の相対的内部：$\mathbb{R}^2$ の線分 $[0,1] \times \{0\}$ の内部は空だが、$\mathrm{ri}$ は $(0,1) \times \{0\}$ である。1点集合では $\mathrm{ri}\,\{a\} = \{a\}$ となる。アフィン集合 $M$ では $\mathrm{ri}\,M = M$ である)
  - Theorem 1.4-1 (相対的内部の非空性：空でない凸集合 $C$ の相対的内部は空でない)
  - Proof ($d = \dim C$ とする。$C$ の中に、アフィン独立（差 $x_i - x_0$ が1次独立）な点 $x_0, \ldots, x_d$ がとれる。これより多くとれなければ、$C$ の全点がそれらのアフィン包に入るからである)
  - Corollary 1.4-1 (相対的内部の性質：空でない凸集合 $C$ に対し次が成り立つ。 (1) $x \in \mathrm{ri}\,C$、$y \in \overline{C}$、$0 \le t < 1$ ならば $(1-t)x + ty \in \mathrm{ri}\,C$ である。 (2) $\overline{\mathrm{ri}\,C} = \overline{C}$ である。 (3) $\mathrm{ri}\,\overline{C} = \mathrm{ri}\,C$ である)
  - Proof ((1) $\mathrm{aff}\,C$ は閉なので $\overline{C} \subset \mathrm{aff}\,C$ であり、$\mathrm{aff}\,C$ の中で Lemma 1.4-1 を使う)

- **3. 相対的内部の計算規則**
  - Theorem 1.4-2 (延長による判定：$C$ を空でない凸集合とする。$x \in C$ が $\mathrm{ri}\,C$ に属することと、任意の $y \in C$ に対し、ある $\mu > 1$ で $(1-\mu)y + \mu x \in C$ となることは同値である)
  - Proof ($x \in \mathrm{ri}\,C$ ならば、$\mu$ が $1$ に近いとき $(1-\mu)y + \mu x$ は $\mathrm{aff}\,C$ 内で $x$ に近いので $C$ に属する。逆に条件を仮定し、$y \in \mathrm{ri}\,C$ をとる（Theorem 1.4-1）)
  - Theorem 1.4-3 (線形な操作と相対的内部：$C, D$ を空でない凸集合、$A$ を行列とする。 (1) $\mathrm{ri}(AC) = A(\mathrm{ri}\,C)$ である。 (2) $\mathrm{ri}(C \times D) = \mathrm{ri}\,C \times \mathrm{ri}\,D$ である。 (3) $\mathrm{ri}(C - D) = \mathrm{ri}\,C - \mathrm{ri}\,D$ である)
  - Proof ((1) 連続性と Corollary 1.4-1 (2) より $AC \subset A\overline{C} \subset \overline{A(\mathrm{ri}\,C)}$ なので、$AC$ と $A(\mathrm{ri}\,C)$ の閉包は一致する)
  - Theorem 1.4-4 (共通部分と逆像：(1) 凸集合 $C, D$ が $\mathrm{ri}\,C \cap \mathrm{ri}\,D \ne \emptyset$ を満たすならば、次が成り立つ。 $\mathrm{ri}(C \cap D) = \mathrm{ri}\,C \cap \mathrm{ri}\,D$ (2) アフィン写像 $\Phi$ が $\Phi^{-1}(\mathrm{ri}\,C) \ne \emptyset$ を満たすならば、次が成り立つ。 $\mathrm{ri}\,\Phi^{-1}(C) = \Phi^{-1}(\mathrm{ri}\,C)$)
  - Proof ((1) $x \in \mathrm{ri}\,C \cap \mathrm{ri}\,D$ をとる。$y \in \overline{C} \cap \overline{D}$ は、Corollary 1.4-1 (1) より $\mathrm{ri}\,C \cap \mathrm{ri}\,D$ の点の極限である)
  - Remark (交わりの条件を外すと：区間 $[0,1]$ と $[1,2]$ の共通部分は1点 $\{1\}$ で、その相対的内部は $\{1\}$ です。一方、2つの相対的内部は交わりません。後で現れる「制約想定」は、このような接し方を排除するための条件です)

---

## Chapter 2: 射影・分離定理と凸集合の表現
**テーマ:** 射影定理・分離定理・ファルカスの補題・端点表示・支持関数

### §2.1 射影定理（凸集合版）
**内容:** 閉凸集合への最近傍点の存在・一意性、射影の非拡大性

- **1. 最近傍点の存在と一意性**
  - Theorem 2.1-1 (射影定理：$C \subset \mathbb{R}^n$ を空でない閉凸集合、$x \in \mathbb{R}^n$ とする。$\|x - p\| = \inf_{y\in C}\|x - y\|$ を満たす $p \in C$ がただ1つ存在する)
  - Proof ($y_0 \in C$ をとる。$\|x - y\| \le \|x - y_0\|$ を満たす $y \in C$ の全体は、空でない有界閉集合である。連続関数 $y \mapsto \|x - y\|$ はそこで最小値をとり、それが $C$ 全体での最小値になる。一意性を示す。$p, q$ がともに最小値 $d$ を与えるとする)
  - Definition 2.1-1 (射影：Theorem 2.1-1 の点 $p$ を $x$ の $C$ への射影（projection）といい、$P_C(x)$ と書く。距離 $d_C(x) = \|x - P_C(x)\|$ を距離関数（distance function）という)
  - Example 2.1-1 (球と箱への射影：閉球 $\{y \mid \|y\| \le r\}$ では、$\|x\| \le r$ のとき $P_C(x) = x$、それ以外では $P_C(x) = rx/\|x\|$ である。箱 $[0,1]^n$ では、各成分を $[0,1]$ に切り詰めた点 $\min(\max(x_i, 0), 1)$ になる。後者は、$\displaystyle \|x - y\|^2 = \sum(x_i - y_i)^2$ を成分ごとに最小化すればわかる)

- **2. 変分不等式による特徴づけ**
  - Theorem 2.1-2 (射影の特徴づけ：$p \in C$ が $P_C(x)$ であることは、次の不等式がすべての $y \in C$ で成り立つことと同値である。 $\langle x - p, y - p\rangle \le 0$)
  - Proof ($p = P_C(x)$ とする)
  - Example 2.1-2 (半空間への射影：$H = \{y \mid \langle a, y\rangle \le \beta\}$ とする。$\langle a, x\rangle > \beta$ ならば $P_H(x) = x - \frac{\langle a, x\rangle - \beta}{\|a\|^2}\,a$ である。右辺を $p$ とすると $\langle a, p\rangle = \beta$ で、$y \in H$ に対し $x - p$ は $a$ の正の定数倍なので $\langle x - p, y - p\rangle \le 0$ となる)

- **3. 射影の非拡大性**
  - Theorem 2.1-3 (射影の非拡大性：任意の $x, y$ に対して、次の不等式が成り立つ。 $\|P_C x - P_C y\|^2 \quad \le \langle x - y, P_C x - P_C y\rangle$ とくに $\|P_C x - P_C y\| \le \|x - y\|$ である)
  - Proof ($p = P_C x$、$q = P_C y$ とする。Theorem 2.1-2 より $\langle x - p, q - p\rangle \le 0$ と $\langle y - q, p - q\rangle \le 0$ が成り立つ)
  - Remark (射影が使えるアルゴリズム：射影が簡単に計算できる集合は、最適化で重宝されます。制約つき問題では、勾配の方向に進んでから制約集合へ射影する、という反復が基本になります。2つの凸集合の共通点を探すには、それぞれへの射影を交互に繰り返す方法があります)

### §2.2 分離定理
**内容:** 超平面分離定理・支持超平面定理の証明と幾何的意味

- **1. 点と閉凸集合の分離**
  - Theorem 2.2-1 (点の強分離：$C$ を空でない閉凸集合、$x \notin C$ とする。このとき $a \ne 0$ で $\sup_{y \in C}\langle a, y\rangle < \langle a, x\rangle$ を満たすものが存在する)
  - Proof ($p = P_C x$、$a = x - p \ne 0$ とする。Theorem 2.1-2 より、$y \in C$ に対し $\langle a, y\rangle \le \langle a, p\rangle$ である)
  - Corollary 2.2-1 (半空間の共通部分：閉凸集合 $C \ne \mathbb{R}^n$ は、$C$ を含むすべての閉半空間の共通部分である)
  - Proof (共通部分は $C$ を含む。$x \notin C$ ならば、Theorem 2.2-1 の $a$ と $\displaystyle \beta = \sup_C\langle a, y\rangle$ が定める半空間は、$C$ を含み $x$ を含まない)
  - Definition 2.2-1 (支持超平面：$a \ne 0$ と $x_0 \in \overline{C}$ が、すべての $y \in C$ で $\langle a, y\rangle \le \langle a, x_0\rangle$ を満たすとき、超平面 $\{y \mid \langle a, y\rangle = \langle a, x_0\rangle\}$ を $x_0$ における $C$ の支持超平面（supporting hyperplane）という)
  - Example 2.2-1 (円板と正方形：単位円板の境界点 $x_0$ では、接線 $\langle x_0, y\rangle = 1$ がただ1つの支持超平面である。正方形の頂点では、支持超平面は無数にある)

- **2. 固有分離**
  - Definition 2.2-2 (分離と固有分離：空でない凸集合 $C, D$ に対し、$a \ne 0$ が $\sup_{x\in C}\langle a, x\rangle \le \inf_{y\in D}\langle a, y\rangle$ を満たすとき、$a$ は $C$ と $D$ を分離する（separate）という。さらに $\displaystyle \inf_{C}\langle a, x\rangle < \sup_{D}\langle a, y\rangle$ が成り立つとき、固有分離（proper separation）という)
  - Example 2.2-2 (固有でない分離：$\mathbb{R}^2$ で $C = [0,1]\times\{0\}$、$D = [2,3]\times\{0\}$ とする。$a = (0,1)$ は分離するが、両集合が超平面上にあるので固有でない。$a = (1,0)$ は固有分離を与える)
  - Lemma 2.2-1 (原点の分離：$E$ を空でない凸集合で $0 \notin \mathrm{ri}\,E$ とする。このとき $a \ne 0$ で、すべての $x \in E$ で $\langle a, x\rangle \le 0$、ある $x \in E$ で $\langle a, x\rangle < 0$ となるものがある)
  - Proof ($0 \notin \mathrm{aff}\,E$ の場合、$p = P_{\mathrm{aff}E}(0) \ne 0$ とすると、$x \in \mathrm{aff}\,E$ で $\langle p, x\rangle = \|p\|^2 > 0$ なので $a = -p$ でよい)
  - Theorem 2.2-2 (固有分離定理：空でない凸集合 $C, D$ が $\mathrm{ri}\,C \cap \mathrm{ri}\,D = \emptyset$ を満たすならば、$C$ と $D$ は固有分離できる)
  - Proof ($E = C - D$ とする。Theorem 1.4-3 (3) より $\mathrm{ri}\,E = \mathrm{ri}\,C - \mathrm{ri}\,D$ なので、仮定は $0 \notin \mathrm{ri}\,E$ を意味する)
  - Corollary 2.2-2 (支持超平面定理：凸集合 $C$ の点 $x_0$（$\overline{C}$ の点でもよい）が $\mathrm{int}\,C$ に属さないならば、$x_0$ における支持超平面が存在する)
  - Proof ($\mathrm{int}\,C \ne \emptyset$ ならば $\mathrm{ri}\,C = \mathrm{int}\,C$ なので、$C$ と $\{x_0\}$ に Theorem 2.2-2 を使う)

- **3. 双極定理**
  - Theorem 2.2-3 (双極定理：凸錐 $K$ に対し、次が成り立つ。 $K^{\circ\circ} = \overline{K}$)
  - Proof ($K^{\circ\circ}$ は閉で $K$ を含むので $\overline{K} \subset K^{\circ\circ}$ である。$x \notin \overline{K}$ とする)
  - Remark (ハーン＝バナッハの定理：分離定理は、無限次元ではハーン＝バナッハの定理の幾何学的な形になります。関数解析で扱う内容です。無限次元では、開集合の存在などの追加の仮定が必要になり、有限次元の相対的内部のような便利な概念がそのまま使えません)

### §2.3 ファルカスの補題
**内容:** 有限生成錐の閉性、線形不等式系の二者択一定理と線形計画の双対性への接続

- **1. 有限生成錐の閉性**
  - Lemma 2.3-1 (有限生成錐の閉性：有限生成錐 $\mathrm{cone}\{a_1, \ldots, a_m\}$ は閉集合である)
  - Proof (Theorem 1.3-1 より、この錐は、1次独立な部分集合 $J \subset \{a_i\}$ の凸錐包の和集合で、そのような $J$ は有限個である)

- **2. ファルカスの補題**
  - Theorem 2.3-1 (ファルカスの補題：$A$ を $k \times m$ 行列、$b \in \mathbb{R}^k$ とする。次の2つのうち、ちょうど一方が成り立つ。 (1) $Ax = b$、$x \ge 0$ を満たす $x$ がある。 (2) $A^\top y \le 0$、$\langle b, y\rangle > 0$ を満たす $y$ がある)
  - Proof (両方が成り立つとすると、$\langle b, y\rangle = \langle x, A^\top y\rangle \le 0$ となって矛盾する。(1) が成り立たないとする。$K = \{Ax \mid x \ge 0\}$ は Lemma 2.3-1 より閉凸錐で、$b \notin K$ である)
  - Example 2.3-1 (解がない証拠：$x_1 + x_2 = -1$、$x \ge 0$ は解をもたない。このとき $y = -1$ とすると、$A^\top y = (-1,-1) \le 0$ で $by = 1 > 0$ となる。(2) の $y$ は、方程式を何倍かして足すと矛盾が現れることを示している)
  - Corollary 2.3-1 (多面錐の極：$a_1, \ldots, a_m \in \mathbb{R}^n$ に対し $L = \{x \mid \langle a_i, x\rangle \le 0\}$ とすると、次が成り立つ。 $L^\circ = \mathrm{cone}\{a_1, \ldots, a_m\}$)
  - Proof ($K = \mathrm{cone}\{a_i\}$ とすると、Proposition 1.2-1 (4) より $K^\circ = L$ である。Theorem 2.2-3 と Lemma 2.3-1 より $L^\circ = K^{\circ\circ} = K$ である)

- **3. 線形計画の双対性**
  - Definition 2.3-1 (主問題と双対問題：$A$ を $m \times n$ 行列、$b \in \mathbb{R}^m$、$c \in \mathbb{R}^n$ とする。次の問題を主問題という。 $\max\ \langle c, x\rangle \quad (Ax \le b)$ 次の問題を、その双対問題（dual problem）という。 $\min\ \langle b, y\rangle \quad (A^\top y = c,\ y \ge 0)$ 制約を満たす点を実行可能解という)
  - Example 2.3-2 (2変数の例：$x_1 \le 2$、$x_2 \le 3$、$x_1 + x_2 \le 4$ のもとで $x_1 + 2x_2$ を最大化する。双対は $2y_1 + 3y_2 + 4y_3$ の最小化で、制約は $y_1 + y_3 = 1$、$y_2 + y_3 = 2$、$y \ge 0$ である。$x = (1,3)$ と $y = (0,1,1)$ は実行可能で、値はともに $7$ である)
  - Theorem 2.3-2 (線形計画の強双対定理：主問題が実行可能で、目的関数が上に有界ならば、双対問題は最適解をもち、2つの最適値は一致する)
  - Proof (主問題の上限を $v$ とする。弱双対性より、$A^\top y = c$、$y \ge 0$、$\langle b, y\rangle \le v$ を満たす $y$ を見つければよい)
  - Remark (影の価格：双対変数 $y_i$ は、制約の右辺 $b_i$ を1単位ゆるめたときの最適値の増分の見積りと解釈できます。経済学では影の価格（shadow price）と呼ばれます。この見方は、Chapter 6 で一般の凸問題に広がります)

### §2.4 端点とミンコフスキー＝ワイルの定理
**内容:** 端点・面の定義、コンパクト凸集合の端点表示、多面体の二つの表示の同値性

- **1. 端点と面**
  - Definition 2.4-1 (端点・面：凸集合 $C$ の点 $x$ が、$x = (y+z)/2$、$y, z \in C$ ならば $y = z = x$ を満たすとき、$x$ を端点（extreme point）という。凸部分集合 $F \subset C$ が、「$C$ の2点を結ぶ開線分が $F$ と交われば、その2点は $F$ に属する」を満たすとき、$F$ を $C$ の面（face）という。端点の全体を $\mathrm{ext}\,C$ と書く)
  - Example 2.4-1 (正方形と円板：正方形の端点は4つの頂点で、面は、空集合、頂点、辺、正方形全体である。閉円板の端点は円周上のすべての点である。開円板や半空間には端点がない)
  - Theorem 2.4-1 (ミンコフスキーの定理：コンパクト凸集合 $C$ は、その端点の凸包に一致する。 $C = \mathrm{conv}(\mathrm{ext}\,C)$)
  - Proof ($\dim C$ に関する帰納法で示す。次元が $0$ ならば明らかである。$x \in C \setminus \mathrm{ri}\,C$ とする。$\mathrm{aff}\,C$ の中で Corollary 2.2-2 を使うと、$x$ を通り $C$ を含まない支持超平面がある)

- **2. 多面体の端点**
  - Proposition 2.4-1 (多面体の端点の判定：$P = \{x \mid \langle a_i, x\rangle \le b_i\ (i \le m)\}$ の点 $x$ が端点であることは、有効な制約の $a_i$ が $\mathbb{R}^n$ を張ることと同値である。とくに端点は有限個である)
  - Proof (有効な $a_i$ が $\mathbb{R}^n$ を張らないとする。それらすべてに直交する $d \ne 0$ があり、小さい $\varepsilon > 0$ で $x \pm \varepsilon d \in P$ となるので、$x$ は端点でない。逆に張るとする)
  - Example 2.4-2 (単体の端点：確率単体 $\Delta_n$ の端点は、単位ベクトル $e_1, \ldots, e_n$ である。端点では、$\displaystyle \sum x_i = 1$ と合わせて $n$ 個の1次独立な制約が有効になる必要があり、$n-1$ 個の成分が $0$ になるからである)

- **3. ミンコフスキー＝ワイルの定理**
  - Lemma 2.4-1 (フーリエ＝モツキンの消去法：多面体の、座標を落とす射影による像は多面体である)
  - Proof (変数 $(x, t) \in \mathbb{R}^k \times \mathbb{R}$ の不等式系から $t$ を消去できればよい。不等式を $t$ の係数の符号で分け、$t \le u_i(x)$、$t \ge l_j(x)$、$t$ を含まないもの、の形にする（$u_i, l_j$ は1次式）)
  - Theorem 2.4-2 (ミンコフスキー＝ワイルの定理：集合 $P \subset \mathbb{R}^n$ について、次は同値である。 (1) $P$ は多面体である。 (2) 有限集合 $V, R$ により、次のように書ける。 $P = \mathrm{conv}\,V + \mathrm{cone}\,R$)
  - Proof ((2)$\Rightarrow$(1): $\displaystyle x = \sum\lambda_i v_i + \sum\mu_j r_j$、$\lambda, \mu \ge 0$、$\displaystyle \sum\lambda_i = 1$ は、$(x, \lambda, \mu)$ の多面体を定める)
  - Corollary 2.4-1 (有界な多面体：有界な多面体は、有限個の端点の凸包である。逆に有限個の点の凸包は多面体である)
  - Proof (有界な多面体はコンパクト凸集合なので、Theorem 2.4-1 と Proposition 2.4-1 より、有限個の端点の凸包である。逆は Theorem 2.4-2 で $R = \emptyset$ とした場合である)
  - Remark (線形計画は頂点を調べればよい：コンパクトな多面体上の1次関数は、Corollary 2.4-1 より、どこかの端点で最大になります。シンプレックス法は、この端点を辺に沿ってたどるアルゴリズムです)

### §2.5 支持関数
**内容:** 支持関数$\sigma_C(y) = \sup\langle y,x\rangle$の定義、凸集合の双対的記述としての役割、分離定理との接続

- **1. 支持関数の定義**
  - Definition 2.5-1 (支持関数：空でない集合 $C \subset \mathbb{R}^n$ に対し、 $\sigma_C(y) = \sup_{x \in C}\langle y, x\rangle$ を $C$ の支持関数（support function）という。値は実数か $+\infty$ である)
  - Example 2.5-1 (球・箱・錐：半径 $r$ の閉球では、コーシー＝シュワルツの不等式より $\sigma_C(y) = r\|y\|$ である。箱 $[-1,1]^n$ では $\displaystyle \sigma_C(y) = \sum|y_i|$ となる。錐 $K$ では、$y \in K^\circ$ のとき $\sigma_K(y) = 0$、それ以外では $+\infty$ である)
  - Proposition 2.5-1 (支持関数の性質：空でない集合 $C, D$ に対し次が成り立つ。 (1) $\lambda > 0$ で $\sigma_C(\lambda y) = \lambda\sigma_C(y)$ である（正斉次性）。 (2) $\sigma_C(y + z) \le \sigma_C(y) + \sigma_C(z)$ である（劣加法性）。 (3) $\sigma_{C+D} = \sigma_C + \sigma_D$ である。 (4) 次が成り立つ。 $\sigma_C = \sigma_{\overline{C}} = \sigma_{\mathrm{conv}\,C}$)
  - Proof ((1)(2) は上限の性質である。(3) は、$x \in C$ と $w \in D$ が独立に動くので、上限が分かれる。(4) は、1次関数の上限が、閉包をとっても凸結合を加えても変わらないことによる)

- **2. 閉凸集合の双対的な記述**
  - Theorem 2.5-1 (支持関数による復元：空でない集合 $C$ の閉凸包 $\overline{\mathrm{conv}}\,C = \overline{\mathrm{conv}\,C}$ は、次の集合に一致する。 $\{x \mid \langle y, x\rangle \le \sigma_C(y)\ (y \in \mathbb{R}^n)\}$)
  - Proof (右辺を $E$ とする。$E$ は閉半空間の共通部分なので閉凸で、$C$ を含む。よって $\overline{\mathrm{conv}}\,C \subset E$ である)
  - Corollary 2.5-1 (包含と大小：$C, D$ を空でない閉凸集合とする。$C \subset D$ と $\sigma_C \le \sigma_D$ は同値である。とくに $\sigma_C = \sigma_D$ ならば $C = D$ である)
  - Proof (包含から大小は上限の定義で従う。逆に $\sigma_C \le \sigma_D$ ならば、$x \in C$ はすべての $y$ で $\langle y, x\rangle \le \sigma_D(y)$ を満たすので、Theorem 2.5-1 より $x \in D$ である)
  - Example 2.5-2 (和の計算：正方形 $[-1,1]^2$ と単位円板の和は、角の丸い正方形である。その支持関数は Proposition 2.5-1 (3) より $|y_1| + |y_2| + \|y\|$ となる。$y = (1,0)$ では値が $2$ で、右端の位置が $x_1 = 2$ であることと一致する)
  - Remark (凸幾何学への入口：支持関数は、和を和に写すので、凸体の足し算を関数の足し算に変えます。この性質は、凸体の体積に関するブルン＝ミンコフスキー理論の出発点です。また、形状の表現として画像処理やロボットの衝突判定にも使われます)

---

## Chapter 3: 凸関数
**テーマ:** 定義・特徴づけ・下半連続性・真の凸関数・指示関数

### §3.1 凸関数の定義と例
**内容:** イェンセンの不等式、指数関数・ノルム・二次形式などの例

- **1. 定義とイェンセンの不等式**
  - Definition 3.1-1 (凸関数：凸集合 $C \subset \mathbb{R}^n$ 上の関数 $f : C \to \mathbb{R}$ が、$x, y \in C$ と $t \in [0,1]$ に対して $f((1-t)x + ty) \quad \le (1-t)f(x) + tf(y)$ を満たすとき、$f$ を凸関数（convex function）という。$x \ne y$、$0 < t < 1$ でつねに真の不等号が成り立つとき狭義凸（strictly convex）という。$-f$ が凸のとき $f$ を凹関数（concave function）という)
  - Example 3.1-1 (ノルムと1次関数：任意のノルムは、三角不等式と斉次性より凸である。アフィン関数 $\langle a, x\rangle + \beta$ は等号が成り立つので凸かつ凹である。$x^2$ は狭義凸、$|x|$ は凸だが狭義凸でない)
  - Proposition 3.1-1 (イェンセンの不等式：$f$ を $C$ 上の凸関数、$x_i \in C$、$\lambda_i \ge 0$、$\displaystyle \sum\lambda_i = 1$ とすると、次が成り立つ。 $f\Bigl(\sum_{i=1}^m \lambda_i x_i\Bigr) \le \sum_{i=1}^m \lambda_i f(x_i)$)
  - Proof ($m$ に関する帰納法で示す。$\lambda_m < 1$ のとき、$\displaystyle y = \sum_{i<m}\lambda_i x_i/(1-\lambda_m)$ とおくと、左辺は $f((1-\lambda_m)y + \lambda_m x_m)$ である。凸性と、$y$ に対する帰納法の仮定を使う)
  - Example 3.1-2 (相加平均と相乗平均：$-\log$ は $(0,\infty)$ で凸である。$x_i > 0$ に対しイェンセンの不等式を $\lambda_i = 1/m$ で使うと、$\displaystyle \log(\sum x_i/m) \ge \sum\log x_i/m$ となる。指数をとれば、相加平均は相乗平均以上であることがわかる)

- **2. 微分による判定**
  - Theorem 3.1-1 (1階の条件：$C$ を開凸集合、$f$ を $C$ で微分可能とする。次は同値である。 (1) $f$ は凸である。 (2) すべての $x, y \in C$ で次が成り立つ。 $f(y) \ge f(x) + \langle\nabla f(x), y - x\rangle$ (3) すべての $x, y \in C$ で次が成り立つ。 $\langle \nabla f(x) - \nabla f(y), x - y\rangle \ge 0$)
  - Proof ((1)$\Rightarrow$(2): 凸性より $f(x + t(y-x)) - f(x) \le t(f(y) - f(x))$ である。$t$ で割って $t \to 0$ とする。 (2)$\Rightarrow$(3): (2) と、$x, y$ を入れ替えた式を足す)
  - Theorem 3.1-2 (2階の条件：$C$ を開凸集合、$f \in C^2(C)$ とする。$f$ が凸であることは、ヘッセ行列 $\nabla^2 f(x)$ がすべての $x \in C$ で半正定値であることと同値である)
  - Proof (凸性は、$C$ に含まれる各直線上の制限が凸であることと同じである。$g(t) = f(x + td)$ の2階導関数は $g''(t) = \langle\nabla^2 f(x + td)d, d\rangle$ である。1変数では、凸性は $g'' \ge 0$ と同値である（2-3 実解析 の Proposition 6.2-3）)
  - Example 3.1-3 (2次形式と log-sum-exp：対称行列 $Q$ に対し $f(x) = \langle Qx, x\rangle/2$ のヘッセ行列は $Q$ なので、$f$ が凸であることは $Q$ が半正定値であることと同値である。また $\displaystyle f(x) = \log\sum e^{x_i}$ では、$\displaystyle p_i = e^{x_i}/\sum_j e^{x_j}$ とすると $\langle\nabla^2 f(x)d, d\rangle = \sum p_i d_i^2 - \Bigl(\sum p_i d_i\Bigr)^2$ である。右辺はコーシー＝シュワルツの不等式より非負なので、$f$ は凸である)

- **3. 凸性を保つ操作**
  - Proposition 3.1-2 (和とアフィン写像との合成：$f, g$ が凸、$\alpha, \beta \ge 0$ ならば $\alpha f + \beta g$ は凸である。また $\Phi$ がアフィン写像ならば、$f \circ \Phi$ は $\Phi^{-1}(C)$ 上で凸である)
  - Proof (前半は定義の不等式の非負係数の和である。後半は $\Phi((1-t)x + ty) = (1-t)\Phi x + t\Phi y$ を代入すればよい)
  - Remark (凸関数はどこに現れるか：最小2乗法の目的関数 $\|Ax - b\|^2$、統計の対数尤度の符号を変えたもの、機械学習のロジスティック損失は、いずれも凸関数です。凸であれば、見つけた局所的な最小値が全体の最小値であることが保証されます)

### §3.2 エピグラフによる特徴づけ
**内容:** 凸関数とエピグラフの凸性の同値、下半連続性との関係

- **1. エピグラフ**
  - Definition 3.2-1 (エピグラフ：$f : \mathbb{R}^n \to (-\infty, +\infty]$ に対し $\mathrm{epi}\,f = \{(x, t) \in \mathbb{R}^{n+1} \mid f(x) \le t\}$ を $f$ のエピグラフ（epigraph）という)
  - Example 3.2-1 (定義域をもつ関数：$x > 0$ で $f(x) = 1/x$、$x \le 0$ で $f(x) = +\infty$ とする。$\mathrm{epi}\,f$ は第1象限の双曲線の上側で、凸な閉集合である)
  - Theorem 3.2-1 (エピグラフによる特徴づけ：$C$ を凸集合、$f : C \to \mathbb{R}$ とし、$C$ の外で $f = +\infty$ とする。$f$ が $C$ 上で凸であることと、$\mathrm{epi}\,f$ が凸集合であることは同値である)
  - Proof ($f$ が凸で $(x, s), (y, r) \in \mathrm{epi}\,f$ ならば、$f((1-t)x + ty) \le (1-t)f(x) + tf(y) \le (1-t)s + tr$ である)

- **2. 下半連続性**
  - Definition 3.2-2 (下半連続性：$f : \mathbb{R}^n \to [-\infty, +\infty]$ が、任意の $x$ と $x_k \to x$ に対し $f(x) \le \liminf_{k\to\infty} f(x_k)$ を満たすとき、$f$ は下半連続（lower semicontinuous、lsc）であるという。$-f$ が下半連続のとき、上半連続（upper semicontinuous、usc）という)
  - Example 3.2-2 (段差のある関数：$x \le 0$ で $0$、$x > 0$ で $1$ の関数は下半連続である。$x < 0$ で $0$、$x \ge 0$ で $1$ の関数は、$x_k = -1/k$ で不等式が破れるので下半連続でない)
  - Theorem 3.2-2 (下半連続性の特徴づけ：$f : \mathbb{R}^n \to (-\infty, +\infty]$ に対し、次は同値である。 (1) $f$ は下半連続である。 (2) $\mathrm{epi}\,f$ は閉集合である。 (3) すべての $\alpha \in \mathbb{R}$ で、レベル集合 $\{f \le \alpha\}$ は閉集合である)
  - Proof ((1)$\Rightarrow$(2): $(x_k, t_k) \in \mathrm{epi}\,f$ が $(x, t)$ に収束すれば、$\displaystyle f(x) \le \liminf f(x_k) \le \lim t_k = t$ である)
  - Proposition 3.2-1 (上限の安定性：下半連続な凸関数の任意の族 $f_i$ に対し、$\displaystyle f(x) = \sup_i f_i(x)$ は下半連続な凸関数である)
  - Proof ($\displaystyle \mathrm{epi}\,f = \bigcap_i \mathrm{epi}\,f_i$ である。閉凸集合の共通部分は閉凸である)

- **3. 最小値の存在**
  - Theorem 3.2-3 (ワイエルシュトラスの定理：$f : \mathbb{R}^n \to (-\infty, +\infty]$ は下半連続で、恒等的に $+\infty$ ではないとする。$\|x\| \to \infty$ で $f(x) \to +\infty$ ならば、$f$ は最小値をもつ)
  - Proof ($f(x_0) < \infty$ となる $x_0$ をとる。レベル集合 $L = \{f \le f(x_0)\}$ は、Theorem 3.2-2 より閉で、仮定より有界である)
  - Remark (上限はよい性質を保つが下限は保たない：凸関数の上限は凸ですが、下限は一般に凸ではありません。$\min\{x^2, (x-2)^2\}$ は2つの谷をもちます。ただし、2変数の凸関数を片方の変数について下限をとる操作は凸性を保ちます。これは次節で扱います)

### §3.3 真の凸関数と拡張実数値関数
**内容:** 有効定義域、真の凸関数の定義と取り扱い上の注意

- **1. 有効定義域と真の凸関数**
  - Definition 3.3-1 (有効定義域・真の凸関数：$\mathrm{dom}\,f = \{x \mid f(x) < +\infty\}$ を有効定義域（effective domain）という。$\mathrm{dom}\,f \ne \emptyset$ で、$f$ が値 $-\infty$ をとらないとき、$f$ は真（proper）であるという。真の凸関数を真凸関数という)
  - Example 3.3-1 (対数障壁：$x > 0$ で $f(x) = -\log x$、$x \le 0$ で $+\infty$ とすると、$f$ は真凸関数で $\mathrm{dom}\,f = (0,\infty)$ である。$x > 0$ で $-\infty$、$x = 0$ で $0$、$x < 0$ で $+\infty$ とする関数は凸だが、真でない)
  - Proposition 3.3-1 (真でない凸関数：凸関数 $f$ がある点で $-\infty$ をとるならば、$\mathrm{ri}(\mathrm{dom}\,f)$ のすべての点で $f = -\infty$ である)
  - Proof ($f(x_0) = -\infty$、$x \in \mathrm{ri}(\mathrm{dom}\,f)$ とする。Theorem 1.4-2 より、$x$ は $x_0$ と、ある $y \in \mathrm{dom}\,f$ を結ぶ開線分上にある。$x = (1-t)x_0 + ty$、$t < 1$ とする)

- **2. 閉真凸関数**
  - Definition 3.3-2 (閉真凸関数：下半連続な真凸関数を閉真凸関数（closed proper convex function）という。$\mathbb{R}^n$ 上の閉真凸関数の全体を $\Gamma_0(\mathbb{R}^n)$ と書く)
  - Example 3.3-2 (閉でない真凸関数：$[-1,1]$ の内部で $0$、$x = \pm1$ で $1$、外で $+\infty$ の関数は真凸だが下半連続でない。$x = \pm1$ の値を $0$ に直すと $\Gamma_0(\mathbb{R})$ に属する)
  - Theorem 3.3-1 (アフィン下界の存在：$f \in \Gamma_0(\mathbb{R}^n)$、$x_0 \in \mathrm{dom}\,f$、$\alpha < f(x_0)$ とする。このとき、アフィン関数 $\ell$ で、$\ell \le f$ かつ $\ell(x_0) > \alpha$ となるものがある)
  - Proof ($(x_0, \alpha)$ は閉凸集合 $\mathrm{epi}\,f$ に属さない)

- **3. 関数の演算**
  - Proposition 3.3-2 (上限・和・周辺関数：(1) 凸関数の族の上限は凸である。 (2) $-\infty$ をとらない凸関数の和は凸である。 (3) $F(x, y)$ が $(x,y)$ の凸関数ならば、$h(x) = \inf_y F(x, y)$ は凸である)
  - Proof ((1) エピグラフの共通部分である。 (2) 凸性の不等式を、値 $+\infty$ を許して足し合わせる。 (3) $h(x_i) < t_i$（$i = 0,1$）ならば、$F(x_i, y_i) < t_i$ となる $y_i$ がある)
  - Example 3.3-3 (距離関数：凸集合 $C \ne \emptyset$ に対し、$F(x, u)$ を $u \in C$ のとき $\|x - u\|$、それ以外で $+\infty$ とする。$F$ は凸なので、距離関数 $d_C(x) = \inf_u F(x,u)$ は凸である)
  - Remark (値の足し算の約束：$(+\infty) + (-\infty)$ は定義できません。真の関数に限れば、この組合せは現れません。和を考えるときは、つねに $-\infty$ をとらないことを確認します)

### §3.4 指示関数と制約の凸解析的表現
**内容:** 凸集合$C$の指示関数$\delta_C$の定義、制約付き最適化の無制約問題への帰着、支持関数が指示関数の共役であることの確認

- **1. 指示関数**
  - Definition 3.4-1 (指示関数：集合 $C \subset \mathbb{R}^n$ に対し、$x \in C$ で $0$、$x \notin C$ で $+\infty$ となる関数を $C$ の指示関数（indicator function）といい、$\delta_C$ と書く。$\iota_C$ とも書く)
  - Example 3.4-1 (区間の指示関数：$C = [0,1]$ では、$\delta_C$ は区間の上で $0$、外で $+\infty$ である。そのエピグラフは $[0,1]\times[0,\infty)$ という半帯である)
  - Proposition 3.4-1 (指示関数の性質：(1) $\delta_C$ が凸であることは $C$ が凸であることと同値である。 (2) $\delta_C$ が下半連続であることは $C$ が閉であることと同値である。 (3) $\delta_{C \cap D} = \delta_C + \delta_D$ である)
  - Proof ($\mathrm{epi}\,\delta_C = C \times [0,\infty)$ なので、(1) と、Theorem 3.2-2 を使った (2) が従う。(3) は、両辺が $C \cap D$ で $0$、外で $+\infty$ となることからわかる)

- **2. 制約の表現**
  - Proposition 3.4-2 (制約の吸収：$C \cap \mathrm{dom}\,f \ne \emptyset$ とする。$C$ 上で $f$ を最小化する問題と、$\mathbb{R}^n$ 全体で $f + \delta_C$ を最小化する問題は、最適値と最適解の集合が一致する)
  - Proof ($x \notin C$ では $(f + \delta_C)(x) = +\infty$ で、$C \cap \mathrm{dom}\,f$ の点での値より大きい。$x \in C$ では値は $f(x)$ である)
  - Example 3.4-2 (非負制約つきの最小2乗：$x \ge 0$ のもとで $\|Ax - b\|^2$ を最小にする問題は、$\mathbb{R}^n$ 上で $\|Ax - b\|^2 + \delta_{\mathbb{R}^n_+}(x)$ を最小にする問題である。後者は2つの凸関数の和の形で、Chapter 8 の分割法がそのまま使える)

- **3. 支持関数との関係**
  - Proposition 3.4-3 (指示関数と支持関数：空でない集合 $C$ に対し、次が成り立つ。 $\sigma_C(y) = \sup_{x\in\mathbb{R}^n}\bigl(\langle y, x\rangle - \delta_C(x)\bigr)$)
  - Proof ($x \notin C$ では括弧内は $-\infty$ なので、上限には寄与しない。$x \in C$ では括弧内は $\langle y, x\rangle$ である)
  - Remark (障壁関数と罰金関数：指示関数は不連続なので、数値計算ではそのまま微分できません。境界に近づくと発散する対数関数で近似するのが内点法の考え方です。逆に、外側で緩やかに増える関数で近似するのが罰金法です)

### §3.5 凸関数の連続性と微分可能性
**内容:** 内点での連続性定理、局所リプシッツ性、方向微分の存在と凸性の関係、ラデマッハーの定理による概微分可能性

- **1. 連続性**
  - Theorem 3.5-1 (内点での局所リプシッツ性：真凸関数 $f$ は、$\mathrm{int}(\mathrm{dom}\,f)$ の各点の近傍でリプシッツ連続である)
  - Proof ($x_0$ を内点とする。$x_0$ を内部に含み、頂点が $\mathrm{dom}\,f$ にある立方体がとれる。Proposition 3.1-1 より、$f$ は立方体上で頂点の値の最大値以下である。よって、ある $r > 0$ で閉球 $B(x_0, 2r)$ 上 $f \le M$ となる)

- **2. 方向微分**
  - Definition 3.5-1 (方向微分：$f(x)$ が有限のとき、極限 $f'(x; d) = \lim_{t \downarrow 0}\frac{f(x + td) - f(x)}{t}$ （$\pm\infty$ も許す）を、$x$ における方向 $d$ の方向微分（directional derivative）という)
  - Example 3.5-1 (絶対値：$f(x) = |x|$ では $f'(0; d) = |d|$ である。$d$ について1次ではないので、原点で微分できない。$x > 0$ では $f'(x; d) = d$ となる)
  - Proposition 3.5-1 (方向微分の性質：$f$ を真凸関数、$x \in \mathrm{dom}\,f$ とする。 (1) $(f(x + td) - f(x))/t$ は $t > 0$ について単調非減少で、$f'(x; d)$ は存在して下限に等しい。 (2) $x \in \mathrm{int}(\mathrm{dom}\,f)$ ならば、$d \mapsto f'(x; d)$ は有限な劣線形関数である)
  - Proof ((1) $0 < s < t$ のとき、$x + sd = (1 - s/t)x + (s/t)(x + td)$ に凸性を使うと、差分商の大小が得られる。単調なので極限は下限である。 (2) Theorem 3.5-1 より差分商は有界なので有限である。正斉次性は定義から従う)
  - Theorem 3.5-2 (偏微分と全微分：$f$ を真凸関数、$x \in \mathrm{int}(\mathrm{dom}\,f)$ とする。$x$ ですべての偏微分係数が存在すれば、$f$ は $x$ で微分可能である)
  - Proof ($g$ を偏微分係数のベクトルとし、$\varphi(h) = f(x + h) - f(x) - \langle g, h\rangle$ とする。$\varphi$ は凸で、$\varphi(0) = 0$、$\varphi(se_i)/s \to 0$（$s \to 0$）である)

- **3. ほとんど至るところの微分可能性**
  - Lemma 3.5-1 (テスト関数による判定：$g$ を $\mathbb{R}^n$ の有界なボレル関数とする。台がコンパクトなすべての $C^1$ 級関数 $\varphi$ で $\int g\varphi\,dx = 0$ ならば、ほとんど至るところ $g = 0$ である)
  - Proof (直方体の指示関数は、一様有界でコンパクトな台をもつ $C^1$ 級関数の各点極限である（1変数の関数の積で作れる）。優収束定理より、すべての直方体 $R$ で $\displaystyle \int_R g = 0$ となる)
  - Theorem 3.5-3 (ラデマッハーの定理：開集合 $U \subset \mathbb{R}^n$ 上の局所リプシッツ関数 $f$ は、ほとんどすべての点で微分可能である)
  - Proof ($U$ は、$f$ がリプシッツ連続な球の可算個で覆える。球上の $f$ は、$\inf_y (f(y) + L\|x - y\|)$ により $\mathbb{R}^n$ 上の $L$ リプシッツ関数に拡張できる。そこで $f$ は $\mathbb{R}^n$ で $L$ リプシッツとする。第1に、単位ベクトル $v$ を固定する)
  - Corollary 3.5-1 (凸関数の概微分可能性：真凸関数は、$\mathrm{int}(\mathrm{dom}\,f)$ のほとんどすべての点で微分可能である)
  - Proof (Theorem 3.5-1 より局所リプシッツ連続なので、Theorem 3.5-3 を使う)
  - Remark (アレクサンドロフの定理：凸関数はさらに、ほとんどすべての点で2次のテイラー展開をもちます。これをアレクサンドロフの定理といいます。非線形偏微分方程式の粘性解の理論や、最適輸送の理論で重要な役割を果たします)

### §3.6 強凸関数
**内容:** 強凸性の定義、最小値の存在・一意性への応用

- **1. 強凸性の定義**
  - Definition 3.6-1 (強凸関数：$\mu > 0$ とする。$f : \mathbb{R}^n \to (-\infty, +\infty]$ が、$x, y$ と $t \in [0,1]$ に対し $f((1-t)x + ty) \le (1-t)f(x) + tf(y) \quad - \frac{\mu}{2}t(1-t)\|x - y\|^2$ を満たすとき、$f$ は $\mu$-強凸（$\mu$-strongly convex）であるという)
  - Example 3.6-1 (2次関数：$f(x) = \mu\|x\|^2/2$ では、恒等式 $(1-t)\|x\|^2 + t\|y\|^2 \quad - \|(1-t)x + ty\|^2 \quad = t(1-t)\|x - y\|^2$ より、定義の不等式が等号で成り立つ。$x^4$ は狭義凸だが、原点の近くで曲がりが弱く、どの $\mu > 0$ でも強凸でない)
  - Proposition 3.6-1 (強凸性の言い換え：$f$ が $\mu$-強凸であることは、$f - \mu\|\cdot\|^2/2$ が凸であることと同値である)
  - Proof ($g = f - \mu\|\cdot\|^2/2$ の凸性の不等式を書き下し、Example 3.6-1 の恒等式を使うと、定義の不等式になる)
  - Corollary 3.6-1 (微分による判定：$f$ を $\mathbb{R}^n$ で微分可能とする。$\mu$-強凸性は、次のすべての $x, y$ に対する不等式と同値である。 $\langle\nabla f(x) - \nabla f(y), x - y\rangle \ge \mu\|x - y\|^2$ $f \in C^2$ ならば、$\nabla^2 f(x) - \mu I$ がすべての $x$ で半正定値であることとも同値である)
  - Proof ($g = f - \mu\|\cdot\|^2/2$ に Theorem 3.1-1 と Theorem 3.1-2 を適用する。$\nabla g = \nabla f - \mu x$、$\nabla^2 g = \nabla^2 f - \mu I$ である)

- **2. 最小値の存在と一意性**
  - Theorem 3.6-1 (強凸関数の最小点：$f \in \Gamma_0(\mathbb{R}^n)$ が $\mu$-強凸ならば、最小点 $x^*$ がただ1つ存在し、すべての $x$ で次が成り立つ。 $f(x) \ge f(x^*) + \frac{\mu}{2}\|x - x^*\|^2$)
  - Proof ($g = f - \mu\|\cdot\|^2/2$ は Proposition 3.6-1 より $\Gamma_0$ に属するので、Theorem 3.3-1 よりアフィン下界をもつ。よって $f$ は強圧的で、Theorem 3.2-3 より最小点 $x^*$ がある)
  - Example 3.6-2 (正則化：凸関数 $h \in \Gamma_0$ と点 $z$ に対し、$h(x) + \|x - z\|^2/2$ は $1$-強凸である。よって最小点がただ1つ存在する。この最小点が、Chapter 8 の近接作用素である)
  - Remark (正則化と条件数：目的関数に $\lambda\|x\|^2$ を加える方法は、統計ではリッジ回帰、数値解析ではチホノフ正則化と呼ばれます。解が一意になり、データの小さな変化に対して安定になります)

---

## Chapter 4: 劣微分
**テーマ:** 劣勾配・劣微分の定義・計算規則・制約想定・最適性条件

### §4.1 劣勾配と劣微分の定義
**内容:** 微分不可能点での接超平面の一般化、劣微分集合の閉凸性、定義域の内点では空でなくコンパクトになること

- **1. 劣勾配と劣微分**
  - Definition 4.1-1 (劣勾配・劣微分：$f$ を真凸関数とする。$g \in \mathbb{R}^n$ がすべての $z$ で $f(z) \ge f(x) + \langle g, z - x\rangle$ を満たすとき、$g$ を $x$ における $f$ の劣勾配（subgradient）という。その全体 $\partial f(x)$ を劣微分（subdifferential）という。$x \notin \mathrm{dom}\,f$ では $\partial f(x) = \emptyset$ とする)
  - Example 4.1-1 (絶対値の原点：$f(x) = |x|$ では、$|z| \ge gz$ がすべての $z$ で成り立つのは $|g| \le 1$ のときである。よって $\partial f(0) = [-1,1]$ となる。$x > 0$ では $\partial f(x) = \{1\}$ である)
  - Proposition 4.1-1 (閉凸性とグラフの閉性：(1) $\partial f(x)$ は閉凸集合である。 (2) $f$ が下半連続で、$g_k \in \partial f(x_k)$、$x_k \to x$、$g_k \to g$ ならば、$g \in \partial f(x)$ である)
  - Proof ((1) $\partial f(x)$ は、$g$ の閉半空間の共通部分である。 (2) $f(z) \ge f(x_k) + \langle g_k, z - x_k\rangle$ で下極限をとり、$\displaystyle \liminf f(x_k) \ge f(x)$ を使う)

- **2. 存在とコンパクト性**
  - Theorem 4.1-1 (劣勾配の存在：$f$ を真凸関数とする。 (1) $x \in \mathrm{ri}(\mathrm{dom}\,f)$ ならば $\partial f(x) \ne \emptyset$ である。 (2) $x \in \mathrm{int}(\mathrm{dom}\,f)$ ならば $\partial f(x)$ は空でないコンパクト凸集合である)
  - Proof ((1) 点 $p = (x, f(x))$ は $\mathrm{ri}(\mathrm{epi}\,f)$ に属さない。実際、$(x, f(x) + 1)$ から $p$ を越えて延長した点は $\mathrm{epi}\,f$ の外にある（Theorem 1.4-2）)
  - Example 4.1-2 (境界で劣微分が空：$x \ge 0$ で $f(x) = -\sqrt{x}$、$x < 0$ で $+\infty$ とする。$f \in \Gamma_0(\mathbb{R})$ だが、$-\sqrt{z} \ge gz$ をすべての $z > 0$ で満たす $g$ はないので、$\partial f(0) = \emptyset$ である。グラフの接線が垂直になっている)

- **3. 最大値公式**
  - Theorem 4.1-2 (最大値公式：$x \in \mathrm{int}(\mathrm{dom}\,f)$ ならば、すべての $d$ で次が成り立つ。 $f'(x; d) = \max_{g\in\partial f(x)}\langle g, d\rangle$)
  - Proof ($g \in \partial f(x)$ ならば $f(x + td) - f(x) \ge t\langle g, d\rangle$ なので、$f'(x;d) \ge \langle g, d\rangle$ である)
  - Corollary 4.1-1 (微分可能性の判定：$x \in \mathrm{int}(\mathrm{dom}\,f)$ とする。$f$ が $x$ で微分可能であることは、$\partial f(x)$ が1点集合であることと同値で、そのとき $\partial f(x) = \{\nabla f(x)\}$ である)
  - Proof (微分可能ならば、$g \in \partial f(x)$ は $\langle g, d\rangle \le \langle\nabla f(x), d\rangle$ をすべての $d$ で満たすので $g = \nabla f(x)$ である)
  - Remark (凸でない関数への拡張：同じ定義は凸でない関数でも書けますが、劣勾配がほとんど存在しなくなります。リプシッツ関数に対しては、ラデマッハーの定理を使って、近くの勾配の極限の凸包をとるクラーク劣微分が定義されます。非平滑解析の基本的な道具です)

### §4.2 劣微分の計算例
**内容:** 絶対値関数・ノルム・最大値関数・指示関数の劣微分の計算

- **1. ノルムの劣微分**
  - Example 4.2-1 (ユークリッドノルム：$f(x) = \|x\|$ とする。$x \ne 0$ では微分可能で $\partial f(x) = \{x/\|x\|\}$ である。$x = 0$ では、$\|z\| \ge \langle g, z\rangle$ がすべての $z$ で成り立つ条件は $\|g\| \le 1$ なので、$\partial f(0)$ は閉単位球である)
  - Example 4.2-2 (1ノルム：$\displaystyle f(x) = \|x\|_1 = \sum|x_i|$ では、不等式が成分ごとに分かれる。$g \in \partial f(x)$ は、$x_i \ne 0$ で $g_i = \mathrm{sgn}\,x_i$、$x_i = 0$ で $g_i \in [-1,1]$ となるベクトルである。原点では $\partial f(0) = [-1,1]^n$ である)

- **2. 最大値関数**
  - Theorem 4.2-1 (最大値関数の劣微分：$f_1, \ldots, f_m$ を $\mathbb{R}^n$ 上の微分可能な凸関数、$\displaystyle f = \max_i f_i$ とし、$I(x) = \{i \mid f_i(x) = f(x)\}$ とする。このとき次が成り立つ。 $\partial f(x) = \mathrm{conv}\{\nabla f_i(x) \mid i \in I(x)\}$)
  - Proof ($i \notin I(x)$ では、小さい $t > 0$ で $f_i(x + td) < f(x + td)$ なので、有効な添字だけが効き、 $f'(x; d) = \max_{i\in I(x)}\langle\nabla f_i(x), d\rangle$ となる)
  - Example 4.2-3 (折れ線の関数：$f(x) = \max\{-x, 0, 2x - 2\}$ では、$x = 0$ で有効な傾きは $-1$ と $0$ なので $\partial f(0) = [-1, 0]$ である。$x = 1$ では $0$ と $2$ が有効で $\partial f(1) = [0, 2]$ となる)

- **3. 指示関数と法線錐**
  - Definition 4.2-1 (法線錐：凸集合 $C$ の点 $x$ に対し $N_C(x) = \{g \mid \langle g, z - x\rangle \le 0\ (z \in C)\}$ を $x$ における $C$ の法線錐（normal cone）という。$x \notin C$ では $N_C(x) = \emptyset$ とする)
  - Example 4.2-4 (区間と球の法線錐：$C = [0,1]$ では $N_C(0) = (-\infty, 0]$、$N_C(1) = [0, \infty)$ で、内点では $\{0\}$ である。単位球の境界点 $x$ では $N_C(x) = \{\lambda x \mid \lambda \ge 0\}$ となる。内点の法線錐はつねに $\{0\}$ である)
  - Proposition 4.2-1 (多面体の法線錐：$P = \{x \mid \langle a_i, x\rangle \le b_i\}$ の点 $x$ で有効な添字の集合を $I$ とすると、次が成り立つ。 $N_P(x) = \mathrm{cone}\{a_i \mid i \in I\}$)
  - Proof ($L = \{d \mid \langle a_i, d\rangle \le 0\ (i \in I)\}$ とする。$d \in L$ ならば小さい $t > 0$ で $x + td \in P$ であり、逆に $z \in P$ ならば $z - x \in L$ である)
  - Remark (勾配の代わりに集合を：劣微分は1点とは限らないので、「勾配を計算する」代わりに「集合を決定する」ことになります。数値アルゴリズムでは、その中の1つの元を取り出せれば十分な場合が多くあります。深層学習で使う活性化関数の尖った点の扱いも、その一例です)

### §4.3 劣微分の和の公式と制約想定
**内容:** 和の公式$\partial(f+g) \supseteq \partial f + \partial g$の一般的な包含関係、相対的内部の交差条件$\mathrm{ri}(\mathrm{dom} f) \cap \mathrm{ri}(\mathrm{dom} g) \ne \emptyset$による等号成立の証明

- **1. 一般に成り立つ包含**
  - Proposition 4.3-1 (和の包含：真凸関数 $f, g$ に対し、すべての $x$ で次が成り立つ。 $\partial f(x) + \partial g(x) \subset \partial(f+g)(x)$)
  - Proof ($a \in \partial f(x)$、$b \in \partial g(x)$ に対する2つの劣勾配不等式を足すと、$a + b$ の不等式になる)
  - Example 4.3-1 (接する2つの円板：$\mathbb{R}^2$ で、中心 $(1,0)$ と $(-1,0)$、半径 $1$ の閉円板を $C, D$ とする。$C \cap D = \{0\}$ なので $\partial(\delta_C + \delta_D)(0) = \mathbb{R}^2$ である。一方 $N_C(0)$ と $N_D(0)$ はともに $x_1$ 軸上の半直線で、和は $x_1$ 軸にすぎない。2つの円板が接していて、内部が交わらないことが原因である)

- **2. 和の公式**
  - Theorem 4.3-1 (モロー＝ロッカフェラーの定理：真凸関数 $f, g$ が $\mathrm{ri}(\mathrm{dom}\,f) \cap \mathrm{ri}(\mathrm{dom}\,g) \ne \emptyset$ を満たすならば、すべての $x$ で次が成り立つ。 $\partial(f+g)(x) = \partial f(x) + \partial g(x)$)
  - Proof ($s \in \partial(f+g)(x)$ とし、$h(z) = f(z) - f(x) - \langle s, z - x\rangle$ とする。仮定は $h(z) \ge g(x) - g(z)$ と書ける)
  - Example 4.3-2 (2次関数と1ノルム：$F(x) = \|x - b\|^2/2 + \lambda\|x\|_1$（$\lambda > 0$）は、どちらの項も全体で有限なので和の公式が使える。 $\partial F(x) = x - b + \lambda\,\partial\|x\|_1$ 第1項は微分可能なので、劣微分は勾配 $x - b$ だけである)

- **3. 法線錐の共通部分**
  - Corollary 4.3-1 (共通部分の法線錐：凸集合 $C, D$ が $\mathrm{ri}\,C \cap \mathrm{ri}\,D \ne \emptyset$ を満たすならば、$x \in C \cap D$ で次が成り立つ。 $N_{C \cap D}(x) = N_C(x) + N_D(x)$)
  - Proof ($\delta_{C\cap D} = \delta_C + \delta_D$ に Theorem 4.3-1 を適用する)
  - Remark (多面体では条件が弱くてよい：$C, D$ がともに多面体ならば、$C \cap D \ne \emptyset$ だけで法線錐の公式が成り立ちます。Proposition 4.2-1 から直接確かめられます。線形制約では制約想定が不要になるのは、この事実の現れです)

### §4.4 劣微分の合成則
**内容:** アフィン写像との合成の劣微分、スカラー倍の公式、一般の合成に対する連鎖律の制約想定

- **1. スカラー倍とアフィン写像との合成**
  - Theorem 4.4-1 (アフィン写像との合成：$f$ を $\mathbb{R}^m$ 上の真凸関数、$\Phi x = Ax + b$、$h = f \circ \Phi$ とする。 (1) $A^\top\partial f(\Phi x) \subset \partial h(x)$ である。 (2) $\Phi x_0 \in \mathrm{ri}(\mathrm{dom}\,f)$ となる $x_0$ があれば、次が成り立つ。 $\partial h(x) = A^\top\partial f(Ax + b)$)
  - Proof ((1) $w \in \partial f(\Phi x)$ ならば $h(z) \ge h(x) + \langle w, A(z - x)\rangle$ である)
  - Example 4.4-1 (残差の1ノルム：$h(x) = \|Ax - b\|_1$ は全体で有限なので、公式より $\partial h(x) = A^\top\partial\|\cdot\|_1(Ax - b)$ となる。すなわち、残差の符号ベクトル（$0$ の成分は $[-1,1]$ の任意の値）に $A^\top$ を掛けたものの全体である)

- **2. 凸関数との合成**
  - Theorem 4.4-2 (単調な凸関数との合成：$f_i$ を $\mathbb{R}^n$ 上の有限な凸関数、$\varphi$ を $\mathbb{R}^m$ 上の有限な凸関数で各変数について単調非減少とし、$h = \varphi\circ F$ とする。このとき $h$ は凸で、$\partial h(x)$ は $\sum_{i=1}^m w_i g_i$ の全体である。ただし $w \in \partial\varphi(F(x))$、$g_i \in \partial f_i(x)$ とする)
  - Proof (凸性は、$f_i$ の凸性と $\varphi$ の単調性、凸性を順に使えばわかる。$\varphi$ は単調非減少なので、$w \in \partial\varphi$ の成分は非負である。右辺の集合を $S$ とする。$w, w' \ge 0$ と劣勾配の凸結合は同じ形に書き直せるので、$S$ は空でないコンパクト凸集合である)
  - Example 4.4-2 (2乗の合成：$f$ を非負の有限な凸関数とし、$\varphi(t) = \max(t, 0)^2$ とする。$\varphi$ は単調非減少な凸関数なので $h = f^2$ は凸で $\partial h(x) = 2f(x)\,\partial f(x)$ となる。$f(x) = |x|$ なら $h(x) = x^2$ で、$x = 0$ では右辺は $\{0\}$ である)
  - Remark (単調性を外せない理由：$\varphi(t) = -t$ と $f(x) = x^2$ を合成すると $-x^2$ になり、凸でありません。外側の関数が単調非減少であることは、凸性そのものを保つために必要です。内側がアフィンの場合は不等号が等号になるので、単調性は要りません)

### §4.5 最適性条件
**内容:** 無制約最小化問題における$0 \in \partial f$の条件、指示関数を用いた制約付き問題への応用

- **1. 無制約の最適性条件**
  - Theorem 4.5-1 (フェルマーの規則：$f$ を真凸関数とする。$x$ が $f$ の最小点であることは、次の条件と同値である。 $0 \in \partial f(x)$)
  - Proof ($0 \in \partial f(x)$ は、すべての $z$ で $f(z) \ge f(x)$ が成り立つことである)
  - Example 4.5-1 (中央値：実数 $a_1 < a_2 < a_3$ に対し $\displaystyle f(x) = \sum|x - a_i|$ を最小にする。$x = a_2$ では、$\partial f(a_2) = 1 + [-1,1] - 1 = [-1,1]$ で $0$ を含む。よって中央値 $a_2$ が最小点である。他の点では劣微分は $\{\pm1\}$ や $\{\pm3\}$、あるいは $0$ を含まない区間になる)
  - Example 4.5-2 (1次元のしきい値：$f(x) = (x - b)^2/2 + \lambda|x|$ では、条件は $b - x \in \lambda\,\partial|x|$ である。解くと、$b > \lambda$ で $x = b - \lambda$、$b < -\lambda$ で $x = b + \lambda$、$|b| \le \lambda$ で $x = 0$ となる)

- **2. 制約つきの最適性条件**
  - Theorem 4.5-2 (制約つき最適性条件：$f$ を真凸関数、$C$ を凸集合とし、$\mathrm{ri}(\mathrm{dom}\,f) \cap \mathrm{ri}\,C \ne \emptyset$ とする。$x \in C$ が $C$ 上の最小点であることは、ある $g \in \partial f(x)$ が $-g \in N_C(x)$ を満たすことと同値である)
  - Proof (Proposition 3.4-2 と Theorem 4.5-1 より、条件は $0 \in \partial(f + \delta_C)(x)$ である。Theorem 4.3-1 より右辺は $\partial f(x) + N_C(x)$ である)
  - Corollary 4.5-1 (変分不等式と射影：$f$ を $\mathbb{R}^n$ 上の微分可能な凸関数、$C$ を空でない閉凸集合、$\gamma > 0$ とする。$x \in C$ について、次は同値である。 (1) $x$ は $C$ 上の最小点である。 (2) すべての $z \in C$ で $\langle\nabla f(x), z - x\rangle \ge 0$ である。 (3) $x = P_C(x - \gamma\nabla f(x))$ である)
  - Proof ((1) と (2) の同値は、Theorem 4.5-2 で $g = \nabla f(x)$ とした条件である。$-\nabla f(x) \in N_C(x)$ は $(x - \gamma\nabla f(x)) - x \in N_C(x)$ と同じで、Theorem 2.1-2 よりこれは (3) を意味する)
  - Example 4.5-3 (単体上の線形関数：確率単体 $\Delta_n$ 上で $\langle c, x\rangle$ を最小にする。条件 (2) は $\langle c, z - x\rangle \ge 0$（$z \in \Delta_n$）で、$x$ の正の成分が、$c_i$ が最小となる添字にだけあることと同値である)
  - Remark (局所最適が大域最適：凸問題では、条件 $0 \in \partial f(x)$ が必要かつ十分です。非凸の問題では、この条件は停留点を与えるだけで、最小とは限りません。機械学習の理論で、凸性の有無が重視されるのはこのためです)

---

## Chapter 5: 共役関数（フェンシェル共役）
**テーマ:** 定義・ヤング＝フェンシェルの不等式・例・双共役・フェンシェル＝モロの定理・インフィマル畳み込み

### §5.1 共役関数の定義とヤング＝フェンシェルの不等式
**内容:** ルジャンドル＝フェンシェル変換による定義と幾何的意味、ヤング＝フェンシェルの不等式と等号条件、劣微分との対応

- **1. 共役関数の定義**
  - Definition 5.1-1 (共役関数：$f : \mathbb{R}^n \to [-\infty, +\infty]$ に対し $f^*(y) = \sup_{x}\bigl(\langle y, x\rangle - f(x)\bigr)$ を $f$ の共役関数（conjugate function）という。フェンシェル共役、ルジャンドル＝フェンシェル変換ともいう)
  - Example 5.1-1 (2次関数は自己共役：$f(x) = x^2/2$ では、$yx - x^2/2$ は $x = y$ で最大になり、$f^*(y) = y^2/2$ である。アフィン関数 $f(x) = ax + b$ では、$y = a$ のとき $f^*(a) = -b$、それ以外では $+\infty$ となる)
  - Proposition 5.1-1 (共役の基本性質：(1) $f^*$ は下半連続な凸関数である。 (2) $f \le g$ ならば $f^* \ge g^*$ である。 (3) $f \in \Gamma_0(\mathbb{R}^n)$ ならば $f^* \in \Gamma_0(\mathbb{R}^n)$ である)
  - Proof ((1) $f^*$ は、$y$ のアフィン関数の族の上限なので、Proposition 3.2-1 を使う（$f \equiv +\infty$ のときは $f^* \equiv -\infty$ である）。 (2) 上限をとる式が小さくなる)

- **2. ヤング＝フェンシェルの不等式**
  - Theorem 5.1-1 (ヤング＝フェンシェルの不等式：$f$ を真の関数とする。すべての $x, y$ で次が成り立つ。 $f(x) + f^*(y) \ge \langle x, y\rangle$ $f$ が真凸ならば、等号は $y \in \partial f(x)$ のとき、かつそのときに限る)
  - Proof (不等式は $f^*(y) \ge \langle y, x\rangle - f(x)$ の移項である)
  - Example 5.1-2 (ヤングの不等式：$1 < p < \infty$、$1/p + 1/q = 1$ とし、$f(x) = |x|^p/p$ とする。$yx - |x|^p/p$ の最大値を微分で求めると $f^*(y) = |y|^q/q$ である。したがって $xy \le \frac{|x|^p}{p} + \frac{|y|^q}{q}$ となり、ヘルダーの不等式の証明に使うヤングの不等式が得られる)

- **3. 劣微分との対応**
  - Corollary 5.1-1 (劣微分の片側の対応：真凸関数 $f$ に対し、$y \in \partial f(x)$ ならば $x \in \partial f^*(y)$ である)
  - Proof ($y \in \partial f(x)$ ならば $f^*(y) = \langle x, y\rangle - f(x)$ である)
  - Remark (ルジャンドル変換と物理：解析力学では、ラグランジアン $L(v)$ の共役がハミルトニアン $H(p)$ です。熱力学でも、内部エネルギーから自由エネルギーへの移行はこの変換です。変数を「量」から「その変化率」に取り替える操作だと理解できます)

### §5.2 共役関数の計算例
**内容:** 二次関数・指数関数・ノルム・指示関数の共役関数の計算、指示関数と支持関数の双対関係の確認

- **1. 2次関数と指数関数**
  - Example 5.2-1 (正定値2次関数：$A$ を正定値対称行列とし、$f(x) = \langle Ax, x\rangle/2$ とする。$\langle y, x\rangle - f(x)$ は凹な2次関数で、勾配 $y - Ax = 0$ より $x = A^{-1}y$ で最大になる。よって $f^*(y) = \frac12\langle A^{-1}y, y\rangle$ である。行列が逆行列に置き換わる)
  - Example 5.2-2 (指数関数：$f(x) = e^x$ とする。$y > 0$ では $x = \log y$ で最大になり $f^*(y) = y\log y - y$ である。$y = 0$ では上限は $0$、$y < 0$ では $x \to -\infty$ で $+\infty$ になる。$0\log 0 = 0$ と約束すれば、$[0,\infty)$ で $f^*(y) = y\log y - y$ と書ける。ここにエントロピーが現れる)

- **2. 指示関数とノルム**
  - Example 5.2-3 (錐の指示関数：錐 $K$ では、$\displaystyle \sup_{x \in K}\langle y, x\rangle$ は $y \in K^\circ$ のとき $0$、そうでなければ $+\infty$ である。よって $\delta_K^* = \delta_{K^\circ}$ となる。部分空間の指示関数の共役は、直交補空間の指示関数である)
  - Definition 5.2-1 (双対ノルム：$\mathbb{R}^n$ のノルム $\nu$ に対し $\nu^*(y) = \max_{\nu(x)\le 1}\langle y, x\rangle$ を双対ノルム（dual norm）という)
  - Example 5.2-4 (1ノルムと最大値ノルム：$\nu = \|\cdot\|_1$ の単位球の端点は $\pm e_i$ なので、$\displaystyle \nu^*(y) = \max_i|y_i| = \|y\|_\infty$ である。逆に $\|\cdot\|_\infty$ の双対は $\|\cdot\|_1$、ユークリッドノルムの双対は自分自身である)
  - Proposition 5.2-1 (ノルムの共役：ノルム $\nu$ の共役は、双対ノルムの単位球 $B^* = \{y \mid \nu^*(y) \le 1\}$ の指示関数である)
  - Proof ($\nu^*(y) \le 1$ ならば $\langle y, x\rangle - \nu(x) \le 0$ で、$x = 0$ で $0$ になる)

- **3. 計算規則**
  - Proposition 5.2-2 (共役の計算規則：$f$ を真の関数、$\alpha > 0$ とする。 (1) $g(x) = f(x) + c$ ならば $g^* = f^* - c$ である。 (2) $g(x) = f(x - a)$ ならば $g^*(y) = f^*(y) + \langle y, a\rangle$ である。 (3) $g = \alpha f$ ならば $g^*(y) = \alpha f^*(y/\alpha)$ である。 (4) $g(x, z) = f_1(x) + f_2(z)$ ならば $g^*(y, w) = f_1^*(y) + f_2^*(w)$ である)
  - Proof ((1) 定義式から定数を出す。 (2) $x = a + u$ とおくと、$\langle y, x\rangle - g(x) = \langle y, a\rangle + \langle y, u\rangle - f(u)$ である)
  - Example 5.2-5 (中心をずらした2次関数：$g(x) = \|x - b\|^2/2$ は、$\|x\|^2/2$ の平行移動なので、(2) より $g^*(y) = \frac12\|y\|^2 + \langle y, b\rangle$ である)
  - Remark (共役の表は双対問題の辞書：Chapter 6 の双対問題は、目的関数の各部分を共役に置き換えて作ります。したがって、共役の表をもっていれば、双対問題は機械的に書き下せます。共役が計算しにくい関数は、より簡単な関数の合成に分解するのが定石です)

### §5.3 双共役と下半連続凸包
**内容:** 双共役が閉じた凸関数の最大の下界となることの証明

- **1. 双共役**
  - Definition 5.3-1 (双共役：$f^{**} = (f^*)^*$ を $f$ の双共役（biconjugate）という。 $f^{**}(x) = \sup_y\bigl(\langle x, y\rangle - f^*(y)\bigr)$)
  - Example 5.3-1 (2つの谷をもつ関数：$f(x) = (x^2 - 1)^2$ に対し、$[-1,1]$ で $0$、外で $f$ と等しい関数を $h$ とする。$h'$ は連続な単調非減少関数なので、$h$ は凸で $f$ 以下である。また $f$ 以下の凸関数 $g$ は $g(\pm1) \le 0$ を満たすので、$[-1,1]$ で $0$ 以下である。よって $h$ は最大の凸下界で、Theorem 5.3-1 より $f^{**} = h$ となる。2つの谷の底を結ぶ線分で、くぼみが埋められる)

- **2. 閉凸関数はアフィン下界の上限**
  - Lemma 5.3-1 (アフィン下界による復元：$g \in \Gamma_0(\mathbb{R}^n)$ は、$g$ の下にあるアフィン関数全体の上限に一致する)
  - Proof ($\alpha < g(x_0)$ のとき、$g$ の下にあり $x_0$ で $\alpha$ を超えるアフィン関数を作ればよい。$x_0 \in \mathrm{dom}\,g$ の場合は Theorem 3.3-1 である。$x_0 \notin \mathrm{dom}\,g$ とする)

- **3. 最大の閉凸下界**
  - Theorem 5.3-1 (双共役の特徴づけ：$f : \mathbb{R}^n \to (-\infty, +\infty]$ は真の関数で、アフィン下界をもつとする。このとき $f^{**}$ は、$f$ 以下の下半連続な凸関数の中で最大のものである)
  - Proof (Proposition 5.1-1 (1) より $f^{**}$ は下半連続な凸関数で、$f^{**} \le f$ である。$g \le f$ を下半連続な凸関数とする。アフィン下界 $\ell$ をとり、$g_1 = \max(g, \ell)$ とすると、$g_1$ は $f$ 以下の閉真凸関数である)
  - Example 5.3-2 (指示関数の双共役：空でない集合 $C$ に対し、$\delta_C^* = \sigma_C$ の共役は、$f = \delta_C$ 以下の最大の閉凸関数である。それは閉凸包の指示関数なので $\sigma_C^* = \delta_{\overline{\mathrm{conv}}\,C}$ となる。これは Theorem 2.5-1 の言い換えである)
  - Remark (アフィン下界がない場合：$f(x) = -x^2$ のようにアフィン下界がない関数では、$f^* \equiv +\infty$ となり、$f^{**} \equiv -\infty$ です)

### §5.4 フェンシェル＝モロの定理
**内容:** 閉真凸関数が双共役に一致することの証明

- **1. フェンシェル＝モロの定理**
  - Theorem 5.4-1 (フェンシェル＝モロの定理：真の関数 $f : \mathbb{R}^n \to (-\infty, +\infty]$ について、$f = f^{**}$ であることは $f \in \Gamma_0(\mathbb{R}^n)$ と同値である)
  - Proof ($f = f^{**}$ ならば、Proposition 5.1-1 (1) より $f$ は下半連続な凸関数である。逆に $f \in \Gamma_0$ ならば、Theorem 3.3-1 よりアフィン下界をもつ)
  - Example 5.4-1 (指数関数の往復：$f(x) = e^x$ の共役は $f^*(y) = y\log y - y$（$y \ge 0$）であった。$\displaystyle f^{**}(x) = \sup_{y\ge0}(xy - y\log y + y)$ は、$y = e^x$ で最大になり、値は $e^x$ である)

- **2. 劣微分の反転**
  - Theorem 5.4-2 (劣微分の反転公式：$f \in \Gamma_0(\mathbb{R}^n)$ に対し、次の3条件は同値である。 (1) $y \in \partial f(x)$ (2) $x \in \partial f^*(y)$ (3) $f(x) + f^*(y) = \langle x, y\rangle$)
  - Proof ((1) と (3) の同値は Theorem 5.1-1 である。Theorem 5.4-1 より $f^{**} = f$ なので、(3) は $f^*(y) + f^{**}(x) = \langle x, y\rangle$ と書ける。これは $f^*$ に Theorem 5.1-1 を使うと (2) と同値である)
  - Example 5.4-2 (絶対値と区間：$f(x) = |x|$ の共役は $\delta_{[-1,1]}$ である。$\partial f$ は「$x < 0$ で $-1$、$0$ で $[-1,1]$、$x > 0$ で $1$」で、$\partial\delta_{[-1,1]} = N_{[-1,1]}$ はそのグラフの縦横を入れ替えたものになっている)

- **3. 強凸性と滑らかさの双対性**
  - Theorem 5.4-3 (強凸関数の共役：$f \in \Gamma_0(\mathbb{R}^n)$ が $\mu$-強凸ならば、$f^*$ は全体で微分可能で、$\nabla f^*$ は定数 $1/\mu$ のリプシッツ連続である)
  - Proof (任意の $y$ で、$f - \langle y, \cdot\rangle$ は閉真 $\mu$-強凸なので、Theorem 3.6-1 より最小点がただ1つある)
  - Remark (平滑化の方法：尖った凸関数 $g$ を滑らかにするには、共役に $\mu\|y\|^2/2$ を足してから、もう一度共役をとります。Theorem 5.4-3 より結果は微分可能です。次節のモロー包絡は、この方法で得られる関数です)

### §5.5 インフィマル畳み込み
**内容:** $f \square g$の定義、共役関数の和との双対関係$(f \square g)^* = f^* + g^*$の証明、モロー包絡への接続

- **1. 下限畳み込み**
  - Definition 5.5-1 (下限畳み込み：$f, g : \mathbb{R}^n \to (-\infty, +\infty]$ に対し $(f \mathbin{\square} g)(x) = \inf_{u}\bigl(f(u) + g(x - u)\bigr)$ を $f$ と $g$ の下限畳み込み（infimal convolution）、またはインフィマル畳み込みという)
  - Example 5.5-1 (距離関数：$f = \delta_C$、$g = \|\cdot\|$ とすると、$(f \mathbin{\square} g)(x) = \inf_{u\in C}\|x - u\| = d_C(x)$ である。また $\delta_C \mathbin{\square} \delta_D = \delta_{C + D}$ となる)
  - Proposition 5.5-1 (凸性と共役：$f, g$ を真の関数とする。 (1) $f, g$ が凸ならば、$f \mathbin{\square} g$ は凸である。 (2) つねに次が成り立つ。 $(f \mathbin{\square} g)^* = f^* + g^*$)
  - Proof ((1) $F(x, u) = f(u) + g(x - u)$ は $(x,u)$ の凸関数なので、Proposition 3.3-2 (3) を使う。 (2) 左辺は $\sup_{x, u}\bigl(\langle y, x\rangle - f(u) - g(x - u)\bigr)$ である)

- **2. モロー包絡**
  - Definition 5.5-2 (モロー包絡：$f \in \Gamma_0(\mathbb{R}^n)$、$\gamma > 0$ に対し $e_\gamma f(x) = \inf_u\Bigl(f(u) + \frac{1}{2\gamma}\|x - u\|^2\Bigr)$ を $f$ のモロー包絡（Moreau envelope）、またはモロー＝吉田正則化という)
  - Example 5.5-2 (フーバー関数：$f(x) = |x|$ では、Example 4.5-2 より最小点は $x$ を $\gamma$ だけ $0$ に近づけた点である。代入すると、$|x| \le \gamma$ で $e_\gamma f(x) = x^2/(2\gamma)$、$|x| > \gamma$ で $|x| - \gamma/2$ となる。尖った点が放物線で丸められる。これは統計でフーバー損失と呼ばれる)
  - Proposition 5.5-2 (包絡の有限性：$f \in \Gamma_0$ ならば、$e_\gamma f$ は全体で有限な凸関数で、下限はただ1つの点で達成される)
  - Proof ($u \mapsto f(u) + \|x - u\|^2/(2\gamma)$ は閉真で $1/\gamma$-強凸なので、Theorem 3.6-1 より最小点がただ1つある。凸性は Proposition 5.5-1 (1) である)
  - Remark (畳み込みとの類似：通常の畳み込みは、フーリエ変換で積になります。下限畳み込みは、共役で和になります。この類似は偶然ではなく、$\int$ と積の代数を、$\inf$ と和の代数に置き換えた「熱帯代数」の対応として理解できます)

---

## Chapter 6: フェンシェル双対性
**テーマ:** 主問題と双対問題・双対ギャップ・強双対定理・KKT条件

### §6.1 主問題と双対問題の設定
**内容:** フェンシェル双対問題の定式化と弱双対定理

- **1. 主問題と双対問題**
  - Definition 6.1-1 (フェンシェル双対：次の最小化問題を主問題（primal problem）という。 $p = \inf_{x}\bigl(f(x) + g(Ax)\bigr)$ 次の最大化問題を、そのフェンシェル双対問題（Fenchel dual problem）という。 $d = \sup_{y}\bigl(-f^*(A^\top y) - g^*(-y)\bigr)$ $p - d$ を双対ギャップ（duality gap）という)
  - Example 6.1-1 (等式制約つきの最小ノルム：$Ax = b$ のもとで $\|x\|^2/2$ を最小にする問題は、$f = \|\cdot\|^2/2$、$g = \delta_{\{b\}}$ の場合である。$f^* = f$、$g^*(w) = \langle b, w\rangle$ なので、双対問題は $d = \sup_y\Bigl(\langle b, y\rangle - \frac12\|A^\top y\|^2\Bigr)$ となる。変数の数は、$x$ の $n$ 個から $y$ の $m$ 個に変わる)

- **2. 弱双対定理**
  - Theorem 6.1-1 (弱双対定理：つねに $d \le p$ である)
  - Proof (任意の $x, y$ に対し、ヤング＝フェンシェルの不等式（Theorem 5.1-1）より $f(x) + f^*(A^\top y) \ge \langle A^\top y, x\rangle, g(Ax) + g^*(-y) \ge -\langle y, Ax\rangle$ である)
  - Corollary 6.1-1 (最適性の証明書：$f(x) + g(Ax) = -f^*(A^\top y) - g^*(-y)$ が有限の値で成り立つならば、$x$ は主問題の、$y$ は双対問題の最適解で、$p = d$ である。この等式は、次の2条件と同値である。 $A^\top y \in \partial f(x), \qquad -y \in \partial g(Ax)$)
  - Proof (前半は Theorem 6.1-1 による。等式は、証明の2つの不等式がともに等号であることと同値である。Theorem 5.1-1 の等号条件より、それが後半の2条件である)
  - Example 6.1-2 (最小ノルム解の検証：Example 6.1-1 で $A = (1, 1)$、$b = 2$ とする。$x = (1,1)$、$y = 1$ とすると、$A^\top y = x = \nabla f(x)$ で、$-y \in \partial\delta_{\{b\}}(b) = \mathbb{R}$ である。よって $x$ は最適で、主と双対の値はともに $1$ である)
  - Remark (下界を作るという考え方：最小値が $3$ であることを示すには、値 $3$ をとる点を挙げるだけでは足りません。どの点でも $3$ 以上であることの証明が必要です。双対問題の解は、その証明を与える「証拠」になっています)

### §6.2 強双対定理とスレーターの条件
**内容:** 双対ギャップが零になるための制約想定の条件、相対的内部条件による証明

- **1. フェンシェルの強双対定理**
  - Theorem 6.2-1 (フェンシェル＝ロッカフェラーの双対定理：$Ax_0 \in \mathrm{ri}(\mathrm{dom}\,g)$ となる $x_0 \in \mathrm{ri}(\mathrm{dom}\,f)$ があるとする。このとき $p = d$ である。さらに $p$ が有限ならば、双対問題は最適解をもつ)
  - Proof (摂動した問題の値 $v(u) = \inf_x\bigl(f(x) + g(Ax + u)\bigr)$ を考える。Proposition 3.3-2 (3) より $v$ は凸で、$v(0) = p$ である)
  - Example 6.2-1 (ラッソの双対：$\|Ax - b\|^2/2 + \lambda\|x\|_1$ の最小化では、$f = \lambda\|\cdot\|_1$、$g(w) = \|w - b\|^2/2$ はともに全体で有限なので、仮定は成り立つ。$f^* = \delta_{\{\|z\|_\infty\le\lambda\}}$、$g^*(v) = \|v\|^2/2 + \langle b, v\rangle$ なので、双対問題は $\max_{\|A^\top y\|_\infty\le\lambda}\Bigl(\langle b, y\rangle - \frac12\|y\|^2\Bigr)$ である。これは $b$ を凸多面体に射影する問題にほかならない)

- **2. 和の共役**
  - Corollary 6.2-1 (和の共役：$\mathrm{ri}(\mathrm{dom}\,f) \cap \mathrm{ri}(\mathrm{dom}\,g) \ne \emptyset$ ならば、次が成り立ち、右辺の下限は（有限なら）達成される。 $(f + g)^* = f^* \mathbin{\square} g^*$)
  - Proof ($s$ を固定し、$f_s = f - \langle s, \cdot\rangle$ とする。$f_s^*(y) = f^*(y + s)$ である)

- **3. スレーターの条件**
  - Definition 6.2-1 (凸計画とスレーターの条件：$f_0, f_1, \ldots, f_m$ を $\mathbb{R}^n$ 上の有限な凸関数、$B$ を $k \times n$ 行列、$c \in \mathbb{R}^k$ とする。$f_i(x) \le 0$（$1 \le i \le m$）、$Bx = c$ のもとで $f_0$ を最小にする問題を凸計画問題（convex program）という。$f_i(\hat{x}) < 0$（$1 \le i \le m$）、$B\hat{x} = c$ を満たす $\hat{x}$ があるとき、スレーターの条件（Slater's condition）が成り立つという)
  - Example 6.2-2 (条件が成り立たない例：制約 $x^2 \le 0$ を満たすのは $x = 0$ だけで、$x^2 < 0$ となる点はないので、スレーターの条件は成り立たない。制約 $x^2 \le 1$ では $\hat{x} = 0$ がある)
  - Theorem 6.2-2 (乗数の存在：凸計画問題がスレーターの条件を満たし、最適値 $p$ が有限とする。このとき $\lambda \in \mathbb{R}^m_+$ と $\nu \in \mathbb{R}^k$ で、次を満たすものがある。 $p = \inf_x\Bigl(f_0(x) + \sum_i\lambda_if_i(x) + \langle\nu, Bx - c\rangle\Bigr)$)
  - Proof ($(u, w) \in \mathbb{R}^m \times \mathbb{R}^k$ に対し、$f_i(x) \le u_i$、$Bx - c = w$ のもとでの $f_0$ の下限を $v(u, w)$ とする。$v$ は凸の周辺関数で、$v(0,0) = p$ である)
  - Remark (感度の解釈：$(-\lambda, -\nu)$ は、最適値関数 $v$ の劣勾配です。つまり乗数 $\lambda_i$ は、第 $i$ 制約をゆるめたときに最適値が下がる速さを表します。線形計画で述べた影の価格が、凸計画全体に広がりました)

### §6.3 ラグランジュ双対性との関係
**内容:** ラグランジュ乗数法とフェンシェル双対の統一的な見方、最適化理論との棲み分け

- **1. ラグランジュ双対**
  - Definition 6.3-1 (ラグランジュ関数と双対関数：$\lambda \in \mathbb{R}^m_+$、$\nu \in \mathbb{R}^k$ に対し $L(x, \lambda, \nu) = f_0(x) + \sum_{i=1}^m\lambda_if_i(x) \quad + \langle\nu, Bx - c\rangle$ をラグランジュ関数（Lagrangian）という。$q(\lambda, \nu) = \inf_x L(x,\lambda,\nu)$ を双対関数といい、$\lambda \ge 0$ で $q$ を最大にする問題をラグランジュ双対問題という)
  - Example 6.3-1 (線形計画：$\langle c, x\rangle$ を $Ax \le b$ のもとで最小化する。$L = \langle c + A^\top\lambda, x\rangle - \langle b, \lambda\rangle$ なので、$q(\lambda)$ は $c + A^\top\lambda = 0$ のとき $-\langle b, \lambda\rangle$、それ以外で $-\infty$ である。双対問題は、$A^\top\lambda = -c$、$\lambda \ge 0$ のもとで $-\langle b, \lambda\rangle$ を最大にする問題となる)
  - Corollary 6.3-1 (ラグランジュの強双対性：スレーターの条件が成り立ち、$p$ が有限ならば、次が成り立ち、最大値は達成される。 $p = \max_{\lambda \ge 0,\ \nu} q(\lambda, \nu)$)
  - Proof (Theorem 6.2-2 の $(\lambda, \nu)$ は $q(\lambda,\nu) = p$ を満たす。弱双対性より、これが最大値である)

- **2. フェンシェル双対との統一**
  - Proposition 6.3-1 (錐制約の双対：$K \subset \mathbb{R}^m$ を閉凸錐とする。$b - Ax \in K$ のもとで $f(x)$ を最小にする問題のフェンシェル双対は、次の問題である。 $\sup_{\lambda\in -K^\circ}\ \inf_x\bigl(f(x) + \langle\lambda, Ax - b\rangle\bigr)$)
  - Proof ($g(w) = \delta_K(b - w)$ とすると、問題は $\inf(f(x) + g(Ax))$ である)
  - Example 6.3-2 (2次計画：$Q$ を正定値とし、$\langle Qx, x\rangle/2 + \langle h, x\rangle$ を $Bx = c$ のもとで最小にする。$L$ を $x$ について最小化すると $x = -Q^{-1}(h + B^\top\nu)$ で $q(\nu) = -\frac12\langle Q^{-1}(h + B^\top\nu), h + B^\top\nu\rangle \quad - \langle\nu, c\rangle$ となる。制約のある問題が、制約のない凹2次関数の最大化に変わる)
  - Remark (最適化理論との役割分担：最適化理論では、非凸の問題も含めて、数値解法や最適性条件を実践的に扱います。本章は、凸の場合に双対性がなぜ成り立つかを、分離定理と共役の理論から説明することに重点を置いています)

### §6.4 KKT条件
**内容:** 鞍点条件・相補スラック性・最適性の一階条件の導出

- **1. 鞍点条件**
  - Definition 6.4-1 (ラグランジュ関数の鞍点：$\bar{\lambda} \ge 0$ をもつ $(\bar{x}, \bar{\lambda}, \bar{\nu})$ が、すべての $x$、$\lambda \ge 0$、$\nu$ で $L(\bar{x}, \lambda, \nu) \le L(\bar{x}, \bar{\lambda}, \bar{\nu}) \le L(x, \bar{\lambda}, \bar{\nu})$ を満たすとき、$L$ の鞍点（saddle point）という)
  - Example 6.4-1 (1変数の鞍点：$x \ge 1$ のもとで $x^2$ を最小化する。$f_1 = 1 - x$ で $L = x^2 + \lambda(1 - x)$ である。$(\bar{x}, \bar{\lambda}) = (1, 2)$ では、$L(1, \lambda) = 1$、$L(x, 2) = (x-1)^2 + 1 \ge 1$ となり、鞍点である)
  - Theorem 6.4-1 (鞍点定理：$(\bar{x}, \bar{\lambda}, \bar{\nu})$ が鞍点であることは、$\bar{x}$ が主問題の最適解、$(\bar{\lambda}, \bar{\nu})$ が双対問題の最適解で、$f_0(\bar{x}) = q(\bar{\lambda}, \bar{\nu})$ となることと同値である)
  - Proof ($\displaystyle \sup_{\lambda\ge0,\nu}L(\bar{x}, \lambda, \nu)$ は、$\bar{x}$ が実行可能ならば $f_0(\bar{x})$、そうでなければ $+\infty$ である)

- **2. KKT条件**
  - Definition 6.4-2 (KKT条件：次の4つを、カルーシュ＝キューン＝タッカー条件（Karush-Kuhn-Tucker conditions、KKT条件）という。主実行可能性：$f_i(\bar{x}) \le 0$、$B\bar{x} = c$；双対実行可能性：$\bar{\lambda} \ge 0$；相補性（相補スラック性）：$\bar{\lambda}_if_i(\bar{x}) = 0$；停留性：次の包含が成り立つ。； $0 \in \partial f_0(\bar{x}) + \sum_i\bar{\lambda}_i\partial f_i(\bar{x}) + B^\top\bar{\nu}$)
  - Example 6.4-2 (半平面への射影：$x_1 + x_2 \ge 2$ のもとで $\|x\|^2$ を最小にする。停留性は $2x - \lambda(1,1) = 0$ で $x_1 = x_2 = \lambda/2$ となる。$\lambda = 0$ なら $x = 0$ で実行可能でないので、相補性より制約は等号になり、$x = (1,1)$、$\lambda = 2$ を得る)
  - Theorem 6.4-2 (KKT定理：(1) KKT条件を満たす $(\bar{x}, \bar{\lambda}, \bar{\nu})$ があれば、$\bar{x}$ は最適解である。 (2) スレーターの条件が成り立ち、$\bar{x}$ が最適解ならば、KKT条件を満たす $(\bar{\lambda}, \bar{\nu})$ がある)
  - Proof (すべての関数は有限なので、Theorem 4.3-1 と Theorem 4.4-1 より、停留性は $0 \in \partial_x L(\bar{x}, \bar{\lambda}, \bar{\nu})$ と同じで、$\bar{x}$ が $L(\cdot, \bar{\lambda}, \bar{\nu})$ を最小にすることを意味する)
  - Example 6.4-3 (注水定理：$x \ge 0$、$\displaystyle \sum x_i = 1$ のもとで $\displaystyle -\sum\log(a_i + x_i)$（$a_i > 0$）を最小にする。KKT条件を解くと、定数 $\kappa$ により $x_i = \max(\kappa - a_i, 0)$ となり、$\kappa$ は $\displaystyle \sum x_i = 1$ で定まる。深さ $a_i$ の底をもつ容器に水を注ぐ形で、通信路の電力配分に現れる)
  - Remark (非凸の場合との違い：滑らかな非凸問題でも、KKT条件は適切な制約想定のもとで必要条件になります。しかし十分条件ではありません。凸性があるからこそ、式を解くだけで大域的な最適解が得られます)

### §6.5 ミニマックス定理と鞍点
**内容:** 鞍点と$\max\text{-}\min = \min\text{-}\max$の一致条件、フォン・ノイマンのミニマックス定理のフェンシェル双対性からの導出、シオンのミニマックス定理への一般化

- **1. 鞍点と2つの値**
  - Definition 6.5-1 (鞍点：$K : X \times Y \to \mathbb{R}$ に対し、$(\bar{x}, \bar{y}) \in X \times Y$ がすべての $x, y$ で $K(\bar{x}, y) \le K(\bar{x}, \bar{y}) \le K(x, \bar{y})$ を満たすとき、$K$ の鞍点という)
  - Example 6.5-1 (鞍の形と硬貨合わせ：$K(x,y) = x^2 - y^2$ は原点を鞍点にもつ。$X = Y = \{-1, 1\}$、$K = xy$ では鞍点がない。実際 $\displaystyle \min_x\max_y xy = 1$、$\displaystyle \max_y\min_x xy = -1$ である)
  - Proposition 6.5-1 (ミニマックス不等式：つねに $\displaystyle \sup_y\inf_x K \le \inf_x\sup_y K$ が成り立つ。鞍点があれば、両辺は $K(\bar{x},\bar{y})$ に等しい)
  - Proof (任意の $x', y'$ で $\displaystyle \inf_x K(x, y') \le K(x', y') \le \sup_y K(x', y)$ なので、不等式が従う)

- **2. フォン・ノイマンのミニマックス定理**
  - Theorem 6.5-1 (フォン・ノイマンのミニマックス定理：$X \subset \mathbb{R}^n$、$Y \subset \mathbb{R}^m$ を空でないコンパクト凸集合、$A$ を $m \times n$ 行列とする。このとき次が成り立ち、鞍点が存在する。 $\min_{x\in X}\max_{y\in Y}\langle Ax, y\rangle = \max_{y\in Y}\min_{x\in X}\langle Ax, y\rangle$)
  - Proof ($f = \delta_X$、$g = \sigma_Y$ とおくと、左辺は $\inf_x(f(x) + g(Ax))$ である。$g$ は全体で有限なので、Theorem 6.2-1 の仮定は成り立つ)
  - Example 6.5-2 (硬貨合わせの混合戦略：$X = Y = \Delta_2$、$A$ を対角成分 $1$、非対角成分 $-1$ の行列とする。$\bar{x} = \bar{y} = (1/2, 1/2)$ では $A\bar{x} = 0$、$A^\top\bar{y} = 0$ なので鞍点で、ゲームの値は $0$ である)

- **3. シオンのミニマックス定理**
  - Definition 6.5-2 (準凸関数：凸集合上の関数 $h$ のレベル集合 $\{h \le \alpha\}$ がすべて凸のとき、$h$ を準凸（quasiconvex）という。$-h$ が準凸のとき準凹（quasiconcave）という)
  - Example 6.5-3 (準凸だが凸でない関数：$\sqrt{|x|}$ はレベル集合が区間なので準凸だが、凸でない。単調な関数は、準凸かつ準凹である)
  - Lemma 6.5-1 (2点の補題：$X$ をコンパクト凸、$Y$ を凸とし、$K(\cdot, y)$ は下半連続な準凸、$K(x, \cdot)$ は上半連続な準凹とする。$\displaystyle \min_x\max\{K(x,y_1), K(x,y_2)\} > \alpha$ ならば、線分 $[y_1,y_2]$ のある $y_0$ で $\displaystyle \min_x K(x, y_0) > \alpha$ となる)
  - Proof (そのような $y_0$ がないと仮定する。$\displaystyle \alpha < \beta < \min_x\max\{K(x,y_1),K(x,y_2)\}$ をとり、$C_z = \{x \mid K(x,z) \le \alpha\}$、$D_z = \{x \mid K(x,z) \le \beta\}$ とする)
  - Theorem 6.5-2 (シオンのミニマックス定理：Lemma 6.5-1 の仮定のもとで、次が成り立つ。 $\min_{x\in X}\sup_{y\in Y}K(x,y) = \sup_{y\in Y}\min_{x\in X}K(x,y)$)
  - Proof (下半連続関数はコンパクト集合上で最小値をとる（Theorem 3.2-3）。左辺は右辺以上なので、$\alpha <$ 左辺ならば $\alpha \le$ 右辺を示せばよい)
  - Remark (ゲーム理論と敵対的学習：フォン・ノイマンの定理は1928年に証明され、ゲーム理論の出発点になりました。2人零和ゲームでは、混合戦略の均衡がつねに存在します。近年は、生成モデルや頑健な学習の定式化として、ミニマックス問題が広く現れます)

---

## Chapter 7: 単調作用素と凸解析
**テーマ:** 単調作用素・劣微分の単調性・極大単調性・ミンティの定理

### §7.1 単調作用素の定義と例
**内容:** 単調作用素・狭義単調作用素の定義、勾配写像・劣微分の例

- **1. 集合値写像と単調性**
  - Definition 7.1-1 (グラフ・定義域・逆：$T$ のグラフを $\mathrm{gra}\,T = \{(x,u) \mid u \in Tx\}$、定義域を $\mathrm{dom}\,T = \{x \mid Tx \ne \emptyset\}$、値域を $\displaystyle \mathrm{ran}\,T = \bigcup_x Tx$ と定める。逆 $T^{-1}$ は、グラフの2成分を入れ替えて定まる作用素である)
  - Example 7.1-1 (符号の作用素：$T = \partial|\cdot|$ は、$x < 0$ で $\{-1\}$、$0$ で $[-1,1]$、$x > 0$ で $\{1\}$ である。逆 $T^{-1}$ は、$[-1,1]$ を定義域とし、$N_{[-1,1]}$ に一致する)
  - Definition 7.1-2 (単調作用素：すべての $(x,u), (y,v) \in \mathrm{gra}\,T$ で $\langle u - v, x - y\rangle \ge 0$ が成り立つとき、$T$ を単調（monotone）という。$x \ne y$ でつねに真の不等号ならば狭義単調、右辺を $\mu\|x - y\|^2$（$\mu > 0$）に置き換えた不等式が成り立つならば $\mu$-強単調（strongly monotone）という)
  - Example 7.1-2 (線形作用素と回転：$Tx = Mx$ では、条件は $\langle Md, d\rangle \ge 0$、すなわち対称部分 $(M + M^\top)/2$ が半正定値であることである。$90$ 度の回転は $\langle Md, d\rangle = 0$ なので単調だが、狭義単調でなく、どの凸関数の勾配でもない（行列が対称でない）)

- **2. 凸関数から生まれる単調作用素**
  - Proposition 7.1-1 (劣微分の単調性：真凸関数 $f$ の劣微分 $\partial f$ は単調である。$f$ が $\mu$-強凸ならば、$\partial f$ は $\mu$-強単調である)
  - Proof ($u \in \partial f(x)$、$v \in \partial f(y)$ とする。$f(y) \ge f(x) + \langle u, y - x\rangle$ と $f(x) \ge f(y) + \langle v, x - y\rangle$ を足すと単調性を得る)
  - Proposition 7.1-2 (ヤコビ行列による判定：$F : \mathbb{R}^n \to \mathbb{R}^n$ を $C^1$ 級とする。$F$ が単調であることは、すべての $x$ で $DF(x) + DF(x)^\top$ が半正定値であることと同値である)
  - Proof (単調ならば $\langle F(x + td) - F(x), td\rangle \ge 0$ で、$t^2$ で割り $t \to 0$ とすると $\langle DF(x)d, d\rangle \ge 0$ である)
  - Remark (経済学とネットワーク：単調性は、価格が上がると供給が増える、電圧を上げると電流が増える、といった「逆らわない応答」を表します。交通流や電気回路の平衡状態は、単調作用素の零点として定式化できます)

### §7.2 劣微分の極大単調性
**内容:** 閉真凸関数の劣微分が極大単調作用素であることの証明

- **1. 極大単調性**
  - Definition 7.2-1 (極大単調作用素：単調作用素 $T$ のグラフが、他の単調作用素のグラフに真に含まれないとき、$T$ を極大単調（maximal monotone）という。すなわち、すべての $(y,v) \in \mathrm{gra}\,T$ で $\langle u - v, x - y\rangle \ge 0$ ならば $(x,u) \in \mathrm{gra}\,T$ である)
  - Example 7.2-1 (跳びを埋める：$x < 0$ で $-1$、$x > 0$ で $1$、$x = 0$ で $0$ という関数は単調だが、極大でない。$(0, 1/2)$ を付け加えても単調だからである。$x = 0$ の値を区間 $[-1,1]$ 全体にした $\partial|\cdot|$ は極大単調である)
  - Proposition 7.2-1 (極大単調作用素の性質：$T$ を極大単調とする。 (1) 各 $Tx$ は閉凸集合である。 (2) $\mathrm{gra}\,T$ は閉集合である。 (3) $T^{-1}$ と、正の定数倍 $\gamma T$ も極大単調である)
  - Proof ((1)(2) 極大性より $\mathrm{gra}\,T$ は、$(y,v) \in \mathrm{gra}\,T$ にわたる条件 $\langle u - v, x - y\rangle \ge 0$ の共通部分である。各条件は $(x,u)$ の閉集合を定め、$x$ を固定すると $u$ の閉半空間（または全空間）である)
  - Proposition 7.2-2 (連続な単調写像：$F : \mathbb{R}^n \to \mathbb{R}^n$ が連続で単調ならば、極大単調である)
  - Proof ($(x,u)$ がすべての $y$ で $\langle u - F(y), x - y\rangle \ge 0$ を満たすとする。$y = x - td$（$t > 0$）とおいて $t$ で割ると $\langle u - F(x - td), d\rangle \ge 0$ である)

- **2. 劣微分の極大単調性**
  - Theorem 7.2-1 (劣微分の極大単調性：$f \in \Gamma_0(\mathbb{R}^n)$ ならば、$\partial f$ は極大単調である)
  - Proof ($(x,u)$ が $\mathrm{gra}\,\partial f$ のすべての点と単調性の不等式を満たすとする。$f(z) + \|z - x - u\|^2/2$ は閉真で強凸なので、Theorem 3.6-1 より最小点 $z$ をもつ)
  - Example 7.2-2 (法線錐：空でない閉凸集合 $C$ に対し、$N_C = \partial\delta_C$ は極大単調である。上の証明の点 $z$ は、射影 $P_C(x + u)$ にあたる)
  - Remark (閉性を外すと：$f$ が下半連続でないと、$\partial f$ は極大でなくなることがあります。区間 $(-1,1)$ で $0$、端点で $1$ の関数では、端点の劣微分が空になります)

### §7.3 ミンティの定理
**内容:** 極大単調作用素の値域条件と解の存在定理

- **1. フィッツパトリック関数**
  - Definition 7.3-1 (フィッツパトリック関数：グラフが空でない単調作用素 $T$ に対し $F_T(x,u) = \sup_{(y,v)\in\mathrm{gra}\,T} \bigl(\langle x, v\rangle + \langle y, u\rangle - \langle y, v\rangle\bigr)$ を $T$ のフィッツパトリック関数（Fitzpatrick function）という)
  - Example 7.3-1 (恒等作用素：$T = I$ では、上限の中身は $\langle x + u, y\rangle - \|y\|^2$ で、$y = (x+u)/2$ で最大になる。よって $F_I(x,u) = \|x + u\|^2/4$ である。$F_I(x,u) - \langle x,u\rangle = \|x - u\|^2/4$ は非負で、$u = x$ のとき $0$ になる)
  - Lemma 7.3-1 (フィッツパトリックの不等式：$T$ が極大単調ならば、$F_T \in \Gamma_0(\mathbb{R}^{2n})$ で、すべての $(x,u)$ で $F_T(x,u) \ge \langle x,u\rangle$ が成り立つ。等号は $(x,u) \in \mathrm{gra}\,T$ のとき、かつそのときに限る)
  - Proof (次の恒等式が成り立つ)

- **2. ミンティの定理**
  - Theorem 7.3-1 (ミンティの定理：単調作用素 $T$ が極大単調であることは、$\mathrm{ran}(I + T) = \mathbb{R}^n$ と同値である)
  - Proof (値域が全体とする。$(x,u)$ が $\mathrm{gra}\,T$ と単調性の不等式を満たせば、$x + u \in y + Ty$ となる $y$ がある)
  - Corollary 7.3-1 (レゾルベント：$T$ を極大単調、$\gamma > 0$ とする。$J_{\gamma T} = (I + \gamma T)^{-1}$ は全体で定義された1価写像で、堅非拡大である)
  - Proof ($\gamma T$ は極大単調なので、Theorem 7.3-1 より定義域は全体である)

- **3. 解の存在定理**
  - Theorem 7.3-2 (値域に関する存在定理：$T$ を極大単調とする。$\mathrm{dom}\,T$ が有界であるか、$T$ が強単調ならば、$\mathrm{ran}\,T = \mathbb{R}^n$ である)
  - Proof ($T - w$ を考えれば、$0 \in \mathrm{ran}\,T$ を示せばよい)
  - Example 7.3-2 (変分不等式の解：$C$ を空でないコンパクト凸集合、$F$ を単調でリプシッツ連続な写像とする。$T = F + N_C$ は極大単調である（後述の Theorem 7.4-1）。定義域は $C$ で有界なので、$0 \in T\bar{x}$ の解がある。すなわち、すべての $z \in C$ で $\langle F(\bar{x}), z - \bar{x}\rangle \ge 0$ となる $\bar{x} \in C$ が存在する)
  - Remark (無限次元と偏微分方程式：ミンティの定理は、本来ヒルベルト空間で成り立ちます。非線形の楕円型方程式や発展方程式の解の存在は、この定理を使って示されます。非線形半群の理論では、極大単調作用素が生成作用素の役割を果たします)

### §7.4 単調作用素の零点問題と最適化
**内容:** $0 \in T(x)$の形の問題と凸最適化の接続、関数解析への展望

- **1. 零点問題**
  - Definition 7.4-1 (零点：$0 \in Tx$ を満たす $x$ を $T$ の零点（zero）といい、その全体を $\mathrm{zer}\,T$ と書く)
  - Example 7.4-1 (最小化と変分不等式：$f \in \Gamma_0$ の最小点の全体は $\mathrm{zer}\,\partial f$ である。閉凸集合 $C$ と写像 $F$ に対し、$\mathrm{zer}(F + N_C)$ は、変分不等式 $\langle F(x), z - x\rangle \ge 0$（$z \in C$）の解の全体である)
  - Proposition 7.4-1 (零点集合の形：$T$ が極大単調ならば、$\mathrm{zer}\,T$ は閉凸集合である)
  - Proof (極大性より、$0 \in Tx$ は、すべての $(y,v) \in \mathrm{gra}\,T$ で $\langle v, y - x\rangle \ge 0$ となることと同値である。各条件は $x$ の閉半空間（または全空間）を定める)

- **2. 和の極大性と分割**
  - Theorem 7.4-1 (リプシッツ写像との和：$A$ を極大単調、$B : \mathbb{R}^n \to \mathbb{R}^n$ を単調でリプシッツ連続とする。このとき $A + B$ は極大単調である)
  - Proof ($B$ のリプシッツ定数を $L$ とし、$\gamma L < 1$ となる $\gamma > 0$ をとる。$x + \gamma(Ax + Bx) \ni w$ は $x = J_{\gamma A}(w - \gamma Bx)$ と同値である)
  - Example 7.4-2 (鞍点作用素：$f \in \Gamma_0(\mathbb{R}^n)$ とし、$Bx = c$ のもとでの $f$ の最小化を考える。 $T(x,\nu) = (\partial f(x) + B^\top\nu,\ c - Bx)$ は、$\partial f \times 0$ と、歪対称な行列をもつアフィン写像の和なので、Theorem 7.4-1 より極大単調である。$T$ の零点は、停留性 $0 \in \partial f(x) + B^\top\nu$ と実行可能性 $Bx = c$、すなわちKKT条件の解である)
  - Proposition 7.4-2 (不動点による表現：$A$ を極大単調、$B$ を1価写像、$\gamma > 0$ とする。$0 \in Ax + Bx$ は、次の式と同値である。 $x = J_{\gamma A}(x - \gamma Bx)$)
  - Proof (右の式は $x - \gamma Bx \in x + \gamma Ax$、すなわち $-Bx \in Ax$ と同値である)
  - Remark (関数解析への展望：ここで述べた理論は、ヒルベルト空間でそのまま成り立つものが多くあります。関数解析で学ぶ弱収束を使うと、無限次元の最適化や偏微分方程式に適用できます。有限次元で使ったコンパクト性は、弱コンパクト性に置き換わります)

---

## Chapter 8: 近接作用素と凸最適化アルゴリズム
**テーマ:** 近接作用素・モロー包絡・劣勾配法・近接点法・分割法・ADMM

### §8.1 近接作用素の定義と性質
**内容:** モロー包絡とインフィマル畳み込みの関係、近接作用素の定義、非拡大性の証明

- **1. 近接作用素**
  - Definition 8.1-1 (近接作用素：$f \in \Gamma_0(\mathbb{R}^n)$、$\gamma > 0$ に対し $\mathrm{prox}_{\gamma f}(x) = \mathrm{argmin}_u\Bigl(f(u) + \frac{\|u - x\|^2}{2\gamma}\Bigr)$ を近接作用素（proximal operator）、または近接写像という)
  - Example 8.1-1 (射影は近接作用素：$f = \delta_C$（$C$ は空でない閉凸集合）では、$C$ 上で $\|u - x\|^2$ を最小にするので、$\mathrm{prox}_{\gamma\delta_C} = P_C$ である)
  - Proposition 8.1-1 (レゾルベントとしての表示：$p = \mathrm{prox}_{\gamma f}(x)$ は、$(x - p)/\gamma \in \partial f(p)$ と同値である。すなわち次が成り立つ。 $\mathrm{prox}_{\gamma f} = (I + \gamma\,\partial f)^{-1}$)
  - Proof (最小点の条件は、Theorem 4.5-1 と Theorem 4.3-1 より $0 \in \partial f(p) + (p - x)/\gamma$ である)
  - Theorem 8.1-1 (近接作用素の非拡大性：$p = \mathrm{prox}_{\gamma f}x$、$q = \mathrm{prox}_{\gamma f}y$ とすると、次が成り立つ。 $\|p - q\|^2 \le \langle x - y, p - q\rangle$ とくに $\mathrm{prox}_{\gamma f}$ は非拡大である)
  - Proof ($\partial f$ は極大単調（Theorem 7.2-1）なので、Proposition 8.1-1 と Corollary 7.3-1 を使う。後半はコーシー＝シュワルツの不等式による)

- **2. モロー包絡の滑らかさ**
  - Theorem 8.1-2 (モロー包絡の勾配：$e_\gamma f$ は全体で微分可能で、次が成り立つ。 $\nabla e_\gamma f(x) = \frac{x - \mathrm{prox}_{\gamma f}(x)}{\gamma}$ $\nabla e_\gamma f$ は定数 $1/\gamma$ のリプシッツ連続である。また $e_\gamma f$ と $f$ は、最小値と最小点の集合が一致する)
  - Proof ($p = \mathrm{prox}_{\gamma f}x$、$q = \mathrm{prox}_{\gamma f}y$、$g = (x - p)/\gamma \in \partial f(p)$ とする)
  - Example 8.1-2 (絶対値の包絡の勾配：Example 5.5-2 のフーバー関数の導関数は、$|x| \le \gamma$ で $x/\gamma$、それ以外で $\mathrm{sgn}\,x$ である。これは $[-1,1]$ への $x/\gamma$ の射影で、Theorem 8.1-2 の式と一致する)
  - Remark (後退オイラー法との関係：$p = \mathrm{prox}_{\gamma f}x$ は $(p - x)/\gamma \in -\partial f(p)$ と書けます。これは勾配流 $x'(t) \in -\partial f(x(t))$ の後退オイラー法の1ステップです)

### §8.2 モローの分解定理
**内容:** 近接作用素と共役関数の近接作用素の和による分解、射影との関係

- **1. 分解定理**
  - Theorem 8.2-1 (モローの分解定理：$f \in \Gamma_0(\mathbb{R}^n)$、$\gamma > 0$ とすると、すべての $x$ で次が成り立つ。 $x = \mathrm{prox}_{\gamma f}(x) + \gamma\,\mathrm{prox}_{f^*/\gamma}(x/\gamma)$ とくに $x = \mathrm{prox}_f x + \mathrm{prox}_{f^*}x$ である)
  - Proof ($p = \mathrm{prox}_{\gamma f}x$、$q = (x - p)/\gamma$ とする。Proposition 8.1-1 より $q \in \partial f(p)$ である。Theorem 5.4-2 より $p \in \partial f^*(q)$ となる)
  - Example 8.2-1 (絶対値の場合：$f = |\cdot|$ では $f^* = \delta_{[-1,1]}$ である。分解は、$x$ を「しきい値処理した値」と「$[-1,1]$ への射影」に分ける。$x = 3$ なら $3 = 2 + 1$、$x = 0.5$ なら $0.5 = 0 + 0.5$ である)

- **2. 射影との関係**
  - Corollary 8.2-1 (錐への分解：$K$ を閉凸錐とする。すべての $x$ は $x = P_Kx + P_{K^\circ}x$ と分解され、$\langle P_Kx, P_{K^\circ}x\rangle = 0$ である)
  - Proof ($f = \delta_K$ では $f^* = \delta_{K^\circ}$（Example 5.2-3）なので、分解式は Theorem 8.2-1 である。$p = P_Kx$、$q = x - p$ とすると、Proposition 8.1-1 より $q \in \partial\delta_K(p)$ である)
  - Example 8.2-2 (部分空間と象限：$K = V$ が部分空間なら $K^\circ = V^\perp$ で、通常の直交分解になる。$K = \mathbb{R}^n_+$ なら、$x$ を正の部分 $\max(x,0)$ と負の部分 $\min(x,0)$ に分ける式である)

- **3. 包絡の分解**
  - Proposition 8.2-1 (包絡の恒等式：$f \in \Gamma_0(\mathbb{R}^n)$ に対して次が成り立つ。 $e_1f(x) + e_1f^*(x) = \frac12\|x\|^2$)
  - Proof ($p = \mathrm{prox}_fx$、$q = x - p = \mathrm{prox}_{f^*}x$ とする。$q \in \partial f(p)$ なので $f(p) + f^*(q) = \langle p, q\rangle$ である)
  - Remark (計算上の効用：分解定理により、$f$ と $f^*$ の一方の近接作用素が計算できれば、他方も計算できます。ノルムの近接作用素が、双対ノルムの球への射影から得られるのはその例です。主問題と双対問題のどちらでアルゴリズムを組むかを、自由に選べます)

### §8.3 近接作用素の計算例
**内容:** $L^1$ノルム・指示関数（$=$射影）・二次関数の近接作用素の具体計算

- **1. 分離できる関数**
  - Proposition 8.3-1 (分離和と平行移動：(1) $\displaystyle f(x) = \sum_i f_i(x_i)$（$f_i \in \Gamma_0(\mathbb{R})$）ならば、近接作用素は成分ごとの $\mathrm{prox}_{\gamma f_i}(x_i)$ である。 (2) $g(x) = f(x - a)$ ならば、次が成り立つ。 $\mathrm{prox}_{\gamma g}(x) = a + \mathrm{prox}_{\gamma f}(x - a)$)
  - Proof ((1) 目的関数が、成分ごとの関数の和に分かれる。(2) $u = a + w$ とおくと、$w$ についての最小化は $x - a$ の近接点の定義になる)
  - Example 8.3-1 (L1ノルム：ソフトしきい値処理：$f(x) = \lambda\|x\|_1$ では、Example 4.5-2 と Proposition 8.3-1 より、第 $i$ 成分は $\mathrm{sgn}(x_i)\max(|x_i| - \gamma\lambda,\ 0)$ となる。これをソフトしきい値処理（soft thresholding）という。小さい成分は正確に $0$ になる)

- **2. 指示関数と2次関数**
  - Example 8.3-2 (射影の公式：非負象限では $\max(x,0)$、箱 $[l,u]$ では $\min(\max(x,l),u)$ である。アフィン集合 $\{x \mid Ax = b\}$（$A$ の行は1次独立）では $x - A^\top(AA^\top)^{-1}(Ax - b)$ である。この点は制約を満たし、$x$ との差は $\mathrm{Ker}\,A$ に直交する)
  - Example 8.3-3 (2次関数：$Q$ を半正定値対称とし、$f(x) = \langle Qx,x\rangle/2 + \langle b,x\rangle$ とする。最小点の条件 $Qp + b + (p - x)/\gamma = 0$ より $\mathrm{prox}_{\gamma f}(x) = (I + \gamma Q)^{-1}(x - \gamma b)$ である。$I + \gamma Q$ は正定値なので、つねに解ける)

- **3. ノルムの近接作用素**
  - Proposition 8.3-2 (ノルムの近接作用素：ノルム $\nu$ の双対ノルムの単位球を $B^*$ とすると、次が成り立つ。 $\mathrm{prox}_{\gamma\nu}(x) = x - \gamma P_{B^*}(x/\gamma)$)
  - Proof (Proposition 5.2-1 より $\nu^* = \delta_{B^*}$ である。指示関数の近接作用素は射影なので、Theorem 8.2-1 から従う)
  - Example 8.3-4 (ブロックしきい値処理：ユークリッドノルムでは $B^*$ は単位球なので $\mathrm{prox}_{\gamma\|\cdot\|}(x) = \Bigl(1 - \frac{\gamma}{\max(\|x\|, \gamma)}\Bigr)x$ となる。$\|x\| \le \gamma$ ならばベクトル全体が $0$ になる。変数の組をまとめて選ぶグループ正則化で使われる)
  - Remark (行列の場合：行列の特異値の和（核ノルム）の近接作用素は、特異値にソフトしきい値処理を行うことで得られます。低ランク行列の復元や、推薦システムの行列補完で中心的な役割を果たします)

### §8.4 劣勾配法
**内容:** 非平滑凸最適化への勾配法の拡張、ステップサイズの選択と収束速度の評価

- **1. 射影劣勾配法**
  - Definition 8.4-1 (射影劣勾配法：$f$ を $\mathbb{R}^n$ 上の有限な凸関数、$C$ を空でない閉凸集合とする。$x_0 \in C$ と刻み幅 $t_k > 0$ に対し、$g_k \in \partial f(x_k)$ を選んで $x_{k+1} = P_C(x_k - t_kg_k)$ とする反復を射影劣勾配法（projected subgradient method）という)
  - Example 8.4-1 (関数値は増えることがある：$f(x) = |x|$、$C = \mathbb{R}$、$x_0 = 0.5$、$t_k = 1$ とすると、$x_1 = -0.5$、$x_2 = 0.5$ と振動し、最小点に収束しない。刻み幅を小さくしていく必要がある)
  - Lemma 8.4-1 (基本不等式：射影劣勾配法の反復は、次を満たす。 $\|x_{k+1} - \bar{x}\|^2 \le \|x_k - \bar{x}\|^2 \quad - 2t_k(f(x_k) - f^*_C) \quad + t_k^2\|g_k\|^2$)
  - Proof (射影は非拡大（Theorem 2.1-3）で $P_C\bar{x} = \bar{x}$ なので、左辺は $\|x_k - t_kg_k - \bar{x}\|^2$ 以下である。これを展開し、$\langle g_k, x_k - \bar{x}\rangle \ge f(x_k) - f(\bar{x})$ を使う)

- **2. 刻み幅と収束の速さ**
  - Theorem 8.4-1 (最良値の評価：$\|g_k\| \le G$、$\|x_0 - \bar{x}\| \le R$ とする。このとき次が成り立つ。 $\min_{k<N}f(x_k) - f^*_C \le \frac{R^2 + G^2\sum_{k<N}t_k^2}{2\sum_{k<N}t_k}$)
  - Proof (Lemma 8.4-1 を $k < N$ で足すと、距離の項が打ち消し合って $2\sum_{k<N}t_k(f(x_k) - f^*_C) \le R^2 + G^2\sum_{k<N}t_k^2$ となる。左辺の $f(x_k)$ を最小値に置き換える)
  - Corollary 8.4-1 (刻み幅の選び方：Theorem 8.4-1 の仮定のもとで次が成り立つ。 (1) $t_k \to 0$ かつ $\displaystyle \sum t_k = \infty$ ならば、最良値は $f^*_C$ に収束する。 (2) 反復回数 $N$ を決めて $t_k = R/(G\sqrt{N})$ とすると、次が成り立つ。 $\min_{k<N}f(x_k) - f^*_C \le \frac{RG}{\sqrt{N}}$)
  - Proof ((1) $t_k \to 0$ と $\displaystyle \sum t_k = \infty$ より、$\displaystyle \sum t_k^2/\sum t_k \to 0$ である。右辺は $0$ に収束する。(2) 右辺に代入する)
  - Example 8.4-2 (ポリャックの刻み幅：最小値 $f^*_C$ がわかっている場合、$t_k = (f(x_k) - f^*_C)/\|g_k\|^2$ とする。Lemma 8.4-1 より $\|x_{k+1} - \bar{x}\|^2 \le \|x_k - \bar{x}\|^2 - \frac{(f(x_k) - f^*_C)^2}{\|g_k\|^2}$ となるので、距離は単調に減り、$f(x_k) \to f^*_C$ である。$f(x) = |x|$ では、1回で最小点に到達する)
  - Remark (速さの限界：上の評価で誤差を $\varepsilon$ 以下と保証するには、$1/\varepsilon^2$ に比例する回数の反復が必要になります。精度を1桁上げると、回数は100倍です。次節の分割法は、関数が滑らかな部分をもつといった構造を利用します)

### §8.5 近接点法と前向き後向き分割
**内容:** 和の構造を持つ凸問題への分割アルゴリズム、ダグラス＝ラクフォード分割法

- **1. 近接点法**
  - Lemma 8.5-1 (堅非拡大写像の反復：$T : \mathbb{R}^n \to \mathbb{R}^n$ が堅非拡大で不動点をもつならば、$z_{k+1} = Tz_k$ は $T$ のある不動点に収束する)
  - Proof (堅非拡大性は、次の不等式と同値である)
  - Theorem 8.5-1 (近接点法の収束：$A$ を零点をもつ極大単調作用素、$\gamma > 0$ とする。$x_{k+1} = J_{\gamma A}x_k$ は $A$ のある零点に収束する)
  - Proof ($J_{\gamma A}$ は堅非拡大で（Corollary 7.3-1）、不動点の全体は $\mathrm{zer}\,A$ である（Proposition 7.4-2）。Lemma 8.5-1 を使う)
  - Example 8.5-1 (絶対値の最小化：$A = \partial|\cdot|$ では、反復はソフトしきい値処理で、毎回 $\gamma$ ずつ $0$ に近づく。$|x_0| \le N\gamma$ ならば $N$ 回以内に最小点 $0$ に到達する)

- **2. 前向き後向き分割**
  - Lemma 8.5-2 (余強圧性：$f$ を $\mathbb{R}^n$ 上の微分可能な凸関数で、$\nabla f$ が定数 $L > 0$ のリプシッツ連続とする。このとき次が成り立つ。 $\langle\nabla f(x) - \nabla f(y), x - y\rangle \quad \ge \frac1L\|\nabla f(x) - \nabla f(y)\|^2$)
  - Proof (微積分の基本定理とリプシッツ性から $\varphi(z + h) \le \varphi(z) + \langle\nabla\varphi(z), h\rangle + L\|h\|^2/2$ が、$\varphi(z) = f(z) - \langle\nabla f(x), z\rangle$ に対して成り立つ)
  - Theorem 8.5-2 (前向き後向き分割の収束：$f$ を Lemma 8.5-2 の関数、$g \in \Gamma_0(\mathbb{R}^n)$ とし、$f + g$ が最小点をもつとする。$0 < \gamma < 2/L$ のとき $x_{k+1} = \mathrm{prox}_{\gamma g}\bigl(x_k - \gamma\nabla f(x_k)\bigr)$ は、$f + g$ のある最小点に収束する)
  - Proof ($S$ を最小点の集合とすると、Theorem 4.3-1 と Proposition 7.4-2 より、$S$ は反復写像の不動点の全体である。$s \in S$ をとり、$\Delta_k = \nabla f(x_k) - \nabla f(s)$ とする)
  - Example 8.5-2 (反復ソフトしきい値法：$\|Ax - b\|^2/2 + \lambda\|x\|_1$ では $\nabla f = A^\top(Ax - b)$ で、$L$ は $A^\top A$ の最大固有値である。反復は、勾配のステップの後にソフトしきい値処理をするもので、ISTA（iterative shrinkage-thresholding algorithm）と呼ばれる)

- **3. ダグラス＝ラクフォード分割**
  - Theorem 8.5-3 (ダグラス＝ラクフォード法の収束：$A, B$ を極大単調とし、$0 \in Ax + Bx$ が解をもつとする。$\gamma > 0$ と $z_0$ に対し $x_k = J_{\gamma B}z_k, w_k = J_{\gamma A}(2x_k - z_k), z_{k+1} = z_k + w_k - x_k$ とすると、$z_k$ はある $\bar{z}$ に収束し、$x_k$ は解 $J_{\gamma B}\bar{z}$ に収束する)
  - Proof ($R_A = 2J_{\gamma A} - I$、$R_B = 2J_{\gamma B} - I$ は、レゾルベントの堅非拡大性より非拡大である。反復は $z_{k+1} = Tz_k$、$T = (I + R_AR_B)/2$ と書ける。非拡大写像 $N$ に対し $(I+N)/2$ は堅非拡大なので、$T$ は堅非拡大である)
  - Remark (加速法：前向き後向き分割の関数値の誤差は $1/k$ の程度です。直前の2点を外挿する工夫（ネステロフの加速、FISTA）を加えると $1/k^2$ になります。反復1回の計算量はほとんど変わりません)

### §8.6 ADMM（交互方向乗数法）
**内容:** 制約付き問題への分散的アルゴリズムの構成と収束性、ダグラス＝ラクフォード法との関係

- **1. アルゴリズムの構成**
  - Definition 8.6-1 (ADMM：$\rho > 0$ に対し、拡張ラグランジュ関数を $L_\rho(x,z,y) = f(x) + g(z) \quad + \langle y, Ax + Bz - c\rangle \quad + \frac{\rho}{2}\|Ax + Bz - c\|^2$ と定める。$x$、$z$ の順に $L_\rho$ を最小化し、次いで $y$ を $y + \rho(Ax + Bz - c)$ に更新する反復を交互方向乗数法（alternating direction method of multipliers、ADMM）という)
  - Example 8.6-1 (ラッソ：$\|Dx - b\|^2/2 + \lambda\|z\|_1$、$x - z = 0$ とする。$x$ の更新は連立1次方程式 $(D^\top D + \rho I)x = D^\top b + \rho z - y$ を解くことで、$z$ の更新は $x + y/\rho$ へのしきい値 $\lambda/\rho$ のソフトしきい値処理である)

- **2. 収束定理**
  - Theorem 8.6-1 (ADMMの収束：$L_0$ が鞍点 $(\bar{x},\bar{z},\bar{y})$ をもち、各部分問題が解をもつとする。残差 $r_k = Ax_k + Bz_k - c$ と目的値 $p_k = f(x_k) + g(z_k)$ は、次を満たす。 $r_k \to 0, \qquad p_k \to \bar{p}$ ここで $\bar{p} = f(\bar{x}) + g(\bar{z})$ は最適値である)
  - Proof (1回の更新を、$(x,z,y)$ から $(x',z',y')$ と書き、$r' = Ax' + Bz' - c$、$h = B(z' - z)$ とする)

- **3. ダグラス＝ラクフォード法との関係**
  - Theorem 8.6-2 (ADMMとダグラス＝ラクフォード法：$f, g \in \Gamma_0(\mathbb{R}^n)$、制約を $x = z$ とする。$s_k = x_{k+1} + y_k/\rho$ とおくと、$s_k$ は $A = \partial f$、$B = \partial g$、$\gamma = 1/\rho$ のダグラス＝ラクフォード法の反復になる)
  - Proof (この場合の更新は、次のように書ける)
  - Remark (分散最適化：データを多数の計算機に分けて持つ場合、ADMMでは各計算機が自分の部分問題を解き、結果を集めて平均や射影を取ります。1回の通信で小さなベクトルを交換するだけで済むので、統計や機械学習の大規模計算で広く使われています)
