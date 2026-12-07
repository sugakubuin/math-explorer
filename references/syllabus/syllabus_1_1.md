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
  - Example 1.1-1 (以下はいずれも列ベクトルの例です。 $\mathbf{a} = \begin{pmatrix} 3 \\ -1 \end{pmatrix} \in \mathbb{R}^2, \qquad \mathbf{b} = \begin{pmatrix} 1 \\ 0 \\ -2 \end{pmatrix} \in \mathbb{R}^3, \qquad \mathbf{c} = \begin{pmatrix} 2 \\ 5 \\ 0 \\ -3 \end{pmatrix} \in \mathbb{R}^4.$ $\mathbf{a} &= \begin{pmatrix} 3 \\ -1 \end{pmatrix} \in \mathbb{R}^2, \\ \mathbf{b} &= \begin{pmatrix} 1 \\ 0 \\ -2 \end{pmatrix} \in \mathbb{R}^3, \\ \mathbf{c} &= \begin{pmatrix} 2 \\ 5 \\ 0 \\ -3 \end{pmatrix} \in \mathbb{R}^4.$ $\mathbf{a}$ は第1成分が $3$、第2成分が $-1$ の2次元ベクトルです。 $\mathbf{c}$ のような4次元以上のベクトルは「矢印」として図示できませんが、定義は全く同様に成立します)
  - Remark (行ベクトル：成分を横に並べたものを行ベクトルといいます： $\mathbf{a}^\top = \begin{pmatrix} a_1 & a_2 & \cdots & a_n \end{pmatrix}.$ 本テキストでは特に断りがない限り「ベクトル」は列ベクトルを指します)
  - Definition 1.1-2 (零ベクトル：全成分が $0$ のベクトル $\mathbf{0} = \begin{pmatrix} 0 \\ 0 \\ \vdots \\ 0 \end{pmatrix}$ を零ベクトル（zero vector）という)
  - Definition 1.1-3 (ベクトルの相等：$\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ に対し、全ての $i = 1, 2, \ldots, n$ について $a_i = b_i$ が成り立つとき、$\mathbf{a} = \mathbf{b}$ と書き、 $\mathbf{a}$ と $\mathbf{b}$ は等しいという)
  - Example 1.1-2 (次の等式が成り立つように実数 $x, y$ を定めよ。 $\begin{pmatrix} x + y \\ 2x - y \end{pmatrix} = \begin{pmatrix} 5 \\ 1 \end{pmatrix}$ 解. Definition 1.1-3 より成分ごとに等式が成立すればよいので、 $x + y = 5, \qquad 2x - y = 1.$ 2式を足すと $3x = 6$、したがって $x = 2, \ y = 3$)
  - Remark (矢印の始点は任意：ベクトルは向きと大きさのみで決まります。したがって、矢印の始点を原点に置く必要はなく、平行移動しても同じベクトルを表します。これはベクトルの「自由さ」を表す重要な性質です。ただし本テキストでは計算を明快にするため、原点始点の表示を標準とします)

### §1.2 ベクトルの演算
**内容:** 和・差・スカラー倍の定義と計算

- **1. ベクトルの和と差**
  - Definition 1.2-1 (ベクトルの和・差：$\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ を $\mathbf{a} = \begin{pmatrix} a_1 \\ a_2 \\ \vdots \\ a_n \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} b_1 \\ b_2 \\ \vdots \\ b_n \end{pmatrix}$ とする。このとき和 $\mathbf{a} + \mathbf{b}$ および差 $\mathbf{a} - \mathbf{b}$ を次で定める： $\mathbf{a} + \mathbf{b} = \begin{pmatrix} a_1 + b_1 \\ a_2 + b_2 \\ \vdots \\ a_n + b_n \end{pmatrix}, \qquad \mathbf{a} - \mathbf{b} = \begin{pmatrix} a_1 - b_1 \\ a_2 - b_2 \\ \vdots \\ a_n - b_n \end{pmatrix}.$ すなわち、対応する成分どうしを足す（引く）ことで和（差）を計算する)
  - Remark (次元の一致：和・差は同じ次元のベクトル同士にしか定義されません。たとえば $\mathbb{R}^2$ のベクトルと $\mathbb{R}^3$ のベクトルを足すことはできません)
  - Example 1.2-1 (次の計算をせよ。 $\mathbf{a} = \begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 1 \\ 4 \\ -3 \end{pmatrix}$ （1） $\mathbf{a} + \mathbf{b}$ （2） $\mathbf{a} - \mathbf{b}$ 解． $(1)\quad \mathbf{a} + \mathbf{b} = \begin{pmatrix} 3+1 \\ -1+4 \\ 2+(-3) \end{pmatrix} = \begin{pmatrix} 4 \\ 3 \\ -1 \end{pmatrix}.$ $(2)\quad \mathbf{a} - \mathbf{b} = \begin{pmatrix} 3-1 \\ -1-4 \\ 2-(-3) \end{pmatrix} = \begin{pmatrix} 2 \\ -5 \\ 5 \end{pmatrix}.$)

- **2. スカラー倍**
  - Definition 1.2-2 (スカラー倍：$\mathbf{a} \in \mathbb{R}^n$ および実数（スカラー）$c \in \mathbb{R}$ に対し、スカラー倍 $c\mathbf{a}$ を次で定める： $c\mathbf{a} = c \begin{pmatrix} a_1 \\ a_2 \\ \vdots \\ a_n \end{pmatrix} = \begin{pmatrix} c a_1 \\ c a_2 \\ \vdots \\ c a_n \end{pmatrix}.$ すなわち、各成分を $c$ 倍することでスカラー倍を計算する)
  - Remark (「スカラー」とは：線形代数では、ベクトルに対して「ただの実数」をスカラー（scalar）と呼んで区別します。本テキストの範囲ではスカラー $= \mathbb{R}$ の元と考えてください)
  - Example 1.2-2 ($\mathbf{a} = \begin{pmatrix} 2 \\ -3 \\ 1 \end{pmatrix}$ に対し、次を計算せよ。（1） $3\mathbf{a}$ （2） $-2\mathbf{a}$ （3） $0\mathbf{a}$ 解． $(1)\quad 3\mathbf{a} = \begin{pmatrix} 6 \\ -9 \\ 3 \end{pmatrix}, \qquad (2)\quad -2\mathbf{a} = \begin{pmatrix} -4 \\ 6 \\ -2 \end{pmatrix}, \qquad (3)\quad 0\mathbf{a} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} = \mathbf{0}.$ $&(1)\quad 3\mathbf{a} = \begin{pmatrix} 6 \\ -9 \\ 3 \end{pmatrix}, \\ &(2)\quad -2\mathbf{a} = \begin{pmatrix} -4 \\ 6 \\ -2 \end{pmatrix}, \\ &(3)\quad 0\mathbf{a} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} = \mathbf{0}.$ （3）は任意のベクトルを $0$ 倍すると零ベクトルになることを示しています)

- **3. 演算の基本性質**
  - Proposition 1.2-1 (ベクトル演算の基本性質：$\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{R}^n$、$\lambda, \mu \in \mathbb{R}$ に対し、以下が成り立つ。和の交換法則： $\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$；和の結合法則： $(\mathbf{a} + \mathbf{b}) + \mathbf{c} = \mathbf{a} + (\mathbf{b} + \mathbf{c})$；零ベクトルの性質： $\mathbf{a} + \mathbf{0} = \mathbf{a}$；逆ベクトルの性質： $\mathbf{a} + (-\mathbf{a}) = \mathbf{0}$；スカラー倍の分配法則 I： $\lambda(\mathbf{a} + \mathbf{b}) = \lambda\mathbf{a} + \lambda\mathbf{b}$；スカラー倍の分配法則 II： $(\lambda + \mu)\mathbf{a} = \lambda\mathbf{a} + \mu\mathbf{a}$；スカラー倍の結合法則： $(\lambda\mu)\mathbf{a} = \lambda(\mu\mathbf{a})$；スカラー $1$ の性質： $1 \cdot \mathbf{a} = \mathbf{a}$)
  - Proof (Definition 1.2-1 より、 $\mathbf{a} + \mathbf{b} = \begin{pmatrix} a_1 + b_1 \\ \vdots \\ a_n + b_n \end{pmatrix}.$ 実数の加法では $a_i + b_i = b_i + a_i$ が成り立つ（実数の交換法則）から、 $\begin{pmatrix} a_1 + b_1 \\ \vdots \\ a_n + b_n \end{pmatrix} = \begin{pmatrix} b_1 + a_1 \\ \vdots \\ b_n + a_n \end{pmatrix} = \mathbf{b} + \mathbf{a}.$)
  - Remark (これらの性質の重要性：Proposition 1.2-1 の性質 1〜8 は、$\mathbb{R}^n$ がベクトル空間の公理を満たすことを意味します)
  - Example 1.2-3 (次の式を計算せよ。 $3\left(\begin{pmatrix}1\\-2\\0\end{pmatrix} + \begin{pmatrix}2\\1\\3\end{pmatrix}\right) - 2\begin{pmatrix}4\\0\\-1\end{pmatrix}$ 解．まず括弧内の和を計算し、次にスカラー倍を施す。 $= 3\begin{pmatrix}3\\-1\\3\end{pmatrix} - 2\begin{pmatrix}4\\0\\-1\end{pmatrix} = \begin{pmatrix}9\\-3\\9\end{pmatrix} - \begin{pmatrix}8\\0\\-2\end{pmatrix} = \begin{pmatrix}1\\-3\\11\end{pmatrix}.$ Proposition 1.2-1 の性質 5〜7 を用いれば、スカラー倍を先に展開する方法でも同じ結果が得られます)

### §1.3 内積とノルム
**内容:** 内積の定義、ノルム（大きさ）、なす角

- **1. 内積**
  - Definition 1.3-1 (内積：$\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ に対し、内積（inner product）$\mathbf{a} \cdot \mathbf{b}$ を $\mathbf{a} \cdot \mathbf{b} = \sum_{i=1}^{n} a_i b_i = a_1 b_1 + a_2 b_2 + \cdots + a_n b_n$ と定める。内積の値は実数（スカラー）であることに注意する。 $\langle \mathbf{a}, \mathbf{b} \rangle$ と書く流儀もある)
  - Example 1.3-1 (次の内積を計算せよ。 $\mathbf{a} = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 4 \\ 2 \\ -1 \end{pmatrix}$ 解． $\mathbf{a} \cdot \mathbf{b} = 2 \cdot 4 + (-1) \cdot 2 + 3 \cdot (-1) = 8 - 2 - 3 = 3.$)
  - Proposition 1.3-1 (内積の基本性質：$\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{R}^n$、$\lambda \in \mathbb{R}$ に対し、以下が成り立つ。対称性： $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$；線形性 I： $(\mathbf{a} + \mathbf{b}) \cdot \mathbf{c} = \mathbf{a} \cdot \mathbf{c} + \mathbf{b} \cdot \mathbf{c}$；線形性 II： $(\lambda \mathbf{a}) \cdot \mathbf{b} = \lambda (\mathbf{a} \cdot \mathbf{b})$；正定値性： $\mathbf{a} \cdot \mathbf{a} \geq 0$、かつ $\mathbf{a} \cdot \mathbf{a} = 0 \iff \mathbf{a} = \mathbf{0}$)

- **2. ノルム**
  - Definition 1.3-2 (ノルム・大きさ：$\mathbf{a} \in \mathbb{R}^n$ に対し、ノルム（norm）または大きさ（magnitude）$\|\mathbf{a}\|$ を $\|\mathbf{a}\| = \sqrt{\mathbf{a} \cdot \mathbf{a}} = \sqrt{a_1^2 + a_2^2 + \cdots + a_n^2}$ と定める。$\mathbb{R}^2, \mathbb{R}^3$ ではこれは通常の意味でのベクトルの長さ（ユークリッド距離）に一致する)
  - Example 1.3-2 (次のベクトルのノルムを求めよ。（1） $\mathbf{a} = \begin{pmatrix} 3 \\ 4 \end{pmatrix} \in \mathbb{R}^2$ （2） $\mathbf{b} = \begin{pmatrix} 1 \\ -2 \\ 2 \end{pmatrix} \in \mathbb{R}^3$ （3） $\mathbf{c} = \begin{pmatrix} 1 \\ 1 \\ 1 \\ 1 \end{pmatrix} \in \mathbb{R}^4$ 解． $(1)\quad \|\mathbf{a}\| = \sqrt{3^2 + 4^2} = \sqrt{9+16} = \sqrt{25} = 5. (2)\quad \|\mathbf{b}\| = \sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{1+4+4} = \sqrt{9} = 3. (3)\quad \|\mathbf{c}\| = \sqrt{1^2+1^2+1^2+1^2} = \sqrt{4} = 2.$)
  - Proposition 1.3-2 (ノルムの基本性質：$\mathbf{a} \in \mathbb{R}^n$、$\lambda \in \mathbb{R}$ に対し、以下が成り立つ。 $\|\mathbf{a}\| \geq 0$、かつ $\|\mathbf{a}\| = 0 \iff \mathbf{a} = \mathbf{0}$；$\|\lambda \mathbf{a}\| = |\lambda| \, \|\mathbf{a}\|$；性質 2 の $|\lambda|$ は実数 $\lambda$ の絶対値である。たとえば $\lambda = -3$ のとき $\|-3\mathbf{a}\| = 3\|\mathbf{a}\|$ となり、ベクトルを $-3$ 倍しても長さは $3$ 倍になるだけで符号はつかない)
  - Definition 1.3-3 (単位ベクトル：ノルムが $1$ であるベクトル、すなわち $\|\mathbf{a}\| = 1$ を満たす $\mathbf{a}$ を単位ベクトル（unit vector）という。また、零ベクトルでない任意のベクトル $\mathbf{a}$ に対し、 $\hat{\mathbf{a}} = \frac{\mathbf{a}}{\|\mathbf{a}\|}$ は $\mathbf{a}$ と同じ向きを持つ単位ベクトルである。これを $\mathbf{a}$ を正規化（normalize）するという)
  - Example 1.3-3 ($\mathbf{a} = \begin{pmatrix} 1 \\ 2 \\ -2 \end{pmatrix}$ を正規化せよ。解．まず $\|\mathbf{a}\|$ を求める。 $\|\mathbf{a}\| = \sqrt{1^2 + 2^2 + (-2)^2} = \sqrt{1+4+4} = 3.$ したがって、 $\hat{\mathbf{a}} = \frac{1}{3}\begin{pmatrix}1\\2\\-2\end{pmatrix} = \begin{pmatrix}1/3\\2/3\\-2/3\end{pmatrix}.$ 確認：$\|\hat{\mathbf{a}}\| = \sqrt{(1/3)^2 + (2/3)^2 + (-2/3)^2} = \sqrt{1/9+4/9+4/9} = \sqrt{9/9} = 1$. 正しい)

- **3. 内積とノルムの関係——なす角**
  - Proposition 1.3-3 (内積となす角：零ベクトルでない $\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ のなす角を $\theta\ (0 \leq \theta \leq \pi)$ とすると、 $\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\| \, \|\mathbf{b}\| \cos\theta.$ 同値な表現として、 $\cos\theta = \frac{\mathbf{a} \cdot \mathbf{b}}{\|\mathbf{a}\| \, \|\mathbf{b}\|}.$)
  - Remark (直交の条件：Proposition 1.3-3 より、$\theta = 90^\circ$（すなわち $\cos\theta = 0$）のとき $\mathbf{a} \cdot \mathbf{b} = 0$ が成り立ちます)
  - Example 1.3-4 (次の2つのベクトルのなす角 $\theta$ を求めよ。 $\mathbf{a} = \begin{pmatrix} 1 \\ \sqrt{3} \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} \sqrt{3} \\ 1 \end{pmatrix}$ 解． $\mathbf{a} \cdot \mathbf{b} = 1 \cdot \sqrt{3} + \sqrt{3} \cdot 1 = 2\sqrt{3}.$ $\|\mathbf{a}\| = \sqrt{1 + 3} = 2, \qquad \|\mathbf{b}\| = \sqrt{3 + 1} = 2.$ $\cos\theta = \frac{2\sqrt{3}}{2 \cdot 2} = \frac{\sqrt{3}}{2}.$ $0 \leq \theta \leq \pi$ の範囲で $\cos\theta = \frac{\sqrt{3}}{2}$ を満たすのは $\theta = \frac{\pi}{6}\ (= 30^\circ)$ である)
  - Example 1.3-5 ($\mathbf{a} = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$ と直交するベクトルを $\mathbf{b} = \begin{pmatrix} x \\ 1 \\ 3 \end{pmatrix}$ の形で求めよ。解．直交条件 $\mathbf{a} \cdot \mathbf{b} = 0$ より、 $2x + 1 \cdot 1 + (-1) \cdot 3 = 0 \implies 2x - 2 = 0 \implies x = 1.$ したがって $\mathbf{b} = \begin{pmatrix}1\\1\\3\end{pmatrix}$)

### §1.4 重要な不等式と一次独立
**内容:** コーシー＝シュワルツの不等式、三角不等式、一次独立と一次従属

- **1. コーシー＝シュワルツの不等式**
  - Theorem 1.4-1 (コーシー＝シュワルツの不等式：任意の $\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ に対し、次の不等式が成り立つ。 $|\mathbf{a} \cdot \mathbf{b}| \leq \|\mathbf{a}\| \|\mathbf{b}\|$ 等号が成立するのは、$\mathbf{a}$ と $\mathbf{b}$ が平行（一方が他方の実数倍）であるときに限る。すなわち、ある実数 $k$ が存在して $\mathbf{b} = k\mathbf{a}$ または $\mathbf{a} = k\mathbf{b}$ となるときである)
  - Proof (任意の $t \in \mathbb{R}$ に対して、 $\|\mathbf{a} + t\mathbf{b}\|^2 \geq 0$ が成り立つことを利用する)
  - Remark (なす角との関係：前節で見た $\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\| \|\mathbf{b}\| \cos\theta$ を思い出せば、この不等式は $|\cos\theta| \leq 1$ という事実に対応しています)

- **2. 三角不等式**
  - Theorem 1.4-2 (三角不等式：任意の $\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ に対し、次の不等式が存在する。 $\|\mathbf{a} + \mathbf{b}\| \leq \|\mathbf{a}\| + \|\mathbf{b}\|$ 等号が成立するのは、$\mathbf{a}$ と $\mathbf{b}$ が同じ向きのとき（一方が他方の非負の実数倍）に限る)
  - Proof (両辺ともに正なので、2乗して比較する)

- **3. 一次独立と一次従属**
  - Definition 1.4-1 (一次独立：$k$ 個のベクトル $\mathbf{v}_1, \dots, \mathbf{v}_k$ について、以下の式（一次関係式）が成立するのが、係数がすべて $0$ のとき（$c_1 = \dots = c_k = 0$）に限る場合、これらのベクトルは一次独立（linearly independent）であるという。 $c_1 \mathbf{v}_1 + \dots + c_k \mathbf{v}_k = \mathbf{0}$ 逆に、係数がすべて $0$ でなくてもこの式が成り立つ場合（少なくとも一つの $c_i \neq 0$ が存在する場合）、これらのベクトルは一次従属（linearly dependent）であるという)
  - Remark (直感的な意味：一次従属: あるベクトルが、他のベクトルの一次結合（線形結合）で表せる状態)
  - Example 1.4-1 ($\mathbb{R}^2$ において、次のベクトルの組は一次独立か？ $\mathbf{a} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \mathbf{b} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ ； $\mathbf{c} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \mathbf{d} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$ ；解． (1) $c_1 \mathbf{a} + c_2 \mathbf{b} = \mathbf{0}$ とおくと、 $\begin{pmatrix} c_1 \\ c_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ より $c_1 = 0, c_2 = 0$。よって一次独立。 (2) $\mathbf{d} = 2\mathbf{c}$ であるから、$2\mathbf{c} - \mathbf{d} = \mathbf{0}$。係数が $(2, -1)$ であり、すべて $0$ ではない。よって一次従属)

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
  - Remark (記法：$m \times n$ 行列全体の集合を $M_{m,n}(\mathbb{R})$ や $\mathbb{R}^{m \times n}$ と表します。また、行列 $A$ の成分を略記して $A = [a_{ij}]$ と書くこともあります)
  - Example 2.1-1 (次の行列の型（$m \times n$）と、指定された成分を答えよ。 $A = \begin{pmatrix} 2 & 0 & -1 \\ 3 & 5 & 4 \end{pmatrix}$ (1) 行列 $A$ の型 (2) $(1, 3)$ 成分 $a_{13}$ (3) $(2, 2)$ 成分 $a_{22}$ 解． (1) 縦に2行、横に3列並んでいるので、$2 \times 3$ 行列である。 (2) 1行目の3列目にある数は $-1$ なので、$a_{13} = -1$。 (3) 2行目の2列目にある数は $5$ なので、$a_{22} = 5$)

- **2. 行列の相等**
  - Definition 2.1-2 (行列の相等：2つの行列 $A, B$ が等しい（$A = B$）とは、以下が成り立つことをいう： $A$ と $B$ の型（サイズ）が同じである。；すべての対応する成分が等しい。（任意の $i, j$ について $a_{ij} = b_{ij}$）)
  - Example 2.1-2 (次の等式を満たす $x, y, z$ を求めよ。 $\begin{pmatrix} x+y & 2 \\ 3 & z \end{pmatrix} = \begin{pmatrix} 4 & 2 \\ 3 & x-y \end{pmatrix}$ 解．対応する成分を比較すると： $(1, 1)$ 成分: $x + y = 4$ ...①；$(1, 2)$ 成分: $2 = 2$ （自明）；$(2, 1)$ 成分: $3 = 3$ （自明）；$(2, 2)$ 成分: $z = x - y$ ...②；未知数が3つで式が2つなので解は一意に定まらないように見えるが、ここでは例えば $x=3, y=1$ とすれば①を満たす。このとき②より $z = 3 - 1 = 2$。（注：問題設定として $x, y$ が一意に定まる条件が不足しているが、行列の相等の例としては成分比較を行うことを理解できれば良い）※修正：通常の問題では $x, y$ が求まる連立方程式になることが多いです。例えば $(1,2)$ 成分が $x-y$ で右辺が $2$ なら連立方程式として解けます)

- **3. 特別な行列**
  - Definition 2.1-3 (正方行列：行の数と列の数が等しい行列、すなわち $n \times n$ 行列を $n$ 次の正方行列（square matrix of order $n$）という。 $A = \begin{pmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nn} \end{pmatrix}$ このとき、成分 $a_{11}, a_{22}, \dots, a_{nn}$ を対角成分（diagonal elements）という)

### §2.2 行列の演算
**内容:** 和・スカラー倍・積の定義と計算

- **1. 和・差・スカラー倍**
  - Definition 2.2-1 (行列の和・差・スカラー倍：$A = [a_{ij}], B = [b_{ij}]$ を同じ型の $m \times n$ 行列とし、$k$ を実数とする。和（sum）: $A+B$ は、各成分が $a_{ij} + b_{ij}$ であるような行列。 $A + B = [a_{ij} + b_{ij}]$ ；差（difference）: $A-B$ は、各成分が $a_{ij} - b_{ij}$ であるような行列。 $A - B = [a_{ij} - b_{ij}]$ ；スカラー倍（scalar multiple）: $kA$ は、各成分が $ka_{ij}$ であるような行列。 $kA = [k a_{ij}]$ ；※和と差は、2つの行列の型（サイズ）が同じでなければ定義されません)
  - Example 2.2-1 ($A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$ のとき、次を計算せよ。 (1) $A + B$ (2) $3A - 2B$ 解． (1) $A + B = \begin{pmatrix} 1+5 & 2+6 \\ 3+7 & 4+8 \end{pmatrix} = \begin{pmatrix} 6 & 8 \\ 10 & 12 \end{pmatrix}$ (2) $3A - 2B &= 3\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} - 2\begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} \\ &= \begin{pmatrix} 3 & 6 \\ 9 & 12 \end{pmatrix} - \begin{pmatrix} 10 & 12 \\ 14 & 16 \end{pmatrix} \\ &= \begin{pmatrix} 3-10 & 6-12 \\ 9-14 & 12-16 \end{pmatrix} = \begin{pmatrix} -7 & -6 \\ -5 & -4 \end{pmatrix}$)

- **2. 行列の積**
  - Definition 2.2-2 (行列の積：$A$ を $l \times m$ 行列、$B$ を $m \times n$ 行列とする。このとき、積 $AB$ は $l \times n$ 行列となり、その $(i, j)$ 成分 $c_{ij}$ は次のように定義される。 $c_{ij} = \sum_{k=1}^{m} a_{ik} b_{kj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{im}b_{mj}$ つまり、$AB$ の $(i, j)$ 成分は、「$A$ の第 $i$ 行ベクトル」と「$B$ の第 $j$ 列ベクトル」の内積である)
  - Remark (積が定義される条件：行列の積 $AB$ が定義されるためには、「$A$ の列数」と「$B$ の行数」が一致していなければならない。 $l \times \mathbf{m}$ と $\mathbf{m} \times n$ の積は $l \times n$)
  - Example 2.2-2 (次の等式を計算せよ。 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$ 解． $&\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} \\ &= \begin{pmatrix} 1 \cdot 5 + 2 \cdot 7 & 1 \cdot 6 + 2 \cdot 8 \\ 3 \cdot 5 + 4 \cdot 7 & 3 \cdot 6 + 4 \cdot 8 \end{pmatrix} \\ &= \begin{pmatrix} 5 + 14 & 6 + 16 \\ 15 + 28 & 18 + 32 \end{pmatrix} \\ &= \begin{pmatrix} 19 & 22 \\ 43 & 50 \end{pmatrix}$)
  - Theorem 2.2-1 (積の性質：結合法則: $(AB)C = A(BC)$；分配法則: $A(B+C) = AB + AC, \quad (A+B)C = AC + BC$；スカラー倍との関係: $(kA)B = A(kB) = k(AB)$)
  - Proof ($A(B+C) = AB + AC$ を示す。 $A$ を $l \times m$、$B, C$ を $m \times n$ 行列とする)
  - Remark (非可換性：一般に、行列の積は交換法則が成り立たない。すなわち、 $AB \neq BA$ である場合が多い。そもそも $AB$ が定義されても $BA$ が定義されるとは限らない)
  - Example 2.2-3 (積の非可換性：$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ のとき、$AB$ と $BA$ を計算せよ。解． $AB = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ $BA = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ したがって $AB \neq BA$ である)

### §2.3 転置行列
**内容:** 転置の定義、性質、対称行列

- **1. 転置行列**
  - Definition 2.3-1 (転置行列：$m \times n$ 行列 $A$ の行と列を入れ替えてできる $n \times m$ 行列を、 $A$ の転置行列（transpose matrix）といい、${}^t A$ や $A^T$ と表す。成分で書けば、$A = [a_{ij}]$ のとき、${}^t A$ の $(i, j)$ 成分は $a_{ji}$ となる)
  - Example 2.3-1 (次の行列の転置行列を求めよ。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}$ 解． 1行目の $(1, 2, 3)$ を1列目に、2行目の $(4, 5, 6)$ を2列目に並べる。 ${}^t A = \begin{pmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{pmatrix}$)
  - Theorem 2.3-1 (転置行列の性質：${}^t({}^t A) = A$；${}^t(A + B) = {}^t A + {}^t B$；${}^t(kA) = k({}^t A)$；積の転置: ${}^t(AB) = {}^t B {}^t A$ （※順序が逆転することに注意）)
  - Proof ($A$ を $l \times m$、$B$ を $m \times n$ 行列とする。 $C = AB$ とおくと、$C$ の $(i, j)$ 成分は $\displaystyle \sum_{k=1}^m a_{ik}b_{kj}$ である)

- **2. 対称行列**
  - Definition 2.3-2 (対称行列：${}^t A = A$ を満たす正方行列 $A$ を対称行列（symmetric matrix）という。成分で言えば、任意の $i, j$ について $a_{ij} = a_{ji}$ が成り立つ行列である。対角成分を軸として対称な形をしている)
  - Example 2.3-2 (次の行列は対称行列である。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 5 \\ 3 & 5 & 6 \end{pmatrix}$ $a_{12}=a_{21}=2$、$a_{13}=a_{31}=3$、$a_{23}=a_{32}=5$ となっていることを確認せよ)
  - Remark (交代行列：一方、${}^t A = -A$ を満たす行列を交代行列（skew-symmetric matrix）といいます)

### §2.4 特別な行列
**内容:** 単位行列・対角行列・零行列

- **1. 零行列**
  - Definition 2.4-1 (零行列：すべての成分が $0$ である行列を零行列（zero matrix）といい、$O$ または $O_{m,n}$ で表す。 $O = \begin{pmatrix} 0 & \cdots & 0 \\ \vdots & \ddots & \vdots \\ 0 & \cdots & 0 \end{pmatrix}$)
  - Theorem 2.4-1 (零行列の性質：任意の行列 $A$ に対して、型が適合する限り以下が成り立つ。 $A + O = A, \quad O + A = A$；$A - A = O$；$AO = O, \quad OA = O$)

- **2. 単位行列**
  - Definition 2.4-2 (単位行列：$n$ 次の正方行列において、対角成分がすべて $1$、それ以外の成分がすべて $0$ であるものを、 $n$ 次の単位行列（identity matrix of order $n$）といい、$I$、$E$ または $I_n$ で表す。 $I_n = \begin{pmatrix} 1 & 0 & \cdots & 0 \\ 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & 1 \end{pmatrix}$ クロネッカーのデルタ $\delta_{ij}$ を用いれば、$I = [\delta_{ij}]$ と書ける。ただし $\delta_{ij} = \begin{cases} 1 & (i=j) \\ 0 & (i \neq j) \end{cases}$ である)
  - Theorem 2.4-2 (単位行列の性質：任意の $m \times n$ 行列 $A$ に対して以下が成り立つ。 $A I_n = A$；$I_m A = A$；特に $A$ が $n$ 次正方行列ならば、$AI = IA = A$ である（積について可換になる）)

- **3. 対角行列**
  - Definition 2.4-3 (対角行列：正方行列 $A = [a_{ij}]$ において、$i \neq j$ ならば $a_{ij} = 0$ であるとき、 $A$ を対角行列（diagonal matrix）という。 $D = \begin{pmatrix} d_1 & 0 & \cdots & 0 \\ 0 & d_2 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & d_n \end{pmatrix} = \mathrm{diag}(d_1, d_2, \dots, d_n)$)
  - Remark (スカラー行列：対角行列の中でも特に対角成分がすべて等しいもの（$kI$ の形）をスカラー行列（scalar matrix）という。スカラー行列はあらゆる正方行列と可換（$(kI)A = k(IA) = kA = A(kI)$）であるという面白い性質を持つ)

---

## Chapter 3: 連立1次方程式とガウスの消去法
**テーマ:** 行基本変形、掃き出し法、解の存在と個数

### §3.1 連立1次方程式の行列表現
**内容:** $Ax = b$の形式、拡大係数行列

- **1. 連立1次方程式の行列表現**
  - Definition 3.1-1 (連立1次方程式：$n$ 個の未知数 $x_1, x_2, \dots, x_n$ に関する $m$ 本の一次方程式の組 $\begin{cases} a_{11}x_1 + a_{12}x_2 + \cdots + a_{1n}x_n = b_1 \\ a_{21}x_1 + a_{22}x_2 + \cdots + a_{2n}x_n = b_2 \\ \vdots \\ a_{m1}x_1 + a_{m2}x_2 + \cdots + a_{mn}x_n = b_m \end{cases}$ において、以下の行列とベクトルを定義する。 $A = \begin{pmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{m1} & \cdots & a_{mn} \end{pmatrix}, \quad \mathbf{x} = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} b_1 \\ \vdots \\ b_m \end{pmatrix}$ このとき、上記の連立方程式は行列の積を用いて次のように表現できる。 $A\mathbf{x} = \mathbf{b}$ $A$: 係数行列（coefficient matrix）；$\mathbf{x}$: 未知数ベクトル（vector of unknowns）；$\mathbf{b}$: 定数項ベクトル（constant vector）)
  - Example 3.1-1 (次の連立方程式を行列の形 $A\mathbf{x} = \mathbf{b}$ で表せ。 $\begin{cases} 2x + 3y = 5 \\ 4x - y = -2 \end{cases}$ 解．未知数は $x, y$ なので $\mathbf{x} = \begin{pmatrix} x \\ y \end{pmatrix}$ とおく。係数行列 $A$ と定数項ベクトル $\mathbf{b}$ は以下のようになる。 $\begin{pmatrix} 2 & 3 \\ 4 & -1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 5 \\ -2 \end{pmatrix}$)

- **2. 拡大係数行列**
  - Definition 3.1-2 (拡大係数行列：係数行列 $A$ の右側に定数項ベクトル $\mathbf{b}$ を付け加えた $m \times (n+1)$ 行列 $\tilde{A} = [A \mid \mathbf{b}] = \begin{pmatrix} a_{11} & \cdots & a_{1n} & b_1 \\ \vdots & \ddots & \vdots & \vdots \\ a_{m1} & \cdots & a_{mn} & b_m \end{pmatrix}$ を拡大係数行列（augmented matrix）という。（区切り線は説明のために書くことがあるが、数学的には単なる行列である）)
  - Example 3.1-2 (次の連立方程式の拡大係数行列を書け。 $\begin{cases} x + 2y - z = 4 \\ 3x - y + 5z = 2 \\ -2x + 4z = 0 \end{cases}$ 解． 3つ目の式に $y$ が含まれていないこと（係数が0であること）に注意する。 $\tilde{A} = \begin{pmatrix} 1 & 2 & -1 & 4 \\ 3 & -1 & 5 & 2 \\ -2 & 0 & 4 & 0 \end{pmatrix}$)
  - Remark (Note：連立方程式を解く操作（足したり引いたり代入したり）は、この拡大係数行列に対する操作（行の変形）として完全に記述できます。次節以降では、この拡大係数行列を変形していくことで解を求めます)

### §3.2 行基本変形と階段行列
**内容:** 3種の行基本変形、行階段形、簡約行階段形

- **1. 行基本変形**
  - Definition 3.2-1 (行基本変形：行列の行に対して行う以下の3種類の操作を行基本変形（elementary row operations）という。行の入れ替え（Row swapping） $R_i \leftrightarrow R_j$ ；ある行を $c$ 倍する（Scalar multiplication, $c \neq 0$） $R_i \leftarrow c R_i$ ；ある行に他の行の $c$ 倍を加える（Adding a multiple of one row to another） $R_i \leftarrow R_i + c R_j$)
  - Example 3.2-1 (行基本変形の具体例：行の入れ替え: 1行目と2行目を入れ替える。 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \xrightarrow{R_1 \leftrightarrow R_2} \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$ ；ある行を定数倍: 1行目を3倍する。 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \xrightarrow{R_1 \leftarrow 3R_1} \begin{pmatrix} 3 & 6 \\ 3 & 4 \end{pmatrix}$ ；ある行に他の行の定数倍を加える: 2行目に1行目の $-3$ 倍を加える（$3$ を消去する操作）。 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \xrightarrow{R_2 \leftarrow R_2 - 3R_1} \begin{pmatrix} 1 & 2 \\ 3-3(1) & 4-3(2) \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 0 & -2 \end{pmatrix}$)
  - Remark (解の保存：拡大係数行列に行基本変形を行っても、対応する連立方程式の解は変わらない（同値変形である）)
  - Proof (1. 行の入れ替え: 式の順番を変えるだけなので解は不変。 2. 定数倍: 両辺を $c \neq 0$ 倍しても、$1/c$ 倍すれば元に戻るため同値。 3. 定数倍を加える: $L_i$ を $i$ 行目の式とすると、新方程式系は $L_i' = L_i + cL_j$ となる)

- **2. 階段行列**
  - Definition 3.2-2 (行階段形・簡約行階段形：以下の条件を満たす行列を行階段形（Row Echelon Form, REF）という：すべての成分が0である行（零行）は、一番下にある。；各行の最初の非ゼロ成分（主成分またはピボット）は、その上の行の主成分より右側にある。；（主成分の下の成分はすべて0である）；さらに以下の条件も満たすとき、簡約行階段形（Reduced Row Echelon Form, RREF）という：各行の主成分はすべて $1$ である。；主成分を含む列において、主成分以外の成分はすべて $0$ である)
  - Example 3.2-2 (階段形の例：行階段形 (REF): $\begin{pmatrix} \mathbf{2} & 3 & 4 & 5 \\ 0 & \mathbf{1} & -2 & 3 \\ 0 & 0 & 0 & \mathbf{5} \\ 0 & 0 & 0 & 0 \end{pmatrix}$ 主成分（太字）が右下がりに並んでいる。簡約行階段形 (RREF): $\begin{pmatrix} \mathbf{1} & 0 & 3 & 0 \\ 0 & \mathbf{1} & -2 & 0 \\ 0 & 0 & 0 & \mathbf{1} \\ 0 & 0 & 0 & 0 \end{pmatrix}$ 主成分はすべて1で、その上下は0になっている)
  - Theorem 3.2-1 (簡約化の一意性：任意の行列は、行基本変形によってただ一つの簡約行階段形に変形できる)
  - Proof (行列 $A$ の簡約行階段形（RREF）が一意であることを、列数 $n$ に関する数学的帰納法で証明する。 1. $n=1$ の場合 $A$ が零ベクトルなら RREF も零ベクトル（一意）。非零成分を持つなら、行基本変形により第1成分を1、他を0にできる（$\mathbf{e}_1$）。これも一意である)

### §3.3 ガウスの消去法
**内容:** 掃き出し法による連立方程式の解法

- **1. ガウスの消去法のアルゴリズム**
  - Proposition 3.3-1 (ガウスの消去法：拡大係数行列を作る: 与えられた連立方程式から行列 $[A \mid \mathbf{b}]$ を作る。；前進消去（Forward Elimination）: 1列目から順に見ていく。；0でない成分を持つ行を選び、一番上に持ってくる（行の入れ替え）。；その成分（主成分）を使って、それより下の行の成分をすべて0にする（$R_i - c R_1$）。；次の列・次の行へ進み、同様の操作を繰り返して行階段形にする。；；後退代入（Backward Substitution）: 一番下の行から順に見ていく。；主成分を1にする（定数倍）。；その主成分を使って、それより上の行の成分をすべて0にする。；これを繰り返して簡約行階段形にする。；；解の読み取り: 変形後の行列から、対応する方程式を書き下して解を得る)
  - Remark (解法の正当性：Theorem 3.2-1 より、行基本変形を行っても連立方程式の解集合は変わりません。最終的に得られる簡約行階段形は、それぞれの変数が「定数」または「他の自由変数」で表される形になっており、そこから直接解を読み取ることができます)

- **2. 計算例**
  - Example 3.3-1 (次の連立方程式をガウスの消去法で解け。 $\begin{cases} x + 2y + z = 3 \\ 2x + 5y - z = -4 \\ 3x - 2y - z = 5 \end{cases}$ 解．拡大係数行列を作る。 $\begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 5 & -1 & -4 \\ 3 & -2 & -1 & 5 \end{pmatrix}$ Step 1: 1列目の消去 1行目の $x$ の係数「1」を使って、2行目と3行目の $x$ を消す。 $R_2 \leftarrow R_2 - 2R_1$ $R_3 \leftarrow R_3 - 3R_1$ $\xrightarrow{R_2-2R_1, R_3-3R_1} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 1 & -3 & -10 \\ 0 & -8 & -4 & -4 \end{pmatrix}$ Step 2: 2列目の消去 2行目の $y$ の係数「1」を使って、3行目の $y$ を消す。 $R_3 \leftarrow R_3 + 8R_2$ $\xrightarrow{R_3+8R_2} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 1 & -3 & -10 \\ 0 & 0 & -28 & -84 \end{pmatrix}$ Step 3: 簡約化（後退代入） 3行目を $-28$ で割って $z$ の係数を1にする)

### §3.4 解の存在と個数
**内容:** 階数による解なし・一意・不定の分類

- **1. 階数（Rank）**
  - Definition 3.4-1 (階数：行列 $A$ を行基本変形によって階段行列に変形したとき、その主成分（0でない成分）を持つ行の数（非零行の数）を行列 $A$ の階数（rank）といい、 $\mathrm{rank}(A)$ または $\mathrm{rk}(A)$ と表す。※階段行列の形は一意ではありませんが、非零行の数は一意に定まることが証明されています)
  - Example 3.4-1 (階数の計算：次の行列の階数を求めよ。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{pmatrix}$ 解．行基本変形を行う。 $\begin{pmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} \quad (R_2-2R_1, R_3-3R_1)$ 非零行は1つだけなので、$\mathrm{rank}(A) = 1$)

- **2. 解の存在と一意性**
  - Theorem 3.4-1 (ルシェ＝カペリの定理：未知数 $n$ 個の連立1次方程式 $A\mathbf{x} = \mathbf{b}$ について：解が存在しない（不能） $\mathrm{rank}(A) < \mathrm{rank}([A \mid \mathbf{b}])$ ；解が一意に存在する（一意解） $\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}]) = n$ ；解が無数に存在する（不定） $\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}]) < n$ このとき、自由度（任意定数の数）は $n - \mathrm{rank}(A)$ となる)
  - Proof (拡大係数行列 $[A|b]$ を行階段形に変形した場面を想像する。 1. 不能の場合: $\mathrm{rank}(A) < \mathrm{rank}([A \mid \mathbf{b}])$ ということは、階段行列において「左側（係数部分）はすべて0だが、一番右（定数項）だけ非ゼロ」という行が存在することを意味する)
  - Example 3.4-2 (不能：解が存在しない場合：次の連立方程式を解け。 $\begin{cases} x + y = 1 \\ x + y = 2 \end{cases}$ 解．拡大係数行列を行基本変形する。 $\begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 2 \end{pmatrix} \xrightarrow{R_2 - R_1} \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ $A$ の階数は $\mathrm{rank}(A) = 1$。拡大係数行列 $[A|b]$ の階数は $\mathrm{rank}([A|b]) = 2$。 $\mathrm{rank}(A) < \mathrm{rank}([A|b])$ となるため、この方程式の解は存在しない（不能）。（第2行目が $0x + 0y = 1$ という矛盾を表している）)
  - Example 3.4-3 (一意解：ただ一つの解が存在する場合：次の連立方程式を解け。 $\begin{cases} x + y = 3 \\ x - y = 1 \end{cases}$ 解．拡大係数行列を行基本変形する。 $\begin{pmatrix} 1 & 1 & 3 \\ 1 & -1 & 1 \end{pmatrix} &\xrightarrow{R_2 - R_1} \begin{pmatrix} 1 & 1 & 3 \\ 0 & -2 & -2 \end{pmatrix} \\ &\xrightarrow{-\frac{1}{2}R_2} \begin{pmatrix} 1 & 1 & 3 \\ 0 & 1 & 1 \end{pmatrix}$ $\mathrm{rank}(A) = 2, \mathrm{rank}([A|b]) = 2$。未知数の数 $n=2$ と一致するため、解はただ一つ存在する。後退代入により、$y=1$。これより $x+1=3 \Rightarrow x=2$。よって、$(x, y) = (2, 1)$)
  - Example 3.4-4 (不定：無数の解が存在する場合：次の連立方程式を解け。 $\begin{cases} x + y + z = 3 \\ x - y + z = 1 \end{cases}$ 解．拡大係数行列を行基本変形する。 $\begin{pmatrix} 1 & 1 & 1 & 3 \\ 1 & -1 & 1 & 1 \end{pmatrix} &\xrightarrow{R_2 - R_1} \begin{pmatrix} 1 & 1 & 1 & 3 \\ 0 & -2 & 0 & -2 \end{pmatrix} \\ &\xrightarrow{-\frac{1}{2}R_2} \begin{pmatrix} 1 & 1 & 1 & 3 \\ 0 & 1 & 0 & 1 \end{pmatrix}$ $\mathrm{rank}(A) = 2, \mathrm{rank}([A|b]) = 2$。未知数の数 $n=3$ に対し、$2 < 3$ なので不定（解は無数に存在）。自由度は $3 - 2 = 1$。変形後の第2式より $y = 1$。第1式は $x + 1 + z = 3 \Rightarrow x = 2 - z$。任意定数 $t$ を用いて $z = t$ とおくと、 $\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 2-t \\ 1 \\ t \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix} + t\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$)

---

## Chapter 4: 行列式
**テーマ:** $2\times 2$・$3\times 3$の行列式、余因子展開、クラメルの公式、置換による定義

### §4.1 $2\times 2$行列式の定義
**内容:** 定義と幾何学的意味（面積）

- **1. 2次行列式**
  - Definition 4.1-1 (2次の行列式：$2 \times 2$ 行列 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ に対して、その行列式（determinant）を次のように定義し、$\det(A)$ や $|A|$ で表す。 $\det(A) = |A| = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$)
  - Example 4.1-1 (次の行列の行列式を求めよ。 (1) $A = \begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$ (2) $B = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ 解． (1) $\det(A) = 3 \cdot 2 - 1 \cdot 5 = 6 - 5 = 1$ (2) $\det(B) = 1 \cdot 4 - 2 \cdot 2 = 4 - 4 = 0$)

- **2. 幾何学的意味（符号付き面積）**
  - Theorem 4.1-1 (行列式と面積：2つのベクトル $\mathbf{a} = \begin{pmatrix} a \\ c \end{pmatrix}, \mathbf{b} = \begin{pmatrix} b \\ d \end{pmatrix}$ が張る平行四辺形の面積 $S$ は、これらを列ベクトルとして並べた行列 $A = [\mathbf{a}, \mathbf{b}]$ の行列式の絶対値に等しい。 $S = |\det(A)| = |ad - bc|$ 行列式の符号（プラス・マイナス）は、ベクトル $\mathbf{a}$ から $\mathbf{b}$ への回転の向きに関係しており、「符号付き面積」とも呼ばれる)
  - Proof (簡単のため、$\mathbf{a}$ が $x$ 軸上にあるように座標を回転させても面積は変わらない。あるいは、ベクトルを極座標表示して計算することで、$S = |\mathbf{a}||\mathbf{b}|\sin\theta$ が $|ad-bc|$ と一致することを確認できる)
  - Example 4.1-2 (2点 $A(3, 1), B(1, 2)$ と原点 $O$ を頂点とする三角形 $OAB$ の面積を求めよ。解．三角形 $OAB$ の面積は、$\overrightarrow{OA}, \overrightarrow{OB}$ が張る平行四辺形の面積の半分である。 $\overrightarrow{OA} = \begin{pmatrix} 3 \\ 1 \end{pmatrix}, \quad \overrightarrow{OB} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$ より、 $\text{Area} &= \frac{1}{2} \left| \det \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix} \right| = \frac{1}{2} |3 \cdot 2 - 1 \cdot 1| \\ &= \frac{1}{2} |6 - 1| = \frac{5}{2}.$)

### §4.2 $3\times 3$行列式
**内容:** サラスの方法による計算

- **1. 3次行列式とサラスの方法**
  - Definition 4.2-1 (3次の行列式：$3 \times 3$ 行列 $A = [a_{ij}]$ の行列式は、次の式で定義される。 $|A| = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{12}a_{21}a_{33} - a_{11}a_{23}a_{32}$ この式は項数が6つあり複雑に見えるが、図形的な覚え方（サラスの方法）がある)
  - Remark (サラスの方法（Sarrus' rule：行列の成分を斜めに掛けて足し引きする覚え方です)
  - Example 4.2-1 (次の行列の行列式を求めよ。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$ 解．サラスの方法に従って計算する。プラスの項： $1 \cdot 5 \cdot 9 = 45$ $2 \cdot 6 \cdot 7 = 84$ $3 \cdot 4 \cdot 8 = 96$ マイナスの項： $3 \cdot 5 \cdot 7 = 105$ $2 \cdot 4 \cdot 9 = 72$ $1 \cdot 6 \cdot 8 = 48$ これらを合わせると： $|A| = (45 + 84 + 96) - (105 + 72 + 48)$ $|A| = 225 - 225 = 0$)
  - Remark (Note：この行列は、第2行から第1行を引くと $(3, 3, 3)$、第3行から第2行を引くと $(3, 3, 3)$ となり、行同士に従属関係がある（行ベクトルが平行である）ことがわかります。このような場合、行列式は必ず 0 になります)

- **2. 練習問題**
  - Example 4.2-2 (次の行列式を計算せよ。 $B = \begin{pmatrix} 2 & 0 & 1 \\ 3 & 4 & 2 \\ 1 & 5 & 3 \end{pmatrix}$ 解． $|B| = 2 \cdot 4 \cdot 3 + 0 \cdot 2 \cdot 1 + 1 \cdot 3 \cdot 5 - (1 \cdot 4 \cdot 1 + 0 \cdot 3 \cdot 3 + 2 \cdot 2 \cdot 5) = (24 + 0 + 15) - (4 + 0 + 20) = 39 - 24 = 15$ $|B| = 39 - 24 = 15$)

### §4.3 一般の行列式と余因子展開
**内容:** 任意の$n\times n$行列式への拡張

- **1. 余因子展開（一般の行列式）**
  - Definition 4.3-1 (余因子：$n \times n$ 行列 $A$ の第 $i$ 行と第 $j$ 列を取り除いてできる $(n-1) \times (n-1)$ 行列を $M_{ij}$ とし、その行列式 $|M_{ij}|$ を $a_{ij}$ の小行列式（minor）という。また、これに符号 $(-1)^{i+j}$ をつけた値 $C_{ij} = (-1)^{i+j} |M_{ij}|$ を $a_{ij}$ の余因子（cofactor）という。符号は市松模様になります： $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$)
  - Theorem 4.3-1 (余因子展開：行列式 $|A|$ は、任意の行または列に沿って展開できる。第 $i$ 行での展開： $|A| = \sum_{j=1}^n a_{ij} C_{ij} = a_{i1}C_{i1} + a_{i2}C_{i2} + \dots + a_{in}C_{in}$ 第 $j$ 列での展開： $|A| = \sum_{i=1}^n a_{ij} C_{ij} = a_{1j}C_{1j} + a_{2j}C_{2j} + \dots + a_{nj}C_{nj}$)
  - Proof (厳密な証明は置換（Permutation）の定義に基づいて行われますが、ここでは概要のみ述べます。行列式の定義（ライプニッツの公式）における項を、特定の行（例えば第1行）の成分 $a_{1j}$ でグループ分けすると、それぞれの係数がちょうど余因子 $C_{1j}$ に一致することが確認できます)

- **2. 具体例と補足**
  - Example 4.3-1 (余因子展開による計算：次の行列の行列式を、第1行で展開して求めよ。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$ 解． $|A| = &\ 1 \cdot C_{11} + 2 \cdot C_{12} + 3 \cdot C_{13} \\ = &\ 1 \cdot (-1)^{1+1} \begin{vmatrix} 5 & 6 \\ 8 & 9 \end{vmatrix} + 2 \cdot (-1)^{1+2} \begin{vmatrix} 4 & 6 \\ 7 & 9 \end{vmatrix} \\ & + 3 \cdot (-1)^{1+3} \begin{vmatrix} 4 & 5 \\ 7 & 8 \end{vmatrix} \\ = &\ 1(45-48) - 2(36-42) + 3(32-35) \\ = &\ 1(-3) - 2(-6) + 3(-3) \\ = &\ -3 + 12 - 9 \\ = &\ 0$)
  - Remark (計算のコツ：余因子展開はどの行・列で行っても結果は同じですが、「0が多く含まれる行（または列）」を選んで展開するのが鉄則です。 $0 \times C_{ij}$ の項は計算する必要がないため、手間を大幅に省けます)
  - Example 4.3-2 (0の多い行での展開：次の行列式を求めよ。 $B = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 0 & 2 & 0 & 0 \\ 5 & 6 & 7 & 8 \\ 9 & 0 & 1 & 2 \end{pmatrix}$ 解．第2行に0が3つあるので、第2行で展開する。 $|B| &= 0 \cdot C_{21} + 2 \cdot C_{22} + 0 \cdot C_{23} + 0 \cdot C_{24} \\ &= 2 \cdot (-1)^{2+2} \begin{vmatrix} 1 & 3 & 4 \\ 5 & 7 & 8 \\ 9 & 1 & 2 \end{vmatrix} \\ &= 2 \begin{vmatrix} 1 & 3 & 4 \\ 5 & 7 & 8 \\ 9 & 1 & 2 \end{vmatrix}$ 残った $3 \times 3$ 行列式をサラスの方法（またはさらに展開）で計算する。（中略... 計算すると $-24$ になります） $|B| = 2 \times (-24) = -48$)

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
  - Theorem 4.5-1 (転置行列の行列式：行列を転置しても、行列式の値は変わらない。 $\det({}^t A) = \det(A)$ これにより、以下で述べる「行」に関する性質はすべて「列」に関しても成り立ちます)
  - Theorem 4.5-2 (多重線形性と交代性：行列式は行（または列）に関して以下の性質を持つ。（以下の例は$2 \times 2$ 行列の場合だが、一般の $n \times n$ 行列でも同様。）定数倍: ある行を $c$ 倍すると、行列式も $c$ 倍になる。 $\begin{vmatrix} c a_1 & c a_2 \\ b_1 & b_2 \end{vmatrix} = c \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}$ ；和の分解: ある行が和の形で書かれているとき、行列式の和に分解できる。 $\begin{vmatrix} a_1+a'_1 & a_2+a'_2 \\ b_1 & b_2 \end{vmatrix} = \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix} + \begin{vmatrix} a'_1 & a'_2 \\ b_1 & b_2 \end{vmatrix}$ ；交代性: 2つの行を入れ替えると、行列式の符号は反転する。 $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = - \begin{vmatrix} c & d \\ a & b \end{vmatrix}$)
  - Remark (同じ行がある場合：交代性より、もし2つの行が同じであれば、入れ替えても行列は変わらないのに行列式の符号は反転しなければなりません（$|A| = -|A|$）。したがって、$|A| = 0$ となります)

- **2. 対角行列・三角行列**
  - Definition 4.5-1 (対角行列・三角行列：対角行列 (diagonal matrix): 対角成分以外の成分がすべて $0$ である行列。；上三角行列 (upper triangular matrix): 対角成分より下の成分がすべて $0$ である行列。；下三角行列 (lower triangular matrix): 対角成分より上の成分がすべて $0$ である行列)
  - Theorem 4.5-3 (三角行列の行列式：対角行列、上三角行列、下三角行列の行列式は、その対角成分の積に等しい。 $\det(A) = a_{11} a_{22} \dots a_{nn}$)
  - Proof (第1列について余因子展開をする。$a_{21} = \dots = a_{n1} = 0$ なので、 $\det(A) = a_{11} C_{11}$ となる。 $C_{11}$ は $(n-1) \times (n-1)$ の三角行列の行列式になる。これを繰り返すと、$a_{11} a_{22} \dots a_{nn}$ が得られる)
  - Theorem 4.5-4 (行列の積と行列式：積の行列式は、行列式の積に等しい。 $\det(AB) = \det(A) \det(B)$)
  - Proof ($\det(A) \neq 0$ の場合、$A$ は基本行列の積で表せる。基本行列 $E$ について $\det(EB) = \det(E)\det(B)$ が成り立つことを行基本変形に対応させて確認できる。 $\det(A) = 0$ の場合は $\det(AB) = 0$ となり両辺とも0になる)
  - Example 4.5-1 (性質を利用した計算：次の行列式を工夫して計算せよ。 $A = \begin{pmatrix} 2024 & 2025 & 2026 \\ 2025 & 2026 & 2027 \\ 1 & 2 & 3 \end{pmatrix}$ 解．そのまま展開すると計算が大変だが、行基本変形（ある行に他の行の定数倍を加えても行列式は変わらない）を利用する。第2行から第1行を引く： $|A| = \begin{vmatrix} 2024 & 2025 & 2026 \\ 1 & 1 & 1 \\ 1 & 2 & 3 \end{vmatrix}$ さらに、第1行から第3行の2000倍などを引いて数字を小さくしてもよいが、ここで第3行から第2行を引くと： $|A| = \begin{vmatrix} 2024 & 2025 & 2026 \\ 1 & 1 & 1 \\ 0 & 1 & 2 \end{vmatrix}$ ここで余因子展開などを用いてもよいが、さらに第1行から（第2行 $\times$ 2024）を引くと： $|A| = \begin{vmatrix} 0 & 1 & 2 \\ 1 & 1 & 1 \\ 0 & 1 & 2 \end{vmatrix}$ 第1行と第3行が同じになったので、行列式は $0$ である)

### §4.6 クラメルの公式
**内容:** 行列式を用いた連立方程式の解法

- **1. クラメルの公式**
  - Theorem 4.6-1 (クラメルの公式：$n$ 元連立1次方程式 $A\mathbf{x} = \mathbf{b}$ において、係数行列 $A$ の行列式が $|A| \neq 0$ ならば、解 $\mathbf{x} = {}^t(x_1, \dots, x_n)$ は一意に定まり、以下の式で与えられる。 $x_j = \frac{|A_j|}{|A|} \quad (j=1, 2, \dots, n)$ ここで $A_j$ は、行列 $A$ の第 $j$ 列を定数項ベクトル $\mathbf{b}$ に置き換えた行列である。 $A_j = [\mathbf{a}_1, \dots, \mathbf{a}_{j-1}, \mathbf{b}, \mathbf{a}_{j+1}, \dots, \mathbf{a}_n]$)
  - Proof (解 $\mathbf{x}$ が存在するとき、$\mathbf{b} = x_1\mathbf{a}_1 + \dots + x_n\mathbf{a}_n$ と書ける)

- **2. 具体例と補足**
  - Example 4.6-1 (クラメルの公式による解法：次の連立方程式をクラメルの公式を用いて解け。 $\begin{cases} 2x + 3y = 7 \\ 5x - y = 9 \end{cases}$ 解．まず係数行列 $A$ の行列式を計算する。 $|A| = \begin{vmatrix} 2 & 3 \\ 5 & -1 \end{vmatrix} = 2(-1) - 3 \cdot 5 = -2 - 15 = -17$ 次に、$x$ に対応する行列式 $|A_1|$ を計算する（第1列を定数項 $\begin{pmatrix} 7 \\ 9 \end{pmatrix}$ に置き換える）。 $|A_1| = \begin{vmatrix} 7 & 3 \\ 9 & -1 \end{vmatrix} = 7(-1) - 3 \cdot 9 = -7 - 27 = -34$ 次に、$y$ に対応する行列式 $|A_2|$ を計算する（第2列を定数項に置き換える）。 $|A_2| = \begin{vmatrix} 2 & 7 \\ 5 & 9 \end{vmatrix} = 2 \cdot 9 - 7 \cdot 5 = 18 - 35 = -17$ よって、 $x = \frac{|A_1|}{|A|} = \frac{-34}{-17} = 2, y = \frac{|A_2|}{|A|} = \frac{-17}{-17} = 1$ 解は $(x, y) = (2, 1)$)
  - Remark (計算量の問題：$n$ 変数の連立方程式を解くとき、ガウスの消去法の計算量は $O(n^3)$ ですが、クラメルの公式を定義通り計算すると $(n+1)$ 個の行列式計算が必要となり、計算量が非常に大きくなります（$n!$ のオーダー）)

---

## Chapter 5: 逆行列
**テーマ:** 正則条件、公式と掃き出し法による計算

### §5.1 逆行列の定義と存在条件
**内容:** 正則行列、$\det A \ne 0$との関係

- **1. 逆行列の定義**
  - Definition 5.1-1 (正則行列と逆行列：$n \times n$ 正方行列 $A$ に対して、 $AX = XA = I$ を満たす $X$ が存在するとき、$A$ は正則（regular, invertible）であるという。この $X$ を $A$ の逆行列（inverse matrix）と呼び、$A^{-1}$ で表す。 $AA^{-1} = A^{-1}A = I$)
  - Remark (Note：逆行列が存在しない行列は、特異行列（singular matrix）と呼ばれます)
  - Theorem 5.1-1 (逆行列の一意性：行列 $A$ が正則であるとき、その逆行列 $A^{-1}$ はただ一つ存在する)
  - Proof ($X$ と $Y$ がともに $A$ の逆行列であると仮定する。すなわち、$AX = XA = I$ かつ $AY = YA = I$ が成り立つとする。このとき、 $X = XI = X(AY) = (XA)Y = IY = Y$ より、$X = Y$ でなければならない。したがって、逆行列はただ一つに定まる)

- **2. 逆行列の存在条件**
  - Theorem 5.1-2 (正則条件：$n \times n$ 行列 $A$ が正則であること（逆行列を持つこと）と、行列式が $0$ でないことは同値である。 $A \text{ is invertible} \iff \det(A) \neq 0$)
  - Proof ($(\Rightarrow)$ もし $A$ が正則なら、$AA^{-1} = I$。両辺の行列式をとると、$|A||A^{-1}| = |I| = 1$。よって $|A| \neq 0$)
  - Example 5.1-1 (次の行列は正則か判定せよ。 (1) $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ (2) $B = \begin{pmatrix} 2 & 4 \\ 3 & 6 \end{pmatrix}$ 解． (1) 行列式は $2 \cdot 3 - 1 \cdot 5 = 6 - 5 = 1 \neq 0$。よって正則であり、逆行列を持つ。 (2) 行列式は $2 \cdot 6 - 4 \cdot 3 = 12 - 12 = 0$。よって特異行列であり、逆行列を持たない)

### §5.2 公式による逆行列の計算
**内容:** $2\times 2$の公式、余因子行列を使った方法

- **1. 2次正方行列の逆行列公式**
  - Proposition 5.2-1 (2次逆行列の公式：$2 \times 2$ 行列 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ が $ad-bc \neq 0$ のとき、その逆行列は次の式で与えられる。 $A^{-1} = \frac{1}{ad-bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ 覚え方: 主対角成分 $(a, d)$ を入れ替え、副対角成分 $(b, c)$ の符号を反転させ、行列式の逆数をかける)
  - Example 5.2-1 (次の行列の逆行列を求めよ。 $A = \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix}$ 解．まず行列式を計算する。 $|A| = 3 \cdot 2 - 5 \cdot 1 = 6 - 5 = 1$ よって逆行列が存在し、公式より $A^{-1} = \frac{1}{1} \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix} = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$)
  - Remark (検算：求めた行列が本当に逆行列になっているか確認してみましょう)

- **2. 余因子行列による一般公式**
  - Definition 5.2-1 (余因子行列：行列 $A$ の各成分 $a_{ij}$ を余因子 $C_{ij}$ に置き換えて転置した行列 ${}^t C$ を、$A$ の余因子行列（adjugate matrix）といい、$\tilde{A}$ や $\text{adj}(A)$ で表す。 $\tilde{A} = \begin{pmatrix} C_{11} & C_{21} & \dots \\ C_{12} & C_{22} & \dots \\ \vdots & \vdots & \ddots \end{pmatrix}$ 注意: 余因子の添字 $(i, j)$ が転置されていることに注意してください。 $C_{ij}$ は $(j, i)$ 成分の位置に来ます)
  - Theorem 5.2-1 (逆行列の一般公式：$|A| \neq 0$ のとき、逆行列は次式で与えられる。 $A^{-1} = \frac{1}{|A|} \tilde{A}$)
  - Example 5.2-2 (3次逆行列：次の行列の逆行列を求めよ。 $B = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 2 \\ 2 & 0 & 1 \end{pmatrix}$ 解．まず行列式を求める（サラスの方法）。 $|B| = 1 + 8 + 0 - 0 - 0 - 0 = 9$ 次に各余因子 $C_{ij}$ を求める。 $C_{11} = 1, C_{12} = 4, C_{13} = -2$ $C_{21} = -2, C_{22} = 1, C_{23} = 4$ $C_{31} = 4, C_{32} = -2, C_{33} = 1$ これらを並べて転置した余因子行列を作り、$1/9$ 倍する。 $B^{-1} = \frac{1}{9} \begin{pmatrix} 1 & -2 & 4 \\ 4 & 1 & -2 \\ -2 & 4 & 1 \end{pmatrix}$)
  - Remark (Note：$3 \times 3$ の場合でも余因子を9個計算するのは大変です。手計算では、次節で紹介する「掃き出し法」の方が計算ミスが少なく推奨されます)

### §5.3 掃き出し法による逆行列の計算
**内容:** $[A|I] \to [I|A^{-1}]$の手順

- **1. 掃き出し法による逆行列の計算**
  - Proposition 5.3-1 (掃き出し法の手順：$n \times n$ 行列 $A$ の右側に単位行列 $I$ を並べた $n \times 2n$ の拡大行列 $[A | I]$ を作る。この拡大行列に行基本変形を行い、左側の $A$ を単位行列 $I$ に変形する。 $[A | I] \xrightarrow{\text{row operations}} [I | B]$ このとき、右側に現れた行列 $B$ が求める逆行列 $A^{-1}$ である)
  - Remark (it works?：行基本変形を行うことは、左からある正則行列（基本行列の積）$P$ を掛けることと同じです。 $P [A | I] = [PA | PI] = [I | B]$ となったとすると、 $PA = I$ より $P = A^{-1}$ です)

- **2. 具体例と補足**
  - Example 5.3-1 (次の行列の逆行列を掃き出し法で求めよ。 $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ 1 & 0 & 8 \end{pmatrix}$ 解．拡大行列 $[A | I]$ を作り、行基本変形を行う)
  - Remark (Note：もし変形の途中で左側の行列のある行がすべて0になってしまい、単位行列にできない場合は、もとの行列 $A$ は正則ではない（逆行列を持たない）ことを意味します)

---

## Chapter 6: 固有値と固有ベクトル
**テーマ:** 特性方程式、固有空間の計算、対角化

### §6.1 固有値・固有ベクトルとは何か
**内容:** 直感的導入、$Av = \lambda v$の意味

- **1. 固有値・固有ベクトルの定義**
  - Definition 6.1-1 (固有値・固有ベクトル：$n \times n$ 行列 $A$ に対して、 $\mathbf{0}$ でないベクトル $\mathbf{x}$ とスカラー $\lambda$ が存在して、 $A\mathbf{x} = \lambda \mathbf{x}$ を満たすとき、$\lambda$ を $A$ の固有値（eigenvalue）、 $\mathbf{x}$ を $\lambda$ に対する固有ベクトル（eigenvector）という。注意: $\mathbf{x} = \mathbf{0}$ は定義より除外されます（$A\mathbf{0} = \lambda \mathbf{0}$ は常に成り立ってしまうため）。一方、固有値 $\lambda$ が $0$ になることはあり得ます)

- **2. 具体例と補足**
  - Example 6.1-1 (幾何学的意味：次の行列 $A$ とベクトル $\mathbf{x}$ について考える。 $A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}, \quad \mathbf{x} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ $A$ を $\mathbf{x}$ に掛けると、 $A\mathbf{x} = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 3 \\ 0 \end{pmatrix} = 3 \begin{pmatrix} 1 \\ 0 \end{pmatrix} = 3\mathbf{x}$ となり、$\mathbf{x}$ は向きを変えずに長さが3倍になっています。よって、$\lambda = 3$ は固有値であり、$\mathbf{x} = {}^t(1, 0)$ はその固有ベクトルです)
  - Remark (Note：固有ベクトルは一つではありません。例えば上の例では $\mathbf{x}' = {}^t(2, 0)$ も $A\mathbf{x}' = 3\mathbf{x}'$ を満たすため、固有値3に対する固有ベクトルです)

### §6.2 特性方程式と固有値の計算
**内容:** $\det(A - \lambda I) = 0$の解法

- **1. 特性方程式の導出**
  - Definition 6.2-1 (特性方程式：$n \times n$ 行列 $A$ の固有値 $\lambda$ は、次の方程式の解として得られる。 $\det(A - \lambda I) = 0$ この方程式を $A$ の特性方程式（characteristic equation）といい、左辺の多項式 $\phi_A(\lambda) = \det(A - \lambda I)$ を特性多項式という)
  - Example 6.2-1 (次の行列の固有値を求めよ。 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ 解．特性方程式 $\det(A - \lambda I) = 0$ を解く。 $A - \lambda I = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix} - \lambda \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 4-\lambda & 1 \\ 2 & 3-\lambda \end{pmatrix}$ 行列式を計算すると、 $\det(A - \lambda I) = (4-\lambda)(3-\lambda) - 1 \cdot 2 = \lambda^2 - 7\lambda + 12 - 2 = \lambda^2 - 7\lambda + 10 = (\lambda - 2)(\lambda - 5)$ よって、特性方程式 $(\lambda - 2)(\lambda - 5) = 0$ より、固有値は $\lambda = 2, 5$)
  - Example 6.2-2 (重解を持つ場合：次の行列の固有値を求めよ。 $B = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}$ 解．特性方程式 $\det(B - \lambda I) = 0$ を解く。 $\det(B - \lambda I) = (3-\lambda)(1-\lambda) - (-1) \cdot 1 = \lambda^2 - 4\lambda + 3 + 1 = \lambda^2 - 4\lambda + 4 = (\lambda - 2)^2$ よって $(\lambda - 2)^2 = 0$ より、固有値は $\lambda = 2$ （重解）)
  - Remark (Note：対角行列や三角行列の固有値は、その対角成分と一致します。これは $\det(A - \lambda I)$ が対角成分の積（Theorem 4.5-3）になることから直ちにわかります)

- **2. 固有値とトレース・行列式の関係**
  - Definition 6.2-2 (トレース：正方行列 $A$ の対角成分の総和を、$A$ のトレース（trace, 跡）といい、 $\text{tr}(A)$ で表す。 $\text{tr}(A) = a_{11} + a_{22} + \dots + a_{nn} = \sum_{i=1}^n a_{ii}$)
  - Theorem 6.2-1 (解と係数の関係：$n \times n$ 行列 $A$ の固有値を $\lambda_1, \lambda_2, \dots, \lambda_n$ （重解を含む）とすると、以下の関係が成り立つ。和: $\displaystyle \sum_{i=1}^n \lambda_i = \text{tr}(A)$ （固有値の総和はトレースに等しい）；積: $\displaystyle \prod_{i=1}^n \lambda_i = \det(A)$ （固有値の総積は行列式に等しい）)
  - Proof (特性多項式 $\phi_A(\lambda) = \det(A - \lambda I)$ を考える。これは $\lambda$ の $n$ 次多項式であり、固有値 $\lambda_1, \dots, \lambda_n$ を根に持つため、次のように因数分解できる)
  - Remark (Verification：先ほどの例 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ で確認してみましょう。固有値は $2, 5$ でした。和: $2 + 5 = 7$。一方 $\text{tr}(A) = 4 + 3 = 7$)

### §6.3 固有ベクトルの計算
**内容:** 固有空間、連立方程式を解く手順

- **1. 固有ベクトルの計算手順**

- **2. 具体例と補足**
  - Example 6.3-1 (Example 6.2-1 で求めた固有値 $\lambda = 2, 5$ について、行列 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ のそれぞれの固有ベクトルを求めよ。解． (i) $\lambda = 2$ のとき $(A - 2I)\mathbf{x} = \mathbf{0}$ を解く。 $A - 2I = \begin{pmatrix} 4-2 & 1 \\ 2 & 3-2 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}$ 方程式は $\begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$。整理すると $2x + y = 0$ となる（2つの式は同じ）。よって $y = -2x$。 $x = c_1$（定数）とおくと、 $\mathbf{x} = \begin{pmatrix} c_1 \\ -2c_1 \end{pmatrix} = c_1 \begin{pmatrix} 1 \\ -2 \end{pmatrix} \quad (c_1 \neq 0)$ これが $\lambda = 2$ に対する固有ベクトルである。代表元として $\mathbf{p}_1 = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$ を選ぶことが多い。 (ii) $\lambda = 5$ のとき $(A - 5I)\mathbf{x} = \mathbf{0}$ を解く)
  - Example 6.3-2 (重解を持つ場合：Example 6.2-2 の行列 $B = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}$ の固有ベクトルを求めよ。（固有値は $\lambda = 2$ （重解）のみであった。）解． $(B - 2I)\mathbf{x} = \mathbf{0}$ を解く。 $B - 2I = \begin{pmatrix} 3-2 & -1 \\ 1 & 1-2 \end{pmatrix} = \begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}$ 方程式は $\begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$。整理すると $x - y = 0 \iff x = y$ となる。 $x = c$（定数）とおくと、 $\mathbf{x} = \begin{pmatrix} c \\ c \end{pmatrix} = c \begin{pmatrix} 1 \\ 1 \end{pmatrix} \quad (c \neq 0)$ よって固有ベクトルは $\mathbf{p} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ の定数倍のみである。この例のように、固有値が重解であっても、独立な固有ベクトルが1つしか見つからない場合があります。（このような場合、行列は対角化できません。詳しくは次節で扱います。）)
  - Example 6.3-3 (重解で独立な固有ベクトルが複数とれる場合：次の行列の固有ベクトルを求めよ。 $C = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}$ 解．この行列は対角行列なので、対角成分がそのまま固有値になる。固有値は $\lambda = 2$ （重解）、$3$。 (i) $\lambda = 2$ のとき $(C - 2I)\mathbf{x} = \mathbf{0}$ を解く。 $C - 2I = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ 方程式は $0x + 0y + z = 0 \Rightarrow z = 0$。 $x, y$ には制約がないため、自由に値をとれる。 $x = c_1, y = c_2$（定数）とおくと、 $\mathbf{x} = \begin{pmatrix} c_1 \\ c_2 \\ 0 \end{pmatrix} = c_1 \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} + c_2 \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} \quad ((c_1, c_2) \neq (0, 0))$ よって、独立な固有ベクトルとして以下の2つがとれる。 $\mathbf{p}_1 = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}, \quad \mathbf{p}_2 = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ このように、重解であっても独立な固有ベクトルが複数（重解の数だけ）見つかる場合もあります。この場合は対角化可能です。 (ii) $\lambda = 3$ のとき同様に計算すると $x=0, y=0$ となり、固有ベクトルは $\mathbf{p}_3 = {}^t(0, 0, 1)$ となる)
  - Remark (Note：固有ベクトルを求める際、もし方程式の解がまた「$\mathbf{x} = \mathbf{0}$ のみ」になってしまったら計算ミスです。固有値 $\lambda$ が正しく求められていれば、必ず無限個の解（パラメータを含む解）が見つかるはずです)

### §6.4 対角化
**内容:** 対角化の手順、対角化可能な条件

- **1. 対角化とは**
  - Definition 6.4-1 (対角化：$n \times n$ 行列 $A$ に対して、ある正則行列 $P$ を用いて $P^{-1}AP = D$ と変形することを、行列 $A$ の対角化という。ここで $D$ は対角行列である)

- **2. 対角化の手順**
  - Theorem 6.4-1 (対角化の方法：$n \times n$ 行列 $A$ が $n$ 個の線形独立な固有ベクトル $\mathbf{p}_1, \dots, \mathbf{p}_n$ を持つとき、 $A$ は対角化可能である。また、それぞれの固有値を $\lambda_1, \dots, \lambda_n$ とすると、行列 $P$ と $D$ は以下のように構成できる。 $P = [\mathbf{p}_1, \dots, \mathbf{p}_n]$ $D = \begin{pmatrix} \lambda_1 & & 0 \\ & \ddots & \\ 0 & & \lambda_n \end{pmatrix}$ このとき、 $P^{-1}AP = D$ が成り立つ)
  - Proof ($AP = A[\mathbf{p}_1, \dots, \mathbf{p}_n] = [A\mathbf{p}_1, \dots, A\mathbf{p}_n] = [\lambda_1\mathbf{p}_1, \dots, \lambda_n\mathbf{p}_n]$ 一方、 $PD &= [\mathbf{p}_1, \dots, \mathbf{p}_n] \begin{pmatrix} \lambda_1 & & \\ & \ddots & \\ & & \lambda_n \end{pmatrix} \\ &= [\lambda_1\mathbf{p}_1, \dots, \lambda_n\mathbf{p}_n]$ よって $AP = PD$)
  - Example 6.4-1 (Example 6.2-1, 6.3-1 の行列 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ を対角化せよ。解．これまでの計算結果より、固有値 $\lambda_1 = 2$ に対する固有ベクトル $\mathbf{p}_1 = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$、固有値 $\lambda_2 = 5$ に対する固有ベクトル $\mathbf{p}_2 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ が得られている。これらを並べて行列 $P$ を作る。 $P = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix}$ この逆行列 $P^{-1}$ を求めると（$\det P = 1 - (-2) = 3$）、 $P^{-1} = \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}$ これを用いて $P^{-1}AP$ を計算すると、 $P^{-1}AP = \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$ となり、対角成分に固有値 $2, 5$ が並ぶ対角行列になることが確認できる)

- **3. 対角化の応用：行列のn乗**
  - Example 6.4-2 (行列のn乗：Example 6.4-1 の行列 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ について、$A^n$ を求めよ。解．前問より $P^{-1}AP = D = \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$、 $P = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix}, P^{-1} = \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}$ であった。 $A^n = P D^n P^{-1} = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix} \begin{pmatrix} 2^n & 0 \\ 0 & 5^n \end{pmatrix} \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}$ これを計算する)
  - Remark (対角化できない場合：行列式が重解を持ち、かつ対応する固有空間の次元（幾何学的重複度）が重解の個数（代数的重複度）より小さい場合、対角化に必要な数の固有ベクトルが集まらないため、対角化できません)
