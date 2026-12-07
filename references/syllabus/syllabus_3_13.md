# 3-13: 位相幾何学

**前提科目:** 2-5（位相空間論）、3-8（群論II）

---

## Chapter 1: ホモトピー
**テーマ:** 連続変形とホモトピー型

### §1.1 ホモトピーの定義
**内容:** 写像や空間の連続変形と同値性の概念

- **1. ホモトピックな写像**
  - Definition 1.1-1 (ホモトピー：位相空間 $X, Y$ の間の連続写像 $f, g : X \to Y$ に対し、連続写像 $H : X \times I \to Y$ で $H(x, 0) = f(x), H(x, 1) = g(x)$ （すべての $x \in X$）を満たすものが存在するとき、$f$ と $g$ はホモトピック（homotopic）であるといい、$f \simeq g$ と書く)
  - Example 1.1-1 (直線ホモトピー：任意の位相空間 $X$ と連続写像 $f, g : X \to \mathbb{R}^n$ に対し、 $H(x, t) = (1 - t)f(x) + t\,g(x)$ は $X \times I$ 上の連続写像で、$H(x, 0) = f(x)$、$H(x, 1) = g(x)$ を満たす。したがって $f \simeq g$ である)
  - Proposition 1.1-1 (ホモトピー関係は同値関係：位相空間 $X$ から $Y$ への連続写像全体の集合の上で、ホモトピー関係 $\simeq$ は同値関係である。すなわち、次が成り立つ)
  - Proof ((1) $H(x, t) = f(x)$ は連続で、$f$ から $f$ へのホモトピーである。 (2) $H$ を $f$ から $g$ へのホモトピーとする)
  - Proposition 1.1-2 (合成とホモトピー：連続写像 $f_0, f_1 : X \to Y$ と $g_0, g_1 : Y \to Z$ について、$f_0 \simeq f_1$ かつ $g_0 \simeq g_1$ ならば、次が成り立つ)
  - Proof ($F$ を $f_0$ から $f_1$ へ、$G$ を $g_0$ から $g_1$ へのホモトピーとする。 $K(x, t) = G(F(x, t), t)$ は、連続写像 $(x, t) \mapsto (F(x, t), t)$ と $G$ の合成であるから連続である)
  - Example 1.1-2 (円周の回転と恒等写像：単位円周 $S^1 = \{z \in \mathbb{C} : |z| = 1\}$ 上で、$R_\theta(z) = e^{i\theta}z$ を角 $\theta$ の回転とする)

- **2. ホモトピー同値**
  - Definition 1.1-2 (ホモトピー同値：連続写像 $f : X \to Y$ がホモトピー同値写像（homotopy equivalence）であるとは、連続写像 $g : Y \to X$ で $g \circ f \simeq \mathrm{id}_X, f \circ g \simeq \mathrm{id}_Y$ を満たすものが存在することをいう)
  - Example 1.1-3 ($\mathbb{R}^n$ は 1 点とホモトピー同値：$f : \mathbb{R}^n \to \{0\}$ を定値写像、$g : \{0\} \to \mathbb{R}^n$ を包含写像とする。$f \circ g = \mathrm{id}_{\{0\}}$ である)
  - Proposition 1.1-3 (ホモトピー同値は同値関係：位相空間のホモトピー同値 $\simeq$ は、反射律・対称律・推移律を満たす)
  - Proof (反射律は $\mathrm{id}_X$ を用い、対称律は Definition 1.1-2 の条件が $f$ と $g$ について対称であることから従う。 推移律を示す)
  - Example 1.1-4 (円環は円周とホモトピー同値：円環 $A = \{z \in \mathbb{C} : 1 \leqq |z| \leqq 2\}$ と、包含写像 $i : S^1 \to A$、写像 $r : A \to S^1$、$r(z) = z/|z|$ を考える。$r \circ i = \mathrm{id}_{S^1}$ である)
  - Remark (ホモトピー不変量という見方：同相な空間はホモトピー同値ですが、Example 1.1-3 と Example 1.1-4 のように、逆は成り立ちません。ホモトピー同値な空間を「同じ形」とみなすと、空間の分類はずっと粗くなります)

### §1.2 可縮空間
**内容:** 一点とホモトピー同値になる空間の性質

- **1. 可縮空間の定義と例**
  - Definition 1.2-1 (可縮空間：位相空間 $X$ が 1 点からなる空間とホモトピー同値であるとき、$X$ は可縮（contractible）であるという)
  - Example 1.2-1 ($\mathbb{R}^n$ と閉円板は可縮：Example 1.1-3 により $\mathbb{R}^n$ は可縮である。閉円板 $D^n = \{x \in \mathbb{R}^n : |x| \leqq 1\}$ も、同様に可縮である)
  - Proposition 1.2-1 (可縮性の同値条件：空でない位相空間 $X$ について、次は同値である。 (1) $X$ は可縮である)
  - Proof ((1) ならば (2)：$f : X \to \{*\}$、$g : \{*\} \to X$ が Definition 1.1-2 を満たすとし、$x_0 = g(*)$ とおく)
  - Example 1.2-2 (星形集合は可縮：$C \subset \mathbb{R}^n$ が点 $x_0 \in C$ に関して星形（$C$ の各点 $x$ について、線分 $x_0 x$ が $C$ に含まれる）であるとき、 $H(x, t) = (1 - t)x + t\,x_0$ は $C$ の中の連続写像で、$H(x, 0) = x$、$H(x, 1) = x_0$ を満たす)

- **2. 可縮でない空間**
  - Proposition 1.2-2 (可縮空間は弧状連結：可縮な位相空間は弧状連結である)
  - Proof ($X$ を可縮とする。Proposition 1.2-1 により、$x_0 \in X$ と、$H(x, 0) = x$、$H(x, 1) = x_0$ を満たす連続写像 $H : X \times I \to X$ が存在する)
  - Example 1.2-3 (非連結な空間は可縮でない：2 点からなる離散空間 $S^0 = \{-1, 1\}$ は、弧状連結でないから、Proposition 1.2-2 により可縮でない。同様に、$\mathbb{R} \setminus \{0\}$（2 つの開半直線の和）や、2 つの離れた閉区間の和 $[0, 1] \cup [2, 3]$ も可縮でない)
  - Remark (可縮性と連結性の違い：可縮ならば弧状連結ですが、逆は成り立ちません。$S^1$ は弧状連結ですが可縮でなく、その理由は「円を 1 周するループが 1 点につぶれない」ことにあります)

### §1.3 レトラクション
**内容:** 空間の一部への変形レトラクトとその性質

- **1. レトラクションと変形レトラクト**
  - Definition 1.3-1 (レトラクション：位相空間 $X$ の部分空間 $A$ への連続写像 $r : X \to A$ が、 $r(a) = a \quad (a \in A)$ を満たすとき、$r$ をレトラクション（retraction）という。レトラクションが存在するとき、$A$ は $X$ のレトラクト（retract）であるという)
  - Example 1.3-1 ($\mathbb{R}^2 \setminus \{0\}$ の中の円周：単位円周 $S^1$ は $\mathbb{R}^2 \setminus \{0\}$ のレトラクトである。実際、 $r(x) = \frac{x}{|x|}$ は $\mathbb{R}^2 \setminus \{0\}$ から $S^1$ への連続写像で、$|x| = 1$ のとき $r(x) = x$ を満たす)
  - Proposition 1.3-1 (レトラクトの性質：$A$ が $X$ のレトラクトであるとき、次が成り立つ。 (1) 任意の連続写像 $g : A \to Y$ は、連続写像 $\hat{g} : X \to Y$ に拡張できる（$\hat{g}|_A = g$）)
  - Proof ((1) $r : X \to A$ をレトラクションとし、$\hat{g} = g \circ r$ とおく。$\hat{g}$ は連続で、$a \in A$ に対し $\hat{g}(a) = g(r(a)) = g(a)$ である)
  - Definition 1.3-2 (変形レトラクト：位相空間 $X$ の部分空間 $A$ に対し、連続写像 $H : X \times I \to X$ で次を満たすものが存在するとき、$A$ を $X$ の変形レトラクト（deformation retract）といい、$H$ を変形レトラクションという)
  - Example 1.3-2 ($S^{n-1}$ は $\mathbb{R}^n \setminus \{0\}$ の変形レトラクト：$n \geqq 1$ とし、$X = \mathbb{R}^n \setminus \{0\}$、$A = S^{n-1}$ とする)
  - Proposition 1.3-2 (変形レトラクトはホモトピー同値：$A$ が $X$ の変形レトラクトならば、包含写像 $i : A \to X$ はホモトピー同値写像であり、$A \simeq X$ である)
  - Proof ($H$ を変形レトラクションとし、$r(x) = H(x, 1)$ とおく。$r$ は $X$ から $A$ への連続写像で、$H(a, 1) = a$ より $r|_A = \mathrm{id}_A$、すなわち $r \circ i = \mathrm{id}_A$ である)

- **2. 変形レトラクトの応用**
  - Example 1.3-3 (穴あき平面と円周：Example 1.3-2 の $n = 2$ の場合、$S^1$ は $\mathbb{R}^2 \setminus \{0\}$ の変形レトラクトで、Proposition 1.3-2 により $\mathbb{R}^2 \setminus \{0\} \simeq S^1$ である)
  - Example 1.3-4 (レトラクトだが変形レトラクトでない例：$X = [0, 1] \cup [2, 3]$、$A = \{0\}$ とする。定値写像 $X \to A$ はレトラクションであるから、$A$ は $X$ のレトラクトである)
  - Remark (変形レトラクトの有用性：変形レトラクトに帰着すると、空間を小さく単純にでき、基本群の計算は大幅に楽になります)

## Chapter 2: 基本群
**テーマ:** ループのホモトピー類と群構造

### §2.1 道とループ
**内容:** 道（パス）の演算とループの定義

- **1. 道の定義と結合**
  - Definition 2.1-1 (道：位相空間 $X$ の道（path）とは、連続写像 $\gamma : I \to X$ のことである。$\gamma(0)$ を始点、$\gamma(1)$ を終点という)
  - Example 2.1-1 (線分と円周の道：$\mathbb{R}^n$ の 2 点 $a, b$ に対し、$\gamma(t) = (1 - t)a + t\,b$ は $a$ から $b$ への道（線分）である)
  - Definition 2.1-2 (道の結合：道 $\alpha, \beta : I \to X$ が $\alpha(1) = \beta(0)$ を満たすとき、$\alpha$ と $\beta$ の結合（concatenation）$\alpha * \beta : I \to X$ を、次で定める)
  - Example 2.1-2 (2 本の線分の結合：$\mathbb{R}^2$ の道 $\alpha(t) = (t, 0)$（$(0, 0)$ から $(1, 0)$）と $\beta(t) = (1, t)$（$(1, 0)$ から $(1, 1)$）は $\alpha(1) = \beta(0)$ を満たす)
  - Proposition 2.1-1 (道の結合は道：$\alpha, \beta$ が $\alpha(1) = \beta(0)$ を満たす道ならば、$\alpha * \beta$ は $\alpha(0)$ から $\beta(1)$ への道である)
  - Proof ($[0, 1/2]$ と $[1/2, 1]$ は $I$ の閉集合で、$I$ を覆う)

- **2. ループと基点**
  - Definition 2.1-3 (ループ：道 $\gamma : I \to X$ が $\gamma(0) = \gamma(1) = x_0$ を満たすとき、$\gamma$ をループ（loop）、$x_0$ をその基点（base point）という。すべての $t$ で値が $x_0$ である道を定値ループといい、$c_{x_0}$ と書く)
  - Example 2.1-3 (ループの例：$S^1$ の中の $\gamma_n(t) = e^{2\pi i n t}$（$n \in \mathbb{Z}$）は、基点 $1$ のループで、$n > 0$ のとき反時計回りに $n$ 周、$n)
  - Definition 2.1-4 (逆道：道 $\gamma : I \to X$ に対し、 $\bar{\gamma}(t) = \gamma(1 - t)$ で定まる道 $\bar{\gamma}$ を、$\gamma$ の逆道（inverse path）という。$\bar{\gamma}$ は $\gamma(1)$ から $\gamma(0)$ への道である)
  - Example 2.1-4 (行って戻る道：$\gamma(t) = e^{2\pi i t}$ の逆道は $\bar{\gamma}(t) = e^{2\pi i (1 - t)} = e^{-2\pi i t}$ で、時計回りに 1 周するループである)
  - Example 2.1-5 (道の結合は結合律を満たさない：$\alpha, \beta, \gamma$ を、つながる道とすると、 $((\alpha * \beta) * \gamma)(1/2) = (\alpha * \beta)(1) = \beta(1), (\alpha * (\beta * \gamma))(1/2) = \alpha(1) = \beta(0)$ である)
  - Remark (道の演算を群にするために：Example 2.1-5 が示すように、道の結合は「道そのもの」の演算としては、結合律・単位元・逆元のいずれも成り立ちません。しかし、これらの違いは「道のスピードの違い」や「行って戻る無駄な動き」にすぎず、連続変形で解消できます)

### §2.2 基本群の定義
**内容:** ループのホモトピー類がなす群構造

- **1. 道ホモトピー**
  - Definition 2.2-1 (道ホモトピー：$x_0$ から $x_1$ への 2 つの道 $\alpha, \beta : I \to X$ が道ホモトピック（path homotopic）であるとは、連続写像 $F : I \times I \to X$ で $F(t, 0) = \alpha(t), \quad F(t, 1) = \beta(t) \quad (t \in I), F(0, s) = x_0, \quad F(1, s) = x_1 \quad (s \in I)$ を満たすものが存在することをいい、$\alpha \simeq_p \beta$ と書く)
  - Example 2.2-1 (凸集合の中の道ホモトピー：$\mathbb{R}^n$ の凸集合 $C$ の中で、同じ端点をもつ任意の 2 つの道 $\alpha, \beta$ は道ホモトピックである)
  - Proposition 2.2-1 (道ホモトピーは同値関係：同じ端点をもつ道の集合の上で、道ホモトピー $\simeq_p$ は同値関係である)
  - Proof (反射律は $F(t, s) = \alpha(t)$ による。対称律は、$F$ に対して $F'(t, s) = F(t, 1 - s)$ を用いる)
  - Lemma 2.2-1 (再パラメータ化：$\varphi : I \to I$ を $\varphi(0) = 0$、$\varphi(1) = 1$ を満たす連続写像とする。このとき、任意の道 $\alpha$ に対して、次が成り立つ)
  - Proof ($F(t, s) = \alpha\bigl((1 - s)\varphi(t) + s\,t\bigr)$ とおく。$(1 - s)\varphi(t) + s\,t \in I$ で、$F$ は連続である)
  - Example 2.2-2 (速さを変えた道：$\mathbb{R}^2$ の道 $\alpha(t) = (t, t^2)$ と $\varphi(t) = t^2$ について、$\alpha \circ \varphi (t) = (t^2, t^4)$ は、放物線 $y = x^2$ 上を、より遅く出発して進む道である)
  - Proposition 2.2-2 (道ホモトピー類の演算：空間 $X$ の道 $\alpha, \beta, \gamma$ について、結合が定義されるとき、次が成り立つ。 (1) $\alpha \simeq_p \alpha'$ かつ $\beta \simeq_p \beta'$ ならば、$\alpha * \beta \simeq_p \alpha' * \beta'$)
  - Proof ((1) $F$ を $\alpha \simeq_p \alpha'$ の、$G$ を $\beta \simeq_p \beta'$ の道ホモトピーとする)

- **2. 基本群の定義と群構造**
  - Definition 2.2-2 (基本群：位相空間 $X$ と点 $x_0 \in X$ に対し、$x_0$ を基点とするループの道ホモトピー類全体の集合に、演算 $[\alpha][\beta] = [\alpha * \beta]$ を与えたものを、$X$ の $x_0$ における基本群（fundamental group）といい、$\pi_1(X, x_0)$ と書く)
  - Example 2.2-3 (凸集合の基本群は自明：$C$ を $\mathbb{R}^n$ の空でない凸集合とし、$x_0 \in C$ とする。$x_0$ を基点とする任意のループ $\alpha$ は、Example 2.2-1 により、同じ端点をもつ定値ループ $c_{x_0}$ に道ホモトピックである)
  - Theorem 2.2-1 (基本群は群である：$\pi_1(X, x_0)$ は、$[c_{x_0}]$ を単位元、$[\bar{\alpha}]$ を $[\alpha]$ の逆元とする群である)
  - Proof (演算が well-defined であることは、Proposition 2.2-2 (1) による。結合律は (2)、単位元 $[c_{x_0}]$ の性質は (3)、逆元の存在は (4) による。ループの結合はループであるから、演算は $\pi_1(X, x_0)$ の中で閉じている)
  - Proposition 2.2-3 (誘導準同型：連続写像 $f : X \to Y$ が $f(x_0) = y_0$ を満たすとき、 $f_* : \pi_1(X, x_0) \to \pi_1(Y, y_0), \qquad f_*([\alpha]) = [f \circ \alpha]$ は well-defined な群準同型である（$f_*$ を $f$ の誘導準同型という）)
  - Proof ($f \circ \alpha$ は $y_0$ を基点とするループである)
  - Example 2.2-4 (定値写像と同相写像の誘導準同型：$f : X \to Y$ が定値写像 $f \equiv y_0$ ならば、$f \circ \alpha = c_{y_0}$ であるから、$f_*$ は自明な準同型（すべての元を単位元に送る準同型）である)
  - Proposition 2.2-4 (レトラクトと基本群：$A$ が $X$ のレトラクトで、$x_0 \in A$、$i : A \to X$ が包含写像、$r : X \to A$ がレトラクションであるとき、$i_* : \pi_1(A, x_0) \to \pi_1(X, x_0)$ は単射、$r_* : \pi_1(X, x_0) \to \pi_1(A, x_0)$ は全射である)
  - Proof ($r \circ i = \mathrm{id}_A$ であるから、Proposition 2.2-3 により $r_* \circ i_* = (r \circ i)_* = \mathrm{id}$ である。したがって、$i_*$ は左逆写像をもち単射、$r_*$ は右逆写像をもち全射である)
  - Remark (基本群の歴史と非可換性：基本群は、1895 年にポアンカレが「位相幾何学（Analysis situs）」で導入した最初のホモトピー不変量です（そのため、ポアンカレ群ともよばれます）。ループの結合は、一般には可換ではありません)

### §2.3 基点の変更
**内容:** 基点による同型性と単連結空間の定義

- **1. 基点の変更による同型**
  - Theorem 2.3-1 (基点変更の同型：$\gamma$ を $x_0$ から $x_1$ への道とするとき、 $\varphi_\gamma : \pi_1(X, x_0) \to \pi_1(X, x_1), \ \varphi_\gamma([\alpha]) = [\bar{\gamma} * \alpha * \gamma]$ は群の同型写像である)
  - Proof ($\bar{\gamma} * \alpha * \gamma$ は $x_1$ を基点とするループで、$\varphi_\gamma$ は Proposition 2.2-2 (1) により well-defined である)
  - Example 2.3-1 (道の取り方による違いは共役：$\gamma$ が $x_0$ を基点とするループのとき、$\varphi_\gamma$ は $\pi_1(X, x_0)$ の自己同型で、 $\varphi_\gamma(a) = [\gamma]^{-1}\,a\,[\gamma]$ （$a \in \pi_1(X, x_0)$）と、共役による写像（内部自己同型）になる)
  - Proposition 2.3-1 (ホモトピックな写像の誘導準同型：$H : X \times I \to Y$ を連続写像 $f, g : X \to Y$ の間のホモトピー、$x_0 \in X$ とし、$h(s) = H(x_0, s)$ を $f(x_0)$ から $g(x_0)$ への道とする。このとき、次が成り立つ)
  - Proof ($\alpha$ を $x_0$ を基点とするループとし、$K(t, s) = H(\alpha(t), s)$ とおく)
  - Corollary 2.3-1 (ホモトピー同値と基本群：$f : X \to Y$ がホモトピー同値写像ならば、任意の $x_0 \in X$ に対し、次は群の同型写像である。 $f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))$ 特に、ホモトピー同値な弧状連結空間の基本群は同型である)
  - Proof ($g : Y \to X$ を $f$ のホモトピー逆写像とする。 準備：$x_1 = g(f(x_0))$ とおく)
  - Example 2.3-2 (変形レトラクトの基本群：Example 1.1-4 により、包含写像 $i : S^1 \to A$ は円環 $A = \{1 \leqq |z| \leqq 2\}$ からのホモトピー同値で、$i_* : \pi_1(S^1, 1) \to \pi_1(A, 1)$ は同型である)

- **2. 単連結空間**
  - Definition 2.3-1 (単連結空間：弧状連結で、ある（したがってすべての）$x_0 \in X$ について $\pi_1(X, x_0)$ が自明群である位相空間 $X$ を、単連結（simply connected）であるという)
  - Example 2.3-3 (凸集合の単連結性：$\mathbb{R}^n$ の空でない凸集合（$\mathbb{R}^n$、$D^n$、立方体 $[0, 1]^n$ など）は、線分で結ばれるから弧状連結で、Example 2.2-3 により基本群が自明であるから、単連結である)
  - Proposition 2.3-2 (可縮空間は単連結：可縮な位相空間は単連結である)
  - Proof ($X$ を可縮とする。Proposition 1.2-2 により $X$ は弧状連結である。$X$ から 1 点空間 $\{*\}$ へのホモトピー同値写像に Corollary 2.3-1 を適用すると、$\pi_1(X, x_0) \cong \pi_1(\{*\}, *)$ である)
  - Proposition 2.3-3 (単連結性の同値条件：弧状連結な位相空間 $X$ について、次は同値である。 (1) $X$ は単連結である)
  - Proof ((1) ならば (2)：$\alpha, \beta$ を $x_0$ から $x_1$ への道とする)
  - Remark (単連結性と「穴」：直感的には、単連結な空間には「ループが引っかかる 1 次元の穴」がありません。$\mathbb{R}^2 \setminus \{0\}$ は、原点という穴をもつため単連結ではなく、基本群は $\mathbb{Z}$ になります（§3.1）)

## Chapter 3: 円周の基本群と応用
**テーマ:** 最初の計算例と重要な応用、ジョルダン曲線定理

### §3.1 円周の基本群
**内容:** 実数直線への道の持ち上げを用いた円周の基本群の計算

- **1. 円周の持ち上げと巻き数**
  - Definition 3.1-1 (指数写像：連続写像 $p : \mathbb{R} \to S^1$ を $p(t) = e^{2\pi i t}$ で定め、指数写像という。$p(s + t) = p(s)p(t)$ が成り立ち、$p(t) = 1$ となるのは、$t \in \mathbb{Z}$ のときに限る)
  - Example 3.1-1 (指数写像の値：$p(0) = 1$、$p(1/4) = i$、$p(1/2) = -1$、$p(1) = 1$ である。逆像は $p^{-1}(1) = \mathbb{Z}$、$p^{-1}(-1) = \mathbb{Z} + 1/2$ で、一般に $p(t + n) = p(t)$（$n \in \mathbb{Z}$）が成り立つ)
  - Lemma 3.1-1 (指数写像による持ち上げ：(1) 連続写像 $F : I \times I \to S^1$ と、$p(t_0) = F(0, 0)$ を満たす $t_0 \in \mathbb{R}$ に対し、 $p \circ \tilde{F} = F, \qquad \tilde{F}(0, 0) = t_0$ を満たす連続写像 $\tilde{F} : I \times I \to \mathbb{R}$ が、ただ 1 つ存在する)
  - Proof (一意性：2 つの持ち上げ $\tilde{F}_1, \tilde{F}_2$ に対し、$p(\tilde{F}_1) = p(\tilde{F}_2)$ より、連続関数 $\tilde{F}_1 - \tilde{F}_2$ は整数値をとる)
  - Definition 3.1-2 (巻き数：$S^1$ の閉じた道 $\gamma : I \to S^1$（$\gamma(0) = \gamma(1)$）と、その持ち上げ $\tilde{\gamma}$ に対し、 $\deg \gamma = \tilde{\gamma}(1) - \tilde{\gamma}(0)$ を、$\gamma$ の巻き数（winding number、写像次数 degree）という)
  - Example 3.1-2 (巻き数の計算：$\gamma_n(t) = e^{2\pi i n t}$ は、$\tilde{\gamma}_n(t) = nt$ と持ち上げられる（$p(nt) = \gamma_n(t)$、$\tilde{\gamma}_n(0) = 0$）から、$\deg \gamma_n = n$ である)

- **2. 円周の基本群の計算**
  - Theorem 3.1-1 ($\pi_1(S^1, 1) \cong \mathbb{Z}$：円周の基本群について、巻き数を対応させる写像 $\Phi : \pi_1(S^1, 1) \to \mathbb{Z}, \qquad \Phi([\gamma]) = \deg \gamma$ は、群の同型写像である)
  - Proof (各ループ $\gamma$ の、$0$ から出発する持ち上げを $\tilde{\gamma}$ とすると、$\Phi([\gamma]) = \tilde{\gamma}(1)$ である)
  - Example 3.1-3 (ループの積の計算：Theorem 3.1-1 により、$[\gamma_m][\gamma_n] = [\gamma_{m+n}]$ である)
  - Corollary 3.1-1 (円周は単連結でも可縮でもない：$S^1$ は単連結ではなく、可縮でもない。したがって、$S^1$ は 1 点とホモトピー同値でない)
  - Proof (Theorem 3.1-1 により $\pi_1(S^1, 1) \cong \mathbb{Z}$ は自明群でないから、$S^1$ は単連結でない。可縮空間は単連結であるから（Proposition 2.3-2）、$S^1$ は可縮でない)
  - Example 3.1-4 (穴あき平面と円環の基本群：Example 2.3-2 により、$\mathbb{R}^2 \setminus \{0\}$ と円環 $A = \{1 \leqq |z| \leqq 2\}$ は $S^1$ とホモトピー同値であるから、基本群は $\mathbb{Z}$ である)
  - Remark (巻き数と複素積分：巻き数は、3-2 複素解析I の周回積分とも結びついています)

### §3.2 代数学の基本定理
**内容:** 基本群を用いた代数学の基本定理の証明

- **1. 原点まわりの巻き数**
  - Definition 3.2-1 (原点のまわりの巻き数：閉じた道 $f : I \to \mathbb{C} \setminus \{0\}$（$f(0) = f(1)$）に対し、 $n(f) = \deg \frac{f}{|f|}$ を、$f$ の原点のまわりの巻き数という。ここで $f/|f|$ は $S^1$ の閉じた道である)
  - Example 3.2-1 (巻き数の計算：$r > 0$ と $k \in \mathbb{Z}$ に対し、$f(t) = r e^{2\pi i k t}$ では $f/|f| = e^{2\pi i k t}$ であるから、$n(f) = k$ である)
  - Lemma 3.2-1 (巻き数のホモトピー不変性：連続写像 $F : I \times I \to \mathbb{C} \setminus \{0\}$ が、すべての $s \in I$ で $F(0, s) = F(1, s)$ を満たすとき、$n(F(\cdot, s))$ は $s$ によらない)
  - Proof ($G = F/|F| : I \times I \to S^1$ に Lemma 3.1-1 (1) を適用して、持ち上げ $\tilde{G}$ をとる)
  - Example 3.2-2 (円周が原点を囲むかどうか：$f_a(t) = a + e^{2\pi i t}$（$a \in \mathbb{C}$、$|a| \ne 1$）は、中心 $a$、半径 $1$ の円周を 1 周する道である)
  - Lemma 3.2-2 (近い閉曲線の巻き数：$f, g : I \to \mathbb{C} \setminus \{0\}$ を閉じた道とする。すべての $t \in I$ に対して $|g(t) - f(t)| が成り立つならば、$n(f) = n(g)$ である)
  - Proof ($F(t, s) = (1 - s)f(t) + s\,g(t)$ とおく。$|F(t, s)| \geqq |f(t)| - s|g(t) - f(t)| \geqq |f(t)| - |g(t) - f(t)| > 0$ である（$s \leqq 1$ と仮定による）)
  - Example 3.2-3 (摂動しても巻き数は変わらない：$f(t) = e^{4\pi i t}$（$n(f) = 2$）と、$g(t) = e^{4\pi i t} + 0.3\,e^{2\pi i t}$ について、$|g(t) - f(t)| = 0.3)

- **2. 代数学の基本定理の証明**
  - Theorem 3.2-1 (代数学の基本定理：$n \geqq 1$ 次の複素係数多項式 $p(z)$ は、$\mathbb{C}$ に少なくとも 1 つの根をもつ)
  - Proof (最高次の係数で割って、$p(z) = z^n + a_{n-1}z^{n-1} + \cdots + a_0$ としてよい。$p$ が根をもたないと仮定する)
  - Example 3.2-4 ($z^2 + 1$ の根の位置：$p(z) = z^2 + 1$ について、$r = 0$ では $p(0) = 1$ で巻き数は $0$ である)
  - Remark (位相的証明の核心：この証明の核心は、定数写像の巻き数が $0$、$z^n$ の巻き数が $n$ であり、両者は円周の基本群 $\mathbb{Z}$ の異なる元に対応して、連続変形で移り合えない、という点にあります)

### §3.3 ブラウワーの不動点定理
**内容:** レトラクションの非存在から導かれる不動点定理

- **1. 円板から円周へのレトラクションの非存在**
  - Lemma 3.3-1 (円板から円周へのレトラクションは存在しない：連続写像 $r : D^2 \to S^1$ で、すべての $x \in S^1$ について $r(x) = x$ を満たすものは存在しない。すなわち、$S^1$ は $D^2$ のレトラクトではない)
  - Proof (レトラクション $r$ が存在すると仮定し、$i : S^1 \to D^2$ を包含写像とする)
  - Example 3.3-1 (中心を除くとレトラクションが存在する：穴あき円板 $D^2 \setminus \{0\}$ に対しては、$r(x) = x/|x|$ が $S^1$ へのレトラクションである（Example 1.3-1）。Lemma 3.3-1 は、中心 $0$ を含めた円板全体では、このような連続写像が存在しないことを述べている)

- **2. ブラウワーの不動点定理**
  - Theorem 3.3-1 (ブラウワーの不動点定理（2 次元）：連続写像 $f : D^2 \to D^2$ は、少なくとも 1 つの不動点 $x$（$f(x) = x$）をもつ)
  - Proof (不動点をもたないと仮定する。$u(x) = x - f(x)$ は、すべての $x \in D^2$ で $u(x) \neq 0$ を満たす連続写像である)
  - Example 3.3-2 (不動点の具体例：$f(x, y) = \dfrac{1}{2}(1 - y^2,\ x)$ は $D^2$ から $D^2$ への連続写像である。実際、$x^2 \leqq 1 - y^2$ により $|f|^2 \leqq \dfrac{1}{4}(1 - y^2)(2 - y^2) \leqq \dfrac{1}{2}$ である)
  - Example 3.3-3 (仮定が必要な理由：円周 $S^1$ 上の $f(z) = -z$ は不動点をもたない。これは $S^1$ が円板でないからである)
  - Corollary 3.3-1 (円板と同相な空間の不動点：$X$ が $D^2$ と同相ならば、任意の連続写像 $g : X \to X$ は不動点をもつ)
  - Proof ($h : X \to D^2$ を同相写像とすると、$f = h \circ g \circ h^{-1} : D^2 \to D^2$ は連続で、Theorem 3.3-1 により $f(y) = y$ となる $y$ が存在する)
  - Example 3.3-4 (正の行列の固有ベクトル：成分がすべて正の $3 \times 3$ 行列 $M$ に対し、$\Delta = \{x \in \mathbb{R}^3 : x_i \geqq 0,\ x_1 + x_2 + x_3 = 1\}$ は、凸な平面三角形であるから $D^2$ と同相である)
  - Remark (高次元への拡張と非構成性：$n$ 次元の閉円板 $D^n$ についても、同じ定理が成り立ちます。証明には、基本群のかわりに高次のホモロジー群が必要になります（4-9 代数的トポロジー）)

### §3.4 ボルスク＝ウラムの定理
**内容:** 球面からユークリッド空間への連続写像に関する定理

- **1. 奇写像と巻き数**
  - Definition 3.4-1 (奇写像：球面 $S^m \subset \mathbb{R}^{m+1}$ から $\mathbb{R}^k$ への写像 $h$ が奇写像（odd map）であるとは、すべての $x \in S^m$ について $h(-x) = -h(x)$ が成り立つことをいう)
  - Example 3.4-1 (奇写像の例：$S^1 \subset \mathbb{C}$ から $S^1$ への写像 $h(z) = z^k$ は、$k$ が奇数のとき奇写像（$(-z)^k = -z^k$）で、$k$ が偶数のとき奇写像でない（$(-z)^k = z^k$）。共役をとる写像 $h(z) = \bar{z}$ も奇写像である)
  - Lemma 3.4-1 (奇写像の巻き数は奇数：$h : S^1 \to S^1$ が連続な奇写像ならば、閉じた道 $\gamma(t) = h(e^{2\pi i t})$ の巻き数 $\deg \gamma$ は奇数である)
  - Proof ($\gamma(1) = h(1) = \gamma(0)$ であるから、$\gamma$ は閉じた道である)
  - Lemma 3.4-2 (拡張できる写像の巻き数は 0：$h : S^1 \to S^1$ が、連続写像 $H : D^2 \to S^1$ に拡張できる（$H|_{S^1} = h$）ならば、$\gamma(t) = h(e^{2\pi i t})$ の巻き数は $0$ である)
  - Proof ($F(t, s) = H(s\,e^{2\pi i t})$ は $I \times I$ から $S^1 \subset \mathbb{C} \setminus \{0\}$ への連続写像で、$F(0, s) = H(s) = F(1, s)$ を満たす)
  - Example 3.4-2 (恒等写像は拡張できない：$h = \mathrm{id}_{S^1}$ の巻き数は $1$ であるから、Lemma 3.4-2 により $h$ は $D^2$ から $S^1$ への連続写像に拡張できない。これは、Lemma 3.3-1（円板から円周へのレトラクションは存在しない）の別証明を与える)

- **2. ボルスク＝ウラムの定理**
  - Theorem 3.4-1 (ボルスク＝ウラムの定理（2 次元）：連続写像 $f : S^2 \to \mathbb{R}^2$ に対し、次を満たす点 $x \in S^2$ が存在する)
  - Proof (すべての $x$ で $f(x) \neq f(-x)$ と仮定する。 $g(x) = \frac{f(x) - f(-x)}{|f(x) - f(-x)|}$ は $S^2$ から $S^1$ への連続写像で、$g(-x) = -g(x)$ を満たす)
  - Example 3.4-3 (ボルスク＝ウラムの定理の例と応用：$f(x, y, z) = (x, y)$ のとき、$f(p) = f(-p)$ となるのは $x = y = 0$ のときで、北極と南極 $(0, 0, \pm 1)$ である)

- **3. ハム・サンドイッチ定理**
  - Theorem 3.4-2 (ハム・サンドイッチ定理（2 次元）：面積が有限で正の、2 つの可測集合 $A_1, A_2 \subset \mathbb{R}^2$ に対し、直線 $L$ で、$L$ の両側で、$A_1$ と $A_2$ の面積を、ともに二等分するものが存在する)
  - Proof ($\mu$ を面積（ルベーグ測度）とする。$u = (u_1, u_2, u_3) \in S^2$ に対し、 $H_u = \{x \in \mathbb{R}^2 : u_1x_1 + u_2x_2 とおく)
  - Example 3.4-4 (2 つの円板の二等分：$A_1$ を中心 $(0, 0)$、$A_2$ を中心 $(4, 0)$、ともに半径 $1$ の円板とする。中心を通る直線 $y = 0$ は、各円板を面積 $\pi/2$ ずつの 2 つの半円板に分けるから、$A_1, A_2$ を同時に二等分する)
  - Remark (ボルスク＝ウラムの定理の一般化と意義：ボルスク＝ウラムの定理は、一般に、連続写像 $S^n \to \mathbb{R}^n$ について成り立ちます。$n \geqq 3$ の場合は、基本群ではなく、ホモロジー群や写像度（4-9 代数的トポロジー）を用います)

### §3.5 ジョルダン曲線定理
**内容:** アイレンベルクの判定法による弧の非分離性とジョルダン曲線定理の証明

- **1. 弧は平面を分けない**
  - Definition 3.5-1 (弧と単純閉曲線：閉区間 $[0, 1]$ と同相な平面の部分集合を弧（単純弧、arc）、円周 $S^1$ と同相な部分集合を単純閉曲線（ジョルダン曲線、Jordan curve）という)
  - Example 3.5-1 (複雑な単純閉曲線：円周や多角形の周は単純閉曲線である。コッホ雪片の境界も単純閉曲線で、どの点でも接線をもたず、長さは無限大である)
  - Lemma 3.5-1 (有界な成分と対数：$K \subset \mathbb{C}$ をコンパクト集合、$U$ を $\mathbb{C} \setminus K$ の有界な連結成分とし、$a \in U$、$b \notin \bar{U}$ とする。このとき、$K$ 上で次を満たす連続関数 $g$ は存在しない。 $\frac{z - a}{z - b} = e^{g(z)}$)
  - Proof (そのような $g$ があるとする。ティーツェの拡張定理により、$g$ を $\mathbb{C}$ 上の連続関数 $G$ に拡張する。$z \in \bar{U}$ では $h(z) = (z - b) e^{G(z)}$、$z \notin U$ では $h(z) = z - a$ と定める)
  - Theorem 3.5-1 (弧の補集合は連結：$A$ が弧ならば、$\mathbb{C} \setminus A$ は連結である)
  - Proof ($A$ はコンパクトなので、$\mathbb{C} \setminus A$ の非有界な成分は1つだけである。有界な成分 $U$ があるとし、$a \in U$ と非有界な成分の点 $b$ をとる。$b \notin \bar{U}$ である)
  - Corollary 3.5-1 (成分の境界：$J$ が単純閉曲線で $\mathbb{C} \setminus J$ が連結でないならば、どの連結成分 $U$ の境界も $J$ 全体である)
  - Proof ($\partial U \subset J$ である。$\partial U \neq J$ ならば、$\partial U$ は $J$ に含まれるある弧 $A$ に含まれる。$x \in U$ と別の成分の点 $y$ をとる。Theorem 3.5-1 より、$A$ を避けて $x$ と $y$ を結ぶ道がある)

- **2. 交差の補題**
  - Lemma 3.5-2 (長方形の中の2つの道：長方形 $E = [a_1, a_2] \times [c_1, c_2]$ の中の道 $h, v \colon [-1, 1] \to E$ で、$h$ は左の辺から右の辺へ、$v$ は下の辺から上の辺へ達するとする。このとき $h$ と $v$ の像は交わる)
  - Proof (交わらないとすると、次の値は常に正である。 $M(s, t) = \max \bigl( |h_1(s) - v_1(t)|, |h_2(s) - v_2(t)| \bigr)$ 写像 $F \colon [-1,1]^2 \to [-1,1]^2$ を次で定める)

- **3. ジョルダン曲線定理**
  - Theorem 3.5-2 (ジョルダン曲線定理：$J$ を単純閉曲線とする。$\mathbb{C} \setminus J$ はちょうど2つの連結成分をもつ。一方は有界、他方は非有界で、どちらの境界も $J$ である)
  - Proof ($J$ の2点で距離が最大のものを、座標変換して $a = (-1, 0)$、$b = (1, 0)$ とする。長方形 $E = [-1, 1] \times [-2, 2]$ は $J$ を含み、$J$ が $\partial E$ と交わるのは $a, b$ だけである。$n = (0, 2)$、$s = (0, -2)$ とする)
  - Example 3.5-2 (曲面では成り立たない：トーラス $S^1 \times S^1$ 上の単純閉曲線 $S^1 \times \{ 1 \}$ の補集合は、$S^1 \times (S^1 \setminus \{1\})$ と同じで連結である。定理は平面と球面に特有の性質である)
  - Remark (定理の歴史と高次元化：ジョルダンは1887年にこの定理を述べ、厳密な証明はヴェブレンが1905年に与えました。ここで示した不動点定理を使う方法は、前原濶によるものです)

## Chapter 4: ファン・カンペンの定理
**テーマ:** 空間の貼り合わせと群

### §4.1 群の自由積
**内容:** 群の自由積と融合積（アマルガム積）の概念

- **1. 自由積**
  - Definition 4.1-1 (自由積：群 $G, H$ に対し、集合 $G \sqcup H$ の元を生成元とする自由群を、次の関係で割った群を、$G$ と $H$ の自由積（free product）といい、$G * H$ と書く。 (1) $G$ の元 $g, g'$ について、生成元としての積 $g\,g'$ が $G$ の元 $gg'$ に等しい)
  - Example 4.1-1 ($\mathbb{Z} * \mathbb{Z}$ は自由群：2 つの無限巡回群 $\mathbb{Z} = \langle a \rangle$、$\mathbb{Z} = \langle b \rangle$ の自由積 $\mathbb{Z} * \mathbb{Z}$ は、$a, b$ を生成元とする階数 2 の自由群 $F_2$ である)
  - Proposition 4.1-1 (自由積の普遍性：群 $K$ と準同型 $\alpha : G \to K$、$\beta : H \to K$ に対し、 $\Theta \circ \iota_G = \alpha, \qquad \Theta \circ \iota_H = \beta$ を満たす準同型 $\Theta : G * H \to K$ が、ただ 1 つ存在する)
  - Proof (自由群の普遍性により、$g \mapsto \alpha(g)$、$h \mapsto \beta(h)$ は、$G \sqcup H$ を生成元とする自由群から $K$ への準同型 $\tilde{\Theta}$ を、ただ 1 つ定める)
  - Theorem 4.1-1 (自由積の正規形：$G$ の単位元以外の元、または $H$ の単位元以外の元を文字という。文字の列 $(x_1, \ldots, x_k)$（$k \geqq 0$）で、隣り合う 2 つの文字が同じ群に属さないものを、既約語（reduced word）という)
  - Proof (存在：$G * H$ は $G \cup H$ で生成されるから、任意の元は文字の積である。隣り合う同じ群の文字は 1 つにまとめ、単位元になった文字は削除すると、有限回で既約語になる。 一意性：既約語全体の集合を $W$ とする)
  - Example 4.1-2 (有限群の自由積は無限群：$G = \mathbb{Z}/2 = \langle a \rangle$、$H = \mathbb{Z}/3 = \langle b \rangle$ のとき、$(ab)^n = abab \cdots ab$ は、長さ $2n$ の既約語で、$n$ ごとに異なる)

- **2. 融合積**
  - Definition 4.1-2 (融合積：群 $G, H, K$ と準同型 $\varphi : K \to G$、$\psi : K \to H$ に対し、 $G *_K H = (G * H)\,/\,N$ を、$\varphi$ と $\psi$ に関する融合積（amalgamated product、アマルガム積）という)
  - Example 4.1-3 (融合積の例：$K$ が自明群のとき、$N$ は自明で、$G *_K H = G * H$ である)
  - Proposition 4.1-2 (融合積の普遍性：群 $L$ と準同型 $\alpha : G \to L$、$\beta : H \to L$ が、$\alpha \circ \varphi = \beta \circ \psi$ を満たすとき、$\alpha$ と $\beta$ が $G, H$ から誘導する準同型 $G *_K H \to L$ が、ただ 1 つ存在する)
  - Proof (Proposition 4.1-1 により、$\alpha, \beta$ から準同型 $\Theta : G * H \to L$ が定まる)
  - Example 4.1-4 (融合積の自明な場合と非可換性：$H$ が自明群のとき、$G * H = G$ で、$G *_K H = G / \langle\!\langle \varphi(K) \rangle\!\rangle$（$\varphi(K)$ を含む最小の正規部分群で割った商群）である。特に、$G$ と $H$ がともに自明群ならば、融合積も自明群である)
  - Remark (普遍性と圏論的な意味：Proposition 4.1-1 は、自由積が、群の圏における余積（coproduct）であることを意味します。また、Proposition 4.1-2 は、融合積が、群の圏における押し出し（pushout、貼り合わせ）であることを意味します)

### §4.2 ファン・カンペンの定理
**内容:** 開被覆から空間の基本群を計算する定理

- **1. ファン・カンペンの定理の主張と証明**
  - Theorem 4.2-1 (ファン・カンペンの定理：位相空間 $X$ が、2 つの開集合 $U, V$ の和で、$U, V, U \cap V$ がすべて弧状連結であり、$x_0 \in U \cap V$ であるとする)
  - Proof ($G = \pi_1(U)$、$H = \pi_1(V)$、$\Gamma = G *_{\pi_1(U \cap V)} H$ とおく。 全射性。 $f$ を $x_0$ を基点とする $X$ のループとする)
  - Example 4.2-1 ($S^2$ は単連結：$N = (0, 0, 1)$、$S = (0, 0, -1)$ とし、$U = S^2 \setminus \{N\}$、$V = S^2 \setminus \{S\}$ とおく。ともに開集合で、立体射影によって $\mathbb{R}^2$ と同相であるから、可縮で、単連結である（Proposition 2.3-2）)

- **2. ファン・カンペンの定理の応用**
  - Corollary 4.2-1 (共通部分が単連結な場合：Theorem 4.2-1 の仮定のもとで、$U \cap V$ が単連結ならば、次が成り立つ)
  - Proof ($\pi_1(U \cap V)$ が自明群であるから、Definition 4.1-2 において $N$ は自明群で、融合積は自由積 $\pi_1(U) * \pi_1(V)$ に等しい。Theorem 4.2-1 により、これは $\pi_1(X)$ と同型である)
  - Example 4.2-2 (8 の字と円周の束の基本群：8 の字 $X = A \cup B$（$A, B$ は円周と同相で、$A \cap B = \{x_0\}$）を考える)
  - Remark (定理の適用範囲に関する注意：定理の仮定のうち、$U \cap V$ が弧状連結であることは、本質的です)

### §4.3 胞体の接着
**内容:** CW 複体の構成と基本群の計算手法

- **1. 胞体の接着と CW 複体**
  - Definition 4.3-1 (胞体の接着：位相空間 $X$ と連続写像 $\varphi : S^{n-1} \to X$（$n \geqq 1$）に対し、 $X \cup_\varphi D^n = (X \sqcup D^n)\,/\,\bigl(\,u \sim \varphi(u)\ (u \in S^{n-1} = \partial D^n)\,\bigr)$ を、$X$ に $n$ 次元の胞体（cell）を接着して得られる空間という)
  - Example 4.3-1 (胞体の接着の例：$X = \{x_0\}$ が 1 点で、$\varphi$ が定値写像のとき、$X \cup_\varphi D^n = D^n / \partial D^n$ で、これは $S^n$ と同相である)
  - Definition 4.3-2 (CW 複体：有限個の点からなる離散空間 $X^0$ から出発して、各 $n \geqq 1$ について、$X^n$ を、$X^{n-1}$ に有限個の $n$ 次元の胞体を接着して得られる空間とする。こうして得られる空間 $X = X^d$ を、次元 $d$ の有限CW 複体（CW complex）といい、$X^n$ を $n$-骨格という)
  - Example 4.3-2 (CW 複体の例：$S^n$ は、1 個の 0-胞体と 1 個の $n$-胞体からなる CW 複体 $S^n = e^0 \cup e^n$ である（Example 4.3-1）。$n$ 個の円周を 1 点で貼り合わせた空間は、1 個の 0-胞体と $n$ 個の 1-胞体からなる)

- **2. 2 次元胞体の接着と基本群**
  - Lemma 4.3-1 (中心を除いた空間の変形レトラクション：$Y = X \cup_\varphi D^n$ とし、$U = X \cup_\varphi (D^n \setminus \{0\})$（$Y$ から胞体の中心 $0$ の像を除いた部分）とする。このとき、$U$ は $Y$ の開集合で、$X$ は $U$ の変形レトラクトである)
  - Proof ($U$ の商写像による逆像は $X \sqcup (D^n \setminus \{0\})$ で、これは $X \sqcup D^n$ の開集合であるから、$U$ は $Y$ の開集合である)
  - Theorem 4.3-1 (2 次元胞体の接着と基本群：$X$ を弧状連結な位相空間、$x_0 \in X$、$\varphi : S^1 \to X$ を連続写像とし、$Y = X \cup_\varphi D^2$ とおく)
  - Proof ($U = X \cup_\varphi (D^2 \setminus \{0\})$、$V = D^2 \setminus S^1$（開円板の像）とおく。$U, V$ は $Y$ の開集合で、$Y = U \cup V$ である)
  - Example 4.3-3 (球面と円板：$X = \{x_0\}$ は 1 点で、$\varphi$ は定値写像のとき、$Y = S^2$ で、$\omega$ は単位元であるから、$\pi_1(S^2) \cong \pi_1(\{x_0\}) = 1$ である。Example 4.2-1 と一致する)
  - Corollary 4.3-1 (基本群の表示：$X^1$ を、$n$ 個の円周を 1 点 $x_0$ で貼り合わせた空間とし、$a_i$ を $i$ 番目の円周を 1 周するループの類とする（$\pi_1(X^1, x_0) = F_n = \langle a_1, \ldots, a_n \rangle$）)
  - Proof (Example 4.2-2 により $\pi_1(X^1, x_0) = F_n$ である。2 次元胞体を 1 つずつ接着し、各段階で Theorem 4.3-1（$c$ は定値道）を適用する。その都度、基本群は $w_j$ が生成する正規部分群で割られる)
  - Example 4.3-4 (トーラスの基本群：トーラスは、8 の字 $X^1$ に、正方形の周を $a\,b\,a^{-1}b^{-1}$ の順にたどる接着写像で 2-胞体を貼り付けたものである（$a, b$ は 2 つの円周）)
  - Remark (CW 複体の位置づけ：CW 複体は、現代の位相幾何学で最も基本的な空間のクラスです。多様体の多くは CW 複体とホモトピー同値で、基本群は、2 次元以下の胞体だけで決まります（3 次元以上の胞体は基本群を変えません)

## Chapter 5: 曲面の基本群
**テーマ:** ファン・カンペンの定理の応用

### §5.1 高次元球面の基本群
**内容:** $n \ge 2$の球面$S^n$が単連結であること

- **1. 高次元球面の単連結性**
  - Lemma 5.1-1 ($\mathbb{R}^n \setminus \{0\}$ の変形レトラクション：$n \geqq 1$ とする。包含写像 $i : S^{n-1} \to \mathbb{R}^n \setminus \{0\}$ と、写像 $r(x) = x/|x|$ について、$r \circ i = \mathrm{id}$ かつ $i \circ r \simeq \mathrm{id}$ である)
  - Proof ($|x| = 1$ のとき $r(x) = x$ であるから $r \circ i = \mathrm{id}$ である。 $H(x, t) = (1 - t)\,x + t\,\frac{x}{|x|}$ とおく)
  - Example 5.1-1 (原点を除いた空間の基本群：Lemma 5.1-1 と Corollary 2.3-1 により、$\pi_1(\mathbb{R}^2 \setminus \{0\}) \cong \pi_1(S^1) \cong \mathbb{Z}$ である)
  - Theorem 5.1-1 ($S^n$ の単連結性：$n \geqq 2$ のとき、$S^n$ は単連結である)
  - Proof ($N = (0, \ldots, 0, 1)$、$S = (0, \ldots, 0, -1)$ とし、$U = S^n \setminus \{N\}$、$V = S^n \setminus \{S\}$ とおく。ともに $S^n$ の開集合で、$U \cup V = S^n$ である)
  - Example 5.1-2 (球面の基本群の比較：$\pi_1(S^1) \cong \mathbb{Z}$ であるが、$n \geqq 2$ では $\pi_1(S^n) = 1$ である。したがって、$S^1$ と $S^n$（$n \geqq 2$）は、ホモトピー同値でなく（Corollary 2.3-1）、特に同相でない)

- **2. ユークリッド空間の次元の不変性**
  - Theorem 5.1-2 ($\mathbb{R}^2$ と $\mathbb{R}^n$ は同相でない：$n \geqq 3$ のとき、$\mathbb{R}^2$ と $\mathbb{R}^n$ は同相でない)
  - Proof (同相写像 $h : \mathbb{R}^2 \to \mathbb{R}^n$ が存在したと仮定する)
  - Example 5.1-3 (次元の不変性の例：$\mathbb{R}$ と $\mathbb{R}^2$ が同相でないことは、1 点を除くと、前者が 2 つの連結成分に分かれ、後者は弧状連結のままであることからわかる。Theorem 5.1-2 は、これを $\mathbb{R}^2$ と $\mathbb{R}^n$（$n \geqq 3$）に拡張したものである)
  - Remark (基本群で区別できないこと：Theorem 5.1-2 の証明では、1 点を除いた空間の基本群が決め手でした。$\mathbb{R}^3$ と $\mathbb{R}^4$ のように、1 点を除いても基本群がともに自明となるものは、この方法では区別できません)

### §5.2 トーラスと射影空間
**内容:** 貼り合わせから求めるトーラス等の基本群

- **1. 直積空間とトーラスの基本群**
  - Theorem 5.2-1 (直積空間の基本群：$X, Y$ を位相空間とし、$x_0 \in X$、$y_0 \in Y$ とする)
  - Proof ($\Phi$ は $p_*$ と $q_*$ を並べたものであるから、Proposition 2.2-3 により、well-defined な準同型である。 全射性)
  - Example 5.2-1 (トーラスの基本群：トーラス $T^2 = S^1 \times S^1$ について、Theorem 3.1-1 と Theorem 5.2-1 により、$\pi_1(T^2) \cong \mathbb{Z} \times \mathbb{Z} = \mathbb{Z}^2$ である)
  - Corollary 5.2-1 ($n$ 次元トーラスの基本群：$n$ 次元トーラス $T^n = (S^1)^n$ について、次が成り立つ)
  - Proof ($n$ についての帰納法による。$n = 1$ は Theorem 3.1-1 である)
  - Example 5.2-2 (円柱と円環：円柱 $S^1 \times [0, 1]$ は、$[0, 1]$ が可縮であるから、$S^1$ とホモトピー同値である。実際、Theorem 5.2-1 により、$\pi_1(S^1 \times [0, 1]) \cong \mathbb{Z} \times 1 = \mathbb{Z}$ である)

- **2. 射影空間の基本群**
  - Definition 5.2-1 (実射影空間：$S^n$ の点 $x$ と $-x$ を同一視して得られる商空間 $\mathbb{R}P^n = S^n / (x \sim -x)$ を、$n$ 次元の実射影空間（real projective space）といい、$\mathbb{R}P^n$、$P^n(\mathbb{R})$ と書く。$n = 2$ のときは射影平面ともいう)
  - Example 5.2-3 (射影空間の例：$\mathbb{R}P^1$ は、円周 $S^1$ の対蹠点を同一視した空間であり、$z \mapsto z^2$ が $\mathbb{R}P^1$ から $S^1$ への連続な全単射を与える。コンパクト空間からハウスドルフ空間への連続な全単射は同相写像であるから、$\mathbb{R}P^1 \cong S^1$ である)
  - Lemma 5.2-1 ($\mathbb{R}P^n$ の胞体分割：$n \geqq 1$ とし、$q : S^{n-1} \to \mathbb{R}P^{n-1}$ を商写像とする。このとき、$\mathbb{R}P^n \cong \mathbb{R}P^{n-1} \cup_q D^n$ である)
  - Proof ($D = \{x \in S^n : x_{n+1} \geqq 0\}$ を閉じた上半球とし、$(x_1, \ldots, x_n)$ への射影により $D \cong D^n$ とみなす)
  - Proposition 5.2-1 (3 次元以上の胞体の接着：$X$ を弧状連結な空間、$\varphi : S^{n-1} \to X$（$n \geqq 3$）とし、$Y = X \cup_\varphi D^n$ とする。このとき、包含写像 $X \to Y$ は、基本群の同型を導く)
  - Proof (Theorem 4.3-1 の証明と同様に、$U = X \cup_\varphi (D^n \setminus \{0\})$、$V = D^n \setminus S^{n-1}$ とおく。Lemma 4.3-1 により $U \simeq X$ で、$U$ は弧状連結である)
  - Theorem 5.2-2 (射影空間の基本群：$n \geqq 2$ のとき、次が成り立つ)
  - Proof ($n = 2$ の場合を示す)
  - Example 5.2-4 (射影空間と球面の比較：$n \geqq 2$ のとき、$\pi_1(S^n) = 1$ であるが $\pi_1(\mathbb{R}P^n) \cong \mathbb{Z}/2\mathbb{Z}$ であるから、$\mathbb{R}P^n$ は $S^n$ とホモトピー同値でない)
  - Remark (胞体の次元と基本群：Theorem 4.3-1 と Proposition 5.2-1 から、CW 複体の基本群は、2 次元以下の胞体（2-骨格）だけで決まることがわかります。1-胞体は生成元を、2-胞体は関係式を与え、3 次元以上の胞体は、基本群に影響しません)

### §5.3 閉曲面の基本群
**内容:** 種数$g$の閉曲面の基本群の表示と、アーベル化による区別

- **1. 群のアーベル化**
  - Definition 5.3-1 (アーベル化：群 $G$ の交換子群（commutator subgroup） $[G, G]$ を、すべての交換子 $[x, y]$ が生成する部分群とする。商群 $G^{\mathrm{ab}} = G / [G, G]$ を、$G$ のアーベル化（abelianization）という)
  - Example 5.3-1 (アーベル化の例：$G$ が可換群ならば、すべての交換子が単位元であるから、$[G, G] = 1$ で、$G^{\mathrm{ab}} = G$ である)
  - Proposition 5.3-1 (表示のアーベル化：群 $G = \langle s_1, \ldots, s_k \mid r_1, \ldots, r_m \rangle$ について、関係式 $r_j$ に含まれる $s_i$ の指数の総和（逆元は $-1$ と数える）を $e_{ji}$ とし、$\rho_j = (e_{j1}, \ldots, e_{jk}) \in \mathbb{Z}^k$ とおく)
  - Proof ($F$ を $s_1, \ldots, s_k$ の生成する自由群、$N$ を $r_1, \ldots, r_m$ を含む最小の正規部分群とし、$G = F/N$ とする)
  - Example 5.3-2 (表示から計算するアーベル化：$G = \langle a, b \mid aba^{-1}b^{-1} \rangle$ では、$\rho = (1 - 1, 1 - 1) = (0, 0)$ であるから、$G^{\mathrm{ab}} \cong \mathbb{Z}^2$ である)

- **2. 閉曲面の基本群の表示**
  - Definition 5.3-2 (標準的な閉曲面：$g \geqq 1$ に対し、正 $4g$ 角形の辺を、周に沿って次の語に従って貼り合わせて得られる空間を、種数 $g$ の向き付け可能な閉曲面 $\Sigma_g$ という)
  - Example 5.3-3 (標準的な閉曲面の例：$\Sigma_1$ は、正方形を語 $aba^{-1}b^{-1}$ で貼り合わせたもので、トーラス $T^2$ である。$N_1$ は、2 角形を語 $aa$ で貼り合わせたもので、射影平面 $\mathbb{R}P^2$ である（円板の境界の対蹠点を同一視する Lemma 5.2-1 と同じ構成）)
  - Theorem 5.3-1 (閉曲面の基本群：標準的な閉曲面の基本群は、次で与えられる)
  - Proof (貼り合わせの後、多角形のすべての頂点が 1 点に同一視されることを確かめる。多角形の頂点を、周に沿って $v_0, v_1, \ldots$ とする)
  - Example 5.3-4 (具体的な基本群：$g = 1$ のとき、$\pi_1(T^2) \cong \langle a, b \mid aba^{-1}b^{-1} \rangle \cong \mathbb{Z}^2$ で、Example 4.3-4 と一致する)
  - Theorem 5.3-2 (閉曲面の区別：標準的な閉曲面のアーベル化について、次が成り立つ)
  - Proof ($\Sigma_g$ の関係式は交換子の積であるから、Proposition 5.3-1 の $\rho$ は $0$ で、$\pi_1(\Sigma_g)^{\mathrm{ab}} \cong \mathbb{Z}^{2g}$ である)
  - Example 5.3-5 (曲面の区別：$\pi_1(\Sigma_2)^{\mathrm{ab}} = \mathbb{Z}^4$、$\pi_1(N_3)^{\mathrm{ab}} = \mathbb{Z}^2 \oplus \mathbb{Z}/2\mathbb{Z}$ であるから、種数 2 の曲面と $N_3$ は、同相でない)
  - Remark (閉曲面の分類定理：閉曲面の分類定理は、任意の連結な閉曲面が、$\Sigma_g$（$g \geqq 0$）または $N_h$（$h \geqq 1$）のいずれか 1 つと同相であると主張します)

### §5.4 結び目群（概要）
**内容:** 結び目の補空間から得られる基本群の概念

- **1. 結び目と結び目群**
  - Definition 5.4-1 (結び目：$S^3$ の部分集合 $K$ で、円周 $S^1$ と同相で、かつ折れ線（有限個の線分の和）で近似できる素直なものを、結び目（knot）という。2 つの結び目 $K, K'$ が同値であるとは、$S^3$ の同相写像 $h : S^3 \to S^3$ で $h(K) = K'$ を満たすものが存在することをいう)
  - Example 5.4-1 (自明な結び目と三つ葉結び目：$S^3 \subset \mathbb{R}^4$ の大円 $\{(x, y, 0, 0) : x^2 + y^2 = 1\}$ は自明な結び目（unknot） $U$ である。トーラス上の曲線で、経度方向に 2 回、緯度方向に 3 回まわるものは、三つ葉結び目（trefoil knot）と呼ばれる結び目である)
  - Definition 5.4-2 (結び目群：結び目 $K \subset S^3$ に対し、補空間 $S^3 \setminus K$ の基本群 $\pi_1(S^3 \setminus K)$ を、$K$ の結び目群（knot group）という)
  - Example 5.4-2 (自明な結び目の結び目群：$U$ 上の点 $p$ から立体射影をすると、$S^3 \setminus \{p\} \cong \mathbb{R}^3$ で、$U \setminus \{p\}$ は直線 $L$ に移る。したがって、$S^3 \setminus U \cong \mathbb{R}^3 \setminus L$ である)
  - Proposition 5.4-1 (結び目群の不変性：結び目 $K, K'$ が同値ならば、結び目群は同型である)
  - Proof ($h : S^3 \to S^3$ を、$h(K) = K'$ を満たす同相写像とする。$h$ は全単射であるから、制限 $h|_{S^3 \setminus K} : S^3 \setminus K \to S^3 \setminus K'$ は同相写像である)

- **2. 三つ葉結び目は自明でない**
  - Example 5.4-3 (三つ葉結び目の結び目群：概略を述べる。$S^3$ を、共通の境界トーラス $T$ をもつ 2 つの中身の詰まったトーラス $V_1, V_2$ の和とみなす。三つ葉結び目 $K$ を $T$ 上の曲線として、$V_1$ の芯のまわりを 2 回、$V_2$ の芯のまわりを 3 回まわるようにとる)
  - Proposition 5.4-2 (三つ葉結び目は自明でない：群 $G = \langle a, b \mid a^2 = b^3 \rangle$ は非可換で、$\mathbb{Z}$ と同型でない。したがって、Example 5.4-3 の表示を認めれば、三つ葉結び目は自明な結び目と同値でない)
  - Proof (3 次対称群 $S_3$ の元 $\alpha = (1\ 2)$、$\beta = (1\ 2\ 3)$ は、$\alpha^2 = e = \beta^3$ を満たす)
  - Example 5.4-4 (アーベル化は区別しない：三つ葉結び目群のアーベル化は、Proposition 5.3-1 により、関係式 $a^2 b^{-3}$ から $\rho = (2, -3)$ で、$\mathbb{Z}^2 / \langle (2, -3) \rangle \cong \mathbb{Z}$ である（$(m, n) \mapsto 3m + 2n$ が同型を与える）)
  - Remark (結び目群の限界と新たな不変量：結び目群は強力な不変量ですが、完全ではありません。例えば、右手系と左手系の三つ葉結び目は、鏡像の関係にあり、同値でない（向きの保存を要求する場合）にもかかわらず、結び目群は同型です)

## Chapter 6: 被覆空間
**テーマ:** 被覆写像の理論

### §6.1 被覆写像の定義
**内容:** 被覆空間と局所同相写像の定義

- **1. 被覆写像の定義と例**
  - Definition 6.1-1 (被覆写像：位相空間 $E, X$ と、全射な連続写像 $p : E \to X$ について、$X$ の各点 $x$ が、次の条件を満たす開近傍 $U$ をもつとき、$p$ を被覆写像（covering map）という)
  - Example 6.1-1 ($p : \mathbb{R} \to S^1$ は被覆写像：$p(t) = e^{2\pi i t}$ は全射連続である)
  - Example 6.1-2 ($n$ 重被覆と自明な被覆：$n \geqq 1$ に対し、$p_n : S^1 \to S^1$、$p_n(z) = z^n$ は被覆写像である)

- **2. 被覆写像の基本的な性質**
  - Proposition 6.1-1 (被覆写像は局所同相：被覆写像 $p : E \to X$ について、$E$ の各点 $e$ は、$p|_V : V \to p(V)$ が同相写像となる開近傍 $V$ をもち、$p(V)$ は $X$ の開集合である。特に、$p$ は開写像である)
  - Proof ($e \in E$ とし、$p(e)$ の均等に被覆される開近傍を $U$ とする。$e \in p^{-1}(U)$ であるから、$e$ を含む葉 $V$ がある。$V$ は開集合で、$p|_V : V \to U$ は同相写像であるから、局所同相である)
  - Example 6.1-3 (局所同相だが被覆でない写像：$p : (0, 2) \to S^1$、$p(t) = e^{2\pi i t}$ は、局所同相で、全射連続な写像である。しかし、$1 \in S^1$ のファイバーは 1 点 $\{1\}$ で、他の点のファイバーは 2 点である。次の Proposition 6.1-2 により、$p$ は被覆写像でない)
  - Proposition 6.1-2 (ファイバーの濃度：$p : E \to X$ を被覆写像とすると、$x \mapsto |p^{-1}(x)|$ は、$X$ 上で局所定数である。特に $X$ が連結ならば、すべてのファイバーは同じ濃度をもつ)
  - Proof ($U$ を均等に被覆される開集合とし、$p^{-1}(U) = \bigsqcup_{\alpha \in A} V_\alpha$ とする)
  - Example 6.1-4 ($S^n \to \mathbb{R}P^n$ は 2 重被覆：商写像 $p : S^n \to \mathbb{R}P^n$ は、全射連続である。$W \subset S^n$ が開集合のとき、$p^{-1}(p(W)) = W \cup (-W)$ も開集合であるから、$p(W)$ は開集合で、$p$ は開写像である)
  - Remark (被覆写像と位相不変量：被覆写像は、局所的には同相ですが、大域的には同相でありません。例えば、$\mathbb{R}$ と $S^1$ はコンパクト性が異なります)

### §6.2 持ち上げ性質
**内容:** 道やホモトピーの持ち上げの一意性と存在定理

- **1. 道の持ち上げ**
  - Definition 6.2-1 (持ち上げ：$p : E \to X$ を被覆写像、$f : Y \to X$ を連続写像とする。連続写像 $\tilde{f} : Y \to E$ が、 $p \circ \tilde{f} = f$ を満たすとき、$\tilde{f}$ を $f$ の持ち上げ（lift）という)
  - Example 6.2-1 (指数写像による持ち上げ：$p : \mathbb{R} \to S^1$ を指数写像とする。道 $f(t) = e^{2\pi i \cdot 2t}$（$S^1$ を 2 周する道）の持ち上げは、$\tilde{f}(t) = 2t + n$（$n \in \mathbb{Z}$）である)
  - Lemma 6.2-1 (持ち上げの一意性：$Y$ が連結で、$\tilde{f}_1, \tilde{f}_2 : Y \to E$ が $f : Y \to X$ の持ち上げで、ある 1 点 $y_0 \in Y$ で $\tilde{f}_1(y_0) = \tilde{f}_2(y_0)$ ならば、$\tilde{f}_1 = \tilde{f}_2$ である)
  - Proof ($A = \{y \in Y : \tilde{f}_1(y) = \tilde{f}_2(y)\}$ が、開かつ閉であることを示す)
  - Theorem 6.2-1 (道の持ち上げ定理：$p : E \to X$ を被覆写像、$\gamma : I \to X$ を道とし、$e_0 \in p^{-1}(\gamma(0))$ とする。このとき、$\gamma$ の持ち上げ $\tilde{\gamma} : I \to E$ で、$\tilde{\gamma}(0) = e_0$ を満たすものが、ただ 1 つ存在する)
  - Proof (一意性は、$I$ が連結であるから、Lemma 6.2-1 による。存在を示す)
  - Example 6.2-2 (始点による持ち上げの違い：$p : \mathbb{R} \to S^1$ と、$S^1$ を 1 周する道 $\gamma(t) = e^{2\pi i t}$ について、始点 $0$ の持ち上げは $\tilde{\gamma}(t) = t$ で、終点は $1$ である。始点 $3$ の持ち上げは $t + 3$ で、終点は $4$ である)

- **2. ホモトピーの持ち上げと基本群**
  - Theorem 6.2-2 (ホモトピーの持ち上げ定理：$p : E \to X$ を被覆写像、$F : I \times I \to X$ を連続写像とし、$e_0 \in p^{-1}(F(0, 0))$ とする)
  - Proof (一意性は、$I \times I$ が連結であるから、Lemma 6.2-1 による。存在を示す)
  - Corollary 6.2-1 (持ち上げの道ホモトピー不変性：$\gamma_0, \gamma_1$ を、$X$ の道ホモトピックな道とし、$\tilde{\gamma}_0, \tilde{\gamma}_1$ を、同じ始点 $e_0$ をもつ持ち上げとする)
  - Proof ($F : I \times I \to X$ を道ホモトピー（$F(t, 0) = \gamma_0(t)$、$F(t, 1) = \gamma_1(t)$、$F(0, s) = x_0$、$F(1, s) = x_1$）とし、$\tilde{F}(0, 0) = e_0$ を満たす持ち上げ $\tilde{F}$ をとる（Theorem 6.2-2）)
  - Theorem 6.2-3 (被覆写像と基本群：$p : E \to X$ を被覆写像、$p(e_0) = x_0$ とする。このとき、 $p_* : \pi_1(E, e_0) \to \pi_1(X, x_0)$ は単射である)
  - Proof (単射性。 $[\tilde{\gamma}] \in \pi_1(E, e_0)$ で $p_*[\tilde{\gamma}] = 1$ とする)
  - Example 6.2-3 ($S^n \to \mathbb{R}P^n$ による基本群の決定：$n \geqq 2$ とし、$p : S^n \to \mathbb{R}P^n$ を、2 重被覆とする（Example 6.1-4）)
  - Remark (持ち上げ定理の使い方：持ち上げの存在と一意性は、被覆空間論のすべての議論の基礎です。例えば、§3.1 の円周の基本群の計算は、$p : \mathbb{R} \to S^1$ の場合に、本節の議論を直接行ったものです)

### §6.3 一般の持ち上げ判定条件
**内容:** 写像を被覆空間へ持ち上げるための基本群の条件

- **1. 持ち上げの判定条件**
  - Definition 6.3-1 (局所弧状連結：位相空間 $Y$ が局所弧状連結（locally path-connected）であるとは、各点 $y \in Y$ と、$y$ の任意の開近傍 $W$ に対し、$y \in W' \subset W$ を満たす弧状連結な開集合 $W'$ が存在することをいう)
  - Example 6.3-1 (局所弧状連結な空間：$\mathbb{R}^n$（開球が弧状連結）、$S^n$、その開集合は、局所弧状連結である)
  - Theorem 6.3-1 (持ち上げ定理：$p : E \to X$ を被覆写像、$Y$ を弧状連結かつ局所弧状連結な空間、$f : Y \to X$ を連続写像とし、$f(y_0) = p(e_0)$ とする)
  - Proof (必要性。 $f = p \circ \tilde{f}$ ならば、$f_* = p_* \circ \tilde{f}_*$ であるから、$f_*\pi_1(Y, y_0) = p_*(\tilde{f}_*\pi_1(Y, y_0)) \subset p_*\pi_1(E, e_0)$ である)
  - Example 6.3-2 (持ち上げできる場合とできない場合：$p_2 : S^1 \to S^1$、$p_2(z) = z^2$ とし、$f = \mathrm{id} : S^1 \to S^1$ を考える)

- **2. 単連結な空間からの写像**
  - Corollary 6.3-1 (単連結な空間からの持ち上げ：$Y$ が単連結かつ局所弧状連結ならば、任意の連続写像 $f : Y \to X$ と、$p(e_0) = f(y_0)$ を満たす任意の $e_0$ に対し、$\tilde{f}(y_0) = e_0$ を満たす持ち上げが、ただ 1 つ存在する)
  - Proof ($\pi_1(Y, y_0) = 1$ であるから、$f_*\pi_1(Y, y_0) = 1 \subset p_*\pi_1(E, e_0)$ である。Theorem 6.3-1 を適用する)
  - Example 6.3-3 ($S^n \to S^1$ は対数をもつ：$n \geqq 2$ のとき、$S^n$ は単連結（Theorem 5.1-1）かつ局所弧状連結である)
  - Remark (持ち上げ判定条件と被覆空間の分類：Theorem 6.3-1 は、基本群が被覆空間の「形」を完全に決定するという見方を与えます)

## Chapter 7: 被覆空間の分類
**テーマ:** 部分群と被覆空間のガロア対応

### §7.1 被覆変換群
**内容:** 被覆変換全体のなす群構造

- **1. 被覆変換と正規被覆**
  - Definition 7.1-1 (被覆変換群：被覆写像 $p : E \to X$ に対し、同相写像 $\varphi : E \to E$ で、 $p \circ \varphi = p$ を満たすものを、被覆変換（deck transformation）という)
  - Example 7.1-1 ($\mathbb{R} \to S^1$ の被覆変換群：指数写像 $p : \mathbb{R} \to S^1$ について、平行移動 $\tau_n(t) = t + n$（$n \in \mathbb{Z}$）は、$p \circ \tau_n = p$ を満たす同相写像である)
  - Proposition 7.1-1 (被覆変換の一意性：$p : E \to X$ を被覆写像とし、$\varphi_1, \varphi_2 \in \mathrm{Deck}(p)$ が、ある点 $e \in E$ で $\varphi_1(e) = \varphi_2(e)$ を満たすならば、$\varphi_1 = \varphi_2$ である)
  - Proof ($\varphi_1, \varphi_2$ は、ともに $p : E \to X$ の持ち上げ（$p \circ \varphi_i = p$）である。$E$ は連結で、1 点で値が等しいから、Lemma 6.2-1 により $\varphi_1 = \varphi_2$ である)
  - Example 7.1-2 (有限な被覆変換群：$p_n : S^1 \to S^1$、$z \mapsto z^n$ について、回転 $\rho_k(z) = e^{2\pi i k/n} z$（$k = 0, \ldots, n - 1$）は、$p_n \circ \rho_k = p_n$ を満たす)
  - Definition 7.1-2 (正規被覆：被覆写像 $p : E \to X$ が正規被覆（normal covering）、またはガロア被覆であるとは、$\mathrm{Deck}(p)$ が、各ファイバー上に推移的に作用すること、すなわち、$p(e) = p(e')$ を満たす任意の $e, e' \in E$ に対し、$\varphi(e) = e'$ を満たす $\varphi \in \mathrm{Deck}(p)$ が存在することをいう)
  - Example 7.1-3 (正規被覆の例：Example 7.1-1 と Example 7.1-2 の被覆 $\mathbb{R} \to S^1$、$p_n$、$S^m \to \mathbb{R}P^m$ は、いずれも正規被覆である)

- **2. 被覆変換群の決定**
  - Theorem 7.1-1 (被覆変換の存在条件：$p : E \to X$ を被覆写像とし、$e_0, e_1 \in p^{-1}(x_0)$ とする。このとき、$\varphi(e_0) = e_1$ を満たす被覆変換 $\varphi$ が存在するための必要十分条件は、次が成り立つことである)
  - Proof (必要性。 $\varphi$ は同相写像であるから、$\varphi_*\pi_1(E, e_0) = \pi_1(E, e_1)$ である（Corollary 2.3-1）)
  - Theorem 7.1-2 (被覆変換群の構造：$p : E \to X$ を被覆写像、$p(e_0) = x_0$、$H = p_*\pi_1(E, e_0)$ とし、$N(H)$ を、$\pi_1(X, x_0)$ における $H$ の正規化群とする。このとき、次が成り立つ)
  - Proof ($G = \pi_1(X, x_0)$ とおく。まず、$g = [\gamma] \in G$ に対し、$e_1 = e_0 \cdot g$ とおくと、 $p_*\pi_1(E, e_1) = g^{-1} H g$ であることを示す)
  - Example 7.1-4 (被覆変換群の計算：$p_n : S^1 \to S^1$ では、$H = n\mathbb{Z} \subset \mathbb{Z} = \pi_1(S^1)$ は $\mathbb{Z}$ が可換であるから正規で、$\mathrm{Deck}(p_n) \cong \mathbb{Z}/n\mathbb{Z}$ である（Example 7.1-2 と一致）)
  - Remark (正規でない被覆：基本群が非可換な空間では、正規でない被覆が現れます。例えば、8 の字（$\pi_1 = F_2$）の 3 重被覆に対応する指数 3 の部分群 $H \subset F_2$ は、正規とは限りません)

### §7.2 普遍被覆空間
**内容:** 単連結被覆空間の存在と一意性

- **1. 普遍被覆空間の一意性**
  - Definition 7.2-1 (普遍被覆空間：空間 $X$ の被覆写像 $p : \tilde{X} \to X$ で、$\tilde{X}$ が単連結（弧状連結で $\pi_1 = 1$）であるものを、$X$ の普遍被覆（universal covering）といい、$\tilde{X}$ を普遍被覆空間（universal covering space）という)
  - Example 7.2-1 (普遍被覆空間の例：$\mathbb{R}$ は $S^1$ の普遍被覆空間である（Example 6.1-1）。$\mathbb{R}^2 \to T^2$、$(s, t) \mapsto (e^{2\pi i s}, e^{2\pi i t})$ は、被覆写像の直積で、$T^2$ の普遍被覆で、$\mathbb{R}^n \to T^n$ も同様である)
  - Theorem 7.2-1 (普遍被覆空間の一意性：$X$ が局所弧状連結とし、$p : E \to X$、$p' : E' \to X$ を、$X$ の普遍被覆とする)
  - Proof ($E$ は局所弧状連結（$p$ が局所同相で、$X$ が局所弧状連結であるため）で、単連結であるから、Corollary 6.3-1 により、$p : E \to X$ の持ち上げ $h : E \to E'$（$p' \circ h = p$、$h(e_0) = e'_0$）が存在する)
  - Example 7.2-2 (一意性の帰結：Theorem 7.2-1 により、$S^1$ の普遍被覆空間は、どのようにとっても $\mathbb{R}$ と同相である。また、$T^2$ の普遍被覆空間は $\mathbb{R}^2$ と同相である)

- **2. 普遍被覆空間の存在**
  - Definition 7.2-2 (半局所単連結：空間 $X$ が半局所単連結（semilocally simply connected）であるとは、各点 $x \in X$ が開近傍 $U$ をもち、包含写像が誘導する準同型 $\pi_1(U, x) \to \pi_1(X, x)$ が自明（像が単位元だけ）であることをいう)
  - Example 7.2-3 (半局所単連結な空間とそうでない空間：多様体や CW 複体は、各点が可縮な近傍をもつので、半局所単連結である)
  - Theorem 7.2-2 (普遍被覆空間の存在：$X$ が弧状連結、局所弧状連結、半局所単連結ならば、$X$ の普遍被覆が存在する)
  - Proof ($x_0 \in X$ を固定する。$\mathcal{U}$ を、弧状連結な開集合 $U$ で、$\pi_1(U) \to \pi_1(X)$ が自明なもの全体とする)
  - Example 7.2-4 (普遍被覆の構成の理解：$X = S^1$、$x_0 = 1$ とする)
  - Remark (普遍被覆の役割：普遍被覆空間 $\tilde{X}$ は、$X$ の「展開図」と思えます。$X$ の基本群が、$\tilde{X}$ に被覆変換として作用し、$X = \tilde{X}/\pi_1(X)$ と復元されます)

### §7.3 被覆空間の基本定理
**内容:** 部分群と被覆空間のガロア対応定理

- **1. 被覆空間と部分群の対応**
  - Lemma 7.3-1 (普遍被覆空間への基本群の作用：$q : \tilde{X} \to X$ を普遍被覆、$\tilde{x}_0 \in q^{-1}(x_0)$ とする)
  - Proof ($\tilde{X}$ が単連結であるから、$H = q_*\pi_1(\tilde{X}, \tilde{x}_0) = 1$ は正規部分群である)
  - Example 7.3-1 (円周の場合：$X = S^1$、$\tilde{X} = \mathbb{R}$ では、$G = \mathbb{Z}$ で、$n \in \mathbb{Z}$ に対応する $\varphi_n$ は、平行移動 $t \mapsto t + n$ である（Example 7.1-1）)
  - Theorem 7.3-1 (被覆空間の基本定理：弧状連結、局所弧状連結、半局所単連結な空間 $X$ について、次が成り立つ。 (1) $G = \pi_1(X, x_0)$ の任意の部分群 $H$ に対し、弧状連結な被覆写像 $p_H : E_H \to X$ と $e_H \in p_H^{-1}(x_0)$ で、次を満たすものが存在する)
  - Proof ((2) の証明。 $E, E'$ は弧状連結で、局所弧状連結（$p, p'$ が局所同相で、$X$ が局所弧状連結）である)
  - Example 7.3-2 (円周の被覆空間の分類：$\pi_1(S^1) = \mathbb{Z}$ の部分群は、$n\mathbb{Z}$（$n \geqq 0$）である)

- **2. 部分群の性質と被覆空間の性質**
  - Corollary 7.3-1 (部分群の性質と被覆空間の性質：Theorem 7.3-1 の対応 $H \leftrightarrow (E_H, p_H)$ について、次が成り立つ。 (1) $p_H$ の葉の数は、指数 $[G : H]$ に等しい)
  - Proof ((1) は Theorem 6.2-3 による。(2) は Theorem 7.1-2 による)
  - Example 7.3-3 (射影平面とトーラスの被覆：$\mathbb{R}P^2$ では $G = \mathbb{Z}/2\mathbb{Z}$ の部分群は $1$ と $G$ だけで、弧状連結な被覆空間は、$S^2 \to \mathbb{R}P^2$ と、恒等写像 $\mathbb{R}P^2 \to \mathbb{R}P^2$ に限る)
  - Remark (体論のガロア理論との類比：Theorem 7.3-1 と Corollary 7.3-1 は、体論のガロア理論の基本定理とよく似ています)
