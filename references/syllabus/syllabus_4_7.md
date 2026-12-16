# 4-7: 微分幾何II

**前提科目:** 3-14（微分幾何I）、4-6（多様体論）

---

## Chapter 1: リーマン計量
**テーマ:** 計量テンソル・ノルム・距離・体積形式・キリング場

### §1.1 リーマン計量の定義と例
**内容:** 内積の滑らかな族としての定義、球面・双曲空間・平坦空間の計量

- **1. リーマン計量の定義と存在**
  - Definition 1.1-1 (リーマン計量：$n$ 次元多様体 $M$ 上の滑らかな $(0,2)$ テンソル場 $g$ が、各点 $p$ で $T_pM$ 上の内積（対称で正定値な双線形形式）を与えるとき、$g$ をリーマン計量（Riemannian metric）、または計量テンソル（metric tensor）という。$g_p(v,w)$ は $g(v,w)$、$\langle v,w\rangle$ とも書く。組 $(M,g)$ をリーマン多様体（Riemannian manifold）という。局所座標 $(x^1,\ldots,x^n)$ に関する成分を次で定める。 $g_{ij} = g\!\left(\frac{\partial}{\partial x^i}, \frac{\partial}{\partial x^j}\right)$ $(g_{ij})$ は各点で正定値な対称行列で、その逆行列の成分を $g^{ij}$ と書く)
  - Example 1.1-1 (ユークリッド空間：$\mathbb{R}^n$ の標準計量は $g_{ij} = \delta_{ij}$ で与えられる。すなわち $\displaystyle g = \sum_i (dx^i)^2$ である。$v = \sum v^i\partial_i$、$w = \sum w^i\partial_i$ に対し $\displaystyle g(v,w) = \sum_i v^iw^i$ となり、標準内積に一致する)
  - Proposition 1.1-1 (計量の存在：任意の滑らかな多様体 $M$ は、リーマン計量をもつ)
  - Proof ($M$ のアトラス $\{(U_\alpha,\varphi_\alpha)\}$ と、それに従属する1の分割 $\{\rho_\alpha\}$（$\mathrm{supp}\,\rho_\alpha \subset U_\alpha$、局所有限）をとる)
  - Example 1.1-2 (同じ多様体の異なる計量：$\mathbb{R}$ 上で $g_1 = dx^2$ と $g_2 = e^{2x}dx^2$ を考える。区間 $[0,1]$ の接ベクトル $\partial_x$ の長さは、$g_1$ では $1$、$g_2$ では $e^x$ である。よって区間 $[0,1]$ の長さは、$g_1$ では $\displaystyle \int_0^1 dx = 1$、$g_2$ では $\displaystyle \int_0^1 e^x\,dx = e - 1$ となる)

- **2. 球面と平坦トーラスの計量**
  - Example 1.1-3 (球面の計量：単位球面 $S^n \subset \mathbb{R}^{n+1}$ の接空間は $T_pS^n = p^{\perp}$ である。各接空間に $\mathbb{R}^{n+1}$ の標準内積を制限したものは、滑らかなベクトル場 $X, Y$ に対して $g(X,Y) = \langle X,Y\rangle$ が滑らかな関数なので、リーマン計量である。これを $S^n$ の標準計量という。 $n = 2$ で球面座標 $(\theta,\phi)$（$0 < \theta < \pi$）をとる。 $(x,y,z) = (\sin\theta\cos\phi, \qquad \sin\theta\sin\phi, \cos\theta)$ 座標ベクトルは次のとおりである。 $\partial_\theta = (\cos\theta\cos\phi, \cos\theta\sin\phi, -\sin\theta), \partial_\phi = (-\sin\theta\sin\phi, \sin\theta\cos\phi, 0)$ これらの内積は $g_{\theta\theta} = 1$、$g_{\theta\phi} = 0$、$g_{\phi\phi} = \sin^2\theta$ である。よって次を得る。 $g = d\theta^2 + \sin^2\theta\, d\phi^2$)
  - Example 1.1-4 (平坦トーラス：$n$ 次元トーラス $T^n = S^1 \times \cdots \times S^1$ では、各 $S^1 = \mathbb{R}/\mathbb{Z}$ の座標 $\theta_i$ は、チャートの取り替えで整数だけ変わる。座標変換 $\theta_i' = \theta_i + m_i$（$m_i \in \mathbb{Z}$）は $d\theta_i' = d\theta_i$ を満たす。したがって $\displaystyle g = \sum_i d\theta_i^2$ はチャートによらずに定まるリーマン計量であり、平坦トーラス（flat torus）の計量という)

- **3. 双曲空間と共形計量**
  - Definition 1.1-2 (双曲空間：上半空間 $\{x = (x^1,\ldots,x^n) \in \mathbb{R}^n : x^n > 0\}$ に、次のリーマン計量を与えたものを双曲空間（hyperbolic space）（上半空間モデル）といい、$\mathbb{H}^n$ と書く。 $g = \frac{1}{(x^n)^2}\sum_{i=1}^n (dx^i)^2$ $n = 2$ のときは上半平面（upper half-plane）といい、座標を $(x,y)$ と書く)
  - Example 1.1-5 (上半平面での長さの測り方：$\mathbb{H}^2$ の点 $(x,y)$ で、接ベクトル $v = \partial_x$ の長さは $\sqrt{g(v,v)} = 1/y$ である。同じ見かけの長さのベクトルでも、$y$ が小さい（境界に近い）ほど長く、$y$ が大きいほど短い。たとえば水平な線分 $\{(t,y) : 0 \le t \le 1\}$ の長さは $1/y$ である)
  - Definition 1.1-3 (共形計量：リーマン計量 $g$ と、滑らかな正値関数 $\lambda$ に対し、$\tilde g = \lambda g$ もリーマン計量である。$\tilde g$ を $g$ に共形（conformal）な計量という。共形な計量は、同じ点の2つのベクトルのなす角を変えない)
  - Example 1.1-6 (ポアンカレ球：単位開球 $B^n = \{x : |x| < 1\}$ 上の計量 $g_B = \frac{4}{(1-|x|^2)^2}\sum_{i=1}^n (dx^i)^2$ は、標準計量に共形である。原点では倍率が $4$ なので、ベクトル $v$ の長さは標準の長さの $2$ 倍である。原点から $(r,0,\ldots,0)$（$0 < r < 1$）への線分の長さは次のようになる。 $\int_0^r \frac{2}{1-t^2}\,dt = \log\frac{1+r}{1-r}$ これは $r \to 1$ で発散する。有限の標準距離にある境界に、この計量では無限に遠ざかることがわかる。この計量が上半空間の計量と同じ空間を表すことは、Example 1.3-3 で（$n = 2$ で）確かめる)
  - Remark (時空の計量：一般相対性理論では、時空は4次元の多様体で、各点の接空間に符号が $(-,+,+,+)$ の計量が与えられます。正定値でない計量はローレンツ計量とよばれ、光の進み方や時間の流れを決めます。本コースでは、正定値の場合を扱います)

### §1.2 計量から誘導される距離と体積形式
**内容:** 測地的距離の定義、リーマン体積形式の構成

- **1. 曲線の長さ**
  - Definition 1.2-1 (曲線の長さ：連続な曲線 $c : [a,b] \to M$ に対し、区間の分割 $a = t_0 < \cdots < t_k = b$ があって、各 $[t_{i-1},t_i]$ 上で滑らかなとき、$c$ は区分的に滑らか（piecewise smooth）であるという。リーマン多様体 $(M,g)$ 上の区分的に滑らかな曲線 $c$ に対し、$|c'(t)| = \sqrt{g(c'(t),c'(t))}$ を速さといい、次を $c$ の長さ（length）という。 $L(c) = \int_a^b |c'(t)|\,dt$)
  - Example 1.2-1 (球面の緯線：$S^2$ の緯線 $c(t) = (\theta_0, t)$（$0 \le t \le 2\pi$）を考える。$g = d\theta^2 + \sin^2\theta\,d\phi^2$ より $c' = \partial_\phi$ の速さは $\sin\theta_0$ なので、次のようになる。 $L(c) = \int_0^{2\pi}\sin\theta_0\,dt = 2\pi\sin\theta_0$ 赤道（$\theta_0 = \pi/2$）では $2\pi$、極に近づくと $0$ に近づく)
  - Proposition 1.2-1 (再パラメータ化に対する不変性：$\tau : [\tilde a,\tilde b] \to [a,b]$ が区分的に滑らかな全単射で $\tau' \ne 0$ のとき、$L(c\circ\tau) = L(c)$ が成り立つ)
  - Proof (連鎖律より $(c\circ\tau)'(s) = \tau'(s)\,c'(\tau(s))$ なので、速さは $|\tau'(s)|\,|c'(\tau(s))|$ である)

- **2. リーマン距離**
  - Definition 1.2-2 (リーマン距離：連結なリーマン多様体 $(M,g)$ の2点 $p, q$ に対し、次をリーマン距離（Riemannian distance）という。 $d_g(p,q) = \inf\{L(c) : c \text{ は } p \text{ から } q \text{ への区分的に滑らかな曲線}\}$ 混乱のないときは $d(p,q)$ と書く)
  - Example 1.2-2 (ユークリッド空間：$\mathbb{R}^n$ の標準計量で、$p$ から $q$ への任意の曲線 $c$ に対し $L(c) = \int_a^b|c'|\,dt \ge \left|\int_a^bc'\,dt\right| = |q-p|$ である。線分の長さは $|q-p|$ なので、$d(p,q) = |q-p|$ となる)
  - Example 1.2-3 (上半平面の鉛直線：$\mathbb{H}^2$ の2点 $(0,1)$ と $(0,y_1)$（$y_1 > 1$）を結ぶ曲線 $c = (x(t),y(t))$ の速さは $\sqrt{x'^2+y'^2}/y \ge |y'|/y$ なので $L(c) \ge \int_a^b\frac{|y'|}{y}\,dt \ge \left|\int_a^b\frac{y'}{y}\,dt\right| = \log y_1$ である。鉛直線分 $c(t) = (0,t)$（$1 \le t \le y_1$）の長さは $\displaystyle \int_1^{y_1}dt/t = \log y_1$ なので、$d((0,1),(0,y_1)) = \log y_1$ となる)
  - Theorem 1.2-1 (リーマン距離は距離であり、位相を定める：連結なリーマン多様体 $(M,g)$ で、$d_g$ は $M$ 上の距離であり、$d_g$ が定める位相は $M$ の多様体としての位相と一致する)
  - Proof (対称性は曲線を逆にたどればよく、三角不等式は2つの曲線をつなげればよい。$d(p,p) = 0$ も明らかである。残りは $p \ne q$ のとき $d(p,q) > 0$ であることと、位相の一致である)

- **3. 体積形式**
  - Definition 1.2-3 (リーマン体積形式：向きづけられた $n$ 次元リーマン多様体 $(M,g)$ で、正の向きのチャート $(x^1,\ldots,x^n)$ に対し、次の $n$ 次形式をリーマン体積形式（Riemannian volume form）、または体積要素（volume element）といい、$dV_g$、$dV$、$\mathrm{vol}_g$ と書く。 $dV = \sqrt{\det(g_{ij})}\;dx^1\wedge\cdots\wedge dx^n$ コンパクトな $M$ に対し、$\displaystyle \mathrm{Vol}(M) = \int_M dV$ を体積という)
  - Example 1.2-4 (ユークリッド空間と上半平面の体積形式：$\mathbb{R}^n$ では $g_{ij} = \delta_{ij}$ なので、$dV = dx^1\wedge\cdots\wedge dx^n$ で、立方体 $[0,1]^n$ の体積は $1$ である。上半平面 $H = \{y > 0\}$、$g = (dx^2 + dy^2)/y^2$ では、$\det(g_{ij}) = y^{-4}$ なので、次を得る。 $dV = \frac{dx\wedge dy}{y^2}$ 領域 $\{0 < x < 1,\ y > 1\}$ の体積は、$\displaystyle \int_0^1dx\int_1^\infty\frac{dy}{y^2} = 1$ である)
  - Proposition 1.2-2 (座標によらないこと：体積形式は、正の向きのチャートの選び方によらず、どこでも $0$ でない $n$ 次の滑らかな形式を定める。正の向きの正規直交基底 $e_1,\ldots,e_n$ に対して $dV(e_1,\ldots,e_n) = 1$ である)
  - Proof (正の向きの2つのチャート $x$、$y$ の座標変換のヤコビ行列を $J = (\partial x^i/\partial y^a)$ とする。$\det J > 0$ である)
  - Example 1.2-5 (球面の面積：$S^2$ の座標 $(\theta,\phi)$ では $\det g_{ij} = \sin^2\theta$ なので、$dV = \sin\theta\,d\theta\wedge d\phi$ である。座標がカバーしない1本の子午線は面積 $0$ なので、全面積は次のとおりである。 $\mathrm{Vol}(S^2) = \int_0^{2\pi}\!\!\int_0^\pi\sin\theta\,d\theta\,d\phi = 4\pi$)
  - Example 1.2-6 (上半平面の面積要素：$\mathbb{H}^2$ では $\det g_{ij} = y^{-4}$ なので、$dV = y^{-2}dx\wedge dy$ である。無限に広がる領域 $\{|x| < 1,\ y > 1\}$ の面積は、次のように有限になる。 $\int_{-1}^1\!\!\int_1^\infty\frac{dy}{y^2}\,dx = 2$ ユークリッド計量では、この領域の面積は無限大である)
  - Remark (向きづけ不可能な多様体の体積：メビウスの帯のように向きづけ不可能な多様体では、$n$ 次の形式としての体積形式は定義できません。しかし、各座標で $\sqrt{\det g_{ij}}\,|dx^1\cdots dx^n|$ とおいた「密度」はチャートによらずに定まり、体積は測れます)

### §1.3 計量の引き戻しと等長写像
**内容:** 等長写像・局所等長写像の定義と例

- **1. 引き戻し計量**
  - Definition 1.3-1 (引き戻し計量：はめ込み $f : M \to N$（各点で $df_p$ が単射）と、$N$ のリーマン計量 $h$ に対し、次で定まる $M$ 上の $(0,2)$ テンソル場 $f^*h$ を引き戻し計量（pullback metric）、または誘導計量（induced metric）という。 $(f^*h)_p(v,w) = h_{f(p)}(df_p\,v,\ df_p\,w)$ 局所座標では $\displaystyle (f^*h)_{ij} = \sum_{k,l} h_{kl}(f)\,\dfrac{\partial f^k}{\partial x^i}\dfrac{\partial f^l}{\partial x^j}$ である)
  - Example 1.3-1 (極座標：$f : (0,\infty)\times\mathbb{R} \to \mathbb{R}^2$、$f(r,\theta) = (r\cos\theta, r\sin\theta)$ は、ヤコビ行列式が $r \ne 0$ のはめ込みである。$df(\partial_r) = (\cos\theta,\sin\theta)$、$df(\partial_\theta) = (-r\sin\theta, r\cos\theta)$ の内積を計算すると、$g_{rr} = 1$、$g_{r\theta} = 0$、$g_{\theta\theta} = r^2$ である。よって標準計量の引き戻しは次のようになる。 $f^*g_{\mathrm{std}} = dr^2 + r^2d\theta^2$)
  - Proposition 1.3-1 (引き戻しの性質：$f^*h$ は $M$ 上のリーマン計量である。また、はめ込み $k : L \to M$ に対し $(f\circ k)^*h = k^*(f^*h)$ が成り立つ)
  - Proof (成分の公式より $f^*h$ は滑らかで対称である。$v \ne 0$ のとき、$df_p v \ne 0$（$df_p$ は単射）なので $(f^*h)(v,v) = h(df_pv,df_pv) > 0$ である)

- **2. 等長写像と局所等長写像**
  - Definition 1.3-2 (等長写像・局所等長写像：リーマン多様体の間の局所微分同相 $f : (M,g) \to (N,h)$ が $f^*h = g$ を満たすとき、局所等長写像（local isometry）という。さらに $f$ が微分同相なら、等長写像（isometry）という。等長写像で結ばれる $(M,g)$ と $(N,h)$ は等長（isometric）であるという)
  - Example 1.3-2 (円柱の展開：円柱 $C = \{x^2+y^2 = 1\} \subset \mathbb{R}^3$ に誘導計量を与え、平面 $\mathbb{R}^2$ に標準計量を与える。 $f(s,t) = (\cos s, \sin s, t)$ の微分は $df(\partial_s) = (-\sin s,\cos s,0)$、$df(\partial_t) = (0,0,1)$ で、これらは正規直交である。よって $f^*g_C = ds^2 + dt^2$ となり、$f$ は局所等長写像である。$f(s+2\pi,t) = f(s,t)$ なので、$f$ は単射でなく、等長写像ではない。紙を円柱に丸めても、紙の上で測った長さは変わらないことに対応する)
  - Proposition 1.3-2 (長さと距離の保存：局所等長写像 $f : (M,g) \to (N,h)$ と曲線 $c$ に対し、$L_h(f\circ c) = L_g(c)$ である。等長写像ならば、さらに $d_h(f(p),f(q)) = d_g(p,q)$ が成り立つ)
  - Proof ($(f\circ c)' = df(c')$ であり、$h(df\,c',df\,c') = g(c',c')$ なので、速さが等しい。よって長さが等しい)
  - Example 1.3-3 (ケーリー変換：複素数 $z = x+iy$ を平面の点とみなし、$f(z) = (z-i)/(z+i)$ とおく。$|f(z)| < 1$ は $|z-i| < |z+i|$、すなわち $y > 0$ と同値である。逆写像 $w \mapsto i(1+w)/(1-w)$ も正則なので、$f$ は上半平面 $\mathbb{H}^2$ から単位円板 $B^2$ への微分同相である。 $df$ は接ベクトルを $f'(z) = 2i/(z+i)^2$ 倍するので、$|f'(z)| = 2/|z+i|^2$ である。また $|z+i|^2 - |z-i|^2 = 4y$ より $1-|f(z)|^2 = 4y/|z+i|^2$ である。ポアンカレ円板の計量 $g_B = 4|dw|^2/(1-|w|^2)^2$ の引き戻しは、$v$ に対して次の値をとる。 $(f^*g_B)(v,v) = \frac{4\,|f'(z)|^2|v|^2}{(1-|f(z)|^2)^2} = \frac{4\cdot 4|z+i|^{-4}|v|^2}{16y^2|z+i|^{-4}} = \frac{|v|^2}{y^2}$ これは上半平面の計量 $g_{\mathbb{H}}(v,v)$ に等しい。よって $f$ は等長写像で、2つのモデルは同じリーマン多様体である)

- **3. 等長変換群**
  - Definition 1.3-3 (等長変換群：リーマン多様体 $(M,g)$ から自身への等長写像全体の集合を、合成を積として等長変換群（isometry group）といい、$\mathrm{Isom}(M,g)$ と書く)
  - Example 1.3-4 (ユークリッド空間：$A \in O(n)$、$b \in \mathbb{R}^n$ に対し、$f(x) = Ax + b$ は微分が $A$ で、$\langle Av,Aw\rangle = \langle v,w\rangle$ を満たす。よって $\mathrm{Isom}(\mathbb{R}^n)$ の元である。これらで等長変換がすべて尽くされることは、§3.3 で示す)
  - Example 1.3-5 (球面：$A \in O(n+1)$ は $S^n$ を $S^n$ に写す微分同相で、逆写像は $A^{-1}$ である。$p \in S^n$ での微分は $A|_{p^\perp} : p^\perp \to (Ap)^\perp$ で、内積を保つ。よって $O(n+1) \subset \mathrm{Isom}(S^n)$ である)
  - Proposition 1.3-3 (双曲平面の等長変換：実数 $a,b,c,d$（$ad-bc = 1$）に対し、次は上半平面 $\mathbb{H}^2$ の等長変換である。 $f(z) = \frac{az+b}{cz+d}$)
  - Proof ($(az+b)(c\bar z+d)$ の虚部は $(ad-bc)\,\mathrm{Im}\,z$ なので $\mathrm{Im}\,f(z) = \frac{\mathrm{Im}\,z}{|cz+d|^2}$ である)
  - Example 1.3-6 (上半平面の対称性：平行移動 $z \mapsto z + b$、拡大 $z \mapsto \lambda z$（$\lambda > 0$）、反転 $z \mapsto -1/z$ は、それぞれ $(a,b,c,d) = (1,b,0,1)$、$(\sqrt\lambda,0,0,1/\sqrt\lambda)$、$(0,-1,1,0)$ の場合である。任意の点 $(x,y)$ は、$z \mapsto (z-x)/y$ によって点 $i = (0,1)$ に移る。したがって $\mathbb{H}^2$ のどの2点も等長変換で移り合い、空間はどの点から見ても同じ姿をしている)
  - Remark (地図の歪み：平面から球面の一部への等長写像は存在しません。実際、等長写像で保たれる量にガウス曲率があり（3-14 微分幾何I の Corollary 5.3-2）、球面は曲率が $1$、平面は $0$ です。地図に歪みが避けられないのは、このためです)

### §1.4 キリング場と等長変換群
**内容:** 等長変換群の定義と例、キリング場の定義とキリング方程式、キリング場のリー代数

- **1. キリング場の定義**
  - Definition 1.4-1 (キリング場：リーマン多様体 $(M,g)$ のベクトル場 $X$ が次を満たすとき、キリング場（Killing field）、またはキリングベクトル場（Killing vector field）という。 $\mathcal{L}_Xg = 0$)
  - Example 1.4-1 (ユークリッド平面のキリング場：$\mathbb{R}^2$、$g = dx\otimes dx + dy\otimes dy$ で、平行移動の場 $\partial_x$ では、$\mathcal{L}_{\partial_x}dx = d(1) = 0$ などにより、$\mathcal{L}_{\partial_x}g = 0$ である。回転の場 $X = -y\partial_x + x\partial_y$ では、$\mathcal{L}_Xdx = d(Xx) = -dy$、$\mathcal{L}_Xdy = d(Xy) = dx$ なので、次を得る。 $\mathcal{L}_Xg = -dy\otimes dx - dx\otimes dy + dx\otimes dy + dy\otimes dx = 0$ 一方、拡大の場 $Z = x\partial_x + y\partial_y$ では、$\mathcal{L}_Zdx = dx$、$\mathcal{L}_Zdy = dy$ で、$\mathcal{L}_Zg = 2g \ne 0$ なので、キリング場でない)
  - Proposition 1.4-1 (キリング場とフロー：$X$ のフローを $\theta_t$ とする。$X$ がキリング場であることと、すべての $\theta_t$ が（定義されている範囲で）局所等長写像であること、すなわち $\theta_t^*g = g$ は同値である)
  - Proof ($\theta_{t+s} = \theta_s\circ\theta_t$ より $\theta_{t+s}^*g = \theta_t^*(\theta_s^*g)$ である。$s$ で微分して $s = 0$ とおくと、次を得る)
  - Example 1.4-2 (平行移動と回転：$\mathbb{R}^n$ で $\partial_i$ のフローは平行移動 $x \mapsto x + te_i$ で、これは Example 1.3-4 の等長変換である。また $X = x^i\partial_j - x^j\partial_i$ のフローは、$(x^i,x^j)$ 平面での角度 $t$ の回転で、直交行列による変換なので等長変換である。Proposition 1.4-1 より、これらはキリング場である)

- **2. キリング方程式**
  - Proposition 1.4-2 (キリング方程式：局所座標で $X = X^k\partial_k$ とする。$\mathcal{L}_Xg$ の成分は次で与えられる。 $(\mathcal{L}_Xg)_{ij} = X^k\frac{\partial g_{ij}}{\partial x^k} + g_{kj}\frac{\partial X^k}{\partial x^i} + g_{ik}\frac{\partial X^k}{\partial x^j}$ したがって $X$ がキリング場であることは、すべての $i,j$ でこの式が $0$ になることと同値である。これをキリング方程式（Killing equation）という)
  - Proof (4-6 多様体論 の Theorem 5.4-2 より、$(\mathcal{L}_Xg)(Y,Z) = X(g(Y,Z)) - g([X,Y],Z) - g(Y,[X,Z])$ である。$Y = \partial_i$、$Z = \partial_j$ を代入する)
  - Example 1.4-3 (球面上の判定：$S^2$ で $g = d\theta^2 + \sin^2\theta\,d\phi^2$ とする。$X = \partial_\phi$ では $X^k$ が定数で、$g_{ij}$ が $\phi$ によらないので、すべての成分が $0$ である。よって $\partial_\phi$ はキリング場である（軸のまわりの回転）。一方 $X = \partial_\theta$ では $(\mathcal{L}_Xg)_{\phi\phi} = \partial_\theta(\sin^2\theta) = 2\sin\theta\cos\theta$ は $\theta \ne \pi/2$ で $0$ でない。よって $\partial_\theta$ はキリング場でない)
  - Example 1.4-4 (上半平面のキリング場：$\mathbb{H}^2$ で $g_{ij} = y^{-2}\delta_{ij}$ とする。次の3つはキリング場である。 (1) $\partial_x$：$g_{ij}$ が $x$ によらないので成立する。 (2) $x\partial_x + y\partial_y$：$X^k\partial_k(y^{-2}) = y\cdot(-2y^{-3}) = -2y^{-2}$ で、$\partial_iX^k = \delta_i^k$ より残りの項の和は $2y^{-2}\delta_{ij}$ である。合計は $0$ になる。 (3) $X = (x^2-y^2)\partial_x + 2xy\,\partial_y$：$X^k\partial_k(y^{-2}) = -4xy^{-2}$ である。$\partial_xX^x = \partial_yX^y = 2x$、$\partial_xX^y = 2y$、$\partial_yX^x = -2y$ より、$(x,x)$ 成分と $(y,y)$ 成分は $-4xy^{-2} + 2y^{-2}\cdot 2x = 0$、$(x,y)$ 成分は $y^{-2}(2y-2y) = 0$ となる。これらのフローは、順に平行移動、拡大、そして Proposition 1.3-3 の等長変換の1パラメータ族にあたる)

- **3. キリング場のリー代数**
  - Proposition 1.4-3 (括弧積で閉じること：$X,Y$ がキリング場ならば、$[X,Y]$ もキリング場である)
  - Proof (4-6 多様体論 の Theorem 5.4-2 より、$X$ がキリング場であることは、任意のベクトル場 $A,B$ に対して次が成り立つことと同値である。 $X\,g(A,B) = g([X,A],B) + g(A,[X,B])$ $Z = [X,Y]$ とおく)
  - Definition 1.4-2 (キリング場のリー代数：$(M,g)$ のキリング場全体の集合を、リー括弧積とともに考えたものを、キリング場のリー代数（Lie algebra of Killing fields）といい、$\mathfrak{kill}(M,g)$ と書く。これは実線形空間で、括弧積は双線形、反対称で、ヤコビ恒等式（4-6 多様体論 の Proposition 4.4-2）を満たす)
  - Example 1.4-5 (平面のキリング場：$\mathbb{R}^2$ のキリング場 $P = \partial_x$、$Q = \partial_y$、$R = x\partial_y - y\partial_x$ の括弧積は次のとおりである。 $[P,Q] = 0, [P,R] = \partial_y = Q, [Q,R] = -\partial_x = -P$ よって $\mathrm{span}\{P,Q,R\}$ は括弧積で閉じた3次元のリー代数である)
  - Example 1.4-6 (球面のキリング場：$A$ を $(n+1)$ 次の歪対称行列とし、$\mathbb{R}^{n+1}$ 上のベクトル場 $X_A(x) = Ax$ を考える。$\langle Ax,x\rangle = 0$ なので、$X_A$ は $S^n$ に接する。フローは $x \mapsto e^{tA}x$ で、$e^{tA} \in O(n+1)$ である。Example 1.3-5 と Proposition 1.4-1 より、$X_A|_{S^n}$ は $S^n$ のキリング場である。成分で書くと $X_A = \sum A_{ij}x^j\partial_i$ で、$x^i\partial_j - x^j\partial_i$ が基底になる。直接計算すると $[X_A,X_B] = X_{BA-AB}$ となり、これらは $n(n+1)/2$ 次元のリー代数をなす)
  - Remark (対称性と保存量：ユークリッド空間のキリング場は、平行移動と回転です。物理では、平行移動対称性から運動量が、回転対称性から角運動量が保存されます。一般のリーマン多様体でも、キリング場 $X$ があると、測地線に沿って $g(c',X)$ が一定になります)

---

## Chapter 2: レビ＝チビタ接続と共変微分
**テーマ:** 接続の公理・ねじれなし・計量的・クリストッフェル記号

### §2.1 アフィン接続の定義
**内容:** ベクトル場の共変微分の公理的定義

- **1. アフィン接続の公理**
  - Definition 2.1-1 (アフィン接続：対応 $\nabla : \mathfrak{X}(M)\times\mathfrak{X}(M) \to \mathfrak{X}(M)$、$(X,Y) \mapsto \nabla_XY$ が、次の3つの条件を満たすとき、$\nabla$ を $M$ 上のアフィン接続（affine connection）という。$\nabla_XY$ を $Y$ の $X$ 方向の共変微分（covariant derivative）という。 (1) $\nabla_{fX+hX'}Y = f\nabla_XY + h\nabla_{X'}Y$（$f,h \in C^\infty(M)$）。 (2) $\nabla_X(aY+bY') = a\nabla_XY + b\nabla_XY'$（$a,b \in \mathbb{R}$）。 (3) $\nabla_X(fY) = (Xf)\,Y + f\,\nabla_XY$（積の法則）)
  - Example 2.1-1 (ユークリッド空間の標準接続：$\mathbb{R}^n$ で $\displaystyle \nabla_XY = \sum_kX(Y^k)\,\partial_k$ と定める。(1) は $X(Y^k) = \sum X^i\partial_iY^k$ が $X$ について関数係数で線形であることから、(2) は微分の線形性から従う。(3) は $X(fY^k) = (Xf)Y^k + fX(Y^k)$ による。この接続を標準接続（standard connection）という)
  - Proposition 2.1-1 (局所性：$(\nabla_XY)_p$ は、$X_p$ と、$p$ の近傍での $Y$ の値だけで決まる)
  - Proof ($X_p = 0$ ならば $(\nabla_XY)_p = 0$ を示す。$p$ を含むチャート $U$ で $X = \sum X^i\partial_i$ と書き、$p$ の近くで $1$、$U$ の中に台をもつ隆起関数 $\psi$ をとる)

- **2. クリストッフェル記号**
  - Definition 2.1-2 (クリストッフェル記号：局所座標 $(x^1,\ldots,x^n)$ に対し、次で定まる関数 $\Gamma^k_{ij}$ を、この座標に関するクリストッフェル記号（Christoffel symbols）、または接続係数（connection coefficients）という。 $\nabla_{\partial_i}\partial_j = \sum_k\Gamma^k_{ij}\,\partial_k$)
  - Example 2.1-2 (極座標：$\mathbb{R}^2\setminus\{0\}$ の標準接続を、極座標 $(r,\theta)$ で書く。$\partial_r = (\cos\theta,\sin\theta)$、$\partial_\theta = (-r\sin\theta,r\cos\theta)$ を、成分ごとに微分する。 $\nabla_{\partial_r}\partial_r = 0, \nabla_{\partial_r}\partial_\theta = (-\sin\theta,\cos\theta) = \tfrac1r\partial_\theta, \nabla_{\partial_\theta}\partial_r = (-\sin\theta,\cos\theta) = \tfrac1r\partial_\theta, \nabla_{\partial_\theta}\partial_\theta = (-r\cos\theta,-r\sin\theta) = -r\,\partial_r$ よって、$\Gamma^r_{\theta\theta} = -r$、$\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = 1/r$ で、他は $0$ である。直交座標では $\Gamma = 0$ でも、座標を変えると記号が現れる)
  - Proposition 2.1-2 (成分表示と接続の差：(1) 局所座標で、共変微分の成分は次のように表される。 $(\nabla_XY)^k = \sum_iX^i\frac{\partial Y^k}{\partial x^i} + \sum_{i,j}\Gamma^k_{ij}X^iY^j$ (2) 2つのアフィン接続 $\nabla,\nabla'$ に対し、$D(X,Y) = \nabla_XY - \nabla'_XY$ は $(1,2)$ テンソル場である)
  - Proof ((1) $Y = \sum Y^j\partial_j$ に公理 (1)、(2)、(3) を順に適用すると、$\displaystyle \nabla_XY = \sum_jX(Y^j)\partial_j + \sum_jY^j\nabla_X\partial_j$ である)

- **3. 曲線に沿う共変微分と平行移動**
  - Definition 2.1-3 (曲線に沿う共変微分：$c$ に沿うベクトル場 $V(t) = \sum V^k(t)\partial_k|_{c(t)}$ に対し、次で定まる $c$ に沿うベクトル場を $V$ の共変微分（covariant derivative along the curve）といい、$\dfrac{DV}{dt}$ または $D_tV$ と書く。 $\frac{DV}{dt} = \sum_k\Bigl(\frac{dV^k}{dt} + \sum_{i,j}\Gamma^k_{ij}(c(t))\,\frac{dc^i}{dt}\,V^j\Bigr)\partial_k$)
  - Example 2.1-3 (極座標での共変微分：$\mathbb{R}^2\setminus\{0\}$、$g = dr^2 + r^2d\theta^2$ では、$\Gamma^r_{\theta\theta} = -r$、$\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = 1/r$ である。単位円 $c(t) = (r,\theta) = (1,t)$ に沿う $V = \partial_\theta$ では、$V^r = 0$、$V^\theta = 1$、$c' = \partial_\theta$ なので、次を得る。 $\frac{DV}{dt} = \Gamma^r_{\theta\theta}\,\partial_r = -\partial_r$ これは、ユークリッド空間で、$V(t) = (-\sin t,\cos t)$ を微分した $V' = (-\cos t,-\sin t) = -\partial_r$ に一致する)
  - Proposition 2.1-3 (共変微分の特徴づけ：$D_t$ は、次の3条件で一意に定まる。特に、座標によらない。 (1) $D_t(aV + bW) = aD_tV + bD_tW$（$a,b \in \mathbb{R}$）。 (2) $D_t(fV) = f'V + fD_tV$（$f$ は $I$ 上の滑らかな関数）。 (3) $V(t) = Y(c(t))$ と、ベクトル場 $Y$ の $c$ への制限で書けるとき、$D_tV = \nabla_{c'(t)}Y$ である)
  - Proof (定義の式が (1)、(2) を満たすことは明らかである。(3) は、$V^k(t) = Y^k(c(t))$ のとき $dV^k/dt = \sum c'^i\partial_iY^k$ なので、Proposition 2.1-2 (1) の式と一致する)
  - Definition 2.1-4 (平行なベクトル場：$c$ に沿うベクトル場 $V$ が $\frac{DV}{dt} = 0$ を満たすとき、$V$ は $c$ に沿って平行（parallel）であるという)
  - Example 2.1-4 (平行なベクトル場の例：ユークリッド空間では $\Gamma = 0$ なので、$DV/dt = dV/dt$ で、平行なベクトル場は、定数ベクトル場である。一方、極座標の単位円 $c(t) = (1,t)$ に沿う $V = \partial_\theta$ では、$DV/dt = -\partial_r \ne 0$ なので、平行でない)
  - Theorem 2.1-1 (平行移動：滑らかな曲線 $c : [a,b] \to M$ と、$v \in T_{c(a)}M$ に対し、$V(a) = v$ を満たす $c$ に沿う平行なベクトル場 $V$ が、ただ1つ存在する。写像 $P_c : T_{c(a)}M \to T_{c(b)}M$、$v \mapsto V(b)$ は線形同型である。これを $c$ に沿う平行移動（parallel transport）という)
  - Proof ($c$ が1つのチャートに入るとき、平行の条件は $\frac{dV^k}{dt} = -\sum_{i,j}\Gamma^k_{ij}(c(t))\,\frac{dc^i}{dt}\,V^j$ である)
  - Example 2.1-5 (極座標での平行移動：標準接続で、単位円周 $c(t) = (r,\theta) = (1,t)$ に沿う平行なベクトル場 $V = V^r\partial_r + V^\theta\partial_\theta$ を調べる。Example 2.1-2 の記号を使うと、平行の条件は次のとおりである。 $\frac{dV^r}{dt} - V^\theta = 0, \frac{dV^\theta}{dt} + V^r = 0$ 初期値 $V(0) = \partial_r$ の解は $V^r = \cos t$、$V^\theta = -\sin t$ である。直交座標で書くと $V = \cos t\,(\cos t,\sin t) - \sin t\,(-\sin t,\cos t) = (1,0)$ となり、定ベクトルである。標準接続での平行移動は、ベクトルをそのまま平行に動かすことに一致する)
  - Remark (平行移動は経路に依存する：ユークリッド空間では、ベクトルを運ぶ経路によらず、同じ点には同じベクトルが着きます。しかし、一般の接続では、2点を結ぶ経路が違うと、運ばれた先のベクトルが違うことがあります)

### §2.2 ねじれテンソルと計量的条件
**内容:** ねじれなし・計量的の2条件によるレビ＝チビタ接続の一意性定理

- **1. ねじれテンソル**
  - Definition 2.2-1 (ねじれテンソル：アフィン接続 $\nabla$ に対し、次で定まる $T$ をねじれテンソル（torsion tensor）という。 $T(X,Y) = \nabla_XY - \nabla_YX - [X,Y]$ $T = 0$ のとき、$\nabla$ はねじれなし（torsion-free）であるという)
  - Example 2.2-1 (極座標でのねじれ：$\mathbb{R}^2$ の標準接続は、デカルト座標で $\Gamma = 0$ で、ねじれなしである。極座標では、$\Gamma^r_{\theta\theta} = -r$、$\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = 1/r$（他は $0$）で、下付き添字について対称なので、$T = 0$ である。ねじれはテンソルなので、座標によらず $0$ である)
  - Proposition 2.2-1 (ねじれの性質：$T$ は $(1,2)$ テンソル場で、反対称である。$\nabla$ がねじれなしであることは、すべての座標でクリストッフェル記号が次を満たすことと同値である。 $\Gamma^k_{ij} = \Gamma^k_{ji}$)
  - Proof (反対称性は定義から明らかである。$T(fX,Y) = f\nabla_XY - (Yf)X - f\nabla_YX - f[X,Y] + (Yf)X = fT(X,Y)$ となり、$Y$ についても同様なので、$T$ は関数係数で双線形である)
  - Example 2.2-2 (ねじれのある接続：標準接続は $\Gamma = 0$ なのでねじれなしである。一方、$\mathbb{R}^3$ の直交座標で $\Gamma^k_{ij} = \epsilon_{ijk}$（$\epsilon_{ijk}$ は完全反対称記号）と定めた接続を $\nabla'$ とする。Proposition 2.1-2 (2) より、これはアフィン接続である（標準接続に、テンソル $\epsilon_{ijk}$ を加えたもの）。ねじれは $T^k_{ij} = \epsilon_{ijk} - \epsilon_{jik} = 2\epsilon_{ijk}$ で、$0$ ではない。たとえば $T(\partial_1,\partial_2) = 2\partial_3$ である)

- **2. 計量と整合する接続**
  - Definition 2.2-2 (計量的な接続：リーマン多様体 $(M,g)$ のアフィン接続 $\nabla$ が、任意のベクトル場 $X,Y,Z$ に対して次を満たすとき、$g$ と整合する、または計量的（metric）であるという。 $X\,g(Y,Z) = g(\nabla_XY,Z) + g(Y,\nabla_XZ)$)
  - Example 2.2-3 (計量的でない接続：$\mathbb{R}^2$、$g = \delta$ で、$\Gamma^1_{11} = 1$（他は $0$）の接続は、ねじれなしだが、$i = k = l = 1$ で、次のとおり、計量的の条件が成り立たない。 $0 = \frac{\partial g_{11}}{\partial x^1} \ne 2\Gamma^1_{11}g_{11} = 2$ 標準接続 $\Gamma = 0$ は、$\displaystyle X\langle Y,Z\rangle = \sum_kX(Y^kZ^k)$ から、計量的である)
  - Proposition 2.2-2 (平行移動と内積：アフィン接続 $\nabla$ が計量的であることと、任意の曲線に沿う平行移動が内積を保つことは、同値である)
  - Proof (計量的の条件の左辺から右辺を引いたものは、$X,Y,Z$ について関数係数で線形になる（積の法則で出る項が打ち消し合う）。したがって $\nabla$ が計量的であることは、座標ベクトル場 $X = \partial_i$、$Y = \partial_k$、$Z = \partial_l$ で成り立つことと同値で、次のように書ける)
  - Example 2.2-4 (標準接続の計量性：$\mathbb{R}^n$ の標準接続は、標準計量と整合する。$\displaystyle X\langle Y,Z\rangle = \sum_kX(Y^kZ^k) = \sum_k(X(Y^k)Z^k + Y^kX(Z^k)) = \langle\nabla_XY,Z\rangle + \langle Y,\nabla_XZ\rangle$ だからである。平行なベクトル場は定ベクトルで、確かに長さと角度を保つ)

- **3. リーマン幾何学の基本定理**
  - Theorem 2.2-1 (リーマン幾何学の基本定理：リーマン多様体 $(M,g)$ には、ねじれなしで計量的なアフィン接続が、ただ1つ存在する。これをレビ＝チビタ接続（Levi-Civita connection）という。レビ＝チビタ接続は、次のコズルの公式（Koszul formula）を満たす。 $2g(\nabla_XY,Z) = X\,g(Y,Z) + Y\,g(X,Z) - Z\,g(X,Y) \quad + g([X,Y],Z) - g([X,Z],Y) - g([Y,Z],X)$)
  - Proof ((一意性とコズルの公式) $\nabla$ がねじれなしで計量的とする。計量的の条件を3通りに書く)
  - Corollary 2.2-1 (局所等長写像とレビ＝チビタ接続：$f : (M,g) \to (N,h)$ が局所等長写像のとき、$M$ の任意の点の近傍で定義されたベクトル場 $X,Y$ に対し、次が成り立つ。ここで $f_*X$ は $f$ が局所微分同相として $X$ を送ったベクトル場である。 $df(\nabla^g_XY) = \nabla^h_{f_*X}(f_*Y)$)
  - Proof ($f$ は、小さな開集合 $U$ から像への等長写像である。$\tilde\nabla_XY = (df)^{-1}\bigl(\nabla^h_{f_*X}f_*Y\bigr)$ と定めると、$\tilde\nabla$ は $U$ のアフィン接続である)
  - Example 2.2-5 (ユークリッド空間と平坦トーラス：$\mathbb{R}^n$ の標準接続はねじれなしで計量的なので（Example 2.2-2、Example 2.2-4）、レビ＝チビタ接続である。平坦トーラス $T^n = \mathbb{R}^n/\mathbb{Z}^n$ への射影は局所等長写像なので、Corollary 2.2-1 より、$T^n$ のレビ＝チビタ接続は、局所的にはユークリッド空間のものと同じである。座標 $\theta_i$ に関するクリストッフェル記号はすべて $0$ になる)
  - Remark (ねじれなしの意味：ねじれなしは、座標ベクトル場の共変微分が $\nabla_{\partial_i}\partial_j = \nabla_{\partial_j}\partial_i$ と対称であることです)

### §2.3 クリストッフェル記号
**内容:** 局所座標による接続係数の計算と計量による明示公式

- **1. 明示公式と計算**
  - Proposition 2.3-1 (クリストッフェルの公式：レビ＝チビタ接続のクリストッフェル記号は、次で与えられる。 $\Gamma^k_{ij} = \frac12\sum_lg^{kl}\Bigl(\frac{\partial g_{jl}}{\partial x^i} + \frac{\partial g_{il}}{\partial x^j} - \frac{\partial g_{ij}}{\partial x^l}\Bigr)$)
  - Proof (Theorem 2.2-1 のコズルの公式で $X = \partial_i$、$Y = \partial_j$、$Z = \partial_l$ とおく)
  - Example 2.3-1 (極座標：$g = dr^2 + r^2d\theta^2$ では $g_{rr} = 1$、$g_{\theta\theta} = r^2$ で、微分が $0$ でないのは $\partial_rg_{\theta\theta} = 2r$ だけである。公式から次を得る。 $\Gamma^r_{\theta\theta} = \tfrac12g^{rr}(-\partial_rg_{\theta\theta}) = -r, \Gamma^\theta_{r\theta} = \tfrac12g^{\theta\theta}\,\partial_rg_{\theta\theta} = \frac1r$ 他は $0$ で、Example 2.1-2 と一致する)
  - Example 2.3-2 (球面：$g = d\theta^2 + \sin^2\theta\,d\phi^2$ では、$\partial_\theta g_{\phi\phi} = 2\sin\theta\cos\theta$ だけが $0$ でない微分である。 $\Gamma^\theta_{\phi\phi} = \tfrac12g^{\theta\theta}(-\partial_\theta g_{\phi\phi}) = -\sin\theta\cos\theta, \Gamma^\phi_{\theta\phi} = \tfrac12g^{\phi\phi}\,\partial_\theta g_{\phi\phi} = \cot\theta$ 他は $0$ である（$\Gamma^\phi_{\phi\theta} = \Gamma^\phi_{\theta\phi}$）)
  - Example 2.3-3 (上半平面：$g_{ij} = y^{-2}\delta_{ij}$、$g^{ij} = y^2\delta_{ij}$ で、微分が $0$ でないのは $\partial_yg_{xx} = \partial_yg_{yy} = -2y^{-3}$ だけである。 $\Gamma^x_{xy} = \tfrac12g^{xx}\,\partial_yg_{xx} = -\frac1y, \Gamma^y_{xx} = \tfrac12g^{yy}(-\partial_yg_{xx}) = \frac1y, \Gamma^y_{yy} = \tfrac12g^{yy}\,\partial_yg_{yy} = -\frac1y$ 他は $0$ である（$\Gamma^x_{yx} = \Gamma^x_{xy}$）。この記号は、§3.1 で測地線を求めるときに使う)

- **2. 座標変換**
  - Proposition 2.3-2 (座標変換の規則：座標 $x = (x^i)$ から別の座標 $y = (y^a)$ に移ると、クリストッフェル記号は次のように変わる。 $\tilde\Gamma^c_{ab} = \sum_{i,j,k}\frac{\partial y^c}{\partial x^k}\frac{\partial x^i}{\partial y^a}\frac{\partial x^j}{\partial y^b}\,\Gamma^k_{ij} + \sum_k\frac{\partial y^c}{\partial x^k}\frac{\partial^2x^k}{\partial y^a\partial y^b}$ ここで $\tilde\Gamma$ は $y$ に関する記号である。第2項のため、$\Gamma$ はテンソルでない)
  - Proof ($\displaystyle \partial_{y^a} = \sum_i\frac{\partial x^i}{\partial y^a}\partial_{x^i}$ である。Definition 2.1-1 の公理を用いて展開する)
  - Example 2.3-4 (直交座標から極座標へ：直交座標では $\Gamma = 0$ なので、変換則の第2項だけが残る。$y = (r,\theta)$ とすると、$\partial r/\partial x^k = (\cos\theta,\sin\theta)$、$\partial\theta/\partial x^k = (-\sin\theta/r,\cos\theta/r)$ で、2階微分は $\partial^2x/\partial\theta^2 = (-r\cos\theta,-r\sin\theta)$、$\partial^2x/\partial r\partial\theta = (-\sin\theta,\cos\theta)$ である。したがって $\tilde\Gamma^r_{\theta\theta} = -r\cos^2\theta - r\sin^2\theta = -r, \tilde\Gamma^\theta_{r\theta} = \frac{\sin^2\theta + \cos^2\theta}{r} = \frac1r$ となり、Example 2.1-2 の結果が再現される)

- **3. 記号を一点で消す座標**
  - Proposition 2.3-3 (記号が消える座標：ねじれなしのアフィン接続 $\nabla$ と、点 $p$ に対し、$p$ の近くの座標 $y$ で、$p$ でのクリストッフェル記号が $\tilde\Gamma^c_{ab}(p) = 0$ となるものが存在する)
  - Proof ($p$ を原点とする座標 $x$ をとり、次のように定める。 $y^c = x^c + \frac12\sum_{i,j}\Gamma^c_{ij}(p)\,x^ix^j$ $p$ でのヤコビ行列は単位行列なので、逆関数定理により $y$ は $p$ の近くの座標である)
  - Example 2.3-5 (北極の近くの球面：$S^2$ の北極 $N = (0,0,1)$ の近くで、$(u,v) = (x,y)$ を座標とする。$z = \sqrt{1-u^2-v^2}$ より $dz = -(u\,du+v\,dv)/z$ で、 $g_{ij} = \delta_{ij} + \frac{u_iu_j}{1-u^2-v^2}$ である（$(u_1,u_2) = (u,v)$）。第2項は $O(|u|^2)$ なので、原点で $\partial_kg_{ij}(0) = 0$ である。Proposition 2.3-1 より $\Gamma^k_{ij}(N) = 0$ となる。この座標では、北極でクリストッフェル記号が消えている)
  - Remark (計量が1次の近似でユークリッド的になること：Proposition 2.3-1 の左辺を $\displaystyle \Gamma_{lij} = \sum_kg_{lk}\Gamma^k_{ij}$ と下げると、$\partial_ig_{jl} = \Gamma_{lij} + \Gamma_{jil}$ が成り立ちます)

### §2.4 テンソル場の共変微分
**内容:** 共変微分の一般テンソル場への拡張、縮約との可換性

- **1. テンソル場への拡張**
  - Definition 2.4-1 (テンソル場の共変微分：アフィン接続 $\nabla$ と、$(r,s)$ テンソル場 $T$ に対し、$T$ の $X$ 方向の共変微分 $\nabla_XT$ を、次で定める。ここで $\omega^a$ は1次形式、$Y_b$ はベクトル場である。 $(\nabla_XT)(\omega^1,\ldots,\omega^r,Y_1,\ldots,Y_s) = X\bigl(T(\omega^1,\ldots,Y_s)\bigr) \quad - \sum_aT(\ldots,\nabla_X\omega^a,\ldots) \quad - \sum_bT(\ldots,\nabla_XY_b,\ldots)$ ここで1次形式の共変微分は $(\nabla_X\omega)(Y) = X(\omega(Y)) - \omega(\nabla_XY)$ で定める)
  - Example 2.4-1 (1次形式の共変微分：$\omega = \sum\omega_i\,dx^i$ に対し、$X = \partial_j$、$Y = \partial_i$ を代入すると、 $(\nabla_{\partial_j}\omega)(\partial_i) = \partial_j\omega_i - \omega(\nabla_{\partial_j}\partial_i) = \frac{\partial\omega_i}{\partial x^j} - \sum_k\Gamma^k_{ji}\,\omega_k$ である。ベクトル場では $+\Gamma^k_{ji}V^i$（Proposition 2.1-2）、1次形式では $-\Gamma^k_{ji}\omega_k$ と符号が逆になる)
  - Proposition 2.4-1 (共変微分の基本的な性質：(1) $\nabla_XT$ は $(r,s)$ テンソル場で、$X$ について関数係数で線形である。 (2) 積の法則 $\nabla_X(S\otimes T) = (\nabla_XS)\otimes T + S\otimes\nabla_XT$ が成り立つ。 (3) $\nabla_X$ は縮約と可換である。 (4) $\nabla$ が計量的であることと、$\nabla_Xg = 0$ は同値である)
  - Proof ((1) $\omega^a$ や $Y_b$ を関数倍すると、積の法則で出る項が、$X(T(\ldots))$ の項から出る $(Xf)\,T(\ldots)$ と打ち消し合うので、関数係数で線形になる。$X$ についても、各項が $X$ について関数係数で線形である。(2) は、定義を展開すれば直接わかる)
  - Definition 2.4-2 (共変微分のテンソル場：$(r,s)$ テンソル場 $T$ に対し、次で定まる $(r,s+1)$ テンソル場を $\nabla T$ と書く。 $(\nabla T)(\omega^1,\ldots,\omega^r,Y_1,\ldots,Y_s,X) = (\nabla_XT)(\omega^1,\ldots,\omega^r,Y_1,\ldots,Y_s)$ その成分を、$\nabla_kT^{i\cdots}_{j\cdots}$ と書く。たとえば $(1,1)$ テンソルでは次のとおりである。 $\nabla_kT^i_j = \frac{\partial T^i_j}{\partial x^k} + \sum_l\Gamma^i_{kl}\,T^l_j - \sum_l\Gamma^l_{kj}\,T^i_l$)
  - Example 2.4-2 (極座標で計量を微分する：極座標で $g_{\theta\theta} = r^2$ である。レビ＝チビタ接続では $\nabla g = 0$ のはずである。実際、Example 2.1-2 のクリストッフェル記号を使って、$(0,2)$ テンソルの成分の式を書くと $\nabla_rg_{\theta\theta} = \partial_rg_{\theta\theta} - 2\,\Gamma^\theta_{r\theta}\,g_{\theta\theta} = 2r - 2\cdot\frac1r\cdot r^2 = 0$ となる。$\nabla_\theta g_{r\theta} = -\Gamma^\theta_{\theta r}\,g_{\theta\theta} - \Gamma^r_{\theta\theta}\,g_{rr} = -\frac1r\cdot r^2 + r = 0$ も確かめられる)

- **2. 勾配・ヘッセ行列・ラプラシアン**
  - Definition 2.4-3 (勾配・ヘッセ行列・発散・ラプラシアン：滑らかな関数 $f$ とベクトル場 $X$ に対し、次を定める。 (1) 勾配（gradient） $\mathrm{grad}\,f$：$g(\mathrm{grad}\,f,Y) = Yf$ を満たすベクトル場。成分は $\displaystyle \sum_jg^{ij}\partial_jf$ である。 (2) ヘッセ行列（Hessian） $\mathrm{Hess}\,f = \nabla df$：成分は $\displaystyle \partial_i\partial_jf - \sum_k\Gamma^k_{ij}\partial_kf$ である。 (3) 発散（divergence） $\mathrm{div}\,X = \mathrm{tr}(\nabla X)$：成分は $\displaystyle \sum_i\nabla_iX^i = \sum_i\partial_iX^i + \sum_{i,k}\Gamma^i_{ik}X^k$ である。 (4) ラプラシアン（Laplacian）、またはラプラス＝ベルトラミ作用素（Laplace–Beltrami operator） $\Delta f = \mathrm{div}\,\mathrm{grad}\,f = \mathrm{tr}\,\mathrm{Hess}\,f$)
  - Example 2.4-3 (ユークリッド平面での計算：$\mathbb{R}^2$ で、$f = x^2 + y^2$、$X = x\partial_x + y\partial_y$ とすると、次を得る。 $\mathrm{grad}\,f = 2x\partial_x + 2y\partial_y, \qquad \mathrm{Hess}\,f = 2\,(dx^2 + dy^2)$ $\mathrm{div}\,X = 2, \qquad \Delta f = 4$)
  - Proposition 2.4-2 (対称性と座標表示：(1) $\mathrm{Hess}\,f$ は対称で、$(\mathrm{Hess}\,f)(X,Y) = X(Yf) - (\nabla_XY)f$ である。 (2) 発散とラプラシアンは、次のように書ける。 $\mathrm{div}\,X = \frac{1}{\sqrt{\det g}}\sum_i\frac{\partial}{\partial x^i}\bigl(\sqrt{\det g}\,X^i\bigr), \Delta f = \frac{1}{\sqrt{\det g}}\sum_{i,j}\frac{\partial}{\partial x^i}\Bigl(\sqrt{\det g}\,g^{ij}\frac{\partial f}{\partial x^j}\Bigr)$)
  - Proof ((1) $(\nabla df)(Y,X) = X(df(Y)) - df(\nabla_XY) = X(Yf) - (\nabla_XY)f$ である。$X,Y$ を入れ替えて引くと、ねじれなしより $[X,Y]f - [X,Y]f = 0$ となり、対称である)
  - Example 2.4-4 (極座標のラプラシアン：$g = dr^2 + r^2d\theta^2$ では $\sqrt{\det g} = r$、$g^{rr} = 1$、$g^{\theta\theta} = r^{-2}$ である。Proposition 2.4-2 より $\Delta f = \frac1r\partial_r(rf_r) + \frac1r\partial_\theta\Bigl(\frac1rf_\theta\Bigr) = f_{rr} + \frac{f_r}{r} + \frac{f_{\theta\theta}}{r^2}$ を得る)
  - Example 2.4-5 (球面のラプラシアン：$S^2$ では $\sqrt{\det g} = \sin\theta$ なので $\Delta f = \frac{1}{\sin\theta}\partial_\theta(\sin\theta\,f_\theta) + \frac{1}{\sin^2\theta}f_{\phi\phi}$ である。$f = \cos\theta$ では $f_\theta = -\sin\theta$ なので、$\Delta f = \frac{1}{\sin\theta}\partial_\theta(-\sin^2\theta) = -2\cos\theta = -2f$ となる)

- **3. 発散定理**
  - Theorem 2.4-1 (発散定理：$(M,g)$ を閉じた（コンパクトで境界のない）向きづけられたリーマン多様体とする。任意のベクトル場 $X$ に対し、次が成り立つ。 $\int_M\mathrm{div}\,X\;dV = 0$)
  - Proof (内部積 $\iota_XdV$ は、正の向きの座標で次のように書ける)
  - Corollary 2.4-1 (グリーンの公式：閉じた向きづけられたリーマン多様体で、滑らかな関数 $f,h$ に対し、次が成り立つ。 $\int_Mf\,\Delta h\;dV = -\int_Mg(\mathrm{grad}\,f,\mathrm{grad}\,h)\,dV$ 特に $M$ が連結で $\Delta h = 0$ ならば、$h$ は定数である)
  - Proof ($\mathrm{div}(f\,\mathrm{grad}\,h) = f\,\Delta h + g(\mathrm{grad}\,f,\mathrm{grad}\,h)$ が、積の法則から従う。両辺を積分して Theorem 2.4-1 を使うと、公式を得る)
  - Example 2.4-6 (球面での確認：$S^2$ で $f = \cos\theta$ とすると、Example 2.4-5 より $\Delta f = -2\cos\theta$ である。$dV = \sin\theta\,d\theta\wedge d\phi$ について $\int_{S^2}\Delta f\,dV = -2\int_0^{2\pi}\!\!\int_0^\pi\cos\theta\sin\theta\,d\theta\,d\phi = 0$ で、Theorem 2.4-1 と一致する。また Corollary 2.4-1 で $f = h$ とすると、$\int f\,\Delta f\,dV = -2\int\cos^2\theta\,dV = -\tfrac{8\pi}{3}$ で、$-\int|\mathrm{grad}\,f|^2dV = -\int\sin^2\theta\,dV = -\tfrac{8\pi}{3}$ と一致する)
  - Remark (境界のある領域での発散定理：境界をもつコンパクトな領域 $\Omega$ では、同じ証明がストークスの定理を通して、$\displaystyle \int_\Omega\mathrm{div}\,X\,dV = \int_{\partial\Omega}g(X,\nu)\,dA$ を与えます（$\nu$ は外向き単位法線、$dA$ は境界の面積要素）)

---

## Chapter 3: 測地線
**テーマ:** 測地線方程式・変分的特徴づけ・指数写像・完備性

### §3.1 測地線の定義と測地線方程式
**内容:** 自己平行曲線としての定義と局所座標による方程式

- **1. 測地線の定義**
  - Definition 3.1-1 (測地線：リーマン多様体 $(M,g)$ の滑らかな曲線 $\gamma : I \to M$ が、レビ＝チビタ接続に関して $\frac{D\gamma'}{dt} = 0$ を満たすとき、$\gamma$ を測地線（geodesic）という。局所座標では、次の測地線方程式（geodesic equation）と同値である。 $\ddot\gamma^k + \sum_{i,j}\Gamma^k_{ij}(\gamma)\,\dot\gamma^i\dot\gamma^j = 0$)
  - Example 3.1-1 (ユークリッド空間：$\mathbb{R}^n$ ではクリストッフェル記号がすべて $0$ なので、測地線方程式は $\ddot\gamma^k = 0$ で、解は $\gamma(t) = p + tv$、すなわち等速直線運動である)
  - Proposition 3.1-1 (測地線の速さは一定：測地線 $\gamma$ の速さ $|\gamma'|$ は一定である)
  - Proof (レビ＝チビタ接続は計量的なので、Proposition 2.2-2 の証明で示した式より $\frac{d}{dt}\,g(\gamma',\gamma') = 2\,g\!\left(\frac{D\gamma'}{dt},\gamma'\right) = 0$ である)
  - Example 3.1-2 (球面の子午線と赤道：$S^2$ の方程式は、次のとおりである。 $\ddot\theta - \sin\theta\cos\theta\,\dot\phi^2 = 0, \ddot\phi + 2\cot\theta\,\dot\theta\dot\phi = 0$ 赤道 $(\theta,\phi) = (\pi/2,t)$ は、$\cos(\pi/2) = 0$ で第1式が、$\dot\theta = 0$ で第2式が成り立つ。子午線 $(\theta,\phi) = (t,\phi_0)$ も、$\ddot\theta = 0$、$\dot\phi = 0$ で成り立つ。一方、緯線 $(\theta_0,t)$（$\theta_0 \ne \pi/2$）では、第1式の左辺が $-\sin\theta_0\cos\theta_0 \ne 0$ なので測地線でない)
  - Example 3.1-3 (上半平面の鉛直線と半円：$\mathbb{H}^2$ の方程式は、Example 2.3-3 より次のとおりである。 $\ddot x - \frac2y\,\dot x\dot y = 0, \ddot y + \frac1y\,\dot x^2 - \frac1y\,\dot y^2 = 0$ 鉛直線 $(x_0,e^t)$ は、$\dot x = 0$ で第1式が成り立ち、$e^t - e^{2t}/e^t = 0$ で第2式が成り立つ。また半円 $(a + R\tanh t,\ R/\cosh t)$ は、$\dot x = R/\cosh^2t$、$\dot y = -R\sinh t/\cosh^2t$ から、第1式の両辺が $-2R\sinh t/\cosh^3t$ になり、第2式も代入して確かめられる。速さは $\sqrt{\dot x^2 + \dot y^2}/y = 1$ である)

- **2. 測地線の存在と一意性**
  - Theorem 3.1-1 (測地線の存在・一意性・滑らかな依存：各 $p \in M$、$v \in T_pM$ に対し、$\gamma(0) = p$、$\gamma'(0) = v$ を満たす最大の測地線 $\gamma_v : I_v \to M$ がただ1つ存在する。ここで $I_v$ は $0$ を含む開区間である。さらに、集合 $\{(t,v) : t \in I_v\} \subset \mathbb{R}\times TM$ は開集合で、写像 $(t,v) \mapsto \gamma_v(t)$ は滑らかである)
  - Proof (チャート $U$ に対し、$TU$ の座標を $(x^k,\xi^k)$ とし、次のベクトル場 $G_U$ を定める)
  - Proposition 3.1-2 (測地線の再パラメータ化：$a \ne 0$ に対し、$\gamma_{av}(t) = \gamma_v(at)$ が成り立つ。定義域は $I_{av} = a^{-1}I_v$ である)
  - Proof ($\sigma(t) = \gamma_v(at)$ とおくと、$\sigma' = a\gamma_v'(at)$ で、$D\sigma'/dt = a^2(D\gamma_v'/dt)(at) = 0$ である)
  - Example 3.1-4 (延びない測地線：$M = \mathbb{R}^2\setminus\{0\}$ の標準計量で、点 $p = (1,0)$、$v = (-1,0)$ の測地線は $\gamma_v(t) = (1-t,0)$ である。これは $t = 1$ で原点に達し、$M$ から出てしまう。したがって最大区間は $I_v = (-\infty,1)$ で、$\mathbb{R}$ ではない。測地線が無限に延びるかどうかは、空間の「穴」の有無に関係する。これは§3.4 の完備性の主題である)

- **3. 等長写像と測地線**
  - Proposition 3.1-3 (等長写像は測地線を測地線に写す：局所等長写像 $f : (M,g) \to (N,h)$ と、$M$ の測地線 $\gamma$ に対し、$f\circ\gamma$ は $N$ の測地線である)
  - Proof ($\sigma = f\circ\gamma$ とおく。$\gamma$ に沿うベクトル場 $V$ に対し、$D_t(df\,V) = df(D_tV)$ を示す)
  - Example 3.1-5 (球面の測地線は大円：反射 $\rho(x,y,z) = (x,y,-z)$ は $S^2$ の等長変換である（Example 1.3-5）。赤道を単位速さで $\gamma(t) = (\cos t,\sin t,0)$ と表すと、$\rho\circ\gamma = \gamma$ なので、$d\rho(\gamma') = \gamma'$ である。$A = D\gamma'/dt$ とおくと、Proposition 3.1-3 の証明の式より $d\rho(A) = A$ である。点 $\gamma(t)$ で $d\rho$ が固定するベクトルは、$T_{\gamma(t)}S^2 = \gamma(t)^\perp$ の中で第3成分が $0$ のもの、すなわち $\gamma'(t)$ の定数倍だけである。よって $A = \lambda\gamma'$ である。一方、速さが一定なので $g(A,\gamma') = \tfrac12\,\tfrac{d}{dt}|\gamma'|^2 = 0$ で、$\lambda = 0$、すなわち $A = 0$ となり、赤道は測地線である。任意の点 $p$ と単位ベクトル $v \in T_pS^2$ に対し、$O(3)$ の元で赤道上の点と接ベクトルを $(p,v)$ に移すものがある。Proposition 3.1-3 より、その像の大円は測地線で、Theorem 3.1-1 の一意性より、$S^2$ の測地線は、一定の速さで進む大円にほかならない)
  - Remark (測地線と自由粒子：測地線は、「力を受けない粒子の運動」を、曲がった空間で表したものです。拘束された曲面の上を運動する質点は、面の法線方向の力だけを受けると、測地線に沿って等速で動きます)

### §3.2 測地線の変分的特徴づけ
**内容:** 弧長汎関数の臨界点としての測地線、オイラー＝ラグランジュ方程式との対応

- **1. 変分と第一変分公式**
  - Definition 3.2-1 (変分：区分的に滑らかな曲線 $\gamma : [a,b] \to M$ の変分（variation）とは、連続写像 $H : (-\varepsilon,\varepsilon)\times[a,b] \to M$ で、$H(0,t) = \gamma(t)$ を満たし、$[a,b]$ の分割 $a = t_0 < \cdots < t_k = b$ があって、各 $(-\varepsilon,\varepsilon)\times[t_{i-1},t_i]$ 上で滑らかなものをいう。$c_s = H(s,\cdot)$ と書く。$V(t) = \partial_sH(0,t)$ を変分ベクトル場（variation field）という。すべての $s$ で $c_s$ の端点が $\gamma$ の端点と同じとき、固定端点の変分という。このとき $V(a) = V(b) = 0$ である)
  - Example 3.2-1 (線分の変分：$\mathbb{R}^2$ の線分 $\gamma(t) = (t,0)$（$0 \le t \le 1$）と、$\varphi(0) = \varphi(1) = 0$ を満たす滑らかな関数 $\varphi$ に対し、$H(s,t) = (t,s\varphi(t))$ は固定端点の変分で、変分ベクトル場は $V(t) = (0,\varphi(t))$ である)
  - Definition 3.2-2 (エネルギー：区分的に滑らかな曲線 $c : [a,b] \to M$ のエネルギー（energy）を、次で定める。 $E(c) = \frac12\int_a^b|c'(t)|^2\,dt$)
  - Example 3.2-2 (線分の変形のエネルギー：Example 3.2-1 の変分 $c_s(t) = (t,s\varphi(t))$ では、$|c_s'|^2 = 1 + s^2\varphi'(t)^2$ なので、次のとおりである。 $E(c_s) = \frac12 + \frac{s^2}{2}\int_0^1\varphi'(t)^2\,dt$ $s = 0$ での微分は $0$ で、$s = 0$ は極小である。長さも $\displaystyle L(c_s) = \int_0^1\sqrt{1+s^2\varphi'^2}\,dt \ge 1 = L(c_0)$ である)
  - Lemma 3.2-1 (対称性補題：変分 $H(s,t)$ が滑らかな範囲で、$D_s\,\partial_tH = D_t\,\partial_sH$ が成り立つ。ここで $D_s,D_t$ は、それぞれ $s,t$ の曲線に沿う共変微分である)
  - Proof (局所座標で、Definition 2.1-3 により次の式を得る)
  - Theorem 3.2-1 (第一変分公式：区分的に滑らかな曲線 $\gamma : [a,b] \to M$ の分割を $a = t_0 < \cdots < t_k = b$ とし、$V$ を変分ベクトル場とする。エネルギーの変分について、次が成り立つ。 $\frac{d}{ds}\Big|_{s=0}E(c_s) = -\int_a^bg\!\left(V,\frac{D\gamma'}{dt}\right)dt \quad - \sum_{i=1}^{k-1}g\bigl(V(t_i),\ \gamma'(t_i^+) - \gamma'(t_i^-)\bigr) \quad + g(V(b),\gamma'(b)) - g(V(a),\gamma'(a))$ ここで $\gamma'(t_i^\pm)$ は、$t_i$ での右極限と左極限である)
  - Proof (各小区間では $H$ が滑らかなので、積分記号の下で微分できる)
  - Corollary 3.2-1 (測地線は臨界点：区分的に滑らかな曲線 $\gamma$ が、固定端点のすべての変分に対し $\frac{d}{ds}\big|_{s=0}E(c_s) = 0$ を満たすことは、$\gamma$ が（滑らかな）測地線であることと同値である)
  - Proof (測地線ならば、$D_t\gamma' = 0$ で、分点でも $\gamma'$ が連続で、固定端点より $V(a) = V(b) = 0$ なので、Theorem 3.2-1 の右辺は $0$ である。逆を示す)
  - Example 3.2-3 (赤道の閉曲線としての変分：$S^2$ の閉曲線 $c_s(t) = (\pi/2 - s,\ t)$（$0 \le t \le 2\pi$）は、赤道 $c_0$ を緯線に変形する変分である。端点は閉じているので、Theorem 3.2-1 の境界項は消える。$|c_s'| = \sin(\pi/2 - s) = \cos s$ より $E(c_s) = \pi\cos^2s$ で、$s = 0$ での微分は $0$（赤道は測地線なので臨界点）である。一方、$s = 0$ での2階微分は $-2\pi < 0$ で、赤道はこの変分では極大である。測地線は臨界点であるが、最小点とは限らない)

- **2. 長さとエネルギー**
  - Proposition 3.2-1 (長さとエネルギーの不等式：区分的に滑らかな曲線 $c : [a,b] \to M$ に対し、次が成り立つ。等号は $c$ の速さが一定のときに限る。 $L(c)^2 \le 2(b-a)\,E(c)$)
  - Proof (コーシー＝シュワルツの不等式より $\displaystyle L(c)^2 = \left(\int_a^b1\cdot|c'|\,dt\right)^2 \le (b-a)\int_a^b|c'|^2\,dt$ である。等号は $|c'|$ が定数のときに限る)
  - Theorem 3.2-2 (最短曲線は測地線：区分的に滑らかな曲線 $c : [a,b] \to M$ が一定の速さで、同じ端点をもつすべての区分的に滑らかな曲線の中で長さが最小ならば、$c$ は測地線である)
  - Proof ($\tilde c$ を同じ端点をもつ任意の区分的に滑らかな曲線とする。Proposition 3.2-1 の等号（$c$ は定速度）と、$c$ の最小性より $2(b-a)E(c) = L(c)^2 \le L(\tilde c)^2 \le 2(b-a)E(\tilde c)$ が成り立つ。よって $c$ はエネルギーも最小にする)
  - Example 3.2-4 (最短でない測地線：$S^2$ の2点 $p = (1,0,0)$、$q = (0,1,0)$ を、赤道の2つの弧が結ぶ。短い弧の長さは $\pi/2$、長い弧の長さは $3\pi/2$ である。どちらも大円の弧なので、Example 3.1-5 より測地線であるが、長い弧は最短ではない。Theorem 3.2-2 の逆は成り立たない。測地線が最短であるのは局所的であることが、§3.3 の主題である)

- **3. オイラー＝ラグランジュ方程式と保存量**
  - Proposition 3.2-2 (測地線方程式のオイラー＝ラグランジュ形式：ラグランジュ関数 $\mathcal{L}(x,\dot x) = \frac12\sum g_{ij}(x)\dot x^i\dot x^j$ に対するオイラー＝ラグランジュ方程式は、測地線方程式と同値である。 $\frac{d}{dt}\frac{\partial\mathcal{L}}{\partial\dot x^k} - \frac{\partial\mathcal{L}}{\partial x^k} = 0$)
  - Proof ($\displaystyle \partial\mathcal{L}/\partial\dot x^k = \sum_jg_{kj}\dot x^j$ を $t$ で微分すると、$\sum g_{kj}\ddot x^j + \sum\partial_ig_{kj}\,\dot x^i\dot x^j$ である)
  - Lemma 3.2-2 (キリング場の共変微分：ベクトル場 $X$ と、任意のベクトル場 $Y,Z$ に対し、次が成り立つ。 $(\mathcal{L}_Xg)(Y,Z) = g(\nabla_YX,Z) + g(Y,\nabla_ZX)$ 特に $X$ がキリング場ならば、$g(\nabla_YX,Y) = 0$ である)
  - Proof (4-6 多様体論 の Theorem 5.4-2 より $(\mathcal{L}_Xg)(Y,Z) = X\,g(Y,Z) - g([X,Y],Z) - g(Y,[X,Z])$ である)
  - Proposition 3.2-3 (キリング場と保存量：$X$ をキリング場、$\gamma$ を測地線とする。このとき $g(\gamma',X)$ は $\gamma$ に沿って一定である)
  - Proof (Proposition 2.2-2 の証明で示した式と $D_t\gamma' = 0$ より $\frac{d}{dt}\,g(\gamma',X) = g\!\left(\frac{D\gamma'}{dt},X\right) + g\!\left(\gamma',\frac{DX}{dt}\right) = g(\gamma',\nabla_{\gamma'}X)$ である)
  - Example 3.2-5 (球面の測地線：$S^2$ で $\partial_\phi$ はキリング場である（Example 1.4-3）。測地線 $(\theta(t),\phi(t))$ は、単位速さとして $\dot\theta^2 + \sin^2\theta\,\dot\phi^2 = 1$ を満たし、Proposition 3.2-3 より $g(\gamma',\partial_\phi) = \sin^2\theta\,\dot\phi = c$ は一定である。この2式から $\dot\theta^2 = 1 - \frac{c^2}{\sin^2\theta}$ を得る。測地線が極に最も近づく点では $\dot\theta = 0$ なので、そこで $\sin\theta = |c|$ である。これは、大円が、軸から測った傾きに応じて、極から決まった距離までしか近づかないことを表す)
  - Example 3.2-6 (上半平面の測地線は半円：$\mathbb{H}^2$ で $\partial_x$ はキリング場なので（Example 1.4-4）、$g(\gamma',\partial_x) = \dot x/y^2 = c$ が一定である。単位速さ $\dot x^2 + \dot y^2 = y^2$ と合わせて $\dot y^2 = y^2 - c^2y^4$ を得る。$c = 0$ なら $\dot x = 0$ で鉛直線である。$c \ne 0$ のとき、$dy/dx = \pm\sqrt{1 - c^2y^2}/(cy)$ より $\frac{cy\,dy}{\sqrt{1-c^2y^2}} = \pm dx$ で、積分すると $-\sqrt{1-c^2y^2}/c = \pm(x-a)$、すなわち $(x-a)^2 + y^2 = 1/c^2$ である。よって $\mathbb{H}^2$ の測地線は、鉛直線と、中心が実軸上にある半円である（Example 3.1-3）)
  - Remark (ネーターの定理との関係：Proposition 3.2-3 は、対称性から保存量が出る、ネーターの定理の幾何版です。空間の並進対称性は運動量の保存を、回転対称性は角運動量の保存を与えます。計量が時間と無関係に保たれる時空の測地線では、エネルギーが保存されます)

### §3.3 指数写像
**内容:** 指数写像の定義と局所微分同相性、法座標系、ガウスの補題と測地線の局所最短性

- **1. 指数写像と法座標**
  - Definition 3.3-1 (指数写像：点 $p \in M$ に対し、$\mathcal{E}_p = \{v \in T_pM : 1 \in I_v\}$ とおき、次の写像を指数写像（exponential map）という。 $\exp_p : \mathcal{E}_p \to M, \qquad \exp_p(v) = \gamma_v(1)$)
  - Example 3.3-1 (ユークリッド空間：$\mathbb{R}^n$ では $\gamma_v(t) = p + tv$ なので、$\mathcal{E}_p = T_p\mathbb{R}^n = \mathbb{R}^n$ で、$\exp_p(v) = p + v$ である)
  - Example 3.3-2 (球面：$S^2$ の測地線は大円で（Example 3.1-5）、$v \ne 0$、$u = v/|v|$ に対し $\gamma_v(t) = \cos(|v|t)\,p + \sin(|v|t)\,u$ は $p$ での速度が $v$ の測地線である。よって $\mathcal{E}_p = T_pS^2$ で、次を得る。 $\exp_p(v) = \cos|v|\;p + \sin|v|\;\frac{v}{|v|}$)
  - Example 3.3-3 (穴のある平面：$M = \mathbb{R}^2\setminus\{0\}$ で $p = (1,0)$ とする。$v$ を始点とする線分 $p + tv$（$0 \le t \le 1$）が原点を通らないとき、$v \in \mathcal{E}_p$ である。たとえば $v = (-1,0)$ は $p + tv$ が $t = 1$ で原点に達するので、$\mathcal{E}_p$ に含まれない（Example 3.1-4）)
  - Proposition 3.3-1 (指数写像の性質：(1) $\mathcal{E}_p$ は $T_pM$ の開集合で、$0$ に関して星形である（$v \in \mathcal{E}_p$ ならば $tv \in \mathcal{E}_p$、$0 \le t \le 1$）。 (2) $\exp_p$ は滑らかで、$\gamma_v(t) = \exp_p(tv)$ が成り立つ)
  - Proof (Theorem 3.1-1 より、$\{v : 1 \in I_v\}$ は開集合で、$v \mapsto \gamma_v(1)$ は滑らかである。Proposition 3.1-2 より $\gamma_{tv}(1) = \gamma_v(t)$ で、$I_{tv} = t^{-1}I_v$ である)
  - Theorem 3.3-1 (指数写像は原点で局所微分同相：$d(\exp_p)_0 = \mathrm{id} : T_pM \to T_pM$ である。したがって、$0$ の開近傍 $U \subset \mathcal{E}_p$ と $p$ の開近傍 $W$ があって、$\exp_p : U \to W$ は微分同相である)
  - Proof ($v \in T_pM$ に対し、Proposition 3.3-1 (2) より $d(\exp_p)_0(v) = \frac{d}{dt}\big|_{t=0}\exp_p(tv) = \frac{d}{dt}\big|_{t=0}\gamma_v(t) = v$ である)
  - Definition 3.3-2 (法座標：$T_pM$ の正規直交基底 $e_1,\ldots,e_n$ をとり、Theorem 3.3-1 の $W$ 上で次のように座標 $x = (x^1,\ldots,x^n)$ を定める。 $\exp_p\Bigl(\sum_ix^ie_i\Bigr) \longmapsto (x^1,\ldots,x^n)$ これを $p$ を中心とする法座標（normal coordinates）、リーマン法座標（Riemann normal coordinates）という)
  - Example 3.3-4 (球面の法座標：$S^2$ の北極 $p$ を中心に、$e_1,e_2$ を赤道面の基底とし、$x = r(\cos\alpha,\sin\alpha)$ とする。Example 3.3-2 より $\exp_p(x) = (\sin r\cos\alpha,\ \sin r\sin\alpha,\ \cos r)$ である。$\partial_r = (\cos r\cos\alpha,\cos r\sin\alpha,-\sin r)$ は単位ベクトルで、$\partial_\alpha = (-\sin r\sin\alpha,\sin r\cos\alpha,0)$ は長さが $\sin r$ で $\partial_r$ と直交する。よって $g = dr^2 + \sin^2r\,d\alpha^2$ である。$dr^2 = \sum(x_ix_j/r^2)dx^idx^j$、$r^2d\alpha^2 = \sum(\delta_{ij} - x_ix_j/r^2)dx^idx^j$、$\sin^2r/r^2 = 1 - r^2/3 + O(r^4)$ より、法座標での成分は次のとおりで、原点で $g_{ij} = \delta_{ij}$ である。 $g_{ij} = \delta_{ij} - \frac13\bigl(r^2\delta_{ij} - x_ix_j\bigr) + O(r^4)$)
  - Proposition 3.3-2 (法座標の性質：法座標で、次が成り立つ。 (1) 原点を通る直線 $t \mapsto tv$ は測地線である。 (2) $g_{ij}(p) = \delta_{ij}$、$\Gamma^k_{ij}(p) = 0$ で、$\partial_kg_{ij}(p) = 0$ である)
  - Proof ((1) Proposition 3.3-1 (2) より、$\exp_p(tv) = \gamma_v(t)$ である。(2) $d(\exp_p)_0 = \mathrm{id}$ で、$e_i$ が正規直交なので $g_{ij}(p) = \delta_{ij}$ である)

- **2. ガウスの補題**
  - Definition 3.3-3 (測地球と測地極座標：$\exp_p$ が $T_pM$ の開球 $B_\varepsilon(0)$ から像への微分同相になるような $\varepsilon > 0$ に対し、$B_\varepsilon(p) = \exp_p(B_\varepsilon(0))$ を測地球（geodesic ball）、$S_r(p) = \exp_p(\{|v| = r\})$ を測地球面（geodesic sphere）という。$B_\varepsilon(p)\setminus\{p\}$ の点は、$\exp_p(ru)$（$0 < r < \varepsilon$、$u$ は $T_pM$ の単位球面 $S^{n-1}$ の元）と一意に書ける。$(r,u)$ を測地極座標という)
  - Example 3.3-5 (球面の測地球：$S^2$ では $\exp_p$ は $B_\pi(0)$ から $S^2\setminus\{-p\}$ への微分同相である（Example 3.3-2）。測地球 $B_r(p)$ は、$p$ を中心とする球冠で、測地球面 $S_r(p)$ は、$p$ から角距離 $r$ の緯線である。長さは $2\pi\sin r$ で、Example 1.2-1 と一致する)
  - Lemma 3.3-1 (ガウスの補題：$v \in \mathcal{E}_p$ と $w \in T_pM$ に対し、$T_v(T_pM)$ を $T_pM$ と同一視して、次が成り立つ。 $g\bigl(d(\exp_p)_v(v),\ d(\exp_p)_v(w)\bigr) = g_p(v,w)$)
  - Proof ($w = av + w^\perp$（$w^\perp \perp v$）と分ける。$d(\exp_p)_v(v) = \gamma_v'(1)$ で $|\gamma_v'(1)| = |v|$ なので、$w = av$ では $g(\gamma_v'(1),a\gamma_v'(1)) = a|v|^2 = g(v,av)$ である)
  - Corollary 3.3-1 (計量の極座標表示：測地球 $B_\varepsilon(p)\setminus\{p\}$ で、動径方向のベクトル場 $\partial_r$ は単位ベクトル場で、各測地球面 $S_r(p)$ の接ベクトルと直交する。したがって、$g = dr^2 + g_r$ と書ける。ここで $g_r$ は、測地球面の接ベクトルにだけ作用する正定値な形式である)
  - Proof ($x = \exp_p(ru)$ で、$\partial_r = d(\exp_p)_{ru}(u) = \gamma_{u}'(r)$ は速さ $1$ である)

- **3. 測地線の局所最短性**
  - Theorem 3.3-2 (測地線の局所最短性：$B_\varepsilon(p)$ を測地球とする。$q = \exp_p(v)$（$|v| < \varepsilon$）に対し、動径方向の測地線 $c(t) = \exp_p(tv)$（$0 \le t \le 1$）の長さは $|v|$ で、$p$ から $q$ への任意の区分的に滑らかな曲線 $\sigma$ に対し $L(\sigma) \ge |v|$ が成り立つ。等号は、$\sigma$ が $c$ の単調な再パラメータ化のときに限る。特に $d(p,q) = |v|$ で、$B_\varepsilon(p) = \{q : d(p,q) < \varepsilon\}$ である)
  - Proof ($L(c) = |v|$ は、$|c'| = |v|$ から従う。$\sigma : [0,1] \to M$ を $p$ から $q$ への曲線とする。まず $\sigma$ が $B_\varepsilon(p)$ にとどまる場合を考える)
  - Example 3.3-6 (球面での最短性の限界：$S^2$ で、$\gamma_v$（$|v| = 1$）は $p$ から出る単位速さの測地線である。$0 < t \le \pi$ では、Theorem 3.3-2 の半径を $\varepsilon = \pi$ にとれるので、$\gamma_v|_{[0,t]}$ は最短で、$d(p,\gamma_v(t)) = t$ である。$\pi < t < 2\pi$ では、$\gamma_v(t) = \exp_p((2\pi - t)(-v))$ なので、反対向きの長さ $2\pi - t < t$ の測地線のほうが短い。したがって $\gamma_v|_{[0,t]}$ は最短でない。$t = \pi$ では、$p$ の対点 $-p$ に、すべての方向の測地線が同じ長さ $\pi$ で到達する。$\varepsilon = \pi$ は最良の値である)
  - Proposition 3.3-3 (等長写像の剛性：$M$ が連結で、$f,h : (M,g) \to (N,k)$ が局所等長写像、$f(p) = h(p)$、$df_p = dh_p$ ならば、$f = h$ である)
  - Proof ($A = \{x \in M : f(x) = h(x),\ df_x = dh_x\}$ とおく。$A$ は $p$ を含み、$f,h$ が $C^1$ なので閉集合である。$x \in A$ とする)
  - Corollary 3.3-2 (ユークリッド空間と球面の等長変換群：(1) $\mathrm{Isom}(\mathbb{R}^n) = \{x \mapsto Ax + b : A \in O(n),\ b \in \mathbb{R}^n\}$ である。 (2) $\mathrm{Isom}(S^n) = O(n+1)$ である)
  - Proof ((1) $f$ を等長変換とし、$b = f(0)$、$A = df_0 \in O(n)$ とおく。$x \mapsto Ax + b$ も等長変換で、$0$ での値と微分が $f$ と等しいので、Proposition 3.3-3 より $f(x) = Ax + b$ である)
  - Remark (指数写像という名前：行列の群 $G$ では、接空間（リー代数）から $G$ への写像として、行列指数関数 $A \mapsto e^A$ があります。これは、$e^{tA}$ が $G$ の1パラメータ部分群で、$t = 0$ での速度が $A$ であることから定まります)

### §3.4 ホップ＝リノウの定理
**内容:** 完備性の同値条件、任意の2点を結ぶ最短測地線の存在

- **1. 測地的完備性**
  - Definition 3.4-1 (測地的完備：すべての測地線 $\gamma_v$ が $\mathbb{R}$ 全体で定義されるとき、すなわちすべての $p \in M$ で $\exp_p$ が $T_pM$ 全体で定義されるとき、$M$ は測地的完備（geodesically complete）であるという)
  - Example 3.4-1 (完備な例と完備でない例：$\mathbb{R}^n$ と $S^n$ は測地的完備である（Example 3.3-1、Example 3.3-2）。平面から原点を除いた $\mathbb{R}^2\setminus\{0\}$ は、点 $(1,0)$ から出る測地線 $t \mapsto (1-t,0)$ が $t = 1$ で原点に達して、それ以上延ばせないので、完備でない（Example 3.1-4）。同様に、単位開円板 $D = \{|x| < 1\}$ に $\mathbb{R}^2$ の計量を入れたものも、直線が有限時間で境界に達するので完備でない)

- **2. ホップ＝リノウの定理**
  - Lemma 3.4-1 (最短測地線の存在：$p \in M$ で $\exp_p$ が $T_pM$ 全体で定義されているとする。このとき、任意の $q \in M$ に対し、$v \in T_pM$ で $|v| = d(p,q)$ かつ $\exp_p(v) = q$ となるものが存在する。すなわち、$p$ から $q$ への最短測地線がある)
  - Proof ($r = d(p,q) > 0$ とする。$\delta \in (0,r)$ を、$B_\delta(p)$ が測地球になるようにとる。測地球面 $S_\delta(p)$ はコンパクト（球面 $S^{n-1}$ の連続像）なので、連続関数 $x \mapsto d(x,q)$ は、そこで最小値を $x_0$ でとる)
  - Theorem 3.4-1 (ホップ＝リノウの定理：連結なリーマン多様体 $M$ について、次の条件は同値である。 (a) $(M,d)$ は距離空間として完備である。 (b) $M$ の有界な閉集合は、コンパクトである。 (c) ある点 $p \in M$ で、$\exp_p$ は $T_pM$ 全体で定義される。 (d) $M$ は測地的完備である。これらが成り立つとき、任意の2点は最短測地線で結ばれる)
  - Proof ($(d) \Rightarrow (c)$ は明らかである。 $(c) \Rightarrow (b)$：$K$ を有界な閉集合とし、$K \subset \{d(p,x) \le R\}$ となる $R$ をとる)
  - Example 3.4-2 (ホップ＝リノウの定理の使用：$\mathbb{R}^2\setminus\{0\}$ では、点 $(1,0)$ と $(-1,0)$ を結ぶ最短曲線がない。実際、距離は $2$ に等しいが、長さ $2$ の曲線は線分に限られ、それは原点を通る。この例では、条件 (a)〜(d) はすべて成り立たない。一方、$S^2$ は、コンパクトなので条件 (b) を満たし、任意の2点を最短測地線（大円の短いほうの弧）で結べる)

- **3. 完備性の帰結と例**
  - Corollary 3.4-1 (コンパクト多様体は完備：$M$ がコンパクトなら、$M$ は測地的完備である)
  - Proof ($M$ 自身が有界な閉集合で、コンパクトなので、Theorem 3.4-1 の条件 (b) が成り立つ)
  - Proposition 3.4-1 (閉部分多様体の完備性：$(M,g)$ が完備で、$N \subset M$ が閉部分集合である埋め込まれた部分多様体ならば、誘導計量について $N$ は完備である)
  - Proof ($N$ が連結の場合を考える（そうでなければ各連結成分に適用する）。$N$ の曲線の長さは $M$ での長さと同じなので、$d_N \ge d_M|_N$ である。$(x_k)$ を $(N,d_N)$ のコーシー列とすると、$d_M$ でもコーシー列で、$M$ の完備性から $x \in M$ に収束する)
  - Example 3.4-3 (ユークリッド空間内の閉曲面：$\mathbb{R}^3$ は完備なので、閉集合である埋め込まれた曲面は、誘導計量について完備である。たとえば、単位球面 $S^2$、双曲面 $\{x^2 + y^2 - z^2 = -1,\ z > 0\}$、懸垂面（カテノイド）がそうである。一方、$\{x^2 + y^2 < 1,\ z = 0\}$ は閉集合でないので、完備でない)
  - Remark (最短測地線は一意とは限らない：完備な多様体の2点を結ぶ最短測地線は、存在しますが、一意とは限りません。$S^2$ の北極と南極は、無数の子午線で結ばれ、そのどれも最短です。円柱 $S^1 \times \mathbb{R}$ でも、円周の反対側にある2点を結ぶ最短測地線は2本あります)

---

## Chapter 4: 曲率テンソル
**テーマ:** リーマン曲率テンソル・断面曲率・リッチ曲率・スカラー曲率

### §4.1 リーマン曲率テンソルの定義
**内容:** 共変微分の非可換性による定義、対称性と反対称性

- **1. 共変微分の非可換性と曲率テンソル**
  - Definition 4.1-1 (リーマン曲率テンソル：リーマン多様体 $(M,g)$ のレビ＝チビタ接続 $\nabla$ に対し、ベクトル場 $X,Y,Z$ から次のベクトル場を対応させる写像 $R$ を、リーマン曲率テンソル（Riemann curvature tensor）という。 $R(X,Y)Z = \nabla_X\nabla_YZ - \nabla_Y\nabla_XZ - \nabla_{[X,Y]}Z$)
  - Example 4.1-1 (ユークリッド空間：$\mathbb{R}^n$ の標準計量では、$\nabla_XZ$ は $Z$ の成分を $X$ 方向に微分したものである。よって $\nabla_X\nabla_YZ - \nabla_Y\nabla_XZ = [X,Y]Z$（成分ごとの微分）で、$\nabla_{[X,Y]}Z$ と一致する。したがって $R = 0$ である)
  - Proposition 4.1-1 (曲率のテンソル性：$R(X,Y)Z$ は $X,Y,Z$ について $C^\infty(M)$ 線形である。すなわち、関数 $f$ に対し、次が成り立つ。 $R(fX,Y)Z = R(X,fY)Z = R(X,Y)(fZ) = f\,R(X,Y)Z$ したがって、$R$ は $(1,3)$ 型のテンソル場で、$R(X,Y)Z$ の点 $p$ での値は、$X_p,Y_p,Z_p$ だけで決まる)
  - Proof ($[fX,Y] = f[X,Y] - (Yf)X$ である)
  - Definition 4.1-2 (曲率の成分：局所座標 $(x^i)$ で、次のように成分 $R^l{}_{kij}$（添字の位置は下の注意に従う）と共変成分 $R_{ijkl}$ を定める。 $R(\partial_i,\partial_j)\partial_k = \sum_lR^l{}_{kij}\,\partial_l, \qquad R_{ijkl} = g\bigl(R(\partial_i,\partial_j)\partial_k,\partial_l\bigr)$ このとき、クリストッフェル記号を使って次のように書ける。 $R^l{}_{kij} = \partial_i\Gamma^l_{jk} - \partial_j\Gamma^l_{ik} + \sum_m\Gamma^m_{jk}\Gamma^l_{im} - \sum_m\Gamma^m_{ik}\Gamma^l_{jm}$)
  - Example 4.1-2 (球面：単位球面 $S^2$ の球座標 $(\theta,\phi)$ では、$\Gamma^\theta_{\phi\phi} = -\sin\theta\cos\theta$、$\Gamma^\phi_{\theta\phi} = \cot\theta$ で、他は $0$ である。公式を $(i,j,k) = (\theta,\phi,\phi)$ に適用する。 $R^\theta{}_{\phi\theta\phi} = \partial_\theta\Gamma^\theta_{\phi\phi} - \partial_\phi\Gamma^\theta_{\theta\phi} - \Gamma^\phi_{\theta\phi}\Gamma^\theta_{\phi\phi} = (\sin^2\theta - \cos^2\theta) + \cos^2\theta = \sin^2\theta$ である（$\Gamma^\theta_{\theta m} = 0$ より第3項は消える）。$R^\phi{}_{\phi\theta\phi} = 0$ と合わせて、$R(\partial_\theta,\partial_\phi)\partial_\phi = \sin^2\theta\,\partial_\theta$ である。したがって $g(R(\partial_\theta,\partial_\phi)\partial_\phi,\partial_\theta) = \sin^2\theta$ は、$g_{\theta\theta}g_{\phi\phi} - g_{\theta\phi}^2 = \sin^2\theta$ と等しい)

- **2. 曲率テンソルの対称性**
  - Proposition 4.1-2 (曲率テンソルの対称性：(1) $R(X,Y,Z,W) = -R(Y,X,Z,W)$ (2) $R(X,Y,Z,W) = -R(X,Y,W,Z)$ (3) （第1ビアンキ恒等式）次が成り立つ。 $R(X,Y)Z + R(Y,Z)X + R(Z,X)Y = 0$ (4) $R(X,Y,Z,W) = R(Z,W,X,Y)$)
  - Proof ((1) は定義から明らかである。 (2) 計量的の条件を2回使うと $XY\,g(Z,W) = g(\nabla_X\nabla_YZ,W) + g(\nabla_YZ,\nabla_XW) + g(\nabla_XZ,\nabla_YW) + g(Z,\nabla_X\nabla_YW)$ である)
  - Example 4.1-3 (独立な成分の個数：次元 $2$ では、対称性 (1)、(2) より、$R_{ijkl}$ で $i \ne j$ かつ $k \ne l$ の成分だけが残り、それらは $R_{1212}$ の符号違いなので、独立な成分は $R_{1212}$ の1つだけである。球面では $R_{\theta\phi\phi\theta} = \sin^2\theta$ で、$R_{\theta\phi\theta\phi} = -\sin^2\theta$ である（Example 4.1-2 と (2)）)

- **3. 第2ビアンキ恒等式**
  - Theorem 4.1-1 (第2ビアンキ恒等式：曲率テンソル $R$ の共変微分について、次が成り立つ。 $(\nabla_XR)(Y,Z)W + (\nabla_YR)(Z,X)W + (\nabla_ZR)(X,Y)W = 0$)
  - Proof (両辺はテンソルなので、点 $p$ で座標ベクトル場 $\partial_i,\partial_j,\partial_k,\partial_m$ について確かめれば十分である。$p$ で $\Gamma^l_{ij}(p) = 0$ となる座標をとる（Proposition 2.3-3）)
  - Example 4.1-4 (球面での確認：球面 $S^2$ では、$R$ は計量 $g$ から作られる（§4.2 で示すように $R(X,Y)Z = g(Y,Z)X - g(X,Z)Y$）。$\nabla g = 0$ なので、$\nabla R = 0$ となり、第2ビアンキ恒等式は自明に成り立つ)
  - Remark (曲率が測るもの：曲率は、平行移動の経路依存性を測ります。$X,Y$ で張られる小さい平行四辺形の周りに、ベクトル $Z$ を平行移動して一周させると、$Z$ は $R(X,Y)Z$ に比例する量だけずれます（§7.4 のホロノミー）)

### §4.2 断面曲率
**内容:** 2次元平面に対する曲率の定義、定曲率空間の特徴づけ

- **1. 断面曲率の定義**
  - Definition 4.2-1 (断面曲率：$T_pM$ の2次元部分空間 $\sigma$ と、その基底 $X,Y$ に対し、次の値を $\sigma$ の断面曲率（sectional curvature）といい、$K(\sigma)$ と書く。 $K(\sigma) = \frac{g\bigl(R(X,Y)Y,X\bigr)}{g(X,X)\,g(Y,Y) - g(X,Y)^2}$)
  - Example 4.2-1 (ユークリッド空間と2次元球面：$\mathbb{R}^n$ では $R = 0$ なので、すべての平面で $K = 0$ である。$S^2$ では、接空間自身が唯一の平面で、Example 4.1-2 より $K = \sin^2\theta/\sin^2\theta = 1$ である)
  - Proposition 4.2-1 (等長写像による不変性：$f : (M,g) \to (N,h)$ が局所等長写像ならば、任意の平面 $\sigma \subset T_pM$ に対し、次が成り立つ。 $K_N(df_p\sigma) = K_M(\sigma)$)
  - Proof ($f$ を、$p$ の近傍から開集合への微分同相として考える。$f_*$ でベクトル場を移すと、$(X,Y) \mapsto f_*^{-1}\bigl(\nabla^N_{f_*X}f_*Y\bigr)$ は、$M$ のねじれのない計量的な接続である)

- **2. 断面曲率と曲率テンソル**
  - Lemma 4.2-1 (対称性をもつ4重線形形式の決定：実ベクトル空間 $V$ 上の4重線形形式 $T$ が、Proposition 4.1-2 の (1)〜(4) の対称性をもち、すべての $X,Y \in V$ で $T(X,Y,Y,X) = 0$ ならば、$T = 0$ である)
  - Proof ($T(X+Z,Y,Y,X+Z) = 0$ を展開すると、$T(X,Y,Y,Z) + T(Z,Y,Y,X) = 0$ である。(4) と (1)、(2) より $T(Z,Y,Y,X) = T(Y,X,Z,Y) = T(X,Y,Y,Z)$ なので、$T(X,Y,Y,Z) = 0$ を得る)
  - Proposition 4.2-2 (一定の断面曲率をもつ点：点 $p$ で、すべての平面の断面曲率が $\kappa$ に等しいならば、$p$ で次が成り立つ。 $R(X,Y)Z = \kappa\bigl(g(Y,Z)X - g(X,Z)Y\bigr)$ 逆に、この式が成り立つならば、すべての平面の断面曲率は $\kappa$ である。特に $n = 2$ では、各点で、この式が成り立つ)
  - Proof ($R_\kappa(X,Y,Z,W) = \kappa\bigl(g(Y,Z)g(X,W) - g(X,Z)g(Y,W)\bigr)$ とおく。定義から、Proposition 4.1-2 の (1)〜(4) が確かめられる)

- **3. 定曲率空間と平坦性**
  - Definition 4.2-2 (定曲率空間：すべての点のすべての平面で断面曲率が同じ値 $\kappa$ である連結なリーマン多様体を、定曲率空間（space of constant curvature）といい、$\kappa = 0$ のとき平坦（flat）という。完備で単連結な定曲率空間を空間形（space form）という)
  - Example 4.2-2 (平坦な空間：$\mathbb{R}^n$ は平坦である（Example 4.2-1）。円柱 $S^1 \times \mathbb{R}$ は、$\mathbb{R}^2$ の局所等長写像による商なので、Proposition 4.2-1 より平坦である)
  - Proposition 4.2-3 (共形平坦な計量の曲率：$\mathbb{R}^n$ の開集合上の計量 $g = e^{2u}\sum(dx^i)^2$ に対し、$du(p) = 0$ である点 $p$ で、次が成り立つ。 $R^l{}_{kij}(p) = u_{ik}\delta_{jl} - u_{il}\delta_{jk} - u_{jk}\delta_{il} + u_{jl}\delta_{ik}$ ここで $u_{ij} = \partial_i\partial_ju$ である)
  - Proof (Proposition 2.3-1 より $\Gamma^l_{jk} = u_j\delta_{kl} + u_k\delta_{jl} - u_l\delta_{jk}$ である。$p$ で $du = 0$ なので $\Gamma(p) = 0$ で、Definition 4.1-2 の $\Gamma\Gamma$ の項は消える)
  - Example 4.2-3 (球面の曲率：球面 $S^n \subset \mathbb{R}^{n+1}$ の、ステレオ射影の逆写像 $\sigma(x) = \bigl(2x,\ 1-|x|^2\bigr)/(1+|x|^2)$ を座標とする。$s = 1+|x|^2$ とおくと、$ds = 2x\cdot dx$ で、$|d\sigma|^2 = 4|dx|^2/s^2 - 4\,ds^2/s^3 + 4(|x|^2+1)\,ds^2/s^4 = 4|dx|^2/s^2$ なので、計量は $u = \log 2 - \log(1+|x|^2)$ による $e^{2u}\sum(dx^i)^2$ である。$u_i = -2x_i/(1+|x|^2)$ は原点で $0$ で、$u_{ij}(0) = -2\delta_{ij}$ である。Proposition 4.2-3 より、原点で次を得る。 $R^l{}_{kij} = -4\bigl(\delta_{ik}\delta_{jl} - \delta_{il}\delta_{jk}\bigr)$ 原点で $g_{ij} = 4\delta_{ij}$ なので、$R(\partial_i,\partial_j)\partial_k = 4(\delta_{jk}\partial_i - \delta_{ik}\partial_j) = g(\partial_j,\partial_k)\partial_i - g(\partial_i,\partial_k)\partial_j$ である。Proposition 4.2-2 より、原点で、すべての平面の断面曲率が $1$ である。$O(n+1)$ は $S^n$ に推移的に作用する等長変換群なので、Proposition 4.2-1 より、すべての点で $K = 1$ である。計量を定数倍 $g \to r^2g$ すると、$\Gamma$ も $R(X,Y)Z$ も変わらず、断面曲率の分子は $r^2$ 倍、分母は $r^4$ 倍になるので、半径 $r$ の球面の断面曲率は $1/r^2$ である)
  - Example 4.2-4 (双曲空間の曲率：上半空間 $\mathbb{H}^n = \{x_n > 0\}$（計量 $g = \sum(dx^i)^2/x_n^2$）で、$u = -\log x_n$、$a = u_n = -1/x_n$ とおく。$\Gamma^l_{jk} = a\,P^l_{jk}$（$P^l_{jk} = \delta_{jn}\delta_{kl} + \delta_{kn}\delta_{jl} - \delta_{ln}\delta_{jk}$）で、$\partial_ia = \delta_{in}a^2$ である。Definition 4.1-2 の公式に代入して整理すると（$n$ を含む項は、すべて打ち消し合う）、次を得る。 $R^l{}_{kij} = \frac{1}{x_n^2}\bigl(\delta_{ik}\delta_{jl} - \delta_{il}\delta_{jk}\bigr)$ よって $R(\partial_i,\partial_j)\partial_k = x_n^{-2}(\delta_{ik}\partial_j - \delta_{jk}\partial_i) = -\bigl(g(\partial_j,\partial_k)\partial_i - g(\partial_i,\partial_k)\partial_j\bigr)$ で、Proposition 4.2-2 より $K \equiv -1$ である)
  - Theorem 4.2-1 (平坦性の特徴づけ：リーマン多様体 $(M,g)$ について、次は同値である。 (a) $R = 0$ である。 (b) 各点の近傍が、$\mathbb{R}^n$ の開集合と等長である)
  - Proof ($(b) \Rightarrow (a)$：Proposition 4.2-1 と Example 4.2-1 による。 $(a) \Rightarrow (b)$：$p$ の座標近傍で、$p$ を原点とする座標 $(x^1,\ldots,x^n)$ による立方体 $C$ をとる)
  - Remark (2次元の断面曲率とガウス曲率：2次元では、断面曲率は各点での1つの関数で、微分幾何Iのガウス曲率と一致します（§6.2 のガウス方程式から従います）)

### §4.3 リッチテンソルとスカラー曲率
**内容:** 縮約による定義、アインシュタイン方程式との関係への言及

- **1. リッチテンソル**
  - Definition 4.3-1 (リッチテンソル：$Y,Z$ に対し、線形写像 $X \mapsto R(X,Y)Z$ のトレースを $\mathrm{Ric}(Y,Z)$ と書き、リッチテンソル（Ricci tensor）という。正規直交基底 $e_1,\ldots,e_n$ を使うと、次のように書ける。 $\mathrm{Ric}(Y,Z) = \sum_{i=1}^n g\bigl(R(e_i,Y)Z,e_i\bigr)$ 座標では $\displaystyle R_{jk} = \sum_iR^i{}_{kij}$ である)
  - Example 4.3-1 (定曲率空間：断面曲率が $\kappa$ の空間では、Proposition 4.2-2 より $R(e_i,Y)Z = \kappa\bigl(g(Y,Z)e_i - g(e_i,Z)Y\bigr)$ なので、$g(R(e_i,Y)Z,e_i) = \kappa\bigl(g(Y,Z) - g(e_i,Z)g(Y,e_i)\bigr)$ である。$i$ について足して、次を得る。 $\mathrm{Ric} = (n-1)\,\kappa\,g$ よって $S^n$ では $(n-1)g$、$\mathbb{H}^n$ では $-(n-1)g$、$\mathbb{R}^n$ では $0$ である)
  - Proposition 4.3-1 (リッチテンソルの性質：(1) $\mathrm{Ric}(Y,Z) = \mathrm{Ric}(Z,Y)$ である。 (2) 単位ベクトル $e_1$ と、それを含む正規直交基底 $e_1,\ldots,e_n$ に対し、次が成り立つ。 $\mathrm{Ric}(e_1,e_1) = \sum_{i=2}^nK(e_1,e_i)$ ここで、$K(e_1,e_i)$ は $e_1,e_i$ が張る平面の断面曲率である)
  - Proof ((1) Proposition 4.1-2 の (4)、(1)、(2) より $R(e_i,Y,Z,e_i) = R(Z,e_i,e_i,Y) = R(e_i,Z,Y,e_i)$ なので、$\mathrm{Ric}$ は対称である)

- **2. スカラー曲率**
  - Definition 4.3-2 (スカラー曲率：リッチテンソルの計量に関するトレースをスカラー曲率（scalar curvature）といい、$S$、$\mathrm{Scal}$ などと書く。 $S = \sum_{i=1}^n\mathrm{Ric}(e_i,e_i) = \sum_{i \ne j}K(e_i,e_j)$)
  - Example 4.3-2 (スカラー曲率の例：断面曲率が $\kappa$ の空間では、Example 4.3-1 より $S = n(n-1)\kappa$ である。特に、2次元では $S = 2K$ で、単位球面 $S^2$ では $S = 2$、$S^n$ では $n(n-1)$ である)

- **3. 縮約ビアンキ恒等式とアインシュタイン多様体**
  - Theorem 4.3-1 (縮約ビアンキ恒等式：リッチテンソルの発散 $\displaystyle (\mathrm{div}\,\mathrm{Ric})(Y) = \sum_i(\nabla_{e_i}\mathrm{Ric})(e_i,Y)$ について、次が成り立つ。 $\mathrm{div}\,\mathrm{Ric} = \tfrac12\,dS$)
  - Proof (点 $p$ で正規直交基底 $e_i$ をとる。第2ビアンキ恒等式に、$e_a,e_i,e_j$ と、最後の2つの引数 $e_k,e_i$ を代入して、$i$ と $j = k$ について足す)
  - Theorem 4.3-2 (シュアーの補題：$n \ge 3$ の連結なリーマン多様体で、関数 $f$ により $\mathrm{Ric} = f\,g$ ならば、$f$ は定数である)
  - Proof ($S = nf$ なので、Theorem 4.3-1 の右辺は $\tfrac n2\,df$ である。左辺は $\mathrm{div}(fg) = df$ である（$\nabla g = 0$）。よって $\frac{n-2}{2}\,df = 0$ で、$n \ge 3$ より $df = 0$ である)
  - Corollary 4.3-1 (断面曲率が点ごとに一定ならば定曲率：$n \ge 3$ の連結なリーマン多様体で、各点 $p$ で断面曲率が平面によらず、値 $\kappa(p)$ であるならば、$\kappa$ は定数である)
  - Proof (Example 4.3-1 より $\mathrm{Ric} = (n-1)\kappa\,g$ で、Theorem 4.3-2 より $(n-1)\kappa$ は定数である)
  - Definition 4.3-3 (アインシュタイン多様体：定数 $\lambda$ により、次が成り立つリーマン多様体をアインシュタイン多様体（Einstein manifold）という。 $\mathrm{Ric} = \lambda\,g$)
  - Example 4.3-3 (アインシュタイン多様体の例：定曲率空間は、$\lambda = (n-1)\kappa$ のアインシュタイン多様体である。積 $S^2\times S^2$ は、各因子の曲率が積の曲率テンソルに別々に現れる（積の接続は成分ごとの接続で、$R$ も各因子の $R$ の和となる）ので、$\mathrm{Ric} = g_1 + g_2 = g$ で、$\lambda = 1$ のアインシュタイン多様体であるが、定曲率ではない（$e_1,e_2$ を第1因子、$e_3,e_4$ を第2因子の正規直交基底とすると、平面 $\mathrm{span}(e_1,e_3)$ の断面曲率は $0$、$\mathrm{span}(e_1,e_2)$ は $1$）。一方、$S^2\times\mathbb{R}$ は、$\mathrm{Ric} = g_{S^2} + 0$ で、アインシュタインではない)
  - Remark (アインシュタイン方程式との関係：一般相対性理論の真空のアインシュタイン方程式は、宇宙項 $\Lambda$ を含めて $\mathrm{Ric} - \tfrac12Sg + \Lambda g = 0$ と書かれます)

### §4.4 曲率と局所幾何
**内容:** ヤコビ方程式、共役点の概念、測地線の安定性との関係、キリング場の空間の次元の上限と最大対称な空間

- **1. ヤコビ場**
  - Lemma 4.4-1 (共変微分の交換関係：$H$ に沿うベクトル場 $V$ に対し、次が成り立つ。 $D_sD_tV - D_tD_sV = R(\partial_sH,\partial_tH)V$)
  - Proof (局所座標で $\displaystyle V = \sum_kv^k\,\partial_k\circ H$ と書く。$v^k$ の微分を含む項は、$\partial_s\partial_tv^k = \partial_t\partial_sv^k$ により、$D_sD_t - D_tD_s$ で打ち消し合う)
  - Definition 4.4-1 (ヤコビ場：測地線 $\gamma : I \to M$ に沿うベクトル場 $J$ が、次の方程式を満たすとき、$\gamma$ に沿うヤコビ場（Jacobi field）という。この方程式をヤコビ方程式（Jacobi equation）という。 $\frac{D^2J}{dt^2} + R(J,\gamma')\gamma' = 0$)
  - Example 4.4-1 (定曲率空間のヤコビ場：断面曲率が $\kappa$ の空間で、単位速さの測地線 $\gamma$ と、$\gamma'$ に直交する平行なベクトル場 $E$ をとる。Proposition 4.2-2 より $R(fE,\gamma')\gamma' = \kappa f\,E$ なので、$J = f(t)E$ がヤコビ場であることは、次の方程式と同値である。 $f'' + \kappa f = 0$ $J(0) = 0$、$J'(0) = E(0)$ の解は、$\kappa = 0$ で $f = t$、$\kappa = 1$ で $f = \sin t$、$\kappa = -1$ で $f = \sinh t$ である)
  - Proposition 4.4-1 (測地線の変分とヤコビ場：$H(s,t)$ が、各 $s$ で $t \mapsto H(s,t)$ が測地線であるような滑らかな写像ならば、$J(t) = \partial_sH(0,t)$ は、測地線 $\gamma(t) = H(0,t)$ に沿うヤコビ場である)
  - Proof (測地線の方程式より $D_t\partial_tH = 0$ である。Lemma 3.2-1 より $D_s\partial_tH = D_t\partial_sH$ である)

- **2. 共役点と測地線の安定性**
  - Definition 4.4-2 (共役点：測地線 $\gamma : [0,b] \to M$ について、$\gamma(t_0)$（$0 < t_0 \le b$）が $\gamma(0)$ に共役（conjugate）であるとは、$J(0) = 0$ かつ $J(t_0) = 0$ を満たす、恒等的に $0$ でないヤコビ場 $J$ が存在することをいう)
  - Example 4.4-2 (球面の共役点：$S^n$ の単位速さの測地線 $\gamma$ に沿って、Example 4.4-1 の $J = \sin t\,E$ は、$t = \pi$ で $0$ になる。よって $\gamma(\pi)$ は $\gamma(0)$ の共役点で、実際に、出発点の対蹠点にあたる。一方、$\mathbb{R}^n$ では、$J(0) = 0$ のヤコビ場は $tE$ の形で、$t > 0$ でゼロにならないので、共役点はない)
  - Proposition 4.4-2 (ヤコビ場と指数写像：$v,w \in T_pM$ に対し、$J(t) = d(\exp_p)_{tv}(tw)$ は、測地線 $\gamma_v$ に沿う、$J(0) = 0$、$J'(0) = w$ のヤコビ場である。したがって、$\gamma_v(t_0)$（$t_0 > 0$）が $p$ の共役点であることは、$d(\exp_p)_{t_0v}$ が正則でないことと同値である)
  - Proof ($H(s,t) = \exp_p(t(v+sw))$ は測地線の族なので、Proposition 4.4-1 より $J = \partial_sH(0,t) = d(\exp_p)_{tv}(tw)$ はヤコビ場である)
  - Proposition 4.4-3 (非正曲率では共役点がない：すべての断面曲率が $0$ 以下ならば、どの測地線にも、共役点は存在しない)
  - Proof ($J \not\equiv 0$ を、$J(0) = 0$ のヤコビ場とし、$f = g(J,J)$ とおく。 $f'' = 2g(J',J') + 2g(J'',J) = 2|J'|^2 - 2g\bigl(R(J,\gamma')\gamma',J\bigr)$ である)
  - Example 4.4-3 (安定性の比較：Example 4.4-1 のヤコビ場 $|J| = f(t)$ は、$\mathbb{R}^2$ では $t$ で線形に、双曲平面では $\sinh t$ で指数的に大きくなる。つまり、近くから出る2本の測地線は、双曲平面では指数的に離れていく。球面では $\sin t$ で振動し、$t = \pi$ で再び出会う)

- **3. キリング場の空間の次元の上限**
  - Proposition 4.4-4 (キリング場はヤコビ場：$X$ をキリング場、$\gamma$ を測地線とするとき、$X\circ\gamma$ は $\gamma$ に沿うヤコビ場である)
  - Proof (キリング場 $X$ の局所フロー $\varphi_s$ は、局所等長写像である。$H(s,t) = \varphi_s(\gamma(t))$ は、各 $s$ で測地線（Proposition 3.1-3）で、$\partial_sH(0,t) = X(\gamma(t))$ である)
  - Theorem 4.4-1 (キリング場の次元の上限：連結な $n$ 次元リーマン多様体上のキリング場全体の空間の次元は、$n(n+1)/2$ 以下である。さらに、点 $p$ を固定するとき、キリング場 $X$ は、$X(p)$ と $(\nabla X)_p$ で決まる)
  - Proof ($X(p) = 0$ かつ $(\nabla X)_p = 0$ ならば、$X \equiv 0$ であることを示す。$B_\varepsilon(p)$ を測地球とし、$q = \exp_p(v) \in B_\varepsilon(p)$ とする)
  - Example 4.4-4 (上限が達成される例：$\mathbb{R}^n$ のキリング場は、平行移動 $\partial_i$（$n$ 個）と、回転 $x_i\partial_j - x_j\partial_i$（$n(n-1)/2$ 個）で張られ、次元は $n(n+1)/2$ である。$S^n$ のキリング場は、$\mathbb{R}^{n+1}$ の回転 $x_i\partial_j - x_j\partial_i$（$n(n+1)/2$ 個）の制限で、次元は上限に等しい。一方、平坦トーラス $T^n$ では、キリング場は平行移動の $n$ 次元だけで、上限より小さい)
  - Theorem 4.4-2 (最大対称な空間：連結な $n$ 次元リーマン多様体 $M$ のキリング場全体の次元が $n(n+1)/2$ ならば、$M$ は定曲率空間である)
  - Proof (各点 $x$ で、写像 $X \mapsto (X(x),(\nabla X)_x)$ は単射で（Theorem 4.4-1）、定義域と値域の次元が等しいので、全射である。よって、任意の $v \in T_xM$ と歪対称な $A$ に対し、$X(x) = v$、$(\nabla X)_x = A$ となるキリング場が存在する)
  - Remark (最大対称な空間と等長変換群：実は、定曲率空間は、局所的に、$n(n+1)/2$ 次元のキリング場の空間をもちます（$\mathbb{H}^n$ でも同様です）。したがって、局所的に最大の対称性をもつ空間は、ちょうど定曲率空間です)

---

## Chapter 5: 曲率と大域的性質
**テーマ:** 変分公式、ボンネ＝マイヤーの定理、カルタン＝アダマールの定理、比較定理

### §5.1 第1変分公式と第2変分公式
**内容:** エネルギー汎関数の変分、指数形式と共役点

- **1. 第2変分公式**
  - Theorem 5.1-1 (第2変分公式：測地線 $\gamma$ の固定端点の変分 $H$ について、次が成り立つ。 $\frac{d^2}{ds^2}\Big|_{s=0}E(c_s) = \int_0^b\Bigl(|V'|^2 - g\bigl(R(V,\gamma')\gamma',V\bigr)\Bigr)dt$)
  - Proof (Theorem 3.2-1 の証明より、すべての $s$ で $\displaystyle E'(s) = \int_0^bg(D_t\partial_sH,\partial_tH)\,dt$ である)

- **2. 指数形式**
  - Definition 5.1-1 (指数形式：測地線 $\gamma : [0,b] \to M$ に対し、$V,W \in \mathcal{V}_0$ の対称な双線形形式 $I$ を、次で定め、指数形式（index form）という。 $I(V,W) = \int_0^b\Bigl(g(V',W') - g\bigl(R(V,\gamma')\gamma',W\bigr)\Bigr)dt$)
  - Example 5.1-1 (ユークリッド空間と球面：$\mathbb{R}^n$ では $I(V,V) = \int|V'|^2dt$ で、$V \in \mathcal{V}_0$ が $V' = 0$ ならば $V = 0$ なので、$V \ne 0$ で $I(V,V) > 0$ である。 $S^n$ の単位速さの測地線 $\gamma$ で長さ $b > \pi$ のものと、平行な単位ベクトル場 $E \perp \gamma'$ に対し、$V = \sin(\pi t/b)E$ とおく。$R(V,\gamma')\gamma' = V$ なので、次のとおりである。 $I(V,V) = \int_0^b\Bigl(\frac{\pi^2}{b^2}\cos^2\frac{\pi t}{b} - \sin^2\frac{\pi t}{b}\Bigr)dt = \frac b2\Bigl(\frac{\pi^2}{b^2} - 1\Bigr) < 0$)
  - Proposition 5.1-1 (指数形式の部分積分と零空間：(1) $V,W \in \mathcal{V}_0$ と、$V$ が滑らかな区間を分ける分点 $0 < t_1 < \cdots < t_{k-1} < b$ に対し、次が成り立つ。 $I(V,W) = -\int_0^bg\bigl(V'' + R(V,\gamma')\gamma',W\bigr)dt \quad - \sum_{i=1}^{k-1}g\bigl(W(t_i),V'(t_i^+) - V'(t_i^-)\bigr)$ (2) $W \in \mathcal{V}_0$ が、すべての $V \in \mathcal{V}_0$ に対し $I(V,W) = 0$ を満たすことは、$W$ が $\gamma$ に沿う（滑らかな）ヤコビ場であることと同値である)
  - Proof ((1) 各小区間で $\int g(V',W')dt = [g(V',W)] - \int g(V'',W)dt$ である。$W$ は連続で、両端で $0$ なので、分点での項が、公式の第2項になる)

- **3. 指数形式と共役点**
  - Theorem 5.1-2 (共役点を越えると負の方向がある：測地線 $\gamma : [0,b] \to M$ が、ある $0 < t_0 < b$ で $\gamma(0)$ の共役点 $\gamma(t_0)$ をもつならば、$I(V,V) < 0$ となる $V \in \mathcal{V}_0$ が存在する)
  - Proof ($J \not\equiv 0$ を、$J(0) = J(t_0) = 0$ のヤコビ場とし、$W = J$（$[0,t_0]$）、$W = 0$（$[t_0,b]$）とおく。$W \in \mathcal{V}_0$ で、Proposition 5.1-1 (1) より $I(W,W) = 0$ である)
  - Theorem 5.1-3 (共役点がなければ指数形式は正定値：測地線 $\gamma : [0,b] \to M$ に、区間 $(0,b]$ で $\gamma(0)$ の共役点がないならば、$V \in \mathcal{V}_0$、$V \ne 0$ に対し $I(V,V) > 0$ である)
  - Proof ($e_1,\ldots,e_n$ を $T_{\gamma(0)}M$ の基底とし、$J_i$ を $J_i(0) = 0$、$J_i'(0) = e_i$ のヤコビ場とする)
  - Proposition 5.1-2 (最短測地線の指数形式は非負：測地線 $\gamma : [0,b] \to M$ が、端点を結ぶ曲線の中で最短ならば、すべての $W \in \mathcal{V}_0$ に対し $I(W,W) \ge 0$ である)
  - Proof ($H(s,t) = \exp_{\gamma(t)}(sW(t))$ は固定端点の変分で、各 $s$ で $s \mapsto H(s,t)$ が測地線なので、Theorem 5.1-1 の証明の $A$ は $0$ である。$E'(0) = 0$ で、$E''(0) = I(W,W)$ である)
  - Corollary 5.1-1 (最短測地線と共役点：測地線 $\gamma : [0,b] \to M$ が、端点を結ぶ曲線の中で最短ならば、$\gamma(0)$ の共役点は、$\gamma((0,b))$ に存在しない)
  - Proof (共役点 $\gamma(t_0)$（$0 < t_0 < b$）があれば、Theorem 5.1-2 より $I(W,W) < 0$ となる $W \in \mathcal{V}_0$ があり、Proposition 5.1-2 に反する)
  - Example 5.1-2 (球面の測地線：$S^n$ で、単位速さの測地線 $\gamma$ の最初の共役点は $\gamma(\pi)$ である（Example 4.4-2）。よって、$b < \pi$ では指数形式は正定値で、$b > \pi$ では負の方向がある。$\gamma|_{[0,b]}$ が最短であるのは $b \le \pi$ のときに限る)
  - Remark (モース指数定理：指数形式 $I$ が負定値となる $\mathcal{V}_0$ の部分空間の最大次元を、$\gamma$ の指数といいます。モースの指数定理は、この値が、$(0,b)$ にある $\gamma(0)$ の共役点の重複度の総和に等しいと述べます)

### §5.2 ボンネ＝マイヤーの定理とシンジの定理
**内容:** リッチ曲率が正の定数以上である完備多様体のコンパクト性と基本群の有限性、正の断面曲率をもつ閉多様体のシンジの定理

- **1. ボンネ＝マイヤーの定理**
  - Theorem 5.2-1 (ボンネ＝マイヤーの定理：$(M,g)$ を、$n \ge 2$ 次元の完備で連結なリーマン多様体とし、定数 $\kappa > 0$ に対し、すべての単位ベクトル $v$ で次が成り立つとする。 $\mathrm{Ric}(v,v) \ge (n-1)\,\kappa$ このとき、$M$ の直径は $\pi/\sqrt\kappa$ 以下で、$M$ はコンパクトである)
  - Proof (任意の2点 $p,q$ を、最短測地線 $\gamma : [0,L] \to M$（単位速さ、$L = d(p,q)$）で結ぶ（Theorem 3.4-1）。$L > \pi/\sqrt\kappa$ と仮定する)
  - Example 5.2-1 (定理の鋭さと条件の必要性：単位球面 $S^n$ は $\mathrm{Ric} = (n-1)g$ で、直径が $\pi$ なので、評価は最良である。一方、条件が「$\mathrm{Ric} > 0$」だけでは、結論は成り立たない。回転放物面 $\{z = x^2+y^2\}$ は、完備でガウス曲率が至るところ正であるが、コンパクトでない（曲率が無限遠で $0$ に近づく）)

- **2. 基本群の有限性**
  - Lemma 5.2-1 (被覆空間の完備性：$\pi : \widetilde M \to M$ が被覆写像で、$\widetilde M$ に $\pi^*g$ を入れる。$(M,g)$ が完備ならば、$\widetilde M$ も完備である)
  - Proof ($\pi$ は局所等長写像なので、測地線を測地線に写す（Proposition 3.1-3）)
  - Corollary 5.2-1 (基本群の有限性：Theorem 5.2-1 の仮定をみたす多様体 $M$ の基本群 $\pi_1(M)$ は、有限群である)
  - Proof (普遍被覆 $\pi : \widetilde M \to M$ に $\pi^*g$ を入れる。局所等長写像なので、曲率テンソルは保たれ（Proposition 4.2-1 の証明）、リッチ曲率の条件は $\widetilde M$ でも成り立つ。Lemma 5.2-1 より $\widetilde M$ は完備である)
  - Example 5.2-2 (射影空間と基本群：実射影空間 $\mathbb{R}P^n = S^n/\{\pm1\}$ は、$S^n$ の等長変換 $-1$ による商で、$\mathrm{Ric} = (n-1)g$ の完備な多様体である。基本群は $\mathbb{Z}/2$ で有限であり、Corollary 5.2-1 と一致する。一方、トーラス $T^n$ の基本群 $\mathbb{Z}^n$ は無限なので、$T^n$ には $\mathrm{Ric} \ge (n-1)\kappa > 0$ となる完備計量が存在しない)

- **3. シンジの定理**
  - Lemma 5.2-2 (閉測地線の存在：コンパクトなリーマン多様体で、自明でない自由ホモトピー類は、その類の閉曲線のうち長さが最小のものを、閉測地線として含む)
  - Proof (（概略）類の閉曲線の長さの下限を $\ell > 0$ とする。$M$ がコンパクトなので、一様な $\delta > 0$ があり、距離 $\delta$ 未満の2点は、一意の最短測地線で結ばれ、それは端点に連続に依存する)
  - Theorem 5.2-2 (シンジの定理：$M$ を、偶数次元の、コンパクトで向き付け可能な連結リーマン多様体で、すべての断面曲率が正であるものとする。このとき $M$ は単連結である)
  - Proof ($M$ が単連結でないとして矛盾を導く。自明でない自由ホモトピー類をとり、Lemma 5.2-2 の長さ最小の閉測地線 $\gamma : [0,L] \to M$（単位速さ）を得る。 $P : T_{\gamma(0)}M \to T_{\gamma(0)}M$ を、$\gamma$ に沿う1周の平行移動とする)
  - Example 5.2-3 (条件の必要性：実射影平面 $\mathbb{R}P^2$ は、$K = 1$、偶数次元、コンパクトであるが、向き付け不可能で、基本群は $\mathbb{Z}/2$ である。実射影空間 $\mathbb{R}P^3$ は、$K = 1$、向き付け可能、コンパクトであるが、奇数次元で、基本群は $\mathbb{Z}/2$ である。したがって、向き付け可能性と偶数次元は、どちらも外せない)
  - Remark (シンジの定理の系と使い方：向き付け不可能な場合も、向き付けの2重被覆（断面曲率は同じで正）にシンジの定理を適用でき、基本群は $\mathbb{Z}/2$ になります)

### §5.3 カルタン＝アダマールの定理
**内容:** 断面曲率が非正の完備単連結多様体がユークリッド空間と微分同相であること

- **1. 非正曲率と指数写像**
  - Definition 5.3-1 (ハダマール多様体：完備で単連結な、断面曲率が非正（$K \le 0$）のリーマン多様体をハダマール多様体（Hadamard manifold）という)
  - Example 5.3-1 (ハダマール多様体の例：$\mathbb{R}^n$（$K = 0$）と、双曲空間 $\mathbb{H}^n$（$K = -1$）は、ハダマール多様体である。$\mathbb{H}^n$ の完備性は、次のように示される。上半空間 $\{(x,y) : y > 0\}$ で、$p = (x_0,y_0)$ から長さ $r$ 以内の曲線は、$\int|dy|/y \le r$ より、$y \in [y_0e^{-r},y_0e^r]$ にとどまり、さらに $|\Delta x| \le \int|dx| \le y_0e^r\,r$ である。したがって、距離についての閉球は、$\mathbb{H}^n$ のコンパクトな部分集合に含まれ、有界な閉集合はコンパクトで、Theorem 3.4-1 より完備である。球面は $K > 0$ なので、ハダマール多様体ではない)
  - Proposition 5.3-1 (非正曲率での指数写像：$(M,g)$ が完備で連結、$K \le 0$ ならば、任意の $p \in M$ で、$\exp_p : T_pM \to M$ は、$T_pM$ 全体で定義された局所微分同相写像である)
  - Proof (完備性より $\exp_p$ は $T_pM$ 全体で定義される（Theorem 3.4-1）。Proposition 4.4-3 より、共役点はないので、Proposition 4.4-2 より、$d(\exp_p)_v$ は、すべての $v$ で正則である。逆関数定理より、局所微分同相である)

- **2. 局所等長写像と被覆写像**
  - Lemma 5.3-1 (局所微分同相による引き戻しの完備性：$p \in M$ で、$\exp_p : T_pM \to M$ が $T_pM$ 全体で定義された局所微分同相であるとする。$T_pM$ に、引き戻し計量 $h = \exp_p^*g$ を入れると、$(T_pM,h)$ は完備である)
  - Proof ($\exp_p : (T_pM,h) \to (M,g)$ は局所等長写像なので、測地線を測地線に写す。原点を通る直線 $c(t) = tv$ に対し、$\exp_p\circ c = \gamma_v$ は $M$ の測地線である。局所等長写像による測地線の逆像は、測地線なので（局所的に逆写像をとる）、$c$ は $h$ の測地線である)
  - Lemma 5.3-2 (完備多様体からの局所等長写像は被覆写像：$(N,h)$ を完備で連結なリーマン多様体、$(M,g)$ を連結なリーマン多様体とし、$f : N \to M$ を局所等長写像とする。このとき $f$ は全射で、被覆写像である)
  - Proof (局所等長写像は測地線を測地線に写すので（Proposition 3.1-3）、$f\circ\exp_n = \exp_{f(n)}\circ df_n$ が成り立つ。左辺が $T_nN$ 全体で定義されるので、$\exp_{f(n)}$ は $T_{f(n)}M$ 全体で定義され、Theorem 3.4-1 より、$M$ は完備である)

- **3. カルタン＝アダマールの定理と応用**
  - Theorem 5.3-1 (カルタン＝アダマールの定理：$(M,g)$ を、完備で連結な、断面曲率が非正のリーマン多様体とする。このとき、任意の $p \in M$ で、$\exp_p : T_pM \to M$ は被覆写像である。特に、$M$ の普遍被覆は $\mathbb{R}^n$ と微分同相で、$M$ が単連結ならば、$\exp_p$ は微分同相で、$M \cong \mathbb{R}^n$ である)
  - Proof (Proposition 5.3-1 と Lemma 5.3-1 より、引き戻し計量 $h$ で $(T_pM,h)$ は完備で、$\exp_p : (T_pM,h) \to (M,g)$ は局所等長写像である。Lemma 5.3-2 より、$\exp_p$ は被覆写像である。$T_pM$ は単連結なので、これは普遍被覆である)
  - Example 5.3-2 (指数写像が被覆写像になる例：平坦トーラス $T^n = \mathbb{R}^n/\mathbb{Z}^n$ は、完備で $K = 0$ である。$\exp_p$ は、商写像 $\mathbb{R}^n \to T^n$ と同一視され、被覆写像である。$\mathbb{H}^n$ では、$\exp_p$ は $T_p\mathbb{H}^n \cong \mathbb{R}^n$ から $\mathbb{H}^n$ への微分同相である。一方、$K > 0$ の $S^2$ では、$\exp_p$ は被覆写像でない（半径 $\pi$ の円周を、対蹠点1点につぶす）)
  - Corollary 5.3-1 (非正曲率の閉多様体：$M$ がコンパクトで連結な $n$ 次元（$n \ge 1$）多様体で、断面曲率が非正の計量をもつならば、$\pi_1(M)$ は無限群である。特に、単連結なコンパクト多様体（$n \ge 1$）は、$K \le 0$ の計量をもたない)
  - Proof (コンパクトなら完備である（Corollary 3.4-1）。Theorem 5.3-1 より、普遍被覆は $\mathbb{R}^n$ で、コンパクトでない)
  - Remark (カルタン＝アダマールの定理の意味：球面 $S^n$（$n \ge 2$）は、コンパクトで単連結なので、$K \le 0$ の計量をもちません。また、種数が $2$ 以上の閉曲面は、$K = -1$ の計量をもちます（一意化定理）が、その普遍被覆は双曲平面です)

### §5.4 定曲率空間形の分類
**内容:** 単連結な空間形が球面・ユークリッド空間・双曲空間に限ること

- **1. 定曲率空間のモデル**
  - Definition 5.4-1 (モデル空間：実数 $\kappa$ に対し、関数 $\mathrm{sn}_\kappa$ を次で定める。 $\mathrm{sn}_\kappa(s) = \begin{cases} \sin(\sqrt\kappa\,s)/\sqrt\kappa & (\kappa > 0) \\ s & (\kappa = 0) \\ \sinh(\sqrt{-\kappa}\,s)/\sqrt{-\kappa} & (\kappa < 0) \end{cases}$ また、$n$ 次元のモデル空間 $M^n_\kappa$ を、$\kappa > 0$ では半径 $1/\sqrt\kappa$ の球面、$\kappa = 0$ では $\mathbb{R}^n$、$\kappa < 0$ では上半空間 $\{y > 0\}$ に計量 $(dx^2 + dy^2)/(-\kappa\,y^2)$ を入れたものとする)
  - Example 5.4-1 (モデル空間の性質：$M^n_\kappa$ は、完備で、単連結で、断面曲率が $\kappa$ である。実際、$\kappa = 1$ の球面と、$\kappa = -1$ の上半空間の曲率は、Example 4.2-3 と Example 4.2-4 で計算した。計量を $c^2$ 倍すると、曲率は $1/c^2$ 倍になる（Example 4.2-3）ので、一般の $\kappa$ が得られる。完備性は、Corollary 3.4-1（球面）と、Example 5.3-1（双曲空間）による。単連結性は、$n \ge 2$ の球面と、可縮な空間 $\mathbb{R}^n$、上半空間から従う)
  - Lemma 5.4-1 (定曲率空間の指数写像の微分：断面曲率が $\kappa$ の空間で、$v \ne 0$ が $\exp_p$ の定義域に属するとする。$w \in T_pM$ を、$w = a\,v + w_\perp$（$w_\perp \perp v$）と分け、$P$ を $\gamma_v$ に沿う $p$ から $\gamma_v(1)$ への平行移動とする。このとき、次が成り立つ。 $d(\exp_p)_v(w) = a\,\gamma_v'(1) + \frac{\mathrm{sn}_\kappa(|v|)}{|v|}\,P(w_\perp)$)
  - Proof ($d(\exp_p)_v(v) = \gamma_v'(1)$ は、$t \mapsto \exp_p(tv)$ の微分である)
  - Proposition 5.4-1 (引き戻し計量の一致：$(M,g)$ と $(M',g')$ が、同じ次元で、ともに断面曲率が $\kappa$ であるとし、$p \in M$、$p' \in M'$ と、線形等長写像 $I : T_pM \to T_{p'}M'$ をとる。$v$ が $\exp_p$ と $\exp_{p'}\circ I$ の両方の定義域に入っているとき、次が成り立つ。 $\exp_p^*g = \bigl(\exp_{p'}\circ I\bigr)^*g'$)
  - Proof ($v = 0$ では、両辺とも $g_p$ である。$v \ne 0$ で、$w,\tilde w \in T_pM$ を、$w = av + w_\perp$、$\tilde w = \tilde av + \tilde w_\perp$ と分ける)
  - Example 5.4-2 (球面の指数写像の引き戻し計量：$S^2$ の $p$ と $v \ne 0$ で、$T_pM$ を極座標 $(r,\alpha)$ で表すと、Proposition 5.4-1（$\kappa = 1$）は $\exp_p^*g = dr^2 + \sin^2r\,d\alpha^2$ を与える（Example 3.3-4）。$r = \pi$ で $d\alpha$ の係数が $0$ になるのは、半径 $\pi$ の円周が1点につぶれることに対応する)

- **2. 空間形の分類**
  - Theorem 5.4-1 (キリング＝ホップの定理：$n \ge 2$ とする。完備で単連結で、断面曲率が定数 $\kappa$ である $n$ 次元リーマン多様体は、モデル空間 $M^n_\kappa$ と等長である)
  - Proof ($M$ を、そのような多様体とする。$p \in M$、$p_0 \in M^n_\kappa$ と、線形等長写像 $I : T_pM \to T_{p_0}M^n_\kappa$ をとる)
  - Corollary 5.4-1 (完備な定曲率空間の商による記述：完備で連結な定曲率 $\kappa$ の多様体 $M$ は、$M^n_\kappa$ の等長変換の、自由かつ固有不連続に作用する部分群 $\Gamma$ による商 $M^n_\kappa/\Gamma$ と等長である)
  - Proof (普遍被覆 $\widetilde M$ に引き戻し計量を入れる。Lemma 5.2-1 より完備で、曲率は保たれるので（Proposition 4.2-1）、Theorem 5.4-1 より $\widetilde M \cong M^n_\kappa$ である)
  - Example 5.4-3 (定曲率空間の商：平坦トーラス $T^n = \mathbb{R}^n/\mathbb{Z}^n$（$\kappa = 0$）、実射影空間 $\mathbb{R}P^n = S^n/\{\pm1\}$（$\kappa = 1$）が、その例である。$n = 2$ では、$\kappa = -1$ で、種数が $2$ 以上の向き付け可能な閉曲面が $\mathbb{H}^2/\Gamma$ と書ける。このとき、面積はガウス＝ボンネの定理（3-14 微分幾何I の Theorem 7.3-1）から $2\pi(2g-2)$ と決まる)
  - Remark (局所的な一意性：Proposition 5.4-1 は、定曲率の空間が、局所的には、曲率の値と次元だけで決まることも意味しています。したがって、「断面曲率が定数」という条件は、局所的には、等長の差を一切許さない強い条件です)

### §5.5 比較定理
**内容:** ラウチの比較定理、トポノゴフの比較定理、ビショップ＝グロモフの体積比較定理の主張と応用

- **1. ラウチの比較定理**
  - Theorem 5.5-1 (ラウチの比較定理：すべての断面曲率が $\kappa$ 以下のリーマン多様体で、単位速さの測地線 $\gamma$ に沿う、$J(0) = 0$、$J'(0) \perp \gamma'(0)$ のヤコビ場 $J$ は、次を満たす。ここで、$\kappa > 0$ のときは $0 \le t < \pi/\sqrt\kappa$、$\kappa \le 0$ のときは $t \ge 0$ とする。 $|J(t)| \ge \mathrm{sn}_\kappa(t)\,|J'(0)|$ 特に、$\gamma(0)$ の共役点は、この範囲にない)
  - Proof ($J'(0) \ne 0$ とする。$J \perp \gamma'$ が保たれる（$g(J,\gamma')'' = 0$ と初期条件）)
  - Example 5.5-1 (ラウチの定理の使用：$\kappa = 0$ の場合は、$K \le 0$ のときの評価 $|J(t)| \ge t\,|J'(0)|$ で、Proposition 4.4-3 を強めたものになる。$K \le 1$ の多様体では、$\gamma$ に沿う最初の共役点は、$S^n$ の場合の $t = \pi$ より、早く現れることはない)
  - Proposition 5.5-1 (正の曲率の下限と共役点：すべての断面曲率が $\kappa > 0$ 以上ならば、単位速さの測地線 $\gamma$ に沿う、$\gamma(0)$ の最初の共役点は、$t \le \pi/\sqrt\kappa$ にある)
  - Proof ($L > \pi/\sqrt\kappa$ とし、Theorem 5.2-1 の証明と同じ $V_i = \sin(\pi t/L)E_i$ をとる)

- **2. トポノゴフの比較定理**
  - Definition 5.5-1 (比較三角形：測地三角形 $\triangle pqr$（辺は最短測地線）に対し、辺の長さが同じ $|pq|, |qr|, |rp|$ であるモデル空間 $M^2_\kappa$ の測地三角形 $\triangle\bar p\bar q\bar r$ を、比較三角形（comparison triangle）という)
  - Example 5.5-2 (比較三角形の角：$\kappa = 0$ では、比較三角形はユークリッド平面の三角形で、角は余弦定理 $\cos\bar\angle p = (|pq|^2 + |pr|^2 - |qr|^2)/(2|pq||pr|)$ で決まる。$\kappa = 1$ では、球面三角法の余弦定理 $\cos|qr| = \cos|pq|\cos|pr| + \sin|pq|\sin|pr|\cos\bar\angle p$ で決まる)
  - Theorem 5.5-2 (トポノゴフの比較定理：$M$ を完備で、断面曲率が $\kappa$ 以上のリーマン多様体とし、$\triangle pqr$ を、辺が最短測地線の測地三角形（$\kappa > 0$ のときは周長が $2\pi/\sqrt\kappa$ 未満）とする。このとき、各頂点の角は、比較三角形の対応する角以上である。 $\angle p \ge \bar\angle p, \qquad \angle q \ge \bar\angle q, \qquad \angle r \ge \bar\angle r$)
  - Proof (（概略）証明は2段階である。(1) 小さい三角形では、Proposition 5.5-1 と同様の評価を、ラウチの定理の「$K \ge \kappa$」版（ヤコビ場の上からの評価）に置き換えて、辺の長さの比較を得る)
  - Example 5.5-3 (内角の和：$\kappa = 0$ のとき、$K \ge 0$ の完備な多様体の測地三角形の内角の和は、比較三角形の内角の和 $\pi$ 以上である。たとえば、単位球面（$K = 1$）の測地三角形の内角の和は $\pi$ より大きい)

- **3. ビショップ＝グロモフの体積比較**
  - Definition 5.5-2 (モデル空間の球の体積：$n$ 次元モデル空間 $M^n_\kappa$ の半径 $r$ の球の体積を、次で定め、$V_\kappa^n(r)$ と書く（$\kappa > 0$ では $r \le \pi/\sqrt\kappa$）。 $V_\kappa^n(r) = \mathrm{vol}(S^{n-1})\int_0^r\mathrm{sn}_\kappa(s)^{n-1}\,ds$)
  - Example 5.5-4 (モデル球の体積：$\kappa = 0$ では $V_0^n(r) = \mathrm{vol}(S^{n-1})\,r^n/n$ である。$n = 2$、$\kappa = 1$ では $\displaystyle V_1^2(r) = 2\pi\int_0^r\sin s\,ds = 2\pi(1-\cos r)$（球冠の面積）で、$r = \pi$ で $4\pi$ である)
  - Theorem 5.5-3 (ビショップ＝グロモフの体積比較：$M$ を完備な $n$ 次元リーマン多様体で、$\mathrm{Ric} \ge (n-1)\kappa$ とする。このとき、任意の $p \in M$ に対し、次の比は $r$ について非増加で、$r \to 0$ で $1$ に収束する（$\kappa > 0$ では $r \le \pi/\sqrt\kappa$）。 $\frac{\mathrm{vol}\,B_r(p)}{V_\kappa^n(r)}$ 特に $\mathrm{vol}\,B_r(p) \le V_\kappa^n(r)$ である)
  - Proof (（概略）測地極座標 $(r,u)$ で、体積要素を $A(r,u)\,dr\,du$ と書く（$u \in S^{n-1}$）。$A$ は、$d(\exp_p)$ の行列式（ヤコビ場の体積）で、$r \to 0$ で $r^{n-1}$ のように振る舞う)
  - Example 5.5-5 (リッチ曲率が非負の場合：$\mathrm{Ric} \ge 0$ のとき、$V_0^n(r) = c_nr^n$ なので、$\mathrm{vol}\,B_R(p)/\mathrm{vol}\,B_r(p) \le (R/r)^n$（$r \le R$）、とくに $\mathrm{vol}\,B_r(p) \le c_nr^n$ である。したがって、体積の増大度は、$\mathbb{R}^n$ を超えない)
  - Remark (比較幾何学の意味：比較定理は、「曲率の不等式から、大域的な形を知る」ための基本的な道具です。ボンネ＝マイヤーの定理（Theorem 5.2-1）は、ラウチ型の比較（共役点の位置）の、リッチ曲率版です)

---

## Chapter 6: 部分多様体の幾何と対称空間
**テーマ:** 部分多様体の基本方程式、極小部分多様体、対称空間

### §6.1 リーマン部分多様体と第二基本形式
**内容:** 誘導計量、第二基本形式、法接続

- **1. 誘導計量と第二基本形式**
  - Definition 6.1-1 (第二基本形式：接ベクトル場 $X,Y$ に対し、$\bar\nabla_XY$ の法成分を $\mathrm{II}(X,Y)$ と書き、$M$ の第二基本形式（second fundamental form）という。 $\bar\nabla_XY = \nabla_XY + \mathrm{II}(X,Y)$ この分解をガウスの公式（Gauss formula）という)
  - Example 6.1-1 (ユークリッド空間内の単位球面：$S^n \subset \mathbb{R}^{n+1}$ で、位置ベクトル $p$ が単位法ベクトルである。$\bar\nabla_XY = D_XY$（成分ごとの微分）で、$g(Y,p) = 0$ を $X$ 方向に微分すると $g(D_XY,p) = -g(Y,D_Xp) = -g(X,Y)$ である。よって次を得る。 $\mathrm{II}(X,Y) = -g(X,Y)\,p$)
  - Proposition 6.1-1 (誘導接続と第二基本形式の性質：(1) $\nabla_XY = (\bar\nabla_XY)^T$ は、誘導計量 $g$ のレビ＝チビタ接続である。 (2) $\mathrm{II}$ は、$N M$ に値をとる、対称な $C^\infty(M)$ 双線形写像（対称な $(0,2)$ 型テンソルで、法ベクトル値）である)
  - Proof ((1) 接成分をとる操作は、アフィン接続の公理を保つ。ねじれは $(\bar\nabla_XY - \bar\nabla_YX)^T = [X,Y]^T = [X,Y]$ から消える)

- **2. 形状作用素と法接続**
  - Definition 6.1-2 (形状作用素と法接続：法ベクトル場 $\xi$ と、接ベクトル場 $X$ に対し、$\bar\nabla_X\xi$ を、接成分と法成分に分ける。 $\bar\nabla_X\xi = -A_\xi X + \nabla^\perp_X\xi$ $A_\xi : T_pM \to T_pM$ を形状作用素（shape operator）、$\nabla^\perp$ を法接続（normal connection）という。この分解をワインガルテンの公式（Weingarten formula）という)
  - Example 6.1-2 (球面の形状作用素：Example 6.1-1 の球面で、法ベクトル場 $\xi = p$ に対し、$D_Xp = X$ は接ベクトルなので、$A_pX = -X$、$\nabla^\perp_Xp = 0$ である)
  - Proposition 6.1-2 (形状作用素と第二基本形式：形状作用素は、自己共役な線形写像で、次が成り立つ。 $g(A_\xi X,Y) = \bar g\bigl(\mathrm{II}(X,Y),\xi\bigr)$ また、$\nabla^\perp$ は、法束の計量的な接続である)
  - Proof ($\bar g(Y,\xi) = 0$ を $X$ で微分すると、$0 = \bar g(\bar\nabla_XY,\xi) + \bar g(Y,\bar\nabla_X\xi) = \bar g(\mathrm{II}(X,Y),\xi) - g(Y,A_\xi X)$ となり、公式を得る)
  - Example 6.1-3 (円柱面：$\mathbb{R}^3$ の円柱面 $M = \{x^2+y^2 = 1\}$ で、単位法ベクトル $\nu = (x,y,0)$ をとる。接ベクトル $e_1 = (-y,x,0)$（円周方向）、$e_2 = (0,0,1)$（軸方向）に対し、$D_{e_1}\nu = e_1$、$D_{e_2}\nu = 0$ である。よって、$A_\nu e_1 = -e_1$、$A_\nu e_2 = 0$ で、主曲率は $-1,0$ である)

- **3. 全測地的部分多様体と平均曲率**
  - Proposition 6.1-3 (測地線と第二基本形式：$M$ の曲線 $\gamma$ に対し、$\bar\nabla_{\gamma'}\gamma' = \nabla_{\gamma'}\gamma' + \mathrm{II}(\gamma',\gamma')$ である。したがって、次の条件は同値である。 (a) $\mathrm{II} = 0$ である。 (b) $M$ の測地線は、すべて $\bar M$ の測地線である)
  - Proof (最初の式は、ガウスの公式で $X = Y = \gamma'$ とすればよい)
  - Definition 6.1-3 (全測地的部分多様体と平均曲率ベクトル：$\mathrm{II} = 0$ を満たす部分多様体を全測地的（totally geodesic）という。$k = \dim M$ と、$T_pM$ の正規直交基底 $e_1,\ldots,e_k$ に対し、次を平均曲率ベクトル（mean curvature vector）という。 $\vec H = \frac1k\sum_{i=1}^k\mathrm{II}(e_i,e_i)$)
  - Example 6.1-4 (全測地的な例と平均曲率ベクトル：$\mathbb{R}^n$ の線型部分空間と、$S^n$ の大球面（$\mathbb{R}^{n+1}$ の線型部分空間との共通部分）は、全測地的である。$S^n \subset \mathbb{R}^{n+1}$ の平均曲率ベクトルは、Example 6.1-1 より $\vec H = -p$ で、長さ $1$ である。半径 $r$ の球面では $|\vec H| = 1/r$ である)
  - Remark (超曲面の場合と曲面論との関係：余次元 $1$ の場合、単位法ベクトル場 $\nu$ をとると、$\mathrm{II}(X,Y) = h(X,Y)\nu$（$h(X,Y) = g(A_\nu X,Y)$）と書けます。$A_\nu$ の固有値が主曲率で、その平均が平均曲率です)

### §6.2 ガウス方程式とコダッチ＝メインアルディ方程式
**内容:** 部分多様体の曲率と周囲の曲率の関係、曲面論の一般化

- **1. ガウス方程式**
  - Theorem 6.2-1 (ガウス方程式：$M \subset \bar M$ について、次が成り立つ。 $R(X,Y,Z,W) = \bar R(X,Y,Z,W) \quad - \bar g\bigl(\mathrm{II}(X,Z),\mathrm{II}(Y,W)\bigr) \quad + \bar g\bigl(\mathrm{II}(X,W),\mathrm{II}(Y,Z)\bigr)$)
  - Proof (ガウスの公式より $\bar\nabla_X\bar\nabla_YZ = \bar\nabla_X\bigl(\nabla_YZ + \mathrm{II}(Y,Z)\bigr)$ である。この接成分を調べる)
  - Corollary 6.2-1 (断面曲率の関係：$X,Y \in T_pM$ が正規直交ならば、$M$ での断面曲率 $K$ と、$\bar M$ での、同じ平面の断面曲率 $\bar K$ について、次が成り立つ。 $K(X,Y) = \bar K(X,Y) \quad + \bar g\bigl(\mathrm{II}(X,X),\mathrm{II}(Y,Y)\bigr) - \bigl|\mathrm{II}(X,Y)\bigr|^2$)
  - Proof (Theorem 6.2-1 で $Z = Y$、$W = X$ とおくと、$R(X,Y,Y,X) = \bar R(X,Y,Y,X) - \bar g(\mathrm{II}(X,Y),\mathrm{II}(Y,X)) + \bar g(\mathrm{II}(X,X),\mathrm{II}(Y,Y))$ で、$\mathrm{II}$ は対称なので、公式を得る)
  - Example 6.2-1 (球面とクリフォードトーラス：$S^n \subset \mathbb{R}^{n+1}$ では、$\bar K = 0$、$\mathrm{II}(X,Y) = -g(X,Y)p$ なので、正規直交な $X,Y$ に対し $K = 0 + 1 - 0 = 1$ である。円柱面 $x^2+y^2 = 1$ では、主曲率が $-1,0$ で（Example 6.1-3）、$K = (-1)\cdot0 = 0$ である。クリフォードトーラス $\{|z_1| = |z_2| = 1/\sqrt2\} \subset S^3$ は、§6.3 の Example 6.3-3 で計算するように、正規直交な $X,Y$ に対し $\mathrm{II}(X,X) = -\nu$、$\mathrm{II}(Y,Y) = \nu$、$\mathrm{II}(X,Y) = 0$（$\nu$ は $S^3$ の中での単位法ベクトル）で、$K = 1 + (-1)(1) - 0 = 0$ で平坦である)

- **2. コダッチ＝メインアルディ方程式**
  - Definition 6.2-1 (第二基本形式の共変微分：第二基本形式の共変微分を、次で定める。ここで $\nabla$ は $TM$ のレビ＝チビタ接続、$\nabla^\perp$ は法接続である。 $(\nabla_X\mathrm{II})(Y,Z) = \nabla^\perp_X\bigl(\mathrm{II}(Y,Z)\bigr) - \mathrm{II}(\nabla_XY,Z) - \mathrm{II}(Y,\nabla_XZ)$)
  - Example 6.2-2 (球面では第二基本形式が平行：$S^n \subset \mathbb{R}^{n+1}$ では $\mathrm{II}(Y,Z) = -g(Y,Z)p$ で、$\nabla^\perp p = 0$ である。したがって $(\nabla_X\mathrm{II})(Y,Z) = -\bigl(X\,g(Y,Z) - g(\nabla_XY,Z) - g(Y,\nabla_XZ)\bigr)p = 0$ で、$\nabla\mathrm{II} = 0$ である)
  - Theorem 6.2-2 (コダッチ＝メインアルディ方程式：$M \subset \bar M$ について、次が成り立つ。 $\bigl(\bar R(X,Y)Z\bigr)^\perp = (\nabla_X\mathrm{II})(Y,Z) - (\nabla_Y\mathrm{II})(X,Z)$)
  - Proof ($\bar\nabla_X\bar\nabla_YZ = \bar\nabla_X(\nabla_YZ + \mathrm{II}(Y,Z))$ の法成分は、$\mathrm{II}(X,\nabla_YZ) + \nabla^\perp_X\mathrm{II}(Y,Z)$ である)
  - Corollary 6.2-2 (定曲率空間の超曲面：周囲が定曲率空間で、$M$ が単位法ベクトル場 $\nu$ をもつ超曲面で、$\mathrm{II}(X,Y) = h(X,Y)\nu$ とすると、次が成り立つ。 $(\nabla_Xh)(Y,Z) = (\nabla_Yh)(X,Z)$)
  - Proof (周囲の曲率が $\bar\kappa$ のとき、$\bar R(X,Y)Z = \bar\kappa(\bar g(Y,Z)X - \bar g(X,Z)Y)$ は接ベクトルなので、法成分は $0$ である)

- **3. 超曲面への応用**
  - Theorem 6.2-3 (全臍的超曲面：$n \ge 2$ とし、$M^n \subset \mathbb{R}^{n+1}$ を連結な超曲面で、すべての点で形状作用素が $A_\nu = \lambda\,\mathrm{id}$ （$\lambda$ は関数）と書けるとする。このとき $M$ は、超平面か、球面の一部である)
  - Proof ($h(X,Y) = \lambda g(X,Y)$ で、Corollary 6.2-2 より $(X\lambda)g(Y,Z) = (Y\lambda)g(X,Z)$ である。$n \ge 2$ なので、$X \perp Y$、$Z = Y$ と選ぶと $X\lambda = 0$ となる)
  - Example 6.2-3 (全臍的でない例：円柱面（Example 6.1-3）は、主曲率が $-1,0$ で異なるので、全臍的でなく、定理の結論（球面か平面）とも整合する)
  - Proposition 6.2-1 (閉超曲面は正曲率の点をもつ：$M^n \subset \mathbb{R}^{n+1}$ を、コンパクトな超曲面（$n \ge 2$）とする。原点から最も遠い点 $p$（$R = |p|$）で、すべての平面の断面曲率は $1/R^2$ 以上である。特に、$K \le 0$ のコンパクトな超曲面は存在しない)
  - Proof ($f(x) = |x|^2/2$ を $M$ に制限する。$X,Y$ を接ベクトル場とすると、$Yf = \langle x,Y\rangle$ で、$X(Yf) - (\nabla_XY)f = \langle X,Y\rangle + \langle x,D_XY - \nabla_XY\rangle$ なので、次を得る)
  - Example 6.2-4 (閉曲面とトーラス：Proposition 6.2-1 より、$\mathbb{R}^3$ の閉曲面（コンパクトな曲面）は、ガウス曲率が正の点をもつ。特に、ガウス曲率が恒等的に $0$ の閉曲面（平坦なトーラス）を、$\mathbb{R}^3$ に、滑らかに等長にはめ込むことはできない。一方、$\mathbb{R}^4$ には、クリフォードトーラスとして、平坦なトーラスが等長に埋め込まれる。また、$\mathbb{R}^3$ の通常のトーラスは、外側で $K > 0$、内側で $K < 0$ である)
  - Remark (驚異の定理と基本定理：ガウス方程式は、ガウスの驚異の定理の一般化です。$\mathbb{R}^{n+1}$ の超曲面では、断面曲率が第二基本形式だけで書けるので、計量だけで決まる量（$K$）が、周囲の空間での曲がり方（$h$）の組み合わせで表されることを意味します)

### §6.3 極小部分多様体
**内容:** 平均曲率ベクトル、面積の第一変分

- **1. 平均曲率ベクトルと体積の第一変分**
  - Proposition 6.3-1 (体積の第一変分公式：変分 $F_s = F(s,\cdot)$ による体積 $\mathrm{vol}(F_s)$ について、次が成り立つ。 $\frac{d}{ds}\Big|_{s=0}\mathrm{vol}(F_s) = -k\int_M\bar g\bigl(\vec H,V\bigr)\,d\mathrm{vol}$)
  - Proof ($g_s = F_s^*\bar g$ とおく。Lemma 3.2-1 より $D_s\partial_iF = D_i\partial_sF$ なので、$s = 0$ で $\partial_sg_s(X,Y) = \bar g(\bar\nabla_XV,Y) + \bar g(X,\bar\nabla_YV)$ である)
  - Definition 6.3-1 (極小部分多様体：平均曲率ベクトルが $\vec H = 0$ の部分多様体を極小部分多様体（minimal submanifold）という)
  - Example 6.3-1 (全測地的部分多様体：全測地的部分多様体は $\mathrm{II} = 0$ なので、極小である（Definition 6.1-3）。たとえば、$\mathbb{R}^N$ の線型部分空間や、$S^N$ の大球面である。球面 $S^n \subset \mathbb{R}^{n+1}$ は $\vec H = -p \ne 0$ なので、極小でない)
  - Corollary 6.3-1 (極小性と臨界点：部分多様体が、内部にコンパクトな台をもつすべての変分に対し、体積の臨界点であることは、極小であることと同値である)
  - Proof (極小ならば、Proposition 6.3-1 の右辺が $0$ である。逆に、臨界点とする)

- **2. 極小部分多様体の性質**
  - Proposition 6.3-2 (座標関数のラプラシアン：$M^k \subset \mathbb{R}^N$ の座標関数 $x = (x^1,\ldots,x^N)$ に対し、次が成り立つ。 $\Delta_Mx = k\,\vec H$)
  - Proof (関数 $x^a$ のヘッセ行列は、$\mathrm{Hess}\,x^a(X,Y) = X(Yx^a) - (\nabla_XY)x^a = \bigl(D_XY - \nabla_XY\bigr)^a = \mathrm{II}(X,Y)^a$ である)
  - Theorem 6.3-1 (閉極小部分多様体は存在しない：$\mathbb{R}^N$ には、$k \ge 1$ 次元のコンパクトで境界のない極小部分多様体は存在しない)
  - Proof ($M$ が、そのようなものとして、連結としてよい。Proposition 6.3-2 より $\Delta_Mx^a = 0$ である)
  - Proposition 6.3-3 (極小曲面のガウス曲率：$\mathbb{R}^3$ の極小曲面のガウス曲率は、すべての点で $0$ 以下で、$K = 0$ となる点では、その点で $\mathrm{II} = 0$ である)
  - Proof (正規直交基底 $e_1,e_2$ で $h = h(\cdot,\cdot)$ とおく。$\vec H = 0$ より $h_{11} + h_{22} = 0$ である)

- **3. 極小部分多様体の例**
  - Example 6.3-2 (カテノイド：$\mathbb{R}^3$ の回転面 $X(z,\phi) = (r(z)\cos\phi,\ r(z)\sin\phi,\ z)$ を考える。単位法ベクトルは $\nu = (\cos\phi,\sin\phi,-r')/w$（$w = \sqrt{1+r'^2}$）である。計量は $g_{zz} = w^2$、$g_{\phi\phi} = r^2$、$g_{z\phi} = 0$ で、$h_{ij} = \langle\partial_i\partial_jX,\nu\rangle$ は、$h_{zz} = r''/w$、$h_{\phi\phi} = -r/w$、$h_{z\phi} = 0$ である。 $2\vec H = \Bigl(\frac{h_{zz}}{g_{zz}} + \frac{h_{\phi\phi}}{g_{\phi\phi}}\Bigr)\nu = \Bigl(\frac{r''}{w^3} - \frac{1}{rw}\Bigr)\nu$ よって、極小であることは $rr'' = 1 + r'^2$ と同値で、$r(z) = a\cosh(z/a)$ がその解である（$rr'' = \cosh^2(z/a) = 1 + \sinh^2(z/a)$）。この曲面をカテノイド（catenoid）という。主曲率は $\pm1/(a\cosh^2(z/a))$ で、$K = -1/(a^2\cosh^4(z/a)) < 0$ である)
  - Example 6.3-3 (クリフォードトーラス：$S^3 \subset \mathbb{R}^4$ の曲面 $T = \{(\cos\alpha,\sin\alpha,\cos\beta,\sin\beta)/\sqrt2\}$ を考える。$X_\alpha = (-\sin\alpha,\cos\alpha,0,0)/\sqrt2$、$X_\beta = (0,0,-\sin\beta,\cos\beta)/\sqrt2$ は直交し、長さは $1/\sqrt2$ である。$\nu = (\cos\alpha,\sin\alpha,-\cos\beta,-\sin\beta)/\sqrt2$ は、$S^3$ の接ベクトルで $T$ に直交する単位ベクトルである。$S^3$ の中での第二基本形式は、$\nu \perp X$ なので $h_{ij} = \langle\partial_i\partial_jX,\nu\rangle$ と書け（$S^3$ の接続は $D_XY + \langle X,Y\rangle X$ で、$\nu$ との内積は変わらない）、$h_{\alpha\alpha} = -1/2$、$h_{\beta\beta} = 1/2$、$h_{\alpha\beta} = 0$ である。 $\sum_i\frac{h_{ii}}{g_{ii}} = \frac{-1/2}{1/2} + \frac{1/2}{1/2} = 0$ よって $T$ は、$S^3$ の極小曲面である。$e_\alpha = \sqrt2X_\alpha$、$e_\beta = \sqrt2X_\beta$ に対し $h(e_\alpha,e_\alpha) = -1$、$h(e_\beta,e_\beta) = 1$ なので、Corollary 6.2-1 により、$K = 1 + (-1)(1) - 0 = 0$ で、平坦である。これは、Theorem 6.3-1 の $\mathbb{R}^N$ を $S^N$ に変えると、閉極小部分多様体が存在することの例である)
  - Remark (極小と面積最小：面積を最小にする曲面は、極小曲面ですが、逆は成り立ちません。たとえば、カテノイドの十分長い部分は、同じ境界をもつ、2枚の円板の和より面積が大きくなり、面積を最小にしません)

### §6.4 対称空間の入門
**内容:** 測地的対称、曲率テンソルの平行性、球面・双曲空間・グラスマン多様体の例

- **1. 測地的対称と対称空間**
  - Definition 6.4-1 (測地的対称：リーマン多様体 $M$ の点 $p$ と、$\exp_p$ が $B_\varepsilon(0)$ で微分同相となる $\varepsilon$ に対し、測地球 $B_\varepsilon(p)$ から自身への写像 $s_p$ を、次で定め、$p$ での測地的対称（geodesic symmetry）という。 $s_p\bigl(\exp_p(v)\bigr) = \exp_p(-v)$)
  - Example 6.4-1 (測地的対称の例：$\mathbb{R}^n$ では $\exp_p(v) = p+v$ なので、$s_p(x) = 2p - x$ である。$S^n$ では、Example 3.3-2 の式から、$s_p(x) = -x + 2\langle x,p\rangle p$（$p$ を通る軸のまわりの $\pi$ 回転）で、$O(n+1)$ の元である。上半平面 $\mathbb{H}^2$ の点 $i$ では、$s_i(z) = -1/z$ である（$f'(i) = -1$ で、Example 1.3-6 の等長変換）)
  - Definition 6.4-2 (局所対称空間と対称空間：各点 $p$ で、測地的対称 $s_p$ が、$p$ の近傍で等長写像であるリーマン多様体を、局所対称空間（locally symmetric space）という。連結なリーマン多様体で、各点 $p$ に対し、$M$ 全体の等長変換 $s_p$ で、$s_p(p) = p$、$d(s_p)_p = -\mathrm{id}$ となるものがあるとき、（大域）対称空間（symmetric space）という)
  - Example 6.4-2 (対称空間の例：Example 6.4-1 の $s_p$ は、$\mathbb{R}^n$、$S^n$、$\mathbb{H}^2$ の全体の等長変換で、$d(s_p)_p = -\mathrm{id}$ である。よって、これらは対称空間である。対称空間の積も、各因子の対称を同時に使って、対称空間である)

- **2. 曲率テンソルの平行性**
  - Theorem 6.4-1 (局所対称空間の特徴づけ：リーマン多様体 $M$ について、次は同値である。 (a) $M$ は局所対称空間である。 (b) $\nabla R = 0$ である)
  - Proof ($(a) \Rightarrow (b)$：$s_p$ は $p$ の近傍で等長写像で、$d(s_p)_p = -\mathrm{id}$ である)
  - Example 6.4-3 (定曲率空間：定曲率空間では $R(X,Y)Z = \kappa(g(Y,Z)X - g(X,Z)Y)$ で、$\nabla g = 0$ より $\nabla R = 0$ である。よって、Theorem 6.4-1 より局所対称空間である。一方、$\nabla R \ne 0$ の例として、回転放物面がある（頂点以外の点で、ガウス曲率が変化し、$\nabla R \ne 0$）)
  - Theorem 6.4-2 (対称空間の完備性と等質性：対称空間 $M$ は完備で、等長変換群は $M$ に推移的に作用する。また $\nabla R = 0$ である)
  - Proof (完備性：測地線 $\gamma : (a,b) \to M$ が、$b < \infty$ で延長できないとする。$t_0 \in ((a+b)/2,b)$ をとり、$c(t) = s_{\gamma(t_0)}\bigl(\gamma(2t_0 - t)\bigr)$ とおく)

- **3. グラスマン多様体**
  - Proposition 6.4-1 (グラスマン多様体は対称空間：$\mathrm{Gr}_k(\mathbb{R}^n) = \{P \in \mathrm{Sym}_n : P^2 = P,\ \mathrm{tr}\,P = k\}$ は、$O(n)$ の共役 $P \mapsto APA^{-1}$ による軌道で、$\mathrm{Sym}_n$ のコンパクトな部分多様体である。誘導計量について、$\mathrm{Gr}_k(\mathbb{R}^n)$ は対称空間である)
  - Proof ($O(n)$ は推移的に作用する（任意の $k$ 次元部分空間は、直交変換で移り合う）ので、$\mathrm{Gr}_k$ はコンパクトな軌道で、等質空間として、滑らかな部分多様体であり、連結である（$SO(n)$ が推移的に作用する）)
  - Example 6.4-4 (射影空間：$k = 1$ では、$P = xx^T$（$x \in S^{n-1}$）で、$\mathrm{Gr}_1(\mathbb{R}^n) = \mathbb{R}P^{n-1}$ である。$dP = dx\,x^T + x\,dx^T$ の長さは $\mathrm{tr}(dP^2) = 2|dx|^2$ なので、誘導計量は、$S^{n-1}/\{\pm1\}$ の標準計量の $2$ 倍で、断面曲率は $1/2$ である（Example 4.2-3 の、定数倍の計量での曲率の変化による）。次元 $k(n-k) = n-1$ も一致する。一般の $k$ では、断面曲率は一定ではない)
  - Remark (対称空間とリー群：コンパクトなリー群 $G$ に、両側不変な計量を入れると、$s_e(g) = g^{-1}$ が測地的対称になり、$G$ は対称空間です。また、グラスマン多様体は、$O(n)/(O(k)\times O(n-k))$ という、リー群の等質空間です)

---

## Chapter 7: ファイバー束と接続
**テーマ:** ベクトル束・主束・構造群・接続形式・曲率形式・ホロノミー

### §7.1 ベクトル束の復習と例
**内容:** 接束・余接束・テンソル束をベクトル束として統一的に扱う（多様体論の復習）

- **1. ベクトル束と変換関数**
  - Definition 7.1-1 (コサイクルによるベクトル束：開被覆 $\{U_\alpha\}$ 上の、滑らかな関数の族 $g_{\alpha\beta} : U_\alpha\cap U_\beta \to GL(r,\mathbb{K})$ が、次を満たすとき、コサイクル（cocycle）という。 $g_{\alpha\alpha} = I, \qquad g_{\alpha\beta}\,g_{\beta\gamma} = g_{\alpha\gamma} \quad (U_\alpha\cap U_\beta\cap U_\gamma \text{ 上})$ コサイクルから、$\bigsqcup_\alpha U_\alpha\times\mathbb{K}^r$ を $(x,v)_\beta \sim (x,g_{\alpha\beta}(x)v)_\alpha$ で同一視して、ベクトル束 $E$ が得られる（4-6 多様体論 の Theorem 4.1-1）)
  - Example 7.1-1 (接束とその変換関数：多様体 $M$ の座標近傍 $(U_\alpha,x_\alpha)$ に対し、接束 $TM$ の局所自明化は、座標ベクトルの基底による。変換関数は、座標変換のヤコビ行列 $g_{\alpha\beta} = \partial x_\alpha/\partial x_\beta$ で、コサイクル条件は、連鎖律である)
  - Proposition 7.1-1 (ベクトル束の演算：コサイクル $g_{\alpha\beta}$（階数 $r$）、$g'_{\alpha\beta}$（階数 $r'$）で与えられるベクトル束 $E,E'$ に対し、次も、同じ開被覆上のコサイクルである。 (1) 直和 $E\oplus E'$：$\mathrm{diag}(g_{\alpha\beta},g'_{\alpha\beta})$ (2) テンソル積 $E\otimes E'$：$g_{\alpha\beta}\otimes g'_{\alpha\beta}$（クロネッカー積） (3) 双対束 $E^*$：$(g_{\alpha\beta}^{-1})^T$ (4) 外積冪 $\Lambda^kE$：$\Lambda^kg_{\alpha\beta}$)
  - Proof (恒等条件と積の条件は、ブロック対角行列、クロネッカー積、逆転置、外積冪が、それぞれ行列の積を保つ（$\Lambda^k(AB) = \Lambda^kA\,\Lambda^kB$ など）ことと、$(AB)^{-T} = A^{-T}B^{-T}$ から従う)
  - Example 7.1-2 (余接束とテンソル束：余接束は $T^*M = (TM)^*$ で、変換関数は $(\partial x_\beta/\partial x_\alpha)^T$ である。型 $(p,q)$ のテンソル束は $(TM)^{\otimes p}\otimes(T^*M)^{\otimes q}$ で、微分 $k$ 次形式の束は $\Lambda^kT^*M$ である。また、リーマン計量は、$T^*M\otimes T^*M$ の切断である)

- **2. 引き戻し束と束の同型**
  - Definition 7.1-2 (引き戻し束：滑らかな写像 $f : N \to M$ と、$E \to M$（変換関数 $g_{\alpha\beta}$）に対し、$N$ の開被覆 $f^{-1}(U_\alpha)$ 上の変換関数 $g_{\alpha\beta}\circ f$ で定まるベクトル束を、引き戻し束（pullback bundle）といい、$f^*E$ と書く。ファイバーは $(f^*E)_y = E_{f(y)}$ である)
  - Example 7.1-3 (部分多様体への制限：部分多様体の包含 $i : N \hookrightarrow M$ に対し、$i^*TM = TM|_N$ は、$TN$ と法束 $\nu_N$ の直和 $TN\oplus\nu_N$ に分解する（Definition 6.1-1 の分解）。曲線 $c : I \to M$ に対しては、$c^*TM$ が、$c$ に沿うベクトル場の束である)
  - Definition 7.1-3 (束の同型：ベクトル束 $E,E' \to M$ が同型（isomorphic）であるとは、微分同相写像 $\Phi : E \to E'$ で、$\pi'\circ\Phi = \pi$ を満たし、各ファイバーで線形同型となるものがあることをいう。階数 $r$ の自明束 $M\times\mathbb{K}^r$ と同型なとき、自明であるという)
  - Example 7.1-4 (自明な束の例と非自明な束の例：$TS^1$ は自明である（円周上の単位ベクトル場 $-y\partial_x + x\partial_y$ が、至るところ零でない切断で、階数 $1$）。$TS^2$ は自明でない（球面上のいたるところ零でない連続なベクトル場は存在しない、毛玉定理）。この事実を、後に特性類（§8.4）で、オイラー数 $\chi(S^2) = 2 \ne 0$ から再証明する)
  - Proposition 7.1-2 (同型の条件：同じ開被覆上のコサイクル $g_{\alpha\beta}$ と $g'_{\alpha\beta}$ が定めるベクトル束が同型であるための必要十分条件は、滑らかな関数 $h_\alpha : U_\alpha \to GL(r,\mathbb{K})$ で、次を満たすものが存在することである。 $g'_{\alpha\beta} = h_\alpha\,g_{\alpha\beta}\,h_\beta^{-1}$)
  - Proof (同型 $\Phi : E \to E'$ に対し、局所自明化での表示 $\varphi'_\alpha\circ\Phi\circ\varphi_\alpha^{-1}(x,v) = (x,h_\alpha(x)v)$ で $h_\alpha$ を定める)

- **3. 直線束の例**
  - Definition 7.1-4 (タウトロジカル束：複素射影空間 $\mathbb{C}P^n$ の、各点 $\ell = [z]$（$\mathbb{C}^{n+1}$ の複素直線）に、その直線 $\ell$ 自身を対応させた直線束を、タウトロジカル束（tautological bundle）という。 $\gamma = \{(\ell,w) \in \mathbb{C}P^n\times\mathbb{C}^{n+1} : w \in \ell\}$)
  - Example 7.1-5 (タウトロジカル束の変換関数：$U_i = \{z_i \ne 0\}$ 上で、$s_i([z]) = z/z_i \in \ell$ は、至るところ $0$ でない切断である。局所自明化を $\lambda s_i \mapsto \lambda$ で定める。$s_j = (z_i/z_j)s_i$ なので、重なりで $\lambda_i = (z_i/z_j)\lambda_j$ となり、変換関数は次のとおりである。 $g_{ij}([z]) = \frac{z_i}{z_j}$ $n = 1$ のとき、$U_1 = \{z_1 \ne 0\}$（座標 $w = z_2/z_1$）と、$U_2 = \{z_2 \ne 0\}$（座標 $w' = z_1/z_2 = 1/w$）で、$g_{12} = z_1/z_2 = 1/w$ である)
  - Definition 7.1-5 (球面上の直線束 $L_k$：$S^2 = \mathbb{C}P^1 = U_N\cup U_S$ を、$U_N = \{z_1 \ne 0\}$（座標 $w = z_2/z_1$）と $U_S = \{z_2 \ne 0\}$（座標 $1/w$）で覆う。重なり $U_N\cap U_S \simeq \mathbb{C}^\times$ の上で、変換関数 $g_{NS}(w) = w^k$ で貼り合わせた複素直線束を $L_k$ と書く（$k \in \mathbb{Z}$）)
  - Example 7.1-6 ($L_k$ の例：$L_0$ は自明束である。タウトロジカル束 $\gamma$ は、Example 7.1-5 より $g_{NS} = z_1/z_2 = w^{-1}$ なので、$\gamma = L_{-1}$ である。接束 $TS^2$ を複素直線束と見ると、$\partial_w = -w^{-2}\partial_{w'}$（$w' = 1/w$）より、成分の変換は $g_{NS} = -w^2$ である。定数 $-1$ は、Proposition 7.1-2 で $h_N = 1$、$h_S = -1$ として吸収できるので、$TS^2 \cong L_2$ である)
  - Proposition 7.1-3 ($L_k$ の代数：(1) $L_k\otimes L_l \cong L_{k+l}$ である。 (2) $L_k^* \cong L_{-k}$ である)
  - Proof ((1) テンソル積の変換関数は、積 $w^kw^l = w^{k+l}$ である（Proposition 7.1-1）。(2) 双対の変換関数は、逆数 $(w^k)^{-1} = w^{-k}$ である（$1\times1$ 行列の逆転置）)
  - Remark (直線束の分類と特性類への動機：$L_k$ が、$k$ ごとに互いに非同型であることは、第8章で、曲率の積分 $\frac{i}{2\pi}\int F = \mp k$ として計算する第1チャーン数で示します)

### §7.2 主ファイバー束
**内容:** リー群のリー代数と随伴表現の導入、構造群をもつ束の定義、フレーム束との関係

- **1. リー群のリー代数と随伴表現**
  - Definition 7.2-1 (リー代数：リー群 $G$ の単位元 $e$ での接空間 $\mathfrak{g} = T_eG$ の元 $\xi$ に対し、$X_\xi(g) = d(L_g)_e\,\xi$ を左不変ベクトル場という。左不変ベクトル場の括弧積は、再び左不変なので、次で $\mathfrak{g}$ に括弧積を定める。$\mathfrak{g}$ をこの括弧積とともに、$G$ のリー代数（Lie algebra）という。 $[\xi,\eta] = [X_\xi,X_\eta](e)$)
  - Example 7.2-1 (一般線形群のリー代数：$G = GL(n,\mathbb{K})$ は、行列の空間 $M_n(\mathbb{K})$ の開集合なので、$\mathfrak{g} = M_n(\mathbb{K}) = \mathfrak{gl}(n)$ である。$A \in \mathfrak{gl}(n)$ に対し、$X_A(g) = gA$（行列の積）である)
  - Proposition 7.2-1 (行列群のリー代数：(1) $\mathfrak{gl}(n,\mathbb{K})$ の括弧積は、交換子 $[A,B] = AB - BA$ である。 (2) 閉部分群 $G \subset GL(n,\mathbb{K})$ のリー代数 $\mathfrak{g} = T_IG$ は、$\mathfrak{gl}(n,\mathbb{K})$ の部分空間で、交換子で閉じる。 (3) $O(n)$、$U(n)$、$SU(n)$ のリー代数は、それぞれ、歪対称行列 $\mathfrak{o}(n)$、歪エルミート行列 $\mathfrak{u}(n)$、トレースが $0$ の歪エルミート行列 $\mathfrak{su}(n)$ である)
  - Proof ((1) $\displaystyle X_A = \sum_{i,j}(gA)_{ij}\,\partial/\partial g_{ij}$ で、$X_B(gA)_{ij} = (gBA)_{ij}$ なので、$[X_A,X_B]_{ij} = X_A(gB)_{ij} - X_B(gA)_{ij} = (gAB - gBA)_{ij}$ である)
  - Example 7.2-2 (リー代数の例：$U(1) = \{e^{i\varphi}\}$ のリー代数は $\mathfrak{u}(1) = i\mathbb{R}$ で、括弧積は $0$（可換）である。$SU(2)$ のリー代数 $\mathfrak{su}(2)$ は $3$ 次元で、基底 $e_1 = \begin{pmatrix}i&0\\0&-i\end{pmatrix}$、$e_2 = \begin{pmatrix}0&1\\-1&0\end{pmatrix}$、$e_3 = \begin{pmatrix}0&i\\i&0\end{pmatrix}$ は、$[e_1,e_2] = 2e_3$ などを満たす)
  - Definition 7.2-2 (随伴表現：$g \in G$ に対し、共役 $c_g(h) = ghg^{-1}$ の単位元での微分を、$\mathrm{Ad}_g = d(c_g)_e : \mathfrak{g} \to \mathfrak{g}$ と書き、随伴表現（adjoint representation）という。行列群では、次のとおりである。 $\mathrm{Ad}_g\,A = gAg^{-1}$)
  - Example 7.2-3 (可換群での随伴表現：$G$ が可換ならば $c_g = \mathrm{id}$ なので $\mathrm{Ad}_g = \mathrm{id}$ である。特に $U(1)$ で自明である。$SO(3)$ では、$\mathrm{Ad}_g$ は、$\mathfrak{so}(3) \cong \mathbb{R}^3$ 上の回転 $g$ そのものである)
  - Proposition 7.2-2 (マウラー＝カルタン形式：行列群 $G$ 上の $\mathfrak{g}$ 値1次形式 $\theta = g^{-1}dg$（$\theta_g = d(L_{g^{-1}})_g$）は、次を満たす。 $d\theta + \theta\wedge\theta = 0, \qquad R_h^*\theta = \mathrm{Ad}_{h^{-1}}\theta$ ここで、行列値の形式の積は $(\alpha\wedge\beta)(X,Y) = \alpha(X)\beta(Y) - \alpha(Y)\beta(X)$ である)
  - Proof ($d(g^{-1}) = -g^{-1}dg\,g^{-1}$ より、$d\theta = d(g^{-1})\wedge dg = -g^{-1}dg\,g^{-1}\wedge dg = -\theta\wedge\theta$ である)

- **2. 主ファイバー束の定義と例**
  - Definition 7.2-3 (主ファイバー束：多様体 $P$ と、リー群 $G$ の右作用 $P\times G \to P$（自由）、および沈め込み $\pi : P \to M$ が、次を満たすとき、$\pi : P \to M$ を、構造群 $G$ の主ファイバー束（principal fiber bundle）という。$M$ の各点の近傍 $U$ に対し、微分同相 $\Psi : \pi^{-1}(U) \to U\times G$ で、$\Psi(pg) = (x,\,hg)$（$\Psi(p) = (x,h)$）を満たすものがある)
  - Example 7.2-4 (自明な主束とホップ束：$P = M\times G$（$(x,h)g = (x,hg)$）は、自明な主束である。 $S^3 = \{|z_1|^2 + |z_2|^2 = 1\} \subset \mathbb{C}^2$ に、$U(1)$ が $(z_1,z_2)e^{i\varphi} = (e^{i\varphi}z_1,e^{i\varphi}z_2)$ で右作用する。$\pi(z_1,z_2) = [z_1:z_2] \in \mathbb{C}P^1 = S^2$ は、$U(1)$ の主束で、$U_1 = \{z_1 \ne 0\}$ 上の自明化は $\Psi(z) = (\pi(z),z_1/|z_1|)$ である（$\Psi(ze^{i\varphi}) = (\pi(z),e^{i\varphi}z_1/|z_1|)$ で、同変）。これをホップ束（Hopf bundle）という)
  - Proposition 7.2-3 (主束の自明性：主束 $P \to M$ が自明であるための必要十分条件は、大域的な切断 $\sigma : M \to P$ が存在することである)
  - Proof (自明ならば、$\sigma(x) = \Psi^{-1}(x,e)$ が切断である)
  - Example 7.2-5 (ホップ束は自明でない：ホップ束が自明であるとすると、$S^3 \cong S^2\times U(1) = S^2\times S^1$ となる。しかし、$S^3$ は単連結で、$S^2\times S^1$ の基本群は $\mathbb{Z}$ なので、矛盾する。よって、ホップ束は自明でない)

- **3. フレーム束と付随するベクトル束**
  - Definition 7.2-4 (フレーム束：階数 $r$ のベクトル束 $E \to M$ に対し、$\mathrm{Fr}(E) = \{(x,e) : x \in M,\ e : \mathbb{K}^r \xrightarrow{\ \cong\ } E_x\}$ に、$GL(r,\mathbb{K})$ の右作用 $(x,e)\cdot g = (x,e\circ g)$ を入れた、構造群 $GL(r,\mathbb{K})$ の主束を、フレーム束（frame bundle）という。$E$ に内積があるときは、直交フレームだけを集めて、構造群 $O(r)$（複素ならば $U(r)$）の主束 $O(E)$ を得る)
  - Example 7.2-6 (リーマン多様体の直交フレーム束：リーマン多様体 $(M,g)$ の接束 $TM$ の直交フレーム束 $O(M) = O(TM)$ は、構造群 $O(n)$ の主束で、点 $x$ でのファイバーは、$T_xM$ の正規直交基底の全体である。$O(M)$ の局所切断は、$M$ の開集合上の、正規直交標構 $(e_1,\ldots,e_n)$ である)
  - Definition 7.2-5 (付随ベクトル束：主束 $P \to M$ と、表現 $\rho : G \to GL(V)$ に対し、$P\times V$ を、$(p,v) \sim (pg,\rho(g)^{-1}v)$ で割った商を、付随ベクトル束（associated vector bundle）といい、$P\times_\rho V$ と書く。$[p,v]$ でその元を表す)
  - Example 7.2-7 (ホップ束に付随する直線束：ホップ束 $S^3 \to S^2$ と、表現 $\rho(e^{i\varphi}) = e^{i\varphi}$（$V = \mathbb{C}$）に対し、写像 $S^3\times_\rho\mathbb{C} \to \gamma$、$[z,\lambda] \mapsto (\pi(z),\lambda z)$ は、$[ze^{i\varphi},e^{-i\varphi}\lambda] \mapsto \lambda z$ と同じ値なので、well-defined で、各ファイバーで線形同型である。よって $S^3\times_\rho\mathbb{C} \cong \gamma = L_{-1}$ である（Example 7.1-6）)
  - Theorem 7.2-1 (フレーム束と付随束：(1) 主束 $P$ の変換関数が $g_{\alpha\beta}$ のとき、$P\times_\rho V$ は、ベクトル束で、変換関数は $\rho(g_{\alpha\beta})$ である。 (2) ベクトル束 $E$ に対し、$\mathrm{Fr}(E)\times_{GL}\mathbb{K}^r \cong E$ である。 (3) $P\times_\rho V$ の切断は、同変写像 $s : P \to V$（$s(pg) = \rho(g)^{-1}s(p)$）と、1対1に対応する)
  - Proof ((1) $U_\alpha$ 上の切断 $\sigma_\alpha$ に対し、$(x,v) \mapsto [\sigma_\alpha(x),v]$ が局所自明化である)
  - Example 7.2-8 (接束と1次形式：$TM = \mathrm{Fr}(M)\times_{GL(n)}\mathbb{R}^n$ で、$T^*M$ は、$\rho(g) = (g^{-1})^T$ に付随する。計量 $g$ が与えられると、$TM = O(M)\times_{O(n)}\mathbb{R}^n$ と書け、$O(n)$ の表現から、テンソル束 $\Lambda^kT^*M$ などが得られる)
  - Remark (ベクトル束と主束の対応：Theorem 7.2-1 は、階数 $r$ のベクトル束と、構造群 $GL(r)$ の主束が、同じ情報をもつことを意味します)

### §7.3 主束上の接続
**内容:** 水平分布による接続の定義、接続形式と曲率形式

- **1. 接続形式**
  - Definition 7.3-1 (接続形式：主束 $P \to M$ 上の接続形式（connection form）とは、$\mathfrak{g}$ 値の1次形式 $\omega \in \Omega^1(P;\mathfrak{g})$ で、次の2条件を満たすものである。 $\omega(\xi^*) = \xi, \qquad R_g^*\omega = \mathrm{Ad}_{g^{-1}}\omega$ $H_p = \ker\omega_p$ を、水平空間という)
  - Example 7.3-1 (自明な束とホップ接続：自明束 $P = M\times G$ と、$M$ 上の $\mathfrak{g}$ 値1次形式 $A$ に対し、$\omega_{(x,g)} = g^{-1}A_xg + g^{-1}dg$ は、接続形式である。実際、$\xi^*(x,g) = (0,g\xi)$ なので $\omega(\xi^*) = g^{-1}g\xi = \xi$ で、$R_h^*\omega = h^{-1}(g^{-1}Ag + g^{-1}dg)h$ である。ホップ束 $S^3 \to S^2$ では、$\omega = \bar z_1dz_1 + \bar z_2dz_2$ が接続形式である。$\mathfrak{u}(1) = i\mathbb{R}$ を考えると、$\xi = i$ に対し、$\xi^*(z) = (iz_1,iz_2)$ で、$\omega(\xi^*) = i(|z_1|^2 + |z_2|^2) = i$ である。$U(1)$ は可換で、$\mathrm{Ad}$ は自明なので、$R_g^*\omega = \omega$ である)
  - Proposition 7.3-1 (接続の存在：任意の主束は、接続形式をもつ)
  - Proof (局所自明化 $\pi^{-1}(U_\alpha) \cong U_\alpha\times G$ 上では、Example 7.3-1 で $A = 0$ とした接続形式 $\omega_\alpha$ がある)

- **2. 曲率形式と構造方程式**
  - Lemma 7.3-1 (基本ベクトル場の括弧積：$\xi,\eta \in \mathfrak{g}$ に対し、次が成り立つ。さらに、$Y$ が水平ベクトル場ならば、$[\xi^*,Y]$ も水平である。 $[\xi^*,\eta^*] = [\xi,\eta]^*$)
  - Proof (局所自明化 $U\times G$ では、$\xi^*(x,g) = (0,g\xi)$ で、$G$ 上の左不変ベクトル場 $X_\xi$ である。よって括弧積は、Definition 7.2-1 により $X_{[\xi,\eta]}$ である)
  - Definition 7.3-2 (曲率形式：接続形式 $\omega$ の曲率形式（curvature form）を、次の $\mathfrak{g}$ 値の2次形式で定める。 $\Omega = d\omega + \omega\wedge\omega$)
  - Example 7.3-2 (自明束とホップ接続の曲率：Example 7.3-1 の自明束では、$d\omega = -g^{-1}dg\,g^{-1}\wedge Ag + g^{-1}dA\,g - g^{-1}A\wedge dg + \cdots$ を整理して、$\Omega = g^{-1}(dA + A\wedge A)g$ となる（Theorem 7.3-1 の局所版）。ホップ接続では、$U(1)$ が可換で $\omega\wedge\omega = 0$ なので、$\Omega = d\omega = d\bar z_1\wedge dz_1 + d\bar z_2\wedge dz_2$ である)
  - Theorem 7.3-1 (曲率の構造：曲率形式 $\Omega$ は、垂直ベクトルを代入すると $0$ で、次を満たす。 $R_g^*\Omega = \mathrm{Ad}_{g^{-1}}\Omega$ さらに、水平ベクトル場 $X,Y$ に対して、次が成り立つ。 $\Omega(X,Y) = -\omega([X,Y])$)
  - Proof (同変性は、$R_g^*(d\omega + \omega\wedge\omega) = d(\mathrm{Ad}_{g^{-1}}\omega) + \mathrm{Ad}_{g^{-1}}\omega\wedge\mathrm{Ad}_{g^{-1}}\omega = \mathrm{Ad}_{g^{-1}}\Omega$ による（$g$ は定数）)
  - Theorem 7.3-2 (ビアンキ恒等式：曲率形式は、次を満たす。 $d\Omega = \Omega\wedge\omega - \omega\wedge\Omega$)
  - Proof ($d\omega = \Omega - \omega\wedge\omega$ を使うと、$d\Omega = d(d\omega + \omega\wedge\omega) = d\omega\wedge\omega - \omega\wedge d\omega$ で、$d\omega$ を代入して、次を得る)
  - Example 7.3-3 (可換な構造群：$G = U(1)$ では $\omega\wedge\omega = 0$ で、$\Omega = d\omega$、$d\Omega = 0$ である。曲率形式は閉形式で、構造群が可換ならば、曲率は、ド・ラーム・コホモロジーの類を定める。第8章で、これが第1チャーン類になる)

- **3. ゲージ変換と局所表示**
  - Definition 7.3-3 (ゲージポテンシャルと場の強さ：切断 $\sigma : U \to P$ に対し、$A = \sigma^*\omega$ をゲージポテンシャル（gauge potential）、$F = \sigma^*\Omega$ を場の強さ（field strength）という)
  - Example 7.3-4 (ホップ接続の局所表示：$w = z_2/z_1$ を座標とする $U_1 = \{z_1 \ne 0\}$ の切断 $\sigma(w) = (1,w)/\sqrt{1+|w|^2}$ に対し、次を得る。 $A = \frac{\bar w\,dw - w\,d\bar w}{2(1+|w|^2)}, \qquad F = \frac{d\bar w\wedge dw}{(1+|w|^2)^2}$ $w = u + iv$ とすると、$F = 2i\,du\wedge dv/(1+u^2+v^2)^2$ で、$\mathbb{C}$ 上の積分は、$\displaystyle\int F = 2i\cdot\pi = 2\pi i$ である（極座標で $\displaystyle\int_0^\infty\frac{2\pi r\,dr}{(1+r^2)^2} = \pi$）)
  - Proposition 7.3-2 (ゲージ変換則と局所構造方程式：(1) $F = dA + A\wedge A$ が成り立つ。 (2) 切断を $\sigma' = \sigma g$（$g : U \to G$）に取り替えると、次が成り立つ。 $A' = g^{-1}Ag + g^{-1}dg, \qquad F' = g^{-1}Fg$ (3) $dF = F\wedge A - A\wedge F$ が成り立つ)
  - Proof ((1) 引き戻しは外微分とウェッジ積に可換なので、$\sigma^*\Omega = d\sigma^*\omega + \sigma^*\omega\wedge\sigma^*\omega$ である)
  - Example 7.3-5 (ゲージ変換でホップ接続を変える：Example 7.3-4 で $g = e^{i\lambda(w)}$ とすると、$A' = A + i\,d\lambda$ で、$U(1)$ が可換なので $F' = F$ である。ゲージ変換でポテンシャルは変わるが、場の強さは変わらない)

- **4. レビ＝チビタ接続との関係**
  - Proposition 7.3-3 (リーマン接続の曲率：リーマン多様体 $(M,g)$ の正規直交標構 $(e_1,\ldots,e_n)$ に対し、$\displaystyle \nabla e_j = \sum_ie_iA^i{}_j$（$A \in \mathfrak{o}(n)$ 値1次形式）とすると、曲率テンソルは、次で与えられる。 $R(X,Y)e_j = \sum_ie_i\,F^i{}_j(X,Y), \qquad F = dA + A\wedge A$ つまり、$A$ は、$O(M)$ 上の接続形式 $\omega$ の、この標構による局所表示であり、$F$ は、その曲率形式の局所表示である)
  - Proof ($\displaystyle \nabla_Ye_j = \sum_ie_iA^i{}_j(Y)$ を $\nabla_X$ で微分して、$\displaystyle \nabla_X\nabla_Ye_j = \sum_k e_k\sum_iA^k{}_i(X)A^i{}_j(Y) + \sum_ie_i\,X(A^i{}_j(Y))$ である)
  - Example 7.3-6 (球面 $S^2$ の曲率：単位球面 $S^2$ の標構 $e_1 = \partial_\theta$、$e_2 = \partial_\varphi/\sin\theta$ では、$\nabla_{\partial_\varphi}e_1 = \cos\theta\,e_2$ なので、$A^2{}_1 = \cos\theta\,d\varphi = -A^1{}_2$ である。次を得る。 $F^2{}_1 = dA^2{}_1 = -\sin\theta\,d\theta\wedge d\varphi$ $F^2{}_1(e_1,e_2) = -1$ なので、$R(e_1,e_2)e_1 = -e_2$ で、断面曲率は $K = \langle R(e_1,e_2)e_2,e_1\rangle = 1$ である)
  - Remark (接続の3つの見方：接続には、3つの見方があります。(a) 主束上の接続形式 $\omega$（水平分布）、(b) 付随ベクトル束上の共変微分 $\nabla$、(c) 局所的には、ゲージポテンシャル $A$ です)

### §7.4 ホロノミー群
**内容:** 平行移動の経路依存性、ホロノミー群の定義とアンビローズ＝シンガーの定理

- **1. 水平持ち上げと平行移動**
  - Definition 7.4-1 (水平持ち上げ：曲線 $\gamma : [0,1] \to M$ と、$p \in \pi^{-1}(\gamma(0))$ に対し、$\gamma$ の $p$ を始点とする水平持ち上げ（horizontal lift）とは、$\pi\circ\tilde\gamma = \gamma$、$\tilde\gamma(0) = p$、$\omega(\tilde\gamma') = 0$ を満たす曲線 $\tilde\gamma$ のことである)
  - Example 7.4-1 (自明束での水平持ち上げ：自明束 $M\times G$ で、$A = 0$ ならば、$\omega = g^{-1}dg$ で、水平持ち上げは $\tilde\gamma(t) = (\gamma(t),g_0)$（$g_0$ は定数）である。$G = U(1)$ で一般の $A$ ならば、水平条件は $g' = -A(\gamma')\,g$ で、$\displaystyle \tilde\gamma(t) = \big(\gamma(t),\,g_0\exp(-\int_\gamma A)\big)$ である)
  - Proposition 7.4-1 (水平持ち上げの存在と一意性：任意の曲線 $\gamma : [0,1] \to M$ と $p \in \pi^{-1}(\gamma(0))$ に対し、$p$ を始点とする水平持ち上げが、$[0,1]$ 全体で、ただ1つ存在する)
  - Proof (局所自明化 $\pi^{-1}(U) \cong U\times G$ で、曲線が $(\gamma(t),g(t))$ と書けるとき、Example 7.3-1 により、水平条件は、次と同値である)
  - Definition 7.4-2 (平行移動：曲線 $\gamma$ に対し、$P_\gamma : \pi^{-1}(\gamma(0)) \to \pi^{-1}(\gamma(1))$ を、$P_\gamma(p) = \tilde\gamma_p(1)$ で定め、接続 $\omega$ に関する $\gamma$ に沿った平行移動（parallel transport）という。付随ベクトル束 $E = P\times_\rho V$ の元 $[p,v]$ は、$[P_\gamma(p),v]$ に移る)
  - Example 7.4-2 (リーマン多様体の平行移動：$O(M)$ 上のレビ＝チビタ接続では、$O(M)$ の元は、正規直交標構 $p = (e_1,\ldots,e_n)$ で、水平持ち上げは、$\gamma$ に沿った平行な標構 $(e_1(t),\ldots,e_n(t))$ である。実際、$\nabla_{\gamma'}e_j = 0$ は、Proposition 7.3-3 の記号で $A(\gamma') = 0$ を意味し、水平条件 $g' = -A(\gamma')g$ に一致する。ここから、$TM = O(M)\times_{O(n)}\mathbb{R}^n$ の平行移動は、通常の平行移動に一致する)
  - Proposition 7.4-2 (平行移動の性質：(1) $P_\gamma(pg) = P_\gamma(p)\,g$ である。 (2) $P_\gamma$ は全単射で、$\gamma$ の逆向きの曲線 $\bar\gamma$ に対し、$P_{\bar\gamma} = P_\gamma^{-1}$ である。 (3) $\gamma_1$ の終点が $\gamma_2$ の始点ならば、$P_{\gamma_1\cdot\gamma_2} = P_{\gamma_2}\circ P_{\gamma_1}$ である)
  - Proof ((1) $R_g$ は水平分布を保つ（$R_g^*\omega = \mathrm{Ad}_{g^{-1}}\omega$ の核だから）)

- **2. ホロノミー群**
  - Definition 7.4-3 (ホロノミー群：$p \in P$、$x = \pi(p)$ に対し、次の $G$ の部分集合を、$p$ でのホロノミー群（holonomy group）という。 $\mathrm{Hol}_p(\omega) = \bigl\{g \in G : \exists\,\gamma,\ P_\gamma(p) = pg\bigr\}$ ここで $\gamma$ は、$x$ を始点・終点とする、区分的に滑らかな閉曲線を動く)
  - Example 7.4-3 ($\mathbb{R}^n$ と球面 $S^2$：$\mathbb{R}^n$ の標準接続では、平行移動は恒等写像で、$\mathrm{Hol} = \{I\}$ である。単位球面 $S^2$ の、余緯度 $\theta_0$ の緯線 $\varphi \mapsto (\theta_0,\varphi)$ を考える。Example 7.3-6 の標構 $p = (e_1,e_2)$ は、$\varphi = 2\pi$ で元に戻り、水平条件は $g' = -A(\partial_\varphi)g$、$A(\partial_\varphi) = \cos\theta_0\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ なので、$g(2\pi)$ は、角 $-2\pi\cos\theta_0$ の回転である。$\theta_0$ は任意なので、$\mathrm{Hol} = SO(2)$ である。回転角 $2\pi(1-\cos\theta_0)$ は、緯線が囲む極冠の面積に等しい（符号を除き、$2\pi$ の差を除く）)
  - Proposition 7.4-3 (ホロノミー群の基本性質：(1) $\mathrm{Hol}_p$ は $G$ の部分群である。 (2) $\mathrm{Hol}_{pg} = g^{-1}\mathrm{Hol}_p\,g$ である。 (3) $M$ が連結ならば、$p,q \in P$ に対し、$\mathrm{Hol}_q$ は $\mathrm{Hol}_p$ と共役である)
  - Proof ((1) $P_{\gamma_1}(p) = pg_1$、$P_{\gamma_2}(p) = pg_2$ のとき、Proposition 7.4-2 (1)(3) により、$P_{\gamma_1\cdot\gamma_2}(p) = P_{\gamma_2}(pg_1) = pg_2g_1$ で、$P_{\bar\gamma_1}(p) = pg_1^{-1}$ である)
  - Theorem 7.4-1 (アンブローズ＝シンガーの定理：底空間 $M$ が連結で、$G$ が行列群のとき、$\mathrm{Hol}_p$ のリー代数 $\mathfrak{hol}_p \subset \mathfrak{g}$ は、次の元で張られる、最小の部分空間である（$\Omega$ は、$P(p)$ 上の点 $q$ での値）。 $\Omega_q(X,Y), \qquad q \in P(p),\ X,Y \in H_q$)
  - Proof ($P(p)$ は、$\mathrm{Hol}_p$ を構造群とする主束で、$\omega$ の制限は、$\mathfrak{hol}_p$ に値をとる接続形式である（水平持ち上げは $P(p)$ に留まるため）)
  - Example 7.4-4 ($S^2$ のホロノミー群：$S^2$ では、$\Omega$ の値は $\mathfrak{o}(2) = \mathbb{R}\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ の、$0$ でない元を含み（Example 7.3-6 の $F^2{}_1 \ne 0$）、$\dim\mathfrak{o}(2) = 1$ なので、$\mathfrak{hol} = \mathfrak{o}(2)$ である。Example 7.4-3 の結果 $\mathrm{Hol} = SO(2)$ と整合する)

- **3. 平坦接続と平行テンソル場**
  - Theorem 7.4-2 (平坦接続と大域切断：(1) 接続が平坦であることと、水平分布 $H$ が可積分であることは、同値である。 (2) 接続が平坦で、$M$ が単連結ならば、$\mathrm{Hol}_p = \{e\}$ で、$P$ は $M\times G$ と同型である。さらに、$\omega$ は、$g^{-1}dg$ に対応する)
  - Proof ((1) Theorem 7.3-1 により、水平ベクトル場 $X,Y$ に対し $\Omega(X,Y) = -\omega([X,Y])$ で、$[X,Y]$ が水平であることは、$\omega([X,Y]) = 0$、すなわち $\Omega(X,Y) = 0$ と同値である)
  - Example 7.4-5 (円周上の平坦な $U(1)$ 接続：$M = S^1$ の自明束 $S^1\times U(1)$ で、$A = i\alpha\,d\varphi/(2\pi)$（$\alpha \in \mathbb{R}$）とすると、$\dim M = 1$ なので、$F = 0$（平坦）である。一周の水平持ち上げは、$g(2\pi) = g_0e^{-i\alpha}$ で、$\mathrm{Hol} = \{e^{-in\alpha}\}$ は、自明でない（$\alpha \notin 2\pi\mathbb{Z}$ のとき）)
  - Proposition 7.4-4 (ホロノミーと平行テンソル場：連結なリーマン多様体 $(M,g)$ と $x \in M$ に対し、$\mathrm{Hol}_x \subset O(T_xM)$ とし、$T^{(r,s)}$ を $(r,s)$ 型のテンソルの空間とする。$T^{(r,s)}_x$ の元 $\tau_0$ が、$\mathrm{Hol}_x$ の作用で不変であるための必要十分条件は、$\tau(x) = \tau_0$ を満たす平行なテンソル場 $\tau$（$\nabla\tau = 0$）が存在することである)
  - Proof (平行なテンソル場 $\tau$ は、曲線に沿って平行移動で保たれるので、閉曲線の平行移動 $P_\gamma$ について $P_\gamma\tau_0 = \tau_0$ である)
  - Example 7.4-6 (体積形式とホロノミー：$\mathrm{Hol}_x \subset SO(n)$ は、向き付けられた体積形式 $\mathrm{vol}_x$ が、$\mathrm{Hol}_x$ の作用で不変であることと同値である。実際、$g \in O(n)$ による作用は、$\det g\cdot\mathrm{vol}_x$ だからである。よって、Proposition 7.4-4 により、向き付け可能なことと、$\mathrm{Hol} \subset SO(n)$ は、同値である（連結な $M$ で、局所ホロノミーは、常に $SO(n)$ にあることに注意）)
  - Remark (ホロノミーによる幾何構造の分類：Proposition 7.4-4 により、ホロノミー群が小さいことは、余分な平行構造をもつことを意味します)

---

## Chapter 8: 特性類
**テーマ:** チャーン類・ポントリャーギン類・オイラー類・チャーン＝ウェイユ理論

### §8.1 特性類の概念と動機
**内容:** ベクトル束のトポロジー的不変量としての特性類の意義

- **1. 特性類とは何か**
  - Definition 8.1-1 (特性類：各多様体 $M$ 上の階数 $r$ の複素ベクトル束 $E$ に対し、ド・ラーム・コホモロジー類 $c(E) \in H^*_{\mathrm{dR}}(M)$ を対応させる規則 $c$ が、次を満たすとき、特性類（characteristic class）という。滑らかな写像 $f : N \to M$ に対し、次が成り立つ。 $c(f^*E) = f^*c(E)$)
  - Example 8.1-1 (階数と零類：$c(E) = \mathrm{rank}\,E \in H^0_{\mathrm{dR}}(M)$（定数関数）は、$\mathrm{rank}\,f^*E = \mathrm{rank}\,E$ なので、特性類である。$c(E) = 0$ も、特性類である。これらは自明な例で、束の情報を何も捉えない)
  - Proposition 8.1-1 (自明な束の特性類：(1) 同型なベクトル束の特性類は、等しい。 (2) 自明な束 $E = M\times\mathbb{C}^r$ に対し、$c(E)$ の正の次数の成分は、$0$ である。 (3) したがって、正の次数に零でない成分をもつ束は、自明でない)
  - Proof ((1) 同型 $\phi : E \to E'$ は、恒等写像 $\mathrm{id}_M$ による引き戻しの同一視 $E \cong \mathrm{id}_M^*E'$ を与えるので、$c(E) = c(E')$ である。 (2) $E = f^*(\mathbb{C}^r)$、$f : M \to \{pt\}$（定値写像）である)
  - Example 8.1-2 (特性類が検出するもの：次節以降で構成する第1チャーン類 $c_1$ は、$S^2$ 上の直線束 $L_k$ に対し、$\displaystyle\int_{S^2}c_1(L_k) = k$ を与える（Proposition 8.3-2）。$k \ne 0$ ならば、Proposition 8.1-1 (3) により、$L_k$ は自明でない。たとえば、ホップ束に付随する直線束 $\gamma = L_{-1}$ は自明でない)

- **2. 球面上の直線束の分類**
  - Proposition 8.1-2 ($S^2$ 上の直線束：$S^2$ 上の複素直線束は、ある $k \in \mathbb{Z}$ に対し $L_k$ と同型である。$L_k \cong L_l$ ならば $k = l$ である（後者の証明は、Proposition 8.3-2）)
  - Proof ($S^2$ を、北半球と南半球の閉円板 $D_N,D_S$ で覆うと、円板上の直線束は、円板が可縮なので自明である。よって、直線束は、境界の円周 $S^1$ 上の、変換関数 $g : S^1 \to \mathbb{C}^\times$ で定まる)
  - Example 8.1-3 (接束 $TS^2$：実2次元の接束 $TS^2$ は、$S^2$ の複素構造（向きと計量から定まる、90度回転 $J$）により、複素直線束とみなせて、$TS^2 \cong L_2$ である（Example 7.1-6）。$k = 2$ は、$S^2$ のオイラー標数 $\chi(S^2) = 2$ に等しい。この一致は偶然ではなく、第8.4節のガウス＝ボンネ＝チャーンの定理で説明される)

- **3. 特性類の構成方針**
  - Remark (特性類の2つの構成：特性類には、(a) 分類空間 $BU(r)$ のコホモロジーから、ベクトル束の分類写像による引き戻しで作る位相的な構成と、(b) 曲率形式から作るチャーン＝ウェイユ理論があります。(a) は整数係数の類を与え、(b) は実係数のド・ラーム類を与えます)

### §8.2 チャーン＝ウェイユ理論
**内容:** 曲率形式による特性類の構成、接続によらない不変性の証明

- **1. 不変多項式とチャーン＝ウェイユ形式**
  - Definition 8.2-1 (ベクトル束の接続と曲率：ベクトル束 $E$ の接続とは、各局所標構に対する $\mathfrak{gl}(r,\mathbb{C})$ 値1次形式 $A_\alpha$ の族で、上のゲージ変換則を満たすものである。その曲率は、次の2次形式の族 $F_\alpha$ で、$F_\beta = g_{\alpha\beta}^{-1}F_\alpha g_{\alpha\beta}$ を満たす。 $F_\alpha = dA_\alpha + A_\alpha\wedge A_\alpha$)
  - Example 8.2-1 (直線束の接続：直線束では、$A_\alpha$ は、通常の1次形式（$1\times1$ 行列）で、$A_\alpha\wedge A_\alpha = 0$ なので、$F_\alpha = dA_\alpha$ である。変換則は $A_\beta = A_\alpha + g_{\alpha\beta}^{-1}dg_{\alpha\beta}$ で、$F_\beta = F_\alpha$ なので、曲率は $M$ 上の2次形式として定まる。ホップ束に付随する直線束 $\gamma$ では、Example 7.3-4 の $F = d\bar w\wedge dw/(1+|w|^2)^2$ である)
  - Definition 8.2-2 (不変多項式とチャーン＝ウェイユ形式：$\mathfrak{gl}(r,\mathbb{C})$ 上の $k$ 次多項式 $P$ が、次を満たすとき、不変多項式という。 $P(gXg^{-1}) = P(X) \quad (g \in GL(r,\mathbb{C}))$ $P$ の偏極（対称な $k$ 重線形形式）を用いて、$P(F_\alpha) = P(F_\alpha,\ldots,F_\alpha)$ を、$2k$ 次形式として定める。$F_\beta = g^{-1}F_\alpha g$ と $P$ の不変性により、$P(F_\alpha)$ は標構によらず、$M$ 上の大域的な $2k$ 次形式 $P(\nabla)$ を定める。これを、チャーン＝ウェイユ形式という)
  - Example 8.2-2 (トレースと行列式：$P(X) = \mathrm{tr}(X^j)$ は不変多項式で、$P(\nabla) = \mathrm{tr}(F^j)$ である。$P(X) = \det(I + X)$ の各次数の成分も、不変多項式である（$\det(I + g^{-1}Xg) = \det(g^{-1}(I+X)g)$）。$r = 1$ では $P(X) = X$ で、$P(\nabla) = F$ である)
  - Proposition 8.2-1 (不変多項式の構造：$\mathfrak{gl}(r,\mathbb{C})$ 上の任意の不変多項式 $P$ は、$\mathrm{tr}(X),\mathrm{tr}(X^2),\ldots,\mathrm{tr}(X^r)$ の多項式である)
  - Proof (対角行列 $D = \mathrm{diag}(\lambda_1,\ldots,\lambda_r)$ に制限すると、置換行列による共役で、$P(D)$ は $\lambda_i$ の対称多項式である)

- **2. チャーン＝ウェイユ形式の閉性**
  - Theorem 8.2-1 (チャーン＝ウェイユ形式は閉形式：任意の不変多項式 $P$ に対し、$P(\nabla)$ は、閉形式である)
  - Proof (Proposition 8.2-1 により、$P$ は $\mathrm{tr}(X^j)$ の多項式で、閉形式の積は閉形式なので、$\mathrm{tr}(F^j)$ が閉形式であることを示せばよい。局所的に、$F$ は偶数次なので、トレースの中で、$F$ の移動に符号は現れない。したがって、次が成り立つ)
  - Proposition 8.2-2 (接続の空間：(1) ベクトル束には、接続が存在する。 (2) 2つの接続 $\nabla_0,\nabla_1$ に対し、$\alpha_\alpha = A^1_\alpha - A^0_\alpha$ は、$\alpha_\beta = g_{\alpha\beta}^{-1}\alpha_\alpha g_{\alpha\beta}$ を満たす。つまり、$\alpha \in \Omega^1(M;\mathrm{End}\,E)$ を定める。 (3) $\nabla_0$ と $\alpha$ に対し、$A^t_\alpha = A^0_\alpha + t\alpha_\alpha$ は、各 $t$ で接続を定める)
  - Proof ((1) Proposition 7.3-1 を、フレーム束に適用する。 (2) 2つの接続のゲージ変換則の差をとると、$g^{-1}dg$ の項が打ち消し合う)
  - Theorem 8.2-2 (接続によらないこと：任意の不変多項式 $P$ と、2つの接続 $\nabla_0,\nabla_1$ に対し、次が成り立つ。 $[P(\nabla_1)] = [P(\nabla_0)] \in H^{2k}_{\mathrm{dR}}(M;\mathbb{C})$)
  - Proof (Theorem 8.2-1 の証明と同様に、$\mathrm{tr}(F^j)$ について示せば十分である（閉形式の積の差は、$ab - a'b' = (a-a')b + a'(b-b')$ で、差が完全形式なら完全形式である）)
  - Corollary 8.2-1 (チャーン＝ウェイユ類は特性類：不変多項式 $P$ に対し、$c_P(E) = [P(\nabla)]$ は、接続の選び方によらず定まり、Definition 8.1-1 の意味の特性類である)
  - Proof (独立性は Theorem 8.2-2 である。$f^*F_\alpha = d(f^*A_\alpha) + f^*A_\alpha\wedge f^*A_\alpha$ なので、引き戻し接続の曲率は $f^*F_\alpha$ で、$P(f^*\nabla) = f^*P(\nabla)$ である)
  - Example 8.2-3 (ホップ束の直線束の類：直線束 $\gamma$ で、$P(X) = X$ とすると、$c_P(\gamma) = [F]$ で、Example 7.3-4 から、$\displaystyle\int_{S^2}F = 2\pi i$ である（$S^2$ から1点を除いた $\mathbb{C}$ 上の積分と等しい）。$[F] \ne 0$ なので、Proposition 8.1-1 (3) により、$\gamma$ は自明でない)
  - Remark (接続の自由度と位相的な量：曲率形式 $F$ そのものは、接続の取り方で変わる、幾何的な量です。しかし、不変多項式で作った閉形式のコホモロジー類は、接続によらず、束だけで決まります)

### §8.3 チャーン類とポントリャーギン類
**内容:** 複素・実ベクトル束に対する各特性類の定義と計算例

- **1. チャーン類の定義と性質**
  - Definition 8.3-1 (チャーン類：接続 $\nabla$ をもつ複素ベクトル束 $E$ に対し、次の形式を全チャーン形式という。 $c(\nabla) = \det\Big(I + \frac{i}{2\pi}F\Big) = 1 + c_1(\nabla) + c_2(\nabla) + \cdots$ $c_k(\nabla)$ は $2k$ 次形式で、そのコホモロジー類 $c_k(E) = [c_k(\nabla)] \in H^{2k}_{\mathrm{dR}}(M)$ を、第 $k$ チャーン類（Chern class）という。$c(E) = 1 + c_1(E) + c_2(E) + \cdots$ を全チャーン類という)
  - Example 8.3-1 (低次のチャーン形式とホップ束：行列式の展開 $\det(I + tX) = 1 + t\,\mathrm{tr}X + \tfrac{t^2}{2}((\mathrm{tr}X)^2 - \mathrm{tr}X^2) + \cdots$ から、次を得る。 $c_1(\nabla) = \frac{i}{2\pi}\mathrm{tr}F, \qquad c_2(\nabla) = \frac{1}{8\pi^2}\big(\mathrm{tr}F^2 - (\mathrm{tr}F)^2\big)$ ホップ束に付随する直線束 $\gamma$ では、$c_1(\nabla) = \dfrac{i}{2\pi}F$ で、Example 7.3-4 により、次を得る。 $\int_{S^2}c_1(\gamma) = \frac{i}{2\pi}\cdot2\pi i = -1$)
  - Proposition 8.3-1 (チャーン類の性質：(1) $c(f^*E) = f^*c(E)$ で、同型な束のチャーン類は等しい。自明な束では $c = 1$ である。 (2) $c(E\oplus E') = c(E)\,c(E')$ である。 (3) $k > \mathrm{rank}\,E$ ならば $c_k(E) = 0$ である。 (4) 直線束 $L,L'$ に対し、$c_1(L\otimes L') = c_1(L) + c_1(L')$ と $c_1(L^*) = -c_1(L)$ が成り立つ)
  - Proof ((1) Corollary 8.2-1 と Proposition 8.1-1 による。自明な束には、$A = 0$ の接続があり、$F = 0$ なので、$c = \det I = 1$ である)
  - Proposition 8.3-2 ($L_k$ の第1チャーン数：直線束 $L_k$（変換関数 $w^k$）に対し、次が成り立つ。特に、$L_k$ たちは互いに同型でなく、$k \ne 0$ のとき自明でない。 $\int_{S^2}c_1(L_k) = k$)
  - Proof (Proposition 7.1-3 により、$L_1 = L_{-1}^* = \gamma^*$ で、$L_k = L_1^{\otimes k}$ である（$k < 0$ では $L_k = (L_1^*)^{\otimes|k|}$）)
  - Example 8.3-2 ($S^2$ の接束：Example 8.1-3 により $TS^2 \cong L_2$ なので、$\displaystyle\int_{S^2}c_1(TS^2) = 2 = \chi(S^2)$ である。したがって、$TS^2$ は自明でない。また、Proposition 8.1-2 と合わせると、$S^2$ 上の直線束は、$c_1$ の積分値（整数）で、完全に分類される)

- **2. ポントリャーギン類**
  - Definition 8.3-2 (ポントリャーギン類：実ベクトル束 $E$ の複素化 $E\otimes\mathbb{C}$ のチャーン類を用いて、次の $H^{4k}_{\mathrm{dR}}(M)$ の元を、第 $k$ ポントリャーギン類（Pontryagin class）という。 $p_k(E) = (-1)^k\,c_{2k}(E\otimes\mathbb{C})$ $p(E) = 1 + p_1(E) + p_2(E) + \cdots$ を、全ポントリャーギン類という)
  - Example 8.3-3 ($p_1$ の曲率形式による表示：計量と両立する接続で、$\mathrm{tr}F = 0$（$F$ は歪対称）なので、$c_2(\nabla) = \dfrac{1}{8\pi^2}\mathrm{tr}F^2$ から、次を得る。 $p_1(\nabla) = -\frac{1}{8\pi^2}\mathrm{tr}(F^2)$ 自明な束では、$F = 0$ なので $p = 1$ である)
  - Proposition 8.3-3 (ポントリャーギン類の性質：(1) 実ベクトル束 $E$ の複素化の奇数次のチャーン形式 $c_{2k+1}(\nabla)$ は $0$ である。 (2) $p(E\oplus E') = p(E)\,p(E')$ である。 (3) $2k > \mathrm{rank}\,E$ ならば $p_k(E) = 0$ である)
  - Proof ((1) $X = \frac{i}{2\pi}F$ は、$X^T = -X$ を満たす。$\det(I + tX) = \det((I + tX)^T) = \det(I - tX)$ なので、$t$ の多項式として偶関数で、奇数次の係数は $0$ である)
  - Example 8.3-4 (球面のポントリャーギン類：$S^n \subset \mathbb{R}^{n+1}$ では、$TS^n\oplus\mathbb{R}\nu = T\mathbb{R}^{n+1}|_{S^n}$（$\nu$ は位置ベクトル）が自明束なので、Proposition 8.3-3 (2) と、自明な束での $p = 1$ により、$p(TS^n) = 1$ である。つまり、球面のポントリャーギン類は、すべて $0$ で、接束の位相的な非自明性は、ポントリャーギン類では見えない)
  - Remark (整数性と係数：チャーン形式の係数 $i/2\pi$ は、チャーン類が、整数係数のコホモロジーの類の像になるように選ばれています（Proposition 8.3-2 は、$S^2$ の場合の確認です）。ここでは、実係数のド・ラーム類として、扱っています)

### §8.4 オイラー類とガウス＝ボンネ＝チャーンの定理
**内容:** オイラー類によるガウス＝ボンネ定理の高次元化

- **1. オイラー形式**
  - Definition 8.4-1 (オイラー形式：向き付けられた階数 $2m$ の実ベクトル束 $E$ に、計量と、計量と両立する接続 $\nabla$ を与える。向きと両立する正規直交標構で、曲率を $F = (F^i{}_j)$（$\mathfrak{so}(2m)$ 値の2次形式）と書き、次の $2m$ 次形式を、オイラー形式（Euler form）という。そのコホモロジー類 $e(E)$ を、オイラー類（Euler class）という。 $e(\nabla) = \frac{1}{(2\pi)^m}\,\mathrm{Pf}(F)$)
  - Example 8.4-1 ($m = 1$ と $TS^2$：$m = 1$ では、$\mathrm{Pf}(X) = X_{12}$ なので、$e(\nabla) = F^1{}_2/2\pi$ である。単位球面 $S^2$ の接束では、Example 7.3-6 の標構で、$F^1{}_2 = -F^2{}_1 = \sin\theta\,d\theta\wedge d\varphi$ である。次を得る。 $\int_{S^2}e(TS^2) = \frac{1}{2\pi}\int_0^{2\pi}\!\!\int_0^\pi\sin\theta\,d\theta\,d\varphi = 2$ これは $\chi(S^2) = 2$ に等しい)
  - Proposition 8.4-1 (オイラー類の性質：(1) $e(\nabla)$ は、標構（向きと両立する正規直交なもの）の取り方によらず定まる。 (2) $e(\nabla)$ は閉形式で、そのコホモロジー類は、接続の選び方によらない。 (3) $e(E)^2 = p_m(E)$ である。 (4) 向きを反対にすると $e$ は $-e$ になり、自明な直線束を直和因子にもつ束では $e = 0$ である)
  - Proof ((1) 標構の変換 $g \in SO(2m)$ で $F \mapsto g^{-1}Fg = g^TFg$ となる。$\omega_{g^TXg}$ は、$\omega_X$ を線形変換 $g$ で引き戻したものなので、$e^1\wedge\cdots\wedge e^{2m}$ の係数は $\det g = 1$ 倍される)

- **2. ガウス＝ボンネ＝チャーンの定理**
  - Proposition 8.4-2 (ポアンカレ＝ホップの定理：閉多様体 $M$ 上の、孤立した零点のみをもつベクトル場 $V$ に対し、零点での指数の和は、$\chi(M)$ に等しい。ここで、零点 $p$ での指数は、局所座標での写像 $V/|V| : S^{n-1} \to S^{n-1}$ の写像度である)
  - Proof (モース関数 $f$ の勾配ベクトル場 $V = \nabla f$ を考える。零点は臨界点で、指数 $\lambda$ の臨界点では、局所指数が $(-1)^\lambda$ である。モース理論により、$\displaystyle \sum_p(-1)^{\lambda(p)} = \chi(M)$ である)
  - Theorem 8.4-1 (ガウス＝ボンネ＝チャーンの定理：向き付けられた閉リーマン多様体 $(M^{2m},g)$ に対し、レビ＝チビタ接続のオイラー形式の積分は、オイラー標数に等しい。 $\int_Me(\nabla) = \chi(M)$)
  - Proof ($m = 1$ の場合は完全に証明できる)
  - Corollary 8.4-1 (定曲率多様体のオイラー標数：断面曲率が定数 $\kappa$ の、向き付けられた閉リーマン多様体 $M^{2m}$ に対し、次が成り立つ。 $\chi(M) = \frac{(2m)!}{(4\pi)^m\,m!}\,\kappa^m\,\mathrm{vol}(M)$)
  - Proof (定曲率では、$R(X,Y)e_j = \kappa(\langle Y,e_j\rangle X - \langle X,e_j\rangle Y)$ なので、$F^i{}_j = \kappa\,e^i\wedge e^j$ である。パフィアンの定義 $\omega_X^m/m!$ を展開すると、次の式を得る)
  - Example 8.4-2 (球面・射影空間・双曲曲面：単位球面 $S^{2m}$ では $\kappa = 1$ で、$\mathrm{vol}(S^{2m}) = \dfrac{2^{2m+1}\pi^mm!}{(2m)!}$ なので、次を得る。 $\chi(S^{2m}) = \frac{(2m)!}{(4\pi)^mm!}\cdot\frac{2^{2m+1}\pi^mm!}{(2m)!} = 2$ 実射影空間 $\mathbb{R}P^{2m}$ は向き付け不可能で、定理は直接は使えない。しかし、2重被覆 $S^{2m} \to \mathbb{R}P^{2m}$ により体積が半分になるので、同じ計算が成り立つとすれば $\chi(\mathbb{R}P^{2m}) = 1$ となり、$\chi(S^{2m}) = 2\chi(\mathbb{R}P^{2m})$ と整合する。$m = 1$、$\kappa = -1$ の種数 $g \ge 2$ の閉曲面では、$\chi = -\mathrm{vol}/2\pi$ となる)

- **3. 位相的な帰結**
  - Corollary 8.4-2 (消えないベクトル場の非存在：向き付けられた閉リーマン多様体 $M^{2m}$ で、$\chi(M) \ne 0$ ならば、どこでも $0$ でないベクトル場は存在しない。特に、$TM$ は自明でない)
  - Proof (消えないベクトル場 $V$ があれば、$TM = \mathbb{R}V\oplus V^\perp$ で、自明な直線束を直和因子にもつ)
  - Example 8.4-3 (毛玉の定理とトーラス：$\chi(S^{2m}) = 2 \ne 0$ なので、偶数次元球面には、消えないベクトル場がない（毛玉の定理。4-6 多様体論 の Theorem 8.4-2）。向き付けられた閉曲面では、種数 $g \ne 1$ ならば $\chi = 2 - 2g \ne 0$ で、消えないベクトル場がなく、トーラス（$\chi = 0$）には存在する（座標ベクトル場 $\partial_x$）)
  - Remark (オイラー類の意味と指数定理へ：オイラー類は、「一般の切断が零になる点の個数」（ポアンカレ双対）という幾何的な意味をもち、ポアンカレ＝ホップの定理は、その接束への適用です)

---

## Chapter 9: アティヤ＝シンガーの指数定理
**テーマ:** 楕円型作用素・解析的指数・位相的指数・応用例

### §9.1 楕円型微分作用素
**内容:** 記号・楕円型条件の定義、ラプラシアン・ディラック作用素の例

- **1. 微分作用素と主シンボル**
  - Definition 9.1-1 (微分作用素：線形写像 $P : \Gamma(E) \to \Gamma(F)$ が、$m$ 階の微分作用素（differential operator）であるとは、局所座標 $x$ と、$E,F$ の局所標構で、次の形に書けることである。ここで $a_\alpha(x)$ は、行列値の滑らかな関数で、$\alpha$ は多重指数、$\partial^\alpha = \partial_{x_1}^{\alpha_1}\cdots\partial_{x_n}^{\alpha_n}$ である。 $Ps = \sum_{|\alpha|\le m}a_\alpha(x)\,\partial^\alpha s$)
  - Example 9.1-1 (外微分とラプラシアン：外微分 $d : \Omega^k(M) \to \Omega^{k+1}(M)$ は1階の微分作用素である。$\mathbb{R}^n$ のラプラシアン $\displaystyle \Delta = -\sum_j\partial_{x_j}^2$ は2階である。ベクトル束 $E$ の接続 $\nabla : \Gamma(E) \to \Gamma(T^*M\otimes E)$ は1階で、座標では $\displaystyle \sum_j dx_j\otimes(\partial_{x_j} + A_j)$ である)
  - Definition 9.1-2 (主シンボルと楕円型：$m$ 階の微分作用素 $P$ と、余接ベクトル $\xi = \sum\xi_jdx_j \in T^*_xM$ に対し、主シンボル（principal symbol）を、次の線形写像で定める。 $\sigma_m(P)(x,\xi) = \sum_{|\alpha|=m}a_\alpha(x)\,(i\xi)^\alpha : E_x \to F_x$ すべての $x \in M$ と $\xi \ne 0$ に対し、$\sigma_m(P)(x,\xi)$ が線形同型であるとき、$P$ は楕円型（elliptic）であるという)
  - Example 9.1-2 (ラプラシアンと外微分：$\mathbb{R}^n$ のラプラシアンの主シンボルは $\sigma_2(\Delta)(\xi) = |\xi|^2$ で、$\xi \ne 0$ で $0$ でない数なので、楕円型である。外微分 $d$ の主シンボルは、$\sigma_1(d)(\xi)\,\eta = i\,\xi\wedge\eta$ で、$\Lambda^k \to \Lambda^{k+1}$ の線形写像である。$d$ は、$E$ と $F$ の階数が一般に異なるので、同型にならず、楕円型でない)
  - Proposition 9.1-1 (主シンボルの性質：(1) $\sigma_m(P)$ は、$T^*M$ 上で座標によらず定まる、$\mathrm{Hom}(E,F)$ の値の関数である。 (2) $P,Q$ が、それぞれ $m,l$ 階ならば、$\sigma_{m+l}(QP)(x,\xi) = \sigma_l(Q)(x,\xi)\,\sigma_m(P)(x,\xi)$ である。 (3) $\sigma_m(P^*)(x,\xi) = \sigma_m(P)(x,\xi)^*$（エルミート随伴）である)
  - Proof ((1) 座標変換 $y = y(x)$ で、$\displaystyle \partial_{x_j} = \sum_k\frac{\partial y_k}{\partial x_j}\partial_{y_k}$ なので、$m$ 階の項の係数は、$\xi$ が余接ベクトルとして変換するように変わり、低階の項は $m$ 階の項に寄与しない)

- **2. ラプラシアンとド・ラーム作用素**
  - Definition 9.1-3 (ホッジ・ラプラシアンとド・ラーム作用素：$d^*$ を $d$ の形式的随伴とする。$\Omega^*(M) = \bigoplus_k\Omega^k(M)$ 上の2階の作用素 $\Delta = dd^* + d^*d$ を、ホッジ・ラプラシアンという。$\Omega^* = \Omega^{\mathrm{ev}}\oplus\Omega^{\mathrm{odd}}$ への分解に関して、1階の作用素を、次で定め、ド・ラーム作用素という。 $D = d + d^* : \Omega^{\mathrm{ev}}(M) \to \Omega^{\mathrm{odd}}(M)$)
  - Example 9.1-3 (円周上のド・ラーム作用素：$M = S^1$（座標 $x$）では、$\Omega^{\mathrm{ev}} = \{f\}$、$\Omega^{\mathrm{odd}} = \{g\,dx\}$ で、$d f = f'dx$、$d^*(g\,dx) = -g'$ である。したがって、$D f = f'\,dx$（$d^*f = 0$）で、$D^*(g\,dx) = -g'$ で、$\Delta f = -f''$ である)
  - Proposition 9.1-2 (ラプラシアンとド・ラーム作用素は楕円型：(1) $\sigma_2(\Delta)(x,\xi) = |\xi|^2\,\mathrm{id}$ で、$\Delta$ は楕円型である。 (2) $\sigma_1(D)(x,\xi) = i(\xi\wedge - \iota_\xi)$ で、$D$ は楕円型である)
  - Proof ($\sigma_1(d)(\xi) = i\,\xi\wedge$ で、Proposition 9.1-1 (3) により、$\sigma_1(d^*)(\xi) = (i\,\xi\wedge)^* = -i\,\iota_\xi$ である)
  - Example 9.1-4 (ドルボー作用素：リーマン面 $\Sigma$ 上の複素直線束 $L$ の、$\bar\partial_L : \Gamma(L) \to \Gamma(L\otimes\overline{T^*\Sigma})$（座標 $z = x + iy$ で $s \mapsto \partial_{\bar z}s\,d\bar z$）は、1階の作用素で、主シンボルは $\xi = \xi_1dx + \xi_2dy$ に対し、$\tfrac{i}{2}(\xi_1 + i\xi_2)$ の定数倍である。$\xi \ne 0$ のとき $\xi_1 + i\xi_2 \ne 0$ なので、$\bar\partial_L$ は楕円型である（$1$ 次元の複素ベクトル束の間の写像）)
  - Remark (ディラック作用素と指数の対象：ド・ラーム作用素 $D = d + d^*$ は、2乗が $\Delta$ であるような1階の作用素（ディラック型作用素）の、典型例です)

### §9.2 解析的指数と位相的指数
**内容:** カーネル・コカーネルの有限次元性、指数の定義

- **1. 楕円型作用素の有限性と解析的指数**
  - Proposition 9.2-1 (楕円型作用素の基本性質：閉多様体上の楕円型作用素 $P : \Gamma(E) \to \Gamma(F)$ は、次を満たす。 (1) $\ker P$ は有限次元で、滑らかな切断からなる。$\ker P^*$ も同様である。 (2) $L^2$ 直交分解 $\Gamma(F) = P(\Gamma(E)) \oplus \ker P^*$ が成り立つ。 (3) $P^*P$ の固有値は離散的で、各固有空間は有限次元であり、固有切断は滑らかである)
  - Proof (楕円型であることから、局所的な逆作用素（パラメトリクス）$Q$ が構成でき、$QP = I - R_1$、$PQ = I - R_2$ で、$R_1,R_2$ は滑らかな核をもつ作用素（したがってコンパクト）である)
  - Definition 9.2-1 (解析的指数：閉多様体上の楕円型作用素 $P : \Gamma(E) \to \Gamma(F)$ の解析的指数（analytic index）を、次で定める。 $\mathrm{ind}(P) = \dim\ker P - \dim\ker P^*$ Proposition 9.2-1 (2) により、$\ker P^*$ は、$P$ の余核 $\Gamma(F)/P(\Gamma(E))$ と同型である)
  - Example 9.2-1 (自己共役な作用素と円周：$E = F$ で $P = P^*$ ならば $\mathrm{ind}(P) = 0$ である。たとえば、ホッジ・ラプラシアン $\Delta$ の指数は $0$ である。円周上のド・ラーム作用素 $D f = f'dx$（Example 9.1-3）では、$\ker D$ は定数関数（1次元）、$D^*(g\,dx) = -g'$ の核 $\ker D^*$ は定数 $g$（1次元）で、$\mathrm{ind}(D) = 1 - 1 = 0$ である)
  - Proposition 9.2-2 (指数の安定性：(1) 楕円型作用素の族 $P_t$（$t \in [0,1]$、係数が $t$ に連続に依存し、同じ階数）に対し、$\mathrm{ind}(P_t)$ は $t$ によらない。 (2) $P$ が楕円型で、$Q$ が、より低階の微分作用素ならば、$P + Q$ は楕円型で、$\mathrm{ind}(P+Q) = \mathrm{ind}(P)$ である。特に、指数は、主シンボルだけに依存する)
  - Proof ((1) $P_t : H^m \to L^2$ は、ソボレフ空間のフレドホルム作用素で、$t$ について、作用素ノルムで連続である。$P = P_{t_0}$ に対し、$N = \ker P$、$C$ を像の補空間とする)

- **2. ホッジの定理とド・ラーム作用素の指数**
  - Proposition 9.2-3 (ホッジの定理：閉リーマン多様体 $M$ に対し、$\mathcal{H}^k$ は有限次元で、各ド・ラーム・コホモロジー類は、ただ1つの調和形式を含む。つまり、次の同型が成り立つ。 $\mathcal{H}^k \cong H^k_{\mathrm{dR}}(M)$)
  - Proof (コンパクト台の形式で $\langle\Delta\alpha,\alpha\rangle = \|d\alpha\|^2 + \|d^*\alpha\|^2$ なので、$\Delta\alpha = 0$ は、$d\alpha = 0 = d^*\alpha$ と同値である)
  - Theorem 9.2-1 (ド・ラーム作用素の指数：閉リーマン多様体 $M$ に対し、$D = d + d^* : \Omega^{\mathrm{ev}} \to \Omega^{\mathrm{odd}}$ の解析的指数は、オイラー標数に等しい。 $\mathrm{ind}(D) = \chi(M)$)
  - Proof ($\alpha \in \Omega^{\mathrm{ev}}$ に対し、$\|D\alpha\|^2 = \|d\alpha\|^2 + \|d^*\alpha\|^2 + 2\mathrm{Re}\langle d\alpha,d^*\alpha\rangle$ で、$\langle d\alpha,d^*\alpha\rangle = \langle d^2\alpha,\alpha\rangle = 0$ なので、$\|D\alpha\|^2 = \|d\alpha\|^2 + \|d^*\alpha\|^2$ である)
  - Example 9.2-2 (球面とトーラス：$S^2$ では $b_0 = b_2 = 1$、$b_1 = 0$ なので $\mathrm{ind}(D) = 2$ である。トーラス $T^2$ では $b_0 = b_2 = 1$、$b_1 = 2$ なので $\mathrm{ind}(D) = 0$ である)

- **3. 位相的指数**
  - Definition 9.2-2 (チャーン指標・トッド類・$L$ 類：複素ベクトル束 $E$ に対し、チャーン指標 $\mathrm{ch}(E)$ とトッド類 $\mathrm{Td}(E)$、実ベクトル束 $V$ に対し、$L$ 類 $L(V)$ を、次数4までの部分で次のように定める。 $\mathrm{ch}(E) = r + c_1 + \tfrac12(c_1^2 - 2c_2) + \cdots \mathrm{Td}(E) = 1 + \tfrac12c_1 + \tfrac1{12}(c_1^2 + c_2) + \cdots L(V) = 1 + \tfrac13p_1 + \cdots$ ここで $r = \mathrm{rank}\,E$ である。直線束 $L$ では、$\mathrm{ch}(L) = e^{c_1(L)}$、$\mathrm{Td}(L) = c_1/(1 - e^{-c_1})$ である)
  - Example 9.2-3 ($S^2$ での計算：$S^2$ では、$H^4_{\mathrm{dR}} = 0$ なので、次数 $2$ までを使う。$x$ を、$\displaystyle \int_{S^2}x = 1$ となるクラスとすると、$c_1(L_k) = kx$（Proposition 8.3-2）、$c_1(TS^2) = 2x$ なので、$\mathrm{ch}(L_k) = 1 + kx$、$\mathrm{Td}(TS^2) = 1 + x$ で、次を得る。 $\int_{S^2}\mathrm{ch}(L_k)\,\mathrm{Td}(TS^2) = \int_{S^2}(k+1)x = k + 1$)
  - Definition 9.2-3 (位相的指数：閉多様体 $M$ 上の次の作用素に対し、位相的指数（topological index） $\mathrm{ind}_{\mathrm{top}}$ を、次の特性類の積分で定める。 (1) ド・ラーム作用素 $D$（$\dim M = 2m$、向き付け可能）：$\mathrm{ind}_{\mathrm{top}}(D) = \displaystyle\int_Me(TM)$。 (2) 符号数作用素 $D_{\mathrm{sig}}$（$\dim M = 4k$、向き付け可能）：$\mathrm{ind}_{\mathrm{top}}(D_{\mathrm{sig}}) = \displaystyle\int_ML(TM)$。 (3) ドルボー作用素 $\bar\partial_L$（リーマン面 $\Sigma$ 上の直線束 $L$）：$\mathrm{ind}_{\mathrm{top}}(\bar\partial_L) = \displaystyle\int_\Sigma\mathrm{ch}(L)\,\mathrm{Td}(T\Sigma)$)
  - Example 9.2-4 (ド・ラーム作用素と $S^2$ 上のドルボー作用素：(1) では、Theorem 8.4-1 により $\mathrm{ind}_{\mathrm{top}}(D) = \chi(M)$ で、Theorem 9.2-1 により、$\mathrm{ind}(D) = \chi(M)$ なので、$\mathrm{ind}(D) = \mathrm{ind}_{\mathrm{top}}(D)$ が成り立つ。 (3) で $\Sigma = S^2$、$L = L_k$ とすると、Example 9.2-3 により $\mathrm{ind}_{\mathrm{top}} = k + 1$ である)
  - Remark (位相的指数の一般的な定義：一般の楕円型作用素 $P$ では、主シンボル $\sigma(P)$ が、$T^*M$ の外側で同型になる、$E,F$ の引き戻しの間の写像を定め、コンパクト台のK理論の類 $[\sigma(P)] \in K(T^*M)$ を与えます)

### §9.3 指数定理の主張
**内容:** 解析的指数と特性類による位相的指数の一致の主張

- **1. マッキーン＝シンガーの公式**
  - Theorem 9.3-1 (マッキーン＝シンガーの公式：閉多様体上の楕円型作用素 $P : \Gamma(E) \to \Gamma(F)$ と、任意の $t > 0$ に対し、次が成り立つ。 $\mathrm{ind}(P) = \mathrm{Tr}\big(e^{-tP^*P}\big) - \mathrm{Tr}\big(e^{-tPP^*}\big)$)
  - Proof ($\lambda \ge 0$ に対し、$E_\lambda = \ker(P^*P - \lambda)$、$F_\lambda = \ker(PP^* - \lambda)$ とおく)
  - Example 9.3-1 (円周上のド・ラーム作用素：$M = S^1 = \mathbb{R}/2\pi\mathbb{Z}$ の $D f = f'dx$ では、$D^*D = -d^2/dx^2$ の固有値は、$n^2$（$n \in \mathbb{Z}$）で、固有切断は $e^{inx}$ である。$DD^*(g\,dx) = -g''\,dx$ も、同じ固有値 $n^2$ と固有切断 $e^{inx}dx$ をもつので、2つの跡は、$\displaystyle \sum_ne^{-tn^2}$ で等しく、差は $0 = \mathrm{ind}(D)$ である（Example 9.2-1）)
  - Proposition 9.3-1 (局所指数密度：$P^*P$ と $PP^*$ が、ラプラス型の作用素（主シンボルが $|\xi|^2$ の定数倍）であるとき、$M$ 上の $n$ 次形式 $\alpha_P$ で、$P$ の主シンボルと、$M$ の曲率、および $E,F$ の接続の曲率から、局所的に定まるものが存在して、$t \to 0$ で、次が成り立つ。 $\mathrm{Tr}(e^{-tP^*P}) - \mathrm{Tr}(e^{-tPP^*}) = \int_M\alpha_P + O(t)$)
  - Proof (ラプラス型の作用素 $L$ の熱核 $K_t(x,y)$ は、$t \to 0$ で、対角線上で、$\displaystyle K_t(x,x) \sim (4\pi t)^{-n/2}\sum_{j\ge0}t^ja_j(x)$ と展開される。ここで $a_j(x)$ は、$L$ の係数とその微分から、局所的に定まる)

- **2. アティヤ＝シンガーの指数定理**
  - Theorem 9.3-2 (アティヤ＝シンガーの指数定理：閉多様体上の、ド・ラーム作用素、符号数作用素、ドルボー作用素（Definition 9.2-3 の3つ）に対し、解析的指数と位相的指数は一致する。 $\mathrm{ind}(P) = \mathrm{ind}_{\mathrm{top}}(P)$)
  - Proof (Theorem 9.3-1 と Proposition 9.3-1 により、$\displaystyle \mathrm{ind}(P) = \int_M\alpha_P$ である。各作用素について、$\alpha_P$ を、不変式論（曲率の不変多項式の分類）と、具体的な標準モデルでの計算によって決めると、次のようになる)
  - Example 9.3-2 (球面上のドルボー作用素：$S^2$ 上の $L_k$（$k \ge 0$）では、$\ker\bar\partial_{L_k}$ は、正則切断（次数 $k$ 以下の多項式、$k+1$ 次元）で、Example 9.2-3 により $\mathrm{ind}_{\mathrm{top}} = k + 1$ なので、定理から、余核の次元は $0$ となる。$k = -1$ では、$\mathrm{ind}_{\mathrm{top}} = 0$ で、$L_{-1} = \gamma$ の正則切断は $0$ のみなので、余核も $0$ である)

- **3. 指数の位相的な帰結**
  - Corollary 9.3-1 (低階の摂動と奇数次元：(1) 楕円型作用素 $P$ と、低階の作用素 $Q$ に対し、$\mathrm{ind}(P + Q) = \mathrm{ind}(P)$ である。 (2) 向き付けられた閉リーマン多様体の次元 $n$ が奇数ならば、$\chi(M) = 0$ である)
  - Proof ((1) は Proposition 9.2-2 (2) である。(2) ホッジ作用素 $* : \Omega^k \to \Omega^{n-k}$ は $\Delta$ と可換なので、調和形式の空間の同型 $\mathcal{H}^k \cong \mathcal{H}^{n-k}$ を与える)
  - Example 9.3-3 (低階の摂動：ラプラシアン $\Delta + V$（$V$ は、関数や、0階の作用素）の指数は、$\Delta + V$ が自己随伴な場合に $0$ で、そうでない場合も、Corollary 9.3-1 (1) により $\mathrm{ind}(\Delta) = 0$ に等しい。$S^3$ や $S^1\times S^2$ のような奇数次元多様体では、$\chi = 0$ である)
  - Remark (一般のアティヤ＝シンガーの指数定理：アティヤとシンガーは、一般の楕円型作用素 $P$ に対し、次の等式を証明しました)

### §9.4 特別な場合への応用
**内容:** ガウス＝ボンネ・リーマン＝ロッホ・ハーゼブレーフ署名定理の統一

- **1. ガウス＝ボンネ＝チャーンの定理**
  - Corollary 9.4-1 (ガウス＝ボンネ＝チャーンの定理：向き付けられた閉リーマン多様体 $M^{2m}$ に対し、次が成り立つ。 $\int_Me(TM) = \chi(M)$)
  - Proof (Theorem 9.3-2 により、$\displaystyle \mathrm{ind}(D) = \mathrm{ind}_{\mathrm{top}}(D) = \int_Me(TM)$ で、Theorem 9.2-1 により、$\mathrm{ind}(D) = \chi(M)$ である)
  - Example 9.4-1 ($S^2$ と平坦トーラス：$S^2$ では、$e = K\,dA/2\pi = dA/2\pi$ で、$\int e = 4\pi/2\pi = 2 = \chi(S^2)$ である。平坦トーラス $T^2 = \mathbb{R}^2/\mathbb{Z}^2$ では、$F = 0$ なので $e = 0$ で、$\chi(T^2) = 0$ と一致する)

- **2. ヒルツェブルフの符号数定理**
  - Definition 9.4-1 (符号数：向き付けられた閉4次元多様体 $M$ に対し、$H^2_{\mathrm{dR}}(M)$ 上の対称双線形形式 $\displaystyle Q(a,b) = \int_Ma\wedge b$ は、ポアンカレ双対性により非退化である。$Q$ の正の固有値の個数 $b^+$ と、負の固有値の個数 $b^-$ により、$M$ の符号数（signature）を $\tau(M) = b^+ - b^-$ と定める)
  - Example 9.4-2 ($S^4$ と $S^2\times S^2$：$S^4$ では $H^2 = 0$ なので、$\tau = 0$ である。$S^2\times S^2$ では、$H^2$ は、各因子の面積形式のクラス $a,b$ で張られ、$Q(a,a) = Q(b,b) = 0$、$Q(a,b) = 1$ なので、行列 $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ は、固有値 $\pm1$ をもち、$\tau = 0$ である)
  - Proposition 9.4-1 (符号数作用素の指数：向き付けられた閉4次元リーマン多様体では、$\mathrm{ind}(D_{\mathrm{sig}}) = \tau(M)$ である)
  - Proof (Theorem 9.2-1 の証明と同様に、$\ker D_{\mathrm{sig}}$ は $\mathcal{H}^*\cap\Omega^+$、余核は $\mathcal{H}^*\cap\Omega^-$ である)
  - Theorem 9.4-1 (ヒルツェブルフの符号数定理：向き付けられた閉4次元多様体 $M$ に対し、次が成り立つ。 $\tau(M) = \frac13\int_Mp_1(TM)$)
  - Proof (Theorem 9.3-2 により $\displaystyle \mathrm{ind}(D_{\mathrm{sig}}) = \int_ML(TM)$ で、$L(V) = 1 + \tfrac13p_1 + \cdots$ の4次の部分は $\tfrac13p_1$ である)
  - Example 9.4-3 (複素射影平面：$H^2_{\mathrm{dR}}(\mathbb{C}P^2)$ は1次元で、生成元 $x$ を、$\int x\wedge x = 1$ となるようにとれる（ポアンカレ双対性による）。したがって $\tau(\mathbb{C}P^2) = 1$ である。一方、オイラー完全系列 $T\mathbb{C}P^2\oplus\mathbb{C} \cong \gamma^*\oplus\gamma^*\oplus\gamma^*$ から、$c(T\mathbb{C}P^2) = (1+x)^3$ で、$p_1 = c_1^2 - 2c_2 = 9x^2 - 6x^2 = 3x^2$ なので、$\tfrac13\int p_1 = 1$ となり、定理と一致する)

- **3. リーマン＝ロッホの定理**
  - Lemma 9.4-1 (接束の第1チャーン数：向き付けられた閉曲面 $\Sigma$ に対し、$T\Sigma$ を複素直線束とみなすと、次が成り立つ。ここで $g$ は種数である。 $\int_\Sigma c_1(T\Sigma) = \chi(\Sigma) = 2 - 2g$)
  - Proof (向きと両立する正規直交標構 $(e_1,e_2)$ に対し、$u = e_1$ は、複素直線束 $T\Sigma$ の単位長さの局所切断で、$Ju = e_2$ である。レビ＝チビタ接続は $J$ と可換なので、$\nabla u = u\cdot(i\alpha)$ と書ける)
  - Theorem 9.4-2 (リーマン＝ロッホの定理：種数 $g$ の閉リーマン面 $\Sigma$ 上の複素直線束 $L$ に対し、次が成り立つ。 $\dim H^0(\Sigma,L) - h^{0,1}(L) = \deg L + 1 - g$)
  - Proof (左辺は $\mathrm{ind}(\bar\partial_L)$ である。Theorem 9.3-2 により、これは $\displaystyle \int_\Sigma\mathrm{ch}(L)\mathrm{Td}(T\Sigma)$ に等しい)
  - Example 9.4-4 (球面とトーラス：$\Sigma = S^2$（$g = 0$）、$L = L_k$ では、右辺は $k + 1$ で、Example 9.2-3 と一致する。トーラス（$g = 1$）では、右辺は $\deg L$ で、自明な直線束（$\deg = 0$）に対し、$H^0 = \mathbb{C}$（定数）なので、$h^{0,1} = 1$ である)
  - Remark (3つの定理の統一と高次元への一般化：ガウス＝ボンネ＝チャーンの定理、ヒルツェブルフの符号数定理、リーマン＝ロッホの定理は、それぞれ、ド・ラーム作用素、符号数作用素、ドルボー作用素に、指数定理を適用して得られます)
