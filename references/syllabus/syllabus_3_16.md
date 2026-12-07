# 3-16: 圏論

**前提科目:** 3-9（環論）、3-13（位相幾何学）

---

## Chapter 1: 圏の定義
**テーマ:** 数学のさまざまな分野を統一的に捉える枠組み

### §1.1 圏の公理
**内容:** 対象と射からなる圏の定義および結合律・単位律

- **1. 圏の定義**
  - Definition 1.1-1 (圏：圏（category） $\mathcal{C}$ は、次のデータからなる。 対象（object）の集まり $\mathrm{Ob}(\mathcal{C})$； 対象 $A, B$ ごとの射（morphism、arrow）の集合 $\mathrm{Hom}_{\mathcal{C}}(A, B)$（$\mathrm{Hom}(A, B)$、$\mathcal{C}(A, B)$ とも書く）； 対象 $A, B, C$ ごとの合成（composition）。射 $f \in \mathrm{Hom}(A, B)$、$g \in \mathrm{Hom}(B, C)$ に射 $g \circ f \in \mathrm{Hom}(A, C)$（$gf$ とも書く）を対応させる； 対象 $A$ ごとの恒等射（identity morphism） $\mathrm{id}_A \in \mathrm{Hom}(A, A)$（$1_A$ とも書く）； 射 $f \in \mathrm{Hom}(A, B)$ を $f \colon A \to B$ と書き、$A$ を始域（domain、source）、$B$ を終域（codomain、target）という。異なる組 $(A, B)$ の射の集合は交わらないとする。これらは次の2つの公理を満たす。 (1) 結合律：合成できる任意の射 $f, g, h$ について次が成り立つ。 $(h \circ g) \circ f = h \circ (g \circ f)$ (2) 単位律：任意の射 $f \colon A \to B$ について次が成り立つ。 $\mathrm{id}_B \circ f = f = f \circ \mathrm{id}_A$)
  - Example 1.1-1 (集合の圏：すべての集合を対象とし、写像を射とし、写像の合成と恒等写像を用いると圏になる。これを集合の圏（category of sets） $\mathbf{Set}$ という。$f \colon A \to B$、$g \colon B \to C$、$h \colon C \to D$ と $a \in A$ について、$((h \circ g) \circ f)(a)$ と $(h \circ (g \circ f))(a)$ はともに $h(g(f(a)))$ である。単位律は $\mathrm{id}_B(f(a)) = f(a) = f(\mathrm{id}_A(a))$ から従う)
  - Example 1.1-2 (モノイドは対象が1つの圏：モノイド（monoid）とは、結合法則を満たす演算と単位元をもつ集合である。モノイド $M$ に対し、対象をただ1つの記号 $\ast$、射の集合を $\mathrm{Hom}(\ast, \ast) = M$、合成を $M$ の演算、恒等射を単位元とすると圏になる。圏の公理は、モノイドの公理そのものである。この圏を $\mathbf{B}M$ と書く)

- **2. 恒等射の一意性と圏の大きさ**
  - Proposition 1.1-1 (恒等射の一意性：対象 $A$ の射 $e \colon A \to A$ が、任意の射 $f \colon A \to B$ について $f \circ e = f$ を満たすならば、次が成り立つ。 $e = \mathrm{id}_A$)
  - Proof ($B = A$、$f = \mathrm{id}_A$ とすると $\mathrm{id}_A \circ e = \mathrm{id}_A$ である。一方、単位律により $\mathrm{id}_A \circ e = e$ である。よって $e = \mathrm{id}_A$ である)
  - Definition 1.1-2 (小圏：対象の全体 $\mathrm{Ob}(\mathcal{C})$ が集合である圏を小圏（small category）という。小圏でない圏を大きな圏（large category）という)
  - Example 1.1-3 (小圏と大きな圏：$\mathbf{B}M$ は対象が1つなので小圏である。$\mathbf{Set}$ は、対象の全体が集合でないので大きな圏である。ただし、集合 $A, B$ の間の写像の全体は集合なので、Definition 1.1-1 の要請は満たしている)
  - Remark (局所小圏という言い方：文献によっては、射の全体 $\mathrm{Hom}(A, B)$ が集合でない場合も圏と呼び、集合になるものを局所小圏（locally small category）と呼びます)

### §1.2 圏の例
**内容:** 集合・群・位相空間・ベクトル空間など既知の構造の圏論的解釈

- **1. 構造をもつ集合の圏**
  - Example 1.2-1 (代数系の圏：次はすべて圏である。 $\mathbf{Grp}$：群と群準同型； $\mathbf{Ab}$：アーベル群と群準同型； $\mathbf{Ring}$：単位元をもつ環と、単位元を保つ環準同型； $\mathbf{CRing}$：可換環と環準同型； $R\text{-}\mathbf{Mod}$：環 $R$ 上の左加群と加群準同型； $\mathbf{Vect}_k$：体 $k$ 上のベクトル空間と線形写像； たとえば群準同型 $f \colon G \to H$、$g \colon H \to K$ について、$g(f(xy)) = g(f(x)) g(f(y))$ なので $g \circ f$ も群準同型である)
  - Example 1.2-2 (位相空間の圏：位相空間と連続写像は圏 $\mathbf{Top}$ をなす。連続写像の合成と恒等写像は連続だからである。位相空間 $X$ と点 $x_0 \in X$ の組を基点付き空間（pointed space）という。基点付き空間と、基点を基点に送る連続写像は、圏 $\mathbf{Top}_{\ast}$ をなす)
  - Definition 1.2-1 (部分圏：圏 $\mathcal{C}$ の対象の一部と射の一部からなり、恒等射と合成について閉じているものを $\mathcal{C}$ の部分圏（subcategory）という。部分圏 $\mathcal{D}$ が、その任意の対象 $A, B$ について次を満たすとき、充満部分圏（full subcategory）という。 $\mathrm{Hom}_{\mathcal{D}}(A, B) = \mathrm{Hom}_{\mathcal{C}}(A, B)$)
  - Example 1.2-3 (充満な部分圏と充満でない部分圏：$\mathbf{Ab}$ は $\mathbf{Grp}$ の充満部分圏である。有限次元ベクトル空間の全体は $\mathbf{Vect}_k$ の充満部分圏 $\mathbf{FinVect}_k$ をなす。一方、集合を対象とし単射だけを射とする圏は $\mathbf{Set}$ の部分圏だが、充満ではない)

- **2. 写像を射としない圏**
  - Definition 1.2-2 (前順序集合の圏：反射律と推移律を満たす関係 $\leq$ をもつ集合 $P$ を前順序集合（preordered set）という。$P$ の元を対象とし、$a \leq b$ のときに限って射 $a \to b$ がちょうど1つあると定めた圏を、$P$ の定める圏という)
  - Example 1.2-4 (小さな圏：順序集合 $\{0\}$、$\{0 \leq 1\}$ の定める圏をそれぞれ $\mathbf{1}$、$\mathbf{2}$ と書く。$\mathbf{2}$ は2つの恒等射と1本の射 $0 \to 1$ をもつ。推移律が合成を、反射律が恒等射を与える。また、対象のほかには恒等射しかもたない圏を離散圏（discrete category）という。対象のない圏 $\mathbf{0}$ も離散圏である)
  - Example 1.2-5 (行列の圏：体 $k$ をとる。自然数 $n \geq 0$ を対象とし、射 $n \to m$ を $m \times n$ 行列、合成を行列の積、恒等射を単位行列とすると、圏 $\mathbf{Mat}_k$ ができる。結合律は行列の積の結合法則である。$n = 0$ または $m = 0$ のとき、射は空の行列1つだけとする)
  - Proposition 1.2-1 (ホモトピー圏：位相空間を対象とし、連続写像のホモトピー類を射とすると、次の合成により圏 $\mathbf{hTop}$ が定まる。 $[g] \circ [f] = [g \circ f]$)
  - Proof (合成が代表元によらないことを示す。$H$ を $f$ から $f'$ へのホモトピー、$K$ を $g$ から $g'$ へのホモトピーとする。写像 $(x, t) \mapsto K(H(x, t), t)$ は連続で、$t = 0$ で $g \circ f$、$t = 1$ で $g' \circ f'$ に一致する)
  - Remark (対象の中身を見ない視点：圏の言葉では、対象の「元」を直接語ることができません。使えるのは射とその合成だけです。これは不便に見えますが、元をもたない対象にも同じ議論が通用するという利点があります。Chapter 4 の米田の補題は、対象が射との関係だけで決まることを保証します)

### §1.3 同型射・単射・全射の圏論的定義
**内容:** 射を用いた同型・モノ射・エピ射の定義

- **1. 同型射**
  - Definition 1.3-1 (同型射：射 $f \colon A \to B$ が同型射（isomorphism、可逆射）であるとは、次を満たす射 $g \colon B \to A$ が存在することをいう。 $g \circ f = \mathrm{id}_A, f \circ g = \mathrm{id}_B$ この $g$ を $f$ の逆射（inverse）といい、$f^{-1}$ と書く。同型射 $A \to B$ が存在するとき、$A$ と $B$ は同型（isomorphic）であるといい、$A \cong B$ と書く)
  - Example 1.3-1 (各圏の同型射：$\mathbf{Set}$ の同型射は全単射である。$\mathbf{Grp}$ では群の同型写像、$\mathbf{Top}$ では同相写像、$\mathbf{hTop}$ ではホモトピー同値を代表元にもつ射である。$\mathbf{B}M$ の同型射は $M$ の可逆元である)
  - Proposition 1.3-1 (同型射の基本性質：次が成り立つ。 (1) 同型射の逆射はただ1つである。 (2) $f \colon A \to B$ と $g \colon B \to C$ が同型射ならば、$g \circ f$ も同型射で、次が成り立つ。 $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$)
  - Proof ((1) $g, g'$ がともに $f$ の逆射ならば、次のようになる。 $g = g \circ (f \circ g') = (g \circ f) \circ g' = g'$ (2) 結合律により $(f^{-1} g^{-1})(g f) = f^{-1} f = \mathrm{id}_A$ である)

- **2. モノ射とエピ射**
  - Definition 1.3-2 (モノ射・エピ射：射 $f \colon A \to B$ がモノ射（monomorphism、単型射）であるとは、任意の対象 $X$ と射 $g, h \colon X \to A$ について次が成り立つことをいう。 $f \circ g = f \circ h \implies g = h$ $f$ がエピ射（epimorphism、全型射）であるとは、任意の対象 $Y$ と射 $g, h \colon B \to Y$ について次が成り立つことをいう。 $g \circ f = h \circ f \implies g = h$)
  - Example 1.3-2 (同型射はモノ射かつエピ射：$f$ が同型射で $f g = f h$ ならば、左から $f^{-1}$ を合成して $g = h$ を得る。よって $f$ はモノ射である。右から $f^{-1}$ を合成すればエピ射であることもわかる)
  - Proposition 1.3-2 (集合の圏のモノ射とエピ射：$\mathbf{Set}$ の射 $f \colon A \to B$ について次が成り立つ。 (1) $f$ がモノ射であることと、$f$ が単射であることは同値である。 (2) $f$ がエピ射であることと、$f$ が全射であることは同値である)
  - Proof ((1) $f$ が単射で $f g = f h$ ならば、各 $x$ で $f(g(x)) = f(h(x))$ なので $g(x) = h(x)$ である。逆に $f$ がモノ射で $f(a) = f(a')$ とする)
  - Example 1.3-3 (全射でないエピ射：$\mathbf{Ring}$ の包含 $\iota \colon \mathbb{Z} \to \mathbb{Q}$ はエピ射である。$g, h \colon \mathbb{Q} \to R$ が $g \iota = h \iota$ を満たすとする。整数 $n \neq 0$ について、$g(1/n)$ と $h(1/n)$ はともに $g(n) = h(n)$ の逆元なので一致する。よって $g(m/n) = g(m) g(1/n) = h(m/n)$ である。$\iota$ はモノ射でもあるが、全射でないので同型射ではない)
  - Proposition 1.3-3 (分裂モノ射：射 $f \colon A \to B$ に $r f = \mathrm{id}_A$ となる射 $r \colon B \to A$ があるとする。このような $f$ を分裂モノ射（split monomorphism、セクション section）、$r$ を分裂エピ射（split epimorphism、レトラクション retraction）という。次が成り立つ。 (1) $f$ はモノ射であり、$r$ はエピ射である。 (2) $f$ がさらにエピ射ならば、$f$ は同型射である)
  - Proof ((1) $f g = f h$ ならば $g = r f g = r f h = h$ である。$g r = h r$ ならば $g = g r f = h r f = h$ である。 (2) $(f r) f = f (r f) = f = \mathrm{id}_B f$ である)
  - Remark (群の圏のエピ射：$\mathbf{Grp}$ でも、エピ射は全射準同型と一致します。ただし、その証明は自明ではなく、融合積などの構成を使います。一方 $\mathbf{Ring}$ の例のように、構造によっては一致しません)

### §1.4 積圏と反対圏
**内容:** 積圏や反対圏の構成および双対原理

- **1. 反対圏と双対原理**
  - Definition 1.4-1 (反対圏：圏 $\mathcal{C}$ の反対圏（opposite category、双対圏 dual category） $\mathcal{C}^{\mathrm{op}}$ を次で定める。対象は $\mathcal{C}$ と同じで、射の集合は次のとおりとする。 $\mathrm{Hom}_{\mathcal{C}^{\mathrm{op}}}(A, B) = \mathrm{Hom}_{\mathcal{C}}(B, A)$ $\mathcal{C}$ の射 $f$ を $\mathcal{C}^{\mathrm{op}}$ の射とみたものを $f^{\mathrm{op}}$ と書く。合成は $g^{\mathrm{op}} \circ f^{\mathrm{op}} = (f \circ g)^{\mathrm{op}}$、恒等射は $\mathrm{id}_A^{\mathrm{op}}$ とする)
  - Example 1.4-1 (順序の反転とモノイドの反転：前順序集合 $P$ の定める圏の反対圏は、順序を逆にした前順序集合の定める圏である。$\mathbf{B}M$ の反対圏は、演算を $x \ast y = y x$ に取り替えたモノイドの定める圏である。いずれも $(\mathcal{C}^{\mathrm{op}})^{\mathrm{op}} = \mathcal{C}$ を満たす)
  - Proposition 1.4-1 (モノ射とエピ射の双対性：$\mathcal{C}$ の射 $f$ がエピ射であることと、$f^{\mathrm{op}}$ が $\mathcal{C}^{\mathrm{op}}$ のモノ射であることは同値である)
  - Proof ($f^{\mathrm{op}}$ がモノ射であるとは、$f^{\mathrm{op}} g^{\mathrm{op}} = f^{\mathrm{op}} h^{\mathrm{op}}$ から $g = h$ が従うことである)
  - Theorem 1.4-1 (双対原理：文 $\sigma$ がすべての圏で成り立つならば、その双対 $\sigma^{\mathrm{op}}$ もすべての圏で成り立つ)
  - Proof (反対圏の定義により、$\mathcal{C}$ で $\sigma^{\mathrm{op}}$ が成り立つことと、$\mathcal{C}^{\mathrm{op}}$ で $\sigma$ が成り立つことは同じである)
  - Example 1.4-2 (双対原理の使い方：「モノ射の合成はモノ射である」は、モノ射の定義にある打ち消しを2回使えば示せる。その双対は「エピ射の合成はエピ射である」であり、双対原理により、別の証明は要らない。同様に「分裂モノ射でかつエピ射ならば同型射」の双対は、「分裂エピ射でかつモノ射ならば同型射」である)

- **2. 積圏**
  - Definition 1.4-2 (積圏：圏 $\mathcal{C}, \mathcal{D}$ の積圏（product category） $\mathcal{C} \times \mathcal{D}$ を次で定める。対象は対象の組 $(A, X)$、射 $(A, X) \to (B, Y)$ は射の組 $(f, u)$（$f \colon A \to B$、$u \colon X \to Y$）とする。合成と恒等射は成分ごとに定める。 $(g, v) \circ (f, u) = (g \circ f, v \circ u)$)
  - Example 1.4-3 (積圏の例：$\mathbf{2} \times \mathbf{2}$ は4つの対象をもち、恒等射でない射は、4辺と対角線の5本である。2通りの辺の合成はどちらも対角線に等しいので、$\mathbf{2} \times \mathbf{2}$ は可換な四角形の形をしている。また $\mathbf{B}M \times \mathbf{B}N$ は、直積モノイドの定める圏 $\mathbf{B}(M \times N)$ である)
  - Proposition 1.4-2 (積圏の同型射：$\mathcal{C} \times \mathcal{D}$ の射 $(f, u)$ が同型射であるための必要十分条件は、$f$ と $u$ がともに同型射であることである)
  - Proof ($(g, v)$ が $(f, u)$ の逆射であるとは、$(g f, v u)$ と $(f g, u v)$ がそれぞれ恒等射の組になることである。これは、$g$ が $f$ の逆射であり、かつ $v$ が $u$ の逆射であることと同値である)
  - Remark (反対圏は具体的にはわかりにくい：$\mathbf{Set}^{\mathrm{op}}$ の射 $A \to B$ は、写像 $B \to A$ を向きを変えて読んだものにすぎず、$A$ から $B$ への写像ではありません。ただし、反対圏が見慣れた圏と本質的に同じになる場合があります)

---

## Chapter 2: 関手
**テーマ:** 構造を保つ写像を通じた数学の分野間の橋渡し

### §2.1 関手の定義
**内容:** 対象と射を保存する圏間の写像としての関手の定義

- **1. 関手の定義**
  - Definition 2.1-1 (関手：圏 $\mathcal{C}$ から圏 $\mathcal{D}$ への関手（functor） $F \colon \mathcal{C} \to \mathcal{D}$ とは、各対象 $A$ に対象 $F(A)$（$FA$ とも書く）を、各射 $f \colon A \to B$ に射 $F(f) \colon F(A) \to F(B)$（$Ff$ とも書く）を対応させ、次を満たすものである。 $F(g \circ f) = F(g) \circ F(f), F(\mathrm{id}_A) = \mathrm{id}_{F(A)}$ $\mathcal{C}^{\mathrm{op}}$ から $\mathcal{D}$ への関手を、$\mathcal{C}$ から $\mathcal{D}$ への反変関手（contravariant functor）という。これと区別して、上の $F$ を共変関手（covariant functor）ともいう)
  - Example 2.1-1 (基本的な関手：恒等関手 $\mathrm{Id}_{\mathcal{C}}$：対象と射を変えない。； 定値関手 $\Delta_D$：$\mathcal{D}$ の対象 $D$ を固定し、すべての対象を $D$ に、すべての射を $\mathrm{id}_D$ に送る。； 前順序集合の定める圏の間の関手は、単調写像である。； $\mathbf{B}M$ から $\mathbf{B}N$ への関手は、モノイド準同型 $M \to N$ である)
  - Proposition 2.1-1 (関手は同型を保つ：関手 $F \colon \mathcal{C} \to \mathcal{D}$ について、$f \colon A \to B$ が同型射ならば $F(f)$ も同型射であり、次が成り立つ。 $F(f)^{-1} = F(f^{-1})$)
  - Proof ($F(f^{-1}) F(f) = F(f^{-1} f) = F(\mathrm{id}_A) = \mathrm{id}_{FA}$ である。同様に $F(f) F(f^{-1}) = \mathrm{id}_{FB}$ である)
  - Example 2.1-2 (エピ射を保たない関手：環に台集合を対応させる関手 $U \colon \mathbf{Ring} \to \mathbf{Set}$ を考える。包含 $\mathbb{Z} \to \mathbb{Q}$ は $\mathbf{Ring}$ のエピ射だが（Example 1.3-3）、$U$ で送った写像は全射でないので、$\mathbf{Set}$ のエピ射ではない)

- **2. hom 関手**
  - Definition 2.1-2 (hom 関手：圏 $\mathcal{C}$ の対象 $A$ に対し、共変 hom 関手（covariant hom functor） $h^A = \mathrm{Hom}(A, -) \colon \mathcal{C} \to \mathbf{Set}$ は、$X$ を $\mathrm{Hom}(A, X)$ に、$f \colon X \to Y$ を次の写像に送る。 $f_{\ast} \colon \mathrm{Hom}(A, X) \to \mathrm{Hom}(A, Y),\ u \mapsto f u$ 反変 hom 関手（contravariant hom functor） $h_A = \mathrm{Hom}(-, A) \colon \mathcal{C}^{\mathrm{op}} \to \mathbf{Set}$ は、$X$ を $\mathrm{Hom}(X, A)$ に、$f \colon X \to Y$ を次の写像に送る。 $f^{\ast} \colon \mathrm{Hom}(Y, A) \to \mathrm{Hom}(X, A),\ v \mapsto v f$)
  - Example 2.1-3 (1点集合と2点集合の hom 関手：$\mathbf{Set}$ で $A = \{\ast\}$ とすると、$\mathrm{Hom}(\{\ast\}, X)$ の元は $X$ の元を1つ指す写像なので、$h^A(X)$ は $X$ と同一視できる。$A = \{0, 1\}$ とすると、$h_A(X) = \mathrm{Hom}(X, \{0, 1\})$ の元は部分集合の特性関数であり、$f^{\ast}$ は逆像をとる操作にあたる)
  - Proposition 2.1-2 (hom の関手性：次の対応は関手 $\mathcal{C}^{\mathrm{op}} \times \mathcal{C} \to \mathbf{Set}$ を定める。対象 $(A, X)$ を $\mathrm{Hom}(A, X)$ に送り、$a \colon A' \to A$ と $f \colon X \to X'$ の組を次の写像に送る。 $u \mapsto f \circ u \circ a$)
  - Proof ($a = \mathrm{id}_A$、$f = \mathrm{id}_X$ のとき、この写像は単位律により恒等写像である。続けて $a' \colon A'' \to A'$、$f' \colon X' \to X''$ に対応する写像を施すと、$u$ は次の元に移る)
  - Remark (反変関手の書き方：反変関手を「$\mathcal{C}^{\mathrm{op}} \to \mathcal{D}$ の共変関手」と書くことで、関手の定義は一つで済みます。ある圏の言明を反変関手に適用するときは、どちらの圏の射の向きで書いているかに注意してください)

### §2.2 関手の例
**内容:** 忘却関手や自由関手、基本群などの具体例

- **1. 忘却関手と自由な構成**
  - Example 2.2-1 (忘却関手：$U \colon \mathbf{Grp} \to \mathbf{Set}$ は群を台集合に送る。； $U \colon \mathbf{Top} \to \mathbf{Set}$ は位相を忘れる。； $\mathbf{Ring} \to \mathbf{Ab}$ は乗法を忘れ、加法群を残す。； いずれも射は写像として変えないので、合成と恒等射を保つ)
  - Definition 2.2-1 (普遍射：関手 $G \colon \mathcal{D} \to \mathcal{C}$ と $\mathcal{C}$ の対象 $A$ をとる。$\mathcal{D}$ の対象 $R$ と射 $\eta \colon A \to G R$ の組が $A$ から $G$ への普遍射（universal arrow）であるとは、任意の対象 $X$ と射 $g \colon A \to G X$ に対し、次を満たす射 $\overline{g} \colon R \to X$ がただ1つ存在することをいう。 $G(\overline{g}) \circ \eta = g$)
  - Example 2.2-2 (自由ベクトル空間と自由群：集合 $S$ に対し、$S$ を基底とするベクトル空間 $k^{(S)}$ と包含 $\eta_S \colon S \to k^{(S)}$ は、$S$ から忘却関手 $\mathbf{Vect}_k \to \mathbf{Set}$ への普遍射である。写像 $g \colon S \to V$ は、基底の行き先として、線形写像にただ一通りに拡張できるからである。同様に、$S$ の元を生成元とする自由群（free group） $F(S)$（$\mathbb{Z}$ の $S$ 個の自由積、3-13 位相幾何学）は、$\mathbf{Grp}$ の忘却関手への普遍射を与える)
  - Proposition 2.2-1 (普遍射から定まる関手：$\mathcal{C}$ の各対象 $A$ に普遍射 $\eta_A \colon A \to G F A$ が与えられているとする。このとき、対象の対応 $A \mapsto FA$ は、次を満たす関手 $F \colon \mathcal{C} \to \mathcal{D}$ にただ一通りに拡張される。ここで $a \colon A \to B$ は任意の射である。 $G(F a) \circ \eta_A = \eta_B \circ a$)
  - Proof (射 $\eta_B a \colon A \to G F B$ に普遍性を適用すると、条件を満たす $F a \colon F A \to F B$ がただ1つ定まる。これで一意性もわかる)
  - Example 2.2-3 (アーベル化：群 $G$ の交換子部分群 $[G, G]$ による商 $G^{\mathrm{ab}} = G / [G, G]$ をアーベル化（abelianization）という。アーベル群への準同型は交換子を単位元に送るので、$G^{\mathrm{ab}}$ を一意に経由する。よって射影 $G \to G^{\mathrm{ab}}$ は、$G$ から包含関手 $\mathbf{Ab} \to \mathbf{Grp}$ への普遍射である。Proposition 2.2-1 により、アーベル化は関手 $\mathbf{Grp} \to \mathbf{Ab}$ になる)

- **2. 位相と代数からの関手**
  - Proposition 2.2-2 (基本群関手：基点付き空間 $(X, x_0)$ に基本群 $\pi_1(X, x_0)$ を、基点を保つ連続写像 $f$ に誘導準同型 $f_{\ast}[\gamma] = [f \circ \gamma]$ を対応させると、関手 $\pi_1 \colon \mathbf{Top}_{\ast} \to \mathbf{Grp}$ が定まる)
  - Proof ($f_{\ast}$ が well-defined な群準同型であることは、3-13 位相幾何学で示した。ループ $\gamma$ について $(g \circ f) \circ \gamma = g \circ (f \circ \gamma)$ なので $(g f)_{\ast} = g_{\ast} f_{\ast}$ である)
  - Example 2.2-4 (円板から円周へのレトラクションは存在しない：$i \colon S^1 \to D^2$ を包含とし、$r \colon D^2 \to S^1$ が $r i = \mathrm{id}$ を満たすとする（基点は $S^1$ にとる）。関手性により $r_{\ast} i_{\ast} = \mathrm{id}$ である。ところが $\pi_1(S^1) \cong \mathbb{Z}$、$\pi_1(D^2) = 1$ なので、$\mathbb{Z}$ の恒等写像が自明な群を経由することになり、矛盾する)
  - Example 2.2-5 (反変関手の例：双対空間：$V \mapsto V^{\ast} = \mathrm{Hom}_k(V, k)$、線形写像 $f$ は $f^{\ast}(\varphi) = \varphi \circ f$ に送る。； べき集合：$X \mapsto \mathcal{P}(X)$（$2^X$、$\mathfrak{P}(X)$ とも書く）、写像 $f$ は逆像をとる写像 $f^{-1}$ に送る。； 連続関数環：$X \mapsto C(X)$、連続写像 $f$ は $\varphi \mapsto \varphi \circ f$ に送る。； べき集合には、像をとる写像によって共変関手にする方法もある。対象の対応が同じでも、射の対応が違えば別の関手である)
  - Example 2.2-6 (一般線形群と単元群：可換環 $R$ に、可逆な $n$ 次行列の群 $\mathrm{GL}_n(R)$ を対応させる。環準同型は行列の成分ごとに適用する。これは関手 $\mathrm{GL}_n \colon \mathbf{CRing} \to \mathbf{Grp}$ である。単元群 $R^{\times}$ を対応させる $(-)^{\times}$ も同様に関手であり、$n = 1$ のとき $\mathrm{GL}_1$ と一致する)
  - Remark (関手にならない対応：すべての「自然に見える」対応が関手になるわけではありません。群にその中心を対応させる操作は、射の対応が定まりません。準同型は中心の元を中心の外へ送ることがあるからです。対象の対応を考えたら、射がどう移るかを必ず確かめる必要があります)

### §2.3 忠実・充満・本質的全射
**内容:** 射と対象の対応に関する性質と、圏の同型・充満部分圏との関係

- **1. 忠実・充満・本質的全射**
  - Definition 2.3-1 (忠実・充満：関手 $F \colon \mathcal{C} \to \mathcal{D}$ の定める次の写像を考える。 $F_{A, B} \colon \mathrm{Hom}_{\mathcal{C}}(A, B) \to \mathrm{Hom}_{\mathcal{D}}(FA, FB)$ すべての $A, B$ で $F_{A, B}$ が単射であるとき $F$ は忠実（faithful）、全射であるとき充満（full）であるという。忠実かつ充満な関手を充満忠実（fully faithful）という)
  - Example 2.3-1 (忠実だが充満でない関手：忘却関手 $U \colon \mathbf{Grp} \to \mathbf{Set}$ は忠実である。2つの準同型が写像として等しければ、準同型として等しい。しかし充満ではない。たとえば $\mathbb{Z}$ の写像 $x \mapsto x + 1$ は準同型でない)
  - Example 2.3-2 (充満だが忠実でない関手：連続写像をそのホモトピー類に送る関手 $\mathbf{Top} \to \mathbf{hTop}$ は充満である。しかし、$[0, 1]$ から自分自身への恒等写像と定数写像はホモトピックなので、忠実ではない)
  - Definition 2.3-2 (本質的全射：関手 $F \colon \mathcal{C} \to \mathcal{D}$ が本質的全射（essentially surjective）であるとは、$\mathcal{D}$ の任意の対象 $D$ に対し、$F A \cong D$ となる $\mathcal{C}$ の対象 $A$ が存在することをいう)
  - Example 2.3-3 (行列の圏からベクトル空間の圏へ：$F \colon \mathbf{Mat}_k \to \mathbf{FinVect}_k$ を、$n$ を $k^n$ に、行列をその定める線形写像に送る関手とする。線形写像 $k^n \to k^m$ は表現行列とちょうど対応するので、$F$ は充満忠実である。任意の有限次元空間はある $k^n$ と同型なので、$F$ は本質的全射である。ただし、すべての空間が $k^n$ の形をしているわけではない)
  - Proposition 2.3-1 (充満忠実関手は同型を反映する：$F \colon \mathcal{C} \to \mathcal{D}$ を充満忠実とする。次が成り立つ。 (1) $F f$ が同型射ならば、$f \colon A \to B$ は同型射である。 (2) $F A \cong F B$ ならば、$A \cong B$ である)
  - Proof ((1) 充満性により $F g = (F f)^{-1}$ となる $g \colon B \to A$ がある。$F(g f) = F g\, F f = F(\mathrm{id}_A)$ なので、忠実性により $g f = \mathrm{id}_A$ である。同様に $f g = \mathrm{id}_B$ である)

- **2. 圏の同型と充満部分圏**
  - Definition 2.3-3 (圏の同型：関手 $F \colon \mathcal{C} \to \mathcal{D}$ が圏の同型（isomorphism of categories）であるとは、$G F = \mathrm{Id}_{\mathcal{C}}$ かつ $F G = \mathrm{Id}_{\mathcal{D}}$ となる関手 $G$ が存在することをいう)
  - Example 2.3-4 (アーベル群と整数環上の加群：アーベル群には、$n x$（$x$ の $n$ 個の和と、その逆元）により、$\mathbb{Z}$ 加群の構造がただ一通りに入る。群準同型は自動的に $\mathbb{Z}$ 線形である。よって、構造を忘れる関手 $\mathbb{Z}\text{-}\mathbf{Mod} \to \mathbf{Ab}$ は圏の同型である)
  - Proposition 2.3-2 (圏の同型の判定：関手 $F \colon \mathcal{C} \to \mathcal{D}$ が圏の同型であるための必要十分条件は、$F$ が充満忠実で、対象の上で全単射であることである)
  - Proof (逆関手 $G$ があれば、$G$ は対象の対応の逆を与え、$g \mapsto G g$ が $F_{A, B}$ の逆写像を与える。逆に条件を仮定する。$G D$ を $F A = D$ となるただ一つの $A$ とし、$g \colon D \to D'$ に対して $G g = F_{GD, GD'}^{-1}(g)$ とする)
  - Example 2.3-5 (同型でないが本質的に同じ圏：2つの対象 $a, b$ と、どの順序対の間にも射がちょうど1つある圏 $\mathcal{E}$ を考える。唯一の関手 $\mathcal{E} \to \mathbf{1}$ は充満忠実かつ本質的全射である。しかし対象の個数が違うので、圏の同型ではない。$\mathcal{E}$ の中で $a$ と $b$ は同型なので、区別する意味がないのである)
  - Remark (圏同値への準備：充満忠実かつ本質的全射な関手がある2つの圏は、同型な対象を重複して数えているかどうかを除けば、同じ圏です。この関係は圏同値と呼ばれます。正確な定義には、関手と関手の間の対応である自然変換が必要です)

---

## Chapter 3: 自然変換
**テーマ:** 関手間の関係性を規定する概念

### §3.1 自然変換の定義
**内容:** 関手間の変換と自然性の可換図式

- **1. 自然変換の定義**
  - Definition 3.1-1 (自然変換：関手 $F, G \colon \mathcal{C} \to \mathcal{D}$ の間の自然変換（natural transformation） $\theta \colon F \Rightarrow G$ とは、$\mathcal{C}$ の各対象 $A$ に射 $\theta_A \colon FA \to GA$ を対応させ、任意の射 $f \colon A \to B$ について次を満たすものである。 $G f \circ \theta_A = \theta_B \circ F f$ $\theta_A$ を $\theta$ の $A$ における成分（component）といい、上の条件を自然性（naturality）という。自然性は、次の四角形が可換であることを意味する。 $\begin{CD} FA @>{Ff}>> FB @V{\theta_A}VV @VV{\theta_B}V GA @>>{Gf}> GB \end{CD}$)
  - Example 3.1-1 (順序集合の場合：単調写像 $\varphi, \psi \colon P \to Q$ を関手とみなす。成分 $\theta_a \colon \varphi(a) \to \psi(a)$ があるとは $\varphi(a) \leq \psi(a)$ が成り立つことである。$Q$ の射は高々1本なので、自然性は自動的に成り立つ。よって自然変換 $\varphi \Rightarrow \psi$ は高々1つで、存在するのは、すべての $a$ で $\varphi(a) \leq \psi(a)$ のときである)
  - Example 3.1-2 (群準同型の場合：群の準同型 $\varphi, \psi \colon G \to H$ を関手 $\mathbf{B}G \to \mathbf{B}H$ とみなす。自然変換の成分は $H$ の元 $c$ 1つであり、自然性は任意の $x \in G$ で $\psi(x) c = c \varphi(x)$、すなわち $\psi(x) = c \varphi(x) c^{-1}$ となることである。自然変換は、2つの準同型を共役で結ぶ元にほかならない)

- **2. 自然同型**
  - Definition 3.1-2 (自然同型：自然変換 $\theta \colon F \Rightarrow G$ のすべての成分が同型射であるとき、$\theta$ を自然同型（natural isomorphism）という。自然同型が存在するとき、$F \cong G$ と書き、$F$ と $G$ は同型な関手であるという)
  - Example 3.1-3 (直積の入れ替え：$\mathbf{Set} \times \mathbf{Set} \to \mathbf{Set}$ の2つの関手 $(X, Y) \mapsto X \times Y$ と $(X, Y) \mapsto Y \times X$ を考える。成分を $(x, y) \mapsto (y, x)$ とすると、写像 $f, g$ について、$(f(x), g(y))$ を入れ替えたものと、$(y, x)$ に $g \times f$ を施したものはともに $(g(y), f(x))$ である。成分は全単射なので、これは自然同型である)
  - Proposition 3.1-1 (自然同型の逆：自然変換 $\theta \colon F \Rightarrow G$ が自然同型であるための必要十分条件は、$\tau \theta = \mathrm{id}_F$ かつ $\theta \tau = \mathrm{id}_G$ となる自然変換 $\tau \colon G \Rightarrow F$ が存在することである)
  - Proof (そのような $\tau$ があれば、各成分 $\tau_A$ が $\theta_A$ の逆射である。逆に各 $\theta_A$ が同型射とし、$\tau_A = \theta_A^{-1}$ とおく)
  - Example 3.1-4 (対象ごとには同型だが自然同型でない関手：2元からなる群 $G = \{1, s\}$ について、$\mathbf{B}G \to \mathbf{Set}$ の関手は、$G$ が作用する集合である。2元集合に、$s$ が恒等的に作用する $F$ と、2元を入れ替える $F'$ を考える。対象の行き先はどちらも2元集合である。しかし自然同型 $\theta$ があれば $F'(s) = \theta F(s) \theta^{-1} = \mathrm{id}$ となり、矛盾する)
  - Remark (自然という言葉の由来：圏と関手と自然変換は、アイレンベルクとマックレーンが1945年に導入しました。彼らの目的は「自然な同型」という、数学者が感覚的に使っていた言葉に厳密な意味を与えることでした)

### §3.2 自然変換の例
**内容:** 行列式の自然性や二重双対への埋め込み

- **1. 行列式の自然性**
  - Proposition 3.2-1 (行列式は自然変換：可換環 $R$ ごとの行列式 $\det_R \colon \mathrm{GL}_n(R) \to R^{\times}$ は、自然変換 $\det \colon \mathrm{GL}_n \Rightarrow (-)^{\times}$ をなす)
  - Proof ($\det_R(MN) = \det_R M \det_R N$ なので、可逆行列の行列式は単元であり、$\det_R$ は群準同型である。環準同型 $f \colon R \to S$ と $M = (m_{ij})$ に対し、$f$ は和と積と $\pm 1$ を保つので次が成り立つ)
  - Example 3.2-1 (法をとる計算：整数行列 $M$ の成分を素数 $p$ を法として還元した行列の行列式は、$\det M$ を $p$ で割った余りに等しい。これは $f \colon \mathbb{Z} \to \mathbb{Z}/p$ についての自然性である。たとえば $\det M = 7$ ならば、$\mathbb{Z}/7$ 上で $M$ は可逆でなく、$\mathbb{Z}/5$ 上では可逆である)

- **2. 二重双対への埋め込み**
  - Theorem 3.2-1 (二重双対への自然な埋め込み：$\mathrm{ev}_V \colon V \to V^{\ast\ast}$ を $\mathrm{ev}_V(x)(\varphi) = \varphi(x)$ で定める。次が成り立つ。 (1) $\mathrm{ev}$ は自然変換 $\mathrm{Id} \Rightarrow (-)^{\ast\ast}$ である。 (2) 有限次元の圏 $\mathbf{FinVect}_k$ の上では、$\mathrm{ev}$ は自然同型である)
  - Proof ((1) $f \colon V \to W$、$x \in V$、$\psi \in W^{\ast}$ とする。$f^{\ast\ast}(\xi) = \xi \circ f^{\ast}$ なので次が成り立つ)
  - Example 3.2-2 (比較のための圏と関手：有限次元ベクトル空間と線形同型写像からなる圏を $\mathbf{I}$ とする。$D V = V^{\ast}$、$D f = (f^{-1})^{\ast}$ とおくと、$D \colon \mathbf{I} \to \mathbf{I}$ は共変関手である。$(g f)^{-1} = f^{-1} g^{-1}$ と、$(-)^{\ast}$ が順序を逆にすることから、$D(g f) = D g\, D f$ となる)
  - Theorem 3.2-2 (双対空間との同型は自然でない：Example 3.2-2 の関手 $D$ と恒等関手 $\mathrm{Id}_{\mathbf{I}}$ の間に、自然同型は存在しない)
  - Proof (自然同型 $\theta \colon \mathrm{Id} \Rightarrow D$ があるとし、$\dim V = 3$ の空間をとる。$B(x, y) = \theta_V(x)(y)$ は非退化な双線形形式である)
  - Remark (自然性は「選択がいらない」ことの目安：$\mathrm{ev}_V$ の定義には、基底も内積も使いません。一般に、追加の選択なしに書ける対応は自然変換になることが多いです。ただし、これは目安にすぎません。自然かどうかは、定義にある可換性を実際に確かめて判断します)

### §3.3 関手圏と合成
**内容:** 関手圏の構成と自然変換の合成、圏同値の定義と特徴づけ

- **1. 関手圏**
  - Definition 3.3-1 (関手圏：小圏 $\mathcal{J}$ と圏 $\mathcal{C}$ に対し、関手 $\mathcal{J} \to \mathcal{C}$ を対象、自然変換を射、垂直合成を合成、$\mathrm{id}_F$ を恒等射とする圏を関手圏（functor category）といい、$[\mathcal{J}, \mathcal{C}]$ または $\mathcal{C}^{\mathcal{J}}$ と書く)
  - Example 3.3-1 (射の圏：$[\mathbf{2}, \mathcal{C}]$ の対象は、関手 $\mathbf{2} \to \mathcal{C}$、すなわち $\mathcal{C}$ の1本の射 $u \colon X_0 \to X_1$ である。$u$ から $v \colon Y_0 \to Y_1$ への射は、$v\, a = b\, u$ を満たす射の組 $(a, b)$ である。これを $\mathcal{C}$ の射の圏（arrow category）という)

- **2. 水平合成**
  - Definition 3.3-2 (水平合成：$\theta \colon F \Rightarrow G$（$F, G \colon \mathcal{C} \to \mathcal{D}$）と $\tau \colon H \Rightarrow K$（$H, K \colon \mathcal{D} \to \mathcal{E}$）の水平合成（horizontal composition） $\tau \ast \theta \colon HF \Rightarrow KG$ を、次の成分で定める。 $(\tau \ast \theta)_A = \tau_{GA} \circ H(\theta_A)$ 特に $\tau \ast \mathrm{id}_F$ を $\tau F$、$\mathrm{id}_H \ast \theta$ を $H \theta$ と書く。これらをウィスカリング（whiskering）という)
  - Example 3.3-2 (ウィスカリングの成分：$(\tau F)_A = \tau_{FA}$、$(H \theta)_A = H(\theta_A)$ である。たとえば $\mathrm{ev} \colon \mathrm{Id} \Rightarrow (-)^{\ast\ast}$ に忘却関手 $U \colon \mathbf{Vect}_k \to \mathbf{Set}$ を後ろから合成した $U\, \mathrm{ev}$ は、各 $\mathrm{ev}_V$ をただの写像とみたものである)
  - Proposition 3.3-1 (交換法則：次が成り立つ。 (1) $\tau_{GA} \circ H \theta_A = K \theta_A \circ \tau_{FA}$ であり、$\tau \ast \theta$ は自然変換である。 (2) 垂直合成できる $\theta, \theta'$ と $\tau, \tau'$ について次が成り立つ。 $(\tau' \tau) \ast (\theta' \theta) = (\tau' \ast \theta')(\tau \ast \theta)$)
  - Proof ((1) 等式は、射 $\theta_A$ についての $\tau$ の自然性である。$\tau \ast \theta$ は、自然変換 $H \theta$ と $\tau G$ の垂直合成なので自然変換である)

- **3. 圏同値**
  - Definition 3.3-3 (圏同値：関手 $F \colon \mathcal{C} \to \mathcal{D}$ が圏同値（equivalence of categories）であるとは、関手 $G \colon \mathcal{D} \to \mathcal{C}$ と次の2つの自然同型が存在することをいう。 $\eta \colon \mathrm{Id}_{\mathcal{C}} \Rightarrow G F, \varepsilon \colon F G \Rightarrow \mathrm{Id}_{\mathcal{D}}$ このとき $G$ を $F$ の準逆（quasi-inverse）といい、$\mathcal{C}$ と $\mathcal{D}$ は同値（equivalent）であるといって $\mathcal{C} \simeq \mathcal{D}$ と書く)
  - Example 3.3-3 (双対空間と反対圏：双対をとる反変関手は、$\mathbf{FinVect}_k$ の反対圏から $\mathbf{FinVect}_k$ への関手である。逆向きにも双対をとる関手があり、2つの合成は $(-)^{\ast\ast}$ である。Theorem 3.2-1 (2) の自然同型により、これは恒等関手と同型である。よって $\mathbf{FinVect}_k^{\mathrm{op}} \simeq \mathbf{FinVect}_k$ である)
  - Theorem 3.3-1 (圏同値の特徴づけ：関手 $F$ が圏同値であるための必要十分条件は、$F$ が充満忠実かつ本質的全射であることである)
  - Proof (必要性。$G, \eta, \varepsilon$ をとる。$\varepsilon_D \colon FGD \to D$ が同型なので $F$ は本質的全射である。$F f = F f'$ ならば $GFf = GFf'$ であり、$f = \eta_B^{-1}\, GFf\, \eta_A$ から $f = f'$ を得る)
  - Example 3.3-4 (行列の圏と有限次元空間の圏：Example 2.3-3 の関手 $\mathbf{Mat}_k \to \mathbf{FinVect}_k$ は充満忠実かつ本質的全射なので、圏同値である。準逆を作るには、各有限次元空間の基底を一つ選ぶ。線形代数で行列を使って計算できるのは、この圏同値のおかげである)
  - Remark (圏同値で保たれるもの：モノ射であること、同型であること、次章以降の極限が存在することなど、射と合成だけで述べられる性質は、圏同値で保たれます。一方、対象の個数や、2つの対象が等しいかどうかは保たれません。圏論で意味のある性質は、ふつう圏同値で不変なものです)

---

## Chapter 4: 米田の補題
**テーマ:** 対象がその上のすべての射により決定される性質

### §4.1 表現可能関手
**内容:** hom関手として表現可能な関手の概念

- **1. 表現可能関手**
  - Definition 4.1-1 (表現可能関手：関手 $F \colon \mathcal{C} \to \mathbf{Set}$ が表現可能（representable）であるとは、対象 $A$ と自然同型 $\alpha \colon \mathrm{Hom}(A, -) \Rightarrow F$ が存在することをいう。組 $(A, \alpha)$ を $F$ の表現（representation）、$A$ を表現対象（representing object）という。反変関手 $F \colon \mathcal{C}^{\mathrm{op}} \to \mathbf{Set}$ については、$\mathrm{Hom}(-, A) \cong F$ となるとき表現可能という)
  - Example 4.1-1 (忘却関手の表現：$\mathbf{Grp}$ の忘却関手は $\mathbb{Z}$ で表現される。準同型 $f \colon \mathbb{Z} \to G$ は $f(1) \in G$ で決まり、$f(1)$ は任意にとれる。； $\mathbf{Vect}_k$ の忘却関手は $k$ で表現される。； $\mathbf{Top}$ の忘却関手は1点空間で表現される。； $\mathbf{Ring}$ の忘却関手は多項式環 $\mathbb{Z}[x]$ で表現される。； いずれも、対応 $f \mapsto f(\text{生成元})$ が自然であることは、$(g f)(a) = g(f(a))$ から従う)
  - Example 4.1-2 (反変の例：べき集合をとる反変関手 $\mathcal{P}$（写像は逆像をとる写像に移す）は、2点集合 $\{0, 1\}$ で表現される。部分集合 $S \subset X$ と特性関数 $\chi_S$ が対応し、$f^{-1}(S)$ の特性関数は $\chi_S \circ f$ だからである)
  - Example 4.1-3 (表現可能でない関手：べき集合をとる共変関手 $\mathbf{Set} \to \mathbf{Set}$（写像は像をとる写像に移す）は表現可能でない。1点集合 $1$ について $\mathrm{Hom}(A, 1)$ はどの $A$ でも1元だが、$1$ のべき集合は2元である)

- **2. 普遍元**
  - Definition 4.1-2 (普遍元：関手 $F \colon \mathcal{C} \to \mathbf{Set}$ の対象 $A$ と元 $u \in F A$ の組が普遍元（universal element）であるとは、任意の対象 $X$ と元 $x \in F X$ に対し、次を満たす射 $f \colon A \to X$ がただ1つ存在することをいう。 $(F f)(u) = x$)
  - Example 4.1-4 (テンソル積：ベクトル空間 $V, W$ に対し、$F(Z)$ を双線形写像 $V \times W \to Z$ の全体とする。$f \colon Z \to Z'$ は $b \mapsto f b$ に送る。このとき普遍元は、テンソル積（tensor product） $V \otimes W$ と、双線形写像 $(v, w) \mapsto v \otimes w$ の組である（3-11 多重線形代数学I）。どの双線形写像も、これを経由する線形写像にただ一通りに表せる)
  - Proposition 4.1-1 (表現と普遍元：$u \in F A$ に対し、$\alpha_X(f) = (F f)(u)$ で定める写像の族 $\alpha$ は自然変換 $\mathrm{Hom}(A, -) \Rightarrow F$ である。次が成り立つ。 (1) $(A, u)$ が普遍元であることと、$\alpha$ が自然同型であることは同値である。 (2) $F$ の表現 $(A, \beta)$ に対し、$u = \beta_A(\mathrm{id}_A)$ は普遍元である)
  - Proof ($g \colon X \to Y$ について $F g(\alpha_X f) = F(g f)(u) = \alpha_Y(g f)$ なので $\alpha$ は自然である)
  - Proposition 4.1-2 (普遍元の一意性：$(A, u)$ と $(A', u')$ がともに $F$ の普遍元ならば、$(F f)(u) = u'$ を満たす同型射 $f \colon A \to A'$ がただ1つ存在する)
  - Proof (普遍性により、$F f(u) = u'$ となる $f \colon A \to A'$ と、$F g(u') = u$ となる $g \colon A' \to A$ がそれぞれただ1つある)
  - Remark (普遍性で定義するということ：テンソル積を具体的に構成する方法はいくつかありますが、どの構成を使っても、普遍性さえ満たせば同型な結果になります。そのため、計算では構成の詳細よりも普遍性を使うほうが見通しがよくなります)

### §4.2 米田の補題の主張と証明
**内容:** 自然変換の全体と関手の値の間の自然な全単射の証明

- **1. 米田の補題の主張と証明**
  - Theorem 4.2-1 (米田の補題：圏 $\mathcal{C}$ の対象 $A$ と関手 $F \colon \mathcal{C} \to \mathbf{Set}$ に対し、次の写像は全単射である。 $\Phi_{A, F} \colon \mathrm{Nat}(h^A, F) \to F A, \theta \mapsto \theta_A(\mathrm{id}_A)$ ここで $h^A = \mathrm{Hom}(A, -)$ である)
  - Proof ($u \in F A$ に対し、$\Psi(u)_X(f) = (F f)(u)$ と定める。Proposition 4.1-1 の前半により、$\Psi(u)$ は自然変換である。 $\Phi \Psi = \mathrm{id}$：$\Phi(\Psi u) = F(\mathrm{id}_A)(u) = u$ である)
  - Example 4.2-1 (群の忘却関手の自己変換：$U \colon \mathbf{Grp} \to \mathbf{Set}$ から自分自身への自然変換を決定する。$U \cong h^{\mathbb{Z}}$ なので、米田の補題により、そのような変換は $U\mathbb{Z} = \mathbb{Z}$ の元 $n$ と対応する。$n$ に対応する変換は、群 $G$ の元 $x = f(1)$ を $f(n) = x^n$ に送る。つまり、すべての群で整合的に定義できる1変数の操作は、$n$ 乗しかない)
  - Corollary 4.2-1 (hom 関手の間の自然変換：対象 $A, B$ に対し、次の全単射がある。 $\mathrm{Nat}(h^A, h^B) \cong \mathrm{Hom}(B, A)$ $g \colon B \to A$ に対応する自然変換は、成分 $f \mapsto f g$ をもつ)
  - Proof (Theorem 4.2-1 を $F = h^B$ に適用すると、$F A = \mathrm{Hom}(B, A)$ である。逆写像 $\Psi$ は $g$ を $f \mapsto (h^B f)(g) = f g$ に送る)

- **2. 米田の補題の自然性**
  - Theorem 4.2-2 (米田の補題の自然性：$a \colon A \to B$ と自然変換 $\tau \colon F \Rightarrow G$ に対し、$a^{\sharp} \colon h^B \Rightarrow h^A$ を成分 $f \mapsto f a$ の変換とする。任意の $\theta \in \mathrm{Nat}(h^A, F)$ について次が成り立つ。 $\Phi_{B, G}(\tau\, \theta\, a^{\sharp}) \quad = (G a)\bigl(\tau_A(\Phi_{A, F}\, \theta)\bigr)$)
  - Proof (左辺は $(\tau \theta a^{\sharp})_B(\mathrm{id}_B) = \tau_B(\theta_B(a))$ である。Theorem 4.2-1 の証明から $\theta_B(a) = F a(\Phi \theta)$ である)
  - Example 4.2-2 (群の作用の場合：群 $G$ について $\mathcal{C} = \mathbf{B}G$ とする。関手 $F \colon \mathbf{B}G \to \mathbf{Set}$ は左 $G$ 集合 $S$ であり、$h^{\ast}$ は $G$ 自身への左からの積である。米田の補題は、$G$ 写像 $G \to S$ が $1$ の行き先 $s$ で決まり、$s$ は任意にとれることを述べる。対応する写像は $g \mapsto g s$ である)
  - Remark (大きな圏での注意：$\mathcal{C}$ が大きな圏のとき、自然変換は成分を無数にもつので、その全体が集合になるかは自明ではありません。米田の補題は、$\mathrm{Nat}(h^A, F)$ が集合 $F A$ と対応することを示すので、この場合は集合とみなせます)

### §4.3 米田埋め込みと応用
**内容:** 圏から関手圏への充満忠実な埋め込みとその応用

- **1. 米田埋め込み**
  - Definition 4.3-1 (米田埋め込み：小圏 $\mathcal{C}$ に対し、次の関手を米田埋め込み（Yoneda embedding）という。 $y \colon \mathcal{C} \to [\mathcal{C}^{\mathrm{op}}, \mathbf{Set}]$ 対象 $A$ を $h_A$ に送り、射 $g \colon A \to B$ を、成分が $f \mapsto g f$ の自然変換 $y g \colon h_A \Rightarrow h_B$ に送る)
  - Example 4.3-1 (順序集合の米田埋め込み：前順序集合 $P$ では、$h_a(x)$ は $x \leq a$ のとき1元、そうでないとき空である。つまり $h_a$ は下向き集合 $\{x \mid x \leq a\}$ を表す。自然変換 $h_a \Rightarrow h_b$ があることは、この下向き集合の包含と同じであり、$a \leq b$ と同値である)
  - Theorem 4.3-1 (米田埋め込みは充満忠実：米田埋め込み $y$ は充満忠実な関手である)
  - Proof ($y(g' g)$ の成分は $f \mapsto g' g f$ で、$y g' \circ y g$ の成分に等しい。恒等射も保つので $y$ は関手である)
  - Corollary 4.3-1 (米田の原理：圏 $\mathcal{C}$ の対象 $A, B$ について、次が成り立つ。 (1) $h_A \cong h_B$ ならば $A \cong B$ である。 (2) $h^A \cong h^B$ ならば $A \cong B$ である)
  - Proof ((1) 自然同型 $\theta \colon h_A \Rightarrow h_B$ に対し $g = \theta_A(\mathrm{id}_A)$、$g' = \theta^{-1}_B(\mathrm{id}_B)$ とおく)

- **2. 米田の原理の応用**
  - Example 4.3-2 (直積の結合法則：$\mathbf{Set}$ で考える。$(A \times B) \times C$ への写像は3つの写像 $T \to A$、$T \to B$、$T \to C$ の組と自然に対応し、$A \times (B \times C)$ への写像も同じである。よって $h_{(A \times B) \times C} \cong h_{A \times (B \times C)}$ となり、米田の原理から2つの集合は同型である。この議論は、直積をもつ任意の圏で通用する（Chapter 5）)
  - Example 4.3-3 (行の操作は左からの積：$\mathbf{Mat}_k$ で $h_m(n)$ は $m \times n$ 行列の全体である。$m \times n$ 行列を $m \times n$ 行列に移す操作で、すべての $n$ について定義され、右からの行列の積と可換なものは、自然変換 $\theta \colon h_m \Rightarrow h_m$ である。米田の補題により、$E = \theta_m(I_m)$ として $\theta_n(M) = E M$ となる。行の基本変形が、単位行列に同じ変形を施した行列の左からの積になるのは、このためである)
  - Corollary 4.3-2 (ケイリーの定理：任意の群 $G$ は、集合 $G$ の置換全体のなす群の部分群と同型である)
  - Proof ($\mathcal{C} = \mathbf{B}G$ とする。$h_{\ast}$ は集合 $G$ であり、$g \in G$ は右からの積で作用する。米田埋め込みは、$g$ を自然変換 $y g \colon f \mapsto g f$ に送る)
  - Remark (前層の圏の利点：前層の圏 $[\mathcal{C}^{\mathrm{op}}, \mathbf{Set}]$ では、次章で学ぶ極限と余極限が、各対象の値ごとに $\mathbf{Set}$ で計算できます)

---

## Chapter 5: 極限と余極限
**テーマ:** 積や普遍的構成の統一的な定式化

### §5.1 図式と錐
**内容:** 小圏による図式と錐・余錐の定義

- **1. 図式**
  - Definition 5.1-1 (図式：小圏 $\mathcal{J}$ から圏 $\mathcal{C}$ への関手 $D \colon \mathcal{J} \to \mathcal{C}$ を、$\mathcal{J}$ 型の図式（diagram）という。$\mathcal{J}$ を添字圏（index category、shape）という。$D(j)$ を $D_j$ とも書く)
  - Example 5.1-1 (代表的な図式：$\mathcal{J}$ が2対象の離散圏：図式は対象の組 $A, B$ である。； $\mathcal{J}$ が平行な2本の射 $\bullet \rightrightarrows \bullet$：図式は $f, g \colon A \to B$ である。； $\mathcal{J}$ が $\bullet \to \bullet \leftarrow \bullet$：図式は $A \xrightarrow{f} C \xleftarrow{g} B$ である。； $\mathcal{J}$ が順序集合 $\{0 \leq 1 \leq 2 \leq \cdots\}$：図式は列 $X_0 \to X_1 \to X_2 \to \cdots$ である)

- **2. 錐と余錐**
  - Definition 5.1-2 (錐・余錐：図式 $D \colon \mathcal{J} \to \mathcal{C}$ の上の錐（cone）とは、頂点（apex、vertex）と呼ぶ対象 $N$ と、射の族 $\lambda_j \colon N \to D_j$ の組で、$\mathcal{J}$ の任意の射 $\alpha \colon j \to k$ について次を満たすものである。 $D(\alpha) \circ \lambda_j = \lambda_k$ 双対に、余錐（cocone）とは、対象 $N$ と射の族 $\lambda_j \colon D_j \to N$ の組で、次を満たすものである。 $\lambda_k \circ D(\alpha) = \lambda_j$)
  - Example 5.1-2 (錐の具体例：離散な図式 $A, B$ の上の錐は、条件がないので、任意の射の組 $A \leftarrow N \rightarrow B$ である。図式 $f, g \colon A \to B$ の上の錐は、射 $a \colon N \to A$ と $b \colon N \to B$ で $f a = b = g a$ を満たすもの、つまり $f a = g a$ を満たす射 $a$ 1本で決まる)
  - Example 5.1-3 (順序集合における錐：前順序集合 $P$ の図式は、元の族 $(a_j)$ である。錐の頂点は、すべての $j$ で $x \leq a_j$ となる元 $x$、すなわち下界である。余錐の頂点は上界である。条件の等式は、$P$ では射が高々1本なので自動的に成り立つ)
  - Proposition 5.1-1 (錐は定値関手からの自然変換：$\Delta_N \colon \mathcal{J} \to \mathcal{C}$ を $N$ の定値関手とする。次が成り立つ。 (1) 頂点 $N$ の錐は、自然変換 $\Delta_N \Rightarrow D$ にほかならない。 (2) 頂点 $N$ の余錐は、自然変換 $D \Rightarrow \Delta_N$ にほかならない)
  - Proof ((1) 自然変換 $\lambda \colon \Delta_N \Rightarrow D$ の自然性は、$D(\alpha) \lambda_j = \lambda_k\, \Delta_N(\alpha)$ である。$\Delta_N(\alpha) = \mathrm{id}_N$ なので、これは錐の条件である)
  - Example 5.1-4 (1点集合からの錐：$\mathbf{Set}$ の図式 $D$ について、頂点が1点集合の錐は、元の族 $x_j \in D_j$ で、すべての $\alpha \colon j \to k$ について $D(\alpha)(x_j) = x_k$ を満たすものと同じである。このような族を整合的な族（compatible family）という)
  - Remark (図式という言葉：日常の意味の「図式」は絵ですが、ここでの図式は関手です。添字圏が「絵の形」を指定し、関手がその形の各頂点と矢印に中身を入れます。形と中身を分けることで、すべての構成を一つの定義にまとめられます)

### §5.2 極限の定義と例
**内容:** 普遍性を持つ終錐としての極限と積等の例

- **1. 極限の定義**
  - Definition 5.2-1 (極限：図式 $D \colon \mathcal{J} \to \mathcal{C}$ の極限（limit、射影極限、逆極限）とは、次の性質をもつ錐 $(L, \pi)$ である。任意の錐 $(N, \lambda)$ に対し、すべての $j$ で次を満たす射 $u \colon N \to L$ がただ1つ存在する。 $\pi_j \circ u = \lambda_j$ このような錐を極限錐（limit cone）といい、頂点 $L$ を $\lim D$ または $\varprojlim D$ と書く。$\pi_j$ を射影（projection）という)
  - Example 5.2-1 (順序集合における極限：前順序集合では、錐の頂点は下界である。極限は、すべての下界以上である下界、すなわち下限である。実数の順序では $\inf$ が極限であり、べき集合の包含順序では共通部分が極限である)
  - Proposition 5.2-1 (極限の一意性：図式 $D$ の2つの極限錐 $(L, \pi)$、$(L', \pi')$ に対し、$\pi'_j u = \pi_j$ を満たす同型射 $u \colon L \to L'$ がただ1つ存在する)
  - Proof (極限の定義は、$(L, \pi)$ が関手 $\mathrm{Cone}(-, D)$ の普遍元であることを述べている。反変関手なので $\mathcal{C}^{\mathrm{op}}$ で考え、Proposition 4.1-2 を適用する)

- **2. 基本的な極限**
  - Definition 5.2-2 (終対象・直積・等化子・引き戻し：空の図式の極限を終対象（terminal object）という。どの対象からも射がちょうど1つある対象である。； 離散な図式 $(A_j)$ の極限を直積（product、積）といい、$\prod_j A_j$ と書く。2つの場合は $A \times B$ である。； 平行な射 $f, g \colon A \to B$ の極限を等化子（equalizer、イコライザ） $\mathrm{Eq}(f, g)$ という。射 $e \colon E \to A$ で $f e = g e$ を満たし、普遍的なものである。； $A \xrightarrow{f} C \xleftarrow{g} B$ の極限を引き戻し（pullback、ファイバー積 fiber product） $A \times_C B$ という)
  - Example 5.2-2 (集合の圏の場合：$\mathbf{Set}$ の終対象は1点集合、直積は通常の直積である。等化子と引き戻しは次の集合である。 $\mathrm{Eq}(f, g) = \{a \in A \mid f(a) = g(a)\}, A \times_C B = \{(a, b) \mid f(a) = g(b)\}$ 等化子の普遍性は、$f u = g u$ を満たす写像 $u$ の値が必ずこの部分集合に入ることから従う)
  - Example 5.2-3 (群と位相空間の場合：$\mathbf{Grp}$ の直積は直積群、$\mathbf{Top}$ の直積は直積位相をもつ直積である。$\mathbf{Ab}$ で $f$ と零写像の等化子は、$\ker f$ の包含である。引き戻しで $B$ を $C$ の部分集合とし $g$ を包含とすると、$A \times_C B$ は逆像 $f^{-1}(B)$ になる)
  - Proposition 5.2-2 (等化子と引き戻しのモノ射：次が成り立つ。 (1) 等化子 $e \colon E \to A$ はモノ射である。 (2) 引き戻しの射影 $p \colon A \times_C B \to A$、$q \colon A \times_C B \to B$ について、$g$ がモノ射ならば $p$ もモノ射である)
  - Proof ((1) $e x = e y$ とする。射 $a = e x$ は $f a = g a$ を満たすので、$e u = a$ となる $u$ はただ1つである。$x, y$ はともにこれを満たすので $x = y$ である。 (2) $p x = p y$ とする)

- **3. 極限の存在**
  - Theorem 5.2-1 (直積と等化子による極限の構成：圏 $\mathcal{C}$ がすべての小さい直積と等化子をもてば、$\mathcal{C}$ はすべての小さい図式の極限をもつ)
  - Proof (図式 $D$ に対し、$P = \prod_j D_j$ と、$\mathcal{J}$ の射 $\alpha$ 全体にわたる $Q = \prod_{\alpha} D_{\mathrm{cod}\,\alpha}$ をとる。ここで $\mathrm{cod}\,\alpha$ は $\alpha$ の終域である)
  - Corollary 5.2-1 (集合の圏は完備：$\mathbf{Set}$ は完備であり、図式 $D$ の極限は整合的な族の集合である。 $\lim D = \bigl\{ (x_j) \in \textstyle\prod_j D_j \bigm| D(\alpha)(x_j) = x_k \bigr\}$ ここで条件は $\mathcal{J}$ のすべての射 $\alpha \colon j \to k$ について課す)
  - Proof ($\mathbf{Set}$ には直積と等化子があるので、Theorem 5.2-1 を適用できる。構成した $L$ は、$P$ の元のうち $s$ と $t$ の値が一致するものの集合であり、これは上の式である)
  - Example 5.2-4 (p 進整数：素数 $p$ について、順序の反対向きの図式 $\cdots \to \mathbb{Z}/p^3 \to \mathbb{Z}/p^2 \to \mathbb{Z}/p$（射は自然な還元）を考える。$\mathbf{Ring}$ における極限は、整合的な剰余の列 $(x_n)$、$x_{n+1} \equiv x_n \pmod{p^n}$ の全体である。これがp 進整数環（ring of p-adic integers） $\mathbb{Z}_p$ である)
  - Remark (極限という名前：「射影極限」「逆極限」という名前は、Example 5.2-4 のような列の極限に由来します。圏論の極限は、解析の数列の極限とは別の概念です。ただし、有限の情報の整合的な積み重ねで対象を定めるという点には、近似の考え方が表れています)

### §5.3 余極限の定義と例
**内容:** 普遍性を持つ始錐としての余極限と余積等の例

- **1. 余極限の定義**
  - Definition 5.3-1 (余極限：図式 $D \colon \mathcal{J} \to \mathcal{C}$ の余極限（colimit、帰納極限、順極限、直極限）とは、次の性質をもつ余錐 $(L, \iota)$ である。任意の余錐 $(N, \lambda)$ に対し、すべての $j$ で次を満たす射 $u \colon L \to N$ がただ1つ存在する。 $u \circ \iota_j = \lambda_j$ 頂点を $\mathrm{colim}\, D$ または $\varinjlim D$ と書く。離散な図式の余極限を余積（coproduct、直和） $\coprod_j A_j$、平行な射の余極限を余等化子（coequalizer）、$A \leftarrow C \to B$ の余極限を押し出し（pushout、融合和） $A \sqcup_C B$ という。空の図式の余極限を始対象（initial object）という)
  - Example 5.3-1 (集合の圏の余積と余等化子：$\mathbf{Set}$ の始対象は空集合、余積は非交和である。非交和からの写像は、各成分からの写像の組とちょうど対応するからである。$f, g \colon A \to B$ の余等化子は、すべての $a \in A$ で $f(a)$ と $g(a)$ を同一視する、最小の同値関係による商集合 $B / {\sim}$ である)
  - Example 5.3-2 (余積のさまざまな姿：$\mathbf{Top}$：非交和に直和位相を入れたもの。； $\mathbf{Ab}$：直和 $A \oplus B$。準同型 $f, g$ の組は $(a, b) \mapsto f(a) + g(b)$ とただ一通りに対応する。； $\mathbf{Grp}$：自由積 $A \ast B$（3-13 位相幾何学）。； 順序集合：上限)
  - Theorem 5.3-1 (集合の圏は余完備：$\mathbf{Set}$ の任意の小さい図式 $D$ は余極限をもつ。非交和 $\coprod_j D_j$ の元を $(j, x)$ と書き、すべての $\alpha \colon j \to k$ と $x \in D_j$ で次を同一視する最小の同値関係を $\sim$ とする。 $(j, x) \sim (k, D(\alpha)(x))$ このとき、商集合と、$\iota_j(x) = [j, x]$ が余極限を与える)
  - Proof ($\sim$ の定め方から $\iota_k D(\alpha) = \iota_j$ なので、余錐である。余錐 $(N, \lambda)$ に対し、$u[j, x] = \lambda_j(x)$ と定める)

- **2. 貼り合わせとしての余極限**
  - Example 5.3-3 (増大列の合併：包含の列 $X_0 \subset X_1 \subset X_2 \subset \cdots$ の $\mathbf{Set}$ における余極限は、合併 $\bigcup_n X_n$ である。合併の上の写像は、整合的な写像の列 $\lambda_n \colon X_n \to N$ とちょうど対応する)
  - Example 5.3-4 (空間と群の押し出し：位相空間 $X$ が開集合 $U, V$ の合併のとき、包含からなる $U \leftarrow U \cap V \to V$ の押し出しは $X$ である。$U, V$ で連続で $U \cap V$ で一致する写像は、貼り合わせて $X$ 上の連続写像になるからである。また $\mathbf{Grp}$ の押し出しは融合積である)
  - Example 5.3-5 (アーベル群の余極限：$\mathbf{Ab}$ には直和があり、$f, g \colon A \to B$ の余等化子は商群 $B / \mathrm{Im}(f - g)$ である。よって $\mathbf{Ab}$ は余完備である。図式 $D$ の余極限は、直和 $\bigoplus_j D_j$ を、$\iota_k(D(\alpha) x) - \iota_j(x)$ の全体が生成する部分群で割ったものになる)
  - Remark (極限と余極限の非対称性：圏の公理は双対ですが、$\mathbf{Set}$ は自分の反対圏と同値ではありません。そのため、$\mathbf{Set}$ では極限が部分集合、余極限が商集合という、性質の異なる構成になります)

### §5.4 関手と極限の保存
**内容:** 関手が極限を保存・反映することの定義と、hom関手による極限の保存

- **1. 保存と反映**
  - Definition 5.4-1 (極限の保存と反映：関手 $F \colon \mathcal{C} \to \mathcal{D}$ と図式 $D \colon \mathcal{J} \to \mathcal{C}$ を考える。$F$ が $D$ の極限を保存する（preserve）とは、$D$ の任意の極限錐 $\lambda$ に対し $F\lambda$ が $FD$ の極限錐になることをいう。$F$ が反映する（reflect）とは、錐 $\lambda$ に対し $F\lambda$ が極限錐ならば $\lambda$ が極限錐であることをいう。余極限についても同様に定める)
  - Example 5.4-1 (保存する例と保存しない例：忘却関手 $U \colon \mathbf{Grp} \to \mathbf{Set}$ は直積を保存する。直積群の台集合は、台集合の直積である。一方、余積は保存しない。$\mathbb{Z}/2 \ast \mathbb{Z}/2$ は無限群だが、台集合の非交和は4元である)
  - Proposition 5.4-1 (充満忠実関手は極限を反映する：充満忠実な関手は、すべての極限を反映する)
  - Proof ($\lambda \colon \Delta_L \Rightarrow D$ を錐とし、$F\lambda$ が極限錐であるとする)

- **2. hom 関手と極限**
  - Theorem 5.4-1 (hom 関手は極限を保存する：圏 $\mathcal{C}$ の任意の対象 $A$ に対し、$h^A = \mathrm{Hom}(A, -)$ は $\mathcal{C}$ に存在するすべての小さい極限を保存する。すなわち次が成り立つ。 $\mathrm{Hom}(A, \lim D) \cong \lim \mathrm{Hom}(A, D(-))$)
  - Proof ($(L, \pi)$ を $D$ の極限錐とする)
  - Corollary 5.4-1 (反変 hom 関手と余極限：任意の対象 $A$ に対し、反変 hom 関手は余極限を極限に移す。 $\mathrm{Hom}(\mathrm{colim}\, D, A) \cong \lim \mathrm{Hom}(D(-), A)$)
  - Proof ($\mathcal{C}$ の余極限は $\mathcal{C}^{\mathrm{op}}$ の極限であり、$\mathrm{Hom}_{\mathcal{C}}(-, A) = \mathrm{Hom}_{\mathcal{C}^{\mathrm{op}}}(A, -)$ である)
  - Example 5.4-2 (直和の双対空間：$\mathbf{Vect}_k$ で $A = k$ とし、離散な図式 $(V_i)$ に Corollary 5.4-1 を適用すると、次を得る。 $\Bigl( \bigoplus_i V_i \Bigr)^{\ast} \cong \prod_i V_i^{\ast}$ 無限個の直和の双対は、直和ではなく直積になる)
  - Example 5.4-3 (忘却関手は極限を保存する：$\mathbf{Grp}$、$\mathbf{Ab}$、$\mathbf{Ring}$、$\mathbf{Top}$ の忘却関手は表現可能なので（Example 4.1-1、$\mathbf{Ab}$ は $\mathbb{Z}$）、すべての極限を保存する。そのため、これらの圏の極限の台集合は、$\mathbf{Set}$ の極限と一致する。表現可能でない関手を見分けるには、極限を保存しないことを示せばよい)
  - Remark (保存されない構成：Example 4.1-3 のべき集合関手は、終対象である1点集合を2点集合に送るので、極限を保存しません。このことからも、表現可能でないことがわかります。次章の随伴関手では、保存される側がはっきりと定まります。右随伴は極限を、左随伴は余極限を保存します)

---

## Chapter 6: 随伴関手
**テーマ:** 数学に普遍的に現れる対の概念の定式化

### §6.1 随伴の定義
**内容:** hom集合間の自然な全単射による随伴の定義

- **1. hom 集合による定義**
  - Definition 6.1-1 (随伴：関手 $F \colon \mathcal{C} \to \mathcal{D}$ と $G \colon \mathcal{D} \to \mathcal{C}$ の随伴（adjunction）とは、対象 $A \in \mathcal{C}$、$B \in \mathcal{D}$ についての全単射の族 $\varphi_{A, B} \colon \mathrm{Hom}_{\mathcal{D}}(F A, B) \to \mathrm{Hom}_{\mathcal{C}}(A, G B)$ で、$A$ と $B$ について自然なものをいう。自然とは、任意の $a \colon A' \to A$、$b \colon B \to B'$、$f \colon FA \to B$ について次が成り立つことである。 $\varphi(b \circ f \circ F a) = G b \circ \varphi(f) \circ a$ このとき $F$ を $G$ の左随伴（left adjoint）、$G$ を $F$ の右随伴（right adjoint）といい、$F \dashv G$ と書く)
  - Example 6.1-1 (自由ベクトル空間：$F S = k^{(S)}$、$U$ を忘却関手とする。線形写像 $f \colon k^{(S)} \to V$ を基底への制限 $\varphi(f) = f|_S$ に送ると、全単射になる。$a \colon S' \to S$、$b \colon V \to V'$ について、$b f F a$ を $s \in S'$ に適用すると $b(f(a(s)))$ なので、自然性が成り立つ。よって $F \dashv U$ である)

- **2. 単位と余単位**
  - Definition 6.1-2 (単位・余単位：随伴 $F \dashv G$ に対し、次の射をそれぞれ単位（unit）、余単位（counit）の成分という。 $\eta_A = \varphi(\mathrm{id}_{F A}) \colon A \to G F A, \varepsilon_B = \varphi^{-1}(\mathrm{id}_{G B}) \colon F G B \to B$)
  - Example 6.1-2 (自由ベクトル空間の単位と余単位：Example 6.1-1 では、$\eta_S \colon S \to U k^{(S)}$ は基底の埋め込みである。$\varepsilon_V \colon k^{(U V)} \to V$ は、$V$ の元を基底とする形式的な一次結合 $\sum c_i [v_i]$ を、$V$ の中で実際に計算した元 $\sum c_i v_i$ に送る)
  - Proposition 6.1-1 (単位と余単位による表示：随伴 $F \dashv G$ について次が成り立つ。 (1) $\varphi(f) = G f \circ \eta_A$、$\varphi^{-1}(g) = \varepsilon_B \circ F g$ である。 (2) $\eta \colon \mathrm{Id}_{\mathcal{C}} \Rightarrow G F$ と $\varepsilon \colon F G \Rightarrow \mathrm{Id}_{\mathcal{D}}$ は自然変換である)
  - Proof ((1) 自然性により $\varphi(f \circ \mathrm{id}_{FA}) = G f \circ \varphi(\mathrm{id}_{FA}) = G f\, \eta_A$ である)
  - Theorem 6.1-1 (三角恒等式：自然変換 $\eta \colon \mathrm{Id} \Rightarrow G F$、$\varepsilon \colon F G \Rightarrow \mathrm{Id}$ が随伴 $F \dashv G$ の単位と余単位であるための必要十分条件は、次の2つの三角恒等式（triangle identities）が成り立つことである。 $\varepsilon_{F A} \circ F \eta_A = \mathrm{id}_{F A}, G \varepsilon_B \circ \eta_{G B} = \mathrm{id}_{G B}$)
  - Proof (必要性。Proposition 6.1-1 (1) を使う。$\mathrm{id}_{FA} = \varphi^{-1}(\eta_A) = \varepsilon_{FA}\, F \eta_A$ である)
  - Theorem 6.1-2 (普遍射による随伴の構成：関手 $G \colon \mathcal{D} \to \mathcal{C}$ が左随伴をもつための必要十分条件は、$\mathcal{C}$ の各対象 $A$ から $G$ への普遍射が存在することである)
  - Proof (必要性。$F \dashv G$ とする。$g \colon A \to G X$ に対し、$G(\overline{g}) \eta_A = g$ は $\varphi(\overline{g}) = g$ と同じなので、$\overline{g} = \varphi^{-1}(g)$ がただ1つの解である。 十分性)
  - Remark (随伴の読み方：$F \dashv G$ の記号では、短い横棒の側が左随伴です。左随伴は「射の始域」で働き、右随伴は「射の終域」で働く、と覚えると混乱しません。随伴の概念は、1958年にカンが導入しました)

### §6.2 随伴の例
**内容:** 自由と忘却、直積と冪などの随伴現象

- **1. 自由と忘却、そして埋め込み**
  - Example 6.2-1 (代数の随伴：次の左側が、右側の関手の左随伴である。 自由群 $F \dashv U \colon \mathbf{Grp} \to \mathbf{Set}$； アーベル化 $\dashv$ 包含 $\mathbf{Ab} \to \mathbf{Grp}$； 多項式環 $S \mapsto \mathbb{Z}[S] \dashv U \colon \mathbf{CRing} \to \mathbf{Set}$； いずれも、普遍射の存在と Theorem 6.1-2 による。たとえば写像 $S \to U R$ は、変数への代入として、環準同型 $\mathbb{Z}[S] \to R$ にただ一通りに拡張される)
  - Example 6.2-2 (商体：整域と単射な環準同型の圏をとり、体の圏からこの圏への包含関手を考える。整域 $R$ から商体への埋め込み $R \to \mathrm{Frac}(R)$ は普遍射である。体 $K$ への単射準同型は、$a / b \mapsto f(a) f(b)^{-1}$ としてただ一通りに拡張できる（3-9 環論）。よって商体をとる操作は、包含の左随伴である。単射に限らないと、この式が定義できない)
  - Proposition 6.2-1 (離散位相と密着位相：$U \colon \mathbf{Top} \to \mathbf{Set}$ を忘却関手、$D S$、$I S$ を集合 $S$ に離散位相、密着位相を入れた空間とする。次が成り立つ。 $D \dashv U \dashv I$)
  - Proof (離散空間からの写像はすべて連続なので、$\mathrm{Hom}_{\mathbf{Top}}(DS, X) = \mathrm{Hom}_{\mathbf{Set}}(S, UX)$ である)

- **2. 積と冪、順序の随伴**
  - Theorem 6.2-1 (直積と写像の集合：集合 $A$ を固定し、集合 $Y$ に写像の全体 $Y^A = \mathrm{Hom}(A, Y)$ を対応させる。次が成り立つ。 $(- \times A) \dashv (-)^A$)
  - Proof ($f \colon X \times A \to Y$ に対し、$\varphi(f)(x)(a) = f(x, a)$ と定める。$g \colon X \to Y^A$ に $(x, a) \mapsto g(x)(a)$ を対応させる写像が逆である)
  - Example 6.2-3 (テンソル積と線形写像の空間：ベクトル空間 $V$ を固定する。双線形写像 $X \times V \to Y$ は、線形写像 $X \otimes V \to Y$ とも、線形写像 $X \to \mathrm{Hom}_k(V, Y)$ とも対応する。よって次の自然な同型があり、$(- \otimes V) \dashv \mathrm{Hom}_k(V, -)$ である。 $\mathrm{Hom}(X \otimes V, Y) \cong \mathrm{Hom}(X, \mathrm{Hom}(V, Y))$)
  - Definition 6.2-1 (ガロア接続：順序集合の間の単調写像 $f \colon P \to Q$、$g \colon Q \to P$ が、任意の $p \in P$、$q \in Q$ で次を満たすとき、組 $(f, g)$ をガロア接続（Galois connection）という。 $f(p) \leq q \iff p \leq g(q)$)
  - Example 6.2-4 (切り上げと切り捨て：包含 $i \colon \mathbb{Z} \to \mathbb{R}$ を考える。任意の実数 $x$ と整数 $n$ について、$\lceil x \rceil \leq n$ は $x \leq n$ と同値であり、$n \leq x$ は $n \leq \lfloor x \rfloor$ と同値である。よって、切り上げ $\dashv i \dashv$ 切り捨て、となる)
  - Example 6.2-5 (量化子は逆像の随伴：射影 $p \colon X \times Y \to X$ の逆像 $p^{-1} \colon \mathcal{P}(X) \to \mathcal{P}(X \times Y)$ を考える。$R \subset X \times Y$ に対し、$\exists R = \{x \mid \exists y\, (x, y) \in R\}$、$\forall R = \{x \mid \forall y\, (x, y) \in R\}$ とおく。次の同値により $\exists \dashv p^{-1} \dashv \forall$ である。 $\exists R \subset S \iff R \subset p^{-1} S, S \subset \forall R \iff p^{-1} S \subset R$)
  - Remark (随伴を見つけるこつ：ある関手の左随伴を探すときは、「$A$ から $G X$ への射を最も無駄なく表す対象は何か」を考えます。それが普遍射の始まりです。左随伴は自由に作る方向、右随伴は条件を満たす最大のものを選ぶ方向になることが多いです)

### §6.3 随伴の一意性と性質
**内容:** 随伴関手の一意性や合成、極限保存の性質

- **1. 一意性と合成**
  - Theorem 6.3-1 (随伴の一意性：$F$ と $F'$ がともに $G$ の左随伴ならば $F \cong F'$ である。$G$ と $G'$ がともに $F$ の右随伴ならば $G \cong G'$ である)
  - Proof ($\eta, \eta'$ をそれぞれの単位とする。各 $A$ で $\eta_A$ と $\eta'_A$ は $A$ から $G$ への普遍射なので（Theorem 6.1-2）、$G(u_A)\, \eta_A = \eta'_A$ となる同型射 $u_A \colon FA \to F'A$ がただ1つある)
  - Example 6.3-1 (自由アーベル群の2つの作り方：包含 $\mathbf{Ab} \to \mathbf{Grp}$ と忘却 $\mathbf{Grp} \to \mathbf{Set}$ の合成は、$\mathbf{Ab}$ の忘却関手である。自由群をアーベル化した群も、直和 $\mathbb{Z}^{(S)}$ も、その左随伴の値なので同型である)
  - Theorem 6.3-2 (随伴の合成：$F \dashv G$（$F \colon \mathcal{C} \to \mathcal{D}$）かつ $H \dashv K$（$H \colon \mathcal{D} \to \mathcal{E}$）ならば、次が成り立つ。 $H F \dashv G K$)
  - Proof (自然な全単射を2回使う)

- **2. 極限の保存**
  - Theorem 6.3-3 (右随伴は極限を保存する：関手 $G \colon \mathcal{D} \to \mathcal{C}$ が左随伴 $F$ をもつならば、$G$ は $\mathcal{D}$ に存在するすべての極限を保存する)
  - Proof ($(L, \pi)$ を $D$ の極限錐とする。$(N, \lambda)$ を $GD$ の上の錐とし、$\mu_j = \varphi^{-1}(\lambda_j) \colon F N \to D_j$ とおく。$\varphi$ の自然性により次が成り立つ)
  - Corollary 6.3-1 (左随伴は余極限を保存する：関手 $F \colon \mathcal{C} \to \mathcal{D}$ が右随伴をもつならば、$F$ は $\mathcal{C}$ に存在するすべての余極限を保存する)
  - Proof ($F \dashv G$ ならば $G^{\mathrm{op}} \dashv F^{\mathrm{op}}$ である。よって $F^{\mathrm{op}}$ は右随伴であり、Theorem 6.3-3 により極限を保存する。これは $F$ が余極限を保存することである)
  - Example 6.3-2 (保存性の使い方：自由群関手は左随伴なので、$F(S \sqcup T) \cong F S \ast F T$ である。； $- \otimes V$ は左随伴なので、直和と可換である。すなわち $(X \oplus Y) \otimes V \cong (X \otimes V) \oplus (Y \otimes V)$ である。； アーベル化は左随伴なので、$(G \ast H)^{\mathrm{ab}} \cong G^{\mathrm{ab}} \oplus H^{\mathrm{ab}}$ である)
  - Example 6.3-3 (右随伴がないことの判定：忘却関手 $U \colon \mathbf{Grp} \to \mathbf{Set}$ は右随伴をもたない。もし右随伴をもてば、$U$ は左随伴となるので、始対象を始対象に送る。しかし、始対象である自明な群の台集合は1点であり、空集合ではない)
  - Remark (随伴関手定理：フレイドの随伴関手定理は、次を主張します。$\mathcal{D}$ が完備で、$G$ がすべての小さい極限を保存し、各対象 $A$ について「解集合条件」という大きさの条件が満たされれば、$G$ は左随伴をもちます)

---

## Chapter 7: モナド
**テーマ:** 随伴から生じる自己関手と代数構造の記述

### §7.1 モナドの定義
**内容:** 自己関手、乗法、単位からなる構造とモナドの公理

- **1. モナドの定義**
  - Definition 7.1-1 (モナド：圏 $\mathcal{C}$ の上のモナド（monad、トリプル triple） $(T, \eta, \mu)$ とは、自己関手 $T$ と、2つの自然変換 $\eta \colon \mathrm{Id}_{\mathcal{C}} \Rightarrow T, \mu \colon T^2 \Rightarrow T$ の組で、各対象 $A$ について次を満たすものである。 (1) 結合律： $\mu_A \circ T \mu_A = \mu_A \circ \mu_{T A}$ (2) 単位律： $\mu_A \circ T \eta_A = \mathrm{id}_{T A} = \mu_A \circ \eta_{T A}$ $\eta$ を単位（unit）、$\mu$ を乗法（multiplication）という)
  - Example 7.1-1 (べき集合モナド：$T = \mathcal{P}$ を、像で写像を移す共変なべき集合関手とする。$\eta_A(a) = \{a\}$、$\mu_A(\mathcal{S}) = \bigcup \mathcal{S}$（$\mathcal{S}$ は部分集合の集合）とする。結合律は、集合の3段の入れ子を、内側から合併しても外側から合併しても、同じ集合になることである。単位律は、$S \subset A$ について次の2式である。 $\bigcup \{\{a\} \mid a \in S\} = S, \bigcup \{S\} = S$)
  - Example 7.1-2 (列のモナド：集合 $A$ の元の有限列（空列を含む）の全体を $T A = A^{\ast}$ とする。$\eta_A(a) = (a)$ は長さ1の列、$\mu_A$ は「列の列」を順につないで1つの列にする写像とする。たとえば次のようになる。 $\mu_A\bigl(((a, b), (), (c))\bigr) \quad = (a, b, c)$ つなぐ順序は結果に影響しないので結合律が成り立つ。1元の列に包んでからつないでも元に戻るので、単位律も成り立つ)
  - Example 7.1-3 (モノイドの作用のモナド：モノイド $M$ を固定し、$T A = M \times A$ とする。$\eta_A(a) = (1, a)$、$\mu_A(m, (n, a)) = (m n, a)$ とする。結合律と単位律は、$M$ の結合法則と単位元の法則そのものである)

- **2. 順序集合の上のモナド**
  - Definition 7.1-2 (閉包作用素：順序集合 $P$ の上の単調写像 $c \colon P \to P$ が、任意の $p \in P$ で次を満たすとき、$c$ を閉包作用素（closure operator）という。 $p \leq c(p), c(c(p)) \leq c(p)$)
  - Example 7.1-4 (位相の閉包と部分群の生成：位相空間の部分集合に閉包を対応させる写像は、べき集合の上の閉包作用素である。群の部分集合に、それが生成する部分群を対応させる写像も閉包作用素である)
  - Proposition 7.1-1 (順序集合のモナド：順序集合を圏とみるとき、その上のモナドは閉包作用素と一対一に対応する)
  - Proof (自己関手は単調写像 $c$ である。自然変換 $\eta \colon \mathrm{Id} \Rightarrow c$ があるとは各 $p$ で $p \leq c(p)$ であること、$\mu \colon c^2 \Rightarrow c$ があるとは $c(c(p)) \leq c(p)$ であることである)
  - Remark (自己関手の圏のモノイド：自己関手と自然変換のなす圏では、関手の合成が「積」の役割を果たします。この積に関するモノイドがモナドです。「モナドは自己関手の圏のモノイド対象である」という言い方は、この意味です)

### §7.2 随伴から生まれるモナド
**内容:** 随伴関手対からモナドが構成される仕組み

- **1. 随伴からモナドを作る**
  - Theorem 7.2-1 (随伴の定めるモナド：随伴 $F \dashv G$（$F \colon \mathcal{C} \to \mathcal{D}$）の単位を $\eta$、余単位を $\varepsilon$ とする。$T = GF$ と次の $\mu$ により、$(T, \eta, \mu)$ は $\mathcal{C}$ の上のモナドになる。 $\mu_A = G \varepsilon_{F A} \colon G F G F A \to G F A$)
  - Proof ($\mu = G \varepsilon F$ は、自然変換のウィスカリングなので自然である。 単位律。$\mu_A\, T \eta_A = G(\varepsilon_{FA}\, F \eta_A) = G(\mathrm{id}_{FA})$ である)

- **2. 例の確認**
  - Example 7.2-1 (自由モノイド：$\mathbf{Mon}$ をモノイドと準同型の圏、$U \colon \mathbf{Mon} \to \mathbf{Set}$ を忘却関手とする。有限列の全体 $A^{\ast}$ は、列の連結を積、空列を単位元とするモノイドであり、$U$ の左随伴の値である。写像 $g \colon A \to U M$ は、$(a_1, \dots, a_n) \mapsto g(a_1) \cdots g(a_n)$ にただ一通りに拡張されるからである。余単位 $\varepsilon_M$ は、$M$ の元の列を $M$ の中で掛け合わせる写像である。$M = A^{\ast}$ とすると、$\mu_A = U \varepsilon_{A^{\ast}}$ は列の連結になる)
  - Example 7.2-2 (自由ベクトル空間：随伴 $k^{(-)} \dashv U$ のモナドは、$T S$ が $S$ の元の形式的な一次結合の全体である。$\eta_S(s) = s$ であり、$\mu_S$ は「一次結合の一次結合」を分配法則で展開する写像である。たとえば $u = s + t$、$v = s - t$ のとき、次のようになる。 $\mu_S(2 [u] + [v]) = 3 s + t$)
  - Example 7.2-3 (ガロア接続の閉包：ガロア接続 $(f, g)$ のモナドは、閉包作用素 $g f$ である。体の拡大のガロア対応（3-10 体論I）では、中間体や部分群を2回対応させる操作がこれにあたり、ガロア拡大では恒等写像になる)
  - Example 7.2-4 (モノイドの作用：$M$ 集合と $M$ 写像の圏から $\mathbf{Set}$ への忘却関手は、左随伴 $A \mapsto M \times A$ をもつ。ここで $M$ は第1成分に左から作用する。写像 $g \colon A \to X$ は $(m, a) \mapsto m \cdot g(a)$ に拡張されるからである。得られるモナドは Example 7.1-3 である)
  - Remark (随伴からモナドへの対応で失われるもの：$T = GF$ だけを見ると、途中で経由した圏 $\mathcal{D}$ は見えなくなります。それでも、代数系の場合には、$T$ から $\mathcal{D}$ が復元できることが多いです。群や環やベクトル空間は、いずれも集合の上のモナドから復元されます)

### §7.3 クライスリ圏とアイレンベルク＝ムーア圏
**内容:** モナドを用いた2つの特徴的な圏の構成

- **1. クライスリ圏**
  - Definition 7.3-1 (クライスリ圏：モナド $T$ のクライスリ圏（Kleisli category） $\mathcal{C}_T$ を次で定める。対象は $\mathcal{C}$ と同じで、射 $A \to B$ は $\mathcal{C}$ の射 $f \colon A \to T B$ とする。$f$ と $g \colon B \to T C$ の合成は次のとおりとする。 $g \bullet f = \mu_C \circ T g \circ f$ 恒等射は $\eta_A \colon A \to T A$ とする)
  - Example 7.3-1 (関係の圏：べき集合モナドでは、射 $f \colon A \to \mathcal{P}(B)$ は関係 $R = \{(a, b) \mid b \in f(a)\}$ と対応する。合成は $(g \bullet f)(a) = \bigcup_{b \in f(a)} g(b)$ であり、関係の合成になる。恒等射は $a \mapsto \{a\}$、すなわち対角関係である。よって $\mathbf{Set}_{\mathcal{P}}$ は集合と関係の圏である)
  - Proposition 7.3-1 (クライスリ圏は圏：$\mathcal{C}_T$ の合成は結合律を満たし、$\eta$ は恒等射である)
  - Proof (単位律。$f \colon A \to T B$ について、$\eta$ の自然性と単位律により次が成り立つ)

- **2. アイレンベルク＝ムーア圏**
  - Definition 7.3-2 (モナドの代数：モナド $T$ の代数（algebra、$T$ 代数）とは、対象 $A$ と射 $a \colon T A \to A$ の組で、次を満たすものである。 $a \circ \eta_A = \mathrm{id}_A, a \circ \mu_A = a \circ T a$ 代数の準同型（homomorphism） $(A, a) \to (B, b)$ とは、$f a = b\, T f$ を満たす射 $f \colon A \to B$ である。代数と準同型のなす圏をアイレンベルク＝ムーア圏（Eilenberg–Moore category） $\mathcal{C}^T$ という)
  - Example 7.3-2 (列のモナドの代数はモノイド：列のモナドの代数 $a \colon A^{\ast} \to A$ をとる。$x y = a((x, y))$、$e = a(())$ とおく。第2の式を列の列 $((x, y), (z))$ に適用すると、$a((xy, z)) = a((x, y, z))$ となる。ここで $a((z)) = z$ を使った。同様に $((x), (y, z))$ から $a((x, yz)) = a((x, y, z))$ を得るので、$(xy)z = x(yz)$ である。$((), (x))$ と $((x), ())$ から $e x = x = x e$ を得る。逆にモノイドは、列を掛け合わせる写像により代数になる)
  - Theorem 7.3-1 (自由代数の随伴：$F^T A = (TA, \mu_A)$、$F^T f = T f$ と定め、$U^T(A, a) = A$ とする。次が成り立つ。 (1) $F^T \dashv U^T$ である。 (2) この随伴の定めるモナドは $(T, \eta, \mu)$ である)
  - Proof ((1) モナドの公理により $(TA, \mu_A)$ は代数であり、$\mu$ の自然性により $T f$ は準同型である。代数 $(B, b)$ と射 $g \colon A \to B$ に対し、$\overline{g} = b\, T g$ とおく)
  - Theorem 7.3-2 (クライスリ圏は自由代数の圏：次の関手 $K \colon \mathcal{C}_T \to \mathcal{C}^T$ は充満忠実である。 $K A = (T A, \mu_A), K f = \mu_B \circ T f$ したがって $\mathcal{C}_T$ は、自由代数全体のなす $\mathcal{C}^T$ の充満部分圏と圏同値である)
  - Proof ($K f$ は、Theorem 7.3-1 の $\overline{f}$（$B$ を $TB$ とした場合）なので、準同型である。$K \eta_A = \mu_A T\eta_A = \mathrm{id}$ である)
  - Example 7.3-3 (自由代数でない代数：ベクトル空間のモナドでは、代数はベクトル空間であり、すべての空間は基底をもつので自由代数である。一方、アーベル群のモナドでは、$\mathbb{Z}/2$ は代数だが自由でない。この場合、$\mathcal{C}_T$ は $\mathcal{C}^T$ より真に小さい)
  - Remark (モナディックな関手：随伴 $F \dashv G$ から作ったモナドの代数の圏が、もとの $\mathcal{D}$ と同値になるとき、$G$ をモナディックであるといいます。群、環、加群の忘却関手はモナディックです)

---

## Chapter 8: アーベル圏と完全系列
**テーマ:** 加法的な構造を持つ圏の公理化

### §8.1 加法圏とアーベル圏の定義
**内容:** 加法圏の定義とアーベル圏の公理

- **1. 加法圏**
  - Definition 8.1-1 (前加法圏と零対象：各 $\mathrm{Hom}(A, B)$ がアーベル群の構造をもち、合成が双加法的である圏を前加法圏（preadditive category、$\mathbf{Ab}$ 豊穣圏）という。すなわち、次が成り立つ。 $g \circ (f + f') = g \circ f + g \circ f', (g + g') \circ f = g \circ f + g' \circ f$ 始対象かつ終対象である対象を零対象（zero object）といい、$0$ と書く)
  - Example 8.1-1 (行列の圏は前加法圏：$\mathbf{Mat}_k$ では、同じ型の行列の和が定まり、積は分配法則を満たす。対象 $0$ との間の射は空の行列だけなので、$0$ は零対象である)
  - Definition 8.1-2 (双積と加法圏：前加法圏の対象 $A, B$ の双積（biproduct、直和）とは、対象 $S$ と射 $i_1 \colon A \to S$、$i_2 \colon B \to S$、$p_1 \colon S \to A$、$p_2 \colon S \to B$ の組で、次を満たすものである。 $p_1 i_1 = \mathrm{id}_A, \quad p_2 i_2 = \mathrm{id}_B, p_2 i_1 = 0, \quad p_1 i_2 = 0, i_1 p_1 + i_2 p_2 = \mathrm{id}_S$ $S$ を $A \oplus B$ と書く。零対象と、任意の2対象の双積をもつ前加法圏を加法圏（additive category）という)
  - Example 8.1-2 (行列の双積：$\mathbf{Mat}_k$ では $m \oplus n = m + n$ である。$i_1$、$p_1$ は単位行列と零行列を並べた区分行列で、5つの等式は区分行列の積の計算である。よって $\mathbf{Mat}_k$ は加法圏である)
  - Proposition 8.1-1 (直積と双積：前加法圏の対象 $A, B$ について、次の3つは同値である。 (1) 直積 $A \times B$ が存在する。 (2) 余積 $A \sqcup B$ が存在する。 (3) 双積 $A \oplus B$ が存在する)
  - Proof ((3) ならば (1)：$f \colon X \to A$、$g \colon X \to B$ に対し $u = i_1 f + i_2 g$ とおくと $p_1 u = f$、$p_2 u = g$ である。$u'$ も同じ条件を満たせば、$u' = (i_1 p_1 + i_2 p_2) u' = u$ である)

- **2. 核と余核、アーベル圏**
  - Definition 8.1-3 (核と余核：零対象をもつ前加法圏の射 $f \colon A \to B$ の核（kernel）とは、$f$ と $0$ の等化子 $k \colon K \to A$ である。すなわち $f k = 0$ であり、$f x = 0$ を満たす任意の $x$ が $x = k u$ とただ一通りに表される。双対に、余核（cokernel） $c \colon B \to C$ は $f$ と $0$ の余等化子である。$K$、$C$ を $\mathrm{Ker}\, f$、$\mathrm{Coker}\, f$ とも書く)
  - Example 8.1-3 (加群の核と余核：加群の準同型 $f \colon M \to N$ の核は、部分加群 $\{x \mid f(x) = 0\}$ の包含である。余核は商への射影 $N \to N / \mathrm{Im}\, f$ である。$g f = 0$ を満たす $g$ は $\mathrm{Im}\, f$ を消すので、商をただ一通りに経由する)
  - Definition 8.1-4 (アーベル圏：加法圏が次の条件を満たすとき、アーベル圏（abelian category）という。 (1) すべての射が核と余核をもつ。 (2) すべてのモノ射は、ある射の核である。 (3) すべてのエピ射は、ある射の余核である)
  - Example 8.1-4 (有限次元空間の圏：$\mathbf{FinVect}_k$ はアーベル圏である。核と余核は有限次元の部分空間と商空間である。単射 $m \colon V \to W$ は、射影 $W \to W / m(V)$ の核であり、全射 $e$ は包含 $\mathrm{Ker}\, e \to V$ の余核である)
  - Lemma 8.1-1 (モノ射と余核：アーベル圏では、モノ射 $m$ はその余核の核であり、エピ射 $e$ はその核の余核である)
  - Proof ($m = \mathrm{ker}\, g$ とし、$c$ を $m$ の余核とする。$g m = 0$ なので $g = g' c$ と書ける。$c x = 0$ ならば $g x = g' c x = 0$ なので、$x$ は $m$ をただ一通りに経由する。$c m = 0$ と合わせて、$m$ は $c$ の核である)
  - Theorem 8.1-1 (像分解：アーベル圏について次が成り立つ。 (1) モノ射かつエピ射である射は同型射である。 (2) 任意の射 $f$ は、エピ射 $e$ とモノ射 $m$ により $f = m e$ と分解できる。ここで $m$ は $f$ の余核の核である)
  - Proof ((1) $f$ がモノ射なら、Lemma 8.1-1 により余核 $c$ の核である。$f$ がエピ射で $c f = 0$ なので $c = 0$ となる。よって $c\, \mathrm{id} = 0$ であり、$\mathrm{id} = f s$ と書ける)
  - Remark (加法の構造は圏が決める：Proposition 8.1-1 により、双積をもつ圏では、射の和を $f + g = \nabla (f \oplus g) \Delta$ のように、直積と余積の普遍性だけから書けます。ここで $\Delta$ は対角射、$\nabla$ は余対角射です)

### §8.2 アーベル圏の例
**内容:** アーベル群や加群の圏などの実例

- **1. 加群の圏**
  - Theorem 8.2-1 (加群の圏はアーベル圏：環 $R$ に対し、左 $R$ 加群の圏 $R\text{-}\mathbf{Mod}$ はアーベル圏である)
  - Proof (準同型の和 $(f + g)(x) = f(x) + g(x)$ により各 hom 集合はアーベル群になり、合成は双加法的である。零加群は零対象、直和 $M \oplus N$ は標準的な射により双積である。核と余核は Example 8.1-3 のとおりである。 $m \colon M \to N$ がモノ射とする)
  - Example 8.2-1 (有限生成加群：$R$ がネーター環ならば、有限生成 $R$ 加群の圏はアーベル圏である。有限生成加群の部分加群も有限生成なので（3-9 環論）、核がこの圏の中にとれる。商と直和は常に有限生成である。有限アーベル群の圏も、同じ理由でアーベル圏である)

- **2. アーベル圏でない例**
  - Example 8.2-2 (有限生成自由アーベル群の圏：$\mathbb{Z}^n$（$n \geq 0$）と準同型の圏は加法圏であり、核と余核をもつ。核は通常の核（自由アーベル群の部分群は自由）、余核は通常の余核をねじれ部分群で割ったものである。2倍写像 $d \colon \mathbb{Z} \to \mathbb{Z}$ を考える。この圏の射 $g \colon \mathbb{Z} \to \mathbb{Z}^n$ が $g d = 0$ を満たすと、$2 g(1) = 0$ より $g = 0$ である。よって $d$ の余核は $0$ で、$d$ はエピ射である。$d$ はモノ射でもあるが、同型射ではない。Theorem 8.1-1 (1) により、この圏はアーベル圏でない)
  - Proposition 8.2-1 (群の圏は前加法圏でない：$\mathbf{Grp}$ の hom 集合にどのようにアーベル群の構造を入れても、前加法圏にはならない)
  - Proof (前加法圏になるとすると、$\mathbf{Grp}$ には直積があるので、Proposition 8.1-1 により、直積 $\mathbb{Z} \times \mathbb{Z}$ は包含 $i_1, i_2$ により余積にもなる)

- **3. 新しいアーベル圏の作り方**
  - Theorem 8.2-2 (関手圏はアーベル圏：$\mathcal{J}$ を小圏、$\mathcal{A}$ をアーベル圏とする。関手圏 $[\mathcal{J}, \mathcal{A}]$ はアーベル圏である)
  - Proof ($(\theta + \tau)_j = \theta_j + \tau_j$ は自然であり、前加法圏になる。零対象と双積は、各 $j$ の値をとることで作れる。 $\theta \colon F \Rightarrow G$ の核を作る。$k_j \colon K_j \to Fj$ を $\theta_j$ の核とする)
  - Example 8.2-3 (射の圏と群の表現：$\mathcal{A} = \mathbf{Vect}_k$ とする。$[\mathbf{2}, \mathcal{A}]$ は線形写像を対象とする圏で、アーベル圏である。群 $G$ について $[\mathbf{B}G, \mathcal{A}]$ は $G$ の $k$ 上の表現の圏であり、これもアーベル圏である。部分表現と商表現が、核と余核になる)
  - Remark (層の圏：位相空間の上の層の全体は、アーベル群に値をとる場合、アーベル圏になります。層の圏では、エピ射であっても、各開集合の上で全射とは限りません。これは前層の関手圏と違う点で、そのずれを測るのが層のコホモロジーです。詳しくは 5-15 代数幾何II で扱います)

### §8.3 完全系列と蛇の補題
**内容:** 完全系列の概念とホモロジー代数の重要補題

- **1. 完全系列**
  - Definition 8.3-1 (完全系列：アーベル圏の列 $A \xrightarrow{f} B \xrightarrow{g} C$ が $B$ で完全（exact）であるとは、$g f = 0$ であり、$\mathrm{Im}\, f$ から $\mathrm{Ker}\, g$ への自然なモノ射が同型射であることをいう。加群の圏では、次の等式と同じである。 $\mathrm{Im}\, f = \mathrm{Ker}\, g$ すべての中間の対象で完全な列を完全系列（exact sequence）という。次の形の完全系列を短完全系列（short exact sequence）という。 $0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0$)
  - Example 8.3-1 (整数の短完全系列：$0 \to \mathbb{Z} \xrightarrow{2} \mathbb{Z} \to \mathbb{Z}/2 \to 0$ は短完全系列である。2倍写像は単射で、射影は全射であり、射影の核は偶数全体、すなわち2倍写像の像である。短完全系列であることは、$f$ がモノ射、$g$ がエピ射で、$B$ で完全であることと同じである)
  - Proposition 8.3-1 (hom の左完全性：左 $R$ 加群の完全系列 $0 \to A \xrightarrow{f} B \xrightarrow{g} C$ と加群 $M$ に対し、次の列は完全である。 $0 \to \mathrm{Hom}(M, A) \xrightarrow{f_{\ast}} \mathrm{Hom}(M, B) \xrightarrow{g_{\ast}} \mathrm{Hom}(M, C)$)
  - Proof (完全性の仮定は、$f$ が $g$ の核であることを意味する。$f$ がモノ射なので $f_{\ast}$ は単射である。$g_{\ast} x = g x = 0$ ならば、核の普遍性により $x = f u$ と書けるので、$x \in \mathrm{Im}\, f_{\ast}$ である。逆の包含は $g f = 0$ から従う)
  - Example 8.3-2 (全射が保たれない例：Example 8.3-1 の列に $\mathrm{Hom}(\mathbb{Z}/2, -)$ を施す。$\mathrm{Hom}(\mathbb{Z}/2, \mathbb{Z}) = 0$ であり、$\mathrm{Hom}(\mathbb{Z}/2, \mathbb{Z}/2) \cong \mathbb{Z}/2$ である。したがって $g_{\ast} \colon 0 \to \mathbb{Z}/2$ は全射でない。このずれを測るのが Ext 関手である（5-13 ホモロジー代数）)

- **2. 蛇の補題**
  - Theorem 8.3-1 (蛇の補題：アーベル圏の可換図式で、2つの行がそれぞれ完全であるとする。 $\begin{CD} @. A @>{f}>> B @>{g}>> C @>>> 0 @. @V{\alpha}VV @V{\beta}VV @V{\gamma}VV @. 0 @>>> A' @>>{f'}> B' @>>{g'}> C' @. \end{CD}$ このとき、連結射（connecting morphism） $\delta$ があって、次の列が完全になる。 $\mathrm{Ker}\, \alpha \to \mathrm{Ker}\, \beta \to \mathrm{Ker}\, \gamma \xrightarrow{\delta} \mathrm{Coker}\, \alpha \to \mathrm{Coker}\, \beta \to \mathrm{Coker}\, \gamma$ さらに、$f$ がモノ射ならば左端の射はモノ射であり、$g'$ がエピ射ならば右端の射はエピ射である)
  - Proof (加群の圏の場合を示す。一般の場合は、後の備考で述べる埋め込み定理により、この場合に帰着する。$\beta f = f' \alpha$、$\gamma g = g' \beta$ から、$f, g, f', g'$ は核と余核の間の準同型を誘導する。 $\delta$ の構成)
  - Example 8.3-3 (連結射の計算：2つの行をともに $0 \to \mathbb{Z} \xrightarrow{2} \mathbb{Z} \to \mathbb{Z}/2 \to 0$ とし、縦の射をすべて2倍とする。$\gamma = 0$ なので $\mathrm{Ker}\, \gamma = \mathbb{Z}/2$ である。$c = 1$ を $b = 1$ に持ち上げると $\beta b = 2 = f'(1)$ なので、$\delta(1) = [1]$ である。$\mathrm{Ker}\, \beta = 0$、$\mathrm{Coker}\, \alpha = \mathbb{Z}/2$ であり、$\delta$ は同型射になる)
  - Remark (一般のアーベル圏と埋め込み定理：フレイド＝ミッチェルの埋め込み定理は、小さいアーベル圏には、ある環の加群の圏への充満忠実な完全関手があることを主張します。与えられた図式は、核と余核について閉じた小さい部分圏に含まれるので、加群の元を追う議論で得た結論を、もとの圏に持ち帰れます)

### §8.4 ホモロジー代数への接続
**内容:** 鎖複体やコホモロジーの定義と分野間の橋渡し

- **1. 鎖複体とホモロジー**
  - Definition 8.4-1 (鎖複体とホモロジー：アーベル圏の鎖複体（chain complex） $C = (C_n, d_n)$ とは、射の列 $d_n \colon C_n \to C_{n-1}$（$n \in \mathbb{Z}$）で、すべての $n$ について次を満たすものである。 $d_n \circ d_{n+1} = 0$ $d_n$ を境界作用素（boundary operator、微分 differential）という。$Z_n = \mathrm{Ker}\, d_n$ の元を輪体（cycle、サイクル）、$B_n = \mathrm{Im}\, d_{n+1}$ の元を境界（boundary）といい、次を$n$ 次ホモロジー（homology）という。 $H_n(C) = Z_n / B_n$ 添字を上げる向き $d^n \colon C^n \to C^{n+1}$ の場合は余鎖複体（cochain complex）といい、$H^n$ をコホモロジー（cohomology）という)
  - Example 8.4-1 (三角形の周：頂点 $v_0, v_1, v_2$ と辺 $e_{01}, e_{12}, e_{02}$ からなる三角形の周を考える。$C_1 \cong \mathbb{Z}^3$、$C_0 \cong \mathbb{Z}^3$ とし、$d_1 e_{ij} = v_j - v_i$ とする。ほかの次数は $0$ である。$d_1$ の核は $e_{01} + e_{12} - e_{02}$ で生成されるので $H_1 \cong \mathbb{Z}$ である。像は成分の和が $0$ の元の全体なので $H_0 \cong \mathbb{Z}$ である。$H_1$ は1つの穴を、$H_0$ は連結成分が1つであることを表す)
  - Definition 8.4-2 (鎖写像：鎖複体の間の鎖写像（chain map） $f \colon C \to D$ とは、射の列 $f_n \colon C_n \to D_n$ で、次を満たすものである。 $d_n^D \circ f_n = f_{n-1} \circ d_n^C$)
  - Example 8.4-2 (ホモロジーの関手性：鎖写像は輪体を輪体に、境界を境界に送る。$d x = 0$ ならば $d(f x) = f(d x) = 0$ であり、$x = d y$ ならば $f x = d(f y)$ だからである。よって $[x] \mapsto [f x]$ により $H_n(f) \colon H_n(C) \to H_n(D)$ が定まる。鎖複体の圏を $\mathrm{Ch}$ と書くと、$H_n$ は $\mathrm{Ch}$ からの関手である)

- **2. 長完全系列**
  - Theorem 8.4-1 (ホモロジー長完全系列：鎖複体の短完全系列 $0 \to A \xrightarrow{i} B \xrightarrow{p} C \to 0$ に対し、連結射 $\delta_n \colon H_n(C) \to H_{n-1}(A)$ があって、次の列が完全になる。 $\cdots \to H_n(A) \to H_n(B) \to H_n(C) \xrightarrow{\delta_n} H_{n-1}(A) \to H_{n-1}(B) \to \cdots$)
  - Proof (複体 $X$ の境界の全体を $I_n X = d(X_{n+1})$、商を $Q_n X = X_n / I_n X$ と書く（複体 $B$ と区別するため、ここでは境界に $I$ を使う）。まず、各次数の短完全系列と縦の射 $d$ に蛇の補題（Theorem 8.3-1）を適用する)
  - Example 8.4-3 (係数の短完全系列：$C$ を各 $C_n$ が自由アーベル群の鎖複体とする。2倍写像と射影により、$0 \to C \to C \to C \otimes \mathbb{Z}/2 \to 0$ は短完全系列である。ここで $C \otimes \mathbb{Z}/2$ は各 $C_n / 2 C_n$ からなる。長完全系列の中の $H_n(C) \xrightarrow{2} H_n(C)$ を見ると、整数係数と $\mathbb{Z}/2$ 係数のホモロジーのずれが、$H_{n-1}(C)$ の位数2の元から生じることがわかる)

- **3. 鎖ホモトピー**
  - Definition 8.4-3 (鎖ホモトピー：鎖写像 $f, g \colon C \to D$ の鎖ホモトピー（chain homotopy）とは、射の列 $s_n \colon C_n \to D_{n+1}$ で次を満たすものである。 $f_n - g_n = d_{n+1}\, s_n + s_{n-1}\, d_n$)
  - Example 8.4-4 (可縮な複体：$C$ を、$d_1 = \mathrm{id} \colon \mathbb{Z} \to \mathbb{Z}$ をもち、次数 $0, 1$ 以外が零の複体とする。$s_0 = \mathrm{id} \colon C_0 \to C_1$、ほかを $0$ とすると、$\mathrm{id} - 0 = d s + s d$ が両方の次数で成り立つ。よって恒等写像は零写像と鎖ホモトピックである)
  - Proposition 8.4-1 (ホモトピー不変性：$f$ と $g$ が鎖ホモトピックならば、すべての $n$ で次が成り立つ。 $H_n(f) = H_n(g)$)
  - Proof (輪体 $x \in Z_n C$ について $d x = 0$ なので、次を得る。 $f x - g x = d(s x) + s(d x) = d(s x)$ 右辺は境界なので $[f x] = [g x]$ である)
  - Remark (圏論のその先：ここまでの概念は、多くの分野の土台になります。位相空間のホモロジー（4-9 代数的トポロジー）、微分形式のド・ラームコホモロジー（4-6 多様体論）は、鎖複体と長完全系列を共通の言葉にしています)

---

## Chapter 9: コンマ圏・カン拡張・モノイダル圏
**テーマ:** コンマ圏と普遍射、カン拡張、モノイダル圏とモノイド対象

### §9.1 コンマ圏と普遍射
**内容:** コンマ圏の定義、普遍射と始対象、随伴の存在との関係

- **1. コンマ圏**
  - Definition 9.1-1 (コンマ圏：関手 $F \colon \mathcal{A} \to \mathcal{C}$、$G \colon \mathcal{B} \to \mathcal{C}$ に対し、コンマ圏（comma category） $(F \downarrow G)$ を次で定める。対象は、$a \in \mathcal{A}$、$b \in \mathcal{B}$ と射 $h \colon F a \to G b$ の組 $(a, b, h)$ である。$(a, b, h)$ から $(a', b', h')$ への射は、$u \colon a \to a'$ と $v \colon b \to b'$ の組で、次を満たすものである。 $G v \circ h = h' \circ F u$ 対象 $A \in \mathcal{C}$ は、1点圏からの関手とみなす)
  - Example 9.1-1 (スライス圏と射の圏：$(\mathrm{Id}_{\mathcal{C}} \downarrow X)$ は、射 $A \to X$ を対象とするスライス圏（slice category、上の圏） $\mathcal{C}/X$ である。$(X \downarrow \mathrm{Id}_{\mathcal{C}})$ は余スライス圏（下の圏） $X/\mathcal{C}$ で、たとえば $1/\mathbf{Set}$ は基点付き集合の圏である。$(\mathrm{Id}_{\mathcal{C}} \downarrow \mathrm{Id}_{\mathcal{C}})$ は、$\mathcal{C}$ の射を対象とする射の圏（arrow category）である)
  - Proposition 9.1-1 (普遍射と始対象：$G \colon \mathcal{D} \to \mathcal{C}$ と $A \in \mathcal{C}$ に対し、$(R, \eta)$ が $A$ から $G$ への普遍射であることと、$(R, \eta)$ がコンマ圏 $(A \downarrow G)$ の始対象であることは同値である)
  - Proof ($(A \downarrow G)$ の対象は $(X, g \colon A \to G X)$ で、$(R, \eta)$ から $(X, g)$ への射は $G v \circ \eta = g$ を満たす $v \colon R \to X$ である)
  - Example 9.1-2 (自由モノイド：忘却関手 $U \colon \mathbf{Mon} \to \mathbf{Set}$ と集合 $S$ について、$(S \downarrow U)$ の対象は、モノイド $M$ と写像 $S \to M$ の組である。始対象は、$S$ の元の有限列がなすモノイドと、元を長さ1の列に送る写像である)

- **2. 一般随伴関手定理**
  - Lemma 9.1-1 (始対象の構成：局所小な完備圏 $\mathcal{E}$ に、対象の集合 $\{k_i\}_{i \in I}$ で、どの対象 $x$ にもある $k_i$ から射があるものがあれば、$\mathcal{E}$ は始対象をもつ)
  - Proof (直積 $w = \prod_i k_i$ をとる。射影を通して、$w$ からどの対象へも射がある。$w$ の自己射の全体（集合）をすべて等しくする射を $e \colon v \to w$ とする（直積と等化子で作れる）。$v$ からどの対象へも射がある。 一意性を示す)
  - Theorem 9.1-1 (一般随伴関手定理：$\mathcal{D}$ を局所小な完備圏とし、$G \colon \mathcal{D} \to \mathcal{C}$ とする（$\mathcal{C}$ も局所小）。$G$ が左随伴をもつための必要十分条件は、$G$ が小さい極限を保存し、各 $A$ について次の解集合条件（solution set condition）が成り立つことである。すなわち、射 $f_i \colon A \to G k_i$ の集合があり、どの $g \colon A \to G x$ も、ある $i$ と $t \colon k_i \to x$ で $g = G t \circ f_i$ と書ける)
  - Proof (必要性。右随伴は極限を保存する（Theorem 6.3-3）。解集合は、単位 $\eta_A$ の1つでよい。 十分性。$(A \downarrow G)$ の図式 $(x_j, g_j)$ について、$\mathcal{D}$ で極限 $x = \lim x_j$ をとる)
  - Example 9.1-3 (自由群の存在：忘却関手 $\mathbf{Grp} \to \mathbf{Set}$ は極限を保存する。写像 $g \colon S \to G$ は、像が生成する部分群を経由する。その部分群の濃度は $\max(|S|, \aleph_0)$ 以下なので、そのような群の同型類は集合をなす。よって解集合条件が成り立ち、自由群が存在する)
  - Remark (順序集合の場合：圏が順序集合のとき、この定理は「下限をすべて保つ単調写像は左随伴をもつ」という主張になり、解集合条件は自動的に成り立ちます。生成元を具体的に書かずに自由な対象の存在を示せることが、定理の利点です。ほかに、余生成対象を使う特殊随伴関手定理もあります)

### §9.2 カン拡張
**内容:** 左右のカン拡張の定義、各点公式、極限と随伴の統一

- **1. カン拡張の定義**
  - Definition 9.2-1 (カン拡張：$T$ の $K$ に沿う左カン拡張（left Kan extension）とは、関手 $L = \mathrm{Lan}_K T \colon \mathcal{C} \to \mathcal{A}$ と自然変換 $\eta \colon T \Rightarrow L K$ の組で、次の性質をもつものである。任意の $S \colon \mathcal{C} \to \mathcal{A}$ と $\alpha \colon T \Rightarrow S K$ に対し、次を満たす $\sigma \colon L \Rightarrow S$ がただ1つ存在する。 $\sigma K \circ \eta = \alpha$ 双対的に、$\varepsilon \colon R K \Rightarrow T$ をもつ普遍的な $R = \mathrm{Ran}_K T$ を右カン拡張（right Kan extension）という)
  - Example 9.2-1 (余極限はカン拡張：$\mathcal{C}$ が1点圏のとき、$S$ は $\mathcal{A}$ の対象 $N$、$\alpha \colon T \Rightarrow S K$ は $T$ からの余錐である。普遍性は余極限の定義と一致するので、$\mathrm{Lan}_K T = \mathrm{colim}\, T$ である。同様に、右カン拡張は極限である)

- **2. 各点公式**
  - Theorem 9.2-1 (カン拡張の各点公式：$\mathcal{M}$ が小圏、$\mathcal{C}$ が局所小、$\mathcal{A}$ が余完備ならば、左カン拡張は存在し、各対象 $c$ で次のコンマ圏上の余極限になる。 $(\mathrm{Lan}_K T)(c) = \mathrm{colim}_{(m, f) \in (K \downarrow c)} T m$)
  - Proof (右辺を $L c$、余射影を $\lambda_{(m,f)} \colon T m \to L c$（$f \colon K m \to c$）と書く。$g \colon c \to c'$ に対し、$L g \circ \lambda_{(m,f)} = \lambda_{(m, g f)}$ で $L g$ を定める)
  - Example 9.2-2 (整数から実数への拡張：$K \colon \mathbb{Z} \to \mathbb{R}$ を順序集合の包含とし、$\mathcal{A}$ を完備な順序集合とする。単調写像 $T$ について、各点公式は $(\mathrm{Lan}_K T)(x) = \sup \{ T n \mid n \leq x \}$ となる。右カン拡張は $\inf \{ T n \mid n \geq x \}$ である)
  - Corollary 9.2-1 (充満忠実関手に沿う拡張：Theorem 9.2-1 の仮定で $K$ が充満忠実ならば、$\eta \colon T \Rightarrow (\mathrm{Lan}_K T) K$ は自然同型である)
  - Proof (充満忠実性より、どの $f \colon K m' \to K m$ も、ただ1つの $u$ で $f = K u$ と書ける。よって $(m, \mathrm{id})$ は $(K \downarrow K m)$ の終対象である。終対象をもつ圏の上の余極限は、終対象での値 $T m$ であり、余射影 $\eta_m$ は同型である)

- **3. 随伴との関係**
  - Theorem 9.2-2 (随伴はカン拡張：$F \colon \mathcal{C} \to \mathcal{D}$ が右随伴 $G$ をもち、単位を $\eta$ とする。このとき $(G, \eta)$ は、$\mathrm{Id}_{\mathcal{C}}$ の $F$ に沿う左カン拡張である)
  - Proof ($S \colon \mathcal{D} \to \mathcal{C}$ と $\alpha \colon \mathrm{Id} \Rightarrow S F$ に対し、余単位 $\varepsilon$ を使って $\sigma = S \varepsilon \circ \alpha G$ と定める)
  - Remark (すべての概念はカン拡張：マックレーンは「すべての概念はカン拡張である」と述べました。極限、余極限、随伴に加え、米田の補題も表せます。ホモロジー代数の導来関手は、局所化した圏に沿うカン拡張として定式化されます)

### §9.3 モノイダル圏
**内容:** モノイダル圏の公理、モノイド対象、対称モノイダル閉圏

- **1. モノイダル圏**
  - Definition 9.3-1 (モノイダル圏：圏 $\mathcal{V}$、関手 $\otimes \colon \mathcal{V} \times \mathcal{V} \to \mathcal{V}$、単位対象 $I$ と、次の自然同型の組をモノイダル圏（monoidal category）という。 $\alpha \colon (A \otimes B) \otimes C \cong A \otimes (B \otimes C) \lambda \colon I \otimes A \cong A \rho \colon A \otimes I \cong A$ さらに、4つの対象の括弧の付け替えが一致すること（五角形公理）と、$\alpha$、$\lambda$、$\rho$ が $(A \otimes I) \otimes B$ で整合すること（三角形公理）を要求する。$\alpha, \lambda, \rho$ がすべて恒等射のとき厳密（strict）という)
  - Example 9.3-1 (モノイダル圏の例：$(\mathbf{Set}, \times, 1)$、$(\mathbf{Ab}, \otimes_{\mathbb{Z}}, \mathbb{Z})$、$(\mathbf{Vect}_k, \otimes_k, k)$ はモノイダル圏である。有限直積をもつ圏は、直積と終対象でモノイダル圏になる。自己関手の圏 $[\mathcal{C}, \mathcal{C}]$ は、合成と恒等関手により厳密なモノイダル圏である)

- **2. モノイド対象**
  - Definition 9.3-2 (モノイド対象：モノイダル圏のモノイド対象（monoid object）とは、対象 $M$ と射 $\mu \colon M \otimes M \to M$、$e \colon I \to M$ の組で、次を満たすものである。 $\mu (\mu \otimes \mathrm{id}) = \mu (\mathrm{id} \otimes \mu)\, \alpha \mu (e \otimes \mathrm{id}) = \lambda \mu (\mathrm{id} \otimes e) = \rho$)
  - Example 9.3-2 (環と代数：$(\mathbf{Set}, \times)$ のモノイド対象は、通常のモノイドである。$(\mathbf{Ab}, \otimes)$ のモノイド対象は単位的な環、$(\mathbf{Vect}_k, \otimes)$ のモノイド対象は $k$ 上の結合的代数である。$\mu$ がテンソル積からの射であることが、双線形性すなわち分配法則を表す)
  - Proposition 9.3-1 (モナドはモノイド対象：圏 $\mathcal{C}$ 上のモナドは、モノイダル圏 $([\mathcal{C}, \mathcal{C}], \circ, \mathrm{Id})$ のモノイド対象と同じものである)
  - Proof (モノイド対象は、自己関手 $T$ と自然変換 $\mu \colon T T \Rightarrow T$、$e \colon \mathrm{Id} \Rightarrow T$ である)

- **3. 対称モノイダル閉圏**
  - Definition 9.3-3 (対称性と閉性：モノイダル圏の対称性（symmetry）とは、自然同型 $\gamma_{A,B} \colon A \otimes B \cong B \otimes A$ で、$\gamma_{B,A} \gamma_{A,B} = \mathrm{id}$ と、$\alpha$ との整合条件（六角形公理）を満たすものである。各対象 $B$ について $- \otimes B$ が右随伴 $[B, -]$ をもつとき、閉（closed）であるという。$[B, C]$ を内部ホム（internal hom）という。両方を備えたものを対称モノイダル閉圏（symmetric monoidal closed category）という。直積がテンソル積である場合はデカルト閉圏（cartesian closed category）という。 $\mathrm{Hom}(A \otimes B, C) \cong \mathrm{Hom}(A, [B, C])$)
  - Example 9.3-3 (内部ホム：$\mathbf{Set}$ はデカルト閉圏で、$[B, C]$ は写像の集合である（Theorem 6.2-1）。$\mathbf{Vect}_k$ は対称モノイダル閉圏で、$[B, C]$ は線形写像の空間である。$\mathbf{Vect}_k$ は直積に関しては閉でない)
  - Proposition 9.3-2 (閉モノイダル圏の性質：閉モノイダル圏では、$- \otimes B$ は余極限を保存する。また、任意の対象 $C$ について次の同型がある。 $[I, C] \cong C$)
  - Proof (前半は、左随伴が余極限を保存すること（Corollary 6.3-1）から従う。後半は、$A$ について自然な次の同型と、米田の原理（Corollary 4.3-1）による)
  - Remark (整合性定理とその先：マックレーンの整合性定理により、$\alpha, \lambda, \rho$ から作れる同じ始点と終点の射はすべて一致します。そのため、通常は括弧を省いて議論できます。デカルト閉圏は型付きラムダ計算の意味論になります)
