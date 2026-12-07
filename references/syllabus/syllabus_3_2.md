# 3-2: 複素解析I

**前提科目:** 2-2（微分積分学II）、2-3（実解析）

## Chapter 1: 複素数の基礎
**テーマ:** 複素平面と極形式

### §1.1 複素数の定義と演算
**内容:** 四則演算、実部・虚部、共役複素数

- **1. 複素数の定義と四則演算**
  - Definition 1.1-1 (複素数（complex number）と複素数体 $\mathbb{C}$：実数の組 $(a, b)$ に和と積を定め、$a + bi$ と書く；虚数単位 $i$、実部 $\mathrm{Re}\, z$、虚部 $\mathrm{Im}\, z$、純虚数)
  - Example 1.1-1 ($(2 + 3i) + (1 - i) = 3 + 2i$ と $(2 + 3i)(1 - i) = 5 + i$ を定義から計算し、$i^2 = -1$ を確かめる)
  - Proposition 1.1-1 ($\mathbb{C}$ は体である；$z = a + bi \neq 0$ の逆数は $(a - bi)/(a^2 + b^2)$)
  - Proof (結合法則・分配法則などを成分の計算で確かめ、逆数の公式は積を計算して $1$ になることで示す)
  - Example 1.1-2 ($(1 + 2i)/(3 - i) = 1/10 + (7/10)i$ を逆数の公式で計算し、分母に掛け戻して検算する)
  - Remark (複素数には順序がない：体の演算と両立する順序を入れると $i^2 = -1 > 0$ となり矛盾する)

- **2. 共役複素数**
  - Definition 1.1-2 (共役複素数（complex conjugate）$\overline{z}$、$z^*$：$a + bi$ に対する $a - bi$)
  - Example 1.1-3 ($z = 3 - 4i$ のとき $\overline{z} = 3 + 4i$、$z + \overline{z} = 6$、$z\overline{z} = 25$ の計算)
  - Proposition 1.1-2 (共役の性質：和・積・商と可換、$\overline{\overline{z}} = z$、$\mathrm{Re}\, z = (z + \overline{z})/2$、$\mathrm{Im}\, z = (z - \overline{z})/(2i)$、$z$ が実数 $\iff$ $\overline{z} = z$)
  - Proof (成分で計算して確かめ、商については $\overline{z/w} \cdot \overline{w} = \overline{z}$ を用いる)
  - Example 1.1-4 (実係数多項式 $p$ について $p(\overline{z}) = \overline{p(z)}$ となり、非実数の根は共役と対で現れる；$z^2 - 2z + 5 = 0$ の根 $1 \pm 2i$ での確認)

### §1.2 複素平面（ガウス平面）
**内容:** 絶対値、偏角、極形式

- **1. 複素平面と絶対値**
  - Definition 1.2-1 (複素平面（ガウス平面、Gaussian plane）と絶対値（absolute value）$|z|$：$a + bi$ を点 $(a, b)$ と同一視する；実軸・虚軸；$|z| = \sqrt{a^2 + b^2}$)
  - Example 1.2-1 ($|3 + 4i| = 5$、$|z - w|$ が2点間の距離であること、$|z - 1| = 2$ が中心 $1$ 半径 $2$ の円であることの確認)
  - Proposition 1.2-1 (絶対値の性質：$|z|^2 = z\overline{z}$、$|zw| = |z||w|$、$|\mathrm{Re}\, z| \le |z|$、三角不等式 $|z + w| \le |z| + |w|$、$\bigl||z| - |w|\bigr| \le |z - w|$)
  - Proof ($|z + w|^2 = |z|^2 + 2\,\mathrm{Re}(z\overline{w}) + |w|^2$ と $\mathrm{Re}(z\overline{w}) \le |z||w|$ を用いる)
  - Example 1.2-2 ($|z| = 2$ のとき $|z^2 + 3| \le 7$ かつ $|z^2 + 3| \ge 1$ であり、等号が $z = \pm 2$ と $z = \pm 2i$ で達成されることの確認)

- **2. 偏角と極形式**
  - Definition 1.2-2 (偏角（argument）$\arg z$ と偏角の主値（principal value）$\mathrm{Arg}\, z \in (-\pi, \pi]$、極形式（polar form）$z = r(\cos\theta + i\sin\theta)$)
  - Example 1.2-3 ($1 + i = \sqrt{2}(\cos(\pi/4) + i\sin(\pi/4))$、$\mathrm{Arg}(-1) = \pi$、$\mathrm{Arg}(-\sqrt{3} - i) = -5\pi/6$ の計算)
  - Proposition 1.2-2 (積と商の極形式：積では絶対値が掛け合わされ偏角が加わる；$\arg(zw) = \arg z + \arg w$ を $2\pi$ の整数倍を除いて満たす)
  - Proof (三角関数の加法定理を用いて積を展開する)
  - Example 1.2-4 ($(1 + i)(\sqrt{3} + i)$ を極形式で計算して $2\sqrt{2}(\cos(5\pi/12) + i\sin(5\pi/12))$ を得て、直接計算と比べて $\cos(5\pi/12) = (\sqrt{6} - \sqrt{2})/4$ を求める)
  - Remark (主値の加法性は成り立たない：$\mathrm{Arg}((-1)(-1)) = 0 \neq 2\pi$；積を掛けることは複素平面の回転と拡大である)

### §1.3 ド・モアブルの定理と $n$ 乗根
**内容:** $z^n$ の幾何学的意味、$1$ の $n$ 乗根の配置

- **1. ド・モアブルの定理**
  - Theorem 1.3-1 (ド・モアブルの定理（de Moivre's theorem）：任意の整数 $n$ について $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$)
  - Proof ($n \ge 0$ は Proposition 1.2-2 を用いた帰納法、負の $n$ は逆数の極形式から示す)
  - Example 1.3-1 ($(1 + i)^{10} = 32i$ の計算と、$\cos 3\theta = 4\cos^3\theta - 3\cos\theta$、$\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ の導出)
  - Remark ($z \mapsto z^n$ の幾何学的意味：絶対値を $n$ 乗し偏角を $n$ 倍する；単位円上の点は単位円上を $n$ 倍の速さで回る)

- **2. $n$ 乗根と $1$ の $n$ 乗根**
  - Theorem 1.3-2 ($n$ 乗根（$n$-th root）：$z = r(\cos\theta + i\sin\theta) \neq 0$ に対し $w^n = z$ の解はちょうど $n$ 個あり、$w_k = r^{1/n}(\cos((\theta + 2k\pi)/n) + i\sin((\theta + 2k\pi)/n))$（$k = 0, \ldots, n-1$）で与えられる)
  - Proof (解を極形式で書き、絶対値と偏角を比べる；$k$ が $n$ を法として異なれば値も異なる)
  - Example 1.3-2 ($w^4 = -16$ の4つの解 $\sqrt{2}(\pm 1 \pm i)$ を求め、原点中心の正方形の頂点をなすことの確認)
  - Definition 1.3-1 ($1$ の $n$ 乗根（$n$-th roots of unity）と $\omega = \cos(2\pi/n) + i\sin(2\pi/n)$：$1, \omega, \ldots, \omega^{n-1}$)
  - Example 1.3-3 ($1$ の3乗根 $1$、$(-1 \pm \sqrt{3}i)/2$ が単位円に内接する正三角形の頂点をなし、和が $0$ であることの確認)
  - Proposition 1.3-1 ($1$ の $n$ 乗根の和と積：$n \ge 2$ のとき $1 + \omega + \cdots + \omega^{n-1} = 0$；$w^n = z$ の解は1つの解に $1$ の $n$ 乗根を掛けたもの全体)
  - Proof (等比数列の和の公式を用いる；後半は $(w/w_0)^n = 1$ による)
  - Example 1.3-4 ($n = 5$ の場合の実部の和から $\cos(2\pi/5) + \cos(4\pi/5) = -1/2$ を導き、$\cos(2\pi/5) = (\sqrt{5} - 1)/4$ を求める)

### §1.4 複素平面の位相
**内容:** 開集合、閉集合、領域、コンパクト性

- **1. 開集合と閉集合**
  - Definition 1.4-1 (開円板（open disk）$D(a, r)$、閉円板 $\overline{D}(a, r)$、$\varepsilon$ 近傍；開集合（open set）と閉集合（closed set）)
  - Example 1.4-1 (開円板は開集合、閉円板は閉集合であること、上半平面 $\{\mathrm{Im}\, z > 0\}$ が開集合であることを三角不等式で確かめる)
  - Definition 1.4-2 (内点・境界点（boundary point）・集積点（accumulation point）；閉包（closure）$\overline{S}$、境界 $\partial S$)
  - Example 1.4-2 ($D(0, 1)$ の境界は単位円周、閉包は閉円板；$\{1/n\}$ の集積点は $0$ のみ)
  - Proposition 1.4-1 ($F$ が閉集合 $\iff$ $F$ 内の点列の極限が常に $F$ に属する)
  - Proof (補集合の点の近傍を用いる；逆は背理法で点列を作る)

- **2. 領域とコンパクト集合**
  - Definition 1.4-3 (折れ線と領域（domain）：任意の2点が折れ線で結べる空でない開集合)
  - Example 1.4-3 (円板・半平面・円環 $\{1 < |z| < 2\}$・$\mathbb{C} \setminus \{0\}$ は領域であり、$\{|z| \neq 1\}$ は領域でないことの確認)
  - Proposition 1.4-2 (領域 $U$ の空でない部分集合 $A$ が開集合であり、かつ $U \setminus A$ も開集合ならば $A = U$；とくに領域上で局所定数な関数は定数)
  - Proof (折れ線上の線分に沿って上限を用いた議論を行う)
  - Definition 1.4-4 (有界集合（bounded set）とコンパクト集合（compact set）：有界閉集合)
  - Example 1.4-4 (閉円板と円周はコンパクト、開円板と実軸はコンパクトでないことの確認)
  - Theorem 1.4-1 (ボルツァーノ＝ワイエルシュトラスの定理（$\mathbb{C}$ 版）：有界な点列は収束部分列をもつ；コンパクト集合上の連続な実数値関数は最大値と最小値をとる)
  - Proof (実部と虚部に分けて実数の場合（2-3 実解析）に帰着する)
  - Remark (コンパクト集合と開集合の距離：コンパクト集合 $K$ が開集合 $U$ に含まれるとき、$K$ のある $\varepsilon$ 近傍も $U$ に含まれる；以後の証明で繰り返し用いる)

---

## Chapter 2: 複素関数と微分
**テーマ:** 正則関数の定義とコーシー＝リーマンの方程式

### §2.1 複素変数の関数
**内容:** 写像としての複素関数 $w = f(z)$

- **1. 複素関数と実部・虚部**
  - Definition 2.1-1 (複素関数（complex function）$w = f(z)$：$S \subset \mathbb{C}$ から $\mathbb{C}$ への写像；$f = u + iv$ と実部 $u(x, y)$・虚部 $v(x, y)$ に分ける)
  - Example 2.1-1 ($f(z) = z^2$ の $u = x^2 - y^2$、$v = 2xy$、$f(z) = 1/z$ の $u = x/(x^2 + y^2)$、$v = -y/(x^2 + y^2)$ の計算)
  - Remark (実部・虚部は $z$ と $\overline{z}$ で書ける：$x = (z + \overline{z})/2$、$y = (z - \overline{z})/(2i)$)

- **2. 写像としての複素関数**
  - Definition 2.1-2 (像（image）と逆像：$z$ 平面の図形の $w$ 平面への像；$w = az + b$ の回転・拡大・平行移動としての解釈)
  - Example 2.1-2 ($w = (1 + i)z + 2$ が $\sqrt{2}$ 倍の拡大と $\pi/4$ の回転と平行移動の合成であり、単位円を中心 $2$ 半径 $\sqrt{2}$ の円に写すことの確認)
  - Example 2.1-3 ($w = z^2$ による像：直線 $x = 1$ が放物線 $u = 1 - v^2/4$ に、第1象限が上半平面に写ることの計算)
  - Example 2.1-4 ($w = 1/z$ による像：円 $|z| = 2$ が円 $|w| = 1/2$ に、直線 $x = 1$ が円 $|w - 1/2| = 1/2$ から原点を除いたものに写ることの計算)

### §2.2 極限と連続性
**内容:** 複素数列の収束、関数の連続性

- **1. 複素数列と級数**
  - Definition 2.2-1 (複素数列の収束（convergence）とコーシー列（Cauchy sequence）)
  - Example 2.2-1 ($|z| < 1$ のとき $z^n \to 0$；$i^n$ は収束しないことの確認)
  - Proposition 2.2-1 ($z_n = x_n + iy_n$ が $a + bi$ に収束 $\iff$ $x_n \to a$ かつ $y_n \to b$；複素数列が収束 $\iff$ コーシー列（$\mathbb{C}$ の完備性）)
  - Proof ($|x_n - a| \le |z_n - a - bi| \le |x_n - a| + |y_n - b|$ と実数の完備性による)
  - Definition 2.2-2 (級数（series）の収束と絶対収束（absolute convergence）)
  - Example 2.2-2 (等比級数 $\sum z^n$ は $|z| < 1$ で $1/(1 - z)$ に収束し、$|z| \ge 1$ で発散することの確認)
  - Proposition 2.2-2 (絶対収束する級数は収束する)
  - Proof (部分和がコーシー列になることを三角不等式で示す)

- **2. 関数の極限と連続性**
  - Definition 2.2-3 (関数の極限 $\lim_{z \to a} f(z)$ と連続性（continuity）：$\varepsilon$-$\delta$ 論法)
  - Example 2.2-3 ($f(z) = \overline{z}^2/z$（$z \neq 0$）は $z \to 0$ で $0$ に近づき、$g(z) = \overline{z}/z$ は方向により異なる値に近づくので極限をもたないことの確認)
  - Proposition 2.2-3 (連続関数の和・積・商・合成は連続；$f = u + iv$ が連続 $\iff$ $u$ と $v$ が連続)
  - Proof (実数値関数の場合と同様に三角不等式で評価する)

- **3. 一様収束**
  - Definition 2.2-4 (関数列と関数項級数の一様収束（uniform convergence）)
  - Example 2.2-4 ($z^n$ は $\overline{D}(0, 1/2)$ 上で $0$ に一様収束するが、$D(0, 1)$ 上では一様収束しないことの確認)
  - Theorem 2.2-1 (連続関数の一様極限は連続である)
  - Proof ($\varepsilon/3$ 論法)
  - Theorem 2.2-2 (ワイエルシュトラスの M 判定法（Weierstrass M-test）：$|f_n(z)| \le M_n$ かつ $\sum M_n < \infty$ ならば $\sum f_n$ は絶対かつ一様に収束する)
  - Proof (部分和の差を $\sum M_n$ の尾部で評価する)
  - Example 2.2-5 ($\sum z^n/n^2$ が $\overline{D}(0, 1)$ 上で一様収束し連続関数を定めることの確認)
  - Remark (一様収束は極限と積分の交換を保証する：複素積分については Proposition 4.1-3 で扱う)

### §2.3 複素微分可能性と正則関数
**内容:** 微分係数の定義、正則の意味

- **1. 複素微分**
  - Definition 2.3-1 (複素微分可能（complex differentiable）と微分係数 $f'(a)$、導関数 $df/dz$)
  - Example 2.3-1 ($z^n$ の導関数 $nz^{n-1}$ を二項展開から求める；$\overline{z}$ は実軸方向と虚軸方向で差分商が $1$ と $-1$ になり、どの点でも複素微分可能でない)
  - Proposition 2.3-1 (微分の計算規則：複素微分可能なら連続；和・積・商の微分公式と連鎖律)
  - Proof ($f(a + h) = f(a) + f'(a)h + \varepsilon(h)h$（$\varepsilon(h) \to 0$）と書き直して実数の場合と同様に示す)
  - Remark (実の微分との違い：$h \to 0$ は平面上のあらゆる方向からの近づき方を含む；$|z|^2$ は $z = 0$ でのみ複素微分可能)

- **2. 正則関数**
  - Definition 2.3-2 (正則関数（holomorphic function）と整関数（entire function）：開集合の各点で複素微分可能な関数；$\mathbb{C}$ 全体で正則な関数)
  - Example 2.3-2 (多項式は整関数；有理関数 $1/(z^2 + 1)$ は $\mathbb{C} \setminus \{\pm i\}$ で正則で、導関数は $-2z/(z^2 + 1)^2$)

- **3. 冪級数**
  - Definition 2.3-3 (冪級数（power series）$\sum a_n (z - c)^n$ と収束半径（radius of convergence）$R$：$|a_n| r^n$ が有界になる $r \ge 0$ の上限)
  - Example 2.3-3 ($\sum z^n/n!$ の $R = \infty$、$\sum n! z^n$ の $R = 0$、$\sum z^n/2^n$ の $R = 2$ の確認)
  - Proposition 2.3-2 (収束円：$|z - c| < R$ で絶対収束し、$|z - c| > R$ で発散する；$0 < r < R$ のとき $\overline{D}(c, r)$ 上で一様収束する；比判定：$|a_n/a_{n+1}| \to L$ ならば $R = L$)
  - Proof ($r < \rho < R$ をとり、$|a_n| \rho^n$ の有界性と等比級数との比較による)
  - Theorem 2.3-1 (冪級数の項別微分：冪級数 $f(z) = \sum a_n (z - c)^n$ は収束円内で正則であり、$f'(z) = \sum n a_n (z - c)^{n-1}$（収束半径は同じ）；とくに $f$ は何回でも微分でき $a_n = f^{(n)}(c)/n!$)
  - Proof (差分商と項別微分の差を二項展開で評価し、$\sum n^2 |a_n| r^n < \infty$ を用いる)
  - Example 2.3-4 ($|z| < 1$ で $1/(1 - z)^2 = \sum (n + 1) z^n$ を $\sum z^n$ の項別微分で導く)

### §2.4 コーシー＝リーマンの方程式（C-R）
**内容:** 正則であるための必要十分条件、調和関数との関係

- **1. コーシー＝リーマンの方程式**
  - Theorem 2.4-1 (コーシー＝リーマンの方程式（Cauchy-Riemann equations）の必要性：$f = u + iv$ が $a = x_0 + iy_0$ で複素微分可能ならば、$u$、$v$ は偏微分可能で $u_x = v_y$、$u_y = -v_x$ を満たし、$f'(a) = u_x + iv_x$)
  - Proof (実軸方向と虚軸方向の極限を比較する)
  - Theorem 2.4-2 (十分条件：$u$、$v$ が $(x_0, y_0)$ で全微分可能で C-R 方程式を満たせば $f$ は $a$ で複素微分可能；とくに $u$、$v$ が $C^1$ 級で C-R を満たす開集合上で $f$ は正則)
  - Proof (全微分の式に C-R を代入して $f'(a)h$ の形にまとめる)
  - Example 2.4-1 ($z^2$ が C-R を満たすこと、$\overline{z}$ が満たさないこと、$f = x^2 + iy^2$ が直線 $y = x$ 上でのみ複素微分可能であることの確認)
  - Proposition 2.4-1 (領域 $U$ 上で正則な $f$ について、$f' = 0$ が恒等的に成り立てば $f$ は定数；$f$ が実数値なら $f$ は定数)
  - Proof (C-R より $u$、$v$ の偏導関数がすべて $0$ になり、折れ線に沿って平均値の定理を用いる)
  - Remark (極形式の C-R 方程式：$u_r = v_\theta/r$、$v_r = -u_\theta/r$)

- **2. 調和関数との関係**
  - Definition 2.4-1 (調和関数（harmonic function）：$C^2$ 級で $\Delta u = u_{xx} + u_{yy} = 0$ を満たす実数値関数)
  - Example 2.4-2 ($x^2 - y^2$、$e^x\cos y$、$\log(x^2 + y^2)$（原点以外）が調和であり、$x^2 + y^2$ が調和でないことの確認)
  - Theorem 2.4-3 (正則関数 $f = u + iv$ の $u$、$v$ が $C^2$ 級ならば、$u$ と $v$ は調和である)
  - Proof (C-R をさらに偏微分し、2階偏導関数の交換可能性を用いる)
  - Definition 2.4-2 (共役調和関数（harmonic conjugate）：$u + iv$ が正則になる $v$)
  - Example 2.4-3 ($u = x^2 - y^2$ の共役調和関数 $v = 2xy + C$ と $u = e^x\cos y$ の共役調和関数 $v = e^x\sin y + C$ を C-R を積分して求める)
  - Proposition 2.4-2 (円板上の調和関数は共役調和関数をもち、それは定数の差を除いて一意である)
  - Proof (中心から折れ線に沿って $-u_y\,dx + u_x\,dy$ を積分して $v$ を構成し、微分と積分の交換で C-R を確かめる)
  - Remark (Theorem 2.4-3 の $C^2$ の仮定は不要である：正則関数は自動的に何回でも微分できることを Chapter 5 で示す)

---

## Chapter 3: 初等複素関数
**テーマ:** 指数・対数・三角関数の複素拡張

### §3.1 指数関数 $e^z$
**内容:** 定義、周期性、写像の様子

- **1. 指数関数の定義と性質**
  - Definition 3.1-1 (複素指数関数（exponential function）$e^z$、$\exp z$：$e^{x + iy} = e^x(\cos y + i\sin y)$)
  - Example 3.1-1 ($e^{i\pi} = -1$（オイラーの等式）、$e^{1 + i\pi/2} = ei$、$e^{\log 2 + i\pi/3} = 1 + \sqrt{3}i$ の計算)
  - Theorem 3.1-1 (指数関数の基本性質：$e^z$ は整関数で $(e^z)' = e^z$；指数法則 $e^{z + w} = e^z e^w$；$|e^z| = e^{\mathrm{Re}\, z}$、$e^z \neq 0$)
  - Proof (C-R 方程式で正則性と導関数を確かめ、指数法則は三角関数の加法定理による)
  - Remark (オイラーの公式 $e^{i\theta} = \cos\theta + i\sin\theta$ により極形式は $z = re^{i\theta}$ と書ける；冪級数 $\sum z^n/n!$ との一致は Example 5.4-1 で示す)

- **2. 周期性と写像**
  - Theorem 3.1-2 (周期性：$e^z = 1$ $\iff$ $z = 2k\pi i$（$k \in \mathbb{Z}$）；$e^z = e^w$ $\iff$ $z - w \in 2\pi i\mathbb{Z}$)
  - Proof ($|e^z| = 1$ から実部が $0$ となり、$\cos y = 1$、$\sin y = 0$ から $y \in 2\pi\mathbb{Z}$ を得る)
  - Proposition 3.1-1 (帯状領域の写像：$e^z$ は帯 $\{-\pi < \mathrm{Im}\, z \le \pi\}$ を $\mathbb{C} \setminus \{0\}$ の上へ1対1に写す；水平線は原点から出る半直線に、垂直な線分は原点中心の円に写る)
  - Proof (極形式との対応と Theorem 3.1-2 による)
  - Example 3.1-2 (長方形 $\{0 \le x \le 1,\ 0 \le y \le \pi/2\}$ の像が、第1象限にある円環 $1 \le |w| \le e$ の4分の1であることの確認)

### §3.2 三角関数と双曲線関数
**内容:** $\sin z, \cos z, \sinh z, \cosh z$ の定義と公式

- **1. 複素三角関数**
  - Definition 3.2-1 (複素三角関数 $\cos z = (e^{iz} + e^{-iz})/2$、$\sin z = (e^{iz} - e^{-iz})/(2i)$、$\tan z = \sin z/\cos z$)
  - Example 3.2-1 ($\cos i = (e + e^{-1})/2 \approx 1.543$ が $1$ より大きいことと、$\sin(\pi/2 + i)$ の計算)
  - Proposition 3.2-1 (三角関数の公式：整関数で $(\sin z)' = \cos z$、$(\cos z)' = -\sin z$；$\sin^2 z + \cos^2 z = 1$；加法定理；周期 $2\pi$；$\sin z = 0$ $\iff$ $z = k\pi$、$\cos z = 0$ $\iff$ $z = \pi/2 + k\pi$)
  - Proof (指数関数の性質と Theorem 3.1-2 による)
  - Example 3.2-2 ($\sin(x + iy) = \sin x\cosh y + i\cos x\sinh y$、$|\sin z|^2 = \sin^2 x + \sinh^2 y$ の導出と、$\sin z$ が有界でないことの確認)
  - Example 3.2-3 (方程式 $\sin z = 2$ の解 $z = \pi/2 + 2k\pi \pm i\log(2 + \sqrt{3})$ の導出)

- **2. 双曲線関数**
  - Definition 3.2-2 (複素双曲線関数（hyperbolic functions）$\cosh z = (e^z + e^{-z})/2$、$\sinh z = (e^z - e^{-z})/2$)
  - Example 3.2-4 ($\cosh(i\pi) = -1$、$\sinh(i\pi/2) = i$ の計算)
  - Proposition 3.2-2 (三角関数との関係：$\cosh iz = \cos z$、$\sinh iz = i\sin z$、$\cos iz = \cosh z$、$\sin iz = i\sinh z$；$\cosh^2 z - \sinh^2 z = 1$；$(\sinh z)' = \cosh z$、$(\cosh z)' = \sinh z$)
  - Proof (定義に代入して比べる)
  - Remark (実数では別物に見える三角関数と双曲線関数が、複素数では虚軸方向の回転で互いに移り合う)

### §3.3 対数関数 $\log z$
**内容:** 多価性、主値 $\mathrm{Log}\, z$、分枝

- **1. 対数の多価性と主値**
  - Definition 3.3-1 (複素対数（complex logarithm）$\log z$：$e^w = z$ を満たす $w$ 全体；$\log z = \log|z| + i\arg z$ の形の無限多価関数)
  - Example 3.3-1 ($\log(-1) = \{(2k + 1)\pi i\}$、$\log i = \{(2k + 1/2)\pi i\}$、$\log(1 + i) = \{\log\sqrt{2} + (\pi/4 + 2k\pi)i\}$ の計算)
  - Definition 3.3-2 (対数の主値（principal logarithm）$\mathrm{Log}\, z = \log|z| + i\,\mathrm{Arg}\, z$)
  - Example 3.3-2 ($\mathrm{Log}(-1) = \pi i$ と、$\mathrm{Log}((-1)(-1)) = 0 \neq \mathrm{Log}(-1) + \mathrm{Log}(-1)$ により主値では和の公式が成り立たないことの確認)
  - Remark (負の実軸の不連続性：$z$ が負の実軸を上から下へ横切ると $\mathrm{Arg}\, z$ は $\pi$ から $-\pi$ 近くへ跳ぶ；この切れ目を分枝切断（branch cut）という)

- **2. 分枝と正則性**
  - Theorem 3.3-1 ($\mathrm{Log}\, z$ は $\mathbb{C} \setminus (-\infty, 0]$ 上で正則で、$(\mathrm{Log}\, z)' = 1/z$)
  - Proof ($\mathrm{Arg}\, z = 2\arctan(y/(|z| + x))$ による連続性と、逆関数の差分商の計算)
  - Definition 3.3-3 (対数の分枝（branch）：領域 $U$ 上の連続関数 $L$ で $e^{L(z)} = z$ を満たすもの)
  - Example 3.3-3 ($\mathbb{C} \setminus [0, \infty)$ 上で偏角を $(0, 2\pi)$ にとる分枝 $L$ による $L(-1) = \pi i$、$L(-i) = 3\pi i/2$ の計算)
  - Proposition 3.3-1 (分枝の性質：領域上の対数の分枝は正則で導関数は $1/z$；2つの分枝の差は $2k\pi i$ の形の定数)
  - Proof (差を $2\pi i$ で割った関数が整数値連続関数となり、Proposition 1.4-2 で定数になる；正則性は Theorem 3.3-1 と同じ計算による)
  - Example 3.3-4 ($|z| < 1$ で $\mathrm{Log}(1 + z)$ が正則であり、導関数 $1/(1 + z)$ をもつことの確認)

### §3.4 一般のべき関数 $z^a$
**内容:** 定義とその多価性

- **1. 一般のべき関数**
  - Definition 3.4-1 (一般のべき関数（power function）$z^a = e^{a\log z}$（$z \neq 0$）と主値 $e^{a\,\mathrm{Log}\, z}$)
  - Example 3.4-1 ($i^i = \{e^{-\pi/2 - 2k\pi}\}$ がすべて実数であり、主値が $e^{-\pi/2} \approx 0.208$ であることの計算)
  - Proposition 3.4-1 ($z^a$ の値の個数：$a$ が整数なら1個で通常の累乗と一致；$a = p/q$（既約、$q \ge 2$）なら $q$ 個で $z^p$ の $q$ 乗根全体と一致；$a$ が有理数でなければ無限個)
  - Proof (値の差が $e^{2k\pi i a}$ の因子で表されることを用い、$e^{2k\pi i a} = 1$ となる条件を調べる)
  - Example 3.4-2 ($(-8)^{1/3}$ の3つの値 $1 + \sqrt{3}i$、$-2$、$1 - \sqrt{3}i$ と主値 $1 + \sqrt{3}i$ の計算)

- **2. 分枝と正則性**
  - Proposition 3.4-2 (領域 $U$ 上の対数の分枝 $L$ に対し $z^a = e^{aL(z)}$ は正則で、導関数は $a z^a / z$)
  - Proof (連鎖律と Proposition 3.3-1 による)
  - Example 3.4-3 (主値 $\sqrt{z} = e^{\mathrm{Log}\, z/2}$ が $\mathbb{C} \setminus (-\infty, 0]$ で正則で、$\sqrt{-1 + 0i}$ の上下からの極限 $\pm i$ が一致しないことの確認)
  - Remark (指数法則の破れ：$(z^a)^b$ と $z^{ab}$ は一般に一致しない；$((-1)^2)^{1/2}$ の主値は $1$ だが $(-1)^1 = -1$)

---

## Chapter 4: 複素積分
**テーマ:** コーシーの積分定理

### §4.1 複素積分の定義
**内容:** 線積分の定義と基本的性質

- **1. 曲線と複素積分**
  - Definition 4.1-1 (曲線（区分的に滑らかな曲線、piecewise smooth curve）：始点・終点、閉曲線、逆向きの曲線 $-\gamma$、つなぎ合わせ $\gamma_1 + \gamma_2$、長さ $L(\gamma)$)
  - Example 4.1-1 (円周 $\gamma(t) = a + re^{it}$（$0 \le t \le 2\pi$）の長さ $2\pi r$ と線分 $[z_1, z_2]$ のパラメータ表示)
  - Definition 4.1-2 (複素積分（complex line integral）$\int_\gamma f(z)\,dz = \int_a^b f(\gamma(t))\gamma'(t)\,dt$)
  - Example 4.1-2 (基本の積分：$\oint_{|z - a| = r} (z - a)^n\,dz$ は $n = -1$ のとき $2\pi i$、それ以外の整数 $n$ では $0$)
  - Example 4.1-3 ($\int_\gamma \overline{z}\,dz$ を $0$ から $1 + i$ への線分と、$0 \to 1 \to 1 + i$ の折れ線とで計算すると $1$ と $1 + i$ になり、経路によることの確認)

- **2. 基本的性質**
  - Proposition 4.1-1 (積分の性質：パラメータの取り替えで不変；線形性；$\int_{-\gamma} f\,dz = -\int_\gamma f\,dz$；つなぎ合わせについて加法的)
  - Proof (置換積分による)
  - Proposition 4.1-2 (ML 不等式：$|\int_\gamma f\,dz| \le \max_\gamma |f| \cdot L(\gamma)$)
  - Proof (複素数値関数について $|\int g\,dt| \le \int |g|\,dt$ を、積分値の偏角で回転させて示す)
  - Example 4.1-4 ($\gamma$ を $|z| = 2$ の上半分の円弧とすると $|\int_\gamma dz/(z^2 + 1)| \le 2\pi/3$ の評価)
  - Proposition 4.1-3 (一様収束と項別積分：$\gamma$ 上で $f_n \to f$ が一様ならば $\int_\gamma f_n\,dz \to \int_\gamma f\,dz$；一様収束する級数は項別に積分できる)
  - Proof (ML 不等式による)
  - Remark (実の線積分との関係：$\int_\gamma f\,dz = \int_\gamma (u\,dx - v\,dy) + i\int_\gamma (v\,dx + u\,dy)$ であり、3-1 ベクトル解析の線積分の組である)

### §4.2 原始関数の存在と積分
**内容:** 経路無依存性、原始関数を用いた計算

- **1. 原始関数と積分**
  - Definition 4.2-1 (原始関数（primitive）：開集合 $U$ 上で $F' = f$ を満たす正則関数 $F$)
  - Example 4.2-1 ($z^n$（$n \neq -1$）の原始関数 $z^{n+1}/(n + 1)$、$e^{az}$ の原始関数 $e^{az}/a$ と、$\mathbb{C} \setminus (-\infty, 0]$ における $1/z$ の原始関数 $\mathrm{Log}\, z$)
  - Theorem 4.2-1 (原始関数による積分：$f$ が $U$ 上で原始関数 $F$ をもつとき、$\gamma$ の始点 $z_0$・終点 $z_1$ に対し $\int_\gamma f\,dz = F(z_1) - F(z_0)$；とくに閉曲線上の積分は $0$)
  - Proof ($(F \circ \gamma)' = f(\gamma(t))\gamma'(t)$ と微分積分学の基本定理による)
  - Example 4.2-2 ($0$ から $\pi i$ への任意の曲線に沿った $\int z e^{z}\,dz = 2 - \pi i$ を原始関数 $(z - 1)e^z$ で計算する)
  - Remark ($1/z$ は $\mathbb{C} \setminus \{0\}$ 上で原始関数をもたない：もてば単位円周上の積分が $0$ になるが、Example 4.1-2 より $2\pi i$ である)

- **2. 経路独立性**
  - Theorem 4.2-2 (原始関数の存在条件：領域 $U$ 上の連続関数 $f$ について次は同値；(1) $U$ 上で原始関数をもつ；(2) 積分が始点と終点だけで決まる；(3) $U$ 内の任意の閉曲線に沿った積分が $0$)
  - Proof (固定点から折れ線に沿って積分した関数 $F$ を作り、$F' = f$ を差分商の評価で示す)
  - Example 4.2-3 ($\overline{z}$ はどんな開集合上でも原始関数をもたないことを、小さな円周上の積分 $2\pi i r^2 \neq 0$ から示す)

### §4.3 コーシーの積分定理
**内容:** 単連結領域での周回積分の値、証明の概略

- **1. グルサの補題**
  - Lemma 4.3-1 (グルサの補題（Goursat's lemma）：$f$ が開集合 $U$ 上で正則で、閉三角形 $T$ が $U$ に含まれれば $\oint_{\partial T} f\,dz = 0$)
  - Proof (三角形の4分割を繰り返して縮小列を作り、極限点での複素微分可能性と ML 不等式から評価する)
  - Lemma 4.3-2 (除外点を許す形：$f$ が $U$ 上で連続かつ $U \setminus \{p\}$ 上で正則ならば、Lemma 4.3-1 の結論が成り立つ)
  - Proof ($p$ を頂点とする小さな三角形を切り取り、その周の積分が $0$ に近づくことを示す)
  - Remark (グリーンの定理による証明との比較：$f'$ の連続性を仮定すれば、C-R 方程式とグリーンの定理（3-1 ベクトル解析）から直ちに従う；グルサの方法はこの仮定を必要としない)

- **2. 星形領域におけるコーシーの積分定理**
  - Definition 4.3-1 (星形領域（star-shaped domain）：ある点 $c$ と各点を結ぶ線分が含まれる領域；凸領域は星形)
  - Example 4.3-1 (円板・半平面は凸、$\mathbb{C} \setminus (-\infty, 0]$ は $c = 1$ に関して星形、円環は星形でないことの確認)
  - Theorem 4.3-1 (星形領域におけるコーシーの積分定理：$U$ が星形で、$f$ が $U$ 上で連続かつ $U \setminus \{p\}$ 上で正則ならば、$f$ は $U$ 上で原始関数をもち、$U$ 内の任意の閉曲線 $\gamma$ に対して $\oint_\gamma f\,dz = 0$)
  - Proof ($F(z) = \int_{[c, z]} f\,d\zeta$ とおき、Lemma 4.3-2 から $F(z + h) - F(z) = \int_{[z, z + h]} f\,d\zeta$ を得て $F' = f$ を示す)
  - Corollary 4.3-1 (局所原始関数：開集合 $U$ 上で正則な関数は、$U$ に含まれる各開円板上で原始関数をもつ)
  - Proof (開円板は凸なので Theorem 4.3-1 を適用する)
  - Example 4.3-2 ($\oint_{|z - 2| = 1} dz/(z^2 + 1) = 0$ と、$\oint_{|z| = 1} e^z/(z - 3)\,dz = 0$ を、被積分関数が正則な円板を見つけて示す)

- **3. 単連結領域**
  - Definition 4.3-2 (閉曲線のホモトピー（homotopy）と単連結領域（simply connected domain）：任意の閉曲線が定数曲線に連続変形できる領域)
  - Example 4.3-3 (星形領域は単連結である：$H(t, s) = (1 - s)\gamma(t) + sc$ が定数曲線への変形を与える)
  - Remark (単連結領域でのコーシーの積分定理：一般の単連結領域でも閉曲線上の積分は $0$ になる；証明の概略は、変形の途中の曲線を小円板の列で覆い各円板上の原始関数で積分値が変わらないことを示すというものであり、§4.4 の経路変形原理から Corollary 4.4-1 として従う)

### §4.4 コーシーの積分定理の応用
**内容:** 経路変形原理

- **1. 経路変形原理**
  - Definition 4.4-1 (端点を固定したホモトピー：始点と終点が共通の2曲線の連続変形)
  - Example 4.4-1 ($\mathbb{C} \setminus \{0\}$ で、$1$ から $-1$ への上半円と下半円は端点を固定してホモトープでないこと（Theorem 4.4-1 から従う）と、$1$ から $i$ への線分と円弧はホモトープであることの確認)
  - Theorem 4.4-1 (経路変形原理（principle of deformation of paths）：$f$ が開集合 $U$ 上で正則で、$\gamma_0$ と $\gamma_1$ が端点を固定して、または閉曲線として $U$ 内でホモトープならば $\int_{\gamma_0} f\,dz = \int_{\gamma_1} f\,dz$)
  - Proof (ホモトピーの像を小円板で覆い、格子点を結ぶ折れ線の積分が各段で変わらないことを局所原始関数で示す)
  - Corollary 4.4-1 (単連結領域におけるコーシーの積分定理（Cauchy's integral theorem）：単連結領域上で正則な関数の閉曲線上の積分は $0$ であり、原始関数が存在する)
  - Proof (定数曲線への変形に Theorem 4.4-1 を用い、Theorem 4.2-2 を適用する)
  - Example 4.4-2 (円環 $\{1/2 < |z| < 3\}$ で円周 $|z| = 1$ と $|z| = 2$ は閉曲線としてホモトープなので、$\oint_{|z| = 2} dz/z = \oint_{|z| = 1} dz/z = 2\pi i$；このことから $\mathbb{C} \setminus \{0\}$ は単連結でないことがわかる)

- **2. 回転数**
  - Definition 4.4-2 (回転数（winding number）$n(\gamma, a) = (1/(2\pi i))\oint_\gamma dz/(z - a)$)
  - Example 4.4-3 ($\gamma(t) = e^{ikt}$（$0 \le t \le 2\pi$）の原点のまわりの回転数が $k$ であることの計算)
  - Proposition 4.4-1 (回転数は整数であり、$a$ について $\mathbb{C} \setminus \gamma$ 上で局所定数である)
  - Proof ($\varphi(t) = \int_0^t \gamma'(s)/(\gamma(s) - a)\,ds$ とおき、$e^{-\varphi(t)}(\gamma(t) - a)$ が定数であることを示す)
  - Proposition 4.4-2 (円周の回転数：$C$ を正の向きの円周 $|z - c| = r$ とすると、$|a - c| < r$ なら $n(C, a) = 1$、$|a - c| > r$ なら $n(C, a) = 0$；さらに $|a - c| < r$ のとき、$a$ を中心とし $C$ の内側にある円周と $C$ は $\mathbb{C} \setminus \{a\}$ 内で閉曲線としてホモトープ)
  - Proof (内側では直線的なホモトピーで $a$ 中心の円周に変形し、外側では $a$ を含まない円板上でコーシーの積分定理を用いる)
  - Example 4.4-4 ($\oint_{|z| = 2} dz/(z(z - 1))$ を部分分数分解と回転数で計算すると $2\pi i - 2\pi i = 0$；$\oint_{|z| = 1/2}$ では $-2\pi i$)
  - Remark (ジョルダン曲線と回転数：自己交差しない閉曲線は平面を内部と外部に分け、正の向きなら回転数は内部で $1$、外部で $0$ になる（ジョルダンの曲線定理）；本トピックでは主に円周と、回転数を直接確かめられる曲線を扱う)

---

## Chapter 5: 正則関数の性質
**テーマ:** 積分公式とテイラー展開

### §5.1 コーシーの積分公式
**内容:** コーシーの積分公式とグルサの公式

- **1. コーシーの積分公式**
  - Theorem 5.1-1 (円板に対するコーシーの積分公式（Cauchy's integral formula）：$\overline{D}(c, r) \subset U$ で $f$ が $U$ 上正則ならば、$|z - c| < r$ に対し $f(z) = (1/(2\pi i))\oint_{|\zeta - c| = r} f(\zeta)/(\zeta - z)\,d\zeta$)
  - Proof ($g(\zeta) = (f(\zeta) - f(z))/(\zeta - z)$ を $\zeta = z$ で $f'(z)$ と定め、少し大きな円板で Theorem 4.3-1 を用いる；回転数 $n(C, z) = 1$ による)
  - Example 5.1-1 ($\oint_{|z| = 2} e^z/(z - 1)\,dz = 2\pi i e$ と、$\oint_{|z| = 2} \cos z/(z(z - 3))\,dz = -2\pi i/3$ の計算)
  - Remark (境界の値が内部の値を決める：円板の内部での正則関数の値は、境界の円周上の値だけで決まる；実の微分可能関数にはこのような性質はない)

- **2. グルサの公式**
  - Lemma 5.1-1 (コーシー型積分の冪級数展開：円周 $C$：$|\zeta - c| = r$ 上の連続関数 $\varphi$ に対し、$(1/(2\pi i))\oint_C \varphi(\zeta)/(\zeta - z)\,d\zeta$ は $|z - c| < r$ で $\sum b_n (z - c)^n$、$b_n = (1/(2\pi i))\oint_C \varphi(\zeta)/(\zeta - c)^{n+1}\,d\zeta$ と冪級数に展開される)
  - Proof ($1/(\zeta - z)$ を等比級数に展開し、M 判定法と項別積分を用いる)
  - Theorem 5.1-2 (グルサの公式（Goursat's formula）：正則関数は何回でも複素微分可能であり、導関数も正則；$\overline{D}(c, r) \subset U$、$|z - c| < r$ に対し $f^{(n)}(z) = (n!/(2\pi i))\oint_{|\zeta - c| = r} f(\zeta)/(\zeta - z)^{n+1}\,d\zeta$)
  - Proof (Theorem 5.1-1 と Lemma 5.1-1 で $f$ を冪級数に表し Theorem 2.3-1 を用いる；中心以外の点では Proposition 4.4-2 で円周を取り替える)
  - Example 5.1-2 ($\oint_{|z| = 1} e^{2z}/z^4\,dz = 8\pi i/3$ と $\oint_{|z| = 2} z^3/(z - 1)^2\,dz = 6\pi i$ の計算)
  - Corollary 5.1-1 (コーシーの評価式（Cauchy's estimates）：$\overline{D}(c, r)$ 上で $|f| \le M$ ならば $|f^{(n)}(c)| \le n!M/r^n$)
  - Proof (グルサの公式に ML 不等式を適用する)
  - Corollary 5.1-2 (一般形のコーシーの積分公式：$U$ が単連結で $\gamma$ が $U$ 内の閉曲線、$z \in U$ が $\gamma$ 上にないとき $n(\gamma, z) f(z) = (1/(2\pi i))\oint_\gamma f(\zeta)/(\zeta - z)\,d\zeta$)
  - Proof ($g(\zeta) = (f(\zeta) - f(z))/(\zeta - z)$ が $U$ 上で正則になることを冪級数展開で確かめ、Corollary 4.4-1 を適用する)
  - Remark (Theorem 2.4-3 の $C^2$ の仮定が外れる：正則関数の実部・虚部は自動的に $C^\infty$ 級であり、調和関数である)

### §5.2 正則関数の諸定理
**内容:** モレラの定理、リウヴィルの定理、代数学の基本定理

- **1. モレラの定理**
  - Theorem 5.2-1 (モレラの定理（Morera's theorem）：開集合 $U$ 上の連続関数 $f$ が、$U$ に含まれる任意の閉三角形 $T$ について $\oint_{\partial T} f\,dz = 0$ を満たせば、$f$ は $U$ 上で正則)
  - Proof (各円板上で中心からの線分に沿った積分により原始関数 $F$ を作り、$F$ の正則性と Theorem 5.1-2 から $f = F'$ の正則性を得る)
  - Corollary 5.2-1 (正則関数の一様極限：$U$ 上の正則関数列が $U$ 内の各コンパクト集合上で一様収束すれば、極限も正則)
  - Proof (極限は連続で、三角形上の積分が極限と交換できるのでモレラの定理を適用する)
  - Example 5.2-1 ($\zeta(z) = \sum_{n \ge 1} n^{-z}$ が $\mathrm{Re}\, z > 1$ で正則であることを、$\mathrm{Re}\, z \ge \sigma > 1$ での一様収束から示す)
  - Remark (実関数では成り立たない：$[-1, 1]$ 上の多項式の一様極限として $|x|$ が得られるので、実の微分可能性は一様極限で保たれない)

- **2. リウヴィルの定理と代数学の基本定理**
  - Theorem 5.2-2 (リウヴィルの定理（Liouville's theorem）：有界な整関数は定数である)
  - Proof (コーシーの評価式から $|f'(c)| \le M/r$ とし、$r \to \infty$ として Proposition 2.4-1 を用いる)
  - Example 5.2-2 ($\sin z$ は有界でない整関数であり、$e^{-z^2}$ も $\mathbb{C}$ 上で有界でないことを虚軸上の値で確かめる；整関数 $f$ が $\mathrm{Re}\, f \le 0$ を満たせば $e^{f}$ に適用して定数とわかる)
  - Theorem 5.2-3 (代数学の基本定理（fundamental theorem of algebra）：次数 $n \ge 1$ の複素係数多項式は $\mathbb{C}$ に根をもち、1次式の積に分解される)
  - Proof (根がないとして $1/p$ が有界な整関数になることを示し、リウヴィルの定理で矛盾を導く；分解は次数についての帰納法)
  - Example 5.2-3 ($z^4 + 4 = (z - 1 - i)(z - 1 + i)(z + 1 - i)(z + 1 + i)$ の分解と、実係数の2次式の積 $(z^2 - 2z + 2)(z^2 + 2z + 2)$ への組み直し)

### §5.3 最大値原理
**内容:** 領域内部で絶対値が最大とならない性質

- **1. 平均値の性質と最大値原理**
  - Proposition 5.3-1 (平均値の性質（mean value property）：$\overline{D}(c, r) \subset U$ のとき $f(c) = (1/(2\pi))\int_0^{2\pi} f(c + re^{i\theta})\,d\theta$)
  - Proof (コーシーの積分公式に円周のパラメータ表示を代入する)
  - Example 5.3-1 ($f(z) = z^2 + 1$、$c = 0$、$r = 1$ で $(1/(2\pi))\int_0^{2\pi}(e^{2i\theta} + 1)\,d\theta = 1 = f(0)$ を確かめる)
  - Theorem 5.3-1 (最大値原理（maximum modulus principle）：$f$ が領域 $U$ 上で正則で、$|f|$ が $U$ のある点で $U$ 上の最大値をとるならば $f$ は定数)
  - Proof (最大値をとる点の集合が開かつ閉であることを平均値の性質から示し、$|f|$ が一定なら $f$ が定数であることを C-R 方程式で示す)
  - Corollary 5.3-1 (有界領域での最大値：$D$ が有界領域で $f$ が $\overline{D}$ 上連続かつ $D$ 上正則ならば、$|f|$ の $\overline{D}$ 上の最大値は境界 $\partial D$ 上でとられる；$f$ が零点をもたなければ最小値も境界でとられる)
  - Proof (コンパクト性で最大値の存在を保証し Theorem 5.3-1 を適用する；最小値は $1/f$ に適用する)
  - Example 5.3-2 ($\overline{D}(0, 1)$ 上の $|z^2 - 2z|$ の最大値 $3$ を境界で求め、$z = -1$ でとられることの確認)

- **2. シュワルツの補題**
  - Theorem 5.3-2 (シュワルツの補題（Schwarz's lemma）：$f$ が単位円板 $\mathbb{D}$ から $\mathbb{D}$ への正則関数で $f(0) = 0$ ならば $|f(z)| \le |z|$、$|f'(0)| \le 1$；どちらかで等号が成り立てば $f(z) = e^{i\theta}z$)
  - Proof ($g(z) = f(z)/z$ が冪級数で正則に延長されることを用い、$|z| = r$ 上で最大値原理を適用して $r \to 1$ とする)
  - Example 5.3-3 ($f(z) = z(z + 1/2)/(1 + z/2)$ が $\mathbb{D}$ を $\mathbb{D}$ に写し $f(0) = 0$ を満たすこと、$|f'(0)| = 1/2 \le 1$ の確認)
  - Remark (最大値原理の局所版：$|f|$ が局所的に最大となる点があれば、$f$ はその近くで定数となり、一致の定理（Theorem 5.4-2）により $U$ 全体で定数である)

### §5.4 テイラー展開と一致の定理
**内容:** 正則関数の冪級数展開可能性、収束半径、一致の定理

- **1. テイラー展開**
  - Theorem 5.4-1 (テイラー展開（Taylor expansion）：$f$ が開円板 $D(c, R)$ 上で正則ならば、$f(z) = \sum f^{(n)}(c)(z - c)^n/n!$ が $D(c, R)$ 全体で成り立つ；収束半径は $R$ 以上)
  - Proof (各 $r < R$ でコーシーの積分公式と Lemma 5.1-1 を用い、係数が $r$ によらないことを示す)
  - Example 5.4-1 ($e^z = \sum z^n/n!$、$\sin z = \sum (-1)^n z^{2n+1}/(2n + 1)!$ と、$|z| < 1$ での $\mathrm{Log}(1 + z) = \sum (-1)^{n-1} z^n/n$ の導出)
  - Example 5.4-2 ($1/(1 + z^2)$ の原点でのテイラー展開の収束半径が $1$ であること：実関数 $1/(1 + x^2)$ はすべての実数で滑らかだが、特異点 $\pm i$ までの距離が収束半径を決める)
  - Remark (正則と解析的の同値：複素微分可能な関数は局所的に冪級数で表される（解析的、analytic）；実関数では $e^{-1/x^2}$ のように $C^\infty$ 級でも解析的でない例がある)

- **2. 零点と一致の定理**
  - Definition 5.4-1 (零点の位数（order of a zero）：$f(c) = \cdots = f^{(m-1)}(c) = 0$、$f^{(m)}(c) \neq 0$ のとき $c$ は $m$ 位の零点)
  - Example 5.4-3 ($\sin z - z$ は $0$ に3位の零点をもち、$1 - \cos z$ は $0$ に2位の零点をもつことをテイラー展開で確かめる)
  - Proposition 5.4-1 (零点の構造：$c$ が $f$ の $m$ 位の零点なら $f(z) = (z - c)^m g(z)$、$g$ は正則で $g(c) \neq 0$；$f$ が $c$ の近くで恒等的に $0$ でなければ、$c$ は孤立した零点である)
  - Proof (テイラー展開から $(z - c)^m$ をくくり出し、$g$ の連続性を用いる)
  - Theorem 5.4-2 (一致の定理（identity theorem）：領域 $U$ 上の正則関数 $f$、$g$ が、$U$ 内に集積点をもつ集合の上で一致すれば、$U$ 全体で $f = g$)
  - Proof ($f - g$ のすべての微分係数が $0$ になる点の集合が開かつ閉であることを示し、Proposition 1.4-2 を用いる)
  - Example 5.4-4 ($\sin^2 z + \cos^2 z = 1$ などの実数での恒等式が複素数でも成り立つことと、$\sin(1/z)$ の零点 $1/(k\pi)$ が $0$ に集積しても $0 \notin U = \mathbb{C} \setminus \{0\}$ なので定理に反しないことの確認)
  - Remark (解析接続（analytic continuation）：一致の定理により、正則関数のより大きな領域への拡張は、存在すれば一意である)

---

## Chapter 6: 孤立特異点とローラン展開
**テーマ:** 特異点の周りでの挙動

### §6.1 ローラン展開
**内容:** 円環領域での級数展開、主要部と正則部

- **1. ローラン展開**
  - Definition 6.1-1 (円環領域（annulus）$A(c; r, R) = \{r < |z - c| < R\}$（$0 \le r < R \le \infty$）と両側級数 $\sum_{n = -\infty}^{\infty} c_n (z - c)^n$ の収束)
  - Example 6.1-1 ($\sum_{n \ge 0} z^n/2^n + \sum_{n \ge 1} z^{-n}$ が円環 $A(0; 1, 2)$ で収束することの確認)
  - Theorem 6.1-1 (ローラン展開（Laurent expansion）：円環 $A(c; r, R)$ 上で正則な $f$ は $f(z) = \sum_{n = -\infty}^{\infty} c_n (z - c)^n$ と一意に展開され、$c_n = (1/(2\pi i))\oint_{|\zeta - c| = \rho} f(\zeta)/(\zeta - c)^{n+1}\,d\zeta$（$r < \rho < R$））
  - Proof (円環に対するコーシーの積分公式を経路変形原理で導き、外側の円周と内側の円周の積分をそれぞれ等比級数に展開する；一意性は項別積分による)
  - Definition 6.1-2 (主要部（principal part）と正則部：負冪の部分と非負冪の部分)
  - Example 6.1-2 ($e^z/z^2 = 1/z^2 + 1/z + 1/2 + z/6 + \cdots$ の主要部 $1/z^2 + 1/z$ と、$e^{1/z} = \sum z^{-n}/n!$ の主要部が無限項であることの確認)
  - Example 6.1-3 ($1/(z(z - 1))$ の展開が円環 $0 < |z| < 1$ と $|z| > 1$ とで異なる級数になることの計算)
  - Remark (ローラン係数の求め方：積分公式よりも、既知のテイラー展開や等比級数を組み合わせるほうが実用的である；一意性によりどの方法でも同じ係数が得られる)

### §6.2 孤立特異点の分類
**内容:** 除去可能特異点、極、真性特異点

- **1. 孤立特異点とその分類**
  - Definition 6.2-1 (孤立特異点（isolated singularity）：$f$ が $0 < |z - c| < r$ で正則なとき、点 $c$)
  - Example 6.2-1 ($\sin z/z$、$1/(z^2 + 1)$、$e^{1/z}$ の孤立特異点と、$1/\sin(1/z)$ の $0$ が孤立特異点でないことの確認)
  - Definition 6.2-2 (除去可能特異点（removable singularity）、$m$ 位の極（pole of order $m$）、真性特異点（essential singularity）：主要部が $0$、有限項で最高次が $(z - c)^{-m}$、無限項)
  - Example 6.2-2 ($\sin z/z$ は $0$ が除去可能、$1/(z^2(z - 1))$ は $0$ が2位の極で $1$ が1位の極、$e^{1/z}$ は $0$ が真性特異点であることの確認)

- **2. 特異点の判定**
  - Theorem 6.2-1 (リーマンの除去可能特異点定理（Riemann's removable singularity theorem）：$c$ の近くで $f$ が有界ならば $c$ は除去可能特異点であり、$f(c)$ を適切に定めれば $f$ は $c$ でも正則)
  - Proof (ローラン係数の積分表示を半径 $\rho \to 0$ で評価し、負冪の係数が $0$ であることを示す)
  - Theorem 6.2-2 (極の特徴づけ：$c$ が $m$ 位の極 $\iff$ $f(z) = g(z)/(z - c)^m$、$g$ は $c$ の近くで正則で $g(c) \neq 0$ $\iff$ $1/f$ が $c$ に $m$ 位の零点をもつ（除去可能特異点を除いた上で）；とくに $c$ が極 $\iff$ $|f(z)| \to \infty$（$z \to c$）)
  - Proof (ローラン展開から $(z - c)^{-m}$ をくくり出し、逆は Theorem 6.2-1 を $1/f$ に用いる)
  - Theorem 6.2-3 (カゾラティ＝ワイエルシュトラスの定理（Casorati-Weierstrass theorem）：$c$ が真性特異点ならば、$c$ の任意の近傍で $f$ の値は $\mathbb{C}$ において稠密)
  - Proof (稠密でなければ $1/(f(z) - w)$ が有界となり、Theorem 6.2-1 と 6.2-2 から $c$ が除去可能か極になって矛盾する)
  - Example 6.2-3 ($e^{1/z}$ が $0$ の任意の近傍で $0$ 以外のすべての値をとることを $z = 1/(\log w + 2k\pi i)$ で確かめる)
  - Definition 6.2-3 (有理型関数（meromorphic function）：極を除いて正則な関数)
  - Example 6.2-4 ($\tan z$ は $\mathbb{C}$ 上の有理型関数で、極は $\pi/2 + k\pi$ にあり、いずれも1位であることの確認)
  - Remark (ピカールの大定理：真性特異点の近傍で $f$ は高々1つの例外を除くすべての複素数値を無限回とる；4-2 複素解析II で扱う)

### §6.3 無限遠点
**内容:** リーマン球面、無限遠点での正則性・特異性

- **1. リーマン球面**
  - Definition 6.3-1 (拡張複素平面（extended complex plane）$\hat{\mathbb{C}} = \mathbb{C} \cup \{\infty\}$ と立体射影（stereographic projection）によるリーマン球面（Riemann sphere）との対応；$\infty$ の近傍 $\{|z| > R\} \cup \{\infty\}$)
  - Example 6.3-1 (立体射影で単位円周が赤道に、$0$ が南極に、$\infty$ が北極に、$i$ が $(0, 1, 0)$ に対応することの計算)
  - Remark (コンパクト化：$\hat{\mathbb{C}}$ は球面と同一視されるコンパクト空間であり、$z \to \infty$ は北極に近づくことを意味する)

- **2. 無限遠点での正則性と特異性**
  - Definition 6.3-2 (無限遠点での振る舞い：$f$ が $|z| > R$ で正則なとき、$g(w) = f(1/w)$ の $w = 0$ での特異点の種類を $f$ の $\infty$ での種類とする)
  - Example 6.3-2 ($z^2$ は $\infty$ に2位の極、$1/z$ は $\infty$ で正則で零点、$e^z$ は $\infty$ に真性特異点をもつことの確認)
  - Theorem 6.3-1 (整関数の無限遠点：整関数 $f$ について、$\infty$ が除去可能 $\iff$ $f$ は定数；$\infty$ が $m$ 位の極 $\iff$ $f$ は $m$ 次多項式；それ以外では $\infty$ は真性特異点)
  - Proof ($f = \sum a_n z^n$ から $f(1/w)$ のローラン展開を読み、主要部が $\sum_{n \ge 1} a_n w^{-n}$ であることを用いる)
  - Theorem 6.3-2 ($\hat{\mathbb{C}}$ 上の有理型関数：$\mathbb{C}$ 上で有理型で、$\infty$ で除去可能または極であるような関数は有理関数である)
  - Proof (極が有限個であることを示し、各極の主要部と $\infty$ での主要部を引いた関数にリウヴィルの定理を適用する)
  - Example 6.3-3 ($f(z) = (2z^3 + 1)/(z^2 - 1)$ の極が $\pm 1$（1位）と $\infty$（1位）であることと、主要部の和 $2z + (3/2)/(z - 1) + (1/2)/(z + 1)$ により $f$ が表されることの確認)

---

## Chapter 7: 留数定理
**テーマ:** 積分の計算技術、開写像定理

### §7.1 留数の定義と計算
**内容:** 留数の定義、極における計算公式

- **1. 留数の定義**
  - Definition 7.1-1 (留数（residue）$\mathrm{Res}(f; c)$：孤立特異点 $c$ におけるローラン展開の $(z - c)^{-1}$ の係数 $c_{-1}$)
  - Example 7.1-1 ($e^z/z^2$ の $0$ での留数 $1$、$e^{1/z}$ の $0$ での留数 $1$、$\sin z/z$ の $0$ での留数 $0$)
  - Remark (留数が特別な理由：小円周 $C$ 上で $\oint_C f\,dz = 2\pi i\,\mathrm{Res}(f; c)$；$(z - c)^{-1}$ 以外の冪は原始関数をもつので積分に寄与しない)

- **2. 極における留数の計算公式**
  - Proposition 7.1-1 (1位の極：$\mathrm{Res}(f; c) = \lim_{z \to c} (z - c)f(z)$；$f = g/h$ で $g(c) \neq 0$、$h(c) = 0$、$h'(c) \neq 0$ なら $\mathrm{Res}(f; c) = g(c)/h'(c)$)
  - Proof (ローラン展開に $(z - c)$ を掛けて極限をとる；後半は $h(z) = (z - c)h_1(z)$、$h_1(c) = h'(c)$ による)
  - Example 7.1-2 ($1/(z^2 + 1)$ の $i$ での留数 $1/(2i)$、$\cot z$ の $k\pi$ での留数 $1$、$z/(z^4 - 1)$ の $i$ での留数 $-1/4$ の計算)
  - Proposition 7.1-2 ($m$ 位以下の極（または除去可能特異点）：$\mathrm{Res}(f; c) = \frac{1}{(m - 1)!}\lim_{z \to c} \frac{d^{m-1}}{dz^{m-1}}\bigl((z - c)^m f(z)\bigr)$)
  - Proof ($(z - c)^m f(z)$ のテイラー展開の $(z - c)^{m-1}$ の係数を読む)
  - Example 7.1-3 ($e^z/(z - 1)^3$ の $1$ での留数 $e/2$ と、$1/(z^2 + 1)^2$ の $i$ での留数 $-i/4$ の計算)

### §7.2 留数定理
**内容:** 定理の主張と証明

- **1. 留数定理**
  - Theorem 7.2-1 (留数定理（residue theorem）：$U$ が単連結領域、$S \subset U$ が有限集合で、$f$ が $U \setminus S$ で正則、$\gamma$ が $U \setminus S$ 内の閉曲線ならば $\oint_\gamma f\,dz = 2\pi i\sum_{c \in S} n(\gamma, c)\,\mathrm{Res}(f; c)$)
  - Proof (各特異点の主要部を引いた関数が $U$ 上で正則になることを示し、主要部の積分を回転数で計算する)
  - Corollary 7.2-1 (円周の場合：$f$ が $\overline{D}(a, r)$ を含む開集合上で、$D(a, r)$ 内の有限個の点 $c_1, \ldots, c_k$ を除いて正則ならば $\oint_{|z - a| = r} f\,dz = 2\pi i\sum_j \mathrm{Res}(f; c_j)$)
  - Proof (少し大きな円板に Theorem 7.2-1 と Proposition 4.4-2 を適用する)
  - Example 7.2-1 ($\oint_{|z| = 3} (z + 1)/(z^2 - 1)\,dz = 2\pi i$（$-1$ は除去可能特異点で留数 $0$）と、$\oint_{|z| = 2} e^z/(z(z - 1)^2)\,dz = 2\pi i$ の計算)
  - Remark (留数定理は、コーシーの積分定理（特異点がない場合）とコーシーの積分公式・グルサの公式（特異点が極の場合）を含む)

- **2. 留数の和と無限遠点**
  - Proposition 7.2-1 (留数の総和：$f$ が $\mathbb{C}$ 上で有限個の点 $c_1, \ldots, c_k$ を除いて正則なとき、十分大きな $R$ に対し $\oint_{|z| = R} f\,dz = 2\pi i\sum_j \mathrm{Res}(f; c_j)$ であり、これは $2\pi i\,\mathrm{Res}(f(1/w)/w^2; 0)$ に等しい)
  - Proof (Corollary 7.2-1 と、$z = 1/w$ による変数変換で円周の向きが反転することによる)
  - Example 7.2-2 ($\oint_{|z| = 3} z^7/(z^8 + 1)\,dz = 2\pi i$ を、8個の留数を求めずに $1/w$ の変換で計算する)

### §7.3 定積分への応用
**内容:** 三角関数の有理式の積分、実軸上の広義積分

- **1. 三角関数の有理式の積分**
  - Proposition 7.3-1 ($\int_0^{2\pi} R(\cos\theta, \sin\theta)\,d\theta$ の計算：$z = e^{i\theta}$ とおき、$\cos\theta = (z + z^{-1})/2$、$\sin\theta = (z - z^{-1})/(2i)$、$d\theta = dz/(iz)$ として単位円周上の積分に直し、単位円内の留数の和で表す)
  - Proof (単位円周のパラメータ表示と Corollary 7.2-1 による)
  - Example 7.3-1 ($\int_0^{2\pi} d\theta/(2 + \cos\theta) = 2\pi/\sqrt{3}$ の計算)
  - Example 7.3-2 ($\int_0^{2\pi} \cos 2\theta/(5 - 4\cos\theta)\,d\theta = \pi/6$ の計算)

- **2. 実軸上の広義積分**
  - Theorem 7.3-1 (有理関数の広義積分：$P$、$Q$ が多項式で $\deg Q \ge \deg P + 2$、$Q$ が実根をもたなければ $\int_{-\infty}^{\infty} P(x)/Q(x)\,dx = 2\pi i \sum_{\mathrm{Im}\, c > 0} \mathrm{Res}(P/Q; c)$)
  - Proof (半円周と線分からなる閉曲線で留数定理を用い、回転数を確かめ、大円弧上の積分が ML 不等式で $0$ に近づくことを示す)
  - Example 7.3-3 ($\int_{-\infty}^{\infty} dx/(1 + x^4) = \pi/\sqrt{2}$ と $\int_{-\infty}^{\infty} dx/(x^2 + 1)^2 = \pi/2$ の計算)
  - Lemma 7.3-1 (ジョルダンの補題（Jordan's lemma）：$a > 0$ で、上半円弧 $\Gamma_R$ 上の $|g|$ の最大値 $M_R$ が $0$ に近づけば $\int_{\Gamma_R} g(z)e^{iaz}\,dz \to 0$)
  - Proof (不等式 $\sin\theta \ge 2\theta/\pi$（$0 \le \theta \le \pi/2$）により $\int_0^\pi e^{-aR\sin\theta}\,d\theta < \pi/(aR)$ を示す)
  - Theorem 7.3-2 (フーリエ型積分：$\deg Q \ge \deg P + 1$、$Q$ が実根をもたず $a > 0$ ならば $\lim_{R \to \infty}\int_{-R}^{R} P(x)e^{iax}/Q(x)\,dx = 2\pi i \sum_{\mathrm{Im}\, c > 0} \mathrm{Res}(Pe^{iaz}/Q; c)$)
  - Proof (Theorem 7.3-1 と同じ閉曲線を用い、大円弧上の積分をジョルダンの補題で評価する)
  - Example 7.3-4 ($\int_{-\infty}^{\infty} \cos ax/(1 + x^2)\,dx = \pi e^{-a}$（$a > 0$）と $\int_{-\infty}^{\infty} x\sin x/(1 + x^2)\,dx = \pi/e$ の計算)
  - Remark (実軸上に極がある場合：$\int_{-\infty}^{\infty} \sin x/x\,dx = \pi$ のような積分は、極を小半円で避ける経路で計算できる)

### §7.4 偏角の原理とルーシェの定理
**内容:** 零点・極の個数と周回積分の関係、解の個数の評価

- **1. 偏角の原理**
  - Lemma 7.4-1 (対数微分の留数：$c$ が $f$ の $m$ 位の零点なら $\mathrm{Res}(f'/f; c) = m$、$m$ 位の極なら $\mathrm{Res}(f'/f; c) = -m$)
  - Proof ($f(z) = (z - c)^{\pm m} g(z)$ と書いて $f'/f = \pm m/(z - c) + g'/g$ とする)
  - Theorem 7.4-1 (偏角の原理（argument principle）：$f$ が $\overline{D}(a, r)$ を含む開集合上で有理型で、円周 $|z - a| = r$ 上に零点も極もないとき、$(1/(2\pi i))\oint_{|z - a| = r} f'/f\,dz = Z - P$；$Z$、$P$ は円板内の零点と極の個数（位数込み）)
  - Proof (零点と極が有限個であることを確かめ、Lemma 7.4-1 と Corollary 7.2-1 を適用する)
  - Example 7.4-1 ($f(z) = (z^2 + 1)/(z - 2)^2$ に対し、$|z| = 3$ 上で $Z - P = 0$、$|z| = 3/2$ 上で $Z - P = 2$ となることを留数で確かめる)
  - Remark (偏角の原理の名の由来：左辺は $w = f(z)$ が描く閉曲線 $f \circ \gamma$ の原点のまわりの回転数 $n(f \circ \gamma, 0)$ に等しく、$\arg f(z)$ の増分を $2\pi$ で割ったものである)

- **2. ルーシェの定理**
  - Theorem 7.4-2 (ルーシェの定理（Rouché's theorem）：$f$、$g$ が $\overline{D}(a, r)$ を含む開集合上で正則で、円周 $|z - a| = r$ 上で $|g| < |f|$ ならば、$f$ と $f + g$ の円板内の零点の個数（重複度込み）は等しい)
  - Proof ($f + tg$（$0 \le t \le 1$）の零点の個数を偏角の原理で表し、それが $t$ について連続な整数値関数であることを示す)
  - Example 7.4-2 ($z^7 - 5z^3 + z - 2$ は $|z| < 2$ に7個、$|z| < 1$ に3個の零点をもつことの確認)
  - Example 7.4-3 ($e^z = 3z$ は $|z| < 1$ にちょうど1個の解をもち、それが実数であることの確認)
  - Remark (ルーシェの定理による代数学の基本定理の別証：$|z| = R$ が大きければ $|z^n| > |a_{n-1}z^{n-1} + \cdots + a_0|$ となり、$n$ 個の根が円板内にある)

### §7.5 開写像定理
**内容:** 正則関数の局所的な写像の様子、開写像定理と逆関数の正則性

- **1. 局所的な写像の様子**
  - Theorem 7.5-1 (局所写像定理：$f$ は $a$ の近くで正則で定数でないとし、$b = f(a)$ に対して $f - b$ の $a$ における零点の位数を $m$ とする。このとき十分小さい $r > 0$ に対して $\delta > 0$ があり、$0 < |w - b| < \delta$ を満たすすべての $w$ について、方程式 $f(z) = w$ は $D(a, r)$ にちょうど $m$ 個の相異なる解をもつ)
  - Proof (零点は孤立するので、閉円板 $\overline{D(a, r)}$ を定義域内にとり、$0 < |z - a| \leq r$ で $f(z) \neq b$ かつ $f'(z) \neq 0$ となるようにできる。円周 $C \colon |z - a| = r$ 上の $|f - b|$ の最小値を $\delta > 0$ とする)
  - Example 7.5-1 (2対1の写像：$f(z) = z^2$、$a = 0$ では $m = 2$ である。$0$ に近い $w \neq 0$ には、$0$ に近い解 $\pm \sqrt{w}$ がちょうど2個ある)

- **2. 開写像定理とその帰結**
  - Theorem 7.5-2 (開写像定理：$U$ が領域で $f \colon U \to \mathbb{C}$ が定数でない正則関数ならば、$U$ の任意の開部分集合 $V$ に対して、$f(V)$ は開集合である)
  - Proof ($b = f(a)$（$a \in V$）をとる。一致の定理より、$f - b$ は $a$ の近くで恒等的に $0$ ではないので、零点の位数 $m \geq 1$ が定まる)
  - Corollary 7.5-1 (値の制限と最大値原理：領域 $U$ 上の正則関数 $f$ が、次のいずれかを満たせば定数である。 (1) 実部 $\mathrm{Re}\, f$ が一定である。 (2) 絶対値 $|f|$ が $U$ の内部の点で最大値をとる)
  - Proof ((1) $f(U)$ は1本の直線に含まれ、空でない開集合を含まない。 (2) 最大値を与える点を $a$ とする。$f$ が定数でなければ、$f(U)$ は $f(a)$ を中心とする円板を含み、その中に絶対値が $|f(a)|$ より大きい点がある。これは最大性に反する。いずれの場合も、開写像定理より $f$ は定数である)
  - Theorem 7.5-3 (単射な正則関数の逆関数：$f \colon U \to \mathbb{C}$ が単射な正則関数ならば、すべての点で $f'(z) \neq 0$ であり、逆関数 $f^{-1} \colon f(U) \to U$ は正則で、次が成り立つ。 $(f^{-1})'(w) = \frac{1}{f'(f^{-1}(w))}$)
  - Proof ($f'(a) = 0$ とすると $f - f(a)$ の零点の位数は $2$ 以上である。単射なので $f$ はどの連結成分でも定数でない。Theorem 7.5-1 より近くの値は2回以上とられ、単射性に反する。よって $f' \neq 0$ である)
  - Example 7.5-2 (逆は局所的にしか成り立たない：$f(z) = e^z$ はすべての点で $f' \neq 0$ だが、$f(z + 2\pi i) = f(z)$ なので全体では単射でない。帯状領域 $-\pi < \mathrm{Im}\, z < \pi$ に制限すると単射になり、逆関数は対数の主値である)
  - Remark (代数学の基本定理との関係：定数でない多項式 $p$ について、像 $p(\mathbb{C})$ は開写像定理により開集合です。また $|z| \to \infty$ で $|p(z)| \to \infty$ となることから、像は閉集合でもあります)

---

## Chapter 8: 等角写像
**テーマ:** 幾何学的性質と応用、鏡像の原理

### §8.1 等角写像の定義
**内容:** 角の保存、正則関数との関係

- **1. 角の保存**
  - Definition 8.1-1 (2曲線のなす角と、点で等角（conformal at a point）：交わる滑らかな曲線の接ベクトルのなす向きつきの角を保つこと)
  - Example 8.1-1 ($w = \overline{z}$ は角の大きさを保つが向きを逆にするので等角でないことと、$w = 2z$ が等角であることの確認)
  - Theorem 8.1-1 (正則関数の等角性：$f$ が $a$ で正則で $f'(a) \neq 0$ ならば、$f$ は $a$ で等角であり、微小な長さを $|f'(a)|$ 倍に拡大する)
  - Proof (連鎖律 $(f \circ \gamma)'(0) = f'(a)\gamma'(0)$ による)
  - Example 8.1-2 ($w = z^2$ により直線 $x = 1$、$y = 1$ の像の放物線が交点 $2i$ で直交することを接ベクトルで確かめる)

- **2. 臨界点と等角写像**
  - Proposition 8.1-1 (臨界点（critical point）での角：$f'(a) = 0$ で $f - f(a)$ が $a$ に $m$ 位の零点をもてば、$a$ で交わる曲線のなす角は $m$ 倍になる)
  - Proof ($f(z) - f(a) = (z - a)^m h(z)$、$h(a) \neq 0$ と書いて接線方向を比べる)
  - Example 8.1-3 ($w = z^2$ で実軸の正の部分と虚軸の正の部分のなす角 $\pi/2$ が $\pi$ になることの確認)
  - Definition 8.1-2 (等角写像（conformal map）：領域 $U$ から領域 $V$ への全単射な正則関数；$U$ と $V$ は等角同値（conformally equivalent）)
  - Example 8.1-4 ($w = z + 1$、$w = 2iz$ は $\mathbb{C}$ の等角写像であり、$w = e^z$ は帯 $\{0 < \mathrm{Im}\, z < \pi\}$ から上半平面への等角写像であることの確認)
  - Theorem 8.1-2 (単射な正則関数：領域 $U$ 上で単射な正則関数 $f$ は $f' \neq 0$ を満たし、$f(U)$ は開集合で、逆関数も正則である)
  - Proof ($f'(a) = 0$ ならルーシェの定理により $a$ の近くで2点以上に同じ値をとることを示す；開写像性から逆関数の連続性を得て差分商を計算する)
  - Remark (等角写像の逆写像も等角写像であり、等角同値は同値関係になる)

### §8.2 一次分数変換（メビウス変換）
**内容:** 円円対応、不動点、具体的な写像例

- **1. メビウス変換と円円対応**
  - Definition 8.2-1 (一次分数変換（メビウス変換、Möbius transformation）$T(z) = (az + b)/(cz + d)$（$ad - bc \neq 0$）の $\hat{\mathbb{C}}$ 上の写像としての定義)
  - Example 8.2-1 ($T(z) = (z - 1)/(z + 1)$ が $T(-1) = \infty$、$T(\infty) = 1$、$T(0) = -1$ を満たし、逆変換が $(1 + w)/(1 - w)$ であることの確認)
  - Proposition 8.2-1 (メビウス変換の合成：合成は行列の積に対応し、メビウス変換は $\hat{\mathbb{C}}$ の全単射；すべてのメビウス変換は平行移動・回転拡大 $z \mapsto az$・反転 $z \mapsto 1/z$ の合成)
  - Proof (合成を計算し、$c \neq 0$ のとき $T(z) = a/c - (ad - bc)/(c(cz + d))$ と変形する)
  - Theorem 8.2-1 (円円対応：メビウス変換は一般化された円（円または直線）を一般化された円に写す)
  - Proof (一般化された円の方程式 $A|z|^2 + \overline{B}z + B\overline{z} + C = 0$ が反転で同じ形に写ることを示す)
  - Example 8.2-2 (ケイリー変換 $(z - i)/(z + i)$ が実軸を単位円周に、上半平面を単位円板に写すことの確認)

- **2. 複比と不動点**
  - Proposition 8.2-2 (不動点（fixed point）：恒等写像でないメビウス変換の $\hat{\mathbb{C}}$ 上の不動点は1個または2個)
  - Proof (不動点の方程式 $cz^2 + (d - a)z - b = 0$ を調べる)
  - Theorem 8.2-2 (3点の決定と複比（cross ratio）：$\hat{\mathbb{C}}$ の相異なる3点 $z_1, z_2, z_3$ を相異なる3点 $w_1, w_2, w_3$ に写すメビウス変換はただ1つ；複比 $(z, z_1, z_2, z_3) = \frac{(z - z_1)(z_2 - z_3)}{(z - z_3)(z_2 - z_1)}$ を用いて構成できる)
  - Proof (存在は複比の変換の合成で、一意性は Proposition 8.2-2 による)
  - Example 8.2-3 ($-1, 0, 1$ を $-1, -i, 1$ に写すメビウス変換 $(z - i)/(1 - iz)$ を求め、上半平面が単位円板に写ることを確かめる)
  - Proposition 8.2-3 (単位円板の自己等角写像：$|a| < 1$、$\theta \in \mathbb{R}$ に対し $e^{i\theta}(z - a)/(1 - \overline{a}z)$ は $\mathbb{D}$ から $\mathbb{D}$ への等角写像で $a$ を $0$ に写す)
  - Proof (恒等式 $|1 - \overline{a}z|^2 - |z - a|^2 = (1 - |a|^2)(1 - |z|^2)$ による)
  - Remark (逆に、$\mathbb{D}$ の自己等角写像はすべてこの形である：シュワルツの補題から従う（Theorem 8.5-2）)

### §8.3 代表的な等角写像
**内容:** $z^n$、$e^z$、ジューコフスキー変換

- **1. 冪関数と指数関数**
  - Proposition 8.3-1 ($w = z^\alpha$ による扇形の写像：$0 < \beta \le \pi$、$\alpha > 0$、$\alpha\beta \le 2\pi$ のとき、主値 $z^\alpha$ は扇形 $\{0 < \arg z < \beta\}$ を扇形 $\{0 < \arg w < \alpha\beta\}$ へ等角に写す；$\beta = \pi/n$、$\alpha = n$ なら上半平面へ写る)
  - Proof (極形式で全単射を確かめ、導関数が $0$ にならないことを示す)
  - Example 8.3-1 ($w = z^2$ が第1象限を上半平面に写し、双曲線 $x^2 - y^2 = c$、$2xy = c$ を直線 $u = c$、$v = c$ に写すことの確認)
  - Example 8.3-2 ($w = e^z$ が帯 $\{0 < \mathrm{Im}\, z < \pi\}$ を上半平面に、半帯 $\{x < 0,\ 0 < y < \pi\}$ を上半円板に写すことの確認)
  - Example 8.3-3 (合成による構成：$w = ((1 + z)/(1 - z))^2$ が単位円板の上半分を上半平面に写すことの確認)

- **2. ジューコフスキー変換**
  - Definition 8.3-1 (ジューコフスキー変換（Joukowski transformation）$J(z) = z + 1/z$)
  - Example 8.3-4 ($z = re^{i\theta}$ のとき $J(z) = (r + 1/r)\cos\theta + i(r - 1/r)\sin\theta$；円 $|z| = r$（$r > 1$）が楕円に、単位円周が線分 $[-2, 2]$ に写ることの確認)
  - Proposition 8.3-2 ($J$ は $\{|z| > 1\}$ を $\mathbb{C} \setminus [-2, 2]$ の上へ等角に写す)
  - Proof ($J(z) = w$ の2根の積が $1$ であることから、ちょうど1根が単位円の外にあることを示す)
  - Remark (翼型への応用：単位円をずらした円の像は翼の断面のような形（ジューコフスキー翼）になり、流体力学で翼のまわりの流れの計算に用いられた)

### §8.4 鏡像の原理
**内容:** 実軸と単位円に関するシュワルツの鏡像の原理による解析接続

- **1. 実軸に関する鏡像の原理**
  - Lemma 8.4-1 (実軸をまたぐ正則性：$F \colon U \to \mathbb{C}$ が連続で、$U^+$ と $U^-$ で正則ならば、$F$ は $U$ 全体で正則である)
  - Proof (モレラの定理により、$I$ の各点の近くの円板で、任意の三角形の周に沿う積分が $0$ であることを示せばよい。三角形が上側か下側の開半平面にあれば、コーシーの積分定理より $0$ である。 三角形が実軸と交わる場合は、実軸で分割して、上側の多角形と下側の多角形に分ける)
  - Theorem 8.4-1 (シュワルツの鏡像の原理：$f \colon U^+ \cup I \to \mathbb{C}$ が連続で、$U^+$ で正則であり、$I$ 上で実数値をとるとする。このとき次の $F$ は $U$ で正則で、$f$ の解析接続である。 $F(z) = \begin{cases} f(z) (z \in U^+ \cup I) \overline{f(\bar{z})} (z \in U^-) \end{cases}$)
  - Proof ($U^-$ で $g(z) = \overline{f(\bar{z})}$ とおく)
  - Example 8.4-1 (対称性の読み取り：整関数 $f$ が実軸上で実数値をとれば、$F$ と $f$ は上半平面で一致するので、全平面で $f(z) = \overline{f(\bar{z})}$ である。$e^z$、$\sin z$、実係数多項式はこの関係を満たす。特に実係数多項式の虚数の零点は、共役とともに現れる)

- **2. 円周に関する鏡像と応用**
  - Definition 8.4-1 (円に関する鏡像：中心 $c$、半径 $R$ の円に関する点 $z \neq c$ の鏡像（反転、reflection、inversion）を、次の点 $z^{\ast}$ と定める。$c$ の鏡像は無限遠点とする。 $z^{\ast} = c + \frac{R^2}{\bar{z} - \bar{c}}$)
  - Example 8.4-2 (単位円に関する鏡像：$c = 0$、$R = 1$ では $z^{\ast} = 1/\bar{z}$ である。$z = 1/2$ の鏡像は $2$、$z = i/3$ の鏡像は $3i$ である。円周上の点は自分自身に移る)
  - Proposition 8.4-1 (単位円板の延長：$f$ が単位円の閉円板を含む開集合で正則で、$|z| = 1$ ならば $|f(z)| = 1$ であるとする。このとき、単位円周を含むある円環の上で $f(z) \neq 0$ であり、次が成り立つ。 $f \Bigl( \frac{1}{\bar{z}} \Bigr) = \frac{1}{\overline{f(z)}}$)
  - Proof ($g(z) = f(z) \overline{f(1/\bar{z})}$ は、円周の近くの細い円環で正則である。後ろの因子が $z$ のべき級数の形に書けるからである。円周上では $1/\bar{z} = z$ なので $g = |f|^2 = 1$ となる。一致の定理より、円環全体で $g = 1$ である。これを書き直すと主張を得る)
  - Example 8.4-3 (有理関数への制限：整関数 $f$ が単位円周を単位円周に写すとする。$f(z) \overline{f(1/\bar{z})} = 1$ が $z \neq 0$ で成り立つ。$f(a) = 0$（$a \neq 0$）とすると、$z = a$ で左辺は $0$ になるので、$f$ の零点は原点に限る。そこで $f(z) = z^n h(z)$（$h$ は零点のない整関数）と書くと、$h(z) = 1 / \overline{h(1/\bar{z})}$ を得る。右辺は $z \to \infty$ で $1/\overline{h(0)}$ に収束するので、$h$ は有界である。リウヴィルの定理より $h$ は定数 $c$（$|c| = 1$）で、$f(z) = c z^n$ となる)
  - Remark (境界値問題の鏡像法：静電気学では、接地した平面の前の点電荷の電場を、反対側に置いた逆符号の仮想の電荷で表します。鏡像の原理は、この「鏡像法」の正則関数版です。実軸上で実部が $0$ の調和関数を奇関数として延長する操作も、同じ考え方です)

### §8.5 リーマンの写像定理（概要）
**内容:** 単連結領域の等角同値性

- **1. 単位円板の自己等角写像**
  - Theorem 8.5-1 ($\mathbb{D}$ の自己等角写像：$\mathbb{D}$ から $\mathbb{D}$ への等角写像は $e^{i\theta}(z - a)/(1 - \overline{a}z)$（$|a| < 1$、$\theta \in \mathbb{R}$）の形のものに限る)
  - Proof (Proposition 8.2-3 で $0$ を固定する場合に帰着し、$f$ と逆写像にシュワルツの補題を適用する)
  - Example 8.5-1 ($\mathbb{D}$ の自己等角写像で $1/2$ を $0$ に写し、$1/2$ での微分係数が正の実数になるものは $(2z - 1)/(2 - z)$ だけであることの確認)
  - Remark (双曲幾何との関係：$\mathbb{D}$ の自己等角写像はポアンカレ円板模型の等長変換であり、双曲幾何の合同変換群になる)

- **2. リーマンの写像定理**
  - Example 8.5-2 ($\mathbb{C}$ と $\mathbb{D}$ は等角同値でない：等角写像 $\mathbb{C} \to \mathbb{D}$ は有界な整関数となり、リウヴィルの定理で定数になって矛盾する)
  - Theorem 8.5-2 (リーマンの写像定理（Riemann mapping theorem）：$\mathbb{C}$ と異なる単連結領域 $U$ と点 $a \in U$ に対し、$f(a) = 0$、$f'(a) > 0$ を満たす等角写像 $f : U \to \mathbb{D}$ がただ1つ存在する)
  - Proof (一意性は Theorem 8.5-1 による；存在は概略として、$|g'(a)|$ を最大化する単射正則関数 $g : U \to \mathbb{D}$ を正規族の議論で選び、全射でなければ平方根を用いた構成で $|g'(a)|$ を大きくできることを示す)
  - Example 8.5-3 (上半平面から $\mathbb{D}$ への写像で $i$ を $0$ に写し微分係数が正のものは $i(z - i)/(z + i)$ であることと、帯・扇形・半円板がすべて $\mathbb{D}$ と等角同値であることを §8.2・§8.3 の写像の合成で確かめる)
  - Remark (定理の意義と限界：単連結領域の等角幾何はすべて単位円板の等角幾何に帰着される；一方、円環 $\{r < |z| < 1\}$ どうしは半径の比が異なれば等角同値でないなど、多重連結領域では状況が異なる)
