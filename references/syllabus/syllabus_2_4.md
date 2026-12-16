# 2-4: 素朴集合論

**前提科目:** 高校数学

## Chapter 1: 集合の基礎と公理
**テーマ:** 集合の演算、ド・モルガンの法則、べき集合、素朴集合論の限界、集合列の極限

### §1.1 集合の定義と表記法
**内容:** 外延的・内包的記法、包含関係や空集合の扱い

- **1. 集合の定義と表記法**
  - Definition 1.1-1 (集合・元・内包的記法・外延的記法：集合（Set）とは、ある条件を満たす対象の明確な集まりのことである。集合を構成する一つ一つの対象をその集合の元（要素, Element）と呼ぶ。対象 $x$ が集合 $A$ の元であることを $x \in A$ と書き、$x$ は $A$ に属するという。元でない場合は $x \notin A$ と書く。集合の2つの表記法外延的記法（Extensional Notation）属するすべての元を直接列挙する方法。例: $A = \{1, 2, 3, 4, 5\}$ ；内包的記法（Intensional Notation / Set-builder Notation）元が満たすべき条件（命題関数 $P(x)$）を明記して定義する方法。 $A = \{ x \mid P(x) \}$ （「$P(x)$ が真となるようなすべての $x$ の集まり」を意味する。縦線の代わりにコロン $:$ も使われる。）例: $A = \{ x \in \mathbb{N} \mid x \leq 5 \}$)
  - Example 1.1-1 (集合の記法の確認：外延的記法で $A = \{1, 2, 3\}$ と書かれる集合は、内包的記法では $A = \{x \in \mathbb{N} \mid x \le 3\}$ とも書ける。このとき $2 \in A$、$4 \notin A$ である。 $B = \{x \in \mathbb{Z} \mid x^2 < 10\}$ は、$x^2 < 10$ をみたす整数が $-3, -2, \dots, 3$ であるから、外延的記法では $B = \{-3, -2, -1, 0, 1, 2, 3\}$ と書ける)
  - Example 1.1-2 (集合を元とする集合：$X = \{1, \{2\}\}$ とする。$X$ の元は $1$ と $\{2\}$ の2つであるから、$1 \in X$、$\{2\} \in X$ であるが、$2 \notin X$ である。また $\{1, 2\}$ の元は $1$ と $2$ の2つであるから、$X \ne \{1, 2\}$ である)

- **2. 特別な集合：空集合**
  - Definition 1.1-2 (空集合：元を一つも持たない集合を空集合（Empty Set）と呼び、$\emptyset$ で表す。内包的記法では、恒偽命題を用いて $\emptyset = \{ x \mid x \neq x \}$ などと定義される)
  - Example 1.1-3 (空集合の例：$\{x \in \mathbb{R} \mid x^2 < 0\}$ は、実数の平方が負にならないので元を持たず、空集合である。同様に $\{n \in \mathbb{N} \mid n < 0\}$ も空集合である。 $\emptyset$ と $\{\emptyset\}$ は異なる集合である。$\emptyset$ の元の個数は $0$ であるが、$\{\emptyset\}$ は $\emptyset$ をただ1つの元とする集合であり、元の個数は $1$ である)
  - Proposition 1.1-1 (空集合の一意性：元を全く持たない集合は、ただ1つしか存在しない。（したがって「ある空集合」ではなく「空集合」という定冠詞付きの呼び方が正当化される）)
  - Proof (2つの空集合 $E_1, E_2$ が存在したと仮定する。集合が等しいことは「互いに同じ元を持つこと」と同義である。もし $E_1 \neq E_2$ だとすれば、一方に属して他方に属さない元 $x$ が存在しなければならない。しかし $E_1$ も $E_2$ も元を一つも持たないという定義と矛盾する)

- **3. 包含関係と集合の相等**
  - Definition 1.1-3 (部分集合・包含関係：2つの集合 $A, B$ について、$A$ のすべての元が $B$ の元でもあるとき、すなわち $\forall x (x \in A \implies x \in B)$ が成り立つとき、$A$ は $B$ の部分集合（Subset）であるといい、 $A \subset B$ （または $B \supset A$）と書く。$A$ は $B$ に含まれる（包含される）とも表現する。※空集合 $\emptyset$ は、任意の集合 $A$ の部分集合である（$\forall x (x \in \emptyset \implies x \in A)$ において、前提が常に偽であるため命題全体は常に真となるため）。 $A \subset B$ かつ $A \ne B$ のとき、$A$ を $B$ の真部分集合（Proper subset）といい、$A \subsetneq B$ と書く。なお、本書の $\subset$ は等号の場合を含む包含を表す（$\subseteq$ と同じ意味である）)
  - Example 1.1-4 (包含関係の確認：$\{1, 2\} \subset \{1, 2, 3\}$ である。実際、$1 \in \{1, 2, 3\}$ かつ $2 \in \{1, 2, 3\}$ が成り立つ。同様に $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$ であり、$\emptyset \subset \{1, 2, 3\}$ である。一方、$\{1, 4\}$ は $4 \notin \{1, 2, 3\}$ であるから $\{1, 2, 3\}$ の部分集合ではない（$\{1, 4\} \not\subset \{1, 2, 3\}$）)
  - Proposition 1.1-2 (集合の相等：2つの集合 $A$ と $B$ が等しい（$A = B$）ための必要十分条件は、各々が互いの部分集合であることである。 $A = B \iff (A \subset B \text{ かつ } B \subset A)$)
  - Proof (集合が等しい（$A = B$）ということは、外延性の公理より「$A$ と $B$ が全く同じ元を持つ」ことと同値である。「$A$ の任意の元が $B$ の元でもある」ことは $A \subset B$ の定義に他ならず、「$B$ の任意の元が $A$ の元でもある」ことは $B \subset A$ の定義に他ならない)
  - Example 1.1-5 (集合の相等の証明：$A = \{x \in \mathbb{R} \mid x^2 - 3x + 2 = 0\}$、$B = \{1, 2\}$ とすると $A = B$ である。 $A \subset B$：$x \in A$ とすると $(x - 1)(x - 2) = 0$ より $x = 1$ または $x = 2$ であるから $x \in B$ である。 $B \subset A$：$x = 1$ のとき $1 - 3 + 2 = 0$、$x = 2$ のとき $4 - 6 + 2 = 0$ であるから $1, 2 \in A$ である)
  - Remark (記法の注意：元の帰属と集合の包含の混同：数学を学ぶ上で最初に陥りやすい混乱が、$\in$（属する・元の帰属）と $\subset$（含まれる・集合の包含）の混同です。 $x \in A$ は、「左辺」が「右辺を構成する要素そのもの」である関係です)

### §1.2 集合演算
**内容:** 和集合・共通部分・差集合・補集合の定義と基本性質、ド・モルガンの法則

- **1. 基本的な集合演算**
  - Definition 1.2-1 (基本的な集合演算：2つの集合 $A, B$ について、以下の演算により作られる新しい集合を定義する。和集合（Union）: $A \cup B$ $A$ と $B$ の少なくとも一方に属する元全体の集合。 $A \cup B = \{ x \mid x \in A \text{ または } x \in B \}$ ；共通部分（Intersection）: $A \cap B$ $A$ と $B$ の両方に属する元全体の集合。 $A \cap B = \{ x \mid x \in A \text{ かつ } x \in B \}$ （※ $A \cap B = \emptyset$ のとき、$A$ と $B$ は互いに素（disjoint）であるという）；差集合（Difference）: $A \setminus B$ （または $A - B$） $A$ には属するが、$B$ には属さない元全体の集合。 $A \setminus B = \{ x \mid x \in A \text{ かつ } x \notin B \}$ ；補集合（Complement）: $A^c$ （または $\overline{A}$ など）あらかじめある巨大な全体集合（Universal set） $U$ が固定されているとき、$U$ に属していてかつ $A$ に属さない元全体の集合。（すなわち $U \setminus A$ のこと） $A^c = \{ x \in U \mid x \notin A \}$)
  - Example 1.2-1 (有限集合の演算：全体集合を $U = \{1, 2, 3, 4, 5, 6\}$ とし、$A = \{1, 2, 3, 4\}$、$B = \{3, 4, 5\}$ とする。このとき次が成り立つ。 $A \cup B = \{1, 2, 3, 4, 5\}$、$A \cap B = \{3, 4\}$ $A \setminus B = \{1, 2\}$、$B \setminus A = \{5\}$、$A^c = \{5, 6\}$)
  - Example 1.2-2 (区間の演算：$\mathbb{R}$ を全体集合とし、$A = [0, 2]$、$B = (1, 3]$ とする。このとき、$A \cup B = [0, 3]$、$A \cap B = (1, 2]$、$A \setminus B = [0, 1]$ であり、$A^c = (-\infty, 0) \cup (2, \infty)$ である)

- **2. 集合演算の基本性質**
  - Proposition 1.2-1 (集合演算の代数的性質：任意の集合 $A, B, C$ に対して、以下が成り立つ。可換律 (Commutativity): $A \cup B = B \cup A$ , $A \cap B = B \cap A$ ；結合律 (Associativity): $(A \cup B) \cup C = A \cup (B \cup C)$ , $(A \cap B) \cap C = A \cap (B \cap C)$ ；分配律 (Distributivity): $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ , $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ ；吸収律 (Absorption): $A \cup (A \cap B) = A$ , $A \cap (A \cup B) = A$)
  - Proof (各等式は、元の所属を表す命題の「または」「かつ」に関する法則から従う。いずれも、両辺が同じ元をもつことを同値変形で示す)
  - Example 1.2-3 (分配律の数値確認：$A = \{1, 2\}$、$B = \{2, 3\}$、$C = \{3, 4\}$ とする。 $A \cap (B \cup C) = \{1, 2\} \cap \{2, 3, 4\} = \{2\}$ であり、 $(A \cap B) \cup (A \cap C) = \{2\} \cup \emptyset = \{2\}$ であるから、両辺は一致する)

- **3. ド・モルガンの法則**
  - Theorem 1.2-1 (ド・モルガンの法則：全体集合 $U$ の部分集合 $A, B$ について次が成り立つ。 $(A \cup B)^c = A^c \cap B^c$ $(A \cap B)^c = A^c \cup B^c$)
  - Proof ((1) $(A \cup B)^c = A^c \cap B^c$ を示す。集合の相等を示す定石どおり、互いの包含関係を示す。 $(A \cup B)^c \subset A^c \cap B^c$：$x \in (A \cup B)^c$ とすると、補集合の定義より $x \notin A \cup B$ である)
  - Example 1.2-4 (ド・モルガンの法則の確認：$U = \{1, 2, 3, 4, 5, 6\}$、$A = \{1, 2, 3\}$、$B = \{3, 4\}$ とする。$(A \cup B)^c = \{1, 2, 3, 4\}^c = \{5, 6\}$ であり、 $A^c \cap B^c = \{4, 5, 6\} \cap \{1, 2, 5, 6\} = \{5, 6\}$ であるから一致する。また $(A \cap B)^c = \{3\}^c = \{1, 2, 4, 5, 6\}$ であり、 $A^c \cup B^c = \{4, 5, 6\} \cup \{1, 2, 5, 6\} = \{1, 2, 4, 5, 6\}$ であるから一致する)

- **4. 一般化された集合演算とド・モルガンの法則**
  - Definition 1.2-2 (添字族による和・共通部分：$\Gamma$ を添字（インデックス）の集合とし、各 $\gamma \in \Gamma$ に対して集合 $A_\gamma$ が割り当てられているとする（集合族）。このとき、和集合: 少なくとも1つの $\gamma$ について $A_\gamma$ に属する元全体の集合。 $\bigcup_{\gamma \in \Gamma} A_\gamma = \{ x \mid \exists \gamma \in \Gamma, x \in A_\gamma \}$ ；共通部分: すべての $\gamma$ について $A_\gamma$ に属する元全体の集合。 $\bigcap_{\gamma \in \Gamma} A_\gamma = \{ x \mid \forall \gamma \in \Gamma, x \in A_\gamma \}$)
  - Example 1.2-5 (区間の族の和と共通部分：自然数 $n \ge 1$ に対して $A_n = [0, 1/n]$ とする。$\displaystyle \bigcup_{n \ge 1} A_n = [0, 1]$ であり、$\displaystyle \bigcap_{n \ge 1} A_n = \{0\}$ である。実際、$0$ はすべての $A_n$ に属し、$x > 0$ ならば $1/n < x$ となる $n$ があるので $x \notin A_n$ である。 $B_n = (0, 1/n)$ とすると、$\displaystyle \bigcup_{n \ge 1} B_n = (0, 1)$ であり、$\displaystyle \bigcap_{n \ge 1} B_n = \emptyset$ である。実際、$x \le 0$ ならば $x \notin B_1$ であり、$x > 0$ ならば $1/n \le x$ となる $n$ に対して $x \notin B_n$ である)
  - Proposition 1.2-2 (一般化されたド・モルガンの法則：任意の添字集合 $\Gamma$ について、次が成立する。 $\left( \bigcup_{\gamma \in \Gamma} A_\gamma \right)^c = \bigcap_{\gamma \in \Gamma} (A_\gamma)^c$ $\left( \bigcap_{\gamma \in \Gamma} A_\gamma \right)^c = \bigcup_{\gamma \in \Gamma} (A_\gamma)^c$)
  - Proof (最初の等式 $\left( \bigcup_{\gamma \in \Gamma} A_\gamma \right)^c = \bigcap_{\gamma \in \Gamma} (A_\gamma)^c$ について証明する)
  - Example 1.2-6 (一般化されたド・モルガンの法則の確認：$\mathbb{R}$ を全体集合とし、$A_n = (-n, n)$ ($n \ge 1$) とする。$A_n^c = (-\infty, -n] \cup [n, \infty)$ である。 $\bigcup A_n = \mathbb{R}$ であるから $\left(\bigcup A_n\right)^c = \emptyset$ であり、$\bigcap A_n^c = \emptyset$ と一致する。また $\bigcap A_n = (-1, 1)$ であるから $\left(\bigcap A_n\right)^c = (-\infty, -1] \cup [1, \infty)$ であり、これは $\bigcup A_n^c$ と一致する)
  - Remark (集合演算と論理演算の対応関係：これまでに見てきたように、集合演算と論理学の演算には完璧な対応関係があります)

### §1.3 べき集合と直積
**内容:** べき集合と直積の定義、集合族の表記

- **1. べき集合**
  - Definition 1.3-1 (べき集合：集合 $A$ の部分集合全体の集合を $A$ のべき集合（Power Set）と呼び、$\mathcal{P}(A)$、$P(A)$、$\mathfrak{P}(A)$、$2^A$ などで表す。 $\mathcal{P}(A) = \{ X \mid X \subset A \}$ ※したがって、$X \in \mathcal{P}(A)$ であることは、$X \subset A$ であることと同値である。また、空集合 $\emptyset$ と全体 $A$ は常に $A$ の部分集合であるため、必ず $\emptyset \in \mathcal{P}(A)$ および $A \in \mathcal{P}(A)$ となる)
  - Example 1.3-1 (有限集合のべき集合：$A = \{ 1, 2 \}$ とする。 $A$ の部分集合は以下の4つである。元を0個含む部分集合: $\emptyset$；元を1個含む部分集合: $\{1\}, \{2\}$；元を2個含む部分集合: $\{1, 2\}$；したがって、$\mathcal{P}(A)$ はこれら4つを元として持つ集合となる。 $\mathcal{P}(A) = \{ \emptyset, \{1\}, \{2\}, \{1, 2\} \}$ （注：元の集合 $A$ の要素数が $n$ 個であるとき、べき集合の要素数は $2^n$ 個となる。このことから $\mathcal{P}(A)$ はしばしば $2^A$ とも表記される）)
  - Proposition 1.3-1 (有限集合のべき集合の元の個数：$A$ が $n$ 個の元をもつ有限集合ならば、$\mathcal{P}(A)$ は $2^n$ 個の元をもつ)
  - Proof (部分集合 $X \subset A$ は、$A$ の各元 $a$ について「$X$ に含める」か「含めない」かを決めると一通りに定まり、逆に $X$ から各元の所属が決まる。各元の選択は独立に2通りであるから、部分集合の個数は $2^n$ である)
  - Example 1.3-2 (べき集合の個数の確認：$A = \{1, 2, 3\}$ のとき、 $\mathcal{P}(A) = \{\emptyset, \{1\}, \{2\}, \{3\}, \{1, 2\}, \{1, 3\}, \{2, 3\}, \{1, 2, 3\}\}$ であり、元の個数は $8 = 2^3$ である。また $\mathcal{P}(\emptyset) = \{\emptyset\}$ であり元の個数は $1 = 2^0$ である。さらに $\mathcal{P}(\{\emptyset\}) = \{\emptyset, \{\emptyset\}\}$ であり元の個数は $2 = 2^1$ である)

- **2. 直積集合**
  - Definition 1.3-2 (順序対・直積集合：順序対（Ordered Pair）とは、順番を考慮した2つの元の組 $(a, b)$ のことである。集合の表記 $\{a, b\}$ であれば $\{a, b\} = \{b, a\}$ であるが、順序対においては $(a, b) = (c, d)$ となるのは、$a = c$ かつ $b = d$ のときに限る。 2つの集合 $A, B$ について、$A$ の元 $a$ と $B$ の元 $b$ からなる順序対 $(a, b)$ 全体の集合を、$A$ と $B$ の直積（Cartesian Product）と呼び、$A \times B$ と表す。 $A \times B = \{ (a, b) \mid a \in A \text{ かつ } b \in B \}$)
  - Example 1.3-3 (直積集合の計算：$A = \{1, 2\}$、$B = \{a, b, c\}$ とすると、 $A \times B = \{(1, a), (1, b), (1, c), (2, a), (2, b), (2, c)\}$ であり、元の個数は $2 \times 3 = 6$ である。 $(1, a) \in A \times B$ であるが、$1 \notin B$ であるから $(1, a) \notin B \times A$ である。したがって $A \times B \ne B \times A$ である)
  - Proposition 1.3-2 (直積の基本性質：任意の集合 $A, B, C, D$ について次が成り立つ。 $A \times \emptyset = \emptyset \times A = \emptyset$；$A \times (B \cup C) = (A \times B) \cup (A \times C)$；$A \times (B \cap C) = (A \times B) \cap (A \times C)$；$(A \times B) \cap (C \times D) = (A \cap C) \times (B \cap D)$)
  - Proof (空集合との直積：直積の定義より、$(a, b) \in A \times \emptyset$ であるためには $a \in A$ かつ $b \in \emptyset$ である必要がある。しかし $\emptyset$ は元を持たないため、このような $b$ は存在しない)
  - Example 1.3-4 (和集合と直積の順序交換の反例：直積が和集合と可換であるとは限らない。$A = B = \{1\}$、$C = D = \{2\}$ とすると、 $(A \times B) \cup (C \times D) = \{(1, 1), (2, 2)\}$ であるが、 $(A \cup C) \times (B \cup D) = \{1, 2\} \times \{1, 2\}$ は $(1, 2)$ も含む4個の元をもつ。したがって両者は一致しない)
  - Remark (直積集合とデカルト座標：直積集合（Cartesian Product）の名は、哲学者・数学者のルネ・デカルトに由来します)

- **3. 集合族と添字集合**
  - Definition 1.3-3 (集合族・添字集合：ある集合 $\Gamma$ の各元 $\gamma$ に対して、必ず一つの集合 $A_\gamma$ が対応づけられているとする。この対応（写像）によって得られた集合の集まり $\{ A_\gamma \}_{\gamma \in \Gamma}$ を集合族（Family of Sets）と呼ぶ。このとき、インデックスとして使われている大元の集合 $\Gamma$ を添字集合（Index Set）と呼ぶ。この表現を用いることで、「自然数を添字とする可算無限個の集合の列 $A_1, A_2, A_3, \dots$」はもちろん、「実数全体の集合 $\mathbb{R}$ を添字とする非可算個の集合の集まり」なども統一的に表記・議論することが可能になる)
  - Example 1.3-5 (集合族の例：$\Gamma = \mathbb{R}$ とし、各 $r \in \mathbb{R}$ に対して $A_r = \{r\} \times \mathbb{R}$（$x = r$ の縦線）とおく。これは $\mathbb{R}$ を添字集合とする集合族である。 $\bigcup_{r \in \mathbb{R}} A_r = \mathbb{R} \times \mathbb{R}$ であり、$r \ne s$ ならば $A_r \cap A_s = \emptyset$ であるから $\displaystyle \bigcap_{r \in \mathbb{R}} A_r = \emptyset$ である)

### §1.4 集合列の上極限と下極限
**内容:** 集合列の上極限・下極限と極限の定義、単調列と定義関数による特徴付け

- **1. 上極限集合と下極限集合**
  - Definition 1.4-1 (上極限集合・下極限集合：次の集合を、順に集合列 $(A_n)$ の上極限（上極限集合、limit superior）、下極限（下極限集合、limit inferior）という。$\varlimsup A_n$、$\varliminf A_n$ とも書く。 $\limsup_{n \to \infty} A_n = \bigcap_{N=1}^{\infty} \bigcup_{n=N}^{\infty} A_n, \liminf_{n \to \infty} A_n = \bigcup_{N=1}^{\infty} \bigcap_{n=N}^{\infty} A_n$ 2つが一致するとき、その集合を $\displaystyle \lim A_n$ と書き、列は収束するという)
  - Example 1.4-1 (交互に現れる集合：$n$ が奇数なら $A_n = A$、偶数なら $A_n = B$ とする。どの $N$ でも $\displaystyle \bigcup_{n \geq N} A_n = A \cup B$、$\displaystyle \bigcap_{n \geq N} A_n = A \cap B$ である。よって上極限は $A \cup B$、下極限は $A \cap B$ となる)
  - Proposition 1.4-1 (元による特徴付け：$x \in X$ について次が成り立つ。 (1) $\displaystyle x \in \limsup A_n$ は、$x \in A_n$ となる $n$ が無限に多いことと同値である。 (2) $\displaystyle x \in \liminf A_n$ は、$x \notin A_n$ となる $n$ が有限個であることと同値である。特に $\displaystyle \liminf A_n \subset \limsup A_n$ である)
  - Proof ((1) $\displaystyle x \in \limsup A_n$ は「任意の $N$ に対して、ある $n \geq N$ で $x \in A_n$」ということである。これは該当する $n$ がいくらでも大きくとれること、つまり無限に多いことである)

- **2. 単調列と定義関数**
  - Proposition 1.4-2 (単調な集合列：(1) $A_n \subset A_{n+1}$ ならば $\displaystyle \lim A_n = \bigcup_n A_n$ である。 (2) $A_n \supset A_{n+1}$ ならば $\displaystyle \lim A_n = \bigcap_n A_n$ である)
  - Proof ((1) 増加列では $\displaystyle \bigcup_{n \geq N} A_n$ はどの $N$ でも全体の和集合 $\displaystyle U = \bigcup A_n$ であり、上極限は $U$ である)
  - Proposition 1.4-3 (定義関数との関係：すべての $x \in X$ で次が成り立つ。 $1_{\limsup A_n}(x) = \limsup_{n \to \infty} 1_{A_n}(x)$ 下極限についても同様である)
  - Proof (右辺は $0$ と $1$ からなる数列の上極限なので、$1$ が無限に多く現れれば $1$、そうでなければ $0$ である。Proposition 1.4-1 (1) より、これは左辺と一致する。下極限は Proposition 1.4-1 (2) による)
  - Example 1.4-2 (区間の列：$A_n = [0, 1 + 1/n]$ は減少列なので $\displaystyle \lim A_n = \bigcap A_n = [0, 1]$ である。$B_n = [0, 1 - 1/n]$ は増加列なので $\displaystyle \lim B_n = [0, 1)$ となる。$C_n = [(-1)^n, 2]$ では、上極限は $[-1, 2]$、下極限は $[1, 2]$ で収束しない)
  - Remark (確率論での使い方：事象の列 $A_n$ について、$\displaystyle \limsup A_n$ は「$A_n$ が無限回起こる」という事象です)

### §1.5 ラッセルのパラドックス
**内容:** 素朴集合論の矛盾と公理的集合論への動機

- **1. 内包原理と「すべての集合の集合」の落とし穴**
  - Remark (無制限の内包原理のもたらす幻想：この原理が正しいとすれば、「集合である」という条件を満たすものの集まり、すなわち「すべての集合を元として含むような超巨大な集合」を作ることができます。仮にこれを $V$（宇宙、Universe）と呼びましょう)

- **2. ラッセルのパラドックスの証明**
  - Theorem 1.5-1 (ラッセルのパラドックス：「無制限の内包公理」により任意の条件から集合が作れるという仮定は、論理的矛盾をもたらす)
  - Proof (任意の性質から集合を作れると仮定する。「自分自身を元として含まない（$x \notin x$）」という性質 $P(x)$ を考え、この性質を満たす集合全体からなる集合 $R$ を次のように定義する)
  - Example 1.5-1 (床屋のパラドックス：ある村で、床屋 $B$ が「自分のヒゲを自分で剃らない村人全員のヒゲを剃り、それ以外の人のヒゲは剃らない」とする。$B$ 自身が自分のヒゲを剃るとすると、$B$ は「自分で剃らない人」ではないから剃ってはならない。逆に剃らないとすると、$B$ は「自分で剃らない人」であるから剃らなければならない。どちらも矛盾するので、そのような床屋は存在しない。これはラッセルの集合 $R$ に対する $R \in R \iff R \notin R$ と同じ構造である)
  - Proposition 1.5-1 (すべての集合を元とする集合の非存在：任意の集合 $A$ に対して、$R_A = \{x \in A \mid x \notin x\}$ とおくと、$R_A \notin A$ である。特に、すべての集合を元とする集合 $V$ は存在しない)
  - Proof ($R_A \in A$ と仮定する。$R_A \in R_A$ ならば、$R_A$ の定義より $R_A \notin R_A$ であり矛盾する。$R_A \notin R_A$ ならば、$R_A \in A$ であるから $R_A$ は $R_A$ の定義の条件をみたし、$R_A \in R_A$ となり矛盾する)
  - Example 1.5-2 (切り出した集合の確認：$A = \{\emptyset, \{\emptyset\}\}$ とする。$\emptyset \notin \emptyset$、$\{\emptyset\} \notin \{\emptyset\}$（$\{\emptyset\}$ の元は $\emptyset$ のみである）であるから、$R_A = A$ である。また $A$ の元は $\emptyset$ と $\{\emptyset\}$ であり $A$ 自身ではないから、$R_A = A \notin A$ であり、命題の結論と一致する)

- **3. 公理的集合論への動機**
  - Remark (パラドックスをいかに回避するか：ラッセルの集合 $R = \{ x \mid x \notin x \}$ に関する矛盾は、「何もない空間から、条件式だけをポンと投げて新しい袋（集合）を無から生成した」ことが直接の原因でした。これを防ぐための現代数学の処方箋は次のようなものです)

### §1.6 公理的集合論の概観（ZF公理系）
**内容:** 外延の公理や分出公理など主要公理の概観

- **1. ZF公理系の主要な公理**
  - Axiom 1.6-1 (外延の公理：Axiom of Extensionality：「2つの集合が全く同じ要素（元）を持っているならば、それらは同一の集合である。」 $\forall A \forall B \bigl( \forall x (x \in A \iff x \in B) \qquad \implies A = B \bigr)$)
  - Axiom 1.6-2 (空集合の公理：Axiom of Empty Set：「元を持たない集合が存在する。」)
  - Axiom 1.6-3 (対の公理：Axiom of Pairing：「任意の2つの元 $a, b$ に対して、その両方のみを要素とする新しい集合 $\{a, b\}$ が存在する。」)
  - Example 1.6-1 (小さな集合の構成：空集合の公理により $\emptyset$ が存在する。対の公理を $a = b = \emptyset$ に適用すると $\{\emptyset\}$ が、$a = \emptyset$、$b = \{\emptyset\}$ に適用すると $\{\emptyset, \{\emptyset\}\}$ が存在する。外延の公理により、元の等しい集合は同一であるから、これらは一意に定まる)
  - Axiom 1.6-4 (和集合の公理：Axiom of Union：「任意の集合の族 $\mathcal{F}$ に対して、$\mathcal{F}$ のいずれかの元に属するもの全体を集めた集合が存在する。」この集合を $\bigcup_{X \in \mathcal{F}} X$ と書き、$\mathcal{F}$ の和集合という)
  - Example 1.6-2 (和集合の公理の適用：$\mathcal{F} = \{\{1, 2\}, \{2, 3\}\}$ に和集合の公理を適用すると、$\displaystyle \bigcup_{X \in \mathcal{F}} X = \{1, 2, 3\}$ が存在する)
  - Axiom 1.6-5 (べき集合の公理：Axiom of Power Set：「どのような集合 $A$ に対しても、そのすべての部分集合を集めた集合 $\mathcal{P}(A)$ が存在する。」)

- **2. パラドックスを防ぐ「分出公理」と「正則性公理」**
  - Axiom 1.6-6 (分出公理：Axiom of Separation / Specification：「任意の集合 $A$ と、任意の条件（論理式） $P(x)$ が与えられたとき、$A$ の元であって、かつ $P(x)$ を満たすもの全体の集合が存在する。」 $\{ x \in A \mid P(x) \}$)
  - Example 1.6-3 (分出公理の適用：$A = \mathbb{N}$ に対して、条件 $P(x)$ を「$x$ は偶数」とすると、分出公理により $\{x \in \mathbb{N} \mid x \text{ は偶数}\}$ は集合である。一方、ラッセルの集合 $\{x \mid x \notin x\}$ は、切り出す元となる集合 $A$ を指定していないので、分出公理では集合として存在が保証されない)
  - Axiom 1.6-7 (正則性公理：Axiom of Regularity / Foundation：「すべての空でない集合 $A$ は、自分自身と互いに素な要素を少なくとも1つ持つ。」)
  - Proposition 1.6-1 (自分自身を元とする集合の非存在：正則性公理のもとで、任意の集合 $x$ に対して $x \notin x$ である)
  - Proof (集合 $\{x\}$ は空でないから、正則性公理により、$\{x\}$ の元で $\{x\}$ と互いに素なものが存在する。$\{x\}$ の元は $x$ のみであるから、$x \cap \{x\} = \emptyset$ である。もし $x \in x$ ならば、$x \in x \cap \{x\}$ となり矛盾する)
  - Example 1.6-4 (正則性公理の帰結：$x \notin x$ が常に成り立つので、ラッセルの集合 $R = \{x \mid x \notin x\}$ は、すべての集合を元とする集まりになる。このような集まりは集合ではない（Proposition 1.5-1）ため、正則性公理が成り立つ世界でもラッセルのパラドックスを避けるには分出公理による制限が必要である)

- **3. 無限を扱う公理（無限公理と置換公理）**
  - Axiom 1.6-8 (無限公理：Axiom of Infinity：「空集合を要素として含み、さらに $x$ が要素なら必ず $x \cup \{x\}$ も要素であるような、無限に続く集合が存在する。」)
  - Example 1.6-5 (無限公理の帰結：無限公理が保証する集合 $I$ は、$\emptyset \in I$、 $\{\emptyset\} = \emptyset \cup \{\emptyset\} \in I$ $\{\emptyset, \{\emptyset\}\} = \{\emptyset\} \cup \{\{\emptyset\}\} \in I$ と続き、$0 = \emptyset$、$1 = \{\emptyset\}$、$2 = \{\emptyset, \{\emptyset\}\}$ のような列を元として含む。これが§4.5 で扱う自然数の集合論的な構成の出発点となる)
  - Axiom 1.6-9 (置換公理：Axiom of Replacement：「集合を関数（一意な対応）で写した先の『元であること』の集まりも、また集合となる。」)

- **4. ZFC 公理系**
  - Remark (ZFC：ZF + 選択公理 (Axiom of Choice：上記のツェルメロ＝フレンケル公理系 (ZF) に、現代数学で極めて強力な役割を果たすもう一つの独立した公理である「選択公理（Axiom of Choice、略して C）」を付け加えたものを、総称して ZFC 公理系と呼びます)

---

## Chapter 2: 写像
**テーマ:** 写像、定義域、値域（終域）、全射、単射、全単射

### §2.1 写像の定義と基本性質
**内容:** 定義域・値域（終域）・像・逆像の定義、恒等写像と包含写像

- **1. 写像の定義**
  - Definition 2.1-1 (写像・定義域・値域・グラフ：$A$ と $B$ を集合とする。$A$ の各元 $a$ に対して $B$ の元をちょうど1つ対応させる規則 $f$ を、$A$ から $B$ への写像（Map）といい、 $f \colon A \to B$ と表す。このとき： $A$ を $f$ の定義域（Domain）という。； $B$ を $f$ の値域（Codomain）（または終域）という。；元 $a \in A$ に対応する $B$ の元を $f(a)$ と書き、$a$ の像（Image）という。；直積集合 $A \times B$ の部分集合 $\Gamma_f = \{(a, f(a)) \mid a \in A\} \subset A \times B$ を $f$ のグラフ（Graph）という。；写像の定義を集合論的に言い直すと、$A \times B$ の部分集合 $\Gamma \subset A \times B$ が写像のグラフであるとは、以下の条件が成立することである。 $\forall a \in A,\ \exists! b \in B,\ (a, b) \in \Gamma$ （「$\exists!$ 」は「ちょうど1つ存在する」を意味する。）)
  - Example 2.1-1 (写像の具体例とグラフ：写像 $f \colon \mathbb{R} \to \mathbb{R}$、$f(x) = x^2$ を考える。定義域は $\mathbb{R}$（実数全体）、値域（終域）も $\mathbb{R}$ である。；各実数 $x$ に対して、$f(x) = x^2$ はただ1つの実数を返すため、写像の条件を満たす。；グラフは $\Gamma_f = \{(x, x^2) \mid x \in \mathbb{R}\} \subset \mathbb{R} \times \mathbb{R}$ であり、これはいわゆる放物線の座標集合に他ならない。；一方、$\mathbb{R}$ から $\mathbb{R}$ への「対応 $g(x) = \pm\sqrt{x}$」は写像ではない。例えば $x = 4$ に対して $g(4)$ の候補が $+2$ と $-2$ の2つあり、出力が一意に定まらないからである。また、$x = -1$ に対しては $\mathbb{R}$ の中に対応する元がなく、定義域の全元に値が定まらない点でも写像の要件を満たさない)
  - Remark (「値域（終域）」と「像」の違いに注意：写像 $f \colon A \to B$ において：値域（終域） $B$：写像を定める際に「出力先として用意した集合」全体。$f$ の定義の一部であり、$f$ の「宣言」に含まれる情報です)

- **2. 像と逆像**
  - Definition 2.1-2 (点の像・集合の像・逆像：写像 $f \colon A \to B$、部分集合 $S \subset A$、$T \subset B$ に対して次を定義する。点の像（Image of a Point）: 元 $a \in A$ に対して $f$ が対応させる $B$ の元 $f(a)$ を、$a$ の像という（Definition 2.1-1 で既に導入済み）。；集合の像（Image of a Set）: $S$ の各元の像を全て集めた集合 $f(S) = \{f(a) \mid a \in S\} \subset B$ を $S$ の $f$ による像という。特に $f(A)$ を $f$ の像（Image）または値域と呼ぶことがある。；逆像（Preimage / Inverse Image）: $T$ の元に写される $A$ の元を全て集めた集合 $f^{-1}(T) = \{a \in A \mid f(a) \in T\} \subset A$ を $T$ の $f$ による逆像（原像）という)
  - Example 2.1-2 (像と逆像の計算：$f \colon \mathbb{R} \to \mathbb{R}$、$f(x) = x^2$ に対して、各集合の像と逆像を求める。 1. 集合の像の例: $S = [-2, 3]$ とすると、 $f(S) = \{x^2 \mid x \in [-2, 3]\} = [0, 9]$ （$x \in [-2, 3]$ のとき $x^2$ の最小値は $0$、最大値は $9$）； $S = \{-1, 0, 2\}$ とすると、 $f(S) = \{(-1)^2, 0^2, 2^2\} = \{0, 1, 4\}$ ； 2. 逆像の例: $T = \{4\}$ とすると、 $f^{-1}(\{4\}) = \{x \in \mathbb{R} \mid x^2 = 4\} = \{-2, 2\}$ （ $x = 4$ でなく $x = -2, 2$ の2点が「$4$ に写される元」であることに注意。逆像は1点から複数点になりうる。）； $T = [-1, 0)$ とすると、 $f^{-1}([-1, 0)) = \{x \in \mathbb{R} \mid x^2 \in [-1, 0)\} = \{0\}$ （$x^2 \geq 0$ であるため、$x^2 \in [-1, 0)$ を満たすのは $x^2 = 0$、すなわち $x = 0$ のみ）； $T = (-\infty, -1)$ とすると、 $f^{-1}((-\infty, -1)) = \emptyset$ （$x^2 \geq 0$ であるため、$x^2 < -1$ となる実数は存在しない）)

- **3. 特別な写像**
  - Definition 2.1-3 (恒等写像・包含写像・定値写像：集合 $A$ に対して、次の写像を定義する。恒等写像（Identity Map）: 各元をそれ自身に写す写像 $\mathrm{id}_A \colon A \to A,\quad \mathrm{id}_A(a) = a$ を $A$ 上の恒等写像という。$1_A$ とも表す。；包含写像（Inclusion Map）: $A \subset B$ のとき、各元 $a \in A$ をそのまま $B$ の元とみなす写像 $\iota \colon A \hookrightarrow B,\quad \iota(a) = a$ を $A$ から $B$ への包含写像（自然な包含）という。形式的には恒等写像と同じ対応則だが、定義域と値域が異なる（$A \subsetneq B$ であれば別の写像）。；定値写像（Constant Map）: あらかじめ固定した元 $b_0 \in B$ に対して、$A$ のすべての元を $b_0$ に写す写像 $c_{b_0} \colon A \to B,\quad c_{b_0}(a) = b_0$ を $b_0$ への定値写像（定数写像）という)
  - Example 2.1-3 (恒等写像・包含写像・定値写像の例：$A = \{1, 2, 3\}$、$B = \{1, 2, 3, 4, 5\}$ とする（$A \subset B$）。恒等写像 $\mathrm{id}_A \colon A \to A$： $\mathrm{id}_A(1) = 1$、$\mathrm{id}_A(2) = 2$、$\mathrm{id}_A(3) = 3$。定義域も値域も $A = \{1, 2, 3\}$。；包含写像 $\iota \colon A \hookrightarrow B$： $\iota(1) = 1$、$\iota(2) = 2$、$\iota(3) = 3$。対応則は恒等写像と全く同じだが、値域が $B = \{1,2,3,4,5\}$ に拡大されているため、$\mathrm{id}_A$ とは別の写像である（Definition 2.1-4 参照）。；定値写像 $c_4 \colon A \to B$ （$b_0 = 4$ の場合）： $c_4(1) = 4$、$c_4(2) = 4$、$c_4(3) = 4$。どんな入力も $4$ に写される。像は $c_4(A) = \{4\}$ という1点集合)

- **4. 写像の相等**
  - Definition 2.1-4 (写像の相等：2つの写像 $f \colon A \to B$ と $g \colon C \to D$ が等しい（$f = g$）とは、以下の3条件がすべて成立することをいう。定義域が等しい：$A = C$；値域（終域）が等しい：$B = D$；対応則が等しい：$\forall a \in A,\ f(a) = g(a)$；同値な言い方をすれば、$f = g \iff \Gamma_f = \Gamma_g$（グラフが等しい）ことである)
  - Example 2.1-4 (写像の相等と非相等の例：次の3つの写像を比較する。 $f \colon \mathbb{R} \to \mathbb{R},\quad f(x) = x^2$ ； $g \colon \mathbb{R} \to [0, +\infty),\quad g(x) = x^2$ ； $h \colon [0, +\infty) \to \mathbb{R},\quad h(x) = x^2$ ；これら3つは対応則 $x \mapsto x^2$ こそ共通しているが： $f$ と $g$：定義域は等しく $\mathbb{R}$ だが、値域が異なる（$\mathbb{R} \neq [0,+\infty)$）ため $f \neq g$。；$f$ と $h$：値域は等しく $\mathbb{R}$ だが、定義域が異なる（$\mathbb{R} \neq [0,+\infty)$）ため $f \neq h$。；$g$ と $h$：定義域も値域も異なるため $g \neq h$。；この区別は§2.2 以降で全射・単射の性質を議論する際に本質的な役割を果たす。$f$ は全射でないが $g$ は全射である、というように、同じ対応則に対して値域の選び方一つで性質が変わるからである)
  - Definition 2.1-5 (写像の制限：写像 $f \colon A \to B$ と部分集合 $S \subset A$ に対して、 $f|_S \colon S \to B, \qquad f|_S(s) = f(s)$ で定まる写像 $f|_S$ を、$f$ の $S$ への制限（Restriction）という。$f|_S$ は「$f$ の $S$ への制限」と読み、$f|S$ や $f\restriction_S$ とも書く。包含写像 $\iota \colon S \to A$（Definition 2.1-3）を用いれば、すべての $s \in S$ に対して $f|_S(s) = f(\iota(s))$ と書ける（§2.3 の合成写像の記号では $f|_S = f \circ \iota$）。逆に、$g = f|_S$ となるとき、$f$ を $g$ の $A$ への拡張（Extension）という)
  - Example 2.1-5 (制限の例：$f \colon \mathbb{R} \to \mathbb{R},\ f(x) = x^2$ とする。$S = [0, +\infty)$ とすると、$f|_S$ は Example 2.1-4 の $h$ と定義域・値域・対応則がすべて一致するので、$f|_S = h$ である。また $S' = \{-1, 1\}$ とすると、 $f|_{S'}(-1) = f|_{S'}(1) = 1$ であり、$f|_{S'}$ は定値写像（Definition 2.1-3）になる。$f$ 自身は定値写像ではないので、制限によって写像の性質が変わることがわかる)
  - Remark (写像・関数・変換・作用素という用語について：「写像（Map）」「関数（Function）」「変換（Transformation）」「作用素（Operator）」はいずれも定義上ほぼ同じ概念ですが、分野や文脈によって使い分けられることが多いです)

### §2.2 全射・単射・全単射の定義と判定
**内容:** 各性質の厳密な定義と具体例

- **1. 全射・単射・全単射の定義**
  - Definition 2.2-1 (全射・単射・全単射：写像 $f \colon A \to B$ に対して、以下の性質を定義する。全射（Surjection / Onto）: 終域 $B$ のどの元に対しても、それに写される $A$ の元が少なくとも1つ存在すること。 $\forall b \in B,\ \exists a \in A,\ f(a) = b$ これは、像が終域に一致すること（$f(A) = B$）と同値である。；単射（Injection / One-to-one）: 異なる元は異なる先に写されること。 $\forall a_1, a_2 \in A,\ a_1 \neq a_2 \implies f(a_1) \neq f(a_2)$ 対偶をとれば、「送り先が同じなら、元の元も同じであること（$f(a_1) = f(a_2) \implies a_1 = a_2$）」と言い換えられる。証明ではこちらがよく使われる。；全単射（Bijection / One-to-one correspondence）: $f$ が全射かつ単射であること。 $\forall b \in B,\ \exists! a \in A,\ f(a) = b$ すなわち、終域のどの元に対しても、対応する定義域の元がちょうど1つ存在することを意味する)

- **2. 具体例と反例**
  - Example 2.2-1 (全射・単射の4パターン：実関数を例に、4つの組み合わせを具体的に見てみましょう。全射かつ単射（全単射）: $f \colon \mathbb{R} \to \mathbb{R},\ f(x) = 2x + 1$ 任意の $y \in \mathbb{R}$ に対して $x = (y-1)/2$ とすれば $f(x) = y$ となる（全射）。また $2a+1 = 2b+1 \implies a = b$ である（単射）。；全射だが単射でない: $f \colon \mathbb{R} \to [0, +\infty),\ f(x) = x^2$ 任意の $y \geq 0$ は $\sqrt{y}$ の像として現れるため全射。しかし、$f(1) = f(-1) = 1$ となり、異なる元が同じ値に写るため単射ではない。；単射だが全射でない: $f \colon \mathbb{R} \to \mathbb{R},\ f(x) = e^x$ $e^a = e^b \implies a = b$ より単射。しかし、像は $f(\mathbb{R}) = (0, +\infty)$ であり、負の数や $0$ に対応する $x$ が存在しないため、終域 $\mathbb{R}$ に対して全射ではない。；全射でも単射でもない: $f \colon \mathbb{R} \to \mathbb{R},\ f(x) = x^2$ 終域に負の数が含まれるため全射でなく（2番目の例との違いに注意）、$f(1) = f(-1)$ より単射でもない)

- **3. 有限集合上の写像**
  - Proposition 2.2-1 (有限集合上の写像の単射性と全射性：$A, B$ を元の個数が等しい有限集合とし、$f \colon A \to B$ を写像とする。このとき、$f$ が単射であること、$f$ が全射であること、$f$ が全単射であることは、互いに同値である)
  - Proof ($A, B$ の元の個数を $n$ とする。単射ならば全射：$f$ が単射ならば $f(A)$ の元の個数は $n$ である。$f(A) \subset B$ であり $B$ の元の個数も $n$ であるから、$f(A) = B$ である)
  - Example 2.2-2 (有限と無限の違い：$A = B = \{1, 2, 3\}$ とすると、$f(1) = 2$、$f(2) = 3$、$f(3) = 1$ で定める写像 $f \colon A \to B$ は単射であり、命題により全射でもある。実際、$f(A) = \{2, 3, 1\} = B$ である。一方、無限集合では成り立たない。$g \colon \mathbb{N} \to \mathbb{N}$、$g(n) = n + 1$ は単射であるが、$1$ に写される元がないので全射でない)

- **4. 判定の注意**
  - Remark (定義域・値域の設定による性質の変化：「写像 $x \mapsto x^2$ は単射か？」という問いは、厳密には不適切です。なぜなら、単射性や全射性は写像の定義域と終域を含めて初めて決定される性質だからです。全射性：終域を狭めれば全射になる（像 $f(A)$ と一致するように設定すれば常に全射）)

### §2.3 合成写像と逆写像
**内容:** 写像の合成と結合律、全単射における逆写像の存在

- **1. 合成写像**
  - Definition 2.3-1 (合成写像：2つの写像 $f \colon A \to B$ と $g \colon B \to C$ が与えられたとき、$A$ の各元 $a$ に対して $C$ の元 $g(f(a))$ を対応させる写像を、$f$ と $g$ の合成写像（Composite Map）といい、 $g \circ f \colon A \to C$ と表す。すなわち、すべての $a \in A$ に対して $(g \circ f)(a) = g(f(a))$ である)
  - Example 2.3-1 (合成の順序で結果が変わる例：$f, g \colon \mathbb{R} \to \mathbb{R}$ を $f(x) = x + 1$、$g(x) = x^2$ とする。このとき、すべての実数 $x$ に対して $(g \circ f)(x) = g(x + 1) = (x + 1)^2, (f \circ g)(x) = f(x^2) = x^2 + 1$ である。$x = 1$ を代入すると $(g \circ f)(1) = 4$、$(f \circ g)(1) = 2$ となるので、$g \circ f \neq f \circ g$ である。合成写像は、合成する順序によって一般に異なる)
  - Proposition 2.3-1 (合成写像の結合律：3つの写像 $f \colon A \to B, g \colon B \to C, h \colon C \to D$ があるとき、次が成り立つ。 $(h \circ g) \circ f = h \circ (g \circ f)$)
  - Proof (2つの写像が等しいことを示すには、定義域・値域が一致し、かつ任意の元に対する出力が等しいことを確認すればよい（§2.1 Definition 2.1-4）)
  - Example 2.3-2 (合成写像の計算：$f, g, h \colon \mathbb{R} \to \mathbb{R}$ を $f(x) = x + 1$、$g(x) = 2x$、$h(x) = x^2$ とする。 $((h \circ g) \circ f)(1) = (h \circ g)(2) = h(4) = 16$ であり、$(h \circ (g \circ f))(1) = h(g(2)) = h(4) = 16$ で一致する。一方、合成は一般に可換でない。$(g \circ f)(x) = 2x + 2$ であるが、$(f \circ g)(x) = 2x + 1$ であるから $g \circ f \ne f \circ g$ である)

- **2. 全射・単射の合成**
  - Proposition 2.3-2 (全射同士・単射同士の合成：写像 $f \colon A \to B$ と $g \colon B \to C$ について次が成り立つ。 $f$ と $g$ がともに単射ならば、$g \circ f$ も単射。；$f$ と $g$ がともに全射ならば、$g \circ f$ も全射)
  - Proof (単射性の証明： $(g \circ f)(a_1) = (g \circ f)(a_2)$ と仮定する。合成の定義より $g(f(a_1)) = g(f(a_2))$ である。$g$ が単射であることから、$f(a_1) = f(a_2)$ が導かれる。さらに $f$ も単射であるから、$a_1 = a_2$ となる)
  - Example 2.3-3 (逆向きが成り立たない例：$A = \{1\}$、$B = \{1, 2\}$、$C = \{1\}$ とし、$f \colon A \to B$ を $f(1) = 1$、$g \colon B \to C$ を $g(1) = g(2) = 1$ で定める。$g \circ f$ は $A$ から $C$ への写像として単射（かつ全射）であるが、$g(1) = g(2)$ であるから $g$ は単射ではない。また $f$ は全射ではない。したがって、$g \circ f$ が単射（全射）であっても、$g$ が単射（$f$ が全射）とは限らない)

- **3. 逆写像**
  - Definition 2.3-2 (逆写像：写像 $f \colon A \to B$ に対して、もし $g \circ f = \mathrm{id}_A \quad \text{かつ} \quad f \circ g = \mathrm{id}_B$ を満たす写像 $g \colon B \to A$ が存在するならば、$g$ を $f$ の逆写像（Inverse Map）といい、$f^{-1}$ で表す。（注：もし逆写像が存在するならば、それはただ一つに定まることが証明できる。）)
  - Example 2.3-4 (逆写像の計算：$f \colon \mathbb{R} \to \mathbb{R}$、$f(x) = 2x + 1$ に対して $g(y) = (y - 1)/2$ とおくと、$(g \circ f)(x) = (2x + 1 - 1)/2 = x$、$(f \circ g)(y) = 2 \cdot (y - 1)/2 + 1 = y$ である。したがって $f^{-1}(y) = (y - 1)/2$ である)
  - Proposition 2.3-3 (逆写像の一意性：写像 $f \colon A \to B$ が逆写像をもつならば、それはただ1つである)
  - Proof ($g_1, g_2 \colon B \to A$ がともに $f$ の逆写像であるとする。このとき、任意の $b \in B$ に対して、 $g_1(b) = g_1(f(g_2(b))) = (g_1 \circ f)(g_2(b)) = g_2(b)$ である)
  - Theorem 2.3-1 (逆写像の存在条件：写像 $f \colon A \to B$ が逆写像を持つための必要十分条件は、$f$ が全単射であることである)
  - Proof (「逆写像を持つ $\iff$ 全単射」を示す。（$\Rightarrow$）の証明：逆写像 $g$ が存在すると仮定する。・単射性：$f(a_1) = f(a_2)$ ならば $g(f(a_1)) = g(f(a_2))$。左辺は $a_1$、右辺は $a_2$ なので $a_1 = a_2$。よって単射)
  - Example 2.3-5 (逆写像をもたない写像と制限：$f \colon \mathbb{R} \to \mathbb{R}$、$f(x) = x^2$ は、$f(1) = f(-1)$ より単射でなく、また負の数が像に含まれず全射でもないから、逆写像をもたない。定義域と終域を $[0, \infty)$ に制限した $\tilde f \colon [0, \infty) \to [0, \infty)$、$\tilde f(x) = x^2$ は全単射であり、逆写像は $\tilde f^{-1}(y) = \sqrt{y}$ である)
  - Remark (逆写像と関数の記号：解析学で、$\sin$ に対して $\sin^{-1}$ (arcsin) や、$\log$ に対して $\exp$ を考えるのは、まさにこの逆写像の概念です)

### §2.4 像と逆像の性質
**内容:** 集合演算との関係とそれらの証明

- **1. 像の性質**
  - Proposition 2.4-1 (像と集合演算：写像 $f \colon X \to Y$ と、$X$ の部分集合 $A, B$ に対して以下が成り立つ。 $f(A \cup B) = f(A) \cup f(B)$ （和集合は保存される）；$f(A \cap B) \subset f(A) \cap f(B)$ （共通部分については包含関係のみが成り立つ）)
  - Proof (和集合の等号の証明： $y \in f(A \cup B)$ とすると、ある $x \in A \cup B$ が存在して $f(x) = y$。 $x \in A$ または $x \in B$ なので、$f(x) \in f(A)$ または $f(x) \in f(B)$ となる。すなわち $y \in f(A) \cup f(B)$)
  - Example 2.4-1 (共通部分の像で等号が成り立たない例：写像として定値写像 $f(x) = c$ を考え、$A$ と $B$ を互いに素な（重なりがない）集合とする。 $A \cap B = \emptyset$ なので、その像は $f(A \cap B) = \emptyset$。；一方、$f(A) = \{c\}$ かつ $f(B) = \{c\}$ なので、それらの共通部分は $f(A) \cap f(B) = \{c\}$。；明らかに $\emptyset \neq \{c\}$ であり、左辺の方が小さくなる。このズレは、「定義域では別々の場所にいた元たちが、写像によって定義域外の一点に合流してしまった」ことで生じる)

- **2. 逆像の性質**
  - Proposition 2.4-2 (逆像と集合演算：写像 $f \colon X \to Y$ と、$Y$ の部分集合 $A, B$ に対して以下が成り立つ。 $f^{-1}(A \cup B) = f^{-1}(A) \cup f^{-1}(B)$；$f^{-1}(A \cap B) = f^{-1}(A) \cap f^{-1}(B)$；$f^{-1}(A^c) = (f^{-1}(A))^c$ （補集合とも可換）)
  - Proof (逆像の定義 $x \in f^{-1}(S) \iff f(x) \in S$ を用いて、論理学の法則に帰着させることで証明できる)
  - Example 2.4-2 (逆像と集合演算の確認：$f \colon \mathbb{R} \to \mathbb{R}$、$f(x) = x^2$ とし、$A = [0, 2]$、$B = [1, 4]$ とする。$f^{-1}(A) = [-\sqrt{2}, \sqrt{2}]$、$f^{-1}(B) = [-2, -1] \cup [1, 2]$ であるから、 $f^{-1}(A) \cap f^{-1}(B) = [-\sqrt{2}, -1] \cup [1, \sqrt{2}]$ である。一方 $A \cap B = [1, 2]$ であるから $f^{-1}(A \cap B) = [-\sqrt{2}, -1] \cup [1, \sqrt{2}]$ であり、一致する。また $A^c = (-\infty, 0) \cup (2, \infty)$ であり、 $f^{-1}(A^c) = (-\infty, -\sqrt{2}) \cup (\sqrt{2}, \infty)$ は $(f^{-1}(A))^c$ と一致する)

- **3. 像と逆像の包含関係**
  - Proposition 2.4-3 (像と逆像の包含関係：写像 $f \colon X \to Y$ について次が成り立つ。 $A \subset X$ に対して、$A \subset f^{-1}(f(A))$。さらに $f$ が単射なら等号が成立。；$B \subset Y$ に対して、$f(f^{-1}(B)) \subset B$。さらに $f$ が全射なら等号が成立)
  - Proof ($x \in A$ とすると、像の定義より $f(x) \in f(A)$。逆像の定義に戻れば、これは $x \in f^{-1}(f(A))$ である。単射の場合：$x' \in f^{-1}(f(A))$ とすると、$f(x') \in f(A)$。すなわち、ある $a \in A$ が存在して $f(x') = f(a)$)
  - Example 2.4-3 (等号が成り立たない例：$f \colon \mathbb{R} \to \mathbb{R}$、$f(x) = x^2$ とする。$A = [0, 1]$ とすると、$f(A) = [0, 1]$ であり $f^{-1}(f(A)) = [-1, 1]$ である。したがって $A \subsetneq f^{-1}(f(A))$ であり、$f$ が単射でないために等号が成り立たない。また $B = [-1, 4]$ とすると、$f^{-1}(B) = [-2, 2]$ であり $f(f^{-1}(B)) = [0, 4]$ である。したがって $f(f^{-1}(B)) \subsetneq B$ であり、$f$ が全射でないために等号が成り立たない)
  - Remark (逆像が愛される理由：トポロジー（位相幾何学）など、現代数学の多くの分野では、写像の連続性などを定義する際に「像」ではなく「逆像」を主役に据えます。今見てきたように、逆像は定義域と値域の集合演算構造をそのまま（完璧に！）引き継ぐことができるからです)

---

## Chapter 3: 関係
**テーマ:** 同値関係、同値類、商集合

### §3.1 2項関係の定義と分類
**内容:** 反射律・対称律・推移律・反対称律の定義

- **1. 2項関係の定義**
  - Definition 3.1-1 (2項関係：2つの集合 $A, B$ に対して、直積集合 $A \times B$ の任意の部分集合 $R \subset A \times B$ を、$A$ から $B$ への2項関係（Binary Relation）という。順序対 $(a, b) \in R$ であるとき、「$a$ は $b$ と関係 $R$ にある」といい、しばしば $a \sim_R b \quad \text{または} \quad a R b$ と表記する。特に $A = B$ のとき、$R \subset A \times A$ を単に「$A$ 上の（2項）関係」と呼ぶ)
  - Example 3.1-1 (有限集合上の関係：$A = \{1, 2, 3\}$、$B = \{a, b\}$ とし、$R = \{(1, a), (1, b), (2, a)\} \subset A \times B$ とする。$R$ は $A$ から $B$ への2項関係であり、$1 R a$、$1 R b$、$2 R a$ が成り立つ。 $1$ は $a$ と $b$ の2つと関係をもち、$3$ はどの元とも関係をもたない。したがって $R$ は写像のグラフではない)

- **2. 関係の四公理**
  - Definition 3.1-2 (関係の性質：集合 $A$ 上の関係 $R$ について、以下の性質を定義する。反射律（Reflexivity）: すべての $a \in A$ に対して、$a R a$ が成り立つ。；対称律（Symmetry）: 任意の $a, b \in A$ に対して、$a R b \implies b R a$ が成り立つ。；推移律（Transitivity）: 任意の $a, b, c \in A$ に対して、$a R b$ かつ $b R c \implies a R c$ が成り立つ。；反対称律（Antisymmetry）: 任意の $a, b \in A$ に対して、$a R b$ かつ $b R a \implies a = b$ が成り立つ)
  - Example 3.1-2 (推移律を満たさない関係：$\mathbb{Z}$ 上の関係 $R$ を、$a R b \iff |a - b| \le 1$ で定める。$|a - a| = 0 \le 1$ より反射律が成り立ち、$|a - b| = |b - a|$ より対称律が成り立つ。しかし、$0 R 1$ かつ $1 R 2$ であるが $|0 - 2| = 2 > 1$ より $0 R 2$ は成り立たない。したがって推移律は成り立たない)
  - Example 3.1-3 (関係の分類：整数の大小関係 $\leq$： $a \leq a$（反射）、$a \leq b$ かつ $b \leq c \implies a \leq c$（推移）、$a \leq b$ かつ $b \leq a \implies a = b$（反対称）を満たす。ただし対称律は満たさない。；整除関係 $a \mid b$（$b$ が $a$ で割り切れる。割り切れないことは $a \nmid b$ と書く）：自然数の範囲では、反射律・推移律・反対称律を満たす。；整数の合同 $a \equiv b \pmod{n}$：正の整数 $n$ を1つ固定し、$a - b$ が $n$ で割り切れるとき $a \equiv b \pmod{n}$ と書き、「$a$ と $b$ は $n$ を法として合同」と読む。たとえば $7 - 1 = 6$ は $3$ で割り切れるので $7 \equiv 1 \pmod{3}$ である。この関係は反射律・対称律・推移律を満たす。これは§3.2 で扱う「同値関係」の典型例である)
  - Example 3.1-4 (空虚に成り立つ性質：$A = \{1, 2, 3\}$ 上の関係 $R = \{(1, 1)\}$ は、$1 R 1$ であるから反対称律をみたす（$a R b$ かつ $b R a$ となる組は $a = b = 1$ のみ）。一方、$2 R 2$ が成り立たないので反射律はみたさない。また、空関係 $R = \emptyset$ は、仮定を満たす組が存在しないため、対称律・反対称律・推移律をすべて空虚にみたす)
  - Remark (写像への繋がり：関係としての写像：これまでの議論から分かるように、写像は「かなり特殊な関係」であると言えます)

### §3.2 同値関係の定義と例
**内容:** 反射律・対称律・推移律を満たす関係と、整数の合同などの具体例

- **1. 同値関係の定義**
  - Definition 3.2-1 (同値関係：集合 $A$ 上の関係 $\sim$ が以下の3条件を満たすとき、これを $A$ 上の同値関係という。反射律：すべての $a \in A$ に対して、$a \sim a$。；対称律： $a \sim b \implies b \sim a$。；推移律： $a \sim b$ かつ $b \sim c \implies a \sim c$)
  - Example 3.2-1 (等号と整数差による同値関係：任意の集合 $A$ 上で、等号 $a \sim b \iff a = b$ は同値関係である。また $\mathbb{R}$ 上の関係を $x \sim y \iff x - y \in \mathbb{Z}$ で定めると、$x - x = 0 \in \mathbb{Z}$（反射）、$x - y \in \mathbb{Z}$ ならば $y - x = -(x - y) \in \mathbb{Z}$（対称）、$x - y, y - z \in \mathbb{Z}$ ならば $x - z = (x - y) + (y - z) \in \mathbb{Z}$（推移）であるから、同値関係である)
  - Example 3.2-2 (同値関係でない例：$\mathbb{Z}$ 上の関係 $a R b \iff |a - b| \le 1$ は、Example 3.1-2 で見たように推移律をみたさないので、同値関係ではない。また $\le$ は対称律をみたさないので、同値関係ではない)

- **2. 同値関係の具体例**
  - Example 3.2-3 (整数の合同関係：固定された自然数 $n \in \mathbb{N}$ に対して、2つの整数 $a, b \in \mathbb{Z}$ が「$a - b$ が $n$ で割り切れる」とき（すなわち $n \mid (a-b)$ ）、これを法 $n$ について合同といい $a \equiv b \pmod{n}$ と表す。これが同値関係であることを確認しましょう：反射： $a - a = 0$ は $n$ で割り切れるので $a \equiv a$。；対称： $a - b$ が $n$ の倍数なら、$b - a = -(a - b)$ も当然 $n$ の倍数。；推移： $a - b = kn$ かつ $b - c = ln$ ならば、$a - c = (a - b) + (b - c) = (k+l)n$ となり $n$ の倍数。；この関係は、「時計の計算（13時は1時と同じ）」のように、特定の周期で同じとみなす考え方を正当化する)
  - Example 3.2-4 (有理数の定義としての同値関係：「分数」を集合論的に定義する際にも同値関係が役立つ。集合 $X = \mathbb{Z} \times (\mathbb{Z} \setminus \{0\})$ の元（整数のペア）$(a, b)$ と $(c, d)$ の間の関係を $(a, b) \sim (c, d) \iff ad = bc$ と定義すると、これは同値関係になる。これは「$\frac{a}{b} = \frac{c}{d}$」という直感を、直積集合上の関係として厳密に表現したものである。これにより、$\frac{1}{2}$ と $\frac{2}{4}$ が「異なるペアでありながら、同じ数（有理数）を指している」ことを論理的に説明できる)
  - Proposition 3.2-1 (分数の関係は同値関係：$X = \mathbb{Z} \times (\mathbb{Z} \setminus \{0\})$ 上の関係 $(a, b) \sim (c, d) \iff ad = bc$ は同値関係である)
  - Proof (反射律：$ab = ba$ より $(a, b) \sim (a, b)$ である。対称律：$(a, b) \sim (c, d)$ とすると $ad = bc$ であり、$cb = da$ と書き直せるので $(c, d) \sim (a, b)$ である)
  - Example 3.2-5 (分数の同一視：$(1, 2) \sim (2, 4)$ である。実際 $1 \cdot 4 = 4 = 2 \cdot 2$ が成り立つ。したがって、異なるペア $(1, 2)$ と $(2, 4)$ は、同じ分数 $1/2$ を表す。一方、$(1, 2) \sim (2, 3)$ は成り立たない。$1 \cdot 3 = 3$ と $2 \cdot 2 = 4$ が等しくないからである)
  - Remark (同値関係の幾何学：空間を「貼る」：同値関係は幾何学においても非常に強力です。例えば、正方形の紙の「左の辺の点」と「右の辺の対応する点」を同値関係で結ぶことは、数学的には紙を丸めて「筒（円柱）」を作ることに相当します)

### §3.3 同値類と商集合
**内容:** 同値類の定義と商集合の構成、集合の分割との対応

- **1. 同値類の定義と基本性質**
  - Definition 3.3-1 (同値類：集合 $A$ 上の同値関係 $\sim$ と、元 $a \in A$ に対して、 $[a] = \{ x \in A \mid x \sim a \}$ を $a$ を代表元とする同値類（Equivalence Class）という。$C(a)$ や $\bar{a}$ とも書かれる)
  - Example 3.3-1 (合同関係の同値類：$\mathbb{Z}$ 上の法 $3$ の合同関係による同値類は、$[0] = \{\dots, -6, -3, 0, 3, 6, \dots\}$、$[1] = \{\dots, -5, -2, 1, 4, 7, \dots\}$、$[2] = \{\dots, -4, -1, 2, 5, 8, \dots\}$ である。$4 \equiv 1 \pmod{3}$ であるから $[4] = [1]$ であり、代表元はひと通りに定まらない)
  - Proposition 3.3-1 (同値類の基本性質：同値関係 $\sim$ において、以下の3条件は互いに同値である。 $a \sim b$；$[a] = [b]$；$[a] \cap [b] \neq \emptyset$)
  - Proof ((1) $\implies$ (2) を示す。$x \in [a]$ とすると $x \sim a$。仮定 $a \sim b$ と推移律より $x \sim b$ なので $x \in [b]$。逆も同様に示せる)
  - Example 3.3-2 (同値類の重なりの確認：法 $3$ の合同関係で、$[4] \cap [1] \ni 4$ より共通部分は空でないので $[4] = [1]$ である。一方 $[0] \cap [1] = \emptyset$ であり、$0 \not\equiv 1 \pmod{3}$ である。これは、同値類が「一致するか、互いに素か」のどちらかになることを示している)

- **2. 商集合と分割**
  - Definition 3.3-2 (商集合：同値類全体の集合 $A/{\sim} = \{ [a] \mid a \in A \}$ を、$A$ の $\sim$ による商集合（Quotient Set）という)
  - Example 3.3-3 (商集合の例：法 $3$ の合同関係による $\mathbb{Z}$ の商集合は $\mathbb{Z}/3\mathbb{Z} = \{[0], [1], [2]\}$ であり、3つの元をもつ。各整数はこの3つの同値類のちょうど1つに属する。 $\mathbb{R}$ 上の関係 $x \sim y \iff x - y \in \mathbb{Z}$ による商集合 $\mathbb{R}/\mathbb{Z}$ の各同値類は、$[x] = \{x + n \mid n \in \mathbb{Z}\}$ であり、$[0, 1)$ の点ちょうど1つを含む)
  - Theorem 3.3-1 (同値関係と分割の対応：集合 $A$ 上の同値関係を与えることと、$A$ の分割 $\mathcal{D}$（互いに素な部分集合の族で、その合併が $A$ となるもの）を与えることは、一対一に対応する)
  - Proof (（同値関係から分割）$\sim$ を $A$ 上の同値関係とする。Proposition 3.3-1 により、2つの同値類は一致するか互いに素である。また反射律により $a \in [a]$ であるから、同値類の合併は $A$ に等しい。したがって $A/{\sim}$ は $A$ の分割である)
  - Example 3.3-4 (分割と同値関係の対応：$A = \{1, 2, 3, 4\}$ の分割 $\mathcal{D} = \{\{1, 3\}, \{2\}, \{4\}\}$ に対応する同値関係は、 $\{(1, 1), (1, 3), (3, 1), (3, 3), (2, 2), (4, 4)\}$ である。同値類は $[1] = [3] = \{1, 3\}$、$[2] = \{2\}$、$[4] = \{4\}$ であり、商集合は $\mathcal{D}$ に一致する)
  - Remark (数体系の構成への応用：商集合は、新しい「数」を厳密に作り出す際に不可欠な道具です。整数の構成：自然数のペア $(a, b)$ に対して「$a+d = b+c$」という同値関係（直感的には $a-b$）を定義し、その商集合として整数 $\mathbb{Z}$ を定式化します)

### §3.4 商写像と普遍性
**内容:** 自然な射影と商集合が持つ普遍性の概念

- **1. 自然な射影と普遍性**
  - Definition 3.4-1 (自然な射影：集合 $A$ とその上の同値関係 $\sim$ に対して、写像 $\pi \colon A \to A/{\sim}, \quad \pi(a) = [a]$ を、$A$ から $A/{\sim}$ への自然な射影（商写像）という。※自然な射影 $\pi$ は、定義より明らかに全射である)
  - Example 3.4-1 (自然な射影の計算：法 $3$ の合同関係による $\pi \colon \mathbb{Z} \to \mathbb{Z}/3\mathbb{Z}$ は、$\pi(5) = [5] = [2]$、$\pi(-1) = [-1] = [2]$ である。$\pi(a) = \pi(b)$ は $[a] = [b]$、すなわち $a \sim b$ と同値であるから、$\pi(5) = \pi(-1)$ である)
  - Theorem 3.4-1 (商集合の普遍性：写像 $f \colon A \to B$ が同値関係 $\sim$ と両立する（$a \sim a' \implies f(a) = f(a')$）とき、次を満たす唯一の写像 $\bar{f} \colon A/{\sim} \to B$ が存在する： $f = \bar{f} \circ \pi$ （すなわち、任意の $a \in A$ に対して $\bar{f}([a]) = f(a)$ が成り立つ。）)
  - Proof (（存在）：$\bar{f}([a]) = f(a)$ と定義する。この定義が代表元 $a$ の選び方に寄らないこと（ウェル・ディファインド値）を確認する必要がある。$[a] = [a']$ とすると $a \sim a'$ なので、仮定より $f(a) = f(a')$。よって値は一意に定まる)
  - Example 3.4-2 (普遍性の適用と反例：$\mathbb{Z}$ 上の法 $4$ の合同関係を $\sim$ とし、$f \colon \mathbb{Z} \to \{0, 1\}$ を $f(a) =$ ($a$ を $2$ で割った余り) とする。$a \sim a'$ ならば $a - a'$ は $4$ の倍数、したがって $2$ の倍数であり、$f(a) = f(a')$ である。よって $f$ は $\sim$ と両立し、 $\bar{f} \colon \mathbb{Z}/4\mathbb{Z} \to \{0, 1\}$ $\bar{f}([a]) = f(a)$ が定まる（$\bar{f}([0]) = \bar{f}([2]) = 0$、$\bar{f}([1]) = \bar{f}([3]) = 1$）。一方、$g(a) =$ ($a$ を $3$ で割った余り) は $\sim$ と両立しない。$0 \sim 4$ であるが $g(0) = 0 \ne 1 = g(4)$ であり、$[0] = [4]$ に対する値が定まらないからである)

- **2. 写像の標準分解**
  - Theorem 3.4-2 (写像の標準分解：任意の写像 $f \colon A \to B$ に対して、$A$ 上の同値関係を $a \sim a' \iff f(a) = f(a')$ で定義する。このとき、$f$ は以下の3つの写像の合成としてただ一通りに分解できる。 $A \xrightarrow{\pi} A/{\sim} \xrightarrow{\bar{f}} f(A) \xrightarrow{\iota} B$ $\pi$：自然な射影（全射）；$\bar{f}$：誘導された写像（全単射）；$\iota$：包含写像（単射）)
  - Proof ($\pi$ は全射、$\iota$ は単射であることは定義より既知である。誘導された写像 $\bar{f} \colon [a] \mapsto f(a)$ が全単射であることを示す。・全射性：$b \in f(A)$ ならばある $a \in A$ で $b = f(a) = \bar{f}([a])$ となるため全射)
  - Example 3.4-3 (標準分解の計算：$f \colon \mathbb{R} \to \mathbb{R}$、$f(x) = x^2$ に対して、$x \sim x' \iff x^2 = x'^2 \iff x' = \pm x$ である。同値類は $[x] = \{x, -x\}$ であり、$f(\mathbb{R}) = [0, \infty)$ である。誘導される写像 $\bar{f} \colon \mathbb{R}/{\sim} \to [0, \infty)$、$\bar{f}([x]) = x^2$ は、$[x]$ が $|x|$ で定まることから全単射である。したがって $f$ は、射影 $\pi$、全単射 $\bar{f}$、包含写像 $\iota \colon [0, \infty) \hookrightarrow \mathbb{R}$ の合成に分解される)
  - Remark (普遍性と「構造による特徴づけ」：商集合の「普遍性」という概念は、圏論（Category Theory）と呼ばれる現代数学の分野で中心的な役割を果たします)

---

## Chapter 4: 順序と帰納的定義
**テーマ:** 半順序、全順序、整列集合、ペアノの公理、超限帰納法

### §4.1 半順序と全順序の定義
**内容:** 各順序の公理とハッセ図による視覚化

- **1. 半順序の定義**
  - Definition 4.1-1 (半順序・半順序集合：集合 $P$ 上の関係 $\leq$ が以下の3条件を満たすとき、これを $P$ 上の半順序（Partial Order）という。反射律：すべての $a \in P$ に対して、$a \leq a$。；反対称律： $a \leq b$ かつ $b \leq a \implies a = b$。；推移律： $a \leq b$ かつ $b \leq c \implies a \leq c$。；半順序が定められた集合 $P$ を、半順序集合（Partially Ordered Set, poset）と呼ぶ)
  - Example 4.1-1 (整除関係の半順序：正の整数の集合 $\{1, 2, 3, 6\}$ に整除関係 $a \mid b$ を入れる。$a \mid a$（反射律）、$a \mid b$ かつ $b \mid a$ ならば $a = b$（反対称律）、$a \mid b$ かつ $b \mid c$ ならば $a \mid c$（推移律）が成り立つので、半順序集合である。 $2 \mid 6$ かつ $3 \mid 6$ であるが、$2 \nmid 3$ かつ $3 \nmid 2$ であるから、$2$ と $3$ は比較できない)
  - Example 4.1-2 (半順序でない関係：整数全体 $\mathbb{Z}$ における整除関係は、半順序ではない。$2 \mid (-2)$ かつ $(-2) \mid 2$ であるが $2 \ne -2$ であるから、反対称律が成り立たない)

- **2. 全順序の定義**
  - Definition 4.1-2 (全順序・全順序集合：半順序集合 $(P, \leq)$ が次の条件を満たすとき、$\leq$ を全順序（Total Order / Linear Order）という。全比較可能性：任意の $a, b \in P$ に対して、「$a \leq b$ または $b \leq a$」が成り立つ。；全順序が定められた集合を、全順序集合（線形順序集合）と呼ぶ)
  - Example 4.1-3 (辞書式順序：$\mathbb{N} \times \mathbb{N}$ に、$(a, b) \le (c, d) \iff a < c$ または（$a = c$ かつ $b \le d$）で順序を入れる（辞書式順序）。任意の $(a, b), (c, d)$ について、$a \ne c$ ならば第1成分の大小で、$a = c$ ならば第2成分の大小で比較できるので全順序である。たとえば $(1, 5) < (2, 0)$ であり、$(2, 0) < (2, 3)$ である)

- **3. 具体例**
  - Example 4.1-4 (順序のバリエーション：実数の大小関係 $(\mathbb{R}, \leq)$：これは全順序の代表例である。どんな2つの実数も大小を比べられる。；べき集合の包含関係 $(\mathcal{P}(A), \subset)$：これは一般には半順序である。例えば $A = \{1, 2\}$ のとき、$\{1\}$ と $\{2\}$ はどちらも他方を含まないので「比較不能」である。；自然数の整除関係 $(\mathbb{N}, \mid)$：「$a \mid b \iff b$ が $a$ で割り切れる」という関係も、反射律・反対称律・推移律を満たす半順序である。 $2$ と $3$ はどちらも他方を割り切らないので、この順序では比較できない)
  - Remark (ハッセ図：半順序の「地図」：有限な半順序集合を視覚化する便利な道具にハッセ図（Hasse Diagram）があります。 $a \leq b$（かつ間に別の元がない）とき、$b$ を $a$ より上に描き、線で結びます)

### §4.2 上限・下限・最大元・極大元
**内容:** 各概念の定義と違い、包含順序での例

- **1. 最大元・最小元と極大元・極小元**
  - Definition 4.2-1 (最大元・極大元など：半順序集合 $(P, \leq)$ と、その部分集合 $A \subset P$、および元 $a \in A$ に対して：最大元（Greatest Element）: すべての $x \in A$ に対して$x \leq a$が成り立つとき、$a$ を $A$ の最大元という。；最小元（Least Element）: すべての $x \in A$ に対して$a \leq x$が成り立つとき、$a$ を $A$ の最小元という。；極大元（Maximal Element）: $a \leq x$ を満たす $x \in A$ が $x = a$ 以外に存在しないとき、$a$ を $A$ の極大元という。；極小元（Minimal Element）: $x \leq a$ を満たす $x \in A$ が $x = a$ 以外に存在しないとき、$a$ を $A$ の極小元という)
  - Example 4.2-1 (整除関係での最大元と極大元：$(\mathbb{N}_{>0}, \mid)$ の部分集合 $A = \{2, 3, 4, 6\}$ を考える。$4$ の倍数となる $A$ の元は $4$ のみ、$6$ の倍数となる $A$ の元は $6$ のみであるから、$4$ と $6$ は極大元である。$4 \nmid 6$ かつ $6 \nmid 4$ であるから、最大元は存在しない。また、$2$ を割り切る $A$ の元は $2$ のみ、$3$ を割り切る $A$ の元は $3$ のみであるから、$2$ と $3$ は極小元であり、最小元は存在しない)
  - Proposition 4.2-1 (最大元の一意性：半順序集合 $P$ の部分集合 $A$ の最大元は、存在すれば1つである)
  - Proof ($a, a'$ をともに $A$ の最大元とする。$a'$ は最大元であるから $a \le a'$ であり、$a$ は最大元であるから $a' \le a$ である。反対称律により $a = a'$ である)
  - Proposition 4.2-2 (全順序集合での極大元：全順序集合 $P$ の部分集合 $A$ について、$a \in A$ が $A$ の極大元であることと、$a$ が $A$ の最大元であることは同値である)
  - Proof (最大元は定義より極大元である。逆に $a$ を極大元とし、$x \in A$ とする。全順序であるから $x \le a$ または $a \le x$ である。$a \le x$ ならば、極大元の定義により $x = a$ であるから、いずれの場合も $x \le a$ が成り立つ。したがって $a$ は最大元である)
  - Example 4.2-2 (全順序での確認：$(\mathbb{R}, \le)$ の部分集合 $[0, 1]$ では、$1$ が最大元であり極大元でもある。一方 $[0, 1)$ には、最大元も極大元も存在しない。実際、任意の $x \in [0, 1)$ に対して $x < (x + 1)/2 \in [0, 1)$ である)
  - Remark (最大元と極大元の決定的な違い：全順序（一本道の並び）では、最大元と極大元は一致します。しかし、枝分かれがある半順序では状況が異なります。最大元は、「すべての元との比較」を勝ち抜いた唯一の王者です。存在すれば必ず一意です。；極大元は、「自分より上がいない」というどん詰まりの状態です)

- **2. 上限と下限**
  - Definition 4.2-2 (上界・下界・上限・下限：半順序集合 $(P, \leq)$ と、部分集合 $A \subset P$ に対して：上界（Upper Bound）: 元 $u \in P$ が、すべての $x \in A$ に対して$x \leq u$を満たすとき、$u$ を $A$ の上界という。；上限（Supremum / Least Upper Bound）: $A$ の上界全体の集合に最小元が存在するとき、それを $A$ の上限といい、$\sup A$ と表す。；下界（Lower Bound）: 元 $l \in P$ が、すべての $x \in A$ に対して$l \leq x$を満たすとき、$l$ を $A$ の下界という。；下限（Infimum / Greatest Lower Bound）: $A$ の下界全体の集合に最大元が存在するとき、それを $A$ の下限といい、$\inf A$ と表す)
  - Example 4.2-3 (包含関係での上限と下限：$P = \mathcal{P}(\{1, 2, 3\})$ に包含関係 $\subset$ を入れ、$A = \{\{1\}, \{2\}\}$ とする。$A$ の上界は $\{1, 2\}$ と $\{1, 2, 3\}$ であり、このうち最小のものは $\{1, 2\}$ であるから、$\sup A = \{1, 2\}$ である。$A$ の下界は $\emptyset$ のみであるから、$\inf A = \emptyset$ である)
  - Example 4.2-4 (数直線での例：実数の集合 $P = \mathbb{R}$ において、開区間 $A = (0, 1)$ を考える。 $A$ に最大元は存在しない（$0.99, 0.999 \dots$ といくらでも大きな元が $A$ の中にあるが、$1$ 自身は含まないため）。； $A$ の上界は $[1, +\infty)$ である。；その上界の中で最小なものは $1$ なので、上限 $\sup A = 1$ となる)
  - Proposition 4.2-3 (上限の基本性質：半順序集合 $P$ の部分集合 $A$ について次が成り立つ。 (1) $A$ の上限は、存在すれば1つである。 (2) $A$ に最大元 $a$ が存在するならば、$\sup A = a$ である。 (3) $\sup A \in A$ ならば、$\sup A$ は $A$ の最大元である)
  - Proof ((1) 上限は、上界全体の集合の最小元である。最小元は Proposition 4.2-1 と同様に反対称律から一意である。 (2) 最大元 $a$ は $A$ の上界である。また、$A$ の任意の上界 $u$ は $a \in A$ より $a \le u$ をみたす。したがって $a$ は上界の最小元である)
  - Example 4.2-5 (有理数での上限の非存在：$(\mathbb{Q}, \le)$ の部分集合 $A = \{q \in \mathbb{Q} \mid q > 0,\ q^2 < 2\}$ は上限をもたない。上界は $u^2 > 2$ をみたす正の有理数 $u$ である（$\sqrt{2}$ は無理数であるから $u^2 = 2$ はない）。そのような $u$ に対し $u' = u/2 + 1/u$ とおくと、$u'$ は有理数であり、$u' - u = (2 - u^2)/(2u) < 0$、$u'^2 - 2 = (u^2 - 2)^2/(4u^2) > 0$ であるから、$u'$ はより小さい上界である。したがって、上界の最小元は存在しない)
  - Remark (完備性と数学の進歩：「空でない上に有界な集合は、必ず上限を持つ」という性質を完備性（Completeness）といいます)

### §4.3 束とブール代数
**内容:** 束の定義と例、分配束、ブール代数と集合代数の対応

- **1. 束の定義**
  - Definition 4.3-1 (束（Lattice）：半順序集合 $(L, \le)$ が束であるとは、任意の2元 $a, b \in L$ に対して、$\{a, b\}$ の上限と下限がともに存在することをいう。上限を $a \vee b$（結び, join）、下限を $a \wedge b$（交わり, meet）と書く)
  - Example 4.3-1 (束の例：$(\mathbb{R}, \le)$ では、$a \vee b = \max\{a, b\}$、$a \wedge b = \min\{a, b\}$ である。 $(\mathbb{N}_{>0}, \mid)$ では、$a \vee b$ は最小公倍数、$a \wedge b$ は最大公約数である。たとえば $4$ と $6$ の上界は $12$ の倍数であり、その中の最小は $12$ であるから $4 \vee 6 = 12$ である。$4$ と $6$ の下界は $1, 2$ であり、整除関係で最大のものは $2$ であるから $4 \wedge 6 = 2$ である。 $(\mathcal{P}(X), \subset)$ では、$A \vee B = A \cup B$、$A \wedge B = A \cap B$ である（§1.2）)
  - Example 4.3-2 (束でない半順序集合：$P = \{a, b, c, d\}$ に、$a < c$、$a < d$、$b < c$、$b < d$ のみで順序を入れる。$\{a, b\}$ の上界は $c$ と $d$ であり、$c$ と $d$ は比較できないので、最小の上界は存在しない。したがって $a \vee b$ が存在せず、$P$ は束ではない)
  - Proposition 4.3-1 (束の演算の代数的性質：束 $L$ の任意の元 $a, b, c$ に対して、次が成り立つ。 (1) 可換律：$a \vee b = b \vee a$、$a \wedge b = b \wedge a$ (2) 結合律：$(a \vee b) \vee c = a \vee (b \vee c)$、$(a \wedge b) \wedge c = a \wedge (b \wedge c)$ (3) 冪等律：$a \vee a = a$、$a \wedge a = a$ (4) 吸収律：$a \vee (a \wedge b) = a$、$a \wedge (a \vee b) = a$)
  - Proof ((1)(3) $\{a, b\}$ は $\{b, a\}$ と等しく、$\{a, a\} = \{a\}$ であるから、上限・下限も等しい)
  - Proposition 4.3-2 (順序と演算の関係：束 $L$ の元 $a, b$ について、$a \le b$、$a \vee b = b$、$a \wedge b = a$ は互いに同値である)
  - Proof ($a \le b$ ならば、$b$ は $\{a, b\}$ の上界であり、かつその元であるから最小の上界である。よって $a \vee b = b$ である。逆に $a \vee b = b$ ならば $a \le a \vee b = b$ である)
  - Example 4.3-3 (順序と最小公倍数：$(\mathbb{N}_{>0}, \mid)$ で $2 \mid 6$ であり、$2 \vee 6 = \mathrm{lcm}(2, 6) = 6$、$2 \wedge 6 = \gcd(2, 6) = 2$ であって、命題の3条件がそろう。一方 $4 \nmid 6$ であり、$4 \vee 6 = 12 \ne 6$、$4 \wedge 6 = 2 \ne 4$ である)

- **2. 分配束**
  - Definition 4.3-2 (分配束（Distributive lattice）：束 $L$ が分配束であるとは、任意の $a, b, c \in L$ に対して、次の2つが成り立つことをいう。 $a \wedge (b \vee c) = (a \wedge b) \vee (a \wedge c)$ $a \vee (b \wedge c) = (a \vee b) \wedge (a \vee c)$)
  - Example 4.3-4 (分配束の例：$(\mathcal{P}(X), \subset)$ は Proposition 1.2-1 により分配束である。$(\mathbb{N}_{>0}, \mid)$ でも、たとえば $a = 2$、$b = 3$、$c = 4$ に対し、$a \wedge (b \vee c) = \gcd(2, 12) = 2$、 $(a \wedge b) \vee (a \wedge c) = \mathrm{lcm}(1, 2) = 2$ で一致する)
  - Example 4.3-5 (分配束でない例：ダイヤモンド：$L = \{0, a, b, c, 1\}$ に、$0 < a, b, c < 1$ のみで順序を入れ、$a, b, c$ は互いに比較できないとする。中間の異なる2元の上界は $1$ のみ、下界は $0$ のみであるから、$L$ は束であり、$a \vee b = 1$、$a \wedge b = 0$ などが成り立つ。このとき $a \wedge (b \vee c) = a \wedge 1 = a$ であるが、 $(a \wedge b) \vee (a \wedge c) = 0 \vee 0 = 0 \ne a$ である。したがって $L$ は分配束ではない)
  - Proposition 4.3-3 (全順序集合は分配束：全順序集合 $(T, \le)$ は、$a \vee b = \max\{a, b\}$、$a \wedge b = \min\{a, b\}$ により分配束である)
  - Proof (任意の2元は比較できるので、大きい方が上限、小さい方が下限であり、$T$ は束である。分配律を示す。$b$ と $c$ について対称であるから、$b \le c$ としてよい。このとき $b \vee c = c$、$b \wedge c = b$ である)
  - Example 4.3-6 (数値による確認：$a = 3$、$b = 5$、$c = 2$ とすると、$\min\{3, \max\{5, 2\}\} = 3$ であり、 $\max\{\min\{3, 5\}, \min\{3, 2\}\} = \max\{3, 2\} = 3$)

- **3. 補元とブール代数**
  - Definition 4.3-3 (有界束・補元・ブール代数（Boolean algebra）：束 $L$ が最小元 $0$ と最大元 $1$ をもつとき、有界束という。有界束の元 $a$ に対して、$a \vee a' = 1$ かつ $a \wedge a' = 0$ をみたす元 $a'$ を $a$ の補元（Complement）という。すべての元が補元をもつ有界な分配束をブール代数という)
  - Example 4.3-7 (ブール代数の例：$(\mathcal{P}(X), \subset)$ では、$0 = \emptyset$、$1 = X$ であり、$A$ の補元は補集合 $A^c$ である。実際、$A \cup A^c = X$、$A \cap A^c = \emptyset$ が成り立つ（§1.2）。 $(\{1, 2, 3, 6\}, \mid)$ では、$0 = 1$、$1 = 6$ であり、$1' = 6$、$6' = 1$、$2' = 3$、$3' = 2$ である。たとえば $2 \vee 3 = \mathrm{lcm}(2, 3) = 6$、$2 \wedge 3 = \gcd(2, 3) = 1$ が成り立つ)
  - Example 4.3-8 (補元をもたない例：全順序集合 $\{0, 1/2, 1\}$ は有界な分配束であるが、$1/2$ は補元をもたない。補元 $x$ は、$x \vee 1/2 = 1$ より $x = 1$、$x \wedge 1/2 = 0$ より $x = 0$ をみたす必要があり、これは同時に成り立たない。したがって、この束はブール代数ではない)
  - Proposition 4.3-4 (補元の一意性：最小元 $0$ と最大元 $1$ をもつ分配束で、元 $a$ の補元は、存在すれば1つである)
  - Proof ($a', a''$ がともに $a$ の補元であるとする。このとき、分配律を用いて $a' = a' \wedge 1 = a' \wedge (a \vee a'') = (a' \wedge a) \vee (a' \wedge a'') = 0 \vee (a' \wedge a'') = a' \wedge a''$ である)
  - Example 4.3-9 (約数束での補元：$(\{1, 2, 3, 6\}, \mid)$ で $2$ の補元 $x$ は、$\mathrm{lcm}(2, x) = 6$ かつ $\gcd(2, x) = 1$ をみたす。$x = 1, 2, 3, 6$ を順に調べると、$x = 3$ のみがみたすので、補元は $3$ であり、命題と一致する)
  - Proposition 4.3-5 (ブール代数のド・モルガンの法則：ブール代数 $B$ の任意の元 $a, b$ に対して、$(a \vee b)' = a' \wedge b'$、 $(a \wedge b)' = a' \vee b'$ が成り立つ)
  - Proof ($a' \wedge b'$ が $a \vee b$ の補元であることを示せば、補元の一意性により第1式が従う)
  - Example 4.3-10 (集合での確認：$X = \{1, 2, 3\}$、$A = \{1, 2\}$、$B = \{2, 3\}$ とする。$(A \cup B)^c = \{1, 2, 3\}^c = \emptyset$ であり、$A^c \cap B^c = \{3\} \cap \{1\} = \emptyset$ で一致する)
  - Remark (ブール代数と集合代数・論理：集合の包含関係 $(\mathcal{P}(X), \subset)$ は典型的なブール代数であり、有限ブール代数はすべて、ある有限集合のべき集合と順序同型になることが知られています（ストーンの表現定理の有限版）)

### §4.4 整列集合と数学的帰納法の基礎
**内容:** 整列順序の定義と自然数の整列性、帰納法の基礎

- **1. 整列集合の定義**
  - Definition 4.4-1 (整列集合：全順序集合 $(W, \leq)$ が以下の条件を満たすとき、$W$ を整列集合（Well-ordered Set）という。整列律： $W$ の任意の空でない部分集合 $A \subset W$ は、最小元を持つ)
  - Example 4.4-1 (整列集合とそうでない例：自然数集合 $\mathbb{N} = \{0, 1, 2, \dots\}$：どのように空でない部分集合を取っても、その中に最小の数が必ず存在する。よって整列集合である。；整数集合 $\mathbb{Z}$： $\mathbb{Z}$ 自身が空でない部分集合であるが、最小元を持たない（いくらでも小さな負の数が存在するため）。よって整列集合ではない。；正の実数集合 $\mathbb{R}_{>0}$：開区間 $(0, 1)$ には最小元が存在しないので、整列集合ではない)
  - Proposition 4.4-1 (整列集合の部分集合：整列集合 $W$ の部分集合は、$W$ の順序の制限により、整列集合である)
  - Proof ($A \subset W$ とする。$W$ の全順序の制限により $A$ は全順序集合である。$A$ の空でない部分集合 $B$ は、$W$ の空でない部分集合でもあるから、$W$ の整列性により最小元をもつ。したがって $A$ は整列集合である)
  - Example 4.4-2 (順序を変えた整列集合：$\mathbb{N}$ の部分集合である偶数全体 $\{0, 2, 4, \dots\}$ は、命題により整列集合である。 $S = \{1/n \mid n \ge 1\}$ に通常の順序 $\le$ を入れると、$S$ 自身に最小元がないので整列集合でない。一方、逆の順序 $\ge$ を入れると、空でない部分集合 $A \subset S$ の最小元（$\ge$ に関する）は、$A$ の最大の数 $1/n_0$（$n_0$ は $A$ に現れる $n$ の最小値）であり、整列集合になる)

- **2. 数学的帰納法の正当化**
  - Theorem 4.4-1 (数学的帰納法の原理：自然数に関する命題 $P(n)$ について、以下が成り立つとする。 $P(0)$ が真である。；任意の $k$ に対して、$P(k)$ が真ならば $P(k+1)$ も真である。；このとき、すべての自然数 $n$ について $P(n)$ は真である)
  - Proof (「命題が偽となる自然数が存在する」と仮定して、矛盾を導く（背理法）。 $P(n)$ が偽となる自然数全体の集合を $F = \{ n \in \mathbb{N} \mid P(n) \text{ is false} \}$ とする。仮定より $F$ は空でない)
  - Example 4.4-3 (数学的帰納法の適用：すべての自然数 $n$ について $0 + 1 + \cdots + n = n(n + 1)/2$ を示す。$P(n)$ をこの等式とする。$P(0)$ は $0 = 0$ で成り立つ。$P(k)$ を仮定すると、 $0 + 1 + \cdots + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2$ であるから $P(k + 1)$ が成り立つ。したがって、すべての $n$ について $P(n)$ が成り立つ)
  - Remark (整列定理：すべての集合は並べられる？：自然数や有限集合は整列集合ですが、一般の実数集合などは通常の順序では整列集合ではありません)

### §4.5 ペアノの公理と自然数の構成
**内容:** ペアノの公理と集合論的な自然数の構成法

- **1. ペアノの公理**
  - Axiom 4.5-1 (ペアノの公理：集合 $\mathbb{N}$、その特定の元 $0$、および写像 $s \colon \mathbb{N} \to \mathbb{N}$（後者関数：$n$ に対しその「次」の数を対応させる）について、以下を満たす。 $0 \in \mathbb{N}$ である。；任意の $n \in \mathbb{N}$ に対して、$s(n) \in \mathbb{N}$ である。；任意の $n \in \mathbb{N}$ に対して、$s(n) \neq 0$ である。（$0$ は誰の後者でもない）。；$s(n) = s(m) \implies n = m$ である。（後者関数は単射である）。；$\mathbb{N}$ の部分集合 $K$ が「$0 \in K$」かつ「$n \in K \implies s(n) \in K$」を満たすなら、$K = \mathbb{N}$ である)
  - Example 4.5-1 (ペアノの公理の確認：$\mathbb{N} = \{0, 1, 2, \dots\}$、$s(n) = n + 1$ は、$n + 1 \ne 0$、$n + 1 = m + 1 \Rightarrow n = m$ が成り立ち、通常の数学的帰納法が (5) に当たるので、ペアノの公理をみたす。一方、$X = \{0, 1, 2\}$、$s(0) = 1$、$s(1) = 2$、$s(2) = 0$ は、$s(2) = 0$ により (3) をみたさないので、ペアノの公理を満たさない)

- **2. 集合論的な自然数の構成**
  - Definition 4.5-1 (フォン・ノイマンの自然数：自然数 $n$ を、「自分より小さい自然数すべてを集めた集合」として構成する。 $0 = \emptyset$；$1 = \{0\} = \{ \emptyset \}$；$2 = \{0, 1\} = \{ \emptyset, \{ \emptyset \} \}$；$3 = \{0, 1, 2\} = \{ \emptyset, \{ \emptyset \}, \{ \emptyset, \{ \emptyset \} \} \}$；一般に、$n$ の「次」の数 $s(n)$ は、次のように定義される： $s(n) = n \cup \{n\}$)
  - Example 4.5-2 (フォン・ノイマンの自然数の確認：$s(2) = 2 \cup \{2\} = \{\emptyset, \{\emptyset\}\} \cup \{\{\emptyset, \{\emptyset\}\}\} = \{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\} = 3$ $3 = \{0, 1, 2\}$ は3個の元をもち、$2 \subset 3$、$2 \in 3$ が成り立つ)
  - Proposition 4.5-1 (後者関数の単射性：正則性公理のもとで、集合 $n, m$ が $n \cup \{n\} = m \cup \{m\}$ をみたすならば、$n = m$ である)
  - Proof ($n \ne m$ と仮定する。$n \in n \cup \{n\} = m \cup \{m\}$ かつ $n \ne m$ より $n \in m$ である。同様に $m \in n$ である)
  - Example 4.5-3 (後者関数の確認：$s(1) = 1 \cup \{1\} = \{\emptyset, \{\emptyset\}\} = 2$ $s(2) = 3$ であり、$1 \ne 2$ に対して $s(1) \ne s(2)$ である。また $s(n) \ne 0 = \emptyset$ は、$n \in s(n)$ より $s(n)$ が空でないことから従う)

- **3. 帰納的定義の原理**
  - Theorem 4.5-1 (帰納的定義の原理：集合 $X$、その元 $x_0 \in X$、および写像 $f \colon X \to X$ が与えられたとき、次を満たす写像 $a \colon \mathbb{N} \to X$ が一意に存在する。 $a(0) = x_0$；任意の $n \in \mathbb{N}$ に対して、$a(s(n)) = f(a(n))$)
  - Proof (（一意性）$a, b$ がともに条件をみたすとする)
  - Example 4.5-4 (帰納的定義の例：$X = \mathbb{N}$、$x_0 = 1$、$f(x) = 2x$ とすると、$a(0) = 1$、$a(s(n)) = 2a(n)$ をみたす $a$ が一意に存在し、$a(1) = 2$、$a(2) = 4$、$a(3) = 8$ と計算される。すなわち $a(n) = 2^n$ である)
  - Remark (ペアノ算術と数体系の構成：帰納的定義の原理により、足し算を $m + 0 = m$、$m + s(n) = s(m + n)$ で、掛け算を $m \cdot 0 = 0$、$m \cdot s(n) = m \cdot n + m$ で定義できます)

### §4.6 超限帰納法と順序数の概念
**内容:** 整列集合上の超限帰納法と順序数の概念

- **1. 順序数の概念**
  - Definition 4.6-1 (順序数：集合 $\alpha$ が順序数（Ordinal Number）であるとは、以下の2条件を満たすことをいう。 $\alpha$ は推移的集合である（$x \in y \in \alpha \implies x \in \alpha$）。；$\alpha$ は属関係 $\in$ によって整列されている)
  - Example 4.6-1 (順序数の確認：$2 = \{\emptyset, \{\emptyset\}\}$ は順序数である。推移的であることは、$x \in y \in 2$ のとき $y = \{\emptyset\}$、$x = \emptyset \in 2$ であることから分かる。また $2$ の元 $\emptyset \in \{\emptyset\}$ により、$\in$ は全順序であり整列している。一方、$\{\{\emptyset\}\}$ は順序数ではない。$\emptyset \in \{\emptyset\} \in \{\{\emptyset\}\}$ であるが、$\emptyset \notin \{\{\emptyset\}\}$ であるから、推移的でない)
  - Remark (無限の先のカウントアップ：$\omega$ が得られたら、さらにその後者 $s(\omega) = \omega \cup \{\omega\}$ を考えることができます。これを $\omega + 1$ と書きます)

- **2. 超限帰納法の原理**
  - Theorem 4.6-1 (超限帰納法の原理：整列集合 $(W, \leq)$ 上の命題 $P(x)$ について、以下が成り立つとする。任意の $a \in W$ に対して、「すべての $x < a$ について $P(x)$ が真」ならば $P(a)$ も真である。；このとき、すべての $x \in W$ に対して $P(x)$ は真である)
  - Proof (§4.4 の数学的帰納法の証明と全く同様の手順で行える。 $P(x)$ が偽となる元の集合を $F$ とする。$F$ が空でないと仮定すると、$W$ の整列性により $F$ には最小元 $m$ が存在する。 $m$ は最小元なので、すべての $x < m$ については $x \notin F$ 、すなわち $P(x)$ は真である)
  - Example 4.6-2 (仮定が成り立たない例：$W = \{1 - 1/n \mid n \ge 1\} \cup \{1\}$ に通常の順序を入れると、整列集合である。$P(x)$ を「$x$ より小さい元は有限個である」とする。$x = 1 - 1/n$ では、$x$ より小さい元は $n - 1$ 個であるから $P(x)$ は真である。しかし $x = 1$ では、$x$ より小さい元は無限個あるので $P(1)$ は偽である。これは超限帰納法の仮定「$a$ より小さいすべての $x$ で $P(x)$ ならば $P(a)$」が $a = 1$ で成り立たないためであり、結論も成り立たない)

---

## Chapter 5: 濃度の理論
**テーマ:** 対等・可算・非可算、対角線論法、ベルンシュタインの定理

### §5.1 集合の対等と濃度の定義
**内容:** 全単射による対等の定義と有限・無限集合の区別

- **1. 集合の対等（等濃）**
  - Definition 5.1-1 (集合の対等：2つの集合 $A, B$ の間に全単射 $f \colon A \to B$ が存在するとき、 $A$ と $B$ は対等（Equipollent / Equinumerous）である、または等濃であるといい、 $A \sim B$ または $A \approx B$ と表す)
  - Example 5.1-1 (対等な集合の例：$\{1, 2, 3\}$ と $\{a, b, c\}$ は、$1 \mapsto a$、$2 \mapsto b$、$3 \mapsto c$ という全単射により対等である。 $\mathbb{N}$ と $\mathbb{N}_{>0} = \{1, 2, 3, \dots\}$ は、$n \mapsto n + 1$ により対等である。また、$\mathbb{N}$ と偶数全体 $2\mathbb{N}$ は、$n \mapsto 2n$ により対等である。閉区間 $[0, 1]$ と $[0, 2]$ は、$x \mapsto 2x$ により対等である)
  - Proposition 5.1-1 (対等は同値関係：任意の集合 $A, B, C$ について、 (1) $A \sim A$、 (2) $A \sim B$ ならば $B \sim A$、 (3) $A \sim B$ かつ $B \sim C$ ならば $A \sim C$ が成り立つ)
  - Proof ((1) 恒等写像 $\mathrm{id}_A$ は全単射である。 (2) 全単射 $f \colon A \to B$ は逆写像 $f^{-1} \colon B \to A$ をもち、これも全単射である（Theorem 2.3-1）)
  - Definition 5.1-2 (濃度：集合 $A$ に対して、その「大きさ」を表す記号 $|A|$ または $\text{card}(A)$ を対応させる。これらを濃度（Cardinality / Cardinal Number）という。 2つの集合 $A, B$ について： $|A| = |B| \iff A \sim B$)
  - Example 5.1-2 (濃度の例：$A = \{a, b, c\}$ は $\{1, 2, 3\}$ と対等であるから、$|A| = 3$ である。$\mathbb{N}$ と $2\mathbb{N}$ は対等であるから、$|\mathbb{N}| = |2\mathbb{N}|$ である。一方、$|\{1, 2\}| \ne |\{1, 2, 3\}|$ である（Proposition 2.2-1 と同じ個数の議論による）)

- **2. 有限集合と無限集合**
  - Definition 5.1-3 (有限集合・無限集合：空集合、または、ある自然数 $n \ge 1$ について $\{1, 2, \dots, n\}$ と対等な集合を有限集合（Finite set）といい、このとき $|A| = n$（空集合では $|\emptyset| = 0$）と定める。有限でない集合を無限集合（Infinite set）という)
  - Example 5.1-3 (有限集合の確認：$A = \{a, b, c\}$ は $\{1, 2, 3\}$ と対等であるから有限集合であり、$|A| = 3$ である。$\mathcal{P}(\{1, 2\})$ は4個の元をもつ有限集合である)
  - Proposition 5.1-2 (有限集合は真部分集合と対等でない：有限集合 $A$ は、その真部分集合 $B \subsetneq A$ と対等でない)
  - Proof ($A \sim B$ とし、全単射 $f \colon A \to B$ をとる。これを $A$ から $A$ への写像と見ると、$f$ は単射である。有限集合 $A$ 上の単射は全射でもある（Proposition 2.2-1）ので、$f(A) = A$ である。一方 $f(A) = B \subsetneq A$ であり、矛盾する)
  - Example 5.1-4 (無限集合の確認：$n \mapsto 2n$ は $\mathbb{N}$ から真部分集合 $2\mathbb{N}$ への全単射である。命題の対偶により、$\mathbb{N}$ は有限集合ではなく、無限集合である)

- **3. 濃度の演算**
  - Definition 5.1-4 (濃度の演算：$\mathfrak{a} = |A|, \mathfrak{b} = |B|$ とし、$A \cap B = \emptyset$ と仮定する。このとき、以下の演算を定義する。和： $\mathfrak{a} + \mathfrak{b} = |A \cup B|$ ；積： $\mathfrak{a} \cdot \mathfrak{b} = |A \times B|$ ；べき（指数）： $\mathfrak{a}^{\mathfrak{b}} = |A^B|$ （ここで $A^B$ は $B$ から $A$ への写像全体の集合）)
  - Example 5.1-5 (濃度の演算の計算：$A = \{a, b\}$、$B = \{1, 2, 3\}$（$A \cap B = \emptyset$）とする。$|A \cup B| = 5 = 2 + 3$、$|A \times B| = 6 = 2 \cdot 3$ である。$B$ から $A$ への写像は、$1, 2, 3$ のそれぞれに $a, b$ の2通りの値を割り当てるので、$|A^B| = 2^3 = 8$ である)
  - Proposition 5.1-3 (濃度の演算の整合性：$A \sim A'$、$B \sim B'$ とすると、$A \times B \sim A' \times B'$、$A^B \sim A'^{B'}$ であり、$A \cap B = A' \cap B' = \emptyset$ ならば $A \cup B \sim A' \cup B'$ である。したがって、濃度の和・積・べきは代表元の取り方によらない)
  - Proof (全単射 $f \colon A \to A'$、$g \colon B \to B'$ をとる。$(a, b) \mapsto (f(a), g(b))$ は $A \times B$ から $A' \times B'$ への全単射である)
  - Proposition 5.1-4 (べき集合の濃度：任意の集合 $A$ について、$\mathcal{P}(A)$ は $\{0, 1\}^A$（$A$ から $\{0, 1\}$ への写像全体）と対等である。したがって $|\mathcal{P}(A)| = 2^{|A|}$ である)
  - Proof (部分集合 $X \subset A$ に特性関数 $\chi_X \colon A \to \{0, 1\}$（$x \in X$ のとき $1$、$x \notin X$ のとき $0$）を対応させる)
  - Example 5.1-6 (特性関数による対応：$A = \{1, 2, 3\}$ とすると、$\{1, 3\} \subset A$ の特性関数は $(\chi(1), \chi(2), \chi(3)) = (1, 0, 1)$ である。$\mathcal{P}(A)$ の元の個数は 8 であり、$\{0, 1\}^A$ の元の個数 $2^3 = 8$ と一致する)
  - Remark (無限集合の奇妙な性質：デデキント無限：有限集合の場合、「自分自身の真部分集合と対等になる」ことは絶対にありません。しかし、無限集合ではこれが起こり得ます)

### §5.2 可算集合の例と証明
**内容:** 整数・有理数の可算性と可算集合の性質

- **1. 可算集合の定義**
  - Definition 5.2-1 (可算無限・可算集合：集合 $A$ が自然数全体の集合 $\mathbb{N}$ と対等であるとき、$A$ は可算無限（Countably Infinite）であるといい、その濃度を $\aleph_0$（アレフ・ゼロ）と表す。；有限集合または可算無限集合である集合を、まとめて可算集合（Countable Set）という)
  - Example 5.2-1 (可算無限集合の例：$\mathbb{N}_{>0}$ は $n \mapsto n + 1$ により $\mathbb{N}$ と対等である。平方数全体 $\{0, 1, 4, 9, \dots\}$ は $n \mapsto n^2$ により $\mathbb{N}$ と対等である。いずれも可算無限であり、濃度は $\aleph_0$ である。有限集合 $\{1, 2, 3\}$ は可算集合であるが、可算無限ではない)

- **2. 可算集合の例と性質**
  - Proposition 5.2-1 (可算性の判定と部分集合：(1) 空でない集合 $A$ が可算であることと、$\mathbb{N}$ から $A$ への全射が存在することは同値である。 (2) 可算集合の部分集合は、可算集合である)
  - Proof ((1) $A$ が可算ならば、有限のとき $A = \{a_0, \dots, a_{k}\}$ に対して $n \mapsto a_{\min(n, k)}$ が、可算無限のとき全単射が、それぞれ全射を与える)
  - Example 5.2-2 (整数の可算性：$g \colon \mathbb{N} \to \mathbb{Z}$ を、$n = 2k$ のとき $g(n) = -k$、$n = 2k - 1$ のとき $g(n) = k$ で定める。$g(0) = 0$、$g(1) = 1$、$g(2) = -1$、$g(3) = 2$、$g(4) = -2$ であり、すべての整数が1回ずつ現れる全単射である。したがって $|\mathbb{Z}| = \aleph_0$ である)
  - Theorem 5.2-1 (自然数の直積の可算性：$\mathbb{N} \times \mathbb{N}$ は可算無限集合である)
  - Proof ($\varphi \colon \mathbb{N} \times \mathbb{N} \to \mathbb{N}$ を $\varphi(m, n) = 2^m(2n + 1) - 1$ で定める)
  - Example 5.2-3 (対応の計算：$\varphi(0, 0) = 1 \cdot 1 - 1 = 0$、$\varphi(1, 0) = 2 \cdot 1 - 1 = 1$、$\varphi(0, 1) = 1 \cdot 3 - 1 = 2$、$\varphi(2, 0) = 4 \cdot 1 - 1 = 3$、$\varphi(1, 1) = 2 \cdot 3 - 1 = 5$ である。これにより、$\mathbb{N} \times \mathbb{N}$ の元が自然数の番号を一つずつ受け取る)
  - Theorem 5.2-2 (有理数の可算性：有理数全体の集合 $\mathbb{Q}$ は可算無限集合である)
  - Proof ($\mathbb{Z} \times (\mathbb{Z} \setminus \{0\})$ は $\mathbb{Z} \times \mathbb{Z}$ の部分集合であり、$\mathbb{Z} \sim \mathbb{N}$ より $\mathbb{Z} \times \mathbb{Z} \sim \mathbb{N} \times \mathbb{N}$ は可算である)
  - Example 5.2-4 (有理数の列挙：$(p, q) \mapsto p/q$ では、$(1, 2)$、$(2, 4)$、$(-3, -6)$ はすべて $1/2$ に写される。同じ有理数が複数回現れるが、全射であれば Proposition 5.2-1 により可算性が従うので、重複を除く必要はない)
  - Proposition 5.2-2 (可算個の可算集合の和集合：各 $n \in \mathbb{N}$ に対して $A_n$ が可算集合ならば、$\displaystyle \bigcup_{n \in \mathbb{N}} A_n$ も可算集合である)
  - Proof (簡単のため各 $A_n$ は空でないとする。各 $n$ について全射 $f_n \colon \mathbb{N} \to A_n$ を選ぶ（可算個の選択であり、§6.1 で扱う選択公理の弱い形を用いる）)
  - Example 5.2-5 (有理数の別の表示：$n \ge 1$ に対して $A_n = \{k/n \mid k \in \mathbb{Z}\}$ は $\mathbb{Z}$ と対等であるから可算である。和集合 $\displaystyle \bigcup_{n \ge 1} A_n$ は、分母が $n$ の分数全体を集めたものであり $\mathbb{Q}$ に等しい。したがって命題からも $\mathbb{Q}$ が可算であることが従う)
  - Remark (代数的数の可算性：整数係数の多項式全体は、係数の有限列の集合として可算です。各多項式は根を有限個しかもたないので、整数係数の多項式の根として表される代数的数全体も、可算個の有限集合の和集合として可算になります。したがって、非可算である実数の大部分は代数的数ではありません)
  - Remark (ヒルベルトの無限ホテル：数学者ダフィット・ヒルベルトは、可算無限の面白さを教えるために「無限ホテル」の例え話をしました。満室のホテルに新しい客が一人やってきても、1番部屋の客を2番へ、2番を3番へと一つずつずらしてもらうことで、1番部屋を空けることができます)

### §5.3 カントールの対角線論法
**内容:** 対角線論法の仕組みと実数の非可算性の証明

- **1. 非可算集合の定義**
  - Definition 5.3-1 (非可算集合：可算集合ではない集合（すなわち、有限でもなく、自然数集合との間に全単射も存在しない集合）を、非可算集合（Uncountable Set）という)
  - Example 5.3-1 (非可算集合の例と、そうでない例：実数全体 $\mathbb{R}$ と開区間 $(0, 1)$ は非可算集合である。このことは、直後の Theorem 5.3-1 で証明する。；自然数全体の冪集合 $2^{\mathbb{N}}$ も非可算集合である。これは§5.4 のカントールの定理から従う。；一方、$\mathbb{Z}$ や $\mathbb{Q}$ は§5.2 で見たように可算集合なので、非可算集合ではない。無限集合であっても、非可算とは限らない)

- **2. 実数の非可算性：対角線論法**
  - Theorem 5.3-1 (カントールの対角線論法：実数全体の集合 $\mathbb{R}$ は、非可算集合である)
  - Proof (簡単のため、開区間 $I = (0, 1)$ が可算であると仮定して矛盾を導く（背理法）。仮定より、$I$ のすべての元を並べた列 $r_1, r_2, r_3, \dots$ が存在する)
  - Example 5.3-2 (対角線の数の構成：$r_1 = 0.5000\dots$、$r_2 = 0.3333\dots$、$r_3 = 0.1111\dots$ の先頭3項を考える。対角成分は $d_{11} = 5$、$d_{22} = 3$、$d_{33} = 1$ であるから、$x_1 = 1$、$x_2 = 1$、$x_3 = 2$ となり、$x = 0.112\dots$ である。この $x$ は $r_1$ とは第1位、$r_2$ とは第2位、$r_3$ とは第3位で異なる)
  - Example 5.3-3 (無理数全体の非可算性：$\mathbb{R} \setminus \mathbb{Q}$ は非可算である。実際、$\mathbb{R} \setminus \mathbb{Q}$ が可算ならば、 $\mathbb{R} = \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q})$ は2つの可算集合の和集合として可算になる（Proposition 5.2-2）。これは Theorem 5.3-1 に反する)

- **3. 対角線論法の一般化**
  - Proposition 5.3-1 (0 と 1 の無限列の非可算性：$0$ と $1$ のみからなる無限列全体の集合 $\{0, 1\}^{\mathbb{N}}$ は非可算である)
  - Proof ($\{0, 1\}^{\mathbb{N}}$ が可算であるとして、すべての列を $s_0, s_1, s_2, \dots$ と並べる。列 $t$ を $t(n) = 1 - s_n(n)$ で定めると、$t(n) \ne s_n(n)$ であるから、すべての $n$ について $t \ne s_n$ である)
  - Example 5.3-4 (列の対角線の確認：$s_0 = (0, 0, 0, \dots)$、$s_1 = (1, 1, 1, \dots)$、$s_2 = (0, 1, 0, 1, \dots)$ の先頭3つについて、$t(0) = 1 - s_0(0) = 1$、$t(1) = 1 - s_1(1) = 0$、$t(2) = 1 - s_2(2) = 1$ である。したがって $t = (1, 0, 1, \dots)$ は、$s_0$ と第0項、$s_1$ と第1項、$s_2$ と第2項で異なる)
  - Remark (無限の深淵を覗く：この証明を知った当時の数学者たちの反応は様々でした。あまりの斬新さに反対する者もいましたが、ダフィット・ヒルベルトは「カントールが作ってくれたこの楽園から、我々を追い出すことは誰にもできない」と絶賛しました)

### §5.4 カントールの定理
**内容:** べき集合の濃度が元の集合より真に大きくなることの証明

- **1. 濃度の比較**
  - Definition 5.4-1 (濃度の大小：2つの集合 $A, B$ について： $A$ から $B$ への単射が存在するとき、 $|A| \leq |B|$ と書く。； $|A| \leq |B|$ かつ $|A| \neq |B|$ （全単射が存在しない）とき、 $|A| < |B|$ と書く)
  - Example 5.4-1 (濃度の大小の確認：包含写像により $|\{1, 2\}| \le |\mathbb{N}|$、 $|\mathbb{N}| \le |\mathbb{Z}| \le |\mathbb{Q}| \le |\mathbb{R}|$ $\{1, 2\}$ と $\mathbb{N}$ は有限集合と無限集合であるから対等でない（Proposition 5.1-2）ので、$|\{1, 2\}| < |\mathbb{N}|$ である。また $\mathbb{R}$ は非可算（Theorem 5.3-1）であるから $\mathbb{N}$ と対等でなく、$|\mathbb{N}| < |\mathbb{R}|$ である)
  - Proposition 5.4-1 (濃度の大小の基本性質：任意の集合 $A, B, C$ について、 (1) $|A| \le |A|$、 (2) $|A| \le |B|$ かつ $|B| \le |C|$ ならば $|A| \le |C|$ が成り立つ)
  - Proof ((1) 恒等写像は単射である。 (2) 単射 $f \colon A \to B$、$g \colon B \to C$ の合成 $g \circ f$ は単射である（Proposition 2.3-2）)
  - Example 5.4-2 (推移性の利用：$|\mathbb{N}| \le |\mathbb{Z}|$ と $|\mathbb{Z}| \le |\mathbb{Q}|$ から、$|\mathbb{N}| \le |\mathbb{Q}|$ が従う。実際、包含写像の合成 $\mathbb{N} \hookrightarrow \mathbb{Z} \hookrightarrow \mathbb{Q}$ は単射である)

- **2. カントールの定理**
  - Theorem 5.4-1 (カントールの定理：任意の集合 $A$ に対して、次が成り立つ： $|A| < |\mathcal{P}(A)|$ （すなわち、$A$ から $\mathcal{P}(A)$ への全単射は決して存在しない。）)
  - Proof (まず、$a \mapsto \{a\}$ という写像は $A$ から $\mathcal{P}(A)$ への単射なので、$|A| \leq |\mathcal{P}(A)|$ は明らかである。次に、$A$ から $\mathcal{P}(A)$ への全射が存在すると仮定して矛盾を導く)
  - Example 5.4-3 (有限集合での確認：$A = \{1, 2, 3\}$ とし、$f \colon A \to \mathcal{P}(A)$ を $f(1) = \{1, 2\}$、$f(2) = \emptyset$、$f(3) = \{1, 3\}$ とする。$D = \{x \in A \mid x \notin f(x)\}$ とすると、$1 \in f(1)$、$2 \notin f(2)$、$3 \in f(3)$ であるから $D = \{2\}$ である。$D$ は $f(1), f(2), f(3)$ のどれとも異なるので、$f$ は全射でない。また $|A| = 3 < 8 = |\mathcal{P}(A)|$ である)

- **3. 無限の階層：アレフ数**
  - Corollary 5.4-1 (最大の濃度は存在しない：どのような集合 $B$ に対しても、$|B| < |\mathcal{P}(B)|$ となる集合 $\mathcal{P}(B)$ が存在する。したがって、最大の濃度は存在しない)
  - Proof (Theorem 5.4-1 により $|B| < |\mathcal{P}(B)|$ である。$B$ の濃度が最大であるとすると、$|\mathcal{P}(B)| \le |B|$ となり矛盾する)
  - Example 5.4-4 (有限の場合の列：$B = \{1, 2, 3\}$ から始めると、$|B| = 3$、$|\mathcal{P}(B)| = 2^3 = 8$、$|\mathcal{P}(\mathcal{P}(B))| = 2^8 = 256$ であり、$3 < 8 < 256$ とすべての段階で濃度が真に大きくなる。無限集合 $\mathbb{N}$ でも、 $|\mathbb{N}| < |\mathcal{P}(\mathbb{N})| < |\mathcal{P}(\mathcal{P}(\mathbb{N}))|$ のように無限に続く)
  - Remark (ラッセルのパラドックスとの繋がり：この証明で用いた集合 $D$ の構成は、「自分自身を元として持たない集合すべてを集めた集合」を考えるラッセルのパラドックスと酷似しています。カントールの定理は、素朴集合論の限界を突きつけると同時に、公理的集合論（ZFC等）が誕生する大きな契機となりました)

### §5.5 ベルンシュタインの定理
**内容:** 双方向の単射の存在から濃度が等しいことの証明と応用

- **1. 定理の主張と重要性**
  - Theorem 5.5-1 (シュレーダー＝ベルンシュタインの定理：2つの集合 $A, B$ について、単射 $f \colon A \to B$ と単射 $g \colon B \to A$ が存在するならば、 $A$ と $B$ は対等である（$|A| = |B|$）)
  - Proof ($C_0 = A \setminus g(B)$、$C_{n+1} = g(f(C_n))$ とおき、$\displaystyle C = \bigcup_{n \ge 0} C_n$ とする)

- **2. 具体例：定理の威力**
  - Example 5.5-1 (閉区間と開区間の対等性：閉区間 $I = [0, 1]$ と開区間 $J = (0, 1)$ が対等であることを示しましょう。単射 $J \to I$: 包含写像 $x \mapsto x$ は明らかに単射。；単射 $I \to J$: 例えば $x \mapsto \frac{1}{2}x + \frac{1}{4}$ とすれば、$[0, 1]$ を $[1/4, 3/4]$ へ縮小して埋め込めるので単射。；ベルンシュタインの定理により、これら2つの区間は対等、つまり $|[0, 1]| = |(0, 1)|$ であることが結論づけられる。端点を含むか含まないかは、無限集合の濃度という観点からは影響を与えない)
  - Example 5.5-2 (実数全体と開区間の対等性：包含写像 $(0, 1) \hookrightarrow \mathbb{R}$ は単射であり、$x \mapsto 1/2 + \arctan(x)/\pi$ は $\mathbb{R}$ から $(0, 1)$ への単射である（$\arctan x \in (-\pi/2, \pi/2)$ であるから値は $(0, 1)$ に入り、$\arctan$ は単射である）。ベルンシュタインの定理により $\mathbb{R} \sim (0, 1)$ である)
  - Remark (全比較可能性と選択公理：「どんな2つの濃度も必ず一方が他方以下である（比較可能である）」という性質（$|A| \leq |B|$ または $|B| \leq |A|$）も重要です)

### §5.6 連続体濃度と連続体仮説
**内容:** 実数の濃度と連続体仮説の独立性の紹介

- **1. 連続体濃度**
  - Definition 5.6-1 (連続体濃度：実数集合 $\mathbb{R}$ の濃度を $\mathfrak{c}$ と書く。これまでの議論より、次が成り立つ： $\mathfrak{c} = 2^{\aleph_0}$)
  - Example 5.6-1 (区間の濃度：$\varphi(x) = \tan(\pi(x - 1/2))$ は、$(0, 1)$ から $\mathbb{R}$ への全単射である。したがって $|(0, 1)| = \mathfrak{c}$ である。同様に、実数 $a < b$ に対し、$x \mapsto a + (b - a)x$ により $(a, b) \sim (0, 1)$ であるから、すべての開区間の濃度は $\mathfrak{c}$ である)
  - Theorem 5.6-1 (連続体濃度とべき集合：$|\mathbb{R}| = |\mathcal{P}(\mathbb{N})| = 2^{\aleph_0}$)
  - Proof ($|\mathcal{P}(\mathbb{N})| = 2^{\aleph_0}$ は Proposition 5.1-4 による)
  - Example 5.6-2 (特性関数と小数展開：$X = \{1, 3\}$ とすると、$d_1 = 1$、$d_2 = 0$、$d_3 = 1$ であり、$f(X) = 0.101000\dots = 0.101$ である。一方、$Y = \{1, 2\}$ では $f(Y) = 0.110$ であり、$X \ne Y$ に対して $f(X) \ne f(Y)$ である)

- **2. 連続体仮説**
  - Definition 5.6-2 (連続体仮説（Continuum hypothesis, CH）：$\aleph_0 < \mathfrak{a} < \mathfrak{c}$ をみたす濃度 $\mathfrak{a}$ は存在しない、という主張を連続体仮説という。すなわち、実数の無限部分集合の濃度は $\aleph_0$ か $\mathfrak{c}$ のどちらかであるという主張である)
  - Example 5.6-3 (実数の部分集合の濃度：実数の部分集合の濃度を調べる。$\mathbb{Z}$、$\mathbb{Q}$ は $\aleph_0$ であり（Theorem 5.2-2）、開区間 $(a, b)$ と $\mathbb{R}$ は $\mathfrak{c}$ である。連続体仮説は、これらのほかに中間の濃度をもつ実数の部分集合が存在しないことを主張する)
  - Remark (連続体仮説の独立性：連続体仮説は、カントール自身が生涯をかけて証明しようと試みた難問でした)

---

## Chapter 6: 選択公理
**テーマ:** 選択公理の主張、ツォルンの補題、整列定理

### §6.1 選択公理の主張と直感
**内容:** 選択関数の存在と無限族での非自明性

- **1. 選択公理の主張**
  - Axiom 6.1-1 (選択公理：空でない集合の族 $\mathcal{F} = \{A_\alpha\}_{\alpha \in \Lambda}$ に対して、各 $\alpha \in \Lambda$ について $f(\alpha) \in A_\alpha$ を満たすような写像 $f \colon \Lambda \to \bigcup_{\alpha \in \Lambda} A_\alpha$ が存在する。※このような写像 $f$ を選択関数 (Choice Function) と呼ぶ)
  - Example 6.1-1 (選択関数の例：$\Lambda = \{1, 2\}$、$A_1 = \{a, b\}$、$A_2 = \{c\}$ とする。選択関数は、$f(1) \in \{a, b\}$、$f(2) = c$ をみたす写像であり、$(f(1), f(2)) = (a, c)$ と $(b, c)$ の2個が存在する。また、$\mathbb{N}$ の空でない部分集合の族については、$f(A) = \min A$ とすれば（整列性により最小元が存在するので）、公理を用いることなく選択関数を定められる)
  - Proposition 6.1-1 (選択公理と直積：空でない集合の族 $\{A_\alpha\}_{\alpha \in \Lambda}$ について、選択関数が存在することは、次の主張と同値である。 $\prod_{\alpha \in \Lambda} A_\alpha \quad = \Bigl\{ f \colon \Lambda \to \bigcup_{\alpha \in \Lambda} A_\alpha \;\Big|\; f(\alpha) \in A_\alpha \ (\alpha \in \Lambda) \Bigr\} \quad \neq \emptyset$)
  - Proof (直積 $\prod A_\alpha$ の元は、定義より、すべての $\alpha$ について $f(\alpha) \in A_\alpha$ をみたす写像、すなわち選択関数にほかならない。したがって「選択関数が存在する」ことと「直積が空でない」ことは同じ主張である)
  - Example 6.1-2 (直積の元の個数：$A_1 = \{a, b\}$、$A_2 = \{c\}$ のとき、直積 $A_1 \times A_2$ の元は $(a, c)$ と $(b, c)$ の2個であり、空ではない。有限個の空でない集合の直積が空でないことは、1つずつ元を選べばよいので公理を用いずに従う)

- **2. なぜ「公理」なのか？**
  - Remark (バートランド・ラッセルの例え：「無限足の靴があるとき、それぞれのペアから左足の靴を選ぶことは（左という規則があるため）公理なしで可能である。しかし、無限足の靴下があるとき、左右の区別がないため、それぞれのペアから一つを選ぶには選択公理が必要になる)

- **3. 選択公理の「自覚なき使用」**
  - Example 6.1-3 (可算個の可算和：「可算個の可算集合の和集合は可算である」という§5.2 の命題の証明を思い出す。各 $A_n$ を $\{a_{n,0}, a_{n,1}, \dots\}$ と「並べる」ためには、「$A_n$ と $\mathbb{N}$ の間の全単射の集合」の中から、各 $n$ について一つずつ具体的な対応則を選ぶ必要がある。この「選び出す」操作そのものに、選択公理が使われている)

### §6.2 ツォルンの補題
**内容:** 帰納的順序集合の極大元の存在と代数での応用

- **1. ツォルンの補題の主張**
  - Definition 6.2-1 (帰納的順序集合：半順序集合 $(P, \leq)$ が次の条件を満たすとき、帰納的順序集合 (Inductively Ordered Set) であるという：「$P$ の任意の全順序部分集合（鎖） $C$ が、$P$ 内に上界を持つ。」)
  - Example 6.2-1 (帰納的順序集合の例と反例：空でない集合 $X$ のべき集合 $(\mathcal{P}(X), \subset)$ は帰納的である。実際、鎖 $\mathcal{C}$ の和集合 $\bigcup \mathcal{C}$ は $X$ の部分集合であり、$\mathcal{C}$ のすべての元を含むので上界である（空の鎖の上界は $\emptyset$ である）。一方、$(\mathbb{N}, \le)$ は帰納的でない。鎖 $\mathbb{N}$ 自身が上界をもたないからである)
  - Theorem 6.2-1 (ツォルンの補題：$P$ が空でない帰納的順序集合ならば、$P$ には少なくとも一つの極大元が存在する)
  - Proof (整列定理（Theorem 6.3-1）を認めて証明する。$P$ の整列順序 $\preceq$ をとる。$P$ の元を $\preceq$ の順に調べ、それまでに選んだすべての元以上であるような元を順に選んでいき、選ばれた元の全体を $C$ とする)
  - Example 6.2-2 (極大元が複数ある場合：$P = \{\emptyset, \{1\}, \{2\}, \{3\}, \{1, 2\}, \{1, 3\}, \{2, 3\}\}$ を包含関係で考える（$\{1, 2, 3\}$ を除いたもの）。有限な空でない半順序集合は帰納的であるから、ツォルンの補題より極大元が存在する。実際、$\{1, 2\}$、$\{1, 3\}$、$\{2, 3\}$ の3つが極大元であり、最大元は存在しない。極大元は一意とは限らない)

- **2. 「存在」を示すための最強の道具**
  - Proposition 6.2-1 (ベクトル空間の基底の存在：体 $K$ 上の任意のベクトル空間 $V$ は基底をもつ)
  - Proof ($P$ を $V$ の線形独立な部分集合全体とし、包含関係で順序づける。$\emptyset \in P$ であるから $P$ は空でない。 $P$ は帰納的である。鎖 $\mathcal{C} \subset P$ に対し、$U = \bigcup \mathcal{C}$ は線形独立である)
  - Example 6.2-3 (基底の極大性：$V = \mathbb{R}^2$ で $M = \{(1, 0), (0, 1)\}$ は線形独立であり、これに任意のベクトル $(x, y)$ を加えると $(x, y) = x(1, 0) + y(0, 1)$ より線形従属になる。したがって $M$ は極大な線形独立集合であり、基底である。$\{(1, 0), (1, 1)\}$ も同様に極大であり、極大元は一意とは限らない。 $\mathbb{R}$ を $\mathbb{Q}$ 上のベクトル空間と見ても基底は存在するが、その具体的な姿は書き下せない)

- **3. 選択公理との同値性**
  - Proposition 6.2-2 (ツォルンの補題から選択公理：ツォルンの補題を認めると、空でない集合の族 $\{A_\alpha\}_{\alpha \in \Lambda}$ に対して選択関数が存在する)
  - Proof ($P$ を、$\Lambda$ の部分集合 $S$ とその上の選択関数 $f \colon S \to \bigcup A_\alpha$ の組 $(S, f)$ 全体とし、順序を $(S_1, f_1) \le (S_2, f_2) \iff S_1 \subset S_2 \text{ かつ } f_2|_{S_1} = f_1$ で定める)
  - Example 6.2-4 (延長の様子：$\Lambda = \{1, 2\}$、$A_1 = \{a, b\}$、$A_2 = \{c\}$ のとき、 $(\emptyset, \emptyset) \le (\{1\}, 1 \mapsto a) \le (\{1, 2\}, (1 \mapsto a, 2 \mapsto c))$ は $P$ の鎖であり、最後の元が極大元である。部分選択関数が1ステップずつ延長されていく)
  - Remark (ヒルベルトの嘆きとツォルンの魔法：ツォルンの補題は、「極大元の存在」を保証してくれますが、「それが具体的にどのような形をしているか」までは教えてくれません。このため、存在することは分かっているのに具体例が一つも挙げられない、といった奇妙な状況（基底の存在など）がしばしば発生します)

### §6.3 整列定理
**内容:** 任意の集合が整列可能であることの主張と選択公理との同値性

- **1. 整列定理の主張**
  - Theorem 6.3-1 (ツェルメロの整列定理：任意の集合 $A$ に対して、 $A$ を整列集合にするような全順序関係 $\leq$ が存在する)
  - Proof (選択関数 $\Phi \colon \mathcal{P}(A) \setminus \{\emptyset\} \to A$ をとる（選択公理）)
  - Example 6.3-1 (整数の整列順序：$\mathbb{Z}$ の通常の順序は、$\{\dots, -2, -1\}$ に最小元がないので整列順序でない。しかし、$0 \prec 1 \prec -1 \prec 2 \prec -2 \prec \cdots$ と並べ替えた順序は、$\mathbb{N}$ との全単射を通じて $\mathbb{N}$ の順序と同じになり、整列順序である。有限集合は任意の全順序が整列順序である)

- **2. 直感とのギャップ：実数は並べられるか？**
  - Remark (構成できない順序：実数の通常の順序（$<$）では、開区間 $(0, 1)$ に最小元がないため、整列順序ではありません。整列定理は、「通常の順序とは全く別の、非常に複雑で人工的な順序を定義すれば、実数集合のどの部分集合にも最小元が存在するようにできる」と教えてくれます)

### §6.4 3命題の同値性
**内容:** 選択公理、ツォルンの補題、整列定理の同値性の流れ

- **1. 3命題の同値性**
  - Theorem 6.4-1 (同値性の定理：以下の3つの主張は、ZF公理系の下で互いに同値である。選択公理 (Axiom of Choice)；ツォルンの補題 (Zorn's Lemma)；整列定理 (Well-ordering Theorem))
  - Proof ((1) $\Rightarrow$ (3)：選択公理を認めると、Theorem 6.3-1 の証明により、任意の集合は整列できる（整列定理）。 (3) $\Rightarrow$ (2)：整列定理を認めると、Theorem 6.2-1 の証明により、帰納的順序集合は極大元をもつ（ツォルンの補題）)
  - Example 6.4-1 (可算集合における3命題：$A = \mathbb{N}$ では、通常の順序が整列順序であり（整列定理が具体的に成り立つ）、$\Phi(S) = \min S$ が選択関数を与える（選択公理が具体的に成り立つ）。選択公理と同値であるといっても、この場合は公理を用いずに実現できる。非自明なのは、$\mathbb{R}$ や任意の集合のような、具体的な選び方・順序が与えられない場合である)

- **2. 選択公理がもたらす「光」と「影」**
  - Remark (選択公理の光と影：選択公理を認めることで、数学は飛躍的に豊かになりました。「任意のベクトル空間は基底を持つ」「任意の可換環は極大イデアルを持つ」「コンパクト空間の直積はコンパクトである（チコノフの定理）」など、現代数学の「当たり前」が支えられています)
