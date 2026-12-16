# 1-1: 線形代数学I

**前提科目:** 高校数学

## Chapter 1: ベクトル
**テーマ:** 直感的な定義と演算、内積・ノルム、一次独立性、外積、直線と平面の方程式

### §1.1 ベクトルとは何か
**内容:** $n$次元列ベクトルの定義、零ベクトル、成分表示

- **1. 線形代数学とはどのような学問か**
  - Remark (なぜ線形代数を学ぶのか：線形代数は、数学のほぼあらゆる分野の土台となります)

- **2. ベクトルとは何か**
  - Definition 1.1-1 (n 次元実ベクトル：$n$ 個の実数 $a_1, a_2, \ldots, a_n \in \mathbb{R}$ を縦に並べたもの $\mathbf{a} = \begin{pmatrix} a_1 \\ a_2 \\ \vdots \\ a_n \end{pmatrix}$ を$n$ 次元（実）列ベクトルという。各 $a_i$ をベクトルの第 $i$ 成分（component）と呼ぶ。 $n$ 次元列ベクトル全体の集合を $\mathbb{R}^n$ と書く)
  - Example 1.1-1 (次はいずれも列ベクトルの例である。 $\mathbf{a} = \begin{pmatrix} 3 \\ -1 \end{pmatrix} \in \mathbb{R}^2, \qquad \mathbf{b} = \begin{pmatrix} 1 \\ 0 \\ -2 \end{pmatrix} \in \mathbb{R}^3, \qquad \mathbf{c} = \begin{pmatrix} 2 \\ 5 \\ 0 \\ -3 \end{pmatrix} \in \mathbb{R}^4.$ $\mathbf{a}$ は第1成分が $3$、第2成分が $-1$ の2次元ベクトルである。 $\mathbf{c}$ のような4次元以上のベクトルは「矢印」として図示できないが、定義はまったく同様に成り立つ)
  - Remark (行ベクトルと転置：成分を横に並べたものを行ベクトルといいます： $\mathbf{a}^\top = \begin{pmatrix} a_1 & a_2 & \cdots & a_n \end{pmatrix}.$ 本テキストでは特に断りがない限り「ベクトル」は列ベクトルを指します)
  - Definition 1.1-2 (零ベクトル：全成分が $0$ のベクトル $\mathbf{0} = \begin{pmatrix} 0 \\ 0 \\ \vdots \\ 0 \end{pmatrix}$ を零ベクトル（zero vector）という。次元 $n$ を明示したいときは $\mathbf{0}_n$ とも書く)
  - Example 1.1-2 (零ベクトル：$\mathbb{R}^2$ と $\mathbb{R}^3$ の零ベクトルは、それぞれ次のとおりである。 $\mathbf{0}_2 = \begin{pmatrix} 0 \\ 0 \end{pmatrix}, \qquad \mathbf{0}_3 = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}$ 一方、$\begin{pmatrix} 0 \\ 1 \end{pmatrix}$ は第2成分が $0$ でないので、零ベクトルではない。また、$\mathbf{0}_2$ と $\mathbf{0}_3$ は成分の個数が違うので、別のベクトルである)
  - Definition 1.1-3 (ベクトルの相等：$\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ に対し、全ての $i = 1, 2, \ldots, n$ について $a_i = b_i$ が成り立つとき、$\mathbf{a} = \mathbf{b}$ と書き、 $\mathbf{a}$ と $\mathbf{b}$ は等しいという)
  - Example 1.1-3 (次の等式が成り立つように実数 $x, y$ を定めよ。 $\begin{pmatrix} x + y \\ 2x - y \end{pmatrix} = \begin{pmatrix} 5 \\ 1 \end{pmatrix}$ 解. Definition 1.1-3 より成分ごとに等式が成立すればよいので、 $x + y = 5, \qquad 2x - y = 1.$ 2式を足すと $3x = 6$、したがって $x = 2, \ y = 3$)
  - Remark (矢印の始点は任意：高校で学ぶ幾何ベクトル（矢印）は、向きと大きさだけで決まり、どこに置いたかは区別しません。矢印を平行移動しても同じベクトルを表すので、始点を原点に置く必要はありません。この見方は Definition 1.1-1 と食い違いません)

### §1.2 ベクトルの演算
**内容:** 和・差・スカラー倍の定義と計算

- **1. ベクトルの和と差**
  - Definition 1.2-1 (ベクトルの和・差：$\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ を $\mathbf{a} = \begin{pmatrix} a_1 \\ a_2 \\ \vdots \\ a_n \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} b_1 \\ b_2 \\ \vdots \\ b_n \end{pmatrix}$ とする。このとき和 $\mathbf{a} + \mathbf{b}$ および差 $\mathbf{a} - \mathbf{b}$ を次で定める： $\mathbf{a} + \mathbf{b} = \begin{pmatrix} a_1 + b_1 \\ a_2 + b_2 \\ \vdots \\ a_n + b_n \end{pmatrix}, \qquad \mathbf{a} - \mathbf{b} = \begin{pmatrix} a_1 - b_1 \\ a_2 - b_2 \\ \vdots \\ a_n - b_n \end{pmatrix}.$ すなわち、対応する成分どうしを足す（引く）ことで和（差）を計算する)
  - Example 1.2-1 (次の計算をせよ。 $\mathbf{a} = \begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 1 \\ 4 \\ -3 \end{pmatrix}$ （1） $\mathbf{a} + \mathbf{b}$ （2） $\mathbf{a} - \mathbf{b}$ 解． $(1)\quad \mathbf{a} + \mathbf{b} = \begin{pmatrix} 3+1 \\ -1+4 \\ 2+(-3) \end{pmatrix} = \begin{pmatrix} 4 \\ 3 \\ -1 \end{pmatrix}.$ $(2)\quad \mathbf{a} - \mathbf{b} = \begin{pmatrix} 3-1 \\ -1-4 \\ 2-(-3) \end{pmatrix} = \begin{pmatrix} 2 \\ -5 \\ 5 \end{pmatrix}.$)
  - Remark (次元の一致：和・差は同じ次元のベクトル同士にしか定義されません。たとえば $\mathbb{R}^2$ のベクトルと $\mathbb{R}^3$ のベクトルを足すことはできません。第3成分の相手がいないからです)

- **2. スカラー倍**
  - Definition 1.2-2 (スカラー倍：$\mathbf{a} \in \mathbb{R}^n$ および実数（スカラー）$c \in \mathbb{R}$ に対し、スカラー倍 $c\mathbf{a}$ を次で定める： $c\mathbf{a} = c \begin{pmatrix} a_1 \\ a_2 \\ \vdots \\ a_n \end{pmatrix} = \begin{pmatrix} c a_1 \\ c a_2 \\ \vdots \\ c a_n \end{pmatrix}.$ すなわち、各成分を $c$ 倍することでスカラー倍を計算する)
  - Example 1.2-2 ($\mathbf{a} = \begin{pmatrix} 2 \\ -3 \\ 1 \end{pmatrix}$ に対し、次を計算せよ。（1） $3\mathbf{a}$ （2） $-2\mathbf{a}$ （3） $0\mathbf{a}$ 解． $(1)\quad 3\mathbf{a} = \begin{pmatrix} 6 \\ -9 \\ 3 \end{pmatrix}, \qquad (2)\quad -2\mathbf{a} = \begin{pmatrix} -4 \\ 6 \\ -2 \end{pmatrix}, \qquad (3)\quad 0\mathbf{a} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} = \mathbf{0}.$ （3）は、どのベクトルも $0$ 倍すると零ベクトルになることを示している)
  - Remark (スカラーと逆ベクトル：線形代数では、ベクトルに対して「ただの実数」をスカラー（scalar）と呼んで区別します。本テキストの範囲では、スカラーは $\mathbb{R}$ の元（実数）と考えてください)

- **3. 演算の基本性質**
  - Proposition 1.2-1 (ベクトル演算の基本性質：$\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{R}^n$、$\lambda, \mu \in \mathbb{R}$ に対し、以下が成り立つ。和の交換法則： $\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$；和の結合法則： $(\mathbf{a} + \mathbf{b}) + \mathbf{c} = \mathbf{a} + (\mathbf{b} + \mathbf{c})$；零ベクトルの性質： $\mathbf{a} + \mathbf{0} = \mathbf{a}$；逆ベクトルの性質： $\mathbf{a} + (-\mathbf{a}) = \mathbf{0}$；スカラー倍の分配法則 I： $\lambda(\mathbf{a} + \mathbf{b}) = \lambda\mathbf{a} + \lambda\mathbf{b}$；スカラー倍の分配法則 II： $(\lambda + \mu)\mathbf{a} = \lambda\mathbf{a} + \mu\mathbf{a}$；スカラー倍の結合法則： $(\lambda\mu)\mathbf{a} = \lambda(\mu\mathbf{a})$；スカラー $1$ の性質： $1 \cdot \mathbf{a} = \mathbf{a}$)
  - Proof (Definition 1.1-3 より、2つのベクトルが等しいことは、各 $i = 1, \ldots, n$ について第 $i$ 成分が等しいことと同じである。また Definition 1.2-1、1.2-2 より、和とスカラー倍の第 $i$ 成分は、それぞれ $a_i + b_i$、$\lambda a_i$ である)
  - Remark (ベクトル空間の公理との関係：Proposition 1.2-1 の性質 1〜8 は、$\mathbb{R}^n$ がベクトル空間の公理を満たすことを意味します)
  - Example 1.2-3 (次の式を計算せよ。 $3\left(\begin{pmatrix}1\\-2\\0\end{pmatrix} + \begin{pmatrix}2\\1\\3\end{pmatrix}\right) - 2\begin{pmatrix}4\\0\\-1\end{pmatrix}$ 解．まず括弧内の和を計算し、次にスカラー倍を施す。 $= 3\begin{pmatrix}3\\-1\\3\end{pmatrix} - 2\begin{pmatrix}4\\0\\-1\end{pmatrix} = \begin{pmatrix}9\\-3\\9\end{pmatrix} - \begin{pmatrix}8\\0\\-2\end{pmatrix} = \begin{pmatrix}1\\-3\\11\end{pmatrix}.$ Proposition 1.2-1 の性質 5〜7 を用いれば、スカラー倍を先に展開する方法でも同じ結果が得られる)

### §1.3 内積とノルム
**内容:** 内積の定義、ノルム（大きさ）、なす角

- **1. 内積**
  - Definition 1.3-1 (内積：$\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ に対し、内積（inner product）$\mathbf{a} \cdot \mathbf{b}$ を $\mathbf{a} \cdot \mathbf{b} = \sum_{i=1}^{n} a_i b_i = a_1 b_1 + a_2 b_2 + \cdots + a_n b_n$ と定める。内積の値は実数（スカラー）であることに注意する。 $\langle \mathbf{a}, \mathbf{b} \rangle$ と書く流儀もある)
  - Example 1.3-1 (次の内積を計算せよ。 $\mathbf{a} = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 4 \\ 2 \\ -1 \end{pmatrix}$ 解． $\mathbf{a} \cdot \mathbf{b} = 2 \cdot 4 + (-1) \cdot 2 + 3 \cdot (-1) = 8 - 2 - 3 = 3.$)
  - Proposition 1.3-1 (内積の基本性質：$\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{R}^n$、$\lambda \in \mathbb{R}$ に対し、以下が成り立つ。対称性： $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$；線形性 I： $(\mathbf{a} + \mathbf{b}) \cdot \mathbf{c} = \mathbf{a} \cdot \mathbf{c} + \mathbf{b} \cdot \mathbf{c}$；線形性 II： $(\lambda \mathbf{a}) \cdot \mathbf{b} = \lambda (\mathbf{a} \cdot \mathbf{b})$；正定値性： $\mathbf{a} \cdot \mathbf{a} \geq 0$、かつ $\mathbf{a} \cdot \mathbf{a} = 0 \iff \mathbf{a} = \mathbf{0}$)
  - Proof (各性質を、Definition 1.3-1 の和の形に戻して確かめる)

- **2. ノルム**
  - Definition 1.3-2 (ノルム・大きさ：$\mathbf{a} \in \mathbb{R}^n$ に対し、ノルム（norm）または大きさ（magnitude）$\|\mathbf{a}\|$ を $\|\mathbf{a}\| = \sqrt{\mathbf{a} \cdot \mathbf{a}} = \sqrt{a_1^2 + a_2^2 + \cdots + a_n^2}$ と定める。$\mathbb{R}^2, \mathbb{R}^3$ ではこれは通常の意味でのベクトルの長さ（ユークリッド距離）に一致する)
  - Example 1.3-2 (次のベクトルのノルムを求めよ。（1） $\mathbf{a} = \begin{pmatrix} 3 \\ 4 \end{pmatrix} \in \mathbb{R}^2$ （2） $\mathbf{b} = \begin{pmatrix} 1 \\ -2 \\ 2 \end{pmatrix} \in \mathbb{R}^3$ （3） $\mathbf{c} = \begin{pmatrix} 1 \\ 1 \\ 1 \\ 1 \end{pmatrix} \in \mathbb{R}^4$ 解． $(1)\quad \|\mathbf{a}\| = \sqrt{3^2 + 4^2} = \sqrt{9+16} = \sqrt{25} = 5. (2)\quad \|\mathbf{b}\| = \sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{1+4+4} = \sqrt{9} = 3. (3)\quad \|\mathbf{c}\| = \sqrt{1^2+1^2+1^2+1^2} = \sqrt{4} = 2.$)
  - Proposition 1.3-2 (ノルムの基本性質：$\mathbf{a} \in \mathbb{R}^n$、$\lambda \in \mathbb{R}$ に対し、以下が成り立つ。 $\|\mathbf{a}\| \geq 0$、かつ $\|\mathbf{a}\| = 0 \iff \mathbf{a} = \mathbf{0}$；$\|\lambda \mathbf{a}\| = |\lambda| \, \|\mathbf{a}\|$；性質 2 の $|\lambda|$ は実数 $\lambda$ の絶対値である。たとえば $\lambda = -3$ のとき $\|-3\mathbf{a}\| = 3\|\mathbf{a}\|$ となり、ベクトルを $-3$ 倍しても長さは $3$ 倍になるだけで符号はつかない)
  - Proof (1. 平方根は $0$ 以上なので、$\|\mathbf{a}\| \geq 0$ である)
  - Definition 1.3-3 (単位ベクトル：ノルムが $1$ であるベクトル、すなわち $\|\mathbf{a}\| = 1$ を満たす $\mathbf{a}$ を単位ベクトル（unit vector）という。また、零ベクトルでない任意のベクトル $\mathbf{a}$ に対し、 $\hat{\mathbf{a}} = \frac{\mathbf{a}}{\|\mathbf{a}\|}$ は $\mathbf{a}$ と同じ向きを持つ単位ベクトルである。これを $\mathbf{a}$ を正規化（normalize）するという)
  - Example 1.3-3 ($\mathbf{a} = \begin{pmatrix} 1 \\ 2 \\ -2 \end{pmatrix}$ を正規化せよ。解．まず $\|\mathbf{a}\|$ を求める。 $\|\mathbf{a}\| = \sqrt{1^2 + 2^2 + (-2)^2} = \sqrt{1+4+4} = 3.$ したがって、 $\hat{\mathbf{a}} = \frac{1}{3}\begin{pmatrix}1\\2\\-2\end{pmatrix} = \begin{pmatrix}1/3\\2/3\\-2/3\end{pmatrix}.$ 確認：$\|\hat{\mathbf{a}}\| = \sqrt{(1/3)^2 + (2/3)^2 + (-2/3)^2} = \sqrt{1/9+4/9+4/9} = \sqrt{9/9} = 1$. 正しい)

- **3. 内積とノルムの関係——なす角**
  - Proposition 1.3-3 (内積となす角：$n = 2$ または $n = 3$ とする。零ベクトルでない $\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ のなす角を $\theta\ (0 \leq \theta \leq \pi)$ とすると、次が成り立つ。 $\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\| \, \|\mathbf{b}\| \cos\theta$ 同値な表現として、 $\cos\theta = \frac{\mathbf{a} \cdot \mathbf{b}}{\|\mathbf{a}\| \, \|\mathbf{b}\|}.$)
  - Proof (まず、$\mathbf{a}$ と $\mathbf{b}$ が同じ直線上にない場合を考える)
  - Remark (直交の条件：Proposition 1.3-3 より、$\theta = 90^\circ$（すなわち $\cos\theta = 0$）のとき $\mathbf{a} \cdot \mathbf{b} = 0$ が成り立ちます)
  - Example 1.3-4 (次の2つのベクトルのなす角 $\theta$ を求めよ。 $\mathbf{a} = \begin{pmatrix} 1 \\ \sqrt{3} \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} \sqrt{3} \\ 1 \end{pmatrix}$ 解． $\mathbf{a} \cdot \mathbf{b} = 1 \cdot \sqrt{3} + \sqrt{3} \cdot 1 = 2\sqrt{3}.$ $\|\mathbf{a}\| = \sqrt{1 + 3} = 2, \qquad \|\mathbf{b}\| = \sqrt{3 + 1} = 2.$ $\cos\theta = \frac{2\sqrt{3}}{2 \cdot 2} = \frac{\sqrt{3}}{2}.$ $0 \leq \theta \leq \pi$ の範囲で $\cos\theta = \frac{\sqrt{3}}{2}$ を満たすのは $\theta = \frac{\pi}{6}\ (= 30^\circ)$ である)
  - Example 1.3-5 ($\mathbf{a} = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$ と直交するベクトルを $\mathbf{b} = \begin{pmatrix} x \\ 1 \\ 3 \end{pmatrix}$ の形で求めよ。解．直交条件 $\mathbf{a} \cdot \mathbf{b} = 0$ より、 $2x + 1 \cdot 1 + (-1) \cdot 3 = 0 \implies 2x - 2 = 0 \implies x = 1.$ したがって $\mathbf{b} = \begin{pmatrix}1\\1\\3\end{pmatrix}$)

### §1.4 重要な不等式と一次独立
**内容:** コーシー＝シュワルツの不等式、三角不等式、一次独立と一次従属

- **1. コーシー＝シュワルツの不等式**
  - Theorem 1.4-1 (コーシー＝シュワルツの不等式：任意の $\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ に対し、次の不等式が成り立つ。 $|\mathbf{a} \cdot \mathbf{b}| \leq \|\mathbf{a}\| \|\mathbf{b}\|$ 等号が成立するのは、$\mathbf{a}$ と $\mathbf{b}$ が平行（一方が他方の実数倍）であるときに限る。すなわち、ある実数 $k$ が存在して $\mathbf{b} = k\mathbf{a}$ または $\mathbf{a} = k\mathbf{b}$ となるときである)
  - Proof (任意の $t \in \mathbb{R}$ に対して、 $\|\mathbf{a} + t\mathbf{b}\|^2 \geq 0$ が成り立つことを利用する。（$\mathbf{b} = \mathbf{0}$ のときは両辺がともに $0$ で、等号が成り立つ)
  - Remark (なす角との関係：前節で見た $\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\| \|\mathbf{b}\| \cos\theta$ を思い出せば、この不等式は $|\cos\theta| \leq 1$ という事実に対応しています)

- **2. 三角不等式**
  - Theorem 1.4-2 (三角不等式：任意の $\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ に対し、次の不等式が成り立つ。 $\|\mathbf{a} + \mathbf{b}\| \leq \|\mathbf{a}\| + \|\mathbf{b}\|$ 等号が成立するのは、$\mathbf{a}$ と $\mathbf{b}$ が同じ向きのとき（一方が他方の非負の実数倍）に限る)
  - Proof (両辺ともに $0$ 以上なので、2乗して比較すればよい)

- **3. 一次独立と一次従属**
  - Definition 1.4-1 (一次独立：$k$ 個のベクトル $\mathbf{v}_1, \dots, \mathbf{v}_k$ について、以下の式（一次関係式）が成立するのが、係数がすべて $0$ のとき（$c_1 = \dots = c_k = 0$）に限る場合、これらのベクトルは一次独立（linearly independent）であるという。 $c_1 \mathbf{v}_1 + \dots + c_k \mathbf{v}_k = \mathbf{0}$ 逆に、係数がすべて $0$ でなくてもこの式が成り立つ場合（少なくとも一つの $c_i \neq 0$ が存在する場合）、これらのベクトルは一次従属（linearly dependent）であるという)
  - Example 1.4-1 ($\mathbb{R}^2$ において、次のベクトルの組は一次独立か。 $\mathbf{a} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \mathbf{b} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ ； $\mathbf{c} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \mathbf{d} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$ ；解． (1) $c_1 \mathbf{a} + c_2 \mathbf{b} = \mathbf{0}$ とおくと、 $\begin{pmatrix} c_1 \\ c_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ より $c_1 = 0, c_2 = 0$。よって一次独立。 (2) $\mathbf{d} = 2\mathbf{c}$ であるから、$2\mathbf{c} - \mathbf{d} = \mathbf{0}$。係数が $(2, -1)$ であり、すべて $0$ ではない。よって一次従属)
  - Remark (一次独立・一次従属の直感的な意味：一次従属: あるベクトルが、他のベクトルの一次結合で表せる状態です)

### §1.5 外積
**内容:** 3次元ベクトルの外積の定義、性質、平行四辺形の面積とスカラー三重積

- **1. 外積の定義と基本性質**
  - Definition 1.5-1 (外積：$\mathbf{a} = (a_1, a_2, a_3)$、$\mathbf{b} = (b_1, b_2, b_3)$ を $\mathbb{R}^3$ のベクトル（成分は縦に並べるが、ここでは横に書く）とする。次のベクトル $\mathbf{a} \times \mathbf{b}$ を、$\mathbf{a}$ と $\mathbf{b}$ の外積（クロス積、ベクトル積、cross product、vector product）という。 $\mathbf{a} \times \mathbf{b} = \begin{pmatrix} a_2 b_3 - a_3 b_2 \\ a_3 b_1 - a_1 b_3 \\ a_1 b_2 - a_2 b_1 \end{pmatrix}$)
  - Example 1.5-1 (外積の計算：$\mathbf{a} = (1, 2, 0)$、$\mathbf{b} = (3, 1, 1)$ とする。 $\mathbf{a} \times \mathbf{b} = \begin{pmatrix} 2 \cdot 1 - 0 \cdot 1 \\ 0 \cdot 3 - 1 \cdot 1 \\ 1 \cdot 1 - 2 \cdot 3 \end{pmatrix} = \begin{pmatrix} 2 \\ -1 \\ -5 \end{pmatrix}$ $\mathbf{a}$ との内積は $2 - 2 + 0 = 0$、$\mathbf{b}$ との内積は $6 - 1 - 5 = 0$ である)
  - Proposition 1.5-1 (外積の基本性質：$\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{R}^3$、$\lambda \in \mathbb{R}$ とする。 (1) 順序を入れ替えると符号が変わる（反交換性）。 $\mathbf{b} \times \mathbf{a} = - \mathbf{a} \times \mathbf{b}$ (2) 各変数について線形である。 $(\mathbf{a} + \mathbf{b}) \times \mathbf{c} = \mathbf{a} \times \mathbf{c} + \mathbf{b} \times \mathbf{c}, (\lambda \mathbf{a}) \times \mathbf{b} = \lambda (\mathbf{a} \times \mathbf{b})$ (3) $\mathbf{a} \times \mathbf{b}$ は $\mathbf{a}$ と $\mathbf{b}$ の両方に直交する。 $\mathbf{a} \cdot (\mathbf{a} \times \mathbf{b}) = \mathbf{b} \cdot (\mathbf{a} \times \mathbf{b}) = 0$)
  - Proof ((1) 第1成分で $a$ と $b$ を入れ替えると $b_2 a_3 - b_3 a_2 = -(a_2 b_3 - a_3 b_2)$ となる。他の成分も同様である。 (2) 各成分は、$\mathbf{a}$ の成分の1次式と $\mathbf{b}$ の成分の1次式の積の和である。よって和とスカラー倍はそのまま外に出る)
  - Example 1.5-2 (結合法則の反例：基本ベクトル $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$ については $\mathbf{e}_1 \times \mathbf{e}_2 = \mathbf{e}_3$、$\mathbf{e}_2 \times \mathbf{e}_3 = \mathbf{e}_1$、$\mathbf{e}_3 \times \mathbf{e}_1 = \mathbf{e}_2$ である。$(\mathbf{e}_1 \times \mathbf{e}_1) \times \mathbf{e}_2 = \mathbf{0}$ だが、$\mathbf{e}_1 \times (\mathbf{e}_1 \times \mathbf{e}_2) = \mathbf{e}_1 \times \mathbf{e}_3 = -\mathbf{e}_2$ である)

- **2. 面積と体積**
  - Theorem 1.5-1 (外積の大きさ：$\mathbf{a}, \mathbf{b} \in \mathbb{R}^3$ について次が成り立つ。 $\|\mathbf{a} \times \mathbf{b}\|^2 = \|\mathbf{a}\|^2 \|\mathbf{b}\|^2 - (\mathbf{a} \cdot \mathbf{b})^2$ 特に、$\mathbf{a}, \mathbf{b}$ がともに零ベクトルでなく、なす角が $\theta$ のとき、$\|\mathbf{a} \times \mathbf{b}\| = \|\mathbf{a}\| \|\mathbf{b}\| \sin\theta$ であり、これは $\mathbf{a}, \mathbf{b}$ が作る平行四辺形の面積に等しい)
  - Proof (右辺を成分で展開する)
  - Definition 1.5-2 (スカラー三重積：$\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c})$ を、$\mathbf{a}, \mathbf{b}, \mathbf{c}$ のスカラー三重積（scalar triple product）といい、$[\mathbf{a}, \mathbf{b}, \mathbf{c}]$ とも書く)
  - Example 1.5-3 (平行六面体の体積：$\mathbf{a} = (1, 0, 1)$、$\mathbf{b} = (0, 2, 0)$、$\mathbf{c} = (1, 1, 3)$ とする。$\mathbf{b} \times \mathbf{c} = (6, 0, -2)$ なので $\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c}) = 6 - 2 = 4$ である)
  - Remark (物理に現れる外積：力 $\mathbf{F}$ が位置 $\mathbf{r}$ の点に働くときの力のモーメント（トルク）は $\mathbf{r} \times \mathbf{F}$ です。磁場の中を動く荷電粒子が受ける力も、外積で表されます)

### §1.6 直線と平面の方程式
**内容:** 直線のベクトル方程式、平面の法線ベクトルと方程式、点と平面の距離

- **1. 直線のベクトル方程式**
  - Definition 1.6-1 (直線のベクトル方程式：点の位置ベクトル $\mathbf{p}$ と $\mathbf{0}$ でないベクトル $\mathbf{d}$ に対し、次の式で表される点 $\mathbf{x}$ の全体を、$\mathbf{p}$ を通り方向ベクトル（direction vector） $\mathbf{d}$ をもつ直線という。この表示をベクトル方程式（パラメータ表示）という。 $\mathbf{x} = \mathbf{p} + t \mathbf{d} \qquad (t \in \mathbb{R})$)
  - Example 1.6-1 (2点を通る直線：$P(1, 2, 0)$ と $Q(3, 1, 4)$ を通る直線は、$\mathbf{d} = (2, -1, 4)$ を方向ベクトルとして $\mathbf{x} = (1 + 2t,\; 2 - t,\; 4t)$ と表せる。成分から $t$ を消去すると、次の形になる。 $\frac{x - 1}{2} = \frac{y - 2}{-1} = \frac{z}{4}$)

- **2. 平面の方程式**
  - Definition 1.6-2 (平面の方程式と法線ベクトル：$\mathbf{n} \neq \mathbf{0}$ を $\mathbb{R}^3$ のベクトルとする。点 $\mathbf{p}$ を通り $\mathbf{n}$ に垂直な平面は、次を満たす点 $\mathbf{x}$ の全体である。 $\mathbf{n} \cdot (\mathbf{x} - \mathbf{p}) = 0$ $\mathbf{n}$ をこの平面の法線ベクトル（normal vector）という。$\mathbf{n} = (a, b, c)$ と書けば、方程式は $ax + by + cz = d$ の形になる。ここで $d = \mathbf{n} \cdot \mathbf{p}$ である)
  - Example 1.6-2 (3点を通る平面：$A(1, 0, 0)$、$B(0, 2, 0)$、$C(0, 0, 3)$ を通る平面を求める。$\overrightarrow{AB} = (-1, 2, 0)$、$\overrightarrow{AC} = (-1, 0, 3)$ の外積は $(6, 3, 2)$ である。Proposition 1.5-1 (3) により、これは法線ベクトルである。よって平面の方程式は次のようになる。 $6x + 3y + 2z = 6$)

- **3. 点と平面の距離**
  - Theorem 1.6-1 (点と平面の距離：平面 $\mathbf{n} \cdot \mathbf{x} = d$（$\mathbf{n} \neq \mathbf{0}$）と点 $\mathbf{q}$ の距離、すなわち $\mathbf{q}$ と平面上の点との距離の最小値は、次で与えられる。 $\frac{|\mathbf{n} \cdot \mathbf{q} - d|}{\|\mathbf{n}\|}$)
  - Proof ($s = (\mathbf{n} \cdot \mathbf{q} - d) / \|\mathbf{n}\|^2$ とおき、$\mathbf{h} = \mathbf{q} - s \mathbf{n}$ とする)
  - Example 1.6-3 (距離と垂線の足：平面 $6x + 3y + 2z = 6$ と原点を考える。$\|\mathbf{n}\| = \sqrt{36 + 9 + 4} = 7$ なので、距離は $6/7$ である。$s = -6/49$ より、垂線の足は $(36/49, 18/49, 12/49)$ である)
  - Remark (連立1次方程式との関係：空間の1次方程式は1枚の平面を表します。したがって、3元の連立1次方程式を解くことは、何枚かの平面の共通部分を求めることです。共通部分が1点になるか、直線になるか、空になるかは、Chapter 3 で学ぶ解の個数の分類に対応します)

---

## Chapter 2: 行列
**テーマ:** 行列の演算、転置行列、特別な行列

### §2.1 行列とは何か
**内容:** $m\times n$行列の定義、成分表示

- **1. 行列とは何か**
  - Definition 2.1-1 (行列：$mn$ 個の実数を縦に $m$ 行、横に $n$ 列の長方形に並べ、括弧でくくったもの $A = \begin{pmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{pmatrix}$ を $m \times n$ 行列（$m \times n$ matrix）または単に $m$ 行 $n$ 列の行列という。 $a_{ij}$ を行列 $A$ の $(i, j)$ 成分（$i$-th row, $j$-th column element）という。；横の並びを行（row）、縦の並びを列（column）という)
  - Example 2.1-1 (次の行列の型（$m \times n$）と、指定された成分を答えよ。 $A = \begin{pmatrix} 2 & 0 & -1 \\ 3 & 5 & 4 \end{pmatrix}$ (1) 行列 $A$ の型 (2) $(1, 3)$ 成分 $a_{13}$ (3) $(2, 2)$ 成分 $a_{22}$ 解． (1) 縦に2行、横に3列並んでいるので、$2 \times 3$ 行列である。 (2) 1行目の3列目にある数は $-1$ なので、$a_{13} = -1$。 (3) 2行目の2列目にある数は $5$ なので、$a_{22} = 5$)
  - Remark (行列の集合の記号と略記：$m \times n$ 行列全体の集合を $M_{m,n}(\mathbb{R})$ や $\mathbb{R}^{m \times n}$ と表します)

- **2. 行列の相等**
  - Definition 2.1-2 (行列の相等：2つの行列 $A, B$ が等しい（$A = B$）とは、以下が成り立つことをいう： $A$ と $B$ の型（サイズ）が同じである。；すべての対応する成分が等しい。（任意の $i, j$ について $a_{ij} = b_{ij}$）)
  - Example 2.1-2 (次の等式を満たす $x, y, z$ を求めよ。 $\begin{pmatrix} x+y & x-y \\ 3 & z \end{pmatrix} = \begin{pmatrix} 4 & 2 \\ 3 & 2x \end{pmatrix}$ 解．両辺はともに $2 \times 2$ 行列なので、対応する成分を比較すると次のようになる。 $(1, 1)$ 成分: $x + y = 4$ ...①；$(1, 2)$ 成分: $x - y = 2$ ...②；$(2, 1)$ 成分: $3 = 3$ （常に成り立つ）；$(2, 2)$ 成分: $z = 2x$ ...③；①と②を足すと $2x = 6$ なので $x = 3$、①から $y = 1$ である。③より $z = 6$ である)

- **3. 特別な行列**
  - Definition 2.1-3 (正方行列：行の数と列の数が等しい行列、すなわち $n \times n$ 行列を $n$ 次の正方行列（square matrix of order $n$）という。 $A = \begin{pmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nn} \end{pmatrix}$ このとき、成分 $a_{11}, a_{22}, \dots, a_{nn}$ を対角成分（diagonal elements）という)
  - Example 2.1-3 (正方行列と対角成分：$B = \begin{pmatrix} 1 & 4 & 0 \\ -2 & 5 & 3 \\ 7 & 0 & 6 \end{pmatrix}$ は3行3列なので3次の正方行列であり、対角成分は左上から右下へ並ぶ $b_{11} = 1$、$b_{22} = 5$、$b_{33} = 6$ である。一方、Example 2.1-1 の $2 \times 3$ 行列 $A$ は行と列の個数が違うので、正方行列ではない)

### §2.2 行列の演算
**内容:** 和・スカラー倍・積の定義と計算

- **1. 和・差・スカラー倍**
  - Definition 2.2-1 (行列の和・差・スカラー倍：$A = [a_{ij}], B = [b_{ij}]$ を同じ型の $m \times n$ 行列とし、$k$ を実数とする。和（sum）: $A+B$ は、各成分が $a_{ij} + b_{ij}$ であるような行列。 $A + B = [a_{ij} + b_{ij}]$ ；差（difference）: $A-B$ は、各成分が $a_{ij} - b_{ij}$ であるような行列。 $A - B = [a_{ij} - b_{ij}]$ ；スカラー倍（scalar multiple）: $kA$ は、各成分が $ka_{ij}$ であるような行列。 $kA = [k a_{ij}]$ ；※和と差は、2つの行列の型（サイズ）が同じでなければ定義されない)
  - Example 2.2-1 ($A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$ のとき、次を計算せよ。 (1) $A + B$ (2) $3A - 2B$ 解． (1) $A + B = \begin{pmatrix} 1+5 & 2+6 \\ 3+7 & 4+8 \end{pmatrix} = \begin{pmatrix} 6 & 8 \\ 10 & 12 \end{pmatrix}$ (2) $3A - 2B &= 3\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} - 2\begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} \\ &= \begin{pmatrix} 3 & 6 \\ 9 & 12 \end{pmatrix} - \begin{pmatrix} 10 & 12 \\ 14 & 16 \end{pmatrix} \\ &= \begin{pmatrix} 3-10 & 6-12 \\ 9-14 & 12-16 \end{pmatrix} = \begin{pmatrix} -7 & -6 \\ -5 & -4 \end{pmatrix}$)

- **2. 行列の積**
  - Definition 2.2-2 (行列の積：$A$ を $l \times m$ 行列、$B$ を $m \times n$ 行列とする。このとき、積 $AB$ は $l \times n$ 行列となり、その $(i, j)$ 成分 $c_{ij}$ は次のように定義される。 $c_{ij} = \sum_{k=1}^{m} a_{ik} b_{kj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{im}b_{mj}$ つまり、$AB$ の $(i, j)$ 成分は、「$A$ の第 $i$ 行ベクトル」と「$B$ の第 $j$ 列ベクトル」の内積である)
  - Example 2.2-2 (次の積を計算せよ。 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$ 解． $&\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} \\ &= \begin{pmatrix} 1 \cdot 5 + 2 \cdot 7 & 1 \cdot 6 + 2 \cdot 8 \\ 3 \cdot 5 + 4 \cdot 7 & 3 \cdot 6 + 4 \cdot 8 \end{pmatrix} \\ &= \begin{pmatrix} 5 + 14 & 6 + 16 \\ 15 + 28 & 18 + 32 \end{pmatrix} \\ &= \begin{pmatrix} 19 & 22 \\ 43 & 50 \end{pmatrix}$)
  - Remark (積が定義される条件：行列の積 $AB$ が定義されるためには、「$A$ の列数」と「$B$ の行数」が一致していなければなりません。内積をとる行ベクトルと列ベクトルの成分の個数が、そろっている必要があるからです)
  - Theorem 2.2-1 (積の性質：以下の式に現れる和と積がすべて定義されるような型の行列 $A, B, C$ と、実数 $k$ に対して、次が成り立つ。結合法則: $(AB)C = A(BC)$；分配法則: $A(B+C) = AB + AC, \quad (A+B)C = AC + BC$；スカラー倍との関係: $(kA)B = A(kB) = k(AB)$)
  - Proof (どの等式も、両辺が同じ型であることは型の規則から従うので、$(i, j)$ 成分が等しいことを示せばよい。行列 $X$ の $(i, j)$ 成分を $(X)_{ij}$ と書く。結合法則. $A$ を $l \times m$、$B$ を $m \times p$、$C$ を $p \times n$ 行列とする)
  - Remark (積の非可換性：一般に、行列の積には交換法則が成り立ちません。すなわち、 $AB \neq BA$ となる場合が多くあります。そもそも $AB$ が定義されても $BA$ が定義されるとは限りません)
  - Example 2.2-3 (積の非可換性：$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ のとき、$AB$ と $BA$ を計算せよ。解． $AB = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ $BA = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ したがって $AB \neq BA$ である)

### §2.3 転置行列
**内容:** 転置の定義、性質、対称行列

- **1. 転置行列**
  - Definition 2.3-1 (転置行列：$m \times n$ 行列 $A$ の行と列を入れ替えてできる $n \times m$ 行列を、 $A$ の転置行列（transpose matrix）といい、${}^t A$、$A^T$、$A^\top$ などと表す。成分で書けば、$A = [a_{ij}]$ のとき、${}^t A$ の $(i, j)$ 成分は $a_{ji}$ となる)
  - Example 2.3-1 (次の行列の転置行列を求めよ。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}$ 解． 1行目の $(1, 2, 3)$ を1列目に、2行目の $(4, 5, 6)$ を2列目に並べる。 ${}^t A = \begin{pmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{pmatrix}$)
  - Theorem 2.3-1 (転置行列の性質：和と積が定義されるような型の行列 $A, B$ と実数 $k$ に対して、次が成り立つ。 ${}^t({}^t A) = A$；${}^t(A + B) = {}^t A + {}^t B$；${}^t(kA) = k({}^t A)$；積の転置: ${}^t(AB) = {}^t B {}^t A$ （※順序が逆転することに注意）)
  - Proof (行列 $X$ の $(i, j)$ 成分を $(X)_{ij}$ と書く。Definition 2.3-1 より $({}^t X)_{ij} = (X)_{ji}$ である)

- **2. 対称行列**
  - Definition 2.3-2 (対称行列：${}^t A = A$ を満たす正方行列 $A$ を対称行列（symmetric matrix）という。成分で言えば、任意の $i, j$ について $a_{ij} = a_{ji}$ が成り立つ行列である。対角成分を軸として対称な形をしている)
  - Example 2.3-2 (次の行列は対称行列である。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 5 \\ 3 & 5 & 6 \end{pmatrix}$ $a_{12}=a_{21}=2$、$a_{13}=a_{31}=3$、$a_{23}=a_{32}=5$ となっていることを確認せよ)
  - Remark (交代行列：一方、${}^t A = -A$ を満たす行列を交代行列（skew-symmetric matrix）といいます)

### §2.4 特別な行列
**内容:** 単位行列・対角行列・零行列

- **1. 零行列**
  - Definition 2.4-1 (零行列：すべての成分が $0$ である行列を零行列（zero matrix）といい、$O$ または $O_{m,n}$ で表す。 $O = \begin{pmatrix} 0 & \cdots & 0 \\ \vdots & \ddots & \vdots \\ 0 & \cdots & 0 \end{pmatrix}$ $O_{m,n}$ は型が $m \times n$ であることを明示した書き方であり、$n \times n$ の零行列を $O_n$ とも書く)
  - Example 2.4-1 (いろいろな型の零行列：$O_{2,3} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \qquad O_2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ どちらも零行列だが、型が違うので別の行列である（Definition 2.1-2）。 $1 \times 1$ の零行列 $(0)$ や、零ベクトル $\mathbf{0} \in \mathbb{R}^n$（$n \times 1$ の零行列）も零行列の特別な場合である)
  - Theorem 2.4-1 (零行列の性質：任意の行列 $A$ に対して、型が適合する限り以下が成り立つ。 $A + O = A, \quad O + A = A$；$A - A = O$；$AO = O, \quad OA = O$)
  - Proof (零行列の成分はすべて $0$ なので、$A + O$ と $O + A$ の $(i, j)$ 成分はどちらも $a_{ij} + 0 = a_{ij}$ である。 $A - A$ の $(i, j)$ 成分は $a_{ij} - a_{ij} = 0$ である)

- **2. 単位行列**
  - Definition 2.4-2 (単位行列：$n$ 次の正方行列において、対角成分がすべて $1$、それ以外の成分がすべて $0$ であるものを、 $n$ 次の単位行列（identity matrix of order $n$）といい、$I$、$E$ または $I_n$ で表す。 $I_n = \begin{pmatrix} 1 & 0 & \cdots & 0 \\ 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & 1 \end{pmatrix}$ クロネッカーのデルタ $\delta_{ij}$ を用いれば、$I = [\delta_{ij}]$ と書ける。ただし $\delta_{ij} = \begin{cases} 1 & (i=j) \\ 0 & (i \neq j) \end{cases}$ である)
  - Example 2.4-2 (単位行列を掛ける：$I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ である。$A = \begin{pmatrix} 2 & 5 \\ -1 & 3 \end{pmatrix}$ に $I_2$ を右から掛けると、 $AI_2 = \begin{pmatrix} 2 \cdot 1 + 5 \cdot 0 & 2 \cdot 0 + 5 \cdot 1 \\ -1 \cdot 1 + 3 \cdot 0 & -1 \cdot 0 + 3 \cdot 1 \end{pmatrix} = A$ となり、$A$ は変わらない)
  - Theorem 2.4-2 (単位行列の性質：任意の $m \times n$ 行列 $A$ に対して以下が成り立つ。 $A I_n = A$；$I_m A = A$；特に $A$ が $n$ 次正方行列ならば、$AI = IA = A$ である（積について可換になる）)
  - Proof ($I_n = [\delta_{ij}]$ を使うと、$AI_n$ の $(i, j)$ 成分は $\sum_{k=1}^{n} a_{ik}\, \delta_{kj} = a_{ij}$ である)

- **3. 対角行列**
  - Definition 2.4-3 (対角行列：正方行列 $A = [a_{ij}]$ において、$i \neq j$ ならば $a_{ij} = 0$ であるとき、 $A$ を対角行列（diagonal matrix）という。 $D = \begin{pmatrix} d_1 & 0 & \cdots & 0 \\ 0 & d_2 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & d_n \end{pmatrix}$ 対角成分が $d_1, \dots, d_n$ の対角行列を $\mathrm{diag}(d_1, d_2, \dots, d_n)$ と書く)
  - Example 2.4-3 (対角行列の積：$D_1 = \mathrm{diag}(2, -1)$、$D_2 = \mathrm{diag}(3, 4)$ とすると、 $D_1 D_2 = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} 3 & 0 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 6 & 0 \\ 0 & -4 \end{pmatrix}$ となり、積は対角成分どうしを掛けた $\mathrm{diag}(6, -4)$ である。一般に $\mathrm{diag}(d_1, \dots, d_n)\,\mathrm{diag}(e_1, \dots, e_n) = \mathrm{diag}(d_1 e_1, \dots, d_n e_n)$ が成り立つ。実際、$(i, j)$ 成分 $\displaystyle \sum_k (D_1)_{ik} (D_2)_{kj}$ で $0$ でない可能性があるのは $k = i = j$ の項だけである。単位行列 $I_n = \mathrm{diag}(1, \dots, 1)$ と、$n$ 次の零行列 $O_n = \mathrm{diag}(0, \dots, 0)$ も対角行列である)
  - Remark (スカラー行列：対角行列の中でも特に対角成分がすべて等しいもの（$kI$ の形）をスカラー行列（scalar matrix）といいます)

---

## Chapter 3: 連立1次方程式とガウスの消去法
**テーマ:** 行基本変形、掃き出し法、解の存在と個数

### §3.1 連立1次方程式の行列表現
**内容:** $Ax = b$の形式、拡大係数行列

- **1. 連立1次方程式の行列表現**
  - Definition 3.1-1 (連立1次方程式：$n$ 個の未知数 $x_1, x_2, \dots, x_n$ に関する $m$ 本の一次方程式の組 $\begin{cases} a_{11}x_1 + a_{12}x_2 + \cdots + a_{1n}x_n = b_1 \\ a_{21}x_1 + a_{22}x_2 + \cdots + a_{2n}x_n = b_2 \\ \vdots \\ a_{m1}x_1 + a_{m2}x_2 + \cdots + a_{mn}x_n = b_m \end{cases}$ において、以下の行列とベクトルを定義する。 $A = \begin{pmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{m1} & \cdots & a_{mn} \end{pmatrix}, \quad \mathbf{x} = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} b_1 \\ \vdots \\ b_m \end{pmatrix}$ このとき、上記の連立方程式は行列の積を用いて次のように表現できる。 $A\mathbf{x} = \mathbf{b}$ $A$: 係数行列（coefficient matrix）；$\mathbf{x}$: 未知数ベクトル（vector of unknowns）；$\mathbf{b}$: 定数項ベクトル（constant vector）； $A\mathbf{x} = \mathbf{b}$ を満たすベクトル $\mathbf{x} \in \mathbb{R}^n$ を、この連立1次方程式の解（solution）といい、解全体の集合を解集合という)
  - Example 3.1-1 (次の連立方程式を行列の形 $A\mathbf{x} = \mathbf{b}$ で表せ。 $\begin{cases} 2x + 3y = 5 \\ 4x - y = -2 \end{cases}$ 解．未知数は $x, y$ なので $\mathbf{x} = \begin{pmatrix} x \\ y \end{pmatrix}$ とおく。係数行列 $A$ と定数項ベクトル $\mathbf{b}$ は以下のようになる。 $\begin{pmatrix} 2 & 3 \\ 4 & -1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 5 \\ -2 \end{pmatrix}$)

- **2. 拡大係数行列**
  - Definition 3.1-2 (拡大係数行列：係数行列 $A$ の右側に定数項ベクトル $\mathbf{b}$ を付け加えた $m \times (n+1)$ 行列 $\tilde{A} = [A \mid \mathbf{b}] = \begin{pmatrix} a_{11} & \cdots & a_{1n} & b_1 \\ \vdots & \ddots & \vdots & \vdots \\ a_{m1} & \cdots & a_{mn} & b_m \end{pmatrix}$ を拡大係数行列（augmented matrix）という。（区切り線は説明のために書くことがあるが、数学的には単なる行列である）)
  - Example 3.1-2 (次の連立方程式の拡大係数行列を書け。 $\begin{cases} x + 2y - z = 4 \\ 3x - y + 5z = 2 \\ -2x + 4z = 0 \end{cases}$ 解． 3つ目の式に $y$ が含まれていないこと（係数が0であること）に注意する。 $\tilde{A} = \begin{pmatrix} 1 & 2 & -1 & 4 \\ 3 & -1 & 5 & 2 \\ -2 & 0 & 4 & 0 \end{pmatrix}$)
  - Remark (方程式の操作と行の操作：連立方程式を解く操作（式を何倍かする、式どうしを足し引きする、式の順番を入れ替える）は、この拡大係数行列に対する操作（行の変形）として完全に記述できます。たとえば「1本目の式の3倍を2本目の式から引く」は、「第1行の3倍を第2行から引く」ことです)

### §3.2 行基本変形と階段行列
**内容:** 3種の行基本変形、行階段形、簡約行階段形

- **1. 行基本変形**
  - Definition 3.2-1 (行基本変形：行列の行に対して行う以下の3種類の操作を行基本変形（elementary row operations）という。行の入れ替え（Row swapping） $R_i \leftrightarrow R_j$ ；ある行を $c$ 倍する（Scalar multiplication, $c \neq 0$） $R_i \leftarrow c R_i$ ；ある行に他の行の $c$ 倍を加える（Adding a multiple of one row to another） $R_i \leftarrow R_i + c R_j$)
  - Example 3.2-1 (行基本変形の具体例：行の入れ替え: 1行目と2行目を入れ替える。 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \xrightarrow{R_1 \leftrightarrow R_2} \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$ ；ある行を定数倍: 1行目を3倍する。 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \xrightarrow{R_1 \leftarrow 3R_1} \begin{pmatrix} 3 & 6 \\ 3 & 4 \end{pmatrix}$ ；ある行に他の行の定数倍を加える: 2行目に1行目の $-3$ 倍を加える（$3$ を消去する操作）。 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \xrightarrow{R_2 \leftarrow R_2 - 3R_1} \begin{pmatrix} 1 & 2 \\ 3-3(1) & 4-3(2) \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 0 & -2 \end{pmatrix}$)
  - Proposition 3.2-1 (行基本変形と解の保存：連立1次方程式 $A\mathbf{x} = \mathbf{b}$ の拡大係数行列に行基本変形を1回行って得られる拡大係数行列を $[A' \mid \mathbf{b}']$ とする。このとき、2つの方程式の解集合は一致する。 $\{\mathbf{x} \mid A\mathbf{x} = \mathbf{b}\} = \{\mathbf{x} \mid A'\mathbf{x} = \mathbf{b}'\}$ 行基本変形を何回行っても同様である)
  - Proof (第 $i$ 行が表す式を $L_i(\mathbf{x}) = b_i$ と書く。ここで $L_i(\mathbf{x}) = a_{i1}x_1 + \cdots + a_{in}x_n$ である。まず「$\mathbf{x}$ がもとの方程式の解ならば、変形後の方程式の解でもある」ことを示す)

- **2. 階段行列**
  - Definition 3.2-2 (行階段形・簡約行階段形：以下の条件を満たす行列を行階段形（Row Echelon Form, REF）という：すべての成分が0である行（零行）は、一番下にある。；各行の最初の非ゼロ成分（主成分またはピボット）は、その上の行の主成分より右側にある。；（主成分の下の成分はすべて0である）；さらに以下の条件も満たすとき、簡約行階段形（Reduced Row Echelon Form, RREF）という：各行の主成分はすべて $1$ である。；主成分を含む列において、主成分以外の成分はすべて $0$ である)
  - Example 3.2-2 (階段形の例：行階段形 (REF): $\begin{pmatrix} \mathbf{2} & 3 & 4 & 5 \\ 0 & \mathbf{1} & -2 & 3 \\ 0 & 0 & 0 & \mathbf{5} \\ 0 & 0 & 0 & 0 \end{pmatrix}$ 主成分（太字）が右下がりに並んでいる。簡約行階段形 (RREF): $\begin{pmatrix} \mathbf{1} & 0 & 3 & 0 \\ 0 & \mathbf{1} & -2 & 0 \\ 0 & 0 & 0 & \mathbf{1} \\ 0 & 0 & 0 & 0 \end{pmatrix}$ 主成分はすべて1で、その上下は0になっている)
  - Theorem 3.2-1 (簡約化の一意性：任意の行列は、行基本変形を有限回行って簡約行階段形に変形できる。しかも、得られる簡約行階段形は、変形の手順によらずただ一つに定まる)
  - Proof (存在. 行列 $A$ の行数 $m$ に関する帰納法で、まず行階段形に変形できることを示す。 $A = O$ ならすでに簡約行階段形である。そうでないとき、$0$ でない成分を含む最も左の列を第 $p$ 列とする)
  - Remark (行階段形は一意ではない：一意なのは簡約行階段形だけで、途中の行階段形は手順によって変わります)

### §3.3 ガウスの消去法
**内容:** 掃き出し法による連立方程式の解法

- **1. ガウスの消去法のアルゴリズム**
  - Proposition 3.3-1 (ガウスの消去法：拡大係数行列を作る: 与えられた連立方程式から行列 $[A \mid \mathbf{b}]$ を作る。；前進消去（Forward Elimination）: 1列目から順に見ていく。；0でない成分を持つ行を選び、一番上に持ってくる（行の入れ替え）。；その成分（主成分）を使って、それより下の行の成分をすべて0にする（$R_i - c R_1$）。；次の列・次の行へ進み、同様の操作を繰り返して行階段形にする。；；後退代入（Backward Substitution）: 一番下の行から順に見ていく。；主成分を1にする（定数倍）。；その主成分を使って、それより上の行の成分をすべて0にする。；これを繰り返して簡約行階段形にする。；；解の読み取り: 変形後の行列から、対応する方程式を書き下して解を得る。；この手順は有限回の行基本変形で終わり、拡大係数行列を簡約行階段形に変える。さらに、手順 4 で書き下した方程式の解集合は、もとの連立方程式の解集合と一致する)
  - Proof (手順 2 では、各列について主成分の下の成分を $0$ にする操作を高々 $m$ 回行い、列は高々 $n + 1$ 本なので、有限回で終わる。手順 3 も同様である。手順 2・3 が行階段形を経て簡約行階段形を与えることは、Theorem 3.2-1 の存在の証明で述べた操作と同じである)
  - Remark (簡約行階段形からの解の読み取り：簡約行階段形では、主成分を含む列に対応する未知数は、各行にちょうど1回ずつ係数 $1$ で現れます。そのため、各行の式を「主成分の未知数 = 定数−（主成分を含まない列の未知数の1次式）」と書き直せます)

- **2. 計算例**
  - Example 3.3-1 (次の連立方程式をガウスの消去法で解け。 $\begin{cases} x + 2y + z = 3 \\ 2x + 5y - z = -4 \\ 3x - 2y - z = 5 \end{cases}$ 解．拡大係数行列を作る。 $\begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 5 & -1 & -4 \\ 3 & -2 & -1 & 5 \end{pmatrix}$ Step 1: 1列目の消去 1行目の $x$ の係数「1」を使って、2行目と3行目の $x$ を消す。 $R_2 \leftarrow R_2 - 2R_1$ $R_3 \leftarrow R_3 - 3R_1$ $\xrightarrow{R_2-2R_1, R_3-3R_1} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 1 & -3 & -10 \\ 0 & -8 & -4 & -4 \end{pmatrix}$ Step 2: 2列目の消去 2行目の $y$ の係数「1」を使って、3行目の $y$ を消す。 $R_3 \leftarrow R_3 + 8R_2$ $\xrightarrow{R_3+8R_2} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 1 & -3 & -10 \\ 0 & 0 & -28 & -84 \end{pmatrix}$ Step 3: 簡約化（後退代入） 3行目を $-28$ で割って $z$ の係数を1にする)

### §3.4 解の存在と個数
**内容:** 階数による解なし・一意・不定の分類

- **1. 階数（Rank）**
  - Definition 3.4-1 (階数：行列 $A$ を行基本変形によって行階段形に変形したとき、その主成分（0でない成分）を持つ行の数（非零行の数）を行列 $A$ の階数（rank）といい、 $\mathrm{rank}(A)$ または $\mathrm{rk}(A)$ と表す。※行階段形そのものは変形の手順によって異なりうるが、非零行の数は手順によらない。実際、行階段形の各行を主成分で割り、主成分の上の成分を第3種の変形で消すと、非零行の数を変えずに簡約行階段形になる。 Theorem 3.2-1 より、この簡約行階段形は $A$ だけで決まるので、非零行の数も $A$ だけで決まる)
  - Example 3.4-1 (階数の計算：次の行列の階数を求めよ。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{pmatrix}$ 解．行基本変形を行う。 $\begin{pmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} \quad (R_2-2R_1, R_3-3R_1)$ 非零行は1つだけなので、$\mathrm{rank}(A) = 1$)

- **2. 解の存在と一意性**
  - Theorem 3.4-1 (ルシェ＝カペリの定理：未知数 $n$ 個の連立1次方程式 $A\mathbf{x} = \mathbf{b}$ について、次の3つが成り立つ。各項目の解の様子は、それぞれの右の階数の条件と同値である。解が存在しない（不能） $\mathrm{rank}(A) < \mathrm{rank}([A \mid \mathbf{b}])$ ；解が一意に存在する（一意解） $\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}]) = n$ ；解が無数に存在する（不定） $\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}]) < n$ このとき、自由度（任意定数の数）は $n - \mathrm{rank}(A)$ となる)
  - Proof (拡大係数行列 $[A \mid \mathbf{b}]$ を簡約行階段形 $[R \mid \mathbf{c}]$ に変形する。 Theorem 3.2-1 の証明の準備で述べたとおり、同じ変形で $A$ は $R$ に変わり、$R$ も簡約行階段形である。 $r = \mathrm{rank}(A)$ を $R$ の非零行の数とする)
  - Example 3.4-2 (不能：解が存在しない場合：次の連立方程式を解け。 $\begin{cases} x + y = 1 \\ x + y = 2 \end{cases}$ 解．拡大係数行列を行基本変形する。 $\begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 2 \end{pmatrix} \xrightarrow{R_2 - R_1} \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ $A$ の階数は $\mathrm{rank}(A) = 1$。拡大係数行列 $[A|b]$ の階数は $\mathrm{rank}([A|b]) = 2$。 $\mathrm{rank}(A) < \mathrm{rank}([A|b])$ となるため、この方程式の解は存在しない（不能）。（第2行目が $0x + 0y = 1$ という矛盾を表している）)
  - Example 3.4-3 (一意解：ただ一つの解が存在する場合：次の連立方程式を解け。 $\begin{cases} x + y = 3 \\ x - y = 1 \end{cases}$ 解．拡大係数行列を行基本変形する。 $\begin{pmatrix} 1 & 1 & 3 \\ 1 & -1 & 1 \end{pmatrix} &\xrightarrow{R_2 - R_1} \begin{pmatrix} 1 & 1 & 3 \\ 0 & -2 & -2 \end{pmatrix} \\ &\xrightarrow{-\frac{1}{2}R_2} \begin{pmatrix} 1 & 1 & 3 \\ 0 & 1 & 1 \end{pmatrix}$ $\mathrm{rank}(A) = 2, \mathrm{rank}([A|b]) = 2$。未知数の数 $n=2$ と一致するため、解はただ一つ存在する。後退代入により、$y=1$。これより $x+1=3 \Rightarrow x=2$。よって、$(x, y) = (2, 1)$)
  - Example 3.4-4 (不定：無数の解が存在する場合：次の連立方程式を解け。 $\begin{cases} x + y + z = 3 \\ x - y + z = 1 \end{cases}$ 解．拡大係数行列を行基本変形する。 $\begin{pmatrix} 1 & 1 & 1 & 3 \\ 1 & -1 & 1 & 1 \end{pmatrix} &\xrightarrow{R_2 - R_1} \begin{pmatrix} 1 & 1 & 1 & 3 \\ 0 & -2 & 0 & -2 \end{pmatrix} \\ &\xrightarrow{-\frac{1}{2}R_2} \begin{pmatrix} 1 & 1 & 1 & 3 \\ 0 & 1 & 0 & 1 \end{pmatrix}$ $\mathrm{rank}(A) = 2, \mathrm{rank}([A|b]) = 2$。未知数の数 $n=3$ に対し、$2 < 3$ なので不定（解は無数に存在）。自由度は $3 - 2 = 1$。変形後の第2式より $y = 1$。第1式は $x + 1 + z = 3 \Rightarrow x = 2 - z$。任意定数 $t$ を用いて $z = t$ とおくと、次のようになる。 $\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 2-t \\ 1 \\ t \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix} + t\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$)
  - Remark (同次方程式と一次独立：定数項がすべて $0$ の方程式 $A\mathbf{x} = \mathbf{0}$ を同次方程式（斉次（せいじ）方程式）といいます)

---

## Chapter 4: 行列式
**テーマ:** $2\times 2$・$3\times 3$の行列式、余因子展開、クラメルの公式、置換による定義

### §4.1 $2\times 2$行列式の定義
**内容:** 定義と幾何学的意味（面積）

- **1. 2次行列式**
  - Definition 4.1-1 (2次の行列式：$2 \times 2$ 行列 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ に対して、その行列式（determinant）を次のように定義し、$\det(A)$ や $|A|$ で表す。 $\det(A) = |A| = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$)
  - Example 4.1-1 (次の行列の行列式を求めよ。 (1) $A = \begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$ (2) $B = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ 解． (1) $\det(A) = 3 \cdot 2 - 1 \cdot 5 = 6 - 5 = 1$ (2) $\det(B) = 1 \cdot 4 - 2 \cdot 2 = 4 - 4 = 0$)

- **2. 幾何学的意味（符号付き面積）**
  - Theorem 4.1-1 (行列式と面積：2つのベクトル $\mathbf{a} = \begin{pmatrix} a \\ c \end{pmatrix}, \mathbf{b} = \begin{pmatrix} b \\ d \end{pmatrix}$ が張る平行四辺形の面積 $S$ は、これらを列ベクトルとして並べた行列 $A = [\mathbf{a}, \mathbf{b}]$ の行列式の絶対値に等しい。 $S = |\det(A)| = |ad - bc|$ ただし、$\mathbf{a}, \mathbf{b}$ が同じ直線上にあって平行四辺形がつぶれるときは、$S = 0$ とみなす)
  - Proof ($\mathbf{a}$ または $\mathbf{b}$ が零ベクトルのときは、両辺とも $0$ である。そうでないとき、$\mathbf{a}, \mathbf{b}$ のなす角を $\theta$ とする)
  - Remark (行列式の符号と向き（符号付き面積：行列式の符号は、$\mathbf{a}$ から $\mathbf{b}$ へ、なす角 $\theta$ だけ回る向きを表します。反時計回りなら正、時計回りなら負です。このため $\det(A)$ は符号付き面積とも呼ばれます)
  - Example 4.1-2 (2点 $A(3, 1), B(1, 2)$ と原点 $O$ を頂点とする三角形 $OAB$ の面積を求めよ。解．三角形 $OAB$ の面積は、$\overrightarrow{OA}, \overrightarrow{OB}$ が張る平行四辺形の面積の半分である。 $\overrightarrow{OA} = \begin{pmatrix} 3 \\ 1 \end{pmatrix}, \quad \overrightarrow{OB} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$ より、三角形の面積は次のようになる。 $\frac{1}{2} \left| \det \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix} \right| &= \frac{1}{2} |3 \cdot 2 - 1 \cdot 1| \\ &= \frac{1}{2} |6 - 1| = \frac{5}{2}.$)

### §4.2 $3\times 3$行列式
**内容:** サラスの方法による計算

- **1. 3次行列式とサラスの方法**
  - Definition 4.2-1 (3次の行列式：$3 \times 3$ 行列 $A = [a_{ij}]$ の行列式は、次の式で定義される。 $|A| = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{12}a_{21}a_{33} - a_{11}a_{23}a_{32}$ この式は項数が6つあり複雑に見えるが、図形的な覚え方（サラスの方法）がある)
  - Remark (サラスの方法（Sarrus' rule：行列の成分を斜めに掛けて足し引きする覚え方です)
  - Example 4.2-1 (次の行列の行列式を求めよ。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$ 解．サラスの方法に従って計算する。プラスの項： $1 \cdot 5 \cdot 9 = 45$ $2 \cdot 6 \cdot 7 = 84$ $3 \cdot 4 \cdot 8 = 96$ マイナスの項： $3 \cdot 5 \cdot 7 = 105$ $2 \cdot 4 \cdot 9 = 72$ $1 \cdot 6 \cdot 8 = 48$ これらを合わせると： $|A| = (45 + 84 + 96) - (105 + 72 + 48)$ $|A| = 225 - 225 = 0$)
  - Remark (行どうしに一次関係があるときの行列式：Example 4.2-1 の行列は、第2行から第1行を引いても、第3行から第2行を引いても $(3, 3, 3)$ になります。したがって（第1行）$-\,2$（第2行）$+$（第3行）$= \mathbf{0}$ となり、3つの行ベクトルは一次従属です)

- **2. 練習問題**
  - Example 4.2-2 (次の行列式を計算せよ。 $B = \begin{pmatrix} 2 & 0 & 1 \\ 3 & 4 & 2 \\ 1 & 5 & 3 \end{pmatrix}$ 解． $|B| = 2 \cdot 4 \cdot 3 + 0 \cdot 2 \cdot 1 + 1 \cdot 3 \cdot 5 - (1 \cdot 4 \cdot 1 + 0 \cdot 3 \cdot 3 + 2 \cdot 2 \cdot 5) = (24 + 0 + 15) - (4 + 0 + 20) = 39 - 24 = 15$)

### §4.3 一般の行列式と余因子展開
**内容:** 任意の$n\times n$行列式への拡張

- **1. 余因子展開（一般の行列式）**
  - Definition 4.3-1 (余因子：$n \times n$ 行列 $A$ の第 $i$ 行と第 $j$ 列を取り除いてできる $(n-1) \times (n-1)$ 行列を $M_{ij}$ とし、その行列式 $|M_{ij}|$ を $a_{ij}$ の小行列式（minor）という。また、これに符号 $(-1)^{i+j}$ をつけた値 $C_{ij} = (-1)^{i+j} |M_{ij}|$ を $a_{ij}$ の余因子（cofactor）という。符号は市松模様になります： $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$)

- **2. 具体例と補足**
  - Example 4.3-1 (小行列式と余因子：$A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$ の $a_{12} = 2$ について、第1行と第2列を取り除くと $M_{12} = \begin{pmatrix} 4 & 6 \\ 7 & 9 \end{pmatrix}, \qquad |M_{12}| = 36 - 42 = -6$ である。$1 + 2 = 3$ は奇数なので、余因子は $C_{12} = (-1)^{3} \cdot (-6) = 6$ である。小行列式と余因子は符号が異なりうる)
  - Definition 4.3-2 (n 次の行列式：$1 \times 1$ 行列 $(a)$ の行列式を $a$ とする。 $n \geq 2$ のとき、$(n-1)$ 次の行列式がすでに定義されているとして、$n \times n$ 行列 $A$ の行列式を、第1行の成分と余因子を使って次で定める。 $|A| = \det(A) = \sum_{j=1}^{n} a_{1j} C_{1j} = a_{11}C_{11} + \cdots + a_{1n}C_{1n}$ これを第1行に沿った余因子展開（cofactor expansion、ラプラス展開）という。 $n = 2, 3$ のとき、この定義は Definition 4.1-1、4.2-1 と一致する)
  - Example 4.3-2 (余因子展開による計算：次の行列の行列式を、第1行で展開して求めよ。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$ 解． $|A| = &\ 1 \cdot C_{11} + 2 \cdot C_{12} + 3 \cdot C_{13} \\ = &\ 1 \cdot (-1)^{1+1} \begin{vmatrix} 5 & 6 \\ 8 & 9 \end{vmatrix} \\ & + 2 \cdot (-1)^{1+2} \begin{vmatrix} 4 & 6 \\ 7 & 9 \end{vmatrix} \\ & + 3 \cdot (-1)^{1+3} \begin{vmatrix} 4 & 5 \\ 7 & 8 \end{vmatrix} \\ = &\ 1(45-48) - 2(36-42) + 3(32-35) \\ = &\ -3 + 12 - 9 = 0$ サラスの方法で求めた Example 4.2-1 の値と一致する)
  - Theorem 4.3-1 (余因子展開：$n \times n$ 行列 $A$ の行列式 $|A|$ は、任意の行または列に沿って展開できる。すなわち、任意の $i, j$ について次が成り立つ。第 $i$ 行での展開： $|A| = \sum_{j=1}^n a_{ij} C_{ij} = a_{i1}C_{i1} + a_{i2}C_{i2} + \dots + a_{in}C_{in}$ 第 $j$ 列での展開： $|A| = \sum_{i=1}^n a_{ij} C_{ij} = a_{1j}C_{1j} + a_{2j}C_{2j} + \dots + a_{nj}C_{nj}$)
  - Proof (この定理の証明には、行列式を成分から直接書き下す公式が必要なので、次の§4.4 で置換を導入してから行う。行についての展開は Theorem 4.4-1 で示す)
  - Remark (0 の多い行・列を選ぶ：余因子展開はどの行・列で行っても結果は同じなので、「0が多く含まれる行（または列）」を選んで展開するのが鉄則です。成分が $0$ の項 $0 \cdot C_{ij}$ は、余因子を計算する必要がないため、手間を大幅に省けます)
  - Example 4.3-3 (0の多い行での展開：次の行列式を求めよ。 $B = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 0 & 2 & 0 & 0 \\ 5 & 6 & 7 & 8 \\ 9 & 0 & 1 & 2 \end{pmatrix}$ 解．第2行に0が3つあるので、第2行で展開する。 $|B| &= 0 \cdot C_{21} + 2 \cdot C_{22} + 0 \cdot C_{23} + 0 \cdot C_{24} \\ &= 2 \cdot (-1)^{2+2} \begin{vmatrix} 1 & 3 & 4 \\ 5 & 7 & 8 \\ 9 & 1 & 2 \end{vmatrix}$ 残った3次の行列式を、さらに第1行で展開する。 $\begin{vmatrix} 1 & 3 & 4 \\ 5 & 7 & 8 \\ 9 & 1 & 2 \end{vmatrix} &= 1(14 - 8) - 3(10 - 72) \\ &\quad + 4(5 - 63) \\ &= 6 + 186 - 232 = -40$ よって次を得る。 $|B| = 2 \cdot (-40) = -80$)

### §4.4 置換と行列式
**内容:** 置換と符号の定義、置換の和による行列式の定義と余因子展開との一致

- **1. 置換とその符号**
  - Definition 4.4-1 (置換：$\{1, 2, \ldots, n\}$ からそれ自身への全単射 $\sigma$ を、$n$ 文字の置換（permutation）という。その全体を $S_n$ と書く。置換の元の個数は $n!$ である。2つの文字 $p, q$ だけを入れ替える置換を互換（transposition）といい、$(p\; q)$ と書く)
  - Example 4.4-1 (3文字の置換：$\sigma(1) = 2$、$\sigma(2) = 3$、$\sigma(3) = 1$ を、値を並べて $231$ と書く。$S_3$ の元は $123, 132, 213, 231, 312, 321$ の6個である。このうち $213, 321, 132$ が互換である)
  - Definition 4.4-2 (置換の符号：$i < j$ かつ $\sigma(i) > \sigma(j)$ となる組 $(i, j)$ を、$\sigma$ の転倒（inversion）という。転倒の個数を $\mathrm{inv}(\sigma)$ とし、次の値を $\sigma$ の符号（signature、sign）という。$\mathrm{sgn}(\sigma)$、$\varepsilon(\sigma)$ などと書く。 $\mathrm{sgn}(\sigma) = (-1)^{\mathrm{inv}(\sigma)}$ 符号が $1$ の置換を偶置換、$-1$ の置換を奇置換という)
  - Example 4.4-2 (符号の計算：$231$ の転倒は、$2$ と $1$、$3$ と $1$ の2組である。よって $\mathrm{sgn} = 1$ である。$321$ の転倒は3組なので $\mathrm{sgn} = -1$ である)
  - Lemma 4.4-1 (互換と符号：$\sigma \in S_n$ と互換 $\tau = (p\; q)$ に対し、次が成り立つ。 $\mathrm{sgn}(\sigma \circ \tau) = - \mathrm{sgn}(\sigma)$)
  - Proof ($\sigma \circ \tau$ の値の並びは、$\sigma$ の並びの $p$ 番目と $q$ 番目を入れ替えたものである。まず隣り合う2つ（$q = p + 1$）を入れ替えると、その2つの間の転倒の有無が反転し、他の組は変わらない。よって転倒数は $1$ だけ増減する)

- **2. 置換による行列式の公式**
  - Definition 4.4-3 (置換の和：$n \times n$ 行列 $A = (a_{ij})$ に対し、次の和を $D(A)$ とおく。 $D(A) = \sum_{\sigma \in S_n} \mathrm{sgn}(\sigma)\, a_{1 \sigma(1)} a_{2 \sigma(2)} \cdots a_{n \sigma(n)}$)
  - Example 4.4-3 (2次と3次：$n = 2$ では $\sigma = 12, 21$ なので $D(A) = a_{11} a_{22} - a_{12} a_{21}$ である。$n = 3$ では、偶置換 $123, 231, 312$ が正の3項を、奇置換 $132, 213, 321$ が負の3項を与え、サラスの方法と一致する)
  - Theorem 4.4-1 (置換の公式と行列式：任意の正方行列 $A$ と任意の行番号 $i$ について、次が成り立つ。 $D(A) = \sum_{j = 1}^{n} a_{ij} C_{ij}$ ここで $C_{ij}$ の中の小行列式は $D$ で計算する。したがって $D(A)$ は行列式 $|A|$ に等しく、どの行で余因子展開しても同じ値になる)
  - Proof ($D(A)$ の項を、$\sigma(i) = j$ の値ごとに分ける。$\sigma(i) = j$ である項の和は $a_{ij}$ でくくれる。残りの積は、第 $i$ 行と第 $j$ 列を除いた行列 $M_{ij}$ から、行も列も重ならないように選んだものである。符号を調べる)
  - Proposition 4.4-1 (列についての公式：次が成り立つ。 $D(A) = \sum_{\sigma \in S_n} \mathrm{sgn}(\sigma)\, a_{\sigma(1) 1} \cdots a_{\sigma(n) n}$ 特に $D({}^t A) = D(A)$ である)
  - Proof (積 $a_{1 \sigma(1)} \cdots a_{n \sigma(n)}$ を、第2の添字の順に並べ替えると $a_{\sigma^{-1}(1) 1} \cdots a_{\sigma^{-1}(n) n}$ となる)
  - Remark (定義の選び方：多くの教科書は、置換の和 $D(A)$ を行列式の定義とします。計算には余因子展開や掃き出し法が便利で、理論には置換の公式が便利です。項は $n!$ 個あるので、大きな行列の計算にこの公式を直接使うことはありません)

### §4.5 行列式の性質
**内容:** 多重線形性、交代性、積の法則

- **1. 行列式の基本的な性質**
  - Theorem 4.5-1 (転置行列の行列式：正方行列を転置しても、行列式の値は変わらない。 $\det({}^t A) = \det(A)$)
  - Proof (Theorem 4.4-1 より、行列式は置換の和 $D$ に等しい。Proposition 4.4-1 より $D({}^t A) = D(A)$ なので、$\det({}^t A) = \det(A)$ である)
  - Theorem 4.5-2 (多重線形性と交代性：$n$ 次の正方行列の行列式は、行に関して次の性質を持つ。列についても同様である。定数倍: ある1つの行を $c$ 倍すると、行列式も $c$ 倍になる。；和の分解: ある1つの行が2つの行ベクトルの和 $\mathbf{u} + \mathbf{v}$ のとき、行列式は、その行を $\mathbf{u}$ にした行列式と $\mathbf{v}$ にした行列式の和になる（他の行は共通）。；交代性: 2つの行を入れ替えると、行列式の符号は反転する。；たとえば $2 \times 2$ 行列では、それぞれ次のようになる。 $\begin{vmatrix} c a_1 & c a_2 \\ b_1 & b_2 \end{vmatrix} = c \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}$ $&\begin{vmatrix} a_1+a'_1 & a_2+a'_2 \\ b_1 & b_2 \end{vmatrix} \\ &\quad = \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix} + \begin{vmatrix} a'_1 & a'_2 \\ b_1 & b_2 \end{vmatrix}$ $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = - \begin{vmatrix} c & d \\ a & b \end{vmatrix}$)
  - Proof (Theorem 4.4-1 より、行列式を置換の和で表す)
  - Proposition 4.5-1 (行列式が 0 になる場合と変わらない操作：$A$ を正方行列とする。 (1) $A$ の2つの行が等しければ、次が成り立つ。 $\det(A) = 0$ (2) $A$ のある行に、別の行の定数倍を加えても、行列式の値は変わらない。 (3) $A$ のある行がすべて $0$ ならば、$\det(A) = 0$ である。列についても同様である)
  - Proof ((1) 等しい2つの行を入れ替えても行列は変わらないが、Theorem 4.5-2 の 3 より行列式の符号は反転する。よって $\det(A) = -\det(A)$ であり、$\det(A) = 0$ である)

- **2. 対角行列・三角行列**
  - Definition 4.5-1 (対角行列・三角行列：正方行列 $A = [a_{ij}]$ について、次のように呼ぶ。対角行列 (diagonal matrix): 対角成分以外の成分がすべて $0$ である行列（Definition 2.4-3）。；上三角行列 (upper triangular matrix): 対角成分より下の成分がすべて $0$、すなわち $i > j$ ならば $a_{ij} = 0$ である行列。；下三角行列 (lower triangular matrix): 対角成分より上の成分がすべて $0$、すなわち $i < j$ ならば $a_{ij} = 0$ である行列)
  - Example 4.5-1 (三角行列：$U = \begin{pmatrix} 2 & 1 & 5 \\ 0 & 3 & -1 \\ 0 & 0 & 4 \end{pmatrix}, \qquad L = \begin{pmatrix} 1 & 0 & 0 \\ 7 & -2 & 0 \\ 3 & 6 & 5 \end{pmatrix}$ $U$ は上三角行列、$L$ は下三角行列である。${}^t U$ は下三角行列になる。対角行列は、上三角行列でも下三角行列でもある。行階段形（Definition 3.2-2）の正方行列は上三角行列である)
  - Theorem 4.5-3 (三角行列の行列式：対角行列、上三角行列、下三角行列の行列式は、その対角成分の積に等しい。 $\det(A) = a_{11} a_{22} \cdots a_{nn}$)
  - Proof (次数 $n$ に関する帰納法で示す。$n = 1$ では明らかである。 $A$ が上三角行列のとき、第1列について余因子展開をする（Theorem 4.3-1）。$a_{21} = \dots = a_{n1} = 0$ なので、 $\det(A) = a_{11} C_{11} = a_{11} |M_{11}|$ となる)
  - Theorem 4.5-4 (行列の積と行列式：$A, B$ を $n$ 次の正方行列とする。積の行列式は、行列式の積に等しい。 $\det(AB) = \det(A) \det(B)$)
  - Proof ($B$ の第 $k$ 行を $\mathbf{b}_k$ と書く。積の定義より、$AB$ の第 $i$ 行は $\displaystyle \sum_{k=1}^{n} a_{ik} \mathbf{b}_k$ である)
  - Remark (和の行列式は行列式の和ではない：$\det(A + B)$ は一般に $\det A + \det B$ と一致しません。たとえば $A = B = I_2$ とすると、$\det(A + B) = \det(2I_2) = 4$ ですが、$\det A + \det B = 2$ です)
  - Example 4.5-2 (性質を利用した計算：次の行列式を工夫して計算せよ。 $A = \begin{pmatrix} 2024 & 2025 & 2026 \\ 2025 & 2026 & 2027 \\ 1 & 2 & 3 \end{pmatrix}$ 解．そのまま展開すると計算が大変だが、ある行に他の行の定数倍を加えても行列式は変わらないこと（Proposition 4.5-1 (2)）を利用する。第2行から第1行を引く： $|A| = \begin{vmatrix} 2024 & 2025 & 2026 \\ 1 & 1 & 1 \\ 1 & 2 & 3 \end{vmatrix}$ さらに、第1行から第3行の2000倍などを引いて数字を小さくしてもよいが、ここで第3行から第2行を引くと： $|A| = \begin{vmatrix} 2024 & 2025 & 2026 \\ 1 & 1 & 1 \\ 0 & 1 & 2 \end{vmatrix}$ ここで余因子展開などを用いてもよいが、さらに第1行から（第2行 $\times$ 2024）を引くと： $|A| = \begin{vmatrix} 0 & 1 & 2 \\ 1 & 1 & 1 \\ 0 & 1 & 2 \end{vmatrix}$ 第1行と第3行が同じになったので、Proposition 4.5-1 (1) より行列式は $0$ である)

### §4.6 クラメルの公式
**内容:** 行列式を用いた連立方程式の解法

- **1. クラメルの公式**
  - Theorem 4.6-1 (クラメルの公式：$n$ 元連立1次方程式 $A\mathbf{x} = \mathbf{b}$ において、係数行列 $A$ の行列式が $|A| \neq 0$ ならば、解 $\mathbf{x} = {}^t(x_1, \dots, x_n)$ は一意に定まり、以下の式で与えられる。 $x_j = \frac{|A_j|}{|A|} \quad (j=1, 2, \dots, n)$ ここで $A_j$ は、行列 $A$ の第 $j$ 列を定数項ベクトル $\mathbf{b}$ に置き換えた行列である。 $A_j = [\mathbf{a}_1, \dots, \mathbf{a}_{j-1}, \mathbf{b}, \mathbf{a}_{j+1}, \dots, \mathbf{a}_n]$)
  - Proof (解の存在と一意性. $A$ を行基本変形で簡約行階段形 $R$ にする。 1回の行基本変形で行列式は、行の入れ替えなら $-1$ 倍、行の $c$ 倍（$c \neq 0$）なら $c$ 倍になり、第3種なら変わらない（Theorem 4.5-2、Proposition 4.5-1 (2)）)

- **2. 具体例と補足**
  - Example 4.6-1 (クラメルの公式による解法：次の連立方程式をクラメルの公式を用いて解け。 $\begin{cases} 2x + 3y = 7 \\ 5x - y = 9 \end{cases}$ 解．まず係数行列 $A$ の行列式を計算する。 $|A| = \begin{vmatrix} 2 & 3 \\ 5 & -1 \end{vmatrix} = 2(-1) - 3 \cdot 5 = -2 - 15 = -17$ 次に、$x$ に対応する行列式 $|A_1|$ を計算する（第1列を定数項 $\begin{pmatrix} 7 \\ 9 \end{pmatrix}$ に置き換える）。 $|A_1| = \begin{vmatrix} 7 & 3 \\ 9 & -1 \end{vmatrix} = 7(-1) - 3 \cdot 9 = -7 - 27 = -34$ 次に、$y$ に対応する行列式 $|A_2|$ を計算する（第2列を定数項に置き換える）。 $|A_2| = \begin{vmatrix} 2 & 7 \\ 5 & 9 \end{vmatrix} = 2 \cdot 9 - 7 \cdot 5 = 18 - 35 = -17$ よって、 $x = \frac{|A_1|}{|A|} = \frac{-34}{-17} = 2, y = \frac{|A_2|}{|A|} = \frac{-17}{-17} = 1$ 解は $(x, y) = (2, 1)$)
  - Remark (計算量の比較：$n$ 変数の連立方程式を解くとき、ガウスの消去法で必要な掛け算・割り算の回数は、およそ $n^3$ に比例する程度です)

---

## Chapter 5: 逆行列
**テーマ:** 正則条件、公式と掃き出し法による計算

### §5.1 逆行列の定義と存在条件
**内容:** 正則行列、$\det A \ne 0$との関係

- **1. 逆行列の定義**
  - Definition 5.1-1 (正則行列と逆行列：$n \times n$ 正方行列 $A$ に対して、 $AX = XA = I$ を満たす $n \times n$ 行列 $X$ が存在するとき、$A$ は正則（regular, invertible、可逆）であるという。この $X$ を $A$ の逆行列（inverse matrix）と呼び、$A^{-1}$ で表す（Theorem 5.1-1 で示すように、$X$ はただ一つである）。正則でない正方行列を特異行列（singular matrix）という)
  - Example 5.1-1 (逆行列であることの確認：$A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$、$X = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$ とすると、 $AX &= \begin{pmatrix} 6 - 5 & -2 + 2 \\ 15 - 15 & -5 + 6 \end{pmatrix} = I, \\ XA &= \begin{pmatrix} 6 - 5 & 3 - 3 \\ -10 + 10 & -5 + 6 \end{pmatrix} = I$ なので、$A$ は正則で $A^{-1} = X$ である。一方、零行列 $O_2$ は、どんな $X$ に対しても $O_2 X = O_2 \neq I$ なので特異行列である)
  - Theorem 5.1-1 (逆行列の一意性：行列 $A$ が正則であるとき、その逆行列 $A^{-1}$ はただ一つ存在する)
  - Proof ($X$ と $Y$ がともに $A$ の逆行列であると仮定する。すなわち、$AX = XA = I$ かつ $AY = YA = I$ が成り立つとする。このとき、 $X = XI = X(AY) = (XA)Y = IY = Y$ より、$X = Y$ でなければならない。したがって、逆行列はただ一つに定まる)

- **2. 逆行列の存在条件**
  - Theorem 5.1-2 (正則条件：$n \times n$ 行列 $A$ が正則である（逆行列を持つ）ための必要十分条件は、次が成り立つことである。 $\det(A) \neq 0$)
  - Proof ($(\Rightarrow)$ $A$ が正則なら $AA^{-1} = I$ である。両辺の行列式をとると、Theorem 4.5-4 と 4.5-3 より $|A||A^{-1}| = |I| = 1$ となる。よって $|A| \neq 0$ である)
  - Example 5.1-2 (次の行列は正則か判定せよ。 (1) $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ (2) $B = \begin{pmatrix} 2 & 4 \\ 3 & 6 \end{pmatrix}$ 解． (1) 行列式は $2 \cdot 3 - 1 \cdot 5 = 6 - 5 = 1 \neq 0$。よって正則であり、逆行列を持つ。 (2) 行列式は $2 \cdot 6 - 4 \cdot 3 = 12 - 12 = 0$。よって特異行列であり、逆行列を持たない)
  - Remark (正則性の言い換え：$n$ 次正方行列 $A$ について、行列式が $0$ でないこと、階数が $n$ に等しいこと、方程式 $A\mathbf{x} = \mathbf{0}$ の解が零ベクトルだけであること、列ベクトルが一次独立であることは、どれも同じ性質の言い換えです)

### §5.2 公式による逆行列の計算
**内容:** $2\times 2$の公式、余因子行列を使った方法

- **1. 2次正方行列の逆行列公式**
  - Proposition 5.2-1 (2次逆行列の公式：$2 \times 2$ 行列 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ が $ad-bc \neq 0$ のとき、その逆行列は次の式で与えられる。 $A^{-1} = \frac{1}{ad-bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ 覚え方: 主対角成分 $(a, d)$ を入れ替え、副対角成分 $(b, c)$ の符号を反転させ、行列式の逆数をかける)
  - Proof (右辺の行列を $X$ とおき、積を計算する)
  - Example 5.2-1 (次の行列の逆行列を求めよ。 $A = \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix}$ 解．まず行列式を計算する。 $|A| = 3 \cdot 2 - 5 \cdot 1 = 6 - 5 = 1$ よって逆行列が存在し、公式より $A^{-1} = \frac{1}{1} \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix} = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$ 検算として、$A$ に掛けると単位行列になることを確かめる。 $AA^{-1} &= \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix} \\ &= \begin{pmatrix} 6-5 & -15+15 \\ 2-2 & -5+6 \end{pmatrix} = I$)

- **2. 余因子行列による一般公式**
  - Definition 5.2-1 (余因子行列：行列 $A$ の各成分 $a_{ij}$ を余因子 $C_{ij}$ に置き換えて転置した行列 ${}^t C$ を、$A$ の余因子行列（adjugate matrix）といい、$\tilde{A}$ や $\text{adj}(A)$ で表す。 $\tilde{A} = \begin{pmatrix} C_{11} & C_{21} & \dots \\ C_{12} & C_{22} & \dots \\ \vdots & \vdots & \ddots \end{pmatrix}$ 注意: 余因子の添字 $(i, j)$ が転置されている。 $C_{ij}$ は $(j, i)$ 成分の位置に来る)
  - Example 5.2-2 (2次の余因子行列：$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ の余因子は、$1 \times 1$ の小行列式に符号を付けて $C_{11} = d$、$C_{12} = -c$、$C_{21} = -b$、$C_{22} = a$ である。これを転置して並べると、次のようになる。 $\tilde{A} = \begin{pmatrix} C_{11} & C_{21} \\ C_{12} & C_{22} \end{pmatrix} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ これは Proposition 5.2-1 の公式に現れた行列である)
  - Theorem 5.2-1 (逆行列の一般公式：任意の $n$ 次正方行列 $A$ について、次が成り立つ。 $A\tilde{A} = \tilde{A}A = |A|\, I$ 特に $|A| \neq 0$ のとき、$A$ は正則で、逆行列は次式で与えられる。 $A^{-1} = \frac{1}{|A|} \tilde{A}$)
  - Proof ($A\tilde{A}$ の $(i, k)$ 成分は、$\tilde{A}$ の $(j, k)$ 成分が $C_{kj}$ であることから、 $(A\tilde{A})_{ik} = \sum_{j=1}^{n} a_{ij} C_{kj}$ である)
  - Example 5.2-3 (3次逆行列：次の行列の逆行列を求めよ。 $B = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 2 \\ 2 & 0 & 1 \end{pmatrix}$ 解．まず行列式を求める（サラスの方法）。 $|B| = 1 + 8 + 0 - 0 - 0 - 0 = 9$ 次に各余因子 $C_{ij}$ を求める。 $C_{11} = 1, C_{12} = 4, C_{13} = -2$ $C_{21} = -2, C_{22} = 1, C_{23} = 4$ $C_{31} = 4, C_{32} = -2, C_{33} = 1$ これらを並べて転置した余因子行列を作り、$1/9$ 倍する。 $B^{-1} = \frac{1}{9} \begin{pmatrix} 1 & -2 & 4 \\ 4 & 1 & -2 \\ -2 & 4 & 1 \end{pmatrix}$)
  - Remark (手計算での使い分け：$3 \times 3$ の場合でも余因子を9個計算するのは大変です。 2次では Proposition 5.2-1 の公式が最も速く、3次以上の手計算では、次節で紹介する「掃き出し法」の方が計算ミスが少なく済みます)

### §5.3 掃き出し法による逆行列の計算
**内容:** $[A|I] \to [I|A^{-1}]$の手順

- **1. 掃き出し法による逆行列の計算**
  - Proposition 5.3-1 (掃き出し法の手順：$n \times n$ 行列 $A$ の右側に単位行列 $I$ を並べた $n \times 2n$ の拡大行列 $[A | I]$ を作る。この拡大行列に行基本変形を行い、左側の $A$ を単位行列 $I$ に変形する。 $[A \mid I] \longrightarrow [I \mid B]$ このように変形できることは $A$ が正則であることと同値であり、そのとき右側に現れた行列 $B$ が逆行列 $A^{-1}$ である)
  - Proof (行基本変形は左からの積. 1つの行基本変形を単位行列 $I_n$ に行って得られる行列を $E$ とする。行基本変形は、新しい第 $i$ 行を「もとの行の決まった一次結合」にする操作で、その係数は変形の種類だけで決まる)

- **2. 具体例と補足**
  - Example 5.3-1 (次の行列の逆行列を掃き出し法で求めよ。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ 1 & 0 & 8 \end{pmatrix}$ 解．拡大行列 $[A | I]$ を作り、行基本変形を行う)
  - Remark (逆行列が存在しないときの見分け方：もし変形の途中で左側の行列のある行がすべて0になってしまい、単位行列にできない場合は、もとの行列 $A$ は正則ではない（逆行列を持たない）ことを意味します)

---

## Chapter 6: 固有値と固有ベクトル
**テーマ:** 特性方程式、固有空間の計算、対角化

### §6.1 固有値・固有ベクトルとは何か
**内容:** 直感的導入、$Av = \lambda v$の意味

- **1. 固有値・固有ベクトルの定義**
  - Definition 6.1-1 (固有値・固有ベクトル：$n \times n$ 行列 $A$ に対して、 $\mathbf{0}$ でないベクトル $\mathbf{x}$ とスカラー $\lambda$ が存在して、 $A\mathbf{x} = \lambda \mathbf{x}$ を満たすとき、$\lambda$ を $A$ の固有値（eigenvalue）、 $\mathbf{x}$ を $\lambda$ に対する固有ベクトル（eigenvector）という。注意: $\mathbf{x} = \mathbf{0}$ は定義より除外される（$A\mathbf{0} = \lambda \mathbf{0}$ はどんな $\lambda$ でも成り立ってしまうため）。一方、固有値 $\lambda$ が $0$ になることはありうる)

- **2. 具体例と補足**
  - Example 6.1-1 (幾何学的意味：次の行列 $A$ とベクトル $\mathbf{x}$ について考える。 $A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}, \quad \mathbf{x} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ $A$ を $\mathbf{x}$ に掛けると、 $A\mathbf{x} = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 3 \\ 0 \end{pmatrix} = 3 \begin{pmatrix} 1 \\ 0 \end{pmatrix} = 3\mathbf{x}$ となり、$\mathbf{x}$ は向きを変えずに長さが3倍になっている。よって、$\lambda = 3$ は固有値であり、$\mathbf{x} = {}^t(1, 0)$ はその固有ベクトルである。同様に $A\,{}^t(0, 1) = {}^t(0, 1)$ なので、$1$ も固有値である)
  - Remark (固有ベクトルの定数倍：例えば上の例では $\mathbf{x}' = {}^t(2, 0)$ も $A\mathbf{x}' = 3\mathbf{x}'$ を満たすため、固有値3に対する固有ベクトルです)

### §6.2 特性方程式と固有値の計算
**内容:** $\det(A - \lambda I) = 0$の解法

- **1. 特性方程式の導出**
  - Definition 6.2-1 (特性方程式：$n \times n$ 行列 $A$ に対し、$\lambda$ についての方程式 $\det(A - \lambda I) = 0$ を $A$ の特性方程式（characteristic equation）または固有方程式といい、左辺の多項式 $\phi_A(\lambda) = \det(A - \lambda I)$ を特性多項式（固有多項式）という。上で見たとおり、$A$ の固有値は特性方程式の解である)
  - Example 6.2-1 (次の行列の固有値を求めよ。 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ 解．特性方程式 $\det(A - \lambda I) = 0$ を解く。 $A - \lambda I &= \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix} - \lambda \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} \\ &= \begin{pmatrix} 4-\lambda & 1 \\ 2 & 3-\lambda \end{pmatrix}$ 行列式を計算すると、 $\det(A - \lambda I) = (4-\lambda)(3-\lambda) - 1 \cdot 2 = \lambda^2 - 7\lambda + 12 - 2 = \lambda^2 - 7\lambda + 10 = (\lambda - 2)(\lambda - 5)$ よって、特性方程式 $(\lambda - 2)(\lambda - 5) = 0$ より、固有値は $\lambda = 2, 5$)
  - Example 6.2-2 (重解を持つ場合：次の行列の固有値を求めよ。 $B = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}$ 解．特性方程式 $\det(B - \lambda I) = 0$ を解く。 $\det(B - \lambda I) = (3-\lambda)(1-\lambda) - (-1) \cdot 1 = \lambda^2 - 4\lambda + 3 + 1 = \lambda^2 - 4\lambda + 4 = (\lambda - 2)^2$ よって $(\lambda - 2)^2 = 0$ より、固有値は $\lambda = 2$ （重解）)
  - Remark (三角行列の固有値：対角行列や三角行列の固有値は、その対角成分と一致します)

- **2. 固有値とトレース・行列式の関係**
  - Definition 6.2-2 (トレース：$n$ 次正方行列 $A = (a_{ij})$ の対角成分の総和を、$A$ のトレース（trace）または跡（せき）といい、 $\operatorname{tr}(A)$、$\operatorname{tr} A$、$\operatorname{Tr}(A)$ などで表す。 $\operatorname{tr}(A) = a_{11} + a_{22} + \dots + a_{nn} = \sum_{i=1}^n a_{ii}$)
  - Example 6.2-3 (トレースの計算：Example 6.2-1 の行列 $A$ では $\operatorname{tr}(A) = 4 + 3 = 7$ である。また、次の3次の行列 $C$ では、対角成分だけを足して $\operatorname{tr}(C) = 1 + 5 + (-2) = 4$ となる。対角成分以外の成分は、トレースに影響しない。 $C = \begin{pmatrix} 1 & 7 & 0 \\ 3 & 5 & 9 \\ -4 & 6 & -2 \end{pmatrix}$)
  - Theorem 6.2-1 (解と係数の関係：$n \times n$ 行列 $A$ の固有値を、複素数の範囲で重解を重複度の数だけ並べて $\lambda_1, \lambda_2, \dots, \lambda_n$ とすると、次の関係が成り立つ。 $\sum_{i=1}^n \lambda_i = \operatorname{tr}(A), \prod_{i=1}^n \lambda_i = \det(A)$ すなわち、固有値の総和はトレースに等しく、固有値の総積は行列式に等しい)
  - Proof (特性多項式 $\phi_A(\lambda) = \det(A - \lambda I)$ を、置換による公式（Theorem 4.4-1）で展開する。 $A - \lambda I$ の $(i, j)$ 成分は、$i = j$ のとき $a_{ii} - \lambda$、$i \neq j$ のとき $a_{ij}$ である)
  - Example 6.2-4 (固有値の検算：Example 6.2-1 の行列 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ の固有値は $2, 5$ であった。和: $2 + 5 = 7$。一方 $\operatorname{tr}(A) = 4 + 3 = 7$ で、一致する。；積: $2 \cdot 5 = 10$。一方 $\det(A) = 12 - 2 = 10$ で、一致する。； Example 6.2-2 の行列 $B$ でも、固有値を重複度の数だけ並べた $2, 2$ について、和 $4 = \operatorname{tr}(B)$、積 $4 = \det(B)$ が成り立つ)

### §6.3 固有ベクトルの計算
**内容:** 固有空間、連立方程式を解く手順

- **1. 固有ベクトルの計算手順**

- **2. 具体例と補足**
  - Example 6.3-1 (Example 6.2-1 で求めた固有値 $\lambda = 2, 5$ について、行列 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ のそれぞれの固有ベクトルを求めよ。解． (i) $\lambda = 2$ のとき $(A - 2I)\mathbf{x} = \mathbf{0}$ を解く。 $A - 2I &= \begin{pmatrix} 4-2 & 1 \\ 2 & 3-2 \end{pmatrix} \\ &= \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}$ 方程式は $\begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$。整理すると $2x + y = 0$ となる（2つの式は同じ）。よって $y = -2x$。 $x = c_1$（定数）とおくと、 $\mathbf{x} = \begin{pmatrix} c_1 \\ -2c_1 \end{pmatrix} = c_1 \begin{pmatrix} 1 \\ -2 \end{pmatrix} \quad (c_1 \neq 0)$ これが $\lambda = 2$ に対する固有ベクトルである。代表元として $\mathbf{p}_1 = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$ を選ぶことが多い。 (ii) $\lambda = 5$ のとき $(A - 5I)\mathbf{x} = \mathbf{0}$ を解く)
  - Example 6.3-2 (重解を持つ場合：Example 6.2-2 の行列 $B = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}$ の固有ベクトルを求めよ。（固有値は $\lambda = 2$ （重解）のみであった。）解． $(B - 2I)\mathbf{x} = \mathbf{0}$ を解く。 $B - 2I &= \begin{pmatrix} 3-2 & -1 \\ 1 & 1-2 \end{pmatrix} \\ &= \begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}$ 方程式は $\begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$。整理すると $x - y = 0 \iff x = y$ となる。 $x = c$（定数）とおくと、 $\mathbf{x} = \begin{pmatrix} c \\ c \end{pmatrix} = c \begin{pmatrix} 1 \\ 1 \end{pmatrix} \quad (c \neq 0)$ よって固有ベクトルは $\mathbf{p} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ の定数倍のみである。この例のように、固有値が重解であっても、一次独立な固有ベクトルが1本しか取れない場合がある。このとき行列は対角化できない（Theorem 6.4-1）)
  - Example 6.3-3 (重解で独立な固有ベクトルが複数とれる場合：次の行列の固有ベクトルを求めよ。 $C = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}$ 解．この行列は対角行列なので、対角成分がそのまま固有値になる（§6.2 の備考「三角行列の固有値」）。固有値は $\lambda = 2$ （重解）、$3$。 (i) $\lambda = 2$ のとき $(C - 2I)\mathbf{x} = \mathbf{0}$ を解く。 $C - 2I = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ 方程式は $0x + 0y + z = 0 \Rightarrow z = 0$。 $x, y$ には制約がないため、自由に値をとれる。 $x = c_1, y = c_2$（定数）とおくと、 $\mathbf{x} &= \begin{pmatrix} c_1 \\ c_2 \\ 0 \end{pmatrix} \\ &= c_1 \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} + c_2 \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ ただし $(c_1, c_2) \neq (0, 0)$ である。よって、一次独立な固有ベクトルとして以下の2つがとれる。 $\mathbf{p}_1 = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}, \quad \mathbf{p}_2 = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ このように、重解であっても一次独立な固有ベクトルが重複度と同じ本数だけ取れる場合もある)
  - Remark (解が零ベクトルだけになったときは計算ミス：固有ベクトルを求める際、もし方程式の解が「$\mathbf{x} = \mathbf{0}$ のみ」になってしまったら計算ミスです)

### §6.4 対角化
**内容:** 対角化の手順、対角化可能な条件

- **1. 対角化とは**
  - Definition 6.4-1 (対角化：$n \times n$ 行列 $A$ に対して、ある正則行列 $P$ と対角行列 $D$ が存在して $P^{-1}AP = D$ となるとき、$A$ は対角化可能（diagonalizable）であるという。このような $P$ を求めて $A$ を $D$ に変形することを、$A$ の対角化という)
  - Example 6.4-1 (対角化の確認：$A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$、$P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ とする。 $\det P = 1 \neq 0$ なので $P$ は正則で、$P^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$ である。計算すると $AP &= \begin{pmatrix} 1 & 3 \\ 0 & 3 \end{pmatrix}, \\ P^{-1}AP &= \begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}$ となり、$A$ は対角化可能である。なお、対角行列 $D$ は $P = I$ とすれば $I^{-1}DI = D$ なので、それ自身が対角化可能である)

- **2. 対角化の手順**
  - Theorem 6.4-1 (対角化可能の条件と対角化の方法：$n \times n$ 行列 $A$ が対角化可能であるための必要十分条件は、 $A$ が $n$ 本の一次独立な固有ベクトルを持つことである。さらに、一次独立な固有ベクトル $\mathbf{p}_1, \dots, \mathbf{p}_n$ の固有値をそれぞれ $\lambda_1, \dots, \lambda_n$ とし、 $P &= [\mathbf{p}_1, \dots, \mathbf{p}_n], \\ D &= \begin{pmatrix} \lambda_1 & & 0 \\ & \ddots & \\ 0 & & \lambda_n \end{pmatrix}$ とおくと、$P$ は正則であり、次が成り立つ。 $P^{-1}AP = D$)
  - Proof (まず準備として、$n$ 本の列ベクトルを並べた行列 $P = [\mathbf{p}_1, \dots, \mathbf{p}_n]$ について、「$\mathbf{p}_1, \dots, \mathbf{p}_n$ が一次独立 $\iff$ $P$ が正則」を示す)
  - Example 6.4-2 (Example 6.2-1, 6.3-1 の行列 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ を対角化せよ。解．これまでの計算結果より、固有値 $\lambda_1 = 2$ に対する固有ベクトル $\mathbf{p}_1 = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$、固有値 $\lambda_2 = 5$ に対する固有ベクトル $\mathbf{p}_2 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ が得られている。これらを並べて行列 $P$ を作る。 $P = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix}$ $\det P = 1 - (-2) = 3 \neq 0$ なので $P$ は正則であり、$\mathbf{p}_1, \mathbf{p}_2$ は一次独立である。逆行列を求めると（Theorem 5.2-1）、 $P^{-1} = \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}$ これを用いて $P^{-1}AP$ を計算すると、 $AP &= \begin{pmatrix} 2 & 5 \\ -4 & 5 \end{pmatrix}, \\ P^{-1}AP &= \frac{1}{3} \begin{pmatrix} 6 & 0 \\ 0 & 15 \end{pmatrix} \\ &= \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$ となり、対角成分に固有値 $2, 5$ が並ぶ対角行列になることが確認できる)

- **3. 対角化の応用：行列の $k$ 乗**
  - Example 6.4-3 (行列の k 乗：Example 6.4-2 の行列 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ について、$A^k$ を求めよ。解． Example 6.4-2 より $P^{-1}AP = D = \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$ であり、 $P = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix}$、$P^{-1} = \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}$ であった。よって $A^k &= P D^k P^{-1} \\ &= \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix} \begin{pmatrix} 2^k & 0 \\ 0 & 5^k \end{pmatrix} \cdot \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}$ これを計算する)
  - Remark (対角化できない行列：$J = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ を考えます。特性方程式は $(1 - \lambda)^2 = 0$ なので、固有値は $1$（重解）だけです)
