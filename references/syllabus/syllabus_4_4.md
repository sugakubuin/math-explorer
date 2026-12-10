# 4-4: 特殊関数論

**前提科目:** 3-5（微分方程式II）

---

## Chapter 1: ガンマ関数とベータ関数
**テーマ:** ガンマ関数の積分表示と解析接続、ベータ関数、関数等式

### §1.1 ガンマ関数の定義と基本性質
**内容:** オイラー積分による定義、関数等式$\Gamma(s+1)=s\Gamma(s)$、階乗との関係

- **1. オイラー積分による定義**
  - Definition 1.1-1 (ガンマ関数：$\mathrm{Re}\,s > 0$ に対し、次の積分で定まる関数をガンマ関数（gamma function）という。この積分を第二種オイラー積分という。 $\Gamma(s) = \int_0^\infty t^{s-1}e^{-t}\,dt$)
  - Example 1.1-1 ($s = 1$ と $s = 1/2$：$\displaystyle \Gamma(1) = \displaystyle\int_0^\infty e^{-t}dt = 1$ である。また $t = x^2$ と置換すると、ガウス積分により次を得る。 $\Gamma\left(\tfrac12\right) = 2\int_0^\infty e^{-x^2}dx = \sqrt{\pi}$)
  - Theorem 1.1-1 (収束と正則性：定義の積分は $\mathrm{Re}\,s > 0$ で絶対収束し、$\Gamma$ はこの半平面で正則である)
  - Proof ($\sigma = \mathrm{Re}\,s$ とすると、被積分関数の絶対値は $t^{\sigma-1}e^{-t}$ である。$0 < a \le \sigma \le b$ では、これは $g(t) = (t^{a-1} + t^{b-1})e^{-t}$ 以下で、$g$ は可積分である。したがって積分は絶対収束する)

- **2. 関数等式と階乗**
  - Theorem 1.1-2 (関数等式：$\mathrm{Re}\,s > 0$ で次が成り立つ。 $\Gamma(s+1) = s\,\Gamma(s)$)
  - Proof (部分積分により $\int_\varepsilon^R t^se^{-t}dt = \Bigl[-t^se^{-t}\Bigr]_\varepsilon^R + s\int_\varepsilon^R t^{s-1}e^{-t}dt$ である)
  - Corollary 1.1-1 (階乗との関係：非負整数 $n$ に対して次が成り立つ。 $\Gamma(n+1) = n!$)
  - Proof ($\Gamma(1) = 1$ から出発して、Theorem 1.1-2 を $n$ 回使う)
  - Example 1.1-2 (半整数の値：$\Gamma(5/2) = (3/2)(1/2)\Gamma(1/2) = 3\sqrt{\pi}/4$ である。一般に次が成り立つ。 $\Gamma\left(n + \tfrac12\right) = \frac{(2n)!}{4^n\,n!}\sqrt{\pi}$)
  - Example 1.1-3 (尺度を変えた積分：$a > 0$ に対し、$u = at$ と置換すると次を得る。ラプラス変換の基本公式である。 $\int_0^\infty t^{s-1}e^{-at}\,dt = \frac{\Gamma(s)}{a^s}$)

- **3. ボーア＝モレルップの定理**
  - Theorem 1.1-3 (ボーア＝モレルップの定理：関数 $f : (0, \infty) \to (0, \infty)$ が $f(1) = 1$、$f(x+1) = xf(x)$ を満たし、$\log f$ が凸ならば、次が成り立つ。 $f = \Gamma$ さらに $x > 0$ で次が成り立つ。 $\Gamma(x) = \lim_{n\to\infty}\frac{n^x\,n!}{x(x+1)\cdots(x+n)}$)
  - Proof (まず $\Gamma$ はこの3条件を満たす。対数の凸性は、ヘルダーの不等式から $\Gamma(\lambda x + (1-\lambda)y) \le \Gamma(x)^\lambda\Gamma(y)^{1-\lambda}$ が従うことによる。次に、条件を満たす $f$ をとり、$0 < x \le 1$ とする)
  - Remark (ガウスの記号とパイ関数：ガウスは $\Pi(s) = \Gamma(s+1)$ という記号を使いました。こちらは $\Pi(n) = n!$ となって自然に見えます。現在の標準はルジャンドルによる $\Gamma$ の記号です)

### §1.2 ガンマ関数の解析接続と無限積表示
**内容:** 複素平面全体の有理型関数への拡張、ワイエルシュトラスの無限積表示

- **1. 解析接続**
  - Theorem 1.2-1 (解析接続：$\Gamma$ は $\mathbb{C}$ 上の有理型関数に解析接続される。極は $s = 0, -1, -2, \ldots$ で、すべて1位であり、$s = -n$ の留数は次の値である。 $\mathrm{Res}_{s=-n}\,\Gamma(s) = \frac{(-1)^n}{n!}$)
  - Proof ($\mathrm{Re}\,s > 0$ で関数等式をくり返すと $\Gamma(s) = \frac{\Gamma(s+n+1)}{s(s+1)\cdots(s+n)}$ である。右辺は $\mathrm{Re}\,s > -n-1$ で有理型なので、これが解析接続を与える。一致の定理より $n$ の取り方によらない)
  - Example 1.2-1 (負の半整数：関数等式より $\Gamma(-1/2) = \Gamma(1/2)/(-1/2) = -2\sqrt{\pi}$ である。同様に $\Gamma(-3/2) = 4\sqrt{\pi}/3$ となる)

- **2. 無限積の道具**
  - Lemma 1.2-1 (正則関数の無限積：領域 $D$ の正則関数 $u_n$ が、任意のコンパクト集合 $K$ 上で $\displaystyle \sum\sup_K|u_n| < \infty$ を満たすとする。このとき $\displaystyle \prod(1 + u_n)$ は広義一様収束して正則関数を定め、その零点は因子の零点を合わせたものである)
  - Proof ($K$ を固定する。大きい $n$ では $\displaystyle \sup_K|u_n| \le 1/2$ で、主値の対数について $|\log(1 + u_n)| \le 2|u_n|$ が成り立つ。よって $\displaystyle \sum_{n \ge N}\log(1 + u_n)$ は $K$ 上で絶対一様収束する)

- **3. ワイエルシュトラスの無限積表示**
  - Theorem 1.2-2 (ワイエルシュトラスの積表示：$1/\Gamma$ は整関数で、次の表示をもつ。 $\frac{1}{\Gamma(s)} = s\,e^{\gamma s}\prod_{n=1}^\infty\left(1 + \frac{s}{n}\right)e^{-s/n}$)
  - Proof ($(1 + s/n)e^{-s/n} = 1 + O(|s|^2/n^2)$ なので、Lemma 1.2-1 より右辺 $P(s)$ は整関数である)
  - Corollary 1.2-1 (零点の不在とガウスの公式：$\Gamma$ は零点をもたない。また $s \ne 0, -1, -2, \ldots$ で次が成り立つ。 $\Gamma(s) = \lim_{n\to\infty}\frac{n^s\,n!}{s(s+1)\cdots(s+n)}$)
  - Proof ($1/\Gamma = P$ は整関数なので、$\Gamma$ は零点をもたない。極限の式は、上の部分積の逆数をとったものである)

- **4. ディガンマ関数**
  - Definition 1.2-1 (ディガンマ関数：ガンマ関数の対数微分をディガンマ関数（digamma function）、またはプサイ関数といい、次のように書く。 $\psi(s) = \frac{\Gamma'(s)}{\Gamma(s)}$)
  - Example 1.2-2 (漸化式と $\psi(1)$：関数等式の対数微分より $\psi(s+1) = \psi(s) + 1/s$ である。次の Proposition 1.2-1 で $s = 1$ とすると、和が打ち消し合って $\psi(1) = -\gamma$ となる。よって $\psi(n+1) = -\gamma + H_n$ である)
  - Proposition 1.2-1 (部分分数表示：$s \ne 0, -1, -2, \ldots$ で次が成り立つ。 $\psi(s) = -\gamma - \frac1s + \sum_{n=1}^\infty\left(\frac1n - \frac{1}{s+n}\right)$)
  - Proof (Theorem 1.2-2 の対数微分をとる。積が広義一様収束するので、項別に微分できる)
  - Remark (零点がないことの意味：$\Gamma$ が零点をもたないため、$1/\Gamma$ は整関数になります。理論では $\Gamma$ よりも $1/\Gamma$ のほうが扱いやすい場面が多くあります)

### §1.3 ベータ関数
**内容:** オイラー積分、ガンマ関数との関係式、三角関数の積分への応用

- **1. オイラーのベータ積分**
  - Definition 1.3-1 (ベータ関数：$\mathrm{Re}\,p > 0$、$\mathrm{Re}\,q > 0$ に対し、次の積分で定まる関数をベータ関数（beta function）という。この積分を第一種オイラー積分という。 $B(p, q) = \int_0^1t^{p-1}(1-t)^{q-1}\,dt$)
  - Example 1.3-1 (簡単な値：$B(p, 1) = 1/p$ である。また $\displaystyle B(2, 3) = \displaystyle\int_0^1t(1-t)^2dt = 1/12$ となる。$t$ を $1-t$ に置き換えると、対称性 $B(p,q) = B(q,p)$ がわかる)
  - Proposition 1.3-1 (別の積分表示：次が成り立つ。 $B(p,q) = 2\int_0^{\pi/2}\sin^{2p-1}\theta\,\cos^{2q-1}\theta\,d\theta = \int_0^\infty\frac{u^{p-1}}{(1+u)^{p+q}}\,du$)
  - Proof (第1の式は $t = \sin^2\theta$、$dt = 2\sin\theta\cos\theta\,d\theta$ と置換する。第2の式は $t = u/(1+u)$ と置換すると、$1 - t = 1/(1+u)$、$dt = du/(1+u)^2$ から従う)

- **2. ガンマ関数との関係**
  - Theorem 1.3-1 (ベータ関数とガンマ関数：$\mathrm{Re}\,p > 0$、$\mathrm{Re}\,q > 0$ で次が成り立つ。 $B(p, q) = \frac{\Gamma(p)\,\Gamma(q)}{\Gamma(p+q)}$)
  - Proof (フビニの定理より $\Gamma(p)\Gamma(q) = \int_0^\infty\!\!\int_0^\infty x^{p-1}y^{q-1}e^{-x-y}\,dx\,dy$ である。$x = rt$、$y = r(1-t)$（$r > 0$、$0 < t < 1$）と置換する。ヤコビアンの絶対値は $r$ である)
  - Example 1.3-2 (整数の場合：正の整数 $m, n$ では次が成り立つ。二項係数の逆数に近い形である。 $B(m, n) = \frac{(m-1)!\,(n-1)!}{(m+n-1)!}$)

- **3. 三角関数の積分と体積**
  - Corollary 1.3-1 (ウォリス型の積分：$\mathrm{Re}\,a > -1$ に対して次が成り立つ。 $\int_0^{\pi/2}\sin^a\theta\,d\theta = \frac{\sqrt{\pi}}{2}\, \frac{\Gamma\left(\frac{a+1}{2}\right)}{\Gamma\left(\frac a2 + 1\right)}$)
  - Proof (Proposition 1.3-1 で $p = (a+1)/2$、$q = 1/2$ とすると、左辺は $B(p, 1/2)/2$ である。Theorem 1.3-1 と $\Gamma(1/2) = \sqrt{\pi}$ を使う)
  - Proposition 1.3-2 (単位球の体積：$n$ 次元の単位球の体積 $V_n$ は次で与えられる。 $V_n = \frac{\pi^{n/2}}{\Gamma\left(\frac n2 + 1\right)}$)
  - Proof (ガウス積分より $\displaystyle \int_{\mathbb{R}^n}e^{-|x|^2}dx = \pi^{n/2}$ である)
  - Example 1.3-3 (体積の値：$V_2 = \pi$、$V_3 = \pi^{3/2}/\Gamma(5/2) = 4\pi/3$、$V_4 = \pi^2/2$ である。$n \to \infty$ では $\Gamma(n/2+1)$ の増加が速いので、$V_n \to 0$ となる)
  - Example 1.3-4 (レムニスケート積分：$u = x^4$ と置換すると、次の値が得られる。 $\int_0^1\frac{dx}{\sqrt{1 - x^4}} = \frac14B\left(\tfrac14, \tfrac12\right) \approx 1.3110$)
  - Remark (確率論のベータ分布：被積分関数を $B(p,q)$ で割ったものは、区間 $[0,1]$ 上の確率密度になります。これがベータ分布で、確率や割合の不確かさを表すのに使われます。ベイズ統計では、二項分布の観測に対して分布の形が保たれるという便利な性質をもちます)

### §1.4 相反公式と倍数公式
**内容:** 相反公式$\Gamma(s)\Gamma(1-s)=\pi/\sin \pi s$、ルジャンドルの倍数公式

- **1. 相反公式**
  - Theorem 1.4-1 (相反公式：$s \notin \mathbb{Z}$ に対して次が成り立つ。この公式を反射公式ともいう。 $\Gamma(s)\,\Gamma(1-s) = \frac{\pi}{\sin\pi s}$)
  - Proof (まず $0 < s < 1$ とする。Theorem 1.3-1 と Proposition 1.3-1 より、左辺は $B(s, 1-s) = \int_0^\infty\frac{u^{s-1}}{1+u}\,du$ である。この積分を $I$ とする。$z^{s-1}/(1+z)$ を、正の実軸に切れ目を入れた鍵穴形の道で積分する)
  - Corollary 1.4-1 (正弦の無限積：すべての $s \in \mathbb{C}$ で次が成り立つ。 $\sin\pi s = \pi s\prod_{n=1}^\infty\left(1 - \frac{s^2}{n^2}\right)$)
  - Proof ($\Gamma(1-s) = -s\Gamma(-s)$ より、相反公式は次のように書き直せる)
  - Example 1.4-1 (直線上の絶対値：$s = 1/2 + iy$ では $1 - s = \overline{s}$ である。$\sin(\pi/2 + \pi iy) = \cosh\pi y$ より次を得る。 $\left|\Gamma\left(\tfrac12 + iy\right)\right|^2 = \frac{\pi}{\cosh\pi y}$)

- **2. 倍数公式**
  - Theorem 1.4-2 (ルジャンドルの倍数公式：次が有理型関数の等式として成り立つ。 $\Gamma(2s) = \frac{2^{2s-1}}{\sqrt{\pi}}\, \Gamma(s)\,\Gamma\left(s + \tfrac12\right)$)
  - Proof ($\mathrm{Re}\,s > 0$ とする。$B(s,s)$ の積分で $t = (1+x)/2$ と置換し、対称性を使ってから $u = x^2$ と置くと $B(s, s) = 2^{1-2s}\,B\left(\tfrac12, s\right)$ を得る)
  - Example 1.4-2 (積の値：$s = 1/4$ とすると、$\Gamma(1/2) = \sqrt{\pi}$ より $\Gamma(1/4)\Gamma(3/4) = \pi\sqrt2$ となる。これは相反公式の値と一致する)
  - Theorem 1.4-3 (ガウスの乗法公式：正の整数 $m$ に対して次が成り立つ。 $\prod_{k=0}^{m-1}\Gamma\left(s + \frac km\right) = (2\pi)^{(m-1)/2}\,m^{1/2 - ms}\,\Gamma(ms)$)
  - Proof ($x > 0$ に対し $\displaystyle f(x) = m^{x-1}\prod_{k=0}^{m-1}\Gamma((x+k)/m)/C$、$\displaystyle C = \prod_{j=1}^{m}\Gamma(j/m)$ とおく。$f(1) = 1$ で、$\log f$ は凸である)
  - Example 1.4-3 ($m = 3$ の定数：$s = 1/3$ とすると、左辺は $\Gamma(1/3)\Gamma(2/3)\Gamma(1)$ である。右辺は $2\pi\cdot3^{-1/2}\,\Gamma(1)$ で、相反公式の値 $\pi/\sin(\pi/3) = 2\pi/\sqrt3$ と一致する)
  - Remark (ゼータ関数との関係：相反公式と倍数公式は、リーマンのゼータ関数の関数等式を整った形に書くために欠かせません。$\pi^{-s/2}\Gamma(s/2)\zeta(s)$ という組み合わせが、$s$ と $1-s$ で同じ値をとります。この話題は解析的数論で扱います)

---

## Chapter 2: 漸近解析の基礎
**テーマ:** 漸近展開、ラプラスの方法、スターリングの公式、鞍点法、WKB法

### §2.1 漸近級数と漸近展開
**内容:** 漸近展開の定義、収束級数との違い、演算の性質

- **1. 定義**
  - Definition 2.1-1 (漸近展開：$x \to \infty$ で定義された関数 $f$ に対し、すべての非負整数 $N$ で $f(x) - \sum_{n=0}^N\frac{a_n}{x^n} = O\left(x^{-N-1}\right)$ が成り立つとき、右の形式的な級数を $f$ の漸近展開（asymptotic expansion）といい、次のように書く。 $f(x) \sim \sum_{n=0}^\infty\frac{a_n}{x^n}$ この形式的な級数を漸近級数という)
  - Example 2.1-1 (発散する漸近級数：$\displaystyle f(x) = \displaystyle\int_0^\infty\frac{e^{-t}}{1 + t/x}\,dt$ を考える。有限の等比級数 $\frac{1}{1+u} = \sum_{n=0}^N(-u)^n + \frac{(-u)^{N+1}}{1+u}$ に $u = t/x$ を代入して積分すると、剰余の絶対値は $(N+1)!/x^{N+1}$ 以下である。よって $\displaystyle f(x) \sim \sum(-1)^nn!\,x^{-n}$ となる。この級数はどの $x$ でも発散する)
  - Theorem 2.1-1 (係数の一意性：$f$ の漸近展開が存在すれば、係数はただ1通りに定まる)
  - Proof (定義の式から $\displaystyle a_0 = \lim f(x)$ であり、$N \ge 1$ では次の極限で順に定まる。 $a_N = \lim_{x\to\infty}x^N\left(f(x) - \sum_{n<N}\frac{a_n}{x^n}\right)$)
  - Example 2.1-2 (見えない項：$e^{-x}$ はすべての $N$ で $O(x^{-N})$ なので、漸近展開の係数はすべて $0$ である。したがって $f$ と $f + e^{-x}$ は同じ漸近展開をもつ)

- **2. 演算**
  - Theorem 2.1-2 (漸近展開の演算：$\displaystyle f \sim \sum a_nx^{-n}$、$\displaystyle g \sim \sum b_nx^{-n}$ とする。次が成り立つ。 (1) $f + g$ と $fg$ の漸近展開は、級数の形式的な和と積である。 (2) $f$ が連続で $a_0 = a_1 = 0$ なら、次の積分も項別に展開できる。 $\int_x^\infty f(t)\,dt \sim \sum_{n=2}^\infty\frac{a_n}{(n-1)\,x^{n-1}}$)
  - Proof ($R_N$ を第 $N$ 項までの剰余とする。(1) の和は剰余の和が $O(x^{-N-1})$ であることから従う。積は、2つの部分和の積のうち $x^{-N-1}$ 以上の項と、剰余を含む項がすべて $O(x^{-N-1})$ である)
  - Example 2.1-3 (微分できない例：$f(x) = e^{-x}\sin(e^x)$ の漸近展開はすべて $0$ である。しかし $f'(x) = -e^{-x}\sin(e^x) + \cos(e^x)$ は $x \to \infty$ で振動し、漸近展開をもたない。$f'$ の展開の存在がわかっていれば、項別微分は正しい)
  - Remark (最適な打ち切り：Example 2.1-1 の級数で $x = 10$ とすると、項の大きさ $n!/10^n$ は $n = 10$ の付近で最小の約 $4\times10^{-4}$ になり、その後は増えます。最小の項の手前で打ち切ると、最もよい精度が得られます)

### §2.2 ラプラスの方法
**内容:** 指数型積分の主要項の評価、ワトソンの補題

- **1. ワトソンの補題**
  - Theorem 2.2-1 (ワトソンの補題：$f$ は $(0, \infty)$ で可測で $|f(t)| \le Me^{ct}$（$t \ge 1$）、$(0,1)$ で可積分とする。$\lambda > 0$ と係数 $a_n$ により、$t \to 0$ で $\displaystyle f(t) = t^{\lambda-1}\bigl(\sum_{n \le N}a_nt^n + O(t^{N+1})\bigr)$ がすべての $N$ で成り立つならば、$x \to \infty$ で次の漸近展開が成り立つ。 $\int_0^\infty e^{-xt}f(t)\,dt \sim \sum_{n=0}^\infty\frac{a_n\,\Gamma(\lambda+n)}{x^{\lambda+n}}$)
  - Proof ($N$ を固定し、$\delta > 0$ を $(0, \delta)$ で剰余が $Ct^{\lambda+N}$ 以下になるようにとる。$t \ge \delta$ の部分の積分は、指数的に小さい)
  - Example 2.2-1 (指数積分型：$\displaystyle f(t) = 1/(1+t) = \sum(-1)^nt^n$、$\lambda = 1$ とすると次を得る。右辺は発散級数である。 $\int_0^\infty\frac{e^{-xt}}{1+t}\,dt \sim \sum_{n=0}^\infty\frac{(-1)^n\,n!}{x^{n+1}}$)
  - Example 2.2-2 (相補誤差関数：$s^2 = x^2 + x^2t$ と置換すると、次の積分はワトソンの補題の形になる。 $\int_x^\infty e^{-s^2}ds = \frac{x\,e^{-x^2}}{2}\int_0^\infty\frac{e^{-x^2t}}{\sqrt{1+t}}\,dt$ $(1+t)^{-1/2} = 1 - t/2 + \cdots$ より、右辺は $\dfrac{e^{-x^2}}{2x}\left(1 - \dfrac{1}{2x^2} + \cdots\right)$ となる)

- **2. ラプラスの方法**
  - Theorem 2.2-2 (ラプラスの方法：$\phi$ を区間 $[a,b]$ の $C^2$ 級関数、$g$ を連続関数とする。$\phi$ はただ1つの内点 $c$ で最大となり、$\phi''(c) < 0$、$g(c) \ne 0$ とする。このとき $x \to \infty$ で次が成り立つ。 $\int_a^be^{x\phi(t)}g(t)\,dt \sim g(c)\,e^{x\phi(c)}\sqrt{\frac{2\pi}{x\,|\phi''(c)|}}$)
  - Proof ($\phi(c) = 0$ としてよい)
  - Proposition 2.2-1 (端点で最大の場合：$\phi$ が端点 $a$ でのみ最大で $\phi'(a) < 0$、$g(a) \ne 0$ なら、次が成り立つ。 $\int_a^be^{x\phi(t)}g(t)\,dt \sim \frac{g(a)\,e^{x\phi(a)}}{x\,|\phi'(a)|}$)
  - Proof (Theorem 2.2-2 の証明と同じく、$a$ の近くだけが寄与する。そこで $\phi(t) - \phi(a)$ は $(\phi'(a) \pm \varepsilon)(t-a)$ ではさまれ、指数関数の積分 $\displaystyle \int_0^\infty e^{-kxu}du = 1/(kx)$ を使えばよい)
  - Example 2.2-3 (変形ベッセル関数：$\displaystyle I_0(x) = \dfrac1\pi\displaystyle\int_0^\pi e^{x\cos\theta}d\theta$ では、$\cos\theta$ は端点 $\theta = 0$ で最大になる。上の注意より次を得る。 $I_0(x) \sim \frac{e^x}{\sqrt{2\pi x}}$)
  - Remark (統計学への応用：ベイズ統計では、事後分布を最大点のまわりのガウス分布で近似する方法を、ラプラス近似と呼びます。データの数が $x$ の役割を果たします。1774年のラプラスの研究が、現代の計算手法の名前に残っています)

### §2.3 スターリングの公式
**内容:** ガンマ関数の漸近挙動の導出と精密化

- **1. 主要項**
  - Theorem 2.3-1 (スターリングの公式：実数 $x \to \infty$ で次が成り立つ。 $\Gamma(x+1) \sim \sqrt{2\pi x}\left(\frac{x}{e}\right)^x$)
  - Proof ($t = xu$ と置換すると $\Gamma(x+1) = x^{x+1}\int_0^\infty e^{x(\log u - u)}du$ である。$\phi(u) = \log u - u$ は $u = 1$ だけで最大値 $-1$ をとり、$\phi''(1) = -1$ である)
  - Example 2.3-1 ($10!$ の近似：$10! = 3628800$ に対し、$\sqrt{20\pi}\,(10/e)^{10} \approx 3598696$ である。相対誤差は約 $0.83\%$ で、およそ $1/(12 \cdot 10)$ に等しい)

- **2. ビネの公式と精密化**
  - Definition 2.3-1 (スターリングの剰余：$x > 0$ に対し、次の $\mu(x)$ をビネ関数（スターリングの剰余）という。 $\mu(x) = \log\Gamma(x) - \left(x - \tfrac12\right)\log x + x - \tfrac12\log 2\pi$)
  - Example 2.3-2 (差分の計算：Theorem 2.3-1 より $\mu(x) \to 0$ である。また関数等式を使って直接計算すると、次の差分が得られる。 $\mu(x) - \mu(x+1) = \left(x + \tfrac12\right)\log\left(1 + \tfrac1x\right) - 1$)
  - Theorem 2.3-2 (ビネの公式：$x > 0$ で次が成り立つ。 $\mu(x) = \int_0^\infty \left(\frac{1}{e^t - 1} - \frac1t + \frac12\right)\frac{e^{-xt}}{t}\,dt$)
  - Proof (右辺を $\nu(x)$ とする。被積分関数の括弧は $t \to 0$ で $t/12$ の程度なので積分は収束し、$\nu(x) \to 0$ である)
  - Theorem 2.3-3 (スターリング級数：$x \to \infty$ で次の漸近展開が成り立つ。 $\mu(x) \sim \frac{1}{12x} - \frac{1}{360x^3} + \frac{1}{1260x^5} - \cdots$ 一般項は、ベルヌーイ数 $B_{2n}$ により $B_{2n}/(2n(2n-1)x^{2n-1})$ である)
  - Proof (ベルヌーイ数は $\displaystyle t/(e^t - 1) = \sum B_kt^k/k!$ で定まる。これより、ビネの公式の被積分関数で $e^{-xt}$ に掛かる部分は $\sum_{n=1}^\infty\frac{B_{2n}}{(2n)!}\,t^{2n-2}$ と展開できる)
  - Example 2.3-3 (補正した近似：$\log 10!$ の近似に $1/(12\cdot 10)$ を加えると、$\sqrt{20\pi}(10/e)^{10}e^{1/120} \approx 3628810$ となる。相対誤差は約 $3\times10^{-6}$ である)
  - Remark (統計力学のエントロピー：統計力学では、$N$ 個の粒子の配置の数に $N!$ が現れます。$N$ がアボガドロ数の程度なので、$\log N! \approx N\log N - N$ という近似で十分です。ボルツマンのエントロピーの計算は、この公式に支えられています)

### §2.4 停留位相法と最急降下法
**内容:** 振動積分の漸近評価、鞍点を通る積分路の選択

- **1. 停留位相法**
  - Lemma 2.4-1 (停留点がない場合：$g \in C^1[a,b]$、$\psi \in C^2[a,b]$ で $\psi' \ne 0$ ならば、$x \to \infty$ で次が成り立つ。 $\int_a^bg(t)\,e^{ix\psi(t)}dt = O(1/x)$)
  - Proof ($e^{ix\psi} = (e^{ix\psi})'/(ix\psi')$ と書いて部分積分する。境界の項と残りの積分は、いずれも $1/x$ に有界な量を掛けたものになる)
  - Theorem 2.4-1 (停留位相法：$g$、$\psi$ は $[a,b]$ で滑らかで、$\psi'$ の零点はただ1つの内点 $c$ だけとする。$\psi''(c) \ne 0$、$g(c) \ne 0$ のとき、$\epsilon = \mathrm{sgn}\,\psi''(c)$ として次が成り立つ。 $\int_a^bg(t)\,e^{ix\psi(t)}dt \sim g(c)\,\sqrt{\frac{2\pi}{x\,|\psi''(c)|}}\; e^{i(x\psi(c) + \epsilon\pi/4)}$)
  - Proof ($c$ から離れた部分は Lemma 2.4-1 より $O(1/x)$ なので、$c$ の近くだけを考える)
  - Example 2.4-1 (ベッセル関数 $J_0$：$\displaystyle J_0(x) = \dfrac1\pi\displaystyle\int_0^\pi\cos(x\sin\theta)\,d\theta$ では、位相 $\sin\theta$ の停留点は $\pi/2$ で、2階微分は $-1$ である。定理の実部をとると次を得る。 $J_0(x) \sim \sqrt{\frac{2}{\pi x}}\cos\left(x - \frac\pi4\right)$)

- **2. 最急降下法**
  - Definition 2.4-1 (鞍点と最急降下路：正則関数 $\phi$ に対し、$\phi'(z_0) = 0$ となる点 $z_0$ を鞍点（saddle point）という。$z_0$ を通り、$\mathrm{Im}\,\phi$ が一定で、$z_0$ から離れるにつれて $\mathrm{Re}\,\phi$ が減少する曲線を最急降下路という)
  - Example 2.4-2 (2次関数：$\phi(z) = z^2$ の鞍点は $0$ である。$\mathrm{Im}\,\phi = 2xy = 0$ の曲線は実軸と虚軸で、虚軸上では $\mathrm{Re}\,\phi = -y^2$ が減少する。虚軸が最急降下路である)
  - Theorem 2.4-2 (最急降下法：$\phi, g$ を正則、$z_0$ を $\phi''(z_0) \ne 0$ の鞍点で $g(z_0) \ne 0$ とする。積分路 $C$ が $z_0$ を通る最急降下路であるとき、$x \to \infty$ で次が成り立つ。 $\int_Cg(z)\,e^{x\phi(z)}dz \sim g(z_0)\,e^{x\phi(z_0)}\,\kappa\, \sqrt{\frac{2\pi}{x\,|\phi''(z_0)|}}$ ここで $\kappa$ は、$z_0$ での $C$ の向きを表す絶対値 $1$ の接ベクトルである)
  - Proof ($C$ を $z(t)$（$z(0) = z_0$）と表す。$f(t) = \phi(z(t)) - \phi(z_0)$ は $\mathrm{Im}\,\phi$ が一定なので実数値で、$t = 0$ でのみ最大値 $0$ をとる。$f''(0) = \phi''(z_0)z'(0)^2 < 0$ である)
  - Example 2.4-3 (階乗の逆数：コーシーの積分公式より $1/n! = \dfrac{1}{2\pi i}\displaystyle\oint e^zz^{-n-1}dz$ である。鞍点は $z = n$ にあるので、円周 $|z| = n$ をとると $\frac{1}{n!} = \frac{e^n}{2\pi n^n} \int_{-\pi}^{\pi}e^{n(e^{i\theta} - 1 - i\theta)}d\theta$ となる。指数の実部は $\theta = 0$ で最大で、主要項は $\dfrac{e^n}{n^n\sqrt{2\pi n}}$ となる。スターリングの公式と一致する)
  - Remark (波の伝わる速さ：分散性の波は、さまざまな波数の振動を重ね合わせた積分で表されます。停留位相法を適用すると、時刻 $t$、位置 $x$ では、群速度が $x/t$ に等しい波数の成分だけが残ることがわかります。群速度がエネルギーの伝わる速さである理由が、ここにあります)

### §2.5 WKB法とエアリー関数
**内容:** 大きなパラメータをもつ2階線形微分方程式の近似解、転回点とエアリー関数による接続

- **1. WKB 近似**
  - Theorem 2.5-1 (WKB 近似：$q$ を $[a,b]$ 上の滑らかな正の関数とする。$\lambda \to \infty$ で、$y'' = \lambda^2qy$ には次の形の2つの解 $y_{\pm}$ がある。誤差は $x$ について一様である。 $y_{\pm}(x) = q(x)^{-1/4} \exp\left(\pm\lambda\int_a^x\sqrt{q}\,dt\right) \quad\times\bigl(1 + O(1/\lambda)\bigr)$)
  - Proof ($\displaystyle \xi = \int_a^x\sqrt{q}\,dt$、$w = q^{1/4}y$ と変換すると、方程式は $w_{\xi\xi} = (\lambda^2 + r)w$（$r$ は有界）になる)
  - Example 2.5-1 (振動する領域：$q = -p^2 < 0$ のとき、近似解は次の形になる。振幅は $p^{-1/2}$ で、波長が長いところほど大きい。 $y \approx \frac{A}{\sqrt{p(x)}} \cos\left(\lambda\int p\,dx - \delta\right)$)

- **2. 転回点とエアリー関数**
  - Definition 2.5-1 (エアリー関数：微分方程式 $y'' = xy$ をエアリーの方程式という。$e^{-\pi i/3}$ の方向の無限遠から $e^{\pi i/3}$ の方向の無限遠へ向かう道 $C$ による次の積分を、エアリー関数という。 $\mathrm{Ai}(x) = \frac{1}{2\pi i}\int_Ce^{t^3/3 - xt}\,dt$)
  - Example 2.5-2 (実積分の形：道 $C$ を虚軸に近づけて $t = is$ とおくと、次の振動積分の形になる。 $\mathrm{Ai}(x) = \frac1\pi\int_0^\infty \cos\left(\frac{s^3}{3} + xs\right)ds$)
  - Theorem 2.5-2 (エアリー関数の性質：$\mathrm{Ai}$ は整関数でエアリーの方程式を満たす。$x \to +\infty$ で、$\zeta = \frac23x^{3/2}$ として次が成り立つ。 $\mathrm{Ai}(x) \sim \frac{e^{-\zeta}}{2\sqrt{\pi}\,x^{1/4}} \mathrm{Ai}(-x) = \frac{\sin(\zeta + \pi/4)}{\sqrt{\pi}\,x^{1/4}} + o\left(x^{-1/4}\right)$)
  - Proof (道の両端で被積分関数は急速に減るので、積分記号下で微分でき、整関数である。また $\mathrm{Ai}'' - x\,\mathrm{Ai} = \frac{1}{2\pi i}\int_C(t^2 - x)e^{t^3/3 - xt}dt = 0$ である。被積分関数が $e^{t^3/3 - xt}$ の導関数だからである)
  - Theorem 2.5-3 (接続公式：$q(x_0) = 0$、$q'(x_0) > 0$ で、他に転回点がないとする。$x > x_0$ で減衰する解は、$x < x_0$ では次の振動解につながる（$\lambda \to \infty$ の主要項、$A$ は定数）。 $\frac{2A}{|q|^{1/4}} \cos\left(\lambda\int_x^{x_0}\sqrt{|q|}\,dt - \frac\pi4\right)$ ここで右側の解は $\displaystyle Aq^{-1/4}\exp\bigl(-\lambda\int_{x_0}^x\sqrt{q}\,dt\bigr)$ である)
  - Proof (概略を述べる。$x_0$ の近くでは $q \approx q'(x_0)(x - x_0)$ なので、$z = (\lambda^2q'(x_0))^{1/3}(x - x_0)$ により方程式はほぼエアリーの方程式になる。減衰する解は $\mathrm{Ai}(z)$ の定数倍である)
  - Example 2.5-3 (調和振動子の固有値：$-y'' + x^2y = Ey$ には転回点 $\pm\sqrt{E}$ がある。両側の接続条件が両立する条件は $\displaystyle \int_{-\sqrt{E}}^{\sqrt{E}}\sqrt{E - x^2}\,dx = (n + 1/2)\pi$ である。左辺は $\pi E/2$ なので $E = 2n + 1$ となり、厳密な固有値と一致する)
  - Remark (ボーア＝ゾンマーフェルトの量子化条件：Example 2.5-3 の条件は、前期量子論でボーアとゾンマーフェルトが提案した量子化の規則に、$1/2$ の補正を加えたものです。WKB の名は、1926年にこの方法を量子力学に使ったヴェンツェル、クラマース、ブリルアンに由来します)

---

## Chapter 3: 超幾何関数
**テーマ:** ガウスの超幾何関数と、確定特異点をもつ線形微分方程式

### §3.1 超幾何級数と超幾何微分方程式
**内容:** ガウスの超幾何級数の定義と収束域、満たす2階線形微分方程式

- **1. 超幾何級数**
  - Definition 3.1-1 (ポッホハンマー記号：複素数 $a$ と非負整数 $n$ に対し、$(a)_0 = 1$、$n \ge 1$ では次のように定める。$(a)_n$ をポッホハンマー記号（上昇階乗、シフトされた階乗）という。 $(a)_n = a(a+1)\cdots(a+n-1)$)
  - Example 3.1-1 (階乗とガンマ関数：$(1)_n = n!$ である。また $a$ が非正整数でなければ、関数等式から $(a)_n = \Gamma(a+n)/\Gamma(a)$ となる。$a = -m$（$m$ は非負整数）のとき、$n > m$ では $(a)_n = 0$ である)
  - Definition 3.1-2 (超幾何級数：$c$ は非正整数でないとする。次の級数を（ガウスの）超幾何級数といい、$F(a,b;c;z)$ または ${}_2F_1(a,b;c;z)$ と書く。その和が定める関数を超幾何関数という。 $F(a,b;c;z) = \sum_{n=0}^\infty\frac{(a)_n(b)_n}{(c)_n\,n!}\,z^n$)
  - Example 3.1-2 (初等関数：係数を計算すると、次の等式が得られる。第2式は一般の二項定理である。 $F(1,1;2;z) = -\frac{\log(1-z)}{z} F(a,b;b;z) = (1-z)^{-a}$)
  - Example 3.1-3 (完全楕円積分：第1種完全楕円積分 $\displaystyle K(k) = \displaystyle\int_0^{\pi/2}\frac{d\theta}{\sqrt{1-k^2\sin^2\theta}}$ は、被積分関数を展開して $\sin^{2n}\theta$ を積分すると、次のように表せる。 $K(k) = \frac\pi2\,F\left(\tfrac12,\tfrac12;1;k^2\right)$)
  - Theorem 3.1-1 (収束：$a$、$b$ は非正整数でないとする。超幾何級数の収束半径は $1$ である。さらに $\mathrm{Re}(c-a-b) > 0$ ならば、$|z| = 1$ 上でも絶対収束する)
  - Proof (第 $n$ 項を $u_nz^n$ とすると、隣り合う係数の比は $\frac{u_{n+1}}{u_n} = \frac{(a+n)(b+n)}{(c+n)(n+1)} \to 1$ なので、収束半径は $1$ である)

- **2. 超幾何微分方程式**
  - Theorem 3.1-2 (超幾何微分方程式：$F(a,b;c;z)$ は $|z| < 1$ で次の方程式を満たす。これを超幾何微分方程式（ガウスの微分方程式）という。 $z(1-z)\,y'' + \bigl(c-(a+b+1)z\bigr)y' \qquad - ab\,y = 0$)
  - Proof (漸化式 $n(c+n-1)u_n = (a+n-1)(b+n-1)u_{n-1}$ を使い、添字をずらすと、$y = F$ について次が成り立つ)
  - Proposition 3.1-1 (導関数：超幾何関数の導関数は、パラメータを1つずつ増やした超幾何関数で表せる。 $\frac{d}{dz}F(a,b;c;z) = \frac{ab}{c}\,F(a+1,b+1;c+1;z)$)
  - Proof (項別に微分して $n = m+1$ とおく。$(a)_{m+1} = a(a+1)_m$ などを使うと、右辺の級数になる)
  - Theorem 3.1-3 (原点での第2の解：$c$ が整数でないとき、超幾何微分方程式の $0$ の近くの解の基底として、$F(a,b;c;z)$ と次の関数がとれる。 $z^{1-c}\,F(a-c+1,\,b-c+1;\,2-c;\,z)$)
  - Proof ($y = z^{1-c}w$ とおくと、$\theta y = z^{1-c}(\theta+1-c)w$ である)
  - Remark (名前の由来：超幾何という名前は、公比が一定の幾何級数（等比級数）を超える、という意味です。係数の比が $n$ の有理式である級数を一般超幾何級数 ${}_pF_q$ といい、${}_2F_1$ はその $p = 2$、$q = 1$ の場合です)

### §3.2 積分表示と$z=1$での値
**内容:** オイラーの積分表示、ガウスの和公式

- **1. オイラーの積分表示**
  - Theorem 3.2-1 (オイラーの積分表示：$\mathrm{Re}\,c > \mathrm{Re}\,b > 0$、$|z| < 1$ のとき、次が成り立つ。 $F(a,b;c;z) = \frac{\Gamma(c)}{\Gamma(b)\Gamma(c-b)} \int_0^1 t^{b-1} \quad\times(1-t)^{c-b-1}(1-zt)^{-a}\,dt$)
  - Proof ($\displaystyle (1-zt)^{-a} = \sum(a)_n(zt)^n/n!$ は $t \in [0,1]$ について一様収束するので、項別に積分できる。各項の積分はベータ関数で、次のようになる（Theorem 1.3-1）)
  - Corollary 3.2-1 (解析接続：$\mathrm{Re}\,c > \mathrm{Re}\,b > 0$ のとき、$F(a,b;c;z)$ は領域 $\mathbb{C} \setminus [1, \infty)$ へ解析接続される)
  - Proof ($z$ がこの領域にあれば、$1 - zt$（$0 \le t \le 1$）は負の実軸と原点を通らないので、$(1-zt)^{-a}$ を主値で定められる。積分は $z$ のコンパクト集合上で一様収束し、$z$ の正則関数になる)
  - Example 3.2-1 (逆正接関数：$a = 1$、$b = 1/2$、$c = 3/2$ のとき、$t = s^2$ と置換すると、積分表示の右辺は $\displaystyle\int_0^1\frac{ds}{1+x^2s^2}$ になる（$z = -x^2$）。したがって次を得る。 $F\left(1,\tfrac12;\tfrac32;-x^2\right) = \frac{\arctan x}{x}$)

- **2. ガウスの和公式**
  - Theorem 3.2-2 (ガウスの和公式：$\mathrm{Re}(c-a-b) > 0$ で、$c$ が非正整数でないとき、次が成り立つ。 $F(a,b;c;1) = \frac{\Gamma(c)\,\Gamma(c-a-b)}{\Gamma(c-a)\,\Gamma(c-b)}$)
  - Proof (まず $\mathrm{Re}\,c > \mathrm{Re}\,b > 0$ とする。級数は $z = 1$ で絶対収束するから、左辺は $z \to 1-0$ の極限である。積分表示の被積分関数の絶対値は、$0 \le z < 1$ について一様に次の可積分関数の定数倍で抑えられる)
  - Example 3.2-2 (逆正弦の値：$a = b = 1/2$、$c = 3/2$ とすると、右辺は $\Gamma(3/2)\Gamma(1/2)/\Gamma(1)^2 = \pi/2$ である。これは $F(\tfrac12,\tfrac12;\tfrac32;x^2) = \arcsin x/x$ の $x = 1$ での値と一致する)
  - Corollary 3.2-2 (ヴァンデルモンドの恒等式：非負整数 $n$ に対し、次が成り立つ。この形はチュー＝ヴァンデルモンドの公式とも呼ばれる。 $F(-n,b;c;1) = \frac{(c-b)_n}{(c)_n}$)
  - Proof ($\mathrm{Re}(c-b) > 0$ のときは、Theorem 3.2-2 の右辺が $\dfrac{\Gamma(c)\Gamma(c-b+n)}{\Gamma(c+n)\Gamma(c-b)}$ となり、結論の式に等しい。両辺は $b$、$c$ の有理式なので、一般の場合にも成り立つ)
  - Example 3.2-3 (二項係数の和：$r \le n$ とする。Corollary 3.2-2 の $n$ を $r$ に、$b$ を $-m$ に、$c$ を $n-r+1$ にとり、両辺に $\binom{n}{r}$ を掛けると、次の二項係数の恒等式になる。左辺は $m+n$ 個から $r$ 個を選ぶ方法を、2つの組に分けて数えたものである。 $\sum_{k=0}^r\binom{m}{k}\binom{n}{r-k} = \binom{m+n}{r}$)
  - Remark (超幾何恒等式の機械的な証明：二項係数を含む多くの和は、超幾何級数の特別な値として書き直せます。この見方により、個別の工夫に見える恒等式が、少数の和公式の特殊化として整理されます。現在では、ザイルバーガーのアルゴリズムにより、こうした恒等式を計算機で証明できます)

### §3.3 確定特異点とリーマンの$P$関数
**内容:** フックス型方程式、3つの確定特異点をもつ方程式の特徴づけ

- **1. 確定特異点**
  - Definition 3.3-1 (確定特異点とフックス型方程式：$p$ または $q$ が $z_0$ で正則でなく、$(z-z_0)p$ と $(z-z_0)^2q$ が $z_0$ で正則なとき、$z_0$ を確定特異点という。$p_0$、$q_0$ をこの2つの関数の $z_0$ での値とする。次の方程式を決定方程式といい、その根を特性指数（指数）という。 $\rho(\rho-1) + p_0\,\rho + q_0 = 0$ $\infty$ については $t = 1/z$ に変換した方程式で定める。リーマン球面上の特異点がすべて確定特異点である方程式をフックス型という)
  - Example 3.3-1 (超幾何方程式の指数：超幾何微分方程式は、$0$、$1$、$\infty$ を確定特異点にもつフックス型である。指数は、$0$ で $0$ と $1-c$、$1$ で $0$ と $c-a-b$、$\infty$ で $a$ と $b$ である。$\infty$ の指数 $\rho$ は、解が $z^{-\rho}$ のようにふるまうことを表す)

- **2. リーマンの方程式**
  - Theorem 3.3-1 (リーマンの方程式の一意性：有限の3点 $a, b, c$ だけを確定特異点とし、指数がそれぞれ $(\alpha,\alpha')$、$(\beta,\beta')$、$(\gamma,\gamma')$ であるフックス型方程式を考える。このとき指数の和は次を満たす（フックスの関係式）。 $\alpha+\alpha'+\beta+\beta'+\gamma+\gamma' = 1$ さらに $p$、$q$ は、特異点と指数から一意に定まる)
  - Proof ($p$ の極は高々1位で、$p \to 0$（$z \to \infty$）なので、$\displaystyle p = \sum A_s/(z-s)$（$s$ は $a,b,c$）である。$a$ での決定方程式の根の和から $A_a = 1-\alpha-\alpha'$ を得る。他も同様である)
  - Definition 3.3-2 (リーマンの P 関数：特異点 $a,b,c$（$\infty$ でもよい）と、フックスの関係式を満たす指数をもつ方程式の解の全体を、次の記号で表し、リーマンの $P$ 関数（$P$ 記号）という。 $P\begin{Bmatrix} a & b & c \\ \alpha & \beta & \gamma & ;\,z \\ \alpha' & \beta' & \gamma' \end{Bmatrix}$)
  - Example 3.3-2 (超幾何方程式：超幾何微分方程式の解の全体は、次の $P$ 関数である。指数の和は $1$ になっている。 $P\begin{Bmatrix} 0 & 1 & \infty \\ 0 & 0 & a & ;\,z \\ 1-c & c-a-b & b \end{Bmatrix}$)
  - Theorem 3.3-2 (P 関数の変換：(1) 一次分数変換 $w = M(z)$ により、特異点は $M(a), M(b), M(c)$ に移り、指数は変わらない。 (2) 解に $\bigl((z-a)/(z-b)\bigr)^{\delta}$ を掛けると、特異点は変わらず、$a$ の指数は $\delta$ 増え、$b$ の指数は $\delta$ 減る。$c$ の指数は変わらない)
  - Proof ((1) 一次分数変換はリーマン球面の双正則写像で、$a$ の近くで $w - M(a)$ は $z - a$ と零でない正則関数の積である。よって解の形 $(z-a)^{\alpha}$ と正則関数の積は、同じ指数の形に移る)

- **3. 超幾何方程式への帰着**
  - Theorem 3.3-3 (超幾何関数による表示：$w = \dfrac{(z-a)(c-b)}{(z-b)(c-a)}$、$A = \alpha+\beta+\gamma$、$B = \alpha+\beta'+\gamma$、$C = 1+\alpha-\alpha'$ とおく。$C$ が非正整数でないとき、$P$ 関数は次の解を含む。 $\left(\frac{z-a}{z-b}\right)^{\alpha} \left(\frac{z-c}{z-b}\right)^{\gamma} F(A,B;C;w)$)
  - Proof (解を $u = \bigl((z-a)/(z-b)\bigr)^{\alpha}\bigl((z-c)/(z-b)\bigr)^{\gamma}v$ と書く)
  - Example 3.3-3 (ルジャンドル関数：ルジャンドルの方程式 $(1-x^2)y'' - 2xy' + \nu(\nu+1)y = 0$ の特異点は $\pm1$ と $\infty$ である。$w = (1-x)/2$ とおくと、パラメータ $(-\nu, \nu+1, 1)$ の超幾何方程式になる。$x = 1$ で正則な解は次の関数で、$P_\nu(x)$ と書く。 $P_\nu(x) = F\left(-\nu,\nu+1;1;\frac{1-x}{2}\right)$)
  - Remark (モノドロミーと剛性：特異点のまわりを一周すると、解の基底は一次変換を受けます。この変換の全体がモノドロミー群です。特異点が3つの2階方程式では、各点の局所的なデータから群全体が定まります。この性質を剛性といい、特異点が4つ以上になると失われます)

### §3.4 超幾何関数の変換公式
**内容:** クンマーの変換公式、二次変換、接続公式

- **1. オイラー変換とパフ変換**
  - Theorem 3.4-1 (パフとオイラーの変換：$c$ は非正整数でないとする。$z$ が $0$ の近くにあるとき、次が成り立つ。 $F(a,b;c;z) = (1-z)^{-a} \quad\times F\left(a,c-b;c;\frac{z}{z-1}\right) F(a,b;c;z) = (1-z)^{c-a-b} \quad\times F(c-a,c-b;c;z)$ 上をパフ変換、下をオイラー変換という)
  - Proof ($\mathrm{Re}\,c > \mathrm{Re}\,b > 0$ のとき、積分表示（Theorem 3.2-1）で $t = 1-s$ とおく。次の等式により、第1式を得る。 $1 - z(1-s) = (1-z)\left(1 - \frac{z}{z-1}\,s\right)$ 一般のパラメータでは、一致の定理による)
  - Example 3.4-1 (対数関数の確認：$a = b = 1$、$c = 2$ のとき、パフ変換の右辺は $(1-z)^{-1}F(1,1;2;w)$、$w = z/(z-1)$ である。$F(1,1;2;w) = -\log(1-w)/w$ を代入すると、左辺の $-\log(1-z)/z$ に戻る)

- **2. クンマーの24個の解**
  - Proposition 3.4-1 (クンマーの24個の解：パラメータが一般のとき、超幾何微分方程式は、$(\text{べき関数}) \times F$ の形の解の表示を24個もつ)
  - Proof (特異点 $0, 1, \infty$ を並べ替える一次分数変換は6個あり、変数は $z$、$1-z$、$1/z$、$1/(1-z)$、$z/(z-1)$、$1-1/z$ である。各変数について、Theorem 3.3-3 の構成で、$0$ に移る点と $1$ に移る点の指数をそれぞれ2通りに選べる)
  - Example 3.4-2 (無限遠の解：$a - b$ が整数でないとき、$z = \infty$ の近くの解の基底の1つは次の関数である。もう1つは $a$ と $b$ を入れ替えて得られる。 $z^{-a}\,F\left(a,\,a-c+1;\,a-b+1;\,\frac1z\right)$)

- **3. 接続公式と二次変換**
  - Theorem 3.4-2 (接続公式：$c$ は非正整数でなく、$c-a-b$ は整数でないとする。$0 < z < 1$ で次が成り立つ。 $F(a,b;c;z) = A\,F(a,b;a+b-c+1;1-z) \quad + B\,(1-z)^{c-a-b} \quad\times F(c-a,c-b;c-a-b+1;1-z)$ 係数は次の通りである。 $A = \frac{\Gamma(c)\Gamma(c-a-b)}{\Gamma(c-a)\Gamma(c-b)} B = \frac{\Gamma(c)\Gamma(a+b-c)}{\Gamma(a)\Gamma(b)}$)
  - Proof ($w = 1-z$ とおくと、方程式はパラメータ $(a, b, a+b-c+1)$ の超幾何方程式になる。Theorem 3.1-3 より右辺の2つの関数はその基底なので、係数 $A$、$B$ が存在する。$A$、$B$ は $z = 1/2$ でのロンスキアンの比で表せるから、パラメータについて有理型である)
  - Example 3.4-3 (特異点での増大：$\mathrm{Re}(c-a-b) < 0$ ならば、$z \to 1$ の主要項は $B(1-z)^{c-a-b}$ である。たとえば $a = b = 1$、$c = 3/2$ では $B = \pi/2$ となる。 $F\left(1,1;\tfrac32;z\right) \sim \frac{\pi}{2\sqrt{1-z}}$)
  - Theorem 3.4-3 (二次変換：$a+b+\tfrac12$ は非正整数でないとする。$z$ が $0$ の近くにあるとき、次が成り立つ。 $F\left(a,b;a+b+\tfrac12;4z(1-z)\right) = F\left(2a,2b;a+b+\tfrac12;z\right)$)
  - Proof ($c = a+b+\tfrac12$、$w = 4z(1-z)$、$y(z) = u(w)$（$u$ は左辺の超幾何関数）とおく。$(1-2z)^2 = 1-w$ を使って計算すると、次が成り立つ)
  - Example 3.4-4 (倍角の公式：$a = b = 1/2$、$z = \sin^2\theta$ とすると、$4z(1-z) = \sin^22\theta$ である。左辺は $F(\tfrac12,\tfrac12;\tfrac32;\sin^22\theta) = 2\theta/\sin2\theta$、右辺は $F(1,1;\tfrac32;\sin^2\theta) = \theta/(\sin\theta\cos\theta)$ で、両者は一致する)
  - Remark (算術幾何平均：二次変換は、完全楕円積分の変数を取り替えるランデン変換を含みます。ガウスは、2つの数の相加平均と相乗平均を繰り返しとる算術幾何平均が、完全楕円積分の値を与えることを発見しました。収束が非常に速いため、円周率の高精度計算にも応用されています)

### §3.5 合流型超幾何関数
**内容:** クンマー関数、不確定特異点をもつ方程式、ベッセル関数との関係

- **1. クンマー関数**
  - Definition 3.5-1 (合流型超幾何関数：$c$ は非正整数でないとする。次の整関数をクンマー関数（合流型超幾何関数）といい、$M(a;c;z)$、${}_1F_1(a;c;z)$、$\Phi(a,c;z)$ などと書く。 $M(a;c;z) = \sum_{n=0}^\infty\frac{(a)_n}{(c)_n\,n!}\,z^n$)
  - Example 3.5-1 (指数関数と誤差関数：$M(a;a;z) = e^z$、$M(1;2;z) = (e^z-1)/z$ である。また $e^{-t^2}$ を項別に積分すると次を得る。 $\int_0^xe^{-t^2}dt = x\,M\left(\tfrac12;\tfrac32;-x^2\right)$)
  - Theorem 3.5-1 (合流と微分方程式：$\displaystyle M(a;c;z) = \displaystyle\lim_{b\to\infty}F(a,b;c;z/b)$ が広義一様に成り立つ。また $y = M(a;c;z)$ は次のクンマーの微分方程式を満たす。 $z\,y'' + (c-z)\,y' - a\,y = 0$ $0$ は確定特異点だが、$\infty$ は確定特異点でない)
  - Proof ($F(a,b;c;z/b)$ の第 $n$ 項は、$M$ の第 $n$ 項に $(b)_n/b^n$ を掛けたもので、この因子は $b \to \infty$ で $1$ に近づく)

- **2. 積分表示と漸近挙動**
  - Theorem 3.5-2 (積分表示とクンマー変換：(1) $\mathrm{Re}\,c > \mathrm{Re}\,a > 0$ のとき、次が成り立つ。 $M(a;c;z) = \frac{\Gamma(c)}{\Gamma(a)\Gamma(c-a)} \quad\times\int_0^1e^{zt}t^{a-1}(1-t)^{c-a-1}dt$ (2) $c$ が非正整数でなければ、次のクンマー変換が成り立つ。 $M(a;c;z) = e^z\,M(c-a;c;-z)$)
  - Proof ((1) $e^{zt}$ を展開して項別に積分し、Theorem 3.2-1 の証明と同じベータ関数の計算を行う。(2) まず (1) の条件のもとで、積分で $t = 1-s$ とおくと $e^{z(1-s)} = e^ze^{-zs}$ より右辺を得る。一般のパラメータでは一致の定理による)
  - Proposition 3.5-1 (大きな引数での挙動：実数 $c > a > 0$ に対し、$x \to +\infty$ で次が成り立つ。 $M(a;c;x) \sim \frac{\Gamma(c)}{\Gamma(a)}\,e^x\,x^{a-c}$)
  - Proof (積分表示で $s = 1-t$ とおくと $M(a;c;x) = \frac{\Gamma(c)\,e^x}{\Gamma(a)\Gamma(c-a)} \quad\times\int_0^1e^{-xs}s^{c-a-1}(1-s)^{a-1}ds$ である)

- **3. ベッセル関数との関係**
  - Theorem 3.5-3 (ベッセル関数のクンマー関数表示：$2\nu+1$ が非正整数でないとき、次が成り立つ。 $J_\nu(z) = \frac{(z/2)^\nu e^{-iz}}{\Gamma(\nu+1)} \quad\times M\left(\nu+\tfrac12;2\nu+1;2iz\right)$)
  - Proof ($a = \nu+\tfrac12$、$u(x) = e^{-x/2}M(a;2a;x)$ とおく。クンマーの方程式に代入すると、次の方程式になる。 $x\,u'' + 2a\,u' - \frac x4\,u = 0$ $u(0) = 1$ の整関数解は一意で、係数を比べると次を得る)
  - Example 3.5-2 (多項式になる場合：$a = -n$ のとき $M(-n;c;x)$ は $n$ 次多項式である。たとえば $M(-1;c;x) = 1 - x/c$ となる。$c = \alpha+1$ のとき、定数倍をとったものが第4章のラゲール多項式である)
  - Remark (水素原子の波動関数：水素原子のシュレーディンガー方程式を球座標で変数分離すると、動径方向の方程式はクンマーの方程式に帰着します。解が遠方で増大しないためには級数が多項式で切れる必要があり、この条件からエネルギー準位が離散的になります)

---

## Chapter 4: 直交多項式
**テーマ:** 直交多項式の一般論と、古典直交多項式の定義・性質、球面調和関数

### §4.1 直交多項式の一般論
**内容:** 重み関数に関する直交性、三項間漸化式、ファヴァールの定理

- **1. 直交多項式**
  - Definition 4.1-1 (直交多項式系：$I = (a,b)$ を区間、$w$ を $I$ 上の正の関数で、すべての $n$ について $\displaystyle \int_I|x|^nw\,dx < \infty$ とする。$w$ を重み関数といい、内積を次で定める。 $\langle f, g\rangle = \int_If(x)\,g(x)\,w(x)\,dx$ 各 $p_n$ が $n$ 次の多項式で、$m \ne n$ なら $\langle p_m, p_n\rangle = 0$ である列 $\{p_n\}$ を直交多項式系という。$h_n = \langle p_n, p_n\rangle$ とおく。最高次の係数が $1$ の多項式をモニックという)
  - Example 4.1-1 (区間 $(-1,1)$、重み $1$：$1, x, x^2$ を順に直交化すると、モニックな直交多項式 $1$、$x$、$x^2 - 1/3$ が得られる。これは定数倍を除いてルジャンドル多項式である)
  - Theorem 4.1-1 (存在と一意性：各重み関数に対し、モニックな直交多項式系はただ1つ存在する。$p_n$ は、$n$ 次未満のすべての多項式と直交する)
  - Proof (グラム・シュミットの直交化により、$\displaystyle p_n = x^n - \sum_{k<n}\bigl(\langle x^n, p_k\rangle/h_k\bigr)p_k$ と帰納的に定めれば存在する。$h_k > 0$ は $w > 0$ による)

- **2. 三項間漸化式**
  - Theorem 4.1-2 (三項間漸化式：モニックな直交多項式は、$p_{-1} = 0$、$p_0 = 1$ として次を満たす。 $p_{n+1} = (x-\alpha_n)\,p_n - \beta_n\,p_{n-1}$ ここで係数は次の通りである。$\beta_n$ の式は $n \ge 1$ のもので、$\beta_n > 0$ となる。 $\alpha_n = \langle xp_n, p_n\rangle/h_n \beta_n = h_n/h_{n-1}$)
  - Proof ($xp_n - p_{n+1}$ は高々 $n$ 次なので、$\displaystyle \sum_{k\le n}c_kp_k$ と書ける。内積をとると $c_k = \langle xp_n, p_k\rangle/h_k = \langle p_n, xp_k\rangle/h_k$ となる)
  - Theorem 4.1-3 (クリストッフェル＝ダルブーの公式：$x \ne y$ のとき、次が成り立つ。 $\sum_{k=0}^n\frac{p_k(x)\,p_k(y)}{h_k} = \frac{p_{n+1}(x)p_n(y) - p_n(x)p_{n+1}(y)}{h_n\,(x-y)}$)
  - Proof ($D_k = p_{k+1}(x)p_k(y) - p_k(x)p_{k+1}(y)$ とおく。漸化式を代入すると $D_k = (x-y)p_k(x)p_k(y) + \beta_kD_{k-1}$ である)

- **3. ファヴァールの定理**
  - Theorem 4.1-4 (ファヴァールの定理：実数列 $\{\alpha_n\}$ と正の数列 $\{\beta_n\}$ に対し、$\{p_n\}$ を Theorem 4.1-2 の漸化式で定める。 (1) 多項式の空間の線形汎関数 $L$ で、$L(1) = 1$、$m \ne n$ なら $L(p_mp_n) = 0$、$L(p_n^2) = \beta_1\cdots\beta_n$ となるものがある。 (2) $\mathbb{R}$ 上の確率測度 $\mu$ で、すべての多項式 $f$ について $L(f) = \int f\,d\mu$ となるものがある)
  - Proof ((1) $\{p_n\}$ は多項式の基底なので、$L(1) = 1$、$L(p_n) = 0$（$n \ge 1$）で $L$ が定まる)
  - Example 4.1-2 (チェビシェフ型の係数：$\alpha_n = 0$、$\beta_1 = 1/2$、$\beta_n = 1/4$（$n \ge 2$）とすると、$p_n = 2^{1-n}T_n$（$n \ge 1$）となる。ここで $T_n(\cos\theta) = \cos n\theta$ である。測度は $dx/(\pi\sqrt{1-x^2})$ である)
  - Remark (ヤコビ行列とスペクトル：漸化式は、直交多項式を基底にとると、$x$ を掛ける作用素が三重対角行列になることを意味します。この行列をヤコビ行列といいます。直交測度はヤコビ行列のスペクトル測度にあたり、直交多項式の理論は自己共役作用素のスペクトル理論の最も具体的なモデルになっています)

### §4.2 古典直交多項式
**内容:** ルジャンドル・チェビシェフ・エルミート・ラゲール多項式の定義と母関数

- **1. 母関数による定義**
  - Definition 4.2-1 (母関数による定義：次の左辺を母関数という。展開の係数として、ルジャンドル多項式 $P_n$、エルミート多項式 $H_n$、ラゲール多項式 $L_n^{\alpha}$（$\alpha > -1$、陪ラゲール多項式ともいう）を定める。$\alpha = 0$ のときは $L_n$ と書く。 $\frac{1}{\sqrt{1-2xt+t^2}} = \sum_{n=0}^\infty P_n(x)\,t^n e^{2xt-t^2} = \sum_{n=0}^\infty H_n(x)\,\frac{t^n}{n!} \frac{e^{-xt/(1-t)}}{(1-t)^{\alpha+1}} = \sum_{n=0}^\infty L_n^{\alpha}(x)\,t^n$)
  - Example 4.2-1 (低い次数：展開すると $P_0 = 1$、$P_1 = x$、$P_2 = (3x^2-1)/2$ である。また $H_1 = 2x$、$H_2 = 4x^2-2$、$L_1^{\alpha} = \alpha+1-x$ となる。$P_n$、$H_n$、$L_n^{\alpha}$ はいずれも $n$ 次で、後の2つの最高次の係数は $2^n$、$(-1)^n/n!$ である)
  - Definition 4.2-2 (チェビシェフ多項式：次の条件で定まる多項式を、それぞれ第1種チェビシェフ多項式 $T_n$、第2種チェビシェフ多項式 $U_n$ という。 $T_n(\cos\theta) = \cos n\theta U_n(\cos\theta) = \frac{\sin(n+1)\theta}{\sin\theta}$)
  - Example 4.2-2 (倍角の公式：$T_2 = 2x^2-1$、$T_3 = 4x^3-3x$、$U_1 = 2x$ である。加法定理から $T_{n+1} = 2xT_n - T_{n-1}$ が成り立つ)

- **2. 直交性とノルム**
  - Theorem 4.2-1 (直交性とノルム：次の4つの列は、それぞれの区間と重みに関する直交多項式系である。ノルムの2乗は右の値になる。 (1) $P_n$：$(-1,1)$、重み $1$、$\;2/(2n+1)$ (2) $T_n$：$(-1,1)$、重み $(1-x^2)^{-1/2}$、$\;\pi/2$（$n = 0$ では $\pi$） (3) $H_n$：$\mathbb{R}$、重み $e^{-x^2}$、$\;\sqrt{\pi}\,2^nn!$ (4) $L_n^{\alpha}$：$(0,\infty)$、重み $x^{\alpha}e^{-x}$、$\;\Gamma(n+\alpha+1)/n!$)
  - Proof ((2) は $x = \cos\theta$ とおくと $\displaystyle \int_0^\pi\cos m\theta\cos n\theta\,d\theta$ になる。他は、母関数 $G(x,s)$ と $G(x,t)$ の積を積分する)
  - Example 4.2-3 (ノルムの確認：$H_1 = 2x$ のノルムの2乗は $4\int x^2e^{-x^2}dx = 2\sqrt{\pi}$ で、公式の $\sqrt{\pi}\cdot2\cdot1!$ と一致する)

- **3. 漸化式**
  - Proposition 4.2-1 (漸化式：$n \ge 0$ で次が成り立つ。ただし添字が $-1$ の項は $0$ とする。 $(n+1)P_{n+1} = (2n+1)\,x\,P_n - n\,P_{n-1} H_{n+1} = 2x\,H_n - 2n\,H_{n-1} (n+1)L_{n+1}^{\alpha} = (2n+1+\alpha-x)\,L_n^{\alpha} \quad - (n+\alpha)\,L_{n-1}^{\alpha}$)
  - Proof (各母関数 $G$ は、順に次の方程式を満たす。 $(1-2xt+t^2)\,\partial_tG = (x-t)\,G \partial_tG = (2x-2t)\,G (1-t)^2\,\partial_tG = \bigl((\alpha+1)(1-t)-x\bigr)G$ 両辺の $t^n$ の係数を比べる)
  - Remark (チェビシェフ多項式の最小性：モニックな $n$ 次多項式の中で、区間 $[-1,1]$ での絶対値の最大値が最も小さいのは $2^{1-n}T_n$ です。このため、多項式補間の分点にチェビシェフ多項式の零点を使うと、等間隔の分点で起こる端での激しい振動（ルンゲ現象）を避けられます)

### §4.3 ロドリゲスの公式と微分方程式
**内容:** 古典直交多項式に共通する微分方程式と明示公式

- **1. 古典的な重み**
  - Definition 4.3-1 (古典的な重み：重み関数 $w$ が、高々2次の多項式 $\sigma$ と1次の多項式 $\tau$ により次のピアソンの方程式を満たすとする。 $(\sigma w)' = \tau\,w$ さらに区間の両端で、すべての $k \ge 0$ について $x^k\sigma w \to 0$ であるとき、$w$ を古典的な重みという)
  - Example 4.3-1 (3つの型：次の組は条件を満たす。ルジャンドル型は $w = 1$、$\sigma = 1-x^2$、$\tau = -2x$ である。エルミート型は $w = e^{-x^2}$、$\sigma = 1$、$\tau = -2x$ である。ラゲール型は $w = x^{\alpha}e^{-x}$、$\sigma = x$、$\tau = \alpha+1-x$ である)

- **2. 微分方程式**
  - Theorem 4.3-1 (直交多項式の微分方程式：古典的な重みに関する $n$ 次直交多項式 $p_n$ は、次の方程式を満たす。 $\sigma\,p_n'' + \tau\,p_n' + \lambda_n\,p_n = 0$ 固有値は次の通りである。 $\lambda_n = -n\tau' - \frac{n(n-1)}{2}\,\sigma''$)
  - Proof ($\mathcal{L}y = \sigma y'' + \tau y'$ とおくと、ピアソンの方程式より $\mathcal{L}y = (\sigma wy')'/w$ である)
  - Example 4.3-2 (具体的な方程式：$P_n$ は $(1-x^2)y'' - 2xy' + n(n+1)y = 0$、$H_n$ は $y'' - 2xy' + 2ny = 0$、$L_n^{\alpha}$ は $xy'' + (\alpha+1-x)y' + ny = 0$ を満たす。同様に $T_n$ は $(1-x^2)y'' - xy' + n^2y = 0$ を満たす)

- **3. ロドリゲスの公式**
  - Theorem 4.3-2 (ロドリゲス型の公式：$w$ を古典的な重みとする。次の関数は高々 $n$ 次の多項式で、$n$ 次未満のすべての多項式と直交する。 $q_n = \frac{1}{w}\,\frac{d^n}{dx^n}\bigl(w\,\sigma^n\bigr)$)
  - Proof ($0 \le k \le n$ で $(w\sigma^n)^{(k)} = w\sigma^{n-k}r_k$（$r_k$ は高々 $k$ 次の多項式）となることを帰納法で示す)
  - Corollary 4.3-1 (ロドリゲスの公式：次が成り立つ。 $P_n(x) = \frac{1}{2^nn!}\,\frac{d^n}{dx^n}(x^2-1)^n H_n(x) = (-1)^n\,e^{x^2}\,\frac{d^n}{dx^n}e^{-x^2} L_n^{\alpha}(x) = \frac{x^{-\alpha}e^x}{n!}\, \frac{d^n}{dx^n}\bigl(x^{n+\alpha}e^{-x}\bigr)$)
  - Proof (Theorem 4.3-2 と直交多項式の一意性（Theorem 4.1-1）より、両辺は定数倍を除いて一致する。第1式は $x = 1$ の値を比べる。右辺は $1$ で、母関数から $P_n(1) = 1$ である。第2、第3式は最高次の係数 $2^n$、$(-1)^n/n!$ が一致する)
  - Example 4.3-3 (2次の場合：$(x^2-1)^2$ を2回微分すると $12x^2-4$ である。$2^2\cdot2! = 8$ で割ると $P_2 = (3x^2-1)/2$ を得る)
  - Proposition 4.3-1 (ラゲール多項式とクンマー関数：ラゲール多項式は、合流型超幾何関数で次のように表せる。 $L_n^{\alpha}(x) = \frac{(\alpha+1)_n}{n!}\,M(-n;\alpha+1;x)$)
  - Proof ($L_n^{\alpha}$ の微分方程式は、$a = -n$、$c = \alpha+1$ のクンマーの方程式である。この方程式の多項式解は、係数の漸化式から定数倍を除いて一意である。$x = 0$ の値は、母関数より $L_n^{\alpha}(0) = (\alpha+1)_n/n!$ である)
  - Remark (ボホナーの定理：$\sigma y'' + \tau y' + \lambda y = 0$ の形の方程式が、すべての次数の多項式解をもつ直交系を与える場合は、変数の一次変換を除いて分類できます。正の重みをもつものは、ヤコビ、ラゲール、エルミートの3系統に限られます)

### §4.4 零点とガウス型求積公式
**内容:** 零点の実単純性、ガウス型求積公式の構成と誤差

- **1. 零点の分布**
  - Theorem 4.4-1 (零点の位置：直交多項式 $p_n$ の零点は $n$ 個すべて実数の単根で、区間 $I$ の内部にある)
  - Proof ($p_n$ が $I$ 内で符号を変える点を $x_1, \dots, x_k$ とする。$k < n$ ならば、$\displaystyle q = \prod(x-x_j)$ は $n$ 次未満で、$p_nq$ は $I$ で符号を変えず、恒等的に $0$ でもない)
  - Theorem 4.4-2 (零点の交錯：$p_{n+1}$ の隣り合う2つの零点の間には、$p_n$ の零点がちょうど1つある)
  - Proof (クリストッフェル＝ダルブーの公式で $y \to x$ とすると $\sum_{k=0}^n\frac{p_k(x)^2}{h_k} = \frac{p_{n+1}'p_n - p_n'p_{n+1}}{h_n} > 0$ である。よって $p_{n+1}$ の零点では $p_{n+1}'p_n > 0$ となる)
  - Example 4.4-1 (ルジャンドル多項式：$P_2$ の零点は $\pm1/\sqrt{3}$、$P_3$ の零点は $0$ と $\pm\sqrt{3/5}$ である。$-0.775 < -0.577 < 0 < 0.577 < 0.775$ と交互に並ぶ)

- **2. ガウス型求積公式**
  - Theorem 4.4-3 (ガウス型求積公式：$x_1, \dots, x_n$ を $p_n$ の零点とする。次の多項式をラグランジュ補間の基本多項式という。$\ell_j(x_k) = \delta_{jk}$ である。 $\ell_j(x) = \prod_{k\ne j}\frac{x-x_k}{x_j-x_k}$ $\displaystyle \lambda_j = \int_I\ell_jw\,dx$ とおく。$2n-1$ 次以下の多項式 $f$ について、次が成り立つ。 $\int_If\,w\,dx = \sum_{j=1}^n\lambda_j\,f(x_j)$ さらに重み $\lambda_j$ は正で、次の式で表せる。 $\lambda_j = \frac{h_{n-1}}{p_n'(x_j)\,p_{n-1}(x_j)}$)
  - Proof ($f = qp_n + r$（$q$、$r$ は $n-1$ 次以下）と割り算する。直交性より $\int fw = \int rw$ である。$r$ は $n$ 点での値の補間で正確に表せるので $\displaystyle \int rw = \sum\lambda_jr(x_j)$、また $r(x_j) = f(x_j)$ である)
  - Example 4.4-2 (2点のガウス＝ルジャンドル公式：$n = 2$ のとき分点は $\pm1/\sqrt{3}$、重みはともに $1$ である。3次以下の多項式について、次の式は正確である。 $\int_{-1}^1f\,dx = f\left(-\tfrac{1}{\sqrt{3}}\right) + f\left(\tfrac{1}{\sqrt{3}}\right)$)
  - Lemma 4.4-1 (エルミート補間：$x_1, \dots, x_n$ を $[a,b]$ の相異なる点、$f \in C^{2n}[a,b]$、$\displaystyle \pi(x) = \prod(x-x_j)$ とする。各点で $H(x_j) = f(x_j)$、$H'(x_j) = f'(x_j)$ となる $2n-1$ 次以下の多項式 $H$ が存在する（エルミート補間）。各 $x \in [a,b]$ に対し、ある $\eta \in [a,b]$ で次が成り立つ。 $f(x) - H(x) = \frac{f^{(2n)}(\eta)}{(2n)!}\,\pi(x)^2$)
  - Proof (次の多項式が条件を満たすことは、$\ell_j(x_k) = \delta_{jk}$ を使って確かめられる)
  - Theorem 4.4-4 (誤差の公式：$I$ は有界で、$f$ は閉区間上 $C^{2n}$ 級とする。$p_n$ をモニックにとると、ある点 $\xi$ で次が成り立つ。 $\int_If\,w\,dx - \sum_{j=1}^n\lambda_j\,f(x_j) = \frac{f^{(2n)}(\xi)}{(2n)!}\,h_n$)
  - Proof (分点に関する $f$ のエルミート補間を $H$ とする。$p_n$ はモニックなので、Lemma 4.4-1 の $\pi$ は $p_n$ である。求積公式は $H$ に正確なので、左辺は $\int(f-H)w$ に等しい。$p_n^2w \ge 0$ だから、積分の平均値の定理（中間値の定理）により結論を得る)
  - Example 4.4-3 (誤差の大きさ：$n = 2$、重み $1$ では $\displaystyle h_2 = \int_{-1}^1(x^2-1/3)^2dx = 8/45$ なので、誤差は $f^{(4)}(\xi)/135$ である。$f = x^4$ では、積分 $2/5$ と近似値 $2/9$ の差 $8/45$ と一致する)
  - Corollary 4.4-1 (求積公式の収束：$I$ が有界で $f$ が閉区間上連続ならば、$n$ 点のガウス型求積公式の値は、$n \to \infty$ で $\displaystyle \int_If\,w\,dx$ に収束する)
  - Proof ($\varepsilon > 0$ に対し、ワイエルシュトラスの近似定理により、$|f-q| < \varepsilon$ となる多項式 $q$ をとる。$2n-1$ が $q$ の次数以上なら、$q$ には公式が正確である。重みは正で和が $\int w$ なので、誤差は $2\varepsilon\int w$ 以下である)
  - Remark (なぜ精度が高いのか：分点と重みを合わせると自由度は $2n$ 個です。ガウスの公式は、そのすべてを使って $2n$ 次元の空間（$2n-1$ 次以下の多項式）を正確に積分します。分点を等間隔に固定する公式では、正確に積分できる次数はおよそ半分にとどまります)

### §4.5 直交多項式による展開
**内容:** 完全性、フーリエ＝ルジャンドル展開の収束

- **1. 完全性**
  - Definition 4.5-1 (直交多項式展開：$\displaystyle \int_I|f|^2w\,dx < \infty$ となる関数の空間を $L^2_w$ と書く。$f \in L^2_w$ に対し $c_n = \langle f, p_n\rangle/h_n$ とおき、$\displaystyle \sum c_np_n$ を $f$ の直交多項式展開（一般フーリエ級数）という。部分和を $\displaystyle S_Nf = \sum_{n\le N}c_np_n$ と書く。すべての $f \in L^2_w$ で $S_Nf$ が $f$ に $L^2_w$ 収束するとき、系は完全であるという)
  - Example 4.5-1 (多項式の展開：$x^2$ のルジャンドル展開は有限和で、$x^2 = \tfrac13P_0 + \tfrac23P_2$ である)
  - Theorem 4.5-1 (有界区間での完全性：$I$ が有界ならば、直交多項式系は完全である。また次のパーセヴァルの等式が成り立つ。 $\int_I|f|^2w\,dx = \sum_{n=0}^\infty|c_n|^2\,h_n$)
  - Proof (まず、連続関数が $L^2_w$ で稠密なことを示す。有界な関数は $L^2_w$ で稠密である。$|g| \le M$ の関数 $g$ には、測度論の連続関数の稠密性により、$|g_k| \le M$ でほとんど至るところ $g$ に収束する連続関数の列がとれる)
  - Theorem 4.5-2 (エルミート系とラゲール系の完全性：エルミート多項式系は $L^2(\mathbb{R}, e^{-x^2}dx)$ で完全である。ラゲール多項式系は $L^2((0,\infty), x^{\alpha}e^{-x}dx)$ で完全である)
  - Proof (すべての多項式と直交する $f$ が $0$ であることを示せばよい。エルミートの場合、次の関数を考える。 $\Phi(z) = \int_{-\infty}^\infty f(x)\,e^{-x^2}e^{-izx}dx$ コーシー・シュワルツの不等式より積分は広義一様に絶対収束し、$\Phi$ は整関数である)
  - Example 4.5-2 (指数関数の展開：母関数で $t = a/2$ とおくと、$e^{ax}$ のエルミート展開が得られる。 $e^{ax} = e^{a^2/4} \sum_{n=0}^\infty\frac{a^n}{2^n\,n!}\,H_n(x)$)

- **2. 各点収束**
  - Lemma 4.5-1 (ラプラスの積分表示と評価：$-1 < x < 1$ で次が成り立つ。 $P_n(x) = \frac1\pi\int_0^\pi \bigl(x + i\sqrt{1-x^2}\cos\varphi\bigr)^n d\varphi$ さらに $n \ge 1$ で次の評価が成り立つ。 $|P_n(x)| \le \sqrt{\frac{\pi}{2n\,(1-x^2)}}$)
  - Proof (右辺に $t^n$ を掛けて加えると、$\displaystyle \int_0^\pi d\varphi/(a - ib\cos\varphi) = \pi/\sqrt{a^2+b^2}$（$a = 1-tx$、$b = t\sqrt{1-x^2}$）より母関数 $(1-2xt+t^2)^{-1/2}$ になる)
  - Theorem 4.5-3 (フーリエ＝ルジャンドル級数の各点収束：$f \in L^2(-1,1)$、$-1 < x < 1$ とする。$g(y) = (f(y)-f(x))/(y-x)$ が $L^2(-1,1)$ に属するならば、次が成り立つ。 $\lim_{N\to\infty}S_Nf(x) = f(x)$)
  - Proof (クリストッフェル＝ダルブーの公式をルジャンドル多項式で書くと、核は $K_N = \sum_{n=0}^N\frac{2n+1}{2}P_n(x)P_n(y) = \frac{N+1}{2}\cdot \frac{D_N(x,y)}{x-y}$ である)
  - Example 4.5-3 (階段関数：$f$ を $(0,1)$ で $1$、$(-1,0)$ で $0$ とする。$x \ne 0$ では定理の条件が満たされ、次の級数は $f(x)$ に収束する。 $f(x) = \frac12 + \frac34P_1(x) - \frac{7}{16}P_3(x) + \cdots$)
  - Remark (ギブス現象：階段関数の不連続点の近くでは、部分和は跳びの幅を一定の割合だけ行き過ぎます。この振る舞いはフーリエ級数と同じで、ギブス現象と呼ばれます。滑らかな関数では逆に、係数が速く減少し、少ない項で高い精度が得られます)

### §4.6 陪ルジャンドル関数と球面調和関数
**内容:** 球面上のラプラシアンの固有関数、直交性と加法定理

- **1. 陪ルジャンドル関数**
  - Definition 4.6-1 (陪ルジャンドル関数：$0 \le m \le n$ に対し、次の関数を陪ルジャンドル関数（ルジャンドル陪関数）という。文献によっては符号 $(-1)^m$ を付けて定義する。 $P_n^m(x) = (1-x^2)^{m/2}\,\frac{d^m}{dx^m}P_n(x)$)
  - Example 4.6-1 (低い次数：$P_n^0 = P_n$ であり、$P_1^1 = \sqrt{1-x^2}$、$P_2^1 = 3x\sqrt{1-x^2}$、$P_2^2 = 3(1-x^2)$ となる)
  - Proposition 4.6-1 (方程式と直交性：$y = P_n^m$ は次の陪ルジャンドル方程式を満たす。 $\bigl((1-x^2)y'\bigr)' + \left(n(n+1) - \frac{m^2}{1-x^2}\right)y = 0$ また同じ $m$ について、次の直交関係が成り立つ。 $\int_{-1}^1P_n^mP_k^m\,dx = \frac{2}{2n+1}\,\frac{(n+m)!}{(n-m)!}\,\delta_{nk}$)
  - Proof (ルジャンドルの方程式を $m$ 回微分すると、$u = P_n^{(m)}$ は $(1-x^2)u'' - 2(m+1)x\,u' + (n-m)(n+m+1)\,u = 0$ を満たす。$y = (1-x^2)^{m/2}u$ を代入すれば陪方程式を得る)

- **2. 球面調和関数**
  - Definition 4.6-2 (球面調和関数：$-n \le m \le n$ に対し、次の関数を $n$ 次の球面調和関数という。 $Y_n^m(\theta,\varphi) = N_{nm}\,P_n^{|m|}(\cos\theta)\,e^{im\varphi}$ 定数は次のようにとる。 $N_{nm} = \sqrt{\frac{(2n+1)\,(n-|m|)!}{4\pi\,(n+|m|)!}}$)
  - Example 4.6-2 (0次と1次：$Y_0^0 = 1/\sqrt{4\pi}$、$Y_1^0 = \sqrt{3/(4\pi)}\cos\theta$、$Y_1^{\pm1} = \sqrt{3/(8\pi)}\sin\theta\,e^{\pm i\varphi}$ である。単位ベクトルの座標 $x, y, z$ の一次式になっている)
  - Lemma 4.6-1 (球座標のラプラシアン：球座標 $(r,\theta,\varphi)$ で、次が成り立つ。$\Delta_S$ を球面ラプラシアンという。 $\Delta = \partial_r^2 + \frac2r\,\partial_r + \frac{1}{r^2}\,\Delta_S$ $\Delta_S = \frac{1}{\sin\theta}\,\partial_\theta(\sin\theta\,\partial_\theta) + \frac{1}{\sin^2\theta}\,\partial_\varphi^2$)
  - Proof (平面の極座標のラプラシアン（微分積分学）を2回使う)
  - Theorem 4.6-1 (直交性と固有関数性：$\{Y_n^m\}$ は $L^2(S^2)$ の正規直交系である。球面ラプラシアン $\Delta_S$ について $\Delta_SY_n^m = -n(n+1)Y_n^m$ が成り立ち、$r^nY_n^m$ は $n$ 次の斉次調和多項式である)
  - Proof (経度の積分は $2\pi\delta_{mm'}$ で、残りは $x = \cos\theta$ とおくと Proposition 4.6-1 に帰着する。固有値の式は、Lemma 4.6-1 の $\Delta_S$ で見れば陪ルジャンドル方程式そのものである)
  - Theorem 4.6-2 (完全性：$n$ 次の斉次調和多項式を球面に制限した空間 $\mathcal{H}_n$ の次元は $2n+1$ で、$\{Y_n^m\}_{|m|\le n}$ はその基底である。さらに全体 $\{Y_n^m\}$ は $L^2(S^2)$ の完全正規直交系である)
  - Proof (3変数の $n$ 次斉次多項式の空間 $\mathcal{P}_n$ に、$\langle p, q\rangle = p(\partial)\bar q$ で内積を入れる)

- **3. 加法定理**
  - Theorem 4.6-3 (加法定理：単位ベクトル $\xi$、$\eta$ に対し、次が成り立つ。 $P_n(\xi\cdot\eta) = \frac{4\pi}{2n+1}\sum_{m=-n}^n Y_n^m(\xi)\,\overline{Y_n^m(\eta)}$)
  - Proof (和の部分を $K(\xi,\eta)$ とする。$K$ は、任意の $f \in \mathcal{H}_n$ に対して $\displaystyle f(\xi) = \int_{S^2}K(\xi,\eta)f(\eta)\,d\sigma(\eta)$ を満たす（このような核を再生核という）)
  - Example 4.6-3 (球面三角法の余弦定理：$n = 1$ では、2点の球面座標を $(\theta,\varphi)$、$(\theta',\varphi')$、中心角を $\gamma$ とすると、次の式になる。 $\cos\gamma = \cos\theta\cos\theta' \quad + \sin\theta\sin\theta'\cos(\varphi-\varphi')$)
  - Remark (多重極展開：母関数と加法定理を組み合わせると、点電荷のポテンシャル $1/|x-y|$ を、観測点の座標と電荷の座標に分離した級数で表せます。分布した電荷のポテンシャルは、全電荷、双極子、四重極と順に並ぶ項の和になります)

---

## Chapter 5: ベッセル関数と円柱関数
**テーマ:** ベッセル関数の性質と、円柱・球領域の境界値問題への応用

### §5.1 ベッセル関数の定義と母関数
**内容:** ベッセルの微分方程式、第1種ベッセル関数の級数表示と母関数

- **1. ベッセルの方程式**
  - Definition 5.1-1 (ベッセル関数：次の方程式を、次数 $\nu$ のベッセルの微分方程式という。 $z^2y'' + zy' + (z^2-\nu^2)\,y = 0$ 次の関数を第1種ベッセル関数といい、$J_\nu$ と書く。$1/\Gamma$ は非正整数で $0$ と解釈する。ベッセル関数と、その仲間の関数をまとめて円柱関数という。 $J_\nu(z) = \sum_{m=0}^\infty \frac{(-1)^m}{m!\,\Gamma(m+\nu+1)} \left(\frac z2\right)^{2m+\nu}$)
  - Example 5.1-1 (0次と1次：最初の数項は次のようになる。$J_0$ は偶関数、$J_1$ は奇関数である。 $J_0(z) = 1 - \frac{z^2}{4} + \frac{z^4}{64} - \cdots J_1(z) = \frac z2 - \frac{z^3}{16} + \frac{z^5}{384} - \cdots$)
  - Theorem 5.1-1 (方程式を満たすこと：$J_\nu$ はベッセルの微分方程式を満たす)
  - Proof (係数を $c_m$ とすると $c_m/c_{m-1} = -1/(4m(m+\nu))$ で、級数 $\displaystyle \sum c_mz^{2m}$ は整関数である)
  - Theorem 5.1-2 (独立性：$J_\nu$ と $J_{-\nu}$ のロンスキアンは次の通りである。よって $\nu$ が整数でなければ、2つは解の基底になる。 $W(J_\nu, J_{-\nu}) = -\frac{2\sin\nu\pi}{\pi z}$ 整数 $n$ に対しては、次が成り立つ。 $J_{-n} = (-1)^nJ_n$)
  - Proof (アーベルの公式より $W = C/z$ である。$\nu$ が整数でないとき、先頭の項 $(z/2)^{\pm\nu}/\Gamma(1\pm\nu)$ から $C = -2\nu/(\Gamma(1+\nu)\Gamma(1-\nu))$ となる。相反公式（Theorem 1.4-1）で整理すればよい)

- **2. 母関数**
  - Theorem 5.1-3 (母関数：$t \ne 0$ のとき、次が成り立つ。 $\exp\left(\frac z2\left(t - \frac1t\right)\right) = \sum_{n=-\infty}^\infty J_n(z)\,t^n$)
  - Proof (左辺は $e^{zt/2}$ と $e^{-z/(2t)}$ の積で、2つの展開は絶対収束するから、積を並べ替えてよい。$n \ge 0$ の $t^n$ の係数は、第1の因子の $n+m$ 次と第2の因子の $m$ 次の項を集めたもので、$J_n$ の級数になる)
  - Corollary 5.1-1 (ヤコビ＝アンガー展開：実数 $\theta$ に対し、次が成り立つ。 $e^{iz\sin\theta} = \sum_{n=-\infty}^\infty J_n(z)\,e^{in\theta}$)
  - Proof (母関数で $t = e^{i\theta}$ とすると、$(t - 1/t)/2 = i\sin\theta$ である)
  - Example 5.1-2 (実部と虚部：$J_{-n} = (-1)^nJ_n$ を使って実部と虚部に分けると、次を得る。第1式で $\theta = 0$ とすると $\displaystyle 1 = J_0 + 2\sum_{k\ge1}J_{2k}$ となる。 $\cos(z\sin\theta) = J_0 + 2\sum_{k=1}^\infty J_{2k}\cos 2k\theta \sin(z\sin\theta) = 2\sum_{k=0}^\infty J_{2k+1}\sin(2k+1)\theta$)
  - Remark (周波数変調：信号 $\cos(\omega t + z\sin\mu t)$ は、FM 放送などで使う周波数変調の波です。ヤコビ＝アンガー展開により、この波は周波数 $\omega + n\mu$ の成分の和に分解でき、各成分の振幅は $J_n(z)$ になります)

### §5.2 漸化式と積分表示
**内容:** 漸化式、ベッセルの積分公式、半整数次数と球ベッセル関数

- **1. 漸化式**
  - Theorem 5.2-1 (微分の公式：次が成り立つ。 $\bigl(z^\nu J_\nu\bigr)' = z^\nu J_{\nu-1} \bigl(z^{-\nu}J_\nu\bigr)' = -z^{-\nu}J_{\nu+1}$)
  - Proof (級数を項別に微分する。第1式では $2m+2\nu = 2(m+\nu)$ と $\Gamma(m+\nu+1) = (m+\nu)\Gamma(m+\nu)$ を使う。第2式では $m = 0$ の定数項が消え、$m = k+1$ と置き換える)
  - Corollary 5.2-1 (漸化式：次が成り立つ。 $J_{\nu-1} + J_{\nu+1} = \frac{2\nu}{z}\,J_\nu J_{\nu-1} - J_{\nu+1} = 2\,J_\nu'$)
  - Proof (Theorem 5.2-1 の左辺を展開すると $J_\nu' + (\nu/z)J_\nu = J_{\nu-1}$、$J_\nu' - (\nu/z)J_\nu = -J_{\nu+1}$ である。差と和をとればよい)
  - Example 5.2-1 (低い次数：$\nu = 0$ の第2式から $J_0' = -J_1$ である。第1式から $J_2 = (2/z)J_1 - J_0$ となる)

- **2. 積分表示**
  - Theorem 5.2-2 (ベッセルの積分とポアソンの積分：(1) 整数 $n$ に対し、次が成り立つ。 $J_n(z) = \frac1\pi\int_0^\pi\cos(n\theta - z\sin\theta)\,d\theta$ (2) $\mathrm{Re}\,\nu > -1/2$ のとき、次が成り立つ。 $J_\nu(z) = \frac{(z/2)^\nu}{\sqrt{\pi}\,\Gamma(\nu+\frac12)} \quad\times\int_{-1}^1(1-t^2)^{\nu-1/2}\cos zt\,dt$)
  - Proof ((1) Corollary 5.1-1 のフーリエ係数をとると $\displaystyle J_n = \frac{1}{2\pi}\int_{-\pi}^\pi e^{i(z\sin\theta - n\theta)}d\theta$ である。指数の偶奇を考えると虚部の寄与は消える。(2) $\cos zt$ を展開して項別に積分する)
  - Example 5.2-2 (有界性：(1) の被積分関数の絶対値は、実数 $x$ に対して $1$ 以下である。よって整数次の $J_n$ は実軸上で $|J_n(x)| \le 1$ を満たす)

- **3. 半整数次と球ベッセル関数**
  - Proposition 5.2-1 (次数が $\pm1/2$ の場合：次が成り立つ。 $J_{1/2}(z) = \sqrt{\frac{2}{\pi z}}\,\sin z J_{-1/2}(z) = \sqrt{\frac{2}{\pi z}}\,\cos z$)
  - Proof ($\Gamma(m+\tfrac32) = (2m+1)!\sqrt{\pi}/(2\cdot4^mm!)$ を級数に代入すると、正弦のテイラー級数が現れる。$J_{-1/2}$ も同様である)
  - Definition 5.2-1 (球ベッセル関数：非負整数 $n$ に対し、次の関数を球ベッセル関数という。 $j_n(z) = \sqrt{\frac{\pi}{2z}}\,J_{n+1/2}(z)$)
  - Example 5.2-3 (0次と1次：Proposition 5.2-1 と漸化式から、$j_0(z) = \sin z/z$、$j_1(z) = \sin z/z^2 - \cos z/z$ である)
  - Proposition 5.2-2 (レイリーの公式：球ベッセル関数は、次のように微分の繰り返しで表せる。 $j_n(z) = (-z)^n \left(\frac1z\frac{d}{dz}\right)^n\frac{\sin z}{z}$)
  - Proof (Theorem 5.2-1 の第2式は $(z^{-1}d/dz)(z^{-\nu}J_\nu) = -z^{-\nu-1}J_{\nu+1}$ と書ける。$\nu = 1/2$ から始めて $n$ 回繰り返し、$z^{-1/2}J_{1/2} = \sqrt{2/\pi}\,\sin z/z$ を使う)

- **4. 加法定理**
  - Proposition 5.2-3 (加法定理：整数 $n$ に対し、次が成り立つ。 $J_n(x+y) = \sum_{k=-\infty}^\infty J_k(x)\,J_{n-k}(y)$ 特に、実数 $x$ で次が成り立つ。 $J_0(x)^2 + 2\sum_{n=1}^\infty J_n(x)^2 = 1$)
  - Proof (母関数は $z$ について指数法則を満たすので、$x$ と $y$ の展開の積の $t^n$ の係数を比べればよい。後半は $n = 0$、$y = -x$ とする。$J_{-k}(-x) = J_k(x)$ と $J_0(0) = 1$ を使う)
  - Remark (回折格子と円形の開口：円形の穴を通った光の回折模様は、中心の明るい円とそれを囲む暗い輪からなります。振幅は穴の上の指数関数の積分で、ポアソンの積分表示により $J_1(x)/x$ に比例します。最初の暗い輪の位置は $J_1$ の最初の零点で決まり、望遠鏡の分解能の限界を与えます)

### §5.3 零点と直交性
**内容:** 零点の性質、フーリエ＝ベッセル展開

- **1. 零点の存在と配置**
  - Lemma 5.3-1 (スツルムの比較定理：$k > 0$ とする。$u$ が $[\alpha, \alpha+\pi/k]$ で $u'' + q(x)\,u = 0$ を満たし、そこで $q$ が連続で $q \ge k^2$ ならば、$u$ はこの区間に零点をもつ)
  - Proof (零点がないとすると、$u > 0$ としてよい。$v = \sin k(x-\alpha)$、$W = u'v - uv'$ とおくと、区間内で $W' = u''v - uv'' = (k^2 - q)\,uv \le 0$ である)
  - Theorem 5.3-1 (零点の無限性：$J_\nu$ は正の零点を無限個もち、正の零点はすべて単根である)
  - Proof ($u = \sqrt{x}\,J_\nu(x)$ は次の方程式を満たす。 $u'' + \left(1 - \frac{\nu^2 - 1/4}{x^2}\right)u = 0$ 十分大きい $x$ では $u$ の係数は $1/4$ 以上である)
  - Definition 5.3-1 (零点の記号：$J_\nu$ の正の零点を小さい順に並べ、第 $k$ 番目を $j_{\nu,k}$ と書く)
  - Example 5.3-1 (数値：$J_{1/2}$ の零点は $j_{1/2,k} = k\pi$ である。また $j_{0,1} \approx 2.4048$、$j_{0,2} \approx 5.5201$、$j_{1,1} \approx 3.8317$ である)
  - Theorem 5.3-2 (零点の交錯：$\nu > -1$ のとき、$J_\nu$ と $J_{\nu+1}$ の正の零点は交互に現れる。最も小さいものは $J_\nu$ の零点である)
  - Proof ($x^{-\nu}J_\nu$ の導関数は $-x^{-\nu}J_{\nu+1}$ なので、ロルの定理により、$J_\nu$ の隣り合う零点の間に $J_{\nu+1}$ の零点がある)

- **2. 直交性**
  - Theorem 5.3-3 (直交関係：$\nu > -1$ とし、$j_k = j_{\nu,k}$ と書く。次が成り立つ。 $\int_0^1J_\nu(j_mx)\,J_\nu(j_nx)\,x\,dx = \frac{\delta_{mn}}{2}\,J_{\nu+1}(j_n)^2$)
  - Proof ($u = J_\nu(\alpha x)$ は $(xu')' + (\alpha^2x - \nu^2/x)u = 0$ を満たす。$v = J_\nu(\beta x)$ の式と組み合わせると $\bigl(x(u'v - uv')\bigr)' = (\beta^2-\alpha^2)\,x\,uv$ となる)
  - Corollary 5.3-1 (零点の実数性：$\nu > -1$ のとき、$z^{-\nu}J_\nu(z)$ の零点はすべて実数である)
  - Proof (実数でない零点 $\alpha$ があれば、係数が実数なので $\bar\alpha$ も零点である。$\alpha$ が純虚数 $iy$ の場合、級数の各項は正になり、零にならない)

- **3. フーリエ＝ベッセル展開**
  - Theorem 5.3-4 (完全性：$\nu \ge 0$ のとき、$\{J_\nu(j_{\nu,k}x)\}_{k\ge1}$ は $L^2((0,1), x\,dx)$ の完全直交系である。$f$ の展開をフーリエ＝ベッセル級数といい、係数は次の通りである。 $c_k = \frac{2}{J_{\nu+1}(j_k)^2} \int_0^1f(x)\,J_\nu(j_kx)\,x\,dx$)
  - Proof (係数の式は Theorem 5.3-3 による。完全性を示すために、作用素 $Ly = -(xy')'/x + \nu^2y/x^2$ を、原点で有界、$y(1) = 0$ の条件で考える。$x$、$t$ の小さい方を $x_<$、大きい方を $x_>$ と書き、次の核を定める)
  - Example 5.3-2 (定数関数の展開：$\nu = 0$ では、$(xJ_1)' = xJ_0$ より $\displaystyle \int_0^1J_0(j_kx)\,x\,dx = J_1(j_k)/j_k$ である。したがって $L^2$ の意味で次が成り立つ。 $1 = \sum_{k=1}^\infty\frac{2}{j_k\,J_1(j_k)}\,J_0(j_kx)$)
  - Remark (零点の漸近的な間隔：大きな零点では、$J_\nu$ は余弦関数に近づくため、隣り合う零点の間隔は $\pi$ に近づきます。固有振動数が整数比にならないことが、太鼓の音が弦楽器のように明確な音程をもちにくい理由です)

### §5.4 第2種ベッセル関数と変形ベッセル関数
**内容:** ハンケル関数、変形ベッセル関数、大きな引数での漸近挙動

- **1. 第2種ベッセル関数**
  - Definition 5.4-1 (ノイマン関数とハンケル関数：$\nu$ が整数でないとき、次の関数を第2種ベッセル関数（ノイマン関数、ウェーバー関数）といい、$Y_\nu$ または $N_\nu$ と書く。 $Y_\nu = \frac{J_\nu\cos\nu\pi - J_{-\nu}}{\sin\nu\pi}$ 整数 $n$ では $\displaystyle Y_n = \lim_{\nu\to n}Y_\nu$ と定める。次の2つをハンケル関数（第3種ベッセル関数）という。 $H_\nu^{(1)} = J_\nu + iY_\nu H_\nu^{(2)} = J_\nu - iY_\nu$)
  - Example 5.4-1 (次数 $1/2$：$Y_{1/2} = -J_{-1/2} = -\sqrt{2/(\pi z)}\cos z$ である。したがって $H_{1/2}^{(1)} = -i\sqrt{2/(\pi z)}\,e^{iz}$ となり、外向きに進む波の形をもつ)
  - Theorem 5.4-1 (基本解の組：整数次の極限は存在し、$Y_\nu$ はベッセルの方程式を満たす。すべての $\nu$ で次が成り立ち、$J_\nu$ と $Y_\nu$ は解の基底である。 $W(J_\nu, Y_\nu) = \frac{2}{\pi z}$ また $z \to +0$ で $Y_0(z) \sim (2/\pi)\log z$ である)
  - Proof (整数では分子と分母がともに $0$ になる。両者は $\nu$ の整関数なので、ロピタルの定理により極限は存在し、方程式も保たれる。ロンスキアンは、$\nu$ が整数でないとき $-W(J_\nu,J_{-\nu})/\sin\nu\pi$ で、Theorem 5.1-2 から値がわかる。整数では連続性による)

- **2. 変形ベッセル関数**
  - Definition 5.4-2 (変形ベッセル関数：次の方程式を変形ベッセル方程式という。 $z^2y'' + zy' - (z^2+\nu^2)\,y = 0$ 次の $I_\nu$、$K_\nu$ を、それぞれ第1種、第2種の変形ベッセル関数という。整数の $\nu$ では $K_\nu$ は極限で定める。 $I_\nu(z) = \sum_{m=0}^\infty \frac{(z/2)^{2m+\nu}}{m!\,\Gamma(m+\nu+1)} K_\nu(z) = \frac\pi2\cdot \frac{I_{-\nu}(z) - I_\nu(z)}{\sin\nu\pi}$)
  - Example 5.4-2 (次数 $1/2$：$I_{1/2}(z) = \sqrt{2/(\pi z)}\sinh z$、$K_{1/2}(z) = \sqrt{\pi/(2z)}\,e^{-z}$ である。$I$ は増大し、$K$ は減衰する)
  - Theorem 5.4-2 (第2種変形ベッセル関数の積分表示：$x > 0$ で次が成り立つ。 $K_\nu(x) = \int_0^\infty e^{-x\cosh t}\cosh\nu t\,dt$)
  - Proof (右辺を $F(x)$ とする。$-\nu^2F$ の積分を2回部分積分すると、$F$ が変形ベッセル方程式を満たすことがわかる。まず $0 < \nu < 1$ とする)

- **3. 大きな引数での挙動**
  - Theorem 5.4-3 (漸近公式：$x \to +\infty$ で次が成り立つ。ここで $\chi = x - \nu\pi/2 - \pi/4$ である。 $J_\nu(x) = \sqrt{\frac{2}{\pi x}}\,\cos\chi + o(x^{-1/2}) Y_\nu(x) = \sqrt{\frac{2}{\pi x}}\,\sin\chi + o(x^{-1/2}) I_\nu(x) \sim \frac{e^x}{\sqrt{2\pi x}} K_\nu(x) \sim \sqrt{\frac{\pi}{2x}}\,e^{-x}$)
  - Proof ($K_\nu$ は Theorem 5.4-2 にラプラスの方法を使う。最大点は端点 $t = 0$ で、ガウス積分の半分になる。次に $J_\nu$ を考える。まず $\nu > -1/2$ とし、ポアソンの積分（Theorem 5.2-2）の $\cos xt$ を $e^{ixt}$ に置き換えた積分を調べる（値は同じである）)
  - Example 5.4-3 (境界条件による選び方：円の内部の問題では、原点で有界な解だけを残すので $J$ や $I$ を使う。円の外部で遠方に減衰する解は $K$、外向きに放射される波は $H^{(1)}$ で表す（時間依存を $e^{-i\omega t}$ とする場合）)
  - Remark (ストークス現象：漸近公式は、複素平面の方向によって形が切り替わります。たとえば $e^{x}$ の大きい項に隠れていた $e^{-x}$ の項が、ある方向を越えると主要になります。ストークスはエアリー関数の計算でこの現象に気づきました。現在も漸近解析の中心的な話題です)

### §5.5 境界値問題への応用
**内容:** 円柱領域・球領域での熱方程式・波動方程式の変数分離

- **1. 円板の固有関数**
  - Theorem 5.5-1 (円板のディリクレ固有関数：半径 $a$ の円板で、境界で $0$ となる $-\Delta$ の固有関数は、次の関数で尽くされる。ここで $m \ge 0$、$k \ge 1$ である。 $J_m\left(\frac{j_{m,k}}{a}\,r\right)e^{\pm im\theta}$ 固有値は $(j_{m,k}/a)^2$ で、この系は円板上の $L^2$ で完全である)
  - Proof ($u = R(r)e^{im\theta}$ とおくと、半径方向の方程式は $R'' + \frac1rR' + \left(\lambda - \frac{m^2}{r^2}\right)R = 0$ である)
  - Example 5.5-1 (円形の膜の固有振動数：波動方程式 $u_{tt} = c^2\Delta u$ の固有角振動数は $cj_{m,k}/a$ である。$j_{0,1} \approx 2.4048$、$j_{1,1} \approx 3.8317$、$j_{2,1} \approx 5.1356$、$j_{0,2} \approx 5.5201$ より、基本振動に対する比は $1$、$1.59$、$2.14$、$2.30$ となる。整数比にはならない)

- **2. 円柱の熱伝導**
  - Theorem 5.5-2 (軸対称な熱伝導：$u_t = \kappa(u_{rr} + u_r/r)$、$u(a,t) = 0$、$u(r,0) = f(r)$ の解は、$j_k = j_{0,k}$ として次の級数で与えられる。 $u = \sum_{k=1}^\infty c_k\, J_0\left(\frac{j_kr}{a}\right) e^{-\kappa j_k^2t/a^2}$ 係数は次の通りである。 $c_k = \frac{2}{a^2\,J_1(j_k)^2} \quad\times\int_0^af(r)\,J_0\left(\frac{j_kr}{a}\right)r\,dr$)
  - Proof (各項は方程式と境界条件を満たす。$f \in L^2(r\,dr)$ ならば係数は高々 $k$ の多項式の程度で、$t > 0$ では指数因子により級数を項別に何回でも微分できる。初期条件は $L^2$ の意味で成り立ち、係数は $r = ax$ とおいて Theorem 5.3-4 から得られる)
  - Example 5.5-2 (一様な初期温度：$f = 1$ のとき、Example 5.3-2 より $c_k = 2/(j_kJ_1(j_k))$ である。時間がたつと第1項が支配的になり、温度はおよそ $e^{-\kappa j_1^2t/a^2}$ の速さで減衰する)

- **3. 球の固有関数**
  - Theorem 5.5-3 (球のディリクレ固有関数：半径 $a$ の球で、境界で $0$ となる $-\Delta$ の固有関数系として、次の関数がとれる。$\beta_{n,k}$ は $j_n$ の第 $k$ 番目の正の零点である。 $j_n\left(\frac{\beta_{n,k}}{a}\,r\right)Y_n^m(\theta,\varphi)$ 固有値は $(\beta_{n,k}/a)^2$ で、この系は完全である)
  - Proof ($u = R(r)Y_n^m$ とおくと、Theorem 4.6-1 より $R'' + \frac2rR' + \left(\lambda - \frac{n(n+1)}{r^2}\right)R = 0$ となる。$R = r^{-1/2}w$ とおくと、$w$ は次数 $n+1/2$ のベッセル方程式を満たす)
  - Example 5.5-3 (球対称な冷却：$n = 0$ では $j_0(x) = \sin x/x$ なので $\beta_{0,k} = k\pi$ である。球対称な熱伝導の解は次の形になる。 $u = \sum_{k=1}^\infty c_k\, \frac{\sin(k\pi r/a)}{r}\, e^{-\kappa(k\pi/a)^2t}$)
  - Remark (太鼓の形は聞こえるか：固有値の全体から領域の形が決まるか、という問いは、カッツが1966年に提起しました。円板は、固有値から形が定まります。しかし一般の平面領域では、形が異なるのに固有値がすべて一致する例が、1992年にゴードンらによって作られました)

---

## Chapter 6: 特殊関数の展望
**テーマ:** $q$類似、パンルヴェ方程式、表現論や可積分系との関わり

### §6.1 $q$類似と基本超幾何級数
**内容:** $q$二項定理、ハイネの超幾何級数、$q\to 1$での通常の超幾何関数への極限

- **1. q 類似**
  - Definition 6.1-1 (q シフト階乗と q 整数：次の積を $q$ シフト階乗（$q$ ポッホハンマー記号）といい、$(a;q)_0 = 1$ とする。$n = \infty$ の無限積も同じ記号で表す。 $(a;q)_n = \prod_{k=0}^{n-1}(1-aq^k)$ また $[n]_q = (1-q^n)/(1-q)$ を $q$ 整数という)
  - Example 6.1-1 (階乗の q 類似：$[3]_q = 1+q+q^2$ は $q \to 1$ で $3$ になる。また $(q;q)_n/(1-q)^n = [1]_q[2]_q\cdots[n]_q$ は $n!$ に近づく)
  - Definition 6.1-2 (基本超幾何級数：$c$ は $q^{-m}$（$m$ は非負整数）の形でないとする。次の級数を基本超幾何級数（ハイネの級数、$q$ 超幾何級数）という。 ${}_2\phi_1(a,b;c;q,z) = \sum_{n=0}^\infty \frac{(a;q)_n\,(b;q)_n}{(c;q)_n\,(q;q)_n}\,z^n$ 同様に $\displaystyle {}_1\phi_0(a;-;q,z) = \sum(a;q)_nz^n/(q;q)_n$ とする)
  - Example 6.1-2 (等比級数：$b = c$ とすると ${}_2\phi_1$ は ${}_1\phi_0$ になる。さらに $a = q$ とすれば、等比級数 $\displaystyle \sum z^n = 1/(1-z)$ である)

- **2. q 二項定理**
  - Theorem 6.1-1 (q 二項定理：$|z| < 1$ で次が成り立つ。 $\sum_{n=0}^\infty\frac{(a;q)_n}{(q;q)_n}\,z^n = \frac{(az;q)_\infty}{(z;q)_\infty}$)
  - Proof (左辺を $f(z)$ とする。係数を比べると、$f(z) - f(qz)$ と $f(z) - af(qz)$ は、ともに $\displaystyle (1-a)\sum(aq;q)_mz^m/(q;q)_m$ を使って表せて、次の関係を得る)
  - Corollary 6.1-1 (オイラーの恒等式：次が成り立つ。第1式は $|z| < 1$、第2式はすべての $z$ で成り立つ。 $\sum_{n=0}^\infty\frac{z^n}{(q;q)_n} = \frac{1}{(z;q)_\infty} \sum_{n=0}^\infty\frac{q^{n(n-1)/2}\,z^n}{(q;q)_n} = (-z;q)_\infty$)
  - Proof (第1式は $a = 0$ とする。第2式は $z$ を $-z/a$ に置き換えて $a \to \infty$ とする。$(a;q)_n(-1/a)^n \to q^{n(n-1)/2}$ であり、項は一様に評価できる)
  - Theorem 6.1-2 (ハイネの変換公式：$|z| < 1$、$|b| < 1$ のとき、次が成り立つ。 ${}_2\phi_1(a,b;c;q,z) = \frac{(b;q)_\infty\,(az;q)_\infty}{(c;q)_\infty\,(z;q)_\infty} \quad\times{}_2\phi_1(c/b,z;az;q,b)$)
  - Proof ($q$ 二項定理より $\frac{(b;q)_n}{(c;q)_n} = \frac{(b;q)_\infty}{(c;q)_\infty}\cdot \frac{(cq^n;q)_\infty}{(bq^n;q)_\infty} = \frac{(b;q)_\infty}{(c;q)_\infty} \sum_{m=0}^\infty\frac{(c/b;q)_m}{(q;q)_m}\,b^mq^{nm}$ である)

- **3. 極限と q ガンマ関数**
  - Proposition 6.1-1 (超幾何級数への極限：$\alpha, \beta, \gamma > 0$、$|z| < 1$ とする。$0 < q < 1$、$q \to 1$ で次が成り立つ。 ${}_2\phi_1(q^\alpha,q^\beta;q^\gamma;q,z) \to F(\alpha,\beta;\gamma;z)$)
  - Proof ($(q^\alpha;q)_n/(1-q)^n \to (\alpha)_n$ なので、各項は $F$ の項に収束する。$(1-q^x)/x$ は $x > 0$ で減少するから、各因子の比は $\max\{1, (\alpha+k)/(\gamma+k)\}$ などで抑えられる)
  - Definition 6.1-3 (q ガンマ関数：$0 < q < 1$、$x > 0$ に対し、次の関数を $q$ ガンマ関数という。 $\Gamma_q(x) = \frac{(q;q)_\infty}{(q^x;q)_\infty}\,(1-q)^{1-x}$)
  - Example 6.1-3 (関数等式：$(q^x;q)_\infty = (1-q^x)(q^{x+1};q)_\infty$ より、$\Gamma_q(x+1) = [x]_q\Gamma_q(x)$ が成り立つ。ただし $[x]_q = (1-q^x)/(1-q)$ である。$\Gamma_q(1) = 1$ なので、$\Gamma_q(n+1)$ は階乗の $q$ 類似になる)
  - Remark (分割数と組合せ論：$1/(q;q)_\infty$ を $q$ で展開すると、$q^n$ の係数は整数 $n$ の分割の数になります。オイラーの恒等式やロジャーズ＝ラマヌジャン恒等式は、条件の異なる分割の個数が一致することを表しています)

### §6.2 パンルヴェ方程式
**内容:** パンルヴェ方程式の定義と、非線形な特殊関数としての位置づけ

- **1. パンルヴェ性**
  - Definition 6.2-1 (動く特異点とパンルヴェ性：解の特異点のうち、その位置が初期条件に依存するものを動く特異点という。常微分方程式のすべての解が、動く分岐点（解が一価でなくなる動く特異点）をもたないとき、その方程式はパンルヴェ性をもつという)
  - Example 6.2-1 (極と分岐点：$y' = y^2$ の解 $y = -1/(x-c)$ の特異点は動く極なので、パンルヴェ性をもつ。$y' = 1/(2y)$ の解 $y = \sqrt{x-c}$ は動く分岐点 $x = c$ をもつので、パンルヴェ性をもたない)

- **2. 6つの方程式**
  - Theorem 6.2-1 (パンルヴェ＝ガンビエの分類：$y'' = R(x,y,y')$（$R$ は $y, y'$ の有理式で、$x$ について正則）の形でパンルヴェ性をもつ方程式は、適当な変換により50の標準形のいずれかになる。それらは、線形方程式、楕円関数、求積などで解けるものを除くと、次の定義の6つの方程式に帰着する)
  - Proof (概略を述べる。まず方程式の変数をパラメータで拡大縮小し、パラメータについての展開の各項が分岐点をもたないという必要条件を調べる（パンルヴェの $\alpha$ 法）。これで標準形の候補が絞られる。次に各候補について、解けるものと6つの方程式に帰着するものに分ける)
  - Definition 6.2-2 (パンルヴェ方程式：$\alpha, \beta, \gamma, \delta$ を定数とする。次の6つをパンルヴェ方程式 $P_{\mathrm{I}}$ から $P_{\mathrm{VI}}$ という。解をパンルヴェ超越関数という)
  - Example 6.2-2 (楕円関数との関係：$P_{\mathrm{I}}$ の右辺の $x$ を定数 $c$ に置き換えた $y'' = 6y^2 + c$ は、両辺に $y'$ を掛けて積分すると次の1階の方程式になる（$d$ は定数）。 $(y')^2 = 4y^3 + 2c\,y + d$ その解は、3次式の平方根の逆数の積分（楕円積分）の逆関数である。この逆関数は楕円関数と呼ばれ、楕円関数論で扱う。$P_{\mathrm{I}}$ は、定数項を独立変数 $x$ にした形といえる)
  - Theorem 6.2-2 (解の有理型性：$P_{\mathrm{I}}$ と $P_{\mathrm{II}}$ のすべての解は、複素平面全体の有理型関数に解析接続される)
  - Proof (概略を述べる。解を任意の道に沿って接続するとき、障害になるのは解が発散する点である。極の近くでは $1/y$ に関する適当な変数を導入すると、方程式が正則な系に書き換えられる。さらに、エネルギーにあたる量の増大を有限の範囲で評価すると、特異点は極に限られることがわかる)

- **3. 極の展開と特殊解**
  - Proposition 6.2-1 (第1方程式の極：任意の定数 $x_0$、$h$ に対し、$P_{\mathrm{I}}$ は $\tau = x - x_0$ の次の形のローラン級数解（形式解）をもつ。 $y = \frac{1}{\tau^2} - \frac{x_0}{10}\,\tau^2 - \frac16\,\tau^3 \quad + h\,\tau^4 + \cdots$)
  - Proof ($\displaystyle y = \tau^{-2} + \sum_{k\ge0}a_k\tau^k$ を代入すると、$a_k$ は $(k(k-1)-12)a_k = (\text{低次の係数の式})$ という漸化式で定まる)
  - Proposition 6.2-2 (第2方程式の特殊解：(1) リッカチ方程式 $y' = y^2 + x/2$ の解は、$\alpha = 1/2$ の $P_{\mathrm{II}}$ の解である。 (2) $y = -1/x$ は $\alpha = 1$ の $P_{\mathrm{II}}$ の有理解である)
  - Proof ((1) 微分すると $y'' = 2yy' + 1/2 = 2y^3 + xy + 1/2$ となる。(2) $y'' = -2/x^3$、右辺は $-2/x^3 - 1 + 1$ である)
  - Example 6.2-3 (エアリー関数による解：$y = -\varphi'/\varphi$ とおくと、(1) のリッカチ方程式は線形方程式 $\varphi'' + (x/2)\varphi = 0$ になる。$\varphi(x) = \mathrm{Ai}(-2^{-1/3}x)$ はその解なので、$P_{\mathrm{II}}$ の解がエアリー関数で書ける)
  - Remark (ランダム行列とパンルヴェ超越関数：大きなエルミートランダム行列の最大固有値のゆらぎは、トレーシー＝ウィドム分布に従います。この分布は $P_{\mathrm{II}}$ の特定の解を使って表されます。また2次元イジング模型の相関関数には $P_{\mathrm{III}}$ が現れます)

### §6.3 表現論・可積分系との関わり
**内容:** リー群の表現の行列要素としての特殊関数、表現論・可積分系理論への接続

- **1. 回転群と球面調和関数**
  - Definition 6.3-1 (群とユニタリ表現：結合法則を満たす積をもち、単位元と各元の逆元がある集合 $G$ を群という。$G$ の各元 $g$ に、ヒルベルト空間 $V$ の内積を保つ線形全単射 $\pi(g)$ を対応させ、$\pi(gh) = \pi(g)\pi(h)$ が成り立つとき、$\pi$ を $G$ のユニタリ表現という。閉部分空間 $W$ がすべての $\pi(g)$ で保たれるとき不変部分空間という。$\{0\}$ と $V$ のほかに不変部分空間がなければ、既約という。$g \mapsto \langle\pi(g)u, v\rangle$ の形の関数を行列要素という)
  - Example 6.3-1 (回転群の作用：行列式が $1$ の3次直交行列の全体 $SO(3)$ は、行列の積で群になる。球面上の関数に次の式で作用させると、球面上の積分は回転で変わらないので、$L^2(S^2)$ 上のユニタリ表現になる。 $(\pi(g)f)(\xi) = f(g^{-1}\xi)$)
  - Theorem 6.3-1 (既約分解：各 $\mathcal{H}_n$ は $\pi$ で保たれ、既約である（$0$ と全体以外に不変な部分空間がない）。$L^2(S^2)$ は $\mathcal{H}_n$（$n \ge 0$）の直和に分解する)
  - Proof (回転は調和性と次数を保つので、$\mathcal{H}_n$ は不変で、直和分解は Theorem 4.6-2 による。$z$ 軸まわりの回転で不変な $\mathcal{H}_n$ の元は、$Y_n^m$ の変換則 $e^{-im\alpha}$ から $Y_n^0$ の定数倍に限られる)
  - Example 6.3-2 (行列要素としてのルジャンドル多項式：$e_3$ を北極、$\beta$ を $e_3$ と $ge_3$ のなす角とする。再生核の性質と加法定理から、次を得る。 $\langle\pi(g)\,Y_n^0,\; Y_n^0\rangle = P_n(\cos\beta)$)

- **2. 平面の運動群とベッセル関数**
  - Proposition 6.3-1 (平行移動の行列要素：$L^2$ 空間を単位円周上でとり、ベクトル $v$ の平行移動を、掛け算 $(T_vf)(\psi) = e^{i(v_1\cos\psi + v_2\sin\psi)}f(\psi)$ で表す。$T$ はユニタリ表現である。$v = (0,r)$、$e_n = e^{in\psi}$ とし、内積を円周上の平均とすると、次が成り立つ。 $\langle T_v\,e_0,\; e_n\rangle = J_n(r)$)
  - Proof (絶対値 $1$ の掛け算なのでユニタリで、$T_{v+w} = T_vT_w$ である。左辺は $\displaystyle \frac{1}{2\pi}\int_{-\pi}^\pi e^{ir\sin\psi}e^{-in\psi}d\psi$ で、ヤコビ＝アンガー展開（Corollary 5.1-1）のフーリエ係数に等しい)

- **3. 直交多項式と戸田格子**
  - Theorem 6.3-2 (戸田格子：$\mu$ を、台がコンパクトな無限集合である測度とする。重み $e^{xt}d\mu(x)$ のモニックな直交多項式の漸化式の係数 $\alpha_n(t)$、$\beta_n(t)$（$\beta_0 = 0$）は、次を満たす。 $\alpha_n' = \beta_{n+1} - \beta_n \beta_n' = \beta_n\,(\alpha_n - \alpha_{n-1})$)
  - Proof ($h_n = \int p_n^2e^{xt}d\mu$ を微分する。$\partial_tp_n$ は $n$ 次未満なので $p_n$ と直交し、$h_n' = \int xp_n^2e^{xt}d\mu = \alpha_nh_n$ となる。$\beta_n = h_n/h_{n-1}$ から第2式を得る)
  - Example 6.3-3 (ガウス型の重み：$d\mu = e^{-x^2}dx$ の場合も同じ計算ができる。重みは中心が $t/2$ にずれたガウス型になるので、$\alpha_n = t/2$、$\beta_n = n/2$ である。$\alpha_n' = 1/2 = \beta_{n+1} - \beta_n$ が確かに成り立つ)
  - Remark (この先の分野：表現論の立場では、超幾何関数やヤコビ多項式は、対称空間の球関数として統一されます。$q$ 類似は量子群の表現に対応します。可積分系の立場では、$h_n$ はハンケル行列式の比であり、そのタウ関数が双線形方程式を満たします)
