# 2-1: 線形代数学II

**前提科目:** 1-1

## Chapter 1: ベクトル空間
**テーマ:** 公理的定義、部分空間、線形結合

### §1.1 ベクトル空間の定義
**内容:** 8つの公理の列挙と意味、スカラー体の役割

- **1. ベクトル空間の公理**
  - Definition 1.1-1 (ベクトル空間 / Vector Space：集合 $V$ と、スカラーの集合（体） $K$ （通常は実数体 $\mathbb{R}$ または複素数体 $\mathbb{C}$）について、 $V$ の任意の元 $\boldsymbol{u}, \boldsymbol{v}, \boldsymbol{w}$ に対する和 $\boldsymbol{u} + \boldsymbol{v} \in V$ と、任意の $c \in K$ に対するスカラー倍 $c\boldsymbol{u} \in V$ が定義されており、以下の8つの公理を満たすとき、$V$ を $K$ 上のベクトル空間（線形空間）といい、その元をベクトルと呼ぶ)
  - Example 1.1-1 ($\mathbb{R}^2$における公理の確認：$\mathbb{R}^2$ に成分ごとの和とスカラー倍を入れた空間で、公理を具体的なベクトルで確かめる。$\boldsymbol{u}=(1,2)$、$\boldsymbol{v}=(3,-1)$、$\boldsymbol{w}=(0,4)$、$c=2$ とする。結合法則：$(\boldsymbol{u}+\boldsymbol{v})+\boldsymbol{w}=(4,1)+(0,4)=(4,5)$、$\boldsymbol{u}+(\boldsymbol{v}+\boldsymbol{w})=(1,2)+(3,3)=(4,5)$ となり一致する。；分配法則 1：$c(\boldsymbol{u}+\boldsymbol{v})=2(4,1)=(8,2)$、$c\boldsymbol{u}+c\boldsymbol{v}=(2,4)+(6,-2)=(8,2)$ となり一致する)
  - Example 1.1-2 (公理を満たさない例（逆ベクトルの欠如）：$\mathbb{R}^2$ の第1象限 $S=\{(x,y)\mid x\geq 0,\ y\geq 0\}$ に通常の和とスカラー倍を考える。和と非負のスカラー倍については $S$ の中で閉じている。しかし $(1,1)\in S$ に対し、$(1,1)+\boldsymbol{w}=(0,0)$ となるベクトルは $\boldsymbol{w}=(-1,-1)$ のみであり、これは $S$ に属さない。したがって逆ベクトルの存在（公理4）が成り立たず、$S$ はベクトル空間ではない)
  - Example 1.1-3 (公理を満たさない例（分配法則の破れ）：$\mathbb{R}^2$ に通常の和と、$c(a,b)=(ca,\,b)$ というスカラー倍を定める。このとき $(1+1)(1,1)=2(1,1)=(2,1)$ であるのに対し、$1(1,1)+1(1,1)=(1,1)+(1,1)=(2,2)$ である。$(2,1)\neq(2,2)$ より分配法則 $(c+d)\boldsymbol{u}=c\boldsymbol{u}+d\boldsymbol{u}$（公理7）が成り立たないので、この演算ではベクトル空間にならない)

- **2. 基本的な性質**
  - Proposition 1.1-1 (ベクトル空間の基本性質：任意のベクトル空間 $V$ において、以下の性質が成り立つ。零ベクトルの一意性：条件を満たす $\boldsymbol{0}$ は、空間内にただ1つ存在する。；逆元の一意性：任意の $\boldsymbol{u}$ に対し、逆元 $-\boldsymbol{u}$ はただ1つ存在する。；零スカラー・零ベクトルの性質：$0\boldsymbol{u} = \boldsymbol{0}, \quad c\boldsymbol{0} = \boldsymbol{0}$が成り立つ（左辺の $0$ はスカラー、右辺の $\boldsymbol{0}$ は零ベクトル）。；$(-1)\boldsymbol{u} = -\boldsymbol{u}$が成り立つ)
  - Proof (まず補助的な事実として、$V$ の元 $\boldsymbol{x}$ が $\boldsymbol{x}+\boldsymbol{x}=\boldsymbol{x}$ を満たすならば $\boldsymbol{x}=\boldsymbol{0}$ であることを示す)
  - Example 1.1-4 (多項式空間での確認：2次以下の実数係数多項式全体の集合を $\mathbb{R}[x]_{\leq 2}$ と書く（多項式の和と実数倍でベクトル空間になることは、§1.2 で改めて扱う）。その元 $p(x)=x^2+3x-2$ を考える。$(-1)p(x)=-x^2-3x+2$ であり、$p(x)+(-1)p(x)=0$（零多項式）となるので、$(-1)p(x)$ が $p(x)$ の逆元である（Proposition 1.1-1 の性質 4）。また $0\cdot p(x)=0\cdot x^2+0\cdot x+0=0$ であり、零スカラーと $p$ の積が零多項式になること（性質 3）が確認できる)

- **3. スカラー体の役割**
  - Remark (スカラー体の役割（$\mathbb{R}$ と $\mathbb{C}$：ベクトル空間は「どの数（スカラー）の集合の上で考えるか」によって性質が変わります。実数体 $\mathbb{R}$ 上で考える場合（実ベクトル空間）と、複素数体 $\mathbb{C}$ 上で考える場合（複素ベクトル空間）が代表的です)
  - Example 1.1-5 (スカラー体による性質の違い：複素数全体 $\mathbb{C}$ を $\mathbb{C}$ 上のベクトル空間とみると、任意の $a+bi$ は $(a+bi)\cdot 1$ と書けるので、$1$ ひとつですべての元を表せる。一方 $\mathbb{C}$ を $\mathbb{R}$ 上のベクトル空間とみると、$a+bi=a\cdot 1+b\cdot i$ のように、実数係数では $1$ と $i$ の2つが必要になる。同じ集合でも、スカラー体の選び方によってベクトル空間としての構造が変わる)

### §1.2 ベクトル空間の例
**内容:** 数ベクトル空間、多項式空間、関数空間、行列空間

- **1. 数ベクトル空間と多項式空間**
  - Example 1.2-1 (数ベクトル空間：実数ベクトル空間 $\mathbb{R}^n$：要素が実数である $n$ 次元列ベクトル（または行ベクトル）の集合。；複素数ベクトル空間 $\mathbb{C}^n$：要素が複素数である $n$ 次元ベクトルの集合。スカラー体も通常は $\mathbb{C}$ とする。；たとえば $\mathbb{C}^2$ では、複素スカラー $i$ を掛けて $i(1,i)=(i,\,i^2)=(i,-1)$ のように計算でき、結果も $\mathbb{C}^2$ に属する)
  - Example 1.2-2 (多項式空間：$p(x) = 2x^2 + 3x + 1$、$q(x) = -x^2 + 5$ とすると、和： $(p + q)(x) = x^2 + 3x + 6$ （これも2次以下の多項式）スカラー倍： $(3p)(x) = 6x^2 + 9x + 3$ （これも2次以下の多項式）となる。このとき零ベクトルは定数関数 $0$ である)

- **2. 関数空間と行列空間**
  - Example 1.2-3 (連続関数空間：$C[a, b]$ はベクトル空間の公理を満たす。たとえば $f(x)=\sin x$、$g(x)=x$ に対し、$(2f-g)(x)=2\sin x-x$ も連続関数であり、$C[a,b]$ の元である)
  - Example 1.2-4 (行列空間：$A=\begin{pmatrix}1&0\\2&3\end{pmatrix}$、$B=\begin{pmatrix}0&1\\-1&2\end{pmatrix}$ とすると、$A+B=\begin{pmatrix}1&1\\1&5\end{pmatrix}$、$2A=\begin{pmatrix}2&0\\4&6\end{pmatrix}$ となり、どちらも $M_2(\mathbb{R})$ に属する)

- **3. ベクトル空間でない例**
  - Example 1.2-5 (自然数の組：$\mathbb{N}^2$ の元 $(1,1)$ に対し、$(1,1)+\boldsymbol{w}=(0,0)$ となる $\boldsymbol{w}$ は $(-1,-1)$ であるが、これは $\mathbb{N}^2$ に属さない。また $(-1)\cdot(1,1)=(-1,-1)\notin\mathbb{N}^2$ であり、スカラー倍についても閉じていない。よって $\mathbb{N}^2$ はベクトル空間ではない)
  - Example 1.2-6 (ちょうど2次の多項式全体：ちょうど2次の多項式全体の集合を考える。$p(x)=x^2+x$ と $q(x)=-x^2+1$ はともにこの集合に属するが、和 $p(x)+q(x)=x+1$ は1次式であり、集合に属さない。和について閉じていないので、ベクトル空間ではない)
  - Remark (反例の見方：和やスカラー倍が定義できていても、公理を1つでも満たさなければベクトル空間ではありません。零ベクトルを含まない集合や、和・スカラー倍について閉じていない集合は典型的な反例です)

### §1.3 部分空間の定義と判定
**内容:** 部分空間の3条件、判定手順

- **1. 部分空間の定義**
  - Definition 1.3-1 (部分空間 / Subspace：$V$ をベクトル空間とする。$V$ の空でない部分集合 $W$ が、$V$ と同じ和とスカラー倍の演算によってそれ自身もベクトル空間となるとき、$W$ を $V$ の部分空間という)
  - Example 1.3-1 (自明な部分空間：任意のベクトル空間 $V$ に対し、$\{\boldsymbol{0}\}$ と $V$ 自身は $V$ の部分空間である。$\{\boldsymbol{0}\}$ では $\boldsymbol{0}+\boldsymbol{0}=\boldsymbol{0}$、$c\boldsymbol{0}=\boldsymbol{0}$ より和とスカラー倍について閉じており、$V$ は $V$ 自身の部分集合として閉じている)

- **2. 部分空間の判定条件**
  - Theorem 1.3-1 (部分空間の3条件による判定：$V$ をベクトル空間、$W$ を $V$ の部分集合とする。$W$ が $V$ の部分空間であるための必要十分条件は、以下の3条件を満たすことである。零ベクトルを含む： $\boldsymbol{0} \in W$ （これにより $W$ が空集合でないことが保証される）。；和について閉じている：任意の $\boldsymbol{u}, \boldsymbol{v} \in W$ に対して、$\boldsymbol{u} + \boldsymbol{v} \in W$。；スカラー倍について閉じている：任意の $\boldsymbol{u} \in W$ と任意のスカラー $c$ に対して、$c\boldsymbol{u} \in W$)
  - Proof (必要性を示す。$W$ が部分空間であるとする。$W$ は $V$ と同じ演算でベクトル空間であるから、和とスカラー倍について閉じている（条件 2, 3）)
  - Remark (判定の注意点（まず零ベクトルを探す：部分空間であることを示す際は、何より先に「零ベクトル $\boldsymbol{0}$ がそこに含まれるか？」を確認するのがコツです)

- **3. 部分空間の例と非例**
  - Example 1.3-2 (原点を通る平面：$V=\mathbb{R}^3$ の部分集合 $W=\{(x,y,z)\mid 2x-3y+z=0\}$ は部分空間である。零ベクトル：$(0,0,0)$ は $2\cdot 0-3\cdot 0+0=0$ を満たす。；和：$(x_1,y_1,z_1),(x_2,y_2,z_2)\in W$ のとき $2(x_1+x_2)-3(y_1+y_2)+(z_1+z_2)=0+0=0$ となり、和も $W$ に属する。；スカラー倍：$2(cx_1)-3(cy_1)+(cz_1)=c(2x_1-3y_1+z_1)=0$ となる。；以上より3条件を満たす)
  - Example 1.3-3 (反例（零ベクトルを含まない）：$W=\{(x,y,z)\mid x+y+z=1\}$ は、$(0,0,0)$ が $0\neq 1$ より $W$ に属さないので、零ベクトルを含まず部分空間ではない)
  - Example 1.3-4 (反例（和について閉じない）：$W=\{(x,y)\in\mathbb{R}^2\mid xy=0\}$（座標軸の和集合）を考える。$(1,0)$ と $(0,1)$ はともに $W$ に属するが、その和 $(1,1)$ は $1\cdot 1=1\neq 0$ より $W$ に属さない。和について閉じていないので部分空間ではない)
  - Example 1.3-5 (行列空間の部分空間：$M_2(\mathbb{R})$ の対称行列全体 $W=\{A\mid A^T=A\}$ は部分空間である。零行列は $O^T=O$ を満たし、$A^T=A$、$B^T=B$ ならば $(A+B)^T=A^T+B^T=A+B$、$(cA)^T=cA^T=cA$ となるので、和とスカラー倍について閉じている)

### §1.4 線形結合と生成系
**内容:** 線形結合の定義、生成される部分空間

- **1. 線形結合**
  - Definition 1.4-1 (線形結合 / Linear Combination：ベクトル空間 $V$ のいくつかのベクトル $\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n$ とスカラー $c_1, c_2, \dots, c_n$ を用いて、 $c_1 \boldsymbol{v}_1 + c_2 \boldsymbol{v}_2 + \dots + c_n \boldsymbol{v}_n$ の形で表されるベクトルを、ベクトル $\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n$ の線形結合（または一次結合）という)
  - Example 1.4-1 (線形結合で表せるかの判定：$\boldsymbol{b}=(4,3,5)$ が $\boldsymbol{v}_1=(1,1,1)$、$\boldsymbol{v}_2=(1,2,3)$ の線形結合で書けるか調べる。$\boldsymbol{b}=c_1\boldsymbol{v}_1+c_2\boldsymbol{v}_2$ とおくと、$c_1+c_2=4$、$c_1+2c_2=3$、$c_1+3c_2=5$ である。第1式と第2式から $c_2=-1$、$c_1=5$ を得るが、第3式の左辺は $5+3(-1)=2\neq 5$ となり矛盾する。したがって $\boldsymbol{b}$ は $\boldsymbol{v}_1,\boldsymbol{v}_2$ の線形結合では表せない)

- **2. 生成系（スパン）**
  - Definition 1.4-2 (生成系・スパン / Span：ベクトル空間 $V$ のベクトル $\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n$ に対し、これらを用いたすべての線形結合の集合を、$\{\boldsymbol{v}_1, \dots, \boldsymbol{v}_n\}$ の張る部分空間（または生成される部分空間）といい、次のように表す。 $\mathrm{Span}\{\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n\} = \{ c_1 \boldsymbol{v}_1 + c_2 \boldsymbol{v}_2 + \dots + c_n \boldsymbol{v}_n \mid c_i \in K \}$ （記号として $\langle \boldsymbol{v}_1, \dots, \boldsymbol{v}_n \rangle$ を用いることもある）)
  - Example 1.4-2 ($\mathbb{R}^3$ のスパン：$\mathrm{Span}\{(1,0,0),(0,1,0)\}=\{(a,b,0)\mid a,b\in\mathbb{R}\}$ は $xy$ 平面（$z=0$）である。$(2,3,0)=2(1,0,0)+3(0,1,0)$ はこのスパンに含まれるが、$(0,0,1)$ は第3成分が $0$ でないので含まれない)
  - Example 1.4-3 (冗長な生成系：$\mathrm{Span}\{(1,2),(2,4)\}$ を考える。$(2,4)=2(1,2)$ であるから、任意の線形結合は $c_1(1,2)+c_2(2,4)=(c_1+2c_2)(1,2)$ となり、直線 $y=2x$ に一致する。2本のベクトルを使っても $\mathbb{R}^2$ 全体は生成できない)

- **3. スパンの性質**
  - Proposition 1.4-1 (スパンは最小の部分空間である：集合 $W = \mathrm{Span}\{\boldsymbol{v}_1, \dots, \boldsymbol{v}_n\}$ は、それ自体が $V$ の部分空間となる。；$W$ は、元のベクトル $\boldsymbol{v}_1, \dots, \boldsymbol{v}_n$ をすべて含む最小の部分空間である)
  - Proof ($W$ に属するベクトルは $\boldsymbol{x}=c_1\boldsymbol{v}_1+\dots+c_n\boldsymbol{v}_n$ の形に書ける。 $W$ が部分空間であることを Theorem 1.3-1 を用いて示す)
  - Example 1.4-4 (スパンが変わらない例：$\boldsymbol{v}_3=\boldsymbol{v}_1+\boldsymbol{v}_2$ とすると、$c_1\boldsymbol{v}_1+c_2\boldsymbol{v}_2+c_3\boldsymbol{v}_3=(c_1+c_3)\boldsymbol{v}_1+(c_2+c_3)\boldsymbol{v}_2$ となる。したがって $\mathrm{Span}\{\boldsymbol{v}_1,\boldsymbol{v}_2,\boldsymbol{v}_3\}\subseteq\mathrm{Span}\{\boldsymbol{v}_1,\boldsymbol{v}_2\}$ であり、逆の包含は自明なので $\mathrm{Span}\{\boldsymbol{v}_1,\boldsymbol{v}_2\}=\mathrm{Span}\{\boldsymbol{v}_1,\boldsymbol{v}_2,\boldsymbol{v}_3\}$ である。既存の線形結合で表されるベクトルを加えてもスパンは変わらない)
  - Remark (「生成する」という言葉の意味：スパンは、与えられたベクトルから和とスカラー倍だけで到達できるベクトルの全体です。たとえば $\mathbb{R}^3$ の1本の非零ベクトルのスパンは原点を通る直線、線形独立な2本のスパンは原点を通る平面、線形独立な3本のスパンは空間全体になります)

### §1.5 部分空間の和と直和
**内容:** 部分空間の共通部分、和空間の次元公式、直和の条件

- **1. 共通部分と和空間**
  - Definition 1.5-1 (部分空間の共通部分と和空間：ベクトル空間 $V$ の2つの部分空間 $W_1, W_2$ について：共通部分 (Intersection) $W_1 \cap W_2$：両方に属するベクトル全体の集合。 $W_1 \cap W_2 = \{ \boldsymbol{x} \in V \mid \boldsymbol{x} \in W_1 \text{ かつ } \boldsymbol{x} \in W_2 \}$ ；和空間 (Sum space) $W_1 + W_2$：それぞれの空間から1つずつ持ってきたベクトルの「和」として表せるベクトル全体の集合。 $W_1 + W_2 = \{ \boldsymbol{x}_1 + \boldsymbol{x}_2 \mid \boldsymbol{x}_1 \in W_1, \boldsymbol{x}_2 \in W_2 \}$)
  - Example 1.5-1 ($\mathbb{R}^3$ の2つの平面：$\mathbb{R}^3$ の $xy$ 平面 $U=\{(a,b,0)\}$ と $yz$ 平面 $W=\{(0,b,c)\}$ を考える。共通部分は $U\cap W=\{(0,b,0)\}$（$y$ 軸）である。また任意の $(a,b,c)$ は $(a,b,0)+(0,0,c)$ と $U$ の元と $W$ の元の和で書けるので、$U+W=\mathbb{R}^3$ である)
  - Proposition 1.5-1 (共通部分と和空間は部分空間になる：$W_1, W_2$ が部分空間ならば、その共通部分 $W_1 \cap W_2$ および和空間 $W_1 + W_2$ もまた $V$ の部分空間となる)
  - Proof (共通部分 $W_1 \cap W_2$ の証明： $W_1, W_2$ は部分空間なので、ともに零ベクトル $\boldsymbol{0}$ を含む。よって $\boldsymbol{0} \in W_1 \cap W_2$)
  - Example 1.5-2 (和集合は部分空間でない：$\mathbb{R}^2$ の $x$ 軸 $A=\{(a,0)\}$ と $y$ 軸 $B=\{(0,b)\}$ は部分空間であるが、和集合 $A\cup B$ は $(1,0)+(0,1)=(1,1)$ を含まないので和について閉じておらず、部分空間ではない。部分空間の「和」$A+B$（今の例では $\mathbb{R}^2$ 全体）は和集合とは異なる)

- **2. 次元定理（和空間の次元）**
  - Theorem 1.5-1 (和空間の次元定理：有限次元ベクトル空間 $V$ の部分空間 $W_1, W_2$ について、以下の関係が成り立つ： $\dim(W_1 + W_2) = \dim W_1 + \dim W_2 - \dim(W_1 \cap W_2)$)
  - Proof (部分空間の次元は基底のベクトルの個数である（※次元と基底の厳密な定義は次章で扱うが、ここでは既知として証明する）。まず、共通部分 $W_1 \cap W_2$ の基底を $\{\boldsymbol{u}_1, \dots, \boldsymbol{u}_k\}$ とする。すなわち $\dim(W_1 \cap W_2) = k$ である)
  - Example 1.5-3 (次元定理の確認：Example 1.5-1 の $U,W$ について、$\dim U=2$、$\dim W=2$、$\dim(U\cap W)=1$（$y$ 軸）であるから、$\dim(U+W)=2+2-1=3$ となり、$U+W=\mathbb{R}^3$ の次元 $3$ と一致する)

- **3. 直和 (Direct Sum)**
  - Definition 1.5-2 (直和：和空間 $W = W_1 + W_2$ に属する任意のベクトル $\boldsymbol{x}$ に対して、 $\boldsymbol{x} = \boldsymbol{x}_1 + \boldsymbol{x}_2 \quad (\boldsymbol{x}_1 \in W_1, \boldsymbol{x}_2 \in W_2)$ という表現がただ1通りに（一意に）定まるとき、この和を直和 (Direct sum) といい、$W_1 \oplus W_2$ と表す)
  - Example 1.5-4 (直和の例と直和でない例：$\mathbb{R}^2$ の部分空間 $W_1=\mathrm{Span}\{(1,0)\}$、$W_2=\mathrm{Span}\{(0,1)\}$ について、任意のベクトル $(a,b)$ は $(a,0)+(0,b)$ とただ一通りに書けるので、$\mathbb{R}^2=W_1\oplus W_2$ である（$W_1\cap W_2=\{\boldsymbol{0}\}$）。一方、$\mathbb{R}^3$ の $xy$ 平面 $W_1$ と $xz$ 平面 $W_2$ の和は $\mathbb{R}^3$ であるが、共通部分が $x$ 軸であり、たとえば $(1,0,0)=(1,0,0)+\boldsymbol{0}=\boldsymbol{0}+(1,0,0)$ と2通りに分解できるので直和ではない)
  - Theorem 1.5-2 (直和の同値条件：部分空間 $W_1, W_2$ の和空間 $W = W_1 + W_2$ が直和となる（$W_1 \oplus W_2$ と書ける）ためには、以下の条件のいずれか（すべて同値）を満たすことが必要十分である。任意のベクトル $\boldsymbol{x} \in W$ の分解 $\boldsymbol{x} = \boldsymbol{x}_1 + \boldsymbol{x}_2$ が一意的である（定義）。；$\boldsymbol{0} = \boldsymbol{x}_1 + \boldsymbol{x}_2$ （$\boldsymbol{x}_1 \in W_1, \boldsymbol{x}_2 \in W_2$）ならば、$\boldsymbol{x}_1 = \boldsymbol{0}$ かつ $\boldsymbol{x}_2 = \boldsymbol{0}$ となる。；ベクトル空間としての共通部分が零ベクトルのみである： $W_1 \cap W_2 = \{\boldsymbol{0}\}$)
  - Proof (まず、条件1（表現の一意性）は「直和であること」の定義そのものであるため、条件1, 2, 3が互いに同値であることを示せば、それらがすべて「直和であること（$W_1 \oplus W_2$）」と同値であることが示されたことになる)
  - Example 1.5-5 (直和になる例：$\mathbb{R}^2=\{(a,0)\}\oplus\{(0,b)\}$ は、任意の $(a,b)=(a,0)+(0,b)$ の分解が一意なので直和である。もう1つの例として、$\mathbb{R}^3$ の平面 $P=\{x+y+z=0\}$ と直線 $L=\mathrm{Span}\{(1,1,1)\}$ を考える。$(t,t,t)\in P$ とすると $3t=0$ より $t=0$ なので $P\cap L=\{\boldsymbol{0}\}$ であり、$\dim P+\dim L=2+1=3$ から $\mathbb{R}^3=P\oplus L$ となる)
  - Example 1.5-6 (直和にならない例：Example 1.5-1 の $U$（$xy$ 平面）と $W$（$yz$ 平面）は $U\cap W$ が $y$ 軸であり、零ベクトルのみではない。実際、$(0,1,0)=(0,1,0)+\boldsymbol{0}=\boldsymbol{0}+(0,1,0)$ と2通りに分解でき、分解が一意でないので $U+W$ は直和ではない)
  - Remark (直和と次元の足し算：直和のとき、共通部分は零ベクトルだけなので、その次元は $0$ です（$\dim(W_1 \cap W_2) = 0$）。したがって、和空間の次元定理（Theorem 1.5-1）は、次のような単純な足し算になります)

---

## Chapter 2: 線形独立・線形従属
**テーマ:** 厳密な定義、基底、次元

### §2.1 線形独立・従属の定義
**内容:** 線形独立と線形従属の定義と幾何学的意味

- **1. 線形独立・線形従属の定義**
  - Definition 2.1-1 (線形独立・線形従属：ベクトル空間 $V$ のいくつかのベクトル $\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n$ について、以下の関係式（自明な関係と呼ぶ）を考える。 $c_1 \boldsymbol{v}_1 + c_2 \boldsymbol{v}_2 + \dots + c_n \boldsymbol{v}_n = \boldsymbol{0}$ 線形独立 (Linearly Independent)：上の式が成り立つようなスカラーの組が $c_1 = c_2 = \dots = c_n = 0$ のただ1通りしかない（自明な解しかもたない）とき、これらは線形独立（または一次独立）であるという。；線形従属 (Linearly Dependent)：線形独立でないとき、すなわち $c_1, \dots, c_n$ の中に少なくとも1つは $0$ でないものが存在して上の式が成り立つとき、これらは線形従属（または一次従属）であるという)
  - Example 2.1-1 (線形独立・線形従属の例：$\mathbb{R}^2$ の $(1,0),(0,1)$ では、$c_1(1,0)+c_2(0,1)=(c_1,c_2)=(0,0)$ から $c_1=c_2=0$ となるので線形独立である。一方 $(1,2),(2,4)$ では $2(1,2)-1\cdot(2,4)=(0,0)$ と自明でない関係式があるので線形従属である)
  - Remark (定義の意味（他で代用できるか？：線形従属の定義式で、仮に $c_1 \neq 0$ だったとします)
  - Example 2.1-2 ($\mathbb{R}^3$ の3ベクトルの判定：$(1,0,0),(0,1,0),(1,1,0)$ について $1\cdot(1,0,0)+1\cdot(0,1,0)+(-1)\cdot(1,1,0)=(0,0,0)$ が成り立ち、係数 $(1,1,-1)$ は自明でないので線形従属である。一方、標準基底 $\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3$ では $c_1\boldsymbol{e}_1+c_2\boldsymbol{e}_2+c_3\boldsymbol{e}_3=(c_1,c_2,c_3)=(0,0,0)$ から成分比較により $c_1=c_2=c_3=0$ となり、線形独立である)
  - Example 2.1-3 (多項式空間での判定：多項式空間 $\mathbb{R}[x]_{\leq 2}$ で $1,x,x^2$ が線形独立であることを確かめる。$c_0+c_1x+c_2x^2=0$ が $x$ の恒等式として成り立つとすると、$x=0$ で $c_0=0$、$x=1$ で $c_1+c_2=0$、$x=-1$ で $-c_1+c_2=0$ を得る。後の2式から $c_1=c_2=0$ となり、すべての係数が $0$ であるから線形独立である)
  - Example 2.1-4 (関数空間での判定：関数空間 $C(\mathbb{R})$ で $\sin x$ と $\cos x$ が線形独立であることを確かめる。$c_1\sin x+c_2\cos x=0$ がすべての $x$ で成り立つとする。$x=0$ を代入すると $c_2=0$、$x=\pi/2$ を代入すると $c_1=0$ を得る。よって線形独立である)

- **2. 幾何学的意味**
  - Example 2.1-5 ($\mathbb{R}^2$ での確認：$(1,2)$ と $(2,4)$ は $(2,4)=2(1,2)$ より一方が他方の定数倍であり、同一直線上にあるので線形従属である。一方 $(1,2)$ と $(3,1)$ は、これらを並べた行列の行列式が $1\cdot 1-2\cdot 3=-5\neq 0$ であるから平行でなく、線形独立である)

- **3. 基本的な性質**
  - Proposition 2.1-1 (零ベクトルを含む集合は線形従属：ベクトル空間 $V$ のベクトルの集合 $S = \{\boldsymbol{v}_1, \dots, \boldsymbol{v}_n\}$ が零ベクトル $\boldsymbol{0}$ を含むならば、$S$ は必ず線形従属である)
  - Proof (一般性を失わず、$\boldsymbol{v}_1 = \boldsymbol{0}$ と仮定する)
  - Proposition 2.1-2 (線形従属の特徴づけ：$\boldsymbol{v}_1,\dots,\boldsymbol{v}_n$ が線形従属であるための必要十分条件は、あるベクトル $\boldsymbol{v}_i$ が残りのベクトルの線形結合で表せることである)
  - Proof (（$\Rightarrow$）自明でない線形関係式 $c_1\boldsymbol{v}_1+\dots+c_n\boldsymbol{v}_n=\boldsymbol{0}$ をとり、$c_i\neq 0$ となる $i$ を1つ選ぶ)
  - Example 2.1-6 (線形結合で表せる例：$\boldsymbol{v}_1=(1,0,1)$、$\boldsymbol{v}_2=(0,1,1)$、$\boldsymbol{v}_3=(1,2,3)$ について、$\boldsymbol{v}_1+2\boldsymbol{v}_2=(1,0,1)+(0,2,2)=(1,2,3)=\boldsymbol{v}_3$ が成り立つ。$\boldsymbol{v}_3$ が他の2つの線形結合で表されるので、Proposition 2.1-2 により線形従属である)

### §2.2 線形独立の判定法
**内容:** 行列の行基本変形を用いた判定、零空間との関係

- **1. 行基本変形（連立方程式）を用いた判定**
  - Proposition 2.2-1 (行基本変形による線形独立の判定手順：$m$ 次元列ベクトル $\boldsymbol{v}_1, \dots, \boldsymbol{v}_n$ に対し、これらを列ベクトルとする $m \times n$ 行列 $A = [\boldsymbol{v}_1 \ \dots \ \boldsymbol{v}_n]$ を作る。この行列 $A$ に対して行基本変形を行い、階段行列（行階段形） $U$ に変形したときのピボット（各行の最も左にある0でない成分）の数を $r$ （行列の階数・ランク）とする。 $r = n$ （ピボットの数が元のベクトルの本数と等しい）ならば、これらは線形独立である。（連立方程式 $A\boldsymbol{x} = \boldsymbol{0}$ は自明な解 $\boldsymbol{x} = \boldsymbol{0}$ しかもたない）；$r < n$ ならば、これらは線形従属である。（自由な変数（パラメータ）が存在し、無数に非自明な解をもつ）)
  - Proof (連立一次方程式 $A\boldsymbol{x} = \boldsymbol{0}$ において、行基本変形は解集合を変化させない。変形後の階段行列 $U$ において、もし $r = n$ であれば、$n$ 個のすべての列にピボットが存在する)
  - Example 2.2-1 (線形従属の判定：$\boldsymbol{v}_1=(1,2,1)$、$\boldsymbol{v}_2=(0,1,1)$、$\boldsymbol{v}_3=(1,3,2)$ を列とする行列 $A=\begin{pmatrix}1&0&1\\2&1&3\\1&1&2\end{pmatrix}$ を行基本変形する。第2行から第1行の2倍を、第3行から第1行を引くと $\begin{pmatrix}1&0&1\\0&1&1\\0&1&1\end{pmatrix}$、さらに第3行から第2行を引くと $\begin{pmatrix}1&0&1\\0&1&1\\0&0&0\end{pmatrix}$ となり、階数は $2<3$ である。したがって線形従属であり、実際に $\boldsymbol{v}_1+\boldsymbol{v}_2-\boldsymbol{v}_3=(1,3,2)-(1,3,2)=\boldsymbol{0}$ が成り立つ)
  - Example 2.2-2 (線形独立の判定：$(1,0,1)$、$(0,1,1)$、$(1,1,0)$ を列とする行列 $B=\begin{pmatrix}1&0&1\\0&1&1\\1&1&0\end{pmatrix}$ の行列式を第1行で展開すると $1\cdot(0-1)-0+1\cdot(0-1)=-2\neq 0$ となる。したがって階数は $3$ であり、3本のベクトルは線形独立である)

- **2. 零空間（カーネル）との関係**
  - Definition 2.2-1 (零空間・核空間：$m \times n$ 行列 $A$ に対して、斉次連立一次方程式 $A\boldsymbol{x} = \boldsymbol{0}$ を満たすような $\boldsymbol{x} \in \mathbb{R}^n$ 全体の集合を $A$ の零空間（Null space）または核（Kernel）といい、$\mathrm{Ker}(A)$ または $N(A)$ と表す。 $\mathrm{Ker}(A) = \{ \boldsymbol{x} \in \mathbb{R}^n \mid A\boldsymbol{x} = \boldsymbol{0} \}$ ※和とスカラー倍について閉じているため、零空間は $\mathbb{R}^n$ の部分空間となる)
  - Example 2.2-3 (零空間の計算：Example 2.2-1 の行列 $A$ について $A\boldsymbol{x}=\boldsymbol{0}$ を解く。行基本変形の結果から $x_1+x_3=0$、$x_2+x_3=0$ となり、$x_3=t$ とおくと $\boldsymbol{x}=t(-1,-1,1)$ である。よって $\mathrm{Ker}(A)=\mathrm{Span}\{(-1,-1,1)\}$ であり、これは線形関係式 $\boldsymbol{v}_1+\boldsymbol{v}_2-\boldsymbol{v}_3=\boldsymbol{0}$ の係数 $(1,1,-1)$ の定数倍に一致する)
  - Theorem 2.2-1 (線形独立と零空間の自明性：行列 $A = [\boldsymbol{v}_1 \ \dots \ \boldsymbol{v}_n]$ の列ベクトルが線形独立である必要十分条件は、その零空間が零ベクトルのみからなること（自明であること）、すなわち $\mathrm{Ker}(A) = \{\boldsymbol{0}\}$ となることである)
  - Proof ($A\boldsymbol{x} = \boldsymbol{0}$ という式は、成分表示すると $x_1\boldsymbol{v}_1 + \dots + x_n\boldsymbol{v}_n = \boldsymbol{0}$ という線形結合の式に他ならない)
  - Example 2.2-4 (零空間による判定の対比：Example 2.2-2 の行列 $B$ は $\det B=-2\neq 0$ より $B\boldsymbol{x}=\boldsymbol{0}$ は自明な解のみをもち、$\mathrm{Ker}(B)=\{\boldsymbol{0}\}$ であるから列は線形独立である。一方 Example 2.2-3 の行列 $A$ は $\mathrm{Ker}(A)\neq\{\boldsymbol{0}\}$ であるから列は線形従属である。零空間が零のみかどうかで、両者が区別される)

- **3. ベクトルの本数と次元の関係**
  - Proposition 2.2-2 (次元を超える本数のベクトルは線形従属：$\mathbb{R}^m$ の $n$ 本のベクトル $\boldsymbol{v}_1,\dots,\boldsymbol{v}_n$ は、$n>m$ ならば線形従属である)
  - Proof (列ベクトルを並べた $m\times n$ 行列の階数は行数 $m$ 以下である。$n>m$ のとき階数は $n$ 未満なので、斉次連立方程式 $A\boldsymbol{x}=\boldsymbol{0}$ には自由変数が存在し、自明でない解をもつ。これは Theorem 2.2-1 により列ベクトルが線形従属であることを意味する)
  - Example 2.2-5 ($\mathbb{R}^2$ の3本のベクトル：$\mathbb{R}^2$ の3本のベクトル $(1,0)$、$(0,1)$、$(1,1)$ については、$(1,0)+(0,1)-(1,1)=(0,0)$ という自明でない関係式が成り立つので線形従属である。これは Proposition 2.2-2 の $n=3>m=2$ の場合に対応する)
  - Remark (判定の手順と使い分け：実際に線形独立性を調べるときは、行列を作って行基本変形を行うのが基本の手順です。ベクトルの本数が次元より多いとき（Proposition 2.2-2）は計算をするまでもなく線形従属と分かるため、まず本数と次元を比べる習慣をつけると効率的です)

### §2.3 基底の定義と性質
**内容:** 生成系かつ線形独立、基底を構成するベクトルの個数の一意性

- **1. 基底の定義**
  - Definition 2.3-1 (基底 / Basis：ベクトル空間 $V$ のいくつかのベクトルからなる集合 $B = \{\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n\}$ が以下の2つの条件を両方とも満たすとき、$B$ は $V$ の基底であるという。生成系（スパン）である： $V$ の任意のベクトルは、$B$ の線形結合として表せる（$V = \mathrm{Span}(B)$）。；線形独立である： $B$ のベクトルの間に自明でない線形関係が存在しない（無駄なベクトルが含まれていない）)
  - Example 2.3-1 (基底の例：多項式空間 $\mathbb{R}[x]_{\leq 2}$ では $\{1,x,x^2\}$ が基底である。任意の多項式 $a+bx+cx^2$ はこの3つの線形結合であり、$a+bx+cx^2=0$（多項式として零）となるのは $a=b=c=0$ のときに限るので、線形独立でもある)
  - Remark (基底の意味（一意な座標決定：この2つの条件が揃うと何が嬉しいのでしょうか？それは「任意のベクトルを一意に表現できる」ようになることです。条件1により、どんなベクトルも表現は可能です)
  - Example 2.3-2 (標準基底：$\mathbb{R}^3$ の標準基底 $\boldsymbol{e}_1=(1,0,0)$、$\boldsymbol{e}_2=(0,1,0)$、$\boldsymbol{e}_3=(0,0,1)$ は、任意の $(a,b,c)=a\boldsymbol{e}_1+b\boldsymbol{e}_2+c\boldsymbol{e}_3$ より生成系であり、Example 2.1-2 により線形独立でもあるので基底である)
  - Example 2.3-3 (多項式空間と行列空間の基底：$\mathbb{R}[x]_{\leq 2}$ では、任意の $a+bx+cx^2$ が $1,x,x^2$ の線形結合であるので生成系であり、Example 2.1-3 により線形独立でもあるから $\{1,x,x^2\}$ は基底である。$M_2(\mathbb{R})$ では、行列単位 $E_{11},E_{12},E_{21},E_{22}$ により $\begin{pmatrix}a&b\\c&d\end{pmatrix}=aE_{11}+bE_{12}+cE_{21}+dE_{22}$ と表され、成分比較から係数がすべて $0$ のときのみ零行列になるので基底である)
  - Example 2.3-4 (基底でない例：$\{(1,0),(2,0)\}$ は $2(1,0)-(2,0)=\boldsymbol{0}$ より線形従属であり、基底ではない。また $\{(1,0)\}$ は線形独立であるが、$(0,1)$ を線形結合で表せないので $\mathbb{R}^2$ を生成せず、基底ではない)
  - Example 2.3-5 (標準基底以外の基底：$\mathbb{R}^2$ の $\{(1,1),(1,-1)\}$ を考える。$c_1(1,1)+c_2(1,-1)=(0,0)$ なら $c_1+c_2=0$、$c_1-c_2=0$ より $c_1=c_2=0$ で線形独立である。また任意の $(a,b)$ は $(a,b)=\frac{a+b}{2}(1,1)+\frac{a-b}{2}(1,-1)$ と書けるので生成系でもあり、基底である)

- **2. 基底による表示の一意性**
  - Proposition 2.3-1 (基底による表示の一意性：$\{\boldsymbol{v}_1,\dots,\boldsymbol{v}_n\}$ を $V$ の基底とする。このとき $V$ の任意のベクトル $\boldsymbol{x}$ に対し、$\boldsymbol{x}=c_1\boldsymbol{v}_1+\dots+c_n\boldsymbol{v}_n$ となる係数 $c_1,\dots,c_n$ はただ1通りに定まる)
  - Proof (基底は生成系であるから、このような係数は少なくとも1組存在する。2通りの表示 $\boldsymbol{x}=\sum c_i\boldsymbol{v}_i=\sum d_i\boldsymbol{v}_i$ があるとすると、差をとって $\sum(c_i-d_i)\boldsymbol{v}_i=\boldsymbol{0}$ となる)

- **3. 基底の個数の一意性**
  - Lemma 2.3-1 (生成系より多くのベクトルは線形従属：ベクトル空間 $V$ が $m$ 個のベクトル $\boldsymbol{a}_1,\dots,\boldsymbol{a}_m$ で生成されるならば、$V$ の任意の $n$ 個のベクトル $\boldsymbol{b}_1,\dots,\boldsymbol{b}_n$ は、$n>m$ のとき線形従属である)
  - Proof (各 $\boldsymbol{b}_j$ は生成系の線形結合として $\displaystyle \boldsymbol{b}_j=\sum_{i=1}^mp_{ij}\boldsymbol{a}_i$ と書ける)
  - Theorem 2.3-1 (有限次元ベクトル空間の基底の個数は一定：ベクトル空間 $V$ が有限個のベクトルからなる基底をもつとする（このような空間を有限次元という）。このとき、$V$ の任意の2つの基底の要素の個数は常に等しい)
  - Proof ($V$ の基底 $A$（$m$ 個）と基底 $B$（$n$ 個）をとる。$A$ は $V$ を生成するから、$n>m$ であれば Lemma 2.3-1 により $B$ は線形従属となるが、これは $B$ が線形独立であることに反する。よって $n\leq m$ である。$A$ と $B$ の役割を入れ替えれば $m\leq n$ を得る)
  - Example 2.3-6 (異なる基底の個数：$\mathbb{R}[x]_{\leq 2}$ の基底 $\{1,x,x^2\}$ と $\{1,\,1+x,\,1+x+x^2\}$ はどちらも3個である。後者が基底であることは、$x=(1+x)-1$、$x^2=(1+x+x^2)-(1+x)$ より $1,x,x^2$ が後者の線形結合で表されて生成系となり、3個の元からなる生成系が $\dim=3$ の空間の中にあることから基底となる（Proposition 2.4-2）ことで確認できる)

### §2.4 次元と基底の拡張定理
**内容:** 次元の定義、線形独立なベクトル群の基底への拡張

- **1. 次元の定義**
  - Definition 2.4-1 (ベクトル空間の次元：ベクトル空間 $V$ が $n$ 個のベクトルからなる基底をもつとき、$V$ の次元（Dimension）は $n$ であるといい、$\dim V = n$ と表す。 $V = \{\boldsymbol{0}\}$ の場合（零ベクトルのみの空間）、基底は空集合（個数0）と考え、$\dim V = 0$ とする。；有限個のベクトルで生成されない場合（例えば連続関数空間など）、$V$ は「無限次元である」という。本章では主に有限次元ベクトル空間を扱う)
  - Example 2.4-1 (基本的な空間の次元：$\dim\mathbb{R}^n=n$（標準基底が $n$ 個）、$\dim\mathbb{R}[x]_{\leq n}=n+1$（基底 $1,x,\dots,x^n$）、$\dim M_{m\times n}(\mathbb{R})=mn$（行列単位が $mn$ 個）、$\dim\mathbb{C}^n=n$（$\mathbb{C}$ 上の次元）である)
  - Example 2.4-2 (部分空間の次元の計算：$W=\{(x,y,z)\mid 2x-3y+z=0\}$ の元は $z=-2x+3y$ を用いて $(x,y,-2x+3y)=x(1,0,-2)+y(0,1,3)$ と書ける。$(1,0,-2)$ と $(0,1,3)$ は線形独立なので $W$ の基底であり、$\dim W=2$ である)
  - Example 2.4-3 (無限次元の例：多項式全体 $\mathbb{R}[x]$ を考える。有限個の多項式 $p_1,\dots,p_k$ の次数の最大値を $d$ とすると、それらの線形結合の次数は $d$ 以下であり、$x^{d+1}$ は表せない。したがって有限個のベクトルでは生成できず、$\mathbb{R}[x]$ は無限次元である)

- **2. 基底の拡張定理**
  - Theorem 2.4-1 (線形独立な集合の基底への拡張：$n$ 次元ベクトル空間 $V$ において、$k$ 個のベクトル $\{\boldsymbol{v}_1, \dots, \boldsymbol{v}_k\}$ が線形独立であるとする（$k \le n$）。このとき、$V$ から適切な $(n-k)$ 個のベクトル $\boldsymbol{v}_{k+1}, \dots, \boldsymbol{v}_n$ を付け加えて、 $\{\boldsymbol{v}_1, \dots, \boldsymbol{v}_k, \boldsymbol{v}_{k+1}, \dots, \boldsymbol{v}_n\}$ を $V$ の基底にすることができる)
  - Proof ($V$ の基底 $\{\boldsymbol{u}_1,\dots,\boldsymbol{u}_n\}$ をとり、ベクトルの列 $\boldsymbol{v}_1,\dots,\boldsymbol{v}_k,\boldsymbol{u}_1,\dots,\boldsymbol{u}_n$ を考える。この列は $V$ を生成する)
  - Example 2.4-4 (基底への拡張の計算：$\mathbb{R}^3$ で線形独立な $\{(1,1,0)\}$ を基底に拡張する。$(1,0,0)$ と $(0,0,1)$ を追加した行列 $\begin{pmatrix}1&1&0\\1&0&0\\0&0&1\end{pmatrix}$ の行列式を第3列で展開すると $1\cdot(0-1)=-1\neq 0$ となるので、3本は線形独立で $\mathbb{R}^3$ の基底である)

- **3. 部分空間の次元**
  - Proposition 2.4-1 (部分空間の次元は全体空間の次元以下：$n$ 次元ベクトル空間 $V$ の部分空間 $W$ について、以下が成り立つ。 $\dim W \le \dim V$ （部分空間の次元が全体を超えることはない）。；$\dim W = \dim V$ ならば、$W = V$ である（部分が全体と同じ広がりを持つなら、それは全体そのものである）)
  - Proof ($W$ の基底の存在から示す。$V$ は $n$ 個のベクトルで生成されるので、Lemma 2.3-1 により $V$ の線形独立なベクトルの個数は $n$ 以下である。$W$ から線形独立なベクトルを一つずつ選び、これ以上追加できなくなったところで止める)
  - Example 2.4-5 (次元の一致から部分空間が全体と等しい例：$W=\mathrm{Span}\{(1,0,0),(0,1,0),(1,1,1)\}$ を考える。3本のベクトルを列とする行列は上三角行列で行列式が $1\neq 0$ となるので線形独立であり、$\dim W=3=\dim\mathbb{R}^3$ である。Proposition 2.4-1 により $W=\mathbb{R}^3$ となる)
  - Proposition 2.4-2 (次元と同数のベクトルによる基底の判定：$n$ 次元ベクトル空間 $V$ において、$n$ 個の線形独立なベクトル、または $n$ 個のベクトルからなる生成系は、いずれも $V$ の基底である)
  - Proof ($n$ 個の線形独立なベクトルは Theorem 2.4-1 により $n$ 個の基底に拡張できるが、追加の必要はなく、そのまま基底である)
  - Example 2.4-6 (行列式による基底の判定：$\{(1,1,0),(0,1,1),(1,0,1)\}$ を列とする行列 $\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$ の行列式を第1行で展開すると $1\cdot(1\cdot 1-0\cdot 1)-0+1\cdot(1\cdot 1-1\cdot 0)=2\neq 0$ となり、3個のベクトルは線形独立である。Proposition 2.4-2 により $\mathbb{R}^3$ の基底である)
  - Remark (基底の拡張と縮小：基底を作る方法には、線形独立な集合に足していく方法（拡張）と、生成系から無駄なものを取り除いていく方法（縮小）の2通りがあります。どちらの操作でも最終的には同じ個数、すなわち次元に落ち着くことが Theorem 2.3-1 によって保証されています)

### §2.5 座標と基底変換
**内容:** 基底に関する座標、基底変換行列と座標変換

- **1. 基底に関する座標**
  - Definition 2.5-1 (座標ベクトル：$n$ 次元ベクトル空間 $V$ の基底を $B = \{\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n\}$ とする（※順番も固定して「順序付けられた基底」と考える）。任意のベクトル $\boldsymbol{x} \in V$ は、この基底の線形結合としてただ1通りに書ける： $\boldsymbol{x} = c_1 \boldsymbol{v}_1 + c_2 \boldsymbol{v}_2 + \dots + c_n \boldsymbol{v}_n$ このときの係数を縦に並べた列ベクトル $[\boldsymbol{x}]_B = \begin{pmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{pmatrix} \in \mathbb{R}^n$ を、基底 $B$ に関する $\boldsymbol{x}$ の座標ベクトル（Coordinate vector）という)
  - Example 2.5-1 ($\mathbb{R}^2$ の座標：$\mathbb{R}^2$ の基底 $B=((1,1),(1,-1))$ に関する $\boldsymbol{x}=(3,1)$ の座標を求める。$c_1(1,1)+c_2(1,-1)=(3,1)$ から $c_1+c_2=3$、$c_1-c_2=1$ を解いて $c_1=2$、$c_2=1$ を得る。よって $[\boldsymbol{x}]_B=(2,1)^T$ であり、$2(1,1)+1(1,-1)=(3,1)$ で確認できる)
  - Example 2.5-2 (多項式空間の座標：$\mathbb{R}[x]_{\leq 2}$ の基底 $(1,x,x^2)$ に関する $p(x)=3-2x+x^2$ の座標は、係数をそのまま並べて $[p]=(3,-2,1)^T$ である)
  - Proposition 2.5-1 (座標写像は同型を与える：$n$ 次元ベクトル空間 $V$ の順序付き基底 $B$ に対し、座標写像 $\boldsymbol{x}\mapsto[\boldsymbol{x}]_B$ は線形かつ全単射であり、$V$ と $K^n$ が同型であることを与える)
  - Proof (Proposition 2.3-1 により座標は一意に定まるので、写像として定義でき、単射かつ全射である)

- **2. 基底変換行列と座標の変換**
  - Definition 2.5-2 (基底変換行列：新しい基底 $B'$ の各ベクトル $\boldsymbol{u}_j$ を、古い基底 $B$ を用いて展開する。 $\boldsymbol{u}_j = p_{1j}\boldsymbol{v}_1 + p_{2j}\boldsymbol{v}_2 + \dots + p_{nj}\boldsymbol{v}_n$ この各成分を列として並べた $n \times n$ 正方行列 $P$ を、基底 $B$ から $B'$ への（または $B$ に関する $B'$ の）基底変換行列（Change-of-basis matrix / Transition matrix）という。 $P = \begin{pmatrix} p_{11} & p_{12} & \dots & p_{1n} \\ p_{21} & p_{22} & \dots & p_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ p_{n1} & p_{n2} & \dots & p_{nn} \end{pmatrix}$ 形式的には $[\boldsymbol{u}_1 \ \boldsymbol{u}_2 \ \dots \ \boldsymbol{u}_n] = [\boldsymbol{v}_1 \ \boldsymbol{v}_2 \ \dots \ \boldsymbol{v}_n] P$ と書かれることもある)
  - Example 2.5-3 (基底変換行列の計算：標準基底 $B$ から新基底 $B'=((1,1),(1,-1))$ への基底変換行列は、$B'$ の各ベクトルの $B$ 座標を列に並べた $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ である。$\det P=-2$ であり、逆行列は $P^{-1}=\frac{1}{2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ となる)

- **3. 座標変換の公式**
  - Theorem 2.5-1 (基底変換に伴う座標変換の公式：あるベクトル $\boldsymbol{x} \in V$ について、古い基底 $B$ での座標ベクトル $[\boldsymbol{x}]_B$ と、新しい基底 $B'$ での座標ベクトル $[\boldsymbol{x}]_{B'}$ の間には、基底変換行列 $P$ を用いて以下の関係が成り立つ： $[\boldsymbol{x}]_B = P [\boldsymbol{x}]_{B'}$ 【注意】基底自体の関係（$\text{新} = \text{旧} \times P$）に対して、座標ベクトルの変換は向きが逆（$\text{旧} = P \times \text{新}$）になることに注意する。これを反変性（Contravariance）と呼ぶこともある)
  - Proof (ベクトル $\boldsymbol{x}$ を新しい基底 $B'$ で $\displaystyle \boldsymbol{x} = \sum_{j=1}^n c_j' \boldsymbol{u}_j$ と表す)
  - Example 2.5-4 (座標変換の公式による確認：Example 2.5-1 の $\boldsymbol{x}=(3,1)$ について、標準基底での座標は $(3,1)^T$ である。Theorem 2.5-1 により $[\boldsymbol{x}]_{B'}=P^{-1}[\boldsymbol{x}]_B=\frac{1}{2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}$ となり、Example 2.5-1 の直接計算と一致する)
  - Remark (座標はベクトルそのものではない：座標ベクトル $[\boldsymbol{x}]_B$ は、ベクトル $\boldsymbol{x}$ が基底 $B$ に対してどのように見えるかを表すもので、$\boldsymbol{x}$ そのものではありません)

---

## Chapter 3: 線形写像
**テーマ:** 定義、核、像、次元定理の証明、商ベクトル空間

### §3.1 線形写像の定義と例
**内容:** 加法性と斉次性の定義、微分・積分・行列積などの例

- **1. 線形写像の定義**
  - Definition 3.1-1 (線形写像 / Linear Transformation：同じスカラー体 $K$ 上のベクトル空間 $V$ と $W$ について、写像 $f: V \to W$ が以下の2つの条件を満たすとき、$f$ は線形写像（または線形変換）であるという。加法性（Additivity）：任意の $\boldsymbol{x}, \boldsymbol{y} \in V$ に対し、 $f(\boldsymbol{x} + \boldsymbol{y}) = f(\boldsymbol{x}) + f(\boldsymbol{y})$ ；斉次性（Homogeneity）：任意の $\boldsymbol{x} \in V$ と任意のスカラー $c \in K$ に対し、 $f(c\boldsymbol{x}) = c f(\boldsymbol{x})$ ；※これら2つの条件をまとめて、「任意の $\boldsymbol{x}, \boldsymbol{y} \in V$ とスカラー $c, d \in K$ について $f(c\boldsymbol{x} + d\boldsymbol{y}) = c f(\boldsymbol{x}) + d f(\boldsymbol{y})$ が成り立つ」と1つの条件で定義することも多い)
  - Example 3.1-1 (行列による写像：$A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ に対し $f(\boldsymbol{x})=A\boldsymbol{x}$ は線形写像である。行列積の分配法則 $A(\boldsymbol{u}+\boldsymbol{v})=A\boldsymbol{u}+A\boldsymbol{v}$ と $A(c\boldsymbol{u})=cA\boldsymbol{u}$ から一般に成り立つ。具体的には $\boldsymbol{u}=(1,0)$、$\boldsymbol{v}=(0,1)$ で $f(\boldsymbol{u})=(1,0)$、$f(\boldsymbol{v})=(2,1)$、$f(\boldsymbol{u}+\boldsymbol{v})=A(1,1)^T=(3,1)=f(\boldsymbol{u})+f(\boldsymbol{v})$ であり、$f(3\boldsymbol{u})=(3,0)=3f(\boldsymbol{u})$ である)
  - Example 3.1-2 (微分作用素：$D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 1}$、$D(p)=p'$ は、微分の線形性 $(p+q)'=p'+q'$、$(cp)'=cp'$ により線形写像である。たとえば $D(x^2+3x)=2x+3=D(x^2)+D(3x)$ である)
  - Example 3.1-3 (積分作用素：$I:C[0,1]\to\mathbb{R}$、$\displaystyle I(f)=\int_0^1 f(x)\,dx$ は、積分の線形性により線形写像である。たとえば $I(x^2)=1/3$、$I(x)=1/2$ であるから、$I(2x+3x^2)=2\cdot\frac{1}{2}+3\cdot\frac{1}{3}=2$ である)

- **2. 線形でない写像の例**
  - Example 3.1-4 (平行移動：$f:\mathbb{R}\to\mathbb{R}$、$f(x)=x+1$ は、$f(0)=1\neq 0$ であり零ベクトルを零ベクトルに移さない。線形写像は $f(\boldsymbol{0})=\boldsymbol{0}$ を満たすので（Proposition 3.1-1）、$f$ は線形でない)
  - Example 3.1-5 (2乗写像：$f:\mathbb{R}\to\mathbb{R}$、$f(x)=x^2$ は $f(1+1)=4$ であるのに対し $f(1)+f(1)=2$ であり、加法性 $f(u+v)=f(u)+f(v)$ が成り立たないので線形でない)

- **3. 基本的な性質**
  - Proposition 3.1-1 (基本性質：零ベクトルの保存など：$f: V \to W$ を線形写像とする。このとき、以下の性質が成り立つ。 $f(\boldsymbol{0}_V) = \boldsymbol{0}_W$ （零ベクトルは零ベクトルに移る）；$f(-\boldsymbol{x}) = -f(\boldsymbol{x})$ （逆元は逆元に移る）)
  - Proof (性質 1 を示す。$\boldsymbol{0}_V+\boldsymbol{0}_V=\boldsymbol{0}_V$ の両辺を $f$ で写すと、加法性より $f(\boldsymbol{0}_V)=f(\boldsymbol{0}_V)+f(\boldsymbol{0}_V)$ である)
  - Example 3.1-6 (基底の像による決定：$f:\mathbb{R}^2\to\mathbb{R}^2$ が線形で $f(\boldsymbol{e}_1)=(1,2)$、$f(\boldsymbol{e}_2)=(0,1)$ を満たすとする。$(3,-2)=3\boldsymbol{e}_1-2\boldsymbol{e}_2$ であるから $f(3,-2)=3(1,2)-2(0,1)=(3,4)$ と計算できる。基底の像が決まれば線形写像は一意に決まる)
  - Proposition 3.1-2 (線形写像の合成：線形写像 $f:U\to V$ と $g:V\to W$ の合成 $g\circ f:U\to W$ は線形写像である)
  - Proof ($(g\circ f)(\boldsymbol{u}+\boldsymbol{v})=g(f(\boldsymbol{u})+f(\boldsymbol{v}))=g(f(\boldsymbol{u}))+g(f(\boldsymbol{v}))$ と、$(g\circ f)(c\boldsymbol{u})=g(cf(\boldsymbol{u}))=cg(f(\boldsymbol{u}))$ により、加法性と斉次性を順に確認できる)
  - Example 3.1-7 (行列写像の合成：$f(\boldsymbol{x})=A\boldsymbol{x}$（$A$ は Example 3.1-1 の行列）、$g(\boldsymbol{y})=B\boldsymbol{y}$（$B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$）とすると、$g\circ f(\boldsymbol{x})=BA\boldsymbol{x}$ であり $BA=\begin{pmatrix}0&1\\1&2\end{pmatrix}$ である。$\boldsymbol{x}=(1,0)^T$ で $f=(1,0)^T$、$g(f(\boldsymbol{x}))=(0,1)^T$ となり、$BA\boldsymbol{x}=(0,1)^T$ と一致する)
  - Remark (線形写像の幾何学的イメージ：線形写像は原点を原点に写し、直線や平面を直線や平面（またはそれらがつぶれたもの）に写す変換です。回転、拡大、射影、せん断などはいずれも線形写像の例です)

### §3.2 核と像
**内容:** 核$\mathrm{Ker}$と像$\mathrm{Im}$の定義、これらが部分空間となることの確認

- **1. 核（Ker）と像（Im）の定義**
  - Definition 3.2-1 (核 / Kernel：線形写像 $f: V \to W$ に対して、$W$ の零ベクトル $\boldsymbol{0}_W$ に移されるような $V$ の要素全体の集合を $f$ の核（またはカーネル）と呼び、$\ker f$ や $\mathrm{Ker}(f)$ で表す。 $\ker f = \{ \boldsymbol{v} \in V \mid f(\boldsymbol{v}) = \boldsymbol{0}_W \}$)
  - Example 3.2-1 (核の例：線形写像 $f:\mathbb{R}^2\to\mathbb{R}$、$f(x,y)=x-y$ の核は $\{(x,y)\mid x-y=0\}=\{(t,t)\mid t\in\mathbb{R}\}$ であり、$\mathbb{R}^2$ の直線 $y=x$ である)
  - Definition 3.2-2 (像 / Image：線形写像 $f: V \to W$ によって、$V$ の元が実際に移る先となる $W$ の要素全体の集合を $f$ の像（またはイメージ）と呼び、$\mathrm{Im}\, f$ または $\mathrm{Im}(f)$ で表す。（値域と同義である） $\mathrm{Im}\, f = \{ f(\boldsymbol{v}) \in W \mid \boldsymbol{v} \in V \}$)
  - Example 3.2-2 (線形写像 $f: \mathbb{R}^3 \to \mathbb{R}^2$ を次のように定義する。 $f \begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} x + y \\ y + z \end{pmatrix}$ このとき、核 $\ker f$ は $x + y = 0$ かつ $y + z = 0$ を満たすベクトル $(x, y, z)$ の集合である。これより $y = -x$、$z = -y = x$ となるため、任意の $t \in \mathbb{R}$ を用いて次のように表される。 $\ker f = \left\{ t \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix} \;\middle|\; t \in \mathbb{R} \right\}$ 一方、像 $\mathrm{Im}\, f$ については、任意の $\begin{pmatrix} a \\ b \end{pmatrix} \in \mathbb{R}^2$ に対して $f(a, 0, b) = \begin{pmatrix} a \\ b \end{pmatrix}$ となるため、 $\mathrm{Im}\, f = \mathbb{R}^2$ となり、この写像は全射であることが示される)
  - Example 3.2-3 (微分作用素の核と像：$D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 2}$、$D(p)=p'$ について、$p=a+bx+cx^2$ のとき $D(p)=b+2cx$ である。$D(p)=0$ となるのは $b=c=0$ のときであり、$\ker D$ は定数関数全体 $\{a\}$ である。また像は $\{b+2cx\}=\mathbb{R}[x]_{\leq 1}$ である)

- **2. 核と像は部分空間になる**
  - Proposition 3.2-1 (核は部分空間：線形写像 $f: V \to W$ の核 $\ker f$ は、定義域 $V$ の部分空間である)
  - Proof (部分空間の3条件を満たすことを確認する。零ベクトルを含む： Proposition 3.1-1 により $f(\boldsymbol{0}_V) = \boldsymbol{0}_W$ であるため、$\boldsymbol{0}_V \in \ker f$)
  - Proposition 3.2-2 (像は部分空間：線形写像 $f: V \to W$ の像 $\mathrm{Im}\, f$ は、値域 $W$ の部分空間である)
  - Proof (同様に部分空間の3条件を確認する。零ベクトルを含む： $\boldsymbol{0}_W = f(\boldsymbol{0}_V)$ であるから、$\boldsymbol{0}_W$ はある $V$ の元の像として表せるため、$\boldsymbol{0}_W \in \mathrm{Im}\, f$)
  - Proposition 3.2-3 (像の生成系：$V$ の基底を $\boldsymbol{v}_1,\dots,\boldsymbol{v}_n$ とすると、$\mathrm{Im}\,f=\mathrm{Span}\{f(\boldsymbol{v}_1),\dots,f(\boldsymbol{v}_n)\}$ である。特に行列 $A$ による写像の像は、$A$ の列ベクトルのスパンに等しい)
  - Proof (任意の $\boldsymbol{v}=\sum c_i\boldsymbol{v}_i$ に対し $f(\boldsymbol{v})=\sum c_if(\boldsymbol{v}_i)$ であるから、像の元は $f(\boldsymbol{v}_i)$ の線形結合である)
  - Example 3.2-4 (像の計算：Example 3.2-2 の $f(x,y,z)=(x+y,\,y+z)$ について、$f(\boldsymbol{e}_1)=(1,0)$、$f(\boldsymbol{e}_2)=(1,1)$、$f(\boldsymbol{e}_3)=(0,1)$ である。$(1,0)$ と $(0,1)$ は $\mathbb{R}^2$ の基底であるから、$\mathrm{Im}\,f=\mathbb{R}^2$ となる)

- **3. 単射・全射との関係**
  - Proposition 3.2-4 (単射の判定条件：線形写像 $f: V \to W$ が単射（$f(x)=f(y)$ ならば必ず $x=y$ となる）であるための必要十分条件は、その核が零ベクトルのみからなることである。すなわち、 $f \ \text{は単射} \iff \ker f = \{\boldsymbol{0}_V\}$)
  - Proof ($\Rightarrow$ (単射ならば $\ker f = \{\boldsymbol{0}_V\}$) の証明： $\boldsymbol{v} \in \ker f$ を任意にとると、核の定義から $f(\boldsymbol{v}) = \boldsymbol{0}_W$ である)
  - Example 3.2-5 (単射・全射の判定：Example 3.2-2 の $f$ は $\ker f=\mathrm{Span}\{(1,-1,1)\}\neq\{\boldsymbol{0}\}$ であるから単射でなく、$\mathrm{Im}\,f=\mathbb{R}^2$ であるから全射である。一方 $g(x,y)=(x+y,\,x-y)$ は、$g(x,y)=(0,0)$ から $x+y=0$、$x-y=0$ より $x=y=0$ となり $\ker g=\{\boldsymbol{0}\}$ であるから、Proposition 3.2-4 により単射である)
  - Remark (核・像と連立1次方程式：$m \times n$ 行列 $A$ が定める線形写像 $f(\boldsymbol{x}) = A\boldsymbol{x}$ を考えます)

### §3.3 次元定理
**内容:** 次元定理（階数と退化次数の関係）の証明、単射と全射の判定

- **1. 次元定理（核ー像定理）**
  - Theorem 3.3-1 (次元定理 / 核ー像定理：有限次元のベクトル空間 $V$ からベクトル空間 $W$ への線形写像 $f: V \to W$ に対して、次が成り立つ。 $\dim V = \dim (\ker f) + \dim (\mathrm{Im}\, f)$ ※像の次元 $\dim (\mathrm{Im}\, f)$ を階数（Rank）、核の次元 $\dim (\ker f)$ を退化次数（Nullity）と呼ぶことから、Rank-Nullity Theoremとも呼ばれる)
  - Proof ($\dim V = n$、$\dim (\ker f) = k$ とおく。私たちが証明すべきことは $\dim (\mathrm{Im}\, f) = n - k$ となることである)
  - Remark (定理の意味すること（次元保存の法則：成分を持つベクトル空間を何らかの関数 $f$ に通したとき、結果の集まり（像）は元の空間より「小さくあるいは潰れて」しまうことがあります)
  - Example 3.3-1 (次元定理の確認（行列写像）：Example 3.2-2 の $f:\mathbb{R}^3\to\mathbb{R}^2$ について、$\dim\ker f=1$、$\dim\mathrm{Im}\,f=2$ であり、$\dim\ker f+\dim\mathrm{Im}\,f=1+2=3=\dim\mathbb{R}^3$ となる)
  - Example 3.3-2 (次元定理の確認（微分作用素）：$D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 2}$ について、$\ker D$ は定数関数全体で $\dim\ker D=1$、$\mathrm{Im}\,D=\mathbb{R}[x]_{\leq 1}$ で $\dim\mathrm{Im}\,D=2$ であるから、$1+2=3=\dim\mathbb{R}[x]_{\leq 2}$ となる)

- **2. 応用：単射と全射の判定**
  - Corollary 3.3-1 (次元による単射・全射の判定：有限次元のベクトル空間 $V, W$ が同じ次元をもつとき（$\dim V = \dim W$）、線形写像 $f: V \to W$ に対して以下の3つの条件は互いに同値である。 $f$ は単射である。；$f$ は全射である。；$f$ は全単射（同型写像）である)
  - Proof (次元定理 $\dim V = \dim (\ker f) + \dim (\mathrm{Im}\, f)$ を用いる)
  - Example 3.3-3 (次元が異なる場合：Corollary 3.3-1 は $\dim V=\dim W$ が前提である。包含写像 $\iota:\mathbb{R}^2\to\mathbb{R}^3$、$\iota(x,y)=(x,y,0)$ は $\ker\iota=\{\boldsymbol{0}\}$ で単射であるが、像が $xy$ 平面であり $\mathbb{R}^3$ に一致しないので全射ではない。次元が異なると単射と全射は同値にならない)
  - Corollary 3.3-2 (行列の階数と零空間の次元：$m\times n$ 行列 $A$ に対し、 $\mathrm{rank}\,A+\dim\mathrm{Ker}(A)=n$ が成り立つ)
  - Proof (写像 $\boldsymbol{x}\mapsto A\boldsymbol{x}$ に次元定理を適用する。この写像の核は $\mathrm{Ker}(A)$、像は列ベクトルのスパンであり（Proposition 3.2-3）、その次元は $\mathrm{rank}\,A$ である)
  - Example 3.3-4 (階数と零空間の次元の確認：Example 2.2-1 の行列 $A$ は $\mathrm{rank}\,A=2$、$\dim\mathrm{Ker}(A)=1$ であり、列数 $3$ に対して $2+1=3$ が成り立つ)

### §3.4 表現行列
**内容:** 基底を固定したときの行列表現、合成写像の表現行列

- **1. 表現行列の定義**
  - Definition 3.4-1 (表現行列 / Representation Matrix：$n$ 次元ベクトル空間 $V$ と $m$ 次元ベクトル空間 $W$ の間の線形写像 $f: V \to W$ を考える。 $V$ と $W$ にそれぞれ基底 $B_V = \{\boldsymbol{v}_1, \dots, \boldsymbol{v}_n\}$, $B_W = \{\boldsymbol{w}_1, \dots, \boldsymbol{w}_m\}$ を固定する。このとき、$V$ の各基底ベクトルの行き先 $f(\boldsymbol{v}_j)$ を $W$ の基底の線形結合で表す。 $f(\boldsymbol{v}_j) = a_{1j}\boldsymbol{w}_1 + a_{2j}\boldsymbol{w}_2 + \dots + a_{mj}\boldsymbol{w}_m \quad (1 \leq j \leq n)$ これらの係数を列として並べた $m \times n$ 行列 $A$ $A = \begin{pmatrix} a_{11} & a_{12} & \dots & a_{1n} \\ a_{21} & a_{22} & \dots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \dots & a_{mn} \end{pmatrix}$ を、基底 $B_V, B_W$ に関する $f$ の表現行列と呼ぶ。（※行ベクトル・列ベクトルの規約により転置で定義する流儀もあるが、本ドキュメントでは標準的な「係数を縦に並べる」列ベクトル方式を採用する）)
  - Example 3.4-1 (表現行列の例：$f:\mathbb{R}^2\to\mathbb{R}^2$、$f(x,y)=(x+y,\,2y)$ を標準基底について考える。$f(\boldsymbol{e}_1)=(1,0)=1\cdot\boldsymbol{e}_1+0\cdot\boldsymbol{e}_2$、$f(\boldsymbol{e}_2)=(1,2)=1\cdot\boldsymbol{e}_1+2\cdot\boldsymbol{e}_2$ であるから、各列に像の座標を並べて表現行列は $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ となる)
  - Remark (表現行列の意味：あるベクトル $\boldsymbol{x} \in V$ が基底 $B_V$ に関して座標ベクトル $\boldsymbol{x}_V = (x_1, \dots, x_n)^T$ を持つとします)
  - Example 3.4-2 (標準基底に関する表現行列：$f(x,y)=(x+y,\,x-y)$ について、$f(\boldsymbol{e}_1)=(1,1)$、$f(\boldsymbol{e}_2)=(1,-1)$ であるから、標準基底に関する表現行列は $\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ である)
  - Example 3.4-3 (微分作用素の表現行列：$D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 1}$ について、基底 $(1,x,x^2)$ と $(1,x)$ を用いると $D(1)=0\mapsto(0,0)^T$、$D(x)=1\mapsto(1,0)^T$、$D(x^2)=2x\mapsto(0,2)^T$ であるから、表現行列は $\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix}$ である)

- **2. 合成写像の表現行列**
  - Proposition 3.4-1 (合成写像の表現行列：3つのベクトル空間 $U, V, W$ と、それぞれの基底 $E_U, E_V, E_W$ を固定する。線形写像 $f: U \to V$ の表現行列を $A$、$g: V \to W$ の表現行列を $B$ とする。このとき、合成写像 $g \circ f: U \to W$ の基底 $E_U, E_W$ に関する表現行列は、行列の積 $BA$ となる)
  - Proof (各基底を $E_U=\{\boldsymbol{u}_1,\dots\}$、$E_V=\{\boldsymbol{v}_1,\dots\}$、$E_W=\{\boldsymbol{w}_1,\dots\}$ とする)
  - Example 3.4-4 (回転と拡大の合成：$f$ を $90^\circ$ 回転 $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$、$g$ を $2$ 倍拡大 $B=2I$ とする。合成 $g\circ f$ の表現行列は $BA=\begin{pmatrix}0&-2\\2&0\end{pmatrix}$ であり、これは $(1,0)\mapsto(0,1)\mapsto(0,2)$ という合成の様子と一致する)

- **3. 逆写像の表現行列**
  - Proposition 3.4-2 (逆写像の表現行列：線形写像 $f: V \to W$ が全単射（同型写像）であるとする。 $f$ の表現行列を $A$ とすると、$A$ は正則行列（逆行列を持つ）であり、逆写像 $f^{-1}: W \to V$ の表現行列は $A^{-1}$ に等しい)
  - Proof (まず $f^{-1}$ が線形であることを示す)
  - Example 3.4-5 (逆写像の表現行列：回転行列 $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ は $\det A=1\neq 0$ で正則であり、逆行列は $A^{-1}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ である。これは $-90^\circ$ 回転（逆回転）を表し、$A^{-1}A=I$ が確認できる)

### §3.5 基底変換と表現行列の変換
**内容:** 基底変換による表現行列の変化、相似変換の意味

- **1. 基底変換と表現行列の変換則**
  - Definition 3.5-1 (相似（Similar）：正方行列 $A,B$ に対し、正則行列 $P$ が存在して $B=P^{-1}AP$ と書けるとき、$A$ と $B$ は相似であるという)
  - Example 3.5-1 (相似な行列の例：$A=\begin{pmatrix}1&0\\0&2\end{pmatrix}$、$P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ とすると $P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$ であり、$AP=\begin{pmatrix}1&1\\0&2\end{pmatrix}$、$P^{-1}AP=\begin{pmatrix}1&-1\\0&2\end{pmatrix}$ となる。したがって $A$ と $B=\begin{pmatrix}1&-1\\0&2\end{pmatrix}$ は相似である。トレース $3$ と行列式 $2$ はともに一致している)
  - Theorem 3.5-1 (基底変換に伴う表現行列の変換公式：$V$ をベクトル空間とし、$f: V \to V$ を線形写像とする。 $V$ の古い基底を $E = \{\boldsymbol{e}_1, \dots, \boldsymbol{e}_n\}$、新しい基底を $E' = \{\boldsymbol{e}'_1, \dots, \boldsymbol{e}'_n\}$ とする。このとき、古い基底から新しい基底への基底変換行列を $P$ とする（すなわち、新基底のベクトルを旧基底の線形結合で表したときの係数行列）。基底 $E$ に関する $f$ の表現行列を $A$、基底 $E'$ に関する表現行列を $A'$ とすると、以下の関係が成り立つ。 $A' = P^{-1} A P$)
  - Proof (任意のベクトル $\boldsymbol{x} \in V$ を考える。古い基底 $E$ に関する座標ベクトルを $\boldsymbol{x}_E$、新しい基底 $E'$ に関する座標ベクトルを $\boldsymbol{x}_{E'}$ とすると、これらは基底変換行列 $P$ を用いて次のように関係している)
  - Example 3.5-2 (基底変換による対角化：$A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ の定める線形変換を、基底 $(1,0),(1,1)$ で表す。基底変換行列は $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$、$P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$ である。$AP=\begin{pmatrix}2&3\\0&3\end{pmatrix}$ であるから、$P^{-1}AP=\begin{pmatrix}1&-1\\0&1\end{pmatrix}\begin{pmatrix}2&3\\0&3\end{pmatrix}=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ と対角行列になる)

- **2. 相似変換の意味と不変量**
  - Remark (相似変換の意味する「視点の変更」：$P^{-1} A P$ という積の順番を解読すると、その意味が鮮明に浮かび上がります。行列を右から（先に）掛ける順に読んでいきましょう。ステップ1：$P$ を掛ける新しい基底（$E'$）での座標を一旦古い基底（$E$）での座標に「翻訳」します)
  - Proposition 3.5-1 (相似な行列の不変量：相似な行列 $A$ と $B=P^{-1}AP$ は、行列式、トレース、階数が等しい)
  - Proof (行列式の積性から $\det(P^{-1}AP)=\det(P^{-1})\det A\det P=\det A$ である。トレースについては、まず $n$ 次正方行列 $X=(x_{ij})$、$Y=(y_{ij})$ に対して巡回性 $\mathrm{tr}(XY)=\mathrm{tr}(YX)$ を示す)
  - Example 3.5-3 (不変量の確認：Example 3.5-2 の $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ と $P^{-1}AP=\mathrm{diag}(2,3)$ について、$\det A=6=2\cdot 3$、$\mathrm{tr}\,A=5=2+3$ であり、行列式とトレースが一致する)

### §3.6 商ベクトル空間
**内容:** 部分空間による商空間の構成、次元公式、準同型定理

- **1. 商ベクトル空間の構成**
  - Definition 3.6-1 (剰余類と商ベクトル空間：$v - v' \in W$ のとき $v \equiv v' \pmod{W}$ と書く。$v$ と合同なベクトル全体の集合は次の形であり、これを $v$ の剰余類（coset）という。$[v]$、$\bar{v}$ とも書く。 $v + W = \{ v + w \mid w \in W \}$ 剰余類全体の集合を $V/W$ と書き、$V$ の $W$ による商ベクトル空間（商空間、quotient space）という。和とスカラー倍を次で定める。 $[v] + [u] = [v + u], c [v] = [c v]$)
  - Example 3.6-1 (平面を直線で割る：$V = \mathbb{R}^2$、$W$ を $x$ 軸とする。剰余類 $(a, b) + W$ は、高さ $b$ の水平な直線である。$V/W$ は水平な直線の全体であり、直線の和は高さの和になる。よって $V/W$ は $\mathbb{R}$ と同じ構造をもつ)
  - Proposition 3.6-1 (well-defined であること：Definition 3.6-1 の和とスカラー倍は well-defined であり、$V/W$ は零元 $[0] = W$ をもつベクトル空間になる。写像 $\pi \colon V \to V/W$、$\pi(v) = [v]$ は全射な線形写像で、$\mathrm{Ker}\, \pi = W$ である)
  - Proof ($[v] = [v']$、$[u] = [u']$ とすると、$v - v', u - u' \in W$ である。$W$ は部分空間なので $(v + u) - (v' + u') \in W$、$c v - c v' \in W$ となる。よって演算は代表元によらない)

- **2. 商空間の次元と準同型定理**
  - Theorem 3.6-1 (商空間の次元：$V$ が有限次元ならば、次が成り立つ。 $\dim V/W = \dim V - \dim W$)
  - Proof ($W$ の基底 $w_1, \ldots, w_r$ を $V$ の基底 $w_1, \ldots, w_r, v_1, \ldots, v_s$ に延長する。$[v_1], \ldots, [v_s]$ が $V/W$ の基底であることを示す)
  - Theorem 3.6-2 (準同型定理：線形写像 $f \colon V \to U$ に対し、$\bar{f}([v]) = f(v)$ は well-defined な線形写像であり、次の同型を与える。 $V / \mathrm{Ker}\, f \cong \mathrm{Im}\, f$)
  - Proof ($[v] = [v']$ ならば $v - v' \in \mathrm{Ker}\, f$ なので $f(v) = f(v')$ である。線形性は $f$ の線形性から従う。像は $\mathrm{Im}\, f$ である)
  - Example 3.6-2 (多項式の商空間：$V$ を3次以下の実係数多項式の空間、$f \colon V \to \mathbb{R}^2$ を $f(p) = (p(0), p(1))$ とする。$f$ は全射で、核は $x(x-1)$ で割り切れる多項式の全体である。よって $V / \mathrm{Ker}\, f \cong \mathbb{R}^2$ であり、$\dim \mathrm{Ker}\, f = 4 - 2 = 2$ となる)

- **3. 商空間に誘導される線形写像**
  - Proposition 3.6-2 (誘導される変換：線形変換 $f \colon V \to V$ が $f(W) \subset W$ を満たすならば、$\bar{f}([v]) = [f(v)]$ は well-defined な線形変換である。$W$ の基底を延長した $V$ の基底に関して、$f$ の表現行列は次のブロック上三角形になる。 $\begin{pmatrix} A & B \\ O & D \end{pmatrix}$ ここで $A$ は $f$ の $W$ への制限の、$D$ は $\bar{f}$ の表現行列である)
  - Proof ($v - v' \in W$ ならば $f(v) - f(v') = f(v - v') \in W$ なので well-defined である。基底 $w_i, v_j$ について、$f(w_i) \in W$ より左下は $O$ である)
  - Remark (直交補空間との違い：第8章で扱う内積を先取りして使うと、有限次元の $V$ では、$V/W$ は $W$ の直交補空間 $W^{\perp}$（$W$ のすべての元と直交するベクトル全体。第8章で定義します）と同型です。しかし直交補空間は内積の取り方に依存します)

---

## Chapter 4: 双対空間
**テーマ:** 線形汎関数、双対基底、双対写像、二重双対

### §4.1 線形汎関数と双対空間の定義
**内容:** 線形汎関数の全体が構成するベクトル空間

- **1. 線形汎関数**
  - Definition 4.1-1 (線形汎関数 / Linear Functional：スカラー体 $K$ 上のベクトル空間 $V$ から、スカラー体自身 $K$ への線形写像 $f: V \to K$ を線形汎関数（または単に汎関数）と呼ぶ。すなわち、任意の $\boldsymbol{x}, \boldsymbol{y} \in V$ と $c \in K$ に対して次を満たす関数である。 $f(\boldsymbol{x} + \boldsymbol{y}) = f(\boldsymbol{x}) + f(\boldsymbol{y})$；$f(c\boldsymbol{x}) = c f(\boldsymbol{x})$)
  - Example 4.1-1 (内積による汎関数：$\boldsymbol{a}=(2,-1,3)$ に対し $f(\boldsymbol{x})=\boldsymbol{a}\cdot\boldsymbol{x}=2x_1-x_2+3x_3$ は $\mathbb{R}^3$ 上の線形汎関数である。たとえば $f(1,1,1)=2-1+3=4$ であり、$f$ は和とスカラー倍と整合する)
  - Example 4.1-2 (評価汎関数：$\mathbb{R}[x]_{\leq 2}$ 上の $\mathrm{ev}_2(p)=p(2)$ は線形汎関数である。$p=x^2+1$ に対して $\mathrm{ev}_2(p)=2^2+1=5$ となり、$(p+q)(2)=p(2)+q(2)$、$(cp)(2)=cp(2)$ により線形性が確認できる)
  - Example 4.1-3 (積分汎関数とトレース：$C[0,1]$ 上の $\displaystyle f\mapsto\int_0^1 f(x)\,dx$ は積分の線形性により線形汎関数である。また $M_n(\mathbb{R})$ 上の $A\mapsto\mathrm{tr}\,A=\sum a_{ii}$ は、成分の和であるので和とスカラー倍に関して線形であり、線形汎関数である)
  - Example 4.1-4 (線形でない例：$f(x)=|x|$ は $f(-1+1)=0$ であるのに対し $f(-1)+f(1)=2$ であるから加法性を満たさず、線形汎関数でない。また $f(x)=x+1$ は $f(0)=1\neq 0$ であり、零ベクトルを保存しないので線形でない)

- **2. 双対空間**
  - Definition 4.1-2 (双対空間 / Dual Space：ベクトル空間 $V$ 上のすべての線形汎関数を集めた集合を $V$ の双対空間と呼び、$V^*$ と表す。 $V^* = \{ f \mid f: V \to K, \, f \text{ は線形汎関数} \}$ $V^*$ における和とスカラー倍は、関数としての自然な演算によって定義される。すなわち、$f, g \in V^*$ と $c \in K$ に対して、 $(f + g)(\boldsymbol{x}) = f(\boldsymbol{x}) + g(\boldsymbol{x})$；$(cf)(\boldsymbol{x}) = c \cdot f(\boldsymbol{x})$)
  - Example 4.1-5 (双対空間の元：$V=\mathbb{R}^2$ の双対空間 $V^*$ では、$f(x,y)=3x-y$、$g(x,y)=x+2y$ はともに線形汎関数である。和は $(f+g)(x,y)=4x+y$、スカラー倍は $(2f)(x,y)=6x-2y$ であり、これらも再び線形汎関数である)
  - Proposition 4.1-1 (双対空間はベクトル空間をなす：上記のように和とスカラー倍を定義した双対空間 $V^*$ は、それ自身がベクトル空間の公理を満たす（つまりベクトル空間である）)
  - Proof ($f,g\in V^*$ とスカラー $a,b,c$、$\boldsymbol{x},\boldsymbol{y}\in V$ をとる。まず、$f+g$ と $cf$ が再び線形汎関数であることを示す)
  - Example 4.1-6 (双対空間の演算：$(\mathbb{R}^2)^*$ の元 $f(x,y)=3x-y$、$g(x,y)=x+2y$ に対し、$(2f+g)(x,y)=2(3x-y)+(x+2y)=7x$ となり、$2f+g$ は $(x,y)\mapsto 7x$ という線形汎関数である)
  - Remark (線形汎関数は行ベクトルで表せる：$f \in (K^n)^*$ に対し、標準基底での値を $a_i = f(\boldsymbol{e}_i)$ とおくと、線形性から、すべての $\boldsymbol{x} = (x_1, \dots, x_n)^T$ に対して次が成り立ちます)

### §4.2 双対基底
**内容:** 基底に対する双対基底の構成、次元の一致

- **1. 双対基底の定義**
  - Definition 4.2-1 (双対基底（Dual Basis）：$V$ の基底 $\boldsymbol{e}_1,\dots,\boldsymbol{e}_n$ に対し、$\boldsymbol{e}_i^*(\boldsymbol{e}_j)=\delta_{ij}$ を満たす線形汎関数 $\boldsymbol{e}_1^*,\dots,\boldsymbol{e}_n^*\in V^*$ を双対基底という。ここで $\delta_{ij}$ はクロネッカーのデルタである)
  - Example 4.2-1 (平面の標準基底と双対基底：$V = \mathbb{R}^2$ とし、標準基底を $\boldsymbol{e}_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix},\quad \boldsymbol{e}_2 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ とする。任意のベクトル $\boldsymbol{x} \in \mathbb{R}^2$ を成分表示 $\boldsymbol{x} = x_1\boldsymbol{e}_1 + x_2\boldsymbol{e}_2$ と書くと、双対基底の定義より $\boldsymbol{e}_1^*(\boldsymbol{x}) = x_1,\qquad \boldsymbol{e}_2^*(\boldsymbol{x}) = x_2$ が成り立つ。すなわち $\boldsymbol{e}_1^*$ は第1成分、$\boldsymbol{e}_2^*$ は第2成分を返す線形汎関数である。例えば $\boldsymbol{v} = 3\boldsymbol{e}_1 + 5\boldsymbol{e}_2$ に対しては $\boldsymbol{e}_1^*(\boldsymbol{v}) = 3$、$\boldsymbol{e}_2^*(\boldsymbol{v}) = 5$ である。また、$f = 2\boldsymbol{e}_1^* + 7\boldsymbol{e}_2^*$ と定めると、 $f(\boldsymbol{v}) = 2\boldsymbol{e}_1^*(\boldsymbol{v}) + 7\boldsymbol{e}_2^*(\boldsymbol{v}) = 2\cdot 3 + 7\cdot 5 = 41$ となる。これは、$f$ が基底への値 $f(\boldsymbol{e}_1)=2$、$f(\boldsymbol{e}_2)=7$ で決まる線形汎関数であることと整合的である)
  - Example 4.2-2 (標準でない基底の双対基底：$\mathbb{R}^2$ の基底 $\boldsymbol{e}_1=(1,1)$、$\boldsymbol{e}_2=(1,-1)$ の双対基底を求める。$\boldsymbol{e}_1^*(x,y)=ax+by$ とおくと、$\boldsymbol{e}_1^*(\boldsymbol{e}_1)=a+b=1$、$\boldsymbol{e}_1^*(\boldsymbol{e}_2)=a-b=0$ から $a=b=\frac{1}{2}$ である。同様に $\boldsymbol{e}_2^*(x,y)=cx+dy$ は $c+d=0$、$c-d=1$ から $c=\frac{1}{2}$、$d=-\frac{1}{2}$ である。したがって $\boldsymbol{e}_1^*(x,y)=\frac{x+y}{2}$、$\boldsymbol{e}_2^*(x,y)=\frac{x-y}{2}$ である)

- **2. 存在と次元の一致**
  - Theorem 4.2-1 (双対基底の存在と次元：$V$ を $n$ 次元のベクトル空間とし、その一つの基底を $E = \{\boldsymbol{e}_1, \dots, \boldsymbol{e}_n\}$ とする。このとき、双対空間 $V^*$ の元（線形汎関数）$\boldsymbol{e}_1^*, \dots, \boldsymbol{e}_n^*$ を次のように定める： $\boldsymbol{e}_i^*(\boldsymbol{e}_j) = \delta_{ij} = \begin{cases} 1 & (i = j) \\ 0 & (i \neq j) \end{cases}$ ※ $\delta_{ij}$ はクロネッカーのデルタ。この $E^* = \{\boldsymbol{e}_1^*, \dots, \boldsymbol{e}_n^*\}$ は $V^*$ の基底となる。これを $E$ に対する双対基底と呼ぶ。とくに、基底の個数が等しいことから $\dim V^* = \dim V = n$ となる)
  - Proof ($E^*$ が $V^*$ の基底であることを示すには、(1) $E^*$ が $V^*$ を生成すること、(2) $E^*$ が線形独立であること、の2点を示せばよい。 1. 生成系であることの証明：任意の線形汎関数 $f \in V^*$ をとる)
  - Remark (双対基底の幾何学的イメージ：双対基底 $\boldsymbol{e}_i^*$ とは、「与えられたベクトルを基底 $\{\boldsymbol{e}_1, \dots, \boldsymbol{e}_n\}$ を用いて分解したときの、$i$ 番目の座標成分を抜き出して返す関数」のことです)
  - Example 4.2-3 (多項式空間の双対基底：$\mathbb{R}[x]_{\leq 2}$ の基底 $1,x,x^2$ の双対基底は、$p=a_0+a_1x+a_2x^2$ の係数を取り出す汎関数であり、$p\mapsto a_0=p(0)$、$p\mapsto a_1=p'(0)$、$p\mapsto a_2=p''(0)/2$ である。たとえば $x^2$ に対しては順に $0,0,1$ を返し、$\delta_{ij}$ の条件を満たす)

### §4.3 双対写像（転置写像）
**内容:** 線形写像から誘導される双対写像の定義と性質

- **1. 双対写像の定義**
  - Definition 4.3-1 (双対写像・転置写像 / Dual Map：ベクトル空間 $V$ と $W$ について、線形写像 $f: V \to W$ が与えられているとする。このとき、写像先の双対空間 $W^*$ の元（線形汎関数）$g \in W^*$ に対し、$V$ 上の関数を次のように定義する。 $(f^*(g))(\boldsymbol{x}) = g(f(\boldsymbol{x})) \quad (\text{任意の } \boldsymbol{x} \in V)$ このとき $f^*(g)$ は $V$ 上の線形汎関数になるため、$f^*(g) \in V^*$ である。このようにして「$W^*$ の要素 $g$ を受け取って、$V^*$ の要素 $f^*(g)$ を出力する」ような写像 $f^* : W^* \to V^*$ を $f$ の双対写像（または転置写像）と呼び、$f^*$ または $f^T$ などで表す。※要するに、関数 $g$ の入力口の「手前」に $f$ を結合させる操作を行っているだけである)
  - Example 4.3-1 (平面の線形写像と双対写像：$V = W = \mathbb{R}^2$ とし、線形写像 $f: \mathbb{R}^2 \to \mathbb{R}^2$ を $f\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x + y \\ x - y \end{pmatrix}$ で与える。$W^*$ の元として第1成分を取り出す汎関数 $g(s, t) = s$（標準基底に対する $\boldsymbol{e}_1^*$ に対応）をとると、任意の $\boldsymbol{x} = (x, y)^T \in \mathbb{R}^2$ に対して $(f^*(g))(x, y) = g(f(x, y)) = g(x + y,\, x - y) = x + y$ となる。すなわち $f^*(g)$ は汎関数 $(x, y) \mapsto x + y$ である)
  - Example 4.3-2 (行列による表示：$f:\mathbb{R}^3\to\mathbb{R}^2$ を行列 $A=\begin{pmatrix}1&0&2\\0&1&1\end{pmatrix}$ で定める。$g\in(\mathbb{R}^2)^*$ を行ベクトル $(1,3)$ で表すと、$f^*(g)(\boldsymbol{x})=g(A\boldsymbol{x})=(1,3)A\boldsymbol{x}$ であり、$(1,3)A=(1,\,3,\,5)$ であるから $f^*(g)=(1,3,5)$ すなわち $(x,y,z)\mapsto x+3y+5z$ である)

- **2. 双対写像の性質**
  - Proposition 4.3-1 (双対写像の線形性と合成：双対写像の線形性：双対写像 $f^* : W^* \to V^*$ 自身も線形写像である。すなわち、$g_1, g_2 \in W^*$ とスカラー $c$ に対し、 $f^*(g_1 + g_2) = f^*(g_1) + f^*(g_2)$ $f^*(cg_1) = c f^*(g_1)$ が成り立つ。；合成写像の双対：二つの線形写像 $f: U \to V$ と $h: V \to W$ の合成写像 $h \circ f: U \to W$ の双対写像は、それぞれの双対写像の合成と以下のように関連する（順序が逆転する）。 $(h \circ f)^* = f^* \circ h^*$)
  - Proof (1. $\boldsymbol{f^*}$ の線形性の証明： $W^*$ の任意の元 $g_1, g_2$ と $V$ の任意の元 $\boldsymbol{x}$ に対して検証する)
  - Example 4.3-3 (合成の確認：$f(x,y)=(x+y,\,y)$ の行列は $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$、$g(s,t)=(s,\,2t)$ の行列は $B=\begin{pmatrix}1&0\\0&2\end{pmatrix}$ である。$g\circ f$ の行列は $BA=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ で、$(BA)^T=\begin{pmatrix}1&0\\1&2\end{pmatrix}=A^TB^T$ となり、$(g\circ f)^*=f^*\circ g^*$ の行列表示と一致する)
  - Proposition 4.3-2 (双対写像の表現行列：基底 $\{\boldsymbol{v}_j\}$、$\{\boldsymbol{w}_i\}$ に関する線形写像 $f:V\to W$ の表現行列を $A$ とするとき、双対基底に関する $f^*:W^*\to V^*$ の表現行列は $A$ の転置 $A^T$ である)
  - Proof ($\displaystyle f(\boldsymbol{v}_j)=\sum_ia_{ij}\boldsymbol{w}_i$ とする)
  - Remark (表現行列と「転置行列」の由来：線形写像 $f$ の（ある基底に対する）表現行列を $A$ とします。このとき、対応する双対基底を考えたときに、双対写像 $f^*$ の表現行列は $A$ の転置行列 $A^T$ になります)

### §4.4 二重双対と自然な同型
**内容:** 二重双対空間への埋め込み、有限次元における自然な同型

- **1. 二重双対空間**
  - Definition 4.4-1 (二重双対空間 / Double Dual Space：ベクトル空間 $V$ の双対空間 $V^*$ に対し、さらにその双対空間 $(V^*)^*$ を $V$ の二重双対空間と呼び、$V^{**}$ と表す。すなわち $V^{**}$ の要素は、「線形汎関数 $f \in V^*$ を入力として受け取り、スカラーを出力する」ような線形写像である。 $V^{**} = \{ \Phi \mid \Phi: V^* \to K, \, \Phi \text{ は線形汎関数} \}$)
  - Example 4.4-1 (二重双対空間の元：$V=\mathbb{R}^2$ のとき、$V^*$ 上の関数 $\Phi(f)=f(1,2)$ は、$\Phi(f+g)=(f+g)(1,2)=f(1,2)+g(1,2)=\Phi(f)+\Phi(g)$、$\Phi(cf)=c\Phi(f)$ を満たすので線形汎関数であり、$V^{**}$ の元である。たとえば $f(x,y)=3x-y$ に対して $\Phi(f)=3-2=1$ である)
  - Definition 4.4-2 (自然な埋め込み写像：$V$ の任意のベクトル $\boldsymbol{x}$ に対して、「$V^*$ の関数 $f$ を受け取って、その関数に $\boldsymbol{x}$ を代入した値 $f(\boldsymbol{x})$ を返す」という働きをする関数 $\Phi_{\boldsymbol{x}}$ を考える。 $\Phi_{\boldsymbol{x}}(f) = f(\boldsymbol{x}) \quad (\text{任意の } f \in V^*)$ この $\Phi_{\boldsymbol{x}}$ は $V^*$ から $K$ への線形写像（つまり $V^{**}$ の要素）になる。ベクトル $\boldsymbol{x} \in V$ をこの $\Phi_{\boldsymbol{x}} \in V^{**}$ に対応させる写像 $J: V \to V^{**}, \, J(\boldsymbol{x}) = \Phi_{\boldsymbol{x}}$ は線形写像になる。これを自然な埋め込みという)
  - Example 4.4-2 (評価汎関数の数値：$V = \mathbb{R}^2$ とし、ベクトル $\boldsymbol{x} = (1, 2)^T$ をとる。線形汎関数 $f \in V^*$ を $f(s, t) = s + 2t$ で与える（これは $(s, t)$ に関する一次式であり、確かに線形汎関数である）。このとき $\Phi_{\boldsymbol{x}}(f) = f(\boldsymbol{x}) = f(1, 2) = 1 + 2 \cdot 2 = 5$ となる)
  - Proposition 4.4-1 (自然な埋め込みの線形性：各 $\boldsymbol{x}\in V$ に対し $\Phi_{\boldsymbol{x}}$ は $V^*$ 上の線形汎関数（$\Phi_{\boldsymbol{x}}\in V^{**}$）であり、$J:V\to V^{**}$、$J(\boldsymbol{x})=\Phi_{\boldsymbol{x}}$ は線形写像である)
  - Proof ($\Phi_{\boldsymbol{x}}$ が線形汎関数であることを示す)

- **2. 有限次元における自然な同型**
  - Theorem 4.4-1 (有限次元空間における自然な同型：ベクトル空間 $V$ が有限次元であるとき、自然な埋め込み $J: V \to V^{**}$ は同型写像（全単射）となる。すなわち、有限次元空間において $V$ と二重双対空間 $V^{**}$ は同一視できる（$V \cong V^{**}$）)
  - Proof ($V$ と $V^{**}$ は次元が同じ（$\dim V = \dim V^* = \dim (V^*)^*$）であるため、次元定理の系より $J$ が「単射であること」を示せば全単射と同値になる)
  - Example 4.4-3 (標準基底の像：$V=\mathbb{R}^2$ の標準基底 $\boldsymbol{e}_1,\boldsymbol{e}_2$ に対し、$J(\boldsymbol{e}_1)=\Phi_{\boldsymbol{e}_1}$ は $f\in V^*$ に対して $f(\boldsymbol{e}_1)$ を返す。双対基底 $\boldsymbol{e}_1^*,\boldsymbol{e}_2^*$ に作用させると $\Phi_{\boldsymbol{e}_1}(\boldsymbol{e}_j^*)=\boldsymbol{e}_j^*(\boldsymbol{e}_1)=\delta_{1j}$ となり、$J(\boldsymbol{e}_i)$ は $V^*$ の基底 $\boldsymbol{e}_1^*,\boldsymbol{e}_2^*$ の双対基底となる。$J$ は基底を基底に移すので同型である)
  - Remark (「自然な」について：$V$ と $V^*$ も（有限次元であれば）同じ次元を持つため同型になります。しかし、その同型写像を作るためには「基底」を人為的に選ぶ必要がありました（基底を変えれば同型の対応も変わってしまう）)

---

## Chapter 5: 固有値理論
**テーマ:** 固有値、固有ベクトル、固有空間、固有多項式、固有値の位置の評価

### §5.1 固有値・固有ベクトルの定義
**内容:** 固有値・固有ベクトルの定義と幾何学的意味、$Av = \lambda v$

- **1. 定義**
  - Definition 5.1-1 (固有値・固有ベクトル / Eigenvalue & Eigenvector：$V$ を体 $K$ 上のベクトル空間とし、$f: V \to V$ を線形変換（自己準同型）とする。ある零ベクトルでないベクトル $\boldsymbol{v} \in V \setminus \{\boldsymbol{0}\}$ とスカラー $\lambda \in K$ が存在して、 $f(\boldsymbol{v}) = \lambda \boldsymbol{v}$ を満たすとき、 $\lambda$ を $f$ の固有値（Eigenvalue）と呼び、 $\boldsymbol{v}$ を固有値 $\lambda$ に属する固有ベクトル（Eigenvector）と呼ぶ。行列の場合 $n \times n$ 正方行列 $A$ によって定まる線形変換 $f(\boldsymbol{x}) = A\boldsymbol{x}$ を考える場合も同様である。 $\boldsymbol{v} \neq \boldsymbol{0}$ となるベクトル $\boldsymbol{v} \in \mathbb{R}^n$（または $\mathbb{C}^n$）とスカラー $\lambda$ について、 $A\boldsymbol{v} = \lambda \boldsymbol{v}$ が成り立つとき、$\lambda$ を行列 $A$ の固有値、$\boldsymbol{v}$ を $A$ の固有ベクトルと呼ぶ)
  - Example 5.1-1 (固有値・固有ベクトルの例：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ に対して $A\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}3\\3\end{pmatrix}=3\begin{pmatrix}1\\1\end{pmatrix}$ であるから、$3$ は固有値であり $(1,1)^T$ は固有ベクトルである。また $A\begin{pmatrix}1\\-1\end{pmatrix}=\begin{pmatrix}1\\-1\end{pmatrix}$ であるから、$1$ も固有値で $(1,-1)^T$ が固有ベクトルである)
  - Remark (なぜ零ベクトルを除外するのか：定義において「$\boldsymbol{v} \neq \boldsymbol{0}$」という条件が非常に重要です)
  - Example 5.1-2 (対称な拡大の例：次のような対角行列を考える。 $A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ この行列に基本ベクトル $\boldsymbol{e}_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ と $\boldsymbol{e}_2 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ を掛けてみる。 $A\boldsymbol{e}_1 = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 2 \\ 0 \end{pmatrix} = 2\boldsymbol{e}_1$ $A\boldsymbol{e}_2 = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 0 \\ 3 \end{pmatrix} = 3\boldsymbol{e}_2$ これは、$x$ 軸方向のベクトル（$\boldsymbol{e}_1$）は向きが変わらず長さが $2$ 倍になり、$y$ 軸方向のベクトル（$\boldsymbol{e}_2$）も向きが変わらず長さが $3$ 倍になるという関係を表している。したがって、固有値は $2$ と $3$ であり、それぞれに対応する固有ベクトルは $\boldsymbol{e}_1$ と $\boldsymbol{e}_2$ のスカラー倍である)
  - Example 5.1-3 (固有ベクトルの検証：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ に $(1,1)^T$ と $(1,-1)^T$ を掛けて確かめる。$A(1,1)^T=(2+1,\,1+2)^T=(3,3)^T=3(1,1)^T$ であるから、$(1,1)^T$ は固有値 $3$ の固有ベクトルである。また $A(1,-1)^T=(2-1,\,1-2)^T=(1,-1)^T=1\cdot(1,-1)^T$ であるから、$(1,-1)^T$ は固有値 $1$ の固有ベクトルである)
  - Example 5.1-4 (固有ベクトルでない例：同じ $A$ に対し $A(1,0)^T=(2,1)^T$ である。$(2,1)^T$ は $(1,0)^T$ のどのスカラー倍でもない（第2成分が $0$ でないため）から、$(1,0)^T$ は $A$ の固有ベクトルではない)

- **2. 幾何学的意味と関数空間の例**
  - Remark (幾何学的解釈：方向が変わらないベクトル：行列 $A$ をベクトル $\boldsymbol{x}$ に掛けるという操作は、一般的にはベクトルの「向き」と「大きさ」の両方を変えてしまいます)
  - Example 5.1-5 (固有値 0 の意味：$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ に対し $A(2,-1)^T=(2-2,\,4-4)^T=(0,0)^T=0\cdot(2,-1)^T$ であるから、$0$ は $A$ の固有値であり、$(2,-1)^T$ はそれに属する固有ベクトルである。このとき $A\boldsymbol{v}=\boldsymbol{0}$ が零でない解 $\boldsymbol{v}$ をもつので $A$ は正則でない。実際 $\det A=1\cdot 4-2\cdot 2=0$ である)
  - Example 5.1-6 (関数空間の固有値：$C^\infty(\mathbb{R})$ 上の微分作用素 $D=d/dx$ は線形変換である。$D(e^{2x})=2e^{2x}$ であるから、$e^{2x}$ は固有値 $2$ に属する固有ベクトルである。関数空間では固有ベクトルを固有関数（Eigenfunction）ともいう。同様に $D(e^{ax})=ae^{ax}$ から、任意の実数 $a$ が $D$ の固有値となる)

### §5.2 固有多項式と特性方程式
**内容:** 特性方程式$\det(A - \lambda I) = 0$の導出、次数と次元の関係

- **1. 特性多項式**
  - Definition 5.2-1 (特性多項式・特性方程式 / Characteristic Polynomial：$n \times n$ 正方行列 $A$ に対し、$t$ を変数とする多項式 $\Phi_A(t) = \det(tI - A)$ または $P_A(t) = \det(A - tI)$ を、行列 $A$ の特性多項式（固有多項式）と呼ぶ。文献によって $tI - A$ と $A - tI$ のどちらを採用するか異なるが、これらは最大で $(-1)^n$ の符号の違いしかなく、根（$=0$ となる $t$ の値）は完全に一致する。また、これを $0$ とおいた方程式 $\det(A - tI) = 0$ を $A$ の特性方程式（固有方程式）と呼ぶ)
  - Example 5.2-1 (2次行列の特性多項式：$A=\begin{pmatrix}4&2\\1&3\end{pmatrix}$ に対し、$tI-A=\begin{pmatrix}t-4&-2\\-1&t-3\end{pmatrix}$ であるから、$\Phi_A(t)=(t-4)(t-3)-(-2)(-1)=t^2-7t+12-2=t^2-7t+10$ となる)
  - Proposition 5.2-1 (特性多項式の次数と係数：$n \times n$ 正方行列 $A$ の特性多項式 $\Phi_A(t) = \det(tI - A)$ は、変数 $t$ についてのちょうど $n$ 次の多項式になり、その形は以下のようになる。 $\Phi_A(t) = t^n - (\mathrm{tr}\, A)t^{n-1} + \dots + (-1)^n \det(A)$ （ここで $\mathrm{tr}\, A$ は行列の対角成分の和である「トレース（Trace）」を表す）)
  - Proof ($tI - A$ の成分を具体的に書き下すと、次のような行列式を計算することになる)
  - Example 5.2-2 (係数の確認：Example 5.2-1 の $A$ について、$\mathrm{tr}\,A=4+3=7$、$\det A=4\cdot 3-2\cdot 1=10$ である。$\Phi_A(t)=t^2-7t+10$ の $t$ の係数 $-7=-\mathrm{tr}\,A$ と定数項 $10=(-1)^2\det A$ は Proposition 5.2-1 の主張と一致する)

- **2. 固有値と特性方程式の関係**
  - Theorem 5.2-1 (固有値の必要十分条件：スカラー $\lambda$ が $n \times n$ 正方行列 $A$ の固有値であるための必要十分条件は、以下の等式（特性方程式）が成り立つことである。 $\det(A - \lambda I) = 0$)
  - Proof ($\lambda$ が行列 $A$ の固有値であるとする。定義により、$A\boldsymbol{v} = \lambda \boldsymbol{v}$ を満たす零でないベクトル（$\boldsymbol{v} \neq \boldsymbol{0}$）が存在する)
  - Example 5.2-3 (固有値の計算：Example 5.2-1 の $\Phi_A(t)=t^2-7t+10=(t-2)(t-5)$ より、固有値は $2$ と $5$ である。実際 $A-2I=\begin{pmatrix}2&2\\1&1\end{pmatrix}$ の行列式は $2\cdot 1-2\cdot 1=0$ であり、$A-5I=\begin{pmatrix}-1&2\\1&-2\end{pmatrix}$ の行列式も $(-1)(-2)-2\cdot 1=0$ である。$t=3$ のような他の値では $\det(A-3I)=\det\begin{pmatrix}1&2\\1&0\end{pmatrix}=-2\neq 0$ となり、固有値でない)
  - Remark (代数学の基本定理からの帰結：特性多項式が「実数または複素数を係数とする $n$ 次多項式」になるということは、代数学の基本定理より、複素数の範囲で考えれば（重解を込めて）必ず $n$ 個の根を持つという極めて強力な事実を導きます)

### §5.3 固有値の計算例
**内容:** 2次・3次行列の固有値計算、複素固有値

- **1. 計算例**
  - Example 5.3-1 (2次行列の固有値・固有ベクトルの計算：次の行列 $A$ の固有値と固有ベクトルを求める。 $A = \begin{pmatrix} 4 & 2 \\ 1 & 3 \end{pmatrix}$ Step 1: 特性方程式を解いて固有値を求めるまず、$A - \lambda I$ を計算する。 $A - \lambda I = \begin{pmatrix} 4 - \lambda & 2 \\ 1 & 3 - \lambda \end{pmatrix}$ この行列式を $0$ と置く（特性方程式）。 $\det(A - \lambda I) = (4 - \lambda)(3 - \lambda) - 2 \cdot 1 = 0$ $12 - 7\lambda + \lambda^2 - 2 = 0$ $\lambda^2 - 7\lambda + 10 = 0$ これを因数分解すると、 $(\lambda - 2)(\lambda - 5) = 0$ よって、固有値は $\lambda = 2, 5$ と求まる。 Step 2: 各固有値に対応する固有ベクトルを求めるそれぞれの固有値について、$(A - \lambda I)\boldsymbol{v} = \boldsymbol{0}$ を解く)
  - Example 5.3-2 (3次行列の固有値・固有ベクトルの計算：次の行列 $B$ の固有ベクトルと固有値を求める（少し複雑になる）。 $B = \begin{pmatrix} 1 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{pmatrix}$ Step 1: 特性方程式を解いて固有値を求めるサラスの公式や余因子展開を用いて $\det(B - \lambda I) = 0$ を計算する。 $\det \begin{pmatrix} 1 - \lambda & -1 & 0 \\ -1 & 2 - \lambda & -1 \\ 0 & -1 & 1 - \lambda \end{pmatrix} = 0$ 第1行について余因子展開する。 $(1 - \lambda)\det\begin{pmatrix} 2 - \lambda & -1 \\ -1 & 1 - \lambda \end{pmatrix} - (-1)\det\begin{pmatrix} -1 & -1 \\ 0 & 1 - \lambda \end{pmatrix} \\ = 0$ $(1-\lambda) \{ (2-\lambda)(1-\lambda) - 1 \} + 1 \cdot \{ -(1-\lambda) - 0 \} \quad = 0$ $(1-\lambda) \{ \lambda^2 - 3\lambda + 1 \} - (1-\lambda) = 0$ 共通因数 $(1-\lambda)$ で括る)

- **2. 固有値の和と積、三角行列**
  - Proposition 5.3-1 (固有値とトレース・行列式：複素数の範囲で重複度を込めた $A$ の固有値を $\lambda_1,\dots,\lambda_n$ とすると、$\displaystyle \sum_{i=1}^n\lambda_i=\mathrm{tr}\,A$、 $\prod_{i=1}^n\lambda_i=\det A$ が成り立つ)
  - Proof (特性多項式は固有値を根にもつ $n$ 次のモニック多項式であるから、$\displaystyle \Phi_A(t)=\prod_{i=1}^n(t-\lambda_i)=t^n-\left(\sum\lambda_i\right)t^{n-1}+\cdots+(-1)^n\prod\lambda_i$ と因数分解される)
  - Example 5.3-3 (固有値の和と積の確認：Example 5.3-1 の $A=\begin{pmatrix}4&2\\1&3\end{pmatrix}$ では、固有値 $2,5$ について $2+5=7=\mathrm{tr}\,A$、$2\cdot 5=10=\det A$ が成り立つ)
  - Proposition 5.3-2 (三角行列の固有値：三角行列の固有値は対角成分である)
  - Proof (上三角行列 $A$ に対し $tI-A$ も上三角行列であり、三角行列の行列式は対角成分の積であるから $\displaystyle \Phi_A(t)=\prod_{i=1}^n(t-a_{ii})$ となる。したがって根は $a_{11},\dots,a_{nn}$ である。下三角行列も同様である)
  - Example 5.3-4 (三角行列の固有値：$A=\begin{pmatrix}2&1&4\\0&3&5\\0&0&-1\end{pmatrix}$ は上三角行列であるから、固有値は対角成分 $2,\,3,\,-1$ である。確認として $\mathrm{tr}\,A=2+3-1=4$ は固有値の和に等しく、$\det A=2\cdot 3\cdot(-1)=-6$ は固有値の積に等しい)

- **3. 複素固有値**
  - Example 5.3-5 (90度回転の行列と複素固有値：平面を原点周りに90度（$\pi/2$）回転させる行列 $R$ を考える。 $R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ この行列の特性方程式は次のようになる。 $\det \begin{pmatrix} -\lambda & -1 \\ 1 & -\lambda \end{pmatrix} = (-\lambda)(-\lambda) - (-1)(1) = \lambda^2 + 1 = 0$ この方程式の解は $\lambda = \pm i$（$i$ は虚数単位）である。したがって実数の固有値は存在しない。これに対応する複素固有ベクトルを計算すると次のようになる。 $\lambda = i$ の場合 $\begin{pmatrix} -i & -1 \\ 1 & -i \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} &\Rightarrow \ x - iy = 0 \\ &\Rightarrow \ x = iy$ $\boldsymbol{v}_1 = c_1 \begin{pmatrix} i \\ 1 \end{pmatrix}$ $\lambda = -i$ の場合 $\begin{pmatrix} i & -1 \\ 1 & i \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} &\Rightarrow \ x + iy = 0 \\ &\Rightarrow \ x = -iy$ $\boldsymbol{v}_2 = c_2 \begin{pmatrix} -i \\ 1 \end{pmatrix}$ このように、実行列の複素固有値と複素固有ベクトルは必ず「共役複素数」のペアで現れる)
  - Remark (実行列の複素固有値：実行列でも、固有値が実数でない複素数になることがあります。そのような固有値に対しては、実数を成分とする固有ベクトルは存在しません)

### §5.4 固有空間と重複度
**内容:** 固有空間の定義、代数的重複度と幾何的重複度

- **1. 固有空間**
  - Definition 5.4-1 (固有空間 / Eigenspace：行列 $A$ の固有値 $\lambda$ に対して、以下のような集合を考える。 $W(\lambda) = \{ \boldsymbol{x} \in \mathbb{C}^n \mid A\boldsymbol{x} = \lambda \boldsymbol{x} \}$ この $W(\lambda)$ は、$\lambda$ を固有値とする固有ベクトル全体に、零ベクトル $\boldsymbol{0}$ を付け加えた集合である。この集合は $\mathbb{C}^n$ の部分空間となるため、これを固有値 $\lambda$ に属する固有空間と呼ぶ。 $W(\lambda)$ は行列の核（Ker）の言葉を使えば、$W(\lambda) = \ker(A - \lambda I)$ と書くこともできる)
  - Example 5.4-1 (固有空間の例：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の固有値 $3$ の固有空間は、$(A-3I)\boldsymbol{x}=\begin{pmatrix}-1&1\\1&-1\end{pmatrix}\boldsymbol{x}=\boldsymbol{0}$ の解全体、すなわち $x=y$ を満たすベクトルの全体 $W(3)=\mathrm{Span}\{(1,1)^T\}$ である)
  - Proposition 5.4-1 (固有空間は部分空間である：固有値 $\lambda$ に対する固有空間 $W(\lambda)$ は $\mathbb{C}^n$ の部分空間である)
  - Proof ($W(\lambda)$ が $\mathbb{C}^n$ の部分空間であることを示す。それには、$W(\lambda)$ が和とスカラー倍について閉じていることを示せばよい。和について閉じていること： $\boldsymbol{x}, \boldsymbol{y} \in W(\lambda)$ とする)
  - Example 5.4-2 (固有空間の計算：$A=\begin{pmatrix}4&2\\1&3\end{pmatrix}$ の固有値は $2,5$ である。$A-2I=\begin{pmatrix}2&2\\1&1\end{pmatrix}$ の核は $x+y=0$ を満たすベクトル全体であるから $W(2)=\mathrm{Span}\{(1,-1)^T\}$ となる。$A-5I=\begin{pmatrix}-1&2\\1&-2\end{pmatrix}$ の核は $x=2y$ を満たすベクトル全体であるから $W(5)=\mathrm{Span}\{(2,1)^T\}$ となる)

- **2. 重複度**
  - Definition 5.4-2 (代数的重複度・幾何的重複度：行列 $A$ の固有値 $\lambda_i$ に対して：代数的重複度（Algebraic Multiplicity）：特性多項式 $\Phi_A(t)$ を因数分解したときに、因数 $(t - \lambda_i)$ が何乗されているかを表す数。つまり、方程式での「解の重複度（重解の個数）」のこと。；幾何的重複度（Geometric Multiplicity）：固有空間 $W(\lambda_i)$ の次元 $\dim W(\lambda_i)$ のこと。つまり、その固有値に対して引くことができる「線形独立な固有ベクトルの最大の本数」のこと)
  - Example 5.4-3 (重複度が一致しない例：$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ の特性多項式は $(t-2)^2$ であるから、固有値 $2$ の代数的重複度は $2$ である。一方 $A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ の核は $y=0$ を満たすベクトル全体 $\mathrm{Span}\{\boldsymbol{e}_1\}$ であり、幾何的重複度は $1$ である)
  - Example 5.4-4 (重複度が一致する例：$A=2I=\begin{pmatrix}2&0\\0&2\end{pmatrix}$ では特性多項式が $(t-2)^2$ で代数的重複度は $2$ であり、$A-2I=O$ の核は $\mathbb{C}^2$ 全体であるから幾何的重複度も $2$ である)

- **3. 重複度の大小関係**
  - Proposition 5.4-2 (幾何的重複度と代数的重複度の関係：任意の固有値 $\lambda$ に対して、必ず以下が成り立つ。 $1 \leq (\text{幾何的重複度}) \leq (\text{代数的重複度})$)
  - Proof (幾何的重複度（$\dim W(\lambda)$）を $k$、代数的重複度を $m$ とおく。$1 \leq k \leq m$ を示す。 $\lambda$ は（少なくとも1つは固有ベクトルを持つ）固有値であるため、幾何的重複度 $k$ は少なくとも $1$ 以上である（$k \geq 1$）。次に $k \leq m$ を示す)
  - Example 5.4-5 (重複度の大小関係の確認：Example 5.4-3 では幾何的重複度 $1$、代数的重複度 $2$ で $1\leq 1<2$ が成り立ち、不等号が真に成り立つ。Example 5.4-4 では幾何的重複度と代数的重複度がともに $2$ で $1\leq 2\leq 2$ となり、等号が成り立つ。いずれも Proposition 5.4-2 の範囲に収まっている)
  - Remark (対角化可能性への兆し：「代数的重複度と幾何的重複度がぴったり一致するか？」という問題は、次章で学ぶ「行列が対角化できるかどうか」を判定するための最も重要な基準（必要十分条件）になります。一致しない（固有ベクトルの本数が足りない）行列は、対角化を行うことができません)

### §5.5 異なる固有値の固有ベクトルの独立性
**内容:** 異なる固有値に属する固有ベクトルの線形独立性の証明

- **1. 独立性定理**
  - Theorem 5.5-1 (固有ベクトルの線形独立性：$n \times n$ 正方行列 $A$ の相異なる固有値 $\lambda_1, \lambda_2, \dots, \lambda_k$ に属するそれぞれの固有ベクトルを $\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_k$ とする。このとき、ベクトルの組 $\{ \boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_k \}$ は必ず線形独立（一次独立）である。※前提として、各 $\boldsymbol{v}_i$ は固有ベクトルであるため、零ベクトルではない（$\boldsymbol{v}_i \neq \boldsymbol{0}$）)
  - Proof (固有ベクトルの個数 $k$ に関する数学的帰納法を用いて証明する。 [1] $k = 1$ の場合 $\boldsymbol{v}_1$ が固有ベクトルであるため $\boldsymbol{v}_1 \neq \boldsymbol{0}$ である)
  - Example 5.5-1 (異なる固有値の固有ベクトル：Example 5.4-2 の固有ベクトル $(1,-1)^T$（固有値 $2$）と $(2,1)^T$（固有値 $5$）を並べた行列式は $1\cdot 1-(-1)\cdot 2=3\neq 0$ であるから、この2つは線形独立である)
  - Example 5.5-2 (固有値が同じ場合：Theorem 5.5-1 は固有値が相異なることを仮定している。$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ の固有値 $2$ に属する固有ベクトル $(1,0)^T$ と $(2,0)^T$ は、$(2,0)^T=2(1,0)^T$ であるから線形従属である)

- **2. 系：固有ベクトルからなる基底**
  - Corollary 5.5-1 (固有ベクトルからなる基底：$n\times n$ 行列が $n$ 個の相異なる固有値をもつなら、対応する固有ベクトルは $K^n$ の基底をなす)
  - Proof (Theorem 5.5-1 により $n$ 個の固有ベクトルは線形独立である。$n$ 次元空間における $n$ 個の線形独立なベクトルは基底であるから（Proposition 2.4-2）、主張を得る)
  - Example 5.5-3 (三角行列の固有ベクトル基底：$A=\begin{pmatrix}1&1&0\\0&2&1\\0&0&3\end{pmatrix}$ は上三角行列であるから、固有値は対角成分 $1,2,3$ で相異なる。固有ベクトルは $\lambda=1$ に対し $(1,0,0)^T$、$\lambda=2$ に対し $(1,1,0)^T$、$\lambda=3$ に対し $(1,2,2)^T$ であり、これらを並べた行列の行列式は $1\cdot 1\cdot 2=2\neq 0$ である。したがって Corollary 5.5-1 のとおり $\mathbb{R}^3$ の基底をなす)
  - Remark (異なる固有値の方向は混ざらない：Theorem 5.5-1 は、異なる固有値に属する固有ベクトルは互いに他の線形結合で表せない、という主張です。固有ベクトルは行列が向きを変えずに伸縮するだけの方向ですから、固有値が異なれば伸縮の仕方も異なり、方向が混ざり合うことはないと理解できます)

### §5.6 ゲルシュゴリンの定理
**内容:** ゲルシュゴリンの円板による固有値の位置の評価と対角優位行列の正則性

- **1. ゲルシュゴリンの円板定理**
  - Definition 5.6-1 (ゲルシュゴリン円板：$n$ 次複素行列 $A = (a_{ij})$ に対し、$\displaystyle R_i = \sum_{j \neq i} |a_{ij}|$ とおく。複素平面の次の閉円板を、第 $i$ 行のゲルシュゴリン円板（Gershgorin disc）という。 $D_i = \{ z \in \mathbb{C} \mid |z - a_{ii}| \leq R_i \}$)
  - Example 5.6-1 (円板の作図：次の行列を考える。 $A = \begin{pmatrix} 5 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & -4 \end{pmatrix}$ $D_1$ は中心 $5$ 半径 $1$、$D_2$ は中心 $0$ 半径 $2$、$D_3$ は中心 $-4$ 半径 $1$ の円板である)
  - Theorem 5.6-1 (ゲルシュゴリンの定理：$A$ のすべての固有値は、和集合 $D_1 \cup \cdots \cup D_n$ に含まれる)
  - Proof ($A \mathbf{x} = \lambda \mathbf{x}$、$\mathbf{x} \neq \mathbf{0}$ とし、$|x_i|$ が最大となる番号 $i$ をとる。$|x_i| > 0$ である。第 $i$ 成分の式を変形する)
  - Example 5.6-2 (固有値の範囲：Example 5.6-1 の行列は実対称なので固有値は実数である。定理により、固有値は区間 $[-5, -3]$、$[-2, 2]$、$[4, 6]$ の和集合にある。固有方程式を解かなくても、$0$ に最も近い固有値の絶対値が $2$ 以下であることがわかる)

- **2. 対角優位行列の正則性**
  - Definition 5.6-2 (狭義対角優位：すべての $i$ で $|a_{ii}| > R_i$ が成り立つとき、$A$ は狭義対角優位（strictly diagonally dominant）であるという)
  - Example 5.6-3 (対角優位な行列：対角成分が $4$、その隣の成分が $-1$、他が $0$ の三重対角行列は、$R_i \leq 2 < 4$ なので狭義対角優位である。微分方程式を差分で近似すると、このような行列が現れる)
  - Corollary 5.6-1 (狭義対角優位行列の正則性：狭義対角優位な行列は正則である。さらに、対角成分がすべて正の実対称行列が狭義対角優位ならば、正定値である)
  - Proof ($0 \in D_i$ は $|a_{ii}| \leq R_i$ を意味するので、仮定のもとで $0$ はどの円板にも入らない。Theorem 5.6-1 より $0$ は固有値でなく、$A$ は正則である)
  - Remark (反復法の収束：連立1次方程式を反復計算で解くヤコビ法やガウス・ザイデル法は、係数行列が狭義対角優位ならば必ず収束します。大規模な計算では、固有値の位置の粗い評価がこのように直接役立ちます。数値計算の詳しい理論は数値解析で扱います)

---

## Chapter 6: 対角化
**テーマ:** 対角化可能性の条件と手順、同時対角化

### §6.1 対角化の条件
**内容:** 対角化可能であるための必要十分条件、重複度との関係

- **1. 対角化可能性の定義**
  - Definition 6.1-1 (対角化可能 / Diagonalizable：$n \times n$ 正方行列 $A$ が対角化可能であるとは、ある正則行列（逆行列を持つ行列）$P$ が存在して、 $P^{-1} A P = D$ （ただし $D$ は対角行列）と表せることである。この式は、$A P = P D$ と変形して列ベクトルごとに比較すると、$P$ の各列が $A$ の固有ベクトルであり、$D$ の対角成分がそれぞれに対応する固有値である（Proposition 6.1-1）。すなわち、「対角化可能」であることは、「$n$ 個の線形独立な固有ベクトルが存在し、それらを行列の基底として選べること」と全く同じ意味になる)
  - Example 6.1-1 (対角化の確認：$A=\begin{pmatrix}4&2\\1&3\end{pmatrix}$ の固有値 $5$、$2$ の固有ベクトル $(2,1)^T$、$(1,-1)^T$ を並べて $P=\begin{pmatrix}2&1\\1&-1\end{pmatrix}$ とする。$\det P=-3\neq 0$ より $P$ は正則で、$P^{-1}=\frac{1}{3}\begin{pmatrix}1&1\\1&-2\end{pmatrix}$ である。$AP=\begin{pmatrix}10&2\\5&-2\end{pmatrix}$ であるから、$P^{-1}AP=\frac{1}{3}\begin{pmatrix}15&0\\0&6\end{pmatrix}=\begin{pmatrix}5&0\\0&2\end{pmatrix}$ となり、固有値を対角成分とする対角行列が得られる)
  - Proposition 6.1-1 (対角化可能性と固有ベクトルの基底：$n$ 次正方行列 $A$ が対角化可能であることは、$A$ の固有ベクトルからなる $K^n$ の基底が存在することと同値である)
  - Proof ($P=(\boldsymbol{p}_1,\dots,\boldsymbol{p}_n)$、$D=\mathrm{diag}(d_1,\dots,d_n)$ とおく。$P^{-1}AP=D$ は $P$ が正則であるとき $AP=PD$ と同値である)

- **2. 対角化可能の必要十分条件**
  - Theorem 6.1-1 (対角化可能の必要十分条件：$n \times n$ 正方行列 $A$ の相異なる固有値を $\lambda_1, \lambda_2, \dots, \lambda_k$ とする。行列 $A$ が対角化可能であるための必要十分条件は、各固有値 $\lambda_i$ における「幾何的重複度」と「代数的重複度」が等しいことである。つまり任意の $i=1, 2, \dots, k$ に対して、 $\dim W(\lambda_i) = (\text{特性方程式における } \lambda_i \text{ の重解の個数})$)
  - Proof ($g_i=\dim W(\lambda_i)$ を幾何的重複度、$m_i$ を代数的重複度とする。複素数の範囲で特性多項式は $n$ 次であるから $\displaystyle \sum_{i=1}^km_i=n$ であり、Proposition 5.4-2 より $g_i\leq m_i$ である。必要性を示す)
  - Example 6.1-2 (対角化できない例：$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ の固有値は $2$ のみで代数的重複度は $2$ である。一方 $A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ の核は $\mathrm{Span}\{\boldsymbol{e}_1\}$ で幾何的重複度は $1$ である。両者が一致しないので、Theorem 6.1-1 により $A$ は対角化可能でない)
  - Example 6.1-3 (重複固有値をもつ対角化可能な例：$A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ の特性多項式は $(t-2)(t+1)^2$ であり、固有値 $-1$ の代数的重複度は $2$ である。$A+I=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$ の階数は $1$ であるから、核の次元は $3-1=2$ で、固有値 $-1$ の幾何的重複度は $2$ となる。固有値 $2$ の重複度は $1$ であり、すべての固有値で両重複度が一致するので、Theorem 6.1-1 により $A$ は対角化可能である)

- **3. 十分条件**
  - Corollary 6.1-1 (すべて異なる固有値を持つ場合の対角化：$n \times n$ 正方行列 $A$ が $n$ 個の「すべて異なる」固有値を持つならば、$A$ は必ず対角化可能である)
  - Proof (行列 $A$ が $n$ 個の異なる固有値を持つとする。このとき、各固有値 $\lambda_i$ の代数的重複度（特性方程式の解の重複度）はすべて $1$ である)
  - Example 6.1-4 (相異なる固有値による対角化：$A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ は上三角行列で固有値は $1,2$ と相異なるから、Corollary 6.1-1 により対角化可能である。実際、固有ベクトル $(1,0)^T$、$(1,1)^T$ を並べた $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ に対し $P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$、$AP=\begin{pmatrix}1&2\\0&2\end{pmatrix}$ であり、$P^{-1}AP=\begin{pmatrix}1&0\\0&2\end{pmatrix}$ となる)
  - Remark (注意点：「$n$ 個の異なる固有値を持つ」ことは対角化できるための十分条件であって、必要条件ではありません)

### §6.2 対角化の手順と応用
**内容:** 対角化の具体的手順、行列のべき乗計算への応用

- **1. 対角化の手順と計算例**
  - Remark (対角化の具体的な計算手順：$n \times n$ 正方行列 $A$ を対角化するためには、以下のステップを踏みます)
  - Example 6.2-1 (対角化の具体例：次の行列 $A$ を対角化する。 $A = \begin{pmatrix} 1 & 3 \\ 2 & 2 \end{pmatrix}$ Step 1: 固有値 $\det(A - \lambda I) &= \det\begin{pmatrix} 1-\lambda & 3 \\ 2 & 2-\lambda \end{pmatrix} \\ &= (1-\lambda)(2-\lambda) - 6 \\ &= \lambda^2 - 3\lambda - 4 = 0$ $(\lambda - 4)(\lambda + 1) = 0$ より、固有値は $\lambda_1 = 4$ と $\lambda_2 = -1$ である。（相異なる2つの固有値なので、対角化できることが保証されている。） Step 2: 固有ベクトル $\lambda_1 = 4$ のとき $\begin{pmatrix} 1-4 & 3 \\ 2 & 2-4 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} -3 & 3 \\ 2 & -2 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ ここから $-3x + 3y = 0 \Rightarrow x = y$。固有ベクトルとして $\boldsymbol{p}_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ を選ぶ)
  - Example 6.2-2 (3次行列の対角化：$A=\begin{pmatrix}1&1&0\\0&2&1\\0&0&3\end{pmatrix}$ の固有値は対角成分 $1,2,3$ であり、固有ベクトルは $(1,0,0)^T$、$(1,1,0)^T$、$(1,2,2)^T$ である。これらを並べて $P=\begin{pmatrix}1&1&1\\0&1&2\\0&0&2\end{pmatrix}$ とすると、$AP$ の各列は $(1,0,0)^T$、$(2,2,0)^T$、$(3,6,6)^T$ であり、これは $P\,\mathrm{diag}(1,2,3)$ の各列 $1\cdot(1,0,0)^T$、$2\cdot(1,1,0)^T$、$3\cdot(1,2,2)^T$ に一致する。$P$ は上三角で対角成分が $1,1,2$ であるから $\det P=2\neq 0$ であり、$P^{-1}AP=\mathrm{diag}(1,2,3)$ となる)

- **2. 行列のべき乗への応用**
  - Proposition 6.2-1 (対角化を用いた行列のべき乗：行列 $A$ が正則行列 $P$ によって対角化され、$P^{-1} A P = D$ であるとする。このとき、任意の自然数 $k$ に対して $A$ の $k$ 乗は以下のように計算できる。 $A^k = P D^k P^{-1}$ ここで $D^k$ は対角行列のべき乗であり、単に各対角成分（固有値）を $k$ 乗するだけでよい)
  - Proof ($P^{-1} A P = D$ の両辺の左から $P$、右から $P^{-1}$ を掛けると、 $A = P D P^{-1}$ となる。これを用いて $A$ の2乗を計算してみる)
  - Example 6.2-3 (行列のべき乗の計算：Example 6.2-1 の $A$ では $P=\begin{pmatrix}1&-3\\1&2\end{pmatrix}$、$P^{-1}=\frac{1}{5}\begin{pmatrix}2&3\\-1&1\end{pmatrix}$、$D=\mathrm{diag}(4,-1)$ である。$A^n=PD^nP^{-1}$ を計算すると、$D^nP^{-1}=\frac{1}{5}\begin{pmatrix}2\cdot 4^n&3\cdot 4^n\\-(-1)^n&(-1)^n\end{pmatrix}$ であり、$A^n=\frac{1}{5}\begin{pmatrix}2\cdot 4^n+3(-1)^n&3\cdot 4^n-3(-1)^n\\2\cdot 4^n-2(-1)^n&3\cdot 4^n+2(-1)^n\end{pmatrix}$ となる。確認として $n=1$ では $\frac{1}{5}\begin{pmatrix}5&15\\10&10\end{pmatrix}=A$ となる)
  - Example 6.2-4 (フィボナッチ数列：フィボナッチ数列 $F_0=0$、$F_1=1$、$F_{n+2}=F_{n+1}+F_n$ に対し、$\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=M^n\begin{pmatrix}1\\0\end{pmatrix}$（$M=\begin{pmatrix}1&1\\1&0\end{pmatrix}$）が成り立つ。$M$ の特性方程式 $t^2-t-1=0$ から固有値は $\varphi=\frac{1+\sqrt{5}}{2}$、$\psi=\frac{1-\sqrt{5}}{2}$ で、固有ベクトルは $(\varphi,1)^T$、$(\psi,1)^T$ である。$(1,0)^T=\frac{1}{\sqrt{5}}\left((\varphi,1)^T-(\psi,1)^T\right)$ と分解できるので、$M^n(1,0)^T=\frac{1}{\sqrt{5}}\left(\varphi^n(\varphi,1)^T-\psi^n(\psi,1)^T\right)$ となり、第2成分から $F_n=\frac{1}{\sqrt{5}}(\varphi^n-\psi^n)$ を得る)
  - Remark (行列のべき乗の応用：行列のべき乗は、漸化式の一般項を求める計算に使えます。例えば、フィボナッチ数列のような2項間の線形な漸化式は、2次の正方行列のべき乗で書き直せます。また、微分方程式で使う行列指数関数の計算も、行列のべき乗が基礎になります)

### §6.3 同時対角化
**内容:** 可換な行列の共通固有ベクトルと同時対角化可能性の判定

- **1. 可換な行列と固有空間**
  - Definition 6.3-1 (同時対角化：$n$ 次行列の族 $A_1, \ldots, A_m$ に対し、ある正則行列 $P$ があって、すべての $P^{-1} A_k P$ が対角行列になるとき、この族は同時対角化可能（simultaneously diagonalizable）であるという)
  - Example 6.3-1 (同時対角化できる組：$A$ の成分を $a_{11} = a_{22} = 2$、$a_{12} = a_{21} = 1$、$B$ を $0$ と $1$ を入れ替える置換行列とする。$A = 2I + B$ である。$\mathbf{u} = (1, 1)$、$\mathbf{v} = (1, -1)$ は $B$ の固有値 $1, -1$ の固有ベクトルで、$A$ の固有値 $3, 1$ の固有ベクトルでもある)
  - Lemma 6.3-1 (固有空間の不変性：$AB = BA$ ならば、$A$ の固有空間 $V_{\lambda}$ は $B$ で不変である)
  - Proof ($\mathbf{x} \in V_{\lambda}$ とする。$A (B \mathbf{x}) = B (A \mathbf{x}) = \lambda (B \mathbf{x})$ なので $B \mathbf{x} \in V_{\lambda}$ である)

- **2. 同時対角化の判定**
  - Lemma 6.3-2 (不変部分空間への制限：線形変換 $f$ が対角化可能で、$W$ が $f$ で不変ならば、$f$ の $W$ への制限も対角化可能である)
  - Proof ($w \in W$ を固有ベクトルの和 $w = x_1 + \cdots + x_r$（固有値 $\mu_1, \ldots, \mu_r$ は相異なる）と書く。すべての $x_i$ が $W$ に入ることを示せばよい)
  - Theorem 6.3-1 (同時対角化の判定：$A, B$ がそれぞれ対角化可能であるとする。$A$ と $B$ が同時対角化可能であるための必要十分条件は、次が成り立つことである。 $AB = BA$)
  - Proof (必要性は対角行列の可換性から従う。十分性を示す。$\mathbb{C}^n$ は $A$ の固有空間の直和 $V_{\lambda_1} \oplus \cdots \oplus V_{\lambda_s}$ である)
  - Example 6.3-2 (固有値が重複する場合：$A = \mathrm{diag}(1, 1, 2)$ と、左上の2次ブロックが $0, 1$ の置換行列で右下が $3$ の行列 $B$ を考える。$AB = BA$ である。$A$ の固有空間 $V_1$ では、標準基底は $B$ の固有ベクトルではない。$\mathbf{e}_1 + \mathbf{e}_2$、$\mathbf{e}_1 - \mathbf{e}_2$、$\mathbf{e}_3$ に取り替えると、両方が対角化される)

- **3. 正規行列の同時ユニタリ対角化と応用**
  - Proposition 6.3-1 (可換な族：対角化可能な行列の族 $A_1, \ldots, A_m$ が互いに可換ならば、同時対角化可能である)
  - Proof (次元 $n$ についての帰納法で示す。すべての $A_k$ がスカラー行列ならば明らかに成り立つ。そうでなければ、スカラー行列でない $A_1$ をとる。その固有空間は次元が $n$ より小さく、Lemma 6.3-1 と Lemma 6.3-2 により、各固有空間への制限は可換で対角化可能な族になる)
  - Remark (量子力学の同時観測：量子力学では、観測量はエルミート作用素で表されます。2つの観測量が可換ならば、共通の固有状態の基底があり、両方の値を同時に確定できます。可換でない場合の限界を表すのが不確定性原理です。表現論で、可換群の表現が1次元表現に分解することも、同じ原理に基づきます)

### §6.4 対角化不可能な例とジョルダン形の必要性
**内容:** 対角化できない行列の例、ジョルダン標準形の導入

- **1. 対角化不可能な例**
  - Example 6.4-1 (対角化不可能な行列：次の行列 $A$ を対角化しようと試みる。 $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ Step 1: 特性方程式と固有値まず固有値を求める。 $\det(A - \lambda I) = \det\begin{pmatrix} 2-\lambda & 1 \\ 0 & 2-\lambda \end{pmatrix}$ $(2-\lambda)(2-\lambda) - 0 = (\lambda - 2)^2 = 0$ これより、固有値は $\lambda = 2$（重解）のみとなる。特性方程式の解として $(t - 2)^2$ と2乗になっているため、代数的重複度は 2 である。 Step 2: 固有空間と幾何的重複度次に、この重解 $\lambda = 2$ に対する固有ベクトルを求める。$(A - 2I)\boldsymbol{v} = \boldsymbol{0}$ を解く。 $\begin{pmatrix} 2-2 & 1 \\ 0 & 2-2 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} y \\ 0 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ この式から得られる条件は $y = 0$ のみである。$x$ は任意なので、固有ベクトルは次のように表される)
  - Proposition 6.4-1 (冪零行列の対角化不可能性：零でない冪零行列（$N^k=O$ となる正の整数 $k$ が存在する行列 $N$）は対角化可能でない)
  - Proof ($N$ が対角化可能であると仮定し、$P^{-1}NP=D$（$D$ は対角行列）とする。このとき $D^k=P^{-1}N^kP=O$ である。対角行列の冪は各成分の冪であるから、対角成分 $d_i$ は $d_i^k=0$ を満たし、$d_i=0$ となる。よって $D=O$ であり、$N=PDP^{-1}=O$ となる)
  - Example 6.4-2 (冪零行列の例：$N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ は $N^2=\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}0&1\\0&0\end{pmatrix}=O$ を満たす零でない冪零行列である。Proposition 6.4-1 により $N$ は対角化可能でない。これは Example 6.4-1 の $A=2I+N$ が対角化可能でないことと整合する)

- **2. ジョルダン標準形の動機**
  - Remark (ジョルダン標準形の導入：行列の振る舞いを分析する上で「対角行列」に変換できるのが理想ですが、上で見たように固有ベクトルが足りない（縮退している）行列ではそれは不可能です)
  - Example 6.4-3 (広義固有ベクトルの必要性：Example 6.4-1 の $A$ について、$A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ は $(A-2I)^2=O$ を満たす。独立な固有ベクトルは $\boldsymbol{e}_1$ だけであるが、$(A-2I)\boldsymbol{e}_2=\boldsymbol{e}_1\neq\boldsymbol{0}$ かつ $(A-2I)^2\boldsymbol{e}_2=\boldsymbol{0}$ となる $\boldsymbol{e}_2$ を加えると、$\{\boldsymbol{e}_1,\boldsymbol{e}_2\}$ は $\mathbb{R}^2$ の基底をなす。このように固有ベクトルを補うベクトル（広義固有ベクトル）が必要になる)

---

## Chapter 7: ジョルダン標準形
**テーマ:** 広義固有空間、ジョルダン細胞、最小多項式

### §7.1 広義固有空間
**内容:** 広義固有空間の定義と、幾何的重複度が代数的重複度より小さい場合の役割

- **1. 広義固有空間の定義**
  - Definition 7.1-1 (広義固有空間 / Generalized Eigenspace：$n \times n$ 行列 $A$ とその固有値 $\lambda$ に対して、次のような部分空間の列を考える。 $W_1(\lambda) = \ker(A - \lambda I)$ $W_2(\lambda) = \ker((A - \lambda I)^2)$ $\vdots$ $W_k(\lambda) = \ker((A - \lambda I)^k)$ $(A - \lambda I)^j\boldsymbol{v} = \boldsymbol{0}$ ならば $(A - \lambda I)^{j+1}\boldsymbol{v} = \boldsymbol{0}$ であるから、包含関係 $W_1(\lambda) \subset W_2(\lambda) \subset W_3(\lambda) \subset \dots$ が成り立つ。全体空間は有限次元（$n$次元）であるため、この拡大はある自然数 $m$（$m \leq n$）で必ず停止する。つまり $W_m(\lambda) = W_{m+1}(\lambda) = \dots$ となる。この極限として得られる拡大がストップした部分空間 $\ker((A - \lambda I)^n)$ 全体を、固有値 $\lambda$ に属する広義固有空間（一般化固有空間）と呼び、$\widetilde{W}(\lambda)$ などと表す)
  - Example 7.1-1 (2次行列の広義固有空間：$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ の固有値 $2$ について、$A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ の核は $y=0$ を満たすベクトル全体 $\mathrm{Span}\{\boldsymbol{e}_1\}$ である。一方 $(A-2I)^2=O$ であるから $\ker(A-2I)^2=\mathbb{C}^2$ となり、広義固有空間は $\widetilde{W}(2)=\mathbb{C}^2$ である)
  - Example 7.1-2 (3次行列の広義固有空間：$A=\begin{pmatrix}3&1&0\\0&3&0\\0&0&5\end{pmatrix}$ について、$A-3I=\begin{pmatrix}0&1&0\\0&0&0\\0&0&2\end{pmatrix}$ の核は $y=z=0$ より $\mathrm{Span}\{\boldsymbol{e}_1\}$ であり、$(A-3I)^2=\begin{pmatrix}0&0&0\\0&0&0\\0&0&4\end{pmatrix}$ の核は $z=0$ より $\mathrm{Span}\{\boldsymbol{e}_1,\boldsymbol{e}_2\}$ である。これ以上の冪でも核は増えないので $\widetilde{W}(3)=\mathrm{Span}\{\boldsymbol{e}_1,\boldsymbol{e}_2\}$ となる。また $A-5I=\begin{pmatrix}-2&1&0\\0&-2&0\\0&0&0\end{pmatrix}$ の核は $x=y=0$ より $\mathrm{Span}\{\boldsymbol{e}_3\}$ であり、冪をとっても同じであるから $\widetilde{W}(5)=\mathrm{Span}\{\boldsymbol{e}_3\}$ である)

- **2. 広義固有空間の性質**
  - Theorem 7.1-1 (広義固有空間の次元と代数的重複度：$n \times n$ 正方行列 $A$ の特性多項式 $\Phi_A(t)$ が、相異なる複素固有値 $\lambda_1, \dots, \lambda_k$ を用いて $\Phi_A(t) = (t - \lambda_1)^{m_1} (t - \lambda_2)^{m_2} \cdots (t - \lambda_k)^{m_k}$ と因数分解されるとする（$m_i$ は各固有値の代数的重複度で、$\sum m_i = n$）。このとき、各広義固有空間 $\widetilde{W}(\lambda_i) = \ker((A - \lambda_i I)^n)$ の次元は、必ずその固有値の代数的重複度 $m_i$ に等しい。 $\dim \widetilde{W}(\lambda_i) = m_i$ さらに、全体空間 $\mathbb{C}^n$ はこれらの広義固有空間の直和に分解される。 $\mathbb{C}^n = \widetilde{W}(\lambda_1) \oplus \widetilde{W}(\lambda_2) \oplus \dots \oplus \widetilde{W}(\lambda_k)$)
  - Proof ($N=A-\lambda_1I$ とおき、$K=\ker N^n$、$R=\mathrm{Im}\,N^n$ とする。核の列 $\ker N\subset\ker N^2\subset\cdots$ は $n$ 次元空間の中で増加するので $n$ 回以内に止まり、$\ker N^{2n}=\ker N^n$ である)
  - Example 7.1-3 (次元と直和分解の確認：Example 7.1-2 の $A$ では、$\dim\widetilde{W}(3)=2$ は固有値 $3$ の代数的重複度（特性多項式 $(t-3)^2(t-5)$ における指数）に等しく、$\dim\widetilde{W}(5)=1$ も代数的重複度に等しい。$\mathbb{C}^3=\mathrm{Span}\{\boldsymbol{e}_1,\boldsymbol{e}_2\}\oplus\mathrm{Span}\{\boldsymbol{e}_3\}$ であり、$2+1=3=\dim\mathbb{C}^3$ となって直和分解が確認できる)

- **3. 一般化固有ベクトル**
  - Definition 7.1-2 (一般化固有ベクトル・広義固有ベクトル / Generalized Eigenvector：広義固有空間 $\widetilde{W}(\lambda)$ に属するベクトルを、固有値 $\lambda$ に属する一般化固有ベクトル（広義固有ベクトル）と呼ぶ。特に、自然数 $k \geq 1$ に対して $(A - \lambda I)^k\boldsymbol{v} = \boldsymbol{0}$ を満たし、かつ；$(A - \lambda I)^{k-1}\boldsymbol{v} \neq \boldsymbol{0}$；を満たすとき、$\boldsymbol{v}$ を「ランク $k$ の一般化固有ベクトル」と呼ぶ。（ランク1の一般化固有ベクトルとは、$(A - \lambda I)^1\boldsymbol{v} = \boldsymbol{0}$ を満たす「通常の固有ベクトル」のことである。）)
  - Example 7.1-4 (階数2の一般化固有ベクトル：Example 7.1-2 の $A$ と固有値 $3$ について $\boldsymbol{e}_2=(0,1,0)^T$ をとると、$(A-3I)\boldsymbol{e}_2=(1,0,0)^T=\boldsymbol{e}_1\neq\boldsymbol{0}$、$(A-3I)^2\boldsymbol{e}_2=(A-3I)\boldsymbol{e}_1=\boldsymbol{0}$ である。したがって $\boldsymbol{e}_2$ は階数 $2$ の一般化固有ベクトルであり、$(A-3I)\boldsymbol{e}_2=\boldsymbol{e}_1$ は固有ベクトルである)
  - Remark (鎖（Chain）のような関係：ランク $k$ の一般化固有ベクトル $\boldsymbol{v}_k$ に $(A - \lambda I)$ を順番に掛けていくと、どうなるでしょうか)

### §7.2 ジョルダン細胞と標準形の定義
**内容:** ジョルダン細胞の定義、標準形の存在と一意性

- **1. ジョルダン細胞**
  - Definition 7.2-1 (ジョルダン細胞 / Jordan Block：スカラー $\lambda$ を対角成分に持ち、そのすぐ一つ上（副対角成分）に $1$ が並び、それ以外のすべての成分が $0$ であるような $k \times k$ 正方行列を、$\lambda$ に対するサイズ $k$ のジョルダン細胞（あるいはジョルダンブロック）と呼び、$J_k(\lambda)$ などと表す。 $J_k(\lambda) = \begin{pmatrix} \lambda & 1 & 0 & \dots & 0 \\ 0 & \lambda & 1 & \dots & 0 \\ 0 & 0 & \lambda & \ddots & \vdots \\ \vdots & \vdots & \ddots & \ddots & 1 \\ 0 & 0 & \dots & 0 & \lambda \end{pmatrix} \quad (k \times k \text{ 行列})$ ※ $k=1$ のジョルダン細胞は、単なる1成分の行列 $(\lambda)$ である)
  - Example 7.2-1 (3次のジョルダン細胞：$J_3(2)=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}$ に対し $N=J_3(2)-2I=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$ とおく。$N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}\neq O$、$N^3=O$ である。また $N\boldsymbol{x}=\boldsymbol{0}$ は $x_2=x_3=0$ と同値なので、固有空間は $\mathrm{Span}\{\boldsymbol{e}_1\}$ の1次元である)
  - Remark (一般化固有ベクトルの鎖とジョルダン細胞の関係：なぜ「1つ上に1が並ぶ」のでしょうか。前節で見た、$k$ 本の一般化固有ベクトルからなる鎖 $\{ \boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_k \}$ を思い出してください)

- **2. ジョルダン標準形**
  - Definition 7.2-2 (ジョルダン標準形 / Jordan Normal Form：いくつかのジョルダン細胞 $J_1, J_2, \dots, J_m$ を対角線上にブロックとして並べ、それ以外の成分をすべて $0$ とした次のようなブロック対角行列 $J$ をジョルダン標準形と呼ぶ。 $J = \begin{pmatrix} J_1 & & & \huge{0} \\ & J_2 & & \\ & & \ddots & \\ \huge{0} & & & J_m \end{pmatrix}$ （ここで、各 $J_i$ は必ずしも同じ固有値を持たなくてもよく、サイズもバラバラでよい。）)
  - Example 7.2-2 (ブロック対角行列の読み取り：$J=J_2(3)\oplus J_1(3)\oplus J_1(5)=\begin{pmatrix}3&1&0&0\\0&3&0&0\\0&0&3&0\\0&0&0&5\end{pmatrix}$ の特性多項式は $(t-3)^3(t-5)$ であるから、固有値 $3$ の代数的重複度は $3$、固有値 $5$ の代数的重複度は $1$ である。$J-3I$ の階数は $2$ であるから、固有値 $3$ の幾何的重複度は $4-2=2$ であり、これは固有値 $3$ に属する細胞の個数に一致する)
  - Theorem 7.2-1 (ジョルダン標準形の存在と一意性：複素数を成分とする任意の $n \times n$ 正方行列 $A$ に対して、必ずある正則行列 $P$ が存在して、$P^{-1} A P$ がジョルダン標準形になる。すなわち、あるジョルダン標準形 $J$ を用いて $P^{-1} A P = J$ と変形（相似変換）できる。また、このジョルダン標準形 $J$ の形は、対角線上に並ぶジョルダン細胞の「順番の違い」を除いて完全に一意（Unique）に決まる)
  - Proof (存在を示す。Theorem 7.1-1 により $\mathbb{C}^n=\bigoplus\widetilde{W}(\lambda_i)$ であり、各 $\widetilde{W}(\lambda_i)$ は $A$ で不変である)
  - Example 7.2-3 (同じ重複度でも異なる標準形：固有値 $2$ の代数的重複度が $3$ である3次行列では、細胞のサイズの組が $(3)$、$(2,1)$、$(1,1,1)$ の3通りあり、それぞれ $J_3(2)$、$J_2(2)\oplus J_1(2)$、$2I$ である。固有値 $2$ の幾何的重複度（細胞の個数）はそれぞれ $1,2,3$ であり、$\mathrm{rank}(J-2I)$ は $2,1,0$ と異なる。階数は相似変換で変わらない（Proposition 3.5-1 の議論）ので、これら3つは互いに相似でない)
  - Remark (対角行列はジョルダン標準形の「特別なケース」：ジョルダン標準形において、「使われているすべてのジョルダン細胞のサイズが $1 \times 1$ である」場合を想像してみてください。サイズ1のジョルダン細胞は、ただの「$\lambda$」という1成分だけです)

### §7.3 ジョルダン標準形の計算手順
**内容:** 最小多項式を用いたジョルダン標準形の決定

- **1. 最小多項式**
  - Definition 7.3-1 (最小多項式 / Minimal Polynomial：$n \times n$ 行列 $A$ に対して、多項式 $m(t)$ に $A$ を代入した結果が「零行列（すべての成分が $0$ の行列）」になるとき、すなわち $m(A) = O$ を満たすとき、$m(t)$ を「$A$ の零化多項式」と呼ぶ。そのような零化多項式の中で、次数が最も低く、かつモニック（最高次の係数が $1$）である一意の多項式 $\mu_A(t)$ を、行列 $A$ の最小多項式と呼ぶ)
  - Example 7.3-1 (最小多項式の計算：$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ では $A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}\neq O$ であり、$(A-2I)^2=O$ である。最小多項式は $(t-2)^2$ を割り切り、$t-2$ では $A$ を零にできないので、$\mu_A(t)=(t-2)^2$ となる。一方 $A=2I$ では $A-2I=O$ であるから $\mu_A(t)=t-2$ である)
  - Proposition 7.3-1 (最小多項式の性質：$m(A)=O$ を満たす任意の多項式 $m(t)$ は $\mu_A(t)$ で割り切れる。特に $\mu_A(t)$ は一意に定まる)
  - Proof ($m(t)=q(t)\mu_A(t)+r(t)$（$\deg r<\deg\mu_A$）と割り算する。$r(A)=m(A)-q(A)\mu_A(A)=O$ であるから、$r\neq 0$ ならば $r$ を最高次の係数で割ったモニック多項式が $\mu_A$ より低い次数の零化多項式となり、$\mu_A$ の最小性に反する)
  - Theorem 7.3-1 (ケーリー＝ハミルトンの定理 / Cayley-Hamilton Theorem：任意の正方行列 $A$ は自分自身の特性多項式の零点である。すなわち $\Phi_A(A)=O$ が成り立つ。したがって最小多項式 $\mu_A(t)$ は $\Phi_A(t)$ を割り切る)
  - Proof ($\displaystyle \Phi_A(t)=\prod_{i=1}^k(t-\lambda_i)^{m_i}$ とする)
  - Example 7.3-2 (2次行列での確認：$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ では $\mathrm{tr}\,A=5$、$\det A=4-6=-2$ であるから $\Phi_A(t)=t^2-5t-2$ である。$A^2=\begin{pmatrix}7&10\\15&22\end{pmatrix}$ であり、$A^2-5A-2I=\begin{pmatrix}7-5-2&10-10\\15-15&22-20-2\end{pmatrix}=O$ となり、定理の主張が確認できる)
  - Remark (誤った証明について：$\Phi_A(t)=\det(tI-A)$ の $t$ に $A$ を代入して $\det(AI-A)=\det O=0$ とする「証明」は誤りです)

- **2. 最小多項式によるジョルダン細胞の決定**
  - Proposition 7.3-2 (最小多項式と最大の細胞サイズ：最小多項式における因子 $(t-\lambda)^m$ の指数 $m$ は、固有値 $\lambda$ に対する最大のジョルダン細胞のサイズに等しい)
  - Proof (相似な行列は同じ最小多項式をもつので、$A$ をジョルダン標準形として考えてよい)
  - Remark (最小多項式を用いたジョルダン細胞の決定手順：特性多項式を計算する： $\Phi_A(t) = \det(tI - A) = (t - \lambda_1)^{a_1} (t - \lambda_2)^{a_2} \dots$ を求め、各固有値の「代数的重複度（$a_i$）」を調べます)
  - Example 7.3-3 (サイズの決定：ある行列 $A$ の固有値 $\lambda = 3$ について、以下の結果が得られたとす。代数的重複度が $5$（ジョルダン細胞のサイズの合計が5）；幾何的重複度が $2$（固有ベクトルが2本＝ジョルダン細胞は2個）；合計サイズ5を2個のブロックに分ける方法は、整数の分割を考えると「$4 + 1 = 5$」か「$3 + 2 = 5$」の2パターンしかない（ブロックは「4次と1次」か「3次と2次」のどちらか）。ここで最小多項式を計算して、その因子が $(t - 3)^3$、つまり最大サイズが 3 だと判明したとす。これによって「4次と1次」の可能性が消え、ジョルダン細胞は「3次の細胞が1つと、2次の細胞が1つ（3+2）」であることが完全に特定できるのである)

### §7.4 ジョルダン基底の構成
**内容:** 広義固有ベクトルを用いた基底の構成手順と計算例

- **1. ジョルダン基底**
  - Definition 7.4-1 (ジョルダン基底 / Jordan Basis：行列 $A$ について、空間の基底 $\{ \boldsymbol{p}_1, \boldsymbol{p}_2, \dots, \boldsymbol{p}_n \}$ が、$A$ の各ジョルダン細胞に対応する「一般化固有ベクトルの鎖（Chain）」をちょうど過不足なく集めたものになっているとき、これをジョルダン基底と呼ぶ。すなわち、ある固有値 $\lambda$ のサイズ $k$ のジョルダン細胞に対応する基底の組 $\{ \boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_k \}$ は、次のような鎖の連鎖関係（シフト）を満たさなければならない。 $(A - \lambda I)\boldsymbol{v}_j = \boldsymbol{v}_{j-1} \quad (j = 2, 3, \dots, k)$ $(A - \lambda I)\boldsymbol{v}_1 = \boldsymbol{0}$ このベクトルを左から右へ（$\boldsymbol{v}_1$ から $\boldsymbol{v}_k$ へ）、つまり「真の固有ベクトルから順にランクが高いベクトルへ向けて」行列 $P$ の列として並べることで、正しくジョルダン細胞 $J_k(\lambda)$ が対角線上に得られる)
  - Example 7.4-1 (ジョルダン基底の例：$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ では、$\boldsymbol{v}_2=(0,1)^T$ に対して $(A-2I)\boldsymbol{v}_2=(1,0)^T=\boldsymbol{v}_1$、$(A-2I)\boldsymbol{v}_1=\boldsymbol{0}$ となるので、$\boldsymbol{v}_1,\boldsymbol{v}_2$ はサイズ $2$ の鎖をなし、$\{\boldsymbol{v}_1,\boldsymbol{v}_2\}$ はジョルダン基底である)
  - Proposition 7.4-1 (鎖の線形独立性：階数 $k$ の一般化固有ベクトル $\boldsymbol{v}$ から作る鎖 $\boldsymbol{v},(A-\lambda I)\boldsymbol{v},\dots,(A-\lambda I)^{k-1}\boldsymbol{v}$ は線形独立である)
  - Proof ($N=A-\lambda I$ とし、$\displaystyle \sum_{j=0}^{k-1}c_jN^j\boldsymbol{v}=\boldsymbol{0}$ とする)

- **2. 構成の計算例**
  - Example 7.4-2 (2次行列のジョルダン基底：$A=\begin{pmatrix}1&1\\-1&3\end{pmatrix}$ の特性多項式は $t^2-4t+4=(t-2)^2$ である。$A-2I=\begin{pmatrix}-1&1\\-1&1\end{pmatrix}$ の核は $x=y$ を満たすベクトル全体で1次元であるから、細胞は $J_2(2)$ の1つである。$\boldsymbol{v}_2=(1,0)^T$ とすると $\boldsymbol{v}_1=(A-2I)\boldsymbol{v}_2=(-1,-1)^T$ は固有ベクトルであり、$(A-2I)\boldsymbol{v}_1=\boldsymbol{0}$ を満たす。$P=(\boldsymbol{v}_1,\boldsymbol{v}_2)=\begin{pmatrix}-1&1\\-1&0\end{pmatrix}$ とすると $\det P=1$、$P^{-1}=\begin{pmatrix}0&-1\\1&-1\end{pmatrix}$ であり、$AP=\begin{pmatrix}-2&1\\-2&-1\end{pmatrix}$ は $P\begin{pmatrix}2&1\\0&2\end{pmatrix}$ に等しいので、$P^{-1}AP=J_2(2)$ となる)
  - Example 7.4-3 (一般化固有ベクトルを用いたジョルダン基底の構成：次の行列 $A$ のジョルダン標準形 $J$ と、それを与える変換行列（ジョルダン基底） $P$ を求める。 $A = \begin{pmatrix} 3 & -1 & 1 \\ 2 & 0 & 1 \\ 1 & -1 & 2 \end{pmatrix}$ Step 1: 固有値の確認特性多項式を計算する。 $\Phi_A(t) = \det(tI - A) = (t - 1)(t - 2)^2$ よって、固有値は $\lambda_1 = 1$（代数的重複度 1）と $\lambda_2 = 2$（代数的重複度 2）である。 Step 2: 各固有値の幾何的重複度（固有ベクトル） $\lambda_1 = 1$ について $(A - I)\boldsymbol{v} = \boldsymbol{0}$ を解くと固有ベクトル $\boldsymbol{v}_1 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$ が得られる。 $\lambda_2 = 2$ について代数的重複度が2なので、幾何的重複度が2なら対角化可能、1ならジョルダン標準形になる。 $A - 2I = \begin{pmatrix} 1 & -1 & 1 \\ 2 & -2 & 1 \\ 1 & -1 & 0 \end{pmatrix}$ $(A - 2I)\boldsymbol{v} = \boldsymbol{0}$ を解くと、$x - y + z = 0$ かつ $x - y = 0$（つまり $z = 0, x = y$）となるため、固有ベクトルは $\boldsymbol{p}_2 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$ の1本しか得られない)

- **3. ジョルダン標準形の応用**
  - Example 7.4-4 (べき乗への応用：Example 7.4-2 の $A$ について $J_2(2)^n=\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}$ であるから、$A^n=PJ_2(2)^nP^{-1}$ を計算して $A^n=\begin{pmatrix}2^n-n2^{n-1}&n2^{n-1}\\-n2^{n-1}&2^n+n2^{n-1}\end{pmatrix}$ を得る。$n=2$ では $\begin{pmatrix}0&4\\-4&8\end{pmatrix}$ となり、$A^2=\begin{pmatrix}1&1\\-1&3\end{pmatrix}\begin{pmatrix}1&1\\-1&3\end{pmatrix}=\begin{pmatrix}0&4\\-4&8\end{pmatrix}$ と一致する)
  - Remark (ジョルダン標準形の応用：ジョルダン標準形は、対角化できない行列のべき乗や行列指数関数の計算に使えます。これらは、線形微分方程式系の解の構造を調べるときに現れます（詳しくは微分方程式で扱います）)

---

## Chapter 8: 内積空間
**テーマ:** 内積の公理、ノルム、コーシー＝シュワルツの不等式

### §8.1 内積の公理と例
**内容:** 正値性・対称性（エルミート性）・線形性、標準内積や関数空間の内積

- **1. 内積の定義**
  - Definition 8.1-1 (内積・内積空間 / Inner Product Space：実ベクトル空間 $V$ において、任意の2つのベクトル $\boldsymbol{x}, \boldsymbol{y} \in V$ に対して実数 $\langle \boldsymbol{x}, \boldsymbol{y} \rangle \in \mathbb{R}$ を対応させる関数が、以下の3つの条件（公理）をすべて満たすとき、この関数を $V$ 上の内積と呼ぶ。正値性（Positive Definiteness）：任意の $\boldsymbol{x} \in V$ に対し、$\langle \boldsymbol{x}, \boldsymbol{x} \rangle \geq 0$。また、$\langle \boldsymbol{x}, \boldsymbol{x} \rangle = 0$ となるのは $\boldsymbol{x} = \boldsymbol{0}$ のときに限る。；対称性（Symmetry）：任意の $\boldsymbol{x}, \boldsymbol{y} \in V$ に対し、$\langle \boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{y}, \boldsymbol{x} \rangle$)
  - Example 8.1-1 (標準内積：$\mathbb{R}^n$ の標準内積（ドット積）は $\langle\boldsymbol{x},\boldsymbol{y}\rangle=\sum x_iy_i=\boldsymbol{x}^T\boldsymbol{y}$ である。$\mathbb{R}^3$ で $\boldsymbol{x}=(1,2,3)$、$\boldsymbol{y}=(4,-1,2)$ とすると $\langle\boldsymbol{x},\boldsymbol{y}\rangle=4-2+6=8$ となる。3つの公理は次のように確かめられる。正値性は $\langle\boldsymbol{x},\boldsymbol{x}\rangle=\sum x_i^2\geq 0$ で、等号は全成分が $0$ のときに限る。対称性は $x_iy_i=y_ix_i$ から、双線形性は積と和の分配法則から従う)
  - Example 8.1-2 (重み付き内積：$\mathbb{R}^2$ 上で $\langle\boldsymbol{x},\boldsymbol{y}\rangle=x_1y_1+2x_2y_2$ と定める。成分の積の和であるから対称で、各変数について線形である。$\langle\boldsymbol{x},\boldsymbol{x}\rangle=x_1^2+2x_2^2$ は $\boldsymbol{x}\neq\boldsymbol{0}$ のとき $0$ より大きいので正値性も満たし、これは内積である。たとえば $\langle(1,1),(1,1)\rangle=1+2=3$ であり、標準内積の値 $2$ とは異なる)
  - Example 8.1-3 (関数空間の内積：連続関数の空間 $C[0,1]$ で $\displaystyle \langle f,g\rangle=\int_0^1f(x)g(x)\,dx$ と定める。たとえば $\displaystyle \langle x,x^2\rangle=\int_0^1x^3\,dx=\frac{1}{4}$ である。正値性については、$\displaystyle \langle f,f\rangle=\int_0^1f(x)^2\,dx\geq 0$ であり、連続関数 $f$ について積分が $0$ になるのは $f$ が恒等的に $0$ のときに限る)
  - Example 8.1-4 (行列空間の内積：$M_2(\mathbb{R})$ 上の $\langle A,B\rangle=\mathrm{tr}(A^TB)$（フロベニウス内積）は、$\displaystyle \mathrm{tr}(A^TB)=\sum_{i,j}a_{ij}b_{ij}$ と成分ごとの積の和に一致する。$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$、$B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ では $A^TB=\begin{pmatrix}3&1\\4&2\end{pmatrix}$ の対角和が $5$ で、成分ごとの積の和 $2+3=5$ と一致する。成分を並べたベクトルの標準内積であるから、内積の公理を満たす)
  - Example 8.1-5 (内積でない例：$\mathbb{R}^2$ 上の $\langle\boldsymbol{x},\boldsymbol{y}\rangle=x_1y_1-x_2y_2$ は、$\boldsymbol{x}=(0,1)$ に対して $\langle\boldsymbol{x},\boldsymbol{x}\rangle=-1<0$ となり正値性を満たさないので、内積ではない)

- **2. 複素内積空間**
  - Remark (複素内積空間におけるエルミート対称性と半双線形性：複素ベクトル空間において、内積 $\langle \boldsymbol{x}, \boldsymbol{y} \rangle \in \mathbb{C}$ は以下の公理を満たすものとして定義されます。（上部にバーが付いているものは複素共役を表します)
  - Example 8.1-6 (複素ベクトル空間の標準内積：$\mathbb{C}^2$ の標準内積 $\langle\boldsymbol{x},\boldsymbol{y}\rangle=\sum x_i\overline{y_i}$ で $\boldsymbol{x}=(1,i)$ とすると、$\langle\boldsymbol{x},\boldsymbol{x}\rangle=1\cdot 1+i\cdot\overline{i}=1+i(-i)=2>0$ である。また $i\boldsymbol{x}=(i,-1)$ であるから $\langle\boldsymbol{x},i\boldsymbol{x}\rangle=1\cdot\overline{i}+i\cdot\overline{(-1)}=-i-i=-2i$ となり、これは $\overline{i}\langle\boldsymbol{x},\boldsymbol{x}\rangle=-2i$ に一致する。第2変数についてスカラーが共役になって出ることが確認できる)

### §8.2 ノルムと三角不等式
**内容:** 内積から誘導されるノルム、三角不等式の証明

- **1. ノルムの定義と性質**
  - Definition 8.2-1 (内積から誘導されるノルム / Induced Norm：内積空間 $V$ において、ベクトル $\boldsymbol{x} \in V$ のノルム（長さ、大きさ）を次のように定義し、$\| \boldsymbol{x} \|$ と表記する。 $\| \boldsymbol{x} \| = \sqrt{\langle \boldsymbol{x}, \boldsymbol{x} \rangle}$ 内積の正値性の公理により $\langle \boldsymbol{x}, \boldsymbol{x} \rangle \geq 0$ であるため、平方根の中身は常に非負の実数であり、この定義は矛盾なく意味を持つ。また、次の性質も成り立つ（Proposition 8.2-1 で証明する）。 $\| \boldsymbol{x} \| \geq 0$ かつ（$\| \boldsymbol{x} \| = 0 \iff \boldsymbol{x} = \boldsymbol{0}$）；$\| c\boldsymbol{x} \| = |c| \| \boldsymbol{x} \|$ （スカラー倍の性質）)
  - Example 8.2-1 (ノルムの計算：$\mathbb{R}^2$ の標準内積では $\|(3,4)\|=\sqrt{9+16}=5$ である。$C[0,\pi]$ の内積 $\displaystyle \int_0^\pi fg\,dx$ では、$\displaystyle \|\sin x\|^2=\int_0^\pi\sin^2x\,dx=\int_0^\pi\frac{1-\cos 2x}{2}\,dx=\frac{\pi}{2}$ であるから $\|\sin x\|=\sqrt{\pi/2}$ となる)
  - Remark (単位ベクトルと正規化：ノルムが $1$ であるベクトル（$\| \boldsymbol{x} \| = 1$）を単位ベクトル（Unit Vector）と呼びます)
  - Example 8.2-2 (正規化の計算：$\boldsymbol{v}=(1,2,2)$ は $\|\boldsymbol{v}\|=\sqrt{1+4+4}=3$ であるから、$\boldsymbol{v}/3=(1/3,2/3,2/3)$ が単位ベクトルである。実際 $\frac{1}{9}+\frac{4}{9}+\frac{4}{9}=1$ となる)
  - Proposition 8.2-1 (ノルムの基本性質：内積空間のノルムは次を満たす。$\|c\boldsymbol{x}\|=|c|\|\boldsymbol{x}\|$、$\|\boldsymbol{x}\|=0\iff\boldsymbol{x}=\boldsymbol{0}$、および中線定理（平行四辺形の法則）$\|\boldsymbol{x}+\boldsymbol{y}\|^2+\|\boldsymbol{x}-\boldsymbol{y}\|^2=2\|\boldsymbol{x}\|^2+2\|\boldsymbol{y}\|^2$)
  - Proof ($\|c\boldsymbol{x}\|^2=\langle c\boldsymbol{x},c\boldsymbol{x}\rangle=c\overline{c}\langle\boldsymbol{x},\boldsymbol{x}\rangle=|c|^2\|\boldsymbol{x}\|^2$ であるから、平方根をとって第1式を得る（実内積では $\overline{c}=c$）)
  - Example 8.2-3 (内積から誘導されないノルム：$\mathbb{R}^2$ のノルム $\|\boldsymbol{x}\|_1=|x_1|+|x_2|$ について $\boldsymbol{x}=(1,0)$、$\boldsymbol{y}=(0,1)$ とすると、$\|\boldsymbol{x}+\boldsymbol{y}\|_1^2+\|\boldsymbol{x}-\boldsymbol{y}\|_1^2=2^2+2^2=8$ であり、$2\|\boldsymbol{x}\|_1^2+2\|\boldsymbol{y}\|_1^2=2+2=4$ である。中線定理が成り立たないので、$\|\cdot\|_1$ はどの内積からも誘導されない)

- **2. 三角不等式**
  - Theorem 8.2-1 (三角不等式 / Triangle Inequality：内積空間 $V$ の任意のベクトル $\boldsymbol{x}, \boldsymbol{y} \in V$ に対して、必ず以下の不等式が成り立つ。 $\| \boldsymbol{x} + \boldsymbol{y} \| \leq \| \boldsymbol{x} \| + \| \boldsymbol{y} \|$ （等号が成立するのは、一方が他方の非負のスカラー倍である場合、すなわち方向が等しい場合に限る。）)
  - Proof (両辺ともに非負（$\geq 0$）であるため、両辺を2乗したものが成り立つことを示せばよい。左辺の2乗を内積の性質を用いて展開する)
  - Example 8.2-4 (三角不等式の確認：$\boldsymbol{x}=(3,4)$、$\boldsymbol{y}=(1,0)$ では $\|\boldsymbol{x}+\boldsymbol{y}\|=\|(4,4)\|=4\sqrt{2}\approx 5.66$ であり、$\|\boldsymbol{x}\|+\|\boldsymbol{y}\|=5+1=6$ であるから不等式が成り立つ。平行なベクトル $(3,4)$ と $(6,8)$ では $\|(9,12)\|=15=5+10$ となり、等号が成立する)

### §8.3 コーシー＝シュワルツの不等式
**内容:** 不等式の証明と等号成立条件、なす角の定義

- **1. コーシー＝シュワルツの不等式**
  - Theorem 8.3-1 (コーシー＝シュワルツの不等式 / Cauchy-Schwarz Inequality：内積空間 $V$ の任意のベクトル $\boldsymbol{x}, \boldsymbol{y} \in V$ に対して、必ず以下の不等式が成り立つ。 $|\langle \boldsymbol{x}, \boldsymbol{y} \rangle| \leq \| \boldsymbol{x} \| \| \boldsymbol{y} \|$ （等号が成立するための必要十分条件は、$\boldsymbol{x}$ と $\boldsymbol{y}$ が線形従属であること。すなわち、一方が他方のスカラー倍で表される場合のみ等号が成立する。）)
  - Proof ($\boldsymbol{y}=\boldsymbol{0}$ のときは両辺とも $0$ で等号が成り立ち、$\boldsymbol{x},\boldsymbol{y}$ は線形従属である)
  - Example 8.3-1 (不等式の確認：$\boldsymbol{x}=(1,2,3)$、$\boldsymbol{y}=(2,0,1)$ では $\langle\boldsymbol{x},\boldsymbol{y}\rangle=2+0+3=5$、$\|\boldsymbol{x}\|^2=14$、$\|\boldsymbol{y}\|^2=5$ であるから、$\langle\boldsymbol{x},\boldsymbol{y}\rangle^2=25\leq 14\cdot 5=70$ が成り立つ)
  - Example 8.3-2 (等号の成立：$\boldsymbol{x}=(1,2)$、$\boldsymbol{y}=(2,4)=2\boldsymbol{x}$ では $\langle\boldsymbol{x},\boldsymbol{y}\rangle=2+8=10$ で $\langle\boldsymbol{x},\boldsymbol{y}\rangle^2=100$ であり、$\|\boldsymbol{x}\|^2\|\boldsymbol{y}\|^2=5\cdot 20=100$ と一致する。線形従属なので等号が成立する)
  - Example 8.3-3 (関数空間での確認：$C[0,1]$ の内積で $f=1$、$g=x$ とすると、$\displaystyle \langle f,g\rangle=\int_0^1x\,dx=\frac{1}{2}$、$\displaystyle \|f\|^2=\int_0^11\,dx=1$、$\displaystyle \|g\|^2=\int_0^1x^2\,dx=\frac{1}{3}$ である。$\langle f,g\rangle^2=\frac{1}{4}\leq 1\cdot\frac{1}{3}$ が成り立つ)

- **2. なす角**
  - Definition 8.3-1 (ベクトルのなす角 / Angle Between Vectors：実内積空間 $V$ における、2つの非零ベクトル $\boldsymbol{x}, \boldsymbol{y} \in V$ （$\| \boldsymbol{x} \| \neq 0$ かつ $\| \boldsymbol{y} \| \neq 0$）を考える。コーシー＝シュワルツの不等式 $|\langle \boldsymbol{x}, \boldsymbol{y} \rangle| \leq \| \boldsymbol{x} \| \| \boldsymbol{y} \|$ を両辺が正であるため $\| \boldsymbol{x} \| \| \boldsymbol{y} \|$ で割ると、 $\left| \frac{\langle \boldsymbol{x}, \boldsymbol{y} \rangle}{\| \boldsymbol{x} \| \| \boldsymbol{y} \|} \right| \leq 1$ すなわち、 $-1 \leq \frac{\langle \boldsymbol{x}, \boldsymbol{y} \rangle}{\| \boldsymbol{x} \| \| \boldsymbol{y} \|} \leq 1$ が保証される。コサイン関数 $\cos\theta$ の値域は $[-1, 1]$ であり、$0 \leq \theta \leq \pi$ の範囲において $\cos$ の値は1対1に対応する。したがって、 $\cos\theta = \frac{\langle \boldsymbol{x}, \boldsymbol{y} \rangle}{\| \boldsymbol{x} \| \| \boldsymbol{y} \|}$ を満たす一意の角度 $\theta$ （$0 \leq \theta \leq \pi$）を定義することができる。この $\theta$ をベクトル $\boldsymbol{x}$ と $\boldsymbol{y}$ のなす角と呼ぶ)
  - Example 8.3-4 (なす角の計算：$\boldsymbol{x}=(1,0,1)$ と $\boldsymbol{y}=(0,1,1)$ では $\langle\boldsymbol{x},\boldsymbol{y}\rangle=1$、$\|\boldsymbol{x}\|=\|\boldsymbol{y}\|=\sqrt{2}$ であるから $\cos\theta=\frac{1}{2}$ となり、$\theta=\frac{\pi}{3}$ である)
  - Remark (関数同士の「角度」？：この定義を用いると、Example 8.1-3 の定積分で定義された関数の内積においても、「2つの関数のなす角」を計算できます。「サインカーブと二次関数のなす角は何度か？」という一見奇妙な問いにも、内積を通して明確な数学的答えを出せます)

### §8.4 直交性と直交補空間
**内容:** 直交の定義、直交補空間、直交分解と射影定理

- **1. 直交の定義**
  - Definition 8.4-1 (直交 / Orthogonality：内積空間 $V$ における2つのベクトル $\boldsymbol{x}, \boldsymbol{y} \in V$ に対して、 $\langle \boldsymbol{x}, \boldsymbol{y} \rangle = 0$ が成り立つとき、$\boldsymbol{x}$ と $\boldsymbol{y}$ は直交しているといい、$\boldsymbol{x} \perp \boldsymbol{y}$ と表記する。※定義上、零ベクトル $\boldsymbol{0}$ はいかなるベクトルとも内積が $0$ になるため「すべてのベクトルと直交している」と見なす。これは幾何学的な直感からは少し外れるが、代数的には非常に都合の良い性質である)
  - Example 8.4-1 (直交するベクトル：$\mathbb{R}^3$ で $\langle(1,2,-1),(3,-1,1)\rangle=3-2-1=0$ であるから、$(1,2,-1)\perp(3,-1,1)$ である)
  - Proposition 8.4-1 (ピタゴラスの定理：$\boldsymbol{x}\perp\boldsymbol{y}$ ならば $\|\boldsymbol{x}+\boldsymbol{y}\|^2=\|\boldsymbol{x}\|^2+\|\boldsymbol{y}\|^2$ が成り立つ)
  - Proof ($\|\boldsymbol{x}+\boldsymbol{y}\|^2=\|\boldsymbol{x}\|^2+2\langle\boldsymbol{x},\boldsymbol{y}\rangle+\|\boldsymbol{y}\|^2$ と展開できる)
  - Example 8.4-2 (ピタゴラスの確認：$\boldsymbol{x}=(3,0)$、$\boldsymbol{y}=(0,4)$ は直交し、$\|\boldsymbol{x}+\boldsymbol{y}\|^2=\|(3,4)\|^2=25=9+16=\|\boldsymbol{x}\|^2+\|\boldsymbol{y}\|^2$ となる)

- **2. 直交補空間**
  - Definition 8.4-2 (直交補空間 / Orthogonal Complement：内積空間 $V$ のある部分空間 $W$ に対して、「$W$ に含まれるすべてのベクトルと直交する」ようなベクトル全体からなる集合を、$W$ の直交補空間と呼び、$W^\perp$ （ダブリュー・パープ）と表記する。 $W^\perp = \{ \boldsymbol{x} \in V \mid \text{すべての } \boldsymbol{y} \in W \text{ に対して } \langle \boldsymbol{x}, \boldsymbol{y} \rangle = 0 \}$)
  - Example 8.4-3 (直交補空間の計算：$\mathbb{R}^3$ の $W=\mathrm{Span}\{(1,1,1)\}$ では、$(x,y,z)\in W^\perp$ であることは $\langle(x,y,z),(1,1,1)\rangle=x+y+z=0$ と同値である。したがって $W^\perp$ は平面 $x+y+z=0$ であり、$\dim W+\dim W^\perp=1+2=3=\dim\mathbb{R}^3$ となる)
  - Proposition 8.4-2 (直交補空間は部分空間：$V$ が内積空間、$W$ がその部分空間であるとき、直交補空間 $W^\perp$ もまた $V$ の部分空間となる)
  - Proof (部分空間となる条件（零ベクトルを含むこと、和・スカラー倍について閉じていること）を確認する)

- **3. 射影定理（直交分解定理）**
  - Theorem 8.4-1 (直交分解定理・射影定理：有限次元の内積空間 $V$ と、その任意の部分空間 $W$ を考える。このとき、空間全体 $V$ は $W$ とその直交補空間 $W^\perp$ の直和として完全に分解される。 $V = W \oplus W^\perp$ すなわち、$V$ に属するすべてのベクトル $\boldsymbol{v}$ は、 $\boldsymbol{v} = \boldsymbol{w} + \boldsymbol{w}^\perp \quad (\boldsymbol{w} \in W, \, \boldsymbol{w}^\perp \in W^\perp)$ という形にただ一通りに分解（直交分解）することができる。さらに、次元定理として次式が成り立つ。 $\dim V = \dim W + \dim W^\perp$)
  - Proof (直和であることを示すためには、「和空間が $V$ に一致すること（$V = W + W^\perp$）」と、「共通部分が零ベクトルのみであること（$W \cap W^\perp = \{ \boldsymbol{0} \}$）」の二点を示す必要がある)
  - Example 8.4-4 (直交分解の計算：$\boldsymbol{v}=(1,2,3)$ を $W=\mathrm{Span}\{(1,1,1)\}$ に関して分解する。正規直交基底 $\boldsymbol{u}=(1,1,1)/\sqrt{3}$ により $\langle\boldsymbol{v},\boldsymbol{u}\rangle=6/\sqrt{3}$ であるから、$W$ 成分は $\langle\boldsymbol{v},\boldsymbol{u}\rangle\boldsymbol{u}=\frac{6}{3}(1,1,1)=(2,2,2)$ である。残りの成分は $\boldsymbol{v}-(2,2,2)=(-1,0,1)$ で、$-1+0+1=0$ より $x+y+z=0$ を満たし $W^\perp$ に属する)
  - Remark (直交の考え方の広がり：内積が定義されていれば、数ベクトルに限らず関数のような抽象的なベクトルについても直交性を考えられます)

### §8.5 射影作用素の理論
**内容:** 直交射影の代数的特徴づけ、射影と部分空間の対応

- **1. 直交射影の定義と公式**
  - Definition 8.5-1 (直交射影作用素 / Orthogonal Projection Operator：内積空間 $V$ とその部分空間 $W$ を考える。射影定理により、任意の $\boldsymbol{v} \in V$ は $\boldsymbol{v} = \boldsymbol{w} + \boldsymbol{w}^\perp$ （ただし $\boldsymbol{w} \in W, \boldsymbol{w}^\perp \in W^\perp$）と一意に直交分解できる。このとき、ベクトル $\boldsymbol{v}$ に対して、その $W$ 成分 $\boldsymbol{w}$ を対応させる線形変換 $P: V \to V$ を、$W$ の上への直交射影（作用素）と呼ぶ。 $P(\boldsymbol{v}) = \boldsymbol{w}$ （このとき、$P$ の像は $\mathrm{Im}(P) = W$ であり、核は $\ker(P) = W^\perp$ となる。）)
  - Example 8.5-1 (直線への射影：$\mathbb{R}^2$ の直線 $W=\mathrm{Span}\{(1,1)\}$ への射影は $P=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$ で表される。$P(3,1)^T=\frac{1}{2}(4,4)^T=(2,2)^T$ であり、残りの成分 $(3,1)-(2,2)=(1,-1)$ は $W$ と直交する)
  - Proposition 8.5-1 (正規直交基底による射影の公式：$W$ の正規直交基底を $\boldsymbol{u}_1,\dots,\boldsymbol{u}_k$ とすると、$\displaystyle P_W\boldsymbol{v}=\sum_{i=1}^k\langle\boldsymbol{v},\boldsymbol{u}_i\rangle\boldsymbol{u}_i$ である)
  - Proof ($\boldsymbol{w}=\sum\langle\boldsymbol{v},\boldsymbol{u}_i\rangle\boldsymbol{u}_i\in W$ とおく)
  - Example 8.5-2 (正規直交基底による射影：$\boldsymbol{u}=(1,2,2)/3$ は単位ベクトルである。これが張る直線への射影は、$P_W(3,0,0)=\langle(3,0,0),\boldsymbol{u}\rangle\boldsymbol{u}=1\cdot\boldsymbol{u}=(1/3,2/3,2/3)$ である)

- **2. 射影作用素の代数的特徴づけ**
  - Theorem 8.5-1 (射影作用素の特徴づけ：内積空間 $V$ 上の線形変換 $P$ が「何らかの部分空間への直交射影作用素」であるための必要十分条件は、$P$ が以下の2つの条件を両方とも満たすことである。べき等性（Idempotence）： $P^2 = P$ （2回射影しても、1回射影した結果から変わらない）；自己随伴性（Self-adjointness）：任意の $\boldsymbol{x}, \boldsymbol{y} \in V$ に対して、$\langle P\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, P\boldsymbol{y} \rangle$ （行列表現を用いた場合、エルミート行列 $P^* = P$ または実対称行列 $P^T = P$ となること）)
  - Proof (まず必要性（直交射影ならばこの2条件を満たすこと）を示す。 1. べき等性 ($P^2 = P$) の証明直交射影 $P$ によって抽出される成分は、部分空間 $W$ 上のベクトル $\boldsymbol{w}$ である)
  - Example 8.5-3 (射影行列の確認：Example 8.5-1 の $P=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$ は、$P^2=\frac{1}{4}\begin{pmatrix}2&2\\2&2\end{pmatrix}=P$ を満たし、$P^T=P$ でもある。Theorem 8.5-1 の2条件を満たす)
  - Example 8.5-4 (斜交射影：$Q=\begin{pmatrix}1&1\\0&0\end{pmatrix}$ は $Q^2=\begin{pmatrix}1&1\\0&0\end{pmatrix}=Q$ を満たすが、$Q^T=\begin{pmatrix}1&0\\1&0\end{pmatrix}\neq Q$ である。べき等だが自己随伴でないので、$Q$ は直交射影ではなく、$\mathrm{Im}\,Q=\mathrm{Span}\{\boldsymbol{e}_1\}$ への斜めの射影である)
  - Proposition 8.5-2 (補射影：$P$ が $W$ への直交射影のとき、$I-P$ は $W^\perp$ への直交射影である)
  - Proof ($(I-P)^2=I-2P+P^2=I-P$ であり、$(I-P)^*=I-P^*=I-P$ であるから、$I-P$ はべき等かつ自己随伴である。$W=\mathrm{Im}\,P$ とおく)
  - Example 8.5-5 (補射影の計算：Example 8.5-1 の $P$ に対し $I-P=\frac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ である。$(1,-1)^T$ に作用させると $(1,-1)^T$ のまま、$(1,1)^T$ に作用させると $\boldsymbol{0}$ となり、直線 $\mathrm{Span}\{(1,-1)\}$ への射影であることが確認できる)
  - Remark (射影の幾何学的イメージ：直交射影は、ベクトルに真上から光を当てたときに部分空間の上にできる「影」を取り出す操作と見なせます)

---

## Chapter 9: 正規直交基底
**テーマ:** グラム＝シュミットの直交化法、QR分解

### §9.1 正規直交系と正規直交基底
**内容:** 正規直交基底の性質、フーリエ係数による表示

- **1. 正規直交系と正規直交基底**
  - Definition 9.1-1 (正規直交系 / Orthonormal System・正規直交基底 / Orthonormal Basis：内積空間 $V$ 内のベクトルの集合 $S = \{ \boldsymbol{u}_1, \boldsymbol{u}_2, \dots, \boldsymbol{u}_k \}$ が以下の2つの条件を満たすとき、$S$ を正規直交系（Orthonormal System: ONS）と呼ぶ。正規性（Normality）：すべてのベクトルが単位ベクトルである。（$\| \boldsymbol{u}_i \| = 1$）；直交性（Orthogonality）：異なるベクトル同士は互いに直交する。（$\langle \boldsymbol{u}_i, \boldsymbol{u}_j \rangle = 0 \quad (i \neq j)$）；これを「クロネッカーのデルタ $\delta_{ij}$」を用いて一つの式でシンプルに表すことができる。 $\langle \boldsymbol{u}_i, \boldsymbol{u}_j \rangle = \delta_{ij} = \begin{cases} 1 & (i = j) \\ 0 & (i \neq j) \end{cases}$ さらに、正規直交系 $S$ が空間 $V$ 全体の基底となっている（$V$ を張る）とき、$S$ を $V$ の正規直交基底（Orthonormal Basis: ONB）と呼ぶ)
  - Example 9.1-1 (回転した正規直交基底：$\mathbb{R}^2$ の $\boldsymbol{u}_1=(\sqrt{3}/2,\,1/2)$、$\boldsymbol{u}_2=(-1/2,\,\sqrt{3}/2)$ は、$\|\boldsymbol{u}_1\|^2=\frac{3}{4}+\frac{1}{4}=1$、$\|\boldsymbol{u}_2\|^2=\frac{1}{4}+\frac{3}{4}=1$ であり、$\langle\boldsymbol{u}_1,\boldsymbol{u}_2\rangle=-\frac{\sqrt{3}}{4}+\frac{\sqrt{3}}{4}=0$ を満たす。標準基底を $30^\circ$ 回転した正規直交基底である)
  - Example 9.1-2 (関数空間の正規直交系：$C[-\pi,\pi]$ の内積 $\displaystyle \int_{-\pi}^{\pi}fg\,dx$ について、$\displaystyle \|\sin x\|^2=\int_{-\pi}^{\pi}\sin^2x\,dx=\pi$、$\|\cos x\|^2=\pi$、$\displaystyle \langle\sin x,\cos x\rangle=\int_{-\pi}^{\pi}\sin x\cos x\,dx=0$ である。したがって $\{\sin x/\sqrt{\pi},\,\cos x/\sqrt{\pi}\}$ は正規直交系である)
  - Example 9.1-3 (直交だが正規でない例：$\mathbb{R}^2$ の $(1,1)$ と $(1,-1)$ は内積が $1-1=0$ で直交するが、ノルムは $\sqrt{2}$ であり正規ではない。それぞれを $\sqrt{2}$ で割ると正規直交基底 $\{(1,1)/\sqrt{2},\,(1,-1)/\sqrt{2}\}$ が得られる)

- **2. 正規直交基底の性質**
  - Proposition 9.1-1 (正規直交系は常に線形独立：内積空間 $V$ における任意の正規直交系 $\{ \boldsymbol{u}_1, \dots, \boldsymbol{u}_k \}$ は、必ず線形独立（一次独立）である)
  - Proof (線形独立の定義に従い、零ベクトルを作るスカラーの線形結合を考える。 $c_1\boldsymbol{u}_1 + c_2\boldsymbol{u}_2 + \dots + c_k\boldsymbol{u}_k = \boldsymbol{0}$ この両辺に対して、ある特定のベクトル $\boldsymbol{u}_i$ との内積をとる)
  - Proposition 9.1-2 (フーリエ係数による座標表示：有限次元内積空間 $V$ の正規直交基底 $\{ \boldsymbol{u}_1, \dots, \boldsymbol{u}_n \}$ が与えられたとする。このとき、任意のベクトル $\boldsymbol{v} \in V$ は、この基底の線形結合として次のように一意に展開できる。 $\boldsymbol{v} = \sum_{i=1}^n \langle \boldsymbol{v}, \boldsymbol{u}_i \rangle \boldsymbol{u}_i$ 各基底に対する係数 $c_i = \langle \boldsymbol{v}, \boldsymbol{u}_i \rangle$ を、基底 $\{ \boldsymbol{u}_i \}$ に対する $\boldsymbol{v}$ のフーリエ係数（Fourier Coefficient）と呼び、この展開を一般化されたフーリエ展開と解釈することができる)
  - Proof ($\{ \boldsymbol{u}_1, \dots, \boldsymbol{u}_n \}$ は基底であるため、任意の $\boldsymbol{v}$ は何らかのスカラー $c_1, \dots, c_n$ を用いて一意に線形結合で表すことができる)
  - Example 9.1-4 (座標の計算：$\boldsymbol{u}_1=(1,1)/\sqrt{2}$、$\boldsymbol{u}_2=(1,-1)/\sqrt{2}$ に関する $\boldsymbol{v}=(3,1)$ の座標は、$\langle\boldsymbol{v},\boldsymbol{u}_1\rangle=\frac{4}{\sqrt{2}}=2\sqrt{2}$、$\langle\boldsymbol{v},\boldsymbol{u}_2\rangle=\frac{2}{\sqrt{2}}=\sqrt{2}$ である。確認として $2\sqrt{2}\,\boldsymbol{u}_1+\sqrt{2}\,\boldsymbol{u}_2=(2,2)+(1,-1)=(3,1)=\boldsymbol{v}$ となる)
  - Proposition 9.1-3 (パーセヴァルの等式：正規直交基底 $\{\boldsymbol{u}_i\}$ に対し、 $\|\boldsymbol{v}\|^2=\sum_i|\langle\boldsymbol{v},\boldsymbol{u}_i\rangle|^2$ が成り立つ)
  - Proof (Proposition 9.1-2 より $\boldsymbol{v}=\sum c_i\boldsymbol{u}_i$（$c_i=\langle\boldsymbol{v},\boldsymbol{u}_i\rangle$）である)
  - Example 9.1-5 (パーセヴァルの確認：Example 9.1-4 では $\|\boldsymbol{v}\|^2=9+1=10$ であり、$(2\sqrt{2})^2+(\sqrt{2})^2=8+2=10$ と一致する)
  - Remark (直交射影との関係：この公式における各項 $\langle \boldsymbol{v}, \boldsymbol{u}_i \rangle \boldsymbol{u}_i$ は、まさに前章の§8.5 で学んだ「1次元部分空間（$\boldsymbol{u}_i$ が張る直線）の上への直交射影」そのものです)

### §9.2 グラム＝シュミット直交化のアルゴリズム
**内容:** 正規直交系を構成するアルゴリズムの導出

- **1. グラム＝シュミットの直交化定理**
  - Theorem 9.2-1 (グラム＝シュミットの直交化定理：内積空間 $V$ における任意の線形独立なベクトルの組 $\{ \boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_k \}$ に対して、これと同じ部分空間を張る正規直交系 $\{ \boldsymbol{u}_1, \boldsymbol{u}_2, \dots, \boldsymbol{u}_k \}$ を必ず構成することができる。すなわち、すべての $i$ について $\mathrm{Span}(\boldsymbol{v}_1, \dots, \boldsymbol{v}_i) = \mathrm{Span}(\boldsymbol{u}_1, \dots, \boldsymbol{u}_i)$ を満たすようにできる。（特に、全体を張る基底からスタートすれば、必ず正規直交基底が作れる。）)
  - Proof (数学的帰納法を用いて、$\boldsymbol{u}_1$ から順番に具体的に構成していく（構成的証明）。同時に、これがアルゴリズムの導出にもなっている。 Step 1: $\boldsymbol{u}_1$ の構成最初のベクトル $\boldsymbol{v}_1$ は、まだ誰とも直交を気にする必要がない)
  - Example 9.2-1 (2本のベクトルの直交化：$\boldsymbol{v}_1=(1,1)$、$\boldsymbol{v}_2=(1,0)$ から出発する。$\boldsymbol{u}_1=(1,1)/\sqrt{2}$ であり、$\langle\boldsymbol{v}_2,\boldsymbol{u}_1\rangle=1/\sqrt{2}$ であるから $\boldsymbol{w}_2=(1,0)-\frac{1}{\sqrt{2}}\cdot\frac{(1,1)}{\sqrt{2}}=(1,0)-(\tfrac12,\tfrac12)=(\tfrac12,-\tfrac12)$ となる。$\|\boldsymbol{w}_2\|=1/\sqrt{2}$ より $\boldsymbol{u}_2=(1,-1)/\sqrt{2}$ を得る)

- **2. アルゴリズムの意味と注意**
  - Remark (引き算の順序（直感的なイメージ：グラム＝シュミット法は、「彫刻」に似ています)
  - Example 9.2-2 (線形従属な入力：$\boldsymbol{v}_1=(1,0)$、$\boldsymbol{v}_2=(0,1)$、$\boldsymbol{v}_3=(1,1)$ に適用すると、$\boldsymbol{u}_1=(1,0)$、$\boldsymbol{u}_2=(0,1)$ であり、$\boldsymbol{w}_3=(1,1)-(1,0)-(0,1)=\boldsymbol{0}$ となる。線形従属な入力では、従属になった段階で $\boldsymbol{w}_m=\boldsymbol{0}$ となり、正規化できないことで検出される)

### §9.3 グラム＝シュミット法の計算例
**内容:** 具体例による正規直交基底の構成

- **1. 数ベクトル空間と多項式空間での計算**
  - Example 9.3-1 (3次元数ベクトル空間における正規直交基底の構成：$\mathbb{R}^3$ における次の3つの線形独立なベクトル $\boldsymbol{v}_1, \boldsymbol{v}_2, \boldsymbol{v}_3$ から出発し、グラム＝シュミット法を用いて正規直交基底 $\{ \boldsymbol{u}_1, \boldsymbol{u}_2, \boldsymbol{u}_3 \}$ を構成する。 $\boldsymbol{v}_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}, \quad \boldsymbol{v}_2 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}, \quad \boldsymbol{v}_3 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$ Step 1: $\boldsymbol{u}_1$ の決定最初のベクトル $\boldsymbol{v}_1$ を単に正規化（長さを1に）する。 $\boldsymbol{v}_1$ のノルムは $\| \boldsymbol{v}_1 \| = \sqrt{1^2 + 1^2 + 0^2} = \sqrt{2}$ である。 $\boldsymbol{u}_1 = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$ Step 2: $\boldsymbol{u}_2$ の決定まず $\boldsymbol{v}_2$ から、$\boldsymbol{u}_1$ 方向の直交射影成分を引き算し、直交する成分 $\boldsymbol{w}_2$ を作る)
  - Example 9.3-2 (多項式空間の直交化：$\mathbb{R}[x]_{\leq 2}$ に内積 $\displaystyle \langle f,g\rangle=\int_{-1}^1fg\,dx$ を入れ、$1,x,x^2$ を直交化する。$\|1\|^2=2$ より $\boldsymbol{u}_1=1/\sqrt{2}$ である。$\displaystyle \langle x,\boldsymbol{u}_1\rangle=\int_{-1}^1\frac{x}{\sqrt{2}}\,dx=0$ であるから $\boldsymbol{w}_2=x$ で、$\|x\|^2=\frac{2}{3}$ より $\boldsymbol{u}_2=\sqrt{3/2}\,x$ である。$\displaystyle \langle x^2,\boldsymbol{u}_1\rangle\boldsymbol{u}_1=\frac{1}{2}\int_{-1}^1x^2\,dx=\frac{1}{3}$、$\langle x^2,\boldsymbol{u}_2\rangle=0$ より $\boldsymbol{w}_3=x^2-\frac{1}{3}$ であり、$\displaystyle \|\boldsymbol{w}_3\|^2=\int_{-1}^1\left(x^2-\frac{1}{3}\right)^2dx=\frac{2}{5}-\frac{4}{9}+\frac{2}{9}=\frac{8}{45}$ であるから $\boldsymbol{u}_3=\sqrt{45/8}\,\left(x^2-\frac{1}{3}\right)$ となる。これはルジャンドル多項式を正規化したものである)

- **2. 正規直交基底の存在と部分空間**
  - Corollary 9.3-1 (正規直交基底の存在：有限次元内積空間は正規直交基底をもち、任意の正規直交系は正規直交基底に拡張できる)
  - Proof (任意の基底にグラム＝シュミットの直交化定理（Theorem 9.2-1）を適用すれば正規直交基底が得られる)
  - Example 9.3-3 (平面の正規直交基底：$\mathbb{R}^3$ の平面 $x+y+z=0$ の基底 $\boldsymbol{v}_1=(1,-1,0)$、$\boldsymbol{v}_2=(0,1,-1)$ を直交化する。$\boldsymbol{u}_1=(1,-1,0)/\sqrt{2}$ であり、$\langle\boldsymbol{v}_2,\boldsymbol{u}_1\rangle=-1/\sqrt{2}$ より $\boldsymbol{w}_2=(0,1,-1)+\frac{1}{2}(1,-1,0)=(\tfrac12,\tfrac12,-1)$ となる。$\|\boldsymbol{w}_2\|^2=\frac{3}{2}$ であるから $\boldsymbol{u}_2=(1,1,-2)/\sqrt{6}$ を得る。$\boldsymbol{u}_1,\boldsymbol{u}_2$ はいずれも $x+y+z=0$ を満たす)
  - Remark (計算のテクニック：途中のステップで頻繁に「ルート」の付いた分数を扱うことになりますが、グラム＝シュミット法では「各ステップで作った $\boldsymbol{u}_i$ を平方根のまま持ち回る」よりも、次のように計算する方がミスを減らせる場合があります)

### §9.4 QR分解
**内容:** 直交化プロセスからのQR分解の導出、最小二乗法への応用

- **1. QR分解の存在と一意性**
  - Theorem 9.4-1 (QR分解の存在 / QR Decomposition：任意の列フルランクな（各列ベクトルが線形独立である） $m \times n$ 実行列 $A$ は、次のような2つの行列の積に分解することができる。 $A = Q R$ ここで、各行列は以下の性質を持つ。 $Q$ （直交行列部分）：サイズ $m \times n$ の行列であり、その列ベクトルは互いに正規直交する。（$Q^T Q = I_n$ を満たす）； $R$ （上三角行列部分）：サイズ $n \times n$ の正則な上三角行列（Upper Triangular Matrix）であり、対角成分はすべて正の実数となる。；※列が線形独立であれば、正方行列でなくても（縦長の行列であっても）QR分解は可能である。（これを「縮小QR分解（Thin QR Decomposition）」と呼ぶ。）)
  - Proof (行列 $A$ の各列ベクトルを $A = (\boldsymbol{a}_1, \boldsymbol{a}_2, \dots, \boldsymbol{a}_n)$ とする)
  - Example 9.4-1 (QR分解の計算：$A=\begin{pmatrix}1&1\\1&0\\0&1\end{pmatrix}$ の列 $\boldsymbol{a}_1=(1,1,0)$、$\boldsymbol{a}_2=(1,0,1)$ を直交化する。$r_{11}=\|\boldsymbol{a}_1\|=\sqrt{2}$、$\boldsymbol{q}_1=(1,1,0)/\sqrt{2}$ である。$r_{12}=\langle\boldsymbol{a}_2,\boldsymbol{q}_1\rangle=1/\sqrt{2}$ より $\boldsymbol{a}_2-r_{12}\boldsymbol{q}_1=(1,0,1)-(\tfrac12,\tfrac12,0)=(\tfrac12,-\tfrac12,1)$ で、そのノルムは $r_{22}=\sqrt{6}/2$ であるから $\boldsymbol{q}_2=(1,-1,2)/\sqrt{6}$ となる。よって $R=\begin{pmatrix}\sqrt{2}&1/\sqrt{2}\\0&\sqrt{6}/2\end{pmatrix}$ である。確認として $QR$ の第2列は $\frac{1}{\sqrt{2}}\boldsymbol{q}_1+\frac{\sqrt{6}}{2}\boldsymbol{q}_2=(\tfrac12,\tfrac12,0)+(\tfrac12,-\tfrac12,1)=(1,0,1)=\boldsymbol{a}_2$ となり、$A$ に一致する)
  - Proposition 9.4-1 (QR分解の一意性：列フルランクの $A$ について、$R$ の対角成分を正とするとき、$A=QR$ は一意である)
  - Proof ($A=Q_1R_1=Q_2R_2$（どちらも対角成分が正）とする。$Q_1,Q_2$ の列はともに $A$ の列空間の正規直交基底であるから $Q_1Q_1^T$ は列空間への射影で $Q_1Q_1^TQ_2=Q_2$ となる)

- **2. 最小二乗法への応用**
  - Proposition 9.4-2 (QR分解を用いた最小二乗解の計算：$m > n$ を満たす過剰な連立一次方程式 $A\boldsymbol{x} \approx \boldsymbol{b}$ の最小二乗解（誤差の二乗ノルム $\| \boldsymbol{b} - A\boldsymbol{x} \|^2$ を最小にする $\boldsymbol{x}$）は、正規方程式 $A^T A \boldsymbol{x} = A^T \boldsymbol{b}$ を解くことで得られる。行列 $A$ にQR分解（$A = QR$）が適用できる場合、この解は次のシンプルで安定した連立方程式を逆代入法で解くことによって高速に求められる。 $R \boldsymbol{x} = Q^T \boldsymbol{b}$)
  - Proof (正規方程式 $A^T A \boldsymbol{x} = A^T \boldsymbol{b}$ に $A = QR$ を代入する)
  - Example 9.4-2 (直線の当てはめ：点 $(0,1),(1,2),(2,2)$ に直線 $y=a+bx$ を当てはめる。$A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$、$\boldsymbol{b}=(1,2,2)^T$ とすると、$A^TA=\begin{pmatrix}3&3\\3&5\end{pmatrix}$、$A^T\boldsymbol{b}=(5,6)^T$ であるから、正規方程式 $3a+3b=5$、$3a+5b=6$ より $b=\frac{1}{2}$、$a=\frac{7}{6}$ を得る。QR分解で確認する。$\boldsymbol{q}_1=(1,1,1)/\sqrt{3}$、$r_{11}=\sqrt{3}$、$r_{12}=\langle\boldsymbol{a}_2,\boldsymbol{q}_1\rangle=\sqrt{3}$ であり、$(0,1,2)-(1,1,1)=(-1,0,1)$ より $r_{22}=\sqrt{2}$、$\boldsymbol{q}_2=(-1,0,1)/\sqrt{2}$ である。$Q^T\boldsymbol{b}=(5/\sqrt{3},\,1/\sqrt{2})^T$ であり、$R\boldsymbol{x}=Q^T\boldsymbol{b}$ の第2式 $\sqrt{2}\,b=1/\sqrt{2}$ から $b=\frac{1}{2}$、第1式 $\sqrt{3}(a+b)=5/\sqrt{3}$ から $a=\frac{5}{3}-\frac{1}{2}=\frac{7}{6}$ となり、一致する)
  - Remark (コンピュータによる数値計算との繋がり：理論上は $A^T A \boldsymbol{x} = A^T \boldsymbol{b}$ の逆行列を直接計算すれば解けますが、$A^T A$ という行列の積を計算する際に「桁落ち」と呼ばれる深刻な数値誤差が発生しやすくなります（条件数が2乗に悪化するため）)

---

## Chapter 10: 随伴作用素
**テーマ:** 随伴の定義、自己随伴・歪自己随伴・ユニタリ・正規作用素

### §10.1 随伴作用素の定義
**内容:** 内積空間における随伴作用素、行列表現における共役転置

- **1. 随伴作用素の定義と存在・一意性**
  - Definition 10.1-1 (随伴作用素 / Adjoint Operator：$V$ を（実または複素）内積空間とし、$T: V \to V$ を線形変換（作用素）とする。このとき、すべての $\boldsymbol{x}, \boldsymbol{y} \in V$ に対して次の関係式を満たすような線形変換 $T^*: V \to V$ がもし存在すれば、それを $T$ の随伴作用素（Adjoint Operator）と呼ぶ。 $\langle T(\boldsymbol{x}), \boldsymbol{y} \rangle = \langle \boldsymbol{x}, T^*(\boldsymbol{y}) \rangle \quad \left( \text{または } \langle T\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, T^*\boldsymbol{y} \rangle \right)$ ※数学分野（特に関数解析や量子力学など）によっては $T^\dagger$ （ダガー）という記号が使われることもある)
  - Example 10.1-1 (行列による確認：$T=A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ に対し $T^*=A^T$ とする。$\boldsymbol{x}=\boldsymbol{e}_1$、$\boldsymbol{y}=\boldsymbol{e}_2$ では、$T\boldsymbol{x}=(1,3)^T$ であるから $\langle T\boldsymbol{x},\boldsymbol{y}\rangle=3$ である。一方 $T^*\boldsymbol{y}=A^T\boldsymbol{e}_2=(3,4)^T$ であるから $\langle\boldsymbol{x},T^*\boldsymbol{y}\rangle=3$ となり、定義の等式が成り立つ)
  - Theorem 10.1-1 (随伴作用素の存在と一意性：$V$ が有限次元の内積空間であるとき、任意の線形変換 $T$ に対して、その随伴作用素 $T^*$ は必ずただ一つだけ存在する)
  - Proof (正規直交基底 $\boldsymbol{u}_1,\dots,\boldsymbol{u}_n$ をとる（Corollary 9.3-1）)
  - Example 10.1-2 (回転の随伴：$\mathbb{R}^2$ の $\theta$ 回転 $R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ の随伴は転置 $R_\theta^T=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}=R_{-\theta}$、すなわち逆回転である。$\theta=\pi/2$ で確認すると、$\boldsymbol{x}=\boldsymbol{e}_1$、$\boldsymbol{y}=\boldsymbol{e}_2$ に対し $R_{\pi/2}\boldsymbol{e}_1=\boldsymbol{e}_2$ なので $\langle R_{\pi/2}\boldsymbol{x},\boldsymbol{y}\rangle=1$ であり、$R_{-\pi/2}\boldsymbol{e}_2=\boldsymbol{e}_1$ なので $\langle\boldsymbol{x},R_{-\pi/2}\boldsymbol{y}\rangle=1$ と一致する)

- **2. 行列表現と共役転置**
  - Proposition 10.1-1 (随伴作用素の行列表現：正規直交基底に関する $T$ の表現行列を $A$ とすると、$T^*$ の表現行列は共役転置 $A^*=\overline{A}^T$ である（実内積空間では転置 $A^T$）)
  - Proof (正規直交基底 $\boldsymbol{u}_1,\dots,\boldsymbol{u}_n$ に関する $T$ の表現行列の成分は $a_{ij}=\langle T\boldsymbol{u}_j,\boldsymbol{u}_i\rangle$ である（Proposition 9.1-2）)
  - Example 10.1-3 (複素行列の随伴：$A=\begin{pmatrix}1&i\\2&3\end{pmatrix}$ の共役転置は $A^*=\begin{pmatrix}1&2\\-i&3\end{pmatrix}$ である。$\boldsymbol{x}=\boldsymbol{e}_2$、$\boldsymbol{y}=\boldsymbol{e}_1$ とすると、$A\boldsymbol{x}=(i,3)^T$ より $\langle A\boldsymbol{x},\boldsymbol{y}\rangle=i$ であり、$A^*\boldsymbol{y}=(1,-i)^T$ より $\langle\boldsymbol{x},A^*\boldsymbol{y}\rangle=0\cdot\overline{1}+1\cdot\overline{(-i)}=i$ となり、一致する)

- **3. 随伴作用素の代数的性質**
  - Proposition 10.1-2 (随伴の演算規則：$(S+T)^*=S^*+T^*$、$(cT)^*=\overline{c}\,T^*$、$(ST)^*=T^*S^*$、 $(T^*)^*=T$ が成り立つ)
  - Proof (定義式を使い、一意性から各等式を得る)
  - Example 10.1-4 (積の随伴：$S=\begin{pmatrix}1&1\\0&1\end{pmatrix}$、$T=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ のとき $ST=\begin{pmatrix}1&1\\1&0\end{pmatrix}$ であり、$(ST)^T=\begin{pmatrix}1&1\\1&0\end{pmatrix}$ である。一方 $T^TS^T=\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\1&1\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}$ となり、$(ST)^*=T^*S^*$ と一致する。順序が逆になる点に注意する)
  - Remark (随伴と物理量：量子力学では、物理量（観測できる量）を自己随伴作用素で表します。随伴は「転置の一般化」であり、内積を通して作用素の性質を調べるための基本的な道具です)

### §10.2 自己随伴・歪自己随伴・ユニタリ作用素
**内容:** 各作用素の定義と具体例

- **1. 各種作用素の定義と例**
  - Definition 10.2-1 (自己随伴・歪自己随伴・ユニタリ作用素：内積空間 $V$ 上の線形変換（作用素） $T$ に対して、以下のように定義する。自己随伴作用素（Self-adjoint Operator）： $T$ と $T^*$ が完全に一致する作用素。 $T^* = T$ すなわち、任意の $\boldsymbol{x}, \boldsymbol{y}$ において $\langle T\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, T\boldsymbol{y} \rangle$ が成り立つ。※（複素空間上の自己随伴作用素は、物理学等の文脈で「エルミート作用素 / Hermitian Operator」とも呼ばれる。）；歪自己随伴作用素（Skew-adjoint Operator）：随伴をとると符号が反転する作用素。 $T^* = -T$ すなわち、任意の $\boldsymbol{x}, \boldsymbol{y}$ において $\langle T\boldsymbol{x}, \boldsymbol{y} \rangle = -\langle \boldsymbol{x}, T\boldsymbol{y} \rangle$ が成り立つ。※（複素空間上では「歪エルミート作用素 / Skew-Hermitian Operator」とも呼ばれる。）；ユニタリ作用素（Unitary Operator・直交作用素 / Orthogonal Operator）：随伴が元の作用素の逆変換と一致する作用素)
  - Example 10.2-1 (自己随伴行列：$A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$ の共役転置は、転置 $\begin{pmatrix}2&1+i\\1-i&3\end{pmatrix}$ の各成分の複素共役をとった $\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$ であり、$A^*=A$ を満たす。これはエルミート行列で、対角成分が実数である。実行列の場合は対称行列に対応する)
  - Example 10.2-2 (歪自己随伴行列：$B=\begin{pmatrix}i&1\\-1&2i\end{pmatrix}$ の転置は $\begin{pmatrix}i&-1\\1&2i\end{pmatrix}$ であり、複素共役をとると $B^*=\begin{pmatrix}-i&-1\\1&-2i\end{pmatrix}=-B$ となる。実行列の場合は交代行列に対応する)
  - Example 10.2-3 (ユニタリ行列：$U=\frac{1}{\sqrt{2}}\begin{pmatrix}1&i\\i&1\end{pmatrix}$ では $U^*=\frac{1}{\sqrt{2}}\begin{pmatrix}1&-i\\-i&1\end{pmatrix}$ であり、$U^*U=\frac{1}{2}\begin{pmatrix}1+(-i)(i)&i-i\\-i+i&(-i)(i)+1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ である。実行列の場合は直交行列に対応する)

- **2. ユニタリ作用素の性質**
  - Proposition 10.2-1 (ユニタリ作用素の同値条件：$T$ がユニタリであることは、すべての $\boldsymbol{x},\boldsymbol{y}$ で $\langle T\boldsymbol{x},T\boldsymbol{y}\rangle=\langle\boldsymbol{x},\boldsymbol{y}\rangle$ が成り立つことと同値であり、またすべての $\boldsymbol{x}$ で $\|T\boldsymbol{x}\|=\|\boldsymbol{x}\|$ が成り立つこととも同値である)
  - Proof ($T$ がユニタリなら $\langle T\boldsymbol{x},T\boldsymbol{y}\rangle=\langle\boldsymbol{x},T^*T\boldsymbol{y}\rangle=\langle\boldsymbol{x},\boldsymbol{y}\rangle$ である)
  - Example 10.2-4 (回転によるノルムの保存：$R_{\pi/2}=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ により $(1,2)^T\mapsto(-2,1)^T$ であり、$\|(-2,1)\|=\sqrt{5}=\|(1,2)\|$ となってノルムが保存される)
  - Proposition 10.2-2 (ユニタリ行列と正規直交基底：正方行列 $U$ がユニタリであることは、$U$ の列ベクトルが $\mathbb{C}^n$ の正規直交基底をなすことと同値である)
  - Proof ($U$ の第 $j$ 列を $\boldsymbol{u}_j$ とすると、$U^*U$ の $(i,j)$ 成分は $\displaystyle \sum_k\overline{U_{ki}}U_{kj}=\langle\boldsymbol{u}_j,\boldsymbol{u}_i\rangle$ に等しい)
  - Example 10.2-5 (列ベクトルの確認：Example 10.2-3 の $U$ の列 $\boldsymbol{u}_1=\frac{1}{\sqrt{2}}(1,i)^T$、$\boldsymbol{u}_2=\frac{1}{\sqrt{2}}(i,1)^T$ について、$\langle\boldsymbol{u}_1,\boldsymbol{u}_1\rangle=\frac{1}{2}(1+i\overline{i})=1$、$\langle\boldsymbol{u}_2,\boldsymbol{u}_2\rangle=\frac{1}{2}(i\overline{i}+1)=1$、$\langle\boldsymbol{u}_1,\boldsymbol{u}_2\rangle=\frac{1}{2}(1\cdot\overline{i}+i\cdot 1)=\frac{1}{2}(-i+i)=0$ である。正規直交基底をなす)
  - Remark (直交射影との再会：Chapter 8 の§8.5 で証明した「直交射影作用素の特徴づけ（$P^2 = P$ かつ $\langle P\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, P\boldsymbol{y} \rangle$）」を思い出してください)

### §10.3 正規作用素とスペクトル定理への橋渡し
**内容:** 正規作用素の定義と性質の概要

- **1. 正規作用素の定義**
  - Definition 10.3-1 (正規作用素 / Normal Operator：内積空間 $V$ 上の作用素 $T$ とその随伴作用素 $T^*$ について、以下の交換関係（可換性）が成り立つとき、$T$ を正規作用素（Normal Operator）と呼ぶ。 $T T^* = T^* T$)
  - Example 10.3-1 (正規だが自己随伴でもユニタリでもない例：$A=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ では $AA^T=\begin{pmatrix}2&0\\0&2\end{pmatrix}=2I$、$A^TA=\begin{pmatrix}2&0\\0&2\end{pmatrix}=2I$ であるから $A$ は正規である。一方 $A^T\neq A$ であり、$A^TA=2I\neq I$ であるから、自己随伴でもユニタリでもない)
  - Example 10.3-2 (正規でない例：$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ では $AA^T=\begin{pmatrix}2&1\\1&1\end{pmatrix}$、$A^TA=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ となり一致しないので、正規でない)

- **2. 包含関係と性質**
  - Proposition 10.3-1 (正規作用素の包含関係：自己随伴作用素、歪自己随伴作用素、ユニタリ作用素はすべて正規作用素である)
  - Proof ($T^*=T$ のとき $TT^*=T^2=T^*T$ である。$T^*=-T$ のとき $TT^*=-T^2=T^*T$ である。$T^*=T^{-1}$ のとき $TT^*=I=T^*T$ である。いずれも $TT^*=T^*T$ を満たす)
  - Proposition 10.3-2 (正規作用素の特徴づけ：$T$ が正規であることは、すべての $\boldsymbol{x}$ で $\|T\boldsymbol{x}\|=\|T^*\boldsymbol{x}\|$ が成り立つことと同値である)
  - Proof ($\|T\boldsymbol{x}\|^2=\langle T^*T\boldsymbol{x},\boldsymbol{x}\rangle$、$\|T^*\boldsymbol{x}\|^2=\langle TT^*\boldsymbol{x},\boldsymbol{x}\rangle$ である。$T$ が正規なら両者は等しい)
  - Example 10.3-3 (ノルムの確認：Example 10.3-1 の $A$ と $\boldsymbol{x}=(1,0)^T$ では、$A\boldsymbol{x}=(1,-1)^T$ より $\|A\boldsymbol{x}\|=\sqrt{2}$ であり、$A^T\boldsymbol{x}=(1,1)^T$ より $\|A^T\boldsymbol{x}\|=\sqrt{2}$ となって一致する)
  - Remark (予告：正規行列の対角化可能性（スペクトル定理：Chapter 11 以降で証明する最も重要な定理の一つ（スペクトル定理）は、次のように述べています)

---

## Chapter 11: 対称行列と正規行列
**テーマ:** 実対称行列の直交対角化、エルミート行列、ユニタリ行列、ミニマックス原理

### §11.1 実対称行列の固有値
**内容:** 固有値がすべて実数であることの証明

- **1. 補題：エルミート形式の実数性**
  - Lemma 11.1-1 (実対称行列のエルミート形式：実対称行列 $A$ と任意の $\boldsymbol{x}\in\mathbb{C}^n$ に対し、$\boldsymbol{x}^*A\boldsymbol{x}$ は実数である)
  - Proof ($\boldsymbol{x}^*A\boldsymbol{x}$ は $1\times 1$ 行列（スカラー）であるから、その複素共役は共役転置に等しい)
  - Example 11.1-1 (エルミート形式の計算：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$、$\boldsymbol{x}=(1,i)^T$ とすると、$A\boldsymbol{x}=(2+i,\,1+2i)^T$ であり、$\boldsymbol{x}^*=(1,\,-i)$ であるから $\boldsymbol{x}^*A\boldsymbol{x}=(2+i)+(-i)(1+2i)=2+i-i+2=4$ となる。確かに実数である)

- **2. 固有値の実数性**
  - Theorem 11.1-1 (実対称行列の固有値はすべて実数：$A$ を $n \times n$ の実対称行列（すなわち $A^T = A$ かつ各成分が実数）とする。このとき、$A$ の特性方程式の解（固有値）はすべて実数である)
  - Proof ($\lambda\in\mathbb{C}$ を $A$ の固有値、$\boldsymbol{x}\in\mathbb{C}^n$（$\boldsymbol{x}\neq\boldsymbol{0}$）を対応する固有ベクトルとする)
  - Example 11.1-2 (固有値の確認：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の特性方程式は $t^2-4t+3=(t-1)(t-3)=0$ であり、固有値 $1,3$ はともに実数である)
  - Example 11.1-3 (対称性が必要な例：$B=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ は対称でなく、特性方程式 $t^2+1=0$ から固有値は $\pm i$ となり実数でない。実行列であるだけでは固有値が実数になるとは限らない)
  - Example 11.1-4 (3次の実対称行列：$A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ の特性多項式は、$tI-A$ の行列式を第1行で展開して $(t-2)\left((t-2)^2-1\right)-(t-2)=(t-2)\left((t-2)^2-2\right)$ となる。固有値は $2,\,2\pm\sqrt{2}$ であり、すべて実数である)
  - Remark (この証明の意義：この証明は、$A$ が「実」かつ「対称」であるという性質（すなわち自己随伴 $A^* = A$ であること）をフル活用しています)

### §11.2 実対称行列の固有ベクトルの直交性
**内容:** 異なる固有値に属する固有ベクトルの直交性の証明

- **1. 固有ベクトルの直交性**
  - Theorem 11.2-1 (実対称行列の固有ベクトルの直交性：$A$ を実対称行列とする。もし $\lambda_1$ と $\lambda_2$ が $A$ の異なる（相異なる）固有値であり、$\boldsymbol{x_1}$ と $\boldsymbol{x_2}$ がそれぞれに対応する固有ベクトルであるならば、$\boldsymbol{x_1}$ と $\boldsymbol{x_2}$ は直交する。すなわち、内積 $\langle \boldsymbol{x_1}, \boldsymbol{x_2} \rangle = 0$ （または $\boldsymbol{x_1}^T \boldsymbol{x_2} = 0$）が成り立つ)
  - Proof (この証明は、自己随伴作用素の性質（$\langle A\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, A\boldsymbol{y} \rangle$）を利用する典型例である)
  - Example 11.2-1 (2次の例：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の固有ベクトル $(1,1)^T$（固有値 $3$）と $(1,-1)^T$（固有値 $1$）の内積は $1\cdot 1+1\cdot(-1)=0$ であり、直交する)
  - Example 11.2-2 (3次の例：$A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ の固有ベクトルは、固有値 $2$ に対し $(1,0,-1)^T$、固有値 $2+\sqrt{2}$ に対し $(1,-\sqrt{2},1)^T$、固有値 $2-\sqrt{2}$ に対し $(1,\sqrt{2},1)^T$ である（たとえば $A(1,-\sqrt{2},1)^T=(2+\sqrt{2},\,-2\sqrt{2}-2,\,2+\sqrt{2})^T$ は $(2+\sqrt{2})(1,-\sqrt{2},1)^T$ に等しい）。内積は $(1,0,-1)\cdot(1,-\sqrt{2},1)=0$、$(1,0,-1)\cdot(1,\sqrt{2},1)=0$、$(1,-\sqrt{2},1)\cdot(1,\sqrt{2},1)=1-2+1=0$ となり、互いに直交する)

- **2. 重複固有値の場合**
  - Proposition 11.2-1 (重複固有値と固有空間：実対称行列の異なる固有空間は互いに直交し、各固有空間にはグラム＝シュミットの直交化によって正規直交基底をとれる)
  - Proof (異なる固有値 $\lambda\neq\mu$ の固有空間から $\boldsymbol{x},\boldsymbol{y}$ をとると、Theorem 11.2-1 により $\boldsymbol{x}\perp\boldsymbol{y}$ である)
  - Example 11.2-3 (重複固有値をもつ例：$A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ では $W(2)=\mathrm{Span}\{(1,1,1)\}$、$W(-1)=\{x+y+z=0\}$ であり、$(1,1,1)$ は平面 $x+y+z=0$ のすべてのベクトルと内積が $0$ なので、2つの固有空間は直交する。$W(-1)$ の基底 $(1,-1,0)$、$(0,1,-1)$ を Example 9.3-3 と同様に直交化すると、正規直交基底 $(1,-1,0)/\sqrt{2}$、$(1,1,-2)/\sqrt{6}$ が得られる)
  - Remark (重複する固有値の場合は？：この定理は「異なる固有値」に対する固有ベクトルが直交することを示しています)

### §11.3 スペクトル定理（実対称行列版）
**内容:** 実対称行列の直交行列による対角化

- **1. スペクトル定理（実対称行列版）**
  - Theorem 11.3-1 (実対称行列のスペクトル定理 / Spectral Theorem：実正方行列 $A$ が直交行列 $Q$ により $Q^TAQ$ が対角行列となる（直交対角化可能）ことは、$A$ が対称行列であることと同値である。このとき対角成分は $A$ の固有値（重複を込めて $n$ 個）であり、$Q$ の各列は対応する正規直交な固有ベクトルである)
  - Proof (必要性を示す。$Q^TAQ=D$ なら $A=QDQ^T$ であり、転置をとると $A^T=(Q^T)^TD^TQ^T=QDQ^T=A$ となるので $A$ は対称である。十分性を $n$ に関する帰納法で示す。$n=1$ のときは $Q=(1)$ とすればよい。$n\geq 2$ とし、$A$ を実対称行列とする)
  - Example 11.3-1 (2次の直交対角化：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の固有値 $3,1$ の単位固有ベクトル $(1,1)^T/\sqrt{2}$、$(1,-1)^T/\sqrt{2}$ を並べた $Q=\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ は直交行列であり、$AQ=\frac{1}{\sqrt{2}}\begin{pmatrix}3&1\\3&-1\end{pmatrix}=Q\,\mathrm{diag}(3,1)$ であるから、$Q^TAQ=\mathrm{diag}(3,1)$ となる)
  - Example 11.3-2 (重複固有値をもつ例：$A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ に対し、列が $(1,1,1)^T/\sqrt{3}$、$(1,-1,0)^T/\sqrt{2}$、$(1,1,-2)^T/\sqrt{6}$ の行列を $Q$ とする。これらは互いに直交する単位ベクトルであり、$A(1,1,1)^T=2(1,1,1)^T$、$A(1,-1,0)^T=-(1,-1,0)^T$、$A(1,1,-2)^T=-(1,1,-2)^T$ であるから、$Q^TAQ=\mathrm{diag}(2,-1,-1)$ となる)
  - Example 11.3-3 (直交対角化できない例：$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ は対称でない。実際、Example 6.1-2 と同様に固有空間が1次元しかなく、対角化可能でもない)

- **2. 応用と意味**
  - Proposition 11.3-1 (対称行列の冪と逆行列：$A=QDQ^T$（$Q$ は直交行列、$D$ は対角行列）のとき、 $A^k=QD^kQ^T$ が成り立つ。$A$ が正則ならば $A^{-1}=QD^{-1}Q^T$ である)
  - Proof ($Q^TQ=I$ であるから、$A^k=(QDQ^T)(QDQ^T)\cdots(QDQ^T)$ では隣り合う $Q^TQ$ が消えて $QD^kQ^T$ となる)
  - Example 11.3-4 (冪の計算：Example 11.3-1 の $A$ について $A^2=Q\,\mathrm{diag}(9,1)\,Q^T=\frac{1}{2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}9&0\\0&1\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\frac{1}{2}\begin{pmatrix}10&8\\8&10\end{pmatrix}=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ である。直接計算した $A^2=\begin{pmatrix}2&1\\1&2\end{pmatrix}^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ と一致する)
  - Remark (スペクトル定理の幾何学的・物理的意味：「対角化」とは元の複雑な行列を、独立した「各軸方向への単なる定数倍」へと分解することでした)

### §11.4 エルミート行列と正規行列
**内容:** エルミート行列・正規行列の定義、ユニタリ対角化可能性

- **1. エルミート行列・ユニタリ行列の定義**
  - Definition 11.4-1 (エルミート行列・ユニタリ行列：複素成分を持つ $n \times n$ 行列 $A$ について、以下の定義を与える。（※ここで $A^*$ または $A^\dagger$ は、各成分の複素共役をとってから転置した「共役転置行列（Conjugate Transpose）」を表す。）エルミート行列（Hermitian Matrix）： $A^* = A$ を満たす行列。自己随伴作用素の行列表現であり、実数成分のみからなるエルミート行列は実対称行列（$A^T = A$）そのものである。；ユニタリ行列（Unitary Matrix）： $U^* U = U U^* = I$ （すなわち $U^* = U^{-1}$）を満たす行列。ユニタリ作用素の行列表現であり、$\mathbb{C}^n$ におけるエルミート内積（長さや角度）を保つ等長変換である。実数成分のみからなるユニタリ行列は直交行列（$Q^T Q = I$）そのものである)
  - Example 11.4-1 (エルミート行列：$A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$ は $A^*=A$ を満たすエルミート行列である。特性多項式は $t^2-5t+(6-(1-i)(1+i))=t^2-5t+4=(t-1)(t-4)$ であるから、固有値は $1,4$ であり実数である)
  - Example 11.4-2 (ユニタリ行列：$U=\frac{1}{\sqrt{2}}\begin{pmatrix}1&i\\i&1\end{pmatrix}$ はユニタリ行列であり（Example 10.2-3）、$\mathrm{tr}\,U=\sqrt{2}$、$\det U=\frac{1}{2}(1-i^2)=1$ から特性方程式は $t^2-\sqrt{2}\,t+1=0$ となる。固有値は $\frac{1\pm i}{\sqrt{2}}$ で、絶対値は $\frac{\sqrt{2}}{\sqrt{2}}=1$ である)
  - Remark (エルミート行列の対角成分：エルミート行列の定義 $A^* = A$ を成分で書くと、第 $(i, j)$ 成分について $\overline{a_{ji}} = a_{ij}$ となります)

- **2. シューアの補題**
  - Lemma 11.4-1 (シューアの補題 / Schur's Lemma：任意の $n \times n$ の複素行列 $A$ に対して、あるユニタリ行列 $U$ が存在して、$U^* A U = T$ （$T$ は上三角行列）とすることができる。すなわち、「どんな複素行列も、ユニタリ行列を用いて上三角化可能である」)
  - Proof ($n$ に関する帰納法で示す。$n=1$ のときは $U=(1)$ とすればよい。$n\geq 2$ とする。複素数の範囲で $A$ は固有値 $\lambda_1$ と単位固有ベクトル $\boldsymbol{u}_1$ をもつ)
  - Example 11.4-3 (シューア分解の計算：$A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ の固有値は $\pm i$ であり、単位固有ベクトルは $i$ に対して $\frac{1}{\sqrt{2}}(1,i)^T$、$-i$ に対して $\frac{1}{\sqrt{2}}(i,1)^T$ である。これらを並べた $U=\frac{1}{\sqrt{2}}\begin{pmatrix}1&i\\i&1\end{pmatrix}$ はユニタリ行列で、$AU$ の列は $\frac{1}{\sqrt{2}}(i,-1)^T=i\cdot\frac{1}{\sqrt{2}}(1,i)^T$ と $\frac{1}{\sqrt{2}}(1,-i)^T=-i\cdot\frac{1}{\sqrt{2}}(i,1)^T$ であるから、$U^*AU=\mathrm{diag}(i,-i)$ となる。この場合は上三角行列が対角行列になっている)

- **3. 正規行列のスペクトル定理**
  - Theorem 11.4-1 (正規行列のユニタリ対角化可能性 / Spectral Theorem：$n \times n$ の複素行列 $A$ について、以下の3つの条件は互いに同値（必要十分条件）である。 $A$ はユニタリ対角化可能である。つまり、あるユニタリ行列 $U$ と対角行列 $D$ が存在して $U^* A U = D$ となる。；$A$ の各固有値に対応する固有ベクトルを集めて構築した、$\mathbb{C}^n$ の正規直交基底が存在する。；$A$ は正規行列である（すなわち $AA^* = A^*A$ を満たす）)
  - Proof (（1 と 2 の同値）$U^*AU=D$ は $AU=UD$ と同値である。$U$ の列を $\boldsymbol{u}_i$、$D$ の対角成分を $\lambda_i$ とすると、これは各列で $A\boldsymbol{u}_i=\lambda_i\boldsymbol{u}_i$ となることを意味する)
  - Example 11.4-4 (正規行列のユニタリ対角化：$A=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ は $AA^*=A^*A=2I$ を満たす正規行列である。特性方程式 $(t-1)^2+1=0$ から固有値は $1\pm i$ であり、固有ベクトルは $(1,i)^T$（固有値 $1+i$）、$(1,-i)^T$（固有値 $1-i$）である。内積は $1\cdot 1+i\cdot\overline{(-i)}=1+i\cdot i=0$ で直交し、正規化した $(1,\pm i)^T/\sqrt{2}$ を並べた行列でユニタリ対角化できる)
  - Example 11.4-5 (正規でない行列：$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ は $AA^*\neq A^*A$ であり正規でない。固有値 $1$ の固有空間は1次元しかないので、ユニタリ対角化はできない)
  - Corollary 11.4-1 (固有値の性質：エルミート行列の固有値は実数、ユニタリ行列の固有値は絶対値 $1$、歪エルミート行列の固有値は純虚数である)
  - Proof (これらの行列は正規であるから（Proposition 10.3-1）、Theorem 11.4-1 により $A=UDU^*$ と書ける)
  - Example 11.4-6 (固有値の絶対値：Example 11.4-2 のユニタリ行列 $U$ の固有値 $\frac{1\pm i}{\sqrt{2}}$ は、$\left|\frac{1\pm i}{\sqrt{2}}\right|^2=\frac{1+1}{2}=1$ であり、絶対値が $1$ である)

### §11.5 レイリー商とミニマックス原理
**内容:** レイリー商の最大最小、クーラン・フィッシャーのミニマックス原理と固有値の摂動評価

- **1. レイリー商**
  - Definition 11.5-1 (レイリー商：$\mathbf{x} \neq \mathbf{0}$ に対し、次の実数を $A$ のレイリー商（Rayleigh quotient）という。 $R_A(\mathbf{x}) = \frac{\langle A \mathbf{x}, \mathbf{x} \rangle}{\langle \mathbf{x}, \mathbf{x} \rangle}$)
  - Example 11.5-1 (レイリー商の値：$A = \mathrm{diag}(3, 1)$ では $R_A(x, y) = (3x^2 + y^2)/(x^2 + y^2)$ である。$(1, 0)$ で $3$、$(0, 1)$ で $1$、$(1, 1)$ で $2$ となる)
  - Theorem 11.5-1 (固有値の最大最小による特徴付け：任意の $\mathbf{x} \neq \mathbf{0}$ について $\lambda_n \leq R_A(\mathbf{x}) \leq \lambda_1$ であり、次が成り立つ。 $\lambda_1 = \max_{\mathbf{x} \neq \mathbf{0}} R_A(\mathbf{x}), \lambda_n = \min_{\mathbf{x} \neq \mathbf{0}} R_A(\mathbf{x})$)
  - Proof ($\displaystyle \mathbf{x} = \sum c_i \mathbf{u}_i$ とおくと、正規直交性により次の式を得る)

- **2. クーラン・フィッシャーのミニマックス原理**
  - Theorem 11.5-2 (ミニマックス原理：$k = 1, \ldots, n$ について次が成り立つ。ここで $S$ は $\mathbb{C}^n$ の部分空間を動き、$\mathbf{x}$ は $S$ の $\mathbf{0}$ でない元を動く。 $\lambda_k = \max_{\dim S = k} \; \min_{\mathbf{x} \in S} R_A(\mathbf{x}) = \min_{\dim S = n - k + 1} \; \max_{\mathbf{x} \in S} R_A(\mathbf{x})$)
  - Proof (第1式を示す。$S_0 = \langle \mathbf{u}_1, \ldots, \mathbf{u}_k \rangle$ では、$R_A$ は $\lambda_1, \ldots, \lambda_k$ の加重平均なので最小値は $\lambda_k$ である。よって右辺は $\lambda_k$ 以上である)
  - Corollary 11.5-1 (ワイルの摂動不等式：$B$ もエルミート行列とし、$E = B - A$ の固有値がすべて $[-\delta, \delta]$ にあるとする。$B$ の $k$ 番目に大きい固有値を $\mu_k$ とすると、次が成り立つ。 $|\mu_k - \lambda_k| \leq \delta$)
  - Proof (Theorem 11.5-1 より、すべての $\mathbf{x}$ で $-\delta \leq R_E(\mathbf{x}) \leq \delta$ である。$R_B = R_A + R_E$ なので $R_A - \delta \leq R_B \leq R_A + \delta$ となる)
  - Example 11.5-2 (小さな摂動：$A = \mathrm{diag}(3, 1)$ に、非対角成分が $0.1$、対角成分が $0$ の行列 $E$ を加える。$E$ の固有値は $\pm 0.1$ なので、$B = A + E$ の固有値は $[2.9, 3.1]$ と $[0.9, 1.1]$ にある。実際の値は $2 \pm \sqrt{1.01}$ である)
  - Remark (振動の固有振動数：膜や弦の固有振動数は、エネルギーの比の最小値やミニマックス値として特徴付けられます。部分空間を制限すれば固有値の上からの評価が得られ、これがレイリー・リッツ法の考え方です。無限次元の場合は、変分法や関数解析で扱います)

---

## Chapter 12: 二次形式
**テーマ:** 正定値、負定値、不定、シルベスターの慣性法則

### §12.1 二次形式と行列表現
**内容:** 二次形式の定義、対称行列を用いた行列表現

- **1. 二次形式の定義**
  - Definition 12.1-1 (二次形式：$n$ 個の変数 $x_1, x_2, \dots, x_n$ を持つ多項式 $q(x_1, \dots, x_n)$ が、すべての項において「変数の次数の和が $2$ になる」とき、これを二次形式（Quadratic Form）と呼ぶ。具体的には、次のような形で表される同次多項式を指す。 $q(x_1, \dots, x_n) = \sum_{i=1}^n \sum_{j=1}^n c_{ij} x_i x_j$)
  - Example 12.1-1 (二次形式の例：$q(x,y)=3x^2-5xy+2y^2$ は、項 $3x^2$、$-5xy$、$2y^2$ のいずれも変数の次数の和が $2$ であるから二次形式である。同様に、3変数の $q(x,y,z)=x^2+y^2-z^2+4xy-2yz$ も、各項 $x^2,\ y^2,\ -z^2,\ 4xy,\ -2yz$ の次数がすべて $2$ であるので二次形式である)
  - Example 12.1-2 (二次形式でない例：$q(x,y)=x^2+y+1$ は、項 $y$ の次数が $1$、項 $1$ の次数が $0$ であり、次数が $2$ でない項を含むので二次形式ではない。$x^2+x$ も項 $x$ の次数が $1$ であるから二次形式ではない。一方、$x^2+3xy$ のようにすべての項の次数が $2$ であれば、係数が一部 $0$ であっても二次形式である)

- **2. 行列表現**
  - Proposition 12.1-1 (任意の二次形式は対称行列で表現できる：任意の二次形式 $q(\boldsymbol{x}) = q(x_1, \dots, x_n)$ は、ある $n \times n$ の実対称行列 $A$ を用いて、次のようなベクトルと行列の積（または内積）として表すことができる。 $q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x} = \langle \boldsymbol{x}, A\boldsymbol{x} \rangle$ ここで、$\boldsymbol{x} = (x_1, \dots, x_n)^T$ は変数を並べた列ベクトルである。また、行列 $A = (a_{ij})$ の各成分は、多項式の係数 $c_{ij}$ から次のように決定される。対角成分（$i = j$）： $a_{ii} = c_{ii}$ （$x_i^2$ の係数にそのまま対応）；非対角成分（$i \neq j$）： $a_{ij} = a_{ji} = \frac{1}{2} c_{ij}$ （$x_i x_j$ の係数を半分ずつに分ける）)
  - Proof (実際に $\boldsymbol{x}^T A \boldsymbol{x}$ を展開して、元の多項式になることを確認する。 $\boldsymbol{x} = (x_1, \dots, x_n)^T$、$A = (a_{ij})$ に対して $\boldsymbol{x}^T A \boldsymbol{x}$ を計算する)
  - Example 12.1-3 (2変数の行列表現：$q(x,y)=3x^2-10xy+7y^2$ を行列で表す。対角成分は $x^2,\ y^2$ の係数であるから $a_{11}=3$、$a_{22}=7$ である。非対角成分は $xy$ の係数 $-10$ の半分であるから $a_{12}=a_{21}=-5$ である。したがって $A=\begin{pmatrix}3&-5\\-5&7\end{pmatrix}$ であり、$\boldsymbol{x}^TA\boldsymbol{x}=3x^2-5xy-5yx+7y^2=3x^2-10xy+7y^2$ と元の式に一致する)
  - Example 12.1-4 (3変数の行列表現：$q(x,y,z)=x^2+y^2-z^2+4xy-2yz$ について、対角成分は $1,\ 1,\ -1$ であり、$xy$ の係数 $4$ の半分から $a_{12}=a_{21}=2$、$yz$ の係数 $-2$ の半分から $a_{23}=a_{32}=-1$、$xz$ の項は存在しないので $a_{13}=a_{31}=0$ である。よって $A=\begin{pmatrix}1&2&0\\2&1&-1\\0&-1&-1\end{pmatrix}$ となる。確認のため展開すると、$\boldsymbol{x}^TA\boldsymbol{x}=x^2+y^2-z^2+2\cdot 2xy+2\cdot(-1)yz+2\cdot 0\cdot xz=x^2+y^2-z^2+4xy-2yz$ となり、元の二次形式に一致する)
  - Proposition 12.1-2 (対称行列表現の一意性：$n\times n$ 実対称行列 $A,B$ が、すべての $\boldsymbol{x}\in\mathbb{R}^n$ に対して $\boldsymbol{x}^TA\boldsymbol{x}=\boldsymbol{x}^TB\boldsymbol{x}$ を満たすならば $A=B$ である。したがって、二次形式を表す対称行列はただ一つに定まる。また、対称とは限らない任意の実正方行列 $A$ に対して、 $\boldsymbol{x}^TA\boldsymbol{x}=\boldsymbol{x}^T\dfrac{A+A^T}{2}\boldsymbol{x}$ が成り立つ)
  - Proof ($C=A-B$ とおくと、$C$ は対称行列であり、すべての $\boldsymbol{x}$ に対して $\boldsymbol{x}^TC\boldsymbol{x}=0$ である)
  - Example 12.1-5 (非対称行列による同じ二次形式：$B=\begin{pmatrix}1&4\\0&2\end{pmatrix}$ に対して $\boldsymbol{x}^TB\boldsymbol{x}=x^2+4xy+2y^2$ である。一方、$\dfrac{B+B^T}{2}=\begin{pmatrix}1&2\\2&2\end{pmatrix}$ の二次形式は $x^2+2\cdot 2xy+2y^2=x^2+4xy+2y^2$ となり一致する。Proposition 12.1-2 により、この二次形式を表す対称行列は $\begin{pmatrix}1&2\\2&2\end{pmatrix}$ のみである)
  - Remark (二次形式が現れる場面：二次形式は、多変数の関数を2次の項まで近似したときの主要部として自然に現れます。たとえば関数の極値の判定では、2階偏導関数を並べたヘッセ行列が定める二次形式の符号が決め手になります。また、データの分散や力学系のエネルギーも二次形式で表されます)

### §12.2 定値性の分類
**内容:** 正定値・半正定値・負定値・不定の定義、首座小行列式による判定（シルベスターの判定法）

- **1. 定値性の分類**
  - Definition 12.2-1 (正定値・半正定値・負定値・不定：$n$ 変数の二次形式 $q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}$ およびその対称行列 $A$ について、任意の非零ベクトル $\boldsymbol{x} \neq \boldsymbol{0}$ に対してとる値の符号により、次のように分類する。正定値（Positive Definite）：常に $q(\boldsymbol{x}) > 0$ となる。（関数としては原点で唯一の最小値をとる「お椀型」。）；半正定値（Positive Semi-definite）：常に $q(\boldsymbol{x}) \geq 0$ となる（$0$ になる方向が存在してもよい）。（関数としてはU字の「雨どい型」や、平らな谷底を持つ形。）；負定値（Negative Definite）：常に $q(\boldsymbol{x}) < 0$ となる。（関数としては原点で唯一の最大値をとる「山型」。）；半負定値（Negative Semi-definite）：常に $q(\boldsymbol{x}) \leq 0$ となる。；不定（Indefinite）： $q(\boldsymbol{x}) > 0$ となる $\boldsymbol{x}$ と、$q(\boldsymbol{x}) < 0$ となる $\boldsymbol{x}$ の両方が存在する。（関数としては、ある方向から見ると谷、別の方向から見ると峠になる「サドル（馬の鞍）型」。）)
  - Example 12.2-1 (正定値・負定値の例：$q(x,y)=x^2+y^2$ は $(x,y)\neq(0,0)$ のとき $x^2+y^2>0$ であるから正定値である。$q(x,y)=-x^2-2y^2$ は $(x,y)\neq(0,0)$ のとき $-(x^2+2y^2)<0$ であるから負定値である)
  - Example 12.2-2 (半正定値・不定の例：$q(x,y)=x^2$ は常に $q\geq 0$ であるが、$(x,y)=(0,1)\neq(0,0)$ で $q=0$ となるので、正定値ではなく半正定値である。$q(x,y)=x^2-y^2$ は $q(1,0)=1>0$、$q(0,1)=-1<0$ と正負の両方の値をとるので不定である)

- **2. 固有値による判定**
  - Theorem 12.2-1 (固有値による定値性判定：実対称行列 $A$ の固有値を $\lambda_1, \lambda_2, \dots, \lambda_n$ とするとき、 $A$ が正定値 $\iff$ すべての固有値が正（$\lambda_i > 0$）；$A$ が半正定値 $\iff$ すべての固有値が非負（$\lambda_i \geq 0$）；$A$ が負定値 $\iff$ すべての固有値が負（$\lambda_i < 0$）；$A$ が不定 $\iff$ 正の固有値と負の固有値が混在している)
  - Proof ($A$ は実対称行列であるから、スペクトル定理（Theorem 11.3-1）により $A=Q\Lambda Q^T$（$Q$ は直交行列、$\Lambda=\mathrm{diag}(\lambda_1,\dots,\lambda_n)$）と書ける)
  - Example 12.2-3 (固有値による正定値の判定：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の特性方程式は $(2-\lambda)^2-1=\lambda^2-4\lambda+3=(\lambda-1)(\lambda-3)=0$ であるから、固有値は $1,\ 3$ である。ともに正であるので、Theorem 12.2-1 により $A$ は正定値である)
  - Example 12.2-4 (固有値による不定の判定：$A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ の特性方程式は $(1-\lambda)^2-4=\lambda^2-2\lambda-3=(\lambda-3)(\lambda+1)=0$ であり、固有値は $3,\ -1$ で符号が異なるから不定である。実際、$q(1,1)=1+4+1=6>0$、$q(1,-1)=1-4+1=-2<0$ と正負の値をとる)

- **3. シルベスターの判定法**
  - Theorem 12.2-2 (シルベスターの判定法：Sylvester's criterion：$n \times n$ の実対称行列 $A$ に対して、左上から順に取り出していった $k \times k$ の部分行列（第 $k$ 次首座小行列）の行列式を $D_k$ とする。（つまり $D_1 = a_{11}$、$D_2 = \det \begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix}$、……、$D_n = \det A$） $A が正定値である \iff D_1 > 0 \text{ かつ } D_2 > 0 \text{ かつ } \cdots \text{ かつ } D_n > 0$ すなわち、「すべての首座小行列式が正」であれば、その行列（二次形式）は正定値である)
  - Proof (必要性を示す。$A$ が正定値であるとし、$1\leq k\leq n$ を固定する。$A$ の左上 $k\times k$ 部分行列を $A_k$ とする)
  - Example 12.2-5 (シルベスターの判定法による正定値の判定：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ について $D_1=2>0$、$D_2=\det A=4-1=3>0$ であるから、Theorem 12.2-2 により $A$ は正定値である。Example 12.2-3 の固有値による判定と一致する)
  - Example 12.2-6 (正定値でない例：$A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ について $D_1=1>0$ であるが、$D_2=1-4=-3<0$ であるから、Theorem 12.2-2 により $A$ は正定値ではない。Example 12.2-4 で見たように、実際には不定である)
  - Remark (半正定値の判定について：半正定値かどうかは、首座小行列式が非負であることだけでは判定できません)

### §12.3 標準形への変換
**内容:** 直交行列による変数変換と二次形式の対角化

- **1. 標準形への変換**
  - Theorem 12.3-1 (直交行列による二次形式の標準化：$n$ 変数の任意の二次形式 $q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}$ は、適当な直交行列 $Q$ （$Q^T Q = I$）を用いた変数変換 $\boldsymbol{x} = Q \boldsymbol{y}$ により、以下の標準形（Standard Form）に変換することができる。 $q(\boldsymbol{x}) = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \dots + \lambda_n y_n^2$ ここで、$\lambda_1, \dots, \lambda_n$ は対称行列 $A$ の固有値であり、$\boldsymbol{y} = (y_1, \dots, y_n)^T$ は新しい座標系における変数ベクトルである)
  - Proof (この証明は、スペクトル定理を用いれば、数行の代数計算で完了する。対称行列の直交対角化： $A$ は $n \times n$ の実対称行列である。Chapter 11のスペクトル定理（Theorem 11.3-1）より、$A$ は直交行列 $Q$ を用いて対角化可能である)
  - Example 12.3-1 (2変数の標準化：$q(x,y)=3x^2+2xy+3y^2$ の対称行列は $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$ である。特性方程式 $(3-\lambda)^2-1=0$ より固有値は $4,\ 2$ で、対応する単位固有ベクトルは $(1,1)^T/\sqrt{2}$、$(1,-1)^T/\sqrt{2}$ である。これらを列とする $Q=\dfrac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ は直交行列であり $Q^TAQ=\mathrm{diag}(4,2)$ となる。新しい変数を $u=(x+y)/\sqrt{2}$、$v=(x-y)/\sqrt{2}$ とすると $q=4u^2+2v^2$ となる。確認すると、$4u^2+2v^2=2(x+y)^2+(x-y)^2=3x^2+2xy+3y^2$ である)
  - Example 12.3-2 (退化した標準形：$q(x,y,z)=(x+y+z)^2$ の対称行列は、すべての成分が $1$ の $3\times 3$ 行列 $A$ である。$A$ の階数は $1$ であり、固有値は $3,\ 0,\ 0$ である（$A(1,1,1)^T=3(1,1,1)^T$）。単位固有ベクトル $(1,1,1)^T/\sqrt{3}$ に対応する新しい変数 $u=(x+y+z)/\sqrt{3}$ を用いると標準形は $q=3u^2$ となる。確認すると、$3u^2=(x+y+z)^2$ である)

- **2. 主軸定理と最大・最小**
  - Remark (主軸定理（Principal Axes Theorem）と幾何学的意味：この二次形式の標準化は、幾何学的には「主軸定理」とも呼ばれます。例えば $n=2$ の場合、$q(x,y) = 1$ という等式は一般に「斜めを向いた楕円（または双曲線）」を表します。この傾きを生んでいる元凶がクロスターム（$xy$ の項）です)
  - Example 12.3-3 (楕円の標準形：$5x^2+4xy+2y^2=1$ の対称行列は $A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$ であり、$\mathrm{tr}\,A=7$、$\det A=6$ より特性方程式は $\lambda^2-7\lambda+6=(\lambda-1)(\lambda-6)=0$、固有値は $6,\ 1$ である。回転後の座標 $(u,v)$ で標準形は $6u^2+v^2=1$ となり、半軸の長さが $1/\sqrt{6}$ と $1$ の楕円である)
  - Example 12.3-4 (双曲線の標準形：$x^2+4xy+y^2=1$ の対称行列は $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ であり、特性方程式 $(1-\lambda)^2-4=0$ より固有値は $3,\ -1$ である。標準形は $3u^2-v^2=1$ となり、固有値の符号が異なるので双曲線である)
  - Proposition 12.3-1 (単位球面上の最大・最小：$A$ を実対称行列とし、固有値の最小値を $\lambda_{\min}$、最大値を $\lambda_{\max}$ とする。$\|\boldsymbol{x}\|=1$ のとき $\lambda_{\min}\leq\boldsymbol{x}^TA\boldsymbol{x}\leq\lambda_{\max}$ が成り立ち、等号は対応する固有ベクトルで成立する)
  - Proof (Theorem 12.3-1 により $\boldsymbol{x}=Q\boldsymbol{y}$ とすると $q=\sum\lambda_iy_i^2$ である。$Q$ は直交行列であるから $\|\boldsymbol{y}\|=\|\boldsymbol{x}\|=1$、すなわち $\sum y_i^2=1$ である)
  - Example 12.3-5 (最大値と最小値：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の固有値は $3,\ 1$ である。$\|\boldsymbol{x}\|=1$ のとき、$q=2x^2+2xy+2y^2$ の最大値は $3$ で、$\boldsymbol{x}=(1,1)/\sqrt{2}$ のとき $q=1+1+1=3$ となる。最小値は $1$ で、$\boldsymbol{x}=(1,-1)/\sqrt{2}$ のとき $q=1-1+1=1$ となる)

### §12.4 シルベスターの慣性法則
**内容:** 標準形の符号数の不変性とその証明

- **1. 符号数（Signature）の定義**
  - Definition 12.4-1 (符号数：実対称行列 $A$（あるいは対応する二次形式）の正の固有値の個数を $p$、負の固有値の個数を $n_-$、零である固有値の個数を $z$ とし（重複度を込めて数える。$p+n_-+z=n$）、これらの組 $(p,n_-,z)$ を符号数（Signature）と呼ぶ。$p$ を正符号数、$n_-$ を負符号数ともいい、差 $p-n_-$ を符号数と呼ぶ流儀もある)
  - Example 12.4-1 (符号数の計算：$q=x^2+y^2-z^2$ の対称行列は $\mathrm{diag}(1,1,-1)$ であり、固有値は $1,\ 1,\ -1$ であるから $(p,n_-,z)=(2,1,0)$ である。$q=2xy$ の対称行列は $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ で、固有値は $\lambda^2-1=0$ より $\pm 1$ であるから $(p,n_-,z)=(1,1,0)$ である)

- **2. シルベスターの慣性法則**
  - Theorem 12.4-1 (シルベスターの慣性法則 / Sylvester's Law of Inertia：$q(\boldsymbol{x})=\boldsymbol{x}^TA\boldsymbol{x}$ を実対称行列 $A$ の二次形式とし、$A$ の符号数を $(p,n_-,z)$ とする。正則な変数変換 $\boldsymbol{x}=P\boldsymbol{y}$ により $q=c_1y_1^2+\dots+c_ny_n^2$ の形にしたとき、係数 $c_i$ のうち正のものは $p$ 個、負のものは $n_-$ 個、零のものは $z$ 個である。すなわち、標準形の正・負・零の係数の個数は変数変換の取り方によらず一定である)
  - Proof (まず、任意の二つの標準形について正の係数の個数が等しいことを示す)
  - Example 12.4-2 (異なる標準形の比較：$q=x^2+4xy+y^2$ を二通りに標準化する。固有値（$3,\ -1$）による標準形は $3u^2-v^2$ である。平方完成によると $q=(x+2y)^2-3y^2$ であり、$s=x+2y$、$t=y$ とおく変換は正則で、標準形は $s^2-3t^2$ となる。係数 $3,-1$ と $1,-3$ は異なるが、どちらも正が1個、負が1個で、符号数 $(1,1,0)$ に一致する)
  - Proposition 12.4-1 (符号数による定値性の分類：$n\times n$ 実対称行列 $A$ の符号数を $(p,n_-,z)$ とする。このとき、$A$ が正定値 $\iff$ $p=n$、半正定値 $\iff$ $n_-=0$、不定 $\iff$ $p\geq 1$ かつ $n_-\geq 1$ である)
  - Proof (Theorem 12.2-1 により、正定値はすべての固有値が正であること、すなわち $p=n$ と同値である。半正定値はすべての固有値が非負であること、すなわち負の固有値が存在しない $n_-=0$ と同値である。不定は正の固有値と負の固有値がともに存在すること、すなわち $p\geq 1$ かつ $n_-\geq 1$ と同値である)
  - Example 12.4-3 (符号数による判定：Example 12.4-1 の $q=x^2+y^2-z^2$ は $(p,n_-,z)=(2,1,0)$ で、$p=2\geq 1$ かつ $n_-=1\geq 1$ であるから不定である。実際、$q(1,0,0)=1>0$、$q(0,0,1)=-1<0$ と正負の値をとる)
  - Remark (慣性法則の幾何学的・物理的意味：この法則が「慣性（Inertia）」と呼ばれるのはなぜでしょうか。物理学（特に解析力学や相対性理論）において、空間の性質（計量）は二次形式で記述されます)

---

## Chapter 13: スペクトル分解
**テーマ:** 実対称行列・正規作用素のスペクトル分解、行列関数

### §13.1 スペクトル分解定理
**内容:** 直交射影を用いたスペクトル分解定理とその性質

- **1. スペクトル分解定理**
  - Theorem 13.1-1 (スペクトル分解定理 / Spectral Decomposition Theorem：$n \times n$ の実対称行列 $A$ の固有値を $\lambda_1, \lambda_2, \dots, \lambda_k$（重複を除いた相異なる値）、それぞれの固有空間に対する直交射影行列を $P_1, P_2, \dots, P_k$ とする。このとき、行列 $A$ は固有値と直交射影行列の線形結合として次のように分解できる（分解の一意性は Proposition 13.1-1 で示す）。 $A = \lambda_1 P_1 + \lambda_2 P_2 + \dots + \lambda_k P_k = \sum_{i=1}^k \lambda_i P_i$ ここで、射影行列 $P_i$ は以下の重要な性質（分解系列の性質）を満たす。 $P_i^2 = P_i = P_i^T$ （各 $P_i$ は直交射影行列である）；$i \neq j$ ならば $P_i P_j = O$ （異空間への射影は互いに直交するため、連続して射影すると零行列になる）；$P_1 + P_2 + \dots + P_k = I$ （すべての固有空間への射影を足し合わせると、元の空間全体を覆う恒等変換（完全性の関係）になる）)
  - Proof (対称行列 $A$ の重複を込めた固有値を並べた対角行列を $\Lambda$、対応する正規直交な固有ベクトルを列とする直交行列を $Q = (\boldsymbol{q}_1, \boldsymbol{q}_2, \dots, \boldsymbol{q}_n)$ とする)
  - Example 13.1-1 (2次の実対称行列のスペクトル分解：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の固有値は $3,\ 1$ であり、対応する単位固有ベクトルは $(1,1)^T/\sqrt{2}$、$(1,-1)^T/\sqrt{2}$ である。したがって $P_1=\frac{1}{2}\begin{pmatrix}1\\1\end{pmatrix}\begin{pmatrix}1&1\end{pmatrix}=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix},\qquad P_2=\frac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ となる。実際、$3P_1+1\cdot P_2=\dfrac{1}{2}\begin{pmatrix}3+1&3-1\\3-1&3+1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}=A$ と成分が一致する)
  - Example 13.1-2 (重複固有値をもつ場合：$A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ の固有値は $2$（固有ベクトル $(1,1,1)^T$）と $-1$（重複度 $2$）である。全成分が $1$ の行列を $J$ とすると、固有値 $2$ の固有空間への射影は $P_1=\dfrac{1}{3}J$ である。固有値 $-1$ の固有空間は $(1,1,1)^T$ の直交補空間（2次元）であるから、その射影は $P_2=I-P_1$ である。実際 $2P_1+(-1)P_2 = 2P_1-(I-P_1) = 3P_1-I = J-I = A$ となる。重複固有値 $-1$ に対する $P_2$ は階数 $2$ の射影行列であり、固有ベクトルの選び方によらず定まる)

- **2. 一意性と射影の公式**
  - Proposition 13.1-1 (スペクトル分解の一意性：ある行列 $A$ が、互いに異なるスカラー $\mu_1, \dots, \mu_m$ と、性質 1~3（$P_i^2 = P_i, P_i P_j = O, \sum P_i = I$）を満たす零でない対称行列の組 $P_1', \dots, P_m'$ を用いて $A = \sum_{i=1}^m \mu_i P_i'$ と書けたと仮定する。このとき、$\mu_i$ は必ず $A$ の固有値（その全体）と一致し、対応する $P_i'$ はその固有空間への直交射影になり、分解はスペクトル分解と完全に一致する)
  - Proof ($j$ を一つ選び、$\displaystyle A=\sum_i\mu_iP_i'$ の両辺に右から $P_j'$ を掛ける。$P_i'P_j'=O$（$i\neq j$）、$P_j'^2=P_j'$ より $AP_j'=\mu_jP_j'$ を得る)
  - Example 13.1-3 (射影の性質の確認：Example 13.1-1 の $P_1=\dfrac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$、$P_2=\dfrac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ について確認する。$P_1P_2=\dfrac{1}{4}\begin{pmatrix}1-1&-1+1\\1-1&-1+1\end{pmatrix}=O$、$P_1+P_2=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I$、$P_1^2=\dfrac{1}{4}\begin{pmatrix}2&2\\2&2\end{pmatrix}=P_1$ である。これらは Proposition 13.1-1 の仮定を満たし、$A=3P_1+P_2$ は $A$ のスペクトル分解である)
  - Proposition 13.1-2 (射影の多項式表示：実対称行列 $A$ の相異なる固有値を $\lambda_1,\dots,\lambda_k$ とすると、固有空間 $W(\lambda_i)$ への直交射影は $P_i=\prod_{j\neq i}\frac{A-\lambda_jI}{\lambda_i-\lambda_j}$ で与えられる)
  - Proof (右辺の行列を $M_i$ とおく)
  - Example 13.1-4 (多項式表示による射影の計算：Example 13.1-1 の $A$ では $\lambda_1=3$、$\lambda_2=1$ であるから、$P_1=\dfrac{A-1\cdot I}{3-1}=\dfrac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$ となり、Example 13.1-1 の $P_1$ に一致する。同様に $P_2=\dfrac{A-3I}{1-3}=\dfrac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ である)
  - Remark (「スペクトル（Spectrum）」の語源：「スペクトル」とは、元々は光の波長（色）の成分を分解したものです（プリズムを通した虹や、元素の輝線スペクトルなど）。行列の「スペクトル分解」も、これと全く同じ発想です)

### §13.2 正規行列のユニタリ対角化
**内容:** 正規行列のスペクトル定理とユニタリ対角化

- **1. 正規行列のスペクトル分解**
  - Theorem 13.2-1 (正規行列のスペクトル分解：$n \times n$ の複素行列 $A$ について、次の3つは同値である。 $A$ は正規行列である（$AA^* = A^*A$）。；$A$ はユニタリ行列によって対角化可能である。すなわち $A = U \Lambda U^*$ （$U$ はユニタリ行列、$\Lambda$ は複素数を対角成分に持つ対角行列）と書ける。； $A$ は直交射影（エルミート射影とも言う）$P_1, \dots, P_k$ の線形結合としてスペクトル分解できる。 $A = \sum_{i=1}^k \lambda_i P_i$ （ここで $\lambda_i$ は互いに異なる複素固有値で、$P_i$ たちは $P_i^2 = P_i = P_i^*$、$P_i P_j = O$、$\sum P_i = I$ を満たす）)
  - Proof (Chapter 11のTheorem 11.4-1により 1 $\iff$ 2 は既に証明済みであるため、ここでは 2 $\implies$ 3 と 3 $\implies$ 1 を示す。 2 $\implies$ 3 の証明： $A = U \Lambda U^*$ と書けるとする)
  - Example 13.2-1 (複素固有値をもつ正規行列：$A=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ は $AA^*=A^*A=2I$ を満たす正規行列である。特性方程式は $(1-\lambda)^2+1=0$ で、固有値は $1\pm i$ である。$1+i$ の単位固有ベクトルは $(1,i)^T/\sqrt{2}$、$1-i$ のそれは $(1,-i)^T/\sqrt{2}$ であり $P_1=\frac{1}{2}\begin{pmatrix}1&-i\\i&1\end{pmatrix},\qquad P_2=\frac{1}{2}\begin{pmatrix}1&i\\-i&1\end{pmatrix}$ となる。$(1+i)P_1+(1-i)P_2$ の成分は、$(1,1)$ 成分が $\frac{1}{2}\{(1+i)+(1-i)\}=1$、$(1,2)$ 成分が $\frac{1}{2}\{(1+i)(-i)+(1-i)i\}=\frac{1}{2}\{(1-i)+(1+i)\}=1$、$(2,1)$ 成分が $\frac{1}{2}\{(1+i)i+(1-i)(-i)\}=-1$、$(2,2)$ 成分が $1$ であり、$A$ に一致する)

- **2. 随伴のスペクトル分解と応用**
  - Proposition 13.2-1 (随伴のスペクトル分解と固有値の特徴づけ：正規行列 $\displaystyle A=\sum_i\lambda_iP_i$ に対して $\displaystyle A^*=\sum_i\overline{\lambda_i}P_i$ である。したがって、$A$ がエルミート行列であることと固有値がすべて実数であることは同値であり、$A$ がユニタリ行列であることとすべての固有値の絶対値が $1$ であることは同値である)
  - Proof ($P_i^*=P_i$ であるから、両辺の随伴をとって $\displaystyle A^*=\sum_i\overline{\lambda_i}P_i$ を得る)
  - Example 13.2-2 (随伴の計算：Example 13.2-1 の $A$ について、$A^*=(1-i)P_1+(1+i)P_2$ の成分を計算すると、$(1,2)$ 成分は $\frac{1}{2}\{(1-i)(-i)+(1+i)i\}=-1$、$(2,1)$ 成分は $\frac{1}{2}\{(1-i)i+(1+i)(-i)\}=1$、対角成分は $1$ であるから $A^*=\begin{pmatrix}1&-1\\1&1\end{pmatrix}$ となる。これは $A$ が実行列であるので $A^T$ に等しい)
  - Remark (正規行列に対するスペクトル分解の効用：スペクトル分解を用いると、正規行列の随伴、べき乗、関数は、どれも固有値に対する同じ演算に帰着されます。例えば、随伴をとることは固有値の複素共役をとることに、$m$ 乗することは固有値を $m$ 乗することに対応します)

### §13.3 行列関数の定義と計算
**内容:** スペクトル分解を用いた行列関数の定義と計算例

- **1. 行列関数の定義と計算**
  - Definition 13.3-1 (スペクトル分解による行列関数：実対称行列（または正規行列） $A$ がスペクトル分解 $\displaystyle A = \sum_{i=1}^k \lambda_i P_i$ を持つとする。この行列のすべての固有値 $\lambda_1, \dots, \lambda_k$ の上で定義された任意のスカラー関数 $f(x)$ に対して、行列関数 $f(A)$ を次のように定義する。 $f(A) = \sum_{i=1}^k f(\lambda_i) P_i$ つまり、関数 $f$ の効果を「射影行列 $P_i$ はそのまま保ち、各固有空間のスケール因子（固有値）の部分だけに適用する」という定義である。スペクトル分解は一意である（Proposition 13.1-1）ので、$f(A)$ は分解の取り方によらずただ一つに定まる)
  - Example 13.3-1 (行列の指数関数：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ のスペクトル分解は $A=3P_1+1\cdot P_2$（$P_1=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$、$P_2=\frac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$）であるから $e^A=e^3P_1+e^1P_2=\frac{1}{2}\begin{pmatrix}e^3+e&e^3-e\\e^3-e&e^3+e\end{pmatrix}$ となる。無限級数 $\displaystyle \sum_m A^m/m!$ を直接計算することなく、有限個の行列の和として成分が求まる)
  - Example 13.3-2 (行列の平方根：$A=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ の固有値は $9$（固有ベクトル $(1,1)^T$）と $1$（固有ベクトル $(1,-1)^T$）であり、$A=9P_1+1\cdot P_2$（$P_1,P_2$ は Example 13.3-1 と同じ）である。$f(x)=\sqrt{x}$ とすると $\sqrt{A}=3P_1+1\cdot P_2=\frac{1}{2}\begin{pmatrix}3+1&3-1\\3-1&3+1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ となる。確認すると、$\begin{pmatrix}2&1\\1&2\end{pmatrix}^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}=A$ である)

- **2. 行列関数の性質**
  - Proposition 13.3-1 (行列関数の代数的性質：$\displaystyle A=\sum_{i=1}^k\lambda_iP_i$ を実対称行列（または正規行列）のスペクトル分解とし、$f,g$ を固有値の上で定義された関数とする。このとき、$(f+g)(A)=f(A)+g(A)$、$(fg)(A)=f(A)g(A)$ が成り立ち、$f(A)$ の固有値は $A$ の固有値 $\lambda$ に対する $f(\lambda)$（重複度も同じ）である。特に $\det e^A=e^{\mathrm{tr}A}$ が成り立つ)
  - Proof (和については定義から直ちに従う。積については、$P_iP_j=\delta_{ij}P_i$ より $f(A)g(A) = \sum_{i,j}f(\lambda_i)g(\lambda_j)P_iP_j = \sum_if(\lambda_i)g(\lambda_i)P_i = (fg)(A)$ である)
  - Example 13.3-3 (行列式とトレースの関係：Example 13.3-1 の $e^A$ について、固有値は $e^3,\ e^1$ であるから $\det e^A=e^3\cdot e^1=e^4$ である。一方 $\mathrm{tr}A=2+2=4$ より $e^{\mathrm{tr}A}=e^4$ であり、Proposition 13.3-1 の $\det e^A=e^{\mathrm{tr}A}$ と一致する。成分から直接計算しても、$\dfrac{1}{4}\{(e^3+e)^2-(e^3-e)^2\}=\dfrac{1}{4}\cdot 4e^4=e^4$ である)
  - Remark (行列関数と線形微分方程式：スカラー関数の恒等式は、行列関数にも引き継がれます。例えば $\sin^2x+\cos^2x=1$ から、Proposition 13.3-1 と $\displaystyle \sum_iP_i=I$ により、次が従います)

### §13.4 正定値行列と行列の平方根
**内容:** 半正定値行列の平方根の存在と一意性

- **1. 半正定値行列の平方根**
  - Theorem 13.4-1 (半正定値行列の平方根の存在と一意性：$n \times n$ の実対称（またはエルミート）行列 $A$ が半正定値（固有値がすべて $\geq 0$）であるとする。このとき、以下の性質を満たす半正定値行列 $R$ がただ一つ（一意に）存在する。 $R^2 = A$ この唯一の行列 $R$ を、$A$ の平方根と呼び、$R = \sqrt{A}$ あるいは $R = A^{1/2}$ と書く。さらに、$A$ が正定値（固有値がすべて $> 0$）であれば、$R$ もまた正定値行列となる)
  - Proof (証明は「存在の証明（行列関数による構成）」と「一意性の証明」の2段階に分かれる)
  - Example 13.4-1 (正定値行列の平方根：$A=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ は固有値 $9,\ 1$ がともに正であるから正定値であり、Example 13.3-2 より $\sqrt{A}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$（固有値 $3,\ 1$）は正定値である。$-\sqrt{A}$ も $(-\sqrt{A})^2=A$ を満たすが、その固有値は $-3,\ -1$ で半正定値ではないので、Theorem 13.4-1 の平方根とは異なる)
  - Example 13.4-2 (半正定値行列の平方根：$A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ の固有値は $2$（単位固有ベクトル $(1,1)^T/\sqrt{2}$）と $0$ であるから、$P_1=\dfrac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$ により $A=2P_1+0\cdot P_2$ である。したがって $\sqrt{A}=\sqrt{2}P_1+0\cdot P_2=\frac{\sqrt{2}}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$ となる。確認すると、$\dfrac{1}{2}\begin{pmatrix}2&2\\2&2\end{pmatrix}=A$ である)

- **2. 半正定値行列の特徴づけ**
  - Proposition 13.4-1 (半正定値行列の特徴づけ：実対称行列 $A$ が半正定値であることは、ある実正方行列 $B$ により $A=B^TB$ と書けることと同値である。このとき、$A$ が正定値であることは $B$ が正則であることと同値である)
  - Proof ($A$ が半正定値なら、Theorem 13.4-1 の $B=\sqrt{A}$ は対称行列であるから $B^TB=B^2=A$ である)
  - Example 13.4-3 ($B^TB$ の正定値性：$B=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ は $\det B=1\neq 0$ で正則であるから、$B^TB=\begin{pmatrix}1&0\\1&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ は正定値である。実際、行列式は $1$、トレースは $3$ でともに正であり、固有値の積と和がともに正であるから、固有値は両方とも正である)
  - Remark (なぜ一意性が重要なのか？（極分解への布石：「行列 $A$ が与えられたら、ただ一つの正のルート行列 $\sqrt{A}$ を安全に作ることができる」という事実は、理論・応用の両面で重要な性質です)

---

## Chapter 14: 特異値分解（SVD）
**テーマ:** 特異値・特異ベクトル、低ランク近似、擬逆行列、極分解

### §14.1 特異値分解の定義と存在
**内容:** 任意の行列の特異値分解の存在とその意義

- **1. 特異値・特異ベクトル**
  - Definition 14.1-1 (特異値・左特異ベクトル・右特異ベクトル / Singular Value, Left/Right Singular Vector：$A$ を $m\times n$ 実行列とする。$A^TA$ は $n\times n$ の実対称半正定値行列であるから、その固有値は大きい順に $\lambda_1\geq\lambda_2\geq\dots\geq\lambda_n\geq 0$ と並べられる。$\sigma_i=\sqrt{\lambda_i}$ を $A$ の特異値（Singular Value）と呼ぶ。また、対応する正規直交な固有ベクトル $\boldsymbol{v}_1,\dots,\boldsymbol{v}_n$ を右特異ベクトル（Right Singular Vector）、$\sigma_i>0$ に対して $\boldsymbol{u}_i=A\boldsymbol{v}_i/\sigma_i$ を左特異ベクトル（Left Singular Vector）と呼ぶ)
  - Example 14.1-1 (特異値と固有値の違い：$A=\begin{pmatrix}3&0\\0&-2\end{pmatrix}$ の固有値は $3,\ -2$ であり、負の値も含む。一方 $A^TA=\mathrm{diag}(9,4)$ の固有値は $9,\ 4$ であるから、特異値は $\sigma_1=3$、$\sigma_2=2$ であり、常に非負である)

- **2. 特異値分解**
  - Definition 14.1-2 (特異値分解 / Singular Value Decomposition, SVD：$m \times n$ 実行列 $A$ に対し、次のような直交行列 $U$ ($m \times m$)、直交行列 $V$ ($n \times n$)、および対角成分に特異値が並ぶ $m \times n$ 行列 $\Sigma$ への分解を特異値分解という。 $A = U \Sigma V^T$ ここで、$\Sigma$ は次のように定義される非対角成分がすべて $0$ の行列である。特異値を大きい順に $\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0$ ($r = \mathrm{rank}(A)$) とすると、 $\Sigma = \begin{pmatrix} D & O \\ O & O \end{pmatrix}, \quad D = \mathrm{diag}(\sigma_1, \dots, \sigma_r)$ と表される)
  - Example 14.1-2 (対角行列の特異値分解：$A=\begin{pmatrix}3&0\\0&-2\end{pmatrix}$ では、$U=\mathrm{diag}(1,-1)$、$\Sigma=\mathrm{diag}(3,2)$、$V=I$ とすると $U\Sigma V^T=\mathrm{diag}(3,-2)=A$ となり、これが特異値分解である。負の固有値は $U$ の符号に吸収される)
  - Theorem 14.1-1 (任意の実行列の特異値分解の存在：任意の $m\times n$ 実行列 $A$ は特異値分解 $A=U\Sigma V^T$ をもつ。ここで $U$ は $m\times m$ 直交行列、$V$ は $n\times n$ 直交行列であり、$\Sigma$ は $(i,i)$ 成分が特異値 $\sigma_i$（$\sigma_1\geq\dots\geq\sigma_r>0$、$r=\mathrm{rank}\,A$）、その他の成分が $0$ の $m\times n$ 行列である)
  - Proof (行列 $A^T A$ は $n \times n$ の実対称行列である。スペクトル定理（Theorem 11.3-1）より、$A^T A$ は直交行列 $V$ を用いて直交対角化可能である)
  - Example 14.1-3 (2行3列の行列の特異値分解：$m \neq n$ の例として、 $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$ の特異値分解を考える。まず $A^T A$ を計算する。 $A^T A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 1 \end{pmatrix}$ $A^T A$ の固有方程式 $\det(A^T A - \lambda I) = 0$ を解くと、 $\lambda = 3, 1, 0$ となる。よって、特異値は $\sigma_1 = \sqrt{3}, \sigma_2 = 1$ であり、$\Sigma$ は次のようになる)
  - Example 14.1-4 (階数1の行列：$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ について $A^TA=A^2=\begin{pmatrix}5&10\\10&20\end{pmatrix}$ であり、トレース $25$、行列式 $0$ より固有値は $25,\ 0$ である。したがって特異値は $\sigma_1=5$ のみ（$\sigma_2=0$）である。$\lambda_1=25$ の単位固有ベクトルは $\boldsymbol{v}_1=(1,2)^T/\sqrt{5}$ であり、$\boldsymbol{u}_1=A\boldsymbol{v}_1/5=(5,10)^T/(5\sqrt{5})=(1,2)^T/\sqrt{5}$ となる。よって $A=5\boldsymbol{u}_1\boldsymbol{v}_1^T=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ と一致する)

- **3. 特異値と階数**
  - Proposition 14.1-1 (階数と特異値：実行列 $A$ の階数は、非零の特異値の個数に等しい)
  - Proof (まず $\ker(A^TA)=\ker A$ を示す。$A\boldsymbol{x}=\boldsymbol{0}$ なら $A^TA\boldsymbol{x}=\boldsymbol{0}$ である)
  - Example 14.1-5 (階数の確認：Example 14.1-4 の $A$ は非零特異値が $\sigma_1=5$ の1個だけであり、実際に $\mathrm{rank}\,A=1$（第2行は第1行の2倍）である)
  - Remark (特異値と固有値の違い：$A$ が実対称行列なら、$A^TA = A^2$ の固有値は $\lambda_i^2$ なので、特異値は固有値の絶対値 $|\lambda_i|$ に一致します。しかし、対称でない行列では、両者はまったく違うことがあります)

### §14.2 特異値の計算と幾何的意味
**内容:** 特異値の計算方法、幾何学的な解釈

- **1. 計算方法**
  - Proposition 14.2-1 (特異値と固有値の関係：行列 $A \in \mathbb{R}^{m \times n}$ の特異値分解を $A = U \Sigma V^T$ とするとき、非ゼロの特異値 $\sigma_i$ の2乗 $\sigma_i^2$ は、対称行列 $A^T A$ および $AA^T$ の非ゼロの固有値と一致する)
  - Proof (まず $A^T A$ について考える。$A = U \Sigma V^T$ を代入すると、 $A^T A = (U \Sigma V^T)^T (U \Sigma V^T) = V \Sigma^T U^T U \Sigma V^T$ $U$ は直交行列なので $U^T U = I$ である)
  - Example 14.2-1 (黄金比に関わる特異値：$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ について $A^TA=\begin{pmatrix}1&0\\1&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ であり、特性方程式は $\lambda^2-3\lambda+1=0$ より $\lambda=\dfrac{3\pm\sqrt{5}}{2}$ である。$\left(\dfrac{1+\sqrt{5}}{2}\right)^2=\dfrac{3+\sqrt{5}}{2}$、$\left(\dfrac{\sqrt{5}-1}{2}\right)^2=\dfrac{3-\sqrt{5}}{2}$ であるから、特異値は $\sigma_1=\dfrac{1+\sqrt{5}}{2}$（黄金比）、$\sigma_2=\dfrac{\sqrt{5}-1}{2}$（その逆数）である。積は $\sigma_1\sigma_2=1=|\det A|$ となる)
  - Example 14.2-2 (特異値分解の完全な計算：$A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ について $A^TA=\begin{pmatrix}25&20\\20&25\end{pmatrix}$ であり、固有値は $45,\ 5$（固有ベクトル $(1,1)^T$、$(1,-1)^T$）である。よって特異値は $\sigma_1=3\sqrt{5}$、$\sigma_2=\sqrt{5}$ で、右特異ベクトルは $\boldsymbol{v}_1=(1,1)^T/\sqrt{2}$、$\boldsymbol{v}_2=(1,-1)^T/\sqrt{2}$ である。左特異ベクトルは $\boldsymbol{u}_1=A\boldsymbol{v}_1/\sigma_1=(3,9)^T/(\sqrt{2}\cdot 3\sqrt{5})=(1,3)^T/\sqrt{10}$、$\boldsymbol{u}_2=A\boldsymbol{v}_2/\sigma_2=(3,-1)^T/(\sqrt{2}\cdot\sqrt{5})=(3,-1)^T/\sqrt{10}$ となり、$\boldsymbol{u}_1\cdot\boldsymbol{u}_2=(3-3)/10=0$ で直交している。したがって $A=\frac{1}{\sqrt{10}}\begin{pmatrix}1&3\\3&-1\end{pmatrix}\begin{pmatrix}3\sqrt{5}&0\\0&\sqrt{5}\end{pmatrix}\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ である)

- **2. 幾何的解釈**
  - Remark (特異値分解の幾何的解釈：特異値分解 $A = U \Sigma V^T$ はベクトル $\bm{x}$ に対する行列 $A$ の作用 $A\bm{x}$ を3つのステップに分解できることを示しています。回転（直交変換） $V^T$：最初に $V^T$ が作用します)
  - Proposition 14.2-2 (特異値と最大伸縮率：$A$ を $m\times n$ 実行列、$\sigma_1\geq\dots\geq\sigma_n\geq 0$ を $A^TA$ の固有値の非負平方根とする。このとき、$\|\boldsymbol{x}\|=1$ の範囲で $\|A\boldsymbol{x}\|$ の最大値は $\sigma_1$、最小値は $\sigma_n$ である)
  - Proof ($\|A\boldsymbol{x}\|^2=\boldsymbol{x}^T(A^TA)\boldsymbol{x}$ であり、$A^TA$ は実対称行列である)
  - Example 14.2-3 (最大伸縮率の確認：Example 14.2-2 の $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ に対し、$\boldsymbol{x}=\boldsymbol{v}_1=(1,1)^T/\sqrt{2}$ とすると $A\boldsymbol{x}=(3,9)^T/\sqrt{2}$ であり、$\|A\boldsymbol{x}\|=\sqrt{(9+81)/2}=\sqrt{45}=3\sqrt{5}=\sigma_1$ となる)

### §14.3 低ランク近似とエッカート＝ヤングの定理
**内容:** フロベニウスノルムによる最良低ランク近似

- **1. フロベニウスノルム**
  - Definition 14.3-1 (フロベニウスノルム：$m \times n$ の実行列 $A = (a_{ij})$ に対して、その成分の二乗和の平方根をフロベニウスノルム ($\text{Frobenius norm}$) と呼び、$\|A\|_F$ と表す。 $\|A\|_F = \sqrt{\sum_{i=1}^m \sum_{j=1}^n a_{ij}^2}$ また、フロベニウスノルムはトレース ($\mathrm{Tr}$) を用いて次のように表すこともできる。 $\|A\|_F = \sqrt{\mathrm{Tr}(A^T A)} = \sqrt{\mathrm{Tr}(A A^T)}$)
  - Example 14.3-1 (フロベニウスノルムの計算：$A=\begin{pmatrix}1&2\\2&0\end{pmatrix}$ について $\|A\|_F^2=1+4+4+0=9$ であるから、$\|A\|_F=3$ である)
  - Proposition 14.3-1 (フロベニウスノルムと特異値：$\displaystyle \|A\|_F^2=\sum_i\sigma_i^2$、すなわち $\|A\|_F$ は特異値の二乗和の平方根に等しい)
  - Proof ($\displaystyle \|A\|_F^2=\sum_{i,j}a_{ij}^2$ は $A^TA$ の対角成分の和、すなわち $\mathrm{tr}(A^TA)$ に等しい)
  - Example 14.3-2 (二乗和の確認：Example 14.2-2 の $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ では、$\|A\|_F^2=9+0+16+25=50$ であり、特異値 $3\sqrt{5},\ \sqrt{5}$ について $(3\sqrt{5})^2+(\sqrt{5})^2=45+5=50$ と一致する)

- **2. エッカート＝ヤングの定理**
  - Theorem 14.3-1 (エッカート＝ヤングの定理 / Eckart-Young Theorem：ランク $r$ の行列 $A \in \mathbb{R}^{m \times n}$ の特異値分解を次のように表す。 $A = U \Sigma V^T = \sum_{i=1}^r \sigma_i \bm{u}_i \bm{v}_i^T$ ここで $\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0$ は特異値、$\bm{u}_i, \bm{v}_i$ はそれぞれ左、右特異ベクトルである。ある整数 $k$ ($1 \leq k < r$) を与えたとき、ランクが $k$ 以下の任意の行列 $B$ の中で、フロベニウスノルムに関する距離 $\|A - B\|_F$ を最小にする行列 $A_k$ は、次のように特異値分解を第 $k$ 項までで打ち切ったものである。 $A_k = \sum_{i=1}^k \sigma_i \bm{u}_i \bm{v}_i^T$ そして、そのときの最小二乗誤差は次のように与えられる。 $\min_{\mathrm{rank}(B) \leq k} \|A - B\|_F^2 = \|A - A_k\|_F^2 = \sum_{i=k+1}^r \sigma_i^2$)
  - Proof ($A$ の $n$ 個の特異値を $\sigma_1\geq\dots\geq\sigma_n\geq 0$（$j>r$ では $\sigma_j=0$）とし、$\boldsymbol{v}_1,\dots,\boldsymbol{v}_n$ を対応する右特異ベクトルとする。まず $A_k$ の誤差を求める)
  - Example 14.3-3 (階数1近似：Example 14.2-2 の $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ の階数1近似は、$\sigma_1=3\sqrt{5}$、$\boldsymbol{u}_1=(1,3)^T/\sqrt{10}$、$\boldsymbol{v}_1=(1,1)^T/\sqrt{2}$ より $A_1=\sigma_1\boldsymbol{u}_1\boldsymbol{v}_1^T=\frac{3\sqrt{5}}{\sqrt{20}}\begin{pmatrix}1&1\\3&3\end{pmatrix}=\frac{3}{2}\begin{pmatrix}1&1\\3&3\end{pmatrix}$ である。このとき $A-A_1=\begin{pmatrix}3/2&-3/2\\-1/2&1/2\end{pmatrix}$ であり、$\|A-A_1\|_F^2=\dfrac{9}{4}+\dfrac{9}{4}+\dfrac{1}{4}+\dfrac{1}{4}=5=\sigma_2^2$ と Theorem 14.3-1 の誤差に一致する)
  - Remark (特異値分解の級数展開形：定理中に出てきた行列の和の形 $A = \sum_{i=1}^r \sigma_i \bm{u}_i \bm{v}_i^T$ を考えると、$\bm{u}_i \bm{v}_i^T$ は「縦ベクトル $\times$ 横ベクトル」という形をしており、これは階数が $1$ の行列（ランク1行列）です)

### §14.4 ムーア＝ペンローズ擬逆行列
**内容:** 擬逆行列の定義、最小二乗解への応用

- **1. 擬逆行列の定義**
  - Definition 14.4-1 (ムーア＝ペンローズ擬逆行列：$m \times n$ の実行列 $A$ の特異値分解を $A = U \Sigma V^T$ とする（$\mathrm{rank}(A) = r$）。このとき、$A$ のムーア＝ペンローズ擬逆行列（単に擬逆行列とも言う） $A^+$ は、次のように定義される $n \times m$行列である。 $A^+ = V \Sigma^+ U^T$ ここで、$\Sigma^+$ は $\Sigma$ の転置の形（$n \times m$）をした行列で、$\Sigma$ の非ゼロの特異値 $\sigma_i$ の部分を非ゼロの逆数 $\sigma_i^{-1}$ に置き換えた対角行列である。すなわち、 $\Sigma = \begin{pmatrix} D & O \\ O & O \end{pmatrix} \quad (D = \mathrm{diag}(\sigma_1, \dots, \sigma_r))$ に対して、$\Sigma^+$ は $\Sigma^+ = \begin{pmatrix} D^{-1} & O \\ O & O \end{pmatrix} \quad (D^{-1} = \mathrm{diag}(\sigma_1^{-1}, \dots, \sigma_r^{-1}))$ となる。（ブロック行列のサイズは転置に従う。）)
  - Example 14.4-1 (正則行列の擬逆行列：$A=\begin{pmatrix}3&0\\0&-2\end{pmatrix}$ の特異値分解は $U=\mathrm{diag}(1,-1)$、$\Sigma=\mathrm{diag}(3,2)$、$V=I$ である。$\Sigma^+=\mathrm{diag}(1/3,1/2)$ より $A^+=V\Sigma^+U^T=\mathrm{diag}(1/3,-1/2)$ であり、これは $A^{-1}$ に等しい)
  - Example 14.4-2 (階数1の行列の擬逆行列：$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}=5\boldsymbol{u}\boldsymbol{v}^T$（$\boldsymbol{u}=\boldsymbol{v}=(1,2)^T/\sqrt{5}$）では $\Sigma^+$ の非零成分は $1/5$ のみであるから $A^+=\frac{1}{5}\boldsymbol{v}\boldsymbol{u}^T=\frac{1}{25}\begin{pmatrix}1&2\\2&4\end{pmatrix}$ となる。$A$ は正則でないので逆行列は存在しないが、擬逆行列は定まる)
  - Proposition 14.4-1 (ムーア＝ペンローズの4条件：擬逆行列 $A^+$ は次の4条件を満たす。 $AA^+A=A$；$A^+AA^+=A^+$；$(AA^+)^T=AA^+$；$(A^+A)^T=A^+A$)
  - Proof ($A=U\Sigma V^T$、$A^+=V\Sigma^+U^T$ を代入し、$U^TU=I$、$V^TV=I$ を用いる)
  - Example 14.4-3 (4条件の確認：Example 14.4-2 の $A$ では $A^2=\begin{pmatrix}5&10\\10&20\end{pmatrix}=5A$ であるから $A^3=25A$ である。$A^+=\dfrac{1}{25}A$ より $AA^+A=\dfrac{1}{25}A^3=\dfrac{25A}{25}=A$ となり、第1条件が成り立つ)

- **2. 最小二乗解**
  - Proposition 14.4-2 (擬逆行列による最小二乗解の表現：線形方程式系 $A\bm{x} = \bm{b}$ が解を持たない（過剰決定系）場合の最小二乗解、すなわち誤差の二乗ノルム $\|A\bm{x} - \bm{b}\|^2$ を最小にする $\bm{x}$ のうち、さらにノルム $\|\bm{x}\|$ が最小となるもの（最小ノルム最小二乗解）は、擬逆行列を用いて次のように一意に表される。 $\hat{\bm{x}} = A^+ \bm{b}$ さらに $A$ が列フルランク（$m\geq n$ かつ $\mathrm{rank}\,A=n$）のとき、$A^+=(A^TA)^{-1}A^T$ である)
  - Proof (最小化すべき目的関数は $\|A\bm{x} - \bm{b}\|^2$ である)
  - Example 14.4-4 (平均の最小二乗解：$A=\begin{pmatrix}1\\1\\1\end{pmatrix}$、$\boldsymbol{b}=(1,2,3)^T$ とする。$A^TA=3$ より特異値は $\sqrt{3}$、$\boldsymbol{v}=(1)$、$\boldsymbol{u}=(1,1,1)^T/\sqrt{3}$ であり、$A^+=\dfrac{1}{\sqrt{3}}\cdot\dfrac{1}{\sqrt{3}}(1,1,1)=\dfrac{1}{3}(1,1,1)$ である。したがって $x=A^+\boldsymbol{b}=\dfrac{1+2+3}{3}=2$ となり、$\boldsymbol{b}$ の成分の平均値が最小二乗解となる)
  - Remark (逆行列との関係：もし行列 $A$ が $n \times n$ の正則行列だった場合、$r = n$ であり特異値はすべて非ゼロになります)

### §14.5 極分解
**内容:** 行列の回転成分と伸縮成分への分解と特異値分解からの導出

- **1. 極分解定理**
  - Theorem 14.5-1 (極分解定理 / Polar Decomposition：任意の $n\times n$ 実行列 $A$ は、直交行列 $Q$ と半正定値対称行列 $S=\sqrt{A^TA}$ により $A=QS$ と書ける（右極分解）)
  - Proof ($A$ の特異値分解を $A=U\Sigma V^T$ とする（$A$ は正方行列であるから $U,\Sigma,V$ はすべて $n\times n$）。$V^TV=I$ を挿入して $A=(UV^T)(V\Sigma V^T)$ と書き、$Q=UV^T$、$S=V\Sigma V^T$ とおく)
  - Example 14.5-1 (2次正方行列の極分解：$A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ の $A^TA=\begin{pmatrix}25&20\\20&25\end{pmatrix}$ の固有値 $45,\ 5$ と射影 $P_1=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$、$P_2=\frac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ により、$S=\sqrt{A^TA}=3\sqrt{5}P_1+\sqrt{5}P_2=\sqrt{5}\begin{pmatrix}2&1\\1&2\end{pmatrix}$ である（$S^2=5\begin{pmatrix}5&4\\4&5\end{pmatrix}=A^TA$ を確認できる）。$S^{-1}=\dfrac{1}{3\sqrt{5}}\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$ より $Q=AS^{-1}=\frac{1}{3\sqrt{5}}\begin{pmatrix}6&-3\\3&6\end{pmatrix}=\frac{1}{\sqrt{5}}\begin{pmatrix}2&-1\\1&2\end{pmatrix}$ となる。列ベクトル $(2,1)^T/\sqrt{5}$、$(-1,2)^T/\sqrt{5}$ は正規直交であるから、$Q$ は直交行列である)
  - Example 14.5-2 (回転と拡大：$A=\begin{pmatrix}0&-3\\3&0\end{pmatrix}$ では $A^TA=9I$ であるから $S=3I$ であり、$Q=AS^{-1}=\dfrac{1}{3}A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ は $90^\circ$ 回転である。すなわち $A$ は「$90^\circ$ 回転と $3$ 倍の拡大」の合成である)

- **2. 一意性と意味**
  - Proposition 14.5-1 (正則行列の極分解の一意性：$A$ が正則ならば、$S$ は正定値であり、極分解 $A=QS$ は一意である)
  - Proof ($\boldsymbol{x}\neq\boldsymbol{0}$ に対して $\boldsymbol{x}^TA^TA\boldsymbol{x}=\|A\boldsymbol{x}\|^2>0$ であるから $A^TA$ は正定値であり、Theorem 13.4-1 により $S=\sqrt{A^TA}$ も正定値（特に正則）である)
  - Example 14.5-3 (正則でない場合の非一意性：$A=\begin{pmatrix}0&0\\1&0\end{pmatrix}$ では $A^TA=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ より $S=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ である。$QS$ は $Q$ の第1列と零ベクトルを並べた行列であり、これが $A$ に等しいためには $Q$ の第1列が $(0,1)^T$ であればよい。第2列は第1列に直交する単位ベクトルであればよく、$\pm(1,0)^T$ のどちらでもよいので、$Q=\begin{pmatrix}0&\pm 1\\1&0\end{pmatrix}$ の2通りがあり、$Q$ は一意でない)
  - Remark (極分解の意味：連続体力学や画像処理などにおいて、行列 $A$ を「物体の変形」とみなすことがあります。極分解 $A = QS$ は、任意の線形な変形を次のように解釈できることを意味します)
