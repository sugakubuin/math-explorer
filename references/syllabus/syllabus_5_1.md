# 5-1: 調和解析

**前提科目:** 3-5（微分方程式II）、4-1（関数解析）

---

## Chapter 1: フーリエ解析の深化
**テーマ:** $L^p$フーリエ変換・リース＝トーリンの補間定理・ハウスドルフ＝ヤングの不等式

### §1.1 $L^1$と$L^2$のフーリエ変換の復習と統合
**内容:** $L^1+L^2$上へのフーリエ変換の拡張、リーマン＝ルベーグの補題の精密化（減衰の速さと滑らかさ）、$L^1$から$C_0$への写像が全射でないこと

- **1. $L^1 + L^2$ 上のフーリエ変換**
  - Definition 1.1-1 ($L^1 + L^2$ 上のフーリエ変換：$L^1 + L^2$ を、$f = f_1 + f_2$（$f_1 \in L^1(\mathbb{R}^n)$、$f_2 \in L^2(\mathbb{R}^n)$）と書ける可測関数全体とし、$L^1 + L^2$ 空間（sum space）という。 $f_1 \in L^1$ の変換を $\mathcal{F}_1 f_1 = \hat{f_1}$（積分による定義）とし、$f_2 \in L^2$ の変換 $\mathcal{F}_2 f_2$ を、$L^1 \cap L^2$ 上の変換の $L^2$ への唯一の連続拡張とする。$f = f_1 + f_2$ に対して、次で定まる関数を、$f$ のフーリエ変換といい、$\hat{f}$ または $\mathcal{F}f$ と書く。 $\hat{f} = \mathcal{F}_1 f_1 + \mathcal{F}_2 f_2$)
  - Example 1.1-1 ($L^1 + L^2$ の関数の変換：$n = 1$ とし、$f(x) = e^{-|x|} + \dfrac{\sin x}{x}$ を考える。第 1 項は $L^1$ に、第 2 項は $L^2$ に属する（$L^1$ には属さない）。フーリエ解析で求めたとおり、$e^{-|x|}$ の変換は $2/(1+\xi^2)$ で、$\sin x / x$ の変換は $\pi \mathbf{1}_{[-1, 1]}(\xi)$ である。よって、次が成り立つ。 $\hat{f}(\xi) = \frac{2}{1 + \xi^2} + \pi \mathbf{1}_{[-1, 1]}(\xi)$ $\hat{f}$ は $\xi = \pm 1$ で不連続なので、$C_0$ に属さない。変換の値域が、$C_0 + L^2$ になることが、この例からわかる)
  - Proposition 1.1-1 ($L^1 + L^2$ 上の変換の基本性質：(1) $f \in L^1 + L^2$ の変換 $\hat{f}$ は、分解 $f = f_1 + f_2$ のとり方によらずに定まる。 (2) $\mathcal{F} : L^1 + L^2 \to C_0 + L^2$ は線形で、$\hat{f} = 0$（ほとんどすべての $\xi$ で）ならば $f = 0$（ほとんどすべての $x$ で）である)
  - Proof ((1) $f_1 + f_2 = g_1 + g_2$ とすると、$f_1 - g_1 = g_2 - f_2$ は $L^1 \cap L^2$ に属する)

- **2. リーマン＝ルベーグの補題の精密化**
  - Theorem 1.1-1 (リーマン＝ルベーグの補題の精密化：$f \in L^1(\mathbb{R}^n)$ とし、$\omega_1(f; h) = \displaystyle \sup_{|y| \le h} \|f(\cdot + y) - f\|_1$ とおく。 (1) $\xi \ne 0$ ならば、次が成り立つ。 $|\hat{f}(\xi)| \le \frac{1}{2}\, \omega_1\!\left(f; \frac{\pi}{|\xi|}\right)$ (2) ある $A > 0$、$0 < \alpha \le 1$ について $\omega_1(f; h) \le A h^{\alpha}$ ならば、次が成り立つ。 $|\hat{f}(\xi)| \le \frac{A}{2} \left( \frac{\pi}{|\xi|} \right)^{\alpha}$)
  - Proof ((1) $\xi \ne 0$ とし、$y = \pi \xi / |\xi|^2$ とおく。$|y| = \pi / |\xi|$ で、$y \cdot \xi = \pi$ である。積分変数を $x \to x + y$ と取り替えると、次を得る)
  - Example 1.1-2 (指数関数の減衰評価：$n = 1$、$f(x) = e^{-|x|}$ とする。$f$ は連続で、区間ごとに微分可能であり、$\|f'\|_1 = 2$ なので、$\|f(\cdot + h) - f\|_1 \le h \|f'\|_1 = 2h$ である。Theorem 1.1-1 (2) で $A = 2$、$\alpha = 1$ とすると、$|\hat{f}(\xi)| \le \pi / |\xi|$ を得る。実際の値は $\hat{f}(\xi) = 2/(1 + \xi^2)$ なので、$\xi = 10$ では、評価が $\pi/10 \approx 0.314$、実際の値が $2/101 \approx 0.0198$ である)

- **3. 変換の値域と連続関数の空間**
  - Theorem 1.1-2 ($L^1$ の変換の値域：$n = 1$ とする。$\mathcal{F} : L^1(\mathbb{R}) \to C_0(\mathbb{R})$ は単射で、全射でない)
  - Proof (単射性は、$\hat{f} = 0$ ならば、反転公式（3-4 フーリエ解析の Theorem 4.3-1 (4)）により $f = 0$ となることから従う。全射でないことを示す)
  - Example 1.1-3 (値域に入らない連続関数：Theorem 1.1-2 の関数 $g$ は、$\xi \to \infty$ で $1/\log \xi$ の遅さで 0 に収束する。$\xi = 100$ では $g(100) = 1/\log(e + 100) \approx 0.216$ で、$\xi = 10^6$ でも $g \approx 0.072$ にすぎない。可積分関数の変換は、リーマン＝ルベーグの補題により 0 に収束するが、その収束の速さには、下限がない（どれだけ遅くてもよい）ことが、この例から読み取れる)
  - Corollary 1.1-1 (変換の逆評価の不成立：$n = 1$ とする。$L^1(\mathbb{R})$ のすべての $f$ について $\|f\|_1 \le C \|\hat{f}\|_\infty$ となる定数 $C$ は存在しない)
  - Proof (そのような $C$ があるとする。$\mathcal{F} : L^1 \to C_0$ は有界な単射で、$\|f\|_1 \le C \|\hat{f}\|_\infty$ から、値域が閉集合になる（$\hat{f}_k$ がコーシー列ならば、$f_k$ もコーシー列で、$L^1$ の完備性により収束する）)
  - Remark (関数解析での読み方：Corollary 1.1-1 は、開写像定理（関数解析）の形で読めます。全単射な有界作用素の逆は有界ですが、$\mathcal{F} : L^1 \to C_0$ は単射で値域が稠密なのに、全射でないので、逆写像が連続でないのです)

### §1.2 リース＝トーリンの補間定理
**内容:** 三線定理と複素補間法による$L^p$有界性の補間定理の証明

- **1. アダマールの三線定理**
  - Lemma 1.2-1 (アダマールの三線定理：$F$ を、閉じた帯 $\{ 0 \le \mathrm{Re}\, z \le 1 \}$ 上で有界かつ連続で、内部で正則な関数とする。$M_0, M_1 > 0$ について、すべての実数 $t$ で $|F(it)| \le M_0$、$|F(1 + it)| \le M_1$ ならば、$0 \le x \le 1$ とすべての $t$ について、次が成り立つ。 $|F(x + it)| \le M_0^{1 - x} M_1^{x}$)
  - Proof ($G(z) = F(z)\, M_0^{z - 1} M_1^{-z}$ とおく。$|M_0^{z-1}| = M_0^{\mathrm{Re}\, z - 1}$ なので、$|G(it)| = |F(it)| / M_0 \le 1$、$|G(1 + it)| = |F(1+it)| / M_1 \le 1$ である)
  - Example 1.2-1 (三線定理の確認：$F(z) = e^{z^2}$ は、帯で有界かつ正則である。$z = x + it$ のとき $|F(z)| = e^{x^2 - t^2}$ なので、$|F(it)| = e^{-t^2} \le 1 = M_0$、$|F(1 + it)| = e^{1 - t^2} \le e = M_1$ である。Lemma 1.2-1 の評価は $|F(x + it)| \le e^{x}$ で、実際に $e^{x^2 - t^2} \le e^{x^2} \le e^{x}$（$0 \le x \le 1$）が成り立つ。$t = 0$ では、$x = 0, 1$ のとき等号になる)

- **2. 補間定理の主張と証明**
  - Theorem 1.2-1 (リース＝トーリンの補間定理：$1 \le p_0, p_1 \le \infty$、$1 \le q_0, q_1 \le \infty$ とし、$T$ は単関数上の線形作用素で、すべての単関数 $f$ について、次を満たすとする。 $\|Tf\|_{q_0} \le M_0 \|f\|_{p_0}, \qquad \|Tf\|_{q_1} \le M_1 \|f\|_{p_1}$ $0 < \theta < 1$ に対して、$p$、$q$ を次で定める。 $\frac{1}{p} = \frac{1 - \theta}{p_0} + \frac{\theta}{p_1}, \qquad \frac{1}{q} = \frac{1 - \theta}{q_0} + \frac{\theta}{q_1}$ $p < \infty$ ならば、すべての単関数 $f$ について、次が成り立つ。 $\|Tf\|_q \le M_0^{1 - \theta} M_1^{\theta}\, \|f\|_p$ 特に、$T$ は $L^p$ から $L^q$ への有界作用素に一意に拡張される)
  - Proof ($M_0$ または $M_1$ が 0 のときは、$T = 0$ である。以下 $M_0, M_1 > 0$ とし、$M = M_0^{1-\theta} M_1^{\theta}$ とおく)
  - Example 1.2-2 (行列の補間：$\mathbb{C}^2$ に数え上げ測度を入れ、行列 $T = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ を考える。成分の絶対値の最大が 1 なので、$\|Tf\|_\infty \le \|f\|_1$（$p_0 = 1$、$q_0 = \infty$、$M_0 = 1$）である。また $T^{\top} T = 2I$ なので、$\|Tf\|_2 = \sqrt{2} \|f\|_2$（$p_1 = q_1 = 2$、$M_1 = \sqrt{2}$）である。 $\theta = 1/2$ とすると、$1/p = \tfrac{1}{2} \cdot 1 + \tfrac{1}{2} \cdot \tfrac{1}{2} = \tfrac{3}{4}$、$1/q = \tfrac{1}{2} \cdot 0 + \tfrac{1}{2} \cdot \tfrac{1}{2} = \tfrac{1}{4}$ で、$p = 4/3$、$q = 4$ である。Theorem 1.2-1 により、$\|Tf\|_4 \le 2^{1/4} \|f\|_{4/3}$ である。$f = (1, 0)$ では $Tf = (1, 1)$ で、$\|Tf\|_4 = 2^{1/4}$、$\|f\|_{4/3} = 1$ なので、評価は等号で成り立ち、定数 $2^{1/4}$ は改善できない)
  - Corollary 1.2-1 (ノルムの対数凸性：$T$ を、Theorem 1.2-1 と同じ設定の線形作用素とし、$\|T\|_{p \to q}$ を、$L^p$ から $L^q$ への作用素ノルム（有界でなければ $\infty$）とする。このとき、$(1/p, 1/q)$ の関数 $\log \|T\|_{p \to q}$ は凸である。すなわち、$0 < \theta < 1$ と、$p < \infty$ となる 2 点について、次が成り立つ。 $\|T\|_{p \to q} \le \|T\|_{p_0 \to q_0}^{1 - \theta} \quad \times \|T\|_{p_1 \to q_1}^{\theta}$)
  - Proof ($M_0 = \|T\|_{p_0 \to q_0}$、$M_1 = \|T\|_{p_1 \to q_1}$ が有限のときは、Theorem 1.2-1 そのものである。どちらかが $\infty$ のときは、右辺が $\infty$ になるので、主張は明らかである)
  - Remark (補間の歴史と他の補間法：M. リースは 1926 年に、非負の核をもつ作用素について、この型の定理を示しました。G. O. トーリンは 1939 年に、複素関数論を使う、ここでの証明を与え、一般の線形作用素に拡張しました)

### §1.3 ハウスドルフ＝ヤングの不等式
**内容:** フーリエ変換の$L^p$から$L^{p'}$への有界性の証明、ヤングの畳み込み不等式

- **1. $L^p$ 関数のフーリエ変換**
  - Lemma 1.3-1 ($L^p$ と $L^1 + L^2$：$1 \le p \le 2$ ならば、$L^p(\mathbb{R}^n) \subset L^1(\mathbb{R}^n) + L^2(\mathbb{R}^n)$ である)
  - Proof ($f \in L^p$ に対して、$f = f \mathbf{1}_{\{|f| > 1\}} + f \mathbf{1}_{\{|f| \le 1\}}$ と分ける。$|f| > 1$ では $|f| \le |f|^p$（$p \ge 1$）なので、第 1 項の $L^1$ ノルムは $\|f\|_p^p$ 以下である)
  - Example 1.3-1 ($L^p$ に入らない $L^1 + L^2$ の関数：$n = 1$、$f(x) = |x|^{-3/4}$ とする。$|x| < 1$ の部分は $\displaystyle \int_{-1}^{1} |x|^{-3/4}\, dx = 8$ で、$L^1$ に属する。$|x| \ge 1$ の部分は $\displaystyle \int_{|x| \ge 1} |x|^{-3/2}\, dx = 4$ で、$L^2$ に属する。よって $f \in L^1 + L^2$ である。一方、$\displaystyle \int |x|^{-3p/4}\, dx$ は、$p \ge 4/3$ なら原点で、$p \le 4/3$ なら無限遠で発散するので、$f$ はどの $L^p$ にも属さない)
  - Theorem 1.3-1 (ハウスドルフ＝ヤングの不等式：$1 \le p \le 2$ とし、$p' = p/(p-1)$ を共役指数とする。$f \in L^p(\mathbb{R}^n)$ ならば、$\hat{f} \in L^{p'}(\mathbb{R}^n)$ であり、次が成り立つ。 $\|\hat{f}\|_{p'} \le (2\pi)^{n/p'}\, \|f\|_p$)
  - Proof ($p = 1$（$p' = \infty$）は、$|\hat{f}| \le \|f\|_1$ である。$p = 2$ は、プランシュレルの等式 $\|\hat{f}\|_2 = (2\pi)^{n/2} \|f\|_2$ である。$1 < p < 2$ とする)
  - Example 1.3-2 (ガウス関数での確認：$n = 1$、$f(x) = e^{-x^2/2}$、$p = 4/3$（$p' = 4$）とする。$\hat{f}(\xi) = \sqrt{2\pi}\, e^{-\xi^2/2}$ なので、次のように計算できる。 $\|\hat{f}\|_4 = \sqrt{2\pi} \left( \int e^{-2\xi^2} d\xi \right)^{1/4} = \sqrt{2\pi}\, (\pi/2)^{1/8} \approx 2.652$ 一方、$\|f\|_{4/3} = (3\pi/2)^{3/8}$ で、Theorem 1.3-1 の右辺は $(2\pi)^{1/4} (3\pi/2)^{3/8} \approx 2.831$ である。不等式は成り立つが、等号ではない。補間で得られる定数は、ガウス関数でも最良でないことが、この例からわかる)

- **2. ヤングの畳み込み不等式**
  - Theorem 1.3-2 (ヤングの畳み込み不等式：$1 \le p, q, r \le \infty$ が次を満たすとする。 $\frac{1}{p} + \frac{1}{q} = 1 + \frac{1}{r}$ $f \in L^p(\mathbb{R}^n)$、$g \in L^q(\mathbb{R}^n)$ ならば、$f * g(x) = \displaystyle \int f(x - y)\, g(y)\, dy$ はほとんどすべての $x$ で定まり、次が成り立つ。 $\|f * g\|_r \le \|f\|_p\, \|g\|_q$)
  - Proof ($q = 1$、$r = \infty$（このとき $p = \infty$）のときは、ヘルダーの不等式の $L^\infty$ と $L^1$ の場合である。以下はそれ以外のときで、$1/p > 0$ である。 $g \in L^q$ を固定し、単関数 $f$ に対して $Tf = f * g$ とおく。端の評価を 2 つ示す)
  - Example 1.3-3 (ヤングの不等式の数値確認：$n = 1$、$f = g = \mathbf{1}_{[0, 1]}$、$p = q = 4/3$ とすると、$1/p + 1/q = 3/2 = 1 + 1/r$ より $r = 2$ である。$f * g(x) = \max(\min(x, 2 - x), 0)$ は三角形の関数で、次が成り立つ。 $\|f * g\|_2^2 = 2 \int_0^1 x^2\, dx = \frac{2}{3}$ よって $\|f * g\|_2 = \sqrt{2/3} \approx 0.816$ で、これは $\|f\|_{4/3} \|g\|_{4/3} = 1$ 以下である)

- **3. 指数の限界**
  - Proposition 1.3-1 (ハウスドルフ＝ヤングの不等式の限界：$1 \le p, q \le \infty$ とする。ある定数 $C$ が存在して、すべての $f \in \mathcal{S}(\mathbb{R}^n)$ について $\|\hat{f}\|_q \le C \|f\|_p$ が成り立つならば、$q = p'$ かつ $1 \le p \le 2$ である)
  - Proof ((i) スケール変換：$f_\lambda(x) = f(\lambda x)$（$\lambda > 0$）とすると、$\|f_\lambda\|_p = \lambda^{-n/p} \|f\|_p$、$\widehat{f_\lambda}(\xi) = \lambda^{-n} \hat{f}(\xi / \lambda)$ で、$\|\widehat{f_\lambda}\|_q = \lambda^{-n + n/q} \|\hat{f}\|_q$ である)
  - Example 1.3-4 ($p > 2$ の例：$p = 4$、$q = 4/3$ とする。(i) の関係 $q = p'$ は成り立つが、(ii) により、不等式は成り立たない。実際、$f_a$ の変換は $\|\widehat{f_a}\|_{4/3} = c\, (1 + a^2)^{-1/4 + 3/8} = c\, (1 + a^2)^{1/8}$ で、$a \to \infty$ で発散するのに対し、$\|f_a\|_4$ は一定である。$p > 2$ の関数の変換が関数にならないことは、超関数の理論（第 3 章）で扱う)
  - Remark (最良定数とベックナーの定理：Example 1.3-2 で見たように、補間で得られる定数 $(2\pi)^{n/p'}$ は最良ではありません)

### §1.4 マルチンケヴィッチの補間定理
**内容:** 弱型有界性からの強型有界性の導出

- **1. 分布関数と弱 $L^p$**
  - Definition 1.4-1 (分布関数と弱 $L^p$：可測関数 $f$ に対して、$t > 0$ における分布関数（ぶんぷかんすう、distribution function）を、次で定める。 $\lambda_f(t) = \bigl|\{x : |f(x)| > t\}\bigr|$ $1 \le p < \infty$ に対して、次の量が有限である可測関数 $f$ の全体を弱 $L^p$ 空間（weak $L^p$）$L^{p,\infty}$ という。 $\|f\|_{p,\infty} = \sup_{t > 0}\, t\, \lambda_f(t)^{1/p}$)
  - Example 1.4-1 ($1/x$ の分布関数：$n = 1$、$f(x) = 1/x$（$x \ne 0$）とする。$|f(x)| > t$ となるのは $0 < |x| < 1/t$ のときで、$\lambda_f(t) = 2/t$ である。よって $t\, \lambda_f(t) = 2$ で、$\|f\|_{1,\infty} = 2$ である。一方、$\displaystyle \int |f|\, dx = \infty$ なので、$f \notin L^1$ である。このように、$L^1 \subsetneq L^{1,\infty}$ である)
  - Proposition 1.4-1 (分布関数による表示とチェビシェフの不等式：$1 \le p < \infty$ とする。可測関数 $f$ について、次が成り立つ。 $\|f\|_p^p = p \int_0^\infty t^{p-1} \lambda_f(t)\, dt$ 特に、$\lambda_f(t) \le \|f\|_p^p / t^p$ であり、$L^p \subset L^{p,\infty}$ かつ $\|f\|_{p,\infty} \le \|f\|_p$ である)
  - Proof ($\displaystyle |f(x)|^p = p \displaystyle \int_0^{|f(x)|} t^{p-1}\, dt = p \int_0^\infty t^{p-1} \mathbf{1}_{\{|f(x)| > t\}}\, dt$ である)
  - Example 1.4-2 (分布関数による $L^2$ ノルムの計算：$f(x) = e^{-|x|}$ とする。$t \in (0, 1)$ で $\lambda_f(t) = 2 \log(1/t)$、$t \ge 1$ で $0$ である。Proposition 1.4-1 の式で $p = 2$ とすると、次のようになる。 $\|f\|_2^2 = 2 \int_0^1 t \cdot 2 \log \frac{1}{t}\, dt = 4 \cdot \frac{1}{4} = 1$ 直接の計算 $\displaystyle \int e^{-2|x|}\, dx = 1$ と一致する)

- **2. マルチンキェヴィッチの補間定理**
  - Definition 1.4-2 (劣線形作用素と弱型・強型：可測関数の空間上で定義され、可測関数の値をとる作用素 $T$ が劣線形（れっせんけい、sublinear）であるとは、すべての $f$、$g$ と定数 $c$ について、次が成り立つことをいう。 $|T(f + g)| \le |Tf| + |Tg|, \qquad |T(cf)| = |c|\, |Tf|$ $1 \le p \le \infty$、$1 \le q < \infty$ に対し、$T$ が強 $(p, q)$ 型であるとは $\|Tf\|_q \le A \|f\|_p$ が成り立つことをいい、弱 $(p, q)$ 型であるとは $\|Tf\|_{q,\infty} \le A \|f\|_p$ が成り立つことをいう)
  - Example 1.4-3 (ハーディ＝リトルウッドの極大作用素：局所可積分関数 $f$ に対し、$\displaystyle Mf(x) = \displaystyle \sup_{r > 0} \frac{1}{2r} \int_{x-r}^{x+r} |f(y)|\, dy$ とおく。$M$ は、劣線形である。3-3 測度論の§6.3 で、$M$ が弱 $(1, 1)$ 型（定数 $3$）であることを示した。また、$\|Mf\|_\infty \le \|f\|_\infty$ なので、強 $(\infty, \infty)$ 型（定数 $1$）である)
  - Theorem 1.4-1 (マルチンキェヴィッチの補間定理：$1 \le p_0 < p_1 \le \infty$ とし、$T$ を劣線形作用素で、$L^{p_0} + L^{p_1}$ で定義されたものとする。$T$ が弱 $(p_0, p_0)$ 型（定数 $A_0$）かつ弱 $(p_1, p_1)$ 型（定数 $A_1$）ならば（$p_1 = \infty$ のときは、$\|Tf\|_\infty \le A_1 \|f\|_\infty$）、$p_0 < p < p_1$ のすべての $p$ について $T$ は強 $(p, p)$ 型である。定数は、$p_1 < \infty$ のとき、次で与えられる。 $\|Tf\|_p \le 2 p^{1/p} \left( \frac{A_0^{p_0}}{p - p_0} + \frac{A_1^{p_1}}{p_1 - p} \right)^{1/p} \|f\|_p$ $p_1 = \infty$ のときは、次が成り立つ。 $\|Tf\|_p \le 2 p^{1/p} \left( \frac{A_0^{p_0} A_1^{p - p_0}}{p - p_0} \right)^{1/p} \|f\|_p$)
  - Proof ($f \in L^p$ とし、$t > 0$ ごとに $f$ を高さ $\gamma t$ で切り分ける（$\gamma > 0$ は後で決める）。$p_1 < \infty$ の場合は、$\gamma = 1$ とし、次のようにおく)
  - Example 1.4-4 (極大作用素の $L^2$ 評価：Example 1.4-3 の $M$ は、弱 $(1, 1)$ 型（$A_0 = 3$）かつ強 $(\infty, \infty)$ 型（$A_1 = 1$）である。Theorem 1.4-1 の $p_1 = \infty$ の評価に、$p = 2$、$p_0 = 1$ を代入すると、次のようになる。 $\|Mf\|_2^2 \le \frac{2 \cdot 2^2 \cdot 3 \cdot 1}{2 - 1}\, \|f\|_2^2 = 24\, \|f\|_2^2$ すなわち $\|Mf\|_2 \le \sqrt{24}\, \|f\|_2$ である。$f = \mathbf{1}_{[0, 1]}$ では、$[0, 1]$ 上で $Mf = 1$、$|x| \ge 1$ 側では $1/(2x)$ なので $\displaystyle \|Mf\|_2^2 = 1 + 2 \displaystyle \int_1^\infty \frac{dx}{4x^2} = 3/2$ で、$\|f\|_2^2 = 1$ である。評価は成り立つが、定理の定数は実際の値よりかなり大きい)
  - Remark (マルチンキェヴィッチの定理とリース＝トーリンの定理：2 つの補間定理は、次の点で使い分けられます。リース＝トーリンの定理は、線形作用素に対して、最良に近い定数（$M_0^{1-\theta} M_1^\theta$）を与えます)

---

## Chapter 2: 局所コンパクト群上の調和解析
**テーマ:** 位相群とハール測度から、双対群とポントリャーギン双対定理へ

### §2.1 位相群とハール測度
**内容:** 位相群の定義、局所コンパクト群、ハール測度の存在と一意性

- **1. 局所コンパクト群**
  - Definition 2.1-1 (位相群と局所コンパクト群：群 $G$ が位相群（いそうぐん、topological group）であるとは、$G$ にハウスドルフ位相が与えられ、積 $(x, y) \mapsto xy$ と逆元 $x \mapsto x^{-1}$ が連続であることをいう。位相群 $G$ が局所コンパクト群（locally compact group）であるとは、単位元 $e$ がコンパクトな近傍をもつことをいう)
  - Example 2.1-1 (局所コンパクト群の例：次は、局所コンパクト群である。加法群 $\mathbb{R}^n$（通常の位相）。；整数のなす加法群 $\mathbb{Z}$（離散位相）。離散位相では、1 点がコンパクトな近傍である。；円周群 $\mathbb{T} = \mathbb{R}/2\pi\mathbb{Z}$。コンパクトである。；乗法群 $\mathbb{R}^\times = \mathbb{R} \setminus \{0\}$（$\mathbb{R}$ の相対位相）。；一般線形群 $GL_n(\mathbb{R})$（$\mathbb{R}^{n^2}$ の開部分集合としての位相）。；$ax + b$ 群 $G = \{(a, b) : a > 0,\ b \in \mathbb{R}\}$。積を $(a, b)(a', b') = (aa', ab' + b)$ で定める。これは、直線 $x \mapsto ax + b$ の合成のなす群である)

- **2. ハール測度**
  - Definition 2.1-2 (ハール測度：$G$ のボレル集合上の測度 $\mu$ がラドン測度であるとは、コンパクト集合上で有限であり、ボレル集合に対して外部正則、開集合に対して内部正則であることをいう。零でないラドン測度 $\mu$ が左ハール測度（left Haar measure）であるとは、すべてのボレル集合 $E$ と $x \in G$ について、次が成り立つことをいう。 $\mu(xE) = \mu(E)$)
  - Example 2.1-2 (ハール測度の例：$\mathbb{R}^n$ のルベーグ測度、$\mathbb{Z}$ の数え上げ測度、$\mathbb{T}$ の $d\theta$ は、ハール測度である。$\mathbb{R}^\times$ では $dx/|x|$ が、ハール測度である。実際、$c \in \mathbb{R}^\times$ に対し $x \mapsto cx$ で $d(cx)/|cx| = dx/|x|$ となる)
  - Example 2.1-3 ($ax + b$ 群の左ハール測度：$ax + b$ 群で、$d\mu = a^{-2}\, da\, db$ は、左ハール測度である。実際、左から $(a_0, b_0)$ をかけると、$(a, b) \mapsto (a_0 a,\ a_0 b + b_0)$ で、$da' = a_0\, da$、$db' = a_0\, db$、$a'^2 = a_0^2 a^2$ なので、$a'^{-2}\, da'\, db' = a^{-2}\, da\, db$ である。数値で確かめる。$E = [1, 2] \times [0, 1]$ とすると、$\displaystyle \mu(E) = \displaystyle \int_1^2 a^{-2}\, da \cdot 1 = \frac{1}{2}$ である。$(2, 1)$ を左からかけた像 $(2, 1)E$ は、$[2, 4] \times [1, 3]$ で、次が成り立つ。 $\mu\bigl((2, 1)E\bigr) = \int_2^4 \frac{da}{a^2} \cdot 2 = \Bigl(\frac{1}{2} - \frac{1}{4}\Bigr) \cdot 2 = \frac{1}{2}$)
  - Theorem 2.1-1 (ハール測度の存在と一意性：局所コンパクト群 $G$ には、左ハール測度が存在する。また、2 つの左ハール測度 $\mu$、$\nu$ に対し、ある定数 $c > 0$ が存在して $\mu = c\nu$ である)
  - Proof ((概略) 存在は、次の方針で示される。$C_c^+$ を、非負で零でない連続関数でコンパクト台をもつものの全体とする)
  - Proposition 2.1-1 (モジュラー関数：$\mu$ を左ハール測度とする。各 $x \in G$ に対し、$\mu_x(E) = \mu(Ex)$ も左ハール測度で、定数 $\Delta(x) > 0$ が存在して $\mu(Ex) = \Delta(x)\, \mu(E)$ である。$\Delta : G \to \mathbb{R}_{>0}$ は、群の準同型である。$G$ が可換、またはコンパクトならば、$\Delta \equiv 1$ である)
  - Proof ($\mu_x(yE) = \mu(yEx) = \mu(Ex) = \mu_x(E)$ なので、$\mu_x$ は左ハール測度である。Theorem 2.1-1 により、$\mu_x = \Delta(x)\mu$ となる定数 $\Delta(x) > 0$ がある)
  - Example 2.1-4 ($ax + b$ 群のモジュラー関数：Example 2.1-3 の $E = [1, 2] \times [0, 1]$ を、右から $(a_0, b_0) = (2, 1)$ にかける。$(a, b)(2, 1) = (2a,\ a + b)$ なので、像は $a' \in [2, 4]$、$b' \in [a'/2,\ a'/2 + 1]$ の平行四辺形で、$\mu$ で測ると $\displaystyle \int_2^4 \frac{da'}{a'^2} \cdot 1 = \frac{1}{4}$ である。$\mu(E) = 1/2$ なので、$\Delta((2, 1)) = 1/2$ である。一般に $\Delta(a_0, b_0) = 1/a_0$ である。$\Delta \not\equiv 1$ なので、$ax + b$ 群は、可換でもコンパクトでもなく、左ハール測度が右不変でない)
  - Proposition 2.1-2 (連続関数の一様連続性：$f \in C_c(G)$ とし、$(L_y f)(x) = f(y^{-1}x)$ とおく。$y \to e$ のとき、$\|L_y f - f\|_\infty \to 0$ である)
  - Proof ($K = \operatorname{supp} f$、$V$ を $e$ のコンパクトな近傍とし、$L = K \cup VK$ とおく。$y \in V$ なら $\operatorname{supp} L_y f \subset VK \subset L$ である)
  - Example 2.1-5 (連続性の確認：$G = \mathbb{R}$、$f(x) = \max(1 - |x|, 0)$ とする。$|y| \le 1$ のとき、$|f(x - y) - f(x)| \le |y|$ で、$\|L_y f - f\|_\infty = |y|$ である。$y \to 0$ で、この値は 0 に近づく)
  - Remark (ハール測度と群の構造：ハール測度の存在は、アルフレッド・ハールが、1933 年に、可分な局所コンパクト群について証明しました。一般の場合の存在と一意性は、ヴェイユ（1940 年）によります。ここで、ハール測度が一意であるという事実が、群の上の解析の出発点です)

### §2.2 群環$L^1(G)$と畳み込み
**内容:** 畳み込みによる代数構造、近似的単位元

- **1. 群の上の畳み込み**
  - Definition 2.2-1 (畳み込み：$f, g \in L^1(G)$ に対して、$f$ と $g$ の畳み込み（たたみこみ、convolution）を、次で定める。 $(f * g)(x) = \int_G f(y)\, g(x - y)\, dy$)
  - Example 2.2-1 (整数群と円周群の畳み込み：$G = \mathbb{Z}$（数え上げ測度）では、$\displaystyle (f * g)(m) = \displaystyle \sum_{k \in \mathbb{Z}} f(k) g(m - k)$ で、数列の畳み込みである。$f = (1, 2)$（$f(0) = 1$、$f(1) = 2$）、$g = (1, 3)$ のとき、$f * g = (1, 5, 6)$ である。$G = \mathbb{T}$ では、$2\pi$ 周期関数の畳み込み $\displaystyle \int_0^{2\pi} f(y)\, g(x - y)\, dy$ である)
  - Theorem 2.2-1 ($L^1(G)$ はバナッハ環：$f, g, h \in L^1(G)$ に対して、$f * g$ はほとんどすべての $x$ で定義され、$L^1(G)$ に属する。次が成り立つ。 $\|f * g\|_1 \le \|f\|_1\, \|g\|_1$ また、$f * g = g * f$ と $(f * g) * h = f * (g * h)$ が成り立つ。したがって、$L^1(G)$ は、畳み込みを積とする可換なバナッハ環である)
  - Proof (トネリの定理とハール測度の平行移動不変性により、次が成り立つ)
  - Example 2.2-2 (ノルムの等号：Example 2.2-1 の $f = (1, 2)$、$g = (1, 3)$ では、$\|f\|_1 = 3$、$\|g\|_1 = 4$、$\|f * g\|_1 = 1 + 5 + 6 = 12$ で、等号 $\|f * g\|_1 = \|f\|_1\|g\|_1$ が成り立つ。一般に、$f, g \ge 0$ のときは、等号が成り立つ)

- **2. 平行移動の連続性と近似単位元**
  - Proposition 2.2-1 ($L^p$ での平行移動の連続性：$1 \le p < \infty$、$f \in L^p(G)$ とする。$y \to 0$ のとき、$\|\tau_y f - f\|_p \to 0$ である)
  - Proof ($C_c(G)$ は、$L^p(G)$ で稠密である（ラドン測度の標準的な性質として認める）。$\varepsilon > 0$ に対し、$\varphi \in C_c(G)$ を $\|f - \varphi\|_p < \varepsilon$ ととる)
  - Example 2.2-3 (平行移動の連続性と $p = \infty$ での失敗：$G = \mathbb{R}$、$f = \mathbf{1}_{[0, 1]}$ とする。$0 < |y| \le 1$ のとき、$\tau_y f - f$ は、長さ $|y|$ の 2 つの区間で $\pm 1$ をとるので、$\|\tau_y f - f\|_p = (2|y|)^{1/p}$ で、$y \to 0$ で $0$ に近づく。一方、$p = \infty$ では、$\|\tau_y f - f\|_\infty = 1$（$y \ne 0$）で、連続性は成り立たない。$p < \infty$ の仮定が、必要である)
  - Definition 2.2-2 (近似単位元：$L^1(G)$ の関数列 $(u_k)$ が近似単位元（approximate identity）であるとは、次の 3 条件を満たすことをいう。すべての $k$ で $u_k \ge 0$ である。；すべての $k$ で $\displaystyle \int_G u_k\, dx = 1$ である。；$0$ の任意の近傍 $U$ に対して、$\displaystyle \int_{G \setminus U} u_k\, dx \to 0$（$k \to \infty$）である)
  - Example 2.2-4 (実数直線上の近似単位元：$G = \mathbb{R}$ で、$u_k = \dfrac{k}{2}\, \mathbf{1}_{[-1/k, 1/k]}$ は、近似単位元である。$\displaystyle \int u_k = 1$ で、$0$ の近傍 $U = (-\delta, \delta)$ に対し、$k > 1/\delta$ ならば $\displaystyle \int_{G \setminus U} u_k = 0$ である。ガウス関数 $u_k(x) = \sqrt{k/\pi}\, e^{-kx^2}$ も、近似単位元である)
  - Theorem 2.2-2 (近似単位元による近似：$(u_k)$ を近似単位元とし、$1 \le p < \infty$、$f \in L^p(G)$ とする。このとき、次が成り立つ。 $\|u_k * f - f\|_p \to 0 \qquad (k \to \infty)$)
  - Proof ($u_k * f(x) - f(x) = \displaystyle \int u_k(y) (f(x - y) - f(x))\, dy$ である。$h \in L^{p'}(G)$、$\|h\|_{p'} \le 1$ に対し、トネリの定理とヘルダーの不等式により、次が成り立つ)
  - Example 2.2-5 (区間の指示関数の近似：$G = \mathbb{R}$、$u_k = \dfrac{k}{2} \mathbf{1}_{[-1/k, 1/k]}$、$f = \mathbf{1}_{[0, 1]}$ とする。$u_k * f$ は、$f$ の長さ $2/k$ の区間での平均で、$f$ の不連続点 $0$ と $1$ のそばだけで $f$ と異なる。計算すると、各点のそばで $\|\cdot\|_1$ の誤差は $1/(2k)$ で、合計は次のようになる。 $\|u_k * f - f\|_1 = \frac{1}{k} \to 0$)

- **3. 単位元をもつ条件**
  - Theorem 2.2-3 ($L^1(G)$ が単位元をもつ条件：$L^1(G)$ が、畳み込みに関する単位元をもつための必要十分条件は、$G$ が離散群であることである)
  - Proof ($G$ が離散のとき、ハール測度は数え上げ測度（に正規化したもの）で、$\delta_0 = \mathbf{1}_{\{0\}}$ は、$\delta_0 * f = f$ を満たす単位元である。逆に、単位元 $u \in L^1(G)$ があるとする)
  - Example 2.2-6 (単位元をもたない代数：$L^1(\mathbb{R})$ は、単位元をもたない。実際、$\delta_0 * f = f$ を満たす関数 $\delta_0$ は存在しない。ディラックのデルタは、関数ではなく、測度である。一方、$\mathbb{Z}$ 上の $L^1(\mathbb{Z}) = \ell^1(\mathbb{Z})$ は、$\delta_0$ を単位元にもつ。$\mathbb{T}$ はコンパクトだが離散でないので、$L^1(\mathbb{T})$ は、単位元をもたない)
  - Remark (測度環と畳み込み：$L^1(G)$ に単位元を加える自然な方法は、$G$ 上の有限複素ラドン測度の空間 $M(G)$ を考えることです)

### §2.3 局所コンパクト可換群の双対群
**内容:** 指標群、ゲルファント変換とフーリエ変換

- **1. 指標と双対群**
  - Definition 2.3-1 (指標と双対群：$G$ の指標（しひょう、character）とは、連続な群準同型 $\chi : G \to S^1$ をいう。指標の全体は、点ごとの積 $(\chi\chi')(x) = \chi(x)\chi'(x)$ に関して群をなし、これを $G$ の双対群（そうついぐん、dual group）といい、$\hat{G}$ で表す。$\hat{G}$ には、コンパクト集合上の一様収束の位相（コンパクト開位相）を与える)
  - Example 2.3-1 (有限巡回群の指標：$G = \mathbb{Z}/n\mathbb{Z}$ とする。$\chi$ は、$\chi(1) = \omega$ で決まり、$\omega^n = \chi(n) = 1$ から $\omega$ は 1 の $n$ 乗根である。$\chi_k(j) = e^{2\pi i jk/n}$（$k = 0, \dots, n - 1$）が、すべての指標で、$\hat{G} \cong \mathbb{Z}/n\mathbb{Z}$ である)
  - Proposition 2.3-1 ($\mathbb{R}$ の指標：$\mathbb{R}$ の指標は、ある $\xi \in \mathbb{R}$ により $\chi_\xi(x) = e^{ix\xi}$ と書ける。対応 $\xi \mapsto \chi_\xi$ は、$\mathbb{R}$ から $\hat{\mathbb{R}}$ への群の同型である)
  - Proof ($\chi$ を指標とする。$\chi(0) = 1$ と連続性により、$\displaystyle \int_0^a \chi(t)\, dt \ne 0$ となる $a > 0$ がある)
  - Example 2.3-2 (円周群と整数群の双対：$G = \mathbb{T} = \mathbb{R}/2\pi\mathbb{Z}$ の指標は、商写像との合成で $\mathbb{R}$ の指標になる。したがって $e^{ix\xi}$ の形で、周期 $2\pi$ から $\xi \in \mathbb{Z}$ である。よって $\hat{\mathbb{T}} \cong \mathbb{Z}$ である。逆に、$G = \mathbb{Z}$ の指標は $\chi(1) = e^{it}$ で決まり、$\hat{\mathbb{Z}} \cong \mathbb{T}$ である)

- **2. フーリエ変換とゲルファント指標**
  - Definition 2.3-2 (フーリエ変換：$f \in L^1(G)$ に対し、$f$ のフーリエ変換 $\hat{f} : \hat{G} \to \mathbb{C}$ を、次で定める。 $\hat{f}(\chi) = \int_G f(x)\, \overline{\chi(x)}\, dx$)
  - Example 2.3-3 (離散フーリエ変換：$G = \mathbb{Z}/4\mathbb{Z}$、$f = (1, 2, 3, 4)$ とする。$\displaystyle \hat{f}(k) = \displaystyle \sum_{j=0}^{3} f(j)\, e^{-2\pi i jk/4}$ を計算すると、$\hat{f}(0) = 10$、$\hat{f}(1) = -2 + 2i$、$\hat{f}(2) = -2$、$\hat{f}(3) = -2 - 2i$ である。二乗和は、$\displaystyle \sum_k |\hat{f}(k)|^2 = 100 + 8 + 4 + 8 = 120$ で、$\displaystyle 4 \displaystyle \sum_j |f(j)|^2 = 4 \cdot 30 = 120$ と一致する。$G = \mathbb{R}$ では、$\hat{f}(\xi) = \int f(x) e^{-ix\xi}\, dx$ で、第 1 章のフーリエ変換と一致する)
  - Proposition 2.3-2 (変換の基本性質：$f, g \in L^1(G)$、$\chi \in \hat{G}$ とする。次が成り立つ。 $|\hat{f}(\chi)| \le \|f\|_1, \qquad \widehat{f * g}(\chi) = \hat{f}(\chi)\, \hat{g}(\chi)$ また、$\hat{f}$ は $\hat{G}$ 上で連続である)
  - Proof (第 1 式の不等式は、$|\chi| = 1$ から明らかである。畳み込みの式は、フビニの定理と変数変換 $x \mapsto x + y$ で、次のように示される)
  - Example 2.3-4 (たたみ込みと変換の積：$G = \mathbb{Z}$、$f = (1, 2)$、$g = (1, 3)$（Example 2.2-1）、$\chi_t(m) = e^{imt}$ とする。$\hat{f}(\chi_t) = 1 + 2e^{-it}$、$\hat{g}(\chi_t) = 1 + 3e^{-it}$ で、積は $1 + 5e^{-it} + 6e^{-2it}$ である。これは、$f * g = (1, 5, 6)$ の変換と一致する)
  - Definition 2.3-3 (ゲルファント指標：可換なバナッハ環 $A$ のゲルファント指標（Gelfand character）とは、零でない代数準同型 $\varphi : A \to \mathbb{C}$（線形で $\varphi(ab) = \varphi(a)\varphi(b)$）をいう。その全体 $\Delta(A)$ に、汎弱位相（$A^*$ の弱 * 位相）を与える)
  - Example 2.3-5 (有限次元の例：$A = \mathbb{C}^2$（成分ごとの積）は、可換なバナッハ環で、ゲルファント指標は、2 つの座標射影 $\varphi_1(a) = a_1$、$\varphi_2(a) = a_2$ だけである。$\varphi(e_1)\varphi(e_2) = \varphi(e_1e_2) = 0$ と $\varphi(e_i)^2 = \varphi(e_i)$ から、$(\varphi(e_1), \varphi(e_2)) \in \{(1, 0), (0, 1)\}$ だからである)
  - Lemma 2.3-1 (ゲルファント指標の有界性：$A$ を可換なバナッハ環、$\varphi \in \Delta(A)$ とする。すべての $a \in A$ について $|\varphi(a)| \le \|a\|$ である)
  - Proof ($|\varphi(a)| > \|a\|$ となる $a$ があるとする。$b = a/\varphi(a)$ とおくと、$\varphi(b) = 1$、$\|b\| < 1$ である)
  - Theorem 2.3-1 ($\Delta(L^1(G))$ と $\hat{G}$：$\chi \mapsto \varphi_\chi$、$\varphi_\chi(f) = \hat{f}(\chi)$ は、$\hat{G}$ から $\Delta(L^1(G))$ への全単射である)
  - Proof (Proposition 2.3-2 により、$\varphi_\chi$ は、準同型で、$\hat{G}$ の元の像として有界である。零でないことは、正の有限測度をもつコンパクト集合 $K$ に対し、$f = \chi\mathbf{1}_K$ とおくと $\varphi_\chi(f) = |K| \ne 0$ となることから従う)
  - Example 2.3-6 ($\ell^1(\mathbb{Z})$ のゲルファント指標：$G = \mathbb{Z}$ では、$\ell^1(\mathbb{Z})$ の元は、$\displaystyle f = \sum_m f(m)\delta_m$ で、$\delta_m * \delta_n = \delta_{m+n}$ である。ゲルファント指標は、$\varphi(\delta_1) = z$ で決まり、$\varphi(\delta_{-1}) = 1/z$ から、$|z| \le 1$ と $|1/z| \le 1$ により $|z| = 1$ である。$\displaystyle \varphi(f) = \displaystyle \sum_m f(m) z^m$（$z \in S^1$）で、$\Delta(\ell^1(\mathbb{Z})) \cong \mathbb{T}$ である)
  - Theorem 2.3-2 ($\hat{G}$ は局所コンパクト：$\Delta(L^1(G))$ に汎弱位相を入れると、局所コンパクトハウスドルフ空間となり、各 $f \in L^1(G)$ について、$\hat{f}$ は無限遠で 0 に近づく連続関数（$\hat{f} \in C_0(\hat{G})$）である)
  - Proof ($B = \{\varphi \in (L^1)^* : \|\varphi\| \le 1\}$ は、汎弱位相でコンパクト（バナッハ＝アラオグルの定理、4-1 関数解析§5.4）で、ハウスドルフである)
  - Example 2.3-7 (リーマン＝ルベーグの補題の一般化：$G = \mathbb{R}$ では、Theorem 2.3-2 は、3-4 フーリエ解析の Theorem 3.1-1 のリーマン＝ルベーグの補題 $\hat{f}(\xi) \to 0$（$|\xi| \to \infty$）を含む。$G = \mathbb{Z}$ では、$\hat{f}(t) = \sum f(m)e^{-imt}$ は $\mathbb{T}$ 上の連続関数で、$\mathbb{T}$ はコンパクトなので、0 への収束の条件は空である。一方、$G = \mathbb{T}$ では、$\hat{f}(m) \to 0$（$|m| \to \infty$）は、フーリエ係数の消滅を表す)
  - Remark (ゲルファントの位相と双対群の位相：Theorem 2.3-2 の位相は、汎弱位相で、$\hat{G}$ のコンパクト開位相と一致することを示せます（$L^1$ の関数の平行移動の連続性と、コンパクト集合上の一様性から従います）)

### §2.4 ポントリャーギン双対定理とプランシュレルの定理
**内容:** 主張と証明の概略、ポアソンの和公式への応用

- **1. 有限アーベル群のフーリエ変換**
  - Lemma 2.4-1 (指標の延長：$G$ を有限アーベル群、$H$ をその部分群とする。$H$ の指標は、ちょうど $[G : H]$ 個の方法で、$G$ の指標に延長される)
  - Proof ($H \subsetneq G$ の場合を考え、$g \in G \setminus H$ をとる。$m \ge 2$ を、$mg \in H$ となる最小の正整数とし、$H' = H + \mathbb{Z}g$ とおく)
  - Theorem 2.4-1 (有限アーベル群のフーリエ解析：$G$ を有限アーベル群とし、数え上げ測度を考える。次が成り立つ。 $|\hat{G}| = |G|$ である。；$\displaystyle \sum_{x \in G} \chi(x) = |G|\,\delta_{\chi, 1}$ である。；反転公式 $\displaystyle f(x) = \dfrac{1}{|G|} \displaystyle \sum_{\chi \in \hat{G}} \hat{f}(\chi)\chi(x)$ が成り立つ。；プランシュレルの等式 $\displaystyle \sum_{\chi} |\hat{f}(\chi)|^2 = |G| \sum_x |f(x)|^2$ が成り立つ)
  - Proof (Lemma 2.4-1 を $H = \{0\}$ に使うと、$|\hat{G}| = [G : \{0\}] = |G|$ である。$\chi \ne 1$ なら、$\chi(y) \ne 1$ となる $y$ がある)
  - Example 2.4-1 (反転公式の確認：Example 2.3-3 の $G = \mathbb{Z}/4\mathbb{Z}$、$f = (1, 2, 3, 4)$ で、$f(1)$ を反転公式から計算する。$\chi_k(1) = i^k$ なので、次のようになる。 $f(1) = \frac{1}{4}\bigl(10 + (-2 + 2i)i - 2\,i^2 + (-2 - 2i)i^3 \bigr) = \frac{1}{4}\bigl(10 - 2i - 2 + 2 + 2i - 2\bigr) = 2$ これは、$f(1) = 2$ と一致する)

- **2. LCA 群のプランシュレルの定理とポントリャーギン双対性**
  - Theorem 2.4-2 (LCA 群のプランシュレルの定理：$G$ を第二可算な LCA 群とする。$\hat{G}$ のハール測度 $d\chi$ を適切に正規化すると、$f \in L^1(G) \cap L^2(G)$ について $\|\hat{f}\|_{L^2(\hat{G})} = \|f\|_{L^2(G)}$ が成り立ち、変換は、$L^2(G)$ から $L^2(\hat{G})$ へのユニタリ作用素に拡張される)
  - Proof ((概略) $\{\hat{f}: f \in L^1(G)\}$ は、$C_0(\hat{G})$ で稠密である)
  - Example 2.4-2 (プランシュレルの等式の正規化：$G = \mathbb{R}$ では、ハール測度を $d\xi/(2\pi)$ と正規化すると、$\displaystyle \int |\hat{f}|^2 \frac{d\xi}{2\pi} = \int |f|^2\, dx$ である。第 1 章のプランシュレルの等式 $\|\hat{f}\|_2 = (2\pi)^{1/2}\|f\|_2$ と同じである。$G = \mathbb{Z}$（数え上げ測度）では、$\hat{G} = \mathbb{T}$ のハール測度が $dt/(2\pi)$ で、パーセヴァルの等式 $\displaystyle \sum_m |f(m)|^2 = \frac{1}{2\pi} \int_0^{2\pi} |\hat{f}(t)|^2\, dt$ となる)
  - Theorem 2.4-3 (ポントリャーギンの双対定理：$G$ を第二可算な LCA 群とする。評価写像 $x \mapsto \mathrm{ev}_x$、$\mathrm{ev}_x(\chi) = \chi(x)$ は、$G$ から $\hat{\hat{G}}$ への、位相群としての同型である)
  - Proof ((概略) $\mathrm{ev}_x$ が $\hat{G}$ の指標であることと、$x \mapsto \mathrm{ev}_x$ が連続な準同型であることは、定義から従う)
  - Example 2.4-3 (双対の連鎖：$\hat{\mathbb{R}} = \mathbb{R}$、$\hat{\mathbb{Z}} = \mathbb{T}$、$\hat{\mathbb{T}} = \mathbb{Z}$ である。ポントリャーギン双対性により、$\hat{\hat{\mathbb{Z}}} = \hat{\mathbb{T}} = \mathbb{Z}$ で、元の群に戻る。コンパクト群の双対は離散群、離散群の双対はコンパクト群になる（$\mathbb{T}$ と $\mathbb{Z}$ の関係がその例である）)

- **3. ポアソンの和公式**
  - Theorem 2.4-4 (ポアソンの和公式：$f \in \mathcal{S}(\mathbb{R}^n)$ に対して、次が成り立つ。 $\sum_{m \in \mathbb{Z}^n} f(m) = \sum_{k \in \mathbb{Z}^n} \hat{f}(2\pi k)$)
  - Proof ($\displaystyle F(x) = \displaystyle \sum_{m \in \mathbb{Z}^n} f(x + m)$ とおく。$f$ の急減少性から、和は広義一様に収束し、$F$ は、$\mathbb{Z}^n$ を周期とする滑らかな関数である)
  - Example 2.4-4 (ヤコビのテータ関数の変換：$n = 1$、$f(x) = e^{-x^2}$ とする。$\hat{f}(\xi) = \sqrt{\pi}\, e^{-\xi^2/4}$ なので、$\hat{f}(2\pi k) = \sqrt{\pi}\, e^{-\pi^2 k^2}$ で、次が成り立つ。 $\sum_{m \in \mathbb{Z}} e^{-m^2} = \sqrt{\pi} \sum_{k \in \mathbb{Z}} e^{-\pi^2 k^2}$ 数値で確かめる。左辺は $1 + 2(e^{-1} + e^{-4} + e^{-9} + \cdots) \approx 1.77264$ で、右辺は $\sqrt{\pi}\,(1 + 2e^{-\pi^2} + \cdots) \approx 1.77264$ で一致する。左辺は $|m| \le 3$ の 7 項、右辺は $|k| \le 1$ の 3 項で、小数第 5 位まで一致する)
  - Corollary 2.4-1 (テータ関数の保型性：$t > 0$ に対し、次が成り立つ。 $\sum_{m \in \mathbb{Z}} e^{-t m^2} = \sqrt{\frac{\pi}{t}} \sum_{k \in \mathbb{Z}} e^{-\pi^2 k^2/t}$)
  - Proof ($f(x) = e^{-tx^2}$ の変換は、$\hat{f}(\xi) = \sqrt{\pi/t}\, e^{-\xi^2/(4t)}$ で、$\hat{f}(2\pi k) = \sqrt{\pi/t}\, e^{-\pi^2 k^2/t}$ である。Theorem 2.4-4 に代入すればよい)
  - Example 2.4-5 (小さい $t$ での評価：$t = 0.01$ のとき、左辺の和は、$|m| \le 30$ ほどの 61 項を足さないと精度が出ないが、右辺は $\sqrt{100\pi}\,(1 + 2e^{-\pi^2 \cdot 100} + \cdots) = 10\sqrt{\pi} \approx 17.7245$ で、第 1 項だけで十分な精度になる。つまり $\displaystyle \sum_m e^{-m^2/100} \approx 17.7245$ である)
  - Remark (和公式の一般化：ポアソンの和公式は、LCA 群 $G$ とその閉部分群 $H$ に対し、$\displaystyle \sum_{h \in H} f(h) = c \sum_{\chi \in H^\perp} \hat{f}(\chi)$（$H^\perp$ は $H$ 上で 1 となる指標の全体）という形に一般化されます)

### §2.5 コンパクト群のペーター＝ワイルの定理
**内容:** コンパクト作用素のスペクトル分解を用いた、一般のコンパクト群での既約表現の行列要素による$L^2(G)$の直交分解

- **1. ユニタリ表現**
  - Definition 2.5-1 (ユニタリ表現：$G$ のユニタリ表現（unitary representation）とは、ヒルベルト空間 $V$ と、群準同型 $\pi : G \to U(V)$（ユニタリ作用素の群）の組 $(\pi, V)$ で、すべての $v \in V$ について $g \mapsto \pi(g)v$ が連続であるものをいう。$V$ の閉部分空間 $W$ が、すべての $\pi(g)$ で不変であるとき不変部分空間という。$V \ne 0$ で、不変部分空間が $0$ と $V$ だけのとき、$\pi$ は既約であるという。2 つの表現 $\pi$、$\sigma$ が同値であるとは、ユニタリな $T : V_\pi \to V_\sigma$ で $T\pi(g) = \sigma(g)T$ となるものがあることをいう)
  - Example 2.5-1 (自明表現と置換表現：$G = \mathbb{T}$ の既約表現は、1 次元で、指標 $\chi_m(\theta) = e^{im\theta}$ である。対称群 $S_3$（有限群はコンパクト）は、3 つの文字の置換として $\mathbb{C}^3$ に作用する。この置換表現は、ベクトル $(1, 1, 1)$ の張る 1 次元部分空間（自明表現）と、その直交補空間 $\{v : v_1 + v_2 + v_3 = 0\}$（2 次元）に分かれる。2 次元の部分空間は、既約で、標準表現とよぶ)
  - Lemma 2.5-1 (シューアの補題：$(\pi, V)$、$(\sigma, W)$ を有限次元の既約ユニタリ表現とし、線形写像 $A : V \to W$ が $A\pi(g) = \sigma(g)A$ をすべての $g$ で満たすとする。このとき、$A = 0$ であるか、$A$ は同型である。特に $\pi = \sigma$ なら、$A = c\,I$（$c \in \mathbb{C}$）である)
  - Proof ($\ker A$ は $\pi$ の不変部分空間、$\operatorname{im} A$ は $\sigma$ の不変部分空間なので、既約性により、$A = 0$ か、$\ker A = 0$ かつ $\operatorname{im} A = W$ である。後者は、$A$ が同型であることをいう)
  - Example 2.5-2 (可換群の場合：$G$ が可換なら、すべての既約な有限次元表現は 1 次元である。実際、$\pi(h)$ は、すべての $\pi(g)$ と可換な作用素なので、Lemma 2.5-1 により、スカラーであり、どの 1 次元部分空間も不変になるからである。$S_3$ は可換でなく、標準表現は 2 次元である)

- **2. 直交関係**
  - Theorem 2.5-1 (行列要素の直交関係：$\pi$、$\sigma$ を、有限次元既約ユニタリ表現とし、正規直交基底に関する行列を $\pi(g) = (\pi_{ij}(g))$ とする。$d_\pi = \dim V_\pi$ とおく。 $\pi$ と $\sigma$ が同値でなければ、$\displaystyle \int_G \sigma_{il}(g)\, \overline{\pi_{kj}(g)}\, dg = 0$ である。；$\displaystyle \int_G \pi_{il}(g)\, \overline{\pi_{kj}(g)}\, dg = \frac{1}{d_\pi}\, \delta_{ik}\delta_{lj}$ である)
  - Proof (行列 $B$（$d_\sigma \times d_\pi$）に対して、$\displaystyle A = \displaystyle \int_G \sigma(g) B\, \pi(g)^{-1}\, dg$ とおく)
  - Example 2.5-3 ($S_3$ の指標の直交関係：$S_3$ の共役類は、単位元（1 個）、互換（3 個）、3 次の巡回置換（2 個）である。3 つの既約表現の指標は、自明表現 $(1, 1, 1)$、符号表現 $(1, -1, 1)$、標準表現 $(2, 0, -1)$ である。標準表現と自身の内積は、$\dfrac{1}{6}(1 \cdot 4 + 3 \cdot 0 + 2 \cdot 1) = 1$、標準表現と自明表現の内積は $\dfrac{1}{6}(1 \cdot 2 + 3 \cdot 0 + 2 \cdot (-1)) = 0$ で、直交関係が成り立つ)

- **3. ピーター＝ワイルの定理**
  - Theorem 2.5-2 (ピーター＝ワイルの定理：$G$ を第二可算なコンパクト群とする。$G$ の既約ユニタリ表現は、すべて有限次元である。同値類の代表 $\pi$ ごとに、正規直交基底を選ぶと、関数 $\sqrt{d_\pi}\, \pi_{ij}$（$1 \le i, j \le d_\pi$）の全体は、$L^2(G)$ の正規直交基底である)
  - Proof (正規直交性は、Theorem 2.5-1 である。完全性を示す。$f \in C(G)$ で $f(x^{-1}) = \overline{f(x)}$ を満たすものに対し、$T_f h = f * h$（$h \in L^2$）とおく)
  - Example 2.5-4 (円周群ではフーリエ級数の完全性：$G = \mathbb{T}$（ハール測度 $d\theta/(2\pi)$）では、既約表現は、$\chi_m(\theta) = e^{im\theta}$（$m \in \mathbb{Z}$）で、行列要素は指標そのものである。Theorem 2.5-2 は、$\{e^{im\theta}\}$ が $L^2(\mathbb{T})$ の正規直交基底であることを述べており、これは、フーリエ級数の完全性である)
  - Corollary 2.5-1 (有限群の既約表現の次元：$G$ が有限群のとき、同値類の代表 $\pi$ について、次が成り立つ。 $\sum_{\pi} d_\pi^2 = |G|$)
  - Proof ($L^2(G)$ の次元は $|G|$ で、Theorem 2.5-2 の正規直交基底の個数は $\displaystyle \sum_\pi d_\pi^2$ である)
  - Example 2.5-5 ($S_3$ の既約表現：$S_3$ の既約表現は、自明表現（$d = 1$）、符号表現（$d = 1$）、標準表現（$d = 2$）の 3 つで、$1^2 + 1^2 + 2^2 = 6 = |S_3|$ である。標準表現の行列要素が、基底の 4 つ（$\sqrt{2}\,\pi_{ij}$）、1 次元の 2 つで、合計 6 個が、$L^2(S_3)$ の正規直交基底になる)
  - Remark (一般のコンパクト群とリー群：ピーター＝ワイルの定理は、コンパクト群の表現論の出発点です。コンパクトなリー群（$SU(n)$ など）では、既約表現が、最高ウェイトで分類され、指標がワイルの指標公式で書けます。これらは、リー群とリー代数や表現論IIで扱われます)

---

## Chapter 3: シュワルツ空間と超関数
**テーマ:** シュワルツ空間・テンパード超関数・構造定理・コンパクト台をもつ分布

### §3.1 シュワルツ空間$S(\mathbb{R} ^n)$の定義と位相
**内容:** 多重指数による半ノルムと$n$次元化、フレシェ空間としての完備性、$C_c^\infty$と$S$の$L^p$での稠密性

- **1. シュワルツ空間とセミノルム**
  - Definition 3.1-1 (シュワルツ空間：$f \in C^\infty(\mathbb{R}^n)$ が急減少であるとは、すべての多重指数 $\alpha, \beta$ について、次の量が有限であることをいう。 $p_{\alpha, \beta}(f) = \sup_{x \in \mathbb{R}^n} \bigl|x^\alpha\, \partial^\beta f(x)\bigr|$ 急減少関数の全体を、シュワルツ空間（Schwartz space）$\mathcal{S}(\mathbb{R}^n)$ という。$p_{\alpha, \beta}$ は、$\mathcal{S}$ 上のセミノルムで、これらが定める位相を、$\mathcal{S}$ の位相とする)
  - Example 3.1-1 (ガウス関数のセミノルム：$n = 1$、$f(x) = e^{-x^2}$ とする。$f$ は $\mathcal{S}(\mathbb{R})$ に属し、$p_{0, 0}(f) = 1$、$p_{1, 0}(f) = \sup |x e^{-x^2}| = \dfrac{1}{\sqrt{2e}} \approx 0.4289$（$x = 1/\sqrt{2}$ で最大）、$p_{0, 1}(f) = \sup |2x e^{-x^2}| \approx 0.8578$ である。多項式とガウス関数の積 $x^k e^{-|x|^2}$ も、$\mathcal{S}$ に属する。一方、$(1 + x^2)^{-1}$ は、$p_{2, 0} = \infty$ なので、$\mathcal{S}$ に属さない)
  - Proposition 3.1-1 (微分と多項式の積の連続性：各多重指数 $\gamma$ に対し、$f \mapsto \partial^\gamma f$ と $f \mapsto x^\gamma f$ は、$\mathcal{S}(\mathbb{R}^n)$ から自身への連続な線形写像である)
  - Proof (ライプニッツの法則と定義から、$p_{\alpha, \beta}(\partial_j f) = p_{\alpha, \beta + e_j}(f)$ である)
  - Example 3.1-2 (微分の作用：Example 3.1-1 の $f = e^{-x^2}$ の導関数は $f' = -2xe^{-x^2}$ で、$p_{0, 0}(f') = p_{0, 1}(f) \approx 0.8578$ である。また、$p_{1, 0}(f') = \sup 2x^2 e^{-x^2} = 2/e \approx 0.7358$（$x = 1$ で最大）で、$p_{1, 1}(f) = p_{1, 0}(f')$ と等しい)
  - Theorem 3.1-1 ($\mathcal{S}(\mathbb{R}^n)$ はフレシェ空間：$\mathcal{S}(\mathbb{R}^n)$ は、可算個のセミノルム $p_{\alpha, \beta}$ で定まる位相について、距離付け可能で完備な局所凸空間（フレシェ空間）である。位相は、次の距離で与えられる。 $d(f, g) = \sum_{k \ge 0} 2^{-k}\, \frac{q_k(f - g)}{1 + q_k(f - g)}, q_k = \max_{|\alpha|, |\beta| \le k} p_{\alpha, \beta}$)
  - Proof (セミノルムが可算個で、点を分離する（$p_{0, 0}(f) = 0$ なら $f = 0$）ので、4-1 関数解析§11.2 により、距離付け可能である。完備性を示す。$(f_k)$ をコーシー列とする)
  - Example 3.1-3 (収束列の例：$f_k(x) = e^{-x^2}/k$ は、$\mathcal{S}(\mathbb{R})$ で 0 に収束する。$p_{\alpha, \beta}(f_k) = p_{\alpha, \beta}(f_1)/k \to 0$ だからである。一方、$g_k(x) = e^{-(x - k)^2}$ は、各点では 0 に収束するが、$p_{0, 0}(g_k) = 1$ なので、$\mathcal{S}$ では 0 に収束しない)

- **2. 稠密性**
  - Proposition 3.1-2 (稠密性：$C_c^\infty(\mathbb{R}^n)$ は、$\mathcal{S}(\mathbb{R}^n)$ で稠密である。また、$\mathcal{S}(\mathbb{R}^n)$ は、$1 \le p < \infty$ のとき $L^p(\mathbb{R}^n)$ で稠密である)
  - Proof ($\chi \in C_c^\infty$ を、$|x| \le 1$ で $1$、$|x| \ge 2$ で $0$ となるものとし、$\chi_R(x) = \chi(x/R)$ とおく)
  - Example 3.1-4 (バンプ関数：$\varphi(x) = \exp\bigl(-1/(1 - |x|^2)\bigr)$（$|x| < 1$）、$\varphi(x) = 0$（$|x| \ge 1$）は、$C_c^\infty(\mathbb{R}^n)$ に属する。台は単位閉球で、$\varphi(0) = e^{-1} \approx 0.3679$ である。$\varphi_k(x) = k^n \varphi(kx)/c$（$c = \int \varphi$）は、近似単位元で、$f \in L^p$ との畳み込みで、$f$ を $C^\infty$ 関数で近似する)
  - Remark (シュワルツ空間の別の特徴づけ：$\mathcal{S}(\mathbb{R}^n)$ の位相は、ノルムの族 $\displaystyle \|f\|_{N} = \displaystyle \sup_{|\beta| \le N} \sup_x (1 + |x|)^N |\partial^\beta f(x)|$（$N = 0, 1, 2, \dots$）でも与えられます)

### §3.2 シュワルツ空間上のフーリエ変換
**内容:** $n$次元での同型と連続性の証明、エルミート関数によるフーリエ変換の固有分解

- **1. $\mathcal{S}(\mathbb{R}^n)$ 上のフーリエ変換**
  - Theorem 3.2-1 ($\mathcal{S}$ のフレシェ同型：フーリエ変換 $\displaystyle \mathcal{F} f(\xi) = \hat{f}(\xi) = \displaystyle \int_{\mathbb{R}^n} f(x)\, e^{-ix \cdot \xi}\, dx$ は、$\mathcal{S}(\mathbb{R}^n)$ から自身への連続な線形全単射で、逆写像も連続である。逆写像は、次で与えられる。 $\mathcal{F}^{-1} g(x) = \frac{1}{(2\pi)^n} \int_{\mathbb{R}^n} g(\xi)\, e^{ix \cdot \xi}\, d\xi$)
  - Proof (3-4 フーリエ解析の Theorem 4.3-1 により、$\hat{f} \in \mathcal{S}$ で、上の反転公式が成り立つので、$\mathcal{F}$ は全単射である。連続性を示す)
  - Example 3.2-1 (ガウス関数の固有性：$f(x) = e^{-|x|^2/2}$ に対して、$\hat{f}(\xi) = (2\pi)^{n/2}\, e^{-|\xi|^2/2}$ である。したがって、$f$ は、$\mathcal{F}$ の固有関数で、固有値は $(2\pi)^{n/2}$ である。$n = 1$ で、$\hat{f}(0) = \displaystyle \int e^{-x^2/2}\, dx = \sqrt{2\pi}$ と一致する)
  - Proposition 3.2-1 ($\mathcal{F}$ の 4 乗：$f \in \mathcal{S}(\mathbb{R}^n)$ に対して、$\mathcal{F}^2 f(x) = (2\pi)^n f(-x)$ で、$\mathcal{F}^4 = (2\pi)^{2n}\,\mathrm{Id}$ である)
  - Proof (反転公式 $f(x) = (2\pi)^{-n}\displaystyle \int \hat{f}(\xi)e^{ix \cdot \xi}\, d\xi$ から、$(2\pi)^n f(-x) = \displaystyle \int \hat{f}(\xi) e^{-ix \cdot \xi}\, d\xi = \mathcal{F}\hat{f}(x)$ である)
  - Example 3.2-2 (固有値の可能性：Proposition 3.2-1 により、$\mathcal{F}$ の固有値 $\lambda$ は、$\lambda^4 = (2\pi)^{2n}$ を満たす。すなわち $\lambda \in \{(2\pi)^{n/2}\} \cdot \{1, -1, i, -i\}$ である。Example 3.2-1 のガウス関数は、$\lambda = (2\pi)^{n/2}$ の固有関数である)

- **2. エルミート関数**
  - Definition 3.2-1 (エルミート多項式とエルミート関数：$k = 0, 1, 2, \dots$ に対し、エルミート多項式（Hermite polynomial）$H_k$ とエルミート関数 $\psi_k$ を、次で定める。 $H_k(x) = (-1)^k e^{x^2} \frac{d^k}{dx^k} e^{-x^2}, \qquad \psi_k(x) = H_k(x)\, e^{-x^2/2}$)
  - Example 3.2-3 (低次のエルミート関数：$H_0 = 1$、$H_1 = 2x$、$H_2 = 4x^2 - 2$ で、$\psi_0 = e^{-x^2/2}$、$\psi_1 = 2x\, e^{-x^2/2}$、$\psi_2 = (4x^2 - 2)\, e^{-x^2/2}$ である。$H_k$ は、$k$ 次の多項式で、最高次の係数は $2^k$ である)
  - Lemma 3.2-1 (母関数：すべての $x, t \in \mathbb{R}$ について、次が成り立つ。 $G(x, t) := e^{2xt - t^2 - x^2/2} = \sum_{k=0}^{\infty} \psi_k(x)\, \frac{t^k}{k!}$)
  - Proof ($e^{-(x - t)^2} = e^{-x^2}e^{2xt - t^2}$ をテイラー展開する)
  - Example 3.2-4 (母関数の低次の項：$G(x, t) = e^{-x^2/2}\bigl(1 + 2xt + (2x^2 - 1)t^2 + \cdots \bigr)$ で、$t^2/2!$ の係数は、$2(2x^2 - 1)e^{-x^2/2} = \psi_2(x)$ に等しい)
  - Theorem 3.2-2 (エルミート関数の性質：次が成り立つ。 $\displaystyle \int_{\mathbb{R}} \psi_j\, \psi_k\, dx = \sqrt{\pi}\, 2^k\, k!\,\delta_{jk}$ である。；$\hat{\psi_k} = \sqrt{2\pi}\ (-i)^k\,\psi_k$ である。；$\{\psi_k\}$ は、$L^2(\mathbb{R})$ の完全直交系である)
  - Proof (直交性：$\displaystyle \int G(x, s)G(x, t)\, dx = e^{-s^2 - t^2}\int e^{-x^2 + 2x(s + t)}\, dx = \sqrt{\pi}\, e^{2st} = \sqrt{\pi}\sum_k \frac{(2st)^k}{k!}$ である)
  - Example 3.2-5 (固有値の確認：$\psi_1$ について、$\hat{\psi_1} = -i\sqrt{2\pi}\,\psi_1$ を確かめる。$\mathcal{F}[xe^{-x^2/2}] = i\dfrac{d}{d\xi}\mathcal{F}[e^{-x^2/2}] = i\sqrt{2\pi}(-\xi)e^{-\xi^2/2}$ なので、$\hat{\psi_1} = -2i\sqrt{2\pi}\,\xi\, e^{-\xi^2/2} = -i\sqrt{2\pi}\,\psi_1(\xi)$ である。また、$\psi_2$ では、原点で $\hat{\psi_2}(0) = \displaystyle \int (4x^2 - 2)e^{-x^2/2}dx = 4\sqrt{2\pi} - 2\sqrt{2\pi} = 2\sqrt{2\pi}$ で、$-\sqrt{2\pi}\,\psi_2(0) = 2\sqrt{2\pi}$ と一致する。$\|\psi_1\|_2^2 = \displaystyle \int 4x^2e^{-x^2}dx = 2\sqrt{\pi}$ も、$\sqrt{\pi}\cdot 2 \cdot 1!$ と一致する)
  - Corollary 3.2-1 ($n$ 次元のエルミート関数：多重指数 $\kappa = (\kappa_1, \dots, \kappa_n)$ に対し、$\Psi_\kappa(x) = \psi_{\kappa_1}(x_1)\cdots\psi_{\kappa_n}(x_n)$ とおく。$\{\Psi_\kappa\}$ は、$L^2(\mathbb{R}^n)$ の完全直交系で、$\hat{\Psi_\kappa} = (2\pi)^{n/2}(-i)^{|\kappa|}\Psi_\kappa$ である)
  - Proof (変換は、積の形の関数を、各変数の変換の積に分けるので、固有値の式は、Theorem 3.2-2 から従う。直交性は、フビニの定理から従う)
  - Example 3.2-6 (2 次元の固有値：$n = 2$、$\Psi_{(1, 1)}(x) = 4x_1x_2\, e^{-|x|^2/2}$ のとき、$|\kappa| = 2$ なので $\hat{\Psi}_{(1, 1)} = (2\pi)(-i)^2\Psi_{(1, 1)} = -2\pi\,\Psi_{(1, 1)}$ である。固有値 $-2\pi$ は、$\lambda^4 = (2\pi)^4$ を満たす)
  - Remark (調和振動子とフーリエ変換：エルミート関数は、量子力学の調和振動子 $H = -\dfrac{d^2}{dx^2} + x^2$ の固有関数で、$H\psi_k = (2k + 1)\psi_k$ を満たします)

### §3.3 テンパード超関数$S'(\mathbb{R} ^n)$
**内容:** $n$次元での定義、$L^p$関数・多項式増大関数・デルタ関数の包含、主値と有限部分、弱*収束と$S$の稠密性

- **1. 緩増加超関数**
  - Definition 3.3-1 (緩増加超関数：$\mathcal{S}(\mathbb{R}^n)$ 上の連続な線形汎関数を、緩増加超関数（かんぞうかちょうかんすう、tempered distribution）といい、その全体を $\mathcal{S}'(\mathbb{R}^n)$ で表す。線形汎関数 $T$ が連続であることは、ある $C$ と $N$ が存在して、次が成り立つことと同値である。 $|T(\varphi)| \le C \sum_{|\alpha|, |\beta| \le N} p_{\alpha, \beta}(\varphi) \qquad (\varphi \in \mathcal{S})$ $T(\varphi)$ を $\langle T, \varphi \rangle$ とも書く。$T_k \to T$（$\mathcal{S}'$ で）とは、すべての $\varphi \in \mathcal{S}$ で $\langle T_k, \varphi \rangle \to \langle T, \varphi \rangle$ となることをいう)
  - Example 3.3-1 (関数とデルタ：次の対象は、緩増加超関数である。ディラックのデルタ $\delta_a$：$\langle \delta_a, \varphi \rangle = \varphi(a)$。$|\varphi(a)| \le p_{0, 0}(\varphi)$ である。；$f \in L^p(\mathbb{R}^n)$（$1 \le p \le \infty$）：$\langle T_f, \varphi \rangle = \displaystyle \int f\varphi\, dx$。ヘルダーの不等式により $|\langle T_f, \varphi \rangle| \le \|f\|_p\|\varphi\|_{p'}$ で、$\|\varphi\|_{p'}$ は、$\varphi$ の有限個のセミノルムで評価される。；多項式増大の連続関数 $|f(x)| \le C(1 + |x|)^m$。；一方、$e^x$ は、緩増加超関数を定めない。$\varphi(x) = e^{-\sqrt{1 + x^2}} \in \mathcal{S}(\mathbb{R})$ に対し、$\displaystyle \int e^{x - \sqrt{1 + x^2}}\, dx$ は、被積分関数が $x \to \infty$ で $1$ に近づくので、発散する)
  - Definition 3.3-2 (超関数の微分と多項式倍：$T \in \mathcal{S}'$、多重指数 $\alpha$、多項式 $P$ に対し、$\partial^\alpha T$ と $PT$ を、次で定める。 $\langle \partial^\alpha T, \varphi \rangle = (-1)^{|\alpha|}\langle T, \partial^\alpha\varphi \rangle, \qquad \langle PT, \varphi \rangle = \langle T, P\varphi \rangle$)
  - Example 3.3-2 (ヘヴィサイド関数の微分：$H(x) = \mathbf{1}_{[0, \infty)}(x)$ とする。$\displaystyle \langle H', \varphi \rangle = -\displaystyle \int_0^\infty \varphi'(x)\, dx = \varphi(0)$ で、$H' = \delta_0$ である。さらに、$|x|$ の 2 階微分は、$(|x|)' = \operatorname{sgn} x$、$(\operatorname{sgn} x)' = 2\delta_0$ から、$(|x|)'' = 2\delta_0$ である)
  - Proposition 3.3-1 (微分の連続性：$T \in \mathcal{S}'$ ならば、$\partial^\alpha T$、$PT \in \mathcal{S}'$ である。また、$T_k \to T$（$\mathcal{S}'$ で）ならば、$\partial^\alpha T_k \to \partial^\alpha T$ である)
  - Proof (Proposition 3.1-1 により、$\varphi \mapsto \partial^\alpha\varphi$ と $\varphi \mapsto P\varphi$ は、$\mathcal{S}$ の連続な自己写像なので、$\partial^\alpha T$、$PT$ は連続な汎関数である)
  - Example 3.3-3 (滑らかでない関数の収束：$f_k(x) = \dfrac{1}{k}\sin(k^2x)$ は、$\mathbb{R}$ 上で一様に $0$ に収束するので、$\mathcal{S}'$ でも $0$ に収束する。したがって、$f_k' = k\cos(k^2x)$ は $\mathcal{S}'$ で $0$ に収束する。一方、各点では収束せず、$\sup|f_k'| = k \to \infty$ である。超関数の収束では、微分がこの意味で連続になる)

- **2. 主値と有限部分**
  - Definition 3.3-3 (主値：$\mathbb{R}$ 上の主値（しゅち、principal value）$\mathrm{pv}\,\dfrac{1}{x}$ を、次で定める。 $\left\langle \mathrm{pv}\,\frac{1}{x}, \varphi \right\rangle = \lim_{\varepsilon \to 0^+} \int_{|x| > \varepsilon} \frac{\varphi(x)}{x}\, dx$)
  - Example 3.3-4 (主値の値：$\varphi(x) = e^{-x^2}$ は偶関数なので、$\displaystyle \int_{|x| > \varepsilon}\frac{\varphi(x)}{x}\, dx = 0$ で、$\langle \mathrm{pv}\,(1/x), \varphi \rangle = 0$ である。$\varphi(x) = xe^{-x^2}$ では、$\displaystyle \int e^{-x^2}\, dx = \sqrt{\pi}$ である)
  - Proposition 3.3-2 (主値は緩増加超関数：$\mathrm{pv}\,(1/x)$ は、$\mathcal{S}'(\mathbb{R})$ の元で、$\mathrm{pv}\,\dfrac{1}{x} = \dfrac{d}{dx}\log|x|$ である)
  - Proof ($\varphi \in \mathcal{S}$ に対し、$\displaystyle \int_{|x| > \varepsilon}\frac{\varphi(x)}{x}\, dx = \int_{\varepsilon < |x| < 1}\frac{\varphi(x) - \varphi(0)}{x}\, dx + \int_{|x| \ge 1}\frac{\varphi(x)}{x}\, dx$ である（$\displaystyle \int_{\varepsilon < |x| < 1}\frac{dx}{x} = 0$ による）)
  - Definition 3.3-4 (有限部分：$\mathbb{R}$ 上の有限部分（ゆうげんぶぶん、finite part）$\mathrm{Pf}\,\dfrac{1}{x^2}$ を、$\mathrm{Pf}\,\dfrac{1}{x^2} = -\dfrac{d}{dx}\,\mathrm{pv}\,\dfrac{1}{x}$ で定める。すなわち、$\langle \mathrm{Pf}\,x^{-2}, \varphi \rangle = \langle \mathrm{pv}\,x^{-1}, \varphi' \rangle$ である)
  - Example 3.3-5 (有限部分の値：$\varphi(x) = e^{-x^2}$ のとき、$\varphi' = -2xe^{-x^2}$ なので、$\langle \mathrm{Pf}\,x^{-2}, \varphi \rangle = \displaystyle \int (-2e^{-x^2})\, dx = -2\sqrt{\pi} < 0$ である。$1/x^2 > 0$ にもかかわらず、値が負になるのは、発散する部分を、定数として捨てたからである)

- **3. フーリエ変換**
  - Definition 3.3-5 (緩増加超関数のフーリエ変換：$T \in \mathcal{S}'(\mathbb{R}^n)$ のフーリエ変換 $\hat{T}$ を、次で定める。 $\langle \hat{T}, \varphi \rangle = \langle T, \hat{\varphi} \rangle \qquad (\varphi \in \mathcal{S})$)
  - Example 3.3-6 (デルタと定数関数の変換：$\langle \hat{\delta_0}, \varphi \rangle = \hat{\varphi}(0) = \displaystyle \int\varphi\, dx$ なので、$\hat{\delta_0} = 1$ である。$f = 1$ では、$\langle \hat{1}, \varphi \rangle = \displaystyle \int\hat{\varphi}\, d\xi = (2\pi)^n\varphi(0)$（反転公式）で、$\hat{1} = (2\pi)^n\delta_0$ である。また、$e^{ia \cdot x}$ の変換は $(2\pi)^n\delta_a$ である)
  - Theorem 3.3-1 ($\mathrm{pv}\,(1/x)$ のフーリエ変換：$\mathrm{pv}\,\dfrac{1}{x}$ のフーリエ変換は、次である。 $\widehat{\mathrm{pv}\,\frac{1}{x}}(\xi) = -i\pi\,\operatorname{sgn}\xi$)
  - Proof ($\varphi \in \mathcal{S}$ とする)
  - Example 3.3-7 (符号関数の変換：Theorem 3.3-1 と、2 回の変換の公式 $\mathcal{F}^2T = 2\pi\, T(-\,\cdot)$ から、$\widehat{\operatorname{sgn}} = -2i\ \mathrm{pv}\,\dfrac{1}{\xi}$ を得る。実際、$\mathcal{F}^2\,\mathrm{pv}\,x^{-1} = -2\pi\ \mathrm{pv}\,x^{-1}$ と $-i\pi\,\widehat{\operatorname{sgn}}$ が等しいので、$\widehat{\operatorname{sgn}} = \dfrac{-2\pi}{-i\pi}\mathrm{pv}\,\xi^{-1} = -2i\ \mathrm{pv}\,\xi^{-1}$ である)

- **4. 超関数の列の完備性**
  - Theorem 3.3-2 ($\mathcal{S}'$ の列完備性：$T_k \in \mathcal{S}'$ とし、すべての $\varphi \in \mathcal{S}$ について $\langle T_k, \varphi \rangle$ が収束するとする。$\displaystyle \langle T, \varphi \rangle = \displaystyle \lim_k\langle T_k, \varphi \rangle$ とおくと、$T \in \mathcal{S}'$ である)
  - Proof ($T$ は線形である。連続性を示す。各 $\varphi$ で $\{\langle T_k, \varphi \rangle\}_k$ は有界なので、フレシェ空間に対する一様有界性の原理（4-1 関数解析の Theorem 11.2-3）により、同程度連続である)
  - Example 3.3-8 (ディラックの櫛と振動する指数関数：$\displaystyle T_N = \displaystyle \sum_{|m| \le N}\delta_m$ は、$\mathcal{S}'(\mathbb{R})$ で、ディラックの櫛 $\displaystyle \mathrm{III} = \displaystyle \sum_{m \in \mathbb{Z}}\delta_m$ に収束する。$\displaystyle \langle T_N, \varphi \rangle = \displaystyle \sum_{|m| \le N}\varphi(m)$ は、$\varphi \in \mathcal{S}$ で絶対収束するからである。また、$e^{iNx} \to 0$（$N \to \infty$、$\mathcal{S}'$ で）である。$\displaystyle \int e^{iNx}\varphi(x)\, dx = \hat{\varphi}(-N) \to 0$ だからである)
  - Remark (超関数の理論の歴史と他の空間：超関数は、ディラックの形式的な記法から、ソボレフとシュワルツによって、20 世紀半ばに厳密化されました。$\mathcal{S}'$ では、フーリエ変換が自由に使え、偏微分方程式の基本解の構成に有効です)

### §3.4 超関数のたたみ込みと構造定理
**内容:** 多項式増大関数との積、$S$とのたたみ込み、フーリエ変換との交換、テンパード超関数の構造定理

- **1. 乗法子とたたみ込み**
  - Definition 3.4-1 (乗法子：$C^\infty(\mathbb{R}^n)$ の関数 $a$ で、すべての $\alpha$ について、ある $C_\alpha$ と $m_\alpha$ が存在して $|\partial^\alpha a(x)| \le C_\alpha(1 + |x|)^{m_\alpha}$ となるものの全体を、$\mathcal{O}_M$ で表す。$a \in \mathcal{O}_M$、$T \in \mathcal{S}'$ に対し、$aT$ を $\langle aT, \varphi \rangle = \langle T, a\varphi \rangle$ で定める)
  - Example 3.4-1 ($\mathcal{O}_M$ の元：多項式、$e^{ia \cdot x}$、$(1 + |x|^2)^{s}$（$s \in \mathbb{R}$）は、$\mathcal{O}_M$ に属する。$e^{|x|^2}$ は、微分が多項式増大でないので属さない。$a \in \mathcal{O}_M$ ならば、$\varphi \mapsto a\varphi$ は $\mathcal{S}$ の連続な自己写像で（Proposition 3.1-1 と同様）、$aT$ は $\mathcal{S}'$ の元である)
  - Definition 3.4-2 (超関数とテスト関数の畳み込み：$T \in \mathcal{S}'$、$\varphi \in \mathcal{S}$ に対し、$T * \varphi$ を、次で定める。$\tilde{\varphi}(x) = \varphi(-x)$ とおく。 $(T * \varphi)(x) = \langle T,\ \varphi(x - \cdot)\rangle$)
  - Example 3.4-2 (畳み込みの例：$\delta_a * \varphi(x) = \varphi(x - a)$ で、特に $\delta_0 * \varphi = \varphi$ である。$H = \mathbf{1}_{[0, \infty)}$ では、$\displaystyle (H * \varphi)(x) = \displaystyle \int_0^\infty\varphi(x - y)\, dy = \int_{-\infty}^x\varphi(t)\, dt$ である。$f \in L^1$ のときは、通常の畳み込み $f * \varphi$ と一致する)
  - Proposition 3.4-1 (畳み込みの性質：$T \in \mathcal{S}'$、$\varphi, \psi \in \mathcal{S}$ とする。次が成り立つ。 $T * \varphi \in C^\infty$ で、多項式増大であり、$\partial^\alpha(T * \varphi) = (\partial^\alpha T) * \varphi = T * \partial^\alpha\varphi$ である。；$\langle T * \varphi, \psi \rangle = \langle T, \tilde{\varphi} * \psi \rangle$ である。；$\widehat{T * \varphi} = \hat{\varphi}\,\hat{T}$ である)
  - Proof (滑らかさと増大度：$|(T * \varphi)(x)| \le C\sum p_{\alpha, \beta}(\varphi(x - \cdot))$ で、$(1 + |y|)^{|\alpha|} \le (1 + |x|)^{|\alpha|}(1 + |x - y|)^{|\alpha|}$ から、$p_{\alpha, \beta}(\varphi(x - \cdot)) \le C(1 + |x|)^{|\alpha|}$ である)
  - Example 3.4-3 (随伴の公式の確認：$T = \delta_0$ では、$\langle\delta_0 * \varphi, \psi\rangle = \displaystyle \int\varphi\psi\, dx$ で、右辺 $\langle\delta_0, \tilde{\varphi} * \psi\rangle = (\tilde{\varphi} * \psi)(0) = \displaystyle \int\tilde{\varphi}(-y)\psi(y)\, dy = \int\varphi\psi\, dy$ と一致する。また、$\widehat{\delta_0 * \varphi} = \hat{\varphi}$ は、$\hat{\delta_0} = 1$ と整合する)

- **2. 稠密性**
  - Theorem 3.4-1 ($\mathcal{S}$ の $\mathcal{S}'$ での稠密性：$\mathcal{S}(\mathbb{R}^n)$ は、$\mathcal{S}'(\mathbb{R}^n)$ で、弱 * 位相について（列の意味で）稠密である。すなわち、任意の $T \in \mathcal{S}'$ に対し、$T_k \in C_c^\infty$ で、$T_k \to T$（$\mathcal{S}'$ で）となるものがある)
  - Proof ($\rho \in C_c^\infty$、$\rho \ge 0$、$\displaystyle \int\rho = 1$ とし、$\rho_\varepsilon(x) = \varepsilon^{-n}\rho(x/\varepsilon)$ とする)
  - Example 3.4-4 (デルタ関数の近似：$\rho(x) = \dfrac{1}{\sqrt{\pi}}e^{-x^2}$（$n = 1$）とすると、$\delta_0 * \rho_\varepsilon = \rho_\varepsilon$ で、$\rho_\varepsilon = \dfrac{1}{\varepsilon\sqrt{\pi}}e^{-x^2/\varepsilon^2}$ は、$\varepsilon \to 0$ で $\delta_0$ に $\mathcal{S}'$ で収束する。実際、$\displaystyle \int\rho_\varepsilon\varphi\, dx = \int\rho(y)\varphi(\varepsilon y)\, dy \to \varphi(0)$ である。$\rho_\varepsilon(0) = \dfrac{1}{\varepsilon\sqrt{\pi}}$ は、$\varepsilon \to 0$ で発散する)

- **3. 構造定理**
  - Theorem 3.4-2 (緩増加超関数の構造定理：$T \in \mathcal{S}'(\mathbb{R}^n)$ とする。ある整数 $k, m \ge 0$ と、$L^2(\mathbb{R}^n)$ の関数 $g_\alpha$（$|\alpha| \le m$）が存在して、次の形に書ける（符号は $g_\alpha$ に含める）。 $T = \sum_{|\alpha| \le m}\partial^\alpha\bigl((1 + |x|^2)^{k/2}\, g_\alpha\bigr)$)
  - Proof (ノルム $\displaystyle \|\varphi\|_{k, m}^2 = \displaystyle \sum_{|\alpha| \le m}\int(1 + |x|^2)^k|\partial^\alpha\varphi|^2\, dx$ を考える。$s > n/2$ を整数とする)
  - Example 3.4-5 (デルタと主値の表示：$n = 1$ で、$\delta = H'$ である。$H = (1 + x^2)^{1/2}g$、$g = H(1 + x^2)^{-1/2}$ は、$\displaystyle \int_0^\infty\frac{dx}{1 + x^2} = \dfrac{\pi}{2} < \infty$ なので $L^2$ に属し、$\delta = \partial\bigl((1 + x^2)^{1/2}g\bigr)$（$k = 1$、$m = 1$）である。同様に、$\mathrm{pv}\,\dfrac{1}{x} = (\log|x|)'$ で、$\log|x| = (1 + x^2)^{1/2}g$、$g = \log|x|\,(1 + x^2)^{-1/2}$ も $L^2$ に属する)
  - Remark (超関数の階数とソボレフ空間：構造定理の $L^2$ を、$L^p$ や連続関数に置き換える版もあります（シュワルツの構造定理）)

### §3.5 コンパクト台をもつ分布$E'$と空間$D'$
**内容:** テスト関数空間$D$と$E$、台、$E' \subset S' \subset D'$の包含関係、$E'$のフーリエ変換（パーリー＝ウィーナー＝シュワルツの定理）

- **1. 3 つの超関数の空間**
  - Definition 3.5-1 ($\mathcal{D}'$ と $\mathcal{E}'$：$\mathcal{E}$ に、セミノルム $\displaystyle q_{R, m}(\varphi) = \displaystyle \sup_{|x| \le R,\ |\alpha| \le m}|\partial^\alpha\varphi(x)|$（$R, m \ge 0$）で定まる位相を与える。$\mathcal{E}$ 上の連続な線形汎関数の空間を $\mathcal{E}'(\mathbb{R}^n)$ とする。また、$\mathcal{D}$ 上の線形汎関数 $T$ が超関数であるとは、各コンパクト集合 $K$ に対し、ある $C$ と $m$ が存在して、次が成り立つことをいい、その全体を $\mathcal{D}'(\mathbb{R}^n)$ とする。 $|\langle T, \varphi\rangle| \le C\sum_{|\alpha| \le m}\sup|\partial^\alpha\varphi| \qquad (\varphi \in \mathcal{D}_K)$)
  - Example 3.5-1 ($\mathcal{D}'$ に属して $\mathcal{S}'$ に属さない例：局所可積分な関数 $f$ は、すべて $\mathcal{D}'$ の元 $T_f$ を定める。$f(x) = e^{x^2}$ は、$\mathcal{D}'(\mathbb{R})$ に属するが、$\mathcal{S}'$ には属さない。実際、$\varphi(x) = e^{-x^2/2} \in \mathcal{S}$ に対し $\displaystyle \int e^{x^2}\varphi\, dx = \infty$ で、$\varphi_k = \chi_k\varphi \to \varphi$（$\mathcal{S}$ で）だが $\langle T_f, \varphi_k\rangle = \displaystyle \int\chi_ke^{x^2/2}\, dx \to \infty$ なので、連続な拡張がない。$\delta_a$ は、$\mathcal{E}'$ の元である)
  - Proposition 3.5-1 (包含関係：包含 $\mathcal{D} \subset \mathcal{S} \subset \mathcal{E}$ は、連続で、各空間は次の空間で稠密である。このため、制限写像により、$\mathcal{E}' \subset \mathcal{S}' \subset \mathcal{D}'$ が成り立つ)
  - Proof ($\mathcal{S}$ のセミノルムは、$\mathcal{E}$ のセミノルムを、定数倍で押さえる（$q_{R, m}(\varphi) \le \sum p_{0, \beta}(\varphi)$）ので、$\mathcal{S} \to \mathcal{E}$ は連続である)
  - Example 3.5-2 (空間の包含の例：$\delta_0 \in \mathcal{E}'$、$1 \in \mathcal{S}' \setminus \mathcal{E}'$（定数関数は、台がコンパクトでない）、$e^{x^2} \in \mathcal{D}' \setminus \mathcal{S}'$ である。$1 \notin \mathcal{E}'$ は、$\varphi_k(x) = \chi(x - k)$（$\chi \in \mathcal{D}$、$\int\chi = 1$）が、$q_{R, m}$ では $k > R + 2$ で 0 だが、$\langle 1, \varphi_k\rangle = 1$ であることから分かる)

- **2. 台と特異台**
  - Definition 3.5-2 (台と特異台：$T \in \mathcal{D}'$ の台（support）$\operatorname{supp}T$ を、$T$ が 0 である最大の開集合 $U$（$\langle T, \varphi\rangle = 0$、$\varphi \in \mathcal{D}$、$\operatorname{supp}\varphi \subset U$）の補集合と定める。$T$ の特異台（singular support）$\operatorname{sing\,supp}T$ を、$T$ が $C^\infty$ 関数に等しい最大の開集合の補集合と定める)
  - Example 3.5-3 (台と特異台の例：$\operatorname{supp}\delta_a = \{a\}$、$\operatorname{sing\,supp}\delta_a = \{a\}$ である。ヘヴィサイド関数 $H$ では、$\operatorname{supp}H = [0, \infty)$、$\operatorname{sing\,supp}H = \{0\}$ である。$\mathrm{pv}\,(1/x)$ は、$x \ne 0$ で滑らかな関数 $1/x$ に等しいので $\operatorname{sing\,supp} = \{0\}$ であり、台は、$\mathbb{R}$ 全体である（$\varphi$ を原点のまわりの正の関数の導関数にとれば $\langle\mathrm{pv}\,x^{-1}, \varphi\rangle \ne 0$）)
  - Proposition 3.5-2 ($\mathcal{E}'$ とコンパクト台：$T \in \mathcal{D}'$ について、$T$ が $\mathcal{E}'$ に属する（$\mathcal{E}'$ の元の制限である）ための必要十分条件は、$\operatorname{supp}T$ がコンパクトであることである)
  - Proof ($T \in \mathcal{E}'$ とする。$\mathcal{E}'$ の連続性により、ある $R, m, C$ があって $|\langle T, \varphi\rangle| \le Cq_{R, m}(\varphi)$ である)

- **3. ペイリー＝ウィーナー＝シュワルツの定理**
  - Theorem 3.5-1 (ペイリー＝ウィーナー＝シュワルツ：$T \in \mathcal{E}'(\mathbb{R}^n)$、$\operatorname{supp}T \subset \{|x| \le R\}$ とする。このとき、$\hat{T}(\xi) = \langle T_x, e^{-ix \cdot \xi}\rangle$ は、$\mathbb{C}^n$ 全体の整関数 $\hat{T}(\zeta)$ に拡張され、ある $C, N$ があって、次が成り立つ。 $|\hat{T}(\zeta)| \le C(1 + |\zeta|)^N e^{R\,|\operatorname{Im}\zeta|} \qquad (\zeta \in \mathbb{C}^n)$ 逆に（$n = 1$ の場合）、この形の評価をもつ整関数は、$\operatorname{supp}T \subset [-R, R]$ の $T \in \mathcal{E}'(\mathbb{R})$ のフーリエ変換である)
  - Proof (順方向：$\hat{T}(\zeta) = \langle T_x, \chi(x)e^{-ix \cdot \zeta}\rangle$ とおく。ここで $\chi \in \mathcal{D}$ は、$\{|x| \le R\}$ の近傍で $1$ とする)
  - Example 3.5-4 (デルタと区間の指示関数：$T = \delta_a$ では、$\hat{T}(\zeta) = e^{-ia\zeta}$ で、$|e^{-ia\zeta}| = e^{a\operatorname{Im}\zeta} \le e^{|a||\operatorname{Im}\zeta|}$ なので、$R = |a|$ で、定理の評価が成り立つ。$T = \mathbf{1}_{[-1, 1]}$（$R = 1$）では、$\hat{T}(\zeta) = \dfrac{2\sin\zeta}{\zeta}$ は整関数で、$\zeta = i\tau$ では $\dfrac{2\sinh\tau}{\tau} \approx \dfrac{e^\tau}{\tau}$ であり、評価 $C(1 + |\zeta|)^Ne^{|\operatorname{Im}\zeta|}$ に収まる。$\hat{T}(0) = 2$ は、$\int T = 2$ である)
  - Example 3.5-5 (台がコンパクトでない場合：$\hat{\delta_0} = 1$ は、$R = 0$ の評価 $|\hat{T}| \le C$ を満たす。一方、$f(x) = e^{-x^2/2}$ は、台がコンパクトでなく、$\hat{f}(\zeta) = \sqrt{2\pi}\,e^{-\zeta^2/2}$ は、$\zeta = i\tau$ で $\sqrt{2\pi}\,e^{\tau^2/2}$ と、指数型を超えて増大する。台がコンパクトであることは、変換の増大が指数型であることと、同値である)
  - Corollary 3.5-1 (一意性：$T \in \mathcal{E}'(\mathbb{R})$ で、$\hat{T}$ が、実軸のある空でない開区間上で 0 ならば、$T = 0$ である)
  - Proof ($\hat{T}$ は、整関数（Theorem 3.5-1）なので、実軸上の区間で 0 なら、すべての $\zeta$ で 0 である（一致の定理）。よって $\hat{T}|_{\mathbb{R}} = 0$ で、$T = 0$ である)
  - Example 3.5-6 (不確定性の一例：$f \in L^1(\mathbb{R})$ で、台がコンパクトとする。$\hat{f}$ が、$[1, 2]$ で 0 なら $f = 0$ である。したがって、有限な区間に台をもつ関数と、有限な区間に台をもつ変換をもつ関数は、同時には存在しない（0 を除く）)
  - Remark (空間の双対性と他の定理：$\mathcal{D}'$、$\mathcal{S}'$、$\mathcal{E}'$ は、$\mathcal{D}$、$\mathcal{S}$、$\mathcal{E}$ の双対で、超関数の理論の全体像を与えます)

---

## Chapter 4: 特異積分とカルデロン＝ジグムントの理論
**テーマ:** 主値積分・カルデロン＝ジグムント作用素・BMO空間

### §4.1 ハーディ＝リトルウッドの極大作用子
**内容:** 測度論で扱った$\mathbb{R}$上の弱(1,1)型評価の$\mathbb{R}^n$への拡張、$L^p$有界性、放射状減少核による評価、カルデロン＝ジグムント分解

- **1. 極大作用素の弱 $(1, 1)$ 型評価**
  - Definition 4.1-1 (ハーディ＝リトルウッドの極大作用素：$f \in L^1_{\mathrm{loc}}(\mathbb{R}^n)$ に対して、$f$ の極大関数（maximal function）$Mf$ を、次で定める。 $Mf(x) = \sup_{r > 0}\frac{1}{|B(x, r)|}\int_{B(x, r)}|f(y)|\, dy$)
  - Example 4.1-1 (区間の指示関数の極大関数：$n = 1$、$f = \mathbf{1}_{[0, 1]}$ とする。$0 \le x \le 1$ では、小さい $r$ をとれば平均が 1 になるので $Mf(x) = 1$ である。$x > 1$ では、$r = x$（区間 $[0, 2x]$）で最大になり、$Mf(x) = \dfrac{1}{2x}$ である。$x < 0$ では、$r = 1 - x$ で最大になり、$Mf(x) = \dfrac{1}{2(1 - x)}$ である。$Mf \notin L^1$ で、$\displaystyle \int_1^\infty\frac{dx}{2x} = \infty$ である)
  - Lemma 4.1-1 (ヴィタリの被覆補題：$\mathbb{R}^n$ の球の有限族 $\{B_i\}$ に対し、互いに交わらない部分族 $\{B_{i_j}\}$ で、次を満たすものがある。ここで $3B$ は、$B$ と同じ中心をもち、半径を 3 倍にした球である。 $\bigcup_i B_i \subset \bigcup_j 3B_{i_j}$)
  - Proof (半径が最大の球 $B_{i_1}$ を選ぶ。$B_{i_1}$ と交わる球を除き、残りから、半径が最大の球 $B_{i_2}$ を選ぶ。これを繰り返す。族は有限なので、手続きは有限回で終わる。除かれた球 $B$ は、ある選ばれた球 $B_{i_j}$ と交わり、その半径は $B$ の半径以上である)
  - Theorem 4.1-1 (極大作用素の弱 $(1, 1)$ 型評価：$f \in L^1(\mathbb{R}^n)$、$t > 0$ に対して、次が成り立つ。 $\bigl|\{x : Mf(x) > t\}\bigr| \le \frac{3^n}{t}\,\|f\|_1$)
  - Proof ($E_t = \{Mf > t\}$ は開集合（$Mf$ は下半連続）である。$K \subset E_t$ をコンパクト集合とする。各 $x \in K$ に対し、$\displaystyle \int_{B_x}|f| > t|B_x|$ となる球 $B_x$ ($x$ を中心とする) がある)
  - Example 4.1-2 (弱型評価の確認：Example 4.1-1 の $f$ で、$|\{Mf > t\}|$ を計算する。$t < 1/2$ のとき、$[0, 1]$ と、$1 < x < 1/(2t)$ と、$1 - 1/(2t) < x < 0$ の和集合で、測度は $\dfrac{1}{t} - 1$ である。$1/2 \le t < 1$ のときは $[0, 1]$ だけで、測度は 1 である。したがって、$t|\{Mf > t\}| = 1 - t < 1$ で、$\|f\|_1 = 1$ と比べると、定数 $3^n = 3$ は、この例では 1 でも十分である)
  - Corollary 4.1-1 (極大作用素の $L^p$ 有界性：$1 < p \le \infty$ ならば、$\|Mf\|_p \le C_{n, p}\|f\|_p$ である。$p < \infty$ のとき、定数は $C_{n, p} = 2\bigl(p\,3^n/(p - 1)\bigr)^{1/p}$ ととれる)
  - Proof ($M$ は劣線形で、$\|Mf\|_\infty \le \|f\|_\infty$（$A_1 = 1$）で、Theorem 4.1-1 により、弱 $(1, 1)$ 型（$A_0 = 3^n$）である)
  - Example 4.1-3 (定数の評価：$n = 1$、$p = 2$ のとき、$C_{1, 2}^2 = 4 \cdot 2 \cdot 3 = 24$ で、$\|Mf\|_2 \le \sqrt{24}\|f\|_2$ である（Example 1.4-4）。$n = 2$、$p = 2$ では、$C^2 = 4 \cdot 2 \cdot 9 = 72$ である)

- **2. ルベーグの微分定理と放射状減少核**
  - Theorem 4.1-2 (ルベーグの微分定理：$f \in L^1_{\mathrm{loc}}(\mathbb{R}^n)$ ならば、ほとんどすべての $x$ で、次が成り立つ。 $\lim_{r \to 0}\frac{1}{|B(x, r)|}\int_{B(x, r)}f(y)\, dy = f(x)$)
  - Proof (局所性から、$f \in L^1$ としてよい。$\displaystyle \Omega f(x) = \displaystyle \limsup_{r \to 0}\left|\frac{1}{|B(x, r)|}\int_{B(x, r)}f - f(x)\right|$ とおく)
  - Example 4.1-4 (微分定理の確認：$f = \mathbf{1}_{[0, 1]}$ とする。$x = 1/2$ では、$r < 1/2$ のとき平均が 1 なので、極限は $f(1/2) = 1$ である。不連続点 $x = 0$ では、平均は $r \to 0$ で $1/2$ で、$f(0) = 1$ と一致しない。しかし、$x = 0$ は、測度 0 の例外集合である)
  - Proposition 4.1-1 (放射状に減少する核による評価：$K(x) = k(|x|)$ を、$k \ge 0$ が非増加で $K \in L^1(\mathbb{R}^n)$ とし、$K_\varepsilon(x) = \varepsilon^{-n}K(x/\varepsilon)$ とおく。このとき、すべての $f \in L^1_{\mathrm{loc}}$ で、次が成り立つ。 $\sup_{\varepsilon > 0}|(K_\varepsilon * f)(x)| \le \|K\|_1\, Mf(x)$)
  - Proof ($K_\varepsilon$ も同じ形なので、$\varepsilon = 1$ のみ示す)
  - Example 4.1-5 (ポアソン核とガウス核：$n = 1$ のポアソン核 $P(x) = \dfrac{1}{\pi(1 + x^2)}$ は、放射状に減少し、$\|P\|_1 = 1$ である。したがって、調和関数としての拡張 $u(x, \varepsilon) = P_\varepsilon * f(x)$ は、$|u(x, \varepsilon)| \le Mf(x)$ を満たす。ガウス核 $G(x) = (4\pi)^{-n/2}e^{-|x|^2/4}$（熱核）も同様で、$\|G\|_1 = 1$ である)

- **3. カルデロン＝ジグムント分解**
  - Theorem 4.1-3 (カルデロン＝ジグムント分解：$f \in L^1(\mathbb{R}^n)$、$\alpha > 0$ とする。互いに交わらない二進立方体 $Q_j$ が存在して、次を満たす。 $\alpha < \frac{1}{|Q_j|}\int_{Q_j}|f| \le 2^n\alpha, |f| \le \alpha \quad (\text{a.e. on } \mathbb{R}^n \setminus \textstyle\bigcup_j Q_j), \sum_j|Q_j| \le \frac{\|f\|_1}{\alpha}$ したがって、$f = g + b$、$\displaystyle b = \sum_jb_j$ と分けられる。$|g| \le 2^n\alpha$ で、$b_j$ は $Q_j$ に台をもち、$\displaystyle \int b_j = 0$、$\displaystyle \|b_j\|_1 \le 2\int_{Q_j}|f|$ である)
  - Proof (二進立方体（辺が $2^{-m}$ で、頂点が $2^{-m}\mathbb{Z}^n$ の点の立方体）のうち、平均 $\displaystyle \dfrac{1}{|Q|}\displaystyle \int_Q|f|$ が $\alpha$ を超えるものを考える)
  - Example 4.1-6 (分解の具体例：$n = 1$、$f = 8\cdot\mathbf{1}_{[0, 1/4]}$、$\alpha = 2$ とする。$\|f\|_1 = 2$ である。二進区間 $[0, 1/4]$（平均 8）、$[0, 1/2]$（平均 4）は平均が $2$ を超え、$[0, 1]$（平均 $2$）は超えない。極大なものは $Q_1 = [0, 1/2]$ で、平均 $4 \le 2\alpha = 4$ である。$\sum|Q_j| = \dfrac{1}{2} \le \dfrac{\|f\|_1}{\alpha} = 1$ である。$g = 4\cdot\mathbf{1}_{[0, 1/2]}$ で、$b = f - g$ は、$[0, 1/4]$ で $4$、$(1/4, 1/2]$ で $-4$ をとり、$\displaystyle \int b = 0$、$\displaystyle \|b\|_1 = 2 \le 2\int_{Q_1}|f| = 4$ である)
  - Remark (極大作用素の役割と一般化：極大作用素は、ルベーグの微分定理だけでなく、フーリエ級数の収束（カールソンの定理）、特異積分の評価、ハーディ空間の特徴づけなど、調和解析の全体に現れます。$Mf$ の重み付き評価（マッケンハウプトの $A_p$ 条件）も、重要な理論です)

### §4.2 主値積分とヒルベルト変換
**内容:** コーシーの主値、ヒルベルト変換のフーリエ乗数表示、コトラーの恒等式による$L^p$有界性の証明

- **1. 主値積分とフーリエ乗数**
  - Definition 4.2-1 (ヒルベルト変換：$f \in \mathcal{S}(\mathbb{R})$ に対して、ヒルベルト変換（Hilbert transform）を、次で定める。 $Hf(x) = \frac{1}{\pi}\,\mathrm{pv}\!\int_{\mathbb{R}}\frac{f(y)}{x - y}\, dy = \lim_{\varepsilon \to 0}\frac{1}{\pi}\int_{|x - y| > \varepsilon}\frac{f(y)}{x - y}\, dy$ すなわち $Hf = \dfrac{1}{\pi}\,\mathrm{pv}\,\dfrac{1}{x} * f$ である)
  - Example 4.2-1 (区間の指示関数のヒルベルト変換：$f = \mathbf{1}_{[0, 1]}$ に対して、$x \notin [0, 1]$ では、$\displaystyle Hf(x) = \dfrac{1}{\pi}\displaystyle \int_0^1\frac{dy}{x - y} = \dfrac{1}{\pi}\log\left|\dfrac{x}{x - 1}\right|$ である。主値の計算でも、同じ式が $x \in (0, 1)$ で成り立つ。$x = 2$ のとき $Hf(2) = \dfrac{\log 2}{\pi} \approx 0.2206$ である。$|x| \to \infty$ では $Hf(x) \approx \dfrac{1}{\pi x}$ で、$x = 0, 1$ では対数的に発散する)
  - Theorem 4.2-1 (フーリエ乗数表示：$f \in \mathcal{S}(\mathbb{R})$ に対して、次が成り立つ。 $\widehat{Hf}(\xi) = -i\operatorname{sgn}(\xi)\,\hat{f}(\xi)$)
  - Proof (Proposition 3.4-1 により、$\widehat{T * f} = \hat{f}\hat{T}$（$T = \mathrm{pv}\,(1/x)$）で、Theorem 3.3-1 により $\hat{T} = -i\pi\operatorname{sgn}$ である)
  - Example 4.2-2 (三角関数とローレンツ関数：$f = \cos x$ では、$\hat{f} = \pi(\delta_1 + \delta_{-1})$ に $-i\operatorname{sgn}$ をかけると $-i\pi(\delta_1 - \delta_{-1})$ で、これは $\sin x$ の変換である。よって $H\cos = \sin$ で、同様に $H\sin = -\cos$ である。また、$f(x) = \dfrac{1}{1 + x^2}$ では、$\hat{f}(\xi) = \pi e^{-|\xi|}$ なので、$\widehat{Hf} = -i\pi\operatorname{sgn}(\xi)e^{-|\xi|}$ である。逆変換で $\displaystyle Hf(x) = \displaystyle \int_0^\infty e^{-\xi}\sin(x\xi)\, d\xi = \dfrac{x}{1 + x^2}$ を得る)
  - Corollary 4.2-1 ($L^2$ での性質：$H$ は、$L^2(\mathbb{R})$ 上の有界作用素に一意に拡張され、$\|Hf\|_2 = \|f\|_2$（$f$ の変換の $\xi = 0$ を除いて）である。また、$H^2 = -\mathrm{Id}$、$H^* = -H$ である)
  - Proof (乗数 $-i\operatorname{sgn}\xi$ の絶対値は、$\xi \ne 0$ で $1$ なので、プランシュレルの等式から、$\|Hf\|_2 = \|f\|_2$ である。$(-i\operatorname{sgn}\xi)^2 = -1$ から $H^2 = -\mathrm{Id}$ である)
  - Example 4.2-3 (解析信号：$f = \dfrac{1}{1 + x^2}$ に対し、$f + iHf = \dfrac{1 + ix}{1 + x^2} = \dfrac{1}{1 - ix}$ である。これは、上半平面 $\operatorname{Im}z > 0$ で解析的な関数 $\dfrac{1}{1 - iz}$ の境界値である（極は $z = -i$ にある）。一般に $f + iHf$ のフーリエ変換は、$(1 + \operatorname{sgn}\xi)\hat{f}$ で、正の周波数だけをもつ。この関数を、解析信号とよぶ)

- **2. コトラーの恒等式と $L^p$ 有界性**
  - Lemma 4.2-1 (コトラーの恒等式：$f, g \in \mathcal{S}(\mathbb{R})$（複素数値でもよい）に対して、次が成り立つ。 $H\bigl(fHg + gHf\bigr) = Hf\cdot Hg - fg$)
  - Proof ($f_\pm$ を、$\hat{f}\mathbf{1}_{\{\pm\xi > 0\}}$ の逆変換とする。$f = f_+ + f_-$ で、$Hf_+ = -if_+$、$Hf_- = if_-$ である。$g$ も同様に分ける)
  - Example 4.2-4 (恒等式の確認：$f = g = \cos x$ （緩増加関数だが、同じ議論が成り立つ）では、$Hf = \sin x$ で、左辺は $H(2\cos x\sin x) = H(\sin 2x) = -\cos 2x$ である。右辺は $\sin^2x - \cos^2x = -\cos 2x$ で、一致する)
  - Theorem 4.2-2 (ヒルベルト変換の $L^p$ 有界性：$1 < p < \infty$ に対し、ある定数 $A_p$ が存在して、すべての $f \in \mathcal{S}(\mathbb{R})$ で、次が成り立つ。 $\|Hf\|_p \le A_p\,\|f\|_p$ したがって、$H$ は、$L^p(\mathbb{R})$ 上の有界作用素に拡張される)
  - Proof ($p = 2^k$ の場合：$A_2 = 1$ である。実数値の $f \in \mathcal{S}$ をとる。$Hf$ は、滑らかで有界、遠方で $O(1/x)$ なので、$q > 1$ のとき $Hf \in L^q$ である)
  - Example 4.2-5 (定数の評価：$A_2 = 1$ から、$A_4 \le 1 + \sqrt{2} \approx 2.414$、$A_8 \le 2.414 + \sqrt{1 + 5.828} \approx 5.03$ である。ヒルベルト変換の最良の定数は、$A_p = \cot\bigl(\pi/(2p^*)\bigr)$（$p^* = \max(p, p')$）であることが知られている（ピヒョリデス、1972 年）。$p = 4$ では $\cot(\pi/8) = 1 + \sqrt{2} \approx 2.414$ で、上の評価と一致する)
  - Proposition 4.2-1 ($p = 1, \infty$ での非有界性：$H$ は、$L^1(\mathbb{R})$ 上でも、$L^\infty(\mathbb{R})$ 上でも、有界でない)
  - Proof ($f = \mathbf{1}_{[0, 1]} \in L^1 \cap L^\infty$ に対し、Example 4.2-1 により $Hf(x) = \pi^{-1}\log|x/(x - 1)|$ である。これは、$x = 0$ で対数的に発散するので、$L^\infty$ に属さない)
  - Example 4.2-6 (有界関数の変換：$f = \operatorname{sgn}(x)\mathbf{1}_{[-1, 1]}$（有界）に対し、同様に計算すると $Hf(x) = \dfrac{1}{\pi}\bigl(2\log|x| - \log|x^2 - 1|\bigr)$ で、$x \to 0$ で $\dfrac{2}{\pi}\log|x| \to -\infty$ となる。有界関数のヒルベルト変換は、有界とは限らない。$p = 1$ では、弱 $(1, 1)$ 型有界性が、代わりに成り立つ（§4.4）)
  - Remark (ヒルベルト変換と複素解析：ヒルベルト変換は、複素解析と深く関係しています。実数値の関数 $f$ に対し、$f$ の上半平面への調和拡張 $u$ の共役調和関数 $v$ の境界値が $Hf$ で、$u + iv$ が解析関数になります)

### §4.3 カルデロン＝ジグムント核
**内容:** 標準的カルデロン＝ジグムント核の条件、リースポテンシャルの例

- **1. 標準的なカルデロン＝ジグムント核**
  - Definition 4.3-1 (標準的な核：$K : \mathbb{R}^n \setminus \{0\} \to \mathbb{C}$ がカルデロン＝ジグムント核（標準的な核）であるとは、次の 2 条件を満たすことをいう。大きさの条件：$|K(x)| \le A|x|^{-n}$（$x \ne 0$）。；ヘルマンダー条件：すべての $y \ne 0$ について、次が成り立つ。； $\int_{|x| > 2|y|}|K(x - y) - K(x)|\, dx \le B$)
  - Example 4.3-1 (ヒルベルト変換の核：$n = 1$、$K(x) = \dfrac{1}{\pi x}$ とする。$|K| = \dfrac{1}{\pi|x|}$ なので、$A = 1/\pi$ である。$y = 1$ とすると、$\displaystyle \int_{|x| > 2}\left|\frac{1}{x - 1} - \frac{1}{x}\right|\frac{dx}{\pi} = \frac{1}{\pi}\int_{|x| > 2}\frac{dx}{|x||x - 1|} = \frac{1}{\pi}(\log 2 + \log\tfrac{3}{2}) = \frac{\log 3}{\pi}$ である。スケール変換により、同じ値が、すべての $y$ で得られる。$B = \dfrac{\log 3}{\pi} \approx 0.350$ である)
  - Proposition 4.3-1 (勾配条件からの導出：$K \in C^1(\mathbb{R}^n \setminus \{0\})$ で、$|K(x)| \le A|x|^{-n}$ かつ $|\nabla K(x)| \le A'|x|^{-n-1}$ ならば、$K$ はカルデロン＝ジグムント核である)
  - Proof ($|x| > 2|y|$ のとき、$x$ と $x - y$ を結ぶ線分上で $|z| \ge |x|/2$ なので、平均値の定理により $|K(x - y) - K(x)| \le |y|\,A'(|x|/2)^{-n-1}$ である。これを積分して、次を得る)
  - Example 4.3-2 (べき乗型の核：$K(x) = x_j/|x|^{n+1}$ は、$|K| \le |x|^{-n}$ で、$|\nabla K| \le C|x|^{-n-1}$ なので、Proposition 4.3-1 により、カルデロン＝ジグムント核である。$n = 1$ では $K(x) = x/|x|^2 = 1/x$ で、ヒルベルト変換の核である)

- **2. リース変換**
  - Definition 4.3-2 (リース変換：$j = 1, \dots, n$ に対し、$f \in \mathcal{S}(\mathbb{R}^n)$ のリース変換（Riesz transform）$R_jf$ を、次で定める。ここで $c_n = \dfrac{\Gamma((n + 1)/2)}{\pi^{(n+1)/2}}$ である。 $R_jf(x) = c_n\,\mathrm{pv}\!\int_{\mathbb{R}^n}\frac{x_j - y_j}{|x - y|^{n+1}}f(y)\, dy$)
  - Example 4.3-3 (1 次元の場合：$n = 1$ では、$c_1 = \Gamma(1)/\pi = 1/\pi$ で、$R_1f(x) = \dfrac{1}{\pi}\mathrm{pv}\displaystyle\int\dfrac{x - y}{|x - y|^2}f(y)\, dy = \dfrac{1}{\pi}\,\mathrm{pv}\int\dfrac{f(y)}{x - y}\, dy$ で、ヒルベルト変換である。$n = 3$ では、$c_3 = \Gamma(2)/\pi^2 = 1/\pi^2$ である)
  - Theorem 4.3-1 (リース変換のフーリエ乗数：$f \in \mathcal{S}(\mathbb{R}^n)$ に対して、次が成り立つ。 $\widehat{R_jf}(\xi) = -i\,\frac{\xi_j}{|\xi|}\,\hat{f}(\xi)$)
  - Proof ($k_j(x) = x_j/|x|^{n+1}$ の（主値超関数としての）変換を求める)
  - Example 4.3-4 (乗数の確認：$n = 1$ では、乗数が $-i\xi/|\xi| = -i\operatorname{sgn}\xi$ で、Theorem 4.2-1 と一致する。また、$\displaystyle \sum_{j=1}^n\left(-i\frac{\xi_j}{|\xi|}\right)^2 = -\sum_j\frac{\xi_j^2}{|\xi|^2} = -1$ なので、$\displaystyle \sum_jR_j^2 = -\mathrm{Id}$ である。$n = 2$ で $\xi = (3, 4)$ のとき、乗数は $(-3i/5, -4i/5)$ で、その 2 乗の和は $-9/25 - 16/25 = -1$ である)
  - Corollary 4.3-1 (リース変換の $L^2$ 有界性：$R_j$ は、$L^2(\mathbb{R}^n)$ の有界作用素に拡張され、$\|R_jf\|_2 \le \|f\|_2$ である。$\displaystyle \sum_j\|R_jf\|_2^2 = \|f\|_2^2$ である)
  - Proof (プランシュレルの等式と、乗数の大きさ $|\xi_j|/|\xi| \le 1$、$\displaystyle \sum_j\xi_j^2/|\xi|^2 = 1$ から従う)
  - Example 4.3-5 (ガウス関数のリース変換：$n = 1$、$f = e^{-x^2/2}$ のとき、$R_1f$ の変換は、$-i\operatorname{sgn}(\xi)\sqrt{2\pi}\,e^{-\xi^2/2}$ で、これは奇関数である。$\|R_1f\|_2 = \|f\|_2$（$\xi = 0$ は零集合）である)

- **3. リースポテンシャルと HLS 不等式**
  - Definition 4.3-3 (リースポテンシャル：$0 < \alpha < n$ に対し、リースポテンシャル（Riesz potential）$I_\alpha f$ を、次で定める。 $I_\alpha f(x) = \int_{\mathbb{R}^n}\frac{f(y)}{|x - y|^{n - \alpha}}\, dy$)
  - Example 4.3-6 (ニュートンポテンシャル：$n = 3$、$\alpha = 2$ では、核は $|x|^{-1}$ で、$u = \dfrac{1}{4\pi}I_2f$ は、ポアソン方程式 $-\Delta u = f$ の解（ニュートンポテンシャル）である。核 $|x|^{-1}$ のフーリエ変換は $4\pi/|\xi|^2$ で、$-\Delta$ の乗数 $|\xi|^2$ の逆数と一致する。一般に、$|x|^{\alpha - n}$ の変換は、$|\xi|^{-\alpha}$ の定数倍である)
  - Theorem 4.3-2 (ハーディ＝リトルウッド＝ソボレフの不等式：$0 < \alpha < n$、$1 < p < n/\alpha$ とし、$\dfrac{1}{q} = \dfrac{1}{p} - \dfrac{\alpha}{n}$ とする。このとき、ある $C = C(n, \alpha, p)$ が存在して、次が成り立つ。 $\|I_\alpha f\|_q \le C\,\|f\|_p$)
  - Proof ($f \ge 0$ としてよい。$R > 0$ を固定し、積分を $|y| < R$ と $|y| \ge R$ に分ける)
  - Example 4.3-7 (指数の組：$n = 3$、$\alpha = 2$ のとき、$p = 6/5$ に対して、$\dfrac{1}{q} = \dfrac{5}{6} - \dfrac{2}{3} = \dfrac{1}{6}$、$q = 6$ である。$n = 3$、$\alpha = 1$ のときは、$p = 3/2$ に対して $\dfrac{1}{q} = \dfrac{2}{3} - \dfrac{1}{3} = \dfrac{1}{3}$、$q = 3$ である。$p = n/\alpha$ では $q = \infty$ となり、不等式は成り立たない（端点）)
  - Remark (ソボレフの不等式との関係：Theorem 4.3-2 から、ソボレフの不等式 $\|u\|_{q} \le C\|\nabla u\|_p$（$1/q = 1/p - 1/n$）が従います)

### §4.4 カルデロン＝ジグムント作用素の$L^p$有界性
**内容:** 弱(1,1)型有界性と補間による$L^p$有界性

- **1. 弱 $(1, 1)$ 型有界性**
  - Definition 4.4-1 (カルデロン＝ジグムント作用素：$K$ を、Definition 4.3-1 の条件（定数 $A$、$B$）を満たす核とする。線形作用素 $T$ が、$K$ に付随するカルデロン＝ジグムント作用素であるとは、次の 2 条件を満たすことをいう。 $T$ は $L^2(\mathbb{R}^n)$ 上の有界作用素で、$\|Tf\|_2 \le C_0\|f\|_2$ である。；コンパクトな台をもつ $f \in L^2$ と、$x \notin \operatorname{supp}f$ に対し、$Tf(x) = \displaystyle \int K(x - y)f(y)\, dy$ である)
  - Example 4.4-1 (ヒルベルト変換とリース変換：ヒルベルト変換 $H$ は、核 $K(x) = \dfrac{1}{\pi x}$（Example 4.3-1）に付随し、$C_0 = 1$（Corollary 4.2-1）である。リース変換 $R_j$ は、核 $c_nx_j/|x|^{n+1}$（Example 4.3-2）に付随し、$C_0 = 1$（Corollary 4.3-1）である。どちらも、$f$ の台の外では、積分が通常の意味で収束する)
  - Theorem 4.4-1 (弱 $(1, 1)$ 型有界性：$T$ をカルデロン＝ジグムント作用素とする。ある定数 $C_1 = C_1(n, A, B, C_0)$ が存在して、$f \in L^1 \cap L^2$、$\alpha > 0$ のとき、次が成り立つ。 $\bigl|\{x : |Tf(x)| > \alpha\}\bigr| \le \frac{C_1}{\alpha}\|f\|_1$)
  - Proof (Theorem 4.1-3 により、$f = g + b$、$\displaystyle b = \sum_jb_j$ と分解する)
  - Example 4.4-2 (ヒルベルト変換の分布関数：$f = \mathbf{1}_{[0, 1]}$（$\|f\|_1 = 1$）に対し、$Hf = \pi^{-1}\log|x/(x - 1)|$ である。$|Hf| > t$ は、$u = \pi t$ として、$|x - 1| < e^{-u}|x|$ または $|x| < e^{-u}|x - 1|$ と同値である。各々は、長さ $\dfrac{2e^{-u}}{1 - e^{-2u}} = \dfrac{1}{\sinh u}$ の区間で、次を得る。 $|\{|Hf| > t\}| = \frac{2}{\sinh(\pi t)}$ $t\cdot\dfrac{2}{\sinh(\pi t)}$ は、$t \to 0$ で $\dfrac{2}{\pi}$ に近づき、$t > 0$ で $\dfrac{2}{\pi}$ 以下なので、弱 $(1, 1)$ のノルムは $2/\pi \approx 0.637$ である。$\|f\|_1 = 1$ との比は $1$ 未満である)

- **2. $L^p$ 有界性**
  - Theorem 4.4-2 (カルデロン＝ジグムント作用素の $L^p$ 有界性：$T$ をカルデロン＝ジグムント作用素とする。$1 < p < \infty$ に対し、$\|Tf\|_p \le C_p\|f\|_p$（$f \in L^p \cap L^2$）が成り立つ。したがって、$T$ は、$L^p$ 上の有界作用素に拡張される)
  - Proof ($1 < p < 2$：$T$ は劣線形（線形）で、弱 $(1, 1)$ 型（Theorem 4.4-1）かつ強 $(2, 2)$ 型である。Theorem 1.4-1 の $p_0 = 1$、$p_1 = 2$ により、$1 < p < 2$ で強 $(p, p)$ 型である)
  - Example 4.4-3 (リース変換の $L^p$ 有界性：リース変換 $R_j$ は、Theorem 4.4-2 により、すべての $1 < p < \infty$ で $\|R_jf\|_p \le C_{n, p}\|f\|_p$ である。ベクトル値の評価として、$\displaystyle \Bigl\|\bigl(\sum_j|R_jf|^2\bigr)^{1/2}\Bigr\|_p \le C_{n, p}'\|f\|_p$ も成り立つ（ベクトル値の拡張、§4.6 参照）。$n = 1$ で $p = 2$ では $C = 1$ である)
  - Corollary 4.4-1 (ソボレフ空間での同値：$1 < p < \infty$、$f \in \mathcal{S}(\mathbb{R}^n)$ に対し、次が成り立つ。 $\|\nabla f\|_p \simeq \bigl\|(-\Delta)^{1/2}f\bigr\|_p$)
  - Proof ($\partial_jf = -R_j(-\Delta)^{1/2}f$ で、乗数は、$i\xi_j = -(-i\xi_j/|\xi|)|\xi|$ である。したがって、$\|\partial_jf\|_p \le C\|(-\Delta)^{1/2}f\|_p$ である)
  - Example 4.4-4 (ガウス関数での確認：$n = 1$、$p = 2$、$f = e^{-x^2/2}$ とする。$\|f'\|_2^2 = \displaystyle \int x^2e^{-x^2}dx = \dfrac{\sqrt{\pi}}{2}$ で、$\|(-\Delta)^{1/2}f\|_2^2 = \dfrac{1}{2\pi}\displaystyle \int|\xi|^2\cdot 2\pi e^{-\xi^2}d\xi = \dfrac{\sqrt{\pi}}{2}$ である。プランシュレルの等式から、$p = 2$ では等号が成り立つ)
  - Remark (特異積分論の広がり：カルデロン＝ジグムントの理論は、核が $\Omega(x/|x|)|x|^{-n}$（$\Omega$ は球面上で平均 0）の形の斉次な特異積分や、非畳み込み型の核 $K(x, y)$ をもつ作用素へ拡張されます)

### §4.5 ハーディ空間$H^1$とBMO空間
**内容:** $L^1$の代替としての$H^1$、BMOの定義と$H^1$との双対性

- **1. BMO 空間**
  - Definition 4.5-1 (BMO：$f \in L^1_{\mathrm{loc}}(\mathbb{R}^n)$ が有界平均振動をもつ（$f \in \mathrm{BMO}$）とは、次の量が有限であることをいう。 $\|f\|_* = \sup_Q\frac{1}{|Q|}\int_Q|f(x) - f_Q|\, dx$ ここで $Q$ は、すべての立方体を動く。$\|f\|_*$ は、定数関数に対して 0 になるので、BMO は、定数を無視して扱う)
  - Example 4.5-1 (有界関数と $\log|x|$：$f \in L^\infty$ ならば、$\displaystyle \dfrac{1}{|Q|}\displaystyle \int_Q|f - f_Q| \le 2\|f\|_\infty$ なので、$L^\infty \subset \mathrm{BMO}$ である。有界でない例が、$f(x) = \log|x|$（$n = 1$）である。$Q = [-1, 1]$ では $f_Q = -1$ で、平均振動は $\displaystyle \int_0^1|\log x + 1|\, dx = \dfrac{1}{e} + \dfrac{1}{e} = \dfrac{2}{e} \approx 0.736$ である)
  - Proposition 4.5-1 ($\log|x|$ は BMO に属する：$n = 1$ で、$\|\log|x|\,\|_* \le 8\log 2$ である)
  - Proof ($I$ を長さ $\ell$ の区間とし、$f = \log|x|$ とする)
  - Theorem 4.5-1 (ジョン＝ニーレンバーグの不等式：$f \in \mathrm{BMO}(\mathbb{R}^n)$、$Q$ を立方体、$\lambda > 0$ とする。次が成り立つ。ここで $L = 2(1 + 2^n)\|f\|_*$ である。 $\bigl|\{x \in Q : |f(x) - f_Q| > \lambda\}\bigr| \le 2\,e^{-\lambda\log 2/L}\,|Q|$)
  - Proof ($\|f\|_* = 1$ と正規化する。$\displaystyle E(\lambda) = \displaystyle \sup_Q\dfrac{|\{x \in Q : |f - f_Q| > \lambda\}|}{|Q|}$ とおく)
  - Example 4.5-2 ($\log|x|$ での減衰：$f = \log|x|$、$Q = [-1, 1]$、$f_Q = -1$ では、$\lambda \ge 1$ のとき、$\{x \in Q : |f - f_Q| > \lambda\} = \{|x| < e^{-1-\lambda}\}$ で、相対的な測度は $e^{-1-\lambda}$ である。$\lambda = 2$ では $e^{-3} \approx 0.0498$ で、指数的に減衰する)
  - Corollary 4.5-1 ($L^p$ 平均振動：$f \in \mathrm{BMO}$ ならば、すべての $1 \le p < \infty$ と立方体 $Q$ に対し、$\displaystyle \left(\dfrac{1}{|Q|}\displaystyle \int_Q|f - f_Q|^p\right)^{1/p} \le C_{n, p}\|f\|_*$ である)
  - Proof ($\displaystyle \dfrac{1}{|Q|}\displaystyle \int_Q|f - f_Q|^p = \dfrac{p}{|Q|}\int_0^\infty\lambda^{p-1}\bigl|\{|f - f_Q| > \lambda\}\bigr|\, d\lambda \le 2p\int_0^\infty\lambda^{p-1}e^{-\lambda\log 2/L}\, d\lambda$ で、右辺は $2p\,\Gamma(p)\,(L/\log 2)^p$ に等しい)

- **2. ハーディ空間 $H^1$ と双対性**
  - Definition 4.5-2 (原子と $H^1$：関数 $a$ が、立方体 $Q$ に付随する $(1, 2)$ 原子（atom）であるとは、次を満たすことをいう。 $\operatorname{supp}a \subset Q, \qquad \|a\|_2 \le |Q|^{-1/2}, \qquad \int a = 0$ ハーディ空間 $H^1(\mathbb{R}^n)$ を、原子 $a_j$ と $\displaystyle \sum_j|\lambda_j| < \infty$ により $\displaystyle f = \sum_j\lambda_ja_j$ と書ける関数の全体とし、$\displaystyle \|f\|_{H^1} = \inf\sum_j|\lambda_j|$（下限は、すべての表示について）とおく)
  - Example 4.5-3 (原子の例：$n = 1$、$Q = [0, 1]$、$a = \mathbf{1}_{[0, 1/2]} - \mathbf{1}_{[1/2, 1]}$ は、原子である。$\|a\|_2 = 1 = |Q|^{-1/2}$、$\displaystyle \int a = 0$ で、$\|a\|_1 = 1$ である。一般に、原子 $a$ は、$\|a\|_1 \le |Q|^{1/2}\|a\|_2 \le 1$ を満たすので、$H^1 \subset L^1$ で、$\|f\|_1 \le \|f\|_{H^1}$ である。また $\displaystyle \int f = 0$ である)
  - Theorem 4.5-2 (フェフェルマンの双対性：$b \in \mathrm{BMO}$ に対し、$\ell_b(f) = \displaystyle \int fb\, dx$ は、$H^1$ 上の有界な線形汎関数に拡張され、$|\ell_b(f)| \le C\|b\|_*\|f\|_{H^1}$ である。逆に、$H^1$ 上の任意の有界な線形汎関数 $\ell$ は、$\ell = \ell_b$（$b \in \mathrm{BMO}$、$\|b\|_* \le \|\ell\|$）の形に書ける)
  - Proof (前半：原子 $a$（立方体 $Q$）に対し、$\displaystyle \int a = 0$ から、コーシー＝シュワルツの不等式と Corollary 4.5-1（$p = 2$）により、次が成り立つ)
  - Example 4.5-4 (原子と $\log|x|$ の対：Example 4.5-3 の原子 $a$ と $b = \log|x|$ に対し、$\displaystyle \int ab = \int_0^{1/2}\log x\, dx - \int_{1/2}^1\log x\, dx = \Bigl(-\frac{\log 2}{2} - \frac{1}{2}\Bigr) - \Bigl(-\frac{1}{2} + \frac{\log 2}{2}\Bigr) = -\log 2 \approx -0.693$ である。これは、Proposition 4.5-1 の評価 $\|b\|_* \le 8\log 2$ と、原子のノルム 1 から出る上限 $C\|b\|_*$ の範囲に収まる)
  - Remark (リース変換と $H^1$、BMO：特異積分作用素は、$L^\infty$ ではなく BMO へ、$L^1$ ではなく $H^1$ から $L^1$ へ、有界に作用します)

### §4.6 リトルウッド＝ペイリー理論とミフリンの乗数定理
**内容:** 二進分解と平方関数による$L^p$ノルムの特徴づけ、フーリエ乗数の$L^p$有界性

- **1. 二進分解と $L^2$ の等式**
  - Definition 4.6-1 (リトルウッド＝ペイリー分解：$\varphi \in C_c^\infty(\mathbb{R}^n)$ を、$0 \le \varphi \le 1$、$|\xi| \le 1$ で $\varphi = 1$、$|\xi| \ge 2$ で $\varphi = 0$ となる放射状に非増加な関数とし、$\eta(\xi) = \varphi(\xi) - \varphi(2\xi)$ とおく。$\eta$ は、$\dfrac{1}{2} \le |\xi| \le 2$ に台をもち、$\displaystyle \sum_{j \in \mathbb{Z}}\eta(2^{-j}\xi) = 1$（$\xi \ne 0$）を満たす。$f \in L^2$ に対し、$\Delta_jf = \mathcal{F}^{-1}\bigl[\eta(2^{-j}\xi)\hat{f}(\xi)\bigr]$ を、周波数 $2^j$ 付近の成分という)
  - Example 4.6-1 (分割の確認：$\xi \ne 0$ のとき、$N \to \infty$ で、和 $\displaystyle \sum_{j=-N}^N\eta(2^{-j}\xi) = \varphi(2^{-N}\xi) - \varphi(2^{N+1}\xi)$ は、$1 - 0 = 1$ に収束する。$|\xi| = 1.5$ のとき、$\eta(2^{-j}\xi) \ne 0$ となるのは、$2^{-j}\cdot 1.5 \in (1/2, 2)$、すなわち $j = 0$（引数 $1.5$）、$j = 1$（引数 $0.75$）の 2 つだけで、各点で重なりは高々 2 つである)
  - Theorem 4.6-1 ($L^2$ のリトルウッド＝ペイリーの等式：$f \in L^2(\mathbb{R}^n)$ に対し、次が成り立つ。 $\frac{1}{2}\|f\|_2^2 \le \sum_{j \in \mathbb{Z}}\|\Delta_jf\|_2^2 \le \|f\|_2^2$)
  - Proof (プランシュレルの等式により、$\displaystyle \sum_j\|\Delta_jf\|_2^2 = \dfrac{1}{(2\pi)^n}\int\Bigl(\sum_j\eta(2^{-j}\xi)^2\Bigr)|\hat{f}|^2\, d\xi$ である)
  - Example 4.6-2 (急な切り分けでの等式：急な切り分け $\mathbf{1}_{\{2^j \le |\xi| < 2^{j+1}\}}$ では、直交性から $\displaystyle \sum_j\|\Delta_jf\|_2^2 = \|f\|_2^2$ が等号で成り立つ。$n = 1$、$\hat{f}(\xi) = e^{-|\xi|}$ では、$\|\Delta_jf\|_2^2 = \dfrac{1}{2\pi}\bigl(e^{-2^{j+1}} - e^{-2^{j+2}}\bigr)$ で、$j \in \mathbb{Z}$ の和は、望遠鏡のように打ち消し合って $\dfrac{1}{2\pi}$ になる。これは $\|f\|_2^2 = \dfrac{1}{2\pi}\displaystyle \int e^{-2|\xi|}d\xi = \dfrac{1}{2\pi}$ と一致する)

- **2. ミフリンの乗数定理**
  - Theorem 4.6-2 (ミフリンの乗数定理：$s = \lfloor n/2\rfloor + 1$ とし、$m \in C^s(\mathbb{R}^n \setminus \{0\})$ が、$|\alpha| \le s$ のすべての $\alpha$ について、次を満たすとする。 $|\partial^\alpha m(\xi)| \le A\,|\xi|^{-|\alpha|} \qquad (\xi \ne 0)$ このとき、$T_mf = \mathcal{F}^{-1}[m\hat{f}]$ は、$1 < p < \infty$ で $L^p$ 有界で、$\|T_mf\|_p \le C_{n, p}A\|f\|_p$ である)
  - Proof ($m_j(\xi) = m(\xi)\eta(2^{-j}\xi)$ とし、$\mu_j(\zeta) = m_j(2^j\zeta) = m(2^j\zeta)\eta(\zeta)$ とおく)
  - Example 4.6-3 (ミフリンの条件を満たす乗数：次は、ミフリンの条件を満たす。(a) $m(\xi) = \xi_j/|\xi|$（リース変換）。(b) 0 次斉次な滑らかな関数 $m(\xi) = \xi_1\xi_2/|\xi|^2$（$n = 2$）。斉次性により $|\partial^\alpha m| \le C|\xi|^{-|\alpha|}$ である。(c) 純虚数のべき $m(\xi) = |\xi|^{i\gamma}$（$\gamma \in \mathbb{R}$）。$|\partial^\alpha m| \le C(1 + |\gamma|)^{|\alpha|}|\xi|^{-|\alpha|}$ である。一方、$m = \mathbf{1}_{\{|\xi| < 1\}}$（球の指示関数）は、不連続なので条件を満たさない（$n \ge 2$ では、$p \ne 2$ で $L^p$ 有界でないことが、フェフェルマンにより示された）)
  - Corollary 4.6-1 (楕円型評価：$1 < p < \infty$ に対し、$f \in \mathcal{S}(\mathbb{R}^n)$ で、次が成り立つ。 $\|\partial_k\partial_lf\|_p \le C_{n, p}\,\|\Delta f\|_p$)
  - Proof ($\widehat{\partial_k\partial_lf} = -\xi_k\xi_l\hat{f}$ と $\widehat{\Delta f} = -|\xi|^2\hat{f}$ から、$\partial_k\partial_lf = T_m(\Delta f)$、$m(\xi) = \xi_k\xi_l/|\xi|^2$ である)
  - Example 4.6-4 ($p = 2$ での最良定数：$p = 2$ では、乗数の大きさ $\left|\dfrac{\xi_k\xi_l}{|\xi|^2}\right|$ の上限が定数で、$k = l$ のときは $1$、$k \ne l$ のときは $\dfrac{1}{2}$（$|\xi_1\xi_2| \le |\xi|^2/2$）である。したがって、$n = 2$、$f = x_1x_2e^{-|x|^2/2}$ などで、$\|\partial_1\partial_2f\|_2 \le \dfrac{1}{2}\|\Delta f\|_2$ が成り立ち、定数 $1/2$ は最良である)

- **3. リトルウッド＝ペイリーの不等式**
  - Lemma 4.6-1 (ヒンチンの不等式：$\varepsilon_j = \pm 1$ を、独立で、確率 $1/2$ ずつの確率変数とする。$1 \le p < \infty$ に対し、次が成り立つ。 $c_p\Bigl(\sum_j|a_j|^2\Bigr)^{1/2} \le \Bigl(\mathbb{E}\Bigl|\sum_j\varepsilon_ja_j\Bigr|^p\Bigr)^{1/p} \le C_p\Bigl(\sum_j|a_j|^2\Bigr)^{1/2}$)
  - Proof ($a_j$ は実数としてよい（複素数は実部と虚部に分ける）。$\displaystyle X = \sum_j\varepsilon_ja_j$ とおく)
  - Example 4.6-5 ($p = 4$ の計算：$a_1 = a_2 = 1$ のとき、$X = \varepsilon_1 + \varepsilon_2$ は、確率 $1/4$ で $\pm 2$、確率 $1/2$ で $0$ である。$\mathbb{E}X^2 = 2 = \sum a_j^2$、$\mathbb{E}X^4 = \dfrac{1}{4}\cdot 16\cdot 2 = 8$ である。一般に $\mathbb{E}X^4 = 3\sigma^4 - 2\sum a_j^4$ で、$3\cdot 4 - 2\cdot 2 = 8$ と一致する)
  - Theorem 4.6-3 (リトルウッド＝ペイリーの不等式：$1 < p < \infty$ に対し、ある定数 $c_p, C_p > 0$ があって、すべての $f \in L^p(\mathbb{R}^n)$ で、次が成り立つ。 $c_p\|f\|_p \le \Bigl\|\Bigl(\sum_{j \in \mathbb{Z}}|\Delta_jf|^2\Bigr)^{1/2}\Bigr\|_p \le C_p\|f\|_p$)
  - Proof (右の不等式：符号 $\varepsilon = (\varepsilon_j)$ に対し、$\displaystyle T_\varepsilon f = \sum_j\varepsilon_j\Delta_jf$ の乗数 $\displaystyle m_\varepsilon(\xi) = \sum_j\varepsilon_j\eta(2^{-j}\xi)$ は、各点で高々 2 項の和で、$|\partial^\alpha m_\varepsilon(\xi)| \le C_\alpha|\xi|^{-|\alpha|}$ が $\varepsilon$ によらず成り立つ)
  - Example 4.6-6 (平方関数の計算：$f$ の周波数が、1 つの環状領域だけに含まれる（$\hat{f}$ が $\{3/4 \le |\xi| \le 1\}$ に台をもつ）場合、$\Delta_jf \ne 0$ となるのは、$j = 0, 1$ の 2 つだけで、平方関数 $(|\Delta_0f|^2 + |\Delta_1f|^2)^{1/2}$ は、$f$ と同程度の大きさをもつ。$p = 2$ では、Theorem 4.6-1 により、$\displaystyle \|S(f)\|_2^2 = \sum_j\|\Delta_jf\|_2^2$ が $\|f\|_2^2$ の $1/2$ 倍から 1 倍の間にある)
  - Remark (関数空間の特徴づけ：リトルウッド＝ペイリーの不等式は、ソボレフ空間 $W^{s, p}$ やベゾフ空間、トリーベル＝リゾルキン空間の、周波数分解による特徴づけの出発点です)

---

## Chapter 5: 擬微分作用素
**テーマ:** 記号クラス・擬微分作用素の定義・積の公式・楕円型作用素への応用

### §5.1 記号クラス$S^m_{\rho,\delta}$の定義
**内容:** 振幅記号の微分条件による記号クラスの定義と例

- **1. 記号クラス**
  - Definition 5.1-1 (記号クラス：$m \in \mathbb{R}$、$0 \le \delta < \rho \le 1$ とする。$a \in C^\infty(\mathbb{R}^n \times \mathbb{R}^n)$ が記号クラス $S^m_{\rho, \delta}$ に属するとは、すべての多重指数 $\alpha, \beta$ に対して、ある定数 $C_{\alpha\beta}$ が存在して、次が成り立つことをいう。 $\bigl|\partial_\xi^\alpha\partial_x^\beta a(x, \xi)\bigr| \le C_{\alpha\beta}\,\langle\xi\rangle^{m - \rho|\alpha| + \delta|\beta|}$ $S^m_{1, 0}$ を $S^m$ と書く。$\displaystyle S^{-\infty} = \bigcap_mS^m_{\rho, \delta}$ とおく)
  - Example 5.1-1 (標準的な記号：$a(\xi) = \langle\xi\rangle^m$ は $S^m$ に属する。実際、$\partial_{\xi_j}\langle\xi\rangle^m = m\xi_j\langle\xi\rangle^{m-2}$ で、1 回の微分ごとに、次数が 1 下がる。$a(x, \xi) = (2 + \sin x)\langle\xi\rangle^2$（$n = 1$）は $S^2$ に属する。$x$ に関する微分は、有界な関数にしかならず、次数が上がらないからである。ガウス関数 $e^{-|\xi|^2}$ は $S^{-\infty}$ に属する。一方、$e^\xi$ は、どの $S^m_{\rho, \delta}$ にも属さない)
  - Proposition 5.1-1 (微分係数の多項式と基本演算：$a_\alpha \in C_b^\infty(\mathbb{R}^n)$（すべての導関数が有界な関数）のとき、$\displaystyle \sum_{|\alpha| \le m}a_\alpha(x)\xi^\alpha \in S^m$ である。$a \in S^{m_1}_{\rho, \delta}$、$b \in S^{m_2}_{\rho, \delta}$ に対し、次が成り立つ。 $ab \in S^{m_1 + m_2}_{\rho, \delta}$ である。；$\partial_\xi^\alpha\partial_x^\beta a \in S^{m_1 - \rho|\alpha| + \delta|\beta|}_{\rho, \delta}$ である)
  - Proof (多項式の場合は、$\partial_\xi^\gamma\xi^\alpha$ が $|\xi|^{|\alpha| - |\gamma|}$ 程度で、$\partial_x^\beta a_\alpha$ が有界であることから従う（$|\xi|^k \le \langle\xi\rangle^k$）)
  - Example 5.1-2 ($\rho < 1$ の記号：$n = 1$、$0 < \rho < 1$ として、$a(\xi) = \langle\xi\rangle^me^{i\langle\xi\rangle^{1-\rho}}$ とする。$\partial_\xi e^{i\langle\xi\rangle^{1-\rho}} = i(1 - \rho)\dfrac{\xi}{\langle\xi\rangle^{1+\rho}}e^{i\langle\xi\rangle^{1-\rho}}$ は、次数が $-\rho$ なので、$a \in S^m_{\rho, 0}$ である。しかし、$\partial_\xi a$ の次数は $m - \rho$ で、$m - 1$ より大きいので、$a \notin S^m_{1, 0}$ である)

- **2. 漸近和**
  - Proposition 5.1-2 (漸近和：$a_j \in S^{m_j}_{\rho, \delta}$（$j = 0, 1, 2, \dots$）で、$m_j$ が単調に減少して $-\infty$ に発散するとする。このとき、$a \in S^{m_0}_{\rho, \delta}$ で、すべての $N$ について $\displaystyle a - \displaystyle \sum_{j < N}a_j \in S^{m_N}_{\rho, \delta}$ となるものが存在し、$S^{-\infty}$ を除いて一意である。この $a$ を、$\displaystyle a \sim \sum_ja_j$ と書く)
  - Proof ($\chi \in C^\infty(\mathbb{R}^n)$ を、$|\xi| \le 1$ で $0$、$|\xi| \ge 2$ で $1$ とし、$\displaystyle a = \sum_j\chi(\xi/R_j)a_j$（$R_j \nearrow \infty$）を考える)
  - Example 5.1-3 ($\langle\xi\rangle^m$ の漸近展開：$|\xi| > 1$ で、二項展開により $\displaystyle \langle\xi\rangle^m = |\xi|^m(1 + |\xi|^{-2})^{m/2} \sim |\xi|^m\displaystyle \sum_{k \ge 0}\binom{m/2}{k}|\xi|^{-2k}$ である。$m = 1$、$|\xi| = 10$ のとき、$\langle\xi\rangle = \sqrt{101} \approx 10.049876$ で、展開の第 3 項までの和は $10\bigl(1 + \tfrac{1}{2}\cdot 10^{-2} - \tfrac{1}{8}\cdot 10^{-4}\bigr) = 10.049875$ で、一致する)
  - Remark (古典記号と展開：記号 $a$ が古典的であるとは、$\displaystyle a \sim \sum_ja_j$ で、各 $a_j$ が $|\xi| \ge 1$ で $\xi$ について $m - j$ 次の斉次関数であることをいいます)

### §5.2 擬微分作用素の定義
**内容:** 振動積分による作用素の定義、$S(\mathbb{R} ^n)$上の連続性

- **1. 作用素の定義**
  - Definition 5.2-1 (擬微分作用素：記号 $a \in S^m_{\rho, \delta}$ に対し、$\mathcal{S}(\mathbb{R}^n)$ 上の作用素 $\operatorname{Op}(a)$ を、次で定める。これを擬微分作用素（pseudodifferential operator）といい、その全体を $\Psi^m_{\rho, \delta}$ で表す。 $\operatorname{Op}(a)u(x) = \frac{1}{(2\pi)^n}\int_{\mathbb{R}^n}e^{ix \cdot \xi}\,a(x, \xi)\,\hat{u}(\xi)\, d\xi$)
  - Example 5.2-1 (微分作用素と畳み込み作用素：$\displaystyle a(x, \xi) = \sum_\alpha a_\alpha(x)\xi^\alpha$ なら、$\displaystyle \operatorname{Op}(a)u = \sum_\alpha a_\alpha(x)D^\alpha u$（$D = -i\partial$）である。たとえば $P = -\dfrac{d}{dx}\left(c(x)\dfrac{d}{dx}\right) + 1$ は、$Pu = -c\,u'' - c'u' + u$ なので、記号は $p(x, \xi) = c(x)\xi^2 - ic'(x)\xi + 1$ である。$a(x, \xi) = a(\xi)$ が $x$ によらない場合、$\operatorname{Op}(a)u = \mathcal{F}^{-1}[a\hat{u}]$ で、フーリエ乗数作用素である。$a = \langle\xi\rangle^{-2}$、$n = 1$ のとき、$\mathcal{F}^{-1}\bigl[\dfrac{1}{1 + \xi^2}\bigr] = \dfrac{1}{2}e^{-|x|}$ から、$\operatorname{Op}(a)u = \dfrac{1}{2}e^{-|\cdot|} * u$ である)
  - Theorem 5.2-1 ($\mathcal{S}$ 上の連続性：$a \in S^m_{\rho, \delta}$ ならば、$\operatorname{Op}(a)$ は、$\mathcal{S}(\mathbb{R}^n)$ から $\mathcal{S}(\mathbb{R}^n)$ への連続な線形作用素である)
  - Proof ($u \in \mathcal{S}$ に対し、$\hat{u} \in \mathcal{S}$ で、$a$ は多項式増大なので、積分は絶対収束する)
  - Example 5.2-2 (ガウス関数への作用：$n = 1$、$a(\xi) = \xi$、$u = e^{-x^2/2}$ とする。$\operatorname{Op}(\xi)u = -iu' = ixe^{-x^2/2}$ で、$\mathcal{S}$ の元である。また $\widehat{u} = \sqrt{2\pi}e^{-\xi^2/2}$ から、直接 $\dfrac{1}{2\pi}\displaystyle \int e^{ix\xi}\xi\sqrt{2\pi}e^{-\xi^2/2}d\xi = ixe^{-x^2/2}$ と確かめられる)

- **2. 積分核と擬局所性**
  - Definition 5.2-2 (積分核：$\operatorname{Op}(a)$ の積分核を、次の振動積分で定める。 $K(x, y) = \frac{1}{(2\pi)^n}\int e^{i(x - y)\cdot\xi}\,a(x, \xi)\, d\xi$ すなわち $\operatorname{Op}(a)u(x) = \displaystyle \int K(x, y)u(y)\, dy$ である。$K(x, \cdot)$ は、$\xi \mapsto a(x, \xi)$ の逆フーリエ変換を $x - y$ で評価したもので、超関数としての意味をもつ)
  - Example 5.2-3 (核の例：$a = \langle\xi\rangle^{-2}$（$n = 1$）の核は、$K(x, y) = \dfrac{1}{2}e^{-|x - y|}$ で、$x = y$ で微分可能でなく（$|x - y|$ の尖り）、$x \ne y$ では滑らかで、指数的に減衰する。$a = 1$ では $K = \delta(x - y)$ で、$a = \xi$ では $K = -i\delta'(x - y)$ である。どちらも、対角線 $x = y$ に台をもつ)
  - Theorem 5.2-2 (核の減衰：$a \in S^m_{\rho, \delta}$ とする。核 $K$ は、$\{x \ne y\}$ で $C^\infty$ で、任意の $N$ と、$x, y$ の微分の任意の階数に対して、次が成り立つ。 $|\partial_x^\beta\partial_y^\gamma K(x, y)| \le C\,|x - y|^{-N} \qquad (|x - y| \ge 1)$)
  - Proof ($(x - y)^\alpha e^{i(x - y)\cdot\xi} = (-i\partial_\xi)^\alpha e^{i(x - y)\cdot\xi}$ と部分積分により、$(x - y)^\alpha K(x, y) = (2\pi)^{-n}\displaystyle \int e^{i(x - y)\cdot\xi}\bigl(i\partial_\xi\bigr)^\alpha a(x, \xi)\, d\xi$ である)
  - Example 5.2-4 (核の評価の確認：Example 5.2-3 の $K(x, y) = \dfrac{1}{2}e^{-|x - y|}$ では、$|x - y| = 5$ で $K = \dfrac{1}{2}e^{-5} \approx 0.00337$ で、$|x - y|^{-N}$（たとえば $N = 3$ で $0.008$）で押さえられる。実際には、指数関数的に減衰し、任意のべきで評価できる)
  - Corollary 5.2-1 (擬局所性：$\varphi, \psi \in C_c^\infty(\mathbb{R}^n)$ で、$\operatorname{supp}\varphi \cap \operatorname{supp}\psi = \emptyset$ ならば、$\varphi\operatorname{Op}(a)\psi$ の核 $\varphi(x)K(x, y)\psi(y)$ は、$C_c^\infty(\mathbb{R}^{2n})$ に属する。特に、$\varphi\operatorname{Op}(a)\psi$ は、$\mathcal{E}'$ から $C_c^\infty$ への作用素として、滑らかにする)
  - Proof ($\operatorname{supp}\varphi \times \operatorname{supp}\psi$ はコンパクトで、対角線と交わらない)
  - Example 5.2-5 (擬局所性の例：$a = \langle\xi\rangle^{-2}$ の作用素 $\operatorname{Op}(a)$ を、$u = \delta_0$（原点のデルタ）に作用させる（乗数作用素は、畳み込みとして超関数にも作用する）と、$\operatorname{Op}(a)\delta_0(x) = \dfrac{1}{2}e^{-|x|}$ である。この関数は $x = 0$ で滑らかでないが、$x \ne 0$ では滑らかである。したがって、$\operatorname{sing\,supp}\operatorname{Op}(a)\delta_0 = \{0\} = \operatorname{sing\,supp}\delta_0$ で、特異台は増えない)
  - Remark (他の定義の流儀：ここでは、記号を $x$ の位置にかける左量子化 $\operatorname{Op}(a)$ を使いました)

### §5.3 記号の積と合成公式
**内容:** 擬微分作用素の合成の記号展開、可換性の誤差評価

- **1. 合成公式**
  - Theorem 5.3-1 (合成公式：$a \in S^{m_1}_{\rho, \delta}$、$b \in S^{m_2}_{\rho, \delta}$ とする。このとき、$\operatorname{Op}(a)\operatorname{Op}(b) = \operatorname{Op}(c)$ となる記号 $c \in S^{m_1 + m_2}_{\rho, \delta}$ があり、次の漸近展開をもつ。 $c(x, \xi) \sim \sum_\alpha\frac{1}{\alpha!}\,\partial_\xi^\alpha a(x, \xi)\;D_x^\alpha b(x, \xi)$ ここで $D_x = -i\partial_x$ で、$\alpha$ の項は、$S^{m_1 + m_2 - (\rho - \delta)|\alpha|}_{\rho, \delta}$ に属する)
  - Proof ((概略) $u \in \mathcal{S}$ に対し、$\widehat{\operatorname{Op}(b)u}(\eta) = (2\pi)^{-n}\displaystyle \iint e^{-iy \cdot \eta + iy \cdot \xi}b(y, \xi)\hat{u}(\xi)\, d\xi\, dy$ である)
  - Example 5.3-1 (微分作用素の合成：$n = 1$、$a(\xi) = \xi$、$b(x) = \sin x$ とする。$\operatorname{Op}(a)\operatorname{Op}(b)u = -i(\sin x\cdot u)' = \sin x\cdot(-iu') - i\cos x\cdot u$ なので、記号は $c(x, \xi) = \xi\sin x - i\cos x$ である。公式の最初の 2 項は、$\alpha = 0$ で $\xi\sin x$、$\alpha = 1$ で $\partial_\xi a\cdot D_xb = 1\cdot(-i\cos x)$ で、これに一致する。$\partial_\xi^2a = 0$ なので、展開は 2 項で終わる)
  - Proposition 5.3-1 (随伴作用素：$a \in S^m_{\rho, \delta}$ に対し、$L^2$ の内積に関する随伴 $\operatorname{Op}(a)^*$ は、$\operatorname{Op}(a^*)$、$a^* \in S^m_{\rho, \delta}$ で、次の展開をもつ。 $a^*(x, \xi) \sim \sum_\alpha\frac{1}{\alpha!}\,\partial_\xi^\alpha D_x^\alpha\overline{a(x, \xi)}$)
  - Proof ((概略) $\langle\operatorname{Op}(a)u, v\rangle = \displaystyle \iint e^{i(x - y)\cdot\xi}a(x, \xi)u(y)\overline{v(x)}\, dy\, d\xi\,dx\,(2\pi)^{-n}$ を、$u$ と $v$ の役割を入れ替えて読むと、$\operatorname{Op}(a)^*$ の記号 $a^*(y, \xi) = (2\pi)^{-n}\displaystyle \iint e^{-ix \cdot \zeta}\overline{a(y + x, \xi + \zeta)}\, dx\, d\zeta$ を得る)
  - Example 5.3-2 (1 階作用素の随伴：$n = 1$、$a(x, \xi) = c(x)\xi$ とする。$\operatorname{Op}(a)u = -ic\,u'$ で、部分積分により $\langle -icu', v\rangle = \langle u, -i(\bar{c}v)'\rangle$ なので、$\operatorname{Op}(a)^*v = -i(\bar{c}v)' = \bar{c}\,(-iv') - i\bar{c}'v$ である。公式では、$\alpha = 0$ の項 $\bar{c}\xi$ と、$\alpha = 1$ の項 $\partial_\xi D_x(\bar{c}\xi) = -i\bar{c}'$ で、$a^* = \bar{c}\xi - i\bar{c}'$ となり、直接計算と一致する)
  - Corollary 5.3-1 (交換子：$a \in S^{m_1}$、$b \in S^{m_2}$（$\rho = 1$、$\delta = 0$）に対し、交換子 $[\operatorname{Op}(a), \operatorname{Op}(b)]$ は、$\operatorname{Op}(c)$、$c \in S^{m_1 + m_2 - 1}$ で、次が成り立つ。 $c - (-i)\{a, b\} \in S^{m_1 + m_2 - 2}, \{a, b\} = \sum_j\bigl(\partial_{\xi_j}a\,\partial_{x_j}b - \partial_{x_j}a\,\partial_{\xi_j}b\bigr)$)
  - Proof (Theorem 5.3-1 で $\operatorname{Op}(a)\operatorname{Op}(b)$ と $\operatorname{Op}(b)\operatorname{Op}(a)$ の記号の展開を比べる。$\alpha = 0$ の項 $ab$ は等しいので打ち消し合う)
  - Example 5.3-3 (交換子の計算：$a = \xi$、$b = \sin x$（$n = 1$）では、$\{a, b\} = \cos x$ で、交換子は $[\operatorname{Op}(\xi), \sin x] = -i\cos x$ で、Example 5.3-1 の結果と一致する（展開が 2 項で終わるので、誤差項はない）。次数は $m_1 + m_2 - 1 = 1 + 0 - 1 = 0$ で、原作用素より 1 階低い)

- **2. $L^2$ 有界性とソボレフ空間**
  - Definition 5.3-1 (ソボレフ空間 $H^s$：$s \in \mathbb{R}$ に対し、ソボレフ空間 $H^s(\mathbb{R}^n)$ を、$u \in \mathcal{S}'$ で $\hat{u} \in L^2_{\mathrm{loc}}$ かつ次のノルムが有限なものの全体とする。 $\|u\|_{H^s} = \left(\frac{1}{(2\pi)^n}\int\langle\xi\rangle^{2s}|\hat{u}(\xi)|^2\, d\xi\right)^{1/2}$)
  - Example 5.3-4 (ソボレフ空間の例：$H^0 = L^2$（プランシュレルの等式）で、$H^1$ のノルムは、$\|u\|_{H^1}^2 = \|u\|_2^2 + \|u'\|_2^2$（$n = 1$）である。$\delta_0 \in H^s$ となるのは、$\displaystyle \int\langle\xi\rangle^{2s}d\xi < \infty$、すなわち $s < -1/2$（$n = 1$）のときである。$e^{-|x|}$ は、$\hat{u} = 2/(1 + \xi^2)$ から、$\langle\xi\rangle^{2s - 4}$ が可積分、すなわち $s < 3/2$ のとき $H^s$ に属する)
  - Theorem 5.3-2 ($L^2$ 有界性：$a \in S^0_{\rho, \delta}$（$0 \le \delta < \rho \le 1$）ならば、$\operatorname{Op}(a)$ は、$L^2(\mathbb{R}^n)$ 上の有界作用素に拡張される)
  - Proof ((概略) まず、$a \in S^{-n-1}_{\rho, \delta}$ の場合、核の評価（Theorem 5.2-2 と、$|K(x, y)| \le C\displaystyle \int\langle\xi\rangle^{-n-1}d\xi$）により、$\displaystyle \sup_x\displaystyle \int|K|\, dy$ と $\displaystyle \sup_y\displaystyle \int|K|\, dx$ が有限で、シューアの判定法（$\displaystyle \|Tu\|_2^2 \le \sup_x\int|K|dy\cdot\sup_y\int|K|dx\cdot\|u\|_2^2$）により有界である)
  - Example 5.3-5 ($\langle\xi\rangle^{-1}$ の作用：$a = \langle\xi\rangle^{-1} \in S^{-1}$ では、$|a| \le 1$ で、$\|\operatorname{Op}(a)u\|_2 \le \|u\|_2$ である。$\|\operatorname{Op}(a)u\|_{H^1} = \|u\|_{L^2}$（等長）で、$\operatorname{Op}(a)$ は、$L^2$ から $H^1$ への等長写像である)
  - Corollary 5.3-2 ($H^s$ 上の有界性：$a \in S^m_{\rho, \delta}$ ならば、すべての $s \in \mathbb{R}$ で、$\operatorname{Op}(a)$ は、$H^s$ から $H^{s-m}$ への有界作用素に拡張される)
  - Proof ($\Lambda^t = \operatorname{Op}(\langle\xi\rangle^t)$ とおくと、$\|u\|_{H^s} = \|\Lambda^su\|_2$ である)
  - Example 5.3-6 (変数係数の 2 階作用素：$P = -\dfrac{d}{dx}\bigl(c(x)\dfrac{d}{dx}\bigr) + 1$、$c(x) = 2 + \sin x$ は、$|c| \le 3$、$|c'| \le 1$ なので、$u \in H^2$ に対し、$\|Pu\|_2 \le 3\|u''\|_2 + \|u'\|_2 + \|u\|_2 \le 5\|u\|_{H^2}$ である。したがって、$P : H^2 \to L^2$ は有界で、Corollary 5.3-2 の（$m = 2$、$s = 2$）の場合の例である)
  - Remark (合成公式の意味と応用：合成公式の最初の項が記号の積であることは、擬微分作用素の「主記号」の計算が、普通の関数の積と同じであることを意味します。補正項が、$\rho - \delta$ だけ次数が下がることから、交換子は、1 階低い作用素になります)

### §5.4 楕円型記号と逆作用素
**内容:** 楕円型の定義、パラメトリックスの構成、正則性定理への応用

- **1. 楕円型記号**
  - Definition 5.4-1 (楕円型記号：$a \in S^m_{\rho, \delta}$ が楕円型であるとは、ある $c > 0$ と $R > 0$ が存在して、次が成り立つことをいう。 $|a(x, \xi)| \ge c\,\langle\xi\rangle^m \qquad (|\xi| \ge R,\ x \in \mathbb{R}^n)$)
  - Example 5.4-1 (楕円型と非楕円型：$-\Delta + 1$ の記号 $|\xi|^2 + 1 = \langle\xi\rangle^2$ は、$S^2$ で楕円型である。$P = -\dfrac{d}{dx}\bigl(c(x)\dfrac{d}{dx}\bigr) + 1$（$c = 2 + \sin x \ge 1$）の記号 $p = c\xi^2 - ic'\xi + 1$ は、$|p| \ge \operatorname{Re}p = c\xi^2 + 1 \ge \xi^2 + 1$ なので楕円型である。波動作用素 $\partial_t^2 - \partial_x^2$ の記号 $-\tau^2 + \xi^2$ は、$\tau = \pm\xi$ で 0 になるので楕円型でない)
  - Lemma 5.4-1 (逆数の記号：$a \in S^m_{\rho, \delta}$ が楕円型とし、$\chi \in C^\infty$ を、$|\xi| \le R$ で $0$、$|\xi| \ge 2R$ で $1$ とする。このとき、$b_0 = \chi/a \in S^{-m}_{\rho, \delta}$ である)
  - Proof ($|\xi| \ge R$ で $|a| \ge c\langle\xi\rangle^m$ なので、$1/a$ が定義され、$|1/a| \le c^{-1}\langle\xi\rangle^{-m}$ である)
  - Example 5.4-2 (逆数の計算：$a = c(x)\xi^2 + 1$（$c \ge 1$、$c' \le 1$）では、$\partial_x(1/a) = -c'\xi^2/(c\xi^2 + 1)^2$ で、$|\xi| \to \infty$ で $-c'/(c^2\xi^2)$ に近づく。これは $\xi^{-2}$ 程度で、$1/a$ 自身と同じ次数 $-2$ である（$\delta = 0$ では、$x$ の微分で次数が上がらない）)

- **2. パラメトリックス**
  - Theorem 5.4-1 (パラメトリックスの存在：$a \in S^m_{\rho, \delta}$ が楕円型ならば、$b \in S^{-m}_{\rho, \delta}$ が存在して、次が成り立つ。ここで $R_1, R_2$ は、$S^{-\infty}$ の記号をもつ平滑化作用素である。 $\operatorname{Op}(b)\operatorname{Op}(a) = \mathrm{Id} + R_1, \qquad \operatorname{Op}(a)\operatorname{Op}(b) = \mathrm{Id} + R_2$)
  - Proof ((概略) Lemma 5.4-1 の $b_0 = \chi/a$ をとる)
  - Example 5.4-3 (パラメトリックスの低次項：$P = -\dfrac{d}{dx}\bigl(c\dfrac{d}{dx}\bigr) + 1$、$c = 2 + \sin x$ とする。$x = 0$ では $c = 2$、$c' = 1$ である。最初の近似 $b_0 = 1/(c\xi^2)$（$|\xi|$ 大）に対して、合成公式で $b_0p = 1 - \dfrac{ic'}{c\xi} + \dfrac{1}{c\xi^2}$ で、$-i\partial_\xi b_0\,\partial_xp$ の項は $\dfrac{2ic'}{c\xi}$ である。2 つの $\xi^{-1}$ の項の和は $\dfrac{ic'}{c\xi}$ で、これを打ち消す補正 $b_1$ は、$b_1 = -\dfrac{ic'}{c^2\xi^3}$ である。$x = 0$ では $b \approx \dfrac{1}{2\xi^2} - \dfrac{i}{4\xi^3}$ である)

- **3. 楕円型正則性**
  - Theorem 5.4-2 (楕円型正則性：$P = \operatorname{Op}(a)$（$a \in S^m_{\rho, \delta}$ 楕円型）とし、$u \in \mathcal{S}'$ が、ある $s_0$ で $u \in H^{s_0}$ とする。$Pu \in H^s$ ならば、$u \in H^{s+m}$ であり、次の評価が成り立つ。 $\|u\|_{H^{s+m}} \le C\bigl(\|Pu\|_{H^s} + \|u\|_{H^{s_0}}\bigr)$)
  - Proof (Theorem 5.4-1 により、$u = \operatorname{Op}(b)Pu - R_1u$ である)
  - Example 5.4-4 (正則性の例：$P = -\dfrac{d^2}{dx^2} + 1$（$m = 2$）、$f = e^{-|x|} \in H^s$（$s < 3/2$）に対し、$Pu = f$ の解 $u$ は、$\hat{u} = \hat{f}/(1 + \xi^2) = 2/(1 + \xi^2)^2$ で、$u \in H^{s+2}$（$s + 2 < 7/2$）である。$u$ は $C^2$ で、3 階の導関数が $x = 0$ で跳ぶ。解は、右辺より 2 階滑らかになる)
  - Corollary 5.4-1 (特異台の保存：$P$ が楕円型で、$\displaystyle u \in \bigcup_sH^s$（たとえば $u \in \mathcal{E}'$）ならば、$\operatorname{sing\,supp}u = \operatorname{sing\,supp}Pu$ である)
  - Proof ($\subset$ の向き：$u = \operatorname{Op}(b)Pu - R_1u$ で、擬局所性（Corollary 5.2-1）により、$\operatorname{sing\,supp}\operatorname{Op}(b)Pu \subset \operatorname{sing\,supp}Pu$ で、$R_1u \in C^\infty$ なので、$\operatorname{sing\,supp}u \subset \operatorname{sing\,supp}Pu$ である)
  - Example 5.4-5 (特異性の伝播しない例：$P = -2\dfrac{d^2}{dx^2} + 1$ に対し、$Pu = \delta_0$ の解は $u = \dfrac{1}{2\sqrt{2}}e^{-|x|/\sqrt{2}}$ である（$u'$ の $x = 0$ での跳びが $-1/2$ なので、$-2\cdot(-1/2) = 1$ となる）。$\operatorname{sing\,supp}u = \{0\} = \operatorname{sing\,supp}\delta_0$ である。特異性は、$x = 0$ にとどまり、動かない。波動作用素（楕円型でない）では、特異性が伝播して、この性質が成り立たない)
  - Remark (楕円型理論とその先：楕円型正則性は、ワイルの補題（調和関数は滑らか）の一般化です。擬微分作用素の理論は、さらに、特異性を波面集合（余接束上の集合）で追跡する超局所解析へ進み、ヒルベルト空間 $H^s$ の評価を、局所的・方向別に精密にします)

---

## Chapter 6: ウェーブレット理論
**テーマ:** 多重解像度解析・ウェーブレット基底・ウェーブレット変換

### §6.1 多重解像度解析の定義
**内容:** スケーリング関数・多重解像度解析の公理と構成

- **1. 多重解像度解析の公理**
  - Definition 6.1-1 (多重解像度解析：$L^2(\mathbb{R})$ の閉部分空間の列 $\{V_j\}_{j \in \mathbb{Z}}$ が多重解像度解析（multiresolution analysis、MRA）であるとは、次の 4 条件を満たすことをいう。包含：$V_j \subset V_{j+1}$（$j \in \mathbb{Z}$）である。；スケール：$f \in V_j \Leftrightarrow f(2\,\cdot) \in V_{j+1}$ である。；完全性：$\displaystyle \bigcap_jV_j = \{0\}$、$\displaystyle \overline{\bigcup_jV_j} = L^2(\mathbb{R})$ である。；基底：ある $\varphi \in V_0$ が存在して、$\{\varphi(\cdot - k)\}_{k \in \mathbb{Z}}$ が $V_0$ の正規直交基底となる。この $\varphi$ をスケーリング関数という)
  - Example 6.1-1 (ハールの MRA：$\varphi = \mathbf{1}_{[0, 1)}$、$V_j = \bigl\{f \in L^2 : f$ は各区間 $[2^{-j}k, 2^{-j}(k + 1))$ で定数$\bigr\}$ は、MRA である。$\{\varphi(\cdot - k)\}$ は、$V_0$ の正規直交基底（区間が重ならず、$\|\varphi\|_2 = 1$）である。$\bigcap V_j = \{0\}$ は、$j \to -\infty$ で、定数の区間が任意に長くなり、$L^2$ に入る定数は $0$ だけであることによる。$\overline{\bigcup V_j} = L^2$ は、階段関数が $L^2$ で稠密であることによる)
  - Example 6.1-2 (シャノンの MRA：$V_0 = \{f \in L^2 : \operatorname{supp}\hat{f} \subset [-\pi, \pi]\}$、$V_j = \{f : \operatorname{supp}\hat{f} \subset [-2^j\pi, 2^j\pi]\}$ は、MRA である。スケーリング関数は $\varphi(x) = \dfrac{\sin\pi x}{\pi x}$（$\hat{\varphi} = \mathbf{1}_{[-\pi, \pi]}$）で、$\{\varphi(\cdot - k)\}$ は $V_0$ の正規直交基底（標本化定理）である。$\varphi(0) = 1$、$\varphi(1/2) = \dfrac{2}{\pi} \approx 0.637$ である)

- **2. スケーリング関数の性質**
  - Proposition 6.1-1 (2 スケール関係：$\varphi$ を MRA のスケーリング関数とする。数列 $h = (h_k) \in \ell^2$（$\sum|h_k|^2 = 1$）が存在して、次が成り立つ。 $\varphi(x) = \sqrt{2}\sum_{k \in \mathbb{Z}}h_k\,\varphi(2x - k), \qquad \hat{\varphi}(\xi) = m_0\!\left(\frac{\xi}{2}\right)\hat{\varphi}\!\left(\frac{\xi}{2}\right)$ ここで $\displaystyle m_0(\xi) = \dfrac{1}{\sqrt{2}}\displaystyle \sum_kh_ke^{-ik\xi}$ は、$2\pi$ 周期関数である)
  - Proof ($\varphi \in V_0 \subset V_1$ で、$\{\sqrt{2}\varphi(2x - k)\}_k$ は $V_1$ の正規直交基底（スケール条件）なので、$\displaystyle \varphi = \sum_kh_k\sqrt{2}\varphi(2x - k)$、$h_k = \langle\varphi, \sqrt{2}\varphi(2\cdot - k)\rangle$ で、パーセヴァルの等式から $\sum|h_k|^2 = \|\varphi\|_2^2 = 1$ である)
  - Example 6.1-3 (ハールの 2 スケール関係：ハールでは、$\varphi(x) = \varphi(2x) + \varphi(2x - 1)$ なので、$h_0 = h_1 = \dfrac{1}{\sqrt{2}}$ で、$m_0(\xi) = \dfrac{1 + e^{-i\xi}}{2}$ である。$\hat{\varphi}(\xi) = \dfrac{1 - e^{-i\xi}}{i\xi}$ で、実際、$m_0(\xi/2)\hat{\varphi}(\xi/2) = \dfrac{1 + e^{-i\xi/2}}{2}\cdot\dfrac{1 - e^{-i\xi/2}}{i\xi/2} = \dfrac{1 - e^{-i\xi}}{i\xi}$ が成り立つ)
  - Theorem 6.1-1 (直交性の判定：$\varphi \in L^2(\mathbb{R})$ に対し、$\{\varphi(\cdot - k)\}_{k \in \mathbb{Z}}$ が正規直交系であるための必要十分条件は、次が成り立つことである。 $\sum_{k \in \mathbb{Z}}\bigl|\hat{\varphi}(\xi + 2\pi k)\bigr|^2 = 1 \qquad (\text{ほとんどすべての } \xi)$)
  - Proof (プランシュレルの等式により、$\langle\varphi, \varphi(\cdot - k)\rangle = \dfrac{1}{2\pi}\displaystyle \int|\hat{\varphi}(\xi)|^2e^{ik\xi}\, d\xi$ である。積分を長さ $2\pi$ の区間に分けると、次を得る)
  - Example 6.1-4 (ハールとシャノンでの確認：シャノンでは、$\hat{\varphi} = \mathbf{1}_{[-\pi, \pi]}$ なので、$\xi \in (-\pi, \pi)$ では、$k = 0$ の項だけが 1 で、和は 1 である。ハールでは、$|\hat{\varphi}(\xi)|^2 = \dfrac{\sin^2(\xi/2)}{(\xi/2)^2}$ で、$\xi = \pi$ のとき $\displaystyle \sum_k\frac{1}{(\pi/2 + \pi k)^2} = \frac{4}{\pi^2}\sum_k\frac{1}{(2k + 1)^2} = \frac{4}{\pi^2}\cdot\frac{\pi^2}{4} = 1$ である)
  - Corollary 6.1-1 (QMF 条件：$\varphi$ のスケーリング関数に対する $m_0$ は、次を満たす。 $|m_0(\xi)|^2 + |m_0(\xi + \pi)|^2 = 1 \qquad (\text{ほとんどすべての } \xi)$)
  - Proof (Theorem 6.1-1 の和に $2\xi$ を代入し、$\hat{\varphi}(2\xi + 2\pi k) = m_0(\xi + \pi k)\hat{\varphi}(\xi + \pi k)$ を使う)
  - Example 6.1-5 (QMF 条件の確認：ハールでは、$|m_0(\xi)|^2 = \cos^2\dfrac{\xi}{2}$、$|m_0(\xi + \pi)|^2 = \sin^2\dfrac{\xi}{2}$ で、和は 1 である。シャノンでは、$m_0 = \mathbf{1}_{[-\pi/2, \pi/2]}$（$2\pi$ 周期に拡張）で、$m_0(\xi)$ と $m_0(\xi + \pi)$ の台は互いに補い合い、$|m_0(\xi)|^2 + |m_0(\xi + \pi)|^2 = 1$ である)

- **3. フィルターからの構成**
  - Theorem 6.1-2 (無限積による構成：$m_0$ を、三角多項式で、$m_0(0) = 1$ と QMF 条件を満たすものとする。このとき、無限積 $\displaystyle \hat{\varphi}(\xi) = \displaystyle \prod_{j=1}^\infty m_0(2^{-j}\xi)$ は、$\xi \in \mathbb{R}$ で広義一様に収束し、コンパクトな台をもつ超関数 $\varphi$ のフーリエ変換である。さらに、コーエンの条件（$m_0$ が $[-\pi/3, \pi/3]$ に零点をもたない）を満たせば、$\varphi \in L^2$ で、$\{\varphi(\cdot - k)\}$ は正規直交系である)
  - Proof ((概略) $m_0(0) = 1$ と、$m_0$ が滑らかなことから、$|m_0(\eta) - 1| \le C|\eta|$ で、積 $\displaystyle \prod_jm_0(2^{-j}\xi)$ は $|\xi| \le R$ で一様に収束する)
  - Example 6.1-6 (ハールの無限積：$m_0(\xi) = \dfrac{1 + e^{-i\xi}}{2}$ に対し、$\displaystyle \prod_{j=1}^Jm_0(2^{-j}\xi) = \prod_{j=1}^J\frac{1 + e^{-i\xi/2^j}}{2} = \frac{1 - e^{-i\xi}}{2^J(1 - e^{-i\xi/2^J})}$ である。$J \to \infty$ で、分母は $2^J\cdot\dfrac{i\xi}{2^J} = i\xi$ に近づくので、$\hat{\varphi}(\xi) = \dfrac{1 - e^{-i\xi}}{i\xi}$、すなわち $\varphi = \mathbf{1}_{[0, 1)}$ である)
  - Remark (多重解像度解析の背景：多重解像度解析は、メイヤーが 1986 年に連続ウェーブレットの正規直交基底を構成した後、マラとメイヤーが 1988 年に、一般的な枠組みとして定式化しました)

### §6.2 スケーリング関数とウェーブレット
**内容:** マザーウェーブレットの構成、直交ウェーブレット基底の存在

- **1. ウェーブレットの構成**
  - Definition 6.2-1 (ウェーブレット空間とウェーブレット：MRA $\{V_j\}$ に対し、$W_j$ を、$V_j$ の $V_{j+1}$ における直交補空間とする。すなわち、次が成り立つ。 $V_{j+1} = V_j \oplus W_j, \qquad W_j \perp V_j$ $\{\psi(\cdot - k)\}_{k \in \mathbb{Z}}$ が $W_0$ の正規直交基底となる関数 $\psi \in W_0$ を、ウェーブレット（マザーウェーブレット）という。$\psi_{j,k}(x) = 2^{j/2}\psi(2^jx - k)$ とおく)
  - Example 6.2-1 (ハールのウェーブレット：ハールの MRA では、$V_1$ の元は、長さ $1/2$ の区間で定数で、$V_0$ の元は、長さ $1$ の区間で定数である。$V_0$ に直交する部分は、各単位区間 $[k, k + 1)$ で、平均が 0 となる関数である。この空間は、次の $\psi$ の整数平行移動で張られる。 $\psi(x) = \mathbf{1}_{[0, 1/2)}(x) - \mathbf{1}_{[1/2, 1)}(x) = \varphi(2x) - \varphi(2x - 1)$ $\|\psi\|_2 = 1$ で、$\psi(\cdot - k)$ は台が重ならないので、正規直交である)
  - Theorem 6.2-1 (ウェーブレットの構成：$\{V_j\}$ を MRA、$\varphi$ をスケーリング関数、$m_0$ を Proposition 6.1-1 のフィルターとする。$\psi$ を次で定める。 $\hat{\psi}(\xi) = -e^{-i\xi/2}\,\overline{m_0\!\left(\frac{\xi}{2} + \pi\right)}\,\hat{\varphi}\!\left(\frac{\xi}{2}\right)$ このとき、$\{\psi(\cdot - k)\}_k$ は $W_0$ の正規直交基底で、$\{\psi_{j,k}\}_{j, k \in \mathbb{Z}}$ は $L^2(\mathbb{R})$ の正規直交基底である)
  - Proof (記号 $\eta = \xi/2$ とおき、$\hat{\psi}(2\eta) = -e^{-i\eta}\overline{m_0(\eta + \pi)}\hat{\varphi}(\eta)$ と、$\hat{\varphi}(2\eta) = m_0(\eta)\hat{\varphi}(\eta)$ を使う)
  - Example 6.2-2 (ハールの場合の確認：$m_0(\xi) = \dfrac{1 + e^{-i\xi}}{2}$、$\hat{\varphi}(\xi) = \dfrac{1 - e^{-i\xi}}{i\xi}$ に対し、$m_0(\xi/2 + \pi) = \dfrac{1 - e^{-i\xi/2}}{2}$ なので、次を得る。 $\hat{\psi}(\xi) = -e^{-i\xi/2}\cdot\frac{1 - e^{i\xi/2}}{2}\cdot\frac{1 - e^{-i\xi/2}}{i\xi/2} = \frac{(1 - e^{-i\xi/2})^2}{i\xi}$ これは、$\psi = \mathbf{1}_{[0, 1/2)} - \mathbf{1}_{[1/2, 1)}$ のフーリエ変換 $\dfrac{(1 - e^{-i\xi/2}) - (e^{-i\xi/2} - e^{-i\xi})}{i\xi}$ と一致する)
  - Proposition 6.2-1 (ウェーブレットの平均値：$\varphi \in L^1(\mathbb{R})$ かつ $\hat{\varphi}(0) \neq 0$ とする。このとき、$\hat{\psi}(0) = 0$、すなわち、次が成り立つ。 $\int_{\mathbb{R}}\psi(x)\, dx = 0$)
  - Proof (QMF 条件で、$|m_0(0)|^2 + |m_0(\pi)|^2 = 1$ である。$\hat{\varphi}(2\eta) = m_0(\eta)\hat{\varphi}(\eta)$ に $\eta = 0$ を代入し、$\hat{\varphi}(0) \neq 0$ から $m_0(0) = 1$ を得る)
  - Example 6.2-3 (ハール基底による $f(x) = x$ の展開：$f(x) = x$（$[0, 1)$ 上、その外では 0）を、ハールの基底で展開する。まず、$\displaystyle \langle f, \varphi\rangle = \displaystyle \int_0^1x\, dx = \dfrac{1}{2}$ である。長さ $L = 2^{-j}$ の区間 $[k2^{-j}, (k + 1)2^{-j})$ で、左半分の積分から右半分の積分を引くと、$-\dfrac{L}{2}\cdot\dfrac{L}{2} = -\dfrac{L^2}{4}$ なので、$c_{j,k} = \langle f, \psi_{j,k}\rangle = -2^{-3j/2 - 2}$（$j \ge 0$、$0 \le k < 2^j$）である。パーセヴァルの等式を確かめる。 $\|f\|_2^2 = \frac{1}{3}, \qquad \langle f, \varphi\rangle^2 + \sum_{j \ge 0}2^j\cdot2^{-3j - 4} = \frac{1}{4} + \frac{1}{16}\cdot\frac{4}{3} = \frac{1}{3}$)

- **2. 高速ウェーブレット変換**
  - Theorem 6.2-2 (マラの分解と再構成：$h_l$ を実数列とし、$g_l = (-1)^lh_{1 - l}$ とおく。$a_{j,k} = \langle f, \varphi_{j,k}\rangle$、$d_{j,k} = \langle f, \psi_{j,k}\rangle$ に対し、次が成り立つ。 $a_{j,k} = \sum_lh_l\,a_{j + 1, 2k + l}, d_{j,k} = \sum_lg_l\,a_{j + 1, 2k + l}$ 逆に、次の再構成の式が成り立つ。 $a_{j + 1, n} = \sum_kh_{n - 2k}\,a_{j,k} + \sum_kg_{n - 2k}\,d_{j,k}$)
  - Proof (2 スケール関係 $\displaystyle \varphi(x) = \sqrt{2}\sum_lh_l\varphi(2x - l)$ を、$x$ を $2^jx - k$ に置き換えて、$2^{j/2}$ を掛けると、$\displaystyle \varphi_{j,k} = \sum_lh_l\varphi_{j + 1, 2k + l}$ を得る)
  - Example 6.2-4 (ハールの分解：ハールでは $h_0 = h_1 = \dfrac{1}{\sqrt{2}}$、$g_0 = \dfrac{1}{\sqrt{2}}$、$g_1 = -\dfrac{1}{\sqrt{2}}$ なので、細かい係数 $a_{1,\cdot} = (4, 2, 6, 8)$ に対し、次を得る。 $a_{0,\cdot} = \frac{(4 + 2,\,6 + 8)}{\sqrt{2}} = (3\sqrt{2},\,7\sqrt{2}), d_{0,\cdot} = \frac{(4 - 2,\,6 - 8)}{\sqrt{2}} = (\sqrt{2},\,-\sqrt{2})$ エネルギーは、$16 + 4 + 36 + 64 = 120$ と、$18 + 98 + 2 + 2 = 120$ で、保存される)
  - Remark (ウェーブレットと計算量：分解の式は、長さ $N$ の係数列に対し、フィルターの長さを $L$ とすれば、約 $2LN$ 回の演算で済みます。これを、段階的に $J$ 回くり返しても、全体で $O(N)$ 回です)

### §6.3 ダウベシーウェーブレット
**内容:** コンパクト台をもつ滑らかなウェーブレットの構成

- **1. 消滅モーメントとフィルター**
  - Definition 6.3-1 (消滅モーメント：ウェーブレット $\psi$（コンパクトな台をもつ）が $N$ 次の消滅モーメント（vanishing moments）をもつとは、次が成り立つことをいう。 $\int_{\mathbb{R}}x^k\psi(x)\, dx = 0 \qquad (k = 0, 1, \dots, N - 1)$)
  - Example 6.3-1 (ハールの消滅モーメント：ハールのウェーブレット $\psi = \mathbf{1}_{[0, 1/2)} - \mathbf{1}_{[1/2, 1)}$ では、$\displaystyle \int\psi = 0$ である。一方、$\displaystyle \int x\psi(x)\, dx = \dfrac{1}{8} - \dfrac{3}{8} = -\dfrac{1}{4} \neq 0$ なので、ハールの消滅モーメントは $N = 1$ 次である)
  - Proposition 6.3-1 (消滅モーメントとゼロ点：$\varphi$ がコンパクトな台をもち、$\hat{\varphi}(0) = 1$ とする。このとき、$\psi$ が $N$ 次の消滅モーメントをもつための必要十分条件は、次の形に書けることである。 $m_0(\xi) = \left(\frac{1 + e^{-i\xi}}{2}\right)^NL(\xi)$ ここで $L$ は、$2\pi$ 周期の滑らかな関数である)
  - Proof ($\varphi$ の台がコンパクトなので、$m_0$ は三角多項式で、$\hat{\varphi}$、$\hat{\psi}$ は $\mathbb{R}$ 上の整関数である)
  - Example 6.3-2 (ハールと $N = 2$ のフィルター：ハールでは $m_0 = \dfrac{1 + e^{-i\xi}}{2}$（$N = 1$、$L = 1$）である。$N = 2$ の場合は、次のダウベシーのフィルターで、これは後の Example 6.3-4 で求める。 $m_0(\xi) = \left(\frac{1 + e^{-i\xi}}{2}\right)^2\cdot\frac{(1 + \sqrt{3}) + (1 - \sqrt{3})e^{-i\xi}}{2}$)

- **2. ベズーの等式とフェイェール・リースの補題**
  - Lemma 6.3-1 (ベズーの等式：自然数 $N$ に対し、次を満たす次数 $N - 1$ 以下の多項式 $P$ が、ただ 1 つ存在する。 $(1 - y)^NP(y) + y^NP(1 - y) = 1$ この多項式は、次で与えられる。 $P_N(y) = \sum_{k=0}^{N - 1}\binom{N - 1 + k}{k}y^k$)
  - Proof ($(1 - y)^N$ と $y^N$ は互いに素なので、$(1 - y)^NP(y) \equiv 1 \pmod{y^N}$ をみたす次数 $N - 1$ 以下の $P$ が、ただ 1 つ存在する)
  - Example 6.3-3 (ベズーの等式の確認：$N = 2$ では、$P_2(y) = 1 + 2y$ で、次が成り立つ。 $(1 - y)^2(1 + 2y) + y^2\bigl(1 + 2(1 - y)\bigr) = (1 + 2y - 2y - 4y^2 + y^2 + 2y^3) + (3y^2 - 2y^3) = 1$ $N = 3$ では $P_3(y) = 1 + 3y + 6y^2$ である)
  - Lemma 6.3-2 (フェイェール・リース：三角多項式 $\displaystyle t(\xi) = \sum_{|k| \le M}c_ke^{ik\xi}$ が、すべての $\xi$ で $t(\xi) \ge 0$ ならば、次を満たす多項式 $\displaystyle q(z) = \sum_{k=0}^Mb_kz^k$ が存在する。 $t(\xi) = |q(e^{-i\xi})|^2$)
  - Proof ($t$ は実数値なので、$c_{-k} = \overline{c_k}$ である。$c_M \neq 0$ としてよい)
  - Example 6.3-4 (N = 2 の場合：$t(\xi) = 2 - \cos\xi$ は、$P_2(\sin^2(\xi/2)) = 1 + 2\sin^2(\xi/2) = 2 - \cos\xi$ である。$a = \dfrac{1 + \sqrt{3}}{2}$、$b = \dfrac{1 - \sqrt{3}}{2}$ とおくと、$a^2 + b^2 = 2$、$ab = -\dfrac{1}{2}$ なので、次が成り立つ。 $|a + be^{-i\xi}|^2 = a^2 + b^2 + 2ab\cos\xi = 2 - \cos\xi$ よって、$L(\xi) = a + be^{-i\xi}$ とすると、$m_0(\xi) = \left(\dfrac{1 + e^{-i\xi}}{2}\right)^2L(\xi)$ が、ダウベシーの $N = 2$ のフィルターで、$L(0) = a + b = 1$ である)

- **3. ダウベシーのウェーブレット**
  - Theorem 6.3-1 (ダウベシーの構成：各 $N \ge 1$ に対し、次を満たす、実数係数の三角多項式 $m_0$ が存在する。 $\displaystyle m_0(\xi) = \dfrac{1}{\sqrt{2}}\sum_{k=0}^{2N - 1}h_ke^{-ik\xi}$（$2N$ 個の係数）で、$m_0(0) = 1$ である。；$|m_0(\xi)|^2 + |m_0(\xi + \pi)|^2 = 1$ である。；$m_0$ は $\xi = \pi$ で $N$ 位の零点をもつ。；さらに、このフィルターから Theorem 6.1-2 で作ったスケーリング関数 $\varphi_N$ は、台が $[0, 2N - 1]$ に含まれ、$\{\varphi_N(\cdot - k)\}$ は正規直交系である。対応するウェーブレット $\psi_N$ は、$N$ 次の消滅モーメントをもつ)
  - Proof ($P_N$ の係数はすべて正で、$P_N(0) = 1$ なので、$[0, 1]$ で $P_N(y) \ge 1$ である)
  - Example 6.3-5 (D4 のフィルター：$N = 2$（D4）では、$m_0(\xi) = \dfrac{1}{8}\bigl[(1 + \sqrt{3}) + (3 + \sqrt{3})z + (3 - \sqrt{3})z^2 + (1 - \sqrt{3})z^3\bigr]$（$z = e^{-i\xi}$）なので、$h_k = \sqrt{2}\times$（係数）から、次を得る。 $h = \frac{1}{4\sqrt{2}}\bigl(1 + \sqrt{3},\; 3 + \sqrt{3},\; 3 - \sqrt{3},\; 1 - \sqrt{3}\bigr)$ 検算として、$\sum h_k = \dfrac{8}{4\sqrt{2}} = \sqrt{2}$ で、$\sum h_k^2 = \dfrac{(4 + 2\sqrt{3}) + (12 + 6\sqrt{3}) + (12 - 6\sqrt{3}) + (4 - 2\sqrt{3})}{32} = 1$ である。消滅モーメントについて、$\sum(-1)^kh_k = 0$、$\sum k(-1)^kh_k = 0$ が、実際に成り立つ)
  - Example 6.3-6 (D4 のスケーリング関数の整数点での値：$\displaystyle \varphi(n) = \sqrt{2}\sum_kh_k\varphi(2n - k)$ に、$n = 1, 2$ を代入し、台が $[0, 3]$ なので $\varphi(0) = \varphi(3) = 0$ を使うと、$a = \varphi(1)$、$b = \varphi(2)$ について、次を得る。 $a = \frac{(3 + \sqrt{3})a + (1 + \sqrt{3})b}{4}$ 整数点での和が $\displaystyle \sum_n\varphi(n) = 1$ なので、$a + b = 1$ である。これを解いて、$a = \dfrac{1 + \sqrt{3}}{2} \approx 1.366$、$b = \dfrac{1 - \sqrt{3}}{2} \approx -0.366$ を得る)
  - Remark (ダウベシーのウェーブレットの性質：D$N$ の台の長さは $2N - 1$ で、消滅モーメントの次数 $N$ とともに、滑らかさも増えます（D4 の滑らかさは、ヘルダー指数で約 $0.55$）。ただし、対称性は得られません)

### §6.4 連続ウェーブレット変換
**内容:** 群論的定式化、アドミッシビリティ条件と逆変換公式

- **1. 連続ウェーブレット変換と許容条件**
  - Definition 6.4-1 (連続ウェーブレット変換：$\psi \in L^2(\mathbb{R})$ とする。$f \in L^2(\mathbb{R})$ の、$\psi$ に関する連続ウェーブレット変換（continuous wavelet transform、CWT）を、$a \in \mathbb{R}\setminus\{0\}$、$b \in \mathbb{R}$ に対して、次で定める。 $W_\psi f(a, b) = \frac{1}{\sqrt{|a|}}\int_{\mathbb{R}}f(x)\,\overline{\psi\!\left(\frac{x - b}{a}\right)}\, dx$)
  - Example 6.4-1 (メキシカンハットによるガウス関数の変換：$\psi(x) = (1 - x^2)e^{-x^2/2}$（メキシカンハット）、$f(x) = e^{-x^2/2}$ とする。フーリエ変換 $\hat{f}(\xi) = \sqrt{2\pi}e^{-\xi^2/2}$、$\hat{\psi}(\xi) = \sqrt{2\pi}\,\xi^2e^{-\xi^2/2}$ を使って、$s = 1 + a^2$ とおくと、次のように書ける。 $W_\psi f(a, b) = |a|^{5/2}\sqrt{2\pi}\;s^{-3/2}\left(1 - \frac{b^2}{s}\right)e^{-b^2/(2s)}$ たとえば $b = 0$、$a = 1$ では、$W_\psi f(1, 0) = \sqrt{2\pi}\,2^{-3/2} = \dfrac{\sqrt{\pi}}{2} \approx 0.886$ である)
  - Definition 6.4-2 (許容条件：$\psi \in L^2(\mathbb{R})$ が許容的（admissible）であるとは、次が成り立つことをいう。 $C_\psi = \int_{\mathbb{R}}\frac{|\hat{\psi}(\xi)|^2}{|\xi|}\, d\xi < \infty$)
  - Example 6.4-2 (メキシカンハットの許容定数：メキシカンハットでは、$|\hat{\psi}(\xi)|^2 = 2\pi\xi^4e^{-\xi^2}$ なので、次のように $C_\psi$ が求まる。 $C_\psi = 2\pi\int_{\mathbb{R}}|\xi|^3e^{-\xi^2}\, d\xi = 4\pi\int_0^\infty\xi^3e^{-\xi^2}\, d\xi = 4\pi\cdot\frac{1}{2} = 2\pi$)
  - Proposition 6.4-1 (許容条件と平均値：$\psi \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})$ が許容的ならば、$\displaystyle \int\psi\, dx = 0$ である。逆に、$\displaystyle \int(1 + |x|)|\psi(x)|\, dx < \infty$ かつ $\displaystyle \int\psi\, dx = 0$ ならば、$\psi$ は許容的である)
  - Proof ($\psi \in L^1$ なので、$\hat{\psi}$ は連続で、$\hat{\psi}(0) = \displaystyle \int\psi$ である)
  - Example 6.4-3 (許容的でない例：ガウス関数 $\psi(x) = e^{-x^2/2}$ は、$\displaystyle \int\psi = \sqrt{2\pi} \neq 0$ なので、許容的でない。実際、$|\hat{\psi}(\xi)|^2 = 2\pi e^{-\xi^2}$ で、$0$ の近くで $\displaystyle \int\frac{d\xi}{|\xi|} = \infty$ となる。一方、ガウス関数の 2 階微分 $\psi''$（メキシカンハットの $-1$ 倍）は、許容的である)

- **2. プランシュレル型の等式と逆変換**
  - Theorem 6.4-1 (連続ウェーブレット変換のプランシュレルの等式：$\psi$ を許容的とする。任意の $f \in L^2(\mathbb{R})$ に対し、次が成り立つ。 $\int_{\mathbb{R}\setminus\{0\}}\int_{\mathbb{R}}|W_\psi f(a, b)|^2\, db\,\frac{da}{a^2} = C_\psi\|f\|_2^2$)
  - Proof (固定した $a$ に対し、$W_\psi f(a, \cdot)$ は、$f$ と $\overline{\psi(-x/a)}|a|^{-1/2}$ のたたみ込みである)
  - Example 6.4-4 (等式の確認：メキシカンハット（$C_\psi = 2\pi$）、$f(x) = e^{-x^2/2}$（$\|f\|_2^2 = \sqrt{\pi}$）では、右辺は $2\pi\sqrt{\pi}$ である。左辺を、Example 6.4-1 の式で計算する。$b = \sqrt{s}\,t$（$s = 1 + a^2$）と置換し、$\displaystyle \int(1 - t^2)^2e^{-t^2}\, dt = \dfrac{3\sqrt{\pi}}{4}$ を使うと、次を得る。 $\int|W_\psi f(a, b)|^2\, db = \frac{3\pi\sqrt{\pi}}{2}\cdot\frac{|a|^5}{(1 + a^2)^{5/2}}$ これを $\dfrac{da}{a^2}$ で積分する。$\displaystyle \int_0^\infty\frac{a^3}{(1 + a^2)^{5/2}}\, da = \dfrac{1}{2}B\!\left(2, \dfrac{1}{2}\right) = \dfrac{2}{3}$ で、$a$ の正負で 2 倍になるので、全体は $\dfrac{3\pi\sqrt{\pi}}{2}\cdot2\cdot\dfrac{2}{3} = 2\pi\sqrt{\pi}$ となり、右辺と一致する)
  - Corollary 6.4-1 (再構成公式：$\psi$ を許容的とする。$f, g \in L^2(\mathbb{R})$ に対し、次が成り立つ。 $\langle f, g\rangle = \frac{1}{C_\psi}\int_{\mathbb{R}\setminus\{0\}}\int_{\mathbb{R}}W_\psi f(a, b)\,\overline{W_\psi g(a, b)}\, db\,\frac{da}{a^2}$ 特に、$f = \dfrac{1}{C_\psi}\displaystyle \iint W_\psi f(a, b)\,|a|^{-1/2}\psi\!\left(\dfrac{\cdot - b}{a}\right)db\,\dfrac{da}{a^2}$ が、弱い意味で成り立つ)
  - Proof (Theorem 6.4-1 を、$f + g$、$f + ig$ などに適用し、分極恒等式 $\displaystyle \langle f, g\rangle = \dfrac{1}{4}\sum_{k=0}^3i^k\|f + i^kg\|_2^2$ を使う。変換 $W_\psi$ が線形なので、両辺が一致する)
  - Example 6.4-5 (ax+b 群の表現としての見方：群 $G = \{(a, b) : a \neq 0\}$ に、積 $(a, b)(a', b') = (aa', b + ab')$ を入れ、$\pi(a, b)\psi(x) = |a|^{-1/2}\psi((x - b)/a)$ とおく。$\pi$ は、$L^2(\mathbb{R})$ のユニタリ表現で、$G$ の左ハール測度は $db\,da/a^2$ である。$W_\psi f(a, b) = \langle f, \pi(a, b)\psi\rangle$ なので、Theorem 6.4-1 は、$\pi$ が二乗可積分な表現で、許容的なベクトル $\psi$ があることを述べている)

- **3. 局所的な正則性の検出**
  - Theorem 6.4-2 (ヘルダー連続性と減衰：$\psi$ を、$\displaystyle \int\psi = 0$ かつ $\displaystyle \int|u|^\alpha|\psi(u)|\, du < \infty$ をみたす関数とし、$0 < \alpha \le 1$ とする。$f$ が点 $b$ で、次の意味でヘルダー連続ならば、 $|f(x) - f(b)| \le C|x - b|^\alpha$ 次が成り立つ。 $|W_\psi f(a, b)| \le C\left(\int|u|^\alpha|\psi(u)|\, du\right)|a|^{\alpha + 1/2}$)
  - Proof ($\displaystyle \int\overline{\psi((x - b)/a)}\, dx = |a|\,\overline{\int\psi} = 0$ なので、$f(x)$ を $f(x) - f(b)$ に置き換えてよい。$u = (x - b)/a$ の置換で、次を得る)
  - Example 6.4-6 (平方根の特異点：$f(x) = |x|^{1/2}$ は、$b = 0$ で $\alpha = 1/2$ のヘルダー連続である。偶関数のウェーブレット $\psi$ に対し、$u = x/a$ の置換で、$W_\psi f(a, 0) = |a|^{-1/2}\displaystyle \int|x|^{1/2}\psi(x/a)\, dx = |a|\,c$、$c = \displaystyle \int|u|^{1/2}\psi(u)\, du$ を得る。これは、減衰の指数 $\alpha + 1/2 = 1$ と一致する。メキシカンハットでは、$c = -2^{-1/4}\Gamma(3/4) \approx -1.031$ である)
  - Remark (連続ウェーブレット変換と離散化：連続ウェーブレット変換は冗長で、$(a, b)$ の 2 次元の情報を、1 次元の関数から作ります。実際の計算では、前の節の離散ウェーブレット変換（$a = 2^{-j}$、$b = k2^{-j}$）や、その間の格子（フレーム）が使われます)

---

## Chapter 7: 調和解析の応用
**テーマ:** 分散型方程式への応用・フーリエ制限問題・解析的数論への接続

### §7.1 ストリッカーツ評価と分散型方程式
**内容:** 非線形シュレーディンガー方程式への$L^p$時空評価の適用

- **1. シュレーディンガー群と分散評価**
  - Definition 7.1-1 (シュレーディンガー群：$f \in L^2(\mathbb{R}^n)$ に対し、シュレーディンガー群 $e^{it\Delta}$（$t \in \mathbb{R}$）を、次で定める。 $\widehat{e^{it\Delta}f}(\xi) = e^{-it|\xi|^2}\hat{f}(\xi)$ $u(t) = e^{it\Delta}f$ は、シュレーディンガー方程式 $i\partial_tu + \Delta u = 0$、$u(0) = f$ の解である)
  - Example 7.1-1 (ガウス関数の時間発展：$f(x) = e^{-|x|^2/2}$ とすると、$\hat{f}(\xi) = (2\pi)^{n/2}e^{-|\xi|^2/2}$ なので、$\widehat{e^{it\Delta}f} = (2\pi)^{n/2}e^{-(1 + 2it)|\xi|^2/2}$ である。逆変換すると、次を得る。 $e^{it\Delta}f(x) = (1 + 2it)^{-n/2}\exp\!\left(-\frac{|x|^2}{2(1 + 2it)}\right)$ $\mathrm{Re}\,\dfrac{1}{1 + 2it} = \dfrac{1}{1 + 4t^2}$ なので、$\|e^{it\Delta}f\|_\infty = (1 + 4t^2)^{-n/4}$ で、$t \to \infty$ で $|t|^{-n/2}$ のように減衰する。$n = 1$、$t = 1$ では $5^{-1/4} \approx 0.669$ である)
  - Theorem 7.1-1 (ユニタリ性と分散評価：$f \in L^2 \cap L^1(\mathbb{R}^n)$ に対し、次が成り立つ。 $\|e^{it\Delta}f\|_2 = \|f\|_2, \qquad \|e^{it\Delta}f\|_\infty \le (4\pi|t|)^{-n/2}\|f\|_1$)
  - Proof (第 1 式は、プランシュレルの等式と、$|e^{-it|\xi|^2}| = 1$ から従う)
  - Example 7.1-2 (分散評価の確認：$n = 1$、$f = \mathbf{1}_{[0, 1]}$ に対し、$\|f\|_1 = 1$ なので、$\|e^{it\Delta}f\|_\infty \le (4\pi|t|)^{-1/2}$ である。$t = 1$ では、右辺は $(4\pi)^{-1/2} \approx 0.282$ で、$t$ が大きいほど、解の最大値は小さくなる)
  - Corollary 7.1-1 (補間された分散評価：$2 \le r \le \infty$ に対し、次が成り立つ。 $\|e^{it\Delta}f\|_r \le (4\pi|t|)^{-n(1/2 - 1/r)}\|f\|_{r'}$)
  - Proof (Theorem 7.1-1 の 2 つの評価、$L^2 \to L^2$（定数 1）と $L^1 \to L^\infty$（定数 $(4\pi|t|)^{-n/2}$）に、リース・ソーリンの補間定理（Theorem 1.2-1）を、$\dfrac{1}{r} = \dfrac{1 - \theta}{2}$、すなわち $\theta = 1 - \dfrac{2}{r}$ で適用する)

- **2. ストリッカーツ評価**
  - Definition 7.1-2 (許容対：$(q, r)$ が $L^2$ 許容対（admissible pair）であるとは、次が成り立つことをいう。 $2 \le q, r \le \infty, \qquad \frac{2}{q} + \frac{n}{r} = \frac{n}{2}, \qquad (q, r, n) \neq (2, \infty, 2)$)
  - Example 7.1-3 (許容対の例：$n = 1$ では、$\dfrac{2}{q} + \dfrac{1}{r} = \dfrac{1}{2}$ で、$(q, r) = (\infty, 2)$、$(8, 4)$、$(6, 6)$、$(4, \infty)$ が許容対である（たとえば $(8, 4)$ では $\dfrac{1}{4} + \dfrac{1}{4} = \dfrac{1}{2}$）。$n = 2$ では、$(4, 4)$（$\dfrac{1}{2} + \dfrac{1}{2} = 1$）、$n = 3$ では、$(4, 3)$（$\dfrac{1}{2} + 1 = \dfrac{3}{2}$）や、端点の $(2, 6)$ が許容対である)
  - Theorem 7.1-2 (ストリッカーツ評価：$(q, r)$ を $q > 2$ の許容対とする。このとき、$f \in L^2(\mathbb{R}^n)$ に対し、次が成り立つ。 $\|e^{it\Delta}f\|_{L^q_tL^r_x(\mathbb{R} \times \mathbb{R}^n)} \le C\|f\|_{L^2}$)
  - Proof ($q = \infty$（$r = 2$）はユニタリ性なので、$2 < q < \infty$ とする)
  - Corollary 7.1-2 (非斉次評価：$(q, r)$、$(\tilde{q}, \tilde{r})$ を、$q, \tilde{q} > 2$ の許容対とする。このとき、$I \subset \mathbb{R}$ の区間に対し、次が成り立つ。 $\left\|\int_0^te^{i(t - s)\Delta}F(s)\, ds\right\|_{L^q_tL^r_x(I)} \le C\|F\|_{L^{\tilde{q}'}_tL^{\tilde{r}'}_x(I)}$)
  - Proof ((概略) 積分範囲を $(-\infty, \infty)$ にとれば、Theorem 7.1-2 の $T$ と $\tilde{T}^*$ の合成として、$\|T\tilde{T}^*F\|_{L^qL^r} \le C\|\tilde{T}^*F\|_2 \le C\|F\|_{L^{\tilde{q}'}L^{\tilde{r}'}}$ である)
  - Example 7.1-4 (許容対の使い分け：$n = 1$ で、$(q, r) = (8, 4)$ を使うと、$\|e^{it\Delta}f\|_{L^8_tL^4_x} \le C\|f\|_2$ である。これは、$L^2$ の関数の解が、ほとんどすべての時間で $L^4$ に入り、時間についても $8$ 乗可積分であることを意味する)

- **3. 非線形シュレーディンガー方程式への応用**
  - Theorem 7.1-3 (非線形シュレーディンガー方程式の局所適切性：$1 < p < 1 + \dfrac{4}{n}$ とし、方程式 $i\partial_tu + \Delta u = |u|^{p - 1}u$、$u(0) = u_0 \in L^2(\mathbb{R}^n)$ を考える。$q = \dfrac{4(p + 1)}{n(p - 1)}$ とおく。このとき、$T = T(\|u_0\|_2) > 0$ と、次の空間で一意な解が存在する。 $u \in C([0, T]; L^2) \cap L^q([0, T]; L^{p + 1})$)
  - Proof ($(q, p + 1)$ は許容対である。実際、$\dfrac{2}{q} + \dfrac{n}{p + 1} = \dfrac{n(p - 1)}{2(p + 1)} + \dfrac{n}{p + 1} = \dfrac{n}{2}$ で、$p < 1 + 4/n$ から $q > p + 1 > 2$ である)
  - Example 7.1-5 (1 次元の 3 次の場合：$n = 1$、$p = 3$（3 次の非線形項 $|u|^2u$）では、$1 + 4/n = 5 > 3$ で、仮定を満たす。$q = \dfrac{4 \cdot 4}{1 \cdot 2} = 8$、$p + 1 = 4$ なので、解は $L^8([0, T]; L^4)$ に入る（Example 7.1-3 の許容対 $(8, 4)$）。$\theta = 1 - \dfrac{1 \cdot 2}{4} = \dfrac{1}{2}$ で、存在時間は $T^{1/2} \sim 1/\|u_0\|_2^2$、すなわち $T \sim \|u_0\|_2^{-4}$ の程度である)
  - Remark (ストリッカーツ評価の背景：ストリッカーツ評価は、1977 年にストリッカーツが、波動方程式と関連して見いだしました。シュレーディンガー方程式への拡張は、ギニブルとヴェロの 1985 年の仕事で、局所適切性に使われました)

### §7.2 フーリエ制限問題
**内容:** 球面・放物面への制限作用素の有界性、ステインの制限予想の概観

- **1. 制限問題と球面測度の減衰**
  - Definition 7.2-1 (制限作用素と拡張作用素：$S = S^{n - 1} \subset \mathbb{R}^n$（$n \ge 2$）を単位球面とし、$\sigma$ をその表面測度とする。$f \in \mathcal{S}(\mathbb{R}^n)$ に対し、制限作用素 $R$ を、$Rf = \hat{f}|_S$ で定める。$g \in L^2(\sigma)$ に対し、拡張作用素 $E$ を、次で定める。 $Eg(x) = \int_Sg(\omega)\,e^{ix\cdot\omega}\, d\sigma(\omega)$)
  - Example 7.2-1 (p = 1 の自明な場合：$f \in L^1(\mathbb{R}^n)$ なら、$|\hat{f}| \le \|f\|_1$ なので、$\|Rf\|_{L^2(\sigma)} \le \sigma(S)^{1/2}\|f\|_1$ である。$n = 2$ では $\sigma(S) = 2\pi$ なので、$\|Rf\|_{L^2(\sigma)} \le \sqrt{2\pi}\,\|f\|_1$ となる)
  - Lemma 7.2-1 (ファン・デル・コルプト：$\phi$ を区間 $[a, b]$ 上の実数値の $C^2$ 級関数とする。 $\phi'$ が単調で、$|\phi'| \ge \lambda > 0$ ならば、$\displaystyle \left|\int_a^be^{i\phi}\, dt\right| \le \dfrac{3}{\lambda}$ である。；$|\phi''| \ge \lambda > 0$ ならば、$\displaystyle \left|\int_a^be^{i\phi}\, dt\right| \le \dfrac{8}{\sqrt{\lambda}}$ である)
  - Proof (第 1 式：$e^{i\phi} = \dfrac{1}{i\phi'}\dfrac{d}{dt}e^{i\phi}$ なので、部分積分により、境界項は $\dfrac{2}{\lambda}$ 以下で、積分項は $\displaystyle \int\left|\frac{d}{dt}\frac{1}{\phi'}\right|dt$ 以下である)
  - Example 7.2-2 (ファン・デル・コルプトの補題の使用：$\phi(t) = -r\cos t$（$r > 0$）、区間 $[-\pi/4, \pi/4]$ では、$\phi''(t) = r\cos t \ge \dfrac{r}{\sqrt{2}}$ なので、第 2 式により、$\displaystyle \left|\int_{-\pi/4}^{\pi/4}e^{-ir\cos t}\, dt\right| \le \dfrac{8\cdot2^{1/4}}{\sqrt{r}}$ である)
  - Proposition 7.2-1 (球面測度の減衰：$n = 2$ および $n = 3$ では、次が成り立つ。 $|\hat{\sigma}(x)| \le C(1 + |x|)^{-(n - 1)/2}$)
  - Proof ($n = 3$：回転対称性から、$x = (0, 0, r)$ としてよい)
  - Example 7.2-3 (ベッセル関数との関係：$n = 2$ では、$\hat{\sigma}(x) = 2\pi J_0(|x|)$（$J_0$ は 0 次のベッセル関数）で、$|x| \to \infty$ で、$J_0(r) \sim \sqrt{\dfrac{2}{\pi r}}\cos\!\left(r - \dfrac{\pi}{4}\right)$ なので、減衰の指数 $-1/2$ は最良である。$n = 3$ では、$\hat{\sigma}(x) = \dfrac{4\pi\sin|x|}{|x|}$ で、$|x| = \pi/2$ で $\hat{\sigma} = 8$ である。一般の $n$ では、$\hat{\sigma}(x) = (2\pi)^{n/2}|x|^{-(n - 2)/2}J_{(n - 2)/2}(|x|)$ で、同じ減衰 $|x|^{-(n - 1)/2}$ をもつ)

- **2. ステイン・トマスの定理**
  - Theorem 7.2-1 (ステイン・トマスの制限定理：$n \ge 2$ で、$|\hat{\sigma}(x)| \le C(1 + |x|)^{-(n - 1)/2}$ が成り立つとする（Proposition 7.2-1 は $n = 2, 3$）。$1 \le p < \dfrac{2(n + 1)}{n + 3}$ のとき、次が成り立つ。 $\|\hat{f}|_S\|_{L^2(\sigma)} \le C\|f\|_{L^p(\mathbb{R}^n)}$)
  - Proof ($f \in \mathcal{S}$ に対し、$\|Rf\|_{L^2(\sigma)}^2 = \langle ERf, f\rangle = \langle f * \hat{\sigma}, f\rangle \le \|f * \hat{\sigma}\|_{p'}\|f\|_p$ なので、$\|f * \hat{\sigma}\|_{p'} \le A\|f\|_p$ を示せばよい)
  - Example 7.2-4 (n = 2 と n = 3 の範囲：$n = 2$ では、$\dfrac{2(n + 1)}{n + 3} = \dfrac{6}{5}$ なので、$1 \le p < \dfrac{6}{5}$ で、$\|\hat{f}|_{S^1}\|_{L^2(\sigma)} \le C\|f\|_p$ である。$n = 3$ では、$\dfrac{8}{6} = \dfrac{4}{3}$ で、$1 \le p < \dfrac{4}{3}$ である。$p = 6/5$（$n = 2$）での $\varepsilon = \dfrac{\theta\cdot3}{2} - 1$ は、$\theta = \dfrac{2}{p} - 1 = \dfrac{2}{3}$ で $0$ となり、ちょうど境界である)
  - Corollary 7.2-1 (拡張定理：$n \ge 2$ で、$p' > \dfrac{2(n + 1)}{n - 1}$ とする。このとき、$g \in L^2(\sigma)$ に対し、次が成り立つ。 $\|Eg\|_{L^{p'}(\mathbb{R}^n)} \le C\|g\|_{L^2(\sigma)}$)
  - Proof (Theorem 7.2-1 の評価は、$E = R^*$ の評価と同値である（共役をとる）。$p'$ と $p$ は共役で、$p < \dfrac{2(n + 1)}{n + 3}$ は、$p' > \dfrac{2(n + 1)}{n - 1}$ と同値である)
  - Proposition 7.2-2 (クナップの例：評価 $\|Eg\|_{p'} \le C\|g\|_{L^2(\sigma)}$ がすべての $g$ に対して成り立つならば、$p' \ge \dfrac{2(n + 1)}{n - 1}$ である)
  - Proof ($e_n = (0, \dots, 0, 1)$ の近傍の球帽（きゅうぼう）$C_\delta = \{\omega \in S : |\omega - e_n| < \delta\}$ と、$g = \mathbf{1}_{C_\delta}$ をとる)
  - Example 7.2-5 (n = 2 のクナップの箱：$n = 2$、$\delta = 1/10$、$c = 1/10$ では、箱は $|x_1| \le 1$、$|x_2| \le 10$ で、$\omega \in C_\delta$ に対し、位相の誤差は $|x_1\omega_1| + |x_2|(1 - \omega_2) \le 0.1 + 10\cdot0.005 = 0.15$ である。したがって、箱の上で $|Eg| \ge \cos(0.15)\cdot\sigma(C_\delta) \ge 0.98\cdot0.2 = 0.196$ である。この例は、$p' \ge 6$（$p \le 6/5$）が必要であることを示す)
  - Remark (制限予想と関連する問題：定理の端点 $p = \dfrac{2(n + 1)}{n + 3}$ も成り立ち、ステインの解析的補間で示されます)

### §7.3 指数和と解析的数論
**内容:** 指数和の$L^p$評価、ワイル和・円周法の概観

- **1. 指数和と幾何級数**
  - Definition 7.3-1 (指数和：$e(x) = e^{2\pi ix}$ とする。実数値関数 $f$ に対し、指数和（exponential sum）を、次で定める。 $S(f; N) = \sum_{n=1}^Ne\bigl(f(n)\bigr)$ 実数 $x$ に対し、$\|x\|$ で、$x$ から最も近い整数までの距離を表す)
  - Example 7.3-1 (最も簡単な指数和：$f(n) = \alpha n$ で、$\alpha = \dfrac{1}{3}$ のとき、$N = 3$ では、$S = e(1/3) + e(2/3) + e(1) = 0$ である。$N = 4$ では、$S = e(4/3) = e(1/3)$ で、$|S| = 1$ である)
  - Proposition 7.3-1 (幾何級数の評価：$\alpha \notin \mathbb{Z}$ のとき、次が成り立つ。 $\left|\sum_{n=1}^Ne(\alpha n)\right| \le \min\!\left(N,\; \frac{1}{2\|\alpha\|}\right)$)
  - Proof (等比数列の和の公式から、$\displaystyle \left|\displaystyle \sum_{n=1}^Ne(\alpha n)\right| = \left|\dfrac{e(N\alpha) - 1}{e(\alpha) - 1}\right| = \left|\dfrac{\sin\pi N\alpha}{\sin\pi\alpha}\right| \le \dfrac{1}{|\sin\pi\alpha|}$ である)
  - Example 7.3-2 (幾何級数の評価の確認：$\alpha = 0.1$、$N = 10$ では、$\displaystyle \sum_{n=1}^{10}e(0.1n) = 0$ で、評価式の右辺は $\min(10, 1/0.2) = 5$ である。$N = 3$ では、$|S| = \left|\dfrac{\sin(0.3\pi)}{\sin(0.1\pi)}\right| \approx 2.618$ で、右辺 $\min(3, 5) = 3$ 以下である)

- **2. ガウス和**
  - Definition 7.3-2 (ガウス和：自然数 $q$ と整数 $a$ に対し、ガウス和を、次で定める。 $G(a, q) = \sum_{x = 0}^{q - 1}e\!\left(\frac{ax^2}{q}\right)$)
  - Example 7.3-3 (小さい $q$ のガウス和：$q = 3$、$a = 1$ では、$x^2 \equiv 0, 1, 1 \pmod 3$ なので、$G(1, 3) = 1 + 2e(1/3) = 1 + 2\left(-\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}i\right) = i\sqrt{3}$ である。$q = 5$、$a = 1$ では、$x^2 \equiv 0, 1, 4, 4, 1$ なので、$G(1, 5) = 1 + 4\cos\dfrac{2\pi}{5} = \sqrt{5}$ である)
  - Theorem 7.3-1 (ガウス和の絶対値：$p$ を奇素数、$a$ を $p$ で割り切れない整数とする。このとき、次が成り立つ。 $|G(a, p)| = \sqrt{p}$)
  - Proof (絶対値の 2 乗を展開し、$x = y + t$ とおくと、次を得る)

- **3. ワイルの階差法**
  - Lemma 7.3-1 (ワイルの階差不等式：任意の実数値関数 $f$ に対し、次が成り立つ。 $\left|\sum_{n=1}^Ne\bigl(f(n)\bigr)\right|^2 \le N + 2\sum_{h=1}^{N - 1}\Bigl|\sum_{n=1}^{N - h} \qquad e\bigl(f(n + h) - f(n)\bigr)\Bigr|$)
  - Proof (左辺を展開すると、$\displaystyle \sum_{m, n}e(f(m) - f(n))$ である。$m = n + h$ とおき、$h$ ごとに和をとる。$h = 0$ の項は $N$ である。$h$ と $-h$ の項は、互いに複素共役である)
  - Example 7.3-4 (階差不等式の確認：$f(n) = n^2/3$、$N = 3$ では、$e(f(1)) = e(1/3)$、$e(f(2)) = e(4/3) = e(1/3)$、$e(f(3)) = 1$ なので、$|S|^2 = |2e(1/3) + 1|^2 = 3$ である。右辺は、$h = 1$ の和 $e(f(2) - f(1)) + e(f(3) - f(2)) = 1 + e(2/3)$（絶対値 1）と、$h = 2$ の和 $e(f(3) - f(1)) = e(2/3)$（絶対値 1）から、$3 + 2(1 + 1) = 7$ なので、$3 \le 7$ が成り立つ)
  - Lemma 7.3-2 (ずれた和の評価：$\gcd(b, q) = 1$、$|\alpha - b/q| \le q^{-2}$ とする。このとき、次が成り立つ。 $\sum_{h=1}^H\min\!\left(N, \frac{1}{\|\alpha h\|}\right) \le C\left(\frac{H}{q} + 1\right)\bigl(N + q\log 2q\bigr)$)
  - Proof ($h$ を、長さ $q$ のブロック（連続する $q$ 個）に分ける。ブロックの数は $H/q + 1$ 以下である)
  - Theorem 7.3-2 (2 次の指数和の評価：$\alpha, \beta \in \mathbb{R}$ とし、$\gcd(b, q) = 1$、$|2\alpha - b/q| \le q^{-2}$ とする。このとき、次が成り立つ。 $\left|\sum_{n=1}^Ne(\alpha n^2 + \beta n)\right| \le C\left(\frac{N}{\sqrt{q}} + \sqrt{N} + \sqrt{q}\right)\sqrt{\log 2q}$)
  - Proof ($f(n) = \alpha n^2 + \beta n$ とすると、$f(n + h) - f(n) = 2\alpha hn + \alpha h^2 + \beta h$ で、$n$ について 1 次である。Lemma 7.3-1 と、Proposition 7.3-1 により、次を得る)
  - Example 7.3-5 (評価の使い方：$N = 10^4$ で、$2\alpha$ が、$q = 100$ の有理数 $b/q$ に、$q^{-2}$ 以内で近いとする。$N/\sqrt{q} = 1000$、$\sqrt{N} = 100$、$\sqrt{q} = 10$ なので、Theorem 7.3-2 は、$|S| \le C\cdot1110\sqrt{\log 200}$ を与える。自明な評価 $N = 10^4$ に比べて、定数 $C$ を除いて、約 10 分の 1 である。$q$ が $\sqrt{N}$ 程度のとき、$|S| \lesssim N^{3/4}$ のキャンセルが得られる)
  - Proposition 7.3-2 (ディリクレの近似定理：実数 $\alpha$ と、自然数 $Q$ に対し、$1 \le q \le Q$ を満たす整数 $q$ と、整数 $b$ で、次を満たすものが存在する。 $\left|\alpha - \frac{b}{q}\right| \le \frac{1}{qQ} \le \frac{1}{q^2}$)
  - Proof ($Q + 1$ 個の数 $\{k\alpha\}$（$k = 0, \dots, Q$、小数部分）を、$Q$ 個の区間 $[j/Q, (j + 1)/Q)$ に入れる。鳩の巣原理により、ある 2 数 $k < l$ が、同じ区間に入る)
  - Example 7.3-6 (円周率の近似：$\alpha = \pi$、$Q = 7$ では、$q = 7$、$b = 22$ が、$|\pi - 22/7| \approx 0.00126 \le \dfrac{1}{49} \approx 0.0204$ を満たす。これは、$q \le Q$ での最良近似の 1 つである)

- **4. $L^4$ ノルムと解の個数**
  - Lemma 7.3-3 (約数の個数の評価：任意の $\varepsilon > 0$ に対し、定数 $C_\varepsilon$ が存在して、すべての自然数 $m$ に対し、約数の個数 $d(m)$ は、次を満たす。 $d(m) \le C_\varepsilon m^\varepsilon$)
  - Proof ($m = \prod p^a$ と素因数分解すると、$\dfrac{d(m)}{m^\varepsilon} = \prod\dfrac{a + 1}{p^{a\varepsilon}}$ である)
  - Theorem 7.3-3 ($L^4$ ノルムの評価：$\displaystyle S(\alpha) = \displaystyle \sum_{n=1}^Ne(\alpha n^2)$ とする。任意の $\varepsilon > 0$ に対し、次が成り立つ。 $\int_0^1|S(\alpha)|^4\, d\alpha \le N^2 + C_\varepsilon N^{2 + \varepsilon}$)
  - Proof ($|S|^4$ を展開し、$\displaystyle \int_0^1e(\alpha m)\, d\alpha = \delta_{m0}$ を使うと、$\displaystyle \int_0^1|S|^4\, d\alpha$ は、方程式 $x^2 + y^2 = z^2 + w^2$（$1 \le x, y, z, w \le N$）の解の個数 $\mathcal{N}$ に等しい)
  - Example 7.3-7 ($N = 3$ の解の個数：$N = 3$ では、$x^2 + y^2$（$1 \le x, y \le 3$）の値は、$2, 5, 5, 10, 10, 8, 13, 13, 18$ なので、各値の個数は $r(2) = 1$、$r(5) = 2$、$r(10) = 2$、$r(8) = 1$、$r(13) = 2$、$r(18) = 1$ で、$\mathcal{N} = \sum r(m)^2 = 1 + 4 + 4 + 1 + 4 + 1 = 15$ である。これは、自明な解 $(z, w) = (x, y)$、$(y, x)$ だけで、$2N^2 - N = 15$ と一致する。非自明な解は、$N = 7$ で初めて現れる（$1^2 + 7^2 = 5^2 + 5^2$）)
  - Remark (円周法とヴィノグラードフの平均値定理：ワイルの不等式は、一般の次数 $k$ の多項式 $f$ に拡張され、$\alpha$ が有理数 $b/q$ に近いとき（$q$ が小さいとき）には、和が大きく、そうでないときには、$N^{1 - 1/2^{k - 1} + \varepsilon}$ 程度に小さくなることを示します)

### §7.4 非可換調和解析への展望
**内容:** 非可換調和解析の概観、ランダム行列理論・作用素環論との接続

- **1. コンパクト群のフーリエ変換**
  - Definition 7.4-1 (コンパクト群のフーリエ変換：$G$ をコンパクト群とし、ハール測度 $\mu$ を、$\mu(G) = 1$ と正規化する。$f \in L^1(G)$ と、$G$ の既約ユニタリ表現 $(\pi, V_\pi)$（次元 $d_\pi$）に対し、$f$ のフーリエ変換を、次の $d_\pi \times d_\pi$ 行列（$V_\pi$ 上の作用素）で定める。 $\hat{f}(\pi) = \int_Gf(g)\,\pi(g)^*\, d\mu(g)$)
  - Example 7.4-1 ($S_3$ のフーリエ変換：3 次対称群 $S_3$（位数 6）の既約表現は、自明表現（次元 1）、符号表現 $\mathrm{sgn}$（次元 1）、標準表現 $\rho$（次元 2）である。$f = \mathbf{1}_T$（$T$ は 3 個の互換の集合）に対し、$\hat{f}(\mathrm{triv}) = \dfrac{3}{6} = \dfrac{1}{2}$、$\displaystyle \hat{f}(\mathrm{sgn}) = \dfrac{1}{6}\displaystyle \sum_{t \in T}\mathrm{sgn}(t) = -\dfrac{1}{2}$ である。$\displaystyle \hat{f}(\rho) = \dfrac{1}{6}\displaystyle \sum_{t \in T}\rho(t)^*$ は、すべての $\rho(g)$ と可換（$T$ は共役で不変）で、$\rho$ が既約なので、シューアの補題により、スカラー行列である。そのトレースは $\displaystyle \dfrac{1}{6}\sum_t\chi_\rho(t) = 0$ なので、$\hat{f}(\rho) = 0$ である)
  - Theorem 7.4-1 (反転公式とプランシュレルの等式：$G$ をコンパクト群、$\hat{G}$ を既約ユニタリ表現の同値類の集合とする。$f \in L^2(G)$ に対し、次が成り立つ。 $f(g) = \sum_{\pi \in \hat{G}}d_\pi\operatorname{tr}\bigl(\hat{f}(\pi)\pi(g)\bigr), \|f\|_{L^2(G)}^2 = \sum_{\pi \in \hat{G}}d_\pi\|\hat{f}(\pi)\|_{HS}^2$ ここで、$\|A\|_{HS}^2 = \operatorname{tr}(A^*A)$ は、ヒルベルト・シュミットノルムである。第 1 式の和は $L^2$ の意味で収束する)
  - Proof (各 $\pi$ の基底を固定し、行列要素を $\pi_{ij}(g)$ とする。Theorem 2.5-1 の直交関係により、$\{\sqrt{d_\pi}\,\pi_{ij}\}$ は、$L^2(G)$ の正規直交系で、Theorem 2.5-2（ピーター・ワイル）により、完全である)
  - Example 7.4-2 ($S_3$ での確認：Example 7.4-1 の $f = \mathbf{1}_T$ では、反転公式から、$f(g) = \dfrac{1}{2}\cdot1 + (-\dfrac{1}{2})\mathrm{sgn}(g) + 2\operatorname{tr}(0) = \dfrac{1 - \mathrm{sgn}(g)}{2}$ である。互換では $1$、単位元と 3 次の巡回置換では $0$ となり、$\mathbf{1}_T$ と一致する。プランシュレルの等式は、左辺 $\|f\|_2^2 = \dfrac{3}{6} = \dfrac{1}{2}$、右辺 $1\cdot\dfrac{1}{4} + 1\cdot\dfrac{1}{4} + 2\cdot0 = \dfrac{1}{2}$ で成り立つ)

- **2. ハイゼンベルク群**
  - Definition 7.4-2 (ハイゼンベルク群とシュレーディンガー表現：集合 $\mathbb{H} = \mathbb{R}^3$ に、次の積を入れたものをハイゼンベルク群という。 $(x, y, t)(x', y', t') = \Bigl(x + x',\, y + y',\, t + t' + \tfrac{1}{2}(xy' - x'y)\Bigr)$ $\lambda \in \mathbb{R}\setminus\{0\}$ に対し、$L^2(\mathbb{R})$ へのシュレーディンガー表現 $\pi_\lambda$ を、次で定める。 $\bigl[\pi_\lambda(x, y, t)\varphi\bigr](u) = e^{i\lambda(t + yu + xy/2)}\varphi(u + x)$)
  - Example 7.4-3 (積と逆元：$(1, 0, 0)(0, 2, 0) = (1, 2, 1)$ で、$(0, 2, 0)(1, 0, 0) = (1, 2, -1)$ なので、$\mathbb{H}$ は非可換である。単位元は $(0, 0, 0)$ で、逆元は $(x, y, t)^{-1} = (-x, -y, -t)$ である。中心は、$\{(0, 0, t)\}$ である)
  - Proposition 7.4-1 (シュレーディンガー表現：$\pi_\lambda$ は、$L^2(\mathbb{R})$ のユニタリ表現である。さらに、$T_x\varphi(u) = \varphi(u + x)$、$M_y\varphi(u) = e^{i\lambda yu}\varphi(u)$ とおくと、次が成り立つ。 $T_xM_y = e^{i\lambda xy}M_yT_x$)
  - Proof ($\pi_\lambda(x, y, t)$ は、位相因子の掛け算と、平行移動の合成なので、ユニタリである)
  - Example 7.4-4 (交換関係の確認：$\lambda = 1$、$x = 1$、$y = \pi$ では、$T_1M_\pi = e^{i\pi}M_\pi T_1 = -M_\pi T_1$ である。実際、$\varphi \equiv 1$ に対し、$T_1M_\pi\varphi(u) = e^{i\pi(u + 1)} = -e^{i\pi u}$、$M_\pi T_1\varphi(u) = e^{i\pi u}$ である)
  - Theorem 7.4-2 (ハイゼンベルク群のプランシュレルの等式：$f \in \mathcal{S}(\mathbb{H})$ とし、$\displaystyle \pi_\lambda(f) = \displaystyle \int_{\mathbb{H}}f(x, y, t)\pi_\lambda(x, y, t)\, dx\,dy\,dt$ とおく。このとき、次が成り立つ。 $\int_{\mathbb{H}}|f|^2\, dx\,dy\,dt = \frac{1}{4\pi^2}\int_{\mathbb{R}}\|\pi_\lambda(f)\|_{HS}^2\,|\lambda|\, d\lambda$)
  - Proof ($f^\lambda(x, y) = \displaystyle \int f(x, y, t)e^{i\lambda t}\, dt$ とおく)
  - Example 7.4-5 (ハイゼンベルク群での表現の分解：$f(x, y, t) = g(x, y)h(t)$ の形では、$f^\lambda(x, y) = g(x, y)\hat{h}(-\lambda)$（$\hat{h}$ は $h$ のフーリエ変換）である。Theorem 7.4-2 の右辺は、$\dfrac{1}{4\pi^2}\displaystyle \int\dfrac{2\pi}{|\lambda|}|\hat{h}(-\lambda)|^2\|g\|_2^2\,|\lambda|\, d\lambda = \dfrac{1}{2\pi}\|\hat{h}\|_2^2\|g\|_2^2 = \|h\|_2^2\|g\|_2^2$ で、左辺 $\|f\|_2^2 = \|g\|_2^2\|h\|_2^2$ と一致する)

- **3. ランダム行列と作用素環への展望**
  - Proposition 7.4-2 (ユニタリ群の指標の直交性：$U(N)$ のハール測度（確率測度）に関する期待値を $\mathbb{E}$ とする。標準表現（$U \mapsto U$）の指標 $\operatorname{tr}U$ に対し、次が成り立つ。 $\mathbb{E}\bigl|\operatorname{tr}U\bigr|^2 = 1$)
  - Proof (標準表現は、$U(N)$ の既約表現である（$\mathbb{C}^N$ に不変部分空間がないことは、$U(N)$ が $\mathbb{C}^N$ の任意の単位ベクトルを任意の単位ベクトルに写すことによる）)
  - Example 7.4-6 (U の 2 乗のトレースの分散：$N \ge 2$ とする。$\operatorname{tr}(U^2) = \chi_{\mathrm{Sym}^2}(U) - \chi_{\Lambda^2}(U)$（対称テンソルと交代テンソルの指標の差）で、$\mathrm{Sym}^2$ と $\Lambda^2$ は、互いに同値でない既約表現であることが知られている。よって、指標の直交性から、$\mathbb{E}|\operatorname{tr}U^2|^2 = 1 + 1 = 2$ である。一般に、ディアコニスとシャハシャハニは、$\mathbb{E}|\operatorname{tr}U^j|^2 = \min(j, N)$ を示し、$N \to \infty$ で、$\operatorname{tr}U^j$ が、分散 $j$ の複素ガウス分布に収束することを導いた)
  - Remark (非可換調和解析の広がり：ハイゼンベルク群の、$\lambda \neq 0$ の既約ユニタリ表現は、$\pi_\lambda$ に限られます（ストーン・フォン・ノイマンの定理）)
