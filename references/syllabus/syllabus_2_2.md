# 2-2: 微分積分学II

**前提科目:** 1-2（微分積分学I）

## Chapter 1: $\varepsilon$-$\delta$ 論法
**テーマ:** 極限、連続性、微分可能性の厳密な定義

### §1.1 $\varepsilon$-$\delta$ による極限の定義
**内容:** 極限の厳密な定義と直感的意味、片側極限と無限大での極限

- **1. 極限の $\varepsilon$-$\delta$ 定義**
  - Definition 1.1-1 (関数の極限（Limit of a function）：$a$ の近くで定義された関数 $f$ について、任意の $\varepsilon > 0$ に対しある $\delta > 0$ が存在し、$0 < |x-a| < \delta$ をみたすすべての $x$ で $|f(x)-L| < \varepsilon$ となること。$x = a$ での値は問わない)
  - Example 1.1-1 ($\lim_{x \to 3}(2x+1) = 7$ の証明：$|f(x)-7| = 2|x-3|$ より $\delta = \varepsilon/2$ と選べば条件が成り立つことの確認)
  - Example 1.1-2 ($\lim_{x \to 2} x^2 = 4$ の証明：$|x^2-4| = |x-2||x+2|$ で、$|x-2|<1$ のとき $|x+2| < 5$ と評価し $\delta = \min(1, \varepsilon/5)$ と選ぶ)
  - Example 1.1-3 (極限が存在しない例：$\lim_{x \to 0} \sin(1/x)$ が存在しないことを、$\varepsilon = 1/2$ に対してどんな $\delta$ でも $f(x)$ が $\pm 1$ の両方をとることから示す)
  - Remark (「$x$ が $a$ に近づくとき $f(x)$ が $L$ に近づく」を $\varepsilon$-$\delta$ で読む方法：$\varepsilon$ を先に決める相手、$\delta$ を後から選ぶ自分というゲームの構造)

- **2. 片側極限と無限大での極限**
  - Definition 1.1-2 (右側極限・左側極限（One-sided limit）：$a < x < a + \delta$ または $a - \delta < x < a$ の範囲に限った $\varepsilon$-$\delta$ 条件)
  - Definition 1.1-3 (無限大での極限・無限大への発散（Limit at infinity, divergence to infinity）：$x \to \infty$ のとき $f(x) \to L$、および $x \to a$ のとき $f(x) \to \infty$ の $\varepsilon$-$\delta$ ($\varepsilon$-$M$) 定義)
  - Example 1.1-4 ($\lim_{x \to 0+} \sqrt{x} = 0$ と $\lim_{x \to \infty} 1/x = 0$ の証明：それぞれ $\delta = \varepsilon^2$、$M = 1/\varepsilon$ と選ぶ)
  - Example 1.1-5 ($\lim_{x \to 0} 1/x^2 = \infty$ の証明：任意の $M > 0$ に対し $\delta = 1/\sqrt{M}$ と選ぶ；$1/x$ は $x \to 0$ で $\infty$ にも $-\infty$ にも発散しないことの確認)
  - Remark (極限の存在条件：右側極限と左側極限が一致することが極限の存在と同値；1-2 §1.3 の結果を $\varepsilon$-$\delta$ で厳密化)

- **3. 数列による極限の特徴づけ**
  - Theorem 1.1-1 (ハイネの定理（極限の数列による特徴づけ, Heine's characterization）：$\lim_{x \to a} f(x) = L$ であることは、$a$ に収束するどんな数列 $x_n \neq a$ についても $f(x_n) \to L$ となることと同値)
  - Proof (必要性は $\varepsilon$-$\delta$ 条件を数列に適用する；十分性は対偶をとり、$\varepsilon$-$\delta$ 条件が成り立たないとして $\delta = 1/n$ に対する反例点を選んで数列を作る)
  - Example 1.1-6 (極限の非存在の証明：$x_n = 1/(n\pi)$ と $x_n' = 1/(2n\pi + \pi/2)$ をとると $\sin(1/x_n) = 0$、$\sin(1/x_n') = 1$ となり、$\lim_{x \to 0} \sin(1/x)$ が存在しないことが確認できる)

### §1.2 極限の一意性と計算規則
**内容:** 極限値の一意性、代数演算の極限定理の厳密な証明

- **1. 極限の一意性**
  - Theorem 1.2-1 (極限値の一意性（Uniqueness of the limit）：極限が存在すればその値はただ一つ)
  - Proof (2つの極限値 $L_1 \neq L_2$ があるとして $\varepsilon = |L_1 - L_2|/2$ をとり、2つの $\delta$ の小さい方で $x$ をとると三角不等式から矛盾が生じる)
  - Example 1.2-1 (一意性の利用：$f(x) = x\sin(1/x)$ について $x \to 0$ の極限が $0$ であることから、他の値には収束しないことの確認)

- **2. 極限の代数的性質**
  - Theorem 1.2-2 (極限の四則演算（Limit laws）：$\lim f = L$、$\lim g = M$ のとき、和・差・定数倍・積・商（$M \neq 0$）の極限が $L \pm M$、$cL$、$LM$、$L/M$ に収束する)
  - Proof (和は $\varepsilon/2$ ずつに分けて評価する；積は $|f g - LM| \le |f||g-M| + |M||f-L|$ と分解し、$f$ の局所有界性を使う；商は $1/g$ の極限が $1/M$ であることを $|g| > |M|/2$ の評価から示し、積の規則を適用する)
  - Example 1.2-2 (多項式と有理関数の極限：$\lim_{x \to 2} (x^3 - 2x)/(x+1) = 4/3$ を四則演算の規則で計算し、分母が $0$ にならないことを確認する)
  - Example 1.2-3 (商の規則の適用条件：$\lim_{x \to 0} \dfrac{x}{x} = 1$ は、分母の極限が $0$ のため商の規則は使えないが、約分によって直接計算できることの確認)

- **3. はさみうちの原理**
  - Theorem 1.2-3 (はさみうちの原理（Squeeze theorem）：$g \le f \le h$ かつ $\lim g = \lim h = L$ ならば $\lim f = L$)
  - Proof (任意の $\varepsilon$ に対し、$g$ と $h$ の $\delta$ の小さい方をとれば $L - \varepsilon < g \le f \le h < L + \varepsilon$ となる)
  - Example 1.2-4 ($\lim_{x \to 0} x^2 \sin(1/x) = 0$：$-x^2 \le x^2\sin(1/x) \le x^2$ から、はさみうちの原理で確認する)
  - Example 1.2-5 ($\lim_{x \to 0} \dfrac{\sin x}{x} = 1$：単位円上の面積比較から $\cos x < \sin x / x < 1$（$0 < |x| < \pi/2$）を導き、はさみうちの原理を適用する)
  - Remark (はさみうちの原理は、関数の値が直接計算できないときに上下から評価して極限を確定する方法であり、Example 1.2-4 のように振動する因子をもつ関数に有効である)

### §1.3 $\varepsilon$-$\delta$ による連続性
**内容:** 連続性の厳密な定義、合成関数と代数的性質

- **1. 連続性の定義**
  - Definition 1.3-1 (点における連続性（Continuity at a point）：$\lim_{x \to a} f(x) = f(a)$、すなわち任意の $\varepsilon > 0$ に対しある $\delta > 0$ が存在し、$|x-a| < \delta$ ならば $|f(x)-f(a)| < \varepsilon$)
  - Example 1.3-1 ($f(x) = x^2$ の $a = 1$ での連続性の証明：$|x^2 - 1| = |x-1||x+1| \le 3|x-1|$（$|x-1| < 1$）と評価して $\delta = \min(1, \varepsilon/3)$ と選ぶ)
  - Example 1.3-2 (不連続な例：$f(x) = 0$（$x \le 0$）、$f(x) = 1$（$x > 0$）の $a = 0$ での不連続性を、$\varepsilon = 1/2$ に対して $x > 0$ の点をとることで示す)
  - Definition 1.3-2 (区間上の連続性（Continuity on an interval）：区間のすべての点での連続性。端点では片側連続性を要求する)
  - Example 1.3-3 ($f(x) = \sqrt{x}$ の $[0, \infty)$ 上の連続性：$x = 0$ では右側連続であることを、$\delta = \varepsilon^2$ と選んで確認する)
  - Remark (連続性は「$f$ が $a$ で極限値をもち、その値が $f(a)$ に一致する」という3つの条件の合わせ技であり、1つでも欠けると不連続になる)

- **2. 連続関数の代数的性質**
  - Proposition 1.3-1 (連続関数の和・積・商・合成は連続：$f$、$g$ が $a$ で連続ならば $f \pm g$、$fg$、$f/g$（$g(a) \neq 0$）は $a$ で連続であり、$f$ が $a$ で、$g$ が $f(a)$ で連続ならば $g \circ f$ は $a$ で連続)
  - Proof (和・積・商は Theorem 1.2-2 に帰着する；合成は $\varepsilon$ に対して $g$ の $\delta_1$ を選び、次にそれを $\varepsilon$ とみなして $f$ の $\delta_2$ を選ぶ二段階の議論による)
  - Example 1.3-4 (多項式・有理関数・$\sin x$ の連続性：$f(x) = \sin(x^2)/(1+x^2)$ が $\mathbb{R}$ 上で連続であることを、Proposition 1.3-1 を段階的に適用して確認する)

- **3. 不連続点の分類**
  - Definition 1.3-3 (不連続点の分類（Classification of discontinuities）：除去可能不連続点・跳躍不連続点（第一種）・本質的不連続点（第二種）)
  - Example 1.3-5 ($f(x) = (x^2-1)/(x-1)$ の $x = 1$（除去可能）、符号関数の $x = 0$（跳躍）、$\sin(1/x)$ の $x = 0$（本質的）の判定：左右の極限の計算により分類を確認する)
  - Remark (単調関数の不連続点はすべて跳躍不連続点であることなど、分類は関数の構造を調べる際の基本的な手がかりである)

### §1.4 $\varepsilon$-$\delta$ による微分可能性
**内容:** 微分可能性の定義、微分可能ならば連続であることの証明、積と合成の微分

- **1. 微分可能性の厳密な定義**
  - Definition 1.4-1 (微分可能性（Differentiability）：差分商 $(f(a+h)-f(a))/h$ の $h \to 0$ での極限が有限値として存在すること。その値を微分係数 $f'(a)$ という)
  - Example 1.4-1 ($f(x) = x^2$ の $a$ での微分係数：$((a+h)^2 - a^2)/h = 2a + h \to 2a$ を $\varepsilon$-$\delta$ で確認する)
  - Example 1.4-2 ($f(x) = \sqrt{x}$ の $a > 0$ での微分係数：分子の有理化により $1/(\sqrt{a+h}+\sqrt{a}) \to 1/(2\sqrt{a})$ を計算する)
  - Proposition 1.4-1 (微分可能性の特徴づけ（一次近似）：$f$ が $a$ で微分可能であることは、ある定数 $A$ と $\varphi(h) \to 0$ ($h \to 0$) をみたす関数 $\varphi$ が存在して $f(a+h) = f(a) + Ah + h\varphi(h)$ と書けることと同値で、このとき $A = f'(a)$)
  - Proof ($\varphi(h) = (f(a+h)-f(a))/h - A$ とおけば両方向が差分商の極限の定義から直ちに従う)
  - Example 1.4-3 ($f(x) = x^3$ の一次近似：$f(a+h) = a^3 + 3a^2 h + h(3ah + h^2)$ と書けて、$\varphi(h) = 3ah + h^2 \to 0$ となることの確認)
  - Remark (微分可能性の本質は局所的な線形近似にある。この見方は Chapter 4 で全微分可能性を定義する際にそのまま使われる)

- **2. 微分可能ならば連続**
  - Theorem 1.4-1 (微分可能性は連続性を含意する（Differentiable implies continuous）：$a$ で微分可能ならば $a$ で連続)
  - Proof (Proposition 1.4-1 の表示より $f(a+h) - f(a) = h(A + \varphi(h)) \to 0$)
  - Example 1.4-4 ($|x|$ は $x = 0$ で連続だが微分不可能：左右の差分商が $-1$ と $1$ で一致しないことの確認)
  - Example 1.4-5 (連続だが微分不可能な関数のもう一つの例：$f(x) = x^{1/3}$ の $x = 0$ で差分商が $h^{-2/3} \to \infty$ となり接線が鉛直になる；ワイエルシュトラス関数のように至る所連続かつ至る所微分不可能な関数もあることの紹介)
  - Remark (逆は成り立たない。連続性、微分可能性、$C^1$ 級という関数のクラスの包含関係)

- **3. 積と合成の微分**
  - Theorem 1.4-2 (積の微分法則と連鎖律（Product rule and chain rule）：$f$、$g$ が $a$ で微分可能ならば $fg$ も微分可能で $(fg)'(a) = f'(a)g(a) + f(a)g'(a)$；$f$ が $a$ で、$g$ が $f(a)$ で微分可能ならば $g \circ f$ は $a$ で微分可能で $(g \circ f)'(a) = g'(f(a))f'(a)$)
  - Proof (積は $f(a+h)g(a+h) - f(a)g(a)$ に $\pm f(a+h)g(a)$ を加えて分解する。連鎖律は Proposition 1.4-1 の表示 $g(b+k) = g(b) + g'(b)k + k\psi(k)$ に $k = f(a+h) - f(a)$ を代入し、$\psi(0) = 0$ と定めて連続にしておくことで $k = 0$ となる場合も同時に扱う)
  - Example 1.4-6 ($\sin(x^2)$ の微分：$g = \sin$、$f = x^2$ として $2x\cos(x^2)$ を連鎖律で得る；$f(x) = x^2\sin(1/x)$ は $x = 0$ で微分可能だが導関数が $x = 0$ で連続でないことの確認)
  - Remark (連鎖律の証明で $\psi$ を使う理由：$f(a+h) = f(a)$ となる $h$ があるとき、差分商の割り算を直接使えないため。Chapter 5 の多変数連鎖律の証明も同じ発想による)

---

## Chapter 2: 平均値の定理
**テーマ:** ロルの定理、平均値の定理の証明

### §2.1 ロルの定理
**内容:** 極値の必要条件、ロルの定理の主張・証明と幾何学的意味、仮定の重要性

- **1. 極値の必要条件**
  - Definition 2.1-1 (極大値・極小値（Local maximum, local minimum）：$c$ の近傍で $f(x) \le f(c)$（または $\ge$）となるとき $f(c)$ を極大値（極小値）という)
  - Example 2.1-1 ($f(x) = x^3 - 3x$ の極値：$x = -1$ で極大値 $2$、$x = 1$ で極小値 $-2$；$f(x) = x^3$ は $f'(0) = 0$ でも極値でないことの確認)
  - Theorem 2.1-1 (内点における極値の必要条件（Fermat's theorem）：開区間内の点 $c$ で $f$ が極値をとり、$c$ で微分可能ならば $f'(c) = 0$)
  - Proof (極大の場合、$c$ の近傍で $h > 0$ のとき差分商が $\le 0$、$h < 0$ のとき $\ge 0$ であることから $f'(c)$ が $\le 0$ かつ $\ge 0$ となる)
  - Example 2.1-2 (必要条件であって十分条件でないこと：$f(x) = x^3$ では $f'(0) = 0$ だが極値でない；$f(x) = |x|$ では $x = 0$ で極小だが微分不可能であることの確認)

- **2. ロルの定理**
  - Theorem 2.1-2 (ロルの定理（Rolle's theorem）：$[a,b]$ で連続、$(a,b)$ で微分可能、$f(a) = f(b)$ ならば、$f'(c) = 0$ となる $c \in (a,b)$ が存在する)
  - Proof (最大値・最小値の定理（1-2 §1.4）により最大値・最小値が存在する；両方が端点でとられるなら $f$ は定数で、そうでなければ内点で極値をとるので Theorem 2.1-1 を適用する)
  - Example 2.1-3 ($f(x) = x^2 - 3x + 2$ を $[1,2]$ で考える：$f(1) = f(2) = 0$ であり $f'(3/2) = 0$ となる点 $c = 3/2$ をロルの定理の確認として求める)
  - Example 2.1-4 (方程式の実数解の個数の評価：$x^3 + x - 1 = 0$ は、$f' = 3x^2 + 1 > 0$ なのでロルの定理から相異なる2つの実数解をもてず、中間値の定理と合わせて実数解がちょうど1つであることを示す)

- **3. 仮定の重要性**
  - Remark (閉区間上の連続性・開区間上の微分可能性・端点の値の一致という各仮定を外した反例：$f(x) = x$（$x < 1$）、$f(1) = 0$ / $f(x) = |x|$ on $[-1, 1]$ / $f(x) = x$ on $[0, 1]$)
  - Example 2.1-5 (仮定を外した3つの反例の確認：それぞれの場合に $f'(c) = 0$ をみたす $c$ が存在しないことを計算で確かめる)

### §2.2 ラグランジュの平均値定理
**内容:** ロルの定理からの導出、単調性判定への応用

- **1. 平均値定理**
  - Theorem 2.2-1 (ラグランジュの平均値定理（Lagrange's mean value theorem）：$[a,b]$ で連続、$(a,b)$ で微分可能ならば、$f(b) - f(a) = f'(c)(b-a)$ となる $c \in (a,b)$ が存在する)
  - Proof (割線を引いた補助関数 $\varphi(x) = f(x) - f(a) - \frac{f(b)-f(a)}{b-a}(x-a)$ にロルの定理を適用する)
  - Example 2.2-1 ($f(x) = x^2$ を $[1,3]$ で考える：割線の傾き $4$ に等しい接線の傾きをもつ点 $c = 2$ を求めて定理を確認する)
  - Example 2.2-2 ($f(x) = \sqrt{x}$ を $[1,4]$ で考える：$f'(c) = 1/(2\sqrt{c}) = 1/3$ から $c = 9/4$ を求め、区間内にあることを確認する)

- **2. 単調性への応用**
  - Corollary 2.2-1 (導関数の符号と単調性（Monotonicity criterion）：$I$ 上で微分可能な $f$ について、$f' > 0$ ならば狭義単調増加、$f' \ge 0$ ならば単調増加、$f' = 0$ ならば定数)
  - Proof (区間内の2点 $x_1 < x_2$ に平均値定理を適用し、$f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$ の符号を調べる)
  - Example 2.2-3 ($f(x) = x - \sin x$ が $\mathbb{R}$ 上で単調増加であること：$f'(x) = 1 - \cos x \ge 0$ で等号は孤立点でのみ成り立つことから、狭義単調増加であることまで確認する)
  - Example 2.2-4 (導関数が等しい関数の差は定数：$\arctan x + \arctan(1/x)$ が $x > 0$ で定数 $\pi/2$ であることを、微分が $0$ であることから示す)

- **3. 等式・不等式の証明への応用**
  - Proposition 2.2-1 (平均値定理を用いた不等式：$x > 0$ のとき $\dfrac{x}{1+x} < \ln(1+x) < x$)
  - Proof ($f(t) = \ln(1+t)$ を $[0,x]$ に適用し、$f'(c) = 1/(1+c)$ が $1/(1+x)$ と $1$ の間にあることを使う)
  - Example 2.2-5 (近似値の評価：$\ln(1.1)$ が $0.0909\cdots < \ln(1.1) < 0.1$ の範囲にあることを Proposition 2.2-1 から確認する)
  - Example 2.2-6 (一様連続性につながる評価：$|\sin x - \sin y| \le |x - y|$ を平均値定理で示し、$|\cos c| \le 1$ が評価の鍵になることの確認)
  - Remark (平均値定理の中間点 $c$ は存在するだけで具体的には分からないが、$f'$ の大きさの評価に置き換えることで誤差評価に使える。この発想は Chapter 3 のテイラーの定理に引き継がれる)

### §2.3 コーシーの平均値定理
**内容:** 定理の主張と証明、ロピタルの定理への橋渡し

- **1. コーシーの平均値定理**
  - Theorem 2.3-1 (コーシーの平均値定理（Cauchy's mean value theorem）：$f, g$ が $[a,b]$ で連続、$(a,b)$ で微分可能で $g' \neq 0$ ならば、$\dfrac{f(b)-f(a)}{g(b)-g(a)} = \dfrac{f'(c)}{g'(c)}$ となる $c \in (a,b)$ が存在する)
  - Proof (まずロルの定理から $g(b) \neq g(a)$ を確かめ、補助関数 $\varphi(x) = f(x) - f(a) - \frac{f(b)-f(a)}{g(b)-g(a)}(g(x)-g(a))$ にロルの定理を適用する)
  - Example 2.3-1 ($f(x) = x^3$、$g(x) = x^2$ を $[1,2]$ で考える：$7/3 = 3c^2/(2c)$ から $c = 14/9$ を求め、区間内にあることを確認する)
  - Example 2.3-2 ($f = \sin$、$g = \cos$ を $[0, \pi/2]$ で考える：$-1 = -\cos c/\sin c$ から $c = \pi/4$ を得る)

- **2. ラグランジュの定理との関係**
  - Remark (コーシーの定理で $g(x) = x$ とおくとラグランジュの定理が得られる。$t \mapsto (g(t), f(t))$ のパラメータ曲線の割線と接線の平行として幾何学的に解釈できる)
  - Example 2.3-3 ($g' \neq 0$ の仮定が必要な理由：$f(x) = x^3$、$g(x) = x^2$ を $[-1, 1]$ で考えると $g(1) = g(-1)$ となり、左辺が定義できないことの確認)

### §2.4 ロピタルの定理
**内容:** 不定形への応用と注意点

- **1. ロピタルの定理**
  - Theorem 2.4-1 (ロピタルの定理（$0/0$ 型, L'Hôpital's rule）：$\lim_{x \to a} f = \lim_{x \to a} g = 0$ で、$\lim_{x \to a} f'/g'$ が存在する（有限または $\pm\infty$）ならば $\lim_{x \to a} f/g$ も存在して等しい)
  - Proof ($f(a) = g(a) = 0$ と定めて $[a,x]$ にコーシーの平均値定理を適用し、$f(x)/g(x) = f'(c_x)/g'(c_x)$ で $x \to a$ のとき $c_x \to a$ となることを使う)
  - Example 2.4-1 ($\lim_{x \to 0} \dfrac{e^x - 1 - x}{x^2} = \dfrac{1}{2}$：ロピタルの定理を2回適用する；各段階で $0/0$ 型であることを確認する)
  - Theorem 2.4-2 (ロピタルの定理（$\infty/\infty$ 型）：$\lim |g| = \infty$ で $\lim f'/g' = L$ が存在するならば $\lim f/g = L$)
  - Proof (比 $f/g$ を、固定点 $x_0$ を介した $f(x)-f(x_0)$ と $g(x)-g(x_0)$ の比と残りの項に分けてコーシーの平均値定理を適用し、$|g| \to \infty$ により残りの項を小さくする)
  - Example 2.4-2 ($\lim_{x \to \infty} \dfrac{x}{e^x} = 0$、$\lim_{x \to 0+} x\ln x = 0$：$\infty/\infty$ 型への変形と適用を確認する)

- **2. 他の不定形への変換**
  - Proposition 2.4-1 ($0 \cdot \infty$、$\infty - \infty$、$1^\infty$、$0^0$、$\infty^0$ 型の変形：商の形・通分・対数をとって $0/0$ または $\infty/\infty$ 型に帰着できる)
  - Proof ($0 \cdot \infty$ は $fg = f/(1/g)$ と変形する；$\infty - \infty$ は通分や有理化を行う；べき型は $f^g = \exp(g\ln f)$ として指数の極限に帰着し、$\exp$ の連続性を使う)
  - Example 2.4-3 ($\lim_{x \to 0+}(1+x)^{1/x} = e$ の計算：$\ln$ をとって $0/0$ 型にし、ロピタルの定理の後に $\exp$ の連続性で戻す)
  - Example 2.4-4 ($\lim_{x \to 0+} x^x = 1$ と $\lim_{x \to 0}\left(\dfrac{1}{\sin x} - \dfrac{1}{x}\right) = 0$ の計算：べき型と $\infty - \infty$ 型の変形の確認)

- **3. 適用できない場合**
  - Remark (極限 $\lim f'/g'$ が存在しない場合の誤適用：$\lim_{x \to \infty}\frac{x + \sin x}{x} = 1$ は直接に示せるが、導関数の比 $1 + \cos x$ は極限をもたないのでロピタルの定理は適用できない。仮定の確認が必須であること)
  - Example 2.4-5 (誤適用の確認：$\lim_{x \to \infty}\frac{x+\sin x}{x}$ を、はさみうちの原理で正しく計算し、ロピタルの定理の仮定が満たされないことを示す)

---

## Chapter 3: テイラーの定理
**テーマ:** 剰余項の評価、漸近展開

### §3.1 テイラーの定理の証明
**内容:** ラグランジュ剰余項形式・積分剰余項形式の証明

- **1. テイラー多項式と剰余項**
  - Definition 3.1-1 (テイラー多項式・剰余項（Taylor polynomial, remainder）：$P_n(x) = \sum_{k=0}^{n} f^{(k)}(a)(x-a)^k/k!$、$R_n(x) = f(x) - P_n(x)$)
  - Example 3.1-1 ($f(x) = e^x$、$a = 0$ のテイラー多項式：$P_3(x) = 1 + x + x^2/2 + x^3/6$ と、$P_3(1) = 8/3$ が $e$ の近似値であることの確認)
  - Example 3.1-2 ($f(x) = \sin x$ の $a = \pi/2$ を中心とするテイラー多項式：$f^{(k)}(\pi/2)$ が $1, 0, -1, 0, \dots$ と循環することから $P_4(x) = 1 - (x-\pi/2)^2/2 + (x-\pi/2)^4/24$ の計算)

- **2. ラグランジュ剰余項形式**
  - Theorem 3.1-1 (テイラーの定理・ラグランジュ剰余項（Taylor's theorem with Lagrange remainder）：$f$ が $[a,x]$ で $n$ 回連続微分可能、$(a,x)$ で $n+1$ 回微分可能ならば、$R_n(x) = f^{(n+1)}(c)(x-a)^{n+1}/(n+1)!$ となる $c \in (a,x)$ が存在する)
  - Proof ($R_n(x)$ と $(x-a)^{n+1}$ の比に、コーシーの平均値定理を $n+1$ 回繰り返し適用する)
  - Example 3.1-3 (ラグランジュ剰余項の具体的な形：$f(x) = \ln(1+x)$、$n = 2$ のとき $R_2(x) = x^3/(3(1+c)^3)$ となることの確認)
  - Example 3.1-4 ($n = 0$ の場合の確認：Theorem 3.1-1 が平均値定理（Theorem 2.2-1）そのものであることを、$R_0(x) = f(x) - f(a)$ から見る)

- **3. 積分剰余項形式**
  - Theorem 3.1-2 (テイラーの定理・積分剰余項（Taylor's theorem with integral remainder）：$f$ が $n+1$ 回連続微分可能ならば $R_n(x) = \dfrac{1}{n!}\int_a^x (x-t)^n f^{(n+1)}(t)\,dt$)
  - Proof ($n$ に関する帰納法と部分積分：$n = 0$ は微分積分学の基本定理であり、$n-1$ から $n$ へは $\int_a^x (x-t)^{n-1} f^{(n)}(t)dt$ を部分積分する)
  - Example 3.1-5 (積分剰余項による計算：$f(x) = \ln(1+x)$ について $R_1(x) = -\int_0^x (x-t)/(1+t)^2\,dt$ を実際に積分し、誤差の値を確認する)
  - Remark (2つの剰余項形式の使い分け：ラグランジュ形は上界の評価に、積分形は級数の収束証明や精密な不等式に向く。積分形から平均値の定理を用いるとラグランジュ形が得られる)

### §3.2 剰余項の評価と精度
**内容:** 剰余項の評価方法とテイラー近似の誤差見積もり

- **1. 剰余項の上からの評価**
  - Proposition 3.2-1 (ラグランジュ剰余項による近似誤差の上界（Error bound）：$|f^{(n+1)}| \le M$ ならば $|R_n(x)| \le M|x-a|^{n+1}/(n+1)!$)
  - Proof (Theorem 3.1-1 の $R_n(x)$ の表示に $|f^{(n+1)}(c)| \le M$ を代入する)
  - Example 3.2-1 ($e$ の近似：$|f^{(n+1)}(x)| = e^x \le 3$ on $[0,1]$ を使って $|R_9(1)| \le 3/10! \approx 8.3 \times 10^{-7}$ を計算する)

- **2. 具体的な誤差評価**
  - Example 3.2-2 ($\sin x$ の近似：$|\sin^{(n+1)}| \le 1$ より $x = 0.5$ に対し $P_5$ の誤差が $0.5^6/6! < 2.2 \times 10^{-5}$ であることを計算する)
  - Example 3.2-3 (必要な項数の見積もり：$\cos(1)$ を誤差 $10^{-6}$ 以内で近似するのに必要な次数 $n$ を $1/(n+1)! < 10^{-6}$ から求め、$n = 9$ で十分であることを確認する)
  - Proposition 3.2-2 (階乗の優越：任意の実数 $r$ に対して $r^n/n! \to 0$ ($n \to \infty$)、したがって $e^x$、$\sin x$、$\cos x$ のマクローリン多項式の剰余項は任意の $x$ で $0$ に収束する)
  - Proof ($N > 2|r|$ をとり、$n \ge N$ で $|r|^n/n! \le |r|^N/N! \cdot (1/2)^{n-N}$ と評価する)
  - Example 3.2-4 ($x = 10$ での $r^n/n!$ の挙動：$n = 10$ で最大値をとったのち急減することの確認と、$e^{10}$ の近似に項数 $n = 40$ 程度が必要なことの計算)
  - Remark (誤差評価 $M|x-a|^{n+1}/(n+1)!$ において階乗の増大が決定的に効く。一方で $1/(1+x)$ のように $M$ が急成長する関数では、収束範囲が限られる)

### §3.3 マクローリン展開と収束半径
**内容:** 代表的な関数のマクローリン展開と収束半径

- **1. 指数関数・三角関数のマクローリン展開**
  - Theorem 3.3-1 (指数関数・三角関数のマクローリン展開（Maclaurin series）：すべての実数 $x$ で $e^x = \sum x^n/n!$、$\sin x = \sum (-1)^k x^{2k+1}/(2k+1)!$、$\cos x = \sum (-1)^k x^{2k}/(2k)!$)
  - Proof (Proposition 3.2-1 で $M = e^{|x|}$（指数関数）または $M = 1$（三角関数）とおき、Proposition 3.2-2 により剰余項が $0$ に収束することを示す)
  - Example 3.3-1 (展開式の利用：$e^{-x^2}$ のマクローリン展開を $x \to -x^2$ の代入で $1 - x^2 + x^4/2 - \cdots$ と求め、$\int_0^1 e^{-x^2} dx$ を3項まででおよそ $0.7429$ と近似する)
  - Example 3.3-2 (オイラーの公式の導出：$e^{ix}$ の形式的展開を実部と虚部に分けると $\cos x$ と $\sin x$ の展開が得られることの確認)

- **2. 対数関数・幾何級数・二項級数**
  - Theorem 3.3-2 (幾何級数と対数関数の展開：$|x| < 1$ で $1/(1-x) = \sum x^n$；$-1 < x \le 1$ で $\ln(1+x) = \sum (-1)^{n-1} x^n/n$)
  - Proof (幾何級数は有限和の公式と $x^{n+1} \to 0$ から；対数は積分剰余項 $R_n(x) = (-1)^n\int_0^x (x-t)^n/(1+t)^{n+1}\,dt$ を $0 \le x \le 1$ と $-1 < x < 0$ に分けて評価する)
  - Example 3.3-3 ($\ln 2 = 1 - 1/2 + 1/3 - \cdots$ の確認：$x = 1$ での交代級数の部分和が $\ln 2$ に収束し、誤差が最初の省略項以下であることを見る)
  - Theorem 3.3-3 (二項級数（Binomial series）：任意の実数 $\alpha$ と $|x| < 1$ に対して $(1+x)^\alpha = \sum \binom{\alpha}{n} x^n$)
  - Proof (べき級数の和 $S(x)$ が $(1+x)S'(x) = \alpha S(x)$ をみたすことを項別微分で確かめ、$S(x)/(1+x)^\alpha$ の導関数が $0$ であることから定数 $1$ となる)
  - Example 3.3-4 ($\sqrt{1+x}$ の展開：$\alpha = 1/2$ として $1 + x/2 - x^2/8 + x^3/16 - \cdots$ を計算し、$\sqrt{1.1}$ を近似する)

- **3. 収束半径の計算**
  - Proposition 3.3-1 (収束半径の公式（Radius of convergence）：べき級数 $\sum a_n x^n$ の収束半径 $R$ は $1/R = \limsup |a_n|^{1/n}$（コーシー＝アダマールの公式）で与えられ、$|a_{n+1}/a_n|$ の極限が存在すればそれが $1/R$ に等しい（ダランベールの判定法）)
  - Proof (根判定法によるコーシー＝アダマールの公式の導出；比判定法は、比の極限が存在するとき $\limsup |a_n|^{1/n}$ がその値に等しいことに帰着する)
  - Example 3.3-5 ($e^x$、$\ln(1+x)$、$\sum n! x^n$ の収束半径：それぞれ比 $|a_{n+1}/a_n|$ の極限を計算して $R = \infty$、$1$、$0$ を得る)
  - Example 3.3-6 ($1/(1+x^2)$ の収束半径が $1$ であること：実数全体で滑らかであるにもかかわらず、$x = \pm i$ で分母が $0$ になるため収束半径が制限されることの確認)
  - Remark (複素解析（3-2）では、収束半径は展開の中心から最も近い特異点までの距離に等しいことが示される)

### §3.4 テイラー展開の応用
**内容:** 不定形の評価、不等式の証明、極値判定への応用

- **1. 不定形の評価**
  - Proposition 3.4-1 (テイラー展開を用いた不定形の極限計算：$f(x) = c(x-a)^k + o((x-a)^k)$、$g(x) = d(x-a)^l + o((x-a)^l)$（$c, d \neq 0$）のとき、$f/g$ の挙動は最低次の項の比で決まる)
  - Proof (Theorem 3.1-1 により $f$、$g$ を最低次の項と剰余項に分解し、$o$ 記号の項が極限で消えることを示す)
  - Example 3.4-1 ($\lim_{x \to 0}\dfrac{\sin x - x + x^3/6}{x^5} = \dfrac{1}{120}$：ロピタルの定理を何回も使う代わりに、展開の5次の項の係数を読む)
  - Example 3.4-2 ($\lim_{x \to 0}\dfrac{e^x - \cos x - x}{x^2} = 1$：分子の展開の2次の項 $x^2/2 + x^2/2$ から求める)

- **2. 不等式の証明**
  - Proposition 3.4-2 (剰余項の符号による不等式：すべての実数 $x$ で $e^x \ge 1 + x$、$x \ge 0$ で $\sin x \le x$ および $\cos x \ge 1 - x^2/2$)
  - Proof (ラグランジュ剰余項の符号を調べる：$e^x$ では $R_1 = e^c x^2/2 \ge 0$、$\sin x$ では $R_1 = -\sin(c)x^2/2$ など)
  - Example 3.4-3 ($x - x^3/6 \le \sin x \le x$（$x \ge 0$）の確認：2つの不等式を、$R_2$ と $R_3$ の符号から導き、$x = 1$ で $0.8333 \le 0.8415 \le 1$ であることを確認する)

- **3. 極値判定への応用**
  - Proposition 3.4-3 (高階導関数による極値の判定：$f'(a) = \cdots = f^{(m-1)}(a) = 0$、$f^{(m)}(a) \neq 0$ のとき、$m$ が偶数なら $f^{(m)}(a) > 0$（$< 0$）で極小（極大）、$m$ が奇数なら極値でない)
  - Proof (テイラーの定理により $f(x) - f(a) = f^{(m)}(c)(x-a)^m/m!$ で、$f^{(m)}$ の連続性より $c$ が $a$ に近いとき符号が保たれるので、$(x-a)^m$ の符号を調べる)
  - Example 3.4-4 ($f(x) = x^4$ は $a = 0$ で $f^{(4)}(0) = 24 > 0$ により極小、$f(x) = x^3$ は $f^{(3)}(0) = 6 \neq 0$ で奇数階のため極値でない、$f(x) = x^2\sin(1/x)$ のように高階微分が使えない例もあること)
  - Remark (2階の判定法 $f'(a) = 0$、$f''(a) \neq 0$ は $m = 2$ の特別な場合である。多変数の場合に対応するものは Chapter 6 のヘッセ行列による判定)

### §3.5 漸近展開
**内容:** ランダウの記号と漸近展開の定義、一意性と計算例

- **1. ランダウの記号**
  - Definition 3.5-1 (ランダウの記号：$g(x) \neq 0$ が $a$ の近く（$a$ は実数または $\pm\infty$）で成り立つとする。 (1) $f(x)/g(x) \to 0$（$x \to a$）のとき $f = o(g)$ と書く。 (2) $a$ の近くで $|f(x)| \leq C |g(x)|$ となる定数 $C$ があるとき $f = O(g)$ と書く。 (3) $f(x)/g(x) \to 1$ のとき $f \sim g$ と書き、$f$ と $g$ は漸近的に等しい（asymptotically equivalent）という。 $o$、$O$ をランダウの記号（Landau symbol）という)
  - Example 3.5-1 (記号の使い方：$x \to 0$ では $\sin x - x = O(x^3)$、$\sin x - x = o(x^2)$、$\sin x \sim x$ である。$x \to \infty$ では $x^2 + 3x = O(x^2)$、$x^2 + 3x \sim x^2$、$\log x = o(x)$ である)

- **2. 漸近展開の定義と一意性**
  - Definition 3.5-2 (漸近展開：$\varphi_0, \varphi_1, \varphi_2, \ldots$ が各 $n$ で $\varphi_{n+1} = o(\varphi_n)$（$x \to a$）を満たすとする。このとき、すべての $N$ について次が成り立つならば、$f$ は漸近展開（asymptotic expansion）をもつといい、$f \sim \sum c_n \varphi_n$ と書く。 $f(x) = \sum_{n=0}^{N} c_n \varphi_n(x) + o(\varphi_N(x))$)
  - Example 3.5-2 (テイラー展開は漸近展開：$f$ が $0$ の近くで $C^{\infty}$ 級のとき、テイラーの定理により $f(x) = \sum_{n=0}^{N} f^{(n)}(0) x^n / n! + o(x^N)$ である。よって $\varphi_n = x^n$ についての漸近展開が得られる。テイラー級数が収束しなくても、この関係は成り立つ)
  - Theorem 3.5-1 (係数の一意性：$f \sim \sum c_n \varphi_n$ のとき、係数は次の漸化式で定まる。 $c_N = \lim_{x \to a} \frac{f(x) - \sum_{n < N} c_n \varphi_n(x)}{\varphi_N(x)}$)
  - Proof (定義の式を変形すると、分子は $c_N \varphi_N(x) + o(\varphi_N(x))$ である。$\varphi_N$ で割って $x \to a$ とすると $c_N$ になる。$c_0$ から順に定まるので、係数は一意である)
  - Example 3.5-3 (指数的に小さい項：$x \to +0$ で $\varphi_n = x^n$ とする。$e^{-1/x} = o(x^N)$ がすべての $N$ で成り立つので、$f(x)$ と $f(x) + e^{-1/x}$ は同じ漸近展開をもつ)

- **3. 収束しない漸近展開**
  - Example 3.5-4 (指数積分型の関数：$x > 0$ に対し $F(x) = \int_0^{\infty} e^{-t} / (x + t)\, dt$ とする。部分積分を繰り返すと、次の式を得る。 $F(x) = \sum_{n=0}^{N-1} \frac{(-1)^n n!}{x^{n+1}} + R_N(x), R_N(x) = (-1)^N N! \int_0^{\infty} \frac{e^{-t}\, dt}{(x + t)^{N+1}}$ $|R_N(x)| \leq N! / x^{N+1}$ なので、$x \to \infty$ で漸近展開 $F(x) \sim \sum (-1)^n n! / x^{n+1}$ が成り立つ。この級数は、どの $x$ でも項が $0$ に近づかないので発散する)
  - Remark (最良の打ち切り：発散する漸近展開では、項を増やすほど良くなるわけではありません。上の例では、項の大きさ $n!/x^{n+1}$ は $n$ が $x$ 程度になるまで減少し、その後は増加します。最も小さい項の手前で打ち切るのが、よい近似を得るこつです)

---

## Chapter 4: 多変数関数の理論
**テーマ:** 全微分可能性の厳密な定義

### §4.1 多変数関数の極限と連続性
**内容:** 多変数の極限定義、方向依存性による反例

- **1. 多変数関数の極限**
  - Definition 4.1-1 (2変数関数の極限（Limit of a function of two variables）：任意の $\varepsilon > 0$ に対しある $\delta > 0$ が存在し、$0 < \sqrt{(x-a)^2 + (y-b)^2} < \delta$ ならば $|f(x,y) - L| < \varepsilon$)
  - Example 4.1-1 ($\lim_{(x,y) \to (0,0)} \dfrac{x^2 y}{x^2 + y^2} = 0$ の証明：$|x^2 y/(x^2 + y^2)| \le |y| \le \sqrt{x^2+y^2}$ と評価し $\delta = \varepsilon$ と選ぶ)
  - Example 4.1-2 (極座標による極限の評価：$\lim_{(x,y)\to(0,0)} \dfrac{x^3 + y^3}{x^2+y^2} = 0$ を、$x = r\cos\theta$、$y = r\sin\theta$ とおいて $|r(\cos^3\theta + \sin^3\theta)| \le 2r$ と評価する)

- **2. 1変数との本質的な違いと経路依存**
  - Remark (多変数の極限は、あらゆる近づき方（経路）で同じ値になる必要がある。1変数のように左右の2通りでは済まない)
  - Proposition 4.1-1 (経路による非存在の判定：$(a,b)$ に近づく2つの経路に沿った極限値が異なれば、多変数の極限は存在しない)
  - Proof (極限が $L$ なら、$\delta$ 以内にある経路上の点でも $|f - L| < \varepsilon$ となるので、2つの経路上の極限はともに $L$ でなければならない)
  - Example 4.1-3 ($f(x,y) = \dfrac{xy}{x^2 + y^2}$ の原点での極限：直線 $y = mx$ に沿った極限が $m/(1+m^2)$ となり $m$ に依存するので、極限は存在しない)
  - Example 4.1-4 (すべての直線に沿った極限は存在するが、多変数の極限が存在しない例：$f(x,y) = \dfrac{x^2 y}{x^4 + y^2}$ では、直線 $y = mx$ に沿った極限は $0$ だが、放物線 $y = x^2$ に沿っては $1/2$ となる)

- **3. 連続性の定義**
  - Definition 4.1-2 (多変数関数の連続性（Continuity）：$(a,b)$ の近傍で定義され $\lim_{(x,y)\to(a,b)} f = f(a,b)$ が成り立つこと)
  - Example 4.1-5 (連続性の確認：$f(x,y) = \dfrac{x^2 y}{x^2+y^2}$（$(x,y) \neq (0,0)$）、$f(0,0) = 0$ は Example 4.1-1 により原点で連続である；$f(x,y) = \dfrac{xy}{x^2+y^2}$、$f(0,0) = 0$ は原点で不連続である)
  - Proposition 4.1-2 (多変数の連続関数の演算と合成：和・積・商・合成の連続性は1変数と同様に成り立つ。また成分関数が1変数の連続関数ならば多項式や $\sin(xy)$ などは連続)
  - Proof (Proposition 1.3-1 と同様に $\varepsilon$-$\delta$ により、あるいは点列による特徴づけにより示す)
  - Example 4.1-6 ($f(x,y) = \sin(xy)/(1+x^2+y^2)$ が $\mathbb{R}^2$ で連続であること：初等関数の連続性と Proposition 4.1-2 から段階的に確認する)

### §4.2 偏微分と方向微分
**内容:** 定義と計算、偏微分可能だが連続でない反例

- **1. 偏導関数の定義**
  - Definition 4.2-1 (偏導関数（Partial derivative）：$f_x(a,b) = \lim_{h \to 0}(f(a+h,b)-f(a,b))/h$、$f_y(a,b) = \lim_{k \to 0}(f(a,b+k)-f(a,b))/k$)
  - Example 4.2-1 (偏導関数の計算：$f(x,y) = x^2 y + \sin(xy)$ に対し $f_x = 2xy + y\cos(xy)$、$f_y = x^2 + x\cos(xy)$ を求め、$(1,0)$ での値 $0$ と $2$ を確認する)

- **2. 方向微分**
  - Definition 4.2-2 (方向微分（Directional derivative）：単位ベクトル $\boldsymbol{u}$ に対し $D_{\boldsymbol{u}}f(a,b) = \lim_{t \to 0}(f(a+tu_1,b+tu_2)-f(a,b))/t$)
  - Example 4.2-2 (方向微分の計算：$f(x,y) = x^2 + xy$ の $(1,1)$ での $\boldsymbol{u} = (1/\sqrt{2}, 1/\sqrt{2})$ 方向の方向微分を、定義に従って $t$ の関数の微分として計算し $5/\sqrt{2}$ を得る)

- **3. 偏微分可能だが連続でない例**
  - Example 4.2-3 (偏微分可能だが原点で連続でない関数：$f(x,y) = xy/(x^2+y^2)$、$f(0,0) = 0$ では $f_x(0,0) = f_y(0,0) = 0$ だが、直線 $y = x$ に沿って $1/2$ となり不連続；2変数では偏微分可能性が連続性を含意しない)
  - Remark (偏微分は座標軸方向の情報しかもたないため、斜めの方向の挙動を制御できない。これが次節の全微分可能性が必要な理由である)

- **4. 勾配ベクトル**
  - Definition 4.2-3 (勾配ベクトル（Gradient）：偏微分可能な $f$ に対し $\nabla f(a,b) = (f_x(a,b), f_y(a,b))$)
  - Example 4.2-4 (勾配の計算：$f(x,y) = x^2 + 3y^2$ の $(1,1)$ での勾配 $(2,6)$ と、$f$ の等高線との直交関係の確認)
  - Remark (全微分可能な関数では、方向微分は勾配との内積で与えられ、勾配は最も増加の大きい方向を示す。この主張は Theorem 4.4-2 で証明する)

### §4.3 全微分可能性の定義
**内容:** 線形近似の存在としての定義、偏微分との関係

- **1. 全微分可能性の定義**
  - Definition 4.3-1 (全微分可能性（Total differentiability）：定数 $A, B$ が存在して $f(a+h,b+k) - f(a,b) - Ah - Bk = o(\sqrt{h^2+k^2})$、すなわち $\lim_{(h,k)\to(0,0)}\dfrac{f(a+h,b+k)-f(a,b)-Ah-Bk}{\sqrt{h^2+k^2}} = 0$)
  - Example 4.3-1 ($f(x,y) = x^2 + y^2$ の全微分可能性の確認：$(a,b)$ で $A = 2a$、$B = 2b$ を代入すると剰余が $h^2 + k^2$ となり、$\sqrt{h^2+k^2}$ で割って $0$ に収束する)
  - Definition 4.3-2 (全微分（Total differential）：$df = Adx + Bdy$、すなわち一次近似の部分)
  - Example 4.3-2 (全微分による近似値の計算：$f(x,y) = \sqrt{x^2+y^2}$ の $(3,4)$ における全微分 $df = (3dx + 4dy)/5$ から $f(3.03, 3.98) \approx 5 + 0.03 \cdot 0.6 - 0.02 \cdot 0.8 = 5.002$ を計算する)

- **2. 全微分可能ならば偏微分可能**
  - Proposition 4.3-1 (全微分可能性と偏微分の関係：$f$ が $(a,b)$ で全微分可能ならば、$f$ は連続で偏微分可能であり $A = f_x(a,b)$、$B = f_y(a,b)$。さらにすべての方向微分が存在して $D_{\boldsymbol{u}}f = \nabla f \cdot \boldsymbol{u}$)
  - Proof (定義式で $k = 0$ または $h = 0$ とおき偏微分を読み取る；連続性は剰余と一次項がともに $0$ に収束することから；方向微分は $(h,k) = t\boldsymbol{u}$ を代入して $t$ で割る)
  - Example 4.3-3 (方向微分の公式の確認：Example 4.3-1 の $f$ の $(1,2)$ での方向微分を $\nabla f \cdot \boldsymbol{u}$ で計算し、Definition 4.2-2 による直接計算と一致することを見る)

- **3. 偏微分可能だが全微分不可能な例**
  - Example 4.3-4 (偏微分可能かつ連続だが全微分不可能な関数：$f(x,y) = xy/\sqrt{x^2+y^2}$、$f(0,0) = 0$ は原点で連続で $f_x = f_y = 0$ だが、$(h,h)$ に沿って剰余の比が $1/\sqrt{2}$ となり全微分可能でない)
  - Remark (多変数微分の概念の階層：$C^1$ 級 ⇒ 全微分可能 ⇒ 連続かつ偏微分可能 ⇒ 偏微分可能。各矢印の逆は成り立たない)

### §4.4 全微分可能性の判定条件
**内容:** 偏微分が連続であれば全微分可能であることの証明、勾配の幾何学的意味

- **1. 全微分可能性の十分条件**
  - Theorem 4.4-1 ($C^1$ 級ならば全微分可能（$C^1$ implies differentiable）：$(a,b)$ の近傍で $f_x$、$f_y$ が存在し、$(a,b)$ で連続ならば、$f$ は $(a,b)$ で全微分可能)
  - Proof (増分を $f(a+h,b+k) - f(a+h,b) + f(a+h,b) - f(a,b)$ に分け、各項に1変数の平均値定理を適用して偏導関数の連続性を使う)
  - Example 4.4-1 ($f(x,y) = x^2 y^3$ や $e^{xy}$ が $C^1$ 級であり、したがって全微分可能であることの確認：偏導関数が $\mathbb{R}^2$ 全体で連続であることを見る)
  - Example 4.4-2 (逆は成り立たない：$f(x,y) = (x^2+y^2)\sin(1/\sqrt{x^2+y^2})$、$f(0,0) = 0$ は原点で全微分可能だが偏導関数が原点で連続でない)

- **2. 勾配の幾何学的意味**
  - Theorem 4.4-2 (勾配と最大増加方向（Direction of steepest ascent）：全微分可能な $f$ について、$\nabla f(a,b) \neq \boldsymbol{0}$ ならば、単位ベクトル $\boldsymbol{u}$ の中で $D_{\boldsymbol{u}}f$ は $\boldsymbol{u} = \nabla f/\|\nabla f\|$ のとき最大値 $\|\nabla f\|$ をとる)
  - Proof (Proposition 4.3-1 の $D_{\boldsymbol{u}}f = \nabla f \cdot \boldsymbol{u}$ にコーシー＝シュワルツの不等式を適用し、等号条件を調べる)
  - Example 4.4-3 ($f(x,y) = x^2 + y^2$ の $(1,2)$ での最大増加方向の計算：勾配 $(2,4)$ の方向で方向微分が最大値 $2\sqrt{5}$ をとり、等高線方向では $0$ となることの確認)
  - Remark (勾配は等高線（等位集合）に直交する。この性質は Chapter 7 のラグランジュの未定乗数法や Chapter 8 の接線・接平面の計算の基礎になる)

---

## Chapter 5: 合成関数の微分
**テーマ:** 連鎖律の証明

### §5.1 連鎖律の証明
**内容:** 全微分可能性を用いた多変数連鎖律の厳密な証明

- **1. 多変数の連鎖律**
  - Theorem 5.1-1 (多変数の連鎖律（Chain rule）：$x(t)$、$y(t)$ が $t_0$ で微分可能で、$f$ が $(x(t_0), y(t_0))$ で全微分可能ならば、$z(t) = f(x(t), y(t))$ は $t_0$ で微分可能で $z'(t_0) = f_x x'(t_0) + f_y y'(t_0)$)
  - Proof (全微分可能性の定義式の剰余を $\sqrt{h^2+k^2}\,\eta(h,k)$（$\eta(0,0) = 0$ で連続）と書き、$h = x(t_0+\tau)-x(t_0)$、$k = y(t_0+\tau)-y(t_0)$ を代入して $\tau$ で割り $\tau \to 0$ とする)
  - Example 5.1-1 ($z = x^2 y$、$x = \cos t$、$y = \sin t$ の $dz/dt$：連鎖律で $-2\cos t\sin^2 t + \cos^3 t$ を求め、代入して1変数関数として微分した結果と一致することを確認する)
  - Example 5.1-2 (2変数の合成：$z = f(x,y)$、$x = u+v$、$y = uv$ のとき、$z_u = f_x + v f_y$、$z_v = f_x + u f_y$ を連鎖律で求め、$f = x^2+y^2$ に対して直接代入した結果と比較する)
  - Remark (全微分可能性が本質的であること：偏微分可能なだけの関数では斜めの経路に沿った変化を捉えられず、連鎖律が成り立たない例がある)

- **2. 連鎖律が成り立たない例**
  - Example 5.1-3 (偏微分可能だが全微分可能でない関数で連鎖律が破れる例：$f(x,y) = xy/(x^2+y^2)$、$f(0,0) = 0$ と経路 $x = t$、$y = t$ を考えると、$t \ne 0$ で $z(t) = 1/2$ だが $z(0) = f(0,0) = 0$ なので $z$ は $t = 0$ で連続ですらなく、$f_x(0,0)x' + f_y(0,0)y' = 0$ という連鎖律の右辺が左辺の微分を与えないことを確認する)

### §5.2 ヤコビ行列と連鎖律
**内容:** ヤコビ行列の積としての連鎖律の表現

- **1. ヤコビ行列**
  - Definition 5.2-1 (ヤコビ行列（Jacobian matrix）：$\boldsymbol{f} = (f_1, \dots, f_m): \mathbb{R}^n \to \mathbb{R}^m$ に対し、$(i,j)$ 成分が $\partial f_i/\partial x_j$ である $m \times n$ 行列 $J_{\boldsymbol{f}}$。$m = n$ のときの行列式をヤコビ行列式（ヤコビアン, Jacobian）という)
  - Example 5.2-1 (極座標変換 $\boldsymbol{f}(r,\theta) = (r\cos\theta, r\sin\theta)$ のヤコビ行列とヤコビアン：$J = \begin{pmatrix}\cos\theta & -r\sin\theta\\ \sin\theta & r\cos\theta\end{pmatrix}$ と $\det J = r$ の計算)
  - Example 5.2-2 (非正方なヤコビ行列：$\boldsymbol{f}(x,y) = (x+y, xy, x^2)$ のヤコビ行列は $3 \times 2$ 行列であり、$\nabla f$ は $m = 1$ の場合の行ベクトルであることの確認)
  - Definition 5.2-2 (ベクトル値関数の全微分可能性：$\boldsymbol{f}(\boldsymbol{a}+\boldsymbol{h}) - \boldsymbol{f}(\boldsymbol{a}) - J\boldsymbol{h} = o(\|\boldsymbol{h}\|)$ となる行列 $J$ が存在すること。このとき $J = J_{\boldsymbol{f}}(\boldsymbol{a})$)
  - Example 5.2-3 (線形写像の全微分：$\boldsymbol{f}(\boldsymbol{x}) = A\boldsymbol{x}$ では $J_{\boldsymbol{f}} = A$ であり、剰余が恒等的に $0$ であることの確認)

- **2. 行列形式の連鎖律**
  - Proposition 5.2-1 (連鎖律のヤコビ行列による表現：$\boldsymbol{g}$ が $\boldsymbol{x}$ で、$\boldsymbol{f}$ が $\boldsymbol{g}(\boldsymbol{x})$ で全微分可能ならば、$J_{\boldsymbol{f}\circ\boldsymbol{g}}(\boldsymbol{x}) = J_{\boldsymbol{f}}(\boldsymbol{g}(\boldsymbol{x}))\,J_{\boldsymbol{g}}(\boldsymbol{x})$)
  - Proof (Theorem 5.1-1 と同様に $\boldsymbol{g}(\boldsymbol{x}+\boldsymbol{h}) - \boldsymbol{g}(\boldsymbol{x}) = J_{\boldsymbol{g}}\boldsymbol{h} + o(\|\boldsymbol{h}\|)$ を $\boldsymbol{f}$ の展開に代入し、誤差が $o(\|\boldsymbol{h}\|)$ になることを確認する)
  - Example 5.2-4 (極座標との合成：$f(x,y) = x^2 + y^2$ と極座標変換の合成 $F(r,\theta) = r^2$ について $J_{\boldsymbol{f}}J_{\boldsymbol{g}}$ を計算し、$(2r, 0)$ となって直接微分と一致することを確かめる)
  - Remark (連鎖律の行列形式は、1変数の合成関数の微分 $(f \circ g)' = f'(g)\,g'$ と形が同じで、実数の積が行列の積に置き換わっただけである。合成の順序と行列の積の順序の対応に注意)

### §5.3 高階偏微分とシュワルツの定理
**内容:** 混合偏微分の順序交換可能性とその証明

- **1. 高階偏微分の定義**
  - Definition 5.3-1 (高階偏導関数・混合偏導関数（Higher-order and mixed partial derivatives）：$f_{xx}$、$f_{xy} = (f_x)_y$、$f_{yx}$、$f_{yy}$。$C^k$ 級とはすべての $k$ 階までの偏導関数が連続であること)
  - Example 5.3-1 (混合偏導関数の計算：$f(x,y) = x^3 y^2 + e^{xy}$ に対し $f_{xy}$ と $f_{yx}$ をそれぞれ計算し、一致することを確認する)

- **2. シュワルツの定理**
  - Theorem 5.3-1 (シュワルツの定理（Schwarz's theorem）：$f_{xy}$、$f_{yx}$ が近傍で存在し $(a,b)$ で連続ならば $f_{xy}(a,b) = f_{yx}(a,b)$。特に $C^2$ 級ならば混合偏微分の順序を交換できる)
  - Proof (2階差分 $\Delta(h,k) = f(a+h,b+k) - f(a+h,b) - f(a,b+k) + f(a,b)$ に平均値定理を2通りに適用して $\Delta/(hk)$ を $f_{xy}$ と $f_{yx}$ の値で表し、$(h,k) \to (0,0)$ とする)
  - Example 5.3-2 ($f(x,y) = \sin(x^2 y)$ で $f_{xy} = f_{yx}$ の確認：$C^2$ 級であることから定理が適用でき、両方の計算が一致する)

- **3. 順序交換できない反例**
  - Example 5.3-3 ($C^2$ 級でない場合に混合偏微分の順序が入れ替わらない例：$f(x,y) = xy(x^2-y^2)/(x^2+y^2)$、$f(0,0) = 0$ では $f_{xy}(0,0) = -1$、$f_{yx}(0,0) = 1$ であることの計算)
  - Remark (定理の仮定の役割：この例では $f_{xy}$ と $f_{yx}$ が原点で連続でないことが破れの原因である。ヘッセ行列が対称であること（Proposition 6.1-1）は、この定理に依存している)

### §5.4 変数変換への応用
**内容:** 極座標や一般座標変換における連鎖律の応用

- **1. 極座標変換**
  - Example 5.4-1 (極座標への変換：$z = f(x,y)$、$x = r\cos\theta$、$y = r\sin\theta$ のとき $z_r = f_x\cos\theta + f_y\sin\theta$、$z_\theta = -f_x r\sin\theta + f_y r\cos\theta$ を連鎖律で導出し、$z_r^2 + z_\theta^2/r^2 = f_x^2 + f_y^2$ を確認する)
  - Example 5.4-2 (1階微分の逆変換：$f_x = z_r\cos\theta - z_\theta\sin\theta/r$、$f_y = z_r\sin\theta + z_\theta\cos\theta/r$ をヤコビ行列の逆行列から求める)

- **2. 一般の変数変換と2階微分**
  - Proposition 5.4-1 (ラプラシアンの極座標表示（Laplacian in polar coordinates）：$C^2$ 級の $f$ について $f_{xx} + f_{yy} = Z_{rr} + Z_r/r + Z_{\theta\theta}/r^2$（$Z(r,\theta) = f(r\cos\theta, r\sin\theta)$）)
  - Proof (Example 5.4-2 の $f_x$、$f_y$ の表示に微分作用素 $\partial/\partial x = \cos\theta\,\partial_r - (\sin\theta/r)\partial_\theta$ などを再度適用し、積の微分とシュワルツの定理を使って整理する)
  - Example 5.4-3 (ラプラシアンの極座標表示の確認：$f(x,y) = x^2 - y^2$ では $Z = r^2\cos 2\theta$ となり、左辺 $0$ と右辺 $2\cos 2\theta + 2\cos 2\theta - 4\cos 2\theta = 0$ が一致する；$f = \ln\sqrt{x^2+y^2}$ のラプラシアンも同様に $0$)
  - Remark (微分作用素としての理解：$\partial/\partial x$ を $\partial_r$ と $\partial_\theta$ の線形結合として扱い、係数が変数に依存することに注意して積の微分を行う。この計算は後の偏微分方程式（3-5）の座標変換で再び現れる)

---

## Chapter 6: ヘッセ行列
**テーマ:** 極値問題の判定法

### §6.1 ヘッセ行列の定義
**内容:** 二階偏導関数からなる行列の構成と対称性、多変数のテイラーの定理

- **1. ヘッセ行列の定義**
  - Definition 6.1-1 (ヘッセ行列（Hessian matrix）：$n$ 変数関数 $f$ の $(i,j)$ 成分が $f_{x_i x_j}$ である $n \times n$ 行列 $H_f$)
  - Example 6.1-1 (ヘッセ行列の計算：$f(x,y) = x^2 y + y^3$ のヘッセ行列 $\begin{pmatrix}2y & 2x\\ 2x & 6y\end{pmatrix}$ と、$(1,1)$ での値の確認)

- **2. 対称性**
  - Proposition 6.1-1 ($C^2$ 級関数のヘッセ行列は対称行列：$H_f^T = H_f$)
  - Proof (Theorem 5.3-1 により $f_{x_ix_j} = f_{x_jx_i}$)
  - Example 6.1-2 (3変数のヘッセ行列：$f(x,y,z) = xyz + x^2$ について $H_f$ を計算し、対称であることを確認する)
  - Remark (実対称行列は直交行列で対角化でき、固有値はすべて実数である（2-1 Chapter 11）。したがってヘッセ行列の定値性が固有値の符号で判定できる)

- **3. 多変数のテイラーの定理**
  - Theorem 6.1-1 (2次の多変数テイラーの定理（Taylor's theorem for several variables）：$f$ が $C^2$ 級で、線分 $\boldsymbol{a} + t\boldsymbol{h}$ $(0 \le t \le 1)$ を含む領域で定義されているとき、$f(\boldsymbol{a}+\boldsymbol{h}) = f(\boldsymbol{a}) + \nabla f(\boldsymbol{a}) \cdot \boldsymbol{h} + \dfrac{1}{2}\boldsymbol{h}^T H_f(\boldsymbol{a}+\theta\boldsymbol{h})\boldsymbol{h}$ となる $\theta \in (0,1)$ が存在する)
  - Proof ($\varphi(t) = f(\boldsymbol{a} + t\boldsymbol{h})$ に1変数のテイラーの定理（Theorem 3.1-1）を $n = 1$ で適用し、連鎖律（Theorem 5.1-1）で $\varphi'$、$\varphi''$ を勾配とヘッセ行列で表す)
  - Example 6.1-3 ($f(x,y) = e^x\cos y$ の原点での2次近似：$f \approx 1 + x + (x^2 - y^2)/2$ を、勾配 $(1,0)$ とヘッセ行列 $\mathrm{diag}(1,-1)$ から求める)
  - Remark (この展開は、臨界点では1次の項が消えて2次形式が主要項になることを示す。次節の極値判定の核心である)

### §6.2 臨界点の分類（極値判定）
**内容:** ヘッセ行列の定値性による極値と鞍点の分類

- **1. 臨界点の定義と第1次条件（必要条件）**
  - Definition 6.2-1 (臨界点・停留点（Critical point, stationary point）：$\nabla f(\boldsymbol{a}) = \boldsymbol{0}$ をみたす点)
  - Example 6.2-1 (臨界点の計算：$f(x,y) = x^2 + xy + y^2 - 3x$ の臨界点を連立方程式 $2x + y - 3 = 0$、$x + 2y = 0$ から $(2,-1)$ と求める)
  - Proposition 6.2-1 (内点における極値の必要条件：内点 $\boldsymbol{a}$ で偏微分可能な $f$ が極値をとれば、$\boldsymbol{a}$ は臨界点である)
  - Proof (各座標を1つずつ動かした1変数関数 $t \mapsto f(\boldsymbol{a} + t\boldsymbol{e}_i)$ が $t = 0$ で極値をとるので、Theorem 2.1-1 を適用する)
  - Example 6.2-2 (必要条件が十分でないこと：$f(x,y) = x^2 - y^2$ の原点は臨界点だが極値ではなく、$x$ 軸方向では極小、$y$ 軸方向では極大となる)

- **2. 第2次条件（十分条件）**
  - Theorem 6.2-1 (ヘッセ行列による極値判定（Second derivative test）：$C^2$ 級の $f$ の臨界点 $\boldsymbol{a}$ で、$H_f(\boldsymbol{a})$ が正定値ならば極小、負定値ならば極大、固有値に正と負が混在する（不定値）ならば極値でない（鞍点）)
  - Proof (Theorem 6.1-1 で $f(\boldsymbol{a}+\boldsymbol{h}) - f(\boldsymbol{a}) = \frac12\boldsymbol{h}^T H(\boldsymbol{a}+\theta\boldsymbol{h})\boldsymbol{h}$ とし、正定値性は単位球面上で最小値 $m > 0$ をもつことと $H$ の連続性により小さな $\boldsymbol{h}$ で保たれることを使う；不定値の場合は正と負の固有ベクトル方向に沿って符号が反対になる)
  - Example 6.2-3 ($f(x,y) = x^2 + 2xy + 3y^2$ の原点：ヘッセ行列 $\begin{pmatrix}2&2\\2&6\end{pmatrix}$ の固有値が正であるため極小になることを、固有値の計算で確認する)
  - Example 6.2-4 (判定できない場合：$f(x,y) = x^4 + y^4$ の原点ではヘッセ行列が零行列となり判定できないが、直接 $f \ge 0$ から極小であることが分かる；$f = x^4 - y^4$ は鞍点である)
  - Remark (定理の幾何学的な意味：臨界点付近では関数がヘッセ行列の2次形式で近似され、その2次形式の形が椀型・山型・鞍型のどれになるかを決める。2次形式の定値性は 2-1 Chapter 12 の内容)

### §6.3 2変数の場合の具体的判定
**内容:** 行列式と対角成分による判定公式

- **1. 判定公式**
  - Corollary 6.3-1 (2変数関数の極値判定：臨界点で $D = f_{xx}f_{yy} - f_{xy}^2$ とおくとき、$D > 0$ かつ $f_{xx} > 0$ ならば極小、$D > 0$ かつ $f_{xx} < 0$ ならば極大、$D < 0$ ならば鞍点、$D = 0$ ならば判定不能)
  - Proof (2次の対称行列の固有値の積が $D$、和が $f_{xx} + f_{yy}$ であることから、$D > 0$ なら固有値が同符号で、そのとき $f_{xx}$ の符号が両者の符号と一致する；$D < 0$ なら異符号。Theorem 6.2-1 を適用する)
  - Example 6.3-1 ($f(x,y) = x^3 - 3xy + y^3$ の極値：臨界点 $(0,0)$ と $(1,1)$ を求め、$(0,0)$ で $D = -9 < 0$ により鞍点、$(1,1)$ で $D = 27 > 0$、$f_{xx} = 6 > 0$ により極小値 $-1$ を得る)
  - Example 6.3-2 ($D = 0$ となる例：$f(x,y) = x^2 + y^3$ の原点では $D = 0$ であり、判定不能である。実際に $x = 0$ 上で $y^3$ が符号を変えるので極値ではない)
  - Remark (行列式 $D$ が鍵となる理由：ヘッセ行列の固有値の積が行列式であることから、$D$ の符号は2つの固有値が同符号か異符号かを決める)

### §6.4 多変数の具体的な例題
**内容:** 多変数関数の極値問題の解法と応用例

- **1. 3変数以上の関数の極値**
  - Example 6.4-1 ($f(x,y,z) = x^2+y^2+z^2+xy+xz+yz-3x-3y-3z$ の極値：臨界点 $(1,1,1)$ を求め、ヘッセ行列 $\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$ の固有値 $4, 1, 1$ がすべて正であることから極小値 $-3$ を得る)
  - Proposition 6.4-1 (シルベスターの判定条件（Sylvester's criterion）：実対称行列が正定値であることは、すべての首座小行列式が正であることと同値；負定値であることは、$k$ 次の首座小行列式の符号が $(-1)^k$ であることと同値)
  - Proof (2-1 Theorem 12.2-2 のシルベスターの判定法に帰着する。すなわち、固有値を求める代わりに首座小行列式で定値性が判定できる)
  - Example 6.4-2 (固有値を求めずに判定する例：Example 6.4-1 のヘッセ行列の首座小行列式が $2, 3, 4$ とすべて正であることから正定値と判定する)

- **2. 鞍点の例と最大・最小問題**
  - Example 6.4-3 ($g(x,y,z) = x^2 - y^2 - z^2$ の原点：ヘッセ行列 $\mathrm{diag}(2,-2,-2)$ が不定値で鞍点となる。$x$ 軸方向では極小、$yz$ 平面内では極大である)
  - Example 6.4-4 (閉領域上の最大・最小：$f(x,y) = x^2 + xy + y^2$ の円板 $x^2 + y^2 \le 1$ 上の最大値・最小値を、内部の臨界点と境界上の値を比較して求める。最大値 $3/2$、最小値 $0$)
  - Remark (有界閉集合上の連続関数は最大値・最小値をとる（1-2 §1.4 を多変数に拡張した結果）。最大・最小は内部の臨界点と境界上の点から探すことになる)

---

## Chapter 7: ラグランジュの未定乗数法
**テーマ:** 制約付き極値問題の理論、縁付きヘッセ行列

### §7.1 制約付き極値問題の定式化
**内容:** 制約条件の下での最適化問題の設定

- **1. 制約付き最適化問題**
  - Definition 7.1-1 (等式制約付き最適化問題（Constrained optimization problem）：制約 $g(\boldsymbol{x}) = 0$ を満たす点の集合 $S$ の上での $f$ の極値問題。$S$ 上の極値を条件付き極値という)
  - Example 7.1-1 (制約を消去して解ける例：$g = x + y - 2$、$f = xy$ について $y = 2-x$ を代入して $f = x(2-x)$ とし、最大値 $1$（$x = y = 1$）を求める)
  - Example 7.1-2 (制約を直接消去しにくい例：単位円 $x^2 + y^2 = 1$ 上の $f = x + y$ の最大値は、$y = \pm\sqrt{1-x^2}$ と場合分けすると煩雑になることの確認と、媒介変数表示 $(\cos t, \sin t)$ を使うと $\sqrt 2\sin(t+\pi/4)$ から最大値 $\sqrt 2$ が得られること)

- **2. 幾何学的動機**
  - Remark (等高線と制約曲線の接触条件としての直感的理解：条件付き極値では等高線と制約曲線が接する。接するとは、両者の法線ベクトル $\nabla f$ と $\nabla g$ が平行になることである)
  - Example 7.1-3 (等高線と制約曲線の接触：$f = x + y$ の等高線 $x + y = k$ と円 $x^2+y^2 = 1$ が接するのは $k = \pm\sqrt{2}$ のとき、接点 $(1/\sqrt 2, 1/\sqrt 2)$ で $\nabla f = (1,1)$ と $\nabla g = (2/\sqrt 2, 2/\sqrt 2)$ が平行であることを確認する)

### §7.2 ラグランジュ条件の導出
**内容:** 勾配ベクトルの平行関係と幾何学的意味

- **1. ラグランジュの未定乗数法**
  - Theorem 7.2-1 (ラグランジュの未定乗数法（Lagrange multiplier theorem）：$f, g$ が $C^1$ 級で、$\boldsymbol{a}$ が $g = 0$ 上の $f$ の条件付き極値点であり $\nabla g(\boldsymbol{a}) \neq \boldsymbol{0}$ ならば、ある実数 $\lambda$ が存在して $\nabla f(\boldsymbol{a}) = \lambda\nabla g(\boldsymbol{a})$)
  - Proof (陰関数定理（Theorem 8.1-1 と Theorem 8.2-1）により、$g = 0$ を $\boldsymbol{a}$ の近くで1つの変数について解く。残りの変数で表した $f$ に Proposition 6.2-1 を適用し、連鎖律で得られる条件を整理する)
  - Example 7.2-1 (円周上の $x + y$ の最大・最小：$\nabla f = \lambda\nabla g$ から $1 = 2\lambda x$、$1 = 2\lambda y$ を得て $x = y = \pm1/\sqrt 2$ を求め、最大値 $\sqrt 2$ と最小値 $-\sqrt 2$ を確認する)
  - Example 7.2-2 (正則性の条件が必要な例：$g(x,y) = x^2 - y^3$（尖点をもつ曲線）の原点では $\nabla g = \boldsymbol 0$ であり、$f = x$ の最小値の点で $\nabla f = \lambda\nabla g$ をみたす $\lambda$ が存在しないことを確認する)

- **2. ラグランジアン**
  - Definition 7.2-1 (ラグランジアン関数（Lagrangian）：$L(\boldsymbol{x},\lambda) = f(\boldsymbol{x}) - \lambda g(\boldsymbol{x})$。$\nabla L = \boldsymbol{0}$ が $\nabla f = \lambda \nabla g$ と $g = 0$ を同時に表す)
  - Example 7.2-3 (ラグランジアンによる定式化：$L = xy - \lambda(x + y - 2)$ について $\partial L/\partial x = y - \lambda = 0$、$\partial L/\partial y = x - \lambda = 0$、$\partial L/\partial\lambda = 0$ を解き、Example 7.1-1 と同じ答えを得る)
  - Remark (ラグランジュ乗数 $\lambda$ は、制約を $g = c$ と緩めたときの最適値の変化率（感度）として経済学などで解釈される。詳細は最適化理論（A-9）で扱う)

### §7.3 複数制約への拡張
**内容:** 複数の制約条件がある場合への一般化

- **1. 複数制約の場合**
  - Theorem 7.3-1 (複数等式制約のラグランジュ条件（Lagrange multipliers for several constraints）：$g_1, \dots, g_m$ $(m < n)$ が $C^1$ 級で、$\boldsymbol a$ が条件付き極値点で $\nabla g_1(\boldsymbol{a}), \dots, \nabla g_m(\boldsymbol{a})$ が線形独立ならば、$\nabla f(\boldsymbol a) = \sum \lambda_i\nabla g_i(\boldsymbol a)$ となる $\lambda_i$ が存在する)
  - Proof (ヤコビ行列 $J_{\boldsymbol g}$ の階数が $m$ であることから、ある $m$ 個の変数について陰関数定理（Theorem 8.2-1）を適用して制約を局所的に解き、残りの変数での無制約極値問題に帰着し、2-1 の線形代数（線形独立性と内積）の結果を使って勾配の線形結合として整理する)
  - Example 7.3-1 (2つの制約の例：$x + y + z = 1$、$x^2 + y^2 = 1$ の下での $f = z$ の最大・最小：条件式から $z = 1 - x - y$ を最大・最小化し、$\nabla f = \lambda_1\nabla g_1 + \lambda_2\nabla g_2$ により $z = 1 \pm\sqrt 2$ を得る)
  - Example 7.3-2 (主軸問題への応用：単位球面上の二次形式 $\boldsymbol{x}^T A\boldsymbol{x}$ の最大値を、ラグランジュ条件 $A\boldsymbol{x} = \lambda\boldsymbol{x}$ に帰着させ、最大値が $A$ の最大固有値であることを確認する（2-1 §12.3 と対応）)

- **2. 制約の独立性**
  - Remark (制約の正則性条件：$\nabla g_i$ が線形従属になる点では定理が使えない。条件付き極値点が正則でない点にある場合、ラグランジュ条件では検出できないので、そのような点を別に調べる必要がある)
  - Example 7.3-3 (正則性が破れた例：$g_1 = x^2 + y^2 - z^2 = 0$、$g_2 = z = 0$ の交点（原点）で $\nabla g_1 = \boldsymbol 0$ となり、定理が適用できないことを確認する)

### §7.4 縁付きヘッセ行列と2階の条件
**内容:** 制約付き極値の2階の十分条件と縁付きヘッセ行列による判定

- **1. 2階の十分条件**
  - Theorem 7.4-1 (制約付き極値の2階の十分条件：$H$ を $L$ の $\mathbf{a}$ におけるヘッセ行列、$T = \{ \mathbf{v} \mid \nabla g(\mathbf{a}) \cdot \mathbf{v} = 0 \}$ とする。 (1) $\mathbf{v} \in T$、$\mathbf{v} \neq \mathbf{0}$ で常に ${}^t\mathbf{v} H \mathbf{v} > 0$ ならば、$f$ は制約のもとで $\mathbf{a}$ において狭義の極小値をとる。 (2) 常に ${}^t\mathbf{v} H \mathbf{v} < 0$ ならば、狭義の極大値をとる)
  - Proof ((1) を示す。結論が偽ならば、$g(\mathbf{x}_k) = 0$、$\mathbf{x}_k \neq \mathbf{a}$、$\mathbf{x}_k \to \mathbf{a}$、$f(\mathbf{x}_k) \leq f(\mathbf{a})$ となる点列がある)
  - Example 7.4-1 (接方向だけの定値性：$f = xy$ を $g = x + y - 2 = 0$ のもとで考える。候補は $(1, 1)$、$\lambda = 1$ である。$H$ は $f$ のヘッセ行列で、${}^t\mathbf{v} H \mathbf{v} = 2 v_1 v_2$ は不定である。しかし $T$ の元は $\mathbf{v} = (s, -s)$ で、値は $-2 s^2 < 0$ となる。よって $(1, 1)$ は制約付きの極大点である)

- **2. 縁付きヘッセ行列による判定**
  - Definition 7.4-1 (縁付きヘッセ行列：$H$ の周りに $\nabla g(\mathbf{a})$ を並べた次の $(n+1)$ 次対称行列を、縁付きヘッセ行列（bordered Hessian）という。 $\bar{H} = \begin{pmatrix} 0 {}^t \nabla g(\mathbf{a}) \nabla g(\mathbf{a}) H \end{pmatrix}$)
  - Example 7.4-2 (2変数の縁付きヘッセ行列：Example 7.4-1 では $\nabla g = (1, 1)$ であり、次のようになる。 $\bar{H} = \begin{pmatrix} 0 1 1 1 0 1 1 1 0 \end{pmatrix}$ 行列式は $2 > 0$ である)
  - Theorem 7.4-2 (2変数の判定法：$n = 2$ とする。 (1) $\det \bar{H} > 0$ ならば、$\mathbf{a}$ は制約付きの極大点である。 (2) $\det \bar{H} < 0$ ならば、$\mathbf{a}$ は制約付きの極小点である)
  - Proof ($\nabla g = (p, q)$、$H$ の成分を $h_{11}, h_{12}, h_{22}$ とする。第1行で展開すると次を得る)
  - Example 7.4-3 (円周上の関数：$f = x + y$、$g = x^2 + y^2 - 2$ とする。候補は $(1,1)$（$\lambda = 1/2$）と $(-1,-1)$（$\lambda = -1/2$）で、$H = -2\lambda I$ である。$(1,1)$ では $\nabla g = (2,2)$、$H = -I$ から $\det \bar{H} = 8 > 0$ となり、極大である。$(-1,-1)$ では $\det \bar{H} = -8 < 0$ となり、極小である)
  - Remark (多変数・多制約の場合と経済学：変数が $n$ 個、制約が $m$ 個のときは、縁付きヘッセ行列の首座小行列式を $n - m$ 個調べ、符号の並びで判定します。経済学では、予算制約のもとで効用を最大にする問題の2階条件として、この判定法がよく使われます)

### §7.5 具体的な最適化問題
**内容:** 図形問題や不等式の証明への応用

- **1. 最短距離問題・図形問題**
  - Example 7.5-1 (原点と平面の最短距離：$x + 2y + 3z = 6$ に対し、$f = x^2+y^2+z^2$ をラグランジュ法で最小化し、距離 $6/\sqrt{14}$ を得て公式 $|d|/\|\boldsymbol n\|$ と一致することを確認する)
  - Example 7.5-2 (体積一定の直方体の表面積の最小化：$xyz = V$ の下で $2(xy+yz+zx)$ を最小化し、立方体が最適であることを求める)
  - Example 7.5-3 (楕円の内接長方形の最大面積：$x^2/a^2 + y^2/b^2 = 1$ の下での $4xy$ の最大値 $2ab$ を求める)

- **2. 不等式の証明への応用**
  - Example 7.5-4 (相加・相乗平均の不等式（AM-GM inequality）のラグランジュ法による証明：$x_1 + \dots + x_n = S$ の下で $x_1\cdots x_n$ の最大値が $(S/n)^n$ であることを求め、等号条件が全変数が等しいことを確認する)
  - Remark (ラグランジュ法で得られるのは極値の候補であり、最大・最小であることには、コンパクト性（有界閉集合上の連続関数）などによる別の議論が必要である。Example 7.5-4 では、制約集合の境界で積が $0$ になることから最大値の存在が分かる)

---

## Chapter 8: 陰関数定理
**テーマ:** 陰関数の存在と微分可能性

### §8.1 1変数版の陰関数定理
**内容:** 方程式から局所的に関数を定める条件と導関数の公式

- **1. 陰関数定理（1変数版）**
  - Theorem 8.1-1 (陰関数定理・1変数版（Implicit function theorem）：$F$ が $C^1$ 級で $F(a,b) = 0$、$F_y(a,b) \neq 0$ ならば、$a$ の近傍 $I$ と $C^1$ 級関数 $y = \phi(x)$ が存在し、$\phi(a) = b$、$F(x,\phi(x)) = 0$（$x \in I$）で、$(a,b)$ の近傍ではこれが唯一の解となる)
  - Proof ($F_y(a,b) > 0$ としてよい。$F_y$ の連続性から $y$ 方向に単調増加な範囲を取り、中間値の定理で各 $x$ について $F(x,y) = 0$ の解が一意に存在することを示す；$\phi$ の微分可能性は平均値定理による $F$ の増分評価から得る)
  - Example 8.1-1 (円 $x^2 + y^2 = 1$ の $(0,1)$ の近くでの陰関数：$F_y = 2y = 2 \neq 0$ であり、$y = \sqrt{1-x^2}$ が陰関数となる)
  - Example 8.1-2 (定理の条件が破れる点：円の $(1,0)$ では $F_y = 0$ となり、$y$ を $x$ の関数として表せない（$x = 1$ の近くで $x$ に対して $y$ が2つある）；しかし $F_x \neq 0$ であるため $x$ を $y$ の関数として表せる)
  - Example 8.1-3 (陰関数の存在が自明でない例：$x + y + \sin(xy) = 0$ は $(0,0)$ で $F_y = 1 + x\cos(xy) = 1 \neq 0$ をみたすので、$y$ が $x$ の関数として局所的に定まるが、初等関数で表すことはできない)

- **2. 陰関数の導関数**
  - Proposition 8.1-1 (陰関数の微分公式：$\phi'(x) = -F_x(x,\phi(x))/F_y(x,\phi(x))$)
  - Proof ($F(x,\phi(x)) = 0$ の両辺を連鎖律（Theorem 5.1-1）で微分する)
  - Example 8.1-4 (陰関数の微分の計算：$x^3 + y^3 = 6xy$ の $(3,3)$ での傾き $-F_x/F_y = -(3x^2 - 6y)/(3y^2 - 6x) = -1$ の計算)
  - Remark (陰関数定理は局所的な主張であり、定義域を広げて大域的に $y$ を $x$ の関数として表すことは一般にできない。条件 $F_y \neq 0$ は十分条件であって必要条件ではない)

### §8.2 多変数版の陰関数定理
**内容:** ヤコビ行列式を用いた多変数関数の陰関数の存在条件

- **1. 陰関数定理（多変数版）**
  - Theorem 8.2-1 (陰関数定理・多変数版（Implicit function theorem for several variables）：$\boldsymbol F: \mathbb{R}^n \times \mathbb{R}^m \to \mathbb{R}^m$ が $C^1$ 級で $\boldsymbol F(\boldsymbol a, \boldsymbol b) = \boldsymbol 0$、$\boldsymbol y$ に関するヤコビ行列 $\partial\boldsymbol F/\partial\boldsymbol y(\boldsymbol a,\boldsymbol b)$ が正則ならば、$\boldsymbol{a}$ の近傍で $C^1$ 級写像 $\boldsymbol y = \boldsymbol\phi(\boldsymbol x)$ が一意に存在して $\boldsymbol F(\boldsymbol x, \boldsymbol\phi(\boldsymbol x)) = \boldsymbol 0$)
  - Proof (写像 $\boldsymbol G(\boldsymbol x, \boldsymbol y) = (\boldsymbol x, \boldsymbol F(\boldsymbol x,\boldsymbol y))$ に逆写像定理（Theorem 9.2-1）を適用する。$J_{\boldsymbol G}$ が正則であることを確認して局所的な逆写像を得て、その第2成分から $\boldsymbol\phi$ を読み取る)
  - Example 8.2-1 (連立方程式の例：$x^2 + y^2 + z^2 = 1$、$x + y + z = 0$ から $(y,z)$ を $x$ の関数として局所的に解けるかを、$\partial(F_1,F_2)/\partial(y,z)$ の行列式 $2(y - z)$ で調べる)
  - Example 8.2-2 (行列式が $0$ になる点での破れ：Example 8.2-1 で $y = z$ となる点で、$x$ を与えても $(y,z)$ が一意に定まらず（2つの解がつながる）、定理の条件が本質的であることを確認する)

- **2. ヤコビ行列式の非零条件の意味**
  - Remark (1次近似で連立方程式を解くと、$\partial\boldsymbol F/\partial\boldsymbol y$ が正則であることが $\boldsymbol y$ について解ける条件になる。これは非線形の問題を局所的に線形代数に帰着させる発想である（2-1 Chapter 3 の線形写像）)
  - Example 8.2-3 (線形の場合：$\boldsymbol F(\boldsymbol x,\boldsymbol y) = A\boldsymbol x + B\boldsymbol y$ では $B$ が正則であることと $\boldsymbol y = -B^{-1}A\boldsymbol x$ と解けることが同値であることの確認)

### §8.3 陰関数の微分の計算
**内容:** 連鎖律を用いた偏導関数の計算例

- **1. 偏導関数の計算**
  - Proposition 8.3-1 (陰関数の偏微分の計算公式：$F(x_1,\dots,x_n,y) = 0$ から $y = \phi(\boldsymbol x)$ が定まるとき $\partial\phi/\partial x_i = -F_{x_i}/F_y$。連立の場合は $J_{\boldsymbol\phi} = -(\partial\boldsymbol F/\partial\boldsymbol y)^{-1}\,\partial\boldsymbol F/\partial\boldsymbol x$)
  - Proof ($F(\boldsymbol x,\phi(\boldsymbol x)) = 0$ の両辺を $x_i$ で偏微分し連鎖律を使う；連立の場合は Proposition 5.2-1 の行列形式を $J_{\boldsymbol F\circ(\mathrm{id},\boldsymbol\phi)} = O$ に適用して整理する)
  - Example 8.3-1 ($x^2 + y^2 + z^2 - 3xyz = 0$ の $(1,1,1)$ での $z_x$、$z_y$：$z_x = -(2x - 3yz)/(2z - 3xy) = -1$ を計算し、$z_y = -1$ も同様に得る)
  - Example 8.3-2 (2階の偏微分：$x^2 + y^2 + z^2 = 1$ から定まる $z = \sqrt{1-x^2-y^2}$ の $z_{xx}$ を陰関数の公式から計算し、直接微分した結果と一致することを確認する)
  - Remark (公式を暗記するよりも、両辺を直接偏微分して連鎖律に注意しながら目的の導関数について解く方が間違いが少ない)

### §8.4 曲線・曲面の接線・法線への応用
**内容:** 接線ベクトルや法線ベクトルの求め方

- **1. 曲線の接線**
  - Proposition 8.4-1 (陰関数表示された曲線の接線（Tangent line to an implicit curve）：$F(x,y) = 0$ 上の点 $(a,b)$ で $\nabla F(a,b) \neq \boldsymbol 0$ ならば、接線の方程式は $F_x(a,b)(x-a) + F_y(a,b)(y-b) = 0$、法線ベクトルは $\nabla F(a,b)$)
  - Proof (陰関数定理により曲線を $y = \phi(x)$ または $x = \psi(y)$ と局所的に表し、Proposition 8.1-1 の傾きから接線を書く)
  - Example 8.4-1 (楕円 $x^2/4 + y^2 = 1$ の $(\sqrt 2, 1/\sqrt 2)$ での接線：$\nabla F = (x/2, 2y)$ が $(\sqrt 2, 1/\sqrt 2)$ で $(\sqrt 2/2, \sqrt 2)$ となることから、接線 $\frac{\sqrt 2}{2}(x-\sqrt 2) + \sqrt 2\,(y - 1/\sqrt 2) = 0$、すなわち $x + 2y = 2\sqrt 2$ を得る)
  - Example 8.4-2 (特異点での挙動：$y^2 = x^3$（尖点）の原点では $\nabla F = \boldsymbol 0$ となり、接線を一意に定められない)

- **2. 曲面の法線と接平面**
  - Proposition 8.4-2 (陰関数表示された曲面の接平面と法線（Tangent plane to an implicit surface）：$F(x,y,z) = 0$ 上の点 $P$ で $\nabla F(P) \neq \boldsymbol 0$ ならば、接平面は $\nabla F(P) \cdot (\boldsymbol x - P) = 0$、法線は $P + t\nabla F(P)$)
  - Proof (曲面上の任意の曲線 $\boldsymbol r(t)$ について $F(\boldsymbol r(t)) = 0$ を微分して $\nabla F \cdot \boldsymbol r' = 0$ を得る。すなわち $\nabla F$ は曲面上のすべての接ベクトルに直交する)
  - Example 8.4-3 (球面 $x^2 + y^2 + z^2 = 14$ の $P(1,2,3)$ での接平面 $x + 2y + 3z = 14$ と法線 $(1,2,3) + t(1,2,3)$)
  - Example 8.4-4 (2曲面の交線の接線方向：$x^2 + y^2 + z^2 = 6$ と $x + y + z = 0$ の交円上の点 $(1,-2,1)$ で、2つの法線ベクトル $(2,-4,2)$ と $(1,1,1)$ の外積 $(-6,0,6)$ が交線の接ベクトルになることを確認する)
  - Remark (勾配が等位面に直交するという性質は、グラフ $z = f(x,y)$ の接平面の公式を $F = z - f(x,y)$ として含む。微分幾何（3-14）の曲面論の出発点である)

---

## Chapter 9: 逆写像定理
**テーマ:** 局所的な逆関数の存在

### §9.1 ヤコビアンと局所可逆性
**内容:** ヤコビ行列式による局所的な可逆性の直感的理解、線形写像の体積拡大率

- **1. 線形写像による体積の拡大率**
  - Lemma 9.1-1 (線形写像による平行体の体積比（Volume scaling by linear maps）：$A$ を $n$ 次正方行列とするとき、$\mathbb{R}^n$ の可測集合 $E$ の像 $A(E)$ の体積は $|\det A|\,\mathrm{vol}(E)$)
  - Proof (行列を初等行列の積に分解し、各初等行列（座標の入れ替え、一つの座標の定数倍、ある座標への他の座標の加算）について体積比が $1$、$|c|$、$1$ となることを直接の積分計算で確認する。行列式の積性（2-1）により一般の場合を得る)
  - Example 9.1-1 (平行四辺形の面積：$A = \begin{pmatrix}2&1\\0&3\end{pmatrix}$ による単位正方形の像の面積が $|\det A| = 6$ であることの確認)

- **2. ヤコビアンと可逆性**
  - Remark ($\boldsymbol f$ の $\boldsymbol a$ の近くでの振る舞いはヤコビ行列 $J_{\boldsymbol f}(\boldsymbol a)$ で近似される。ヤコビ行列式が $0$ でなければ、局所的に空間を「つぶさない」ので可逆になると期待できる。1変数の $f'(a) \neq 0$ ならば局所的に単調という事実に対応する)
  - Example 9.1-2 ($\boldsymbol f(x,y) = (x^2 - y^2, 2xy)$ のヤコビアン $4(x^2+y^2)$：原点以外で $\neq 0$ であり、原点の近くで可逆でない（原点で $2$ 対 $1$ になる）ことを複素数の平方 $z \mapsto z^2$ と対応づけて確認する)
  - Example 9.1-3 (ヤコビアンが $0$ でない場合でも大域的に単射とは限らない例：$\boldsymbol f(r,\theta) = (r\cos\theta, r\sin\theta)$ は $r > 0$ でヤコビアン $r \neq 0$ だが、$\theta$ を $2\pi$ ずらすと同じ点に写るため大域的には単射でない)

### §9.2 逆写像定理の証明の概略
**内容:** 縮小写像の原理を用いた証明の構成

- **1. 縮小写像の原理**
  - Theorem 9.2-1 (縮小写像の原理（バナッハの不動点定理, Banach fixed-point theorem）：完備距離空間（ここでは $\mathbb{R}^n$ の閉集合）の閉集合 $X$ 上の写像 $T$ が $\|T(x) - T(y)\| \le k\|x-y\|$（$k < 1$）をみたすならば、$T$ はただ1つの不動点をもつ)
  - Proof (任意の初期点から $x_{n+1} = T(x_n)$ を作ると、等比級数の評価で $\{x_n\}$ がコーシー列になる。極限が不動点であることと一意性を、$k < 1$ から示す)
  - Example 9.2-1 ($x = \cos x$ の解の存在：$T(x) = \cos x$ は $[0,1]$ から $[0,1]$ への写像で $|T'(x)| \le \sin 1 < 1$ であるため縮小写像であり、反復で解 $0.7390\cdots$ に収束することを数値的に確認する)

- **2. 逆写像定理**
  - Theorem 9.2-2 (逆写像定理（Inverse function theorem）：$\boldsymbol f: D \to \mathbb{R}^n$ が $C^1$ 級で $J_{\boldsymbol f}(\boldsymbol a)$ が正則ならば、$\boldsymbol a$ の近傍 $U$ と $\boldsymbol f(\boldsymbol a)$ の近傍 $V$ が存在して、$\boldsymbol f: U \to V$ は全単射で逆写像も $C^1$ 級であり、$J_{\boldsymbol f^{-1}}(\boldsymbol f(\boldsymbol x)) = J_{\boldsymbol f}(\boldsymbol x)^{-1}$)
  - Proof (一般性を失わず $\boldsymbol a = \boldsymbol 0$、$J_{\boldsymbol f}(\boldsymbol 0) = I$ とする。$\boldsymbol y$ を固定して $T_{\boldsymbol y}(\boldsymbol x) = \boldsymbol x - (\boldsymbol f(\boldsymbol x) - \boldsymbol y)$ とおくと、$J_T = I - J_{\boldsymbol f}$ が小さいので縮小写像であり、Theorem 9.2-1 から $\boldsymbol f(\boldsymbol x) = \boldsymbol y$ の解が一意に存在する。逆写像の微分可能性は定義式の評価から、連続微分可能性は $J_{\boldsymbol f}^{-1}$ の連続性から得る)
  - Example 9.2-2 (極座標変換の逆写像：$\boldsymbol f(r,\theta) = (r\cos\theta,r\sin\theta)$ は $r > 0$ でヤコビアン $r \neq 0$ なので、逆写像定理から局所的な逆写像 $(r,\theta) = (\sqrt{x^2+y^2}, \arctan(y/x))$ が $C^1$ 級で存在する；逆行列 $J^{-1}$ が $J_{\boldsymbol f^{-1}}$ に一致することの確認)
  - Example 9.2-3 ($\boldsymbol f(x,y) = (e^x\cos y, e^x\sin y)$ の逆写像：ヤコビアン $e^{2x} > 0$ により局所可逆であり、$(x,y) \mapsto (\ln\sqrt{u^2+v^2}, \arg(u+iv))$ が局所的な逆写像であること。大域的には $y$ の $2\pi$ 周期性のため単射でないことの確認)
  - Remark (定理は局所的な主張であり、大域的な単射性は保証しない。連続的微分可能性の仮定がないと、逆写像の連続性などが成り立たない。$C^k$ 級に対しては逆写像も $C^k$ 級)

### §9.3 陰関数定理との関係
**内容:** 逆写像定理から陰関数定理を導くアプローチ

- **1. 同値性**
  - Proposition 9.3-1 (逆写像定理と陰関数定理の関係：逆写像定理（Theorem 9.2-2）から陰関数定理（Theorem 8.2-1）が導かれ、逆に陰関数定理から逆写像定理が導かれる)
  - Proof (逆写像定理 ⇒ 陰関数定理：$\boldsymbol G(\boldsymbol x,\boldsymbol y) = (\boldsymbol x, \boldsymbol F(\boldsymbol x,\boldsymbol y))$ を考える。陰関数定理 ⇒ 逆写像定理：$\boldsymbol F(\boldsymbol x,\boldsymbol y) = \boldsymbol f(\boldsymbol x) - \boldsymbol y$ とおき、$\boldsymbol F = \boldsymbol 0$ を $\boldsymbol x$ について解く)
  - Example 9.3-1 (1変数の例：$f(x) = x^3 + x$ の逆関数を、$F(x,y) = x^3 + x - y = 0$ に陰関数定理を適用して得る。$F_x = 3x^2 + 1 > 0$ から全域で局所的な逆関数が存在することと、導関数 $(f^{-1})'(y) = 1/(3x^2+1)$ を確認する)
  - Example 9.3-2 (逆写像定理から陰関数定理を導く具体例：$x^2 + y^2 = 1$ の $(0,1)$ の近傍で $\boldsymbol G(x,y) = (x, x^2+y^2-1)$ を考え、ヤコビアン $2y = 2 \neq 0$ により局所逆写像を得て、$\phi(x) = \sqrt{1-x^2}$ を読み取る)
  - Remark (2つの定理は同じ内容の別の表現であり、どちらを出発点にしても他方が導かれる。多様体論（3-14）では、この定理が部分多様体の局所的な表示の基礎になる)

### §9.4 座標変換への応用
**内容:** 局所座標変換と面積素・体積素の変換

- **1. 座標変換とヤコビアン**
  - Proposition 9.4-1 (座標変換における面積素・体積素の変換則（Change of area and volume elements）：$\boldsymbol f: U \to V$ が $C^1$ 級の全単射でヤコビアンが $0$ にならないとき、$\boldsymbol u$ の周りの微小な立方体 $Q$ の像の体積は $\mathrm{vol}(\boldsymbol f(Q)) \approx |\det J_{\boldsymbol f}(\boldsymbol u)|\,\mathrm{vol}(Q)$ と近似される)
  - Proof (Lemma 9.1-1 と、$\boldsymbol f(\boldsymbol u + \boldsymbol h) = \boldsymbol f(\boldsymbol u) + J_{\boldsymbol f}(\boldsymbol u)\boldsymbol h + o(\|\boldsymbol h\|)$ から、像が平行体 $J_{\boldsymbol f}(Q)$ に近いことを示す。厳密な誤差評価は Theorem 10.4-1 の証明で扱う)
  - Example 9.4-1 (一次変換の場合：$\boldsymbol f(\boldsymbol u) = A\boldsymbol u$ では近似でなく等式 $\mathrm{vol}(\boldsymbol f(Q)) = |\det A|\mathrm{vol}(Q)$ が成り立つことの確認)

- **2. 代表的な座標系のヤコビアン**
  - Example 9.4-2 (極座標のヤコビアン：$dx\,dy = r\,dr\,d\theta$ の導出。$\boldsymbol f(r,\theta)$ の像の微小面積が、$r\,\Delta r\,\Delta\theta$ にほぼ等しいことの計算)
  - Example 9.4-3 (球座標のヤコビアン：$x = r\sin\phi\cos\theta$、$y = r\sin\phi\sin\theta$、$z = r\cos\phi$ について $\det J = r^2\sin\phi$ の計算と $dV = r^2\sin\phi\,dr\,d\phi\,d\theta$ の導出)
  - Example 9.4-4 (斜交座標の例：$u = x + y$、$v = x - y$ の逆変換 $x = (u+v)/2$、$y = (u-v)/2$ のヤコビアン $-1/2$ から $dx\,dy = (1/2)du\,dv$ を得て、領域 $|u| + |v| \le 2$ の面積が $4$ であることを計算する)
  - Remark (面積素・体積素の変換則は、重積分の変数変換公式（Theorem 10.4-1）の核心であり、微分形式（3-14）の言葉では $dx^1\wedge\dots\wedge dx^n$ の変換則として定式化される)

---

## Chapter 10: 重積分
**テーマ:** 二重積分、三重積分、累次積分、変数変換

### §10.1 二重積分の定義
**内容:** リーマン和による定義と一般領域上の積分

- **1. リーマン和による定義**
  - Definition 10.1-1 (二重リーマン積分（Double Riemann integral）：長方形 $R = [a,b]\times[c,d]$ の分割 $\Delta$ に対するリーマン和 $\sum f(\xi_{ij},\eta_{ij})\Delta A_{ij}$ が、$|\Delta| \to 0$ で代表点の取り方によらず同じ値 $I$ に収束するとき、$f$ は $R$ 上可積分であるといい、$I = \iint_R f\,dA$ と書く)
  - Example 10.1-1 (定数関数と簡単な関数の積分：$f = 1$ の $[0,1]^2$ 上の積分が $1$、$f = x$ の積分が $1/2$ であることを、リーマン和の極限として確認する)
  - Example 10.1-2 (可積分でない関数の例：$[0,1]^2$ 上のディリクレ型の関数（有理点で $1$、それ以外で $0$）では、代表点の選び方でリーマン和が $0$ と $1$ の両方になりうることの確認)

- **2. 可積分性の条件**
  - Theorem 10.1-1 (連続関数の可積分性（Integrability of continuous functions）：有界閉長方形 $R$ 上の連続関数は可積分である)
  - Proof ($R$ 上で $f$ は一様連続であるので、分割を細かくすると各小長方形での最大値と最小値の差を一様に小さくできる。上積分と下積分の差が $0$ になり、リーマン和が挟まれて収束する)
  - Example 10.1-3 ($f(x,y) = xy$ の $[0,1]^2$ 上のリーマン和：等分割で $\sum(i/n)(j/n)/n^2 = \frac{(n+1)^2}{4n^2} \to 1/4$ を計算し、可積分性を確認する)
  - Remark (可積分性は、有界で不連続点の集合が面積 $0$ であることと同値である（ルベーグの判定条件、詳細は 2-3 と 3-3 で扱う）)

- **3. 一般領域上の積分**
  - Definition 10.1-2 (一般領域上の二重積分（Integral over a general domain）：有界領域 $D$ を含む長方形 $R$ に対し、$D$ の外では $0$ とした拡張 $\tilde f$ が $R$ 上可積分であるとき $\iint_D f\,dA = \iint_R\tilde f\,dA$ と定義する。面積確定集合 $D$ については、$\partial D$ の面積が $0$)
  - Example 10.1-4 (円板上の積分：$D = \{x^2+y^2\le1\}$ 上で $f = 1$ の積分が面積 $\pi$ に等しいことを、拡張 $\tilde f = 1_D$ のリーマン和（格子点の数え上げの極限）として確認する)
  - Remark (面積確定でない領域（境界が面積をもつ集合）では積分が定義できないことがあり、この困難は 3-3 測度論のルベーグ積分で解消される)

### §10.2 累次積分とフビニの定理
**内容:** 積分順序の交換とフビニの定理の条件

- **1. フビニの定理**
  - Theorem 10.2-1 (フビニの定理（長方形上の連続関数, Fubini's theorem）：$f$ が $R = [a,b]\times[c,d]$ 上で連続ならば、$\iint_R f\,dA = \int_a^b\!\left(\int_c^d f\,dy\right)dx = \int_c^d\!\left(\int_a^b f\,dx\right)dy$)
  - Proof ($F(x) = \int_c^d f(x,y)dy$ が連続であることを一様連続性から示す。分割 $\Delta$ に対し $m_{ij} \le f \le M_{ij}$ として $\sum m_{ij}\Delta A_{ij} \le \int_a^b F\,dx \le \sum M_{ij}\Delta A_{ij}$ を示し、$|\Delta| \to 0$ とする。もう一方も同様)
  - Example 10.2-1 ($\iint_{[0,1]\times[0,2]}(x + y^2)\,dA$ を両方の順序で累次積分し、ともに $1/2\cdot 2 + 8/3 = 11/3$ となることの確認)
  - Example 10.2-2 (積分順序で計算の難しさが変わる例：$\int_0^1\!\!\int_0^1 ye^{xy}\,dx\,dy$ は $x$ を先に積分すると $\int_0^1(e^y - 1)\,dy = e - 2$ と簡単に計算できるが、$y$ を先に積分すると部分積分が必要になる)

- **2. 一般領域における積分順序の交換**
  - Proposition 10.2-1 (縦線領域・横線領域での累次積分（Iterated integral over elementary regions）：$D = \{a\le x\le b,\ g_1(x)\le y\le g_2(x)\}$ ($g_i$ 連続) ならば $\iint_D f\,dA = \int_a^b\int_{g_1(x)}^{g_2(x)}f\,dy\,dx$。横線領域でも同様)
  - Proof (Definition 10.1-2 の拡張 $\tilde f$ を長方形上で Theorem 10.2-1 の累次積分で計算する。内側の積分では $\tilde f$ は $y\in[g_1(x),g_2(x)]$ でのみ $f$ に等しく、外側では $g_i$ の連続性から可積分性が保たれる)
  - Example 10.2-3 (三角形領域の積分と順序の交換：$\iint_D xy\,dA$、$D = \{0 \le y \le x\le 1\}$ を縦線領域として $\int_0^1\int_0^x xy\,dy\,dx = 1/8$ と計算し、横線領域として $\int_0^1\int_y^1xy\,dx\,dy$ で同じ値を得る)
  - Example 10.2-4 (順序交換による計算：$\int_0^1\int_x^1 e^{y^2}\,dy\,dx$ は内側が初等関数で積分できないが、領域 $0 \le x \le y \le 1$ として順序を交換すると $\int_0^1 y e^{y^2}\,dy = (e-1)/2$ と計算できる)
  - Remark (計算の簡便さに応じた積分順序の選び方：被積分関数の形と領域の形を見て、内側が初等関数で積分できる順序を選ぶ。より一般の関数に対するフビニの定理（絶対可積分）は 3-3 測度論で扱う)

### §10.3 極座標への変換
**内容:** 極座標変換のヤコビアンとガウス積分などの応用

- **1. 極座標変換の公式**
  - Theorem 10.3-1 (二重積分の極座標変換（Change to polar coordinates）：領域 $D$ が極座標で $E = \{(r,\theta): \alpha\le\theta\le\beta,\ r_1(\theta)\le r\le r_2(\theta)\}$ と表されるとき、連続関数 $f$ に対し $\iint_D f(x,y)\,dx\,dy = \iint_E f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta$)
  - Proof (極座標長方形 $[r_i, r_i+\Delta r]\times[\theta_j,\theta_j+\Delta\theta]$ の像の面積が $(r_i + \Delta r/2)\Delta r\Delta\theta$ であることを直接計算し、$f$ の連続性により極座標リーマン和が $\iint_D f\,dA$ に収束することを示す。一般の $D$ は極座標長方形の和で内側と外側から近似する)
  - Example 10.3-1 (円板の面積と原点を含む領域の積分：$\iint_{x^2+y^2\le a^2}(x^2+y^2)\,dx\,dy = \int_0^{2\pi}\!\!\int_0^ar^3\,dr\,d\theta = \pi a^4/2$)
  - Example 10.3-2 (扇形領域・半円領域の積分：$D = \{x^2 + y^2 \le 1,\ y \ge 0\}$ で $\iint y\,dA = \int_0^\pi\!\!\int_0^1 r^2\sin\theta\,dr\,d\theta = 2/3$ の計算)

- **2. ガウス積分**
  - Theorem 10.3-2 (ガウス積分（Gaussian integral）：$\displaystyle\int_{-\infty}^{\infty}e^{-x^2}\,dx = \sqrt\pi$)
  - Proof ($I = \int_0^R e^{-x^2}dx$ について、正方形 $[0,R]^2$ 上の $e^{-(x^2+y^2)}$ の積分が $I^2$ であり、これを四半円板 $r \le R$ と $r \le \sqrt 2R$ の積分ではさみ、極座標変換で $\frac{\pi}{4}(1 - e^{-R^2})$ と $\frac{\pi}{4}(1 - e^{-2R^2})$ を得て、$R \to \infty$ とする。広義積分の収束は Definition 10.5-1 以降で扱うが、ここでは被積分関数が非負であることから極限が存在する)
  - Example 10.3-3 (ガウス積分の応用：$\int_{-\infty}^\infty e^{-ax^2}dx = \sqrt{\pi/a}$ と、標準正規分布の密度 $\frac{1}{\sqrt{2\pi}}e^{-x^2/2}$ の積分が $1$ であることの確認)
  - Remark (ガウス積分はフーリエ変換（3-4）や確率論（3-7）で基本的な役割を果たす。$e^{-x^2}$ の不定積分は初等関数で表せないが、定積分の値は極座標変換による次元上げで求められる)

### §10.4 三重積分と一般的な変数変換
**内容:** 円柱座標・球座標への変換と一般のヤコビアン

- **1. 三重積分の一般変数変換公式**
  - Theorem 10.4-1 (一般の変数変換公式（Change of variables formula）：$\boldsymbol f: E\to D$ が境界を除いて $C^1$ 級の全単射で $\det J_{\boldsymbol f}\neq0$ のとき、連続関数 $g$ に対し $\iint\!\!\int_D g\,dV = \iint\!\!\int_E g(\boldsymbol f(\boldsymbol u))\,|\det J_{\boldsymbol f}(\boldsymbol u)|\,d\boldsymbol u$)
  - Proof (小立方体 $Q$ の像の体積を、$|\det J_{\boldsymbol f}(\boldsymbol u_0)|\,\mathrm{vol}(Q)$ で上下から $(1\pm\varepsilon)$ 倍の誤差で評価する補題（Lemma 9.1-1 と平均値の不等式による）と、$g$ の連続性によるリーマン和の収束から等式を示す)
  - Example 10.4-1 (一次変換による変数変換：$D$ を $|x| + |y| \le 1$ とし、$u = x + y$、$v = x - y$ により $\iint_D(x^2 - y^2)\,dA$ を $\frac12\iint_{[-1,1]^2}uv\,du\,dv = 0$ と計算する)
  - Example 10.4-2 (楕円領域上の積分：$x = au$、$y = bv$ により $\iint_{x^2/a^2+y^2/b^2\le1}dx\,dy$ が $ab\iint_{u^2+v^2\le1}du\,dv = \pi ab$ となることの確認)
  - Remark (変数変換公式の厳密な証明は、ルベーグ積分の枠組みでより一般に行える（3-3 測度論 §5.5）。この節の証明は連続関数と $C^1$ 級の微分同相に対するものである)

- **2. 円柱座標・球座標**
  - Proposition 10.4-1 (円柱座標・球座標の積分公式（Cylindrical and spherical coordinates）：円柱座標 $dV = r\,dr\,d\theta\,dz$、球座標 $dV = r^2\sin\phi\,dr\,d\phi\,d\theta$)
  - Proof (Theorem 10.4-1 を適用し、ヤコビ行列式を計算する。球座標では $3\times3$ 行列式を第1列について余因子展開して $r^2\sin\phi$ を得る)
  - Example 10.4-3 (球の体積：$\iiint_{x^2+y^2+z^2\le R^2}dV = \int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^Rr^2\sin\phi\,dr\,d\phi\,d\theta = \frac43\pi R^3$)
  - Example 10.4-4 (円柱座標を用いる積分：放物面 $z = x^2+y^2$ と平面 $z = 4$ で囲まれた領域の体積 $\int_0^{2\pi}\!\!\int_0^2(4-r^2)r\,dr\,d\theta = 8\pi$ の計算)
  - Example 10.4-5 (球殻上の積分：$\iiint_{1\le r\le2}\dfrac{1}{x^2+y^2+z^2}\,dV = 4\pi\int_1^2dr = 4\pi$ の計算)

### §10.5 広義重積分と収束条件
**内容:** 非有界領域・無界関数上の広義重積分の評価

- **1. 広義重積分の定義**
  - Definition 10.5-1 (非有界領域上の広義重積分（Improper multiple integral over unbounded domains）：$D$ に近づく有界領域の増大列 $D_n$ に対する積分の極限が、列の取り方によらず存在するとき広義重積分が収束するという。非負の関数では列の取り方によらない)
  - Example 10.5-1 ($\iint_{\mathbb{R}^2}e^{-(x^2+y^2)}dx\,dy = \pi$：円板の増大列で $\pi(1-e^{-n^2}) \to \pi$ を計算し、正方形の増大列でも同じ値になることを Theorem 10.3-2 から確認する)
  - Definition 10.5-2 (無界関数の広義重積分（Improper integral of unbounded functions）：特異点 $P$ の周りを除いた $D_\varepsilon = D\setminus B_\varepsilon(P)$ での積分の $\varepsilon\to0$ の極限)
  - Example 10.5-2 (特異点をもつ積分：$\iint_{x^2+y^2\le1}\dfrac{dx\,dy}{(x^2+y^2)^{\alpha/2}}$ は $\alpha < 2$ で $2\pi/(2-\alpha)$ に収束し、$\alpha\ge2$ で発散することの極座標による確認)

- **2. 収束判定法**
  - Proposition 10.5-1 (比較判定法（Comparison test）：$D$ 上で $0\le f\le g$ のとき、$\iint g$ が収束すれば $\iint f$ も収束し、$\iint f$ が発散すれば $\iint g$ も発散する)
  - Proof (非負の関数の積分は増大列に対して単調増加であり、有界なら収束する。$\iint_{D_n}f \le \iint_{D_n}g$ から従う)
  - Example 10.5-3 ($\iint_{\mathbb{R}^2}\dfrac{dx\,dy}{(1+x^2+y^2)^2}$ の収束：極座標で $2\pi\int_0^\infty r/(1+r^2)^2\,dr = \pi$ と直接計算できる。比較判定法を使う場合は、$1/(1+r^2)^2 \le 1/r^4$ ($r \ge 1$) により $r \ge 1$ の部分の収束を確認する)
  - Example 10.5-4 (発散する例：$\iint_{r\ge1}\dfrac{dx\,dy}{x^2+y^2}$ が $2\pi\int_1^\infty dr/r = \infty$ により発散することの確認)

- **3. ガンマ関数・ベータ関数への応用**
  - Definition 10.5-3 (ガンマ関数・ベータ関数（Gamma function, Beta function）：$\Gamma(s) = \int_0^\infty t^{s-1}e^{-t}dt$ ($s>0$)、$B(p,q) = \int_0^1t^{p-1}(1-t)^{q-1}dt$ ($p,q>0$))
  - Example 10.5-5 (ガンマ関数の値：$\Gamma(1) = 1$、部分積分による $\Gamma(s+1) = s\Gamma(s)$ から $\Gamma(n) = (n-1)!$、$\Gamma(1/2) = \sqrt\pi$（ガウス積分で $t = x^2$ とおく）)
  - Theorem 10.5-1 (ベータ関数とガンマ関数の関係：$B(p,q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$)
  - Proof ($\Gamma(p)\Gamma(q) = \iint_{(0,\infty)^2}x^{p-1}y^{q-1}e^{-(x+y)}dx\,dy$ に変数変換 $x = uv$、$y = u(1-v)$（ヤコビアン $u$）を適用して $\Gamma(p+q)B(p,q)$ を得る。変数変換と累次積分の交換は非負関数であることから正当化される)
  - Example 10.5-6 ($B(1/2,1/2) = \pi$ と $\int_0^{\pi/2}\sin^{2m-1}\theta\cos^{2n-1}\theta\,d\theta = \frac12B(m,n)$ の確認、およびウォリス積分への応用)
  - Remark (ガンマ関数は階乗の実数・複素数への拡張であり、複素解析（3-2）や確率論（3-7）で再び現れる)

---

## Chapter 11: 曲線と曲面
**テーマ:** パラメータ表示、弧長、接線、法線の厳密な定義

### §11.1 パラメータ曲線と正則性
**内容:** 正則曲線の定義と弧長パラメータ

- **1. パラメータ曲線の定義**
  - Definition 11.1-1 (パラメータ曲線（Parametrized curve）：区間 $I \subset \mathbb{R}$ から $\mathbb{R}^n$ への連続写像 $\boldsymbol r(t)$。像を曲線、$\boldsymbol r'(t)$ を速度ベクトルという)
  - Example 11.1-1 (円・楕円・螺旋のパラメータ表示：$\boldsymbol r(t) = (\cos t, \sin t)$、$(a\cos t, b\sin t)$、$(\cos t, \sin t, t)$ と、速度ベクトル $(-\sin t, \cos t)$ などの計算)
  - Example 11.1-2 (同じ曲線の異なるパラメータ表示：$(\cos t, \sin t)$ と $(\cos 2t, \sin 2t)$ は同じ円を表すが、速度ベクトルの大きさが $1$ と $2$ で異なる。2つ目は $0 \le t \le \pi$ で1周する)

- **2. 正則曲線**
  - Definition 11.1-2 (正則曲線（Regular curve）：$C^1$ 級のパラメータ曲線で、すべての $t$ で $\boldsymbol r'(t) \neq \boldsymbol 0$ となるもの)
  - Example 11.1-3 (正則でない曲線：$\boldsymbol r(t) = (t^2, t^3)$ は $t = 0$ で $\boldsymbol r' = \boldsymbol 0$ となり、尖点（cusp）をもつ。$\boldsymbol r(t) = (t^3, t^3)$ は直線を表すがパラメータ表示としては $t = 0$ で正則でない)
  - Remark (正則性の幾何学的意味：速度ベクトルは曲線上の点における接ベクトルであり、正則性は接線が一意に定まることを保証する。$\boldsymbol r' = \boldsymbol 0$ の点では曲線が止まったり向きを変えたりして、接線が定まらないことがある)

- **3. 弧長パラメータ**
  - Definition 11.1-3 (弧長パラメータ（Arc-length parameter）：$s(t) = \int_a^t\|\boldsymbol r'(\tau)\|\,d\tau$。$s$ を新しいパラメータにしたとき $\|d\boldsymbol r/ds\| = 1$ となる)
  - Example 11.1-4 (円の弧長パラメータ表示：$\boldsymbol r(t) = (R\cos t, R\sin t)$ では $s = Rt$ であり、$\boldsymbol r(s) = (R\cos(s/R), R\sin(s/R))$ と書き直せて $\|\boldsymbol r'(s)\| = 1$ となることの確認)
  - Proposition 11.1-1 (正則曲線は弧長パラメータで再パラメータ化できる：$s(t)$ は狭義単調増加で $C^1$ 級、逆関数 $t(s)$ も $C^1$ 級であり、$\boldsymbol r(t(s))$ は単位速度をもつ)
  - Proof ($s'(t) = \|\boldsymbol r'(t)\| > 0$ から狭義単調増加であり、逆関数の微分法則（1-2 §2.3）により $t'(s) = 1/\|\boldsymbol r'\|$。連鎖律から $\|d\boldsymbol r/ds\| = \|\boldsymbol r'\|\,|t'(s)| = 1$)
  - Remark (弧長パラメータは曲線の幾何学的性質（曲率など）を、パラメータの取り方に依存せず調べるための標準的な道具である)

### §11.2 曲線の弧長の計算
**内容:** 曲線の長さの定義と計算例

- **1. 弧長の定義**
  - Definition 11.2-1 (曲線の弧長（Arc length）：$[a,b]$ の分割 $\Delta: a = t_0 < \dots < t_N = b$ に対する折れ線の長さ $\sum\|\boldsymbol r(t_i) - \boldsymbol r(t_{i-1})\|$ の、$|\Delta| \to 0$ での極限（上限）)
  - Example 11.2-1 (折れ線近似による弧長：$\boldsymbol r(t) = (t, t)$ の $[0,1]$ では任意の分割で折れ線の長さが $\sqrt 2$ に等しく、弧長 $\sqrt 2$ が得られることの確認。円の内接多角形の周長が $2\pi$ に近づくことの観察)

- **2. 弧長の計算公式**
  - Theorem 11.2-1 (弧長の積分公式（Arc length formula）：$C^1$ 級曲線の弧長は存在し、$L = \int_a^b \|\boldsymbol r'(t)\|\,dt$ で与えられる)
  - Proof (各小区間で平均値の定理と $\boldsymbol r'$ の一様連続性を用いて、$\|\boldsymbol r(t_i) - \boldsymbol r(t_{i-1})\|$ と $\|\boldsymbol r'(t_i)\|\Delta t_i$ の差の総和が分割を細かくすると $0$ に収束することを示し、後者がリーマン和であることから積分に収束する)
  - Example 11.2-2 (円柱螺旋の弧長：$\boldsymbol r(t) = (a\cos t, a\sin t, ct)$、$0 \le t \le 2\pi$ では $\|\boldsymbol r'\| = \sqrt{a^2+c^2}$ から $L = 2\pi\sqrt{a^2+c^2}$ を計算する)
  - Example 11.2-3 (グラフの弧長：$y = f(x)$ の $[a,b]$ での弧長 $\int_a^b\sqrt{1 + f'(x)^2}\,dx$ と、$y = \cosh x$ の $[0,1]$ での弧長 $\sinh 1$ の計算)
  - Example 11.2-4 (サイクロイドの1周期分の弧長：$\boldsymbol r(t) = (t - \sin t, 1 - \cos t)$、$0 \le t \le 2\pi$ では $\|\boldsymbol r'\| = 2\sin(t/2)$ より $L = 8$ を得る)
  - Remark (楕円の周長 $\int\sqrt{a^2\sin^2 t + b^2\cos^2t}\,dt$ は初等関数では表せない楕円積分になる。弧長が初等的に計算できる曲線は限られる)

### §11.3 パラメータ曲面と面積要素
**内容:** 曲面の正則性と面積素の導出

- **1. パラメータ曲面の定義**
  - Definition 11.3-1 (パラメータ曲面（Parametrized surface）：領域 $D \subset \mathbb{R}^2$ から $\mathbb{R}^3$ への連続写像 $\boldsymbol r(u,v)$)
  - Example 11.3-1 (球面と円柱のパラメータ表示：$\boldsymbol r(\theta,\phi) = (R\sin\phi\cos\theta, R\sin\phi\sin\theta, R\cos\phi)$、$\boldsymbol r(u,v) = (\cos u, \sin u, v)$ と、グラフ $z = f(x,y)$ の表示 $\boldsymbol r(x,y) = (x,y,f(x,y))$)
  - Definition 11.3-2 (正則曲面（Regular surface）：$C^1$ 級で、すべての点で $\boldsymbol r_u \times \boldsymbol r_v \neq \boldsymbol 0$（$\boldsymbol r_u$ と $\boldsymbol r_v$ が線形独立）なもの)
  - Example 11.3-2 (球面の正則性：極 $\phi = 0, \pi$ を除いて $\boldsymbol r_\phi \times \boldsymbol r_\theta = R^2\sin\phi\,\hat{\boldsymbol r} \neq \boldsymbol 0$ であり、極では正則でないことの計算)
  - Remark (正則性の幾何学的意味：$\boldsymbol r_u$ と $\boldsymbol r_v$ が接平面を張り、外積 $\boldsymbol r_u\times\boldsymbol r_v$ が法線ベクトルを与える。$\boldsymbol r_u \times \boldsymbol r_v \neq \boldsymbol 0$ は、接平面が2次元であることを保証する)

- **2. 曲面の面積要素と曲面積**
  - Proposition 11.3-1 (ラグランジュの恒等式（Lagrange's identity）：$\|\boldsymbol a\times\boldsymbol b\|^2 = \|\boldsymbol a\|^2\|\boldsymbol b\|^2 - (\boldsymbol a\cdot\boldsymbol b)^2$)
  - Proof (成分表示で両辺を展開して比較する)
  - Example 11.3-3 (恒等式の利用：$\boldsymbol r_u = (1,0,f_x)$、$\boldsymbol r_v = (0,1,f_y)$ では $\|\boldsymbol r_u\times\boldsymbol r_v\| = \sqrt{1 + f_x^2 + f_y^2}$ を、右辺の $E = 1+f_x^2$、$G = 1+f_y^2$、$F = f_xf_y$ から $EG - F^2$ を計算して確認する)
  - Definition 11.3-3 (曲面積と面積要素（Surface area, area element）：$dS = \|\boldsymbol r_u\times\boldsymbol r_v\|\,du\,dv$。曲面積は $\iint_D\|\boldsymbol r_u\times\boldsymbol r_v\|\,du\,dv$)
  - Example 11.3-4 (球面の表面積：$\|\boldsymbol r_\phi\times\boldsymbol r_\theta\| = R^2\sin\phi$ より $\int_0^{2\pi}\!\!\int_0^\pi R^2\sin\phi\,d\phi\,d\theta = 4\pi R^2$ を計算する)
  - Example 11.3-5 (グラフの曲面積と円錐側面：$z = \sqrt{x^2+y^2}$ の $x^2+y^2 \le a^2$ 上の面積 $\sqrt 2\pi a^2$ を、$\sqrt{1+f_x^2+f_y^2} = \sqrt 2$ から計算する)
  - Remark (平行四辺形 $\boldsymbol r_u\Delta u$、$\boldsymbol r_v\Delta v$ の面積が $\|\boldsymbol r_u\times\boldsymbol r_v\|\Delta u\Delta v$ であることが面積要素の幾何学的な根拠である。この量はパラメータの取り替えに依存しない（Theorem 10.4-1 から従う）)

### §11.4 曲線の曲率とフルネ＝セレ公式
**内容:** 曲率・捩率の定義と動標構の構成

- **1. 曲率の定義**
  - Definition 11.4-1 (曲率・曲率半径（Curvature, radius of curvature）：弧長パラメータ $s$ の曲線に対し $\kappa(s) = \|\boldsymbol r''(s)\|$、$1/\kappa$ を曲率半径という)
  - Example 11.4-1 (円と直線の曲率：半径 $R$ の円では $\kappa = 1/R$、直線では $\kappa = 0$ であることの計算)
  - Proposition 11.4-1 (一般のパラメータでの曲率の公式：$\kappa = \|\boldsymbol r'\times\boldsymbol r''\|/\|\boldsymbol r'\|^3$（3次元）、平面曲線では $\kappa = |x'y'' - y'x''|/(x'^2+y'^2)^{3/2}$)
  - Proof (弧長パラメータ $s$ と $t$ の関係 $d/ds = (1/\|\boldsymbol r'\|)d/dt$ から $\boldsymbol r_{ss}$ を計算し、外積のノルムをとる)
  - Example 11.4-2 (楕円の曲率の計算：$(a\cos t, b\sin t)$ の曲率は $ab/(a^2\sin^2t + b^2\cos^2t)^{3/2}$ で、$t = 0$ のとき $a/b^2$ であることの確認)

- **2. フルネ＝セレ標構**
  - Definition 11.4-2 (フルネ＝セレ標構（Frenet–Serret frame）：弧長パラメータの曲線で $\kappa > 0$ のとき、単位接ベクトル $\boldsymbol T = \boldsymbol r'$、主法線ベクトル $\boldsymbol N = \boldsymbol T'/\kappa$、従法線ベクトル $\boldsymbol B = \boldsymbol T\times\boldsymbol N$)
  - Example 11.4-3 (円柱螺旋の標構：$\boldsymbol r(t) = (\cos t, \sin t, t)$ の弧長パラメータ化 $s = \sqrt 2 t$ に対して、$\boldsymbol T$、$\boldsymbol N$、$\boldsymbol B$ を計算し、正規直交基底になることを確認する)

- **3. フルネ＝セレ公式**
  - Definition 11.4-3 (捩率（Torsion）：$\boldsymbol B' = -\tau\boldsymbol N$ をみたす $\tau$。曲線が平面曲線から外れる度合いを表す)
  - Theorem 11.4-1 (フルネ＝セレの公式（Frenet–Serret formulas）：$\boldsymbol T' = \kappa\boldsymbol N$、$\boldsymbol N' = -\kappa\boldsymbol T + \tau\boldsymbol B$、$\boldsymbol B' = -\tau\boldsymbol N$)
  - Proof (単位ベクトルの導関数は元のベクトルに直交する（$\|\boldsymbol v\|^2 = 1$ を微分する）ことと、$\{\boldsymbol T,\boldsymbol N,\boldsymbol B\}$ が正規直交基底であることを用いて、各導関数をこの基底で展開し、係数を決定する)
  - Example 11.4-4 (円柱螺旋の曲率と捩率：$\kappa = 1/2$、$\tau = 1/2$（$\boldsymbol r = (\cos t,\sin t,t)$）をフルネ＝セレ公式から確認する)
  - Example 11.4-5 (平面曲線の捩率：平面内の曲線は $\boldsymbol B$ が定ベクトルなので $\tau = 0$。逆に $\tau \equiv 0$ ならば曲線は平面内にあることを $\boldsymbol B' = \boldsymbol 0$ から確認する)
  - Remark (曲率と捩率は、曲線を合同変換を除いて決定する（曲線論の基本定理）。詳細は微分幾何I（3-14）で扱う)

---

## Chapter 12: 曲線積分・面積分
**テーマ:** 線積分、面積分の厳密な定義

### §12.1 スカラー場の線積分
**内容:** 弧長による積分の定義と計算

- **1. 定義**
  - Definition 12.1-1 (スカラー場の線積分（Line integral of a scalar field）：曲線 $C$ を分割して $\sum f(\boldsymbol r(t_i^*))\Delta s_i$ の極限として $\int_C f\,ds$ と定義する)
  - Example 12.1-1 (針金の質量：線密度 $f(x,y) = x$ の右半円周 $x = \cos t$、$y = \sin t$（$-\pi/2\le t \le \pi/2$）に沿った線積分を、定義を折れ線近似で解釈したうえで $\int_C f\,ds = 2$ と求める)

- **2. 計算公式**
  - Proposition 12.1-1 (線積分の計算公式（Computing line integrals）：正則曲線 $\boldsymbol r(t)$ ($a \le t \le b$) に対して $\int_C f\,ds = \int_a^b f(\boldsymbol r(t))\|\boldsymbol r'(t)\|\,dt$)
  - Proof (弧長パラメータへの変換 $ds = \|\boldsymbol r'(t)\|\,dt$（Theorem 11.2-1）と、リーマン和 $\sum f(\boldsymbol r(t_i^*))\|\boldsymbol r'(t_i^*)\|\Delta t_i$ の収束から)
  - Example 12.1-2 (螺旋に沿った線積分：$\boldsymbol r(t) = (\cos t,\sin t, t)$、$0 \le t \le 2\pi$ で $f = x^2 + y^2 + z^2$ を積分し、$\sqrt 2\int(1 + t^2)dt = \sqrt 2(2\pi + 8\pi^3/3)$ を得る)
  - Example 12.1-3 (線分の線積分：$\boldsymbol r(t) = (t,2t)$、$0 \le t \le 1$ で $f = xy$ を積分して $2\sqrt5/3$ を求める)
  - Remark (パラメータの取り方への非依存性：同じ曲線の別のパラメータ表示で計算しても、置換積分により同じ値を得る。これが「幾何学的な弧長要素 $ds$」で積分している理由である)

### §12.2 ベクトル場の線積分（仕事）
**内容:** 曲線に沿ったベクトル場の積分と保存力場

- **1. ベクトル場の線積分の定義**
  - Definition 12.2-1 (ベクトル場の線積分（Line integral of a vector field）：向きの付いた曲線 $C$ に対し $\int_C\boldsymbol F\cdot d\boldsymbol r = \int_a^b\boldsymbol F(\boldsymbol r(t))\cdot\boldsymbol r'(t)\,dt$)
  - Example 12.2-1 (仕事の計算：$\boldsymbol F = (-y, x)$ の円周 $x = \cos t$、$y = \sin t$ ($0 \le t \le 2\pi$) 沿いの線積分 $2\pi$ と、逆向きに回ると $-2\pi$ になることの確認)
  - Example 12.2-2 (線分に沿った積分：$\boldsymbol F = (y, x)$ の $(0,0)$ から $(1,1)$ までの2つの経路（直線と放物線 $y = x^2$）に沿った積分がともに $1$ になることの確認)
  - Remark (スカラー場の線積分と異なり、向きを逆にすると符号が反転する。被積分関数は接ベクトルの方向成分 $\boldsymbol F\cdot\boldsymbol T$ に対応する)

- **2. 保存力場とポテンシャル**
  - Definition 12.2-2 (保存力場・ポテンシャル関数（Conservative vector field, potential）：$\boldsymbol F = \nabla f$ となる $f$ が存在するとき、$\boldsymbol F$ を保存力場、$f$ をポテンシャルという)
  - Example 12.2-3 (保存力場の例：$\boldsymbol F = (2xy, x^2)$ はポテンシャル $f = x^2 y$ をもつ。$\boldsymbol F = (-y, x)$ は保存力場でなく、これは Example 12.2-1 の円周に沿った線積分が $0$ でないことと整合する)
  - Theorem 12.2-1 (線積分の基本定理・経路独立性（Fundamental theorem for line integrals）：開領域 $D$ 上の連続なベクトル場 $\boldsymbol F$ について、(A) $\boldsymbol F$ が保存力場、(B) 任意の2点を結ぶ曲線に沿った線積分が経路によらない、(C) 任意の閉曲線に沿った線積分が $0$、はたがいに同値であり、(A) のとき $\int_C\boldsymbol F\cdot d\boldsymbol r = f(\text{終点}) - f(\text{始点})$)
  - Proof ((A) ⇒ 値の公式：連鎖律で $\frac{d}{dt}f(\boldsymbol r(t)) = \nabla f\cdot\boldsymbol r'$ より微分積分学の基本定理を適用する；(B) ⇔ (C)：2つの経路をつなぐ閉曲線を考える；(B) ⇒ (A)：基準点からの線積分で $f$ を定義し、$x$ 方向の偏導関数を水平な線分に沿った積分で計算して $F_1$ に一致することを示す)
  - Example 12.2-4 (ポテンシャルを利用した線積分の計算：$\boldsymbol F = (2xy, x^2)$ の $(0,0)$ から $(1,2)$ への経路に依存しない積分値 $f(1,2) - f(0,0) = 2$ を、直線と折れ線の2通りで確認する)
  - Remark (2次元の単連結領域では、保存力場であることは $\partial F_2/\partial x = \partial F_1/\partial y$ と同値である。これはグリーンの定理（Theorem 12.4-1）の帰結であり、ベクトル解析（3-1）で一般化される)

### §12.3 スカラー場・ベクトル場の面積分
**内容:** 曲面上の積分と流束の定義

- **1. スカラー場の面積分**
  - Definition 12.3-1 (スカラー場の面積分（Surface integral of a scalar field）：$\iint_S f\,dS = \iint_D f(\boldsymbol r(u,v))\|\boldsymbol r_u\times\boldsymbol r_v\|\,du\,dv$)
  - Example 12.3-1 (球面上の面積分：単位球面上で $f = z^2$ の積分 $\iint_S z^2\,dS = \int_0^{2\pi}\!\!\int_0^\pi\cos^2\phi\sin\phi\,d\phi\,d\theta = 4\pi/3$ を計算する)

- **2. ベクトル場の面積分（流束）**
  - Definition 12.3-2 (ベクトル場の面積分・流束（Flux）：向き付けられた曲面 $S$ に対し $\iint_S\boldsymbol F\cdot\boldsymbol n\,dS = \iint_D\boldsymbol F(\boldsymbol r)\cdot(\boldsymbol r_u\times\boldsymbol r_v)\,du\,dv$（パラメータ表示の向きが $\boldsymbol n$ に一致するとき）)
  - Example 12.3-2 (球面を貫く流束：$\boldsymbol F = (x,y,z)$ の半径 $R$ の球面（外向き）を貫く流束が $\iint \boldsymbol F\cdot\boldsymbol n\,dS = R\cdot 4\pi R^2 = 4\pi R^3$ であることの計算)
  - Example 12.3-3 (グラフ上の流束：$z = f(x,y)$ の上向きの面に対して $\boldsymbol r_x\times\boldsymbol r_y = (-f_x,-f_y,1)$ を使い、$\boldsymbol F = (0,0,z)$ の流束 $\iint f\,dx\,dy$ を計算する)
  - Remark (パラメータ表示を用いた流束の計算：向きの選び方で符号が変わる。法線ベクトルが曲面全体で連続的に選べる曲面を向き付け可能といい、メビウスの帯は向き付け不可能な例である)

### §12.4 グリーンの定理
**内容:** 平面領域における線積分と二重積分の関係

- **1. グリーンの定理**
  - Theorem 12.4-1 (グリーンの定理（Green's theorem）：区分的に滑らかな単純閉曲線 $\partial D$ を正の向き（領域が左側）にとると、$\oint_{\partial D}(P\,dx + Q\,dy) = \iint_D\left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right)dx\,dy$)
  - Proof (縦線領域では $\iint \partial P/\partial y\,dx\,dy$ を累次積分（Theorem 10.2-1）で計算し、微分積分学の基本定理から境界の線積分に帰着する；横線領域で $Q$ について同様に示し、両方の型の領域でない一般の領域は有限個の領域に分割して境界の線積分が打ち消し合うことを使う)
  - Example 12.4-1 (グリーンの定理の確認：単位円板で $P = -y$、$Q = x$ に対して左辺 $2\pi$、右辺 $2\cdot\pi = 2\pi$ が一致することの確認)
  - Example 12.4-2 (閉曲線に沿った線積分の計算：$\oint_C (x^2 y\,dx + xy^2\,dy)$、$C$ が正方形 $[0,1]^2$ の境界のとき、グリーンの定理から $\iint(y^2 - x^2)\,dx\,dy = 0$ を得る)
  - Remark (保存力場の判定：$Q_x = P_y$ ならば、単連結領域の閉曲線積分は $0$ になる。グリーンの定理は、ストークスの定理や発散定理（3-1）の2次元版である)

- **2. 面積の計算への応用**
  - Corollary 12.4-1 (線積分による面積の公式（Area as a line integral）：$D$ の面積は $\dfrac12\oint_{\partial D}(x\,dy - y\,dx)$)
  - Proof (Theorem 12.4-1 に $P = -y/2$、$Q = x/2$ を代入する)
  - Example 12.4-3 (楕円の面積：$\partial D$ を $(a\cos t, b\sin t)$ ($0 \le t \le 2\pi$) としてこの公式を用い、$\frac12\int_0^{2\pi}ab\,dt = \pi ab$ を得る)
  - Example 12.4-4 (アステロイドの面積：$x = a\cos^3 t$、$y = a\sin^3 t$ のとき、$\frac12\oint(x\,dy - y\,dx) = \frac{3}{8}\pi a^2$ を計算する)
