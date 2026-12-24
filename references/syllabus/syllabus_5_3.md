# 5-3: 非線形解析

**前提科目:** 5-2（偏微分方程式）

---

## Chapter 1: 不動点定理
**テーマ:** ブラウワー、シャウダー、角谷の不動点定理と、その応用

### §1.1 ブラウワーの不動点定理
**内容:** 球体から球体への連続写像の不動点、スペルナーの補題による証明

- **1. 単体と三角形分割**
  - Definition 1.1-1 (単体と三角形分割：$\mathbb{R}^n$ の $n+1$ 個の点 $v_0, \dots, v_n$ が、どの点も他の点の張るアフィン部分空間に属さないとき、アフィン独立であるという。このとき、凸包 $\Delta = \operatorname{conv}\{v_0, \dots, v_n\}$ を $n$ 単体（$n$-simplex）といい、$v_i$ を頂点という。 $\Delta$ の点 $x$ は、$\displaystyle x = \sum_i \lambda_iv_i$、$\displaystyle \sum_i\lambda_i = 1$ と一意に書け、$(\lambda_0, \dots, \lambda_n)$ を重心座標という。$\Delta$ の頂点の部分集合 $\{v_i : i \in I\}$ の凸包を、$\Delta$ の面という。次元 $n-1$ の面を辺面（facet）という。 $n$ 単体 $\Delta$ の三角形分割とは、$\Delta$ に含まれる有限個の $n$ 単体の族 $\mathcal{T}$ で、次の 2 つを満たすものをいう。 (1) $\mathcal{T}$ の単体の和集合が $\Delta$ である。 (2) $\mathcal{T}$ の任意の 2 つの単体の共通部分は、空集合であるか、両方に共通する面である。単体の最大の直径を、三角形分割の目の細かさという)
  - Example 1.1-1 (中点による 4 分割：$\mathbb{R}^2$ の 2 単体 $\Delta$ の頂点を $A = (0, 0)$、$B = (1, 0)$、$C = (0, 1)$ とし、各辺の中点を $D = (1/2, 0)$、$E = (0, 1/2)$、$F = (1/2, 1/2)$ とする。4 つの小三角形 $ADE$、$DBF$、$EFC$、$DEF$ は、$\Delta$ の三角形分割になる。たとえば $ADE$ と $DEF$ の共通部分は辺 $DE$ で、両方の面である。$ADE$ と $DBF$ の共通部分は、点 $D$ だけで、これも共通の面（頂点）である。目の細かさは、最長の辺 $BC$ の半分の $\sqrt{2}/2$ になる)
  - Lemma 1.1-1 (三角形分割の性質：$\mathcal{T}$ を、$n$ 単体 $\Delta$ の三角形分割とする。 (1) $\mathcal{T}$ の単体 $\sigma$ の辺面 $\tau$ が、$\Delta$ の境界に含まれないならば、$\tau$ を辺面にもつ $\mathcal{T}$ の単体は、ちょうど 2 個ある。$\tau$ が $\Delta$ の境界に含まれるならば、ちょうど 1 個である。 (2) $\Delta$ の辺面 $F$ について、$F$ に含まれる $\mathcal{T}$ の辺面全体は、$F$ の三角形分割になる)
  - Proof ((1) $\tau$ の相対的な内部の点 $p$ で、$\mathcal{T}$ の単体の次元 $n-2$ 以下の面のどれにも属さないものを取る（有限個の低次元の面の和は、$\tau$ の中で閉じた零集合なので、取れる）。$H$ を $\tau$ を含む超平面とする)

- **2. スペルナーの標識**
  - Definition 1.1-2 (スペルナー標識：$\Delta = \operatorname{conv}\{v_0, \dots, v_n\}$ の三角形分割 $\mathcal{T}$ の頂点全体から、$\{0, 1, \dots, n\}$ への写像 $\ell$ が、次を満たすとき、スペルナー標識という。頂点 $x$ が、$\Delta$ の面 $\operatorname{conv}\{v_i : i \in I\}$ に含まれるならば、$\ell(x) \in I$ である。とくに $\ell(v_i) = i$ である。$\mathcal{T}$ の単体が、$0, 1, \dots, n$ のすべての標識の頂点をもつとき、その単体を完全標識単体という)
  - Example 1.1-2 (2 単体の標識：Example 1.1-1 の分割で、$\ell(A) = 0$、$\ell(B) = 1$、$\ell(C) = 2$ とし、辺 $AB$ 上の $D$ に $1$、辺 $AC$ 上の $E$ に $2$、辺 $BC$ 上の $F$ に $2$ を割り当てる。$D$ は面 $AB$ にあり、標識は $\{0, 1\}$ に属するので、規則を満たす。$E$、$F$ も同様である。 4 つの小三角形の標識の組は、$ADE$ が $(0, 1, 2)$、$DBF$ が $(1, 1, 2)$、$EFC$ が $(2, 2, 2)$、$DEF$ が $(1, 2, 2)$ なので、完全標識単体は $ADE$ の 1 個で、奇数個である)
  - Example 1.1-3 (1 次元の場合：区間 $[0, 1]$ を、点 $0, 0.3, 0.5, 0.8, 1$ で 4 つに分け、標識を $0, 0, 1, 0, 1$ とする。標識が $\{0, 1\}$ の線分は、$[0.3, 0.5]$、$[0.5, 0.8]$、$[0.8, 1]$ の 3 個で、奇数個である。1 次元では、これは中間値の定理の離散版である)
  - Lemma 1.1-2 (スペルナーの補題：$n$ 単体 $\Delta$ の三角形分割 $\mathcal{T}$ の頂点に、スペルナー標識 $\ell$ が与えられているとき、完全標識単体は、奇数個存在する)
  - Proof ($n$ についての帰納法で示す。$n = 0$ では、$\Delta$ は 1 点で、完全標識単体が 1 個ある。$n - 1$ のときに成り立つとして、$n$ の場合を示す)

- **3. 目の細かい三角形分割**
  - Lemma 1.1-3 (重心細分：$n$ 単体 $\Delta$ の三角形分割 $\mathcal{T}$ に対し、各単体 $\sigma$ の面の鎖 $\sigma_0 \subset \sigma_1 \subset \dots \subset \sigma_n$ ごとに、各 $\sigma_k$ の重心 $b(\sigma_k)$ を頂点とする単体を考える。これら全体 $\mathcal{T}'$ は、$\Delta$ の三角形分割で、目の細かさは $\mathcal{T}$ のそれの $n/(n+1)$ 倍以下である)
  - Proof (帰納法で、$\mathcal{T}'$ が三角形分割になることを示す)

- **4. ブラウワーの不動点定理**
  - Theorem 1.1-1 (ブラウワーの不動点定理：$K \subset \mathbb{R}^n$ を、空でないコンパクト凸集合とする。連続写像 $f: K \to K$ は、不動点をもつ。すなわち、次を満たす $x^* \in K$ が存在する。 $f(x^*) = x^*$)
  - Proof ((i) $K$ が $n$ 単体 $\Delta = \operatorname{conv}\{v_0, \dots, v_n\}$ の場合。重心座標を $\lambda_i(x)$ とし、$\lambda_i$ は $\Delta$ 上の連続関数で、$\displaystyle \sum_i\lambda_i = 1$ である)
  - Example 1.1-4 (連立方程式の解の存在：正方形 $K = [0, 1]^2$ 上で、$f(x, y) = (\cos y, \cos x)$ を考える。$\cos$ は $[0, 1]$ を $[\cos 1, 1] \subset [0, 1]$ に写すので、$f: K \to K$ は連続である。Theorem 1.1-1 により、$\cos y = x$、$\cos x = y$ を満たす $(x, y) \in K$ が存在する。実際、$x = y$ とおいた $\cos x = x$ の解 $x \approx 0.7391$ が、不動点である。この例では不動点が計算できるが、定理は、解の計算を経由せずに存在だけを保証する)
  - Example 1.1-5 (ペロン＝フロベニウスの定理の存在部分：すべての成分が正の $n$ 次実正方行列 $A$ を考える。単体 $\displaystyle \Delta = \{x \in \mathbb{R}^n : x_i \ge 0,\ \sum_ix_i = 1\}$ 上で、$f(x) = Ax/\|Ax\|_1$ とおくと、$Ax$ の成分は正で和が正なので、$f: \Delta \to \Delta$ は連続である。Theorem 1.1-1 により、$f(x^*) = x^*$ となる $x^*$ が存在し、$Ax^* = \|Ax^*\|_1x^*$ から、$x^*$ は固有値 $\|Ax^*\|_1 > 0$ の、成分が非負の固有ベクトルである。 $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$ では、$x^* = (1/2, 1/2)$ で、$Ax^* = (3/2, 3/2) = 3x^*$ なので、固有値は $3$ である)
  - Corollary 1.1-1 (退縮の非存在：$B$ を $\mathbb{R}^n$ の閉単位球、$S = \partial B$ とする。連続写像 $r: B \to S$ で、$S$ 上で恒等写像となるもの（退縮）は存在しない)
  - Proof (退縮 $r$ があるとすると、$-r: B \to S \subset B$ は連続なので、Theorem 1.1-1 により、$x = -r(x)$ となる $x \in B$ が存在する)
  - Corollary 1.1-2 (外向きのベクトル場の零点：$B_R$ を $\mathbb{R}^n$ の原点中心、半径 $R$ の閉球とし、$F: B_R \to \mathbb{R}^n$ を連続写像とする。$\|x\| = R$ のすべての $x$ で $\langle F(x), x\rangle \ge 0$ ならば、$B_R$ に $F(x) = 0$ となる点が存在する)
  - Proof ($F$ が $B_R$ に零点をもたないとする。$g(x) = -RF(x)/\|F(x)\|$ は連続写像 $B_R \to \partial B_R \subset B_R$ で、Theorem 1.1-1 により不動点 $x = g(x)$ をもつ)
  - Remark (不動点定理の位置づけ：ブラウワーの不動点定理は、ブラウワー（Brouwer）が 1910 年代に証明しました。位相幾何学では、球面の恒等写像が可縮でないこと（ホモロジー群）から導かれますが、ここでは、スペルナー（Sperner）が 1928 年に示した組合せ論的な補題を使いました)

### §1.2 シャウダーの不動点定理
**内容:** コンパクト写像への拡張、無限次元バナッハ空間での不動点

- **1. コンパクト写像**
  - Definition 1.2-1 (コンパクト写像：$X$ をバナッハ空間、$D \subset X$ とする。写像 $T: D \to X$ が、連続で、$D$ の任意の有界部分集合の像が相対コンパクト（閉包がコンパクト）であるとき、コンパクト写像（あるいは完全連続写像）という)
  - Example 1.2-1 (非線形の積分作用素：$X = C[0, 1]$ に最大値ノルム $\|\cdot\|_\infty$ を入れ、$G(x, y) = \min\{x, y\}\,(1 - \max\{x, y\})$ とおく。これは、$-u'' = f$、$u(0) = u(1) = 0$ のグリーン関数である。写像 $T: X \to X$ を、次で定める。 $(Tu)(x) = \int_0^1G(x, y)\cos u(y)\,dy$ $T$ は、コンパクト写像である。実際、$|\cos| \le 1$ と、$0 \le G \le 1/4$ から $|(Tu)(x)| \le 1/4$ で、$T(X)$ は有界である。さらに、$G$ は $[0, 1]^2$ で一様連続で、$\displaystyle |(Tu)(x) - (Tu)(x')| \le \sup_y|G(x, y) - G(x', y)|$ は $u$ によらないので、$T(X)$ は同程度連続である。アスコリ＝アルツェラの定理（2-3 実解析の Theorem 7.5-1）により、$T(X)$ は相対コンパクトで、$T$ の連続性は、$\cos$ の一様連続性から従う)

- **2. シャウダーの射影**
  - Lemma 1.2-1 (シャウダー射影：$K$ をバナッハ空間 $X$ のコンパクト集合、$\varepsilon > 0$ とする。このとき、有限個の点 $y_1, \dots, y_m \in K$ と、連続写像 $P: K \to \operatorname{conv}\{y_1, \dots, y_m\}$ で、すべての $x \in K$ について次を満たすものが存在する。 $\|P(x) - x\| < \varepsilon$)
  - Proof ($K$ はコンパクトなので、半径 $\varepsilon$ の球で $K$ を覆う有限個の点 $y_1, \dots, y_m \in K$ が取れる)

- **3. シャウダーの不動点定理**
  - Theorem 1.2-1 (シャウダーの不動点定理：$X$ をバナッハ空間、$C \subset X$ を空でない閉凸集合とする。$T: C \to C$ が連続で、$T(C)$ が相対コンパクトならば、$T$ は不動点をもつ)
  - Proof ($K = \overline{T(C)}$ はコンパクトで、$C$ が閉集合なので $K \subset C$ である)
  - Example 1.2-2 (コンパクト性が必要な例：$\ell^2$ を、2 乗総和可能な実数列のなすヒルベルト空間とし、$B$ を閉単位球とする。$f: B \to B$ を、次で定める。 $f(x) = \bigl(\sqrt{1 - \|x\|^2},\ x_1,\ x_2,\ \dots\bigr)$ $\|f(x)\|^2 = 1 - \|x\|^2 + \|x\|^2 = 1$ で、$f$ は連続である。$f(x) = x$ とすると、$x_1 = \sqrt{1 - \|x\|^2}$ と、$x_{k+1} = x_k$（$k \ge 1$）から、すべての成分が等しい。2 乗総和可能なので、すべて $0$ で、$x = 0$ となり、$x_1 = 1$ と矛盾する。したがって、$f$ は不動点をもたない。$f(B)$ は単位球面で、相対コンパクトではない)
  - Theorem 1.2-2 (シェーファーの定理：$X$ をバナッハ空間、$T: X \to X$ をコンパクト写像とする。このとき、次のいずれかが成り立つ。 (1) $T$ は不動点をもつ。 (2) 集合 $\{x \in X : x = \lambda T(x)\ \text{となる}\ \lambda \in (0, 1)\ \text{が存在する}\}$ は、非有界である)
  - Proof ((2) が成り立たないとして、(1) を示す。(2) の集合が有界なので、その集合の元のノルムの上界 $M$ に対し、$R > M$ を取る。$\rho(x) = x$（$\|x\| \le R$）、$\rho(x) = Rx/\|x\|$（$\|x\| > R$）で定めた写像 $\rho: X \to B_R$ は連続である)
  - Example 1.2-3 (事前評価による存在証明：$h \in C[0, 1]$ とする。境界値問題 $-u'' + u^3 = h$、$u(0) = u(1) = 0$ が、$C^2$ 級の解をもつことを示す。$X = C[0, 1]$ とし、$\displaystyle T(u) = \int_0^1G(\cdot, y)\,(h(y) - u(y)^3)\,dy$ とおくと、Example 1.2-1 と同様に、$T$ はコンパクト写像である。 $u = \lambda T(u)$（$0 < \lambda < 1$）とすると、$u \in C^2$ で $-u'' = \lambda(h - u^3)$ である。$u$ を掛けて $[0, 1]$ で積分し、境界項が消えることを使うと、$\displaystyle \int_0^1u'^2 + \lambda\int_0^1u^4 = \lambda\int_0^1hu$ となる。コーシー＝シュワルツの不等式と $\|u\|_{L^2} \le \|u\|_{L^4}$ から、$\|u\|_{L^4}^4 \le \|h\|_{L^2}\|u\|_{L^4}$ で、$\|u\|_{L^4}^3 \le \|h\|_{L^2}$ である。これを用いて $\displaystyle \int_0^1u'^2 \le \|h\|_{L^2}^{4/3}$ を得て、$u(0) = 0$ より $\|u\|_\infty \le \|u'\|_{L^2} \le \|h\|_{L^2}^{2/3}$ となる。この上界は $\lambda$ によらないので、Theorem 1.2-2 の (2) は成り立たず、$T$ は不動点をもつ。これが求める解である)
  - Remark (無限次元の不動点定理：シャウダー（Schauder）は 1930 年に、この定理を証明しました。同じ形の定理は、局所凸位相ベクトル空間へ、チコノフ（Tychonoff）によって拡張されています)

### §1.3 縮小写像原理とバナッハ空間の陰関数定理
**内容:** バナッハ空間での逆写像定理と陰関数定理、ニュートン法の二次収束

- **1. フレシェ微分**
  - Definition 1.3-1 (フレシェ微分：$X$、$Y$ をバナッハ空間、$U \subset X$ を開集合とする。写像 $F: U \to Y$ が、点 $x \in U$ でフレシェ微分可能であるとは、有界線形作用素 $A \in B(X, Y)$（$B(X, Y)$ は、$X$ から $Y$ への有界線形作用素全体）で、次を満たすものが存在することをいう。 $\lim_{h \to 0}\frac{\|F(x + h) - F(x) - Ah\|_Y}{\|h\|_X} = 0$ この $A$ は一意で、フレシェ微分といい、$F'(x)$ と書く。$U$ の各点でフレシェ微分可能で、$x \mapsto F'(x)$ が $B(X, Y)$ のノルムについて連続であるとき、$F$ は $C^1$ 級であるという)
  - Example 1.3-1 (ネミツキー作用素：$X = C[0, 1]$ に最大値ノルムを入れ、$F: X \to X$ を $F(u) = \sin u$（各点で $\sin$ を取る）とする。$F'(u)h = (\cos u)\,h$ である。実際、各点で $|\sin(u + h) - \sin u - (\cos u)h| \le h^2/2$ なので、$\|F(u + h) - F(u) - (\cos u)h\|_\infty \le \|h\|_\infty^2/2$ で、$\|h\|_\infty$ で割ると $0$ に収束する。また、$\|F'(u) - F'(v)\| \le \|\cos u - \cos v\|_\infty \le \|u - v\|_\infty$ なので、$F'$ は連続で、$F$ は $C^1$ 級である)
  - Proposition 1.3-1 (平均値の不等式：$F: U \to Y$ を $C^1$ 級とし、線分 $\{x + th : 0 \le t \le 1\}$ が $U$ に含まれるとする。このとき、次が成り立つ。 $\|F(x + h) - F(x)\| \le \sup_{0 \le t \le 1}\|F'(x + th)\|\ \|h\|$)
  - Proof ($F(x + h) \ne F(x)$ としてよい。ハーン＝バナッハの定理（4-1 関数解析の Theorem 4.1-1）により、$\|f\| = 1$、$f(F(x + h) - F(x)) = \|F(x + h) - F(x)\|$ となる $f \in Y^*$ が存在する)

- **2. パラメータに依存する縮小写像**
  - Theorem 1.3-1 (不動点のパラメータ連続性：$C$ をバナッハ空間の閉集合、$\Lambda$ を距離空間とし、$T: C \times \Lambda \to C$ が次の 2 つを満たすとする。 (1) ある $k < 1$ について、すべての $\lambda \in \Lambda$、$x, x' \in C$ で $\|T(x, \lambda) - T(x', \lambda)\| \le k\|x - x'\|$ である。 (2) 各 $x \in C$ で、$\lambda \mapsto T(x, \lambda)$ は連続である。このとき、各 $\lambda$ に対し、$x(\lambda) = T(x(\lambda), \lambda)$ を満たす $x(\lambda) \in C$ が一意に存在し、$\lambda \mapsto x(\lambda)$ は連続である)
  - Proof ($C$ は完備なので、バナッハの不動点定理により、$x(\lambda)$ は一意に存在する。$\lambda, \mu \in \Lambda$ に対して、次が成り立つ)
  - Example 1.3-2 (パラメータをもつ方程式：$\mathbb{R}$ 上で、$T(x, \lambda) = \tfrac{\lambda}{2}\cos x$ を考える。$|\partial_xT| \le |\lambda|/2$ なので、$|\lambda| \le 1$ では $k = 1/2$ の縮小写像で、方程式 $x = \tfrac{\lambda}{2}\cos x$ の解 $x(\lambda)$ が一意に存在し、$\lambda$ について連続である。$\lambda = 1$ では、反復 $x_0 = 0$、$x_{n+1} = \tfrac{1}{2}\cos x_n$ が、$0.5$、$0.4388$、$0.4528$、$0.4496$、$\dots$ と進み、$x(1) \approx 0.4502$ に収束する)

- **3. 逆写像定理と陰関数定理**
  - Theorem 1.3-2 (バナッハ空間の逆写像定理：$X$、$Y$ をバナッハ空間、$U \subset X$ を開集合、$F: U \to Y$ を $C^1$ 級とし、$x_0 \in U$ で $F'(x_0) \in B(X, Y)$ が全単射であるとする。このとき、$x_0$ の開近傍 $V$ と、$F(x_0)$ の開近傍 $W$ が存在して、$F: V \to W$ は全単射で、逆写像 $F^{-1}: W \to V$ も $C^1$ 級である)
  - Proof ($F(x_0 + \cdot) - F(x_0)$ に置き換えて、$x_0 = 0$、$F(0) = 0$ としてよい。$A = F'(0)$ とおく。$A$ は有界な全単射なので、開写像定理（4-1 関数解析の Theorem 4.4-1）により $A^{-1}$ は有界である)
  - Example 1.3-3 (逆写像定理による方程式の解：$X = C[0, 1]$ 上で、$F(u) = u + 0.3\sin u$ とおく。Example 1.3-1 から $F'(0) = 1.3\,I$ は可逆で、Theorem 1.3-2 により、定数関数 $y = 0.1$ のような小さい $y$ に対し、$F(u) = y$ の解が一意に存在する。証明の中の反復 $u_{n+1} = y - 0.3\sin u_n$ を、$u_0 = 0$ から始めると、$0.1$、$0.0701$、$0.0790$、$0.0763$、$0.0771$、$\dots$ となり、$u \approx 0.0769$ に収束する。縮小率は、$0.3$ 以下である)
  - Theorem 1.3-3 (バナッハ空間の陰関数定理：$X$、$Y$、$Z$ をバナッハ空間、$U \subset X \times Y$ を開集合、$F: U \to Z$ を $C^1$ 級とし、$F(x_0, y_0) = 0$ で、偏微分 $\partial_yF(x_0, y_0) \in B(Y, Z)$ が全単射であるとする。このとき、$x_0$ の開近傍 $N$ と $y_0$ の開近傍 $M$、および $C^1$ 級の写像 $\varphi: N \to M$ が存在して、$(x, y) \in N \times M$ について、$F(x, y) = 0$ と $y = \varphi(x)$ は同値で、次が成り立つ。 $\varphi'(x) = -\bigl(\partial_yF(x, \varphi(x))\bigr)^{-1}\,\partial_xF(x, \varphi(x))$)
  - Proof ($\Phi(x, y) = (x, F(x, y))$ は、$U$ から $X \times Z$ への $C^1$ 級の写像で、$\Phi'(x_0, y_0)(\xi, \eta) = (\xi,\ \partial_xF\,\xi + \partial_yF\,\eta)$ である)
  - Example 1.3-4 (小さい非線形項をもつ境界値問題：Example 1.2-1 の積分作用素 $T$ を使って、$F(\varepsilon, u) = u - \varepsilon T(u)$ とおく。$F: \mathbb{R} \times C[0, 1] \to C[0, 1]$ は $C^1$ 級で、$F(0, 0) = 0$、$\partial_uF(0, 0) = I$ は全単射である。Theorem 1.3-3 により、$\varepsilon = 0$ の近くで、$u = \varepsilon T(u)$ すなわち $-u'' = \varepsilon\cos u$、$u(0) = u(1) = 0$ の解 $u(\varepsilon)$ が、一意に、$C^1$ 級に存在する。導関数は、$u'(0) = -\partial_\varepsilon F(0, 0) = T(0)$ から、$\displaystyle u'(0)(x) = \int_0^1G(x, y)\,dy = x(1 - x)/2$ である。これは、方程式を $\varepsilon$ の 1 次まで展開した、$-u'' = \varepsilon$ の解 $\varepsilon x(1 - x)/2$ と一致する)

- **4. ニュートン法の収束**
  - Theorem 1.3-4 (ニュートン法の二次収束：$F: U \to Y$ を $C^1$ 級とし、$F'$ が $L$ でリプシッツ連続、すなわち $\|F'(x) - F'(x')\| \le L\|x - x'\|$ であるとする。$F(x^*) = 0$ で、$F'(x^*)$ が全単射、$\|F'(x^*)^{-1}\| \le \beta$ とする。$\overline{B}_\delta(x^*) \subset U$ を満たす $\delta \le 1/(4\beta L)$ を取る。このとき、$\|x_0 - x^*\| < \delta$ ならば、ニュートン法の反復 $x_{n+1} = x_n - F'(x_n)^{-1}F(x_n)$ は、すべて定義でき、$x^*$ に収束し、次が成り立つ。 $\|x_{n+1} - x^*\| \le 2\beta L\,\|x_n - x^*\|^2$)
  - Proof ($\|x - x^*\| \le \delta$ とする。$\|F'(x^*)^{-1}(F'(x) - F'(x^*))\| \le \beta L\delta \le 1/4$ なので、ノイマン級数により $F'(x)$ は可逆で、$\|F'(x)^{-1}\| \le \beta/(1 - 1/4) \le 2\beta$ である)
  - Example 1.3-5 (平方根の計算：$F(x) = x^2 - 2$ とする。ニュートン法は $x_{n+1} = (x_n + 2/x_n)/2$ で、$x_0 = 1.5$ から、$1.416667$、$1.414216$、$1.414214$ と進む。誤差は $8.6 \times 10^{-2}$、$2.5 \times 10^{-3}$、$2.1 \times 10^{-6}$、約 $10^{-12}$ で、桁数がほぼ倍になる。実際、$e_1/e_0^2 \approx 0.333$ は、漸近的な定数 $F''(x^*)/(2F'(x^*)) = 1/(2\sqrt{2}) \approx 0.354$ に近い)
  - Remark (反復法と存在定理：逆写像定理や陰関数定理は、方程式の解が、パラメータにどう依存するかを教えます。シャウダーの定理が解の存在だけを与えるのに対し、縮小写像による定理は、解の一意性と、反復による近似も与えます)

### §1.4 角谷の不動点定理とナッシュ均衡
**内容:** 集合値写像の不動点、ゲーム理論への応用

- **1. 集合値写像と角谷の不動点定理**
  - Definition 1.4-1 (集合値写像と閉グラフ：$C \subset \mathbb{R}^n$ とする。各 $x \in C$ に、$C$ の空でない部分集合 $\Phi(x)$ を対応させる規則 $\Phi$ を、$C$ 上の集合値写像といい、$\Phi: C \rightrightarrows C$ と書く。$\Phi$ のグラフを、$\{(x, y) \in C \times C : y \in \Phi(x)\}$ で定める。グラフが $C \times C$ の閉集合であるとき、$\Phi$ は閉グラフをもつという。点 $x$ が $x \in \Phi(x)$ を満たすとき、$x$ を $\Phi$ の不動点という)
  - Example 1.4-1 (不連続な 1 変数の対応：$C = [0, 1]$ 上で、$\Phi(x) = \{1\}$（$x < 1/2$）、$\Phi(1/2) = [0, 1]$、$\Phi(x) = \{0\}$（$x > 1/2$）とする。値はすべて凸集合で、グラフは、$\{(x, 1) : x < 1/2\}$ と、線分 $\{1/2\} \times [0, 1]$ と、$\{(x, 0) : x > 1/2\}$ の和集合の閉包で、閉集合である。$\Phi$ に連続な 1 価関数の選択はないが、$1/2 \in \Phi(1/2)$ なので、$x = 1/2$ が不動点である)
  - Theorem 1.4-1 (角谷の不動点定理：$C \subset \mathbb{R}^n$ を、空でないコンパクト凸集合とする。$\Phi: C \rightrightarrows C$ が、すべての $x$ で $\Phi(x)$ が凸で、閉グラフをもつならば、$\Phi$ は不動点をもつ)
  - Proof ((i) $C$ が $n$ 単体 $\Delta$ の場合。Lemma 1.1-3 により、目の細かさが $1/m$ 以下の、$\Delta$ の三角形分割 $\mathcal{T}_m$ を取る。$\mathcal{T}_m$ の各頂点 $v$ に、点 $y_v \in \Phi(v)$ を 1 つ選ぶ)

- **2. ナッシュ均衡の存在**
  - Definition 1.4-2 (有限ゲームとナッシュ均衡：プレイヤー $1, \dots, N$ がいて、プレイヤー $i$ の純粋戦略の集合が $S_i = \{1, \dots, m_i\}$、利得関数が $u_i: S_1 \times \dots \times S_N \to \mathbb{R}$ であるとする。プレイヤー $i$ の混合戦略とは、$S_i$ の上の確率ベクトル $\sigma_i = (\sigma_i(1), \dots, \sigma_i(m_i))$ で、その全体を単体 $\Delta_i$ とする。混合戦略の組 $\sigma = (\sigma_1, \dots, \sigma_N)$ に対する、プレイヤー $i$ の期待利得を、次で定める。 $U_i(\sigma) = \sum_{s \in S}\Bigl(\prod_{j = 1}^N\sigma_j(s_j)\Bigr)u_i(s)$ 混合戦略の組 $\sigma^*$ がナッシュ均衡であるとは、すべての $i$ と、すべての $\tau_i \in \Delta_i$ について、他のプレイヤーの戦略 $\sigma_{-i}^*$ を固定したとき、次が成り立つことをいう。 $U_i(\sigma^*) \ge U_i(\tau_i, \sigma_{-i}^*)$)
  - Example 1.4-2 (コイン合わせ：2 人のプレイヤーが、表（$H$）か裏（$T$）を同時に出し、そろえばプレイヤー 1 が $1$、そろわなければ $-1$ の利得を得る（プレイヤー 2 は反対）。純粋戦略の組は、どれも、一方が戦略を変えれば得をするので、純粋戦略のナッシュ均衡はない。混合戦略では、プレイヤー 2 が $H$ を確率 $q$ で出すとき、プレイヤー 1 の期待利得は、$H$ を出すと $q - (1 - q) = 2q - 1$、$T$ を出すと $1 - 2q$ である。$q = 1/2$ なら、どちらを出しても、すなわちどのような混合戦略でも、期待利得が $0$ で等しい。対称に、プレイヤー 1 が確率 $1/2$ で $H$ を出すとき、プレイヤー 2 の期待利得も $0$ で変わらない。よって、$\sigma^* = ((1/2, 1/2), (1/2, 1/2))$ はナッシュ均衡である)
  - Theorem 1.4-2 (ナッシュの定理：有限ゲームには、混合戦略のナッシュ均衡が存在する)
  - Proof ($C = \Delta_1 \times \dots \times \Delta_N$ は、ユークリッド空間のコンパクト凸集合である。$\sigma \in C$ に対し、プレイヤー $i$ の最適応答の集合を、次で定める)
  - Example 1.4-3 (男女の争い：2 人のプレイヤーが、$A$ か $B$ を選ぶ。両方が $A$ なら利得は $(2, 1)$、両方が $B$ なら $(1, 2)$、そろわなければ $(0, 0)$ とする。純粋戦略の均衡は、$(A, A)$ と $(B, B)$ である。混合戦略の均衡を探す。プレイヤー 1 が $A$ を確率 $p$、プレイヤー 2 が $A$ を確率 $q$ で選ぶとする。プレイヤー 2 の期待利得は、$A$ を選ぶと $p$、$B$ を選ぶと $2(1 - p)$ で、$0 < q < 1$ の均衡では両者が等しいので $p = 2/3$ である。プレイヤー 1 の期待利得は、$A$ を選ぶと $2q$、$B$ を選ぶと $1 - q$ で、$q = 1/3$ である。したがって、第 3 の均衡 $p = 2/3$、$q = 1/3$ があり、各プレイヤーの期待利得は $2/3$ である。この例のように、ナッシュ均衡は一意とは限らない)

- **3. ミニマックス定理**
  - Corollary 1.4-1 (ミニマックス定理：$A$ を $m \times n$ 実行列とし、$\Delta_m$、$\Delta_n$ を確率ベクトルの集合とする。このとき、次が成り立つ。 $\max_{x \in \Delta_m}\ \min_{y \in \Delta_n}\ x^\top Ay = \min_{y \in \Delta_n}\ \max_{x \in \Delta_m}\ x^\top Ay$)
  - Proof (プレイヤー 1 の利得を $x^\top Ay$、プレイヤー 2 の利得を $-x^\top Ay$ とする零和ゲームを考える)
  - Example 1.4-4 (じゃんけんの利得行列：利得行列 $A = \begin{pmatrix}0&-1&1\\1&0&-1\\-1&1&0\end{pmatrix}$（行がプレイヤー 1 のグー、チョキ、パー、列がプレイヤー 2 のグー、チョキ、パー）の零和ゲームでは、$x^* = y^* = (1/3, 1/3, 1/3)$ が均衡である。実際、どの列についても、$x^{*\top}A$ の成分は $0$ で、どの行についても、$Ay^*$ の成分は $0$ なので、$x^\top Ay^* = x^{*\top}Ay = 0$ である。ミニマックス値は $0$ である)
  - Remark (ナッシュ均衡と不動点定理：ナッシュ（Nash）は 1950 年に、ブラウワーの不動点定理を用いて、この存在定理を証明しました。ここで使った角谷（Kakutani）の定理は、1941 年に、フォン・ノイマンのミニマックス定理の証明を簡略にする目的で、ブラウワーの定理から導かれました)

---

## Chapter 2: 写像度理論
**テーマ:** ブラウワーの写像度とレレイ＝シャウダーの写像度

### §2.1 ブラウワーの写像度
**内容:** 滑らかな場合の定義、正則値による計算

- **1. 正則値と写像度の定義**
  - Definition 2.1-1 (臨界点と正則値：$\Omega \subset \mathbb{R}^n$ を有界な開集合、$f: \overline{\Omega} \to \mathbb{R}^n$ を、$\overline{\Omega}$ を含む開集合上で $C^1$ 級の写像とする（以下、$f \in C^1(\overline{\Omega})$ と書く）。ヤコビ行列式を $J_f(x) = \det Df(x)$ とする。$J_f(x) = 0$ となる点 $x$ を $f$ の臨界点といい、臨界点の像を臨界値という。$y \in \mathbb{R}^n$ が、$f(x) = y$ となるすべての $x \in \overline{\Omega}$ で $J_f(x) \ne 0$ を満たすとき、$y$ を正則値という)
  - Example 2.1-1 (3 次関数の正則値：$\Omega = (-2, 2)$、$f(x) = x^3 - x$ とする。$J_f(x) = f'(x) = 3x^2 - 1$ で、臨界点は $x = \pm 1/\sqrt{3}$、臨界値は $f(\mp 1/\sqrt{3}) = \pm 2/(3\sqrt{3}) \approx \pm 0.385$ である。$y = 0$ は、$f(x) = 0$ の解が $-1$、$0$、$1$ で、$J_f$ が $2$、$-1$、$2$ なので、正則値である。一方 $y = 0.385\ldots$ は、臨界値なので、正則値ではない)
  - Definition 2.1-2 (正則値での写像度：$f \in C^1(\overline{\Omega})$ とし、$y \notin f(\partial\Omega)$ が正則値であるとする。$y$ における $f$ の写像度（ブラウワーの写像度）を、次で定める。 $\deg(f, \Omega, y) = \sum_{x \in \Omega,\ f(x) = y}\operatorname{sgn}J_f(x)$ 解がないときは、和は空で、写像度は $0$ である)
  - Example 2.1-2 (1 変数と複素平面の例：(1) Example 2.1-1 で、$y = 0$ のとき、$x = -1, 0, 1$ での符号は $+1$、$-1$、$+1$ で、$\deg(f, (-2, 2), 0) = 1$ である。この値は、$f(-2) = -6 < 0 < 6 = f(2)$ という境界での振る舞いに対応している。 (2) $\mathbb{R}^2 = \mathbb{C}$ の単位円板 $\Omega$ で、$f(z) = z^2$ とする。$y = 1/4$ の解は $z = \pm 1/2$ で、$J_f = |f'(z)|^2 = 4|z|^2 = 1 > 0$ なので、$\deg(f, \Omega, 1/4) = 2$ である。$f(z) = \bar{z}$（複素共役）では、$J_f = -1$ なので、$\deg(f, \Omega, y) = -1$（$|y| < 1$）である)

- **2. サードの定理**
  - Lemma 2.1-1 (サードの定理（$n$ 次元から $n$ 次元の場合）：$\Omega \subset \mathbb{R}^n$ を開集合、$f: \Omega \to \mathbb{R}^n$ を $C^1$ 級とする。このとき、臨界値の集合 $f(\{x \in \Omega : J_f(x) = 0\})$ は、ルベーグ測度が $0$ である)
  - Proof ($Z = \{x \in \Omega : J_f(x) = 0\}$ とおく。$\Omega$ は、可算個の閉立方体で覆えるので、辺の長さ $s$ の閉立方体 $Q \subset \Omega$ について、$f(Z \cap Q)$ の測度が $0$ であることを示せばよい)
  - Example 2.1-3 (臨界値が測度 0 であることの確認：$f(x) = x^3 - x$（$\mathbb{R}$ 上）では、臨界値は、$\pm 2/(3\sqrt{3})$ の 2 点だけで、測度は $0$ である。したがって、これ以外のすべての $y$ は正則値で、$\deg$ を、Definition 2.1-2 で定義できる。$f(x) = x^2$ では、臨界値は $0$ だけで、$y > 0$ では $\deg(f, (-2, 2), y) = (+1) + (-1) = 0$ となる)

- **3. 写像度の積分表示**
  - Lemma 2.1-2 (積分表示：$f \in C^1(\overline{\Omega})$ とし、$y \notin f(\partial\Omega)$ を正則値とする。このとき、ある $\varepsilon_0 > 0$ が存在して、$0 < \varepsilon < \varepsilon_0$ と、台が球 $B_\varepsilon(0)$ に含まれる連続関数 $\varphi \ge 0$、$\displaystyle\int\varphi = 1$ のすべてについて、次が成り立つ。 $\deg(f, \Omega, y) = \int_\Omega\varphi(f(x) - y)\,J_f(x)\,dx$)
  - Proof ($f(x) = y$ となる $x \in \overline{\Omega}$ は、$\Omega$ の中に有限個 $x_1, \dots, x_m$ ある（$y \notin f(\partial\Omega)$）)
  - Example 2.1-4 (1 次元での積分表示：$f(x) = x^3 - x$、$\Omega = (-2, 2)$、$y = 0$ とし、$\varphi$ を、台が $[-0.1, 0.1]$ の、積分が $1$ の連続関数とする。$\displaystyle \int_{-2}^2\varphi(f(x))f'(x)\,dx$ は、置換 $w = f(x)$ により、$\displaystyle \int_{f(-2)}^{f(2)}\varphi(w)\,dw = \int_{-6}^6\varphi(w)\,dw = 1$ である。これは、Example 2.1-2 (1) の $\deg = 1$ に一致する。3 つの解の近傍での寄与は、$+1$、$-1$、$+1$ で、足して $1$ になる)
  - Remark (写像度の幾何学的な意味：写像度は、$f$ が $\Omega$ を、点 $y$ の周りに、符号つきで何回覆うかを表します)

### §2.2 写像度の性質
**内容:** ホモトピー不変性、加法性、解の存在への応用

- **1. ピオラの恒等式**
  - Lemma 2.2-1 (ピオラの恒等式：$f = (f_1, \dots, f_n)$ を $C^2$ 級とし、$C_{ij}$ を、行列 $Df = (\partial_jf_k)_{k, j}$ の $(i, j)$ 成分の余因子とする。このとき、次が成り立つ。 $\sum_{j = 1}^n\partial_jC_{ij} = 0 \qquad (i = 1, \dots, n)$ また、$\displaystyle \sum_j\partial_jf_k\,C_{ij} = \delta_{ki}J_f$ が成り立つ)
  - Proof (行列式の展開から、$\displaystyle J_f = \sum_{\sigma \in S_n}\operatorname{sgn}\sigma\prod_k\partial_{\sigma(k)}f_k$ で、余因子は $\displaystyle C_{ij} = \sum_{\sigma:\,\sigma(i) = j}\operatorname{sgn}\sigma\prod_{k \ne i}\partial_{\sigma(k)}f_k$ である)
  - Lemma 2.2-2 (発散方程式の解：$a > 0$ とし、$\psi \in C_c^\infty((-a, a)^n)$ が $\displaystyle\int\psi\,dx = 0$ を満たすとする。このとき、$w \in C_c^\infty((-a, a)^n; \mathbb{R}^n)$ で、$\operatorname{div}w = \psi$ となるものが存在する)
  - Proof ($n$ についての帰納法で示す。$n = 1$ では、$\displaystyle w(t) = \int_{-a}^t\psi(s)\,ds$ とおくと、$\int\psi = 0$ から、$w$ は $t$ が $a$ に近いところで $0$ で、台はコンパクトである)

- **2. 写像度の定義と局所一定性**
  - Definition 2.2-1 ($C^2$ 級の写像の写像度：$f \in C^2(\overline{\Omega})$（$\overline{\Omega}$ を含む開集合上で $C^2$ 級）、$y \notin f(\partial\Omega)$ とし、$d = \operatorname{dist}(y, f(\partial\Omega)) > 0$、$a = d/\sqrt{n}$ とおく。台が $(-a, a)^n$ に含まれる $\varphi \in C_c^\infty(\mathbb{R}^n)$ で、$\int\varphi = 1$ となるものを、$(f, y)$ に対する許容関数という。このとき、$y$ における $f$ の写像度を、次で定める。 $\deg(f, \Omega, y) = \int_\Omega\varphi(f(x) - y)\,J_f(x)\,dx$)
  - Example 2.2-1 (臨界値での写像度：単位円板 $\Omega$ 上の $f(z) = z^2$ で、$y = 0$ は臨界値である。$\partial\Omega$ 上で $|f| = 1$ なので $d = 1$ で、許容関数 $\varphi$ に対する積分は、Theorem 2.2-1 により、$|y|$ の小さい正則値 $y$ での値と等しい。$z^2 = y$ の解は $\pm\sqrt{y}$ で、$J_f = 4|z|^2 > 0$ なので、$\deg(f, \Omega, 0) = 2$ となる。これは、$z = 0$ が、重複度 $2$ の零点であることを反映している)
  - Theorem 2.2-1 (写像度の well-defined 性と局所一定性：$f \in C^2(\overline{\Omega})$ とする。このとき、次が成り立つ。 (1) $\deg(f, \Omega, y)$ は、許容関数 $\varphi$ の選び方によらない。 (2) $y$ が正則値なら、$\deg(f, \Omega, y)$ は Definition 2.1-2 の値に等しい。 (3) $\deg(f, \Omega, y)$ は整数値で、$y$ の関数として、$\mathbb{R}^n \setminus f(\partial\Omega)$ 上で局所一定である)
  - Proof ((1) $\varphi_1$、$\varphi_2$ を許容関数とし、$\psi = \varphi_1 - \varphi_2$ とおく)

- **3. 連続写像への拡張**
  - Definition 2.2-2 (連続写像の写像度：$f \in C(\overline{\Omega}; \mathbb{R}^n)$、$y \notin f(\partial\Omega)$、$d = \operatorname{dist}(y, f(\partial\Omega))$ とする。$f$ を連続に $\mathbb{R}^n$ 全体に拡張し（ティーツェの拡張定理、2-5 位相空間論の Theorem 6.4-1）、軟化子（5-2 偏微分方程式の Lemma 1.3-1）で滑らかにして、$\|g - f\|_\infty < d$ を満たす $g \in C^2(\overline{\Omega})$ を取る。このとき、次で定める。 $\deg(f, \Omega, y) = \deg(g, \Omega, y)$)
  - Example 2.2-2 (滑らかでない写像：$f(x) = x|x|$ は、$\mathbb{R}$ で連続（$C^1$ 級だが $C^2$ 級ではない）である。$\Omega = (-1, 1)$、$y = 0$ とすると、$f(\pm 1) = \pm 1$ なので $d = 1$ である。$g(x) = x^3$ は $C^2$ 級で、$|f(x) - g(x)| = x^2(1 - |x|)$ の最大値は $4/27 < 1$ なので、$g$ は近似として使える。 $g$ では、$y = 0$ は臨界値だが、$y = \delta > 0$（小さい）では、解は $x = \delta^{1/3}$ だけで $J_g = 3x^2 > 0$ なので、$\deg(g, \Omega, \delta) = 1$ である。Theorem 2.2-1 (3) により、$\deg(g, \Omega, 0) = 1$ で、$\deg(f, \Omega, 0) = 1$ を得る)
  - Theorem 2.2-2 (写像度の性質：$\Omega \subset \mathbb{R}^n$ を有界な開集合、$f \in C(\overline{\Omega}; \mathbb{R}^n)$、$y \notin f(\partial\Omega)$ とする。このとき、$\deg(f, \Omega, y)$ は well-defined で、次を満たす。 (1) 正規性：$y \in \Omega$ ならば、$\deg(\mathrm{id}, \Omega, y) = 1$ である。 (2) 解の存在：$\deg(f, \Omega, y) \ne 0$ ならば、$f(x) = y$ となる $x \in \Omega$ が存在する。 (3) 加法性：$\Omega_1$、$\Omega_2$ を、$\Omega$ の互いに交わらない開部分集合とし、$y \notin f(\overline{\Omega} \setminus (\Omega_1 \cup \Omega_2))$ ならば、次が成り立つ。 $\deg(f, \Omega, y) = \deg(f, \Omega_1, y) + \deg(f, \Omega_2, y)$ (4) ホモトピー不変性：$H \in C([0, 1] \times \overline{\Omega}; \mathbb{R}^n)$ が、すべての $t$ で $y \notin H(t, \partial\Omega)$ を満たすならば、$\deg(H(t, \cdot), \Omega, y)$ は $t$ によらない。 (5) 境界値への依存：$f = g$ が $\partial\Omega$ 上で成り立つならば、$\deg(f, \Omega, y) = \deg(g, \Omega, y)$ である)
  - Proof (まず、$C^2$ 級の写像 $g_0$、$g_1$ が、ともに $\|g_i - f\|_\infty < d$ を満たすとき、$g_t = (1 - t)g_0 + tg_1$ は、$\|g_t - f\| < d$ なので、$\partial\Omega$ 上で $|g_t - y| \ge |f - y| - |g_t - f| > 0$ である)

- **4. 写像度の応用**
  - Theorem 2.2-3 (写像度によるブラウワーの不動点定理の証明：$B$ を $\mathbb{R}^n$ の閉球とし、$f: B \to B$ を連続とする。このとき、$f$ は不動点をもつ)
  - Proof ($\partial B$ 上に不動点があれば終わりなので、ないとする。$H(t, x) = x - tf(x)$（$0 \le t \le 1$）とおく)
  - Theorem 2.2-4 (ルーシェ型定理：$f, g \in C(\overline{\Omega}; \mathbb{R}^n)$ とし、$\partial\Omega$ 上のすべての $x$ で $|g(x) - f(x)| < |f(x) - y|$ が成り立つならば、$\deg(g, \Omega, y) = \deg(f, \Omega, y)$ である)
  - Proof ($H(t, x) = (1 - t)f(x) + tg(x)$ とおくと、$\partial\Omega$ 上で $|H(t, x) - y| \ge |f(x) - y| - t|g(x) - f(x)| > 0$ である。Theorem 2.2-2 (4) により、写像度は等しい)
  - Example 2.2-3 (多項式の零点：$P(z) = z^5 + 3z + 1$ を、$\mathbb{R}^2 = \mathbb{C}$ の円板 $\Omega = \{|z| < 2\}$ 上で考える。$|z| = 2$ では $|P(z) - z^5| = |3z + 1| \le 7 < 32 = |z^5 - 0|$ なので、Theorem 2.2-4 により $\deg(P, \Omega, 0) = \deg(z^5, \Omega, 0)$ である。$z^5 = y$（$y \ne 0$ は小さい）は、$5$ 個の単純な解をもち、$J = |5z^4|^2 > 0$ なので、$\deg(z^5, \Omega, 0) = 5$ である（Theorem 2.2-1 (3)）。よって $\deg(P, \Omega, 0) = 5$ で、(2) により $P$ は $\Omega$ に零点をもつ。正則関数では、$J_P = |P'|^2 \ge 0$ なので、零点が単純なら、各零点が $+1$ を与える。実際、$P(z) = P'(z) = 0$ とすると、$z^4 = -3/5$ から $P(z) = \tfrac{12}{5}z + 1$ となり $z = -5/12$ だが、$(-5/12)^4 \ne -3/5$ なので、重複する零点はない。したがって、零点は、ちょうど 5 個の単純な零点である)
  - Remark (回転数と複素解析との関係：$n = 2$ で、$\Omega$ が円板、$f$ が複素数値の連続関数のとき、$\deg(f, \Omega, 0)$ は、境界の曲線 $f|_{\partial\Omega}$ が原点の周りを回る回数（回転数）に等しくなります)

### §2.3 ボルスク＝ウラムの定理
**内容:** 球面上の奇写像の写像度とその帰結

- **1. 奇写像の写像度**
  - Definition 2.3-1 (対称領域と奇写像：$\Omega \subset \mathbb{R}^n$ が、$x \in \Omega$ ならば $-x \in \Omega$ を満たすとき、対称であるという。対称な領域 $\Omega$ 上の写像 $f$ が、次を満たすとき、奇写像という。 $f(-x) = -f(x)$)
  - Example 2.3-1 (奇写像の例：線形写像 $f(x) = Ax$ は奇写像で、$A$ が可逆なら、単位球 $\Omega$ で $\deg(f, \Omega, 0) = \operatorname{sgn}\det A = \pm 1$ である。複素平面上の $f(z) = z^3$ も奇写像で、$f(z) = y$ の 3 個の解がすべて $J_f = 9|z|^4 > 0$ なので、$y \ne 0$ の小さい値で $\deg = 3$ である。いずれも奇数である。一方、$f(z) = z^2$ は、偶写像（$f(-z) = f(z)$）で、$\deg = 2$ である)
  - Lemma 2.3-1 (奇写像の摂動：$\Omega \subset \mathbb{R}^n$ を有界な対称開集合で $0 \in \Omega$ とし、$g: \mathbb{R}^n \to \mathbb{R}^n$ を、奇写像で $C^\infty$ 級とする。$n \times n$ 実行列 $A$ に対し、$g_A(x) = g(x) + Ax$ とおく。このとき、ほとんどすべての $A$ について、次の 2 つが成り立つ。 (1) $J_{g_A}(0) \ne 0$ である。 (2) $g_A(x) = 0$ となる $x \in \Omega \setminus \{0\}$ では、すべて $J_{g_A}(x) \ne 0$ である)
  - Proof ((1) $\det(Dg(0) + A)$ は、$A$ の成分の、恒等的に $0$ ではない多項式なので、その零点集合は測度 $0$ である。 (2) $U_j = \{x \in \Omega : x_j \ne 0\}$ とおく)
  - Theorem 2.3-1 (ボルスクの奇写像定理：$\Omega \subset \mathbb{R}^n$ を有界な対称開集合で $0 \in \Omega$ とし、$f \in C(\overline{\Omega}; \mathbb{R}^n)$ を奇写像で、$0 \notin f(\partial\Omega)$ を満たすものとする。このとき、$\deg(f, \Omega, 0)$ は奇数である)
  - Proof ($\displaystyle d = \min_{x \in \partial\Omega}|f(x)| > 0$、$\displaystyle R = \max_{x \in \overline{\Omega}}|x|$ とする。$\Omega$ が対称なので、$\overline{\Omega}$ も対称である)
  - Example 2.3-2 (奇写像の全射性：$f(x_1, x_2) = (x_1^3 + x_2,\ x_2^3 - x_1)$ は $\mathbb{R}^2$ 上の奇写像で、$\langle f(x), x\rangle = x_1^4 + x_2^4 \ge |x|^4/2$ なので、$|x| \to \infty$ で $|f(x)| \to \infty$ である。任意の $y \in \mathbb{R}^2$ に対し、$R$ を、$\partial B_R$ 上で $|f| > |y|$ となるように取ると、$H(t, x) = f(x) - ty$ は $\partial B_R$ 上で $0$ にならず、Theorem 2.2-2 (4) と Theorem 2.3-1 により、$\deg(f, B_R, y) = \deg(f, B_R, 0)$ は奇数で $0$ ではない。したがって、$f(x) = y$ は解をもつ。つまり、$f$ は全射である。たとえば、$y = (1, 0)$ の方程式 $x_1^3 + x_2 = 1$、$x_2^3 - x_1 = 0$ には、解が存在する)

- **2. ボルスク＝ウラムの定理**
  - Theorem 2.3-2 (ボルスク＝ウラムの定理：$S^n = \{x \in \mathbb{R}^{n+1} : |x| = 1\}$ とし、$g: S^n \to \mathbb{R}^n$ を連続とする。このとき、次を満たす $x \in S^n$ が存在する。 $g(x) = g(-x)$)
  - Proof (すべての $x$ で $g(x) \ne g(-x)$ だとして矛盾を導く。$h(x) = g(x) - g(-x)$ は、$S^n$ 上の連続な奇写像で、どこでも $0$ にならない)
  - Example 2.3-3 (赤道の温度：$n = 1$ の場合、$S^1$（地球の赤道）上の連続関数 $g$（温度）に対し、$g(x) = g(-x)$ となる、正反対の 2 点 $x$、$-x$ が存在する。これは、中間値の定理から直接分かる。$h(\theta) = g(\theta) - g(\theta + \pi)$ は $h(\theta + \pi) = -h(\theta)$ を満たすので、$h(0)$ と $h(\pi)$ は符号が逆（または $0$）で、$[0, \pi]$ に $h$ の零点がある。 $n = 2$（地球の表面 $S^2$）では、温度と気圧の組 $g = (T, P): S^2 \to \mathbb{R}^2$ に対し、Theorem 2.3-2 により、$T$ も $P$ も等しい正反対の 2 点が存在する)

- **3. 被覆と奇写像への帰結**
  - Corollary 2.3-1 (球面から球面への奇写像：$n \ge 1$ とする。連続な奇写像 $p: S^n \to S^{n-1}$ は存在しない)
  - Proof (存在するとして、$S^{n-1} \subset \mathbb{R}^n$ とみて、$p$ を $S^n \to \mathbb{R}^n$ の写像に Theorem 2.3-2 を適用する)
  - Corollary 2.3-2 (リュステルニク＝シュニレルマン＝ボルスクの被覆定理：$S^n$ が、$n + 1$ 個の閉集合 $F_1, \dots, F_{n+1}$ で覆われているとする。このとき、ある $F_i$ は、正反対の 2 点 $x$、$-x$ を含む)
  - Proof ($g(x) = \bigl(\operatorname{dist}(x, F_1), \dots, \operatorname{dist}(x, F_n)\bigr)$ とおくと、$g: S^n \to \mathbb{R}^n$ は連続である。Theorem 2.3-2 により、$g(x) = g(-x)$ となる $x$ が存在する)
  - Example 2.3-4 (円周の被覆：$S^1$ を、2 個の閉弧 $F_1$、$F_2$ で覆う。$n = 1$ なので、Corollary 2.3-2 により、どちらかの弧は、正反対の 2 点を含む。したがって、その弧の長さは $\pi$ 以上である。たとえば、$F_1$ を、角 $\theta$ が $[-\pi/2, \pi/2]$ の弧、$F_2$ を、$[\pi/2, 3\pi/2]$ の弧とすると、$F_1$ は $\theta = \pm\pi/2$ の対を含み、$F_2$ も同じ対を含む)
  - Remark (ボルスク＝ウラムの定理の諸形態：ボルスク＝ウラムの定理は、ボルスク（Borsuk）が 1933 年に証明しました。実は、ウラム（Ulam）が予想したものです)

### §2.4 レレイ＝シャウダーの写像度
**内容:** 無限次元バナッハ空間上のコンパクト摂動への拡張

- **1. ルレ＝シャウダー写像度の定義**
  - Lemma 2.4-1 (有限次元への還元：$F$ を有限次元のノルム空間、$E \subset F$ を部分空間、$\Omega \subset F$ を有界な開集合とし、$S: \overline{\Omega} \to E$ を連続写像で、$0 \notin (I - S)(\partial\Omega)$ とする。このとき、次が成り立つ。 $\deg_F(I - S, \Omega, 0) = \deg_E\bigl((I - S)|_{\Omega \cap E},\ \Omega \cap E,\ 0\bigr)$)
  - Proof ($S$ を、$E$ に値をとる $C^2$ 級の写像で一様に近似して（成分ごとに拡張・軟化する）、$S$ が $C^2$ 級としてよい。$F = E \oplus E'$（$E'$ は直交補空間）と分け、$x = (x', x'')$ と書くと、$(I - S)(x) = (x' - S(x),\ x'')$ である)
  - Definition 2.4-1 (ルレ＝シャウダー写像度：$X$ をバナッハ空間、$\Omega \subset X$ を有界な開集合、$T: \overline{\Omega} \to X$ をコンパクト写像で、$0 \notin (I - T)(\partial\Omega)$ とする。$d = \operatorname{dist}(0, (I - T)(\partial\Omega)) > 0$ とし、$K = \overline{T(\overline{\Omega})}$ に、$\varepsilon < d$ のシャウダー射影 $P_\varepsilon: K \to X_\varepsilon = \operatorname{span}\{y_1, \dots, y_m\}$ を取る（Lemma 1.2-1）。$T_\varepsilon = P_\varepsilon \circ T$ とおき、次を $T$ のルレ＝シャウダー写像度という。 $\deg_{LS}(I - T, \Omega, 0) = \deg_{X_\varepsilon}\bigl((I - T_\varepsilon)|_{\Omega \cap X_\varepsilon},\ \Omega \cap X_\varepsilon,\ 0\bigr)$ 一般の点 $y$ では、$\deg_{LS}(I - T, \Omega, y) = \deg_{LS}(I - (T + y), \Omega, 0)$ と定める)
  - Example 2.4-1 (有限階の場合：$X = \mathbb{R}^n$ では、$T$ は常にコンパクトで、$X_\varepsilon$ を $X$ そのものに取れるので、ルレ＝シャウダー写像度は、ブラウワーの写像度に一致する。また、$T = 0$ なら $K = \{0\}$、$X_\varepsilon = \{0\}$ で、$0 \in \Omega$ のとき $\deg_{LS}(I, \Omega, 0) = 1$ である)
  - Theorem 2.4-1 (ルレ＝シャウダー写像度の性質：Definition 2.4-1 の仮定のもとで、$\deg_{LS}(I - T, \Omega, 0)$ は、$\varepsilon$ とシャウダー射影の選び方によらず定まり、次を満たす。 (1) 正規性：$0 \in \Omega$ ならば、$\deg_{LS}(I, \Omega, 0) = 1$ である。 (2) 解の存在：$\deg_{LS}(I - T, \Omega, 0) \ne 0$ ならば、$x = T(x)$ となる $x \in \Omega$ が存在する。 (3) 加法性：$\Omega_1$、$\Omega_2$ が $\Omega$ の互いに交わらない開部分集合で、$\overline{\Omega} \setminus (\Omega_1 \cup \Omega_2)$ に $x - T(x) = 0$ の解がなければ、写像度は $\Omega_1$、$\Omega_2$ での値の和である。 (4) ホモトピー不変性：$T: [0, 1] \times \overline{\Omega} \to X$ が連続で、像が相対コンパクトで、すべての $t$ で、$\partial\Omega$ 上に $x = T(t, x)$ の解がなければ、$\deg_{LS}(I - T(t, \cdot), \Omega, 0)$ は $t$ によらない)
  - Proof (well-defined 性。$(\varepsilon_1, P_1, X_1)$ と $(\varepsilon_2, P_2, X_2)$ を、2 通りの選択とし、$X_3 = X_1 + X_2$（有限次元）とおく。$T_i = P_i \circ T$ の値は $X_3$ に属する)

- **2. 不動点定理と事前評価**
  - Theorem 2.4-2 (ルレ＝シャウダーの連続法：$X$ をバナッハ空間、$T: [0, 1] \times X \to X$ を連続で、有界集合の像が相対コンパクトな写像とし、$T(0, x) = 0$ とする。集合 $\{x \in X : x = T(t, x)\ \text{となる}\ t \in [0, 1]\ \text{が存在する}\}$ が有界ならば、$x = T(1, x)$ は解をもつ)
  - Proof (集合の上界より大きい $R$ を取ると、閉球 $\overline{B}_R$ の境界 $\partial B_R$ 上に、どの $t$ でも $x = T(t, x)$ の解がない)
  - Example 2.4-2 (有限次元でない場合のシャウダーの定理：$T: \overline{B}_R \to \overline{B}_R$ をコンパクト写像とし、$\partial B_R$ 上に不動点がないとする。$H(t, x) = x - tT(x)$ は、Theorem 1.2-1 の証明と同様に、$\partial B_R$ 上で $0$ にならない（$x = tT(x)$、$\|x\| = R$ なら、$R \le t\|T(x)\| \le tR$ から $t = 1$ で不動点）。Theorem 2.4-1 (4)、(1) により、$\deg_{LS}(I - T, B_R, 0) = 1$ で、不動点が存在する。これは、Theorem 1.2-1（シャウダーの不動点定理）を、写像度から再証明したものである)

- **3. 線形の場合の写像度の公式**
  - Lemma 2.4-2 (リースの分解：$X$ をバナッハ空間、$L: X \to X$ をコンパクトな線形作用素、$\lambda_0 \ne 0$ とする。このとき、ある $\nu \ge 1$ について、$S = \lambda_0I - L$ に対し、次が成り立つ。 $N = \ker S^\nu$ は有限次元で、$R = S^\nu(X)$ は閉部分空間で、$X = N \oplus R$（直和）で、$N$、$R$ はともに $L$ で不変で、$S|_R: R \to R$ は全単射である)
  - Proof (各 $k$ について、$S^k = \lambda_0^kI - (\text{コンパクト作用素})$ なので、4-1 関数解析の Theorem 9.5-1 により、$N_k = \ker S^k$ は有限次元で、$R_k = S^k(X)$ は閉部分空間である)
  - Theorem 2.4-3 (ルレ＝シャウダーの公式：$L: X \to X$ をコンパクトな線形作用素とし、$I - L$ が単射であるとする。$\Omega \subset X$ を、原点を含む有界な開集合とする。$L$ の $1$ より大きい実固有値 $\mu_1, \dots, \mu_r$ に対し、$m_i = \dim\ker(\mu_iI - L)^{\nu}$（一般固有空間の次元、$\nu$ は Lemma 2.4-2 のもの）として、$\displaystyle \beta = \sum_im_i$ とおく。このとき、次が成り立つ。 $\deg_{LS}(I - L, \Omega, 0) = (-1)^\beta$)
  - Proof ($1$ より大きい固有値は、$0$ にしか集積しないので、有限個である)
  - Example 2.4-3 (対角作用素の写像度：$X = \ell^2$、$L(x_1, x_2, x_3, \dots) = (2x_1,\ x_2/2,\ x_3/3,\ \dots)$ とする。$L$ は、対角成分が $0$ に収束するので、コンパクトである。$I - L$ の対角成分は $-1, 1/2, 2/3, \dots$ で、単射である。$1$ より大きい固有値は $2$ だけで、重複度は $1$ なので、$\beta = 1$ で、Theorem 2.4-3 により、$\deg_{LS}(I - L, \Omega, 0) = -1$ である)
  - Remark (写像度と分岐：定理の仮定は、$1$ が $L$ の固有値でないことです。$1$ が固有値のとき、$I - L$ は零点を含む部分空間をもつので、写像度は定まりません)

---

## Chapter 3: 臨界点理論
**テーマ:** 汎関数の臨界点の存在を示す変分的方法

### §3.1 汎関数の微分可能性と擬勾配ベクトル場
**内容:** ガトー微分・フレシェ微分、$C^1$ 級の汎関数、擬勾配ベクトル場の構成（パレ＝スメール条件は偏微分方程式の定義を用いる）

- **1. ガトー微分と $C^1$ 級の汎関数**
  - Definition 3.1-1 (ガトー微分：$X$ をバナッハ空間、$U \subset X$ を開集合、$I: U \to \mathbb{R}$ とする。$u \in U$ と $v \in X$ に対し、次の極限が存在し、$v$ について有界な線形汎関数 $I'(u) \in X^*$ を与えるとき、$I$ は $u$ でガトー微分可能であるといい、$I'(u)$ をガトー微分という。 $I'(u)v = \lim_{t \to 0}\frac{I(u + tv) - I(u)}{t}$)
  - Example 3.1-1 (四次の非線形項をもつ汎関数：$X = H_0^1(0, 1)$ とし、次の汎関数を考える。 $I[u] = \int_0^1\Bigl(\frac{1}{2}u'^2 - \frac{1}{4}u^4\Bigr)dx$ $u \in H_0^1(0, 1)$ は連続で、$\|u\|_\infty \le \|u'\|_{L^2}$ なので、$I$ は定義できる。$\frac{d}{dt}\bigl|_{t = 0}I[u + tv]$ を計算すると、ガトー微分は次のとおりである。 $I'(u)v = \int_0^1\bigl(u'v' - u^3v\bigr)dx$ これは $v$ について線形で、$|I'(u)v| \le \bigl(\|u'\|_{L^2} + \|u\|_\infty^3\bigr)\|v'\|_{L^2}$ なので有界である。$I'(u) = 0$ は、$-u'' = u^3$、$u(0) = u(1) = 0$ の弱解であることと同値である)
  - Proposition 3.1-1 (ガトー微分の連続性とフレシェ微分：$I: U \to \mathbb{R}$ が、$U$ のすべての点でガトー微分可能で、$u \mapsto I'(u)$ が $U$ から $X^*$ へ（ノルムについて）連続ならば、$I$ は、Definition 1.3-1 の意味で $C^1$ 級で、フレシェ微分は $I'(u)$ に等しい)
  - Proof ($u \in U$ とし、$h$ を、線分 $\{u + th\}$ が $U$ に含まれるほど小さく取る。$\varphi(t) = I(u + th)$ は、$\varphi'(t) = I'(u + th)h$ をもち、連続である)
  - Example 3.1-2 (Example 3.1-1 の汎関数は $C^1$ 級：$u, w \in H_0^1(0, 1)$ に対し、$v \in H_0^1$ について、$|(I'(u) - I'(w))v| \le \bigl(\|u' - w'\|_{L^2} + \|u^3 - w^3\|_{L^2}\bigr)\|v'\|_{L^2}$ である。$|u^3 - w^3| \le 3\max\{\|u\|_\infty, \|w\|_\infty\}^2|u - w|$ と $\|u - w\|_{L^2} \le \|u' - w'\|_{L^2}$ から、$\|I'(u) - I'(w)\|_{X^*} \le \bigl(1 + 3M^2\bigr)\|u - w\|_{H_0^1}$（$M = \max\{\|u'\|_{L^2}, \|w'\|_{L^2}\}$）を得る。$I'$ は連続なので、Proposition 3.1-1 により $I \in C^1(H_0^1(0, 1), \mathbb{R})$ である)

- **2. 準位集合と臨界点集合**
  - Definition 3.1-2 (準位集合・臨界点集合：$I \in C^1(X, \mathbb{R})$ とする。$c \in \mathbb{R}$ に対し、準位集合（劣準位集合）を $I^c = \{u \in X : I(u) \le c\}$ とする。$I'(u) = 0$ となる点 $u$ を臨界点、$I(u)$ を臨界値といい、$K = \{u : I'(u) = 0\}$、$K_c = \{u \in K : I(u) = c\}$ とおく。$K_c = \emptyset$ のとき、$c$ を正則値という)
  - Example 3.1-3 (鞍点をもつ関数：$X = \mathbb{R}^2$、$I(x, y) = x^2 - y^2$ とする。$I' = (2x, -2y)$ で、臨界点は原点だけ、臨界値は $0$ だけである。したがって、$c \ne 0$ は正則値で、$K_0 = \{0\}$ である。準位集合のトポロジーは、$c = 0$ をはさんで変わる。$c < 0$ では、$I^c = \{x^2 \le y^2 + c\}$ は、上下 2 つの連結成分からなる。$c \ge 0$ では、これらが $c = 0$ の鞍点でつながり、$I^c$ は連結になる)

- **3. 擬勾配ベクトル場**
  - Definition 3.1-3 (擬勾配ベクトル場：$I \in C^1(X, \mathbb{R})$ とし、$\tilde{X} = \{u \in X : I'(u) \ne 0\}$ とおく。局所リプシッツ連続な写像 $V: \tilde{X} \to X$ が、すべての $u \in \tilde{X}$ で次の 2 つを満たすとき、$I$ の擬勾配ベクトル場という。 $\|V(u)\| \le 2\|I'(u)\|, \qquad \langle I'(u), V(u)\rangle \ge \|I'(u)\|^2$)
  - Example 3.1-4 (ヒルベルト空間の勾配：$X$ がヒルベルト空間で、$\nabla I$ が局所リプシッツ連続なら、$V = \nabla I$ が擬勾配ベクトル場である。実際、$\|\nabla I(u)\| = \|I'(u)\|$、$\langle I'(u), \nabla I(u)\rangle = \|I'(u)\|^2$ である。Example 3.1-3 では、$V(x, y) = (2x, -2y)$ で、$\langle I', V\rangle = 4x^2 + 4y^2 = \|I'\|^2$ である)
  - Lemma 3.1-1 (擬勾配ベクトル場の存在：$X$ を可分なバナッハ空間、$I \in C^1(X, \mathbb{R})$ とする。このとき、$I$ の擬勾配ベクトル場が存在する)
  - Proof ($u_0 \in \tilde{X}$ とする。$\|w\| = 1$ かつ $\langle I'(u_0), w\rangle > \tfrac{2}{3}\|I'(u_0)\|$ となる $w$ が存在する（$\|I'(u_0)\|$ の定義）)
  - Remark (擬勾配と最急降下法：擬勾配ベクトル場を、$\|V(u)\| \le 2\|I'(u)\|$ と、$\langle I'(u), V(u)\rangle \ge \|I'(u)\|^2$ の 2 つで定めるのは、$V$ に沿って動くとき、$I$ が $\|I'\|^2$ 以上の速さで減ることと、動く速さが $\|I'\|$ の定数倍に抑えられることを、同時に保証するためです)

### §3.2 変形補題
**内容:** 擬勾配流による準位集合の変形（偏微分方程式では概略にとどめた証明を完全に与える）

- **1. (PS)$_c$ 条件**
  - Definition 3.2-1 ((PS)$_c$ 条件：$X$ をバナッハ空間、$I \in C^1(X, \mathbb{R})$、$c \in \mathbb{R}$ とする。点列 $\{u_n\} \subset X$ が $I(u_n) \to c, \qquad I'(u_n) \to 0 \quad (X^*\text{ のノルムで})$ を満たすならば、$\{u_n\}$ が収束する部分列をもつとき、$I$ は (PS)$_c$ 条件を満たすという。すべての $c \in \mathbb{R}$ について (PS)$_c$ 条件が成り立つとき、$I$ は (PS) 条件を満たす)
  - Example 3.2-1 ($I(u) = e^u$ は $c = 0$ で (PS)$_c$ を満たさない：$X = \mathbb{R}$、$I(u) = e^u$ とする。$I'(u) = e^u$ である。$u_n = -n$ とおくと、$I(u_n) = e^{-n} \to 0$、$I'(u_n) = e^{-n} \to 0$ だが、$\{u_n\}$ は収束する部分列をもたない。よって (PS)$_0$ は成り立たない。一方、$c \neq 0$ なら、$I(u_n) \to c$ かつ $I'(u_n) = I(u_n) \to 0$ より $c = 0$ となるので、そのような点列自体が存在せず、(PS)$_c$ は（空虚に）成り立つ。$I$ は臨界点を 1 つももたない)
  - Lemma 3.2-1 ((PS)$_c$ のもとでの勾配の評価：$I \in C^1(X, \mathbb{R})$ が (PS)$_c$ 条件を満たすとする。 $K_c$ はコンパクトである（空でもよい）。；$\rho > 0$ とする。$K_c = \emptyset$ のときは $\rho$ を気にしなくてよい。ある $\varepsilon_0 > 0$ と $b > 0$ が存在して、$|I(u) - c| \le \varepsilon_0$ かつ $\operatorname{dist}(u, K_c) \ge \rho$ を満たすすべての $u$ について、次が成り立つ。； $\|I'(u)\| \ge b$)
  - Proof ($K_c$ の点列 $\{u_n\}$ は、$I(u_n) = c$、$I'(u_n) = 0$ を満たすので、(PS)$_c$ から収束する部分列をもつ。よって $K_c$ は点列コンパクトで、距離空間としてコンパクトである。 2 つ目は背理法で示す)

- **2. 変形補題**
  - Theorem 3.2-1 (変形補題：$X$ を可分なバナッハ空間、$I \in C^1(X, \mathbb{R})$ とし、$c \in \mathbb{R}$ について $I$ が (PS)$_c$ 条件を満たすとする。$\bar{\varepsilon} > 0$ と、$K_c$ の任意の開近傍 $N$ が与えられたとき、ある $\varepsilon \in (0, \bar{\varepsilon})$ と連続写像 $\eta: [0, 1] \times X \to X$ が存在して、次が成り立つ。すべての $u \in X$ について、$\eta(0, u) = u$ である。；$I(u) \notin [c - \bar{\varepsilon}, c + \bar{\varepsilon}]$ ならば、すべての $t$ について $\eta(t, u) = u$ である。；各 $t$ について $\eta(t, \cdot)$ は $X$ の同相写像で、$t \mapsto I(\eta(t, u))$ は非増加である。；$\eta(1, I^{c+\varepsilon} \setminus N) \subset I^{c-\varepsilon}$ である。；$K_c = \emptyset$ ならば、$N = \emptyset$ としてよく、$\eta(1, I^{c+\varepsilon}) \subset I^{c-\varepsilon}$ である)
  - Proof ((1) 定数の選び方。$K_c \neq \emptyset$ とする。$K_c$ はコンパクトで $N$ は開集合なので、$X \setminus N \neq \emptyset$ なら $\operatorname{dist}(K_c, X \setminus N) > 0$ である)
  - Example 3.2-2 ($I(u) = e^u$ で変形補題が成り立たない：$I(u) = e^u$、$c = 0$ とする。$K_0 = \emptyset$ だが、(PS)$_0$ は成り立たない（Example 3.2-1）。任意の $\varepsilon > 0$ について、$I^{c+\varepsilon} = (-\infty, \ln\varepsilon]$ は空でなく、$I^{c-\varepsilon} = \{u : e^u \le -\varepsilon\} = \emptyset$ である。したがって、$\eta(1, I^{c+\varepsilon}) \subset I^{c-\varepsilon}$ を満たす写像は存在しない)
  - Theorem 3.2-2 (変形補題の奇写像版：Theorem 3.2-1 の仮定に加えて、$I$ が偶関数（$I(-u) = I(u)$）で、$N$ が対称（$-N = N$）であるとする。このとき、Theorem 3.2-1 の $\eta$ を、すべての $t$ について奇写像（$\eta(t, -u) = -\eta(t, u)$）となるように取れる)
  - Proof ($I$ が偶関数なので、$I'(-u) = -I'(u)$ が成り立ち、$\|I'(-u)\| = \|I'(u)\|$ である。$\tilde{X}$ は対称な集合である)

- **3. 準位集合の位相の不変性**
  - Corollary 3.2-1 (臨界値のない区間：$I \in C^1(X, \mathbb{R})$ が (PS) 条件を満たし、$a < b$ で、閉区間 $[a, b]$ に $I$ の臨界値が含まれないとする。このとき、連続写像 $\varphi: I^b \to I^a$ で、$\varphi(I^a) \subset I^a$ を満たすものが存在する)
  - Proof (各 $c \in [a, b]$ は臨界値でないので $K_c = \emptyset$ である。Theorem 3.2-1 を $N = \emptyset$、$\bar{\varepsilon} = 1$ で適用して、$\varepsilon_c > 0$ と $\eta_c$ を得る)
  - Example 3.2-3 ($I(u) = |u|^2$ の準位集合：$X = \mathbb{R}^n$、$I(u) = |u|^2$ とする。$I'(u) = 2u$ で、臨界点は $u = 0$、臨界値は 0 だけである。$I$ は (PS) 条件を満たす（$I'(u_n) \to 0$ なら $u_n \to 0$）。$[a, b] = [1, 4]$ には臨界値が含まれない。$I^4 = \{|u| \le 2\}$、$I^1 = \{|u| \le 1\}$ で、$\varphi(u) = u/2$ とおくと、$\varphi$ は連続で、$\varphi(I^4) = I^1$ である。$\varphi(I^1) \subset I^1$ も成り立つ。一方、臨界値 0 を含む区間 $[-1, 4]$ では、$I^{-1} = \emptyset$ なので、$I^4 \to I^{-1}$ となる写像は存在しない。臨界値をまたぐ所で、準位集合の位相が変わる（ここでは 1 点から空集合になる）)
  - Remark (臨界値をまたぐと何が起こるか：変形補題は、「臨界値のない区間では準位集合の形が変わらない」ことを意味します。逆に言えば、準位集合の形が変わる所には、必ず臨界値があります。これが、ミニマックス値が臨界値になるという議論（Theorem 3.3-1）の核心です)

### §3.3 ミニマックス原理と峠の補題
**内容:** 一般のミニマックス原理、峠の補題の完全な証明、アンブロセッティ＝ラビノヴィッツ条件と一般の超線形問題への応用

- **1. ミニマックス原理**
  - Definition 3.3-1 (変形で安定な族：$X$ をバナッハ空間、$B \subset X$ を閉集合とする。$X$ の空でない部分集合の族 $\Gamma$ が $B$ に関して変形で安定であるとは、次が成り立つことをいう。$A \in \Gamma$ と、$\eta(0, \cdot) = \mathrm{id}$ かつすべての $t \in [0, 1]$、$u \in B$ について $\eta(t, u) = u$ を満たす連続写像 $\eta: [0, 1] \times X \to X$ について、次が成り立つ。 $\eta(1, A) \in \Gamma$ このとき、$I \in C^1(X, \mathbb{R})$ に対して、 $c = \inf_{A \in \Gamma}\ \sup_{u \in A} I(u)$ を、$\Gamma$ に関するミニマックス値という)
  - Example 3.3-1 (二重井戸の峠：$X = \mathbb{R}^2$、$I(x, y) = (x^2 - 1)^2 + y^2$ とし、$e_1 = (-1, 0)$、$e_2 = (1, 0)$、$B = \{e_1, e_2\}$ とおく。$e_1$ と $e_2$ を結ぶ連続な道 $\gamma: [0, 1] \to \mathbb{R}^2$（$\gamma(0) = e_1$、$\gamma(1) = e_2$）の像全体を $\Gamma$ とする。$A = \gamma([0, 1]) \in \Gamma$ と、$B$ を固定する $\eta$ について、$\eta(1, \gamma(\cdot))$ は $\eta(1, e_1) = e_1$ から $\eta(1, e_2) = e_2$ への連続な道なので、$\eta(1, A) \in \Gamma$ である。よって $\Gamma$ は $B$ に関して変形で安定である。ミニマックス値は $c = 1$ である。実際、$e_1$ から $e_2$ への連続な道は、中間値の定理により、$x = 0$ の直線と交わる。その点では $I(0, y) = 1 + y^2 \ge 1$ なので、$c \ge 1$ である。一方、直線の道 $\gamma(t) = (2t - 1, 0)$ では、$I(2t - 1, 0) = ((2t-1)^2 - 1)^2 \le 1$ で、最大値は $t = 1/2$ のときの $1$ なので、$c \le 1$ である。臨界点は、$\nabla I = (4x(x^2 - 1),\ 2y) = 0$ より $(0, 0)$ と $(\pm 1, 0)$ で、値はそれぞれ $1$ と $0$ である。$c = 1$ は臨界値で、$(0, 0)$ が峠の点である。$I$ は $|(x, y)| \to \infty$ で $+\infty$ に発散するので、(PS) 条件が成り立つ)
  - Theorem 3.3-1 (ミニマックス原理：$X$ を可分なバナッハ空間、$I \in C^1(X, \mathbb{R})$、$B \subset X$ を閉集合とし、$\Gamma$ を $B$ に関して変形で安定な族とする。ミニマックス値 $c$ が有限で、 $\sup_{u \in B} I(u) < c$ であり、$I$ が (PS)$_c$ 条件を満たすとする。このとき、$c$ は $I$ の臨界値である。すなわち、$K_c \neq \emptyset$ である)
  - Proof ($K_c = \emptyset$ と仮定して矛盾を導く。$\displaystyle \bar{\varepsilon} = \tfrac12\bigl(c - \sup_B I\bigr) > 0$ とおく)

- **2. 峠の補題**
  - Theorem 3.3-2 (峠の補題：$X$ を可分なバナッハ空間、$I \in C^1(X, \mathbb{R})$ とし、$I$ が (PS) 条件を満たすとする。次の 2 つの条件を仮定する。 $I(0) = 0$ で、ある $\rho > 0$ と $\alpha > 0$ について、$\|u\| = \rho$ ならば $I(u) \ge \alpha$ である。；$\|e\| > \rho$ で $I(e) \le 0$ を満たす $e \in X$ がある。；このとき、$\Gamma = \{\gamma \in C([0, 1], X) : \gamma(0) = 0,\ \gamma(1) = e\}$ とおくと、次で定まる $c$ は $I$ の臨界値で、$c \ge \alpha$ である。 $c = \inf_{\gamma \in \Gamma}\ \max_{t \in [0, 1]} I(\gamma(t))$)
  - Proof (任意の $\gamma \in \Gamma$ について、$t \mapsto \|\gamma(t)\|$ は連続で、$0$ から $\|e\| > \rho$ まで動くので、中間値の定理により、$\|\gamma(t_0)\| = \rho$ となる $t_0$ がある)
  - Example 3.3-2 ((PS) 条件が成り立たない例：$X = \mathbb{R}^2$、$I(x, y) = x^2 + (1 - x)^3 y^2$ とする。$I(0, 0) = 0$ である。$\rho = 1/2$ とすると、$|(x, y)| = 1/2$ のとき $|x| \le 1/2$ なので $(1 - x)^3 \ge 1/8$ で、$I(x, y) \ge x^2 + y^2/8 \ge 1/32$ である。また、$e = (2, 3)$ では、$I(e) = 4 + (-1)^3 \cdot 9 = -5 < 0$ で、$|e| > \rho$ である。したがって、峠の補題の幾何的な仮定が成り立つ。一方、臨界点を求める。$\partial_y I = 2(1 - x)^3 y = 0$ から $x = 1$ か $y = 0$ である。$x = 1$ なら $\partial_x I = 2 \neq 0$。$y = 0$ なら $\partial_x I = 2x = 0$ から $x = 0$。よって臨界点は原点だけで、臨界値は 0 のみである。ところが、峠のミニマックス値は $c \ge 1/32 > 0$ である。(PS)$_c$ 条件が成り立てば、Theorem 3.3-2 により $c$ が臨界値になるはずなので、この $I$ は (PS)$_c$ 条件を満たさない。実際に、条件を破る点列も具体的に書ける。$x_n = 1 - 1/n$、$y_n = \sqrt{2x_n/3}\,/\,(1/n)$ とおくと、$\partial_x I(x_n, y_n) = 0$、$\partial_y I(x_n, y_n) = 2 n^{-3} y_n \to 0$、$I(x_n, y_n) \to 1$ で、$y_n \to \infty$ である。たとえば $n = 100$ では $I = 0.9867$、$|\partial_y I| = 1.6 \times 10^{-4}$、$y_n = 81.2$ である。この点列は収束する部分列をもたないので、(PS)$_1$ は成り立たない)

- **3. アンブロセッティ＝ラビノヴィッツの条件と応用**
  - Definition 3.3-2 (アンブロセッティ＝ラビノヴィッツの条件：$f \in C(\mathbb{R})$、$\displaystyle F(s) = \int_0^s f(\tau)\,d\tau$ とする。ある $\theta > 2$ と $R > 0$ が存在して、$|s| \ge R$ のすべての $s$ について、次が成り立つとき、$f$ はアンブロセッティ＝ラビノヴィッツ（AR）の条件を満たすという。 $0 < \theta F(s) \le s f(s)$)
  - Example 3.3-3 (べき乗の非線形項：$p > 1$ とし、$f(s) = |s|^{p-1}s$ とする。$F(s) = |s|^{p+1}/(p+1)$ で、$s f(s) = |s|^{p+1} = (p+1)F(s)$ である。$\theta = p + 1 > 2$ とすると、すべての $s \neq 0$ で $0 < \theta F(s) = s f(s)$ なので、AR の条件が成り立つ（$R$ は任意）。たとえば $p = 3$、$f(s) = s^3$ では、$F(s) = s^4/4$、$\theta = 4$ である。一方、$f(s) = s$（線形）では、$F(s) = s^2/2$ で、$\theta F(s) = \theta s^2/2 \le s^2$ となるのは $\theta \le 2$ のときだけなので、$\theta > 2$ は取れない。AR の条件は、$f$ が 2 次より速く増える（超線形）ことを要求している)
  - Theorem 3.3-3 (超線形な 2 点境界値問題：$f \in C(\mathbb{R})$ が AR の条件を満たし、$s \to 0$ で $f(s) = o(s)$ であるとする。このとき、次の境界値問題は、$u \not\equiv 0$ となる $C^2$ 級の解をもつ。 $-u'' = f(u) \quad (0 < x < 1), \qquad u(0) = u(1) = 0$)
  - Proof ($H = H_0^1(0, 1)$ に、ノルム $\|u\| = \|u'\|_{L^2}$ を入れる（5-2 偏微分方程式の Theorem 1.7-1 により、$\|u\|_{L^2} \le C_P\|u\|$ を満たす定数 $C_P$ がある）)
  - Example 3.3-4 ($-u'' = u^3$ の正値解：$f(s) = s^3$ は、AR の条件と $f(s) = o(s)$ を満たす（Example 3.3-3）。Theorem 3.3-3 により、$-u'' = u^3$、$u(0) = u(1) = 0$ は、$u \not\equiv 0$ の解をもつ。$I$ は偶関数なので、$u$ が解なら $-u$ も解である。解を具体的に調べる。$u(0) = 0$、$u'(0) = a > 0$ から出発する解を考えると、エネルギー保存 $\tfrac12 u'^2 + \tfrac14 u^4 =$ 一定より、最大値 $M$ で $\tfrac12 u'^2 = \tfrac14(M^4 - u^4)$ が成り立つ。半周期の長さは、 $\int_0^M\frac{ds}{\sqrt{(M^4 - s^4)/2}} = \frac{\sqrt{2}}{M}\int_0^1\frac{dt}{\sqrt{1 - t^4}} = \frac{\sqrt{2}\,K}{M}$ である（$\displaystyle K = \int_0^1 (1 - t^4)^{-1/2}dt = 1.3110\ldots$）。$(0, 1)$ の全体が 1 つの山になる条件は、$2\sqrt{2}K/M = 1$ で、$M = 2\sqrt{2}\,K \approx 3.708$ である。このとき $u'(0) = M^2/\sqrt{2} \approx 9.723$ で、数値積分すると $u(1) \approx 5 \times 10^{-11}$（0 と見てよい）、$u(1/2) \approx 3.708$ となる)
  - Remark (峠の補題と 5-2 の存在定理：5-2 偏微分方程式の Theorem 5.5-2 は、領域 $\Omega \subset \mathbb{R}^n$ での方程式 $-\Delta u = |u|^{q-1}u$ に対して、峠の補題で解の存在を示しました。そこでは変形補題の証明が概略でした)

### §3.4 鞍点定理とリンキング定理
**内容:** ミニマックス値による臨界点の存在

- **1. リンクする集合**
  - Definition 3.4-1 (リンクする集合：$X$ をバナッハ空間、$M$ を $X$ のコンパクト部分集合、$M_0 \subset M$ を閉集合、$N \subset X$ を閉集合とする。次の 2 つが成り立つとき、$M_0$ と $N$ は、$M$ に関してリンクしているという。 $M_0 \cap N = \emptyset$ である。；$\gamma \in C(M, X)$ が $\gamma|_{M_0} = \mathrm{id}$ を満たすならば、$\gamma(M) \cap N \neq \emptyset$ である)
  - Example 3.4-1 (2 点と直線：$X = \mathbb{R}^2$、$M = [-1, 1] \times \{0\}$、$M_0 = \{(-1, 0), (1, 0)\}$、$N = \{0\} \times \mathbb{R}$（$y$ 軸）とする。$M_0 \cap N = \emptyset$ である。$\gamma: M \to \mathbb{R}^2$ が $M_0$ 上で恒等写像なら、$t \mapsto \gamma(t, 0)$ の第 1 成分は、$t = -1$ で $-1$、$t = 1$ で $1$ なので、中間値の定理により、第 1 成分が 0 となる $t$ がある。$\gamma(t, 0) \in N$ である。よって $M_0$ と $N$ は、$M$ に関してリンクしている。これが、峠の補題の幾何構造である（$N$ は、$0$ と $e$ を分ける球面に相当する）)
  - Lemma 3.4-1 (球と補空間：$X = Y \oplus Z$（位相的な直和）とし、$\dim Y = k < \infty$、$P: X \to Y$ を $Z$ に沿った射影、$R > 0$ とする。$M = \{y \in Y : \|y\| \le R\}$、$M_0 = \{y \in Y : \|y\| = R\}$ とおく。このとき、$M_0$ と $N = Z$ は、$M$ に関してリンクしている)
  - Proof ($M_0 \cap Z = \{0\} \cap M_0 = \emptyset$ である（$Y \cap Z = \{0\}$ で、$M_0$ の点は $\|y\| = R > 0$）。$\gamma \in C(M, X)$ を $M_0$ 上で恒等写像とする。$\Phi = P \circ \gamma: M \to Y$ とおく)
  - Lemma 3.4-2 (半球と球面：$X = Y \oplus Z$、$\dim Y < \infty$、$P$ は上と同じとし、$z \in Z$、$\|z\| = 1$、$0 < r < \rho$ とする。次のようにおく。 $M = \{y + sz : y \in Y,\ s \ge 0,\ \|y + sz\| \le \rho\}, M_0 = \{y + sz \in M : s = 0 \text{ または } \|y + sz\| = \rho\}, N = \{w \in Z : \|w\| = r\}$ このとき、$M_0$ と $N$ は、$M$ に関してリンクしている)
  - Proof ($M_0$ の点 $y + sz$ が $Z$ に入るのは $y = 0$ のときで、$s = 0$（ノルム 0）か $s = \rho$（ノルム $\rho$）なので、ノルム $r$ の点は $M_0$ にない。よって $M_0 \cap N = \emptyset$ である)

- **2. 一般のリンキング定理**
  - Theorem 3.4-1 (リンキング定理：$X$ を可分なバナッハ空間、$M \subset X$ をコンパクト、$M_0 \subset M$ と $N \subset X$ を閉集合で、$M$ に関してリンクしているとする。$I \in C^1(X, \mathbb{R})$ が (PS) 条件を満たし、 $a = \sup_{M_0} I\ <\ b = \inf_N I$ であるとする。このとき、$\Gamma = \{\gamma \in C(M, X) : \gamma|_{M_0} = \mathrm{id}\}$ について、 $c = \inf_{\gamma \in \Gamma}\ \max_{u \in M} I(\gamma(u))$ は $I$ の臨界値で、$b \le c < \infty$ である)
  - Proof ($\mathrm{id} \in \Gamma$ で $M$ はコンパクトなので、$\displaystyle c \le \max_M I < \infty$ である)
  - Corollary 3.4-1 (鞍点定理：$X = Y \oplus Z$ を可分なバナッハ空間の位相的な直和とし、$1 \le \dim Y < \infty$ とする。$I \in C^1(X, \mathbb{R})$ が (PS) 条件を満たし、ある $R > 0$ について、 $\sup_{\|y\| = R,\ y \in Y} I(y)\ <\ \inf_{z \in Z} I(z)$ であるとする。このとき、$D = \{y \in Y : \|y\| \le R\}$、$\Gamma = \{h \in C(D, X) : h|_{\partial D} = \mathrm{id}\}$ について、次の $c$ は $I$ の臨界値で、$\displaystyle c \ge \inf_Z I$ である。 $c = \inf_{h \in \Gamma}\ \max_{u \in D} I(h(u))$)
  - Proof (Lemma 3.4-1 により、$M_0 = \partial D$ と $N = Z$ は、$M = D$ に関してリンクしている。$N = Z$ は閉集合で、$M$ はコンパクトである。$\displaystyle a = \sup_{M_0} I < b = \inf_Z I$ なので、Theorem 3.4-1 が適用できる)
  - Example 3.4-2 (2 次形式の鞍点：$X = \mathbb{R}^2$、$I(x, y) = y^2 - x^2$ とし、$Y = \mathbb{R} \times \{0\}$、$Z = \{0\} \times \mathbb{R}$、$R = 1$ とする。$I'(x, y) = (-2x, 2y)$ で、$I'(u_n) \to 0$ なら $u_n \to 0$ なので、(PS) 条件が成り立つ。$\displaystyle \sup_{\partial D} I = I(\pm 1, 0) = -1$ で、$\displaystyle \inf_Z I = \inf y^2 = 0$ なので、$-1 < 0$ が成り立つ。 $c \ge 0$ である。一方、$h = \mathrm{id}$ では $\displaystyle \max_D I(h) = \max_{|x| \le 1}(-x^2) = 0$ なので、$c \le 0$ である。よって $c = 0$ で、臨界点は原点（臨界値 0）である)
  - Corollary 3.4-2 (リンキング定理：$X = Y \oplus Z$ を可分なバナッハ空間の位相的な直和とし、$\dim Y < \infty$ とする。$z \in Z$、$\|z\| = 1$、$0 < r < \rho$ とし、$M$、$M_0$、$N$ を Lemma 3.4-2 のものとする。$I \in C^1(X, \mathbb{R})$ が (PS) 条件を満たし、$\displaystyle \sup_{M_0} I < \inf_N I$ であるとする。このとき、次で定まる $c$ は $I$ の臨界値で、$\displaystyle c \ge \inf_N I$ である。 $c = \inf_{\gamma \in \Gamma}\ \max_{u \in M} I(\gamma(u)), \qquad \Gamma = \{\gamma \in C(M, X) : \gamma|_{M_0} = \mathrm{id}\}$)
  - Proof ($M$ は有限次元部分空間 $Y \oplus \mathbb{R}z$ の閉有界集合なので、コンパクトである。$N$ は閉集合である。Lemma 3.4-2 により、$M_0$ と $N$ は $M$ に関してリンクしている。Theorem 3.4-1 を適用する)
  - Example 3.4-3 (リンキングの数値例：$X = \mathbb{R}^2$、$I(x, y) = y^2 - x^2 - (x^2 + y^2)^2$ とする。$Y = \mathbb{R} \times \{0\}$、$Z = \{0\} \times \mathbb{R}$、$z = (0, 1)$、$r = 1/2$、$\rho = 2$ とする。$I(u) \to -\infty$（$|u| \to \infty$）なので、$I$ の有界な点列は有界で、(PS) 条件が成り立つ。 $M_0$ のうち、$s = 0$ の線分では $I(x, 0) = -x^2 - x^4 \le 0$（原点で $0$）で、$\|u\| = 2$ の円弧では $I = s^2 - x^2 - 16 \le 4 - 16 = -12$ なので、$\displaystyle \sup_{M_0} I = 0$ である。$N = \{(0, \pm\tfrac12)\}$ では $I = \tfrac14 - \tfrac1{16} = \tfrac3{16}$ なので、$\displaystyle \inf_N I = 3/16 > 0$ が成り立つ。よって $c \ge 3/16$ で、$c$ は臨界値である。実際に臨界点を求めると、$\nabla I = (-2x(1 + 2(x^2 + y^2)),\ 2y(1 - 2(x^2 + y^2))) = 0$ から、$x = 0$ で、$y = 0$ または $y^2 = 1/2$ なので、臨界点は $(0, 0)$（値 0）と $(0, \pm 1/\sqrt{2})$（値 $\tfrac12 - \tfrac14 = \tfrac14$）である。$c \ge 3/16 > 0$ なので $c = 1/4$ で、リンキング定理が与える臨界点は $(0, \pm 1/\sqrt{2})$ である（$M$ 上の $I$ の最大値も $1/4$ である）)

- **3. 有界な非線形項をもつ境界値問題**
  - Theorem 3.4-2 (有界な非線形項の存在定理：$\lambda > 0$ が、どの $\lambda_j = j^2\pi^2$ とも異なり、$g \in C(\mathbb{R})$ が有界であるとする。このとき、次の境界値問題は、$C^2$ 級の解をもつ。 $-u'' = \lambda u + g(u) \quad (0 < x < 1), \qquad u(0) = u(1) = 0$)
  - Proof ($H = H_0^1(0, 1)$、$\|u\| = \|u'\|_{L^2}$、$M_g = \sup|g|$、$\displaystyle G(s) = \int_0^s g$ とおく（$|G(s)| \le M_g|s|$）)
  - Example 3.4-4 ($\lambda = 15$、$g = \sin$：$\lambda = 15$、$g(s) = \sin s$ とする。$\lambda_1 = \pi^2 \approx 9.870$、$\lambda_2 = 4\pi^2 \approx 39.478$ で、$\lambda_1 < 15 < \lambda_2$ なので $k = 1$、$M_g = 1$ である。$g$ は有界で、Theorem 3.4-2 により、$-u'' = 15u + \sin u$、$u(0) = u(1) = 0$ は解をもつ。定数を具体的に求める。$\gamma = \tfrac12(1 - 15/39.478) \approx 0.3100$ で、$\beta_0 = 1/(4\gamma\lambda_2) \approx 0.0204$ なので、$\displaystyle \inf_Z I \ge -0.0204$ である。$\gamma' = \tfrac12(15/9.870 - 1) \approx 0.2599$ で、$\|y\| = R$ では $I(y) \le -0.2599R^2 + R/\pi$ である。$R = 1.3$ とすると、右辺は $-0.4393 + 0.4138 = -0.0254$ で、$-0.0254 < -0.0204$ となるので、鞍点定理の条件 $\displaystyle \sup_{\|y\| = R}I < \inf_Z I$ が成り立つ)
  - Remark (非共鳴条件と他の場合：$\lambda < \lambda_1$ の場合（$k = 0$）は、$I$ が下に有界で強制的になるので、鞍点定理は不要で、直接法（5-2 偏微分方程式の Theorem 5.3-1）で最小点が得られます)

### §3.5 リュステルニク＝シュニレルマン範疇
**内容:** 臨界点の個数の下界

- **1. 範疇**
  - Definition 3.5-1 (範疇：$X$ を位相空間、$A \subset X$ を閉集合とする。$A$ が $k$ 個の閉集合 $A_1, \ldots, A_k$ の和で、各 $A_i$ が $X$ の中で可縮であるとき、すなわち、包含写像 $A_i \hookrightarrow X$ が定値写像とホモトピックであるとき、そのような最小の $k$ を、$A$ の $X$ に関する範疇 $\operatorname{cat}_X(A)$ という。そのような $k$ がなければ $\operatorname{cat}_X(A) = \infty$ とし、$\operatorname{cat}_X(\emptyset) = 0$ とする)
  - Example 3.5-1 (円周の範疇：$X = S^1 = \{x \in \mathbb{R}^2 : |x| = 1\}$ とし、$A = S^1$ とする。上半円と下半円の 2 つの閉集合で $S^1$ は覆われ、各半円は $S^1$ の中で 1 点に縮められる（弧に沿って端点へ縮める）ので、$\operatorname{cat}_{S^1}(S^1) \le 2$ である。 $\operatorname{cat}_{S^1}(S^1) = 1$ とすると、$S^1$ 自身が $S^1$ の中で可縮、すなわち、$h \in C([0, 1] \times S^1, S^1)$、$h(0, x) = x$、$h(1, x) = p_0$（定数）となる $h$ がある。円板 $\overline{B} = \{|x| \le 1\}$ 上で $r(sx) = h(1 - s, x)$（$x \in S^1$、$0 \le s \le 1$）とおくと、$s = 0$ では $h(1, x) = p_0$ なので $r$ は原点で矛盾なく定まり、$r$ は連続で、$|x| = 1$ で $r(x) = h(0, x) = x$ である。これは、円板から $S^1$ の上への恒等写像を保つ連続写像（レトラクション）で、Corollary 1.1-1 に反する。よって $\operatorname{cat}_{S^1}(S^1) = 2$ である)
  - Lemma 3.5-1 (範疇の性質：$A, B \subset X$ を閉集合とする。 $A \subset B$ ならば、$\operatorname{cat}_X(A) \le \operatorname{cat}_X(B)$ である。；$\operatorname{cat}_X(A \cup B) \le \operatorname{cat}_X(A) + \operatorname{cat}_X(B)$ である。；$\eta \in C([0, 1] \times X, X)$ が $\eta(0, \cdot) = \mathrm{id}$ を満たし、$\eta(1, A) \subset B$ ならば、$\operatorname{cat}_X(A) \le \operatorname{cat}_X(B)$ である)
  - Proof (1 つ目: $B$ が $B_1, \ldots, B_k$（$X$ で可縮）で覆われるとき、$A \cap B_i$ は閉集合で、$X$ の中で可縮（ホモトピーを制限する）で、$A$ を覆う。2 つ目: $A$ と $B$ の被覆を合わせる)

- **2. 種数**
  - Definition 3.5-2 (種数：$X$ をバナッハ空間とし、$A \subset X \setminus \{0\}$ を閉集合で、$A = -A$（対称）とする。連続な奇写像 $\varphi: A \to \mathbb{R}^k \setminus \{0\}$ が存在するような最小の $k$ を、$A$ の種数 $\gamma(A)$ という。そのような $k$ がなければ $\gamma(A) = \infty$ とし、$\gamma(\emptyset) = 0$ とする)
  - Example 3.5-2 (球面と有限集合の種数：$S^{k-1} = \{x \in \mathbb{R}^k : |x| = 1\}$ とすると、$\gamma(S^{k-1}) = k$ である。実際、恒等写像 $S^{k-1} \to \mathbb{R}^k \setminus \{0\}$ は奇写像なので、$\gamma \le k$ である。$\gamma \le k - 1$ とすると、奇写像 $\varphi: S^{k-1} \to \mathbb{R}^{k-1} \setminus \{0\}$ がある。Theorem 2.3-2（ボルスク＝ウラム）により、$\varphi(x) = \varphi(-x)$ となる $x$ があるが、奇写像なので $\varphi(-x) = -\varphi(x)$ で、$\varphi(x) = 0$ となり矛盾する。有限集合 $\{\pm u_1, \ldots, \pm u_n\}$（$u_i \neq \pm u_j$、$u_i \neq 0$）では、$\varphi(u_i) = 1$、$\varphi(-u_i) = -1$ と定めれば、奇写像 $\varphi: A \to \mathbb{R} \setminus \{0\}$ が得られるので、$\gamma = 1$ である)
  - Lemma 3.5-2 (種数の性質：$A, B \subset X \setminus \{0\}$ を対称な閉集合とする。 $h: A \to B$ が連続な奇写像ならば、$\gamma(A) \le \gamma(B)$ である。特に、$A \subset B$ ならば $\gamma(A) \le \gamma(B)$ で、$h$ が奇写像の同相写像ならば $\gamma(A) = \gamma(B)$ である。；$\gamma(A \cup B) \le \gamma(A) + \gamma(B)$ である。；$A$ がコンパクトならば、$\gamma(A) < \infty$ で、ある $\delta > 0$ について、閉近傍 $N_\delta(A) = \{u : \operatorname{dist}(u, A) \le \delta\}$ は $X \setminus \{0\}$ に含まれる対称な閉集合で、$\gamma(N_\delta(A)) = \gamma(A)$ である)
  - Proof ((1) $\varphi: B \to \mathbb{R}^k \setminus \{0\}$ を奇写像とすると、$\varphi \circ h$ は $A$ から $\mathbb{R}^k \setminus \{0\}$ への奇写像なので、$\gamma(A) \le k$ である。同相写像の場合は、逆写像にも適用する)

- **3. 偶汎関数の臨界点の個数**
  - Definition 3.5-3 (種数によるミニマックス値：$X$ をバナッハ空間、$I \in C^1(X, \mathbb{R})$ を偶関数（$I(-u) = I(u)$）とする。$j \ge 1$ について、 $\Gamma_j = \bigl\{A \subset X \setminus \{0\} : A \text{ はコンパクトで対称、}\ \gamma(A) \ge j\bigr\}$ とおき、$\Gamma_j$ が空でないとき $\displaystyle c_j = \inf_{A \in \Gamma_j}\max_{u \in A} I(u)$ とする（$\Gamma_j = \emptyset$ のとき $c_j = +\infty$）。$\Gamma_1 \supset \Gamma_2 \supset \cdots$ なので、$c_1 \le c_2 \le \cdots$ である)
  - Example 3.5-3 (回転対称な二重井戸：$X = \mathbb{R}^2$、$I(u) = |u|^4 - |u|^2$ とする。$I$ は偶関数で、$I(0) = 0$、$I(u) \ge -\tfrac14$（$|u|^2 = \tfrac12$ で等号）である。$\nabla I(u) = (4|u|^2 - 2)u$ なので、臨界点は $u = 0$ と、円周 $|u| = 1/\sqrt{2}$ 上の点全体で、臨界値は $0$ と $-\tfrac14$ である。 $\mathbb{R}^2 \setminus \{0\}$ の部分集合 $A$ について、恒等写像が奇写像なので $\gamma(A) \le 2$ で、$\Gamma_3 = \emptyset$、$c_3 = +\infty$ である。一方、円周 $A_0 = \{|u| = 1/\sqrt{2}\}$ は、$\gamma(A_0) = 2$ で、$\displaystyle \max_{A_0} I = -\tfrac14$ である。$c_j \ge \inf I = -\tfrac14$ なので、$c_1 = c_2 = -\tfrac14$ である。値が 2 回重なるので、次の定理のとおり、臨界点集合 $K_{-1/4}$ の種数は $2$ 以上で、実際、円周全体（無限個）である)
  - Theorem 3.5-1 (偶汎関数の複数の臨界点：$X$ を可分なバナッハ空間、$I \in C^1(X, \mathbb{R})$ が偶関数で、下に有界で、(PS) 条件を満たし、$I(0) = 0$ であるとする。ある $m \ge 1$ について、コンパクトで対称な $A \subset X \setminus \{0\}$ が、次を満たすとする。 $\gamma(A) \ge m, \qquad \max_{u \in A} I(u) < 0$ このとき、$I(u) < 0$ を満たす臨界点 $u$ の対 $\{u, -u\}$ が、少なくとも $m$ 組存在する)
  - Proof ($A \in \Gamma_m \subset \Gamma_j$（$j \le m$）より、$\displaystyle c_j \le \max_A I < 0$ で、$I$ が下に有界なので $c_j \ge \inf I > -\infty$ である)
  - Theorem 3.5-2 (劣線形な問題の無限個の解：$0 < p < 1$ とする。境界値問題 $-u'' = |u|^{p-1}u \quad (0 < x < 1), \qquad u(0) = u(1) = 0$ は、$\{u, -u\}$ の対として、無限個の相異なる $C^2$ 級の解をもつ)
  - Proof ($H = H_0^1(0, 1)$、$\|u\| = \|u'\|_{L^2}$、$\displaystyle I(u) = \tfrac12\|u\|^2 - \tfrac1{p+1}\int_0^1|u|^{p+1}$ とおく)
  - Example 3.5-4 ($p = 1/3$ の解の列：$p = 1/3$ とする。$u_1$ を、$(0, 1)$ で正の解（山が 1 つ）とする。$\ell \ge 1$ を整数とし、$v(x) = \ell^{-3}u_1(\ell x)$（$u_1$ を $\ell$ 回、奇拡張して繰り返す）とおくと、$v'' = -\ell^{-3+2}\,u_1(\ell x)^{1/3} = -v^{1/3}$ で、$v(0) = v(1) = 0$ なので、山が $\ell$ 個の解である。$u_\ell = v$ とする。 $u_1$ を数値で求める。エネルギー保存 $\tfrac12u'^2 + \tfrac34u^{4/3} = \tfrac34M^{4/3}$（$M$ は最大値）から、$(0, \tfrac12)$ での長さは $M^{1/3}\sqrt{2/3}\,J$（$\displaystyle J = \int_0^1(1 - t^{4/3})^{-1/2}dt = 1.7972$）で、これが $1/2$ になる条件から、$M \approx 0.03956$、$u_1'(0) \approx 0.1421$ である。方程式に $u$ をかけて積分すると $\int u'^2 = \int u^{4/3}$ なので、$I(u_1) = (\tfrac12 - \tfrac34)\int u_1^{4/3} = -\tfrac14\int u_1^{4/3}$ で、数値積分で $I(u_1) \approx -0.002022$ である。スケーリングにより、$I(u_\ell) = \ell^{-4}I(u_1)$ である。たとえば $I(u_2) = -0.002022/16 \approx -0.0001264$ で、直接の数値積分とも一致する。値 $c_\ell = \ell^{-4}I(u_1)$ は、負で、$\ell$ とともに増えて 0 に近づく。これらは相異なる臨界値で、Theorem 3.5-1 の「値が重ならない場合」にあたる)
  - Remark (範疇と種数の関係：範疇は、コンパクトな多様体 $M$ 上の $C^1$ 級関数の臨界点の個数を、$\operatorname{cat}(M)$ 以上と評価します)

---

## Chapter 4: 分岐理論
**テーマ:** 非線形問題の解の枝の分岐と、大域的な構造

### §4.1 クランドール＝ラビノヴィッツの分岐定理
**内容:** 固有値からの局所分岐の存在

- **1. 分岐点**
  - Definition 4.1-1 (分岐点：$(\lambda_0, 0) \in \mathbb{R} \times X$ が $F$ の分岐点であるとは、$(\lambda_0, 0)$ のどんな近傍にも、$F(\lambda, x) = 0$ かつ $x \neq 0$ を満たす $(\lambda, x)$ があることをいう)
  - Example 4.1-1 (熊手型分岐：$X = Y = \mathbb{R}$、$F(\lambda, x) = x(\lambda - x^2)$ とする。$F(\lambda, 0) = 0$ である。$\lambda \le 0$ では、$F(\lambda, x) = 0$ の解は $x = 0$ だけである。$\lambda > 0$ では、$x = 0$ のほかに $x = \pm\sqrt{\lambda}$ がある。$\lambda \to 0^+$ のとき $(\lambda, \pm\sqrt{\lambda}) \to (0, 0)$ なので、$(0, 0)$ は分岐点である。解の集合は、横向きの放物線 $\lambda = x^2$ と直線 $x = 0$ で、熊手の形をしている。一方、$F(\lambda, x) = x(1 + \lambda - x^2)$ なら、$(0, 0)$ の近くでは $1 + \lambda - x^2 > 0$ なので、解は $x = 0$ だけで、$(0, 0)$ は分岐点でない)
  - Proposition 4.1-1 (分岐の必要条件：$F \in C^1(\mathbb{R} \times X, Y)$ で、$F(\lambda, 0) = 0$ とする。$(\lambda_0, 0)$ が分岐点ならば、$F_x(\lambda_0, 0) \in B(X, Y)$ は全単射でない)
  - Proof ($F_x(\lambda_0, 0)$ が全単射だとする。陰関数定理（Theorem 1.3-3）を、パラメータ $\lambda$、未知数 $x$ として適用すると、$(\lambda_0, 0)$ の近傍で、$F(\lambda, x) = 0$ の解は、$C^1$ 級の関数 $x = \varphi(\lambda)$ に限られる)
  - Example 4.1-2 (固有値問題の分岐の候補：$X = \{u \in C^2[0, \pi] : u(0) = u(\pi) = 0\}$、$Y = C[0, \pi]$、$F(\lambda, u) = u'' + \lambda u$ とする。$F_u(\lambda, 0) = d^2/dx^2 + \lambda$ である。$\lambda \neq k^2$（$k = 1, 2, \ldots$）なら、$v'' + \lambda v = h$、$v(0) = v(\pi) = 0$ は、任意の $h \in Y$ に対して、定数変化法により一意の解 $v \in X$ をもつ。逆写像は有界（グリーン関数による）なので、$F_u(\lambda, 0)$ は全単射である。よって、分岐点は $(k^2, 0)$（$k = 1, 2, \ldots$）に限られる。 $\lambda = k^2$ では、$F_u(k^2, 0)$ の核は $\operatorname{span}\{\sin kx\}$ で、全単射でない。実際に分岐が起こるかどうかは、次の定理で決まる)

- **2. クランドール＝ラビノヴィッツの定理**
  - Theorem 4.1-1 (クランドール＝ラビノヴィッツの分岐定理：$X$、$Y$ をバナッハ空間とし、$F \in C^2(\mathbb{R} \times X, Y)$ が、すべての $\lambda$ について $F(\lambda, 0) = 0$ を満たすとする。$L = F_x(\lambda_0, 0)$ とおき、次の 3 つを仮定する。 $\dim N(L) = 1$ で、$N(L) = \operatorname{span}\{x_0\}$ である。；値域 $R(L)$ は閉部分空間で、$\operatorname{codim} R(L) = 1$ である。；$F_{\lambda x}(\lambda_0, 0)x_0 \notin R(L)$ である。；このとき、$X = \operatorname{span}\{x_0\} \oplus Z$ と分解すると、$\varepsilon > 0$ と、$C^1$ 級の写像 $\lambda: (-\varepsilon, \varepsilon) \to \mathbb{R}$、$r: (-\varepsilon, \varepsilon) \to Z$ が存在して、$\lambda(0) = \lambda_0$、$r(0) = 0$、$r'(0) = 0$ で、 $F\bigl(\lambda(s),\ sx_0 + r(s)\bigr) = 0$ が成り立つ。さらに、$(\lambda_0, 0)$ の近傍 $U$ があって、$U$ に含まれる $F$ の零点は、自明解 $\{(\lambda, 0)\}$ と、曲線 $\{(\lambda(s), sx_0 + r(s))\}$ のどちらかに属する。特に、$(\lambda_0, 0)$ は分岐点である)
  - Proof ($R(L)$ は閉で余次元 1 なので、$Y = R(L) \oplus \operatorname{span}\{y_1\}$ と書け、射影 $Q: Y \to R(L)$ と、$\ker\ell = R(L)$ となる連続な 1 次汎関数 $\ell: Y \to \mathbb{R}$ により、$y = Qy + \ell(y)y_1$ である)
  - Example 4.1-3 (振り子の方程式の分岐：$X$、$Y$ を Example 4.1-2 のものとし、$F(\lambda, u) = u'' + \lambda\sin u$ とする。$F$ は $C^\infty$ 級で、$F(\lambda, 0) = 0$ である。$F_u(\lambda, 0) = d^2/dx^2 + \lambda$ は Example 4.1-2 と同じなので、$\lambda_0 = k^2$ で、$N(L) = \operatorname{span}\{x_0\}$、$x_0 = \sin kx$ である。値域は、$h \in Y$ で $\displaystyle \int_0^\pi h(x)\sin kx\,dx = 0$ を満たすもの全体で、余次元 1 の閉部分空間である（定数変化法で $v(\pi) = 0$ の条件が、この直交条件と同値になる）。 $F_{\lambda u}(\lambda, 0)v = v$ なので、$F_{\lambda u}(k^2, 0)x_0 = \sin kx$ で、$\displaystyle \int_0^\pi\sin^2kx\,dx = \pi/2 \neq 0$ だから、$\sin kx \notin R(L)$ である。定理の 3 つの仮定が成り立ち、$(k^2, 0)$ から非自明解の枝が出る)
  - Remark (条件の役割と分岐の向き：3 つの仮定は、それぞれ必要です。$\dim N(L) \ge 2$ のとき（固有値が重複しているとき）は、分岐が起こるとは限りません)

### §4.2 ラビノヴィッツの大域的分岐定理
**内容:** 分岐する枝の連結成分の非有界性

- **1. 連結成分の位相的な補題**
  - Lemma 4.2-1 (成分と準成分：$K$ をコンパクトな距離空間、$C$ を $K$ の連結成分とする。このとき、$C$ を含む $K$ の開かつ閉な部分集合（clopen 集合）全体の共通部分は、$C$ に等しい)
  - Proof ($C$ を含む clopen 集合全体を $\{A_\alpha\}$、$Q = \bigcap A_\alpha$ とする。$C \subset Q$ で、$Q$ は閉集合である。$Q$ が連結であることを示す。$Q = A \cup B$（$A$、$B$ は互いに交わらない $Q$ の閉部分集合、したがって $K$ の閉集合）とする)
  - Lemma 4.2-2 (clopen 集合による分離：$K$ をコンパクトな距離空間、$C$ を $K$ の連結成分、$\mathcal{U}$ を $C$ を含む $K$ の開集合とする。このとき、$C \subset W \subset \mathcal{U}$ を満たす clopen 集合 $W \subset K$ が存在する)
  - Proof (Lemma 4.2-1 により、$C$ を含む clopen 集合 $A_\alpha$ について、$\bigcap A_\alpha = C \subset \mathcal{U}$ である)

- **2. 写像度の $\lambda$ に関する不変性**
  - Lemma 4.2-3 (領域が動く場合のホモトピー不変性：$X$ をバナッハ空間、$G: \mathbb{R} \times X \to X$ を連続で、有界集合の像が相対コンパクトな写像、$F = I - G$ とする。$\mathcal{O} \subset \mathbb{R} \times X$ を有界な開集合とし、区間 $[\lambda_1, \lambda_2]$ のすべての $\lambda$ について、$\partial\mathcal{O}$ の点 $(\lambda, u)$ で $F(\lambda, u) = 0$ となるものはないとする。このとき、$d(\lambda) = \deg_{LS}(F(\lambda, \cdot), \mathcal{O}_\lambda, 0)$ は、$[\lambda_1, \lambda_2]$ で一定である)
  - Proof ($\partial(\mathcal{O}_\lambda) \subset (\partial\mathcal{O})_\lambda$ なので、$d(\lambda)$ は定義される。$d$ が局所的に一定であることを示せば、区間の連結性から一定である)

- **3. 指数の跳び**
  - Definition 4.2-1 (特性値と代数的重複度：$X$ をバナッハ空間、$L: X \to X$ をコンパクトな線形作用素とする。$\mu \neq 0$ について、$I - \mu L$ が単射でないとき、$\mu$ を $L$ の特性値という（$1/\mu$ が $L$ の固有値であることと同値である）。その代数的重複度を、一般固有空間の次元 $m(\mu) = \dim\bigcup_{k \ge 1}\ker(I - \mu L)^k$ で定める（有限である）)
  - Example 4.2-1 (特性値の例：$X = \mathbb{R}^2$、$L = \begin{pmatrix}1 & 0\\0 & 1/2\end{pmatrix}$ とする。$I - \mu L$ が特異になるのは $\mu = 1$ と $\mu = 2$ で、どちらも代数的重複度は 1 である。一方、$L' = \begin{pmatrix}1 & 1\\0 & 1\end{pmatrix}$ では、$\mu = 1$ だけが特性値で、$I - L' = \begin{pmatrix}0 & -1\\0 & 0\end{pmatrix}$、$(I - L')^2 = 0$ なので、$\ker(I - L')$ は 1 次元、$\ker(I - L')^2 = \mathbb{R}^2$ は 2 次元で、$m(1) = 2$ である。幾何的な重複度（固有空間の次元）は 1 でも、代数的重複度は 2 になる)
  - Lemma 4.2-4 (指数の跳び：$\mu > 0$ を $L$ の特性値、$m = m(\mu)$ とする。$\delta > 0$ を十分小さく取れば、$[\mu - \delta, \mu + \delta]$ に、$\mu$ 以外の特性値はない。さらに、$\varepsilon > 0$ が十分小さければ、$\lambda = \mu \pm \delta$ で、$F(\lambda, \cdot)$ は $\overline{B}_\varepsilon \setminus \{0\}$ に零点をもたず、 $\deg_{LS}\bigl(F(\mu + \delta, \cdot), B_\varepsilon, 0\bigr) \quad = (-1)^m\,\deg_{LS}\bigl(F(\mu - \delta, \cdot), B_\varepsilon, 0\bigr) = \pm 1$ が成り立つ)
  - Proof (特性値は、$L$ のコンパクト性により、孤立している（$0$ 以外の固有値は $0$ にしか集積しない）。$\delta$ を、$[\mu - \delta, \mu + \delta]$ に $\mu$ 以外の特性値がないように取る)

- **4. ラビノヴィッツの大域的分岐定理**
  - Theorem 4.2-1 (ラビノヴィッツの大域的分岐定理：$X$ をバナッハ空間、$F(\lambda, u) = u - \lambda Lu - H(\lambda, u)$ とし、$L$ はコンパクトな線形作用素、$H$ は上の条件を満たすとする。$F(\lambda, 0) = 0$ である。$Z_0 = \{(\lambda, u) : F(\lambda, u) = 0,\ u \neq 0\}$（非自明解）、$S = \overline{Z_0}$（$\mathbb{R} \times X$ での閉包）とする。$\mu \neq 0$ を、代数的重複度が奇数の、$L$ の特性値とする。このとき、$(\mu, 0) \in S$ で、$S$ の連結成分 $\mathcal{C}$ で $(\mu, 0)$ を含むものは、次のどちらかを満たす。 $\mathcal{C}$ は $\mathbb{R} \times X$ で有界でない。；$\mathcal{C}$ は、$\nu \neq \mu$ の別の点 $(\nu, 0)$ を含む)
  - Proof ($\mu > 0$ として示す（$\mu < 0$ は、$(\lambda, L, H)$ を $(-\lambda, -L, H(-\cdot, \cdot))$ に置き換えれば同じである）。 (0) 準備)
  - Example 4.2-2 (振り子の方程式への適用：$X = C[0, \pi]$、$K: X \to X$ を、$Kf = v$、$-v'' = f$、$v(0) = v(\pi) = 0$ で定める。$K$ はグリーン関数による積分作用素で、アスコリ＝アルツェラの定理（2-3 実解析の Theorem 7.5-1）により、コンパクトである。$L = K$、$H(\lambda, u) = \lambda K(\sin u - u)$ とおく。$|\sin u - u| \le |u|^3/6$ なので、$\|H(\lambda, u)\| = O(|\lambda|\|u\|^3)$ で、仮定を満たす。方程式 $-u'' = \lambda\sin u$（境界条件つき）は、$u - \lambda Lu - H(\lambda, u) = 0$ と同値である。 $L$ の固有値は、$1/k^2$、固有関数は $\sin kx$（$k = 1, 2, \ldots$）で、$K$ は $L^2$ で対称なので、一般固有空間は固有空間に等しく、各特性値 $\mu = k^2$ の代数的重複度は 1 で、奇数である。Theorem 4.2-1 により、$(k^2, 0)$ から出る $S$ の連結成分 $\mathcal{C}_k$ は、有界でないか、別の $(j^2, 0)$ を含む。後者は起こらない。非自明解 $u$ は、$u(0) = 0$ で $u'(0) \neq 0$ である（$u'(0) = 0$ なら、初期値問題の一意性から $u \equiv 0$）ので、零点はすべて単純で、$(0, \pi)$ の内部の零点の個数が、解の連続な変化で保たれる)
  - Example 4.2-3 ($k = 1$ の枝の拡がり：$\mathcal{C}_1$ の解は、最大振幅 $\theta_0 \in (0, \pi)$ で表され、$\lambda = \bigl(2K(\sin(\theta_0/2))/\pi\bigr)^2$、$u'(0) = \sqrt{2\lambda(1 - \cos\theta_0)}$ である（Example 4.1-3 の厳密解）。$\theta_0 \to \pi$ のとき、$\sin(\theta_0/2) \to 1$ で、$K \to \infty$ なので、$\lambda \to \infty$ である。値は、$\theta_0 = 1$ で $\lambda = 1.1371$、$u'(0) = 1.0225$。$\theta_0 = 2$ で $\lambda = 1.7660$、$u'(0) = 2.2365$。$\theta_0 = 3$ で $\lambda = 6.6112$、$u'(0) = 5.1296$。$\theta_0 = 3.14$ で $\lambda = 29.43$、$u'(0) = 10.85$ である。$\lambda$ と $\|u'\|$ が限りなく大きくなるので、$\mathcal{C}_1$ は有界でない。 $k = 2$ の枝は、$x \mapsto 2x$ のスケーリングにより、$\lambda = 4\lambda_1(\theta_0)$ となる（1 つの山が 2 つに繰り返される）。たとえば $\theta_0 = 1$ では $\lambda = 4.548$ である)
  - Remark (定理の限界と変形：定理は、連結成分 $\mathcal{C}$ が有界でないとき、$\lambda$ の方向に伸びるか、$u$ の方向に伸びるかを区別しません)

### §4.3 リャプノフ＝シュミット還元
**内容:** 無限次元問題から有限次元問題への還元

- **1. 還元の定式化**
  - Definition 4.3-1 (指数 0 のフレドホルム作用素：$X$、$Y$ をバナッハ空間とする。$L \in B(X, Y)$ が指数 0 のフレドホルム作用素であるとは、核 $N(L)$ が有限次元で、値域 $R(L)$ が閉部分空間で、次が成り立つことをいう。 $\dim N(L) = \operatorname{codim} R(L) < \infty$)
  - Example 4.3-1 (フレドホルム作用素の例：$K \in B(X)$ がコンパクトなら、$L = I - K$ は指数 0 のフレドホルム作用素である（4-1 関数解析の Theorem 9.5-3 と Theorem 9.5-4（リース＝シャウダー）により、核は有限次元、値域は閉、$\dim N(I - K) = \dim N(I - K^*) = \operatorname{codim} R(I - K)$ である）。 2 点境界値問題の作用素 $L = d^2/dx^2 + k^2$（$X$ は境界条件つきの $C^2[0, \pi]$、$Y = C[0, \pi]$）では、$N(L) = \operatorname{span}\{\sin kx\}$ で 1 次元、$\displaystyle R(L) = \{h : \int_0^\pi h\sin kx\,dx = 0\}$ で余次元 1 なので、指数 0 のフレドホルム作用素である)
  - Theorem 4.3-1 (リャプノフ＝シュミット還元：$X$、$Y$ をバナッハ空間、$U \subset X$ を $x_0$ を含む開集合、$F: U \to Y$ を $C^k$ 級（$k \ge 1$）とし、$F(x_0) = 0$、$L = F'(x_0)$ は指数 0 のフレドホルム作用素で、$n = \dim N(L)$ とする。$X = N(L) \oplus Z$（$Z$ は閉部分空間）、$Y = R(L) \oplus V$（$\dim V = n$）と分解し、$Q: Y \to R(L)$ を $V$ に沿った射影とする。このとき、$0 \in N(L)$ の近傍 $\mathcal{N}$ と、$C^k$ 級の写像 $w: \mathcal{N} \to Z$ で、$w(0) = 0$、$w'(0) = 0$ を満たすものが存在して、$x_0$ の近傍で、$x = x_0 + v + z$（$v \in N(L)$、$z \in Z$）に対して、次が成り立つ。 $F(x) = 0 \iff z = w(v)\ \text{かつ}\ \Phi(v) = 0, \Phi(v) = (I - Q)F\bigl(x_0 + v + w(v)\bigr)$ ここで $\Phi: \mathcal{N} \to V$ は $C^k$ 級で、$\Phi(0) = 0$、$\Phi'(0) = 0$ である)
  - Proof ($\Psi(v, z) = QF(x_0 + v + z)$ とおくと、$\Psi: N(L) \times Z \to R(L)$ は $C^k$ 級で、$\Psi(0, 0) = QF(x_0) = 0$ である)
  - Example 4.3-2 (有限次元の還元：$X = Y = \mathbb{R}^2$、$F(x, y) = (x - y^2,\ xy - y^4)$ とする。$F(0, 0) = 0$、$L = F'(0, 0) = \begin{pmatrix}1 & 0\\0 & 0\end{pmatrix}$ で、$N(L) = \{(0, y)\}$（$n = 1$）、$R(L) = \{(x, 0)\}$ である。$Z = \{(x, 0)\}$、$V = \{(0, y)\}$、$Q(a, b) = (a, 0)$ とする。 $QF = 0$ は $x - y^2 = 0$ で、$x = w(y) = y^2$ である（$w(0) = 0$、$w'(0) = 0$）。これを第 2 成分に代入すると、$\Phi(y) = y^3 - y^4 = y^3(1 - y)$ である。$\Phi(0) = \Phi'(0) = 0$ で、$F = 0$ の解は、$y = 0$（$(x, y) = (0, 0)$）と $y = 1$（$(1, 1)$）で、原点の近くでは原点だけである。実際、原点の近くの零点が孤立していることは、$\Phi$ の零点 $y = 0$ が孤立していることから、直ちにわかる)

- **2. 分岐方程式の展開**
  - Theorem 4.3-2 (分岐方程式の展開：$F \in C^3(\mathbb{R} \times X, Y)$、$F(\lambda, 0) = 0$ とし、Theorem 4.1-1 の 3 つの仮定が成り立つとする。$x_0$、$Z$、$Q$、$\ell$（$\ker\ell = R(L)$）を、そのときのものとし、$F_{xx} = F_{xx}(\lambda_0, 0)$ などと略記する。次の量を定める。 $a = \ell(F_{\lambda x}x_0), \qquad w_2 = -\tfrac12(L|_Z)^{-1}QF_{xx}[x_0, x_0]$ $b_2 = \tfrac12\ell(F_{xx}[x_0, x_0]), b_3 = \ell(F_{xx}[x_0, w_2]) + \tfrac16\ell(F_{xxx}[x_0, x_0, x_0])$ このとき、$a \neq 0$ で、Theorem 4.1-1 の分岐曲線 $\lambda(s)$ について、次が成り立つ。 $b_2 \neq 0$ ならば、$\lambda(s) = \lambda_0 - \dfrac{b_2}{a}s + o(s)$ である。；$b_2 = 0$ ならば、$\lambda(s) = \lambda_0 - \dfrac{b_3}{a}s^2 + o(s^2)$ である)
  - Proof (Theorem 4.1-1 の証明の記号を使う。$a = h_\lambda(\lambda_0, 0) = \ell(F_{\lambda x}x_0) \neq 0$ は、そこで示した)
  - Example 4.3-3 (振り子の方程式: $b_2 = 0$：$F(\lambda, u) = u'' + \lambda\sin u$、$\lambda_0 = k^2$、$x_0 = \sin kx$、$\displaystyle \ell(h) = \tfrac2\pi\int_0^\pi h\sin kx\,dx$（$\ker\ell = R(L)$、$\ell(x_0) = 1$）とする。$F_{\lambda x}x_0 = \sin kx$ で $a = 1$。$F_{uu}(\lambda, 0) = -\lambda\sin 0 = 0$ なので、$b_2 = 0$、$w_2 = 0$。$F_{uuu}(\lambda, 0)[v, v, v] = -\lambda v^3$ なので、 $b_3 = \tfrac16\ell\bigl(-k^2\sin^3kx\bigr) = -\tfrac{k^2}{6}\cdot\tfrac2\pi\int_0^\pi\sin^4kx\,dx = -\tfrac{k^2}{6}\cdot\tfrac2\pi\cdot\tfrac{3\pi}8 = -\tfrac{k^2}8$ である。Theorem 4.3-2 により、$\lambda(s) = k^2 + \tfrac{k^2}8s^2 + o(s^2)$ で、$k = 1$ なら $\lambda(s) = 1 + s^2/8 + o(s^2)$ である。これは、§4.1 の Lindstedt の方法による計算と一致する)
  - Example 4.3-4 (ロジスティック型: $b_2 \neq 0$：$F(\lambda, u) = u'' + \lambda(u - u^2)$、$k = 1$、$\lambda_0 = 1$ とする。$x_0 = \sin x$、$a = \ell(\sin x) = 1$。$F_{uu}[v, v] = -2\lambda v^2$ なので、$\displaystyle b_2 = \tfrac12\ell(-2\sin^2x) = -\tfrac2\pi\int_0^\pi\sin^3x\,dx = -\tfrac2\pi\cdot\tfrac43 = -\tfrac8{3\pi} \approx -0.8488$ である。Theorem 4.3-2 により、$\lambda(s) = 1 + \tfrac8{3\pi}s + o(s)$ で、$\lambda(s) \approx 1 + 0.8488\,s$ である。数値で確かめる。$u'(0) = a$ を与えて、$u(\pi) = 0$ となる $\lambda$ を求め、$\displaystyle s = \tfrac2\pi\int_0^\pi u\sin x\,dx$ を計算した。$u'(0) = 0.01$ で $\lambda = 1.008554$、$s = 0.009993$、$(\lambda - 1)/s = 0.856$ である。$u'(0) = 0.02$ で $\lambda = 1.017241$、$s = 0.019971$、比は $0.863$、$u'(0) = 0.05$ で $\lambda = 1.044133$、$s = 0.049817$、比は $0.886$ である。$s \to 0$ で、比が $0.8488$ に近づく（誤差は $s$ に比例して増える）)

- **3. 変分構造の保存**
  - Proposition 4.3-1 (還元された汎関数：$H$ を実ヒルベルト空間、$U \subset H$ を $x_0$ を含む開集合、$I \in C^2(U, \mathbb{R})$ とし、$F = \nabla I$、$\nabla I(x_0) = 0$ で、$L = \nabla^2I(x_0)$ が指数 0 のフレドホルム作用素であるとする。$N = N(L)$、$Z = N^\perp$、$V = N$ とし、$Q$ を $R(L) = N^\perp$ への直交射影とする。Theorem 4.3-1 の $w$、$\Phi$ に対して、$I_{\mathrm{red}}(v) = I(x_0 + v + w(v))$（$v \in N$）とおくと、$I_{\mathrm{red}} \in C^2$ で、 $\nabla I_{\mathrm{red}}(v) = \Phi(v)$ が成り立つ。特に、$x_0$ の近くの $I$ の臨界点は、$I_{\mathrm{red}}$ の臨界点と、$x = x_0 + v + w(v)$ により 1 対 1 に対応し、臨界値も一致する)
  - Proof ($L$ は自己共役で、$R(L) = N^\perp$ である。$h \in N$ について、$I_{\mathrm{red}}$ の微分は、$\langle\nabla I(x), h + w'(v)h\rangle$（$x = x_0 + v + w(v)$）である)
  - Example 4.3-5 (還元された汎関数の例：$H = \mathbb{R}^2$、$I(x, y) = \tfrac12x^2 - xy^2 + \tfrac14y^4 = \tfrac12(x - y^2)^2 - \tfrac14y^4$ とする。$\nabla I = (x - y^2,\ -2xy + y^3)$ で、$\nabla I(0, 0) = 0$、$L = \nabla^2I(0, 0) = \begin{pmatrix}1 & 0\\0 & 0\end{pmatrix}$ である。$N = \{(0, y)\}$、$Z = N^\perp = \{(x, 0)\}$ で、$QF = 0$ は $x - y^2 = 0$ なので、$w(y) = y^2$ である。 $I_{\mathrm{red}}(y) = I(y^2, y) = \tfrac12y^4 - y^4 + \tfrac14y^4 = -\tfrac14y^4$ で、$I_{\mathrm{red}}'(y) = -y^3$ である。一方、$\Phi(y) = -2y^3 + y^3 = -y^3$ で、Proposition 4.3-1 の $\nabla I_{\mathrm{red}} = \Phi$ と一致する。$I_{\mathrm{red}}$ は $y = 0$ で極大点なので、$I$ は原点で、鞍点（$x$ 方向では極小、$y$ 方向では極大）である)
  - Remark (重い核と対称性：核の次元が 2 以上のとき（固有値が重複しているとき）は、分岐方程式 $\Phi(v) = 0$ は、$n$ 個の未知数と $n$ 個の方程式の連立系になります)

### §4.4 非線形固有値問題への応用
**内容:** 弾性柱の座屈とエラスティカ

- **1. エラスティカの方程式**
  - Definition 4.4-1 (エラスティカ：$\lambda > 0$ とする。次の境界値問題の解 $\theta \in C^2[0, 1]$ を、荷重 $\lambda$ のエラスティカ（弾性曲線）という。 $\theta'' + \lambda\sin\theta = 0 \quad (0 < s < 1), \qquad \theta'(0) = \theta'(1) = 0$ 柱の形は、$\displaystyle x(s) = \int_0^s\cos\theta$、$\displaystyle y(s) = \int_0^s\sin\theta$ で与えられる)
  - Example 4.4-1 (まっすぐな柱と線形化：$\theta \equiv 0$ は、すべての $\lambda$ について解で、まっすぐな柱を表す（$\theta \equiv \pi$ も解で、向きが反転しただけである）。$F(\lambda, \theta) = \theta'' + \lambda\sin\theta$ の $\theta = 0$ での線形化は、$F_\theta(\lambda, 0)v = v'' + \lambda v$（$v'(0) = v'(1) = 0$）である。この作用素が全単射でないのは、ノイマン境界条件の固有値問題 $-v'' = \lambda v$ の固有値 $\lambda = k^2\pi^2$（$k = 0, 1, 2, \ldots$）のときで、固有関数は $\cos k\pi s$ である。$\lambda > 0$ では、$\lambda_k = k^2\pi^2$（$k = 1, 2, \ldots$）が分岐の候補である)
  - Proposition 4.4-1 (オイラーの座屈荷重：$0 < \lambda \le \pi^2$ のとき、エラスティカは、定数 $\theta \equiv j\pi$（$j \in \mathbb{Z}$、まっすぐな状態）だけである)
  - Proof ($\theta$ をエラスティカとし、$\psi = \theta'$ とおく。方程式を微分して、$\psi'' + \lambda\cos\theta\,\psi = 0$、$\psi(0) = \psi(1) = 0$ である)
  - Theorem 4.4-1 (座屈の分岐：$X = \{\theta \in C^2[0, 1] : \theta'(0) = \theta'(1) = 0\}$、$Y = C[0, 1]$、$F(\lambda, \theta) = \theta'' + \lambda\sin\theta$ とする。各 $k \ge 1$ について、$(k^2\pi^2, 0)$ は $F$ の分岐点で、$s$ が小さいとき、分岐曲線は $\theta(s) = s\cos k\pi s + o(s), \qquad \lambda(s) = k^2\pi^2\Bigl(1 + \frac{s^2}{8}\Bigr) + o(s^2)$ で与えられる。$(k^2\pi^2, 0)$ の近くの零点は、この曲線とまっすぐな状態だけである)
  - Proof ($\lambda_0 = k^2\pi^2$、$L = d^2/ds^2 + \lambda_0$ とおく。$N(L) = \operatorname{span}\{x_0\}$、$x_0 = \cos k\pi s$（1 次元）である。$R(L)$ を求める)

- **2. エラスティカの厳密解**
  - Definition 4.4-2 (完全楕円積分：$0 \le \kappa < 1$ に対して、次で定まる $K(\kappa)$、$E(\kappa)$ を、それぞれ第 1 種、第 2 種の完全楕円積分という。 $K(\kappa) = \int_0^{\pi/2}\frac{d\varphi}{\sqrt{1 - \kappa^2\sin^2\varphi}}, E(\kappa) = \int_0^{\pi/2}\sqrt{1 - \kappa^2\sin^2\varphi}\,d\varphi$)
  - Example 4.4-2 (楕円積分の値：$\kappa = 0$ では、$K(0) = E(0) = \pi/2$ である。$\kappa = \sin(\pi/4) = 1/\sqrt2 \approx 0.7071$ では、数値積分により $K \approx 1.8541$、$E \approx 1.3506$ である。$\kappa \to 1$ で、$K(\kappa) \to \infty$（$1 - \kappa^2\sin^2\varphi$ が $\varphi = \pi/2$ で 0 に近づくため）で、$E(\kappa) \to 1$ である)
  - Theorem 4.4-2 (エラスティカの全解：$\lambda > 0$ とし、$\|\theta\|_\infty < \pi$ を満たす、$\theta \not\equiv 0$ のエラスティカ $\theta$ を考える。$\theta_0 = \theta(0)$、$\kappa = \sin(|\theta_0|/2)$ とおく。このとき、$\theta_0 \in (-\pi, \pi) \setminus \{0\}$ で、ある整数 $k \ge 1$ について $\lambda = 4k^2K(\kappa)^2$ が成り立つ。逆に、$\theta_0 \in (-\pi, \pi) \setminus \{0\}$ と $k \ge 1$ から、この $\lambda$ に対して、$\theta(0) = \theta_0$ のエラスティカがただ 1 つ定まる。$k$ は $\theta$ の零点の個数に等しい。特に、$k = 1$ の解では、$\theta(1) = -\theta_0$ で、柱の最大のたわみと、荷重方向の縮みは、次で与えられる。 $y_{\max} = \frac{\kappa}{K(\kappa)}, \qquad 1 - x(1) = 2\Bigl(1 - \frac{E(\kappa)}{K(\kappa)}\Bigr)$)
  - Proof ($\theta \not\equiv 0$ なら $\theta_0 \neq 0$（$\theta_0 = 0$ では初期値問題の一意性から $\theta \equiv 0$）で、$\theta \mapsto -\theta$ の対称性から $\theta_0 > 0$ としてよい)
  - Example 4.4-3 (最初のモードの数値：$\lambda = 4K(\kappa)^2$ を、座屈荷重 $\pi^2$ で割った比と、たわみ、縮みの値を、端点の傾き $\theta_0$ ごとに示す。$\theta_0 \to 0$ で $K \to \pi/2$ なので $\lambda \to \pi^2$ である。 $\theta_0 = 0.5$: $\lambda/\pi^2 = 1.032$、$y_{\max} = 0.155$、縮み $0.0617$。；$\theta_0 = 1.0$: $\lambda/\pi^2 = 1.137$、$y_{\max} = 0.286$、縮み $0.237$。；$\theta_0 = \pi/2$（端点で $90$ 度）: $\lambda/\pi^2 = 1.393$、$y_{\max} = 0.381$、縮み $0.543$。；$\theta_0 = 2.0$: $\lambda/\pi^2 = 1.766$、$y_{\max} = 0.403$、縮み $0.815$。；$\theta_0 = 3.0$: $\lambda/\pi^2 = 6.611$、$y_{\max} = 0.247$、縮み $1.500$。；小さい $\theta_0$ では、Theorem 4.4-1 の展開 $\lambda/\pi^2 \approx 1 + \theta_0^2/8$ とよく合う（$\theta_0 = 0.5$ で $1.0313$、$\theta_0 = 1$ で $1.125$）。$\theta_0 = \pi/2$ の数値は、$\theta_0 = \pi/2$ の初期値問題（$\theta(0) = \pi/2$、$\theta'(0) = 0$、$\lambda = 13.7504$）を数値積分した結果と一致し、$\theta(1) = -1.5708$、$\theta'(1) = 0$、$x(1) = 0.4569$、$y(1/2) = 0.3814$ である)
  - Remark (荷重と変位の関係：分岐の向きが正（$\lambda(s) > \lambda_0$）であることは、座屈後に、荷重をさらに増やさないと、曲がりが進行しないことを意味します)

---

## Chapter 5: 単調作用素と非線形楕円型方程式
**テーマ:** 単調性と変分不等式に基づく存在定理、上解・下解の方法、比較原理と解の対称性

### §5.1 単調作用素とミンティ＝ブラウダーの定理
**内容:** ヘミ連続性、ミンティの補題、ガレルキン近似とブラウワーの不動点定理による完全な証明

- **1. 単調作用素**
  - Definition 5.1-1 (単調・強圧・劣連続：$X$ を実バナッハ空間、$X^*$ をその双対空間、$\langle\cdot, \cdot\rangle$ を双対対とし、$A: X \to X^*$ を写像とする。すべての $u, v \in X$ について $\langle Au - Av, u - v\rangle \ge 0$ のとき、$A$ は単調である。等号が $u = v$ のときに限るとき、狭義単調という。；$\|u\| \to \infty$ のとき $\langle Au, u\rangle/\|u\| \to \infty$ のとき、$A$ は強圧的（きょうあつてき）である。；$u_k \to u$（ノルムの意味）ならば $Au_k$ が $Au$ に弱 $*$ 収束するとき、$A$ は劣連続（demicontinuous）である。；有界集合を有界集合に写すとき、$A$ は有界である)
  - Example 5.1-1 (1 次元の $p$-ラプラシアン：$1 < p < \infty$、$X = W_0^{1, p}(0, 1)$（ノルム $\|u\| = \|u'\|_{L^p}$）とし、$A: X \to X^*$ を、$\displaystyle \langle Au, v\rangle = \int_0^1|u'|^{p-2}u'v'\,dx$ で定める。$X$ は可分で反射的なバナッハ空間である（5-2 偏微分方程式の Theorem 1.2-2）。$t \mapsto |t|^{p-2}t$ が狭義単調増加なので、$\langle Au - Av, u - v\rangle = \int(|u'|^{p-2}u' - |v'|^{p-2}v')(u' - v')\,dx \ge 0$ で、等号は $u' = v'$（すなわち $u = v$）のときに限る。$A$ は狭義単調である。ヘルダーの不等式から、$|\langle Au, v\rangle| \le \|u\|^{p-1}\|v\|$ なので、$\|Au\|_{X^*} \le \|u\|^{p-1}$ で、$A$ は有界である。$u_k \to u$（$X$ で）ならば、$|u_k'|^{p-2}u_k' \to |u'|^{p-2}u'$（$L^{p'}$ で、$p' = p/(p-1)$）なので、$A$ は連続である。$\langle Au, u\rangle = \|u\|^p$ なので、$\langle Au, u\rangle/\|u\| = \|u\|^{p-1} \to \infty$ で、強圧的である。$p = 2$ のとき、$A = -d^2/dx^2$ である)
  - Lemma 5.1-1 (ミンティの技巧：$A: X \to X^*$ が単調で劣連続であるとする。$u \in X$、$f \in X^*$ について、すべての $v \in X$ で $\langle Av - f, v - u\rangle \ge 0$ が成り立つならば、$Au = f$ である)
  - Proof ($w \in X$ と $t > 0$ について、$v = u - tw$ を代入すると、$\langle A(u - tw) - f, -tw\rangle \ge 0$、すなわち $\langle A(u - tw) - f, w\rangle \le 0$ である)

- **2. ミンティ＝ブラウダーの定理**
  - Theorem 5.1-1 (ミンティ＝ブラウダーの定理：$X$ を可分で反射的な実バナッハ空間とし、$A: X \to X^*$ が有界、劣連続、単調で強圧的であるとする。このとき、任意の $f \in X^*$ について、$Au = f$ を満たす $u \in X$ が存在する。$A$ が狭義単調なら、解は一意である)
  - Proof ((1) ガレルキン近似。$X$ は可分なので、線形独立で、張る空間が稠密な列 $\{e_j\}$ がある。$X_n = \operatorname{span}\{e_1, \ldots, e_n\}$ とおく)
  - Example 5.1-2 ($p$-ラプラシアンの境界値問題：Example 5.1-1 の $A$ と、$f \in X^*$（たとえば $\displaystyle \langle f, v\rangle = \int_0^1v\,dx$）について、Theorem 5.1-1 により、$-(|u'|^{p-2}u')' = 1$、$u(0) = u(1) = 0$ は、ただ 1 つの解 $u \in W_0^{1, p}(0, 1)$ をもつ。解を求めると、$|u'|^{p-2}u' = -(x - \tfrac12)$ から $u' = -\operatorname{sgn}(x - \tfrac12)|x - \tfrac12|^{1/(p-1)}$ で、$p' = p/(p-1)$ として、 $u(x) = \frac{p-1}{p}\Bigl(2^{-p'} - \bigl|x - \tfrac12\bigr|^{p'}\Bigr)$ である。最大値は $u(\tfrac12) = \tfrac{p-1}p2^{-p'}$ で、$p = 2$ で $0.125$（$u = x(1 - x)/2$）、$p = 3$ で $\tfrac23\cdot2^{-3/2} = 0.2357$、$p = 4$ で $0.2976$、$p = 1.5$ で $0.0417$ である。$p$ が大きいほど、解は大きくなる)
  - Theorem 5.1-2 (1 次元の準線形方程式：$1 < p < \infty$ とし、$\varphi: \mathbb{R} \to \mathbb{R}$ を連続な狭義単調増加関数で、ある $C, c > 0$、$C_0 \ge 0$ について、すべての $t$ で次を満たすものとする。 $|\varphi(t)| \le C(1 + |t|^{p-1}), \qquad \varphi(t)t \ge c|t|^p - C_0$ このとき、任意の $f \in (W_0^{1, p}(0, 1))^*$ について、$\displaystyle \langle Au, v\rangle = \int_0^1\varphi(u')v'\,dx$ で定まる作用素 $A$ について、$Au = f$ は、ただ 1 つの解をもつ)
  - Proof (Example 5.1-1 と同じ空間 $X = W_0^{1, p}(0, 1)$ を使う)

- **3. 強単調な作用素の反復解法**
  - Theorem 5.1-3 (強単調な作用素の反復解法：$H$ を実ヒルベルト空間とし、$A: H \to H$ が、ある $m, L > 0$ について、すべての $u, v \in H$ で次を満たすとする。 $\langle Au - Av, u - v\rangle \ge m\|u - v\|^2, \qquad \|Au - Av\| \le L\|u - v\|$ このとき、任意の $f \in H$ について、$Au = f$ はただ 1 つの解 $u^*$ をもつ。さらに、$0 < t < 2m/L^2$ のとき、$u_0 \in H$ から $u_{k+1} = u_k - t(Au_k - f)$ で定めた列は、$u^*$ に収束し、$q = \sqrt{1 - 2tm + t^2L^2} < 1$ として、$\|u_k - u^*\| \le q^k\|u_0 - u^*\|$ である)
  - Proof ($T(u) = u - t(Au - f)$ とおく。$\|Tu - Tv\|^2 = \|u - v\|^2 - 2t\langle Au - Av, u - v\rangle + t^2\|Au - Av\|^2 \le (1 - 2tm + t^2L^2)\|u - v\|^2$ である)
  - Example 5.1-3 (反復解法の数値例：$H = \mathbb{R}$、$A(x) = x + \tfrac12\sin x$ とする。$A'(x) = 1 + \tfrac12\cos x \in [\tfrac12, \tfrac32]$ なので、$m = \tfrac12$、$L = \tfrac32$ である。$f = 1$ のとき、$A(x) = 1$ の解は、$x^* = 0.68404$ である。$t = m/L^2 = 2/9 \approx 0.2222$ とすると、$q = \sqrt{1 - m^2/L^2} = \sqrt{8}/3 \approx 0.9428$ である。 $u_0 = 0$ から反復すると、$u_1 = 0.2222$、$u_2 = 0.3706$、$u_3 = 0.4702$、$u_4 = 0.5376$、$u_5 = 0.5835$、$u_6 = 0.6148$、$u_7 = 0.6363$、$u_8 = 0.6511$ で、誤差は $0.4618$ から $0.0329$ に減る。理論上の上界 $q^8\|u_0 - x^*\| = 0.288$ より、実際の収束のほうが速い)
  - Remark (単調作用素の適用範囲：ミンティ＝ブラウダーの定理は、作用素が汎関数の勾配であることを仮定せず、不等式だけで全射性を与えます。対応する汎関数がない方程式（たとえば、$-\Delta u + g(\nabla u) = f$ の $g$ の単調なもの）にも、単調性さえあれば使えます)

### §5.2 変分不等式
**内容:** スタンパッキアの定理、単調作用素に対する変分不等式、障害物問題

- **1. 変分不等式**
  - Definition 5.2-1 (変分不等式：$H$ を実ヒルベルト空間、$K \subset H$ を空でない閉凸集合、$a: H \times H \to \mathbb{R}$ を有界な双線形形式（$|a(u, v)| \le M\|u\|\|v\|$）、$f \in H^*$ とする。次を満たす $u \in K$ を求める問題を変分不等式という。 $a(u, v - u) \ge \langle f, v - u\rangle \qquad (\text{すべての } v \in K)$)
  - Example 5.2-1 (有限次元の例：$H = \mathbb{R}^2$、$K = \{(v_1, v_2) : v_1 \ge 0,\ v_2 \ge 0\}$、$a(u, v) = \langle Au, v\rangle$（$A = \begin{pmatrix}2 & -1\\-1 & 2\end{pmatrix}$）、$f = (-3, 1)$ とする。変分不等式の解は、次の相補性条件と同値である（$u \in K$ の内部では等式、境界では不等式）。 $u \ge 0, \qquad Au - f \ge 0, \qquad \langle u, Au - f\rangle = 0$ $A^{-1}f = (-5/3, -1/3)$ は $K$ の外にある。$u_1 = 0$、$u_2 > 0$ と仮定すると、$(Au - f)_2 = 2u_2 - 1 = 0$ から $u_2 = 1/2$ で、$(Au - f)_1 = -u_2 + 3 = 5/2 \ge 0$ である。したがって、$u = (0, 1/2)$ が解である。$K$ の内部の解の方程式 $Au = f$ とは異なり、第 1 成分は境界に張り付いている)
  - Theorem 5.2-1 (スタンパッキアの定理：$H$、$K$、$a$、$f$ を Definition 5.2-1 のものとし、$a$ が強圧的、すなわち、ある $m > 0$ について、すべての $v \in H$ で $a(v, v) \ge m\|v\|^2$ であるとする。このとき、変分不等式は、ただ 1 つの解 $u \in K$ をもつ)
  - Proof (リースの表現定理（4-1 関数解析の Theorem 7.5-1）により、$a(u, v) = \langle Au, v\rangle_H$（$A \in B(H)$、$\|A\| \le M$）、$\langle f, v\rangle = \langle \tilde{f}, v\rangle_H$ と書ける)
  - Theorem 5.2-2 (対称な場合の最小化：Theorem 5.2-1 の仮定に加えて、$a$ が対称（$a(u, v) = a(v, u)$）であるとする。このとき、変分不等式の解 $u$ は、次の汎関数の $K$ 上の唯一の最小点である。 $J(v) = \tfrac12a(v, v) - \langle f, v\rangle$)
  - Proof ($v \in K$ について、$a$ の対称性から、$J(v) - J(u) = a(u, v - u) - \langle f, v - u\rangle + \tfrac12a(v - u, v - u)$ である)

- **2. 障害物問題**
  - Theorem 5.2-3 (障害物問題の相補性条件：$f \in C[0, 1]$、$\psi \in C[0, 1]$ とし、$u$ を障害物問題の解とする。このとき、超関数の意味で $-u'' - f \ge 0$ で、$\mu = -u'' - f$ は、非負のラドン測度であり、集合 $\{u > \psi\}$ では $\mu = 0$ である。すなわち、次が成り立つ。 $u \ge \psi, \qquad -u'' \ge f, \qquad (-u'' - f)(u - \psi) = 0$)
  - Proof ($\varphi \in C_c^\infty(0, 1)$、$\varphi \ge 0$ とする。$v = u + \varphi \in K$ を変分不等式に代入すると、$\int u'\varphi' - \int f\varphi \ge 0$、すなわち超関数の意味で $-u'' - f \ge 0$ である)
  - Example 5.2-2 (放物線の障害物：$f = 0$、$\psi(x) = 1 - 8(x - \tfrac12)^2$ とする。$\psi(0) = \psi(1) = -1 \le 0$ なので、$K$ は空でない。対称性から、$u$ は $x = 1/2$ について対称で、接触集合 $\{u = \psi\}$ は、区間 $[\tfrac12 - a, \tfrac12 + a]$ になると仮定する。接触集合の外では $\mu = 0$ から $u'' = 0$、すなわち $u$ は直線である。 $u$ が $C^1$ 級（測度 $\mu$ が点質量を含まない）であることから、直線は接触点 $x_1 = \tfrac12 - a$ で、障害物に接する。原点 $(0, 0)$ を通る直線が $x_1$ で $\psi$ に接する条件は、$\psi(x_1) = x_1\psi'(x_1)$ である。$\psi(x_1) = 1 - 8a^2$、$\psi'(x_1) = 16a$、$x_1 = \tfrac12 - a$ なので、$1 - 8a^2 = 8a - 16a^2$、すなわち $8a^2 - 8a + 1 = 0$ で、$a = (2 - \sqrt2)/4 \approx 0.14645$ である（もう 1 つの根は $a > \tfrac12$ で不適）。接触集合は $[0.3536,\ 0.6464]$、直線の傾きは $\psi'(x_1) = 16a = 4(2 - \sqrt2) \approx 2.3431$ である。よって、解は次で与えられる。$0 \le x \le 0.3536$ で $u = 2.3431\,x$、接触集合で $u = \psi$（$u(\tfrac12) = 1$）、$x \ge 0.6464$ で $u = 2.3431\,(1 - x)$ である)
  - Remark (自由境界問題としての障害物問題：接触集合 $\{u = \psi\}$ は、問題を解く前には未知で、解の一部です。このような問題を、自由境界問題といいます。変分不等式の枠組みは、この未知の境界を、方程式の中に隠した形で、存在と一意性を扱えることが利点です)

### §5.3 上解・下解の方法の発展
**内容:** リプシッツ条件の除去、最小解・最大解、パラメータの閾値と三つの解

- **1. 上解と下解**
  - Definition 5.3-1 (上解と下解：$f: [0, 1] \times \mathbb{R} \to \mathbb{R}$ を連続とする。$\alpha, \beta \in C^2[0, 1]$ が次を満たすとき、$\alpha$ を下解、$\beta$ を上解という。 $-\alpha'' \le f(x, \alpha), \alpha(0) \le 0, \alpha(1) \le 0 -\beta'' \ge f(x, \beta), \beta(0) \ge 0, \beta(1) \ge 0$ さらに $\alpha \le \beta$ が $[0, 1]$ で成り立つとき、$(\alpha, \beta)$ を、順序づけられた下解と上解の組という)
  - Example 5.3-1 (ロジスティック型の非線形項：$f(x, u) = \lambda u(1 - u^2)$、$\lambda = 15$ とする。$\beta = 1$ は、$-\beta'' = 0 = f(x, 1)$、$\beta(0) = \beta(1) = 1 \ge 0$ なので、上解である。$\alpha = \varepsilon\sin\pi x$（$0 < \varepsilon \le 1$）について、$-\alpha'' = \pi^2\varepsilon\sin\pi x$、$f(x, \alpha) = \lambda\varepsilon\sin\pi x\,(1 - \varepsilon^2\sin^2\pi x)$ である。$\sin\pi x \ge 0$ なので、次の条件で $-\alpha'' \le f(x, \alpha)$ が成り立つ。 $\pi^2 \le \lambda(1 - \varepsilon^2)$ $\lambda = 15$ では、$1 - \pi^2/15 \approx 0.342$ なので、$\varepsilon^2 \le 0.342$ が条件で、たとえば $\varepsilon = 0.5$ は条件を満たす。$\alpha(0) = \alpha(1) = 0$ で、$\alpha \le 1 = \beta$ である。したがって、$\alpha = 0.5\sin\pi x$ は下解で、$(\alpha, \beta)$ は順序づけられた組である)

- **2. 比較原理とグリーン作用素**
  - Lemma 5.3-1 (比較原理とグリーン作用素：(1) $M \ge 0$ とする。$w \in C^2[0, 1]$ が $-w'' + Mw \ge 0$（$[0, 1]$ 上）、$w(0) \ge 0$、$w(1) \ge 0$ を満たすならば、$w \ge 0$ である。 (2) $h \in C[0, 1]$ に対し、$-w'' = h$、$w(0) = w(1) = 0$ の解 $w = Gh \in C^2[0, 1]$ がただ 1 つ存在し、次が成り立つ。 $\|Gh\|_\infty \le \tfrac18\|h\|_\infty, \qquad \|(Gh)'\|_\infty \le \|h\|_\infty$ (3) $G: C[0, 1] \to C[0, 1]$ は、線形、連続、コンパクトで、$h \ge 0$ ならば $Gh \ge 0$ である)
  - Proof ((1) $M = 0$ のとき、$w'' \le 0$ なので $w$ は凹で、凹関数の最小値は端点でとられ、$w \ge \min(w(0), w(1)) \ge 0$ である)

- **3. 連続な非線形項の場合**
  - Theorem 5.3-1 (上下解の方法：$f: [0, 1] \times \mathbb{R} \to \mathbb{R}$ を連続とし、$(\alpha, \beta)$ を、順序づけられた下解と上解の組とする。このとき、次の境界値問題は、$C^2$ 級の解 $u$ で、$\alpha \le u \le \beta$ を満たすものをもつ。 $-u'' = f(x, u) \quad (0 < x < 1), \qquad u(0) = u(1) = 0$)
  - Proof ($\gamma(x, s) = \max(\alpha(x), \min(s, \beta(x)))$（$s$ を $[\alpha(x), \beta(x)]$ に切り詰めたもの）とおき、次のように非線形項を修正する)
  - Example 5.3-2 (正の解の存在：$f = 15u(1 - u^2)$ で、Example 5.3-1 の $(\alpha, \beta) = (0.5\sin\pi x, 1)$ に Theorem 5.3-1 を適用すると、$0.5\sin\pi x \le u \le 1$ を満たす解 $u$ が存在する。とくに、$(0, 1)$ で $u > 0$ で、自明解 $u = 0$ とは異なる正の解である。実際に求めると、$u'(0) = a$ を未知数とする初期値問題 $u'' = -15u(1 - u^2)$、$u(0) = 0$、$u'(0) = a$ を、高精度の数値積分で解き、$u(1; a) = 0$ となる $a$ を探すと、$a \approx 2.2810$ である。このとき、$u(\tfrac12) \approx 0.6683$、$u(\tfrac14) \approx 0.4921$ で、$\max u = u(\tfrac12) \approx 0.6683$ である。確かに、$0.5\sin(\pi/2) = 0.5 \le 0.6683 \le 1$ である)

- **4. 単調反復と最小解・最大解**
  - Theorem 5.3-2 (単調反復法：$(\alpha, \beta)$ を順序づけられた下解と上解の組とし、$M > 0$ が存在して、各 $x$ について、$\alpha(x) \le s \le t \le \beta(x)$ ならば次が成り立つとする。 $f(x, t) - f(x, s) \ge -M(t - s)$ すなわち、$s \mapsto f(x, s) + Ms$ は非減少である。$v_0 = \beta$ とし、$v_{n+1}$ を次の問題の解とする。 $-v_{n+1}'' + Mv_{n+1} = f(x, v_n) + Mv_n, v_{n+1}(0) = v_{n+1}(1) = 0$ このとき、$\alpha \le \cdots \le v_2 \le v_1 \le \beta$ で、$v_n$ は一様収束し、極限 $\bar{u}$ は問題の解である。さらに、$\alpha \le u \le \beta$ を満たすすべての解 $u$ について $u \le \bar{u}$ である（$\bar{u}$ は最大解）。同様に、$v_0 = \alpha$ から始めると、単調増加で、最小解 $\underline{u}$ に収束する)
  - Proof ($R = (-d^2/dx^2 + M)^{-1}$（境界値 0）を、$h \mapsto w$ とする。Lemma 5.3-1 (1) の比較原理を、$M > 0$ で使う。以下、$g_n = f(x, v_n) + Mv_n$ とおく。 (i) $v_1 \le v_0$)
  - Example 5.3-3 (単調反復の数値例：$f = 15u(1 - u^2)$、$(\alpha, \beta) = (0.5\sin\pi x, 1)$ とする。$[0, 1]$ で $f_u = 15(1 - 3u^2) \ge -30$ なので、$M = 30$ にとれる。400 分割の差分法で、$x = \tfrac12$ での反復値を計算すると、上からの反復（$v_0 = \beta$）と、下からの反復（$v_0 = \alpha$）は、次のようになる。 $\begin{array}{c|cccccc} n & 1 & 2 & 3 & 4 & 6 & 8 \\ \hline \text{上から} & 0.8712 & 0.8097 & 0.7681 & 0.7395 & 0.7057 & 0.6886 \\ \text{下から} & 0.5251 & 0.5498 & 0.5720 & 0.5913 & 0.6208 & 0.6400 \end{array}$ 上からの値は単調に減少し、下からの値は単調に増加し、200 回の反復後には、どちらも $0.66828$ に収束して、差は $10^{-14}$ 以下である。したがって、$[\alpha, \beta]$ の中の解は、数値的には、ただ 1 つ（Example 5.3-2 の $u(\tfrac12) \approx 0.6683$ に一致）であり、最小解と最大解が一致している)

- **5. $\lambda$ の閾値と 3 つの解**
  - Proposition 5.3-1 (解の個数の閾値：$f(x, u) = \lambda u(1 - u^2)$（$\lambda > 0$）の問題について、次が成り立つ。 (1) $\lambda \le \pi^2$ ならば、解は $u = 0$ のみである。 (2) $\lambda > \pi^2$ ならば、少なくとも 3 個の解 $0$、$u^+$、$-u^+$（$u^+ > 0$）が存在する)
  - Proof ((1) $u$ を解とし、方程式に $u$ をかけて $[0, 1]$ で積分する。境界項は $u(0) = u(1) = 0$ により消えるので、次が成り立つ)
  - Remark (多次元への拡張と、解の安定性：領域 $\Omega \subset \mathbb{R}^n$ での方程式 $-\Delta u = f(x, u)$ でも、上解と下解の方法は成り立ちます)

### §5.4 比較原理と移動平面法
**内容:** 準線形方程式の比較原理、ガイダス＝ニ＝ニーレンバーグの対称性定理

- **1. 準線形方程式の比較原理**
  - Definition 5.4-1 (強単調なベクトル場：$a: \mathbb{R}^n \to \mathbb{R}^n$ を連続とする。すべての $\xi \ne \eta$ について次が成り立つとき、$a$ は強単調であるという。 $\bigl(a(\xi) - a(\eta)\bigr) \cdot (\xi - \eta) > 0$)
  - Example 5.4-1 (p-ラプラシアンの場合：$a(\xi) = |\xi|^{p-2}\xi$（$p > 1$）は、強単調である。$n = 1$、$p = 3$ では $a(s) = |s|s$ で、$s \mapsto |s|s$ が狭義増加なので、$s \ne t$ ならば $(|s|s - |t|t)(s - t) > 0$ である。たとえば、$s = 1$、$t = -1$ で、$(1 - (-1))\bigl(1 - (-1)\bigr) = 4 > 0$ である。一般の $n$ でも、$a = \nabla\bigl(|\xi|^p/p\bigr)$ は、狭義凸関数の勾配なので、強単調である。このとき、$-\operatorname{div} a(\nabla u) = -\Delta_pu$ は、§5.1 で扱った p-ラプラシアンである)
  - Theorem 5.4-1 (準線形方程式の比較原理：$\Omega \subset \mathbb{R}^n$ を有界開集合、$a$ を強単調なベクトル場とし、$u, v \in C^1(\Omega) \cap C(\bar\Omega)$ が、次を満たすとする。 $\int_\Omega a(\nabla u)\cdot\nabla\varphi\,dx \le \int_\Omega a(\nabla v)\cdot\nabla\varphi\,dx$ これは、$\Omega$ に台がコンパクトに含まれる、すべての非負のリプシッツ関数 $\varphi$ について成り立つ（弱い意味で $-\operatorname{div} a(\nabla u) \le -\operatorname{div} a(\nabla v)$）。さらに、$\partial\Omega$ 上で $u \le v$ ならば、$\Omega$ 全体で $u \le v$ である)
  - Proof ($\varepsilon > 0$ について、$U_\varepsilon = \{x \in \Omega : u(x) - v(x) > \varepsilon\}$ とおく)
  - Example 5.4-2 (p-ラプラシアンの単調性：$n = 1$、$\Omega = (0, 1)$、$p = 3$ とし、$-(|w'|w')' = c$（$c > 0$）、$w(0) = w(1) = 0$ の解を $w_c$ とする。$w_1(x) = \tfrac23\bigl(2^{-3/2} - |x - \tfrac12|^{3/2}\bigr)$ とおくと、$w_1' = -\operatorname{sgn}(x - \tfrac12)|x - \tfrac12|^{1/2}$ から $|w_1'|w_1' = -(x - \tfrac12)$ で、$-(|w_1'|w_1')' = 1$、$w_1(0) = w_1(1) = 0$ である。$w$ を $c^{1/2}$ 倍すると $|w'|w'$ が $c$ 倍になるので、$w_c = c^{1/2}w_1$ である。右辺が $1 \le 2$ なので、Theorem 5.4-1 から $w_1 \le w_2$ のはずである。実際、$w_2 = \sqrt2\,w_1$ で、$x = \tfrac12$ では $w_1(\tfrac12) = \tfrac23\cdot2^{-3/2} \approx 0.2357$、$w_2(\tfrac12) = \tfrac13 \approx 0.3333$、$x = \tfrac14$ では $w_1(\tfrac14) \approx 0.1524$、$w_2(\tfrac14) \approx 0.2155$ で、大小関係が保たれている)

- **2. 小さな領域での最大値原理**
  - Lemma 5.4-1 (測度の小さい領域での最大値原理：$n \ge 2$、$L > 0$ とする。$n$ と $L$ だけで決まる $\delta > 0$ が存在して、次が成り立つ。$\Omega \subset \mathbb{R}^n$ を、測度 $|\Omega| < \delta$ の有界開集合とし、$c: \Omega \to \mathbb{R}$ を $c \le L$ を満たす関数とし、$w \in C^2(\Omega) \cap C(\bar\Omega)$ が、次を満たすとする。 $-\Delta w = c(x)w \quad (\Omega \text{ 内}), \qquad w \ge 0 \quad (\partial\Omega \text{ 上})$ このとき、$\Omega$ 全体で $w \ge 0$ である)
  - Proof ((小さな領域でのポアンカレ型の不等式) 5-2 偏微分方程式の Theorem 1.4-1 で $p = 1$ とした不等式 $\|\psi\|_{n/(n-1)} \le C_S\|\nabla\psi\|_1$ を、コンパクトな台をもつリプシッツ関数 $\psi$ に使う（$C_1$ 級の関数の極限で近似する）)
  - Lemma 5.4-2 (強最大値原理とホップの補題：$\Omega \subset \mathbb{R}^n$ を連結な有界開集合、$L > 0$ とし、$w \in C^2(\Omega)$ が、次を満たすとする。 $w \ge 0, \qquad -\Delta w + Lw \ge 0 \quad (\Omega \text{ 内})$ (1) $w$ が $\Omega$ の 1 点で $0$ になるならば、$\Omega$ 全体で $w \equiv 0$ である。 (2) $w > 0$（$\Omega$ 内）とし、$x_0 \in \partial\Omega$ が、内側から接する球 $B \subset \Omega$（$x_0 \in \partial B$）をもち、$w \in C^1(\Omega \cup \{x_0\})$、$w(x_0) = 0$ ならば、外向き法線微分は $\dfrac{\partial w}{\partial\nu}(x_0) < 0$ である)
  - Proof ($g(x) = \cosh(\sqrt L\,x_1)$ とおく。$g > 0$ で、$\Delta g = Lg$ である。$z = w/g$ とすると、次が成り立つ)

- **3. 移動平面法**
  - Definition 5.4-2 (移動平面と鏡映：$-1 < \lambda \le 0$ について、次のようにおく。 $T_\lambda = \{x : x_1 = \lambda\}, \qquad \Sigma_\lambda = \{x \in B : x_1 < \lambda\}, x^\lambda = (2\lambda - x_1,\ x_2, \ldots, x_n)$ $x^\lambda$ は、$x$ の平面 $T_\lambda$ に関する鏡映である。関数 $u$ に対し、$\Sigma_\lambda$ 上の関数 $w_\lambda$ を、次で定める。 $w_\lambda(x) = u(x^\lambda) - u(x)$)
  - Example 5.4-3 (円板での具体例：$n = 2$、$B$ を単位円板、$u(x) = 1 - |x|^2$（$-\Delta u = 4$、$u > 0$、$u = 0$ on $\partial B$）とする。$x_1 < \lambda < 0$ のとき、$x^\lambda = (2\lambda - x_1, x_2)$ で、次が成り立つ。 $w_\lambda(x) = |x|^2 - |x^\lambda|^2 = x_1^2 - (2\lambda - x_1)^2 = 4\lambda(x_1 - \lambda)$ $\lambda < 0$、$x_1 - \lambda < 0$ から $w_\lambda > 0$（$\Sigma_\lambda$ 内）で、$T_\lambda$ 上で $w_\lambda = 0$ である。$T_\lambda$ での外向き法線は $e_1$ で、$\partial w_\lambda/\partial x_1 = 4\lambda < 0$ である。たとえば、$\lambda = -\tfrac12$ では、$w_\lambda(x) = -2(x_1 + \tfrac12) > 0$（$x_1 < -\tfrac12$）で、法線微分は $-2$ である)
  - Theorem 5.4-2 (ガイダス＝ニ＝ニーレンバーグの定理：$n \ge 2$、$B$ を単位球、$f: \mathbb{R} \to \mathbb{R}$ をリプシッツ連続とし、$u \in C^2(B) \cap C(\bar B)$ が次を満たすとする。 $-\Delta u = f(u) \quad (B \text{ 内}), \qquad u > 0 \quad (B \text{ 内}), \qquad u = 0 \quad (\partial B \text{ 上})$ このとき、$u$ は球対称（$u(x) = \phi(|x|)$）で、$\phi'(r) < 0$（$0 < r < 1$）である)
  - Proof ($L$ を $f$ のリプシッツ定数とする)
  - Example 5.4-4 (3 次元の球での第 1 固有関数：$n = 3$、$f(u) = \pi^2u$（リプシッツ定数 $\pi^2$）とし、$u(x) = \dfrac{\sin(\pi|x|)}{|x|}$ とする。$r = |x|$ とすると、$ru = \sin\pi r$ で、球対称な関数の式 $\Delta u = \dfrac1r(ru)''$ から、$\Delta u = -\pi^2\dfrac{\sin\pi r}{r} = -\pi^2u$ である。$u > 0$（$0 < r < 1$）、$u(0) = \pi$、$u(1) = 0$ で、Theorem 5.4-2 の仮定を満たす。定理の結論の通り、$u$ は球対称で、$u'(r) = \dfrac{\pi r\cos\pi r - \sin\pi r}{r^2}$ は、$0 < r < \tfrac12$ では $\tan\pi r > \pi r$ から、$r \ge \tfrac12$ では $\cos\pi r \le 0$ から、負である。数値では、$u(0) = \pi \approx 3.1416$、$u(\tfrac12) = 2$、$u(0.9) \approx 0.3434$ と単調に減少し、$u'(\tfrac12) = -4$、$u'(0.9) \approx -3.701$ である)
  - Remark (球以外の領域と、方法の広がり：Theorem 5.4-2 で、球という仮定は本質的です。環状領域（球から小さな球を取り除いたもの）では、正の解が球対称でないものも存在することが知られています。移動平面法は、鏡映が領域の内側に入る領域（球など）で働きます)

---

## Chapter 6: 非線形発展方程式の枠組み
**テーマ:** 半群と弱解の理論による非線形発展方程式の取り扱い

### §6.1 非線形半群と単調作用素
**内容:** 縮小半群、クランドール＝リゲットの生成定理

- **1. 単調作用素とその分解**
  - Definition 6.1-1 (極大単調作用素：$H$ を実ヒルベルト空間、$A: D(A) \to H$ を、定義域 $D(A) \subset H$ をもつ作用素とする。すべての $x, y \in D(A)$ で、次が成り立つとき、$A$ を単調という。 $(Ax - Ay,\ x - y) \ge 0$ さらに、すべての $\lambda > 0$ で $I + \lambda A$ の値域が $H$ 全体であるとき、$A$ を極大単調という)
  - Example 6.1-1 (実数直線上の $A(x) = x^3$：$H = \mathbb{R}$、$D(A) = \mathbb{R}$、$A(x) = x^3$ とする。$x \mapsto x^3$ は増加関数なので、$(Ax - Ay)(x - y) \ge 0$ で単調である。$\lambda > 0$ について、$x \mapsto x + \lambda x^3$ は、狭義増加、連続で、値域が $\mathbb{R}$ 全体なので、$A$ は極大単調である。たとえば、$\lambda = 1$ で、方程式 $x + x^3 = 2$ の解は $x = 1$ である。したがって、$(I + A)^{-1}(2) = 1$ である)
  - Lemma 6.1-1 (ヨシダ近似：$A$ を極大単調作用素とし、$\lambda > 0$ について、レゾルベント $J_\lambda = (I + \lambda A)^{-1}: H \to D(A)$ と、ヨシダ近似 $A_\lambda = \dfrac{I - J_\lambda}{\lambda}$ を定める。このとき、次が成り立つ。 (1) $\|J_\lambda x - J_\lambda y\| \le \|x - y\|$（$x, y \in H$）。 (2) $A_\lambda x = A(J_\lambda x)$。$A_\lambda$ は単調で、$\|A_\lambda x - A_\lambda y\| \le \dfrac2\lambda\|x - y\|$ を満たす。 (3) $x \in D(A)$ ならば、$\|A_\lambda x\| \le \|Ax\|$ で、$J_\lambda x \to x$（$\lambda \to 0$）である)
  - Proof ((1) $x = J_\lambda x + \lambda A(J_\lambda x)$ と書けるので、$(x - y, J_\lambda x - J_\lambda y) = \|J_\lambda x - J_\lambda y\|^2 + \lambda\bigl(A(J_\lambda x) - A(J_\lambda y),\ J_\lambda x - J_\lambda y\bigr) \ge \|J_\lambda x - J_\lambda y\|^2$ である)
  - Lemma 6.1-2 (グラフの閉性：$A$ を極大単調作用素とし、$x_n \in D(A)$、$x_n \to x$（強収束）、$Ax_n \rightharpoonup y$（弱収束）とする。このとき、$x \in D(A)$ で、$Ax = y$ である)
  - Proof ($z \in D(A)$ について、$(Ax_n - Az, x_n - z) \ge 0$ で、$n \to \infty$ とすると、$(y - Az, x - z) \ge 0$ である。極大性により、$z + Az = x + y$ を満たす $z \in D(A)$ が存在する)

- **2. 単調作用素の生成する発展**
  - Theorem 6.1-1 (単調作用素の生成する発展：$A$ を極大単調作用素とし、$u_0 \in D(A)$ とする。このとき、次を満たす $u: [0, \infty) \to H$ がただ 1 つ存在する。 $u' + Au = 0 \ (\text{ほとんどすべての } t), \qquad u(0) = u_0, \qquad u(t) \in D(A)$ 解は、リプシッツ連続で、$\|u'(t)\| \le \|Au_0\|$ である。さらに、$u_0, v_0 \in D(A)$ に対応する 2 つの解 $u, v$ について、次が成り立つ（縮小性）。 $\|u(t) - v(t)\| \le \|u_0 - v_0\|$)
  - Proof ((近似問題) $\lambda > 0$ について、$A_\lambda$ はリプシッツ連続なので、$u_\lambda' + A_\lambda u_\lambda = 0$、$u_\lambda(0) = u_0$ は、ピカールの逐次近似で、$[0, \infty)$ 上に、ただ 1 つの解 $u_\lambda$ をもつ)
  - Example 6.1-2 (3 次の非線形項：$H = \mathbb{R}$、$A(x) = x^3$（Example 6.1-1）の方程式 $u' = -u^3$ の解は、$u(t) = (u_0^{-2} + 2t)^{-1/2}$ である。$u_0 = 1$ では $u(t) = (1 + 2t)^{-1/2}$ で、$u(\tfrac12) \approx 0.7071$、$u(1) \approx 0.5774$ である。もう 1 つの初期値 $v_0 = 2$ では、$v(t) = (\tfrac14 + 2t)^{-1/2}$ で、$v(1) \approx 0.6667$ である。縮小性 $|u(1) - v(1)| \approx 0.0893 \le |u_0 - v_0| = 1$ が確かめられる。また、$|u'(0)| = |-u_0^3| = 1 = \|Au_0\|$ で、$\|u'(t)\| \le \|Au_0\|$ が等号になる（$u'(t) = -u(t)^3$ は、$t$ とともに小さくなる）)
  - Example 6.1-3 (熱方程式：$H = L^2(0, 1)$、$D(A) = H^2(0, 1) \cap H_0^1(0, 1)$、$Au = -u''$ とする。部分積分から $(Au - Av, u - v) = \|(u - v)'\|^2 \ge 0$ で単調である。$\lambda > 0$ について、$(I + \lambda A)u = f$、すなわち $-\lambda u'' + u = f$、$u(0) = u(1) = 0$ は、ラックス＝ミルグラムの定理（5-2 偏微分方程式の Theorem 2.2-1）と楕円型の正則性から、$H^2 \cap H_0^1$ の解をもつので、$A$ は極大単調である。$u_0 = \sin\pi x$ のとき、Theorem 6.1-1 の解は $u(t) = e^{-\pi^2t}\sin\pi x$ で、$u(0.1) = e^{-0.987}\sin\pi x \approx 0.3727\sin\pi x$、$u(0.2) \approx 0.1389\sin\pi x$ である。$\|u(t)\|_{L^2}$ は、$t$ とともに単調に減少し、縮小性が成り立つ)
  - Remark (クランドール＝リゲットの定理と非線形の拡散方程式：上では、ヒルベルト空間、単一値の作用素、初期値が $D(A)$ にある場合を扱いました。一般のバナッハ空間で、集合値のm-増分作用素（accretive operator）に対して、クランドール＝リゲットの定理は、次の指数公式を示します)

### §6.2 ガレルキン法とコンパクト性の方法
**内容:** 非線形放物型方程式の弱解の存在

- **1. 弱解の定義**
  - Definition 6.2-1 (弱解：$V = H_0^1(\Omega)$、$H = L^2(\Omega)$、$V^* = H^{-1}(\Omega)$（$V$ の双対空間）とし、$T > 0$、$u_0 \in H$ とする。$u \in L^2(0, T; V)$ で、$u_t \in L^2(0, T; V^*)$ のものが、次を満たすとき、$u$ を、初期値問題の弱解という。 $\langle u_t, v\rangle + (\nabla u, \nabla v) = (f(u), v) u(0) = u_0$ ただし、1 つ目の式は、すべての $v \in V$ と、ほとんどすべての $t$ について成り立つとする)
  - Example 6.2-1 (1 次元の弱解：$\Omega = (0, 1)$、$f(s) = |s|$（$|f(s)| \le 1 + |s|$）、$u_0 = \sqrt2\sin\pi x$ とする。$e_1 = \sqrt2\sin\pi x > 0$（$(0, 1)$ 上）と、$u(t) = g(t)e_1$（$g > 0$）について、$f(u) = g\,e_1$ で、$u_t - u_{xx} = (g' + \pi^2g)e_1$ なので、$g' = -(\pi^2 - 1)g$、$g(0) = 1$ とすれば、方程式が満たされる。したがって、$u(t) = e^{-(\pi^2 - 1)t}\sqrt2\sin\pi x$ で、$u(0.1) \approx 0.4118\,e_1$ である。この解は、古典解なので、すべての $v \in V$ に対して、部分積分を経て、$\langle u_t, v\rangle + (\nabla u, \nabla v) = (f(u), v)$ を満たし、弱解である)

- **2. コンパクト性の補題**
  - Lemma 6.2-1 (アウビン＝リオンスの補題：$\mathcal{F} \subset L^2(0, T; V)$ が有界で、$\{u_t : u \in \mathcal{F}\} \subset L^2(0, T; V^*)$ も有界ならば、$\mathcal{F}$ は、$L^2(0, T; H)$ で相対コンパクトである)
  - Proof (（概略）ベクトル値関数のコンパクト性についての、シモンの判定条件（コルモゴロフ＝リースの定理の拡張）を使う)

- **3. ガレルキン法による存在**
  - Theorem 6.2-1 (弱解の存在：$\Omega \subset \mathbb{R}^n$ を有界領域とし、$f: \mathbb{R} \to \mathbb{R}$ を連続で、$|f(s)| \le C(1 + |s|)$ を満たすとする。このとき、任意の $u_0 \in L^2(\Omega)$、$T > 0$ について、$u \in L^2(0, T; V) \cap C([0, T]; H)$ で、$u_t \in L^2(0, T; V^*)$ の弱解が存在する)
  - Proof ((近似問題) $-\Delta$ のディリクレ固有関数 $e_1, e_2, \ldots$ は、$H$ の正規直交基底で、$V$ の内積について直交する（逆作用素のコンパクト性と、4-1 関数解析のコンパクト自己共役作用素のスペクトル定理による）)
  - Example 6.2-2 (ガレルキン近似と評価：Example 6.2-1 の $f(s) = |s|$、$u_0 = e_1$ で、$m = 1$ のガレルキン近似を考える。$u_1 = g(t)e_1$ で、$(f(u_1), e_1) = |g|\int e_1^2 = |g|$ なので、$g' = -\pi^2g + |g|$、$g(0) = 1$ である。$g > 0$ では $g' = -(\pi^2 - 1)g$ で、$g(t) = e^{-(\pi^2 - 1)t}$ である。この解は、$m \ge 2$ でも、$u_m = u_1$（他の係数は $0$）として、近似問題の解になる。したがって、評価 1 は、$\tfrac12\dfrac{d}{dt}g^2 = -(\pi^2 - 1)g^2$ で、$\|u_m(t)\|^2 = e^{-2(\pi^2 - 1)t}$、$\displaystyle \int_0^T\|\nabla u_m\|^2dt = \pi^2\int_0^Te^{-2(\pi^2 - 1)t}dt$ となる。$T = 1$ では、後者は $\dfrac{\pi^2}{2(\pi^2 - 1)}(1 - e^{-2(\pi^2 - 1)}) \approx 0.5564$ で、評価 1 の左辺を満たす)
  - Remark (評価と、より一般の非線形項：Theorem 6.2-1 の線形増大の条件を弱めると、評価 1 の右辺 $(f(u_m), u_m)$ の扱いが難しくなります)

### §6.3 エネルギー法と大域解の存在
**内容:** 保存則・散逸則による解の延長

- **1. 局所解と延長原理**
  - Theorem 6.3-1 (局所存在と延長原理：$X$ をバナッハ空間とし、$G: X \to X$ が、局所リプシッツ連続（任意の有界集合上でリプシッツ連続）とする。このとき、任意の $u_0 \in X$ に対し、次を満たす最大存在時間 $T^* \in (0, \infty]$ と、$u \in C^1([0, T^*); X)$ が、ただ 1 つ存在する。 $u'(t) = G(u(t)), \qquad u(0) = u_0$ さらに、$T^* < \infty$ ならば、$\displaystyle\sup_{0 \le t < T^*}\|u(t)\| = \infty$ である)
  - Proof ((局所解) $R = \|u_0\| + 1$ とし、$B_R$ 上の $G$ のリプシッツ定数を $\ell$、$\displaystyle \sup_{B_R}\|G\| = M$ とする（局所リプシッツ連続な関数は、有界集合上で有界）)
  - Example 6.3-1 (爆発する場合と、しない場合：$X = \mathbb{R}$、$G(u) = u^2$ は、局所リプシッツ連続である。$u_0 = 1$ のとき、$u(t) = 1/(1 - t)$ で、$T^* = 1$ で、$t \to 1$ のとき $u(t) \to \infty$ である。たとえば、$u(\tfrac12) = 2$、$u(0.9) = 10$、$u(0.99) = 100$ である。一方、$G(u) = -u^3$ では、$u(t) = (u_0^{-2} + 2t)^{-1/2}$ は、すべての $t \ge 0$ で存在し、$|u(t)| \le |u_0|$ なので、延長原理により $T^* = \infty$ である)

- **2. 保存則・散逸則と大域解**
  - Theorem 6.3-2 (エネルギーによる大域存在：$G$ を Theorem 6.3-1 の通りとする。連続関数 $E: X \to \mathbb{R}$ が、次の 2 条件を満たすとする。 (1) 散逸性: 解 $u$ について、$t \mapsto E(u(t))$ は非増加である（とくに、保存されるときも含む）。 (2) 強圧性: 任意の $c \in \mathbb{R}$ について、$\{v \in X : E(v) \le c\}$ は有界である。このとき、任意の $u_0$ に対し、解は大域的に存在する（$T^* = \infty$）)
  - Proof ($c = E(u_0)$ とおく。(1) から、すべての $t < T^*$ で $E(u(t)) \le c$ で、(2) から、$\|u(t)\| \le R(c) := \sup\{\|v\| : E(v) \le c\} < \infty$ である)
  - Example 6.3-2 (保存則: 非線形振動子：$u'' + u + u^3 = 0$ を、$X = \mathbb{R}^2$ の 1 階の系 $(x, y)' = (y, -x - x^3)$ に書き直す（$G$ は多項式で、局所リプシッツ連続）。エネルギー $E(x, y) = \tfrac12y^2 + \tfrac12x^2 + \tfrac14x^4$ は、$\dfrac{d}{dt}E = y(-x - x^3) + (x + x^3)y = 0$ で保存され、$E \to \infty$ $(|(x, y)| \to \infty)$ なので強圧的である。Theorem 6.3-2 により、解は大域的である。 $x(0) = 1$、$y(0) = 0$ のとき、$E = \tfrac12 + \tfrac14 = \tfrac34$ である。$\tfrac12x^2 + \tfrac14x^4 \le \tfrac34$ は、$x^4 + 2x^2 - 3 = (x^2 - 1)(x^2 + 3) \le 0$、すなわち $|x| \le 1$ と同値で、解は、$|x(t)| \le 1$ の範囲で振動する)
  - Example 6.3-3 (保存則があっても爆発する場合：$u'' = 2u^3$ を、$(x, y)' = (y, 2x^3)$ に書き直すと、$E = \tfrac12y^2 - \tfrac12x^4$ が保存される。しかし、$E$ は強圧的でなく（$y = x^2$ 上で $E = 0$）、Theorem 6.3-2 は使えない。実際、$u(0) = 1$、$u'(0) = 1$ の解は $u(t) = 1/(1 - t)$（$u'' = 2/(1 - t)^3 = 2u^3$、$E = 0$）で、$t = 1$ で爆発する)
  - Proposition 6.3-1 (勾配流の大域存在と収束：$\Phi: \mathbb{R}^n \to \mathbb{R}$ を $C^1$ 級で、$\nabla\Phi$ が局所リプシッツ連続、かつ強圧的（$\Phi(v) \to \infty$、$|v| \to \infty$）とする。$u' = -\nabla\Phi(u)$、$u(0) = u_0$ の解は、大域的に存在し、次が成り立つ。 $\Phi(u(t)) + \int_0^t|u'(s)|^2ds = \Phi(u_0)$ さらに、$\displaystyle\int_0^\infty|u'|^2ds < \infty$ で、$\nabla\Phi(u(t)) \to 0$（$t \to \infty$）である。とくに、$u(t)$ の集積点は、すべて $\Phi$ の臨界点である)
  - Proof ($\dfrac{d}{dt}\Phi(u) = \nabla\Phi(u)\cdot u' = -|u'|^2$ から、エネルギー等式が従う。$\Phi$ は強圧的なので、$\Phi$ を $E$ として Theorem 6.3-2 を使うと、解は大域的である)
  - Example 6.3-4 (二重井戸型の勾配流：$\Phi(x, y) = \tfrac14(x^2 - 1)^2 + \tfrac12y^2$ とすると、勾配流は $x' = -x(x^2 - 1)$、$y' = -y$ である。$(x(0), y(0)) = (2, 0)$ では、$y \equiv 0$ で、$x(t) = \bigl(1 - \tfrac34e^{-2t}\bigr)^{-1/2}$ である。$x(1) \approx 1.0550$、$x(2) \approx 1.0069$ で、$x(t) \to 1$ で、極限 $(1, 0)$ は $\Phi$ の臨界点（最小点）である。エネルギーは、$\Phi(x(1), 0) \approx 3.19 \times 10^{-3}$、$\Phi(x(2), 0) \approx 4.85 \times 10^{-5}$ と減少する。エネルギー等式の確認として、$\Phi(2, 0) = \tfrac14(4 - 1)^2 = 2.25$、$\Phi(1, 0) = 0$ から、$\displaystyle \int_0^\infty|u'|^2dt = 2.25$ で、数値積分でも $2.2500$ である)
  - Remark (偏微分方程式への応用と限界：偏微分方程式では、$G$ が非有界作用素（$-\Delta$ を含む）になるので、Theorem 6.3-1 の代わりに、半群（§6.1）またはガレルキン法（§6.2）で局所解をつくります。エネルギーによる大域存在の議論は、同じ形で使えます)

### §6.4 凹性法による解の爆発
**内容:** レヴァインの凹性法、ポテンシャル井戸と、爆発・大域存在の二分法

- **1. 凹性法の補題**
  - Theorem 6.4-1 (レヴァインの補題：$\alpha > 0$ とし、$\Phi \in C^2[0, T)$ が、$\Phi > 0$、$\Phi'(0) > 0$ と、次を満たすとする。 $\Phi\Phi'' - (1 + \alpha)(\Phi')^2 \ge 0 \quad (0 \le t < T)$ このとき、$T \le \dfrac{\Phi(0)}{\alpha\Phi'(0)}$ である)
  - Proof ($\Psi = \Phi^{-\alpha}$ とおくと、$\Psi' = -\alpha\Phi^{-\alpha-1}\Phi'$、$\Psi'' = -\alpha\Phi^{-\alpha-2}\bigl(\Phi\Phi'' - (1 + \alpha)\Phi'^2\bigr) \le 0$ である)
  - Example 6.4-1 (等号の場合：$\alpha = 1$、$\Phi(t) = 1/(1 - t)$（$0 \le t < 1$）とする。$\Phi' = (1 - t)^{-2}$、$\Phi'' = 2(1 - t)^{-3}$ なので、$\Phi\Phi'' = 2(1 - t)^{-4}$、$(1 + \alpha)\Phi'^2 = 2(1 - t)^{-4}$ で、補題の不等式は等号で成り立つ。$\Phi(0) = 1$、$\Phi'(0) = 1$ なので、補題の評価は $T \le 1$ で、実際に、$\Phi$ は $t = 1$ で発散するので、評価は最良である)

- **2. ポテンシャル井戸**
  - Definition 6.4-1 (エネルギーとポテンシャル井戸：$v \in H_0^1(\Omega)$ について、次のようにおく。 $E(v) = \tfrac12\|\nabla v\|_2^2 - \tfrac1{p+1}\|v\|_{p+1}^{p+1}, I(v) = \|\nabla v\|_2^2 - \|v\|_{p+1}^{p+1}$ ソボレフ不等式 $\|v\|_{p+1} \le C_*\|\nabla v\|_2$（$v \in H_0^1$）の定数 $C_*$ をとり、次のようにおく。 $r_* = C_*^{-(p+1)/(p-1)}, \qquad d_* = \frac{p - 1}{2(p + 1)}\,r_*^2$ $E(v) < d_*$ かつ $\|\nabla v\|_2 < r_*$ を満たす $v$ の集合をポテンシャル井戸という)
  - Example 6.4-2 (1 次元、$p = 3$：$\Omega = (0, 1)$、$p = 3$ とする。$v \in H_0^1(0, 1)$ について、$\displaystyle v(x) = \int_0^xv' = -\int_x^1v'$ から $\displaystyle 2|v(x)| \le \int_0^1|v'| \le \|v'\|_2$ で、$\|v\|_\infty \le \tfrac12\|v'\|_2$ である。ポアンカレの不等式 $\|v\|_2^2 \le \|v'\|_2^2/\pi^2$ と合わせると、次が成り立つ。 $\|v\|_4^4 \le \|v\|_\infty^2\|v\|_2^2 \le \frac14\|v'\|_2^2\cdot\frac{\|v'\|_2^2}{\pi^2} = \frac{\|v'\|_2^4}{4\pi^2}$ したがって、$C_* = (4\pi^2)^{-1/4}$ をとれる。$(p + 1)/(p - 1) = 2$ なので、$r_* = C_*^{-2} = 2\pi \approx 6.283$、$d_* = \tfrac{2}{8}\cdot4\pi^2 = \pi^2 \approx 9.870$ である)
  - Lemma 6.4-1 (井戸の不変性：強解 $u$ について、次が成り立つ。 (1) $\dfrac12\dfrac{d}{dt}\|u\|_2^2 = -I(u)$、$\dfrac{d}{dt}E(u) = -\|u_t\|_2^2$ である。 (2) $E(u_0) < d_*$ とする。$\|\nabla u_0\| < r_*$ ならば、すべての $t$ で $\|\nabla u(t)\| < r_*$ である。$\|\nabla u_0\| > r_*$ ならば、すべての $t$ で $\|\nabla u(t)\| > r_*$ である)
  - Proof ((1) 方程式に $u$ をかけて積分すると、$(u, u_t) = -\|\nabla u\|^2 + \|u\|_{p+1}^{p+1} = -I(u)$ である)

- **3. 井戸の外側での爆発**
  - Theorem 6.4-2 (爆発：$u$ を、$[0, T)$ 上の強解とし、$E(u_0) < d_*$、$\|\nabla u_0\| > r_*$ とする。$a_0 = \|u_0\|^2$、$\Delta = d_* - E(u_0) > 0$ とおくと、次が成り立つ。 $T \le \frac{4p\,a_0}{(p - 1)^2(p + 1)\,\Delta}$ とくに、強解は、有限時間で存在しなくなる（爆発する）)
  - Proof ($a(t) = \|u(t)\|^2$、$\displaystyle b(t) = \int_0^t\|u_s\|^2ds$ とおく。Lemma 6.4-1 により、$\|\nabla u(t)\| > r_*$ と $E(u(t)) = E(u_0) - b(t)$ が成り立つ)
  - Example 6.4-3 (1 次元の数値例：$\Omega = (0, 1)$、$p = 3$ とし（$r_* = 2\pi$、$d_* = \pi^2$、Example 6.4-2）、$u_0 = A\sin\pi x$ とする。$a_0 = A^2/2$、$\|u_0'\|^2 = A^2\pi^2/2$、$\|u_0\|_4^4 = 3A^4/8$ で、$E(u_0) = A^2\pi^2/4 - 3A^4/32$ である。 $A = 6$ では、$a_0 = 18$、$\|u_0'\|^2 = 18\pi^2 \approx 177.7 > r_*^2 = 4\pi^2 \approx 39.5$、$E(u_0) \approx -32.67$ で、$\Delta \approx 42.54$ である。定理の評価は $T \le \dfrac{12\cdot18}{4\cdot4\cdot42.54} \approx 0.317$ である。200 分割の差分法（半陰的スキーム）で計算すると、最大値は $t \approx 0.0184$ で $10^4$ を超えた。 $A = 5$ では、$E(u_0) \approx 3.09 > 0$ だが $< d_* = \pi^2$ で、$\|u_0'\|^2 = 12.5\pi^2 \approx 123.4 > 39.5$ なので、井戸の外側である。$a_0 = 12.5$、$\Delta \approx 6.778$ から、評価は $T \le \dfrac{12\cdot12.5}{16\cdot6.778} \approx 1.383$ で、差分法では、$t \approx 0.031$ で最大値が $10^4$ を超えた)
  - Remark (凹性法の意味と、条件の位置づけ：Theorem 6.4-2 の評価は、爆発時間の上からの評価で、実際の爆発時間は、Example 6.4-3 の通り、これよりかなり早いことが多いです)
