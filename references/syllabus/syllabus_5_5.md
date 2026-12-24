# 5-5: 確率的偏微分方程式

**前提科目:** 4-19（確率過程論）、5-1（調和解析）、5-2（偏微分方程式）

---

## Chapter 1: 無限次元確率解析の基礎
**テーマ:** 関数空間上のガウス測度、ウィーナー空間、無限次元伊藤積分の準備

### §1.1 関数空間上のガウス測度
**内容:** トレース族作用素の復習、ヒルベルト空間上のガウス測度の定義、共分散作用素、円柱集合関数とミンロスの定理

- **1. 共分散作用素とガウス測度**
  - Definition 1.1-1 (共分散作用素の類：$H$ 上の有界な自己共役作用素 $Q$ で、すべての $x \in H$ について $\langle Qx, x \rangle \ge 0$ を満たし、トレース族であるものの全体を $L_1^+(H)$ と書く。$Q \in L_1^+(H)$ のトレースは、次で与えられる。 $\mathrm{Tr}\,Q = \sum_{k=1}^\infty \langle Qe_k, e_k \rangle$ $Q$ はコンパクトな自己共役作用素なので、4-1 関数解析の Theorem 9.3-2 により、固有値 $\lambda_k \ge 0$ と、$H$ の正規直交基底 $(e_k)$ で $Qe_k = \lambda_k e_k$ を満たすものが存在する。このとき $\displaystyle \mathrm{Tr}\,Q = \displaystyle\sum_k \lambda_k$ である)
  - Example 1.1-1 (対角作用素のトレース：正規直交基底 $(e_k)$ に対し、$Q_s e_k = k^{-s} e_k$ で定まる作用素 $Q_s$ を考える。$\displaystyle \mathrm{Tr}\,Q_s = \displaystyle\sum_{k=1}^\infty k^{-s}$ は、$s > 1$ のとき有限で、$s \le 1$ のとき無限大である。例えば $\mathrm{Tr}\,Q_2 = \pi^2/6 \approx 1.645$ で、$Q_2 \in L_1^+(H)$ である。$Q_1$ は調和級数になるので発散し、$Q_1 \notin L_1^+(H)$ である。恒等作用素 $I$ は、$\dim H = \infty$ のとき $\displaystyle \mathrm{Tr}\,I = \displaystyle\sum_k 1 = \infty$ なので、$L_1^+(H)$ に属さない)
  - Definition 1.1-2 (ガウス測度：$m \in H$、$Q \in L_1^+(H)$ とする。$H$ 上のボレル確率測度 $\mu$ が、すべての $h \in H$ について、次を満たすとき、$\mu$ を平均 $m$、共分散作用素 $Q$ のガウス測度（Gaussian measure）といい、$N(m, Q)$ と書く。 $\hat\mu(h) = \int_H e^{i\langle x, h \rangle}\, \mu(dx) = \exp\Bigl(i\langle m, h \rangle - \frac{1}{2}\langle Qh, h \rangle\Bigr)$)
  - Example 1.1-2 (有限次元との対応：$H = \mathbb{R}^n$ で $Q$ が正定値行列のとき、$N(m, Q)$ は、通常の $n$ 次元正規分布である。$H = \mathbb{R}$、$Q = \sigma^2$ なら、分散 $\sigma^2$ の正規分布である。 $Q$ が退化する場合も含む。$H = \mathbb{R}^2$、$Q = \mathrm{diag}(1, 0)$ の $N(0, Q)$ は、$x$ 軸の上に集中した分布で、密度関数をもたない。$Q = 0$ なら、$N(m, 0)$ は点 $m$ のディラック測度である)
  - Theorem 1.1-1 (ガウス測度の存在と一意性：$m \in H$、$Q \in L_1^+(H)$ とし、$Qe_k = \lambda_k e_k$ とする。このとき、$N(m, Q)$ はただ 1 つ存在する。$(\xi_k)$ を独立な標準正規分布に従う確率変数列とすると、次の級数は $H$ で概収束し、その分布が $N(m, Q)$ である。 $X = m + \sum_{k=1}^\infty \sqrt{\lambda_k}\,\xi_k\, e_k$ さらに、$X \sim N(m, Q)$ ならば、$h, g \in H$ について、次が成り立つ。 $E\langle X, h \rangle = \langle m, h \rangle, E\bigl[\langle X - m, h \rangle \langle X - m, g \rangle\bigr] = \langle Qh, g \rangle, E\|X - m\|^2 = \mathrm{Tr}\,Q$)
  - Proof (存在。$\displaystyle S_n = \displaystyle\sum_{k \le n}\sqrt{\lambda_k}\,\xi_k e_k$ とおく)
  - Example 1.1-3 (ブラウン運動の共分散作用素：$H = L^2(0, 1)$ 上で、$\displaystyle (Qf)(t) = \displaystyle\int_0^1\min(s, t)\, f(s)\, ds$ とおく。固有方程式 $Qe = \lambda e$ を 2 回微分すると $-e = \lambda e''$ で、境界条件は $e(0) = 0$、$e'(1) = 0$ である。したがって、固有値と固有関数は、次で与えられる。 $\lambda_k = \frac{1}{(k - \frac{1}{2})^2\pi^2}, e_k(t) = \sqrt{2}\,\sin\Bigl(\bigl(k - \tfrac{1}{2}\bigr)\pi t\Bigr)$ 具体的に、$\lambda_1 = 4/\pi^2 \approx 0.4053$、$\lambda_2 = 4/(9\pi^2) \approx 0.0450$、$\lambda_3 \approx 0.0162$ である。トレースは $\displaystyle\sum_k\lambda_k = 1/2$ で、これは対角線上の積分 $\displaystyle\int_0^1 t\,dt$ に一致する。ブラウン運動 $B = (B_t)_{t \in [0, 1]}$ は、$\displaystyle \langle B, h \rangle = \displaystyle\int_0^1 B_t h(t)\, dt$ が、平均 0、分散 $\displaystyle\iint\min(s, t)\, h(s) h(t)\, ds\, dt = \langle Qh, h \rangle$ のガウス型確率変数なので、$B \sim N(0, Q)$ である。実際、$\displaystyle E\|B\|^2_{L^2} = \displaystyle\int_0^1 t\,dt = \frac{1}{2} = \mathrm{Tr}\,Q$ が、Theorem 1.1-1 と一致する)

- **2. 円柱測度とミンロスの定理**
  - Definition 1.1-3 (円柱集合と円柱測度：$h_1, \ldots, h_n \in H$ とボレル集合 $B \subset \mathbb{R}^n$ により、次の形に書ける集合を円柱集合（cylinder set）という。 $C = \bigl\{x \in H : (\langle x, h_1 \rangle, \ldots, \langle x, h_n \rangle) \in B\bigr\}$ 円柱集合の全体 $\mathcal{C}$ は、集合体をなす。$\mathcal{C}$ 上の有限加法的な集合関数 $\mu$ で、$\mu(H) = 1$ を満たし、各 $h_1, \ldots, h_n$ について、$B \mapsto \mu(C)$ が $\mathbb{R}^n$ 上の確率測度になるものを、円柱測度（cylindrical measure）という)
  - Example 1.1-4 (標準ガウス円柱測度：正規直交系 $h_1, \ldots, h_n$ に対し、$(\langle x, h_i \rangle)_i$ の分布を $N(0, I_n)$ と定めると、整合的な円柱測度 $\gamma$ が得られる。特性関数は $e^{-\|h\|^2/2}$ で、$Q = I$ の場合にあたる。 $\gamma$ のもとでは、座標 $\xi_k = \langle x, e_k \rangle$ が、独立な標準正規分布に従う。大数の法則により $\displaystyle \dfrac{1}{n}\displaystyle\sum_{k \le n}\xi_k^2 \to 1$ がほとんど確実に成り立つので、$\displaystyle\sum_k\xi_k^2 = \infty$ である。$\displaystyle \|x\|^2 = \displaystyle\sum_k\langle x, e_k \rangle^2$ が有限な $x \in H$ はほとんどなく、$\gamma$ は、$H$ 上のボレル測度に拡張できない)
  - Theorem 1.1-2 (ガウス型円柱測度の拡張条件：$Q$ を $H$ 上の有界、自己共役、非負な作用素とする。特性関数が $e^{-\frac{1}{2}\langle Qh, h \rangle}$ の円柱測度が、$H$ 上のボレル確率測度に拡張できるための必要十分条件は、$Q \in L_1^+(H)$ である)
  - Proof (十分性。$Q \in L_1^+(H)$ ならば、Theorem 1.1-1 の $N(0, Q)$ が、有限次元の像として、この円柱測度の整合的な族を与える。したがって、円柱測度は、$N(0, Q)$ に拡張される。必要性)
  - Remark (ミンロスの定理の一般形と白色雑音：ミンロスの定理は、核型空間 $\Phi$ 上の連続な正定値関数 $\varphi$（$\varphi(0) = 1$）が、双対空間 $\Phi'$ 上の測度の特性関数であることを主張します)

### §1.2 抽象ウィーナー空間とキャメロン＝マーティン空間
**内容:** ヒルベルト空間からバナッハ空間への包含の定義、再生核ヒルベルト空間としての役割、確率過程論のブラウン運動の関数解析的位置づけ

- **1. キャメロン＝マーティン空間**
  - Definition 1.2-1 (キャメロン＝マーティン空間：$h \in H$ の座標を $h_k = \langle h, e_k \rangle$ とする。次の集合 $H_\mu$ に、内積 $\langle g, h \rangle_{H_\mu}$ を入れたものを、$\mu = N(0, Q)$ のキャメロン＝マーティン空間（Cameron-Martin space）という。 $H_\mu = Q^{1/2}H = \Bigl\{h \in H : \sum_{k=1}^\infty\frac{h_k^2}{\lambda_k} < \infty\Bigr\}, \langle g, h \rangle_{H_\mu} = \sum_{k=1}^\infty\frac{g_k h_k}{\lambda_k}$ ここで $Q^{1/2}e_k = \sqrt{\lambda_k}\,e_k$ である。$(\sqrt{\lambda_k}\,e_k)_k$ は、$H_\mu$ の正規直交基底である)
  - Example 1.2-1 (ブラウン運動のキャメロン＝マーティン空間：Example 1.1-3 のブラウン運動の共分散作用素について、$\omega_k = (k - \frac{1}{2})\pi$ とおくと、$\displaystyle \sqrt{\lambda_k}\,e_k(t) = \dfrac{\sqrt{2}\sin(\omega_k t)}{\omega_k} = \displaystyle\int_0^t\sqrt{2}\cos(\omega_k s)\, ds$ である。関数列 $(\sqrt{2}\cos(\omega_k s))_k$ は、$s \mapsto 1 - s$ による $e_k$ の像（符号を除く）なので、$L^2(0, 1)$ の正規直交基底である。したがって、$H_\mu$ は、$h(0) = 0$ で、$h$ が絶対連続、$h' \in L^2(0, 1)$ を満たす関数の空間で、次が成り立つ。 $\|h\|_{H_\mu} = \|h'\|_{L^2(0,1)}$ 例えば、$h(t) = t$ は、$\|h\|_{H_\mu} = 1$ で $H_\mu$ に属する。$h(t) = \sqrt{t}$ は、$h'(t) = \dfrac{1}{2\sqrt{t}}$ で、$\displaystyle\int_0^1\frac{dt}{4t} = \infty$ なので、$H_\mu$ に属さない)
  - Proposition 1.2-1 (キャメロン＝マーティン空間の性質：$H_\mu$ について、次が成り立つ。 (1) $H_\mu$ はヒルベルト空間で、$\|h\|_H \le \sqrt{\lambda_{\max}}\,\|h\|_{H_\mu}$ である。ここで $\displaystyle \lambda_{\max} = \max_k\lambda_k$ とする。包含写像 $H_\mu \hookrightarrow H$ は、ヒルベルト＝シュミット作用素で、そのヒルベルト＝シュミットノルムの 2 乗は $\mathrm{Tr}\,Q$ である。 (2) $H_\mu$ は $H$ で稠密である。 (3) $\dim H = \infty$ ならば、$\mu(H_\mu) = 0$ である)
  - Proof ((1) $(\sqrt{\lambda_k}\,e_k)$ が $H_\mu$ の正規直交基底なので、$H_\mu$ は $\ell^2$ と等長で、ヒルベルト空間である)
  - Proposition 1.2-2 (再生性：$f \in H$ と $h \in H_\mu$ について、次が成り立つ。 $Qf \in H_\mu, \qquad \langle Qf, h \rangle_{H_\mu} = \langle f, h \rangle_H$)
  - Proof ($(Qf)_k = \lambda_k f_k$ なので、$\displaystyle\sum_k(Qf)_k^2/\lambda_k = \sum_k\lambda_k f_k^2 \le \lambda_{\max}\|f\|^2$ で、$Qf \in H_\mu$ である)
  - Example 1.2-2 (ブラウン運動の再生核：$0 \le t \le 1$ に対し、$k_t(s) = \min(s, t)$ は、$k_t' = \mathbf{1}_{[0, t]}$ なので $H_\mu$ に属し、$\|k_t\|_{H_\mu}^2 = t$ である。任意の $h \in H_\mu$ について、次が成り立つ。 $\langle h, k_t \rangle_{H_\mu} = \int_0^1 h'(s)\,\mathbf{1}_{[0,t]}(s)\, ds = h(t)$ つまり、$k(s, t) = \min(s, t)$ が、$H_\mu$ の再生核である。点 $t$ での評価は、形式的には $f = \delta_t$ との内積にあたり、$Q\delta_t = \min(\cdot, t)$ が Proposition 1.2-2 に対応する)

- **2. キャメロン＝マーティンの定理**
  - Theorem 1.2-1 (キャメロン＝マーティンの定理：$\mu = N(0, Q)$、$a \in H$ とし、$\mu_a(B) = \mu(B - a)$（$N(a, Q)$）とする。 (1) $a \in H_\mu$ ならば、$\mu_a$ と $\mu$ は互いに絶対連続で、密度は次で与えられる。 $\frac{d\mu_a}{d\mu}(x) = \exp\Bigl(\sum_{k=1}^\infty\frac{a_k x_k}{\lambda_k} - \frac{1}{2}\|a\|_{H_\mu}^2\Bigr)$ ここで級数は、$\mu$ について $L^2$ とほとんど確実の意味で収束する。 (2) $a \notin H_\mu$ ならば、$\mu_a$ と $\mu$ は互いに特異である)
  - Proof ((1) $\mu$ のもとで $x_k = \sqrt{\lambda_k}\,\xi_k$ なので、$\displaystyle Y_n = \displaystyle\sum_{k \le n}\dfrac{a_k}{\sqrt{\lambda_k}}\,\xi_k$、$\displaystyle v_n = EY_n^2 = \displaystyle\sum_{k \le n}\dfrac{a_k^2}{\lambda_k}$ とおく)
  - Example 1.2-3 (ドリフトつきブラウン運動：$\mu$ を、$L^2(0, 1)$ 上のブラウン運動の分布 $N(0, Q)$ とし、$a(t) = ct$（$c$ は定数）をとる。$a \in H_\mu$ で $\displaystyle \|a\|_{H_\mu}^2 = \displaystyle\int_0^1 c^2\, dt = c^2$ である。級数 $\displaystyle\sum_k a_k x_k/\lambda_k$ は、確率積分 $\displaystyle\int_0^1 a'(s)\, dB_s = cB_1$ に等しく、密度は次で与えられる。 $\frac{d\mu_a}{d\mu} = \exp\Bigl(cB_1 - \frac{c^2}{2}\Bigr)$ これは、4-19 確率過程論の Theorem 4.4-2（ギルサノフの定理）の、定数ドリフトの場合の結果である。例えば、事象 $A = \{x : x(1) > 1\}$ と $c = 1$ をとる。$\mu(A) = P(B_1 > 1) = 1 - \Phi(1) \approx 0.1587$ である。移動後は、$\mu_a(A) = P(B_1 + 1 > 1) = P(B_1 > 0) = 0.5$ である。密度を使った計算でも、次のように一致する。 $\mu_a(A) = E\bigl[e^{B_1 - 1/2};\ B_1 > 1\bigr] = \int_1^\infty\varphi(z - 1)\, dz = P(N(0,1) > 0) = 0.5$ ここで $\varphi$ は、標準正規分布の密度関数である)
  - Definition 1.2-2 (抽象ウィーナー空間：$E$ を可分なバナッハ空間とし、$\mu$ を $E$ 上のボレル確率測度で、$E$ 上のすべての連続線形汎関数 $\ell$ が $\mu$ のもとで中心化された正規分布に従うものとする。このとき、次で定まる $H_\mu \subset E$ を、$\mu$ のキャメロン＝マーティン空間といい、3 つ組 $(E, H_\mu, \mu)$ を抽象ウィーナー空間（abstract Wiener space）という。 $H_\mu = \bigl\{h \in E : \|h\|_{H_\mu} = \sup\{\ell(h) : \ell \in E^*,\ E[\ell^2] \le 1\} < \infty\bigr\}$)
  - Example 1.2-4 (ウィーナー空間：$E = C_0[0, 1]$（$f(0) = 0$ の連続関数、最大値ノルム）上のウィーナー測度 $\mu$ を考える。$\displaystyle \ell(h) = \displaystyle\int_0^1 h\, d\nu$（$\nu$ は有限符号測度）とすると、$\displaystyle \ell(h) = \displaystyle\int_0^1 h'(s)\,\nu([s, 1])\, ds$ で、$\displaystyle E[\ell^2] = \displaystyle\int_0^1\nu([s, 1])^2\, ds$ である。コーシー＝シュワルツの不等式から、$\|h\|_{H_\mu} \le \|h'\|_{L^2}$ で、等号は $\nu([s, 1]) \propto h'(s)$ となるように $\nu$ を選んだときに成り立つ。したがって、$H_\mu = \{h : h(0) = 0,\ h' \in L^2\}$ で、Example 1.2-1 と同じである)
  - Remark (ブラウン運動の関数解析的な位置づけ：確率過程論では、ブラウン運動を、道が連続な確率過程として扱いました)

### §1.3 ヒルベルト空間上のウィーナー過程と円柱ウィーナー過程
**内容:** トレース族の共分散作用素によるブラウン運動の定義、円柱ウィーナー過程の概念と構成

- **1. ヒルベルト空間上のウィーナー過程**
  - Definition 1.3-1 (Q-ウィーナー過程：$U$ 値の過程 $W = (W(t))_{t \ge 0}$ が、次を満たすとき、Q-ウィーナー過程（Q-Wiener process）という。 $W(0) = 0$ である。；$W$ の道は、ほとんど確実に連続である。；$W$ は $(\mathcal{F}_t)$ に適合し、$0 \le s < t$ について、増分 $W(t) - W(s)$ は $\mathcal{F}_s$ と独立である。；$0 \le s < t$ について、$W(t) - W(s) \sim N(0, (t - s)Q)$ である)
  - Example 1.3-1 (有限次元と、空間的に滑らかなノイズ：$U = \mathbb{R}^d$、$Q = I$ なら、$W$ は $d$ 次元ブラウン運動である。$Q = \mathrm{diag}(q_1, \ldots, q_d)$ なら、各成分が、独立で、分散が $q_k t$ のブラウン運動である。 $U = L^2(0, \pi)$ で、$e_k(x) = \sqrt{2/\pi}\,\sin kx$、$Q e_k = k^{-2} e_k$ とする。$\mathrm{Tr}\,Q = \pi^2/6$ なので、$E\|W(t)\|^2 = t\pi^2/6$ である。共分散は、$\displaystyle E[W(t, x) W(t, y)] = t\displaystyle\sum_k\frac{2}{\pi}\frac{\sin kx \sin ky}{k^2} = t\,\dfrac{\min(x, y)(\pi - \max(x, y))}{\pi}$ となり、$W(t, \cdot)/\sqrt{t}$ は、区間 $(0, \pi)$ 上のブラウン橋（両端で 0 に固定されたブラウン運動）である。$x = \pi/2$ での分散は、$\pi/4 \approx 0.785$ である)
  - Theorem 1.3-1 (Q-ウィーナー過程の構成：$(\beta_k)_{k \ge 1}$ を、$(\mathcal{F}_t)$ に適合する、独立な標準ブラウン運動の列とする。このとき、次の級数は、任意の $T > 0$ について $L^2(\Omega; C([0, T]; U))$ で収束し、極限 $W$ は $Q$-ウィーナー過程である。 $W(t) = \sum_{k=1}^\infty\sqrt{\lambda_k}\,\beta_k(t)\, e_k$ 逆に、任意の $Q$-ウィーナー過程 $W$ は、$\lambda_k > 0$ の $k$ について $\beta_k(t) = \lambda_k^{-1/2}\langle W(t), e_k \rangle$ とおくと、この形に書ける)
  - Proof ($\displaystyle W_n(t) = \displaystyle\sum_{k \le n}\sqrt{\lambda_k}\,\beta_k(t)e_k$ とおく)
  - Proposition 1.3-1 (Q-ウィーナー過程のマルチンゲール性：$W$ を Q-ウィーナー過程とすると、$W$ は $U$ 値の連続な二乗可積分マルチンゲールで、次が成り立つ。 $E\|W(t)\|^2 = t\,\mathrm{Tr}\,Q, E\bigl[\langle W(t), h \rangle \langle W(s), g \rangle\bigr] = (t \wedge s)\langle Qh, g \rangle$)
  - Proof (増分が $\mathcal{F}_s$ と独立で平均 0 なので、$E[W(t) \mid \mathcal{F}_s] = W(s)$ である。Theorem 1.1-1 のモーメントの式から、$E\|W(t)\|^2 = t\,\mathrm{Tr}\,Q$ である)

- **2. 円柱ウィーナー過程**
  - Definition 1.3-2 (円柱ウィーナー過程：各 $h \in U$ に対して、$(\mathcal{F}_t)$ に適合する連続な実数値過程 $W(t)h$ が定まり、次を満たすとき、$(W(t))_{t \ge 0}$ を $U$ 上の円柱ウィーナー過程（cylindrical Wiener process）という。 $h \mapsto W(t)h$ は、ほとんど確実に線形である。；各 $h$ について、$W(\cdot)h$ は、分散が $\|h\|^2 t$ のブラウン運動である。；$E[W(t)h \cdot W(s)g] = (t \wedge s)\langle h, g \rangle$ である)
  - Example 1.3-2 (時空白色雑音：$U = L^2(0, \pi)$ で、$(\beta_k)$ を独立な標準ブラウン運動、$(e_k)$ を正規直交基底として、$\displaystyle W(t)h = \displaystyle\sum_k\langle h, e_k \rangle\,\beta_k(t)$ と定める。$h = \mathbf{1}_{[a, b]}$ とすると、$W(t)\mathbf{1}_{[a, b]}$ は、分散が $(b - a)t$ のブラウン運動である。互いに交わらない区間 $[a, b]$、$[c, d]$ については、$\langle \mathbf{1}_{[a, b]}, \mathbf{1}_{[c, d]} \rangle = 0$ なので、$W(t)\mathbf{1}_{[a,b]}$ と $W(t)\mathbf{1}_{[c,d]}$ は独立である。これが、時空白色雑音を、$\displaystyle\int_0^t\int_a^b W(ds, dx)$ と書いたものにあたる)
  - Theorem 1.3-2 (円柱ウィーナー過程の実現：$U_1$ を可分なヒルベルト空間とし、$J : U \to U_1$ をヒルベルト＝シュミット作用素とする。$W$ を円柱ウィーナー過程とし、$\displaystyle W(t) = \displaystyle\sum_k\beta_k(t)e_k$（形式的な級数）と書いたときの $\beta_k(t) = W(t)e_k$ をとる。このとき、次の級数は、$L^2(\Omega; C([0, T]; U_1))$ で収束し、$Q_1 = JJ^*$ に関する $U_1$ 上の Q_1-ウィーナー過程である。 $W_1(t) = \sum_{k=1}^\infty\beta_k(t)\, Je_k$ さらに、$Q_1 \in L_1^+(U_1)$ で、$\langle W_1(t), g \rangle_{U_1} = W(t)(J^*g)$ が成り立つ)
  - Proof ($(f_j)$ を $U_1$ の正規直交基底とすると、$\displaystyle \mathrm{Tr}\,Q_1 = \displaystyle\sum_j\|J^*f_j\|^2 = \sum_j\sum_k\langle f_j, Je_k \rangle^2 = \sum_k\|Je_k\|^2 = \|J\|_{HS}^2 < \infty$ である（トーネリの定理）)
  - Example 1.3-3 (白色雑音が入る空間：$U = L^2(0, \pi)$、$e_k = \sqrt{2/\pi}\,\sin kx$ とし、$J e_k = k^{-s}e_k$（$J$ は、$s$ 次の平滑化作用素）とする。$\displaystyle \|J\|_{HS}^2 = \displaystyle\sum_k k^{-2s}$ は、$s > 1/2$ のとき有限である。例えば、$s = 1$ では $\pi^2/6 \approx 1.645$、$s = 0.75$ では $\zeta(1.5) \approx 2.612$ である。$s = 1/2$ では、調和級数なので発散する。このとき $W_1$ は、負のソボレフ空間にあたる重みつき空間 $\displaystyle \{u : \displaystyle\sum_k k^{-2s}\langle u, e_k \rangle^2 < \infty\}$ に値をとる、通常のウィーナー過程である。$s > 1/2$ が、1 次元の時空白色雑音の、道の空間に必要な指数である)
  - Remark (Q-ウィーナー過程は、キャメロン＝マーティン空間上の円柱ウィーナー過程：Q-ウィーナー過程 $\displaystyle W(t) = \displaystyle\sum_k\beta_k(t)\bigl(\sqrt{\lambda_k}\,e_k\bigr)$ の係数のベクトル $g_k = \sqrt{\lambda_k}\,e_k$ は、§1.2 のキャメロン＝マーティン空間 $U_0 = Q^{1/2}U$ の正規直交基底です)

### §1.4 ヒルベルト空間値確率変数の基本性質
**内容:** 可測性・可積分性・条件付き期待値、ボホナー積分と空間の完備性

- **1. 可測性と $L^p(\Omega; H)$**
  - Definition 1.4-1 ($H$ 値確率変数と $L^p(\Omega; H)$：写像 $X : \Omega \to H$ が、$\mathcal{F}$ と $H$ のボレル集合族に関して可測であるとき、$X$ を $H$ 値確率変数という。$1 \le p < \infty$ に対し、$E\|X\|^p < \infty$ を満たす $H$ 値確率変数の全体を、ほとんど確実に等しいものを同一視して、$L^p(\Omega; H)$ と書き、$\|X\|_{L^p} = (E\|X\|^p)^{1/p}$ とおく)
  - Example 1.4-1 ($\ell^2$ 値確率変数：$(\xi_k)$ を独立な標準正規分布の列とし、$H = \ell^2$ とする。$X = (\xi_k/k)_k$ は、$\displaystyle E\|X\|^2 = \displaystyle\sum_k 1/k^2 = \pi^2/6 \approx 1.645$ なので、$X \in L^2(\Omega; \ell^2)$ である。一方 $Y = (\xi_k)_k$ は、大数の法則により $\displaystyle\sum_k\xi_k^2 = \infty$ がほとんど確実に成り立つので、$\ell^2$ に値をとらず、$H$ 値確率変数ではない。Example 1.1-4 の標準ガウス円柱測度は、この $Y$ の分布にあたる)
  - Proposition 1.4-1 (可測性の同値条件：$X : \Omega \to H$ について、次は同値である。 (1) $X$ は $H$ 値確率変数である。 (2) すべての $h \in H$ について、$\langle X, h \rangle$ は実数値の確率変数である。 (3) 有限個の値しかとらない可測な写像（単純関数）の列 $(X_n)$ で、$\|X_n - X\| \to 0$ が各 $\omega$ で成り立つものがある)
  - Proof ((1) ⇒ (2) は、$x \mapsto \langle x, h \rangle$ が連続なことから従う)

- **2. 期待値**
  - Definition 1.4-2 ($H$ 値確率変数の期待値：$X \in L^1(\Omega; H)$ に対し、すべての $h \in H$ について、次を満たす $E X \in H$ を、$X$ の期待値（ボホナー積分）という。 $\langle E X, h \rangle = E\langle X, h \rangle$ このような $E X$ は、$h \mapsto E\langle X, h \rangle$ が $|E\langle X, h \rangle| \le \|h\|\,E\|X\|$ を満たす有界線形汎関数なので、リースの表現定理により、ただ 1 つ存在する)
  - Example 1.4-2 (ガウス測度の期待値と 2 乗平均：$X \sim N(m, Q)$ とすると、Theorem 1.1-1 により $E X = m$ で、$E\|X\|^2 = E\|X - m\|^2 + \|m\|^2 = \mathrm{Tr}\,Q + \|m\|^2$ である。例えば $H = \ell^2$、$m = e_1$、$\lambda_k = 1/k^2$ のとき、$E\|X\|^2 = \pi^2/6 + 1 \approx 2.645$ である)
  - Proposition 1.4-2 (期待値の基本性質：$X \in L^1(\Omega; H)$ について、次が成り立つ。 (1) $\|E X\| \le E\|X\|$ である。 (2) $T : H \to H'$ が有界線形作用素ならば、$E[TX] = T\,E[X]$ である。 (3) $X_n \to X$ がほとんど確実に成り立ち、$\|X_n\| \le Y$、$Y \in L^1(\Omega)$ ならば、$E X_n \to E X$ である)
  - Proof ((1) $h = E X$ とおくと、$\|E X\|^2 = E\langle X, E X \rangle \le E\|X\|\,\|E X\|$ である。両辺を $\|E X\|$ で割ればよい)
  - Theorem 1.4-1 ($L^p(\Omega; H)$ の完備性：$1 \le p < \infty$ について、$L^p(\Omega; H)$ はバナッハ空間である。特に $p = 2$ のとき、$\langle X, Y \rangle_{L^2} = E\langle X, Y \rangle_H$ を内積とするヒルベルト空間である)
  - Proof ($(X_n)$ を、$L^p$ のコーシー列とする。部分列を選んで、$\|X_{n_{j+1}} - X_{n_j}\|_{L^p} < 2^{-j}$ とできる)
  - Example 1.4-3 (部分和の収束：$\displaystyle X_n = \displaystyle\sum_{k \le n}\xi_k e_k/k$ は、$m < n$ のとき、$\displaystyle \|X_n - X_m\|_{L^2}^2 = \displaystyle\sum_{m < k \le n}1/k^2$ である。これは、$m, n \to \infty$ で 0 に収束するので、$(X_n)$ は $L^2(\Omega; \ell^2)$ のコーシー列で、Theorem 1.4-1 により、極限 $X$ が存在する。$X$ は Example 1.4-1 の $X$ と同じものである)

- **3. 条件付き期待値とマルチンゲール**
  - Definition 1.4-3 (条件付き期待値：$\mathcal{G} \subset \mathcal{F}$ を$\sigma$加法族とする。$L^2(\Omega, \mathcal{G}, P; H)$ は、$L^2(\Omega; H)$ の閉部分空間である。$X \in L^2(\Omega; H)$ の、この部分空間への直交射影を、$X$ の $\mathcal{G}$ に関する条件付き期待値といい、$E[X \mid \mathcal{G}]$ と書く)
  - Example 1.4-4 (有限個の座標への条件付け：$\displaystyle X = \displaystyle\sum_k\xi_k e_k/k$ とし、$\mathcal{G}_n = \sigma(\xi_1, \ldots, \xi_n)$ とする。$\xi_k$（$k > n$）は $\mathcal{G}_n$ と独立で平均 0 なので、$\displaystyle E[X \mid \mathcal{G}_n] = \displaystyle\sum_{k \le n}\xi_k e_k/k$ で、$\displaystyle E\|X - E[X \mid \mathcal{G}_n]\|^2 = \displaystyle\sum_{k > n}1/k^2$ である。$n = 10$ のとき、これは $\pi^2/6 - 1.5498 \approx 0.0952$ である)
  - Proposition 1.4-3 (条件付き期待値の性質：$X \in L^2(\Omega; H)$ について、次が成り立つ。 (1) すべての $h \in H$ について、$\langle E[X \mid \mathcal{G}], h \rangle = E[\langle X, h \rangle \mid \mathcal{G}]$ がほとんど確実に成り立つ。 (2) $\|E[X \mid \mathcal{G}]\| \le E[\|X\| \mid \mathcal{G}]$ がほとんど確実に成り立つ)
  - Proof ((1) $Z = E[X \mid \mathcal{G}]$ とおく。$Z$ は $\mathcal{G}$ 可測で、$\langle Z, h \rangle$ も $\mathcal{G}$ 可測である)
  - Definition 1.4-4 ($H$ 値マルチンゲール：$(\mathcal{F}_t)$ に適合する $H$ 値の過程 $M = (M_t)$ が、すべての $t$ で $M_t \in L^2(\Omega; H)$ であり、$s \le t$ について $E[M_t \mid \mathcal{F}_s] = M_s$ を満たすとき、($H$ 値の) 二乗可積分マルチンゲールという)
  - Example 1.4-5 (ウィーナー過程：Proposition 1.3-1 により、Q-ウィーナー過程 $W$ は、$U$ 値の二乗可積分マルチンゲールである。実際、$E[W(t) \mid \mathcal{F}_s] = W(s) + E[W(t) - W(s)] = W(s)$ である)
  - Proposition 1.4-4 (ノルムの劣マルチンゲール性とドゥーブの不等式：$M$ を、$H$ 値で道が連続な二乗可積分マルチンゲールとする。このとき、$\|M_t\|$ は劣マルチンゲールで、$p > 1$ について、$E\|M_T\|^p < \infty$ ならば、次が成り立つ。 $E\sup_{t \le T}\|M_t\|^p \le \Bigl(\frac{p}{p - 1}\Bigr)^p E\|M_T\|^p$)
  - Proof (Proposition 1.4-3 (2) により、$\|M_s\| = \|E[M_t \mid \mathcal{F}_s]\| \le E[\|M_t\| \mid \mathcal{F}_s]$ で、$\|M_t\|$ は劣マルチンゲールである)
  - Example 1.4-6 (ドゥーブの不等式の評価：Example 1.1-3 のブラウン運動の共分散作用素 $Q$（$L^2(0, 1)$ 上、$\mathrm{Tr}\,Q = 1/2$）に対する Q-ウィーナー過程を $W$ とする。$p = 2$ のとき、次が成り立つ。 $E\sup_{t \le 1}\|W(t)\|^2 \le 4\,E\|W(1)\|^2 = 4\cdot\frac{1}{2} = 2$ 右辺の $2$ は上界で、$E\|W(1)\|^2 = 1/2$ の 4 倍である)
  - Remark (条件付き期待値の定義域と一般の可積分性：ここでは、条件付き期待値を $L^2(\Omega; H)$ の元に対して定義しました。確率積分や伊藤の公式で必要になるのは、主に二乗可積分な場合なので、これで足ります)

---

## Chapter 2: ヒルベルト空間値確率積分と伊藤の公式
**テーマ:** 無限次元ウィーナー過程に関する作用素値確率積分、無限次元伊藤の公式

### §2.1 初等過程の確率積分
**内容:** ヒルベルト・シュミット型ノルムの定義、単純予測可能過程に対する確率積分の等長性

- **1. ヒルベルト＝シュミット型のノルム**
  - Definition 2.1-1 (ヒルベルト＝シュミット作用素の空間 $L_2^0$：$U_0 = Q^{1/2}U$ から $H$ へのヒルベルト＝シュミット作用素の全体を $L_2^0 = L_2(U_0, H)$ と書き、ノルムを次で定める。 $\|\Phi\|_{L_2^0}^2 = \sum_{k=1}^\infty\|\Phi g_k\|^2 = \sum_{k=1}^\infty\lambda_k\,\|\Phi e_k\|^2$ 有界作用素 $\Phi \in L(U, H)$ は、$U_0$ に制限すると $L_2^0$ に属し、$\|\Phi\|_{L_2^0}^2 = \mathrm{Tr}(\Phi Q \Phi^*)$ である)

- **2. 具体例と補足**
  - Example 2.1-1 (2 次元の計算：$U = H = \mathbb{R}^2$、$Q = \mathrm{diag}(1, \frac{1}{4})$ とし、$\Phi = A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ とする。$Ae_1 = (1, 0)^T$、$Ae_2 = (2, 1)^T$ なので、次を得る。 $\|A\|_{L_2^0}^2 = 1\cdot(1^2 + 0^2) + \frac{1}{4}(2^2 + 1^2) = \frac{9}{4} = \mathrm{Tr}(AQA^T)$ 恒等作用素 $I$（$U = H$）では、$\|I\|_{L_2^0}^2 = \mathrm{Tr}\,Q = \frac{5}{4}$ である。$\dim U = \infty$ で $Q$ がトレース族のとき、$\|I\|_{L_2^0}^2 = \mathrm{Tr}\,Q < \infty$ で、恒等作用素も $L_2^0$ に属する)
  - Definition 2.1-2 (単純予測可能過程と確率積分：$0 = t_0 < t_1 < \cdots < t_n = T$ に対し、次の形の過程 $\Phi : [0, T] \times \Omega \to L(U, H)$ を、単純予測可能過程（elementary process）という。 $\Phi(t) = \sum_{j=0}^{n-1}\Phi_j\,\mathbf{1}_{(t_j, t_{j+1}]}(t)$ ここで、$\Phi_j$ は $\mathcal{F}_{t_j}$ 可測で、有限個の値だけをとる。このとき、$\Phi$ の確率積分を、次で定める。 $\int_0^t\Phi(s)\, dW(s) = \sum_{j=0}^{n-1}\Phi_j\bigl(W(t_{j+1} \wedge t) - W(t_j \wedge t)\bigr)$)
  - Example 2.1-2 (2 期間の積分：Example 2.1-1 の $Q$ について、$\Phi = A\,\mathbf{1}_{(0, 1]} + I\,\mathbf{1}_{(1, 2]}$（$A, I$ は定数行列）とする。積分は $\displaystyle\int_0^2\Phi\, dW = A\,W(1) + (W(2) - W(1))$ である。$W(1)$ と $W(2) - W(1)$ は独立で、$W(1) \sim N(0, Q)$ なので、$E\|\cdot\|^2 = \mathrm{Tr}(AQA^T) + \mathrm{Tr}\,Q = \frac{9}{4} + \frac{5}{4} = \frac{7}{2}$ である。この値は、次の命題の右辺 $\displaystyle\int_0^2\|\Phi\|_{L_2^0}^2\, ds = \frac{9}{4}\cdot 1 + \frac{5}{4}\cdot 1$ に等しい)
  - Proposition 2.1-1 (単純過程の積分の等長性：$\Phi$ を単純予測可能過程とする。このとき、$\Phi$ の積分は、$t$ について連続な、$H$ 値の二乗可積分マルチンゲールで、次が成り立つ。 $E\Bigl\|\int_0^t\Phi(s)\, dW(s)\Bigr\|^2 = E\int_0^t\|\Phi(s)\|_{L_2^0}^2\, ds$)
  - Proof (各項 $\Phi_j(W(t_{j+1} \wedge t) - W(t_j \wedge t))$ は、$t$ の連続関数なので、積分の道は連続である)
  - Remark (ヒルベルト＝シュミット条件の必要性：定数の有界作用素 $B \in L(U, H)$ の積分は $B\,W(t)$ で、$E\|B\,W(t)\|^2 = t\|B\|_{L_2^0}^2$ です)

### §2.2 確率積分の拡張と伊藤等長
**内容:** 自乗可積分マルチンゲールへの拡張、有限次元伊藤積分との対比

- **1. 被積分関数のクラスと稠密性**
  - Definition 2.2-1 (被積分関数のクラス：$[0, T] \times \Omega$ の予測可能$\sigma$加法族（左連続で適合する過程が生成するもの）に関して可測な、$L_2^0$ 値の過程 $\Phi$ で、次を満たすものの全体を、$\mathcal{N}_W^2(0, T; L_2^0)$ と書く。 $\|\Phi\|_T^2 = E\int_0^T\|\Phi(s)\|_{L_2^0}^2\, ds < \infty$ これは、内積 $\displaystyle E\displaystyle\int_0^T\langle\Phi, \Psi \rangle_{L_2^0}\, ds$ に関するヒルベルト空間である)
  - Example 2.2-1 (ウィーナー過程自身を含む被積分関数：$H = \mathbb{R}$ とし、$\Phi(s)u = \langle W(s), u \rangle$（$u \in U_0$）とおく。$W$ は連続で適合しているので、$\Phi$ は予測可能である。$\Phi(s)g_k = \sqrt{\lambda_k}\,\langle W(s), e_k \rangle$ なので、次を得る。 $\|\Phi(s)\|_{L_2^0}^2 = \sum_k\lambda_k\langle W(s), e_k \rangle^2 = \langle QW(s), W(s) \rangle$ $E\langle W(s), e_k \rangle^2 = \lambda_k s$ なので、$\displaystyle E\|\Phi(s)\|_{L_2^0}^2 = s\displaystyle\sum_k\lambda_k^2 = s\,\mathrm{Tr}\,Q^2$ で、$\|\Phi\|_T^2 = \dfrac{T^2}{2}\mathrm{Tr}\,Q^2 < \infty$ である。$\Phi \in \mathcal{N}_W^2(0, T; L_2^0)$ である)
  - Lemma 2.2-1 (単純過程の稠密性：単純予測可能過程の全体は、$\mathcal{N}_W^2(0, T; L_2^0)$ で稠密である)
  - Proof (証明の概略を述べる。次の 4 段階の近似による（4-19 確率過程論の Lemma 4.1-1 の証明と同じ構成である）)

- **2. 確率積分の構成と伊藤の等長性**
  - Theorem 2.2-1 (確率積分の構成と伊藤の等長性：単純過程の積分写像は、$\mathcal{N}_W^2(0, T; L_2^0)$ から、$H$ 値で連続な二乗可積分マルチンゲールの空間への、等長な線形写像 $\displaystyle \Phi \mapsto \displaystyle\int_0^\cdot\Phi\, dW$ に、一意に拡張される。さらに、$\Phi, \Psi \in \mathcal{N}_W^2(0, T; L_2^0)$ について、次が成り立つ。 $E\Bigl\langle\int_0^t\Phi\, dW, \int_0^t\Psi\, dW \Bigr\rangle = E\int_0^t\langle\Phi(s), \Psi(s) \rangle_{L_2^0}\, ds$ 特に、次の伊藤の等長性と最大不等式が成り立つ。 $E\Bigl\|\int_0^t\Phi\, dW\Bigr\|^2 = E\int_0^t\|\Phi\|_{L_2^0}^2\, ds, E\sup_{t \le T}\Bigl\|\int_0^t\Phi\, dW\Bigr\|^2 \le 4\,E\int_0^T\|\Phi\|_{L_2^0}^2\, ds$)
  - Proof ($\Phi$ に収束する単純過程の列 $\Phi_n$（Lemma 2.2-1）をとり、$\displaystyle M_n(t) = \displaystyle\int_0^t\Phi_n\, dW$ とおく)
  - Proposition 2.2-1 (成分表示：$\Phi \in \mathcal{N}_W^2(0, T; L_2^0)$、$h \in H$ について、次が成り立つ。ただし、$g_k = \sqrt{\lambda_k}\,e_k$ である。 $\Bigl\langle\int_0^t\Phi\, dW, h \Bigr\rangle = \sum_{k=1}^\infty\int_0^t\langle\Phi(s)g_k, h \rangle\, d\beta_k(s)$ ここで、右辺は、実数値の伊藤積分の $L^2$ 収束級数である)
  - Proof (単純過程では、$\displaystyle \Phi_j(W(t_{j+1}) - W(t_j)) = \displaystyle\sum_k\Phi_jg_k(\beta_k(t_{j+1}) - \beta_k(t_j))$ から、両辺が一致する)
  - Example 2.2-2 (ウィーナー過程自身での積分：Example 2.2-1 の $\Phi(s)u = \langle W(s), u \rangle$ について、Proposition 2.2-1 により、次を得る。 $\int_0^T\Phi\, dW = \sum_k\sqrt{\lambda_k}\int_0^T\langle W(s), e_k \rangle\, d\beta_k(s) = \sum_k\lambda_k\int_0^T\beta_k\, d\beta_k = \frac{1}{2}\sum_k\lambda_k\bigl(\beta_k(T)^2 - T\bigr)$ これは $\dfrac{1}{2}\bigl(\|W(T)\|^2 - T\,\mathrm{Tr}\,Q\bigr)$ に等しい。2 乗平均は、$\operatorname{Var}\|W(T)\|^2 = 2T^2\,\mathrm{Tr}\,Q^2$ から $\dfrac{T^2}{2}\mathrm{Tr}\,Q^2$ となり、Example 2.2-1 の $\|\Phi\|_T^2$ と一致する。例えば $Q = \mathrm{diag}(1, \frac{1}{4})$、$T = 1$ なら、どちらも $\dfrac{1}{2}\left(1 + \dfrac{1}{16}\right) = 0.53125$ である)
  - Remark (有限次元との対比と円柱ウィーナー過程：$U = H = \mathbb{R}$、$Q = 1$ のとき、$L_2^0 = \mathbb{R}$ で、ノルムは絶対値、積分は通常の伊藤積分になります)

### §2.3 無限次元伊藤の公式
**内容:** ヒルベルト空間値の伊藤過程に対する微分公式、トレース項の出現と有限次元版との相違、$p$ 次モーメントの評価（ブルクホルダー＝デイビス＝ガンディ型）

- **1. 公式の主張と証明**
  - Definition 2.3-1 ($H$ 値の伊藤過程：$X_0$ を $\mathcal{F}_0$ 可測な $H$ 値確率変数、$\Psi$ を $H$ 値の予測可能な過程で $\displaystyle E\displaystyle\int_0^T\|\Psi\|\, ds < \infty$ を満たすもの、$\Phi \in \mathcal{N}_W^2(0, T; L_2^0)$ とする。次の過程 $X$ を、伊藤過程という。 $X(t) = X_0 + \int_0^t\Psi(s)\, ds + \int_0^t\Phi(s)\, dW(s)$)
  - Example 2.3-1 (ウィーナー過程と、ドリフトつきの過程：$\Psi = 0$、$\Phi = I$（$U = H$）の伊藤過程 $X = W$ は、ウィーナー過程そのものである。$\Psi = m$（定数ベクトル）、$\Phi = I$ なら、$X(t) = tm + W(t)$ で、ドリフトつきのウィーナー過程である。$\Phi = I$ は、$\|I\|_{L_2^0}^2 = \mathrm{Tr}\,Q < \infty$ なので、$\mathcal{N}_W^2$ に属する)
  - Theorem 2.3-1 (無限次元の伊藤の公式：$X$ を伊藤過程とし、$F : [0, T] \times H \to \mathbb{R}$ を、$F, F_t, F_x, F_{xx}$ が存在して連続（$F_x$ は $H$ 値、$F_{xx}$ は作用素ノルムで連続）であるものとする。このとき、すべての $t \in [0, T]$ で、ほとんど確実に、次が成り立つ。 $F(t, X(t)) = F(0, X_0) + \int_0^t\bigl\langle F_x(s, X(s)), \Phi(s)\, dW(s) \bigr\rangle \quad + \int_0^t\Bigl[F_t + \langle F_x, \Psi \rangle + \frac{1}{2}\mathrm{Tr}\bigl(F_{xx}\,\Phi Q\Phi^*\bigr)\Bigr]ds$ ここで、トレース項は $\displaystyle \mathrm{Tr}(F_{xx}\Phi Q\Phi^*) = \displaystyle\sum_k\langle F_{xx}(s, X(s))\,\Phi g_k, \Phi g_k \rangle$ である)
  - Proof (証明は、有限次元の伊藤の公式（4-19 確率過程論の Theorem 4.2-1）からの極限による。概略を述べる。$(f_j)$ を $H$ の正規直交基底とし、$P_n$ を $\mathrm{span}(f_1, \ldots, f_n)$ への射影とする)
  - Example 2.3-2 (2 乗ノルムの伊藤の公式：$F(x) = \|x\|^2$ のとき、伊藤過程 $X$ について、次が成り立つ。 $\|X(t)\|^2 = \|X_0\|^2 + 2\int_0^t\langle X, \Psi \rangle\, ds + 2\int_0^t\langle X, \Phi\, dW \rangle \quad + \int_0^t\|\Phi\|_{L_2^0}^2\, ds$ 特に、$X = W$（$\Psi = 0$、$\Phi = I$）なら、$\displaystyle \|W(t)\|^2 = 2\displaystyle\int_0^t\langle W, dW \rangle + t\,\mathrm{Tr}\,Q$ で、これは Example 2.2-2 の等式にあたる。期待値をとると、$E\|W(t)\|^2 = t\,\mathrm{Tr}\,Q$ である。$Q = \mathrm{diag}(1, \frac{1}{4})$ なら、$t = 1$ で $\mathrm{Tr}\,Q = 1.25$ である)
  - Example 2.3-3 (トレース項の次元依存性：$H = U = \mathbb{R}^n$、$Q = I_n$（標準的な $n$ 次元ブラウン運動 $W$）とする。Example 2.3-2 により、$\displaystyle \|W(t)\|^2 = 2\displaystyle\int_0^t\langle W, dW \rangle + nt$ で、$E\|W(t)\|^2 = nt$ である。$n = 2$ で $t = 1$ なら $2$、$n = 100$ なら $100$ となる。 $n \to \infty$ で、トレース項 $nt$ が発散する。これは、Example 1.1-4 の標準ガウス円柱測度では、$\|x\|^2 = \infty$ となることと対応している。トレース項が有限であるためには、被積分関数が $\mathrm{Tr}(\Phi Q\Phi^*) < \infty$、つまり $\|\Phi\|_{L_2^0} < \infty$ を満たす必要がある)

- **2. $p$ 次モーメントの評価**
  - Corollary 2.3-1 (確率積分の $p$ 次モーメントの評価：$p \ge 2$ とし、$\Phi$ を予測可能な $L_2^0$ 値過程で、$\displaystyle E\Bigl(\displaystyle\int_0^T\|\Phi\|_{L_2^0}^2\, ds\Bigr)^{p/2} < \infty$ を満たすものとする。このとき、次が成り立つ。 $E\sup_{t \le T}\Bigl\|\int_0^t\Phi\, dW\Bigr\|^p \le c_p\, E\Bigl(\int_0^T\|\Phi\|_{L_2^0}^2\, ds\Bigr)^{p/2}$ ここで、$c_p = \Bigl[\Bigl(\dfrac{p}{p - 1}\Bigr)^p\dfrac{p(p - 1)}{2}\Bigr]^{p/2}$ である)
  - Proof ($\displaystyle M(t) = \displaystyle\int_0^t\Phi\, dW$、$\displaystyle G = \displaystyle\int_0^T\|\Phi\|_{L_2^0}^2\, ds$ とおく)
  - Example 2.3-4 (4 次モーメントの厳密な値：$\Phi = I$、$X = W$ について、$F(x) = \|x\|^4$ に伊藤の公式を適用する。$F_{xx} = 4\|x\|^2I + 8\,x \otimes x$ なので、トレース項は $\dfrac{1}{2}\mathrm{Tr}(F_{xx}Q) = 2\|x\|^2\mathrm{Tr}\,Q + 4\langle Qx, x \rangle$ である。期待値をとり、$E\|W(s)\|^2 = s\,\mathrm{Tr}\,Q$、$E\langle QW(s), W(s) \rangle = s\,\mathrm{Tr}\,Q^2$ を使うと、次を得る。 $E\|W(t)\|^4 = \int_0^t\bigl(2s(\mathrm{Tr}\,Q)^2 + 4s\,\mathrm{Tr}\,Q^2\bigr)ds = t^2\bigl((\mathrm{Tr}\,Q)^2 + 2\,\mathrm{Tr}\,Q^2\bigr)$ $Q = \mathrm{diag}(1, \frac{1}{4})$、$t = 1$ では、$(1.25)^2 + 2 \times 1.0625 = 3.6875$ である。Corollary 2.3-1 の上界は、$c_4 = \bigl((4/3)^4 \cdot 6\bigr)^2 \approx 359.6$ を使って、$c_4(\mathrm{Tr}\,Q)^2 \approx 562$ で、厳密な値の約 150 倍である。定数は粗いが、評価の形（$\|\Phi\|_{L_2^0}^2$ の $p/2$ 乗の期待値）は正しい)
  - Remark (半群が入る過程への適用：Theorem 2.3-1 は、$X$ が伊藤過程のとき、つまり、時間についてなめらかなドリフトと確率積分の和のときに使えます)

### §2.4 確率コンボリューション
**内容:** 半群に対する確率コンボリューションの定義と正則性評価

- **1. 確率コンボリューションの定義**
  - Definition 2.4-1 (確率コンボリューション：$\Phi : [0, T] \times \Omega \to L_2^0$ を予測可能な過程とする。$t \in [0, T]$ について、次が成り立つとする。 $E\int_0^t\|S(t - s)\Phi(s)\|_{L_2^0}^2\, ds < \infty$ このとき、次で定める $W_A^\Phi(t)$ を、$\Phi$ の（半群 $S$ に関する）確率コンボリューション（stochastic convolution）という。 $W_A^\Phi(t) = \int_0^tS(t - s)\Phi(s)\, dW(s)$ 条件は、過程 $s \mapsto S(t - s)\Phi(s)$（$S$ が強連続なので予測可能）が、$\mathcal{N}_W^2(0, t; L_2^0)$ に属することを表している。$\Phi$ が定数の作用素のときは、$W_A(t)$ と書く)
  - Example 2.4-1 (熱半群と白色雑音：$H = U = L^2(0, \pi)$、$A = \dfrac{\partial^2}{\partial x^2}$（ディリクレ条件）とすると、$e_k = \sqrt{2/\pi}\,\sin kx$ について $S(t)e_k = e^{-k^2t}e_k$ である。$\Phi = I$、$Qe_k = q_ke_k$ とすると、成分ごとに次のようになる。 $W_A(t) = \sum_{k=1}^\infty\sqrt{q_k}\Bigl(\int_0^te^{-k^2(t-s)}\, d\beta_k(s)\Bigr)e_k$ 各成分は、オルンシュタイン＝ウーレンベック過程で、平均 0、分散 $q_k\dfrac{1 - e^{-2k^2t}}{2k^2}$ の正規分布に従う。伊藤の等長性により、次を得る。 $E\|W_A(t)\|^2 = \int_0^t\|S(r)\|_{L_2^0}^2\, dr = \sum_{k=1}^\infty q_k\,\frac{1 - e^{-2k^2t}}{2k^2}$ 白色雑音 $q_k = 1$（円柱ウィーナー過程）でも、和は $\dfrac{1}{2k^2}$ で抑えられて有限である。$t = 0.1,\ 0.5,\ 1$ で、それぞれ $0.3463,\ 0.6362,\ 0.7548$ で、$t \to \infty$ で $\displaystyle\sum_k\frac{1}{2k^2} = \frac{\pi^2}{12} \approx 0.8225$ に近づく。$q_k = k^{-2}$ なら、$t \to \infty$ の極限は $\displaystyle\sum_k\frac{1}{2k^4} = \frac{\pi^4}{180} \approx 0.5412$ である)

- **2. ガウス性と平均二乗連続性**
  - Proposition 2.4-1 (確率コンボリューションのガウス性：$\Phi \in L(U, H)$ を定数の作用素とし、$\displaystyle\int_0^T\|S(r)\Phi\|_{L_2^0}^2\, dr < \infty$ とする。このとき、各 $t \in [0, T]$ について、$W_A(t) \sim N(0, Q_t)$ で、次が成り立つ。 $Q_t = \int_0^tS(r)\,\Phi Q\Phi^*\,S(r)^*\, dr, \mathrm{Tr}\,Q_t = \int_0^t\|S(r)\Phi\|_{L_2^0}^2\, dr$)
  - Proof (Proposition 2.2-1 により、$h \in H$ について、次のように書ける)
  - Theorem 2.4-1 (平均二乗連続性：Proposition 2.4-1 の仮定のもとで、写像 $t \mapsto W_A(t)$ は、$[0, T]$ から $L^2(\Omega; H)$ への連続写像である)
  - Proof ($t$ と $h > 0$（$t + h \le T$）について、積分を、重なる部分と新しい部分に分ける)
  - Example 2.4-2 (白色雑音の増分の大きさ：Example 2.4-1 で $q_k = 1$ とし、$t \to \infty$（定常な状態）での増分を調べる。Theorem 2.4-1 の証明の 2 項を計算すると、次のようになる。 $E\|W_A(t + h) - W_A(t)\|^2 \to \sum_k\frac{1 - e^{-2k^2h}}{2k^2} + \sum_k\frac{(1 - e^{-k^2h})^2}{2k^2} = \sum_k\frac{1 - e^{-k^2h}}{k^2}$ $h = 0.1$ では、$0.3463 + 0.1642 = 0.5105$ である。$h = 0.05$ で $0.3713$、$h = 0.5$ で $1.0033$ である。$h \to 0$ で 0 に収束するが、$h$ が小さいと、$\sqrt{h}$ に比例して減る（$h = 0.05$ から $0.1$ で、$0.3713$ から $0.5105$ へ、比は $1.37 \approx \sqrt{2} = 1.41$）)
  - Remark (確率コンボリューションはマルチンゲールではない：確率積分 $\displaystyle\int_0^t\Phi\, dW$ は $t$ について連続マルチンゲールでしたが、確率コンボリューション $W_A(t)$ は、一般にはマルチンゲールではありません)

---

## Chapter 3: SPDEの定式化と解の概念
**テーマ:** マイルド解・弱解・強解の定義と相互関係、抽象発展方程式としての枠組み

### §3.1 抽象的確率発展方程式
**内容:** 方程式の形式と各項の意味、解析的半群への要請

- **1. 方程式の形**
  - Definition 3.1-1 (抽象的確率発展方程式：次の形の方程式を、抽象的確率発展方程式という。 $dX(t) = \bigl(AX(t) + F(X(t))\bigr)dt + B(X(t))\, dW(t), X(0) = \xi$ ここで、$A : D(A) \subset H \to H$ は、強連続半群 $S(t)$ の生成作用素、$F : H \to H$ はドリフト項、$B : H \to L_2^0$ はノイズの係数（拡散項）、$\xi$ は $\mathcal{F}_0$ 可測な $H$ 値確率変数である。$B$ が定数のとき、ノイズは加法的、$B(x)$ が $x$ に依存するとき、乗法的という)
  - Example 3.1-1 (有限次元の確率微分方程式：$H = \mathbb{R}^d$、$U = \mathbb{R}^m$ とする。$A$ は $d \times d$ 行列で、$S(t) = e^{tA}$ である。方程式は、確率過程論で学んだ確率微分方程式 $dX = (AX + F(X))\,dt + B(X)\,dW$ そのものである。例えば $d = m = 1$、$A = -a$（$a > 0$）、$F = 0$、$B = \sigma$（定数）なら、$dX = -aX\,dt + \sigma\,dW$ で、オルンシュタイン＝ウーレンベック過程である)
  - Example 3.1-2 (確率熱方程式：区間 $(0, \pi)$ 上の、時空白色雑音 $\dot{W}(t, x)$ で駆動される熱方程式を考える。 $\frac{\partial u}{\partial t} = \frac{\partial^2u}{\partial x^2} + f(u) + \sigma(u)\,\dot{W}, u(t, 0) = u(t, \pi) = 0$ $H = U = L^2(0, \pi)$、$A = \dfrac{\partial^2}{\partial x^2}$（$D(A) = H^2 \cap H^1_0$）、$F(u)(x) = f(u(x))$、$B(u)h = \sigma(u)h$（掛け算作用素）、$W$ は円柱ウィーナー過程とすると、これは Definition 3.1-1 の形である。$\sigma$ が定数なら加法的、$\sigma(u) = u$ のような関数なら乗法的である)

- **2. 標準的な仮定とその帰結**
  - Definition 3.1-2 (標準仮定：$A$ が自己共役で、$H$ の正規直交基底 $(e_k)$ と、$0 < \mu_1 \le \mu_2 \le \cdots$、$\mu_k \to \infty$ により、次を満たすとき、$A$ は標準仮定を満たすという。 $Ae_k = -\mu_k e_k$ このとき、$S(t)e_k = e^{-\mu_kt}e_k$ で、$\alpha \ge 0$ について、分数冪を $(-A)^\alpha e_k = \mu_k^\alpha e_k$、定義域を $\displaystyle D((-A)^\alpha) = \Bigl\{x : \displaystyle\sum_k\mu_k^{2\alpha}\langle x, e_k \rangle^2 < \infty\Bigr\}$ で定める)
  - Example 3.1-3 (ディリクレ・ラプラシアン：$H = L^2(0, \pi)$、$A = \dfrac{d^2}{dx^2}$（ディリクレ条件）では、$e_k = \sqrt{2/\pi}\,\sin kx$、$\mu_k = k^2$ である。$D((-A)^{1/2}) = H_0^1(0, \pi)$、$D(A) = H^2 \cap H^1_0$ である。一般に、$D((-A)^\alpha)$ は、$\alpha$ が大きいほど滑らかな関数の空間である。立方体 $(0, \pi)^d$ 上のディリクレ・ラプラシアンでは、$\displaystyle e_n(x) = \displaystyle\prod_i\sqrt{2/\pi}\,\sin n_ix_i$、$\mu_n = |n|^2$（$n \in \mathbb{N}^d$）である)
  - Proposition 3.1-1 (半群の評価：標準仮定のもとで、次が成り立つ。 (1) $\alpha > 0$、$t > 0$ について、$\|(-A)^\alpha S(t)\| \le \Bigl(\dfrac{\alpha}{et}\Bigr)^\alpha$ である。 (2) $0 \le \alpha \le 1$、$t \ge 0$ について、$\|(S(t) - I)(-A)^{-\alpha}\| \le t^\alpha$ である)
  - Proof ((1) $\displaystyle \|(-A)^\alpha S(t)\| = \displaystyle\sup_k\mu_k^\alpha e^{-\mu_kt} \le \sup_{x > 0}x^\alpha e^{-xt}$ である)
  - Example 3.1-4 (数値で確かめる：ディリクレ・ラプラシアン（$\mu_k = k^2$）で、$t = 0.1$、$\alpha = 1/2$ とする。$\displaystyle \|(-A)^{1/2}S(t)\| = \displaystyle\max_k ke^{-0.1k^2}$ は、$k = 2$ で最大値 $2e^{-0.4} = 1.3406$ をとる。(1) の上界は $\Bigl(\dfrac{1}{2e \times 0.1}\Bigr)^{1/2} = 1.3562$ で、上から抑えている。ヒルベルト＝シュミットノルムは、$\displaystyle \|S(0.1)\|_{HS}^2 = \displaystyle\sum_ke^{-0.2k^2} = 1.4817$ である。$\displaystyle\sum_{k \ge 1}e^{-ak^2} \le \int_0^\infty e^{-ax^2}\, dx = \dfrac{1}{2}\sqrt{\pi/a}$ なので、一般に $\|S(t)\|_{HS}^2 \le \dfrac{1}{2}\sqrt{\pi/(2t)}$ で、$t = 0.1$ では上界は $1.9817$ である。$t \to 0$ での増加は、$t^{-1/2}$ の程度である)

- **3. 白色雑音が意味をもつ次元**
  - Proposition 3.1-2 (白色雑音の許容次元：$D = (0, \pi)^d$ 上のディリクレ・ラプラシアン $A$ と、円柱ウィーナー過程 $W$（$Q = I$）に対し、確率コンボリューション $\displaystyle W_A(t) = \displaystyle\int_0^tS(t - s)\, dW(s)$ について、$E\|W_A(t)\|^2 < \infty$（$t > 0$）となるための必要十分条件は、$d = 1$ である)
  - Proof (Example 2.4-1 の計算により、$\displaystyle E\|W_A(t)\|^2 = \displaystyle\sum_{n \in \mathbb{N}^d}\frac{1 - e^{-2|n|^2t}}{2|n|^2}$ である)
  - Example 3.1-5 (2 次元での発散：$d = 2$ で、$|n| \le R$ の範囲の部分和 $\displaystyle\sum_{n_1, n_2 \ge 1,\ |n| \le R}\frac{1}{n_1^2 + n_2^2}$ を数値で求めると、$R = 10,\ 100,\ 1000$ で、それぞれ $2.720,\ 6.245,\ 9.853$ である。$R$ が 10 倍になるごとに、約 $3.6$ ずつ増えている（$\dfrac{\pi}{2}\ln 10 \approx 3.62$）。つまり、部分和は $R$ の対数のように発散する。$d = 1$ なら、和は $\pi^2/6 \approx 1.645$ に収束する)
  - Remark (方程式の各項の意味と半群への要請：Definition 3.1-1 の方程式は、形式的な記述です。$X(t)$ が $D(A)$ に入る保証はなく、$B(X(t))\,dW(t)$ も、確率積分として意味づける必要があります)

### §3.2 マイルド解の定義
**内容:** 確率コンボリューションを用いた変分定数法による定義、決定論的マイルド解との対比

- **1. マイルド解の定義**
  - Definition 3.2-1 (マイルド解：予測可能な $H$ 値の過程 $X = (X(t))_{t \in [0, T]}$ が、次を満たすとき、Definition 3.1-1 の方程式のマイルド解（mild solution）という。 $\displaystyle\sup_{t \le T}E\|X(t)\|^2 < \infty$ で、積分 $\displaystyle E\displaystyle\int_0^t\|S(t - s)B(X(s))\|_{L_2^0}^2\, ds < \infty$ が各 $t$ で成り立つ。；すべての $t \in [0, T]$ について、ほとんど確実に、次が成り立つ。； $X(t) = S(t)\xi + \int_0^tS(t - s)F(X(s))\, ds \quad + \int_0^tS(t - s)B(X(s))\, dW(s)$)
  - Example 3.2-1 (有限次元のオルンシュタイン＝ウーレンベック過程：$H = U = \mathbb{R}$、$A = -a$、$F = 0$、$B = \sigma$ の場合、マイルド解は $\displaystyle X(t) = e^{-at}\xi + \sigma\displaystyle\int_0^te^{-a(t-s)}\, dW(s)$ である。伊藤の積の公式（4-19 確率過程論の Corollary 4.2-1）により、$d(e^{at}X(t)) = \sigma e^{at}\,dW$ なので、これは $dX = -aX\,dt + \sigma\,dW$ の解でもある。 $a = \sigma = 1$、$\xi = 1$ のとき、$X(1)$ は、平均 $e^{-1} \approx 0.3679$、分散 $\dfrac{1 - e^{-2}}{2} \approx 0.4323$ の正規分布に従う)
  - Proposition 3.2-1 (加法的ノイズの線形方程式：$F = 0$、$B = \Phi$（定数の作用素）、$\xi \in H$（確定した値）とし、$\displaystyle\int_0^T\|S(r)\Phi\|_{L_2^0}^2\, dr < \infty$ とする。このとき、マイルド解は一意に存在して、次の形である。 $X(t) = S(t)\xi + W_A(t), \qquad X(t) \sim N(S(t)\xi, Q_t)$ ここで、$W_A$ は確率コンボリューション、$\displaystyle Q_t = \displaystyle\int_0^tS(r)\Phi Q\Phi^*S(r)^*\, dr$ である)
  - Proof (Definition 3.2-1 の右辺は、$X$ を含まないので、$X(t) = S(t)\xi + W_A(t)$ が直接の定義である。一意性は、右辺が $X$ から独立に決まることによる)
  - Example 3.2-2 (白色雑音で駆動される熱方程式：$H = U = L^2(0, \pi)$、$A = \dfrac{\partial^2}{\partial x^2}$、$\Phi = I$、$\xi = 0$ とすると、$X(t) = W_A(t)$ で、$X(t)$ の第 $k$ 成分 $x_k(t) = \langle X(t), e_k \rangle$ は、独立なオルンシュタイン＝ウーレンベック過程で、次を満たす。 $dx_k = -k^2x_k\, dt + d\beta_k, \operatorname{Var}x_k(t) = \frac{1 - e^{-2k^2t}}{2k^2}$ 低い周波数ほど、ゆっくりと平衡に近づく。例えば、$k = 1, 2, 3$ の定常分散は、$1/2,\ 1/8,\ 1/18 \approx 0.0556$ で、緩和の時間は $1/(2k^2)$ である。全分散は、定常状態で $\displaystyle\sum_k\frac{1}{2k^2} = \frac{\pi^2}{12} \approx 0.8225$ である（Example 2.4-1）)

- **2. 定常分布への収束**
  - Theorem 3.2-1 (定常ガウス分布への収束：$A$ が標準仮定（Definition 3.1-2）を満たし、$\Phi = I$、$Q e_k = q_ke_k$（$q_k \ge 0$）、$\displaystyle\sum_k\frac{q_k}{\mu_k} < \infty$ とする。このとき、任意の $\xi \in H$ に対し、$X(t) = S(t)\xi + W_A(t)$ は、$t \to \infty$ で、次のガウス測度に弱収束する。 $\mu_\infty = N\bigl(0, Q_\infty\bigr), \qquad Q_\infty e_k = \frac{q_k}{2\mu_k}\,e_k$ 特に、$\mu_\infty$ は、$Q_\infty = \dfrac{1}{2}(-A)^{-1}Q$ をもつ)
  - Proof ($Q_t e_k = q_k\dfrac{1 - e^{-2\mu_kt}}{2\mu_k}e_k$ で、$\displaystyle \mathrm{Tr}\,Q_\infty = \displaystyle\sum_k\frac{q_k}{2\mu_k} < \infty$ なので、$Q_\infty \in L_1^+(H)$ である)
  - Example 3.2-3 (定常な場のなす構造：Example 3.2-2 では、$q_k = 1$、$\mu_k = k^2$ で、$\mu_\infty = N(0, \frac{1}{2}(-A)^{-1})$ である。$(-A)^{-1}$ は、区間 $(0, \pi)$ のグリーン関数 $G(x, y) = \dfrac{\min(x, y)(\pi - \max(x, y))}{\pi}$ を核とする作用素なので、$\mu_\infty$ に従う場 $u(x)$ は、共分散 $\dfrac{1}{2}G(x, y)$ をもつ。つまり、$\sqrt{2}\,u$ が、区間 $(0, \pi)$ 上のブラウン橋である。中点での分散は $\dfrac{1}{2}\cdot\dfrac{\pi}{4} = \dfrac{\pi}{8} \approx 0.3927$ である。これは、$x = \pi/2$ で、モードの展開 $\displaystyle\sum_k\frac{1}{2k^2}\cdot\frac{2}{\pi}\sin^2\frac{k\pi}{2} = \frac{1}{\pi}\sum_{k \text{ 奇数}}\frac{1}{k^2} = \frac{1}{\pi}\cdot\frac{\pi^2}{8} = \frac{\pi}{8}$ からも確かめられる)
  - Remark (決定論的なマイルド解との対比：ノイズがない場合、$u' = Au + f(t)$ の解は、$\displaystyle u(t) = S(t)u_0 + \displaystyle\int_0^tS(t - s)f(s)\, ds$ と書けました（4-1 関数解析の Definition 12.4-2 の抽象コーシー問題）)

### §3.3 弱解と強解の定義
**内容:** 試験関数に対する積分等式としての弱解、強解の定義、強解が要求する正則性の高さ

- **1. 弱解**
  - Definition 3.3-1 (弱解：予測可能な $H$ 値の過程 $X$ が、$\displaystyle\sup_{t \le T}E\|X(t)\|^2 < \infty$ を満たし、すべての $h \in D(A^*)$ について、すべての $t \in [0, T]$ で、ほとんど確実に次が成り立つとき、$X$ を方程式の弱解（weak solution）という。 $\langle X(t), h \rangle = \langle \xi, h \rangle + \int_0^t\bigl(\langle X(s), A^*h \rangle + \langle F(X(s)), h \rangle\bigr)ds \quad + \sum_{k=1}^\infty\int_0^t\langle B(X(s))g_k, h \rangle\, d\beta_k(s)$ ここで、$g_k$ は $U_0$ の正規直交基底、$\beta_k$ は対応するブラウン運動である)
  - Example 3.3-1 (熱方程式の弱解：$H = U = L^2(0, \pi)$、$A = \dfrac{\partial^2}{\partial x^2}$（ディリクレ条件）、$F = 0$、$B = I$（白色雑音）、$\xi = 0$ とする。$A$ は自己共役で、$A^*h = Ah$ である。試験関数 $h = e_k$（$A^*e_k = -k^2e_k$）をとると、弱解の条件は、$x_k = \langle X, e_k \rangle$ について次になる。 $x_k(t) = -k^2\int_0^tx_k(s)\, ds + \beta_k(t)$ これは、$dx_k = -k^2x_k\,dt + d\beta_k$、つまりオルンシュタイン＝ウーレンベック過程の方程式で、解は $\displaystyle x_k(t) = \displaystyle\int_0^te^{-k^2(t-s)}\, d\beta_k(s)$ である。これは、Example 3.2-2 のマイルド解の成分に一致する)
  - Definition 3.3-2 (強解：$H$ 値で予測可能な過程 $X$ が、ほとんど確実に $X(t) \in D(A)$ がほとんどすべての $t$ で成り立ち、$\displaystyle\int_0^T\|AX(t)\|\, dt < \infty$ を満たし、すべての $t \in [0, T]$ で、ほとんど確実に次が $H$ の等式として成り立つとき、$X$ を強解（strong solution）という。 $X(t) = \xi + \int_0^t\bigl(AX(s) + F(X(s))\bigr)ds \quad + \int_0^tB(X(s))\, dW(s)$)
  - Example 3.3-2 (有限次元では 3 つの概念が一致する：$H = \mathbb{R}^d$ では、$D(A) = H$、$D(A^*) = H$ なので、$X(t) \in D(A)$ の条件は常に成り立つ。強解は、確率微分方程式の通常の（強）解で、弱解の条件は、$h = e_i$ とおけば強解の成分表示と同じになる。したがって、有限次元では、強解、弱解、マイルド解（§3.4）が、すべて一致する)
  - Proposition 3.3-1 (強解は弱解：$X$ が強解ならば、$X$ は弱解である)
  - Proof (強解の等式の両辺と $h \in D(A^*)$ の内積をとる。$X(s) \in D(A)$ のとき、$\langle AX(s), h \rangle = \langle X(s), A^*h \rangle$ である)

- **2. 強解の存在しない例**
  - Example 3.3-3 (白色雑音の強解は存在しない：Example 3.2-2 の解 $X(t) = W_A(t)$（白色雑音）について、$X(t) \in D((-A)^\sigma)$ となるための条件を調べる。$D((-A)^\sigma)$ のノルムの 2 乗の期待値は、次で与えられる。 $E\|(-A)^\sigma X(t)\|^2 = \sum_kk^{4\sigma}\,\frac{1 - e^{-2k^2t}}{2k^2}$ $t > 0$ を固定すると、この和は、$k$ が大きいところで $\dfrac{1}{2}k^{4\sigma - 2}$ に比例するので、有限であるための必要十分条件は $4\sigma - 2 < -1$、つまり $\sigma < 1/4$ である。$D(A) = D((-A)^1)$ は $\sigma = 1$ で、$E\|AX(t)\|^2 = \infty$ となり、$X(t) \notin D(A)$ である（ほとんど確実に）。したがって、強解は存在しない)
  - Example 3.3-4 (ノイズの減衰と解の正則性：$q_k = k^{-a}$（$a \ge 0$）とする。$X(t) \in D((-A)^\sigma)$ の条件は、$\displaystyle\sum_kk^{4\sigma - 2 - a} < \infty$、つまり $\sigma < \dfrac{1 + a}{4}$ である。$a = 0, 1, 2, 3, 4$ で、臨界の $\sigma$ は、$0.25,\ 0.5,\ 0.75,\ 1,\ 1.25$ である。 $D(A)$（$\sigma = 1$）に入るためには、$\sigma = 1 < (1 + a)/4$、つまり $a > 3$ が必要である。$a = 3$ では、$\displaystyle\sum_k\frac{1}{k}$ が現れて発散し、$D(A)$ に入らない。$a = 4$ なら、定常状態で $\displaystyle E\|AX\|^2 = \displaystyle\sum_k\frac{k^{-4}\cdot k^4}{2k^2} = \frac{\pi^2}{12} \approx 0.8225$ で有限である)
  - Remark (3 つの解の概念の役割分担：強解は、方程式が $H$ の等式として成り立つ、最も強い概念ですが、$X(t) \in D(A)$ を要求するので、粗いノイズでは存在しません。弱解は、$A$ を試験関数 $h \in D(A^*)$ に移すことで、この要求を落とします)

### §3.4 解の概念の同値性条件
**内容:** マイルド解・弱解・強解の間の包含関係と同値となる十分条件の整理

- **1. 確率的フビニの定理**
  - Lemma 3.4-1 (確率的フビニの定理：$\Phi : [0, T]^2 \times \Omega \to L_2^0$ が可測で、各 $s$ について $r \mapsto \Phi(s, r)$ が予測可能であり、次を満たすとする。 $\int_0^T\left(\int_0^TE\|\Phi(s, r)\|_{L_2^0}^2\, dr\right)^{1/2}ds < \infty$ このとき、次が成り立つ。 $\int_0^T\left(\int_0^T\Phi(s, r)\, dW(r)\right)ds = \int_0^T\left(\int_0^T\Phi(s, r)\, ds\right)dW(r)$)
  - Proof (証明の概略を述べる。$\Phi$ が単関数（有限個の $s$ の区間と $r$ の区間の直積の上で、有界な確率変数 $\times$ 定数作用素の形）のときは、確率積分の定義から、両辺が一致する。一般の $\Phi$ は、条件の積分ノルムで単関数で近似できる)

- **2. マイルド解から弱解へ**
  - Theorem 3.4-1 (マイルド解は弱解：$F$、$B$ が、Definition 3.2-1 の可積分条件に加えて、$\displaystyle\int_0^T\bigl(E\|F(X(s))\|\bigr)ds < \infty$ を満たし、$X$ がマイルド解であるとする。このとき、$X$ は弱解である)
  - Proof ($h \in D(A^*)$ を固定する。マイルド解の公式と $h$ の内積をとる)

- **3. 弱解からマイルド解へ**
  - Theorem 3.4-2 (弱解はマイルド解：$X$ が弱解であるとする。このとき、$X$ はマイルド解である)
  - Proof ($t$ を固定し、$g \in D(A^*)$ とする。$s \in [0, t]$ に対して、時間に依存する試験関数 $h(s) = S^*(t - s)g$ を使う。$h(s) \in D(A^*)$ で、$\dfrac{d}{ds}h(s) = -A^*S^*(t - s)g$ である)

- **4. マイルド解から強解へ**
  - Theorem 3.4-3 (マイルド解の正則性と強解：$X$ がマイルド解で、ほとんど確実に、ほとんどすべての $t$ で $X(t) \in D(A)$ であり、$\displaystyle\int_0^T\|AX(t)\|\, dt < \infty$ が成り立つとする。このとき、$X$ は強解である)
  - Proof (Theorem 3.4-1 により、$X$ は弱解で、すべての $h \in D(A^*)$ について、弱解の等式が成り立つ)
  - Example 3.4-1 (ノイズの減衰と強解：$H = L^2(0, \pi)$、$A = \dfrac{\partial^2}{\partial x^2}$、$\xi = 0$、$F = 0$、$B = \Phi$（$\Phi e_k = \sqrt{q_k}\,e_k$）、$q_k = k^{-4}$ とする。Example 3.3-4 より、$a = 4 > 3$ なので、$X(t) \in D(A)$ である。定常状態の分散は $\displaystyle E\|AX\|^2 = \displaystyle\sum_k\frac{q_kk^4}{2k^2} = \sum_k\frac{1}{2k^2} = \frac{\pi^2}{12} \approx 0.8225$ で、有限である。したがって、Theorem 3.4-3 により、マイルド解は強解でもある。 $q_k = k^{-3}$ では、同じ和が $\displaystyle\sum_k\frac{1}{2k}$ で発散し、$X(t) \notin D(A)$ となり、強解は存在しない。この場合でも、マイルド解は（したがって弱解は）存在する)
  - Remark (マイルド解を基準にする理由：3 つの解の概念は、有限次元では同値でしたが、無限次元では、強解、弱解、マイルド解の順に、扱える方程式が広がります。マイルド解は、半群の公式という計算できる形をもち、非線形項の評価にも向いているので、第 4 章以降は、マイルド解を中心に扱います)

---

## Chapter 4: 放物型SPDEの解の存在と正則性
**テーマ:** 確率熱方程式を中心とした加法的・乗法的ノイズの解析、時空間ヘルダー正則性

### §4.1 加法的ノイズの確率熱方程式
**内容:** マイルド解の構成、空間内での存在と一意性の証明

- **1. 方程式と解の表示**
  - Definition 4.1-1 (加法的ノイズの熱方程式：$H = L^2(0, \pi)$、$e_k(x) = \sqrt{2/\pi}\,\sin kx$、$A = \dfrac{\partial^2}{\partial x^2}$（ディリクレ条件）、$Ae_k = -k^2e_k$ とする。$Q$ を $Qe_k = q_ke_k$（$q_k \ge 0$）で定まる作用素とし、$W$ を $Q$-ウィーナー過程とする。次の方程式を加法的ノイズの熱方程式（stochastic heat equation with additive noise）という。 $dX(t) = AX(t)\,dt + dW(t), \qquad X(0) = 0$ 形式的には、$\dfrac{\partial u}{\partial t} = \dfrac{\partial^2u}{\partial x^2} + \dot{W}$ に対応する。$q_k = 1$ のときは、時空白色雑音で駆動される熱方程式である（Example 3.1-2）)
  - Example 4.1-1 (係数の列と解の成分：$q_k = 1$（白色雑音）のとき、$x_k(t) = \langle X(t), e_k \rangle$ は、Example 3.3-1 のとおり、$\displaystyle x_k(t) = \displaystyle\int_0^te^{-k^2(t-s)}\, d\beta_k(s)$ で、平均 $0$、分散 $\dfrac{1 - e^{-2k^2t}}{2k^2}$ の正規分布に従い、$k$ について互いに独立である。$t = 0.1$ のとき、$k = 1, 2, 3$ の分散は、$0.0906,\ 0.0688,\ 0.0464$ である)
  - Proposition 4.1-1 (マイルド解の存在条件：加法的ノイズの熱方程式のマイルド解 $\displaystyle X(t) = W_A(t) = \displaystyle\int_0^te^{(t-s)A}\, dW(s)$ が $H$ 値の過程として存在するための必要十分条件は、次である。 $\sum_{k=1}^\infty\frac{q_k}{k^2} < \infty$)
  - Proof (Theorem 2.4-1 の条件は、$\displaystyle\int_0^T\|S(r)Q^{1/2}\|_{HS}^2\, dr < \infty$ であった)
  - Example 4.1-2 (白色雑音の場合：$q_k = 1$ のとき、$\displaystyle\sum_k\frac{1}{k^2} = \frac{\pi^2}{6} < \infty$ なので、条件を満たす。これは、1 次元では、白色雑音で駆動される熱方程式のマイルド解が $L^2(0, \pi)$ 値の過程として存在することを意味する（Proposition 3.1-2 の $d = 1$）)

- **2. 各点での分散**
  - Proposition 4.1-2 (各点での分散：$q_k = 1$ のとき、各 $t > 0$、$x \in (0, \pi)$ について、次が成り立つ。 $E|X(t, x)|^2 = \sum_{k=1}^\infty\frac{2}{\pi}\sin^2(kx)\,\frac{1 - e^{-2k^2t}}{2k^2}$ この値は有限で、$t$ について単調に増加し、$t \to \infty$ で、定常分散 $\displaystyle\sum_k\frac{1}{\pi k^2}\sin^2(kx)$ に収束する)
  - Proof ($\displaystyle X(t, x) = \displaystyle\sum_kx_k(t)e_k(x)$ で、$x_k$ は独立な正規確率変数なので、分散は成分の分散の和である。$e_k(x)^2 = \dfrac{2}{\pi}\sin^2kx$ と、Example 4.1-1 の分散を代入すると、式が得られる)
  - Example 4.1-3 (中点での分散：$x = \pi/2$ のとき、$\sin^2(k\pi/2)$ は $k$ が奇数のとき $1$、偶数のとき $0$ である。$t = 0.01,\ 0.1,\ 1$ のとき、分散は、それぞれ約 $0.0399,\ 0.1261,\ 0.3496$ で、定常値は $\displaystyle \dfrac{1}{\pi}\displaystyle\sum_{k\text{ 奇}}\frac{1}{k^2} = \dfrac{1}{\pi}\cdot\frac{\pi^2}{8} = \dfrac{\pi}{8} \approx 0.3927$ である)
  - Remark (熱核と分散の関係：区間 $(0, \pi)$ を、全空間 $\mathbb{R}$ に置き換えると、白色雑音の熱方程式の解の分散は、熱核 $p_s(x) = \dfrac{1}{\sqrt{4\pi s}}e^{-x^2/(4s)}$ の $L^2$ ノルムの 2 乗の時間積分で、$\displaystyle\int_0^t\int p_s(x)^2\,dx\,ds = \int_0^t\frac{1}{\sqrt{8\pi s}}\,ds = \sqrt{\frac{t}{2\pi}}$ になります)

### §4.2 リプシッツ係数の場合の大域解
**内容:** バナッハの不動点定理によるマイルド解の存在定理、グロンウォールの補題の確率版

- **1. 仮定と主定理**
  - Definition 4.2-1 (リプシッツ条件：方程式 $dX = (AX + F(X))\,dt + B(X)\,dW$ について、次の条件をリプシッツ条件（Lipschitz condition）という。ある $L > 0$ と $\ell \in L^2(0, T)$ が存在して、すべての $x, y \in H$、$t \in (0, T]$ について、次が成り立つ。 $\|F(x) - F(y)\| \le L\|x - y\|, \|F(x)\| \le L(1 + \|x\|)$ $\|S(t)(B(x) - B(y))\|_{L_2^0} \le \ell(t)\|x - y\|, \|S(t)B(x)\|_{L_2^0} \le \ell(t)(1 + \|x\|)$)

- **2. 具体例と補足**
  - Example 4.2-1 (熱方程式の条件の確認：$H = L^2(0, \pi)$、$A = \dfrac{\partial^2}{\partial x^2}$（ディリクレ条件）、$Q = I$ とする。$F(x) = \sin x$（各点ごとに $\sin$ をとる作用素）は、$|\sin a - \sin b| \le |a - b|$ から、$L = 1$ のリプシッツ条件を満たす。$B(x) = \langle x, e_1 \rangle I$（恒等作用素の、$\langle x, e_1 \rangle$ 倍）は、$S(t)(B(x) - B(y)) = \langle x - y, e_1 \rangle S(t)$ なので、$\|S(t)(B(x) - B(y))\|_{L_2^0} \le \|S(t)\|_{HS}\|x - y\|$ となり、$\displaystyle \ell(t) = \|S(t)\|_{HS} = \left(\displaystyle\sum_ke^{-2k^2t}\right)^{1/2}$ である。$\ell^2$ の積分 $\displaystyle\int_0^\infty\ell(t)^2e^{-2\lambda t}\, dt = \sum_k\frac{1}{2k^2 + 2\lambda}$ が有限なので、$\ell \in L^2$ である)
  - Theorem 4.2-1 (リプシッツ係数のマイルド解：Definition 4.2-1 の条件を仮定する。このとき、任意の $\xi \in L^2(\Omega, \mathcal{F}_0; H)$ に対して、方程式のマイルド解 $X$ が、$\displaystyle\sup_{t \le T}E\|X(t)\|^2 < \infty$ を満たす予測可能な過程として、一意に存在する)
  - Proof (予測可能な $H$ 値過程の空間 $\mathcal{X}$ に、$\displaystyle \|X\|_\lambda = \displaystyle\sup_{t \le T}e^{-\lambda t}\bigl(E\|X(t)\|^2\bigr)^{1/2}$ というノルムを入れる)
  - Example 4.2-2 (縮小の定数の数値：Example 4.2-1 の方程式 $dX = (AX + \sin X)\,dt + \langle X, e_1 \rangle\, dW$ で、$M' = 1$、$L = 1$ とする。縮小の係数は、$\displaystyle \dfrac{1}{\lambda} + \left(\displaystyle\sum_k\frac{1}{2k^2 + 2\lambda}\right)^{1/2}$ である。 $\lambda = 1,\ 2,\ 5,\ 10,\ 20$ のとき、この係数は、約 $1.734,\ 1.156,\ 0.749,\ 0.573,\ 0.454$ である。$\lambda = 5$ ですでに $1$ 未満で、縮小写像になる。したがって、方程式の解が、任意の $T$ で一意に存在する)
  - Proposition 4.2-1 (二乗モーメントの評価：Theorem 4.2-1 の解 $X$ について、$T$、$M$、$\omega$、$L$、$\ell$ だけで決まる定数 $C$ が存在して、次が成り立つ。 $\sup_{t \le T}E\|X(t)\|^2 \le C\,(1 + E\|\xi\|^2)$)
  - Proof (マイルド解の公式から、$\displaystyle \bigl(E\|X(t)\|^2\bigr)^{1/2} \le M'\bigl(E\|\xi\|^2\bigr)^{1/2} + M'L\displaystyle\int_0^t\bigl(1 + (E\|X(s)\|^2)^{1/2}\bigr)ds + \left(\displaystyle\int_0^t\ell(t - s)^2\bigl(1 + (E\|X(s)\|^2)^{1/2}\bigr)^2ds\right)^{1/2}$ が得られる)
  - Remark (解の存在時間と大域性：リプシッツ条件が、全空間で成り立つときは、Theorem 4.2-1 のとおり、任意の $T$ で解が存在します。係数が、リプシッツ条件を局所的にしか満たさないときは、解が有限時間で爆発する可能性があり、この場合は、局所解と、爆発時刻を考える必要があります)

### §4.3 時空間ヘルダー正則性
**内容:** コルモゴロフの連続性定理の無限次元版、解の経路のヘルダー指数の評価

- **1. ヘルダー連続性とコルモゴロフの定理**
  - Definition 4.3-1 (ヘルダー連続：集合 $K \subset \mathbb{R}^m$ 上の関数 $f$ が、$0 < \alpha \le 1$ について$\alpha$ 次ヘルダー連続（Hölder continuous）であるとは、ある定数 $C$ が存在して、すべての $z, w \in K$ について、次が成り立つことをいう。 $|f(z) - f(w)| \le C|z - w|^\alpha$ $C$ の最小値を、$f$ の $\alpha$ 次ヘルダー半ノルムという。$\alpha = 1$ はリプシッツ連続である)
  - Example 4.3-1 (ヘルダー連続な関数：$f(z) = \sqrt{|z|}$ は、$[-1, 1]$ 上で $1/2$ 次ヘルダー連続である。実際、$|\sqrt{|z|} - \sqrt{|w|}| \le \sqrt{|z - w|}$ が成り立つ。$z = 0$、$w = 0.01$ では、左辺 $0.1$、右辺 $0.1$ で、等号が成り立つ。この関数は、$0$ で微分可能でないので、$1$ 次（リプシッツ）ではない)
  - Theorem 4.3-1 (コルモゴロフの連続性定理：$K = [0, 1]^m$ 上の実数値確率場 $Y$ が、ある $p > 0$、$\gamma > 0$、$C > 0$ について、次を満たすとする。 $E|Y(z) - Y(w)|^p \le C|z - w|^{m + \gamma}$ このとき、$Y$ の連続な修正が存在し、任意の $\alpha \in (0, \gamma/p)$ について、$\alpha$ 次ヘルダー連続である)
  - Proof (証明の概略を述べる。$m$ 次元の 2 進格子 $D_n = \{(j_1, \ldots, j_m)2^{-n}\}$ をとる)
  - Example 4.3-2 (ブラウン運動の修正：ブラウン運動 $B$ では、$E|B(t) - B(s)|^p = c_p|t - s|^{p/2}$（$c_p$ は標準正規分布の $p$ 次絶対モーメント）である。$m = 1$ で、$m + \gamma = p/2$ より $\gamma = p/2 - 1$。したがって、指数は $\alpha < \gamma/p = \dfrac{1}{2} - \dfrac{1}{p}$ で、$p$ を大きくすると、任意の $\alpha < 1/2$ に近づく。これは、ブラウン運動の経路が、$1/2$ 次未満でヘルダー連続であるという、確率過程論の結果に一致する)

- **2. ガウス確率場の高次モーメント**
  - Proposition 4.3-1 (ガウス変数の $p$ 次モーメント：$Z$ が平均 $0$、分散 $\sigma^2$ の正規確率変数のとき、$p > 0$ について、次が成り立つ。 $E|Z|^p = c_p\,\sigma^p, \qquad c_p = \frac{2^{p/2}\,\Gamma\!\left(\frac{p + 1}{2}\right)}{\sqrt{\pi}}$)
  - Proof ($Z = \sigma N$（$N$ は標準正規）とおくと、$E|Z|^p = \sigma^pE|N|^p$ である)
  - Example 4.3-3 (モーメントの値：$p = 2$ のとき $c_2 = \dfrac{2\,\Gamma(3/2)}{\sqrt{\pi}} = \dfrac{2\cdot\sqrt{\pi}/2}{\sqrt{\pi}} = 1$（分散そのもの）。$p = 4$ のとき $c_4 = \dfrac{4\,\Gamma(5/2)}{\sqrt{\pi}} = \dfrac{4\cdot3\sqrt{\pi}/4}{\sqrt{\pi}} = 3$。$p = 6$ のとき $c_6 = 15$ である)

- **3. 熱方程式の増分の評価**
  - Proposition 4.3-2 (増分の分散の評価：$q_k = 1$ の熱方程式の解 $X(t, x)$ について、定数 $C$ が存在して、$0 \le s \le t \le T$、$x, y \in [0, \pi]$ に対して、次が成り立つ。 $E|X(t, x) - X(s, x)|^2 \le C|t - s|^{1/2}, E|X(t, x) - X(t, y)|^2 \le C|x - y|$)
  - Proof (時間の増分は、$h = t - s$ として、$\displaystyle \dfrac{2}{\pi}\displaystyle\sum_k\sin^2(kx)\left[\frac{(1 - e^{-k^2h})^2(1 - e^{-2k^2s})}{2k^2} + \frac{1 - e^{-2k^2h}}{2k^2}\right]$ に等しい)
  - Example 4.3-4 (増分の数値：$t = 1$ で、時間の増分 $E|X(t + h, \pi/2) - X(t, \pi/2)|^2$ は、$h = 0.1,\ 0.01,\ 0.001$ のとき、約 $0.1780,\ 0.0564,\ 0.01784$ で、$\sqrt{h}$ で割ると $0.5629,\ 0.5641,\ 0.5640$ と、$1/\sqrt{\pi} \approx 0.5642$ に近づく。空間の増分 $E|X(1, x + d) - X(1, x)|^2$（$x = 1$）は、$d = 0.1,\ 0.01,\ 0.001$ のとき、約 $0.0483,\ 0.00498,\ 0.000495$ で、$d$ で割ると、$0.483,\ 0.498,\ 0.495$ と、$1/2$ に近い。このように、時間は $\sqrt{h}$、空間は $d$ に比例して増え、評価の指数が最良であることがわかる)
  - Theorem 4.3-2 (熱方程式の解の正則性：白色雑音（$q_k = 1$）の加法的ノイズの熱方程式の解 $X$ は、次の修正をもつ。 $[0, T] \times [0, \pi]$ 上で連続で、任意の $\alpha < 1/4$ について、$\alpha$ 次ヘルダー連続である。；各 $t$ について、$x \mapsto X(t, x)$ は、任意の $\beta < 1/2$ について、$\beta$ 次ヘルダー連続である。；各 $x$ について、$t \mapsto X(t, x)$ は、任意の $\alpha < 1/4$ について、$\alpha$ 次ヘルダー連続である)
  - Proof (Proposition 4.3-2 と Proposition 4.3-1 から、$E|X(t, x) - X(s, y)|^p \le c_p\bigl(C(|t - s|^{1/2} + |x - y|)\bigr)^{p/2}$ が得られる（時間と空間の増分に三角不等式を使う）)
  - Remark (ノイズの減衰と正則性の関係：時間の指数 $1/4$ と空間の指数 $1/2$ は、方程式の放物型のスケール（時間 $1$ が空間 $2$ に対応する）を反映した、自然な比です。ノイズを滑らかにする（$q_k$ が速く減衰する）と、指数は増えます)

### §4.4 ウォルシュの確率積分と空間相関ノイズ
**内容:** 白色雑音と色つきノイズの区別、ウォルシュの積分核アプローチとの関係

- **1. 色つき雑音とウォルシュの積分**
  - Definition 4.4-1 (時間に白色、空間に一様なガウス雑音：$\dot{W}(t, x)$（$t \ge 0$、$x \in \mathbb{R}^d$）が、平均 $0$ のガウス雑音で、共分散が次の形であるとき、時間に白色で空間に一様な雑音という。 $E\bigl[\dot{W}(t, x)\dot{W}(s, y)\bigr] = \delta(t - s)\,f(x - y)$ ここで、$f$ は $\mathbb{R}^d$ 上の非負定符号な関数（相関関数）である。$f$ のフーリエ変換は、非負の測度 $\mu(d\xi)$（スペクトル測度、spectral measure）で、$f(x) = \displaystyle\int e^{ix\cdot\xi}\mu(d\xi)$ と書ける)
  - Example 4.4-1 (白色雑音とリース核：$f = \delta_0$（白色雑音）のとき、$\mu(d\xi) = \dfrac{d\xi}{(2\pi)^d}$（ルベーグ測度の定数倍）である。$0 < \beta < d$ について、$f(x) = |x|^{-\beta}$（リース核、Riesz kernel）のとき、$\mu(d\xi) = c_{d,\beta}|\xi|^{\beta - d}\,d\xi$ である（$c_{d,\beta}$ は $d$ と $\beta$ だけで決まる正の定数）。$\beta$ が小さいほど、相関が長距離に及び、$\beta \to d$ では、白色雑音に近づく)
  - Definition 4.4-2 (ウォルシュの確率積分：予測可能な確率場 $\Phi(s, y)$ について、$\displaystyle\int_0^t\int_{\mathbb{R}^d}\Phi(s, y)\,\dot{W}(s, y)\,dy\,ds$ を、次の等長性を満たす $L^2(\Omega)$ の元として定める（単純な被積分関数から、等長性で拡張する）。 $E\left|\int_0^t\!\!\int\Phi\,\dot{W}\right|^2 = E\int_0^t\int|\widehat{\Phi(s, \cdot)}(\xi)|^2\,\mu(d\xi)\,ds$ 確定した関数 $\Phi$ については、右辺の $E$ は不要である。これをウォルシュ積分（Walsh integral）という)
  - Example 4.4-2 (白色雑音の場合の等長性：$f = \delta_0$、$d = 1$ のとき、スペクトル測度は $\mu(d\xi) = \dfrac{d\xi}{2\pi}$ で、プランシュレルの定理（5-1 調和解析の Theorem 2.4-2）により、右辺は $\displaystyle\int_0^t\|\Phi(s, \cdot)\|_{L^2}^2\,ds$ に等しい。これは、Theorem 2.2-1 のイトー等長性と同じ形である)

- **2. ダランの条件**
  - Theorem 4.4-1 (ダランの条件：$\mathbb{R}^d$ 上の熱方程式 $\dfrac{\partial u}{\partial t} = \Delta u + \dot{W}$、$u(0) = 0$ について、マイルド解 $\displaystyle u(t, x) = \displaystyle\int_0^t\int p_{t-s}(x - y)\,\dot{W}(s, y)\,dy\,ds$ が、$L^2(\Omega)$ に値をもつための必要十分条件は、次である。 $\int_{\mathbb{R}^d}\frac{\mu(d\xi)}{1 + |\xi|^2} < \infty$ このとき、$E|u(t, x)|^2 = \displaystyle\int\frac{1 - e^{-2t|\xi|^2}}{2|\xi|^2}\,\mu(d\xi)$ である)
  - Proof (熱核 $p_r$ のフーリエ変換は、$\widehat{p_r}(\xi) = e^{-r|\xi|^2}$ である)
  - Example 4.4-3 (白色雑音の次元条件：$f = \delta_0$（$\mu = d\xi/(2\pi)^d$）のとき、動径方向の積分は、$\displaystyle\int_0^\infty\frac{r^{d-1}}{1 + r^2}\,dr$ で、$d = 1$ では有限（$= \pi/2$）、$d = 2$ では対数発散、$d \ge 3$ では発散する。したがって、白色雑音のダラン条件は、$d = 1$ のときのみ成り立つ。$d = 1$ での分散は、$\displaystyle \dfrac{1}{2\pi}\displaystyle\int_{\mathbb{R}}\frac{1 - e^{-2t\xi^2}}{2\xi^2}\,d\xi = \sqrt{\dfrac{t}{2\pi}}$ で、$t = 0.01$ では $0.0399$ で、§4.1 備考で求めた全空間の値と一致する)
  - Example 4.4-4 (リース核のダラン条件：$\mu(d\xi) = c_{d,\beta}|\xi|^{\beta - d}\,d\xi$ のとき、動径方向の積分は、$\displaystyle\int_0^\infty\frac{r^{\beta - d}}{1 + r^2}\,r^{d-1}\,dr = \int_0^\infty\frac{r^{\beta - 1}}{1 + r^2}\,dr = \frac{\pi}{2\sin(\pi\beta/2)}$（$0 < \beta < 2$）である。したがって、ダランの条件は $\beta < 2$（次元 $d$ によらない）となる。$\beta = 1$ のとき $\pi/2 \approx 1.5708$、$\beta = 0.5$ のとき $2.2214$、$\beta = 1.9$ のとき $10.04$ で、$\beta \to 2$ で発散する。$d = 2$ で、$\beta = 1$ なら、ダランの条件が成り立ち、2 次元でも解が存在する)
  - Remark (ヒルベルト空間の枠組みとの対応：区間 $(0, \pi)$ 上の熱方程式（ディリクレ条件）では、色つき雑音は、共分散作用素 $Q$ の固有値 $q_k$ で与えられ、解がヒルベルト空間 $L^2$ の値をとる条件は $\sum q_k/k^2 < \infty$ でした（Proposition 4.1-1）)

### §4.5 乗法的ノイズと局所解
**内容:** 非リプシッツ係数、爆発時刻と局所存在定理、最大解の概念

- **1. 局所リプシッツ条件と最大解**
  - Definition 4.5-1 (局所リプシッツ条件と最大解：$F$ と $B$ が局所リプシッツ条件を満たすとは、各 $R > 0$ について、$\|x\|, \|y\| \le R$ で Definition 4.2-1 の評価が、$R$ に依存する定数 $L_R$ と $\ell_R \in L^2(0, T)$ で成り立つことをいう。停止時刻 $\tau_\infty$ と、$[0, \tau_\infty)$ 上の連続な過程 $X$ の組が、最大マイルド解（maximal mild solution）であるとは、ある増大する停止時刻の列 $\tau_R \uparrow \tau_\infty$ について、各 $R$ で $X$ が、$[0, \tau_R]$ 上でマイルド解の等式を満たし、さらに、ほとんど確実に $\tau_\infty < \infty$ ならば $\displaystyle\limsup_{t \uparrow \tau_\infty}\|X(t)\| = \infty$ が成り立つことをいう。$\tau_\infty$ を爆発時刻という)
  - Example 4.5-1 (決定論的な爆発：常微分方程式 $\dot{x} = x^2$、$x(0) = 1$ の解は、$x(t) = \dfrac{1}{1 - t}$ で、$t = 1$ で爆発する。$F(x) = x^2$ は、$\{|x| \le R\}$ で、リプシッツ定数 $2R$ をもつが、全体ではリプシッツでない。$x$ が $R$ に達する時刻は $\tau_R = 1 - 1/R$ で、$R = 2,\ 10,\ 100$ のとき、$0.5,\ 0.9,\ 0.99$ である。$R \to \infty$ で $\tau_R \uparrow 1 = \tau_\infty$ となる)
  - Theorem 4.5-1 (最大解の存在と一意性：$F$ と $B$ が局所リプシッツ条件を満たし、$\xi$ が $\mathcal{F}_0$ 可測とする。このとき、最大マイルド解 $(X, \tau_\infty)$ が一意に存在する)
  - Proof (証明の概略を述べる。$\pi_R : H \to H$ を、半径 $R$ の閉球への動径射影（$\|x\| \le R$ のとき $x$、そうでないとき $Rx/\|x\|$）とする。$\pi_R$ は 1-リプシッツである)
  - Example 4.5-2 (確率的な打ち切り：$H = \mathbb{R}$、$F(x) = x^2$、$B = 0$（決定論的）の場合、Theorem 4.5-1 の構成は、Example 4.5-1 の $\tau_R = 1 - 1/R$ を与える。打ち切った方程式 $\dot{x}_R = (\pi_Rx_R)^2$ は、$|x_R| \ge R$ で $\dot{x}_R = R^2$（定数）になり、$x_R(t) = 1/(1 - t)$（$t \le \tau_R$）の後は、直線的に増加して、有限時間で爆発しない)

- **2. 乗法的ノイズ**
  - Example 4.5-3 (幾何ブラウン運動：$H = U = \mathbb{R}$、$A = a$、$F = 0$、$B(x) = bx$ とする。方程式 $dX = aX\,dt + bX\,dW$ の解は、伊藤の公式（4-19 確率過程論の Theorem 4.2-1）により、$X(t) = X(0)\exp\bigl((a - b^2/2)t + bW(t)\bigr)$ である。二乗モーメントは $E|X(t)|^2 = |X(0)|^2e^{(2a + b^2)t}$ で、$a = 0.5$、$b = 1$ のとき、$t = 0.5,\ 1$ で、$e^{1}$ 倍 $= 2.718$ と $e^{2}$ 倍 $= 7.389$ になる。加法的ノイズと異なり、ノイズが、解の大きさに比例して、分散を押し上げる)
  - Theorem 4.5-2 (大域存在の十分条件：$F$、$B$ が局所リプシッツで、ある定数 $c$ について、$\langle F(x), x \rangle \le c(1 + \|x\|^2)$、$\|B(x)\|_{L_2^0}^2 \le c(1 + \|x\|^2)$ が成り立ち、$A$ が散逸的（$\langle Ax, x \rangle \le 0$）とする。このとき、最大解は大域的で、$\tau_\infty = \infty$ である)
  - Proof (証明の概略を述べる。強解の場合に伊藤の公式（Theorem 2.3-1）を $\|X\|^2$ に適用する（マイルド解は、$A$ のヨシダ近似で、強解の列から近似する）)
  - Example 4.5-4 (散逸的な 3 次の非線形項：$H = \mathbb{R}$、$F(x) = -x^3$、$B = 1$、$A = 0$ とする。$\langle F(x), x \rangle = -x^4 \le 0$ なので、Theorem 4.5-2 により、解は大域的である。伊藤の公式で、$\dfrac{d}{dt}E|X|^2 = -2E|X|^4 + 1$ が得られる。定常状態では、これが $0$ なので、$E|X|^4 = 1/2$ である。定常密度は $\propto\exp(-x^4/2)$ で、数値積分で $E|X|^2 \approx 0.478$、$E|X|^4 = 0.5$ が確かめられる。ジェンセンの不等式から、$E|X|^2 \le \sqrt{E|X|^4} = \sqrt{0.5} \approx 0.7071$ で、数値と整合する。線形の散逸項 $F(x) = -x$（定常分散 $1/2$）よりも、わずかに小さい)
  - Remark (関数空間での非線形項：熱方程式 $du = (u_{xx} - u^3)\,dt + dW$ のように、非線形項が、関数に点ごとに作用するもの（ネミツキー作用素）は、$L^2(0, \pi)$ では定義できません（$u^3$ が $L^2$ に入らない $u$ があるため）)

### §4.6 変分的アプローチと単調性条件
**内容:** ギャルファント三つ組、単調性・強制性のもとでの変分解の存在と一意性（証明は骨子）、確率ポーラス媒質方程式への応用

- **1. ゲルファント三つ組**
  - Definition 4.6-1 (ゲルファント三つ組：$H$ をヒルベルト空間とし、$V$ を、$H$ に稠密かつ連続に埋め込まれる反射的バナッハ空間とする。$V^*$ を $V$ の双対空間とし、$H$ を自分自身の双対と同一視すると、$V \subset H \cong H^* \subset V^*$ という連続な埋め込みの列が得られる。この組をゲルファント三つ組（Gelfand triple、evolution triple）という。$V^*$ の元 $f$ と $V$ の元 $v$ の双対積 $\langle f, v \rangle$ は、$f \in H$ のとき、$H$ の内積に一致する)
  - Example 4.6-1 (ディリクレ条件の熱方程式：$H = L^2(0, \pi)$、$V = H_0^1(0, \pi)$（ノルム $\|v\|_V = \|v'\|_{L^2}$）、$V^* = H^{-1}(0, \pi)$ とする。$A(u) = u''$ とすると、$u, v \in V$ について、$\displaystyle \langle A(u), v \rangle = -\displaystyle\int_0^\pi u'v'\,dx$ である。特に、$\langle A(v), v \rangle = -\|v\|_V^2$ である。固有関数 $e_k$ について、$\|e_k\|_V^2 = k^2$ なので、$k$ が大きいほど、$V$ ノルムが $H$ ノルムより大きい)
  - Definition 4.6-2 (変分解：方程式 $dX = A(X)\,dt + B(X)\,dW$（$A : V \to V^*$、$B : V \to L_2^0(U, H)$）について、連続な $H$ 値過程 $X$ が、$X \in L^\alpha(\Omega \times [0, T]; V)$（$\alpha \ge 2$）を満たし、すべての $t$ で、次が $V^*$ の等式として成り立つとき、$X$ を変分解（variational solution）という。 $X(t) = \xi + \int_0^tA(X(s))\,ds + \int_0^tB(X(s))\,dW(s)$)
  - Example 4.6-2 (熱方程式の変分解：Example 4.6-1 の三つ組で、$A(u) = u''$、$B = \Phi$（$\Phi e_k = \sqrt{q_k}\,e_k$、$\sum q_k < \infty$）、$\xi = 0$ とする。Example 3.3-1 の解の各成分 $x_k(t)$ は、$dx_k = -k^2x_k\,dt + \sqrt{q_k}\,d\beta_k$ を満たす。$\displaystyle E\displaystyle\int_0^t\|X\|_V^2\,ds = \sum_kk^2E\int_0^tx_k^2\,ds < \infty$ は、$\sum q_k < \infty$ から従う。したがって、$X$ は、$\alpha = 2$ の変分解である)

- **2. 単調性と強制性**
  - Definition 4.6-3 (単調性・強制性の条件：$A$、$B$ が、すべての $u, v \in V$ について、次の条件を満たすとする。ある定数 $c \ge 0$、$\theta > 0$、$\alpha \ge 2$ と、$f \in L^1(0, T)$ が存在する。 (H1) 半連続性: $\lambda \mapsto \langle A(u + \lambda v), w \rangle$ が $\mathbb{R}$ 上で連続である。；(H2) 弱い単調性: $2\langle A(u) - A(v), u - v \rangle + \|B(u) - B(v)\|_{L_2^0}^2 \le c\|u - v\|_H^2$ である。；(H3) 強制性: $2\langle A(v), v \rangle + \|B(v)\|_{L_2^0}^2 \le c\|v\|_H^2 - \theta\|v\|_V^\alpha + f$ である。；(H4) 増大度: $\|A(v)\|_{V^*} \le f^{(\alpha - 1)/\alpha} + c\|v\|_V^{\alpha - 1}$ である)
  - Example 4.6-3 (熱方程式の条件の確認：Example 4.6-2 の方程式で、$A$ は線形なので、(H1) は明らか。(H2) は、$2\langle A(u - v), u - v \rangle = -2\|u - v\|_V^2 \le 0$ と、$B$ が定数なので $\|B(u) - B(v)\|^2 = 0$ から、$c = 0$ で成り立つ。(H3) は、$2\langle A(v), v \rangle + \|B\|_{L_2^0}^2 = -2\|v\|_V^2 + \sum q_k$ なので、$\alpha = 2$、$\theta = 2$、$f = \sum q_k$ で成り立つ。(H4) は、$\|A(v)\|_{V^*} = \|v\|_V$ から、$\alpha = 2$ で成り立つ)
  - Theorem 4.6-1 (変分解の存在と一意性：(H1)〜(H4) を仮定する。このとき、任意の $\xi \in L^2(\Omega, \mathcal{F}_0; H)$ について、変分解 $X$ が一意に存在し、次のエネルギー評価が成り立つ。 $E\sup_{t \le T}\|X(t)\|_H^2 + E\int_0^T\|X(t)\|_V^\alpha\,dt \le C\left(E\|\xi\|_H^2 + \int_0^Tf\,dt\right)$)
  - Proof (証明の骨子を述べる。$H$ の有限次元部分空間 $H_n$（基底は $V$ に含まれる）上で、方程式をガレルキン近似する)
  - Example 4.6-4 (熱方程式のエネルギー等式：Example 4.6-2 で、$q_k = k^{-2}$、$t = 1$ のとき、伊藤の公式から、エネルギー等式 $\displaystyle E\|X(t)\|_H^2 + 2E\displaystyle\int_0^t\|X(s)\|_V^2\,ds = t\sum_kq_k$ が成り立つ。右辺は $\displaystyle \sum_kk^{-2} = \dfrac{\pi^2}{6} \approx 1.6449$ である。左辺の第 1 項は $\displaystyle \sum_kq_k\dfrac{1 - e^{-2k^2}}{2k^2} \approx 0.4735$、第 2 項の積分は $\displaystyle E\displaystyle\int_0^1\|X\|_V^2\,ds \approx 0.5857$ で、$0.4735 + 2 \times 0.5857 = 1.6449$ と等式が確かめられる)
  - Example 4.6-5 (確率ポーラス媒質方程式：$\mathcal{O} \subset \mathbb{R}^d$ を有界領域とし、$H = H^{-1}(\mathcal{O})$、$V = L^m(\mathcal{O})$（$m \ge 2$。$V$ が $H$ に連続に埋め込まれることが必要で、$d = 1$ では任意の $m \ge 2$ で成り立つ）、$A(u) = \Delta(|u|^{m-2}u)$ とする。$H$ の内積を $\langle u, v \rangle_H = \langle (-\Delta)^{-1}u, v \rangle_{L^2}$ で定めると、$\langle A(u), u \rangle = -\|u\|_{L^m}^m$ で、$\alpha = m$ の強制性、および単調性が成り立つ。この方程式は半群の枠組みに入らないが、Theorem 4.6-1 により、変分解が存在する)
  - Remark (マイルド解と変分解の使い分け：変分解は、$A$ が非線形でも、単調ならば扱え、ノイズの係数の条件も、リプシッツ連続より弱い（単調性の形）です。一方、マイルド解は、半群の平滑化効果を使うので、非線形項が非単調（たとえば、リプシッツだが単調でない）な場合や、解の正則性を調べたい場合に有効です)

---

## Chapter 5: 特異SPDEと正則構造の理論
**テーマ:** KPZ方程式・$\Phi^4$方程式に代表される超臨界的特異SPDE、ハイラーの正則構造とグビネリらのパラコントロールド分布

### §5.1 特異SPDEとは何か
**内容:** KPZ方程式と$\Phi^4$方程式の形式、ホワイトノイズの負の正則性とヘルダー＝ベゾフ空間、ダ・プラート＝デブシュ法（2次元）、古典的解析の破綻と繰り込みの必要性

- **1. 2 つの方程式**
  - Definition 5.1-1 (KPZ 方程式と $\Phi^4$ 方程式：$\xi$ を時空白色雑音とする。次の方程式を、それぞれKPZ 方程式（カーダー＝パリージ＝チャンの方程式、Kardar–Parisi–Zhang equation）、$\Phi^4$ 方程式（動的 $\Phi^4$ モデル）という。 $\partial_th = \partial_x^2h + (\partial_xh)^2 + \xi \qquad (x \in \mathbb{T},\ d = 1)$ $\partial_tu = \Delta u - u^3 + \xi \qquad (x \in \mathbb{T}^d,\ d = 2, 3)$ ここで、$\mathbb{T}^d$ は $d$ 次元のトーラス（各辺を周期境界とする立方体）である)
  - Example 5.1-1 (方程式の物理的な意味：KPZ 方程式は、確率的に成長する界面の高さ $h(t, x)$ の方程式で、$(\partial_xh)^2$ が、傾きに依存する成長速度を表す。$\Phi^4$ 方程式は、$\Phi^4$ 場の量子論（二重井戸ポテンシャル $V(u) = u^4/4$ の格子模型）の、確率的量子化にあたる。$-u^3$ は、$V'(u)$ の符号を変えたもので、$u$ を原点に引き戻す復元力である)

- **2. 白色雑音の負の正則性**
  - Definition 5.1-2 (ヘルダー＝ベゾフ空間：$\Delta_j$（$j \ge -1$）を、リトルウッド＝ペイリー分解（5-1 調和解析の Definition 4.6-1）のブロックとする。$\Delta_j$ は、周波数が $|\xi| \sim 2^j$ の成分を取り出す作用素である。$\alpha \in \mathbb{R}$ について、分布 $f$ のノルム $\displaystyle \|f\|_{C^\alpha} = \displaystyle\sup_{j \ge -1}2^{j\alpha}\|\Delta_jf\|_{L^\infty}$ が有限であるとき、$f \in C^\alpha$（ヘルダー＝ベゾフ空間、Hölder–Besov space）という。 $\alpha \in (0, 1)$ で $\alpha \notin \mathbb{N}$ のときは、$C^\alpha$ は通常の $\alpha$ 次ヘルダー連続関数の空間に一致する。$\alpha < 0$ のときは、$f$ は関数ではなく分布である)
  - Example 5.1-2 (ヘルダー＝ベゾフ空間の例：$\mathbb{T}$ 上のディラックのデルタ $\delta_0$ のフーリエ係数は、すべて $1$ で、$\Delta_j\delta_0$ のサイズは $\|\Delta_j\delta_0\|_{L^\infty} \sim 2^j$ である。したがって、$\delta_0 \in C^{-1}$ で、$C^{-1+\epsilon}$ には属さない（$\epsilon > 0$）。一般に、$\mathbb{T}^d$ 上では、$\delta_0 \in C^{-d}$ である)
  - Proposition 5.1-1 (空間白色雑音の正則性：$\mathbb{T}^d$ 上の空間白色雑音 $\eta$ は、任意の $\epsilon > 0$ について、ほとんど確実に $C^{-d/2 - \epsilon}$ に属する。$C^{-d/2}$ には属さない)
  - Proof (証明の概略を述べる。$\Delta_j\eta(x)$ は、平均 $0$ のガウス変数で、分散は $\|\widehat{\Delta_j}\|_{\ell^2}^2 \sim 2^{jd}$（周波数 $|k| \sim 2^j$ の格子点の個数）である)
  - Example 5.1-3 (時空白色雑音の正則性の勘定：熱方程式の自然なスケールは、時間 $1$ が空間 $2$ に対応する放物型スケールで、次元は $d + 2$ である。時空白色雑音 $\xi$ は、放物型のヘルダー＝ベゾフ空間で、$C^{-(d+2)/2 - \epsilon}$ に属する。$Z = (\partial_t - \Delta)^{-1}\xi$ は、熱核の平滑化効果（シャウダー評価：$2$ 次の正則性の向上）により、$C^{2 - (d+2)/2 - \epsilon}$ に属する。 $d = 1, 2, 3$ について、$\xi$ の指数は、$-3/2,\ -2,\ -5/2$、$Z$ の指数は、$+1/2,\ 0,\ -1/2$（いずれも $-\epsilon$ を除く）である。$d = 1$ では $Z$ は連続関数、$d = 2$ ではぎりぎり関数でなく、$d = 3$ では分布である)

- **3. 積が定義できない**
  - Example 5.1-4 (KPZ 方程式の積：$d = 1$ の KPZ 方程式では、$h = Z + (\text{より滑らかな部分})$ で、$Z \in C^{1/2 - \epsilon}$ である。非線形項 $(\partial_xh)^2$ の主要部は $(\partial_xZ)^2$ で、$\partial_xZ \in C^{-1/2 - \epsilon}$ である。この積の正則性の和は $-1/2 - 1/2 - 2\epsilon = -1 - 2\epsilon < 0$ で、積が定義できない)
  - Example 5.1-5 ($\Phi^4$ 方程式の積：$d = 2$ の $\Phi^4$ 方程式で、$u = Z + v$ とおくと、$Z \in C^{-\epsilon}$ で、$u^3$ に、$Z^2$（正則性の和は $-2\epsilon < 0$）と $Z^3$（$-3\epsilon$）が現れる。$Z$ が関数でないので、これらの積は、古典的には定義できない)

- **4. ダ・プラート＝デブシュ法**
  - Definition 5.1-3 (ウィック冪：$Z_N$ を、$Z$ の周波数 $|k| \le N$ の切断とする。$Z_N(t, x)$ は、各点でガウス変数で、分散 $c_N = E[Z_N(t, x)^2]$ は、$x$ によらない（定常のとき）。$Z_N$ のウィック冪（Wick power）を、次で定める。 $:Z_N^2: \;=\; Z_N^2 - c_N, \qquad :Z_N^3: \;=\; Z_N^3 - 3c_NZ_N$)
  - Example 5.1-6 (ウィック定数の発散：$d = 2$、トーラス $\mathbb{T}^2 = [0, 1]^2$ で、質量 $m^2 = 1$ のガウス自由場 $Z$ の分散は、$\displaystyle c_N = \displaystyle\sum_{|k| \le N}\dfrac{1}{4\pi^2|k|^2 + 1}$ で、$N = 10,\ 20,\ 40,\ 80$ のとき、約 $1.4288,\ 1.5385,\ 1.6488,\ 1.759$ である。$N$ を 2 倍にするごとに、約 $0.11 = \dfrac{1}{2\pi}\ln2$ ずつ増え、$c_N = \dfrac{1}{2\pi}\ln N + 1.0617 + o(1)$ のように、対数的に発散する。一方、$:Z_N^2:$ の分散 $\displaystyle 2\displaystyle\sum_k\dfrac{1}{(4\pi^2|k|^2 + 1)^2}$ は、$N = 10,\ 20,\ 40,\ 80$ のとき、約 $2.00740,\ 2.00743,\ 2.00744,\ 2.00744$ に収束する)
  - Theorem 5.1-1 (ダ・プラート＝デブシュ、2 次元 $\Phi^4$：$d = 2$ とする。任意の $\epsilon > 0$ について、$:Z_N^k:$（$k = 1, 2, 3$）は、$N \to \infty$ で、$C([0, T]; C^{-\epsilon})$ のほとんど確実な極限 $:Z^k:$ に収束する。さらに、繰り込んだ方程式 $\partial_tu_N = \Delta u_N - (u_N^3 - 3c_Nu_N) + \xi_N$ の解 $u_N$ は、$N \to \infty$ で、$u = Z + v$ の形の極限に収束する。ここで、$v$ は、ウィック冪を使った、次の方程式の（通常の意味の）解である。 $\partial_tv = \Delta v - \bigl(v^3 + 3v^2Z + 3v\!:\!Z^2\!: + :\!Z^3\!:\bigr)$)
  - Proof (証明の概略を述べる)
  - Remark (2 次元と、それより高い次元の違い：2 次元の $\Phi^4$ では、ウィック冪（つまり、発散する定数 $c_N$ を引く操作）だけで、方程式が閉じました。繰り込みの本質は、「発散する定数を、方程式の係数に取り込む」ことでした)

### §5.2 粗路解析の枠組み
**内容:** 粗路の定義とシグネチャ、リオンズの定理、伊藤積分と粗路積分の対比（主張と構成の骨子のみ、証明は概略）

- **1. 粗路**
  - Definition 5.2-1 (粗路：$\alpha \in (1/3, 1/2]$ とする。$\mathbb{R}^d$ 値の経路 $X : [0, T] \to \mathbb{R}^d$ と、$\mathbb{X} : \{(s, t) : 0 \le s \le t \le T\} \to \mathbb{R}^d \otimes \mathbb{R}^d$ の組 $(X, \mathbb{X})$ が、次を満たすとき、$\alpha$ 次の粗路（rough path）という。ここで、$X_{s,t} = X_t - X_s$ とおく。 $\alpha$ 次のヘルダー連続性: $|X_{s,t}| \le C|t - s|^\alpha$、$|\mathbb{X}_{s,t}| \le C|t - s|^{2\alpha}$。；シャスルの関係式: すべての $s \le u \le t$ について、$\mathbb{X}_{s,t} = \mathbb{X}_{s,u} + \mathbb{X}_{u,t} + X_{s,u} \otimes X_{u,t}$)
  - Example 5.2-1 (滑らかな経路の持ち上げ：$X$ が $C^1$ 級のとき、$\displaystyle \mathbb{X}_{s,t} = \displaystyle\int_s^tX_{s,r} \otimes dX_r$（通常の反復積分）とおくと、$(X, \mathbb{X})$ は粗路である。$d = 1$ では、$\displaystyle \mathbb{X}_{s,t} = \displaystyle\int_s^t(X_r - X_s)\,dX_r = \dfrac{1}{2}X_{s,t}^2$ である。シャスルの関係式は、$\dfrac{1}{2}X_{s,t}^2 = \dfrac{1}{2}X_{s,u}^2 + \dfrac{1}{2}X_{u,t}^2 + X_{s,u}X_{u,t}$ で、$(a + b)^2/2 = a^2/2 + b^2/2 + ab$ という恒等式である)
  - Example 5.2-2 (正方形の経路とレヴィの面積：$\mathbb{R}^2$ の単位正方形の周 $(0, 0) \to (1, 0) \to (1, 1) \to (0, 1) \to (0, 0)$ を考える。$\mathbb{X}^{12}_{0,1} = \displaystyle\int X^1\,dX^2$ は、右の辺（$X^1 = 1$、$X^2$ が $0$ から $1$）だけが寄与して $1$。$\mathbb{X}^{21}_{0,1} = \displaystyle\int X^2\,dX^1$ は、上の辺（$X^2 = 1$、$X^1$ が $1$ から $0$）だけが寄与して $-1$ である。終点が始点に戻るので $X_{0,1} = 0$ で、対称部分 $\frac{1}{2}(\mathbb{X}^{12} + \mathbb{X}^{21}) = 0 = \frac{1}{2}X^1_{0,1}X^2_{0,1}$ となる。反対称部分 $\dfrac{1}{2}(\mathbb{X}^{12} - \mathbb{X}^{21}) = 1$ は、囲まれた面積で、レヴィの面積（Lévy area）という)
  - Example 5.2-3 (ブラウン運動の持ち上げ：$B$ を 1 次元ブラウン運動とする。伊藤の積分による持ち上げは $\displaystyle \mathbb{B}^{\text{Itô}}_{s,t} = \displaystyle\int_s^tB_{s,r}\,dB_r = \dfrac{1}{2}\bigl(B_{s,t}^2 - (t - s)\bigr)$ で、ストラトノビッチの積分による持ち上げは $\mathbb{B}^{\text{Strat}}_{s,t} = \dfrac{1}{2}B_{s,t}^2$ である。$(s, t) = (0, 1)$ で期待値をとると、前者は $E[\mathbb{B}^{\text{Itô}}_{0,1}] = \dfrac{1}{2}(1 - 1) = 0$、後者は $E[\mathbb{B}^{\text{Strat}}_{0,1}] = \dfrac{1}{2}$ である。両者は、どちらも $\alpha < 1/2$ について $\alpha$ 次の粗路で、$\mathbb{B}^{\text{Strat}} - \mathbb{B}^{\text{Itô}} = \dfrac{t - s}{2}$ だけ異なる)
  - Definition 5.2-2 (シグネチャ：経路 $X$ のシグネチャ（signature）とは、すべての次数の反復積分の列 $\displaystyle S(X)_{s,t} = \Bigl(1,\ X_{s,t},\ \mathbb{X}_{s,t},\ \displaystyle\int_{s < r_1 < r_2 < r_3 < t}dX_{r_1} \otimes dX_{r_2} \otimes dX_{r_3},\ \ldots\Bigr)$ である。$n$ 番目は、$\mathbb{R}^d$ の $n$ 重テンソル積の元である)
  - Example 5.2-4 (直線の経路のシグネチャ：$X_t = vt$（$v \in \mathbb{R}^d$ は定ベクトル）のとき、$n$ 番目の反復積分は $\dfrac{(t - s)^n}{n!}v^{\otimes n}$ で、シグネチャは、テンソル代数の指数関数 $\displaystyle \exp_\otimes(X_{s,t}) = \displaystyle\sum_{n \ge 0}\frac{X_{s,t}^{\otimes n}}{n!}$ である。$d = 1$、$v = 1$、$t - s = 2$ のとき、2 次の項は $\dfrac{2^2}{2!} = 2$、3 次の項は $\dfrac{2^3}{3!} = \dfrac{4}{3}$ である)
  - Theorem 5.2-1 (リオンズの拡張定理：$\alpha \in (0, 1]$ とし、$N = \lfloor 1/\alpha \rfloor$ とする。$N$ 次までの、乗法的な（シャスルの関係式を満たす）、$n$ 次が $|t - s|^{n\alpha}$ で抑えられる列 $(X^{(1)}, \ldots, X^{(N)})$ に対して、すべての $n > N$ の項の、乗法的な拡張 $(X^{(n)})_{n > N}$ が、一意に存在する)
  - Proof (証明の概略を述べる。$n = N + 1$ の項は、$|t - s|^{(N+1)\alpha}$（指数 $> 1$）の評価をもつので、次の縫い合わせの補題を使い、小区間の近似の和の極限として、一意に決まる。以下、同様に帰納する)

- **2. 縫い合わせの補題**
  - Lemma 5.2-1 (縫い合わせの補題：$\Xi : \{(s, t) : s \le t\} \to \mathbb{R}$ が、$\gamma > 1$ と $C > 0$ について、次を満たすとする。ここで、$\delta\Xi_{s,u,t} = \Xi_{s,t} - \Xi_{s,u} - \Xi_{u,t}$ とおく。 $|\delta\Xi_{s,u,t}| \le C|t - s|^\gamma$ このとき、$\Xi$ との差が $|t - s|^\gamma$ で抑えられる加法的な関数 $I_{s,t} = I_t - I_s$ が、一意に存在する。すなわち、$|I_{s,t} - \Xi_{s,t}| \le C'|t - s|^\gamma$ である)
  - Proof (区間 $[s, t]$ を $2^n$ 等分し、各小区間の $\Xi$ の和 $\Xi^{(n)}_{s,t}$ を作る)
  - Example 5.2-5 (縫い合わせによるリーマン積分：$\Xi_{s,t} = f(s)(t - s)$（$f$ はリプシッツ連続）とおくと、$\delta\Xi_{s,u,t} = (f(s) - f(u))(t - u)$ で、$|\delta\Xi| \le \mathrm{Lip}(f)|u - s||t - u| \le \mathrm{Lip}(f)|t - s|^2$ となり、$\gamma = 2 > 1$ である。縫い合わせると $\displaystyle I_{s,t} = \displaystyle\int_s^tf(r)\,dr$ で、$f(r) = r$、$[s, t] = [0, 1]$ のとき $I_{0,1} = \dfrac{1}{2}$ である。リーマン和 $\displaystyle \Xi^{(n)}_{0,1} = \displaystyle\sum_{j=0}^{2^n - 1}\dfrac{j}{2^n}\cdot2^{-n}$ は、$n = 1, 2, 3$ のとき $0.25,\ 0.375,\ 0.4375$ で、$\dfrac{1}{2}$ に収束する)

- **3. 制御された経路と粗路積分**
  - Definition 5.2-3 (制御された経路：粗路 $(X, \mathbb{X})$ について、$\mathbb{R}^m$ 値の経路 $Y$ が、$X$ に制御されているとは、$\mathbb{R}^{m \times d}$ 値の経路 $Y'$（グビネッリ微分、Gubinelli derivative）が存在して、剰余項 $R^Y_{s,t} = Y_{s,t} - Y'_sX_{s,t}$ が $|R^Y_{s,t}| \le C|t - s|^{2\alpha}$ を満たし、$Y'$ が $\alpha$ 次ヘルダー連続であることをいう)
  - Example 5.2-6 (制御された経路の例：$f$ が $C^2$ 級で、$Y = f(X)$ のとき、テイラー展開から、$Y' = f'(X)$ とおけば、$R^Y_{s,t} = f(X_t) - f(X_s) - f'(X_s)X_{s,t} = O(|X_{s,t}|^2) = O(|t - s|^{2\alpha})$ である。$f(x) = x^2$（$d = 1$）のとき、$Y'_s = 2X_s$ で、$R^Y_{s,t} = X_{s,t}^2$ である)
  - Theorem 5.2-2 (粗路積分：$\alpha \in (1/3, 1/2]$ とし、$(X, \mathbb{X})$ を $\alpha$ 次の粗路、$(Y, Y')$ を制御された経路とする。このとき、$\Xi_{s,t} = Y_sX_{s,t} + Y'_s\mathbb{X}_{s,t}$ を縫い合わせて得られる極限 $\int_0^tY\,dX = \lim_{|\mathcal{P}| \to 0}\sum_{[u, v] \in \mathcal{P}}\bigl(Y_uX_{u,v} + Y'_u\mathbb{X}_{u,v}\bigr)$ が存在し、$\displaystyle \left|\displaystyle\int_s^tY\,dX - Y_sX_{s,t} - Y'_s\mathbb{X}_{s,t}\right| \le C|t - s|^{3\alpha}$ が成り立つ)
  - Proof ($\delta\Xi_{s,u,t} = \Xi_{s,t} - \Xi_{s,u} - \Xi_{u,t}$ を計算する)
  - Example 5.2-7 (粗路積分の計算：$d = 1$、$X = B$（ブラウン運動）、$Y = B$、$Y' = 1$ とする。縫い合わせる量は $\Xi_{u,v} = B_uB_{u,v} + \mathbb{B}_{u,v}$ である。伊藤型の持ち上げでは、$B_uB_{u,v} + \dfrac{1}{2}\bigl(B_{u,v}^2 - (v - u)\bigr) = \dfrac{1}{2}(B_v^2 - B_u^2) - \dfrac{1}{2}(v - u)$ で、分割にわたって和をとると、ちょうど $\dfrac{1}{2}B_t^2 - \dfrac{t}{2}$ になり、伊藤積分 $\displaystyle\int_0^tB\,dB$ に一致する。ストラトノビッチ型の持ち上げでは、$B_uB_{u,v} + \dfrac{1}{2}B_{u,v}^2 = \dfrac{1}{2}(B_v^2 - B_u^2)$ で、和は $\dfrac{1}{2}B_t^2$ で、ストラトノビッチ積分に一致する。$t = 1$ の期待値は、それぞれ $0$ と $\dfrac{1}{2}$ である)
  - Remark (伊藤積分と粗路積分の対比：伊藤積分は、確率的な（$L^2$ での）極限として、被積分関数が非予測的でないことを仮定して定義されます。粗路積分は、経路ごとに（確率を使わずに）定義され、被積分関数の予測可能性を必要としません)

### §5.3 パラコントロールド分布
**内容:** ヘルダー＝ベゾフ空間の定義とボニーのパラ積・共鳴項の評価、グビネリ＝イムケラー＝ペルカウスキーによるパラコントロールド解の定義（主張と構成の骨子のみ、証明は概略）

- **1. ボニーの分解**
  - Definition 5.3-1 (パラ積と共鳴項：$\Delta_j$ を Definition 5.1-2 のブロックとし、$\displaystyle S_jf = \displaystyle\sum_{i < j}\Delta_if$ とおく。分布 $f$、$g$ について、次の 3 つを定める。 $f \prec g = \sum_{j \ge -1}S_{j-1}f\,\Delta_jg, f \circ g = \sum_{|i - j| \le 1}\Delta_if\,\Delta_jg, f \succ g = g \prec f$ これらを、それぞれパラ積（paraproduct）、共鳴項（resonant term）という。形式的に $fg = f \prec g + f \circ g + f \succ g$ で、ボニーの分解（Bony decomposition）という)
  - Example 5.3-1 (三角関数の積：$f = \cos x$（周波数 $1$）、$g = \cos 4x$（周波数 $4$）とする。ブロックの周波数は、$f$ が $j = 0$、$g$ が $j = 2$ に属する。$S_{j-1}f\,\Delta_jg$ は、$f$ の周波数が $g$ より低い $j = 2$ の項だけが、$\cos x\cos 4x$ を与え、$f \prec g = \cos x\cos 4x = \dfrac{1}{2}(\cos 3x + \cos 5x)$ である。ブロックの番号が離れているので、$f \circ g = 0$、$f \succ g = 0$ で、$fg = f \prec g$ が成り立つ。$f = g = \cos 4x$（同じ周波数）では、$f \circ g = \cos^24x = \dfrac{1}{2} + \dfrac{1}{2}\cos 8x$ となり、積のすべてが共鳴項に入る)
  - Theorem 5.3-1 (パラ積と共鳴項の評価：次が成り立つ。 $\beta \in \mathbb{R}$ とし、$f \in L^\infty$、$g \in C^\beta$ ならば、$\|f \prec g\|_{C^\beta} \le C\|f\|_{L^\infty}\|g\|_{C^\beta}$ である。$\alpha < 0$ で $f \in C^\alpha$ ならば、$\|f \prec g\|_{C^{\alpha + \beta}} \le C\|f\|_{C^\alpha}\|g\|_{C^\beta}$ である。；$\alpha + \beta > 0$ ならば、$\|f \circ g\|_{C^{\alpha + \beta}} \le C\|f\|_{C^\alpha}\|g\|_{C^\beta}$ である)
  - Proof (第 1 の主張を示す。$S_{j-1}f\,\Delta_jg$ のフーリエ変換の台は、周波数が $|\xi| \sim 2^j$ の環状領域に入る（$S_{j-1}f$ の周波数は $2^{j-1}$ 以下）。したがって、$\Delta_k(f \prec g)$ には、$|k - j| \le N$ の $j$ だけが寄与する)
  - Example 5.3-2 (正則性の勘定：$f \in C^{-0.6}$、$g \in C^{0.4}$ とする。$\alpha + \beta = -0.2 < 0$ なので、共鳴項 $f \circ g$ は定義できない。$g \in C^{0.8}$ とすれば、$\alpha + \beta = 0.2 > 0$ で、$f \circ g \in C^{0.2}$ となる。パラ積 $f \prec g$ は、$C^{\alpha + \beta} = C^{0.2}$ に属する。このように、積が定義できるかどうかは、共鳴項の条件 $\alpha + \beta > 0$ だけで決まる)
  - Corollary 5.3-1 (積の連続性：$\alpha < 0 < \beta$ で $\alpha + \beta > 0$ ならば、積 $(f, g) \mapsto fg$ は、$C^\alpha \times C^\beta \to C^\alpha$ の連続な双線形写像である)
  - Proof (Theorem 5.3-1 から、$f \prec g \in C^{\alpha + \beta} \subset C^\alpha$、$f \circ g \in C^{\alpha + \beta} \subset C^\alpha$ である)

- **2. パラコントロールド分布**
  - Definition 5.3-2 (パラコントロールド分布：$\alpha \in (1/3, 1/2)$ とし、$Z \in C^\alpha$ とする。$f \in C^\alpha$ が $Z$ にパラコントロールド（paracontrolled）であるとは、$f' \in C^\alpha$ が存在して、剰余項 $f^\sharp = f - f' \prec Z$ が $C^{2\alpha}$ に属することをいう。$(f, f')$ を、パラコントロールド分布という)
  - Example 5.3-3 (パラコントロールド分布の例：$G$ が $C^2$ 級の関数で、$f = G(Z)$ のとき、$f' = G'(Z)$ ととれば、$f - G'(Z) \prec Z$ は、テイラー展開から $C^{2\alpha}$ に属する。たとえば $G(z) = z^2$ では、$Z^2 = 2Z \prec Z + Z \circ Z$ と分解でき、$Z \circ Z$ が $C^{2\alpha}$ に入る（$2\alpha > 0$ のとき共鳴項が定義できる）。$\alpha = 0.4$ のとき、$f^\sharp \in C^{0.8}$ である)
  - Lemma 5.3-1 (交換子の評価：$\alpha \in (0, 1)$、$\beta, \gamma \in \mathbb{R}$ で、$\alpha + \beta + \gamma > 0$、$\beta + \gamma < 0$ とする。このとき、$C(f, g, h) = (f \prec g) \circ h - f(g \circ h)$ について、次が成り立つ。 $\|C(f, g, h)\|_{C^{\alpha + \beta + \gamma}} \le C\|f\|_{C^\alpha}\|g\|_{C^\beta}\|h\|_{C^\gamma}$)
  - Proof (証明の概略を述べる。$f$ が定数のときは、$C(f, g, h) = 0$ である)
  - Theorem 5.3-2 (パラコントロールド分布とノイズの共鳴項：$\alpha \in (1/3, 1/2)$ とし、$Z \in C^\alpha$、$\xi \in C^{\alpha - 1}$ とする。さらに、データ $Z \circ \xi \in C^{2\alpha - 1}$ が与えられているとする。このとき、$Z$ にパラコントロールドな $(f, f')$ に対して、共鳴項 $f \circ \xi$ は、次の式で $C^{2\alpha - 1}$ の元として定義され、$(f, f', Z \circ \xi)$ について連続である。 $f \circ \xi = f'\,(Z \circ \xi) + C(f', Z, \xi) + f^\sharp \circ \xi$)
  - Proof ($f = f' \prec Z + f^\sharp$ を、共鳴項に代入すると、$f \circ \xi = (f' \prec Z) \circ \xi + f^\sharp \circ \xi$ である)
  - Example 5.3-4 (条件 $\alpha > 1/3$ の意味：$\alpha = 0.4$ のとき、$f^\sharp \in C^{0.8}$、$\xi \in C^{-0.6}$ で、和は $0.2 > 0$ なので、$f^\sharp \circ \xi \in C^{0.2}$ である。交換子も、$3\alpha - 1 = 0.2$ の正則性をもつ。$\alpha = 1/3$ では、これらの和が $0$ となり、共鳴項が定義できない。したがって、パラコントロールドの枠組みが使える範囲は、$\alpha > 1/3$（粗路解析の条件と同じ）である)
  - Remark (パラコントロールド分布の使い方：Theorem 5.3-2 の考え方は、定義できない積を、2 つの部分に分けることです。「$Z$ の共鳴項 $Z \circ \xi$」は、確率論的な計算（繰り込みを含む）で、別に構成します)

### §5.4 ハイラーの正則構造
**内容:** モデルの定義、抽象的なテイラー展開、再正規化群としての再構成写像（主張と構成の骨子のみ、証明は概略）

- **1. 正則構造とモデル**
  - Definition 5.4-1 (正則構造：正則構造（regularity structure）とは、次の組 $\mathscr{T} = (A, T, G)$ である。添字集合 $A \subset \mathbb{R}$（次数の集合）は、局所有限で、下に有界である。；$\displaystyle T = \displaystyle\bigoplus_{\alpha \in A}T_\alpha$ は、各 $T_\alpha$ がバナッハ空間である、次数つきのベクトル空間である。；$G$ は、$T$ に作用する線型作用素の群（構造群）で、各 $\Gamma \in G$ について、$\displaystyle \Gamma\tau - \tau \in \displaystyle\bigoplus_{\beta < \alpha}T_\beta$（$\tau \in T_\alpha$）を満たす)
  - Example 5.4-1 (多項式の正則構造：$\mathbb{R}$ 上で、$T$ を、不定元 $X$ の多項式の空間 $\mathbb{R}[X]$ とし、$X^k$ の次数を $k$ とする。構造群 $G$ は、平行移動 $\Gamma_h : X^k \mapsto (X + h)^k$（$h \in \mathbb{R}$）の全体である。たとえば、$\Gamma_hX = X + h\cdot\mathbf{1}$、$\Gamma_hX^2 = X^2 + 2hX + h^2\mathbf{1}$ である。次数 $2$ の元 $X^2$ が、次数が低い元 $X$、$\mathbf{1}$ だけ変わる、という条件を満たす)
  - Definition 5.4-2 (モデル：正則構造 $\mathscr{T}$ のモデル（model）とは、次の組 $(\Pi, \Gamma)$ である。各点 $x$ について、線型写像 $\Pi_x : T \to \mathcal{S}'(\mathbb{R})$（分布の空間）。；各 $x, y$ について、$\Gamma_{xy} \in G$。$\Gamma_{xy}\Gamma_{yz} = \Gamma_{xz}$、$\Pi_y = \Pi_x\Gamma_{xy}$ を満たす。；次数 $\alpha$ の元 $\tau$ について、滑らかなテスト関数 $\varphi_x^\lambda(y) = \lambda^{-1}\varphi((y - x)/\lambda)$ に対して、$|\langle\Pi_x\tau, \varphi_x^\lambda\rangle| \le C\lambda^\alpha$ と、$\|\Gamma_{xy}\tau\|_\beta \le C|x - y|^{\alpha - \beta}\ (\beta < \alpha)$ が成り立つ（$0 < \lambda \le 1$）)
  - Example 5.4-2 (多項式のモデル：Example 5.4-1 で、$\Pi_xX^k(z) = (z - x)^k$ と定める。$\Gamma_{xy}X = X + (x - y)\mathbf{1}$ とすると、$\Pi_y = \Pi_x\Gamma_{xy}$ が成り立つ。実際、$\Pi_yX(z) = z - y$ で、$\Pi_x(X + (x - y)\mathbf{1})(z) = (z - x) + (x - y) = z - y$ である。評価は、$|\Pi_xX^k(z)| = |z - x|^k \le \lambda^k$（$|z - x| \le \lambda$ の範囲）と、$|\Gamma_{xy}X - X| = |x - y|$ で、次数の条件を満たす)

- **2. 再構成定理**
  - Definition 5.4-3 (モデルされた分布：$\gamma > 0$ とする。関数 $\displaystyle f : \mathbb{R} \to T_{<\gamma} = \displaystyle\bigoplus_{\alpha < \gamma}T_\alpha$ が、$D^\gamma$ の元（モデルされた分布）であるとは、$\|f(x) - \Gamma_{xy}f(y)\|_\alpha \le C|x - y|^{\gamma - \alpha}$（$\alpha < \gamma$）が成り立つことをいう)
  - Example 5.4-3 (多項式の $D^\gamma$：滑らかな関数 $g(x) = x^2$ に対して、$\hat{g}(y) = y^2\mathbf{1} + 2y\,X + X^2$ とおく（$y$ での $2$ 次のテイラー展開）。Example 5.4-2 の $\Gamma_{xy}$ を使うと、$\Gamma_{xy}\hat{g}(y) = y^2 + 2y(X + x - y) + (X + x - y)^2 = x^2\mathbf{1} + 2x\,X + X^2$ となり、$\hat{g}(x)$ に一致する。したがって、$\hat{g} - \Gamma_{xy}\hat{g}(y) = 0$ で、$\hat{g} \in D^\gamma$（任意の $\gamma$）である)
  - Theorem 5.4-1 (再構成定理：$\mathscr{T}$ をモデル $(\Pi, \Gamma)$ をもつ正則構造とし、$\gamma > 0$ とする。このとき、任意の $f \in D^\gamma$ に対して、次の評価を満たす分布 $\mathcal{R}f$（$f$ の再構成）が、一意に存在する。 $\left|\langle\mathcal{R}f - \Pi_xf(x), \varphi_x^\lambda\rangle\right| \le C\lambda^\gamma$)
  - Proof (証明の概略を述べる。分布 $\mathcal{R}f$ を、各点 $x$ の周りの近似 $\Pi_xf(x)$ を、テスト関数 $\varphi_x^\lambda$ の尺度 $\lambda = 2^{-n}$ ごとに貼り合わせる、縫い合わせの補題（Lemma 5.2-1）の分布版として構成する)
  - Example 5.4-4 (多項式の再構成：Example 5.4-3 の $\hat{g}$ について、$\Pi_x\hat{g}(x)(z) = x^2 + 2x(z - x) + (z - x)^2 = z^2$ である。したがって、$\mathcal{R}\hat{g}(z) = z^2 = g(z)$ で、再構成が、元の関数に一致する。評価の左辺は、$\langle\mathcal{R}\hat{g} - \Pi_x\hat{g}(x), \varphi_x^\lambda\rangle = 0$ である)
  - Example 5.4-5 (ノイズを含む正則構造：時間 1 次元の例として、$T$ に、ノイズ $\Xi$（次数 $\alpha - 1$、$\alpha = 0.4$ なら $-0.6$）と、その積分 $\mathcal{I}(\Xi)$（次数 $\alpha = 0.4$）を加える。モデルは、$\Pi_x\Xi = \xi$（ノイズ）、$\displaystyle \Pi_x\mathcal{I}(\Xi)(z) = \displaystyle\int_x^z\xi(r)\,dr$ とする。このとき、$\Gamma_{xy}\mathcal{I}(\Xi) = \mathcal{I}(\Xi) + c\,\mathbf{1}$（$c = -\Pi_x\mathcal{I}(\Xi)(y)$ の形の定数）である。次数 $-0.6$ の $\Xi$ と、次数 $0.4$ の $\mathcal{I}(\Xi)$ の形式的な積 $\Xi\cdot\mathcal{I}(\Xi)$ の次数は $-0.2$ である。この積に対応するモデルの値 $\Pi_x(\Xi\cdot\mathcal{I}(\Xi))$ は、ノイズから別に構成して与えるデータで、粗路の $\mathbb{X}$ の役割を果たす)
  - Remark (正則構造の使い方と、モデルの構成：方程式の解を、$D^\gamma$ の元（各点での、確率的な記号を含む展開）として、不動点問題の形に書き直します。再構成定理は、この展開から、積を含む分布を作る作用素を与え、積の連続性を保証します)

### §5.5 KPZ方程式と$\Phi^4$方程式への応用
**内容:** 正則構造・パラコントロールド分布による解の構成と一意性、ウィック積と繰り込み定数

- **1. ウィック積と定数の発散**
  - Proposition 5.5-1 (ウィック冪の期待値と分散：$Z$ が平均 $0$、分散 $c$ のガウス確率変数のとき、$:Z^2: = Z^2 - c$、$:Z^3: = Z^3 - 3cZ$ について、次が成り立つ。 $E[:Z^2:] = 0, E\bigl[(:Z^2:)^2\bigr] = 2c^2, E\bigl[(:Z^3:)^2\bigr] = 6c^3$)
  - Proof (ガウス変数のモーメントは、$E[Z^2] = c$、$E[Z^4] = 3c^2$、$E[Z^6] = 15c^3$ である。第 1 式は、$E[Z^2 - c] = 0$ から従う)
  - Example 5.5-1 (ウィック冪の分散の数値：$c = 1$ のとき、$E[(:Z^2:)^2] = 2$、$E[(:Z^3:)^2] = 6$ である。Example 5.1-6 の $N = 20$ での分散 $c_{20} = 1.5385$ では、$2c^2 \approx 4.734$、$6c^3 \approx 21.85$ である。$:Z^k:$ の分散は $k!\,c^k$ の形で、$c = c_N$ が $\ln N$ で発散するので、そのままでは、$N \to \infty$ で発散する。各点での分散 $2c_N^2$ は発散するが、テスト関数で積分した量の分散は、相関 $E[:Z^2:(x)\,:Z^2:(y)] = 2G(x - y)^2$（$G$ は共分散で、$G(x) \sim -\frac{1}{2\pi}\ln|x|$）が可積分であるため、有限にとどまる。分布としての極限が存在するのは、このためである)

- **2. KPZ 方程式**
  - Definition 5.5-1 (繰り込まれた KPZ 方程式：$\xi_\epsilon$ を、時空白色雑音 $\xi$ を空間方向に平滑化した雑音（空間のフーリエ変数を $|k| \le 1/\epsilon$ に切断したもの）とする。定数 $C_\epsilon$ を、次の方程式の繰り込み定数という。 $\partial_th_\epsilon = \partial_x^2h_\epsilon + (\partial_xh_\epsilon)^2 - C_\epsilon + \xi_\epsilon$)
  - Example 5.5-2 (繰り込み定数の大きさ：$\mathbb{T} = [0, 2\pi)$ で、$Z_N = (\partial_t - \partial_x^2)^{-1}\xi_N$（周波数 $|k| \le N$ に切断）とする。基底 $e_k = e^{ikx}/\sqrt{2\pi}$ について、モード $k \ne 0$ の定常分散は $\dfrac{1}{2k^2}$ なので、$(\partial_xZ_N)^2$ の期待値は、$\displaystyle \dfrac{1}{2\pi}\displaystyle\sum_{0 < |k| \le N}k^2\cdot\frac{1}{2k^2} = \dfrac{N}{2\pi}$ である。$N = 10,\ 100,\ 1000$ のとき、$1.5915,\ 15.915,\ 159.15$ で、切断の周波数に比例して発散する。この発散を引くのが、$C_\epsilon$（$\epsilon = 1/N$）の役割である)
  - Theorem 5.5-1 (KPZ 方程式の解の構成：適切な定数 $C_\epsilon$（$\epsilon \to 0$ で $c/\epsilon$ の形に発散する）について、繰り込まれた方程式の解 $h_\epsilon$ は、$\epsilon \to 0$ で、ある過程 $h$ に、確率収束する。極限 $h$ は、平滑化の仕方によらず、任意の $\delta > 0$ について、$C^{1/2 - \delta}$ に値をもつ)
  - Proof (証明の概略を述べる。$h = Z + w$ とおき、$Z$ を線型方程式 $(\partial_t - \partial_x^2)Z = \xi$ の解とすると、$Z \in C^{1/2 - \delta}$ で、$(\partial_xZ)^2$ の積が定義できない（Example 5.1-4）)
  - Example 5.5-3 (コール＝ホップ変換：$h_\epsilon$ が $\partial_th = \partial_x^2h + (\partial_xh)^2 + \xi$ を満たすとき、$Z = e^h$ は、$\partial_tZ = Z\partial_th = Z(\partial_x^2h + (\partial_xh)^2 + \xi)$ と、$\partial_x^2Z = Z(\partial_x^2h + (\partial_xh)^2)$ から、線型方程式 $\partial_tZ = \partial_x^2Z + Z\xi$ を満たす。$-C_\epsilon$ がある場合は、$\partial_tZ_\epsilon = \partial_x^2Z_\epsilon - C_\epsilon Z_\epsilon + Z_\epsilon\xi_\epsilon$ となり、$-C_\epsilon Z_\epsilon$ は、確率微分方程式の、伊藤とストラトノビッチの補正項にあたる。この補正が、極限の方程式を、伊藤型の乗法的確率熱方程式にする)

- **3. $\Phi^4$ 方程式**
  - Theorem 5.5-2 ($d = 3$ の $\Phi^4$ 方程式の解の構成：$d = 3$ とする。適切な定数 $C_\epsilon^{(1)}$（$\epsilon^{-1}$ のオーダーで発散）と $C_\epsilon^{(2)}$（$\ln\epsilon^{-1}$ のオーダーで発散）が存在して、近似方程式 $\partial_tu_\epsilon = \Delta u_\epsilon - u_\epsilon^3 + \bigl(3C_\epsilon^{(1)} - 9C_\epsilon^{(2)}\bigr)u_\epsilon + \xi_\epsilon$ の解 $u_\epsilon$ は、局所時間で、$\epsilon \to 0$ のとき、$C^{-1/2 - \delta}$ に値をもつ過程 $u$ に確率収束する。極限は、平滑化の仕方によらない)
  - Proof (証明の概略を述べる。$u = Z + v$ とおくと、$v$ の方程式の右辺には、$:Z^3:$（$C^{-3/2 - \delta}$）、$3v:Z^2:$（$:Z^2:$ は $C^{-1 - \delta}$）、$3v^2Z$ などが現れる)
  - Remark (繰り込み定数の意味と、物理との対応：繰り込み定数が、平滑化の仕方に依存するのに、極限の解は、平滑化によらないことが、理論の核心です。物理の言葉では、この定数は、「素の」結合定数（ラグランジアンに入れるパラメータ）が、切断のスケールに依存して変化する（繰り込み群の流れ）ことに対応します)

### §5.6 再正規化手続きの数学的意味
**内容:** BPHZ再正規化の概念、正則構造における抽象的繰り込みとその物理的対応

- **1. 劣臨界性**
  - Definition 5.6-1 (劣臨界：方程式 $\partial_tu = \Delta u + F(u, \xi)$ で、時空白色雑音 $\xi$ の次数を $-(d + 2)/2$、解 $u$ の次数を $\alpha_u = 2 - (d + 2)/2 = (2 - d)/2$（熱核の平滑化が $2$）とする。$F$ に現れる各項の次数が、$\alpha_u - 2$（方程式の左辺の次数）より真に大きいとき、この方程式は劣臨界（subcritical）であるという。等しいとき臨界（critical）という)
  - Example 5.6-1 ($\Phi^4$ 方程式の劣臨界性：$\Phi^4$ 方程式 $\partial_tu = \Delta u - u^3 + \xi$ で、項 $u^3$ の次数は $3\alpha_u$ で、条件は $3\alpha_u > \alpha_u - 2$、つまり $2\alpha_u + 2 > 0$ である。$2\alpha_u + 2 = (2 - d) + 2 = 4 - d$ なので、条件は $d < 4$ である。$d = 1,\ 2,\ 3$ のとき、$4 - d = 3,\ 2,\ 1$ で正（劣臨界）、$d = 4$ では $0$（臨界）で、BPHZ の理論は、このままでは適用できない)
  - Example 5.6-2 (KPZ 方程式の劣臨界性：KPZ 方程式 $\partial_th = \partial_x^2h + (\partial_xh)^2 + \xi$（$d = 1$）で、$\alpha_h = 1/2$、$\partial_xh$ の次数は $\alpha_h - 1 = -1/2$ で、項 $(\partial_xh)^2$ の次数は $-1$ である。左辺の次数は $\alpha_h - 2 = -3/2$ で、$-1 > -3/2$ なので、劣臨界である（差は $1/2$）)

- **2. BPHZ 繰り込み**
  - Definition 5.6-2 (BPHZ モデル：記号 $\tau$ の次数が負であるとする。ノイズ $\xi_\epsilon$ を平滑化したときの素朴なモデルを $\Pi^\epsilon$ とする。BPHZ モデル $\hat{\Pi}^\epsilon$ とは、次数が負のすべての記号 $\tau$（部分的な発散を含む）について、$E\bigl[\langle\hat{\Pi}^\epsilon_x\tau, \varphi\rangle\bigr] = 0$ となるように、$\Pi^\epsilon_x\tau$ から、低次の記号の定数倍を引いて、定めたものである)
  - Example 5.6-3 (ウィック冪が BPHZ モデルである：$d = 2$ の $\Phi^4$ 方程式で、記号 $\tau_2 = \mathcal{I}(\Xi)^2$、$\tau_3 = \mathcal{I}(\Xi)^3$ の素朴なモデルは、$\Pi\tau_2 = Z_\epsilon^2$、$\Pi\tau_3 = Z_\epsilon^3$ で、期待値は $E[Z^2] = c$、$E[Z^3] = 0$ である。BPHZ のモデルは、$\hat{\Pi}\tau_2 = Z^2 - c = :Z^2:$ で、期待値が $0$ になる。$\tau_3$ では、部分的な発散（$\tau_3$ の中の $\tau_2$ にあたる部分）も引く必要があり、$\hat{\Pi}\tau_3 = Z^3 - 3cZ = :Z^3:$ となる。Proposition 5.5-1 より、$E[:Z^2:] = 0$ で、$c = 1$ のとき、$E[(:Z^3:)^2] = 6$ である)
  - Theorem 5.6-1 (BPHZ モデルの収束：局所的に劣臨界な方程式と、ノイズの平滑化 $\xi_\epsilon \to \xi$ について、BPHZ モデル $\hat{\Pi}^\epsilon$ は、$\epsilon \to 0$ で、確率の意味で、あるモデル $\hat{\Pi}$ に収束する。極限は、平滑化の仕方によらない)
  - Proof (証明の概略を述べる。各記号 $\tau$ のモデルの値は、ガウス変数の積（ウィーナー・カオス）なので、$\hat{\Pi}^\epsilon_x\tau$ の分散は、ファインマン図に似た、積分の和で書ける)

- **3. 繰り込みの任意性**
  - Example 5.6-4 (ウィック定数の任意性：$d = 2$ の $\Phi^4$ 方程式で、ウィック定数 $c_N$ を、$c_N + a$（$a$ は $N$ によらない定数）に取りかえた方程式 $\partial_tu_N = \Delta u_N - (u_N^3 - 3(c_N + a)u_N) + \xi_N$ を考える。$-(u^3 - 3cu - 3au)$ の $+3au$ の項だけ、元の方程式と異なる。したがって、極限は、$\partial_tu = \Delta u - :u^3: + 3a\,u + \xi$ の解（質量の項 $3au$ が加わった方程式）である。$a = 0.1$ のとき、係数は $3a = 0.3$ で、元の定数 $c_{20} = 1.5385$ に対して、$c_{20} + 0.1 = 1.6385$ である)
  - Remark (繰り込みの物理的な意味：場の量子論では、ラグランジアンのパラメータ（結合定数、質量）は、切断のスケールに依存して選ばないと、極限が存在しません。これが繰り込みで、切断を取り去った極限で、物理量は、有限個の「繰り込まれたパラメータ」だけで決まります)

---

## Chapter 6: 双曲型・楕円型SPDEと不変測度
**テーマ:** 確率波動方程式、楕円型SPDE、不変測度の存在と一意性、エルゴード性

### §6.1 確率波動方程式
**内容:** エネルギー法による解の存在、波動方程式との対比

- **1. 減衰つき確率波動方程式**
  - Definition 6.1-1 (減衰つき確率波動方程式：$\gamma \ge 0$ とし、区間 $(0, \pi)$ 上の次の方程式（ディリクレ条件 $u(t, 0) = u(t, \pi) = 0$）を、減衰つき確率波動方程式（stochastic damped wave equation）という。 $\partial_t^2u + \gamma\,\partial_tu = \partial_x^2u + \dot{W}$ ここで、$W$ は $Q$-ウィーナー過程で、$Qe_k = q_ke_k$（$e_k = \sqrt{2/\pi}\sin kx$）である。$v = \partial_tu$ を速度とし、$X = (u, v)$ とおくと、次の 1 階の方程式になる。 $&dX = \mathcal{A}X\,dt + \begin{pmatrix}0 \\ dW\end{pmatrix}, \\ &\mathcal{A} = \begin{pmatrix}0 & I \\ \partial_x^2 & -\gamma\end{pmatrix}$)
  - Example 6.1-1 (モードごとの方程式：$\displaystyle u = \displaystyle\sum_ku_k(t)e_k$ とおくと、各モードは、$\ddot{u}_k + \gamma\dot{u}_k + k^2u_k = \sqrt{q_k}\,\dot{\beta}_k$ を満たす。$\gamma = 1$、$k = 1$ のとき、位置と速度の組の行列 $\begin{pmatrix}0 & 1 \\ -1 & -1\end{pmatrix}$ の固有値は $-\dfrac{1}{2} \pm \dfrac{\sqrt{3}}{2}i \approx -0.5 \pm 0.866i$ である。実部が負なので、解は減衰振動し、$e^{-t/2}$ で減衰する)

- **2. エネルギー空間での解**
  - Definition 6.1-2 (エネルギー空間とエネルギー：$\mathcal{H} = H_0^1(0, \pi) \times L^2(0, \pi)$ に、ノルム $\|(u, v)\|_{\mathcal{H}}^2 = \|\partial_xu\|_{L^2}^2 + \|v\|_{L^2}^2$ を入れる。$X = (u, v)$ のエネルギーを $\mathcal{E}(X) = \dfrac{1}{2}\|X\|_{\mathcal{H}}^2$ と定める)
  - Example 6.1-2 (エネルギーの値：$u = e_1 = \sqrt{2/\pi}\sin x$、$v = 0$ のとき、$\|\partial_xu\|^2 = 1$（$e_1$ の $V$ ノルム、Example 4.6-1）、$\|v\|^2 = 0$ で、エネルギーは $\mathcal{E} = 1/2$ である。$u = e_2$、$v = 0$ では、$\|\partial_xu\|^2 = 4$ で、$\mathcal{E} = 2$ である。同じ振幅でも、高い周波数のモードほど、エネルギーが大きい)
  - Proposition 6.1-1 (エネルギーの散逸：$\mathcal{A}$ は、定義域 $D(\mathcal{A}) = (H^2 \cap H_0^1) \times H_0^1$ で、$\mathcal{H}$ 上の縮小半群 $S(t)$ を生成する。ここで、$\|S(t)\|_{\mathcal{H}} \le 1$ である)
  - Proof ($X = (u, v) \in D(\mathcal{A})$ について、$\langle\mathcal{A}X, X\rangle_{\mathcal{H}} = \langle\partial_xv, \partial_xu\rangle + \langle\partial_x^2u - \gamma v, v\rangle$ である)
  - Theorem 6.1-1 (エネルギー空間での解：$\displaystyle \mathrm{Tr}\,Q = \displaystyle\sum_kq_k < \infty$ とする。このとき、方程式のマイルド解 $X = (u, v)$ が、$\mathcal{H}$ 値の過程として存在し、エネルギーについて次が成り立つ。 $\frac{d}{dt}E\,\mathcal{E}(X(t)) = -\gamma E\|v(t)\|^2 + \frac{1}{2}\mathrm{Tr}\,Q$)
  - Proof (ノイズは、第 2 成分にだけ入り、$\mathcal{H}$ の中での共分散作用素の跡は $\mathrm{Tr}\,Q$ である)
  - Example 6.1-3 (定常状態のエネルギー：各モードの、定常状態での分散は、$E[v_k^2] = \dfrac{q_k}{2\gamma}$、$k^2E[u_k^2] = \dfrac{q_k}{2\gamma}$ である（位置のエネルギーと運動エネルギーが等しい、エネルギー等分配）。したがって、$E\|v\|^2 = \dfrac{\mathrm{Tr}\,Q}{2\gamma}$、定常エネルギーは $E\,\mathcal{E} = \dfrac{\mathrm{Tr}\,Q}{2\gamma}$ で、Theorem 6.1-1 の定常条件 $-\gamma E\|v\|^2 + \dfrac{1}{2}\mathrm{Tr}\,Q = 0$ と一致する。$q_k = k^{-2}$、$\gamma = 1$ のとき、$\mathrm{Tr}\,Q = \dfrac{\pi^2}{6}$ で、$E\|v\|^2 = \dfrac{\pi^2}{12} \approx 0.8225$、$E\,\mathcal{E} = \dfrac{\pi^2}{12} \approx 0.8225$ である。$\gamma = 0.5$ では、これらは 2 倍の $\dfrac{\pi^2}{6} \approx 1.645$ になる)
  - Remark (波動方程式と熱方程式の違い：熱方程式では、半群が平滑化するため、白色雑音でも、1 次元で $L^2$ の解が得られました（Proposition 4.1-1）。波動方程式の半群は平滑化せず、位置と速度のエネルギーを保存します（$\gamma = 0$ なら等長）)

### §6.2 楕円型SPDEと定常分布
**内容:** 確率的摂動を受けた楕円型作用素の理論

- **1. 楕円型の確率的方程式**
  - Definition 6.2-1 (楕円型 SPDE：$L$ を、固有値 $\lambda_k > 0$、固有関数 $e_k$ をもつ、$H$ 上の自己共役な正の作用素（たとえば、ディリクレ条件の $-\partial_x^2$）とし、$\eta$ を、$H$ 上の（円柱）ガウス雑音（白色雑音）とする。次の方程式を楕円型の確率的偏微分方程式という。 $Lu = \eta, \qquad u = L^{-1}\eta$ 解 $u$ は、平均 $0$ のガウス確率場で、共分散作用素は $L^{-2}$ である。固有関数展開では、$\displaystyle u = \displaystyle\sum_k\lambda_k^{-1}\eta_ke_k$（$\eta_k$ は独立な標準正規）である)
  - Example 6.2-1 (1 次元の楕円型方程式：$H = L^2(0, \pi)$、$L = -\partial_x^2$（ディリクレ条件）、$\lambda_k = k^2$ とする。$\displaystyle E\|u\|_{L^2}^2 = \displaystyle\sum_k\lambda_k^{-2} = \sum_k\frac{1}{k^4} = \frac{\pi^4}{90} \approx 1.0823$ で、有限である。$u$ は、微分方程式 $-u'' = \eta$（白色雑音）の解で、$u'$ がブラウン運動、$u$ がその積分にあたる)
  - Theorem 6.2-1 (楕円型方程式の解の存在：$L = -\Delta$（トーラス $\mathbb{T}^d = [0, 1]^d$ 上、定数モードを除く）とし、$\eta$ を白色雑音とする。このとき、$u = L^{-1}\eta$ が $L^2$ に値をもつ（$E\|u\|^2 < \infty$）ための必要十分条件は、$d \le 3$ である)
  - Proof (固有値は $\lambda_k = 4\pi^2|k|^2$（$k \in \mathbb{Z}^d \setminus \{0\}$）である)
  - Example 6.2-2 (次元と収束の数値：$d = 2$ のトーラスで、$\displaystyle\sum_{k \ne 0}\frac{1}{(4\pi^2|k|^2)^2} = \frac{1}{16\pi^4}\sum_{k \ne 0}|k|^{-4}$ は、約 $0.003867$ である（$|k_i| \le 400$ の和）。$d = 3$ では、$\displaystyle\sum|k|^{-4}$ は収束するが、$d = 4$ では、$\displaystyle\sum|k|^{-4}$ が、$\displaystyle\int^\infty r^{-1}\,dr$ のように対数発散する。$d = 4$ は、$\Phi^4$ 方程式の臨界次元（Example 5.6-1）と同じである)

- **2. ガウス自由場と確率的量子化**
  - Definition 6.2-2 (ガウス自由場：共分散作用素が $L^{-1}$ のガウス測度 $\mu_L = N(0, L^{-1})$ を、ガウス自由場（Gaussian free field）という。$L^2$ に値をもつための必要十分条件は、$\displaystyle \mathrm{Tr}\,L^{-1} = \displaystyle\sum_k\lambda_k^{-1} < \infty$ である（Theorem 1.1-1）)
  - Example 6.2-3 (1 次元のガウス自由場はブラウン橋：$L = -\partial_x^2$（$(0, \pi)$、ディリクレ条件）のとき、$\mu_L$ の共分散関数（グリーン関数）は $G(x, y) = \dfrac{\min(x, y)(\pi - \max(x, y))}{\pi}$ である。これは、区間 $[0, \pi]$ 上のブラウン橋の共分散で、$u$ は、ブラウン橋である。中点 $x = \pi/2$ での分散は、$G(\pi/2, \pi/2) = \dfrac{(\pi/2)(\pi/2)}{\pi} = \dfrac{\pi}{4} \approx 0.7854$ で、固有関数展開 $\displaystyle\sum_k\frac{2}{\pi}\frac{\sin^2(k\pi/2)}{k^2} = \frac{2}{\pi}\cdot\frac{\pi^2}{8}$ に一致する。$\displaystyle \mathrm{Tr}\,L^{-1} = \displaystyle\sum_kk^{-2} = \frac{\pi^2}{6} \approx 1.645 = E\|u\|^2$ である)
  - Theorem 6.2-2 (確率的量子化：$\mathrm{Tr}\,L^{-1} < \infty$ とする。方程式 $dX = -LX\,dt + \sqrt{2}\,dW$（$W$ は $H$ 上の円柱ウィーナー過程で、各モードに独立なブラウン運動 $\beta_k$ をもつ）の解は $H$ に値をもち、その不変な（定常）分布は $N(0, L^{-1})$ である)
  - Proof (各モード $x_k = \langle X, e_k\rangle$ は、$dx_k = -\lambda_kx_k\,dt + \sqrt{2}\,d\beta_k$ を満たす（オルンシュタイン＝ウーレンベック過程）)
  - Example 6.2-4 (確率的量子化の数値：$L = -\partial_x^2$（$(0, \pi)$）、$k = 1$ のモードで、$dx_1 = -x_1\,dt + \sqrt{2}\,d\beta_1$ とする。定常分散は $1/\lambda_1 = 1$ である。$x_1(0) = 0$ から出発すると、分散は $1 - e^{-2t}$ で、$t = 1$ のとき $0.8647$、$t = 3$ のとき $0.9975$ で、$1$ に収束する。$k = 2$ では、定常分散 $1/4$、$t = 1$ で $\dfrac{1 - e^{-8}}{4} \approx 0.2499$ で、ほぼ収束する。高い周波数のモードほど、平衡への緩和が速い)
  - Remark (楕円型方程式と熱方程式の結びつき：楕円型の方程式 $Lu = \eta$ の解（共分散 $L^{-2}$）と、熱方程式の定常状態（共分散 $L^{-1}$）は、異なるガウス場です。後者は、場の量子論のガウス自由場にあたり、$\Phi^4$ 方程式（§5.1）の線形部分の定常分布です)

### §6.3 不変測度の存在
**内容:** タイトネスとクリロフ＝ボゴリュボフの手法、コンパクト埋め込みの活用

- **1. マルコフ半群と不変測度**
  - Definition 6.3-1 (マルコフ半群と不変測度：方程式の解 $X^x(t)$（初期値 $x \in H$）に対して、有界連続関数 $\varphi$ のマルコフ半群 $P_t$ を、$P_t\varphi(x) = E[\varphi(X^x(t))]$ で定める。$P_t$ が $C_b(H)$ を $C_b(H)$ に写すとき、フェラー性（Feller property）をもつという。$H$ 上の確率測度 $\mu$ が不変測度（invariant measure）であるとは、すべての $t \ge 0$ と $\varphi \in C_b(H)$ について、$\displaystyle\int P_t\varphi\,d\mu = \int\varphi\,d\mu$ が成り立つことをいう)
  - Example 6.3-1 (オルンシュタイン＝ウーレンベック過程の不変測度：$dX = AX\,dt + dW$（$A$ は $Ae_k = -\lambda_ke_k$、$Qe_k = q_ke_k$、$\sum q_k/\lambda_k < \infty$）では、$P_t\varphi(x) = E[\varphi(S(t)x + W_A(t))]$ で、Theorem 3.2-1 により、$X^x(t) \to N(0, Q_\infty)$（$Q_\infty = \frac{1}{2}(-A)^{-1}Q$）である。各モードの定常分散は $\dfrac{q_k}{2\lambda_k}$ で、$\mu = N(0, Q_\infty)$ が不変測度である。$\lambda_k = k^2$、$q_k = 1$ のとき、第 1 モードの分散は $\dfrac{1}{2}$、$\displaystyle E\|x\|^2 = \displaystyle\sum_k\frac{1}{2k^2} = \frac{\pi^2}{12} \approx 0.8225$ である)

- **2. クリロフ＝ボゴリュボフの定理**
  - Theorem 6.3-1 (クリロフ＝ボゴリュボフ：$P_t$ がフェラー性をもつとする。ある $x \in H$ について、測度の族 $\displaystyle \mu_T = \dfrac{1}{T}\displaystyle\int_0^T\mathcal{L}(X^x(s))\,ds$（$T \ge 1$）が、タイト（任意の $\epsilon > 0$ に対して、コンパクト集合 $K$ が存在して、すべての $T$ で $\mu_T(K) \ge 1 - \epsilon$）であるとする。このとき、$P_t$ の不変測度が存在する)
  - Proof (プロホロフの定理（ポーランド空間 $H$ 上で、タイトな族は、弱収束する部分列をもつ）により、$T_n \to \infty$ で $\mu_{T_n} \to \mu$（弱収束）となる $\mu$ が存在する。$\varphi \in C_b(H)$ と $t > 0$ について、$P_t$ の半群性から、次の評価が成り立つ)
  - Example 6.3-2 (時間平均の評価：$|\varphi| \le 1$ の関数 $\varphi$ で、$t = 1$ のとき、評価の右辺は $\dfrac{2}{T}$ で、$T = 10,\ 100,\ 1000$ のとき、$0.2,\ 0.02,\ 0.002$ である。時間平均 $\mu_T$ が、$T$ が大きくなると、近似的に不変であることを定量的に表す)

- **3. タイトネスとコンパクト性**
  - Lemma 6.3-1 (コンパクトな埋め込み：$H = L^2(0, \pi)$、$V = H_0^1(0, \pi)$（$\displaystyle \|v\|_V^2 = \sum_kk^2a_k^2$、$v = \sum a_ke_k$）とする。このとき、集合 $K_R = \{v : \|v\|_V \le R\}$ は、$H$ でコンパクトである)
  - Proof ($H$ は完備なので、$K_R$ が全有界であることを示せばよい。$v \in K_R$ と $n \ge 1$ について、$\displaystyle\sum_{k > n}a_k^2 \le \frac{1}{n^2}\sum_{k > n}k^2a_k^2 \le \frac{R^2}{n^2}$ である)
  - Example 6.3-3 (コンパクト性の評価：$R = 10$、$n = 50$ のとき、$K_{10}$ の元の、第 $51$ 成分以降の $L^2$ ノルムの 2 乗は、$\dfrac{R^2}{n^2} = \dfrac{100}{2500} = 0.04$ 以下である。$n = 100$ では $0.01$ となり、周波数を上げると、残りの寄与が小さくなる)
  - Theorem 6.3-2 (非線形熱方程式の不変測度：$H = L^2(0, \pi)$ とし、$dX = (AX + F(X))\,dt + dW$（$A = \partial_x^2$）で、$F : H \to H$ がリプシッツ連続、かつ散逸的（$\langle F(x), x\rangle \le 0$）であり、$\mathrm{Tr}\,Q = \sum q_k < \infty$ とする。このとき、不変測度が存在する)
  - Proof (Theorem 4.2-1 により、解が存在し、初期値についてリプシッツ連続（グロンウォールの不等式による）なので、$P_t$ はフェラー性をもつ)
  - Example 6.3-4 (具体的な非線形項：$F(x) = -\arctan x$（各点ごと）は、リプシッツ連続（定数 $1$）で、$\displaystyle \langle F(x), x\rangle = -\displaystyle\int_0^\pi x(y)\arctan x(y)\,dy \le 0$ なので、Theorem 6.3-2 の条件を満たす。$q_k = k^{-2}$ のとき、$\mathrm{Tr}\,Q = \dfrac{\pi^2}{6}$ で、$\displaystyle \dfrac{1}{T}\displaystyle\int_0^TE\|X\|_V^2\,ds \le \dfrac{\pi^2}{12} \approx 0.8225$ である。$R = 3$ では $\mu_T(\|x\|_V > 3) \le \dfrac{0.8225}{9} \approx 0.0914$、$R = 10$ では $\dfrac{0.8225}{100} \approx 0.0082$ である。線形の場合（Example 6.3-1）の定常値 $\dfrac{1}{2}\mathrm{Tr}\,Q = 0.8225$ と同じ値が、評価の上限となっている)
  - Remark (不変測度の存在と一意性：クリロフ＝ボゴリュボフの定理は、不変測度の存在だけを保証し、一意性は示しません。一意でない例は、$A = 0$、$F = 0$、$W = 0$ の、自明な方程式で、すべての点が不動点で、不変測度が無数にあります)

### §6.4 一意性と指数混合
**内容:** 強フェラー性と既約性による不変測度の一意性定理、ドゥーブの定理

- **1. 強フェラー性と既約性**
  - Definition 6.4-1 (強フェラー性と既約性：遷移確率を $P_t(x, B) = P(X^x(t) \in B)$ とする。次の性質を定める。 $P_t$ が強フェラー（strong Feller）: すべての有界ボレル関数 $\varphi$ について、$P_t\varphi$ が連続である。；$P_t$ が既約（irreducible）: すべての $x \in H$、空でない開集合 $U$ について、$P_t(x, U) > 0$ である)
  - Example 6.4-1 (有限次元の場合：$H = \mathbb{R}$ で、$dx = -x\,dt + d\beta$ のとき、$P_t(x, \cdot) = N\bigl(e^{-t}x,\ \dfrac{1 - e^{-2t}}{2}\bigr)$ である。分散が正なので、$P_t(x, \cdot)$ は、$\mathbb{R}$ のすべての開集合に正の確率を与え（既約）、密度が $x$ に連続に依存するので、有界ボレル関数 $\varphi$ について、$P_t\varphi$ は連続（強フェラー）である)
  - Theorem 6.4-1 (ドゥーブの定理：$P_t$ が、ある $t > 0$ について、強フェラーかつ既約であるとする。このとき、不変測度は、存在すれば、高々 $1$ つである)
  - Proof (証明の概略を述べる。不変測度の全体は凸集合で、その端点（エルゴード的な測度）が互いに特異であることを使う)

- **2. オルンシュタイン＝ウーレンベック過程の強フェラー性**
  - Proposition 6.4-1 (OU 過程の強フェラー性：$dX = AX\,dt + dW$ で、各 $t > 0$ について $\displaystyle Q_t = \displaystyle\int_0^tS(r)QS(r)^*\,dr$ が単射で、$S(t)H \subset Q_t^{1/2}H$ とする。このとき、$P_t$ は強フェラー、かつ既約である。さらに、$x, x' \in H$ について、遷移確率の全変動距離は、次のように評価される。 $\|P_t(x, \cdot) - P_t(x', \cdot)\|_{TV} \le \frac{1}{\sqrt{2\pi}}\,\|Q_t^{-1/2}S(t)\|\,\|x - x'\|$)
  - Proof ($P_t(x, \cdot) = N(S(t)x, Q_t)$ である（Proposition 3.2-1）)
  - Example 6.4-2 (熱方程式の強フェラー定数：$H = L^2(0, \pi)$、$A = \partial_x^2$、$q_k = 1$（白色雑音）とする。各モードで、$Q_t$ の固有値は $\dfrac{1 - e^{-2k^2t}}{2k^2}$、$S(t)$ の固有値は $e^{-k^2t}$ で、$\displaystyle \|Q_t^{-1/2}S(t)\|^2 = \displaystyle\sup_k\frac{e^{-2k^2t}\cdot2k^2}{1 - e^{-2k^2t}} = \sup_k\frac{2k^2}{e^{2k^2t} - 1}$ である。$t = 0.05,\ 0.1,\ 0.5$ のとき、上限は $k = 1$ で達成され、約 $19.02,\ 9.033,\ 1.164$ で、平方根は $4.361,\ 3.006,\ 1.079$ である。全変動距離の評価の係数 $1/\sqrt{2\pi}$ をかけると、$1.740,\ 1.199,\ 0.430$ で、$\|x - x'\|$ が小さければ、遷移確率が近いことがわかる)

- **3. 指数混合**
  - Theorem 6.4-2 (指数混合の十分条件：$P_t$ が、強フェラーかつ既約で、あるリャプノフ関数 $\mathcal{V} \ge 1$（$\|x\| \to \infty$ のとき $\mathcal{V}(x) \to \infty$）と、$\gamma < 1$、$K > 0$ について、$P_t\mathcal{V} \le \gamma\mathcal{V} + K$ が成り立つとする。このとき、一意な不変測度 $\mu$ が存在して、$c > 0$、$C > 0$ について、次が成り立つ。 $\|P_t(x, \cdot) - \mu\|_{TV} \le C\,\mathcal{V}(x)\,e^{-ct}$)
  - Proof (証明の概略を述べる。リャプノフ関数の条件から、解は、大きな集合 $\{\mathcal{V} \le R\}$ に、頻繁に戻る。この集合の上で、強フェラー性と既約性から、遷移確率が共通の測度（マイナライゼーション）$P_t(x, \cdot) \ge \epsilon\nu(\cdot)$ を共有する（ドゥーブの定理の定量化）)
  - Example 6.4-3 (1 モードの全変動距離：$dx = -x\,dt + \sqrt{2}\,d\beta$ とし、不変測度は $N(0, 1)$ である。$P_t(x, \cdot) = N(e^{-t}x,\ 1 - e^{-2t})$ で、$x = 1$ のとき、数値積分による全変動距離は、$t = 1,\ 3,\ 5$ で、約 $0.1538,\ 0.01988,\ 0.00269$ である。$e^{-t}$ との比は、$0.418,\ 0.399,\ 0.399$ で、$1/\sqrt{2\pi} \approx 0.3989$ に近づく。したがって、収束は、$e^{-t}$ のオーダーの指数的な速さで、速度は、$A$ の最小の固有値 $\lambda_1 = 1$ で決まる)
  - Remark (平均の収束と分布の収束：この例で、分布の収束の速さが、平均の収束 $e^{-t}x$ の速さと同じ $e^{-\lambda_1t}$ になるのは、ガウス分布の場合の特徴です)

### §6.5 エルゴード理論との接続
**内容:** SPDEが生成するマルコフ半群のエルゴード性、スペクトルギャップ

- **1. スペクトルギャップ**
  - Definition 6.5-1 (スペクトルギャップ：$\mu$ を $P_t$ の不変測度とする。$P_t$ は $L^2(\mu)$ 上の縮小半群になる。ある $\lambda > 0$ について、すべての $\varphi \in L^2(\mu)$ と $t \ge 0$ で、次が成り立つとき、$P_t$ はスペクトルギャップ $\lambda$ をもつという。 $\left\|P_t\varphi - \int\varphi\,d\mu\right\|_{L^2(\mu)} \le e^{-\lambda t}\left\|\varphi - \int\varphi\,d\mu\right\|_{L^2(\mu)}$)
  - Example 6.5-1 (スペクトルギャップの意味：$\varphi$ が、$\mu$ について平均 $0$ のとき、$\|P_t\varphi\| \le e^{-\lambda t}\|\varphi\|$ である。$\lambda = 1$ のとき、$t = 1,\ 2,\ 3$ で、ノルムは、それぞれ $e^{-1} \approx 0.368$、$e^{-2} \approx 0.135$、$e^{-3} \approx 0.050$ 倍以下になる。分散（ノルムの 2 乗）では、$e^{-2t}$ 倍で、$t = 1$ のとき $0.1353$ である)

- **2. 1 次元のメーラー公式**
  - Proposition 6.5-1 (メーラー公式：$dx = -x\,dt + \sqrt{2}\,d\beta$ の、不変測度は $\mu = N(0, 1)$ である。マルコフ半群は、次の形に書ける。 $P_t\varphi(x) = E\left[\varphi\left(e^{-t}x + \sqrt{1 - e^{-2t}}\,Z\right)\right], Z \sim N(0, 1)$ エルミート多項式 $He_n$（$He_0 = 1$、$He_1(x) = x$、$He_2(x) = x^2 - 1$、$He_3(x) = x^3 - 3x$ など）は、$P_tHe_n = e^{-nt}He_n$ を満たす)
  - Proof (解は $\displaystyle x(t) = e^{-t}x + \sqrt{2}\displaystyle\int_0^te^{-(t-s)}\,d\beta(s)$ で、第 2 項は、平均 $0$、分散 $2\cdot\dfrac{1 - e^{-2t}}{2} = 1 - e^{-2t}$ の正規分布に従う)
  - Example 6.5-2 (エルミート多項式の減衰：$\varphi = He_1(x) = x$ のとき、$P_t\varphi = e^{-t}x$、分散は $e^{-2t}$ で、$t = 0.5,\ 1,\ 2$ のとき、$0.3679,\ 0.1353,\ 0.0183$ である。$\varphi = He_2(x) = x^2 - 1$（分散 $2$）のとき、$P_t\varphi = e^{-2t}(x^2 - 1)$、分散は $2e^{-4t}$ で、$t = 0.5,\ 1$ のとき $0.2707,\ 0.0366$ である。次数が高いほど、減衰が速い)

- **3. 無限次元の場合**
  - Theorem 6.5-1 (ガウス自由場のスペクトルギャップ：$L$ を固有値 $\lambda_1 \le \lambda_2 \le \cdots$（$\mathrm{Tr}\,L^{-1} < \infty$）をもつ作用素とし、$dX = -LX\,dt + \sqrt{2}\,dW$ の不変測度 $\mu = N(0, L^{-1})$ を考える。このとき、$P_t$ のスペクトルギャップは $\lambda_1$ である)
  - Proof (座標 $\xi_k = \sqrt{\lambda_k}\langle x, e_k\rangle$ は、$\mu$ のもとで、独立な標準正規変数である)
  - Example 6.5-3 (熱方程式の場合：$L = -\partial_x^2$（$(0, \pi)$）では、$\lambda_k = k^2$ で、スペクトルギャップは $\lambda_1 = 1$ である。$\varphi(x) = \xi_1 = \langle x, e_1\rangle$ のとき、$\|P_t\varphi\|^2 = e^{-2t}$ で、$t = 1,\ 2$ で $0.1353,\ 0.0183$ である。$\varphi = \xi_2 = 2\langle x, e_2\rangle$ のとき、$\|P_t\varphi\|^2 = e^{-8t}$ で、$t = 1$ で $3.35 \times 10^{-4}$ である。高い周波数のモードの揺らぎが先に消え、最後に残るのが第 1 モードである)
  - Theorem 6.5-2 (ポアンカレ不等式：$\mu = N(0, L^{-1})$ について、$D\varphi$ を $\varphi$ の勾配（フレシェ微分）とすると、滑らかな $\varphi \in L^2(\mu)$ について、次が成り立つ。 $\mathrm{Var}_\mu(\varphi) \le \frac{1}{\lambda_1}\int\|D\varphi\|_H^2\,d\mu$)
  - Proof ($\displaystyle \varphi = \displaystyle\sum_\alpha c_\alpha He_\alpha(\xi)$ と展開する)
  - Example 6.5-4 (ポアンカレ不等式の等号と余裕：$\varphi = \xi_1$（$\lambda_1 = 1$）のとき、$\mathrm{Var} = 1$、$\displaystyle\int\|D\varphi\|^2\,d\mu = \lambda_1 = 1$ で、$1 \le 1/\lambda_1 \cdot 1$ と、等号が成り立つ。$\varphi = \xi_2$ では、$\mathrm{Var} = 1$、$\displaystyle\int\|D\varphi\|^2\,d\mu = \lambda_2 = 4$ で、右辺は $4$ になり、不等式に余裕がある（$1 \le 4$）)
  - Remark (不変測度への収束と今後の課題：この節で得た、スペクトルギャップによる収束は、$L^2(\mu)$ ノルムの意味で、前の節の全変動距離の収束とは別の形ですが、どちらも、指数的です)

---

## Chapter 7: 展望と応用
**テーマ:** 確率的流体力学、確率的幾何学的流れ、機械学習との接続

### §7.1 確率的ナビエ＝ストークス方程式
**内容:** ナビエ＝ストークス方程式の定式化、2次元における大域解の存在、3次元の未解決問題

- **1. 方程式と非線形項**
  - Definition 7.1-1 (確率的ナビエ＝ストークス方程式：トーラス $\mathbb{T}^2 = [0, 2\pi)^2$ 上の、速度場 $u(t, x) \in \mathbb{R}^2$ と圧力 $p$ について、次の方程式を確率的ナビエ＝ストークス方程式（stochastic Navier–Stokes equation）という。 $du = \bigl(\nu\Delta u - (u \cdot \nabla)u - \nabla p\bigr)\,dt + dW, \qquad \nabla \cdot u = 0$ $\nu > 0$ は粘性係数、$W$ は、発散がない（$\nabla \cdot W = 0$）ベクトル場に値をもつ $Q$-ウィーナー過程である。発散がない場への射影（レレイの射影 $P$）で、圧力を消すと、$du = (\nu\Delta u - B(u, u))\,dt + dW$（$B(u, v) = P(u \cdot \nabla)v$）という、$H = \{u \in L^2 : \nabla \cdot u = 0\}$ 上の方程式になる)
  - Example 7.1-1 (テイラー＝グリーン渦：$\varphi(x, y) = (\sin x\cos y,\ -\cos x\sin y)$ とおく。$\nabla \cdot \varphi = \cos x\cos y - \cos x\cos y = 0$ で、$\Delta\varphi = -2\varphi$（固有値 $2$ の固有関数）である。対流項は、$(\varphi \cdot \nabla)\varphi = \dfrac{1}{2}(\sin 2x,\ \sin 2y) = \nabla\left(-\dfrac{\cos 2x + \cos 2y}{4}\right)$ と、勾配になる。したがって、$P(\varphi \cdot \nabla)\varphi = 0$ である。$\displaystyle \|\varphi\|_{L^2}^2 = \displaystyle\int_{\mathbb{T}^2}(\sin^2x\cos^2y + \cos^2x\sin^2y)\,dx\,dy = 2\pi^2$ である)
  - Proposition 7.1-1 (非線形項のエネルギー保存：$u$ が滑らかで、$\nabla \cdot u = 0$ のとき、次が成り立つ。 $\langle B(u, u), u\rangle = \int_{\mathbb{T}^2}\bigl((u \cdot \nabla)u\bigr) \cdot u\,dx = 0$)
  - Proof ($\displaystyle \bigl((u \cdot \nabla)u\bigr) \cdot u = \displaystyle\sum_{i,j}u_j(\partial_ju_i)u_i = \dfrac{1}{2}u \cdot \nabla|u|^2$ である)
  - Example 7.1-2 (テイラー＝グリーン渦のエネルギー：ノイズなしの方程式の解は、$u(t) = e^{-2\nu t}\varphi$（対流項が勾配なので、粘性の項だけが働く）である。エネルギーは $\|u(t)\|^2 = 2\pi^2e^{-4\nu t}$ で、$\nu = 0.1$、$t = 1$ のとき $2\pi^2e^{-0.4} \approx 13.23$ である。$\|\nabla u\|^2 = 2\|u\|^2$（固有値 $2$）なので、エネルギー等式 $\dfrac{d}{dt}\|u\|^2 = -2\nu\|\nabla u\|^2 = -4\nu\|u\|^2$ と整合する)

- **2. 2 次元の大域解**
  - Lemma 7.1-1 (ラディジェンスカヤの不等式：$\mathbb{T}^2$ 上の、平均 $0$ の関数 $u$ について、次が成り立つ。 $\|u\|_{L^4}^2 \le C\|u\|_{L^2}\|\nabla u\|_{L^2}$)
  - Proof (証明の概略を述べる。ソボレフの不等式 $H^{1/2} \subset L^4$（2 次元）と、補間 $\|u\|_{H^{1/2}}^2 \le \|u\|_{L^2}\|u\|_{H^1}$ を組み合わせる)
  - Theorem 7.1-1 (2 次元の確率的ナビエ＝ストークス方程式：$\mathrm{Tr}\,Q < \infty$ とする。このとき、任意の $u_0 \in H$ について、マイルド解（弱い意味の解）が、全時間で存在し、次のエネルギー等式が成り立つ。 $E\|u(t)\|^2 + 2\nu E\int_0^t\|\nabla u(s)\|^2\,ds = \|u_0\|^2 + t\,\mathrm{Tr}\,Q$)
  - Proof (証明の概略を述べる。ガレルキン近似 $u_n$（最初の $n$ 個のフーリエモード）に、伊藤の公式（Theorem 2.3-1）を適用する)
  - Example 7.1-3 (テイラー＝グリーン渦の確率版：ノイズを、渦のモード $\varphi$ の方向だけにとり、$W = \sigma\varphi\,\beta(t)$（$\beta$ は 1 次元ブラウン運動）とする。解を $u(t) = a(t)\varphi$ とおくと、対流項は勾配なので消え、$da = -2\nu a\,dt + \sigma\,d\beta$ という、オルンシュタイン＝ウーレンベック過程になる。$a$ の定常分散は $\dfrac{\sigma^2}{4\nu}$ で、エネルギーの定常値は $E\|u\|^2 = \|\varphi\|^2\dfrac{\sigma^2}{4\nu} = \dfrac{2\pi^2\sigma^2}{4\nu}$ である。$\nu = 0.1$、$\sigma = 1$ のとき、$a$ の分散は $2.5$、$E\|u\|^2 = 2\pi^2 \times 2.5 \approx 49.35$ である)
  - Remark (3 次元の場合と、乱流理論との関係：3 次元では、非線形項のエネルギー保存（Proposition 7.1-1）は成り立ちますが、ラディジェンスカヤの不等式の 3 次元版は、$\|u\|_{L^4}^4 \le C\|u\|\,\|\nabla u\|^3$ となり、評価が閉じません)

### §7.2 確率的幾何学的流れ
**内容:** 確率的リッチフロー・平均曲率流の定義と解析の現状

- **1. 曲線短縮流**
  - Definition 7.2-1 (曲線短縮流：平面の閉曲線 $\gamma(t, \cdot)$ が、法線方向に、曲率 $\kappa$ に等しい速さで動くとき、すなわち $\partial_t\gamma = \kappa N$（$N$ は曲線の内向きの単位法線ベクトル）を満たすとき、曲線短縮流（curve shortening flow）、または 1 次元の平均曲率流という。曲線が、座標 $x$ の関数のグラフ $y = u(t, x)$ で書けるとき、方程式は $\partial_tu = \dfrac{\partial_x^2u}{1 + (\partial_xu)^2}$ となる)
  - Example 7.2-1 (円の収縮：半径 $r(t)$ の円の曲率は $\kappa = 1/r$ なので、方程式は $\dot{r} = -\dfrac{1}{r}$、すなわち $\dfrac{d}{dt}(r^2) = -2$ である。解は $r(t)^2 = r_0^2 - 2t$ で、円は有限時間 $T = r_0^2/2$ で、1 点に縮んで消える。$r_0 = 1$ のとき $T = 0.5$ で、$t = 0.25$ での半径は $\sqrt{0.5} \approx 0.7071$ である。$r_0 = 2$ では $T = 2$ である)
  - Example 7.2-2 (グリム・リーパー：$u(t, x) = -t + \ln\cos x$（$|x| < \pi/2$）とおく。$\partial_tu = -1$、$\partial_xu = -\tan x$、$\partial_x^2u = -\sec^2x$ で、$1 + (\partial_xu)^2 = \sec^2x$ なので、$\dfrac{\partial_x^2u}{1 + (\partial_xu)^2} = -1$ となり、曲線短縮流の方程式を満たす。この曲線は、形を変えず、下向きに一定の速さ $1$ で動く、進行波解である)

- **2. 確率的な摂動**
  - Definition 7.2-2 (法線方向の一様な確率的摂動：$B$ を 1 次元ブラウン運動、$\sigma \ge 0$ とする。曲線 $\gamma$ が、すべての点で、同じ強さのノイズを法線方向に受けて動く、次の方程式を、確率的な曲線短縮流という。 $d\gamma = \kappa N\,dt + \sigma N\,dB(t)$)
  - Example 7.2-3 (円は円のまま動く：初期値が円（半径 $r_0$）のとき、各時刻で曲線は円のままで、半径 $r(t)$ だけが変わる。すべての点が、同じ法線方向（半径方向）に動くからである。半径は、$dr = -\dfrac{1}{r}\,dt + \sigma\,dB$ を満たす（$-B$ も標準ブラウン運動なので、ノイズの向きの符号は、分布に影響しない）)
  - Proposition 7.2-1 (半径の 2 乗の方程式：$s = r^2$ は、$r > 0$ の間、次の方程式を満たす。 $ds = (\sigma^2 - 2)\,dt + 2\sigma\sqrt{s}\,dB$)
  - Proof ($r > 0$ の間は、伊藤の公式（確率過程論の Theorem 4.2-1）を $f(r) = r^2$ に適用する)
  - Theorem 7.2-1 (消滅時刻の期待値の上界：$\sigma^2 < 2$ とし、$T = \inf\{t : r(t) = 0\}$ を、円が消える時刻とする。このとき、次が成り立つ。 $E[T] \le \frac{r_0^2}{2 - \sigma^2}$)
  - Proof (Proposition 7.2-1 から、$M_t = s_t + (2 - \sigma^2)t$ は、$t \le T$ で、局所マルチンゲールである（$ds$ の確率積分の項だけが残る）)
  - Example 7.2-4 (消滅時刻の上界の数値：$r_0 = 1$ とする。$\sigma = 0$（決定論）では、上界は $\dfrac{1}{2} = 0.5$ で、Example 7.2-1 の消滅時刻に等しい。$\sigma = 0.5$ では $\dfrac{1}{2 - 0.25} \approx 0.5714$、$\sigma = 1$ では $\dfrac{1}{2 - 1} = 1$、$\sigma = 1.2$ では $\dfrac{1}{2 - 1.44} \approx 1.786$ である。ノイズが強いほど、消滅時刻の上界は大きくなり、$\sigma^2 \to 2$ で発散する。参考に、$\sigma = 0.5$ について、時間刻み $10^{-3}$ のオイラー法で、$2 \times 10^4$ 本の経路の消滅時刻の平均を数値的に求めると、約 $0.5708$ で、上界 $0.5714$ とほぼ一致した（この数値計算は、等号が成り立つことの証明ではない）)
  - Remark (確率的幾何学的流れの現状：円のような対称性の高い解では、確率的な方程式が、1 次元の確率微分方程式に帰着し、上のように、厳密に調べられます。一般の曲線や曲面では、ノイズが点ごとに異なる（空間的に相関をもつ）とき、方程式は、確率的偏微分方程式になり、第 4 章の枠組みが使えます)

### §7.3 平均場SPDEとマッキーン＝ヴラソフ方程式
**内容:** 大数系の極限としてのマッキーン＝ヴラソフSPDE、粒子近似と伝播的カオスの概念

- **1. 粒子系とマッキーン＝ヴラソフ方程式**
  - Definition 7.3-1 (平均場の粒子系：$N$ 個の粒子 $X^1, \ldots, X^N$ が、次の方程式に従うとする。ここで、$\displaystyle m_N(t) = \dfrac{1}{N}\displaystyle\sum_{j=1}^NX^j(t)$ は粒子の平均で、$B^1, \ldots, B^N$ は独立なブラウン運動、初期値 $X^i(0)$ は独立同分布（平均 $m_0$、分散 $v_0$）で、$B^i$ と独立である。 $dX^i = -\bigl(X^i - m_N\bigr)\,dt + \sigma\,dB^i \qquad (i = 1, \ldots, N)$)
  - Example 7.3-1 (平均の動き：全粒子の平均は、$\displaystyle dm_N = \dfrac{1}{N}\displaystyle\sum_i\bigl(-(X^i - m_N)\bigr)dt + \sigma\,d\bar{B}$ で、$\displaystyle\sum_i(X^i - m_N) = 0$ なので、ドリフトが消え、$dm_N = \sigma\,d\bar{B}$（$\displaystyle \bar{B} = \frac{1}{N}\sum_jB^j$）となる。$\bar{B}(t)$ の分散は $t/N$ なので、$E|m_N(t) - m_0|^2 = \dfrac{v_0 + \sigma^2t}{N}$ である。$v_0 = \sigma = 1$、$t = 1$ のとき、$N = 10,\ 100,\ 1000$ で、$0.2,\ 0.02,\ 0.002$ である)
  - Definition 7.3-2 (マッキーン＝ヴラソフ方程式：粒子 $\tilde{X}$ が、自分自身の分布の平均 $E[\tilde{X}(t)]$ を使う、次の方程式を、マッキーン＝ヴラソフ方程式（McKean–Vlasov equation）という。 $d\tilde{X} = -\bigl(\tilde{X} - E[\tilde{X}(t)]\bigr)\,dt + \sigma\,dB$)
  - Example 7.3-2 (マッキーン＝ヴラソフ方程式の解：平均 $\tilde{m}(t) = E[\tilde{X}(t)]$ は、$\dfrac{d\tilde{m}}{dt} = -(\tilde{m} - \tilde{m}) = 0$ を満たし、$\tilde{m}(t) = m_0$ である。したがって、$\tilde{X}$ は、$d\tilde{X} = -(\tilde{X} - m_0)\,dt + \sigma\,dB$ の、オルンシュタイン＝ウーレンベック過程で、分散は $v(t) = \dfrac{\sigma^2}{2} + \left(v_0 - \dfrac{\sigma^2}{2}\right)e^{-2t}$ である。$v_0 = \sigma = 1$ のとき、$t = 0.5,\ 1,\ 2$ で、約 $0.6839,\ 0.5677,\ 0.5092$ で、$\dfrac{\sigma^2}{2} = 0.5$ に収束する)

- **2. 伝播的カオス**
  - Theorem 7.3-1 (伝播的カオス：$\tilde{X}^i$ を、同じ初期値 $X^i(0)$ と同じブラウン運動 $B^i$ で駆動した、マッキーン＝ヴラソフ方程式の解とする。このとき、すべての $i$ と $t \ge 0$ について、次が成り立つ。 $E\bigl|X^i(t) - \tilde{X}^i(t)\bigr|^2 \le \frac{(v_0 + \sigma^2t)\,(1 - e^{-t})^2}{N}$)
  - Proof (差 $D^i = X^i - \tilde{X}^i$ は、$dD^i = -(X^i - m_N)\,dt + (\tilde{X}^i - m_0)\,dt = -D^i\,dt + (m_N - m_0)\,dt$、$D^i(0) = 0$ を満たす（ブラウン運動の項は、共通なので消える）)
  - Example 7.3-3 (誤差の数値：$v_0 = \sigma = 1$、$t = 1$ のとき、右辺は $\dfrac{2 \times (1 - e^{-1})^2}{N} \approx \dfrac{0.7992}{N}$ で、$N = 10,\ 100,\ 1000$ のとき、$0.0799,\ 0.00799,\ 0.000799$ である。誤差は、$N$ に反比例して小さくなる。$k$ 個の粒子の組については、各粒子の誤差の和で、$\dfrac{0.7992k}{N}$ 以下である。極限の粒子 $\tilde{X}^1, \ldots, \tilde{X}^k$ は、独立同分布なので、$k$ 個の粒子の同時分布は、$N \to \infty$ で、積測度に近づく。これが、伝播的カオスである)

- **3. 共通ノイズと確率的偏微分方程式**
  - Example 7.3-4 (共通ノイズ：$dX^i = -(X^i - m_N)\,dt + \sigma\,dB^i + \eta\,dW$ とする。平均は $dm_N = \sigma\,d\bar{B} + \eta\,dW$ で、$N \to \infty$ で $\sigma\,d\bar{B}$ が消え、$m(t) = m_0 + \eta W(t)$ となる。極限の分布は、$W$ を与えると、平均 $m(t)$、分散 $v(t)$（Example 7.3-2 と同じ）のガウス分布 $N(m(t), v(t))$ で、確率的に動く。Theorem 7.3-1 と同じ連成で、誤差は同じ評価（$\eta$ は連成の差に現れない）で抑えられる。$\eta = 0.5$、$t = 1$ では、$m(1)$ は、平均 $m_0$、分散 $0.25$ の正規分布に従う)
  - Proposition 7.3-1 (平均場の確率的偏微分方程式：Example 7.3-4 の密度 $\rho_t(x)$ は、次のマッキーン＝ヴラソフ型の確率的偏微分方程式の弱い形で書いたモーメントの方程式（平均と分散）を満たす。ここで、$m_t = \displaystyle\int x\rho_t(x)\,dx$ である。 $d\rho = \left[\frac{\sigma^2 + \eta^2}{2}\,\partial_x^2\rho + \partial_x\bigl((x - m_t)\rho\bigr)\right]dt \quad - \eta\,\partial_x\rho\,dW$)
  - Proof (テスト関数 $f$ について、$\mu_t(f) = \displaystyle\int f\rho_t\,dx$ とおくと、方程式から、$d\mu_t(f) = \mu_t\left(\dfrac{\sigma^2 + \eta^2}{2}f'' - (x - m_t)f'\right)dt + \eta\,\mu_t(f')\,dW$ である)
  - Remark (平均場の理論の広がり：ここで扱った例は、平均への線型な引力で、厳密に解けましたが、一般のマッキーン＝ヴラソフ方程式は、粒子間の相互作用が非線形（たとえば、粒子が互いに反発する）で、分布の方程式は、非線形な偏微分方程式になります)

### §7.4 数理ファイナンスへの接続
**内容:** 確率ボラティリティモデルのSPDE的定式化、無限次元ヒース＝ジャロー＝モートン方程式

- **1. HJM モデルとドリフト条件**
  - Definition 7.4-1 (先渡し金利と割引債：時刻 $t$ に観察される、満期 $T$ の瞬間先渡し金利 $f(t, T)$（$t \le T$）と、短期金利 $r_t = f(t, t)$、満期 $T$ の割引債の価格 $P(t, T)$、マネー・マーケット勘定 $B_t$ を、次で定める。 $P(t, T) = \exp\left(-\int_t^Tf(t, u)\,du\right), B_t = \exp\left(\int_0^tr_s\,ds\right)$ HJM モデル（Heath–Jarrow–Morton model）は、各満期 $T$ について、先渡し金利が $df(t, T) = \alpha(t, T)\,dt + \sigma(t, T)\,dW_t$（$W$ は 1 次元ブラウン運動）に従うモデルである)
  - Example 7.4-1 (ホー＝リーモデル：ボラティリティが定数 $\sigma(t, T) = \sigma$ のとき、ホー＝リーモデル（Ho–Lee model）という。たとえば $\sigma = 0.01$（年率 $1\%$）とする。先渡し金利は、すべての満期で、同じブラウン運動 $W$ に、同じ強さ $\sigma$ で動く（曲線全体の平行移動）)
  - Theorem 7.4-1 (HJM のドリフト条件：割引債の価格を、$B$ で割った $P(t, T)/B_t$ が、すべての満期 $T$ で、（リスク中立測度のもとでの）マルチンゲールであることと、次の関係は同値である。 $\alpha(t, T) = \sigma(t, T)\int_t^T\sigma(t, u)\,du$)
  - Proof ($\displaystyle A(t, T) = \displaystyle\int_t^T\alpha(t, u)\,du$、$\displaystyle S(t, T) = \displaystyle\int_t^T\sigma(t, u)\,du$ とおく)
  - Example 7.4-2 (ホー＝リーモデルのドリフト：$\sigma(t, T) = \sigma$（定数）のとき、$\alpha(t, T) = \sigma^2(T - t)$ である。$\sigma = 0.01$ では、$T - t = 10$ 年で $\alpha = 10^{-4} \times 10 = 0.001$ である。確認すると、$S(t, T) = \sigma(T - t)$、$T - t = 5$ のとき $S = 0.05$、$\displaystyle A = \displaystyle\int_0^5\sigma^2x\,dx = \dfrac{\sigma^2 \cdot 25}{2} = 0.00125 = \dfrac{1}{2}S^2$ である)
  - Example 7.4-3 (バシチェック型のボラティリティ：$\sigma(t, T) = \sigma e^{-a(T - t)}$（満期が遠いほどボラティリティが小さい）のとき、$S(t, T) = \dfrac{\sigma(1 - e^{-ax})}{a}$（$x = T - t$）で、$\alpha = \sigma^2e^{-ax}\dfrac{1 - e^{-ax}}{a}$ である。$\sigma = 0.01$、$a = 0.1$ のとき、$x = 1,\ 5,\ 10$ で、$\alpha \approx 8.61 \times 10^{-5},\ 2.387 \times 10^{-4},\ 2.325 \times 10^{-4}$ である。ドリフトは、$x = 5$ 付近で最大になる)

- **2. 確率的偏微分方程式としての定式化**
  - Definition 7.4-2 (ムジエラの表示：$r_t(x) = f(t, t + x)$（$x \ge 0$）とおく。これを、ムジエラの表示（Musiela parametrization）という。HJM の方程式は、$x$ についての関数 $r_t$ の、次の確率的発展方程式になる。 $dr_t = \bigl(\partial_xr_t + \alpha(t, \cdot)\bigr)\,dt + \sigma(t, \cdot)\,dW_t$ ここで、$\partial_x$ は、満期方向の微分である)
  - Example 7.4-4 ($\partial_x$ の生成する半群：$A = \partial_x$ が生成する半群は、平行移動 $S(t)g(x) = g(x + t)$ である。実際、$\dfrac{d}{dt}S(t)g = g'(x + t) = \partial_xS(t)g$ である。この半群は、熱方程式の半群と異なり、平滑化の効果をもたない（$g$ が連続でなければ、$S(t)g$ も連続でない）。また、自己共役でもなく、$\|S(t)g\|_{L^2(0, \infty)}$ は、$t$ とともに、減少する（左側が切り落とされる）。適切な重みつきのソボレフ空間では、強連続半群になり、第 3 章のマイルド解の枠組みが使える)
  - Proposition 7.4-1 (マイルド解の表示：ドリフトとボラティリティが、時間に依存しない関数 $\alpha(x)$、$\sigma(x)$ のとき、方程式のマイルド解は、次で与えられる。 $r_t = S(t)r_0 + \int_0^tS(t - s)\alpha\,ds + \int_0^tS(t - s)\sigma\,dW_s$)
  - Proof (Definition 3.2-1 のマイルド解の定義に、$A = \partial_x$、$F = \alpha$（定数）、$B = \sigma$（定数）を代入すると、そのまま式になる)
  - Example 7.4-5 (ホー＝リーモデルのマイルド解：ホー＝リーモデルで、$\sigma(x) = \sigma$、$\alpha(x) = \sigma^2x$ とする。マイルド解の公式に代入すると、$S(t)r_0(x) = r_0(x + t)$、$\displaystyle\int_0^tS(t - s)\alpha\,ds = \int_0^t\sigma^2(x + t - s)\,ds = \sigma^2\left(xt + \frac{t^2}{2}\right)$、$\displaystyle\int_0^tS(t - s)\sigma\,dW_s = \sigma W_t$ なので、次が成り立つ。 $r_t(x) = r_0(x + t) + \sigma^2\left(xt + \frac{t^2}{2}\right) + \sigma W_t$ 初期の金利曲線が、水平な $r_0 \equiv 0.03$ のとき、$t = 1$、$x = 2$ で、$r_1(2) = 0.03 + 10^{-4} \times 2.5 + 0.01W_1 = 0.03025 + 0.01W_1$ である。曲線全体が、$\sigma W_t$ だけ平行に移動する)
  - Remark (確率的ボラティリティと無限次元のノイズ：ここでは、1 次元のブラウン運動で、すべての満期が同じノイズを受ける、簡単な場合を扱いました)
