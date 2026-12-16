# 2-2: 微分積分学II

**前提科目:** 1-1、1-2

## Chapter 1: $\varepsilon$-$\delta$論法
**テーマ:** 極限、連続性、微分可能性の厳密な定義

### §1.1 $\varepsilon$-$\delta$による極限の定義
**内容:** 極限の厳密な定義と直感的意味

- **1. 極限の $\varepsilon$-$\delta$ 定義**
  - Definition 1.1-1 (関数の極限：$\varepsilon$-$\delta$ による定義：関数 $f$ が点 $a$ の近くで定義されているとする（ただし $x = a$ 自身では定義されていなくてもよい）。このとき、 $\lim_{x \to a} f(x) = L$ であるとは、次の条件が成り立つことをいう： $\forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \; 0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon$ すなわち、「どんなに小さな正の数 $\varepsilon$ を与えられても、適切に正の数 $\delta$ を選べば、 $x$ と $a$ の距離が $\delta$ 未満であるような（ただし $x \neq a$ の）すべての $x$ に対して、 $f(x)$ と $L$ の距離を $\varepsilon$ 未満にできる」という意味である)
  - Example 1.1-1 ($\varepsilon$-$\delta$ 論法による極限の証明例：$\displaystyle \lim_{x \to 3} (2x + 1) = 7$ を $\varepsilon$-$\delta$ 定義に基づいて証明する。証明：任意の $\varepsilon > 0$ が与えられたとする。$\delta = \frac{\varepsilon}{2}$ とおく。このとき、$0 < |x - 3| < \delta$ なる任意の $x$ に対して、 $|f(x) - L| = |(2x + 1) - 7| = |2x - 6| = 2|x - 3| < 2\delta = 2 \cdot \frac{\varepsilon}{2} = \varepsilon$ となる。よって、任意の $\varepsilon > 0$ に対して $\delta = \frac{\varepsilon}{2} > 0$ とおくことで定義の条件が満たされ、 $\displaystyle \lim_{x \to 3} (2x + 1) = 7$ が示された)
  - Remark (「$x$ が $a$ に近づくとき $f(x)$ が $L$ に近づく」を $\varepsilon$-$\delta$ で読む方法：$\varepsilon$-$\delta$ 定義を理解するための鍵は、「相手（$\varepsilon$）が先に動き、自分（$\delta$）が後から対応する」というゲーム的な構造にあります)
  - Example 1.1-2 (二次関数の極限：$\displaystyle \lim_{x \to 2} x^2 = 4$ を $\varepsilon$-$\delta$ 定義に基づいて証明する。証明：任意の $\varepsilon > 0$ が与えられたとする。まず、$|x - 2|$ が十分に小さいとき $|x^2 - 4|$ を制御するために因数分解する。 $|x^2 - 4| = |x - 2| \cdot |x + 2|$ $|x + 2|$ を上から抑えたい。まず $|x - 2| < 1$ と仮定すれば $1 < x < 3$ であるから $|x + 2| < 5$ となる。そこで、$\delta = \min\left(1, \frac{\varepsilon}{5}\right)$ とおく。このとき、$0 < |x - 2| < \delta$ なる任意の $x$ に対して、 $|x^2 - 4| = |x - 2| \cdot |x + 2| < \frac{\varepsilon}{5} \cdot 5 = \varepsilon$ となる。よって $\displaystyle \lim_{x \to 2} x^2 = 4$ が示された。この例では、$\delta$ を選ぶ際に「事前に $|x - a|$ の範囲を制限して他の因子を抑える」というテクニックが使われている。 $\delta = \min(1, \varepsilon/5)$ のように2つの条件の最小値をとるのは、$\varepsilon$-$\delta$ 論法の典型的な手法である)
  - Example 1.1-3 (振動する関数の極限の非存在：$\displaystyle \lim_{x \to 0} \sin\dfrac{1}{x}$ が存在しないことを示す。極限が存在して値が $L$ であるとする。$\varepsilon = \tfrac{1}{2}$ に対応する $\delta > 0$ が存在して、$0 < |x| < \delta$ ならば $\left|\sin\dfrac{1}{x} - L\right| < \tfrac{1}{2}$ となる。十分大きな自然数 $n$ をとり、$x_n = \dfrac{1}{2n\pi + \pi/2}$、$x_n' = \dfrac{1}{2n\pi + 3\pi/2}$ がともに $\delta$ 未満になるようにする。このとき $\sin\dfrac{1}{x_n} = 1$、$\sin\dfrac{1}{x_n'} = -1$ であるから、$|1 - L| < \tfrac{1}{2}$ かつ $|-1 - L| < \tfrac{1}{2}$ が成り立つ。三角不等式より $2 = |1 - (-1)| \leq |1 - L| + |L + 1| < 1$ となり矛盾する。よって極限は存在しない)

- **2. 片側極限と無限大での極限**
  - Definition 1.1-2 (右側極限・左側極限：関数 $f$ が $a$ の右側（$a < x < a + r$）で定義されているとき、$x$ が $a$ に右から近づくときの右側極限（right-hand limit） $\displaystyle \lim_{x \to a+} f(x) = L$ を次で定める： $\forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \quad a < x < a + \delta \implies |f(x) - L| < \varepsilon$ 同様に、$a - r < x < a$ で定義されているとき、左側極限（left-hand limit） $\displaystyle \lim_{x \to a-} f(x) = L$ を、$a - \delta < x < a$ ならば $|f(x) - L| < \varepsilon$ となることとして定める。両者をあわせて片側極限（one-sided limit）という)
  - Example 1.1-4 (片側極限の計算：$\displaystyle \lim_{x \to 0+} \sqrt{x} = 0$ を示す。$\varepsilon > 0$ に対し $\delta = \varepsilon^2$ とおくと、$0 < x < \delta$ ならば $|\sqrt{x} - 0| = \sqrt{x} < \sqrt{\delta} = \varepsilon$ となる。また、$f(x) = \dfrac{|x|}{x}$ $(x \neq 0)$ では、$x > 0$ のとき $f(x) = 1$、$x < 0$ のとき $f(x) = -1$ であるから、$\displaystyle \lim_{x \to 0+} f(x) = 1$、$\displaystyle \lim_{x \to 0-} f(x) = -1$ となり、左右の片側極限が異なる)
  - Definition 1.1-3 (無限大での極限・無限大への発散：関数 $f$ が $(R, \infty)$ で定義されているとき、無限大での極限（limit at infinity） $\displaystyle \lim_{x \to \infty} f(x) = L$ を次で定める： $\forall \varepsilon > 0, \; \exists M > 0 \; \text{ s.t. } \; x > M \implies |f(x) - L| < \varepsilon$ また、$a$ の近くで定義された $f$ について、無限大への発散（divergence to infinity） $\displaystyle \lim_{x \to a} f(x) = \infty$ を次で定める： $\forall M > 0, \; \exists \delta > 0 \; \text{ s.t. } \; 0 < |x - a| < \delta \implies f(x) > M$ $x \to -\infty$ や $-\infty$ への発散も、不等式の向きを入れ替えて同様に定める)
  - Example 1.1-5 (無限大に関する極限の証明：$\displaystyle \lim_{x \to \infty} \dfrac{1}{x} = 0$ を示す。$\varepsilon > 0$ に対し $M = \dfrac{1}{\varepsilon}$ とおくと、$x > M$ ならば $\left|\dfrac{1}{x} - 0\right| = \dfrac{1}{x} < \dfrac{1}{M} = \varepsilon$ となる。 $\displaystyle \lim_{x \to 0} \dfrac{1}{x^2} = \infty$ を示す。$M > 0$ に対し $\delta = \dfrac{1}{\sqrt{M}}$ とおくと、$0 < |x| < \delta$ ならば $\dfrac{1}{x^2} > \dfrac{1}{\delta^2} = M$ となる。一方、$\dfrac{1}{x}$ は $x \to 0$ で $\infty$ にも $-\infty$ にも発散しない（$x > 0$ では正、$x < 0$ では負の値をとる）)
  - Remark (片側極限と極限の関係：$\displaystyle \lim_{x \to a} f(x) = L$ であることは、右側極限と左側極限がともに存在して $L$ に等しいことと同値です。実際、通常の極限が $L$ なら条件の範囲を片側に狭めても成り立ちます)

- **3. 数列による特徴づけ**
  - Theorem 1.1-1 (ハイネの定理：$f$ を $a$ の近くで定義された関数とする。$\displaystyle \lim_{x \to a} f(x) = L$ であることは、$a$ に収束するどんな数列 $\{x_n\}$（$x_n \neq a$）に対しても $f(x_n) \to L$ となることと同値である)
  - Proof (（$\Rightarrow$）$\displaystyle \lim_{x \to a} f(x) = L$ とし、$x_n \to a$、$x_n \neq a$ とする。$\varepsilon > 0$ に対して極限の定義の $\delta > 0$ をとる)
  - Example 1.1-6 (数列による極限の非存在の証明：$x_n = \dfrac{1}{n\pi}$ と $x_n' = \dfrac{1}{2n\pi + \pi/2}$ はどちらも $0$ に収束し、$0$ と異なる。このとき $\sin\dfrac{1}{x_n} = \sin n\pi = 0$、$\sin\dfrac{1}{x_n'} = 1$ であるから、$f(x_n) \to 0$、$f(x_n') \to 1$ であり、ハイネの定理より $\displaystyle \lim_{x \to 0} \sin\dfrac{1}{x}$ は存在しない。また、有理数で $1$、無理数で $0$ をとるディリクレ関数 $D(x)$ は、どの点 $a$ でも極限をもたない。実際、$a$ に収束する有理数列と無理数列をそれぞれとれば、$D$ の値の列は $1$ と $0$ にそれぞれ収束する)
  - Remark (歴史メモ：$\varepsilon$-$\delta$ 論法の誕生：$\varepsilon$-$\delta$ 論法は、19世紀にカール・ワイエルシュトラス（Karl Weierstrass）によって確立されました。それ以前にもオイラーやコーシーらが極限の概念を用いていましたが、その定義は直感的なものでした)

### §1.2 極限の一意性と極限の計算規則
**内容:** 極限値の一意性、代数演算の極限定理の厳密な証明

- **1. 極限の一意性**
  - Theorem 1.2-1 (極限値の一意性：関数 $f$ の $x \to a$ における極限が存在するならば、その極限値はただ一つである。すなわち、$\displaystyle \lim_{x \to a} f(x) = L_1$ かつ $\displaystyle \lim_{x \to a} f(x) = L_2$ ならば $L_1 = L_2$ である)
  - Proof ($\displaystyle \lim_{x \to a} f(x) = L_1$ かつ $\displaystyle \lim_{x \to a} f(x) = L_2$ と仮定する。 $L_1 \neq L_2$ と仮定して矛盾を導く。 $\varepsilon = \frac{|L_1 - L_2|}{2} > 0$ とおく)
  - Example 1.2-1 (一意性の使い方：$f(x) = \dfrac{x^2 - 1}{x - 1}$ $(x \neq 1)$ について、$x \neq 1$ では $f(x) = x + 1$ であるから $\displaystyle \lim_{x \to 1} f(x) = 2$ である。Theorem 1.2-1 より、極限値は $2$ ただ一つであり、たとえば $3$ に収束することはない。実際、$\varepsilon = \tfrac{1}{2}$ に対してどんな $\delta > 0$ をとっても、$1$ に近い $x$ では $|f(x) - 3| \geq 1 > \tfrac{1}{2}$ となる)

- **2. 極限の代数的性質**
  - Theorem 1.2-2 (極限の四則演算：$\varepsilon$-$\delta$ を用いた証明：$\displaystyle \lim_{x \to a} f(x) = L$、$\displaystyle \lim_{x \to a} g(x) = M$ が成り立つとき、次が成り立つ。 $\displaystyle \lim_{x \to a} \bigl(f(x) + g(x)\bigr) = L + M$（和の極限）；$\displaystyle \lim_{x \to a} \bigl(c \cdot f(x)\bigr) = cL$（$c$ は定数。スカラー倍の極限）；$\displaystyle \lim_{x \to a} \bigl(f(x) \cdot g(x)\bigr) = LM$（積の極限）；$M \neq 0$ のとき、$\displaystyle \lim_{x \to a} \frac{f(x)}{g(x)} = \frac{L}{M}$（商の極限）)
  - Proof (任意の $\varepsilon > 0$ が与えられたとする。 (1) 和の極限。$\lim f = L$ より、ある $\delta_1 > 0$ が存在して $0 < |x - a| < \delta_1$ ならば $|f(x) - L| < \dfrac{\varepsilon}{2}$ となる)
  - Example 1.2-2 (多項式・有理関数の極限：$\displaystyle \lim_{x \to 2} \dfrac{x^3 - 2x}{x + 1}$ を求める。$\displaystyle \lim_{x \to 2} x = 2$ と積の極限から $\displaystyle \lim_{x \to 2}(x^3 - 2x) = 8 - 4 = 4$、$\displaystyle \lim_{x \to 2}(x + 1) = 3 \neq 0$ であるから、商の極限より $\dfrac{4}{3}$ を得る。一般に、多項式 $p$ と $q$ について $q(a) \neq 0$ ならば $\displaystyle \lim_{x \to a} \dfrac{p(x)}{q(x)} = \dfrac{p(a)}{q(a)}$ が成り立つ)
  - Example 1.2-3 (商の規則が使えない場合：$\displaystyle \lim_{x \to 0} \dfrac{x^2}{x}$ では、分母の極限が $0$ であるため商の極限の規則は適用できない。しかし $x \neq 0$ では $\dfrac{x^2}{x} = x$ と約分できるので、極限は $0$ である。商の規則の仮定 $M \neq 0$ が満たされない場合は、式を変形してから極限をとる必要がある)

- **3. はさみうちの原理**
  - Theorem 1.2-3 (はさみうちの原理の厳密な証明：ある開区間 $I$（ただし $a \in I$、$x = a$ を除く）の上で $g(x) \leq f(x) \leq h(x)$ が成り立ち、かつ $\displaystyle \lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L$ であるとする。このとき、 $\lim_{x \to a} f(x) = L$ が成り立つ)
  - Proof (任意の $\varepsilon > 0$ が与えられたとする)
  - Example 1.2-4 (はさみうちの原理の応用：$\displaystyle \lim_{x \to 0} x^2 \sin\frac{1}{x} = 0$ を示す。 $x \neq 0$ のとき、$\left|\sin\frac{1}{x}\right| \leq 1$ であるから、 $-x^2 \leq x^2 \sin\frac{1}{x} \leq x^2$ ここで $\displaystyle \lim_{x \to 0} (-x^2) = 0$ かつ $\displaystyle \lim_{x \to 0} x^2 = 0$ であるから、はさみうちの原理より $\displaystyle \lim_{x \to 0} x^2 \sin\frac{1}{x} = 0$ が成り立つ)
  - Example 1.2-5 (基本的な三角関数の極限：$\displaystyle \lim_{x \to 0} \dfrac{\sin x}{x} = 1$ を示す。$0 < |x| < \dfrac{\pi}{2}$ とする。単位円上で、扇形の面積が三角形 $\mathrm{OAB}$ の面積より大きく、接線で作る三角形の面積より小さいことから、$x > 0$ のとき $\dfrac{1}{2}\sin x < \dfrac{1}{2}x < \dfrac{1}{2}\tan x$ が成り立つ。これより $\cos x < \dfrac{\sin x}{x} < 1$ を得る。この不等式の各辺は $x$ の偶関数であるから、$x < 0$ でも成り立つ。$\displaystyle \lim_{x \to 0} \cos x = 1$ であるから、はさみうちの原理により $\displaystyle \lim_{x \to 0} \dfrac{\sin x}{x} = 1$ である)
  - Remark (はさみうちの原理の使いどころ：はさみうちの原理が最も威力を発揮するのは、$\sin\frac{1}{x}$ のように振動する因子を含む関数です)

### §1.3 $\varepsilon$-$\delta$による連続性
**内容:** 連続性の厳密な定義、合成関数と代数的性質

- **1. 連続性の定義**
  - Definition 1.3-1 (点における連続性：$\varepsilon$-$\delta$ による定義：関数 $f$ が点 $a$ で定義されているとする。$f$ が $a$ で連続であるとは、次の条件が成り立つことをいう： $\forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \quad |x - a| < \delta \implies |f(x) - f(a)| < \varepsilon$ これは極限の定義（Definition 1.1-1）と似ているが、次の2点が異なる。極限値 $L$ が $f(a)$ そのものである（つまり $\displaystyle \lim_{x \to a} f(x) = f(a)$）。；$0 < |x - a|$ ではなく $|x - a| < \delta$（$x = a$ を含む）。ただし $x = a$ のときは $|f(a) - f(a)| = 0 < \varepsilon$ は自動的に成り立つため、実質的には $x \neq a$ の場合が重要である)
  - Example 1.3-1 (連続性の確認：$f(x) = x^2$ が $a = 1$ で連続であることを示す。$\varepsilon > 0$ に対し $\delta = \min\left(1, \dfrac{\varepsilon}{3}\right)$ とおく。$|x - 1| < \delta$ ならば $|x - 1| < 1$ より $0 < x < 2$、したがって $|x + 1| < 3$ であるから $|x^2 - 1| = |x - 1||x + 1| < \dfrac{\varepsilon}{3} \cdot 3 = \varepsilon$ となる)
  - Example 1.3-2 (不連続な例：$f(x) = 0$ $(x \leq 0)$、$f(x) = 1$ $(x > 0)$ は $a = 0$ で不連続である。$\varepsilon = \tfrac{1}{2}$ に対して、どんな $\delta > 0$ をとっても $x = \dfrac{\delta}{2}$ は $|x - 0| < \delta$ をみたすが $|f(x) - f(0)| = 1 \geq \tfrac{1}{2}$ となり、連続性の条件が成り立たない)
  - Remark (連続であるための3つの条件：$f$ が $a$ で連続であるとは、(i) $f(a)$ が定義されている、(ii) $\displaystyle \lim_{x \to a} f(x)$ が存在する、(iii) その値が $f(a)$ に等しい、という3つが同時に成り立つことです)
  - Definition 1.3-2 (区間上の連続性：関数 $f$ が区間 $I$ 上で連続であるとは、$I$ のすべての点 $a \in I$ で $f$ が連続であることをいう。ただし、端点（例えば閉区間 $[a, b]$ における $a$ や $b$）では、片側連続であることを要求する。すなわち、$a$ では右側連続 $\displaystyle \lim_{x \to a+} f(x) = f(a)$、$b$ では左側連続 $\displaystyle \lim_{x \to b-} f(x) = f(b)$ であることとする)
  - Example 1.3-3 (区間上の連続性：$f(x) = \sqrt{x}$ は $[0, \infty)$ 上で連続である。$a > 0$ では $|\sqrt{x} - \sqrt{a}| = \dfrac{|x - a|}{\sqrt{x} + \sqrt{a}} \leq \dfrac{|x - a|}{\sqrt{a}}$ から連続性が従う。端点 $a = 0$ では右側連続性を示せばよく、$\varepsilon > 0$ に対し $\delta = \varepsilon^2$ とおくと $0 \leq x < \delta$ ならば $\sqrt{x} < \varepsilon$ となる)

- **2. 連続関数の代数的性質**
  - Proposition 1.3-1 (連続関数の和・積・商・合成は連続：$f$, $g$ が点 $a$ で連続ならば、次が成り立つ。 $f + g$, $f - g$ は $a$ で連続。；$f \cdot g$ は $a$ で連続。；$g(a) \neq 0$ ならば $f / g$ は $a$ で連続。；$f$ が $a$ で連続かつ $g$ が $f(a)$ で連続ならば、合成関数 $g \circ f$ は $a$ で連続)
  - Proof ((1)〜(3) は $a$ での連続性の定義が $\displaystyle \lim_{x \to a} f(x) = f(a)$ および $\displaystyle \lim_{x \to a} g(x) = g(a)$ を意味するため、 Theorem 1.2-2 の極限の四則演算の結果をそのまま適用すれば直ちに従う)
  - Example 1.3-4 (連続性の段階的な確認：$f(x) = \dfrac{\sin(x^2)}{1 + x^2}$ が $\mathbb{R}$ 上で連続であることを示す。$x^2$ は多項式であるから連続であり、$\sin$ は連続であるから、合成関数 $\sin(x^2)$ は連続である。分母 $1 + x^2$ は連続で常に $1$ 以上であるから、商の連続性により $f$ は $\mathbb{R}$ 上で連続である)

- **3. 不連続点の分類**
  - Definition 1.3-3 (不連続点の分類：関数 $f$ が $a$ で連続でないとき、$a$ を $f$ の不連続点（discontinuity）という。不連続点は次のように分類される：除去可能不連続点（removable discontinuity）：$\displaystyle \lim_{x \to a} f(x)$ が存在するが、$f(a)$ と一致しない（または $f(a)$ が定義されない）。；跳躍不連続点（jump discontinuity, 第一種不連続点）：右側極限と左側極限がともに存在するが一致しない。；本質的不連続点（essential discontinuity, 第二種不連続点）：片側極限の少なくとも一方が存在しない)
  - Example 1.3-5 (除去可能不連続点・跳躍不連続点・本質的不連続点：不連続点にはいくつかの種類がある。 1. 除去可能不連続点 $\displaystyle \lim_{x \to a} f(x)$ が存在するが、$f(a)$ と一致しない（または $f(a)$ が未定義）場合である。 $f(x) = \begin{cases} \dfrac{x^2 - 1}{x - 1} & (x \neq 1) \\ 0 & (x = 1) \end{cases}$ この場合、$\displaystyle \lim_{x \to 1} f(x) = \lim_{x \to 1} (x + 1) = 2$ であるが $f(1) = 0 \neq 2$ であるため、 $x = 1$ は除去可能不連続点である。$f(1) = 2$ と再定義すれば連続になる。 2. 跳躍不連続点（第一種不連続点）左側極限 $\displaystyle \lim_{x \to a-} f(x)$ と右側極限 $\displaystyle \lim_{x \to a+} f(x)$ はともに存在するが、一致しない場合である。 $f(x) = \begin{cases} 1 & (x \geq 0) \\ -1 & (x < 0) \end{cases}$ この関数（符号関数の変形）は $x = 0$ で跳躍不連続である。$\displaystyle \lim_{x \to 0-} f(x) = -1$、$\displaystyle \lim_{x \to 0+} f(x) = 1$ であり、左右の極限が一致しない。 3. 本質的不連続点（第二種不連続点）片側極限の少なくとも一方が存在しない（振動や発散する）場合である。 $f(x) = \sin\frac{1}{x} \quad (x \neq 0)$ この関数は $x \to 0$ で激しく振動し、極限が存在しない。$x = 0$ は本質的不連続点である)
  - Remark (不連続点の分類の意義：不連続点の種類を知ると、関数の性質がかなり見えてきます。たとえば、区間上の単調関数の不連続点はすべて跳躍不連続点であり、しかもその個数は高々可算個であることが示せます)

### §1.4 $\varepsilon$-$\delta$による微分可能性
**内容:** 微分可能性の定義、微分可能ならば連続であることの証明

- **1. 微分可能性の厳密な定義**
  - Definition 1.4-1 (微分可能性：関数 $f$ が点 $a$ で微分可能であるとは、次の極限が存在し有限値をとることをいう： $f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$ この極限値 $f'(a)$ を $f$ の点 $a$ における導関数（微分係数）と呼ぶ。 $\varepsilon$-$\delta$ の言葉で書けば、ある実数 $f'(a)$ が存在して、 $\forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \; 0 < |h| < \delta \implies \left|\frac{f(a + h) - f(a)}{h} - f'(a)\right| < \varepsilon$ が成り立つことと同値である)
  - Example 1.4-1 (微分係数の計算：$f(x) = x^2$ の点 $a$ での微分係数を求める。$\dfrac{(a + h)^2 - a^2}{h} = 2a + h$ であり、$h \to 0$ のとき $2a$ に収束するので、$f'(a) = 2a$ である。$\varepsilon$-$\delta$ では、$0 < |h| < \delta = \varepsilon$ ならば $|(2a + h) - 2a| = |h| < \varepsilon$ となる)
  - Example 1.4-2 (平方根の微分係数：$f(x) = \sqrt{x}$ の $a > 0$ での微分係数を求める。分子を有理化して $\dfrac{\sqrt{a + h} - \sqrt{a}}{h} = \dfrac{1}{\sqrt{a + h} + \sqrt{a}}$ を得る。$h \to 0$ のとき $\sqrt{a + h} \to \sqrt{a}$ であるから、極限の商の規則より $f'(a) = \dfrac{1}{2\sqrt{a}}$ である)
  - Proposition 1.4-1 (微分可能性の一次近似による特徴づけ：$f$ が $a$ の近くで定義されているとする。$f$ が $a$ で微分可能であることは、ある定数 $A$ と、$h \to 0$ のとき $\varphi(h) \to 0$ をみたす関数 $\varphi$ が存在して $f(a + h) = f(a) + Ah + h\varphi(h)$ と書けることと同値であり、このとき $A = f'(a)$ である)
  - Proof (（$\Rightarrow$）$f$ が $a$ で微分可能なら、$A = f'(a)$ とし、$h \neq 0$ に対して $\varphi(h) = \dfrac{f(a + h) - f(a)}{h} - A$ と定める)
  - Example 1.4-3 (一次近似の誤差項：$f(x) = x^3$ では、$f(a + h) = a^3 + 3a^2h + h(3ah + h^2)$ と書ける。$A = 3a^2$、$\varphi(h) = 3ah + h^2$ であり、$h \to 0$ で $\varphi(h) \to 0$ となる)
  - Remark (微分可能性は局所的な線形近似：微分可能性の本質は、関数が点 $a$ の近くで一次関数 $f(a) + f'(a)(x - a)$ によってよく近似されることにあります)

- **2. 微分可能ならば連続**
  - Theorem 1.4-1 (微分可能性は連続性を含意する：関数 $f$ が点 $a$ で微分可能であるならば、$f$ は $a$ で連続である)
  - Proof ($f$ が $a$ で微分可能であるとする。すなわち、極限 $f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$ が存在する。$a$ での連続性を示すために、$\displaystyle \lim_{h \to 0} f(a + h) = f(a)$ を示す)
  - Example 1.4-4 ($|x|$ など、連続だが微分不可能な関数の例：1. 絶対値関数 $f(x) = |x|$ は $x = 0$ で連続であるが、微分不可能である。これを示す。左側からの極限と右側からの極限を計算する。 $\lim_{h \to 0+} \frac{|0 + h| - |0|}{h} = \lim_{h \to 0+} \frac{h}{h} = 1$ $\lim_{h \to 0-} \frac{|0 + h| - |0|}{h} = \lim_{h \to 0-} \frac{-h}{h} = -1$ 左側極限と右側極限が一致しないため、極限 $\displaystyle \lim_{h \to 0} \frac{|h|}{h}$ は存在しない。よって $f(x) = |x|$ は $x = 0$ で微分不可能である。幾何学的には、グラフが $x = 0$ で「折れ曲がっている」ため、ただ一つの接線を引くことができない。 2. ワイエルシュトラス関数（至る所連続だが至る所微分不可能）連続だが微分不可能な点が有限個ではなく、至る所で微分不可能な連続関数も存在する。カール・ワイエルシュトラスが1872年に提示した以下の関数がその代表例である。 $W(x) = \sum_{n=0}^{\infty} a^n \cos(b^n \pi x)$ ここで $0 < a < 1$、$b$ は正の奇数で $ab > 1 + \frac{3}{2}\pi$ を満たすものとする。この関数は一様収束する余弦関数の無限和であり、余弦関数の連続性と一様収束の定理により至る所連続である。しかし、任意の点において差分商が発散するため、どの点でも微分可能にならない。この例の存在は、「連続関数は一般に微分可能」という素朴な直感が誤りであることを示しており、解析学の厳密化に大きな影響を与えました)
  - Example 1.4-5 (接線が鉛直になる例：$f(x) = x^{1/3}$ は $\mathbb{R}$ 上で連続であるが、$x = 0$ では差分商が $\dfrac{h^{1/3}}{h} = h^{-2/3} \to \infty$ となり、微分可能ではない。グラフは原点で接線が鉛直になる)
  - Remark (逆は成り立たない：Theorem 1.4-1 の逆、すなわち「連続ならば微分可能」は一般に成り立ちません。 Example 1.4-4 のように、反例が存在します。関係を図示すると、次のような包含関係になります)

- **3. 積と合成の微分**
  - Theorem 1.4-2 (積の微分法則と連鎖律：$f$、$g$ が $a$ で微分可能ならば、積 $fg$ も $a$ で微分可能で $(fg)'(a) = f'(a)g(a) + f(a)g'(a)$ である。また、$f$ が $a$ で微分可能、$g$ が $b = f(a)$ で微分可能ならば、合成関数 $g \circ f$ は $a$ で微分可能で $(g \circ f)'(a) = g'(f(a))f'(a)$ である)
  - Proof (積の微分法則。$h \neq 0$ に対して $\dfrac{f(a + h)g(a + h) - f(a)g(a)}{h} \quad = f(a + h)\dfrac{g(a + h) - g(a)}{h} \qquad + g(a)\dfrac{f(a + h) - f(a)}{h}$ と変形できる)
  - Example 1.4-6 (積と連鎖律の計算：$\sin(x^2)$ の微分は、$f(x) = x^2$、$g = \sin$ として連鎖律より $\cos(x^2) \cdot 2x = 2x\cos(x^2)$ である。 $F(x) = x^2\sin\dfrac{1}{x}$ $(x \neq 0)$、$F(0) = 0$ を考える。$x \neq 0$ では積と連鎖律より $F'(x) = 2x\sin\dfrac{1}{x} - \cos\dfrac{1}{x}$ である。$x = 0$ では $\left|\dfrac{F(h) - F(0)}{h}\right| = \left|h\sin\dfrac{1}{h}\right| \leq |h| \to 0$ であるから $F'(0) = 0$ であり、$F$ は $\mathbb{R}$ 上で微分可能である。しかし $x \to 0$ のとき $F'(x)$ の第2項 $\cos\dfrac{1}{x}$ は極限をもたないので、$F'$ は $x = 0$ で連続でない)
  - Remark (連鎖律の証明で一次近似を使う理由：連鎖律を「$\dfrac{g(f(a+h)) - g(f(a))}{f(a+h) - f(a)} \cdot \dfrac{f(a+h) - f(a)}{h}$」と分けて極限をとると直感的ですが、$f(a+h) = f(a)$ となる $h$ が $a$ の近くにあるとき分母が $0$ になってしまい、証明が破綻します)

---

## Chapter 2: 平均値の定理
**テーマ:** ロルの定理、平均値の定理の証明

### §2.1 ロルの定理
**内容:** 定理の主張・証明と幾何学的意味、仮定の重要性

- **1. 極値の必要条件**
  - Definition 2.1-1 (極大値・極小値：関数 $f$ が $c$ を含む区間で定義されているとする。$c$ のある近傍（$\delta > 0$ に対する $|x - c| < \delta$）で常に $f(x) \leq f(c)$ が成り立つとき、$f(c)$ を $f$ の極大値（local maximum）といい、 $f(x) \geq f(c)$ が成り立つとき極小値（local minimum）という。両者をあわせて極値（extremum）という)
  - Example 2.1-1 (三次関数の極値：$f(x) = x^3 - 3x$ では、$f'(x) = 3(x^2 - 1)$ であり、$x = -1$ の近くで $f$ は増加から減少に、$x = 1$ の近くで減少から増加に転じる。したがって $x = -1$ で極大値 $f(-1) = 2$、$x = 1$ で極小値 $f(1) = -2$ をとり、どちらでも $f'$ は $0$ である)
  - Theorem 2.1-1 (内点における極値の必要条件：$f'(c) = 0$：関数 $f$ が開区間 $(a, b)$ に含まれる点 $c$ で極値（極大値または極小値）をとり、かつ $f$ が $c$ で微分可能であるとする。このとき、 $f'(c) = 0$)
  - Proof ($f$ が $c$ で極大値をとる場合を示す（極小の場合も同様）。極大の定義より、ある $\delta > 0$ が存在して、 $|x - c| < \delta \implies f(x) \leq f(c)$ すなわち $f(x) - f(c) \leq 0$ が $c$ の近くで成り立つ)
  - Example 2.1-2 (必要条件であって十分条件ではない例：$f(x) = x^3$ は $f'(0) = 0$ をみたすが、$x < 0$ で $f(x) < f(0)$、$x > 0$ で $f(x) > f(0)$ であるから、$x = 0$ は極値ではない。また $f(x) = |x|$ は $x = 0$ で極小値をとるが微分可能ではなく、$f'(0) = 0$ という結論は適用できない。したがって、Theorem 2.1-1 の「微分可能」という仮定も省けない)

- **2. ロルの定理**
  - Theorem 2.1-2 (ロルの定理：関数 $f$ が次の3条件を満たすとする。 $f$ は閉区間 $[a, b]$ 上で連続；$f$ は開区間 $(a, b)$ 上で微分可能；$f(a) = f(b)$；このとき、ある $c \in (a, b)$ が存在して $f'(c) = 0$ が成り立つ)
  - Proof ($f$ は閉区間 $[a, b]$ 上の連続関数であるから、最大値・最小値の定理（ワイエルシュトラスの定理）より、$f$ は $[a, b]$ 上で最大値 $M$ と最小値 $m$ をとる。場合1： $M = m$ の場合)
  - Example 2.1-3 (ロルの定理の適用例：$f(x) = x^2 - 3x + 2$ を $[1, 2]$ で考える。$f$ は連続かつ微分可能で、$f(1) = f(2) = 0$ である。ロルの定理により $f'(c) = 2c - 3 = 0$ となる $c \in (1, 2)$ が存在し、実際 $c = \tfrac{3}{2}$ がこれにあたる)
  - Example 2.1-4 (方程式の実数解の個数：方程式 $x^3 + x - 1 = 0$ はちょうど1つの実数解をもつ。$f(x) = x^3 + x - 1$ は $f(0) = -1 < 0$、$f(1) = 1 > 0$ なので、中間値の定理により $(0, 1)$ に解が存在する。もし相異なる2つの実数解 $\alpha < \beta$ があれば、$f(\alpha) = f(\beta) = 0$ であるから、ロルの定理により $f'(c) = 0$ となる $c \in (\alpha, \beta)$ が存在する。しかし $f'(x) = 3x^2 + 1 > 0$ であるからこれは不可能であり、実数解はただ1つである)

- **3. 仮定の重要性**
  - Remark (ロルの定理の各仮定を外した反例：ロルの定理の3つの仮定はすべて本質的であり、いずれか1つでも欠けると定理は成り立ちません)
  - Example 2.1-5 (微分可能性を欠く例：$f(x) = x^{2/3}$ を $[-1, 1]$ で考える。$f$ は連続で $f(-1) = f(1) = 1$ をみたすが、$x \neq 0$ で $f'(x) = \dfrac{2}{3}x^{-1/3}$ は決して $0$ にならず、$x = 0$ では差分商 $h^{-1/3}$ が発散して微分可能でない。したがって $f'(c) = 0$ となる $c \in (-1, 1)$ は存在しない)

### §2.2 ラグランジュの平均値定理
**内容:** ロルの定理からの導出、単調性判定への応用

- **1. 平均値定理**
  - Theorem 2.2-1 (ラグランジュの平均値定理：関数 $f$ が閉区間 $[a, b]$ 上で連続であり、開区間 $(a, b)$ 上で微分可能であるとする。このとき、ある $c \in (a, b)$ が存在して、 $f'(c) = \frac{f(b) - f(a)}{b - a}$ が成り立つ)
  - Proof (端点 $(a, f(a))$ と $(b, f(b))$ を結ぶ直線（割線）の方程式は、 $\ell(x) = f(a) + \frac{f(b) - f(a)}{b - a}(x - a)$ である。補助関数 $g(x) = f(x) - \ell(x)$ を定義する)
  - Example 2.2-1 (中間点 $c$ の計算（二次関数）：$f(x) = x^2$ を $[1, 3]$ で考える。割線の傾きは $\dfrac{9 - 1}{3 - 1} = 4$ であり、$f'(c) = 2c = 4$ より $c = 2 \in (1, 3)$ を得る)
  - Example 2.2-2 (中間点 $c$ の計算（平方根）：$f(x) = \sqrt{x}$ を $[1, 4]$ で考える。割線の傾きは $\dfrac{2 - 1}{4 - 1} = \dfrac{1}{3}$ であり、$f'(c) = \dfrac{1}{2\sqrt{c}} = \dfrac{1}{3}$ より $c = \dfrac{9}{4} \in (1, 4)$ を得る)

- **2. 単調性への応用**
  - Corollary 2.2-1 (導関数の符号と単調性の厳密な証明：関数 $f$ が区間 $I$ 上で微分可能であるとする。 $f'(x) > 0$ が $I$ 上で成り立つならば、$f$ は $I$ 上で狭義単調増加。；$f'(x) < 0$ が $I$ 上で成り立つならば、$f$ は $I$ 上で狭義単調減少。；$f'(x) = 0$ が $I$ 上で成り立つならば、$f$ は $I$ 上で定数)
  - Proof ((1) $I$ 上の任意の2点 $x_1 < x_2$ をとる。$f$ は $[x_1, x_2]$ で連続、$(x_1, x_2)$ で微分可能であるから、平均値定理より、ある $c \in (x_1, x_2)$ が存在して $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$ となる)
  - Example 2.2-3 (単調性の判定：$f(x) = x - \sin x$ は、$f'(x) = 1 - \cos x \geq 0$ であり、等号が成り立つのは $x = 2n\pi$ の孤立した点のみである。そのため、任意の $x_1 < x_2$ に対して区間 $(x_1, x_2)$ のどこかで $f' > 0$ となり、平均値定理から $f(x_2) > f(x_1)$ が従う。よって $f$ は $\mathbb{R}$ 上で狭義単調増加である)
  - Example 2.2-4 (導関数から恒等式を導く：$x > 0$ で $g(x) = \arctan x + \arctan\dfrac{1}{x}$ とおくと、$g'(x) = \dfrac{1}{1 + x^2} + \dfrac{1}{1 + 1/x^2}\left(-\dfrac{1}{x^2}\right) = 0$ である。Corollary 2.2-1 (3) より $g$ は $(0, \infty)$ で定数であり、$g(1) = \dfrac{\pi}{4} + \dfrac{\pi}{4} = \dfrac{\pi}{2}$ から、$g(x) = \dfrac{\pi}{2}$ が成り立つ)

- **3. 等式・不等式の証明への応用**
  - Proposition 2.2-1 (平均値定理を用いた不等式の導出：任意の $x > 0$ に対して、次の不等式が成り立つ。 $\frac{x}{1 + x} < \ln(1 + x) < x$)
  - Proof ($f(t) = \ln(1 + t)$ とおく)
  - Example 2.2-5 (近似値の評価：$x = 0.1$ として Proposition 2.2-1 を用いると $\dfrac{0.1}{1.1} < \ln 1.1 < 0.1$、すなわち $0.0909\cdots < \ln 1.1 < 0.1$ を得る。つまり $\ln 1.1$ の値は $0.09$ より大きく $0.1$ より小さいと分かる)
  - Example 2.2-6 (正弦関数のリプシッツ評価：任意の実数 $x, y$ に対して $|\sin x - \sin y| \leq |x - y|$ が成り立つ。実際、$x \neq y$ のとき平均値定理より $\sin x - \sin y = \cos c \cdot (x - y)$ となる $c$ が存在し、$|\cos c| \leq 1$ であるから従う)
  - Remark (中間点を評価に置き換える発想：平均値定理の $f'(c)$ では、$c$ が区間のどこにあるかは分からないので、$f'$ の取りうる範囲（最大値・最小値や上界）を使って評価します。この発想は、次の章で扱うテイラーの定理の剰余項の評価にそのまま引き継がれます)

### §2.3 コーシーの平均値定理
**内容:** 定理の主張と証明、ロピタルの定理への橋渡し

- **1. コーシーの平均値定理**
  - Theorem 2.3-1 (コーシーの平均値定理：関数 $f, g$ が閉区間 $[a, b]$ 上で連続であり、開区間 $(a, b)$ 上で微分可能であり、さらに $g'(x) \neq 0$ が $(a, b)$ 上で成り立つとする。このとき、ある $c \in (a, b)$ が存在して、 $\frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)}$ が成り立つ。（ここで $g(b) \neq g(a)$ はロルの定理と $g'(x) \neq 0$ から保証される。）)
  - Proof (まず $g(b) \neq g(a)$ を確認する。もし $g(a) = g(b)$ ならば、ロルの定理より $g'(c) = 0$ となる $c \in (a, b)$ が存在し、仮定 $g'(x) \neq 0$ に矛盾する。ラグランジュの平均値定理の証明と同様に、補助関数を導入する)
  - Example 2.3-1 (中間点 $c$ の計算（多項式）：$f(x) = x^3$、$g(x) = x^2$ を $[1, 2]$ で考える。$g'(x) = 2x \neq 0$ は $(1, 2)$ で成り立つ。左辺は $\dfrac{8 - 1}{4 - 1} = \dfrac{7}{3}$、右辺は $\dfrac{3c^2}{2c} = \dfrac{3c}{2}$ であるから $c = \dfrac{14}{9} \in (1, 2)$ を得る)
  - Example 2.3-2 (中間点 $c$ の計算（三角関数）：$f(x) = \sin x$、$g(x) = \cos x$ を $[0, \tfrac{\pi}{2}]$ で考える。$g'(x) = -\sin x \neq 0$ は $(0, \tfrac{\pi}{2})$ で成り立つ。左辺は $\dfrac{1 - 0}{0 - 1} = -1$ であり、右辺は $\dfrac{\cos c}{-\sin c}$ であるから、$\cot c = 1$ より $c = \dfrac{\pi}{4}$ を得る)

- **2. ラグランジュの定理との関係**
  - Remark (コーシーの定理はラグランジュの定理の一般化：コーシーの平均値定理において $g(x) = x$ とおくと、$g'(x) = 1$, $g(b) - g(a) = b - a$ であるから、 $\frac{f'(c)}{1} = \frac{f(b) - f(a)}{b - a}$ となり、ラグランジュの平均値定理が復元されます)
  - Example 2.3-3 (仮定 $g'$ が $0$ にならないことの必要性：$f(x) = x^3$、$g(x) = x^2$ を $[-1, 1]$ で考える。$g(1) = g(-1) = 1$ であるから、コーシーの平均値定理の左辺 $\dfrac{f(1) - f(-1)}{g(1) - g(-1)}$ は分母が $0$ となって定義できない。これは $g'(0) = 0$ により $g' \neq 0$ の仮定が破れていることの現れである)

### §2.4 ロピタルの定理
**内容:** 不定形への応用と注意点

- **1. ロピタルの定理**
  - Theorem 2.4-1 (ロピタルの定理：$0/0$ 型：関数 $f, g$ が次の条件を満たすとする。 $f, g$ は $a$ を含むある区間（$a$ 自身を除く）で微分可能；$\displaystyle \lim_{x \to a} f(x) = \lim_{x \to a} g(x) = 0$；$g'(x) \neq 0$（$a$ の近くで $x \neq a$）；$\displaystyle \lim_{x \to a} \frac{f'(x)}{g'(x)}$ が存在する（有限値または $\pm\infty$）；このとき、 $\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$)
  - Proof ($x \to a+$ の場合を示す（$x \to a-$ も同様である）。$a$ が有限であるとし、$a$ の右側の区間 $(a, a + r)$ で $f, g$ が微分可能、$g' \neq 0$ とする)
  - Example 2.4-1 (ロピタルの定理を2回適用する例：$\displaystyle \lim_{x \to 0} \dfrac{e^x - 1 - x}{x^2}$ は $\dfrac{0}{0}$ 型である。分子分母を微分すると $\dfrac{e^x - 1}{2x}$ で、これも $\dfrac{0}{0}$ 型であるからもう一度微分して $\dfrac{e^x}{2} \to \dfrac{1}{2}$ を得る。各段階で $\dfrac{f'}{g'}$ の極限が存在する（最後の段階で $\dfrac{1}{2}$ に収束する）ことを確認したうえで、さかのぼって元の極限が $\dfrac{1}{2}$ であると結論する)
  - Theorem 2.4-2 (ロピタルの定理：$\infty/\infty$ 型：関数 $f, g$ が次の条件を満たすとする。 $f, g$ は $a$ の近くで微分可能（$a$ 自身を除く）；$\displaystyle \lim_{x \to a} |g(x)| = \infty$；$g'(x) \neq 0$；$\displaystyle \lim_{x \to a} \frac{f'(x)}{g'(x)} = L$ が存在する；このとき、 $\lim_{x \to a} \frac{f(x)}{g(x)} = L$ が成り立つ。 $a = \pm\infty$ の場合も同様に成立する)
  - Proof ($x \to a+$ の場合に $L$ が有限であるとして示す（他の場合も同様である）。任意の $\varepsilon > 0$ をとる)
  - Example 2.4-2 (無限大型の不定形：$\displaystyle \lim_{x \to \infty} \dfrac{x}{e^x}$ は $\dfrac{\infty}{\infty}$ 型であり、分子分母を微分した $\dfrac{1}{e^x} \to 0$ であるから、極限は $0$ である。また $\displaystyle \lim_{x \to \infty} \dfrac{\ln x}{x}$ も $\dfrac{\infty}{\infty}$ 型で、$\dfrac{1/x}{1} \to 0$ より極限は $0$ である。これらは、指数関数が多項式よりも速く、対数関数が多項式よりも遅く増大することを示している)

- **2. 他の不定形への変換**
  - Proposition 2.4-1 ($0 \cdot \infty$, $\infty - \infty$, $1^\infty$ 型への適用：ロピタルの定理は $\frac{0}{0}$ または $\frac{\infty}{\infty}$ 型にのみ直接適用できるが、他の不定形も適切な変形により帰着できる。 1. $0 \cdot \infty$ 型 $f(x) \to 0$, $g(x) \to \infty$ のとき、 $f(x) \cdot g(x) = \frac{f(x)}{1/g(x)} \quad \left(\frac{0}{0} \text{ 型}\right) \quad \text{または} \quad \frac{g(x)}{1/f(x)} \quad \left(\frac{\infty}{\infty} \text{ 型}\right)$ 2. $\infty - \infty$ 型 $f(x) \to \infty$, $g(x) \to \infty$ のとき、通分や因数分解などで $\frac{0}{0}$ または $\frac{\infty}{\infty}$ 型に変形する。 3. $1^\infty$, $0^0$, $\infty^0$ 型 $f(x)^{g(x)}$ の形の不定形は、対数をとって $\ln\bigl(f(x)^{g(x)}\bigr) = g(x) \ln f(x)$ と変形し、$0 \cdot \infty$ 型に帰着させる)
  - Proof ((1) $0 \cdot \infty$ 型。$f \to 0$、$g \to \infty$ のとき $\dfrac{1}{g} \to 0$ であるから、$fg = \dfrac{f}{1/g}$ は $\dfrac{0}{0}$ 型である。 (2) $\infty - \infty$ 型)
  - Example 2.4-3 (各種不定形の計算例：$1^\infty$ 型の例 $\displaystyle \lim_{x \to 0+} (1 + x)^{1/x}$ を求める。$y = (1 + x)^{1/x}$ とおくと、 $\ln y = \frac{\ln(1 + x)}{x}$ $x \to 0+$ で $\frac{0}{0}$ 型であるから、ロピタルの定理より $\lim_{x \to 0+} \frac{\ln(1 + x)}{x} = \lim_{x \to 0+} \frac{1/(1+x)}{1} = 1$ よって $\ln y \to 1$ であるから、$y \to e$ となり、$\displaystyle \lim_{x \to 0+} (1 + x)^{1/x} = e$ である)
  - Example 2.4-4 (べき型と無限大の差の不定形：$\displaystyle \lim_{x \to 0+} x^x = 1$ を示す。$x^x = \exp(x \ln x)$ であり、$x \ln x = \dfrac{\ln x}{1/x}$ は $\dfrac{\infty}{\infty}$ 型で、$\dfrac{1/x}{-1/x^2} = -x \to 0$ より $x \ln x \to 0$ である。よって $x^x \to e^0 = 1$ である。また $\displaystyle \lim_{x \to 0}\left(\dfrac{1}{\sin x} - \dfrac{1}{x}\right) = \lim_{x \to 0} \dfrac{x - \sin x}{x \sin x}$ は $\dfrac{0}{0}$ 型で、微分して $\dfrac{1 - \cos x}{\sin x + x\cos x}$、もう一度微分して $\dfrac{\sin x}{2\cos x - x\sin x} \to 0$ であるから、極限は $0$ である)

- **3. 適用できない場合**
  - Remark (極限が存在しない場合にロピタルの定理を誤適用する典型例：ロピタルの定理は「$\lim \frac{f'(x)}{g'(x)}$ が存在するならば」が前提です。この極限が存在しない場合に定理を使うと誤った結論に至ります)
  - Example 2.4-5 (ロピタルの定理が使えない場合の正しい計算：$\displaystyle \lim_{x \to 0} \dfrac{x^2\sin(1/x)}{\sin x}$ を考える。$\dfrac{0}{0}$ 型であるが、分子分母を微分した $\dfrac{2x\sin(1/x) - \cos(1/x)}{\cos x}$ は $x \to 0$ で極限をもたないので、ロピタルの定理は使えない。しかし $\dfrac{x^2\sin(1/x)}{\sin x} = \dfrac{x}{\sin x} \cdot x\sin\dfrac{1}{x}$ と書くと、$\dfrac{x}{\sin x} \to 1$（Example 1.2-5）、$\left|x\sin\dfrac{1}{x}\right| \leq |x| \to 0$ であるから、極限は $0$ である)

---

## Chapter 3: テイラーの定理
**テーマ:** 剰余項の評価、漸近展開

### §3.1 テイラーの定理の証明
**内容:** 積分剰余項形式・ラグランジュ剰余項形式の証明

- **1. テイラー多項式と剰余項**
  - Definition 3.1-1 (テイラー多項式・剰余項：関数 $f$ が点 $a$ の周りで $n$ 回微分可能であるとする。 $f$ の $a$ を中心とする $n$ 次テイラー多項式を $P_n(x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k = f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \quad \cdots + \frac{f^{(n)}(a)}{n!}(x-a)^n$ と定義する。また、剰余項（remainder）を $R_n(x) = f(x) - P_n(x)$ と定義する。すなわち $f(x) = P_n(x) + R_n(x)$ である。テイラー多項式は $f$ と $x = a$ で「$n$ 階微分まで一致する」ように設計された多項式であり、剰余項 $R_n(x)$ はその近似誤差を表す)
  - Example 3.1-1 (指数関数のテイラー多項式：$f(x) = e^x$、$a = 0$ では、すべての $k$ に対し $f^{(k)}(0) = 1$ であるから、$P_3(x) = 1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6}$ である。$x = 1$ を代入すると $P_3(1) = \dfrac{8}{3} \approx 2.667$ となり、$e \approx 2.718$ の近似値が得られる)
  - Example 3.1-2 (正弦関数の $\pi/2$ まわりのテイラー多項式：$f(x) = \sin x$、$a = \dfrac{\pi}{2}$ では、$f^{(k)}(\pi/2)$ は $k = 0, 1, 2, 3, 4$ に対して $1, 0, -1, 0, 1$ と循環する。したがって $P_4(x) = 1 - \dfrac{1}{2}\left(x - \dfrac{\pi}{2}\right)^2 + \dfrac{1}{24}\left(x - \dfrac{\pi}{2}\right)^4$ である)

- **2. ラグランジュ剰余項形式**
  - Theorem 3.1-1 (テイラーの定理：ラグランジュ剰余項：関数 $f$ が閉区間 $[a, x]$（または $[x, a]$）上で $n$ 回連続微分可能であり、開区間 $(a, x)$（または $(x, a)$）上で $n+1$ 回微分可能であるとする。このとき、$a$ と $x$ の間にある点 $c$ が存在して、 $R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}$ が成り立つ)
  - Proof (コーシーの平均値定理（Theorem 2.3-1）を繰り返し適用することで証明する。まず、$R_n(x) = f(x) - P_n(x)$ において、$R_n(a) = 0$ であることに注意する)
  - Example 3.1-3 (対数関数のラグランジュ剰余項：$f(x) = \ln(1 + x)$、$a = 0$、$n = 2$ では、$f'''(t) = \dfrac{2}{(1 + t)^3}$ であるから、$R_2(x) = \dfrac{f'''(c)}{3!}x^3 = \dfrac{x^3}{3(1 + c)^3}$ となる $c$ が $0$ と $x$ の間に存在する)
  - Example 3.1-4 (ネイピア数の上からの評価：$f(x) = e^x$、$a = 0$、$n = 2$、$x = 1$ とすると、$P_2(1) = \dfrac{5}{2}$、$R_2(1) = \dfrac{e^c}{6}$（$0 < c < 1$）である。$e = \dfrac{5}{2} + \dfrac{e^c}{6} < \dfrac{5}{2} + \dfrac{e}{6}$ より $\dfrac{5}{6}e < \dfrac{5}{2}$、すなわち $e < 3$ が得られる)

- **3. 積分剰余項形式**
  - Theorem 3.1-2 (テイラーの定理：積分剰余項：関数 $f$ が区間 $[a, x]$ 上で $n+1$ 回連続微分可能であるとする。このとき、 $R_n(x) = \frac{1}{n!} \int_a^x (x - t)^n f^{(n+1)}(t) \, dt$ が成り立つ)
  - Proof ($n$ に関する数学的帰納法で証明する。基底（$n = 0$）： $R_0(x) = f(x) - f(a) = \int_a^x f'(t) \, dt$ これは微分積分学の基本定理そのものであり、成立する。帰納段階（$n-1 \to n$）： $n-1$ のとき公式が成り立つと仮定する)
  - Example 3.1-5 (対数関数の積分剰余項：$f(x) = \ln(1 + x)$、$a = 0$、$n = 1$ のとき、$f''(t) = -\dfrac{1}{(1 + t)^2}$ であるから $R_1(x) = -\displaystyle\int_0^x \dfrac{x - t}{(1 + t)^2}\,dt$ である。$x = 1$ では、$\dfrac{1 - t}{(1 + t)^2} = \dfrac{2}{(1 + t)^2} - \dfrac{1}{1 + t}$ より $R_1(1) = -(1 - \ln 2) = \ln 2 - 1$ となり、$\ln 2 = P_1(1) + R_1(1) = 1 + (\ln 2 - 1)$ と確かに一致する)
  - Remark (2つの剰余項形式はどう使い分けるか：ラグランジュ剰余項と積分剰余項は、同じ「テイラーの定理」の異なる見方です。ラグランジュ剰余項は、$f^{(n+1)}$ の値域さえ見積もれば誤差の上界が簡単に得られるため、数値計算の誤差評価に便利です)

### §3.2 剰余項の評価と精度
**内容:** 剰余項の評価方法とテイラー近似の誤差見積もり

- **1. 剰余項の上からの評価**
  - Proposition 3.2-1 (ラグランジュ剰余項による近似誤差の上界：関数 $f$ が $a$ を含む区間 $I$ 上で $n+1$ 回微分可能であり、ある定数 $M_{n+1}$ が存在して、 $|f^{(n+1)}(t)| \leq M_{n+1} \quad (\forall t \in I)$ が成り立つとする。このとき、$x \in I$ に対して、 $|R_n(x)| = |f(x) - P_n(x)| \leq \frac{M_{n+1}}{(n+1)!}|x - a|^{n+1}$)
  - Proof (ラグランジュ剰余項（Theorem 3.1-1）より、 $R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}$ なる $c$ が $a$ と $x$ の間に存在する。 $c \in I$ であるから、仮定より $|f^{(n+1)}(c)| \leq M_{n+1}$ である)

- **2. 具体的な誤差評価**
  - Example 3.2-1 ($e$, $\sin x$, $\cos x$ のテイラー近似の誤差評価：1. $e$ の値の近似 $f(x) = e^x$ の $a = 0$ を中心とする $n$ 次マクローリン多項式で $e = f(1)$ を近似する。 $f^{(n+1)}(x) = e^x$ であるから、$0 \leq t \leq 1$ の範囲で $|f^{(n+1)}(t)| \leq e^1 < 3$ と評価できる。 $|R_n(1)| \leq \frac{3}{(n+1)!}$ 例えば $n = 9$ とすると、$|R_9(1)| \leq \frac{3}{10!} = \frac{3}{3628800} \approx 8.3 \times 10^{-7}$ であり、小数第6位まで正確な近似が得られる。 2. $\sin x$ の近似 $f(x) = \sin x$ では、すべての階数の導関数が $\pm\sin x$ または $\pm\cos x$ であるから、 $|f^{(n+1)}(t)| \leq 1$ が常に成り立つ。したがって、 $|R_n(x)| \leq \frac{|x|^{n+1}}{(n+1)!}$ この評価は $n \to \infty$ で $0$ に収束するため、 $\sin x$ のマクローリン級数はすべての実数 $x$ で収束する。 3. $\cos x$ の近似 $\sin x$ と同様に $|f^{(n+1)}(t)| \leq 1$ であるから、同じ誤差評価 $|R_n(x)| \leq \frac{|x|^{n+1}}{(n+1)!}$ が成り立ち、 $\cos x$ のマクローリン級数もすべての実数で収束する)
  - Example 3.2-2 (正弦関数の近似誤差：$\sin 0.5$ を $P_5(0.5) = 0.5 - \dfrac{0.5^3}{6} + \dfrac{0.5^5}{120}$ で近似する。$|\sin^{(6)}| \leq 1$ であるから、Proposition 3.2-1 より誤差は $\dfrac{0.5^6}{6!} = \dfrac{0.015625}{720} < 2.2 \times 10^{-5}$ である)
  - Example 3.2-3 (必要な次数の見積もり：$\cos 1$ を誤差 $10^{-6}$ 以内で近似するのに必要な次数を求める。$|R_n(1)| \leq \dfrac{1}{(n + 1)!}$ であり、$9! = 362880 < 10^6 < 10! = 3628800$ であるから、$n = 9$ とすれば十分である（$\cos$ のマクローリン多項式では $P_8 = P_9$ なので、実際には8次の項まで計算すればよい）)
  - Proposition 3.2-2 (階乗の優越：任意の実数 $r$ に対して $\displaystyle\lim_{n \to \infty} \dfrac{r^n}{n!} = 0$ である。したがって、$e^x$、$\sin x$、$\cos x$ のマクローリン多項式の剰余項 $R_n(x)$ は、任意の $x$ に対し $n \to \infty$ で $0$ に収束する)
  - Proof (自然数 $N$ を $N > 2|r|$ となるようにとる)
  - Example 3.2-4 (階乗の優越の数値的な様子：$r = 10$ のとき、$\dfrac{10^n}{n!}$ は $n = 9, 10$ で最大値 $\dfrac{10^{10}}{10!} \approx 2755.7$ をとり、その後は急速に減少して、$n = 30$ では約 $3.8 \times 10^{-3}$ となる。$|r|$ が大きいと、項が減り始めるまでにある程度の次数が必要であるが、その後は階乗が圧倒的に速く増大するため、必ず $0$ に収束する)
  - Remark ($(n+1)!$ の威力——多項式近似はなぜ「良い」のか：誤差評価 $\frac{M|x-a|^{n+1}}{(n+1)!}$ において、階乗 $(n+1)!$ の成長速度は $|x-a|^{n+1}$ の成長速度をはるかに上回ります)

### §3.3 マクローリン展開と収束半径
**内容:** 代表的な関数のマクローリン展開と収束半径

- **1. 主要な関数のマクローリン展開**
  - Theorem 3.3-1 (指数関数・三角関数のマクローリン展開：すべての実数 $x$ に対して、次の展開が成り立つ。 $e^x = \sum_{n=0}^{\infty} \dfrac{x^n}{n!} = 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots$ $\sin x = \sum_{n=0}^{\infty} \dfrac{(-1)^n}{(2n + 1)!}x^{2n+1} = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots$ $\cos x = \sum_{n=0}^{\infty} \dfrac{(-1)^n}{(2n)!}x^{2n} = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots$)
  - Proof ($f$ を $e^x$、$\sin x$、$\cos x$ のいずれかとし、$a = 0$ のテイラー多項式 $\displaystyle P_n(x) = \sum_{k=0}^{n} \dfrac{f^{(k)}(0)}{k!}x^k$ を考える)
  - Example 3.3-1 (展開式の利用：$e^{-x^2}$ の展開は、$e^t$ の展開に $t = -x^2$ を代入して $1 - x^2 + \dfrac{x^4}{2} - \dfrac{x^6}{6} + \cdots$ となる。これを項別に積分すると $\displaystyle \int_0^1 e^{-x^2}dx = 1 - \dfrac{1}{3} + \dfrac{1}{10} - \dfrac{1}{42} + \cdots$ であり、4項までの和は約 $0.7429$ である（初等関数で表せない積分の近似値が得られる）)
  - Example 3.3-2 (オイラーの公式の導出：$e^t$ の展開に $t = ix$（$i$ は虚数単位）を代入すると、$e^{ix} = \sum \dfrac{(ix)^n}{n!}$ である。$i^2 = -1$、$i^3 = -i$、$i^4 = 1$ を使って偶数次の項と奇数次の項に分けると、$e^{ix} = \left(1 - \dfrac{x^2}{2!} + \cdots\right) + i\left(x - \dfrac{x^3}{3!} + \cdots\right) = \cos x + i\sin x$ となる)

- **2. 対数関数・幾何級数・二項級数**
  - Theorem 3.3-2 (幾何級数と対数関数の展開：$|x| < 1$ のとき $\dfrac{1}{1 - x} = \displaystyle\sum_{n=0}^{\infty} x^n$ であり、$-1 < x \leq 1$ のとき $\ln(1 + x) = \displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{n}x^n$ である)
  - Proof (幾何級数。$\displaystyle S_n = \sum_{k=0}^{n} x^k$ とおくと $(1 - x)S_n = 1 - x^{n+1}$ である。$|x| < 1$ のとき $x^{n+1} \to 0$ であるから $S_n \to \dfrac{1}{1 - x}$ である。対数関数)
  - Example 3.3-3 ($\ln 2$ の級数表示：$x = 1$ を代入すると $\ln 2 = 1 - \dfrac{1}{2} + \dfrac{1}{3} - \dfrac{1}{4} + \cdots$ を得る。交代級数であるから、部分和の誤差は最初に省略した項の大きさ以下であり、たとえば4項までの和は $\dfrac{7}{12} \approx 0.583$ で、$\ln 2 \approx 0.693$ との差は $\dfrac{1}{5}$ 以下である。収束は遅く、実用的な計算には向かない)
  - Theorem 3.3-3 (二項級数：任意の実数 $\alpha$ と $|x| < 1$ に対して、$(1 + x)^\alpha = \displaystyle\sum_{n=0}^{\infty}\binom{\alpha}{n}x^n$ が成り立つ。ここで $\dbinom{\alpha}{n} = \dfrac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!}$（$\dbinom{\alpha}{0} = 1$）は一般化二項係数である)
  - Proof ($\displaystyle S(x) = \sum_{n=0}^{\infty}\binom{\alpha}{n}x^n$ とおく)
  - Example 3.3-4 (平方根の展開：$\alpha = \dfrac{1}{2}$ のとき、$\dbinom{1/2}{2} = -\dfrac{1}{8}$、$\dbinom{1/2}{3} = \dfrac{1}{16}$ であるから $\sqrt{1 + x} = 1 + \dfrac{x}{2} - \dfrac{x^2}{8} + \dfrac{x^3}{16} - \cdots$ である。$x = 0.1$ を代入して4項までとると $\sqrt{1.1} \approx 1 + 0.05 - 0.00125 + 0.0000625 = 1.0488125$ を得る（真の値は $1.0488088\cdots$）)

- **3. 収束半径の計算**
  - Proposition 3.3-1 (コーシー＝アダマールの公式による収束半径：べき級数 $\displaystyle \sum_{n=0}^{\infty} a_n x^n$ の収束半径 $R$ は、次のいずれかの方法で求められる。（1）コーシー＝アダマールの公式： $\frac{1}{R} = \limsup_{n \to \infty} |a_n|^{1/n}$ （2）ダランベールの判定法（比の判定法）：極限が存在する場合、 $\frac{1}{R} = \lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right|$ ここで $1/R = 0$ は $R = \infty$ を、$1/R = \infty$ は $R = 0$ を意味する。べき級数は $|x| < R$ で絶対収束し、$|x| > R$ で発散する)
  - Proof ($\displaystyle \rho = \limsup_{n \to \infty}|a_n|^{1/n}$ とおく)
  - Example 3.3-5 (ダランベールの判定法による収束半径の計算：$\displaystyle e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}$ の収束半径を求める。 $a_n = \frac{1}{n!}$ であるから、 $\lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right| = \lim_{n \to \infty} \frac{n!}{(n+1)!} = \lim_{n \to \infty} \frac{1}{n+1} = 0$ したがって $1/R = 0$、すなわち $R = \infty$ であり、すべての実数で収束する)
  - Example 3.3-6 (様々な収束半径：$\ln(1 + x)$ の展開では $\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{n}{n + 1} \to 1$ より $R = 1$、$\sum n!\,x^n$ では $\left|\dfrac{a_{n+1}}{a_n}\right| = n + 1 \to \infty$ より $R = 0$ である。 $\displaystyle \dfrac{1}{1 + x^2} = \sum_{n=0}^{\infty}(-1)^n x^{2n}$ では、奇数次の係数が $0$ で比の判定法は使えないが、$|a_n|^{1/n}$ の上極限は $1$ であるから、コーシー＝アダマールの公式より $R = 1$ である。実数全体で滑らかな関数でも収束半径が $1$ に制限されることがある)
  - Remark (収束半径が有限な場合の意味 —— 関数と級数の「境界」：$\ln(1+x)$ の収束半径が $R = 1$ であることは、$x = -1$ で $\ln(1+x)$ が定義されない（$\ln 0 = -\infty$）ことと深く関係しています)

### §3.4 テイラー展開の応用
**内容:** 不定形の評価、不等式の証明、最適化問題への応用

- **1. 不定形の評価**
  - Proposition 3.4-1 (テイラー展開を用いた不定形の極限計算：$f$、$g$ が $a$ の近くで $f(x) = c(x - a)^k + o\bigl((x - a)^k\bigr)$、$g(x) = d(x - a)^l + o\bigl((x - a)^l\bigr)$（$c, d \neq 0$、$k, l$ は非負整数）と書けるとき、$x \to a$ で $\dfrac{f(x)}{g(x)}$ の挙動は最低次の項の比で決まる。すなわち、$k = l$ ならば $\dfrac{f}{g} \to \dfrac{c}{d}$、$k > l$ ならば $\dfrac{f}{g} \to 0$ である（$k < l$ のときは $\left|\dfrac{f}{g}\right| \to \infty$）)
  - Proof (仮定より、$x \to a$ のとき $\dfrac{f(x)}{(x - a)^k} \to c$、$\dfrac{g(x)}{(x - a)^l} \to d \neq 0$ である)
  - Example 3.4-1 (テイラー展開による不定形の計算：$\displaystyle \lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$ を求める（$\frac{0}{0}$ 型）。分子をマクローリン展開すると、 $e^x - 1 - x = \left(1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots\right) - 1 - x = \frac{x^2}{2} + \frac{x^3}{6} + \cdots$ したがって、 $\frac{e^x - 1 - x}{x^2} = \frac{\frac{x^2}{2} + \frac{x^3}{6} + \cdots}{x^2} = \frac{1}{2} + \frac{x}{6} + \cdots \to \frac{1}{2}$ ロピタルの定理を2回使っても求められるが、テイラー展開を使うと一度の計算で済む。特に、ロピタルの定理を何度も繰り返す必要がある場合にはテイラー展開の方が遥かに効率的である)
  - Example 3.4-2 (高次の項の比較による極限：$\displaystyle \lim_{x \to 0}\dfrac{\sin x - x + x^3/6}{x^5}$ を求める。$\sin x = x - \dfrac{x^3}{6} + \dfrac{x^5}{120} + o(x^5)$ であるから、分子は $\dfrac{x^5}{120} + o(x^5)$ であり、$k = l = 5$ で極限は $\dfrac{1}{120}$ である。ロピタルの定理では5回の微分が必要になる)
  - Example 3.4-3 (テイラー展開を用いたもう一つの例：$\displaystyle \lim_{x \to 0}\dfrac{e^x - \cos x - x}{x^2}$ を求める。$e^x = 1 + x + \dfrac{x^2}{2} + o(x^2)$、$\cos x = 1 - \dfrac{x^2}{2} + o(x^2)$ であるから、$e^x - \cos x - x = x^2 + o(x^2)$ となり、極限は $1$ である)

- **2. 不等式の証明**
  - Proposition 3.4-2 (テイラーの定理による基本的な不等式：次の不等式が成り立つ。すべての実数 $x$ に対して $e^x \geq 1 + x$。；すべての実数 $x$ に対して $\cos x \geq 1 - \dfrac{x^2}{2}$。；$x \geq 0$ に対して $x - \dfrac{x^3}{6} \leq \sin x \leq x$)
  - Proof ($e^x$：$n = 1$ のラグランジュ剰余項より $e^x = 1 + x + \dfrac{e^c}{2}x^2$（$c$ は $0$ と $x$ の間）であり、$e^c > 0$ であるから $e^x \geq 1 + x$ である)
  - Example 3.4-4 (不等式の数値による確認：$x = 1$ では $1 - \dfrac{1}{6} = 0.8333\cdots \leq \sin 1 = 0.8415\cdots \leq 1$ であり、$\cos 1 = 0.5403\cdots \geq 1 - \dfrac{1}{2} = 0.5$、$e = 2.718\cdots \geq 2$ が成り立つ)

- **3. 極値判定への応用**
  - Proposition 3.4-3 (高階テイラー展開による極値の判定：$f$ が $a$ の近くで $m$ 回連続微分可能で、$f'(a) = f''(a) = \cdots = f^{(m-1)}(a) = 0$、$f^{(m)}(a) \neq 0$ をみたすとする。このとき次が成り立つ。 $m$ が偶数で $f^{(m)}(a) > 0$ ならば、$f$ は $a$ で極小値をとる。；$m$ が偶数で $f^{(m)}(a) < 0$ ならば、$f$ は $a$ で極大値をとる。；$m$ が奇数ならば、$f$ は $a$ で極値をとらない)
  - Proof (仮定より $P_{m-1}(x) = f(a)$ であるから、Theorem 3.1-1 の剰余項で $n = m - 1$ とすると、$a$ の近くの $x$ に対して $f(x) - f(a) = \dfrac{f^{(m)}(c)}{m!}(x - a)^m$ となる $c$ が $a$ と $x$ の間に存在する)
  - Example 3.4-5 (高階導関数による判定：$f(x) = x^4$ は $f'(0) = f''(0) = f'''(0) = 0$、$f^{(4)}(0) = 24 > 0$ であり、$m = 4$ は偶数なので $x = 0$ で極小である。$f(x) = -x^6$ は $m = 6$ で $f^{(6)}(0) = -720 < 0$ であるから極大である。$f(x) = x^3$ は $m = 3$ が奇数であるから $x = 0$ で極値をとらない)
  - Remark (なぜ「$2n$ 階」なのか——奇数階では判定できない：もし最初にゼロでなくなる導関数の次数が奇数（$2n-1$ 次）の場合はどうなるでしょうか？このとき $(x - a)^{2n-1}$ は $x > a$ で正、$x < a$ で負であるため、 $f(x) - f(a)$ は $a$ の左右で符号が変わります)
  - Remark (テイラー展開が使えない例：$f(x) = e^{-1/x^2}$（$x \neq 0$）、$f(0) = 0$ は $x = 0$ で最小値をとりますが、$x = 0$ での微分係数はすべての階数で $0$ になることが知られています)

### §3.5 漸近展開
**内容:** ランダウの記号と漸近展開の定義、一意性と計算例

- **1. ランダウの記号**
  - Definition 3.5-1 (ランダウの記号：$g(x) \neq 0$ が $a$ の近く（$a$ は実数または $\pm\infty$）で成り立つとする。 (1) $f(x)/g(x) \to 0$（$x \to a$）のとき $f = o(g)$ と書く。 (2) $a$ の近くで $|f(x)| \leq C |g(x)|$ となる定数 $C$ があるとき $f = O(g)$ と書く。 (3) $f(x)/g(x) \to 1$ のとき $f \sim g$ と書き、$f$ と $g$ は漸近的に等しい（asymptotically equivalent）という。 $o$、$O$ をランダウの記号（Landau symbol）という)
  - Example 3.5-1 (記号の使い方：$x \to 0$ では $\sin x - x = O(x^3)$、$\sin x - x = o(x^2)$、$\sin x \sim x$ である。$x \to \infty$ では $x^2 + 3x = O(x^2)$、$x^2 + 3x \sim x^2$、$\log x = o(x)$ である)

- **2. 漸近展開の定義と一意性**
  - Definition 3.5-2 (漸近展開：$\varphi_0, \varphi_1, \varphi_2, \ldots$ が各 $n$ で $\varphi_{n+1} = o(\varphi_n)$（$x \to a$）を満たすとする。このとき、すべての $N$ について次が成り立つならば、$f$ は漸近展開（asymptotic expansion）をもつといい、$\displaystyle f \sim \sum c_n \varphi_n$ と書く。 $f(x) = \sum_{n=0}^{N} c_n \varphi_n(x) + o(\varphi_N(x))$)
  - Example 3.5-2 (テイラー展開は漸近展開：$f$ が $0$ の近くで $C^{\infty}$ 級のとき、テイラーの定理により $\displaystyle f(x) = \sum_{n=0}^{N} f^{(n)}(0) x^n / n! + o(x^N)$ である。よって $\varphi_n = x^n$ についての漸近展開が得られる。テイラー級数が収束しなくても、この関係は成り立つ)
  - Theorem 3.5-1 (係数の一意性：$\displaystyle f \sim \sum c_n \varphi_n$ のとき、係数は次の漸化式で定まる。 $c_N = \lim_{x \to a} \frac{f(x) - \sum_{n < N} c_n \varphi_n(x)}{\varphi_N(x)}$)
  - Proof (定義の式を変形すると、分子は $c_N \varphi_N(x) + o(\varphi_N(x))$ である。$\varphi_N$ で割って $x \to a$ とすると $c_N$ になる。$c_0$ から順に定まるので、係数は一意である)
  - Example 3.5-3 (指数的に小さい項：$x \to +0$ で $\varphi_n = x^n$ とする。$e^{-1/x} = o(x^N)$ がすべての $N$ で成り立つので、$f(x)$ と $f(x) + e^{-1/x}$ は同じ漸近展開をもつ)

- **3. 収束しない漸近展開**
  - Example 3.5-4 (指数積分型の関数：$x > 0$ に対し $\displaystyle F(x) = \int_0^{\infty} e^{-t} / (x + t)\, dt$ とする。部分積分を繰り返すと、次の式を得る。 $F(x) = \sum_{n=0}^{N-1} \frac{(-1)^n n!}{x^{n+1}} + R_N(x), R_N(x) = (-1)^N N! \int_0^{\infty} \frac{e^{-t}\, dt}{(x + t)^{N+1}}$ $|R_N(x)| \leq N! / x^{N+1}$ なので、$x \to \infty$ で漸近展開 $\displaystyle F(x) \sim \sum (-1)^n n! / x^{n+1}$ が成り立つ。この級数は、どの $x$ でも項が $0$ に近づかないので発散する)
  - Remark (最良の打ち切り：発散する漸近展開では、項を増やすほど良くなるわけではありません。上の例では、項の大きさ $n!/x^{n+1}$ は $n$ が $x$ 程度になるまで減少し、その後は増加します。最も小さい項の手前で打ち切るのが、よい近似を得るこつです)

---

## Chapter 4: 多変数関数の理論
**テーマ:** 全微分可能性の厳密な定義

### §4.1 多変数関数の極限と連続性
**内容:** 多変数の極限定義、方向依存性による反例

- **1. 多変数関数の極限**
  - Definition 4.1-1 (2変数関数の極限：$\varepsilon$-$\delta$ による定義：2変数関数 $f(x, y)$ が点 $(a, b)$ の近くで定義されているとする。このとき、 $\lim_{(x,y) \to (a,b)} f(x,y) = L$ であるとは、次の条件が成り立つことをいう： $\forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \; 0 < \sqrt{(x-a)^2 + (y-b)^2} < \delta \implies |f(x,y) - L| < \varepsilon$ すなわち、点 $(x, y)$ が $(a, b)$ を中心とする半径 $\delta$ の開円板の中にある限り（ただし中心自身を除く）、$f(x, y)$ は $L$ から $\varepsilon$ 以内に収まる、ということである)
  - Example 4.1-1 (極限の $\varepsilon$-$\delta$ による証明：$\displaystyle \lim_{(x,y) \to (0,0)}\dfrac{x^2y}{x^2 + y^2} = 0$ を示す。$x^2 \leq x^2 + y^2$ より $\left|\dfrac{x^2y}{x^2 + y^2}\right| \leq |y| \leq \sqrt{x^2 + y^2}$ である。$\varepsilon > 0$ に対し $\delta = \varepsilon$ とおくと、$0 < \sqrt{x^2 + y^2} < \delta$ ならば $\left|\dfrac{x^2y}{x^2 + y^2} - 0\right| < \varepsilon$ となる)
  - Example 4.1-2 (極座標による極限の評価：$\displaystyle \lim_{(x,y) \to (0,0)}\dfrac{x^3 + y^3}{x^2 + y^2} = 0$ を示す。$x = r\cos\theta$、$y = r\sin\theta$（$r = \sqrt{x^2 + y^2}$）とおくと、$\dfrac{x^3 + y^3}{x^2 + y^2} = r(\cos^3\theta + \sin^3\theta)$ であり、$|\cos^3\theta + \sin^3\theta| \leq 2$ であるから、絶対値は $2r$ 以下である。これは角度 $\theta$ によらないので、$r \to 0$ のとき $0$ に収束する)

- **2. 1変数との本質的な違い**
  - Remark (多変数極限は「あらゆる経路」で一致する必要がある：1変数関数では、左極限と右極限が一致すれば極限が存在しました。しかし2変数では、$(x, y) \to (a, b)$ への近づき方は無数にあります)
  - Proposition 4.1-1 (経路による極限の非存在の判定：$(a, b)$ に近づく2つの経路 $C_1, C_2$（それぞれ $(a, b)$ を端点にもつ曲線で、$(a, b)$ 自身は含まない）に沿って $f$ の極限をとったとき、極限値が異なる、またはどちらかが存在しないならば、$\displaystyle \lim_{(x,y) \to (a,b)} f(x,y)$ は存在しない)
  - Proof ($\displaystyle \lim_{(x,y) \to (a,b)} f(x,y) = L$ が存在すると仮定する)
  - Example 4.1-3 (直線極限が存在するが多変数極限が存在しない例：次の関数を考える。 $f(x, y) = \frac{xy}{x^2 + y^2} \quad ((x, y) \neq (0, 0))$ $(x, y) \to (0, 0)$ における極限が存在するかを調べる。 x 軸に沿ったアプローチ（$y = 0$）： $f(x, 0) = \frac{x \cdot 0}{x^2 + 0^2} = 0 \to 0$ y 軸に沿ったアプローチ（$x = 0$）： $f(0, y) = \frac{0 \cdot y}{0^2 + y^2} = 0 \to 0$ 直線 $y = x$ に沿ったアプローチ： $f(x, x) = \frac{x \cdot x}{x^2 + x^2} = \frac{x^2}{2x^2} = \frac{1}{2}$ x 軸・y 軸方向では $0$ に近づくが、直線 $y = x$ に沿うと $\frac{1}{2}$ に近づく。異なる経路で異なる極限値が得られたため、$\displaystyle \lim_{(x,y)\to(0,0)} f(x,y)$ は存在しない。この例は、「座標軸方向の極限を調べただけでは不十分」という教訓を与えてくれる)
  - Example 4.1-4 (すべての直線に沿って極限が存在するが極限は存在しない例：$f(x,y) = \dfrac{xy^2}{x^2 + y^4}$ $((x,y) \neq (0,0))$ を考える。直線 $x = my$ に沿っては $f(my, y) = \dfrac{my^3}{m^2y^2 + y^4} = \dfrac{my}{m^2 + y^2} \to 0$（$m \neq 0$）、軸 $x = 0$ および $y = 0$ に沿っては $f \equiv 0$ である。一方、放物線 $x = y^2$ に沿うと $f(y^2, y) = \dfrac{y^4}{2y^4} = \dfrac{1}{2}$ であるから、Proposition 4.1-1 より $\displaystyle \lim_{(x,y) \to (0,0)} f$ は存在しない)

- **3. 連続性の定義**
  - Definition 4.1-2 (多変数関数の連続性：2変数関数 $f(x, y)$ が点 $(a, b)$ で連続であるとは、 $\lim_{(x,y) \to (a,b)} f(x,y) = f(a,b)$ が成り立つことをいう。すなわち、$\varepsilon$-$\delta$ の言葉で書けば： $\forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \; \sqrt{(x-a)^2 + (y-b)^2} < \delta \implies |f(x,y) - f(a,b)| < \varepsilon$ （極限の定義とは異なり、$(x, y) = (a, b)$ を除外する必要はない。）)
  - Example 4.1-5 (連続性の判定：$f(x,y) = \dfrac{x^2y}{x^2 + y^2}$ $((x,y) \neq (0,0))$、$f(0,0) = 0$ は、Example 4.1-1 より $\displaystyle \lim_{(x,y) \to (0,0)} f = 0 = f(0,0)$ なので原点で連続である。一方 $g(x,y) = \dfrac{xy}{x^2 + y^2}$ $((x,y) \neq (0,0))$、$g(0,0) = 0$ では、直線 $y = x$ に沿って $g = \dfrac{1}{2}$ であり、極限が存在しないので原点で連続でない)
  - Proposition 4.1-2 (多変数連続関数の演算と合成：$f, g$ が $(a, b)$ で連続ならば、$f \pm g$、$fg$、$g(a, b) \neq 0$ のとき $\dfrac{f}{g}$ は $(a, b)$ で連続である。また、$\varphi$ が $f(a, b)$ で連続な1変数関数ならば、$\varphi \circ f$ は $(a, b)$ で連続である。さらに、$(x, y) \mapsto x$、$(x, y) \mapsto y$ は連続である)
  - Proof (座標関数について、$|x - a| \leq \sqrt{(x - a)^2 + (y - b)^2}$ であるから、$\delta = \varepsilon$ とすれば連続性の条件が成り立つ。$y$ も同様である。和・積・商の連続性は、Theorem 1.2-2 の証明と同じである)
  - Example 4.1-6 (連続性を段階的に確認する：$f(x,y) = \dfrac{\sin(xy)}{1 + x^2 + y^2}$ は $\mathbb{R}^2$ 上で連続である。座標関数 $x, y$ が連続であるから、積 $xy$ は連続であり、$\sin$ が連続であるから合成 $\sin(xy)$ は連続である。分母 $1 + x^2 + y^2$ は連続で常に $1$ 以上であるから、商も連続である)

### §4.2 偏微分と方向微分
**内容:** 定義と計算、偏微分可能だが連続でない反例

- **1. 偏導関数の定義**
  - Definition 4.2-1 (偏導関数：2変数関数 $f(x, y)$ の点 $(a, b)$ における $x$ に関する偏導関数（偏微分）を $\frac{\partial f}{\partial x}(a, b) = \lim_{h \to 0} \frac{f(a + h, b) - f(a, b)}{h}$ と定義する。同様に、$y$ に関する偏導関数を $\frac{\partial f}{\partial y}(a, b) = \lim_{h \to 0} \frac{f(a, b + h) - f(a, b)}{h}$ と定義する。これらはそれぞれ、他の変数を固定して1変数関数と見たときの通常の微分係数に他ならない)
  - Example 4.2-1 (偏導関数の計算：$f(x,y) = x^2y + \sin(xy)$ では、$y$ を定数とみなして $x$ で微分すると $f_x = 2xy + y\cos(xy)$、$x$ を定数とみなして $y$ で微分すると $f_y = x^2 + x\cos(xy)$ である。点 $(1, 0)$ では $f_x(1, 0) = 0$、$f_y(1, 0) = 1 + 1 = 2$ である)

- **2. 方向微分**
  - Definition 4.2-2 (方向微分：単位ベクトル $\boldsymbol{u} = (u_1, u_2)$ （$|\boldsymbol{u}| = 1$）の方向への $f$ の点 $(a, b)$ における方向微分を $D_{\boldsymbol{u}} f(a, b) = \lim_{t \to 0} \frac{f(a + tu_1, \, b + tu_2) - f(a, b)}{t}$ と定義する。偏導関数は方向微分の特殊な場合であり、 $\boldsymbol{u} = (1, 0)$ のとき $D_{\boldsymbol{u}} f = \frac{\partial f}{\partial x}$、 $\boldsymbol{u} = (0, 1)$ のとき $D_{\boldsymbol{u}} f = \frac{\partial f}{\partial y}$ となる)
  - Example 4.2-2 (方向微分の計算：$f(x,y) = x^2 + xy$ の点 $(1, 1)$ での $\boldsymbol{u} = \left(\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)$ 方向の方向微分を、定義に従って求める。$f\left(1 + \dfrac{t}{\sqrt{2}}, 1 + \dfrac{t}{\sqrt{2}}\right) = 2\left(1 + \dfrac{t}{\sqrt{2}}\right)^2$ であるから、$\dfrac{d}{dt}$ を $t = 0$ で評価して $D_{\boldsymbol{u}}f(1,1) = 2 \cdot 2 \cdot \dfrac{1}{\sqrt{2}} = 2\sqrt{2}$ を得る)

- **3. 偏微分可能だが連続でない例**
  - Example 4.2-3 (偏微分可能だが原点で連続でない関数の例：次の関数を考える。 $f(x, y) = \begin{cases} \dfrac{x^2 y}{x^4 + y^2} & (x, y) \neq (0, 0) \\ 0 & (x, y) = (0, 0) \end{cases}$ 偏微分の存在： $\frac{\partial f}{\partial x}(0, 0) = \lim_{h \to 0} \frac{f(h, 0) - f(0, 0)}{h} = \lim_{h \to 0} \frac{0}{h} = 0$ $\frac{\partial f}{\partial y}(0, 0) = \lim_{h \to 0} \frac{f(0, h) - f(0, 0)}{h} = \lim_{h \to 0} \frac{0}{h} = 0$ 両方の偏導関数が存在し、値は $0$ である。連続性の不成立：経路 $y = x^2$ に沿って原点に近づくと、 $f(x, x^2) = \frac{x^2 \cdot x^2}{x^4 + x^4} = \frac{x^4}{2x^4} = \frac{1}{2}$ 一方 $f(0, 0) = 0$ であるから、$f$ は原点で連続ではない。この例は衝撃的である。1変数では「微分可能ならば連続」が成り立ちましたが（Theorem 1.4-1）、多変数では偏微分可能であっても連続性すら保証されないのである。この事実こそ、次節で「全微分可能性」というより強い概念を導入する動機となる)

- **4. 勾配ベクトル**
  - Definition 4.2-3 (勾配ベクトル $\nabla f$：2変数関数 $f(x, y)$ が偏微分可能であるとき、偏導関数を成分とするベクトル $\nabla f(a, b) = \left( \frac{\partial f}{\partial x}(a, b), \, \frac{\partial f}{\partial y}(a, b) \right)$ を $f$ の点 $(a, b)$ における勾配（gradient）と呼ぶ。 $\nabla$ は「ナブラ」と読む。もし $f$ が全微分可能（次節で定義）であれば、方向微分は勾配との内積で表される： $D_{\boldsymbol{u}} f(a, b) = \nabla f(a, b) \cdot \boldsymbol{u}$ この公式から、勾配 $\nabla f$ の方向が $f$ の値が最も急激に増加する方向であることがわかる（コーシー＝シュワルツの不等式より、内積は $\boldsymbol{u}$ が $\nabla f$ と同じ方向のとき最大）)
  - Example 4.2-4 (勾配の計算：$f(x,y) = x^2 + 3y^2$ の点 $(1, 1)$ における勾配は $\nabla f(1,1) = (2, 6)$ である。$f$ の点 $(1,1)$ を通る等高線 $x^2 + 3y^2 = 4$ では、両辺を $x$ で微分して $2x + 6yy' = 0$ より、接線の傾きは $y' = -\dfrac{x}{3y} = -\dfrac{1}{3}$ であり、方向ベクトル $(3, -1)$ は $\nabla f = (2, 6)$ と内積 $6 - 6 = 0$ をもつ。すなわち勾配は等高線に直交している)
  - Remark (偏微分だけでは足りない理由：偏導関数は座標軸方向の情報しかもたないため、斜めの方向の挙動を制御できません。Example 4.2-1 のように、座標軸方向の変化率が存在しても、原点を斜めに横切る経路上では関数が飛んでしまうことがあります)

### §4.3 全微分可能性の定義
**内容:** 線形近似の存在としての定義、偏微分との関係

- **1. 全微分可能性の定義**
  - Definition 4.3-1 (全微分可能性：2変数関数 $f(x, y)$ が点 $(a, b)$ で全微分可能であるとは、定数 $A, B$ が存在して、 $f(a + h, b + k) = f(a, b) + Ah + Bk + \varepsilon(h, k)$ ただし $\varepsilon(h, k)$ は $(h, k) \to (0, 0)$ のとき、 $\lim_{(h,k) \to (0,0)} \frac{\varepsilon(h, k)}{\sqrt{h^2 + k^2}} = 0$ を満たすことをいう。直感的には、$f(a+h, b+k)$ を $f(a,b) + Ah + Bk$ という1次式で近似したとき、その近似誤差 $\varepsilon(h,k)$ が $|(h,k)|$ よりも速く$0$に近づく（高次の無限小である）ことを意味する)
  - Example 4.3-1 (二次関数の全微分可能性：$f(x,y) = x^2 + y^2$ は、任意の点 $(a, b)$ で全微分可能である。$f(a + h, b + k) - f(a, b) = 2ah + 2bk + (h^2 + k^2)$ であるから、$A = 2a$、$B = 2b$、$\varepsilon(h,k) = h^2 + k^2$ とおくと、$\dfrac{\varepsilon(h,k)}{\sqrt{h^2 + k^2}} = \sqrt{h^2 + k^2} \to 0$ となる)
  - Definition 4.3-2 (全微分：$f$ が点 $(a, b)$ で全微分可能であるとき、1次の近似部分 $df = A \, dx + B \, dy = \frac{\partial f}{\partial x}(a,b) \, dx + \frac{\partial f}{\partial y}(a,b) \, dy$ を $f$ の点 $(a, b)$ における全微分と呼ぶ。ここで $dx = h$、$dy = k$ は独立な増分変数である)
  - Example 4.3-2 (全微分による近似値の計算：$f(x,y) = \sqrt{x^2 + y^2}$ の $(3, 4)$ における全微分は、$f_x = \dfrac{x}{\sqrt{x^2 + y^2}} = \dfrac{3}{5}$、$f_y = \dfrac{4}{5}$ より $df = \dfrac{3}{5}dx + \dfrac{4}{5}dy$ である。$dx = 0.03$、$dy = -0.02$ とすると $df = 0.018 - 0.016 = 0.002$ であり、$f(3.03, 3.98) \approx 5 + 0.002 = 5.002$ と近似できる（真の値は $5.0021\cdots$）)

- **2. 全微分可能ならば偏微分可能**
  - Proposition 4.3-1 (全微分可能性と偏微分の関係：$f$ が点 $(a, b)$ で全微分可能ならば： $f$ は $(a, b)$ で連続である。；$f$ は $(a, b)$ で偏微分可能であり、$A = \frac{\partial f}{\partial x}(a,b)$, $B = \frac{\partial f}{\partial y}(a,b)$ である。；$f$ のすべての方向微分が存在し、$D_{\boldsymbol{u}} f = \nabla f \cdot \boldsymbol{u}$が成り立つ)
  - Proof ((1) 連続性：全微分可能性の定義より、 $|f(a+h, b+k) - f(a,b)| \quad = |Ah + Bk + \varepsilon(h,k)|$ $|Ah + Bk| \leq (|A| + |B|)\sqrt{h^2 + k^2}$ であり、仮定より $|\varepsilon(h,k)| = o(\sqrt{h^2+k^2})$ であるから、 $(h,k) \to (0,0)$ とすれば右辺 $\to 0$ であり、$f$ は連続である)
  - Example 4.3-3 (方向微分の公式の確認：$f(x,y) = x^2 + y^2$ は全微分可能であり、$(1, 2)$ では $\nabla f = (2, 4)$ である。$\boldsymbol{u} = \left(\dfrac{3}{5}, \dfrac{4}{5}\right)$ に対し、公式から $D_{\boldsymbol{u}}f = \dfrac{6 + 16}{5} = \dfrac{22}{5}$ である。定義から直接計算しても、$\dfrac{d}{dt}\left[\left(1 + \dfrac{3t}{5}\right)^2 + \left(2 + \dfrac{4t}{5}\right)^2\right]_{t=0} = \dfrac{6}{5} + \dfrac{16}{5} = \dfrac{22}{5}$ となり、一致する)

- **3. 偏微分可能だが全微分不可能な例**
  - Example 4.3-4 (偏微分可能だが全微分不可能な関数の例：次の関数を考える。 $f(x, y) = \begin{cases} \dfrac{xy}{\sqrt{x^2 + y^2}} & (x, y) \neq (0, 0) \\ 0 & (x, y) = (0, 0) \end{cases}$ 偏微分可能性： $\frac{\partial f}{\partial x}(0,0) = \lim_{h \to 0} \frac{f(h,0) - 0}{h} = \lim_{h \to 0} \frac{0}{h} = 0$ 同様に $\frac{\partial f}{\partial y}(0,0) = 0$。連続性： $|f(x,y)| = \frac{|xy|}{\sqrt{x^2+y^2}} \leq \frac{\sqrt{x^2+y^2} \cdot \sqrt{x^2+y^2}}{\sqrt{x^2+y^2}} = \sqrt{x^2+y^2} \to 0$ であるから連続。全微分不可能性：もし全微分可能であれば、$A = B = 0$ なので、 $\lim_{(h,k) \to (0,0)} \frac{f(h,k)}{\sqrt{h^2+k^2}} = \lim_{(h,k) \to (0,0)} \frac{hk}{h^2+k^2} = 0$ でなければならない。しかし、$h = k$ の経路では $\frac{h^2}{2h^2} = \frac{1}{2} \neq 0$ となり矛盾。したがって $f$ は原点で全微分可能ではない)
  - Remark (多変数微分の概念の階層：ここまでの結果を整理すると、多変数関数の「微分に関する性質」には次の包含関係があります。 $\text{全微分可能} \implies \text{偏微分可能かつ連続} \implies \text{偏微分可能}$ しかし、これらの逆はいずれも成り立ちません)

### §4.4 全微分可能性の判定条件
**内容:** 偏微分が連続であれば全微分可能であることの証明

- **1. 全微分可能性の十分条件**
  - Theorem 4.4-1 ($C^1$ 級ならば全微分可能：2変数関数 $f(x, y)$ が点 $(a, b)$ の近傍で偏導関数 $\frac{\partial f}{\partial x}$, $\frac{\partial f}{\partial y}$ が存在し、かつこれらの偏導関数が $(a, b)$ で連続であるとする。このとき、$f$ は $(a, b)$ で全微分可能である。（偏導関数が連続である関数を $C^1$ 級関数という。）)
  - Proof (増分 $f(a+h, b+k) - f(a,b)$ を評価する。中間の点 $(a+h, b)$ を経由して分解する)
  - Example 4.4-1 ($C^1$ 級の関数：$f(x,y) = x^2y^3$ の偏導関数 $f_x = 2xy^3$、$f_y = 3x^2y^2$ は $\mathbb{R}^2$ 全体で連続であるから、$f$ は至る所で全微分可能である。同様に $e^{xy}$ も、$f_x = ye^{xy}$、$f_y = xe^{xy}$ が連続であるから全微分可能である)
  - Example 4.4-2 (逆が成り立たない例：$f(x,y) = (x^2 + y^2)\sin\dfrac{1}{\sqrt{x^2 + y^2}}$ $((x,y) \neq (0,0))$、$f(0,0) = 0$ は原点で全微分可能である。実際 $|f(h,k)| \leq h^2 + k^2$ であるから、$A = B = 0$ とおくと $\dfrac{|f(h,k)|}{\sqrt{h^2 + k^2}} \leq \sqrt{h^2 + k^2} \to 0$ となる。しかし $(x,y) \neq (0,0)$ で $f_x = 2x\sin\dfrac{1}{r} - \dfrac{x}{r}\cos\dfrac{1}{r}$（$r = \sqrt{x^2 + y^2}$）であり、$y = 0$ として $x \to 0$ とすると第1項は $0$ に収束するが第2項は振動する。よって $f_x$ は原点で連続ではない)

- **2. 勾配の幾何学的意味**
  - Theorem 4.4-2 (勾配と最大増加方向：$f$ が $(a, b)$ で全微分可能で $\nabla f(a, b) \neq \boldsymbol{0}$ とする。単位ベクトル $\boldsymbol{u}$ に対する方向微分 $D_{\boldsymbol{u}}f(a,b)$ は、$\boldsymbol{u} = \dfrac{\nabla f(a,b)}{\|\nabla f(a,b)\|}$ のとき最大値 $\|\nabla f(a,b)\|$ をとり、$\boldsymbol{u} = -\dfrac{\nabla f}{\|\nabla f\|}$ のとき最小値 $-\|\nabla f(a,b)\|$ をとる。また $\boldsymbol{u} \perp \nabla f$ のとき $D_{\boldsymbol{u}}f = 0$ である)
  - Proof (Proposition 4.3-1 より $D_{\boldsymbol{u}}f = \nabla f \cdot \boldsymbol{u}$ である)
  - Example 4.4-3 (最大増加方向の計算：$f(x,y) = x^2 + y^2$ の $(1, 2)$ における勾配は $(2, 4)$ であり、最大増加方向は $\dfrac{1}{\sqrt{5}}(1, 2)$、そのときの方向微分は $\|\nabla f\| = 2\sqrt{5}$ である。等高線 $x^2 + y^2 = 5$ の接線方向 $\dfrac{1}{\sqrt{5}}(2, -1)$ では方向微分が $0$ となる)
  - Remark (多変数微分の概念の全体像：本章の結果を踏まえ、概念の包含関係を完成させましょう)
  - Remark (勾配は等高線に直交する：Theorem 4.4-2 は、$f$ が最も増加しない方向（方向微分が $0$ となる方向）が $\nabla f$ に直交する方向であることを示しています)

---

## Chapter 5: 合成関数の微分
**テーマ:** 連鎖律の証明

### §5.1 連鎖律の証明
**内容:** 全微分可能性を用いた多変数連鎖律の厳密な証明

- **1. 多変数の連鎖律**
  - Theorem 5.1-1 (多変数連鎖律の厳密な証明：2つの関数 $x = x(t), y = y(t)$ が点 $t = a$ で微分可能であり、 2変数関数 $z = f(x, y)$ が対応する点 $(x(a), y(a))$ で全微分可能であるとする。このとき、合成関数 $z(t) = f(x(t), y(t))$ は $t = a$ で微分可能であり、次の連鎖律が成り立つ： $\frac{dz}{dt}(a) = \frac{\partial f}{\partial x}\left(x(a), y(a)\right) \frac{dx}{dt}(a) \quad + \frac{\partial f}{\partial y}\left(x(a), y(a)\right) \frac{dy}{dt}(a)$)
  - Proof (全微分可能性の定義を直接用いて証明する。 $t$ の増分を $\Delta t$ とし、それに伴う $x, y$ の増分を $\Delta x = x(a + \Delta t) - x(a)$, $\Delta y = y(a + \Delta t) - y(a)$ とする)

- **2. 具体例と補足**
  - Example 5.1-1 (パラメータ曲線に沿った変化率：$z = x^2y$、$x = \cos t$、$y = \sin t$ とする。連鎖律より $\dfrac{dz}{dt} = 2xy \cdot (-\sin t) + x^2 \cdot \cos t = -2\cos t\sin^2 t + \cos^3 t$ である。一方、代入して $z = \cos^2 t\sin t$ を $t$ で微分すると $-2\cos t\sin^2 t + \cos^3 t$ となり、一致する)
  - Example 5.1-2 (2つのパラメータをもつ場合：$z = f(x,y)$、$x = u + v$、$y = uv$ とする。$v$ を固定して $u$ の関数とみなして Theorem 5.1-1 を適用すると、$z_u = f_x \cdot 1 + f_y \cdot v$ を得る。同様に $z_v = f_x + u f_y$ である。$f = x^2 + y^2$ では $z_u = 2(u + v) + 2uv^2$ であり、$z = (u + v)^2 + u^2v^2$ を直接 $u$ で微分した結果と一致する)
  - Remark (全微分可能性の必要性：証明の中で注目すべきは、単なる偏微分可能ではなく全微分可能性が本質的に使われている点です)

### §5.2 ヤコビ行列と連鎖律
**内容:** ヤコビ行列の積としての連鎖律の表現

- **1. ヤコビ行列**
  - Definition 5.2-1 (ヤコビ行列：$n$ 変数ベクトル値関数 $\boldsymbol{f}: \mathbb{R}^n \to \mathbb{R}^m$ が、$m$ 個の成分関数 $\boldsymbol{f}(\boldsymbol{x}) = \begin{pmatrix} f_1(x_1, \dots, x_n) \\ \vdots \\ f_m(x_1, \dots, x_n) \end{pmatrix}$ で与えられているとする。各成分関数が偏微分可能であるとき、その偏導関数を $(i, j)$ 成分に持つ $m \times n$ 行列 $J_{\boldsymbol{f}}(\boldsymbol{x}) = \begin{pmatrix} \frac{\partial f_1}{\partial x_1} & \frac{\partial f_1}{\partial x_2} & \cdots & \frac{\partial f_1}{\partial x_n} \\ \frac{\partial f_2}{\partial x_1} & \frac{\partial f_2}{\partial x_2} & \cdots & \frac{\partial f_2}{\partial x_n} \\ \vdots & \vdots & \ddots & \vdots \\ \frac{\partial f_m}{\partial x_1} & \frac{\partial f_m}{\partial x_2} & \cdots & \frac{\partial f_m}{\partial x_n} \end{pmatrix}$ を $\boldsymbol{f}$ のヤコビ行列（Jacobian matrix）と呼ぶ。特に $m = n$（次元が変わらない変換）の場合、その行列式 $\det J_{\boldsymbol{f}}$ をヤコビアン（ヤコビ行列式）と呼び、体積要素の拡大・縮小率を表す（多重積分で重要になる）)
  - Example 5.2-1 (極座標変換のヤコビ行列：$\boldsymbol{f}(r, \theta) = (r\cos\theta, r\sin\theta)$ のヤコビ行列は $J_{\boldsymbol{f}} = \begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix}$ であり、ヤコビアンは $\det J_{\boldsymbol{f}} = r\cos^2\theta + r\sin^2\theta = r$ である)
  - Example 5.2-2 (正方でないヤコビ行列：$\boldsymbol{f}(x, y) = (x + y, xy, x^2)$ は $\mathbb{R}^2 \to \mathbb{R}^3$ の写像であり、ヤコビ行列は $J_{\boldsymbol{f}} = \begin{pmatrix}1 & 1 \\ y & x \\ 2x & 0\end{pmatrix}$ という $3 \times 2$ 行列である。$m = 1$ の場合（スカラー値関数）は $1 \times n$ 行列、すなわち勾配 $\nabla f$ を行ベクトルとして並べたものになる)
  - Definition 5.2-2 (ベクトル値関数の全微分可能性：写像 $\boldsymbol{f}: \mathbb{R}^n \to \mathbb{R}^m$ が点 $\boldsymbol{a}$ で全微分可能（totally differentiable）であるとは、ある $m \times n$ 行列 $J$ が存在して $\lim_{\boldsymbol{h} \to \boldsymbol{0}}\dfrac{\|\boldsymbol{f}(\boldsymbol{a} + \boldsymbol{h}) - \boldsymbol{f}(\boldsymbol{a}) - J\boldsymbol{h}\|}{\|\boldsymbol{h}\|} = 0$ が成り立つことをいう。このとき $J$ は一意に定まり、各成分関数の偏導関数を並べたヤコビ行列 $J_{\boldsymbol{f}}(\boldsymbol{a})$ に一致する)
  - Example 5.2-3 (線形写像の全微分：$A$ を $m \times n$ 行列とし、$\boldsymbol{f}(\boldsymbol{x}) = A\boldsymbol{x}$ とする。$\boldsymbol{f}(\boldsymbol{a} + \boldsymbol{h}) - \boldsymbol{f}(\boldsymbol{a}) - A\boldsymbol{h} = \boldsymbol{0}$ であるから、$\boldsymbol{f}$ は至る所で全微分可能であり、$J_{\boldsymbol{f}} = A$ である)

- **2. 行列形式の連鎖律**
  - Proposition 5.2-1 (連鎖律のヤコビ行列による表現：2つの写像 $\boldsymbol{g}: \mathbb{R}^n \to \mathbb{R}^m$ と $\boldsymbol{f}: \mathbb{R}^m \to \mathbb{R}^p$ があり、 $\boldsymbol{g}$ が $\boldsymbol{x}$ で、$\boldsymbol{f}$ が $\boldsymbol{y} = \boldsymbol{g}(\boldsymbol{x})$ で全微分可能とする。このとき、合成写像 $\boldsymbol{f} \circ \boldsymbol{g}: \mathbb{R}^n \to \mathbb{R}^p$ は $\boldsymbol{x}$ で全微分可能であり、そのヤコビ行列は個々のヤコビ行列の行列の積として与えられる。 $J_{\boldsymbol{f} \circ \boldsymbol{g}}(\boldsymbol{x}) = J_{\boldsymbol{f}}(\boldsymbol{g}(\boldsymbol{x})) \cdot J_{\boldsymbol{g}}(\boldsymbol{x})$)
  - Proof ($\boldsymbol{y} = \boldsymbol{g}(\boldsymbol{x})$ とし、$\boldsymbol{h}$ を小さい増分、$\boldsymbol{k} = \boldsymbol{g}(\boldsymbol{x} + \boldsymbol{h}) - \boldsymbol{g}(\boldsymbol{x})$ とおく)
  - Example 5.2-4 (極座標との合成：$f(x, y) = x^2 + y^2$（$J_f = (2x, 2y)$）と、極座標変換 $\boldsymbol{g}(r, \theta) = (r\cos\theta, r\sin\theta)$ の合成 $F(r, \theta) = r^2$ を考える。$J_f\bigl(\boldsymbol{g}(r,\theta)\bigr) = (2r\cos\theta, 2r\sin\theta)$ と Example 5.2-1 の $J_{\boldsymbol{g}}$ の積は $(2r\cos\theta, \; 2r\sin\theta)\begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix} = (2r, \; 0)$ であり、$F = r^2$ の直接微分 $(F_r, F_\theta) = (2r, 0)$ と一致する)
  - Remark (1変数との比較と直感的意味：連鎖律を行列形式で書くと、1変数のときの式 $(f \circ g)'(x) = f'(g(x)) \cdot g'(x)$ と全く同じ形をしていることに気づきます。異なるのは、実数の掛け算が行列の掛け算（行列積）に置き換わっているだけです)

### §5.3 高階偏微分とシュワルツの定理
**内容:** 混合偏微分の順序交換可能性とその証明

- **1. 高階偏微分の定義**
  - Definition 5.3-1 (高階偏導関数・混合偏導関数：2変数関数 $f(x, y)$ の偏導関数 $f_x, f_y$ がさらに偏微分可能であるとき、それらの偏導関数を2階偏導関数と呼び、次のように表す： $f_{xx} = \frac{\partial^2 f}{\partial x^2} = \frac{\partial}{\partial x}\left(\frac{\partial f}{\partial x}\right)$ $f_{yy} = \frac{\partial^2 f}{\partial y^2} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial y}\right)$ 異なる変数で順次偏微分したものを混合偏導関数と呼び、次のように表す： $f_{xy} = \frac{\partial^2 f}{\partial y \partial x} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right)$ $f_{yx} = \frac{\partial^2 f}{\partial x \partial y} = \frac{\partial}{\partial x}\left(\frac{\partial f}{\partial y}\right)$ （注：下付き添字 $f_{xy}$ は「$x$ で微分してから $y$ で微分」、微分作用素 $\frac{\partial^2 f}{\partial y \partial x}$ は右から左へ作用するため同じ順序を意味する。文献により記号の約束が逆の場合があるため注意。）)
  - Example 5.3-1 (混合偏導関数の計算：$f(x,y) = x^3y^2 + e^{xy}$ では、$f_x = 3x^2y^2 + ye^{xy}$ より $f_{xy} = 6x^2y + e^{xy} + xye^{xy}$、$f_y = 2x^3y + xe^{xy}$ より $f_{yx} = 6x^2y + e^{xy} + xye^{xy}$ となり、$f_{xy} = f_{yx}$ である)

- **2. シュワルツの定理**
  - Theorem 5.3-1 (シュワルツの定理：関数 $f(x, y)$ が点 $(a, b)$ の近傍で定義されており、そこでの混合偏導関数 $f_{xy}$ と $f_{yx}$ が存在し、かつそれらが点 $(a, b)$ で連続であるとする（このような関数を $C^2$ 級という）。このとき、点 $(a, b)$ において次が成り立つ： $f_{xy}(a, b) = f_{yx}(a, b)$)
  - Proof (微小な増分 $h, k \neq 0$ に対し、差分演算子を次のように定義する： $\Delta(h, k) = f(a+h, b+k) - f(a+h, b) \quad - f(a, b+k) + f(a, b)$ この $\Delta(h, k)$ を2通りの方法で評価する)
  - Example 5.3-2 (シュワルツの定理の適用：$f(x,y) = \sin(x^2y)$ は $C^2$ 級であるから、Theorem 5.3-1 より $f_{xy} = f_{yx}$ である。実際に $f_x = 2xy\cos(x^2y)$ より $f_{xy} = 2x\cos(x^2y) - 2x^3y\sin(x^2y)$、$f_y = x^2\cos(x^2y)$ より $f_{yx} = 2x\cos(x^2y) - 2x^3y\sin(x^2y)$ となり、一致する)

- **3. 順序交換できない反例**
  - Example 5.3-3 (混合偏微分の順序が入れ替わらない例：次の関数を考える。 $f(x, y) = \begin{cases} xy \dfrac{x^2 - y^2}{x^2 + y^2} & (x, y) \neq (0, 0) \\ 0 & (x, y) = (0, 0) \end{cases}$ $(x,y) \neq (0,0)$ のとき、偏微分を計算すると、 $f_x(x,y) = y \frac{x^4 + 4x^2y^2 - y^4}{(x^2+y^2)^2}, f_y(x,y) = x \frac{x^4 - 4x^2y^2 - y^4}{(x^2+y^2)^2}$ 原点における1階偏微分は、定義に従い計算すると、 $f_x(0,y) = \lim_{h\to 0}\frac{f(h,y)-f(0,y)}{h} = -y, f_y(x,0) = \lim_{k\to 0}\frac{f(x,k)-f(x,0)}{k} = x$ したがって、原点における2階混合偏微分は、 $f_{xy}(0,0) = \lim_{k\to 0}\frac{f_x(0,k)-f_x(0,0)}{k} = \lim_{k\to 0}\frac{-k-0}{k} = -1$ $f_{yx}(0,0) = \lim_{h\to 0}\frac{f_y(h,0)-f_y(0,0)}{h} = \lim_{h\to 0}\frac{h-0}{h} = 1$ なんと $f_{xy}(0,0) = -1$、$f_{yx}(0,0) = 1$ となり、一致しない)
  - Remark (なぜ定理は壊れたのか？：Example 5.3-3 でシュワルツの定理が成り立たなかった理由は単純です。それは $f_{xy}$ や $f_{yx}$ が原点で連続でないからです)

### §5.4 変数変換への応用
**内容:** 極座標や一般座標変換における連鎖律の応用

- **1. 極座標変換**
  - Example 5.4-1 (極座標変換における連鎖律の適用：2次元平面における極座標変換 $x = r \cos \theta$, $y = r \sin \theta$ を考える。ある関数 $z = f(x, y)$ があり、これを極座標の関数 $Z(r, \theta) = f(r \cos \theta, r \sin \theta)$ と見なす。 $Z_r, Z_\theta$ を $f_x, f_y$ を用いて表す。多変数の連鎖律 $\frac{\partial z}{\partial u} = \frac{\partial z}{\partial x}\frac{\partial x}{\partial u} + \frac{\partial z}{\partial y}\frac{\partial y}{\partial u}$ を適用する)

- **2. 一般の変数変換と2階微分**
  - Proposition 5.4-1 (2階偏導関数の変数変換公式：$f(x, y)$ を $C^2$ 級関数、$x = x(u, v)$、$y = y(u, v)$ を $C^2$ 級関数とし、$Z(u, v) = f(x(u, v), y(u, v))$ とおく。このとき、次が成り立つ。 $Z_{uu} = f_{xx}x_u^2 + 2f_{xy}x_uy_u + f_{yy}y_u^2 \quad + f_x x_{uu} + f_y y_{uu}$ $Z_{uv} = f_{xx}x_ux_v + f_{xy}(x_uy_v + x_vy_u) + f_{yy}y_uy_v \quad + f_x x_{uv} + f_y y_{uv}$ ここで、$f$ の偏導関数は点 $(x(u, v), y(u, v))$ での値とする。$Z_{vv}$ は、$Z_{uu}$ の式で $u$ を $v$ に替えたものである)
  - Proof (連鎖律（Theorem 5.1-1）より $Z_u = f_x x_u + f_y y_u$ である)
  - Example 5.4-2 (極座標のラプラシアンの導出：極座標変換の例で $f_{xx} + f_{yy}$ （ラプラシアン $\Delta f$）を $r, \theta$ で表す。まず、連鎖律の結果を逆解きして $f_x, f_y$ を $Z_r, Z_\theta$ で表す。 $f_x = \cos \theta Z_r - \frac{\sin \theta}{r} Z_\theta$ $f_y = \sin \theta Z_r + \frac{\cos \theta}{r} Z_\theta$ これは微分作用素として次のように振る舞うことを意味する： $\frac{\partial}{\partial x} = \cos \theta \frac{\partial}{\partial r} - \frac{\sin \theta}{r} \frac{\partial}{\partial \theta}$ $f_{xx} = (\frac{\partial}{\partial x})(\frac{\partial f}{\partial x})$ にこの作用素を2回適用する)
  - Remark (微分作用素としての理解：極座標のラプラシアン導出に見られる複雑な計算を間違えずに実行するコツは、「関数 $f$」と「微分作用素」を分離して考えることです)

---

## Chapter 6: ヘッセ行列
**テーマ:** 極値問題の判定法

### §6.1 ヘッセ行列の定義
**内容:** 二階偏導関数からなる行列の構成と対称性

- **1. ヘッセ行列の定義**
  - Definition 6.1-1 (ヘッセ行列：$n$ 変数関数 $f(x_1, \dots, x_n)$ が2階偏微分可能であるとき、 2階偏導関数 $f_{x_i x_j} = \frac{\partial^2 f}{\partial x_i \partial x_j}$ を $(i, j)$ 成分に持つ $n \times n$ 行列 $H(x_1, \dots, x_n) = \begin{pmatrix} f_{x_1 x_1} & f_{x_1 x_2} & \cdots & f_{x_1 x_n} \\ f_{x_2 x_1} & f_{x_2 x_2} & \cdots & f_{x_2 x_n} \\ \vdots & \vdots & \ddots & \vdots \\ f_{x_n x_1} & f_{x_n x_2} & \cdots & f_{x_n x_n} \end{pmatrix}$ を $f$ のヘッセ行列（Hessian matrix）と呼ぶ。しばしば $\nabla^2 f$ や $D^2 f$ とも表記される。特に2変数関数 $f(x, y)$ の場合、ヘッセ行列は次の $2 \times 2$ 行列となる： $H(x, y) = \begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy} \end{pmatrix}$)
  - Example 6.1-1 (ヘッセ行列の計算：$f(x,y) = x^2y + y^3$ では、$f_x = 2xy$、$f_y = x^2 + 3y^2$ であるから $f_{xx} = 2y$、$f_{xy} = 2x$、$f_{yx} = 2x$、$f_{yy} = 6y$ となり、$H(x,y) = \begin{pmatrix}2y & 2x \\ 2x & 6y\end{pmatrix}$ である。点 $(1, 1)$ では $H(1,1) = \begin{pmatrix}2 & 2 \\ 2 & 6\end{pmatrix}$ である)

- **2. 対称性**
  - Proposition 6.1-1 ($C^2$ 級関数のヘッセ行列は対称行列：関数 $f(x_1, \dots, x_n)$ が $C^2$ 級（すべての2階偏導関数が存在して連続）であるとする。このとき、ヘッセ行列 $H$ は対称行列（$H^T = H$）である。すなわち、任意の $i, j$ に対して $f_{x_i x_j} = f_{x_j x_i}$ が成り立つ)
  - Proof ($f$ が $C^2$ 級であるため、任意の変数 $x_i, x_j$ について混合偏導関数 $f_{x_i x_j}$ と $f_{x_j x_i}$ は連続である)
  - Example 6.1-2 (3変数関数のヘッセ行列：$f(x,y,z) = xyz + x^2$ では、$f_x = yz + 2x$、$f_y = xz$、$f_z = xy$ であるから、$H = \begin{pmatrix}2 & z & y \\ z & 0 & x \\ y & x & 0\end{pmatrix}$ となり、確かに対称行列である)
  - Remark (対称行列であることの絶大な恩恵：ヘッセ行列が対称行列になることは、線形代数学の観点から決定的な意味を持ちます)

- **3. 多変数のテイラーの定理**
  - Theorem 6.1-1 (2次の多変数テイラーの定理：$f$ が $C^2$ 級で、線分 $\{\boldsymbol{a} + t\boldsymbol{h} : 0 \leq t \leq 1\}$ を含む開集合で定義されているとする。このとき、ある $\theta \in (0, 1)$ が存在して $f(\boldsymbol{a} + \boldsymbol{h}) = f(\boldsymbol{a}) + \nabla f(\boldsymbol{a}) \cdot \boldsymbol{h} \quad + \dfrac{1}{2}\boldsymbol{h}^T H_f(\boldsymbol{a} + \theta\boldsymbol{h})\boldsymbol{h}$ が成り立つ)
  - Proof ($\varphi(t) = f(\boldsymbol{a} + t\boldsymbol{h})$ とおく)
  - Example 6.1-3 (2変数関数の2次近似：$f(x,y) = e^x\cos y$ の原点での2次近似を求める。$\nabla f(0,0) = (e^x\cos y, -e^x\sin y)|_{(0,0)} = (1, 0)$、$H_f(0,0) = \begin{pmatrix}1 & 0 \\ 0 & -1\end{pmatrix}$ であるから、$f(x,y) \approx 1 + x + \dfrac{1}{2}(x^2 - y^2)$ である)
  - Remark (2次近似の意味：勾配が $\boldsymbol{0}$ の点（臨界点）では、テイラーの定理の1次の項 $\nabla f \cdot \boldsymbol{h}$ が消えます)

### §6.2 臨界点の分類（極値判定）
**内容:** ヘッセ行列の定値性による極値と鞍点の分類

- **1. 臨界点の定義と第1次条件（必要条件）**
  - Definition 6.2-1 (臨界点・停留点：関数 $f(\boldsymbol{x})$ が点 $\boldsymbol{a}$ で偏微分可能であり、すべての成分に関して偏導関数が $0$ になること、すなわち $\nabla f(\boldsymbol{a}) = \boldsymbol{0} \quad \left(\text{つまり } \frac{\partial f}{\partial x_1}(\boldsymbol{a}) = \dots = \frac{\partial f}{\partial x_n}(\boldsymbol{a}) = 0\right)$ が成り立つとき、$\boldsymbol{a}$ を $f$ の臨界点（critical point）または停留点（stationary point）と呼ぶ)
  - Example 6.2-1 (臨界点の計算：$f(x,y) = x^2 + xy + y^2 - 3x$ の臨界点を求める。$f_x = 2x + y - 3 = 0$、$f_y = x + 2y = 0$ より $x = -2y$ を代入して $-4y + y - 3 = 0$、すなわち $y = -1$、$x = 2$ であり、臨界点は $(2, -1)$ の1点である)
  - Proposition 6.2-1 (内点における極値の必要条件：関数 $f$ が定義域の内点 $\boldsymbol{a}$ で極大値または極小値をとり、かつ $\boldsymbol{a}$ で偏微分可能であるとする。このとき、$\boldsymbol{a}$ は $f$ の臨界点である。すなわち、 $\nabla f(\boldsymbol{a}) = \boldsymbol{0}$ が成り立つ)
  - Proof ($\boldsymbol{a} = (a_1, \dots, a_n)$ とする。任意の $i \in \{1, \dots, n\}$ について、$x_i$ 以外の変数を $a_k$ に固定した1変数関数 $g(t) = f(a_1, \dots, a_{i-1}, t, a_{i+1}, \dots, a_n)$ を考える)
  - Example 6.2-2 (必要条件が十分でない例：$f(x,y) = x^2 - y^2$ の原点は $\nabla f = (2x, -2y) = \boldsymbol{0}$ をみたす臨界点である。しかし、$x$ 軸に沿っては $f(x, 0) = x^2 \geq 0$（極小）、$y$ 軸に沿っては $f(0, y) = -y^2 \leq 0$（極大）であるから、極値ではない)

- **2. 第2次条件（十分条件）**
  - Theorem 6.2-1 (ヘッセ行列による極値判定：正定値・負定値・不定値：関数 $f(\boldsymbol{x})$ が $C^2$ 級であり、$\boldsymbol{a}$ が $f$ の臨界点（$\nabla f(\boldsymbol{a}) = \boldsymbol{0}$）であるとする。 $\boldsymbol{a}$ におけるヘッセ行列を $H = H(\boldsymbol{a})$ とおく。このとき、 $H$ が正定値行列（すべての固有値が正）ならば、$f$ は $\boldsymbol{a}$ で狭義の極小値をとる。；$H$ が負定値行列（すべての固有値が負）ならば、$f$ は $\boldsymbol{a}$ で狭義の極大値をとる。；$H$ が不定値行列（正の固有値と負の固有値の両方を持つ）ならば、$f$ は $\boldsymbol{a}$ で鞍点（極値ではない臨界点）をとる。；$H$ が半正定値または半負定値（固有値に $0$ を含むが符号の混在はない）の場合、この条件だけでは判定できない)
  - Proof (Theorem 6.1-1 より、臨界点 $\boldsymbol{a}$ の近くの $\boldsymbol{h}$ に対して、ある $\theta \in (0, 1)$ が存在して $f(\boldsymbol{a} + \boldsymbol{h}) - f(\boldsymbol{a}) = \dfrac{1}{2}\boldsymbol{h}^T H(\boldsymbol{a} + \theta\boldsymbol{h})\boldsymbol{h}$ となる)
  - Example 6.2-3 (ヘッセ行列による判定：$f(x,y) = x^2 + 2xy + 3y^2$ の原点は臨界点で、$H = \begin{pmatrix}2 & 2 \\ 2 & 6\end{pmatrix}$ である。固有方程式 $\lambda^2 - 8\lambda + 8 = 0$ より $\lambda = 4 \pm 2\sqrt{2}$ はともに正であるから $H$ は正定値であり、Theorem 6.2-1 より原点は狭義の極小点である)
  - Example 6.2-4 (判定できない場合：$f(x,y) = x^4 + y^4$ の原点では $H = \begin{pmatrix}0 & 0 \\ 0 & 0\end{pmatrix}$ となり、Theorem 6.2-1 は適用できない。しかし直接、$f(x,y) \geq 0 = f(0,0)$ から原点が極小点であることが分かる。一方、$f(x,y) = x^4 - y^4$ の原点でも $H = O$ であるが、$x$ 軸上では $f > 0$、$y$ 軸上では $f < 0$ であるから、鞍点である。ヘッセ行列が半定値のときは、定理だけでは判定できない)
  - Remark (テイラー展開による直感的理解：この定理の意味は、多変数の2次テイラー展開（Theorem 6.1-1）を考えると明白になります)

### §6.3 2変数の場合の具体的判定
**内容:** 行列式と対角成分による判定公式

- **1. 判定公式**
  - Corollary 6.3-1 (2変数関数の極値判定：行列式と対角成分：2変数関数 $z = f(x, y)$ が $C^2$ 級であり、点 $(a, b)$ が臨界点（$f_x(a,b) = 0, f_y(a,b) = 0$）であるとする。 $(a, b)$ におけるヘッセ行列の行列式（判別式）を $D$ とおく。 $D = \det H(a, b) = f_{xx}(a,b) f_{yy}(a,b) - \bigl(f_{xy}(a,b)\bigr)^2$ このとき、次のように分類される。 $D > 0$ かつ $f_{xx}(a,b) > 0$ のとき、$f$ は $(a, b)$ で極小値をとる（$H$ は正定値）。；$D > 0$ かつ $f_{xx}(a,b) < 0$ のとき、$f$ は $(a, b)$ で極大値をとる（$H$ は負定値）。；$D < 0$ のとき、$f$ は $(a, b)$ で極値をとらない。この点は鞍点である（$H$ は不定値）。；$D = 0$ のとき、この判定法では極値かどうか決定できない（より高次の解析が必要）)
  - Proof ($H = H(a, b)$ は $C^2$ 級より対称行列であり、固有値 $\lambda_1, \lambda_2$ は実数で、$\lambda_1\lambda_2 = D$、$\lambda_1 + \lambda_2 = f_{xx} + f_{yy}$ をみたす)
  - Remark (なぜ行列式 $D$ が鍵となるのか？：この公式は、ヘッセ行列の固有値 $\lambda_1, \lambda_2$ の性質から直ちに導かれます)

- **2. 具体例と補足**
  - Example 6.3-1 (2変数関数の極値問題の解法：関数 $f(x, y) = x^3 - 3xy + y^3$ の極値をすべて求めよ。 Step 1: 臨界点を求める 1階偏導関数を計算して $0$ とおく。 $f_x(x,y) = 3x^2 - 3y = 0 \implies y = x^2$ $f_y(x,y) = -3x + 3y^2 = 0 \implies x = y^2$ $y = x^2$ を $x = y^2$ に代入すると $x = (x^2)^2 = x^4$。 $x(x^3 - 1) = 0$ より、実数解は $x = 0, 1$。よって臨界点は $(0, 0)$ と $(1, 1)$ の2点である。 Step 2: 2階偏導関数と行列式を計算する $f_{xx} = 6x, \quad f_{yy} = 6y, \quad f_{xy} = -3$ 行列式 $D(x, y)$ は、 $D(x, y) = f_{xx} f_{yy} - (f_{xy})^2 = (6x)(6y) - (-3)^2 = 36xy - 9$ Step 3: 各臨界点での判定点 $(0, 0)$ について： $D(0, 0) = -9 < 0$。行列式が負なので、点 $(0, 0)$ は鞍点であり、極値ではない。；点 $(1, 1)$ について： $D(1, 1) = 36(1)(1) - 9 = 27 > 0$。かつ $f_{xx}(1, 1) = 6(1) = 6 > 0$。したがって、点 $(1, 1)$ では極小値をとる。極小値は $f(1, 1) = 1^3 - 3(1)(1) + 1^3 = -1$。；結論：点 $(1, 1)$ で極小値 $-1$ をとる。極大値はない)
  - Example 6.3-2 (判定不能の例：$f(x,y) = x^2 + y^3$ の臨界点は $f_x = 2x = 0$、$f_y = 3y^2 = 0$ より原点のみで、$f_{xx} = 2$、$f_{yy} = 6y = 0$、$f_{xy} = 0$ であるから $D = 0$ となり、判定できない。実際には $x = 0$ 上で $f(0, y) = y^3$ が符号を変えるので、原点は極値ではない)

### §6.4 多変数の具体的な例題
**内容:** 多変数関数の極値問題の解法と応用例

- **1. 3変数関数の極値問題**
  - Example 6.4-1 (3変数以上の関数への極値判定の適用例：関数 $f(x, y, z) = x^2 + y^2 + z^2 + xy + xz + yz - 3x - 3y - 3z$ の極値を求めよ。 Step 1: 臨界点を求める 1階偏導関数を $0$ とおく： $f_x = 2x + y + z - 3 = 0 f_y = x + 2y + z - 3 = 0 f_z = x + y + 2z - 3 = 0$ これを解くと、対称性から $x = y = z = 1$ が唯一の臨界点である。$(a, b, c) = (1, 1, 1)$。 Step 2: ヘッセ行列を計算するすべての2階偏導関数は定数となる： $f_{xx} = 2, \quad f_{yy} = 2, \quad f_{zz} = 2$ $f_{xy} = 1, \quad f_{yz} = 1, \quad f_{zx} = 1$ したがって、ヘッセ行列 $H$ は $H = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$ Step 3: 行列の定値性を判定する固有方程式 $\det(H - \lambda I) = 0$ を解いて固有値を求める。 $\begin{vmatrix} 2-\lambda & 1 & 1 \\ 1 & 2-\lambda & 1 \\ 1 & 1 & 2-\lambda \end{vmatrix} = (4 - \lambda)(1 - \lambda)^2 = 0$ 固有値は $\lambda_1 = 4$（重複度1）、$\lambda_2 = \lambda_3 = 1$（重複度2）である。すべての固有値が正（$\lambda > 0$）であるため、行列 $H$ は正定値である。結論： Theorem 6.2-1 より、関数 $f$ は点 $(1, 1, 1)$ で極小値をとる。極小値は $f(1, 1, 1) = 3 + 3 - 9 = -3$ である)
  - Proposition 6.4-1 (シルベスターの判定条件：$n$ 次の実対称行列 $H$ について、左上の $k \times k$ 部分行列の行列式を $D_k$（首座小行列式）とする。$H$ が正定値であることは、すべての $k$ で $D_k > 0$ であることと同値であり、$H$ が負定値であることは、すべての $k$ で $(-1)^kD_k > 0$ であることと同値である)
  - Proof (正定値についての主張は、2-1 線形代数学II の Theorem 12.2-2（シルベスターの判定法）である)
  - Example 6.4-2 (首座小行列式による判定：Example 6.4-1 のヘッセ行列 $H = \begin{pmatrix}2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2\end{pmatrix}$ では、$D_1 = 2$、$D_2 = \begin{vmatrix}2 & 1 \\ 1 & 2\end{vmatrix} = 3$、$D_3 = \det H = 4$ とすべて正であるから、Proposition 6.4-1 より $H$ は正定値である。固有方程式を解かずに、極小であることが判定できた)

- **2. 鞍点の例と最大・最小問題**
  - Example 6.4-3 (ヘッセ行列が不定値となる鞍点の例：関数 $g(x, y, z) = x^2 - y^2 - z^2$ の原点 $(0, 0, 0)$ における挙動を調べる。 $\nabla g(0,0,0) = (0, 0, 0)$ なので原点は臨界点である。ヘッセ行列は $H = \begin{pmatrix} 2 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & -2 \end{pmatrix}$ この行列はすでに対角行列であり、固有値は対角成分そのもの、すなわち $2, -2, -2$ である。正の固有値と負の固有値が混在しているため、$H$ は不定値である。したがって、原点は鞍点である。幾何学的には、$x$ 軸方向には上に凸（増加）であるが、$y$ 軸や $z$ 軸方向には下に凸（減少）しており、「多次元空間での鞍」を形成している)
  - Example 6.4-4 (閉領域上の最大・最小：$f(x,y) = x^2 + xy + y^2$ の閉円板 $x^2 + y^2 \leq 1$ 上の最大値・最小値を求める。内部の臨界点は $f_x = 2x + y = 0$、$f_y = x + 2y = 0$ より原点のみで、$f(0,0) = 0$ である。境界上では $x = \cos t$、$y = \sin t$ とおくと $f = 1 + \sin t\cos t = 1 + \dfrac{1}{2}\sin 2t$ であり、$\dfrac{1}{2}$ から $\dfrac{3}{2}$ の間の値をとる。したがって最大値は $\dfrac{3}{2}$、最小値は $0$ である)
  - Remark (最大・最小は内部と境界で探す：有界閉集合上の連続関数は必ず最大値と最小値をとります。これは1変数の最大値・最小値の定理の多変数版であり、位相的な性質（コンパクト性）に基づく結果で、位相空間論で一般的に扱います)

---

## Chapter 7: ラグランジュの未定乗数法
**テーマ:** 制約付き極値問題の理論、縁付きヘッセ行列

### §7.1 制約付き極値問題の定式化
**内容:** 制約条件の下での最適化問題の設定

- **1. 制約付き最適化問題**
  - Definition 7.1-1 (等式制約付き最適化問題：$D \subset \mathbb{R}^n$ を開集合とし、関数 $f, g: D \to \mathbb{R}$ が与えられているとする。方程式 $g(x_1, \dots, x_n) = 0$ で定まる $\mathbb{R}^n$ の部分集合を $S$ とする。すなわち、 $S = \{(x_1, \dots, x_n) \in D \mid g(x_1, \dots, x_n) = 0\}$ このとき、制約 $S$ の下で目的関数 $f$ の極値（最大値または最小値）を求める問題を等式制約付き極値問題（等式制約付き最適化問題）という。 $f$ を目的関数 (objective function) と呼ぶ。；方程式 $g(x_1, \dots, x_n) = 0$ を制約条件 (constraint) と呼ぶ。；集合 $S$ を実行可能領域 (feasible region) または制約多様体 (constraint manifold) と呼ぶ)
  - Example 7.1-1 (制約を消去できる問題：制約 $g(x,y) = x + y - 2 = 0$ の下で $f(x,y) = xy$ を最大化する。$y = 2 - x$ を代入すると $f = x(2 - x) = 1 - (x - 1)^2$ であり、$x = 1$（$y = 1$）で最大値 $1$ をとる)
  - Example 7.1-2 (制約を直接消去しにくい問題：単位円 $g(x,y) = x^2 + y^2 - 1 = 0$ の上で $f(x,y) = x + y$ の最大値を求める。$y = \pm\sqrt{1 - x^2}$ と場合分けすると計算が煩雑になる。媒介変数表示 $(x, y) = (\cos t, \sin t)$ を用いると $f = \cos t + \sin t = \sqrt{2}\sin\left(t + \dfrac{\pi}{4}\right)$ となり、最大値 $\sqrt{2}$ が得られる)

- **2. 幾何学的動機**
  - Remark (等高線と制約曲線の接触条件としての直感的理解：$xy$ 平面上に、目的関数 $f(x, y)$ の等高線（レベルセット $f(x, y) = k$）群と、制約条件を表す曲線 $g(x, y) = 0$ を描きます)
  - Example 7.1-3 (等高線と制約曲線の接触：$f(x,y) = x + y$ の等高線 $x + y = k$ は、傾き $-1$ の直線である。この直線が円 $x^2 + y^2 = 1$ と接するのは $k = \pm\sqrt{2}$ のときで、$k = \sqrt{2}$ の接点は $\left(\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)$ である。この点で $\nabla f = (1, 1)$、$\nabla g = (2x, 2y) = (\sqrt{2}, \sqrt{2})$ は平行である)

### §7.2 ラグランジュ条件の導出
**内容:** 勾配ベクトルが平行になる条件とその幾何学的意味

- **1. ラグランジュの未定乗数法**
  - Theorem 7.2-1 (ラグランジュの未定乗数法：極値の必要条件：$D \subset \mathbb{R}^n$ を開集合とし、関数 $f, g: D \to \mathbb{R}$ は $D$ 上で $C^1$ 級であるとする。制約条件の集合 $S = \{\mathbf{x} \in D \mid g(\mathbf{x}) = 0\}$ の点 $\mathbf{a} = (a_1, \dots, a_n) \in S$ において、関数 $f$ が $S$ 上の局所的極値（極大値または極小値）をとると仮定する。さらに、点 $\mathbf{a}$ は制約条件の正則点（regular point）である、すなわち $\nabla g(\mathbf{a}) \neq \mathbf{0}$ であると仮定する。このとき、ある実数 $\lambda$ が存在して、次の等式が成り立つ： $\nabla f(\mathbf{a}) = \lambda \nabla g(\mathbf{a})$ （成分で書けば、$\frac{\partial f}{\partial x_i}(\mathbf{a}) = \lambda \frac{\partial g}{\partial x_i}(\mathbf{a})$ ($i=1,\dots,n$) となる。）)
  - Proof (制約条件 $g(\mathbf{a}) = 0$ の正則性条件 $\nabla g(\mathbf{a}) \neq \mathbf{0}$ より、一般性を失わず、点 $\mathbf{a}$ で $\frac{\partial g}{\partial x_n}(\mathbf{a}) \neq 0$ であると仮定する)
  - Example 7.2-1 (円周上の1次関数の最大・最小：$g(x,y) = x^2 + y^2 - 1$ の下で $f(x,y) = x + y$ の極値を求める。$\nabla g = (2x, 2y) \neq \boldsymbol{0}$（円周上では $x, y$ が同時に $0$ にならない）から、すべての点が正則である。$\nabla f = \lambda\nabla g$ より $1 = 2\lambda x$、$1 = 2\lambda y$ であり、$x = y = \dfrac{1}{2\lambda}$ を得る。$x^2 + y^2 = 1$ に代入して $x = y = \pm\dfrac{1}{\sqrt{2}}$ であり、$f$ の値は $\pm\sqrt{2}$ となる。円周は有界閉集合であるから最大値と最小値が存在し、最大値は $\sqrt{2}$、最小値は $-\sqrt{2}$ である)
  - Example 7.2-2 (正則性の仮定が必要な例：$g(x,y) = x^2 - y^3$（尖点をもつ曲線 $S = \{g = 0\}$）の上で $f(x,y) = y$ を最小化する。$S$ 上では $y^3 = x^2 \geq 0$ より $y \geq 0$ で、最小値は原点の $0$ である。しかし原点では $\nabla g(0,0) = (0, 0) = \boldsymbol{0}$ であり、$\nabla f = (0, 1) = \lambda\nabla g$ をみたす $\lambda$ は存在しない。これは、定理の仮定 $\nabla g(\boldsymbol{a}) \neq \boldsymbol{0}$ が省けないことを示している)

- **2. ラグランジアン**
  - Definition 7.2-1 (ラグランジアン関数：目的関数 $f(\mathbf{x})$ を、制約条件 $g(\mathbf{x}) = 0$ の下で最適化する問題を考える。このとき、新しい変数（ラグランジュ未定乗数）$\lambda$ を導入し、$n+1$ 変数関数 $L: \mathbb{R}^{n+1} \to \mathbb{R}$ を次のように定義する： $L(x_1, \dots, x_n, \lambda) = f(x_1, \dots, x_n) - \lambda g(x_1, \dots, x_n)$ あるいは、ベクトル表記で $L(\mathbf{x}, \lambda) = f(\mathbf{x}) - \lambda g(\mathbf{x})$ この関数 $L$ を、この最適化問題のラグランジュ関数（Lagrangian function）またはラグランジアンと呼ぶ。（注：符号は本質的ではなく、$L = f + \lambda g$ と定義する流儀もある。どちらでも同じ停留点が得られる。）)
  - Example 7.2-3 (ラグランジアンによる定式化：$f(x,y) = xy$、$g(x,y) = x + y - 2$ に対して $L = xy - \lambda(x + y - 2)$ とおく。$\dfrac{\partial L}{\partial x} = y - \lambda = 0$、$\dfrac{\partial L}{\partial y} = x - \lambda = 0$、$\dfrac{\partial L}{\partial \lambda} = -(x + y - 2) = 0$ を解くと $x = y = \lambda = 1$ となり、Example 7.1-1 と同じ点が得られる)
  - Remark (ラグランジュ乗数の意味：乗数 $\lambda$ は、単に方程式を解くための補助的な数ではなく、制約を $g = c$ と少し緩めたときの最適値の変化率（感度）を表します)

### §7.3 複数制約への拡張
**内容:** 複数の制約条件がある場合への一般化

- **1. 複数制約の場合**
  - Theorem 7.3-1 (複数等式制約のラグランジュ条件：$D \subset \mathbb{R}^n$ を開集合とし、関数 $f, g_1, \dots, g_m: D \to \mathbb{R}$ は $D$ 上で $C^1$ 級であるとする（$m < n$）。制約条件の集合を $S = \{\mathbf{x} \in D \mid g_1(\mathbf{x}) = 0, \dots, g_m(\mathbf{x}) = 0\}$ とし、点 $\mathbf{a} \in S$ において、関数 $f$ が $S$ 上の局所的極値をとると仮定する。さらに、点 $\mathbf{a}$ は制約条件の正則点である、すなわち $m$ 個の勾配ベクトル $\nabla g_1(\mathbf{a}), \dots, \nabla g_m(\mathbf{a})$ が線形独立である（これは、$g_1, \dots, g_m$ のヤコビ行列のランクが $m$ であることと同値）と仮定する。このとき、ある実数 $\lambda_1, \dots, \lambda_m$ が存在して、次の等式が成り立つ： $\nabla f(\mathbf{a}) = \sum_{j=1}^m \lambda_j \nabla g_j(\mathbf{a})$)
  - Proof ($G = (g_1, \dots, g_m)^T$ とおく)
  - Example 7.3-1 (2つの制約をもつ問題：$x + y + z = 1$、$x^2 + y^2 = 1$ の下で $f = z$ の最大・最小を求める。第1の制約から $z = 1 - (x + y)$ であり、円周上で $x + y$ は $-\sqrt{2}$ から $\sqrt{2}$ まで動くので、$z$ の最大値は $1 + \sqrt{2}$、最小値は $1 - \sqrt{2}$ である。ラグランジュ条件 $\nabla f = \lambda_1\nabla g_1 + \lambda_2\nabla g_2$ すなわち $(0, 0, 1) = \lambda_1(1, 1, 1) + \lambda_2(2x, 2y, 0)$ から、$\lambda_1 = 1$、$x = y$ が得られ、確かに $x = y = \pm\dfrac{1}{\sqrt{2}}$ で極値をとる)
  - Example 7.3-2 (二次形式の最大値と固有値：$A$ を $n$ 次の実対称行列とし、単位球面 $g(\boldsymbol{x}) = \|\boldsymbol{x}\|^2 - 1 = 0$ の上で $f(\boldsymbol{x}) = \boldsymbol{x}^TA\boldsymbol{x}$ を最大化する。$\nabla f = 2A\boldsymbol{x}$、$\nabla g = 2\boldsymbol{x} \neq \boldsymbol{0}$ であるから、ラグランジュ条件は $A\boldsymbol{x} = \lambda\boldsymbol{x}$ となる。すなわち極値の候補は $A$ の固有ベクトルであり、そのとき $f = \boldsymbol{x}^TA\boldsymbol{x} = \lambda\|\boldsymbol{x}\|^2 = \lambda$ である。単位球面は有界閉集合なので最大値が存在し、それは $A$ の最大固有値に等しい（線形代数学のスペクトル定理（2-1 線形代数学II の Theorem 11.3-1）の証明の鍵になる事実である）)

- **2. 制約の独立性**
  - Remark (制約の正則性条件：ヤコビ行列の行がランク不足の場合の注意：制約条件 $g_1 = 0, \dots, g_m = 0$ のヤコビ行列 $J_{\mathbf{g}} = \begin{pmatrix} \frac{\partial g_1}{\partial x_1} & \cdots & \frac{\partial g_1}{\partial x_n} \\ \vdots & \ddots & \vdots \\ \frac{\partial g_m}{\partial x_1} & \cdots & \frac{\partial g_m}{\partial x_n} \end{pmatrix}$ のランクが局所的に $m$ 未満となる場合（ベクトル $\nabla g_1, \dots, \nabla g_m$ が従属になってしまう点）特異点と呼ばれます)
  - Example 7.3-3 (正則性が破れる例：$g_1 = x^2 + y^2 - z^2$、$g_2 = z$ とすると、$S = \{g_1 = g_2 = 0\}$ は $x^2 + y^2 = 0$、$z = 0$ より原点のみである。$f = x$ は $S$ 上で（自明に）極値をとるが、原点では $\nabla g_1 = \boldsymbol{0}$、$\nabla g_2 = (0, 0, 1)$ であるから、$\nabla f = (1, 0, 0)$ は $\nabla g_1$ と $\nabla g_2$ の線形結合では書けない。勾配が線形独立でない点では、ラグランジュ条件は必要条件にならない)

### §7.4 縁付きヘッセ行列と2階の条件
**内容:** 制約付き極値の2階の十分条件と縁付きヘッセ行列による判定

- **1. 2階の十分条件**
  - Theorem 7.4-1 (制約付き極値の2階の十分条件：$H$ を $L$ の $\mathbf{a}$ におけるヘッセ行列、$T = \{ \mathbf{v} \mid \nabla g(\mathbf{a}) \cdot \mathbf{v} = 0 \}$ とする。 (1) $\mathbf{v} \in T$、$\mathbf{v} \neq \mathbf{0}$ で常に ${}^t\mathbf{v} H \mathbf{v} > 0$ ならば、$f$ は制約のもとで $\mathbf{a}$ において狭義の極小値をとる。 (2) 常に ${}^t\mathbf{v} H \mathbf{v} < 0$ ならば、狭義の極大値をとる)
  - Proof ((1) を示す。結論が偽ならば、$g(\mathbf{x}_k) = 0$、$\mathbf{x}_k \neq \mathbf{a}$、$\mathbf{x}_k \to \mathbf{a}$、$f(\mathbf{x}_k) \leq f(\mathbf{a})$ となる点列がある)
  - Example 7.4-1 (接方向だけの定値性：$f = xy$ を $g = x + y - 2 = 0$ のもとで考える。候補は $(1, 1)$、$\lambda = 1$ である。$H$ は $f$ のヘッセ行列で、${}^t\mathbf{v} H \mathbf{v} = 2 v_1 v_2$ は不定である。しかし $T$ の元は $\mathbf{v} = (s, -s)$ で、値は $-2 s^2 < 0$ となる。よって $(1, 1)$ は制約付きの極大点である)

- **2. 縁付きヘッセ行列による判定**
  - Definition 7.4-1 (縁付きヘッセ行列：$H$ の周りに $\nabla g(\mathbf{a})$ を並べた次の $(n+1)$ 次対称行列を、縁付きヘッセ行列（bordered Hessian）という。 $\bar{H} = \begin{pmatrix} 0 & {}^t \nabla g(\mathbf{a}) \\ \nabla g(\mathbf{a}) & H \end{pmatrix}$)
  - Example 7.4-2 (2変数の縁付きヘッセ行列：Example 7.4-1 では $\nabla g = (1, 1)$ であり、次のようになる。 $\bar{H} = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ 行列式は $2 > 0$ である)
  - Theorem 7.4-2 (2変数の判定法：$n = 2$ とする。 (1) $\det \bar{H} > 0$ ならば、$\mathbf{a}$ は制約付きの極大点である。 (2) $\det \bar{H} < 0$ ならば、$\mathbf{a}$ は制約付きの極小点である)
  - Proof ($\nabla g = (p, q)$、$H$ の成分を $h_{11}, h_{12}, h_{22}$ とする。第1行で展開すると次を得る)
  - Example 7.4-3 (円周上の関数：$f = x + y$、$g = x^2 + y^2 - 2$ とする。候補は $(1,1)$（$\lambda = 1/2$）と $(-1,-1)$（$\lambda = -1/2$）で、$H = -2\lambda I$ である。$(1,1)$ では $\nabla g = (2,2)$、$H = -I$ から $\det \bar{H} = 8 > 0$ となり、極大である。$(-1,-1)$ では $\det \bar{H} = -8 < 0$ となり、極小である)
  - Remark (多変数・多制約の場合と経済学：変数が $n$ 個、制約が $m$ 個のときは、縁付きヘッセ行列の首座小行列式を $n - m$ 個調べ、符号の並びで判定します。経済学では、予算制約のもとで効用を最大にする問題の2階条件として、この判定法がよく使われます)

### §7.5 具体的な最適化問題
**内容:** 図形問題や不等式の証明への応用

- **1. 最短距離問題・図形問題**
  - Example 7.5-1 (原点と平面の最短距離問題：原点 $(0,0,0)$ から、平面 $x + 2y + 3z = 6$ までの最短距離を求めよ。解答: 平面上の点を $(x,y,z)$ とする。原点からの距離の2乗を目的関数 $f(x,y,z) = x^2 + y^2 + z^2$ とする。（距離の2乗が最小になれば、距離自身も最小となる。）制約条件は $g(x,y,z) = x + 2y + 3z - 6 = 0$ である。ここで、$\nabla g = (1, 2, 3) \neq \mathbf{0}$ であるため、平面上のすべての点は正則である。ラグランジアン $L$ を次のように定義する。 $L(x, y, z, \lambda) = x^2 + y^2 + z^2 - \lambda(x + 2y + 3z - 6)$ ラグランジュの未定乗数法の条件式 $\nabla L = \mathbf{0}$ より、次の連立方程式を得る： $L_x = 2x - \lambda = 0 \implies x = \frac{\lambda}{2} L_y = 2y - 2\lambda = 0 \implies y = \lambda L_z = 2z - 3\lambda = 0 \implies z = \frac{3\lambda}{2} L_\lambda = -(x + 2y + 3z - 6) = 0 \implies x + 2y + 3z = 6$ 最初の3式から得られた $x, y, z$ を、制約式である4番目の式に代入する)
  - Example 7.5-2 (体積一定の直方体の表面積の最小化：体積 $xyz = V$（$x, y, z > 0$）の直方体の表面積 $S = 2(xy + yz + zx)$ を最小化する。$\nabla S = \lambda\nabla(xyz)$ より $2(y + z) = \lambda yz$、$2(x + z) = \lambda xz$、$2(x + y) = \lambda xy$ である。それぞれ $x, y, z$ をかけると $2x(y + z) = 2y(x + z) = 2z(x + y) = \lambda V$ となり、第1式と第2式から $xz = yz$、すなわち $x = y$、同様に $y = z$ を得る。よって立方体 $x = y = z = V^{1/3}$ が候補であり、最小の表面積は $6V^{2/3}$ である（境界に近づくと $S \to \infty$ となるので、この候補が最小を与える）)
  - Example 7.5-3 (楕円に内接する長方形の最大面積：楕円 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ に内接し、辺が軸に平行な長方形の面積 $4xy$（$x, y > 0$）の最大値を求める。$\nabla(xy) = (y, x) = \lambda\left(\dfrac{2x}{a^2}, \dfrac{2y}{b^2}\right)$ より $\dfrac{y}{x} = \dfrac{2\lambda}{a^2}$、$\dfrac{x}{y} = \dfrac{2\lambda}{b^2}$ であり、両者の積から $\lambda = \dfrac{ab}{2}$、$y = \dfrac{b}{a}x$ を得る。制約式に代入して $x = \dfrac{a}{\sqrt{2}}$、$y = \dfrac{b}{\sqrt{2}}$ であり、最大面積は $4xy = 2ab$ である)

- **2. 不等式の証明への応用**
  - Example 7.5-4 (相加・相乗平均の不等式のラグランジュ法による証明：$x_1, \dots, x_n > 0$ に対して、次の相加・相乗平均の不等式（AM-GM不等式）を証明せよ。 $\frac{x_1 + \dots + x_n}{n} \geq \sqrt[n]{x_1 \dots x_n}$ また、等号成立条件を求めよ。解答 (最適化問題への帰着): 和 $x_1 + \dots + x_n$ を一定値 $S > 0$ に固定した制約の下で、積 $x_1 \dots x_n$ が最大化される条件を探る。目的関数: $f(x_1, \dots, x_n) = x_1 x_2 \dots x_n$ 制約条件: $g(x_1, \dots, x_n) = x_1 + \dots + x_n - S = 0$（領域は $x_i > 0$ とする）ラグランジアン $L$ を定義する。 $L(x_1, \dots, x_n, \lambda) = x_1 x_2 \dots x_n - \lambda(x_1 + \dots + x_n - S)$ $L_{x_i} = 0$ ($i=1,\dots,n$) より、 $\frac{\partial}{\partial x_i}(x_1 \dots x_n) - \lambda = 0 \implies \frac{f(x_1,\dots,x_n)}{x_i} = \lambda$ $x_i > 0$ および積が0にならない（境界ではない極値を考えている）ことから $f > 0$ であり、$\lambda \neq 0$ である)
  - Remark (候補点が最大・最小であることの確認：ラグランジュの未定乗数法が与えるのは、極値の「候補点」であって、それが最大値・最小値であることまでは保証しません)

---

## Chapter 8: 陰関数定理
**テーマ:** 陰関数の存在と微分可能性

### §8.1 1変数版の陰関数定理
**内容:** 方程式から局所的に関数を定める条件と導関数の公式

- **1. 陰関数定理（1変数版）**
  - Theorem 8.1-1 (陰関数定理：1変数版：$D \subset \mathbb{R}^2$ を開領域とし、関数 $F: D \to \mathbb{R}$ は $C^1$ 級であるとする。点 $(a, b) \in D$ において、次の2つの条件が成り立つと仮定する： $F(a, b) = 0$ （点が図形上にある）；$F_y(a, b) \neq 0$ （$y$ 方向の偏微分が0でない）；（※ $F_y$ は $\frac{\partial F}{\partial y}$ の略記）このとき、$a$ の開区間（近傍）$I$ と、$b$ の開区間（近傍）$J$ が存在して、次の性質を満たす唯一の $C^1$ 級関数 $f: I \to J$ が定まる： $b = f(a)$；すべての $x \in I$ に対して$F(x, f(x)) = 0$が成り立つ。；すなわち、方程式 $F(x, y) = 0$ は点 $(a,b)$ の近傍で、$y = f(x)$ の形に一意に「解ける」)
  - Proof ($F_y(a,b) \neq 0$ であるから、$F$ を $-F$ に取り替えて $F_y(a,b) > 0$ としてよい)
  - Example 8.1-1 (円の陰関数：円 $x^2 + y^2 = 1$ すなわち $F(x,y) = x^2 + y^2 - 1 = 0$ を考える。点 $(0, 1)$ では $F_y = 2y = 2 \neq 0$ であるから、$(0,1)$ の近傍で $y$ は $x$ の関数として定まり、それは $y = \sqrt{1 - x^2}$ である)
  - Example 8.1-2 (条件が破れる点：円 $x^2 + y^2 = 1$ の点 $(1, 0)$ では $F_y = 2y = 0$ となり、定理は適用できない。実際、$x < 1$ を $1$ に近づけると $y = \pm\sqrt{1 - x^2}$ の2つの値が現れ、$x > 1$ では解がないので、$(1,0)$ の近くで $y$ を $x$ の関数として表すことはできない。一方、$F_x = 2x = 2 \neq 0$ であるから、$x$ と $y$ の役割を入れ替えれば、$x = \sqrt{1 - y^2}$ と $x$ を $y$ の関数として表せる)
  - Example 8.1-3 (初等関数で表せない陰関数：$F(x,y) = x + y + \sin(xy) = 0$ は点 $(0,0)$ を通り、$F_y = 1 + x\cos(xy)$ は $(0,0)$ で $1 \neq 0$ である。よって $(0,0)$ の近傍で $y$ は $x$ の $C^1$ 級関数として定まる。この関数を初等関数で書き表すことはできないが、$F_x = 1 + y\cos(xy) = 1$ より、$(0,0)$ での傾きは $-F_x/F_y = -1$ と求まる)

- **2. 陰関数の導関数**
  - Proposition 8.1-1 (陰関数の微分公式：Theorem 8.1-1 の条件の下で、陰関数 $y = f(x)$ の点 $x \in I$ における導関数は次の式で与えられる： $\frac{dy}{dx} = - \frac{F_x(x, y)}{F_y(x, y)}$ あるいは、点 $(a, b)$ での微係数であれば： $f'(a) = - \frac{F_x(a, b)}{F_y(a, b)}$ （※ただし、右辺の $y$ には $f(x)$ が代入されるものとする。分母が0でないことは定理の仮定から保証されている。）)
  - Proof (陰関数定理によって $I$ 上で恒等的に $F(x, f(x)) = 0$ が成り立つことが保証されている。両辺を合成関数の微分法則（連鎖律）を用いて $x$ で微分する)
  - Example 8.1-4 (陰関数微分法の計算：曲線 $x^3 + y^3 = 6xy$（デカルトの葉線）の点 $(3,3)$ における接線の傾きを求める。$F(x,y) = x^3 + y^3 - 6xy$ とおくと $F(3,3) = 27 + 27 - 54 = 0$、$F_x = 3x^2 - 6y$、$F_y = 3y^2 - 6x$ であり、$(3,3)$ で $F_x = 9$、$F_y = 9 \neq 0$ である。よって傾きは $-F_x/F_y = -1$ である)
  - Remark (陰関数定理の局所性と条件の十分性：陰関数定理は、あくまで点 $(a,b)$ の近傍での局所的な主張です。定義域を広げて、大域的に $y$ を $x$ の関数として表せるとは限りません（円の例で、全体では $y$ が1価の関数になりません）)

### §8.2 多変数版の陰関数定理
**内容:** ヤコビ行列式を用いた多変数関数の陰関数の存在条件

- **1. 陰関数定理（多変数版）**
  - Theorem 8.2-1 (多変数陰関数定理：$D \subset \mathbb{R}^n \times \mathbb{R}^m$ を開集合とし、写像 $\mathbf{F}: D \to \mathbb{R}^m$ は $C^1$ 級であるとする。点 $(\mathbf{a}, \mathbf{b}) \in D$（ここで $\mathbf{a} \in \mathbb{R}^n$, $\mathbf{b} \in \mathbb{R}^m$）において、次の条件を満たすと仮定する： $\mathbf{F}(\mathbf{a}, \mathbf{b}) = \mathbf{0}$；$\mathbf{F}$ の $\mathbf{y}$ 変数に関するヤコビ行列の、点 $(\mathbf{a}, \mathbf{b})$ における行列式が0でない)
  - Proof (この定理の証明は、通常「縮小写像の原理」または「逆写像定理」に帰着させることで行われる。ここでは逆写像定理（Theorem 9.2-2）を用いた証明を与える)
  - Example 8.2-1 (連立方程式の陰関数：$\mathbf{F}(x; y, z) = (x^2 + y^2 + z^2 - 1,\ x + y + z)$ とし、$\mathbf{F} = \mathbf{0}$ から $(y,z)$ を $x$ の関数として解くことを考える。$\mathbf{y} = (y,z)$ に関するヤコビ行列式は $\frac{\partial(F_1, F_2)}{\partial(y, z)} = \begin{vmatrix} 2y & 2z \\ 1 & 1 \end{vmatrix} = 2(y - z)$ である。たとえば点 $\left(0, \dfrac{1}{\sqrt{2}}, -\dfrac{1}{\sqrt{2}}\right)$ は $\mathbf{F} = \mathbf{0}$ をみたし、そこで $2(y - z) = 2\sqrt{2} \neq 0$ であるから、この点の近傍で $(y, z)$ は $x$ の $C^1$ 級関数として定まる。実際、$y + z = -x$、$yz = x^2 - \dfrac{1}{2}$ より、$y, z$ は $t^2 + xt + x^2 - \dfrac{1}{2} = 0$ の2解であり、$y = \dfrac{-x + \sqrt{2 - 3x^2}}{2}$、$z = \dfrac{-x - \sqrt{2 - 3x^2}}{2}$ と表せる)
  - Example 8.2-2 (ヤコビ行列式が零になる点：Example 8.2-1 で $y = z$ となる点では、行列式が $0$ になる。$y = z$ と $x + y + z = 0$ から $y = z = -\dfrac{x}{2}$ であり、これを $x^2 + y^2 + z^2 = 1$ に代入して $x = \pm\sqrt{\dfrac{2}{3}}$ を得る。点 $\left(\sqrt{\dfrac{2}{3}}, -\dfrac{1}{\sqrt{6}}, -\dfrac{1}{\sqrt{6}}\right)$ の近くでは、$x$ が $\sqrt{2/3}$ より小さいと $(y,z)$ の解が $y$ と $z$ を入れ替えた2組あり、$x$ が $\sqrt{2/3}$ より大きいと解が存在しない。したがって $(y,z)$ は $x$ の関数として定まらず、定理の条件が本質的であることが分かる)

- **2. ヤコビ行列式の非零条件の意味**
  - Remark (ヤコビ行列式の非零条件の意味：連立方程式が解ける条件として、なぜ「連立一次方程式」が思い浮かぶのでしょうか)
  - Example 8.2-3 (線形の場合：$A$ を $m \times n$ 行列、$B$ を $m$ 次正方行列とし、$\mathbf{F}(\mathbf{x}, \mathbf{y}) = A\mathbf{x} + B\mathbf{y}$ とする。$\mathbf{y}$ に関するヤコビ行列は $B$ である。$B$ が正則ならば、$\mathbf{F} = \mathbf{0}$ は $\mathbf{y} = -B^{-1}A\mathbf{x}$ とただ1通りに解ける。逆に $B$ が正則でなければ $B\mathbf{y}_0 = \mathbf{0}$ をみたす $\mathbf{y}_0 \neq \mathbf{0}$ が存在し、$\mathbf{x} = \mathbf{0}$ に対して $\mathbf{y} = \mathbf{0}$ と $\mathbf{y} = \mathbf{y}_0$ のどちらも解となるので、$\mathbf{y}$ は $\mathbf{x}$ から一意には定まらない。すなわち線形の場合は、「$B$ が正則」と「$\mathbf{y}$ について一意に解ける」が同値である)

### §8.3 陰関数の微分の計算
**内容:** 連鎖律を用いた偏導関数の計算例

- **1. 偏導関数の計算**
  - Proposition 8.3-1 (陰関数の偏微分の計算公式：$D \subset \mathbb{R}^{n+1}$ を開集合とし、$F(x_1, \dots, x_n, y): D \to \mathbb{R}$ は $C^1$ 級とする。点 $(\mathbf{a}, b) \in D$ において $F(\mathbf{a}, b) = 0$ かつ $F_y(\mathbf{a}, b) \neq 0$ が成り立つとする。このとき、陰関数定理によって $\mathbf{a}$ の近傍で定まる陰関数 $y = f(x_1, \dots, x_n)$ は $C^1$ 級であり、その偏導関数は次で与えられる： $\frac{\partial y}{\partial x_i} = - \frac{F_{x_i}(x_1, \dots, x_n, y)}{F_y(x_1, \dots, x_n, y)}$ が $i = 1, \dots, n$ について成り立つ。（右辺の $y$ には $f(x_1, \dots, x_n)$ が代入されているものとする。）より一般に、$\mathbf{F}(\mathbf{x}, \mathbf{y}) = \mathbf{0}$（$\mathbf{F}: \mathbb{R}^n \times \mathbb{R}^m \to \mathbb{R}^m$）から Theorem 8.2-1 により $\mathbf{y} = \mathbf{f}(\mathbf{x})$ が定まるとき、そのヤコビ行列は次で与えられる： $J_{\mathbf{f}} = -\left(\frac{\partial \mathbf{F}}{\partial \mathbf{y}}\right)^{-1}\frac{\partial \mathbf{F}}{\partial \mathbf{x}}$)
  - Proof (恒等式 $F(x_1, \dots, x_n, f(x_1, \dots, x_n)) = 0$ の両辺を $x_i$ で偏微分する)

- **2. 計算例**
  - Example 8.3-1 (方程式から定まる2変数関数の偏微分：方程式 $x^2 + y^2 + z^2 - 3xyz = 0$ は、点 $(1, 1, 1)$ の近傍で、$z$ を $x$ と $y$ の関数 $z = f(x, y)$ として定める。このとき、点 $(x,y)=(1,1)$ における偏微分係数 $\frac{\partial z}{\partial x}(1,1)$ と $\frac{\partial^2 z}{\partial x^2}(1,1)$ を求めよ。解答: $F(x, y, z) = x^2 + y^2 + z^2 - 3xyz$ とおく。 $F_z = 2z - 3xy$ であり、点 $(1,1,1)$ において $F_z(1,1,1) = 2 - 3 = -1 \neq 0$ であるため、陰関数定理より確かに $z = f(x, y)$ が局所的に定まる。 [ 1階偏微分の計算 ] 方程式の両辺を、$z$ が $x, y$ の関数であることを意識しながら $x$ で偏微分する（$y$ は定数扱い）)
  - Example 8.3-2 (球面の2階偏微分：$F(x,y,z) = x^2 + y^2 + z^2 - 1 = 0$ から定まる $z = \sqrt{1 - x^2 - y^2}$（$z > 0$）の $z_{xx}$ を、陰関数の公式から求める。$F_x = 2x$、$F_z = 2z$ より $z_x = -\dfrac{x}{z}$ である。これをさらに $x$ で偏微分して $z_x = -x/z$ を用いると $z_{xx} = -\frac{z - x z_x}{z^2} = -\frac{z + x^2/z}{z^2} = -\frac{z^2 + x^2}{z^3} = -\frac{1 - y^2}{z^3}$ である。一方、$z = \sqrt{1 - x^2 - y^2}$ を直接微分すると、$z_x = -\dfrac{x}{\sqrt{1 - x^2 - y^2}} = -\dfrac{x}{z}$、$z_{xx} = -\dfrac{1}{z} - \dfrac{x^2}{z^3} = -\dfrac{z^2 + x^2}{z^3}$ となり、同じ結果が得られる)
  - Remark (両辺を直接微分する方法：偏導関数の公式を暗記して当てはめるよりも、方程式の両辺を直接偏微分して、連鎖律に注意しながら目的の導関数について解く方が、計算の間違いが少なくなります。とくに2階以上の導関数では、公式を何度も微分するよりも、得られた式をさらに微分する方が見通しがよくなります)

### §8.4 曲線・曲面の接線・法線への応用
**内容:** 接線ベクトルや法線ベクトルの求め方

- **1. 曲線の接線と法線**
  - Proposition 8.4-1 (陰関数表示された曲線の接線の方程式：方程式 $F(x, y) = 0$ で表される曲線上の点 $P(a, b)$ （ただし $\nabla F(a, b) \neq \mathbf{0}$）における接線の方程式は次で与えられる： $F_x(a, b)(x - a) + F_y(a, b)(y - b) = 0$ また、同じ点における曲線の法線の方程式は次で与えられる： $F_y(a, b)(x - a) - F_x(a, b)(y - b) = 0$ （法線ベクトル $\mathbf{n} = (F_x, F_y)$ と並行な直線という意味。ベクトル方程式で書けば $(x,y) = (a,b) + t(F_x, F_y)$）)
  - Proof (点 $(a, b)$ で $F_y \neq 0$ と仮定する。このとき陰関数定理により局所的に $y = f(x)$ と書け、接線の傾きは $f'(a) = - \frac{F_x(a, b)}{F_y(a, b)}$ である)
  - Example 8.4-1 (楕円の接線：楕円 $\dfrac{x^2}{4} + y^2 = 1$ の点 $\left(\sqrt{2}, \dfrac{1}{\sqrt{2}}\right)$ における接線を求める。$F = \dfrac{x^2}{4} + y^2 - 1$ とおくと、$\nabla F = \left(\dfrac{x}{2}, 2y\right)$ は、この点で $\left(\dfrac{\sqrt{2}}{2}, \sqrt{2}\right)$ である。よって接線は $\dfrac{\sqrt{2}}{2}(x - \sqrt{2}) + \sqrt{2}\left(y - \dfrac{1}{\sqrt{2}}\right) = 0$、すなわち $x + 2y = 2\sqrt{2}$ である)
  - Example 8.4-2 (特異点での挙動：尖点をもつ曲線 $y^2 = x^3$、すなわち $F = y^2 - x^3 = 0$ を考える。$\nabla F = (-3x^2, 2y)$ は原点で $\boldsymbol{0}$ となるので、仮定 $\nabla F \neq \boldsymbol{0}$ が破れる。このとき接線の方程式 $F_x(x - a) + F_y(y - b) = 0$ は $0 = 0$ となり、接線を一意に定めることができない)

- **2. 曲面の法線ベクトルと接平面**
  - Proposition 8.4-2 (陰関数表示された曲面の法線ベクトルと接平面：方程式 $F(x, y, z) = 0$ で定まる曲面上の点 $P(a, b, c)$ を考える。この点で $\nabla F(a, b, c) \neq \mathbf{0}$ であるとする。このとき、曲面の点 $P$ における法線ベクトル（の1つ）は、勾配ベクトルに等しい： $\mathbf{n} = \nabla F(a, b, c) = (F_x(a,b,c), F_y(a,b,c), F_z(a,b,c))$ また、点 $P$ における曲面の接平面の方程式は、点 $P$ を通り法線ベクトルが $\mathbf{n}$ の平面であるから次で与えられる： $F_x(a,b,c)(x - a) + F_y(a,b,c)(y - b) \quad + F_z(a,b,c)(z - c) = 0$)
  - Proof ($P$ を通り曲面上にある任意の $C^1$ 級曲線 $\mathbf{r}(t)$（$\mathbf{r}(0) = P$）を取る)
  - Example 8.4-3 (球面上の接平面と法線：球面 $x^2 + y^2 + z^2 = 14$ 上の点 $P(1, 2, 3)$ における接平面の方程式、および法線の方程式を満たす直線の媒介変数表示を求めよ。解答: $F(x, y, z) = x^2 + y^2 + z^2 - 14 = 0$ とする。勾配ベクトルを計算すると、 $\nabla F(x, y, z) = (2x, 2y, 2z)$ 点 $P(1, 2, 3)$ における勾配ベクトル（すなわち法線ベクトル）は、 $\mathbf{n} = \nabla F(1, 2, 3) = (2(1), 2(2), 2(3)) = (2, 4, 6)$ （法線ベクトルとしては定数倍して $(1, 2, 3)$ としても良い。実際、原点中心の球の任意の点での法線ベクトルは、その点への位置ベクトルと平行になる。）接平面の方程式は、法線ベクトルを $(1, 2, 3)$ として $1(x - 1) + 2(y - 2) + 3(z - 3) = 0 \implies x + 2y + 3z - 14 = 0$ 法線の方程式（直線）の媒介変数表示は、媒介変数を $t$ として $\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix} + t \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ （すなわち $x = 1+t, y = 2+2t, z = 3+3t$）)
  - Example 8.4-4 (2曲面の交線の接線：球面 $x^2 + y^2 + z^2 = 6$ と平面 $x + y + z = 0$ の交円上の点 $(1, -2, 1)$ における接線の方向を求める。2つの曲面の法線ベクトルは $\nabla F_1 = (2, -4, 2)$、$\nabla F_2 = (1, 1, 1)$ である。交線の接ベクトルは両方に直交するので、その外積 $(2, -4, 2) \times (1, 1, 1) = (-6, 0, 6)$ の方向である。実際、この方向 $(-1, 0, 1)$ は平面の法線 $(1,1,1)$ と、球面の法線 $(1,-2,1)$ の両方に直交している)
  - Remark (曲面のグラフ表示との関係：勾配が等位面に直交するという性質は、グラフ $z = f(x,y)$ の接平面の公式を含んでいます)

---

## Chapter 9: 逆写像定理
**テーマ:** 局所的な逆関数の存在

### §9.1 ヤコビアンと局所可逆性
**内容:** ヤコビ行列式による局所的な可逆性の直感的理解

- **1. 線形写像による体積の拡大率**
  - Lemma 9.1-1 (線形写像による体積の拡大率：$A$ を $n$ 次正方行列とする。$\mathbb{R}^n$ の可測集合 $E$ に対して、像 $A(E)$ は可測であり $\mathrm{vol}(A(E)) = |\det A|\,\mathrm{vol}(E)$ が成り立つ)
  - Proof (フビニの定理（測度論）を用いる。まず $A$ が正則でない場合を考える。このとき $A(\mathbb{R}^n)$ は $\mathbb{R}^n$ の真部分空間に含まれ、その体積は $0$ である。よって $\mathrm{vol}(A(E)) = 0 = |\det A|\,\mathrm{vol}(E)$ が成り立つ)
  - Example 9.1-1 (平行四辺形の面積：$A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$ による単位正方形 $[0,1]^2$ の像は、$A$ の列ベクトル $(2, 0)$ と $(1, 3)$ が張る平行四辺形である。その面積は底辺 $2$、高さ $3$ より $6$ であり、$|\det A| = |2 \cdot 3 - 1 \cdot 0| = 6$ と一致する)

- **2. ヤコビアンと可逆性**
  - Remark (ヤコビアンが非零であることの幾何学的意味：$\mathbb{R}^n$ から $\mathbb{R}^n$ への $C^1$ 級写像 $\mathbf{y} = \mathbf{f}(\mathbf{x})$ を考えます)
  - Example 9.1-2 ($\mathbb{R}^2$ から $\mathbb{R}^2$ への写像 $\mathbf{f}(x, y) = (x^2 - y^2, 2xy)$ を考える。この写像のヤコビ行列 $J_{\mathbf{f}}(x, y)$ は次のようになる。 $J_{\mathbf{f}}(x, y) = \begin{pmatrix} 2x & -2y \\ 2y & 2x \end{pmatrix}$ ヤコビアン（行列式）を計算すると、 $\det J_{\mathbf{f}}(x, y) = (2x)(2x) - (-2y)(2y) = 4(x^2 + y^2)$ となる。したがって、原点 $(0, 0)$ を除くすべての点で $\det J_{\mathbf{f}}(x, y) \neq 0$ となる。これは、原点以外の点の周りでは、局所的に写像が潰れず、逆写像が存在し得ることを示唆している。一方、原点 $(0, 0)$ ではヤコビアンが $0$ となり、局所的な可逆性が保証されない。複素数を用いると、この写像は $z = x + iy$ に対して $f(z) = z^2$ と表せる。原点では $z^2$ は $2$ 対 $1$ の対応となり、確かに単射ではない)
  - Example 9.1-3 (ヤコビアンが非零でも大域的に単射でない例：極座標変換 $\boldsymbol{f}(r, \theta) = (r\cos\theta, r\sin\theta)$ のヤコビアンは $\det J_{\boldsymbol{f}} = r$ であり、$r > 0$ では $0$ にならない。しかし $\boldsymbol{f}(r, \theta) = \boldsymbol{f}(r, \theta + 2\pi)$ であるから、$\boldsymbol{f}$ は大域的には単射でない。ヤコビアンが非零であることから分かるのは、あくまで各点の近くでの可逆性である)

### §9.2 逆写像定理の証明の概略
**内容:** 縮小写像の原理を用いた証明の構成

- **1. 縮小写像の原理**
  - Theorem 9.2-1 (縮小写像の原理（バナッハの不動点定理）：$X \subset \mathbb{R}^n$ を空でない閉集合とし、$T: X \to X$ が、ある定数 $0 \le k < 1$ に対して $\|T(\boldsymbol{x}) - T(\boldsymbol{y})\| \le k\|\boldsymbol{x} - \boldsymbol{y}\| \quad (\boldsymbol{x}, \boldsymbol{y} \in X)$ をみたすとする。このとき、$T(\boldsymbol{x}^*) = \boldsymbol{x}^*$ をみたす $\boldsymbol{x}^* \in X$ がただ1つ存在する。さらに、任意の $\boldsymbol{x}_0 \in X$ から $\boldsymbol{x}_{m+1} = T(\boldsymbol{x}_m)$ で定めた点列は $\boldsymbol{x}^*$ に収束する)
  - Proof ($\boldsymbol{x}_0 \in X$ を任意に取り、$\boldsymbol{x}_{m+1} = T(\boldsymbol{x}_m)$ とおく)
  - Example 9.2-1 (方程式 $x = \cos x$ の解：$T(x) = \cos x$ は、$[0,1]$ から $[\cos 1, 1] \subset [0,1]$ への写像である。平均値の定理より、$x, y \in [0,1]$ に対して $\displaystyle |T(x) - T(y)| \le \sup_{[0,1]}|\sin t|\,|x - y| = \sin 1\,|x - y|$ であり、$\sin 1 \approx 0.841 < 1$ であるから、$T$ は縮小写像である。よって縮小写像の原理より、$x = \cos x$ は $[0,1]$ にただ1つの解をもつ。$x_0 = 1$ から反復すると $x_1 \approx 0.5403$、$x_2 \approx 0.8576$、$x_3 \approx 0.6543$、$x_4 \approx 0.7935$、$x_5 \approx 0.7014$、$\dots$ と振動しながら、解 $0.7390\cdots$ に収束していく)

- **2. 逆写像定理**
  - Theorem 9.2-2 (逆写像定理：$D \subset \mathbb{R}^n$ を開集合とし、写像 $\mathbf{f}: D \to \mathbb{R}^n$ は $C^1$ 級であるとする。ある点 $\mathbf{a} \in D$ において、$\mathbf{f}$ のヤコビ行列 $J_{\mathbf{f}}(\mathbf{a})$ の行列式（ヤコビアン）が非零であるとする。すなわち、 $\det J_{\mathbf{f}}(\mathbf{a}) \neq 0$ このとき、点 $\mathbf{a}$ の開近傍 $U \subset D$ と、点 $\mathbf{b} = \mathbf{f}(\mathbf{a})$ の開近傍 $V \subset \mathbb{R}^n$ が存在して、次の性質を満たす： $\mathbf{f}$ を $U$ に制限した写像 $\mathbf{f}|_U : U \to V$ は全単射（微分同相写像）である。；逆写像 $\mathbf{g} = (\mathbf{f}|_U)^{-1} : V \to U$ もまた $C^1$ 級である。；任意の $\mathbf{y} \in V$ （対応する $\mathbf{x} = \mathbf{g}(\mathbf{y}) \in U$）において、逆写像のヤコビ行列は元の写像のヤコビ行列の逆行列となる： $J_{\mathbf{g}}(\mathbf{y}) = \big[ J_{\mathbf{f}}(\mathbf{x}) \big]^{-1}$)
  - Example 9.2-2 ($\mathbb{R}^2$ から $\mathbb{R}^2$ への写像 $\mathbf{f}(r, \theta) = (r \cos \theta, r \sin \theta)$ を考える。これは極座標から直交座標への変換である。ヤコビ行列は次のようになる。 $J_{\mathbf{f}}(r, \theta) = \begin{pmatrix} \cos \theta & -r \sin \theta \\ \sin \theta & r \cos \theta \end{pmatrix}$ ヤコビアンは $\det J_{\mathbf{f}}(r, \theta) = r(\cos^2 \theta + \sin^2 \theta) = r$ となる。したがって、$r \neq 0$ である任意の点 $(r_0, \theta_0)$ においてヤコビアンは非零である。Theorem 9.2-2 より、この点の周りのある開近傍では $\mathbf{f}$ は全単射となり、$C^1$ 級の逆写像が存在する。しかし、$\mathbf{f}$ は大域的には全単射ではない。なぜなら、$\mathbf{f}(r, \theta) = \mathbf{f}(r, \theta + 2\pi)$ が成り立つからである。逆写像定理が保証するのは、あくまでヤコビアンが非零となる点の局所的な開近傍における全単射性である)
  - Proof (縮小写像の原理（Theorem 9.2-1）を用いる。まず、$A = J_{\boldsymbol{f}}(\boldsymbol{a})$ が単位行列で $\boldsymbol{a} = \boldsymbol{0}$、$\boldsymbol{f}(\boldsymbol{0}) = \boldsymbol{0}$ の場合に帰着する)
  - Example 9.2-3 (指数関数に対応する写像：$\boldsymbol{f}(x, y) = (e^x\cos y, e^x\sin y)$ を考える。ヤコビ行列は $J_{\boldsymbol{f}} = e^x\begin{pmatrix} \cos y & -\sin y \\ \sin y & \cos y \end{pmatrix}$ であり、$\det J_{\boldsymbol{f}} = e^{2x} > 0$ であるから、逆写像定理より $\boldsymbol{f}$ は至る所で局所的に可逆である。実際、$(u, v) = \boldsymbol{f}(x, y)$ とすると、$u^2 + v^2 = e^{2x}$ より局所的な逆写像は $(u, v) \mapsto \left(\dfrac{1}{2}\log(u^2 + v^2),\ \arg(u + iv)\right)$ で与えられる（$\arg$ は $y$ の近くで連続に取る）。この逆写像の $u$ に関する偏微分は $\dfrac{u}{u^2 + v^2} = e^{-x}\cos y$ であり、$J_{\boldsymbol{f}}^{-1}$ の $(1,1)$ 成分 $e^{-x}\cos y$ と一致する。一方、$\boldsymbol{f}(x, y + 2\pi) = \boldsymbol{f}(x, y)$ であるから、$\boldsymbol{f}$ は大域的には単射でない)
  - Remark (逆写像定理の主張の範囲：逆写像定理は局所的な主張であり、$\boldsymbol{f}$ が $\mathbb{R}^n$ 全体で単射になることまでは保証しません（Example 9.2-2 と Example 9.2-3 を参照）。また、$C^1$ 級という仮定は省けません)
  - Remark (縮小写像の原理を用いた証明の構成：逆写像定理の証明には、上述の「縮小写像の原理（バナッハの不動点定理）」を用いる方法が一般的です。この方法は非常に強力で、後述するように陰関数定理や、さらには無限次元空間（バナッハ空間）上の微分方程式の解の存在定理などにも直接応用できます)

### §9.3 陰関数定理との関係
**内容:** 逆写像定理から陰関数定理を導くアプローチ

- **1. 定理の同値性**
  - Proposition 9.3-1 (逆写像定理と陰関数定理の同値性：多変数関数の「逆写像定理（Theorem 9.2-2）」と「陰関数定理（Theorem 8.2-1）」は同値である)
  - Proof (逆写像定理から陰関数定理を導く。Theorem 8.2-1 の仮定のもとで、$\boldsymbol{G}(\boldsymbol{x}, \boldsymbol{y}) = \big(\boldsymbol{x}, \boldsymbol{F}(\boldsymbol{x}, \boldsymbol{y})\big)$ とおく)

- **2. 具体例と補足**
  - Example 9.3-1 (1変数の逆関数：$f(x) = x^3 + x$ の逆関数を、陰関数定理から得る。$F(y, x) = x^3 + x - y$ とおくと $F_x = 3x^2 + 1 > 0$ であるから、すべての点 $(y_0, x_0)$（$y_0 = x_0^3 + x_0$）で $x$ を $y$ の関数 $x = g(y)$ として局所的に解ける。導関数は $g'(y) = -\dfrac{F_y}{F_x} = \dfrac{1}{3x^2 + 1}$ であり、たとえば $x = 1$、$y = 2$ では $g'(2) = \dfrac{1}{4}$ である)
  - Example 9.3-2 (逆写像定理から導かれる陰関数：円 $x^2 + y^2 = 1$ の点 $(0, 1)$ の近くで、$G(x, y) = (x,\ x^2 + y^2 - 1)$ を考える。ヤコビ行列式は $\det\begin{pmatrix} 1 & 0 \\ 2x & 2y\end{pmatrix} = 2y$ であり、$(0,1)$ で $2 \neq 0$ であるから、$G(0,1) = (0,0)$ の近くで逆写像が存在する。それは $G^{-1}(u, v) = \left(u,\ \sqrt{1 - u^2 + v}\right)$ であり、$v = 0$ として陰関数 $y = \sqrt{1 - x^2}$ を読み取れる)
  - Remark (2つの定理の関係：逆写像定理と陰関数定理は、同じ内容を異なる形で述べた定理であり、どちらを出発点にしても他方が導かれます。本書では、逆写像定理を縮小写像の原理から証明し、そこから陰関数定理を導く順序で扱っています)

### §9.4 座標変換への応用
**内容:** 局所座標変換と面積素・体積素の変換

- **1. 座標変換とヤコビアン**
  - Proposition 9.4-1 (座標変換における面積・体積素の変換則：$\boldsymbol{f}$ を $\boldsymbol{u} \in \mathbb{R}^n$ の近傍で定義された $C^1$ 級の写像とし、$\det J_{\boldsymbol{f}}(\boldsymbol{u}) \neq 0$ とする。$\boldsymbol{u}$ を1つの頂点とする1辺 $\varepsilon$ の立方体 $Q_\varepsilon = \boldsymbol{u} + [0, \varepsilon]^n$ に対して $\lim_{\varepsilon \to 0}\frac{\mathrm{vol}\big(\boldsymbol{f}(Q_\varepsilon)\big)}{\mathrm{vol}(Q_\varepsilon)} = |\det J_{\boldsymbol{f}}(\boldsymbol{u})|$ が成り立つ。すなわち、微小な体積は $d\boldsymbol{x} = |\det J_{\boldsymbol{f}}(\boldsymbol{u})|\,d\boldsymbol{u}$ のように変換される)
  - Proof ($J = J_{\boldsymbol{f}}(\boldsymbol{u})$ とおき、$\boldsymbol{\rho}(\boldsymbol{z}) = \boldsymbol{f}(\boldsymbol{u} + \boldsymbol{z}) - \boldsymbol{f}(\boldsymbol{u}) - J\boldsymbol{z}$ とする)
  - Example 9.4-1 (一次変換の場合：$\boldsymbol{f}(\boldsymbol{u}) = A\boldsymbol{u}$ のとき、$J_{\boldsymbol{f}} = A$ は定数行列である。Lemma 9.1-1 より、任意の立方体 $Q$ について極限を取らずに $\mathrm{vol}(\boldsymbol{f}(Q)) = |\det A|\,\mathrm{vol}(Q)$ が等式として成り立つ)
  - Example 9.4-2 (斜交座標：$u = x + y$、$v = x - y$ とおくと、逆変換は $x = \dfrac{u + v}{2}$、$y = \dfrac{u - v}{2}$ であり、そのヤコビ行列式は $\frac{\partial(x, y)}{\partial(u, v)} = \begin{vmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & -\frac{1}{2} \end{vmatrix} = -\frac{1}{2}$ である。よって $dx\,dy = \dfrac{1}{2}\,du\,dv$ となる。領域 $D = \{(x,y) : |x + y| + |x - y| \le 2\}$ は、$(u,v)$ 平面では $|u| + |v| \le 2$ に対応し、この菱形の面積は $\dfrac{1}{2} \cdot 4 \cdot 4 = 8$ である。したがって $D$ の面積は $\dfrac{1}{2} \cdot 8 = 4$ であり、実際 $D$ は正方形 $[-1,1]^2$ に一致する)
  - Example 9.4-3 (極座標のヤコビアン：極座標 $x = r\cos\theta$、$y = r\sin\theta$ のヤコビ行列式は $\frac{\partial(x, y)}{\partial(r, \theta)} = \begin{vmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{vmatrix} = r(\cos^2\theta + \sin^2\theta) = r$ であるから、$dx\,dy = r\,dr\,d\theta$ である。これは、$(r, \theta)$ 平面の微小な長方形 $[r, r + \Delta r] \times [\theta, \theta + \Delta\theta]$ の像（扇形の一部）の面積が $\dfrac{1}{2}\big((r + \Delta r)^2 - r^2\big)\Delta\theta = r\,\Delta r\,\Delta\theta + \dfrac{1}{2}(\Delta r)^2\Delta\theta \approx r\,\Delta r\,\Delta\theta$ であることと一致する)
  - Example 9.4-4 (球座標のヤコビアン：球座標 $x = r\sin\varphi\cos\theta$、$y = r\sin\varphi\sin\theta$、$z = r\cos\varphi$ のヤコビ行列は、$(r, \varphi, \theta)$ の順に $J = \begin{pmatrix} \sin\varphi\cos\theta & r\cos\varphi\cos\theta & -r\sin\varphi\sin\theta \\ \sin\varphi\sin\theta & r\cos\varphi\sin\theta & r\sin\varphi\cos\theta \\ \cos\varphi & -r\sin\varphi & 0 \end{pmatrix}$ である。第3行で展開すると $\det J = \cos\varphi\cdot r^2\sin\varphi\cos\varphi + r\sin\varphi\cdot r\sin^2\varphi = r^2\sin\varphi(\cos^2\varphi + \sin^2\varphi) = r^2\sin\varphi$ となる)

- **2. 代表的な座標系のヤコビアン**
  - Example 9.4-5 (極座標と球座標のヤコビアン：1. 2次元：極座標変換変換式 $x = r \cos \theta, \; y = r \sin \theta$ を考える。ヤコビ行列は $J(r, \theta) = \begin{pmatrix} \frac{\partial x}{\partial r} & \frac{\partial x}{\partial \theta} \\ \frac{\partial y}{\partial r} & \frac{\partial y}{\partial \theta} \end{pmatrix} = \begin{pmatrix} \cos \theta & -r \sin \theta \\ \sin \theta & r \cos \theta \end{pmatrix}$ ヤコビアンは $\det J(r, \theta) = (\cos \theta)(r \cos \theta) - (-r \sin \theta)(\sin \theta) = r(\cos^2 \theta + \sin^2 \theta) = r$ したがって、微小面積要素は $dx dy = r \, dr d\theta$ となる。これは、「扇形」を近似する長方形の辺の長さが $dr$ と $r d\theta$（円弧の長さ）であるという図形的な直感と完全に一致する。 2. 3次元：球座標変換変換式 $x = r \sin \theta \cos \phi, \; y = r \sin \theta \sin \phi, \; z = r \cos \theta$ を考える（$\theta$ は極角、$\phi$ は方位角）)
  - Remark (変数変換公式との関係：面積素・体積素の変換則は、重積分の変数変換公式（Theorem 10.4-1）の核心です)

---

## Chapter 10: 重積分
**テーマ:** 二重積分、三重積分、累次積分、変数変換

### §10.1 二重積分の定義
**内容:** リーマン和による定義と一般領域上の積分

- **1. リーマン和による定義**
  - Definition 10.1-1 (二重リーマン積分：区間 $[a, b]$ を $m$ 個に、区間 $[c, d]$ を $n$ 個に分割し、$D$ を $m \times n$ 個の小長方形 $D_{ij}$ に分割する。各 $D_{ij}$ の面積を $\Delta A_{ij} = \Delta x_i \Delta y_j$ とし、その中に任意の代表点 $(x_{ij}^*, y_{ij}^*)$ をとる。このとき、二重リーマン和を $S_{m, n} = \sum_{i=1}^m \sum_{j=1}^n f(x_{ij}^*, y_{ij}^*) \Delta A_{ij}$ と定義する。分割の最大幅（対角線の長さの最大値）を $0$ に近づけたとき（すなわち $m, n \to \infty$）、代表点の選び方によらず $S_{m, n}$ がある一定の極限値 $I$ に収束するならば、関数 $f$ は $D$ 上で可積分（integrable）であるといい、その極限値を $D$ 上の二重積分と呼んで次のように表す： $\iint_D f(x, y) \, dA = \iint_D f(x, y) \, dx \, dy = I$)
  - Example 10.1-1 (定数関数と簡単な関数の積分：$[0,1]^2$ を $n \times n$ 等分し、代表点を右上の頂点 $\left(\dfrac{i}{n}, \dfrac{j}{n}\right)$ とする。$f = 1$ のリーマン和は $\displaystyle \sum_{i,j}\dfrac{1}{n^2} = 1$ であり、積分は $1$ である。$f = x$ では $\sum_{i=1}^n\sum_{j=1}^n\frac{i}{n}\cdot\frac{1}{n^2} = \frac{1}{n^3}\cdot n\cdot\frac{n(n+1)}{2} = \frac{n+1}{2n} \to \frac{1}{2}$ であるから、積分は $\dfrac{1}{2}$ である（可積分性は Theorem 10.1-1 による）)
  - Example 10.1-2 (可積分でない関数：$[0,1]^2$ 上で、$x, y$ がともに有理数ならば $f(x,y) = 1$、それ以外は $f(x,y) = 0$ とする。どんなに細かい分割でも、各小長方形は両方の座標が有理数である点と、両方の座標が無理数である点を含む。代表点をすべて前者に取ればリーマン和は $\sum\Delta A_{ij} = 1$ であり、すべて後者に取れば $0$ である。代表点の取り方によって極限が異なるので、$f$ は可積分でない)

- **2. 可積分性の条件**
  - Theorem 10.1-1 (有界閉領域上の連続関数の可積分性：有界閉長方形 $D = [a, b] \times [c, d]$ 上の連続関数 $f(x,y)$ は、$D$ 上で可積分である)
  - Proof ($[a,b]$ を $a = x_0 < \cdots < x_m = b$、$[c,d]$ を $c = y_0 < \cdots < y_n = d$ と分割して、小長方形 $D_{ij}$ を作る)
  - Example 10.1-3 (積 $xy$ のリーマン和：$f(x,y) = xy$ の $[0,1]^2$ 上のリーマン和を、$n \times n$ 等分、右上の頂点を代表点として計算すると $\sum_{i=1}^n\sum_{j=1}^n\frac{i}{n}\cdot\frac{j}{n}\cdot\frac{1}{n^2} = \frac{1}{n^4}\left(\frac{n(n+1)}{2}\right)^2 = \frac{(n+1)^2}{4n^2} \to \frac{1}{4}$ となり、積分は $\dfrac{1}{4}$ である)
  - Remark (可積分性の判定条件：可積分性は、$f$ が有界であり、不連続点の集合が面積 $0$ であることと同値です（ルベーグの判定条件）。この事実の証明は実解析と測度論で扱います。たとえば、グラフ上の点で不連続になる関数も、そのグラフは面積 $0$ なので可積分になります)

- **3. 一般領域上の積分**
  - Definition 10.1-2 (一般領域上の二重積分：$D$ を $xy$ 平面上の有界な領域（ある十分に大きな長方形 $R$ にすっぽり収まる領域）とする。 $f(x, y)$ を $D$ 上で定義された関数とし、これを全平面に拡張した関数 $\tilde{f}(x, y)$ を次のように定義する： $\tilde{f}(x, y) = \begin{cases} f(x, y) & ((x, y) \in D) \\ 0 & ((x, y) \notin D) \end{cases}$ このとき、$\tilde{f}$ が長方形領域 $R$ 上で可積分であるならば、$f$ は $D$ 上で可積分であるといい、その積分を次のように定義する： $\iint_D f(x, y) \, dA = \iint_R \tilde{f}(x, y) \, dA$)
  - Example 10.1-4 (円板上の積分：$D = \{x^2 + y^2 \le 1\}$ 上で $f = 1$ を積分する。$D$ を含む長方形 $R = [-1,1]^2$ を $n \times n$ 等分し、拡張 $\tilde{f} = 1_D$ のリーマン和を作ると、それは（代表点が $D$ に入る小長方形の数）$\times \left(\dfrac{2}{n}\right)^2$ である。$D$ の境界にかかる小長方形の面積の和は $n \to \infty$ で $0$ に収束するので、リーマン和は $D$ の面積に収束し、$\displaystyle\iint_D 1\,dA = \int_{-1}^1 2\sqrt{1 - x^2}\,dx = \pi$ となる)
  - Remark (面積確定でない領域：境界が面積をもつような領域（面積確定でない領域）では、$\tilde{f}$ が可積分にならず、積分が定義できないことがあります。たとえば、$[0,1]^2$ の中の有理点全体の集合上では、Example 10.1-2 の関数のように積分が定義できません)

### §10.2 累次積分とフビニの定理
**内容:** 積分順序の交換とフビニの定理の条件

- **1. 累次積分とフビニの定理**
  - Theorem 10.2-1 (フビニの定理：関数 $f(x, y)$ が長方形領域 $D = [a, b] \times [c, d]$ 上で連続であるとする。このとき、二重積分の値は、どちらの変数から先に積分しても等しくなる。すなわち、 $\iint_D f(x, y) \, dA = \int_a^b \left( \int_c^d f(x, y) \, dy \right) dx = \int_c^d \left( \int_a^b f(x, y) \, dx \right) dy$ この右辺や中央の式のように、一つの変数に着目して積分し、その結果（残った変数の関数）をさらにもう一つの変数で積分する操作を累次積分（Iterated integral）と呼ぶ)
  - Proof (以下の議論で用いるのは、$f$ が $D$ 上で可積分であることと、各 $x$ に対して $y \mapsto f(x,y)$ が $[c,d]$ 上で可積分であることだけである。連続関数ではこれらは Theorem 10.1-1 から従う。 $F(x) = \displaystyle\int_c^d f(x,y)\,dy$ とおく)
  - Example 10.2-1 (2つの順序での累次積分：$\displaystyle\iint_{[0,1]\times[0,2]}(x + y^2)\,dA$ を両方の順序で計算する。$y$ を先に積分すると $\displaystyle\int_0^1\int_0^2(x + y^2)\,dy\,dx = \int_0^1\left(2x + \frac{8}{3}\right)dx = 1 + \frac{8}{3} = \frac{11}{3}$ である。$x$ を先に積分すると $\displaystyle\int_0^2\int_0^1(x + y^2)\,dx\,dy = \int_0^2\left(\frac{1}{2} + y^2\right)dy = 1 + \frac{8}{3} = \frac{11}{3}$ であり、一致する)
  - Example 10.2-2 (積分順序で計算の難しさが変わる例：$\displaystyle\int_0^1\!\!\int_0^1 ye^{xy}\,dx\,dy$ は、$x$ を先に積分すると $\displaystyle\int_0^1ye^{xy}\,dx = e^y - 1$ であり、$\displaystyle\int_0^1(e^y - 1)\,dy = e - 2$ と簡単に計算できる。$y$ を先に積分する順序では、$\displaystyle\int_0^1ye^{xy}\,dy = \dfrac{e^x}{x} - \dfrac{e^x - 1}{x^2}$ と部分積分が必要になり、計算が煩雑になる)

- **2. 一般領域における積分順序の交換**
  - Proposition 10.2-1 (積分順序の交換が可能な条件と範囲の書き換え：$g_1, g_2$ を $[a,b]$ 上の連続関数で $g_1 \le g_2$ とし、$D = \{(x,y) : a \le x \le b,\ g_1(x) \le y \le g_2(x)\}$（縦線領域）とする。$f$ が $D$ 上で連続ならば $\iint_D f(x,y)\,dA = \int_a^b\left(\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\right)dx$ が成り立つ。同様に、$h_1 \le h_2$ を $[c,d]$ 上の連続関数とし、$D = \{(x,y) : c \le y \le d,\ h_1(y) \le x \le h_2(y)\}$（横線領域）ならば $\iint_D f(x,y)\,dA = \int_c^d\left(\int_{h_1(y)}^{h_2(y)}f(x,y)\,dx\right)dy$ が成り立つ)
  - Proof ($D$ を含む長方形 $R = [a,b] \times [c,d']$ を取り、$D$ の外で $0$ とした拡張を $\tilde{f}$ とする)
  - Example 10.2-3 (三角形領域の積分と順序の交換：$D = \{0 \le y \le x \le 1\}$ 上で $\displaystyle\iint_D xy\,dA$ を求める。縦線領域として $\displaystyle\int_0^1\int_0^xxy\,dy\,dx = \int_0^1\frac{x^3}{2}\,dx = \frac{1}{8}$ である。横線領域（$0 \le y \le 1$、$y \le x \le 1$）として $\displaystyle\int_0^1\int_y^1xy\,dx\,dy = \int_0^1\frac{y(1 - y^2)}{2}\,dy = \frac{1}{2}\left(\frac{1}{2} - \frac{1}{4}\right) = \frac{1}{8}$ であり、一致する)
  - Example 10.2-4 (順序交換による計算：$\displaystyle\int_0^1\int_x^1e^{y^2}\,dy\,dx$ は、内側の積分 $\displaystyle\int_x^1e^{y^2}\,dy$ が初等関数で表せないので、このままでは計算できない。積分領域 $\{0 \le x \le 1,\ x \le y \le 1\}$ は $\{0 \le y \le 1,\ 0 \le x \le y\}$ とも表せるので、順序を交換すると $\int_0^1\int_0^ye^{y^2}\,dx\,dy = \int_0^1ye^{y^2}\,dy = \left[\frac{1}{2}e^{y^2}\right]_0^1 = \frac{e - 1}{2}$ と計算できる)
  - Remark (積分順序を交換する意義と選び方：累次積分に行き詰まったら、領域を図示して積分順序を交換してみるのが有効です。被積分関数の形と領域の形を見て、内側の積分が初等関数で計算できる順序を選びます)

### §10.3 極座標への変換
**内容:** 極座標変換のヤコビアンとガウス積分などの応用

- **1. 極座標変換の公式**
  - Theorem 10.3-1 (二重積分の極座標変換：$D \subset \mathbb{R}^2$ が、極座標で $E = \{(r,\theta) : \alpha \le \theta \le \beta,\ r_1(\theta) \le r \le r_2(\theta)\}$（$\beta - \alpha \le 2\pi$、$0 \le r_1 \le r_2$、$r_1, r_2$ は連続）と表されるとする。このとき、$D$ 上の連続関数 $f$ に対して $\iint_D f(x,y)\,dx\,dy = \iint_E f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta$ が成り立つ。すなわち、$dx\,dy = r\,dr\,d\theta$ である)
  - Proof (極座標変換 $\boldsymbol{f}(r,\theta) = (r\cos\theta, r\sin\theta)$ は $C^1$ 級で、ヤコビ行列式は $\det\begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix} = r$ である)
  - Example 10.3-1 (円板上の積分：$\displaystyle\iint_{x^2+y^2\le a^2}(x^2 + y^2)\,dx\,dy = \int_0^{2\pi}\!\!\int_0^ar^2\cdot r\,dr\,d\theta = 2\pi\cdot\frac{a^4}{4} = \frac{\pi a^4}{2}$ である)
  - Example 10.3-2 (半円領域上の積分：$D = \{x^2 + y^2 \le 1,\ y \ge 0\}$ は $0 \le \theta \le \pi$、$0 \le r \le 1$ で表される。よって $\displaystyle\iint_Dy\,dA = \int_0^\pi\!\!\int_0^1r\sin\theta\cdot r\,dr\,d\theta = \frac{1}{3}\int_0^\pi\sin\theta\,d\theta = \frac{2}{3}$ である)

- **2. ガウス積分**
  - Theorem 10.3-2 (ガウス積分：$\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$)
  - Proof ($I_R = \displaystyle\int_0^Re^{-x^2}\,dx$ とおく。正方形 $Q_R = [0,R]^2$ 上の $e^{-(x^2+y^2)}$ の積分は、フビニの定理（Theorem 10.2-1）より $I_R^2$ に等しい)
  - Example 10.3-3 (ガウス積分の応用：$a > 0$ に対して、$x = u/\sqrt{a}$ と置換すると $\displaystyle\int_{-\infty}^\infty e^{-ax^2}\,dx = \frac{1}{\sqrt{a}}\int_{-\infty}^\infty e^{-u^2}\,du = \sqrt{\frac{\pi}{a}}$ である。$a = \dfrac{1}{2}$ とすると $\displaystyle\int_{-\infty}^\infty e^{-x^2/2}\,dx = \sqrt{2\pi}$ であるから、標準正規分布の密度 $\dfrac{1}{\sqrt{2\pi}}e^{-x^2/2}$ の全区間での積分は $1$ である)
  - Remark (ガウス積分の位置づけ：ガウス積分は、フーリエ変換（フーリエ解析）や確率論で基本的な役割を果たします。$e^{-x^2}$ の不定積分は初等関数で表せませんが、定積分の値は、2次元に次元を上げて極座標変換を用いることで求められます)

### §10.4 三重積分と一般的な変数変換
**内容:** 円柱座標・球座標への変換と一般のヤコビアン

- **1. 三重積分の一般変数変換公式**
  - Theorem 10.4-1 (三重積分の一般変数変換公式：$U \subset \mathbb{R}^n$ を開集合とし、$\boldsymbol{f}: U \to \mathbb{R}^n$ を単射な $C^1$ 級写像で、$U$ 上で $\det J_{\boldsymbol{f}} \neq 0$ をみたすものとする。$E \subset U$ を、境界の体積が $0$ であるコンパクト集合とし、$D = \boldsymbol{f}(E)$ とおく。このとき、$D$ 上の連続関数 $g$ に対して $\int_D g(\boldsymbol{x})\,d\boldsymbol{x} = \int_E g(\boldsymbol{f}(\boldsymbol{u}))\,|\det J_{\boldsymbol{f}}(\boldsymbol{u})|\,d\boldsymbol{u}$ が成り立つ。特に $n = 3$ では、$(x,y,z) = \boldsymbol{f}(u,v,w)$ として $dx\,dy\,dz = \left|\dfrac{\partial(x,y,z)}{\partial(u,v,w)}\right|du\,dv\,dw$ である)
  - Proof ($J = J_{\boldsymbol{f}}$ とおく)
  - Example 10.4-1 (一次変換による変数変換：$D = \{|x| + |y| \le 1\}$ 上で $\displaystyle\iint_D(x^2 - y^2)\,dA$ を求める。$u = x + y$、$v = x - y$ とおくと $|x| + |y| = \max(|u|, |v|)$ であるから、$D$ は $E = [-1,1]^2$ に対応する。逆変換 $x = \dfrac{u + v}{2}$、$y = \dfrac{u - v}{2}$ のヤコビ行列式の絶対値は $\dfrac{1}{2}$ であり、$x^2 - y^2 = uv$ であるから $\iint_D(x^2 - y^2)\,dA = \frac{1}{2}\iint_{[-1,1]^2}uv\,du\,dv = \frac{1}{2}\left(\int_{-1}^1u\,du\right)\left(\int_{-1}^1v\,dv\right) = 0$ である)
  - Example 10.4-2 (楕円領域の面積：$x = au$、$y = bv$（$a, b > 0$）とおくと、ヤコビ行列式は $ab$ であり、楕円領域 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} \le 1$ は単位円板 $u^2 + v^2 \le 1$ に対応する。よって楕円の面積は $\displaystyle\iint dx\,dy = ab\iint_{u^2+v^2\le1}du\,dv = \pi ab$ である)
  - Remark (変数変換公式の厳密性：変数変換公式は、ルベーグ積分の枠組みでより一般に（可測関数と一般の微分同相に対して）示すことができます（測度論）。この節の証明は、連続関数と $C^1$ 級の微分同相に対するものです)

- **2. 円柱座標・球座標**
  - Proposition 10.4-1 (円柱座標・球座標のヤコビアンと積分公式：[円柱座標] 底面が極座標で高さが $z$。$x = r \cos \theta, \ y = r \sin \theta, \ z = z$。ヤコビアンは $r$。 $dx \, dy \, dz = r \, dr \, d\theta \, dz$ [球座標] 原点からの距離 $r$、$z$ 軸の正の向きから測った天頂角 $\phi$（$0 \le \phi \le \pi$）、$x$ 軸からの偏角 $\theta$（$0 \le \theta < 2\pi$）。 $x = r \sin \phi \cos \theta, \quad y = r \sin \phi \sin \theta, \quad z = r \cos \phi$ ヤコビアンの絶対値は $r^2 \sin \phi$。 $dx \, dy \, dz = r^2 \sin \phi \, dr \, d\phi \, d\theta$)
  - Proof (Theorem 10.4-1 の公式に従い、$3 \times 3$ 行列式 $J = \frac{\partial(x, y, z)}{\partial(r, \phi, \theta)}$ を計算する)
  - Example 10.4-3 (球の体積：半径 $R$ の球 $D = \{(x, y, z) \mid x^2 + y^2 + z^2 \le R^2\}$ の体積 $V$ を求めよ。 [解答] 球の体積は、領域 $D$ において定数関数 $1$ を三重積分したものである。$\displaystyle V = \iiint_D 1 \, dx \, dy \, dz$ 直交座標では複雑だが、球座標に変換すると積分領域 $E$ は $0 \le r \le R$、$0 \le \phi \le \pi$、$0 \le \theta \le 2\pi$ という直方体と同等の極めて単純な範囲となる。 $V = \iiint_E 1 \cdot |J| \, dr \, d\phi \, d\theta = \int_0^{2\pi} \int_0^\pi \int_0^R r^2 \sin \phi \, dr \, d\phi \, d\theta$ フビニの定理を用いて塁次積分を行う。被積分関数がそれぞれの変数の関数の積で、積分区間がすべて定数であるため、それぞれの積分の積に完全に分解できる。 $V = \left( \int_0^{2\pi} d\theta \right) \left( \int_0^\pi \sin \phi \, d\phi \right) \left( \int_0^R r^2 \, dr \right) = [\theta]_0^{2\pi} \cdot [-\cos \phi]_0^\pi \cdot \left[ \frac{r^3}{3} \right]_0^R = (2\pi) \cdot (-\cos \pi - (-\cos 0)) \cdot \left( \frac{R^3}{3} \right) = 2\pi \cdot (1 + 1) \cdot \frac{R^3}{3} = \frac{4\pi R^3}{3}$)
  - Example 10.4-4 (円柱座標を用いる積分：放物面 $z = x^2 + y^2$ と平面 $z = 4$ で囲まれた領域は、円柱座標で $0 \le r \le 2$、$r^2 \le z \le 4$ と表される。その体積は $\int_0^{2\pi}\!\!\int_0^2\!\!\int_{r^2}^4r\,dz\,dr\,d\theta = \int_0^{2\pi}\!\!\int_0^2(4 - r^2)\,r\,dr\,d\theta = 2\pi\left[2r^2 - \frac{r^4}{4}\right]_0^2 = 8\pi$ である)
  - Example 10.4-5 (球殻上の積分：$1 \le \sqrt{x^2 + y^2 + z^2} \le 2$ 上で $\dfrac{1}{x^2 + y^2 + z^2}$ を積分する。球座標では被積分関数は $\dfrac{1}{r^2}$ であるから $\iiint\frac{dV}{x^2 + y^2 + z^2} = \int_0^{2\pi}\!\!\int_0^\pi\!\!\int_1^2\frac{1}{r^2}\,r^2\sin\phi\,dr\,d\phi\,d\theta = 2\pi\cdot2\cdot1 = 4\pi$ である)

### §10.5 広義重積分と収束条件
**内容:** 非有界領域・無界関数上の広義重積分の評価

- **1. 広義重積分の定義**
  - Definition 10.5-1 (非有界領域上の広義重積分：$D$ を $\mathbb{R}^2$ （または $\mathbb{R}^n$）全体、あるいはその部分領域で非有界なもの（どこまでも広がる領域）とする。 $f(x, y)$ が $D$ 上のすべての有界閉部分領域上で可積分であるとする。 $D$ の有界な部分領域の増大列 $D_1 \subset D_2 \subset \dots \subset D_n \subset \dots$ を取り、$\displaystyle \bigcup_{n=1}^\infty D_n = D$ となるようにする（これを近似列と呼ぶ）。関数が非負（$f \ge 0$）の場合、積分列 $\displaystyle I_n = \iint_{D_n} f \, dx \, dy$ の極限 $\displaystyle \lim_{n\to\infty} I_n$ が有限値に収束し、これが近似列の選び方によらないとき、関数 $f$ は $D$ 上で広義積分可能であるといい、その極限値を広義重積分の値とする。 $\iint_D f(x, y) \, dx \, dy = \lim_{n \to \infty} \iint_{D_n} f(x, y) \, dx \, dy$ 一般の符号をとる関数 $f$ は、$f^+(x,y) = \max(f, 0)$ （正の部分）と $f^-(x,y) = \max(-f, 0)$ （負の部分）に分け、$f = f^+ - f^-$ と表す。 $f^+$ と $f^-$ の両方が広義積分可能であるとき、$f$ は $D$ 上で絶対可積分であるといい、積分の値をそれぞれの極限値の差として定義する)
  - Example 10.5-1 (全平面でのガウス型積分：$\displaystyle\iint_{\mathbb{R}^2}e^{-(x^2+y^2)}\,dx\,dy$ は非有界領域上の広義重積分である。円板 $D_n = \{x^2 + y^2 \le n^2\}$ の増大列では、極座標変換により $\displaystyle\iint_{D_n} = \int_0^{2\pi}\!\!\int_0^ne^{-r^2}r\,dr\,d\theta = \pi(1 - e^{-n^2}) \to \pi$ である。正方形 $[-n,n]^2$ の増大列では、フビニの定理より $\left(\displaystyle\int_{-n}^ne^{-x^2}dx\right)^2 \to (\sqrt{\pi})^2 = \pi$（Theorem 10.3-2）であり、同じ値になる)
  - Definition 10.5-2 (無界関数の広義重積分：領域 $D$ は有界であるが、領域内のある特異点 $P \in D$ （例えば原点）の周りで関数 $f(x, y)$ の値が無限大に発散する場合を考える。この特異点を含む微小な領域を取り除いた有界な領域 $D_\varepsilon$ を考える（例えば $P$ を中心とする半径 $\varepsilon$ の円盤を取り除く）。 $\varepsilon \to 0$ としたときの極限 $\lim_{\varepsilon \to 0} \iint_{D_\varepsilon} |f(x, y)| \, dx \, dy$ が有限値に収束・確定するとき、$f$ は広義積分の意味で可積分であるという)
  - Example 10.5-2 (特異点をもつ積分：$\displaystyle\iint_{x^2+y^2\le1}\frac{dx\,dy}{(x^2 + y^2)^{\alpha/2}}$ は、特異点 $(0,0)$ を除いた $D_\varepsilon = \{\varepsilon^2 \le x^2 + y^2 \le 1\}$ 上で極座標変換を行うと $\int_0^{2\pi}\!\!\int_\varepsilon^1r^{1-\alpha}\,dr\,d\theta \quad = 2\pi\int_\varepsilon^1r^{1-\alpha}\,dr$ となる。$\alpha < 2$ ならば $\varepsilon \to 0$ で $\dfrac{2\pi}{2 - \alpha}$ に収束し、$\alpha = 2$ では $2\pi\log\dfrac{1}{\varepsilon} \to \infty$、$\alpha > 2$ では $\dfrac{2\pi(\varepsilon^{2-\alpha} - 1)}{\alpha - 2} \to \infty$ となる。よって $\alpha < 2$ で収束し、$\alpha \ge 2$ で発散する)

- **2. 収束判定法**
  - Proposition 10.5-1 (比較判定法：領域 $D$ 上で $0 \le f(x, y) \le g(x, y)$ が常に成り立っているとする。 $\displaystyle \iint_D g(x, y) \, dx\,dy$ が収束するならば、それより「小さい」$\displaystyle \iint_D f(x, y) \, dx\,dy$ も収束する。；$\displaystyle \iint_D f(x, y) \, dx\,dy$ が発散（$\infty$）するならば、それより「大きい」$\displaystyle \iint_D g(x, y) \, dx\,dy$ も発散する)
  - Proof (領域 $D$ の有界部分領域の増大列 $D_n$ を取り、$I_n(f) = \displaystyle\iint_{D_n}f$、$I_n(g) = \displaystyle\iint_{D_n}g$ とおく。$0 \le f \le g$ より $I_n(f) \le I_n(g)$ である)
  - Example 10.5-3 (収束する例：$\displaystyle\iint_{\mathbb{R}^2}\frac{dx\,dy}{(1 + x^2 + y^2)^2}$ は、極座標で $2\pi\displaystyle\int_0^\infty\frac{r}{(1 + r^2)^2}\,dr = 2\pi\left[-\frac{1}{2(1 + r^2)}\right]_0^\infty = \pi$ と直接計算できる。比較判定法を用いる場合は、$r \ge 1$ で $\dfrac{1}{(1 + r^2)^2} \le \dfrac{1}{r^4}$ であり、$\displaystyle\iint_{r\ge1}\frac{dA}{r^4} = 2\pi\int_1^\infty r^{-3}\,dr = \pi$ が収束するので、$r \ge 1$ の部分の収束が確認できる（$r \le 1$ の部分は有界領域上の連続関数の積分である）)
  - Example 10.5-4 (発散する例：$\displaystyle\iint_{r\ge1}\frac{dx\,dy}{x^2 + y^2}$ は、極座標で $2\pi\displaystyle\int_1^\infty\frac{dr}{r} = \infty$ となり、発散する)

- **3. ガンマ関数・ベータ関数への応用**
  - Definition 10.5-3 (ガンマ関数・ベータ関数：$s > 0$ に対して $\Gamma(s) = \int_0^\infty t^{s-1}e^{-t}\,dt$ をガンマ関数といい、$p, q > 0$ に対して $B(p,q) = \int_0^1t^{p-1}(1 - t)^{q-1}\,dt$ をベータ関数という)
  - Example 10.5-5 (ガンマ関数の値：$\Gamma(1) = \displaystyle\int_0^\infty e^{-t}\,dt = 1$ である。部分積分により $\Gamma(s+1) = \displaystyle\int_0^\infty t^se^{-t}\,dt = \big[-t^se^{-t}\big]_0^\infty + s\int_0^\infty t^{s-1}e^{-t}\,dt = s\Gamma(s)$ であるから、$\Gamma(n) = (n-1)!$ である。また、$t = x^2$ とおくと $\Gamma\!\left(\dfrac{1}{2}\right) = \displaystyle\int_0^\infty t^{-1/2}e^{-t}\,dt = 2\int_0^\infty e^{-x^2}\,dx = \sqrt{\pi}$（ガウス積分）である)
  - Theorem 10.5-1 (ベータ関数とガンマ関数の関係：$p, q > 0$ に対して $B(p,q) = \frac{\Gamma(p)\,\Gamma(q)}{\Gamma(p + q)}$ が成り立つ)
  - Proof ($\Gamma(p)\Gamma(q) = \displaystyle\iint_{(0,\infty)^2}x^{p-1}y^{q-1}e^{-(x+y)}\,dx\,dy$ である（被積分関数は非負であり、累次積分と広義重積分は一致する）)
  - Example 10.5-6 (ベータ関数の値とウォリス積分：$B\!\left(\dfrac{1}{2}, \dfrac{1}{2}\right) = \dfrac{\Gamma(1/2)^2}{\Gamma(1)} = \pi$ である。また、$t = \sin^2\theta$ と置換すると $dt = 2\sin\theta\cos\theta\,d\theta$ であるから $\int_0^{\pi/2}\sin^{2m-1}\theta\cos^{2n-1}\theta\,d\theta = \frac{1}{2}\int_0^1t^{m-1}(1 - t)^{n-1}\,dt = \frac{1}{2}B(m,n)$ である。$n = \dfrac{1}{2}$ とすると $\displaystyle\int_0^{\pi/2}\sin^{2m-1}\theta\,d\theta = \dfrac{\sqrt{\pi}}{2}\cdot\dfrac{\Gamma(m)}{\Gamma(m + 1/2)}$ となり、これがウォリス積分の値を与える。たとえば $m = \dfrac{3}{2}$ とすると $\displaystyle\int_0^{\pi/2}\sin^2\theta\,d\theta = \dfrac{\sqrt{\pi}}{2}\cdot\dfrac{\Gamma(3/2)}{\Gamma(2)} = \dfrac{\pi}{4}$ である)
  - Remark (ガンマ関数の拡張としての意味：ガンマ関数は階乗の実数・複素数への拡張であり、$\Gamma(n) = (n-1)!$ をみたします。複素解析や確率論でも再び現れます)

---

## Chapter 11: 曲線と曲面
**テーマ:** パラメータ表示、弧長、接線、法線の厳密な定義

### §11.1 パラメータ曲線と正則性
**内容:** 正則曲線の定義と弧長パラメータ

- **1. パラメータ曲線の定義**
  - Definition 11.1-1 (パラメータ曲線：$I \subset \mathbb{R}$ を区間とする。$I$ から $\mathbb{R}^n$ （通常は $n=2, 3$）への連続写像 $\mathbf{r}: I \to \mathbb{R}^n, \quad t \mapsto \mathbf{r}(t) = \begin{pmatrix} x_1(t) \\ \vdots \\ x_n(t) \end{pmatrix}$ をパラメータ曲線（parametrized curve）、あるいは単に曲線と呼ぶ。変数 $t$ をパラメータ（媒介変数）と呼び、$x_1(t), \dots, x_n(t)$ の成分表示を曲線のパラメータ表示と呼ぶ)
  - Example 11.1-1 (円・楕円・螺旋のパラメータ表示：$\boldsymbol{r}(t) = (\cos t, \sin t)$ は単位円、$\boldsymbol{r}(t) = (a\cos t, b\sin t)$ は楕円、$\boldsymbol{r}(t) = (\cos t, \sin t, t)$ は円柱螺旋のパラメータ表示である。速度ベクトルは、それぞれ $(-\sin t, \cos t)$、$(-a\sin t, b\cos t)$、$(-\sin t, \cos t, 1)$ である)
  - Example 11.1-2 (同じ曲線の異なるパラメータ表示：$\boldsymbol{r}_1(t) = (\cos t, \sin t)$（$0 \le t \le 2\pi$）と $\boldsymbol{r}_2(t) = (\cos 2t, \sin 2t)$（$0 \le t \le \pi$）は、どちらも単位円全体を1周するが、速度ベクトルの大きさは $\|\boldsymbol{r}_1'\| = 1$、$\|\boldsymbol{r}_2'\| = 2$ で異なる)

- **2. 正則曲線**
  - Definition 11.1-2 (正則曲線：パラメータ曲線 $\mathbf{r}: I \to \mathbb{R}^n$ が $C^1$ 級（各成分 $x_i(t)$ が連続的微分可能）であるとする。 $I$ 上のすべての点 $t$ において、速度ベクトルが零ベクトルにならない、すなわち $\mathbf{r}'(t) = \frac{d\mathbf{r}}{dt} = \begin{pmatrix} x_1'(t) \\ \vdots \\ x_n'(t) \end{pmatrix} \neq \mathbf{0}$ を満たすとき、曲線 $\mathbf{r}$ は正則（regular）であるという。あるいはこの曲線を正則曲線と呼ぶ)
  - Example 11.1-3 (正則でない曲線：$\boldsymbol{r}(t) = (t^2, t^3)$ は $t = 0$ で $\boldsymbol{r}'(0) = (0, 0) = \boldsymbol{0}$ となり、原点に尖点（cusp）をもつ。また $\boldsymbol{r}(t) = (t^3, t^3)$ の像は直線 $y = x$ であるが、$t = 0$ で $\boldsymbol{r}'(0) = \boldsymbol{0}$ となるので、このパラメータ表示としては正則でない)
  - Remark (正則性の幾何学的意味：速度ベクトル $\mathbf{r}'(t)$ は、曲線上の点 $\mathbf{r}(t)$ における接ベクトル（tangent vector）を表します)

- **3. 弧長パラメータ**
  - Definition 11.1-3 (弧長パラメータ：正則曲線 $\boldsymbol{r}(t)$（$a \le t \le b$）に対して、基準点 $\boldsymbol{r}(a)$ から曲線に沿って測った長さ（次節で厳密に定義する）は $s = s(t) = \int_a^t \|\boldsymbol{r}'(\tau)\|\,d\tau$ で与えられる。$s(t)$ が逆関数 $t = t(s)$ をもつこと（Proposition 11.1-1）を用いて、パラメータを $t$ から $s$ に取り替えた表示 $\tilde{\boldsymbol{r}}(s) = \boldsymbol{r}(t(s))$ を、弧長パラメータによる表示（自然なパラメータ表示）と呼ぶ)
  - Example 11.1-4 (円の弧長パラメータ表示：半径 $R$ の円 $\boldsymbol{r}(t) = (R\cos t, R\sin t)$ では $\|\boldsymbol{r}'(t)\| = R$ であるから、$s = Rt$ である。$t = s/R$ を代入すると $\boldsymbol{r}(s) = \left(R\cos\dfrac{s}{R}, R\sin\dfrac{s}{R}\right)$ であり、$\boldsymbol{r}'(s) = \left(-\sin\dfrac{s}{R}, \cos\dfrac{s}{R}\right)$ の大きさは $1$ である)
  - Proposition 11.1-1 (正則曲線の弧長パラメータ化：$\boldsymbol{r}: [a,b] \to \mathbb{R}^n$ を $C^1$ 級の正則曲線とし、$\displaystyle s(t) = \int_a^t\|\boldsymbol{r}'(\tau)\|\,d\tau$ とおく。このとき、$s$ は $[a,b]$ から $[0, L]$（$L = s(b)$）への狭義単調増加な $C^1$ 級の全単射であり、逆関数 $t(s)$ も $C^1$ 級である。さらに $\tilde{\boldsymbol{r}}(s) = \boldsymbol{r}(t(s))$ は $C^1$ 級で、$\left\|\dfrac{d\tilde{\boldsymbol{r}}}{ds}\right\| = 1$ をみたす)
  - Proof ($\|\boldsymbol{r}'\|$ は連続であるから、微分積分学の基本定理より $s'(t) = \|\boldsymbol{r}'(t)\|$ であり、これは連続で、正則性より $s'(t) > 0$ である。したがって $s$ は $C^1$ 級の狭義単調増加関数であり、$[a,b]$ から $[0,L]$ への全単射である)
  - Remark (弧長パラメータの最大の特徴：弧長パラメータ表示は、曲線上を常に速さ $1$ で動く等速運動の表示です。パラメータの取り方による「速さ」の違いが消えるので、曲線の形そのものがもつ性質（曲がり具合を表す曲率など）を、パラメータの取り方に依存せずに調べるための標準的な道具になります)

### §11.2 曲線の弧長の計算
**内容:** 曲線の長さの定義と計算例

- **1. 弧長の定義**
  - Definition 11.2-1 (曲線の弧長：$[a, b]$ 上で定義された曲線 $\mathbf{r}(t)$ （$\mathbb{R}^n$）について考える。区間の分割 $\Delta: a = t_0 < t_1 < \dots < t_N = b$ をとる。これに対応する曲線上の点列 $\mathbf{r}(t_0), \mathbf{r}(t_1), \dots, \mathbf{r}(t_N)$ を結ぶ折れ線の長さの総和 $L(\Delta) = \sum_{i=1}^N \|\mathbf{r}(t_i) - \mathbf{r}(t_{i-1})\|$ を考える。分割の最大幅 $\displaystyle |\Delta| = \max_i (t_i - t_{i-1})$ を $0$ に近づけたときの極限が存在するとき、その極限値 $L$ を曲線の弧長（Arc length）という)
  - Example 11.2-1 (折れ線近似による弧長：$\boldsymbol{r}(t) = (t, t)$（$0 \le t \le 1$）では、任意の分割に対して折れ線の長さは $\displaystyle \sum_i\sqrt{2}\,\Delta t_i = \sqrt{2}$ となる。したがって弧長は $\sqrt{2}$ である。また、単位円に内接する正 $N$ 角形の周長は $2N\sin\dfrac{\pi}{N}$ であり、$N \to \infty$ のとき $2\pi$ に近づく)

- **2. 弧長の計算公式**
  - Theorem 11.2-1 (弧長の積分公式：曲線 $\mathbf{r}: [a, b] \to \mathbb{R}^n$ が $C^1$ 級であるとき、その弧長 $L$ は存在し、次の定積分で与えられる： $L = \int_a^b \|\mathbf{r}'(t)\| \, dt = \int_a^b \sqrt{(x_1'(t))^2 + \dots + (x_n'(t))^2} \, dt$)
  - Proof ($\varepsilon > 0$ を任意に取る)
  - Example 11.2-2 (円柱螺旋の弧長：空間内の曲線 $\mathbf{r}(t)$ が次のように与えられているとする（$a > 0, c > 0$）。 $\mathbf{r}(t) = \begin{pmatrix} a \cos t \\ a \sin t \\ ct \end{pmatrix} \quad (0 \le t \le 2\pi)$ この曲線（円柱底面から高さ $2\pi c$ まで1周する螺旋）の長さ $L$ を求める。 [解答] 速度ベクトル $\mathbf{r}'(t)$ は $\mathbf{r}'(t) = \begin{pmatrix} -a \sin t \\ a \cos t \\ c \end{pmatrix}$ その大きさは $\|\mathbf{r}'(t)\| = \sqrt{(-a \sin t)^2 + (a \cos t)^2 + c^2} = \sqrt{a^2(\sin^2 t + \cos^2 t) + c^2} = \sqrt{a^2 + c^2}$ 驚くべきことに、この螺旋は速度の大きさが常に一定（$\sqrt{a^2+c^2}$）の曲線である。したがって、区間 $[0, 2\pi]$ における弧長は、 $L = \int_0^{2\pi} \|\mathbf{r}'(t)\| \, dt = \int_0^{2\pi} \sqrt{a^2 + c^2} \, dt = \left[ \sqrt{a^2 + c^2} \, t \right]_0^{2\pi} = 2\pi\sqrt{a^2 + c^2}$ となる。なお、$c=0$ とすると $L = 2\pi a$ となり、これは半径 $a$ の円周の長さに一致する)
  - Example 11.2-3 (グラフの弧長：関数 $y = f(x)$ のグラフを $\boldsymbol{r}(x) = (x, f(x))$ とみると、$\|\boldsymbol{r}'(x)\| = \sqrt{1 + f'(x)^2}$ であるから、$[a,b]$ での弧長は $\displaystyle\int_a^b\sqrt{1 + f'(x)^2}\,dx$ である。たとえば $f(x) = \cosh x$ では $\sqrt{1 + \sinh^2 x} = \cosh x$ であるから、$[0,1]$ での弧長は $\displaystyle\int_0^1\cosh x\,dx = \sinh 1$ である)
  - Example 11.2-4 (サイクロイドの弧長：サイクロイド $\boldsymbol{r}(t) = (t - \sin t,\ 1 - \cos t)$（$0 \le t \le 2\pi$）では、$\boldsymbol{r}'(t) = (1 - \cos t, \sin t)$ であり、$\|\boldsymbol{r}'(t)\|^2 = 2 - 2\cos t = 4\sin^2\dfrac{t}{2}$ より $\|\boldsymbol{r}'(t)\| = 2\sin\dfrac{t}{2}$ である（$0 \le t \le 2\pi$ で $\sin\dfrac{t}{2} \ge 0$）。よって $L = \displaystyle\int_0^{2\pi}2\sin\frac{t}{2}\,dt = \left[-4\cos\frac{t}{2}\right]_0^{2\pi} = 8$ である)
  - Remark (楕円の周長について：螺旋のように綺麗に積分できるのは稀です)

### §11.3 パラメータ曲面と面積要素
**内容:** 曲面の正則性と面積素の導出

- **1. パラメータ曲面と正則性**
  - Definition 11.3-1 (パラメータ曲面：$D \subset \mathbb{R}^2$ を領域とする。$D$ から空間 $\mathbb{R}^3$ への連続写像 $\mathbf{r}: D \to \mathbb{R}^3, \quad (u, v) \mapsto \mathbf{r}(u, v) = \begin{pmatrix} x(u, v) \\ y(u, v) \\ z(u, v) \end{pmatrix}$ をパラメータ曲面（parametrized surface）、あるいは単に曲面と呼ぶ。変数 $u, v$ をパラメータと呼び、$D$ をパラメータ領域と呼ぶ)
  - Example 11.3-1 (球面・円柱・グラフのパラメータ表示：半径 $R$ の球面は $\boldsymbol{r}(\theta, \phi) = (R\sin\phi\cos\theta,\ R\sin\phi\sin\theta,\ R\cos\phi)$（$0 \le \theta \le 2\pi$、$0 \le \phi \le \pi$）、単位円柱は $\boldsymbol{r}(u, v) = (\cos u, \sin u, v)$ と表せる。また、グラフ $z = f(x,y)$ は $\boldsymbol{r}(x,y) = (x, y, f(x,y))$ と表せる)
  - Definition 11.3-2 (正則曲面：パラメータ曲面 $\mathbf{r}(u, v)$ が $C^1$ 級（各成分が $u, v$ について連続的偏微分可能）であるとする。写像 $\mathbf{r}$ の各パラメータ成分に対する偏導関数（接ベクトル）を考える： $\mathbf{r}_u(u, v) = \frac{\partial \mathbf{r}}{\partial u} = \begin{pmatrix} x_u \\ y_u \\ z_u \end{pmatrix}, \quad \mathbf{r}_v(u, v) = \frac{\partial \mathbf{r}}{\partial v} = \begin{pmatrix} x_v \\ y_v \\ z_v \end{pmatrix}$ 領域 $D$ 上のすべての点 $(u, v)$ において、これら2つのベクトルが一次独立であるとき、曲面 $\mathbf{r}$ は正則（regular）であるという。※一次独立という条件は、空間ベクトルにおいては外積を用いて $\mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}$ と同値である)
  - Example 11.3-2 (球面の正則性：球面 $\boldsymbol{r}(\theta, \phi) = (R\sin\phi\cos\theta,\ R\sin\phi\sin\theta,\ R\cos\phi)$ について、$\boldsymbol{r}_\phi = (R\cos\phi\cos\theta,\ R\cos\phi\sin\theta,\ -R\sin\phi)$、$\boldsymbol{r}_\theta = (-R\sin\phi\sin\theta,\ R\sin\phi\cos\theta,\ 0)$ であり、外積を計算すると $\boldsymbol{r}_\phi \times \boldsymbol{r}_\theta = R^2\sin\phi\,(\sin\phi\cos\theta,\ \sin\phi\sin\theta,\ \cos\phi) = R^2\sin\phi\,\hat{\boldsymbol{r}}$ である（$\hat{\boldsymbol{r}} = \boldsymbol{r}/R$ は単位法線）。$0 < \phi < \pi$ では $\boldsymbol{r}_\phi \times \boldsymbol{r}_\theta \neq \boldsymbol{0}$ であるが、極 $\phi = 0, \pi$ では $\boldsymbol{0}$ となり、このパラメータ表示は極では正則でない)
  - Remark (正則性の幾何学的意味（法線ベクトルと接平面：$u$-曲線（$v$ を固定した線）の接ベクトル $\mathbf{r}_u$ と、$v$-曲線の接ベクトル $\mathbf{r}_v$ が一次独立であることは、その点において明確な2次元の「接平面」が張られることを意味します)

- **2. 曲面の面積要素と曲面積**
  - Proposition 11.3-1 (ラグランジュの恒等式：$\boldsymbol{a}, \boldsymbol{b} \in \mathbb{R}^3$ に対して $\|\boldsymbol{a} \times \boldsymbol{b}\|^2 = \|\boldsymbol{a}\|^2\|\boldsymbol{b}\|^2 - (\boldsymbol{a} \cdot \boldsymbol{b})^2$ が成り立つ)
  - Proof ($\boldsymbol{a} = (a_1, a_2, a_3)$、$\boldsymbol{b} = (b_1, b_2, b_3)$ とすると、$\boldsymbol{a} \times \boldsymbol{b}$ の成分は $a_ib_j - a_jb_i$（$i < j$、符号を除く）であるから $\|\boldsymbol{a} \times \boldsymbol{b}\|^2 = \sum_{i<j}(a_ib_j - a_jb_i)^2$ である)
  - Example 11.3-3 (グラフの外積と第一基本量：$\boldsymbol{r}_x = (1, 0, f_x)$、$\boldsymbol{r}_y = (0, 1, f_y)$ のとき、外積は $\boldsymbol{r}_x \times \boldsymbol{r}_y = (-f_x, -f_y, 1)$ であり、$\|\boldsymbol{r}_x \times \boldsymbol{r}_y\| = \sqrt{1 + f_x^2 + f_y^2}$ である。一方、$E = \boldsymbol{r}_x \cdot \boldsymbol{r}_x = 1 + f_x^2$、$F = \boldsymbol{r}_x \cdot \boldsymbol{r}_y = f_xf_y$、$G = \boldsymbol{r}_y \cdot \boldsymbol{r}_y = 1 + f_y^2$ より $EG - F^2 = 1 + f_x^2 + f_y^2 + f_x^2f_y^2 - f_x^2f_y^2 = 1 + f_x^2 + f_y^2$ であり、確かに一致する)
  - Definition 11.3-3 (曲面積と面積要素：$C^1$ 級の正則曲面 $\boldsymbol{r}: D \to \mathbb{R}^3$ に対して、 $dS = \|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,du\,dv$ を面積要素といい、その積分 $S = \iint_D\|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,du\,dv$ を曲面の曲面積（面積）という。Proposition 11.3-1 より、$\|\boldsymbol{r}_u \times \boldsymbol{r}_v\| = \sqrt{EG - F^2}$（$E = \boldsymbol{r}_u \cdot \boldsymbol{r}_u$、$F = \boldsymbol{r}_u \cdot \boldsymbol{r}_v$、$G = \boldsymbol{r}_v \cdot \boldsymbol{r}_v$）とも書ける)
  - Example 11.3-4 (球面の表面積：半径 $R$ の球面では、Example 11.3-2 より $\|\boldsymbol{r}_\phi \times \boldsymbol{r}_\theta\| = R^2\sin\phi$ であるから $S = \int_0^{2\pi}\!\!\int_0^\pi R^2\sin\phi\,d\phi\,d\theta = 2\pi R^2\big[-\cos\phi\big]_0^\pi = 4\pi R^2$ である)
  - Example 11.3-5 (円錐側面の面積：円錐 $z = \sqrt{x^2 + y^2}$ の $x^2 + y^2 \le a^2$ の部分の面積を求める。$f(x,y) = \sqrt{x^2 + y^2}$ は原点を除いて $C^1$ 級であり、$f_x = \dfrac{x}{\sqrt{x^2 + y^2}}$、$f_y = \dfrac{y}{\sqrt{x^2 + y^2}}$ より $f_x^2 + f_y^2 = 1$ である。よって $\sqrt{1 + f_x^2 + f_y^2} = \sqrt{2}$ であり、面積は $\sqrt{2} \cdot \pi a^2 = \sqrt{2}\,\pi a^2$ である（原点は1点なので面積に影響しない）)
  - Remark (面積要素の幾何学的な根拠：パラメータ平面の微小な長方形 $[u, u + \Delta u] \times [v, v + \Delta v]$ は、$\boldsymbol{r}$ によって曲面上の微小な曲面片に写ります)

### §11.4 曲線の曲率とフルネ＝セレ公式
**内容:** 曲率・捩率の定義と動標構の構成

- **1. 曲率の定義**
  - Definition 11.4-1 (曲率と曲率半径：弧長パラメータ $s$ で表された正則曲線 $\mathbf{r}(s)$ （$\|\mathbf{r}'(s)\| = 1$）を考える。曲線に沿って進むときの「進行方向（速度ベクトル）の変化率」の大きさを曲率（curvature）と呼び、$\kappa$ （カッパ）で表す。 $\kappa(s) = \|\mathbf{r}''(s)\|$ また、曲率の逆数 $\rho(s) = 1/\kappa(s)$ を曲率半径と呼ぶ（直線のように曲がっていない場合は $\kappa=0, \rho=\infty$ となる）)
  - Example 11.4-1 (円と直線の曲率：半径 $R$ の円 $\boldsymbol{r}(s) = \left(R\cos\dfrac{s}{R}, R\sin\dfrac{s}{R}\right)$ では、$\boldsymbol{r}''(s) = \left(-\dfrac{1}{R}\cos\dfrac{s}{R}, -\dfrac{1}{R}\sin\dfrac{s}{R}\right)$ であるから $\kappa = \dfrac{1}{R}$ である。直線 $\boldsymbol{r}(s) = \boldsymbol{p} + s\boldsymbol{d}$（$\|\boldsymbol{d}\| = 1$）では $\boldsymbol{r}'' = \boldsymbol{0}$ であるから $\kappa = 0$ である)
  - Proposition 11.4-1 (一般のパラメータでの曲率の公式：$\boldsymbol{r}(t)$ を $C^2$ 級の正則曲線とする。$\boldsymbol{r}$ を弧長パラメータで表したときの曲率は $\kappa = \frac{\|\boldsymbol{r}' \times \boldsymbol{r}''\|}{\|\boldsymbol{r}'\|^3}$ で与えられる（3次元の場合）。平面曲線 $\boldsymbol{r}(t) = (x(t), y(t))$ では $\kappa = \frac{|x'y'' - y'x''|}{(x'^2 + y'^2)^{3/2}}$ である)
  - Proof ($v(t) = \|\boldsymbol{r}'(t)\|$ とおく)
  - Example 11.4-2 (楕円の曲率：楕円 $\boldsymbol{r}(t) = (a\cos t, b\sin t)$（$a, b > 0$）では、$x' = -a\sin t$、$y' = b\cos t$、$x'' = -a\cos t$、$y'' = -b\sin t$ であり、$x'y'' - y'x'' = ab\sin^2 t + ab\cos^2 t = ab$ である。よって $\kappa = \frac{ab}{(a^2\sin^2 t + b^2\cos^2 t)^{3/2}}$ である。$t = 0$ では $\kappa = \dfrac{ab}{b^3} = \dfrac{a}{b^2}$ である)

- **2. フルネ＝セレ標構**
  - Definition 11.4-2 (フルネ＝セレ標構：曲線 $\mathbf{r}(s)$ の各点に付随する、以下の3つの直交する単位ベクトルの組 $\{\mathbf{T}, \mathbf{N}, \mathbf{B}\}$ をフルネ＝セレ標構と呼ぶ。単位接ベクトル (Tangent vector): $\mathbf{T}(s)$ 曲線の進行方向を示すベクトル。定義より初めから単位ベクトルである。 $\mathbf{T}(s) = \mathbf{r}'(s)$ ；主法線ベクトル (Normal vector): $\mathbf{N}(s)$ 進行方向が「曲がる方向」を示すベクトル（$\kappa \neq 0$ とする）。$\mathbf{T}'(s)$ は $\mathbf{T}(s)$ に直交するため（※証明後述）、その向きを単位長にしたものとする。 $\mathbf{N}(s) = \frac{\mathbf{T}'(s)}{\|\mathbf{T}'(s)\|} = \frac{\mathbf{r}''(s)}{\kappa(s)}$ ；従法線ベクトル (Binormal vector): $\mathbf{B}(s)$ $\mathbf{T}$ と $\mathbf{N}$ の両方に直交するように外積で定義する。右手系の直交基底を構成する。 $\mathbf{B}(s) = \mathbf{T}(s) \times \mathbf{N}(s)$)
  - Example 11.4-3 (円柱螺旋の標構：$\boldsymbol{r}(t) = (\cos t, \sin t, t)$ は $\|\boldsymbol{r}'\| = \sqrt{2}$ であるから、弧長パラメータは $s = \sqrt{2}\,t$ であり、$\dfrac{d}{ds} = \dfrac{1}{\sqrt{2}}\dfrac{d}{dt}$ である。このとき $\boldsymbol{T} = \frac{1}{\sqrt{2}}(-\sin t, \cos t, 1), \frac{d\boldsymbol{T}}{ds} = \frac{1}{2}(-\cos t, -\sin t, 0)$ より $\kappa = \dfrac{1}{2}$、$\boldsymbol{N} = (-\cos t, -\sin t, 0)$ を得る。さらに $\boldsymbol{B} = \boldsymbol{T} \times \boldsymbol{N} = \frac{1}{\sqrt{2}}(\sin t, -\cos t, 1)$ である。$\boldsymbol{T} \cdot \boldsymbol{N} = \boldsymbol{T} \cdot \boldsymbol{B} = \boldsymbol{N} \cdot \boldsymbol{B} = 0$ および $\|\boldsymbol{T}\| = \|\boldsymbol{N}\| = \|\boldsymbol{B}\| = 1$ が確かめられ、$\{\boldsymbol{T}, \boldsymbol{N}, \boldsymbol{B}\}$ は正規直交基底である)

- **3. フルネ＝セレの公式**
  - Definition 11.4-3 (捩率：弧長パラメータの曲線で $\kappa > 0$ のとき、フルネ＝セレ標構について $\tau(s) = -\boldsymbol{B}'(s) \cdot \boldsymbol{N}(s)$ を捩率（torsion）という。曲線が接触平面（$\boldsymbol{T}, \boldsymbol{N}$ の張る平面）から離れていく度合いを表す)
  - Example 11.4-4 (円柱螺旋の捩率：Example 11.4-3 の標構について、$\dfrac{d\boldsymbol{B}}{ds} = \dfrac{1}{\sqrt{2}}\cdot\dfrac{1}{\sqrt{2}}(\cos t, \sin t, 0) = \dfrac{1}{2}(\cos t, \sin t, 0) = -\dfrac{1}{2}\boldsymbol{N}$ である。したがって $\tau = \dfrac{1}{2}$ であり、曲率は $\kappa = \dfrac{1}{2}$ である。次の定理の公式 $\boldsymbol{N}' = -\kappa\boldsymbol{T} + \tau\boldsymbol{B}$ も確かめられる。実際、$\boldsymbol{N}' = \dfrac{1}{\sqrt{2}}(\sin t, -\cos t, 0)$ であり、$-\dfrac{1}{2}\boldsymbol{T} + \dfrac{1}{2}\boldsymbol{B} = \dfrac{1}{2\sqrt{2}}(2\sin t, -2\cos t, 0)$ と一致する)
  - Theorem 11.4-1 (フルネ＝セレの公式：弧長パラメータ $s$ に対する標構の微分の関係式は、次のように行列で簡潔に表される。 $\begin{pmatrix} \mathbf{T}'(s) \\ \mathbf{N}'(s) \\ \mathbf{B}'(s) \end{pmatrix} = \begin{pmatrix} 0 & \kappa(s) & 0 \\ -\kappa(s) & 0 & \tau(s) \\ 0 & -\tau(s) & 0 \end{pmatrix} \begin{pmatrix} \mathbf{T}(s) \\ \mathbf{N}(s) \\ \mathbf{B}(s) \end{pmatrix}$ ここで $\tau(s)$ （タウ）は捩率（torsion：れいりつ／ねじれりつ）と呼ばれるスカラー量であり、曲線が接触平面（$\mathbf{T}, \mathbf{N}$ が張る平面）から「浮き上がる（ねじれる）」度合いを表す。個別の式に書き下せば： $\mathbf{T}' = \kappa \mathbf{N}$；$\mathbf{N}' = -\kappa \mathbf{T} + \tau \mathbf{B}$；$\mathbf{B}' = -\tau \mathbf{N}$)
  - Proof (証明の要となるのは、「長さが常に $1$ であるベクトルの導関数は、元のベクトルと直交する」という補題である。 [補題の確認] 任意のベクトル関数 $\mathbf{v}(s)$ が $\|\mathbf{v}(s)\|^2 = \mathbf{v}(s) \cdot \mathbf{v}(s) \equiv 1$ を満たすとする)
  - Example 11.4-5 (平面曲線の捩率：平面内の曲線では、$\boldsymbol{T}$、$\boldsymbol{N}$ がその平面内にあるので、$\boldsymbol{B}$ は平面の単位法線で定ベクトルである。よって $\boldsymbol{B}' = \boldsymbol{0}$ であり、$\tau = 0$ となる。逆に、$\kappa > 0$ の曲線で $\tau \equiv 0$ ならば $\boldsymbol{B}' = \boldsymbol{0}$ であるから $\boldsymbol{B} = \boldsymbol{B}_0$ は定ベクトルである。このとき $(\boldsymbol{r} \cdot \boldsymbol{B}_0)' = \boldsymbol{T} \cdot \boldsymbol{B}_0 = 0$ より $\boldsymbol{r} \cdot \boldsymbol{B}_0$ は定数であり、曲線は平面 $\{\boldsymbol{x} : \boldsymbol{x} \cdot \boldsymbol{B}_0 = \text{定数}\}$ の中にある)
  - Remark (曲率と捩率による曲線の決定：曲率 $\kappa(s)$ と捩率 $\tau(s)$ は、曲線を合同変換（平行移動と回転）を除いて決定します。これを曲線論の基本定理といい、詳細は微分幾何で扱います)

---

## Chapter 12: 曲線積分・面積分
**テーマ:** 線積分、面積分の厳密な定義

### §12.1 スカラー場の線積分
**内容:** 弧長による積分の定義と計算

- **1. スカラー場の線積分の定義**
  - Definition 12.1-1 (スカラー場の線積分：$C$ を空間内の滑らかな曲線とし、$f$ を $C$ 上で定義された連続なスカラー関数とする。曲線 $C$ を $n$ 個の微小区間に分割し、第 $i$ 区間の長さを $\Delta s_i$、その区間内の任意の代表点を $(x_i^*, y_i^*, z_i^*)$ とする。このとき、分割を無限に細かくした極限（分割の最大幅 $\to 0$）が存在するならば、その極限値を $C$ に沿った $f$ の線積分といい、次のように表す： $\int_C f(x, y, z) \, ds = \lim_{\max \Delta s_i \to 0} \sum_{i=1}^n f(x_i^*, y_i^*, z_i^*) \Delta s_i$ （※ $ds$ は微小な「弧長要素」を表す。密度を積分すれば質量、$f=1$ を積分すれば前章で定義した曲線の「弧長」そのものになる。）)
  - Example 12.1-1 (針金の質量：線密度 $f(x,y) = x$ をもつ右半円の針金 $x = \cos t$、$y = \sin t$（$-\dfrac{\pi}{2} \le t \le \dfrac{\pi}{2}$）の質量を求める。針金を細かく分割して、各小片の質量を（その小片の線密度）×（長さ）で近似して足し合わせたものが定義のリーマン和である。この曲線では $\|\boldsymbol{r}'(t)\| = 1$ であるから、後の Proposition 12.1-1 により $\displaystyle\int_C f\,ds = \int_{-\pi/2}^{\pi/2}\cos t\,dt = \big[\sin t\big]_{-\pi/2}^{\pi/2} = 2$ となる)

- **2. 計算公式**
  - Proposition 12.1-1 (線積分の計算：パラメータによる書き直し：曲線 $C$ がパラメータ $t$ （$a \le t \le b$）を用いて、正則曲線 $\mathbf{r}(t) = (x(t), y(t), z(t))$ として与えられているとする。このとき、スカラー関数 $f$ の $C$ に沿った線積分は次のように計算できる： $\int_C f(\mathbf{x}) \, ds = \int_a^b f(\mathbf{r}(t)) \|\mathbf{r}'(t)\| \, dt$ 成分で書き下せば： $\int_C f(x, y, z) \, ds = \int_a^b f(x(t), y(t), z(t)) \qquad \times \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 + \left(\frac{dz}{dt}\right)^2} \, dt$)
  - Proof ($\Delta: a = t_0 < t_1 < \cdots < t_n = b$ を $[a,b]$ の分割とし、$\Delta t_i = t_i - t_{i-1}$ とおく)
  - Example 12.1-2 (螺旋に沿った線積分：螺旋 $\boldsymbol{r}(t) = (\cos t, \sin t, t)$（$0 \le t \le 2\pi$）に沿って $f = x^2 + y^2 + z^2$ を積分する。$f(\boldsymbol{r}(t)) = 1 + t^2$、$\|\boldsymbol{r}'(t)\| = \sqrt{2}$ であるから $\int_C f\,ds = \sqrt{2}\int_0^{2\pi}(1 + t^2)\,dt = \sqrt{2}\left(2\pi + \frac{8\pi^3}{3}\right)$ である)
  - Example 12.1-3 (線分に沿った線積分：線分 $\boldsymbol{r}(t) = (t, 2t)$（$0 \le t \le 1$）に沿って $f = xy$ を積分する。$f(\boldsymbol{r}(t)) = 2t^2$、$\|\boldsymbol{r}'(t)\| = \sqrt{5}$ であるから、$\displaystyle\int_C f\,ds = \sqrt{5}\int_0^1 2t^2\,dt = \dfrac{2\sqrt{5}}{3}$ である)
  - Remark (パラメータの取り方への非依存性：同一の幾何学的な曲線 $C$ を表すパラメータ表示が複数あったとしても、積分の値は変化しません)

### §12.2 ベクトル場の線積分（仕事）
**内容:** 曲線に沿ったベクトル場の積分と保存力場

- **1. ベクトル場の線積分の定義**
  - Definition 12.2-1 (ベクトル場の線積分：$C$ を空間内の滑らかで向き付けられた曲線とし、$\mathbf{F}$ を $C$ 上で定義された連続なベクトル場とする。曲線 $C$ をパラメータ $t$ （$a \le t \le b$）を用いて $\mathbf{r}(t)$ として表す（ここで $\mathbf{r}(a)$ を始点、$\mathbf{r}(b)$ を終点とする向きを仮定する）。このとき、ベクトル場 $\mathbf{F}$ の曲線 $C$ に沿った線積分を次のように定義・計算する： $\int_C \mathbf{F} \cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t) \, dt$ 成分で表して、$\mathbf{F} = (P, Q, R)$、$d\mathbf{r} = (dx, dy, dz)$ とすると、次の微分形式の記法も頻繁に用いられる： $\int_C \mathbf{F} \cdot d\mathbf{r} = \int_C P\, dx + Q\, dy + R\, dz$)
  - Example 12.2-1 (円周に沿った仕事：$\boldsymbol{F} = (-y, x)$ の円周 $\boldsymbol{r}(t) = (\cos t, \sin t)$（$0 \le t \le 2\pi$、反時計回り）に沿った線積分は、$\boldsymbol{F}(\boldsymbol{r}(t)) = (-\sin t, \cos t)$、$\boldsymbol{r}'(t) = (-\sin t, \cos t)$ より $\int_C\boldsymbol{F} \cdot d\boldsymbol{r} = \int_0^{2\pi}(\sin^2 t + \cos^2 t)\,dt = 2\pi$ である。逆向き（時計回り）に回ると、符号が反転して $-2\pi$ になる)
  - Example 12.2-2 (経路による積分の比較：$\boldsymbol{F} = (y, x)$ の、$(0,0)$ から $(1,1)$ への2つの経路に沿った線積分を求める。直線 $\boldsymbol{r}(t) = (t, t)$ では $\boldsymbol{F} \cdot \boldsymbol{r}' = (t, t) \cdot (1, 1) = 2t$ であり、積分は $\displaystyle\int_0^1 2t\,dt = 1$ である。放物線 $\boldsymbol{r}(t) = (t, t^2)$ では $\boldsymbol{F} \cdot \boldsymbol{r}' = (t^2, t) \cdot (1, 2t) = 3t^2$ であり、積分は $\displaystyle\int_0^1 3t^2\,dt = 1$ である。2つの値は一致している)
  - Remark (スカラー場の線積分との関係と向きへの依存性：前節のスカラー場の線積分と異なり、今回の被積分関数は「内積」です)

- **2. 保存力場とポテンシャル**
  - Definition 12.2-2 (保存力場・ポテンシャル関数：ベクトル場 $\mathbf{F}$ が、あるスカラー関数 $f$ の勾配（gradient）として表されるとき、すなわち $\mathbf{F} = \nabla f = \left( \frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}, \frac{\partial f}{\partial z} \right)$ となるとき、$\mathbf{F}$ を保存力場（Conservative vector field）と呼び、$f$ を $\mathbf{F}$ のポテンシャル関数（Potential function、位置エネルギー）と呼ぶ)
  - Example 12.2-3 (保存力場の例と反例：$\boldsymbol{F} = (2xy, x^2)$ は $f = x^2y$ のポテンシャルをもち、保存力場である。一方、$\boldsymbol{F} = (-y, x)$ は保存力場でない。実際、$f_x = -y$ とすると $f = -xy + g(y)$ であり、$f_y = -x + g'(y)$ が $x$ に一致するには $g'(y) = 2x$ が必要となるが、これは $y$ だけの関数 $g'$ としては不可能である。このことは、Example 12.2-1 で円周に沿った線積分が $0$ でなかったこととも整合している)
  - Theorem 12.2-1 (線積分の基本定理 / 経路独立性：開領域 $D$ 上で定義された連続なベクトル場 $\mathbf{F}$ について、以下の3つの条件は互いに同値である： (A) ポテンシャルの存在： $\mathbf{F}$ は保存力場である（$\mathbf{F} = \nabla f$ となる $f$ が存在する）。；(B) 経路独立性： $D$ 内の任意の2点 $A, B$ を結ぶ任意の区分的に滑らかな曲線 $C$ について、積分 $\displaystyle \int_C \mathbf{F} \cdot d\mathbf{r}$ の値は経路 $C$ の選び方に依存せず、始点 $A$ と終点 $B$ のみに依存する。；(C) 閉曲線上の積分がゼロ： $D$ 内の任意の閉曲線（始点と終点が一致する曲線）$K$ に沿う積分が $0$ になる（$\displaystyle \oint_K \mathbf{F} \cdot d\mathbf{r} = 0$）。；特に、(A)が成り立つとき、積分値はポテンシャル関数の差のみで計算できる： $\int_C \nabla f \cdot d\mathbf{r} = f(\mathbf{B}) - f(\mathbf{A})$)
  - Proof ($\boldsymbol{F} = \nabla f$ とする。(A) $\Rightarrow$ 値の公式、(A) $\Rightarrow$ (B)・(C)、(B) $\Leftrightarrow$ (C)、(B) $\Rightarrow$ (A) の順に示す。 (A) $\Rightarrow$ 値の公式)
  - Example 12.2-4 (ポテンシャルを利用した線積分の計算：$\boldsymbol{F} = (2xy, x^2)$ の $(0,0)$ から $(1,2)$ への線積分は、ポテンシャル $f = x^2y$ を用いて $f(1,2) - f(0,0) = 2$ である。実際、直線 $\boldsymbol{r}(t) = (t, 2t)$ では $\boldsymbol{F} \cdot \boldsymbol{r}' = (4t^2, t^2) \cdot (1, 2) = 6t^2$ より $\displaystyle\int_0^1 6t^2\,dt = 2$ である。折れ線 $(0,0) \to (1,0) \to (1,2)$ では、前半は $\boldsymbol{F} = (0, x^2)$ で $d\boldsymbol{r} = (dx, 0)$ なので $0$、後半は $\boldsymbol{F} = (2y, 1)$ で $d\boldsymbol{r} = (0, dy)$ なので $\displaystyle\int_0^2 dy = 2$ となり、どちらも $2$ で一致する)
  - Remark (平面における保存力場の判定：$\boldsymbol{F} = (P, Q)$ が $C^1$ 級で $f$ のポテンシャルをもつならば、$P = f_x$、$Q = f_y$ であり、$f$ が $C^2$ 級であれば偏微分の順序が交換できて $Q_x = f_{yx} = f_{xy} = P_y$ が成り立ちます)

### §12.3 スカラー場・ベクトル場の面積分
**内容:** 曲面上の積分と流束の定義

- **1. スカラー場の面積分**
  - Definition 12.3-1 (スカラー場の面積分：$S$ をパラメータ領域 $D$ 上で $\mathbf{r}(u, v)$ と媒介変数表示された正則な曲面とし、$f(x, y, z)$ を $S$ 上で定義された連続なスカラー場とする。このとき、$f$ の曲面 $S$ 上の面積分は、次のように定義し計算される： $\iint_S f(x, y, z) \, dS = \iint_D f(\mathbf{r}(u, v)) \|\mathbf{r}_u \times \mathbf{r}_v\| \, du \, dv$ （※ $f=1$ とした場合、右辺はまさに前章 Definition 11.3-3 の「曲面積」を求める式に一致する。）)
  - Example 12.3-1 (球面上の面積分：単位球面 $\boldsymbol{r}(\theta, \phi) = (\sin\phi\cos\theta, \sin\phi\sin\theta, \cos\phi)$ 上で $f = z^2$ を積分する。$\|\boldsymbol{r}_\phi \times \boldsymbol{r}_\theta\| = \sin\phi$ であるから $\iint_S z^2\,dS = \int_0^{2\pi}\!\!\int_0^\pi\cos^2\phi\,\sin\phi\,d\phi\,d\theta = 2\pi \cdot \frac{2}{3} = \frac{4\pi}{3}$ である)

- **2. ベクトル場の面積分（流束）**
  - Definition 12.3-2 (ベクトル場の面積分・流束：$S$ を、各点で表と裏（向き）が指定できる（すなわち単位法線ベクトル場 $\mathbf{n}$ が連続的に選べる）向き付け可能な曲面とする。 $\mathbf{F}$ を $S$ 上の連続なベクトル場とする。 $\mathbf{F}$ の法線成分 $\mathbf{F} \cdot \mathbf{n}$ をスカラー関数とみなし、これを $S$ 上で面積分したものを、ベクトル場 $\mathbf{F}$ の曲面 $S$ を貫く面積分、あるいは流束（Flux：フラックス）と呼び、次のように表す： $\iint_S \mathbf{F} \cdot d\mathbf{S} = \iint_S (\mathbf{F} \cdot \mathbf{n}) \, dS$ ここで $d\mathbf{S} = \mathbf{n} \, dS$ をベクトル面積要素（有向面積素）と呼ぶ)
  - Example 12.3-2 (球面を貫く流束：$\boldsymbol{F} = (x, y, z)$ の、半径 $R$ の球面を外向きに貫く流束を求める。外向き単位法線は $\boldsymbol{n} = \dfrac{(x,y,z)}{R}$ であるから、球面上で $\boldsymbol{F} \cdot \boldsymbol{n} = \dfrac{x^2 + y^2 + z^2}{R} = R$ は一定である。よって流束は $R \cdot \text{（球面の面積）} = R \cdot 4\pi R^2 = 4\pi R^3$ である)
  - Proposition 12.3-1 (流束のパラメータ表示による計算：$S$ を正則なパラメータ曲面 $\boldsymbol{r}: D \to \mathbb{R}^3$ で表され、向きが $\boldsymbol{r}_u \times \boldsymbol{r}_v$ の向きに一致するとき、 $\iint_S\boldsymbol{F} \cdot d\boldsymbol{S} = \iint_D\boldsymbol{F}(\boldsymbol{r}(u,v)) \cdot (\boldsymbol{r}_u \times \boldsymbol{r}_v)\,du\,dv$ が成り立つ。向きが逆ならば、右辺の符号が反転する)
  - Proof (単位法線は $\boldsymbol{n} = \dfrac{\boldsymbol{r}_u \times \boldsymbol{r}_v}{\|\boldsymbol{r}_u \times \boldsymbol{r}_v\|}$ であり、面積要素は $dS = \|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,du\,dv$ である)
  - Example 12.3-3 (グラフ上の流束：$z = f(x,y)$（$(x,y) \in D$）の上向きの面を $\boldsymbol{r}(x,y) = (x, y, f(x,y))$ と表すと、$\boldsymbol{r}_x \times \boldsymbol{r}_y = (-f_x, -f_y, 1)$ であり、これは上向き（$z$ 成分が正）である。$\boldsymbol{F} = (0, 0, z)$ に対して $\boldsymbol{F}(\boldsymbol{r}) \cdot (\boldsymbol{r}_x \times \boldsymbol{r}_y) = f(x,y)$ であるから、流束は $\displaystyle\iint_D f(x,y)\,dx\,dy$ である)
  - Remark (曲面の向き付け：流束は、曲面の向き（どちらを「表」とするか）の選び方で符号が変わります。法線ベクトルが曲面全体で連続的に選べる曲面を向き付け可能といい、球面や円柱面、グラフ状の曲面は向き付け可能です)

### §12.4 グリーンの定理
**内容:** 平面領域における線積分と二重積分の関係

- **1. グリーンの定理**
  - Theorem 12.4-1 (グリーンの定理：$D \subset \mathbb{R}^2$ を有界閉領域とし、その境界 $\partial D$ は区分的に滑らかな曲線（複数の成分をもってもよい）からなるとする。さらに $D$ は、内部が互いに交わらない有限個の閉領域 $D_1, \dots, D_m$ に分割でき、各 $D_k$ は縦線領域でもあり横線領域でもあるとする。$\partial D$ の向きは、領域 $D$ を左に見ながら進む向き（正の向き）とする。 $P(x,y)$、$Q(x,y)$ が $D$ を含む開集合上で $C^1$ 級ならば、次の等式が成り立つ： $\oint_{\partial D}(P\,dx + Q\,dy) = \iint_D\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy$)
  - Proof (まず $D$ が縦線領域 $D = \{(x,y) : a \le x \le b,\ y_1(x) \le y \le y_2(x)\}$ でもあり横線領域でもある場合を示す（$y_1, y_2$ は区分的に $C^1$ 級）。 $P$ の部分)
  - Example 12.4-1 (グリーンの定理の確認：単位円板 $D$ で $P = -y$、$Q = x$ とする。境界 $(\cos t, \sin t)$（$0 \le t \le 2\pi$）上で $\displaystyle\oint P\,dx + Q\,dy = \int_0^{2\pi}\big(\sin^2 t + \cos^2 t\big)\,dt = 2\pi$ である。一方、$Q_x - P_y = 1 - (-1) = 2$ であるから $\displaystyle\iint_D 2\,dx\,dy = 2\pi$ であり、両辺は一致する)
  - Example 12.4-2 (閉曲線に沿った線積分の計算：$C$ を正方形 $[0,1]^2$ の境界（反時計回り）として、$\displaystyle\oint_C(x^2y\,dx + xy^2\,dy)$ を求める。$P = x^2y$、$Q = xy^2$ であり、$Q_x - P_y = y^2 - x^2$ であるから、グリーンの定理より $\displaystyle\iint_{[0,1]^2}(y^2 - x^2)\,dx\,dy = \frac{1}{3} - \frac{1}{3} = 0$ を得る)
  - Remark (グリーンの定理の意味と一般性：$Q_x = P_y$ ならば、グリーンの定理より閉曲線に沿った線積分は $0$ になります。これが、平面における保存力場の判定条件 $Q_x = P_y$ の根拠です。また、グリーンの定理は、ストークスの定理や発散定理（ベクトル解析）の2次元版にあたります)

- **2. 面積の計算への応用**
  - Corollary 12.4-1 (線積分による面積の公式：領域 $D$ の面積 $S$ は、その正の向きの境界 $\partial D$ 上の線積分を用いて次のように計算できる： $S = \oint_{\partial D} x \, dy = -\oint_{\partial D} y \, dx = \frac{1}{2}\oint_{\partial D} (x \, dy - y \, dx)$)
  - Proof (Theorem 12.4-1 において、$(P, Q) = (0, x)$、$(-y, 0)$、$\left(-\dfrac{y}{2}, \dfrac{x}{2}\right)$ とおくと、いずれの場合も $Q_x - P_y = 1$ である)
  - Example 12.4-3 (楕円の面積：楕円 $\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$ の面積 $S$ を求める。 [解答] 境界である楕円の周は、パラメータ $t \in [0, 2\pi]$ を用いて正の向き（反時計回り）に $x(t) = a \cos t, \quad y(t) = b \sin t$ と表される。$dx = -a \sin t \, dt, \, dy = b \cos t \, dt$ であるから、線積分による面積公式の第3式を用いると、 $S = \frac{1}{2}\oint_{\partial D} (x \, dy - y \, dx) = \frac{1}{2} \int_0^{2\pi} \big[ (a \cos t)(b \cos t) - (b \sin t)(-a \sin t) \big] \, dt = \frac{1}{2} \int_0^{2\pi} ab (\cos^2 t + \sin^2 t) \, dt = \frac{1}{2} \int_0^{2\pi} ab \, dt = \frac{1}{2} ab [t]_0^{2\pi} = \pi ab$ 二重積分の変数変換（ヤコビアンの計算）を用いずとも、1変数の積分のみで楕円の面積が求まった)
  - Example 12.4-4 (アステロイドの面積：アステロイド $x = a\cos^3 t$、$y = a\sin^3 t$（$0 \le t \le 2\pi$）で囲まれた領域の面積を求める。$x' = -3a\cos^2 t\sin t$、$y' = 3a\sin^2 t\cos t$ であり、$xy' - yx' = 3a^2\sin^2 t\cos^2 t(\cos^2 t + \sin^2 t) = 3a^2\sin^2 t\cos^2 t = \dfrac{3a^2}{4}\sin^2 2t$ である。よって $S = \frac{1}{2}\int_0^{2\pi}\frac{3a^2}{4}\sin^2 2t\,dt = \frac{3a^2}{8}\cdot\pi = \frac{3\pi a^2}{8}$ である)
