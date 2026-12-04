# 2-8: 群論I

**前提科目:** 2-4（素朴集合論）、2-7（整数論I）

---

## Chapter 1: 群の定義
**テーマ:** 代数的構造への第一歩

### §1.1 二項演算と代数系
**内容:** 二項演算の公理から半群・モノイド・群を段階的に定義する

- **1. 二項演算**
  - Definition 1.1-1 (二項演算（binary operation）：集合 $G$ の 2 元の組に $G$ の元を対応させる写像 $G \times G \to G$；演算をもつ集合を代数系という；記号 $a \ast b$、$a \cdot b$、$ab$、$a + b$)
  - Example 1.1-1 (整数の加法・乗法・減法は $\mathbb{Z}$ 上の二項演算；減法は正の整数全体 $\mathbb{N}$ 上の二項演算でない（$1 - 2 \notin \mathbb{N}$）ことの確認)
  - Definition 1.1-2 (結合律（associative law）と交換律（commutative law）：すべての元について $(ab)c = a(bc)$、$ab = ba$ が成り立つこと)
  - Example 1.1-2 (減法は結合律をみたさない：$(1-2)-3 = -4$、$1-(2-3) = 2$；正の整数のべき $a \ast b = a^b$ も $(2^3)^2 = 64$、$2^{(3^2)} = 512$ で結合律をみたさない；行列の積は結合的だが交換律をみたさない)

- **2. 半群とモノイド**
  - Definition 1.1-3 (半群（semigroup）：結合律をみたす二項演算をもつ集合)
  - Example 1.1-3 ($(\mathbb{N}, +)$ と $(\mathbb{N}, \times)$ は半群；$(\mathbb{Z}, -)$ は半群でない)
  - Definition 1.1-4 (単位元（identity element）：すべての $a$ について $ea = ae = a$ となる元 $e$（記号 $e$、$1$、加法では $0$）；単位元をもつ半群をモノイド（monoid）という)
  - Example 1.1-4 ($(\mathbb{N}, +)$ は単位元をもたずモノイドでない；$(\mathbb{Z}_{\geq 0}, +)$ は $0$ を、$(\mathbb{N}, \times)$ は $1$ を単位元とするモノイド；集合 $X$ から自身への写像全体は合成について恒等写像を単位元とするモノイド)

- **3. 群の公理**
  - Definition 1.1-5 (逆元（inverse element）と群（group）：モノイドで各元 $a$ に $aa^{-1} = a^{-1}a = e$ となる逆元 $a^{-1}$ が存在するもの；結合律・単位元・逆元の 3 公理)
  - Example 1.1-5 ($(\mathbb{Z}, +)$ は群；$(\mathbb{Z}, \times)$ は $2$ の逆元がなく群でない；$(\mathbb{Q} \setminus \{0\}, \times)$ は群；$(\mathbb{Z}_{\geq 0}, +)$ は群でない)
  - Definition 1.1-6 (位数（order）：群 $G$ の元の個数 $|G|$（記号 $|G|$、$\#G$）；有限群（finite group）と無限群（infinite group）)
  - Example 1.1-6 (自明な群 $\{e\}$ は位数 $1$；$\{1, -1\}$ は乗法で位数 $2$ の群であることを 3 公理で確認；$\mathbb{Z}$ は無限群)
  - Remark (公理を弱めた定義：左単位元と左逆元の存在だけを仮定しても、それらが両側の単位元・逆元になることが示せる)

### §1.2 群の具体例
**内容:** 整数加法群・有理数乗法群・剰余類の群・一般線形群・対称群・直積群

- **1. 数の加法群と乗法群**
  - Example 1.2-1 (加法群 $(\mathbb{Z}, +)$、$(\mathbb{Q}, +)$、$(\mathbb{R}, +)$、$(\mathbb{C}, +)$：単位元 $0$、$a$ の逆元 $-a$ の確認)
  - Definition 1.2-1 (乗法群（multiplicative group）：$0$ を除いた数全体 $\mathbb{Q}^{\times}$、$\mathbb{R}^{\times}$、$\mathbb{C}^{\times}$（記号 $\mathbb{Q}^{\times}$、$\mathbb{Q}^{*}$）を乗法で考えたもの)
  - Example 1.2-2 ($\mathbb{Q}^{\times}$ の 3 公理の確認（積は $0$ でない、単位元 $1$、逆元 $1/a$）；正の有理数全体 $\mathbb{Q}_{>0}$ も群；$\mathbb{Z} \setminus \{0\}$ は群でない)
  - Example 1.2-3 ($1$ の $n$ 乗根全体 $\mu_n = \{z \in \mathbb{C} \mid z^n = 1\}$ は乗法で位数 $n$ の群；$\mu_4 = \{1, i, -1, -i\}$ の演算表)

- **2. 剰余類のなす群**
  - Example 1.2-4 ($\mathbb{Z}/n\mathbb{Z}$ は剰余類の加法で位数 $n$ の群（2-7 整数論I の剰余環を加法だけで見たもの）；$n = 4$ の演算表)
  - Definition 1.2-2 (既約剰余類群（group of units modulo $n$）：$n$ と互いに素な剰余類全体 $(\mathbb{Z}/n\mathbb{Z})^{\times}$（記号 $(\mathbb{Z}/n\mathbb{Z})^{\times}$、$(\mathbb{Z}/n\mathbb{Z})^{*}$）を乗法で考えたもの；元の個数は $\phi(n)$)
  - Example 1.2-5 ($(\mathbb{Z}/8\mathbb{Z})^{\times} = \{\overline{1}, \overline{3}, \overline{5}, \overline{7}\}$ の演算表と、各元の 2 乗が $\overline{1}$ になることの確認)
  - Proposition 1.2-1 ($(\mathbb{Z}/n\mathbb{Z})^{\times}$ は乗法について群をなす)
  - Proof (積が互いに素な類に入ることと、ベズーの等式による逆元の構成（2-7 整数論I の結果を利用）)

- **3. 一般線形群と対称群**
  - Definition 1.2-3 (一般線形群（general linear group）：正則な $n$ 次実正方行列全体 $GL_n(\mathbb{R})$（記号 $GL_n(\mathbb{R})$、$GL(n, \mathbb{R})$）を行列の積で考えたもの)
  - Example 1.2-6 ($GL_2(\mathbb{R})$ の 3 公理の確認（$\det(AB) = \det A \det B$ と逆行列の公式）；2 つの行列の積が順序によって異なることの計算)
  - Definition 1.2-4 (置換（permutation）と対称群（symmetric group）：集合 $X$ から自身への全単射全体 $S_X$、$X = \{1, \ldots, n\}$ のとき $S_n$（記号 $S_n$、$\mathfrak{S}_n$）；積 $\sigma\tau$ は合成 $\sigma \circ \tau$（$\tau$ を先に施す）；2 行記法)
  - Example 1.2-7 ($S_3$ の 6 元を 2 行記法で列挙し、2 つの置換の積を両方の順序で計算する)
  - Proposition 1.2-2 ($S_X$ は写像の合成について群であり、$|S_n| = n!$)
  - Proof (全単射の合成は全単射、合成の結合律、恒等写像と逆写像（2-4 素朴集合論の結果を利用）；$\sigma(1), \sigma(2), \ldots$ の選び方を数える)
  - Definition 1.2-5 (巡回置換（cyclic permutation）と互換（transposition）：$a_1 \mapsto a_2 \mapsto \cdots \mapsto a_k \mapsto a_1$ と動かし他を固定する置換 $(a_1\ a_2\ \cdots\ a_k)$；長さ $2$ の巡回置換を互換という)
  - Example 1.2-8 ($S_3 = \{e, (1\,2), (1\,3), (2\,3), (1\,2\,3), (1\,3\,2)\}$；$(1\,2)(1\,3) = (1\,3\,2)$、$(1\,3)(1\,2) = (1\,2\,3)$ の計算)
  - Remark (積の順序の流儀：$\sigma\tau$ を「$\sigma$ を先に施す」と読む文献もあり、計算結果が逆になるので、文献ごとに流儀を確認する必要がある)

- **4. 直積群**
  - Definition 1.2-6 (直積（direct product）：群 $G, H$ の直積集合 $G \times H$ に成分ごとの演算を入れたもの)
  - Example 1.2-9 ($\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ の演算表：すべての元 $x$ が $x + x = 0$ をみたし、$\mathbb{Z}/4\mathbb{Z}$ とは異なることの確認)
  - Proposition 1.2-3 ($G \times H$ は群であり、有限群なら $|G \times H| = |G||H|$)
  - Proof (3 公理を成分ごとに確認する；単位元は $(e_G, e_H)$、逆元は $(g^{-1}, h^{-1})$)

### §1.3 アーベル群（可換群）
**内容:** 交換法則をみたす群と非可換群との違い

- **1. アーベル群の定義と例**
  - Definition 1.3-1 (アーベル群（Abelian group）：すべての $a, b$ について $ab = ba$ が成り立つ群；可換群（commutative group）ともいう)
  - Example 1.3-1 ($\mathbb{Z}$、$\mathbb{Q}^{\times}$、$\mathbb{Z}/n\mathbb{Z}$、$(\mathbb{Z}/n\mathbb{Z})^{\times}$、$\mu_n$ はアーベル群であることの確認)
  - Example 1.3-2 (非可換群：$S_3$ で $(1\,2)(1\,3) \neq (1\,3)(1\,2)$；$GL_2(\mathbb{R})$ で積の順序により結果が異なる)
  - Proposition 1.3-1 ($n \geq 3$ のとき $S_n$ は非可換；$S_1$、$S_2$ はアーベル群)
  - Proof ($1, 2, 3$ 以外を固定する $(1\,2)$、$(1\,3)$ の積を両方の順序で $1$ に施して比べる)
  - Remark (加法的記法と乗法的記法：アーベル群では演算を $+$、単位元を $0$、逆元を $-a$ と書くことが多い)

- **2. 可換性の判定**
  - Proposition 1.3-2 (群 $G$ がアーベル群であることと、すべての $a, b$ について $(ab)^2 = a^2 b^2$ が成り立つことは同値)
  - Proof ($abab = aabb$ の左から $a^{-1}$、右から $b^{-1}$ を掛ける)
  - Example 1.3-3 ($S_3$ で $a = (1\,2)$、$b = (1\,3)$ とすると $(ab)^2 = (1\,2\,3)$、$a^2 b^2 = e$ で等式が成り立たないことの確認)
  - Proposition 1.3-3 (すべての元 $a$ が $a^2 = e$ をみたす群はアーベル群)
  - Proof ($(ab)^2 = e$ の左から $a$、右から $b$ を掛ける)
  - Example 1.3-4 ($\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ と $(\mathbb{Z}/8\mathbb{Z})^{\times}$ は条件をみたすのでアーベル群；逆は成り立たず、$\mathbb{Z}/4\mathbb{Z}$ はアーベル群だが $\overline{1} + \overline{1} \neq \overline{0}$)
  - Remark (非可換性の由来：変換を続けて行うとき、順序を入れ替えると結果が変わることが多い)

### §1.4 群の基本的な性質
**内容:** 単位元・逆元の一意性、簡約法則、指数法則、演算表の性質

- **1. 単位元と逆元の一意性**
  - Proposition 1.4-1 (モノイドの単位元はただ一つである)
  - Proof ($e$、$e'$ がともに単位元なら $e = ee' = e'$)
  - Proposition 1.4-2 (群の各元の逆元はただ一つである)
  - Proof ($b$、$c$ がともに $a$ の逆元なら $b = b(ac) = (ba)c = c$)
  - Example 1.4-1 ($S_3$ で $(1\,2\,3)$ の逆元が $(1\,3\,2)$ であることを両側の積で確認)
  - Proposition 1.4-3 ($(a^{-1})^{-1} = a$、$(ab)^{-1} = b^{-1}a^{-1}$)
  - Proof (候補の元を掛けて単位元になることを確かめ、逆元の一意性を使う)
  - Example 1.4-2 ($S_3$ で $a = (1\,2)$、$b = (1\,2\,3)$ について $(ab)^{-1} = b^{-1}a^{-1} = (2\,3)$、$a^{-1}b^{-1} = (1\,3)$ を計算し、順序の逆転が必要であることを確認)

- **2. 簡約法則と方程式の解**
  - Proposition 1.4-4 (簡約法則（cancellation law）：$ab = ac$ ならば $b = c$、$ba = ca$ ならば $b = c$)
  - Proof (左または右から $a^{-1}$ を掛ける)
  - Proposition 1.4-5 (方程式 $ax = b$、$ya = b$ はそれぞれただ一つの解 $x = a^{-1}b$、$y = ba^{-1}$ をもつ)
  - Proof (解であることの代入確認と、簡約法則による一意性)
  - Example 1.4-3 ($S_3$ で $(1\,2)x = (1\,2\,3)$ の解 $x = (2\,3)$ と $y(1\,2) = (1\,2\,3)$ の解 $y = (1\,3)$ を求め、左右で解が異なることを確認)
  - Example 1.4-4 (モノイド $(\mathbb{Z}, \times)$ では $0 \cdot 2 = 0 \cdot 3$ で簡約法則が成り立たない；$2 \times 2$ 行列でも同様の反例)

- **3. 累乗と指数法則**
  - Definition 1.4-1 (累乗（power）：$a^0 = e$、$a^{n+1} = a^n a$、$a^{-n} = (a^{-1})^n$；加法的記法では $na$)
  - Example 1.4-5 ($S_3$ で $(1\,2\,3)$ の累乗；$(\mathbb{Z}/5\mathbb{Z})^{\times}$ で $\overline{2}$ の累乗が $\overline{2}, \overline{4}, \overline{3}, \overline{1}$ と巡ることの計算)
  - Proposition 1.4-6 (指数法則：すべての整数 $m, n$ について $a^m a^n = a^{m+n}$、$(a^m)^n = a^{mn}$、$(a^n)^{-1} = a^{-n}$)
  - Proof (非負の指数で帰納法を行い、負の指数は逆元の累乗との関係に帰着する)
  - Proposition 1.4-7 (アーベル群では $(ab)^n = a^n b^n$ がすべての整数 $n$ について成り立つ)
  - Proof ($b^n a = a b^n$ を帰納法で示してから $n$ についての帰納法；負の $n$ は逆元に移す)
  - Example 1.4-6 ($S_3$ で $(ab)^2 \neq a^2 b^2$ となる例により、可換性の仮定が必要であることの確認)

- **4. 演算表（乗積表）**
  - Definition 1.4-2 (演算表（Cayley table、乗積表）：行に $a$、列に $b$ をとり、交点に $ab$ を書いた表)
  - Example 1.4-7 ($(\mathbb{Z}/5\mathbb{Z})^{\times}$ の演算表の作成)
  - Proposition 1.4-8 (有限群の演算表の各行・各列には、すべての元がちょうど 1 回ずつ現れる（ラテン方陣）)
  - Proof (行 $a$ の並びは $x \mapsto ax$ の像であり、簡約法則によって単射、有限集合なので全単射)
  - Example 1.4-8 (位数 $3$ の群 $\{e, a, b\}$ の演算表が一通りに決まることの導出：$ab \neq a, b$ から $ab = e$、$a^2 = b$)
  - Remark (ラテン方陣と群：各行各列に一度ずつ現れる表でも、結合律をみたすとは限らない)

---

## Chapter 2: 部分群
**テーマ:** 群の中の群

### §2.1 部分群の定義と判定法
**内容:** 部分集合が同じ演算で群になるための条件と、中心・中心化群

- **1. 部分群の定義**
  - Definition 2.1-1 (部分群（subgroup）：群 $G$ の部分集合 $H$ が $G$ の演算で群になるもの；記号 $H \leq G$；自明な部分群 $\{e\}$ と $G$、真部分群 $H < G$)
  - Example 2.1-1 ($2\mathbb{Z} \leq \mathbb{Z}$、$\mathbb{Z} \leq \mathbb{Q} \leq \mathbb{R}$（加法）、$\mu_n \leq \mathbb{C}^{\times}$、$\{e, (1\,2)\} \leq S_3$ の確認)
  - Proposition 2.1-1 (部分群の単位元と逆元は $G$ の単位元と逆元に一致する)
  - Proof (部分群の単位元 $e_H$ について $e_H e_H = e_H = e_H e$ に簡約法則を使う)
  - Remark (演算を共有することの意味：$\mathbb{R}_{>0}$ は乗法で群だが、$(\mathbb{R}, +)$ の部分群ではない)

- **2. 部分群の判定法**
  - Proposition 2.1-2 (空でない部分集合 $H$ が部分群であるための必要十分条件は、積と逆元で閉じていること)
  - Proof (Proposition 2.1-1 で必要性；十分性は $e = aa^{-1} \in H$ と結合律の継承)
  - Proposition 2.1-3 (空でない部分集合 $H$ が部分群であるための必要十分条件は、$a, b \in H$ ならば $ab^{-1} \in H$ となること)
  - Proof ($a = b$ として $e \in H$、$a = e$ として $b^{-1} \in H$、最後に積で閉じることを導く)
  - Proposition 2.1-4 (有限群の空でない部分集合は、積で閉じていれば部分群である)
  - Proof ($a$ の累乗は有限個しかないので $a^i = a^j$（$i < j$）となり、$a^{-1} = a^{j-i-1} \in H$)
  - Example 2.1-2 ($n\mathbb{Z} \leq \mathbb{Z}$ を Proposition 2.1-3 で確認；$SL_2(\mathbb{R}) = \{A \mid \det A = 1\}$（特殊線形群（special linear group））が $GL_2(\mathbb{R})$ の部分群であることの確認)
  - Example 2.1-3 (部分群でない例：$\mathbb{N}$ は和で閉じるが $(\mathbb{Z}, +)$ の部分群でない（有限性の仮定が必要な理由）；$\{\overline{0}, \overline{1}\} \subset \mathbb{Z}/4\mathbb{Z}$ は和で閉じない)

- **3. 中心と中心化群**
  - Definition 2.1-2 (中心（center）$Z(G)$：すべての元と可換な元の全体；元 $a$ の中心化群（centralizer）$C_G(a)$（記号 $C_G(a)$、$Z_G(a)$）：$a$ と可換な元の全体)
  - Example 2.1-4 ($Z(S_3) = \{e\}$ の確認；$C_{S_3}((1\,2)) = \{e, (1\,2)\}$；アーベル群では $Z(G) = G$)
  - Proposition 2.1-5 ($Z(G)$ と $C_G(a)$ は $G$ の部分群である)
  - Proof (Proposition 2.1-3 を使い、$xb^{-1}$ が $a$ と可換であることを確かめる)
  - Example 2.1-5 ($Z(GL_2(\mathbb{R}))$ がスカラー行列全体であることの計算：2 つの基本行列と可換である条件から導く)
  - Remark (中心の大きさは群がどれだけ可換に近いかの目安になる)

### §2.2 巡回群
**内容:** 1 つの元で生成される群と、その構造・部分群

- **1. 元が生成する部分群**
  - Definition 2.2-1 (元 $a$ で生成される部分群（cyclic subgroup generated by $a$）：$\langle a \rangle = \{a^n \mid n \in \mathbb{Z}\}$；加法的記法では $\{na\}$)
  - Example 2.2-1 ($\mathbb{Z}$ で $\langle 3 \rangle = 3\mathbb{Z}$、$\mathbb{Z}/6\mathbb{Z}$ で $\langle \overline{2} \rangle = \{\overline{0}, \overline{2}, \overline{4}\}$、$S_3$ で $\langle (1\,2\,3) \rangle$、$\mathbb{Q}^{\times}$ で $\langle 2 \rangle$)
  - Proposition 2.2-1 ($\langle a \rangle$ は $a$ を含む部分群のうち最小のものである)
  - Proof (指数法則で部分群であることを確かめ、$a$ を含む部分群は $a$ の累乗をすべて含むことを示す)

- **2. 巡回群の定義と例**
  - Definition 2.2-2 (巡回群（cyclic group）：ある元 $a$ について $G = \langle a \rangle$ となる群；$a$ を生成元（generator）という)
  - Example 2.2-2 ($\mathbb{Z} = \langle 1 \rangle = \langle -1 \rangle$、$\mathbb{Z}/n\mathbb{Z} = \langle \overline{1} \rangle$、$\mu_n = \langle e^{2\pi i/n} \rangle$、$(\mathbb{Z}/5\mathbb{Z})^{\times} = \langle \overline{2} \rangle$ の確認)
  - Proposition 2.2-2 (巡回群はアーベル群である)
  - Proof (指数法則から $a^m a^n = a^{m+n} = a^n a^m$)
  - Example 2.2-3 (巡回群でない例：$S_3$ は非可換なので巡回群でない；$(\mathbb{Q}, +)$ はアーベル群だが、$\langle p/q \rangle$ に $p/(2q)$ が含まれないので巡回群でない；$(\mathbb{Z}/8\mathbb{Z})^{\times}$ も巡回群でない)

- **3. 巡回部分群の構造**
  - Theorem 2.2-1 (巡回部分群の構造：$a$ の累乗がすべて相異なり $\langle a \rangle$ が無限群になるか、$a^n = e$ となる最小の正の整数 $n$ があって $\langle a \rangle = \{e, a, \ldots, a^{n-1}\}$（相異なる $n$ 元）となるかのいずれかであり、後者では $a^k = a^l$ と $k \equiv l \pmod{n}$ が同値)
  - Proof (累乗に重複があれば $a^m = e$ となる正の $m$ があり、最小の $n$ で除算の原理を使う)
  - Example 2.2-4 ($\mathbb{Z}/6\mathbb{Z}$ の $\overline{2}$ では $n = 3$；$\mathbb{C}^{\times}$ の $i$ では $n = 4$；$\mathbb{Q}^{\times}$ の $2$ では無限群になることの確認)
  - Remark (巡回群は二種類しかない：無限巡回群は $\mathbb{Z}$ と、位数 $n$ の巡回群は $\mathbb{Z}/n\mathbb{Z}$ と同じ構造をもつ；正確な主張は同型の概念を用いて §5.3 で述べる)

- **4. 巡回群の部分群**
  - Theorem 2.2-2 (巡回群の部分群はすべて巡回群である)
  - Proof (部分群に含まれる正の指数の最小値 $m$ をとり、除算の原理で部分群が $\langle a^m \rangle$ に一致することを示す)
  - Corollary 2.2-1 ($\mathbb{Z}$ の部分群は $n\mathbb{Z}$（$n \geq 0$）の形のものに限り、これらは相異なる)
  - Proof (Theorem 2.2-2 を $\mathbb{Z} = \langle 1 \rangle$ に適用し、$n\mathbb{Z}$ の最小の正の元が $n$ であることで区別する)
  - Example 2.2-5 ($4\mathbb{Z} \cap 6\mathbb{Z} = 12\mathbb{Z}$ と $4\mathbb{Z} + 6\mathbb{Z} = 2\mathbb{Z}$ の確認；最小公倍数と最大公約数（2-7 整数論I）との対応)

### §2.3 元の位数
**内容:** 元が単位元に戻るまでの最小の回数と、その計算規則

- **1. 位数の定義**
  - Definition 2.3-1 (元の位数（order of an element）：$a^n = e$ となる最小の正の整数 $n$（記号 $\mathrm{ord}(a)$、$|a|$、$o(a)$）；存在しなければ位数は無限大)
  - Example 2.3-1 ($\mathbb{Z}/6\mathbb{Z}$ の各元の位数 $1, 6, 3, 2, 3, 6$；$S_3$ の各元の位数；$GL_2(\mathbb{R})$ で $90^\circ$ 回転行列の位数 $4$ と $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ の位数が無限大であることの確認)
  - Proposition 2.3-1 (位数 $n$ の元 $a$ について、$a^m = e$ と $n \mid m$ は同値であり、$|\langle a \rangle| = \mathrm{ord}(a)$)
  - Proof (Theorem 2.2-1 の $a^k = a^l \Leftrightarrow k \equiv l \pmod{n}$ を $l = 0$ で使う)
  - Example 2.3-2 ($(\mathbb{Z}/7\mathbb{Z})^{\times}$ で $\mathrm{ord}(\overline{2}) = 3$ を求め、$\overline{2}^{m} = \overline{1}$ となる $m$ が $3$ の倍数に限ることの確認)

- **2. 累乗と積の位数**
  - Proposition 2.3-2 ($\mathrm{ord}(a) = n$ のとき $\mathrm{ord}(a^k) = n/\gcd(n, k)$)
  - Proof ($(a^k)^m = e \Leftrightarrow n \mid km \Leftrightarrow n/d \mid m$（$d = \gcd(n, k)$、2-7 整数論I の互いに素の性質を利用）)
  - Example 2.3-3 ($\mathrm{ord}(a) = 12$ のとき $a^8$ の位数 $3$、$a^9$ の位数 $4$ の計算)
  - Proposition 2.3-3 ($\mathrm{ord}(a^{-1}) = \mathrm{ord}(a)$、$\mathrm{ord}(gag^{-1}) = \mathrm{ord}(a)$、$\mathrm{ord}(ab) = \mathrm{ord}(ba)$)
  - Proof ($(gag^{-1})^n = ga^n g^{-1}$ と $ba = a^{-1}(ab)a$ を使う)
  - Example 2.3-4 (積の位数は因子の位数から決まらない：$S_3$ で位数 $2$ の 2 元の積が位数 $3$；$GL_2(\mathbb{R})$ で位数 $4$ と $3$ の行列の積が位数無限大になる計算)
  - Proposition 2.3-4 ($ab = ba$ で $\mathrm{ord}(a) = m$、$\mathrm{ord}(b) = n$、$\gcd(m, n) = 1$ ならば $\mathrm{ord}(ab) = mn$)
  - Proof ($(ab)^k = e$ なら $c = a^k = b^{-k}$ の位数が $m$ と $n$ を割り切るので $c = e$；$m \mid k$、$n \mid k$ から $mn \mid k$)
  - Example 2.3-5 ($\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ で $(\overline{1}, \overline{0})$ と $(\overline{0}, \overline{1})$ の和の位数が $6$ になり、この群が巡回群であることの確認)

- **3. 有限巡回群の生成元と部分群**
  - Theorem 2.3-1 (位数 $n$ の巡回群 $\langle a \rangle$ で $a^k$ が生成元であることと $\gcd(k, n) = 1$ は同値；生成元はちょうど $\phi(n)$ 個ある)
  - Proof (Proposition 2.3-2 で $\mathrm{ord}(a^k) = n$ の条件に言い換える)
  - Example 2.3-6 ($\mathbb{Z}/8\mathbb{Z}$ の生成元 $\overline{1}, \overline{3}, \overline{5}, \overline{7}$ と $\mathbb{Z}/12\mathbb{Z}$ の生成元 $\overline{1}, \overline{5}, \overline{7}, \overline{11}$ の確認)
  - Theorem 2.3-2 (位数 $n$ の巡回群は、$n$ の正の約数 $d$ ごとに位数 $d$ の部分群をちょうど一つもち、それは $\langle a^{n/d} \rangle$ である)
  - Proof (存在は Proposition 2.3-2；一意性は Theorem 2.2-2 で部分群を $\langle a^m \rangle$（$m \mid n$）と書いて位数を比べる)
  - Example 2.3-7 ($\mathbb{Z}/12\mathbb{Z}$ の部分群 6 個の列挙)
  - Remark (位数で数える $\phi$ の合計公式：$\mathbb{Z}/n\mathbb{Z}$ の元を位数で分類すると $\sum_{d \mid n} \phi(d) = n$ が得られる（2-7 整数論I の公式の群論的証明）)

### §2.4 部分群の共通部分と生成
**内容:** 部分群の共通部分・和集合と、部分集合が生成する部分群

- **1. 部分群の共通部分と和集合**
  - Proposition 2.4-1 (部分群の任意の族の共通部分は部分群である)
  - Proof (Proposition 2.1-3 の条件を各部分群で確かめる)
  - Example 2.4-1 ($4\mathbb{Z} \cap 6\mathbb{Z} = 12\mathbb{Z}$；$S_3$ で $\langle (1\,2) \rangle \cap \langle (1\,3) \rangle = \{e\}$)
  - Proposition 2.4-2 (2 つの部分群 $H, K$ の和集合が部分群であるための必要十分条件は、一方が他方に含まれること)
  - Proof ($h \in H \setminus K$、$k \in K \setminus H$ があれば $hk$ がどちらにも属さないことを示す)
  - Example 2.4-2 ($2\mathbb{Z} \cup 3\mathbb{Z}$ は $2 + 3 = 5$ を含まないので部分群でない)

- **2. 部分集合で生成される部分群**
  - Definition 2.4-1 (部分集合 $S$ で生成される部分群（subgroup generated by $S$）：$S$ を含む部分群すべての共通部分 $\langle S \rangle$；$\langle S \rangle = G$ のとき $S$ を生成系（generating set）といい、有限の生成系をもつ群を有限生成（finitely generated）という)
  - Example 2.4-3 ($\mathbb{Z}$ で $\langle 4, 6 \rangle = 2\mathbb{Z}$（ベズーの等式、2-7 整数論I）；$S_3 = \langle (1\,2), (1\,2\,3) \rangle$)
  - Proposition 2.4-3 ($\langle S \rangle$ は $S$ の元とその逆元の有限個の積（空の積は $e$）全体に一致する)
  - Proof (積全体が部分群であることと、$S$ を含む部分群はそれらの積をすべて含むことの両方向)
  - Example 2.4-4 ($\langle (1\,2), (2\,3) \rangle = S_3$ の計算：$(1\,2)(2\,3) = (1\,2\,3)$ などの積を順に求める)

- **3. 部分群の包含関係**
  - Example 2.4-5 ($S_3$ の部分群は $\{e\}$、位数 $2$ の 3 個、$\langle (1\,2\,3) \rangle$、$S_3$ の 6 個に限ることの確認)
  - Example 2.4-6 ($\mathbb{Z}/12\mathbb{Z}$ の部分群の包含関係が、$12$ の約数の整除関係と対応することの確認)
  - Remark (部分群の包含関係を図で表す：部分群を点、包含を線で表した図（ハッセ図）は群の構造を見通すのに役立つ)

---

## Chapter 3: 剰余類とラグランジュの定理
**テーマ:** 群の分割

### §3.1 剰余類（Coset）
**内容:** 左・右剰余類と、同値関係としての理解

- **1. 左剰余類と右剰余類**
  - Definition 3.1-1 (左剰余類（left coset）$aH = \{ah \mid h \in H\}$ と右剰余類（right coset）$Ha$；加法的記法では $a + H$)
  - Example 3.1-1 ($\mathbb{Z}$ の $3\mathbb{Z}$ による剰余類 $0 + 3\mathbb{Z}$、$1 + 3\mathbb{Z}$、$2 + 3\mathbb{Z}$ が 2-7 整数論I の剰余類に一致することの確認)
  - Example 3.1-2 ($S_3$ の $H = \langle (1\,2) \rangle$ について、左剰余類 $H$、$(1\,3)H$、$(2\,3)H$ と右剰余類 $H$、$H(1\,3)$、$H(2\,3)$ を計算し、左右が一致しないことの確認)

- **2. 同値関係としての剰余類**
  - Proposition 3.1-1 ($a \sim b \Leftrightarrow a^{-1}b \in H$ は同値関係であり、$a$ の同値類は $aH$ である)
  - Proof (反射律・対称律・推移律を部分群の性質から確かめる)
  - Corollary 3.1-1 (左剰余類全体は $G$ の分割をなし、$aH = bH \Leftrightarrow a^{-1}b \in H \Leftrightarrow b \in aH$)
  - Proof (同値類による分割（2-4 素朴集合論）を Proposition 3.1-1 に適用する)
  - Example 3.1-3 ($\mathbb{C}^{\times}$ の単位円 $S^1 = \{z \mid |z| = 1\}$ による剰余類が原点中心の円であることの確認)
  - Remark (左剰余類全体の集合 $G/H$ と右剰余類全体の集合 $H \backslash G$ は、同値関係による商集合である)

- **3. 剰余類の大きさと個数**
  - Proposition 3.1-2 (左剰余類 $aH$ と右剰余類 $Ha$ はどれも $H$ と同じ濃度をもつ)
  - Proof ($h \mapsto ah$ が $H$ から $aH$ への全単射であることを簡約法則で示す)
  - Proposition 3.1-3 ($aH \mapsto Ha^{-1}$ は左剰余類全体から右剰余類全体への全単射である)
  - Proof (well-definedness と単射性を $aH = bH \Leftrightarrow Ha^{-1} = Hb^{-1}$ で示す)
  - Example 3.1-4 ($aH \mapsto Ha$ は well-defined でない：$S_3$ で $(1\,3)H = (1\,2\,3)H$ だが $H(1\,3) \neq H(1\,2\,3)$ であることの計算)

### §3.2 ラグランジュの定理
**内容:** 有限群の部分群の位数が群の位数の約数となる性質

- **1. 指数とラグランジュの定理**
  - Definition 3.2-1 (指数（index）：$H$ の左剰余類の個数 $[G : H]$（記号 $[G : H]$、$|G : H|$）)
  - Example 3.2-1 ($[\mathbb{Z} : n\mathbb{Z}] = n$、$[S_3 : \langle (1\,2) \rangle] = 3$、$[\mathbb{R} : \mathbb{Z}]$ が無限であることの確認)
  - Theorem 3.2-1 (ラグランジュの定理（Lagrange's theorem）：有限群 $G$ の部分群 $H$ について $|G| = [G : H] \, |H|$；とくに $|H|$ は $|G|$ を割り切る)
  - Proof (左剰余類による分割（Corollary 3.1-1）と各剰余類の大きさ（Proposition 3.1-2）を合わせる)
  - Example 3.2-2 ($S_3$ の部分群の位数 $1, 2, 3, 6$ がすべて $6$ の約数であることと、位数 $4$ や $5$ の部分群が存在しないことの確認)

- **2. 元の位数への帰結**
  - Corollary 3.2-1 (有限群 $G$ の元の位数は $|G|$ を割り切り、$a^{|G|} = e$)
  - Proof ($\langle a \rangle$ にラグランジュの定理を適用し、Proposition 2.3-1 を使う)
  - Example 3.2-3 (位数 $35$ の群の元の位数は $1, 5, 7, 35$ のいずれか；$(\mathbb{Z}/8\mathbb{Z})^{\times}$ ですべての元が $a^4 = \overline{1}$ をみたすことの確認)

- **3. 部分群の積の大きさ**
  - Proposition 3.2-1 (有限群の部分群 $H, K$ について $HK = \{hk\}$ の元の個数は $|H||K|/|H \cap K|$)
  - Proof ($HK$ を左剰余類 $hK$ の和集合と見て、$hK = h'K \Leftrightarrow h^{-1}h' \in H \cap K$ から剰余類の個数を数える)
  - Example 3.2-4 ($S_3$ で $H = \langle (1\,2) \rangle$、$K = \langle (1\,3) \rangle$ のとき $|HK| = 4$ であり、$4 \nmid 6$ から $HK$ は部分群でないことの確認)
  - Remark (ラグランジュの定理の逆：$|G|$ の約数 $d$ に対して位数 $d$ の部分群があるとは限らない；位数 $12$ の交代群 $A_4$ が反例になる（§7.2）)

### §3.3 ラグランジュの定理の応用
**内容:** 素数位数の群の構造と、フェルマーの小定理・オイラーの定理の群論的証明

- **1. 小さな位数の群**
  - Theorem 3.3-1 (位数が素数 $p$ の群は巡回群であり、単位元以外のどの元も生成元で、部分群は自明なものしかない)
  - Proof ($a \neq e$ の位数は $p$ の約数で $1$ でないので $p$；ラグランジュの定理で部分群の位数は $1$ か $p$)
  - Example 3.3-1 ($\mathbb{Z}/5\mathbb{Z}$ の $\overline{0}$ 以外の元がすべて生成元であることの確認)
  - Proposition 3.3-1 (位数 $4$ の群は、位数 $4$ の元をもつ巡回群か、単位元以外のすべての元の位数が $2$ である群のいずれかで、いずれもアーベル群)
  - Proof (元の位数は $1, 2, 4$ のいずれか；後者は Proposition 1.3-3 でアーベル群)
  - Example 3.3-2 ($\mathbb{Z}/4\mathbb{Z}$ と $(\mathbb{Z}/5\mathbb{Z})^{\times}$ は前者、$\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ と $(\mathbb{Z}/8\mathbb{Z})^{\times}$ は後者であることの確認)
  - Corollary 3.3-1 (位数 $5$ 以下の群はすべてアーベル群であり、非可換群の位数は $6$ 以上)
  - Proof (位数 $1, 2, 3, 5$ は Theorem 3.3-1 で巡回群、位数 $4$ は Proposition 3.3-1)
  - Proposition 3.3-2 (位数が偶数の有限群には位数 $2$ の元が存在する)
  - Proof ($a \neq a^{-1}$ となる元を組にして除くと、$a = a^{-1}$ となる元が偶数個残り、$e$ 以外にも存在する)
  - Example 3.3-3 ($S_3$ の位数 $2$ の元は $3$ 個（奇数個）であり、証明の数え方と一致することの確認)

- **2. フェルマーの小定理とオイラーの定理**
  - Theorem 3.3-2 (オイラーの定理（Euler's theorem）：$\gcd(a, n) = 1$ ならば $a^{\phi(n)} \equiv 1 \pmod{n}$)
  - Proof ($|(\mathbb{Z}/n\mathbb{Z})^{\times}| = \phi(n)$ に Corollary 3.2-1 を適用する)
  - Corollary 3.3-2 (フェルマーの小定理（Fermat's little theorem）：素数 $p$ と $p \nmid a$ について $a^{p-1} \equiv 1 \pmod{p}$)
  - Proof ($\phi(p) = p - 1$ を Theorem 3.3-2 に代入する)
  - Example 3.3-4 ($7$ を法とする $3$ の累乗 $3, 2, 6, 4, 5, 1$ の計算と、$3^{100} \equiv 4 \pmod{7}$ の導出)
  - Example 3.3-5 ($n = 10$ で $\phi(10) = 4$ を確かめ、$7^{222} \equiv 9 \pmod{10}$ を求める)
  - Remark (群論から見た合同式：2-7 整数論I では剰余の並べ替えで示した定理が、ラグランジュの定理の特別な場合として統一的に理解できる)

### §3.4 指数
**内容:** 部分群の指数の性質と、指数 2 の部分群の特別な性質

- **1. 指数の乗法性**
  - Proposition 3.4-1 ($K \leq H \leq G$ で $[G : H]$、$[H : K]$ が有限なら $[G : K] = [G : H][H : K]$)
  - Proof ($G$ の $H$ による剰余類の代表 $g_i$ と $H$ の $K$ による剰余類の代表 $h_j$ から、$g_i h_j K$ がちょうど $G$ の $K$ による剰余類を与えることを示す)
  - Example 3.4-1 ($\mathbb{Z} \supset 2\mathbb{Z} \supset 6\mathbb{Z}$ で $[\mathbb{Z} : 6\mathbb{Z}] = 6 = 2 \times 3$ の確認)

- **2. 指数 2 の部分群**
  - Proposition 3.4-2 ($[G : H] = 2$ ならば、すべての $g$ について $gH = Hg$)
  - Proof ($g \notin H$ のとき左右の剰余類がともに $G \setminus H$ に一致する)
  - Example 3.4-2 ($S_3$ の $\langle (1\,2\,3) \rangle$（指数 $2$）で $(1\,2)\langle (1\,2\,3) \rangle = \langle (1\,2\,3) \rangle (1\,2)$ を計算で確認)
  - Example 3.4-3 (指数 $3$ の $\langle (1\,2) \rangle \leq S_3$ では左右の剰余類が一致しない（Example 3.1-2）ことと比較する)
  - Remark (左右の剰余類が一致する部分群は正規部分群と呼ばれ、§4.1 の主題になる)

- **3. 共通部分の指数**
  - Proposition 3.4-3 ($[G : H \cap K] \leq [G : H][G : K]$；とくに指数有限の部分群の共通部分は指数有限)
  - Proof ($g(H \cap K) \mapsto (gH, gK)$ が well-defined な単射であることを示す)
  - Example 3.4-4 ($\mathbb{Z}$ で $[\mathbb{Z} : 4\mathbb{Z} \cap 6\mathbb{Z}] = 12 < 24$、$[\mathbb{Z} : 4\mathbb{Z} \cap 9\mathbb{Z}] = 36$（等号）の確認と中国剰余定理との関係)

---

## Chapter 4: 正規部分群と商群
**テーマ:** 群の準同型への布石

### §4.1 正規部分群
**内容:** 左剰余類と右剰余類が一致する部分群と、その同値条件

- **1. 正規部分群と共役**
  - Definition 4.1-1 (正規部分群（normal subgroup）：すべての $g$ について $gN = Ng$ となる部分群 $N$；記号 $N \trianglelefteq G$、$N \lhd G$；不変部分群ともいう)
  - Example 4.1-1 ($\{e\}$ と $G$ は正規；指数 $2$ の部分群は正規（Proposition 3.4-2）で、$\langle (1\,2\,3) \rangle \trianglelefteq S_3$；$\langle (1\,2) \rangle$ は正規でない（Example 3.1-2）)
  - Definition 4.1-2 (共役（conjugate）：$gag^{-1}$ を $a$ の共役元、$gHg^{-1}$ を $H$ の共役部分群という)
  - Example 4.1-2 ($S_3$ で $(1\,3)(1\,2)(1\,3)^{-1} = (2\,3)$ の計算；$GL_n(\mathbb{R})$ での共役が行列の相似（1-1 線形代数学I）であること)
  - Proposition 4.1-1 (次は同値：$N \trianglelefteq G$；すべての $g$ で $gNg^{-1} = N$；すべての $g$ で $gNg^{-1} \subset N$；すべての $g$、$n \in N$ で $gng^{-1} \in N$)
  - Proof (剰余類の等式に右から $g^{-1}$ を掛ける；包含から等号を導くには $g^{-1}$ についての包含を使う)
  - Example 4.1-3 ($SL_n(\mathbb{R}) \trianglelefteq GL_n(\mathbb{R})$ を $\det(gAg^{-1}) = \det A$ で確認)

- **2. 正規部分群の例と非例**
  - Proposition 4.1-2 (アーベル群の部分群はすべて正規；中心 $Z(G)$ はつねに正規)
  - Proof ($gng^{-1} = n$ となることを確かめる)
  - Example 4.1-4 ($GL_2(\mathbb{R})$ の上三角行列全体は部分群だが、置換行列 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ による共役で下三角行列に移るので正規でないことの計算)
  - Remark (正規性の推移性：$K \trianglelefteq H \trianglelefteq G$ でも $K \trianglelefteq G$ とは限らない；二面体群 $D_4$ の反例を §7.3 で扱う)

- **3. 正規化群**
  - Definition 4.1-3 (正規化群（normalizer）：$gHg^{-1} = H$ となる $g$ の全体 $N_G(H)$)
  - Example 4.1-5 ($N_{S_3}(\langle (1\,2) \rangle) = \langle (1\,2) \rangle$、$N_{S_3}(\langle (1\,2\,3) \rangle) = S_3$ の確認)
  - Proposition 4.1-3 ($N_G(H)$ は $H$ を含む部分群で $H \trianglelefteq N_G(H)$；$H \trianglelefteq G \Leftrightarrow N_G(H) = G$)
  - Proof (Proposition 2.1-3 の条件を確認し、正規部分群の同値条件（Proposition 4.1-1）と比べる)

### §4.2 商群（因子群）
**内容:** 剰余類の集合に入る群構造とその正当性

- **1. 剰余類の積と商群**
  - Proposition 4.2-1 ($N \trianglelefteq G$ のとき、剰余類の積 $(aN)(bN) = abN$ は代表の選び方によらない（well-defined）)
  - Proof ($a' = an_1$、$b' = bn_2$ として $a'b' = ab(b^{-1}n_1 b)n_2$ が $abN$ に入ることを正規性で示す)
  - Example 4.2-1 (正規でない部分群では積が well-defined でない：$S_3$ の $H = \langle (1\,2) \rangle$ で $eH = (1\,2)H$ なのに $(1\,3)H \neq (1\,2)(1\,3)H$ となる計算)
  - Theorem 4.2-1 ($N \trianglelefteq G$ のとき、左剰余類全体は上の積で群をなし、単位元は $N$、$aN$ の逆元は $a^{-1}N$、位数は $[G : N]$)
  - Proof (結合律・単位元・逆元を代表の計算に帰着させて確認する)
  - Definition 4.2-1 (商群（quotient group）：Theorem 4.2-1 の群 $G/N$；剰余群、因子群（factor group）ともいう)
  - Example 4.2-2 ($\mathbb{Z}/n\mathbb{Z}$ は $\mathbb{Z}$ の $n\mathbb{Z}$ による商群であり、2-7 整数論I の剰余類の加法と一致することの確認)

- **2. 商群の例**
  - Example 4.2-3 ($S_3/\langle (1\,2\,3) \rangle$ は位数 $2$ の群であり、その演算表の作成)
  - Example 4.2-4 ($\mathbb{R}/\mathbb{Z}$：各剰余類は $[0, 1)$ にただ一つの代表をもち、演算は小数部分の和になることの確認)
  - Example 4.2-5 ($(\mathbb{Z}/12\mathbb{Z})/\langle \overline{4} \rangle$ が位数 $4$ の巡回群であることの計算)

- **3. 商群に遺伝する性質**
  - Proposition 4.2-2 ($G$ がアーベル群なら $G/N$ もアーベル群、$G$ が巡回群なら $G/N$ も巡回群)
  - Proof ($aNbN = abN = baN = bNaN$；$G = \langle a \rangle$ なら $G/N = \langle aN \rangle$)
  - Proposition 4.2-3 ($G/Z(G)$ が巡回群ならば $G$ はアーベル群である)
  - Proof ($G/Z(G) = \langle gZ(G) \rangle$ として各元を $g^m z$ と書き、2 元の積が可換であることを示す)
  - Example 4.2-6 (非可換群では $|G/Z(G)|$ は素数にならない；$S_3$ では $Z(S_3) = \{e\}$ で $G/Z(G)$ の位数は $6$ であることの確認)
  - Remark (商群は「$N$ を単位元と見なした」群：$N$ の元の違いを無視して $G$ を粗く見たものであり、準同型定理（Chapter 6）で準同型の像と結びつく)

### §4.3 単純群
**内容:** 自明な正規部分群しかもたない群と、その判定

- **1. 単純群の定義とアーベル単純群**
  - Definition 4.3-1 (単純群（simple group）：単位元だけでない群で、正規部分群が $\{e\}$ と自身だけのもの)
  - Example 4.3-1 ($\mathbb{Z}/p\mathbb{Z}$（$p$ は素数）は単純；$S_3$ は $\langle (1\,2\,3) \rangle$ をもつので単純でない；$\mathbb{Z}$ は $2\mathbb{Z}$ をもつので単純でない)
  - Theorem 4.3-1 (アーベル群 $G$ が単純群であるための必要十分条件は、$|G|$ が素数であること)
  - Proof (アーベル群では部分群がすべて正規なので部分群が自明なものだけ；単位元以外の元が生成する巡回群を調べ、無限群や合成数位数では真の部分群を作る)
  - Example 4.3-2 ($\mathbb{Z}/n\mathbb{Z}$ が単純 $\Leftrightarrow$ $n$ が素数；$\mathbb{Z}/6\mathbb{Z}$ の正規部分群 $\langle \overline{2} \rangle$、$\langle \overline{3} \rangle$ の確認)

- **2. 正規閉包による単純性の判定**
  - Definition 4.3-2 (正規閉包（normal closure）：部分集合 $S$ の元のすべての共役元で生成される部分群 $\langle\langle S \rangle\rangle$)
  - Example 4.3-3 ($S_3$ で $(1\,2)$ の正規閉包は $S_3$、$(1\,2\,3)$ の正規閉包は $\langle (1\,2\,3) \rangle$ であることの計算)
  - Proposition 4.3-1 (正規閉包は $S$ を含む最小の正規部分群である)
  - Proof (生成元の集合が共役で閉じていることから正規性を示し、$S$ を含む正規部分群はすべての共役元を含むことを使う)
  - Proposition 4.3-2 (単位元だけでない群 $G$ が単純であるための必要十分条件は、単位元以外のどの元の正規閉包も $G$ に一致すること)
  - Proof (Proposition 4.3-1 を両方向に用いる)
  - Example 4.3-4 ($S_3$ は $(1\,2\,3)$ の正規閉包が真部分群なので単純でないことを、Proposition 4.3-2 で再確認)
  - Remark (非可換単純群と有限単純群の分類：最小の非可換単純群は位数 $60$ の交代群 $A_5$（§7.2）であり、有限単純群は巡回群・交代群・リー型の群と 26 個の散在型単純群に分類される)

### §4.4 可解群
**内容:** 交換子群・導来列による可解群の定義と、方程式論との関わり

- **1. 交換子と交換子群**
  - Definition 4.4-1 (交換子（commutator）$[a, b] = aba^{-1}b^{-1}$ と、交換子全体で生成される交換子群（commutator subgroup）$[G, G]$（記号 $[G, G]$、$D(G)$、$G'$）；導来部分群ともいう)
  - Example 4.4-1 (アーベル群では $[G, G] = \{e\}$；$S_3$ で $[(1\,2), (1\,3)] = (1\,2\,3)$ の計算)
  - Proposition 4.4-1 ($[G, G] \trianglelefteq G$)
  - Proof ($g[a, b]g^{-1} = [gag^{-1}, gbg^{-1}]$ と Proposition 4.3-1 の議論)
  - Proposition 4.4-2 ($N \trianglelefteq G$ について、$G/N$ がアーベル群 $\Leftrightarrow$ $[G, G] \subset N$；とくに $G/[G, G]$ はアーベル群)
  - Proof ($abN = baN \Leftrightarrow [a, b] \in N$ を使う)
  - Example 4.4-2 ($[S_3, S_3] = \langle (1\,2\,3) \rangle$ の導出：Example 4.4-1 と Proposition 4.4-2 を合わせる)

- **2. 可解群の定義と例**
  - Definition 4.4-2 (導来列（derived series）$G^{(0)} = G$、$G^{(k+1)} = [G^{(k)}, G^{(k)}]$ と可解群（solvable group）：ある $k$ で $G^{(k)} = \{e\}$ となる群)
  - Example 4.4-3 (アーベル群は可解；$S_3 \supset \langle (1\,2\,3) \rangle \supset \{e\}$ から $S_3$ は可解であることの確認)
  - Theorem 4.4-1 ($G$ が可解 $\Leftrightarrow$ 各段で正規部分群でありその商がアーベル群となる列 $G = G_0 \supset G_1 \supset \cdots \supset G_r = \{e\}$ が存在する)
  - Proof ($\Rightarrow$ は導来列；$\Leftarrow$ は Proposition 4.4-2 から帰納的に $G^{(i)} \subset G_i$ を示す)
  - Example 4.4-4 (可逆な上三角 $2 \times 2$ 行列の群 $B$：対角成分が $1$ の行列全体 $U$ を経由する列 $B \supset U \supset \{I\}$ で可解であることの計算)

- **3. 可解性の遺伝と非可解性**
  - Proposition 4.4-3 (可解群の部分群は可解である)
  - Proof (帰納法で $H^{(k)} \subset G^{(k)}$ を示す)
  - Proposition 4.4-4 (非可換な単純群は可解でない)
  - Proof ($[G, G]$ は単位元だけでない正規部分群なので $G$ に一致し、導来列が止まらない)
  - Example 4.4-5 (仮定「非可換」の必要性：$\mathbb{Z}/p\mathbb{Z}$ は単純だが可解であることの確認)
  - Remark (方程式論との関わり：多項式方程式が四則と累乗根で解けることはガロア群が可解であることと同値であり、$S_5$ が可解でない（§7.2）ことから 5 次方程式の解の公式は存在しない；詳細は 3-10 体論I、4-11 体論II で扱う)

---

## Chapter 5: 準同型写像
**テーマ:** 群の構造を保つ写像

### §5.1 準同型写像の定義
**内容:** 構造を保存する写像とその像および核

- **1. 準同型写像と基本性質**
  - Definition 5.1-1 (準同型写像（homomorphism）：すべての $a, b$ で $f(ab) = f(a)f(b)$ をみたす写像 $f : G \to G'$；準同型ともいう)
  - Example 5.1-1 ($\det : GL_n(\mathbb{R}) \to \mathbb{R}^{\times}$、$\exp : (\mathbb{R}, +) \to (\mathbb{R}_{>0}, \times)$、自然な写像 $\mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}$ が準同型であることの確認)
  - Example 5.1-2 (準同型でない例：$\mathbb{Z} \to \mathbb{Z}$、$x \mapsto x + 1$ と $(\mathbb{R}, +) \to (\mathbb{R}, +)$、$x \mapsto x^2$)
  - Proposition 5.1-1 ($f(e) = e'$、$f(a^{-1}) = f(a)^{-1}$、$f(a^n) = f(a)^n$)
  - Proof ($f(e) = f(e)f(e)$ に簡約法則；$f(a)f(a^{-1}) = f(e) = e'$；累乗は帰納法)
  - Proposition 5.1-2 (準同型の合成は準同型であり、$\mathrm{ord}(a)$ が有限なら $\mathrm{ord}(f(a))$ は $\mathrm{ord}(a)$ を割り切る)
  - Proof (合成の定義に代入；$f(a)^{\mathrm{ord}(a)} = e'$ と Proposition 2.3-1)
  - Example 5.1-3 ($\mathbb{Z}/3\mathbb{Z}$ から $\mathbb{Z}/4\mathbb{Z}$ への準同型は自明なものしかないことの導出)

- **2. 像と核**
  - Definition 5.1-2 (像（image）$\mathrm{Im}\, f = f(G)$ と核（kernel）$\mathrm{Ker}\, f = \{a \mid f(a) = e'\}$（記号 $\mathrm{Ker}\, f$、$\ker f$）)
  - Example 5.1-4 ($\mathrm{Ker}\, \det = SL_n(\mathbb{R})$、$\mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}$ の核 $n\mathbb{Z}$、$\mathbb{C}^{\times} \to \mathbb{R}^{\times}$、$z \mapsto |z|$ の核 $S^1$ と像 $\mathbb{R}_{>0}$)
  - Proposition 5.1-3 (部分群の像と逆像は部分群；とくに $\mathrm{Im}\, f \leq G'$、$\mathrm{Ker}\, f \leq G$)
  - Proof (Proposition 2.1-3 の条件を準同型の性質で確かめる)
  - Proposition 5.1-4 ($f$ が単射 $\Leftrightarrow$ $\mathrm{Ker}\, f = \{e\}$)
  - Proof ($f(a) = f(b) \Leftrightarrow ab^{-1} \in \mathrm{Ker}\, f$)
  - Example 5.1-5 ($x \mapsto 3x$ は $\mathbb{Z}$ から $\mathbb{Z}$ への単射；$z \mapsto z^2$ は $\mathbb{C}^{\times}$ 上で全射だが核 $\{\pm 1\}$ をもち単射でない)
  - Remark (掛け算を足し算に変える写像：対数・指数関数は乗法群と加法群をつなぐ準同型であり、計算尺や対数表の原理になった)

### §5.2 核と正規部分群
**内容:** 核が正規部分群となることと、その逆

- **1. 核は正規部分群**
  - Theorem 5.2-1 (準同型の核は正規部分群である)
  - Proof ($f(gkg^{-1}) = f(g)f(k)f(g)^{-1} = e'$)
  - Example 5.2-1 ($SL_n(\mathbb{R}) \trianglelefteq GL_n(\mathbb{R})$ を核として再確認；$z \mapsto z^n$ の核 $\mu_n$；$\langle (1\,2) \rangle \leq S_3$ はどの準同型の核にもならないこと)
  - Proposition 5.2-1 ($f(a) = f(b) \Leftrightarrow a\,\mathrm{Ker}\, f = b\,\mathrm{Ker}\, f$；各元の逆像 $f^{-1}(f(a))$ は剰余類 $a\,\mathrm{Ker}\, f$)
  - Proof ($f(a^{-1}b) = e'$ と Corollary 3.1-1)
  - Example 5.2-2 ($\det A = 2$ となる $2 \times 2$ 行列全体が剰余類 $\mathrm{diag}(2, 1)\, SL_2(\mathbb{R})$ に一致することの確認)

- **2. 正規部分群は核**
  - Definition 5.2-1 (自然な射影（natural projection、標準全射）：$N \trianglelefteq G$ のとき $\pi : G \to G/N$、$g \mapsto gN$)
  - Example 5.2-3 ($\mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}$ と $\mathbb{R} \to \mathbb{R}/\mathbb{Z}$ が自然な射影であることの確認)
  - Theorem 5.2-2 (自然な射影は全射準同型で、その核は $N$ である)
  - Proof (商群の積の定義から準同型；$gN = N \Leftrightarrow g \in N$)
  - Corollary 5.2-1 (部分群が正規であることと、ある準同型の核であることは同値)
  - Proof (Theorem 5.2-1 と Theorem 5.2-2)
  - Remark (正規部分群と核は同じもの：正規性という条件は、準同型で「つぶれる」部分を特徴づける条件にほかならない)

- **3. 正規部分群の像と逆像**
  - Proposition 5.2-2 ($N' \trianglelefteq G'$ なら $f^{-1}(N') \trianglelefteq G$；$f$ が全射で $N \trianglelefteq G$ なら $f(N) \trianglelefteq G'$)
  - Proof (共役の像・逆像を計算し、全射性で $G'$ の元を $f(g)$ と書く)
  - Example 5.2-4 (全射性の必要性：包含写像 $\langle (1\,2) \rangle \to S_3$ では正規部分群 $\langle (1\,2) \rangle$ の像が正規でないことの確認)

### §5.3 同型写像
**内容:** 全単射な準同型と群どうしの構造的な同一視

- **1. 同型写像と同型**
  - Definition 5.3-1 (同型写像（isomorphism）：全単射な準同型；同型写像があるとき $G$ と $G'$ は同型（isomorphic）であるといい $G \cong G'$ と書く)
  - Example 5.3-1 ($\exp : (\mathbb{R}, +) \cong (\mathbb{R}_{>0}, \times)$；$\mathbb{Z}/n\mathbb{Z} \cong \mu_n$（$\overline{k} \mapsto e^{2\pi i k/n}$ の well-definedness を含む）；$(\mathbb{Z}/5\mathbb{Z})^{\times} \cong \mathbb{Z}/4\mathbb{Z}$)
  - Proposition 5.3-1 (同型写像の逆写像は同型写像であり、同型 $\cong$ は同値関係である)
  - Proof (逆写像に $f$ を施して準同型の等式を確かめる；合成は Proposition 5.1-2)

- **2. 同型で保たれる性質**
  - Proposition 5.3-2 (同型写像は位数、可換性、各元の位数、巡回性を保ち、位数 $k$ の元の個数も保つ)
  - Proof (全単射性と Proposition 5.1-1 から各性質を移す)
  - Example 5.3-2 ($\mathbb{Z}/4\mathbb{Z} \not\cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$（位数 $4$ の元の有無）、$S_3 \not\cong \mathbb{Z}/6\mathbb{Z}$（可換性）、$(\mathbb{R}, +) \not\cong \mathbb{R}^{\times}$（位数 $2$ の元の有無）の判定)

- **3. 巡回群の分類**
  - Theorem 5.3-1 (巡回群 $\langle a \rangle$ は、無限群なら $\mathbb{Z}$ と、位数 $n$ なら $\mathbb{Z}/n\mathbb{Z}$ と同型である)
  - Proof ($k \mapsto a^k$ を考え、Theorem 2.2-1 で全単射性を示す)
  - Corollary 5.3-1 (位数が素数 $p$ の群はすべて $\mathbb{Z}/p\mathbb{Z}$ と同型である)
  - Proof (Theorem 3.3-1 と Theorem 5.3-1)
  - Example 5.3-3 ($(\mathbb{Z}/7\mathbb{Z})^{\times} = \langle \overline{3} \rangle \cong \mathbb{Z}/6\mathbb{Z}$ の確認)
  - Theorem 5.3-2 ($\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z} \cong \mathbb{Z}/mn\mathbb{Z}$ $\Leftrightarrow$ $\gcd(m, n) = 1$)
  - Proof (直積の元 $(x, y)$ の位数は $\mathrm{lcm}$ で抑えられ、巡回群になるのは $\mathrm{lcm}(m, n) = mn$ のときに限る)
  - Example 5.3-4 ($\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ の同型写像の表；$\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/6\mathbb{Z}$ は巡回群でないことの確認)

- **4. ケーリーの定理**
  - Theorem 5.3-3 (ケーリーの定理（Cayley's theorem）：任意の群は、ある対称群の部分群と同型である)
  - Proof ($g$ に左からの掛け算 $x \mapsto gx$ を対応させる写像が $G \to S_G$ の単射準同型であることを示す)
  - Example 5.3-5 ($\mathbb{Z}/3\mathbb{Z}$ の元を左からの加法として置換に直すと、$S_3$ の $\langle (1\,2\,3) \rangle$ が得られることの計算)
  - Remark (ケーリーの定理の意味：抽象的に定義した群も、置換群として具体的に実現できる；群論が置換の研究から始まった歴史とも合致する)

### §5.4 自己同型群
**内容:** 群から自身への同型写像のなす群と内部自己同型

- **1. 自己同型群**
  - Definition 5.4-1 (自己同型（automorphism）：$G$ から $G$ への同型写像；その全体 $\mathrm{Aut}(G)$)
  - Example 5.4-1 ($\mathrm{Aut}(\mathbb{Z}) = \{\mathrm{id}, -\mathrm{id}\}$ の導出；アーベル群では $x \mapsto x^{-1}$ が自己同型であることの確認)
  - Proposition 5.4-1 ($\mathrm{Aut}(G)$ は写像の合成について群をなす（$S_G$ の部分群）)
  - Proof (Proposition 5.3-1 と Proposition 5.1-2 で、合成と逆写像で閉じることを示す)
  - Theorem 5.4-1 ($\mathrm{Aut}(\mathbb{Z}/n\mathbb{Z}) \cong (\mathbb{Z}/n\mathbb{Z})^{\times}$)
  - Proof (自己同型は $\overline{1}$ の行き先 $\overline{k}$ で決まり、それが生成元であることが条件（Theorem 2.3-1）；$f_k \circ f_l = f_{kl}$)
  - Example 5.4-2 ($\mathrm{Aut}(\mathbb{Z}/8\mathbb{Z}) \cong (\mathbb{Z}/8\mathbb{Z})^{\times}$ の計算；$\mathrm{Aut}(\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z})$ が単位元以外の 3 元の置換全体として $S_3$ と同型になることの確認)

- **2. 内部自己同型**
  - Definition 5.4-2 (内部自己同型（inner automorphism）：$\iota_g(x) = gxg^{-1}$；その全体 $\mathrm{Inn}(G)$)
  - Example 5.4-3 ($S_3$ で $\iota_{(1\,2)}$ が $(1\,3) \mapsto (2\,3)$、$(1\,2\,3) \mapsto (1\,3\,2)$ と写すことの計算；アーベル群では $\iota_g = \mathrm{id}$)
  - Proposition 5.4-2 ($\iota_g$ は自己同型；$g \mapsto \iota_g$ は $G \to \mathrm{Aut}(G)$ の準同型で核は $Z(G)$；$\mathrm{Inn}(G) \trianglelefteq \mathrm{Aut}(G)$)
  - Proof ($\iota_g \iota_h = \iota_{gh}$ と $f \iota_g f^{-1} = \iota_{f(g)}$ を計算する)
  - Example 5.4-4 ($Z(S_3) = \{e\}$ から $g \mapsto \iota_g$ は単射で、$\mathrm{Inn}(S_3)$ は 6 個の元をもつことの確認)
  - Remark (外部自己同型群：$\mathrm{Aut}(G)/\mathrm{Inn}(G)$ を外部自己同型群 $\mathrm{Out}(G)$ という；$S_n$ の自己同型はほとんどの $n$ で内部自己同型だが、$n = 6$ だけ例外がある)

- **3. 特性部分群**
  - Definition 5.4-3 (特性部分群（characteristic subgroup）：すべての自己同型 $f$ で $f(H) = H$ となる部分群)
  - Example 5.4-5 ($Z(G)$ と $[G, G]$ は特性部分群；巡回群 $\mathbb{Z}/n\mathbb{Z}$ の部分群はすべて特性部分群であることの確認)
  - Proposition 5.4-3 (特性部分群は正規部分群である)
  - Proof (内部自己同型 $\iota_g$ に定義を適用する)
  - Example 5.4-6 (逆は成り立たない：$\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ の部分群 $\{(\overline{0}, \overline{0}), (\overline{1}, \overline{0})\}$ は正規だが、成分の入れ替えで動くので特性部分群でない)

---

## Chapter 6: 準同型定理
**テーマ:** 群論の基本定理

### §6.1 群の準同型定理（第一同型定理）
**内容:** 第一同型定理の主張と証明、およびその応用

- **1. 第一同型定理**
  - Theorem 6.1-1 (第一同型定理（first isomorphism theorem、準同型定理）：準同型 $f : G \to G'$ について、$a\,\mathrm{Ker}\, f \mapsto f(a)$ は $G/\mathrm{Ker}\, f$ から $\mathrm{Im}\, f$ への同型写像であり、$f$ は自然な射影とこの同型と包含写像の合成になる)
  - Proof (well-definedness と単射性は Proposition 5.2-1、準同型性は商群の積の定義、全射性は像の定義から)
  - Example 6.1-1 ($GL_n(\mathbb{R})/SL_n(\mathbb{R}) \cong \mathbb{R}^{\times}$；$\mathbb{R}/\mathbb{Z} \cong S^1$（$x \mapsto e^{2\pi i x}$）；$\mathbb{C}^{\times}/S^1 \cong \mathbb{R}_{>0}$ の確認)
  - Example 6.1-2 ($\mathbb{Z}/6\mathbb{Z}$ の準同型 $x \mapsto 2x$ の核 $\{\overline{0}, \overline{3}\}$ と像 $\{\overline{0}, \overline{2}, \overline{4}\}$ を求め、同型を確かめる)

- **2. 準同型定理の応用**
  - Corollary 6.1-1 (有限群 $G$ からの準同型 $f$ について $|G| = |\mathrm{Ker}\, f| \, |\mathrm{Im}\, f|$；$|\mathrm{Im}\, f|$ は $|G|$ と $|G'|$ の公約数)
  - Proof (Theorem 6.1-1 とラグランジュの定理)
  - Example 6.1-3 ($\mathbb{Z}/6\mathbb{Z}$ から $\mathbb{Z}/4\mathbb{Z}$ への準同型をすべて求める（2 個）)
  - Proposition 6.1-1 ($\mathrm{Inn}(G) \cong G/Z(G)$)
  - Proof (Proposition 5.4-2 の準同型 $g \mapsto \iota_g$ に Theorem 6.1-1 を適用する)
  - Example 6.1-4 ($\mathrm{Inn}(S_3) \cong S_3$、アーベル群 $G$ では $\mathrm{Inn}(G)$ が自明であることの確認)
  - Proposition 6.1-2 (準同型の分解：$N \trianglelefteq G$、$N \subset \mathrm{Ker}\, f$ なら、$f = \bar{f} \circ \pi$ となる準同型 $\bar{f} : G/N \to G'$ がただ一つ存在する)
  - Proof ($\bar{f}(aN) = f(a)$ の well-definedness と一意性)
  - Example 6.1-5 ($S_3$ から $\mathbb{Z}/2\mathbb{Z}$ への準同型は $S_3/\langle (1\,2\,3) \rangle$ を経由することの確認)
  - Remark (準同型定理を図式で見る：$G \to G/\mathrm{Ker}\, f \to \mathrm{Im}\, f \to G'$ という分解は、全射・同型・単射への分解として他の代数系でも同じ形で現れる)

### §6.2 第二同型定理
**内容:** 部分群と正規部分群の積に関する同型定理

- **1. 第二同型定理**
  - Proposition 6.2-1 ($H \leq G$、$N \trianglelefteq G$ のとき $HN = NH$ は部分群で、$N \trianglelefteq HN$、$H \cap N \trianglelefteq H$)
  - Proof ($hn = (hnh^{-1})h$ で $HN = NH$；Proposition 2.1-3 で部分群；共役で正規性)
  - Theorem 6.2-1 (第二同型定理（second isomorphism theorem）：$H/(H \cap N) \cong HN/N$)
  - Proof ($h \mapsto hN$ が $H \to HN/N$ の全射準同型で核が $H \cap N$ であることに Theorem 6.1-1 を適用する)
  - Example 6.2-1 ($\mathbb{Z}$ で $H = 4\mathbb{Z}$、$N = 6\mathbb{Z}$：$4\mathbb{Z}/12\mathbb{Z} \cong 2\mathbb{Z}/6\mathbb{Z}$ でどちらも位数 $3$)
  - Example 6.2-2 ($GL_2(\mathbb{R})$ でスカラー行列群と $SL_2(\mathbb{R})$ の積が行列式正の行列全体になり、$\mathbb{R}^{\times}/\{\pm 1\} \cong \mathbb{R}_{>0}$ が得られることの計算)

- **2. 位数の公式と正規性の役割**
  - Corollary 6.2-1 (有限群では $|HN| = |H||N|/|H \cap N|$)
  - Proof (Theorem 6.2-1 の両辺の位数を比べる)
  - Example 6.2-3 ($S_3$ で $H = \langle (1\,2) \rangle$、$N = \langle (1\,2\,3) \rangle$ のとき $HN = S_3$ で、$H \cong S_3/N$ となる確認)
  - Example 6.2-4 (正規性の必要性：$\langle (1\,2) \rangle \langle (1\,3) \rangle$ は部分群でない（Example 3.2-4）)
  - Remark (ダイヤモンド同型定理という名前：$G$、$HN$、$H$、$N$、$H \cap N$ の包含関係を図に描くとひし形になり、向かい合う辺の商が同型になる)

### §6.3 第三同型定理
**内容:** 商群の商に関する同型定理

- **1. 第三同型定理**
  - Theorem 6.3-1 (第三同型定理（third isomorphism theorem）：$N \trianglelefteq G$、$H \trianglelefteq G$、$N \subset H$ のとき $H/N \trianglelefteq G/N$ かつ $(G/N)/(H/N) \cong G/H$)
  - Proof ($gN \mapsto gH$ が well-defined な全射準同型で核が $H/N$ であることに Theorem 6.1-1 を適用する)
  - Example 6.3-1 ($(\mathbb{Z}/12\mathbb{Z})/(4\mathbb{Z}/12\mathbb{Z}) \cong \mathbb{Z}/4\mathbb{Z}$ の位数と元の対応の確認)
  - Example 6.3-2 (一般に $m \mid n$ のとき $(\mathbb{Z}/n\mathbb{Z})/(m\mathbb{Z}/n\mathbb{Z}) \cong \mathbb{Z}/m\mathbb{Z}$ となることの確認)

- **2. 第三同型定理の応用**
  - Example 6.3-3 ($GL_2(\mathbb{R}) \supset GL_2^{+}(\mathbb{R}) \supset SL_2(\mathbb{R})$ で $\mathbb{R}^{\times}/\mathbb{R}_{>0} \cong \{\pm 1\}$ が得られることの計算)
  - Proposition 6.3-1 ($N \subset H$ で $H, N$ が $G$ の正規部分群、$G$ が有限なら $|G/H| = |G/N| / |H/N|$)
  - Proof (Theorem 6.3-1 の同型の位数をラグランジュの定理で比べる)
  - Example 6.3-4 ($S_3 \supset \langle (1\,2\,3) \rangle \supset \{e\}$ で位数の関係 $2 = 6/3$ の確認)
  - Remark (分数の約分との類似：$(G/N)/(H/N) \cong G/H$ は「$N$ を約分する」と覚えられるが、$G/N$ は分数ではなく、$H$、$N$ の正規性が必要である)

### §6.4 対応定理
**内容:** 群 $G$ の $N$ を含む部分群と商群 $G/N$ の部分群の1対1対応

- **1. 対応定理**
  - Theorem 6.4-1 (対応定理（correspondence theorem）：$N \trianglelefteq G$ のとき、$N$ を含む $G$ の部分群と $G/N$ の部分群は $H \mapsto H/N$ で 1 対 1 に対応し、包含関係、正規性、指数を保つ)
  - Proof (逆対応 $\bar{H} \mapsto \pi^{-1}(\bar{H})$ を作り、$\pi^{-1}(\pi(H)) = HN = H$ と $\pi(\pi^{-1}(\bar{H})) = \bar{H}$ を示す)
  - Example 6.4-1 ($\mathbb{Z}/12\mathbb{Z}$ の部分群と、$12\mathbb{Z}$ を含む $\mathbb{Z}$ の部分群 $d\mathbb{Z}$（$d \mid 12$）の対応の確認)

- **2. 対応定理の応用**
  - Example 6.4-2 ($S_3/\langle (1\,2\,3) \rangle$ の部分群が 2 個であることから、$\langle (1\,2\,3) \rangle$ を含む $S_3$ の部分群が 2 個に限ることの確認)
  - Proposition 6.4-1 ($N \trianglelefteq G$、$N \neq G$ について、$G/N$ が単純群 $\Leftrightarrow$ $N \subsetneq M \subsetneq G$ となる正規部分群 $M$ が存在しない)
  - Proof (対応定理で $G/N$ の正規部分群と $N$ を含む正規部分群を対応させる)
  - Example 6.4-3 ($\mathbb{Z}$ で $n\mathbb{Z}$ のすぐ上に正規部分群がないことと、$n$ が素数であることが同値であることの確認)
  - Remark (組成列への展望：$G$ から極大な正規部分群を次々にとる列を組成列といい、商に現れる単純群の組は列のとり方によらない（ジョルダン＝ヘルダーの定理、3-8 群論II）)

---

## Chapter 7: 群の具体例
**テーマ:** 対称群・二面体群・行列群

### §7.1 対称群$S_n$
**内容:** 置換の巡回置換分解・偶奇性・共役類と $S_3$ の乗積表

- **1. 巡回置換分解**
  - Definition 7.1-1 (互いに素（disjoint）な巡回置換：動かす文字の集合（台、support）が交わらない巡回置換)
  - Example 7.1-1 ($(1\,2)(3\,4) = (3\,4)(1\,2)$ の確認と、台が交わる $(1\,2)$、$(1\,3)$ が可換でないこととの比較)
  - Proposition 7.1-1 (互いに素な巡回置換は可換である)
  - Proof (各文字について、どちらか一方の巡回置換しか動かさないことで場合分けする)
  - Theorem 7.1-1 (巡回置換分解：任意の置換は互いに素な巡回置換の積に表され、表し方は長さ $1$ の因子と順序を除いて一意)
  - Proof ($j = \sigma^k(i)$ となる $k$ があることで定まる同値関係の同値類ごとに巡回置換を作る；一意性は各文字を含む因子が $\sigma$ から決まることによる)
  - Proposition 7.1-2 (置換の位数は、巡回置換分解に現れる長さの最小公倍数である)
  - Proof (互いに素な因子が可換なので $\sigma^m$ は各因子の $m$ 乗の積；長さ $k$ の巡回置換の位数は $k$)
  - Example 7.1-2 (2 行記法の置換を $(1\,3\,4)(2\,5)$ と分解し、位数 $6$ を求める)

- **2. 互換と置換の符号**
  - Proposition 7.1-3 (巡回置換は $(a_1\ a_2\ \cdots\ a_k) = (a_1\ a_k)(a_1\ a_{k-1}) \cdots (a_1\ a_2)$ と互換の積に表され、任意の置換は互換の積で表される)
  - Proof ($k$ についての帰納法と Theorem 7.1-1)
  - Definition 7.1-2 (置換の符号（sign、signature）：$\mathrm{sgn}(\sigma) = \prod_{i < j} (\sigma(j) - \sigma(i))/(j - i)$（記号 $\mathrm{sgn}(\sigma)$、$\varepsilon(\sigma)$）)
  - Example 7.1-3 ($S_3$ で $\mathrm{sgn}((1\,2)) = -1$、$\mathrm{sgn}((1\,2\,3)) = 1$ を定義から計算する)
  - Theorem 7.1-2 ($\mathrm{sgn}$ は $\pm 1$ の値をとる準同型 $S_n \to \{\pm 1\}$ であり、互換の符号は $-1$)
  - Proof (分子は差の積の並べ替えで絶対値が等しい；積の公式は 2 元集合 $\{i, j\}$ の並べ替えで示す；互換は $(1\,2)$ の共役で、$(1\,2)$ の符号を直接計算する)
  - Corollary 7.1-1 (置換を互換の積に表すときの個数の偶奇は表し方によらず、長さ $k$ の巡回置換の符号は $(-1)^{k-1}$)
  - Proof (Theorem 7.1-2 の準同型性と Proposition 7.1-3)
  - Definition 7.1-3 (偶置換（even permutation）と奇置換（odd permutation）：符号が $1$、$-1$ の置換)
  - Example 7.1-4 ($(1\,2\,3\,4)$ と $(1\,2\,3)(4\,5)$ は奇置換、$(1\,2)(3\,4)$ は偶置換であることの確認)

- **3. 共役類と巡回型**
  - Definition 7.1-4 (共役類（conjugacy class）：群 $G$ の元 $a$ の共役元全体；置換の巡回型（cycle type）：巡回置換分解に現れる長さの組)
  - Example 7.1-5 ($S_3$ の共役類 $\{e\}$、互換 3 個、3-巡回置換 2 個の確認)
  - Proposition 7.1-4 ($\sigma (a_1\ \cdots\ a_k) \sigma^{-1} = (\sigma(a_1)\ \cdots\ \sigma(a_k))$)
  - Proof (両辺を $\sigma(a_i)$ とそれ以外の文字に施して比べる)
  - Theorem 7.1-3 ($S_n$ の 2 つの置換が共役であることと、巡回型が等しいことは同値)
  - Proof (Proposition 7.1-4 で必要性；十分性は巡回置換分解を並べて対応する文字を写す置換を作る)
  - Example 7.1-6 ($S_4$ の共役類の大きさ $1, 6, 3, 8, 6$ と合計 $24$ の確認)

- **4. $S_3$ の乗積表**
  - Example 7.1-7 ($S_3$ の 6 元の乗積表の作成と、部分群 $\langle (1\,2\,3) \rangle$ と剰余類の配置の読み取り)
  - Remark (あみだくじと互換：あみだくじの横線は隣り合う互換であり、Proposition 7.1-3 は任意の並べ替えがあみだくじで実現できることを意味する)

### §7.2 交代群$A_n$
**内容:** 交代群の定義と $A_4$ の構造、$A_n$（$n \geq 5$）の単純性

- **1. 交代群の定義と生成元**
  - Definition 7.2-1 (交代群（alternating group）：偶置換全体 $A_n = \mathrm{Ker}\, \mathrm{sgn}$（記号 $A_n$、$\mathfrak{A}_n$）)
  - Example 7.2-1 ($A_3 = \{e, (1\,2\,3), (1\,3\,2)\}$；$A_4$ の 12 元（単位元、2 つの互換の積 3 個、3-巡回置換 8 個）の列挙)
  - Proposition 7.2-1 ($n \geq 2$ のとき $A_n \trianglelefteq S_n$、$|A_n| = n!/2$、$S_n/A_n \cong \{\pm 1\}$)
  - Proof (Theorem 5.2-1 と Theorem 6.1-1；$\mathrm{sgn}$ は $(1\,2)$ で全射)
  - Proposition 7.2-2 ($n \geq 3$ のとき $A_n$ は 3-巡回置換で生成される)
  - Proof (互換 2 個の積が $(a\,b)(a\,c) = (a\,c\,b)$、$(a\,b)(c\,d) = (a\,b\,c)(b\,c\,d)$ と表されることを使う)
  - Example 7.2-2 ($(1\,2)(3\,4) = (1\,2\,3)(2\,3\,4)$ の計算による確認)

- **2. $A_4$ の構造**
  - Example 7.2-3 ($V_4 = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}$ は巡回型が等しい元からなる共役類と $\{e\}$ の和なので $S_4$ と $A_4$ の正規部分群であり、$A_4$ は単純でないことの確認)
  - Proposition 7.2-3 ($A_4$ は位数 $6$ の部分群をもたない)
  - Proof (位数 $6$ の部分群 $H$ は指数 $2$ なので、剰余類が 2 個であることから任意の $g$ で $g^2 \in H$；3-巡回置換 $t$ は $t = (t^2)^2$ より $H$ に入り、8 個と単位元で位数を超えて矛盾)
  - Remark (ラグランジュの定理の逆の反例：$12$ の約数 $6$ に対して位数 $6$ の部分群がない)

- **3. $A_n$ の単純性**
  - Lemma 7.2-1 ($n \geq 5$ のとき、3-巡回置換はすべて $A_n$ の中で互いに共役である)
  - Proof ($S_n$ での共役を与える置換が奇置換なら、$(1\,2\,3)$ と可換な互換 $(4\,5)$ を掛けて偶置換に直す)
  - Lemma 7.2-2 ($n \geq 5$ のとき、$A_n$ の単位元だけでない正規部分群は 3-巡回置換を含む)
  - Proof (単位元でない元 $\sigma$ の巡回型で場合分けし、適当な 3-巡回置換 $\rho$ との交換子 $\rho\sigma\rho^{-1}\sigma^{-1}$ や累乗から 3-巡回置換を作る)
  - Theorem 7.2-1 ($n \geq 5$ のとき $A_n$ は単純群である)
  - Proof (Lemma 7.2-2、Lemma 7.2-1、Proposition 7.2-2 を合わせる)
  - Example 7.2-4 ($A_5$ で $\sigma = (1\,2)(3\,4)$ を含む正規部分群が 3-巡回置換 $(1\,5\,3)$ を含むことを、証明の手順どおりに計算する)
  - Corollary 7.2-1 ($n \geq 5$ のとき $A_n$ と $S_n$ は可解でない)
  - Proof ($A_n$ は非可換単純群なので Proposition 4.4-4；$S_n$ は Proposition 4.4-3)
  - Example 7.2-5 ($S_4 \supset A_4 \supset V_4 \supset \{e\}$ の商がアーベル群であることから $S_4$ は可解であることの確認)
  - Remark (正二十面体の回転群：正二十面体の回転全体は位数 $60$ の群で $A_5$ と同型であり、最小の非可換単純群が幾何学的な対称性として現れる)

### §7.3 二面体群$D_n$
**内容:** 正多角形の対称性と関係式、$D_4$ の具体計算

- **1. 二面体群の定義**
  - Definition 7.3-1 (二面体群（dihedral group）：$n \geq 3$ について、$\mathbb{Z}/n\mathbb{Z}$ の変換 $x \mapsto x + k$ と $x \mapsto -x + k$ 全体 $D_n$（記号 $D_n$、$D_{2n}$）；$r(x) = x + 1$、$s(x) = -x$)
  - Example 7.3-1 ($n = 4$ で、頂点 $0, 1, 2, 3$ の正方形に対する $r$（$90^\circ$ 回転）と $s$（頂点 $0, 2$ を通る軸での鏡映）の作用の確認)
  - Proposition 7.3-1 ($D_n$ は位数 $2n$ の群で、元は $r^k$、$r^k s$（$0 \leq k < n$）と一意に表され、$r^n = s^2 = e$、$srs^{-1} = r^{-1}$、$sr^k = r^{-k}s$ が成り立つ)
  - Proof (変換の合成を直接計算し、$n \geq 3$ で $2n$ 個の変換が相異なることを示す)
  - Example 7.3-2 ($D_n$ での積 $(rs)(r^2 s) = r^{-1}$ の計算と、$r^k s$ の位数が $2$ であることの確認)
  - Example 7.3-3 ($D_3 \cong S_3$：$D_3$ は 3 点集合 $\mathbb{Z}/3\mathbb{Z}$ の置換 6 個すべてからなることの確認)

- **2. $D_n$ の正規部分群と中心**
  - Theorem 7.3-1 ($\langle r \rangle$ の部分群はすべて $D_n$ の正規部分群；$n$ が奇数なら、$D_n$ の正規部分群は $\langle r \rangle$ の部分群と $D_n$ 自身に限る)
  - Proof ($sr^k s^{-1} = r^{-k}$ で正規性；鏡映 $r^k s$ を含む正規部分群は $r$ による共役との積で $r^2$ を含み、$n$ が奇数なら $r$ と全体を含む)
  - Example 7.3-4 ($D_4$ の部分群 10 個の列挙と、正規部分群 6 個・正規でない部分群 4 個の判定)
  - Example 7.3-5 (正規性は推移的でない：$\langle s \rangle \trianglelefteq \langle r^2, s \rangle \trianglelefteq D_4$ だが $rsr^{-1} = r^2 s$ より $\langle s \rangle$ は $D_4$ で正規でない)
  - Proposition 7.3-2 ($Z(D_n)$ は $n$ が奇数なら $\{e\}$、偶数なら $\{e, r^{n/2}\}$)
  - Proof ($r^k$ と $s$、$r^k s$ と $r$ の可換性の条件を計算する)
  - Remark (身の回りの二面体群：雪の結晶や分子の形、模様の対称性は二面体群で記述され、化学や結晶学で使われる)

### §7.4 小さな群の例（$Q_8$・$V_4$）
**内容:** クラインの四元群と四元数群、および位数 4・8 の群の比較

- **1. クラインの四元群**
  - Definition 7.4-1 (クラインの四元群（Klein four-group）：$\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ と同型な群（記号 $V_4$、$V$、$K_4$）)
  - Example 7.4-1 ($(\mathbb{Z}/8\mathbb{Z})^{\times}$、$S_4$ の部分群 $\{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}$、対角行列 $\mathrm{diag}(\pm 1, \pm 1)$ の群、$D_4$ の $\langle r^2, s \rangle$ がすべて $V_4$ と同型であることの確認)
  - Proposition 7.4-1 (位数 $4$ の群は $\mathbb{Z}/4\mathbb{Z}$ か $V_4$ のいずれかと同型である)
  - Proof (Proposition 3.3-1 で場合分けし、後者は演算表が $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ と一致することを示す)
  - Example 7.4-2 ($(\mathbb{Z}/5\mathbb{Z})^{\times} \cong \mathbb{Z}/4\mathbb{Z}$、$(\mathbb{Z}/12\mathbb{Z})^{\times} \cong V_4$ の判定)

- **2. 四元数群**
  - Definition 7.4-2 (四元数群（quaternion group）：$2 \times 2$ 複素行列 $\pm 1, \pm i, \pm j, \pm k$ の 8 個からなる集合 $Q_8$；$i^2 = j^2 = k^2 = ijk = -1$)
  - Example 7.4-3 ($ij = k$、$ji = -k$、$jk = i$、$ki = j$ の行列計算と、各元の位数の確認)
  - Proposition 7.4-2 ($Q_8$ は位数 $8$ の非可換群で、部分群は 6 個、そのすべてが正規；$Z(Q_8) = \{\pm 1\}$、$Q_8/Z(Q_8) \cong V_4$)
  - Proof (積で閉じることを関係式で確かめ、位数 $2$ の元が $-1$ だけであることから部分群を決定する)

- **3. 位数 8 の群の比較**
  - Example 7.4-4 ($Q_8 \not\cong D_4$：位数 $2$ の元が $Q_8$ では 1 個、$D_4$ では 5 個であることの確認)
  - Example 7.4-5 (位数 $8$ のアーベル群 $\mathbb{Z}/8\mathbb{Z}$、$\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$、$(\mathbb{Z}/2\mathbb{Z})^3$ が元の位数の最大値 $8, 4, 2$ で区別されることの確認)
  - Remark (位数 8 の群と四元数：位数 $8$ の群は同型を除いて 5 種類であることが知られており（3-8 群論II）、$Q_8$ はハミルトンの四元数の単位から生じ、回転やスピンの記述にも現れる)

### §7.5 行列群
**内容:** $GL_n$、$SL_n$、$O_n$、$SO_n$ と有限体上の行列群

- **1. 一般線形群と特殊線形群**
  - Proposition 7.5-1 ($SL_n(\mathbb{R}) \trianglelefteq GL_n(\mathbb{R})$ で $GL_n(\mathbb{R})/SL_n(\mathbb{R}) \cong \mathbb{R}^{\times}$；$Z(SL_2(\mathbb{R})) = \{\pm I\}$)
  - Proof ($\det$ に Theorem 6.1-1 を適用；中心は Example 2.1-5 と同じ基本行列との可換性から)
  - Example 7.5-1 ($\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}$ 全体が $(\mathbb{R}, +)$ と同型な $SL_2(\mathbb{R})$ の部分群であることの計算)

- **2. 直交群と特殊直交群**
  - Definition 7.5-1 (直交群（orthogonal group）$O_n(\mathbb{R}) = \{A \mid {}^t\!AA = I\}$（記号 $O_n(\mathbb{R})$、$O(n)$）と特殊直交群（special orthogonal group）$SO_n(\mathbb{R})$（記号 $SO_n(\mathbb{R})$、$SO(n)$）：行列式 $1$ の直交行列全体)
  - Example 7.5-2 (回転行列 $R(\theta) \in SO_2(\mathbb{R})$ と鏡映 $\mathrm{diag}(1, -1) \in O_2(\mathbb{R}) \setminus SO_2(\mathbb{R})$；$R(\alpha)R(\beta) = R(\alpha + \beta)$ の計算)
  - Proposition 7.5-2 ($O_n(\mathbb{R})$ は $GL_n(\mathbb{R})$ の部分群で、内積を保つ行列全体に一致し、$SO_n(\mathbb{R})$ は指数 $2$ の正規部分群)
  - Proof (${}^t(AB)AB = I$ と内積の式 ${}^t x {}^t\!A A y$；$\det$ を $\{\pm 1\}$ への全射準同型と見る)
  - Proposition 7.5-3 ($SO_2(\mathbb{R}) = \{R(\theta)\}$ は $\mathbb{R}/2\pi\mathbb{Z}$ と同型なアーベル群；$O_2(\mathbb{R})$ の残りの元は $R(\theta)\,\mathrm{diag}(1, -1)$ の形で、$O_2(\mathbb{R})$ は非可換)
  - Proof (直交行列の第 1 列を $(\cos\theta, \sin\theta)$ と書き、第 2 列の候補 2 つで場合分けする)
  - Example 7.5-3 ($r = R(2\pi/n)$、$s = \mathrm{diag}(1, -1)$ が $srs^{-1} = r^{-1}$ をみたし、$D_n$ が $O_2(\mathbb{R})$ の部分群として実現されることの確認)

- **3. 有限体上の行列群**
  - Definition 7.5-2 (有限体（finite field）$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$ と、その上の一般線形群 $GL_n(\mathbb{F}_p)$・特殊線形群 $SL_n(\mathbb{F}_p)$)
  - Example 7.5-4 ($GL_2(\mathbb{F}_2)$ の 6 元の列挙)
  - Theorem 7.5-1 ($|GL_n(\mathbb{F}_p)| = (p^n - 1)(p^n - p) \cdots (p^n - p^{n-1})$、$|SL_n(\mathbb{F}_p)| = |GL_n(\mathbb{F}_p)|/(p - 1)$)
  - Proof (列を順に、それまでの列と線形独立に選ぶ方法を数える；$\det$ が $\mathbb{F}_p^{\times}$ への全射準同型であることと Corollary 6.1-1)
  - Example 7.5-5 ($|GL_2(\mathbb{F}_3)| = 48$、$|SL_2(\mathbb{F}_3)| = 24$ の計算；$GL_2(\mathbb{F}_2)$ が 0 でない 3 つのベクトルの置換を通じて $S_3$ と同型になることの確認)
  - Remark (連続群と有限単純群への入口：$O_n(\mathbb{R})$、$SO_n(\mathbb{R})$ はリー群の代表例であり 5-16 リー群とリー代数で扱う；$SL_2(\mathbb{F}_p)/\{\pm I\}$ は $p \geq 5$ で単純群になり、有限単純群の重要な系列をなす)
