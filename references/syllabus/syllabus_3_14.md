# 3-14: 微分幾何I

**前提科目:** 3-1（ベクトル解析）、3-11（多重線形代数学I）

## Chapter 1: 曲線の微分幾何
**テーマ:** 空間曲線の曲がり方と捻れ方の定量化、大域的性質

### §1.1 正則曲線と弧長パラメータ
**内容:** 正則曲線の定義と弧長による再パラメータ化

- **1. 正則曲線と接ベクトル**
  - Definition 1.1-1 (正則曲線：開区間 $I \subset \mathbb{R}$ から $\mathbb{R}^3$ への $C^\infty$ 級写像 $\alpha : I \to \mathbb{R}^3$ を、パラメータ付き曲線（parametrized curve）という)
  - Example 1.1-1 (正則曲線とそうでない曲線：$a > 0$、$b \in \mathbb{R}$ に対し、常螺旋（circular helix） $\alpha(t) = (a\cos t,\ a\sin t,\ bt)$ を考える)
  - Definition 1.1-2 (速度・速さ・接線：正則曲線 $\alpha : I \to \mathbb{R}^3$ に対し、$\alpha'(t)$ を点 $\alpha(t)$ での速度ベクトル（velocity vector）または接ベクトル（tangent vector）、$|\alpha'(t)|$ を速さ（speed）という)
  - Example 1.1-2 (常螺旋の速さと接線：Example 1.1-1 の常螺旋 $\alpha$ の速さは、すべての $t$ で $\sqrt{a^2 + b^2}$ で一定である)

- **2. 弧長パラメータ**
  - Definition 1.1-3 (弧長：正則曲線 $\alpha : I \to \mathbb{R}^3$ と、基準点 $t_0 \in I$ に対し、 $s(t) = \int_{t_0}^{t} |\alpha'(u)|\,du$ を、$t_0$ から $t$ までの弧長（arc length）という)
  - Example 1.1-3 (弧長の計算：常螺旋では $|\alpha'(u)| = \sqrt{a^2 + b^2}$ であるから、$t_0 = 0$ として、 $s(t) = \sqrt{a^2 + b^2}\; t$ である)
  - Theorem 1.1-1 (弧長パラメータの存在：正則曲線 $\alpha : I \to \mathbb{R}^3$ に対し、弧長 $s$ は $I$ から、ある開区間 $J$ への $C^\infty$ 級の全単射で、逆写像 $t = t(s)$ も $C^\infty$ 級である)
  - Proof ($|\alpha'(t)| = \sqrt{\langle \alpha'(t), \alpha'(t) \rangle}$ は、根号の中が正であるから $C^\infty$ 級である。したがって $s$ は $C^\infty$ 級で、$s'(t) = |\alpha'(t)| > 0$ である)
  - Example 1.1-4 (弧長パラメータ表示：常螺旋では、$c = \sqrt{a^2 + b^2}$ として $s = ct$ であるから、 $\beta(s) = \Bigl(a\cos\frac{s}{c},\ a\sin\frac{s}{c},\ \frac{bs}{c}\Bigr)$ で、$|\beta'(s)|^2 = (a^2 + b^2)/c^2 = 1$ である)
  - Proposition 1.1-1 (長さのパラメータ変換不変性：$\alpha : I \to \mathbb{R}^3$ を正則曲線、$\varphi : J \to I$ を、$\varphi'(\tau) \ne 0$ を満たす $C^\infty$ 級の全単射とする)
  - Proof (合成関数の微分により $\tilde{\alpha}'(\tau) = \alpha'(\varphi(\tau))\,\varphi'(\tau) \ne 0$ であるから、$\tilde{\alpha}$ は正則である)
  - Example 1.1-5 (速さを変えた円周：円 $\alpha(t) = (\cos t, \sin t, 0)$（$0)
  - Remark (弧長パラメータと物理的な意味：弧長パラメータ表示は、曲線の上を、一定の速さ 1 で動く点の運動に対応します)

### §1.2 曲率と主法線ベクトル
**内容:** 接ベクトルとその変化率である曲率・主法線ベクトルの定義

- **1. 単位接ベクトルと曲率**
  - Definition 1.2-1 (単位接ベクトルと曲率：弧長パラメータ付き曲線 $\alpha(s)$ に対し、$T(s) = \alpha'(s)$ を単位接ベクトル（unit tangent vector）という。 $\kappa(s) = |T'(s)| = |\alpha''(s)|$ を、$\alpha$ の点 $\alpha(s)$ での曲率（curvature）という)
  - Example 1.2-1 (円と直線の曲率：半径 $r$ の円の弧長パラメータ表示 $\alpha(s) = (r\cos(s/r),\ r\sin(s/r),\ 0)$ について、 $T(s) = \Bigl(-\sin\frac{s}{r},\ \cos\frac{s}{r},\ 0\Bigr), T'(s) = \Bigl(-\frac{1}{r}\cos\frac{s}{r},\ -\frac{1}{r}\sin\frac{s}{r},\ 0\Bigr)$ であるから、$\kappa(s) = |T'(s)| = 1/r$ である)
  - Proposition 1.2-1 ($T'$ は $T$ に直交する：弧長パラメータ付き曲線で、すべての $s$ について次が成り立つ)
  - Proof ($|T(s)| = 1$ であるから、$\langle T, T \rangle = 1$ である)
  - Example 1.2-2 (常螺旋の曲率：常螺旋の弧長パラメータ表示 $\alpha(s) = (a\cos(s/c),\ a\sin(s/c),\ bs/c)$（$c = \sqrt{a^2 + b^2}$）について、 $T(s) = \frac{1}{c}\Bigl(-a\sin\frac{s}{c},\ a\cos\frac{s}{c},\ b\Bigr), T'(s) = -\frac{a}{c^2}\Bigl(\cos\frac{s}{c},\ \sin\frac{s}{c},\ 0\Bigr)$ であるから、$\langle T, T' \rangle = 0$ が確かめられ、曲率は $\kappa = a/c^2 = a/(a^2 + b^2)$ で一定である)
  - Proposition 1.2-2 (曲率 0 の曲線：弧長パラメータ付き曲線 $\alpha : I \to \mathbb{R}^3$ について、すべての $s$ で $\kappa(s) = 0$ であることは、$\alpha$ が直線の一部であることと同値である)
  - Proof ($\kappa = 0$ ならば、$T' = \alpha'' = 0$ であるから、$T = v$ は定ベクトルで、$|v| = 1$ である。積分して $\alpha(s) = \alpha(s_0) + (s - s_0)v$ を得るから、$\alpha$ は直線の一部である)

- **2. 主法線ベクトルと一般のパラメータでの曲率**
  - Definition 1.2-2 (主法線ベクトル：弧長パラメータ付き曲線 $\alpha$ の点で $\kappa(s) > 0$ のとき、 $N(s) = \frac{T'(s)}{\kappa(s)}$ を、主法線ベクトル（principal normal vector）という。$N(s)$ は単位ベクトルで、$T'(s) = \kappa(s)N(s)$ を満たす)
  - Example 1.2-3 (円と常螺旋の主法線ベクトル：Example 1.2-1 の円では、$N(s) = rT'(s) = (-\cos(s/r),\ -\sin(s/r),\ 0)$ で、これは位置ベクトル $\alpha(s)$ の逆向き、つまり中心に向かう方向である)
  - Theorem 1.2-1 (一般のパラメータでの曲率の公式：正則曲線 $\alpha(t)$ の曲率は、次で与えられる)
  - Proof ($v(t) = |\alpha'(t)|$ とおく。弧長パラメータ表示 $\beta(s) = \alpha(t(s))$ の単位接ベクトルは、$T = \alpha'/v$ で、$t'(s) = 1/v$ である)
  - Example 1.2-4 (放物線の曲率：放物線 $\alpha(t) = (t, t^2, 0)$ では、$\alpha' = (1, 2t, 0)$、$\alpha'' = (0, 2, 0)$ で、$\alpha' \times \alpha'' = (0, 0, 2)$ である)
  - Remark (曲率が 0 になる点と平面曲線の符号つき曲率：曲率が 0 になる点では $T' = 0$ で、主法線ベクトルは定義できません。本章では、特に断らない限り、$\kappa > 0$ である曲線を扱います)

### §1.3 捩率と従法線ベクトル
**内容:** 外積で定まる従法線ベクトルと捩率の幾何学的意味

- **1. 従法線ベクトル**
  - Definition 1.3-1 (従法線ベクトル：弧長パラメータ付き曲線 $\alpha(s)$（$\kappa > 0$）に対し、 $B(s) = T(s) \times N(s)$ を、従法線ベクトル（binormal vector）という。3 つ組 $\{T, N, B\}$ を、フルネ標構（Frenet frame）という)
  - Example 1.3-1 (常螺旋の従法線ベクトル：常螺旋（$c = \sqrt{a^2 + b^2}$）では、Example 1.2-2 と Example 1.2-3 より、 $T = \frac{1}{c}\Bigl(-a\sin\frac{s}{c},\ a\cos\frac{s}{c},\ b\Bigr), N = \Bigl(-\cos\frac{s}{c},\ -\sin\frac{s}{c},\ 0\Bigr)$ である)
  - Proposition 1.3-1 (フルネ標構は正規直交基底：各点で、$\{T, N, B\}$ は $\mathbb{R}^3$ の正規直交基底で、次を満たす（右手系である）)
  - Proof ($|T| = |N| = 1$ で、Proposition 1.2-1 により $T \perp N$ である。したがって、外積の大きさは $|B| = |T||N|\sin(\pi/2) = 1$ で、外積の性質により $B$ は $T, N$ の両方に直交する)

- **2. 捩率の定義と幾何学的意味**
  - Proposition 1.3-2 ($B'$ は $N$ に平行：弧長パラメータ付き曲線（$\kappa > 0$）で、$B'(s)$ は $N(s)$ のスカラー倍である)
  - Proof ($|B| = 1$ を微分して $\langle B', B \rangle = 0$ を得る（Proposition 1.2-1 と同様）)
  - Definition 1.3-2 (捩率：弧長パラメータ付き曲線（$\kappa > 0$）に対し、 $B'(s) = -\tau(s)\,N(s)$ を満たす実数値関数 $\tau(s)$ を、捩率（torsion）という。すなわち $\tau = -\langle B', N \rangle$ である)
  - Example 1.3-2 (常螺旋の捩率：Example 1.3-1 の $B$ を微分すると、 $B'(s) = \frac{b}{c^2}\Bigl(\cos\frac{s}{c},\ \sin\frac{s}{c},\ 0\Bigr) = -\frac{b}{c^2}\,N(s)$ であるから、$\tau = b/c^2 = b/(a^2 + b^2)$ で一定である)
  - Proposition 1.3-3 (捩率の公式：弧長パラメータ付き曲線（$\kappa > 0$）の捩率は、次で与えられる)
  - Proof ($B' = T' \times N + T \times N' = \kappa N \times N + T \times N' = T \times N'$ である)
  - Example 1.3-3 (公式による捩率の計算：常螺旋の弧長パラメータ表示では、$\alpha' = T$、$\alpha'' = -\dfrac{a}{c^2}(\cos\tfrac{s}{c}, \sin\tfrac{s}{c}, 0)$、$\alpha''' = \dfrac{a}{c^3}(\sin\tfrac{s}{c}, -\cos\tfrac{s}{c}, 0)$ である)
  - Proposition 1.3-4 (平面曲線の特徴づけ：弧長パラメータ付き曲線（$\kappa > 0$）について、$\tau \equiv 0$ であることは、$\alpha$ が、ある平面に含まれることと同値である)
  - Proof ($\tau \equiv 0$ ならば、$B' = 0$ で、$B$ は定ベクトルである)
  - Example 1.3-4 (平面曲線と空間曲線の判別：円（$\kappa = 1/r$、$\tau = 0$）は平面曲線で、従法線ベクトルは $B = (0, 0, 1)$ と一定である。一方、常螺旋は、$b \ne 0$ のとき $\tau = b/c^2 \ne 0$ であるから、どの平面にも含まれない空間曲線である)
  - Remark (捩率の符号と右手系・左手系：捩率の符号は、曲線の巻き方向（右巻きか左巻きか）を表します。常螺旋で $b$ の符号を変えると巻き方向が逆になり、捩率の符号が変わります)

### §1.4 フルネ＝セレの公式
**内容:** フレームの微小変化を曲率・捩率で記述する公式

- **1. フルネ＝セレの公式**
  - Theorem 1.4-1 (フルネ＝セレの公式：弧長パラメータ付き曲線 $\alpha(s)$（$\kappa > 0$）について、次が成り立つ)
  - Proof (1 つ目は $\kappa$ の定義（Definition 1.2-2）、3 つ目は $\tau$ の定義（Definition 1.3-2）である。2 つ目を示す)
  - Example 1.4-1 (常螺旋でのフルネ＝セレの公式：常螺旋（$c = \sqrt{a^2 + b^2}$）では、$\kappa = a/c^2$、$\tau = b/c^2$ で、$N = (-\cos\tfrac{s}{c}, -\sin\tfrac{s}{c}, 0)$ である)
  - Proposition 1.4-1 (行列形式：フルネ＝セレの公式は、次のように書ける)
  - Proof (行列の積を成分ごとに計算すれば、Theorem 1.4-1 の 3 つの式が得られる。係数行列の転置は、成分 $(i, j)$ と $(j, i)$ を入れ替えたもので、これは各成分の符号を変えたものに等しい)
  - Example 1.4-2 (円の場合：半径 $r$ の円では $\kappa = 1/r$、$\tau = 0$ で、行列は $\begin{pmatrix} 0 & 1/r & 0 \\ -1/r & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ である。$B$ は定ベクトルで、$T, N$ は互いに回転しながら、平面内を動く)

- **2. 曲率・捩率の幾何学的意味：局所標準形**
  - Proposition 1.4-2 (曲線の局所標準形：弧長パラメータ付き曲線（$\kappa > 0$）の、$s = 0$ での曲率・捩率・フルネ標構を $\kappa, \tau, T, N, B$ とし、$\kappa' = \kappa'(0)$ とおく)
  - Proof (テイラーの定理により、$\alpha(s) - \alpha(0) = s\alpha' + \dfrac{s^2}{2}\alpha'' + \dfrac{s^3}{6}\alpha''' + o(s^3)$ である)
  - Example 1.4-3 (常螺旋の局所標準形：常螺旋は $\kappa' = 0$ であるから、$s = 0$ のまわりで、$N$ 方向に $\dfrac{a s^2}{2c^2}$、$B$ 方向に $\dfrac{ab\,s^3}{6c^4}$ だけずれる。$b = 0$（円）のときは $B$ 方向のずれが消え、曲線が平面に収まることと整合する)
  - Remark (フルネ＝セレの公式と回転運動：フルネ＝セレの公式は、フルネ標構が、曲線に沿って動くにつれ、剛体のように回転することを表しています)

### §1.5 曲線の基本定理
**内容:** 曲率と捩率による曲線の一意性定理

- **1. 剛体運動と不変量**
  - Definition 1.5-1 (剛体運動と合同：$A \in SO(3)$（$A^{\top}A = I$ かつ $\det A = 1$）と $v \in \mathbb{R}^3$ に対し、写像 $\Phi(x) = Ax + v$ を、剛体運動（rigid motion）という)
  - Example 1.5-1 (回転による合同：常螺旋 $\alpha(t) = (a\cos t, a\sin t, bt)$ を、$z$ 軸のまわりに角 $\theta$ だけ回転すると、$\beta(t) = (a\cos(t + \theta), a\sin(t + \theta), bt)$ を得る)
  - Proposition 1.5-1 (剛体運動に対する不変性：弧長パラメータ付き曲線 $\alpha(s)$（$\kappa > 0$）と剛体運動 $\Phi(x) = Ax + v$ に対し、$\beta = \Phi \circ \alpha$ も弧長パラメータ付きで、曲率と捩率は $\alpha$ のものに等しい)
  - Proof ($\beta' = A\alpha'$、$\beta'' = A\alpha''$、$\beta''' = A\alpha'''$ である。$A$ は直交行列であるから、$|\beta'| = |\alpha'| = 1$ で、$\beta$ も弧長パラメータ付きである)
  - Example 1.5-2 (不変量による区別：半径 $1$ の円（$\kappa = 1$、$\tau = 0$）と半径 $2$ の円（$\kappa = 1/2$、$\tau = 0$）は、曲率が異なる。Proposition 1.5-1 により、合同な曲線は同じ曲率をもつから、この 2 つの円は合同ではない)

- **2. 曲線の基本定理**
  - Theorem 1.5-1 (曲線の基本定理：区間 $I$ 上の滑らかな関数 $\kappa(s) > 0$ と $\tau(s)$ が与えられたとする。このとき、次が成り立つ)
  - Proof ($s_0 \in I$ を 1 つ固定する。$3 \times 3$ 行列 $F(s)$ を未知関数として、線形常微分方程式 $F'(s) = K(s)F(s), \qquad F(s_0) = I$ を考える。ここで $K$ は、Proposition 1.4-1 の反対称行列である)
  - Example 1.5-3 (定曲率・定捩率の曲線：$\kappa > 0$ と $\tau$ を定数とする)
  - Example 1.5-4 (平面曲線の場合：$\tau \equiv 0$ で $\kappa$ が定数 $k > 0$ の曲線は、半径 $1/k$ の円と合同である。実際、円は $\kappa = k$、$\tau = 0$ を満たし、一意性が適用できる)
  - Remark (基本定理の意味と曲面論との対比：基本定理は、曲線の形が、2 つの関数 $\kappa(s), \tau(s)$ という「内的な」データに完全に集約されることを述べています。曲率と捩率の組は、曲線の合同類の完全な不変量です)

### §1.6 平面閉曲線の大域的性質
**内容:** 回転指数、フェンヒェルの定理と四頂点定理

- **1. 回転指数**
  - Definition 1.6-1 (符号付き曲率と回転指数：平面曲線 $\alpha$ の単位接ベクトルを $T(s) = (\cos \theta(s), \sin \theta(s))$ と、連続な角度 $\theta$ で表す。$\kappa_s = \theta'$ を符号付き曲率（signed curvature）といい、閉曲線に対する次の整数を回転指数（回転数、rotation index）という。 $I = \frac{1}{2\pi} \int_0^L \kappa_s(s)\, ds = \frac{\theta(L) - \theta(0)}{2\pi}$)
  - Example 1.6-1 (円と8の字：半径 $r$ の円を反時計回りに回ると $\kappa_s = 1/r$、$L = 2\pi r$ なので $I = 1$ である。8の字形の曲線では、2つの輪で回る向きが逆になり、$I = 0$ となる)
  - Theorem 1.6-1 (回転指数定理：単純閉曲線の回転指数は $\pm 1$ である)
  - Proof (曲線上で $y$ 座標が最小の点を $s = 0$ とする。そこでは $T = (\pm 1, 0)$ で、$T = (1, 0)$ の場合を示す（逆向きは符号が変わる）。三角形 $\Delta = \{ 0 \leq s \leq t \leq L \}$ 上で、単位ベクトルに値をとる写像 $\psi$ を定める)

- **2. フェンヒェルの定理**
  - Theorem 1.6-2 (フェンヒェルの定理：空間の正則な閉曲線の曲率 $\kappa$ について、次が成り立つ。 $\int_0^L \kappa(s)\, ds \geq 2\pi$)
  - Proof (単位接ベクトル $T(s)$ は単位球面上の閉曲線で、その長さは $\int |T'| ds = \int \kappa\, ds$ である。また $\int_0^L T\, ds = \alpha(L) - \alpha(0) = 0$ なので、$T$ はどの開半球にも含まれない)
  - Example 1.6-2 (楕円の全曲率：楕円を反時計回りに回ると $\kappa_s > 0$ なので、全曲率は $\int \kappa_s\, ds = 2\pi I = 2\pi$ である。曲率を直接積分しなくても値がわかる)

- **3. 四頂点定理**
  - Definition 1.6-2 (頂点と卵形線：平面曲線で $\kappa_s'(s) = 0$ となる点を頂点（vertex）という。$\kappa_s > 0$ である単純閉曲線を卵形線（oval）という)
  - Example 1.6-3 (楕円の頂点：楕円 $x^2/a^2 + y^2/b^2 = 1$（$a > b$）の曲率は、長軸の両端で最大、短軸の両端で最小になる。頂点はこの4点である)
  - Theorem 1.6-3 (四頂点定理：$C^3$ 級の卵形線は、少なくとも4個の頂点をもつ)
  - Proof ($\kappa_s$ が定数ならすべての点が頂点である。定数でなければ、$\kappa_s'$ は1周で偶数回（2回以上）符号を変える。2回だけと仮定し、符号が変わる点を $p, q$ とする。回転指数定理より $\theta$ は1周でちょうど $2\pi$ 増える単調関数なので、どの方向の高さ関数も極値を2回だけとる)
  - Remark (大域微分幾何：局所的な量の積分が位相的な量を与えるという現象は、曲面のガウス＝ボンネの定理でも現れます（Chapter 7）。結び目になっている閉曲線では、全曲率は $4\pi$ より大きくなります（ファーリー＝ミルナーの定理）)

---

## Chapter 2: 曲面の基本概念
**テーマ:** パラメータ表示と接平面・法ベクトル

### §2.1 正則曲面の定義
**内容:** パラメータ表示を用いた曲面の正則性条件

- **1. パラメータ表示と正則性**
  - Definition 2.1-1 (パラメータ表示された曲面片：$U \subset \mathbb{R}^2$ を開集合とする)
  - Example 2.1-1 (平面と球面のパラメータ表示：平面は、$\sigma(u, v) = p + uA + vB$（$p, A, B \in \mathbb{R}^3$）で表される。この場合、$\sigma_u = A$、$\sigma_v = B$ である)
  - Definition 2.1-2 (正則な曲面片：曲面片 $\sigma: U \to \mathbb{R}^3$ が、点 $(u, v) \in U$ で正則（regular）であるとは、 $\sigma_u(u, v) \times \sigma_v(u, v) \ne 0$ が成り立つことをいう。$U$ のすべての点で正則であるとき、$\sigma$ を正則曲面片という)
  - Example 2.1-2 (球面は正則、円錐は頂点で非正則：球面の $\sigma(\theta, \varphi)$ では、$\sigma_\theta = r(\cos\theta\cos\varphi, \cos\theta\sin\varphi, -\sin\theta)$、$\sigma_\varphi = r(-\sin\theta\sin\varphi, \sin\theta\cos\varphi, 0)$ で、外積を計算すると、 $\sigma_\theta \times \sigma_\varphi = r^2\sin\theta\,(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta)$ である)
  - Proposition 2.1-1 (正則性の同値条件：曲面片 $\sigma$ について、点 $(u, v)$ で次の 3 つは同値である。 (1) $\sigma_u \times \sigma_v \ne 0$)
  - Proof ((2) と (3) は、行列の階数が、列ベクトルのうち 1 次独立なものの最大個数に等しいことから従う)
  - Example 2.1-3 (トーラスのパラメータ表示：$R > r > 0$ として、 $\sigma(u, v) = \bigl((R + r\cos u)\cos v,\ (R + r\cos u)\sin v,\ r\sin u\bigr)$ を考える)

- **2. 正則曲面の定義と例**
  - Definition 2.1-3 (正則曲面：部分集合 $S \subset \mathbb{R}^3$ が正則曲面（regular surface）であるとは、各点 $p \in S$ に対し、$p$ の $\mathbb{R}^3$ における開近傍 $W$ と、次の性質をもつ正則な曲面片 $\sigma: U \to \mathbb{R}^3$ が存在することをいう)
  - Example 2.1-4 (球面は正則曲面：単位球面 $S^2 = \{x^2 + y^2 + z^2 = 1\}$ は、6 つの局所座標で覆われる)
  - Proposition 2.1-2 (グラフは正則曲面：$U \subset \mathbb{R}^2$ を開集合、$f: U \to \mathbb{R}$ を $C^\infty$ 級関数とする。グラフ $S = \{(u, v, f(u, v))\}$ は正則曲面で、$\sigma(u, v) = (u, v, f(u, v))$ は全体を覆う局所座標である)
  - Proof ($\sigma_u = (1, 0, f_u)$、$\sigma_v = (0, 1, f_v)$ で、外積は $\sigma_u \times \sigma_v = (-f_u, -f_v, 1)$ であり、第 3 成分が $1$ であるから、$0$ でない)
  - Example 2.1-5 (放物面：放物面 $z = u^2 + v^2$ では $f = u^2 + v^2$ で、$\sigma_u \times \sigma_v = (-2u, -2v, 1)$ である。この大きさは $\sqrt{1 + 4u^2 + 4v^2} \ge 1$ で、確かに $0$ でない)
  - Proposition 2.1-3 (等位面は正則曲面：$W \subset \mathbb{R}^3$ を開集合、$F: W \to \mathbb{R}$ を $C^\infty$ 級関数とする。$S = F^{-1}(c)$ のすべての点で $\nabla F \ne 0$ であるとき、$S$ は正則曲面である)
  - Proof ($p \in S$ をとる。$\nabla F(p) \ne 0$ であるから、座標を入れ替えて $F_z(p) \ne 0$ とできる。陰関数定理により、$p$ の近傍 $W'$ で、$S \cap W'$ は、ある $C^\infty$ 級関数 $z = f(x, y)$ のグラフと一致する)
  - Example 2.1-6 (単一葉双曲面：$F(x, y, z) = x^2 + y^2 - z^2$ とする。$S = F^{-1}(1)$ 上では、$\nabla F = 2(x, y, -z)$ で、原点は $S$ に含まれないから $\nabla F \ne 0$ である。したがって、$S$ は正則曲面である)
  - Remark (正則性と同相条件の役割：正則性の条件 $\sigma_u \times \sigma_v \ne 0$ は、像が接平面を、きちんと 2 次元的に定めるために必要です。たとえば、円錐の頂点や、$(u^2, u^3, v)$ のような尖った曲面では、接平面が定まりません)

### §2.2 接平面と法ベクトル
**内容:** 偏微分ベクトルが張る接平面と単位法ベクトルの定義

- **1. 接ベクトルと接平面**
  - Definition 2.2-1 (接ベクトルと接平面：点 $p \in S$ に対し、$C^\infty$ 級曲線 $\gamma: (-\varepsilon, \varepsilon) \to S$ で $\gamma(0) = p$ となるものの速度ベクトル $\gamma'(0)$ を、$p$ における接ベクトル（tangent vector）という)
  - Example 2.2-1 (球面の接ベクトル：単位球面 $S^2$ 上の点 $p = (0, 0, 1)$ を通る曲線 $\gamma(t) = (\sin t, 0, \cos t)$ は、$S^2$ 上にあり、$\gamma'(0) = (1, 0, 0)$ は $p$ における接ベクトルである)
  - Proposition 2.2-1 ($T_pS$ は $\sigma_u, \sigma_v$ が張る平面：$p = \sigma(u_0, v_0)$ とするとき、 $T_pS = \mathrm{span}\{\sigma_u(u_0, v_0),\ \sigma_v(u_0, v_0)\}$ が成り立つ。特に、$T_pS$ は 2 次元ベクトル空間である)
  - Proof ($\gamma(t) = \sigma(u(t), v(t))$（$(u(0), v(0)) = (u_0, v_0)$）とすると、連鎖律により、 $\gamma'(0) = u'(0)\,\sigma_u + v'(0)\,\sigma_v$ であるから、$\gamma'(0) \in \mathrm{span}\{\sigma_u, \sigma_v\}$ である)
  - Example 2.2-2 (グラフの接平面：グラフ $z = f(u, v)$ では、$\sigma_u = (1, 0, f_u)$、$\sigma_v = (0, 1, f_v)$ であるから、点 $(u_0, v_0, f(u_0, v_0))$ での接平面（原点を通る形）は、 $T_pS = \{(x, y, z) : z = f_u(u_0, v_0)\,x + f_v(u_0, v_0)\,y\}$ である)

- **2. 単位法ベクトル**
  - Definition 2.2-2 (単位法ベクトル：正則曲面片 $\sigma(u, v)$ に対し、 $N = \frac{\sigma_u \times \sigma_v}{|\sigma_u \times \sigma_v|}$ を、単位法ベクトル（unit normal vector）という。$N$ は $T_pS$ に直交する単位ベクトルである)
  - Example 2.2-3 (球面とグラフの単位法ベクトル：半径 $r$ の球面の球面座標では、Example 2.1-2 により、 $N = (\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta) = \frac{1}{r}\,\sigma$ で、外向きの単位法ベクトルである)
  - Proposition 2.2-2 (等位面の法ベクトル：$S = F^{-1}(c)$（$\nabla F \ne 0$）の点 $p$ で、単位法ベクトルは、 $N = \pm\frac{\nabla F(p)}{|\nabla F(p)|}$ で与えられる)
  - Proof ($v \in T_pS$ を、$S$ 上の曲線 $\gamma$ の速度ベクトル $\gamma'(0)$ とする。$F(\gamma(t)) = c$ を $t = 0$ で微分すると、連鎖律により $\langle \nabla F(p), v \rangle = 0$ を得る)
  - Example 2.2-4 (楕円面の法ベクトル：楕円面 $F = x^2/a^2 + y^2/b^2 + z^2/c^2 = 1$ の点 $p = (a, 0, 0)$ では、$\nabla F = (2/a, 0, 0)$ で、$N = \pm(1, 0, 0)$ である。点 $p$ を通る接平面は、平面 $x = a$ である)
  - Remark (法ベクトルの向きと向き付け可能性：単位法ベクトル $N$ は、局所座標のとり方で、符号が変わる場合があります（§2.3 で調べます）。曲面全体にわたって、連続な単位法ベクトル場がとれるとき、曲面は向き付け可能であるといいます)

### §2.3 パラメータ変換と構造の不変性
**内容:** ヤコビ行列を用いた許容パラメータ変換と幾何構造の不変性

- **1. 許容パラメータ変換**
  - Definition 2.3-1 (パラメータ変換：正則曲面 $S$ の 2 つの局所座標 $\sigma: U \to S$、$\rho: V \to S$ について、$\sigma(U) \cap \rho(V) \ne \emptyset$ とし、$W = \sigma(U) \cap \rho(V)$ とおく)
  - Example 2.3-1 (平面の極座標：平面 $\sigma(u, v) = (u, v, 0)$ と、極座標 $\rho(r, \theta) = (r\cos\theta, r\sin\theta, 0)$（$r > 0$、$0)
  - Theorem 2.3-1 (パラメータ変換は微分同相：$\sigma, \rho$ を、正則曲面 $S$ の 2 つの局所座標とする。このとき、パラメータ変換 $\varphi = \sigma^{-1} \circ \rho$ は $C^\infty$ 級で、その逆写像 $\rho^{-1} \circ \sigma$ も $C^\infty$ 級である)
  - Proof ($q \in \rho^{-1}(W)$ を 1 つとり、$p = \rho(q) = \sigma(u_0, v_0)$ とする)
  - Example 2.3-2 (上半球面の 2 つの座標：単位球面の上半球面を、グラフ $\sigma(u, v) = (u, v, \sqrt{1 - u^2 - v^2})$ と、球面座標 $\rho(\theta, \varphi) = (\sin\theta\cos\varphi, \sin\theta\sin\varphi, \cos\theta)$（$0 $\begin{vmatrix} \cos\theta\cos\varphi -\sin\theta\sin\varphi \cos\theta\sin\varphi \sin\theta\cos\varphi \end{vmatrix} = \sin\theta\cos\theta$ で、$0)
  - Proposition 2.3-1 (外積の変換則：$\rho = \sigma \circ \varphi$、$\varphi(\tilde u, \tilde v) = (u, v)$ のとき、 $\rho_{\tilde u} \times \rho_{\tilde v} = (\det D\varphi)\,(\sigma_u \times \sigma_v) \circ \varphi$ が成り立つ)
  - Proof (連鎖律により、$\rho_{\tilde u} = u_{\tilde u}\sigma_u + v_{\tilde u}\sigma_v$、$\rho_{\tilde v} = u_{\tilde v}\sigma_u + v_{\tilde v}\sigma_v$ である)

- **2. 座標によらない構造**
  - Theorem 2.3-2 (構造の不変性：$\rho = \sigma \circ \varphi$ を、正則曲面の 2 つの局所座標とする。このとき、次が成り立つ)
  - Proof ((1) Proposition 2.3-1 により、$\rho_{\tilde u} \times \rho_{\tilde v}$ と $\sigma_u \times \sigma_v$ は、$\det D\varphi \ne 0$ 倍の関係にあるから、一方が $0$ でないことは、他方が $0$ でないことと同値である)
  - Definition 2.3-2 (向きを保つ変換：パラメータ変換 $\varphi$ が、$\det D\varphi > 0$ を満たすとき、向きを保つ（orientation-preserving）という。$\det D\varphi 向きを反転する（orientation-reversing）という)
  - Example 2.3-3 (パラメータの入れ替え：曲面片 $\sigma(u, v)$ に対し、$\rho(\tilde u, \tilde v) = \sigma(\tilde v, \tilde u)$ と定めると、$\varphi(\tilde u, \tilde v) = (\tilde v, \tilde u)$ で、$\det D\varphi = -1$ である)
  - Remark (座標によらない量の見分け方：この節の結果は、曲面論の全体を貫く原則を与えます。ある量が、局所座標を使って定義されているとき、その量が幾何学的に意味をもつかどうかは、パラメータ変換で、値が変わらないかどうかで判断できます)

---

## Chapter 3: 第一基本形式
**テーマ:** 曲面上の長さや面積を測る計量

### §3.1 第一基本形式の定義
**内容:** 接ベクトルの内積による2次形式（リーマン計量の原型）

- **1. 第一基本形式の定義と例**
  - Definition 3.1-1 (第一基本形式：正則曲面片 $\sigma(u, v)$ に対し、 $E = \langle \sigma_u, \sigma_u \rangle, \quad F = \langle \sigma_u, \sigma_v \rangle, \quad G = \langle \sigma_v, \sigma_v \rangle$ とおく)
  - Example 3.1-1 (平面・球面・トーラス：平面 $\sigma(u, v) = (u, v, 0)$ では、$E = G = 1$、$F = 0$ で、$ds^2 = du^2 + dv^2$ である)
  - Proposition 3.1-1 (計量行列の正定値性：正則曲面片では、すべての点で、 $EG - F^2 = |\sigma_u \times \sigma_v|^2 > 0, \qquad E > 0$ が成り立つ。したがって、$g$ は正定値対称行列である)
  - Proof (Proposition 2.1-1 の証明で用いたラグランジュの恒等式により、$EG - F^2 = |\sigma_u|^2|\sigma_v|^2 - \langle \sigma_u, \sigma_v \rangle^2 = |\sigma_u \times \sigma_v|^2$ で、正則性から正である)
  - Example 3.1-2 (グラフと回転面：グラフ $\sigma = (u, v, f(u, v))$ では、$E = 1 + f_u^2$、$F = f_uf_v$、$G = 1 + f_v^2$ で、 $EG - F^2 = 1 + f_u^2 + f_v^2$ である)
  - Proposition 3.1-2 (座標曲線のなす角：$u$-曲線と $v$-曲線の交点でのなす角を $\omega$ とすると、 $\cos\omega = \frac{F}{\sqrt{EG}}$ が成り立つ。特に、座標曲線が直交する（$\omega = \pi/2$ となる）ことは、$F = 0$ と同値である（このとき直交座標系という）)
  - Proof (2 つの座標曲線の接ベクトルは $\sigma_u, \sigma_v$ であるから、$\cos\omega = \dfrac{\langle \sigma_u, \sigma_v \rangle}{|\sigma_u||\sigma_v|} = \dfrac{F}{\sqrt{E}\sqrt{G}}$ である)
  - Example 3.1-3 (球面の経線と緯線：球面座標では $F = 0$ であるから、経線（$\varphi$ 一定）と緯線（$\theta$ 一定）は、常に直交する。回転面の座標曲線も、$F = 0$ により直交する)

- **2. パラメータ変換と第一基本形式**
  - Theorem 3.1-1 (計量行列の変換則：$\rho = \sigma \circ \varphi$ とし、$J = D\varphi$ を $\varphi$ のヤコビ行列とする。$\sigma, \rho$ の計量行列を $g, \tilde g$ とすると、 $\tilde g = J^{\top}(g \circ \varphi)\,J$ が成り立つ)
  - Proof (連鎖律により、$(\rho_{\tilde u}\ \rho_{\tilde v}) = (\sigma_u\ \sigma_v)\,J$ である)
  - Example 3.1-4 (平面の極座標：平面 $g = I$ と、極座標 $\varphi(r, \theta) = (r\cos\theta, r\sin\theta)$ では、$J = \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix}$ で、 $\tilde g = J^{\top}J = \begin{pmatrix} 1 0 0 r^2 \end{pmatrix}$ すなわち $ds^2 = dr^2 + r^2\,d\theta^2$ である)
  - Remark (第一基本形式とリーマン計量：第一基本形式は、各接平面に、正定値な内積を与える対応です。これは、一般の多様体で定義されるリーマン計量の、原型となる考え方です)

### §3.2 弧長と面積の計算
**内容:** 第一基本形式を用いた曲線長と面積の公式

- **1. 曲線の長さと角度**
  - Theorem 3.2-1 (曲線の長さの公式：曲線 $\gamma(t) = \sigma(u(t), v(t))$（$a \le t \le b$）の長さは、 $L(\gamma) = \int_a^b \sqrt{E\,u'^2 + 2F\,u'v' + G\,v'^2}\;dt$ で与えられる。ここで $E, F, G$ は $(u(t), v(t))$ での値である)
  - Proof (連鎖律により $\gamma' = u'\sigma_u + v'\sigma_v$ で、Definition 3.1-1 により $|\gamma'|^2 = \mathrm{I}(\gamma') = Eu'^2 + 2Fu'v' + Gv'^2$ である)
  - Example 3.2-1 (緯線の長さと円柱上の螺旋：半径 $r$ の球面の緯線 $\theta = \theta_0$、$\varphi = t$（$0 \le t \le 2\pi$）では、$u' = 0$、$v' = 1$ であるから、 $L = \int_0^{2\pi} \sqrt{G}\,dt = \int_0^{2\pi} r\sin\theta_0\,dt = 2\pi r\sin\theta_0$ である)
  - Proposition 3.2-1 (曲線のなす角：点 $p$ で交わる 2 つの曲線の接ベクトルを、$w_1 = a_1\sigma_u + b_1\sigma_v$、$w_2 = a_2\sigma_u + b_2\sigma_v$ とする)
  - Proof (なす角は $\cos\omega = \dfrac{\langle w_1, w_2 \rangle}{|w_1||w_2|}$ で定まる)
  - Example 3.2-2 (球面上の斜めの曲線：単位球面（$r = 1$）上で、曲線 $\theta = t$、$\varphi = t$ は、$t = \pi/2$ で経線 $\varphi = \text{一定}$ と交わる)

- **2. 面積**
  - Definition 3.2-1 (曲面の面積：正則曲面片 $\sigma: U \to S$ と、有界な閉領域 $D \subset U$（積分可能なもの）に対し、$\sigma(D)$ の面積（area）を、 $A(\sigma(D)) = \iint_D \sqrt{EG - F^2}\;du\,dv$ で定める)
  - Example 3.2-3 (球面・トーラス・グラフの面積：半径 $r$ の球面では、$\sqrt{EG - F^2} = r^2\sin\theta$ で、（除いた子午線は面積 $0$ であるから） $A = \int_0^{2\pi}\!\!\int_0^{\pi} r^2\sin\theta\,d\theta\,d\varphi = 4\pi r^2$ である)
  - Proposition 3.2-2 (面積の座標不変性：$\rho = \sigma \circ \varphi$ を、同じ曲面片の別の局所座標とし、$\varphi$ が $\tilde D$ を $D$ に写すとする)
  - Proof (Theorem 3.1-1 により、$\sqrt{\det\tilde g} = |\det J|\,\sqrt{\det g}\circ\varphi$ である)
  - Example 3.2-4 (単位円板の面積：平面の単位円板を、極座標 $\tilde g = \mathrm{diag}(1, r^2)$ で計算すると、$\sqrt{\det\tilde g} = r$ で、$A = \displaystyle\int_0^{2\pi}\!\!\int_0^1 r\,dr\,d\theta = \pi$ である)
  - Remark (長さ・角度・面積と第一基本形式：この節で扱った長さ、角度、面積は、いずれも第一基本形式 $E, F, G$ だけから計算できます。曲面が空間内でどう曲がっているかを使いません)

### §3.3 等長写像と内的幾何
**内容:** 第一基本形式を保存する等長写像と内的幾何の概念

- **1. 等長写像**
  - Definition 3.3-1 (等長写像：正則曲面 $S_1, S_2$ の間の微分同相写像 $f: S_1 \to S_2$ が、すべての点 $p \in S_1$ とすべての $w \in T_pS_1$ に対し、 $|df_p(w)| = |w|$ を満たすとき、$f$ を等長写像（isometry）という)
  - Example 3.3-1 (剛体運動と平面の巻き取り：剛体運動 $x \mapsto Ax + v$ は、$\mathbb{R}^3$ の距離を保つから、曲面 $S$ から $S' = \Phi(S)$ への等長写像を与える)
  - Theorem 3.3-1 (等長性の判定：$\sigma_1: U \to S_1$、$\sigma_2: U \to S_2$ を、同じパラメータ領域 $U$ 上の正則な局所座標とし、$f = \sigma_2 \circ \sigma_1^{-1}$ とする)
  - Proof ($f \circ \sigma_1 = \sigma_2$ を微分すると、$df(\sigma_{1,u}) = \sigma_{2,u}$、$df(\sigma_{1,v}) = \sigma_{2,v}$ である)
  - Example 3.3-2 (カテノイドとヘリコイド：カテノイド $\sigma_1(u, v) = (\cosh u\cos v, \cosh u\sin v, u)$ では、$\sigma_{1,u} = (\sinh u\cos v, \sinh u\sin v, 1)$、$\sigma_{1,v} = (-\cosh u\sin v, \cosh u\cos v, 0)$ で、 $E_1 = \cosh^2 u, \quad F_1 = 0, \quad G_1 = \cosh^2 u$ である)

- **2. 内的幾何**
  - Proposition 3.3-1 (等長写像で保たれる量：$f: S_1 \to S_2$ を等長写像とする。このとき、次が成り立つ)
  - Proof ((1) 分極公式 $\langle w_1, w_2 \rangle = \tfrac{1}{2}(|w_1 + w_2|^2 - |w_1|^2 - |w_2|^2)$ と、$df$ の線形性から従う)
  - Definition 3.3-2 (内的な量・外的な量：曲面に対して定まる量が、第一基本形式 $E, F, G$（とその微分）だけで表されるとき、その量を内的（intrinsic）であるという。内的でない量を外的（extrinsic）という)
  - Example 3.3-3 (内的な量と外的な量：曲線の長さ、曲線のなす角、面積は、Proposition 3.3-1 により、内的な量である。曲面上の 2 点の距離（2 点を結ぶ曲面上の曲線の長さの下限）も、内的な量である。一方、単位法ベクトル $N$ は、空間内の向きを使って定義されるから、外的な量である)
  - Remark (内的幾何の重要性と驚異の定理への展望：内的幾何は、曲面の中に住む存在が、外の空間を見ずに、観測できる幾何です。この見方は、一般の多様体上のリーマン幾何学や、一般相対性理論に発展します)

---

## Chapter 4: 第二基本形式と曲率
**テーマ:** 曲面の空間内での曲がり具合、線織面、漸近曲線と曲率線

### §4.1 第二基本形式の定義
**内容:** 法方向への曲がり具合を測る2次形式の定義

- **1. 第二基本形式の定義と計算**
  - Definition 4.1-1 (第二基本形式：正則曲面片 $\sigma(u, v)$ と単位法ベクトル $N$ に対し、 $\ell = \langle \sigma_{uu}, N \rangle, \quad m = \langle \sigma_{uv}, N \rangle, \quad n = \langle \sigma_{vv}, N \rangle$ とおく)
  - Example 4.1-1 (平面・球面・円柱：平面では $\sigma_{uu} = \sigma_{uv} = \sigma_{vv} = 0$ であるから、$\ell = m = n = 0$ である)
  - Proposition 4.1-1 (法ベクトルの微分による表示：第二基本形式の係数は、次のようにも書ける)
  - Proof ($\langle \sigma_u, N \rangle = 0$ を $u$ と $v$ で微分すると、$\langle \sigma_{uu}, N \rangle + \langle \sigma_u, N_u \rangle = 0$ と $\langle \sigma_{uv}, N \rangle + \langle \sigma_u, N_v \rangle = 0$ を得る)
  - Example 4.1-2 (グラフの第二基本形式：グラフ $\sigma = (u, v, f(u, v))$ では、$\sigma_{uu} = (0, 0, f_{uu})$、$\sigma_{uv} = (0, 0, f_{uv})$、$\sigma_{vv} = (0, 0, f_{vv})$ で、$N = (-f_u, -f_v, 1)/W$（$W = \sqrt{1 + f_u^2 + f_v^2}$）であるから、 $\ell = \frac{f_{uu}}{W}, \quad m = \frac{f_{uv}}{W}, \quad n = \frac{f_{vv}}{W}$ である)

- **2. 幾何学的な意味と変換則**
  - Proposition 4.1-2 (接平面からの高さ：$p = \sigma(u_0, v_0)$ とする)
  - Proof (テイラーの定理により、$\sigma(u_0 + h, v_0 + k) - p = h\sigma_u + k\sigma_v + \tfrac{1}{2}(h^2\sigma_{uu} + 2hk\,\sigma_{uv} + k^2\sigma_{vv}) + o(h^2 + k^2)$ である)
  - Example 4.1-3 (球面と円柱の曲がり方：球面（外向きの $N$）では、$\mathrm{II} = -\mathrm{I}/r \le 0$ で、すべての方向で、曲面は接平面の下側（$N$ と反対側）にある。円柱では $\mathrm{II} = b^2 \ge 0$ で、$v$ 方向（円周方向）には、$N$ の側に曲がり、$u$ 方向（母線方向）には、まったく曲がらない)
  - Theorem 4.1-1 (第二基本形式の変換則：$\rho = \sigma \circ \varphi$、$J = D\varphi$ とし、$\sigma, \rho$ の第二基本形式の行列を $h, \tilde h$ とする（法ベクトルは、それぞれの単位法ベクトル）)
  - Proof (連鎖律を 2 回用いると、$\rho_{\tilde a\tilde b} = \displaystyle\sum_{i, j}\sigma_{ij}\,\varphi^i_{\tilde a}\varphi^j_{\tilde b} + \sum_i \sigma_i\,\varphi^i_{\tilde a\tilde b}$ である（$\tilde a, \tilde b \in \{\tilde u, \tilde v\}$、$i, j \in \{u, v\}$）)
  - Example 4.1-4 (パラメータの入れ替え：Example 2.3-3 のように、$\rho(\tilde u, \tilde v) = \sigma(\tilde v, \tilde u)$ と入れ替えると、$\det J = -1$ で $N_\rho = -N_\sigma$ である)
  - Remark (第二基本形式の外的な性格：第二基本形式は、第一基本形式と異なり、曲面が空間にどのように入っているかに依存する、外的な量です。実際、平面と円柱は、局所等長ですが、第二基本形式は異なります（$0$ と $\mathrm{d}v^2$）)

### §4.2 形状作用素と主曲率
**内容:** 形状作用素（ワインガルテン写像）の固有値としての主曲率

- **1. 形状作用素**
  - Definition 4.2-1 (形状作用素：点 $p \in S$ と、$w \in T_pS$ に対し、$p$ を通る曲線 $\gamma$（$\gamma'(0) = w$）に沿った $N$ の変化率 $\dfrac{d}{dt}N(\gamma(t))\Big|_{t=0}$ を $dN_p(w)$ と書く)
  - Example 4.2-1 (球面の形状作用素：半径 $r$ の球面で、外向きの $N(x) = x/r$ とすると、$dN_p(w) = w/r$ であるから、$S_p = -\dfrac{1}{r}\,\mathrm{id}$ である)
  - Proposition 4.2-1 (形状作用素の性質：形状作用素 $S_p$ は、$T_pS$ から $T_pS$ への線形写像で、次を満たす)
  - Proof ($\langle N, N \rangle = 1$ を微分すると、$\langle dN(w), N \rangle = 0$ であるから、$dN(w)$ は $N$ に直交し、$T_pS$ に属する。線形性は、連鎖律による)
  - Proposition 4.2-2 (ワインガルテンの公式：基底 $\{\sigma_u, \sigma_v\}$ に関する $S_p$ の行列を $A$ とすると、 $A = g^{-1}h = \frac{1}{EG - F^2}\begin{pmatrix} G\ell - Fm Gm - Fn -F\ell + Em -Fm + En \end{pmatrix}$ が成り立つ)
  - Proof ($S\sigma_i = \displaystyle\sum_k a_{ki}\sigma_k$ とおく)
  - Example 4.2-2 (円柱の形状作用素：円柱（Example 4.1-1）では、$g = I$、$h = \mathrm{diag}(0, 1)$ であるから、$A = \mathrm{diag}(0, 1)$ である。すなわち、$S\sigma_u = 0$（母線方向は変化しない）、$S\sigma_v = \sigma_v$（円周方向は $1$ 倍）である)

- **2. 主曲率と主方向**
  - Definition 4.2-2 (主曲率と主方向：形状作用素 $S_p$ の 2 つの固有値 $\kappa_1 \ge \kappa_2$ を、$p$ における主曲率（principal curvatures）という。固有値に対応する固有ベクトルの方向を、主方向（principal directions）という)
  - Example 4.2-3 (球面・円柱・鞍点の主曲率：球面（外向きの $N$）は、すべての点で $\kappa_1 = \kappa_2 = -1/r$ で、すべての点が臍点である。円柱では $\kappa_1 = 1, \kappa_2 = 0$ で、主方向は $\sigma_v$ と $\sigma_u$ である)
  - Theorem 4.2-1 (主方向の直交性：各点 $p$ で、$T_pS$ の正規直交基底 $\{e_1, e_2\}$ で、 $S_p e_1 = \kappa_1 e_1, \qquad S_p e_2 = \kappa_2 e_2$ を満たすものが存在する。$\kappa_1 \ne \kappa_2$ のとき、主方向は（符号を除いて）一意で、互いに直交する)
  - Proof ($T_pS$ の正規直交基底に関する $S_p$ の行列は、Proposition 4.2-1 により、実対称行列である。実対称行列のスペクトル定理により、固有値は実数で、正規直交固有ベクトルがとれる)
  - Theorem 4.2-2 (全臍的な曲面：連結な正則曲面 $S$ のすべての点が臍点であるとき、$S$ は、平面の一部か、球面の一部である)
  - Proof (局所座標 $\sigma(u, v)$ で考える。$S = \lambda\,\mathrm{id}$（$\lambda$ は関数）とすると、$N_u = -\lambda\sigma_u$、$N_v = -\lambda\sigma_v$ である)
  - Example 4.2-4 (臍点をもつ曲面：楕円面 $x^2/a^2 + y^2/b^2 + z^2/c^2 = 1$（$a > b > c > 0$）は、球面でも平面でもないから、Theorem 4.2-2 により、臍点でない点が存在する。一方、臍点も存在し、一般の楕円面では、臍点は孤立した 4 点であることが知られている（ここでは証明しない）)
  - Remark (主曲率の符号と法ベクトルの向き：形状作用素 $S_p = -dN_p$ は、$N$ の向きを逆にすると、符号が変わります。したがって、主曲率も、符号を除いて決まる量です)

### §4.3 ガウス曲率と平均曲率
**内容:** 主曲率から定まるガウス曲率と平均曲率、極小曲面の概念

- **1. ガウス曲率と平均曲率**
  - Definition 4.3-1 (ガウス曲率と平均曲率：形状作用素 $S_p$ の主曲率を $\kappa_1, \kappa_2$ とする)
  - Example 4.3-1 (球面と円柱：半径 $r$ の球面は、$\kappa_1 = \kappa_2 = -1/r$（外向きの $N$）で、$K = 1/r^2$、$H = -1/r$ である。円柱は $\kappa_1 = 1, \kappa_2 = 0$ で、$K = 0$、$H = 1/2$ である。平面は、$K = H = 0$ である)
  - Proposition 4.3-1 (K と H の計算公式：局所座標 $\sigma(u, v)$ に対し、 $K = \frac{\ell n - m^2}{EG - F^2}, \qquad H = \frac{G\ell - 2Fm + En}{2(EG - F^2)}$ が成り立つ)
  - Proof (Proposition 4.2-2 により、形状作用素の行列は $A = g^{-1}h$ である。したがって、$K = \det A = \det h/\det g$ で、$\det h = \ell n - m^2$、$\det g = EG - F^2$ である)
  - Example 4.3-2 (トーラスの曲率：トーラス（Example 2.1-3）で、内向きの法ベクトル $N = -(\cos u\cos v, \cos u\sin v, \sin u)$ を選ぶと、$(\ell, m, n) = (r, 0, (R + r\cos u)\cos u)$ であり、$E = r^2$、$G = (R + r\cos u)^2$ から、 $K = \frac{\cos u}{r(R + r\cos u)}, \qquad H = \frac{R + 2r\cos u}{2r(R + r\cos u)}$ を得る)

- **2. 点の分類と極小曲面**
  - Definition 4.3-2 (楕円点・双曲点・放物点：点 $p \in S$ は、$K(p) > 0$ のとき楕円点、$K(p) 双曲点、$K(p) = 0$ のとき放物点（$\mathrm{II}_p = 0$ のときは平坦点）という)
  - Example 4.3-3 (点の分類の例：球面のすべての点は楕円点である。円柱のすべての点は放物点である。トーラスは、外側の点が楕円点、内側の点が双曲点、上下の円周上の点が放物点である（Example 4.3-2）)
  - Proposition 4.3-2 (楕円点・双曲点の局所形状：(1) 点 $p$ が楕円点であれば、$p$ の十分小さい近傍で、曲面は $p$ を除いて接平面の片側にある。 (2) 点 $p$ が双曲点であれば、$p$ のどの近傍にも、接平面の両側に曲面の点がある)
  - Proof ($Q(h, k) = \ell h^2 + 2mhk + nk^2$ とおく。Proposition 4.1-2 により、接平面からの高さは $\tfrac{1}{2}Q(h, k) + o(h^2 + k^2)$ である)
  - Definition 4.3-3 (極小曲面：すべての点で $H = 0$ となる正則曲面を、極小曲面（minimal surface）という)
  - Example 4.3-4 (ヘリコイドとカテノイド：ヘリコイド $\sigma(u, v) = (u\cos v, u\sin v, v)$ では、$E = 1$、$F = 0$、$G = 1 + u^2$ で、$\sigma_u \times \sigma_v = (\sin v, -\cos v, u)$ より $N = (\sin v, -\cos v, u)/\sqrt{1 + u^2}$ である)
  - Proposition 4.3-3 (極小曲面のガウス曲率：極小曲面では、すべての点で $K = -\kappa_1^2 \le 0$ である。特に、$K = 0$ となる点は、平坦点に限られる)
  - Proof ($H = 0$ より $\kappa_2 = -\kappa_1$ で、$K = \kappa_1\kappa_2 = -\kappa_1^2 \le 0$ である)
  - Example 4.3-5 (ヘリコイドのガウス曲率：Example 4.3-4 のヘリコイドでは、$K = \dfrac{\ell n - m^2}{EG - F^2} = \dfrac{-1/(1 + u^2)}{1 + u^2} = -\dfrac{1}{(1 + u^2)^2}$ で、確かに $K \le 0$ である)
  - Remark (極小曲面と面積の最小化：「極小曲面」の名は、これが面積の臨界点（変分の停留点）であることに由来します)

### §4.4 法曲率とオイラーの公式
**内容:** 主方向と法曲率を結ぶ関係式

- **1. 法曲率**
  - Definition 4.4-1 (法曲率：点 $p \in S$ と、単位接ベクトル $w \in T_pS$（$|w| = 1$）に対し、 $\kappa_n(w) = \mathrm{II}_p(w) = \langle S_p w, w \rangle$ を、方向 $w$ の法曲率（normal curvature）という)
  - Example 4.4-1 (球面と円柱の法曲率：球面（外向きの $N$）では、$S = -\mathrm{id}/r$ であるから、すべての方向で $\kappa_n = -1/r$ である。円柱では、母線方向の単位ベクトルで $\kappa_n = 0$、円周方向の単位ベクトルで $\kappa_n = 1$ である)
  - Theorem 4.4-1 (ムーニエの定理：$\gamma(s)$ を、$S$ 上の弧長パラメータ付き曲線とし、$\gamma(0) = p$、$\gamma'(0) = w$ とする。$\gamma$ の曲率を $\kappa$、主法線ベクトルを $n_\gamma$ とし、$n_\gamma$ と $N$ のなす角を $\theta$ とする)
  - Proof ($\langle \gamma'(s), N(\gamma(s)) \rangle = 0$ を $s$ で微分して、 $\langle \gamma'', N \rangle = -\langle \gamma', dN(\gamma') \rangle = \langle \gamma', S\gamma' \rangle = \mathrm{II}(\gamma')$ を得る)
  - Example 4.4-2 (球面上の緯線：半径 $r$ の球面の緯線 $\theta = \theta_0$ は、半径 $r\sin\theta_0$ の円で、曲率は $\kappa = 1/(r\sin\theta_0)$ である)

- **2. オイラーの公式**
  - Theorem 4.4-2 (オイラーの公式：$\{e_1, e_2\}$ を、主曲率 $\kappa_1, \kappa_2$ に対応する主方向の正規直交基底とする)
  - Proof ($Sw = \cos\psi\,\kappa_1e_1 + \sin\psi\,\kappa_2e_2$ で、$\{e_1, e_2\}$ が正規直交であるから、 $\kappa_n(w) = \langle Sw, w \rangle = \kappa_1\cos^2\psi + \kappa_2\sin^2\psi$ である)
  - Example 4.4-3 (円柱と鞍面の法曲率：円柱では $\kappa_1 = 1$、$\kappa_2 = 0$ で、$e_1$ から角 $\psi$ の方向の法曲率は $\cos^2\psi$ である。特に $\psi = \pi/4$ の螺旋方向では $1/2$ である)
  - Proposition 4.4-1 (主曲率の極値性と平均曲率：(1) 単位接ベクトル全体における法曲率の最大値は $\kappa_1$、最小値は $\kappa_2$ である。 (2) 平均曲率は、$H = \dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}\kappa_n(\psi)\,d\psi$ を満たす)
  - Proof ((1) Theorem 4.4-2 より、$\kappa_n = \kappa_2 + (\kappa_1 - \kappa_2)\cos^2\psi$ で、$\kappa_1 \ge \kappa_2$ から $\kappa_2 \le \kappa_n \le \kappa_1$ である)
  - Example 4.4-4 (トーラスの外側の点：トーラス（Example 4.3-2）の外側の点（$u = 0$）では、$\kappa_1 = 1/r$、$\kappa_2 = 1/(R + r)$ である（$g = \mathrm{diag}(r^2, (R + r)^2)$、$h = \mathrm{diag}(r, R + r)$ から $A = \mathrm{diag}(1/r, 1/(R + r))$）)
  - Remark (主曲率・法曲率と曲面の局所形状：オイラーの公式は、点 $p$ での曲面の形が、主曲率と主方向（直交する 2 方向）だけで決まることを表します)

### §4.5 漸近曲線と曲率線
**内容:** 漸近方向と主方向が定める曲線、ロドリーグの公式

- **1. 漸近曲線**
  - Definition 4.5-1 (漸近方向と漸近曲線：$\mathrm{II}_p(w) = 0$ を満たす接ベクトル $w \neq 0$ の方向を漸近方向（asymptotic direction）という。接ベクトルがいたるところ漸近方向である曲面上の曲線を漸近曲線（asymptotic curve）という。座標では次の方程式で表される。 $\ell\, (u')^2 + 2m\, u' v' + n\, (v')^2 = 0$)
  - Example 4.5-1 (鞍点型の曲面：$z = xy$ をグラフ表示すると $\ell = n = 0$、$m \neq 0$ である。漸近曲線の方程式は $u' v' = 0$ なので、漸近曲線は $x = $ 一定と $y = $ 一定の直線である)
  - Theorem 4.5-1 (ベルトラミ＝エンネパーの定理：曲率が $0$ でない漸近曲線の捩率 $\tau$ は、その点のガウス曲率 $K$ と次の関係にある。 $\tau^2 = -K$)
  - Proof (弧長パラメータをとる。漸近曲線の法曲率は $\kappa \langle n_c, N \rangle = 0$（$n_c$ は曲線の主法線）なので、$n_c$ は接平面に含まれる。$T$ も接平面にあるので、従法線は $B = \pm N$ である)

- **2. 曲率線とロドリーグの公式**
  - Definition 4.5-2 (曲率線：接ベクトルがいたるところ主方向である曲面上の曲線を曲率線（line of curvature）という)
  - Example 4.5-2 (回転面の曲率線：回転面では、子午線（母線の回転した曲線）と平行円の方向が主方向である。よって子午線と平行円は曲率線である。球面や平面では、すべての方向が主方向なので、どの曲線も曲率線である)
  - Theorem 4.5-2 (ロドリーグの公式：正則な曲面上の曲線 $\alpha(t)$ が曲率線であるための必要十分条件は、ある関数 $\lambda(t)$ で次が成り立つことである。このとき $\lambda$ は主曲率である。 $\frac{d}{dt} N(\alpha(t)) = - \lambda(t)\, \alpha'(t)$)
  - Proof ($S_p = -dN_p$ なので、左辺は $-S_p \alpha'(t)$ である。したがって式は $S_p \alpha' = \lambda \alpha'$、すなわち $\alpha'$ が固有値 $\lambda$ の固有ベクトルであることを述べている。形状作用素の固有ベクトルの方向が主方向で、固有値が主曲率である)
  - Proposition 4.5-1 (曲率線の方程式：接方向 $(a, b)$ が主方向であることは、次の式と同値である。 $(\ell F - mE) a^2 + (\ell G - nE) ab \quad + (mG - nF) b^2 = 0$ 臍点のない領域では、座標曲線が曲率線であることは $F = m = 0$ と同値である)
  - Proof (主方向は $(h - \lambda g) w = 0$ となる $\lambda$ がある方向である。ここで $g, h$ は基本形式の行列である。これは $h w$ と $g w$ が一次従属であること、つまり $(\ell a + mb)(Fa + Gb) - (ma + nb)(Ea + Fb) = 0$ と同じである)
  - Example 4.5-3 (円柱の曲率線：円柱 $(r \cos u, r \sin u, v)$ では $E = r^2$、$F = 0$、$G = 1$、$m = 0$ である。曲率線は円と母線である。母線は漸近曲線でもある)
  - Remark (曲面の描画と臍点：曲率線は、曲面の形を描くときの自然な網目になります。例外は2つの主曲率が一致する臍点で、そこでは曲率線の模様が特異になります。楕円体の臍点は4個です。閉曲面の曲率線の特異点の指数の和は、オイラー標数に等しくなります)

### §4.6 線織面と可展面
**内容:** 線織面のガウス曲率と可展面の分類

- **1. 線織面とガウス曲率**
  - Definition 4.6-1 (線織面：空間曲線 $c(u)$ と単位ベクトル場 $w(u)$ を使って、次の形に表される曲面を線織面（せんしきめん、ruled surface）という。$c$ を準線（directrix）、各直線 $v \mapsto c(u) + v w(u)$ を母線（ruling）という。 $\sigma(u, v) = c(u) + v\, w(u)$)
  - Example 4.6-1 (柱面・円錐・一葉双曲面：$w$ が定ベクトルなら柱面、$c$ が定点なら錐面である。一葉双曲面 $x^2 + y^2 - z^2 = 1$ は、$c(u) = (\cos u, \sin u, 0)$、母線の方向 $(-\sin u, \cos u, 1)/\sqrt{2}$ の線織面である)
  - Proposition 4.6-1 (線織面のガウス曲率：正則な線織面のガウス曲率は $K \leq 0$ である。$K = 0$ となる条件は、次の行列式が $0$ になることである。 $\det \bigl( c'(u), w(u), w'(u) \bigr) = 0$)
  - Proof ($\sigma_{vv} = 0$ なので $n = 0$ であり、$K = -m^2/(EG - F^2) \leq 0$ となる。$\sigma_{uv} = w'$、$\sigma_u \times \sigma_v = (c' + v w') \times w$ なので、次を得る)
  - Definition 4.6-2 (可展面：ガウス曲率が恒等的に $0$ である線織面を可展面（developable surface）という)
  - Example 4.6-2 (可展面とそうでない面：柱面では $w' = 0$ なので可展面である。一葉双曲面では行列式が $0$ でなく、$K < 0$ で可展面でない。双曲放物面 $z = xy$ も線織面だが、$K < 0$ である)

- **2. 可展面の分類**
  - Example 4.6-3 (接線曲面：曲率が $0$ でない曲線 $\gamma$ に対し、$\sigma(u, v) = \gamma(u) + v \gamma'(u)$（$v \neq 0$、$|\gamma'| = 1$）を接線曲面（tangent developable）という。$c' = \gamma' = w$ なので行列式は $0$ であり、可展面である)
  - Theorem 4.6-1 (可展面の分類：可展面で、ある区間全体で $w' \neq 0$ であるものは、錐面または接線曲面の一部である。$w' = 0$ の区間では柱面である)
  - Proof ($w' \neq 0$ とする。$\gamma(u) = c(u) + v_0(u) w(u)$ で $\langle \gamma', w' \rangle = 0$ となるものを探す)
  - Example 4.6-4 (らせんの接線曲面：らせん $\gamma(t) = (\cos t, \sin t, t)$ の接線がつくる曲面は可展面である。らせん上は曲面の特異な縁（回帰稜）になり、そこでは正則でない)
  - Remark (紙で作れる曲面：ガウスの驚異の定理により、平面を伸縮せずに曲げた曲面のガウス曲率は $0$ です。逆に可展面は、局所的に平面と等長です。金属板や紙を曲げるだけで作れる形はこの種類に限られるので、船体や衣服の設計で重要になります)

---

## Chapter 5: ガウスの驚異の定理
**テーマ:** ガウス曲率の内的不変性

### §5.1 クリストッフェル記号
**内容:** 第一基本形式から定まる接続係数の定義

- **1. クリストッフェル記号の定義と内的表示**
  - Definition 5.1-1 (クリストッフェル記号：正則曲面片 $\sigma$ に対し、 $\sigma_{ij} = \Gamma^1_{ij}\,\sigma_1 + \Gamma^2_{ij}\,\sigma_2 + h_{ij}\,N$ を満たす関数 $\Gamma^k_{ij}$（$i, j, k \in \{1, 2\}$）を、クリストッフェル記号（Christoffel symbols）という)
  - Example 5.1-1 (平面の極座標と球面：平面の極座標 $\sigma(r, \theta) = (r\cos\theta, r\sin\theta, 0)$ では、$\sigma_{rr} = 0$、$\sigma_{r\theta} = (-\sin\theta, \cos\theta, 0) = \sigma_\theta/r$、$\sigma_{\theta\theta} = -r\sigma_r$ であるから、 $\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = \frac{1}{r}, \qquad \Gamma^r_{\theta\theta} = -r$ で、他は $0$ である)
  - Proposition 5.1-1 (クリストッフェル記号の基本性質：クリストッフェル記号は、$\Gamma^k_{ij} = \Gamma^k_{ji}$ を満たし、 $\Gamma^k_{ij} = g^{kl}\,\langle \sigma_{ij}, \sigma_l \rangle$ で与えられる)
  - Proof ($\sigma_{ij} = \sigma_{ji}$ であるから、対称性が従う)
  - Theorem 5.1-1 (クリストッフェル記号の内的表示：クリストッフェル記号は、次のように、$g_{ij}$ とその 1 階偏微分だけで表される)
  - Proof ($[ij, l] = \langle \sigma_{ij}, \sigma_l \rangle$ とおく)
  - Example 5.1-2 (公式による極座標の計算：極座標の計量行列 $g = \mathrm{diag}(1, r^2)$（Example 3.1-4）に Theorem 5.1-1 を適用する)
  - Proposition 5.1-2 (直交座標系でのクリストッフェル記号：$F = 0$ のとき、$(u^1, u^2) = (u, v)$ として、次が成り立つ)
  - Proof ($F = 0$ では $g^{11} = 1/E$、$g^{22} = 1/G$、$g^{12} = 0$ である)
  - Example 5.1-3 (球面の直交座標系：球面 $E = r^2$、$G = r^2\sin^2\theta$ では、$E_u = E_v = G_v = 0$、$G_u = 2r^2\sin\theta\cos\theta$ であるから、$\Gamma^2_{12} = G_u/(2G) = \cot\theta$、$\Gamma^1_{22} = -G_u/(2E) = -\sin\theta\cos\theta$ で、他は $0$ である)

- **2. 共変微分としての意味**
  - Definition 5.1-2 (共変微分：曲面上の曲線 $\gamma(t)$ に沿った、接ベクトル場 $X(t) \in T_{\gamma(t)}S$ に対し、$\dfrac{dX}{dt}$ の接平面 $T_{\gamma(t)}S$ への正射影を、共変微分（covariant derivative）といい、$\dfrac{DX}{dt}$ と書く)
  - Example 5.1-4 (平面の円周上の共変微分：平面の極座標で、曲線 $\gamma(t) = \sigma(1, t)$（単位円）に沿って、$X = \sigma_r = (\cos t, \sin t, 0)$ をとる)
  - Proposition 5.1-3 (共変微分の座標表示：$\gamma(t) = \sigma(u^1(t), u^2(t))$ に沿った $X = x^k\sigma_k$ に対し、 $\frac{DX}{dt} = \Bigl(\dot x^m + \Gamma^m_{ki}\,\dot u^i\,x^k\Bigr)\sigma_m$ が成り立つ)
  - Proof (積の微分法と連鎖律により、$\dfrac{dX}{dt} = \dot x^m\sigma_m + x^k\dot u^i\sigma_{ki}$ である)
  - Example 5.1-5 (公式による確認：Example 5.1-4 で、$x^r = 1$、$x^\theta = 0$、$\dot u^\theta = 1$ であるから、$m = \theta$ の成分は $0 + \Gamma^\theta_{r\theta}\cdot 1\cdot 1 = 1$、$m = r$ の成分は $0 + \Gamma^r_{r\theta}\cdot 1 = 0$ で、$\dfrac{DX}{dt} = \sigma_\theta$ を得る)
  - Remark (内的な微分と測地線・平行移動への展望：共変微分は、曲面の住人が、外の空間を見ずに、「ベクトル場の変化率」を測る方法を与えます。これを使って、第 6 章では、加速度の共変微分が 0 になる曲線（測地線）を定義します)

### §5.2 ガウス方程式とコダッチ方程式
**内容:** 内的量と外的量を結びつける構造方程式

- **1. 基底の微分公式**
  - Proposition 5.2-1 (ガウスの公式とワインガルテンの公式：次の 2 つの公式が成り立つ)
  - Proof (1 つ目は、Definition 5.1-1 である。2 つ目を示す。$\langle N, N \rangle = 1$ の微分から、$N_i$ は接平面に属する)
  - Example 5.2-1 (球面でのワインガルテンの公式：半径 $r$ の球面では、$N = \sigma/r$ であるから、$N_i = \sigma_i/r$ である。一方、$h = -g/r$（Example 4.1-1）より、$a^k_i = g^{kl}h_{li} = -\delta^k_i/r$ で、$-a^k_i\sigma_k = \sigma_i/r$ と一致する)

- **2. ガウス方程式とコダッチ方程式**
  - Definition 5.2-1 (曲率テンソル：クリストッフェル記号から、次で定まる量 $R^m_{ijl}$ を、リーマンの曲率テンソル（Riemann curvature tensor）の成分という)
  - Example 5.2-2 (平面の曲率テンソル：平面の直交座標では、$g = I$ で $\Gamma^k_{ij} = 0$ であるから、$R^m_{ijl} = 0$ である)
  - Theorem 5.2-1 (ガウス方程式・コダッチ方程式：正則曲面片では、次の 2 つの方程式が成り立つ)
  - Proof (ガウスの公式を $u^l$ で微分する)
  - Example 5.2-3 (球面でのコダッチ方程式：球面（$(u^1, u^2) = (\theta, \varphi)$）で、$h_{11} = -r$、$h_{12} = 0$、$h_{22} = -r\sin^2\theta$ である)
  - Theorem 5.2-2 (ガウス方程式とガウス曲率：ガウス曲率 $K$ について、 $K = \frac{R_{1212}}{EG - F^2} = \frac{E\,R^1_{212} + F\,R^2_{212}}{EG - F^2}$ が成り立つ)
  - Proof (Theorem 5.2-1 (1) で $(p, i, j, l) = (1, 2, 1, 2)$ とおくと、$R_{1212} = h_{22}h_{11} - h_{21}h_{12} = \ell n - m^2$ を得る)
  - Example 5.2-4 (球面のガウス曲率：球面では $F = 0$ で、$K = R^1_{212}/G$ である)
  - Remark (構造方程式の意味とボネの定理：ガウス方程式とコダッチ方程式は、第一基本形式 $g$ と第二基本形式 $h$ が、空間内の曲面から来るための、必要条件です)

### §5.3 驚異の定理の証明
**内容:** ガウス曲率が第一基本形式のみに依存する内的量であることの証明

- **1. ガウスの驚異の定理**
  - Theorem 5.3-1 (ガウスの驚異の定理：ガウス曲率 $K$ は、第一基本形式の係数 $E, F, G$ と、その 2 階までの偏微分だけで表される。すなわち、$K$ は、曲面の内的な量である)
  - Proof (Theorem 5.2-2 により、$K = (ER^1_{212} + FR^2_{212})/(EG - F^2)$ である)
  - Example 5.3-1 (平面と円柱、ヘリコイドとカテノイド：平面は、$E = G = 1$、$F = 0$ で、$K = 0$ である。円柱も、同じ $E, F, G$ をもつから、Theorem 5.3-1 により $K = 0$ である。これは、Example 4.3-1 の直接計算（$\kappa_1\kappa_2 = 1 \cdot 0 = 0$）と一致する)
  - Corollary 5.3-1 (等長写像とガウス曲率：$f: S_1 \to S_2$ が（局所）等長写像ならば、$p \in S_1$ において、 $K_2(f(p)) = K_1(p)$ が成り立つ)
  - Proof (Theorem 3.3-1 により、$p$ の近傍の局所座標 $\sigma_1$ と、$\sigma_2 = f \circ \sigma_1$ で、$E, F, G$ が一致する。Theorem 5.3-1 により、$K$ は、$E, F, G$ だけで決まるから、対応する点での値が一致する)
  - Corollary 5.3-2 (球面は平面に局所等長でない：球面の開集合から、平面の開集合への等長写像は、存在しない)
  - Proof (半径 $r$ の球面では $K = 1/r^2 > 0$（Example 4.3-1）で、平面では $K = 0$ である。等長写像が存在すれば、Corollary 5.3-1 により、$1/r^2 = 0$ となり、矛盾する)
  - Example 5.3-2 (地図の歪み：地球（球面）の一部を、平面の地図に写すとき、距離と角度を、すべて保つことはできない。実際、メルカトル図法は角度を保つが、面積は歪む。また、正積図法は、面積を保つが、角度は歪む)

- **2. 直交座標系でのガウス曲率の公式**
  - Theorem 5.3-2 (直交座標系でのガウス曲率：$F = 0$ のとき、ガウス曲率は、次で与えられる)
  - Proof ($F = 0$ のとき、Theorem 5.2-2 より $K = R^1_{212}/G$ である)
  - Example 5.3-3 (球面とトーラスのガウス曲率：球面では、$E = r^2$、$G = r^2\sin^2\theta$ で、$\sqrt{EG} = r^2\sin\theta$、$G_u/\sqrt{EG} = 2\cos\theta$ であるから、$K = -\dfrac{1}{2r^2\sin\theta}\cdot(-2\sin\theta) = \dfrac{1}{r^2}$ である)
  - Corollary 5.3-3 (E = 1 の場合：$E = 1$、$F = 0$ のとき、 $K = -\frac{(\sqrt{G})_{uu}}{\sqrt{G}}$ が成り立つ)
  - Proof ($E = 1$ のとき、Theorem 5.3-2 の $v$ 微分の項は消え、$\sqrt{EG} = \sqrt{G}$ である)
  - Example 5.3-4 (定曲率の計量：平面の極座標 $ds^2 = dr^2 + r^2d\theta^2$ では、$\sqrt{G} = r$ で $(\sqrt{G})_{rr} = 0$ であるから、$K = 0$ である)
  - Remark (驚異の定理の意義と高次元への一般化：驚異の定理は、「曲面の内側に住む存在が、外の空間を見ずに、自分の世界の曲がり具合を知ることができる」ことを意味します。たとえば、地上で三角形を測量して、角の和が $\pi$ を超えれば、地球が丸いことがわかります（第 7 章のガウス＝ボンネの定理）)

---

## Chapter 6: 測地線
**テーマ:** 曲面上で最も真っ直ぐな曲線

### §6.1 測地線の定義と方程式
**内容:** 曲面上で長さを局所最小化する曲線とその微分方程式

- **1. 測地線の定義**
  - Definition 6.1-1 (測地線：曲面 $S$ 上の曲線 $\gamma(t)$ が、 $\frac{D\gamma'}{dt} = 0$ を満たすとき、すなわち加速度 $\gamma''(t)$ が、各 $t$ で $T_{\gamma(t)}S$ に直交する（$N$ に平行である）とき、$\gamma$ を測地線（geodesic）という)
  - Example 6.1-1 (平面・球面・円柱の測地線：平面では、$\gamma''$ は平面に含まれ、かつ $N$ に平行であるから、$\gamma'' = 0$ で、測地線は、等速の直線である)
  - Proposition 6.1-1 (測地線の速さは一定：測地線 $\gamma$ について、$|\gamma'(t)|$ は定数である)
  - Proof ($\dfrac{d}{dt}|\gamma'|^2 = 2\langle \gamma'', \gamma' \rangle$ で、$\gamma''$ は $N$ に平行、$\gamma'$ は接ベクトルであるから、内積は $0$ である。したがって $|\gamma'|^2$ は定数である)
  - Example 6.1-2 (等速でない曲線：平面上の曲線 $\gamma(t) = (t^2, 0, 0)$ は、直線の像であるが、速さ $2|t|$ が一定でないから、Proposition 6.1-1 により、測地線ではない。測地線は、像だけでなく、パラメータの取り方（等速）も含めた概念である)

- **2. 測地線の方程式と最短性**
  - Theorem 6.1-1 (測地線の方程式：曲線 $\gamma(t) = \sigma(u^1(t), u^2(t))$ が測地線であることは、 $\ddot u^k + \Gamma^k_{ij}\,\dot u^i\dot u^j = 0 \qquad (k = 1, 2)$ が成り立つことと同値である)
  - Proof ($\gamma' = \dot u^k\sigma_k$ に Proposition 5.1-3 を適用すると、$\dfrac{D\gamma'}{dt} = \bigl(\ddot u^m + \Gamma^m_{ki}\dot u^i\dot u^k\bigr)\sigma_m$ である)
  - Example 6.1-3 (極座標と球面座標の測地線の方程式：平面の極座標（Example 5.1-1）では、測地線の方程式は、 $\ddot r - r\dot\theta^2 = 0, \qquad \ddot\theta + \frac{2}{r}\dot r\dot\theta = 0$ である)
  - Theorem 6.1-2 (測地線の存在と一意性：点 $p \in S$ と、接ベクトル $w \in T_pS$ に対し、$\varepsilon > 0$ と、測地線 $\gamma: (-\varepsilon, \varepsilon) \to S$ で、$\gamma(0) = p$、$\gamma'(0) = w$ を満たすものが存在する)
  - Proof ($p = \sigma(u_0^1, u_0^2)$、$w = w^k\sigma_k$ とし、$v^k = \dot u^k$ とおく)
  - Example 6.1-4 (円柱の測地線：円柱 $\sigma(u, v) = (\cos v, \sin v, u)$ では、$E = G = 1$、$F = 0$ で、すべての $\Gamma^k_{ij} = 0$ である。測地線の方程式は $\ddot u = \ddot v = 0$ で、解は、$(u, v) = (u_0 + at, v_0 + bt)$ である)
  - Proposition 6.1-2 (等長写像と測地線：$f: S_1 \to S_2$ が（局所）等長写像ならば、$S_1$ の測地線 $\gamma$ に対し、$f \circ \gamma$ は、$S_2$ の測地線である)
  - Proof (Theorem 3.3-1 により、$\sigma_2 = f \circ \sigma_1$ は $E, F, G$ を共有する。Theorem 5.1-1 により、クリストッフェル記号も等しい)
  - Theorem 6.1-3 (最短曲線は測地線：曲面 $S$ 上の 2 点 $p, q$ を結ぶ曲線のうち、長さが最小のものが存在するとき、その曲線を弧長パラメータで表すと、測地線である)
  - Proof ($\gamma: [a, b] \to S$ を、弧長パラメータ付きの最短曲線とする。その部分曲線も、同じ端点を結ぶ曲線の中で最短であるから、1 つの局所座標に含まれる小区間 $[a', b']$ で、$D\gamma'/dt = 0$ を示せばよい)
  - Example 6.1-5 (球面上の最短曲線：球面上の 2 点を結ぶ最短曲線は、Theorem 6.1-3 により、測地線、すなわち大円の弧である。たとえば、北極と赤道上の点を結ぶ最短曲線は、経線の 4 分の 1 で、長さは $\pi r/2$ である)
  - Remark (測地線と最短曲線の関係：Theorem 6.1-3 の逆は、一般には成り立ちません。測地線は、短い区間では、最短ですが、長くなると最短でなくなることがあります)

### §6.2 測地線の例
**内容:** 球面上の大円や回転面におけるクレローの関係式

- **1. 球面の測地線**
  - Proposition 6.2-1 (球面の測地線は大円：半径 $r$ の球面 $S$ の測地線は、原点を中心とする大円を、等速で動く曲線である)
  - Proof ($p \in S$ と $w \in T_pS$（$w \ne 0$）を任意にとる。$\omega = |w|/r$ として、 $c(t) = \cos(\omega t)\,p + \sin(\omega t)\,\frac{r\,w}{|w|}$ とおく)
  - Example 6.2-1 (大円と航空路：単位球面上で、赤道上の点 $p = (1, 0, 0)$ から、北向き $w = (0, 0, 1)$ に出る測地線は、$c(t) = (\cos t, 0, \sin t)$ で、経線の大円である。また、$w = (0, 1, 0)$ のときは $c(t) = (\cos t, \sin t, 0)$ で、赤道である)

- **2. 回転面の測地線とクレローの関係式**
  - Proposition 6.2-2 (子午線と緯線：回転面について、次が成り立つ。 (1) 子午線 $v = \text{一定}$ は、弧長パラメータで測地線である)
  - Proof (Proposition 5.1-2 より、$E = 1$、$G = h^2$ のとき、$\Gamma^1_{11} = 0$、$\Gamma^2_{11} = 0$、$\Gamma^1_{22} = -hh'$、$\Gamma^2_{12} = h'/h$、$\Gamma^1_{12} = \Gamma^2_{22} = 0$ である)
  - Example 6.2-2 (球面・円柱・トーラスの緯線：球面（$h = r\sin(u/r)$）では、$h' = \cos(u/r) = 0$ となる赤道だけが測地線である緯線である。円柱（$h = 1$）では、すべての緯線（円周）が測地線である。トーラスで、測地線である緯線は、$h'= 0$ となる、最も外側の円と、最も内側の円である)
  - Theorem 6.2-1 (クレローの関係式：回転面上の弧長パラメータ付き測地線 $\gamma(t)$ について、軸からの距離を $\rho = h(u(t))$、$\gamma'$ と緯線の方向（$\sigma_v$ の方向）のなす角を $\psi$ とすると、 $\rho\cos\psi = c \quad (\text{定数})$ が成り立つ)
  - Proof (測地線の方程式の第 2 式は、Proposition 6.2-2 の証明の値で、$\ddot v + \dfrac{2h'}{h}\dot u\dot v = 0$ である)
  - Example 6.2-3 (球面でのクレロー：球面では $\rho = r\sin\theta$ で、クレローの関係式は $r\sin\theta\cos\psi = c$ である。測地線（大円）が、最も北に達する点では、緯線に平行（$\cos\psi = 1$）で、$r\sin\theta_{\min} = c$ となる)
  - Corollary 6.2-1 (測地線の到達範囲と軌道の積分表示：クレローの定数 $c \ne 0$ の測地線は、$h(u) \ge |c|$ の領域にとどまる。また、$h(u) > |c|$ の範囲で、測地線は、 $v - v_0 = \pm\int c\,\frac{du}{h\sqrt{h^2 - c^2}}$ を満たす（$E = 1$）)
  - Proof ($|\cos\psi| \le 1$ から、$|c| = h|\cos\psi| \le h$ である)
  - Example 6.2-4 (鼓形の曲面：くびれのある回転面（カテノイドなど）では、軸からの距離 $h$ は、くびれで最小値 $h_0$ をとる。Corollary 6.2-1 により、$|c| h_0$ の測地線は、$h = |c|$ となる円で折り返し、くびれに達しない)
  - Remark (対称性と保存則：クレローの関係式は、回転面が、軸のまわりの回転で不変であることから生じる保存則です。これは、力学で、回転対称なポテンシャルの下の運動で、角運動量が保存されることに対応しています)

### §6.3 測地的完備性の概念
**内容:** 測地線の延長可能性とホップ＝リノウの定理の概説

- **1. 測地的完備性**
  - Definition 6.3-1 (測地的完備性：正則曲面 $S$ が測地的に完備（geodesically complete）であるとは、$S$ 上の任意の測地線が、定義域を、実数全体 $\mathbb{R}$ に延長できることをいう)
  - Example 6.3-1 (完備な曲面と完備でない曲面：平面、球面（Proposition 6.2-1 の $c(t)$ は、すべての $t$ で定義される）、円柱（Example 6.1-4）は、完備である)
  - Proposition 6.3-1 (閉集合である曲面は完備：正則曲面 $S \subset \mathbb{R}^3$ が、$\mathbb{R}^3$ の閉集合ならば、$S$ は測地的に完備である。特に、コンパクトな正則曲面は完備である)
  - Proof (単位速度の測地線 $\gamma: [0, T) \to S$ が、これ以上延長できない（極大である）ものとし、$T $q$ のまわりの局所座標をとる)
  - Example 6.3-2 (閉集合である曲面の例：球面、トーラスは、コンパクトであるから、完備である。単一葉双曲面 $x^2 + y^2 - z^2 = 1$ は、閉集合であるが、コンパクトでない。それでも、Proposition 6.3-1 により、完備である)

- **2. 内的距離とホップ＝リノウの定理**
  - Definition 6.3-2 (内的距離：連結な正則曲面 $S$ 上の 2 点 $p, q$ に対し、 $d(p, q) = \inf\{L(\gamma)\ :\ \gamma \in \mathcal{C}(p, q)\}$ を、内的距離（intrinsic distance）という)
  - Example 6.3-3 (球面と円柱の内的距離：半径 $r$ の球面では、$d(p, q) = r\arccos(\langle p, q \rangle/r^2)$（大円の弧の長さ）である)
  - Proposition 6.3-2 (内的距離は距離：連結な正則曲面上で、$d$ は距離の公理を満たす。さらに、$d(p, q) \ge |p - q|$ である)
  - Proof (対称性は、曲線を逆向きにたどることによる。三角不等式は、$p$ から $q$ への曲線と、$q$ から $r$ への曲線を、つなげて得る曲線の長さの下限をとることによる)
  - Theorem 6.3-1 (ホップ＝リノウの定理：連結な正則曲面 $S$ について、次の 3 つは同値である。 (1) $S$ は、測地的に完備である)
  - Proof (概略のみを述べる。鍵となるのは、(1) から最短測地線の存在を導く部分である。$p$ を固定する)
  - Example 6.3-4 (完備でない曲面と最短測地線：原点を除いた平面では、2 点 $(1, 0)$ と $(-1, 0)$ の内的距離は $2$ であるが、長さ $2$ の曲線は、原点を通る線分しかなく、曲面上にない。したがって、最短測地線は存在しない。これは、完備でない曲面で、Theorem 6.3-1 の「さらに」の部分が成り立たない例である)
  - Corollary 6.3-1 (コンパクト曲面の最短測地線：連結でコンパクトな正則曲面の、任意の 2 点は、長さが内的距離に等しい測地線で結べる)
  - Proof (コンパクトな曲面は、$\mathbb{R}^3$ の閉集合であるから、Proposition 6.3-1 により完備である。Theorem 6.3-1 を適用すればよい)
  - Example 6.3-5 (球面の対蹠点：球面上の対蹠点 $p, -p$ を結ぶ最短測地線は、$p$ を通る、どの大円の半周でもよく、無数に存在し、長さは $\pi r$ である。一意とは限らない)
  - Remark (完備性の意義と高次元への展望：ホップ＝リノウの定理は、「曲面を、有限の時間で抜け出すことができない」という幾何学的性質が、距離空間としての完備性という、位相的な性質と同値であることを表します。この定理は、一般のリーマン多様体でも成り立ち、微分幾何II（4-7）の中心的な道具です)

---

## Chapter 7: ガウス＝ボンネの定理
**テーマ:** 曲率の積分と位相幾何学の結びつき

### §7.1 測地曲率と角の余剰
**内容:** 曲面上の曲線の測地曲率と測地三角形の内角関係

- **1. 測地曲率**
  - Definition 7.1-1 (測地曲率：曲面 $S$ 上の弧長パラメータ付き曲線 $\gamma(s)$ に対し、 $\gamma'' = k_g\,(N \times \gamma') + k_n\,N$ で定まる $k_g = \langle \gamma'', N \times \gamma' \rangle$ を、測地曲率（geodesic curvature）という)
  - Example 7.1-1 (平面の円と球面の緯線：平面（$N = e_z$）の、半径 $a$ の反時計回りの円では、$\gamma'' $ は中心を向き、$N \times \gamma'$ も中心を向くから、$k_g = 1/a$ である)
  - Proposition 7.1-1 (測地線の特徴づけ：弧長パラメータ付き曲線 $\gamma$ について、次が成り立つ。 (1) $\gamma$ が測地線であることと、$k_g \equiv 0$ は同値である)
  - Proof ($\{\gamma', N \times \gamma', N\}$ は、正規直交基底で、$\langle \gamma'', \gamma' \rangle = 0$ である)
  - Example 7.1-2 (緯線の曲率の分解：球面の緯線（Example 7.1-1）では、$\kappa = 1/(r\sin\theta_0)$ で、$k_g^2 + k_n^2 = \dfrac{\cos^2\theta_0}{r^2\sin^2\theta_0} + \dfrac{1}{r^2} = \dfrac{1}{r^2\sin^2\theta_0}$ と一致する)
  - Theorem 7.1-1 (リウヴィルの公式：$F = 0$ の局所座標 $\sigma(u, v)$（$N = \sigma_u \times \sigma_v/|\sigma_u \times \sigma_v|$）で、弧長パラメータ付き曲線 $\gamma(s) = \sigma(u(s), v(s))$ を考える)
  - Proof ($e_1 = \sigma_u/\sqrt{E}$、$e_2 = \sigma_v/\sqrt{G}$ は、$T_pS$ の正規直交基底で、$N \times e_1 = e_2$、$N \times e_2 = -e_1$ である)
  - Example 7.1-3 (リウヴィルの公式による緯線の計算：球面の緯線 $\theta = \theta_0$、$\varphi = s/(r\sin\theta_0)$ では、$\gamma'$ は $\sigma_\varphi$ の方向を向くから、角は $\pi/2$（一定）で、$d\varphi/ds = 0$ である)

- **2. 測地三角形と角の余剰**
  - Definition 7.1-2 (測地三角形と角の余剰：曲面上の、3 つの測地線の弧で囲まれた、単純な領域 $T$ を、測地三角形（geodesic triangle）という)
  - Example 7.1-4 (平面と球面の八分円：平面の三角形（辺は直線で、測地線である）では、$e(T) = 0$ である。単位球面の第 1 八分円 $\{x, y, z \ge 0\}$ は、3 つの大円の弧で囲まれ、3 つの内角はすべて $\pi/2$ であるから、$e(T) = 3\pi/2 - \pi = \pi/2$ である)
  - Theorem 7.1-2 (ジラールの定理：半径 $r$ の球面上の測地三角形 $T$ の面積は、 $A(T) = r^2\,(\alpha + \beta + \gamma - \pi)$ で与えられる)
  - Proof (単位球面の場合に示す（一般の $r$ は、面積が $r^2$ 倍になることによる）。頂点を $A, B, C$、その対蹠点を $A', B', C'$ とし、$a = A(T)$ とおく)
  - Example 7.1-5 (地球上の三角形：北極と、赤道上の経度差 $90^\circ$ の 2 点を結ぶ測地三角形は、第 1 八分円で、内角の和は $3\pi/2$ である。地球の半径を $r$ とすると、面積は $\pi r^2/2$ で、地表の 1/8 である。小さな三角形では、内角の和は、$\pi$ にほとんど等しい)
  - Remark (測地曲率と角の余剰の意味：測地曲率は、曲面の住人が、曲線の曲がり具合を測る方法です。測地曲率が $0$ の曲線が測地線であるという事実は、「曲がっていない」曲線が、曲面の中では、最短（に近い）曲線であることに対応します)

### §7.2 局所版ガウス＝ボンネの定理
**内容:** 領域における測地曲率とガウス曲率、外角の和の関係

- **1. 外角と局所版ガウス＝ボンネの定理**
  - Definition 7.2-1 (単純領域と外角：1 つの局所座標の像に含まれ、円板と同相な領域 $R$ で、境界 $\partial R$ が、区分的に滑らかな単純閉曲線であるものを、単純領域という。境界は、$R$ が進行方向の左側にあるように（正の向きに）向きづける)
  - Example 7.2-1 (外角の例：平面の正方形を反時計回りに回ると、各頂点で、進行方向が左に $\pi/2$ 曲がるから、外角は $\theta_i = \pi/2$ である。一般に、内角 $\phi_i$ と外角 $\theta_i$ は、$\theta_i = \pi - \phi_i$ を満たす)
  - Theorem 7.2-1 (局所版ガウス＝ボンネの定理：$R$ を、単純領域とし、境界の弧長パラメータ付き滑らかな弧を $\gamma_i$、頂点での外角を $\theta_i$ とする。このとき、 $\iint_R K\,dA + \int_{\partial R}k_g\,ds + \sum_i\theta_i = 2\pi$ が成り立つ)
  - Proof ($R$ を含む局所座標を、直交座標系（$F = 0$）、向きを $N = \sigma_u \times \sigma_v/|\sigma_u \times \sigma_v|$ にとる（各点のまわりに直交座標が存在することは、標準的な事実として認める）)
  - Example 7.2-2 (平面の多角形と球面の極冠：平面の凸 $n$ 角形では、$K = 0$、辺は直線で $k_g = 0$ であるから、$\sum\theta_i = 2\pi$（外角の和は $2\pi$）で、内角の和は $n\pi - 2\pi = (n-2)\pi$ である)

- **2. 局所版の帰結**
  - Corollary 7.2-1 (測地多角形の角の和：単純領域 $R$ の境界が、$n$ 本の測地線の弧からなり、内角が $\phi_1, \dots, \phi_n$ であるとき、 $\iint_R K\,dA = \sum_{i=1}^n\phi_i - (n - 2)\pi$ が成り立つ)
  - Proof (測地線では $k_g = 0$ で、外角は $\theta_i = \pi - \phi_i$ である)
  - Example 7.2-3 (球面と擬球面の三角形：単位球面（$K = 1$）では、$\alpha + \beta + \gamma - \pi = A(T)$ で、Theorem 7.1-2 に一致する)
  - Corollary 7.2-2 (非正曲率の領域での制限：単純領域 $R$ 上で $K \le 0$ のとき、$R$ の境界が、2 つ以下の測地線の弧からなることはない。すなわち、測地線で囲まれた、$1$ 角形（測地的ループ）や $2$ 角形（測地的二角形）は存在しない)
  - Proof (測地的な $n$ 角形（$n = 1, 2$）の内角 $\phi_i > 0$ に Corollary 7.2-1 を適用すると、$\displaystyle\iint_R K\,dA = \sum\phi_i - (n - 2)\pi$ である)
  - Example 7.2-4 (円柱と球面：球面（$K > 0$）には、2 つの半大円で囲まれた月形（測地的二角形）があり、Corollary 7.2-1 により、面積が $\phi_1 + \phi_2 = 2\alpha$ である（Theorem 7.1-2 の証明の月形に一致する）。一方、円柱（$K = 0$）には、測地線で囲まれた二角形は存在しない)
  - Remark (局所版ガウス＝ボンネの定理の意味：この定理は、ガウス曲率の積分という、内的な量が、境界の曲線だけの情報（測地曲率と外角）で、決まることを意味します。平面では $K = 0$ で、閉曲線の回転数の定理に、帰着します)

### §7.3 大域版ガウス＝ボンネの定理
**内容:** 閉曲面のガウス曲率の積分が$2\pi\chi(M)$に等しいという大域的定理

- **1. 三角形分割とオイラー標数**
  - Definition 7.3-1 (三角形分割とオイラー標数：コンパクトな正則曲面 $M$ の三角形分割（triangulation）とは、$M$ を、有限個の三角形領域（各々が 1 つの局所座標に含まれ、辺は滑らかな曲線の弧）に分割して、2 つの三角形が、共通部分をもつとき、それが、共通の頂点 1 つか、共通の辺 1 つであるようにしたものをいう)
  - Example 7.3-1 (球面とトーラスのオイラー標数：球面を、正八面体の形に分割すると、$V = 6$、$E = 12$、$F = 8$ で、$\chi = 2$ である。トーラスを、$3 \times 3$ の格子（周期的に張り合わせたもの）の各正方形を、対角線で 2 つに分けて三角形分割すると、$V = 9$、$E = 27$、$F = 18$ で、$\chi = 0$ である)
  - Proposition 7.3-1 (三角形分割の個数の関係：閉曲面の三角形分割では、$3F = 2E$ で、$\chi(M) = V - F/2$ が成り立つ)
  - Proof (三角形と辺の組（辺が三角形に含まれる）を数える。各三角形は 3 辺をもつから $3F$ 個で、各辺はちょうど 2 つの三角形に含まれるから $2E$ 個である。よって $3F = 2E$ で、$E = 3F/2$ を代入して、$\chi = V - 3F/2 + F = V - F/2$ を得る)
  - Example 7.3-2 (個数の関係の確認：正八面体では $3F = 24 = 2E$ で、$V - F/2 = 6 - 4 = 2$ である。Example 7.3-1 のトーラスでは $3F = 54 = 2E$ で、$V - F/2 = 9 - 9 = 0$ である)

- **2. 大域版ガウス＝ボンネの定理**
  - Theorem 7.3-1 (大域版ガウス＝ボンネの定理：$M$ を、向き付けられたコンパクトな正則曲面（境界なし）とする。このとき、 $\iint_M K\,dA = 2\pi\,\chi(M)$ が成り立つ)
  - Proof ($M$ の三角形分割 $T_1, \dots, T_F$ をとり、各 $T_i$ の境界を、$M$ の向きから定まる正の向きにたどる。$T_i$ に Theorem 7.2-1 を適用して、$i$ について、足し合わせる)
  - Example 7.3-3 (球面とトーラス：半径 $r$ の球面では、$K = 1/r^2$、面積 $4\pi r^2$ で、$\displaystyle\iint K\,dA = 4\pi = 2\pi\cdot 2$ である)
  - Corollary 7.3-1 (種数とガウス曲率の積分、符号による制限：向き付けられた閉曲面 $M$（種数 $g$）について、次が成り立つ。 (1) $\displaystyle\iint_M K\,dA = 4\pi(1 - g)$ である)
  - Proof ((1) $\chi = 2 - 2g$ を、Theorem 7.3-1 に代入する。(2) $K > 0$ ならば、積分は正であるから、$1 - g > 0$ で、$g = 0$ である)
  - Example 7.3-4 (卵形の曲面と、平坦なトーラス：球面を、卵の形に変形しても、ガウス曲率の積分は、$4\pi$ のままである。一方、Corollary 7.3-1 (3) により、$K \equiv 0$ の閉曲面は、トーラスと同相であるが、そのような曲面は、$\mathbb{R}^3$ の中には、存在しない（次の命題）)
  - Proposition 7.3-2 (閉曲面は正曲率の点をもつ：$\mathbb{R}^3$ 内のコンパクトな正則曲面 $M$ は、$K > 0$ の点をもつ。より詳しく、原点から最も遠い点 $p$（$|p| = R$）では、$K(p) \ge 1/R^2$ である)
  - Proof ($M$ はコンパクトであるから、$|x|$ は最大値をとる点 $p$ をもつ。$w \in T_pM$（$|w| = 1$）を任意にとり、$M$ 上の曲線 $\gamma$（$\gamma(0) = p$、$\gamma'(0) = w$、弧長パラメータ）をとる)
  - Example 7.3-5 (トーラスの曲率の符号：トーラスでは、Example 7.3-3 により $\displaystyle\iint K\,dA = 0$ で、Proposition 7.3-2 により、$K > 0$ の点（最も外側の円周）が存在する)
  - Remark (ガウス＝ボンネの定理の意味と一般化：大域版ガウス＝ボンネの定理は、微分幾何（ガウス曲率の積分）と位相幾何（オイラー標数）を結ぶ、最初の深い定理です。曲面をどのように変形しても、ガウス曲率の積分は、$2\pi\chi$ から動きません)
