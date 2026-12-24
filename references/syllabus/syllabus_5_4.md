# 5-4: 幾何解析

**前提科目:** 4-7（微分幾何II）、5-2（偏微分方程式）

---

## Chapter 1: 調和形式とホッジ分解
**テーマ:** リーマン多様体上の微分形式の解析的な理論

### §1.1 ホッジ作用素と余微分
**内容:** ホッジのスター作用素、$L^2$内積、余微分作用素

- **1. 形式の内積とホッジのスター作用素**
  - Definition 1.1-1 (形式の内積：$T_x^*M$ の正規直交基底 $e^1, \ldots, e^n$ をとる。$1 \le i_1 < \cdots < i_k \le n$ に対する $e^I = e^{i_1} \wedge \cdots \wedge e^{i_k}$ の全体を、$k$ 次の外積べき $\Lambda^kT_x^*M$ の正規直交基底と定めて、内積 $\langle\cdot, \cdot\rangle$ を $\Lambda^kT_x^*M$ に与える。この内積は、正規直交基底の選び方によらず、点 $x$ について滑らかに変わる。長さを $|\alpha| = \sqrt{\langle\alpha, \alpha\rangle}$ とおく)
  - Example 1.1-1 (平面と空間の 1 形式、2 形式：$\mathbb{R}^3$ の標準計量で、$dx, dy, dz$ は正規直交基底なので、$|dx + dy|^2 = 1 + 1 = 2$ である。2 形式では、$dx \wedge dy, dy \wedge dz, dz \wedge dx$ が正規直交基底で、$|3\,dx \wedge dy + 4\,dy \wedge dz|^2 = 9 + 16 = 25$ である。一般の計量では、$T_x^*M$ の双対内積を使う。例えば、$\mathbb{R}^2$ 上の計量 $g = dx^2 + 4\,dy^2$ では、$dx$ の長さは $1$、$dy$ の長さは $1/2$ なので、$|dx \wedge dy| = 1 \cdot \tfrac{1}{2} = \tfrac{1}{2}$ である)
  - Definition 1.1-2 (ホッジのスター作用素：$\beta \in \Lambda^kT_x^*M$ に対し、すべての $\alpha \in \Lambda^kT_x^*M$ について、次を満たす $\star\beta \in \Lambda^{n-k}T_x^*M$ を、ホッジのスター作用素（Hodge star operator）$\star$ による $\beta$ の像という。 $\alpha \wedge \star\beta = \langle\alpha, \beta\rangle\,\mathrm{vol}_g$ $\star$ は、各点の $\Lambda^kT_x^*M$ から $\Lambda^{n-k}T_x^*M$ への線形写像で、形式の空間 $\Omega^k(M)$ から $\Omega^{n-k}(M)$ への写像を定める)
  - Example 1.1-2 (平面と空間のスター作用素：$\mathbb{R}^2$ では、$\star 1 = dx \wedge dy$、$\star dx = dy$、$\star dy = -dx$、$\star(dx \wedge dy) = 1$ である。1 形式への作用は、余ベクトルを $90$ 度回転することにあたる。例えば、$\beta = dx$ なら、$\alpha = dx$ に対して $dx \wedge dy = \langle dx, dx\rangle\,\mathrm{vol}$ で、$\alpha = dy$ に対して $dy \wedge dy = 0 = \langle dy, dx\rangle\,\mathrm{vol}$ である。 $\mathbb{R}^3$ では、$\star dx = dy \wedge dz$、$\star dy = dz \wedge dx$、$\star dz = dx \wedge dy$ で、逆に $\star(dy \wedge dz) = dx$ などである。ベクトル解析で、ベクトル $(a, b, c)$ を、1 形式 $a\,dx + b\,dy + c\,dz$ と 2 形式 $a\,dy \wedge dz + b\,dz \wedge dx + c\,dx \wedge dy$ の両方に対応させた操作が、$\star$ である)
  - Example 1.1-3 (4 次元の自己双対 2 形式：$\mathbb{R}^4$ では、$\star(dx^1 \wedge dx^2) = dx^3 \wedge dx^4$ で、$\star(dx^3 \wedge dx^4) = dx^1 \wedge dx^2$ である。したがって、$\omega = dx^1 \wedge dx^2 + dx^3 \wedge dx^4$ は $\star\omega = \omega$ を満たす（自己双対）。また、$\eta = dx^1 \wedge dx^2 - dx^3 \wedge dx^4$ は $\star\eta = -\eta$ を満たす（反自己双対）)
  - Proposition 1.1-1 (スター作用素の基本性質：向きと整合する正規直交余基底 $e^1, \ldots, e^n$ をとり、$I = (i_1 < \cdots < i_k)$ の補集合を $J = (j_1 < \cdots < j_{n-k})$ とする。次が成り立つ。 (1) $\star$ はただ 1 つ存在し、次で与えられる。ただし、$\varepsilon(I, J)$ は、$(i_1, \ldots, i_k, j_1, \ldots, j_{n-k})$ の置換としての符号である。 $\star e^I = \varepsilon(I, J)\,e^J$ (2) $\star$ は、各点で内積を保つ。つまり、$\langle\star\alpha, \star\beta\rangle = \langle\alpha, \beta\rangle$ である。また、$\star 1 = \mathrm{vol}_g$、$\star\mathrm{vol}_g = 1$ である。 (3) $\Lambda^k$ 上で、次が成り立つ。 $\star\star = (-1)^{k(n-k)}$)
  - Proof ((1) $e^{I'}$ と $e^{I}$ について、$e^{I'} \wedge e^J$ は、$I' = I$ のときだけ $0$ でなく、$e^{I} \wedge e^J = \varepsilon(I, J)\,\mathrm{vol}_g$ である)

- **2. $L^2$ 内積と余微分**
  - Definition 1.1-3 ($L^2$ 内積：閉じた向きづけられたリーマン多様体 $M$ 上の滑らかな $k$ 形式 $\alpha, \beta$ に対し、次を $\alpha$ と $\beta$ の $L^2$ 内積という。 $(\alpha, \beta) = \int_M\langle\alpha, \beta\rangle\,\mathrm{vol}_g = \int_M\alpha \wedge \star\beta$ $\|\alpha\| = \sqrt{(\alpha, \alpha)}$ を $L^2$ ノルムという)
  - Example 1.1-4 (円周とトーラス：円周 $S^1 = \mathbb{R}/2\pi\mathbb{Z}$（標準計量）で、$\displaystyle \|d\theta\|^2 = \displaystyle\int_0^{2\pi}1\,d\theta = 2\pi$ である。また、$f(\theta) = \sin\theta$ に対し、$\displaystyle \|f\|^2 = \displaystyle\int_0^{2\pi}\sin^2\theta\,d\theta = \pi$ である。トーラス $T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2$（平坦計量）で、$\alpha = \cos x\,dx$、$\beta = \sin x\,dy$ とおく。$\langle\alpha, \beta\rangle = 0$ なので、$(\alpha, \beta) = 0$ である。また、$\displaystyle \|\alpha\|^2 = \displaystyle\int_0^{2\pi}\!\!\int_0^{2\pi}\cos^2x\,dx\,dy = 2\pi^2$ である)
  - Definition 1.1-4 (余微分：$k$ 形式に対し、次で定まる $\Omega^k(M) \to \Omega^{k-1}(M)$ の線形作用素を、余微分（よびぶん、codifferential）$\delta$ という。$d^*$ とも書く。 $\delta = (-1)^{n(k+1)+1}\star d\star$ $k = 0$ では $\delta = 0$ とする)
  - Example 1.1-5 ($\mathbb{R}^n$ の 1 形式：$\mathbb{R}^n$ の 1 形式 $\displaystyle \omega = \displaystyle\sum_{i=1}^nf_i\,dx^i$ に対し、$\displaystyle \star\omega = \displaystyle\sum_i(-1)^{i-1}f_i\,dx^1 \wedge \cdots \widehat{dx^i} \cdots \wedge dx^n$ である（$\widehat{dx^i}$ は $dx^i$ を除くこと）。$\displaystyle d\star\omega = \displaystyle\left(\sum_i\partial_if_i\right)dx^1 \wedge \cdots \wedge dx^n$ なので、$\displaystyle \delta\omega = (-1)^{2n+1}\star d\star\omega = -\displaystyle\sum_i\partial_if_i$ である。$\delta\omega = -\mathrm{div}(f_1, \ldots, f_n)$ である。例えば $\omega = x\,dx + y\,dy + z\,dz$（$\mathbb{R}^3$）では、$\delta\omega = -3$ である)
  - Theorem 1.1-1 (余微分は $d$ の形式的随伴：閉じた向きづけられたリーマン多様体上で、$\alpha \in \Omega^{k-1}(M)$、$\beta \in \Omega^k(M)$ に対し、次が成り立つ。 $(d\alpha, \beta) = (\alpha, \delta\beta)$ さらに、この式をすべての $\alpha$ について満たす $\delta\beta \in \Omega^{k-1}(M)$ は、ただ 1 つである)
  - Proof ($d(\alpha \wedge \star\beta) = d\alpha \wedge \star\beta + (-1)^{k-1}\alpha \wedge d\star\beta$ で、左辺の積分はストークスの定理（4-6 多様体論§7.5）により $0$ である。したがって、次を得る)
  - Proposition 1.1-2 (余微分とスター作用素：$\Omega^k(M)$ 上で、次が成り立つ。 $\star\delta = (-1)^kd\star, \qquad \delta\star = (-1)^{k+1}\star d$ また、$\delta\delta = 0$ である)
  - Proof (定義 $\delta = (-1)^{n(k+1)+1}\star d\star$ の両辺に $\star$ を作用させ、Theorem 1.1-1 の証明の指数の計算（$(-1)^{n(k+1)+1+(n-k+1)(k-1)} = (-1)^k$）を使うと、$\star\delta = (-1)^kd\star$ を得る)

- **3. 共変微分による表示**
  - Proposition 1.1-3 ($d$ と $\delta$ の共変微分による表示：$\nabla$ をレビ＝チビタ接続、$e_1, \ldots, e_n$ を局所正規直交基底とし、$e^i$ をその双対基底とする。$k$ 形式 $\alpha$ について、次が成り立つ。 $d\alpha = \sum_{i=1}^ne^i \wedge \nabla_{e_i}\alpha, \qquad \delta\alpha = -\sum_{i=1}^n\iota_{e_i}\nabla_{e_i}\alpha$)
  - Proof ($d$ について。両辺は、基底によらない大域的な作用素である。点 $p$ のまわりの正規座標をとると、$p$ でクリストッフェル記号は $0$ で、$\nabla_{\partial_i}dx^j = 0$ となる（$p$ で）)
  - Example 1.1-6 ($\mathbb{R}^3$ の 2 形式の余微分：$F = f\,dx \wedge dy$ とする。$\displaystyle \delta F = -\sum_i\iota_{\partial_i}\partial_iF = -(\iota_{\partial_x}(f_x\,dx \wedge dy) + \iota_{\partial_y}(f_y\,dx \wedge dy)) = -(f_x\,dy - f_y\,dx) = f_y\,dx - f_x\,dy$ である。定義との照合: $n = 3$、$k = 2$ で、$(-1)^{n(k+1)+1} = (-1)^{10} = +1$ なので、$\delta F = \star d\star F$ である。$\star F = f\,dz$、$d\star F = f_x\,dx \wedge dz + f_y\,dy \wedge dz$、$\star(dx \wedge dz) = -dy$、$\star(dy \wedge dz) = dx$ より、$\delta F = -f_x\,dy + f_y\,dx$ で一致する)
  - Remark (スター作用素の符号と向きへの依存：ホッジのスター作用素は、向きに依存します。向きを逆にすると、$\mathrm{vol}_g$ が $-\mathrm{vol}_g$ になるので、$\star$ の符号が変わります)

### §1.2 ホッジ＝ラプラシアンと調和形式
**内容:** ホッジ＝ラプラシアンの定義、調和形式と閉かつ余閉の条件、スター作用素との可換性、関数に対するラプラス＝ベルトラミ作用素との関係

- **1. ホッジ＝ラプラシアン**
  - Definition 1.2-1 (ホッジ＝ラプラシアン：$\Omega^k(M) \to \Omega^k(M)$ の 2 階の作用素 $\Delta_H = d\delta + \delta d$ を、ホッジ＝ラプラシアン（Hodge Laplacian）という。ホッジ＝ド・ラーム・ラプラシアン（Hodge–de Rham Laplacian）ともいう)
  - Example 1.2-1 (平坦空間のホッジ＝ラプラシアン：$\mathbb{R}^n$（標準計量）の $k$ 形式 $\displaystyle \omega = \sum_If_I\,dx^I$ に対し、Proposition 1.1-3 により、$\displaystyle d = \sum_idx^i \wedge \partial_i$、$\displaystyle \delta = -\sum_j\iota_{\partial_j}\partial_j$ である。$\displaystyle d\delta\omega = -\sum_{i,j}dx^i \wedge \iota_{\partial_j}\partial_i\partial_j\omega$、$\displaystyle \delta d\omega = -\sum_{i,j}\iota_{\partial_j}(dx^i \wedge \partial_i\partial_j\omega)$ である。外積と内部積の関係 $\iota_{\partial_j}(dx^i \wedge \eta) + dx^i \wedge \iota_{\partial_j}\eta = \delta_{ij}\eta$ を使うと、両者の和は、次のようになる。 $\Delta_H\omega = -\sum_{i,j}\delta_{ij}\,\partial_i\partial_j\omega = -\sum_j\partial_j^2\omega$ したがって、$\displaystyle \Delta_H\omega = \sum_I\bigl(-\sum_j\partial_j^2f_I\bigr)dx^I$ で、各成分に $-\Delta$ を作用させたものである。例えば $\omega = xy\,dz$ なら、$\Delta_H\omega = 0$ である。$\omega = x^2\,dz$ なら、$\Delta_H\omega = -2\,dz$ である)
  - Proposition 1.2-1 (ホッジ＝ラプラシアンの基本性質：閉じた向きづけられたリーマン多様体上で、次が成り立つ。 (1) $d\Delta_H = \Delta_Hd$、$\delta\Delta_H = \Delta_H\delta$ である。 (2) $k$ 形式 $\alpha, \beta$ に対し、次が成り立つ。特に、$\Delta_H$ は対称で、$(\Delta_H\alpha, \alpha) \ge 0$ である。 $(\Delta_H\alpha, \beta) = (d\alpha, d\beta) + (\delta\alpha, \delta\beta) = (\alpha, \Delta_H\beta)$ (3) $\star\Delta_H = \Delta_H\star$ である)
  - Proof ((1) $dd = 0$ より、$d\Delta_H = d\delta d = \Delta_Hd$ である。$\delta\delta = 0$ より、$\delta\Delta_H = \delta d\delta = \Delta_H\delta$ である)
  - Example 1.2-2 (円周：$S^1 = \mathbb{R}/2\pi\mathbb{Z}$ で、$\omega = f(\theta)\,d\theta$ とする。$\delta\omega = -f'$ なので、$\Delta_H\omega = d\delta\omega = -f''\,d\theta$ である（$d\omega = 0$）。関数 $f$ に対しては、$\Delta_Hf = \delta df = -f''$ である。$\star(f\,d\theta) = f$ なので、$\star\Delta_H(f\,d\theta) = -f'' = \Delta_H(\star(f\,d\theta))$ で、(3) が確かめられる。また、$d\Delta_Hf = -f'''\,d\theta = \Delta_H(df)$ で、(1) も成り立つ)

- **2. 調和形式**
  - Definition 1.2-2 (調和形式：$\Delta_H\alpha = 0$ を満たす $k$ 形式 $\alpha$ を、調和形式（harmonic form）という。調和 $k$ 形式全体のなすベクトル空間を $\mathcal{H}^k(M)$ と書く)
  - Example 1.2-3 (平坦トーラスの調和形式：$T^n = \mathbb{R}^n/(2\pi\mathbb{Z})^n$（平坦計量）では、Example 1.2-1 により、$k$ 形式 $\sum f_I\,dx^I$ が調和であることは、各成分 $f_I$ が $\Delta f_I = 0$ を満たすことと同値である。閉多様体上の調和関数は定数なので（4-7 微分幾何II の Corollary 2.4-1）、$f_I$ は定数で、$\mathcal{H}^k(T^n) = \mathrm{span}\{dx^I : |I| = k\}$ である。$\dim\mathcal{H}^k(T^n) = \binom{n}{k}$ である。例えば、$T^2$ では、$\mathcal{H}^0 = \mathbb{R}$、$\mathcal{H}^1 = \mathrm{span}\{dx, dy\}$（2 次元）、$\mathcal{H}^2 = \mathbb{R}\,dx \wedge dy$ である)
  - Theorem 1.2-1 (調和形式の特徴づけ：閉じた向きづけられたリーマン多様体上の $k$ 形式 $\alpha$ について、次の 2 つは同値である。 (1) $\Delta_H\alpha = 0$ である。 (2) $d\alpha = 0$ かつ $\delta\alpha = 0$ である)
  - Proof ((2) から (1) は、$\Delta_H = d\delta + \delta d$ から明らかである。(1) から (2) を示す。Proposition 1.2-1 (2) により、次が成り立つ)
  - Example 1.2-4 (両方の条件が必要なこと：$T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2$ 上で、$\alpha = \cos x\,dx = d(\sin x)$ は閉である。しかし $\delta\alpha = -\partial_x\cos x = \sin x \ne 0$ なので、調和ではない。実際に $\Delta_H\alpha = d\delta\alpha = \cos x\,dx \ne 0$ である。一方、$\beta = \sin y\,dx$ は $\delta\beta = -\partial_x\sin y = 0$ で余閉だが、$d\beta = \cos y\,dy \wedge dx \ne 0$ なので調和ではない。$\Delta_H\beta = \delta d\beta = \sin y\,dx \ne 0$（Example 1.2-1 の $-\partial_y^2$ による）である。 $a\,dx + b\,dy$（$a, b$ は定数）は、閉かつ余閉で、調和である（Example 1.2-3）)

- **3. 関数に対するホッジ＝ラプラシアンとスター作用素**
  - Proposition 1.2-2 (関数のホッジ＝ラプラシアン：滑らかな関数 $f$ に対し、$\Delta_Hf = -\Delta f$ である。ここで $\Delta f = \mathrm{div}\,\mathrm{grad}\,f = \mathrm{tr}\,\mathrm{Hess}\,f$ はラプラス＝ベルトラミ作用素である)
  - Proof (関数では $\delta f = 0$ なので、$\Delta_Hf = \delta df$ である)
  - Example 1.2-5 (球面上の座標関数：単位球面 $S^n \subset \mathbb{R}^{n+1}$ 上で、$f(x) = x_1$ とする。$S^n$ の測地線 $\gamma$ に対し、$\gamma'' = -\gamma$ なので、$(f \circ \gamma)'' = (\gamma'')_1 = -\gamma_1 = -f(\gamma)$ である。したがって、$\mathrm{Hess}\,f(\gamma', \gamma') = -f|\gamma'|^2$ で、対称 2 次形式は 2 次形式で決まるので、$\mathrm{Hess}\,f = -f\,g$ である。トレースをとると、$\Delta f = -nf$ で、$\Delta_Hf = nf$ である。 $S^2$ では、$f = z$（高さ関数）で、$\Delta_Hf = 2f$ である。これは、$l = 1$ の球面調和関数の固有値 $l(l+1) = 2$ に一致する)
  - Proposition 1.2-3 (調和形式とスター作用素：閉じた向きづけられたリーマン多様体上で、$\star$ は $\mathcal{H}^k(M)$ から $\mathcal{H}^{n-k}(M)$ への同型を与える)
  - Proof ($\alpha \in \mathcal{H}^k$ なら、Proposition 1.2-1 (3) により、$\Delta_H\star\alpha = \star\Delta_H\alpha = 0$ なので、$\star\alpha \in \mathcal{H}^{n-k}$ である)
  - Example 1.2-6 (次数 $0$ と $n$ の調和形式：$M$ が連結なら、$\mathcal{H}^0(M) = \mathbb{R}$（定数関数）である。実際に、$\Delta_Hf = 0$ なら $\Delta f = 0$ で、$f$ は定数である（Example 1.2-3 と同じ議論）。Proposition 1.2-3 により、$\mathcal{H}^n(M) = \mathbb{R}\,\mathrm{vol}_g$ である。 $T^n$ では、$\mathcal{H}^n = \mathbb{R}\,dx^1 \wedge \cdots \wedge dx^n$ で、Example 1.2-3 の $\binom{n}{n} = 1$ と一致する)
  - Remark (ラプラシアンの符号と記号について：この章の $\Delta_H$ は非負な作用素ですが、関数に対する $\Delta = \mathrm{div}\,\mathrm{grad}$ は非正です)

### §1.3 ホッジ分解定理
**内容:** 直交分解 $\Omega^k = \mathcal{H}^k \oplus d\Omega^{k-1} \oplus \delta\Omega^{k+1}$ の証明、グリーン作用素と調和射影、ポアンカレ双対性

- **1. ホッジ分解定理**
  - Lemma 1.3-1 (調和形式の有限次元性と $\Delta_H$ の像：閉じた向きづけられたリーマン多様体上で、$\mathcal{H}^k(M)$ は有限次元で、$L^2$ 直交分解 $\Omega^k(M) = \mathcal{H}^k(M) \oplus \Delta_H\bigl(\Omega^k(M)\bigr)$ が成り立つ。特に、$\Delta_H(\Omega^k) = \Omega^k \cap (\mathcal{H}^k)^\perp$ である)
  - Proof ($\Delta_H$ は $\Omega^k$ 上の楕円型作用素で、その形式的随伴は $\Delta_H$ 自身である。4-7 微分幾何II の Proposition 9.2-1 (1) により、$\ker\Delta_H = \mathcal{H}^k$ は有限次元で、滑らかな形式からなる)
  - Theorem 1.3-1 (ホッジ分解定理：閉じた向きづけられたリーマン多様体 $M$ 上で、次の $L^2$ 直交分解が成り立つ。 $\Omega^k(M) = \mathcal{H}^k(M) \oplus d\Omega^{k-1}(M) \oplus \delta\Omega^{k+1}(M)$)
  - Proof (直交性を確かめる。$h \in \mathcal{H}^k$ は、$dh = 0$、$\delta h = 0$ を満たす（Theorem 1.2-1）。$(h, d\gamma) = (\delta h, \gamma) = 0$、$(h, \delta\eta) = (dh, \eta) = 0$ である)
  - Example 1.3-1 (トーラス上の 1 形式の分解：$T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2$（平坦計量）で、$a, b$ を定数、$f = \sin x\sin y$、$g = \cos x$ として、次の 1 形式を考える。 $\alpha = (a + \cos x\sin y)\,dx + (b + \sin x\cos y - \sin x)\,dy$ $df = \cos x\sin y\,dx + \sin x\cos y\,dy$、$\star dg = -\sin x\,dy$（$\star dx = dy$ による）なので、$\alpha = (a\,dx + b\,dy) + df + \star dg$ である。ここで、$a\,dx + b\,dy \in \mathcal{H}^1$（Example 1.2-3）、$df \in d\Omega^0$ で、$2$ 次元では $\delta = -\star d\star$（$k = 2$）なので、$\star dg = \delta(-g\,dx \wedge dy) \in \delta\Omega^2$ である。したがって、Theorem 1.3-1 の分解は、この 3 項である。直交性の確認: $\langle df, \star dg\rangle = -\sin^2x\cos y$ の積分は $\displaystyle -\int_0^{2\pi}\sin^2x\,dx\int_0^{2\pi}\cos y\,dy = 0$ である。$(a\,dx + b\,dy, df)$ の被積分関数は、$a\cos x\sin y + b\sin x\cos y$ で、積分は $0$ である。$(a\,dx + b\,dy, \star dg) = -b\displaystyle\int\sin x = 0$ である)

- **2. 調和射影とグリーン作用素**
  - Definition 1.3-1 (調和射影とグリーン作用素：$L^2$ 直交射影 $H: \Omega^k \to \mathcal{H}^k$ を、調和射影（harmonic projection）という。$\omega \in \Omega^k$ に対し、$\Delta_H\eta = \omega - H\omega$ を満たす $\eta \in \Omega^k \cap (\mathcal{H}^k)^\perp$ は、ただ 1 つ存在する（Lemma 1.3-1 と、$\Delta_H$ が $(\mathcal{H}^k)^\perp$ 上で単射であることによる）。この対応 $G: \omega \mapsto \eta$ を、グリーン作用素（Green operator）という)
  - Example 1.3-2 (円周とトーラスのグリーン作用素：$S^1 = \mathbb{R}/2\pi\mathbb{Z}$ の関数では、$\Delta_H = -d^2/d\theta^2$ で、$\mathcal{H}^0 =$ 定数である。$\omega = 2 + \cos\theta + 3\sin2\theta$ に対し、$H\omega = 2$（平均値）である。$\cos\theta$ と $\sin2\theta$ は $\Delta_H$ の固有値 $1$、$4$ の固有関数なので、$G\omega = \cos\theta + \tfrac{3}{4}\sin2\theta$ である。$\Delta_HG\omega = \cos\theta + 3\sin2\theta = \omega - H\omega$ である。トーラス $T^n$ では、$\Delta_H$ は成分ごとの $-\Delta$ なので、フーリエ展開 $\displaystyle \omega = \sum_{m \in \mathbb{Z}^n}c_me^{im\cdot x}$（$c_m$ は定数係数の形式）に対し、$H\omega = c_0$、$\displaystyle G\omega = \displaystyle\sum_{m \ne 0}\frac{c_m}{|m|^2}e^{im\cdot x}$ である)
  - Proposition 1.3-1 (グリーン作用素の性質：閉じた向きづけられたリーマン多様体上で、次が成り立つ。 (1) $dG = Gd$、$\delta G = G\delta$ である。 (2) $\mathrm{id} = H + \Delta_HG = H + G\Delta_H$ である。 (3) $H$ と $G$ は、$L^2$ 内積について対称である。$(G\omega, \omega) \ge 0$ である)
  - Proof ((2) 前半は $G$ の定義による)
  - Corollary 1.3-1 (ホッジ分解の明示的な表示：すべての $\omega \in \Omega^k$ に対し、次が成り立つ。 $\omega = H\omega + d(\delta G\omega) + \delta(dG\omega)$ 右辺の 3 項が、Theorem 1.3-1 の分解の各成分である)
  - Proof (Proposition 1.3-1 (2) により、$\omega = H\omega + \Delta_HG\omega = H\omega + d\delta G\omega + \delta dG\omega$ である)
  - Example 1.3-3 (円周上の 1 形式の分解：$S^1$ 上の 1 形式 $\omega = (3 + \cos\theta)\,d\theta$ を分解する。$\mathcal{H}^1 = \mathbb{R}\,d\theta$（Example 1.2-3 の $n = 1$）で、$H\omega = 3\,d\theta$ である。$G\omega = \cos\theta\,d\theta$（$\Delta_H = -d^2/d\theta^2$ で固有値 $1$）なので、$\delta G\omega = -(\cos\theta)' = \sin\theta$ で、$d\delta G\omega = \cos\theta\,d\theta$、$\delta dG\omega = \delta 0 = 0$（$d\omega$ は $2$ 形式で $S^1$ では $0$）である。したがって、$\omega = 3\,d\theta + d(\sin\theta)$ で、余完全の成分は $0$ である)

- **3. 方程式 $d\beta = \alpha$ の可解性**
  - Theorem 1.3-2 (調和形式による可解性の判定：閉じた向きづけられたリーマン多様体上で、次が成り立つ。 (1) $\alpha \in \Omega^k$ に対し、$\Delta_H\eta = \alpha$ が解をもつための必要十分条件は、$\alpha \perp \mathcal{H}^k$ である。このとき、解の全体は $G\alpha + \mathcal{H}^k$ である。 (2) 閉形式 $\alpha \in \Omega^k$ が完全であるための必要十分条件は、$H\alpha = 0$（つまり $\alpha \perp \mathcal{H}^k$）である。このとき、$\beta = \delta G\alpha$ は $d\beta = \alpha$ を満たし、$d\beta = \alpha$ の解のうち $L^2$ ノルムが最小のものである)
  - Proof ((1) $\Delta_H\eta = \alpha$ なら $\alpha \in \Delta_H(\Omega^k) = \Omega^k \cap \mathcal{H}^\perp$（Lemma 1.3-1）である)
  - Example 1.3-4 (円周上の積分方程式：$S^1$ 上で、$\alpha = \cos2\theta\,d\theta$ とする。$H\alpha = 0$（平均が $0$）なので、$d\beta = \alpha$ は可解である。Example 1.3-2 と同様に $G\alpha = \tfrac14\cos2\theta\,d\theta$ で、$\beta = \delta G\alpha = -\tfrac14(\cos2\theta)' = \tfrac12\sin2\theta$ である。$d\beta = \cos2\theta\,d\theta = \alpha$ で、すべての解は $\beta + c$（$c$ は定数）である。$\beta$ は平均が $0$ で、$\|\beta + c\|^2 = \|\beta\|^2 + 2\pi c^2$ なので、$c = 0$ が最小である。一方、$\alpha' = (1 + \cos2\theta)\,d\theta$ では、$H\alpha' = d\theta \ne 0$ なので、$d\beta = \alpha'$ は解をもたない。実際に、$\displaystyle\int_{S^1}\alpha' = 2\pi \ne 0$ で、完全形式の積分は $0$ である)

- **4. ポアンカレ双対性**
  - Theorem 1.3-3 (ポアンカレ双対性：閉じた向きづけられた $n$ 次元リーマン多様体 $M$ 上で、次が成り立つ。 (1) 双線形形式 $H^k_{\mathrm{dR}}(M) \times H^{n-k}_{\mathrm{dR}}(M) \to \mathbb{R}$、$\displaystyle ([\alpha], [\beta]) \mapsto \displaystyle\int_M\alpha \wedge \beta$ は、類の代表元のとり方によらず定まり、非退化である。 (2) $H^k_{\mathrm{dR}}(M) \cong H^{n-k}_{\mathrm{dR}}(M)^*$ で、特にベッチ数について $b_k = b_{n-k}$ である)
  - Proof ((1) 閉形式 $\alpha, \beta$ に対し、$\beta$ を $\beta + d\gamma$ に変えても、$\displaystyle\int\alpha \wedge d\gamma = (-1)^k\int d(\alpha \wedge \gamma) = 0$ で（ストークスの定理）、値は変わらない)
  - Example 1.3-5 (トーラスの双対性：$T^n$ では、$H^k_{\mathrm{dR}}$ の基底は $[dx^I]$（$|I| = k$）で（Example 1.2-3）、$\displaystyle\int dx^I \wedge dx^J$ は、$J$ が $I$ の補集合のとき $\pm(2\pi)^n$、それ以外のとき $0$ である。したがって、対応する行列は、符号つきの置換行列の $(2\pi)^n$ 倍で、非退化である。$b_k = \binom{n}{k} = \binom{n}{n-k} = b_{n-k}$ である。特に $T^3$ では、$(b_0, b_1, b_2, b_3) = (1, 3, 3, 1)$ で、$1$ 形式の基底 $[dx], [dy], [dz]$ と、$2$ 形式の基底 $[dy \wedge dz], [dz \wedge dx], [dx \wedge dy]$ が、それぞれ対をなす)
  - Corollary 1.3-2 (奇数次元の閉多様体のオイラー数：$n$ が奇数である、閉じた向きづけられた $n$ 次元多様体 $M$ に対し、$\chi(M) = 0$ である)
  - Proof (Theorem 1.3-3 により、$b_k = b_{n-k}$ である。$n$ が奇数なので、$(-1)^{n-k} = -(-1)^k$ である)
  - Example 1.3-6 (3 次元多様体：$S^3$ では、$(b_0, b_1, b_2, b_3) = (1, 0, 0, 1)$ で、$\chi = 1 - 0 + 0 - 1 = 0$ である。$T^3$ では、Example 1.3-5 より $\chi = 1 - 3 + 3 - 1 = 0$ である。$S^1 \times S^2$ では、$(1, 1, 1, 1)$ で、$\chi = 0$ である。これらは、Corollary 1.3-2 の例である)
  - Remark (閉でない多様体でのホッジ分解：コンパクトでない多様体では、$\Delta_H$ の像は閉でなく、Theorem 1.3-1 はそのままでは成り立ちません)

### §1.4 ホッジの定理とボホナーの技法
**内容:** 調和代表元によるド・ラームコホモロジーの計算とエネルギー最小性、ヴァイツェンベック公式、リッチ曲率とベッチ数の関係

- **1. 調和代表元とエネルギー最小性**
  - Theorem 1.4-1 (調和代表元の最小性：閉じた向きづけられたリーマン多様体上で、閉形式 $\alpha \in \Omega^k$ に対し、$H\alpha$ は、類 $\alpha + d\Omega^{k-1}$ の中で、$L^2$ ノルムが最小のただ 1 つの元である。さらに、次が成り立つ。 $\|\alpha\|^2 = \|H\alpha\|^2 + \|\alpha - H\alpha\|^2$)
  - Proof ($d\alpha = 0$ なので、Theorem 1.3-2 の証明と同様に、$\alpha = H\alpha + d\delta G\alpha$ である。$H\alpha \perp d\Omega^{k-1}$ なので、任意の $\gamma \in \Omega^{k-1}$ に対し、次が成り立つ)
  - Example 1.4-1 (トーラスの調和代表元：$T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2$（平坦計量）上で、$\beta = \sin x\sin y$ とおき、閉形式 $\alpha = dx + d\beta$ を考える。$\alpha = (1 + \cos x\sin y)\,dx + \sin x\cos y\,dy$ で、類 $[\alpha] = [dx]$ の調和代表元は $h = dx$ である（Example 1.2-3）。 $\displaystyle \|h\|^2 = \displaystyle\int_0^{2\pi}\!\!\int_0^{2\pi}1\,dx\,dy = 4\pi^2$ である。$d\beta = \cos x\sin y\,dx + \sin x\cos y\,dy$ で、$\|d\beta\|^2 = \displaystyle\int(\cos^2x\sin^2y + \sin^2x\cos^2y) = \pi^2 + \pi^2 = 2\pi^2$ である。$(h, d\beta) = \displaystyle\int\cos x\sin y = 0$ なので、$\|\alpha\|^2 = 4\pi^2 + 2\pi^2 = 6\pi^2$ である。実際に、$\|\alpha\|^2 = \displaystyle\int\bigl((1 + \cos x\sin y)^2 + \sin^2x\cos^2y\bigr) = 4\pi^2 + 0 + \pi^2 + \pi^2$ で、一致する)

- **2. ヴァイツェンベック公式**
  - Definition 1.4-1 (ボホナー・ラプラシアン：形式 $\omega$ に対し、次で定める作用素 $\nabla^*\nabla$ を、ボホナー・ラプラシアン（Bochner Laplacian）、またはラフ・ラプラシアン（rough Laplacian）という。 $\nabla^*\nabla\omega = -\sum_{i=1}^n\nabla^2_{e_i,e_i}\omega$)
  - Example 1.4-2 (平坦空間のボホナー・ラプラシアン：平坦な $\mathbb{R}^n$ や、平坦トーラス $T^n$ では、座標 $x^i$ に対して $\nabla_{\partial_i}dx^j = 0$ なので、$\displaystyle \nabla^*\nabla(\sum f_I\,dx^I) = \sum(-\sum_j\partial_j^2f_I)\,dx^I$ である。Example 1.2-1 により、$\nabla^*\nabla = \Delta_H$ である。曲率が $0$ なので、2 つのラプラシアンの間に差がない)
  - Proposition 1.4-1 ($\nabla^*\nabla$ の随伴性：閉じた向きづけられたリーマン多様体上の形式 $\omega, \eta$ に対し、次が成り立つ。特に、$(\nabla^*\nabla\omega, \omega) = \|\nabla\omega\|^2 \ge 0$ である。 $(\nabla^*\nabla\eta, \omega) = (\nabla\eta, \nabla\omega) = \int_M\sum_i\langle\nabla_{e_i}\eta, \nabla_{e_i}\omega\rangle\,\mathrm{vol}_g$)
  - Proof (ベクトル場 $V$ を $g(V, Y) = \langle\nabla_Y\eta, \omega\rangle$ で定める。点 $p$ で $\nabla e_i = 0$ となる正規直交基底をとると、$p$ で、次が成り立つ)
  - Theorem 1.4-2 (ヴァイツェンベック公式（1 形式）：1 形式 $\omega$ に対し、次が成り立つ。 $\Delta_H\omega = \nabla^*\nabla\omega + \mathrm{Ric}(\omega)$)
  - Proof (点 $p$ で $\nabla e_i = 0$ となる正規直交基底をとり、$p$ で計算する。$\omega$ の共変微分を $\nabla_i = \nabla_{e_i}$ と略す)
  - Example 1.4-3 (単位球面での確認：単位球面 $S^n$（$\mathrm{Ric} = (n-1)\,\mathrm{id}$）で、$f(x) = x_1$ とし、1 形式 $\omega = df$ を考える。Example 1.2-5 により、$\nabla df = \mathrm{Hess}\,f = -f\,g$ で、$\nabla_Xdf = -f\,X^\flat$ である。点 $p$ で $\nabla e_i = 0$ となる基底では、$\nabla^2_{e_i,e_i}df = \nabla_{e_i}(-f\,e^i) = -e_i(f)\,e^i$ で、和をとると $\nabla^*\nabla df = df$ である。一方、$\Delta_Hdf = d\Delta_Hf = n\,df$（Example 1.2-5）で、$\mathrm{Ric}(df) = (n-1)\,df$ である。したがって、$\nabla^*\nabla df + \mathrm{Ric}(df) = df + (n-1)df = n\,df = \Delta_Hdf$ で、Theorem 1.4-2 が確かめられる)

- **3. ボホナーの定理**
  - Theorem 1.4-3 (ボホナーの定理：閉じた連結な向きづけられたリーマン多様体 $(M, g)$ で、$\mathrm{Ric} \ge 0$ とする。次が成り立つ。 (1) 任意の調和 1 形式 $\omega$ は平行（$\nabla\omega = 0$）で、$b_1(M) \le n$ である。 (2) さらに、ある点で $\mathrm{Ric} > 0$ ならば、$b_1(M) = 0$ である)
  - Proof ((1) $\omega \in \mathcal{H}^1$ とする。Theorem 1.4-2 と Proposition 1.4-1 により、次が成り立つ)
  - Example 1.4-4 (ベッチ数の制約：単位球面 $S^n$（$n \ge 2$）、複素射影空間 $\mathbb{C}P^n$ のフビニ＝スタディ計量では、$\mathrm{Ric} > 0$ なので、$b_1 = 0$ である。平坦トーラス $T^n$ では、$\mathrm{Ric} = 0$ で、$b_1 = n$ で、評価 $b_1 \le n$ が等号で成り立つ。積計量の $S^1 \times S^2$ では、$\mathrm{Ric} \ge 0$（$S^1$ 方向に $0$、$S^2$ 方向に $1$）で、$b_1 = 1 \le 3$ である。実際に、調和 1 形式 $d\theta$ は平行である。逆に、$b_1 > 0$ の閉多様体（種数 $1$ 以上の閉曲面、$S^1 \times S^{n-1}$ など）には、$\mathrm{Ric} > 0$ の計量が存在しない。例えば、トーラス $T^2$ は、$b_1 = 2$ なので、ガウス曲率が正の計量をもたない)
  - Theorem 1.4-4 (負のリッチ曲率とキリング場：閉じた向きづけられたリーマン多様体で、すべての点で $\mathrm{Ric} < 0$（負定値）ならば、$0$ でないキリング場は存在しない)
  - Proof ($X$ をキリング場とし、$\omega = X^\flat$ とおく。キリング方程式から、$(\nabla_Y\omega)(Z) = g(\nabla_YX, Z)$ は $Y, Z$ について反対称である)
  - Example 1.4-5 (双曲曲面とキリング場：種数 $2$ 以上の閉曲面に、ガウス曲率が $K = -1$ の計量（双曲計量）を入れる。$2$ 次元では $\mathrm{Ric} = K\,g = -g$ で負定値なので、キリング場は存在しない。等長変換群 $\mathrm{Isom}(M, g)$ はコンパクトなリー群で、そのリー環がキリング場の空間なので、$\mathrm{Isom}(M, g)$ は有限群である。対照的に、単位球面 $S^2$ は、3 つの独立なキリング場（回転の生成元）をもち、平坦トーラス $T^2$ は、2 つ（平行移動）をもつ。これらは、$\mathrm{Ric} \ge 0$ の場合である)
  - Remark (高次の形式への拡張とボホナーの技法の広がり：$k$ 形式に対するヴァイツェンベック公式は、$\Delta_H = \nabla^*\nabla + \mathcal{R}_k$ の形で、$\mathcal{R}_k$ は曲率テンソルから作られる作用素です)

---

## Chapter 2: リーマン多様体上のスペクトル理論
**テーマ:** ラプラス＝ベルトラミ作用素の固有値と熱核

### §2.1 リーマン多様体上のソボレフ空間
**内容:** 多様体上の定義と座標系によらないこと、ソボレフの埋め込み定理とレリッヒの定理の多様体版

- **1. 多様体上のソボレフ空間**
  - Definition 2.1-1 (ソボレフ空間：滑らかな関数 $u \in C^\infty(M)$ と、整数 $k \ge 0$、実数 $1 \le p < \infty$ に対し、次のノルムを定める。 $\|u\|_{W^{k,p}(M)} = \left(\sum_{j=0}^k\int_M|\nabla^ju|^p\,\mathrm{vol}_g\right)^{1/p}$ $C^\infty(M)$ のこのノルムに関する完備化を、ソボレフ空間 $W^{k,p}(M)$ という。$p = 2$ のときは、$H^k(M) = W^{k,2}(M)$ と書く。$H^k(M)$ は、内積 $\displaystyle (u, v)_{H^k} = \displaystyle\sum_{j=0}^k\int\langle\nabla^ju, \nabla^jv\rangle\,\mathrm{vol}_g$ をもつヒルベルト空間である)
  - Example 2.1-1 (円周とトーラスのソボレフ空間：$S^1 = \mathbb{R}/2\pi\mathbb{Z}$ で、$u(\theta) = |\theta|^a$（$-\pi \le \theta \le \pi$）は、$a > 1/2$ のとき $H^1(S^1)$ に属する。実際に、$\displaystyle\int_{-\pi}^\pi|u'|^2 = 2a^2\int_0^\pi\theta^{2a-2}\,d\theta$ が、$2a - 2 > -1$ のとき有限である。$a \le 1/2$ では、弱微分が $L^2$ に属さない。平坦トーラス $T^n = (\mathbb{R}/2\pi\mathbb{Z})^n$ で、$\displaystyle u = \sum_mc_me^{im\cdot x}$ とすると、$\displaystyle\sum_{i_1, \ldots, i_j}|\partial_{i_1}\cdots\partial_{i_j}u|^2$ の積分は $\displaystyle (2\pi)^n\sum_m|m|^{2j}|c_m|^2$ なので、$\displaystyle \|u\|_{H^k}^2 = (2\pi)^n\displaystyle\sum_m\Bigl(\sum_{j=0}^k|m|^{2j}\Bigr)|c_m|^2$ である。これは、$\displaystyle\sum_m(1 + |m|^2)^k|c_m|^2$ と同値なノルムである)
  - Proposition 2.1-1 (座標による特徴づけと不変性：有限個の座標近傍 $(U_\alpha, \varphi_\alpha)$ で $M$ を覆い、$\{\rho_\alpha\}$ を従属する 1 の分割とする。このとき、$u \in C^\infty(M)$ に対する次のノルムは、Definition 2.1-1 のノルムと同値である。 $\|u\|' = \sum_\alpha\|(\rho_\alpha u) \circ \varphi_\alpha^{-1}\|_{W^{k,p}(\mathbb{R}^n)}$ 特に、$W^{k,p}(M)$ は、リーマン計量の選び方、座標近傍と 1 の分割の選び方によらず、同値なノルムを除いて定まる)
  - Proof (座標 $x$ の上で、$\displaystyle \nabla^ju = \partial^ju + \displaystyle\sum_{i<j}c_{ji}\cdot\partial^iu$ の形に書ける)

- **2. ソボレフの埋め込み定理**
  - Theorem 2.1-1 (ソボレフの埋め込み定理（多様体版）：$M$ を閉じた $n$ 次元リーマン多様体、$k \ge 1$、$1 \le p < \infty$ とする。 (1) $kp < n$ のとき、$1 \le q \le p^* = \dfrac{np}{n - kp}$ に対し、$W^{k,p}(M) \subset L^q(M)$ で、埋め込みは連続である。 (2) $kp > n$ のとき、$k - n/p > m$（$m \ge 0$ は整数）ならば、$W^{k,p}(M) \subset C^m(M)$ で、埋め込みは連続である)
  - Proof (有限個の座標近傍と、従属する 1 の分割 $\{\rho_\alpha\}$ をとる)
  - Example 2.1-2 (臨界の場合：$S^2$ 上の $H^1$：$n = 2$、$k = 1$、$p = 2$ では、$kp = n$ で、定理の $C^0$ への埋め込みは成り立たない。実際に、$S^2$ の北極からの距離を $r$ とし、$u = \log\log(1/r)$（$0 < r < 1/e$ の範囲を、切断関数で大域的な関数にする）を考える。$|\nabla u| = \dfrac{1}{r\log(1/r)}$ なので、面積要素 $\sin r\,dr\,d\theta \le r\,dr\,d\theta$ により、次を得る。 $\int|\nabla u|^2 \le 2\pi\int_0^{1/e}\frac{dr}{r\log^2(1/r)} = 2\pi\int_1^\infty\frac{ds}{s^2} = 2\pi$ ここで $s = \log(1/r)$ と置換した。したがって $u \in H^1(S^2)$ だが、$u$ は $r \to 0$ で非有界である。一方、すべての $q < \infty$ について $H^1(S^2) \subset L^q(S^2)$ である。 $S^2$ 上の $H^2$ では、$k - n/p = 2 - 1 = 1 > 0$ なので、$H^2(S^2) \subset C^0(S^2)$ である)
  - Theorem 2.1-2 (レリッヒ＝コンドラショフの定理（多様体版）：閉じた多様体 $M$ 上で、$H^1(M)$ から $L^2(M)$ への包含写像は、コンパクトである。つまり、$H^1(M)$ の有界な点列は、$L^2(M)$ で収束する部分列をもつ)
  - Proof ($\{u_j\}$ を、$H^1(M)$ で有界な点列とする。座標近傍と 1 の分割 $\{\rho_\alpha\}$ をとる)
  - Example 2.1-3 (円周でのコンパクト性：$S^1$ で、$\displaystyle u = \sum_mc_me^{im\theta}$ の $H^1$ ノルムの 2 乗は $2\pi\sum(1 + m^2)|c_m|^2$ である。$H^1$ のノルムが $1$ 以下の関数の集まりは、高周波成分を一様に小さくできる。実際に、$\displaystyle\sum_{|m| > N}|c_m|^2 \le \frac{1}{1 + N^2}\sum(1 + m^2)|c_m|^2 \le \frac{1}{2\pi(1 + N^2)}$ である。有限個の低周波 $|m| \le N$ の係数は有界なので、$L^2$ で収束する部分列がとれる。これが、Theorem 2.1-2 の $S^1$ での直接の証明である。一方、$e^{im\theta}$（$m = 1, 2, \ldots$）は、$L^2$ ノルムが $\sqrt{2\pi}$ で一定だが、$H^1$ ノルムは $m$ とともに増える。$L^2$ の有界な集合が相対コンパクトでないことと整合する)

- **3. ポアンカレ不等式とソボレフの不等式**
  - Theorem 2.1-3 (ポアンカレ不等式：連結な閉じたリーマン多様体 $M$ に対し、定数 $C > 0$ が存在して、すべての $u \in H^1(M)$ について、次が成り立つ。ここで、$\displaystyle \bar{u} = \dfrac{1}{\mathrm{vol}(M)}\displaystyle\int_Mu\,\mathrm{vol}_g$ は平均値である。 $\int_M|u - \bar{u}|^2\,\mathrm{vol}_g \le C\int_M|\nabla u|^2\,\mathrm{vol}_g$)
  - Proof (成り立たないとする。すると、$v_j = u_j - \bar{u}_j$ について、$\bar{v}_j = 0$、$\|v_j\|_{L^2} = 1$、$\|\nabla v_j\|_{L^2} \to 0$ となる点列がある)
  - Example 2.1-4 (円周での最良の定数：$S^1 = \mathbb{R}/2\pi\mathbb{Z}$ で、$u = \sum c_me^{im\theta}$ なら、$\bar{u} = c_0$ で、$\displaystyle\int|u - \bar{u}|^2 = 2\pi\sum_{m \ne 0}|c_m|^2$、$\displaystyle\int|u'|^2 = 2\pi\sum m^2|c_m|^2$ である。$m^2 \ge 1$ なので、$C = 1$ で成り立ち、$u = \cos\theta$ で等号が成り立つ。$C = 1$ は最良の定数である。同じ円周でも、周の長さが $L$ なら、最良の定数は $(L/2\pi)^2$ になる。例えば、$L = 4\pi$ なら $C = 4$ である)
  - Corollary 2.1-1 (多様体上のソボレフ不等式：$n \ge 3$ の閉じたリーマン多様体 $M$ に対し、$2^* = \dfrac{2n}{n-2}$ とおくと、定数 $A, B > 0$ が存在して、すべての $u \in H^1(M)$ について、次が成り立つ。 $\left(\int_M|u|^{2^*}\,\mathrm{vol}_g\right)^{2/2^*} \le A\int_M|\nabla u|^2\,\mathrm{vol}_g \quad + B\int_Mu^2\,\mathrm{vol}_g$)
  - Proof (Theorem 2.1-1 (1) を、$k = 1$、$p = 2$、$q = 2^*$ に適用すると、$\|u\|_{L^{2^*}}^2 \le C^2\|u\|_{H^1}^2 = C^2\bigl(\|\nabla u\|_{L^2}^2 + \|u\|_{L^2}^2\bigr)$ である)
  - Example 2.1-5 ($B$ が必要なこと：$u \equiv 1$ を代入すると、左辺は $\mathrm{vol}(M)^{2/2^*} = \mathrm{vol}(M)^{(n-2)/n}$、右辺は $B\,\mathrm{vol}(M)$ である。したがって、$B \ge \mathrm{vol}(M)^{-2/n}$ が必要で、$B$ を $0$ にすることはできない。例えば、$M = S^3$（半径 $1$、体積 $2\pi^2$）では、$B \ge (2\pi^2)^{-2/3} \approx 0.1369$ である)
  - Remark (非整数階のソボレフ空間と作用素による定義：この節では、整数階の $H^k(M)$ だけを扱いました)

### §2.2 ラプラス＝ベルトラミ作用素のスペクトル
**内容:** 離散スペクトルとミニマックス原理、平坦トーラスと球面の固有値、固有関数の性質

- **1. 離散スペクトル**
  - Definition 2.2-1 (固有値・固有関数・スペクトル：実数 $\lambda$ と、$0$ でない $\varphi \in C^\infty(M)$ が、次を満たすとき、$\lambda$ を固有値（eigenvalue）、$\varphi$ を固有関数（eigenfunction）という。 $-\Delta\varphi = \lambda\varphi$ 固有値を重複度（固有空間の次元）の回数だけ並べた列を、$M$ のスペクトル（spectrum）という)
  - Example 2.2-1 (円周のスペクトル：$S^1 = \mathbb{R}/2\pi\mathbb{Z}$ で、$\Delta = d^2/d\theta^2$ である。$-\varphi'' = \lambda\varphi$ の周期解は、$\lambda = m^2$（$m = 0, 1, 2, \ldots$）のときで、$m = 0$ では定数、$m \ge 1$ では $\cos m\theta$、$\sin m\theta$ である。したがって、スペクトルは $0, 1, 1, 4, 4, 9, 9, \ldots$ である。$0 \le \lambda \le 10$ の固有値は、$0$（重複度 $1$）、$1, 4, 9$（重複度 $2$）の 7 個である)
  - Theorem 2.2-1 (スペクトル分解：連結な閉じたリーマン多様体 $(M, g)$ に対し、固有値の列 $0 = \lambda_0 < \lambda_1 \le \lambda_2 \le \cdots \to \infty$ と、対応する固有関数 $\varphi_j \in C^\infty(M)$ で、$\{\varphi_j\}$ が $L^2(M)$ の正規直交基底をなすものが存在する。さらに、次が成り立つ。 (1) 各固有値の重複度は有限で、$\lambda_0 = 0$ の固有空間は定数関数のなす 1 次元の空間である。 (2) $\{\varphi_j/\sqrt{1 + \lambda_j}\}$ は $H^1(M)$ の正規直交基底で、$u \in H^1(M)$ について、$c_j = (u, \varphi_j)_{L^2}$ とおくと、次が成り立つ。 $\int_M|\nabla u|^2 = \sum_j\lambda_jc_j^2$)
  - Proof ($H^1(M)$ の内積 $(u, v)_{H^1} = (u, v)_{L^2} + (\nabla u, \nabla v)_{L^2}$ をとる)
  - Example 2.2-2 (円周での展開と等式の確認：$S^1$ で、$f(\theta) = |\theta|$（$-\pi \le \theta \le \pi$）は連続で周期的なので、$H^1(S^1)$ に属する。フーリエ展開は $\displaystyle f = \dfrac{\pi}{2} - \dfrac{4}{\pi}\displaystyle\sum_{k \text{ 奇数}}\dfrac{\cos k\theta}{k^2}$ である。正規化した固有関数 $\cos k\theta/\sqrt{\pi}$ に関する係数は $c_k = -\dfrac{4\sqrt{\pi}}{\pi k^2}$（$k$ 奇数）で、$\lambda_kc_k^2 = k^2 \cdot \dfrac{16}{\pi k^4} = \dfrac{16}{\pi k^2}$ である。 $\displaystyle\sum_{k \text{ 奇数}}\frac{1}{k^2} = \frac{\pi^2}{8}$ より、$\displaystyle\sum_j\lambda_jc_j^2 = \frac{16}{\pi}\cdot\frac{\pi^2}{8} = 2\pi$ である。一方、$\displaystyle\int_{-\pi}^\pi|f'|^2 = 2\pi$ で、Theorem 2.2-1 (2) の等式が確かめられる。なお、$g(\theta) = \theta$（$-\pi < \theta < \pi$）は、$\pm\pi$ で値が合わず周期的でないので $H^1(S^1)$ に属さず、実際に $\sum\lambda_jc_j^2 = \sum 4\pi = \infty$ となる)

- **2. ミニマックス原理**
  - Theorem 2.2-2 (レイリー商とミニマックス原理：$u \in H^1(M)\setminus\{0\}$ に対し、レイリー商（Rayleigh quotient）を次で定める。 $R(u) = \frac{\displaystyle\int_M|\nabla u|^2\,\mathrm{vol}_g}{\displaystyle\int_Mu^2\,\mathrm{vol}_g}$ このとき、次が成り立つ。 (1) $\lambda_k = \displaystyle\min\{R(u) : u \in H^1\setminus\{0\},\ u \perp \varphi_0, \ldots, \varphi_{k-1}\}$ で、最小値は $\varphi_k$ でとられる。 (2) $\displaystyle \lambda_k = \displaystyle\min_{\dim E = k+1}\ \max_{u \in E\setminus\{0\}}R(u)$ である。ここで、$E$ は $H^1(M)$ の $(k+1)$ 次元部分空間を動く)
  - Proof ($u = \sum c_j\varphi_j$ とすると、Theorem 2.2-1 (2) により、$R(u) = \dfrac{\sum\lambda_jc_j^2}{\sum c_j^2}$ である)
  - Example 2.2-3 (球面でのレイリー商：単位球面 $S^2$ で、$z$ を高さ関数（$-1 \le z \le 1$）とする。面積要素は $dA = dz\,d\phi$（$0 \le \phi \le 2\pi$、アルキメデスの定理）で、$|\nabla z|^2 = 1 - z^2$ である。$\displaystyle\int|\nabla z|^2\,dA = 2\pi\int_{-1}^1(1 - z^2)\,dz = \frac{8\pi}{3}$、$\displaystyle\int z^2\,dA = \frac{4\pi}{3}$ なので、$R(z) = 2$ である。これは第 1 固有値 $\lambda_1 = 2$ で、$z$ はその固有関数である（Example 1.2-5）。次に、$u = z^2 - \tfrac13$（定数関数と直交する）をとる。$|\nabla u|^2 = 4z^2(1 - z^2)$ で、$\displaystyle\int|\nabla u|^2\,dA = 2\pi\int_{-1}^14z^2(1 - z^2)\,dz = \frac{32\pi}{15}$、$\displaystyle\int u^2\,dA = 2\pi\int_{-1}^1\Bigl(z^2 - \frac13\Bigr)^2\,dz = \frac{16\pi}{45}$ で、$R(u) = 6$ である。これは、$l = 2$ の固有値 $l(l+1) = 6$ に等しく、$u$ は $l = 2$ の球面調和関数（Proposition 2.2-2 の $H_2$ の元）である)

- **3. 平坦トーラスと球面のスペクトル**
  - Proposition 2.2-1 (平坦トーラスのスペクトル：$T^n = \mathbb{R}^n/(2\pi\mathbb{Z})^n$（平坦計量）の固有値は、$|m|^2$（$m \in \mathbb{Z}^n$）で、固有関数は $e^{im\cdot x}$ である。固有値 $\lambda$ の重複度は、$|m|^2 = \lambda$ を満たす $m \in \mathbb{Z}^n$ の個数である)
  - Proof ($\Delta e^{im\cdot x} = -|m|^2e^{im\cdot x}$ なので、$e^{im\cdot x}$ は固有値 $|m|^2$ の固有関数である。これらは、$L^2(T^n)$ の完全直交系をなす（3-4 フーリエ解析のフーリエ級数の完全性）)
  - Example 2.2-4 (正方形トーラスの固有値：$T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2$ では、$\lambda = m_1^2 + m_2^2$ である。小さい値から、$\lambda = 0$（重複度 $1$）、$1$（$(\pm1, 0), (0, \pm1)$ の $4$）、$2$（$(\pm1, \pm1)$ の $4$）、$4$（$(\pm2, 0), (0, \pm2)$ の $4$）、$5$（$(\pm1, \pm2), (\pm2, \pm1)$ の $8$）、$8$（$4$）、$9$（$4$）、$10$（$8$）である。したがって、$\lambda_1 = \lambda_2 = \lambda_3 = \lambda_4 = 1$ で、$\lambda_5 = \cdots = \lambda_8 = 2$ である。長方形トーラス $\mathbb{R}/2\pi\mathbb{Z} \times \mathbb{R}/2\pi b\mathbb{Z}$（$b > 1$）では、固有値は $m_1^2 + m_2^2/b^2$ で、$\lambda_1 = 1/b^2$ となる。細長いトーラスほど、第 1 固有値が小さい)
  - Lemma 2.2-1 (斉次多項式の調和分解：$l \ge 2$ に対し、次の直和分解が成り立つ。 $\mathcal{P}_l = \mathcal{H}_l \oplus |x|^2\mathcal{P}_{l-2}$ 特に、$\dim\mathcal{H}_l = \dbinom{n+l}{l} - \dbinom{n+l-2}{l-2}$ で、$\mathcal{P}_l = \mathcal{H}_l \oplus |x|^2\mathcal{H}_{l-2} \oplus |x|^4\mathcal{H}_{l-4} \oplus \cdots$ である)
  - Proof ($\mathcal{P}_l$ に、フィッシャー内積 $\langle P, Q\rangle = P(\partial)Q$（定数になる）を入れる)
  - Proposition 2.2-2 (球面のスペクトル：単位球面 $S^n \subset \mathbb{R}^{n+1}$ の固有値は、$l(l + n - 1)$（$l = 0, 1, 2, \ldots$）で、固有空間は、$\mathcal{H}_l$ の元の $S^n$ への制限全体、重複度は $\dim\mathcal{H}_l$ である)
  - Proof ($P \in \mathcal{H}_l$ とする。$\mathbb{R}^{n+1}$ のラプラシアンを極座標で書くと、$\Delta_{\mathbb{R}^{n+1}} = \partial_r^2 + \dfrac{n}{r}\partial_r + \dfrac{1}{r^2}\Delta_{S^n}$ である)
  - Example 2.2-5 ($S^2$ と $S^3$ の固有値：$S^2$（$n = 2$）では、$\lambda = l(l+1)$ で、重複度は $\dim\mathcal{H}_l = \binom{l+2}{2} - \binom{l}{2} = 2l + 1$ である。固有値は $0$（$1$ 個）、$2$（$3$ 個）、$6$（$5$ 個）、$12$（$7$ 個）、$\ldots$ で、$l = 1$ の固有関数は $x, y, z$ である。 $S^3$（$n = 3$）では、$\lambda = l(l+2)$ で、重複度は $\binom{l+3}{3} - \binom{l+1}{3}$ である。$l = 1$ で $4$、$l = 2$ で $10 - 1 = 9$、$l = 3$ で $20 - 4 = 16$ で、一般に $(l+1)^2$ である。固有値は $0, 3, 8, 15, \ldots$ である)

- **4. 固有関数の評価**
  - Proposition 2.2-3 (固有関数の上界：整数 $s > n/4$ に対し、定数 $C_s > 0$ が存在して、$L^2$ ノルムが $1$ の固有関数 $\varphi$（固有値 $\lambda$）について、次が成り立つ。 $\|\varphi\|_{C^0(M)} \le C_s(1 + \lambda)^s$)
  - Proof (まず、$\|\varphi\|_{H^{2s}} \le C(1 + \lambda)^s$ を示す)
  - Example 2.2-6 (球面の帯状調和関数：$S^2$ で、北極に関して回転対称な $l$ 次の固有関数（帯状調和関数）は、ルジャンドル多項式 $P_l$ を使って $P_l(\cos\theta)$ と書ける。これを $L^2$ ノルムが $1$ になるように規格化すると、北極での値は $\sqrt{(2l+1)/(4\pi)}$ で、これが最大である。$\lambda = l(l+1)$ なので、$\|\varphi\|_{C^0} \approx \sqrt{l/(2\pi)} \approx \lambda^{1/4}/\sqrt{2\pi}$ である。 Proposition 2.2-3 の上界は $s > 1/2$、つまり $s = 1$ では $\lambda$ の 1 乗で、この例の $\lambda^{1/4}$ より弱い。つまり、上界は最良ではないが、固有値の多項式で評価できることが、次の節の級数の収束には十分である)
  - Remark (スペクトルから幾何が聞こえるか：「太鼓の形を音から聞き分けられるか」（カッツ、1966）という問いに対し、スペクトルが同じで等長でない 2 つのリーマン多様体の例があります)

### §2.3 熱方程式と熱核
**内容:** 熱核の存在と滑らかさ、小さい時間での漸近展開、熱トレースとワイルの漸近公式

- **1. 熱核**
  - Definition 2.3-1 (熱作用素と熱核：$f \in L^2(M)$ の固有関数展開を $f = \sum c_j\varphi_j$ とする。$t > 0$ に対し、熱作用素（heat operator）を、次で定める。 $e^{t\Delta}f = \sum_{j=0}^\infty e^{-t\lambda_j}c_j\varphi_j$ また、次で定まる $p_t(x, y)$ を熱核（heat kernel）という。 $p_t(x, y) = \sum_{j=0}^\infty e^{-t\lambda_j}\varphi_j(x)\varphi_j(y)$)
  - Example 2.3-1 (円周の熱核：$S^1 = \mathbb{R}/2\pi\mathbb{Z}$ では、正規化した固有関数は、$e^{im\theta}/\sqrt{2\pi}$（$m \in \mathbb{Z}$）で、固有値は $m^2$ である。熱核は、次になる。 $p_t(\theta, \theta') = \frac{1}{2\pi}\sum_{m \in \mathbb{Z}}e^{-m^2t}e^{im(\theta - \theta')}$ 対角線上では、$\displaystyle p_t(\theta, \theta) = \dfrac{1}{2\pi}\displaystyle\sum_me^{-m^2t}$ である。$t = 0.1$ では、$\displaystyle\sum_me^{-0.1m^2} = 5.6050$ で、$\sqrt{\pi/0.1} = 5.6050$ と一致する（ポアソンの和公式による。小さい $t$ では $\sqrt{\pi/t}$ が、誤差は $e^{-\pi^2/t}$ 程度である）。したがって、$p_{0.1}(\theta, \theta) = \dfrac{1}{2\pi}\sqrt{\dfrac{\pi}{0.1}} = \dfrac{1}{\sqrt{4\pi \cdot 0.1}}$ となり、実数直線の熱核の対角線上の値 $(4\pi t)^{-1/2}$ に一致する)
  - Lemma 2.3-1 (楕円型評価：整数 $s \ge 1$ に対し、定数 $C_s$ が存在して、$u \in C^\infty(M)$ について、次が成り立つ。 $\|u\|_{H^{2s}} \le C_s\|(1 - \Delta)^su\|_{L^2}$)
  - Proof ($s = 1$ のとき: 1 の分割と座標近傍で、Proposition 2.2-3 の証明と同様に、5-2 偏微分方程式の Theorem 2.3-1 を適用すると、$\|u\|_{H^2} \le C(\|\Delta u\|_{L^2} + \|u\|_{H^1})$ である)
  - Theorem 2.3-1 (熱核の性質：連結な閉リーマン多様体 $(M, g)$ について、次が成り立つ。 (1) 級数 $p_t(x, y)$ は、$(0, \infty) \times M \times M$ 上で、すべての導関数とともに絶対かつ一様（$t$ は閉区間上で）に収束し、$p_t(x, y) = p_t(y, x)$ は滑らかである。 (2) $(\partial_t - \Delta_x)p_t(x, y) = 0$ で、$f \in L^2$ に対し、$\displaystyle u(t, x) = \displaystyle\int_Mp_t(x, y)f(y)\,dy = e^{t\Delta}f$ は熱方程式 $\partial_tu = \Delta u$ を満たし、$t \to 0^+$ で $L^2$ の意味で $f$ に収束する。 (3) $\displaystyle p_{t+s}(x, y) = \displaystyle\int_Mp_t(x, z)p_s(z, y)\,dz$（半群性）。 (4) $p_t(x, y) \ge 0$ で、$\displaystyle\int_Mp_t(x, y)\,dy = 1$ である)
  - Proof ((1) $f \in L^2$ とする。Lemma 2.3-1 と、ソボレフの埋め込み定理（$2s > n/2$ の整数 $s$ をとる）により、次が成り立つ)
  - Example 2.3-2 (平坦トーラスの熱核：$T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2$ の熱核は、円周の熱核の積になる。 $p_t(x, y) = \frac{1}{4\pi^2}\sum_{m \in \mathbb{Z}^2}e^{-|m|^2t}e^{im\cdot(x - y)}$ 対角線上で、$t = 0.05$ とすると、$\displaystyle\sum_{m \in \mathbb{Z}^2}e^{-0.05|m|^2} = 62.8319$ で、これは $4\pi^2/(4\pi \cdot 0.05) = 62.8319$ に一致する（小数点以下 4 桁まで）。この値は、$\mathbb{R}^2$ の熱核の対角線上の値 $(4\pi t)^{-1}$ を、面積 $4\pi^2$ に掛けたものである。一般の $m$ では、ポアソンの和公式により、トーラスの熱核は、$\mathbb{R}^2$ の熱核を格子 $2\pi\mathbb{Z}^2$ で足し合わせたものになる)

- **2. 小さい時間での熱核の漸近展開**
  - Theorem 2.3-2 (ミナクシサンダラム＝プレイジェルの展開：連結な閉リーマン多様体 $(M, g)$ の熱核の対角線上の値は、$t \to 0^+$ で、任意の整数 $k \ge 0$ に対し、次の漸近展開をもつ。 $p_t(x, x) = (4\pi t)^{-n/2}\Bigl(a_0(x) + a_1(x)t + \cdots + a_k(x)t^k + O(t^{k+1})\Bigr)$ ここで、$a_j(x)$ は、$x$ における計量とその微分だけで決まる局所不変量で、$a_0 = 1$、$a_1 = \dfrac{\mathrm{scal}(x)}{6}$ である。$O(t^{k+1})$ は $x$ について一様である)
  - Proof (概略を述べる)
  - Example 2.3-3 ($S^2$ の熱核の展開：単位球面 $S^2$ は、等質（どの点も同等）なので、$p_t(x, x)$ は $x$ によらず、$\displaystyle\int_{S^2}p_t(x, x)\,dx = \sum_je^{-t\lambda_j}$ から、$\displaystyle p_t(x, x) = \dfrac{1}{4\pi}\displaystyle\sum_{l \ge 0}(2l+1)e^{-l(l+1)t}$ である。数値計算で、$t = 0.05$ のとき、和は $20.33670$、$t = 0.02$ のとき $50.33467$ である。 $\sum_{l \ge 0}(2l+1)e^{-l(l+1)t} = \frac{1}{t} + \frac{1}{3} + \frac{t}{15} + \frac{4t^2}{315} + \cdots$ 右辺は、$t = 0.05$ で $20.33670$、$t = 0.02$ で $50.33467$ で、左辺と 7 桁まで一致する。したがって、$p_t(x, x) = (4\pi t)^{-1}\Bigl(1 + \dfrac{t}{3} + \dfrac{t^2}{15} + \cdots\Bigr)$ で、$a_1 = 1/3$ である。$S^2$ のスカラー曲率は $2$ なので、$\mathrm{scal}/6 = 1/3$ で、Theorem 2.3-2 の $a_1$ と一致する)
  - Example 2.3-4 (平坦トーラスの熱トレース：$T^n = (\mathbb{R}/2\pi\mathbb{Z})^n$ では、$\displaystyle\sum_{m \in \mathbb{Z}^n}e^{-t|m|^2} = \Bigl(\sum_{k \in \mathbb{Z}}e^{-tk^2}\Bigr)^n$ で、円周の場合の等式 $\displaystyle\sum_ke^{-tk^2} = \sqrt{\pi/t}\,(1 + O(e^{-\pi^2/t}))$ により、$\displaystyle\sum_je^{-t\lambda_j} = (\pi/t)^{n/2}(1 + O(e^{-\pi^2/t}))$ である。$\mathrm{vol}(T^n)(4\pi t)^{-n/2} = (2\pi)^n(4\pi t)^{-n/2} = (\pi/t)^{n/2}$ に一致し、$a_j = 0$（$j \ge 1$）である)
  - Corollary 2.3-1 (スペクトルから決まる量：熱トレースは、$t \to 0^+$ で、次の漸近展開をもつ。 $\sum_je^{-t\lambda_j} = (4\pi t)^{-n/2}\Bigl(\mathrm{vol}(M) + \frac{t}{6}\int_M\mathrm{scal}\,\mathrm{vol}_g + O(t^2)\Bigr)$ したがって、スペクトルから、次元 $n$、体積 $\mathrm{vol}(M)$、全スカラー曲率 $\displaystyle\int_M\mathrm{scal}$ が決まる)
  - Proof (Theorem 2.3-2 を $M$ 上で積分すると、$\displaystyle\int_Mp_t(x, x)\,dx = \sum_je^{-t\lambda_j}$（固有関数の正規直交性による）から、展開を得る)
  - Example 2.3-5 (曲面のオイラー標数：$n = 2$ では、$\mathrm{scal} = 2K$（$K$ はガウス曲率）で、ガウス＝ボンネの定理から、$\displaystyle\int_MK = 2\pi\chi(M)$ である。したがって、$\dfrac{1}{6}\displaystyle\int\mathrm{scal} = \dfrac{1}{3}\cdot2\pi\chi(M) = \dfrac{2\pi\chi(M)}{3}$ で、熱トレースの展開から、次を得る。 $\sum_je^{-t\lambda_j} = \frac{\mathrm{area}(M)}{4\pi t} + \frac{\chi(M)}{6} + O(t)$ $S^2$ では、$\chi = 2$ で、定数項は $1/3$（Example 2.3-3）である。トーラスでは、$\chi = 0$ で、定数項は $0$ である。したがって、スペクトルから、閉曲面の位相（向きのつく場合はオイラー標数）が決まる)

- **3. ワイルの漸近公式**
  - Lemma 2.3-2 (カラマタのタウバー型定理：$N: [0, \infty) \to [0, \infty)$ は、右連続で単調非減少な階段関数で、$\displaystyle\int_0^\infty e^{-t\lambda}dN(\lambda) < \infty$（$t > 0$）とする。ある $a > 0$、$A > 0$ について、次が成り立つとする。 $\int_0^\infty e^{-t\lambda}dN(\lambda) \sim At^{-a} \quad (t \to 0^+)$ このとき、次が成り立つ。 $N(\lambda) \sim \frac{A}{\Gamma(a+1)}\lambda^a \quad (\lambda \to \infty)$)
  - Proof ($F_t(x) = t^aN(x/t)$ とおき、$\nu$ を、分布関数 $x^a/\Gamma(a+1)$ をもつ $[0, \infty)$ 上の測度とする（$\nu$ は原子をもたない）)
  - Theorem 2.3-3 (ワイルの法則：連結な閉リーマン多様体 $(M, g)$ について、$\lambda \to \infty$ のとき、次が成り立つ。 $N(\lambda) \sim \frac{\omega_n\,\mathrm{vol}(M)}{(2\pi)^n}\lambda^{n/2}$ ここで、$\omega_n = \dfrac{\pi^{n/2}}{\Gamma(n/2 + 1)}$ は $\mathbb{R}^n$ の単位球の体積である)
  - Proof (Corollary 2.3-1 により、熱トレースは $\sim \dfrac{\mathrm{vol}(M)}{(4\pi)^{n/2}}t^{-n/2}$ である)
  - Example 2.3-6 (平坦トーラスと球面のワイルの法則：$T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2$ では、$N(\lambda) = \#\{m \in \mathbb{Z}^2 : |m|^2 \le \lambda\}$ は、半径 $\sqrt{\lambda}$ の円内の格子点の個数で、ガウスの円問題により、$\sim \pi\lambda$ である。ワイルの法則では、$\omega_2 = \pi$、$\mathrm{vol} = 4\pi^2$ から、$\dfrac{\pi \cdot 4\pi^2}{(2\pi)^2}\lambda = \pi\lambda$ で一致する。$\lambda = 100$ のとき、$N(100) = 317$ で、$\pi \cdot 100 = 314.2$ である。 $S^2$ では、$\displaystyle N(\lambda) = \displaystyle\sum_{l(l+1) \le \lambda}(2l+1) = (L+1)^2$（$L(L+1) \le \lambda < (L+1)(L+2)$）である。$N(2) = 4$、$N(6) = 9$、$N(12) = 16$、$N(20) = 25$、$N(30) = 36$ で、ワイルの法則では、$\omega_2 = \pi$、$\mathrm{vol} = 4\pi$ から、$\dfrac{\pi \cdot 4\pi}{4\pi^2}\lambda = \lambda$ で、$N(30) = 36$ と $30$ はほぼ一致する)
  - Corollary 2.3-2 (固有値の増大度：$k \to \infty$ のとき、$\lambda_k$ の増大度は、次の式で与えられる。 $\lambda_k \sim 4\pi^2\Bigl(\frac{k}{\omega_n\,\mathrm{vol}(M)}\Bigr)^{2/n}$)
  - Proof ($N(\lambda_k) \ge k+1$（$\lambda_0, \ldots, \lambda_k$ を数える）と、$N(\lambda_k^-) \le k$ から、$N(\lambda_k) \sim k$（$k \to \infty$、重複度の和の幅は $o(k)$）で、Theorem 2.3-3 を $\lambda_k$ について解けばよい)
  - Example 2.3-7 (トーラスでの固有値の増大度：$T^2$ では、$\omega_2\mathrm{vol} = \pi \cdot 4\pi^2 = 4\pi^3$ で、$\lambda_k \sim 4\pi^2 \cdot k/(4\pi^3) = k/\pi$ である。Example 2.2-4 の固有値の列から、$N(10) = 37$（$\lambda \le 10$ の固有値は $1 + 4 + 4 + 4 + 8 + 4 + 4 + 8 = 37$ 個）で、$\lambda_{36} = 10$ に対し、$k/\pi = 36/\pi = 11.5$ で、大きさの程度が合っている)
  - Remark (ワイルの法則の精密化と熱不変量：ワイルの法則の誤差項は、ヘルマンダー（1968）により、$N(\lambda) = \dfrac{\omega_n\mathrm{vol}}{(2\pi)^n}\lambda^{n/2} + O(\lambda^{(n-1)/2})$ と評価されます)

### §2.4 固有値の比較定理
**内容:** チーガーの不等式とリヒネロヴィッツの不等式、ファーバー＝クランの定理の紹介

- **1. チーガーの不等式**
  - Definition 2.4-1 (チーガー定数：$M$ を、滑らかな境界 $\Sigma$ をもつ開集合 $\Omega$ と、その補集合 $M \setminus \overline{\Omega}$ に分ける、閉じた超曲面 $\Sigma = \partial\Omega$ をすべて考え、チーガー定数（Cheeger constant）を、次で定める。 $h(M) = \inf_{\Omega}\frac{\mathrm{Area}(\partial\Omega)}{\min\{\mathrm{vol}(\Omega),\ \mathrm{vol}(M \setminus \Omega)\}}$ ここで、$\mathrm{Area}$ は $(n-1)$ 次元の面積（$n = 1$ では点の個数）である)
  - Example 2.4-1 (円周のチーガー定数：$S^1 = \mathbb{R}/2\pi\mathbb{Z}$ では、$\Omega$ は、開区間（長さ $\ell$）の和集合で、境界は点の集まりである。区間 1 つの場合、境界は 2 点で、$\min\{\mathrm{vol}\} = \min\{\ell, 2\pi - \ell\}$ なので、比は $\dfrac{2}{\min\{\ell, 2\pi - \ell\}} \ge \dfrac{2}{\pi}$ で、$\ell = \pi$ のとき等号である。区間が複数のとき、境界の点の個数は増え、体積の比は同じか悪くなる。したがって、$h(S^1) = \dfrac{2}{\pi}$ である)
  - Lemma 2.4-1 (余面積公式：滑らかな関数 $F: M \to \mathbb{R}$ と、連続関数 $g: M \to \mathbb{R}$ に対し、次が成り立つ。 $\int_Mg|\nabla F|\,\mathrm{vol}_g = \int_{-\infty}^\infty\Bigl(\int_{F^{-1}(t)}g\,d\sigma\Bigr)dt$ ここで、右辺の内側の積分は、$t$ が $F$ の正則値のとき、等位面 $F^{-1}(t)$ 上の $(n-1)$ 次元面積要素 $d\sigma$ による積分で、正則値でない $t$ では $0$ とみなす（サードの定理により、そのような $t$ の集合は測度 $0$ である）)
  - Proof ($\{|\nabla F| = 0\}$ では、左辺の被積分関数が $0$ なので、$U = \{|\nabla F| \ne 0\}$ で考えればよい。右辺のうち、$F$ の臨界値 $t$ の等位面は、サードの定理により、$t$ の測度 $0$ の集合にしか現れない)
  - Lemma 2.4-2 ($L^1$ 型の不等式：滑らかな関数 $f \ge 0$ が、$\mathrm{vol}\{f > 0\} \le \tfrac12\mathrm{vol}(M)$ を満たすとき、次が成り立つ。 $\int_M|\nabla f|\,\mathrm{vol}_g \ge h(M)\int_Mf\,\mathrm{vol}_g$)
  - Proof (余面積公式（Lemma 2.4-1、$g = 1$）により、$\displaystyle\int_M|\nabla f| = \int_0^\infty\mathrm{Area}(f^{-1}(t))\,dt$ である)
  - Theorem 2.4-1 (チーガーの不等式：連結な閉リーマン多様体 $(M, g)$ について、次が成り立つ。 $\lambda_1 \ge \frac{h(M)^2}{4}$)
  - Proof ($u$ を、$\lambda_1$ の固有関数とし、$m$ を $u$ の中央値（$\mathrm{vol}\{u > m\} \le \tfrac12\mathrm{vol}(M)$ かつ $\mathrm{vol}\{u < m\} \le \tfrac12\mathrm{vol}(M)$ となる数）、$v = u - m$ とおく)
  - Example 2.4-2 (ダンベル型の多様体：半径 $1$ の球面 2 枚から、北極の周りの小さな円板（半径 $\varepsilon$）を取り除き、長さ $1$、半径 $\varepsilon$ の円筒でつないだ曲面 $M_\varepsilon$ を考える。2 つの球面（それぞれ面積 $\approx 4\pi$）の間の円筒の断面で切ると、$\mathrm{Area}(\partial\Omega) = 2\pi\varepsilon$ で、$\mathrm{vol}(\Omega) \approx 4\pi$ なので、$h(M_\varepsilon) \le \dfrac{2\pi\varepsilon}{4\pi} = \dfrac{\varepsilon}{2}$ である。したがって、Theorem 2.4-1 の下界 $h^2/4$ は、$\varepsilon \to 0$ で $0$ に近づく（下界の評価としては、$h^2/4 \le \varepsilon^2/16$）。実際の $\lambda_1$ も、小さいことを、試験関数 $u$ で示す。$u = 1$（球面 1 上）、$u = -1$（球面 2 上）で、円筒上では線形に補間する（勾配の大きさ $2$）。対称性から $\displaystyle\int u = 0$ で、$\displaystyle\int|\nabla u|^2 = 4 \cdot 2\pi\varepsilon \cdot 1 = 8\pi\varepsilon$、$\displaystyle\int u^2 \ge 8\pi - O(\varepsilon)$ である。したがって、レイリー商は $R(u) \le \dfrac{8\pi\varepsilon}{8\pi - O(\varepsilon)} \approx \varepsilon$ で、ミニマックス原理（Theorem 2.2-2）により、$\lambda_1 \le R(u) \approx \varepsilon$ である。つまり、首を細くすると、$\lambda_1$ はいくらでも小さくなる)

- **2. リヒネロヴィッツの不等式とオバタの定理**
  - Theorem 2.4-2 (リヒネロヴィッツの不等式：連結な閉リーマン多様体 $(M, g)$ の次元を $n \ge 2$ とし、定数 $k > 0$ に対して、リッチ曲率が $\mathrm{Ric} \ge (n-1)k\,g$ を満たすとする。このとき、次が成り立つ。 $\lambda_1 \ge nk$)
  - Proof ($u$ を、$\lambda_1$ の固有関数（$-\Delta u = \lambda_1u$）とし、$\omega = du$ とおく)
  - Example 2.4-3 (球面での等号：単位球面 $S^n$ は、$\mathrm{Ric} = (n-1)g$ なので、$k = 1$ で、Theorem 2.4-2 の下界は $n$ である。一方、Proposition 2.2-2 により、$S^n$ の第 1 固有値は $l = 1$ の $1 \cdot (1 + n - 1) = n$ で、等号が成り立つ。実射影平面 $\mathbb{RP}^2$（$S^2$ の対蹠点を同一視したもの）は、$\mathrm{Ric} = g$（$k = 1$、$n = 2$）で、下界は $2$ である。$\mathbb{RP}^2$ の固有関数は、$S^2$ の固有関数のうち、偶関数（$u(-x) = u(x)$）のものなので、$l$ が偶数のものだけが残り、$\lambda_1 = 2 \cdot 3 = 6 > 2$ で、下界は達成されない)
  - Theorem 2.4-3 (オバタの定理：連結な閉リーマン多様体 $(M, g)$ の次元を $n \ge 2$ とし、$\mathrm{Ric} \ge (n-1)k\,g$（$k > 0$）を満たすとする。$\lambda_1 = nk$ ならば、$(M, g)$ は、半径 $1/\sqrt{k}$ の球面 $S^n(1/\sqrt{k})$ に等長である)
  - Proof (概略を述べる。$\lambda_1 = nk$ の固有関数を $u$ とする)

- **3. ファーバー＝クランの定理**
  - Theorem 2.4-4 (ファーバー＝クランの定理：$\Omega \subset \mathbb{R}^n$ を、滑らかな境界をもつ有界領域とし、$\Omega^*$ を、$\Omega$ と同じ体積をもつ球とする。ディリクレ問題の最小固有値 $\lambda_1^D$ について、次が成り立つ。 $\lambda_1^D(\Omega) \ge \lambda_1^D(\Omega^*)$ 等号は、$\Omega$ が球のときに限って成り立つ)
  - Proof (概略を述べる。$u$ を、$\Omega$ の第 1 固有関数（正）とし、$u^*$ を、$u$ のシュワルツ対称化（各等位集合 $\{u > t\}$ を、同じ体積の同心球 $\{u^* > t\}$ に置き換えたもの）とする。$u^*$ は $\Omega^*$ 上の関数で、$\Omega^*$ の境界で $0$ である)
  - Example 2.4-4 (正方形と円板の比較：一辺 $a$ の正方形 $\Omega = [0, a]^2$ の最小ディリクレ固有値は $\lambda_1^D = 2\pi^2/a^2 = 19.739/a^2$ である。同じ面積の円板は、半径 $r = a/\sqrt{\pi}$ で、最小ディリクレ固有値は $j_{0,1}^2/r^2$ である（$j_{0,1} = 2.4048$ は、ベッセル関数 $J_0$ の最初の零点）。$j_{0,1}^2 = 5.7832$ なので、$\lambda_1^D(\Omega^*) = 5.7832\pi/a^2 = 18.168/a^2$ で、$18.168 < 19.739$ である。したがって、正方形の固有値は、同じ面積の円板より約 $8.6\%$ 大きく、Theorem 2.4-4 と整合する)
  - Remark (チーガーの不等式の逆向きとスペクトルギャップ：チーガーの不等式は、固有値を下から評価しますが、曲率の仮定なしには、$h$ による上からの評価はできません)

---

## Chapter 3: 極小曲面と幾何学的測度論
**テーマ:** 面積汎関数の臨界点としての極小曲面と、その存在問題

### §3.1 面積汎関数と第一変分公式
**内容:** グラフの面積汎関数と極小曲面方程式、境界項をもつ第一変分公式、単調性公式

- **1. グラフの面積汎関数と極小曲面方程式**
  - Definition 3.1-1 (グラフの面積汎関数：$\Omega \subset \mathbb{R}^n$ を、滑らかな境界をもつ有界領域とし、$u \in C^1(\overline{\Omega})$ とする。$u$ のグラフ $\Sigma_u = \{(x, u(x)) : x \in \Omega\} \subset \mathbb{R}^{n+1}$ の面積を、次で定め、面積汎関数（area functional）という。 $\mathcal{A}(u) = \int_\Omega\sqrt{1 + |\nabla u|^2}\,dx$)
  - Example 3.1-1 (放物面の面積：$\Omega = \{x \in \mathbb{R}^2 : |x| < 1\}$ 上で、$u(x) = |x|^2/2$ とする。$|\nabla u| = |x| = r$ なので、極座標で、次のようになる。 $\mathcal{A}(u) = \int_0^{2\pi}\int_0^1\sqrt{1 + r^2}\,r\,dr\,d\theta = \frac{2\pi}{3}\bigl(2\sqrt{2} - 1\bigr) \approx 3.8294$ 同じ領域上の、平らな $u \equiv 0$ の面積は $\pi \approx 3.1416$ で、放物面の方が大きい)
  - Proposition 3.1-1 (面積汎関数のオイラー＝ラグランジュ方程式：$u \in C^2(\overline{\Omega})$ と $\varphi \in C_c^\infty(\Omega)$ に対し、次が成り立つ。 $\frac{d}{ds}\Big|_{s=0}\mathcal{A}(u + s\varphi) = -\int_\Omega\varphi\,\mathrm{div}\Bigl(\frac{\nabla u}{\sqrt{1 + |\nabla u|^2}}\Bigr)dx$ したがって、$u$ が、境界の値を固定した変分に関して、$\mathcal{A}$ の臨界点であることは、次の極小曲面方程式（minimal surface equation）と同値である。 $\mathrm{div}\Bigl(\frac{\nabla u}{\sqrt{1 + |\nabla u|^2}}\Bigr) = 0$ さらに、グラフの平均曲率ベクトルを $\vec{H}$ とすると、上向き単位法ベクトル $\nu = (-\nabla u, 1)/\sqrt{1 + |\nabla u|^2}$ について、$n\vec{H} = \mathrm{div}(\nabla u/\sqrt{1 + |\nabla u|^2})\,\nu$ が成り立つ)
  - Proof ($W = \sqrt{1 + |\nabla u|^2}$ とおく)
  - Example 3.1-2 (平面とらせん面：$u(x, y) = ax + by + c$ は、$\nabla u$ が定数なので、極小曲面方程式を満たす（平面）。次に、$u(x, y) = \arctan(y/x)$（$x > 0$）を考える。$r = \sqrt{x^2 + y^2}$ とすると、$u_x = -y/r^2$、$u_y = x/r^2$ で、$|\nabla u|^2 = 1/r^2$、$W = \sqrt{r^2 + 1}/r$ である。$\dfrac{1}{r^2W} = \dfrac{1}{r\sqrt{r^2 + 1}} =: \psi(r)$ とおくと、$\nabla u/W = (-y\psi, x\psi)$ で、次の計算ができる。 $\mathrm{div}(\nabla u/W) = \partial_x(-y\psi) + \partial_y(x\psi) = -y\psi'\frac{x}{r} + x\psi'\frac{y}{r} = 0$ したがって、$u$ は極小曲面方程式を満たし、グラフは、らせん面の一部（$z = \arctan(y/x)$、すなわち $x\sin z = y\cos z$）である)

- **2. 境界項をもつ第一変分公式**
  - Theorem 3.1-1 (境界項をもつ第一変分公式：$\Sigma^k \subset \mathbb{R}^N$ を、コンパクトな部分多様体（境界つき）とし、$X$ を $\mathbb{R}^N$ 上の滑らかなベクトル場で、流れ $\Phi_s$ をもつものとする。次が成り立つ。 $\frac{d}{ds}\Big|_{s=0}\mathrm{Area}(\Phi_s(\Sigma)) = -k\int_\Sigma\langle\vec{H}, X\rangle\,dA + \int_{\partial\Sigma}\langle X, \eta\rangle\,d\sigma$)
  - Proof ($\Phi_s$ による面積の変化は、$\displaystyle\frac{d}{ds}\Big|_{s=0}\mathrm{Area}(\Phi_s(\Sigma)) = \int_\Sigma\mathrm{div}_\Sigma X\,dA$ である（$\displaystyle \mathrm{div}_\Sigma X = \sum_{i=1}^k\langle\nabla_{e_i}X, e_i\rangle$ は、$\Sigma$ の接空間の正規直交基底 $e_i$ をとったときの、接空間への発散)
  - Example 3.1-3 (円板と半球面の第一変分：$\Sigma$ を、$\mathbb{R}^2$ の単位円板（$k = 2$、$N = 2$）とし、$X(x) = x$（原点からの拡大）とする。$\Sigma$ は平らなので、$\vec{H} = 0$ で、$\partial\Sigma$（単位円周）上で $\eta = x$、$\langle X, \eta\rangle = 1$、円周の長さ $2\pi$ なので、公式の右辺は $2\pi$ である。一方、拡大 $\Phi_s(x) = (1 + s)x$ で面積は $\pi(1 + s)^2$ なので、$s$ について微分して、$s = 0$ で $2\pi$ となり、一致する。次に、$\Sigma$ を、単位球面 $S^2$ の上半球面（$k = 2$）とし、$X = e_3$（平行移動）とする。$\vec{H} = -x$（中心向き）なので、$-k\displaystyle\int\langle\vec{H}, X\rangle dA = 2\int z\,dA = 2\pi$（$\displaystyle \int_{\text{上半球}}z\,dA = 2\pi\int_0^{\pi/2}\cos\phi\sin\phi\,d\phi = \pi$）である。境界は赤道で、$\eta = -e_3$（半球の外向き）、$\langle X, \eta\rangle = -1$、長さ $2\pi$ なので、境界項は $-2\pi$ である。足すと、$0$ で、平行移動で面積が変わらないことと整合する)
  - Corollary 3.1-1 (極小曲面の第一変分：$\Sigma$ が極小曲面（$\vec{H} = 0$）ならば、次が成り立つ。 $\frac{d}{ds}\Big|_{s=0}\mathrm{Area}(\Phi_s(\Sigma)) = \int_{\partial\Sigma}\langle X, \eta\rangle\,d\sigma$ 特に、$X$ が $\partial\Sigma$ 上で $0$ ならば、面積の第一変分は $0$ である)
  - Proof (Theorem 3.1-1 で $\vec{H} = 0$ とおくだけである)

- **3. 単調性公式**
  - Theorem 3.1-2 (単調性公式：$\Sigma^k \subset \mathbb{R}^N$ を、極小曲面とし、$p \in \mathbb{R}^N$、$R > 0$ とする。$\overline{B_R(p)} \cap \Sigma$ がコンパクトで、$\partial\Sigma \cap B_R(p) = \emptyset$ ならば、次の関数は、$0 < r < R$ で単調非減少である。 $r \mapsto \frac{\mathrm{Area}(\Sigma \cap B_r(p))}{r^k}$)
  - Proof ($p = 0$ としてよい。$\rho = |x|$ とおき、$\Sigma$ 上の勾配を $\nabla^\Sigma\rho = x^T/\rho$ と書く（$|\nabla^\Sigma\rho| \le 1$）)
  - Example 3.1-4 (平面とカテノイドでの単調性：平面では、$\mathrm{Area}(\Sigma \cap B_r(p)) = \pi r^2$（$p \in \Sigma$）で、比 $\mathrm{Area}/(\pi r^2) = 1$ は定数である。カテノイド $r = \cosh z$（$a = 1$）の、原点（首の中心で、曲面上の点ではない）を中心とする球 $B_R(0)$ との共通部分を考える。曲面上の点 $(\cosh z\cos\theta, \cosh z\sin\theta, z)$ は $|x|^2 = \cosh^2z + z^2$ で、面積要素は $\cosh^2z\,dz\,d\theta$ である。$\cosh^2z_R + z_R^2 = R^2$ の解を $z_R$ とすると、$\displaystyle \mathrm{Area}(\Sigma \cap B_R) = 2\pi\int_{-z_R}^{z_R}\cosh^2z\,dz = 2\pi(z_R + \sinh z_R\cosh z_R)$ である。比 $\mathrm{Area}/(\pi R^2)$ は、次の値をとる。 $R = 2:\ 1.667,\quad R = 3:\ 1.677,\quad R = 5:\ 1.753, R = 10:\ 1.875,\quad R = 20:\ 1.948$ 単調に増加し、$R \to \infty$ で $2$（上と下の 2 枚の平面にほぼ重なるので、面積が $2\pi R^2$ に近づく）に近づく)
  - Corollary 3.1-2 (面積の下界：$\Sigma^k \subset \mathbb{R}^N$ を極小曲面とし、$p \in \Sigma \setminus \partial\Sigma$ で、$B_R(p) \cap \partial\Sigma = \emptyset$ とする。このとき、$0 < r < R$ に対し、次が成り立つ。 $\mathrm{Area}(\Sigma \cap B_r(p)) \ge \omega_kr^k$ ここで、$\omega_k$ は $\mathbb{R}^k$ の単位球の体積である)
  - Proof ($\Sigma$ は $p$ で滑らかなので、$r \to 0$ で $\mathrm{Area}(\Sigma \cap B_r(p))/r^k \to \omega_k$ である（接平面で近似される）)
  - Example 3.1-5 (カテノイドの面積の下界：カテノイド $r = \cosh z$ 上の点 $p = (1, 0, 0)$（首の円周上）を中心とする球 $B_\rho(p)$ に含まれる面積を、数値積分（面積要素 $\cosh^2z\,dz\,d\theta$、$|x - p|^2 = \cosh^2z - 2\cosh z\cos\theta + 1 + z^2 < \rho^2$ の領域）で求めると、次のようになる。 $\rho = 0.25:\ 0.1979,\quad \rho = 0.5:\ 0.8092, \rho = 1:\ 3.4975,\quad \rho = 2:\ 18.281$ これらは、Corollary 3.1-2 の下界 $\pi\rho^2 = 0.1963,\ 0.7854,\ 3.1416,\ 12.566$ をそれぞれ上回る。比は $1.008,\ 1.030,\ 1.113,\ 1.455$ と単調に増えている)
  - Remark (一般の余次元と平均曲率が有界な曲面：単調性公式は、余次元によらず（$N - k$ が何でも）成り立ちます。証明では、法成分が出てこないことを使いました)

### §3.2 第二変分と安定性
**内容:** 第二変分公式、ヤコビ作用素、安定極小曲面、キャリブレーション

- **1. 第二変分公式**
  - Lemma 3.2-1 (平均曲率の変分：超曲面 $\Sigma^n \subset \mathbb{R}^{n+1}$ と、$f \in C_c^\infty(\Sigma)$ に対し、$F_s(x) = x + sf(x)\nu(x)$ とおく。$\Sigma_s = F_s(\Sigma)$ の、点 $F_s(x)$ における平均曲率を $h_s(x)$ とすると、次が成り立つ。 $\frac{d}{ds}\Big|_{s=0}h_s(x) = \Delta f(x) + |A|^2(x)f(x)$)
  - Proof ($\Sigma$ の局所座標 $(x^1, \ldots, x^n)$ をとり、$g_{ij} = \langle\partial_ix, \partial_jx\rangle$、$h_{ij} = \langle\partial_i\partial_jx, \nu\rangle$ とおく)
  - Theorem 3.2-1 (第二変分公式：$\Sigma^n \subset \mathbb{R}^{n+1}$ を、極小超曲面（$h = 0$）とし、$f \in C_c^\infty(\Sigma \setminus \partial\Sigma)$ に対し、$F_s(x) = x + sf(x)\nu(x)$ とおく。このとき、次が成り立つ。 $\frac{d^2}{ds^2}\Big|_{s=0}\mathrm{Area}(F_s(\Sigma)) = \int_\Sigma\bigl(|\nabla f|^2 - |A|^2f^2\bigr)\,dA$)
  - Proof ($A(s) = \mathrm{Area}(F_s(\Sigma))$ とおく)
  - Definition 3.2-1 (ヤコビ作用素と安定性：極小超曲面 $\Sigma$ に対し、ヤコビ作用素（Jacobi operator）を、$L = \Delta + |A|^2$ で定める。$Lw = 0$ を満たす関数 $w$ を、ヤコビ場（Jacobi field）という。また、すべての $f \in C_c^\infty(\Sigma \setminus \partial\Sigma)$ について、次が成り立つとき、$\Sigma$ は安定（stable）であるという。 $Q(f) = \int_\Sigma\bigl(|\nabla f|^2 - |A|^2f^2\bigr)\,dA \ge 0$)
  - Example 3.2-1 (平面とカテノイド：平面では $|A| = 0$ で、$Q(f) = \displaystyle\int|\nabla f|^2 \ge 0$ なので、安定である。カテノイド $r = \cosh z$ では、主曲率が $\pm1/\cosh^2z$ なので、$|A|^2 = 2/\cosh^4z$ である。計量が $\cosh^2z\,(dz^2 + d\phi^2)$ と共形的なので、$\displaystyle\int|\nabla f|^2dA = \int(f_z^2 + f_\phi^2)\,dz\,d\phi$（2 次元で、共形変換に対し $\int|\nabla f|^2$ は不変）で、$|A|^2dA = 2\,dz\,d\phi/\cosh^2z$ である。$\phi$ によらない関数 $f(z)$ では、次が成り立つ。 $Q(f) = 2\pi\int\Bigl(f'(z)^2 - \frac{2f(z)^2}{\cosh^2z}\Bigr)dz$ $f = 1/\cosh z - 1/\cosh2$（$|z| < 2$）、$f = 0$（$|z| \ge 2$）をとると、$f$ は台がコンパクトで、数値積分で $\displaystyle\int_{-2}^2\Bigl(f'^2 - \frac{2f^2}{\cosh^2z}\Bigr)dz = -0.680$ となる。したがって、$Q(f) = 2\pi\cdot(-0.680) = -4.27 < 0$ で、カテノイドは安定でない。なお、$f = 1/\cosh z$ をそのまま使うと、$\displaystyle\int_{-\infty}^\infty\frac{\sinh^2z - 2}{\cosh^4z}dz = 2 - 3\cdot\frac{4}{3} = -2$（$\int\mathrm{sech}^2 = 2$、$\int\mathrm{sech}^4 = 4/3$）で、$Q = -4\pi$ である（台はコンパクトでない）)

- **2. 安定性の判定**
  - Proposition 3.2-1 (平行移動のヤコビ場：$\Sigma^n \subset \mathbb{R}^{n+1}$ を極小超曲面とし、$e \in \mathbb{R}^{n+1}$ を定ベクトルとする。このとき、$w = \langle e, \nu\rangle$ は、ヤコビ場である。 $\Delta w + |A|^2w = 0$)
  - Proof ($\Sigma_s = \Sigma + se$（平行移動）は、すべて極小で、点 $x + se \in \Sigma_s$ での平均曲率は $0$ である)
  - Example 3.2-2 (らせん面のヤコビ場：Example 3.1-2 のらせん面 $z = \arctan(y/x)$ では、上向き単位法ベクトル $\nu = (-\nabla u, 1)/W$ の $z$ 成分 $w = \langle e_3, \nu\rangle = 1/W = r/\sqrt{r^2 + 1}$ は、$r > 0$ で正のヤコビ場である（Proposition 3.2-1 で $e = e_3$）。平面 $z = c$ では $w = 1$ である)
  - Theorem 3.2-2 (正のヤコビ場と安定性：極小超曲面 $\Sigma$ 上に、$w > 0$ で $Lw = 0$ を満たす関数 $w$ があれば、$\Sigma$ は安定である)
  - Proof ($f \in C_c^\infty(\Sigma \setminus \partial\Sigma)$ とし、$\varphi = f/w$ とおく（$w > 0$ なので滑らか）。$\nabla f = w\nabla\varphi + \varphi\nabla w$ から、次が成り立つ)
  - Corollary 3.2-1 (極小グラフの安定性：極小曲面方程式を満たす関数 $u$ のグラフは、安定である)
  - Proof (グラフの上向き単位法ベクトル $\nu = (-\nabla u, 1)/W$ に対し、$w = \langle e_{n+1}, \nu\rangle = 1/W > 0$ で、Proposition 3.2-1 により、ヤコビ場である。Theorem 3.2-2 を適用すればよい)
  - Example 3.2-3 (シェルクの曲面の安定性：$u(x, y) = \log\cos y - \log\cos x$（$|x|, |y| < \pi/2$）を考える。$u_x = \tan x$、$u_y = -\tan y$、$u_{xx} = \sec^2x$、$u_{yy} = -\sec^2y$、$u_{xy} = 0$ である。極小曲面方程式に $W^3$ を掛けた形 $(1 + u_y^2)u_{xx} - 2u_xu_yu_{xy} + (1 + u_x^2)u_{yy} = 0$ の左辺は、$\sec^2y\sec^2x - \sec^2x\sec^2y = 0$ となり、$u$ は極小曲面方程式を満たす（シェルクの曲面）。したがって、グラフは安定で、ヤコビ場は $w = 1/W = (1 + \tan^2x + \tan^2y)^{-1/2} > 0$ である)

- **3. キャリブレーション**
  - Definition 3.2-2 (キャリブレーション：$\mathbb{R}^N$ 上の閉じた $k$ 次微分形式 $\omega$（$d\omega = 0$）で、すべての $k$ 次元の向きづけられた接平面 $\xi$（単位 $k$ ベクトル）に対し、$\omega(\xi) \le 1$ となるものを、キャリブレーション（calibration）という。向きづけられた $k$ 次元部分多様体 $\Sigma$ が、$\omega|_\Sigma = dA$（$\Sigma$ の面積形式）を満たすとき、$\Sigma$ は $\omega$ に関してキャリブレートされているという)
  - Example 3.2-4 (平面のキャリブレーション：$\mathbb{R}^3$ の、$xy$ 平面 $\Sigma = \{z = 0\}$ を考える。2 次形式 $\omega = dx\wedge dy$ は閉じていて、単位 2 ベクトル $\xi$ に対し、$\omega(\xi) = \langle\xi, e_1 \wedge e_2\rangle \le 1$ である。$\Sigma$ 上では $\omega|_\Sigma = dx\wedge dy = dA$ なので、$\Sigma$ は $\omega$ に関してキャリブレートされている)
  - Theorem 3.2-3 (キャリブレートされた曲面の面積最小性：$\omega$ をキャリブレーションとし、$\Sigma$ を、$\omega$ に関してキャリブレートされた、コンパクトな $k$ 次元の向きづけられた部分多様体とする。$\Sigma'$ を、$\partial\Sigma' = \partial\Sigma$ で、$\Sigma - \Sigma'$ が、ある $(k+1)$ 次元のコンパクトな領域 $D$ の境界（$\partial D = \Sigma - \Sigma'$ の意味）となるものとする。このとき、次が成り立つ。 $\mathrm{Area}(\Sigma) \le \mathrm{Area}(\Sigma')$)
  - Proof ($\omega|_\Sigma = dA$ より、$\displaystyle \mathrm{Area}(\Sigma) = \displaystyle\int_\Sigma\omega$ である)
  - Example 3.2-5 (極小グラフのキャリブレーション：$u$ が $\Omega$ 上で極小曲面方程式を満たすとする。$\Omega \times \mathbb{R}$ 上のベクトル場 $N(x, z) = (-\nabla u(x), 1)/W(x)$ は、$z$ によらないので、$\mathrm{div}\,N = -\mathrm{div}(\nabla u/W) = 0$ である。$n$ 次形式 $\omega = \iota_N(dx^1\wedge\cdots\wedge dx^n\wedge dz)$ は、$d\omega = (\mathrm{div}\,N)\,dx^1\wedge\cdots\wedge dz = 0$ で閉じていて、単位 $n$ 平面 $\xi$ の単位法ベクトルを $\nu_\xi$ とすると、$\omega(\xi) = \langle N, \nu_\xi\rangle \le 1$ である。グラフ上では $N = \nu$ なので、$\omega|_{\Sigma_u} = dA$ で、グラフは $\omega$ に関してキャリブレートされている。たとえば、$\Omega$ を単位円板、$u \equiv 0$（平面の円板、面積 $\pi$）とし、競合する曲面 $\Sigma'$ を、同じ境界の単位円周をもつ、上半球面（面積 $2\pi$）とする。$\Sigma_u$ と $\Sigma'$ は、半球の領域 $D$ を囲むので、Theorem 3.2-3 から、$\mathrm{Area}(\Sigma_u) = \pi \le 2\pi = \mathrm{Area}(\Sigma')$ が従う。実際に、$\pi \le 2\pi$ が成り立っている)
  - Remark (指数と安定性の一般化：極小曲面 $\Sigma$ の指数とは、2 次形式 $Q$ が負になる部分空間の次元の最大値（コンパクトな台をもつ関数のなす空間で）です。安定な極小曲面は、指数が $0$ です)

### §3.3 プラトー問題
**内容:** ダグラス＝ラドの解法の概略

- **1. エネルギーと面積**
  - Definition 3.3-1 (面積とエネルギー：$X \in C^1(D, \mathbb{R}^N)$ に対し、面積（area）とエネルギー（energy、ディリクレ積分）を、次で定める。 $A(X) = \int_D|X_u \wedge X_v|\,du\,dv E(X) = \frac{1}{2}\int_D\bigl(|X_u|^2 + |X_v|^2\bigr)\,du\,dv$ ここで、$|X_u \wedge X_v|^2 = |X_u|^2|X_v|^2 - \langle X_u, X_v\rangle^2$ である。また、$X$ が共形的（conformal）であるとは、$|X_u| = |X_v|$ かつ $\langle X_u, X_v\rangle = 0$ が成り立つことをいう)
  - Example 3.3-1 (平面の円板のパラメータ表示：$X(u, v) = (u, v, 0)$ は共形的で、$|X_u \wedge X_v| = 1$ なので、$A(X) = \pi$、$\displaystyle E(X) = \tfrac12\displaystyle\int_D2 = \pi$ である。一方、$X(u, v) = (2u, v, 0)$ は、共形的でない。$X_u = (2, 0, 0)$、$X_v = (0, 1, 0)$ で、$|X_u \wedge X_v| = 2$ なので、$A(X) = 2\pi$ で、$\displaystyle E(X) = \tfrac12\displaystyle\int_D(4 + 1) = \dfrac{5\pi}{2}$ である。$A < E$ で、等号は成り立たない)
  - Lemma 3.3-1 (面積とエネルギーの比較：$X \in C^1(D, \mathbb{R}^N)$ について、$A(X) \le E(X)$ である。等号は、$X$ が共形的であるときに限り成り立つ)
  - Proof (各点で、$|X_u \wedge X_v| \le |X_u||X_v| \le \tfrac12\bigl(|X_u|^2 + |X_v|^2\bigr)$ である。1 つ目の不等式の等号は $\langle X_u, X_v\rangle = 0$ のとき、2 つ目の等号は $|X_u| = |X_v|$ のときに成り立つ)
  - Lemma 3.3-2 (共形的調和写像は極小曲面：$X: D \to \mathbb{R}^N$ が、共形的で、$|X_u|^2 = |X_v|^2 = \lambda^2 > 0$ とする。このとき、像の曲面の平均曲率ベクトルを $\vec{H}$ とすると、次が成り立つ。 $X_{uu} + X_{vv} = 2\lambda^2\vec{H}$ 特に、$X$ が調和（$X_{uu} + X_{vv} = 0$）ならば、$\vec{H} = 0$ で、像は極小曲面である)
  - Proof (共形性の条件 $|X_u|^2 = |X_v|^2$ を $u$ で微分すると、$\langle X_u, X_{uu}\rangle = \langle X_v, X_{uv}\rangle$ を得る)
  - Example 3.3-2 (単位円板と半球面：円板の恒等写像 $X(u, v) = (u, v, 0)$ は、共形的で調和なので、Lemma 3.3-2 により、平面は極小である（$\vec{H} = 0$）。一方、ステレオ射影の逆写像 $X(u, v) = \dfrac{1}{1 + u^2 + v^2}\bigl(2u,\ 2v,\ 1 - u^2 - v^2\bigr)$ は、単位球面を共形的に表すが、調和ではない。原点の近くで、第 3 成分は $\dfrac{1 - r^2}{1 + r^2} = 1 - 2r^2 + O(r^4)$（$r^2 = u^2 + v^2$）で、$\Delta(-2r^2) = -8$ なので、原点で $X_{uu} + X_{vv} = (0, 0, -8)$ である。一方、$\lambda = |X_u(0)| = 2$ で、単位球面の平均曲率ベクトルは $\vec{H} = -X$（原点では $-e_3$）なので、$2\lambda^2\vec{H} = 2 \cdot 4 \cdot (-e_3) = (0, 0, -8)$ となり、Lemma 3.3-2 の等式が確かめられる)

- **2. ダグラス＝ラドーの定理**
  - Theorem 3.3-1 (ダグラス＝ラドーの定理：$\Gamma \subset \mathbb{R}^N$ を、長さが有限のヨルダン曲線（自己交差のない閉曲線）とする。このとき、$X \in C^\infty(D, \mathbb{R}^N) \cap C^0(\overline{D}, \mathbb{R}^N)$ で、次を満たすものが存在する。 (1) $X|_{\partial D}$ は、$\partial D$ から $\Gamma$ への、単調な連続全射である。 (2) $X$ は、調和（$X_{uu} + X_{vv} = 0$）かつ共形的である。 (3) $A(X)$ は、$\Gamma$ を境界とする円板型の曲面（(1) を満たす $C^1$ 級の写像）の面積の最小値に等しい。とくに、$X$ の像は、（分岐点を除いて）極小曲面である)
  - Proof (概略を述べる。$\mathcal{C}(\Gamma)$ を、$H^1(D, \mathbb{R}^N) \cap C^0(\overline{D})$ に属し、境界が $\Gamma$ への単調なパラメータ表示となる写像 $X$ の集合とする)
  - Example 3.3-3 (平面の円周：$\Gamma$ を、$\mathbb{R}^2 \subset \mathbb{R}^3$ の単位円周とする。恒等写像 $X(u, v) = (u, v, 0)$ は、Theorem 3.3-1 の (1)、(2) を満たし、$A(X) = \pi$ である。実際に、これが最小であることは、直接示せる。円板型の曲面 $Y$ を、平面 $\mathbb{R}^2$ に射影した曲面 $Y'$ は、境界が単位円周で、面積が $A(Y') \le A(Y)$ である（射影で面積は増えない）。射影した曲面は、境界が単位円周を 1 回まわる（巻き数が $1$ である）ので、単位円板を覆い、$A(Y') \ge \pi$ である。したがって、$A(Y) \ge \pi$ で、平面の円板が最小である。たとえば、同じ境界をもつ上半球面の面積は、$2\pi > \pi$ である)
  - Example 3.3-4 (2 つの円を縁とする曲面：半径 $1$ の 2 つの円を、軸を共有して距離 $d$ だけ離して置く。2 つの円を縁とする回転面で、極小なものは、カテノイド $r = a\cosh(z/a)$ のうち、$z = \pm d/2$ で $r = 1$ となるもの、つまり $a\cosh\bigl(d/(2a)\bigr) = 1$ を満たすものである。この方程式は、$d$ が小さいときは 2 つの解をもち、$d$ が $d_{\max}$ を超えると解をもたない。数値計算で、$d_{\max} = 1.3255$（このとき $a = 0.5524$）である。 $d = 1$ では、2 つの解 $a_1 = 0.8483$ と $a_2 = 0.2351$ がある。カテノイドの面積は $2\pi a\bigl(d/2 + a\sinh(d/2a)\cosh(d/2a)\bigr)$ で、$a_1$ では $5.992$、$a_2$ では $6.846$ である。一方、2 枚の円板の面積は $2\pi = 6.283$ である。したがって、面積最小は $a_1$ のカテノイド（$5.992$）で、$a_2$ の細いカテノイドは、2 枚の円板より大きい。$d$ を $d_{\max}$ より大きくすると、膜は、1 つのカテノイドから、2 枚の円板に（不連続に）変わる)
  - Remark (分岐点・埋め込み・高次元：ダグラス＝ラドーの解 $X$ は、$\lambda = 0$ となる点（分岐点）をもちうる、はめ込みでない写像です)

### §3.4 幾何学的測度論の入門
**内容:** ハウスドルフ測度、可求測集合、カレントと整数カレント

- **1. ハウスドルフ測度**
  - Definition 3.4-1 (ハウスドルフ測度：$k \ge 0$ と $\delta > 0$ に対し、$E \subset \mathbb{R}^N$ のハウスドルフ測度（Hausdorff measure）を、次で定める。 $\mathcal{H}^k(E) = \lim_{\delta \to 0}\ \inf\Bigl\{\sum_i\omega_k\Bigl(\frac{\mathrm{diam}\,C_i}{2}\Bigr)^k : E \subset \bigcup_iC_i,\ \mathrm{diam}\,C_i < \delta\Bigr\}$)
  - Example 3.4-1 (線分と円周のハウスドルフ測度：長さ $L$ の線分では、$k = 1$、$\omega_1 = 2$ なので、各被覆の項 $\omega_1(\mathrm{diam}\,C_i/2) = \mathrm{diam}\,C_i$ で、小区間で覆うと直径の和が $L$ に近づき、$\mathcal{H}^1 = L$ である。単位円周では、弧を、弦の長さが $\delta$ 以下の小さな弧で覆い、弦の長さの和（円に内接する正多角形の周長）は、$n$ 角形で $2n\sin(\pi/n)$ である。$n = 12$ で $12 \cdot 2\sin(15^\circ) = 6.211$、$n = 100$ で $6.2821$ で、$2\pi = 6.2832$ に近づくので、$\mathcal{H}^1(S^1) = 2\pi$ である)
  - Proposition 3.4-1 (ハウスドルフ測度の性質：(1) $\lambda > 0$ に対し、$\mathcal{H}^k(\lambda E) = \lambda^k\mathcal{H}^k(E)$ である。 (2) $f: \mathbb{R}^N \to \mathbb{R}^M$ が、リプシッツ定数 $\mathrm{Lip}(f)$ をもつなら、$\mathcal{H}^k(f(E)) \le \mathrm{Lip}(f)^k\mathcal{H}^k(E)$ である。 (3) $U \subset \mathbb{R}^k$ が開集合で、$F: U \to \mathbb{R}^N$ が単射な $C^1$ 級のはめ込みなら、次が成り立つ。 $\mathcal{H}^k(F(U)) = \int_U\sqrt{\det\bigl(DF^TDF\bigr)}\,dx$)
  - Proof ((1) $\lambda E$ の被覆 $\{\lambda C_i\}$ の直径は $\lambda$ 倍で、$k$ 乗の和は $\lambda^k$ 倍になる。$\delta$ の変化は、極限 $\delta \to 0$ に影響しない)
  - Example 3.4-2 (カントール集合：$[0, 1]$ から、中央の $1/3$ を取り除くことを繰り返して得られるカントール集合 $C$ は、$m$ 段階目で、長さ $3^{-m}$ の $2^m$ 個の区間で覆える。このとき、$\mathcal{H}^1$ に使う和は $2^m\cdot3^{-m} = (2/3)^m$ で、$m = 3$ で $8/27 = 0.296$、$m \to \infty$ で $0$ に近づくので、$\mathcal{H}^1(C) = 0$ である。一方、$s = \dfrac{\log2}{\log3} = 0.6309$ とおくと、$3^{-ms} = 2^{-m}$ なので、$s$ 次の和は $2^m\cdot\omega_s\Bigl(\dfrac{3^{-m}}{2}\Bigr)^s = \omega_s2^{-s}$ で、$m$ によらない。したがって、$\mathcal{H}^s(C) \le \omega_s2^{-s} < \infty$ で、実際には $0 < \mathcal{H}^s(C) < \infty$ である。つまり、カントール集合のハウスドルフ次元は $s = 0.6309$ である)

- **2. 可求測集合**
  - Definition 3.4-2 (可求測集合：$E \subset \mathbb{R}^N$ が、$k$ 次元可求測集合（$k$-rectifiable set）であるとは、$\mathcal{H}^k(E) < \infty$ で、$\mathcal{H}^k$-ほとんどすべての $E$ の点が、可算個のリプシッツ写像 $f_j: \mathbb{R}^k \to \mathbb{R}^N$ の像 $f_j(\mathbb{R}^k)$ のいずれかに含まれることをいう（$\displaystyle E \setminus \bigcup_jf_j(\mathbb{R}^k)$ の $\mathcal{H}^k$ 測度が $0$）)
  - Example 3.4-3 (可求測な集合とそうでない集合：滑らかな曲線、多角形の周は 1 次元可求測集合である。カントール集合は、$\mathcal{H}^1(C) = 0$ なので、定義の条件を（自明に）満たす。一方、コッホ雪片曲線は、$m$ 段階目の長さが $(4/3)^m$ で、$m \to \infty$ で発散する。次元は $\log4/\log3 = 1.2619 > 1$ なので、$\mathcal{H}^1 = \infty$ で、1 次元可求測集合ではない)
  - Theorem 3.4-1 (可求測集合の接平面と密度：$E \subset \mathbb{R}^N$ を $k$ 次元可求測集合とする。$\mathcal{H}^k$-ほとんどすべての $x \in E$ について、次が成り立つ。 (1) 密度 $\displaystyle \Theta^k(E, x) = \displaystyle\lim_{r\to0}\frac{\mathcal{H}^k(E \cap B_r(x))}{\omega_kr^k}$ が存在して $1$ である。 (2) $x$ における近似接平面 $T_xE$（$k$ 次元部分空間）が存在し、$r \to 0$ で、$(E - x)/r$ が $T_xE$ に、局所的に測度の意味で近づく)
  - Proof (概略を述べる。$E$ は、可算個のリプシッツ写像の像（グラフ）で覆えるので、$\mathcal{H}^k$-ほとんどすべての点で、リプシッツ写像は、ラーデマッハーの定理により微分可能である)
  - Example 3.4-4 (折れ線の密度：$\mathbb{R}^2$ の 1 次元可求測集合として、折れ線 $E = \{(x, |x|) : |x| \le 1\}$ をとる。頂点 $0$ を除くすべての点で、密度は $1$ で、近似接線は、その点を含む辺の方向である。頂点 $0$ では、$E \cap B_r(0)$ は、長さ $r$ の 2 本の線分からなり、$\mathcal{H}^1(E \cap B_r(0)) = 2r$、$\omega_1r = 2r$ なので、密度は $1$ である。ただし、近似接線は 1 本の直線ではなく、2 本の半直線である。頂点は 1 点（$\mathcal{H}^1$ 測度 $0$）なので、定理の「ほとんどすべて」に影響しない)

- **3. カレントと整数カレント**
  - Definition 3.4-3 (カレントと境界・質量：$\mathcal{D}^k(\mathbb{R}^N)$ を、コンパクトな台をもつ滑らかな $k$ 次微分形式の空間とする。$\mathcal{D}^k$ 上の連続な線形汎関数 $T$ を、$k$ 次カレント（current）という。$T$ の境界 $\partial T$ を、$(\partial T)(\omega) = T(d\omega)$（$\omega \in \mathcal{D}^{k-1}$）で定め、質量（mass）を、次で定める。 $\mathbf{M}(T) = \sup\{T(\omega) : \omega \in \mathcal{D}^k,\ \|\omega\| \le 1\}$ ここで、$\|\omega\|$ は、各点でのコマス（単位単純 $k$ ベクトル $\xi$ に対する $|\omega(\xi)|$ の最大値）の、上限である)
  - Example 3.4-5 (曲面とカレント：向きづけられた $k$ 次元のコンパクトな部分多様体 $\Sigma$（境界つき）に対し、$\displaystyle [\![\Sigma]\!](\omega) = \displaystyle\int_\Sigma\omega$ はカレントで、質量は、面積 $\mathrm{Area}(\Sigma)$ である（コマスが $1$ 以下の形式 $\omega$ では $\displaystyle \int_\Sigma\omega \le \mathrm{Area}(\Sigma)$ で、$\Sigma$ の面積形式を拡張した $\omega$ で等号が成り立つ）。ストークスの定理から、$\displaystyle \partial[\![\Sigma]\!](\omega) = \displaystyle\int_\Sigma d\omega = \int_{\partial\Sigma}\omega$ で、$\partial[\![\Sigma]\!] = [\![\partial\Sigma]\!]$ である。 0 次カレント $\delta_p(f) = f(p)$ は、点 $p$ の質量 $1$ の点質量である。線分 $\Sigma = [0, 1] \subset \mathbb{R}$ のカレント $\displaystyle [\![\Sigma]\!](f\,dx) = \displaystyle\int_0^1f\,dx$ の境界は、$\displaystyle \partial[\![\Sigma]\!](g) = \displaystyle\int_0^1g'\,dx = g(1) - g(0)$ で、$\delta_1 - \delta_0$ である)
  - Definition 3.4-4 (整数重複度可求測カレントと整数カレント：$k$ 次元可求測集合 $E$、$E$ 上で $\mathcal{H}^k$-ほとんどすべての点の向き $\xi(x)$（$T_xE$ の単位 $k$ ベクトル）、正の整数値をとる可測関数 $\theta$（重複度）に対し、次で定まるカレント $T$ を、整数重複度可求測カレントという。 $T(\omega) = \int_E\langle\omega(x), \xi(x)\rangle\,\theta(x)\,d\mathcal{H}^k(x)$ $T$ と $\partial T$ が、ともに、質量が有限な整数重複度可求測カレントであるとき、$T$ を整数カレント（integral current）という)
  - Example 3.4-6 (二重に数えた円板：単位円板 $D \subset \mathbb{R}^2$ に、重複度 $\theta = 2$ をつけたカレント $T = 2[\![D]\!]$ は、整数重複度可求測カレントで、質量は $2\pi$ である。境界は $2[\![\partial D]\!]$（円周に重複度 $2$）で、これも整数重複度可求測カレントなので、$T$ は整数カレントである。同じ円周を境界とするカレントで、$[\![D]\!]$ の質量は $\pi$ である)
  - Theorem 3.4-2 (フェデラー＝フレミングのコンパクト性定理：$T_j$ を、$\mathbb{R}^N$ の整数 $k$ カレントで、台が、ある固定したコンパクト集合に含まれ、$\displaystyle \sup_j\bigl(\mathbf{M}(T_j) + \mathbf{M}(\partial T_j)\bigr) < \infty$ を満たすものとする。このとき、部分列と、整数 $k$ カレント $T$ が存在して、$T_j \to T$（すべての $\omega \in \mathcal{D}^k$ について $T_j(\omega) \to T(\omega)$）となる)
  - Proof (概略を述べる。証明の鍵は、変形定理である。整数カレント $T$ を、$\mathbb{R}^N$ の細かい格子の $k$ 次元の骨格上に、質量と境界の質量を、定数倍の誤差で押しながら変形し、$T = P + Q + \partial R$（$P$ は格子の面の整数の組み合わせ、$Q$ と $R$ は質量が小さい）と分解する)
  - Corollary 3.4-1 (境界を与えた面積最小カレントの存在：$S$ を、台がコンパクトな整数 $(k-1)$ カレントで、$\partial S = 0$ とし、$S = \partial T_0$ となる整数 $k$ カレント $T_0$ が存在するとする。このとき、$\partial T = S$ を満たす整数 $k$ カレントのうち、質量が最小のものが存在する)
  - Proof ($m = \inf\{\mathbf{M}(T) : \partial T = S\} < \infty$ とし、最小化列 $T_j$ をとる)
  - Example 3.4-7 (円周を境界とするカレントの質量：$S = [\![\partial D]\!]$ を、$\mathbb{R}^2$ の単位円周の 1 次カレントとする。$\partial T = S$ を満たす、$\mathbb{R}^2$ の任意の 2 次カレント $T$ の質量は、$\mathbf{M}(T) \ge \pi$ である。実際に、$\omega = dx \wedge dy$ とすると、コマスは $1$ で、$\omega = d\alpha$（$\alpha = \tfrac12(x\,dy - y\,dx)$）なので、$\displaystyle T(\omega) = T(d\alpha) = (\partial T)(\alpha) = \displaystyle\int_{\partial D}\tfrac12(x\,dy - y\,dx) = \tfrac12\int_0^{2\pi}(\cos^2\theta + \sin^2\theta)\,d\theta = \pi$ である。したがって、$\mathbf{M}(T) \ge T(\omega) = \pi$ である。$T = [\![D]\!]$ では、$\mathbf{M}(T) = \pi$ で、これが最小解である（Corollary 3.4-1）)
  - Remark (面積最小カレントの正則性：面積最小の整数カレントは、一般には滑らかではありません)

### §3.5 ベルンシュタインの定理
**内容:** 全平面上の極小グラフが平面に限ること（安定性と面積増大度による証明）、高次元と正則性理論への展望

- **1. 面積増大度の評価**
  - Lemma 3.5-1 (面積増大度：極小曲面方程式を満たす $u \in C^2(\mathbb{R}^2)$ のグラフ $\Sigma$ と、原点を中心とする半径 $R > 0$ の球 $B_R \subset \mathbb{R}^3$ に対し、次が成り立つ。 $\mathrm{Area}(\Sigma \cap B_R) \le 2\pi R^2$)
  - Proof (サードの定理により、ほとんどすべての $R$ で、球面 $\partial B_R$ と $\Sigma$ は横断的に交わるので、そのような $R$ で示せばよい（面積は $R$ について単調で、一般の $R$ は極限で得られる）)
  - Example 3.5-1 (平面とカテノイドの面積増大度：平面 $u \equiv 0$ では、$\mathrm{Area}(\Sigma \cap B_R) = \pi R^2 \le 2\pi R^2$ で、等号の半分である。カテノイドは、全平面上のグラフではない（2 枚の平面にほぼ重なる）が、Example 3.1-4 の数値により、$\mathrm{Area}(\Sigma \cap B_R)/(\pi R^2)$ は、$R = 10$ で $1.875$、$R = 20$ で $1.948$ と、$2$ に近づく。つまり、$\mathrm{Area}(\Sigma \cap B_R) \approx 2\pi R^2$ で、Lemma 3.5-1 の上界と同じ大きさになる。面積増大度が $2\pi R^2$ に近づくことは、グラフが 2 枚あること（上と下で $\pi R^2$ ずつ）に対応する)

- **2. 第二基本形式の消滅**
  - Theorem 3.5-1 (ベルンシュタインの定理：$u \in C^2(\mathbb{R}^2)$ が、$\mathbb{R}^2$ 全体で極小曲面方程式を満たすならば、$u$ は、1 次関数（アフィン関数）$u(x, y) = ax + by + c$ である)
  - Proof (グラフ $\Sigma$ は、Corollary 3.2-1 により安定で、正のヤコビ場 $w = 1/W$ をもつ。安定性の不等式は、Theorem 3.2-2 の証明のとおり、コンパクトな台をもつ、リプシッツ連続な関数 $f$ についても成り立つ（滑らかな関数で近似する）。したがって、次が成り立つ)
  - Example 3.5-2 (対数カットオフの評価：Theorem 3.5-1 の証明の評価 $\displaystyle\int|\nabla\varphi_R|^2 \le \frac{8\pi(\log_2R + 1)}{\log^2R}$ は、次の値になる。 $R = 10^3:\ 5.776,\quad R = 10^6:\ 2.756,\quad R = 10^{12}:\ 1.345$ 値は、$R$ が大きいほど小さくなるが、$1/\log R$ の速さでしか $0$ に近づかない。これが、関数 $\log\rho$ を使う理由である。たとえば、$[R, 2R]$ の 1 層だけで $1$ から $0$ に落とす試験関数では、$|\nabla f| \le 1/R$ で、面積が $\le 8\pi R^2$ なので、勾配のエネルギーは $8\pi$ 以下にしか評価できず、$0$ に近づかない。層を $\log R$ 個重ねて、傾きを $1/\log R$ に下げたことで、エネルギーが小さくなる)
  - Example 3.5-3 (定義域が全平面でない場合：シェルクの曲面 $u = \log\cos y - \log\cos x$（$|x|, |y| < \pi/2$、Example 3.2-3）は、極小曲面方程式を満たすが、アフィン関数ではない。これは、定義域が全平面でなく、正方形 $(-\pi/2, \pi/2)^2$ に限られ、境界の近くで $|u| \to \infty$ となるからである。実際に、$x \to \pm\pi/2$ で $u \to +\infty$、$y \to \pm\pi/2$ で $u \to -\infty$ である。全平面上に延長できず、Lemma 3.5-1 の仮定を満たさない)
  - Remark (高次元のベルンシュタイン問題と正則性理論：$\mathbb{R}^{n+1}$ の、全空間上のグラフについて、ベルンシュタインの定理が成り立つかどうかは、次元 $n$ で決まります)

---

## Chapter 4: 調和写像
**テーマ:** エネルギー汎関数の臨界点としての調和写像

### §4.1 エネルギー汎関数と調和写像
**内容:** 調和写像方程式の導出、測地線・調和関数の一般化としての位置づけ

- **1. 写像のエネルギー**
  - Definition 4.1-1 (エネルギー密度とエネルギー：$f: (M, g) \to (N, h)$ に対し、$M$ の正規直交基底 $\{e_a\}$ をとり、エネルギー密度（energy density）を、次で定める。 $e(f) = \frac{1}{2}|df|^2 = \frac{1}{2}\sum_{a=1}^m\bigl\langle df(e_a), df(e_a)\bigr\rangle$ エネルギー（energy）を、$\displaystyle E(f) = \displaystyle\int_Me(f)\,\mathrm{vol}_g$ で定める)

- **2. 具体例と補足**
  - Example 4.1-1 (円周から円周への写像と恒等写像：$S^1 = \mathbb{R}/2\pi\mathbb{Z}$ から $S^1$ への写像 $f_k(\theta) = k\theta$（$k$ は整数）では、$|df|^2 = k^2$ で、$E(f_k) = \dfrac{1}{2}\cdot k^2\cdot2\pi = \pi k^2$ である。単位球面 $S^2$ の恒等写像 $\mathrm{id}$ では、$|d\,\mathrm{id}|^2 = 1 + 1 = 2$ で、$E(\mathrm{id}) = \dfrac{1}{2}\cdot2\cdot4\pi = 4\pi$ である。また、$N = \mathbb{R}$ のとき、$E(f) = \dfrac{1}{2}\displaystyle\int|\nabla f|^2$ で、ディリクレ積分である)
  - Definition 4.1-2 (引き戻し接続・第二基本形式・テンション場：$f^*TN$（4-7 微分幾何II の Definition 7.1-2）の切断 $V$ と、$X \in T_xM$ に対し、引き戻し接続（pullback connection） $\nabla^f$ を、次の性質で定める。$N$ のベクトル場 $Z$ に対し、切断 $Z \circ f$ では、次が成り立つ。 $\nabla^f_X(Z \circ f) = \nabla^N_{df(X)}Z$ $df$ を、$T^*M \otimes f^*TN$ の切断とみなし、$M$ のレビ＝チビタ接続と $\nabla^f$ から、$df$ の共変微分を、次で定め、$f$ の第二基本形式という。 $(\nabla df)(X, Y) = \nabla^f_X\bigl(df(Y)\bigr) - df\bigl(\nabla^M_XY\bigr)$ そのトレース $\displaystyle \tau(f) = \displaystyle\sum_a(\nabla df)(e_a, e_a)$ を、$f$ のテンション場（tension field）という)
  - Example 4.1-2 (ユークリッド空間への写像と曲線：$N = \mathbb{R}^K$（平坦）のとき、$\nabla^f$ は成分ごとの微分で、$(\nabla df)(X, Y) = X(Yf) - (\nabla_XY)f$ は、成分関数のヘッセ形式なので、$\tau(f) = \Delta_Mf$（各成分のラプラシアン）である。 $M = [0, 1]$（座標 $t$）のとき、$\tau(\gamma) = \nabla^\gamma_{\partial_t}\gamma' = \dfrac{D\gamma'}{dt}$ で、測地線方程式の左辺である。たとえば、$N = S^2$ の大円 $\gamma(t) = (\cos t, \sin t, 0)$ では、$\gamma'' = -\gamma$ は $\gamma$ に平行（法成分のみ）で、接成分 $\tau = (\gamma'')^T = 0$ である)
  - Proposition 4.1-1 (第二基本形式の対称性：$(\nabla df)(X, Y) = (\nabla df)(Y, X)$ である)
  - Proof ($(\nabla df)(X, Y) - (\nabla df)(Y, X) = \nabla^f_X(df(Y)) - \nabla^f_Y(df(X)) - df([X, Y])$ である（$M$ のレビ＝チビタ接続はねじれがない）)
  - Theorem 4.1-1 (エネルギーの第一変分公式：$f_t: M \to N$ を、$f_0 = f$ の滑らかな変分とし、$V = \partial_tf_t|_{t=0}$ とする。このとき、次が成り立つ。 $\frac{d}{dt}\Big|_{t=0}E(f_t) = -\int_M\bigl\langle\tau(f), V\bigr\rangle\,\mathrm{vol}_g$)
  - Proof ($\displaystyle \dfrac{d}{dt}\dfrac{1}{2}|df_t|^2 = \sum_a\bigl\langle\nabla^f_{\partial_t}\,df(e_a), df(e_a)\bigr\rangle$ である)
  - Definition 4.1-3 (調和写像：$\tau(f) = 0$ を満たす写像 $f: (M, g) \to (N, h)$ を、調和写像（harmonic map）という。この方程式を、調和写像方程式という)
  - Example 4.1-3 (調和写像の例：定数写像は、$df = 0$ で、$\tau = 0$ なので調和である。$N = \mathbb{R}$ なら、$\tau(f) = \Delta f$ なので、調和写像は調和関数である。$M = S^1$ なら、$\tau(f) = \nabla^f_{\partial_t}f'$ なので、調和写像は、定速の測地線（Example 4.1-2）である。等長写像 $\phi: M \to N$ は、$\nabla df = 0$（$\phi^*h = g$ で、$\nabla^f = \nabla^M$ に沿って $df$ が平行）なので、調和である。たとえば、$S^2$ の恒等写像（Example 4.1-1）は、$E = 4\pi$ の調和写像である)
  - Proposition 4.1-2 (等長はめ込みと球面への写像：(1) $\iota: M^m \to N$ が、等長はめ込み（$\iota^*h = g$）のとき、$\tau(\iota) = m\vec{H}$ である。特に、$\iota$ が調和であることは、$\iota(M)$ が極小部分多様体であることと同値である。 (2) $N \subset \mathbb{R}^K$ を、$\mathbb{R}^K$ の部分多様体（誘導計量）とするとき、$f: M \to N$ に対し、$\tau(f) = (\Delta_Mf)^T$（$\Delta_Mf$ の $N$ の接空間への射影）である。 (3) $N = S^n \subset \mathbb{R}^{n+1}$（単位球面）のとき、調和写像方程式は、次と同値である。 $\Delta_Mf + |df|^2f = 0$)
  - Proof ((1) 等長はめ込みでは、$df(Y) = Y$ とみなせ、$\nabla^f_X(df(Y)) = \nabla^N_XY$（$Y$ を $N$ のベクトル場に延長）なので、$(\nabla df)(X, Y) = \nabla^N_XY - \nabla^M_XY = \mathrm{II}(X, Y)$（第二基本形式）で、トレースは $m\vec{H}$ である)
  - Example 4.1-4 (単位球から球面への射影：$B^n \setminus \{0\} \subset \mathbb{R}^n$ から $S^{n-1}$ への写像 $f(x) = x/|x|$ を考える。$r = |x|$ とすると、$|df|^2 = (n-1)/r^2$ で、$\Delta f = -(n-1)\dfrac{x}{r^3}$ である（$f = x\,r^{-1}$、$\Delta(r^{-1}) = (-1)(n-3)r^{-3}$、$2\nabla x_i \cdot \nabla r^{-1} = -2x_i\,r^{-3}$ から、$\Delta f_i = x_i\Delta r^{-1} - 2x_ir^{-3} = -(n-3)x_ir^{-3} - 2x_ir^{-3} = -(n-1)x_ir^{-3}$）。したがって、$\Delta f + |df|^2f = -(n-1)\dfrac{x}{r^3} + \dfrac{n-1}{r^2}\cdot\dfrac{x}{r} = 0$ で、調和写像方程式を満たす。 $n = 3$ のとき、$|df|^2 = 2/r^2$ で、$\displaystyle E = \dfrac{1}{2}\displaystyle\int_{B^3}\dfrac{2}{r^2}\,dx = \int_0^1\dfrac{1}{r^2}\cdot4\pi r^2\,dr = 4\pi$（有限）である。原点で連続でない（特異点がある）ので、$B^3$ 全体の滑らかな調和写像ではないが、エネルギーが有限な弱い意味の調和写像である)
  - Remark (調和写像の歴史と関連する対象：調和写像の理論は、イールズとサンプソン（1964）の存在定理（4.3 節）から始まり、サクス＝ウーレンベック（1981）の 2 次元の写像のバブリングの解析、シェーン＝ヤウ（1979）の安定な調和写像の研究へ発展しました)

### §4.2 ボホナーの公式と剛性
**内容:** 曲率条件のもとでの調和写像の性質

- **1. ボホナーの公式**
  - Theorem 4.2-1 (ボホナーの公式：$f: M \to N$ に対し、$e(f)$ のラプラシアンは、$M$ の正規直交基底 $\{e_a\}$ について、次を満たす。 $\Delta e(f) = |\nabla df|^2 + \sum_a\bigl\langle\nabla^f_{e_a}\tau(f), df(e_a)\bigr\rangle + \sum_a\bigl\langle df\bigl(\mathrm{Ric}^M(e_a)\bigr), df(e_a)\bigr\rangle - \sum_{a, b}\bigl\langle R^N\bigl(df(e_a), df(e_b)\bigr)df(e_b), df(e_a)\bigr\rangle$ ここで、$\mathrm{Ric}^M(e_a)$ は $\langle\mathrm{Ric}^M(e_a), e_b\rangle = \mathrm{Ric}^M(e_a, e_b)$ で定まるベクトルである。最後の項は、$\displaystyle \sum_{a, b}K^N\bigl(df(e_a), df(e_b)\bigr)\,|df(e_a) \wedge df(e_b)|^2$ に等しい)
  - Proof (点 $x$ で、$\nabla^Me_a = 0$ となるフレームをとる。このとき、$\nabla^f_{e_a}(df(e_b)) = (\nabla df)(e_a, e_b)$ で、次が成り立つ)
  - Example 4.2-1 (球面の恒等写像：$M = N = S^n$（単位球面）の恒等写像では、$df = \mathrm{id}$、$e = n/2$（定数）なので、左辺 $\Delta e = 0$ である。右辺の各項は、$\nabla df = 0$、$\tau = 0$ で、リッチ曲率の項は、$\mathrm{Ric} = (n-1)g$ より $\displaystyle\sum_a\mathrm{Ric}(e_a, e_a) = n(n-1)$ である。曲率の項は、$a \ne b$ のすべての対で $K = 1$、$|e_a \wedge e_b|^2 = 1$ なので、$\displaystyle\sum_{a \ne b}1 = n(n-1)$ で、右辺は $0 + 0 + n(n-1) - n(n-1) = 0$ となり、左辺と一致する)
  - Corollary 4.2-1 (関数のボホナーの公式：$u \in C^\infty(M)$ に対し、次が成り立つ。 $\Delta\Bigl(\frac{1}{2}|\nabla u|^2\Bigr) = |\mathrm{Hess}\,u|^2 + \langle\nabla u, \nabla\Delta u\rangle + \mathrm{Ric}(\nabla u, \nabla u)$)
  - Proof ($N = \mathbb{R}$ は平坦なので、曲率の項は $0$ で、$\tau(u) = \Delta u$、$\nabla df = \mathrm{Hess}\,u$ である)
  - Example 4.2-2 ($S^2$ の高さ関数：$S^2$ の高さ関数 $u = z$ は、$\Delta z = -2z$、$|\nabla z|^2 = 1 - z^2$、$\mathrm{Hess}\,z = -z\,g$ である。左辺は、$\Delta(z^2) = 2z\Delta z + 2|\nabla z|^2 = -4z^2 + 2(1 - z^2) = 2 - 6z^2$ から、$\Delta\bigl(\tfrac12(1 - z^2)\bigr) = -\tfrac12(2 - 6z^2) = 3z^2 - 1$ である。右辺は、$|\mathrm{Hess}\,z|^2 = 2z^2$、$\langle\nabla z, \nabla\Delta z\rangle = -2|\nabla z|^2 = -2(1 - z^2)$、$\mathrm{Ric}(\nabla z, \nabla z) = 1 - z^2$ なので、$2z^2 - 2(1 - z^2) + (1 - z^2) = 3z^2 - 1$ で、左辺と一致する)

- **2. 調和写像の剛性**
  - Theorem 4.2-2 (イールズ＝サンプソンの剛性定理：$M$ を閉じたリーマン多様体、$N$ を断面曲率が $K^N \le 0$ のリーマン多様体とし、$M$ のリッチ曲率が $\mathrm{Ric}^M \ge 0$ を満たすとする。$f: M \to N$ が調和写像ならば、次が成り立つ。 (1) $\nabla df = 0$（$f$ は全測地的）で、$e(f)$ は定数である。 (2) $\mathrm{Ric}^M(\cdot, \cdot)$ が、ある点で正定値なら、$f$ は定数写像である。 (3) さらに $K^N < 0$ なら、$f$ の階数は、各点で高々 $1$ で、$f$ が定数でないとき、像は閉じた測地線である)
  - Proof (Theorem 4.2-1 を $M$ 上で積分する。$\tau = 0$ と、発散定理により $\displaystyle\int_M\Delta e = 0$ なので、次を得る)
  - Example 4.2-3 (トーラスから円周への調和写像：$M = T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2$（平坦）から $N = S^1 = \mathbb{R}/2\pi\mathbb{Z}$ への写像 $f(x, y) = mx + ny$（$m, n$ は整数）を考える。$K^N = 0$、$\mathrm{Ric}^M = 0$ で、$\nabla df = 0$、$\tau = 0$ なので、$f$ は調和で、$e = (m^2 + n^2)/2$ は定数である。エネルギーは、$E = \dfrac{m^2 + n^2}{2}\cdot4\pi^2 = 2\pi^2(m^2 + n^2)$ で、たとえば $(m, n) = (1, 2)$ では $10\pi^2 = 98.7$ である。Theorem 4.2-2 は、$K^N \le 0$、$\mathrm{Ric}^M \ge 0$ の仮定を満たすので、すべての調和写像は、このように $\nabla df = 0$ をもつ)
  - Example 4.2-4 (トーラスから双曲曲面への調和写像：$M = T^2$（平坦、上と同じ）から、種数 $2$ の閉じた双曲曲面 $\Sigma$（$K = -1$）への調和写像 $f$ を考える。Theorem 4.2-2 (3) により、$f$ が定数でなければ、$f$ の像は、$\Sigma$ の閉じた測地線 $\gamma$（長さ $\ell$）で、$f(x, y) = \gamma\bigl(\tfrac{\ell}{2\pi}(mx + ny)\bigr)$（$m, n$ は整数）の形である。このとき、$e = \tfrac12\bigl(\tfrac{\ell}{2\pi}\bigr)^2(m^2 + n^2)$ は定数で、エネルギーは、$E = \dfrac{\ell^2(m^2 + n^2)}{2}$ である。たとえば、$\ell = 3$、$(m, n) = (1, 2)$ では、$E = \dfrac{9 \cdot 5}{2} = 22.5$ である)
  - Example 4.2-5 (球面から平坦なトーラスへ：$M = S^2$（$\mathrm{Ric} = g > 0$）から、平坦な $N = T^2$ への調和写像を考える。$N$ の座標関数 $(f^1, f^2)$ は、$\Delta f^i = 0$ を満たす $S^2$ 上の調和関数である。$S^2$ はコンパクトで、調和関数は定数（最大値原理、または固有関数展開で $\lambda_0 = 0$ の固有空間が定数のみ、Theorem 2.2-1）なので、$f$ は定数である。Theorem 4.2-2 (2) の結論と一致する)
  - Remark (剛性定理の仮定と一意性：Theorem 4.2-2 は、$\mathrm{Ric}^M \ge 0$ と $K^N \le 0$ の、両方の仮定を必要とします。$K^N \le 0$ だけでは、全測地的でない調和写像が現れます)

### §4.3 イールズ＝サンプソンの存在定理
**内容:** 調和写像熱流による存在証明

- **1. 調和写像熱流**
  - Definition 4.3-1 (調和写像熱流：写像の族 $f: M \times [0, T) \to N$ が、次の方程式を満たすとき、$f_0$ から出発する調和写像熱流（harmonic map heat flow）という。 $\frac{\partial f}{\partial t} = \tau(f_t), \qquad f(\cdot, 0) = f_0$)
  - Example 4.3-1 (円周から円周への熱流：$M = N = S^1 = \mathbb{R}/2\pi\mathbb{Z}$ で、$\tau(f) = f_{\theta\theta}$（Example 4.1-2）である。初期値を、持ち上げて $f_0(\theta) = k\theta + \varepsilon\sin\theta$（$k$ は整数、$\varepsilon$ は実数）とする。熱方程式の解は、$f_t(\theta) = k\theta + \varepsilon e^{-t}\sin\theta$ で、これは $\partial_tf = -\varepsilon e^{-t}\sin\theta = f_{\theta\theta}$ を満たす。$t \to \infty$ で、$f_t$ は、調和写像 $k\theta$ に指数的に収束する。収束の速さ $e^{-t}$ は、$S^1$ の第 1 固有値 $\lambda_1 = 1$ による)
  - Proposition 4.3-1 (エネルギーの散逸：調和写像熱流 $f_t$ に対し、次が成り立つ。 $\frac{d}{dt}E(f_t) = -\int_M\bigl|\tau(f_t)\bigr|^2\,\mathrm{vol}_g = -\int_M\Bigl|\frac{\partial f}{\partial t}\Bigr|^2\mathrm{vol}_g \le 0$)
  - Proof (Theorem 4.1-1 で、変分ベクトル場を $V = \partial_tf = \tau(f)$ とおくと、$\dfrac{d}{dt}E = -\displaystyle\int\langle\tau, V\rangle = -\int|\tau|^2$ である)
  - Example 4.3-2 (円周の熱流のエネルギー：Example 4.3-1 の $f_t = k\theta + \varepsilon e^{-t}\sin\theta$ では、$f_\theta = k + \varepsilon e^{-t}\cos\theta$ で、$\displaystyle E(f_t) = \dfrac{1}{2}\displaystyle\int_0^{2\pi}(k + \varepsilon e^{-t}\cos\theta)^2\,d\theta = \pi k^2 + \dfrac{\pi}{2}\varepsilon^2e^{-2t}$ である。$k = 1$、$\varepsilon = 0.5$ では、$E(0) = \pi + \dfrac{\pi}{8} = 3.534$、$E(1) = \pi + \dfrac{\pi}{8}e^{-2} = 3.195$、$E(\infty) = \pi = 3.142$ である。また、$\dfrac{dE}{dt} = -\pi\varepsilon^2e^{-2t}$ で、$\displaystyle\int|\tau|^2 = \int\varepsilon^2e^{-2t}\sin^2\theta\,d\theta = \pi\varepsilon^2e^{-2t}$ なので、Proposition 4.3-1 の等式が成り立つ)
  - Theorem 4.3-1 (短時間存在：$M$、$N$ が閉じていて、$f_0$ が滑らかなとき、ある $T > 0$ が存在して、$f_0$ から出発する調和写像熱流が、$M \times [0, T)$ 上で滑らかな解として、一意的に存在する。さらに、$[0, T)$ が最大の存在区間で $T < \infty$ なら、$\displaystyle\limsup_{t\to T}\sup_Me(f_t) = \infty$ である)
  - Proof (概略を述べる。調和写像熱流は、$N$ を $\mathbb{R}^K$ に埋め込んで書くと、$\partial_tf = \Delta_Mf + A(f)(df, df)$（$A$ は $N$ の第二基本形式）となり、主要部がラプラシアンの、準線形放物型方程式である)

- **2. エネルギー密度の評価**
  - Lemma 4.3-1 (エネルギー密度の発展方程式：調和写像熱流 $f_t$ に対し、次が成り立つ。 $\Bigl(\frac{\partial}{\partial t} - \Delta\Bigr)e = -|\nabla df|^2 + \sum_{a, b}K^N|df(e_a) \wedge df(e_b)|^2 - \sum_a\bigl\langle df\bigl(\mathrm{Ric}^M(e_a)\bigr), df(e_a)\bigr\rangle$ ここで、最後の項は、断面曲率の記号を、Theorem 4.2-1 のとおりに略記したものである)
  - Proof ($\displaystyle \partial_te = \sum_a\langle\nabla^f_{\partial_t}df(e_a), df(e_a)\rangle = \sum_a\langle\nabla^f_{e_a}\partial_tf, df(e_a)\rangle = \sum_a\langle\nabla^f_{e_a}\tau(f), df(e_a)\rangle$ である（Theorem 4.1-1 の証明と同様）)
  - Corollary 4.3-1 (エネルギー密度の有界性：$K^N \le 0$ で、$\mathrm{Ric}^M \ge -\kappa g$（$\kappa \ge 0$）とする。調和写像熱流 $f_t$ について、次が成り立つ。 $\max_Me(f_t) \le e^{2\kappa t}\max_Me(f_0)$ とくに、$\mathrm{Ric}^M \ge 0$ のときは、$\displaystyle \max_Me(f_t)$ は、$t$ について非増加である)
  - Proof (Lemma 4.3-1 で、$-|\nabla df|^2 \le 0$、$K^N \le 0$ より最後の項は $\le 0$ で、リッチ曲率の項は、$\mathrm{Ric}^M \ge -\kappa g$ から、$\displaystyle -\sum_a\langle df(\mathrm{Ric}^M(e_a)), df(e_a)\rangle \le \kappa|df|^2 = 2\kappa e$ である)
  - Example 4.3-3 (円周の熱流の勾配評価：$M = S^1$（$\mathrm{Ric} = 0$、$\kappa = 0$）、$N = S^1$（$K = 0$）の熱流 $f_t = \theta + 0.5\,e^{-t}\sin\theta$（$k = 1$、$\varepsilon = 0.5$）では、$e(f_t) = \tfrac12(1 + 0.5\,e^{-t}\cos\theta)^2$ で、最大値は、$\theta = 0$ で $\tfrac12(1 + 0.5e^{-t})^2$ である。$t = 0$ で $1.125$、$t = 1$ で $0.7009$、$t = 2$ で $0.5700$ と、単調に減少し、Corollary 4.3-1 の評価 $\max e(f_t) \le \max e(f_0) = 1.125$ を満たす)
  - Example 4.3-4 (球面から平坦なトーラスへの熱流：$M = S^2$（$\mathrm{Ric} = g$、$\kappa = 0$）、$N = \mathbb{R}^2/\Lambda$（平坦、$K = 0$）で、初期値を $f_0 = (z, 0)$（$z$ は高さ関数）とする（$S^2$ は単連結なので、$\mathbb{R}^2$ へ持ち上がる）。熱流は成分ごとの熱方程式で、$z$ は固有値 $2$ の固有関数なので、$f_t = (e^{-2t}z, 0)$ である。エネルギーは $E(f_t) = \dfrac{1}{2}e^{-4t}\displaystyle\int|\nabla z|^2 = \dfrac{4\pi}{3}e^{-4t}$ で、$E(0) = 4.189$、$E(1) = 0.0767$ と減る。$\dfrac{dE}{dt} = -\dfrac{16\pi}{3}e^{-4t}$ で、$\displaystyle\int|\tau|^2 = \int(2e^{-2t}z)^2 = 4e^{-4t}\cdot\dfrac{4\pi}{3} = \dfrac{16\pi}{3}e^{-4t}$ である。熱流は、定数写像 $0$ に、指数的に収束する（Example 4.2-5 の結果と一致）)

- **3. イールズ＝サンプソンの存在定理**
  - Theorem 4.3-2 (イールズ＝サンプソンの存在定理：$M$、$N$ を閉じたリーマン多様体とし、$N$ の断面曲率が $K^N \le 0$ とする。このとき、任意の滑らかな写像 $f_0: M \to N$ は、調和写像にホモトピックである)
  - Proof (概略を述べる。$f_0$ から調和写像熱流 $f_t$ を考える。 (ステップ 1: 長時間存在) Corollary 4.3-1 により、有限の時間 $[0, T]$ では、$e(f_t)$ は有界である。Theorem 4.3-1 の延長の判定条件から、解は $[0, \infty)$ で存在する)
  - Example 4.3-5 (存在定理の適用範囲：$M = N = T^2$（平坦、$K^N = 0$）の恒等写像は、すでに調和（等長写像）で、熱流は定常である。$M = S^1$、$N$ を、種数 $2$ の閉じた双曲曲面（$K = -1$）とすると、任意のホモトピー類（閉じた曲線の自由ホモトピー類）に、閉じた測地線が存在する（Theorem 4.3-2 の特別な場合）。$K^N \le 0$ の仮定は、$N$ が球面のとき、一般には成り立たないので、存在定理は直ちには使えない。たとえば、トーラス $T^2$ から $S^2$ への次数 $1$ の写像のホモトピー類には、調和写像は存在しない（イールズ＝ウッド、1976）)
  - Remark (熱流の特異点と一意性：目標の曲率に条件がないときは、熱流は、有限時間で特異点をもちえます（チャン＝ディン＝イェ、1992）。2 次元の定義域では、ストゥルーヴェ（1985）が、有限個の時刻を除いて、熱流が弱い意味で存在し、特異点の近くで、球面（バブル）が分離することを示しました)

### §4.4 2次元の調和写像
**内容:** リーマン面からの調和写像と正則写像、極小曲面との関係

- **1. 共形不変性とホップ微分**
  - Lemma 4.4-1 (エネルギーの共形不変性：局所座標 $z = x + iy$ で $g = \lambda^2(dx^2 + dy^2)$ とすると、次が成り立つ。 $E(f) = \frac{1}{2}\int\bigl(|f_x|^2 + |f_y|^2\bigr)\,dx\,dy$ ここで、$|f_x|^2 = \langle df(\partial_x), df(\partial_x)\rangle_h$ である。とくに、$E(f)$ は、$\lambda$ によらず、共形構造だけで決まる。さらに、調和写像の方程式 $\tau_g(f) = \lambda^{-2}\tau_0(f)$ も、$\lambda$ によらず、$\tau_0(f) = 0$（$\tau_0$ は平坦な計量 $dx^2 + dy^2$ のテンション場）と同値である)
  - Proof (正規直交基底は $e_1 = \lambda^{-1}\partial_x$、$e_2 = \lambda^{-1}\partial_y$ で、$|df|^2 = \lambda^{-2}(|f_x|^2 + |f_y|^2)$、$\mathrm{vol}_g = \lambda^2dx\,dy$ である)
  - Example 4.4-1 (単位円板上のエネルギー：$f(x, y) = (x, y)$ を、単位円板 $D$ から $\mathbb{R}^2$ への写像とみなし、$D$ の計量が、ユークリッド計量（$\lambda = 1$）と、ポアンカレ計量（$\lambda = 2/(1 - |z|^2)$）の 2 通りの場合を比べる。どちらも、$|f_x|^2 + |f_y|^2 = 2$ で、Lemma 4.4-1 により、$\displaystyle E(f) = \dfrac{1}{2}\displaystyle\int_D2\,dx\,dy = \pi$ である。計量が違っても、エネルギーは同じである)
  - Definition 4.4-1 (ホップ微分：$f: M \to N$ に対し、次の局所的な 2 次微分形式を、$f$ のホップ微分（Hopf differential）という。 $\Phi(f) = \langle f_z, f_z\rangle\,dz^2 = \frac{1}{4}\Bigl(|f_x|^2 - |f_y|^2 - 2i\langle f_x, f_y\rangle\Bigr)dz^2$ ここで、$\langle\cdot, \cdot\rangle$ は、$h$ の複素双線形な拡張である)
  - Example 4.4-2 (ホップ微分の計算：$f(x, y) = (x^2 - y^2, 0)$（$\mathbb{C} \to \mathbb{R}^2$、第 1 成分のみ）では、$f_x = (2x, 0)$、$f_y = (-2y, 0)$ で、$|f_x|^2 - |f_y|^2 = 4(x^2 - y^2)$、$\langle f_x, f_y\rangle = -4xy$ である。$\Phi = \dfrac{1}{4}\bigl(4(x^2 - y^2) + 8ixy\bigr)dz^2 = z^2\,dz^2$ である。これは正則で、$f$ は調和（$\Delta(x^2 - y^2) = 0$）である。 $f(x, y) = (x^2 - y^2, 2xy)$（$z \mapsto z^2$）では、$f_x = (2x, 2y)$、$f_y = (-2y, 2x)$ で、$|f_x|^2 = |f_y|^2 = 4(x^2 + y^2)$、$\langle f_x, f_y\rangle = 0$ なので、$\Phi = 0$（共形的）である)
  - Proposition 4.4-1 (調和写像のホップ微分は正則：$f: M \to N$ が調和写像なら、$\Phi(f)$ は、$M$ 上の正則な 2 次微分形式である（すなわち、局所座標で $\partial_{\bar z}\langle f_z, f_z\rangle = 0$）)
  - Proof ($\partial_{\bar z}\langle f_z, f_z\rangle = 2\langle\nabla^f_{\partial_{\bar z}}f_z, f_z\rangle = 2\langle(\nabla df)(\partial_{\bar z}, \partial_z), f_z\rangle$ である（第二基本形式の対称性）)
  - Example 4.4-3 (調和写像のホップ微分の確認：Example 4.4-2 の $f = (x^2 - y^2, 0)$ では、$\Phi = z^2\,dz^2$ で、$\partial_{\bar z}z^2 = 0$ で、確かに正則である。一方、調和でない $f(x, y) = (x^2, 0)$ では、$f_x = (2x, 0)$、$f_y = 0$ で、$\Phi = \dfrac{1}{4}\cdot4x^2dz^2 = x^2\,dz^2$ で、$\partial_{\bar z}x^2 = x \ne 0$（$x = (z + \bar z)/2$ なので）となり、正則でない)

- **2. 球面からの調和写像**
  - Theorem 4.4-1 (球面からの調和写像は共形的：$f: S^2 \to N$ が調和写像ならば、$f$ は共形的（$|f_x| = |f_y|$ かつ $\langle f_x, f_y\rangle = 0$、各点で $\Phi(f) = 0$）である。したがって、$f$ の像は、（分岐点を除いて）極小曲面である)
  - Proof ($S^2 = \mathbb{C} \cup \{\infty\}$ の座標 $z$ で、$\Phi = \phi(z)\,dz^2$（$\phi$ は整関数、Proposition 4.4-1）とする)
  - Example 4.4-4 (カテノイドは共形的な調和写像：$f(u, v) = (\cosh u\cos v,\ \cosh u\sin v,\ u)$（$\mathbb{C} \to \mathbb{R}^3$）は、$f_u = (\sinh u\cos v, \sinh u\sin v, 1)$、$f_v = (-\cosh u\sin v, \cosh u\cos v, 0)$ で、$|f_u|^2 = \sinh^2u + 1 = \cosh^2u = |f_v|^2$、$\langle f_u, f_v\rangle = 0$ で共形的（$\Phi = 0$）である。また、各成分が調和（$\Delta(\cosh u\cos v) = \cosh u\cos v - \cosh u\cos v = 0$、$\Delta u = 0$）なので、調和写像である。これは、Example 3.2-1 で使った、カテノイドの共形座標（$z$ と $\phi$ の座標 $(u, v)$）である)

- **3. リーマン面の間の写像**
  - Proposition 4.4-2 (エネルギーと面積の分解：リーマン面の間の写像 $f: M \to N$ に対し、次が成り立つ。 (1) $\displaystyle E(f) = \displaystyle\int_Mh(f)\bigl(|f_z|^2 + |f_{\bar z}|^2\bigr)\,dx\,dy$ である。 (2) $\displaystyle\int_Mh(f)\bigl(|f_z|^2 - |f_{\bar z}|^2\bigr)\,dx\,dy = \deg(f)\cdot\mathrm{Area}(N)$ である。したがって、$E(f) \ge |\deg f|\cdot\mathrm{Area}(N)$ で、等号は、$f$ が正則（$f_{\bar z} = 0$、$\deg f \ge 0$）、または反正則（$f_z = 0$）のときに限る)
  - Proof ((1) $|f_x|^2 + |f_y|^2$ は、$h(f)$ を使って、$2(|f_z|^2 + |f_{\bar z}|^2)h(f)$ と書けるので、Lemma 4.4-1 から従う)
  - Example 4.4-5 (球面の自己写像のエネルギー：$N = S^2$（面積 $4\pi$、$h(w) = 4/(1 + |w|^2)^2$）への写像として、$f_a(z) = z|z|^{a-1}$（$a > 0$）、すなわち極座標で $(r, \theta) \mapsto (r^a, \theta)$ を考える。次数は $1$ である。$f_z$ と $f_{\bar z}$ の大きさは、$|f_z| = \tfrac{a+1}{2}r^{a-1}$、$|f_{\bar z}| = \tfrac{|a-1|}{2}r^{a-1}$ で、Proposition 4.4-2 (1) から、次のようになる。 $E(f_a) = 2\pi\cdot\frac{a^2 + 1}{2}\int_0^\infty\frac{4r^{2a-1}}{(1 + r^{2a})^2}\,dr = 2\pi\Bigl(a + \frac{1}{a}\Bigr)$ $a = 1$（恒等写像）では $E = 4\pi = 12.566$ で、下界 $|\deg f|\mathrm{Area}(N) = 4\pi$ に一致する。$a = 2$ では $E = 5\pi = 15.708$ で、下界より大きい（$f_2$ は正則でも反正則でもない）。正則写像 $f(z) = z^k$（次数 $k$）では、$E = 4\pi k$ で、$k = 2$ で $8\pi = 25.13$ である)
  - Theorem 4.4-2 (球面から球面への調和写像：$f: S^2 \to S^2$ が、調和写像ならば、$f$ は、定数写像、正則写像、または反正則写像である)
  - Proof (概略を述べる)
  - Example 4.4-6 (調和写像の例と非例：恒等写像は正則で、$E = 4\pi$ である。複素共役 $z \mapsto \bar z$（赤道面での反射と同相）は反正則で、次数 $-1$、$E = 4\pi$ である。定数写像は $E = 0$ である。 Example 4.4-5 の $f_2(z) = z|z|$ は、次数 $1$ だが、正則でも反正則でもないので、Theorem 4.4-2 により、調和ではない。実際に、エネルギーが $5\pi > 4\pi =$ 正則写像のエネルギーで、最小点でもない)
  - Remark (2 次元の調和写像の広がり：$S^2 \to \mathbb{CP}^n$ の調和写像は、ディン＝ザクシェフスキー（1980）が、正則な曲線から構成されることを示し、イールズ＝ウッド（1983）が分類を与えました)

---

## Chapter 5: スカラー曲率と共形幾何
**テーマ:** ヤマベ問題と共形不変量

### §5.1 共形変換とスカラー曲率
**内容:** 共形計量の変換則、スカラー曲率の変換公式

- **1. 共形計量の曲率**
  - Lemma 5.1-1 (共形変換でのレビ＝チビタ接続：$\varphi \in C^\infty(M)$ に対し、$\tilde g = e^{2\varphi}g$ のレビ＝チビタ接続 $\tilde\nabla$ は、次で与えられる。 $\tilde\nabla_XY = \nabla_XY + X(\varphi)Y + Y(\varphi)X - g(X, Y)\nabla\varphi$)
  - Proof (右辺を $\nabla'_XY$ とおく。$\nabla'$ は接続で、ねじれがない（$X(\varphi)Y + Y(\varphi)X - g(X, Y)\nabla\varphi$ は $X, Y$ について対称）。$\tilde g$ に関して計量的であることを示す)
  - Example 5.1-1 (平面の共形変換：$M = \mathbb{R}^2$（$g = dx^2 + dy^2$、$\nabla$ は平坦）に、$\varphi = \log\dfrac{2}{1 + x^2 + y^2}$ をとる。$\varphi_x = -\dfrac{2x}{1 + x^2 + y^2}$、$\varphi_y = -\dfrac{2y}{1 + x^2 + y^2}$ で、点 $(1, 0)$ では、$\varphi_x = -1$、$\varphi_y = 0$ である。Lemma 5.1-1 により、$\tilde\nabla_{\partial_x}\partial_x = 2\varphi_x\partial_x - \nabla\varphi = (2\varphi_x - \varphi_x)\partial_x - \varphi_y\partial_y = -\partial_x$ である（クリストッフェル記号 $\tilde\Gamma_{xx}^x = -1$）。同様に、$\tilde\nabla_{\partial_x}\partial_y = \varphi_x\partial_y + \varphi_y\partial_x = -\partial_y$ である)
  - Lemma 5.1-2 (曲率の差：$A(X, Y) = \tilde\nabla_XY - \nabla_XY$ とおくと、次が成り立つ。 $\tilde R(X, Y)Z = R(X, Y)Z + (\nabla_XA)(Y, Z) - (\nabla_YA)(X, Z) + A\bigl(X, A(Y, Z)\bigr) - A\bigl(Y, A(X, Z)\bigr)$)
  - Proof ($\tilde\nabla_X\tilde\nabla_YZ = \tilde\nabla_X(\nabla_YZ + A(Y, Z)) = \nabla_X\nabla_YZ + A(X, \nabla_YZ) + \nabla_X(A(Y, Z)) + A(X, A(Y, Z))$ で、$\nabla_X(A(Y, Z)) = (\nabla_XA)(Y, Z) + A(\nabla_XY, Z) + A(Y, \nabla_XZ)$ である)
  - Theorem 5.1-1 (共形変換でのリッチ曲率とスカラー曲率：$\tilde g = e^{2\varphi}g$ に対し、次が成り立つ。 $\widetilde{\mathrm{Ric}} = \mathrm{Ric} - (n-2)\bigl(\nabla^2\varphi - d\varphi \otimes d\varphi\bigr) - \bigl(\Delta\varphi + (n-2)|\nabla\varphi|^2\bigr)g$ $\tilde s = e^{-2\varphi}\Bigl(s - 2(n-1)\Delta\varphi - (n-2)(n-1)|\nabla\varphi|^2\Bigr)$)
  - Proof (Lemma 5.1-1 から $A(X, Y) = \varphi_XY + \varphi_YX - g(X, Y)\nabla\varphi$（$\varphi_X = X(\varphi)$）で、$(\nabla_XA)(Y, Z) = \nabla^2\varphi(X, Y)Z + \nabla^2\varphi(X, Z)Y - g(Y, Z)\nabla_X\nabla\varphi$ である)
  - Example 5.1-2 (2 次元の共形変換：$n = 2$ では、$s = 2K$ で、Theorem 5.1-1 は $\tilde K = e^{-2\varphi}(K - \Delta\varphi)$ となる。平面 $\mathbb{R}^2$（$K = 0$）で、$\varphi = \log\dfrac{2}{1 + r^2}$ をとると、$\Delta\log(1 + r^2) = \dfrac{4}{(1 + r^2)^2}$ なので、$\Delta\varphi = -\dfrac{4}{(1 + r^2)^2}$ で、$\tilde K = \dfrac{(1 + r^2)^2}{4}\cdot\dfrac{4}{(1 + r^2)^2} = 1$ である。これが、ステレオ射影による単位球面の計量である。単位円板 $\{r < 1\}$ で、$\varphi = \log\dfrac{2}{1 - r^2}$ をとると、$\Delta\log(1 - r^2) = -\dfrac{4}{(1 - r^2)^2}$ なので、$\Delta\varphi = \dfrac{4}{(1 - r^2)^2}$、$\tilde K = -\dfrac{(1 - r^2)^2}{4}\cdot\dfrac{4}{(1 - r^2)^2} = -1$ で、ポアンカレ円板の計量である)
  - Corollary 5.1-1 (スカラー曲率の変換公式：$n \ge 3$、$\tilde g = u^{4/(n-2)}g$（$u > 0$）とすると、次が成り立つ。 $\tilde s = u^{-\frac{n+2}{n-2}}\bigl(-a_n\Delta u + s\,u\bigr), \qquad a_n = \frac{4(n-1)}{n-2}$ ここで、$a_n$ は次元だけで決まる定数である)
  - Proof ($\varphi = \dfrac{2}{n-2}\log u$ とおく)
  - Example 5.1-3 (球面のスカラー曲率：$\mathbb{R}^n$（$s = 0$）で、$u(x) = \Bigl(\dfrac{2}{1 + |x|^2}\Bigr)^{(n-2)/2}$ とすると、$\tilde g = u^{4/(n-2)}\delta = \dfrac{4}{(1 + |x|^2)^2}\delta$ は、ステレオ射影で単位球面 $S^n$ の計量である。Corollary 5.1-1 から、$\tilde s = -a_nu^{-(n+2)/(n-2)}\Delta u$ で、これを $n = 3, 4, 5$ で計算すると、$\tilde s = 6, 12, 20$、すなわち $n(n-1)$ となり、単位球面のスカラー曲率に一致する。また、定数 $u = c > 0$ のとき、$\tilde g = c^{4/(n-2)}g$ で、$\tilde s = c^{-4/(n-2)}s$ である。計量を $\lambda^2$ 倍すると、スカラー曲率は $\lambda^{-2}$ 倍になる)

- **2. 共形ラプラシアン**
  - Definition 5.1-1 (共形ラプラシアン：$n \ge 3$ 次元のリーマン多様体 $(M, g)$ に対し、次の作用素を共形ラプラシアン（conformal Laplacian）という。 $L_g = -a_n\Delta_g + s_g, \qquad a_n = \frac{4(n-1)}{n-2}$)
  - Example 5.1-4 (球面の共形ラプラシアン：単位球面 $S^3$ では、$a_3 = 8$、$s = 6$ で、固有値 $\lambda$（$-\Delta\varphi = \lambda\varphi$）の固有関数に対し、$L$ の固有値は $8\lambda + 6$ である。$S^3$ の固有値は $\lambda = 0, 3, 8, \ldots$（Proposition 2.2-2）なので、$L$ の固有値は $6, 30, 70, \ldots$ で、すべて正である。一般に、$S^n$ では、$L$ の固有値は $a_nl(l + n - 1) + n(n-1) > 0$ である)
  - Proposition 5.1-1 (共形ラプラシアンの共変性：$\tilde g = u^{4/(n-2)}g$ のとき、すべての $v \in C^\infty(M)$ について、次が成り立つ。 $L_{\tilde g}(v) = u^{-\frac{n+2}{n-2}}L_g(uv)$)
  - Proof (まず、$\tilde g = e^{2\varphi}g$ のラプラシアンを求める)
  - Example 5.1-5 (調和関数による共形変換：$M = \mathbb{R}^3$（$s = 0$）で、$u = 1 + x_1$（$x_1 > -1$）とすると、$\Delta u = 0$ である。$v = 1$ に Proposition 5.1-1 を使うと、$\tilde s = L_{\tilde g}(1) = u^{-5}L_g(u) = u^{-5}(-8\Delta u) = 0$ である。Theorem 5.1-1 で直接確かめると、$\varphi = 2\log u$ から、$\Delta\varphi = 2\Bigl(\dfrac{\Delta u}{u} - \dfrac{|\nabla u|^2}{u^2}\Bigr) = -\dfrac{2}{u^2}$、$|\nabla\varphi|^2 = \dfrac{4}{u^2}$ で、$\tilde s = u^{-4}\Bigl(0 - 2\cdot2\cdot\bigl(-\dfrac{2}{u^2}\bigr) - 1\cdot2\cdot\dfrac{4}{u^2}\Bigr) = u^{-4}\Bigl(\dfrac{8}{u^2} - \dfrac{8}{u^2}\Bigr) = 0$ で、一致する)
  - Remark (ワイル・テンソルと共形平坦性：共形変換で変化しない曲率の量として、ワイル・テンソル $W$（リーマン曲率テンソルから、リッチテンソルの寄与を引いたもの）があります)

### §5.2 ヤマベ問題
**内容:** 定式化、臨界指数のソボレフ不等式による取り扱い

- **1. ヤマベ方程式と変分的な定式化**
  - Definition 5.2-1 (ヤマベ問題とヤマベ方程式：$(M, g)$ に対し、$g$ に共形的で、スカラー曲率が定数の計量 $\tilde g = u^{4/(n-2)}g$（$u > 0$）を求める問題を、ヤマベ問題（Yamabe problem）という。Corollary 5.1-1 により、これは、次のヤマベ方程式（Yamabe equation）の、正の解 $u$ を求める問題と同値である。 $-a_n\Delta u + s\,u = \lambda\,u^{p-1}$ ここで、$\lambda$ は、$\tilde s$ の値（定数）である)
  - Example 5.2-1 (ヤマベ方程式の自明な解：単位球面 $S^n$ では、$s = n(n-1)$（定数）なので、$u \equiv 1$ が、$\lambda = n(n-1)$ のヤマベ方程式の解である。平坦なトーラス $T^n$（$s = 0$）では、$\lambda = 0$ のとき、ヤマベ方程式は $\Delta u = 0$ で、閉じた多様体上の調和関数は定数なので、解は定数 $u \equiv c$ に限り、$\tilde g = c^{4/(n-2)}g$ は、もとの計量の定数倍である)
  - Definition 5.2-2 (ヤマベ汎関数：$u \in H^1(M)\setminus\{0\}$ に対し、ヤマベ汎関数（Yamabe functional）を、次で定める。 $Q_g(u) = \frac{\displaystyle\int_M\bigl(a_n|\nabla u|^2 + s\,u^2\bigr)\mathrm{vol}_g}{\Bigl(\displaystyle\int_M|u|^p\,\mathrm{vol}_g\Bigr)^{2/p}}$)
  - Example 5.2-2 (球面でのヤマベ汎関数の値：単位球面 $S^n$ で、$u \equiv 1$ とすると、$\displaystyle\int(a_n\cdot0 + n(n-1)) = n(n-1)\,\mathrm{vol}(S^n)$、$\displaystyle\Bigl(\int1\Bigr)^{2/p} = \mathrm{vol}(S^n)^{(n-2)/n}$ で、$Q(1) = n(n-1)\,\mathrm{vol}(S^n)^{2/n}$ である。$\mathrm{vol}(S^3) = 2\pi^2 = 19.739$、$\mathrm{vol}(S^4) = 8\pi^2/3 = 26.319$、$\mathrm{vol}(S^5) = \pi^3 = 31.006$ から、$Q(1) = 43.823$（$n = 3$）、$61.562$（$n = 4$）、$78.997$（$n = 5$）である)
  - Proposition 5.2-1 (ヤマベ汎関数と全スカラー曲率：$u > 0$ が滑らかで、$\tilde g = u^{4/(n-2)}g$ のとき、次が成り立つ。 $Q_g(u) = \mathrm{vol}(\tilde g)^{-\frac{n-2}{n}}\int_M\tilde s\,\mathrm{vol}_{\tilde g}$ また、$Q_g$ の臨界点（正値）は、ヤマベ方程式の解である)
  - Proof ($\mathrm{vol}_{\tilde g} = u^{p}\mathrm{vol}_g$（計量が $u^{4/(n-2)}$ 倍で、$n/2$ 乗）で、$\tilde s = u^{-(n+2)/(n-2)}L_gu$ なので、$\tilde s\,\mathrm{vol}_{\tilde g} = u^{p - (n+2)/(n-2)}L_gu\,\mathrm{vol}_g = u\,L_gu\,\mathrm{vol}_g$（$p - \frac{n+2}{n-2} = 1$）である)
  - Definition 5.2-3 (ヤマベ定数：共形類 $[g]$ に対し、次の値をヤマベ定数（Yamabe constant）という。 $Y(M, [g]) = \inf\bigl\{Q_g(u) : u \in H^1(M)\setminus\{0\}\bigr\}$)
  - Example 5.2-3 (平坦トーラスのヤマベ定数：平坦トーラス $T^n$（$s = 0$）では、$Q(u) = \dfrac{a_n\int|\nabla u|^2}{\|u\|_p^2} \ge 0$ で、$u \equiv 1$ で $0$ になるので、$Y(T^n, [g_{\mathrm{flat}}]) = 0$ である)
  - Proposition 5.2-2 (ヤマベ定数の有限性：閉じた多様体 $(M, g)$ で、$Y(M, [g]) > -\infty$ である)
  - Proof (Corollary 2.1-1 により、$\|u\|_p^2 \le A\|\nabla u\|_2^2 + B\|u\|_2^2$ である)

- **2. 臨界指数でのコンパクト性の欠如**
  - Lemma 5.2-1 (劣臨界のコンパクト性：$2 \le q < p$ のとき、包含写像 $H^1(M) \to L^q(M)$ は、コンパクトである。$q = p$ では、連続だが、コンパクトでない)
  - Proof ($2 < q < p$ のとき、$H^1$ の有界な点列 $u_j$ から、Theorem 2.1-2 により、$L^2$ で収束する部分列をとる)
  - Example 5.2-4 (集中する泡の族：$\mathbb{R}^3$ 上で、$\lambda > 0$ に対し、$u_\lambda(x) = \dfrac{\lambda^{1/2}}{(\lambda^2 + |x|^2)^{1/2}}$ とおく（$n = 3$、$p = 6$）。$\displaystyle\int|u_\lambda|^6dx = 4\pi\int_0^\infty\frac{\lambda^3r^2}{(\lambda^2 + r^2)^3}dr = 4\pi\int_0^\infty\frac{t^2}{(1 + t^2)^3}dt = 4\pi\cdot\frac{\pi}{16} = \frac{\pi^2}{4}$ で、$\lambda$ によらない。$|\nabla u_\lambda|^2 = \dfrac{\lambda r^2}{(\lambda^2 + r^2)^3}$ から、$\displaystyle\int|\nabla u_\lambda|^2dx = 4\pi\int_0^\infty\frac{t^4}{(1 + t^2)^3}dt = 4\pi\cdot\frac{3\pi}{16} = \frac{3\pi^2}{4}$ で、これも $\lambda$ によらない。 $\lambda \to 0$ で、$u_\lambda$ は、$H^1$ ノルム（局所的に）有界で、原点に集中する。$\|u_\lambda\|_6$ は一定で、$L^6$ 収束しない（原点以外で $0$ に収束する）)

- **3. 劣臨界近似と存在定理**
  - Theorem 5.2-1 (劣臨界問題の解：$2 < q < p$ に対し、$\|u_q\|_q = 1$ で、$Q_q(u_q) = Y_q$ となる、滑らかな関数 $u_q > 0$ が存在する。$u_q$ は、次を満たす。 $-a_n\Delta u_q + s\,u_q = Y_q\,u_q^{q-1}$)
  - Proof ($Y_q$ は有限である（Proposition 5.2-2 と同様）。$\|u_j\|_q = 1$ かつ $Q_q(u_j) \to Y_q$ となる最小化列をとる。$|u_j|$ に置き換えても $Q_q$ は増えない（$|\nabla|u|| \le |\nabla u|$）ので、$u_j \ge 0$ としてよい)
  - Theorem 5.2-2 (トゥルーディンガー＝オーバンの定理：$(M, g)$ を $n \ge 3$ 次元の閉じたリーマン多様体とし、$Y(M, [g]) < Y(S^n, [g_{S^n}])$ を仮定する。このとき、ヤマベ方程式 $-a_n\Delta u + su = Y(M, [g])\,u^{p-1}$ の、滑らかな正の解 $u$ が存在し、$u$ は $Q_g$ の最小点である。とくに、$g$ と共形的で、スカラー曲率が定数 $Y(M, [g])\,\mathrm{vol}(\tilde g)^{-2/n}$ の計量 $\tilde g = u^{4/(n-2)}g$ が存在する)
  - Proof (概略を述べる。Theorem 5.2-1 の $u_q$（$\|u_q\|_q = 1$）を、$q \uparrow p$ で考える。$Y_q \to Y(M, [g])$ である（$q \mapsto Y_q$ の連続性）。 (ステップ 1: 一様な上からの評価) $\max u_q$ が、$q \to p$ で有界であることを示す)
  - Example 5.2-5 (球面と積多様体：Theorem 5.2-2 の仮定の右辺 $Y(S^n)$ は、Example 5.2-2 の $Q(1) = n(n-1)\mathrm{vol}(S^n)^{2/n}$ に等しい（次の節で示す）。$n = 3$ では $43.823$、$n = 4$ では $61.562$ である。仮定は、「$Y(M, [g])$ が球面のヤマベ定数より小さい」ことで、平坦なトーラス（$Y = 0$）や、負のスカラー曲率をもつ共形類（$Y < 0$）では、自動的に成り立つ。したがって、これらの場合に、ヤマベ問題が解ける)
  - Remark (ヤマベ問題の解決の歴史：ヤマベ（1960）は、問題を提起し、証明を試みましたが、微分の評価に誤りがありました。トゥルーディンガー（1968）は、$Y(M, [g]) \le 0$ の場合を解決しました（Theorem 5.2-2 の仮定が自明）)

### §5.3 ヤマベ不変量と球面の特別な役割
**内容:** ヤマベ不変量の定義、球面での最小化

- **1. 共形不変性と符号**
  - Proposition 5.3-1 (ヤマベ定数の共形不変性：$\tilde g = u^{4/(n-2)}g$（$u > 0$ は滑らか）のとき、$v > 0$ に対し、$Q_{\tilde g}(v) = Q_g(uv)$ である。したがって、$Y(M, [\tilde g]) = Y(M, [g])$ で、ヤマベ定数は共形類 $[g]$ だけで決まる)
  - Proof ($\mathrm{vol}_{\tilde g} = u^p\mathrm{vol}_g$ で、Proposition 5.1-1 から、$\displaystyle\int vL_{\tilde g}v\,\mathrm{vol}_{\tilde g} = \int vu^{-(n+2)/(n-2)}L_g(uv)u^p\,\mathrm{vol}_g = \int(uv)L_g(uv)\,\mathrm{vol}_g$ である（$p - \frac{n+2}{n-2} = 1$）)
  - Example 5.3-1 (球面と平坦な空間：$S^3 \setminus \{N\}$（$N$ は北極）は、ステレオ射影で $\mathbb{R}^3$ と共形的で、$g_{S^3} = u^4\delta$（$u = \sqrt{2}\,(1 + |x|^2)^{-1/2}$、Example 5.1-3）である。Proposition 5.3-1 により、$Q_{S^3}(1) = Q_\delta(u)$ で、$u = \sqrt2\,u_1$（Example 5.2-4 の $u_\lambda$ で $\lambda = 1$）なので、ソボレフ比が $Q_\delta(u_1) = 8 \times 5.478 = 43.823$ に等しく、$Q_{S^3}(1) = 43.823$ に一致する（Example 5.2-2）)
  - Proposition 5.3-2 (ヤマベ定数の符号：$L_g$ の最小固有値を $\mu_1(L_g)$ とする。このとき、$Y(M, [g])$ の符号は、$\mu_1(L_g)$ の符号に等しい。すなわち、$\mu_1 > 0$、$= 0$、$< 0$ に応じて、$Y > 0$、$= 0$、$< 0$ である)
  - Proof ($L_g$ は自己共役で、最小固有値は $\mu_1 = \min\dfrac{\int uL_gu}{\int u^2}$ である)
  - Corollary 5.3-1 (スカラー曲率の符号を決める共形変換：共形類 $[g]$ には、スカラー曲率が、至る所で正、零、負のいずれか（$\mu_1(L_g)$ の符号と同じ）である計量が含まれる)
  - Proof ($\varphi_1$ を、$L_g$ の第 1 固有関数（固有値 $\mu_1$）とする。$|\varphi_1|$ も、同じレイリー商を与えるので固有関数で、強最大値原理により $|\varphi_1| > 0$ である（符号が一定）。$\varphi_1 > 0$ としてよい)
  - Example 5.3-2 (符号の例：単位球面 $S^n$ では、$L = -a_n\Delta + n(n-1)$ の固有値は $a_nl(l+n-1) + n(n-1) > 0$（Example 5.1-4）で、$\mu_1 = n(n-1) > 0$ なので、$Y > 0$ である。平坦なトーラスでは $\mu_1 = 0$ で、$Y = 0$ である（Example 5.2-3）。閉じた双曲 3 次元多様体（$K = -1$、$s = -6$、一定）では、$L = -8\Delta - 6$ で、$\mu_1 = -6 < 0$ なので、$Y < 0$ である。積多様体 $S^1 \times S^2$（$S^1$ は平坦、$S^2$ は単位球面）では、$s = 2$ で一定、$\mu_1 = 2 > 0$ で、$Y > 0$ である)

- **2. ヤマベ不変量**
  - Definition 5.3-1 (ヤマベ不変量：閉じた多様体 $M$ に対し、その上のすべての共形類 $[g]$ にわたる $Y(M, [g])$ の上限を、ヤマベ不変量（Yamabe invariant）といい、$\sigma(M)$ で表す。 $\sigma(M) = \sup_{[g]}Y(M, [g])$)
  - Example 5.3-3 (ヤマベ不変量の符号：Proposition 5.3-2 と Corollary 5.3-1 により、$\sigma(M) > 0$ であることは、$M$ が正のスカラー曲率の計量をもつことと同値である。たとえば、$S^n$、$S^1 \times S^{n-1}$ では $\sigma > 0$ である。一方、トーラス $T^n$ は、正のスカラー曲率の計量をもたない（シェーン＝ヤウ、グロモフ＝ローソン）ので、$\sigma(T^n) \le 0$ で、平坦な共形類があるので $\sigma(T^n) = 0$ である)

- **3. 球面のヤマベ定数**
  - Theorem 5.3-1 (オーバンの不等式：任意の閉じたリーマン多様体 $(M, g)$（$\dim M = n \ge 3$）に対し、次が成り立つ。 $Y(M, [g]) \le Y(S^n)$)
  - Proof (概略を述べる。$x_0 \in M$ とし、$x_0$ のまわりの法座標で、$g_{ij} = \delta_{ij} + O(|x|^2)$ とする)
  - Example 5.3-4 (泡の試験関数のエネルギー：$n = 3$（$p = 6$）で、ユークリッド空間の泡 $b_\varepsilon = \sqrt\varepsilon/(\varepsilon^2 + |x|^2)^{1/2}$ では、$a_3\int|\nabla b_\varepsilon|^2 = 8 \cdot \dfrac{3\pi^2}{4} = 6\pi^2$、$\|b_\varepsilon\|_6^2 = (\pi^2/4)^{1/3}$ で、比は $\dfrac{6\pi^2}{(\pi^2/4)^{1/3}} = 43.823$（Example 5.2-4）で、$\varepsilon$ によらない。これは、$Y(S^3) = 43.823$ と等しい。したがって、$M$ の小さな領域に泡を置くと、$Q_g$ の値は、$43.823$ に近づく)
  - Theorem 5.3-2 (球面のヤマベ定数：単位球面 $S^n$ について、$Y(S^n) = n(n-1)\,\mathrm{vol}(S^n)^{2/n}$ で、最小値は、定数関数 $u \equiv 1$（およびその共形変換）で実現される)
  - Proof (概略を述べる)
  - Example 5.3-5 (球面のヤマベ定数の値：Example 5.2-2 の値から、$Y(S^3) = 43.823$、$Y(S^4) = 61.562$、$Y(S^5) = 78.997$ である。ほかの共形類との比較として、$S^1 \times S^{n-1}$ の積計量（長さ $2\pi T$ の円周）では、$Q(1) = s\cdot\mathrm{vol}^{2/n}$（$s = (n-1)(n-2)$）で、たとえば $n = 3$、$T = 1$ のとき、$\mathrm{vol} = 2\pi \cdot 4\pi = 8\pi^2 = 78.96$、$Q(1) = 2 \cdot 78.96^{2/3} = 36.81 < 43.823$ で、定理 5.3-1 に整合する（$Q(1)$ は上界の 1 つ）)
  - Remark (球面の特別な役割と正質量定理への橋渡し：$Y(M, [g]) = Y(S^n)$ となるのは、$(M, [g])$ が球面の標準的な共形類に共形同値である場合に限ります（オーバン、シェーン）)

### §5.4 正質量定理への展望
**内容:** スカラー曲率と質量、一般相対論との関係

- **1. 漸近的に平坦な計量と質量**
  - Definition 5.4-1 (漸近的に平坦な計量と ADM 質量：完備な $n$ 次元リーマン多様体 $(M, g)$（$n \ge 3$）が漸近的に平坦（asymptotically flat）であるとは、コンパクト集合 $K$ と微分同相 $M \setminus K \cong \mathbb{R}^n \setminus \overline{B_R}$ が存在して、この座標で、ある $q > (n-2)/2$ に対し、$g_{ij} - \delta_{ij} = O(|x|^{-q})$、$\partial g = O(|x|^{-q-1})$、$\partial^2g = O(|x|^{-q-2})$ が成り立ち、スカラー曲率が可積分であることをいう。このとき、ADM 質量（ADM mass）を、次で定める。 $m = \frac{1}{2(n-1)\omega_{n-1}}\lim_{r\to\infty}\int_{S_r}\bigl(\partial_jg_{ij} - \partial_ig_{jj}\bigr)\frac{x^i}{r}\,d\sigma$ ここで、$\omega_{n-1}$ は $S^{n-1}$ の面積、$S_r$ は半径 $r$ の球面である)
  - Example 5.4-1 (シュワルツシルト計量：$\mathbb{R}^3 \setminus \{0\}$ 上で、$g = u^4\delta$、$u = 1 + \dfrac{m}{2r}$（$m > 0$）をシュワルツシルト計量という。$u$ は調和（$\Delta\dfrac1r = 0$）なので、Corollary 5.1-1 により $s = -8u^{-5}\Delta u = 0$ である。質量を計算すると、$g_{ij} = u^4\delta_{ij}$ で、$\partial_jg_{ij} - \partial_ig_{jj} = \partial_iu^4 - 3\partial_iu^4 = -2\partial_iu^4$ である。$u^4 = 1 + \dfrac{2m}{r} + O(r^{-2})$ なので、$\partial_iu^4 = -\dfrac{2mx_i}{r^3} + O(r^{-3})$ で、積分は $\displaystyle\int_{S_r}(-2)\cdot\bigl(-\tfrac{2m}{r^2}\bigr)d\sigma = \dfrac{4m}{r^2}\cdot4\pi r^2 = 16\pi m$ である。$2(n-1)\omega_{n-1} = 4\cdot4\pi = 16\pi$ で、質量は $m$ である)
  - Example 5.4-2 (シュワルツシルトの地平面：球面 $\{|x| = r\}$ の面積は、$A(r) = 4\pi u^4r^2 = 4\pi\Bigl(1 + \dfrac{m}{2r}\Bigr)^4r^2$ で、$\dfrac{d}{dr}\bigl(u^2r\bigr) = \dfrac{(r + m/2)(r - m/2)}{r^2}$ なので、$r = m/2$ で極値をとり、そこで $u = 2$ である。球面 $\{|x| = m/2\}$ は極小曲面で、面積は $A = 4\pi\cdot16\cdot\dfrac{m^2}{4} = 16\pi m^2$ で、半径は $2m$ の球面（ガウス曲率 $K = 1/(4m^2)$）である。$m = 1$ では、$A = 50.27$ である)

- **2. 正質量定理**
  - Theorem 5.4-1 (共形平坦な場合の正質量定理：$u > 0$ を $\mathbb{R}^n$ 上の滑らかな関数とし、$g = u^{4/(n-2)}\delta$ が、スカラー曲率 $s \ge 0$ をもち、$|x| \to \infty$ で $u = 1 + A|x|^{2-n} + O(|x|^{1-n})$、$\partial u = \partial(A|x|^{2-n}) + O(|x|^{-n})$ を満たすとする。このとき、ADM 質量は $m = 2A \ge 0$ で、$m = 0$ となるのは、$u \equiv 1$（すなわち、$g$ が平坦）のときに限る)
  - Proof ($g_{ij} = u^{4/(n-2)}\delta_{ij} = (1 + h)\delta_{ij}$ とおくと、$h = \dfrac{4A}{n-2}|x|^{2-n} + O(|x|^{1-n})$ である)
  - Example 5.4-3 (滑らかな共形平坦な計量：$\mathbb{R}^3$ 上で、$u(x) = 1 + \varepsilon(1 + |x|^2)^{-1/2}$（$\varepsilon > 0$）をとる。$\Delta(1 + r^2)^{-1/2} = -3(1 + r^2)^{-5/2}$ なので、$-\Delta u = 3\varepsilon(1 + r^2)^{-5/2} > 0$ で、$s = -8u^{-5}\Delta u = 24\varepsilon u^{-5}(1 + r^2)^{-5/2} > 0$ である。$u = 1 + \varepsilon/r + O(r^{-3})$ なので、$A = \varepsilon$、$m = 2\varepsilon$ である。$\displaystyle\int_{\mathbb{R}^3}(-\Delta u) = 3\varepsilon\cdot4\pi\int_0^\infty\frac{r^2}{(1 + r^2)^{5/2}}dr = 12\pi\varepsilon\cdot\frac13 = 4\pi\varepsilon$ で、Theorem 5.4-1 の証明の公式 $A = \dfrac{1}{(n-2)\omega_{n-1}}\int(-\Delta u) = \dfrac{4\pi\varepsilon}{4\pi} = \varepsilon$ に一致する。$\varepsilon = 0.5$ では、$m = 1$ で、原点でのスカラー曲率は $s(0) = 24 \cdot 0.5 \cdot 1.5^{-5} = 1.580$ である)
  - Theorem 5.4-2 (正質量定理：$(M^n, g)$ を、漸近的に平坦で、スカラー曲率が $s \ge 0$ の完備なリーマン多様体とする（$n \le 7$、またはスピン多様体）。このとき、ADM 質量は $m \ge 0$ で、$m = 0$ となるのは、$(M, g)$ が $\mathbb{R}^n$ に等長なときに限る)
  - Proof (概略を、$n = 3$ の場合（シェーン＝ヤウ、1979）で述べる。$m < 0$ と仮定する。まず、遠方で、$g$ をシュワルツシルトの形（共形平坦、$s = 0$）に変形して、$m < 0$ のままにできる（共形変換で $s \ge 0$ を保つ）)
  - Proposition 5.4-1 (安定な極小曲面とスカラー曲率：$(M^3, g)$ 内の、安定な極小曲面 $\Sigma$ と、コンパクトな台をもつ関数 $f$ に対し、次が成り立つ。 $\int_\Sigma\bigl(|\nabla f|^2 + K_\Sigma f^2\bigr) \ge \frac{1}{2}\int_\Sigma\bigl(s_M + |A|^2\bigr)f^2$ ここで、$K_\Sigma$ は $\Sigma$ のガウス曲率である。したがって、$s_M \ge 0$ なら、$\displaystyle\int(|\nabla f|^2 + K_\Sigma f^2) \ge 0$ である)
  - Proof (安定性は、第二変分公式の拡張（一般のリーマン多様体では、$|A|^2$ に $\mathrm{Ric}(\nu, \nu)$ が加わる）により、$\displaystyle\int|\nabla f|^2 \ge \int\bigl(\mathrm{Ric}(\nu, \nu) + |A|^2\bigr)f^2$ である)
  - Example 5.4-4 (地平面での不等式：ユークリッド空間 $\mathbb{R}^3$（$s_M = 0$）の平面では、$K = 0$、$|A| = 0$ で、不等式は $\displaystyle\int|\nabla f|^2 \ge 0$ である。シュワルツシルトの地平面（Example 5.4-2、半径 $2m$ の球面）では、$s_M = 0$、$|A| = 0$（全測地的）、$K = 1/(4m^2)$ で、左辺は $\displaystyle\int|\nabla f|^2 + \dfrac{1}{4m^2}\int f^2 \ge 0$ で、右辺は $0$ なので、成り立つ。$f \equiv 1$ では、左辺は $\dfrac{16\pi m^2}{4m^2} = 4\pi$（ガウス＝ボンネの定理で $\int K = 4\pi$）である)

- **3. ヤマベ問題との関係**
  - Remark (正質量定理とヤマベ問題（シェーンの議論：$(M^n, g)$ を、閉じていて、球面の共形類でないものとし、$\mu_1(L_g) > 0$（$Y > 0$）とする)

---

## Chapter 6: リッチフロー入門
**テーマ:** リッチフローの基礎と、ハミルトンの初期の結果

### §6.1 リッチフローの定義と例
**内容:** 定義、球面の収縮、正規化されたフロー

- **1. リッチフローの定義**
  - Definition 6.1-1 (リッチフロー：閉じた多様体 $M$ 上のリーマン計量の滑らかな族 $g(t)$（$t \in [0, T)$）が、次を満たすとき、リッチフロー（Ricci flow）であるという。 $\frac{\partial}{\partial t}g(t) = -2\,\mathrm{Ric}\bigl(g(t)\bigr)$)
  - Example 6.1-1 (球面の収縮：$S^n$ の単位球面の計量を $g_0$ とすると、$\mathrm{Ric}(g_0) = (n-1)g_0$ である。$g(t) = c(t)g_0$（$c(0) = 1$）とおくと、リッチ曲率は定数倍で不変なので $\mathrm{Ric}(g(t)) = (n-1)g_0$ で、方程式は $c'(t) = -2(n-1)$ となる。したがって、$g(t) = (1 - 2(n-1)t)g_0$ で、これは、$t \to T = \dfrac{1}{2(n-1)}$ で、一点に縮む。$n = 3$ では、$T = \dfrac14$ で、$t = 0.1$ のとき $c = 0.6$、半径は $\sqrt{0.6} = 0.7746$、スカラー曲率は $s = \dfrac{n(n-1)}{c} = \dfrac{6}{0.6} = 10$、体積は $c^{3/2} = 0.4648$ 倍である)
  - Example 6.1-2 (平坦なトーラス、双曲多様体：平坦なトーラス $T^n$ では $\mathrm{Ric} = 0$ なので、$g(t) = g(0)$ は、時間によらない解（定常解）である。定曲率 $-1$ の閉じた双曲多様体では、$\mathrm{Ric} = -(n-1)g_0$ で、同様に $g(t) = (1 + 2(n-1)t)g_0$ となり、すべての $t \ge 0$ で存在して、広がり続ける。種数 $2$ の閉曲面（$n = 2$、面積 $4\pi$）では、$g(t) = (1 + 2t)g_0$ で、面積は $A(t) = 4\pi(1 + 2t)$ で、$t = 1$ では $12\pi$ である)
  - Proposition 6.1-1 (リッチフローの基本的な性質：$g(t)$ をリッチフロー、$\lambda > 0$、$\varphi: M \to M$ を微分同相とする。このとき、次が成り立つ。 (1) $\lambda g(t/\lambda)$ もリッチフローである（スケール不変性）。 (2) $\varphi^*g(t)$ もリッチフローである（微分同相不変性）。 (3) $\mathrm{Ric}(g_0) = \rho\,g_0$ ならば、$g(t) = (1 - 2\rho t)g_0$ はリッチフローである)
  - Proof ((1) $\tilde g(t) = \lambda g(t/\lambda)$ とおくと、$\partial_t\tilde g = (\partial_tg)(t/\lambda) = -2\mathrm{Ric}(g(t/\lambda))$ で、リッチ曲率は計量の定数倍で変わらないので、$= -2\mathrm{Ric}(\tilde g(t))$ である)

- **2. 曲率と体積の発展**
  - Lemma 6.1-1 (スカラー曲率の変分：計量の族 $g(t)$ が $\partial_tg = h$ を満たすとき、スカラー曲率の変化は、次で与えられる。 $\frac{\partial s}{\partial t} = -\Delta(\mathrm{tr}\,h) + \mathrm{div}\,\mathrm{div}\,h - \langle h, \mathrm{Ric}\rangle$)
  - Proof (概略を述べる。計量の変分 $h$ に対するレヴィ＝チヴィタ接続の変化 $\dot\Gamma^k_{ij} = \frac12g^{kl}(\nabla_ih_{jl} + \nabla_jh_{il} - \nabla_lh_{ij})$ は、テンソルである)
  - Theorem 6.1-1 (スカラー曲率と体積要素の発展：$g(t)$ がリッチフローのとき、スカラー曲率 $s$ と体積要素 $d\mu$ について、次が成り立つ。 $\frac{\partial s}{\partial t} = \Delta s + 2|\mathrm{Ric}|^2, \qquad \frac{\partial}{\partial t}d\mu = -s\,d\mu$ 特に、全体積 $V(t)$ について、$\displaystyle V'(t) = -\displaystyle\int_Ms\,d\mu$ である)
  - Proof ($h = -2\mathrm{Ric}$ を Lemma 6.1-1 に代入する)
  - Example 6.1-3 (球面での確認：Example 6.1-1 の $n = 3$ の球面では、$s(t) = \dfrac{6}{1 - 4t}$ で、$\dfrac{\partial s}{\partial t} = \dfrac{24}{(1-4t)^2}$ である。一方、$s$ は空間的に定数で $\Delta s = 0$、$|\mathrm{Ric}|_{g(t)}^2 = \dfrac{(n-1)^2n}{c^2} = \dfrac{12}{(1-4t)^2}$ なので、$2|\mathrm{Ric}|^2 = \dfrac{24}{(1-4t)^2}$ で一致する。$t = 0.1$ では、どちらも $24/0.36 = 66.67$ である。体積は $V = c^{3/2}V_0$ で、$V'/V = \dfrac{3}{2}\cdot\dfrac{-4}{1-4t} = -\dfrac{6}{1-4t} = -s$ である)
  - Corollary 6.1-1 (正のスカラー曲率のフロー：初期計量が $s > 0$ を満たすとき、リッチフローの存在する間、$s > 0$ が保たれ、体積 $V(t)$ は狭義単調減少である。また、存在時間 $T$ は、$T \le \dfrac{n}{2s_{\min}(0)}$ を満たし、有限である)
  - Proof (Theorem 6.3-1（次の節で示す）により、$s_{\min}(t) \ge \dfrac{s_{\min}(0)}{1 - 2s_{\min}(0)t/n} > 0$ なので、$s > 0$ が保たれる。したがって、Theorem 6.1-1 から、$V'(t) = -\int s\,d\mu < 0$ である)

- **3. 正規化されたリッチフロー**
  - Definition 6.1-2 (正規化されたリッチフロー：計量の族 $\hat g(\tau)$ が、次を満たすとき、正規化されたリッチフロー（normalized Ricci flow）であるという。 $\frac{\partial}{\partial\tau}\hat g = -2\,\mathrm{Ric}(\hat g) + \frac{2}{n}\,\hat r\,\hat g$ ここで、$\hat r = \dfrac{\int s\,d\mu}{\int d\mu}$ は、スカラー曲率の平均である)
  - Example 6.1-4 (球面は定常解：単位球面（$n = 3$）では、$\hat r = s = 6$ で、$-2\mathrm{Ric} + \dfrac{2}{3}\cdot6\,g = -4g + 4g = 0$ となり、単位球面は、正規化されたリッチフローの定常解である。一般の $n$ でも、$-2(n-1)g + \dfrac{2}{n}n(n-1)g = 0$ である)
  - Theorem 6.1-2 (正規化されたフローとの関係：$g(t)$ をリッチフローとし、$\psi(t) = \bigl(V_0/V(t)\bigr)^{2/n}$、$\displaystyle \tau(t) = \displaystyle\int_0^t\psi(u)\,du$ とおく。このとき、$\hat g(\tau) = \psi(t)g(t)$ は、体積 $V_0$ の、正規化されたリッチフローである)
  - Proof ($\dfrac{dt}{d\tau} = \dfrac1\psi$ で、$\partial_\tau\hat g = \dfrac1\psi(\psi'g + \psi\partial_tg) = \dfrac{\psi'}{\psi}g - 2\mathrm{Ric}(g)$ である)
  - Example 6.1-5 (球面での時間の変更：$n = 3$ の球面では、$V = c^{3/2}V_0$、$c = 1 - 4t$ で、$\psi = (V_0/V)^{2/3} = c^{-1}$ である。したがって、$\hat g = c^{-1}g = g_0$（定常解）で、新しい時間は $\displaystyle \tau = \displaystyle\int_0^t\frac{du}{1 - 4u} = -\frac14\log(1 - 4t)$ である。$t \to T = 1/4$ のとき $\tau \to \infty$ で、$t = 0.1$ では $\tau = 0.1277$、$t = 0.2$ では $\tau = 0.4024$ である。球面の有限時間での収縮は、正規化されたフローでは、無限時間をかけて定常解に近づく形になる)
  - Remark (リッチフローと熱方程式：調和座標では、$\mathrm{Ric}_{ij} = -\frac12g^{kl}\partial_k\partial_lg_{ij} + (\text{低階の項})$ なので、リッチフローは、$\partial_tg_{ij} = g^{kl}\partial_k\partial_lg_{ij} + \cdots$ という、計量の成分に関する、熱方程式に似た形になります)

### §6.2 短時間存在と一意性
**内容:** デタークの方法、放物型方程式としての取り扱い

- **1. リッチフローは放物型でない**
  - Lemma 6.2-1 (リッチ曲率の線形化：計量 $g$ を $g + \varepsilon h$ に変えたときのリッチ曲率の微分は、次で与えられる。 $D\mathrm{Ric}(h)_{ij} = \frac12\Bigl(-\nabla^k\nabla_kh_{ij} - \nabla_i\nabla_j\,\mathrm{tr}\,h + \nabla^k\nabla_ih_{jk} + \nabla^k\nabla_jh_{ik}\Bigr)$ ただし、共変微分の順序を交換したときに生じる曲率の項は、$h$ について $0$ 階の項として、含めない)
  - Proof (概略を述べる)
  - Proposition 6.2-1 (リッチフローの線形化は強放物型でない：$D(-2\mathrm{Ric})$ の最高階のシンボルは、余ベクトル $\xi$ に対し、対称テンソル $h$ を、次のテンソルに写す。 $\sigma_\xi(h)_{ij} = |\xi|^2h_{ij} + \xi_i\xi_j\,\mathrm{tr}\,h \quad - \xi_i\xi^kh_{kj} - \xi_j\xi^kh_{ki}$ 任意の $\eta$ に対して、$h = \xi\otimes\eta + \eta\otimes\xi$ のとき、$\sigma_\xi(h) = 0$ である。したがって、シンボルは単射ではなく、リッチフローは強放物型ではない)
  - Proof (Lemma 6.2-1 の 2 階の項で、$\nabla \to \xi$ と置き換えて、$-2$ 倍すると、前半の式を得る)
  - Example 6.2-1 (シンボルの核：$n = 2$ で、$\xi = (1, 0)$、$\eta = (0, 1)$ とすると、$h = \begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}$ で、$\mathrm{tr}\,h = 0$、$\xi^kh_{kj} = (0, 1)$ である。$|\xi|^2h = h$ で、$\xi_i\xi^kh_{kj} = \begin{pmatrix}0 & 1\\0 & 0\end{pmatrix}$、その転置は $\begin{pmatrix}0 & 0\\1 & 0\end{pmatrix}$ なので、$\sigma_\xi(h) = h - h = 0$ である。この $h$ は、$\xi\otimes\eta + \eta\otimes\xi$ の形で、平坦な計量 $\delta$ に対するベクトル場 $X$ のリー微分 $\mathcal{L}_X\delta = \partial_iX_j + \partial_jX_i$ の形をしている。実際、$\delta$ を微分同相 $\varphi_s$ で引き戻した計量は、すべて平坦でリッチ曲率が $0$ なので、$D\mathrm{Ric}(\mathcal{L}_X\delta) = 0$ である)

- **2. デタークの方法**
  - Definition 6.2-1 (リッチ＝デタルク・フロー：計量の族 $g(t)$ が、次を満たすとき、リッチ＝デタルク・フロー（Ricci–DeTurck flow）であるという。 $\frac{\partial g}{\partial t} = -2\,\mathrm{Ric}(g) + \mathcal{L}_Wg, \qquad W^k = g^{ij}\bigl(\Gamma^k_{ij} - \tilde\Gamma^k_{ij}\bigr)$ ここで、$\Gamma$ は $g$、$\tilde\Gamma$ は参照計量 $\tilde g$ のクリストッフェル記号で、$W$ は $g$ と $\tilde g$ から決まるベクトル場である)
  - Example 6.2-2 (球面ではリッチフローと一致する：単位球面の計量 $g_0$ を参照計量 $\tilde g = g_0$ にとり、$g(t) = c(t)g_0$ とする。定数倍では、クリストッフェル記号は変わらず、$\Gamma = \tilde\Gamma$ なので、$W = 0$ である。したがって、リッチ＝デタルク・フローは、リッチフローと同じ式 $c' = -2(n-1)$ に帰着し、$g(t) = (1 - 2(n-1)t)g_0$ はその解である)
  - Proposition 6.2-2 (リッチ＝デタルク・フローは強放物型：リッチ＝デタルク・フローの右辺の線形化は、最高階の項が $\nabla^k\nabla_kh_{ij}$（$= \Delta h_{ij}$）に一致する。したがって、方程式は、強放物型の準線形方程式である。さらに、恒等写像 $\mathrm{id}: (M, g) \to (M, \tilde g)$ の、第 4 章の意味でのテンション場 $\tau(\mathrm{id})$ について、$W = -\tau(\mathrm{id})$ である)
  - Proof ($W_j = g_{jk}g^{ab}(\Gamma^k_{ab} - \tilde\Gamma^k_{ab})$ の線形化は、最高階では $\delta W_j = g^{ab}\delta\Gamma_{jab} = \nabla^ah_{aj} - \frac12\nabla_j\mathrm{tr}\,h$ なので、$\mathcal{L}_Wg$ の最高階は、$\nabla_i(\mathrm{div}\,h)_j + \nabla_j(\mathrm{div}\,h)_i - \nabla_i\nabla_j\mathrm{tr}\,h$ である)

- **3. 短時間存在と一意性**
  - Theorem 6.2-1 (ハミルトンの短時間存在と一意性：閉じた多様体 $M$ 上の任意のリーマン計量 $g_0$ に対し、$\varepsilon > 0$ と、リッチフロー $g(t)$（$t \in [0, \varepsilon)$）で $g(0) = g_0$ となるものが存在する。この解は一意的で、$t > 0$ で滑らかである)
  - Proof (概略を述べる。参照計量を $\tilde g = g_0$ とする。 (存在) リッチ＝デタルク・フローは、Proposition 6.2-2 により強放物型の準線形方程式で、初期値 $\hat g(0) = g_0$ から出発する解 $\hat g(t)$ が、短時間、一意的に存在して、滑らかである（非線形放物型方程式の標準理論）)
  - Example 6.2-3 (球面の一意性：単位球面 $S^3$ から出発する解は、Theorem 6.2-1 により一意的である。Example 6.1-1 の $g(t) = (1 - 4t)g_0$ はリッチフローなので、これが唯一の解である。たとえば、$t = 0.1$ では $g(0.1) = 0.6\,g_0$ で、$t \to T = 0.25$ で、解は存在しなくなる)
  - Theorem 6.2-2 (最大存在時間と曲率の爆発：$g(t)$（$t \in [0, T)$）を、閉じた多様体上の、延長できない（最大の）リッチフローとする。$T < \infty$ ならば、次が成り立つ。 $\lim_{t\to T}\ \max_M|\mathrm{Rm}(g(t))|_{g(t)} = \infty$)
  - Proof (概略を述べる。曲率が $[0, T)$ で有界で、$|\mathrm{Rm}| \le K$ とすると、$\partial_tg = -2\mathrm{Ric}$ から、$e^{-2(n-1)Kt}g_0 \le g(t) \le e^{2(n-1)Kt}g_0$ となり、計量は $t \to T$ で、一様に同値な計量に収束する)
  - Example 6.2-4 (球面での曲率の爆発：単位球面 $S^n$ の、リッチフロー $g(t) = c\,g_0$（$c = 1 - 2(n-1)t$）では、断面曲率は $1/c$ で、$|\mathrm{Rm}|_g^2 = \dfrac{2n(n-1)}{c^2}$ である。$n = 3$ では、$|\mathrm{Rm}| = \dfrac{\sqrt{12}}{c} = \dfrac{3.464}{c}$ で、$t = 0.1$（$c = 0.6$）で $5.774$、$t = 0.2$（$c = 0.2$）で $17.32$ で、$t \to T = 0.25$ で無限大に発散する。Theorem 6.2-2 の主張どおり、$T$ は最大存在時間で、曲率は $T$ に向けて爆発する)
  - Remark (熱方程式との共通点と相違点：熱方程式と同じく、リッチフローの解は、初期値が滑らかなら、$t > 0$ で滑らかで、時間を逆向きにたどることは一般にできません。実際、$t < 0$ の向きでは、方程式は放物型の性質を失い、任意の計量から過去に向かう解が存在するとは限りません)
  - Remark (解の滑らかさと逆向きの時間：Theorem 6.2-1 の解は、初期値 $g_0$ が滑らかでなくても、連続的な場合には、$t > 0$ で滑らかになります（熱方程式と同様の平滑化効果）)

### §6.3 最大原理による曲率の評価
**内容:** テンソルの最大原理、ハミルトンの定理

- **1. スカラー曲率の最大値原理**
  - Theorem 6.3-1 (スカラー曲率の下限：$g(t)$（$t \in [0, T)$）を閉じた $n$ 次元多様体上のリッチフローとし、$y_0 = s_{\min}(0)$ とする。このとき、$y_0 > 0$ の場合は $t < \dfrac{n}{2y_0}$ で、$y_0 \le 0$ の場合は任意の $t$ で、次が成り立つ。 $s_{\min}(t) \ge \frac{y_0}{1 - 2y_0t/n}$ 特に、$s_{\min}(t)$ は、$t$ について非減少で、$y_0 > 0$ ならば、$T \le \dfrac{n}{2y_0}$ である)
  - Proof ($y(t) = \dfrac{y_0}{1 - 2y_0t/n}$ は、常微分方程式 $y' = \dfrac2ny^2$、$y(0) = y_0$ の解である)
  - Example 6.3-1 (球面と積多様体：$n = 3$ の単位球面では、$s_{\min}(0) = 6$ で、$s(t) = \dfrac{6}{1 - 4t}$ なので、Theorem 6.3-1 の右辺と一致する（等号）。$S^2 \times S^1$（$S^2$ は単位球面）では、$s_{\min}(0) = 2$ で、フローは $S^2$ の因子だけが縮み、$g(t) = (1 - 2t)g_{S^2} + g_{S^1}$、$s(t) = \dfrac{2}{1 - 2t}$ である。評価の右辺は $\dfrac{2}{1 - 4t/3}$ で、$T \le \dfrac{n}{2y_0} = \dfrac34$ を与えるが、実際の特異時刻は $T = \dfrac12$ で、不等式は成り立つ。$t = 0.2$ では、実際の値は $\dfrac{2}{0.6} = 3.333$、評価は $\dfrac{2}{1 - 0.2667} = 2.727$ である)

- **2. テンソルの最大値原理**
  - Lemma 6.3-1 (3 次元のリッチ曲率の発展方程式：3 次元のリッチフローで、リッチ曲率は、次を満たす。 $\frac{\partial}{\partial t}R_{ij} = \Delta R_{ij} + 3sR_{ij} - 6R_{ik}R^k{}_j + \bigl(2|\mathrm{Ric}|^2 - s^2\bigr)g_{ij}$)
  - Proof (概略を述べる。一般の次元では、リッチ曲率は $\partial_tR_{ij} = \Delta R_{ij} + 2R_{ikjl}R^{kl} - 2R_{ik}R^k{}_j$ を満たす（Lemma 6.1-1 の変分公式と、第二ビアンキ恒等式を使う）)
  - Example 6.3-2 (発展方程式の確認：単位球面 $S^3$ では、$R_{ij} = 2g_{0,ij}$（$g_0$ に関する定数で、$t$ によらない）なので、$\partial_tR_{ij} = 0$ である。右辺は、$t = 0$ で $s = 6$、$|\mathrm{Ric}|^2 = 12$、$R_{ik}R^k{}_j = 4g_{ij}$ から、$3\cdot6\cdot2 - 6\cdot4 + (2\cdot12 - 36) = 36 - 24 - 12 = 0$ （$g_{ij}$ の係数）で一致する。$S^2 \times S^1$ でも、$R_{ij}$ は $S^2$ の計量 $g_{S^2}$ に等しく $t$ によらないので、左辺は $0$ で、右辺の $S^2$ 方向の成分は、$t = 0$ で $s = 2$、$|\mathrm{Ric}|^2 = 2$ から、$3\cdot2\cdot1 - 6\cdot1 + (2\cdot2 - 4) = 0$、$S^1$ 方向は $0$ である)
  - Theorem 6.3-2 (テンソルの最大値原理：閉じた多様体上で、対称 2 テンソル $T_{ij}(t)$ が、$\partial_tT_{ij} = \Delta T_{ij} + \Phi_{ij}(T, g)$ を満たすとする。ここで、$\Phi$ は、$T$ と $g$ から、座標によらない形で作られる多項式で、すべての零ベクトル $v$（$T_{ij}v^j = 0$）について、$T \ge 0$ のとき、$\Phi_{ij}v^iv^j \ge 0$ を満たす。このとき、$T(0) \ge 0$ ならば、すべての $t$ で $T(t) \ge 0$ である)
  - Proof (概略を述べる。標準的な摂動（せつどう、わずかなずらし） $T_\varepsilon = T + \varepsilon(1 + Ct)g$（$C$ は十分大きい定数、$\varepsilon > 0$）を使って、$T_\varepsilon > 0$ が保たれることを示し、$\varepsilon \to 0$ とする)
  - Corollary 6.3-1 (リッチ曲率の非負性の保存：3 次元の閉じた多様体上のリッチフローで、$\mathrm{Ric}(g(0)) \ge 0$ ならば、すべての $t$ で $\mathrm{Ric}(g(t)) \ge 0$ である)
  - Proof (Lemma 6.3-1 の反応項は、$\Phi_{ij} = 3sR_{ij} - 6R_{ik}R^k{}_j + (2|\mathrm{Ric}|^2 - s^2)g_{ij}$ である)
  - Example 6.3-3 (零ベクトルをもつ例：$S^2 \times S^1$ では、$S^1$ 方向の単位ベクトル $v$ が、時刻によらず零ベクトルである（$\mathrm{Ric}(v, v) = 0$）。リッチ曲率の固有値は、時刻 $t$ で、$S^2$ 方向に $\lambda_2 = \lambda_3 = \dfrac{1}{1 - 2t}$、$S^1$ 方向に $\lambda_1 = 0$ で、$\Phi(v, v) = (\lambda_2 - \lambda_3)^2 = 0$ である。したがって、反応項は零ベクトルの方向に何も加えず、$\mathrm{Ric} \ge 0$ の境界が、そのまま保たれる。他方、リッチ曲率が異方的な（$\lambda_2 \ne \lambda_3$）計量では、$\Phi(v, v) > 0$ で、零ベクトルは、時間とともに正の方向に動く。たとえば、固有値 $(0, 1, 3)$ では、$\Phi(v, v) = (3 - 1)^2 = 4$ である)

- **3. ハミルトンの定理**
  - Theorem 6.3-3 (ハミルトンの定理：$M$ を、閉じた 3 次元多様体とし、リッチ曲率が正のリーマン計量 $g_0$ をもつとする。このとき、正規化されたリッチフローは、すべての $\tau \ge 0$ で存在して、$\tau \to \infty$ で、定曲率 $1$ の計量に（$C^\infty$ の位相で）収束する。特に、$M$ は、$S^3$ の有限群による商空間に微分同相である)
  - Proof (概略を述べる。 (1) Corollary 6.3-1 により、リッチ曲率の非負性が保たれる。強い最大値原理により、正のリッチ曲率 $\mathrm{Ric} > 0$ が保たれ、$s_{\min}(t) > 0$ から、Theorem 6.3-1 により、通常のリッチフローの存在時間 $T$ は有限である)
  - Example 6.3-4 (レンズ空間のフロー：レンズ空間 $L(p, 1) = S^3/\mathbb{Z}_p$ は、単位球面の商空間で、リッチ曲率は $\mathrm{Ric} = 2g$ である。Example 6.1-1 と同じ式で、$g(t) = (1 - 4t)g_0$、特異時刻 $T = 1/4$ で、体積は $V(t) = \dfrac{2\pi^2}{p}(1 - 4t)^{3/2}$ である。$p = 2$ では、$t = 0$ で $V = \pi^2 = 9.870$、$t = 0.1$ で $V = \pi^2\cdot0.4648 = 4.587$ である。正規化されたフローでは、これらは、体積 $\pi^2$ の定曲率 $1$ の計量で、定常的である（Example 6.1-5）)
  - Remark (次元と曲率の条件：ハミルトンの定理の条件（3 次元、リッチ曲率が正）は、使い方のうえで本質的です。3 次元では、曲率テンソルがリッチ曲率で書けるので（Lemma 6.3-1）、最大値原理が、固有値 3 個の不等式に帰着します)

### §6.4 特異点の形成と展望
**内容:** 特異点の例と、ペレルマンの仕事への接続（位相的な結果は低次元位相幾何学で扱う）

- **1. 特異点の分類と例**
  - Definition 6.4-1 (タイプ I とタイプ II の特異点：最大存在時間 $T < \infty$ のリッチフロー $g(t)$ について、次を満たすとき、タイプ I の特異点であるといい、そうでないときは、タイプ II の特異点であるという。 $\sup_{t\in[0,T)}\,(T - t)\max_M|\mathrm{Rm}(g(t))| < \infty$)
  - Example 6.4-1 (球面はタイプ I：単位球面 $S^n$ では、$c = 1 - 2(n-1)t = 2(n-1)(T - t)$ で、Example 6.2-4 により $|\mathrm{Rm}| = \dfrac{\sqrt{2n(n-1)}}{c}$ なので、$(T - t)|\mathrm{Rm}| = \sqrt{\dfrac{n}{2(n-1)}}$ は、時刻によらない定数である。$n = 3$ では $\sqrt{3/4} = 0.8660$ で、タイプ I である)
  - Proposition 6.4-1 (縮む円筒：$S^{n-1}$ の単位球面を $g_{S}$、$r_0 > 0$ とする。積計量 $g(t) = \bigl(r_0^2 - 2(n-2)t\bigr)g_S + dz^2$（$n \ge 3$）は、$S^{n-1} \times \mathbb{R}$ 上のリッチフローで、$T = \dfrac{r_0^2}{2(n-2)}$ で、球面の因子が一点に縮み、そのスカラー曲率は $s = \dfrac{(n-1)(n-2)}{r_0^2 - 2(n-2)t}$ である)
  - Proof ($S^{n-1}$ のリッチ曲率は $(n-2)g_S$ で、$\mathbb{R}$ の因子は平坦なので、積計量のリッチ曲率は、$(n-2)g_S \oplus 0$ である（定数倍で不変）)
  - Example 6.4-2 (3 次元の円筒の縮み：$n = 3$、$r_0 = 1$ では、$g(t) = (1 - 2t)g_{S^2} + dz^2$、$T = \dfrac12$ である。球面の因子の半径は、$t = 0$ で $1$、$t = 0.3$ で $\sqrt{0.4} = 0.6325$、$t = 0.45$ で $\sqrt{0.1} = 0.3162$ で、スカラー曲率は、それぞれ $2$、$5.0$、$20.0$ である。曲率の最大値は、$|\mathrm{Rm}| \sim 1/\rho$ で、$(T - t)|\mathrm{Rm}|$ が有界に留まる、タイプ I の特異点である)
  - Theorem 6.4-1 (首のくびれ：$S^{n+1}$（$n \ge 2$）の、回転対称で、十分細い首（ダンベル型）をもつ計量を初期値にとる。このとき、リッチフロー $g(t)$ は、有限時間 $T$ で特異点をもち、特異点は首で生じて、タイプ I である。特異点の近くを、曲率の大きさで拡大すると、$S^n \times \mathbb{R}$ の縮む円筒に収束する)
  - Proof (概略を述べる。回転対称な計量は、軸に沿った弧長 $x$ での、球面の半径 $\psi(x, t)$ で定まり、リッチフローは、$\psi$ についての放物型の方程式 $\psi_t = \psi_{xx} - (n-1)\dfrac{1 - \psi_x^2}{\psi}$ に、弧長のとり方の変化に由来する項を加えた形になる)
  - Example 6.4-3 (くびれの時刻の見積もり：$n = 2$（$S^3$ のダンベル型の計量）で、首の最小半径が $\psi_{\min} = 0.1$ のとき、円筒の模型 $\psi^2 = r_0^2 - 2(n-1)t = r_0^2 - 2t$ により、特異時刻は $T \approx \dfrac{r_0^2}{2} = 0.005$ である。首の半径が $0.02$ なら $T \approx 0.0002$ で、細い首ほど、速く（半径の 2 乗に比例する時間で）つぶれる)

- **2. ソリトン**
  - Definition 6.4-2 (勾配縮小ソリトン：リーマン多様体 $(M, g_0)$ と関数 $f: M \to \mathbb{R}$ が、定数 $\lambda > 0$ について、次を満たすとき、勾配縮小ソリトン（gradient shrinking soliton）であるという。 $\mathrm{Ric}(g_0) + \nabla^2f = \lambda g_0$)
  - Example 6.4-4 (ソリトンの例：単位球面 $S^n$ は、$f$ を定数として、$\lambda = n - 1$ のソリトンである（$\mathrm{Ric} = (n-1)g$）。円筒 $S^{k} \times \mathbb{R}$ は、$\mathrm{Ric} = (k-1)g_S \oplus 0$ で、$f = \dfrac{\lambda}{2}z^2$、$\lambda = k - 1$ とすると、$\nabla^2f = \lambda\,dz^2$ で、$\mathrm{Ric} + \nabla^2f = \lambda g_0$ を満たす。平坦な空間 $\mathbb{R}^n$ も、$f = \dfrac\lambda2|x|^2$ で、ソリトン（ガウス型）である)
  - Proposition 6.4-2 (ソリトンから得られる自己相似な解：$(M, g_0, f)$ を、定数 $\lambda$ の勾配縮小ソリトンとし、$\sigma(t) = 1 - 2\lambda t$ とおく。$\varphi_t$ を、ベクトル場 $\dfrac{1}{\sigma(t)}\nabla f$ が生成する微分同相の族（$\varphi_0 = \mathrm{id}$）とする。このとき、$g(t) = \sigma(t)\varphi_t^*g_0$ は、$t \in [0, \frac{1}{2\lambda})$ で、リッチフローである)
  - Proof ($\partial_tg = \sigma'\varphi_t^*g_0 + \sigma\varphi_t^*(\mathcal{L}_Xg_0)$（$X = \sigma^{-1}\nabla f$）で、$\mathcal{L}_Xg_0 = 2\sigma^{-1}\nabla^2f$、$\sigma' = -2\lambda$ より、$\partial_tg = -2\lambda\varphi_t^*g_0 + 2\varphi_t^*\nabla^2f = -2\varphi_t^*\bigl(\lambda g_0 - \nabla^2f\bigr)$ である)
  - Example 6.4-5 (円筒のソリトンの解：$S^2 \times \mathbb{R}$（$k = 2$、$\lambda = 1$、$f = \dfrac{z^2}{2}$）では、$\sigma = 1 - 2t$、$\dfrac{dz}{dt} = \dfrac{z}{1 - 2t}$ より、$\varphi_t(z) = \dfrac{z}{\sqrt{1 - 2t}}$ である。$\varphi_t^*dz^2 = \dfrac{dz^2}{1 - 2t}$ なので、$g(t) = (1 - 2t)g_{S^2} + dz^2$ で、Example 6.4-2 の解と一致する。$t = 0.3$ では、$\sigma = 0.4$ で、$\varphi_{0.3}(z) = 1.581z$ である)

- **3. ペレルマンへの接続**
  - Definition 6.4-3 (ペレルマンの $\mathcal{W}$ エントロピー：閉じた多様体 $M$ 上の計量 $g$、関数 $f$、正の数 $\tau$ に対し、次で定める。 $\mathcal{W}(g, f, \tau) = \int_M\Bigl[\tau\bigl(s + |\nabla f|^2\bigr) + f - n\Bigr] \times\frac{e^{-f}}{(4\pi\tau)^{n/2}}\,d\mu$ ここで、$f$ は、$\displaystyle\int_M(4\pi\tau)^{-n/2}e^{-f}d\mu = 1$ を満たすものとする)
  - Example 6.4-6 (3 次元球面のエントロピー：単位球面 $S^3$ では、$f$ を定数、$\tau = \dfrac14$ とする。体積は $V = 2\pi^2 = 19.739$、$4\pi\tau = \pi$ で、正規化条件は $e^{-f}V = \pi^{3/2}$、すなわち $f = \log\dfrac{V}{\pi^{3/2}} = 1.2655$ である。$s = 6$ なので、$\mathcal{W} = \dfrac14\cdot6 + 1.2655 - 3 = -0.2345$ である。リッチフロー（$g(t) = (1 - 4t)g_0$、$\tau = T - t = \dfrac{1-4t}{4}$）に沿った $t = 0.1$（$\tau = 0.15$、$s = 10$、$V = 9.174$）では、$\tau s = 1.5$、$f = \log\dfrac{9.174}{(4\pi\cdot0.15)^{3/2}} = 1.2655$ で、$\mathcal{W} = -0.2345$ と、時刻によらない)
  - Theorem 6.4-2 (ペレルマンの単調性公式：$g(t)$ をリッチフロー、$\tau = T - t$ とし、$f(t)$ が、共役熱方程式 $\partial_tf = -\Delta f + |\nabla f|^2 - s + \dfrac{n}{2\tau}$ を満たし、正規化条件を保つとする。このとき、次が成り立つ。 $\frac{d}{dt}\mathcal{W} = 2\tau\int_M\Bigl|\mathrm{Ric} + \nabla^2f - \frac{1}{2\tau}g\Bigr|^2\frac{e^{-f}}{(4\pi\tau)^{n/2}}\,d\mu \ge 0$ 等号は、$\mathrm{Ric} + \nabla^2f = \dfrac{1}{2\tau}g$、すなわち、$g$ が勾配縮小ソリトン（Definition 6.4-2）のときに限る)
  - Proof (概略を述べる。$\mathcal{W}$ の被積分関数の時間微分を、Theorem 6.1-1 の $\partial_ts = \Delta s + 2|\mathrm{Ric}|^2$ と、$\partial_td\mu = -s\,d\mu$、共役熱方程式から、直接計算する)
  - Example 6.4-7 (等号の場合：単位球面 $S^3$ では、$t = 0$、$\tau = \dfrac14$、$f$ は定数で、$\mathrm{Ric} + \nabla^2f - \dfrac{1}{2\tau}g = 2g - 2g = 0$ である。したがって、右辺は $0$ で、$\mathcal{W}$ は定数である（Example 6.4-6 の値）。球面でない例として、円筒 $S^2 \times \mathbb{R}$ では、Example 6.4-4 で $f = z^2/2$ であり、$\mathrm{Ric} + \nabla^2f - \dfrac{1}{2\tau}g = 0$ が、$\tau = \dfrac12$（$\lambda = \dfrac{1}{2\tau} = 1$）で成り立つ)
  - Remark (ペレルマンの仕事の道筋：ペレルマンは、(1) $\mathcal{W}$ の単調性から、フローが任意の時刻で局所的につぶれないこと（局所非崩壊定理）を示し、(2) 特異点の拡大極限が、時間について過去に向けて存在する解（古代解）で、非崩壊で曲率が非負のものになることを示し、(3) 特異点の周りで、多様体を切って球状の部分を貼り付けるリッチフロー付き手術（surgery）を構成しました)
