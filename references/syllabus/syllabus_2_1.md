# 2-1: 線形代数学II

**前提科目:** 1-1（線形代数学I）

## Chapter 1: ベクトル空間
**テーマ:** 公理的定義、部分空間、線形結合

### §1.1 ベクトル空間の定義
**内容:** 8つの公理の列挙と意味、スカラー体の役割

- **1. ベクトル空間の公理**
  - Definition 1.1-1 (ベクトル空間（線形空間、Vector Space）：体 $K$ 上の集合 $V$ に和とスカラー倍が定義され、結合法則・交換法則・零ベクトルの存在・逆ベクトルの存在・スカラー倍の結合法則・2つの分配法則・単位元の作用の8つの公理を満たすもの)
  - Example 1.1-1 ($\mathbb{R}^2$ における公理の確認：$\boldsymbol{u}=(1,2)$、$\boldsymbol{v}=(3,-1)$、$\boldsymbol{w}=(0,4)$、$c=2$ に対し $(\boldsymbol{u}+\boldsymbol{v})+\boldsymbol{w}$ と $\boldsymbol{u}+(\boldsymbol{v}+\boldsymbol{w})$ がともに $(4,5)$ になること、$c(\boldsymbol{u}+\boldsymbol{v})=c\boldsymbol{u}+c\boldsymbol{v}$ がともに $(8,2)$ になることの計算)
  - Example 1.1-2 (公理を満たさない例（逆ベクトルの欠如）：$\mathbb{R}^2$ の第1象限 $\{(x,y) \mid x \geq 0,\, y \geq 0\}$ は和と非負スカラー倍について閉じるが、$(1,1)$ の逆ベクトル $(-1,-1)$ を含まないため公理4を満たさないことの確認)
  - Example 1.1-3 (公理を満たさない例（分配法則の破れ）：$\mathbb{R}^2$ に通常の和と $c(a,b)=(ca,\,b)$ というスカラー倍を定めると、$(1+1)(1,1)=(2,1)$ に対し $1(1,1)+1(1,1)=(2,2)$ となり公理7が成り立たないことの計算)

- **2. 基本的な性質**
  - Proposition 1.1-1 (ベクトル空間の基本性質：零ベクトルの一意性、逆ベクトルの一意性、$0\boldsymbol{u}=\boldsymbol{0}$ と $c\boldsymbol{0}=\boldsymbol{0}$、$(-1)\boldsymbol{u}=-\boldsymbol{u}$)
  - Proof (公理のみを用いる；零ベクトルの一意性は2つの零ベクトルを互いに足して交換法則で比較する；$0\boldsymbol{u}=(0+0)\boldsymbol{u}$ に分配法則を用いて逆ベクトルを足す；逆ベクトルの一意性と $(-1)\boldsymbol{u}=-\boldsymbol{u}$ は $\boldsymbol{u}+(-1)\boldsymbol{u}=(1+(-1))\boldsymbol{u}=\boldsymbol{0}$ と一意性から従う)
  - Example 1.1-4 (多項式空間での確認：$p(x)=x^2+3x-2$ に対し $(-1)p(x)=-x^2-3x+2$ が $p$ の逆ベクトルであること、$0\cdot p(x)$ が零多項式であることの計算)

- **3. スカラー体の役割**
  - Remark (実数体 $\mathbb{R}$ 上の実ベクトル空間と複素数体 $\mathbb{C}$ 上の複素ベクトル空間；固有値を扱う際は実行列も $\mathbb{C}$ 上で考える必要がある；一般の体（有理数体、有限体）上でも同様の理論が成立する)
  - Example 1.1-5 (同じ集合でもスカラー体で性質が変わる例：$\mathbb{C}$ は $\mathbb{C}$ 上では $1$ ひとつで任意の元 $a+bi=(a+bi)\cdot 1$ と書けるが、$\mathbb{R}$ 上では $1$ と $i$ の2つが必要であることの確認)

### §1.2 ベクトル空間の例
**内容:** 数ベクトル空間、多項式空間、関数空間、行列空間

- **1. 数ベクトル空間と多項式空間**
  - Example 1.2-1 (数ベクトル空間 $\mathbb{R}^n$・$\mathbb{C}^n$：成分ごとの和とスカラー倍で公理を満たすこと；$\mathbb{C}^2$ では $i(1,i)=(i,-1)$ のように複素スカラー倍が使えることの計算)
  - Example 1.2-2 (多項式空間 $\mathbb{R}[x]_{\leq n}$：$p=2x^2+3x+1$、$q=-x^2+5$ に対し $p+q=x^2+3x+6$、$3p=6x^2+9x+3$ が再び $2$ 次以下の多項式であり、演算で閉じていることの確認)

- **2. 関数空間と行列空間**
  - Example 1.2-3 (連続関数空間 $C[a,b]$：$(f+g)(x)=f(x)+g(x)$ で和を定め、連続関数の和・定数倍が連続であることから演算で閉じること；$f=\sin x$、$g=x$ に対し $(2f-g)(x)=2\sin x-x$ の計算)
  - Example 1.2-4 (行列空間 $M_{m\times n}(\mathbb{R})$：$A=\begin{pmatrix}1&0\\2&3\end{pmatrix}$、$B=\begin{pmatrix}0&1\\-1&2\end{pmatrix}$ に対し $A+B$、$2A$ の計算；$M_n(\mathbb{R})$ では行列の積も定義されるがベクトル空間としては和とスカラー倍のみを用いる)

- **3. ベクトル空間でない例**
  - Example 1.2-5 (自然数の組 $\mathbb{N}^2$：$(1,1)$ の逆ベクトルが存在せず、$-1$ 倍が $\mathbb{N}^2$ に属さないためベクトル空間ではないことの確認)
  - Example 1.2-6 (ちょうど2次の多項式全体：$p=x^2+x$ と $q=-x^2+1$ の和 $x+1$ が1次となり集合に属さないため、和について閉じていないことの確認)
  - Remark (和とスカラー倍が定義できても、公理を1つでも満たさなければベクトル空間ではない；零ベクトルを含まない集合、和について閉じていない集合は典型的な反例)

### §1.3 部分空間の定義と判定
**内容:** 部分空間の3条件、判定手順

- **1. 部分空間の定義**
  - Definition 1.3-1 (部分空間（Subspace）：ベクトル空間 $V$ の空でない部分集合 $W$ が $V$ と同じ演算でそれ自身ベクトル空間となるもの)
  - Example 1.3-1 (自明な部分空間：$\{\boldsymbol{0}\}$ と $V$ 自身が $V$ の部分空間であることの確認)

- **2. 部分空間の判定条件**
  - Theorem 1.3-1 (部分空間の3条件による判定：$\boldsymbol{0}\in W$、和について閉じている、スカラー倍について閉じている)
  - Proof (結合法則・交換法則・分配法則は $V$ で成立するため $W$ に遺伝する；スカラー $-1$ 倍で逆ベクトルの存在が従い、零ベクトルの存在は条件1から従う)
  - Remark (判定では最初に零ベクトルを含むかを確認する；原点を通らない直線・平面は $0$ 倍で閉じず直ちに部分空間でないと判定できる)

- **3. 部分空間の例と非例**
  - Example 1.3-2 (原点を通る平面：$W=\{(x,y,z)\in\mathbb{R}^3 \mid 2x-3y+z=0\}$ が3条件を満たすことの確認)
  - Example 1.3-3 (反例（零ベクトルを含まない）：$W=\{(x,y,z) \mid x+y+z=1\}$ は $(0,0,0)\notin W$ であり部分空間でないことの確認)
  - Example 1.3-4 (反例（和について閉じない）：$W=\{(x,y)\in\mathbb{R}^2 \mid xy=0\}$ は $(1,0),(0,1)\in W$ だが和 $(1,1)\notin W$ となり部分空間でないことの確認)
  - Example 1.3-5 (行列空間の部分空間：$M_2(\mathbb{R})$ の対称行列全体 $\{A \mid A^T=A\}$ が部分空間であることの確認)

### §1.4 線形結合と生成系
**内容:** 線形結合の定義、生成される部分空間

- **1. 線形結合の定義**
  - Definition 1.4-1 (線形結合（Linear Combination）：$c_1\boldsymbol{v}_1+\dots+c_n\boldsymbol{v}_n$ の形のベクトル)
  - Example 1.4-1 (線形結合で表せるかの判定：$\boldsymbol{b}=(4,3,5)$ が $\boldsymbol{v}_1=(1,1,1)$、$\boldsymbol{v}_2=(1,2,3)$ の線形結合で書けるかを連立方程式 $c_1+c_2=4$、$c_1+2c_2=3$、$c_1+3c_2=5$ で調べ、第1・2式から $c_2=-1$、$c_1=5$ を得て第3式 $5-3=2\neq 5$ に矛盾するため書けないことの確認)

- **2. 生成系（スパン）**
  - Definition 1.4-2 (生成系・スパン（Span、張る部分空間）：$\boldsymbol{v}_1,\dots,\boldsymbol{v}_n$ のすべての線形結合の集合 $\mathrm{Span}\{\boldsymbol{v}_1,\dots,\boldsymbol{v}_n\}$)
  - Example 1.4-2 ($\mathbb{R}^3$ で $\mathrm{Span}\{(1,0,0),(0,1,0)\}$ は $xy$ 平面 $\{z=0\}$ であり、$(2,3,0)$ は含まれるが $(0,0,1)$ は含まれないことの確認)
  - Example 1.4-3 (冗長な生成系：$\mathrm{Span}\{(1,2),(2,4)\}$ は直線 $y=2x$ に一致し、2本のベクトルでも $\mathbb{R}^2$ を生成しないことの確認)

- **3. スパンの性質**
  - Proposition 1.4-1 (スパンは $\boldsymbol{v}_1,\dots,\boldsymbol{v}_n$ を含む最小の部分空間である)
  - Proof (Theorem 1.3-1 の3条件を線形結合の形で確認する；最小性は、これらを含む任意の部分空間が線形結合で閉じていることから従う)
  - Example 1.4-4 ($\mathrm{Span}\{\boldsymbol{v}_1,\boldsymbol{v}_2\}=\mathrm{Span}\{\boldsymbol{v}_1,\boldsymbol{v}_2,\boldsymbol{v}_1+\boldsymbol{v}_2\}$ の確認；追加したベクトルが既存の線形結合のためスパンが変わらない)

### §1.5 部分空間の和と直和
**内容:** 部分空間の共通部分、和空間の次元公式、直和の条件

- **1. 共通部分と和空間**
  - Definition 1.5-1 (部分空間の共通部分（Intersection）・和空間（Sum）：$W_1\cap W_2$ と $W_1+W_2=\{\boldsymbol{x}_1+\boldsymbol{x}_2 \mid \boldsymbol{x}_i\in W_i\}$)
  - Example 1.5-1 ($\mathbb{R}^3$ の $xy$ 平面 $U$ と $yz$ 平面 $W$：$U\cap W$ は $y$ 軸、$U+W=\mathbb{R}^3$ であることの確認；任意の $(a,b,c)=(a,b,0)+(0,0,c)$ と分解できる)
  - Proposition 1.5-1 (共通部分と和空間はともに部分空間である)
  - Proof (3条件を確認する；和空間は $\boldsymbol{x}_1+\boldsymbol{x}_2$ の形が和・スカラー倍で保たれることから従う)
  - Example 1.5-2 (和集合は一般に部分空間でない：$x$ 軸 $\cup$ $y$ 軸 は $(1,0)+(0,1)=(1,1)$ を含まないため和について閉じていないことの確認)

- **2. 次元定理**
  - Theorem 1.5-1 (和空間の次元定理：$\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)$；次元の厳密な定義は §2.4 で扱い、ここでは基底の個数として用いる)
  - Proof (共通部分の基底を $W_1$、$W_2$ の基底へ拡張し、合わせた集合が $W_1+W_2$ の基底となることを生成性と線形独立性で確認する)
  - Example 1.5-3 (Example 1.5-1 の確認：$\dim U+\dim W-\dim(U\cap W)=2+2-1=3=\dim\mathbb{R}^3$)

- **3. 直和**
  - Definition 1.5-2 (直和（Direct Sum）：$W_1+W_2$ の任意の元の分解 $\boldsymbol{x}=\boldsymbol{x}_1+\boldsymbol{x}_2$ が一意のとき $W_1\oplus W_2$ と書く)
  - Theorem 1.5-2 (直和の同値条件：分解の一意性、$W_1\cap W_2=\{\boldsymbol{0}\}$、$\dim(W_1+W_2)=\dim W_1+\dim W_2$ は互いに同値)
  - Proof (一意性から共通部分が零のみであること、共通部分が零のみなら2通りの分解の差が共通部分に入ること、次元定理から第3条件との同値を示す)
  - Example 1.5-4 (直和の例：$\mathbb{R}^2=\{x\text{ 軸}\}\oplus\{y\text{ 軸}\}$；$\mathbb{R}^3$ の平面 $x+y+z=0$ と直線 $\mathrm{Span}\{(1,1,1)\}$ の共通部分が零のみで $\mathbb{R}^3$ の直和分解となることの確認)
  - Example 1.5-5 (直和でない例：$\mathbb{R}^3$ の $xy$ 平面と $yz$ 平面は共通部分が $y$ 軸（零でない）であり、$(0,1,0)=(0,1,0)+\boldsymbol{0}=\boldsymbol{0}+(0,1,0)$ と分解が一意でないことの確認)

---

## Chapter 2: 線形独立・線形従属
**テーマ:** 厳密な定義、基底、次元

### §2.1 線形独立・線形従属の定義
**内容:** 線形独立と線形従属の定義と幾何学的意味

- **1. 定義**
  - Definition 2.1-1 (線形独立（一次独立、Linearly Independent）・線形従属（一次従属、Linearly Dependent）：$c_1\boldsymbol{v}_1+\dots+c_n\boldsymbol{v}_n=\boldsymbol{0}$ が $c_1=\dots=c_n=0$ のときに限り成り立つとき線形独立、そうでないとき線形従属)
  - Remark (定義の意味：線形従属とは、あるベクトルが他のベクトルの線形結合で表せる（他で代用できる）ことである)
  - Example 2.1-1 ($\mathbb{R}^3$ の3ベクトルの判定：$(1,0,0),(0,1,0),(1,1,0)$ は $1\cdot(1,0,0)+1\cdot(0,1,0)-1\cdot(1,1,0)=\boldsymbol{0}$ より線形従属；標準基底 $\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3$ は成分比較から線形独立)
  - Example 2.1-2 (多項式空間での判定：$1,x,x^2$ が線形独立であることを、$c_0+c_1x+c_2x^2=0$ が恒等的に成立するなら $x=0,1,-1$ を代入して $c_0=c_1=c_2=0$ を得ることで確認)
  - Example 2.1-3 (関数空間での判定：$C(\mathbb{R})$ において $\sin x$ と $\cos x$ が線形独立であることを、$c_1\sin x+c_2\cos x\equiv 0$ に $x=0$ と $x=\pi/2$ を代入して $c_2=0$、$c_1=0$ を得ることで確認)

- **2. 幾何学的意味**
  - Example 2.1-4 ($\mathbb{R}^2$ での確認：$(1,2),(2,4)$ は一方が他方の2倍で線形従属、$(1,2),(3,1)$ は行列式 $1\cdot 1-2\cdot 3=-5\neq 0$ より線形独立)

- **3. 基本的な性質**
  - Proposition 2.1-1 (零ベクトルを含む集合は線形従属である)
  - Proof (零ベクトルの係数を $1$、他の係数をすべて $0$ とした自明でない線形関係を作る)
  - Proposition 2.1-2 (線形従属の特徴づけ：$\boldsymbol{v}_1,\dots,\boldsymbol{v}_n$ が線形従属 $\iff$ あるベクトルが残りの線形結合で表される)
  - Proof (自明でない線形関係式で係数が $0$ でない $c_i$ をひとつ選んで $\boldsymbol{v}_i$ について解く；逆に表示式を移項して自明でない関係を作る)
  - Example 2.1-5 ($\boldsymbol{v}_1=(1,0,1),\boldsymbol{v}_2=(0,1,1),\boldsymbol{v}_3=(1,2,3)$ は $\boldsymbol{v}_3=\boldsymbol{v}_1+2\boldsymbol{v}_2$ と表されるため線形従属であることの確認)

### §2.2 線形独立の判定法
**内容:** 行列の行基本変形を用いた判定、零空間との関係

- **1. 行基本変形を用いた判定**
  - Proposition 2.2-1 (行基本変形による判定：列ベクトルを並べた行列 $A$ の階数が $n$ に等しいことと、列ベクトルが線形独立であることは同値)
  - Proof (行基本変形は $A\boldsymbol{x}=\boldsymbol{0}$ の解集合を変えない；階段行列で全列にピボットがあれば自由変数がなく解は $\boldsymbol{0}$ のみ)
  - Example 2.2-1 (線形従属の判定：$\boldsymbol{v}_1=(1,2,1),\boldsymbol{v}_2=(0,1,1),\boldsymbol{v}_3=(1,3,2)$ を並べた行列を行基本変形して階数 $2<3$ を得、線形従属と判定；関係式 $\boldsymbol{v}_1+\boldsymbol{v}_2-\boldsymbol{v}_3=\boldsymbol{0}$ を確認)
  - Example 2.2-2 (線形独立の判定：$(1,0,1),(0,1,1),(1,1,0)$ を並べた行列の行列式 $-2\neq 0$、すなわち階数 $3$ より線形独立であることの確認)

- **2. 零空間との関係**
  - Definition 2.2-1 (零空間（核、Null Space、Kernel）：$\mathrm{Ker}(A)=\{\boldsymbol{x} \mid A\boldsymbol{x}=\boldsymbol{0}\}$)
  - Example 2.2-3 (Example 2.2-1 の行列 $A$ の零空間：$A\boldsymbol{x}=\boldsymbol{0}$ を解いて $\mathrm{Ker}(A)=\mathrm{Span}\{(-1,-1,1)\}$ を得、これが線形関係式 $\boldsymbol{v}_1+\boldsymbol{v}_2-\boldsymbol{v}_3=\boldsymbol{0}$ の係数 $(1,1,-1)$ の定数倍であることの確認)
  - Theorem 2.2-1 (列ベクトルが線形独立 $\iff$ $\mathrm{Ker}(A)=\{\boldsymbol{0}\}$)
  - Proof ($A\boldsymbol{x}=\boldsymbol{0}$ は $x_1\boldsymbol{v}_1+\dots+x_n\boldsymbol{v}_n=\boldsymbol{0}$ にほかならず、線形独立の定義と一致する)
  - Example 2.2-4 (Example 2.2-2 の行列は行列式が零でないので $\mathrm{Ker}(A)=\{\boldsymbol{0}\}$、Example 2.2-1 の行列は零でない零空間をもつことの対比)

- **3. ベクトルの本数と次元の関係**
  - Proposition 2.2-2 ($\mathbb{R}^m$ の $n>m$ 本のベクトルは線形従属である)
  - Proof (列ベクトルを並べた行列の階数は行数 $m$ 以下であり $n$ 未満のため、自由変数が存在して自明でない解をもつ)
  - Example 2.2-5 ($\mathbb{R}^2$ の3本のベクトル $(1,0),(0,1),(1,1)$ が $(1,0)+(0,1)-(1,1)=\boldsymbol{0}$ より線形従属であることの確認)

### §2.3 基底の定義と性質
**内容:** 生成系かつ線形独立、基底を構成するベクトルの個数の一意性

- **1. 基底の定義**
  - Definition 2.3-1 (基底（Basis）：$V$ を生成し、かつ線形独立なベクトルの組)
  - Remark (基底により任意のベクトルが一意に表現できる；線形独立性は表現の無駄がないことを保証する)
  - Example 2.3-1 (標準基底：$\mathbb{R}^3$ の $\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3$ が生成系かつ線形独立であることの確認)
  - Example 2.3-2 (多項式空間と行列空間の基底：$\mathbb{R}[x]_{\leq 2}$ の基底 $\{1,x,x^2\}$、$M_2(\mathbb{R})$ の行列単位 $E_{11},E_{12},E_{21},E_{22}$ が基底であることの確認)
  - Example 2.3-3 (基底でない例：$\{(1,0),(2,0)\}$ は線形従属、$\{(1,0)\}$ は $\mathbb{R}^2$ を生成しないことの確認)
  - Example 2.3-4 (標準基底以外の基底：$\mathbb{R}^2$ の $\{(1,1),(1,-1)\}$ が線形独立かつ $(a,b)=\frac{a+b}{2}(1,1)+\frac{a-b}{2}(1,-1)$ により生成系であることの確認)

- **2. 基底による表示の一意性**
  - Proposition 2.3-1 (基底による表示の一意性：基底 $\{\boldsymbol{v}_i\}$ に関して任意のベクトルの線形結合表示の係数は一意に定まる)
  - Proof (2通りの表示の差をとり、線形独立性から係数が一致することを示す)

- **3. 基底の個数の一意性**
  - Theorem 2.3-1 (有限次元ベクトル空間の任意の2つの基底の要素の個数は等しい)
  - Proof (ステイニッツの交換補題：基底を構成するベクトルを順に交換して、独立な集合の個数は生成系の個数以下であることを示し、これを2つの基底の双方向に適用する)
  - Example 2.3-5 (異なる基底でも個数が一致する確認：$\mathbb{R}[x]_{\leq 2}$ の基底 $\{1,x,x^2\}$ と $\{1,1+x,1+x+x^2\}$ はともに3個で、後者が基底であることを $1,x,x^2$ を係数比較で表して確認)

### §2.4 次元と基底の拡張定理
**内容:** 次元の定義、線形独立なベクトル群の基底への拡張

- **1. 次元の定義**
  - Definition 2.4-1 (次元（Dimension）：基底の要素の個数 $\dim V$；$\{\boldsymbol{0}\}$ の次元は $0$；有限個のベクトルで生成されない空間は無限次元)
  - Example 2.4-1 (基本的な空間の次元：$\dim\mathbb{R}^n=n$、$\dim\mathbb{R}[x]_{\leq n}=n+1$、$\dim M_{m\times n}(\mathbb{R})=mn$、$\dim\mathbb{C}^n=n$（$\mathbb{C}$ 上）)
  - Example 2.4-2 (部分空間の次元の計算：$W=\{(x,y,z) \mid 2x-3y+z=0\}$ の基底 $(3,2,0),(-1,0,2)$ を求め $\dim W=2$ となることの確認)
  - Example 2.4-3 (無限次元の例：多項式全体 $\mathbb{R}[x]$ は任意の有限個の多項式の次数に上限があるため有限個では生成できず無限次元であることの確認)

- **2. 基底の拡張定理**
  - Theorem 2.4-1 ($n$ 次元空間 $V$ の線形独立な $k$ 個のベクトルは、$n-k$ 個を追加して $V$ の基底にできる)
  - Proof (ある基底 $\{\boldsymbol{u}_i\}$ と合わせた集合から冗長なベクトルを順に取り除く；線形独立性を保つ形で $\boldsymbol{u}_i$ を選ぶ)
  - Example 2.4-4 (拡張の計算：$\mathbb{R}^3$ で $\{(1,1,0)\}$ に $(1,0,0),(0,0,1)$ を追加して基底にし、行列式 $-1\neq 0$ で線形独立を確認)

- **3. 部分空間の次元と基底の判定**
  - Proposition 2.4-1 (部分空間 $W$ に対し $\dim W\leq\dim V$；等号のとき $W=V$)
  - Proof (部分空間 $W$ の基底は $V$ で線形独立であるから Theorem 2.4-1 で $V$ の基底に拡張でき、個数を比較する)
  - Example 2.4-5 ($W=\mathrm{Span}\{(1,0,0),(0,1,0),(1,1,1)\}$ が $\dim W=3$ より $W=\mathbb{R}^3$ となることの確認)
  - Proposition 2.4-2 ($n$ 次元空間で、$n$ 個の線形独立なベクトルまたは $n$ 個の生成系は基底である)
  - Proof (線形独立な場合は Theorem 2.4-1 より追加が不要、生成系の場合は冗長なベクトルを除くと基底となり個数が一致することから従う)
  - Example 2.4-6 ($\{(1,1,0),(0,1,1),(1,0,1)\}$ の行列式 $2\neq 0$ より線形独立なので $\mathbb{R}^3$ の基底であることの確認)

### §2.5 座標と基底変換
**内容:** 基底に関する座標、基底変換行列と座標変換

- **1. 基底に関する座標**
  - Definition 2.5-1 (座標ベクトル（Coordinate Vector）：順序付き基底 $B=(\boldsymbol{v}_1,\dots,\boldsymbol{v}_n)$ に関して $\boldsymbol{x}=\sum c_i\boldsymbol{v}_i$ と一意に書けるとき $[\boldsymbol{x}]_B=(c_1,\dots,c_n)^T$)
  - Example 2.5-1 ($\mathbb{R}^2$ の基底 $B=((1,1),(1,-1))$ に関する $\boldsymbol{x}=(3,1)$ の座標：$2(1,1)+1(1,-1)=(3,1)$ より $[\boldsymbol{x}]_B=(2,1)^T$ の確認)
  - Example 2.5-2 (多項式空間の座標：$\mathbb{R}[x]_{\leq 2}$ の基底 $(1,x,x^2)$ に関する $p=3-2x+x^2$ の座標 $(3,-2,1)^T$)
  - Proposition 2.5-1 (座標写像 $\boldsymbol{x}\mapsto[\boldsymbol{x}]_B$ は線形で全単射となり、$V$ と $K^n$ が同型であることを与える)
  - Proof (基底による表示の一意性から全単射性、座標が和とスカラー倍と整合することから線形性が従う)

- **2. 基底変換行列**
  - Definition 2.5-2 (基底変換行列（Change of Basis Matrix）：新基底 $B'=(\boldsymbol{u}_j)$ の各ベクトルを旧基底 $B$ で展開した係数を列に並べた行列 $P$)
  - Example 2.5-3 (標準基底から $B'=((1,1),(1,-1))$ への基底変換行列 $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ とその逆行列 $\frac{1}{2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ の計算)

- **3. 座標変換の公式**
  - Theorem 2.5-1 (座標変換の公式：$[\boldsymbol{x}]_B=P[\boldsymbol{x}]_{B'}$、すなわち $[\boldsymbol{x}]_{B'}=P^{-1}[\boldsymbol{x}]_B$)
  - Proof ($\boldsymbol{x}=\sum c_j'\boldsymbol{u}_j$ に $\boldsymbol{u}_j$ の旧基底での展開を代入して旧座標を比較する)
  - Example 2.5-4 (Example 2.5-1 の確認：標準基底での座標 $(3,1)^T$ に $P^{-1}$ を掛けて $(2,1)^T$ を得、Example 2.5-1 の直接計算と一致することの確認)

---

## Chapter 3: 線形写像
**テーマ:** 定義、核、像、次元定理の証明、商ベクトル空間

### §3.1 線形写像の定義と例
**内容:** 加法性と斉次性の定義、微分・積分・行列積などの例

- **1. 線形写像の定義と例**
  - Definition 3.1-1 (線形写像（Linear Map、線形変換、Linear Transformation）：$f(\boldsymbol{u}+\boldsymbol{v})=f(\boldsymbol{u})+f(\boldsymbol{v})$（加法性）と $f(c\boldsymbol{u})=cf(\boldsymbol{u})$（斉次性）を満たす写像 $f:V\to W$)
  - Example 3.1-1 (行列による写像：$A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ に対し $f(\boldsymbol{x})=A\boldsymbol{x}$ が行列積の分配法則と定数倍の交換により加法性・斉次性を満たすことの確認)
  - Example 3.1-2 (微分作用素：$D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 1}$、$D(p)=p'$ が線形であることと、$D(x^2+3x)=2x+3$ の計算)
  - Example 3.1-3 (積分作用素：$I:C[0,1]\to\mathbb{R}$、$I(f)=\int_0^1 f(x)\,dx$ が積分の線形性により線形写像であり、$I(x^2)=1/3$ となることの計算)

- **2. 線形でない写像の例**
  - Example 3.1-4 (平行移動：$f(x)=x+1$ は $f(0)=1\neq 0$ であり零ベクトルを保存しないため線形でないことの確認)
  - Example 3.1-5 (2乗写像：$f:\mathbb{R}\to\mathbb{R}$、$f(x)=x^2$ は $f(1+1)=4\neq 2=f(1)+f(1)$ より加法性が成り立たないことの確認)

- **3. 基本的な性質**
  - Proposition 3.1-1 (線形写像の基本性質：$f(\boldsymbol{0}_V)=\boldsymbol{0}_W$、$f(-\boldsymbol{v})=-f(\boldsymbol{v})$、線形結合の保存 $f(\sum c_i\boldsymbol{v}_i)=\sum c_if(\boldsymbol{v}_i)$)
  - Proof ($\boldsymbol{0}+\boldsymbol{0}=\boldsymbol{0}$ に加法性を適用して $f(\boldsymbol{0})=f(\boldsymbol{0})+f(\boldsymbol{0})$ から逆元を足す；$f(-\boldsymbol{v})=f((-1)\boldsymbol{v})$ に斉次性を用いる；線形結合は項数に関する帰納法)
  - Example 3.1-6 (基底の像による決定：$f:\mathbb{R}^2\to\mathbb{R}^2$ が $f(\boldsymbol{e}_1)=(1,2)$、$f(\boldsymbol{e}_2)=(0,1)$ を満たすとき、$f(3,-2)=3(1,2)-2(0,1)=(3,4)$ の計算)
  - Proposition 3.1-2 (線形写像の合成は線形写像である)
  - Proof (合成の定義に従い加法性と斉次性を順に確認する)
  - Example 3.1-7 ($f(\boldsymbol{x})=A\boldsymbol{x}$、$g(\boldsymbol{y})=B\boldsymbol{y}$ の合成 $g\circ f$ が $\boldsymbol{x}\mapsto BA\boldsymbol{x}$ で与えられることの計算)

### §3.2 核と像
**内容:** 核$\mathrm{Ker}$と像$\mathrm{Im}$の定義、これらが部分空間となることの確認

- **1. 核と像の定義**
  - Definition 3.2-1 (核（Kernel）：$\ker f=\{\boldsymbol{v}\in V \mid f(\boldsymbol{v})=\boldsymbol{0}_W\}$)
  - Definition 3.2-2 (像（Image）：$\mathrm{Im}\,f=\{f(\boldsymbol{v}) \mid \boldsymbol{v}\in V\}$)
  - Example 3.2-1 (計算例：$f:\mathbb{R}^3\to\mathbb{R}^2$、$f(x,y,z)=(x+y,\,y+z)$ の核は $x+y=0$、$y+z=0$ より $\ker f=\mathrm{Span}\{(1,-1,1)\}$、像は $f(1,0,0)=(1,0)$、$f(0,0,1)=(0,1)$ より $\mathrm{Im}\,f=\mathbb{R}^2$)
  - Example 3.2-2 (微分作用素の核と像：$D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 2}$ の核は定数関数全体、像は $\mathbb{R}[x]_{\leq 1}$ であることの計算)

- **2. 核と像は部分空間**
  - Proposition 3.2-1 (核は定義域 $V$ の部分空間である)
  - Proof (Theorem 1.3-1 の3条件を $f(\boldsymbol{0})=\boldsymbol{0}$ と線形性から確認する)
  - Proposition 3.2-2 (像は値域 $W$ の部分空間である)
  - Proof (3条件を確認する；$\boldsymbol{0}_W=f(\boldsymbol{0}_V)$、$f(\boldsymbol{u})+f(\boldsymbol{v})=f(\boldsymbol{u}+\boldsymbol{v})$)
  - Proposition 3.2-3 (像の生成系：$V$ の基底を $\boldsymbol{v}_1,\dots,\boldsymbol{v}_n$ とすると $\mathrm{Im}\,f=\mathrm{Span}\{f(\boldsymbol{v}_1),\dots,f(\boldsymbol{v}_n)\}$；行列 $A$ では像は列ベクトルのスパン)
  - Proof (任意の $\boldsymbol{v}$ を基底の線形結合で表し、$f$ の線形性を適用する)
  - Example 3.2-3 (Example 3.2-1 の像：$f(\boldsymbol{e}_1)=(1,0)$、$f(\boldsymbol{e}_2)=(1,1)$、$f(\boldsymbol{e}_3)=(0,1)$ が $\mathbb{R}^2$ を生成し $\mathrm{Im}\,f=\mathbb{R}^2$ となることの確認)

- **3. 単射・全射との関係**
  - Proposition 3.2-4 (単射の判定条件：$f$ が単射 $\iff$ $\ker f=\{\boldsymbol{0}\}$)
  - Proof (単射なら $f(\boldsymbol{v})=\boldsymbol{0}=f(\boldsymbol{0})$ より $\boldsymbol{v}=\boldsymbol{0}$；逆に $f(\boldsymbol{x})=f(\boldsymbol{y})$ なら $\boldsymbol{x}-\boldsymbol{y}\in\ker f$)
  - Example 3.2-4 (Example 3.2-1 の $f$ は $\ker f\neq\{\boldsymbol{0}\}$ ゆえ単射でなく、$\mathrm{Im}\,f=\mathbb{R}^2$ ゆえ全射である；$g(x,y)=(x+y,\,x-y)$ は $\ker g=\{\boldsymbol{0}\}$ より単射であることの確認)

### §3.3 次元定理
**内容:** 次元定理（階数と退化次数の関係）の証明、単射と全射の判定

- **1. 次元定理**
  - Theorem 3.3-1 (次元定理（核・像定理、Rank-Nullity Theorem）：$\dim V=\dim\ker f+\dim\mathrm{Im}\,f$)
  - Proof ($\ker f$ の基底を $V$ の基底に拡張し、追加した基底ベクトルの像が $\mathrm{Im}\,f$ の基底になることを、生成性と線形独立性により確認する)
  - Remark (次元保存の法則：潰れた次元 $\dim\ker f$ と残った次元 $\dim\mathrm{Im}\,f$ の和が元の次元に等しい)
  - Example 3.3-1 (Example 3.2-1 の確認：$\dim\ker f+\dim\mathrm{Im}\,f=1+2=3=\dim\mathbb{R}^3$)
  - Example 3.3-2 (微分作用素の確認：$D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 2}$ で $1+2=3=\dim\mathbb{R}[x]_{\leq 2}$)

- **2. 系：単射・全射の判定と階数**
  - Corollary 3.3-1 (次元による単射・全射の判定：$\dim V=\dim W$ のとき、$f$ が単射・全射・全単射であることは互いに同値)
  - Proof (単射なら $\dim\mathrm{Im}\,f=\dim V=\dim W$ より Proposition 2.4-1 から $\mathrm{Im}\,f=W$；逆に全射なら次元定理から $\dim\ker f=0$)
  - Example 3.3-3 (次元が異なる場合は成立しない例：包含写像 $\mathbb{R}^2\to\mathbb{R}^3$、$(x,y)\mapsto(x,y,0)$ は単射だが全射でないことの確認)
  - Corollary 3.3-2 (行列の階数と零空間：$m\times n$ 行列 $A$ に対し $\mathrm{rank}\,A+\dim\mathrm{Ker}(A)=n$)
  - Proof (線形写像 $\boldsymbol{x}\mapsto A\boldsymbol{x}$ に次元定理を適用し、像が列空間であることから $\dim\mathrm{Im}=\mathrm{rank}\,A$ を用いる)
  - Example 3.3-4 (Example 2.2-1 の行列：$\mathrm{rank}\,A=2$、$\dim\mathrm{Ker}(A)=1$ より $2+1=3$ となることの確認)

### §3.4 表現行列
**内容:** 基底を固定したときの行列表現、合成写像の表現行列

- **1. 表現行列の定義**
  - Definition 3.4-1 (表現行列（Representation Matrix）：基底 $B_V,B_W$ に関して $f(\boldsymbol{v}_j)$ の $B_W$ 座標を第 $j$ 列に並べた行列 $A$；$[f(\boldsymbol{x})]_{B_W}=A[\boldsymbol{x}]_{B_V}$)
  - Remark (表現行列により、抽象的な線形写像の計算が行列とベクトルの積に帰着される)
  - Example 3.4-1 (標準基底に関する表現行列：$f(x,y)=(x+y,\,x-y)$ の表現行列 $\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ の計算)
  - Example 3.4-2 (微分作用素の表現行列：$D:\mathbb{R}[x]_{\leq 2}\to\mathbb{R}[x]_{\leq 1}$ の基底 $(1,x,x^2)$、$(1,x)$ に関する表現行列 $\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix}$ の計算)

- **2. 合成写像の表現行列**
  - Proposition 3.4-1 (合成写像の表現行列は表現行列の積 $BA$ に対応する)
  - Proof (基底ベクトルの像を表現行列の定義で展開し、座標の計算規則に従って合成を順に適用する)
  - Example 3.4-3 (回転と拡大の合成：$f$ を $90^\circ$ 回転 $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$、$g$ を $2$ 倍拡大 $B=2I$ とすると合成の表現行列が $BA=\begin{pmatrix}0&-2\\2&0\end{pmatrix}$ となることの計算)

- **3. 逆写像の表現行列**
  - Proposition 3.4-2 (同型写像 $f$ の表現行列 $A$ は正則であり、逆写像 $f^{-1}$ の表現行列は $A^{-1}$ である)
  - Proof ($f^{-1}\circ f=\mathrm{id}$ と Proposition 3.4-1 から $A'A=I$)
  - Example 3.4-4 (回転行列 $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ の逆行列 $A^{-1}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ が逆回転 ($-90^\circ$) を表すことの確認)

### §3.5 基底変換と表現行列の変換
**内容:** 基底変換による表現行列の変化、相似変換の意味

- **1. 表現行列の変換則**
  - Definition 3.5-1 (相似（Similar）：正則行列 $P$ により $B=P^{-1}AP$ と書けるとき $A$ と $B$ は相似であるという)
  - Theorem 3.5-1 (基底変換に伴う表現行列の変換公式：線形変換 $f:V\to V$ の基底 $E$ に関する表現行列を $A$、基底 $E'$ に関する表現行列を $A'$、基底変換行列を $P$ とすると $A'=P^{-1}AP$)
  - Proof (座標変換公式 $[\boldsymbol{x}]_E=P[\boldsymbol{x}]_{E'}$ を $[f(\boldsymbol{x})]_E=A[\boldsymbol{x}]_E$ に代入して整理する)
  - Example 3.5-1 ($A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$、新基底 $(1,0),(1,1)$ に対する $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ を用いて $P^{-1}AP=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ と対角行列になることの計算)

- **2. 相似変換の意味と不変量**
  - Remark (相似変換は同じ写像を異なる基底で見ること；$P^{-1}AP$ は新座標を旧座標に直し、$A$ を作用させ、再び新座標に直す3段階の合成である)
  - Proposition 3.5-1 (相似な行列は行列式、トレース、階数を共有する)
  - Proof (行列式の積性 $\det(P^{-1}AP)=\det A$、トレースの巡回性 $\mathrm{tr}(P^{-1}AP)=\mathrm{tr}(APP^{-1})$、正則行列との積で階数が変わらないことを用いる)
  - Example 3.5-2 (Example 3.5-1 の確認：$\det A=6=\det\mathrm{diag}(2,3)$、$\mathrm{tr}\,A=5=2+3$)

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
  - Proposition 3.6-2 (誘導される変換：線形変換 $f \colon V \to V$ が $f(W) \subset W$ を満たすならば、$\bar{f}([v]) = [f(v)]$ は well-defined な線形変換である。$W$ の基底を延長した $V$ の基底に関して、$f$ の表現行列は次のブロック上三角形になる。 $\begin{pmatrix} A B O D \end{pmatrix}$ ここで $A$ は $f$ の $W$ への制限の、$D$ は $\bar{f}$ の表現行列である)
  - Proof ($v - v' \in W$ ならば $f(v) - f(v') = f(v - v') \in W$ なので well-defined である。基底 $w_i, v_j$ について、$f(w_i) \in W$ より左下は $O$ である)
  - Remark (直交補空間との違い：内積があれば、$V/W$ は直交補空間 $W^{\perp}$ と同型です。しかし直交補空間は内積の取り方に依存します。商空間は内積を使わずに定まり、どんな体の上でも作れます。同じ構成は、2-8 群論I の剰余群、3-9 環論 の剰余環や剰余加群にも現れます)

---

## Chapter 4: 双対空間
**テーマ:** 線形汎関数、双対基底、双対写像、二重双対

### §4.1 線形汎関数と双対空間の定義
**内容:** 線形汎関数の全体が構成するベクトル空間

- **1. 線形汎関数**
  - Definition 4.1-1 (線形汎関数（Linear Functional）：$V$ からスカラー体 $K$ への線形写像 $f:V\to K$)
  - Example 4.1-1 (内積による汎関数：$\boldsymbol{a}=(2,-1,3)$ に対し $f(\boldsymbol{x})=\boldsymbol{a}\cdot\boldsymbol{x}$ が $\mathbb{R}^3$ 上の線形汎関数であることと $f(1,1,1)=4$ の計算)
  - Example 4.1-2 (評価汎関数：$\mathbb{R}[x]_{\leq 2}$ 上の $p\mapsto p(2)$ が線形汎関数であることと、$p=x^2+1$ に対し値 $5$ をとることの計算)
  - Example 4.1-3 (積分汎関数とトレース：$C[0,1]$ 上の $f\mapsto\int_0^1 f$ と $M_n(\mathbb{R})$ 上の $A\mapsto\mathrm{tr}\,A$ が線形汎関数であることの確認)
  - Example 4.1-4 (線形でない例：$x\mapsto|x|$ および $x\mapsto x+1$ は線形汎関数でないことの確認；$|-1+1|=0\neq 2=|-1|+|1|$)

- **2. 双対空間**
  - Definition 4.1-2 (双対空間（Dual Space）$V^*$：$V$ 上の線形汎関数全体、和 $(f+g)(\boldsymbol{x})=f(\boldsymbol{x})+g(\boldsymbol{x})$ とスカラー倍 $(cf)(\boldsymbol{x})=cf(\boldsymbol{x})$ を定める)
  - Proposition 4.1-1 (双対空間 $V^*$ はベクトル空間をなす)
  - Proof ($f+g$、$cf$ が再び線形汎関数であることを確認し、残りの公理は $K$ の演算から従う)
  - Example 4.1-5 ($(\mathbb{R}^2)^*$ の演算：$f(x,y)=3x-y$、$g(x,y)=x+2y$ に対し $2f+g=7x$ となることの計算)

### §4.2 双対基底
**内容:** 基底に対する双対基底の構成、次元の一致

- **1. 双対基底の定義**
  - Definition 4.2-1 (双対基底（Dual Basis）：基底 $\boldsymbol{e}_1,\dots,\boldsymbol{e}_n$ に対し $\boldsymbol{e}_i^*(\boldsymbol{e}_j)=\delta_{ij}$ で定まる線形汎関数の組)
  - Example 4.2-1 (標準基底の双対基底：$\mathbb{R}^2$ の標準基底に対し $\boldsymbol{e}_1^*(x,y)=x$、$\boldsymbol{e}_2^*(x,y)=y$ であることの確認)
  - Example 4.2-2 (標準でない基底の双対基底：$\mathbb{R}^2$ の基底 $(1,1),(1,-1)$ に対し $\boldsymbol{e}_1^*(x,y)=(x+y)/2$、$\boldsymbol{e}_2^*(x,y)=(x-y)/2$ であることを $\delta_{ij}$ の条件に代入して確認)

- **2. 存在と次元の一致**
  - Theorem 4.2-1 (双対基底の存在と $\dim V^*=\dim V$：$\boldsymbol{e}_i^*$ は $V^*$ の基底をなす)
  - Proof (生成性は $f=\sum f(\boldsymbol{e}_i)\boldsymbol{e}_i^*$ を基底ベクトルへの作用で確認する；線形独立性は $\sum c_i\boldsymbol{e}_i^*=0$ を $\boldsymbol{e}_j$ に作用させる)
  - Remark (双対基底は「$i$ 番目の座標成分を取り出す汎関数」である)
  - Example 4.2-3 (多項式空間の双対基底：$\mathbb{R}[x]_{\leq 2}$ の基底 $1,x,x^2$ の双対基底は $p\mapsto p(0)$、$p\mapsto p'(0)$、$p\mapsto p''(0)/2$ であることの確認)

### §4.3 双対写像（転置写像）
**内容:** 線形写像から誘導される双対写像の定義と性質

- **1. 双対写像の定義**
  - Definition 4.3-1 (双対写像（転置写像、Dual Map、Transpose）：$f:V\to W$ に対し $f^*:W^*\to V^*$ を $f^*(g)=g\circ f$ で定める)
  - Example 4.3-1 ($f(x,y)=(x+y,\,y)$、$g(s,t)=2s+t$ に対し $f^*(g)(x,y)=2(x+y)+y=2x+3y$ の計算)
  - Example 4.3-2 (行列表示：$f:\mathbb{R}^3\to\mathbb{R}^2$ が行列 $A=\begin{pmatrix}1&0&2\\0&1&1\end{pmatrix}$ のとき、$g=(1,3)$（行ベクトル）に対し $f^*(g)=gA=(1,3,5)$ の計算)

- **2. 双対写像の性質**
  - Proposition 4.3-1 (双対写像の線形性と合成：$f^*$ は線形写像であり、$(g\circ f)^*=f^*\circ g^*$)
  - Proof (定義 $f^*(g)=g\circ f$ に基づき、$x\in V$ への作用を比較する)
  - Example 4.3-3 (合成の確認：$f(x,y)=(x+y,y)$ と $g(s,t)=(s,\,2t)$ の合成に対し、行列表示で $(BA)^T=A^TB^T$ となることの確認)
  - Proposition 4.3-2 (双対基底に関する $f^*$ の表現行列は $f$ の表現行列 $A$ の転置 $A^T$ である)
  - Proof ($f^*(\boldsymbol{w}_i^*)$ を $\boldsymbol{v}_j$ に作用させて成分を比較する)
  - Remark (「転置」の名の由来；行列の転置は双対写像の表現である)

### §4.4 二重双対と自然な同型
**内容:** 二重双対空間への埋め込み、有限次元における自然な同型

- **1. 二重双対空間と評価写像**
  - Definition 4.4-1 (二重双対空間（Double Dual Space）：$V^{**}=(V^*)^*$)
  - Definition 4.4-2 (自然な埋め込み写像：$\boldsymbol{x}\in V$ に対し $\Phi_{\boldsymbol{x}}(f)=f(\boldsymbol{x})$ で定まる $\Phi_{\boldsymbol{x}}\in V^{**}$ と、$J:\boldsymbol{x}\mapsto\Phi_{\boldsymbol{x}}$)
  - Example 4.4-1 (評価汎関数の数値：$V=\mathbb{R}^2$、$\boldsymbol{x}=(1,2)$、$f(s,t)=s+2t$ に対し $\Phi_{\boldsymbol{x}}(f)=5$ の計算)
  - Proposition 4.4-1 ($\Phi_{\boldsymbol{x}}$ は $V^*$ 上の線形汎関数であり、$J:V\to V^{**}$ は線形写像である)
  - Proof ($\Phi_{\boldsymbol{x}}(f+g)=\Phi_{\boldsymbol{x}}(f)+\Phi_{\boldsymbol{x}}(g)$ などを定義から確認し、$J$ の線形性は $f(\boldsymbol{x}+\boldsymbol{y})$ の展開から従う)

- **2. 自然な同型**
  - Theorem 4.4-1 (有限次元空間では $J:V\to V^{**}$ は同型写像)
  - Proof ($\dim V=\dim V^{**}$ であるから単射性を示せば十分；$J(\boldsymbol{x})=0$ なら双対基底への作用から $\boldsymbol{x}=\boldsymbol{0}$)
  - Example 4.4-2 (双対基底の確認：$\mathbb{R}^2$ の標準基底 $\boldsymbol{e}_1,\boldsymbol{e}_2$ に対し $J(\boldsymbol{e}_i)$ が双対基底 $\boldsymbol{e}_1^*,\boldsymbol{e}_2^*$ の双対基底となることの確認)
  - Remark (「自然な」とは基底の選択に依存しないという意味であり、$V\cong V^*$ が基底の選択を要するのと対照的；無限次元では $J$ は全射とは限らない)

---

## Chapter 5: 固有値理論
**テーマ:** 固有値、固有ベクトル、固有空間、固有多項式、固有値の位置の評価

### §5.1 固有値・固有ベクトルの定義
**内容:** 固有値・固有ベクトルの定義と幾何学的意味、$Av = \lambda v$

- **1. 定義**
  - Definition 5.1-1 (固有値・固有ベクトル（Eigenvalue、Eigenvector）：線形変換 $f:V\to V$ に対し $f(\boldsymbol{v})=\lambda\boldsymbol{v}$ を満たす零でない $\boldsymbol{v}$ が存在するとき $\lambda$ を固有値、$\boldsymbol{v}$ を固有ベクトルという；正方行列 $A$ では $A\boldsymbol{v}=\lambda\boldsymbol{v}$)
  - Remark ($\boldsymbol{v}\neq\boldsymbol{0}$ を課す理由：$A\boldsymbol{0}=\lambda\boldsymbol{0}$ はすべての $\lambda$ で成立し、定義が意味をなさなくなる)
  - Example 5.1-1 (対角行列 $A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$：$A\boldsymbol{e}_1=2\boldsymbol{e}_1$、$A\boldsymbol{e}_2=3\boldsymbol{e}_2$ より固有値 $2,3$ とその固有ベクトルの確認)
  - Example 5.1-2 (固有ベクトルの検証：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ に対し $A(1,1)^T=(3,3)^T=3(1,1)^T$、$A(1,-1)^T=(1,-1)^T$ より固有値 $3$ と $1$ の確認)
  - Example 5.1-3 (固有ベクトルでない例：同じ $A$ に対し $A(1,0)^T=(2,1)^T$ は $(1,0)^T$ のスカラー倍でないため固有ベクトルでないことの確認)

- **2. 幾何学的意味と関数空間の例**
  - Remark (固有ベクトルは変換で向きが変わらない（逆向きになる場合を含む）ベクトル、固有値はその伸縮率)
  - Example 5.1-4 (固有値 $0$ の意味：$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ に対し $A(2,-1)^T=\boldsymbol{0}$ より $0$ が固有値であり、$A$ が正則でないことの確認)
  - Example 5.1-5 (関数空間の固有値：微分作用素 $D=d/dx$ に対し $D(e^{2x})=2e^{2x}$ より $e^{2x}$ は固有値 $2$ の固有ベクトル（固有関数）であることの確認)

### §5.2 固有多項式と特性方程式
**内容:** 特性方程式 $\det(A - \lambda I) = 0$ の導出、次数と次元の関係

- **1. 特性多項式**
  - Definition 5.2-1 (特性多項式・特性方程式（Characteristic Polynomial、Characteristic Equation）：$\Phi_A(t)=\det(tI-A)$、$\Phi_A(t)=0$ を特性方程式という)
  - Example 5.2-1 (2次行列の特性多項式：$A=\begin{pmatrix}4&2\\1&3\end{pmatrix}$ に対し $\Phi_A(t)=(t-4)(t-3)-2=t^2-7t+10$)
  - Proposition 5.2-1 (特性多項式の次数と係数：$\Phi_A(t)$ はちょうど $n$ 次のモニック多項式で、$t^{n-1}$ の係数は $-\mathrm{tr}\,A$、定数項は $(-1)^n\det A$)
  - Proof (行列式の展開で $t$ を含む最高次の項は対角成分の積 $(t-a_{11})\cdots(t-a_{nn})$ のみであることから次数と $t^{n-1}$ の係数を読み取り、$t=0$ を代入して定数項 $\det(-A)$ を得る)
  - Example 5.2-2 (Example 5.2-1 の確認：$\mathrm{tr}\,A=7$、$\det A=10$ が係数 $-7$、$10$ と一致することの確認)

- **2. 固有値と特性方程式の関係**
  - Theorem 5.2-1 ($\lambda$ が固有値 $\iff$ $\det(A-\lambda I)=0$)
  - Proof (固有値の定義は $(A-\lambda I)\boldsymbol{v}=\boldsymbol{0}$ が自明でない解をもつことであり、これは $A-\lambda I$ が正則でないことと同値で、行列式が零となることと同値である)
  - Example 5.2-3 (Example 5.2-1 の固有値：$t^2-7t+10=(t-2)(t-5)$ より固有値 $2,5$；$A-2I=\begin{pmatrix}2&2\\1&1\end{pmatrix}$ の行列式が $0$ であることの確認)
  - Remark (代数学の基本定理により、特性多項式は $\mathbb{C}$ の範囲で重複度を込めてちょうど $n$ 個の根をもつ)

### §5.3 固有値の計算例
**内容:** 2次・3次行列の固有値計算、複素固有値

- **1. 計算例**
  - Example 5.3-1 (2次行列の固有値・固有ベクトル：$A=\begin{pmatrix}4&2\\1&3\end{pmatrix}$ の固有値 $2,5$ と、$A-2I$、$A-5I$ を解いて得られる固有ベクトル $(1,-1)^T$、$(2,1)^T$)
  - Example 5.3-2 (3次行列の固有値・固有ベクトル：$B=\begin{pmatrix}1&-1&0\\-1&2&-1\\0&-1&1\end{pmatrix}$ の特性多項式 $t(t-1)(t-3)$ から固有値 $0,1,3$ とそれぞれの固有ベクトルの計算)

- **2. 固有値の和と積、三角行列**
  - Proposition 5.3-1 (固有値と trace・行列式：重複度を込めた固有値 $\lambda_1,\dots,\lambda_n$ に対し $\sum\lambda_i=\mathrm{tr}\,A$、$\prod\lambda_i=\det A$)
  - Proof (特性多項式を $\prod(t-\lambda_i)$ と因数分解し、Proposition 5.2-1 の $t^{n-1}$ の係数と定数項を比較する)
  - Example 5.3-3 (Example 5.3-1 の確認：$2+5=7=\mathrm{tr}\,A$、$2\cdot 5=10=\det A$)
  - Proposition 5.3-2 (三角行列の固有値は対角成分である)
  - Proof (三角行列 $tI-A$ の行列式は対角成分の積 $\prod(t-a_{ii})$)
  - Example 5.3-4 ($\begin{pmatrix}2&1&4\\0&3&5\\0&0&-1\end{pmatrix}$ の固有値が $2,3,-1$ であることの確認)

- **3. 複素固有値**
  - Example 5.3-5 ($90^\circ$ 回転行列 $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$：特性方程式 $t^2+1=0$ より固有値 $\pm i$；複素数の範囲で固有ベクトル $(1,\mp i)^T$ を求める計算)
  - Remark (実行列でも固有値が複素数になる場合があり、実の固有ベクトルが存在しないことは実平面での回転と対応する)

### §5.4 固有空間と重複度
**内容:** 固有空間の定義、代数的重複度と幾何的重複度

- **1. 固有空間**
  - Definition 5.4-1 (固有空間（Eigenspace）：固有値 $\lambda$ に対し $W(\lambda)=\{\boldsymbol{x} \mid A\boldsymbol{x}=\lambda\boldsymbol{x}\}=\mathrm{Ker}(A-\lambda I)$)
  - Proposition 5.4-1 (固有空間は部分空間である)
  - Proof (零ベクトルを含むこと、和とスカラー倍で $A\boldsymbol{x}=\lambda\boldsymbol{x}$ が保たれることを確認する)
  - Example 5.4-1 ($A=\begin{pmatrix}4&2\\1&3\end{pmatrix}$ の固有空間：$W(2)=\mathrm{Span}\{(1,-1)\}$、$W(5)=\mathrm{Span}\{(2,1)\}$ の計算)

- **2. 重複度**
  - Definition 5.4-2 (代数的重複度・幾何的重複度（Algebraic Multiplicity、Geometric Multiplicity）：特性多項式における $(t-\lambda)$ の指数と $\dim W(\lambda)$)
  - Example 5.4-2 ($A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$：固有値 $2$ の代数的重複度は $2$、$A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ の核が $\mathrm{Span}\{\boldsymbol{e}_1\}$ より幾何的重複度は $1$)
  - Example 5.4-3 (比較例：$A=2I$ では代数的重複度・幾何的重複度がともに $2$)

- **3. 重複度の大小関係**
  - Proposition 5.4-2 (幾何的重複度は代数的重複度以下：$1\leq\dim W(\lambda)\leq(\text{代数的重複度})$)
  - Proof ($W(\lambda)$ の基底を $V$ の基底に拡張して表現行列をとると、左上が $\lambda I_k$ のブロック三角行列になり、特性多項式が $(t-\lambda)^k$ で割り切れる)
  - Example 5.4-4 (Example 5.4-2 と 5.4-3 の確認：どちらも $1\leq$ 幾何 $\leq$ 代数 を満たし、前者では不等号が真に成り立つ)
  - Remark (両者が一致するかどうかが、次章で学ぶ対角化可能性の判定の鍵となる)

### §5.5 異なる固有値の固有ベクトルの独立性
**内容:** 異なる固有値に属する固有ベクトルの線形独立性の証明

- **1. 独立性定理**
  - Theorem 5.5-1 (相異なる固有値に属する固有ベクトルは線形独立である)
  - Proof (固有ベクトルの個数 $k$ に関する帰納法；線形関係式に $A$ を作用させた式と $\lambda_k$ 倍した式の差をとり、$k-1$ 個の場合の帰納法の仮定に帰着させる)
  - Example 5.5-1 (Example 5.4-1 の固有ベクトル $(1,-1)^T$、$(2,1)^T$ が行列式 $1\cdot 1-(-1)\cdot 2=3\neq 0$ より線形独立であることの確認)
  - Example 5.5-2 (固有値が同じ場合は独立とは限らない：$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ の固有値 $2$ の固有ベクトル $(1,0)^T$ と $(2,0)^T$ は線形従属であることの確認)

- **2. 系：固有ベクトルからなる基底**
  - Corollary 5.5-1 ($n\times n$ 行列が $n$ 個の相異なる固有値をもつなら、対応する固有ベクトルは $K^n$ の基底をなす)
  - Proof (Theorem 5.5-1 により $n$ 個の固有ベクトルは線形独立であり、Proposition 2.4-2 から基底となる)
  - Example 5.5-3 ($A=\begin{pmatrix}1&1&0\\0&2&1\\0&0&3\end{pmatrix}$ は三角行列で固有値 $1,2,3$ が相異なるため、固有ベクトルが $\mathbb{R}^3$ の基底をなすことの確認)

### §5.6 ゲルシュゴリンの定理
**内容:** ゲルシュゴリンの円板による固有値の位置の評価と対角優位行列の正則性

- **1. ゲルシュゴリンの円板定理**
  - Definition 5.6-1 (ゲルシュゴリン円板：$n$ 次複素行列 $A = (a_{ij})$ に対し、$R_i = \sum_{j \neq i} |a_{ij}|$ とおく。複素平面の次の閉円板を、第 $i$ 行のゲルシュゴリン円板（Gershgorin disc）という。 $D_i = \{ z \in \mathbb{C} \mid |z - a_{ii}| \leq R_i \}$)
  - Example 5.6-1 (円板の作図：次の行列を考える。 $A = \begin{pmatrix} 5 1 0 1 0 1 0 1 -4 \end{pmatrix}$ $D_1$ は中心 $5$ 半径 $1$、$D_2$ は中心 $0$ 半径 $2$、$D_3$ は中心 $-4$ 半径 $1$ の円板である)
  - Theorem 5.6-1 (ゲルシュゴリンの定理：$A$ のすべての固有値は、和集合 $D_1 \cup \cdots \cup D_n$ に含まれる)
  - Proof ($A \mathbf{x} = \lambda \mathbf{x}$、$\mathbf{x} \neq \mathbf{0}$ とし、$|x_i|$ が最大となる番号 $i$ をとる。$|x_i| > 0$ である。第 $i$ 成分の式を変形する)
  - Example 5.6-2 (固有値の範囲：Example 5.6-1 の行列は実対称なので固有値は実数である。定理により、固有値は区間 $[-5, -3]$、$[-2, 2]$、$[4, 6]$ の和集合にある。固有方程式を解かなくても、$0$ に最も近い固有値の絶対値が $2$ 以下であることがわかる)

- **2. 対角優位行列の正則性**
  - Definition 5.6-2 (狭義対角優位：すべての $i$ で $|a_{ii}| > R_i$ が成り立つとき、$A$ は狭義対角優位（strictly diagonally dominant）であるという)
  - Example 5.6-3 (対角優位な行列：対角成分が $4$、その隣の成分が $-1$、他が $0$ の三重対角行列は、$R_i \leq 2 < 4$ なので狭義対角優位である。微分方程式を差分で近似すると、このような行列が現れる)
  - Corollary 5.6-1 (狭義対角優位行列の正則性：狭義対角優位な行列は正則である。さらに、対角成分がすべて正の実対称行列が狭義対角優位ならば、正定値である)
  - Proof ($0 \in D_i$ は $|a_{ii}| \leq R_i$ を意味するので、仮定のもとで $0$ はどの円板にも入らない。Theorem 5.6-1 より $0$ は固有値でなく、$A$ は正則である)
  - Remark (反復法の収束：連立1次方程式を反復計算で解くヤコビ法やガウス・ザイデル法は、係数行列が狭義対角優位ならば必ず収束します。大規模な計算では、固有値の位置の粗い評価がこのように直接役立ちます。数値計算の詳しい理論は A-11 数値解析 で扱います)

---

## Chapter 6: 対角化
**テーマ:** 対角化可能性の条件と手順、同時対角化

### §6.1 対角化の条件
**内容:** 対角化可能であるための必要十分条件、重複度との関係

- **1. 対角化可能性の定義**
  - Definition 6.1-1 (対角化可能（Diagonalizable）：正則行列 $P$ と対角行列 $D$ が存在して $P^{-1}AP=D$ となること)
  - Example 6.1-1 (対角化の確認：$A=\begin{pmatrix}4&2\\1&3\end{pmatrix}$ に対し固有ベクトルを並べた $P=\begin{pmatrix}2&1\\1&-1\end{pmatrix}$ で $P^{-1}AP=\mathrm{diag}(5,2)$ となることの計算)
  - Proposition 6.1-1 ($A$ が対角化可能 $\iff$ $A$ の固有ベクトルからなる $K^n$ の基底が存在する)
  - Proof ($AP=PD$ を列ごとに比べると $A\boldsymbol{p}_j=d_j\boldsymbol{p}_j$ となり、$P$ の正則性は列ベクトルの線形独立性と同値)

- **2. 対角化可能の必要十分条件**
  - Theorem 6.1-1 (対角化可能 $\iff$ 各固有値で幾何的重複度が代数的重複度に等しい（$\mathbb{C}$ 上で考える場合）)
  - Proof (Proposition 5.4-2 より幾何的重複度の総和は代数的重複度の総和 $n$ 以下であり、等号と $n$ 個の独立な固有ベクトルの存在が同値であることを用いる)
  - Example 6.1-2 (対角化できない例：$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ は代数的重複度 $2$ に対し幾何的重複度が $1$ なので対角化可能でないことの確認)
  - Example 6.1-3 (重複固有値をもつが対角化可能な例：$A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ の特性多項式 $(t-2)(t+1)^2$ で、$A+I$ の階数 $1$ より固有値 $-1$ の幾何的重複度が $2$ となり対角化可能であることの確認)

- **3. 十分条件**
  - Corollary 6.1-1 ($n$ 個の相異なる固有値をもつ $n$ 次正方行列は対角化可能である)
  - Proof (各固有値の代数的重複度は $1$ であり、Proposition 5.4-2 から幾何的重複度も $1$ となって Theorem 6.1-1 を適用する)
  - Example 6.1-4 ($A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ は固有値 $1,2$ が相異なるため対角化可能であることの確認)
  - Remark (相異なる固有値をもつことは十分条件であり、必要条件ではない；Example 6.1-3 が反例を与える)

### §6.2 対角化の手順と応用
**内容:** 対角化の具体的手順、行列のべき乗計算への応用

- **1. 対角化の手順と計算例**
  - Remark (対角化の手順：特性方程式を解いて固有値を求め、各固有値の固有空間の基底を求め、並べた行列を $P$ とする；$P^{-1}AP$ が固有値を対角成分に並べた行列になる)
  - Example 6.2-1 ($A=\begin{pmatrix}1&3\\2&2\end{pmatrix}$ の対角化：特性多項式 $t^2-3t-4$ から固有値 $4,-1$、固有ベクトル $(1,1)^T$、$(3,-2)^T$ を求め $P^{-1}AP=\mathrm{diag}(4,-1)$ を確認)
  - Example 6.2-2 (3次行列の対角化：$A=\begin{pmatrix}1&1&0\\0&2&1\\0&0&3\end{pmatrix}$ の固有値 $1,2,3$ と固有ベクトル $(1,0,0)^T$、$(1,1,0)^T$、$(1,2,2)^T$ を並べた $P$ で $P^{-1}AP=\mathrm{diag}(1,2,3)$ となることの確認)

- **2. 行列のべき乗への応用**
  - Proposition 6.2-1 (対角化を用いたべき乗：$P^{-1}AP=D$ のとき $A^k=PD^kP^{-1}$)
  - Proof ($A=PDP^{-1}$ を $k$ 回掛けると内部の $P^{-1}P$ が打ち消し合って $PD^kP^{-1}$ となる)
  - Example 6.2-3 (Example 6.2-1 の行列の $A^n$：$\mathrm{diag}(4^n,(-1)^n)$ を用いて $A^n$ の各成分を $n$ の式で表す計算)
  - Example 6.2-4 (フィボナッチ数列：$\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}^n\begin{pmatrix}1\\0\end{pmatrix}$ と固有値 $\frac{1\pm\sqrt{5}}{2}$ から一般項 $F_n=\frac{1}{\sqrt{5}}\left(\varphi^n-\psi^n\right)$ を導く)
  - Remark (行列のべき乗は漸化式の一般項や、後続科目の微分方程式（2-6）における行列指数関数の計算の基礎となる)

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
  - Example 6.4-1 ($A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ の対角化の試み：固有値 $2$（重解）、固有空間は1次元で、独立な固有ベクトルが2個とれず対角化できないことの確認)
  - Proposition 6.4-1 (零でない冪零行列（$N^k=O$ となる $k$ が存在する）は対角化可能でない)
  - Proof (対角化可能と仮定すると $P^{-1}NP=D$ の冪 $D^k=O$ から $D=O$ となり $N=O$ に矛盾する)
  - Example 6.4-2 ($N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ は $N^2=O$ を満たす零でない冪零行列で、Proposition 6.4-1 により対角化可能でないことの確認)

- **2. ジョルダン標準形の動機**
  - Remark (すべての行列が対角化可能ではないため、対角行列に最も近い標準形としてジョルダン標準形が必要となる；詳細は第7章で扱う)
  - Example 6.4-3 (Example 6.4-1 の $A$ に対し $A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ が $(A-2I)^2=O$ を満たすことの確認；固有ベクトルを補う「広義固有ベクトル」の必要性を示す)

---

## Chapter 7: ジョルダン標準形
**テーマ:** 広義固有空間、ジョルダン細胞、最小多項式

### §7.1 広義固有空間
**内容:** 広義固有空間の定義と、幾何的重複度が代数的重複度より小さい場合の役割

- **1. 広義固有空間の定義**
  - Definition 7.1-1 (広義固有空間（一般固有空間、Generalized Eigenspace）：固有値 $\lambda$ に対し $W_k(\lambda)=\ker(A-\lambda I)^k$ の増大列の極限 $\widetilde{W}(\lambda)=\bigcup_k W_k(\lambda)$)
  - Example 7.1-1 ($A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$：$\ker(A-2I)=\mathrm{Span}\{\boldsymbol{e}_1\}$、$(A-2I)^2=O$ より $\ker(A-2I)^2=\mathbb{C}^2$ となり $\widetilde{W}(2)=\mathbb{C}^2$ であることの確認)
  - Example 7.1-2 ($A=\begin{pmatrix}3&1&0\\0&3&0\\0&0&5\end{pmatrix}$：$\widetilde{W}(3)=\mathrm{Span}\{\boldsymbol{e}_1,\boldsymbol{e}_2\}$、$\widetilde{W}(5)=\mathrm{Span}\{\boldsymbol{e}_3\}$ の計算)

- **2. 広義固有空間の性質**
  - Theorem 7.1-1 (広義固有空間の次元と直和分解：$\dim\widetilde{W}(\lambda_i)$ は $\lambda_i$ の代数的重複度に等しく、$\mathbb{C}^n=\bigoplus_i\widetilde{W}(\lambda_i)$)
  - Proof (特性多項式を $(t-\lambda_i)^{a_i}$ の積に分け、互いに素な因子による部分分数分解を用いて $\mathbb{C}^n$ を各 $\ker(A-\lambda_i I)^{a_i}$ の直和に分解し、各部分での特性多項式を比較して次元を確定する)
  - Example 7.1-3 (Example 7.1-2 の確認：$\dim\widetilde{W}(3)=2=$ 代数的重複度、$\dim\widetilde{W}(5)=1$、$2+1=3=\dim\mathbb{C}^3$ と直和分解)

- **3. 一般化固有ベクトル**
  - Definition 7.1-2 (一般化固有ベクトル・広義固有ベクトル（Generalized Eigenvector）：$(A-\lambda I)^k\boldsymbol{v}=\boldsymbol{0}$ かつ $(A-\lambda I)^{k-1}\boldsymbol{v}\neq\boldsymbol{0}$ を満たす $\boldsymbol{v}$ を階数 $k$ の一般化固有ベクトルという)
  - Example 7.1-4 (Example 7.1-2 のベクトル $\boldsymbol{e}_2$：$(A-3I)\boldsymbol{e}_2=\boldsymbol{e}_1\neq\boldsymbol{0}$、$(A-3I)^2\boldsymbol{e}_2=\boldsymbol{0}$ より階数 $2$ の一般化固有ベクトルであることの確認)
  - Remark (階数 $k$ の一般化固有ベクトル $\boldsymbol{v}$ に $(A-\lambda I)$ を繰り返し掛けると鎖 $\boldsymbol{v}\to(A-\lambda I)\boldsymbol{v}\to\dots\to$ 固有ベクトル $\to\boldsymbol{0}$ が得られる)

### §7.2 ジョルダン細胞と標準形の定義
**内容:** ジョルダン細胞の定義、標準形の存在と一意性

- **1. ジョルダン細胞**
  - Definition 7.2-1 (ジョルダン細胞（Jordan Block）：対角成分が $\lambda$、1つ上の副対角成分が $1$、他が $0$ の $k$ 次正方行列 $J_k(\lambda)$)
  - Example 7.2-1 ($J_3(2)=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}$ について $N=J_3(2)-2I$ の冪を計算し $N^2\neq O$、$N^3=O$、固有空間が1次元であることの確認)
  - Remark (一般化固有ベクトルの鎖 $\boldsymbol{v}_1,\dots,\boldsymbol{v}_k$（$(A-\lambda I)\boldsymbol{v}_j=\boldsymbol{v}_{j-1}$）を基底にとると表現行列が $J_k(\lambda)$ になるため「1が並ぶ」)

- **2. ジョルダン標準形**
  - Definition 7.2-2 (ジョルダン標準形（Jordan Normal Form）：ジョルダン細胞を対角線上に並べたブロック対角行列)
  - Example 7.2-2 (ブロック対角行列の読み取り：$J_2(3)\oplus J_1(3)\oplus J_1(5)$ の固有値 $3$ の代数的重複度が $3$、幾何的重複度が $2$（細胞の個数）、固有値 $5$ は重複度 $1$ であることの確認)
  - Theorem 7.2-1 (ジョルダン標準形の存在と一意性：任意の複素正方行列は、細胞の並べ替えを除いて一意なジョルダン標準形と相似である)
  - Proof (Theorem 7.1-1 の直和分解を用い、各広義固有空間上でベキ零行列 $A-\lambda I$ の鎖分解（核の次元の増加量からの細胞数の決定）を行う；一意性は $\dim\ker(A-\lambda I)^k$ が細胞サイズの分布から決まることによる)
  - Example 7.2-3 (3次行列で固有値 $2$ の代数的重複度が $3$ の場合：細胞のサイズが $(3)$、$(2,1)$、$(1,1,1)$ の3つの異なるジョルダン標準形があり、幾何的重複度がそれぞれ $1,2,3$ で互いに相似でないことの確認)
  - Remark (対角行列はすべての細胞のサイズが $1$ であるジョルダン標準形の特別な場合である)

### §7.3 ジョルダン標準形の計算手順
**内容:** 最小多項式を用いたジョルダン標準形の決定

- **1. 最小多項式**
  - Definition 7.3-1 (最小多項式（Minimal Polynomial）：$m(A)=O$ を満たす最も次数が低いモニック多項式 $\mu_A(t)$)
  - Example 7.3-1 ($A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ は $A-2I\neq O$、$(A-2I)^2=O$ より $\mu_A(t)=(t-2)^2$；$A=2I$ では $\mu_A(t)=t-2$)
  - Proposition 7.3-1 (最小多項式の性質：$m(A)=O$ を満たす任意の多項式は $\mu_A(t)$ で割り切れる；特に $\mu_A(t)$ は一意に定まる)
  - Proof (割り算 $m=q\mu_A+r$ で余り $r$ が $r(A)=O$ かつ $\deg r<\deg\mu_A$ となることから $r=0$)
  - Theorem 7.3-1 (ケーリー＝ハミルトンの定理（Cayley-Hamilton Theorem）：$\Phi_A(A)=O$；したがって $\mu_A(t)$ は $\Phi_A(t)$ を割り切る)
  - Proof (Theorem 7.1-1 により $\mathbb{C}^n=\bigoplus\widetilde{W}(\lambda_i)$ で $(A-\lambda_i I)^{a_i}$ は $\widetilde{W}(\lambda_i)$ 上で零；したがって $\Phi_A(A)=\prod(A-\lambda_i I)^{a_i}$ はすべての成分空間で零写像)
  - Example 7.3-2 (2次行列での確認：$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ の $\Phi_A(t)=t^2-5t-2$ に対し $A^2=\begin{pmatrix}7&10\\15&22\end{pmatrix}$ を代入して $A^2-5A-2I=O$ を確認)
  - Remark (誤った証明「$t$ に $A$ を代入して $\det(AI-A)=0$」は行列式の中のスカラー $t$ と行列の代入を混同しているため無効)

- **2. 最小多項式によるジョルダン細胞の決定**
  - Proposition 7.3-2 (最小多項式の因子 $(t-\lambda)^{m}$ の指数 $m$ は、固有値 $\lambda$ に対する最大のジョルダン細胞のサイズに等しい)
  - Proof (ジョルダン細胞 $J_k(\lambda)$ の最小多項式は $(t-\lambda)^k$ であり、ブロック対角行列の最小多項式は各細胞の最小多項式の最小公倍数である)
  - Remark (計算手順：特性多項式で代数的重複度（細胞サイズの合計）、固有空間の次元で幾何的重複度（細胞の個数）、最小多項式で細胞の最大サイズを求める)
  - Example 7.3-3 (サイズの決定：固有値 $3$ で代数的重複度 $5$、幾何的重複度 $2$、最小多項式の指数 $3$ のとき、サイズの組は $(4,1)$ か $(3,2)$ の2通りで、最大サイズ $3$ から $(3,2)$ に決まる)

### §7.4 ジョルダン基底の構成
**内容:** 広義固有ベクトルを用いた基底の構成手順と計算例

- **1. ジョルダン基底**
  - Definition 7.4-1 (ジョルダン基底（Jordan Basis）：各ジョルダン細胞に対応する一般化固有ベクトルの鎖を並べた基底；基底行列 $P$ により $P^{-1}AP$ がジョルダン標準形となる)
  - Proposition 7.4-1 (鎖の線形独立性：階数 $k$ の一般化固有ベクトル $\boldsymbol{v}$ から作る鎖 $\boldsymbol{v},(A-\lambda I)\boldsymbol{v},\dots,(A-\lambda I)^{k-1}\boldsymbol{v}$ は線形独立である)
  - Proof (線形関係式 $\sum c_j(A-\lambda I)^j\boldsymbol{v}=\boldsymbol{0}$ に $(A-\lambda I)^{k-1}$ を作用させて $c_0=0$ を得、以下同様に順に $c_1,\dots$ が零になることを示す)

- **2. 構成の計算例**
  - Example 7.4-1 (2次行列のジョルダン基底：$A=\begin{pmatrix}1&1\\-1&3\end{pmatrix}$ の特性多項式 $(t-2)^2$、$A-2I=\begin{pmatrix}-1&1\\-1&1\end{pmatrix}$ の核が1次元であることを確認し、$\boldsymbol{v}_2=(1,0)^T$、$\boldsymbol{v}_1=(A-2I)\boldsymbol{v}_2=(-1,-1)^T$ とおいて $P=\begin{pmatrix}-1&1\\-1&0\end{pmatrix}$ により $P^{-1}AP=J_2(2)$ となることの検証)
  - Example 7.4-2 (3次行列のジョルダン基底：固有値 $1$（重複度1）と $2$（重複度2、幾何的重複度1）をもつ行列について、$\lambda=2$ の鎖を $(A-2I)^2\boldsymbol{v}=\boldsymbol{0}$ から構成して $J=\mathrm{diag}(J_1(1),J_2(2))$ とジョルダン基底 $P$ を求める計算)

- **3. ジョルダン標準形の応用**
  - Example 7.4-3 (べき乗への応用：Example 7.4-1 の $A$ に対し $J_2(2)^n=\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}$ より $A^n=PJ_2(2)^nP^{-1}$ を計算し、$n=2$ で直接計算と一致することの確認)
  - Remark (ジョルダン標準形は対角化不可能な行列のべき乗、行列指数関数、線形微分方程式系の解の構造（詳細は微分方程式I（2-6）を参照）に応用される)

---

## Chapter 8: 内積空間
**テーマ:** 内積の公理、ノルム、コーシー＝シュワルツの不等式

### §8.1 内積の公理と例
**内容:** 正値性・対称性（エルミート性）・線形性、標準内積や関数空間の内積

- **1. 内積の定義**
  - Definition 8.1-1 (内積・内積空間（Inner Product、Inner Product Space）：実ベクトル空間 $V$ 上で対称性・双線形性・正値性 $\langle\boldsymbol{x},\boldsymbol{x}\rangle>0$（$\boldsymbol{x}\neq\boldsymbol{0}$）を満たす $\langle\cdot,\cdot\rangle$)
  - Example 8.1-1 (標準内積：$\mathbb{R}^3$ で $\langle(1,2,3),(4,-1,2)\rangle=4-2+6=8$ の計算と、3つの公理の確認)
  - Example 8.1-2 (重み付き内積：$\langle\boldsymbol{x},\boldsymbol{y}\rangle=x_1y_1+2x_2y_2$ が $\mathbb{R}^2$ の内積であることを、$\langle\boldsymbol{x},\boldsymbol{x}\rangle=x_1^2+2x_2^2>0$ から確認)
  - Example 8.1-3 (関数空間の内積：$C[0,1]$ で $\langle f,g\rangle=\int_0^1 f(x)g(x)\,dx$ とすると、$\langle x,x^2\rangle=\int_0^1x^3\,dx=1/4$ の計算)
  - Example 8.1-4 (行列空間の内積：$M_2(\mathbb{R})$ の $\langle A,B\rangle=\mathrm{tr}(A^TB)$ が成分ごとの積の和 $\sum a_{ij}b_{ij}$ に一致し内積となることの確認)
  - Example 8.1-5 (内積でない例：$\langle\boldsymbol{x},\boldsymbol{y}\rangle=x_1y_1-x_2y_2$ は $\boldsymbol{x}=(0,1)$ で $\langle\boldsymbol{x},\boldsymbol{x}\rangle=-1<0$ となり正値性を満たさないことの確認)

- **2. 複素内積空間**
  - Remark (複素ベクトル空間では対称性をエルミート対称性 $\langle\boldsymbol{x},\boldsymbol{y}\rangle=\overline{\langle\boldsymbol{y},\boldsymbol{x}\rangle}$ に置き換え、第1変数について線形・第2変数について共役線形（半双線形）とする；標準内積は $\langle\boldsymbol{x},\boldsymbol{y}\rangle=\sum x_i\overline{y_i}$)
  - Example 8.1-6 ($\mathbb{C}^2$ の標準内積：$\boldsymbol{x}=(1,i)$ に対し $\langle\boldsymbol{x},\boldsymbol{x}\rangle=1\cdot 1+i\cdot\overline{i}=2>0$ の計算と、$\langle\boldsymbol{x},i\boldsymbol{x}\rangle=\overline{i}\langle\boldsymbol{x},\boldsymbol{x}\rangle=-2i$ により第2変数の共役線形性を確認)

### §8.2 ノルムと三角不等式
**内容:** 内積から誘導されるノルム、三角不等式の証明

- **1. ノルムの定義と性質**
  - Definition 8.2-1 (内積から誘導されるノルム（Induced Norm）：$\|\boldsymbol{x}\|=\sqrt{\langle\boldsymbol{x},\boldsymbol{x}\rangle}$)
  - Example 8.2-1 (ノルムの計算：$\mathbb{R}^2$ で $\|(3,4)\|=5$、$C[0,\pi]$ で $\|\sin x\|^2=\int_0^\pi\sin^2x\,dx=\pi/2$)
  - Remark (単位ベクトルと正規化：零でないベクトル $\boldsymbol{v}$ に対し $\boldsymbol{v}/\|\boldsymbol{v}\|$ は単位ベクトル)
  - Example 8.2-2 (正規化の計算：$\boldsymbol{v}=(1,2,2)$ は $\|\boldsymbol{v}\|=3$ なので $\boldsymbol{v}/3=(1/3,2/3,2/3)$ が単位ベクトルであることの確認)
  - Proposition 8.2-1 (ノルムの基本性質：$\|c\boldsymbol{x}\|=|c|\|\boldsymbol{x}\|$、$\|\boldsymbol{x}\|=0\iff\boldsymbol{x}=\boldsymbol{0}$、中線定理（平行四辺形の法則）$\|\boldsymbol{x}+\boldsymbol{y}\|^2+\|\boldsymbol{x}-\boldsymbol{y}\|^2=2\|\boldsymbol{x}\|^2+2\|\boldsymbol{y}\|^2$)
  - Proof (内積の双線形性で展開し、交差項が打ち消し合うことを確認する)
  - Example 8.2-3 (内積から誘導されないノルムの例：$\|\boldsymbol{x}\|_1=|x_1|+|x_2|$ は $\boldsymbol{x}=(1,0)$、$\boldsymbol{y}=(0,1)$ で中線定理の左辺 $4+4=8$、右辺 $2+2=4$ となり内積から誘導されないことの確認)

- **2. 三角不等式**
  - Theorem 8.2-1 (三角不等式（Triangle Inequality）：$\|\boldsymbol{x}+\boldsymbol{y}\|\leq\|\boldsymbol{x}\|+\|\boldsymbol{y}\|$)
  - Proof (両辺を2乗し、内積の展開から交差項 $2\langle\boldsymbol{x},\boldsymbol{y}\rangle$ をコーシー＝シュワルツの不等式（§8.3、証明はこの定理に依存しない）で評価する)
  - Example 8.2-4 ($\boldsymbol{x}=(3,4)$、$\boldsymbol{y}=(1,0)$：$\|\boldsymbol{x}+\boldsymbol{y}\|=\|(4,4)\|=4\sqrt{2}\approx 5.66\leq 6=5+1$ の確認；平行なベクトル $(3,4)$ と $(6,8)$ では等号が成立すること)

### §8.3 コーシー＝シュワルツの不等式
**内容:** 不等式の証明と等号成立条件、なす角の定義

- **1. コーシー＝シュワルツの不等式**
  - Theorem 8.3-1 (コーシー＝シュワルツの不等式（Cauchy-Schwarz Inequality）：$|\langle\boldsymbol{x},\boldsymbol{y}\rangle|\leq\|\boldsymbol{x}\|\|\boldsymbol{y}\|$；等号成立は $\boldsymbol{x},\boldsymbol{y}$ が線形従属のとき、かつそのときに限る)
  - Proof ($\boldsymbol{y}\neq\boldsymbol{0}$ のとき $\|\boldsymbol{x}-t\boldsymbol{y}\|^2\geq 0$ を $t$ の2次式とみなして判別式 $\leq 0$ を用いる；等号は判別式が $0$ となり $\boldsymbol{x}=t\boldsymbol{y}$ をとれる場合)
  - Example 8.3-1 ($\boldsymbol{x}=(1,2,3)$、$\boldsymbol{y}=(2,0,1)$：$\langle\boldsymbol{x},\boldsymbol{y}\rangle=5$、$\|\boldsymbol{x}\|^2=14$、$\|\boldsymbol{y}\|^2=5$ より $25\leq 70$ の確認)
  - Example 8.3-2 (等号の成立：$\boldsymbol{x}=(1,2)$、$\boldsymbol{y}=(2,4)$ で $\langle\boldsymbol{x},\boldsymbol{y}\rangle^2=100=5\cdot 20=\|\boldsymbol{x}\|^2\|\boldsymbol{y}\|^2$)
  - Example 8.3-3 (関数空間：$C[0,1]$ の $f=1$、$g=x$ に対し $\langle f,g\rangle=1/2$、$\|f\|^2=1$、$\|g\|^2=1/3$ より $1/4\leq 1/3$ の確認)

- **2. なす角**
  - Definition 8.3-1 (ベクトルのなす角（Angle Between Vectors）：非零ベクトル $\boldsymbol{x},\boldsymbol{y}$ に対し $\cos\theta=\dfrac{\langle\boldsymbol{x},\boldsymbol{y}\rangle}{\|\boldsymbol{x}\|\|\boldsymbol{y}\|}$ で定まる $\theta\in[0,\pi]$；コーシー＝シュワルツの不等式によりこの比は $[-1,1]$ に入る)
  - Example 8.3-4 ($(1,0,1)$ と $(0,1,1)$ のなす角：$\cos\theta=1/2$ より $\theta=\pi/3$)
  - Remark (関数空間でも角度が定義でき、$C[-\pi,\pi]$ の $\sin x$ と $\cos x$ は $\cos\theta=0$、すなわち直交する)

### §8.4 直交性と直交補空間
**内容:** 直交の定義、直交補空間、直交分解と射影定理

- **1. 直交の定義**
  - Definition 8.4-1 (直交（Orthogonality）：$\langle\boldsymbol{x},\boldsymbol{y}\rangle=0$ のとき $\boldsymbol{x}\perp\boldsymbol{y}$)
  - Example 8.4-1 ($\mathbb{R}^3$ で $\langle(1,2,-1),(3,-1,1)\rangle=3-2-1=0$ より直交することの確認)
  - Proposition 8.4-1 (ピタゴラスの定理：$\boldsymbol{x}\perp\boldsymbol{y}$ ならば $\|\boldsymbol{x}+\boldsymbol{y}\|^2=\|\boldsymbol{x}\|^2+\|\boldsymbol{y}\|^2$)
  - Proof (内積の展開で交差項 $2\langle\boldsymbol{x},\boldsymbol{y}\rangle$ が零となる)
  - Example 8.4-2 ($\boldsymbol{x}=(3,0)$、$\boldsymbol{y}=(0,4)$：$\|\boldsymbol{x}+\boldsymbol{y}\|^2=25=9+16$ の確認)

- **2. 直交補空間**
  - Definition 8.4-2 (直交補空間（Orthogonal Complement）：部分空間 $W$ に対し $W^\perp=\{\boldsymbol{y}\mid\langle\boldsymbol{y},\boldsymbol{w}\rangle=0\ \forall\boldsymbol{w}\in W\}$)
  - Example 8.4-3 ($\mathbb{R}^3$ の $W=\mathrm{Span}\{(1,1,1)\}$ の直交補空間は平面 $x+y+z=0$ であり、$\dim W+\dim W^\perp=1+2=3$ となることの確認)
  - Proposition 8.4-2 (直交補空間は部分空間である)
  - Proof (3条件を内積の線形性から確認する)

- **3. 射影定理**
  - Theorem 8.4-1 (直交分解定理・射影定理（Orthogonal Decomposition Theorem）：有限次元内積空間 $V$ とその部分空間 $W$ に対し $V=W\oplus W^\perp$)
  - Proof ($W$ の正規直交基底（§9.2 で構成を扱う）を用いて $\boldsymbol{v}$ の $W$ 成分を定め、残りが $W^\perp$ に入ることを確認する；$W\cap W^\perp=\{\boldsymbol{0}\}$ は $\langle\boldsymbol{x},\boldsymbol{x}\rangle=0$ から)
  - Example 8.4-4 ($\boldsymbol{v}=(1,2,3)$ を $W=\mathrm{Span}\{(1,1,1)\}$ に関して分解：$W$ 成分 $(2,2,2)$ と $W^\perp$ 成分 $(-1,0,1)$ で、後者が $x+y+z=0$ を満たすことの確認)

### §8.5 射影作用素の理論
**内容:** 直交射影の代数的特徴づけ、射影と部分空間の対応

- **1. 直交射影の定義と公式**
  - Definition 8.5-1 (直交射影作用素（Orthogonal Projection Operator）：射影定理の分解 $\boldsymbol{v}=\boldsymbol{w}+\boldsymbol{w}'$（$\boldsymbol{w}\in W$、$\boldsymbol{w}'\in W^\perp$）に対し $P_W\boldsymbol{v}=\boldsymbol{w}$)
  - Example 8.5-1 ($\mathbb{R}^2$ の直線 $W=\mathrm{Span}\{(1,1)\}$ への射影：$P=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$ により $P(3,1)^T=(2,2)^T$ となることの計算)
  - Proposition 8.5-1 ($W$ の正規直交基底 $\boldsymbol{u}_1,\dots,\boldsymbol{u}_k$ に対し $P_W\boldsymbol{v}=\sum\langle\boldsymbol{v},\boldsymbol{u}_i\rangle\boldsymbol{u}_i$)
  - Proof ($\boldsymbol{v}-\sum\langle\boldsymbol{v},\boldsymbol{u}_i\rangle\boldsymbol{u}_i$ が各 $\boldsymbol{u}_j$ と直交することを確認する)
  - Example 8.5-2 ($\boldsymbol{u}=(1,2,2)/3$ の張る直線への射影：$P_W(3,0,0)=\langle(3,0,0),\boldsymbol{u}\rangle\boldsymbol{u}=(1/3,2/3,2/3)$ の計算)

- **2. 射影作用素の代数的特徴づけ**
  - Theorem 8.5-1 (射影作用素の特徴づけ：線形変換 $P$ が直交射影作用素 $\iff$ $P^2=P$（べき等性）かつ $P^*=P$（自己随伴性）)
  - Proof (必要性は射影の2回適用が1回に等しいこと、および $\langle P\boldsymbol{x},\boldsymbol{y}\rangle=\langle P\boldsymbol{x},P\boldsymbol{y}\rangle=\langle\boldsymbol{x},P\boldsymbol{y}\rangle$ から；十分性は $\mathrm{Im}\,P$ への射影が $P$ に一致することを示す)
  - Example 8.5-3 (Example 8.5-1 の $P$ は $P^2=P$ かつ $P^T=P$ を満たすことの確認)
  - Example 8.5-4 (斜交射影：$Q=\begin{pmatrix}1&1\\0&0\end{pmatrix}$ は $Q^2=Q$ だが $Q^T\neq Q$ であり、直交射影でないことの確認)
  - Proposition 8.5-2 ($P$ が $W$ への直交射影のとき、$I-P$ は $W^\perp$ への直交射影である)
  - Proof ($(I-P)^2=I-2P+P^2=I-P$ と $(I-P)^*=I-P$ から、像が $\ker P=W^\perp$ であることを確認する)
  - Example 8.5-5 (Example 8.5-1 の $P$ に対し $I-P=\frac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ が直線 $\mathrm{Span}\{(1,-1)\}$ への射影であることの確認)

---

## Chapter 9: 正規直交基底
**テーマ:** グラム＝シュミットの直交化法、QR分解

### §9.1 正規直交系と正規直交基底
**内容:** 正規直交基底の性質、フーリエ係数による表示

- **1. 正規直交系**
  - Definition 9.1-1 (正規直交系（Orthonormal System）・正規直交基底（Orthonormal Basis）：$\langle\boldsymbol{u}_i,\boldsymbol{u}_j\rangle=\delta_{ij}$ を満たすベクトルの組；それが基底でもあるもの)
  - Example 9.1-1 ($\mathbb{R}^2$ の回転した正規直交基底：$\boldsymbol{u}_1=(\sqrt{3}/2,\,1/2)$、$\boldsymbol{u}_2=(-1/2,\,\sqrt{3}/2)$ が $\|\boldsymbol{u}_i\|=1$ かつ $\langle\boldsymbol{u}_1,\boldsymbol{u}_2\rangle=-\sqrt{3}/4+\sqrt{3}/4=0$ を満たすことの確認)
  - Example 9.1-2 (関数空間の正規直交系：$C[-\pi,\pi]$ の内積 $\int_{-\pi}^{\pi}fg\,dx$ に関して $\|\sin x\|^2=\|\cos x\|^2=\pi$、$\langle\sin x,\cos x\rangle=0$ より $\{\sin x/\sqrt{\pi},\,\cos x/\sqrt{\pi}\}$ が正規直交系であることの確認)
  - Example 9.1-3 (直交だが正規でない例：$(1,1)$ と $(1,-1)$ は直交するがノルムが $\sqrt{2}$ であり、$\sqrt{2}$ で割って正規化すると正規直交基底になることの確認)

- **2. 正規直交基底の性質**
  - Proposition 9.1-1 (正規直交系は線形独立である)
  - Proof (線形関係式 $\sum c_i\boldsymbol{u}_i=\boldsymbol{0}$ と $\boldsymbol{u}_j$ との内積をとり $c_j=0$ を得る)
  - Proposition 9.1-2 (フーリエ係数による座標表示：$\boldsymbol{v}=\sum\langle\boldsymbol{v},\boldsymbol{u}_i\rangle\boldsymbol{u}_i$)
  - Proof ($\boldsymbol{v}=\sum c_j\boldsymbol{u}_j$ と $\boldsymbol{u}_i$ との内積をとり $c_i=\langle\boldsymbol{v},\boldsymbol{u}_i\rangle$ を得る)
  - Example 9.1-4 (座標の計算：$\boldsymbol{u}_1=(1,1)/\sqrt{2}$、$\boldsymbol{u}_2=(1,-1)/\sqrt{2}$ に関する $\boldsymbol{v}=(3,1)$ の座標 $\langle\boldsymbol{v},\boldsymbol{u}_1\rangle=2\sqrt{2}$、$\langle\boldsymbol{v},\boldsymbol{u}_2\rangle=\sqrt{2}$ と、$2\sqrt{2}\boldsymbol{u}_1+\sqrt{2}\boldsymbol{u}_2=(2,2)+(1,-1)=(3,1)$ の確認)
  - Proposition 9.1-3 (パーセヴァルの等式：$\|\boldsymbol{v}\|^2=\sum|\langle\boldsymbol{v},\boldsymbol{u}_i\rangle|^2$)
  - Proof (Proposition 9.1-2 を $\|\boldsymbol{v}\|^2=\langle\boldsymbol{v},\boldsymbol{v}\rangle$ に代入し、直交性で交差項を消す)
  - Example 9.1-5 (Example 9.1-4 の確認：$\|\boldsymbol{v}\|^2=10=(2\sqrt{2})^2+(\sqrt{2})^2=8+2$)
  - Remark (各項 $\langle\boldsymbol{v},\boldsymbol{u}_i\rangle\boldsymbol{u}_i$ は $\boldsymbol{u}_i$ の張る直線への直交射影（§8.5）であり、正規直交基底は座標が内積だけで求まる点が利点である)

### §9.2 グラム＝シュミット直交化のアルゴリズム
**内容:** 正規直交系を構成するアルゴリズムの導出

- **1. グラム＝シュミットの直交化定理**
  - Theorem 9.2-1 (グラム＝シュミットの直交化定理（Gram-Schmidt Process）：線形独立な $\boldsymbol{v}_1,\dots,\boldsymbol{v}_k$ に対し、$\boldsymbol{w}_m=\boldsymbol{v}_m-\sum_{j<m}\langle\boldsymbol{v}_m,\boldsymbol{u}_j\rangle\boldsymbol{u}_j$、$\boldsymbol{u}_m=\boldsymbol{w}_m/\|\boldsymbol{w}_m\|$ とすると $\{\boldsymbol{u}_i\}$ は正規直交系で、各 $m$ について $\mathrm{Span}\{\boldsymbol{u}_1,\dots,\boldsymbol{u}_m\}=\mathrm{Span}\{\boldsymbol{v}_1,\dots,\boldsymbol{v}_m\}$)
  - Proof (帰納法：既に作った $\boldsymbol{u}_1,\dots,\boldsymbol{u}_{m-1}$ との内積が $\langle\boldsymbol{w}_m,\boldsymbol{u}_i\rangle=\langle\boldsymbol{v}_m,\boldsymbol{u}_i\rangle-\langle\boldsymbol{v}_m,\boldsymbol{u}_i\rangle=0$ となること；$\boldsymbol{w}_m\neq\boldsymbol{0}$ は $\boldsymbol{v}_m$ が前のスパンに属さないこと；スパンの一致は両者が互いの線形結合となることから)
  - Example 9.2-1 (2本のベクトルの直交化：$\boldsymbol{v}_1=(1,1)$、$\boldsymbol{v}_2=(1,0)$ から $\boldsymbol{u}_1=(1,1)/\sqrt{2}$、$\boldsymbol{w}_2=(1,0)-\tfrac{1}{\sqrt{2}}\boldsymbol{u}_1=(1/2,-1/2)$、$\boldsymbol{u}_2=(1,-1)/\sqrt{2}$ の計算)

- **2. アルゴリズムの意味と注意**
  - Remark (各段階で既に求めた方向の成分を引き算して残りを直交成分として取り出す「彫刻」の操作；$\langle\boldsymbol{v}_m,\boldsymbol{u}_j\rangle\boldsymbol{u}_j$ は直交射影である)
  - Example 9.2-2 (線形従属な入力：$\boldsymbol{v}_1=(1,0)$、$\boldsymbol{v}_2=(0,1)$、$\boldsymbol{v}_3=(1,1)$ では $\boldsymbol{w}_3=(1,1)-(1,0)-(0,1)=\boldsymbol{0}$ となり、線形従属性が $\boldsymbol{w}_m=\boldsymbol{0}$ として検出されることの確認)

### §9.3 グラム＝シュミット法の計算例
**内容:** 具体例による正規直交基底の構成

- **1. 数ベクトル空間と多項式空間での計算**
  - Example 9.3-1 ($\mathbb{R}^3$ における正規直交基底の構成：線形独立な3ベクトルからグラム＝シュミット法で $\boldsymbol{u}_1,\boldsymbol{u}_2,\boldsymbol{u}_3$ を順に求める計算)
  - Example 9.3-2 (多項式空間の直交化：$\mathbb{R}[x]_{\leq 2}$ に内積 $\langle f,g\rangle=\int_{-1}^{1}fg\,dx$ を入れ、$1,x,x^2$ から $\boldsymbol{u}_1=1/\sqrt{2}$、$\boldsymbol{u}_2=\sqrt{3/2}\,x$、$\boldsymbol{w}_3=x^2-1/3$（$\|\boldsymbol{w}_3\|^2=8/45$）、$\boldsymbol{u}_3=\sqrt{45/8}\,(x^2-1/3)$ を得る計算（ルジャンドル多項式））

- **2. 正規直交基底の存在と部分空間**
  - Corollary 9.3-1 (有限次元内積空間は正規直交基底をもち、任意の正規直交系は正規直交基底に拡張できる)
  - Proof (任意の基底にグラム＝シュミットの直交化定理を適用する；拡張は Theorem 2.4-1 の拡張と合わせて直交化する)
  - Example 9.3-3 (平面の正規直交基底：$\mathbb{R}^3$ の平面 $x+y+z=0$ の基底 $(1,-1,0)$、$(0,1,-1)$ から $\boldsymbol{u}_1=(1,-1,0)/\sqrt{2}$、$\boldsymbol{w}_2=(1/2,1/2,-1)$、$\boldsymbol{u}_2=(1,1,-2)/\sqrt{6}$ を得ることの計算)
  - Remark (各ステップで途中の $\boldsymbol{w}_m$ をスカラー倍で整数ベクトルにしてから正規化すると計算が楽になる)

### §9.4 QR分解
**内容:** 直交化プロセスからのQR分解の導出、最小二乗法への応用

- **1. QR分解の存在と一意性**
  - Theorem 9.4-1 (QR分解（QR Decomposition）の存在：列フルランクな $m\times n$ 実行列 $A$ は、列が正規直交な $Q$ と対角成分が正の上三角行列 $R$ の積 $A=QR$ に書ける)
  - Proof (列ベクトルにグラム＝シュミット法を適用して $\boldsymbol{a}_j=\sum_{i\leq j}\langle\boldsymbol{a}_j,\boldsymbol{u}_i\rangle\boldsymbol{u}_i$ を行列の形に書き直す)
  - Example 9.4-1 ($A=\begin{pmatrix}1&1\\1&0\\0&1\end{pmatrix}$ の QR分解：$\boldsymbol{u}_1=(1,1,0)/\sqrt{2}$、$\boldsymbol{u}_2=(1,-1,2)/\sqrt{6}$、$R=\begin{pmatrix}\sqrt{2}&1/\sqrt{2}\\0&\sqrt{6}/2\end{pmatrix}$ を求め、$QR$ が $A$ に一致することの確認)
  - Proposition 9.4-1 (QR分解の一意性：$R$ の対角成分を正と定めるとき、$A=QR$ は一意である)
  - Proof ($Q_1R_1=Q_2R_2$ とすると $Q_2^TQ_1=R_2R_1^{-1}$ は直交かつ上三角で対角成分が正であり、単位行列に限られる)

- **2. 最小二乗法への応用**
  - Proposition 9.4-2 (QR分解を用いた最小二乗解：$A=QR$ のとき最小二乗解は $R\boldsymbol{x}=Q^T\boldsymbol{b}$ の解)
  - Proof (正規方程式 $A^TA\boldsymbol{x}=A^T\boldsymbol{b}$ に $A=QR$ を代入し、$Q^TQ=I$ と $R$ の可逆性を用いる)
  - Example 9.4-2 (直線の当てはめ：点 $(0,1),(1,2),(2,2)$ に直線 $y=a+bx$ を当てはめる超過決定系 $A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$、$\boldsymbol{b}=(1,2,2)^T$ について、正規方程式 $3a+3b=5$、$3a+5b=6$ を解いて $(a,b)=(7/6,\,1/2)$ を得、$R\boldsymbol{x}=Q^T\boldsymbol{b}$ の解と一致することの確認)
  - Remark (数値計算では $A^TA$ を作ると条件数が2乗になるため、QR分解を経由する方が安定である)

---

## Chapter 10: 随伴作用素
**テーマ:** 随伴の定義、自己随伴・歪自己随伴・ユニタリ・正規作用素

### §10.1 随伴作用素の定義
**内容:** 内積空間における随伴作用素、行列表現における共役転置

- **1. 随伴作用素の定義**
  - Definition 10.1-1 (随伴作用素（Adjoint Operator）：内積空間 $V$ の線形変換 $T$ に対し、すべての $\boldsymbol{x},\boldsymbol{y}$ で $\langle T\boldsymbol{x},\boldsymbol{y}\rangle=\langle\boldsymbol{x},T^*\boldsymbol{y}\rangle$ を満たす線形変換 $T^*$)
  - Example 10.1-1 ($T=A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ に対し $T^*=A^T$ とすると、$\boldsymbol{x}=\boldsymbol{e}_1$、$\boldsymbol{y}=\boldsymbol{e}_2$ で $\langle T\boldsymbol{x},\boldsymbol{y}\rangle=3=\langle\boldsymbol{x},T^*\boldsymbol{y}\rangle$ となることの確認)

- **2. 存在と一意性、行列表現**
  - Theorem 10.1-1 (随伴作用素の存在と一意性：有限次元内積空間の線形変換 $T$ に対し $T^*$ はただ1つ存在する)
  - Proof (各 $\boldsymbol{y}$ に対し $\boldsymbol{x}\mapsto\langle T\boldsymbol{x},\boldsymbol{y}\rangle$ は線形汎関数であり、リースの表現定理（正規直交基底によるフーリエ展開）で $\langle\boldsymbol{x},\boldsymbol{z}\rangle$ の形に一意に表せるので $T^*\boldsymbol{y}=\boldsymbol{z}$ と定める；一意性は内積の非退化性から)
  - Example 10.1-2 (回転の随伴：$\mathbb{R}^2$ の $\theta$ 回転 $R_\theta$ の随伴は $R_\theta^T=R_{-\theta}$（逆回転）であることの確認)
  - Proposition 10.1-1 (行列表現：正規直交基底に関する $T$ の表現行列を $A$ とすると、$T^*$ の表現行列は共役転置 $A^*=\overline{A}^T$ である)
  - Proof (座標が内積で $a_{ij}=\langle T\boldsymbol{u}_j,\boldsymbol{u}_i\rangle$ と書けることから、$T^*$ の成分が $\overline{a_{ji}}$ となる)
  - Example 10.1-3 (複素行列の随伴：$A=\begin{pmatrix}1&i\\2&3\end{pmatrix}$ に対し $A^*=\begin{pmatrix}1&2\\-i&3\end{pmatrix}$ であり、$\boldsymbol{x}=\boldsymbol{e}_2$、$\boldsymbol{y}=\boldsymbol{e}_1$ で $\langle A\boldsymbol{x},\boldsymbol{y}\rangle=i=\langle\boldsymbol{x},A^*\boldsymbol{y}\rangle$ となることの確認)

- **3. 随伴作用素の代数的性質**
  - Proposition 10.1-2 (随伴の演算規則：$(S+T)^*=S^*+T^*$、$(cT)^*=\overline{c}T^*$、$(ST)^*=T^*S^*$、$(T^*)^*=T$)
  - Proof (定義式 $\langle T\boldsymbol{x},\boldsymbol{y}\rangle=\langle\boldsymbol{x},T^*\boldsymbol{y}\rangle$ を繰り返し適用し、一意性を用いる)
  - Example 10.1-4 ($S=\begin{pmatrix}1&1\\0&1\end{pmatrix}$、$T=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ に対し $(ST)^T=T^TS^T=\begin{pmatrix}1&1\\1&0\end{pmatrix}$ となることの確認)
  - Remark (量子力学における物理量は自己随伴作用素として扱われ、随伴は「転置の一般化」である)

### §10.2 自己随伴・歪自己随伴・ユニタリ作用素
**内容:** 各作用素の定義と具体例

- **1. 各種作用素の定義と例**
  - Definition 10.2-1 (自己随伴作用素（Self-Adjoint Operator）$T^*=T$、歪自己随伴作用素（Skew-Adjoint Operator）$T^*=-T$、ユニタリ作用素（Unitary Operator）$T^*T=TT^*=I$)
  - Example 10.2-1 (自己随伴行列：$A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$ が $A^*=A$ を満たすことの確認；実の場合は対称行列に対応する)
  - Example 10.2-2 (歪自己随伴行列：$B=\begin{pmatrix}i&1\\-1&2i\end{pmatrix}$ が $B^*=-B$ を満たすことの確認；実の場合は交代行列に対応する)
  - Example 10.2-3 (ユニタリ行列：$U=\dfrac{1}{\sqrt{2}}\begin{pmatrix}1&i\\i&1\end{pmatrix}$ が $U^*U=I$ を満たすことの確認；実の場合は直交行列に対応する)

- **2. ユニタリ作用素の性質**
  - Proposition 10.2-1 (ユニタリの同値条件：$T$ がユニタリ $\iff$ すべての $\boldsymbol{x},\boldsymbol{y}$ で $\langle T\boldsymbol{x},T\boldsymbol{y}\rangle=\langle\boldsymbol{x},\boldsymbol{y}\rangle$ $\iff$ ノルムを保存する)
  - Proof ($\langle T\boldsymbol{x},T\boldsymbol{y}\rangle=\langle\boldsymbol{x},T^*T\boldsymbol{y}\rangle$ を用い、ノルム保存から内積保存は分極恒等式で従う)
  - Example 10.2-4 (回転によるノルムの保存：$R_{\pi/2}(1,2)^T=(-2,1)^T$ で $\|(-2,1)\|=\sqrt{5}=\|(1,2)\|$ の確認)
  - Proposition 10.2-2 (正方行列 $U$ がユニタリ $\iff$ $U$ の列ベクトルが $\mathbb{C}^n$ の正規直交基底をなす)
  - Proof ($U^*U$ の $(i,j)$ 成分は列ベクトルの内積 $\langle\boldsymbol{u}_j,\boldsymbol{u}_i\rangle$ に等しい)
  - Example 10.2-5 (Example 10.2-3 の $U$ の列 $\frac{1}{\sqrt{2}}(1,i)^T$、$\frac{1}{\sqrt{2}}(i,1)^T$ が正規直交基底をなすことの確認)
  - Remark (§8.5 の直交射影作用素は自己随伴かつべき等であり、自己随伴作用素の代表例である)

### §10.3 正規作用素とスペクトル定理への橋渡し
**内容:** 正規作用素の定義と性質の概要

- **1. 正規作用素**
  - Definition 10.3-1 (正規作用素（Normal Operator）：$TT^*=T^*T$ を満たす作用素)
  - Example 10.3-1 (正規だが自己随伴でもユニタリでもない例：$A=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ は $AA^T=A^TA=2I$ を満たし、$A^T\neq A$、$A^TA\neq I$ であることの確認)
  - Example 10.3-2 (正規でない例：$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ は $AA^T=\begin{pmatrix}2&1\\1&1\end{pmatrix}$、$A^TA=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ で一致しないことの確認)

- **2. 包含関係と性質**
  - Proposition 10.3-1 (自己随伴作用素、歪自己随伴作用素、ユニタリ作用素はすべて正規作用素である)
  - Proof ($T^*=T$、$T^*=-T$、$T^*=T^{-1}$ をそれぞれ $TT^*$ と $T^*T$ に代入して一致を確認する)
  - Proposition 10.3-2 (正規作用素の特徴づけ：$T$ が正規 $\iff$ すべての $\boldsymbol{x}$ で $\|T\boldsymbol{x}\|=\|T^*\boldsymbol{x}\|$)
  - Proof ($\|T\boldsymbol{x}\|^2=\langle T^*T\boldsymbol{x},\boldsymbol{x}\rangle$ と $\|T^*\boldsymbol{x}\|^2=\langle TT^*\boldsymbol{x},\boldsymbol{x}\rangle$ を比較し、自己随伴作用素 $T^*T-TT^*$ が零であることを分極恒等式から導く)
  - Example 10.3-3 (Example 10.3-1 の $A$ と $\boldsymbol{x}=(1,0)^T$：$\|A\boldsymbol{x}\|=\|(1,-1)\|=\sqrt{2}=\|(1,1)\|=\|A^T\boldsymbol{x}\|$ の確認)
  - Remark (正規作用素はユニタリ行列で対角化可能であることが第11章で示される（スペクトル定理への接続）)

---

## Chapter 11: 対称行列と正規行列
**テーマ:** 実対称行列の直交対角化、エルミート行列、ユニタリ行列、ミニマックス原理

### §11.1 実対称行列の固有値
**内容:** 固有値がすべて実数であることの証明

- **1. 補題：エルミート形式の実数性**
  - Lemma 11.1-1 (実対称行列 $A$ と任意の $\boldsymbol{x}\in\mathbb{C}^n$ に対し $\boldsymbol{x}^*A\boldsymbol{x}$ は実数である)
  - Proof (複素共役をとると $\overline{\boldsymbol{x}^*A\boldsymbol{x}}=\boldsymbol{x}^TA^*\overline{\boldsymbol{x}}$ となり、転置をとって $A^*=A$ を用いる)
  - Example 11.1-1 ($A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$、$\boldsymbol{x}=(1,i)^T$：$A\boldsymbol{x}=(2+i,\,1+2i)^T$、$\boldsymbol{x}^*A\boldsymbol{x}=(2+i)-i(1+2i)=4$ が実数となる計算)

- **2. 固有値の実数性**
  - Theorem 11.1-1 (実対称行列の固有値はすべて実数である)
  - Proof ($A\boldsymbol{x}=\lambda\boldsymbol{x}$（$\boldsymbol{x}\neq\boldsymbol{0}$）に左から $\boldsymbol{x}^*$ を掛けて $\lambda=\boldsymbol{x}^*A\boldsymbol{x}/\boldsymbol{x}^*\boldsymbol{x}$ を得、Lemma 11.1-1 から実数となる)
  - Example 11.1-2 ($A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の特性方程式 $t^2-4t+3=0$ から固有値 $1,3$ がともに実数であることの確認)
  - Example 11.1-3 (対称性が必要な例：$B=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ は対称でなく、固有値 $\pm i$ が実数でないことの確認)
  - Example 11.1-4 (3次の実対称行列：$A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ の特性多項式 $(t-2)\big((t-2)^2-2\big)$ から固有値 $2,\,2\pm\sqrt{2}$ がすべて実数であることの確認)
  - Remark (物理学では観測可能な量（エネルギーなど）を表す演算子がエルミート行列で固有値が実数となることが重要である)

### §11.2 実対称行列の固有ベクトルの直交性
**内容:** 異なる固有値に属する固有ベクトルの直交性の証明

- **1. 固有ベクトルの直交性**
  - Theorem 11.2-1 (実対称行列の異なる固有値に属する固有ベクトルは直交する)
  - Proof ($\lambda_1\langle\boldsymbol{x}_1,\boldsymbol{x}_2\rangle=\langle A\boldsymbol{x}_1,\boldsymbol{x}_2\rangle=\langle\boldsymbol{x}_1,A\boldsymbol{x}_2\rangle=\lambda_2\langle\boldsymbol{x}_1,\boldsymbol{x}_2\rangle$ から $(\lambda_1-\lambda_2)\langle\boldsymbol{x}_1,\boldsymbol{x}_2\rangle=0$)
  - Example 11.2-1 ($A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の固有ベクトル $(1,1)^T$（固有値 $3$）と $(1,-1)^T$（固有値 $1$）の内積が $0$ であることの確認)
  - Example 11.2-2 (3次の例：$A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ の固有ベクトル $(1,0,-1)^T$、$(1,-\sqrt{2},1)^T$、$(1,\sqrt{2},1)^T$（固有値 $2,\,2+\sqrt{2},\,2-\sqrt{2}$）が互いに直交することの確認)

- **2. 重複固有値の場合**
  - Proposition 11.2-1 (実対称行列の異なる固有空間は互いに直交し、同じ固有空間内ではグラム＝シュミット法で正規直交基底をとれる)
  - Proof (Theorem 11.2-1 を異なる固有空間の任意のベクトルに適用し、各固有空間にグラム＝シュミットの直交化定理を適用する)
  - Example 11.2-3 ($A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$：$W(2)=\mathrm{Span}\{(1,1,1)\}$ と $W(-1)=\{x+y+z=0\}$ は直交し、$W(-1)$ の正規直交基底 $(1,-1,0)/\sqrt{2}$、$(1,1,-2)/\sqrt{6}$ が Example 9.3-3 と同様に得られることの確認)
  - Remark (重複固有値の場合、同じ固有空間内のベクトルは自動では直交しない。基底を選んで直交化する必要がある)

### §11.3 スペクトル定理（実対称行列版）
**内容:** 実対称行列の直交行列による対角化

- **1. スペクトル定理**
  - Theorem 11.3-1 (実対称行列のスペクトル定理：実正方行列 $A$ が直交行列 $Q$ により $Q^TAQ$ が対角行列となる（直交対角化可能）$\iff$ $A$ は対称行列)
  - Proof (直交対角化可能ならば対称であることは $A=QDQ^T$ の転置をとって確認する；対称ならば直交対角化可能であることは、Theorem 11.1-1 により実固有ベクトル $\boldsymbol{q}_1$ をとり、その直交補空間 $\boldsymbol{q}_1^\perp$ が $A$ で不変であることから次元に関する帰納法を用いる)
  - Example 11.3-1 ($A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の直交対角化：$Q=\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ で $Q^TAQ=\mathrm{diag}(3,1)$ となることの確認)
  - Example 11.3-2 (重複固有値をもつ例：$A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ に対し、列が $(1,1,1)/\sqrt{3}$、$(1,-1,0)/\sqrt{2}$、$(1,1,-2)/\sqrt{6}$ の直交行列 $Q$ で $Q^TAQ=\mathrm{diag}(2,-1,-1)$ となることの確認)
  - Example 11.3-3 (直交対角化できない例：$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ は対称でなく、実際に対角化可能でもないことの確認)

- **2. 応用と意味**
  - Proposition 11.3-1 (対称行列の冪と逆行列：$A=QDQ^T$ のとき $A^k=QD^kQ^T$、$A$ が正則なら $A^{-1}=QD^{-1}Q^T$)
  - Proof ($Q^TQ=I$ を用いて内部の $Q^TQ$ を消去する)
  - Example 11.3-4 (Example 11.3-1 の $A$ について $A^2=Q\,\mathrm{diag}(9,1)\,Q^T=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ の計算と、直接の積との一致の確認)
  - Remark (対角化は元の行列を互いに直交する軸方向の単なる定数倍に分解することであり、慣性主軸や主成分分析の基礎である)

### §11.4 エルミート行列と正規行列
**内容:** エルミート行列・正規行列の定義、ユニタリ対角化可能性

- **1. エルミート行列・ユニタリ行列**
  - Definition 11.4-1 (エルミート行列（Hermitian Matrix）$A^*=A$・ユニタリ行列（Unitary Matrix）$U^*U=I$：複素成分の行列に対する対称行列・直交行列の一般化)
  - Example 11.4-1 (エルミート行列：$A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$ の固有値が特性多項式 $t^2-5t+4=(t-1)(t-4)$ から $1,4$ で実数であることの確認)
  - Example 11.4-2 (ユニタリ行列：$U=\frac{1}{\sqrt{2}}\begin{pmatrix}1&i\\i&1\end{pmatrix}$ の固有値が $\frac{1\pm i}{\sqrt{2}}$ で絶対値 $1$ となることの確認)
  - Remark (エルミート行列の対角成分は $\overline{a_{ii}}=a_{ii}$ より実数である)

- **2. シューアの補題**
  - Lemma 11.4-1 (シューアの補題（Schur's Lemma）：任意の複素正方行列 $A$ に対し、ユニタリ行列 $U$ が存在して $U^*AU$ は上三角行列となる)
  - Proof (複素数の範囲で固有値と単位固有ベクトル $\boldsymbol{x}_1$ をとり、$\boldsymbol{x}_1$ を含む正規直交基底へ拡張して $(n-1)$ 次の部分に帰納法を適用する)
  - Example 11.4-3 ($A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ の固有値 $\pm i$ と単位固有ベクトル $\frac{1}{\sqrt{2}}(1,i)^T$、$\frac{1}{\sqrt{2}}(i,1)^T$ からユニタリ行列 $U$ を作り、$U^*AU=\mathrm{diag}(i,-i)$ が得られることの確認)

- **3. 正規行列のスペクトル定理**
  - Theorem 11.4-1 (正規行列のスペクトル定理（Spectral Theorem）：複素正方行列 $A$ について「$A$ が正規」「$A$ がユニタリ対角化可能」「$A$ の固有ベクトルからなる $\mathbb{C}^n$ の正規直交基底が存在する」は同値)
  - Proof (シューアの補題の上三角行列 $T$ が正規であれば対角成分以外が零になることを成分の比較で示す；残りの同値は直接確認する)
  - Example 11.4-4 (正規行列のユニタリ対角化：$A=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ の固有値 $1\pm i$ と、直交する固有ベクトル $(1,\pm i)^T/\sqrt{2}$ の計算)
  - Example 11.4-5 (正規でない行列：$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ は固有ベクトルが1次元しかなくユニタリ対角化できないことの確認)
  - Corollary 11.4-1 (エルミート行列の固有値は実数、ユニタリ行列の固有値は絶対値 $1$、歪エルミート行列の固有値は純虚数)
  - Proof (Theorem 11.4-1 でユニタリ対角化 $A=UDU^*$ とし、$A^*=A$、$A^*A=I$、$A^*=-A$ を $D$ の対角成分に適用する)
  - Example 11.4-6 (Example 11.4-2 の確認：$U$ の固有値 $\frac{1\pm i}{\sqrt{2}}$ は絶対値 $1$)
  - Remark (対角化可能性のまとめ：一般の行列は幾何的重複度 = 代数的重複度のとき、正規行列はユニタリ、実対称行列は直交行列で対角化可能)

### §11.5 レイリー商とミニマックス原理
**内容:** レイリー商の最大最小、クーラン・フィッシャーのミニマックス原理と固有値の摂動評価

- **1. レイリー商**
  - Definition 11.5-1 (レイリー商：$\mathbf{x} \neq \mathbf{0}$ に対し、次の実数を $A$ のレイリー商（Rayleigh quotient）という。 $R_A(\mathbf{x}) = \frac{\langle A \mathbf{x}, \mathbf{x} \rangle}{\langle \mathbf{x}, \mathbf{x} \rangle}$)
  - Example 11.5-1 (レイリー商の値：$A = \mathrm{diag}(3, 1)$ では $R_A(x, y) = (3x^2 + y^2)/(x^2 + y^2)$ である。$(1, 0)$ で $3$、$(0, 1)$ で $1$、$(1, 1)$ で $2$ となる)
  - Theorem 11.5-1 (固有値の最大最小による特徴付け：任意の $\mathbf{x} \neq \mathbf{0}$ について $\lambda_n \leq R_A(\mathbf{x}) \leq \lambda_1$ であり、次が成り立つ。 $\lambda_1 = \max_{\mathbf{x} \neq \mathbf{0}} R_A(\mathbf{x}), \lambda_n = \min_{\mathbf{x} \neq \mathbf{0}} R_A(\mathbf{x})$)
  - Proof ($\mathbf{x} = \sum c_i \mathbf{u}_i$ とおくと、正規直交性により次の式を得る)

- **2. クーラン・フィッシャーのミニマックス原理**
  - Theorem 11.5-2 (ミニマックス原理：$k = 1, \ldots, n$ について次が成り立つ。ここで $S$ は $\mathbb{C}^n$ の部分空間を動き、$\mathbf{x}$ は $S$ の $\mathbf{0}$ でない元を動く。 $\lambda_k = \max_{\dim S = k} \; \min_{\mathbf{x} \in S} R_A(\mathbf{x}) = \min_{\dim S = n - k + 1} \; \max_{\mathbf{x} \in S} R_A(\mathbf{x})$)
  - Proof (第1式を示す。$S_0 = \langle \mathbf{u}_1, \ldots, \mathbf{u}_k \rangle$ では、$R_A$ は $\lambda_1, \ldots, \lambda_k$ の加重平均なので最小値は $\lambda_k$ である。よって右辺は $\lambda_k$ 以上である)
  - Corollary 11.5-1 (ワイルの摂動不等式：$B$ もエルミート行列とし、$E = B - A$ の固有値がすべて $[-\delta, \delta]$ にあるとする。$B$ の $k$ 番目に大きい固有値を $\mu_k$ とすると、次が成り立つ。 $|\mu_k - \lambda_k| \leq \delta$)
  - Proof (Theorem 11.5-1 より、すべての $\mathbf{x}$ で $-\delta \leq R_E(\mathbf{x}) \leq \delta$ である。$R_B = R_A + R_E$ なので $R_A - \delta \leq R_B \leq R_A + \delta$ となる)
  - Example 11.5-2 (小さな摂動：$A = \mathrm{diag}(3, 1)$ に、非対角成分が $0.1$、対角成分が $0$ の行列 $E$ を加える。$E$ の固有値は $\pm 0.1$ なので、$B = A + E$ の固有値は $[2.9, 3.1]$ と $[0.9, 1.1]$ にある。実際の値は $2 \pm \sqrt{1.01}$ である)
  - Remark (振動の固有振動数：膜や弦の固有振動数は、エネルギーの比の最小値やミニマックス値として特徴付けられます。部分空間を制限すれば固有値の上からの評価が得られ、これがレイリー・リッツ法の考え方です。無限次元の場合は、3-6 変分法 や 4-1 関数解析 で扱います)

---

## Chapter 12: 二次形式
**テーマ:** 正定値、負定値、不定、シルベスターの慣性法則

### §12.1 二次形式と行列表現
**内容:** 二次形式の定義、対称行列を用いた行列表現

- **1. 二次形式の定義**
  - Definition 12.1-1 (二次形式（Quadratic Form）：$n$ 変数 $x_1,\dots,x_n$ のすべての項の次数が $2$ である同次多項式 $q(x_1,\dots,x_n)$)
  - Example 12.1-1 (二次形式の例：$q(x,y)=3x^2-5xy+2y^2$ と $q(x,y,z)=x^2+y^2-z^2+4xy-2yz$ がすべての項の次数が $2$ であることの確認)
  - Example 12.1-2 (二次形式でない例：$x^2+y+1$ や $x^2+x$ は次数が $2$ でない項を含むため二次形式でないことの確認)

- **2. 対称行列による表現**
  - Proposition 12.1-1 (任意の二次形式は実対称行列 $A$ を用いて $q(\boldsymbol{x})=\boldsymbol{x}^TA\boldsymbol{x}$ と表せる)
  - Proof ($\boldsymbol{x}^TA\boldsymbol{x}=\sum a_{ij}x_ix_j$ を展開し、$x_ix_j$（$i\neq j$）の係数を $a_{ij}+a_{ji}$ として $a_{ij}=a_{ji}=$ 係数の半分と選ぶ)
  - Example 12.1-3 ($q=3x^2-10xy+7y^2$ の行列表現：対角成分は $x^2,y^2$ の係数 $3,7$、非対角成分は $xy$ の係数の半分 $-5$ として $A=\begin{pmatrix}3&-5\\-5&7\end{pmatrix}$)
  - Example 12.1-4 (3変数の行列表現：$q=x^2+y^2-z^2+4xy-2yz$ の対称行列 $\begin{pmatrix}1&2&0\\2&1&-1\\0&-1&-1\end{pmatrix}$ の作成と、$\boldsymbol{x}^TA\boldsymbol{x}$ の展開による確認)
  - Proposition 12.1-2 (対称行列表現の一意性：$\boldsymbol{x}^TA\boldsymbol{x}=\boldsymbol{x}^TB\boldsymbol{x}$ が任意の $\boldsymbol{x}$ で成り立つとき、$A,B$ がともに対称なら $A=B$；一般の行列では $\boldsymbol{x}^TA\boldsymbol{x}=\boldsymbol{x}^T\frac{A+A^T}{2}\boldsymbol{x}$)
  - Proof ($C=A-B$ が対称で $\boldsymbol{x}^TC\boldsymbol{x}\equiv 0$ なら、$\boldsymbol{x}=\boldsymbol{e}_i,\boldsymbol{e}_i+\boldsymbol{e}_j$ を代入して $c_{ii}=0$、$c_{ij}=0$ を得る)
  - Example 12.1-5 (非対称な行列による同じ二次形式：$B=\begin{pmatrix}1&4\\0&2\end{pmatrix}$ の $\boldsymbol{x}^TB\boldsymbol{x}=x^2+4xy+2y^2$ は対称行列 $\begin{pmatrix}1&2\\2&2\end{pmatrix}$ の二次形式と一致することの確認)

### §12.2 定値性の分類
**内容:** 正定値・半正定値・負定値・不定の定義、首座小行列式による判定（シルベスターの判定法）

- **1. 定値性の定義**
  - Definition 12.2-1 (定値性（Definiteness）：実対称行列 $A$（二次形式 $q=\boldsymbol{x}^TA\boldsymbol{x}$）が、すべての $\boldsymbol{x}\neq\boldsymbol{0}$ で $q>0$ なら正定値（Positive Definite）、$q\geq 0$ なら半正定値（Positive Semi-definite）、$q<0$ なら負定値（Negative Definite）、$q\leq 0$ なら半負定値（Negative Semi-definite）、正負の値の両方をとるなら不定（Indefinite）)
  - Example 12.2-1 (正定値・負定値：$x^2+y^2$ は $(x,y)\neq(0,0)$ で正、$-x^2-2y^2$ は負であることの確認)
  - Example 12.2-2 (半正定値・不定：$x^2$ は $\mathbb{R}^2$ で $(0,1)$ のとき $0$ となり半正定値、$x^2-y^2$ は $(1,0)$ で $1$、$(0,1)$ で $-1$ となり不定であることの確認)

- **2. 固有値による判定**
  - Theorem 12.2-1 (固有値による定値性判定：実対称行列 $A$ が正定値 $\iff$ すべての固有値が正；半正定値 $\iff$ すべて非負；負定値 $\iff$ すべて負；不定 $\iff$ 正と負の固有値の両方が存在する)
  - Proof (スペクトル定理（Theorem 11.3-1）で $A=Q\Lambda Q^T$ とし、$\boldsymbol{y}=Q^T\boldsymbol{x}$ として $q=\sum\lambda_iy_i^2$ の符号を調べる)
  - Example 12.2-3 ($A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の固有値 $1,3$ がともに正で正定値であることの確認)
  - Example 12.2-4 ($A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ の固有値 $3,-1$ から不定であること；$q(1,1)=6>0$、$q(1,-1)=-2<0$ の確認)

- **3. シルベスターの判定法**
  - Theorem 12.2-2 (シルベスターの判定法（Sylvester's Criterion）：実対称行列 $A$ が正定値 $\iff$ すべての首座小行列式 $D_k$（左上 $k\times k$ 部分行列の行列式）が正)
  - Proof (必要性：左上 $k\times k$ 部分行列は残りの変数を $0$ とした二次形式で正定値であり、固有値がすべて正なのでその積 $D_k$ も正；十分性：$D_k>0$ なら対称なガウスの消去法が主元 $D_k/D_{k-1}>0$ で実行でき $A=LDL^T$（$L$ は対角成分 $1$ の下三角）となり、$\boldsymbol{x}^TA\boldsymbol{x}=\sum d_k(L^T\boldsymbol{x})_k^2>0$)
  - Example 12.2-5 ($A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ の $D_1=2$、$D_2=3$ がともに正で正定値であることの確認)
  - Example 12.2-6 ($A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ の $D_2=-3<0$ より正定値でないことの確認)
  - Remark (半正定値の判定には首座小行列式だけでは不十分で、すべての主小行列式が非負であることが必要である。例えば $\begin{pmatrix}0&0\\0&-1\end{pmatrix}$ は $D_1=D_2=0$ だが半正定値ではない)

### §12.3 標準形への変換
**内容:** 直交行列による変数変換と二次形式の対角化

- **1. 標準形への変換**
  - Theorem 12.3-1 (二次形式の標準化：実対称行列 $A$ の直交対角化 $Q^TAQ=\Lambda$ により、$\boldsymbol{x}=Q\boldsymbol{y}$ と変数変換すると $q=\lambda_1y_1^2+\dots+\lambda_ny_n^2$)
  - Proof (スペクトル定理（Theorem 11.3-1）の $Q$ を用い、$\boldsymbol{x}^TA\boldsymbol{x}=\boldsymbol{y}^TQ^TAQ\boldsymbol{y}$ を計算する)
  - Example 12.3-1 ($q=3x^2+2xy+3y^2$：$A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$ の固有値 $4,2$ と $Q=\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ から、$u=(x+y)/\sqrt{2}$、$v=(x-y)/\sqrt{2}$ により $q=4u^2+2v^2$ となる計算)
  - Example 12.3-2 ($q=(x+y+z)^2$：$A=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$ の固有値 $3,0,0$ から標準形が $3u^2$（$u=(x+y+z)/\sqrt{3}$）となる確認)

- **2. 主軸定理と最大・最小**
  - Remark (主軸定理：$q(x,y)=1$ の図形の主軸は $A$ の固有ベクトルの方向であり、固有値の符号で楕円・双曲線が決まる)
  - Example 12.3-3 (楕円：$5x^2+4xy+2y^2=1$ の $A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$ の固有値 $6,1$ から標準形 $6u^2+v^2=1$ の楕円であることの確認)
  - Example 12.3-4 (双曲線：$x^2+4xy+y^2=1$ の固有値 $3,-1$ から標準形 $3u^2-v^2=1$ の双曲線であることの確認)
  - Proposition 12.3-1 (単位球面上の最大・最小：$\|\boldsymbol{x}\|=1$ のとき $\lambda_{\min}\leq\boldsymbol{x}^TA\boldsymbol{x}\leq\lambda_{\max}$ で、等号は対応する固有ベクトルで成立する)
  - Proof (標準形 $\sum\lambda_iy_i^2$ で $\sum y_i^2=1$ の下で評価する)
  - Example 12.3-5 ($A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ のとき $\|\boldsymbol{x}\|=1$ 上で $q$ の最大値は $3$（$\boldsymbol{x}=(1,1)/\sqrt{2}$）、最小値は $1$（$\boldsymbol{x}=(1,-1)/\sqrt{2}$）であることの確認)

### §12.4 シルベスターの慣性法則
**内容:** 標準形の符号数の不変性とその証明

- **1. 符号数**
  - Definition 12.4-1 (正符号数・負符号数・符号数（Signature）：対称行列 $A$ の正の固有値の個数 $p$、負の固有値の個数 $n_-$、零固有値の個数 $z$ の組 $(p,n_-,z)$；符号数は $p-n_-$)
  - Example 12.4-1 ($q=x^2+y^2-z^2$ では $(p,n_-,z)=(2,1,0)$；$q=2xy$ は固有値 $\pm 1$ より $(1,1,0)$ であることの確認)

- **2. 慣性法則**
  - Theorem 12.4-1 (シルベスターの慣性法則（Sylvester's Law of Inertia）：正則な変数変換 $\boldsymbol{x}=P\boldsymbol{y}$ で $q=\sum c_iy_i^2$ の形にしたとき、正・負・零の係数の個数は変数変換の取り方によらず $A$ の符号数に等しい)
  - Proof (正の係数 $p$ 個と別の標準形の負または零の係数 $n-p'$ 個が $p>p'$ のときに次元定理（Theorem 1.5-1）により共通の非零ベクトルをもち、$q>0$ かつ $q\leq 0$ の矛盾を導く)
  - Example 12.4-2 ($q=x^2+4xy+y^2$：固有値による標準形 $3u^2-v^2$ と平方完成による標準形 $(x+2y)^2-3y^2$ の係数は異なるが、どちらも正1個・負1個で一致することの確認)
  - Proposition 12.4-1 (符号数による定値性の分類：正定値 $\iff$ $p=n$；半正定値 $\iff$ $n_-=0$；不定 $\iff$ $p\geq 1$ かつ $n_-\geq 1$)
  - Proof (Theorem 12.2-1 の固有値の符号による判定を符号数で言い換える)
  - Example 12.4-3 (Example 12.4-1 の $q=x^2+y^2-z^2$ は $p=2\geq 1$、$n_-=1\geq 1$ より不定であることの確認)
  - Remark (慣性法則は相対論の計量の符号数 $(+,-,-,-)$ など、座標の取り方によらない不変量として現れる)

---

## Chapter 13: スペクトル分解
**テーマ:** 実対称行列・正規作用素のスペクトル分解、行列関数

### §13.1 スペクトル分解定理
**内容:** 直交射影を用いたスペクトル分解定理とその性質

- **1. スペクトル分解定理**
  - Theorem 13.1-1 (スペクトル分解定理（Spectral Decomposition Theorem）：実対称行列 $A$ の相異なる固有値 $\lambda_1,\dots,\lambda_k$ に対し $A=\sum\lambda_iP_i$ と書ける；$P_i$ は固有空間 $W(\lambda_i)$ への直交射影で $P_i^2=P_i$、$P_iP_j=O$（$i\neq j$）、$\sum P_i=I$)
  - Proof (直交対角化 $A=Q\Lambda Q^T$ の列ごとの和 $\sum\lambda_j\boldsymbol{q}_j\boldsymbol{q}_j^T$ を同じ固有値でまとめ、$P_i=\sum_{\lambda_j=\lambda_i}\boldsymbol{q}_j\boldsymbol{q}_j^T$ とおく)
  - Example 13.1-1 ($A=\begin{pmatrix}2&1\\1&2\end{pmatrix}=3P_1+1P_2$：$P_1=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$、$P_2=\frac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ の計算と、成分の一致の確認)
  - Example 13.1-2 ($A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}=2P_1+(-1)P_2$：$P_1=\frac{1}{3}J$（$J$ は全成分 $1$ の行列）、$P_2=I-P_1$ で、重複固有値 $-1$ に対し射影が2次元の固有空間への射影となることの確認)

- **2. 一意性と射影の公式**
  - Proposition 13.1-1 (スペクトル分解の一意性：相異なるスカラー $\mu_i$ と $P_i'^2=P_i'$、$P_i'P_j'=O$、$\sum P_i'=I$、$A=\sum\mu_iP_i'$ を満たす対称行列 $P_i'$ があれば、$\mu_i$ は固有値で $P_i'$ はその固有空間への射影)
  - Proof (分解式に右から $P_j'$ を掛けて $AP_j'=\mu_jP_j'$ を得、$P_j'$ の像が固有値 $\mu_j$ の固有空間に入ることから従う)
  - Example 13.1-3 (Example 13.1-1 の確認：$P_1P_2=O$、$P_1+P_2=I$、$P_1^2=P_1$ を成分計算で確認)
  - Proposition 13.1-2 (射影の多項式表示：$P_i=\prod_{j\neq i}\dfrac{A-\lambda_jI}{\lambda_i-\lambda_j}$)
  - Proof (右辺を固有ベクトルに作用させると、固有値 $\lambda_i$ では $1$、$\lambda_j$（$j\neq i$）では $0$ となることを確認する)
  - Example 13.1-4 (Example 13.1-1 で $P_1=\dfrac{A-1\cdot I}{3-1}=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$ となることの確認)
  - Remark (「スペクトル」は元来、光を波長成分に分解した虹に由来し、行列を固有値の成分に分解する操作に対応する)

### §13.2 正規行列のユニタリ対角化
**内容:** 正規行列のスペクトル定理とユニタリ対角化

- **1. 正規行列のスペクトル分解**
  - Theorem 13.2-1 (正規行列のスペクトル分解：複素正方行列 $A$ が正規 $\iff$ $A$ がユニタリ対角化可能 $\iff$ $A=\sum\lambda_iP_i$（$P_i$ は固有空間への直交射影）)
  - Proof (第1・2の同値は Theorem 11.4-1 で既に示されている；2 から 3 は $A=U\Lambda U^*$ の列ごとの和をまとめる；3 から 1 は $A^*=\sum\overline{\lambda_i}P_i$ を用いて $AA^*=A^*A=\sum|\lambda_i|^2P_i$ を確認する)
  - Example 13.2-1 ($A=\begin{pmatrix}1&1\\-1&1\end{pmatrix}=(1+i)P_1+(1-i)P_2$：$P_1=\frac{1}{2}\begin{pmatrix}1&-i\\i&1\end{pmatrix}$、$P_2=\frac{1}{2}\begin{pmatrix}1&i\\-i&1\end{pmatrix}$ により成分の一致を確認)

- **2. 随伴のスペクトル分解と応用**
  - Proposition 13.2-1 (正規行列 $A=\sum\lambda_iP_i$ に対し $A^*=\sum\overline{\lambda_i}P_i$；したがって $A$ がエルミート $\iff$ 固有値がすべて実、$A$ がユニタリ $\iff$ すべての固有値の絶対値が $1$)
  - Proof ($P_i^*=P_i$ を用いて両辺の随伴をとり、$A^*=A$、$A^*A=I$ を係数比較する)
  - Example 13.2-2 (Example 13.2-1 の確認：$A^*=(1-i)P_1+(1+i)P_2=\begin{pmatrix}1&-1\\1&1\end{pmatrix}=A^T$ の確認)
  - Remark (スペクトル分解により、正規行列の随伴・冪・関数がすべて固有値の対応する演算に帰着される)

### §13.3 行列関数の定義と計算
**内容:** スペクトル分解を用いた行列関数の定義と計算例

- **1. 行列関数の定義と計算**
  - Definition 13.3-1 (スペクトル分解による行列関数（Matrix Function）：$A=\sum\lambda_iP_i$ に対し $f(A)=\sum f(\lambda_i)P_i$)
  - Example 13.3-1 (行列の指数関数：$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ に対し $e^A=e^3P_1+e^1P_2$ の成分 $\frac{e^3+e}{2}$、$\frac{e^3-e}{2}$ を求める計算)
  - Example 13.3-2 (行列の平方根：$A=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ の固有値 $9,1$ から $\sqrt{A}=3P_1+1P_2=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ を得、その2乗が $A$ になることの確認)

- **2. 行列関数の性質**
  - Proposition 13.3-1 (行列関数の代数的性質：$(f+g)(A)=f(A)+g(A)$、$(fg)(A)=f(A)g(A)$、$f(A)$ の固有値は $f(\lambda_i)$；特に $\det e^A=e^{\mathrm{tr}A}$)
  - Proof ($P_iP_j=\delta_{ij}P_i$ により積が固有値ごとの積に帰着されること、および固有値が $f(\lambda_i)$ であることから従う)
  - Example 13.3-3 (Example 13.3-1 の確認：$\det e^A=e^3\cdot e^1=e^4=e^{\mathrm{tr}A}$)
  - Remark (行列関数は $\sin A$、$\cos A$ や $e^{tA}$ を通じて線形微分方程式系の解を与える（詳細は微分方程式I（2-6）で扱う）)

### §13.4 正定値行列と行列の平方根
**内容:** 半正定値行列の平方根の存在と一意性

- **1. 半正定値行列の平方根**
  - Theorem 13.4-1 (半正定値行列の平方根の存在と一意性：実対称半正定値行列 $A$ に対し、半正定値行列 $S$ で $S^2=A$ となるものがただ1つ存在し $\sqrt{A}$ と書く)
  - Proof (存在は $\sqrt{A}=\sum\sqrt{\lambda_i}P_i$ による；一意性は $S$ が $A$ と可換であることから各固有空間上の $S$ の固有値が $\sqrt{\lambda_i}$ に決まることによる)
  - Example 13.4-1 (正定値の場合：$A=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ の $\sqrt{A}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ に対し、$-\sqrt{A}$ も2乗が $A$ だが半正定値でないことの確認)
  - Example 13.4-2 (半正定値の場合：$A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ の固有値 $2,0$ から $\sqrt{A}=\frac{\sqrt{2}}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$ となる計算)

- **2. 半正定値行列の特徴づけ**
  - Proposition 13.4-1 (実対称行列 $A$ が半正定値 $\iff$ ある行列 $B$ により $A=B^TB$ と書ける；$A$ が正定値 $\iff$ $B$ が正則)
  - Proof (半正定値なら $B=\sqrt{A}$ とする；逆に $\boldsymbol{x}^TB^TB\boldsymbol{x}=\|B\boldsymbol{x}\|^2\geq 0$ で、等号は $B\boldsymbol{x}=\boldsymbol{0}$ のときのみ)
  - Example 13.4-3 ($B=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ に対し $B^TB=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ の行列式 $1$、トレース $3$ から正定値であることの確認)
  - Remark (一意な平方根の存在は、極分解（§14.5）における半正定値成分 $S=\sqrt{A^TA}$ の一意性の根拠となる)

---

## Chapter 14: 特異値分解（SVD）
**テーマ:** 特異値・特異ベクトル、低ランク近似、擬逆行列、極分解

### §14.1 特異値分解の定義と存在
**内容:** 任意の行列の特異値分解の存在とその意義

- **1. 特異値・特異ベクトル**
  - Definition 14.1-1 (特異値・左特異ベクトル・右特異ベクトル（Singular Value、Left/Right Singular Vector）：$A^TA$ の固有値 $\sigma_i^2$ の非負平方根 $\sigma_i$ を特異値、$A^TA$ の単位固有ベクトル $\boldsymbol{v}_i$ を右特異ベクトル、$\boldsymbol{u}_i=A\boldsymbol{v}_i/\sigma_i$ を左特異ベクトルという)
  - Example 14.1-1 (特異値と固有値の違い：$A=\begin{pmatrix}3&0\\0&-2\end{pmatrix}$ の固有値は $3,-2$、$A^TA=\mathrm{diag}(9,4)$ より特異値は $3,2$ であることの確認)

- **2. 特異値分解**
  - Definition 14.1-2 (特異値分解（Singular Value Decomposition, SVD）：直交行列 $U,V$ と対角成分に特異値を降順に並べた $m\times n$ 行列 $\Sigma$ により $A=U\Sigma V^T$)
  - Theorem 14.1-1 (任意の実行列の特異値分解の存在)
  - Proof ($A^TA$ を直交対角化して $V$ と $\sigma_i^2$ を得、$\boldsymbol{u}_i=A\boldsymbol{v}_i/\sigma_i$ が正規直交であることを確認し、残りの列を正規直交基底に拡張して $U$ を作る)
  - Example 14.1-2 (2行3列の行列の特異値分解：$A=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}$ の $A^TA$ の固有値を求めて特異値 $\sqrt{3},1$ と $U$、$V$ を構成する計算)
  - Example 14.1-3 (階数1の行列：$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ では $A^TA$ の固有値が $25,0$ で特異値は $5$ のみ、$A=5\boldsymbol{u}\boldsymbol{v}^T$（$\boldsymbol{u}=\boldsymbol{v}=(1,2)^T/\sqrt{5}$）となることの確認)

- **3. 特異値と階数**
  - Proposition 14.1-1 (階数と特異値：$\mathrm{rank}\,A$ は非零特異値の個数に等しい)
  - Proof ($\mathrm{rank}\,A=\mathrm{rank}\,A^TA$ であり、対称行列では階数は非零固有値の個数に等しい)
  - Example 14.1-4 (Example 14.1-3 の $A$ は非零特異値が $5$ の1個のみで階数 $1$ であることの確認)

### §14.2 特異値の計算と幾何的意味
**内容:** 特異値の計算方法、幾何学的な解釈

- **1. 計算方法**
  - Proposition 14.2-1 (特異値は $A^TA$ の固有値の非負平方根：$A^TA=V\Sigma^T\Sigma V^T$ および $AA^T=U\Sigma\Sigma^TU^T$ の非零固有値は等しい)
  - Proof ($A=U\Sigma V^T$ を代入し $U^TU=I$、$V^TV=I$ を用いる)
  - Example 14.2-1 ($A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$：$A^TA=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ の固有値 $\frac{3\pm\sqrt{5}}{2}$ から特異値 $\frac{1+\sqrt{5}}{2}$、$\frac{\sqrt{5}-1}{2}$（黄金比とその逆数）を得る計算)
  - Example 14.2-2 (完全な計算：$A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ の $A^TA=\begin{pmatrix}25&20\\20&25\end{pmatrix}$ の固有値 $45,5$ から特異値 $3\sqrt{5},\sqrt{5}$、$V$ の列 $(1,1)^T/\sqrt{2}$、$(1,-1)^T/\sqrt{2}$、$U$ の列 $(1,3)^T/\sqrt{10}$、$(3,-1)^T/\sqrt{10}$ を求める)

- **2. 幾何的解釈**
  - Remark (特異値分解は「回転・軸方向の伸縮・回転」への分解を意味し、単位円の像は半軸の長さが特異値の楕円となる)
  - Proposition 14.2-2 (特異値と最大伸縮率：$\max_{\|\boldsymbol{x}\|=1}\|A\boldsymbol{x}\|=\sigma_1$、最小値は最小の特異値)
  - Proof ($\|A\boldsymbol{x}\|^2=\boldsymbol{x}^TA^TA\boldsymbol{x}$ に Proposition 12.3-1（単位球面上の最大・最小）を適用する)
  - Example 14.2-3 (Example 14.2-2 の $A$ に対し $\boldsymbol{x}=\boldsymbol{v}_1=(1,1)^T/\sqrt{2}$ で $\|A\boldsymbol{x}\|=\|(3,9)^T/\sqrt{2}\|=3\sqrt{5}=\sigma_1$ となることの確認)

### §14.3 低ランク近似とエッカート＝ヤングの定理
**内容:** フロベニウスノルムによる最良低ランク近似

- **1. フロベニウスノルム**
  - Definition 14.3-1 (フロベニウスノルム（Frobenius Norm）：$\|A\|_F=\sqrt{\sum a_{ij}^2}=\sqrt{\mathrm{tr}(A^TA)}$)
  - Example 14.3-1 ($A=\begin{pmatrix}1&2\\2&0\end{pmatrix}$ の $\|A\|_F^2=1+4+4+0=9$ より $\|A\|_F=3$ の計算)
  - Proposition 14.3-1 ($\|A\|_F^2=\sum\sigma_i^2$)
  - Proof ($\mathrm{tr}(A^TA)=\mathrm{tr}(V\Sigma^T\Sigma V^T)=\mathrm{tr}(\Sigma^T\Sigma)$ をトレースの巡回性で変形する)
  - Example 14.3-2 (Example 14.2-2 の $A$ で $\|A\|_F^2=9+16+25=50=45+5=(3\sqrt{5})^2+(\sqrt{5})^2$ の確認)

- **2. エッカート＝ヤングの定理**
  - Theorem 14.3-1 (エッカート＝ヤングの定理（Eckart-Young Theorem）：$A=\sum_{i=1}^r\sigma_i\boldsymbol{u}_i\boldsymbol{v}_i^T$ に対し $A_k=\sum_{i=1}^k\sigma_i\boldsymbol{u}_i\boldsymbol{v}_i^T$ は階数 $k$ 以下の行列の中で $\|A-B\|_F$ を最小にし、その誤差は $\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}$)
  - Proof ($A-A_k$ の特異値から誤差を計算し、階数 $k$ 以下の任意の $B$ に対し部分空間の次元の議論で $\|A-B\|_F^2\geq\sum_{i>k}\sigma_i^2$ を示す)
  - Example 14.3-3 (Example 14.2-2 の $A$ の階数1近似：$A_1=\frac{3}{2}\begin{pmatrix}1&1\\3&3\end{pmatrix}$ を求め、$A-A_1=\begin{pmatrix}3/2&-3/2\\-1/2&1/2\end{pmatrix}$ の $\|A-A_1\|_F^2=5=\sigma_2^2$ の確認)
  - Remark (級数展開 $A=\sum\sigma_i\boldsymbol{u}_i\boldsymbol{v}_i^T$ は階数1行列の重ね合わせであり、画像圧縮や主成分分析に用いられる)

### §14.4 ムーア＝ペンローズ擬逆行列
**内容:** 擬逆行列の定義、最小二乗解への応用

- **1. 擬逆行列の定義**
  - Definition 14.4-1 (ムーア＝ペンローズ擬逆行列（Moore-Penrose Pseudoinverse）：$A=U\Sigma V^T$ に対し $A^+=V\Sigma^+U^T$、ここで $\Sigma^+$ は非零特異値を逆数にして転置した行列)
  - Example 14.4-1 (正則行列の場合：$A=\begin{pmatrix}3&0\\0&-2\end{pmatrix}$ では $A^+=A^{-1}=\mathrm{diag}(1/3,-1/2)$ となることの確認)
  - Example 14.4-2 (階数1の行列：$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}=5\boldsymbol{u}\boldsymbol{v}^T$ の擬逆行列 $A^+=\frac{1}{5}\boldsymbol{v}\boldsymbol{u}^T=\frac{1}{25}\begin{pmatrix}1&2\\2&4\end{pmatrix}$ の計算)
  - Proposition 14.4-1 (ムーア＝ペンローズの4条件：$AA^+A=A$、$A^+AA^+=A^+$、$(AA^+)^T=AA^+$、$(A^+A)^T=A^+A$)
  - Proof ($A=U\Sigma V^T$ と $A^+=V\Sigma^+U^T$ を代入し、$\Sigma\Sigma^+\Sigma=\Sigma$ などの対角行列の関係に帰着する)
  - Example 14.4-3 (Example 14.4-2 の $A$ で $AA^+A=\frac{1}{25}A^3=\frac{25A}{25}=A$（$A^2=5A$ より $A^3=25A$）の確認)

- **2. 最小二乗解**
  - Proposition 14.4-2 (擬逆行列による最小二乗解：$A\boldsymbol{x}=\boldsymbol{b}$ の最小二乗解のうちノルム最小のものは $\boldsymbol{x}=A^+\boldsymbol{b}$；$A$ が列フルランクなら $A^+=(A^TA)^{-1}A^T$)
  - Proof ($U^T$ を掛けてもノルムが変わらないことから $\|A\boldsymbol{x}-\boldsymbol{b}\|^2=\|\Sigma\boldsymbol{y}-U^T\boldsymbol{b}\|^2$（$\boldsymbol{y}=V^T\boldsymbol{x}$）を成分ごとに最小化し、ノルム最小の解を選ぶ)
  - Example 14.4-4 (平均の最小二乗解：$A=\begin{pmatrix}1\\1\\1\end{pmatrix}$、$\boldsymbol{b}=(1,2,3)^T$ では $A^+=\frac{1}{3}(1,1,1)$ より $x=A^+\boldsymbol{b}=2$（平均値）となることの確認)
  - Remark ($A$ が正則なら $A^+=A^{-1}$ であり、擬逆行列は逆行列の一般化である)

### §14.5 極分解
**内容:** 行列の回転成分と伸縮成分への分解と特異値分解からの導出

- **1. 極分解定理**
  - Theorem 14.5-1 (極分解（Polar Decomposition）：任意の $n\times n$ 実行列 $A$ は、直交行列 $Q$ と半正定値対称行列 $S=\sqrt{A^TA}$ により $A=QS$ と書ける)
  - Proof (特異値分解 $A=U\Sigma V^T$ に $V^TV=I$ を挿入して $Q=UV^T$、$S=V\Sigma V^T$ とおき、$Q$ の直交性と $S$ の半正定値性を確認する)
  - Example 14.5-1 ($A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ の極分解：$S=\sqrt{A^TA}=\sqrt{5}\begin{pmatrix}2&1\\1&2\end{pmatrix}$、$Q=AS^{-1}=\frac{1}{\sqrt{5}}\begin{pmatrix}2&-1\\1&2\end{pmatrix}$ が直交行列であることの確認)
  - Example 14.5-2 (回転と拡大：$A=\begin{pmatrix}0&-3\\3&0\end{pmatrix}$ は $S=3I$、$Q=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$（$90^\circ$ 回転）となることの確認)

- **2. 一意性と意味**
  - Proposition 14.5-1 ($A$ が正則なら $S$ は正定値で、極分解 $A=QS$ は一意である)
  - Proof ($A=Q_1S_1=Q_2S_2$ から $A^TA=S_1^2=S_2^2$ となり Theorem 13.4-1 の平方根の一意性から $S_1=S_2$、次に $S$ の可逆性から $Q_1=Q_2$)
  - Example 14.5-3 (正則でない場合の非一意性：$A=\begin{pmatrix}0&0\\1&0\end{pmatrix}$ では $S=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ で $Q$ の第2列が $\pm(1,0)^T$ のどちらでもよく、$Q$ は一意でないことの確認)
  - Remark (極分解は複素数の極形式 $z=re^{i\theta}$ の行列版で、物体の変形を伸縮と回転に分離するため連続体力学や画像処理に用いられる)
