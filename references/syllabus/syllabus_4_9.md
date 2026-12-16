# 4-9: 代数的トポロジー

**前提科目:** 2-1（線形代数学II）、3-9（環論）、3-13（位相幾何学）

---

## Chapter 1: CW複体と胞体分割
**テーマ:** CW複体の定義、基本的な例、胞体分割

### §1.1 CW複体の定義
**内容:** 胞体の帰納的な接着、閉包有限性と弱位相、有限CW複体

- **1. 胞体の接着**
  - Definition 1.1-1 (胞体の接着：$X$ を位相空間、$n \ge 1$ とし、$f : S^{n-1} \to X$ を連続写像とする。直和 $X \sqcup D^n$ を、次の同値関係で割った商空間を、$f$ による $X$ への $n$ 次元胞体の接着（attaching an $n$-cell）といい、$X \cup_f D^n$ と書く。 $x \sim f(x) \qquad (x \in S^{n-1})$ $f$ を接着写像（attaching map）、$D^n$ の内部 $\mathrm{int}\, D^n = D^n \setminus S^{n-1}$ の商空間での像を、$n$ 次元開胞体（open $n$-cell）という。$n = 0$ のときは、$D^0$ は1点で、$X \cup D^0$ は $X$ に孤立点を1つ加えた空間とする)
  - Example 1.1-1 (胞体の接着の例：(1) $X$ を1点 $\{*\}$ とし、$f : S^{n-1} \to \{*\}$ を定値写像とすると、$X \cup_f D^n = D^n / S^{n-1}$ で、これは $n$ 次元球面 $S^n$ と同相である。 (2) $X = S^1$、$f = \mathrm{id}$ とすると、$D^2$ の境界を $S^1$ と同一視した空間になり、$D^2$ と同相である。 (3) $X$ を2点 $\{p, q\}$ とし、$f : S^0 = \{-1, 1\} \to X$ を $f(-1) = p$、$f(1) = q$ とすると、$X \cup_f D^1$ は、$p$ と $q$ を線分で結んだ空間である)

- **2. CW複体と弱位相**
  - Definition 1.1-2 (CW複体：位相空間 $X$ と、閉部分空間の増大列 $X^0 \subset X^1 \subset X^2 \subset \cdots$ が、次を満たすとき、$X$ を CW複体（CW complex）といい、$X^n$ をその $n$ 骨格（$n$-skeleton）という。 (1) $X^0$ は離散空間である。 (2) $n \ge 1$ に対し、$X^n$ は、$X^{n-1}$ に、$n$ 次元胞体を、接着写像 $\varphi_\alpha : S^{n-1} \to X^{n-1}$（$\alpha \in A_n$）で接着して得られる。 $X^n = X^{n-1} \cup_{\{\varphi_\alpha\}} \bigsqcup_{\alpha \in A_n} D^n_\alpha$ (3) $X = \displaystyle \bigcup_n X^n$ で、$A \subset X$ が閉集合であることは、すべての $n$ で $A \cap X^n$ が $X^n$ の閉集合であることと同値である（弱位相（weak topology））。商写像 $X^{n-1} \sqcup \bigsqcup D^n_\alpha \to X^n$ の $D^n_\alpha$ への制限 $\Phi_\alpha : D^n_\alpha \to X$ を、特性写像（characteristic map）という)
  - Example 1.1-2 (CW複体の例：(1) 球面 $S^n$ は、1つの0次元胞体と1つの $n$ 次元胞体からなる CW 複体である（Example 1.1-1 (1)）。$X^0 = \cdots = X^{n-1} = \{*\}$、$X^n = S^n$ である。 (2) 閉区間 $[0, 1]$ は、2つの0次元胞体 $0, 1$ と、1つの1次元胞体からなる。 (3) 円周 $S^1$ は、1つの0次元胞体と1つの1次元胞体からなる。また、$3$ つの0次元胞体と $3$ つの1次元胞体（3角形の頂点と辺）からなる CW 構造ももつ)
  - Proposition 1.1-1 (開胞体への分解：CW 複体 $X$ について、次が成り立つ。 (1) 特性写像 $\Phi_\alpha : D^n_\alpha \to X^n$ は、内部 $\mathrm{int}\, D^n_\alpha$ から、$X^n$ の開集合 $e_\alpha = \Phi_\alpha(\mathrm{int}\, D^n_\alpha)$ への同相写像を与える。 (2) $\Phi_\alpha(S^{n-1}) \subset X^{n-1}$ で、$X^n \setminus X^{n-1}$ は、$n$ 次元開胞体 $e_\alpha$（$\alpha \in A_n$）の非交和である。 (3) したがって、$X$ は、すべての次元の開胞体の非交和である)
  - Proof ($q : X^{n-1} \sqcup \bigsqcup D^n_\alpha \to X^n$ を商写像とする。商の定義の同値関係は、境界 $S^{n-1}$ の点だけを $X^{n-1}$ の点と同一視するので、$\mathrm{int}\, D^n_\alpha$ の点は、他のどの点とも同一視されない)

- **3. 有限CW複体**
  - Definition 1.1-3 (有限CW複体：胞体が有限個しかない CW 複体を、有限CW複体（finite CW complex）という。最大の次元の胞体の次元を、次元（dimension）といい、$\dim X$ と書く)
  - Example 1.1-3 (有限CW複体の次元：球面 $S^n$ は、胞体が2つの有限 CW 複体で、$\dim S^n = n$ である。閉区間 $[0,1]$ は、胞体が3つで、次元が1である。一方、実数直線 $\mathbb{R}$ は、整数点を0次元胞体、隣り合う整数を結ぶ線分を1次元胞体とする CW 複体で、胞体が無限個なので、有限ではない)
  - Lemma 1.1-1 (接着とハウスドルフ性：$Y$ がハウスドルフ空間で、$f : S^{n-1} \to Y$ が連続ならば、$Y \cup_f D^n$ はハウスドルフ空間である)
  - Proof ($Z = Y \cup_f D^n$、$q : Y \sqcup D^n \to Z$ を商写像とし、$z_1 \ne z_2$ とする)
  - Proposition 1.1-2 (有限CW複体のコンパクト性：有限 CW 複体は、コンパクトなハウスドルフ空間である)
  - Proof (骨格の次元 $n$ についての帰納法で、$X^n$ がコンパクトなハウスドルフ空間であることを示す。$X^0$ は有限個の点なので明らかである。$X^{n-1}$ について成り立つとする)
  - Proposition 1.1-3 (胞体の接着の判定法：$Y$ をコンパクトなハウスドルフ空間、$Y' \subset Y$ を閉部分空間とし、$\displaystyle \Phi : \bigsqcup_{\alpha} D^n_\alpha \to Y$（有限個の直和）を連続写像で、次を満たすものとする。 (1) $\Phi$ は、$\bigsqcup \mathrm{int}\, D^n_\alpha$ 上で単射で、その像は $Y \setminus Y'$ である。 (2) $\Phi(\bigsqcup S^{n-1}_\alpha) \subset Y'$ である。このとき、$\Phi$ と包含写像から誘導される連続写像は、次の同相写像を与える。 $Y' \cup_{\Phi|_{\partial}} \bigsqcup_\alpha D^n_\alpha \;\xrightarrow{\ \cong\ }\; Y$)
  - Proof (誘導される写像 $\Theta$ は連続である。条件 (1), (2) より、$\Theta$ は、$Y'$ 上で恒等写像、$\mathrm{int}\, D^n_\alpha$ 上で単射で、$Y \setminus Y'$ を覆う。したがって、全単射である)
  - Remark (CW複体の名前の由来と弱位相：CW 複体の C は閉包有限性（closure-finiteness：各閉胞体が有限個の胞体としか交わらないこと）、W は弱位相（weak topology）の頭文字です。ホワイトヘッドが、ホモトピー論を扱いやすい空間のクラスとして導入しました)

### §1.2 球面・射影空間・曲面の胞体分割
**内容:** 具体的な胞体分割とその胞体の個数

- **1. 球面の胞体分割**
  - Proposition 1.2-1 (球面の胞体分割：球面 $S^n$ は、各次元 $k = 0, 1, \ldots, n$ に、ちょうど2個ずつの $k$ 次元胞体をもつ CW 構造をもつ。胞体の個数は、全部で $2(n+1)$ である)
  - Proof ($S^k \subset \mathbb{R}^{k+1}$ を、$S^n$ の部分空間 $\{x : x_{k+2} = \cdots = x_{n+1} = 0\}$ と同一視する。$S^0$ は2点からなる。$k \ge 1$ について、写像 $\Phi_\pm : D^k \to S^k$ を、次で定める)

- **2. 射影空間の胞体分割**
  - Proposition 1.2-2 (実射影空間の胞体分割：$\mathbb{R}P^n$ は、各次元 $k = 0, 1, \ldots, n$ に、ちょうど1個ずつの $k$ 次元胞体をもつ CW 構造をもつ。$k$ 骨格は $\mathbb{R}P^k$ であり、$n$ 次元胞体の接着写像は、二重被覆 $S^{n-1} \to \mathbb{R}P^{n-1}$ である)
  - Proof ($\Phi : D^n \to \mathbb{R}P^n$ を、次で定める。 $\Phi(y) = \bigl[y_1 : \cdots : y_n : \sqrt{1 - |y|^2}\bigr]$ 最後の座標が $0$ でない点は、最後の座標が正で、長さ1の代表元を、ただ1つもつ)
  - Example 1.2-1 (射影直線と射影平面：$\mathbb{R}P^1$ は、0次元胞体1個と1次元胞体1個からなり、円周と同相である。$\mathbb{R}P^2$ は、$\mathbb{R}P^1 = S^1$ に、2次元胞体を、接着写像 $S^1 \to S^1$、$z \mapsto z^2$ で貼り合わせた空間である。胞体の個数は、$1, 1, 1$ である)
  - Definition 1.2-1 (複素射影空間：$\mathbb{C}^{n+1} \setminus \{0\}$ を、次の同値関係で割った商空間を、複素射影空間（complex projective space）といい、$\mathbb{C}P^n$ と書く。 $(z_0, \ldots, z_n) \sim (\lambda z_0, \ldots, \lambda z_n) \qquad (\lambda \in \mathbb{C}^\times)$ 同値類を $[z_0 : \cdots : z_n]$ と書く。長さ1の代表元がとれるので、$\mathbb{C}P^n$ は、$S^{2n+1}$ を、$S^1$ の作用 $z \mapsto \lambda z$（$|\lambda| = 1$）で割った商空間でもあり、コンパクトなハウスドルフ空間である)
  - Example 1.2-2 (複素射影直線：$\mathbb{C}P^1$ は、$[z_0 : z_1] \mapsto z_0/z_1 \in \mathbb{C} \cup \{\infty\}$ によって、リーマン球面 $S^2$ と同一視される)
  - Proposition 1.2-3 (複素射影空間の胞体分割：$\mathbb{C}P^n$ は、各偶数次元 $0, 2, 4, \ldots, 2n$ に、ちょうど1個ずつの胞体をもち、奇数次元には胞体をもたない CW 構造をもつ)
  - Proof ($D^{2n} \subset \mathbb{C}^n$ として、$\Phi : D^{2n} \to \mathbb{C}P^n$ を、次で定める)

- **3. 閉曲面の胞体分割**
  - Definition 1.2-2 (辺の貼り合わせ語から作る複体：正 $2m$ 角形 $P$ の辺を、境界に沿って順に、文字 $a, b, \ldots$ と、その向き（$a$ か $a^{-1}$）で記した語 $w$ を考える。ただし、各文字は、ちょうど2回現れる。同じ文字の辺を、向きを込めて貼り合わせたときに同一視される頂点の同値類を、頂点とし、文字を辺とする有限グラフ $G_w$ に、$P$ を、境界 $\partial P$ を語 $w$ に沿って $G_w$ に写す接着写像 $f_w : \partial P \to G_w$ で貼り合わせた空間を、$X_w$ と書く)
  - Example 1.2-3 (語から作る複体の例：(1) 語 $w = aba^{-1}b^{-1}$ から得られる $X_w$ は、トーラス $T^2 = S^1 \times S^1$ である。正方形の向かい合う辺を、同じ向きに貼り合わせる。 (2) 語 $w = aa$ から得られる $X_w$ は、実射影平面 $\mathbb{R}P^2$ である（Example 1.2-1 と同じく、$S^1$ に $z \mapsto z^2$ で2次元胞体を貼り合わせる）。 (3) 語 $w = abab^{-1}$ から得られる $X_w$ は、クラインの壺である)
  - Proposition 1.2-4 (標準的な閉曲面の胞体の個数：(1) 種数 $g \ge 1$ の向き付け可能な閉曲面 $\Sigma_g$ は、語 $w = a_1 b_1 a_1^{-1} b_1^{-1} \cdots a_g b_g a_g^{-1} b_g^{-1}$ から作られ、頂点1個、辺 $2g$ 個、2次元胞体1個からなる。 (2) 種数 $k \ge 1$ の向き付け不可能な閉曲面 $N_k$ は、語 $w = a_1 a_1 a_2 a_2 \cdots a_k a_k$ から作られ、頂点1個、辺 $k$ 個、2次元胞体1個からなる)
  - Proof ((1) 多角形の頂点を、境界に沿って $v_0, v_1, \ldots, v_{4g-1}, v_{4g} = v_0$ とする。$i$ 番目のブロック $a_i b_i a_i^{-1} b_i^{-1}$ は、頂点 $v_{4i-4}, \ldots, v_{4i}$ の間の4辺である)
  - Example 1.2-4 (トーラスとクラインの壺の胞体の個数：トーラス $T^2 = \Sigma_1$ は、胞体が $1 + 2 + 1 = 4$ 個である。また、クラインの壺は、語 $abab^{-1}$ から作られ、頂点 $v_0, \ldots, v_3$ が、$a$ の貼り合わせで $v_0 \sim v_2$、$v_1 \sim v_3$、$b$ の貼り合わせで $v_1 \sim v_0$、$v_2 \sim v_3$ となって、頂点1個、辺2個、2次元胞体1個からなる)
  - Remark (胞体分割の自由度：同じ曲面でも、胞体分割は一通りではありません。たとえば、球面は、胞体2個の分割、語 $aa^{-1}$ による分割（頂点2個、辺1個、面1個）、赤道を使った Proposition 1.2-1 の分割など、いくつもの分割をもちます)

### §1.3 部分複体・積・商
**内容:** 部分複体、積CW複体、商空間のCW構造

- **1. 部分複体**
  - Definition 1.3-1 (部分複体・CW対：有限 CW 複体 $X$ の閉部分集合 $A$ が、開胞体のいくつかの和集合になっているとき、$A$ を $X$ の部分複体（subcomplex）という。このとき、$(X, A)$ を CW対（CW pair）という)
  - Example 1.3-1 (部分複体の例：(1) 骨格 $X^k$ は、$X$ の部分複体である。 (2) $\mathbb{R}P^n$ の標準的な胞体分割（Proposition 1.2-2）では、$\mathbb{R}P^k$（$k \le n$）が部分複体である。 (3) トーラス $T^2$ の標準分割（頂点1個、辺2個、面1個）では、頂点と2辺からなる 1 骨格 $S^1 \vee S^1$ が部分複体である。一方、面だけからなる集合は、閉集合でないので、部分複体ではない)
  - Proposition 1.3-1 (部分複体は CW 複体：$A$ を、有限 CW 複体 $X$ の部分複体とする。このとき、$A$ は、$X$ の胞体のうち $A$ に含まれるものを胞体とする有限 CW 複体で、骨格は $A^n = A \cap X^n$ である)
  - Proof ($A \cap X^0$ は有限集合で、離散空間である。$A$ に含まれる $n$ 次元胞体 $e_\alpha$ について、$A$ が閉集合なので、$\Phi_\alpha(D^n_\alpha) \subset A$ である)

- **2. 商CW複体と楔和**
  - Definition 1.3-2 (商空間と楔和：CW対 $(X, A)$（$A \ne \emptyset$）に対し、$A$ を1点につぶした商空間 $X/A$ を考える。$A$ に対応する点を $*$ と書く。基点 $x_0 \in X$、$y_0 \in Y$（ともに0次元胞体）をもつ有限 CW 複体 $X, Y$ に対し、次の商空間を、楔和（wedge sum）または一点和といい、$X \vee Y$ と書く。 $X \vee Y = (X \sqcup Y) / \{x_0, y_0\}$)
  - Example 1.3-2 (商空間と楔和の例：(1) $D^n / S^{n-1} \cong S^n$。 (2) 2つの円周の楔和 $S^1 \vee S^1$ は、8の字形の空間である。 (3) $S^n \vee S^n$ は、2つの $n$ 次元球面を1点で貼り合わせた空間である)
  - Proposition 1.3-2 (商複体の胞体分割：$(X, A)$ を、$A \ne \emptyset$ の有限 CW 対とする。このとき、$X/A$ は、1つの0次元胞体 $*$ と、$X$ の胞体のうち $A$ に含まれないものからなる、有限 CW 複体である。骨格は $(X/A)^n = X^n / A^n$ である)
  - Proof (まず $X/A$ は、コンパクト空間の商なのでコンパクトである。ハウスドルフ性を示す。$X$ はコンパクトなハウスドルフ空間なので正規である。$A$ に属さない2点は、$X$ で、交わらない開集合で、$A$ から離れた形で分離できる)
  - Example 1.3-3 (商複体の例：(1) $\mathbb{R}P^n / \mathbb{R}P^{n-1}$ は、$*$ と $n$ 次元胞体1個からなるので、$S^n$ と同相である。 (2) トーラス $T^2$ を、1骨格 $S^1 \vee S^1$ でつぶすと、$*$ と2次元胞体1個からなる、$S^2$ が得られる。 (3) $X \vee Y = (X \sqcup Y)/\{x_0, y_0\}$ は、Proposition 1.3-2 により、有限 CW 複体で、胞体は、$X$ と $Y$ の胞体から基点を除いたものと、新しい0次元胞体1個である。たとえば $S^n \vee S^m$ は、0次元胞体1個、$n$ 次元と $m$ 次元の胞体を1個ずつもつ)

- **3. 積CW複体**
  - Proposition 1.3-3 (積CW複体：$X, Y$ を有限 CW 複体とする。このとき、積空間 $X \times Y$ は、$X$ の $p$ 次元胞体 $e_\alpha$ と、$Y$ の $q$ 次元胞体 $e'_\beta$ の積 $e_\alpha \times e'_\beta$ を、$(p+q)$ 次元胞体とする有限 CW 複体である。骨格は、次で与えられる。 $(X \times Y)^n = \bigcup_{p + q \le n} X^p \times Y^q$)
  - Proof ($X \times Y$ は、コンパクトなハウスドルフ空間で、$\displaystyle Z_n = \bigcup_{p+q \le n} X^p \times Y^q$ は閉部分空間である)
  - Example 1.3-4 (積の胞体分割：(1) $S^1 \times S^1$ は、$S^1$ の標準分割（0次元胞体1個、1次元胞体1個）の積として、0次元1個、1次元2個、2次元1個の胞体をもつ。これは、Proposition 1.2-4 のトーラスの分割と一致する。 (2) $S^n \times S^m$（標準分割の積）は、0次元、$n$ 次元、$m$ 次元、$n + m$ 次元の胞体を、1個ずつもつ。 (3) $[0,1]$ を、頂点2個と辺1個に分割すると、積 $[0,1] \times [0,1]$ は、頂点 $2 \times 2 = 4$ 個、辺 $2 \times 1 + 1 \times 2 = 4$ 個、面 $1 \times 1 = 1$ 個の、計9個の胞体からなる)
  - Remark (無限複体の積と位相：無限個の胞体をもつ CW 複体の積は、積位相が弱位相と一致するとは限らず、一般には CW 複体になりません。一方の複体が局所コンパクト（たとえば、有限個の胞体としか交わらない閉包をもつ）ならば、積が CW 複体になることが知られています)

### §1.4 胞体分割とオイラー標数
**内容:** 胞体の個数の交代和としてのオイラー標数と、曲面の分類との関係

- **1. オイラー標数の定義**
  - Definition 1.4-1 (オイラー標数：有限 CW 複体 $X$ の $n$ 次元胞体の個数を $c_n$ とするとき、次の整数を、オイラー標数（Euler characteristic）といい、$\chi(X)$ と書く。 $\chi(X) = \sum_{n \ge 0} (-1)^n c_n$)
  - Example 1.4-1 (オイラー標数の例：(1) 標準分割（Example 1.1-2）の球面 $S^n$ は、$c_0 = c_n = 1$ なので、$\chi(S^n) = 1 + (-1)^n$ である。Proposition 1.2-1 の分割で数えても、$\displaystyle \sum_{k=0}^n 2(-1)^k = 1 + (-1)^n$ のように、同じ値になる。 (2) 実射影空間は、$c_0 = \cdots = c_n = 1$ なので、$\displaystyle \chi(\mathbb{R}P^n) = \sum_{k=0}^n (-1)^k$ で、$n$ が偶数なら $1$、奇数なら $0$ である。 (3) 複素射影空間 $\mathbb{C}P^n$ は、偶数次元の胞体が $n + 1$ 個なので、$\chi(\mathbb{C}P^n) = n + 1$ である。 (4) 閉区間は、$2 - 1 = 1$ である)

- **2. 積・商・楔和のオイラー標数**
  - Proposition 1.4-1 (積のオイラー標数：有限 CW 複体 $X, Y$ について、次が成り立つ。 $\chi(X \times Y) = \chi(X)\, \chi(Y)$)
  - Proof ($X, Y$ の $p$ 次元、$q$ 次元の胞体の個数を、それぞれ $c_p, d_q$ とする。Proposition 1.3-3 より、$X \times Y$ の $n$ 次元胞体の個数は、$\displaystyle \sum_{p+q=n} c_p d_q$ である。よって次を得る)
  - Example 1.4-2 (積のオイラー標数の例：$\chi(T^2) = \chi(S^1)^2 = 0$、$\chi(S^2 \times S^2) = 2 \cdot 2 = 4$ である。一般に、$\chi(S^n \times S^m) = (1 + (-1)^n)(1 + (-1)^m)$ である)
  - Proposition 1.4-2 (商と楔和のオイラー標数：(1) $(X, A)$ を、$A \ne \emptyset$ の有限 CW 対とすると、次が成り立つ。 $\chi(X) = \chi(A) + \chi(X/A) - 1$ (2) 基点をもつ有限 CW 複体 $X, Y$ について、次が成り立つ。 $\chi(X \vee Y) = \chi(X) + \chi(Y) - 1$)
  - Proof ((1) Proposition 1.3-2 より、$X/A$ の胞体は、$*$ と、$X$ の胞体のうち $A$ に含まれないものである。したがって、$X$ の胞体の個数の交代和は、$A$ の胞体と、$A$ の外の胞体に分けられ、$\chi(X/A) = 1 + (\chi(X) - \chi(A))$ となる)
  - Example 1.4-3 (楔和のオイラー標数：$\chi(S^1 \vee S^1) = 0 + 0 - 1 = -1$ で、実際、0次元胞体1個、1次元胞体2個の分割から、$1 - 2 = -1$ と一致する。また、トーラスの商 $T^2 / (S^1 \vee S^1) = S^2$ について、$\chi(T^2) = -1 + 2 - 1 = 0$ である)

- **3. 閉曲面のオイラー標数**
  - Proposition 1.4-3 (閉曲面のオイラー標数：標準的な閉曲面について、次が成り立つ。 $\chi(\Sigma_g) = 2 - 2g, \qquad \chi(N_k) = 2 - k$)
  - Proof (Proposition 1.2-4 より、$\Sigma_g$ は、頂点1個、辺 $2g$ 個、面1個なので、$\chi(\Sigma_g) = 1 - 2g + 1 = 2 - 2g$ である。同様に、$N_k$ は、頂点1個、辺 $k$ 個、面1個なので、$\chi(N_k) = 1 - k + 1 = 2 - k$ である)
  - Example 1.4-4 (具体的な閉曲面のオイラー標数：球面 $\chi = 2$、トーラス $\chi = 0$、2人乗りの浮き輪（種数2の曲面）$\chi = -2$、実射影平面 $\chi = 1$、クラインの壺（$N_2$）$\chi = 0$ である。トーラスとクラインの壺は、オイラー標数が同じ0であるが、別の曲面である。両者の区別には、向き付け可能性や、ホモロジー群が必要になる（§5.4、§7.1）)
  - Proposition 1.4-4 (連結和のオイラー標数：標準語 $w_1, w_2$ から作られる複体 $X_{w_1}, X_{w_2}$ に対し、語を連結して得られる語 $w_1 w_2$ から作られる複体 $X_{w_1 w_2}$（連結和（connected sum））について、次が成り立つ。 $\chi(X_{w_1 w_2}) = \chi(X_{w_1}) + \chi(X_{w_2}) - 2$ 特に、$\Sigma_g \# \Sigma_h = \Sigma_{g+h}$、$N_k \# N_l = N_{k+l}$ である)
  - Proof (標準語の頂点は1つなので、連結した語でも、頂点は1つにまとまる（Proposition 1.2-4 の証明と同じ議論）。辺の個数は、$E_1 + E_2$、面は1個である。よって、$\chi(X_{w_1 w_2}) = 1 - (E_1 + E_2) + 1$ であり、$\chi(X_{w_i}) = 2 - E_i$ より、結論を得る)
  - Remark (曲面の分類との関係：閉曲面の分類定理は、連結な閉曲面が、球面 $S^2$、$\Sigma_g$（$g \ge 1$）、$N_k$（$k \ge 1$）のどれかと同相になることを主張します)

---

## Chapter 2: 単体ホモロジー
**テーマ:** 単体複体・チェイン複体・境界作用素・ホモロジー群

### §2.1 単体複体の定義と幾何的実現
**内容:** 単体・単体的複体の定義、幾何的実現と多面体

- **1. 単体と単体的複体**
  - Definition 2.1-1 (単体：$\mathbb{R}^N$ の点 $v_0, \ldots, v_n$ が、アフィン独立（affinely independent）である、すなわち、$v_1 - v_0, \ldots, v_n - v_0$ が一次独立であるとき、次の集合を、$n$ 次元単体（$n$-simplex）という。 $\sigma = [v_0, \ldots, v_n] = \Bigl\{ \sum_{i=0}^n t_i v_i : t_i \ge 0,\ \sum_{i=0}^n t_i = 1 \Bigr\}$ $v_i$ を頂点（vertex）、頂点の空でない部分集合が張る単体を面（face）という。$t_i$ の中に $0$ がないもの（全部の $t_i > 0$）の集合を、開単体（open simplex）という)
  - Example 2.1-1 (低次元の単体：0次元単体は点、1次元単体は線分、2次元単体は三角形（周と内部）、3次元単体は四面体である。$\mathbb{R}^3$ の点 $e_1 = (1,0,0)$、$e_2 = (0,1,0)$、$e_3 = (0,0,1)$ は、アフィン独立で、2次元単体（三角形）を張る。この三角形の面は、3つの頂点、3つの辺、それ自身の計7個である)
  - Proposition 2.1-1 (単体は球体と同相：$n$ 次元単体 $\sigma$ は、閉球体 $D^n$ と同相で、同相写像は、$\sigma$ の真の面の和集合 $\partial \sigma$ を、$S^{n-1}$ に写す。また、開単体は $\mathrm{int}\, D^n$ に写る)
  - Proof ($\sigma$ の重心 $b = \frac{1}{n+1}\sum v_i$ を原点に平行移動し、$\sigma$ が張るアフィン空間を $\mathbb{R}^n$ と同一視する。$\sigma$ は、原点を内点にもつコンパクトな凸集合である)
  - Definition 2.1-2 (単体的複体：$\mathbb{R}^N$ の有限個の単体の集合 $K$ が、次の2条件を満たすとき、$K$ を単体的複体（simplicial complex）という。 (1) $\sigma \in K$ ならば、$\sigma$ の任意の面も $K$ に属する。 (2) $\sigma, \tau \in K$ ならば、$\sigma \cap \tau$ は、空集合であるか、$\sigma$ と $\tau$ の共通の面である。 $K$ の $n$ 次元単体の個数を、$s_n$ と書く)
  - Example 2.1-2 (単体的複体の例と反例：(1) Example 2.1-1 の三角形 $[e_1, e_2, e_3]$ と、そのすべての面（7個）は、単体的複体で、$s_0 = 3,\ s_1 = 3,\ s_2 = 1$ である。 (2) 三角形の3つの辺と3つの頂点（6個）だけからなる集合は、単体的複体で、円周の形をしている。$s_0 = 3,\ s_1 = 3$ である。 (3) 平面上の2つの三角形が、辺の一部分だけで重なる場合は、共通部分が、どちらの面でもないので、条件 (2) を満たさず、単体的複体ではない)

- **2. 幾何的実現と多面体**
  - Definition 2.1-3 (幾何的実現・多面体：単体的複体 $K$ に属する単体の和集合を、$K$ の幾何的実現（geometric realization）といい、$|K|$ と書く。$\mathbb{R}^N$ の部分空間としての位相を入れる。このような空間を、多面体（polyhedron）という)
  - Example 2.1-3 (幾何的実現の例：Example 2.1-2 (1) の複体の幾何的実現は、塗りつぶした三角形で、$D^2$ と同相である。(2) の複体の幾何的実現は、三角形の周で、$S^1$ と同相である。また、$\mathbb{R}^4$ の標準基底 $e_1, \ldots, e_4$ が張る3次元単体 $\Delta^3$ の、真の面の全体（4個の三角形、6個の辺、4個の頂点）の幾何的実現は、四面体の表面で、$S^2$ と同相である)
  - Proposition 2.1-2 (多面体の胞体構造：単体的複体 $K$ の幾何的実現 $|K|$ は、$K$ の各単体の開単体を開胞体とする有限 CW 複体である。$n$ 骨格は、次元が $n$ 以下の単体の和集合で、特に次が成り立つ。 $\chi(|K|) = \sum_{n \ge 0} (-1)^n s_n$)
  - Proof ($|K|$ は、$\mathbb{R}^N$ のコンパクトな部分空間で、ハウスドルフである。異なる単体 $\sigma \ne \tau$ の開単体は、交わらない)

- **3. 三角形分割と抽象単体複体**
  - Definition 2.1-4 (三角形分割：位相空間 $X$ と、単体的複体 $K$ に対し、同相写像 $h : |K| \to X$ があるとき、組 $(K, h)$ を、$X$ の三角形分割（triangulation）という)
  - Example 2.1-4 (三角形分割の例：三角形の周は、円周 $S^1$ の三角形分割で、四面体の表面は、$S^2$ の三角形分割である。一般に、$n + 1$ 次元単体の境界（真の面の全体）は、$S^n$ の三角形分割を与える（Proposition 2.1-1）)
  - Definition 2.1-5 (抽象単体的複体：有限集合 $V$（頂点集合）と、$V$ の空でない部分集合の族 $\Sigma$ で、次を満たすものの組を、抽象単体的複体（abstract simplicial complex）という。 (1) $v \in V$ ならば、$\{v\} \in \Sigma$ である。 (2) $S \in \Sigma$ で、空でない $T \subset S$ ならば、$T \in \Sigma$ である。 $\Sigma$ の元 $S$ を、$(|S| - 1)$ 次元単体という)
  - Example 2.1-5 (抽象単体的複体の例：$V = \{1, 2, 3\}$、$\Sigma = \{\{1\}, \{2\}, \{3\}, \{1,2\}, \{1,3\}, \{2,3\}\}$ は、三角形の周（円周）を表す抽象単体的複体である。これに $\{1,2,3\}$ を加えると、塗りつぶした三角形を表す)
  - Proposition 2.1-3 (抽象単体的複体の実現：$(V, \Sigma)$ を抽象単体的複体とし、$V = \{1, \ldots, m\}$ とする。$\mathbb{R}^m$ の標準基底 $e_1, \ldots, e_m$ について、$S \in \Sigma$ に単体 $[e_i : i \in S]$ を対応させた集合 $K_\Sigma$ は、単体的複体である)
  - Proof (標準基底はアフィン独立なので、各 $[e_i : i \in S]$ は単体である。条件 (1) は、Definition 2.1-5 の (2) から従う。2つの単体の交わりは、次のように計算できる)
  - Remark (単体的複体の限界と一般化：単体的複体は、記述が厳密で計算しやすい反面、必要な単体の個数が多くなる傾向があります。たとえば、トーラスを単体的複体として表すには、最低7個の頂点が必要です。一方、CW 複体では、頂点1個、辺2個、面1個で足ります)

### §2.2 チェイン複体と境界作用素
**内容:** 向き付き単体によるチェイン群、境界作用素の定義と$d^2 = 0$

- **1. 向き付き単体とチェイン群**
  - Definition 2.2-1 (向き付き単体：$n \ge 1$ のとき、$n$ 次元単体の頂点の順序づけ $(v_0, \ldots, v_n)$ の全体を、偶置換で移り合うものを同一視して、2つのクラスに分ける。各クラスを、向き（orientation）といい、単体と向きの組を、向き付き単体（oriented simplex）という。向きを定めた単体を、$[v_0, \ldots, v_n]$ と書く。奇置換で並べ替えた向きを、$-$ をつけて表す。 $[v_{\pi(0)}, \ldots, v_{\pi(n)}] = \mathrm{sgn}(\pi)\, [v_0, \ldots, v_n]$ 0次元単体には、1つの向きだけを考える)
  - Example 2.2-1 (向き付き単体の例：線分の向き付き単体として、$[v_0, v_1]$ と $[v_1, v_0] = -[v_0, v_1]$ がある。三角形では、$[v_0, v_1, v_2] = [v_1, v_2, v_0] = [v_2, v_0, v_1]$ が1つの向き（反時計回りとする）、$[v_0, v_2, v_1] = -[v_0, v_1, v_2]$ が逆向き（時計回り）である)
  - Definition 2.2-2 (チェイン群：単体的複体 $K$ に対し、$K$ の $n$ 次元単体の向き付き単体で生成され、関係式 $[v_{\pi(0)}, \ldots, v_{\pi(n)}] = \mathrm{sgn}(\pi)[v_0, \ldots, v_n]$ をもつアーベル群を、$n$ チェイン群（$n$-chain group）といい、$C_n(K)$ と書く。その元を $n$ チェインという。$n < 0$ または $n > \dim K$ では、$C_n(K) = 0$ とする)
  - Example 2.2-2 (チェイン群の例：三角形の周 $K$（頂点 $v_0, v_1, v_2$、辺3本）では、$C_0(K) = \mathbb{Z}^3$（基底 $v_0, v_1, v_2$）、$C_1(K) = \mathbb{Z}^3$（基底 $[v_0, v_1], [v_1, v_2], [v_0, v_2]$）、$C_n(K) = 0$（$n \ge 2$）である。1チェイン $[v_0, v_1] + [v_1, v_2] - [v_0, v_2]$ は、頂点 $v_0$ から $v_1$、$v_2$ と進み、$v_0$ から $v_2$ への辺を逆にたどるものとみなせる)
  - Proposition 2.2-1 (チェイン群は自由アーベル群：$C_n(K)$ は、$n$ 次元単体の個数 $s_n$ を階数とする自由アーベル群で、各単体に向きを1つずつ選んだものが、基底になる)
  - Proof (各 $n$ 次元単体 $\sigma$ に、向き $[\sigma]$ を1つ選ぶ。関係式により、$\sigma$ の逆の向きは $-[\sigma]$ に等しい。したがって、$C_n(K)$ は、$\{[\sigma]\}$ で生成される)

- **2. 境界作用素**
  - Definition 2.2-3 (境界作用素：$n \ge 1$ について、$\partial_n : C_n(K) \to C_{n-1}(K)$ を、向き付き単体 $[v_0, \ldots, v_n]$ に対し、次で定める準同型とする。 $\partial_n [v_0, \ldots, v_n] = \sum_{i=0}^n (-1)^i [v_0, \ldots, \hat{v}_i, \ldots, v_n]$ ここで、$\hat{v}_i$ は、$v_i$ を除くことを表す。$\partial_n$ を、境界作用素（boundary operator）という。$n \le 0$ では、$\partial_n = 0$ とする)
  - Example 2.2-3 (境界作用素の計算：$\partial_1[v_0, v_1] = v_1 - v_0$、$\partial_2[v_0, v_1, v_2] = [v_1, v_2] - [v_0, v_2] + [v_0, v_1]$ である。Example 2.2-2 の1チェイン $z = [v_0, v_1] + [v_1, v_2] - [v_0, v_2]$ では、$\partial_1 z = (v_1 - v_0) + (v_2 - v_1) - (v_2 - v_0) = 0$ となり、$z$ は、境界のない閉じた道を表す)
  - Proposition 2.2-2 (境界作用素の well-definedness：Definition 2.2-3 の式は、$C_n(K)$ の定義の関係式と整合する。すなわち、頂点の順序を並べ替えると、右辺は符号 $\mathrm{sgn}(\pi)$ だけ変わる。したがって $\partial_n$ は、$C_n(K)$ 上の準同型として、well-defined である)
  - Proof (隣り合う2頂点の互換が、置換群を生成するので、$v_j$ と $v_{j+1}$ の入れ替えについて確かめれば十分である。入れ替えると、定義式の項のうち、$i \ne j, j+1$ の項は、隣り合う頂点が入れ替わるので、符号が反転する)
  - Theorem 2.2-1 (境界の境界は0：任意の $n \ge 2$ について、次が成り立つ。 $\partial_{n-1} \circ \partial_n = 0$)
  - Proof (生成元 $[v_0, \ldots, v_n]$ について計算する。$v_i$ を除いたあとで、さらに $v_j$ を除く操作を考える)

- **3. チェイン複体と鎖写像**
  - Definition 2.2-4 (チェイン複体と鎖写像：アーベル群の列 $(C_n)_{n \in \mathbb{Z}}$ と準同型 $\partial_n : C_n \to C_{n-1}$ で、次を満たすものを、チェイン複体（chain complex）といい、$(C_*, \partial)$ と書く。 $\partial_{n-1} \circ \partial_n = 0 \qquad (n \in \mathbb{Z})$ 2つのチェイン複体の間の準同型の族 $\varphi_n : C_n \to D_n$ が、次を満たすとき、鎖写像（chain map）という。 $\partial^D_n \circ \varphi_n = \varphi_{n-1} \circ \partial^C_n$)
  - Example 2.2-4 (チェイン複体の例：単体的複体 $K$ の $(C_n(K), \partial_n)$ は、Theorem 2.2-1 により、チェイン複体で、単体チェイン複体とよばれる。三角形の周では、$0 \to C_1 = \mathbb{Z}^3 \xrightarrow{\partial_1} C_0 = \mathbb{Z}^3 \to 0$ である)
  - Proposition 2.2-3 (単体写像が導く鎖写像：単体的複体 $K, L$ の頂点の間の写像 $f$ が、$K$ の各単体の頂点の像が、$L$ の単体を張るという条件を満たすとき（単体写像（simplicial map）という）、次の式で定まる準同型は、鎖写像 $f_\# : C_*(K) \to C_*(L)$ を与える。 $f_\#[v_0, \ldots, v_n] = [f(v_0), \ldots, f(v_n)]$ ただし、$f(v_0), \ldots, f(v_n)$ に重複があるときは、$f_\#[v_0, \ldots, v_n] = 0$ と定める)
  - Proof (関係式との整合性は、置換で符号が変わることから従う。$\partial f_\# = f_\# \partial$ を、生成元 $\sigma = [v_0, \ldots, v_n]$ で確かめる。$f(v_i)$ が相異なるときは、定義から明らかである)
  - Remark (向きの選び方と符号の約束：チェイン群の基底を具体的に取るときは、頂点に番号をつけて、番号が増える順に向きを決めるのが普通です。この約束で書くと、境界作用素は、各項に、面の位置に応じた符号 $(-1)^i$ をつけるだけの形になります)

### §2.3 ホモロジー群の定義
**内容:** サイクル・バウンダリー・ホモロジー群の定義

- **1. サイクルとバウンダリー**
  - Definition 2.3-1 (サイクル・バウンダリー：チェイン複体 $(C_*, \partial)$ に対し、次の部分群を定める。 $Z_n = \ker \partial_n, \qquad B_n = \mathrm{im}\, \partial_{n+1}$ $Z_n$ の元を $n$ サイクル（$n$-cycle）、$B_n$ の元を $n$ バウンダリー（$n$-boundary）という。$\partial_n \partial_{n+1} = 0$ より、$B_n \subset Z_n$ である)
  - Example 2.3-1 (三角形の周のサイクル：三角形の周 $K$（頂点 $v_0, v_1, v_2$）では、$C_1 = \mathbb{Z}^3$、$C_0 = \mathbb{Z}^3$、$C_2 = 0$ である。$Z_1 = \ker \partial_1$ は、Example 2.2-3 の $z = [v_0, v_1] + [v_1, v_2] - [v_0, v_2]$ で生成される $\mathbb{Z}$ で、$B_1 = 0$ である。$Z_0 = C_0$ で、$B_0 = \mathrm{im}\, \partial_1$ は、$v_1 - v_0,\ v_2 - v_1$ で生成される階数2の部分群である)

- **2. ホモロジー群**
  - Definition 2.3-2 (ホモロジー群：チェイン複体 $(C_*, \partial)$ の商群を、$n$ 次ホモロジー群（$n$-th homology group）といい、$H_n(C_*)$ と書く。 $H_n(C_*) = Z_n / B_n = \ker \partial_n / \mathrm{im}\, \partial_{n+1}$ サイクル $z$ の類を、ホモロジー類といい、$[z]$ と書く。2つのサイクル $z, z'$ が、$z - z' \in B_n$ を満たすとき、ホモローグ（homologous）という。単体的複体 $K$ について、$H_n(K) = H_n(C_*(K))$ と書き、単体ホモロジー群という)
  - Example 2.3-2 (ホモロジー群の例：(1) 1点 $K = \{v\}$ では、$C_0 = \mathbb{Z}$、他は0で、$H_0 = \mathbb{Z}$ である。 (2) 線分 $K = \{[v_0, v_1], v_0, v_1\}$ では、$\partial_1[v_0, v_1] = v_1 - v_0$ は単射なので、$Z_1 = 0$ で、$H_1 = 0$ である。$Z_0 = \mathbb{Z}^2$、$B_0 = \mathbb{Z}(v_1 - v_0)$ なので、$H_0 = \mathbb{Z}^2 / \mathbb{Z}(v_1 - v_0) \cong \mathbb{Z}$ である。 (3) 三角形の周では、Example 2.3-1 より、$H_1 = Z_1 / 0 \cong \mathbb{Z}$ で、サイクル $z$ が生成元である。$H_0 = \mathbb{Z}^3 / B_0 \cong \mathbb{Z}$ である（Proposition 2.3-2）)
  - Proposition 2.3-1 (鎖写像が導く準同型：鎖写像 $\varphi : C_* \to D_*$ は、準同型 $\varphi_* : H_n(C_*) \to H_n(D_*)$ を、$\varphi_*[z] = [\varphi(z)]$ で定める。また、$(\psi \circ \varphi)_* = \psi_* \circ \varphi_*$、$(\mathrm{id})_* = \mathrm{id}$ が成り立つ)
  - Proof ($z \in Z_n(C)$ ならば、$\partial \varphi(z) = \varphi(\partial z) = 0$ なので、$\varphi(z) \in Z_n(D)$ である。$z = \partial c$ ならば、$\varphi(z) = \partial \varphi(c) \in B_n(D)$ である)

- **3. 0次ホモロジーと被約ホモロジー**
  - Proposition 2.3-2 (0次ホモロジー群：単体的複体 $K$ が、$c$ 個の連結成分をもつとき、$H_0(K) \cong \mathbb{Z}^c$ である。特に、連結ならば $H_0(K) \cong \mathbb{Z}$ である)
  - Proof (頂点集合を、連結成分 $V_1, \ldots, V_c$ に分ける)
  - Definition 2.3-3 (被約ホモロジー群：空でない単体的複体 $K$ に対し、$\varepsilon : C_0(K) \to \mathbb{Z}$ を、各頂点を $1$ に写す準同型（係数和、augmentation）とする。$\varepsilon \partial_1 = 0$ なので、$\tilde{C}_{-1} = \mathbb{Z}$、$\partial_0 = \varepsilon$ として、チェイン複体 $\cdots \to C_1(K) \xrightarrow{\partial_1} C_0(K) \xrightarrow{\ \varepsilon\ } \mathbb{Z} \to 0$ が得られる。この複体のホモロジー群を、被約ホモロジー群（reduced homology group）といい、$\tilde{H}_n(K)$ と書く)
  - Example 2.3-3 (被約ホモロジー群の例：$n \ge 1$ では $\tilde{H}_n(K) = H_n(K)$ である。$\tilde{H}_0(K) = \ker \varepsilon / B_0$ は、$\varepsilon$ が $H_0(K) \to \mathbb{Z}$ を導くので、$H_0(K) \cong \tilde{H}_0(K) \oplus \mathbb{Z}$ で、$K$ が $c$ 個の連結成分をもつとき、$\tilde{H}_0(K) \cong \mathbb{Z}^{c-1}$ である（Proposition 2.3-2）。特に、連結なら $\tilde{H}_0(K) = 0$ で、1点では、$\tilde{H}_n = 0$（すべての $n$）である)

- **4. ベッチ数と捩れ**
  - Definition 2.3-4 (ベッチ数と捩れ部分群：有限生成アーベル群 $H_n(K)$ を、次のように分解する。 $H_n(K) \cong \mathbb{Z}^{b_n} \oplus T_n$ ここで、$T_n$ は有限アーベル群（捩れ部分群、torsion subgroup）である。自由部分の階数 $b_n = \mathrm{rank}\, H_n(K)$ を、$n$ 次ベッチ数（Betti number）という)
  - Example 2.3-4 (ベッチ数の例：三角形の周（円周）では、$b_0 = 1$、$b_1 = 1$、$T_n = 0$ である。ベッチ数 $b_0$ は連結成分の個数を、$b_1$ は独立な1次元の穴の個数を表す。実射影平面では、$H_1 \cong \mathbb{Z}/2$ となり、$b_1 = 0$、$T_1 = \mathbb{Z}/2$ である（§2.4）)
  - Proposition 2.3-3 (ベッチ数の計算公式：チェイン群が有限生成自由アーベル群のとき、境界作用素 $\partial_n$ の像の階数を $r_n = \mathrm{rank}\, B_{n-1}$ と書くと、次が成り立つ。 $b_n = \mathrm{rank}\, C_n - r_n - r_{n+1}$)
  - Proof (アーベル群の完全系列 $0 \to Z_n \to C_n \to B_{n-1} \to 0$ に、階数の加法性（$\otimes \mathbb{Q}$ をとって次元を数える）を使うと、$\mathrm{rank}\, Z_n = \mathrm{rank}\, C_n - r_n$ を得る)
  - Remark (ホモロジーの直観：穴を数える：$H_1$ は「1次元の穴」、$H_2$ は「2次元の穴（空洞）」を数える、と直観的に理解できます。円周では、周を一周するサイクルが、どの2次元の面の境界にもならないので、穴が1つあります)

### §2.4 単体ホモロジーの計算例
**内容:** 円周・トーラス・実射影平面の計算

- **1. 単体と球面のホモロジー**
  - Proposition 2.4-1 (単体のホモロジー：単体的複体 $\Delta^n$ について、$H_0(\Delta^n) \cong \mathbb{Z}$、$H_k(\Delta^n) = 0$（$k \ge 1$）である)
  - Proof ($H_0$ は、$\Delta^n$ が連結なので、Proposition 2.3-2 より $\mathbb{Z}$ である。$k \ge 1$ のホモロジー群を、錐の操作で調べる)
  - Proposition 2.4-2 (球面のホモロジー：$n \ge 1$ とし、$K = \partial \Delta^{n+1}$（$\Delta^{n+1}$ の真の面の全体、$S^n$ の三角形分割）とする。このとき、次が成り立つ。 $H_k(K) \cong \begin{cases} \mathbb{Z} & (k = 0, n) \\ 0 & (\text{それ以外}) \end{cases}$ 特に、$H_n(K)$ は、$\partial [v_0, \ldots, v_{n+1}]$ のホモロジー類で生成される)
  - Proof ($C_k(K) = C_k(\Delta^{n+1})$（$k \le n$）で、$C_{n+1}(K) = 0$ である)
  - Example 2.4-1 (円周と2次元球面：$n = 1$ のとき、三角形の周（円周）で $H_1 \cong \mathbb{Z}$ で、生成元は $\partial [v_0, v_1, v_2] = [v_1, v_2] - [v_0, v_2] + [v_0, v_1]$ のホモロジー類である。$n = 2$ のとき、四面体の表面（2次元球面）で、$H_0 = H_2 = \mathbb{Z}$、$H_1 = 0$ である)

- **2. 簡約とグラフのホモロジー**
  - Definition 2.4-1 (基本簡約：単体的複体 $K$ の単体の組 $(\sigma, \tau)$ が、次の条件を満たすとき、$\sigma$ を $\tau$ の自由面（free face）という。 (1) $\sigma$ は $\tau$ の面で、$\dim \tau = \dim \sigma + 1$ である。 (2) $\sigma$ を面にもつ単体は、$\sigma$ 自身と $\tau$ だけである。このとき、$K' = K \setminus \{\sigma, \tau\}$ は $K$ の部分複体で、$K$ から $K'$ への操作を基本簡約（elementary collapse）という)
  - Example 2.4-2 (基本簡約の例：三角形 $[v_0, v_1, v_2]$ とその面からなる複体 $\Delta^2$ では、辺 $\sigma = [v_0, v_1]$ が、三角形 $\tau$ の自由面である。基本簡約で、$\sigma, \tau$ を取り除くと、$\{v_0, v_1, v_2, [v_1, v_2], [v_0, v_2]\}$ が残る。これは、線分2本からなる複体である)
  - Lemma 2.4-1 (基本簡約とホモロジー：$K'$ が $K$ から基本簡約で得られるとき、包含写像は、すべての $n$ でホモロジー群の同型 $H_n(K') \to H_n(K)$ を導く)
  - Proof ($\dim \sigma = m$ とし、$\tau = [v_0, \ldots, v_m, w]$、$\sigma = [v_0, \ldots, v_m]$ と向きを選ぶと、$\partial \tau = \varepsilon \sigma + \beta$ と書ける)
  - Proposition 2.4-3 (グラフのホモロジー：連結なグラフ $G$（頂点 $V$ 個、辺 $E$ 個の1次元単体的複体）について、$H_0(G) \cong \mathbb{Z}$、$H_1(G)$ は階数 $E - V + 1$ の自由アーベル群、$H_k(G) = 0$（$k \ge 2$）である)
  - Proof ($H_0$ は Proposition 2.3-2 による。$H_1(G) = Z_1(G) = \ker \partial_1$ は、自由アーベル群 $C_1(G)$ の部分群なので自由で、その階数は、Proposition 2.3-3 より、$E - \mathrm{rank}\, B_0$ である)

- **3. トーラスのホモロジー**
  - Lemma 2.4-2 (三角形を1つ除いた曲面の簡約：2次元単体的複体 $K$ が、(i) 各辺がちょうど2つの三角形に含まれ、(ii) 三角形どうしを、共通の辺で順につないで、すべての三角形に到達できる、という条件を満たすとする。三角形 $t_0$ を1つ選んで、$K_0 = K \setminus \{t_0\}$ とおく。このとき、$K_0$ は、基本簡約を繰り返して、頂点の個数が $K$ と同じで、辺の個数が $E - (F - 1)$ のグラフ $G$ になる。ただし、$E, F$ は、$K$ の辺と三角形の個数である)
  - Proof ($t_0$ から、共通の辺を介して到達する最短の段数 $d(t)$ で、三角形を並べる。$d(t) \ge 1$ の三角形 $t$ には、$d(t') = d(t) - 1$ の三角形 $t'$ が、辺 $e$ を共有している。$d$ の小さい順に、三角形を取り除く（辺 $e$ と合わせて）)
  - Lemma 2.4-3 (三角形を戻すときのホモロジー：$K$ を2次元単体的複体、$t_0$ を三角形、$K_0 = K \setminus \{t_0\}$ とし、$H_2(K_0) = 0$ とする。このとき、$\partial t_0 \in Z_1(K_0)$ のホモロジー類 $\gamma = [\partial t_0] \in H_1(K_0)$ について、次が成り立つ。 (1) $H_1(K) \cong H_1(K_0) / \langle \gamma \rangle$ である。 (2) $H_2(K) \cong \{ n \in \mathbb{Z} : n \gamma = 0 \}$ で、同型は、2サイクル $x + n t_0$ に、係数 $n$ を対応させる写像である)
  - Proof ($C_2(K) = C_2(K_0) \oplus \mathbb{Z} t_0$ で、$C_1, C_0$ は共通なので、$Z_1(K) = Z_1(K_0)$、$B_1(K) = B_1(K_0) + \mathbb{Z} \partial t_0$ である。これより (1) を得る)
  - Definition 2.4-2 (トーラスの三角形分割：頂点集合を $(\mathbb{Z}/3)^2 \ni (i, j)$ とし、各 $(i, j)$ について、$a = (i, j)$、$b = (i+1, j)$、$c = (i+1, j+1)$、$d = (i, j+1)$ とおき、2つの三角形を次で定める。 $T_{ij} = [a, b, c], \qquad U_{ij} = [a, d, c]$ これらの18個の三角形と、その辺（27個）と頂点（9個）からなる単体的複体を $K_T$ とする。$|K_T|$ は、トーラス $T^2$ と同相である)
  - Example 2.4-3 (トーラスの三角形分割の辺：辺は、水平辺 $[(i,j), (i+1,j)]$、鉛直辺 $[(i,j), (i,j+1)]$、対角辺 $[(i,j), (i+1,j+1)]$ の3種類が、各9本ずつである。水平辺 $[(i,j), (i+1,j)]$ は $T_{ij}$ と $U_{i,j-1}$ に、鉛直辺 $[(i,j), (i,j+1)]$ は $U_{ij}$ と $T_{i-1,j}$ に、対角辺は $T_{ij}$ と $U_{ij}$ に、ちょうど1回ずつ含まれる)
  - Proposition 2.4-4 (トーラスのホモロジー群：トーラス $T^2$ について、次が成り立つ。 $H_0 \cong \mathbb{Z}, \qquad H_1 \cong \mathbb{Z}^2, \qquad H_2 \cong \mathbb{Z}$ $H_2$ は、2サイクル $\displaystyle \sum_{i,j} (T_{ij} - U_{ij})$ のホモロジー類で生成される)
  - Proof ($K_T$ は連結で、Example 2.4-3 より、Lemma 2.4-2 の条件 (i)、(ii) を満たす（隣り合うマス目の三角形は、共通の辺をもつ）。$V = 9, E = 27, F = 18$ なので、$K_0 = K_T \setminus \{t_0\}$ は、頂点9、辺10のグラフに簡約される)

- **4. 実射影平面のホモロジー**
  - Definition 2.4-3 (実射影平面の三角形分割：頂点集合を $\{1, 2, 3, 4, 5, 6\}$ とし、10個の三角形を、頂点の組 $124,\ 126,\ 135,\ 136,\ 145,\ 234,\ 235,\ 256,\ 346,\ 456$ で与える。これらの辺（15本）と頂点からなる単体的複体を $K_P$ とする。$|K_P|$ は、実射影平面と同相である（半二十面体）)
  - Example 2.4-4 (実射影平面の三角形分割の確認：15本の辺は、すべての頂点の対 $\{i, j\}$ で、各辺が、ちょうど2つの三角形に含まれる。たとえば、辺 $12$ は $124$ と $126$ に、辺 $35$ は $135$ と $235$ に含まれる。オイラー標数は $6 - 15 + 10 = 1$ で、$\chi(\mathbb{R}P^2) = 1$ と一致する)
  - Proposition 2.4-5 (実射影平面のホモロジー群：実射影平面について、次が成り立つ。 $H_0 \cong \mathbb{Z}, \qquad H_1 \cong \mathbb{Z}/2, \qquad H_2 = 0$)
  - Proof ($t_0 = 124$ とし、$K_0 = K_P \setminus \{t_0\}$ とおく。$t_0$ の3辺 $12, 14, 24$ は、それぞれ三角形 $126, 145, 234$ にも含まれる)
  - Remark (捩れ部分群と向き付け不可能性：実射影平面の $H_1 = \mathbb{Z}/2$ は、辺の列 $g$ が、それ自身は境界でないが、2倍すると、全三角形の和の境界になることに対応します)

---

## Chapter 3: 特異ホモロジーと完全系列
**テーマ:** 特異単体・ホモトピー不変性・完全系列・相対ホモロジー・切除定理

### §3.1 特異ホモロジーの定義
**内容:** 連続写像による特異単体の定義、単体ホモロジーとの比較

- **1. 特異単体と特異チェイン群**
  - Definition 3.1-1 (標準単体と面写像：次の集合を、標準 $n$ 単体（standard $n$-simplex）という。 $\Delta^n = \Bigl\{ (t_0, \ldots, t_n) \in \mathbb{R}^{n+1} : t_i \ge 0,\ \sum_{i=0}^n t_i = 1 \Bigr\}$ 頂点 $e_0, \ldots, e_n$ の順序を込めて $\Delta^n = [e_0, \ldots, e_n]$ と書く。$i$ 番目の頂点 $e_i$ の向かいの面への写像 $\delta^i : \Delta^{n-1} \to \Delta^n$ を、$i$ 番目の座標に $0$ を挿入する写像として定め、面写像（face map）という。 $\delta^i(t_0, \ldots, t_{n-1}) = (t_0, \ldots, t_{i-1}, 0, t_i, \ldots, t_{n-1})$)
  - Example 3.1-1 (低次元の標準単体：$\Delta^0$ は1点、$\Delta^1$ は線分で、$t \mapsto (1-t, t)$ により、閉区間 $[0,1]$ と同一視される。$\delta^0 : \Delta^0 \to \Delta^1$ は終点 $e_1$ へ、$\delta^1$ は始点 $e_0$ への写像である。$\Delta^2$ は三角形で、面写像 $\delta^0, \delta^1, \delta^2$ は、それぞれ辺 $[e_1, e_2]$、$[e_0, e_2]$、$[e_0, e_1]$ への写像である)
  - Definition 3.1-2 (特異単体・特異チェイン群：連続写像 $\sigma : \Delta^n \to X$ を、特異 $n$ 単体（singular $n$-simplex）という。$X$ の特異 $n$ 単体全体を基底とする自由アーベル群を、特異 $n$ チェイン群といい、$C_n(X)$ と書く。$n \ge 1$ について、境界作用素 $\partial : C_n(X) \to C_{n-1}(X)$ を、次で定める。 $\partial \sigma = \sum_{i=0}^n (-1)^i\, \sigma \circ \delta^i$)
  - Example 3.1-2 (特異単体の例：特異0単体は、$X$ の点と同じである。特異1単体は、$[0,1]$ から $X$ への連続写像（道）で、境界は $\partial \sigma = \sigma(1) - \sigma(0)$（終点から始点を引く）である。特異2単体 $\sigma$ の境界は、$\partial \sigma = \sigma|_{[e_1, e_2]} - \sigma|_{[e_0, e_2]} + \sigma|_{[e_0, e_1]}$ で、三角形の3辺の道の和である。1点だけの空間でも、特異単体は各次元に1個ずつ存在する)
  - Proposition 3.1-1 (特異チェイン複体：$\partial \circ \partial = 0$ が成り立つ。したがって、$(C_*(X), \partial)$ はチェイン複体である)
  - Proof (面写像は、$i < j$ のとき、次の関係を満たす。 $\delta^j \circ \delta^i = \delta^i \circ \delta^{j-1}$ これは、2つの座標に $0$ を挿入する操作の順序の入れ替えを表す。特異単体 $\sigma$ について、次の式が成り立つ)
  - Definition 3.1-3 (特異ホモロジー群：特異チェイン複体 $(C_*(X), \partial)$ のホモロジー群を、特異ホモロジー群（singular homology group）といい、$H_n(X)$ と書く。 $H_n(X) = \ker \partial_n / \mathrm{im}\, \partial_{n+1}$)
  - Example 3.1-3 (1点のホモロジー群：1点 $X = \{*\}$ では、各 $n$ に特異単体 $\sigma_n$ がただ1つあり、$\displaystyle \partial \sigma_n = \sum_{i=0}^n (-1)^i \sigma_{n-1}$ である。この和は、$n$ が偶数（$n \ge 2$）のとき $\sigma_{n-1}$、奇数のとき 0 である。したがって、チェイン複体は、次の形になる。 $\cdots \xrightarrow{0} \mathbb{Z} \xrightarrow{1} \mathbb{Z} \xrightarrow{0} \mathbb{Z} \xrightarrow{1} \mathbb{Z} \xrightarrow{0} \mathbb{Z} \to 0$ ホモロジー群は、$H_0 = \mathbb{Z}$、$H_n = 0$（$n \ge 1$）である)

- **2. 連続写像の誘導する準同型**
  - Proposition 3.1-2 (連続写像が導く準同型：連続写像 $f : X \to Y$ に対し、$f_\#(\sigma) = f \circ \sigma$ で定まる準同型 $f_\# : C_n(X) \to C_n(Y)$ は、鎖写像で、ホモロジー群の準同型 $f_* : H_n(X) \to H_n(Y)$ を導く。$(g \circ f)_* = g_* \circ f_*$、$(\mathrm{id}_X)_* = \mathrm{id}$ が成り立つ。特に、同相写像は同型 $f_*$ を導く)
  - Proof ($\partial f_\# \sigma = \sum (-1)^i f \circ \sigma \circ \delta^i = f_\# \partial \sigma$ より、$f_\#$ は鎖写像である。Proposition 2.3-1 と同様に、ホモロジー群の準同型が導かれる)
  - Proposition 3.1-3 (弧状連結成分とホモロジー：$X$ の弧状連結成分を $X_\alpha$ とすると、次が成り立つ。 $H_n(X) \cong \bigoplus_\alpha H_n(X_\alpha)$ 特に、$H_0(X)$ は、弧状連結成分全体を基底とする自由アーベル群である)
  - Proof (特異単体 $\sigma : \Delta^n \to X$ の像は、$\Delta^n$ が弧状連結なので、弧状連結で、ある $X_\alpha$ に含まれる。したがって、$\displaystyle C_n(X) = \bigoplus_\alpha C_n(X_\alpha)$ で、境界作用素もこの分解と整合する)
  - Proposition 3.1-4 (道とチェインの関係：道 $f, g : [0,1] \to X$ を、特異1単体とみなす。$f \cdot g$ は道の結合（$f(1) = g(0)$ のとき）、$\bar{f}$ は逆道とする。次が成り立つ。 (1) 定値の道 $c$ は、境界 $c = \partial \tau$（$\tau$ は定値の特異2単体）である。 (2) $f$ と $g$ が、端点を止めたホモトピー（道ホモトピー）で結べるならば、$f - g$ は境界である。 (3) $f \cdot g - f - g$ は境界である。 (4) $\bar{f} + f$ は境界である)
  - Proof ((1) 定値の特異2単体 $\tau$ について、$\partial \tau = c - c + c = c$ である。 (2) 道ホモトピーを $F : [0,1]^2 \to X$（$F(s, 0) = f(s)$、$F(s, 1) = g(s)$、$F(0, u) = x_0$、$F(1, u) = x_1$）とする)

- **3. 被約ホモロジーと単体ホモロジーとの比較**
  - Definition 3.1-4 (被約特異ホモロジー：空でない空間 $X$ に対し、$\varepsilon : C_0(X) \to \mathbb{Z}$ を、各点を $1$ に写す準同型とする。$\varepsilon \partial_1 = 0$ なので、$C_{-1} = \mathbb{Z}$、$\partial_0 = \varepsilon$ とした複体のホモロジー群を、被約ホモロジー群といい、$\tilde{H}_n(X)$ と書く)
  - Example 3.1-4 (被約ホモロジー群の例：$n \ge 1$ では $\tilde{H}_n(X) = H_n(X)$ で、$H_0(X) \cong \tilde{H}_0(X) \oplus \mathbb{Z}$ である。1点では、すべての $n$ で $\tilde{H}_n = 0$ である。$X$ が弧状連結ならば、$\tilde{H}_0(X) = 0$ である（Proposition 3.1-3）)
  - Proposition 3.1-5 (単体チェインから特異チェインへ：単体的複体 $K$ の頂点に全順序を与え、$\varphi[v_0, \ldots, v_n]$ を、アフィン写像 $\Delta^n \to |K|$（$e_i \mapsto v_i$、$v_0 < \cdots < v_n$）とすると、$\varphi : C_n(K) \to C_n(|K|)$ は鎖写像で、準同型 $\varphi_* : H_n(K) \to H_n(|K|)$ を導く)
  - Proof (アフィン単体 $\hat{\sigma} = \varphi[v_0, \ldots, v_n]$ に面写像を合成すると、$\hat{\sigma} \circ \delta^i$ は、頂点 $v_i$ を除いた、増える順の頂点の列のアフィン単体である。したがって、次が成り立つ)
  - Remark (特異ホモロジーの利点と代償：特異チェイン群は、一般に無限生成で、極めて巨大なアーベル群になります。1点の空間でも、各次元に基底があり、実際の計算には使えません。しかし、定義が空間の三角形分割によらず、連続写像に対して関手的であることが、大きな利点です)

### §3.2 ホモトピー不変性
**内容:** ホモトピーな写像が同じ準同型を誘導することの証明

- **1. 鎖ホモトピー**
  - Definition 3.2-1 (鎖ホモトピー：チェイン複体の鎖写像 $\varphi, \psi : C_* \to D_*$ に対し、準同型の族 $P : C_n \to D_{n+1}$ が、次を満たすとき、$P$ を $\varphi$ と $\psi$ の間の鎖ホモトピー（chain homotopy）といい、$\varphi$ と $\psi$ は鎖ホモトピック（chain homotopic）であるという。 $\partial P + P \partial = \psi - \varphi$)
  - Example 3.2-1 (鎖ホモトピーの例：Proposition 2.4-1 の証明の錐の操作 $c$ は、$k \ge 1$ で $\partial c + c \partial = \mathrm{id}$ を満たす。したがって、恒等写像と、0写像との間の鎖ホモトピー（正の次数の部分）を与えている)
  - Proposition 3.2-1 (鎖ホモトピックな写像のホモロジー：鎖ホモトピックな鎖写像 $\varphi, \psi$ は、ホモロジー群に同じ準同型を導く。 $\varphi_* = \psi_* : H_n(C_*) \to H_n(D_*)$)
  - Proof ($z \in Z_n(C)$ とする。$\partial z = 0$ なので、$\psi(z) - \varphi(z) = \partial P z + P \partial z = \partial (Pz)$ で、$\psi(z) - \varphi(z) \in B_n(D)$ である)

- **2. 柱体作用素とホモトピー不変性**
  - Theorem 3.2-1 (ホモトピー不変性：連続写像 $f, g : X \to Y$ がホモトピックならば、すべての $n$ で、次が成り立つ。 $f_* = g_* : H_n(X) \to H_n(Y)$)
  - Proof ($F : X \times [0,1] \to Y$ をホモトピーとし、$F(x, 0) = f(x)$、$F(x, 1) = g(x)$ とする。柱体 $\Delta^n \times [0,1]$ の頂点を、$v_i = (e_i, 0)$、$w_i = (e_i, 1)$ とおく)
  - Theorem 3.2-2 (ホモトピー同値とホモロジー：$f : X \to Y$ がホモトピー同値ならば、すべての $n$ で $f_* : H_n(X) \to H_n(Y)$ は同型である)
  - Proof ($g : Y \to X$ を、$g \circ f \simeq \mathrm{id}_X$、$f \circ g \simeq \mathrm{id}_Y$ を満たす写像とする)

- **3. 可縮空間と変形レトラクト**
  - Proposition 3.2-2 (可縮空間のホモロジー：$X$ が可縮ならば、$H_0(X) \cong \mathbb{Z}$、$H_n(X) = 0$（$n \ge 1$）、すなわち $\tilde{H}_n(X) = 0$（すべての $n$）である)
  - Proof (可縮空間は、1点とホモトピー同値なので、Theorem 3.2-2 と Example 3.1-3 から従う)
  - Example 3.2-2 (可縮空間とホモトピー同値の例：(1) ユークリッド空間 $\mathbb{R}^n$、閉球体 $D^n$、凸集合は可縮なので、$\tilde{H}_* = 0$ である。 (2) $\mathbb{R}^n \setminus \{0\}$ は、$S^{n-1}$ を変形レトラクトとしてもつ（$x \mapsto x/|x|$）ので、$H_k(\mathbb{R}^n \setminus \{0\}) \cong H_k(S^{n-1})$ である。 (3) メビウスの帯は、中心線の円周に変形レトラクトするので、ホモロジー群は $H_*(S^1)$ と同じである)
  - Proposition 3.2-3 (レトラクトとホモロジー：$A \subset X$ とし、$i : A \to X$ を包含写像とする。 (1) $A$ が $X$ の変形レトラクトならば、$i_* : H_n(A) \to H_n(X)$ は同型である。 (2) $A$ が $X$ のレトラクトならば、$i_*$ は単射である)
  - Proof ((1) 変形レトラクトは、ホモトピー同値なので、Theorem 3.2-2 から従う（3-13 位相幾何学 の Proposition 1.3-2）。 (2) レトラクション $r : X \to A$ は $r \circ i = \mathrm{id}_A$ を満たすので、$r_* i_* = \mathrm{id}$ である)
  - Remark (ホモトピー不変性の意味と限界：ホモトピー不変性により、ホモロジー群は、空間の「ホモトピー型」だけを見ていることになります。たとえば、円板からその中心を除いた空間と円周は、ホモロジー群が同じです。逆に、ホモロジー群が異なれば、2つの空間はホモトピー同値でなく、特に同相でもありません)

### §3.3 完全系列の代数的準備
**内容:** 短完全系列・長完全系列の定義、蛇の補題

- **1. 完全系列と蛇の補題**
  - Definition 3.3-1 (完全系列：アーベル群と準同型の列 $\cdots \to A_{k-1} \xrightarrow{f_{k-1}} A_k \xrightarrow{f_k} A_{k+1} \to \cdots$ が、各 $k$ で次を満たすとき、完全（exact）であるという。 $\mathrm{im}\, f_{k-1} = \ker f_k$ 列 $0 \to A \xrightarrow{i} B \xrightarrow{p} C \to 0$ が完全であるとき、短完全系列（short exact sequence）という。これは、$i$ が単射、$p$ が全射で、$\mathrm{im}\, i = \ker p$ となることと同値である)
  - Example 3.3-1 (完全系列の例：(1) $0 \to \mathbb{Z} \xrightarrow{\times 2} \mathbb{Z} \to \mathbb{Z}/2 \to 0$ は短完全系列である。 (2) 部分群 $A \subset B$ について、$0 \to A \to B \to B/A \to 0$ は短完全系列である。 (3) 準同型 $f : A \to B$ について、$0 \to \ker f \to A \to B \to \mathrm{coker}\, f \to 0$ は完全である。ここで、$\mathrm{coker}\, f = B / \mathrm{im}\, f$ である)
  - Theorem 3.3-1 (蛇の補題：アーベル群の可換図式で、2つの行が次のように完全であるとする。 $\begin{array}{ccccccccc} & A' & \xrightarrow{i} & A & \xrightarrow{p} & A'' & \to & 0 \\ & \downarrow f' & & \downarrow f & & \downarrow f'' & & \\ 0 & \to & B' & \xrightarrow{j} & B & \xrightarrow{q} & B'' & & \end{array}$ このとき、準同型 $\delta : \ker f'' \to \mathrm{coker}\, f'$ が存在して、次の列は完全である。 $\ker f' \to \ker f \to \ker f'' \xrightarrow{\ \delta\ } \mathrm{coker}\, f' \to \mathrm{coker}\, f \to \mathrm{coker}\, f''$ さらに、$i$ が単射ならば、$\ker f' \to \ker f$ も単射で、$q$ が全射ならば、$\mathrm{coker}\, f \to \mathrm{coker}\, f''$ も全射である)
  - Proof ($\delta$ の定義。 $x'' \in \ker f''$ をとる。$p$ は全射なので、$p(a) = x''$ となる $a \in A$ がある)
  - Example 3.3-2 (蛇の補題の例：Example 3.3-1 (1) の短完全系列を、上下の行に取り、縦の写像をすべて2倍写像 $\times 2$ とする。$\ker f' = \ker f = 0$、$\ker f'' = \mathbb{Z}/2$（$\mathbb{Z}/2$ 上の2倍写像は0写像）、$\mathrm{coker}\, f' = \mathrm{coker}\, f = \mathbb{Z}/2$、$\mathrm{coker}\, f'' = \mathbb{Z}/2$ である。蛇の補題の列は、$0 \to \mathbb{Z}/2 \xrightarrow{\delta} \mathbb{Z}/2 \xrightarrow{0} \mathbb{Z}/2 \to \mathbb{Z}/2 \to 0$ で、$\delta$ が同型になる)

- **2. チェイン複体の長完全系列**
  - Definition 3.3-2 (チェイン複体の短完全系列：チェイン複体の鎖写像 $i : A_* \to B_*$、$p : B_* \to C_*$ で、各次数で $0 \to A_n \to B_n \to C_n \to 0$ が短完全系列であるものを、チェイン複体の短完全系列といい、$0 \to A_* \to B_* \to C_* \to 0$ と書く)
  - Example 3.3-3 (チェイン複体の短完全系列の例：単体的複体 $K$ の部分複体 $L$ について、$0 \to C_*(L) \to C_*(K) \to C_*(K)/C_*(L) \to 0$ は、チェイン複体の短完全系列である。これは、各次数で、基底の一部を取り出す形をしている)
  - Theorem 3.3-2 (ホモロジーの長完全系列：$0 \to A_* \xrightarrow{i} B_* \xrightarrow{p} C_* \to 0$ を、チェイン複体の短完全系列とする。このとき、準同型 $\partial : H_n(C_*) \to H_{n-1}(A_*)$（連結準同型、connecting homomorphism）が存在して、次の列が完全である。 $\cdots \to H_n(A) \xrightarrow{i_*} H_n(B) \xrightarrow{p_*} H_n(C) \xrightarrow{\ \partial\ } H_{n-1}(A) \to \cdots$)
  - Proof (連結準同型の定義。サイクル $c \in C_n$ をとる。$p$ は全射なので、$p(b) = c$ となる $b \in B_n$ がある)
  - Proposition 3.3-1 (連結準同型の自然性：チェイン複体の2つの短完全系列 $0 \to A \to B \to C \to 0$、$0 \to A' \to B' \to C' \to 0$ と、それらの間の鎖写像の可換図式 $(\alpha, \beta, \gamma)$ があるとき、長完全系列の図式は可換である。特に、次が成り立つ。 $\partial' \circ \gamma_* = \alpha_* \circ \partial$)
  - Proof ($H_n(A) \to H_n(B) \to H_n(C)$ の各辺は、鎖写像が誘導するので、可換性は明らかである)

- **3. 五項補題**
  - Proposition 3.3-2 (五項補題：行が完全な、アーベル群の可換図式 $\begin{array}{ccccccccc} A_1 & \to & A_2 & \to & A_3 & \to & A_4 & \to & A_5 \\ \downarrow \alpha_1 & & \downarrow \alpha_2 & & \downarrow \alpha_3 & & \downarrow \alpha_4 & & \downarrow \alpha_5 \\ B_1 & \to & B_2 & \to & B_3 & \to & B_4 & \to & B_5 \end{array}$ で、$\alpha_1, \alpha_2, \alpha_4, \alpha_5$ が同型ならば、$\alpha_3$ も同型である)
  - Proof (横の写像を、左から順に $f_1, f_2, f_3, f_4$（上の行）、$g_1, g_2, g_3, g_4$（下の行）と書く。単射性。 $\alpha_3(x) = 0$ とする。$\alpha_4 f_3(x) = g_3 \alpha_3(x) = 0$ で、$\alpha_4$ は単射なので、$f_3(x) = 0$ である)
  - Remark (完全系列の使い方：完全系列を使った計算は、典型的には、次の流れで進みます。(1) 計算したい空間 $X$ を含む短完全系列（またはそのホモロジーの長完全系列）を用意する)

### §3.4 対の長完全系列
**内容:** 部分空間の対に対する相対ホモロジーと長完全系列

- **1. 相対ホモロジー群**
  - Definition 3.4-1 (相対ホモロジー群：空間の対 $(X, A)$（$A \subset X$）に対し、商複体 $C_n(X, A) = C_n(X) / C_n(A)$ を、相対チェイン群という。$C_n(X, A)$ は、$A$ に含まれない特異単体を基底とする自由アーベル群で、境界作用素は、商に落ちる。そのホモロジー群を、相対ホモロジー群（relative homology group）といい、$H_n(X, A)$ と書く)
  - Example 3.4-1 (相対サイクル：$A = \emptyset$ のとき、$H_n(X, \emptyset) = H_n(X)$ である。一般に、$H_n(X, A)$ の元は、$X$ のチェイン $z$ で、$\partial z \in C_{n-1}(A)$ を満たすもの（相対サイクル）の類である。たとえば、$X = [0,1]$、$A = \{0, 1\}$ のとき、恒等写像を特異1単体とみなした $z = \mathrm{id}$ は、$\partial z = 1 - 0 \in C_0(A)$ なので、相対サイクルである)
  - Theorem 3.4-1 (対の長完全系列：空間の対 $(X, A)$ に対し、次の長完全系列が存在する。 $\cdots \to H_n(A) \xrightarrow{i_*} H_n(X) \xrightarrow{j_*} H_n(X, A) \xrightarrow{\ \partial\ } H_{n-1}(A) \to \cdots$ ここで $i, j$ は包含写像と商写像、$\partial [z] = [\partial z]$ である。$A \ne \emptyset$ のときは、すべての $H$ を $\tilde{H}$ に置き換えた系列も完全である)
  - Proof ($C_n(A) \to C_n(X)$ は単射で、商が $C_n(X, A)$ なので、チェイン複体の短完全系列が得られる。Theorem 3.3-2 から、長完全系列を得る)
  - Example 3.4-2 (長完全系列の使用例：(1) $X$ が可縮で $A \ne \emptyset$ ならば、被約ホモロジーの長完全系列で $\tilde{H}_n(X) = 0$ なので、$\partial : H_n(X, A) \to \tilde{H}_{n-1}(A)$ は同型である。 (2) 特に、$(D^n, S^{n-1})$ では、$H_k(D^n, S^{n-1}) \cong \tilde{H}_{k-1}(S^{n-1})$ である。 (3) $([0,1], \{0, 1\})$ では、$H_1([0,1], \{0,1\}) \cong \tilde{H}_0(S^0) \cong \mathbb{Z}$ で、生成元は、Example 3.4-1 の相対サイクル $\mathrm{id}$ の類である)

- **2. 相対ホモロジーの関手性とホモトピー不変性**
  - Proposition 3.4-1 (対の写像と長完全系列：対の写像 $f : (X, A) \to (Y, B)$ は、準同型 $f_* : H_n(X, A) \to H_n(Y, B)$ を導き、対の長完全系列の間の可換図式を与える。特に、$\partial f_* = (f|_A)_* \partial$ が成り立つ)
  - Proof ($f_\#$ は $C_n(A)$ を $C_n(B)$ に写すので、商複体の鎖写像 $C_*(X, A) \to C_*(Y, B)$ を導き、チェイン複体の短完全系列の間の写像になる。Proposition 3.3-1 より、結論を得る)
  - Proposition 3.4-2 (相対ホモロジーのホモトピー不変性：対の写像 $f, g : (X, A) \to (Y, B)$ が、ホモトピー $F : X \times [0,1] \to Y$ で、$F(A \times [0,1]) \subset B$ を満たすものによって結ばれるとき、$f_* = g_* : H_n(X, A) \to H_n(Y, B)$ である)
  - Proof (Theorem 3.2-1 の柱体作用素 $P$ は、$A$ の特異単体を、$F(A \times [0,1]) \subset B$ により、$B$ のチェインに写す。したがって、$P$ は、商複体の間の鎖ホモトピー $C_n(X, A) \to C_{n+1}(Y, B)$ を導き、Proposition 3.2-1 から結論を得る)
  - Proposition 3.4-3 (変形レトラクトと相対ホモロジー：$A$ が $X$ の変形レトラクトならば、すべての $n$ で $H_n(X, A) = 0$ である)
  - Proof (Proposition 3.2-3 (1) より、$i_* : H_n(A) \to H_n(X)$ は同型である)

- **3. 1点との対と被約ホモロジー**
  - Proposition 3.4-4 (1点との対：点 $x_0 \in X$ に対し、すべての $n$ で、次の同型が成り立つ。 $H_n(X, \{x_0\}) \cong \tilde{H}_n(X)$)
  - Proof (被約版の完全系列（Theorem 3.4-1）で、$\tilde{H}_*(\{x_0\}) = 0$ なので、$\tilde{H}_n(X) \cong \tilde{H}_n(X, \{x_0\})$ である。$C_{-1}(X, \{x_0\}) = 0$ なので、被約相対ホモロジーは、通常の相対ホモロジーと一致する)
  - Example 3.4-3 (1点との対の例：円周 $S^1$ では、$H_n(S^1, \{x_0\}) \cong \tilde{H}_n(S^1)$ で、$n = 1$ のとき、$\mathbb{Z}$ である。相対サイクルは、始点と終点が $x_0$ である1つの閉じた道で、$S^1$ を一周する道が生成元になる)
  - Remark (相対ホモロジーの直観：相対ホモロジー $H_n(X, A)$ は、「$A$ の中は見ない」で数える $n$ 次元の穴と考えられます。境界が $A$ の中にあるチェインを、サイクルとして許し、その代わりに、$A$ を境界にもつチェインを、境界として扱うからです)

### §3.5 切除定理
**内容:** 閉包が内部に含まれる部分集合を切除できることの主張と証明の概略

- **1. 切除定理の主張**
  - Definition 3.5-1 (小さなチェイン：空間 $X$ の部分集合の族 $\mathcal{U} = \{U_j\}$ で、内部の和集合が $X$ になるもの（$\displaystyle \bigcup_j \mathrm{int}\, U_j = X$）をとる。$C_n(X)$ の部分群 $C_n^{\mathcal{U}}(X)$ を、各特異単体の像が、ある $U_j$ に含まれるような特異単体で生成される部分群とする。$C_*^{\mathcal{U}}(X)$ は、$\partial$ で閉じた部分複体である)
  - Example 3.5-1 (2つの集合による被覆：$\mathcal{U} = \{A, B\}$（$\mathrm{int}\, A \cup \mathrm{int}\, B = X$）のとき、$C_n^{\mathcal{U}}(X) = C_n(A) + C_n(B)$ である。$X = S^1$ を、2つの開弧 $A, B$ で覆えば、$S^1$ を一周する特異1単体は、$C_1^{\mathcal{U}}$ に属さないが、2つの弧に分割した和は、属する)
  - Proposition 3.5-1 (小さなチェイン：包含写像 $\iota : C_*^{\mathcal{U}}(X) \to C_*(X)$ は、鎖ホモトピー同値である。すなわち、鎖写像 $\rho : C_*(X) \to C_*^{\mathcal{U}}(X)$ で、$\rho \iota = \mathrm{id}$、$\iota \rho \simeq \mathrm{id}$ を満たし、鎖ホモトピー $D$ が $C_*^{\mathcal{U}}(X)$ を $C_*^{\mathcal{U}}(X)$ に写すものがある。特に、$\iota_*$ は、ホモロジー群の同型である)
  - Proof (証明は4段階からなる。 (i) 重心細分。単体 $\lambda$ の線形チェインに対し、重心細分 $S(\lambda)$ を、重心を $b_\lambda$ として、帰納的に $S(\lambda) = b_\lambda \cdot S(\partial \lambda)$（錐、cone）で定める)
  - Theorem 3.5-1 (切除定理：$Z \subset A \subset X$ で、$Z$ の閉包が $A$ の内部に含まれる（$\overline{Z} \subset \mathrm{int}\, A$）とする。このとき、包含写像 $(X \setminus Z, A \setminus Z) \to (X, A)$ は、すべての $n$ で同型を導く。 $H_n(X \setminus Z, A \setminus Z) \xrightarrow{\ \cong\ } H_n(X, A)$)
  - Proof ($B = X \setminus Z$ とおく。$\mathrm{int}\, B = X \setminus \overline{Z}$ と $\mathrm{int}\, A \supset \overline{Z}$ から、$\mathrm{int}\, A \cup \mathrm{int}\, B = X$ である)
  - Example 3.5-2 (局所ホモロジー：空間 $X$ の点 $x$ と、その開近傍 $U$ について、$Z = X \setminus U$、$A = X \setminus \{x\}$ とおくと、$Z$ は閉集合で、$x \in U$ から $\overline{Z} = Z \subset \mathrm{int}\, A = X \setminus \{x\}$（$X$ がハウスドルフのとき）である。切除定理により、次の同型を得る。 $H_n(U, U \setminus \{x\}) \cong H_n(X, X \setminus \{x\})$ これは、点 $x$ での局所ホモロジーが、$x$ の近傍だけで決まることを表し、多様体の向き付け（§7.1）の出発点になる)

- **2. 良い対と商空間**
  - Definition 3.5-2 (良い対：空でない閉部分空間 $A \subset X$ が、$X$ の開近傍 $V$ を持ち、$V$ が $A$ へ強変形レトラクトする（ホモトピー $F_t$ で、$F_0 = \mathrm{id}$、$F_1(V) \subset A$、$F_t|_A = \mathrm{id}$）とき、$(X, A)$ を良い対（good pair）という)
  - Example 3.5-3 (良い対の例：(1) $(D^n, S^{n-1})$ は良い対である。$V = \{ x : |x| > 1/2 \}$ は $S^{n-1}$ を変形レトラクトとする。 (2) 有限 CW 対 $(X, A)$ は、$A \ne \emptyset$ ならば、良い対である（胞体の中心を除いた変形で、$A$ の近傍が $A$ に縮む）。 (3) 開区間 $(0, 1)$ と、その1点 $A = \{1/2\}$ は、閉部分空間 $A$ が近傍 $(1/4, 3/4)$ の変形レトラクトなので、良い対である)
  - Theorem 3.5-2 (良い対と商空間：$(X, A)$ が良い対ならば、商写像 $q : (X, A) \to (X/A, A/A)$ は、すべての $n$ で同型を導く。 $H_n(X, A) \cong H_n(X/A, A/A) \cong \tilde{H}_n(X/A)$)
  - Proof ($V$ を、$A$ に強変形レトラクトする開近傍とし、商空間の対を、$\bar{X} = X/A$、$\bar{A} = A/A$（1点）、$\bar{V} = V/A$ と書く。次の2種類の写像は、どちらも同型である)
  - Example 3.5-4 (商空間への応用：$(D^n, S^{n-1})$ では、$D^n / S^{n-1} \cong S^n$ なので、$H_k(D^n, S^{n-1}) \cong \tilde{H}_k(S^n)$ である。一方、Example 3.4-2 (2) より、$H_k(D^n, S^{n-1}) \cong \tilde{H}_{k-1}(S^{n-1})$ なので、次の次元の下降を得る。 $\tilde{H}_k(S^n) \cong \tilde{H}_{k-1}(S^{n-1})$)

- **3. 球面のホモロジー群**
  - Theorem 3.5-3 (球面のホモロジー群：$n \ge 0$ について、次が成り立つ。 $\tilde{H}_k(S^n) \cong \begin{cases} \mathbb{Z} & (k = n) \\ 0 & (k \ne n) \end{cases}$)
  - Proof ($n = 0$ のとき、$S^0$ は2点なので、$H_0(S^0) = \mathbb{Z}^2$、$\tilde{H}_0(S^0) = \mathbb{Z}$ で、他の $\tilde{H}_k = 0$ である)
  - Corollary 3.5-1 (球面の位相的な性質：(1) $m \ne n$ ならば、$S^m$ と $S^n$ は、ホモトピー同値でない。特に、同相でない。 (2) 球面 $S^{n-1}$ は、閉球体 $D^n$ のレトラクトでない。 (3) 球面 $S^n$ は可縮でない)
  - Proof ((1) $m \ne n$ ならば、Theorem 3.5-3 より、$\tilde{H}_m(S^m) = \mathbb{Z}$ と $\tilde{H}_m(S^n) = 0$ が異なる。Theorem 3.2-2 より、ホモトピー同値ならば、ホモロジー群が同型になるので、矛盾する)
  - Remark (切除定理の役割と公理的ホモロジー：切除定理は、ホモトピー不変性、完全系列とともに、アイレンベルグ＝スティーンロッドの公理系の中心にある性質です。この3つの性質と、1点のホモロジー群を与えれば、CW 複体に対するホモロジー群が、一意に決まることが知られています)

---

## Chapter 4: マイヤー＝ビートリス列と応用
**テーマ:** マイヤー＝ビートリス列・単体ホモロジーとの一致・写像度・分離定理・オイラー標数

### §4.1 マイヤー＝ビートリス完全系列
**内容:** 空間の和によるホモロジー群の計算公式と証明

- **1. マイヤー＝ビートリス完全系列**
  - Theorem 4.1-1 (マイヤー＝ビートリス完全系列：$X$ の部分空間 $A, B$ が、$\mathrm{int}\, A \cup \mathrm{int}\, B = X$ を満たすとする。このとき、次の完全系列が存在する。 $\cdots \to H_n(A \cap B) \xrightarrow{\ \Phi\ } H_n(A) \oplus H_n(B) \xrightarrow{\ \Psi\ } H_n(X) \xrightarrow{\ \partial\ } H_{n-1}(A \cap B) \to \cdots$ ここで、$\Phi(x) = (i_* x, j_* x)$、$\Psi(y, z) = k_* y - l_* z$（$i, j, k, l$ は包含写像）である。$A \cap B \ne \emptyset$ のとき、すべての $H$ を $\tilde{H}$ に置き換えた系列も完全である)
  - Proof (チェイン複体の列 $0 \to C_*(A \cap B) \xrightarrow{\psi} C_*(A) \oplus C_*(B) \xrightarrow{\varphi} C_*(A) + C_*(B) \to 0$ を、$\psi(c) = (c, c)$、$\varphi(x, y) = x - y$ で定める)
  - Proposition 4.1-1 (マイヤー＝ビートリス完全系列の自然性：$X = \mathrm{int}\, A \cup \mathrm{int}\, B$、$X' = \mathrm{int}\, A' \cup \mathrm{int}\, B'$ とし、連続写像 $f : X \to X'$ が、$f(A) \subset A'$、$f(B) \subset B'$ を満たすとする。このとき、$f$ は、マイヤー＝ビートリス完全系列の間の可換図式を導く)
  - Proof ($f_\#$ は、短完全系列 $0 \to C(A \cap B) \to C(A) \oplus C(B) \to C(A) + C(B) \to 0$ の間の写像を与える（$f(A \cap B) \subset A' \cap B'$ による）。Proposition 3.3-1 より、結論を得る)
  - Example 4.1-1 (球面のホモロジー群のマイヤー＝ビートリス法による計算：$S^n$ の南極 $S$ と北極 $N$ を除いた開集合を、$A = S^n \setminus \{S\}$、$B = S^n \setminus \{N\}$ とする。$A, B$ は、立体射影で $\mathbb{R}^n$ と同相で、可縮である。$A \cap B$ は、赤道 $S^{n-1}$ に変形レトラクトする。被約版のマイヤー＝ビートリス完全系列で、$\tilde{H}_*(A) = \tilde{H}_*(B) = 0$ なので、連結準同型 $\partial : \tilde{H}_k(S^n) \to \tilde{H}_{k-1}(S^{n-1})$ は同型である。これは、Example 3.5-4 と同じ結論である)

- **2. 懸垂とホモロジー**
  - Definition 4.1-1 (懸垂：空間 $X$ に対し、積 $X \times [0, 1]$ の、$X \times \{0\}$ を1点 $N$ に、$X \times \{1\}$ を別の1点 $S$ につぶした商空間を、懸垂（suspension）といい、$\Sigma X$ または $SX$ と書く)
  - Example 4.1-2 (懸垂の例：$\Sigma S^{n-1} \cong S^n$（赤道 $S^{n-1}$ に、上半球と下半球の錐をつけたもの）、$\Sigma [0,1]$ は菱形（$D^2$ と同相）、$\Sigma (\text{2点}) \cong S^1$ である)
  - Proposition 4.1-2 (懸垂のホモロジー：$X \ne \emptyset$ のとき、すべての $n$ について、次の同型が成り立つ。 $\tilde{H}_n(\Sigma X) \cong \tilde{H}_{n-1}(X)$)
  - Proof ($A = \Sigma X \setminus \{S\}$、$B = \Sigma X \setminus \{N\}$ は開集合で、$A \cup B = \Sigma X$ である。$A$ は、$(x, t) \mapsto (x, (1-s)t)$ で、$N$ に変形レトラクトし、可縮である。$B$ も同様である)

- **3. 楔和のホモロジー**
  - Proposition 4.1-3 (楔和のホモロジー：$x_0 \in X$、$y_0 \in Y$ が、それぞれ、1点に強変形レトラクトする開近傍 $U \subset X$、$W \subset Y$ をもつとする。このとき、すべての $n$ で、次の同型が成り立つ。 $\tilde{H}_n(X \vee Y) \cong \tilde{H}_n(X) \oplus \tilde{H}_n(Y)$)
  - Proof ($X \vee Y$ の開集合 $A = X \vee W$、$B = U \vee Y$ をとる。$A \cup B = X \vee Y$ で、$A \cap B = U \vee W$ は、1点に変形レトラクトするので、可縮である)
  - Example 4.1-3 (楔和の例：$S^1 \vee S^1$ では、$\tilde{H}_1 = \mathbb{Z}^2$ で、他は0である。一般に、$m$ 個の $n$ 次元球面の楔和 $\bigvee_m S^n$ では、$\tilde{H}_n = \mathbb{Z}^m$ で、他は0である（Theorem 3.5-3 を使う）。$S^n \vee S^m$（$n \ne m$）では、$\tilde{H}_n = \tilde{H}_m = \mathbb{Z}$ である)
  - Remark (ファン・カンペンの定理との比較：マイヤー＝ビートリス完全系列は、基本群のファン・カンペンの定理（3-13 位相幾何学 の Theorem 4.2-1）の、ホモロジー版です。基本群では、$\pi_1(A) * \pi_1(B)$ の、融合積としての記述でしたが、ホモロジーでは、完全系列になります)

### §4.2 単体ホモロジーと特異ホモロジーの一致
**内容:** 単体複体における両者の同型

- **1. 単体の相対ホモロジー**
  - Lemma 4.2-1 (標準単体の相対ホモロジー：$m \ge 1$ について、次が成り立つ。 $H_k(\Delta^m, \partial \Delta^m) \cong \begin{cases} \mathbb{Z} & (k = m) \\ 0 & (k \ne m) \end{cases}$ さらに、$k = m$ のとき、$\iota_m$ は相対サイクルで、その類 $[\iota_m]$ は、この群の生成元である)
  - Proof ($\Delta^m$ は可縮なので、Theorem 3.4-1 と Proposition 3.2-2 から、連結準同型 $\partial : H_k(\Delta^m, \partial \Delta^m) \to \tilde{H}_{k-1}(\partial \Delta^m)$ は同型である)
  - Theorem 4.2-1 (単体ホモロジーと特異ホモロジーの一致：有限な単体的複体 $K$ に対し、すべての $n$ で、次は同型である。 $\varphi_* : H_n(K) \to H_n(|K|)$)
  - Proof ($K$ の単体の個数に関する帰納法で示す。$K = \emptyset$ は明らか。$K \ne \emptyset$ とし、次元が最大の単体 $\sigma$ を1つ選ぶ)
  - Example 4.2-1 (定理の確認：(1) 三角形の周 $K = \{[0], [1], [2], [0,1], [1,2], [0,2]\}$ では、$H_1(K) = \mathbb{Z}$ は、サイクル $z = [0,1] + [1,2] - [0,2]$ で生成される。$\varphi(z)$ は、3つの辺を順にたどる円周の1周を表す特異チェインで、$H_1(S^1) \cong \mathbb{Z}$ の生成元である。 (2) 9頂点のトーラス $K_T$ では、$H_1(K_T) \cong \mathbb{Z}^2$（Proposition 2.4-4）なので、トーラス $T^2$ の特異ホモロジー群は、$H_0 = \mathbb{Z}$、$H_1 = \mathbb{Z}^2$、$H_2 = \mathbb{Z}$ である。 (3) 6頂点の実射影平面 $K_P$ では、$H_1(K_P) = \mathbb{Z}/2$（Proposition 2.4-5）なので、$H_1(\mathbb{R}P^2) \cong \mathbb{Z}/2$ である)

- **2. 三角形分割によらないホモロジー群**
  - Corollary 4.2-1 (三角形分割の不変性：$K, L$ が有限な単体的複体で、$|K|$ と $|L|$ がホモトピー同値（特に、同相）ならば、すべての $n$ で、次が成り立つ。 $H_n(K) \cong H_n(L)$ 特に、ベッチ数と捩れ部分群は、$K$ と $L$ で一致する)
  - Proof (Theorem 4.2-1 より、$H_n(K) \cong H_n(|K|)$、$H_n(L) \cong H_n(|L|)$ で、Theorem 3.2-2（ホモトピー同値）より、$H_n(|K|) \cong H_n(|L|)$ である)
  - Example 4.2-2 (異なる三角形分割：$S^2$ の三角形分割として、四面体の境界（頂点4、辺6、面4）と、八面体の境界（頂点6、辺12、面8）がある。どちらも $H_0 = \mathbb{Z}$、$H_1 = 0$、$H_2 = \mathbb{Z}$ で、$4 - 6 + 4 = 6 - 12 + 8 = 2$ である。一方で、トーラスの9頂点の三角形分割 $K_T$ は、$9 - 27 + 18 = 0$ で、球面とは、ホモロジー群が異なる)
  - Remark (単体ホモロジーの位置づけ：特異ホモロジーは、定義が一般的で、ホモトピー不変性や切除定理が使える反面、チェイン群が巨大で、直接の計算には向きません。単体ホモロジーは、有限生成のチェイン群で、計算機で計算できる反面、三角形分割の選び方に依存して見えます)

### §4.3 球面の写像度
**内容:** 球面の間の写像の次数の定義と性質、対蹠写像、毛玉の定理、ブラウワーの不動点定理の高次元版

- **1. 写像度の定義と性質**
  - Definition 4.3-1 (写像度：連続写像 $f : S^n \to S^n$ に対し、$f_* : H_n(S^n) \to H_n(S^n)$ は、整数 $d$ の倍写像 $f_*(x) = d x$ である。この $d$ を、$f$ の写像度（degree, 次数）といい、$\deg f$ と書く)
  - Example 4.3-1 (写像度の例：恒等写像では $\deg \mathrm{id} = 1$、定値写像では $\deg c = 0$ である（$c$ は、1点を経由して、$H_n(\mathrm{pt}) = 0$ を通る）。生成元の選び方を変えると、$x \mapsto -x$ となるが、倍写像の係数 $d$ は変わらないので、$\deg f$ は、生成元の選び方によらない)
  - Proposition 4.3-1 (写像度の基本性質：連続写像 $f, g : S^n \to S^n$ について、次が成り立つ。 (1) $\deg(g \circ f) = \deg g \cdot \deg f$ (2) $f \simeq g$ ならば、$\deg f = \deg g$ (3) $f$ がホモトピー同値ならば、$\deg f = \pm 1$)
  - Proof ((1) $(g \circ f)_* = g_* \circ f_*$ による（Proposition 3.1-2）。(2) Theorem 3.2-1 による。(3) $h$ を逆写像とすると、$h \circ f \simeq \mathrm{id}$ で、(1)(2) から $\deg h \cdot \deg f = 1$ である)
  - Definition 4.3-2 (懸垂写像：連続写像 $f : X \to Y$ に対し、$\Sigma f : \Sigma X \to \Sigma Y$ を、$[x, t] \mapsto [f(x), t]$ で定め、懸垂写像（suspension of a map）という)
  - Example 4.3-2 (懸垂写像の例：$S^n = \Sigma S^{n-1}$ は、$x \in S^{n-1}$ と $h \in [-1, 1]$ に対し、点 $(\sqrt{1 - h^2}\, x,\ h)$ を対応させる同一視による。このとき、$f : S^{n-1} \to S^{n-1}$ の懸垂 $\Sigma f$ は、$(x, h) \mapsto (\sqrt{1-h^2}\, f(x),\ h)$ で与えられる)
  - Proposition 4.3-2 (懸垂と写像度：$n \ge 1$ で、$f : S^{n-1} \to S^{n-1}$ のとき、次が成り立つ。ただし、$S^0$ の写像 $f$ については、$\deg f$ を、$\tilde{H}_0(S^0) \cong \mathbb{Z}$ への作用の倍率と定める。 $\deg \Sigma f = \deg f$)
  - Proof ($A = S^n \setminus \{S\}$、$B = S^n \setminus \{N\}$ とすると、$\Sigma f$ は $A, B$ をそれぞれ $A, B$ に写す)
  - Proposition 4.3-3 (反射と円周の冪写像の写像度：(1) 反射 $r : S^n \to S^n$ の写像度は $-1$ である。 (2) $k \in \mathbb{Z}$ について、$p_k : S^1 \to S^1$、$z \mapsto z^k$ の写像度は $k$ である)
  - Proof ((1) $n = 0$ では、$r$ は $S^0 = \{p, q\}$ の2点を入れ替え、$\tilde{H}_0(S^0)$ の生成元 $[p] - [q]$ を、その符号を変えたものにうつす)
  - Example 4.3-3 (任意の写像度をもつ写像：Proposition 4.3-2、4.3-3 (2) より、$p_k$ を繰り返し懸垂した $\Sigma^{n-1} p_k : S^n \to S^n$ の写像度は $k$ である。したがって、任意の $n \ge 1$、任意の整数 $k$ に対し、写像度が $k$ の写像 $S^n \to S^n$ がある)

- **2. 対蹠写像と不動点**
  - Proposition 4.3-4 (対蹠写像の写像度：対蹠写像 $a : S^n \to S^n$、$a(x) = -x$ の写像度は、次のとおりである。 $\deg a = (-1)^{n+1}$)
  - Proof ($a$ は、各座標を反転する $n+1$ 個の反射 $r_1, \ldots, r_{n+1}$ の合成である。座標を入れ替える直交変換で共役にすれば、各 $r_i$ は $r$ と同じ写像度をもつ)
  - Proposition 4.3-5 (不動点と対蹠点：連続写像 $f : S^n \to S^n$ について、次が成り立つ。 (1) すべての $x$ で $f(x) \ne x$ ならば、$f \simeq a$ で、$\deg f = (-1)^{n+1}$ である。 (2) すべての $x$ で $f(x) \ne -x$ ならば、$f \simeq \mathrm{id}$ で、$\deg f = 1$ である。特に、$\deg f \ne (-1)^{n+1}$ ならば、$f$ は不動点をもち、$\deg f \ne 1$ ならば、$f(x) = -x$ となる点がある)
  - Proof ((1) $H(x, t) = \dfrac{(1-t) f(x) - t x}{\| (1-t) f(x) - t x \|}$ とおく。分母が0になるとすると、$(1-t) f(x) = t x$ で、両辺の長さから $t = 1/2$、よって $f(x) = x$ となり、矛盾する)
  - Theorem 4.3-1 (毛玉の定理：$S^n$ 上の連続な接ベクトル場で、どこでも0にならないものが存在するための必要十分条件は、$n$ が奇数であることである)
  - Proof (接ベクトル場とは、連続写像 $v : S^n \to \mathbb{R}^{n+1}$ で、$x \cdot v(x) = 0$ を満たすものである)
  - Theorem 4.3-2 (ブラウワーの不動点定理：連続写像 $f : D^n \to D^n$ は、不動点をもつ)
  - Proof (不動点がないと仮定する。各 $x$ に対し、$f(x)$ から $x$ へ向かう半直線が、$S^{n-1}$ と交わる点を $r(x)$ とすると、$r : D^n \to S^{n-1}$ は連続で、$x \in S^{n-1}$ では $r(x) = x$ である)
  - Example 4.3-4 (定理の応用：(1) $S^2$ の連続写像で、写像度 $k \ne -1$ のものは、不動点をもつ。回転 $R_\theta$ は、写像度1で、軸の2点が不動点である。 (2) 偶数次元の球面 $S^{2m}$ の連続な自己写像 $f$ で、$\deg f = 2$ のものは、$(-1)^{2m+1} = -1$ と $1$ のどちらとも異なるので、不動点も、$f(x) = -x$ となる点も、あわせもつ。例えば、$\Sigma^{2m-1} p_2$ がそうである)
  - Remark (写像度の一般化：写像度は、球面だけでなく、向き付けられた閉多様体の間の写像に対しても、定義されます（第7章の基本類を使います）。また、ブラウワーの不動点定理は、レフシェッツの不動点定理（5.6 節）に拡張されます)

### §4.4 ジョルダン＝ブラウワーの分離定理と領域不変性
**内容:** 球面に埋め込まれた球面の補集合のホモロジー、次元の不変性

- **1. 埋め込まれた球体と球面の補集合**
  - Definition 4.4-1 (埋め込み：連続写像 $h : X \to Y$ が、単射で、$X$ から像 $h(X)$ への同相写像を与えるとき、$h$ を埋め込み（embedding）という)
  - Example 4.4-1 (埋め込みの例：包含写像 $S^k \hookrightarrow S^n$（$k < n$）は埋め込みである。コンパクト空間から、ハウスドルフ空間への単射な連続写像は、閉写像なので、常に埋め込みである。例えば、閉区間 $[0, 1]$ から $\mathbb{R}^2$ への単射な連続写像は、埋め込みで、像は弧になる)
  - Lemma 4.4-1 (埋め込まれた立方体の補集合：$h : I^k \to S^n$（$0 \le k \le n$）が埋め込みならば、すべての $i$ で、次が成り立つ。 $\tilde{H}_i(S^n \setminus h(I^k)) = 0$)
  - Proof ($h(I^k)$ は $S^n$ の可縮な閉集合なので、Corollary 3.5-1 (3) より、補集合は空でない。$k$ に関する帰納法で示す。$k = 0$ のとき、$S^n$ から1点を除いた空間は、$\mathbb{R}^n$ と同相で、可縮である。 $k \ge 1$ とし、$k - 1$ まで成り立つとする)
  - Proposition 4.4-1 (埋め込まれた球面の補集合：$h : S^k \to S^n$（$0 \le k < n$）が埋め込みならば、次が成り立つ。 $\tilde{H}_i(S^n \setminus h(S^k)) \cong \begin{cases} \mathbb{Z} & (i = n - k - 1) \\ 0 & (i \ne n - k - 1) \end{cases}$)
  - Proof ($k$ に関する帰納法で示す。$k = 0$ のとき、$S^n$ から2点を除いた空間は、$S^{n-1} \times \mathbb{R}$ と同相で、$S^{n-1}$ にホモトピー同値である。Theorem 3.5-3 から、主張を得る)
  - Example 4.4-2 (補集合の計算例：(1) $S^1 \hookrightarrow S^2$（円周）の補集合は、$\tilde{H}_0 = \mathbb{Z}$ で、他は0なので、2つの弧状連結成分をもつ。 (2) $S^1 \hookrightarrow S^3$（結び目、絡み目のない円周）の補集合は、$\tilde{H}_1 = \mathbb{Z}$ で、他は0である。結び目の種類によらず、同じ結果になる。 (3) $k \le n - 2$ のとき、$\tilde{H}_0(S^n \setminus h(S^k)) = 0$ なので、補集合は弧状連結である)

- **2. 分離定理と領域不変性**
  - Theorem 4.4-1 (ジョルダン＝ブラウワーの分離定理：$h : S^{n-1} \to S^n$ が埋め込みならば、補集合 $S^n \setminus h(S^{n-1})$ は、ちょうど2つの弧状連結成分をもつ。それぞれは開集合である)
  - Proof (Proposition 4.4-1（$k = n - 1$）より、$\tilde{H}_0(S^n \setminus h(S^{n-1})) \cong \mathbb{Z}$ で、これは、弧状連結成分が2個であることと同値である（Proposition 3.1-3）)
  - Example 4.4-3 (ジョルダンの曲線定理：$n = 2$ の場合は、ジョルダンの曲線定理である。平面 $\mathbb{R}^2$ 内の単純閉曲線 $C$ の補集合は、有界な成分（内部）と、非有界な成分（外部）の2つの弧状連結成分をもつ。ただし、どの成分が内部になるかは、この定理からは決まらない)
  - Theorem 4.4-2 (領域不変性：$U$ が $\mathbb{R}^n$ の開集合で、$h : U \to \mathbb{R}^n$ が単射な連続写像ならば、$h(U)$ は $\mathbb{R}^n$ の開集合で、$h : U \to h(U)$ は同相写像である)
  - Proof ($\mathbb{R}^n \subset S^n$ とみなす。$x \in U$ を1つとり、$x$ を中心とする閉球体 $D \subset U$ をとる。$S = \partial D \cong S^{n-1}$ である)
  - Corollary 4.4-1 (次元の不変性：$U \subset \mathbb{R}^m$ と $V \subset \mathbb{R}^n$ が、空でない開集合で、同相ならば、$m = n$ である。特に、$\mathbb{R}^m \cong \mathbb{R}^n$ ならば、$m = n$ である)
  - Proof ($m < n$ と仮定する。同相写像 $g : V \to U$ と、包含 $\mathbb{R}^m \to \mathbb{R}^m \times \{0\} \subset \mathbb{R}^n$ を合成して、単射な連続写像 $V \to \mathbb{R}^n$ を得る)
  - Example 4.4-4 (定理の応用：(1) $\mathbb{R}^2 \not\cong \mathbb{R}^3$、一般に $\mathbb{R}^m \not\cong \mathbb{R}^n$（$m \ne n$）である。 (2) $n$ 次元の位相多様体の次元は、位相的に決まる。$n$ 次元位相多様体と $m$ 次元位相多様体は、$n \ne m$ ならば、同相でない（局所座標近傍の同相写像を通して、Corollary 4.4-1 を適用する）)
  - Remark (分離定理の精密化：実際には、ジョルダン＝ブラウワーの分離定理の2つの成分は、どちらも、埋め込まれた球面を境界にもつことも示せます)

### §4.5 オイラー標数
**内容:** ホモロジー群のランクの交代和による定義、単体的オイラー標数との一致

- **1. ホモロジーによるオイラー標数**
  - Definition 4.5-1 (ホモロジーによるオイラー標数：すべての $H_n(X)$ が有限生成アーベル群で、$n$ が十分大きいとき $H_n(X) = 0$ となる空間 $X$ に対し、ベッチ数 $b_n = \mathrm{rank}\, H_n(X)$ の交代和を、ホモロジーによるオイラー標数といい、$\chi_H(X)$ と書く。 $\chi_H(X) = \sum_{n \ge 0} (-1)^n b_n$)
  - Example 4.5-1 (ホモロジーによるオイラー標数の例：(1) 可縮な空間では、$b_0 = 1$ で他は0なので、$\chi_H = 1$ である。 (2) 球面 $S^n$ では、$b_0 = b_n = 1$（$n \ge 1$）なので、$\chi_H(S^n) = 1 + (-1)^n$ である。 (3) トーラス $T^2$ では、$b_0, b_1, b_2 = 1, 2, 1$ なので、$\chi_H(T^2) = 0$ である。実射影平面では、$b_0 = 1$、$b_1 = b_2 = 0$ なので、$\chi_H(\mathbb{R}P^2) = 1$ である（Example 4.2-1）)
  - Proposition 4.5-1 (ホモトピー不変性：$X \simeq Y$ で、一方に $\chi_H$ が定義されるならば、他方にも定義され、$\chi_H(X) = \chi_H(Y)$ である)
  - Proof (Theorem 3.2-2 により、$H_n(X) \cong H_n(Y)$ である)
  - Lemma 4.5-1 (オイラー＝ポアンカレの公式：$C_*$ が、有限生成自由アーベル群からなるチェイン複体で、$n$ が大きいところと $n < 0$ では $C_n = 0$ とする。このとき、次が成り立つ。 $\sum_{n} (-1)^n\, \mathrm{rank}\, C_n = \sum_{n} (-1)^n\, \mathrm{rank}\, H_n(C_*)$)
  - Proof (完全系列 $0 \to Z_n \to C_n \to B_{n-1} \to 0$ と $0 \to B_n \to Z_n \to H_n \to 0$ に、階数の加法性を使うと、次を得る)
  - Theorem 4.5-1 (単体的オイラー標数との一致：有限な単体的複体 $K$ の $n$ 次元単体の個数を $s_n$ とすると、次が成り立つ。 $\chi_H(|K|) = \sum_{n \ge 0} (-1)^n s_n$)
  - Proof ($C_n(K)$ は、$s_n$ 個の単体を基底とする自由アーベル群で、階数は $s_n$ である。Lemma 4.5-1 より、$\sum (-1)^n s_n = \sum (-1)^n b_n(K)$ で、Theorem 4.2-1 より、$b_n(K) = \mathrm{rank}\, H_n(|K|)$ である)
  - Example 4.5-2 (単体の個数の交代和：(1) 9頂点のトーラス $K_T$ は、頂点9、辺27、三角形18なので、$9 - 27 + 18 = 0$ で、$1 - 2 + 1 = 0$ と一致する。 (2) 6頂点の実射影平面 $K_P$ は、頂点6、辺15、三角形10なので、$6 - 15 + 10 = 1$ で、$b_0 - b_1 + b_2 = 1 - 0 + 0 = 1$ と一致する（$H_1 = \mathbb{Z}/2$ は階数に寄与しない）)

- **2. オイラー標数の加法性**
  - Lemma 4.5-2 (完全系列の階数の交代和：有限生成アーベル群の有限な完全系列 $0 \to V_m \to V_{m-1} \to \cdots \to V_0 \to 0$ に対し、次が成り立つ。 $\sum_{i=0}^{m} (-1)^i\, \mathrm{rank}\, V_i = 0$)
  - Proof (写像 $V_i \to V_{i-1}$ の像を $W_i$ とおく（$W_{m+1} = 0$、$W_0 = 0$）)
  - Proposition 4.5-2 (対とマイヤー＝ビートリス列のオイラー標数：(1) $A \subset X$ で、$H_*(A)$、$H_*(X)$ がともに有限生成で、有限個を除いて0とする。このとき、$H_*(X, A)$ も同様で、次が成り立つ。 $\chi_H(X) = \chi_H(A) + \chi_H(X, A)$ (2) $X = \mathrm{int}\, A \cup \mathrm{int}\, B$ で、$A, B, A \cap B$ の $H_*$ が有限生成で、有限個を除いて0ならば、$X$ も同様で、次が成り立つ。 $\chi_H(X) = \chi_H(A) + \chi_H(B) - \chi_H(A \cap B)$)
  - Proof ((1) 長完全系列（Theorem 3.4-1）で、$H_n(X, A)$ は、$H_n(X)$ の商群と $H_{n-1}(A)$ の部分群の拡大なので、有限生成で、有限個を除いて0である)
  - Example 4.5-3 (加法性の応用：(1) 球面 $S^n$ を、2つの可縮な開集合 $A, B$（$A \cap B \simeq S^{n-1}$）の和とみなすと、$\chi_H(S^n) = 1 + 1 - \chi_H(S^{n-1}) = 2 - \chi_H(S^{n-1})$ で、$\chi_H(S^0) = 2$ から、$\chi_H(S^n) = 1 + (-1)^n$ を得る。 (2) 楔和では、Proposition 4.1-3 より、$\chi_H(X \vee Y) = \chi_H(X) + \chi_H(Y) - 1$ である。これは、Proposition 1.4-2 (2) と同じ形である。 (3) 懸垂では、Proposition 4.1-2 より、被約ベッチ数の次数が1つずれるので、$\chi_H(\Sigma X) = 2 - \chi_H(X)$ である)
  - Remark (オイラー標数の位置づけ：オイラー標数は、ベッチ数の情報を、1つの整数にまとめた不変量です)

---

## Chapter 5: 胞体ホモロジー
**テーマ:** CW複体のホモロジーを、胞体の組合せ的なデータから計算する

### §5.1 胞体チェイン複体の定義
**内容:** 胞体を基底とするチェイン群、境界写像の定義

- **1. 骨格のホモロジー**
  - Lemma 5.1-1 (骨格のホモロジー群：$X$ を有限 CW 複体とする。次が成り立つ。 (1) $H_k(X^n, X^{n-1}) \cong \mathbb{Z}^{c_n}$（$k = n$）、$H_k(X^n, X^{n-1}) = 0$（$k \ne n$） (2) $k > n$ ならば、$H_k(X^n) = 0$ (3) $n > k$ ならば、包含写像が導く準同型 $H_k(X^n) \to H_k(X)$ は同型)
  - Proof ((1) $n = 0$ のとき、$X^0$ は $c_0$ 個の点からなる離散空間で、Proposition 3.1-3 から明らか)

- **2. 胞体チェイン群と境界写像**
  - Definition 5.1-1 (胞体チェイン群：有限 CW 複体 $X$ に対し、$n \ge 0$ について、次のアーベル群を、胞体チェイン群（cellular chain group）といい、$C_n^{CW}(X)$ と書く。 $C_n^{CW}(X) = H_n(X^n, X^{n-1})$)
  - Example 5.1-1 (胞体チェイン群の例：(1) 球面 $S^n$ の、各次元に2個ずつの胞体分割（Proposition 1.2-1）では、$C_k^{CW} \cong \mathbb{Z}^2$（$0 \le k \le n$）である。 (2) 複素射影空間 $\mathbb{C}P^n$ では、$C_{2k}^{CW} \cong \mathbb{Z}$（$0 \le k \le n$）で、奇数次は0である（Proposition 1.2-3）。 (3) トーラスでは、$C_0^{CW} = \mathbb{Z}$、$C_1^{CW} = \mathbb{Z}^2$、$C_2^{CW} = \mathbb{Z}$ である（Example 1.2-4）)
  - Proposition 5.1-1 (胞体チェイン群の基底：$n$ 次元胞体 $e^n_\alpha$ の特性写像を $\Phi_\alpha : (D^n, S^{n-1}) \to (X^n, X^{n-1})$ とする。このとき、次の元は、$C_n^{CW}(X)$ の基底をなす。 $g_\alpha = (\Phi_\alpha)_* [\iota_n] \qquad (\alpha \in A_n)$)
  - Proof ($\displaystyle \Phi = \bigsqcup \Phi_\alpha : \bigsqcup_\alpha (D^n_\alpha, S^{n-1}_\alpha) \to (X^n, X^{n-1})$ は、商空間の間の同相写像を導く)
  - Definition 5.1-2 (胞体境界写像：$n \ge 1$ について、次の合成準同型を、胞体境界写像（cellular boundary map）といい、$d_n : C_n^{CW}(X) \to C_{n-1}^{CW}(X)$ と書く。 $d_n : H_n(X^n, X^{n-1}) \xrightarrow{\ \partial_n\ } H_{n-1}(X^{n-1}) \xrightarrow{\ j_{n-1}\ } H_{n-1}(X^{n-1}, X^{n-2})$ ここで、$\partial_n$ は、対 $(X^n, X^{n-1})$ の連結準同型、$j_{n-1}$ は、対 $(X^{n-1}, X^{n-2})$ の包含写像が導く準同型である。$d_0 = 0$ とおく)
  - Example 5.1-2 (胞体境界写像の例：(1) $\mathbb{C}P^n$ では、奇数次の胞体チェイン群が0なので、すべての $d_n = 0$ である。 (2) 1次元胞体 $e^1$ の特性写像 $\Phi : [-1, 1] \to X^1$ について、$\partial [\iota_1] = [1] - [-1]$ なので、$d_1(g) = [\Phi(1)] - [\Phi(-1)]$ である（両端点の類）。円周の1つの胞体（頂点1個、辺1個）では、$d_1 = 0$ である)
  - Proposition 5.1-2 (胞体チェイン複体：すべての $n$ で、$d_{n-1} \circ d_n = 0$ である。したがって、$(C_*^{CW}(X), d)$ はチェイン複体である)
  - Proof ($d_{n-1} \circ d_n = j_{n-2} \circ (\partial_{n-1} \circ j_{n-1}) \circ \partial_n$ で、$\partial_{n-1} \circ j_{n-1}$ は、対 $(X^{n-1}, X^{n-2})$ の長完全系列（Theorem 3.4-1）の、隣り合う2つの写像の合成なので、0である)
  - Proposition 5.1-3 (胞体写像が導く鎖写像：連続写像 $f : X \to Y$ が、すべての $n$ で $f(X^n) \subset Y^n$ を満たす（胞体写像（cellular map）という）とする。対の写像 $f : (X^n, X^{n-1}) \to (Y^n, Y^{n-1})$ が導く準同型 $f_\# : C_n^{CW}(X) \to C_n^{CW}(Y)$ は、鎖写像である)
  - Proof (連結準同型と包含写像が導く準同型は、対の写像に関して自然である（Proposition 3.4-1）。したがって、$d_n^Y \circ f_\# = f_\# \circ d_n^X$ が成り立つ)
  - Remark (胞体チェイン複体の見方：胞体チェイン複体は、胞体の個数だけの生成元をもつので、単体チェイン複体より、はるかに小さなチェイン複体です。一方、境界写像 $d_n$ は、連結準同型を通して定義されているので、このままでは、具体的な計算に使えません)

### §5.2 付着写像の次数による境界写像の計算
**内容:** 球面の写像度を用いた境界写像の計算公式

- **1. 胞体境界公式**
  - Definition 5.2-1 (付着次数：$Q_\beta = X^{n-1} / (X^{n-1} \setminus \Phi_\beta(\mathrm{int}\, D^{n-1}))$ とおく。$\Phi_\beta$ が導く同相写像 $\bar{\Phi}_\beta : D^{n-1}/S^{n-2} \to Q_\beta$ と、$[\iota_{n-1}]$ の像を、$\partial [\iota_n]$ にうつすような同相写像 $D^{n-1}/S^{n-2} \cong S^{n-1}$ によって、$Q_\beta \cong S^{n-1}$ と同一視する。商写像を $q_\beta : X^{n-1} \to Q_\beta$ として、次の合成写像 $S^{n-1} \to S^{n-1}$ の写像度を、付着次数（attaching degree）といい、$d_{\alpha\beta}$ と書く。 $S^{n-1} \xrightarrow{\ \varphi_\alpha\ } X^{n-1} \xrightarrow{\ q_\beta\ } Q_\beta \cong S^{n-1}$)
  - Example 5.2-1 (付着次数の例：$n$ 次元胞体 $e^n$ を、$X^{n-1} = S^{n-1}$（0次元胞体1個と、$(n-1)$ 次元胞体1個）に、次数 $m$ の写像 $\varphi : S^{n-1} \to S^{n-1}$ で接着すると、$Q = S^{n-1}/\mathrm{pt} = S^{n-1}$ で、$d = \deg \varphi = m$ である。例えば、$n = 2$ で $\varphi(z) = z^m$ とした空間は、$m = 2$ のとき実射影平面である)
  - Theorem 5.2-1 (胞体境界公式：$n \ge 2$ のとき、$C_n^{CW}(X)$ の基底 $g_\alpha$ について、次が成り立つ。 $d_n(g_\alpha) = \sum_{\beta} d_{\alpha\beta}\, g_\beta$ ここで、和は $(n-1)$ 次元胞体 $e^{n-1}_\beta$ の全体にわたる。$n = 1$ のときは、$d_1(g_\alpha) = [\Phi_\alpha(1)] - [\Phi_\alpha(-1)]$ である)
  - Proof ($n = 1$ は、Example 5.1-2 (2) で示した。$n \ge 2$ とする。$g_\alpha = (\Phi_\alpha)_*[\iota_n]$ と、連結準同型の自然性（Proposition 3.4-1）から、次を得る)
  - Example 5.2-2 (モーア空間の胞体境界：Example 5.2-1 の複体（$n = 2$、$\varphi(z) = z^m$）は、胞体 $e^0, e^1, e^2$ をもち、$d_1 = 0$、$d_2 = m$ である。胞体チェイン複体は、$0 \to \mathbb{Z} \xrightarrow{m} \mathbb{Z} \xrightarrow{0} \mathbb{Z} \to 0$ となる)

- **2. 具体的な付着次数の計算**
  - Proposition 5.2-1 (語による付着次数：$X^1$ が、頂点1個と、辺 $a_1, \ldots, a_m$ からなる、円周の楔和で、2次元胞体 $e^2$ が、語 $w = a_{i_1}^{\varepsilon_1} \cdots a_{i_r}^{\varepsilon_r}$（$\varepsilon_j = \pm 1$）に沿って接着されているとする。このとき、$a_k$ に対する付着次数 $d_{e^2, a_k}$ は、$w$ の中の $a_k$ の指数和 $\displaystyle \sum_{i_j = k} \varepsilon_j$ である)
  - Proof (接着写像 $\varphi : S^1 \to X^1$ は、ループ $a_{i_1}^{\varepsilon_1} \cdots a_{i_r}^{\varepsilon_r}$ である)
  - Example 5.2-3 (曲面の胞体境界：(1) トーラス：語 $w = a b a^{-1} b^{-1}$ で、$a, b$ の指数和はともに0なので、$d_2 = 0$ である。$d_1 = 0$ で、胞体チェイン複体のすべての境界写像が0になる。 (2) 種数 $g$ の向き付け可能な閉曲面 $\Sigma_g$：語は、各 $a_i, b_i$ を、指数 $+1$ と $-1$ で、1回ずつ含む。よって、$d_2 = 0$ である。 (3) 向き付け不可能な閉曲面 $N_k$：語 $a_1 a_1 a_2 a_2 \cdots a_k a_k$ は、各 $a_i$ を指数 $+1$ で2回含む。よって、$\displaystyle d_2(g) = 2 \sum_i g_{a_i}$ である)
  - Proposition 5.2-2 (球面の胞体境界の係数：対蹠写像を $a(x) = -x$ とする。このとき、$k \ge 2$ で、次が成り立つ。 (1) $d_k g^k_+ = \alpha_k\, g^{k-1}_+ + \beta_k\, g^{k-1}_-$、$\alpha_k, \beta_k \in \{1, -1\}$ (2) $a_\# g^k_+ = (-1)^k g^k_-$、$a_\# g^k_- = (-1)^k g^k_+$ (3) $d_k g^k_- = -(\alpha_k\, g^{k-1}_- + \beta_k\, g^{k-1}_+)$ $k = 1$ では、$d_1 g^1_+ = g^0_+ - g^0_-$、$d_1 g^1_- = g^0_+ - g^0_-$ である)
  - Proof ((1) $\Phi_+$ の接着写像は、包含 $S^{k-1} \to S^{k-1}$（恒等写像）である。$Q_\pm$ への商写像は、$S^{k-1}$ の、開半球 $\Phi_\pm(\mathrm{int}\, D^{k-1})$ の補集合（閉半球 $C$）を1点につぶす写像である)
  - Remark (符号の取り扱い：胞体境界公式の係数は、特性写像による基底の向きの取り方に依存します。基底を取り替えると、係数の符号が変わりますが、胞体チェイン複体として同型で、ホモロジー群は変わりません)

### §5.3 胞体ホモロジーと特異ホモロジーの同型
**内容:** 同型定理の主張と証明の方針

- **1. 胞体ホモロジーの同型定理**
  - Theorem 5.3-1 (胞体ホモロジーと特異ホモロジーの同型：有限 CW 複体 $X$ について、すべての $n$ で、次の同型が成り立つ。 $H_n^{CW}(X) \cong H_n(X)$ この同型は、胞体写像 $f : X \to Y$ に関して自然である。すなわち、$f_*$ と、鎖写像 $f_\#$ が導く準同型が、対応する)
  - Proof (Lemma 5.1-1 の記号を使う。$j_n : H_n(X^n) \to H_n(X^n, X^{n-1})$ と、$\partial_{n+1} : H_{n+1}(X^{n+1}, X^n) \to H_n(X^n)$ について、次の3つを確認する。 (i) $j_n$ は単射である)
  - Example 5.3-1 (同型定理の確認：(1) 球面 $S^n$ の、胞体2個（0次元と $n$ 次元）の分割では、$C_0^{CW} = C_n^{CW} = \mathbb{Z}$ で、境界写像はすべて0（$n = 1$ のときは、Example 5.1-2 (2) より $d_1 = 0$、$n \ge 2$ のときは、隣り合う胞体がない）である。よって、$H_0 = H_n = \mathbb{Z}$ で、他は0であり、Theorem 3.5-3 と一致する。 (2) 複素射影空間 $\mathbb{C}P^n$ は、奇数次の胞体がなく、$d = 0$ なので、$H_{2k}(\mathbb{C}P^n) = \mathbb{Z}$（$0 \le k \le n$）、$H_{odd} = 0$ である)
  - Corollary 5.3-1 (オイラー標数の位相不変性：有限 CW 複体 $X$ について、胞体の個数の交代和は、ホモロジー群のベッチ数の交代和に等しい。 $\chi(X) = \sum_{n} (-1)^n c_n = \sum_{n} (-1)^n b_n(X) = \chi_H(X)$ 特に、$\chi(X)$ は、胞体分割のとり方によらず、$X$ のホモトピー不変量である)
  - Proof ($C_n^{CW}(X)$ は、階数 $c_n$ の自由アーベル群で、$n$ が大きいところでは0である。Lemma 4.5-1 と Theorem 5.3-1 から、$\sum (-1)^n c_n = \sum (-1)^n \mathrm{rank}\, H_n^{CW}(X) = \sum (-1)^n b_n(X)$ である)
  - Example 5.3-2 (曲面の区別：閉曲面 $\Sigma_g$（$g \ge 0$）と $N_k$（$k \ge 1$）のオイラー標数は、それぞれ $2 - 2g$、$2 - k$（Proposition 1.4-3）である。Corollary 5.3-1 より、これらは位相不変量なので、$g \ne g'$ ならば $\Sigma_g \not\simeq \Sigma_{g'}$、$k \ne k'$ ならば $N_k \not\simeq N_{k'}$ である)

- **2. 胞体ホモロジーから従う性質**
  - Proposition 5.3-1 (胞体の個数による評価：$X$ を、$N$ 次元の有限 CW 複体とする。次が成り立つ。 (1) $H_n(X)$ は有限生成で、$n > N$ ならば $H_n(X) = 0$ である。 (2) $H_n(X)$ の生成元の個数と、ベッチ数 $b_n$ は、$c_n$ 以下である。 (3) $H_N(X)$ は、自由アーベル群である。 (4) $c_n = 0$ となる $n$ では、$H_n(X) = 0$ である)
  - Proof ((1)(2) $H_n(X)$ は、$C_n^{CW}$ の部分群の商群で、$C_n^{CW}$ は階数 $c_n$ の自由アーベル群である。部分群は有限生成（階数は $c_n$ 以下）で、その商群の生成元の個数も $c_n$ 以下である。(3) $H_N = \ker d_N$ は、自由アーベル群の部分群なので、自由である)
  - Example 5.3-3 (評価の応用：(1) $n$ 次元の有限 CW 複体では、$H_n$ は自由で、捩れをもたない。実射影平面 $\mathbb{R}P^2$ では、$H_2 = 0$、$H_1 = \mathbb{Z}/2$ で、捩れは1次に現れる。 (2) 円周の楔和 $\bigvee_m S^1$ は、胞体が1個の頂点と $m$ 本の辺で、$H_1 = \mathbb{Z}^m$ である。$H_n = 0$（$n \ge 2$）であることが、すぐにわかる)
  - Remark (同型定理の証明の方針：Theorem 5.3-1 の証明の核心は、$H_n(X^n)$ が、$C_n^{CW}$ の部分群 $\ker d_n$ として実現され、$H_n(X^{n+1})$ が、その商 $\ker d_n / \mathrm{im}\, d_{n+1}$ として実現されることです)

### §5.4 ホモロジーの計算例
**内容:** 射影空間・曲面・レンズ空間のホモロジー

- **1. 射影空間のホモロジー群**
  - Theorem 5.4-1 (実射影空間のホモロジー群：$n \ge 1$ について、$\mathbb{R}P^n$ のホモロジー群は、次のとおりである。 $H_k(\mathbb{R}P^n) \cong \begin{cases} \mathbb{Z} & (k = 0) \\ \mathbb{Z}/2 & (k \equiv 1 \bmod 2,\ k < n) \\ \mathbb{Z} & (k = n \equiv 1 \bmod 2) \\ 0 & (k \ \text{otherwise}) \end{cases}$ すなわち、奇数次 $k < n$ で $\mathbb{Z}/2$、$n$ が奇数のときの $H_n$ が $\mathbb{Z}$、他の正の次数では 0 である)
  - Proof (Proposition 5.2-2 の係数 $\alpha_k, \beta_k \in \{\pm 1\}$ について、$k = 1$ では $\alpha_1 = 1$、$\beta_1 = -1$ である。$k \ge 2$ では、$d^2 g^k_+ = 0$ に、Proposition 5.2-2 (1)(3) を使って展開する)
  - Example 5.4-1 (低次元の実射影空間：(1) $\mathbb{R}P^1 \cong S^1$ は、$H_0 = H_1 = \mathbb{Z}$ である。 (2) $\mathbb{R}P^2$ は、$H_0 = \mathbb{Z}$、$H_1 = \mathbb{Z}/2$、$H_2 = 0$ で、Proposition 2.4-5 の計算と一致する。 (3) $\mathbb{R}P^3$ は、$H_0 = \mathbb{Z}$、$H_1 = \mathbb{Z}/2$、$H_2 = 0$、$H_3 = \mathbb{Z}$ である)
  - Proposition 5.4-1 (偶数次元胞体だけの複体：有限 CW 複体 $X$ が、偶数次元の胞体だけからなるならば、$H_k(X) \cong C_k^{CW}(X)$ である。特に、$H_k(X)$ は、自由アーベル群である)
  - Proof (隣り合う次元の一方が奇数なので、$C_k^{CW}$ か $C_{k\pm 1}^{CW}$ の一方が0である。よって、すべての $d_k = 0$ で、$H_k^{CW} = C_k^{CW}$ である。Theorem 5.3-1 により、結論を得る)
  - Example 5.4-2 (複素射影空間のホモロジー群：複素射影空間 $\mathbb{C}P^n$ は、各偶数次元 $0, 2, \ldots, 2n$ に、ちょうど1個ずつの胞体をもつ（Proposition 1.2-3）。Proposition 5.4-1 より、$H_{2k}(\mathbb{C}P^n) \cong \mathbb{Z}$（$0 \le k \le n$）で、奇数次と $2n$ を超える次数では 0 である。$\mathbb{C}P^1 \cong S^2$ は、Theorem 3.5-3 と一致する)

- **2. 曲面とレンズ空間**
  - Proposition 5.4-2 (閉曲面のホモロジー群：閉曲面のホモロジー群は、次のとおりである。 $H_*(\Sigma_g) : \ \mathbb{Z},\ \mathbb{Z}^{2g},\ \mathbb{Z} H_*(N_k) : \ \mathbb{Z},\ \mathbb{Z}^{k-1} \oplus \mathbb{Z}/2,\ 0$ ここで、右辺は、$H_0, H_1, H_2$ の順である)
  - Proof ($\Sigma_g$ では、Example 5.2-3 (2) より、境界写像がすべて0なので、$H_k = C_k^{CW}$、つまり $\mathbb{Z}, \mathbb{Z}^{2g}, \mathbb{Z}$ である)
  - Example 5.4-3 (曲面の例：(1) $N_1 = \mathbb{R}P^2$ は、$H_1 = \mathbb{Z}/2$、$H_2 = 0$ である。 (2) クラインの壺 $N_2$ は、$H_1 = \mathbb{Z} \oplus \mathbb{Z}/2$、$H_2 = 0$ で、トーラスの $H_1 = \mathbb{Z}^2$、$H_2 = \mathbb{Z}$ と異なる。向き付け可能性は、$H_2$ が $\mathbb{Z}$ か 0 かで検出される)
  - Definition 5.4-1 (レンズ空間：$p \ge 2$、$q$ は $p$ と互いに素な整数とし、$\zeta = e^{2\pi i/p}$ とする。$S^3$ の同値関係 $(z_1, z_2) \sim (\zeta z_1, \zeta^q z_2)$ による商空間を、レンズ空間（lens space）といい、$L(p; q)$ と書く)
  - Example 5.4-4 (レンズ空間の例：$p = 2$、$q = 1$ のとき、$(z_1, z_2) \sim (-z_1, -z_2)$ で、$L(2; 1) = \mathbb{R}P^3$ である。一般に、$L(p; q)$ は、3次元の閉多様体で、$S^3 \to L(p; q)$ は、$p$ 重の被覆写像である)
  - Proposition 5.4-3 (レンズ空間のホモロジー群：レンズ空間 $L(p; q)$ は、0, 1, 2, 3次元の胞体を1個ずつもつ CW 複体で、1骨格は円周、2次元胞体は、次数 $p$ の写像で、1骨格に接着される。ホモロジー群は、次のとおりである。 $H_*(L(p; q)) : \ \mathbb{Z},\ \mathbb{Z}/p,\ 0,\ \mathbb{Z}$ ここで、右辺は、$H_0, H_1, H_2, H_3$ の順である)
  - Proof (円周 $C = \{z_2 = 0\} \subset S^3$ に、$p$ 個の頂点（1の $p$ 乗根）を、等間隔にとり、$p$ 本の弧に分ける)
  - Example 5.4-5 (レンズ空間の例の確認：(1) $L(2; 1) = \mathbb{R}P^3$ で、$\mathbb{Z}, \mathbb{Z}/2, 0, \mathbb{Z}$ となり、Theorem 5.4-1 と一致する。 (2) オイラー標数は、$1 - 1 + 1 - 1 = 0$ で、ベッチ数の交代和 $1 - 0 + 0 - 1 = 0$ と一致する)
  - Remark (レンズ空間とホモロジーの限界：$L(p; q)$ のホモロジー群は、$q$ によらず、$\mathbb{Z}, \mathbb{Z}/p, 0, \mathbb{Z}$ です。しかし、$L(5; 1)$ と $L(5; 2)$ は、ホモトピー同値ではないことが知られています)

### §5.5 基本群とホモロジー
**内容:** $H_1$が基本群のアーベル化であること、フレヴィッツ準同型への導入

- **1. 1次ホモロジー群と基本群のアーベル化**
  - Definition 5.5-1 (交換子群とアーベル化：群 $G$ の元 $a, b$ に対し、$aba^{-1}b^{-1}$ を交換子（commutator）という。交換子全体で生成される部分群 $[G, G]$ を交換子群（commutator subgroup）といい、商群 $G^{ab} = G/[G, G]$ を、アーベル化（abelianization）という)
  - Example 5.5-1 (アーベル化の例：(1) アーベル群では、$[G, G] = 1$ で、$G^{ab} = G$ である。 (2) 3次対称群 $S_3$ では、$[S_3, S_3] = A_3$ で、$S_3^{ab} \cong \mathbb{Z}/2$ である。 (3) 階数 $m$ の自由群 $F_m$ のアーベル化は、$\mathbb{Z}^m$ である)
  - Definition 5.5-2 (フレヴィッツ準同型：弧状連結とは限らない空間 $X$ と、基点 $x_0$ について、ループ $f : [0, 1] \to X$（$f(0) = f(1) = x_0$）を、特異1単体とみなすと、$\partial f = f(1) - f(0) = 0$ なので、サイクルである。この類を対応させる写像 $h : \pi_1(X, x_0) \to H_1(X)$、$[f] \mapsto [f]$ を、フレヴィッツ準同型（Hurewicz homomorphism）という)
  - Example 5.5-2 (フレヴィッツ準同型の例：円周 $S^1$ の基本群 $\pi_1(S^1) \cong \mathbb{Z}$ の生成元は、ループ $\gamma(t) = e^{2\pi i t}$ である。Proposition 4.3-3 の証明から、$[\gamma]$ は $H_1(S^1) \cong \mathbb{Z}$ の生成元で、$h$ は同型である)
  - Theorem 5.5-1 (1次ホモロジー群と基本群のアーベル化：$X$ が弧状連結ならば、$h : \pi_1(X, x_0) \to H_1(X)$ は、全射準同型で、核は交換子群である。すなわち、次の同型が成り立つ。 $H_1(X) \cong \pi_1(X, x_0)^{ab}$)
  - Proof ($h$ は、ホモトピー類のとり方によらない。道ホモトピックなループ $f \simeq g$ では、Proposition 3.1-4 (2) より、$f - g$ が境界だからである。結合は、(3) より $h([f][g]) = h([f]) + h([g])$ なので、$h$ は準同型である)
  - Example 5.5-3 (基本群から1次ホモロジー群を求める：(1) 円周の楔和 $\bigvee_m S^1$：基本群は自由群 $F_m$ で、$H_1 = \mathbb{Z}^m$（Example 5.5-1 (3)）。 (2) トーラス：$\pi_1 = \mathbb{Z}^2$ で、$H_1 = \mathbb{Z}^2$ である。 (3) 種数 $g$ の向き付け可能な閉曲面：$\pi_1 = \langle a_i, b_i \mid \prod [a_i, b_i] \rangle$ で、関係式がアーベル化で自明になるので、$H_1 = \mathbb{Z}^{2g}$ である。 (4) 向き付け不可能な閉曲面 $N_k$：$\pi_1 = \langle a_i \mid a_1^2 \cdots a_k^2 \rangle$ で、アーベル化は $\mathbb{Z}^k / \langle (2, \ldots, 2) \rangle \cong \mathbb{Z}^{k-1} \oplus \mathbb{Z}/2$ で、Proposition 5.4-2 と一致する)
  - Corollary 5.5-1 (単連結空間の1次ホモロジー群：$X$ が単連結（弧状連結で $\pi_1 = 1$）ならば、$H_1(X) = 0$ である。逆は成り立たない)
  - Proof (Theorem 5.5-1 より、$H_1(X) \cong 1^{ab} = 0$ である。逆が成り立たないことは、$\pi_1$ が、完全群（$[G, G] = G$）で、自明でない空間の例による。例えば、正20面体群の2重拡大（2元20面体群）が基本群となる、ポアンカレのホモロジー球面は、$H_1 = 0$ だが、単連結でない)

- **2. フレヴィッツ写像**
  - Definition 5.5-3 (フレヴィッツ写像：基点つきの連続写像 $f : (S^n, s_0) \to (X, x_0)$ の、基点を止めたホモトピー類全体を $\pi_n(X, x_0)$ と書く（$n$ 次ホモトピー集合、$n \ge 1$ では、ホモトピー群という）。$H_n(S^n) \cong \mathbb{Z}$ の生成元 $u_n$ を固定して、次の写像を、フレヴィッツ写像（Hurewicz map）という。 $h_n : \pi_n(X, x_0) \to H_n(X),\qquad [f] \mapsto f_*(u_n)$)
  - Example 5.5-4 (フレヴィッツ写像の例：(1) $X = S^n$ のとき、$h_n[f] = \deg f \cdot u_n$ である。したがって、$h_n : \pi_n(S^n) \to H_n(S^n) \cong \mathbb{Z}$ は、写像度をとる写像である。 (2) $n = 1$ では、$h_1$ は、Definition 5.5-2 のフレヴィッツ準同型と、一致する（$S^1$ の生成元として、$\gamma$ の類をとる）)
  - Proposition 5.5-1 (フレヴィッツ写像の性質：(1) $h_n$ は、$f$ のホモトピー類のとり方によらず、ひとつに定まる。 (2) 基点つきの連続写像 $g : (X, x_0) \to (Y, y_0)$ に対し、$h_n^Y \circ g_* = g_* \circ h_n^X$ である)
  - Proof ((1) ホモトピックな写像は、ホモロジー群に同じ準同型を導く（Theorem 3.2-1）。(2) $(g \circ f)_* = g_* \circ f_*$ による（Proposition 3.1-2）)
  - Remark (ホモトピー群とホモロジー群の関係：$n \ge 2$ では、$\pi_n(X, x_0)$ は、球面の貼り合わせによって、アーベル群になり、フレヴィッツ写像 $h_n$ は、群の準同型になります)

### §5.6 レフシェッツの不動点定理
**内容:** レフシェッツ数の定義、単体近似を用いた不動点の存在定理

- **1. レフシェッツ数**
  - Definition 5.6-1 (レフシェッツ数：すべての $H_n(X)$ が有限生成で、有限個を除いて0であるような空間 $X$ と、連続写像 $f : X \to X$ に対し、$f_*$ が、自由部分 $H_n(X)/\mathrm{Tor}$ に導く、自己準同型の行列のトレースを $\mathrm{tr}(f_*|H_n)$ と書く。次の整数を、レフシェッツ数（Lefschetz number）といい、$L(f)$ と書く。 $L(f) = \sum_{n \ge 0} (-1)^n\, \mathrm{tr}(f_* | H_n(X))$)
  - Example 5.6-1 (レフシェッツ数の例：(1) 恒等写像では、$\mathrm{tr}(\mathrm{id}|H_n) = b_n$ なので、$L(\mathrm{id}) = \chi_H(X)$ である。 (2) 弧状連結な $X$ の定値写像では、$f_*$ は $H_0 = \mathbb{Z}$ 上で恒等写像、他の $H_n$ では0なので、$L(f) = 1$ である。 (3) 球面 $S^n$（$n \ge 1$）の写像 $f$ では、$L(f) = 1 + (-1)^n \deg f$ である)
  - Lemma 5.6-1 (ホップのトレース公式：$C_*$ が、有限生成自由アーベル群からなる有限なチェイン複体で、$\varphi : C_* \to C_*$ が鎖写像ならば、次が成り立つ。 $\sum_n (-1)^n\, \mathrm{tr}(\varphi | C_n) = \sum_n (-1)^n\, \mathrm{tr}(\varphi_* | H_n(C_*))$ ただし、右辺のトレースは、$H_n/\mathrm{Tor}$ 上のものとする)
  - Proof (有理数係数に拡大し、ベクトル空間 $C_n \otimes \mathbb{Q} \supset Z_n \supset B_n$ を考える。$\varphi$ は、これらを保つ)
  - Proposition 5.6-1 (レフシェッツ数の基本性質：(1) $f \simeq g : X \to X$ ならば、$L(f) = L(g)$ である。 (2) 球面 $S^n$（$n \ge 1$）の写像 $f$ では、$L(f) = 1 + (-1)^n \deg f$ である)
  - Proof ((1) $f_* = g_*$ による（Theorem 3.2-1）。(2) $H_0(S^n) = \mathbb{Z}$ 上のトレースは1、$H_n(S^n) = \mathbb{Z}$ 上では $\deg f$ である)

- **2. 単体近似とレフシェッツの不動点定理**
  - Lemma 5.6-2 (無環担体の補題：$C_*$ を、基底 $\{\sigma\}$ をもつ自由アーベル群のチェイン複体、$D_*$ をチェイン複体とする。各基底 $\sigma$ に、部分複体 $D(\sigma) \subset D_*$ が対応し、次を満たすとする。 (i) $D(\sigma)$ は無環である。すなわち、$H_k(D(\sigma)) = 0$（$k \ge 1$）で、$H_0(D(\sigma)) \to \mathbb{Z}$（拡大準同型 $\varepsilon$）が同型である。 (ii) $\tau$ が $\partial \sigma$ に現れる基底ならば、$D(\tau) \subset D(\sigma)$ である。このとき、$\varphi(\sigma) \in D(\sigma)$ を満たし、拡大準同型を保つ鎖写像 $\varphi : C_* \to D_*$ が存在し、そのような2つの鎖写像は、鎖ホモトピックである)
  - Proof (存在：0次元の基底 $v$ に対し、$\varepsilon = 1$ の元を $D(v)_0$ からとる。$n \ge 1$ で、$\varphi$ が $n-1$ 次まで定まったとする)
  - Theorem 5.6-1 (単体近似定理：$K, L$ が有限な単体的複体で、$f : |K| \to |L|$ が連続ならば、$K$ の重心細分を十分に繰り返した $K'$ と、単体写像 $s : K' \to L$ で、$K'$ の各頂点 $v$ について $f(\mathrm{st}(v)) \subset \mathrm{st}(s(v))$ を満たすものが存在する。このとき、各 $x \in |K|$ について、$f(x)$ と $|s|(x)$ は、$L$ の共通の閉単体に含まれ、$|s| \simeq f$ である)
  - Proof ($\{f^{-1}(\mathrm{st}(w))\}_w$ は、コンパクト距離空間 $|K|$ の開被覆なので、ルベーグ数をもつ。重心細分を繰り返すと、単体の直径は0に収束する（Proposition 3.5-1 の証明と同様）)
  - Theorem 5.6-2 (レフシェッツの不動点定理：$K$ が有限な単体的複体で、$f : |K| \to |K|$ が連続写像のとき、$L(f) \ne 0$ ならば、$f$ は不動点をもつ)
  - Proof (不動点がないと仮定する。$|K| \subset \mathbb{R}^N$ として、コンパクト性から、$\displaystyle \varepsilon = \min_x |f(x) - x| > 0$ である。$K$ の重心細分を繰り返して、単体の直径が $\varepsilon$ 未満の $K_1$ をとる)
  - Corollary 5.6-1 (不動点の存在：$X = |K|$ を、有限な単体的複体の多面体とする。 (1) $X$ が弧状連結で、$n \ge 1$ のとき $H_n(X)$ の自由部分が0ならば（例えば、可縮、または各 $H_n$ が有限群）、すべての連続な自己写像は、不動点をもつ。 (2) $\chi_H(X) \ne 0$ ならば、恒等写像にホモトピックな自己写像は、不動点をもつ)
  - Proof ((1) $L(f) = \mathrm{tr}(f_*|H_0) = 1 \ne 0$ である。(2) $L(f) = L(\mathrm{id}) = \chi_H(X) \ne 0$ による)
  - Example 5.6-2 (不動点定理の応用：(1) 球体 $D^n$ は単体と同相で、可縮なので、すべての連続写像は不動点をもつ（Theorem 4.3-2 の別証明）。 (2) 実射影平面 $\mathbb{R}P^2 = |K_P|$ では、$H_1 = \mathbb{Z}/2$、$H_2 = 0$ で、自由部分は $H_0$ だけなので、すべての連続な自己写像が、不動点をもつ。 (3) 球面 $S^n$ の写像 $f$ は、$L(f) = 1 + (-1)^n \deg f \ne 0$、すなわち $\deg f \ne (-1)^{n+1}$ ならば、不動点をもつ（Proposition 4.3-5 (1) の別証明）。 (4) トーラス $T^2$ は $\chi = 0$ で、不動点のない平行移動がある。$L = 0$ の写像が、不動点をもたないこともある、という例になっている)
  - Remark (定理の適用範囲と逆：レフシェッツの不動点定理は、有限単体的複体の多面体について示しましたが、有限 CW 複体や、コンパクトな多様体など、より広い空間（コンパクトな ENR）で成り立ちます。逆は成り立ちません)

---

## Chapter 6: コホモロジーとカップ積
**テーマ:** コチェイン複体・コホモロジー群・カップ積・コホモロジー環

### §6.1 コホモロジー群の定義
**内容:** チェイン複体の双対化によるコチェイン複体とコホモロジー群

- **1. コチェイン複体とコホモロジー群**
  - Definition 6.1-1 (コチェイン複体：空間 $X$ と、アーベル群 $G$ に対し、$C^n(X; G) = \mathrm{Hom}(C_n(X), G)$ の元を、$G$ 係数の $n$ 次コチェイン（cochain）という。コ境界作用素（coboundary operator）を、次で定める。 $\delta : C^n(X; G) \to C^{n+1}(X; G),\qquad (\delta \varphi)(\sigma) = \varphi(\partial \sigma)$ $G = \mathbb{Z}$ のときは、係数を省略して、$C^n(X)$ と書く)
  - Example 6.1-1 (コチェインの例：(1) 0次コチェイン $f \in C^0(X; G)$ は、$X$ の各点に、$G$ の元を対応させる関数 $f : X \to G$ である（特異0単体は点）。$(\delta f)(\sigma) = f(\sigma(1)) - f(\sigma(0))$ は、道 $\sigma$ の終点と始点での、$f$ の値の差である。 (2) 2次元単体 $\tau$ と、1次コチェイン $\varphi$ に対して、$(\delta \varphi)(\tau) = \varphi(\tau_{12}) - \varphi(\tau_{02}) + \varphi(\tau_{01})$ である（$\tau_{ij}$ は、頂点 $i, j$ を結ぶ辺）)
  - Proposition 6.1-1 (コ境界作用素の性質：$\delta \circ \delta = 0$ である。したがって、$(C^*(X; G), \delta)$ はコチェイン複体である)
  - Proof ($(\delta \delta \varphi)(\sigma) = (\delta \varphi)(\partial \sigma) = \varphi(\partial \partial \sigma) = 0$ である（Theorem 2.2-1 と同様に、特異チェインでも $\partial \partial = 0$）)
  - Definition 6.1-2 (コホモロジー群：$Z^n(X; G) = \ker \delta$ の元をコサイクル（cocycle）、$B^n(X; G) = \mathrm{im}\, \delta$ の元をコバウンダリー（coboundary）という。商群 $H^n(X; G) = Z^n / B^n$ を、$G$ 係数の $n$ 次コホモロジー群（cohomology group）という。$G = \mathbb{Z}$ のときは、$H^n(X)$ と書く)
  - Example 6.1-2 (1点のコホモロジー群：1点 $\mathrm{pt}$ では、$C_n(\mathrm{pt}) = \mathbb{Z}$ で、境界作用素は、$n$ が奇数のとき0、偶数のとき（$n \ge 2$）同型である（Example 3.1-3）。したがって、$C^n(\mathrm{pt}; G) = G$ で、$\delta : C^n \to C^{n+1}$ は、$n$ が奇数のとき同型、偶数のとき0である。よって、$H^0(\mathrm{pt}; G) = G$、$H^n(\mathrm{pt}; G) = 0$（$n \ge 1$）である)
  - Proposition 6.1-2 (0次コホモロジー群：$X$ の弧状連結成分の集合を $\pi_0(X)$ とすると、次が成り立つ。 $H^0(X; G) \cong G^{\pi_0(X)}$ すなわち、$H^0(X; G)$ は、弧状連結成分ごとに定数であるような関数 $X \to G$ の群である。特に、$X$ が弧状連結ならば、$H^0(X; G) = G$ である)
  - Proof (1つ前の例より、0次コチェインは関数 $f : X \to G$ で、$\delta f = 0$ は、すべての道 $\sigma$ で $f(\sigma(1)) = f(\sigma(0))$、つまり、$f$ が弧状連結成分ごとに定数であることと同値である。$C^{-1} = 0$ なので、$B^0 = 0$ である)

- **2. ホモロジーとの関係**
  - Definition 6.1-3 (クロネッカー積：コサイクル $\varphi \in Z^n(X; G)$ と、サイクル $z \in Z_n(X)$ に対し、$\langle [\varphi], [z] \rangle = \varphi(z) \in G$ を、クロネッカー積（Kronecker pairing）という。これは、代表元によらず定まり、準同型 $\kappa : H^n(X; G) \to \mathrm{Hom}(H_n(X), G)$ を与える)
  - Example 6.1-3 (クロネッカー積の例：円周の三角形分割（頂点 0, 1, 2）で、サイクル $z = [0,1] + [1,2] - [0,2]$ に対し、辺 $[0,1]$ で1、他の辺で0をとる1コチェイン $\varphi$ は、$\langle [\varphi], [z] \rangle = 1$ を与える)
  - Proposition 6.1-3 (自由なホモロジーの場合：すべての $H_n(X)$ が自由アーベル群ならば、すべての $n$ で、次が成り立つ。 $\kappa : H^n(X; G) \xrightarrow{\ \cong\ } \mathrm{Hom}(H_n(X), G)$)
  - Proof ($C_n = C_n(X)$ は自由アーベル群で、その部分群 $Z_n, B_n$ も自由である。$C_n / Z_n \cong B_{n-1}$ は自由なので、$C_n = Z_n \oplus B'_{n-1}$（$\partial : B'_{n-1} \to B_{n-1}$ は同型）と分解できる)
  - Example 6.1-4 (整係数コホモロジー群の計算：(1) 球面 $S^n$（$n \ge 1$）：$H^0 = H^n = \mathbb{Z}$ で、他は0である（Theorem 3.5-3）。 (2) トーラス：$H^0 = \mathbb{Z}$、$H^1 = \mathbb{Z}^2$、$H^2 = \mathbb{Z}$ である（Example 4.2-1）。種数 $g$ の向き付け可能な閉曲面では、$\mathbb{Z}, \mathbb{Z}^{2g}, \mathbb{Z}$ である。 (3) 複素射影空間 $\mathbb{C}P^n$：$H^{2k} = \mathbb{Z}$（$0 \le k \le n$）で、他は0である（Example 5.4-2）)
  - Remark (ホモロジーとコホモロジーの違い：ホモロジー群に捩れがあるときは、コホモロジー群は $\mathrm{Hom}(H_n, G)$ とは、一般に一致しません)

### §6.2 コホモロジーの関手性
**内容:** 写像の引き戻しによる反変関手としての構造

- **1. 引き戻しとホモトピー不変性**
  - Definition 6.2-1 (引き戻し：コチェイン $\varphi \in C^n(Y; G)$ に対し、$f^\# \varphi = \varphi \circ f_\# \in C^n(X; G)$ を、引き戻し（pullback）という。$f^\#$ は、$\delta$ と可換で、コホモロジー群の準同型 $f^* : H^n(Y; G) \to H^n(X; G)$ を導く)
  - Example 6.2-1 (引き戻しの例：包含写像 $i : A \to X$ に対し、$i^\#$ は、コチェインの $A$ への制限である。また、定値写像 $c : X \to \mathrm{pt}$ が導く $c^* : H^0(\mathrm{pt}; G) = G \to H^0(X; G)$ は、$g \in G$ を、定数関数 $g$ にうつす)
  - Proposition 6.2-1 (反変関手性とクロネッカー積との整合：(1) $(g \circ f)^* = f^* \circ g^*$、$\mathrm{id}^* = \mathrm{id}$ である。 (2) $\langle f^* a, z \rangle = \langle a, f_* z \rangle$（$a \in H^n(Y; G)$、$z \in H_n(X)$）である)
  - Proof ((1) $(g f)_\# = g_\# f_\#$ を双対にとる。(2) コチェインのレベルで、$(f^\# \varphi)(z) = \varphi(f_\# z)$ である)
  - Theorem 6.2-1 (コホモロジーのホモトピー不変性：$f \simeq g : X \to Y$ ならば、すべての $n$ と $G$ について、$f^* = g^* : H^n(Y; G) \to H^n(X; G)$ である)
  - Proof (Theorem 3.2-1 の証明で、鎖ホモトピー $P : C_n(X) \to C_{n+1}(Y)$ で、$g_\# - f_\# = \partial P + P \partial$ を満たすものが構成されている)
  - Example 6.2-2 (ホモトピー不変性の応用：(1) ホモトピー同値 $f : X \to Y$ は、コホモロジー群の同型 $f^*$ を導く。特に、可縮空間では、$H^n = 0$（$n \ge 1$）、$H^0 = G$ である。 (2) 球面 $S^n$（$n \ge 1$）の写像 $f$ に対し、$f^* : H^n(S^n) \to H^n(S^n)$ は、写像度 $\deg f$ の倍写像である。実際、Proposition 6.1-3 と Proposition 6.2-1 (2) から、$\langle f^* a, u \rangle = \langle a, f_* u \rangle = \deg f \cdot \langle a, u \rangle$ である。 (3) $S^{n-1}$ は $D^n$ のレトラクトでない。レトラクション $r$ があれば、$r \circ i = \mathrm{id}$ から、$\mathrm{id} = i^* r^* : H^{n-1}(S^{n-1}) \to H^{n-1}(D^n) = 0 \to H^{n-1}(S^{n-1})$ となり、$H^{n-1}(S^{n-1}) = \mathbb{Z}$（$n \ge 2$）に矛盾する)

- **2. コホモロジーのマイヤー＝ビートリス完全系列**
  - Lemma 6.2-1 (準同型を導く鎖写像のホモトピー同値性：$C_*, D_*$ を、自由アーベル群からなる、非負次数のチェイン複体とし、$\iota : C_* \to D_*$ を、ホモロジー群の同型を導く鎖写像とする。このとき、$\iota$ は、鎖ホモトピー同値である。特に、$\mathrm{Hom}(\iota, G)$ は、すべての $G$ に対し、コホモロジー群の同型を導く)
  - Proof (写像錐 $M_n = C_{n-1} \oplus D_n$（$d(c, d') = (-\partial c, \iota c + \partial d')$）をとる。ホモロジーの長完全系列と、$\iota_*$ が同型であることから、$H_*(M) = 0$ である)
  - Theorem 6.2-2 (コホモロジーのマイヤー＝ビートリス完全系列：$X = \mathrm{int}\, A \cup \mathrm{int}\, B$ のとき、次の完全系列が存在する。 $\cdots \to H^{n}(X; G) \to H^n(A; G) \oplus H^n(B; G) \to H^n(A \cap B; G) \xrightarrow{\ \Delta\ } H^{n+1}(X; G) \to \cdots$ ここで、第2の写像は、制限の差 $(a, b) \mapsto a|_{A \cap B} - b|_{A \cap B}$ である)
  - Proof (短完全系列 $0 \to C_*(A \cap B) \to C_*(A) \oplus C_*(B) \to C_*(A) + C_*(B) \to 0$ は、各次数で分裂する（右端が自由アーベル群なので）)
  - Example 6.2-3 (マイヤー＝ビートリス完全系列の応用：(1) 円周 $S^1$ を、2つの可縮な開弧 $A, B$（$A \cap B$ は2つの開弧）の和とする。$H^0(A) \oplus H^0(B) = \mathbb{Z}^2 \to H^0(A \cap B) = \mathbb{Z}^2$ は、$(a, b) \mapsto (a - b, a - b)$ で、像の階数は1、核の階数は1である。完全性から、$H^1(S^1) \cong \mathrm{coker} \cong \mathbb{Z}$ である。 (2) 楔和 $X \vee Y$（基点が、可縮な開近傍をもつ）では、$A = X \vee W$、$B = U \vee Y$ として、$A \cap B$ が可縮であることから、$n \ge 1$ のとき、$H^n(X \vee Y) \cong H^n(X) \oplus H^n(Y)$ である（$X, Y$ が弧状連結のとき）)
  - Remark (コホモロジーの完全系列：同様に、対 $(X, A)$ に対しても、相対コホモロジー $H^n(X, A; G)$ と、長完全系列を定義できます（短完全系列 $0 \to C_*(A) \to C_*(X) \to C_*(X, A) \to 0$ が分裂することによります）)

### §6.3 カップ積の定義
**内容:** 対角近似を用いたカップ積の定義、次数の加法性

- **1. カップ積の定義**
  - Definition 6.3-1 (カップ積：$\varphi \in C^p(X; R)$、$\psi \in C^q(X; R)$ に対し、$\varphi \cup \psi \in C^{p+q}(X; R)$ を、次で定める。 $(\varphi \cup \psi)(\sigma) = \varphi\bigl(\sigma|[v_0, \ldots, v_p]\bigr) \cdot \psi\bigl(\sigma|[v_p, \ldots, v_{p+q}]\bigr)$ これを、カップ積（cup product）という)
  - Example 6.3-1 (カップ積の例：(1) $p = q = 0$ のとき、0次コチェイン $f, g$（関数）のカップ積は、点ごとの積 $(f \cup g)(x) = f(x) g(x)$ である。 (2) 1次コチェイン $\varphi, \psi$ と、2次元単体 $\tau$ に対し、$(\varphi \cup \psi)(\tau) = \varphi(\tau_{01}) \psi(\tau_{12})$ である)
  - Proposition 6.3-1 (カップ積とコ境界作用素：$\varphi \in C^p(X; R)$、$\psi \in C^q(X; R)$ に対し、次が成り立つ。 $\delta(\varphi \cup \psi) = \delta \varphi \cup \psi + (-1)^p\, \varphi \cup \delta \psi$)
  - Proof ($\sigma : \Delta^{p+q+1} \to X$ について、両辺を計算する)
  - Proposition 6.3-2 (コホモロジー群のカップ積：カップ積は、双線型写像 $\cup : H^p(X; R) \times H^q(X; R) \to H^{p+q}(X; R)$ を定める。さらに、次が成り立つ。 (1) 結合法則：$(a \cup b) \cup c = a \cup (b \cup c)$ (2) 単位元：定数関数 $1 \in H^0(X; R)$ は、$1 \cup a = a \cup 1 = a$ を満たす。 (3) 自然性：$f^*(a \cup b) = f^* a \cup f^* b$)
  - Proof ($\delta \varphi = 0 = \delta \psi$ ならば、Proposition 6.3-1 より、$\delta (\varphi \cup \psi) = 0$ である)
  - Definition 6.3-2 (コホモロジー環：次数つきの群 $\displaystyle H^*(X; R) = \bigoplus_{n \ge 0} H^n(X; R)$ を、カップ積を積として、環とみなしたものを、コホモロジー環（cohomology ring）という)
  - Example 6.3-2 (コホモロジー環の例：(1) 1点のコホモロジー環は $R$ である。 (2) 球面 $S^n$（$n \ge 1$）では、$H^*(S^n) = \mathbb{Z} \oplus \mathbb{Z} a$（$a \in H^n$）で、$a \cup a \in H^{2n} = 0$ である。$H^*(S^n) \cong \mathbb{Z}[a]/(a^2)$ と書ける)

- **2. 次数つき可換性**
  - Lemma 6.3-1 (逆順写像：特異単体 $\sigma : \Delta^n \to X$ に対し、頂点の順序を逆にして得る単体を $\bar{\sigma}(t_0, \ldots, t_n) = \sigma(t_n, \ldots, t_0)$ とし、$\rho(\sigma) = \varepsilon_n \bar{\sigma}$（$\varepsilon_n = (-1)^{n(n+1)/2}$）とおく。$\rho : C_*(X) \to C_*(X)$ は鎖写像で、恒等写像と鎖ホモトピックである)
  - Proof ($\displaystyle \partial \bar{\sigma} = \sum_i (-1)^i \overline{\sigma|[\ldots \hat{v}_{n-i} \ldots]}$ を、$j = n - i$ と置き換えて、$\varepsilon_n (-1)^{n-j} = \varepsilon_{n-1} (-1)^j$ を確かめると、$\partial \rho = \rho \partial$ を得る)
  - Theorem 6.3-1 (カップ積の次数つき可換性：可換環 $R$ を係数とするとき、$a \in H^p(X; R)$、$b \in H^q(X; R)$ に対して、次が成り立つ。 $a \cup b = (-1)^{pq}\, b \cup a$)
  - Proof ($\rho^\# \varphi = \varphi \circ \rho$ とおく)
  - Example 6.3-3 (可換性の帰結：(1) $a \in H^p(X; \mathbb{Z})$ の次数 $p$ が奇数のとき、$a \cup a = -a \cup a$ から、$2 (a \cup a) = 0$ である。$H^{2p}(X; \mathbb{Z})$ に位数2の元がなければ、$a \cup a = 0$ である。 (2) 異なる次数の元の積は、順序によって符号が変わる。$H^1$ の2つの元 $\alpha, \beta$ では、$\alpha \cup \beta = -\beta \cup \alpha$ である)
  - Remark (カップ積の意義：ホモロジー群は、グラフのサイクルの数のような、位相的な穴の個数を数える群でした。コホモロジー環は、その穴どうしが、どのように組み合わさるかも記録します。例えば、2次元の穴と、1次元の穴が、「つながって」3次元の穴になるかどうかが、積の値に現れます)

### §6.4 コホモロジー環の計算例
**内容:** トーラスのコホモロジー環の計算、楔和のカップ積、カップ積による空間の区別

- **1. トーラスのコホモロジー環**
  - Proposition 6.4-1 (単体コホモロジーとカップ積：$K$ を、頂点に全順序をもつ、有限な単体的複体とする。引き戻し $\varphi_K^\# : C^*(|K|) \to C^*(K)$ は、カップ積を保つコチェイン写像で、コホモロジー群の同型を導く。したがって、$H^*(|K|)$ のカップ積は、単体コチェインのカップ積で計算できる)
  - Proof ($\varphi_K$ は、増加する順序の単体を、アフィン単体にうつす。アフィン単体の前の面と後ろの面は、それぞれ、前の面と後ろの面に対応するアフィン単体なので、$\varphi_K^\#(a \cup b) = \varphi_K^\# a \cup \varphi_K^\# b$ である)
  - Example 6.4-1 (単体コチェインのカップ積：三角形の周（頂点 0, 1, 2）では、2次元単体がないので、$H^1 \times H^1 \to H^2 = 0$ で、カップ積は、すべて0である。$H^*(S^1) = \mathbb{Z}[a]/(a^2)$ と整合する)
  - Theorem 6.4-1 (トーラスのコホモロジー環：トーラス $T^2$ のコホモロジー環は、$H^1(T^2) = \mathbb{Z}\alpha \oplus \mathbb{Z}\beta$、$H^2(T^2) = \mathbb{Z}\, \alpha \cup \beta$ で、次の関係式をもつ。 $\alpha \cup \alpha = 0,\qquad \beta \cup \beta = 0,\qquad \beta \cup \alpha = -\alpha \cup \beta$)
  - Proof (群の構造は、Proposition 6.1-3 と、Example 6.1-4 による。$K_T$ の1次コチェイン $\alpha, \beta$ を、辺 $[x, y]$（$x < y$）に対し、次で定める)
  - Example 6.4-2 (トーラスのカップ積の意味：$T^2 = S^1 \times S^1$ の、2つの射影が、$H^1(S^1) = \mathbb{Z}$ の生成元から引き戻す類が、$\alpha, \beta$ に相当する。それらのカップ積が、2次の生成元になることは、2つの円周方向の穴が、2次元の穴（トーラス全体）をなすことを表す。種数 $g$ の閉曲面でも、$H^1 \times H^1 \to H^2$ は、非退化な（符号つきの）双線型形式になる（第7.2節）)

- **2. 楔和とカップ積による空間の区別**
  - Proposition 6.4-2 (楔和のカップ積：$X, Y$ が弧状連結で、基点が、可縮な開近傍をもつとする。$p, q \ge 1$ のとき、$a \in H^p(X \vee Y)$ が $X$ に、$b \in H^q(X \vee Y)$ が $Y$ に由来する（$a = \pi_X^* a'$、$b = \pi_Y^* b'$、$\pi_X : X \vee Y \to X$ は $Y$ を基点につぶす写像）とき、$a \cup b = 0$ である。したがって、$H^*(X \vee Y)$ の正次数の部分は、$H^*(X)$ と $H^*(Y)$ の正次数の部分の直和で、異なる成分の積は 0 である)
  - Proof (Example 6.2-3 (2) の同型 $(i_X^*, i_Y^*) : H^n(X \vee Y) \to H^n(X) \oplus H^n(Y)$（$n \ge 1$）を使う)
  - Example 6.4-3 (楔和のコホモロジー環：$S^1 \vee S^1$ では、$H^1 = \mathbb{Z}^2$（基底 $a, b$）で、$a \cup b = 0$、$a \cup a = 0$、$b \cup b = 0$ である。また、$S^2 \vee S^1 \vee S^1$ では、$H^1 = \mathbb{Z}^2$、$H^2 = \mathbb{Z}$ で、$H^1 \times H^1 \to H^2$ は、すべて 0 である)
  - Theorem 6.4-2 (カップ積による空間の区別：トーラス $T^2$ と、$S^2 \vee S^1 \vee S^1$ は、すべての次数のコホモロジー群が同型だが、ホモトピー同値でない)
  - Proof (どちらも、$H^0 = \mathbb{Z}$、$H^1 = \mathbb{Z}^2$、$H^2 = \mathbb{Z}$ で、他は0である（Example 6.1-4、Example 6.4-3）)
  - Example 6.4-4 (ほかの区別の例：複素射影平面 $\mathbb{C}P^2$ と $S^2 \vee S^4$ は、ホモロジー群が同型だが、$\mathbb{C}P^2$ では、$H^2$ の生成元 $x$ の自乗 $x^2$ が $H^4$ の生成元になる（Theorem 7.2-2）。$S^2 \vee S^4$ では 0 なので、ホモトピー同値でない)
  - Remark (環構造と他の不変量との関係：カップ積は、ホモトピー不変な、ホモロジーより細かい不変量ですが、完全ではありません)

---

## Chapter 7: 双対定理と係数定理
**テーマ:** ポアンカレ双対性・ユニバーサル係数定理・キュネットの公式

### §7.1 向き付けと基本類
**内容:** 向き付け可能閉多様体の基本ホモロジー類の存在と一意性

- **1. 局所ホモロジーと向き**
  - Definition 7.1-1 (局所ホモロジー群：$n$ 次元多様体 $M$ の点 $x$ に対し、$H_k(M | x) = H_k(M, M \setminus \{x\})$ を、$x$ での局所ホモロジー群（local homology group）という)
  - Example 7.1-1 (局所ホモロジー群の例：$M = \mathbb{R}^n$ の原点では、$H_k(\mathbb{R}^n | 0) = H_k(\mathbb{R}^n, \mathbb{R}^n \setminus 0)$ である。$\mathbb{R}^n$ は可縮で、$\mathbb{R}^n \setminus 0 \simeq S^{n-1}$ なので、対の長完全系列（Theorem 3.4-1）から、$H_k(\mathbb{R}^n | 0) \cong \tilde{H}_{k-1}(S^{n-1})$ である)
  - Proposition 7.1-1 (多様体の局所ホモロジー群：$n$ 次元多様体 $M$ の任意の点 $x$ で、次が成り立つ。 $H_k(M | x) \cong \begin{cases} \mathbb{Z} & (k = n) \\ 0 & (k \ne n) \end{cases}$)
  - Proof ($x$ の近傍 $U \cong \mathbb{R}^n$ をとる。閉集合 $Z = M \setminus U$ は、開集合 $M \setminus \{x\}$ に含まれるので、切除定理（Theorem 3.5-1）により、$H_k(U | x) \to H_k(M | x)$ は同型である)
  - Definition 7.1-2 (向き・向き付け可能：$n$ 次元多様体 $M$ の各点 $x$ に、$H_n(M | x)$ の生成元 $\mu_x$ を対応させる対応 $x \mapsto \mu_x$ が、次の条件を満たすとき、向き（orientation）という。各点 $x$ に対し、$x$ の近傍 $U \cong \mathbb{R}^n$ と、$x$ を中心とする有界な開球 $B \subset U$ があり、$B$ のすべての点 $y$ で、$\mu_y$ は、1つの類 $\mu_B \in H_n(M | B)$ の像である。向きをもつ多様体を向き付けられた多様体、向きが存在するとき、向き付け可能（orientable）という)
  - Example 7.1-2 (向き付け可能な例：(1) $\mathbb{R}^n$ は、各点 $x$ で、$H_n(\mathbb{R}^n | B) \to H_n(\mathbb{R}^n | x)$ が同型（$B$ は $x$ を含む球）なので、1つの生成元 $\mu_B$ を、一様にとって、向きが定まる。向き付け可能である。 (2) 向きの反対 $x \mapsto -\mu_x$ も、向きである。連結な多様体では、向き付け可能ならば、ちょうど2つの向きがある)

- **2. 基本類**
  - Lemma 7.1-1 (コンパクト集合の相対ホモロジー：$M$ を $n$ 次元多様体、$A \subset M$ をコンパクト集合とする。 (1) $k > n$ ならば、$H_k(M | A) = 0$ である。 (2) 準同型 $\displaystyle H_n(M | A) \to \prod_{x \in A} H_n(M | x)$ は単射で、その像は、各 $x \in A$ の近傍で、局所的に整合する族 $(\alpha_x)_{x \in A}$ の全体である)
  - Proof ((i) $M = \mathbb{R}^n$、$A$ が凸なコンパクト集合のとき、$A$ の点 $x$ から、放射状に押して、$\mathbb{R}^n \setminus A$ と $\mathbb{R}^n \setminus x$ は、大きな球面にホモトピー同値で、包含が $H_k(\mathbb{R}^n | A) \cong H_k(\mathbb{R}^n | x)$ を導く)
  - Theorem 7.1-1 (基本類の存在：$M$ が、$n$ 次元の、連結な閉多様体のとき、次が成り立つ。 (1) $M$ が向き付け可能ならば、$H_n(M) \cong \mathbb{Z}$ で、生成元 $[M]$ を、各点 $x$ で、$H_n(M) \to H_n(M | x)$ による像が、向きの生成元 $\mu_x$ になるように選べる。この $[M]$ を基本類（fundamental class）という。 (2) $M$ が向き付け不可能ならば、$H_n(M) = 0$ である。 (3) いずれの場合も、$k > n$ で $H_k(M) = 0$ である)
  - Proof (Lemma 7.1-1 で $A = M$（コンパクト）とおく。(3) は、(1) の主張から従う。(1)(2) について、$H_n(M)$ は、局所的に整合する族 $(\alpha_x)_{x \in M}$ の群 $\Gamma$ と同型である。向き付け可能なとき、向き $(\mu_x)$ を固定する)
  - Corollary 7.1-1 (向き付け可能性の判定：連結な閉 $n$ 次元多様体 $M$ について、次の3条件は同値である。 (1) $M$ は向き付け可能である。 (2) $H_n(M) \cong \mathbb{Z}$ である。 (3) $H_n(M) \ne 0$ である)
  - Proof ((1) ならば (2) は Theorem 7.1-1 (1)、(2) ならば (3) は明らか、(3) ならば (1) は Theorem 7.1-1 (2) の対偶である)
  - Example 7.1-3 (向き付け可能性の判定の例：(1) 球面 $S^n$ は、$H_n = \mathbb{Z}$ なので、向き付け可能である。 (2) 種数 $g$ の閉曲面 $\Sigma_g$ は、$H_2 = \mathbb{Z}$ で向き付け可能。$N_k$ は、$H_2 = 0$ なので、向き付け不可能である（Proposition 5.4-2）。 (3) $\mathbb{R}P^n$ は、$n$ が奇数のとき $H_n = \mathbb{Z}$ で向き付け可能、偶数のとき $H_n = 0$ で向き付け不可能である（Theorem 5.4-1）。 (4) 複素射影空間 $\mathbb{C}P^n$ は、$H_{2n} = \mathbb{Z}$ なので、向き付け可能である（Example 5.4-2）)
  - Definition 7.1-3 (写像度：$M, N$ が、同じ次元 $n$ の、向き付けられた連結な閉多様体で、基本類を $[M], [N]$ とする。連続写像 $f : M \to N$ に対し、$f_*[M] = d\, [N]$ を満たす整数 $d$ を、$f$ の写像度（degree）といい、$\deg f$ と書く)
  - Example 7.1-4 (写像度の例：(1) $M = N = S^n$ のとき、Definition 4.3-1 の写像度と一致する。 (2) 向きを逆にすると、$[N] \mapsto -[N]$ となり、$\deg f$ の符号が変わる。恒等写像の写像度は1である)
  - Remark (基本類の意味：基本類 $[M]$ は、多様体全体を、$n$ 次元のサイクルとして、1回ずつ覆うものです)

### §7.2 ポアンカレ双対性
**内容:** キャップ積による$H_k$と$H^{n-k}$の同型定理とその意味、複素射影空間のコホモロジー環への応用

- **1. キャップ積**
  - Definition 7.2-1 (キャップ積：$k \ge l$ として、特異単体 $\sigma : \Delta^k \to X$ と、コチェイン $\varphi \in C^l(X)$ に対し、次の $(k-l)$ チェインを、キャップ積（cap product）という。 $\sigma \cap \varphi = \varphi\bigl(\sigma|[v_0, \ldots, v_l]\bigr)\; \sigma|[v_l, \ldots, v_k]$ 線型に拡張して、$\cap : C_k(X) \times C^l(X) \to C_{k-l}(X)$ を得る)
  - Example 7.2-1 (キャップ積の例：(1) $l = 0$ のとき、$\sigma \cap f = f(\sigma(e_0))\, \sigma$ である（0次コチェイン $f$ は関数）。特に、定数関数 $1$ とのキャップ積は、恒等写像である。 (2) $k = l$ のとき、$\sigma \cap \varphi = \varphi(\sigma)\, \sigma(e_k)$ で、0チェイン（点の整数倍）になる)
  - Proposition 7.2-1 (キャップ積と境界作用素：$\sigma \in C_k(X)$、$\varphi \in C^l(X)$ について、次が成り立つ。 $\partial(\sigma \cap \varphi) = (-1)^l \bigl( \partial \sigma \cap \varphi - \sigma \cap \delta \varphi \bigr)$ したがって、$\cap$ は、$\cap : H_k(X) \times H^l(X) \to H_{k-l}(X)$ を定める)
  - Proof (特異単体 $\sigma : \Delta^k \to X$ について、3つの式を展開する)
  - Proposition 7.2-2 (キャップ積とカップ積：$z \in H_k(X)$、$\varphi \in H^l(X)$、$\psi \in H^m(X)$（$k = l + m$）に対し、次が成り立つ。 $\langle \psi,\ z \cap \varphi \rangle = \langle \varphi \cup \psi,\ z \rangle$)
  - Proof (特異単体 $\sigma$ について、$\psi(\sigma \cap \varphi) = \varphi(\sigma|[v_0, \ldots, v_l]) \cdot \psi(\sigma|[v_l, \ldots, v_k]) = (\varphi \cup \psi)(\sigma)$ である)

- **2. ポアンカレ双対性とその帰結**
  - Theorem 7.2-1 (ポアンカレ双対性：$M$ を、向き付けられた連結な閉 $n$ 次元多様体とし、$[M]$ を基本類とする。このとき、すべての $k$ で、次の準同型は、同型である。 $D : H^k(M) \to H_{n-k}(M),\qquad D(\varphi) = [M] \cap \varphi$)
  - Proof (開集合 $U \subset M$ に対し、コンパクトな台をもつコホモロジー群 $H^k_c(U)$ と、$U$ に制限された基本類とのキャップ積による準同型 $D_U : H^k_c(U) \to H_{n-k}(U)$ を考える。$M$ がコンパクトのときは、$H^k_c(M) = H^k(M)$ で、$D_M = D$ である)
  - Example 7.2-2 (ポアンカレ双対性の例：(1) 種数 $g$ の閉曲面 $\Sigma_g$：$H^0 \cong H_2 = \mathbb{Z}$、$H^1 \cong H_1 = \mathbb{Z}^{2g}$、$H^2 \cong H_0 = \mathbb{Z}$ で、Example 6.1-4 の計算と整合する。 (2) $k = 0$ のとき、$D(1) = [M] \cap 1 = [M]$ で、$H^0(M) = \mathbb{Z} \to H_n(M) = \mathbb{Z}[M]$ は、同型である)
  - Corollary 7.2-1 (ベッチ数の対称性：向き付けられた連結な閉 $n$ 次元多様体のホモロジー群が、有限生成ならば、次が成り立つ。 $b_k = b_{n-k}$ 特に、$n$ が奇数ならば、オイラー標数は $\chi_H(M) = 0$ である)
  - Proof ($H_k$ と $H^k$ は、有限生成で階数が等しい（Theorem 7.3-1 より、$\mathrm{rank}\, H^k = \mathrm{rank}\, H_k$。階数は、自由部分の階数）)
  - Corollary 7.2-2 (カップ積の非退化性：$M$ を、向き付けられた連結な閉 $n$ 次元多様体で、すべての $H_k(M)$ が自由アーベル群とする。このとき、カップ積と基本類のクロネッカー積が定める双線型形式は、完全対（unimodular）である。 $H^k(M) \times H^{n-k}(M) \to \mathbb{Z},\qquad (a, b) \mapsto \langle a \cup b, [M] \rangle$ すなわち、$a \mapsto \langle a \cup (-), [M] \rangle$ は、$H^k(M)$ から $\mathrm{Hom}(H^{n-k}(M), \mathbb{Z})$ への同型である)
  - Proof (Proposition 7.2-2 より、$\langle a \cup b, [M] \rangle = \langle b, [M] \cap a \rangle = \langle b, D(a) \rangle$ である)
  - Theorem 7.2-2 (複素射影空間のコホモロジー環：次の環の同型が成り立つ。ここで、$x \in H^2(\mathbb{C}P^n)$ は生成元である。 $H^*(\mathbb{C}P^n) \cong \mathbb{Z}[x] / (x^{n+1})$)
  - Proof ($n$ に関する帰納法で、$x^k$ が $H^{2k}(\mathbb{C}P^n)$ の生成元であること（$0 \le k \le n$）を示す。$n = 1$ は、$\mathbb{C}P^1 = S^2$ による)
  - Example 7.2-3 (複素射影空間のカップ積：(1) $\mathbb{C}P^2$：$H^* = \mathbb{Z}[x]/(x^3)$ で、$x \cup x$ が $H^4$ の生成元である。したがって、$\mathbb{C}P^2$ と、ホモロジー群が同型な $S^2 \vee S^4$（Example 6.4-4）は、ホモトピー同値でない。 (2) $\mathbb{C}P^3$：$1, x, x^2, x^3$ が、$H^0, H^2, H^4, H^6$ の生成元である)
  - Remark (ポアンカレ双対性の仮定：ポアンカレ双対性は、多様体、閉（コンパクト）、向き付けられている、という3つの仮定のうち、どれを外しても、そのままでは成り立ちません)

### §7.3 ユニバーサル係数定理
**内容:** 整係数と一般係数のホモロジー・コホモロジーの関係

- **1. Tor と Ext**
  - Definition 7.3-1 (Tor と Ext：アーベル群 $A, G$ と、$A$ の自由分解 $0 \to F_1 \xrightarrow{f} F_0 \to A \to 0$ に対し、次のアーベル群を、捩れ積（Tor） $\mathrm{Tor}(A, G)$ と、拡大群（Ext） $\mathrm{Ext}(A, G)$ と定める。 $\mathrm{Tor}(A, G) = \ker\bigl(f \otimes 1 : F_1 \otimes G \to F_0 \otimes G\bigr) \mathrm{Ext}(A, G) = \mathrm{coker}\bigl(f^* : \mathrm{Hom}(F_0, G) \to \mathrm{Hom}(F_1, G)\bigr)$)
  - Example 7.3-1 (巡回群の Tor と Ext：$A = \mathbb{Z}/m$ には、自由分解 $0 \to \mathbb{Z} \xrightarrow{m} \mathbb{Z} \to \mathbb{Z}/m \to 0$ がある。$F_1 \otimes G = G$ への $f \otimes 1$ は、$m$ 倍写像なので、$\mathrm{Tor}(\mathbb{Z}/m, G) = \{g \in G : mg = 0\}$ である。また、$\mathrm{Hom}(\mathbb{Z}, G) = G$ で、$f^*$ は $m$ 倍写像なので、$\mathrm{Ext}(\mathbb{Z}/m, G) = G / mG$ である)
  - Lemma 7.3-1 (自由分解のとり方によらないこと：$A$ の2つの自由分解 $0 \to F_1 \xrightarrow{f} F_0 \to A \to 0$ と $0 \to F'_1 \xrightarrow{f'} F'_0 \to A \to 0$ から、同型 $\mathrm{Tor}(A, G) \cong \mathrm{Tor}'(A, G)$ と $\mathrm{Ext}(A, G) \cong \mathrm{Ext}'(A, G)$ が定まる)
  - Proof ($F_0$ が自由なので、$\mathrm{id}_A$ は、$\alpha_0 : F_0 \to F'_0$ に持ち上がり、$\alpha_0 f$ の像が $\ker(F'_0 \to A) = f'(F'_1)$ に入るので、$\alpha_1 : F_1 \to F'_1$ を得る)
  - Proposition 7.3-1 (Tor と Ext の計算：(1) $A$ が自由ならば、$\mathrm{Tor}(A, G) = \mathrm{Ext}(A, G) = 0$ である。 (2) $\mathrm{Tor}(A \oplus A', G) = \mathrm{Tor}(A, G) \oplus \mathrm{Tor}(A', G)$、$\mathrm{Ext}$ も同様である。 (3) $A$ が有限生成ならば、$\mathrm{Ext}(A, \mathbb{Z}) \cong \mathrm{Tors}(A)$ であり、$\mathrm{Tor}(\mathbb{Z}/m, \mathbb{Z}/n) \cong \mathbb{Z}/\gcd(m, n)$ である)
  - Proof ((1) $F_1 = 0$、$F_0 = A$ とおく。(2) 自由分解の直和をとる。(3) 有限生成アーベル群は、自由部分と巡回群の直和なので、(1)(2) から、$A = \mathbb{Z}/m$ の場合に帰着する)

- **2. ユニバーサル係数定理**
  - Definition 7.3-2 (係数つきホモロジー群：アーベル群 $G$ に対し、$H_n(X; G) = H_n(C_*(X) \otimes G)$ を、$G$ 係数の $n$ 次ホモロジー群という)
  - Example 7.3-2 (係数つきホモロジー群の例：1点では、$H_0(\mathrm{pt}; G) = G$、$H_n(\mathrm{pt}; G) = 0$（$n \ge 1$）である。$G = \mathbb{Z}$ のときは、通常のホモロジー群である)
  - Theorem 7.3-1 (コホモロジーのユニバーサル係数定理：すべての空間 $X$、アーベル群 $G$、$n \ge 0$ について、次の短完全系列が存在し、分裂する。 $0 \to \mathrm{Ext}(H_{n-1}(X), G) \to H^n(X; G) \xrightarrow{\ \kappa\ } \mathrm{Hom}(H_n(X), G) \to 0$)
  - Proof (特異チェイン群 $C_n = C_n(X)$ と、サイクル $Z_n$、バウンダリー $B_n$ について、$0 \to Z_n \to C_n \xrightarrow{\partial} B_{n-1} \to 0$ は、$B_{n-1}$ が自由なので分裂する)
  - Theorem 7.3-2 (ホモロジーのユニバーサル係数定理：すべての空間 $X$、アーベル群 $G$、$n \ge 0$ について、次の短完全系列が存在する。 $0 \to H_n(X) \otimes G \to H_n(X; G) \to \mathrm{Tor}(H_{n-1}(X), G) \to 0$)
  - Proof (前の定理と同様に、$0 \to Z_n \to C_n \to B_{n-1} \to 0$ に $- \otimes G$ をとると、分裂しているので、短完全系列である。両端の複体の微分は0なので、長完全系列は、次の形になる)
  - Example 7.3-3 (実射影空間の計算：(1) $H_k(\mathbb{R}P^n) = \mathbb{Z}, \mathbb{Z}/2, 0, \mathbb{Z}/2, \ldots$ から、整係数コホモロジーは、$H^k(\mathbb{R}P^n) = \mathrm{Hom}(H_k, \mathbb{Z}) \oplus \mathrm{Ext}(H_{k-1}, \mathbb{Z})$ で、$k = 0$ と、$k = n$ が奇数のとき $\mathbb{Z}$、$2 \le k \le n$ が偶数のとき $\mathbb{Z}/2$、他は0である。例えば、$\mathbb{R}P^2$ は $\mathbb{Z}, 0, \mathbb{Z}/2$、$\mathbb{R}P^3$ は $\mathbb{Z}, 0, \mathbb{Z}/2, \mathbb{Z}$ である。 (2) $\mathbb{Z}/2$ 係数のホモロジー群は、$H_k(\mathbb{R}P^n; \mathbb{Z}/2) = H_k \otimes \mathbb{Z}/2 \oplus \mathrm{Tor}(H_{k-1}, \mathbb{Z}/2)$ で、$0 \le k \le n$ のすべてで $\mathbb{Z}/2$ である（$k$ が奇数のとき $H_k \otimes \mathbb{Z}/2 = \mathbb{Z}/2$、偶数のとき $\mathrm{Tor}(\mathbb{Z}/2, \mathbb{Z}/2) = \mathbb{Z}/2$）。 (3) レンズ空間 $L(p; q)$：$H_*(L) = \mathbb{Z}, \mathbb{Z}/p, 0, \mathbb{Z}$ から、$H^* = \mathbb{Z}, 0, \mathbb{Z}/p, \mathbb{Z}$ である)
  - Corollary 7.3-1 (有理数係数：$H_n(X)$ が有限生成ならば、$H_n(X; \mathbb{Q}) \cong H_n(X) \otimes \mathbb{Q} \cong \mathbb{Q}^{b_n}$ で、$H^n(X; \mathbb{Q}) \cong \mathrm{Hom}(H_n(X), \mathbb{Q}) \cong \mathbb{Q}^{b_n}$ である)
  - Proof ($\mathbb{Q}$ は、平坦（$- \otimes \mathbb{Q}$ は単射を保つ）なので、$\mathrm{Tor}(A, \mathbb{Q}) = 0$ である)
  - Corollary 7.3-2 (捩れ部分群の双対性：$M$ が、向き付けられた連結な閉 $n$ 次元多様体で、ホモロジー群が有限生成ならば、$0 \le k \le n - 1$ について、次が成り立つ。 $\mathrm{Tors}\, H_k(M) \cong \mathrm{Tors}\, H_{n-k-1}(M)$)
  - Proof (Theorem 7.3-1 より、$H^{k+1}(M) = \mathrm{Hom}(H_{k+1}, \mathbb{Z}) \oplus \mathrm{Ext}(H_k, \mathbb{Z})$ である)
  - Example 7.3-4 (捩れ部分群の双対性の例：(1) 向き付けられた閉3次元多様体では、$k = 2$ として、$\mathrm{Tors}\, H_2 \cong \mathrm{Tors}\, H_0 = 0$ なので、$H_2$ は自由である。$k = 1$ では、$\mathrm{Tors}\, H_1 \cong \mathrm{Tors}\, H_1$ で、自明な条件である。 (2) $\mathbb{R}P^3$：$H_1 = \mathbb{Z}/2$、$H_2 = 0$ で整合する。向き付け不可能な $\mathbb{R}P^2$ では、$H_1 = \mathbb{Z}/2$ が、$H_{2-1-1} = H_0 = \mathbb{Z}$ に対応せず、Corollary 7.3-2 が成り立たない)
  - Remark (ユニバーサル係数定理の見方：2つの定理は、整係数のホモロジー群が、すべての係数のホモロジー・コホモロジーを、決定することを意味します。ただし、分裂は自然ではないので、写像による振る舞い（準同型の対応）は、一般には、完全には決まりません)

### §7.4 キュネットの公式
**内容:** 積空間のホモロジーとコホモロジーの分解、テンソル積との関係

- **1. 代数的キュネットの定理**
  - Definition 7.4-1 (チェイン複体のテンソル積：チェイン複体 $A_*, B_*$ に対し、次のチェイン複体を、テンソル積（tensor product）といい、$A_* \otimes B_*$ と書く。 $(A \otimes B)_n = \bigoplus_{i+j=n} A_i \otimes B_j,\qquad \partial (a \otimes b) = \partial a \otimes b + (-1)^i a \otimes \partial b$ ここで、$a \in A_i$ である)
  - Example 7.4-1 (テンソル積の例：$A$ を、円周の胞体チェイン複体（$A_0 = A_1 = \mathbb{Z}$、$\partial = 0$）とすると、$A \otimes A$ は、$(A \otimes A)_0 = \mathbb{Z}$、$(A \otimes A)_1 = \mathbb{Z}^2$、$(A \otimes A)_2 = \mathbb{Z}$、$\partial = 0$ で、これは、トーラスの胞体チェイン複体と同じである)
  - Theorem 7.4-1 (代数的キュネットの定理：$A_*, B_*$ が、自由アーベル群からなるチェイン複体のとき、すべての $n$ で、次の短完全系列がある。 $0 \to \bigoplus_{i+j=n} H_i(A) \otimes H_j(B) \to H_n(A \otimes B) \to \bigoplus_{i+j=n-1} \mathrm{Tor}(H_i(A), H_j(B)) \to 0$)
  - Proof ($A$ のサイクル $Z_i$、バウンダリー $B_i$ を使い、微分が0のチェイン複体 $Z_*$（$Z_i$ を $i$ 次にもつ）と、$B'_*$（$B_{i-1}$ を $i$ 次にもつ）を考える)
  - Example 7.4-2 (代数的キュネットの定理の確認：Example 7.4-1 の $A \otimes A$ では、$H_*(A) = \mathbb{Z}, \mathbb{Z}$ がともに自由なので、Tor の項が消え、$\displaystyle H_n(A \otimes A) = \bigoplus_{i+j=n} H_i \otimes H_j$ で、$n = 0, 1, 2$ でそれぞれ、$\mathbb{Z}, \mathbb{Z}^2, \mathbb{Z}$ である)

- **2. 積空間のホモロジー群**
  - Theorem 7.4-2 (アイレンベルク＝ジルバーの定理：すべての空間 $X, Y$ に対し、$X, Y$ について自然な鎖ホモトピー同値 $C_*(X \times Y) \to C_*(X) \otimes C_*(Y)$ が存在する)
  - Proof (モデルは、標準単体の積 $\Delta^p \times \Delta^q$ である。この空間は可縮なので、$C_*(\Delta^p \times \Delta^q)$ は無環である)
  - Theorem 7.4-3 (キュネットの公式：すべての空間 $X, Y$ と、すべての $n$ について、次の短完全系列がある。 $0 \to \bigoplus_{i+j=n} H_i(X) \otimes H_j(Y) \to H_n(X \times Y) \to \bigoplus_{i+j=n-1} \mathrm{Tor}(H_i(X), H_j(Y)) \to 0$)
  - Proof ($C_*(X), C_*(Y)$ は、自由アーベル群からなるチェイン複体なので、Theorem 7.4-1 を適用できる。Theorem 7.4-2 により、$H_n(X \times Y) \cong H_n(C_*(X) \otimes C_*(Y))$ である)
  - Example 7.4-3 (キュネットの公式の計算例：(1) 球面の積 $S^m \times S^n$（$m, n \ge 1$）：すべて自由なので、$\displaystyle H_k = \bigoplus_{i+j=k} H_i(S^m) \otimes H_j(S^n)$ で、$m \ne n$ のとき、$H_0, H_m, H_n, H_{m+n}$ が $\mathbb{Z}$ である。$m = n$ のとき、$H_n = \mathbb{Z}^2$ である。 (2) トーラス $T^n = (S^1)^n$：$H_k(T^n) = \mathbb{Z}^{\binom{n}{k}}$ である。 (3) $\mathbb{R}P^2 \times \mathbb{R}P^2$：$H_*(\mathbb{R}P^2) = \mathbb{Z}, \mathbb{Z}/2, 0$ から、$H_1 = \mathbb{Z}/2 \oplus \mathbb{Z}/2$、$H_2 = \mathbb{Z}/2$（$H_1 \otimes H_1$）、$H_3 = \mathrm{Tor}(\mathbb{Z}/2, \mathbb{Z}/2) = \mathbb{Z}/2$、$H_4 = 0$ である)
  - Corollary 7.4-1 (ベッチ数とオイラー標数：$X, Y$ が、ホモロジー群が有限生成で、有限個を除いて0のとき、次が成り立つ。 $b_n(X \times Y) = \sum_{i+j=n} b_i(X)\, b_j(Y),\qquad \chi_H(X \times Y) = \chi_H(X)\, \chi_H(Y)$)
  - Proof (Theorem 7.4-3 で、Tor の項は有限群なので、階数に寄与しない。$\mathrm{rank}(H_i \otimes H_j) = b_i b_j$ である)
  - Corollary 7.4-2 (コホモロジーのキュネット公式：$X, Y$ が、ホモロジー群がすべて有限生成で自由な空間ならば、すべての $n$ で、次が成り立つ。 $H^n(X \times Y) \cong \bigoplus_{i+j=n} H^i(X) \otimes H^j(Y)$)
  - Proof (Theorem 7.4-3 で Tor の項が消え、$H_n(X \times Y) = \bigoplus H_i \otimes H_j$ は有限生成の自由アーベル群である)
  - Example 7.4-4 (トーラスのコホモロジー：トーラス $T^2 = S^1 \times S^1$ では、$H^*(S^1) = \mathbb{Z}, \mathbb{Z}$ から、$H^1(T^2) = H^0 \otimes H^1 \oplus H^1 \otimes H^0 = \mathbb{Z}^2$、$H^2 = H^1 \otimes H^1 = \mathbb{Z}$ である。Theorem 6.4-1 と、群として整合する)
  - Remark (積構造とキュネットの公式：コホモロジーの場合、$H^i(X) \otimes H^j(Y) \to H^{i+j}(X \times Y)$ は、外積（クロス積）$a \times b = \pi_X^* a \cup \pi_Y^* b$ で与えられ、環の同型にもなります)
