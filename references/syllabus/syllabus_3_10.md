# 3-10: 体論I

**前提科目:** 2-1（線形代数学II）、3-8（群論II）、3-9（環論）

---

## Chapter 1: 体の拡大の基本
**テーマ:** 拡大次数、代数的元、最小多項式と、定規とコンパスによる作図

### §1.1 拡大体と拡大次数
**内容:** 体の拡大をベクトル空間として捉え、拡大次数とその乗法性（連鎖律）を調べる

- **1. 体の拡大と生成される部分体**
  - Definition 1.1-1 (体の拡大：体 $K$ が体 $F$ を部分体として含むとき、$K/F$ を体の拡大（field extension）、$K$ を $F$ の拡大体という；記号 $K/F$ は商を表さない)
  - Example 1.1-1 (体の拡大の例：$\mathbb{R}/\mathbb{Q}$、$\mathbb{C}/\mathbb{R}$ は体の拡大；$\mathbb{Q}(\sqrt{2}) = \{a + b\sqrt{2}\}$ が逆元について閉じていることを $(a + b\sqrt{2})^{-1} = (a - b\sqrt{2})/(a^2 - 2b^2)$ で確認)
  - Definition 1.1-2 (生成される部分体と単拡大：$K/F$ と $\alpha_1, \ldots, \alpha_n \in K$ に対し、$F$ と $\alpha_i$ を含む $K$ の最小の部分体 $F(\alpha_1, \ldots, \alpha_n)$ と、最小の部分環 $F[\alpha_1, \ldots, \alpha_n]$；1 個の元で生成される拡大 $F(\alpha)$ を単拡大（simple extension）という)
  - Example 1.1-2 (添加した体と環：$\mathbb{Q}(i) = \{a + bi\}$、$\mathbb{Q}(\sqrt{2}, \sqrt{3})$ の元の形；$\mathbb{Q}[\pi]$ は体でないので $\mathbb{Q}[\pi] \neq \mathbb{Q}(\pi)$)
  - Remark (体の拡大とベクトル空間：$K$ は $F$-ベクトル空間とみなせ、線形代数の道具がそのまま使える)

- **2. 拡大次数と連鎖律**
  - Definition 1.1-3 (拡大次数：$K$ の $F$-ベクトル空間としての次元 $[K : F] = \dim_F K$；有限なとき有限次拡大、無限なとき無限次拡大)
  - Example 1.1-3 (拡大次数の計算：$[\mathbb{C} : \mathbb{R}] = 2$；$\sqrt{2}$ の無理性から $\{1, \sqrt{2}\}$ が一次独立で $[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2$；$\mathbb{R}$ は非可算なので $[\mathbb{R} : \mathbb{Q}] = \infty$)
  - Theorem 1.1-1 (連鎖律：体の塔 $F \subset K \subset L$ について $[L : F] = [L : K][K : F]$)
  - Proof ($K/F$ の基底 $\{e_i\}$ と $L/K$ の基底 $\{f_j\}$ から作った $\{e_i f_j\}$ が $L/F$ の基底になることを、生成性と一次独立性に分けて示す；無限の場合も扱う)
  - Example 1.1-4 ($[\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}] = 4$：$\sqrt{3} \notin \mathbb{Q}(\sqrt{2})$ を係数比較で示し、$[\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}] = 4$、基底 $\{1, \sqrt{2}, \sqrt{3}, \sqrt{6}\}$ を得る計算)
  - Corollary 1.1-1 (中間体の次数：有限次拡大 $K/F$ の中間体 $E$ について $[E : F]$ は $[K : F]$ を割り切る；$[K : F]$ が素数なら中間体は $F$ と $K$ に限る)
  - Proof (連鎖律と、$[E : F] = 1$ なら $E = F$ であること)
  - Example 1.1-5 ($\mathbb{C}/\mathbb{R}$ の生成元：$[\mathbb{C} : \mathbb{R}] = 2$ より、$z \in \mathbb{C} \setminus \mathbb{R}$ はどれも $\mathbb{R}(z) = \mathbb{C}$ を満たすことの確認)

### §1.2 代数的元と超越的元
**内容:** 代数的元と超越的元の区別、超越数の存在、代数拡大

- **1. 代数的元と超越的元**
  - Definition 1.2-1 (代数的元と超越的元：$\alpha \in K$ が $0$ でない $f \in F[x]$ の根であるとき $F$ 上代数的（algebraic）、そうでないとき超越的（transcendental）という；$\mathbb{Q}$ 上代数的な複素数を代数的数、超越的な複素数を超越数という)
  - Example 1.2-1 (代数的数と超越数：$\sqrt{2}$、$i$、$\sqrt[3]{2}$、$\sqrt{2} + \sqrt{3}$（$x^4 - 10x^2 + 1$ の根になる計算）は代数的数；$\pi$ と $e$ は超越数であることが知られている)
  - Proposition 1.2-1 (超越的元が生成する体：$\alpha$ が $F$ 上超越的なら、代入写像 $F[x] \to F[\alpha]$ は同型で、$F(\alpha)$ は有理関数体 $F(x)$ と同型；特に $[F(\alpha) : F] = \infty$)
  - Proof (核が $0$ であることから単射；商体の普遍性（3-9 環論 Theorem 4.3-2）で $F(x)$ に延長する)
  - Example 1.2-2 ($\mathbb{Q}(\pi)$ の構造：$\mathbb{Q}(\pi) \cong \mathbb{Q}(x)$；$1, \pi, \pi^2, \ldots$ が $\mathbb{Q}$ 上一次独立であること)
  - Proposition 1.2-2 (代数的数の可算性：代数的数全体は可算集合であり、特に超越数が存在する)
  - Proof (整数係数多項式の集合が可算で、各多項式の根は有限個；$\mathbb{C}$ は非可算)
  - Example 1.2-3 (有理関数体の元：有理関数体 $F(t)$ で $t$ と $t^2$ は $F$ 上超越的であり、$t$ は $F(t^2)$ 上代数的（$x^2 - t^2$ の根）であることの確認)

- **2. 代数拡大**
  - Definition 1.2-2 (代数拡大：$K$ のすべての元が $F$ 上代数的であるとき $K/F$ を代数拡大（algebraic extension）という)
  - Example 1.2-4 (代数拡大と超越拡大：$\mathbb{C}/\mathbb{R}$ は代数拡大（$z$ は $x^2 - 2(\mathrm{Re}\,z)x + |z|^2$ の根）；$\mathbb{R}/\mathbb{Q}$ は代数拡大でない)
  - Theorem 1.2-1 (有限次拡大は代数拡大：$[K : F] = n < \infty$ なら $K$ の各元は次数 $n$ 以下の多項式の根)
  - Proof ($1, \alpha, \ldots, \alpha^n$ は $n + 1$ 個なので一次従属であり、その一次関係が零化多項式を与える)
  - Example 1.2-5 ($\sqrt{2} + \sqrt{6}$ の零化多項式：$[\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}] = 4$ より、$\sqrt{6} + \sqrt{2}$ などの元が次数 4 以下の多項式の根であることの確認)
  - Remark (逆は成り立たない：代数的数全体 $\overline{\mathbb{Q}}$ は $\mathbb{Q}$ の無限次の代数拡大であること（§1.3、§3.3）)

### §1.3 最小多項式
**内容:** 最小多項式の存在・一意性・既約性と、単拡大の構造

- **1. 最小多項式の定義と特徴づけ**
  - Definition 1.3-1 (最小多項式：$F$ 上代数的な $\alpha$ を根にもつモニック多項式のうち次数最小のもの；$\mathrm{min}_F(\alpha)$、$\mathrm{Irr}(\alpha, F)$ と書く；差をとると次数が下がることから一意的)
  - Example 1.3-1 (最小多項式と基礎体：$\mathrm{min}_\mathbb{Q}(\sqrt{2}) = x^2 - 2$；$i$ の最小多項式は $\mathbb{Q}$ 上 $x^2 + 1$、$\mathbb{C}$ 上 $x - i$ で、基礎体によって変わること)
  - Theorem 1.3-1 (最小多項式の特徴づけ：$m = \mathrm{min}_F(\alpha)$ について、(1) $m$ は既約、(2) $f(\alpha) = 0 \iff m \mid f$、(3) $\alpha$ を根にもつモニック既約多項式は $m$ に限る)
  - Proof (代入写像の核は $F[x]$ のイデアルで、3-9 環論の除法の原理より $m$ で生成される；既約性は $K$ が整域であることから従う)
  - Example 1.3-2 (既約性による最小多項式の決定：$x^3 - 2$ はアイゼンシュタインの判定法で既約なので $\mathrm{min}_\mathbb{Q}(\sqrt[3]{2}) = x^3 - 2$；$\zeta = e^{2\pi i/3}$ の最小多項式は $x^2 + x + 1$ であり $x^3 - 1$ ではないこと)

- **2. 単拡大の構造**
  - Theorem 1.3-2 (単拡大の構造：$\alpha$ が $F$ 上代数的で $n = \deg \mathrm{min}_F(\alpha)$ なら、$F[x]/(m) \cong F[\alpha] = F(\alpha)$ であり、$1, \alpha, \ldots, \alpha^{n-1}$ が $F$-基底；特に $[F(\alpha) : F] = n$)
  - Proof (第一同型定理；$(m)$ は極大イデアルなので $F[\alpha]$ は体；除法の原理で基底を得る)
  - Example 1.3-3 ($\mathbb{Q}(\sqrt[3]{2})$ での逆元：$\mathbb{Q}(\sqrt[3]{2})$ で $(1 + \sqrt[3]{2})^{-1} = (1 - \sqrt[3]{2} + \sqrt[3]{4})/3$ を、$x^3 + 1 = (x + 1)(x^2 - x + 1)$ から求める計算)
  - Proposition 1.3-1 (クロネッカーの構成：$p \in F[x]$ が既約なら、$K = F[x]/(p)$ は $F$ の拡大体で、$x$ の剰余類 $\bar{x}$ は $p$ の根；$[K : F] = \deg p$)
  - Proof ($(p)$ が極大イデアルであること（3-9 環論）と、$F \to K$ の単射性)
  - Example 1.3-4 (クロネッカーの構成の例：$\mathbb{R}[x]/(x^2 + 1) \cong \mathbb{C}$；$\mathbb{F}_2[x]/(x^2 + x + 1)$ が 4 元からなる体であることの確認)
  - Corollary 1.3-1 (有限生成な代数拡大：$\alpha_1, \ldots, \alpha_n$ が $F$ 上代数的なら $[F(\alpha_1, \ldots, \alpha_n) : F] < \infty$；$K$ の中で $F$ 上代数的な元全体は部分体をなす)
  - Proof (連鎖律と Theorem 1.3-2 を繰り返し使う；$\alpha \pm \beta$、$\alpha\beta$、$\alpha^{-1}$ は有限次拡大 $F(\alpha, \beta)$ に属する)
  - Example 1.3-5 ($\sqrt{2} + \sqrt{3}$ の最小多項式：$(\sqrt{2} + \sqrt{3})^{-1} = \sqrt{3} - \sqrt{2}$ から $\mathbb{Q}(\sqrt{2} + \sqrt{3}) = \mathbb{Q}(\sqrt{2}, \sqrt{3})$ を示し、$x^4 - 10x^2 + 1$ が既約であることを導く)
  - Remark (同じ最小多項式をもつ元：$\alpha, \beta$ の最小多項式が等しければ $F(\alpha) \cong F(\beta)$；この同型は §3.1 で同型の延長として一般化され、ガロア群の基礎になる)

### §1.4 作図可能数
**内容:** 定規とコンパスによる作図を体の拡大の言葉で捉え、古典的な作図問題の不可能性を示す

- **1. 作図可能数の体**
  - Definition 1.4-1 (作図可能数：平面を $\mathbb{C}$ と同一視し、$0, 1$ から始めて、既知の 2 点を通る直線と、既知の点を中心とし既知の点を通る円の交点を加える操作を有限回繰り返して得られる点を作図可能数（constructible number）という；その全体を $\mathcal{C}$ と書く)
  - Example 1.4-1 (基本的な作図：垂直二等分線の作図により $i$、$\sqrt{2}$（単位正方形の対角線）、$(1 + i)/2$ が作図可能であることの確認)
  - Proposition 1.4-1 (作図可能数の性質：(1) $z \in \mathcal{C}$ と $\mathrm{Re}\,z, \mathrm{Im}\,z \in \mathcal{C}$ は同値；(2) $\mathcal{C}$ は $\mathbb{C}$ の部分体であり、複素共役で閉じている；(3) $\mathcal{C}$ は平方根をとる操作で閉じている)
  - Proof (垂線の作図で実部・虚部に帰着；平行線と相似三角形による積と逆数；直径 $1 + a$ の円による正の実数 $a$ の平方根；複素数の平方根は実部と虚部の公式で実数の平方根に帰着する)
  - Example 1.4-2 (平方根の入れ子と正五角形：$\sqrt{1 + \sqrt{2}}$ と $\cos(2\pi/5) = (\sqrt{5} - 1)/4$ が作図可能であることの確認)

- **2. 作図可能性の必要条件と古典的作図問題**
  - Theorem 1.4-1 (作図可能性の必要条件：$z \in \mathcal{C}$ なら $z$ は $\mathbb{Q}$ 上代数的で、$[\mathbb{Q}(z) : \mathbb{Q}]$ は $2$ の冪)
  - Proof (作図した点の座標を順に添加した実数体の塔で、直線と円の方程式から各段の次数が $1$ か $2$ になることを示し、連鎖律と Corollary 1.1-1 を使う)
  - Example 1.4-3 (立方倍積問題：$[\mathbb{Q}(\sqrt[3]{2}) : \mathbb{Q}] = 3$ なので $\sqrt[3]{2}$ は作図できない)
  - Example 1.4-4 (角の三等分問題：三倍角の公式から $\cos 20^\circ$ は $8x^3 - 6x - 1$ の根；$y = 2x$ とおいた $y^3 - 3y - 1$ は有理根をもたず既約なので、$60^\circ$ は三等分できない)
  - Remark (逆は成り立たない・円積問題：次数が $2$ の冪でも作図できない数がある；正確な特徴づけは §6.3 でガロア理論を使って与える；$\pi$ の超越性から円積問題も不可能)

---

## Chapter 2: 分離拡大
**テーマ:** 重根の判定、分離性、完全体と原始元定理

### §2.1 形式的微分と重根
**内容:** 多項式の形式的微分を定義し、重根の有無を微分との共通因子で判定する

- **1. 形式的微分**
  - Definition 2.1-1 (形式的微分：$f = \sum a_k x^k \in F[x]$ に対し $f' = \sum k a_k x^{k-1}$ と定める；極限を使わない代数的な定義)
  - Example 2.1-1 (形式的微分の計算：$(x^3 + 2x)' = 3x^2 + 2$ の計算；$\mathbb{F}_p[x]$ で $(x^p)' = p x^{p-1} = 0$ となり、定数でない多項式の微分が $0$ になりうること)
  - Proposition 2.1-1 (形式的微分の性質：線形性、ライプニッツ則 $(fg)' = f'g + fg'$、$(f^n)' = n f^{n-1} f'$)
  - Proof (線形性から単項式どうしの積に帰着し、$x^{k+l}$ で確認する；冪は帰納法)
  - Example 2.1-2 (重根をもつ多項式の微分：$f = (x - a)^2 g$ なら $f' = (x - a)(2g + (x - a)g')$ となり、$f'(a) = 0$ であることの計算)

- **2. 重根の判定**
  - Definition 2.1-2 (重根と重複度：$f \in F[x]$ の根 $\alpha \in K$ について、$(x - \alpha)^2 \mid f$ となる $\alpha$ を重根（multiple root）、そうでない根を単根という；$(x - \alpha)^m \mid f$ となる最大の $m$ を重複度という)
  - Example 2.1-3 (重複度の計算：$x^3 - 3x + 2 = (x - 1)^2(x + 2)$ で $1$ は重複度 2 の重根、$-2$ は単根であることの確認)
  - Theorem 2.1-1 (重根の判定：(1) $\alpha$ が $f$ の重根 $\iff f(\alpha) = f'(\alpha) = 0$；(2) $f$ がどの拡大体でも重根をもたない $\iff \gcd(f, f') = 1$)
  - Proof ((1) は Example 2.1-2 の計算；(2) は gcd がベズーの等式で表されて拡大体でも変わらないこと（3-9 環論 Theorem 6.4-1）と、クロネッカーの構成（Proposition 1.3-1）による)
  - Example 2.1-4 ($x^n - 1$ の重根：$\mathrm{char}\,F \nmid n$ なら $x^n - 1$ は重根をもたない（$\gcd(x^n - 1, nx^{n-1}) = 1$）；$\mathbb{F}_p$ 上では $x^p - 1 = (x - 1)^p$)
  - Corollary 2.1-1 (既約多項式の重根：既約な $f \in F[x]$ が重根をもつ $\iff f' = 0$)
  - Proof ($\gcd(f, f')$ は $f$ の約数なので、既約性から $1$ か $f$；$\deg f' < \deg f$ より $f \mid f'$ は $f' = 0$ を意味する)
  - Example 2.1-5 ($\mathbb{F}_p(t)$ 上の $x^p - t$：アイゼンシュタインの判定法で既約、微分は $0$；根 $\beta$ について $x^p - t = (x - \beta)^p$ となり根が 1 つしかないこと)
  - Remark (微分が $0$ になる多項式：標数 $0$ では定数のみ；標数 $p$ では $f(x) = g(x^p)$ の形のものに限る)

### §2.2 分離多項式と分離拡大
**内容:** 分離多項式と分離拡大を定義し、標数による違いと、中間体への遺伝を調べる

- **1. 分離多項式**
  - Definition 2.2-1 (分離多項式：$f \in F[x]$ がどの拡大体でも重根をもたないとき分離的（separable）という；$\gcd(f, f') = 1$ と同値)
  - Example 2.2-1 (分離多項式とそうでない多項式：$x^2 - 2 \in \mathbb{Q}[x]$ は分離的；$(x - 1)^2$ は分離的でない；$\mathbb{F}_2$ 上の $x^2 + x + 1$ は分離的、$\mathbb{F}_2(t)$ 上の $x^2 + t$ は分離的でない)
  - Proposition 2.2-1 (既約多項式の分離性：(1) 標数 $0$ の体上の既約多項式はすべて分離的；(2) 標数 $p$ の体上の既約多項式 $f$ が分離的でない $\iff$ ある $g$ で $f(x) = g(x^p)$)
  - Proof (Corollary 2.1-1 と、$f' = 0$ の係数ごとの条件 $k a_k = 0$)
  - Example 2.2-2 (標数 $p$ の多項式の分離性：$\mathbb{F}_3(t)$ 上の $x^6 + t x^3 + t$ はアイゼンシュタインの判定法で既約かつ $g(x^3)$ の形なので分離的でないこと；$\mathbb{F}_p$ 上の $x^p - x - 1$ は $f' = -1$ なので分離的)

- **2. 分離拡大**
  - Definition 2.2-2 (分離的な元と分離拡大：代数的な $\alpha$ の最小多項式が分離的なとき $\alpha$ を分離的な元という；代数拡大 $K/F$ のすべての元が分離的なとき分離拡大（separable extension）という)
  - Example 2.2-3 (分離拡大と非分離拡大：標数 $0$ の代数拡大はすべて分離拡大；$\mathbb{F}_p(t^{1/p}) / \mathbb{F}_p(t)$ は分離拡大でない)
  - Proposition 2.2-2 (中間体への遺伝：$K/F$ が分離拡大で $E$ が中間体なら、$K/E$ と $E/F$ も分離拡大)
  - Proof ($\alpha$ の $E$ 上の最小多項式は $F$ 上の最小多項式を割り切るので重根をもたない)
  - Example 2.2-4 (基礎体を広げたときの最小多項式：$\mathbb{Q}(\sqrt{2}, \sqrt{3})/\mathbb{Q}(\sqrt{2})$ の分離性；$\sqrt{3}$ の最小多項式が $x^2 - 3$ のまま変わらないことの確認)
  - Remark (分離性の推移性：$K/E$ と $E/F$ が分離的なら $K/F$ も分離的；証明には分離次数が必要で 4-11 体論II で扱う；本コースでは使わない)

### §2.3 完全体
**内容:** フロベニウス写像を導入し、すべての代数拡大が分離的になる体を特徴づける

- **1. フロベニウス写像**
  - Proposition 2.3-1 (標数 $p$ の二項定理：標数 $p$ の可換環で $(a + b)^p = a^p + b^p$)
  - Proof ($0 < k < p$ のとき二項係数 $\binom{p}{k}$ は $p$ で割り切れる)
  - Example 2.3-1 (二項係数の消滅：$\mathbb{F}_3$ 上で $(x + 1)^3 = x^3 + 1$ を展開して確認；$\mathbb{F}_p$ で $(a + b)^p = a + b$ とフェルマーの小定理の整合)
  - Definition 2.3-1 (フロベニウス写像：標数 $p$ の体 $F$ 上の写像 $\mathrm{Frob}(a) = a^p$；単射な環準同型；$F^p = \{a^p \mid a \in F\}$ と書く)
  - Example 2.3-2 (フロベニウス写像の像：$\mathbb{F}_p$ 上のフロベニウス写像は恒等写像；$\mathbb{F}_p(t)$ では像が $\mathbb{F}_p(t^p)$ で全射でないこと)

- **2. 完全体**
  - Definition 2.3-2 (完全体：$F$ 上の既約多項式がすべて分離的であるとき、$F$ を完全体（perfect field）という；$F$ のすべての代数拡大が分離拡大であることと同値)
  - Example 2.3-3 (完全体と不完全体：$\mathbb{Q}$、$\mathbb{R}$、$\mathbb{C}$ は完全体；$\mathbb{F}_p(t)$ は $x^p - t$ により完全体でない)
  - Theorem 2.3-1 (完全体の判定：標数 $0$ の体は完全体；標数 $p$ の体 $F$ が完全体 $\iff$ フロベニウス写像が全射（$F^p = F$）)
  - Proof (Proposition 2.2-1；$F^p = F$ なら $g(x^p) = h(x)^p$ と書けて可約；逆に $a \notin F^p$ なら $x^p - a$ が既約で分離的でない)
  - Example 2.3-4 ($\mathbb{F}_2(t)$ 上の $x^2 - t$：$\mathbb{F}_2(t)$ で $x^2 - t$ の既約性を、根 $\sqrt{t} \notin \mathbb{F}_2(t)$ から確認)
  - Corollary 2.3-1 (有限体は完全体：有限体ではフロベニウス写像が単射なので全射)
  - Proof (有限集合の単射は全射)
  - Example 2.3-5 ($\mathbb{F}_4$ のフロベニウス写像：$\mathbb{F}_4 = \{0, 1, \omega, \omega^2\}$ でフロベニウス写像が $\omega \leftrightarrow \omega^2$ を入れ替える全単射であることの確認)
  - Remark (不完全体と非分離拡大：不完全体上では非分離拡大や純非分離拡大が現れる；その構造は 4-11 体論II で扱う)

### §2.4 原始元定理
**内容:** 有限次分離拡大が 1 つの元で生成されることを示し、成り立たない例を調べる

- **1. 原始元定理**
  - Definition 2.4-1 (原始元：$K = F(\gamma)$ となる $\gamma \in K$ を $K/F$ の原始元（primitive element）という)
  - Example 2.4-1 ($\mathbb{Q}(\sqrt{2}, \sqrt{3})$ の原始元：$\sqrt{2} + \sqrt{3}$ は $\mathbb{Q}(\sqrt{2}, \sqrt{3})/\mathbb{Q}$ の原始元（Example 1.3-5）；$\sqrt{2}$ は原始元でない)
  - Theorem 2.4-1 (原始元定理：$K/F$ が有限次拡大で $K = F(\alpha, \beta)$、$\beta$ が $F$ 上分離的とする；$F$ が無限体なら、有限個を除くすべての $c \in F$ について $K = F(\alpha + c\beta)$)
  - Proof ($\gamma = \alpha + c\beta$ について、$g(x) = f(\gamma - cx)$ と $\beta$ の最小多項式 $h$ の共通根が $\beta$ だけになるように $c$ を選ぶ；$\gcd$ は $F(\gamma)$ 上で計算でき $x - \beta$ に等しい)
  - Example 2.4-2 ($\mathbb{Q}(\sqrt{2}, i)$ の原始元：$\mathbb{Q}(\sqrt{2}, i) = \mathbb{Q}(\sqrt{2} + i)$；$\sqrt{2} + i$ の最小多項式 $x^4 - 2x^2 + 9$ の計算)
  - Corollary 2.4-1 (有限次分離拡大は単拡大：有限次分離拡大 $K/F$ は原始元をもつ)
  - Proof ($F$ が無限体なら定理を繰り返し使う；有限体なら $K^\times$ が巡回群（3-9 環論 Corollary 11.4-2）なので生成元が原始元)
  - Example 2.4-3 (原始元の選び方：$\mathbb{Q}(\sqrt[3]{2}, \omega) = \mathbb{Q}(\sqrt[3]{2} + \omega)$（$\omega = e^{2\pi i/3}$）；$\mathbb{F}_8 = \mathbb{F}_2(\alpha)$（$\alpha^3 = \alpha + 1$）)

- **2. 中間体の個数と原始元**
  - Proposition 2.4-1 (中間体が有限個なら単拡大：$F$ が無限体で、有限次拡大 $K/F$ の中間体が有限個なら、$K/F$ は原始元をもつ)
  - Proof ($F(\alpha + c\beta)$（$c \in F$）は有限個の中間体のどれかなので、$c \neq c'$ で一致するものがあり、そこから $\alpha, \beta$ が属することを導く)
  - Example 2.4-4 (原始元をもたない拡大：$K = \mathbb{F}_p(s, t)$、$F = \mathbb{F}_p(s^p, t^p)$：$[K : F] = p^2$ だが、すべての $\gamma \in K$ が $\gamma^p \in F$ を満たし $[F(\gamma) : F] \leq p$ なので原始元がない)
  - Remark (シュタイニッツの定理：有限次拡大が原始元をもつことと中間体が有限個であることは同値；分離拡大の中間体が有限個であることはガロア理論（§5.3）から従う)

---

## Chapter 3: 分解体と正規拡大
**テーマ:** 多項式の根をすべて含む最小の体、正規性、代数閉包

### §3.1 分解体の存在と一意性
**内容:** 分解体を構成し、同型の延長によって一意性と延長の個数を調べる

- **1. 分解体の存在**
  - Definition 3.1-1 (分解体：$f \in F[x]$（$\deg f \geq 1$）について、$f$ が $K[x]$ で 1 次式の積に分解し、$K$ が $F$ と $f$ の根で生成されるとき、$K$ を $f$ の $F$ 上の分解体（splitting field）という)
  - Example 3.1-1 (分解体の例：$x^2 - 2$ の分解体は $\mathbb{Q}(\sqrt{2})$；$x^3 - 2$ の分解体は $\mathbb{Q}(\sqrt[3]{2}, \omega)$ で次数 6)
  - Theorem 3.1-1 (分解体の存在：$\deg f = n \geq 1$ の $f \in F[x]$ は分解体 $K$ をもち、$[K : F] \leq n!$)
  - Proof (クロネッカーの構成（Proposition 1.3-1）で既約因子の根を 1 つ添加し、$n$ についての帰納法)
  - Example 3.1-2 ($x^4 + 1$ の分解体：$x^4 + 1$ の $\mathbb{Q}$ 上の分解体は $\mathbb{Q}(\zeta_8) = \mathbb{Q}(\sqrt{2}, i)$ で次数 4；上界 $4! = 24$ より小さいこと)

- **2. 同型の延長と一意性**
  - Lemma 3.1-1 (単拡大での同型の延長：体の同型 $\sigma : F \to F'$、既約な $p \in F[x]$、$p$ の根 $\alpha$、$\sigma p$ の根 $\alpha'$ について、$\alpha \mapsto \alpha'$ となる $\sigma$ の延長 $F(\alpha) \to F'(\alpha')$ がただ 1 つある)
  - Proof ($F[x]/(p) \cong F'[x]/(\sigma p)$ と Theorem 1.3-2 を合成する)
  - Example 3.1-3 ($\mathbb{Q}(\sqrt[3]{2}) \cong \mathbb{Q}(\omega\sqrt[3]{2})$：$\mathbb{Q}(\sqrt[3]{2}) \cong \mathbb{Q}(\omega\sqrt[3]{2})$（$\sqrt[3]{2} \mapsto \omega\sqrt[3]{2}$）；前者は実数体に含まれ後者は含まれないので、同型でも部分集合としては異なること)
  - Theorem 3.1-2 (分解体の一意性と延長の個数：$\sigma : F \to F'$ を同型、$K$、$K'$ をそれぞれ $f$、$\sigma f$ の分解体とする；$\sigma$ は同型 $K \to K'$ に延長でき、延長の個数は $[K : F]$ 以下で、$f$ が分離的なら $[K : F]$ に等しい)
  - Proof ($[K : F]$ についての帰納法；既約因子 $p$ の根 $\alpha$ の行き先は $\sigma p$ の根で、その個数は $\deg p$ 以下、分離的なら $\deg p$ 個；Lemma 3.1-1 で $F(\alpha)$ まで延長してから帰納法の仮定を使う)
  - Example 3.1-4 ($\mathbb{Q}(\sqrt{2}, \sqrt{3})$ の自己同型：$\mathbb{Q}(\sqrt{2}, \sqrt{3})$ の $\mathbb{Q}$ 上の自己同型は $\sqrt{2} \mapsto \pm\sqrt{2}$、$\sqrt{3} \mapsto \pm\sqrt{3}$ の 4 個で、$[\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}] = 4$ に等しいこと)
  - Remark (分解体の一意性と同型の非一意性：分解体は同型を除いて一意だが、同型の選び方は一意でない；この選び方の自由度がガロア群（第 5 章）である)

### §3.2 正規拡大の定義と判定
**内容:** 正規拡大を定義し、有限次の場合に分解体として特徴づける

- **1. 正規拡大と分解体**
  - Definition 3.2-1 (正規拡大：代数拡大 $K/F$ について、$K$ に根を 1 つもつ $F[x]$ の既約多項式がすべて $K[x]$ で 1 次式の積に分解するとき、正規拡大（normal extension）という)
  - Example 3.2-1 (正規拡大とそうでない拡大：$\mathbb{Q}(\sqrt{2})/\mathbb{Q}$ は正規（$x^2 - 2$ の根 $\pm\sqrt{2}$ を含む）；$\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}$ は虚根 $\omega\sqrt[3]{2}$ を含まないので正規でない)
  - Theorem 3.2-1 (正規性の判定：有限次拡大 $K/F$ が正規 $\iff$ $K$ はある $f \in F[x]$ の $F$ 上の分解体)
  - Proof ($\Rightarrow$ は生成元の最小多項式の積；$\Leftarrow$ は既約な $p$ の根 $\alpha \in K$ と別の根 $\beta$ について、Lemma 3.1-1 と Theorem 3.1-2 で $[K(\beta) : F] = [K : F]$ を導き $\beta \in K$ を示す)
  - Example 3.2-2 (分解体は正規拡大：$\mathbb{Q}(\sqrt[3]{2}, \omega)/\mathbb{Q}$ は $x^3 - 2$ の分解体なので正規；$\mathbb{F}_4/\mathbb{F}_2$ は $x^2 + x + 1$ の分解体なので正規)

- **2. 正規拡大の性質**
  - Proposition 3.2-1 (正規拡大の基本性質：(1) 次数 2 の拡大は正規；(2) $K/F$ が正規で $E$ が中間体なら $K/E$ は正規)
  - Proof ((1) 2 次の既約多項式は根を 1 つもてばもう 1 つの根も同じ体に入る；(2) $E$ 上の最小多項式は $F$ 上の最小多項式を割り切る)
  - Example 3.2-3 (正規性は推移的でない：$\mathbb{Q} \subset \mathbb{Q}(\sqrt{2}) \subset \mathbb{Q}(\sqrt[4]{2})$ の各段は次数 2 で正規だが、$\mathbb{Q}(\sqrt[4]{2})/\mathbb{Q}$ は $i\sqrt[4]{2}$ を含まないので正規でない)
  - Remark (正規閉包：有限次拡大 $K/F$ に対し、$K$ を含む最小の正規拡大（正規閉包）が存在する；生成元の最小多項式の積の分解体として作れる；詳しくは 4-11 体論II)

### §3.3 代数閉包
**内容:** 代数閉体を定義し、任意の体が同型を除いて一意な代数閉包をもつことを示す

- **1. 代数閉体**
  - Definition 3.3-1 (代数閉体：定数でない $F[x]$ の多項式がすべて $F$ に根をもつとき、$F$ を代数閉体（algebraically closed field）という)
  - Example 3.3-1 (代数閉体とそうでない体：$\mathbb{C}$ は代数閉体（代数学の基本定理、3-2 複素解析I）；$\mathbb{R}$ は $x^2 + 1$ により代数閉体でない；有限体 $F$ は $\prod_{a \in F}(x - a) + 1$ により代数閉体でない)
  - Proposition 3.3-1 (代数閉体の同値条件：次は同値；(1) $F$ は代数閉体、(2) $F[x]$ の定数でない多項式はすべて 1 次式の積、(3) $F$ 上の既約多項式は 1 次式のみ、(4) $F$ の代数拡大は $F$ 自身のみ)
  - Proof ((1)⇒(2) は因数定理と帰納法；(3)⇒(4) は最小多項式が 1 次であること；(4)⇒(1) はクロネッカーの構成)
  - Example 3.3-2 ($\overline{\mathbb{Q}}$ は代数閉体：代数的数全体 $\overline{\mathbb{Q}} \subset \mathbb{C}$ は代数閉体：$\overline{\mathbb{Q}}$ 上代数的な元は有限次の塔を経て $\mathbb{Q}$ 上代数的になる)

- **2. 代数閉包の存在と一意性**
  - Definition 3.3-2 (代数閉包：$F$ の代数拡大 $\overline{F}$ で代数閉体であるものを $F$ の代数閉包（algebraic closure）という)
  - Example 3.3-3 (代数閉包の例：$\mathbb{C}$ は $\mathbb{R}$ の代数閉包；$\overline{\mathbb{Q}}$ は $\mathbb{Q}$ の代数閉包；$\mathbb{C}$ は $\mathbb{Q}$ 上代数的でないので $\mathbb{Q}$ の代数閉包ではない)
  - Theorem 3.3-1 (代数閉包の存在と一意性：任意の体 $F$ は代数閉包をもち、2 つの代数閉包は $F$ 上同型)
  - Proof (概略：存在はすべての多項式の根を添加する多変数多項式環を極大イデアル（3-9 環論 Corollary 3.3-1）で割る構成を可算回繰り返す；一意性は部分的な埋め込みの族にツォルンの補題（3-9 環論 Theorem 3.3-1）を適用する)
  - Example 3.3-4 ($\mathbb{F}_p$ の代数閉包：$\overline{\mathbb{F}_p} = \bigcup_{n} \mathbb{F}_{p^{n!}}$ という記述（有限体の部分体構造は第 4 章）)
  - Remark (代数閉包と選択公理：存在と一意性の証明にはツォルンの補題が必要；同型は一意でなく、その自由度は無限次ガロア理論（4-11 体論II）で扱う)

---

## Chapter 4: 有限体（Galois Field）
**テーマ:** 有限体の位数、存在と一意性、部分体と自己同型

### §4.1 有限体の性質
**内容:** 有限体の標数と位数、乗法群の巡回性、フロベニウス自己同型

- **1. 素体と位数**
  - Definition 4.1-1 (素体：体 $F$ のすべての部分体の共通部分を素体（prime field）という；標数 $0$ なら $\mathbb{Q}$、標数 $p$ なら $\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$ と同型)
  - Example 4.1-1 (素体の例：$\mathbb{Q}(\sqrt{2})$ の素体は $\mathbb{Q}$；$\mathbb{F}_p(t)$ の素体は $\mathbb{F}_p$)
  - Proposition 4.1-1 (素体と有限体の位数：(1) 体の素体は、標数 $0$ なら $\mathbb{Q}$ と、標数 $p$ なら $\mathbb{F}_p$ と同型；(2) 有限体 $F$ の標数は素数 $p$ で、$|F| = p^n$（$n = [F : \mathbb{F}_p]$）)
  - Proof (環準同型 $\mathbb{Z} \to F$ の像と、その商体を考える（3-9 環論の標数と商体の普遍性）；標数 $0$ なら $\mathbb{Z}$ を含んで無限；$F$ は $\mathbb{F}_p$ 上の $n$ 次元ベクトル空間)
  - Example 4.1-2 ($\mathbb{F}_4$ の演算と位数 6 の体：$\mathbb{F}_4 = \mathbb{F}_2[x]/(x^2 + x + 1)$ の加法表と乗法表；位数 6 の体は存在しないこと)

- **2. 乗法群とフロベニウス自己同型**
  - Proposition 4.1-2 (有限体の乗法群：$|F| = q$ なら $F^\times$ は位数 $q - 1$ の巡回群で、すべての $a \in F$ が $a^q = a$ を満たす；$x^q - x = \prod_{a \in F}(x - a)$)
  - Proof (巡回性は 3-9 環論 Corollary 11.4-2；ラグランジュの定理で $a^{q-1} = 1$；$q$ 個の根をもつので因数定理で積に分解)
  - Example 4.1-3 (乗法群の生成元：$\mathbb{F}_7^\times$ の生成元 $3$ の冪の計算；$\mathbb{F}_4^\times = \{1, \omega, \omega^2\}$)
  - Proposition 4.1-3 (フロベニウス自己同型：$|F| = p^n$ のとき、フロベニウス写像 $\mathrm{Frob}$ は $F$ の自己同型で、位数は $n$)
  - Proof (Corollary 2.3-1 で全単射；$\mathrm{Frob}^k = \mathrm{id}$ なら $F$ の全元が $x^{p^k} - x$ の根なので $p^n \leq p^k$)
  - Example 4.1-4 ($\mathbb{F}_8$ のフロベニウス自己同型：$\mathbb{F}_8 = \mathbb{F}_2(\alpha)$（$\alpha^3 = \alpha + 1$）で $\alpha \mapsto \alpha^2 \mapsto \alpha^4 = \alpha^2 + \alpha \mapsto \alpha$ と位数 3 になることの計算)
  - Remark (有限体の記号と応用：$\mathbb{F}_q$、$\mathrm{GF}(q)$（ガロア体）と書く；誤り訂正符号や暗号への応用は 4-11 体論II)

### §4.2 有限体の存在と一意性
**内容:** 各素数冪 $q$ に対して位数 $q$ の有限体がただ 1 つ存在することを示す

- **1. 存在**
  - Theorem 4.2-1 (有限体の存在：素数 $p$ と $n \geq 1$ について、$q = p^n$ 個の元からなる体が存在する；$\mathbb{F}_p$ 上の $x^q - x$ の分解体がそれである)
  - Proof (分解体の中で $x^q - x$ の根全体はフロベニウスの冪の不動点として部分体をなし、$(x^q - x)' = -1$ より $q$ 個の相異なる根をもつ)
  - Example 4.2-1 (9 元体 $\mathbb{F}_3[x]/(x^2 + 1)$：$\mathbb{F}_9 = \mathbb{F}_3[x]/(x^2 + 1)$；$x^2 + 1$ が $\mathbb{F}_3$ に根をもたないことと、元 $1 + \bar{x}$ が乗法群の生成元であることの計算)
  - Definition 4.2-1 (有限体の記法：位数 $q$ の有限体を $\mathbb{F}_q$ または $\mathrm{GF}(q)$ と書く；Theorem 4.2-2 により同型を除いて一意なので記号が意味をもつ)
  - Example 4.2-2 ($\mathbb{F}_8$ の元の表示：$\mathbb{F}_2[x]/(x^3 + x + 1)$ は $\mathbb{F}_8$ の一つの実現であり、$\mathbb{F}_8$ の元は $a + b\alpha + c\alpha^2$ と書けること)

- **2. 一意性**
  - Theorem 4.2-2 (有限体の一意性：位数 $q$ の有限体はすべて同型)
  - Proof (位数 $q$ の体は $x^q - x$ の根全体であり、$\mathbb{F}_p$ 上の分解体なので Theorem 3.1-2 により同型)
  - Example 4.2-3 (2 つの 8 元体の同型：$\mathbb{F}_2[x]/(x^3 + x + 1) \cong \mathbb{F}_2[y]/(y^3 + y^2 + 1)$：$y \mapsto x + 1$ が同型を与えることの計算)
  - Proposition 4.2-1 (既約多項式の存在：任意の $n \geq 1$ について $\mathbb{F}_p$ 上の $n$ 次既約多項式が存在する)
  - Proof ($\mathbb{F}_{p^n}$ の原始元（乗法群の生成元）の最小多項式)
  - Example 4.2-4 ($\mathbb{F}_2$ 上の 2 次既約多項式：$\mathbb{F}_2$ 上の 2 次既約多項式は $x^2 + x + 1$ のみ；4 つの 2 次多項式を順に調べる)
  - Remark (具体的な実現の選び方：$\mathbb{F}_q$ の計算機上の実現は既約多項式の選び方によるが、どれを選んでも同型な体になる)

### §4.3 有限体の部分体構造
**内容:** 有限体の部分体を約数で分類し、既約多項式の分解と自己同型群を調べる

- **1. 部分体と既約多項式**
  - Theorem 4.3-1 (部分体の分類：$\mathbb{F}_{p^n}$ の部分体は、$n$ の各約数 $d$ について位数 $p^d$ のものがちょうど 1 つずつであり、それ以外にない)
  - Proof (連鎖律で $d \mid n$；逆に $d \mid n$ なら $x^{p^d} - x$ の根全体が位数 $p^d$ の部分体；一意性は根の個数)
  - Example 4.3-1 ($\mathbb{F}_{64}$ の部分体：$\mathbb{F}_{64}$ の部分体は $\mathbb{F}_2$、$\mathbb{F}_4$、$\mathbb{F}_8$、$\mathbb{F}_{64}$；$\mathbb{F}_4 \not\subset \mathbb{F}_8$)
  - Proposition 4.3-1 ($x^{q^n} - x$ の分解：$\mathbb{F}_q[x]$ で $x^{q^n} - x$ は、次数が $n$ を割り切るモニック既約多項式すべての積に等しい)
  - Proof (分離的なので重複因子がない；既約な $d$ 次多項式の根は $\mathbb{F}_{q^d}$ を生成し、$x^{q^n} - x$ を割り切る $\iff \mathbb{F}_{q^d} \subset \mathbb{F}_{q^n} \iff d \mid n$)
  - Example 4.3-2 ($\mathbb{F}_2$ 上での $x^8 - x$ の分解：$\mathbb{F}_2$ 上で $x^8 - x = x(x + 1)(x^3 + x + 1)(x^3 + x^2 + 1)$ の確認)

- **2. 自己同型群と既約多項式の個数**
  - Theorem 4.3-2 (有限体の自己同型群：$\mathbb{F}_{q^n}$ の $\mathbb{F}_q$ 上の自己同型全体は、$\varphi(a) = a^q$ で生成される位数 $n$ の巡回群)
  - Proof (Theorem 3.1-2 より自己同型は $n$ 個以下；$\varphi$ は $\mathbb{F}_q$ を固定し、位数 $n$ であることをフロベニウスと同様に示す)
  - Example 4.3-3 (自己同型群の例：$\mathbb{F}_4/\mathbb{F}_2$ の自己同型は恒等写像と $\omega \mapsto \omega^2$ の 2 個；$\mathbb{F}_{64}/\mathbb{F}_4$ の自己同型は $a \mapsto a^4$ で生成される位数 3 の巡回群)
  - Corollary 4.3-1 (既約多項式の個数：$\mathbb{F}_q$ 上の $d$ 次モニック既約多項式の個数を $N_d$ とすると $\sum_{d \mid n} d N_d = q^n$)
  - Proof (Proposition 4.3-1 の両辺の次数を比較する)
  - Example 4.3-4 ($\mathbb{F}_2$ 上の既約多項式の個数：$\mathbb{F}_2$ 上で $N_1 = 2$、$N_2 = 1$、$N_3 = 2$、$N_4 = 3$ の計算)
  - Remark (部分体の束と約数の束：$\mathbb{F}_{p^n}$ の部分体の包含関係は $n$ の約数の整除関係と一致し、巡回群の部分群の束とも一致する；これは第 5 章のガロア対応の最初の例である)

---

## Chapter 5: ガロア理論の基本定理
**テーマ:** ガロア拡大とガロア群、固定体、中間体と部分群の対応、ヒルベルトの定理90、正規基底定理

### §5.1 ガロア拡大の定義
**内容:** 拡大の自己同型群を導入し、自己同型が最大個数あるときをガロア拡大と定める

- **1. 拡大の自己同型群**
  - Definition 5.1-1 (拡大の自己同型群：$K/F$ について、$F$ の元を固定する $K$ の自己同型全体 $\mathrm{Aut}(K/F)$ は合成で群をなす)
  - Example 5.1-1 (自己同型群の計算：$\mathrm{Aut}(\mathbb{C}/\mathbb{R}) = \{\mathrm{id}, \text{複素共役}\}$；$\mathrm{Aut}(\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}) = \{\mathrm{id}\}$)
  - Proposition 5.1-1 (自己同型の基本性質：(1) $\sigma \in \mathrm{Aut}(K/F)$ は $f \in F[x]$ の $K$ 内の根を $f$ の根に移す；(2) $K = F(\alpha_1, \ldots, \alpha_n)$ なら $\sigma$ は $\alpha_i$ の行き先で決まる；(3) $K/F$ が有限次なら $|\mathrm{Aut}(K/F)| \leq [K : F]$)
  - Proof ((1) $f(\sigma\alpha) = \sigma(f(\alpha))$；(3) は $K$ を含む分解体を考えて Theorem 3.1-2 の帰納法を使う)
  - Example 5.1-2 ($\mathrm{Aut}(\mathbb{Q}(\sqrt{2}, \sqrt{3})/\mathbb{Q})$：$\mathrm{Aut}(\mathbb{Q}(\sqrt{2}, \sqrt{3})/\mathbb{Q})$ はクラインの四元群 $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ であることの計算)

- **2. ガロア拡大**
  - Definition 5.1-2 (ガロア拡大とガロア群：有限次拡大 $K/F$ で $|\mathrm{Aut}(K/F)| = [K : F]$ となるものをガロア拡大（Galois extension）といい、$\mathrm{Gal}(K/F) = \mathrm{Aut}(K/F)$ をガロア群という)
  - Example 5.1-3 (ガロア拡大とそうでない拡大：$\mathbb{Q}(\sqrt{2})/\mathbb{Q}$ と $\mathbb{C}/\mathbb{R}$ はガロア拡大；$\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}$ は $1 < 3$ なのでガロア拡大でない)
  - Proposition 5.1-2 (分離多項式の分解体はガロア拡大：$K$ が分離的な $f \in F[x]$ の分解体なら $K/F$ はガロア拡大)
  - Proof (Theorem 3.1-2 を $\sigma = \mathrm{id}$ に適用すると、$K$ の $F$ 上の自己同型がちょうど $[K : F]$ 個)
  - Example 5.1-4 ($x^3 - 2$ のガロア群：$\mathrm{Gal}(\mathbb{Q}(\sqrt[3]{2}, \omega)/\mathbb{Q}) \cong S_3$：位数 6 で 3 つの根に忠実に作用する)
  - Remark (根の置換としてのガロア群：$f$ の根 $\alpha_1, \ldots, \alpha_n$ への作用によりガロア群は $S_n$ の部分群とみなせる；これがガロアの元々の見方である)

### §5.2 固定体とアルティンの定理
**内容:** 自己同型群の固定体を定義し、アルティンの定理によりガロア拡大を特徴づける

- **1. 固定体とアルティンの定理**
  - Definition 5.2-1 (固定体：$K$ の自己同型の集合 $H$ に対し、$K^H = \{a \in K \mid \sigma(a) = a \ (\sigma \in H)\}$ を $H$ の固定体（fixed field）という)
  - Example 5.2-1 (固定体の計算：$\mathbb{C}$ の複素共役による固定体は $\mathbb{R}$；$\mathbb{Q}(\sqrt{2}, \sqrt{3})$ で $\sqrt{2} \mapsto -\sqrt{2}$、$\sqrt{3} \mapsto \sqrt{3}$ となる自己同型の固定体は $\mathbb{Q}(\sqrt{3})$)
  - Lemma 5.2-1 (デデキントの補題：群 $G$ から体 $K^\times$ への相異なる準同型 $\chi_1, \ldots, \chi_n$ は $K$ 上一次独立)
  - Proof (最短の一次関係をとり、$\chi_1 \neq \chi_2$ となる元でずらして差をとると、より短い関係が得られる)
  - Example 5.2-2 (デデキントの補題とヴァンデルモンド行列式：$\mathbb{Z} \to \mathbb{C}^\times$、$k \mapsto a^k$（$a$ は相異なる）の一次独立性がヴァンデルモンド行列式の非零性と同じ内容であること)
  - Theorem 5.2-1 (アルティンの定理：$H$ を体 $K$ の自己同型からなる有限群とすると、$[K : K^H] = |H|$ で、$\mathrm{Aut}(K/K^H) = H$)
  - Proof ($|H| = n$ として $n + 1$ 個の元が $K^H$ 上一次従属であることを連立一次方程式の最短解で示し、$[K : K^H] \geq n$ と $\mathrm{Aut}(K/K^H) = H$ は Proposition 5.1-1 (3) から導く)
  - Example 5.2-3 (有理関数体の固定体：$K = \mathbb{C}(t)$、$H = \{t \mapsto t, t \mapsto -t\}$ の固定体が $\mathbb{C}(t^2)$ で、$[\mathbb{C}(t) : \mathbb{C}(t^2)] = 2$)

- **2. ガロア拡大の特徴づけ**
  - Theorem 5.2-2 (ガロア拡大の同値条件：有限次拡大 $K/F$ について次は同値；(1) ガロア拡大、(2) $K^{\mathrm{Aut}(K/F)} = F$、(3) 正規かつ分離的、(4) ある分離多項式の分解体)
  - Proof ((1)⇒(2) はアルティンの定理；(2)⇒(3) は $\alpha$ の軌道上の積 $\prod(x - \sigma\alpha)$ が $F$ 係数で最小多項式になること；(3)⇒(4) は生成元の最小多項式の積；(4)⇒(1) は Proposition 5.1-2)
  - Example 5.2-4 (ガロア拡大の判定：$\mathbb{F}_{q^n}/\mathbb{F}_q$ はガロア拡大で、ガロア群は $\mathbb{Z}/n\mathbb{Z}$（Theorem 4.3-2）；$\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}$ は正規でないのでガロア拡大でない)
  - Corollary 5.2-1 (中間体上のガロア拡大：$K/F$ がガロア拡大で $E$ がその中間体なら、$K/E$ もガロア拡大であり、$K^{\mathrm{Gal}(K/E)} = E$)
  - Proof ($K$ は分離多項式 $f \in F[x]$ の分解体であり、$f$ を $E[x]$ の元とみると $E$ 上の分解体でもあるので、Theorem 5.2-2 を適用する)
  - Example 5.2-5 ($\mathbb{Q}(\sqrt[3]{2}, \omega)$ の中間体：$\mathbb{Q}(\sqrt[3]{2}, \omega)/\mathbb{Q}(\sqrt[3]{2})$ は Corollary 5.2-1 によりガロア拡大で、ガロア群は複素共役で生成される位数 2 の群；一方 $\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}$ はガロア拡大でない)
  - Remark (無限次ガロア拡大：条件「正規かつ分離的」は無限次の代数拡大にも意味をもち、ガロア群にクルル位相を入れると基本定理が拡張される)

### §5.3 ガロアの基本定理
**内容:** ガロア拡大の中間体と、ガロア群の部分群との間の 1 対 1 対応

- **1. ガロア対応**
  - Theorem 5.3-1 (ガロアの基本定理：$K/F$ をガロア拡大、$G = \mathrm{Gal}(K/F)$ とする；$H \mapsto K^H$ と $E \mapsto \mathrm{Gal}(K/E)$ は、$G$ の部分群と中間体の間の互いに逆な包含関係を逆にする全単射で、$[K : E] = |\mathrm{Gal}(K/E)|$、$[E : F] = [G : \mathrm{Gal}(K/E)]$)
  - Proof (アルティンの定理で $\mathrm{Gal}(K/K^H) = H$；Corollary 5.2-1 で $K^{\mathrm{Gal}(K/E)} = E$；次数は連鎖律)
  - Example 5.3-1 ($\mathbb{Q}(\sqrt{2}, \sqrt{3})$ のガロア対応：$\mathbb{Q}(\sqrt{2}, \sqrt{3})/\mathbb{Q}$：クラインの四元群の 5 個の部分群と、$\mathbb{Q}$、$\mathbb{Q}(\sqrt{2})$、$\mathbb{Q}(\sqrt{3})$、$\mathbb{Q}(\sqrt{6})$、全体の 5 個の中間体の対応)
  - Example 5.3-2 ($\mathbb{Q}(\sqrt[3]{2}, \omega)$ のガロア対応：$\mathbb{Q}(\sqrt[3]{2}, \omega)/\mathbb{Q}$：$S_3$ の 6 個の部分群と、$\mathbb{Q}(\sqrt[3]{2})$、$\mathbb{Q}(\omega\sqrt[3]{2})$、$\mathbb{Q}(\omega^2\sqrt[3]{2})$、$\mathbb{Q}(\omega)$ などの中間体の対応)

- **2. 対応の性質**
  - Proposition 5.3-1 (ガロア対応と群の操作：部分群 $H_1, H_2$ について (1) $K^{H_1 \cap H_2} = K^{H_1}K^{H_2}$（合成体）、(2) $K^{\langle H_1, H_2 \rangle} = K^{H_1} \cap K^{H_2}$、(3) $\sigma \in G$ について $\sigma(K^H) = K^{\sigma H \sigma^{-1}}$)
  - Proof (対応が包含関係を逆にする全単射であることと、固定条件の書き換え)
  - Example 5.3-3 (共役な部分群と共役な体：$\mathbb{Q}(\sqrt[3]{2}, \omega)$ で共役な部分群 $\langle \tau \rangle$、$\langle \sigma\tau\sigma^{-1} \rangle$ に共役な体 $\mathbb{Q}(\sqrt[3]{2})$、$\mathbb{Q}(\omega\sqrt[3]{2})$ が対応すること)
  - Remark (中間体の有限性と仮定の必要性：ガロア拡大の中間体は有限個で、シュタイニッツの定理（§2.4 備考）と原始元定理の別証明が得られる；ガロア拡大でないと対応は崩れる（$\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}$）)

### §5.4 正規部分群と正規拡大の対応
**内容:** 正規部分群が正規な中間体に対応することと、推進定理

- **1. 正規性の対応**
  - Theorem 5.4-1 (正規部分群と正規拡大：ガロア拡大 $K/F$ の中間体 $E$ について、$E/F$ が正規（ガロア）$\iff$ $\mathrm{Gal}(K/E)$ が $G$ の正規部分群；このとき制限写像により $\mathrm{Gal}(E/F) \cong G/\mathrm{Gal}(K/E)$)
  - Proof ($\sigma(E) = E$ がすべての $\sigma$ で成り立つことと正規性の同値；制限写像の核と全射性（Theorem 3.1-2 による延長）と第一同型定理)
  - Example 5.4-1 ($x^3 - 2$ の分解体の正規な中間体：$\mathbb{Q}(\sqrt[3]{2}, \omega)/\mathbb{Q}$ で $A_3$ に $\mathbb{Q}(\omega)$ が対応し、$\mathrm{Gal}(\mathbb{Q}(\omega)/\mathbb{Q}) \cong S_3/A_3$；$\mathbb{Q}(\sqrt[3]{2})$ は正規でない部分群に対応する)

- **2. 推進定理**
  - Theorem 5.4-2 (推進定理：$K/F$ がガロア拡大、$L/F$ が拡大で、$K, L$ がある共通の体に含まれるとする；合成体 $KL$ について $KL/L$ はガロア拡大で、制限写像により $\mathrm{Gal}(KL/L) \cong \mathrm{Gal}(K/K \cap L)$)
  - Proof ($K$ が $f$ の分解体なら $KL$ は $L$ 上の $f$ の分解体；制限写像は単射で、像の固定体が $K \cap L$ であることを基本定理に当てはめる)
  - Example 5.4-2 (推進定理の例：$K = \mathbb{Q}(\omega)$、$L = \mathbb{Q}(\sqrt[3]{2})$ のとき $KL = \mathbb{Q}(\sqrt[3]{2}, \omega)$、$K \cap L = \mathbb{Q}$ で、$\mathrm{Gal}(KL/L) \cong \mathbb{Z}/2\mathbb{Z}$)
  - Remark (推進定理の使い道：基礎体を広げても、ガロア群は元のガロア群の部分群にしかならない；第 7 章で 1 の冪根を添加するときに使う)

### §5.5 具体例
**内容:** ガロア群の根への作用と、$x^4 - 2$ や有限体・円分体での基本定理の計算

- **1. ガロア群の根への作用**
  - Proposition 5.5-1 (推移的作用と既約性：$f \in F[x]$ を重根のない多項式、$K$ を分解体とする；$\mathrm{Gal}(K/F)$ が $f$ の根に推移的に作用する $\iff$ $f$ が既約)
  - Proof ($\Leftarrow$ は Lemma 3.1-1 と Theorem 3.1-2 による延長；$\Rightarrow$ は軌道上の積が $F$ 係数になること)
  - Example 5.5-1 (軌道への分解：$(x^2 - 2)(x^2 - 3)$ の根への作用は 2 つの軌道 $\{\pm\sqrt{2}\}$、$\{\pm\sqrt{3}\}$ に分かれること)

- **2. $x^4 - 2$ のガロア対応**
  - Example 5.5-2 ($x^4 - 2$ のガロア群：$x^4 - 2$ の分解体 $\mathbb{Q}(\sqrt[4]{2}, i)$ は次数 8 で、ガロア群は $r : \sqrt[4]{2} \mapsto i\sqrt[4]{2}, i \mapsto i$ と複素共役 $s$ で生成される二面体群 $D_4$)
  - Example 5.5-3 ($D_4$ の部分群と中間体：$D_4$ の 10 個の部分群と中間体の対応表：$\mathbb{Q}(\sqrt{2})$、$\mathbb{Q}(i)$、$\mathbb{Q}(\sqrt{-2})$、$\mathbb{Q}(\sqrt[4]{2})$、$\mathbb{Q}(i\sqrt[4]{2})$、$\mathbb{Q}((1 + i)\sqrt[4]{2})$ など、正規なものの判定)

- **3. 有限体と円分体の例**
  - Example 5.5-4 ($\mathbb{F}_{16}/\mathbb{F}_2$：ガロア群 $\mathbb{Z}/4\mathbb{Z}$ の部分群 $\{0\} \subset 2\mathbb{Z}/4\mathbb{Z} \subset \mathbb{Z}/4\mathbb{Z}$ と中間体 $\mathbb{F}_{16} \supset \mathbb{F}_4 \supset \mathbb{F}_2$ の対応)
  - Example 5.5-5 ($\mathbb{Q}(\zeta_5)/\mathbb{Q}$：ガロア群は位数 4 の巡回群で、ただ 1 つの 2 次の中間体 $\mathbb{Q}(\sqrt{5})$ をもつ（$\zeta_5 + \zeta_5^{-1} = (\sqrt{5} - 1)/2$）)
  - Remark (逆ガロア問題：任意の有限群が $\mathbb{Q}$ 上のガロア拡大のガロア群として現れるかは未解決である；可解群や $S_n$ では知られている)

### §5.6 ノルム・トレースとヒルベルトの定理90
**内容:** 拡大体のノルムとトレース、指標の独立性と巡回拡大でのヒルベルトの定理90

- **1. ノルムとトレース**
  - Definition 5.6-1 (ノルムとトレース：$x \in L$ に対し、次の元を順に $x$ のノルム（norm）、トレース（跡、trace）という。 $N_{L/K}(x) = \prod_{\sigma \in G} \sigma(x), \mathrm{Tr}_{L/K}(x) = \sum_{\sigma \in G} \sigma(x)$)
  - Example 5.6-1 (2次体：$L = \mathbb{Q}(\sqrt{d})$、$x = a + b\sqrt{d}$ とする。$G$ は恒等写像と $\sqrt{d} \mapsto -\sqrt{d}$ からなるので、$N(x) = a^2 - d b^2$、$\mathrm{Tr}(x) = 2a$ である)
  - Proposition 5.6-1 (基本性質：$N_{L/K}(x)$ と $\mathrm{Tr}_{L/K}(x)$ は $K$ の元である。ノルムは乗法的で、トレースは $K$ 線形である)
  - Proof ($\tau \in G$ を施すと、$\sigma$ が $G$ を動くとき $\tau \sigma$ も $G$ 全体を動くので、積と和は変わらない。ガロア拡大では $G$ の固定体は $K$ である。乗法性と線形性は、各 $\sigma$ が体の準同型で $K$ の元を動かさないことから従う)
  - Lemma 5.6-1 (指標の一次独立性：$\sigma_1, \ldots, \sigma_m$ を相異なる体の準同型 $L \to L$ とする。$c_i \in L$ で、すべての $x$ について $\sum c_i \sigma_i(x) = 0$ ならば、すべての $c_i$ は $0$ である)
  - Proof (非自明な関係のうち、$0$ でない係数の個数が最小のものをとる。個数が $1$ なら $c_1 \sigma_1(1) = c_1 = 0$ となり矛盾する。$c_1, c_2 \neq 0$ とし、$\sigma_1(y) \neq \sigma_2(y)$ となる $y$ をとる)

- **2. ヒルベルトの定理90**
  - Theorem 5.6-1 (ヒルベルトの定理90：$L/K$ を巡回拡大とし、$\sigma$ を $G$ の生成元とする。$\beta \in L$ について、$N_{L/K}(\beta) = 1$ であるための必要十分条件は、次の形に書けることである。 $\beta = \frac{\alpha}{\sigma(\alpha)} \qquad (\alpha \in L, \; \alpha \neq 0)$)
  - Proof (十分性は $N(\sigma \alpha) = N(\alpha)$ から従う。必要性を示す。$b_0 = 1$、$b_i = \beta \sigma(\beta) \cdots \sigma^{i-1}(\beta)$ とおく。Lemma 5.6-1 より、次の写像は恒等的に $0$ ではない)
  - Theorem 5.6-2 (加法版の定理90：同じ仮定で、$\mathrm{Tr}_{L/K}(\beta) = 0$ であることと、$\beta = \alpha - \sigma(\alpha)$ となる $\alpha \in L$ が存在することは同値である)
  - Proof (十分性は $\mathrm{Tr}(\sigma \alpha) = \mathrm{Tr}(\alpha)$ による。必要性を示す。$\mathrm{Tr}(c) \neq 0$ となる $c$ をとり、$s_i = \beta + \sigma\beta + \cdots + \sigma^i \beta$ とおく。次の元を考える)
  - Corollary 5.6-1 (巡回拡大とべき根：$K$ の標数が $n$ を割らず、$K$ が1の原始 $n$ 乗根 $\zeta$ を含むとする。$L/K$ が $n$ 次の巡回拡大ならば、$L = K(\alpha)$、$\alpha^n \in K$ となる $\alpha$ が存在する)
  - Proof ($\zeta \in K$ なので $N(\zeta) = \zeta^n = 1$ である。Theorem 5.6-1 より $\zeta = \alpha / \sigma(\alpha)$、すなわち $\sigma(\alpha) = \zeta^{-1} \alpha$ となる $\alpha \neq 0$ がある)
  - Example 5.6-2 (単位円の有理点：$L = \mathbb{Q}(i)$ では、$N(a + bi) = a^2 + b^2$ である。定理90より、$a^2 + b^2 = 1$ を満たす有理数の組は $a + bi = \alpha / \bar{\alpha}$、$\alpha = m + ni$（$m, n$ は整数）と書ける。展開すると次を得て、ピタゴラス数の公式が再現される。 $a + bi = \frac{(m^2 - n^2) + 2mn\, i}{m^2 + n^2}$)
  - Remark (ガロアコホモロジー：定理90は、現代の言葉では「乗法群 $L^{\times}$ に係数をもつガロア群の1次コホモロジーは自明である」と述べられます。この形は巡回でないガロア拡大でも成り立ちます。ヒルベルトの数論に関する報告書の90番目の定理だったことが、名前の由来です)

### §5.7 正規基底定理
**内容:** ガロア拡大の正規基底の存在

- **1. 正規基底**
  - Definition 5.7-1 (正規基底：$\alpha \in L$ の共役 $\{ \sigma(\alpha) \mid \sigma \in G \}$ が $K$ 上の $L$ の基底になるとき、これを正規基底（normal basis）という)
  - Example 5.7-1 (2次拡大と円分体：$\mathbb{Q}(\sqrt{2})$ では $\alpha = 1 + \sqrt{2}$ の共役 $1 \pm \sqrt{2}$ が正規基底である。$\alpha = \sqrt{2}$ の共役 $\pm \sqrt{2}$ は1次従属で、正規基底でない。素数 $p$ について、$\mathbb{Q}(\zeta_p)$ の元 $\zeta_p$ の共役 $\zeta_p, \ldots, \zeta_p^{p-1}$ は正規基底である)
  - Lemma 5.7-1 (行列式による判定：$G = \{ \sigma_1, \ldots, \sigma_n \}$ とする。$\det ( \sigma_i^{-1} \sigma_j (\alpha) ) \neq 0$ ならば、$\alpha$ の共役は正規基底である)
  - Proof ($c_j \in K$ で $\sum_j c_j \sigma_j(\alpha) = 0$ とする。$\sigma_i^{-1}$ を施すと、すべての $i$ で $\sum_j c_j \sigma_i^{-1} \sigma_j (\alpha) = 0$ となる。係数行列の行列式が $0$ でないので、$c = 0$ である)

- **2. 正規基底定理**
  - Theorem 5.7-1 (正規基底定理：有限次ガロア拡大は、正規基底をもつ)
  - Proof (巡回拡大の場合。$\sigma$ を生成元とし、$L$ を $t$ の作用を $\sigma$ とする $K[t]$ 加群とみる。指標の一次独立性より、$1, \sigma, \ldots, \sigma^{n-1}$ は $K$ 上一次独立である)
  - Corollary 5.7-1 (ガロア群の正則表現：$L$ は、$K[G]$ 加群として群環 $K[G]$ と同型である)
  - Proof (正規基底 $\{ \sigma \alpha \}$ をとり、$\sum c_{\sigma} \sigma \in K[G]$ を $\sum c_{\sigma} \sigma(\alpha)$ に対応させる。基底を基底に移すので $K$ 線形同型であり、$\tau \in G$ の左からの積と $\tau$ の作用は両立する)
  - Example 5.7-2 (有限体の正規基底：$\mathbb{F}_4 = \mathbb{F}_2(\omega)$（$\omega^2 + \omega + 1 = 0$）では、フロベニウス写像は $\omega$ を $\omega^2 = \omega + 1$ に移す。$\{ \omega, \omega^2 \}$ は一次独立なので正規基底である。この基底では、2乗の計算は座標の入れ替えになる)
  - Remark (計算への応用：有限体の正規基底を使うと、$p$ 乗の計算が座標の巡回シフトだけで済みます。このため、暗号や符号の回路で利用されます。代数体の整数環に正規基底があるかという問題は、はるかに難しく、ガロア加群の理論として研究されています)

---

## Chapter 6: 円分体
**テーマ:** 1 の冪根、円分多項式の既約性、円分体のガロア群と正多角形の作図

### §6.1 1の原始n乗根
**内容:** 1 の $n$ 乗根のなす巡回群と原始 $n$ 乗根、円分多項式とその既約性

- **1. 1 の冪根**
  - Definition 6.1-1 (1 の冪根と原始冪根：$\zeta^n = 1$ を満たす元を 1 の $n$ 乗根といい、その全体を $\mu_n$ と書く；位数がちょうど $n$ のものを 1 の原始 $n$ 乗根（primitive $n$-th root of unity）という)
  - Example 6.1-1 (複素数の 1 の冪根：$\mathbb{C}$ で $\mu_4 = \{\pm 1, \pm i\}$、原始 4 乗根は $\pm i$；$\zeta_n = e^{2\pi i/n}$ は原始 $n$ 乗根で、$\zeta_n^k$ が原始的 $\iff \gcd(k, n) = 1$)
  - Proposition 6.1-1 (1 の冪根の群：$\mathrm{char}\,F \nmid n$ なら、$x^n - 1$ の分解体の中で $\mu_n$ は位数 $n$ の巡回群で、原始 $n$ 乗根はちょうど $\varphi(n)$ 個)
  - Proof ($x^n - 1$ は分離的（Example 2.1-4）なので根は $n$ 個；体の乗法群の有限部分群は巡回群（3-9 環論 Corollary 11.4-2）；巡回群の生成元の個数)
  - Example 6.1-2 (有限体の 1 の冪根：$\mathbb{F}_7$ では $\mu_3 = \{1, 2, 4\}$ で原始 3 乗根は $2, 4$；$\mathbb{F}_2$ 上の $x^2 - 1 = (x - 1)^2$ では $\mathrm{char} \mid n$ で $\mu_2 = \{1\}$)

- **2. 円分多項式**
  - Definition 6.1-2 (円分多項式：$\Phi_n(x) = \prod (x - \zeta)$（$\zeta$ は $\mathbb{C}$ の 1 の原始 $n$ 乗根全体）を $n$ 次の円分多項式（cyclotomic polynomial）という；次数は $\varphi(n)$)
  - Example 6.1-3 (小さな円分多項式：$\Phi_1 = x - 1$、$\Phi_2 = x + 1$、$\Phi_3 = x^2 + x + 1$、$\Phi_4 = x^2 + 1$、$\Phi_6 = x^2 - x + 1$；素数 $p$ について $\Phi_p = x^{p-1} + \cdots + x + 1$)
  - Proposition 6.1-2 (円分多項式の基本性質：$x^n - 1 = \prod_{d \mid n} \Phi_d(x)$ であり、$\Phi_n(x)$ は整数係数のモニック多項式)
  - Proof (各根の位数 $d$ で分類する；$n$ についての帰納法で、モニック多項式による $\mathbb{Z}[x]$ での割り算)
  - Example 6.1-4 ($\Phi_{12}$ の計算：$x^{12} - 1 = \Phi_1\Phi_2\Phi_3\Phi_4\Phi_6\Phi_{12}$ から $\Phi_{12} = x^4 - x^2 + 1$ を求める計算)
  - Theorem 6.1-1 (円分多項式の既約性：$\Phi_n(x)$ は $\mathbb{Q}$ 上既約)
  - Proof ($\zeta$ の最小多項式 $f$ と $p \nmid n$ について $f(\zeta^p) = 0$ を示す；$\Phi_n = fg$ で $g(\zeta^p) = 0$ と仮定し、法 $p$ の還元で $\bar{f}$ と $\bar{g}$ が共通因子をもち $x^n - 1$ が $\mathbb{F}_p$ 上で重根をもつ矛盾を導く；ガウスの補題（3-9 環論 Theorem 8.2-1）を使う)
  - Example 6.1-5 ($\Phi_p$ の既約性の別証明：$\Phi_p(x + 1)$ にアイゼンシュタインの判定法を適用した素数の場合の別証明（3-9 環論 Proposition 8.4-1）)
  - Remark (円分多項式の係数：$n < 105$ では係数は $0, \pm 1$ のみだが、$\Phi_{105}$ には係数 $-2$ が現れる)

### §6.2 円分体のガロア群
**内容:** 円分体の拡大次数とガロア群 $(\mathbb{Z}/n\mathbb{Z})^\times$、2 次部分体とガウス和

- **1. 円分体とそのガロア群**
  - Definition 6.2-1 (円分体：$\zeta_n = e^{2\pi i/n}$ について、$\mathbb{Q}(\zeta_n)$ を $n$ 次の円分体（cyclotomic field）という；$x^n - 1$ の $\mathbb{Q}$ 上の分解体)
  - Example 6.2-1 (小さな円分体：$\mathbb{Q}(\zeta_3) = \mathbb{Q}(\sqrt{-3})$、$\mathbb{Q}(\zeta_4) = \mathbb{Q}(i)$、$\mathbb{Q}(\zeta_8) = \mathbb{Q}(i, \sqrt{2})$（$\zeta_8 = (1 + i)/\sqrt{2}$）の確認)
  - Theorem 6.2-1 (円分体のガロア群：$[\mathbb{Q}(\zeta_n) : \mathbb{Q}] = \varphi(n)$ で、$\sigma_a(\zeta_n) = \zeta_n^a$ により $\mathrm{Gal}(\mathbb{Q}(\zeta_n)/\mathbb{Q}) \cong (\mathbb{Z}/n\mathbb{Z})^\times$)
  - Proof (Theorem 6.1-1 で次数を得る；$\sigma$ は $\zeta_n$ を原始 $n$ 乗根に移すので $a \bmod n$ が定まり、準同型かつ単射；位数比較で全単射)
  - Example 6.2-2 (円分体のガロア群と部分体：$\mathrm{Gal}(\mathbb{Q}(\zeta_8)/\mathbb{Q}) \cong (\mathbb{Z}/8\mathbb{Z})^\times \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$；$\mathrm{Gal}(\mathbb{Q}(\zeta_5)/\mathbb{Q})$ は $\sigma_2$ で生成される位数 4 の巡回群)

- **2. 2 次部分体とガウス和**
  - Definition 6.2-2 (ルジャンドル記号とガウス和：奇素数 $p$ と $p \nmid a$ について、$a$ が法 $p$ の平方数なら $\left(\frac{a}{p}\right) = 1$、そうでないなら $-1$ とし、$g = \sum_{a=1}^{p-1} \left(\frac{a}{p}\right)\zeta_p^a$ をガウス和という)
  - Example 6.2-3 ($p = 5$ のガウス和：$p = 5$：平方数は $1, 4$；$g = \zeta - \zeta^2 - \zeta^3 + \zeta^4$ で $g^2 = 5$ の数値計算)
  - Proposition 6.2-1 ($\mathbb{Q}(\zeta_p)$ の 2 次部分体：奇素数 $p$ について $g^2 = p^* = (-1)^{(p-1)/2} p$ であり、$\mathbb{Q}(\sqrt{p^*})$ は $\mathbb{Q}(\zeta_p)$ のただ 1 つの 2 次部分体)
  - Proof (ルジャンドル記号の乗法性と $\sum_a \zeta^{ab}$ の計算で $g^2$ を求める；ガロア群が巡回群なので指数 2 の部分群は 1 つ)
  - Example 6.2-4 ($\mathbb{Q}(\zeta_7)$ の部分体：2 次部分体 $\mathbb{Q}(\sqrt{-7})$ と 3 次部分体 $\mathbb{Q}(\zeta_7 + \zeta_7^{-1}) = \mathbb{Q}(\cos(2\pi/7))$)
  - Remark (クロネッカー＝ウェーバーの定理：$\mathbb{Q}$ のアーベル拡大はすべてある円分体に含まれる；証明は類体論（5-18 代数数論）に属する)

### §6.3 正多角形の作図可能性
**内容:** 2 冪次のガロア拡大と作図可能性の関係から、ガウス＝ヴァンツェルの定理を導く

- **1. 作図可能性とガロア群**
  - Theorem 6.3-1 (2 冪次のガロア拡大と作図：$K/\mathbb{Q}$ が $K \subset \mathbb{C}$ のガロア拡大で $[K : \mathbb{Q}]$ が $2$ の冪なら、$K$ の元はすべて作図可能)
  - Proof (2 群は指数 2 の部分群の列をもつ（3-8 群論II Theorem 3.2-1）；基本定理で 2 次拡大の塔を得て、各段は平方根の添加；Proposition 1.4-1)
  - Example 6.3-1 (正五角形：$[\mathbb{Q}(\zeta_5) : \mathbb{Q}] = 4$ なので $\zeta_5$ は作図可能；$\mathbb{Q} \subset \mathbb{Q}(\sqrt{5}) \subset \mathbb{Q}(\zeta_5)$ の塔)
  - Theorem 6.3-2 (ガウス＝ヴァンツェルの定理：正 $n$ 角形が作図可能 $\iff$ $\varphi(n)$ が $2$ の冪 $\iff$ $n = 2^k p_1 \cdots p_r$（$p_i$ は相異なるフェルマー素数 $2^{2^m} + 1$）)
  - Proof (正 $n$ 角形の作図可能性は $\zeta_n \in \mathcal{C}$ と同値；Theorem 1.4-1 と Theorem 6.3-1 と Theorem 6.2-1；$2^a + 1$ が素数なら $a$ は 2 の冪)
  - Example 6.3-2 (作図できる正多角形とできない正多角形：正 7 角形（$\varphi(7) = 6$）と正 9 角形（$\varphi(9) = 6$）は作図できない；正 15 角形と正 17 角形は作図できる)

- **2. 正 17 角形の作図**
  - Example 6.3-3 (正 17 角形の第 1 段：$\mathrm{Gal}(\mathbb{Q}(\zeta_{17})/\mathbb{Q})$ は $3$ で生成される位数 16 の巡回群；周期 $\eta_0 + \eta_1 = -1$、$\eta_0\eta_1 = -4$ から $\eta_{0,1} = (-1 \pm \sqrt{17})/2$)
  - Example 6.3-4 (正 17 角形の第 2 段以降：さらに 2 次方程式を 2 回解いて $\cos(2\pi/17)$ を平方根の入れ子で表す道筋)
  - Remark (フェルマー素数：知られているフェルマー素数は $3, 5, 17, 257, 65537$ の 5 つのみ；ガウスは 19 歳で正 17 角形の作図可能性を発見した)

---

## Chapter 7: 方程式の可解性
**テーマ:** 可解群と冪根拡大の対応、5 次以上の一般方程式の非可解性

### §7.1 可解群
**内容:** 可解群の定義と性質の復習、$S_n$（$n \geq 5$）が可解でないことの交換子による証明

- **1. 可解群の定義と基本性質**
  - Definition 7.1-1 (可解群：部分群の列 $G = G_0 \supset G_1 \supset \cdots \supset G_r = \{e\}$ で、$G_{i+1} \trianglelefteq G_i$ かつ $G_i/G_{i+1}$ がアーベル群となるものがあるとき、$G$ を可解群（solvable group）という；2-8 群論I Theorem 4.4-1 により導来列による定義と同値)
  - Example 7.1-1 (可解群の例：アーベル群は可解；$S_3 \supset A_3 \supset \{e\}$、$S_4 \supset A_4 \supset V_4 \supset \{e\}$ により $S_3$、$S_4$ は可解)
  - Proposition 7.1-1 (可解群の閉性：(1) 可解群の部分群と商群は可解；(2) $N \trianglelefteq G$ で $N$ と $G/N$ が可解なら $G$ は可解；(3) 有限可解群は、各因子が素数位数の巡回群である正規列をもつ)
  - Proof ((1)(2) は 3-8 群論II Theorem 6.3-2 と 2-8 群論I Proposition 4.4-3；(3) は組成列の存在（3-8 群論II Theorem 6.1-1）と 3-8 群論II Theorem 6.3-1)
  - Example 7.1-2 (位数 20 のアフィン群：位数 20 のフロベニウス群 $\{x \mapsto ax + b\}$（$a \in \mathbb{F}_5^\times$、$b \in \mathbb{F}_5$）が可解で、因子が $\mathbb{Z}/5\mathbb{Z}$、$\mathbb{Z}/2\mathbb{Z}$、$\mathbb{Z}/2\mathbb{Z}$ の正規列をもつこと)

- **2. 5 次以上の対称群は可解でない**
  - Lemma 7.1-1 (3-巡回置換と交換子：$n \geq 5$ とし、$H \subset S_n$ がすべての 3-巡回置換を含み、$N \trianglelefteq H$ で $H/N$ がアーベル群なら、$N$ もすべての 3-巡回置換を含む)
  - Proof (相異なる $i, j, k, l, m$ について $(i\,j\,k) = (i\,j\,l)(i\,k\,m)(i\,j\,l)^{-1}(i\,k\,m)^{-1}$ であり、交換子は $N$ に属する)
  - Example 7.1-3 (交換子の検算：$(1\,2\,3) = (1\,2\,4)(1\,3\,5)(1\,2\,4)^{-1}(1\,3\,5)^{-1}$ を各点の行き先で検算する)
  - Theorem 7.1-1 ($S_n$ の非可解性：$n \geq 5$ なら $S_n$ は可解でない)
  - Proof (可解列があれば Lemma 7.1-1 を繰り返し適用して $\{e\}$ が 3-巡回置換を含むことになり矛盾；別証明は 2-8 群論I Corollary 7.2-1)
  - Example 7.1-4 ($S_4$ では議論が使えない：$S_4$ では Lemma 7.1-1 の議論が使えず（5 文字が必要）、実際に $S_4$ は可解であること)
  - Remark (可解という名前の由来：「可解」は方程式が冪根で解けることに由来する；有限単純群の分類との関係)

### §7.2 方程式のガロア群
**内容:** 多項式のガロア群、判別式による交代群への包含の判定、一般方程式のガロア群

- **1. 多項式のガロア群と判別式**
  - Definition 7.2-1 (多項式のガロア群：重根をもたない $f \in F[x]$ の分解体 $K$ について、$\mathrm{Gal}(f) = \mathrm{Gal}(K/F)$ を $f$ のガロア群という；根の番号付けで $S_n$ の部分群とみなす)
  - Example 7.2-1 (ガロア群の例：$\mathrm{Gal}(x^2 - 2) \cong \mathbb{Z}/2\mathbb{Z}$、$\mathrm{Gal}(x^3 - 2) \cong S_3$、$\mathrm{Gal}((x^2 - 2)(x^2 - 3)) \cong V_4 \subset S_4$)
  - Definition 7.2-2 (判別式：根 $\alpha_1, \ldots, \alpha_n$ について $\delta = \prod_{i < j}(\alpha_i - \alpha_j)$、$\Delta = \delta^2$ を $f$ の判別式（discriminant）という)
  - Example 7.2-2 (2 次式と 3 次式の判別式：$x^2 + bx + c$ の判別式 $b^2 - 4c$；$x^3 + px + q$ の判別式 $-4p^3 - 27q^2$)
  - Proposition 7.2-1 (判別式と交代群：$\mathrm{char}\,F \neq 2$ とする；$\Delta \in F$ であり、$\mathrm{Gal}(f) \subset A_n \iff \delta \in F$（$\Delta$ が $F$ の平方数）)
  - Proof ($\sigma(\delta) = \mathrm{sgn}(\sigma)\delta$；$\delta \neq 0$ と $\mathrm{char}\,F \neq 2$ により $-\delta \neq \delta$)
  - Example 7.2-3 (既約な 3 次式のガロア群：$x^3 - 3x + 1$ は $\Delta = 81$ で $A_3$；$x^3 - 2$ は $\Delta = -108$ で $S_3$)

- **2. 一般方程式のガロア群**
  - Definition 7.2-3 (一般 $n$ 次方程式：$t_1, \ldots, t_n$ を不定元とし、基本対称式 $s_1, \ldots, s_n$ を係数とする $x^n - s_1x^{n-1} + \cdots + (-1)^n s_n = \prod(x - t_i)$ を、$F(s_1, \ldots, s_n)$ 上の一般 $n$ 次方程式という)
  - Example 7.2-4 (一般 2 次方程式：$n = 2$：$x^2 - (t_1 + t_2)x + t_1t_2$；根は $t_1, t_2$ で、判別式 $(t_1 - t_2)^2$ は $F(s_1, s_2)$ の平方数でないこと)
  - Proposition 7.2-2 (一般方程式のガロア群：$F(t_1, \ldots, t_n)/F(s_1, \ldots, s_n)$ はガロア拡大で、ガロア群は $S_n$)
  - Proof ($S_n$ が変数の置換で作用し、固定体は $F(s)$ を含む；アルティンの定理で $[K : K^{S_n}] = n!$；$K$ は $F(s)$ 上の次数 $n$ の多項式の分解体なので $[K : F(s)] \leq n!$)
  - Example 7.2-5 (一般 3 次方程式の判別式：$n = 3$：$\Delta = (t_1 - t_2)^2(t_1 - t_3)^2(t_2 - t_3)^2$ は対称式として $s_1, s_2, s_3$ で書けるが、平方根 $\delta$ は $S_3$ で固定されないこと)
  - Remark (対称式の基本定理：Proposition 7.2-2 の証明から、対称な有理式は基本対称式の有理式で書けることが従う；多項式についての対称式の基本定理には別の証明が必要)

### §7.3 ガロアの可解性定理
**内容:** 冪根拡大を定義し、方程式が冪根で解けることとガロア群の可解性の同値を示す

- **1. 冪根拡大とクンマー拡大**
  - Definition 7.3-1 (冪根拡大：体の塔 $F = K_0 \subset K_1 \subset \cdots \subset K_m$ で、各 $K_i = K_{i-1}(a_i)$、$a_i^{n_i} \in K_{i-1}$ となるものを冪根拡大の塔という；$f$ の分解体がある冪根拡大に含まれるとき、$f$ は冪根で解ける（solvable by radicals）という)
  - Example 7.3-1 (冪根で解ける方程式：2 次方程式の解の公式；$x^3 - 2$ は $\mathbb{Q} \subset \mathbb{Q}(\omega) \subset \mathbb{Q}(\omega, \sqrt[3]{2})$ で冪根で解ける)
  - Lemma 7.3-1 (1 の冪根の添加：$\mathrm{char}\,F \nmid n$ なら $F(\zeta)/F$（$\zeta$ は原始 $n$ 乗根）はガロア拡大で、ガロア群は $(\mathbb{Z}/n\mathbb{Z})^\times$ の部分群と同型；特にアーベル群)
  - Proof ($F(\zeta)$ は $x^n - 1$ の分解体；$\sigma(\zeta) = \zeta^{a_\sigma}$ で単射準同型)
  - Example 7.3-2 (1 の 3 乗根の添加：$\mathbb{Q}(\omega)/\mathbb{Q}$ はガロア群 $\mathbb{Z}/2\mathbb{Z}$；$\mathbb{F}_2(\omega)/\mathbb{F}_2$ は $\mathbb{F}_4/\mathbb{F}_2$ であること)
  - Lemma 7.3-2 (クンマー拡大：$F$ が 1 の原始 $n$ 乗根を含み $\mathrm{char}\,F \nmid n$ とする；(1) $a \in F$ について $F(\sqrt[n]{a})/F$ はガロア拡大でガロア群は巡回群；(2) 次数 $n$ の巡回拡大 $K/F$ は $K = F(\sqrt[n]{a})$ の形)
  - Proof ((1) $\sigma(\beta)/\beta \in \mu_n$ で単射準同型 $\mathrm{Gal} \to \mu_n$；(2) ラグランジュの分解式 $\beta = \sum \zeta^{-k}\sigma^k(\gamma)$ がデデキントの補題で $0$ にならない $\gamma$ をとる)
  - Example 7.3-3 (クンマー拡大とラグランジュの分解式：$\mathbb{Q}(\omega, \sqrt[3]{2})/\mathbb{Q}(\omega)$ は位数 3 の巡回拡大；$\mathbb{Q}(\sqrt{2})/\mathbb{Q}$ でラグランジュの分解式 $\gamma - \sigma(\gamma)$ を計算する)

- **2. 可解性定理**
  - Theorem 7.3-1 (ガロアの可解性定理：標数 $0$ の体 $F$ 上の多項式 $f$ が冪根で解ける $\iff$ $\mathrm{Gal}(f)$ が可解群)
  - Proof ($\Rightarrow$：冪根拡大の塔をガロア閉包に広げ、1 の冪根を先に添加して各段をアーベル拡大にし、基本定理と Proposition 7.1-1；$\Leftarrow$：1 の冪根を添加して推進定理でガロア群を可解群の部分群にし、素数位数の巡回な段にクンマー拡大を当てはめる)
  - Example 7.3-4 (可解性定理の応用：4 次以下の方程式は冪根で解ける（$S_4$ が可解）；$x^5 - 2$ のガロア群は位数 20 の可解群)
  - Remark (正標数の場合：標数 $p$ では $x^p - x - a$（アルティン＝シュライアー拡大）のように冪根では書けない巡回拡大が現れるので、冪根の定義を修正する必要がある)

### §7.4 アーベル＝ルフィニの定理
**内容:** 一般 5 次以上の方程式の非可解性と、有理数係数の非可解な 5 次方程式の例

- **1. 一般方程式の非可解性**
  - Theorem 7.4-1 (アーベル＝ルフィニの定理：標数 $0$ の体 $F$ と $n \geq 5$ について、一般 $n$ 次方程式は冪根で解けない)
  - Proof (Proposition 7.2-2 でガロア群は $S_n$、Theorem 7.1-1 で非可解、Theorem 7.3-1)
  - Example 7.4-1 (次数と解の公式：$n = 2, 3, 4$ では $S_n$ が可解で解の公式が存在し、$n = 5$ で初めて可解でなくなることの整理)

- **2. 有理数係数の非可解な方程式**
  - Lemma 7.4-1 ($S_p$ の生成元：素数 $p$ について、$p$-巡回置換と互換は $S_p$ を生成する)
  - Proof ($p$-巡回置換の冪を取り替えて互換を $(1\,2)$、巡回置換を $(1\,2\,\cdots\,p)$ にでき、共役で隣接互換がすべて得られる)
  - Example 7.4-2 ($S_5$ の生成：$S_5$ で $(1\,2\,3\,4\,5)$ と $(1\,2)$ から $(2\,3)$、$(3\,4)$、$(4\,5)$ を作る計算)
  - Proposition 7.4-1 (ガロア群が $S_p$ となる条件：素数 $p$ と既約な $f \in \mathbb{Q}[x]$（$\deg f = p$）が、ちょうど 2 個の虚根をもつなら $\mathrm{Gal}(f) \cong S_p$)
  - Proof (根の 1 つを添加すると次数 $p$ なので $p \mid |\mathrm{Gal}(f)|$ で、コーシーの定理（3-8 群論II Theorem 3.1-1）から $p$-巡回置換をもつ；複素共役が互換；Lemma 7.4-1)
  - Example 7.4-3 ($x^5 - 4x + 2$ は冪根で解けない：$x^5 - 4x + 2$：アイゼンシュタインで既約、微分と符号の変化から実根がちょうど 3 個なので、ガロア群は $S_5$ で冪根で解けない)
  - Remark (歴史と展望：アーベル（1824）とガロア（1832）の仕事；ガロア群の計算や逆ガロア問題は 4-11 体論II や代数的整数論へ続く)
