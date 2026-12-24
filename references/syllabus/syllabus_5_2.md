# 5-2: 偏微分方程式

**前提科目:** 3-6（変分法）、4-1（関数解析）

---

## Chapter 1: ソボレフ空間
**テーマ:** 弱微分・$W^{k,p}$空間・埋め込み定理・トレース定理

### §1.1 弱微分の定義
**内容:** 分布の意味での微分、テスト関数と積分による弱微分の定義

- **1. 部分積分の公式から弱微分へ**
  - Definition 1.1-1 (弱微分：$u \in L^1_{\mathrm{loc}}(\Omega)$ とし、$\alpha$ を多重指数とする。$v \in L^1_{\mathrm{loc}}(\Omega)$ が $u$ の $\alpha$ 階の弱微分（weak derivative）であるとは、すべてのテスト関数 $\varphi \in C_c^\infty(\Omega)$ に対して、次が成り立つことをいう。 $\int_\Omega u\,\partial^\alpha\varphi\, dx = (-1)^{|\alpha|}\int_\Omega v\,\varphi\, dx$ このとき、$v = D^\alpha u$ と書く)
  - Example 1.1-1 ($|x|$ の弱微分：$\Omega = (-1, 1)$、$u(x) = |x|$ とする。テスト関数 $\varphi$ に対し、$x = 0$ で積分区間を分けて部分積分すると、$\varphi(\pm1) = 0$ により、次を得る。 $\int_{-1}^1|x|\varphi'\, dx = \Bigl[-x\varphi\Bigr]_{-1}^0 + \int_{-1}^0\varphi\, dx \quad + \Bigl[x\varphi\Bigr]_0^1 - \int_0^1\varphi\, dx = -\int_{-1}^1\operatorname{sgn}(x)\,\varphi\, dx$ よって、$|x|$ の弱微分は符号関数 $\operatorname{sgn}x$ である。$x = 0$ での値は、積分に影響しないので、測度 $0$ の集合の違いは無視される)
  - Example 1.1-2 (ヘヴィサイド関数は弱微分をもたない：$\Omega = (-1, 1)$、$H = \mathbf{1}_{[0, 1)}$ とする。$H$ が弱微分 $v \in L^1_{\mathrm{loc}}$ をもつと仮定すると、$\displaystyle \int H\varphi'\, dx = \int_0^1\varphi'\, dx = -\varphi(0)$ により、すべての $\varphi$ について、次が成り立つ。 $\int_{-1}^1v\varphi\, dx = \varphi(0)$ 台が $0$ を含まない $\varphi$ を考えると、$v = 0$ がほとんどすべての $x \ne 0$ で成り立つ。したがって $v = 0$ a.e. で、すべての $\varphi$ について $\varphi(0) = 0$ となるが、これは矛盾である。ヘヴィサイド関数の微分は、関数ではなく、ディラックのデルタ（超関数）になる)
  - Lemma 1.1-1 (変分学の基本補題：$u \in L^1_{\mathrm{loc}}(\Omega)$ がすべての $\varphi \in C_c^\infty(\Omega)$ について $\displaystyle \int_\Omega u\varphi\, dx = 0$ を満たすならば、ほとんどすべての $x$ で $u(x) = 0$ である)
  - Proof (ルベーグの微分定理（3-3 測度論の Theorem 6.3-2）により、ほとんどすべての $x \in \Omega$ はルベーグ点、すなわち、$\displaystyle \lim_{r \to 0}\dfrac{1}{|B(x, r)|}\int_{B(x, r)}|u(y) - u(x)|\, dy = 0$ を満たす)
  - Proposition 1.1-1 (弱微分の一意性と整合性：(1) $u$ の $\alpha$ 階の弱微分は、存在すれば、ほとんどすべての点を除いて一意である。 (2) $u \in C^{|\alpha|}(\Omega)$ ならば、古典的な偏導関数 $\partial^\alpha u$ が、$u$ の $\alpha$ 階の弱微分である)
  - Proof ((1) $v, \tilde{v}$ が弱微分ならば、すべての $\varphi$ について $\displaystyle \int(v - \tilde{v})\varphi\, dx = 0$ なので、Lemma 1.1-1 により、$v = \tilde{v}$ a.e. である)
  - Example 1.1-3 (2 変数の例：$\Omega = \mathbb{R}^2$、$u(x, y) = |x|$ とする。$\varphi \in C_c^\infty(\mathbb{R}^2)$ に対し、フビニの定理により、$y$ を固定して $x$ の積分を、Example 1.1-1 と同様に部分積分すると、次を得る。 $\int_{\mathbb{R}^2}|x|\,\partial_x\varphi\, dx\,dy = -\int_{\mathbb{R}^2}\operatorname{sgn}(x)\,\varphi\, dx\,dy$ また、$\partial_yu$ については、$\displaystyle \int|x|\partial_y\varphi\, dy = 0$（$\varphi$ の台がコンパクト）なので、弱微分は $\partial_yu = 0$ である。よって、弱勾配は $\nabla u = (\operatorname{sgn}x, 0)$ で、$u$ は $x = 0$ の直線上でなめらかでないが、弱微分は $L^\infty$ に属する)

- **2. 弱微分の演算と、1 次元での特徴づけ**
  - Proposition 1.1-2 (積の規則：$u \in L^1_{\mathrm{loc}}(\Omega)$ が弱微分 $\partial_iu \in L^1_{\mathrm{loc}}$ をもち、$\zeta \in C^\infty(\Omega)$ とする。このとき、積 $\zeta u$ も弱微分をもち、次が成り立つ。 $\partial_i(\zeta u) = \zeta\,\partial_iu + u\,\partial_i\zeta$)
  - Proof ($\varphi \in C_c^\infty(\Omega)$ に対し、$\zeta\varphi \in C_c^\infty(\Omega)$ である。弱微分の定義を $\zeta\varphi$ に使うと、次を得る)
  - Proposition 1.1-3 (1 次元での特徴づけ：$I = (a, b)$ を区間とし、$u \in L^1_{\mathrm{loc}}(I)$ とする。$u$ が弱微分 $v \in L^1_{\mathrm{loc}}(I)$ をもつならば、$x_0 \in I$ と定数 $c$ があって、ほとんどすべての $x$ で次が成り立つ。 $u(x) = c + \int_{x_0}^xv(t)\, dt$ 特に、$u$ は（修正により）絶対連続な関数に等しい)
  - Proof ($\displaystyle w(x) = \displaystyle \int_{x_0}^xv(t)\, dt$ とおく。$w$ は絶対連続で、ほとんどすべての点で $w' = v$ である。$\varphi \in C_c^\infty(I)$ に対し、フビニの定理により、次が成り立つ)
  - Remark (弱微分と超関数の微分：弱微分は、超関数（分布）の微分の特別な場合です)

### §1.2 ソボレフ空間$W^{k,p}$の定義とノルム
**内容:** 弱微分を用いた$W^{k,p}$の構成、完備性の証明

- **1. ソボレフ空間の定義**
  - Definition 1.2-1 (ソボレフ空間 $W^{k,p}(\Omega)$：ソボレフ空間（Sobolev space）$W^{k,p}(\Omega)$ を、$|\alpha| \le k$ をみたすすべての $\alpha$ について、弱微分 $D^\alpha u$ が存在し、$D^\alpha u \in L^p(\Omega)$ となる関数 $u \in L^p(\Omega)$ の全体とする。そのノルムを、次で定める。 $\|u\|_{W^{k,p}} = \Bigl(\sum_{|\alpha| \le k}\|D^\alpha u\|_{L^p}^p\Bigr)^{1/p} \qquad (1 \le p < \infty)$ $p = \infty$ では、$\displaystyle \|u\|_{W^{k,\infty}} = \displaystyle \max_{|\alpha| \le k}\|D^\alpha u\|_{L^\infty}$ とする。$p = 2$ のとき、$H^k(\Omega) = W^{k,2}(\Omega)$ と書き、内積 $\displaystyle \langle u, v\rangle_{H^k} = \sum_{|\alpha| \le k}\int_\Omega D^\alpha u\,\overline{D^\alpha v}\, dx$ を入れる)
  - Example 1.2-1 (ノルムの計算：$\Omega = (-1, 1)$、$u(x) = |x|$ とする。弱微分は $u' = \operatorname{sgn}x$（Example 1.1-1）なので、$u \in H^1(-1, 1)$ で、次を得る。 $\|u\|_{H^1}^2 = \int_{-1}^1x^2\, dx + \int_{-1}^11\, dx = \frac{2}{3} + 2 = \frac{8}{3}$ また、$W^{1,\infty}$ のノルムは、$\max(\|u\|_\infty, \|u'\|_\infty) = \max(1, 1) = 1$ である)
  - Example 1.2-2 (べき関数 $|x|^\beta$：$B = B(0, 1) \subset \mathbb{R}^n$ とし、実数 $\beta \ne 0$ に対し、$u(x) = |x|^\beta$ とおく。次が成り立つ。 $u \in W^{1,p}(B) \iff \beta > 1 - \frac{n}{p}$ 実際、$x \ne 0$ では、古典的な勾配 $\nabla u = \beta|x|^{\beta-2}x$ で、$|\nabla u| = |\beta||x|^{\beta-1}$ である。極座標で、$\displaystyle \int_B|x|^{(\beta-1)p}\, dx = |S^{n-1}|\int_0^1r^{(\beta-1)p+n-1}\, dr$ は、$(\beta - 1)p + n > 0$ のときに限り有限なので、$\beta > 1 - n/p$ が必要十分である。この条件のもとで、古典的な勾配が弱勾配でもあることは、小球 $B(0, \varepsilon)$ を除いて部分積分し、境界項が $\|\varphi\|_\infty\varepsilon^\beta|S^{n-1}|\varepsilon^{n-1} \to 0$（$\beta + n - 1 > 0$ による）となることから従う。たとえば、$n = 3$、$p = 2$ では、$\beta > -1/2$ なので、$u = |x|^{-1/4}$ は $H^1(B)$ に属するが、原点で有界でなく、連続でもない)
  - Definition 1.2-2 (空間 $W_0^{k,p}(\Omega)$：$C_c^\infty(\Omega)$ の $W^{k,p}(\Omega)$ での閉包を、$W_0^{k,p}(\Omega)$ と書く。$p = 2$ では、$H_0^k(\Omega) = W_0^{k,2}(\Omega)$ である)
  - Example 1.2-3 (区間での $H_0^1$ の元：$\Omega = (0, 1)$、$u(x) = x(1 - x)$ とする。$\psi \in C^\infty(\mathbb{R})$ を、$t \le 1$ で $0$、$t \ge 2$ で $1$、$0 \le \psi \le 1$ とし、$\chi_m(x) = \psi(mx)\psi(m(1 - x))$ とおく。$\chi_mu \in C_c^\infty(0, 1)$ である。 $1 - \chi_m$ の台は端点の近傍（長さ $2/m$ の 2 つの区間）に含まれ、$u'$ は有界なので、$\|(1 - \chi_m)u'\|_2 \to 0$ である。さらに、$|\chi_m'| \le Cm$ で、$\chi_m'$ の台上で $|u| \le 2/m$ なので、次を得る。 $\|\chi_m'u\|_2^2 \le (Cm)^2\Bigl(\frac{2}{m}\Bigr)^2\cdot\frac{2}{m} \to 0$ よって、$\chi_mu \to u$ が $H^1$ で成り立ち、$u \in H_0^1(0, 1)$ である)

- **2. 完備性と反射性**
  - Theorem 1.2-1 (ソボレフ空間の完備性：$W^{k,p}(\Omega)$ は、バナッハ空間である。$H^k(\Omega)$ はヒルベルト空間で、$W_0^{k,p}(\Omega)$ はそれらの閉部分空間である)
  - Proof (ノルムの公理は、ミンコフスキーの不等式（3-3 測度論の Theorem 4.3-2）から従う。完備性を示すため、$(u_m)$ を $W^{k,p}$ のコーシー列とする)
  - Theorem 1.2-2 (可分性と反射性：$1 \le p < \infty$ のとき、$W^{k,p}(\Omega)$ は可分である。$1 < p < \infty$ のとき、$W^{k,p}(\Omega)$ と $W_0^{k,p}(\Omega)$ は反射的である)
  - Proof ($N$ を、$|\alpha| \le k$ をみたす多重指数の個数とする。写像 $T: W^{k,p}(\Omega) \to (L^p(\Omega))^N$ を、$Tu = (D^\alpha u)_{|\alpha| \le k}$ で定める)
  - Remark (ソボレフ空間の位置づけ：反射性は、有界列が弱収束する部分列をもつ（4-1 関数解析の Theorem 5.4-4）ことを保証するので、第 5 章の変分法の直接法で本質的に使われます。$p = 1$ と $p = \infty$ では、反射性が成り立ちません)

### §1.3 近似定理と密度
**内容:** 滑らかな関数の稠密性定理、コンパクト台をもつ関数による近似

- **1. 軟化子による局所的な近似**
  - Lemma 1.3-1 (軟化子による近似：$u \in W^{k,p}(\Omega)$（$1 \le p < \infty$）とする。このとき、次が成り立つ。 (1) $u_\varepsilon \in C^\infty(\Omega_\varepsilon)$ で、$\Omega_\varepsilon$ 上で $D^\alpha u_\varepsilon = \eta_\varepsilon * D^\alpha u$（$|\alpha| \le k$）である。 (2) $\Omega$ にコンパクトに含まれる任意の開集合 $V$ について、$\varepsilon \to 0$ のとき、$V$ 上で $u_\varepsilon \to u$ が、$W^{k,p}(V)$ のノルムで成り立つ)
  - Proof ((1) $x \in \Omega_\varepsilon$ とする)
  - Example 1.3-1 ($|x|$ の軟化：$\Omega = (-1, 1)$、$u(x) = |x|$ とする。$|x| \ge \varepsilon$ では、$\eta_\varepsilon * u = u$ である（$u$ は、$|x| \ge \varepsilon$ の近傍で線形で、軟化子が偶関数だから）。$|x| < \varepsilon$ でも、$|u_\varepsilon - u| \le \varepsilon$ で、$u_\varepsilon' = \eta_\varepsilon * \operatorname{sgn}$ の絶対値は $1$ 以下である。したがって、次を得る。 $\|u_\varepsilon - u\|_{H^1(-1/2, 1/2)}^2 \le 2\varepsilon^2 + 2\varepsilon\cdot4 \to 0$ ここで、$u_\varepsilon' - u'$ は $|x| < \varepsilon$ の外で $0$ で、内で絶対値が $2$ 以下であることを使った。$u_\varepsilon$ は $C^\infty$ 級なので、折れ曲がりが、なめらかな関数でおきかえられている)

- **2. 大域的な近似**
  - Theorem 1.3-1 (マイヤーズ＝セリンの定理：$1 \le p < \infty$ とする。$C^\infty(\Omega) \cap W^{k,p}(\Omega)$ は、$W^{k,p}(\Omega)$ で稠密である。すなわち、$u \in W^{k,p}(\Omega)$ と $\delta > 0$ に対し、$v \in C^\infty(\Omega) \cap W^{k,p}(\Omega)$ で、$\|u - v\|_{W^{k,p}} < \delta$ をみたすものがある)
  - Proof ($j \ge 1$ に対し、$\Omega_j = \{x \in \Omega : |x| < j,\ \operatorname{dist}(x, \partial\Omega) > 1/j\}$ とおき、$\Omega_0 = \Omega_{-1} = \emptyset$、$V_j = \Omega_{j+1}\setminus\overline{\Omega_{j-1}}$（$j \ge 1$）とする)
  - Theorem 1.3-2 (全空間での稠密性：$1 \le p < \infty$ のとき、$W_0^{k,p}(\mathbb{R}^n) = W^{k,p}(\mathbb{R}^n)$ である。すなわち、$C_c^\infty(\mathbb{R}^n)$ は $W^{k,p}(\mathbb{R}^n)$ で稠密である)
  - Proof ($\zeta \in C_c^\infty(\mathbb{R}^n)$ を、$|x| \le 1$ で $1$、$|x| \ge 2$ で $0$ とし、$\zeta_R(x) = \zeta(x/R)$ とおく)
  - Theorem 1.3-3 (境界までの近似：$\Omega$ を有界な開集合で、境界 $\partial\Omega$ が $C^1$ 級とする。$1 \le p < \infty$ のとき、$C^\infty(\bar{\Omega})$（$\bar{\Omega}$ の近傍で定義された $C^\infty$ 関数の制限）は、$W^{k,p}(\Omega)$ で稠密である)
  - Proof ((概略) 境界上の各点 $x_0$ の近傍で、$\Omega$ が、$C^1$ 級のグラフ $x_n > \gamma(x')$ の上側にあるように座標をとる。1 の分解で、$u$ を、各近傍に台をもつ関数 $\zeta_ju$ の和に分ける)
  - Proposition 1.3-1 (連鎖律と正部分：$u \in W^{1,p}_{\mathrm{loc}}(\Omega)$（$1 \le p < \infty$）とする。 (1) $G \in C^1(\mathbb{R})$ で $G'$ が有界ならば、$G(u) \in W^{1,p}_{\mathrm{loc}}$ で、$\nabla G(u) = G'(u)\nabla u$ である。 (2) $u^+ \in W^{1,p}_{\mathrm{loc}}$ で、次が成り立つ。 $\nabla u^+ = \begin{cases}\nabla u & (u > 0) \\ 0 & (u \le 0)\end{cases}$)
  - Proof ((1) $V$ を $\Omega$ にコンパクトに含まれる開集合とし、$|G'| \le M$ とする。Lemma 1.3-1 により、$u_\varepsilon \to u$ が $W^{1,p}(V)$ で成り立つので、部分列で、ほとんどすべての点で $u_\varepsilon \to u$ である)
  - Example 1.3-2 (正部分の勾配：$\Omega = (-1, 1)$、$u(x) = x$ とする。$u^+(x) = \max(x, 0)$ の弱微分は、Proposition 1.3-1 (2) により、$\mathbf{1}_{\{x > 0\}}$ である。$u^- = \max(-x, 0)$ の弱微分は $-\mathbf{1}_{\{x < 0\}}$ なので、$|x| = u^+ + u^-$ の弱微分は $\mathbf{1}_{\{x > 0\}} - \mathbf{1}_{\{x < 0\}} = \operatorname{sgn}x$ で、Example 1.1-1 と一致する)
  - Remark (近似定理の使い方と限界：近似定理は、「なめらかな関数について成り立つ性質が、ソボレフ空間の元でも成り立つ」ことを示す標準的な道具で、次の節以降の埋め込み定理やトレース定理の証明で、くり返し使います。Theorem 1.3-3 は、境界が $C^1$ 級という条件が必要です)

### §1.4 ソボレフの埋め込み定理
**内容:** $W^{k,p}$から$C^m$や$L^q$への連続埋め込みの条件と証明

- **1. 指数はスケーリングで決まる**
  - Proposition 1.4-1 (ソボレフ指数：$1 \le p < n$ とする。$u \in C_c^1(\mathbb{R}^n)$ すべてに対して、$u$ によらない定数 $C$ で、次の不等式が成り立つならば、$q = p^*$ である。ここで $p^*$ は、$p$ のソボレフ共役指数である。 $\|u\|_{L^q} \le C\|\nabla u\|_{L^p}, \qquad p^* = \frac{np}{n - p}$)
  - Proof ($u \ne 0$ を固定し、$\lambda > 0$ に対し、$u_\lambda(x) = u(\lambda x)$ とおく)
  - Example 1.4-1 (べき関数での確認：$n = 3$、$p = 2$ のとき、$p^* = \dfrac{3\cdot2}{3 - 2} = 6$ である。Example 1.2-2 の $u = |x|^\beta$ について、$u \in H^1(B)$ となる条件は $\beta > 1 - \dfrac{3}{2} = -\dfrac{1}{2}$ である。一方、$u \in L^6(B)$ となる条件は、$\displaystyle \int_B|x|^{6\beta}\, dx < \infty$、すなわち $6\beta > -3$、$\beta > -\dfrac{1}{2}$ である。2 つの条件が一致するので、$H^1(B) \subset L^6(B)$ は、指数 $6$ をこれ以上大きくできない（最良）)

- **2. ガリアルド＝ニーレンバーグ＝ソボレフの不等式**
  - Lemma 1.4-1 (ローミス＝ホイットニー型の不等式：$n \ge 2$ とし、$g_1, \dots, g_n$ を、$\mathbb{R}^{n-1}$ 上の非負の可測関数とする。$g_i$ は、変数 $\hat{x}_i$ の関数である。このとき、次が成り立つ。 $\int_{\mathbb{R}^n}\prod_{i=1}^ng_i(\hat{x}_i)^{\frac{1}{n-1}}\, dx \le \prod_{i=1}^n\Bigl(\int_{\mathbb{R}^{n-1}}g_i\, d\hat{x}_i\Bigr)^{\frac{1}{n-1}}$)
  - Proof ($n$ に関する帰納法で示す。$n = 2$ では、左辺は $\displaystyle \int\int g_1(x_2)g_2(x_1)\, dx_1dx_2 = \int g_1\int g_2$ で、等号が成り立つ。 $n \ge 3$ とし、$n - 1$ で成り立つと仮定する)
  - Theorem 1.4-1 (ガリアルド＝ニーレンバーグ＝ソボレフの不等式：$1 \le p < n$ とする。$n$ と $p$ だけで決まる定数 $C$ があって、すべての $u \in C_c^1(\mathbb{R}^n)$ に対し、次が成り立つ。 $\|u\|_{L^{p^*}(\mathbb{R}^n)} \le C\|\nabla u\|_{L^p(\mathbb{R}^n)}$)
  - Proof ((i) $p = 1$。 $u$ の台がコンパクトなので、各 $i$ について、次が成り立つ)
  - Example 1.4-2 (ガウス関数での確認：$n = 3$、$p = 2$ とすると、$p^* = 6$、$\gamma = \dfrac{2\cdot2}{1} = 4$ である。$u(x) = e^{-|x|^2/2}$ について、$\displaystyle \int u^6\, dx = \int e^{-3|x|^2}\, dx = \Bigl(\frac{\pi}{3}\Bigr)^{3/2}$ なので、$\|u\|_6 = (\pi/3)^{1/4} \approx 1.012$ である。また、$|\nabla u|^2 = |x|^2e^{-|x|^2}$ で、$\displaystyle \int|x|^2e^{-|x|^2}\, dx = \frac{3}{2}\pi^{3/2}$ なので、$\|\nabla u\|_2 = \sqrt{3/2}\,\pi^{3/4} \approx 2.890$ である。不等式の右辺は $4\times2.890 \approx 11.6$ で、$1.012 \le 11.6$ が成り立つ（定数 $\gamma$ は最良ではない）)

- **3. 埋め込み定理**
  - Theorem 1.4-2 (ソボレフの埋め込み定理（$p < n$）：$1 \le p < n$ とする。 (1) $u \in W_0^{1,p}(\Omega)$ に対し、$\|u\|_{L^{p^*}(\Omega)} \le C\|\nabla u\|_{L^p(\Omega)}$ である。特に、$W_0^{1,p}(\Omega) \subset L^{p^*}(\Omega)$ である。さらに $\Omega$ が有界ならば、$1 \le q \le p^*$ について、$W_0^{1,p}(\Omega) \subset L^q(\Omega)$ で、埋め込みは連続である。 (2) $\Omega = \mathbb{R}^n$ では、$W^{1,p}(\mathbb{R}^n) \subset L^q(\mathbb{R}^n)$（$p \le q \le p^*$）で、連続である)
  - Proof ((1) $u \in W_0^{1,p}(\Omega)$ に対し、$u_m \in C_c^\infty(\Omega)$ で $u_m \to u$（$W^{1,p}$）となるものをとる)
  - Theorem 1.4-3 (モレーの不等式：$n < p \le \infty$ とし、$\gamma = 1 - \dfrac{n}{p}$ とする。$u \in C^1(\mathbb{R}^n) \cap W^{1,p}(\mathbb{R}^n)$ に対し、次が成り立つ。 $\|u\|_{C^{0,\gamma}(\mathbb{R}^n)} \le C\|u\|_{W^{1,p}(\mathbb{R}^n)}$ ここで、$\displaystyle \|u\|_{C^{0,\gamma}} = \displaystyle \sup_x|u(x)| + \sup_{x \ne y}\dfrac{|u(x) - u(y)|}{|x - y|^\gamma}$ である)
  - Proof ((i) 球面平均の評価。球 $B = B(x, r)$ と $y = x + s\omega$（$|\omega| = 1$）に対し、$\displaystyle |u(y) - u(x)| \le \displaystyle \int_0^s|\nabla u(x + t\omega)|\, dt$ である。極座標で積分すると、次を得る)
  - Theorem 1.4-4 (一般の埋め込み：$\Omega \subset \mathbb{R}^n$ を、有界な開集合で、$C^1$ 級の境界をもつとし、$1 \le p < \infty$ とする。 (1) $kp < n$ ならば、$W^{k,p}(\Omega) \subset L^q(\Omega)$ で、連続である。ここで $\dfrac{1}{q} = \dfrac{1}{p} - \dfrac{k}{n}$ である。 (2) $kp > n$ のとき、$m = \lfloor k - n/p \rfloor$（$k - n/p$ が整数でないとき）、$\gamma = k - \dfrac{n}{p} - m$ とおくと、$W^{k,p}(\Omega) \subset C^{m,\gamma}(\bar{\Omega})$ で、連続である)
  - Proof ((概略) $\Omega$ の境界が $C^1$ 級なので、$W^{k,p}(\Omega)$ の元を、$\mathbb{R}^n$ の $W^{k,p}$ の元に、有界な作用素で拡張できる（拡張作用素。境界を局所的にグラフに直し、反射で拡張する）)
  - Example 1.4-3 (連続な埋め込みの例：$n = 3$ のとき、$H^1(\Omega) = W^{1,2}$ は、$k p = 2 < 3$ で、$\dfrac{1}{q} = \dfrac{1}{2} - \dfrac{1}{3} = \dfrac{1}{6}$ により $L^6(\Omega)$ に連続に埋め込まれる。$H^2(\Omega)$ は、$kp = 4 > 3$ で、$k - \dfrac{n}{p} = 2 - \dfrac{3}{2} = \dfrac{1}{2}$ により、$m = 0$、$\gamma = \dfrac{1}{2}$ で、$H^2(\Omega) \subset C^{0,1/2}(\bar{\Omega})$ である。したがって、3 次元の $H^2$ の関数は、連続（実際には $1/2$ 乗ヘルダー連続）で、点での値が意味をもつ。$n = 1$ では、$H^1 \subset C^{0,1/2}$ である（$k - n/p = 1 - 1/2 = 1/2$）)
  - Example 1.4-4 (臨界の場合：$W^{1,n} \not\subset L^\infty$：$n \ge 2$、$B = B(0, 1/2) \subset \mathbb{R}^n$ とし、$u(x) = \log\log\dfrac{1}{|x|}$ とおく。$|x| = r$ で、$|\nabla u| = \dfrac{1}{r\log(1/r)}$ なので、次を得る。 $\int_B|\nabla u|^n\, dx = |S^{n-1}|\int_0^{1/2}\frac{dr}{r\,\bigl(\log(1/r)\bigr)^n} < \infty$ ($n \ge 2$ なので、$t = \log(1/r)$ とおくと $\displaystyle \int_{\log2}^\infty t^{-n}dt$ に等しく、収束する。) $u \in L^n(B)$ も成り立つので、$u \in W^{1,n}(B)$ であるが、$u$ は原点で有界でない)
  - Remark (埋め込み定理の意味と限界：埋め込み定理は、「微分が可積分なほど、関数は良くなる」という数量的な言明で、非線形の項 $|u|^{p-1}u$ の可積分性や、解の連続性を示すときの出発点です)

### §1.5 レリッヒ＝コンドラショフのコンパクト埋め込み定理
**内容:** 低次ソボレフ空間へのコンパクト埋め込みの証明

- **1. コンパクト埋め込み**
  - Definition 1.5-1 (コンパクト埋め込み：ノルム空間 $X$ が $Y$ にコンパクトに埋め込まれるとは、包含写像 $X \hookrightarrow Y$ が連続で、$X$ の有界集合が、$Y$ で相対コンパクト（閉包がコンパクト）となることをいう。このとき、$X \subset\subset Y$ と書く)

- **2. 具体例と補足**
  - Example 1.5-1 (1 次元の例：$\Omega = (0, 1)$ で、$H_0^1(0, 1)$ の単位球 $\{u : \|u'\|_2 \le 1\}$ を考える。$u(0) = 0$ なので、$\displaystyle |u(x) - u(y)| = \left|\displaystyle \int_y^xu'\right| \le |x - y|^{1/2}\|u'\|_2 \le |x - y|^{1/2}$ で、この集合は同程度連続、かつ一様有界（$|u| \le 1$）である。アスコリ＝アルツェラの定理（2-3 実解析の Theorem 7.5-1）により、相対コンパクトで、$H_0^1(0, 1) \subset\subset C[0, 1]$ である)
  - Theorem 1.5-1 (レリッヒ＝コンドラショフの定理：$\Omega \subset \mathbb{R}^n$ を有界な開集合とし、$1 \le p < n$ とする。このとき、$1 \le q < p^*$ について、次が成り立つ。 $W_0^{1,p}(\Omega) \subset\subset L^q(\Omega)$ $p \ge n$ のときは、すべての $1 \le q < \infty$ について、$W_0^{1,p}(\Omega) \subset\subset L^q(\Omega)$ である)
  - Proof ((i) $q = 1$。 $\mathcal{F}$ を $W_0^{1,p}(\Omega)$ の有界集合、$\|u\|_{W^{1,p}} \le M$（$u \in \mathcal{F}$）とする)
  - Corollary 1.5-1 (弱収束から強収束へ：$\Omega$ を有界な開集合、$1 < p < \infty$、$1 \le q < p^*$（$p \ge n$ なら $q < \infty$）とする。$(u_m)$ が $W_0^{1,p}(\Omega)$ の有界列ならば、部分列と $u \in W_0^{1,p}(\Omega)$ があって、次が成り立つ。 $u_{m_j} \rightharpoonup u \ (W^{1,p}\text{ で弱収束}), \qquad u_{m_j} \to u \ (L^q\text{ で強収束})$)
  - Proof ($W_0^{1,p}$ は反射的（Theorem 1.2-2）なので、有界列は、弱収束する部分列をもつ（4-1 関数解析の Theorem 5.4-4）。極限を $u \in W_0^{1,p}$ とする)
  - Example 1.5-2 (コンパクト性が成り立たない例：(1) 臨界指数。 $1 \le p < n$ とし、$\varphi \in C_c^\infty(\mathbb{R}^n)$、$\varphi \ne 0$ を固定して、$u_m(x) = m^{(n-p)/p}\varphi(mx)$ とおく。変数変換で、$\|\nabla u_m\|_p = \|\nabla\varphi\|_p$、$\|u_m\|_{p^*} = \|\varphi\|_{p^*}$ は $m$ によらない。一方、$q < p^*$ では、$\|u_m\|_q = m^{(n-p)/p - n/q}\|\varphi\|_q \to 0$ である（指数が負）。$u_m$ は $W_0^{1,p}$ で有界で、$0$ に弱収束するが、$L^{p^*}$ では $0$ に収束せず、$W_0^{1,p} \to L^{p^*}$ はコンパクトでない。 (2) 非有界領域。 $u_m(x) = \varphi(x - me_1)$ は $W^{1,p}(\mathbb{R}^n)$ で有界だが、台が無限遠に逃げ、どの部分列も $L^q$ で収束しない)
  - Theorem 1.5-2 (境界がなめらかな領域でのコンパクト埋め込み：$\Omega$ を有界で $C^1$ 級の境界をもつ開集合とする。$1 \le p < n$ のとき、$1 \le q < p^*$ について、$W^{1,p}(\Omega) \subset\subset L^q(\Omega)$ である)
  - Proof ($\Omega$ を含む球 $B$ をとる。拡張作用素 $E: W^{1,p}(\Omega) \to W_0^{1,p}(B)$（有界、$Eu|_\Omega = u$）がある（Theorem 1.4-4 の証明と同様に、境界を局所的にグラフに直して反射で拡張し、カットオフ関数を掛ける）)
  - Remark (コンパクト性の役割：コンパクト埋め込みは、無限次元の空間で、有界性から収束を引き出す、ほとんど唯一の方法です。第 2 章の固有値問題（§2.5）では、解作用素がコンパクトであることから、スペクトルが離散になります)

### §1.6 トレース定理
**内容:** 境界上への制限写像の有界性、境界値の意味づけ

- **1. $L^p$ では境界値が意味をもたない**
  - Example 1.6-1 ($L^p$ のノルムは境界値を制御しない：$\Omega = (0, 1)$ とし、$u_m(x) = \max(0, 1 - mx)$ とおく。$u_m$ は連続で、$u_m(0) = 1$ である。しかし、$\displaystyle \int_0^1|u_m|^p\, dx = \dfrac{1}{m(p + 1)} \to 0$ なので、$u_m \to 0$ が $L^p$ で成り立つ。境界値は $1$ に留まり、$0$ に収束しない。したがって、$u \mapsto u(0)$ は、$L^p$ のノルムについて連続でない)
  - Definition 1.6-1 (トレース作用素：$\Omega$ を有界で $C^1$ 級の境界をもつ開集合、$1 \le p < \infty$ とする。有界線形作用素 $T: W^{1,p}(\Omega) \to L^p(\partial\Omega)$ が、$u \in W^{1,p}(\Omega) \cap C(\bar{\Omega})$ に対して $Tu = u|_{\partial\Omega}$ をみたすとき、$T$ をトレース作用素といい、$Tu$ を $u$ のトレース（境界値）という)
  - Example 1.6-2 (1 次元のトレース：$\Omega = (0, 1)$ では、$\partial\Omega = \{0, 1\}$ で、トレースは両端での値 $Tu = (u(0), u(1))$ である。$u \in C^1[0, 1]$ に対し、$\displaystyle u(0) = u(x) - \displaystyle \int_0^xu'$ を $x \in (0, 1)$ で積分すると、次を得る。 $u(0) = \int_0^1u\, dx - \int_0^1(1 - t)u'(t)\, dt$ コーシー＝シュワルツの不等式により、$|u(0)| \le \|u\|_{L^2} + \dfrac{1}{\sqrt{3}}\|u'\|_{L^2}$ である（$\displaystyle \int_0^1(1 - t)^2dt = \dfrac{1}{3}$）。これは、$|Tu| \le C\|u\|_{H^1}$ という形のトレースの評価で、$u(x) = x$ では $Tu = (0, 1)$ である)

- **2. トレース定理**
  - Theorem 1.6-1 (トレース定理：$\Omega$ を有界で $C^1$ 級の境界をもつ開集合、$1 \le p < \infty$ とする。このとき、トレース作用素 $T: W^{1,p}(\Omega) \to L^p(\partial\Omega)$ が存在し、次の評価が成り立つ。 $\|Tu\|_{L^p(\partial\Omega)} \le C\|u\|_{W^{1,p}(\Omega)}$)
  - Proof ((i) 半空間。 $u \in C_c^1(\overline{\mathbb{R}^n_+})$（$\mathbb{R}^n_+ = \{x_n > 0\}$）とし、$x = (x', x_n)$ と書く。$|u|^p$ は $C^1$ 級（$p > 1$)
  - Proposition 1.6-1 (グリーンの公式：$\Omega$ を有界で $C^1$ 級の境界をもつ開集合、$\nu$ を外向き単位法線ベクトルとする。$1 < p < \infty$ とし、$u \in W^{1,p}(\Omega)$、$v \in W^{1,p'}(\Omega)$ ならば、各 $i$ について、次が成り立つ。 $\int_\Omega u\,\partial_iv\, dx = -\int_\Omega\partial_iu\,v\, dx + \int_{\partial\Omega}Tu\,Tv\,\nu_i\, dS$)
  - Proof ($u, v \in C^1(\bar{\Omega})$ では、$\partial_i(uv)$ に、$C^1$ 級の境界をもつ領域で成り立つ発散定理を使うと、公式が成り立つ)
  - Example 1.6-3 (単位円板でのグリーンの公式：$\Omega = B(0, 1) \subset \mathbb{R}^2$、$u = 1$、$v = x_1$ とし、$i = 1$ とする。左辺は $\displaystyle \int_\Omega1\cdot1\, dx = \pi$ で、右辺の第 1 項は $0$ である。境界では $Tu = 1$、$Tv = \cos\theta$、$\nu_1 = \cos\theta$ なので、次を得る。 $\int_{\partial\Omega}Tu\,Tv\,\nu_1\, dS = \int_0^{2\pi}\cos^2\theta\, d\theta = \pi$ よって、公式が成り立っている)
  - Theorem 1.6-2 ($W_0^{1,p}$ の特徴づけ：$\Omega$ を有界で $C^1$ 級の境界をもつ開集合、$1 \le p < \infty$ とする。$u \in W^{1,p}(\Omega)$ について、次が成り立つ。 $u \in W_0^{1,p}(\Omega) \iff Tu = 0$)
  - Proof (($\Rightarrow$) $T$ は連続で、$C_c^\infty(\Omega)$ の元では $T = 0$ なので、閉包 $W_0^{1,p}$ でも $T = 0$ である)
  - Remark (トレースの像と応用：トレース作用素 $T: W^{1,p}(\Omega) \to L^p(\partial\Omega)$ は有界ですが、全射ではありません)

### §1.7 ポアンカレ不等式とフリードリクスの不等式
**内容:** コンパクト埋め込みによる証明、ラックス＝ミルグラムの強圧性への接続

- **1. 境界値が 0 の関数に対する不等式**
  - Theorem 1.7-1 (ポアンカレ＝フリードリクスの不等式：$\Omega \subset \mathbb{R}^n$ を有界な開集合、$1 \le p < \infty$ とする。$\Omega$ と $p$ だけで決まる定数 $C$ があって、すべての $u \in W_0^{1,p}(\Omega)$ に対し、次が成り立つ。 $\|u\|_{L^p(\Omega)} \le C\|\nabla u\|_{L^p(\Omega)}$)
  - Proof (背理法で示す。不等式が成り立たないとすると、各 $m$ について、$u_m \in W_0^{1,p}(\Omega)$ で、$\|u_m\|_p = 1$、$\|\nabla u_m\|_p < 1/m$ をみたすものがある。$(u_m)$ は $W_0^{1,p}$ で有界である)
  - Example 1.7-1 (区間での最良の定数：$\Omega = (0, 1)$、$p = 2$ とする。次が成り立つ。 $\|u\|_{L^2(0,1)} \le \frac{1}{\pi}\|u'\|_{L^2(0,1)} \qquad (u \in H_0^1(0, 1))$ 実際、$\{\sqrt{2}\sin k\pi x\}_{k \ge 1}$ は $L^2(0, 1)$ の正規直交基底で、$\displaystyle u = \displaystyle \sum_kb_k\sqrt{2}\sin k\pi x$（$b_k = \displaystyle \int u\sqrt{2}\sin k\pi x\,dx$）と展開できる。$u(0) = u(1) = 0$ により、部分積分で $\displaystyle \int u'\sqrt{2}\cos k\pi x\,dx = k\pi b_k$ となり、$\displaystyle \int u'\,dx = 0$ である。$\{1, \sqrt{2}\cos k\pi x\}$ も正規直交基底なので、パーセヴァルの等式から、次を得る。 $\|u'\|_2^2 = \sum_{k \ge 1}(k\pi)^2b_k^2 \ge \pi^2\sum_kb_k^2 = \pi^2\|u\|_2^2$ 等号は、$u = \sin\pi x$ で成り立つので、定数 $1/\pi$ は最良である)
  - Example 1.7-2 (不等式が成り立たない例：(1) 境界条件がない場合。有界領域で、定数関数 $u = 1$ は、$W^{1,p}(\Omega)$ に属し、$\nabla u = 0$ だが $\|u\|_p > 0$ なので、$W^{1,p}$ では不等式が成り立たない。定数は $W_0^{1,p}$ に属さない（定数のトレースは $0$ でなく、Theorem 1.6-2 による）。 (2) 非有界領域。 $\Omega = \mathbb{R}^n$ では、$\varphi \in C_c^\infty$、$\varphi \ne 0$ を固定して、$u_R(x) = \varphi(x/R)$ とおくと、$\|\nabla u_R\|_p/\|u_R\|_p = R^{-1}\|\nabla\varphi\|_p/\|\varphi\|_p \to 0$（$R \to \infty$）である。比が $0$ に近づくので、定数 $C$ は存在しない)

- **2. 強圧性への接続**
  - Corollary 1.7-1 ($H_0^1$ の同値なノルム：$\Omega$ を有界な開集合とする。$H_0^1(\Omega)$ で、$\|u\|_{H_0^1} = \|\nabla u\|_{L^2}$ は、$H^1$ のノルムと同値なノルムで、$\displaystyle \langle u, v\rangle_{H_0^1} = \displaystyle \int_\Omega\nabla u\cdot\nabla v\,dx$ について、$H_0^1(\Omega)$ はヒルベルト空間である)
  - Proof (Theorem 1.7-1 の $p = 2$ の場合により、$\|\nabla u\|_2^2 \le \|u\|_{H^1}^2 = \|u\|_2^2 + \|\nabla u\|_2^2 \le (1 + C^2)\|\nabla u\|_2^2$ である)
  - Proposition 1.7-1 (楕円型の双線形形式の強圧性：$\Omega$ を有界な開集合とし、$a_{ij}, c$ を $\Omega$ 上の有界な可測関数で、$c \ge 0$、かつ、ある $\theta > 0$ について、ほとんどすべての $x$ とすべての $\xi \in \mathbb{R}^n$ で、$\displaystyle \sum_{i,j}a_{ij}(x)\xi_i\xi_j \ge \theta|\xi|^2$ とする。$H_0^1(\Omega)$ 上の双線形形式を、次で定める。 $B[u, v] = \int_\Omega\Bigl(\sum_{i,j}a_{ij}\,\partial_ju\,\partial_iv + c\,uv\Bigr)\, dx$ このとき、$B$ は有界で、強圧的である。すなわち、$|B[u, v]| \le M\|u\|_{H^1}\|v\|_{H^1}$ と、$B[u, u] \ge \beta\|u\|_{H^1}^2$ が成り立つ。ここで $\beta = \dfrac{\theta}{1 + C^2} > 0$ である（$C$ は Theorem 1.7-1 の定数）)
  - Proof (有界性は、コーシー＝シュワルツの不等式から従う)
  - Example 1.7-3 (1 次元の強圧性の定数：$\Omega = (0, 1)$ で、$\displaystyle B[u, v] = \displaystyle \int_0^1u'v'\,dx$（$a = 1$、$c = 0$）とする。Example 1.7-1 により、$C = 1/\pi$ ととれるので、次が成り立つ。 $B[u, u] \ge \frac{1}{1 + 1/\pi^2}\|u\|_{H^1}^2 = \frac{\pi^2}{\pi^2 + 1}\|u\|_{H^1}^2 \approx 0.908\,\|u\|_{H^1}^2$ 強圧性の定数は $1$ に近く、$B[u, u]$ は $\|u\|_{H^1}^2$ とほとんど同じ大きさである)

- **3. 平均値が 0 の関数に対する不等式**
  - Theorem 1.7-2 (ポアンカレ＝ヴィルティンガーの不等式：$\Omega$ を有界で連結な、$C^1$ 級の境界をもつ開集合、$1 \le p < \infty$ とする。$u \in W^{1,p}(\Omega)$ に対し、平均値を $\displaystyle \bar{u} = \dfrac{1}{|\Omega|}\displaystyle \int_\Omega u\,dx$ とおくと、次が成り立つ。 $\|u - \bar{u}\|_{L^p(\Omega)} \le C\|\nabla u\|_{L^p(\Omega)}$)
  - Proof (背理法で示す。不等式が成り立たないとすると、$u_m \in W^{1,p}(\Omega)$ で、$\bar{u}_m = 0$、$\|u_m\|_p = 1$、$\|\nabla u_m\|_p < 1/m$ をみたすものがある)
  - Remark (ポアンカレの不等式の定数と固有値：ポアンカレの不等式の最良の定数は、ラプラシアンの最小のディリクレ固有値 $\lambda_1$ を使って、$C = \lambda_1^{-1/2}$ と書けます（$p = 2$）。Example 1.7-1 では、$\lambda_1 = \pi^2$ です)

---

## Chapter 2: 楕円型方程式
**テーマ:** 弱解・ラックス＝ミルグラムの定理・正則性・最大値原理・固有値問題

### §2.1 弱定式化とテスト関数
**内容:** 変分形式の導出、弱解の定義と古典解との関係

- **1. 弱解の定義**
  - Definition 2.1-1 (弱解：$f \in L^2(\Omega)$ とする。$H_0^1(\Omega)$ 上の双線形形式を、次で定める。 $B[u, v] = \int_\Omega\Bigl(\sum_{i,j}a_{ij}\,\partial_ju\,\partial_iv + \sum_ib_i\,\partial_iu\,v + c\,uv\Bigr)\, dx$ $u \in H_0^1(\Omega)$ が、境界値問題 $Lu = f$（$\Omega$ 内）、$u = 0$（$\partial\Omega$ 上）の弱解であるとは、すべての $v \in H_0^1(\Omega)$ について、次が成り立つことをいう。 $B[u, v] = (f, v)_{L^2} = \int_\Omega fv\,dx$)
  - Example 2.1-1 (1 次元のポアソン方程式：$\Omega = (0, 1)$、$L = -\dfrac{d^2}{dx^2}$、$f = 1$ とする。$u(x) = \dfrac{x(1 - x)}{2}$ は、$u(0) = u(1) = 0$ をみたし、$u' = \dfrac{1}{2} - x$ である。$v \in H_0^1(0, 1)$ に対し、$v(0) = v(1) = 0$ により、部分積分で次を得る。 $B[u, v] = \int_0^1\Bigl(\frac{1}{2} - x\Bigr)v'\,dx = \Bigl[\Bigl(\frac{1}{2} - x\Bigr)v\Bigr]_0^1 + \int_0^1v\,dx = \int_0^1v\,dx$ よって、$u$ は弱解である)

- **2. 古典解との関係**
  - Proposition 2.1-1 (古典解と弱解：$a_{ij} \in C^1(\bar{\Omega})$、$b_i, c \in C(\bar{\Omega})$、$f \in C(\bar{\Omega})$、$\partial\Omega$ は $C^1$ 級とする。 (1) $u \in C^2(\bar{\Omega})$ が、$Lu = f$（$\Omega$ 内）、$u = 0$（$\partial\Omega$ 上）をみたすならば、$u \in H_0^1(\Omega)$ で、弱解である。 (2) $u \in H_0^1(\Omega) \cap C^2(\bar{\Omega})$ が弱解ならば、$u$ は古典解である)
  - Proof ((1) $u \in C^2(\bar{\Omega}) \subset H^1(\Omega)$ で、$Tu = u|_{\partial\Omega} = 0$ なので、Theorem 1.6-2 により $u \in H_0^1(\Omega)$ である)
  - Example 2.1-2 (古典解が存在しない例：$\Omega = (0, 1)$、$-u'' = f$、$f = \mathbf{1}_{(1/2, 1)}$ とする。$f$ は $x = 1/2$ で不連続なので、$u \in C^2$ の解は存在しない。弱解は、区間ごとに方程式を解いて、$x = 1/2$ で $u$ と $u'$ をつなぐと、次で与えられる。 $u(x) = \begin{cases}\dfrac{x}{8} & (0 \le x \le \dfrac{1}{2}) \\ -\dfrac{x^2}{2} + \dfrac{5x}{8} - \dfrac{1}{8} & (\dfrac{1}{2} \le x \le 1)\end{cases}$ 実際、$u(0) = u(1) = 0$、$u(1/2) = 1/16$、$u'(1/2) = 1/8$ が両側で一致し、$u \in C^1$ で、$u''$ は $x = 1/2$ で $0$ から $-1$ に跳ぶ。$v \in H_0^1$ に対し、区間ごとの部分積分で、$\displaystyle \int u'v' = \dfrac{1}{8}v\bigl(\tfrac{1}{2}\bigr) - \dfrac{1}{8}v\bigl(\tfrac{1}{2}\bigr) + \int_{1/2}^1v = \int fv$ が成り立つ)

- **3. 境界条件の取り扱い**
  - Proposition 2.1-2 (ノイマン問題の弱形式：$\Omega$ を有界で $C^1$ 級の境界をもつ開集合とし、$f \in C(\bar{\Omega})$ とする。$u \in C^2(\bar{\Omega})$ が、$-\Delta u + u = f$（$\Omega$ 内）、$\partial_\nu u = 0$（$\partial\Omega$ 上）をみたすならば、すべての $v \in H^1(\Omega)$ について、次が成り立つ。 $\int_\Omega(\nabla u\cdot\nabla v + uv)\,dx = \int_\Omega fv\,dx$ 逆に、$u \in C^2(\bar{\Omega})$ が、すべての $v \in H^1(\Omega)$ でこの式をみたすならば、$u$ はこの問題の古典解である)
  - Proof (方程式に $v \in H^1$ を掛けて積分し、グリーンの公式を使うと、$\displaystyle -\displaystyle \int\Delta u\,v = \int\nabla u\cdot\nabla v - \int_{\partial\Omega}\partial_\nu u\,Tv\,dS$ で、境界項は $\partial_\nu u = 0$ により消える)
  - Example 2.1-3 (1 次元のノイマン問題：$\Omega = (0, 1)$ で、$-u'' + u = f$、$u'(0) = u'(1) = 0$ とする。弱形式は、すべての $v \in H^1(0, 1)$（端点で $0$ とは限らない）について、$\displaystyle \int_0^1(u'v' + uv) = \int_0^1fv$ である。$f(x) = (1 + \pi^2)\cos\pi x$ のとき、$u(x) = \cos\pi x$ は、$u' = -\pi\sin\pi x$ が両端で $0$ で、$-u'' + u = (\pi^2 + 1)\cos\pi x$ をみたす。部分積分で、$\displaystyle \int u'v' = \bigl[u'v\bigr]_0^1 - \int u''v = -\int u''v$ となり、境界項は $u'$ が $0$ なので現れず、弱形式が成り立つ。一方、ディリクレ条件では、$v(0) = v(1) = 0$ のテスト関数だけを使うので、$u'$ の値が決まらない)
  - Remark (非斉次の境界値と変分形式：非斉次のディリクレ条件 $u = g$（$\partial\Omega$ 上）は、$Tw = g$ をみたす $w \in H^1(\Omega)$ を 1 つとって、$u = w + u_0$（$u_0 \in H_0^1$）と分ければ、$u_0$ についての斉次問題 $B[u_0, v] = (f, v) - B[w, v]$ に帰着します)

### §2.2 ラックス＝ミルグラムの定理
**内容:** 強圧的双線形形式による弱解の存在と一意性の証明

- **1. 弱解の存在と一意性**
  - Theorem 2.2-1 (弱解の存在と一意性：$b_i = 0$、$c \ge 0$ とする。このとき、任意の $f \in L^2(\Omega)$ に対し、$Lu = f$（$u|_{\partial\Omega} = 0$）の弱解 $u \in H_0^1(\Omega)$ が、ただ 1 つ存在し、次が成り立つ。 $\|u\|_{H^1(\Omega)} \le C\|f\|_{L^2(\Omega)}$)
  - Proof ($H = H_0^1(\Omega)$ は実ヒルベルト空間である（Theorem 1.2-1）。Proposition 1.7-1 により、$B$ は $H$ 上で有界かつ強圧的である)
  - Example 2.2-1 (評価の確認：Example 2.1-1 の問題 $-u'' = 1$（$(0, 1)$）では、解 $u = x(1 - x)/2$ に対し、$\displaystyle \|u'\|_2^2 = \displaystyle \int_0^1\Bigl(\frac{1}{2} - x\Bigr)^2dx = \frac{1}{12}$ である。一方、弱形式で $v = u$ とし、ポアンカレの不等式 $\|u\|_2 \le \|u'\|_2/\pi$（Example 1.7-1）を使うと、$\|u'\|_2^2 = (f, u) \le \|f\|_2\|u\|_2 \le \|f\|_2\|u'\|_2/\pi$ なので、$\|u'\|_2 \le \|f\|_2/\pi = 1/\pi \approx 0.318$ である。実際の値は $1/\sqrt{12} \approx 0.289$ で、評価と矛盾せず、近い値である)
  - Theorem 2.2-2 (ディリクレの原理：$a_{ij} = a_{ji}$、$b_i = 0$、$c \ge 0$ とし、$f \in L^2(\Omega)$ とする。$u \in H_0^1(\Omega)$ について、次の 2 条件は同値である。 (1) $u$ は、$Lu = f$ の弱解である。 (2) $u$ は、エネルギー $J[v] = \dfrac{1}{2}B[v, v] - (f, v)$ の、$H_0^1(\Omega)$ における最小元である)
  - Proof ($u$ と $w \in H_0^1$ について、$B$ の対称性により、次の展開が成り立つ)
  - Example 2.2-2 (最小値の計算：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$f = 1$ のとき、弱解 $u = x(1 - x)/2$ が、$\displaystyle J[v] = \displaystyle \int_0^1\Bigl(\frac{1}{2}v'^2 - v\Bigr)dx$ の最小元である。最小値は、$\displaystyle J[u] = \dfrac{1}{2}\cdot\dfrac{1}{12} - \displaystyle \int_0^1\frac{x(1 - x)}{2}dx = \dfrac{1}{24} - \dfrac{1}{12} = -\dfrac{1}{24}$ である。たとえば、$v = x(1 - x)$ では、$J[v] = \dfrac{1}{2}\cdot\dfrac{1}{3} - \dfrac{1}{6} = 0 > -\dfrac{1}{24}$ で、最小元より大きい)

- **2. 一般の係数への拡張：ガルディングの不等式とフレドホルムの交代定理**
  - Theorem 2.2-3 (ガルディングの不等式：$a_{ij}, b_i, c \in L^\infty$ に対し、$\beta > 0$ と $\gamma \ge 0$ があって、すべての $u \in H_0^1(\Omega)$ について、次が成り立つ。 $B[u, u] \ge \beta\|u\|_{H^1}^2 - \gamma\|u\|_{L^2}^2$)
  - Proof ($\displaystyle \|b\|_\infty = \max_i\|b_i\|_\infty$ として、$\displaystyle \Bigl|\int\sum b_i\partial_iu\,u\Bigr| \le \sqrt{n}\|b\|_\infty\|\nabla u\|_2\|u\|_2 \le \dfrac{\theta}{2}\|\nabla u\|_2^2 + \dfrac{n\|b\|_\infty^2}{2\theta}\|u\|_2^2$ とする（ヤングの不等式）)
  - Theorem 2.2-4 (フレドホルムの交代定理：$a_{ij}, b_i, c \in L^\infty$ とする。次のどちらか一方だけが成り立つ。 (1) 任意の $f \in L^2(\Omega)$ に対し、$Lu = f$（$u|_{\partial\Omega} = 0$）の弱解 $u \in H_0^1(\Omega)$ が、ただ 1 つ存在する。 (2) 斉次問題 $Lu = 0$ が、$u \ne 0$ の弱解をもち、そのような弱解全体は有限次元の空間をなす)
  - Proof ($\gamma$ を Theorem 2.2-3 の定数とし、$B_\gamma[u, v] = B[u, v] + \gamma(u, v)$ とおく)
  - Remark (ラックス＝ミルグラムの定理の役割：ラックス＝ミルグラムの定理は、解の存在を、方程式を直接解くことなく、空間の完備性と形式の強圧性だけから導きます。この考え方は、有限要素法の収束解析にもそのまま使われます)

### §2.3 楕円型作用素の正則性理論
**内容:** 内部正則性・境界正則性の定理の主張と証明の概略

- **1. 差分商**
  - Definition 2.3-1 (差分商：$V \subset\subset \Omega$（$V$ は、$\Omega$ にコンパクトに含まれる開集合）、$h \ne 0$ を、$|h| < \operatorname{dist}(V, \partial\Omega)$ とする。関数 $u$ の、$x_k$ 方向の差分商を、$x \in V$ で、次で定める。 $D_k^hu(x) = \frac{u(x + he_k) - u(x)}{h}$)
  - Example 2.3-1 (差分商の例：$n = 1$ とする。$u(x) = |x|$ では、$|x| > |h|$ で $D^hu = \pm1$、$|x| \le |h|$ でも $|D^hu| \le 1$ なので、$\|D^hu\|_{L^2(V)}$ は $h$ によらず有界で、$u' = \operatorname{sgn}x \in L^2$ である。一方、ヘヴィサイド関数 $H = \mathbf{1}_{[0, \infty)}$ では、$-h < x < 0$（$h > 0$）で $D^hH = 1/h$ なので、$\|D^hH\|_{L^2}^2 = \dfrac{1}{h} \to \infty$ で、$H$ は弱微分をもたない（Example 1.1-2）)
  - Lemma 2.3-1 (差分商と弱微分：(1) $u \in W^{1,p}(\Omega)$（$1 \le p < \infty$）、$V \subset\subset \Omega$ ならば、$\|D_k^hu\|_{L^p(V)} \le \|\partial_ku\|_{L^p(\Omega)}$ である。 (2) $1 < p < \infty$、$u \in L^p(V)$ で、$\displaystyle \sup_h\|D_k^hu\|_{L^p(V)} \le C$ ならば、弱微分 $\partial_ku$ が存在して、$\|\partial_ku\|_{L^p(V)} \le C$ である)
  - Proof ((1) $u \in C^1$ では、$\displaystyle D_k^hu(x) = \displaystyle \int_0^1\partial_ku(x + the_k)\,dt$ で、イェンセンの不等式により、$\displaystyle |D_k^hu(x)|^p \le \displaystyle \int_0^1|\partial_ku(x + the_k)|^p\,dt$ である)

- **2. 内部での正則性**
  - Theorem 2.3-1 (内部での $H^2$ 正則性：$a_{ij} \in C^1(\bar{\Omega})$、$b_i, c \in L^\infty(\Omega)$、$f \in L^2(\Omega)$ とし、$u \in H^1(\Omega)$ が、すべての $v \in H_0^1(\Omega)$ について $B[u, v] = (f, v)$ をみたすとする。このとき、$u \in H_{\mathrm{loc}}^2(\Omega)$ で、任意の $V \subset\subset \Omega$ に対し、次が成り立つ。 $\|u\|_{H^2(V)} \le C\bigl(\|f\|_{L^2(\Omega)} + \|u\|_{H^1(\Omega)}\bigr)$)
  - Proof ($V \subset\subset W \subset\subset \Omega$ とし、$\zeta \in C_c^\infty(W)$ を、$V$ で $\zeta = 1$、$0 \le \zeta \le 1$ のものとする)
  - Theorem 2.3-2 (高階の内部正則性：$m \ge 0$ を整数とし、$a_{ij}, b_i, c \in C^{m+1}(\bar{\Omega})$、$f \in H^m(\Omega)$ とする。$u \in H^1(\Omega)$ が弱解ならば、$u \in H_{\mathrm{loc}}^{m+2}(\Omega)$ で、$V \subset\subset \Omega$ について、次が成り立つ。 $\|u\|_{H^{m+2}(V)} \le C\bigl(\|f\|_{H^m(\Omega)} + \|u\|_{L^2(\Omega)}\bigr)$)
  - Proof ((概略) $m = 0$ は Theorem 2.3-1 である（$\|u\|_{H^1}$ は、ガルディングの不等式で、$\|f\|_2 + \|u\|_2$ に置き換えられる）。$m - 1$ で成り立つとする)
  - Corollary 2.3-1 (弱解のなめらかさ：$a_{ij}, b_i, c \in C^\infty(\bar{\Omega})$、$f \in C^\infty(\bar{\Omega})$ とする。弱解 $u \in H^1(\Omega)$ は、$C^\infty(\Omega)$ に（修正により）属し、$Lu = f$ を古典的にみたす)
  - Proof (Theorem 2.3-2 を、すべての $m$ に使うと、$u \in H_{\mathrm{loc}}^m(\Omega)$（すべての $m$）である)
  - Example 2.3-2 (ワイルの補題：$u \in H^1(\Omega)$ が、すべての $v \in C_c^\infty(\Omega)$ について $\displaystyle \int\nabla u\cdot\nabla v\,dx = 0$ をみたすならば、Corollary 2.3-1 により、$u \in C^\infty(\Omega)$ で $\Delta u = 0$ である。つまり、ソボレフ空間の中で定義した弱い意味の調和関数は、古典的な調和関数と一致する。たとえば、1 次元では $u'' = 0$ の弱解は、絶対連続な 1 次関数 $u = ax + b$ だけである（Proposition 1.1-3）)

- **3. 境界までの正則性**
  - Theorem 2.3-3 (境界までの $H^2$ 正則性：$\partial\Omega$ は $C^2$ 級、$a_{ij} \in C^1(\bar{\Omega})$、$b_i, c \in L^\infty$、$f \in L^2(\Omega)$ とする。$u \in H_0^1(\Omega)$ が弱解ならば、$u \in H^2(\Omega)$ で、次が成り立つ。 $\|u\|_{H^2(\Omega)} \le C\bigl(\|f\|_{L^2(\Omega)} + \|u\|_{L^2(\Omega)}\bigr)$)
  - Proof ((概略) 境界上の点の近傍で、座標変換により、境界を超平面 $\{x_n = 0\}$ に平らにする（$C^2$ 級の変換で、方程式は、同じ形の楕円型方程式に移る）)
  - Example 2.3-3 (L 字領域での正則性の破れ：極座標 $(r, \theta)$ で、$\Omega = \{0 < r < 1,\ 0 < \theta < 3\pi/2\}$（L 字型の領域。原点で内角が $3\pi/2$ の凹の角）とし、$u = r^{2/3}\sin\dfrac{2\theta}{3}$ とおく。$u$ は調和（$r^\alpha\sin\alpha\theta$ の形）で、$\theta = 0$ と $\theta = 3\pi/2$ の 2 辺で $\sin\dfrac{2}{3}\cdot\dfrac{3\pi}{2} = \sin\pi = 0$ となり、$u = 0$ である。 $|\nabla u|^2 = \dfrac{4}{9}r^{-2/3}$ なので、$\displaystyle \int|\nabla u|^2\,dx = \dfrac{4}{9}\cdot\dfrac{3\pi}{2}\int_0^1r^{-2/3}\,r\,dr < \infty$ で、$u \in H^1$ である。一方、2 階の微分は $|D^2u| \sim r^{-4/3}$ で、$\displaystyle \int|D^2u|^2\,dx \sim \int_0^1r^{-8/3}\,r\,dr = \infty$ なので、$u \notin H^2$ である。 $\zeta$ を原点の近傍で $1$、円弧 $r = 1$ の近くで $0$ となる動径関数として、$w = \zeta u \in H_0^1(\Omega)$ とすると、$-\Delta w = f$ の右辺 $f = -2\nabla\zeta\cdot\nabla u - u\Delta\zeta$ はなめらか（原点の近傍で $0$）だが、$w \notin H^2$ である。凹の角では、Theorem 2.3-3 が成り立たない)
  - Remark (正則性理論の意味：正則性理論は、「弱い意味の解が、実は古典解であること」を保証して、弱定式化の妥当性を裏づけます)

### §2.4 最大値原理
**内容:** 弱・強最大値原理の証明、一意性への応用

- **1. 弱最大値原理**
  - Theorem 2.4-1 (弱最大値原理：$Lu \le 0$（$\Omega$ 内）とする。 (1) $c = 0$ ならば、$\displaystyle \max_{\bar{\Omega}}u = \max_{\partial\Omega}u$ である。 (2) $c \ge 0$ ならば、$\displaystyle \max_{\bar{\Omega}}u \le \max_{\partial\Omega}u^+$ である（$u^+ = \max(u, 0)$）)
  - Proof ((1) $\lambda > \dfrac{\sup|b|}{\theta}$ をとり、$\varepsilon > 0$ に対し、$v = u + \varepsilon e^{\lambda x_1}$ とおく)
  - Corollary 2.4-1 (一意性と比較原理：$c \ge 0$ とし、$u, w \in C^2(\Omega) \cap C(\bar{\Omega})$ について、$Lu \le Lw$（$\Omega$ 内）、$u \le w$（$\partial\Omega$ 上）ならば、$\Omega$ 全体で $u \le w$ である。特に、$Lu = Lw$ かつ $u = w$（$\partial\Omega$ 上）ならば、$u = w$ である)
  - Proof ($z = u - w$ に Theorem 2.4-1 (2) を適用する。$Lz \le 0$、$z \le 0$（$\partial\Omega$ 上）なので、$z^+ = 0$ が境界上で成り立ち、$z \le 0$ である。一意性は、$u \le w$ と $w \le u$ から従う)
  - Example 2.4-1 ($c < 0$ では成り立たない例：$\Omega = (0, 1)$、$Lu = -u'' - \pi^2u$（$c = -\pi^2 < 0$）とする。$u(x) = \sin\pi x$ は、$Lu = 0 \le 0$ をみたし、$u(0) = u(1) = 0$ だが、$\Omega$ 内で $u > 0$ である。弱最大値原理 (2) が成り立つなら $u \le 0$ のはずなので、$c \ge 0$ の仮定を外すと原理は成り立たない。これは、$\pi^2$ が、$-d^2/dx^2$ の固有値（§2.5）であることに対応する)

- **2. 強最大値原理**
  - Lemma 2.4-1 (ホップの補題：$c = 0$、$Lu \le 0$（$\Omega$ 内）、$u \in C^2(\Omega) \cap C^1(\Omega \cup \{x_0\})$ とする。$x_0 \in \partial\Omega$ が、内側から接する球 $B \subset \Omega$（$x_0 \in \partial B$）をもち、$u(x_0) > u(x)$（すべての $x \in B$）ならば、外向き法線微分は $\dfrac{\partial u}{\partial\nu}(x_0) > 0$ である)
  - Proof ($B = B(y, R)$、$y = 0$ としてよい。環 $A = \{R/2 < |x| < R\}$ で、補助関数 $v(x) = e^{-\alpha|x|^2} - e^{-\alpha R^2}$ を考える)
  - Theorem 2.4-2 (強最大値原理：$\Omega$ を連結とし、$c = 0$、$Lu \le 0$（$\Omega$ 内）、$u \in C^2(\Omega)$ とする。$u$ が $\Omega$ の内点で最大値 $M$ をとるならば、$u \equiv M$ である)
  - Proof ($\Sigma = \{x \in \Omega : u(x) = M\}$ とおく。$\Sigma$ は、$\Omega$ で閉かつ空でない。$\Sigma \ne \Omega$ と仮定する)

- **3. 弱解に対する最大値原理**
  - Theorem 2.4-3 (弱解の最大値原理：$a_{ij}$ が一様楕円的で、$b_i = 0$、$c \ge 0$ とする。$u \in H^1(\Omega)$ が、$u^+ \in H_0^1(\Omega)$（$u \le 0$ on $\partial\Omega$ の弱い意味）をみたし、すべての $v \in H_0^1$、$v \ge 0$ について $B[u, v] \le 0$ ならば、ほとんどすべての点で $u \le 0$ である)
  - Proof ($v = u^+ \in H_0^1(\Omega)$ は非負なので、$B[u, u^+] \le 0$ である。Proposition 1.3-1 により、$\nabla u^+ = \mathbf{1}_{\{u > 0\}}\nabla u$ なので、次を得る)
  - Example 2.4-2 (正値性の保存：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$f \ge 0$ とする。弱解 $u \in H_0^1$ は、$B[u, v] = (f, v) \ge 0$（$v \ge 0$）なので、$-u$ に Theorem 2.4-3 を適用して、$u \ge 0$ である。たとえば、Example 2.1-2 の $f = \mathbf{1}_{(1/2, 1)}$ では、解 $u$ は、$[0, 1/2]$ で $x/8 \ge 0$、$[1/2, 1]$ で $-\dfrac{x^2}{2} + \dfrac{5x}{8} - \dfrac{1}{8} = \dfrac{(1 - x)(4x - 1)}{8} \ge 0$ で、確かに非負である)
  - Remark (最大値原理の応用：最大値原理は、方程式の「大域的な」構造を使う方法で、エネルギー法とは独立です。比較原理を使うと、解の上界・下界を、既知の簡単な関数（バリア関数）との比較で与えられます)

### §2.5 固有値問題
**内容:** コンパクト埋め込みによるスペクトルの離散性、固有関数展開

- **1. 固有値と固有関数**
  - Definition 2.5-1 (ディリクレ固有値問題：$\lambda \in \mathbb{R}$ が $L$ の固有値であるとは、$u \in H_0^1(\Omega)$、$u \ne 0$ で、すべての $v \in H_0^1(\Omega)$ について、次が成り立つものが存在することをいう。 $B[u, v] = \lambda\,(u, v)_{L^2}$ このとき、$u$ を $\lambda$ に対する固有関数という)
  - Example 2.5-1 (区間と正方形の固有値：$\Omega = (0, 1)$、$L = -d^2/dx^2$ では、$u_k = \sqrt{2}\sin k\pi x$ が、固有値 $\lambda_k = k^2\pi^2$（$k = 1, 2, \dots$）の固有関数である。実際、$u_k \in H_0^1$ で、$v \in H_0^1$ について、$\displaystyle \int u_k'v' = k^2\pi^2\int u_kv$ が、部分積分から成り立つ。 $\Omega = (0, 1)^2$、$L = -\Delta$ では、$u_{km}(x, y) = 2\sin k\pi x\,\sin m\pi y$ が、固有値 $\pi^2(k^2 + m^2)$ の固有関数である。たとえば、$\lambda = 5\pi^2$ には、$(k, m) = (1, 2)$ と $(2, 1)$ の 2 つが対応し、重複度は $2$ である)

- **2. 固有関数による基底**
  - Theorem 2.5-1 (固有値問題のスペクトル分解：固有値は、すべて正で、次のように並べられる。 $0 < \lambda_1 \le \lambda_2 \le \lambda_3 \le \cdots \to \infty$ 各固有値の重複度は有限である。対応する固有関数 $w_k$ を、$(w_k, w_l)_{L^2} = \delta_{kl}$ となるように選べる。このとき、$\{w_k\}$ は $L^2(\Omega)$ の正規直交基底で、$\{w_k/\sqrt{\lambda_k}\}$ は、$B$ を内積とする $H_0^1(\Omega)$ の正規直交基底である)
  - Proof ($f \in L^2$ に対し、Theorem 2.2-1 の弱解を $Sf = u$ とおく。$S$ は $L^2 \to H_0^1$ の有界作用素で、$\iota: H_0^1 \to L^2$ はコンパクト（Theorem 1.5-1）なので、$\iota \circ S$ は、$L^2$ のコンパクト作用素である)
  - Theorem 2.5-2 (レイリー商による特徴づけ：次が成り立つ。 $\lambda_1 = \min_{v \in H_0^1\setminus\{0\}}\frac{B[v, v]}{\|v\|_{L^2}^2}, \qquad \lambda_k = \min_{\substack{v \in H_0^1\setminus\{0\} \\ v \perp w_1, \dots, w_{k-1}}}\frac{B[v, v]}{\|v\|_{L^2}^2}$ 最小値は、それぞれ $w_1$ と $w_k$ でとられる)
  - Proof ($v \in H_0^1$ を、Theorem 2.5-1 の基底で、$\displaystyle v = \displaystyle \sum_kc_kw_k$（$c_k = (v, w_k)$）と展開する)
  - Example 2.5-2 (試験関数による評価：$\Omega = (0, 1)$、$L = -d^2/dx^2$（$\lambda_1 = \pi^2 \approx 9.8696$）とし、試験関数 $v = x(1 - x) \in H_0^1$ を代入する。$\displaystyle \int_0^1v'^2dx = \int_0^1(1 - 2x)^2dx = \dfrac{1}{3}$、$\displaystyle \int_0^1v^2dx = \int_0^1x^2(1 - x)^2dx = \dfrac{1}{30}$ なので、次を得る。 $\lambda_1 \le \frac{1/3}{1/30} = 10$ 真の値 $\pi^2 \approx 9.8696$ との差は、約 $1.3\%$ にすぎない。この方法（レイリー＝リッツ法）は、複雑な領域の固有値を数値的に評価するときに使われる)

- **3. 第 1 固有値の性質**
  - Theorem 2.5-3 (第 1 固有値の単純性と第 1 固有関数の符号：$L = -\Delta$ とし、$\Omega$ を連結とする。第 1 固有値 $\lambda_1$ は単純（重複度 $1$）で、対応する固有関数は、$\Omega$ 全体で符号が変わらず、$0$ にならない)
  - Proof ($w$ を $\lambda_1$ の固有関数とする)
  - Example 2.5-3 (固有関数展開による解：$\Omega = (0, 1)$、$-u'' = 1$、$u(0) = u(1) = 0$ の解を、$\displaystyle u = \displaystyle \sum_k\dfrac{(f, w_k)}{\lambda_k}w_k$（$f = 1$）で展開する。$\displaystyle (f, w_k) = \displaystyle \int_0^1\sqrt{2}\sin k\pi x\,dx = \dfrac{\sqrt{2}(1 - \cos k\pi)}{k\pi}$ は、$k$ が奇数のとき $\dfrac{2\sqrt{2}}{k\pi}$、偶数のとき $0$ である。したがって、次を得る。 $u(x) = \sum_{k\text{ 奇数}}\frac{4}{k^3\pi^3}\sin k\pi x$ $x = 1/2$ では、$\sin\dfrac{k\pi}{2} = (-1)^{(k-1)/2}$ なので、$u\bigl(\tfrac{1}{2}\bigr) = \dfrac{4}{\pi^3}\Bigl(1 - \dfrac{1}{27} + \dfrac{1}{125} - \cdots\Bigr) = \dfrac{4}{\pi^3}\cdot\dfrac{\pi^3}{32} = \dfrac{1}{8}$ で、これは、Example 2.1-1 の解 $\dfrac{x(1 - x)}{2}$ の $x = 1/2$ での値 $\dfrac{1}{8}$ と一致する)
  - Remark (固有値の漸近分布と領域の形：固有値の個数 $N(\lambda) = \#\{k : \lambda_k \le \lambda\}$ は、ワイルの漸近公式 $N(\lambda) \sim \dfrac{\omega_n|\Omega|}{(2\pi)^n}\lambda^{n/2}$ に従います（$\omega_n$ は単位球の体積）)

### §2.6 ヘルダー空間とシャウダー評価
**内容:** ヘルダー空間$C^{k,\alpha}$、ポアソン方程式のシャウダー評価の主張と証明の概略

- **1. ヘルダー空間**
  - Definition 2.6-1 (ヘルダー空間：$0 < \alpha \le 1$ とする。$u: \Omega \to \mathbb{R}$ のヘルダー半ノルムを、$\displaystyle [u]_\alpha = \displaystyle \sup_{x \ne y}\dfrac{|u(x) - u(y)|}{|x - y|^\alpha}$ で定める。整数 $k \ge 0$ に対し、ヘルダー空間 $C^{k,\alpha}(\bar{\Omega})$ を、$u \in C^k(\bar{\Omega})$ で、$|\beta| = k$ をみたすすべての $\beta$ について $[D^\beta u]_\alpha < \infty$ となるものの全体とし、ノルムを次で定める。 $\|u\|_{C^{k,\alpha}} = \sum_{|\beta| \le k}\sup|D^\beta u| + \sum_{|\beta| = k}[D^\beta u]_\alpha$)
  - Example 2.6-1 (ヘルダー連続だが微分可能でない関数：$\Omega = (-1, 1)$ で、$u(x) = |x|^{1/2}$ は、$|\sqrt{a} - \sqrt{b}| \le \sqrt{|a - b|}$ により、$[u]_{1/2} \le 1$ で、$u \in C^{0,1/2}$ である。しかし、リプシッツ連続ではなく（原点で $|u(x) - u(0)|/|x| = |x|^{-1/2} \to \infty$）、$C^{0,1}$ には属さない。$u(x) = |x|^{1+\alpha}$（$0 < \alpha < 1$）では、$u'(x) = (1 + \alpha)|x|^\alpha\operatorname{sgn}x$ が $C^{0,\alpha}$ に属するので、$u \in C^{1,\alpha}$ だが、$C^2$ ではない)
  - Proposition 2.6-1 (ヘルダー空間の性質：$\Omega$ を有界な開集合とする。 (1) $C^{k,\alpha}(\bar{\Omega})$ は、バナッハ空間である。 (2) $u, v \in C^{0,\alpha}(\bar{\Omega})$ ならば、積 $uv \in C^{0,\alpha}$ で、$\|uv\|_{C^{0,\alpha}} \le \|u\|_{C^{0,\alpha}}\|v\|_{C^{0,\alpha}}$ である)
  - Proof ((1) $(u_m)$ をコーシー列とすると、$D^\beta u_m$（$|\beta| \le k$）は一様収束し、極限 $u \in C^k$ に対し $D^\beta u_m \to D^\beta u$ である)

- **2. ニュートン・ポテンシャルとシャウダー評価**
  - Theorem 2.6-1 (ニュートン・ポテンシャルのヘルダー評価：$0 < \alpha < 1$ とし、$f \in C^{0,\alpha}(\mathbb{R}^n)$ で、台は単位球 $B_1$ に含まれるとする。このとき、$w = \Gamma * f \in C^{2,\alpha}(\mathbb{R}^n)$ で、$-\Delta w = f$ が成り立ち、次の評価が成り立つ。 $\|w\|_{C^{2,\alpha}(B_2)} \le C\|f\|_{C^{0,\alpha}}$)
  - Proof ((概略) $|\partial_i\Gamma(z)| \le C|z|^{1-n}$ は局所可積分なので、$w \in C^1$ で $\partial_iw = \displaystyle \int\partial_i\Gamma(x - y)f(y)\,dy$ である)
  - Lemma 2.6-1 (調和関数の微分の評価：$h$ が $B(x_0, r)$ で調和ならば、$k$ 階の微分について、次が成り立つ。 $|D^\beta h(x_0)| \le \Bigl(\frac{nk}{r}\Bigr)^k\sup_{B(x_0, r)}|h| \qquad (|\beta| = k)$)
  - Proof ($k = 1$ では、$\partial_ih$ も調和なので、平均値の性質（3-5 微分方程式II の Theorem 8.2-1）と発散定理により、$\displaystyle \partial_ih(x) = \dfrac{1}{|B_\rho|}\displaystyle \int_{\partial B(x, \rho)}h\,\nu_i\,dS$ で、$|\partial_ih(x)| \le \dfrac{|\partial B_\rho|}{|B_\rho|}\sup|h| = \dfrac{n}{\rho}\sup|h|$ である)
  - Theorem 2.6-2 (ポアソン方程式の内部シャウダー評価：$0 < \alpha < 1$ とし、$u \in C^2(B_1)$ が $-\Delta u = f$（$B_1$ 内）、$f \in C^{0,\alpha}(\bar{B}_1)$ をみたし、$u$ は有界とする。このとき、次が成り立つ。 $\|u\|_{C^{2,\alpha}(B_{1/2})} \le C\Bigl(\sup_{B_1}|u| + \|f\|_{C^{0,\alpha}(B_1)}\Bigr)$)
  - Proof ($\chi \in C_c^\infty(B_1)$ を、$B_{3/4}$ で $1$ とし、$g = \chi f \in C^{0,\alpha}$ とおく)
  - Example 2.6-2 (ヘルダー連続性の保存：$n = 1$ とし、$-u'' = f$、$f(x) = |x|^\alpha$（$0 < \alpha < 1$）とする。$f \in C^{0,\alpha}$ である。解は、$u(x) = -\dfrac{|x|^{\alpha + 2}}{(\alpha + 1)(\alpha + 2)}$ で、$u'' = -|x|^\alpha$ をみたす。$u'' \in C^{0,\alpha}$ なので、$u \in C^{2,\alpha}$ で、ヘルダー指数は、$f$ から $u''$ に、そのまま引き継がれる（Theorem 2.6-2）)
  - Theorem 2.6-3 (一般の楕円型方程式のシャウダー評価：$L = -\displaystyle \sum a_{ij}\partial_{ij} + \sum b_i\partial_i + c$ の係数 $a_{ij}, b_i, c$ が $C^{0,\alpha}(\bar{\Omega})$ に属し、一様楕円的であるとする。$u \in C^{2,\alpha}(\Omega)$ が $Lu = f \in C^{0,\alpha}$ をみたすとき、$V \subset\subset \Omega$ について、次が成り立つ。 $\|u\|_{C^{2,\alpha}(V)} \le C\bigl(\|u\|_{C^0(\Omega)} + \|f\|_{C^{0,\alpha}(\Omega)}\bigr)$ さらに、$\partial\Omega$ が $C^{2,\alpha}$ 級で、$c \ge 0$ ならば、$Lu = f$（$\Omega$ 内）、$u = g$（$\partial\Omega$ 上）の解が、$g \in C^{2,\alpha}(\bar{\Omega})$ に対し、$C^{2,\alpha}(\bar{\Omega})$ にただ 1 つ存在する)
  - Proof ((概略) 各点で係数を凍結した定数係数作用素 $L_{x_0}$ に、Theorem 2.6-2 と同様の評価が成り立ち（座標変換で $-\Delta$ に帰着）、$L - L_{x_0}$ の項は、小球での係数の振動が小さいことから、$\|u\|_{C^{2,\alpha}}$ の小さい倍数で吸収される)
  - Example 2.6-3 ($f$ が連続でも $u \notin C^2$ となる例：$n = 2$、$B = \{|x| < 1/2\}$ とし、$u(x) = x_1x_2\log\bigl|\log|x|\bigr|$ とおく。直接計算すると、次を得る。 $\Delta u = f(x) = \frac{4x_1x_2\bigl(2\ln|x|^2 - 1\bigr)}{|x|^2\bigl(\ln|x|^2\bigr)^2}$ $|x_1x_2| \le |x|^2/2$ なので、$|f(x)| \le \dfrac{2\bigl(2|\ln|x|^2| + 1\bigr)}{(\ln|x|^2)^2} \to 0$（$x \to 0$）で、$f(0) = 0$ とおくと、$f$ は連続である。一方、$\partial_{12}u(x) \sim \log\bigl|\log|x|\bigr|$（たとえば、対角線 $x_1 = x_2 = t/\sqrt{2}$ で計算すると、$t = 10^{-2}, 10^{-4}, 10^{-8}, 10^{-16}$ で、$1.41, 2.16, 2.89, 3.59$）は、原点で有界でなく、$u \notin C^2$ である)
  - Remark (ヘルダー空間による理論の位置づけ：シャウダー評価は、$C^{2,\alpha}$ の古典解を、ヘルダー連続な非線形項をもつ方程式（準線形・完全非線形の楕円型方程式）まで扱う基礎で、ハルナックの不等式や、ド・ジョルジ＝ナッシュの定理（$L^\infty$ 係数の方程式の弱解のヘルダー連続性）と組み合わせて、非線形方程式の正則性を示す標準的な手順になっています)

---

## Chapter 3: 放物型方程式
**テーマ:** 熱方程式・弱解・エネルギー法・半群理論・熱核

### §3.1 熱方程式の弱定式化
**内容:** 放物型の弱解の定義、ガレルキン法による近似解の構成

- **1. 時間変数をもつ関数空間**
  - Definition 3.1-1 (ベクトル値の $L^2$ 空間：$X$ を、ノルム $\|\cdot\|_X$ をもつ可分なヒルベルト空間とし、$T > 0$ とする。写像 $u: (0, T) \to X$ が可測で、次が成り立つとき、$u \in L^2(0, T; X)$ と書く。 $\int_0^T\|u(t)\|_X^2\,dt < \infty$ この空間は、ノルム $\displaystyle \|u\|_{L^2(0,T;X)} = \bigl(\int_0^T\|u(t)\|_X^2\,dt\bigr)^{1/2}$ でヒルベルト空間になる)
  - Example 3.1-1 (指数的に減衰する解：$\Omega = (0, 1)$、$u(t) = e^{-\pi^2t}\sin\pi x$ とする。各 $t$ で $u(t) \in H_0^1(0, 1)$ で、$\partial_xu = \pi e^{-\pi^2t}\cos\pi x$ である。$\displaystyle \int_0^1(\partial_xu)^2dx = \dfrac{\pi^2}{2}e^{-2\pi^2t}$ なので、次が成り立つ。 $\int_0^T\|\partial_xu(t)\|_{L^2}^2\,dt = \frac{\pi^2}{2}\cdot\frac{1 - e^{-2\pi^2T}}{2\pi^2} = \frac{1 - e^{-2\pi^2T}}{4}$ これは $T$ によらず $1/4$ 以下なので、$u \in L^2(0, T; H_0^1(\Omega))$ である)
  - Definition 3.1-2 (放物型方程式の弱解：$f \in L^2(0, T; L^2(\Omega))$、$g \in L^2(\Omega)$ とする。$u \in L^2(0, T; H_0^1(\Omega))$ で $u' \in L^2(0, T; H^{-1}(\Omega))$ であるものが、初期値問題 $\partial_tu + Lu = f \ \text{ in } \Omega \times (0, T), \qquad u(0) = g$ の弱解であるとは、次の 2 つを満たすことをいう。 (1) ほとんどすべての $t \in (0, T)$ と、すべての $v \in H_0^1(\Omega)$ について、次が成り立つ。 $\langle u'(t), v\rangle + B[u(t), v] = (f(t), v)$ (2) すべての $v \in H_0^1(\Omega)$ について、$(u(0), v) = (g, v)$ が成り立つ)
  - Example 3.1-2 (熱方程式の弱解の確認：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$f = 0$、$g = \sin\pi x$ とする。Example 3.1-1 の $u$ について、$u'(t) = -\pi^2e^{-\pi^2t}\sin\pi x$ である。$v \in H_0^1$ なら、部分積分により $\displaystyle \int_0^1\partial_xu\,v'dx = -\int_0^1\partial_x^2u\,v\,dx = \pi^2e^{-\pi^2t}(\sin\pi x, v)$ なので、次が成り立つ。 $\langle u', v\rangle + B[u, v] = -\pi^2e^{-\pi^2t}(\sin\pi x, v) \quad + \pi^2e^{-\pi^2t}(\sin\pi x, v) = 0$ また $u(0) = \sin\pi x = g$ である。したがって $u$ は弱解である)

- **2. ガレルキン近似**
  - Proposition 3.1-1 (ガレルキン近似の明示解：$\{w_k\}$ を、Theorem 2.5-1 の、固有値 $\lambda_k$ に対する $L^2$ 正規直交基底とする。$f \in L^2(0, T; L^2)$、$g \in L^2$ とし、$f_k(t) = (f(t), w_k)$、$g_k = (g, w_k)$ とおく。$\displaystyle u_m(t) = \displaystyle \sum_{k=1}^mc_k(t)w_k$ について、次の連立方程式は、一意的な解をもつ。 $(u_m'(t), w_k) + B[u_m(t), w_k] = (f(t), w_k), c_k(0) = g_k \qquad (k = 1, \dots, m)$ その解は、次で与えられる。 $c_k(t) = e^{-\lambda_kt}g_k + \int_0^te^{-\lambda_k(t-s)}f_k(s)\,ds$)
  - Proof ($(w_j, w_k) = \delta_{jk}$ と $B[w_j, w_k] = \lambda_k\delta_{jk}$ より、連立方程式は、各 $k$ ごとに分かれた、$c_k'(t) + \lambda_kc_k(t) = f_k(t)$ という常微分方程式になる)
  - Example 3.1-3 (放物線を初期値とする熱方程式：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$f = 0$、$g = x(1 - x)$ とする。$w_k = \sqrt{2}\sin k\pi x$、$\lambda_k = k^2\pi^2$ で、$\displaystyle \int_0^1x(1 - x)\sin k\pi x\,dx = \dfrac{2(1 - (-1)^k)}{(k\pi)^3}$ なので、$g_k = \dfrac{2\sqrt{2}(1 - (-1)^k)}{(k\pi)^3}$ である。Proposition 3.1-1 より、近似解は、次のようになる。 $u_m(x, t) = \sum_{\substack{k \le m \\ k \text{ は奇数}}}\frac{8}{(k\pi)^3}\,e^{-k^2\pi^2t}\sin k\pi x$ たとえば $t = 0$、$x = 1/2$ では、$\dfrac{8}{\pi^3}\Bigl(1 - \dfrac{1}{27} + \dfrac{1}{125} - \cdots\Bigr) \approx 0.258 \times 0.969 \approx 0.25$ となり、$g(1/2) = 1/4$ に近い。$t > 0$ では、$e^{-k^2\pi^2t}$ のために、高い振動数の成分ほど速く減衰する)
  - Lemma 3.1-1 (ガレルキン近似のエネルギー評価：$B[v, v] \ge \theta\|v\|_{H^1}^2$（$v \in H_0^1$）を満たす $\theta > 0$ をとる。$m$ によらない定数 $C$ が存在して、次が成り立つ。 $\max_{0 \le t \le T}\|u_m(t)\|_{L^2}^2 + \|u_m\|_{L^2(0,T;H_0^1)}^2 \quad + \|u_m'\|_{L^2(0,T;H^{-1})}^2 \le C\bigl(\|g\|_{L^2}^2 + \|f\|_{L^2(0,T;L^2)}^2\bigr)$)
  - Proof (連立方程式の第 $k$ 式に $c_k(t)$ をかけて $k$ について足すと、$(u_m', u_m) + B[u_m, u_m] = (f, u_m)$ を得る)
  - Theorem 3.1-1 (放物型方程式の弱解の存在：$f \in L^2(0, T; L^2(\Omega))$、$g \in L^2(\Omega)$ とする。このとき、初期値問題 $\partial_tu + Lu = f$、$u(0) = g$ の弱解が存在する)
  - Proof (Lemma 3.1-1 より、$\{u_m\}$ は $L^2(0, T; H_0^1)$ の有界列、$\{u_m'\}$ は $L^2(0, T; H^{-1})$ の有界列である)
  - Remark (ガレルキン法の意味：ガレルキン法は、存在定理の証明の道具であると同時に、数値計算の方法でもあります。基底として固有関数を選べば、Proposition 3.1-1 のように、近似解が明示的に書けます)

### §3.2 エネルギー法と一意性
**内容:** エネルギー等式の導出、弱解の一意性の証明

- **1. ライオンス＝マジェネスの補題**
  - Lemma 3.2-1 (ライオンス＝マジェネスの補題：$u \in L^2(0, T; H_0^1(\Omega))$ で、$u' \in L^2(0, T; H^{-1}(\Omega))$ とする。このとき、$u$ は（修正により）$C([0, T]; L^2(\Omega))$ の元で、関数 $t \mapsto \|u(t)\|_{L^2}^2$ は絶対連続で、ほとんどすべての $t$ で、次が成り立つ。 $\frac{d}{dt}\|u(t)\|_{L^2}^2 = 2\langle u'(t), u(t)\rangle$)
  - Proof (（概略）$u$ を、$t = 0$ と $t = T$ で偶関数的に折り返して $\mathbb{R}$ 上に延長し、時間変数で、軟化子によってなめらかにした $u_\varepsilon$ を作る)

- **2. エネルギー等式と一意性**
  - Theorem 3.2-1 (エネルギー等式：$u$ を、Definition 3.1-2 の弱解とする。このとき、すべての $t \in [0, T]$ で、次が成り立つ。 $\frac{1}{2}\|u(t)\|_{L^2}^2 + \int_0^tB[u, u]\,d\tau \quad = \frac{1}{2}\|g\|_{L^2}^2 + \int_0^t(f, u)\,d\tau$)
  - Proof (弱解の方程式で $v = u(t) \in H_0^1$ とおくと、ほとんどすべての $t$ で、$\langle u', u\rangle + B[u, u] = (f, u)$ である)
  - Example 3.2-1 (エネルギー等式の確認：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$f = 0$、$g = \sin\pi x$ の解 $u = e^{-\pi^2t}\sin\pi x$（Example 3.1-2）では、$\|u(t)\|^2 = \dfrac{1}{2}e^{-2\pi^2t}$、$B[u, u] = \dfrac{\pi^2}{2}e^{-2\pi^2t}$ である。したがって、次が成り立ち、エネルギー等式が確かめられる。 $\frac{1}{2}\|u(t)\|^2 + \int_0^tB[u, u]\,d\tau \quad = \frac{1}{4}e^{-2\pi^2t} + \frac{1}{4}\bigl(1 - e^{-2\pi^2t}\bigr) \quad = \frac{1}{4} = \frac{1}{2}\|g\|^2$)
  - Theorem 3.2-2 (一意性と安定性：$u_1$、$u_2$ を、それぞれデータ $(f_1, g_1)$、$(f_2, g_2)$ に対する弱解とする。このとき、すべての $t \in [0, T]$ で、次が成り立つ。 $\|u_1(t) - u_2(t)\|_{L^2} \le{} \|g_1 - g_2\|_{L^2} + \int_0^t\|f_1(s) - f_2(s)\|_{L^2}\,ds$ 特に、$(f, g)$ に対する弱解は、ただ一つである)
  - Proof ($w = u_1 - u_2$ は、データ $(F, G) = (f_1 - f_2, g_1 - g_2)$ の弱解である)
  - Proposition 3.2-1 (指数的減衰：$f = 0$ のとき、弱解は、次を満たす。ここで $\lambda_1$ は、$L$ の第 1 固有値である。 $\|u(t)\|_{L^2} \le e^{-\lambda_1t}\|g\|_{L^2}$)
  - Proof (Theorem 2.5-2 により、$B[v, v] \ge \lambda_1\|v\|^2$ である)
  - Example 3.2-2 (減衰評価の鋭さ：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$g = x(1 - x)$ とする。$\displaystyle \|g\|^2 = \displaystyle \int_0^1x^2(1 - x)^2dx = \dfrac{1}{30}$ で、$\lambda_1 = \pi^2$ なので、Proposition 3.2-1 より、$\|u(t)\| \le \dfrac{1}{\sqrt{30}}e^{-\pi^2t} \approx 0.1826\,e^{-\pi^2t}$ である。一方、Example 3.1-3 の級数解で、$t$ が大きいときに残る項は $k = 1$ の項 $\dfrac{8}{\pi^3}e^{-\pi^2t}\sin\pi x$ で、その $L^2$ ノルムは $\dfrac{8}{\sqrt{2}\pi^3}e^{-\pi^2t} \approx 0.1824\,e^{-\pi^2t}$ である。評価は、ほぼ等号に近い)
  - Remark (一意性が崩れる例と有界領域の仮定：全空間 $\mathbb{R}^n$ 上の熱方程式では、増大度の条件がないと、一意性は成り立ちません)

### §3.3 半群理論との接続
**内容:** 生成作用素としてのラプラシアン、解半群の定義と性質

- **1. 生成作用素**
  - Definition 3.3-1 (ディリクレ境界条件の作用素：$u \in H_0^1(\Omega)$ に対し、ある $f \in L^2(\Omega)$ が存在して、すべての $v \in H_0^1(\Omega)$ について、次が成り立つとき、$u \in D(A)$ とし、$Au = f$ と定める。 $B[u, v] = (f, v)$ こうして定まる $A: D(A) \subset L^2 \to L^2$ を、ディリクレ境界条件の作用素という。$D(A)$ を $A$ の定義域という)
  - Example 3.3-1 (区間での定義域：$\Omega = (0, 1)$、$\displaystyle B[u, v] = \displaystyle \int_0^1u'v'dx$ とする。$u \in D(A)$ で $Au = f$ ならば、$v \in C_c^\infty(0, 1)$ について $\displaystyle \int_0^1u'v'dx = \int_0^1fv\,dx$ なので、$u'$ の弱導関数は $-f \in L^2$ である。よって $u \in H^2(0, 1)$ で、$Au = -u''$ となる。逆に、$u \in H^2 \cap H_0^1$ なら、部分積分により $u \in D(A)$ である。したがって、次が成り立つ。 $D(A) = H^2(0, 1) \cap H_0^1(0, 1), \qquad Au = -u''$)
  - Proposition 3.3-1 (作用素 $A$ の対角化：次が成り立つ。 $D(A) = \Bigl\{u \in L^2 : \sum_{k=1}^\infty\lambda_k^2u_k^2 < \infty\Bigr\}, \qquad Au = \sum_{k=1}^\infty\lambda_ku_kw_k$ 特に、$A$ は自己共役で、$(Au, u) \ge \lambda_1\|u\|^2$ を満たす)
  - Proof ($u \in D(A)$、$Au = f$ とする。$v = w_k$ とおくと、$B$ の対称性と固有関数の定義から、$(f, w_k) = B[u, w_k] = B[w_k, u] = \lambda_k(w_k, u) = \lambda_ku_k$ となる)

- **2. 解半群**
  - Definition 3.3-2 (熱半群：$t \ge 0$ と $g \in L^2$ に対し、次で定まる作用素 $S(t): L^2 \to L^2$ を、熱半群（解半群）という。 $S(t)g = \sum_{k=1}^\infty e^{-\lambda_kt}g_kw_k$)
  - Example 3.3-2 (固有関数への作用：$\Omega = (0, 1)$、$L = -d^2/dx^2$ では、$S(t)\bigl(\sqrt{2}\sin k\pi x\bigr) = e^{-k^2\pi^2t}\sqrt{2}\sin k\pi x$ である。つまり、固有関数は、$S(t)$ で形を変えず、固有値で決まる速さで、縮むだけである。たとえば $g = \sin\pi x + \sin 3\pi x$ なら、$S(t)g = e^{-\pi^2t}\sin\pi x + e^{-9\pi^2t}\sin 3\pi x$ で、$t = 0.1$ では、第 2 項は、第 1 項の $e^{-8\pi^2 \cdot 0.1} \approx 3.7 \times 10^{-4}$ 倍の大きさしかなく、ほとんど $\sin\pi x$ の形になる)
  - Theorem 3.3-1 (熱半群の性質：次が成り立つ。 (1) $S(0) = I$、$S(t + s) = S(t)S(s)$（$t, s \ge 0$）。 (2) $\|S(t)\| \le e^{-\lambda_1t}$。 (3) 各 $g \in L^2$ について、$t \mapsto S(t)g$ は、$[0, \infty)$ から $L^2$ への連続写像である。 (4) $g \in L^2$、$t > 0$ ならば、$S(t)g \in D(A)$ で、$\dfrac{d}{dt}S(t)g = -AS(t)g$ が成り立つ。さらに、次の評価が成り立つ。 $\|AS(t)g\|_{L^2} \le \frac{1}{et}\|g\|_{L^2}$)
  - Proof ((1) は、$e^{-\lambda_k(t+s)} = e^{-\lambda_kt}e^{-\lambda_ks}$ から従う。(2) は、$\|S(t)g\|^2 = \sum e^{-2\lambda_kt}g_k^2 \le e^{-2\lambda_1t}\|g\|^2$ である。 (3) $t_0 \ge 0$ とする)
  - Example 3.3-3 (不連続な初期値の平滑化：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$g = 1$ とする。$g \in L^2$ だが、境界条件 $g(0) = g(1) = 0$ を満たさない。$\displaystyle g_k = \sqrt{2}\displaystyle \int_0^1\sin k\pi x\,dx = \dfrac{\sqrt{2}(1 - (-1)^k)}{k\pi}$ なので、次が成り立つ。 $S(t)g = \sum_{k\text{ は奇数}}\frac{4}{k\pi}\,e^{-k^2\pi^2t}\sin k\pi x$ $t > 0$ では、$e^{-k^2\pi^2t}$ が、$k$ のどんな冪よりも速く $0$ になるので、この級数は何回でも項別に微分でき、$S(t)g$ は無限回微分可能な関数になる。一方、$t \to 0$ では、$\|AS(t)g\| = \|(S(t)g)''\| \to \infty$ で、その増大は、Theorem 3.3-1 の評価 $1/(et)$ の範囲に収まる（実際の大きさは、$t^{-3/4}$ の程度である）)
  - Theorem 3.3-2 (デュアメルの公式：$f \in L^2(0, T; L^2)$、$g \in L^2$ のとき、初期値問題 $\partial_tu + Lu = f$、$u(0) = g$ の弱解は、次の式で与えられる。 $u(t) = S(t)g + \int_0^tS(t - s)f(s)\,ds$)
  - Proof ($u$ を弱解とする。弱解の方程式で $v = w_k$ とすると、$\dfrac{d}{dt}(u(t), w_k) + \lambda_k(u(t), w_k) = f_k(t)$ で、$(u(0), w_k) = g_k$ である)
  - Remark (逆向きの時間と不適切性：熱半群 $S(t)$ は、$t$ が増える向きにしか使えません。$S(t)$ の係数 $e^{-\lambda_kt}$ は、高い固有値ほど速く小さくなります)

### §3.4 熱核と基本解
**内容:** 全空間での熱核の構成、ガウス型減衰・最大値原理との関係

- **1. $n$ 次元の熱核**
  - Definition 3.4-1 ($n$ 次元の熱核：$x \in \mathbb{R}^n$、$t > 0$ に対し、次で定まる関数 $\Phi$ を、熱方程式 $\partial_tu = \Delta u$ の熱核（基本解）という。 $\Phi(x, t) = \frac{1}{(4\pi t)^{n/2}}\,e^{-|x|^2/(4t)}$)
  - Example 3.4-1 (熱核の値：$n = 3$、$t = \dfrac{1}{4\pi}$ では、$4\pi t = 1$ なので、$\Phi(0, t) = 1$、$\Phi(x, t) = e^{-\pi|x|^2}$ である。また、$n = 1$、$t = \dfrac{1}{4}$ では、$\Phi(x, t) = \dfrac{1}{\sqrt{\pi}}e^{-x^2}$ で、$\Phi(0, t) = \dfrac{1}{\sqrt{\pi}} \approx 0.564$ である。時間が $0$ に近づくと、$\Phi(0, t) = (4\pi t)^{-n/2}$ は、限りなく大きくなる)
  - Proposition 3.4-1 (熱核の性質：次が成り立つ。 (1) $\Phi$ は $\mathbb{R}^n \times (0, \infty)$ で、$C^\infty$ 級で、$\partial_t\Phi = \Delta\Phi$ を満たす。 (2) $\Phi > 0$ で、各 $t > 0$ について、次が成り立つ。 $\int_{\mathbb{R}^n}\Phi(x, t)\,dx = 1$ (3) 任意の $\delta > 0$ について、$t \to +0$ のとき、$\displaystyle \int_{|x| \ge \delta}\Phi(x, t)\,dx \to 0$ である。 (4) $t, s > 0$ について、$\Phi(\cdot, t) * \Phi(\cdot, s) = \Phi(\cdot, t + s)$ である)
  - Proof ((1) $\partial_{x_i}\Phi = -\dfrac{x_i}{2t}\Phi$、$\partial_{x_i}^2\Phi = \Bigl(-\dfrac{1}{2t} + \dfrac{x_i^2}{4t^2}\Bigr)\Phi$ なので、$\Delta\Phi = \Bigl(-\dfrac{n}{2t} + \dfrac{|x|^2}{4t^2}\Bigr)\Phi$ である)
  - Example 3.4-2 (半群性の分散による確認：$n = 1$ では、$\Phi(\cdot, t)$ は、平均 $0$、分散 $2t$ の正規分布の密度関数である。独立な確率変数の和の分散は、分散の和なので、$\Phi(t) * \Phi(s)$ は分散 $2t + 2s = 2(t + s)$ の正規分布の密度、すなわち $\Phi(t + s)$ である。たとえば、$t = s = \dfrac{1}{4}$ では、$\Phi(t) * \Phi(s)$ は、分散 $1$ の正規分布で、$\Phi(\cdot, 1/2)$ に等しい)

- **2. コーシー問題の解**
  - Theorem 3.4-1 (全空間のコーシー問題：$g$ を、$\mathbb{R}^n$ 上の有界連続関数とし、次で $u$ を定める。 $u(x, t) = \int_{\mathbb{R}^n}\Phi(x - y, t)\,g(y)\,dy = (\Phi(t) * g)(x)$ このとき、$u \in C^\infty(\mathbb{R}^n \times (0, \infty))$ で、$\partial_tu = \Delta u$ を満たす。また、$\inf g \le u \le \sup g$ で、すべての $x_0 \in \mathbb{R}^n$ について、$(x, t) \to (x_0, 0)$（$t > 0$）のとき、$u(x, t) \to g(x_0)$ である)
  - Proof ($t \ge t_0 > 0$ では、$\Phi$ の任意の階数の偏導関数は、$(1 + |x|)^m e^{-|x|^2/(4t)}$ の形の項の和で、$m$ は階数で決まるので、$x$ について可積分な関数 $\Psi(x) = C(1 + |x|)^me^{-|x|^2/(8T)}$ で、$t \in [t_0, T]$ に対して一様に押さえられる)
  - Example 3.4-3 (区間を初期値とする熱方程式：$n = 1$、$g = \mathbf{1}_{(-1, 1)}$（区間 $(-1, 1)$ の指示関数）とする。$g$ は連続ではないが、$u = \Phi(t) * g$ は、$t > 0$ で意味をもち、原点では、次のようになる。 $u(0, t) = \int_{-1}^1\frac{1}{\sqrt{4\pi t}}e^{-y^2/(4t)}dy = \operatorname{erf}\Bigl(\frac{1}{2\sqrt{t}}\Bigr)$ たとえば $t = \dfrac{1}{4}$ では、$\operatorname{erf}(1) \approx 0.8427$ で、$0 \le u \le 1$ を満たす。$t \to \infty$ では $u(0, t) \approx \dfrac{1}{\sqrt{\pi t}} \to 0$ で、熱が全体に広がって、薄まる)
  - Theorem 3.4-2 (熱核による減衰評価：$u(t) = \Phi(t) * g$ とする。$1 \le p \le \infty$ ならば、次が成り立つ。 $\|u(t)\|_{L^p} \le \|g\|_{L^p}$ また、次の 2 つが成り立つ。 $\|u(t)\|_{L^\infty} \le (4\pi t)^{-n/2}\|g\|_{L^1}, \|u(t)\|_{L^\infty} \le (8\pi t)^{-n/4}\|g\|_{L^2}$)
  - Proof ($p < \infty$ とする。$\Phi(x - \cdot, t)\,dy$ は、全質量 $1$ の確率測度なので、イェンセンの不等式から、$|u(x, t)|^p \le \displaystyle \int\Phi(x - y, t)\,|g(y)|^p\,dy$ である)
  - Example 3.4-4 (熱の薄まり方：$n = 3$、$g \ge 0$、$\|g\|_{L^1} = 1$（全熱量が $1$）とする。Theorem 3.4-2 から、$u(x, t) \le (4\pi t)^{-3/2}$ で、$t = \dfrac{1}{4\pi}$ では $u \le 1$、$t = \dfrac{1}{\pi}$ では $u \le 4^{-3/2} = \dfrac{1}{8}$ である。時間が 4 倍になると、最大値の上界は $8$ 分の $1$ になる。次元 $n$ が大きいほど、拡散による薄まりは、速い)

- **3. 有界領域との比較**
  - Theorem 3.4-3 (全空間の解との比較：$\Omega$ を、有界な開集合とし、$L = -\Delta$ とする。$g \in L^2(\Omega)$、$g \ge 0$ とし、$\bar{g}$ を、$g$ の $\Omega$ の外を $0$ とする延長とする。このとき、ほとんどすべての $x \in \Omega$、$t > 0$ について、次が成り立つ。 $(S(t)g)(x) \le (\Phi(t) * \bar{g})(x)$)
  - Proof (（概略）$u_1 = S(t)g$、$u_2 = \Phi(t) * \bar{g}$ とおく。$g \not\equiv 0$ なら、$u_2 > 0$ である)
  - Example 3.4-5 (区間の中点での比較：$\Omega = (0, 1)$ で、中点 $1/2$ に集中する初期値（デルタ関数）を考えると、$S(t)g$ の中点での値は、ディリクレ熱核 $\displaystyle p(t) = \displaystyle \sum_{k=1}^\infty e^{-k^2\pi^2t}\bigl(\sqrt{2}\sin\tfrac{k\pi}{2}\bigr)^2 = 2\sum_{k\text{ は奇数}}e^{-k^2\pi^2t}$ になる。Theorem 3.4-3 により、$p(t) \le \Phi(0, t) = (4\pi t)^{-1/2}$ である。数値で確かめると、$t = 0.01$ では、$p(t) \approx 2.82095$、$\Phi(0, t) \approx 2.82095$ で、ほぼ等しい。$t = 0.05$ では、$p(t) \approx 1.2446$、$\Phi(0, t) \approx 1.2616$ で、境界の影響が現れ、$p(t)$ が小さくなる)
  - Remark (熱核と最大値原理・無限伝播速度：熱核 $\Phi$ は、すべての $x$ で正です。したがって、初期値が非負で $0$ でなければ、たとえ、ある小さな集合の外で $0$ であっても、$t > 0$ では、解は、あらゆる点で正になります。熱の伝わる速さは、無限です)

### §3.5 放物型方程式の正則性
**内容:** 時間・空間の正則性の向上定理の主張

- **1. 平滑化の評価**
  - Theorem 3.5-1 (熱半群の平滑化評価：$\alpha \ge 0$ とする。$t > 0$ ならば、$S(t)$ は $L^2$ を $D(A^\alpha)$ に写し、次が成り立つ。 $\|A^\alpha S(t)g\|_{L^2} \le \Bigl(\frac{\alpha}{et}\Bigr)^\alpha\|g\|_{L^2}$ ただし、$\alpha = 0$ のときは右辺の係数を $1$ とする。さらに、$k = 0, 1, 2, \dots$ について、$\dfrac{d^k}{dt^k}S(t)g = (-A)^kS(t)g$ で、$t \mapsto S(t)g$ は $(0, \infty)$ から $L^2$ への $C^\infty$ 級の写像である)
  - Proof ($\displaystyle \sup_{\lambda > 0}\lambda^\alpha e^{-\lambda t}$ は、$\lambda = \alpha/t$ でとられ、その値は $(\alpha/(et))^\alpha$ である)
  - Example 3.5-1 (不連続な初期値での勾配の発散：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$g = 1$ とする。$\displaystyle S(t)g = \displaystyle \sum_{k\text{ は奇数}}\dfrac{4}{k\pi}e^{-k^2\pi^2t}\sin k\pi x$（Example 3.3-3）なので、次が成り立つ。 $\|\partial_xS(t)g\|_{L^2}^2 = 8\sum_{k\text{ は奇数}}e^{-2k^2\pi^2t}$ この右辺は、$t \to 0$ で、$\sqrt{2/(\pi t)}$ に近い値になる。たとえば $t = 0.01$ では、右辺は $7.979$ で、$\sqrt{2/(0.01\pi)} = 7.979$ とほぼ一致する。Theorem 3.5-1 の $\alpha = 1/2$ の評価 $\|A^{1/2}S(t)g\|^2 \le \dfrac{1}{2et}\|g\|^2$ は、$t = 0.01$ で $18.4$ 以下を与え、確かに成り立っている。$\|\partial_xS(t)g\|^2$ は、$t^{-1/2}$ の程度で発散するが、$t^{-1/2}$ は $(0, T)$ で可積分なので、時間積分は有限で、$u \in L^2(0, T; H_0^1)$ とは矛盾しない)

- **2. エネルギー法による正則性**
  - Theorem 3.5-2 (放物型方程式の $H^1$ 正則性：$g \in H_0^1(\Omega)$、$f \in L^2(0, T; L^2)$ とする。このとき、弱解は、次を満たす。 $u \in L^\infty(0, T; H_0^1) \cap L^2(0, T; D(A)), \qquad u' \in L^2(0, T; L^2)$ さらに、次が成り立つ（$C = 6$ でよい）。 $\sup_{0 \le t \le T}B[u(t), u(t)] + \int_0^T\|u'\|^2dt + \int_0^T\|Au\|^2dt \quad \le C\Bigl(B[g, g] + \int_0^T\|f\|^2dt\Bigr)$)
  - Proof (ガレルキン近似 $u_m$（Proposition 3.1-1）の方程式の、第 $k$ 式に $c_k'(t)$ をかけて足すと、$\|u_m'\|^2 + B[u_m, u_m'] = (f, u_m')$ である)
  - Example 3.5-2 (放物線の初期値でのエネルギーの散逸：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$f = 0$、$g = x(1 - x) \in H_0^1$ とする。固有関数展開から、$u' = -Au = -\sum\lambda_kg_ke^{-\lambda_kt}w_k$ なので、全時間での積分は、次のようになる。 $\int_0^\infty\|u'\|^2dt = \sum_k\lambda_k^2g_k^2\int_0^\infty e^{-2\lambda_kt}dt = \frac{1}{2}\sum_k\lambda_kg_k^2 = \frac{1}{2}B[g, g]$ $\displaystyle B[g, g] = \displaystyle \int_0^1(1 - 2x)^2dx = \dfrac{1}{3}$ なので、$\displaystyle \int_0^\infty\|u'\|^2dt = \dfrac{1}{6}$ である。これは、Theorem 3.5-2 の証明で現れる関係式 $\displaystyle \int_0^T\|u'\|^2dt = \dfrac{1}{2}\bigl(B[g, g] - B[u(T), u(T)]\bigr)$（$f = 0$）で、$T \to \infty$ とした場合にあたる)
  - Theorem 3.5-3 (内部での $C^\infty$ 正則性：$L = -\Delta$ とし、$f = 0$、$g \in L^2(\Omega)$ とする。このとき、弱解 $u$ は、$\Omega \times (0, \infty)$ で $C^\infty$ 級で、$\partial_tu = \Delta u$ を、古典的な意味で満たす)
  - Proof (（概略）Theorem 3.5-1 により、$t > 0$ では、$u(t) \in D(A^k)$（すべての $k$）である。$u(t) \in D(A^k)$ ならば、$A^ju \in L^2$（$j \le k$）で、各 $j$ について、$u$ は $-\Delta(A^{j-1}u) = A^ju$ を超関数の意味で満たす)
  - Remark (放物型方程式の正則性と他の型との比較：Theorem 3.5-1 の評価 $\|A^kS(t)\| \le (k/(et))^k$ は、$k!$ との比較から、$t \mapsto S(t)g$ が、実解析的であることまで導きます。熱方程式の解は、$t > 0$ で、時間について実解析的なのです)

---

## Chapter 4: 双曲型方程式
**テーマ:** 波動方程式・エネルギー法・有限伝播速度・コーシー問題

### §4.1 波動方程式のコーシー問題
**内容:** 弱解の定義、エネルギー保存則の導出

- **1. 弱解の定義**
  - Definition 4.1-1 (波動方程式の弱解：$g \in H_0^1(\Omega)$、$h \in L^2(\Omega)$、$f \in L^2(0, T; L^2)$ とする。関数 $u$ が、初期値問題 $\partial_t^2u + Lu = f, \qquad u(0) = g, \quad u'(0) = h$ の弱解であるとは、次を満たすことをいう。 (1) $u \in L^2(0, T; H_0^1)$、$u' \in L^2(0, T; L^2)$、$u'' \in L^2(0, T; H^{-1})$ である。 (2) ほとんどすべての $t$ と、すべての $v \in H_0^1$ について、次が成り立つ。 $\langle u''(t), v\rangle + B[u(t), v] = (f(t), v)$ (3) $u(0) = g$（$L^2$ で）、$u'(0) = h$（$H^{-1}$ で）が成り立つ)
  - Example 4.1-1 (弦の振動：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$f = 0$ とする。$u(x, t) = \cos(\pi t)\sin\pi x$ は、$g = \sin\pi x$、$h = 0$ の弱解である。実際、$u'' = -\pi^2\cos(\pi t)\sin\pi x$ で、$v \in H_0^1$ について、部分積分により $B[u, v] = \pi^2\cos(\pi t)(\sin\pi x, v)$ なので、$\langle u'', v\rangle + B[u, v] = 0$ である。また、$u'(0) = 0 = h$ である。同様に、$\dfrac{1}{\pi}\sin(\pi t)\sin\pi x$ は、$g = 0$、$h = \sin\pi x$ の弱解である)

- **2. 固有関数展開による構成**
  - Theorem 4.1-1 (波動方程式の弱解の存在：$g \in H_0^1$、$h \in L^2$、$f = 0$ とする。このとき、次で定まる $u$ は、弱解である。 $u(t) = \sum_{k=1}^\infty\Bigl(g_k\cos\sqrt{\lambda_k}\,t + \frac{h_k}{\sqrt{\lambda_k}}\sin\sqrt{\lambda_k}\,t\Bigr)w_k$ さらに、$u \in C([0, T]; H_0^1)$、$u' \in C([0, T]; L^2)$ である)
  - Proof ($c_k(t) = g_k\cos\sqrt{\lambda_k}t + (h_k/\sqrt{\lambda_k})\sin\sqrt{\lambda_k}t$ とおくと、$|c_k(t)|^2 \le 2g_k^2 + 2h_k^2/\lambda_k$ なので、$B[u, u]$ に当たる級数 $\sum\lambda_kc_k^2 \le 2\sum(\lambda_kg_k^2 + h_k^2)$ は、$t$ について一様に収束する)
  - Example 4.1-2 (2 つのモードの重ね合わせ：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$h = 0$、$g = \sin\pi x + \dfrac{1}{3}\sin 3\pi x$ とする。$\sqrt{\lambda_k} = k\pi$ で、$g$ は、固有関数 $\sin k\pi x$（$k = 1, 3$）の線形結合なので、解は、各モードに $\cos(k\pi t)$ をかけた、次の形になる。 $u(x, t) = \cos(\pi t)\sin\pi x + \frac{1}{3}\cos(3\pi t)\sin 3\pi x$ $t = 2$ では、$\cos 2\pi = \cos 6\pi = 1$ なので、$u(x, 2) = g(x)$ で、解は周期 $2$ の周期関数である。$t = 1$ では、$\cos\pi = -1$、$\cos 3\pi = -1$ なので、$u(x, 1) = -g(x)$ である。熱方程式の解 $e^{-\pi^2t}\sin\pi x + \cdots$ が減衰して消えるのと、対照的である)

- **3. エネルギー保存**
  - Definition 4.1-2 (波動方程式のエネルギー：$u$ を、Definition 4.1-1 の弱解とする。次で定まる $E(t)$ を、時刻 $t$ のエネルギーという。 $E(t) = \frac{1}{2}\|u'(t)\|_{L^2}^2 + \frac{1}{2}B[u(t), u(t)]$ 第 1 項を運動エネルギー、第 2 項をポテンシャルエネルギーという)
  - Example 4.1-3 (弦のエネルギー：$\Omega = (0, 1)$、$L = -d^2/dx^2$、$f = 0$、$u = \cos(\pi t)\sin\pi x$（Example 4.1-1）とする。$u' = -\pi\sin(\pi t)\sin\pi x$ で、$\|u'\|^2 = \dfrac{\pi^2}{2}\sin^2\pi t$、$\displaystyle B[u, u] = \displaystyle \int_0^1u_x^2dx = \dfrac{\pi^2}{2}\cos^2\pi t$ なので、次が成り立つ。 $E(t) = \frac{\pi^2}{4}\sin^2\pi t + \frac{\pi^2}{4}\cos^2\pi t = \frac{\pi^2}{4}$ 運動エネルギーとポテンシャルエネルギーは、互いに入れ替わるが、和は、一定である)
  - Theorem 4.1-2 (エネルギー保存則：$f = 0$ とする。Theorem 4.1-1 の弱解 $u$ について、すべての $t$ で、次が成り立つ。 $E(t) = E(0) = \frac{1}{2}\|h\|_{L^2}^2 + \frac{1}{2}B[g, g]$)
  - Proof ($u' = \sum c_k'w_k$ と $B[u, u] = \sum\lambda_kc_k^2$（Theorem 4.1-1 の証明）から、$\displaystyle E(t) = \dfrac{1}{2}\sum_k\bigl(c_k'(t)^2 + \lambda_kc_k(t)^2\bigr)$ である)
  - Remark (波動方程式と熱方程式の違い：各固有モードのエネルギー $E_k = \dfrac{1}{2}(\lambda_kg_k^2 + h_k^2)$ は、それぞれ保存されます。高い振動数の成分が、時間とともに減衰して消える熱方程式と違い、波動方程式では、どのモードも、減衰しません)

### §4.2 エネルギー法と一意性
**内容:** エネルギー法による一意性の証明

- **1. 弱解の一意性**
  - Theorem 4.2-1 (弱解の一意性：$g \in H_0^1$、$h \in L^2$、$f \in L^2(0, T; L^2)$ とする。Definition 4.1-1 の弱解は、高々一つである)
  - Proof (差をとると、$f = 0$、$g = 0$、$h = 0$ のとき、弱解 $u$ が $u = 0$ であることを示せばよい。$0 < s < T$ を固定し、次で、テスト関数 $v$ を定める)
  - Example 4.2-1 (積分したテスト関数の確認：$\Omega = (0, 1)$、$L = -d^2/dx^2$ で、$u = \dfrac{1}{\pi}\sin(\pi t)\sin\pi x$（Example 4.1-1 の、$g = 0$、$h = \sin\pi x$ の解）を考える。$u'(0) = h \ne 0$ なので、証明の計算では、境界項 $-(u'(0), v(0))$ が消えず、一般に、次の等式が得られる。 $-(h, v(0)) + \frac{1}{2}\|u(s)\|^2 - \frac{1}{2}\|g\|^2 + \frac{1}{2}B[v(0), v(0)] = 0$ $s = 1$ とすると、$\displaystyle v(t) = \displaystyle \int_t^1u\,d\tau = \dfrac{1 + \cos\pi t}{\pi^2}\sin\pi x$ で、$v(0) = \dfrac{2}{\pi^2}\sin\pi x$ である。$(h, v(0)) = \dfrac{1}{\pi^2}$、$u(1) = 0$、$g = 0$、$\dfrac{1}{2}B[v(0), v(0)] = \dfrac{1}{2}\cdot\dfrac{4}{\pi^4}\cdot\dfrac{\pi^2}{2} = \dfrac{1}{\pi^2}$ なので、等式の左辺は $-\dfrac{1}{\pi^2} + 0 - 0 + \dfrac{1}{\pi^2} = 0$ となり、確かに成り立つ。$h = 0$ のとき、この等式は、$\dfrac{1}{2}\|u(s)\|^2 + \dfrac{1}{2}B[v(0), v(0)] = 0$ となる)

- **2. エネルギーの保存と安定性**
  - Theorem 4.2-2 (弱解のエネルギー保存と安定性：$f = 0$ とする。弱解 $u$ は、Theorem 4.1-1 の級数で与えられ、そのエネルギーは、$E(t) = E(0)$ である。また、データ $(g_1, h_1)$、$(g_2, h_2)$ に対する弱解 $u_1$、$u_2$ の差について、次が成り立つ。 $\|u_1'(t) - u_2'(t)\|_{L^2}^2 \quad + B[u_1(t) - u_2(t), u_1(t) - u_2(t)] = \|h_1 - h_2\|_{L^2}^2 + B[g_1 - g_2, g_1 - g_2]$)
  - Proof (Theorem 4.1-1 の級数 $\tilde{u}$ は、弱解である。Theorem 4.2-1 により、任意の弱解 $u$ は $\tilde{u}$ に一致する。したがって、エネルギー保存は、Theorem 4.1-2 から従う)
  - Example 4.2-2 (初期値の誤差の伝わり方：$\Omega = (0, 1)$、$L = -d^2/dx^2$ とし、$h_1 = h_2 = 0$、$g_1 = \sin\pi x$、$g_2 = \sin\pi x + \varepsilon\sin 10\pi x$ とする。差は $g_1 - g_2 = -\varepsilon\sin 10\pi x$ で、$B[g_1 - g_2, g_1 - g_2] = \dfrac{\varepsilon^2(10\pi)^2}{2} = 50\pi^2\varepsilon^2$ である。Theorem 4.2-2 により、解の差について、$\|u_1' - u_2'\|^2 + B[u_1 - u_2, u_1 - u_2]$ は、すべての時刻で $50\pi^2\varepsilon^2$ に等しい。この量は、時間とともに増えることも、減ることもない。高い振動数の誤差ほど、勾配の大きさのために、この量は大きくなる)
  - Remark (弱解の枠組みの意味と限界：Theorem 4.2-1 の証明の工夫は、波動方程式の弱解の一意性を示す標準的な方法です。方程式に $u'$ を直接かけられないとき、$u$ の時間積分をテスト関数にすることで、$\|u(s)\|^2$ を、エネルギーに相当する量で表せることが、鍵でした)

### §4.3 有限伝播速度
**内容:** 依存領域・影響領域の定義、有限伝播速度の証明

- **1. 依存領域と影響領域**
  - Definition 4.3-1 (依存領域と影響領域：点 $(x_0, t_0)$（$t_0 > 0$）に対し、次の集合を、$(x_0, t_0)$ の後ろ向きの円錐という。 $K(x_0, t_0) = \{(x, t) : 0 \le t \le t_0,\ |x - x_0| \le t_0 - t\}$ 初期時刻 $t = 0$ での断面 $B(x_0, t_0)$ を、$(x_0, t_0)$ の依存領域という。また、$\mathbb{R}^n$ の集合 $S$ に対し、$\{(x, t) : t \ge 0,\ \operatorname{dist}(x, S) \le t\}$ を、$S$ の影響領域という)
  - Example 4.3-1 (円錐と影響領域：$n = 2$ とする。点 $(x_0, t_0) = (0, 2)$ の依存領域は、原点を中心とする半径 $2$ の円板 $B(0, 2)$ で、時刻 $t = 1$ での円錐 $K$ の断面は、半径 $1$ の円板である。また、原点 $S = \{0\}$ の影響領域の、時刻 $t = 3$ での断面は、半径 $3$ の円板である)

- **2. 局所エネルギーの減少**
  - Theorem 4.3-1 (局所エネルギーの非増加：$u \in C^2(\mathbb{R}^n \times [0, T])$ が $\partial_t^2u = \Delta u$ を満たすとする。$(x_0, t_0)$（$t_0 \le T$）に対し、次で $e(t)$ を定める。 $e(t) = \frac{1}{2}\int_{B(x_0, t_0 - t)}\bigl(u_t^2 + |\nabla u|^2\bigr)\,dx \qquad (0 \le t \le t_0)$ このとき、$e$ は、$[0, t_0]$ で単調に減少する（非増加である）)
  - Proof (球の半径が $t_0 - t$ で、時間とともに縮むことに注意して、微分する。半径の変化による境界項と、積分の中の時間微分から、次を得る)
  - Example 4.3-2 (定在波の局所エネルギー：$n = 1$ で、$u(x, t) = \cos x\cos t$ は、$u_{tt} = u_{xx}$ を満たす。$(x_0, t_0) = (0, \pi/2)$ とし、$r = \dfrac{\pi}{2} - t$ とすると、$u_t^2 + u_x^2 = \cos^2x\sin^2t + \sin^2x\cos^2t$ なので、$\displaystyle e(t) = \dfrac{1}{2}\displaystyle \int_{-r}^r(\cos^2x\sin^2t + \sin^2x\cos^2t)\,dx$ である。$t = 0$（$r = \pi/2$）では $\displaystyle e(0) = \dfrac{1}{2}\int_{-\pi/2}^{\pi/2}\sin^2x\,dx = \dfrac{\pi}{4} \approx 0.785$ である。$t = \pi/4$（$r = \pi/4$）では、$\sin^2t = \cos^2t = \dfrac{1}{2}$ なので、$e(\pi/4) = \dfrac{1}{2}\cdot\dfrac{1}{2}\cdot\dfrac{\pi}{2} = \dfrac{\pi}{8} \approx 0.393$ である。$t = \pi/2$ では $r = 0$ で $e = 0$ なので、$e$ は、確かに減少している)

- **3. 有限伝播速度**
  - Theorem 4.3-2 (有限伝播速度：$u \in C^2(\mathbb{R}^n \times [0, T])$ が $\partial_t^2u = \Delta u$ を満たし、$B(x_0, t_0)$ で、$u(\cdot, 0) = 0$、$u_t(\cdot, 0) = 0$ とする。このとき、円錐 $K(x_0, t_0)$ 全体で、$u = 0$ である)
  - Proof (仮定より $e(0) = 0$ である。$e \ge 0$ で非増加（Theorem 4.3-1）なので、$e(t) = 0$（$0 \le t \le t_0$）で、したがって、$B(x_0, t_0 - t)$ で $u_t = 0$、$\nabla u = 0$ である)
  - Corollary 4.3-1 (波の到達範囲：$u \in C^2$ が、$\partial_t^2u = \Delta u$ を満たし、初期値 $u(\cdot, 0)$、$u_t(\cdot, 0)$ が、集合 $S$ の外で $0$ であるとする。このとき、$S$ の影響領域の外、つまり、$\operatorname{dist}(x, S) > t$ を満たす $(x, t)$ では、$u(x, t) = 0$ である)
  - Proof ($\operatorname{dist}(x, S) > t$ とすると、球 $B(x, t)$ は $S$ と交わらないので、その上で初期値は $0$ である。Theorem 4.3-2（$(x_0, t_0) = (x, t)$）により、$u(x, t) = 0$ である)
  - Example 4.3-3 (伝播速度の鋭さ：$n = 1$ とし、$g = 0$、$h \ge 0$ を、$(-1, 1)$ で正で、その外で $0$ の滑らかな関数とする。ダランベールの公式（3-5 微分方程式II の Theorem 6.2-1）から、$\displaystyle u(x, t) = \dfrac{1}{2}\displaystyle \int_{x-t}^{x+t}h(y)\,dy$ である。$x > 1$ のとき、$[x - t, x + t]$ が $(-1, 1)$ と交わるのは、$x - t < 1$、つまり $t > x - 1$ のときで、このとき $u > 0$ である。したがって、$u(x, t) > 0$ となる最初の時刻は、ちょうど $t = x - 1 = \operatorname{dist}(x, [-1, 1])$ で、Corollary 4.3-1 の評価は、改善できない)
  - Remark (無限伝播速度との対比と一般化：Corollary 4.3-1 は、熱方程式の性質（解は、$t > 0$ で、あらゆる点で正になる）と、鋭い対照をなします。熱方程式の情報は無限の速さで伝わり、波動方程式の情報は、速さ $1$ で伝わります)

### §4.4 基本解と解の表示
**内容:** 奇数・偶数次元でのキルヒホッフ・ポアソンの公式

- **1. 球面平均**
  - Definition 4.4-1 (球面平均：$\varphi$ を $\mathbb{R}^n$ 上の連続関数とし、$\omega_n$ を単位球面の表面積とする。$x \in \mathbb{R}^n$、$r > 0$ に対し、次で定まる $M_\varphi(x; r)$ を、$x$ を中心とする半径 $r$ の球面での、$\varphi$ の球面平均という。 $M_\varphi(x; r) = \frac{1}{\omega_nr^{n-1}}\int_{\partial B(x, r)}\varphi\,dS = \frac{1}{\omega_n}\int_{|\omega| = 1}\varphi(x + r\omega)\,dS(\omega)$ また、$M_\varphi(x; 0) = \varphi(x)$ と定める)
  - Example 4.4-1 (2 次関数の球面平均：$\varphi(y) = |y|^2$ とする。$\displaystyle \frac{1}{\omega_n}\int_{|\omega|=1}\omega\,dS(\omega) = 0$ と $|\omega| = 1$ から、$\displaystyle M_\varphi(x; r) = \dfrac{1}{\omega_n}\displaystyle \int_{|\omega|=1}\bigl(|x|^2 + 2r\,x \cdot \omega + r^2\bigr)\,dS(\omega) = |x|^2 + r^2$ である。たとえば、$x = (1, 0, 0)$、$r = 2$ では、球面平均は $1 + 4 = 5$ で、中心での値 $\varphi(x) = 1$ より大きい)
  - Lemma 4.4-1 (オイラー＝ポアソン＝ダルブーの方程式：$u \in C^2(\mathbb{R}^n \times [0, \infty))$ が $\partial_t^2u = \Delta u$ を満たすとし、$U(r, t) = M_{u(\cdot, t)}(x; r)$（$x$ を固定）とおく。このとき、$r > 0$ で、次が成り立つ。 $U_{tt} = U_{rr} + \frac{n - 1}{r}U_r$)
  - Proof ($\displaystyle U(r, t) = \dfrac{1}{\omega_n}\displaystyle \int_{|\omega|=1}u(x + r\omega, t)\,dS(\omega)$ を、$r$ で微分すると、発散定理から、次を得る)

- **2. 3 次元の解の公式**
  - Theorem 4.4-1 (キルヒホッフの公式：$n = 3$ とし、$g \in C^3$、$h \in C^2$ とする。このとき、$C^2$ 級の解 $u$ は、次の式で与えられる。 $u(x, t) = \frac{\partial}{\partial t}\bigl(t\,M_g(x; t)\bigr) + t\,M_h(x; t)$ $F_{x,t}(y) = g(y) + \nabla g(y) \cdot (y - x) + t\,h(y)$ とおくと、同じことだが、次のように書ける。 $u(x, t) = \frac{1}{4\pi t^2}\int_{\partial B(x, t)}F_{x,t}(y)\,dS(y)$ 逆に、この式で定まる $u$ は、$C^2$ 級の解である)
  - Proof (（概略）$x$ を固定し、$\tilde{U}(r, t) = rU(r, t)$ とおく)
  - Example 4.4-2 (球に集中した初速度：$n = 3$、$g = 0$、$h = \mathbf{1}_{|y| < 1}$（単位球の指示関数）とする。$h$ は連続ではないが、公式は、そのまま使える（なめらかな関数で近似した解の極限として、一般化された意味の解を与える）。$u(x, t) = t\,M_h(x; t)$ で、$M_h$ は、球面 $\partial B(x, t)$ のうち、単位球に含まれる部分の面積の割合である。原点では、$|y| = t$ の球面が、$t < 1$ ならば単位球に完全に入り、$t > 1$ なら外に出るので、$u(0, t) = t$（$t < 1$）、$u(0, t) = 0$（$t > 1$）である。$|x| = d > 1$ では、球面と単位球の交わりは、余弦定理から、$d - 1 < t < d + 1$ のときだけ空でなく、$M_h = \dfrac{1 - (d - t)^2}{4dt}$ となるので、次が成り立つ。 $u(x, t) = \begin{cases}\dfrac{1 - (d - t)^2}{4d} & (d - 1 < t < d + 1) \\ 0 & (\text{それ以外})\end{cases}$ たとえば、$d = 2$、$t = 2$ では、$u = \dfrac{1}{8}$ である。波は、時刻 $d - 1$ に到着し、時刻 $d + 1$ に通り過ぎて、その後には何も残らない)

- **3. 2 次元の解の公式**
  - Theorem 4.4-2 (ポアソンの公式：$n = 2$ とし、$g \in C^3$、$h \in C^2$ とする。$F_{x,t}$ を、Theorem 4.4-1 と同じ式で定める。このとき、$C^2$ 級の解 $u$ は、次の式で与えられる。 $u(x, t) = \frac{1}{2\pi t}\int_{B(x, t)}\frac{F_{x,t}(y)}{\sqrt{t^2 - |y - x|^2}}\,dy$)
  - Proof ($\bar{u}(x_1, x_2, x_3, t) = u(x_1, x_2, t)$ は、$\mathbb{R}^3$ 上の波動方程式の解で、初期値は、$\bar{g}(x_1, x_2, x_3) = g(x_1, x_2)$ と $\bar{h}$ である)
  - Example 4.4-3 (2 次元での尾：$n = 2$、$g = 0$、$h = \mathbf{1}_{|y| < 1}$ とする。原点では、$\displaystyle u(0, t) = \dfrac{1}{2\pi}\displaystyle \int_{|y| < \min(1, t)}\dfrac{dy}{\sqrt{t^2 - |y|^2}} = t - \sqrt{t^2 - \min(1, t)^2}$ である。$t < 1$ では $u(0, t) = t$ で、$t > 1$ では $u(0, t) = t - \sqrt{t^2 - 1}$ となる。たとえば、$u(0, 2) = 2 - \sqrt{3} \approx 0.268$、$u(0, 10) = 10 - \sqrt{99} \approx 0.050$ で、$t \to \infty$ で $\dfrac{1}{2t} \to 0$ には近づくが、いつまでも $0$ にならない)
  - Corollary 4.4-1 (ホイヘンスの原理：$n = 3$ で、初期値 $g$、$h$ が、有界集合 $S$ の外で $0$ とする。このとき、$u(x, t)$ が $0$ でない値をとりうるのは、$\displaystyle \operatorname{dist}(x, S) \le t \le \sup_{y \in S}|x - y|$ のときだけである。特に、$u(x, t)$ は、球面 $\partial B(x, t)$ 上の初期値だけで決まる)
  - Proof (Theorem 4.4-1 の式は、球面 $\partial B(x, t)$ 上の $g$、$\nabla g$、$h$ の値だけを使う。この球面が $S$ と交わらなければ、積分は $0$ である)
  - Remark (次元による波の違い：Corollary 4.4-1 は、3 次元（一般に、$3$ 以上の奇数次元）での、ホイヘンスの原理です。波は、時刻 $\operatorname{dist}(x, S)$ に到着し、時刻 $\sup|x - y|$ に通り過ぎて、その後は静かになります)

---

## Chapter 5: 変分法の直接法
**テーマ:** 弱下半連続性・強圧性・最小化問題・オイラー＝ラグランジュ方程式

### §5.1 変分問題の定式化
**内容:** エネルギー汎関数の最小化問題としてのPDEの定式化

- **1. 変分問題の定式化**
  - Definition 5.1-1 (変分問題：$F: \Omega \times \mathbb{R} \times \mathbb{R}^n \to \mathbb{R}$ を、$x$ について可測で、$(s, \xi)$ について連続な関数とする。$u \in W^{1,p}(\Omega)$ に対し、次の量を、エネルギー汎関数という。 $I[u] = \int_\Omega F(x, u(x), \nabla u(x))\,dx$ $u_0 \in W^{1,p}(\Omega)$ を固定し、許容関数の集合を $\mathcal{A} = u_0 + W_0^{1,p}(\Omega)$ とする。$\mathcal{A}$ 上で $I$ を最小にする $u$ を求める問題を、変分問題という。最小値 $\displaystyle m = \inf_{u \in \mathcal{A}}I[u]$ を達成する $u \in \mathcal{A}$ を、最小元という)
  - Example 5.1-1 (代表的な汎関数：(1) ディリクレのエネルギー：$F = \dfrac{1}{2}|\xi|^2 - f(x)s$、$p = 2$。$\displaystyle I[u] = \displaystyle \int_\Omega\Bigl(\frac{1}{2}|\nabla u|^2 - fu\Bigr)dx$ である。これは、ポアソン方程式 $-\Delta u = f$ に対応する（Theorem 2.2-2）。 (2) $p$ エネルギー：$F = \dfrac{1}{p}|\xi|^p - f(x)s$。$\displaystyle I[u] = \displaystyle \int_\Omega\Bigl(\frac{1}{p}|\nabla u|^p - fu\Bigr)dx$ である。対応する方程式は、$-\operatorname{div}(|\nabla u|^{p-2}\nabla u) = f$（$p$ ラプラス方程式）で、$p \ne 2$ では非線形である。 (3) 面積汎関数：$F = \sqrt{1 + |\xi|^2}$。$\displaystyle I[u] = \displaystyle \int_\Omega\sqrt{1 + |\nabla u|^2}\,dx$ は、グラフ $z = u(x)$ の面積で、最小元は、極小曲面を与える)
  - Example 5.1-2 (平方完成で解ける変分問題：$\Omega = (0, 1)$、$p = 2$、$F = \dfrac{1}{2}\xi^2 - s$、$u_0 = 0$ とする。$u_* = \dfrac{x(1-x)}{2}$ は、$-u_*'' = 1$、$u_*(0) = u_*(1) = 0$ を満たす。$u = u_* + v$（$v \in H_0^1$）と書くと、$\displaystyle \int_0^1u_*'v'\,dx = -\int_0^1u_*''v\,dx = \int_0^1v\,dx$ なので、次が成り立つ。 $I[u_* + v] = I[u_*] + \frac{1}{2}\int_0^1v'^2\,dx = -\frac{1}{24} + \frac{1}{2}\int_0^1v'^2\,dx$ ここで $I[u_*] = \dfrac{1}{2}\cdot\dfrac{1}{12} - \dfrac{1}{12} = -\dfrac{1}{24}$ である。したがって、$m = -\dfrac{1}{24}$ で、最小元は $u_*$ だけである)
  - Definition 5.1-2 (最小化列：$\mathcal{A}$ の関数の列 $\{u_k\}$ が、$I[u_k] \to m$ を満たすとき、最小化列という。$m = -\infty$ でなければ、最小化列は存在する（下限の定義）)
  - Example 5.1-3 (最小化列の例：Example 5.1-2 で、$u_k = u_* + \dfrac{1}{k}\sin\pi x$ とすると、$v = \dfrac{1}{k}\sin\pi x$ から、$I[u_k] = -\dfrac{1}{24} + \dfrac{1}{2}\cdot\dfrac{\pi^2}{2k^2} = -\dfrac{1}{24} + \dfrac{\pi^2}{4k^2}$ で、$k \to \infty$ で $m = -\dfrac{1}{24}$ に収束する。したがって、$\{u_k\}$ は最小化列で、$u_*$ に一様収束する)

- **2. 最小元が存在しない例**
  - Proposition 5.1-1 (ワイエルシュトラスの例：$u \in H^1(-1, 1)$（$u(-1) = -1$、$u(1) = 1$ を満たすもの）に対し、次のエネルギーを考える。 $J[u] = \int_{-1}^1x^2u'(x)^2\,dx$ このとき、$\inf J = 0$ だが、$J[u] = 0$ となる $u$ は存在しない。つまり、最小元はない)
  - Proof ($\varepsilon > 0$ に対し、$u_\varepsilon(x) = \dfrac{\arctan(x/\varepsilon)}{\arctan(1/\varepsilon)}$ とおく)
  - Example 5.1-4 (ワイエルシュトラスの例の最小化列：Proposition 5.1-1 の $u_\varepsilon$ について、$J[u_\varepsilon]$ は、$\varepsilon = 0.5$ で約 $0.288$、$\varepsilon = 0.1$ で約 $0.0634$、$\varepsilon = 0.01$ で約 $0.00637$ である。$u_\varepsilon$ は、$x = 0$ の近くで急激に $-1$ から $1$ に変化し、その外では、ほぼ一定になる。$\varepsilon \to 0$ で、$u_\varepsilon$ は、符号関数 $\operatorname{sgn}x$ に、各点で収束し、これは $H^1$ の元ではない)
  - Remark (直接法の手順と、必要な条件：Proposition 5.1-1 は、直接法のどの条件が失われても、最小元が存在しなくなることがある例です)

### §5.2 弱下半連続性と強圧性
**内容:** 弱収束のもとでの汎関数の下半連続性の条件と証明

- **1. 強圧性**
  - Definition 5.2-1 (強圧性と弱下半連続性：エネルギー汎関数 $I: W_0^{1,p}(\Omega) \to (-\infty, \infty]$ について、次のように定める。 (1) $I$ が強圧的であるとは、$\|u\|_{W^{1,p}} \to \infty$ のとき、$I[u] \to \infty$ となることをいう。 (2) $I$ が弱下半連続であるとは、$W_0^{1,p}$ で $u_k \rightharpoonup u$（弱収束）ならば、次が成り立つことをいう。 $I[u] \le \liminf_{k\to\infty}I[u_k]$)
  - Example 5.2-1 (ノルムの弱下半連続性：$I[u] = \|\nabla u\|_{L^p}^p$ は、強圧的で、弱下半連続である。強圧性は、ポアンカレの不等式から従う。弱下半連続性は、次のようにして分かる。$u_k \rightharpoonup u$ ならば、$\nabla u_k \rightharpoonup \nabla u$（$L^p$ で）で、$\|\nabla u\|_{L^p} = \sup\{\int\nabla u \cdot \phi\,dx : \|\phi\|_{L^{p'}} \le 1\}$ の、各 $\phi$ に対する $\int\nabla u_k \cdot \phi\,dx$ は、$\int\nabla u \cdot \phi\,dx$ に収束する。したがって、$\int\nabla u \cdot \phi\,dx \le \liminf\|\nabla u_k\|_{L^p}$ で、$\phi$ について上限をとると、$\|\nabla u\|_{L^p} \le \liminf\|\nabla u_k\|_{L^p}$ である。$I$ は弱収束で連続ではない。その例は、Example 5.2-3 で見る)
  - Proposition 5.2-1 (成長条件による強圧性：$\alpha > 0$、$c \ge 0$、$f \in L^{p'}(\Omega)$ とし、$F(x, s, \xi) \ge \alpha|\xi|^p - f(x)s - c$ とする。このとき、ある定数 $C_1$ について、すべての $u \in W_0^{1,p}$ に対し、次が成り立つ。 $I[u] \ge \alpha\|\nabla u\|_{L^p}^p - C_1\|f\|_{L^{p'}}\|\nabla u\|_{L^p} - c|\Omega|$ 特に、$I$ は強圧的で、$I$ の値が $M$ 以下の $u$ の集合は、$W_0^{1,p}$ で有界である)
  - Proof (ヘルダーの不等式とポアンカレ＝フリードリクスの不等式から、$\left|\displaystyle \int fu\,dx\right| \le \|f\|_{L^{p'}}\|u\|_{L^p} \le C_1\|f\|_{L^{p'}}\|\nabla u\|_{L^p}$ である)
  - Example 5.2-2 (強圧性の下界：$\Omega = (0, 1)$、$p = 2$、$F = \dfrac{1}{2}\xi^2 - s$（$\alpha = \dfrac{1}{2}$、$f = 1$、$c = 0$）とする。ポアンカレの不等式の最良定数は $\|u\| \le \|u'\|/\pi$（Example 1.7-1）なので、$a = \|u'\|$ として、$I[u] \ge \dfrac{1}{2}a^2 - \dfrac{a}{\pi}$ である。右辺は、$a = \dfrac{1}{\pi}$ で最小値 $-\dfrac{1}{2\pi^2} \approx -0.0507$ をとる。実際の最小値 $-\dfrac{1}{24} \approx -0.0417$（Example 5.1-2）は、この下界より大きく、矛盾しない。また、$I[u] \le 0$ ならば、$a \le \dfrac{2}{\pi}$ である)

- **2. 弱下半連続性**
  - Theorem 5.2-1 (凸な汎関数の弱下半連続性：$F: \Omega \times \mathbb{R}^n \to [0, \infty)$ は、$x$ について可測、$\xi$ について連続で凸とし、$f \in L^{p'}(\Omega)$ とする。このとき、次の汎関数は、$W_0^{1,p}(\Omega)$ で弱下半連続である。 $I[u] = \int_\Omega F(x, \nabla u(x))\,dx - \int_\Omega f(x)\,u(x)\,dx$)
  - Proof ($u_k \rightharpoonup u$ とし、$\ell = \liminf I[u_k]$ とおく。$\ell = \infty$ なら明らかなので、$\ell < \infty$ とし、部分列をとって、$I[u_k] \to \ell$ としてよい)
  - Example 5.2-3 (弱収束のもとでのエネルギーの下がり方：$\Omega = (0, 1)$、$p = 2$、$F = \dfrac{1}{2}\xi^2$（$f = 0$）、$u_k = \dfrac{1}{k}\sin k\pi x$ とする。$u_k \rightharpoonup 0$（$H_0^1$ で）で、$I[u_k] = \dfrac{1}{2}\cdot\dfrac{\pi^2}{2} = \dfrac{\pi^2}{4} \approx 2.467$、$I[0] = 0$ である。Theorem 5.2-1 の不等式 $I[0] \le \liminf I[u_k]$ は、$0 < 2.467$ で、真の不等式として成り立つ。差は、$u_k$ の振動に、エネルギーが閉じ込められていることを表す)
  - Example 5.2-4 (凸でない $F$ の例：$\Omega = (0, 1)$、$p = 2$、$F = (\xi^2 - 1)^2 + s^2$ とする。$F$ は、$\xi$ について凸ではない。$u_k(x) = \operatorname{dist}\bigl(x, \tfrac{1}{k}\mathbb{Z}\bigr)$（周期 $\tfrac{1}{k}$ の、のこぎり波）とすると、$u_k(0) = u_k(1) = 0$ で、$|u_k'| = 1$ なので、$\displaystyle I[u_k] = \displaystyle \int_0^1u_k^2\,dx = \dfrac{1}{12k^2} \to 0$ である（三角波の高さ $\tfrac{1}{2k}$ の 2 乗の平均は、高さの 2 乗の $\tfrac{1}{3}$）。一方、$0 \le u_k \le \dfrac{1}{2k}$ から、$u_k \to 0$ は一様収束で、$H^1$ で有界なので、弱収束でもある。ところが、$\displaystyle I[0] = \displaystyle \int_0^1(0 - 1)^2dx = 1$ で、$I[0] > \liminf I[u_k] = 0$ となり、弱下半連続性が成り立たない)
  - Remark (凸性の役割と一般化：Example 5.2-4 は、直接法の限界を示します。$\inf I = 0$ ですが、最小元は存在しません。$I[u] = 0$ ならば、$u = 0$ かつ $|u'| = 1$ が、ほとんどすべての $x$ で成り立つ必要があり、これは矛盾するからです)

### §5.3 最小化定理
**内容:** 強圧的・弱下半連続な汎関数の最小元の存在定理の証明

- **1. 抽象的な最小化定理**
  - Theorem 5.3-1 (直接法による最小元の存在：$X$ を、反射的なバナッハ空間とし、$I: X \to (-\infty, \infty]$ を、次の 3 つを満たす汎関数とする。 (1) $I \not\equiv \infty$（有限な値をとる元がある）。 (2) $I$ は強圧的である。すなわち、$\|u\|_X \to \infty$ のとき、$I[u] \to \infty$ である。 (3) $I$ は弱（点列）下半連続である。すなわち、$u_k \rightharpoonup u$ ならば、$I[u] \le \liminf I[u_k]$ である。このとき、$I$ は、$X$ で最小値をもつ。つまり、$\displaystyle I[u_*] = \inf_XI$ となる $u_* \in X$ が存在する)
  - Proof ($\displaystyle m = \inf_XI$ とおく。(1) より $m < \infty$ で、$I > -\infty$ なので、$m \in [-\infty, \infty)$ である。$I[u_k] \to m$ となる列 $\{u_k\}$（最小化列）をとる)
  - Example 5.3-1 (1 次元の最小化問題：$X = H_0^1(0, 1)$（反射的）、$\displaystyle I[u] = \displaystyle \int_0^1\Bigl(\frac{1}{2}u'^2 - u\Bigr)dx$ とする。Example 5.2-2 により $I$ は強圧的で、Theorem 5.2-1 により弱下半連続である。Theorem 5.3-1 から、最小元が存在し、Example 5.1-2 により、それは $u_* = \dfrac{x(1-x)}{2}$ で、最小値は $-\dfrac{1}{24}$ である)

- **2. $p$ ラプラス方程式への応用**
  - Theorem 5.3-2 ($p$ エネルギーの最小元の存在と一意性：$f \in L^{p'}(\Omega)$ とし、次の汎関数を考える。 $I[u] = \int_\Omega\Bigl(\frac{1}{p}|\nabla u|^p - fu\Bigr)dx \qquad (u \in W_0^{1,p}(\Omega))$ このとき、$I$ は、$W_0^{1,p}(\Omega)$ で、ただ一つの最小元をもつ)
  - Proof ($X = W_0^{1,p}(\Omega)$ は、反射的である（Theorem 1.2-2）。Proposition 5.2-1（$\alpha = 1/p$、$c = 0$）により、$I$ は強圧的で、Theorem 5.2-1（$F = |\xi|^p/p$ は凸）により、弱下半連続である。$I[0] = 0$ は有限である)
  - Example 5.3-2 (1 次元の $p = 4$ の最小元：$\Omega = (0, 1)$、$p = 4$、$f = 1$ とする。$\displaystyle I[u] = \displaystyle \int_0^1\Bigl(\dfrac{1}{4}u'^4 - u\Bigr)dx$ は、$W_0^{1,4}(0, 1)$ に、ただ一つの最小元をもつ（Theorem 5.3-2）。次の節で導く方程式 $-(u'^3)' = 1$ を解くと、$u_*(x) = \dfrac{3}{4}\Bigl(2^{-4/3} - \bigl|\tfrac{1}{2} - x\bigr|^{4/3}\Bigr)$ となる。最小値は、$I[u_*] = -\dfrac{9}{14}\cdot 2^{-7/3} \approx -0.1276$ で、最大値は $u_*(1/2) = \dfrac{3}{4}\cdot 2^{-4/3} \approx 0.298$ である。$p = 2$ の最小値 $-\dfrac{1}{24} \approx -0.0417$ より小さく、最大値は $p = 2$ の $\dfrac{1}{8}$（Example 5.3-1）より大きい。勾配が小さい範囲（$|u'| < \sqrt{2}$）では、$\dfrac{1}{4}u'^4 < \dfrac{1}{2}u'^2$ なので、勾配のコストが $p = 2$ のときより軽く、解が大きくなるためである)
  - Remark (反射性の役割と $p = 1$ の場合：Theorem 5.3-1 は、反射性を使います。$W^{1,p}$ は、$1 < p < \infty$ で反射的ですが、$p = 1$ と $p = \infty$ では、反射的ではありません)

### §5.4 オイラー＝ラグランジュ方程式の導出
**内容:** 最小化元が満たす弱形PDEの導出

- **1. $p$ ラプラス方程式の弱形式**
  - Definition 5.4-1 ($p$ ラプラス方程式の弱解：$u \in W_0^{1,p}(\Omega)$ が、方程式 $-\operatorname{div}(|\nabla u|^{p-2}\nabla u) = f$ の弱解であるとは、すべての $v \in W_0^{1,p}(\Omega)$ について、次が成り立つことをいう。 $\int_\Omega|\nabla u|^{p-2}\nabla u \cdot \nabla v\,dx = \int_\Omega fv\,dx$)
  - Example 5.4-1 (弱解の確認：(1) $p = 2$ では、$\displaystyle \int\nabla u \cdot \nabla v = \int fv$ で、第 2 章の弱形式と一致する。 (2) $\Omega = (0, 1)$、$p = 4$、$f = 1$ のとき、Example 5.3-2 の $u_*$ は、$u_*' = \operatorname{sgn}(\tfrac{1}{2} - x)\,|\tfrac{1}{2} - x|^{1/3}$ なので、$u_*'^3 = \dfrac{1}{2} - x$ である。$v \in W_0^{1,4}(0, 1)$ に対し、部分積分すると、$\displaystyle \int_0^1u_*'^3v'\,dx = \Bigl[\bigl(\tfrac{1}{2} - x\bigr)v\Bigr]_0^1 + \int_0^1v\,dx = \int_0^1v\,dx$ で、これは確かに弱形式を満たす)
  - Theorem 5.4-1 (最小元と弱解の同値性：$u \in W_0^{1,p}(\Omega)$ について、次の 2 つは同値である。 (1) $u$ は、$\displaystyle I[u] = \displaystyle \int_\Omega\Bigl(\frac{1}{p}|\nabla u|^p - fu\Bigr)dx$ の、$W_0^{1,p}$ での最小元である。 (2) $u$ は、$p$ ラプラス方程式 $-\operatorname{div}(|\nabla u|^{p-2}\nabla u) = f$ の弱解である)
  - Proof ($v \in W_0^{1,p}$ を固定し、$\varphi(\varepsilon) = I[u + \varepsilon v]$ とおく。$\varphi$ は、$\varepsilon$ について凸である)
  - Corollary 5.4-1 ($p$ ラプラス方程式の可解性：$f \in L^{p'}(\Omega)$ とする。このとき、$p$ ラプラス方程式 $-\operatorname{div}(|\nabla u|^{p-2}\nabla u) = f$ の弱解 $u \in W_0^{1,p}$ が、ただ一つ存在する)
  - Proof (Theorem 5.3-2 により、$I$ の最小元がただ一つ存在し、Theorem 5.4-1 により、それは、弱解である。弱解は、Theorem 5.4-1 の逆から、最小元でもあるので、弱解の一意性は、最小元の一意性による)

- **2. 一般の汎関数**
  - Theorem 5.4-2 (一般のオイラー＝ラグランジュ方程式：$F = F(x, s, \xi)$ は、$(s, \xi)$ について $C^1$ 級で、ある定数 $C$ について、次を満たすとする。 $|F| \le C(1 + |s|^p + |\xi|^p), |F_s| + |F_\xi| \le C(1 + |s|^{p-1} + |\xi|^{p-1})$ $u$ が、$I[u] = \int F(x, u, \nabla u)\,dx$ の、$W_0^{1,p}$ での最小元ならば、すべての $v \in W_0^{1,p}$ について、次が成り立つ。 $\int_\Omega\bigl(F_s(x, u, \nabla u)\,v + F_\xi(x, u, \nabla u) \cdot \nabla v\bigr)\,dx = 0$)
  - Proof ($\varphi(\varepsilon) = I[u + \varepsilon v]$ とおく)
  - Example 5.4-2 (反応項をもつ 1 次元の問題：$\Omega = (0, 1)$、$p = 2$、$F = \dfrac{1}{2}\xi^2 + \dfrac{1}{2}s^2 - s$ とする。$F_s = s - 1$、$F_\xi = \xi$ なので、Theorem 5.4-2 の方程式は、$\displaystyle \int_0^1(u'v' + (u - 1)v)\,dx = 0$、つまり、$-u'' + u = 1$（$u(0) = u(1) = 0$）の弱形式である。解は、$u(x) = 1 - \dfrac{\cosh(x - 1/2)}{\cosh(1/2)}$ である。$v = u$ とすると、$\int(u'^2 + u^2) = \int u$ なので、最小値は $I[u] = \dfrac{1}{2}\int(u'^2 + u^2) - \int u = -\dfrac{1}{2}\int u$ である。$\displaystyle \int_0^1u\,dx = 1 - 2\tanh\dfrac{1}{2} \approx 0.0758$ なので、$I[u] \approx -0.0379$ となる。反応項 $\frac{1}{2}s^2$ のために、反応のない場合の最小値 $-\dfrac{1}{24} \approx -0.0417$ より、少し大きい)
  - Remark (正則性と必要条件・十分条件：Theorem 5.4-2 の方程式は、最小元であるための必要条件です。$F$ が $(s, \xi)$ について凸であれば、Theorem 5.4-1 の後半と同様に、十分条件にもなります)

### §5.5 山岳定理と非線形楕円型方程式
**内容:** パレ＝スメイルの条件、山岳定理の主張と応用例

- **1. 臨界点とパレ＝スメイルの条件**
  - Definition 5.5-1 (臨界点と臨界値：$I: X \to \mathbb{R}$ を、バナッハ空間 $X$ 上の $C^1$ 級の汎関数とする。$I'(u) = 0$（$X^*$ の元として）を満たす $u \in X$ を、臨界点といい、$I(u)$ を、臨界値という)
  - Example 5.5-1 (1 変数の臨界点：$X = \mathbb{R}$、$I(t) = \dfrac{1}{4}t^4 - \dfrac{1}{2}t^2$ とする。$I'(t) = t^3 - t = 0$ から、臨界点は $t = 0, \pm 1$ で、臨界値は、$I(0) = 0$、$I(\pm 1) = -\dfrac{1}{4}$ である。$t = \pm 1$ は最小点、$t = 0$ は極大点で、$-1$ から $1$ への道が通る最も低い峠は、$t = 0$ にある)
  - Definition 5.5-2 (パレ＝スメイルの条件：$I \in C^1(X, \mathbb{R})$ が、パレ＝スメイルの条件（(PS) 条件）を満たすとは、次のことをいう。点列 $\{u_k\} \subset X$ が、$\{I[u_k]\}$ が有界で、$I'(u_k) \to 0$（$X^*$ で）を満たすならば、$\{u_k\}$ は、収束する部分列をもつ)
  - Example 5.5-2 ((PS) 条件が成り立たない例：$X = \mathbb{R}$、$I(t) = \arctan t$ とする。$I'(t) = \dfrac{1}{1 + t^2} > 0$ なので、臨界点はない。$u_k = k$ とすると、$I[u_k] \to \dfrac{\pi}{2}$（有界）、$I'(u_k) = \dfrac{1}{1 + k^2} \to 0$ だが、$\{u_k\}$ は収束する部分列をもたない。したがって、(PS) 条件は成り立たない。一方、$X = H_0^1$、$I(u) = \dfrac{1}{2}\|u\|^2$ では、$I'(u) = u$（リースの表現定理）なので、$I'(u_k) \to 0$ は $u_k \to 0$ を意味し、(PS) 条件が成り立つ)

- **2. 山岳定理**
  - Theorem 5.5-1 (山岳定理：$X$ をバナッハ空間とし、$I \in C^1(X, \mathbb{R})$ が、(PS) 条件と、次の 2 つを満たすとする。 (1) $I(0) = 0$ で、ある $\rho > 0$、$a > 0$ が存在して、$\|u\| = \rho$ ならば $I[u] \ge a$ である。 (2) $\|e\| > \rho$ で、$I[e] \le 0$ となる $e \in X$ が存在する。このとき、次で定まる $c$ は、$I$ の臨界値で、$c \ge a$ である。 $c = \inf_{\gamma \in \Gamma}\max_{0 \le t \le 1}I[\gamma(t)], \Gamma = \{\gamma \in C([0, 1], X) : \gamma(0) = 0,\ \gamma(1) = e\}$)
  - Proof (（概略）$\gamma \in \Gamma$ は、$0$ から $e$ への道で、$\|\gamma(0)\| = 0 < \rho < \|e\| = \|\gamma(1)\|$ なので、$\|\gamma(t)\| = \rho$ となる $t$ があり、$\max I[\gamma] \ge a$ である)
  - Example 5.5-3 (1 次元の方程式 $-u'' = u^3$ の峠の高さ：$\Omega = (0, 1)$、$\displaystyle I[u] = \displaystyle \int_0^1\Bigl(\frac{1}{2}u'^2 - \frac{1}{4}u^4\Bigr)dx$ とする。$|u(x)|^2 \le x(1 - x)\|u\|^2 \le \dfrac{1}{4}\|u\|^2$ と、ポアンカレの不等式 $\|u\|_{L^2}^2 \le \|u\|^2/\pi^2$ から、$\displaystyle \int u^4 \le \dfrac{\|u\|^4}{4\pi^2}$ で、$I[u] \ge \dfrac{1}{2}r^2 - \dfrac{r^4}{16\pi^2}$（$r = \|u\|$）である。右辺は $r = 2\pi$ で最大値 $\pi^2$ をとる。よって、$\rho = 2\pi$、$a = \pi^2 \approx 9.87$ とできる。次に、$w = \sqrt{2}\sin\pi x$ とする。$\|w\|^2 = \pi^2$、$\displaystyle \int w^4 = \dfrac{3}{2}$ なので、$I[tw] = \dfrac{\pi^2}{2}t^2 - \dfrac{3}{8}t^4$ である。これは、$t = 4$ で負（$8\pi^2 - 96 < 0$）で、$\|4w\| = 4\pi > 2\pi$ なので、$e = 4w$ が、Theorem 5.5-1 の (2) を満たす。道 $\gamma(t) = 4tw$ に沿った最大値は、$t_*^2 = \dfrac{2\pi^2}{3}$ での $\dfrac{\pi^4}{6} \approx 16.23$ である。したがって、山岳定理の臨界値 $c$ は、$\pi^2 \approx 9.87 \le c \le \dfrac{\pi^4}{6} \approx 16.23$ を満たす)

- **3. 非線形楕円型方程式への応用**
  - Theorem 5.5-2 (自明でない解の存在：$\Omega \subset \mathbb{R}^n$ を有界な開集合とし、$q > 1$ とする。$n \ge 3$ のときは、さらに $q < \dfrac{n + 2}{n - 2}$ とする。このとき、境界値問題 $-\Delta u = |u|^{q-1}u \ \text{ in } \Omega, \qquad u = 0 \ \text{ on } \partial\Omega$ は、自明でない弱解 $u \in H_0^1(\Omega)$、$u \ne 0$ をもつ)
  - Proof ($\displaystyle I[u] = \dfrac{1}{2}\|u\|^2 - \dfrac{1}{q+1}\displaystyle \int_\Omega|u|^{q+1}\,dx$ とおく)
  - Remark (臨界指数と、解の多重性：$q \ge \dfrac{n + 2}{n - 2}$（$n \ge 3$）では、埋め込み $H_0^1 \subset L^{q+1}$ が、コンパクトでなくなり、(PS) 条件が壊れます)

---

## Chapter 6: 非線形偏微分方程式の概観
**テーマ:** 非線形楕円型・非線形放物型・衝撃波・粘性解

### §6.1 非線形楕円型方程式
**内容:** 固定点定理・単調作用素法による弱解の存在定理の概観

- **1. 単調作用素の方法**
  - Definition 6.1-1 (単調作用素：$X$ を、反射的なバナッハ空間とし、$T: X \to X^*$ を、写像とする。$T$ が、次を満たすとき、単調であるという。 $\langle Tu - Tv, u - v\rangle \ge 0 \qquad (u, v \in X)$ $\|u\| \to \infty$ のとき $\dfrac{\langle Tu, u\rangle}{\|u\|} \to \infty$ となるとき、$T$ は強圧的であるという)
  - Example 6.1-1 ($p$ ラプラシアンの単調性：$X = W_0^{1,p}(\Omega)$、$\langle Tu, v\rangle = \displaystyle \int|\nabla u|^{p-2}\nabla u \cdot \nabla v\,dx$ とする。$\xi \mapsto |\xi|^p/p$ の凸性から、$(|a|^{p-2}a - |b|^{p-2}b) \cdot (a - b) \ge 0$（$a, b \in \mathbb{R}^n$）なので、$T$ は単調である。たとえば、$n = 1$、$p = 4$ では、$a = 2$、$b = 1$ で $(8 - 1)(2 - 1) = 7 \ge 0$ である。また、$\langle Tu, u\rangle = \|\nabla u\|_{L^p}^p$ なので、$p > 1$ から強圧的である)
  - Theorem 6.1-1 (ミンティ＝ブラウダーの定理：$X$ を、可分で反射的なバナッハ空間とし、$T: X \to X^*$ を、有界（有界集合を有界集合に写す）、連続、単調かつ強圧的な作用素とする。このとき、すべての $\ell \in X^*$ について、$Tu = \ell$ となる $u \in X$ が存在する)
  - Proof (（概略）$X$ の有限次元部分空間の増大列 $X_m$ をとる。有限次元では、$T$ の連続性と強圧性から、ブラウワーの不動点定理（の帰結）により、$\langle Tu_m, v\rangle = \langle\ell, v\rangle$（$v \in X_m$）となる $u_m \in X_m$ が存在する)
  - Theorem 6.1-2 (単調な非線形項をもつ方程式：$n \le 3$ とし、$g: \mathbb{R} \to \mathbb{R}$ を、連続で単調非減少、$g(0) = 0$ で、$|g(s)| \le C(1 + |s|^5)$ を満たす関数とする。$f \in H^{-1}(\Omega)$ に対し、次の方程式は、ただ一つの弱解 $u \in H_0^1(\Omega)$ をもつ。 $-\Delta u + g(u) = f \ \text{ in } \Omega, \qquad u = 0 \ \text{ on } \partial\Omega$)
  - Proof ($\langle Tu, v\rangle = \displaystyle \int(\nabla u \cdot \nabla v + g(u)v)\,dx$ とおく)

- **2. 上下解の方法**
  - Definition 6.1-2 (上解と下解：$f: \Omega \times \mathbb{R} \to \mathbb{R}$ を、連続とする。$\underline{u} \in H^1(\Omega) \cap C(\bar{\Omega})$ が、$\partial\Omega$ で $\underline{u} \le 0$ で、すべての $v \in H_0^1$、$v \ge 0$ について、次を満たすとき、$-\Delta u = f(x, u)$ の下解という。 $\int_\Omega\nabla\underline{u} \cdot \nabla v\,dx \le \int_\Omega f(x, \underline{u})\,v\,dx$ 不等号の向きを逆にし、$\bar{u} \ge 0$（$\partial\Omega$ で）とするとき、上解という)
  - Example 6.1-2 (ロジスティック型方程式の上下解：$\Omega = (0, 1)$、$f(x, u) = 12u(1 - u)$ とする。$\underline{u} = 0.1\sin\pi x$ は、$v \ge 0$ に対し、$\displaystyle \int\underline{u}'v' = 0.1\pi^2\int\sin\pi x\,v\,dx$ で、$f(\underline{u}) = 12 \cdot 0.1\sin\pi x\,(1 - 0.1\sin\pi x) \ge 0.1\sin\pi x \cdot 12 \cdot 0.9 = 10.8 \cdot 0.1\sin\pi x$ である。$\pi^2 \approx 9.87 \le 10.8$ なので、$\underline{u}$ は下解である。$\bar{u} = 1$ は、$\bar{u}' = 0$、$f(\bar{u}) = 0$ なので、$0 \ge 0$ で上解である。$\underline{u} \le \bar{u}$ である)
  - Theorem 6.1-3 (上下解の方法：$f$ は、$\Omega \times \mathbb{R}$ で連続で、$\underline{u} \le \bar{u}$ を、それぞれ下解、上解とし、$[\min\underline{u}, \max\bar{u}]$ で、$s$ について、リプシッツ定数 $K$ でリプシッツ連続とする。このとき、$-\Delta u = f(x, u)$、$u|_{\partial\Omega} = 0$ の弱解 $u \in H_0^1$ で、$\underline{u} \le u \le \bar{u}$ となるものが存在する)
  - Proof ($\lambda \ge K$ とし、$h(x, s) = f(x, s) + \lambda s$ とおく。$s \mapsto h(x, s)$ は、非減少である)
  - Example 6.1-3 (ロジスティック型方程式の解：Example 6.1-2 の $\underline{u} = 0.1\sin\pi x$、$\bar{u} = 1$ に Theorem 6.1-3 を適用する（$f = 12u(1 - u)$ は、$[0, 1]$ でリプシッツ連続で、$K = 12$）。したがって、$-u'' = 12u(1 - u)$、$u(0) = u(1) = 0$ の、$0.1\sin\pi x \le u \le 1$ を満たす弱解が存在する。特に、$u$ は、自明でない正の解である。$f(0) = 0$ なので、$u \equiv 0$ も解で、この方程式には、少なくとも 2 つの解がある)
  - Remark (2 つの方法の使い分け：単調作用素の方法は、$T$ が単調であることを使い、解の一意性まで得られますが、非線形項が、単調でなければ使えません。上下解の方法は、単調性を要しませんが、解の一意性は保証されず、上下解を、具体的に見つける必要があります)

### §6.2 反応拡散方程式
**内容:** 非線形放物型方程式の爆発現象・定常解の安定性の概観

- **1. 解の爆発**
  - Definition 6.2-1 (有限時間爆発：解 $u$ の最大存在時間を $T^*$ とする。$T^* < \infty$ で、$t \to T^*$ のとき $\|u(t)\|_{L^\infty} \to \infty$ となるとき、$u$ は有限時間で爆発するという)
  - Example 6.2-1 (常微分方程式の爆発：空間変数によらない解 $u = y(t)$ では、方程式は $y' = y^2$（$f(u) = u^2$）となる。$y(0) = y_0 > 0$ の解は、$y(t) = \dfrac{1}{1/y_0 - t}$ で、$t \to 1/y_0$ で $+\infty$ に発散する。たとえば $y_0 = 2$ では、$T^* = \dfrac{1}{2}$ で爆発する)
  - Theorem 6.2-1 (カプランの爆発定理：$f(u) = u^p$（$p > 1$）とし、$u \ge 0$ を、$\Omega$ 上のなめらかな解とする（$[0, T^*)$ で $C^{2,1}$ 級）。$\displaystyle y(t) = \displaystyle \int_\Omega u(x, t)\varphi_1(x)\,dx$ について、$y(0)^{p-1} > \lambda_1$ ならば、解は有限時間で爆発し、次が成り立つ。 $T^* \le \int_{y(0)}^\infty\frac{ds}{s^p - \lambda_1s}$)
  - Proof (方程式に $\varphi_1$ をかけて積分する)
  - Example 6.2-2 (1 次元の爆発時刻の評価：$\Omega = (0, 1)$、$f(u) = u^2$、$u_0 = 20\sin\pi x$ とする。$\lambda_1 = \pi^2$、$\varphi_1 = \dfrac{\pi}{2}\sin\pi x$（$\displaystyle \int_0^1\varphi_1 = 1$）で、$\displaystyle y(0) = \displaystyle \int_0^120\sin\pi x \cdot \frac{\pi}{2}\sin\pi x\,dx = 5\pi \approx 15.71$ である。$y(0) > \pi^2 \approx 9.87$ なので、Theorem 6.2-1 により、解は爆発し、爆発時刻は、次を満たす。 $T^* \le \int_{y_0}^\infty\frac{ds}{s^2 - \pi^2s} = \frac{1}{\pi^2}\ln\frac{y_0}{y_0 - \pi^2} = \frac{1}{\pi^2}\ln\frac{15.71}{5.84} \approx 0.100$ 一方、$u_0 = 5\sin\pi x$ では、$y(0) = \dfrac{5\pi}{4} \approx 3.93 < \pi^2$ で、この定理は使えず、この方法では、爆発するかどうかは分からない。初期値がさらに小さければ、拡散が反応に勝ち、解は消えていく（Theorem 6.2-3 で、$u_* = 0$ は線形安定な定常解である）)

- **2. 定常解の安定性**
  - Definition 6.2-2 (定常解と線形安定性：$u_*$ が、$-\Delta u_* = f(u_*)$、$u_*|_{\partial\Omega} = 0$ を満たすとき、$u_*$ を定常解という。$u_*$ のまわりの線形化作用素を、$\mathcal{L}\phi = -\Delta\phi - f'(u_*)\phi$（$\phi \in H_0^1$）で定め、その最小の固有値を $\nu_1$ とする。$\nu_1 > 0$ のとき $u_*$ は線形安定、$\nu_1 < 0$ のとき線形不安定であるという)
  - Example 6.2-3 (ロジスティック型方程式の定常解 $0$：$\Omega = (0, 1)$、$f(u) = \mu u(1 - u)$（$\mu > 0$）とする。$u_* = 0$ は定常解で、$f'(0) = \mu$ なので、$\mathcal{L}\phi = -\phi'' - \mu\phi$ の最小固有値は、$\nu_1 = \pi^2 - \mu$ である。$\mu = 5$ では $\nu_1 \approx 4.87 > 0$ で線形安定、$\mu = 12$ では $\nu_1 \approx -2.13 < 0$ で線形不安定である。$\mu = \pi^2$ で、安定性が入れ替わり、$\mu > \pi^2$ では、正の定常解が現れる（Example 6.1-3 の $\mu = 12$）)
  - Theorem 6.2-2 (リャプノフ汎関数：$\displaystyle F(s) = \displaystyle \int_0^sf(\sigma)\,d\sigma$ とし、$\displaystyle E[u] = \displaystyle \int_\Omega\Bigl(\frac{1}{2}|\nabla u|^2 - F(u)\Bigr)dx$ とおく。$u$ が、$[0, T^*)$ で、なめらかな解（$u_t = 0$ on $\partial\Omega$）ならば、次が成り立つ。 $\frac{d}{dt}E[u(t)] = -\int_\Omega u_t^2\,dx \le 0$)
  - Proof ($\dfrac{d}{dt}E = \displaystyle \int(\nabla u \cdot \nabla u_t - f(u)u_t)\,dx$ である)
  - Example 6.2-4 (線形の場合のエネルギー減少：$\Omega = (0, 1)$、$f(u) = \mu u$（$\mu < \pi^2$）、$u = e^{-(\pi^2-\mu)t}\sin\pi x$ とする。$u_t = -(\pi^2 - \mu)u$ で、$E[u] = \dfrac{1}{2}\int(u_x^2 - \mu u^2) = \dfrac{1}{4}(\pi^2 - \mu)e^{-2(\pi^2-\mu)t}$ である。これを $t$ で微分すると、$\dfrac{d}{dt}E = -\dfrac{1}{2}(\pi^2 - \mu)^2e^{-2(\pi^2-\mu)t}$ で、一方 $-\int u_t^2 = -(\pi^2 - \mu)^2\cdot\dfrac{1}{2}e^{-2(\pi^2-\mu)t}$ で、両者は一致する)
  - Theorem 6.2-3 (線形化による安定性：$n = 1$、$f \in C^2$ とし、$u_*$ を線形安定な定常解（$\nu_1 > 0$）とする。このとき、$\|u_0 - u_*\|_{H^1}$ が十分小さければ、解は大域的に存在し、$0 < \nu < \nu_1$ について、次が成り立つ。 $\|u(t) - u_*\|_{L^2} \le Ce^{-\nu t}\|u_0 - u_*\|_{L^2}$)
  - Proof (（概略）$w = u - u_*$ とおくと、$w_t = -\mathcal{L}w + N(w)$、$N(w) = f(u_* + w) - f(u_*) - f'(u_*)w$ である)
  - Remark (爆発と大域存在の境目：$f(u) = u^p$ の問題では、初期値の大きさが、爆発と大域存在の境目を決めます。Theorem 6.2-1 と Example 6.2-2 で見たように、大きな初期値は爆発し、小さな初期値は、解が消えます)

### §6.3 保存則と衝撃波
**内容:** スカラー保存則の弱解・ランキン＝ユゴニオ条件・エントロピー条件

- **1. エントロピー条件**
  - Definition 6.3-1 (エントロピーとエントロピー流束：$\eta: \mathbb{R} \to \mathbb{R}$ が凸関数で、$q: \mathbb{R} \to \mathbb{R}$ が $q'(u) = \eta'(u)f'(u)$ を満たすとき、$(\eta, q)$ を、エントロピーとエントロピー流束の対という)
  - Example 6.3-1 (バーガース方程式の対：$f(u) = u^2/2$ のとき、$\eta(u) = \dfrac{u^2}{2}$、$q(u) = \dfrac{u^3}{3}$ は、$q' = u^2 = \eta'f'$ なので、エントロピーの対である。また、$\eta_k(u) = |u - k|$（$k$ は定数）は、凸だが、$u = k$ でなめらかでない。これと、$q_k(u) = \operatorname{sgn}(u - k)(f(u) - f(k))$ の組を、クルシュコフの対という（なめらかなエントロピーの対の極限として得られる）)
  - Definition 6.3-2 (クルシュコフのエントロピー解：$u_0 \in L^\infty$ とする。実数 $k$ に対し、$S_k(u) = \operatorname{sgn}(u - k)(f(u) - f(k))$ とおく。$u \in L^\infty(\mathbb{R} \times (0, \infty))$ が、次を満たすとき、初期値問題のエントロピー解という。すべての実数 $k$ と、すべての非負の $\phi \in C_c^\infty(\mathbb{R} \times [0, \infty))$ について、次が成り立つ。 $\iint\bigl(|u - k|\phi_t + S_k(u)\phi_x\bigr)dx\,dt \quad + \int|u_0 - k|\phi(x, 0)\,dx \ge 0$)
  - Example 6.3-2 (定数解：$u_0 \equiv c$（定数）のとき、$u \equiv c$ は、エントロピー解である。実際、$|c - k|$ と $\operatorname{sgn}(c - k)(f(c) - f(k))$ は、$x$、$t$ によらない定数なので、$\phi_t$ の積分は $-\displaystyle \int\phi(x, 0)dx$ に、$\phi_x$ の積分は $0$ になり、不等式の左辺は $|c - k|\bigl(-\int\phi(x, 0)dx + \int\phi(x, 0)dx\bigr) = 0 \ge 0$ である)
  - Proposition 6.3-1 (衝撃波が許される条件：$f(u) = u^2/2$ とし、$u = u_l$（$x < st$）、$u = u_r$（$x > st$）が、ランキン＝ユゴニオ条件 $s = \dfrac{u_l + u_r}{2}$ を満たす弱解とする。エントロピー $\eta = u^2/2$ について、次が成り立つ。 $s\,(\eta(u_r) - \eta(u_l)) - (q(u_r) - q(u_l)) = \frac{(u_l - u_r)^3}{12}$ この量が $0$ 以上であること（エントロピー不等式 $\eta_t + q_x \le 0$ の、衝撃波での形）は、$u_l \ge u_r$ と同値である)
  - Proof ($s = \dfrac{u_l + u_r}{2}$ から、左辺は、$\dfrac{u_l + u_r}{2}\cdot\dfrac{u_r^2 - u_l^2}{2} - \dfrac{u_r^3 - u_l^3}{3} = (u_r - u_l)\Bigl[\dfrac{(u_l + u_r)^2}{4} - \dfrac{u_l^2 + u_lu_r + u_r^2}{3}\Bigr]$ である)
  - Example 6.3-3 (許される衝撃波と許されない衝撃波：$u_l = 2$、$u_r = 0$ では、$s = 1$ で、$\dfrac{(2 - 0)^3}{12} = \dfrac{2}{3} > 0$ なので、この衝撃波は許される。粒子（特性曲線）が、左右から衝撃波に流れ込む形（$f'(u_l) = 2 > s = 1 > f'(u_r) = 0$）である。$u_l = 0$、$u_r = 2$ では、$s = 1$ で、量は $\dfrac{(0 - 2)^3}{12} = -\dfrac{2}{3} < 0$ なので、許されない。この場合、特性曲線は、衝撃波から湧き出す形（$0 < 1 < 2$）で、3-5 微分方程式II の Example 4.3-5 の、物理的でない弱解にあたる)

- **2. リーマン問題**
  - Theorem 6.3-1 (バーガース方程式のリーマン問題：$f(u) = u^2/2$、$u_0(x) = u_l$（$x < 0$）、$u_0(x) = u_r$（$x > 0$）とする。このとき、エントロピー解は、次の形で与えられる。 (1) $u_l > u_r$ のとき（衝撃波）：$s = \dfrac{u_l + u_r}{2}$ として、$u = u_l$（$x < st$）、$u = u_r$（$x > st$）である。 (2) $u_l < u_r$ のとき（希薄波）：次の式で定まる。 $u(x, t) = \begin{cases}u_l & (x < u_lt) \\ x/t & (u_lt \le x \le u_rt) \\ u_r & (x > u_rt)\end{cases}$)
  - Proof ((1) ランキン＝ユゴニオ条件を満たすので、$u$ は弱解である。Proposition 6.3-1 により、エントロピー不等式が成り立つ。クルシュコフの対についても、同様に確かめられる（詳細は省く）)
  - Example 6.3-4 (具体的なリーマン問題：(1) $u_l = 1$、$u_r = 0$：衝撃波で、$s = \dfrac{1}{2}$ である。$t = 2$ では、不連続は $x = 1$ にあり、$x < 1$ で $u = 1$、$x > 1$ で $u = 0$ である。 (2) $u_l = 0$、$u_r = 1$：希薄波で、$0 < x < t$ で $u = x/t$ である。$t = 2$ では、$u(x, 2) = x/2$（$0 \le x \le 2$）で、$x = 2$ で $1$ に、連続につながる。同じ初期値に対する、不連続な弱解 $u = 0$（$x < t/2$）、$u = 1$（$x > t/2$）は、ランキン＝ユゴニオ条件を満たすが（$s = \dfrac{1}{2}$）、エントロピー条件に反し、許されない)

- **3. 一意性と安定性**
  - Theorem 6.3-2 (クルシュコフの定理：$u_0 \in L^\infty \cap L^1$ とする。このとき、エントロピー解がただ一つ存在する。2 つのエントロピー解 $u$、$v$（初期値 $u_0$、$v_0$）は、次を満たす。 $\|u(t) - v(t)\|_{L^1} \le \|u_0 - v_0\|_{L^1} \qquad (t \ge 0)$)
  - Proof (（概略）存在は、粘性消滅法（次の節で述べる）による。方程式 $u_t + f(u)_x = \varepsilon u_{xx}$ のなめらかな解 $u^\varepsilon$ をとり、$\varepsilon \to 0$ の極限が、エントロピー解になることを、全変動の評価とコンパクト性から示す)
  - Example 6.3-5 (オレイニクの片側条件：凸な $f$（$f'' \ge 1$ のとき）では、エントロピー解は、オレイニクの条件 $u(x + h, t) - u(x, t) \le \dfrac{h}{t}$（$h > 0$）を満たす。バーガース方程式の希薄波 $u = x/t$ は、傾き $u_x = \dfrac{1}{t}$ で、等号が成り立つ。衝撃波では、$u$ は下向きに跳ぶので（$u_l > u_r$）、$u(x + h) - u(x) < 0 \le h/t$ で成り立つ。許されない衝撃波（$u_l < u_r$、Example 6.3-4）では、上向きの跳びが、$h$ を小さくしても $u_r - u_l > h/t$ となり、条件に反する)
  - Remark (弱解とエントロピー解の関係：エントロピー条件は、弱解の集合から、物理的な解を選びます。同じ初期値の、他の弱解は、どれも、粘性消滅法の極限としては得られません。エントロピー解は、一意性だけでなく、$L^1$ 収縮という、強い安定性をもちます)

### §6.4 粘性解
**内容:** ハミルトン＝ヤコビ方程式に対する粘性解の定義と一意性定理の主張

- **1. 粘性解の定義**
  - Definition 6.4-1 (粘性解：$u \in C(\Omega)$ とする。 (1) すべての $\varphi \in C^1(\Omega)$ について、$u - \varphi$ が $x_0$ で局所極大ならば $F(x_0, u(x_0), \nabla\varphi(x_0)) \le 0$ が成り立つとき、$u$ を粘性劣解という。 (2) すべての $\varphi \in C^1(\Omega)$ について、$u - \varphi$ が $x_0$ で局所極小ならば $F(x_0, u(x_0), \nabla\varphi(x_0)) \ge 0$ が成り立つとき、$u$ を粘性優解という。劣解かつ優解である $u$ を、粘性解という)
  - Example 6.4-1 (アイコナール方程式の折れ目：$\Omega = (-1, 1)$、$F = p^2 - 1$ とする。$u = 1 - |x|$ は粘性解である。$x \ne 0$ では $u$ は微分可能で、$|u'| = 1$ である。$x = 0$ では、$u - \varphi$ が極大になる $\varphi$ は、$\varphi'(0) = p \in [-1, 1]$ のものだけで、$p^2 - 1 \le 0$ なので劣解の条件が成り立つ。$u - \varphi$ が極小になる $\varphi \in C^1$ は存在しない（山形の頂点には、下から触れる $C^1$ 関数がない）ので、優解の条件は空虚に成り立つ。一方、$u = |x| - 1$ は、ほとんど至るところで $u'^2 = 1$ を満たすが、粘性解ではない。$x = 0$ は谷形で、$\varphi = 0$ について、$u - \varphi$ は $x = 0$ で極小で、優解の条件 $0^2 - 1 \ge 0$ が成り立たない。のこぎり波 $u_k(x) = \operatorname{dist}(x, \{-1 + 2j/k\}_{j})$ も、境界で $0$ で、ほとんど至るところ $|u_k'| = 1$ だが、谷形の折れ目をもつ（$k \ge 2$）ので、粘性解ではない)
  - Proposition 6.4-1 (古典解との整合性：(1) $u \in C^1(\Omega)$ が、$F(x, u, \nabla u) = 0$ を、各点で満たすならば、$u$ は粘性解である。(2) $u$ が粘性解で、$x_0$ で微分可能ならば、$F(x_0, u(x_0), \nabla u(x_0)) = 0$ が成り立つ)
  - Proof ((1) $u - \varphi$ が $x_0$ で局所極大ならば、$C^1$ 級関数の極値の条件から、$\nabla u(x_0) = \nabla\varphi(x_0)$ で、$F(x_0, u(x_0), \nabla\varphi(x_0)) = F(x_0, u(x_0), \nabla u(x_0)) = 0 \le 0$ である)

- **2. 粘性消滅法と安定性**
  - Theorem 6.4-1 (粘性消滅法の極限：$\Omega \subset \mathbb{R}$ とし、$u^\varepsilon \in C^2(\Omega)$ が、$-\varepsilon u^{\varepsilon\prime\prime} + F(u^{\varepsilon\prime}) = 0$ を満たし、$u^\varepsilon \to u$（$\Omega$ の任意のコンパクト集合上で一様収束）とする。このとき、$u$ は、$F(u') = 0$ の粘性解である)
  - Proof ($\varphi \in C^2$ で、$u - \varphi$ が $x_0$ で局所極大とする（定義でテスト関数を $C^2$ 級に限っても、同値であることは、標準的な事実として認める）。$\varphi$ を $\varphi + (x - x_0)^4$ に取り替えて、狭義の局所極大としてよい)
  - Example 6.4-2 (粘性消滅法の明示解：$\Omega = (-1, 1)$、$F = p^2 - 1$ の粘性方程式 $-\varepsilon u'' + u'^2 = 1$、$u(\pm 1) = 0$ を考える。$w = e^{-u/\varepsilon}$ とおくと、$u' = -\varepsilon w'/w$、$-\varepsilon u'' + u'^2 = \varepsilon^2 w''/w$ なので、方程式は $w'' = w/\varepsilon^2$ になる。対称な解 $w = C\cosh(x/\varepsilon)$ から、次を得る。 $u^\varepsilon(x) = \varepsilon\ln\frac{\cosh(1/\varepsilon)}{\cosh(x/\varepsilon)}$ $\varepsilon \ln\cosh(y/\varepsilon) \to |y|$（$\varepsilon \to 0$）なので、$u^\varepsilon \to 1 - |x|$ で、これは、Example 6.4-1 の粘性解である。たとえば、$\varepsilon = 0.1$ では、$u^\varepsilon(0) = 0.1\ln\cosh 10 \approx 0.9307$ で、$1 - \varepsilon\ln 2 \approx 0.9307$ と一致する)

- **3. 比較原理と一意性**
  - Theorem 6.4-2 (比較原理：$H: \mathbb{R}^n \to \mathbb{R}$ を連続、$g: \mathbb{R}^n \to \mathbb{R}$ を、周期的な連続関数、$\lambda > 0$ とする。周期的な連続関数 $u$、$v$ が、それぞれ、方程式 $\lambda u + H(\nabla u) = g$ の、粘性劣解、優解ならば、$u \le v$ である)
  - Proof ($\varepsilon > 0$ に対し、$\Phi(x, y) = u(x) - v(y) - \dfrac{|x - y|^2}{2\varepsilon}$ とおく)
  - Example 6.4-3 (周期的な問題の唯一の粘性解：$n = 1$、$\lambda = 1$、$H(p) = p^2$、$g(x) = \dfrac{1}{2}\sin 2\pi x + \pi^2\cos^2 2\pi x$ とする。$u = \dfrac{1}{2}\sin 2\pi x$ は、$u' = \pi\cos 2\pi x$ から、$u + u'^2 = g$ を各点で満たす古典解で、Proposition 6.4-1 により粘性解である。Theorem 6.4-2 を、$(u, v)$ と $(v, u)$ の両方に適用すると、この方程式の周期的な粘性解は、$u$ だけである。ほとんど至るところ方程式を満たす連続関数は、一般には、一意でないが（Example 6.4-1）、粘性解の中では、一意である)
  - Remark (粘性解の広がり：粘性解は、最適制御の価値関数と、深く結びついています。たとえば、Example 6.4-1 の $1 - |x|$ は、境界までの距離で、境界から出るまでの最短時間（速さ $1$）を表します。距離関数は、一般に折れ目をもち、そこで粘性解になります)
