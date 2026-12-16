# 3-11: 多重線形代数学I

**前提科目:** 2-1（線形代数学II）、3-9（環論）

---

## Chapter 1: 双対空間と双対性
**テーマ:** 線形形式の空間（線形代数学の復習）

### §1.1 双対基底
**内容:** 双対空間と双対基底を復習し、基底変換のもとでの双対基底の変わり方を調べる

- **1. 双対空間と線形形式**
  - Definition 1.1-1 (双対空間：体 $K$ 上の有限次元ベクトル空間 $V$ から $K$ への線形写像の全体 $V^* = \mathrm{Hom}(V, K)$ を双対空間（dual space）といい、その元を線形形式（linear form）、線形汎関数（linear functional）、余ベクトル（covector）、$1$ 形式（$1$-form）という；2-1 線形代数学II の Definition 4.1-2 の復習)
  - Example 1.1-1 (線形形式の例：$\mathbb{R}^3$ 上の $\varphi(x, y, z) = 2x - y + 3z$；$2$ 次以下の多項式の空間上の $p \mapsto p(1)$ と $p \mapsto \int_0^1 p(t)\,dt$；$p(t) = t^2$ での値 $1$ と $1/3$ を計算)
  - Remark (線形形式の幾何的な見方：$\varphi \neq 0$ の等高面 $\varphi = c$ は平行な超平面の族であり、ベクトルの「目盛り」を読む道具とみなせる)

- **2. 双対基底と次元**
  - Definition 1.1-2 (双対基底：$V$ の基底 $e_1, \ldots, e_n$ に対し、$e^i(e_j) = \delta^i_j$（クロネッカーのデルタ）を満たす $e^1, \ldots, e^n \in V^*$ を双対基底（dual basis）という；線形代数学の記号 $e_i^*$ との対応)
  - Example 1.1-2 (非標準基底の双対基底：$\mathbb{R}^2$ の基底 $v_1 = (1, 1)$、$v_2 = (1, -1)$ に対し $v^1(x, y) = (x + y)/2$、$v^2(x, y) = (x - y)/2$；$v^i(v_j) = \delta^i_j$ を直接確認)
  - Theorem 1.1-1 (双対基底は基底：$e^1, \ldots, e^n$ は $V^*$ の基底で、$\varphi = \sum_i \varphi(e_i) e^i$、$v = \sum_i e^i(v) e_i$；特に $\dim V^* = \dim V$)
  - Proof (両辺を $e_j$ で評価して一致を確かめ生成性を示す；$\sum_i a_i e^i = 0$ を $e_j$ で評価して一次独立性を示す)
  - Example 1.1-3 (双対基底での展開：$\varphi(x, y) = 3x + y$ を Example 1.1-2 の双対基底で展開すると $\varphi(v_1) = 4$、$\varphi(v_2) = 2$ より $\varphi = 4v^1 + 2v^2$；右辺を計算して $3x + y$ に戻ることを確認)

- **3. 基底変換と双対基底**
  - Proposition 1.1-1 (双対基底の変換則：新しい基底を $e'_j = \sum_i P^i{}_j e_i$ とし $Q = P^{-1}$ とおくと $e'^i = \sum_j Q^i{}_j e^j$；ベクトルの成分は $v'^i = \sum_j Q^i{}_j v^j$、線形形式の成分は $\varphi'_j = \sum_i \varphi_i P^i{}_j$ と変わる)
  - Proof ($\sum_k Q^i{}_k e^k$ を $e'_j$ で評価すると $(QP)^i{}_j = \delta^i_j$ となり、双対基底の一意性から従う；成分の式は $v^i = e^i(v)$、$\varphi_j = \varphi(e_j)$ から)
  - Example 1.1-4 (変換則の確認：$P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$、$Q = \frac{1}{2}P$ から Example 1.1-2 の $v^1, v^2$ が再現されること；$\varphi(x, y) = 3x + y$ の成分 $(3, 1)$ が $(3, 1)P = (4, 2)$ に変わり Example 1.1-3 と一致)
  - Remark (反変と共変：ベクトルの成分は $P^{-1}$ で、線形形式の成分は $P$ で変わるので、それぞれ反変（contravariant）・共変（covariant）と呼ばれる；上付き添字と下付き添字はこの区別を表す)

### §1.2 二重双対空間 $V^{**}$
**内容:** 評価写像による $V$ から $V^{**}$ への自然な同型と、「自然」の意味

- **1. 評価写像**
  - Definition 1.2-1 (二重双対空間と評価写像：$V^{**} = (V^*)^*$ を二重双対空間（double dual space）という；$v \in V$ に対し $\mathrm{ev}_v(\varphi) = \varphi(v)$ で $\mathrm{ev}_v \in V^{**}$ を定め、$\iota_V : V \to V^{**}$、$v \mapsto \mathrm{ev}_v$ を評価写像（evaluation map）または自然な埋め込みという；2-1 線形代数学II の Definition 4.4-2 の復習)
  - Example 1.2-1 (評価写像の値：$v = (3, -1) \in \mathbb{R}^2$ に対し $\mathrm{ev}_v(e^1) = 3$、$\mathrm{ev}_v(e^2) = -1$、$\mathrm{ev}_v(2e^1 + 5e^2) = 1$ を計算)
  - Proposition 1.2-1 (評価写像は単射線形写像：$\iota_V$ は線形で、$v \neq 0$ なら $\varphi(v) \neq 0$ となる $\varphi \in V^*$ が存在する)
  - Proof (線形性は定義から；$v \neq 0$ を基底 $v = e_1, e_2, \ldots$ に延長し、$\varphi = e^1$ をとる)

- **2. 有限次元での自然な同型**
  - Theorem 1.2-1 (自然な同型：$V$ が有限次元なら $\iota_V : V \to V^{**}$ は同型であり、$\iota_V(e_i)$ は $e^1, \ldots, e^n$ の双対基底になる)
  - Proof (Proposition 1.2-1 の単射性と $\dim V^{**} = \dim V^* = \dim V$（Theorem 1.1-1）から全射；$\mathrm{ev}_{e_i}(e^j) = \delta^j_i$)
  - Example 1.2-2 (二重双対での成分：Example 1.2-1 の $\mathrm{ev}_v$ を $V^{**}$ の基底 $\mathrm{ev}_{e_1}, \mathrm{ev}_{e_2}$ で表すと $3\,\mathrm{ev}_{e_1} - \mathrm{ev}_{e_2}$ となり、$v$ の成分と一致することを確認)
  - Proposition 1.2-2 (評価写像の自然性：線形写像 $f : V \to W$ に対し $f^{**} \circ \iota_V = \iota_W \circ f$；双対写像は §1.3 で扱うものを先取りして用いる)
  - Proof (両辺を $v \in V$、$\psi \in W^*$ で評価するとどちらも $\psi(f(v))$)
  - Example 1.2-3 ($V \cong V^*$ は自然でない：基底を用いた同型 $e_i \mapsto e^i$ は基底の取り方に依存する；$\mathbb{R}^2$ で基底 $(e_1, e_2)$ と $(2e_1, e_2)$ を比べると、$e_1$ の行き先が $e^1$ と $\frac{1}{4}e^1$ で異なることを計算)
  - Remark (無限次元の場合と圏論：無限次元では $\iota_V$ は全射にならない（例：多項式の空間 $K[x]$）；「自然」という言葉は圏論の自然変換として定式化される)

### §1.3 転置写像
**内容:** 線形写像の双対写像と転置行列、零化空間を通した階数の関係

- **1. 双対写像の定義と性質**
  - Definition 1.3-1 (双対写像：線形写像 $f : V \to W$ に対し $f^* : W^* \to V^*$ を $f^*(\psi) = \psi \circ f$ で定め、双対写像（dual map）、転置写像（transpose）という；記号 $f^*$、${}^t f$、$f^{\mathsf{T}}$；引き戻し（pullback）とも呼ぶ；2-1 線形代数学II の Definition 4.3-1 の復習)
  - Example 1.3-1 (双対写像の計算：$f(x, y) = (x + 2y, 3x + 4y, 5x + 6y)$、$\psi = 2e^1 + e^2 + 3e^3$ のとき $f^*\psi(x, y) = 20x + 26y$ を計算)
  - Proposition 1.3-1 (双対写像の性質：$(af + bg)^* = af^* + bg^*$、$(g \circ f)^* = f^* \circ g^*$、$(\mathrm{id}_V)^* = \mathrm{id}_{V^*}$；$f$ が同型なら $f^*$ も同型で $(f^*)^{-1} = (f^{-1})^*$)
  - Proof (いずれも $\psi$ と $v$ で評価して定義から確かめる；同型の主張は合成の式に $f^{-1}$ を代入する)

- **2. 表現行列と転置行列**
  - Theorem 1.3-1 (双対写像の表現行列：基底 $e_j$、$f_i$ に関する $f$ の表現行列を $A$ とすると、双対基底 $f^i$、$e^j$ に関する $f^*$ の表現行列は転置行列 $A^{\mathsf{T}}$)
  - Proof ($f^*(f^i)$ を $e_k$ で評価すると $f^i(f(e_k)) = a_{ik}$ となり、$f^*(f^i) = \sum_k a_{ik} e^k$)
  - Example 1.3-2 (転置行列による検算：Example 1.3-1 の $A$ について $A^{\mathsf{T}}(2, 1, 3)^{\mathsf{T}} = (20, 26)^{\mathsf{T}}$ を計算し、$f^*\psi = 20e^1 + 26e^2$ と一致することを確認)

- **3. 零化空間と階数**
  - Definition 1.3-2 (零化空間：部分空間 $U \subset V$ に対し $U^0 = \{\varphi \in V^* \mid \varphi(u) = 0 \ (u \in U)\}$ を零化空間（annihilator）という；$U^\perp$ とも書く)
  - Example 1.3-3 (零化空間の計算：$U = \mathrm{span}\{(1, 1, 0)\} \subset \mathbb{R}^3$ に対し $U^0 = \mathrm{span}\{e^1 - e^2, e^3\}$；$\dim U + \dim U^0 = 3$ を確認)
  - Proposition 1.3-2 (零化空間の次元：$\dim U + \dim U^0 = \dim V$)
  - Proof ($U$ の基底を $V$ の基底に延長すると、$U^0$ は双対基底の後半で張られる)
  - Theorem 1.3-2 (双対写像の核と階数：$\ker f^* = (\mathrm{Im}\, f)^0$ であり、$\mathrm{rank}\, f^* = \mathrm{rank}\, f$)
  - Proof ($\psi \circ f = 0$ と $\psi|_{\mathrm{Im} f} = 0$ が同値；次元定理と Proposition 1.3-2 で階数を比較)
  - Corollary 1.3-1 (行階数と列階数：任意の行列 $A$ について $\mathrm{rank}\, A^{\mathsf{T}} = \mathrm{rank}\, A$)
  - Proof (Theorem 1.3-1 と Theorem 1.3-2 を組み合わせる)
  - Example 1.3-4 (核の計算：Example 1.3-1 の $f$ で $\ker f^*$ は $\psi = e^1 - 2e^2 + e^3$ で張られる；$A^{\mathsf{T}}(1, -2, 1)^{\mathsf{T}} = 0$ と $\mathrm{rank}\, A = 2$ を確認)
  - Remark (随伴作用素との関係：内積空間では双対写像は随伴作用素（2-1 線形代数学II Chapter 10）として $V$ 上で実現され、実行列では転置、複素行列では共役転置になる)

---

## Chapter 2: 多重線形写像
**テーマ:** 複数のベクトルを変数とする線形写像

### §2.1 多重線形写像の定義
**内容:** 双線形写像・$n$ 重線形写像の定義と、基底での値による成分表示

- **1. 双線形写像**
  - Definition 2.1-1 (双線形写像：$f : V \times W \to U$ が各変数について線形なとき双線形写像（bilinear map）という；$U = K$ のとき双線形形式（bilinear form）)
  - Example 2.1-1 (双線形写像の例：$\mathbb{R}^n$ の標準内積、行列の積 $(A, B) \mapsto AB$、$\mathbb{R}^3$ のクロス積；クロス積の第 1 変数についての線形性を成分で確認)
  - Example 2.1-2 (双線形でない例と線形でない例：$(v, w) \mapsto v + w$ は双線形でない；$f(x, y) = xy$ は双線形だが $\mathbb{R}^2 \to \mathbb{R}$ の線形写像ではなく、$f(2(1, 1)) = 4 \neq 2f(1, 1)$)
  - Proposition 2.1-1 (双線形形式の行列表示：$K^m \times K^n$ 上の双線形形式は $B(x, y) = x^{\mathsf{T}} A y$（$a_{ij} = B(e_i, f_j)$）と一意に書け、基底を変換行列 $P$、$R$ で取り替えると $A$ は $P^{\mathsf{T}} A R$ に変わる)
  - Proof (両変数を基底で展開して双線形性を使う；新しい基底での値を計算する)
  - Example 2.1-3 (行列表示の計算：$B(x, y) = x_1 y_1 + 2x_1 y_2 - x_2 y_2$ の行列 $\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$；$B((1, 1), (2, 1)) = 3$ を両方の方法で計算)

- **2. $n$ 重線形写像と成分表示**
  - Definition 2.1-2 ($n$ 重線形写像：$f : V_1 \times \cdots \times V_n \to U$ が各変数について線形なとき $n$ 重線形写像（多重線形写像、multilinear map）という；その全体を $L(V_1, \ldots, V_n; U)$ と書く)
  - Example 2.1-4 ($n$ 重線形写像の例：$n$ 次正方行列の列についての行列式（1-1 線形代数学I の Theorem 4.4-2）；スカラー三重積 $u \cdot (v \times w)$ が $3$ 重線形であることを確認)
  - Theorem 2.1-1 (基底での値による決定：各 $V_i$ の基底を固定すると、$n$ 重線形写像は基底の組での値で一意に決まり、その値は任意に指定できる；$\dim L(V_1, \ldots, V_n; U) = \dim V_1 \cdots \dim V_n \cdot \dim U$)
  - Proof (各変数を基底で展開すると値が基底での値の多重線形結合で書ける；逆にその式で定めた写像が多重線形であることを確かめる)
  - Example 2.1-5 ($2$ 次の行列式の復元：$D(e_1, e_1) = D(e_2, e_2) = 0$、$D(e_1, e_2) = 1$、$D(e_2, e_1) = -1$ を満たす双線形形式が $D(v, w) = v_1 w_2 - v_2 w_1$ になることを計算)
  - Remark (双線形写像と線形写像の違い：$V \times W$ の次元は $m + n$ だが、双線形写像を決めるには $mn$ 個の値が必要であり、これがテンソル積を導入する動機になる)

### §2.2 テンソル積の普遍性
**内容:** 双線形写像を線形写像に置き換えるテンソル積を普遍性で定義し、その一意性と帰結を調べる

- **1. 普遍性によるテンソル積の定義**
  - Definition 2.2-1 (テンソル積：ベクトル空間 $T$ と双線形写像 $\otimes : V \times W \to T$ の組で、任意の双線形写像 $f : V \times W \to U$ に対し $f = \tilde{f} \circ \otimes$ を満たす線形写像 $\tilde{f} : T \to U$ がただ一つ存在するものをテンソル積（tensor product）といい、$V \otimes W$ と書く；$v \otimes w$ の形の元を純粋テンソル（pure tensor、分解可能テンソル）という)
  - Example 2.2-1 (行列空間での確認：$(x, y) \mapsto xy^{\mathsf{T}}$ は $K^2 \times K^2 \to M_2(K)$ の双線形写像；双線形形式 $f(x, y) = x_1 y_2 - x_2 y_1$ は線形写像 $\tilde{f}(A) = a_{12} - a_{21}$ を通して $f(x, y) = \tilde{f}(xy^{\mathsf{T}})$ と書けることを計算)
  - Proposition 2.2-1 (数ベクトル空間のテンソル積：$M_{m \times n}(K)$ と $(x, y) \mapsto xy^{\mathsf{T}}$ の組は $K^m$ と $K^n$ のテンソル積である)
  - Proof (行列単位 $E_{ij} = e_i f_j^{\mathsf{T}}$ が基底であることを使い、$\tilde{f}(E_{ij}) = f(e_i, f_j)$ で $\tilde{f}$ を定める；一意性は $E_{ij}$ が純粋テンソルであることから)
  - Theorem 2.2-1 (テンソル積の一意性：$(T, \otimes)$ と $(T', \otimes')$ がともにテンソル積なら、$\otimes' = \Phi \circ \otimes$ を満たす同型 $\Phi : T \to T'$ がただ一つ存在する)
  - Proof (互いの普遍性から $\Phi$、$\Psi$ を作り、$\Psi \circ \Phi$ と $\mathrm{id}_T$ がともに $\otimes$ を $\otimes$ に移すので一意性から等しい)
  - Remark (普遍性で定義する理由：構成の仕方によらず、他の空間への写像のされ方だけで対象を特徴づけられる；この考え方は圏論の普遍性につながる)

- **2. 普遍性の帰結**
  - Proposition 2.2-2 (純粋テンソルによる生成と写像の対応：$V \otimes W$ は純粋テンソルで張られ、$F \mapsto F \circ \otimes$ は線形同型 $\mathrm{Hom}(V \otimes W, U) \cong L(V, W; U)$ を与える)
  - Proof (純粋テンソルの張る部分空間 $T'$ について、商空間 $T/T'$ への射影と零写像がともに $\otimes$ と合成して $0$ になることから一意性で一致；対応の全単射性は普遍性そのもの)
  - Example 2.2-2 (純粋でない元：$M_2(K)$ で純粋テンソル $xy^{\mathsf{T}}$ は階数 $1$ 以下の行列であり、$\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ は行列式が $-2 \neq 0$ なので純粋テンソルでない；ただし $e_1 \otimes (1, 2) + e_2 \otimes (3, 4)$ と純粋テンソルの和に書けることを確認)

- **3. 多重テンソル積**
  - Definition 2.2-2 (多重テンソル積：$n$ 重線形写像 $\otimes : V_1 \times \cdots \times V_n \to T$ で、$n$ 重線形写像に対する同じ普遍性をもつものを $V_1 \otimes \cdots \otimes V_n$ と書く；一意性は Theorem 2.2-1 と同様)
  - Example 2.2-3 ($3$ 階の配列：$K^l \otimes K^m \otimes K^n$ は $l \times m \times n$ 配列の空間で $x \otimes y \otimes z$ の成分は $x_i y_j z_k$；$l = m = n = 2$ のとき次元 $8$ を確認)

### §2.3 テンソル積の構成
**内容:** 自由ベクトル空間の商空間としてテンソル積を構成し、基底・次元と基本的な同型を調べる

- **1. 自由ベクトル空間**
  - Definition 2.3-1 (自由ベクトル空間：集合 $S$ に対し、有限個の点を除いて $0$ になる関数 $S \to K$ の全体 $F(S)$ を自由ベクトル空間（free vector space）という；$s$ で $1$、他で $0$ の関数を $\delta_s$ と書くと $\delta_s$ $(s \in S)$ が基底)
  - Example 2.3-1 (自由ベクトル空間の例：$S = \{a, b, c\}$ なら $F(S) \cong K^3$；$F(\mathbb{R}^2)$ では $\delta_{(1, 0)} + \delta_{(1, 0)} = 2\delta_{(1, 0)} \neq \delta_{(2, 0)}$ であり、$S$ の加法とは無関係)
  - Proposition 2.3-1 (自由ベクトル空間の普遍性：任意の写像 $g : S \to U$ に対し $\tilde{g}(\delta_s) = g(s)$ を満たす線形写像 $\tilde{g} : F(S) \to U$ がただ一つ存在する)
  - Proof ($\delta_s$ が基底であることから、基底の行き先を指定すれば線形写像がただ一つ決まる)

- **2. 商空間としての構成**
  - Definition 2.3-2 (テンソル積の構成：$F(V \times W)$ の中で $\delta_{(v + v', w)} - \delta_{(v, w)} - \delta_{(v', w)}$、$\delta_{(av, w)} - a\delta_{(v, w)}$ と第 2 変数についての同様の元で張られる部分空間を $R$ とし、$V \otimes W = F(V \times W)/R$、$v \otimes w = \delta_{(v, w)} + R$ と定める)
  - Example 2.3-2 (関係式からの計算：$(2v) \otimes w = v \otimes (2w) = 2(v \otimes w)$、$v \otimes 0 = 0$ を $R$ の元を用いて導く)
  - Theorem 2.3-1 (構成の正当性：Definition 2.3-2 の $(V \otimes W, \otimes)$ は Definition 2.2-1 の普遍性を満たす)
  - Proof ($\otimes$ の双線形性は $R$ の定義そのもの；双線形写像 $f$ から Proposition 2.3-1 で $F(V \times W) \to U$ を作り、$R$ 上で $0$ になることから商空間に降ろす（3-9 環論 の Theorem 10.2-1）；一意性は純粋テンソルが生成することから)
  - Remark (多重テンソル積の存在：$F(V_1 \times \cdots \times V_n)$ を各変数の線形性の関係式で割れば同様に構成でき、$n$ 重のテンソル積も存在する)

- **3. 基底と次元**
  - Theorem 2.3-2 (テンソル積の基底：$V$ の基底 $e_1, \ldots, e_m$ と $W$ の基底 $f_1, \ldots, f_n$ に対し、$e_i \otimes f_j$ は $V \otimes W$ の基底；特に $\dim(V \otimes W) = \dim V \cdot \dim W$)
  - Proof (生成性は双線形性による展開；一次独立性は双線形形式 $e^k(v) f^l(w)$ から普遍性で作った線形形式で係数を読み出す)
  - Example 2.3-3 (基底での展開：$\mathbb{R}^2 \otimes \mathbb{R}^3$ で $(e_1 + 2e_2) \otimes (f_1 - f_3) = e_1 \otimes f_1 - e_1 \otimes f_3 + 2e_2 \otimes f_1 - 2e_2 \otimes f_3$ を計算し、係数行列が $(1, 2)^{\mathsf{T}}(1, 0, -1)$ であることを確認)
  - Proposition 2.3-2 (純粋テンソルが $0$ になる条件：$w_1, \ldots, w_r$ が一次独立なら $\sum_j v_j \otimes w_j = 0$ はすべての $v_j = 0$ を意味する；特に $v \otimes w = 0$ と $v = 0$ または $w = 0$ は同値)
  - Proof ($w_j$ を基底に延長し、Theorem 2.3-2 の一次独立性を使う)
  - Example 2.3-4 (純粋でないテンソル：$e_1 \otimes f_1 + e_2 \otimes f_2 \in K^2 \otimes K^2$ が $v \otimes w$ と書けると仮定すると係数行列 $(v_i w_j)$ の階数が $1$ 以下になり、単位行列と矛盾することを確認)

- **4. 基本的な同型と線形写像のテンソル積**
  - Proposition 2.3-3 (テンソル積の自然な同型：$V \otimes W \cong W \otimes V$（$v \otimes w \mapsto w \otimes v$）、$(U \otimes V) \otimes W \cong U \otimes (V \otimes W) \cong U \otimes V \otimes W$、$K \otimes V \cong V$（$a \otimes v \mapsto av$）)
  - Proof (普遍性で双方向の線形写像を作り、純粋テンソル上で互いに逆であることを確かめる；結合律は 3 重線形写像の普遍性を経由する)
  - Definition 2.3-3 (線形写像のテンソル積：線形写像 $f : V \to V'$、$g : W \to W'$ に対し $(f \otimes g)(v \otimes w) = f(v) \otimes g(w)$ を満たす線形写像 $f \otimes g$ を普遍性で定める)
  - Example 2.3-5 (クロネッカー積：基底 $e_1 \otimes f_1, e_1 \otimes f_2, e_2 \otimes f_1, e_2 \otimes f_2$ に関する $f \otimes g$ の表現行列が $A$ と $B$ のクロネッカー積になることを $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$、$B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ で計算)
  - Remark (量子力学との関係：複合系の状態空間はテンソル積で表され、純粋テンソルでない状態が「もつれ（エンタングルメント）」に対応する)

### §2.4 内積と縮約（導入）
**内容:** 双対空間との自然なペアリング、縮約の原型、非退化双線形形式による $V$ と $V^*$ の同一視

- **1. 自然なペアリングと双線形形式**
  - Definition 2.4-1 (自然なペアリング：$\langle \varphi, v \rangle = \varphi(v)$ で定まる双線形形式 $V^* \times V \to K$ を自然なペアリング（natural pairing）という)
  - Example 2.4-1 (成分によるペアリング：$\langle \varphi, v \rangle = \sum_i \varphi_i v^i$ は行ベクトルと列ベクトルの積；$\varphi = (3, 1)$、$v = (2, -1)^{\mathsf{T}}$ で値 $5$)
  - Proposition 2.4-1 (双線形形式とテンソル積：$(\varphi \otimes \psi)(v \otimes w) = \varphi(v)\psi(w)$ により $V^* \otimes W^* \cong (V \otimes W)^* \cong L(V, W; K)$；双線形形式 $B$ は $\sum_{i, j} B(e_i, f_j)\, e^i \otimes f^j$ に対応する)
  - Proof (普遍性で線形写像を作り、基底 $e^i \otimes f^j$ が $(V \otimes W)^*$ の双対基底に移ることを確かめる)
  - Example 2.4-2 (双線形形式のテンソル表示：Example 2.1-3 の $B$ は $e^1 \otimes e^1 + 2e^1 \otimes e^2 - e^2 \otimes e^2$；$B((1, 1), (2, 1)) = 3$ を再計算)

- **2. 縮約の導入**
  - Definition 2.4-2 (縮約：自然なペアリングから普遍性で得られる線形写像 $C : V^* \otimes V \to K$、$C(\varphi \otimes v) = \varphi(v)$ を縮約（contraction）という)
  - Example 2.4-3 (縮約の計算：$T = e^1 \otimes (2e_1 + 3e_2) + e^2 \otimes (e_1 + 4e_2)$ に対し $C(T) = 2 + 4 = 6$；成分 $T_j{}^i$ の対角和になることを確認)
  - Proposition 2.4-2 (縮約の成分表示：$T = \sum_{i, j} T_j{}^i\, e^j \otimes e_i$ なら $C(T) = \sum_i T_i{}^i$ であり、この値は基底の取り方によらない)
  - Proof ($C$ の定義が基底を使っていないことと、$C(e^j \otimes e_i) = \delta^j_i$)
  - Remark (アインシュタインの縮約記法：上下に同じ添字が現れたら和をとる約束で、$C(T) = T_i{}^i$、$\langle \varphi, v \rangle = \varphi_i v^i$ と書く；物理学で広く使われる)

- **3. 非退化双線形形式による同一視**
  - Definition 2.4-3 (非退化双線形形式と添字の下げ：$V$ 上の双線形形式 $g$ が、すべての $w$ で $g(v, w) = 0$ なら $v = 0$ を満たすとき非退化（nondegenerate）という；$v^\flat = g(v, \cdot)$ で定まる $\flat : V \to V^*$ を添字の下げ（index lowering）、フラット写像という)
  - Example 2.4-4 (添字の下げの計算：$\mathbb{R}^2$ 上の $g$ の行列を $\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$ とすると $v = (1, 0)$ に対し $v^\flat = 2e^1 + e^2$；成分は $v_i = \sum_j g_{ij} v^j$)
  - Proposition 2.4-3 (非退化形式による同型：$g$ が対称な非退化双線形形式なら $\flat$ は同型で、その逆写像 $\sharp$（添字の上げ）は逆行列 $(g^{ij})$ で $v^i = \sum_j g^{ij} v_j$ と書ける)
  - Proof (非退化性は $\ker \flat = 0$ と同値で、次元が等しいので同型；成分の式は $v^\flat(e_i)$ を計算する)
  - Example 2.4-5 (内積でない非退化形式：$\mathbb{R}^2$ 上の $\eta(v, w) = v_1 w_1 - v_2 w_2$ は $\eta(v, v) = 0$ となる $v = (1, 1) \neq 0$ をもつが非退化；$v^\flat = e^1 - e^2$ を計算)
  - Remark (標準内積と転置：$\mathbb{R}^n$ の標準内積では $\flat$ は列ベクトルを行ベクトルに移す転置にほかならない；相対性理論のミンコフスキー計量も非退化だが内積ではない)

---

## Chapter 3: テンソル代数
**テーマ:** テンソルの演算体系

### §3.1 $(p, q)$ 型テンソル
**内容:** 反変・共変テンソルの定義、多重線形形式との同一視、成分の変換則とテンソル積

- **1. $(p, q)$ 型テンソルの定義**
  - Definition 3.1-1 ($(p, q)$ 型テンソル：$T^p_q(V) = V^{\otimes p} \otimes (V^*)^{\otimes q}$ の元を $p$ 階反変・$q$ 階共変のテンソル、または $(p, q)$ 型テンソル（tensor of type $(p, q)$）という；$T^0_0 = K$、$T^1_0 = V$、$T^0_1 = V^*$；$\dim T^p_q(V) = n^{p + q}$)
  - Example 3.1-1 (型の例：$\mathbb{R}^2$ で $e_1 \otimes e^2 - 3e_2 \otimes e^1 \in T^1_1$、$e^1 \otimes e^1 + e^2 \otimes e^2 \in T^0_2$；基底の数 $2^2 = 4$ を確認)
  - Proposition 3.1-1 (多重線形形式との同一視：$T^p_q(V)$ は $(V^*)^p \times V^q$ 上の $(p + q)$ 重線形形式の空間と同型で、成分は $T^{i_1 \cdots i_p}{}_{j_1 \cdots j_q} = T(e^{i_1}, \ldots, e^{i_p}, e_{j_1}, \ldots, e_{j_q})$)
  - Proof (純粋テンソル $v_1 \otimes \cdots \otimes \varphi^q$ を $\varphi^1(v_1) \cdots \varphi^q(v_q)$ 型の形式に送る写像を普遍性で作り、基底が基底に移ることを確かめる)
  - Example 3.1-2 (内積と線形写像のテンソル表示：標準内積は成分 $g_{ij} = \delta_{ij}$ の $(0, 2)$ 型テンソル；線形写像 $f$ は $f^i{}_j = e^i(f(e_j))$ を成分とする $(1, 1)$ 型テンソル)
  - Remark (物理での使われ方：相対性理論の計量 $g_{\mu\nu}$ は $(0, 2)$ 型、電磁場テンソル $F_{\mu\nu}$ も $(0, 2)$ 型；型が物理量の変換性を決める)

- **2. 成分の変換則**
  - Theorem 3.1-1 (成分変換則：$e'_j = \sum_i P^i{}_j e_i$、$Q = P^{-1}$ のとき、$(p, q)$ 型テンソルの成分は反変添字ごとに $Q$、共変添字ごとに $P$ を掛けて変わる)
  - Proof (Proposition 1.1-1 で $e'^i$ を $e^j$ で表し、Proposition 3.1-1 の成分の式に多重線形性を使う)
  - Example 3.1-3 (ベクトルと線形形式の成分変換：$P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ で $v = (3, 1)$ の成分は $(2, 1)$、$\varphi = (1, 2)$ の成分は $(3, -1)$；$\varphi(v) = 5$ が両方の基底で一致することを確認)
  - Example 3.1-4 ($2$ 階テンソルの変換：$(1, 1)$ 型は $A' = P^{-1}AP$、$(0, 2)$ 型は $g' = P^{\mathsf{T}} g P$；$g = I$ で $g' = 2I$ を計算)

- **3. テンソルのテンソル積**
  - Definition 3.1-2 (テンソルのテンソル積：$S \in T^p_q$、$T \in T^r_s$ に対し、因子を並べ替えて $S \otimes T \in T^{p + r}_{q + s}$ を定める；成分は $S^{i \cdots}{}_{j \cdots} T^{k \cdots}{}_{l \cdots}$)
  - Example 3.1-5 (ベクトルと線形形式のテンソル積：$v = (1, 2)$、$\varphi = (3, -1)$ で $v \otimes \varphi$ の成分行列は $\begin{pmatrix} 3 & -1 \\ 6 & -2 \end{pmatrix}$ で階数 $1$ であることを確認)

### §3.2 テンソル代数 $T(V)$
**内容:** テンソル空間の直和による結合代数の構造と、その普遍性

- **1. テンソル代数の定義**
  - Definition 3.2-1 (テンソル代数：$V^{\otimes 0} = K$ として $T(V) = \bigoplus_{k \geq 0} V^{\otimes k}$ に、$V^{\otimes k} \times V^{\otimes l} \to V^{\otimes (k + l)}$ のテンソル積を双線形に拡張した乗法を入れたものをテンソル代数（tensor algebra）という；3-9 環論 の Definition 12.3-1 の多元環（代数）であり、$V^{\otimes k}$ の元を $k$ 次の斉次元という)
  - Example 3.2-1 ($1$ 次元の場合：$V = Ke$ なら $V^{\otimes k} = K e^{\otimes k}$ で $T(V) \cong K[x]$；$(1 + e) \otimes (2 - e \otimes e) = 2 + 2e - e^{\otimes 2} - e^{\otimes 3}$ を計算)
  - Proposition 3.2-1 (テンソル代数の構造：$T(V)$ は単位元 $1 \in K$ をもつ結合的な $K$ 上の代数で、次数について $V^{\otimes k} \otimes V^{\otimes l} \subset V^{\otimes (k + l)}$；$\dim V \geq 2$ なら非可換)
  - Proof (乗法の well-defined 性と結合律は Proposition 2.3-3 の結合律から；非可換性は $e_1 \otimes e_2 \neq e_2 \otimes e_1$（Theorem 2.3-2）から)
  - Example 3.2-2 (非可換性の計算：$(e_1 + e_2) \otimes (e_1 - e_2)$ と $(e_1 - e_2) \otimes (e_1 + e_2)$ を展開し、差が $2(e_2 \otimes e_1 - e_1 \otimes e_2) \neq 0$ であることを確認)

- **2. テンソル代数の普遍性**
  - Theorem 3.2-1 (テンソル代数の普遍性：$K$ 上の代数 $A$ と線形写像 $f : V \to A$ に対し、$\tilde{f}|_V = f$ を満たす代数準同型 $\tilde{f} : T(V) \to A$ がただ一つ存在する；$T(V)$ は $V$ 上の自由な結合代数)
  - Proof (各 $k$ について $(v_1, \ldots, v_k) \mapsto f(v_1) \cdots f(v_k)$ が $k$ 重線形なので $V^{\otimes k}$ からの線形写像が定まり、それらの和が準同型；一意性は $T(V)$ が $V$ で生成されることから)
  - Example 3.2-3 (行列への準同型：$f(e_1) = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$、$f(e_2) = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ で定まる $\tilde{f} : T(K^2) \to M_2(K)$ について $\tilde{f}(e_1 \otimes e_1) = O$、$\tilde{f}(e_1 \otimes e_2 - e_2 \otimes e_1) = \mathrm{diag}(1, -1)$ を計算)
  - Example 3.2-4 (非可換多項式環と多項式環：$T(K^n)$ は非可換多項式環 $K\langle x_1, \ldots, x_n \rangle$ と同型；$e_i \otimes e_j - e_j \otimes e_i$ の生成する両側イデアルで割ると多項式環 $K[x_1, \ldots, x_n]$ になることを $n = 2$ の低次の元で確認)
  - Remark (商代数としての構成：多項式環（対称代数）、外積代数（Chapter 4）、クリフォード代数はいずれも $T(V)$ をイデアルで割って得られる；対称代数とクリフォード代数はより進んだ多重線形代数学で扱う)

### §3.3 対称テンソルと交代テンソル
**内容:** 置換の作用による対称化作用素と交代化作用素の定義、対称テンソル・交代テンソルの空間の次元

- **1. 置換の作用**
  - Definition 3.3-1 (置換の作用：$\sigma \in S_k$ に対し $\sigma \cdot (v_1 \otimes \cdots \otimes v_k) = v_{\sigma^{-1}(1)} \otimes \cdots \otimes v_{\sigma^{-1}(k)}$ を満たす線形写像 $V^{\otimes k} \to V^{\otimes k}$ を普遍性で定める；第 $i$ 因子が第 $\sigma(i)$ 位置に移る)
  - Example 3.3-1 (作用の計算：$\sigma = (1\,2\,3)$ に対し $\sigma \cdot (a \otimes b \otimes c) = c \otimes a \otimes b$ を確認)
  - Proposition 3.3-1 (作用の両立性：$\sigma \cdot (\tau \cdot T) = (\sigma\tau) \cdot T$、恒等置換は恒等写像)
  - Proof (純粋テンソル上で添字 $\tau^{-1}(\sigma^{-1}(i)) = (\sigma\tau)^{-1}(i)$ を追う)

- **2. 対称テンソルと対称化**
  - Definition 3.3-2 (対称テンソルと対称化作用素：$K$ の標数を $0$ とする；すべての $\sigma$ で $\sigma \cdot T = T$ となる $T$ を対称テンソル（symmetric tensor）といい、その全体を $S^k(V)$ と書く；$\mathrm{Sym}(T) = \frac{1}{k!}\sum_{\sigma \in S_k} \sigma \cdot T$ を対称化作用素（symmetrizer）という)
  - Example 3.3-2 (対称化の計算：$\mathrm{Sym}(e_1 \otimes e_2) = \frac{1}{2}(e_1 \otimes e_2 + e_2 \otimes e_1)$；$2$ 階の対称テンソルの成分行列は対称行列であることを確認)
  - Proposition 3.3-2 (対称化は射影：$\mathrm{Sym}$ の像は $S^k(V)$ で、$T \in S^k(V)$ なら $\mathrm{Sym}(T) = T$；特に $\mathrm{Sym} \circ \mathrm{Sym} = \mathrm{Sym}$)
  - Proof ($\tau \cdot \mathrm{Sym}(T)$ で $\sigma \mapsto \tau\sigma$ が $S_k$ の全単射であることを使う)

- **3. 交代テンソルと交代化**
  - Definition 3.3-3 (交代テンソルと交代化作用素：すべての $\sigma$ で $\sigma \cdot T = \mathrm{sgn}(\sigma) T$ となる $T$ を交代テンソル（alternating tensor、反対称テンソル）といい、その全体を $A^k(V)$ と書く；$\mathrm{Alt}(T) = \frac{1}{k!}\sum_{\sigma} \mathrm{sgn}(\sigma)\, \sigma \cdot T$ を交代化作用素（alternator）という；符号は 2-8 群論I の Definition 7.1-2)
  - Example 3.3-3 (交代化の計算：$\mathrm{Alt}(e_1 \otimes e_2) = \frac{1}{2}(e_1 \otimes e_2 - e_2 \otimes e_1)$、$\mathrm{Alt}(v \otimes v) = 0$；$2$ 階の交代テンソルの成分行列は交代行列)
  - Proposition 3.3-3 (交代化は射影：$\mathrm{Alt}$ の像は $A^k(V)$ で、$T \in A^k(V)$ なら $\mathrm{Alt}(T) = T$；$v_i = v_j$（$i \neq j$）なら $\mathrm{Alt}(v_1 \otimes \cdots \otimes v_k) = 0$)
  - Proof (符号が準同型であること（2-8 群論I の Theorem 7.1-2）を使い対称化と同様に計算；後半は互換 $(i\,j)$ を掛けて $\mathrm{Alt}(T) = -\mathrm{Alt}(T)$ を導く)

- **4. 次元と分解**
  - Theorem 3.3-1 (対称テンソル・交代テンソルの次元：$\dim V = n$ のとき $\dim S^k(V) = \binom{n + k - 1}{k}$、$\dim A^k(V) = \binom{n}{k}$；単調増加・狭義単調増加な添字の基底テンソルを対称化・交代化したものが基底)
  - Proof (基底テンソル $e_{i_1} \otimes \cdots \otimes e_{i_k}$ への作用は添字の並べ替えであることから、軌道ごとに生成性と一次独立性を示す)
  - Example 3.3-4 ($2$ 階テンソルの分解：$V \otimes V = S^2(V) \oplus A^2(V)$ で次元は $\frac{n(n + 1)}{2} + \frac{n(n - 1)}{2} = n^2$；行列 $\begin{pmatrix} 1 & 2 \\ 4 & 3 \end{pmatrix}$ を対称部分と交代部分に分解)
  - Example 3.3-5 ($3$ 階では分解しない：$n = 2$、$k = 3$ で $\dim S^3 = 4$、$\dim A^3 = 0$ だが $\dim V^{\otimes 3} = 8$ であり、$V^{\otimes 3} \neq S^3(V) \oplus A^3(V)$)
  - Remark (標数の仮定：$\frac{1}{k!}$ を使うので標数 $0$ を仮定した；正標数では対称化が使えない場合があり、外積代数は Chapter 4 のように商として定義するのが一般的)

---

## Chapter 4: 外積代数（Exterior Algebra）
**テーマ:** 交代性の代数、パフィアン

### §4.1 外積（ウェッジ積）
**内容:** 交代多重線形写像と、それを線形化する $k$ 次外積空間とウェッジ積の定義

- **1. 交代多重線形写像**
  - Definition 4.1-1 (交代多重線形写像：$k$ 重線形写像 $f : V^k \to U$ が、ある $i \neq j$ で $v_i = v_j$ ならば $f(v_1, \ldots, v_k) = 0$ を満たすとき交代的（alternating）という)
  - Example 4.1-1 (交代写像の例：$K^n$ の $n$ 個の列ベクトルの行列式；$\mathbb{R}^3$ のクロス積 $v \times v = 0$；スカラー三重積)
  - Proposition 4.1-1 (交代写像の性質：$2$ つの変数の入れ替えで符号が変わり、$f(v_{\sigma(1)}, \ldots, v_{\sigma(k)}) = \mathrm{sgn}(\sigma) f(v_1, \ldots, v_k)$；$v_1, \ldots, v_k$ が一次従属なら値は $0$)
  - Proof ($f(\ldots, v + w, \ldots, v + w, \ldots) = 0$ を展開する；置換は互換の積（2-8 群論I の Proposition 7.1-3）；一次従属なら $1$ つを他の一次結合で書いて展開する)

- **2. $k$ 次外積空間とウェッジ積**
  - Definition 4.1-2 ($k$ 次外積空間とウェッジ積：$V^{\otimes k}$ の中で、ある $i \neq j$ で $v_i = v_j$ となる純粋テンソル $v_1 \otimes \cdots \otimes v_k$ で張られる部分空間を $I^k$ とし、$\Lambda^k V = V^{\otimes k}/I^k$ を $k$ 次外積空間（$k$-th exterior power、$\bigwedge^k V$ とも書く）という；$v_1 \otimes \cdots \otimes v_k$ の剰余類を $v_1 \wedge \cdots \wedge v_k$ と書きウェッジ積（wedge product、外積）という；$\Lambda^0 V = K$、$\Lambda^1 V = V$)
  - Example 4.1-2 (ウェッジ積の計算：$\Lambda^2 \mathbb{R}^3$ で $(e_1 + 2e_2) \wedge (3e_1 - e_3) = -6e_1 \wedge e_2 - e_1 \wedge e_3 - 2e_2 \wedge e_3$ を多重線形性と交代性で計算)
  - Proposition 4.1-2 (ウェッジ積の基本性質：$(v_1, \ldots, v_k) \mapsto v_1 \wedge \cdots \wedge v_k$ は交代 $k$ 重線形写像であり、$v \wedge w = -w \wedge v$、$v_{\sigma(1)} \wedge \cdots \wedge v_{\sigma(k)} = \mathrm{sgn}(\sigma)\, v_1 \wedge \cdots \wedge v_k$、一次従属なら $0$)
  - Proof (多重線形性は $\otimes$ から、交代性は $I^k$ の定義から；残りは Proposition 4.1-1)

- **3. 外積空間の普遍性**
  - Theorem 4.1-1 (外積空間の普遍性：交代 $k$ 重線形写像 $f : V^k \to U$ に対し、$\tilde{f}(v_1 \wedge \cdots \wedge v_k) = f(v_1, \ldots, v_k)$ を満たす線形写像 $\tilde{f} : \Lambda^k V \to U$ がただ一つ存在する)
  - Proof (テンソル積の普遍性で $V^{\otimes k} \to U$ を作ると、交代性から $I^k$ 上で $0$ になり、商空間に降りる；一意性はウェッジ積が $\Lambda^k V$ を生成することから)
  - Example 4.1-3 (クロス積と普遍性：クロス積から線形写像 $\Lambda^2 \mathbb{R}^3 \to \mathbb{R}^3$、$e_1 \wedge e_2 \mapsto e_3$、$e_2 \wedge e_3 \mapsto e_1$、$e_1 \wedge e_3 \mapsto -e_2$ が得られ、Example 4.1-2 の元が $(-2, 1, -6)$ に移ることをクロス積で検算)
  - Remark (ウェッジ積の幾何的意味：$v \wedge w$ は $v, w$ の張る向き付き平行四辺形、$v_1 \wedge \cdots \wedge v_k$ は向き付き平行体を表す；グラスマン（1844 年）の『広延論』に始まる)

### §4.2 外積代数 $\Lambda(V)$
**内容:** グラスマン代数の構成、基底と次元、次数付き可換性

- **1. 外積代数の構成**
  - Definition 4.2-1 (外積代数：$v \otimes v$ $(v \in V)$ で生成される $T(V)$ の両側イデアルを $I$ とし、剰余環 $\Lambda(V) = T(V)/I$（3-9 環論 の Definition 2.3-1）を外積代数（exterior algebra、グラスマン代数）という；$\bigwedge V$、$\Lambda^{\bullet} V$ とも書き、乗法を $\wedge$ で表す)
  - Example 4.2-1 ($2$ 次元の外積代数での計算：$\Lambda(K^2)$ の元 $1 + e_1$ と $e_2 + e_1 \wedge e_2$ の積が $e_2 + 2e_1 \wedge e_2$ になることを計算)
  - Proposition 4.2-1 (次数への分解：$I = \bigoplus_k I^k$ であり、$\Lambda(V) = \bigoplus_k \Lambda^k V$；乗法は $(v_1 \wedge \cdots \wedge v_k) \wedge (w_1 \wedge \cdots \wedge w_l) = v_1 \wedge \cdots \wedge v_k \wedge w_1 \wedge \cdots \wedge w_l$ を満たす)
  - Proof ($I$ の生成元は斉次なので $I$ は斉次成分に分かれる；$v \otimes w + w \otimes v \in I$ を使って等しい因子を隣に移し、$I^k \subset I$ を示す)

- **2. 基底と次元**
  - Lemma 4.2-1 (行列式型の交代形式：$\varphi^1, \ldots, \varphi^k \in V^*$ に対し $D(v_1, \ldots, v_k) = \sum_{\sigma \in S_k} \mathrm{sgn}(\sigma)\, \varphi^{\sigma(1)}(v_1) \cdots \varphi^{\sigma(k)}(v_k)$ は交代 $k$ 重線形形式)
  - Proof (多重線形性は各項から；$v_a = v_b$ のとき $\sigma$ と $\sigma \circ (a\,b)$ の項が打ち消し合う)
  - Theorem 4.2-1 (外積空間の基底と次元：$V$ の基底 $e_1, \ldots, e_n$ に対し $e_{i_1} \wedge \cdots \wedge e_{i_k}$（$i_1 < \cdots < i_k$）は $\Lambda^k V$ の基底；$\dim \Lambda^k V = \binom{n}{k}$、$k > n$ で $\Lambda^k V = 0$、$\dim \Lambda(V) = 2^n$)
  - Proof (生成性は展開と並べ替え；一次独立性は Lemma 4.2-1 と Theorem 4.1-1 で作った線形形式が基底の上で $\delta_{IJ}$ になることから)
  - Example 4.2-2 ($\Lambda(\mathbb{R}^3)$ の基底：次数ごとに $1$；$e_1, e_2, e_3$；$e_1 \wedge e_2, e_1 \wedge e_3, e_2 \wedge e_3$；$e_1 \wedge e_2 \wedge e_3$ の計 $8 = 2^3$ 個)
  - Example 4.2-3 ($2$ 次の小行列式としての係数：$K^3$ で $v \wedge w$ の係数は $v_i w_j - v_j w_i$；$v = (1, 2, 0)$、$w = (0, 1, 3)$ で $v \wedge w = e_1 \wedge e_2 + 3e_1 \wedge e_3 + 6e_2 \wedge e_3$)

- **3. 次数付き可換性**
  - Proposition 4.2-2 (次数付き可換性：$\omega \in \Lambda^k V$、$\eta \in \Lambda^l V$ について $\omega \wedge \eta = (-1)^{kl}\, \eta \wedge \omega$；$k$ が奇数なら $\omega \wedge \omega = 0$)
  - Proof (基底元どうしで、$l$ 個の因子を $k$ 個の因子の前に移すのに $kl$ 回の互換が要る)
  - Example 4.2-4 (偶数次の元の $2$ 乗：$\omega = e_1 \wedge e_2 + e_3 \wedge e_4 \in \Lambda^2 K^4$ で $\omega \wedge \omega = 2e_1 \wedge e_2 \wedge e_3 \wedge e_4$ を計算)
  - Remark (交代テンソルとの関係：標数 $0$ では $\mathrm{Alt}$ が $\Lambda^k V \cong A^k(V)$ を与えるので、外積代数を交代テンソルの空間として実現する流儀もある；物理ではフェルミ粒子を記述するグラスマン変数として現れる)

### §4.3 行列式と外積
**内容:** $n$ 次外積空間を用いた行列式の基底によらない定義と、その基本性質

- **1. 外積空間に誘導される写像と行列式**
  - Definition 4.3-1 (外積空間に誘導される写像：線形写像 $f : V \to W$ に対し $\Lambda^k f(v_1 \wedge \cdots \wedge v_k) = f(v_1) \wedge \cdots \wedge f(v_k)$ を満たす線形写像 $\Lambda^k f : \Lambda^k V \to \Lambda^k W$ を Theorem 4.1-1 で定める)
  - Example 4.3-1 ($2$ 次元での誘導写像：$f(e_1) = ae_1 + ce_2$、$f(e_2) = be_1 + de_2$ なら $\Lambda^2 f(e_1 \wedge e_2) = (ad - bc)\, e_1 \wedge e_2$)
  - Proposition 4.3-1 (関手性：$\Lambda^k(g \circ f) = \Lambda^k g \circ \Lambda^k f$、$\Lambda^k(\mathrm{id}) = \mathrm{id}$)
  - Proof (純粋なウェッジ積の上で両辺を比べる)
  - Definition 4.3-2 (行列式：$\dim V = n$ のとき $\Lambda^n V$ は $1$ 次元なので、$f \in \mathrm{End}(V)$ に対し $\Lambda^n f$ はスカラー倍であり、その倍率を $\det f$ と定める；$f(e_1) \wedge \cdots \wedge f(e_n) = \det f \cdot e_1 \wedge \cdots \wedge e_n$)
  - Example 4.3-2 ($3$ 次の行列式の計算：$f(e_1) = e_1$、$f(e_2) = e_1 + e_2$、$f(e_3) = e_1 + e_2 + e_3$ のとき展開して $\det f = 1$；$f(e_3)$ を $e_1 + 2e_2 + 3e_3$ に変えると $\det f = 3$)

- **2. 行列式の基本性質**
  - Theorem 4.3-1 (行列式の乗法性と可逆性：$\det(g \circ f) = \det g \cdot \det f$、$\det \mathrm{id} = 1$；$f$ が可逆であることと $\det f \neq 0$ は同値で、そのとき $\det f^{-1} = (\det f)^{-1}$)
  - Proof (Proposition 4.3-1 から乗法性；$f$ が単射でなければ $f(e_i)$ が一次従属で $\det f = 0$（Proposition 4.1-2）)
  - Theorem 4.3-2 (ライプニッツの公式：$f$ の表現行列を $A = (a_{ij})$ とすると $\det f = \sum_{\sigma \in S_n} \mathrm{sgn}(\sigma)\, a_{\sigma(1)1} \cdots a_{\sigma(n)n}$；これは基底によらず、$\det A^{\mathsf{T}} = \det A$)
  - Proof ($f(e_1) \wedge \cdots \wedge f(e_n)$ を展開し、同じ基底が $2$ 度現れる項を除いて並べ替える；基底によらないことは定義から；転置は $\sigma \mapsto \sigma^{-1}$ の置き換え)
  - Example 4.3-3 (サラスの方法との一致：$n = 3$ でライプニッツの公式の $6$ 項がサラスの方法の $6$ 項と一致；$A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 1 & 3 \\ 1 & 0 & 1 \end{pmatrix}$ で $\det A = 5$ を計算)
  - Remark (外積による定義の利点：乗法性が $\Lambda^n$ の関手性から一行で従い、余因子展開による証明（1-1 線形代数学I の Theorem 4.4-4）より見通しがよい)

- **3. 小行列式と階数**
  - Proposition 4.3-2 ($\Lambda^k f$ の表現行列：基底 $e_I$（$I$ は $k$ 個の添字の増加列）に関する $\Lambda^k f$ の行列成分は、$A$ の行 $I$・列 $J$ からなる $k$ 次小行列式 $\det A_{I, J}$)
  - Proof ($f(e_{j_1}) \wedge \cdots \wedge f(e_{j_k})$ を展開してライプニッツの公式と同様に整理する)
  - Example 4.3-4 (小行列式の計算：Example 1.3-1 の $f$ で $\Lambda^2 f(e_1 \wedge e_2) = -2e_1 \wedge e_2 - 4e_1 \wedge e_3 - 2e_2 \wedge e_3$ の係数が $2$ 次小行列式であることを確認)
  - Corollary 4.3-1 (階数の特徴づけ：$\mathrm{rank}\, f \geq k$ であることと $\Lambda^k f \neq 0$ は同値；行列の階数は $0$ でない小行列式の最大次数に等しい)
  - Proof (一次独立な $f(e_{j_1}), \ldots, f(e_{j_k})$ があればウェッジ積は $0$ でない（Theorem 4.2-1）；逆に階数が $k$ 未満なら $k$ 個の像は一次従属)

### §4.4 プルバック（引き戻し）
**内容:** 交代形式と $\Lambda^k V^*$ の同一視と、線形写像から誘導される引き戻し

- **1. 交代形式と $\Lambda^k V^*$**
  - Definition 4.4-1 (交代形式：$V$ 上の交代 $k$ 重線形形式を交代 $k$ 形式（alternating $k$-form）といい、その全体を $\mathcal{A}^k(V)$ と書く；$\mathcal{A}^0(V) = K$、$\mathcal{A}^1(V) = V^*$)
  - Example 4.4-1 (交代形式の例：$\mathbb{R}^2$ 上の $\omega(v, w) = v_1 w_2 - v_2 w_1$；$\mathbb{R}^3$ 上の $\omega(u, v, w) = \det(u, v, w)$；$\omega((1, 2), (3, 4)) = -2$ を計算)
  - Theorem 4.4-1 ($\Lambda^k V^*$ と交代形式：$(\varphi^1 \wedge \cdots \wedge \varphi^k)(v_1, \ldots, v_k) = \det(\varphi^i(v_j))$ により線形同型 $\Lambda^k V^* \cong \mathcal{A}^k(V)$ が定まり、$e^I(e_J) = \delta_{IJ}$)
  - Proof (Lemma 4.2-1 で右辺が交代形式になり、$\varphi$ についても交代的なので Theorem 4.1-1 で線形写像が定まる；基底 $e^I$ の像の値から一次独立性、交代形式が増加列 $e_J$ での値で決まることから全射性)
  - Example 4.4-2 (交代形式としての値：$(e^1 \wedge e^3)((1, 2, 0), (0, 1, 3)) = 3$、$(e^1 \wedge e^2)(v, w) = v_1 w_2 - v_2 w_1$ を確認)

- **2. プルバックの定義と性質**
  - Definition 4.4-2 (プルバック：線形写像 $f : V \to W$ に対し、双対写像 $f^* : W^* \to V^*$（Definition 1.3-1）から誘導される $\Lambda^k(f^*) : \Lambda^k W^* \to \Lambda^k V^*$ を $f^*$ と書き、プルバック（pullback、引き戻し）という；$f^*(\psi^1 \wedge \cdots \wedge \psi^k) = f^*\psi^1 \wedge \cdots \wedge f^*\psi^k$)
  - Example 4.4-3 (プルバックの計算：$f(x, y) = (x, y, x + y)$ のとき $f^*e^3 = e^1 + e^2$、$f^*(e^1 \wedge e^3) = e^1 \wedge e^2$、$f^*(e^2 \wedge e^3) = -e^1 \wedge e^2$、$f^*(e^1 \wedge e^2 \wedge e^3) = 0$ を計算)
  - Proposition 4.4-1 (交代形式としてのプルバック：Theorem 4.4-1 の同一視のもとで $(f^*\omega)(v_1, \ldots, v_k) = \omega(f(v_1), \ldots, f(v_k))$)
  - Proof (純粋なウェッジ積で $\det(f^*\psi^i(v_j)) = \det(\psi^i(f(v_j)))$ を比べ、線形性で一般の場合に広げる)
  - Proposition 4.4-2 (プルバックの性質：$f^*(\omega \wedge \eta) = f^*\omega \wedge f^*\eta$、$(g \circ f)^* = f^* \circ g^*$、$\mathrm{id}^* = \mathrm{id}$)
  - Proof (純粋なウェッジ積で確かめる；合成は Proposition 1.3-1 と Proposition 4.3-1)

- **3. プルバックと行列式**
  - Theorem 4.4-2 (最高次形式のプルバック：$f \in \mathrm{End}(V)$、$n = \dim V$ のとき、すべての $\omega \in \Lambda^n V^*$ に対し $f^*\omega = \det f \cdot \omega$)
  - Proof ($f^*$ の表現行列は転置 $A^{\mathsf{T}}$（Theorem 1.3-1）なので $\Lambda^n(f^*)$ の倍率は $\det A^{\mathsf{T}} = \det A$（Theorem 4.3-2）)
  - Example 4.4-4 (行列式との一致：$f(e_1) = 2e_1 + e_2$、$f(e_2) = e_1 + 3e_2$ で $f^*e^1 = 2e^1 + e^2$、$f^*e^2 = e^1 + 3e^2$、$f^*(e^1 \wedge e^2) = 5e^1 \wedge e^2$ と $\det f = 5$ を比較)
  - Remark (微分形式との接続：微分形式の引き戻しは各点でのこの線形代数の操作であり、$n$ 形式の変換則にヤコビ行列式が現れる；微分幾何、多様体論で用いる)

### §4.5 パフィアン
**内容:** 交代行列のパフィアンの定義と行列式との関係

- **1. パフィアンの定義**
  - Definition 4.5-1 (パフィアン：$2m$ 次の交代行列 $A = (a_{ij})$ に対し、次の2形式を対応させる。 $\omega_A = \sum_{i < j} a_{ij}\, e_i \wedge e_j$ $\omega_A$ の $m$ 個の外積は $\wedge^{2m}$ の元なので、定数 $c$ を使って $c\, e_1 \wedge \cdots \wedge e_{2m}$ と書ける。次を満たす数 $\mathrm{Pf}(A)$ を $A$ のパフィアン（Pfaffian）という。 $\frac{1}{m!}\, \omega_A^{\wedge m} = \mathrm{Pf}(A)\, e_1 \wedge \cdots \wedge e_{2m}$)
  - Example 4.5-1 (2次と4次：$m = 1$ では $\mathrm{Pf}(A) = a_{12}$ である。$m = 2$ では、$\omega_A \wedge \omega_A$ の中で、添字が重ならない2項の積だけが残る。符号を整理すると次を得る。 $\mathrm{Pf}(A) = a_{12} a_{34} - a_{13} a_{24} + a_{14} a_{23}$)

- **2. 行列式との関係**
  - Theorem 4.5-1 (変換公式：任意の $2m$ 次行列 $B$ と交代行列 $A$ に対し、次が成り立つ。 $\mathrm{Pf}(B A\, {}^t B) = \det(B)\, \mathrm{Pf}(A)$)
  - Proof ($f_i = B e_i$ とおくと、次が成り立つ)
  - Example 4.5-2 (標準形：$J$ を、$2$ 次の交代行列で $(1,2)$ 成分が $1$ のものを対角に $m$ 個並べた行列とする。$\omega_J = e_1 \wedge e_2 + \cdots + e_{2m-1} \wedge e_{2m}$ である。2形式は互いに可換なので、$\omega_J^{\wedge m} = m!\, e_1 \wedge \cdots \wedge e_{2m}$ となり、$\mathrm{Pf}(J) = 1$ である。$\det J = 1$ である)
  - Theorem 4.5-2 (行列式はパフィアンの2乗：偶数次の交代行列 $A$ について、次が成り立つ。 $\det A = \mathrm{Pf}(A)^2$)
  - Proof (まず $A$ が正則な場合を考える。交代双線形形式 $\beta(x, y) = {}^t x A y$ は非退化である。$\beta(u_1, v_1) = 1$ となる $u_1, v_1$ をとると、この2つが張る空間の $\beta$ に関する直交補空間は2次元少なく、$\beta$ はそこでも非退化である)
  - Corollary 4.5-1 (シンプレクティック行列の行列式：${}^t M J M = J$ を満たす行列 $M$ の行列式は $1$ である)
  - Proof (Theorem 4.5-1 を $B = {}^t M$、$A = J$ に使うと $\mathrm{Pf}({}^t M J M) = \det M \cdot \mathrm{Pf}(J)$ である。左辺は $\mathrm{Pf}(J) = 1$ なので、$\det M = 1$ となる)
  - Remark (幾何と数え上げに現れるパフィアン：非退化な交代形式は、解析力学の相空間の構造（シンプレクティック形式）を与えます。曲率の2形式のパフィアンは、ガウス＝ボンネの定理を高次元に拡張する公式に現れます。組合せ論では、平面グラフの完全マッチングの個数をパフィアンで計算する方法が知られています)

---

## Chapter 5: 向きと体積形式
**テーマ:** 幾何学的応用

### §5.1 ベクトル空間の向き
**内容:** 変換行列の行列式の符号による向き付けと、向きを保つ線形写像

- **1. 向きの定義**
  - Definition 5.1-1 (同じ向きの基底：実ベクトル空間 $V$（$n = \dim V \geq 1$）の順序付き基底 $(v_i)$、$(w_i)$ について、変換行列 $P$（$w_j = \sum_i P^i{}_j v_i$）が $\det P > 0$ を満たすとき同じ向き（same orientation）という)
  - Example 5.1-1 (向きの比較：$\mathbb{R}^2$ で $(e_2, e_1)$ は $\det P = -1$、$(e_1 + e_2, e_1 - e_2)$ は $\det P = -2$ で $(e_1, e_2)$ と逆向き；$(e_1 + e_2, -e_1 + e_2)$ は $\det P = 2$ で同じ向き)
  - Proposition 5.1-1 (向きの同値類：「同じ向き」は同値関係で、同値類はちょうど $2$ つ)
  - Proof (変換行列の積と逆行列（Theorem 4.3-1）で同値関係を確かめる；$v_1$ を $-v_1$ に替えた基底が別の類を代表し、任意の基底はどちらかと同じ向き)
  - Definition 5.1-2 (向き：同値類の一方を選ぶことを向き付け（orientation）といい、向きを選んだ空間を向き付けられたベクトル空間（oriented vector space）という；選んだ類の基底を正の基底、他方を負の基底という；$\mathbb{R}^n$ の標準的な向きは $(e_1, \ldots, e_n)$ の類)
  - Example 5.1-2 ($\mathbb{R}^3$ の正の基底：$(e_2, e_1, e_3)$ は負、巡回的に並べた $(e_2, e_3, e_1)$ は正であることを置換の符号で確認)

- **2. 外積による向きの記述**
  - Proposition 5.1-2 (向きとウェッジ積：$w_1 \wedge \cdots \wedge w_n = \det P \cdot v_1 \wedge \cdots \wedge v_n$ であり、$(v_i)$ と $(w_i)$ が同じ向きであることは、ウェッジ積が正の数倍であることと同値)
  - Proof ($v_i \mapsto w_i$ で定まる線形写像の行列式が $\det P$ であること（Definition 4.3-2）)
  - Example 5.1-3 (ウェッジ積による向きの判定：$(e_1 + 2e_2) \wedge (3e_1 + 4e_2) = -2e_1 \wedge e_2$ なので基底 $((1, 2), (3, 4))$ は負の基底)

- **3. 向きを保つ線形写像**
  - Definition 5.1-3 (向きを保つ写像：向き付けられた空間の間の同型 $f$ が正の基底を正の基底に移すとき向きを保つ（orientation-preserving）、負の基底に移すとき向きを反転する（orientation-reversing）という)
  - Example 5.1-4 (向きの保存と反転：$\mathbb{R}^2$ の回転は向きを保ち、$x$ 軸に関する鏡映は反転；$-\mathrm{id}_{\mathbb{R}^n}$ は $n$ が偶数のときだけ向きを保つ)
  - Proposition 5.1-3 (行列式による判定：$f \in GL(V)$ が向きを保つことと $\det f > 0$ は同値で、どちらの向きを選んでも結論は同じ)
  - Proof (正の基底の像との変換行列が $f$ の表現行列であることから)
  - Remark (右手系と鏡像：右手系・左手系の区別は向きの選択であり、分子の鏡像異性（キラリティ）もこの区別で記述される)

### §5.2 体積形式
**内容:** 最高次の非退化な交代形式としての体積形式と、行列式による体積の変換則

- **1. 体積形式の定義**
  - Definition 5.2-1 (体積形式：$n$ 次元実ベクトル空間 $V$ について、$0$ でない $\Omega \in \Lambda^n V^*$（Theorem 4.4-1 により $0$ でない交代 $n$ 形式）を体積形式（volume form）という)
  - Example 5.2-1 ($\mathbb{R}^3$ の体積形式：$\Omega = e^1 \wedge e^2 \wedge e^3$ は $\Omega(v_1, v_2, v_3) = \det(v_1, v_2, v_3)$；$\Omega((1, 1, 0), (0, 1, 1), (1, 0, 1)) = 2$ を計算)
  - Proposition 5.2-1 (体積形式の基本性質：$\Omega(w_1, \ldots, w_n) = \det P \cdot \Omega(v_1, \ldots, v_n)$；$\Omega(v_1, \ldots, v_n) \neq 0$ と $(v_i)$ が基底であることは同値；$2$ つの体積形式は $0$ でないスカラー倍の違いしかない)
  - Proof (Proposition 4.4-1 と Theorem 4.4-2 を変換写像に適用；$\dim \Lambda^n V^* = 1$)

- **2. 体積形式と向き**
  - Proposition 5.2-2 (体積形式の定める向き：$\Omega(v_1, \ldots, v_n) > 0$ となる基底の全体は向きの同値類の一つであり、$\Omega' = c\Omega$ が同じ向きを定めることと $c > 0$ は同値)
  - Proof (Proposition 5.2-1 の変換式で $\det P$ の符号を比べる)
  - Example 5.2-2 (逆の向きを定める体積形式：$\Omega = -e^1 \wedge e^2$ は $\Omega(e_2, e_1) = 1 > 0$ なので標準と逆の向きを定める)

- **3. 平行体の体積と変換則**
  - Definition 5.2-2 (平行体と体積：$\{\sum_i t_i v_i \mid 0 \leq t_i \leq 1\}$ を $v_1, \ldots, v_n$ の張る平行体（parallelepiped）という；$\Omega$ を固定し、$\Omega(v_1, \ldots, v_n)$ を符号付き体積、その絶対値を体積と定める)
  - Example 5.2-3 (平行四辺形の面積：$\Omega = e^1 \wedge e^2$ で $v = (3, 1)$、$w = (1, 2)$ の張る平行四辺形の面積 $5$ を計算)
  - Theorem 5.2-1 (体積の変換則：$f \in \mathrm{End}(V)$ について $\Omega(f(v_1), \ldots, f(v_n)) = \det f \cdot \Omega(v_1, \ldots, v_n)$；したがって $f$ は体積を $|\det f|$ 倍する)
  - Proof (Proposition 4.4-1 と Theorem 4.4-2)
  - Example 5.2-4 (変換による面積の変化：$\mathrm{diag}(2, 3)$ は単位正方形を面積 $6$ の長方形に移す；せん断 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ は $\det = 1$ で面積を保つことを確認)
  - Remark (重積分の変数変換との関係：重積分の変数変換公式に現れる $|\det J|$（微分積分学）はこの変換則の局所版であり、ルベーグ測度の線形変換による変化（測度論）とも一致する)

### §5.3 内積空間の体積
**内容:** 計量から定まる体積形式とグラム行列式による $k$ 次元体積の計算

- **1. 計量から定まる体積形式**
  - Theorem 5.3-1 (計量体積形式：向き付けられた $n$ 次元実内積空間には、すべての正の正規直交基底で値 $1$ をとる体積形式 $\Omega_g$ がただ一つ存在し、正の正規直交基底 $e_i$ について $\Omega_g = e^1 \wedge \cdots \wedge e^n$)
  - Proof (正の正規直交基底の間の変換行列は直交行列で行列式は $\pm 1$、向きの条件から $1$；Proposition 5.2-1 を使う)
  - Example 5.3-1 (回転した基底での確認：$\mathbb{R}^2$ の正規直交基底 $(\cos\theta, \sin\theta)$、$(-\sin\theta, \cos\theta)$ で $\Omega_g$ の値が $\cos^2\theta + \sin^2\theta = 1$)

- **2. グラム行列とグラム行列式**
  - Definition 5.3-1 (グラム行列：$v_1, \ldots, v_k$ に対し $G(v_1, \ldots, v_k) = (\langle v_i, v_j \rangle)$ をグラム行列（Gram matrix）、その行列式をグラム行列式（グラミアン、Gramian）という)
  - Example 5.3-2 (グラム行列の計算：$v_1 = (1, 1, 0)$、$v_2 = (0, 1, 1)$ で $G = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$、$\det G = 3$)
  - Theorem 5.3-2 (グラム行列式と体積形式：$\Omega_g(v_1, \ldots, v_n)^2 = \det G(v_1, \ldots, v_n)$；任意の正の基底 $b_i$ について $\Omega_g = \sqrt{\det(g_{ij})}\, b^1 \wedge \cdots \wedge b^n$（$g_{ij} = \langle b_i, b_j \rangle$）)
  - Proof (正規直交基底での成分の行列 $A$ について $G = A^{\mathsf{T}} A$、$\Omega_g(v_1, \ldots, v_n) = \det A$)
  - Example 5.3-3 (斜交基底での体積形式：$b_1 = (1, 0)$、$b_2 = (1, 1)$ で $\det(g_{ij}) = 1$ となり $\Omega_g = b^1 \wedge b^2$；$\Omega_g(b_1, b_2) = 1$ を行列式で検算)

- **3. $k$ 次元体積と一次独立性**
  - Definition 5.3-2 ($k$ 次元体積：$v_1, \ldots, v_k$ の張る平行体の $k$ 次元体積を $\mathrm{vol}_k(v_1, \ldots, v_k) = \sqrt{\det G(v_1, \ldots, v_k)}$ と定める；一次独立なとき張る部分空間に誘導される内積での体積に一致する（Theorem 5.3-2）)
  - Example 5.3-4 ($\mathbb{R}^3$ の平行四辺形の面積：$u = (1, 2, 2)$、$v = (2, 0, 1)$ で $\det G = 29$、面積 $\sqrt{29}$；クロス積 $u \times v = (2, 3, -4)$ の長さと一致を確認)
  - Proposition 5.3-1 (グラム行列式の符号：$\det G(v_1, \ldots, v_k) \geq 0$ であり、等号は $v_1, \ldots, v_k$ が一次従属のときに限る)
  - Proof (正規直交基底での成分を並べた行列 $B$ で $G = B^{\mathsf{T}} B$ と書くと $x^{\mathsf{T}} G x = \|Bx\|^2$；$G$ は半正定値で固有値が非負；$\det G = 0$ と $Bx = 0$ となる $x \neq 0$ の存在が同値)
  - Example 5.3-5 (一次従属な場合：$v_1 = (1, 1, 0)$、$v_2 = (0, 1, 1)$、$v_3 = (1, 2, 1)$ で $\det G = 0$ を計算し、$v_3 = v_1 + v_2$ と照合)
  - Remark (曲面積と体積要素：曲面積の公式 $\sqrt{EG - F^2}$（ベクトル解析）やリーマン多様体の体積要素 $\sqrt{\det g}$（微分幾何）はグラム行列式の局所版である)

---

## Chapter 6: テンソルとしての行列と縮約
**テーマ:** 線形代数の再解釈とコントラクション

### §6.1 線形写像と $(1,1)$ 型テンソルの同一視
**内容:** $\mathrm{Hom}(V, W) \cong V^* \otimes W$ の自然な同型と、行列の積・恒等写像のテンソルとしての表示

- **1. 自然な同型 $\mathrm{Hom}(V, W) \cong V^* \otimes W$**
  - Theorem 6.1-1 (線形写像とテンソル積：$\Phi(\varphi \otimes w)(v) = \varphi(v) w$ を満たす線形写像 $\Phi : V^* \otimes W \to \mathrm{Hom}(V, W)$ は同型であり、基底の選択によらずに定まる)
  - Proof (普遍性で $\Phi$ を定め、基底 $e^j \otimes f_i$ が行列単位に対応する写像に移ることから同型)
  - Example 6.1-1 (行列のテンソル表示：Example 1.3-1 の $f$ は $\sum_{i, j} a_{ij}\, e^j \otimes f_i$ に対応；$e^1 \otimes f_1$ は $v \mapsto v^1 f_1$ であることを確認)
  - Proposition 6.1-1 (階数とテンソルの階数：$\Phi(T)$ の階数は $T$ を純粋テンソルの和で書くときに必要な最小の項数に等しい；特に階数 $1$ 以下の写像は純粋テンソル)
  - Proof ($r$ 項の和なら像は $r$ 個の $w$ で張られる；逆に像の基底 $w_1, \ldots, w_r$ で $f(v) = \sum_k \varphi^k(v) w_k$ と書く)
  - Example 6.1-2 (階数 $1$ の行列：$\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ は $(e^1 + 2e^2) \otimes (f_1 + 2f_2)$ に対応することを成分で確認)

- **2. 自己準同型と $(1,1)$ 型テンソル**
  - Corollary 6.1-1 (自己準同型の空間：$\mathrm{End}(V) \cong V^* \otimes V \cong V \otimes V^* = T^1_1(V)$；$f$ の成分 $f^i{}_j = e^i(f(e_j))$ は表現行列の成分で、恒等写像は基底によらない元 $\sum_i e_i \otimes e^i$ に対応する)
  - Proof (Theorem 6.1-1 と Proposition 2.3-3 の交換同型；恒等写像は $v = \sum_i e^i(v) e_i$（Theorem 1.1-1）)
  - Example 6.1-3 (恒等写像のテンソル：Example 1.1-2 の基底で $v_1 \otimes v^1 + v_2 \otimes v^2 = e_1 \otimes e^1 + e_2 \otimes e^2$ を展開して確認)
  - Proposition 6.1-2 (合成と縮約：$W \otimes V^*$ の表示で $(w \otimes \varphi) \circ (v \otimes \psi) = \varphi(v)\, w \otimes \psi$；成分では行列の積 $\sum_k A^i{}_k B^k{}_j$)
  - Proof (両辺を $u$ に作用させる；成分の式は基底で展開する)
  - Example 6.1-4 (合成の計算：$(e_1 \otimes e^2) \circ (e_2 \otimes e^1) = e_1 \otimes e^1$ と $(e_2 \otimes e^1) \circ (e_1 \otimes e^2) = e_2 \otimes e^2$ が行列単位の積 $E_{12}E_{21} = E_{11}$、$E_{21}E_{12} = E_{22}$ に対応することを確認)
  - Remark (ディラックの記法：量子力学では $w \otimes \varphi$ を $|w\rangle\langle\varphi|$ と書き、合成の規則 $|w\rangle\langle\varphi|v\rangle\langle\psi|$ が Proposition 6.1-2 にあたる)

### §6.2 トレースの不変性
**内容:** 縮約による基底に依存しないトレースの定義と、その性質・固有値との関係

- **1. 基底によらないトレースの定義**
  - Definition 6.2-1 (トレース：Theorem 6.1-1 の同型 $\mathrm{End}(V) \cong V^* \otimes V$ と縮約 $C$（Definition 2.4-2）の合成を $\mathrm{tr} : \mathrm{End}(V) \to K$ と書き、トレース（trace、跡）という；$\mathrm{tr}(\Phi(\varphi \otimes v)) = \varphi(v)$)
  - Example 6.2-1 (階数 $1$ の写像のトレース：$f(x) = \varphi(x) v$、$\varphi = e^1 + 2e^2$、$v = (1, 2)$ で $\mathrm{tr} f = \varphi(v) = 5$；行列 $\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ の対角和 $5$ と一致)
  - Theorem 6.2-1 (トレースの計算と基底不変性：任意の基底について $\mathrm{tr} f = \sum_i e^i(f(e_i)) = \sum_i a_{ii}$；特に $\mathrm{tr}(P^{-1}AP) = \mathrm{tr} A$)
  - Proof (Corollary 6.1-1 で $f = \sum a_{ij} e^j \otimes e_i$ と書き縮約を計算；定義が基底によらないので不変性が従う)
  - Example 6.2-2 (基底変換による検算：$A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$、$P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ で $P^{-1}AP$ を計算しトレース $5$ を確認)

- **2. トレースの性質**
  - Proposition 6.2-1 (トレースの性質：$\mathrm{tr}$ は線形；$f : V \to W$、$g : W \to V$ に対し $\mathrm{tr}(g \circ f) = \mathrm{tr}(f \circ g)$；$\mathrm{tr}\, \mathrm{id}_V = \dim V$)
  - Proof (純粋テンソルに対応する写像で両辺がともに $\varphi(v)\psi(w)$ になり、双線形性で一般化)
  - Example 6.2-3 (大きさの違う行列での確認：$2 \times 3$ 行列 $A$ と $3 \times 2$ 行列 $B$ で $\mathrm{tr}(AB) = \mathrm{tr}(BA)$ を計算)
  - Example 6.2-4 (巡回でない入れ替えの反例：$A = E_{12}$、$B = E_{21}$、$C = E_{11}$ で $\mathrm{tr}(ABC) = 1$、$\mathrm{tr}(BAC) = 0$)

- **3. トレースと固有値**
  - Proposition 6.2-2 (固有多項式の係数：$\det(x\,\mathrm{id} - f) = x^n - (\mathrm{tr} f) x^{n - 1} + \cdots + (-1)^n \det f$；$K = \mathbb{C}$ ならトレースは重複を込めた固有値の和、行列式は積)
  - Proof (ライプニッツの公式（Theorem 4.3-2）で $x^{n - 1}$ の項に寄与するのは恒等置換だけ；$\mathbb{C}$ 上で一次式に分解して係数を比較)
  - Example 6.2-5 (固有値との照合：$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ の固有多項式 $x^2 - 4x + 3$、固有値 $1, 3$ で和 $4 = \mathrm{tr} A$、積 $3 = \det A$)
  - Remark (トレースの応用：トレースが $0$ の行列全体は交換子 $AB - BA$ の像としてリー代数 $\mathfrak{sl}_n$ をなし、表現論では表現の指標がトレースで定義される)

### §6.3 縮約（コントラクション）
**内容:** 一般の $(p, q)$ 型テンソルの縮約と、その応用

- **1. 縮約の定義と成分表示**
  - Definition 6.3-1 (縮約：$1 \leq a \leq p$、$1 \leq b \leq q$ に対し、第 $a$ 反変因子と第 $b$ 共変因子をペアリングする線形写像 $C^a_b : T^p_q(V) \to T^{p - 1}_{q - 1}(V)$ を普遍性で定め、縮約（contraction）という)
  - Example 6.3-1 ($(1, 1)$ 型の縮約：$C^1_1(v \otimes \varphi) = \varphi(v)$ は Corollary 6.1-1 の同一視でトレースにあたることを $A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$ で確認)
  - Proposition 6.3-1 (縮約の成分表示：$C^a_b T$ の成分は $T$ の第 $a$ 反変添字と第 $b$ 共変添字に同じ $k$ を入れて $k$ について和をとったもので、基底の取り方によらない)
  - Proof (基底テンソル上で $e^{j_b}(e_{i_a}) = \delta^{j_b}_{i_a}$ を計算；不変性は定義が基底を使わないことから)
  - Example 6.3-2 (縮約の位置による違い：$T = e_1 \otimes e_1 \otimes e^1 + e_1 \otimes e_2 \otimes e^2 + 2e_2 \otimes e_1 \otimes e^2 \in T^2_1$ で $C^1_1 T = 3e_1$、$C^2_1 T = 2e_1$ を計算)

- **2. 縮約の応用**
  - Example 6.3-3 (写像の作用と合成：$f \in T^1_1$ と $v$ で $C^2_1(f \otimes v) = f(v)$；$f \otimes g \in T^2_2$ の縮約が合成 $f \circ g$ の行列成分 $\sum_k A^i{}_k B^k{}_j$ を与えることを確認)
  - Example 6.3-4 (添字の下げと内積：$g \in T^0_2$ と $v$ で $C^1_1(g \otimes v)$ が $v^\flat$ を与える；$g = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$、$v = (1, 0)$ で $(2, 1)$、さらに縮約して $g(v, v) = 2$)
  - Proposition 6.3-2 (全縮約の不変性：$\varphi \in V^*$、$v \in V$、$A \in T^1_1(V)$ から縮約で作ったスカラー $\varphi(v)$、$\mathrm{tr} A$、$\varphi(A v)$ は基底によらない；成分で $\sum_i \varphi_i v^i$、$\sum_i A^i{}_i$、$\sum_{i, j} \varphi_i A^i{}_j v^j$ と書ける)
  - Proof (いずれも縮約の合成で書けることから Proposition 6.3-1 を適用)
  - Example 6.3-5 (不変量の検算：$\varphi = (1, 2)$、$A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$、$v = (1, 1)$ で $\varphi(Av) = 10$ を計算し、$P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ の基底でも同じ値になることを確認)
  - Remark (幾何学と物理での縮約：リッチテンソル $R_{ij}$ を計量の逆 $g^{ij}$ と縮約するとスカラー曲率 $R = g^{ij} R_{ij}$ が得られる（微分幾何）；電磁場の不変量 $F_{\mu\nu}F^{\mu\nu}$ も縮約で作られる)
