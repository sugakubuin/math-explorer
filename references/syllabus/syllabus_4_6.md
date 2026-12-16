# 4-6: 多様体論

**前提科目:** 2-6（微分方程式I）、3-1（ベクトル解析）、3-11（多重線形代数学I）、3-13（位相幾何学）

---

## Chapter 1: 位相多様体と滑らかな多様体
**テーマ:** ハウスドルフ性・第二可算性・チャート・アトラス・$C^{\infty}$構造・1の分割

### §1.1 位相多様体の定義
**内容:** ハウスドルフ性・第二可算性・局所ユークリッド性の3条件

- **1. 位相多様体の3条件**
  - Definition 1.1-1 (位相多様体：位相空間 $M$ が次の3条件を満たすとき、$M$ を $n$ 次元の位相多様体（topological manifold）という。 $M$ はハウスドルフ空間である。；$M$ は第二可算公理を満たす。；$M$ の各点は、$\mathbb{R}^n$ の開集合と同相な開近傍をもつ（局所ユークリッド性）)
  - Example 1.1-1 (開集合と円周：$\mathbb{R}^n$ の開集合は $n$ 次元位相多様体である。円周 $S^1 = \{x^2 + y^2 = 1\}$ は、$y > 0$ の部分が $x$ 座標によって開区間 $(-1,1)$ と同相になる。$y < 0$、$x > 0$、$x < 0$ の部分も同様なので、$S^1$ は1次元位相多様体である)
  - Example 1.1-2 (原点が2つある直線：2本の直線 $\mathbb{R} \times \{0\}$ と $\mathbb{R} \times \{1\}$ で、$x \ne 0$ の点 $(x,0)$ と $(x,1)$ を同一視した商空間を考える。各点は直線の開区間と同相な近傍をもち、第二可算である。しかし2つの原点の近傍はつねに交わるので、ハウスドルフでない)
  - Example 1.1-3 (交差する2直線：座標軸の和集合 $\{xy = 0\}$ は、原点で局所ユークリッドでない。原点の連結な近傍から原点を除くと4個の連結成分に分かれるが、$\mathbb{R}$ の区間から1点を除いても2個、$\mathbb{R}^n$（$n \ge 2$）の開球から1点を除くと1個にしかならないからである)

- **2. 位相的な基本性質**
  - Proposition 1.1-1 (局所的な性質：位相多様体は局所コンパクトかつ局所弧状連結である。また、位相多様体が連結ならば弧状連結である)
  - Proof (点 $p$ の開近傍 $U$ と同相写像 $\varphi : U \to \varphi(U) \subset \mathbb{R}^n$ をとる。$\varphi(p)$ を中心とする小さい閉球は $\varphi(U)$ に含まれ、その逆像は $p$ のコンパクトな近傍である)
  - Proposition 1.1-2 (開集合と直積：(1) $n$ 次元位相多様体の開集合は、$n$ 次元位相多様体である。 (2) $m$ 次元位相多様体 $M$ と $n$ 次元位相多様体 $N$ の直積 $M \times N$ は、$m+n$ 次元位相多様体である)
  - Proof ((1) ハウスドルフ性と第二可算性は部分空間に遺伝する。局所ユークリッド性は、近傍を開集合との共通部分に縮めればよい。(2) ハウスドルフ性と第二可算性は有限個の直積で保たれる)
  - Remark (次元は定まるのか：同じ空間が、$m \ne n$ について $m$ 次元かつ $n$ 次元の多様体になることはありません。位相多様体でのこの事実（次元の位相不変性）の証明には、代数的トポロジーで学ぶホモロジーなどの道具が必要です)

### §1.2 チャートとアトラス
**内容:** 座標近傍の定義、チャート間の座標変換の整合性条件

- **1. チャート**
  - Definition 1.2-1 (チャート：$n$ 次元位相多様体 $M$ の開集合 $U$ と、$\mathbb{R}^n$ の開集合への同相写像 $\varphi : U \to \varphi(U)$ の組 $(U, \varphi)$ をチャート（chart）、座標近傍、または局所座標系という。$\varphi(p) = (x^1(p), \ldots, x^n(p))$ の各成分 $x^i$ を局所座標（local coordinates）という)
  - Example 1.2-1 (平面の極座標：$U$ を平面から非正の実軸を除いた集合とする。$\varphi(x,y) = (r,\theta)$、$r = \sqrt{x^2+y^2}$、$\theta \in (-\pi,\pi)$ は偏角、と定めると、$(U,\varphi)$ は $\mathbb{R}^2$ のチャートである)
  - Definition 1.2-2 (アトラスと座標変換：$M$ を覆うチャートの族 $\{(U_\alpha, \varphi_\alpha)\}$ をアトラス（atlas）、または座標近傍系という。$U_\alpha \cap U_\beta \ne \emptyset$ のとき $\varphi_\beta \circ \varphi_\alpha^{-1} : \varphi_\alpha(U_\alpha \cap U_\beta) \to \varphi_\beta(U_\alpha \cap U_\beta)$ を座標変換（transition map）という)
  - Example 1.2-2 (円周の立体射影：$S^1$ から北極 $N = (0,1)$ を除いた $U_N$ と、南極 $S = (0,-1)$ を除いた $U_S$ をとる。$u = x/(1-y)$、$v = x/(1+y)$ はそれぞれ $\mathbb{R}$ への同相写像である。重なりの上で $uv = x^2/(1-y^2) = 1$ なので、座標変換は $v = 1/u$（$u \ne 0$）である)

- **2. 滑らかな整合性**
  - Definition 1.2-3 (滑らかな整合性：2つのチャートは、重ならないか、または座標変換が両方向とも $C^\infty$ 級であるとき、$C^\infty$ 級に整合的（smoothly compatible）であるという。どの2枚も整合的なアトラスを$C^\infty$ 級アトラス（smooth atlas）という。以下、$C^\infty$ 級であることを滑らかともいう)
  - Example 1.2-3 (整合しないチャート：$\mathbb{R}$ の2つのチャート $\varphi(x) = x$ と $\psi(x) = x^3$ は、どちらも同相写像である。$\psi \circ \varphi^{-1}(x) = x^3$ は滑らかだが、逆向きの $\varphi \circ \psi^{-1}(y) = y^{1/3}$ は $0$ で微分できない。よって2つは整合的でない)
  - Lemma 1.2-1 (整合性の伝播：$\mathcal{A}$ を $C^\infty$ 級アトラスとする。チャート $(V,\psi)$ と $(W,\chi)$ がともに $\mathcal{A}$ のすべてのチャートと整合的ならば、この2枚も整合的である)
  - Proof ($p \in V \cap W$ に対し、$p \in U$ となる $(U,\varphi) \in \mathcal{A}$ がある)
  - Remark (向きや長さはまだない：アトラスが与えるのは「どの関数が滑らかか」という情報だけです。2点間の距離や接線の長さ、角度は定まりません。それらを測るにはリーマン計量という追加の構造が必要で、微分幾何で扱います)

### §1.3 滑らかな多様体の定義
**内容:** $C^{\infty}$-アトラスの整合性、極大アトラスの存在と一意性

- **1. 極大アトラスと滑らかな構造**
  - Definition 1.3-1 (滑らかな多様体：他の $C^\infty$ 級アトラスに真に含まれない $C^\infty$ 級アトラスを極大アトラス（maximal atlas）、または$C^\infty$ 構造（微分構造、smooth structure）という。位相多様体と極大アトラスの組を滑らかな多様体（smooth manifold）、$C^\infty$ 級多様体、または可微分多様体という)
  - Example 1.3-1 (ユークリッド空間の標準構造：$\mathbb{R}^n$ では、恒等写像1枚のアトラスを含む極大アトラスを標準構造とする。そのチャートは、開集合 $U$ から開集合 $\varphi(U)$ への、$\varphi$ も $\varphi^{-1}$ も滑らかな写像の全体である。極座標もその1つである)
  - Theorem 1.3-1 (極大アトラスの存在と一意性：任意の $C^\infty$ 級アトラス $\mathcal{A}$ に対し、$\mathcal{A}$ を含む極大アトラスがただ1つ存在する)
  - Proof ($\mathcal{A}$ のすべてのチャートと整合的なチャートの全体を $\mathcal{M}$ とする。$\mathcal{A} \subset \mathcal{M}$ であり、Lemma 1.2-1 より $\mathcal{M}$ は $C^\infty$ 級アトラスである)
  - Proposition 1.3-1 (次元の一意性：滑らかな多様体の1点を含む2つのチャートが、それぞれ $\mathbb{R}^m$、$\mathbb{R}^n$ に値をもち整合的ならば、$m = n$ である)
  - Proof (座標変換 $F$ と逆向き $G$ は滑らかで $G \circ F = \mathrm{id}$、$F \circ G = \mathrm{id}$ である。連鎖律より、点でのヤコビ行列 $DF$（$n \times m$）と $DG$（$m \times n$）は $DG\,DF = I_m$、$DF\,DG = I_n$ を満たす)

- **2. 多様体を作る補題**
  - Lemma 1.3-1 (多様体の構成：集合 $M$、部分集合の族 $U_\alpha$、単射 $\varphi_\alpha : U_\alpha \to \mathbb{R}^n$ が次を満たすとする。 (1) $\varphi_\alpha(U_\alpha)$ と $\varphi_\alpha(U_\alpha \cap U_\beta)$ は開集合である。 (2) $\varphi_\beta \circ \varphi_\alpha^{-1}$ は滑らかである。 (3) 可算個の $U_\alpha$ が $M$ を覆う。 (4) $p \ne q$ ならば、ある $U_\alpha$ が両方を含むか、$p \in U_\alpha$、$q \in U_\beta$ で交わらないものがある。このとき $(U_\alpha, \varphi_\alpha)$ をチャートとする滑らかな多様体の構造が、$M$ にただ1つ定まる)
  - Proof (すべての $\alpha$ で $\varphi_\alpha(O \cap U_\alpha)$ が開となる $O \subset M$ を開集合と定めると、位相になる。(1)(2) より $\varphi_\alpha$ による開集合の逆像は開で、$\varphi_\alpha$ は同相写像になる)
  - Example 1.3-2 (有限次元ベクトル空間：$n$ 次元実ベクトル空間 $V$ の基底が定める座標 $V \to \mathbb{R}^n$ は全単射である。別の基底との座標変換は正則行列による線形写像で滑らかなので、$V$ は基底の選び方によらない滑らかな構造をもつ)
  - Remark (異なる滑らかな構造：$\mathbb{R}$ にチャート $\psi(x) = x^3$ 1枚で定めた構造は、標準構造と異なります（Example 1.2-3）。ただし§2.1 で見るように、2つは微分同相です)

### §1.4 多様体の例
**内容:** 球面・トーラス・実射影空間・リー群の多様体構造

- **1. 球面とトーラス**
  - Example 1.4-1 (球面：$S^n = \{x \in \mathbb{R}^{n+1} \mid |x| = 1\}$ を考える。北極と南極を除いた集合の上の立体射影を $u = \frac{(x_1, \ldots, x_n)}{1 - x_{n+1}}, v = \frac{(x_1, \ldots, x_n)}{1 + x_{n+1}}$ とする。逆写像は $x = (2u, |u|^2 - 1)/(|u|^2+1)$ で連続である。座標変換は $v = u/|u|^2$（$u \ne 0$）で滑らかなので、$S^n$ は $n$ 次元の滑らかな多様体である)
  - Example 1.4-2 (トーラス：$T^n = S^1 \times \cdots \times S^1$（$n$ 個）を $n$ 次元トーラス（torus）という。角 $\theta_i$ を長さ $2\pi$ 未満の区間で選んだものが局所座標で、座標変換は各成分に $2\pi$ の整数倍を加えるだけである)

- **2. 実射影空間**
  - Definition 1.4-1 (実射影空間：$\mathbb{R}^{n+1}$ の原点を通る直線の全体を $n$ 次元実射影空間（real projective space）といい、$\mathbb{R}P^n$ と書く。$x \ne 0$ が張る直線を $[x_0 : \cdots : x_n]$ と表し、同次座標という)
  - Example 1.4-3 (射影直線：$\mathbb{R}P^1$ の点は $[x_0 : x_1]$ で、$[2 : 4] = [1 : 2]$ である。$x_0 \ne 0$ の直線は傾き $t = x_1/x_0$ で、$x_1 \ne 0$ の直線は $s = x_0/x_1$ で表される。重なりでは $s = 1/t$ である)
  - Proposition 1.4-1 (射影空間の多様体構造：$\mathbb{R}P^n$ は $n$ 次元の滑らかなコンパクト多様体である)
  - Proof ($U_i = \{x_i \ne 0\}$ とし、$\varphi_i$ を、$x_j/x_i$（$j \ne i$）を並べる写像とする。$\varphi_i : U_i \to \mathbb{R}^n$ は全単射で、座標変換の成分は $x_k/x_j = (x_k/x_i)/(x_j/x_i)$ という有理式なので滑らかである)

- **3. リー群**
  - Definition 1.4-2 (リー群：群であり滑らかな多様体でもある $G$ で、積 $G \times G \to G$ と逆元をとる写像 $G \to G$ が滑らかなものをリー群（Lie group）という)
  - Example 1.4-4 (一般線形群：一般線形群 $GL(n,\mathbb{R})$（$GL_n(\mathbb{R})$ とも書く）は、$\det A \ne 0$ となる $n$ 次実行列の全体である。$\det$ は連続なので、$\mathbb{R}^{n^2}$ の開集合で $n^2$ 次元の多様体である。積の成分は多項式、逆行列の成分は余因子を $\det A$ で割った有理式なので、リー群である)
  - Remark (射影幾何と配置空間：$\mathbb{R}P^2$ は、平行線が無限遠で交わる射影幾何の舞台です。ロボットの腕の姿勢の全体はトーラスに、剛体の向きの全体は回転群になります。力学で現れる「取りうる状態の空間」の多くは多様体です)

### §1.5 1の分割の存在定理
**内容:** 多様体のパラコンパクト性（第二可算性からの導出）を用いた滑らかな1の分割の構成、大域的構成への応用の概観

- **1. 隆起関数**
  - Lemma 1.5-1 (平坦な関数：$h(t) = e^{-1/t}$（$t > 0$）、$h(t) = 0$（$t \le 0$）は $\mathbb{R}$ 上で $C^\infty$ 級である)
  - Proof ($t > 0$ での $k$ 次導関数は、帰納法により多項式 $P_k$ を用いて $P_k(1/t)e^{-1/t}$ と書ける。$s = 1/t \to \infty$ で $P(s)e^{-s} \to 0$ なので、$h^{(k)}(t) \to 0$（$t \to +0$）である)
  - Lemma 1.5-2 (隆起関数：$\mathbb{R}^n$ 上の滑らかな関数 $\rho$ で、$0 \le \rho \le 1$、$|x| \le 1$ で $\rho = 1$、$|x| \ge 2$ で $\rho = 0$ となるものがある)
  - Proof (次のように定める。 $\rho(x) = \frac{h(4 - |x|^2)}{h(4 - |x|^2) + h(|x|^2 - 1)}$ $4 - |x|^2$ と $|x|^2 - 1$ の少なくとも一方は正なので、分母は正である)

- **2. パラコンパクト性と1の分割**
  - Lemma 1.5-3 (座標球による細分：滑らかな多様体 $M$ の任意の開被覆 $\mathcal{O}$ に対し、可算個のチャート $(V_k, \varphi_k)$ で次を満たすものがある。 (1) 各 $V_k$ は $\mathcal{O}$ のある元に含まれ、$\varphi_k(V_k) = B(3)$ である。 (2) $\{V_k\}$ は局所有限である。 (3) $W_k = \varphi_k^{-1}(B(1))$ の全体が $M$ を覆う)
  - Proof (第二可算かつ局所コンパクトなので、閉包がコンパクトな開集合の可算被覆 $G_1, G_2, \ldots$ がある。コンパクト集合の列を次のように作る。$K_1 = \overline{G_1}$ とし、$K_j$ を覆う有限個の $G_i$ に $G_{j+1}$ を加えた和の閉包を $K_{j+1}$ とする)
  - Definition 1.5-1 (滑らかな1の分割：開被覆 $\{O_\alpha\}$ に対し、滑らかな関数の族 $\{\psi_\alpha\}$ が次を満たすとき、$\{O_\alpha\}$ に従属する1の分割（partition of unity）という。 $0 \le \psi_\alpha \le 1$ で、台 $\mathrm{supp}\,\psi_\alpha$ は $O_\alpha$ に含まれる。；台の族は局所有限である。；すべての点で次が成り立つ。； $\sum_\alpha\psi_\alpha = 1$)
  - Example 1.5-1 (直線の2枚の被覆：$\mathbb{R} = (-\infty, 1) \cup (-1, \infty)$ とする。$h$ を Lemma 1.5-1 の関数とし $\psi(x) = \frac{h(1/2 - x)}{h(1/2 - x) + h(x + 1/2)}$ とすると、$\psi$ と $1 - \psi$ は、この被覆に従属する1の分割である)
  - Theorem 1.5-1 (1の分割の存在定理：滑らかな多様体の任意の開被覆 $\{O_\alpha\}$ に対し、それに従属する滑らかな1の分割が存在する)
  - Proof (Lemma 1.5-3 のチャートと Lemma 1.5-2 の $\rho$ を使う。$V_k$ 上で $\rho \circ \varphi_k$、外で $0$ とした関数 $\rho_k$ は滑らかである)
  - Corollary 1.5-1 (切断関数：$A$ を閉集合、$O \supset A$ を開集合とする。滑らかな $f : M \to [0,1]$ で、$A$ 上で $f = 1$、$\mathrm{supp}\,f \subset O$ となるものがある)
  - Proof (開被覆 $\{O, M \setminus A\}$ に従属する1の分割の、$O$ に対応する関数を $f$ とする。もう一方は $A$ 上で $0$ なので、$A$ 上で $f = 1$ である)
  - Remark (大域的な構成の道具：1の分割は、局所的な構成を足し合わせて全体の構成を得る方法です。第7章の微分形式の積分や体積形式の存在がその例です。複素解析的な多様体には1の分割がないため、貼り合わせの障害を測るコホモロジーの理論が必要になります)

---

## Chapter 2: 滑らかな写像と接空間
**テーマ:** 滑らかな写像・微分同相・接ベクトルの定義・接写像

### §2.1 滑らかな写像と微分同相
**内容:** チャートを介した滑らかさの定義、微分同相の例

- **1. 滑らかな写像**
  - Definition 2.1-1 (滑らかな写像：滑らかな多様体の間の写像 $F : M \to N$ が滑らか（smooth、$C^\infty$ 級）であるとは、各点 $p$ に、$p$ のチャート $(U,\varphi)$ と $F(p)$ のチャート $(V,\psi)$ で $F(U) \subset V$ となり $\psi \circ F \circ \varphi^{-1} : \varphi(U) \to \psi(V)$ が $C^\infty$ 級となるものがとれることをいう。$M$ 上の実数値の滑らかな関数の全体を $C^\infty(M)$ と書く)
  - Example 2.1-1 (球面から射影空間へ：$\pi : S^n \to \mathbb{R}P^n$、$\pi(x) = [x]$ は滑らかである。実際、$x_i \ne 0$ の部分では、$\mathbb{R}P^n$ の座標は $x_j/x_i$ で、$S^n$ の立体射影の座標の有理式として表される)
  - Proposition 2.1-1 (基本性質：(1) 滑らかな写像は連続で、その座標表示はどのチャートの組でも滑らかである。 (2) 滑らかな写像の合成は滑らかである)
  - Proof ((1) 定義のチャートで $F = \psi^{-1} \circ (\psi F \varphi^{-1}) \circ \varphi$ なので、$p$ の近くで連続である)

- **2. 微分同相**
  - Definition 2.1-2 (微分同相写像：滑らかな全単射 $F : M \to N$ で、逆写像も滑らかなものを微分同相写像（diffeomorphism）という。そのような写像があるとき、$M$ と $N$ は微分同相（diffeomorphic）であるといい、$M \cong N$ と書く)
  - Example 2.1-2 (射影直線と円周：$F : \mathbb{R}P^1 \to S^1$ を次で定める。 $F([a : b]) = \frac{(a^2 - b^2,\ 2ab)}{a^2 + b^2}$ 定数倍しても値は変わらない。逆写像は、$(x,y) \ne (-1,0)$ で $[1+x : y]$、$(x,y) \ne (1,0)$ で $[y : 1-x]$ と表される。どちらも滑らかなので、$F$ は微分同相写像である)
  - Example 2.1-3 (2つの構造をもつ直線：$\mathbb{R}_\psi$ をチャート $\psi(x) = x^3$ で構造を入れた直線とする。$F : \mathbb{R} \to \mathbb{R}_\psi$、$F(x) = x^{1/3}$ の座標表示は $\psi(F(x)) = x$ である。逆写像の表示も恒等写像なので、$F$ は微分同相写像である。構造は異なるが、多様体としては同じである)
  - Remark (分類という問題：連結な1次元の滑らかな多様体は、微分同相を除いて直線と円周の2つしかありません。2次元の閉じた曲面は、向き付け可能性と種数で分類されます。次元が上がると分類は急激に難しくなり、不変量の構成が重要になります。第8章のコホモロジーはその代表です)

### §2.2 接空間の定義
**内容:** 曲線の速度ベクトルによる定義と導分による定義の同値性

- **1. 導分としての接ベクトル**
  - Definition 2.2-1 (接ベクトルと接空間：点 $p \in M$ に対し、線形写像 $v : C^\infty(M) \to \mathbb{R}$ で $v(fg) = f(p)\,v(g) + g(p)\,v(f)$ を満たすものを、$p$ における接ベクトル（tangent vector）、または $p$ における導分という。その全体は実ベクトル空間をなし、接空間（tangent space） $T_pM$ という)
  - Example 2.2-1 (方向微分：$\mathbb{R}^n$ の点 $p$ とベクトル $a$ に対し、$\displaystyle v(f) = \sum a^i\,\partial f/\partial x^i(p)$ は積の微分法則を満たすので、$p$ における接ベクトルである)
  - Lemma 2.2-1 (局所性：$v \in T_pM$ とする。 (1) $f$ が定数ならば $v(f) = 0$ である。 (2) $p$ のある近傍で $f = g$ ならば $v(f) = v(g)$ である)
  - Proof ((1) $v(1) = v(1 \cdot 1) = 2v(1)$ より $v(1) = 0$ で、線形性を使う。(2) $h = f - g$ が近傍 $O$ で $0$ とする)
  - Lemma 2.2-2 (アダマールの補題：$f$ を $a \in \mathbb{R}^n$ を中心とする開球で滑らかとする。滑らかな $g_i$ で $g_i(a) = \partial f/\partial x^i(a)$ となり、次を満たすものがある。 $f(x) = f(a) + \sum_{i=1}^n(x^i - a^i)g_i(x)$)
  - Proof (次のように定めればよい。 $g_i(x) = \int_0^1\frac{\partial f}{\partial x^i}(a + t(x-a))\,dt$ 等式は $t \mapsto f(a + t(x-a))$ の微分を $0$ から $1$ まで積分したものである)

- **2. 座標による基底**
  - Definition 2.2-2 (座標ベクトル：$p \in U$ に対し、次で定まる接ベクトルを座標ベクトルという。 $\Bigl(\frac{\partial}{\partial x^i}\Bigr)_p f = \frac{\partial(f \circ \varphi^{-1})}{\partial x^i}(\varphi(p))$)
  - Example 2.2-2 (極座標：平面の極座標では、$(\partial/\partial r)f = f_x\cos\theta + f_y\sin\theta$ である。すなわち $\partial/\partial r = \cos\theta\,\partial/\partial x + \sin\theta\,\partial/\partial y$ となる。同様に $\partial/\partial\theta = -r\sin\theta\,\partial/\partial x + r\cos\theta\,\partial/\partial y$ である)
  - Theorem 2.2-1 (接空間の基底：$n$ 次元多様体の接空間 $T_pM$ は $n$ 次元で、座標ベクトルが基底をなす。各 $v \in T_pM$ は次のように表される。 $v = \sum_{i=1}^n v(x^i)\Bigl(\frac{\partial}{\partial x^i}\Bigr)_p$)
  - Proof ($a = \varphi(p)$ とする。Lemma 2.2-2 を $f \circ \varphi^{-1}$ に使うと、$p$ の近くで $\displaystyle f = f(p) + \sum(x^i - a^i)(g_i \circ \varphi)$ である)
  - Corollary 2.2-1 (基底の変換則：2つの局所座標 $x^i$、$y^j$ の重なりで、次が成り立つ。 $\frac{\partial}{\partial x^i} = \sum_{j=1}^n\frac{\partial y^j}{\partial x^i} \frac{\partial}{\partial y^j}$)
  - Proof (Theorem 2.2-1 を座標 $y^j$ と $v = \partial/\partial x^i$ に適用する。$v(y^j) = \partial y^j/\partial x^i$ である)

- **3. 曲線の速度ベクトル**
  - Definition 2.2-3 (速度ベクトル：曲線 $\gamma$ の $t_0$ における速度ベクトル（velocity vector） $\gamma'(t_0) \in T_{\gamma(t_0)}M$ を $\gamma'(t_0)f = (f \circ \gamma)'(t_0)$ で定める)
  - Example 2.2-3 (円周上の運動：$\gamma(t) = (\cos t, \sin t) \in \mathbb{R}^2$ では $\gamma'(0)f = f_y(1,0)$ である。よって $\gamma'(0) = (\partial/\partial y)_{(1,0)}$ で、通常の速度 $(0,1)$ に対応する)
  - Theorem 2.2-2 (2つの定義の同値性：すべての接ベクトル $v \in T_pM$ は、ある曲線の速度ベクトルである。また2曲線の速度ベクトルが等しいことは、チャートで表した速度 $(\varphi\circ\gamma)'(0)$ が等しいことと同値である)
  - Proof (座標で $\gamma(t) = \varphi^{-1}(\varphi(p) + ta)$ とおく。連鎖律より $\gamma'(0)f = \sum_i a^i \Bigl(\frac{\partial}{\partial x^i}\Bigr)_pf$ である)
  - Remark (なぜ導分で定義するのか：導分による定義は、チャートを使わずに書けて、ベクトル空間の構造が最初から明らかです。一方、曲線による定義は直感的です。次章以降は、場面に応じて両方の見方を使い分けます)

### §2.3 接写像
**内容:** 写像の微分の接空間による定式化、連鎖律との対応

- **1. 微分の定義**
  - Definition 2.3-1 (写像の微分：滑らかな $F : M \to N$ と $p \in M$ に対し、$dF_p : T_pM \to T_{F(p)}N$ を次で定める。 $(dF_pv)(g) = v(g \circ F)$ $dF_p$ を $F$ の $p$ における微分（differential）、または接写像（tangent map）といい、$F_{*p}$、$T_pF$ とも書く)
  - Example 2.3-1 (線形写像の微分：線形写像 $L : \mathbb{R}^m \to \mathbb{R}^n$ は、曲線 $p + ta$ を $Lp + tLa$ に移す。$T_p\mathbb{R}^m$ を $\mathbb{R}^m$ と同一視すれば、$dL_p = L$ である)
  - Proposition 2.3-1 (連鎖律：$dF_p$ は線形で、次が成り立つ。 $d(G \circ F)_p = dG_{F(p)} \circ dF_p$ また恒等写像の微分は恒等写像である。とくに微分同相写像の微分は線形同型である)
  - Proof (線形性は定義から従う。$(d(G\circ F)v)h = v(h \circ G \circ F) = (dF\,v)(h \circ G)$ で、これは $(dG(dF\,v))h$ に等しい。恒等写像の主張は明らかに定義どおりである)

- **2. 座標表示**
  - Proposition 2.3-2 (ヤコビ行列による表示：局所座標 $x^i$、$y^j$ で $F$ の成分を $F^j = y^j \circ F$ とすると、次が成り立つ。 $dF_p\Bigl(\frac{\partial}{\partial x^i}\Bigr) = \sum_j\frac{\partial F^j}{\partial x^i}(p) \frac{\partial}{\partial y^j}$ すなわち $dF_p$ の表現行列はヤコビ行列である)
  - Proof (Theorem 2.2-1 より、$y^j$ の係数は $dF_p(\partial/\partial x^i)$ を $y^j$ に作用させた値 $(\partial/\partial x^i)(y^j \circ F)$ である)
  - Example 2.3-2 (行列式の微分：$\det : GL(n,\mathbb{R}) \to \mathbb{R}$ を考える。単位行列 $I$ で、曲線 $I + tH$ に沿って $\det(I + tH) = 1 + t\,\mathrm{tr}\,H + (t \text{の2次以上})$ である。よって $d(\det)_I(H) = \mathrm{tr}\,H$ となる。一般の $A$ では $\det(A + tH) = \det A\,\det(I + tA^{-1}H)$ より、次を得る。 $d(\det)_A(H) = \det A \cdot \mathrm{tr}(A^{-1}H)$)
  - Proposition 2.3-3 (微分が零の写像：$M$ が連結で、すべての点で $dF_p = 0$ ならば、$F$ は定値写像である)
  - Proof (連結な座標球の上で、Proposition 2.3-2 より座標表示の偏導関数はすべて $0$ なので、$F$ は定値である。よって各値の逆像 $F^{-1}(q)$ は開集合である。$N$ はハウスドルフなので逆像は閉集合でもある。$M$ の連結性より、$F$ は定値である)
  - Remark (関手としての接写像：多様体に接空間を、写像に接写像を対応させる操作は、合成と恒等写像を保ちます。このような対応を関手といいます。接空間が線形代数の対象なので、非線形な写像の問題を線形代数に移して調べられます。第3章はその実例です)

---

## Chapter 3: 部分多様体
**テーマ:** 逆関数定理・定ランク定理・はめ込み・埋め込み・正則値定理

### §3.1 逆関数定理の多様体版
**内容:** 微分が同型ならば局所微分同相であること、微分積分学の逆写像定理の拡張

- **1. ユークリッド空間での準備**
  - Lemma 3.1-1 (逆写像の滑らかさ：開集合の間の $C^1$ 級の全単射 $f$ で、逆写像 $g$ も $C^1$ 級のものがある。$f$ が $C^\infty$ 級ならば、$g$ も $C^\infty$ 級である)
  - Proof ($g$ のヤコビ行列は $J_g(y) = J_f(g(y))^{-1}$ である。逆行列の成分は、余因子を行列式で割った有理式なので、行列に滑らかに依存する。$g$ が $C^k$ 級ならば、右辺は $C^k$ 級の写像の合成である。よって $J_g$ は $C^k$ 級で、$g$ は $C^{k+1}$ 級となる)

- **2. 多様体の逆関数定理**
  - Definition 3.1-1 (局所微分同相写像：滑らかな $F : M \to N$ が、各点 $p$ の開近傍 $U$ を開集合 $F(U)$ に微分同相に移すとき、局所微分同相写像（local diffeomorphism）という)
  - Example 3.1-1 (直線を円周に巻く：$F : \mathbb{R} \to S^1$、$F(t) = (\cos t, \sin t)$ は、長さ $2\pi$ 未満の開区間を開弧に微分同相に移すので、局所微分同相写像である。$F(0) = F(2\pi)$ なので、微分同相写像ではない)
  - Theorem 3.1-1 (逆関数定理：滑らかな $F : M \to N$ の点 $p$ で $dF_p$ が線形同型ならば、$p$ の開近傍 $U$ で、$F : U \to F(U)$ が開集合への微分同相写像となるものがある)
  - Proof ($p$ と $F(p)$ のチャートで表した写像を $f$ とする。$dF_p$ が同型なので次元は等しく、Proposition 2.3-2 より $f$ のヤコビ行列は正則である。2-2 微分積分学II の Theorem 9.2-2 より $f$ は局所的に $C^1$ 級の逆をもち、Lemma 3.1-1 よりその逆は滑らかである)
  - Corollary 3.1-1 (大域化：すべての点で $dF_p$ が同型ならば、$F$ は局所微分同相写像で、開写像である。さらに全単射ならば、微分同相写像である)
  - Proof (前半は Theorem 3.1-1 による。全単射の場合、逆写像は各点の近くで局所的な逆と一致するので滑らかである)
  - Corollary 3.1-2 (座標の判定：$n$ 次元多様体の点 $p$ の近くの滑らかな関数 $f^1, \ldots, f^n$ について、$F = (f^1, \ldots, f^n)$ の微分 $dF_p$ が同型ならば、$f^1, \ldots, f^n$ は $p$ の近くの局所座標である)
  - Proof (Theorem 3.1-1 より $F$ は $p$ の近傍から $\mathbb{R}^n$ の開集合への微分同相写像である。座標変換が滑らかなので、極大アトラスに属する)
  - Example 3.1-2 (極座標が使える範囲：$F(r,\theta) = (r\cos\theta, r\sin\theta)$ のヤコビ行列の行列式は $r$ である。$r \ne 0$ の点の近くでは局所微分同相だが、$\theta$ が $2\pi$ ずれた点は同じ点に移る。局所的な逆は、大域的な逆を意味しない)
  - Remark (仮定を外すと：$f(x) = x^3$ は滑らかな全単射ですが、$f'(0) = 0$ で、逆写像は $0$ で微分できません。微分が同型であることは、逆が「滑らかに」存在するための本質的な条件です)

### §3.2 定ランク定理
**内容:** 階数が一定の写像の局所標準形、沈め込みとはめ込みの標準形

- **1. 階数・はめ込み・沈め込み**
  - Definition 3.2-1 (階数・はめ込み・沈め込み：線形写像 $dF_p$ の階数を、$F$ の $p$ における階数（rank）という。すべての点で $dF_p$ が単射な滑らかな写像をはめ込み（immersion）、すべての点で全射なものを沈め込み（submersion）という)
  - Example 3.2-1 (曲線と射影：$t \mapsto (t^2, t^3)$ は $t = 0$ で微分が $0$ なので、はめ込みではない。直積からの射影 $M \times N \to M$ は沈め込みである。曲線 $t \mapsto (\cos t, \sin t)$ ははめ込みである)

- **2. 定ランク定理**
  - Theorem 3.2-1 (定ランク定理：$M$ を $m$ 次元、$N$ を $n$ 次元とし、$F : M \to N$ の階数が $p$ の近傍で一定値 $r$ とする。このとき $p$ と $F(p)$ の局所座標で、$F$ が次の形になるものがある。 $(x^1, \ldots, x^m) \mapsto (x^1, \ldots, x^r, 0, \ldots, 0)$)
  - Proof (座標で考えて、$F$ は $0$ の近くから $\mathbb{R}^n$ への写像で $F(0) = 0$ とする。座標の順番を入れ替え、$DF(0)$ の左上の $r$ 次小行列は正則としてよい)

- **3. はめ込みと沈め込みの標準形**
  - Corollary 3.2-1 (標準形：(1) はめ込みは、局所的に $x \mapsto (x, 0)$ の形になる。 (2) 沈め込みは、局所的に $(x,y) \mapsto x$ の形になる)
  - Proof ($dF_p$ の階数が $m$ または $n$ という最大値のとき、ある最大次数の小行列式が $0$ でない。連続性よりこれは近くでも $0$ でないので、階数は近傍で一定である。Theorem 3.2-1 を $r = m$、$r = n$ の場合に適用する)
  - Corollary 3.2-2 (局所切断：沈め込み $F : M \to N$ は開写像である。また各 $p$ に対し、$F(p)$ の近傍 $V$ と滑らかな $s : V \to M$ で、$F \circ s = \mathrm{id}_V$、$s(F(p)) = p$ となるものがある)
  - Proof (Corollary 3.2-1 (2) の座標で、$F$ は射影である。射影は開写像であり、$p$ の座標を $(x_0,y_0)$ とすれば $s(x) = (x, y_0)$ が求める写像である)
  - Example 3.2-2 (階数が変わる写像：$F(x,y) = (x, xy)$ のヤコビ行列は、$x \ne 0$ で階数 $2$、$x = 0$ で階数 $1$ である。直線 $x = 0$ 全体が原点につぶれ、原点の近くでは定ランク定理の形にならない)
  - Remark (線形代数との対応：階数 $r$ の行列は、両側から正則行列を掛けて、左上が単位行列で残りが $0$ の形にできました。定ランク定理は、これを非線形な写像に拡張したものです。正則行列の役割を、局所微分同相写像が果たします)

### §3.3 はめ込みと埋め込み
**内容:** 定義と違い、部分多様体としての像の条件

- **1. 埋め込み**
  - Definition 3.3-1 (埋め込み：はめ込み $F : N \to M$ が、像 $F(N)$（部分空間の位相）への同相写像であるとき、埋め込み（embedding）という)
  - Example 3.3-1 (8の字曲線：$\beta : (-\pi,\pi) \to \mathbb{R}^2$、$\beta(t) = (\sin 2t, \sin t)$ は単射なはめ込みである。しかし像は8の字の形のコンパクト集合で、定義域はコンパクトでない。よって像への同相写像ではなく、埋め込みではない)
  - Proposition 3.3-1 (コンパクトな場合：$N$ がコンパクトならば、単射なはめ込み $F : N \to M$ は埋め込みである)
  - Proof ($F : N \to F(N)$ はコンパクト空間からハウスドルフ空間への連続な全単射なので、同相写像である（2-5 位相空間論 の Theorem 7.3-2）)

- **2. 部分多様体**
  - Definition 3.3-2 (部分多様体：$M$ を $n$ 次元とする。部分集合 $S$ の各点 $p$ に、$M$ のチャート $(U,\varphi)$ で $\varphi(U \cap S) = \varphi(U) \cap (\mathbb{R}^k \times \{0\})$ となるものがとれるとき、$S$ を $k$ 次元の部分多様体（submanifold）、または埋め込まれた部分多様体という。このチャートを $S$ に適合したチャートという)
  - Example 3.3-2 (グラフ：滑らかな $f : \mathbb{R}^k \to \mathbb{R}^{n-k}$ のグラフは部分多様体である。微分同相写像 $(x,y) \mapsto (x, y - f(x))$ が適合したチャートになる)
  - Proposition 3.3-2 (値域の制限：$S \subset M$ を部分多様体とする。滑らかな $G : P \to M$ の像が $S$ に含まれるならば、$G$ は $S$ への写像としても滑らかである)
  - Proof ($S$ の位相は部分空間の位相なので、$G : P \to S$ は連続である。適合したチャートで、$G$ の座標表示の後ろ $n-k$ 成分は $0$ で、前の $k$ 成分は滑らかである。これが $S$ への写像の座標表示である)
  - Theorem 3.3-1 (埋め込みの像：$F : N \to M$ が埋め込みならば、$F(N)$ は部分多様体で、$F : N \to F(N)$ は微分同相写像である)
  - Proof ($q = F(p)$ とする。Corollary 3.2-1 (1) より、$p$ の近傍 $W$ と $q$ のチャート $(V,\psi)$ で $F$ は $x \mapsto (x,0)$ となる)
  - Example 3.3-3 (トーラス上の直線：$F : \mathbb{R} \to T^2$、$F(t) = (e^{it}, e^{i\alpha t})$ は、$\alpha$ が無理数なら単射なはめ込みである。$\alpha$ の整数倍の小数部分は区間内で稠密なので、像は $T^2$ で稠密になる。像の点の近くには無数の枝が集まり、部分多様体ではない)
  - Remark (埋め込み定理への展望：すべての $n$ 次元の滑らかな多様体は、$\mathbb{R}^{2n}$ に埋め込めます（ホイットニーの埋め込み定理）。つまり抽象的に定義した多様体も、ユークリッド空間の中の図形として実現できます。証明は微分トポロジーで扱います)

### §3.4 正則値定理
**内容:** 正則値の定義、逆像が部分多様体になるための条件と証明、陰関数定理の多様体版としての位置づけ

- **1. 正則値**
  - Definition 3.4-1 (正則点と正則値：滑らかな $F : M \to N$ について、$dF_p$ が全射である点 $p$ を正則点（regular point）、そうでない点を臨界点（critical point）という。$q \in N$ の逆像がすべて正則点からなるとき、$q$ を正則値（regular value）という。そうでない値を臨界値という)
  - Example 3.4-1 (高さ関数：$f(x,y,z) = x^2 + y^2 + z^2$ の微分は $(2x,2y,2z)$ で、原点以外で全射である。よって $0$ 以外の実数は正則値で、$0$ は臨界値である。逆像が空である負の数も正則値とする)

- **2. 正則値定理**
  - Theorem 3.4-1 (正則値定理：$F : M \to N$ を滑らか、$\dim M = m$、$\dim N = n$ とし、$q$ を正則値とする。$S = F^{-1}(q)$ が空でなければ、$S$ は $m-n$ 次元の部分多様体で、次が成り立つ。 $T_pS = \mathrm{Ker}\,dF_p$)
  - Proof ($p \in S$ では $dF_p$ が全射なので、Corollary 3.2-1 (2) と同じく、$p$ の近くで $F$ は $(x,y) \mapsto x$、$x \in \mathbb{R}^n$ の形になる（$q$ の座標を $0$ とする）。このとき $S$ は $x = 0$ で与えられるので、部分多様体である)
  - Example 3.4-2 (球面：$S^n = f^{-1}(1)$、$f(x) = |x|^2$ は部分多様体で、$T_pS^n = \mathrm{Ker}\,df_p = \{v \mid \langle p, v\rangle = 0\}$ である。接ベクトルは位置ベクトルに直交する)
  - Example 3.4-3 (直交群：$F(A) = A^\top A$ を、$n$ 次行列から対称行列の空間への写像とする。$F^{-1}(I) = O(n)$ である。 $dF_A(H) = A^\top H + H^\top A$ $A \in O(n)$ と対称行列 $S$ に対し $H = AS/2$ とすると $dF_A(H) = S$ なので、$I$ は正則値である。よって $O(n)$ は $n(n-1)/2$ 次元の部分多様体で、$T_IO(n)$ は交代行列の全体である)

- **3. 仮定が必要な理由**
  - Example 3.4-4 (臨界値の逆像：$x^2 - y^2 = 0$ は交差する2直線で、原点で多様体でない。$y^2 - x^3 = 0$ は原点で尖る曲線で、部分多様体でない。一方 $x^2 = 0$ は直線で部分多様体だが、$\mathrm{Ker}\,df_p$ は平面全体になり、接空間と一致しない)
  - Remark (臨界値は少ない：滑らかな写像の臨界値の集合は、測度が $0$ です（サードの定理）。したがって「ほとんどすべての」値の逆像は部分多様体になります。この定理と、その横断性への応用は微分トポロジーで扱います)

---

## Chapter 4: 接束とベクトル場
**テーマ:** ベクトル束・接束・ベクトル場・フロー・リー括弧積・フロベニウスの定理

### §4.1 ベクトル束の定義
**内容:** ベクトル束の一般的な定義、局所自明性と遷移関数、切断の概念

- **1. ベクトル束の定義**
  - Definition 4.1-1 (ベクトル束：滑らかな全射 $\pi : E \to M$ で、各ファイバー $E_p = \pi^{-1}(p)$ が $k$ 次元実ベクトル空間であり、次を満たすものを階数 $k$ のベクトル束（vector bundle）という。$M$ の各点に開近傍 $U$ と微分同相写像 $\Phi : \pi^{-1}(U) \to U \times \mathbb{R}^k$ があって、各 $E_p$ を $\{p\} \times \mathbb{R}^k$ に線形同型に移す。$\Phi$ を局所自明化（local trivialization）という。$E$ を全空間、$M$ を底空間という)
  - Example 4.1-1 (自明束とメビウス束：$M \times \mathbb{R}^k$ は自明束（trivial bundle）である。また $\mathbb{R}^2$ で $(\theta, v)$ と $(\theta + 2\pi, -v)$ を同一視した空間は、$\theta$ を角とする円周上の階数 $1$ のベクトル束になる。これをメビウス束という。1周すると向きが反転する帯である)
  - Definition 4.1-2 (変換関数：局所自明化 $\Phi_\alpha$、$\Phi_\beta$ の重なりで $\Phi_\alpha \circ \Phi_\beta^{-1}(p, v) = (p,\ g_{\alpha\beta}(p)v)$ となる滑らかな $g_{\alpha\beta} : U_\alpha \cap U_\beta \to GL(k,\mathbb{R})$ を変換関数（transition function）という)
  - Example 4.1-2 (メビウス束の変換関数：円周を2つの開弧 $U_1$、$U_2$ で覆うと、重なりは2つの弧になる。メビウス束では、一方の弧で $g_{12} = 1$、他方の弧で $g_{12} = -1$ にとれる)
  - Proposition 4.1-1 (コサイクル条件：3つの自明化の重なりで $g_{\alpha\beta}g_{\beta\gamma} = g_{\alpha\gamma}$ が成り立ち、$g_{\alpha\alpha}$ は単位行列である)
  - Proof ($\Phi_\alpha\Phi_\gamma^{-1} = (\Phi_\alpha\Phi_\beta^{-1})(\Phi_\beta\Phi_\gamma^{-1})$ の第2成分を比べる。$\Phi_\alpha\Phi_\alpha^{-1}$ は恒等写像である)
  - Theorem 4.1-1 (束の構成定理：各点 $p$ に $k$ 次元ベクトル空間 $E_p$ があり、$M$ の開被覆 $U_\alpha$ の上で線形同型 $\Phi_{\alpha,p} : E_p \to \mathbb{R}^k$ が与えられているとする。$g_{\alpha\beta}(p) = \Phi_{\alpha,p}\Phi_{\beta,p}^{-1}$ が $p$ について滑らかならば、$\displaystyle E = \bigsqcup_pE_p$ は、$\Phi_\alpha$ を局所自明化とするベクトル束の構造をただ1つもつ)
  - Proof ($M$ は第二可算なので、$U_\alpha$ に含まれる可算個の座標近傍 $(V_i, \varphi_i)$ で $M$ を覆える。$\pi^{-1}(V_i)$ に座標 $e \mapsto (\varphi_i(\pi e), \Phi_{\alpha,\pi e}e)$ を与える)

- **2. 切断**
  - Definition 4.1-3 (切断と標構：滑らかな $s : M \to E$ で $\pi \circ s = \mathrm{id}$ となるものを、$E$ の切断（section）という。その全体を $\Gamma(E)$ と書く。開集合 $U$ 上の切断 $s_1, \ldots, s_k$ が各点でファイバーの基底をなすとき、局所標構（local frame）という)
  - Example 4.1-3 (自明束の切断：$M \times \mathbb{R}^k$ の切断は $s(p) = (p, f(p))$ の形で、滑らかな $f : M \to \mathbb{R}^k$ と同じものである。どの束にも、各点で零ベクトルをとる零切断がある)
  - Proposition 4.1-2 (自明性の判定：階数 $k$ のベクトル束が自明束と束同型であることは、$M$ 全体で定義された標構が存在することと同値である。束同型とは、ファイバーを保ちファイバーごとに線形な微分同相写像である)
  - Proof (同型があれば、自明束の標準基底の切断を移せばよい。逆に標構 $s_i$ があるとき、$\displaystyle (p, v) \mapsto \sum v^is_i(p)$ はファイバーごとに線形同型な滑らかな全単射である。局所自明化で見ると正則な行列値関数を掛ける写像なので、逆も滑らかである)
  - Example 4.1-4 (メビウス束は自明でない：メビウス束の切断は、$f(\theta + 2\pi) = -f(\theta)$ を満たす関数 $f$ にあたる。中間値の定理より $f$ はどこかで $0$ になる。いたるところ $0$ でない切断がないので、Proposition 4.1-2 より自明でない)
  - Remark (ゲージ理論の舞台：物理学のゲージ理論では、電磁場や素粒子の場はベクトル束の切断で、ポテンシャルは束の上の接続で表されます。束の「ねじれ」は特性類という不変量で測られます。これらは微分幾何以降の話題です)

### §4.2 接束とベクトル場
**内容:** 接束$TM$のベクトル束構造の確認、滑らかなベクトル場の定義

- **1. 接束**
  - Theorem 4.2-1 (接束：$n$ 次元多様体 $M$ に対し、$\displaystyle TM = \bigsqcup_pT_pM$ は階数 $n$ のベクトル束で、$2n$ 次元の滑らかな多様体である。これを接束（tangent bundle）という)
  - Proof (チャート $(U, \varphi)$ の上で、$v \in T_pM$ に座標ベクトルに関する成分 $(v^1, \ldots, v^n)$ を対応させる線形同型を $\Phi_{\varphi,p}$ とする)
  - Example 4.2-1 (円周の接束：$S^1$ の各点 $(x,y)$ に接ベクトル $(-y, x)$ をとると、どこでも $0$ でない。Proposition 4.1-2 より $TS^1$ は自明束 $S^1 \times \mathbb{R}$ と同型である)

- **2. ベクトル場**
  - Definition 4.2-1 (ベクトル場：接束の切断をベクトル場（vector field）という。その全体を $\mathfrak{X}(M)$ と書く。局所座標では次のように表される。 $X = \sum_{i=1}^n X^i\frac{\partial}{\partial x^i}$)
  - Example 4.2-2 (回転のベクトル場：$\mathbb{R}^3$ の $X = -y\,\partial/\partial x + x\,\partial/\partial y$ は、$z$ 軸まわりの回転の速度場である。各点で $X(x^2+y^2+z^2) = 0$ なので、$S^2$ に接し、$S^2$ のベクトル場を定める。南北の極で $0$ になる)
  - Proposition 4.2-1 (関数への作用：各点に接ベクトルを対応させる $X$ について、次は同値である。 (1) $X$ は滑らかなベクトル場である。 (2) 局所座標の成分 $X^i$ はすべて滑らかである。 (3) すべての $f \in C^\infty(M)$ で $Xf$ は滑らかである)
  - Proof ((1) と (2) は接束の座標の定義から同値である。(2) ならば $\displaystyle Xf = \sum X^i\,\partial f/\partial x^i$ は滑らかである)
  - Theorem 4.2-2 (導分との対応：線形写像 $D : C^\infty(M) \to C^\infty(M)$ が $D(fg) = fDg + gDf$ を満たすならば、$D = X$ となるベクトル場 $X$ がただ1つ存在する)
  - Proof (各点で $X_pf = (Df)(p)$ とおくと、$X_p$ は $p$ における導分である。$Xf = Df$ は滑らかなので、Proposition 4.2-1 より $X$ は滑らかである。一意性は、$X_p$ が $Xf$ の $p$ での値から定まることによる)

- **3. 写像で関係するベクトル場**
  - Definition 4.2-2 (F関係：$F : M \to N$ について、$X \in \mathfrak{X}(M)$ と $Y \in \mathfrak{X}(N)$ がすべての点で $dF_p(X_p) = Y_{F(p)}$ を満たすとき、$X$ と $Y$ は $F$ 関係にあるという)
  - Example 4.2-3 (直線と円周：$F(t) = (\cos t, \sin t)$ とする。$\partial/\partial t$ は、円周の回転場 $-y\,\partial/\partial x + x\,\partial/\partial y$ と $F$ 関係にある)
  - Remark (球面の毛はとかせない：$S^2$ には、いたるところ $0$ でないベクトル場がありません。地球上の風は、どこかで必ず無風になります。したがって $TS^2$ は自明束ではありません。この事実の証明は§8.4 で扱います)

### §4.3 ベクトル場のフローと積分曲線
**内容:** 積分曲線の存在と一意性定理、1パラメータ変換群としてのフローの定義、完備ベクトル場

- **1. 解の初期値への依存**
  - Lemma 4.3-1 (パラメータをもつ線形方程式：行列値の $A(t,x)$、$B(t,x)$ と $C(x)$ が $C^k$ 級（$k \ge 0$）で、$J \times W$ 上 $\|A\| \le L$、$L\varepsilon < 1$ とする。このとき $\partial_tK = AK + B, \qquad K(0,x) = C(x)$ の解 $K$ がただ1つあり、$J \times \mathrm{int}\,W$ で $C^k$ 級である)
  - Proof (写像 $\displaystyle K \mapsto C + \int_0^t(AK + B)\,ds$ は、$J \times W$ 上の連続関数の空間で定数 $L\varepsilon$ の縮小写像なので、連続な解がただ1つある（2-5 位相空間論 の Theorem 10.4-1）。$k$ に関する帰納法を行う)
  - Theorem 4.3-1 (解の存在と滑らかな依存：$V \subset \mathbb{R}^n$ を開集合、$f : V \to \mathbb{R}^n$ を滑らかとする。各 $x_0 \in V$ に、近傍 $W_0$、$\varepsilon > 0$、滑らかな $\theta : (-\varepsilon,\varepsilon) \times W_0 \to V$ で $\partial_t\theta = f(\theta), \qquad \theta(0,x) = x$ を満たすものがある。初期値が同じ2つの解は、共通の定義区間で一致する)
  - Proof (閉球 $\overline{B}(x_0, 2r) \subset V$ 上で $|f| \le m$、$\|Df\| \le L$ とし、$m\varepsilon \le r$、$L\varepsilon < 1$ となる $\varepsilon$ をとる。$W = \overline{B}(x_0, r)$ とする)

- **2. 積分曲線とフロー**
  - Definition 4.3-1 (積分曲線：曲線 $\gamma : I \to M$ がすべての $t \in I$ で $\gamma'(t) = X_{\gamma(t)}$ を満たすとき、$\gamma$ をベクトル場 $X$ の積分曲線（integral curve）という)
  - Example 4.3-1 (回転の積分曲線：$X = -y\,\partial/\partial x + x\,\partial/\partial y$ の積分曲線は $x' = -y$、$y' = x$ の解で、$(x_0,y_0)$ を通るものは、原点中心の円周上の角速度 $1$ の回転である)
  - Definition 4.3-2 (フロー：$D = \{(t,p) \mid t \in I_p\}$ とし、$\theta(t,p)$ を、$p$ から出発する最大積分曲線の時刻 $t$ の点とする。$\theta : D \to M$ を $X$ のフロー（flow）という。$\theta_t(p) = \theta(t,p)$ とも書く)
  - Example 4.3-2 (平行移動と拡大：$\mathbb{R}^n$ の定ベクトル場 $X = a$ のフローは $\theta_t(p) = p + ta$ である。$X_p = p$ のフローは $\theta_t(p) = e^tp$ である)
  - Theorem 4.3-2 (フローの基本定理：$D$ は $\mathbb{R} \times M$ の開集合で、$\theta$ は滑らかである。また右辺が定義されるとき、次が成り立つ。 $\theta_s(\theta_t(p)) = \theta_{s+t}(p)$)
  - Proof (群の性質は、$s \mapsto \theta_{s+t}(p)$ が $\theta_t(p)$ を通る積分曲線であることと一意性による。$(t_0,p_0) \in D$、$t_0 \ge 0$ とする)

- **3. 完備なベクトル場**
  - Definition 4.3-3 (完備ベクトル場：$D = \mathbb{R} \times M$、すなわちすべての積分曲線が全時刻で定義されるベクトル場を完備（complete）という。このとき $\theta_t$ は微分同相写像の1パラメータ変換群をなす)
  - Example 4.3-3 (有限時間で飛び去る解：$\mathbb{R}$ の $X = x^2\,\partial/\partial x$ の積分曲線は $x(t) = x_0/(1 - x_0t)$ である。$x_0 > 0$ では $t = 1/x_0$ で発散するので、完備でない)
  - Proposition 4.3-1 (完備性の判定：台がコンパクトなベクトル場は完備である。とくにコンパクト多様体のベクトル場は完備である)
  - Proof (台を $C$ とする。$C$ の点を有限個の局所フローで覆うと、共通の $\varepsilon > 0$ で、$C$ の近傍の点の解が $|t| < \varepsilon$ で存在する。台の外の点の解は定値で全時刻に存在する)
  - Theorem 4.3-3 (直線化定理：$X_p \ne 0$ ならば、$p$ の近くの局所座標で次の形になるものがある。 $X = \frac{\partial}{\partial x^1}$)
  - Proof ($p$ が原点で $X_p = \partial/\partial x^1$ となる座標をとる。$\Phi(t, a^2, \ldots, a^n) = \theta_t(0, a^2, \ldots, a^n)$ の原点での微分は恒等写像なので、Theorem 3.1-1 より局所微分同相である)
  - Remark (力学系としての見方：フローは、時間が連続に進む力学系そのものです。平衡点の安定性は、常微分方程式の基本的な話題です。多様体の上では、周期軌道や回帰性といった大域的な性質が、空間の位相と深く関係します)

### §4.4 リー括弧積
**内容:** ベクトル場の交換子の定義、ヤコビ恒等式、フローの交換可能性との関係

- **1. 交換子としての定義**
  - Definition 4.4-1 (リー括弧積：$X, Y \in \mathfrak{X}(M)$ に対し、次で定まる作用素をリー括弧積（Lie bracket）、または交換子という。 $[X,Y]f = X(Yf) - Y(Xf)$)
  - Example 4.4-1 (可換でない場：$X = \partial/\partial x$、$Y = x\,\partial/\partial y$ とすると、$[X,Y]f = \partial_x(x\,\partial_yf) - x\,\partial_y\partial_xf = \partial_yf$ である。よって $[X,Y] = \partial/\partial y$ となる)
  - Proposition 4.4-1 (括弧積はベクトル場：$[X,Y]$ はベクトル場で、局所座標の成分は次の式で与えられる。 $[X,Y]^j = \sum_i\Bigl( X^i\frac{\partial Y^j}{\partial x^i} - Y^i\frac{\partial X^j}{\partial x^i}\Bigr)$)
  - Proof ($[X,Y](fg)$ を展開すると、$(Xf)(Yg) + (Yf)(Xg)$ の項が打ち消し合い、積の法則を満たす。Theorem 4.2-2 よりベクトル場である。成分は $[X,Y]x^j = XY^j - YX^j$ である)
  - Proposition 4.4-2 (代数的性質：括弧積は実双線形で、$[X,Y] = -[Y,X]$ であり、次のヤコビ恒等式が成り立つ。 $[X,[Y,Z]] + [Y,[Z,X]] \quad + [Z,[X,Y]] = 0$ また $X_i$ と $Y_i$（$i = 1, 2$）が $F$ 関係ならば、$[X_1,X_2]$ と $[Y_1,Y_2]$ も $F$ 関係である)
  - Proof (双線形性と反対称性は定義から従う。ヤコビ恒等式は、作用素として展開すると12個の項が2つずつ打ち消し合う。後半は $X_1X_2(g \circ F) = X_1((Y_2g)\circ F) = (Y_1Y_2g) \circ F$ と、添字を入れ替えた式を引けばよい)

- **2. フローとの関係**
  - Theorem 4.4-1 (括弧積とフロー：$\theta$ を $X$ のフローとする。次が成り立つ。 $\frac{d}{dt}\Big|_{t=0} d\theta_{-t}\bigl(Y_{\theta_t(p)}\bigr) = [X,Y]_p$)
  - Proof ($X_p \ne 0$ のとき、Theorem 4.3-3 の座標で $X = \partial/\partial x^1$、$\theta_t(x) = x + te_1$ である)
  - Theorem 4.4-2 (フローの可換性：$\theta$、$\psi$ を $X$、$Y$ のフローとする。$[X,Y] = 0$ であることは、十分小さい $s, t$ で次が成り立つことと同値である。 $\theta_t \circ \psi_s = \psi_s \circ \theta_t$)
  - Proof (可換ならば、$s$ で微分して $d\theta_t(Y_p) = Y_{\theta_t(p)}$ である。よって $V(t) = d\theta_{-t}(Y_{\theta_tp})$ は定数 $Y_p$ で、Theorem 4.4-1 より $[X,Y]_p = 0$ である。逆に $[X,Y] = 0$ とする)
  - Corollary 4.4-1 (同時直線化：$X_1, \ldots, X_k$ が $p$ で1次独立で、$[X_i,X_j] = 0$ ならば、$p$ の近くの局所座標で $X_i = \partial/\partial x^i$（$i \le k$）となるものがある)
  - Proof ($p$ が原点で $X_i(p) = \partial/\partial x^i$ となる座標をとり、$X_i$ のフローを $\theta^i$ とする。 $\Phi(t, a) = \theta^1_{t_1} \circ \cdots \circ \theta^k_{t_k}(0, a)$ の原点での微分は恒等写像である)
  - Remark (縦列駐車：車の操作は「ハンドルを切る」と「前後に進む」の2種類のベクトル場で表せます。この2つを細かく交互に繰り返すと、括弧積の方向、すなわち直接は進めない方向にも移動できます。縦列駐車はその実例で、制御理論の基本的な考え方です)

### §4.5 分布とフロベニウスの定理
**内容:** 接分布と積分多様体、包合性と完全積分可能性の同値、葉層構造への導入

- **1. 接分布と包合性**
  - Definition 4.5-1 (接分布：各点 $p$ に $k$ 次元部分空間 $D_p \subset T_pM$ を対応させ、局所的に滑らかなベクトル場 $X_1, \ldots, X_k$ で張られるものを、階数 $k$ の接分布（distribution）という。$X_p \in D_p$ となるベクトル場を $D$ の切断という。任意の2つの切断の括弧積が再び切断であるとき、$D$ は包合的（involutive）であるという)
  - Example 4.5-1 (接触分布：$\mathbb{R}^3$ で $X = \partial/\partial x$、$Y = \partial/\partial y + x\,\partial/\partial z$ が張る分布を考える。$[X,Y] = \partial/\partial z$ は $X, Y$ の1次結合でないので、包合的でない)
  - Definition 4.5-2 (積分多様体と完全積分可能性：単射なはめ込みで置かれた多様体 $N \subset M$ が、各点で $T_pN = D_p$ を満たすとき、$D$ の積分多様体（integral manifold）という。各点の近くの局所座標で、$D$ が $\partial/\partial x^1, \ldots, \partial/\partial x^k$ で張られるとき、$D$ は完全積分可能（completely integrable）という)
  - Example 4.5-2 (球面の族：$\mathbb{R}^3 \setminus \{0\}$ で、$D_p$ を位置ベクトルに直交する平面とする。原点中心の球面が積分多様体で、球座標の角の2方向が $D$ を張るので、完全積分可能である)

- **2. フロベニウスの定理**
  - Theorem 4.5-1 (フロベニウスの定理：接分布 $D$ が完全積分可能であることは、包合的であることと同値である)
  - Proof (完全積分可能とする。切断は $\partial_1, \ldots, \partial_k$ の関数係数の1次結合で、括弧積もそうなるので包合的である。逆に包合的とする。点の近くで $D$ を張る $X_i$ をとり、座標の順番を入れ替えると、$X_i$ の第 $1$ から第 $k$ 成分の行列は正則としてよい)
  - Example 4.5-3 (全微分方程式：関数 $z = u(x,y)$ で $u_x = a(x,y,z)$、$u_y = b(x,y,z)$ を満たすものを考える。グラフは $\partial_x + a\,\partial_z$ と $\partial_y + b\,\partial_z$ が張る分布の積分多様体である。包合性の条件は $\partial_xb + a\,\partial_zb \quad = \partial_ya + b\,\partial_za$ で、これは $u_{xy} = u_{yx}$ という整合条件にほかならない)
  - Remark (葉層構造：完全積分可能な分布があると、多様体は積分多様体の族に層状に分解されます。これを葉層構造といい、各層を葉といいます。トーラス上の傾きが無理数の直線の族では、各葉が全体で稠密になります。葉は部分多様体とは限らないので、定義でははめ込みを使いました)

---

## Chapter 5: 余接空間とテンソル場
**テーマ:** 余接束・1-形式・テンソル場・リー微分

### §5.1 余接空間と余接束
**内容:** 接空間の双対としての余接空間、余接束$T^*M$のベクトル束構造、多重線形代数学の双対空間の多様体版としての位置づけ

- **1. 余接空間**
  - Definition 5.1-1 (余接空間：接空間 $T_pM$ の双対空間を $p$ における余接空間（cotangent space）といい、$T_p^*M$ と書く。その元を余接ベクトル（cotangent vector）、または余ベクトルという。座標ベクトル $\partial/\partial x^i$ の双対基底を $dx^1, \ldots, dx^n$ と書く)
  - Example 5.1-1 (平面の余ベクトル：$\omega = 2\,dx - dy \in T_p^*\mathbb{R}^2$ は、$v = a\,\partial_x + b\,\partial_y$ に $\omega(v) = 2a - b$ を対応させる。$dx(\partial_x) = 1$、$dx(\partial_y) = 0$ である)
  - Proposition 5.1-1 (余ベクトルの変換則：2つの局所座標の重なりで、次が成り立つ。 $dy^j = \sum_{i=1}^n\frac{\partial y^j}{\partial x^i}\,dx^i$)
  - Proof (両辺を $\partial/\partial x^l$ で評価する。右辺は $\partial y^j/\partial x^l$ である)
  - Example 5.1-2 (極座標の余ベクトル：$x = r\cos\theta$、$y = r\sin\theta$ では、次のようになる。 $dx = \cos\theta\,dr - r\sin\theta\,d\theta, dy = \sin\theta\,dr + r\cos\theta\,d\theta$)

- **2. 余接束**
  - Theorem 5.1-1 (余接束：$\displaystyle T^*M = \bigsqcup_pT_p^*M$ は階数 $n$ のベクトル束である。これを余接束（cotangent bundle）という)
  - Proof (チャートの上で、余ベクトルに $dx^i$ に関する成分を対応させる。Proposition 5.1-1 より、成分の変換行列は、ヤコビ行列の逆行列の転置で、点に滑らかに依存する。Theorem 4.1-1 を適用する)
  - Remark (解析力学の相空間：力学で、位置 $q$ の空間を多様体 $M$ とすると、運動量 $\displaystyle p = \sum p_i\,dq^i$ は余ベクトルです。位置と運動量の組の全体は余接束 $T^*M$ で、これを相空間といいます)

### §5.2 関数の微分と1-形式
**内容:** $df$の定義、座標基底による表示、滑らかな1-形式

- **1. 関数の微分**
  - Definition 5.2-1 (関数の微分と1次形式：$f \in C^\infty(M)$ に対し、$df_p(v) = v(f)$ で定まる余ベクトル場 $df$ を $f$ の微分という。一般に余接束の切断を1次微分形式（differential 1-form）、または1-形式といい、その全体を $\Omega^1(M)$ と書く)
  - Example 5.2-1 (座標表示：$df(\partial/\partial x^i) = \partial f/\partial x^i$ なので $df = \sum_{i=1}^n\frac{\partial f}{\partial x^i}\,dx^i$ である。とくに座標関数の微分は、双対基底の $dx^i$ に一致する)
  - Proposition 5.2-1 (微分の法則：(1) $d(f+g) = df + dg$、$d(fg) = f\,dg + g\,df$ が成り立つ。 (2) $M$ が連結で $df = 0$ ならば、$f$ は定数である)
  - Proof ((1) 両辺を $v$ で評価すると、線形性と積の法則である。(2) $df$ は写像 $f : M \to \mathbb{R}$ の微分と同じものなので、Proposition 2.3-3 による)

- **2. 引き戻しと線積分**
  - Definition 5.2-2 (1次形式の引き戻し：滑らかな $F : M \to N$ と $\omega \in \Omega^1(N)$ に対し、$(F^*\omega)_p(v) = \omega_{F(p)}(dF_pv)$ で定まる $F^*\omega$ を引き戻し（pullback）という)
  - Example 5.2-2 (円周への引き戻し：$F(t) = (\cos t, \sin t)$ と $\omega = x\,dy - y\,dx$ では、$dF(\partial_t) = -\sin t\,\partial_x + \cos t\,\partial_y$ なので、$F^*\omega = (\cos^2t + \sin^2t)\,dt = dt$ である)
  - Definition 5.2-3 (1次形式の線積分：滑らかな曲線 $\gamma : [a,b] \to M$（$[a,b]$ を含む開区間で定義されたもの）に沿う $\omega$ の線積分を、次で定める。 $\int_\gamma\omega = \int_a^b\omega_{\gamma(t)}(\gamma'(t))\,dt$ 区分的に滑らかな曲線では、各区間の和とする)
  - Example 5.2-3 (角の形式：$\mathbb{R}^2 \setminus \{0\}$ 上の次の形式を考える。 $\omega_\theta = \frac{x\,dy - y\,dx}{x^2 + y^2}$ 単位円周を1周する曲線 $\gamma(t) = (\cos t, \sin t)$ では、$\gamma^*\omega_\theta = dt$ なので $\displaystyle \int_\gamma\omega_\theta = 2\pi$ である)
  - Theorem 5.2-1 (線積分の基本定理：$f \in C^\infty(M)$ と区分的に滑らかな曲線 $\gamma$ に対して、次が成り立つ。 $\int_\gamma df = f(\gamma(b)) - f(\gamma(a))$)
  - Proof ($df(\gamma'(t)) = (f \circ \gamma)'(t)$ なので、微積分の基本定理を各区間で使って足し合わせる)
  - Remark (仕事とポテンシャル：力の場の仕事は、1次形式の線積分です。力が保存力であるとは、この形式がある関数の微分であることを意味します。ベクトル解析の保存場の理論は、1次形式の言葉で座標によらずに述べられます)

### §5.3 テンソル場
**内容:** テンソル積（多重線形代数学の結果）を用いた反変・共変・混合テンソル束の定義と例

- **1. テンソル束**
  - Definition 5.3-1 (テンソル場：$(r,s)$ 型テンソルを $T_pM$ について考えた空間 $T^r_s(T_pM)$ の全体 $\displaystyle T^r_sM = \bigsqcup_pT^r_s(T_pM)$ をテンソル束という。その切断を $(r,s)$ 型のテンソル場（tensor field）という。局所座標では、次の形の和になる。 $T = \sum T^{i_1\cdots i_r}{}_{j_1\cdots j_s} \,\partial_{i_1} \otimes \cdots \otimes \partial_{i_r} \otimes dx^{j_1} \otimes \cdots \otimes dx^{j_s}$)
  - Example 5.3-1 (計量と恒等テンソル：$g = dx \otimes dx + dy \otimes dy$ は $(0,2)$ 型で、$g(u,v)$ は平面の内積である。$\displaystyle \delta = \sum\partial_i \otimes dx^i$ は $(1,1)$ 型で、各点の恒等写像にあたる)

- **2. テンソルの判定法**
  - Theorem 5.3-1 (テンソル判定定理：$\tau : \mathfrak{X}(M)^s \to C^\infty(M)$ が各変数について $C^\infty(M)$ 線形、すなわち和と関数倍を保つとする。このとき $(0,s)$ 型テンソル場 $T$ で、$\tau(X_1,\ldots,X_s)(p) = T_p(X_1(p),\ldots,X_s(p))$ となるものがただ1つある)
  - Proof (値が $X_i(p)$ だけで決まることを示せばよく、線形性より、ある $X_i$ が $p$ で $0$ のとき値が $0$ であることを示す)
  - Example 5.3-2 (テンソルでない操作：$\tau(X,Y) = [X,Y]f$（$f$ は固定）は、$\tau(X, hY) = h\,\tau(X,Y) + (Xh)(Yf)$ となる。余分な項があるので $C^\infty(M)$ 線形でなく、テンソル場ではない)
  - Remark (リーマン計量：各点で正定値な対称 $(0,2)$ 型テンソル場をリーマン計量といいます。1の分割で局所的な内積を足し合わせると、どの多様体にも存在することがわかります。長さ、角度、体積、曲率はこの計量から定まり、微分幾何の対象になります)

### §5.4 リー微分
**内容:** ベクトル場のフロー（§4.3）によるテンソル場の微分、ベクトル場のリー微分とリー括弧積の一致

- **1. フローによる微分**
  - Definition 5.4-1 (リー微分：テンソル場 $T$ の $X$ に沿うリー微分（Lie derivative）を、次で定める。 $(L_XT)_p = \frac{d}{dt}\Big|_{t=0}(\theta_t^*T)_p$)
  - Example 5.4-1 (関数のリー微分：関数では $\theta_t^*f = f \circ \theta_t$ なので、$L_Xf = (f \circ \theta_t)'(0) = Xf$ である)
  - Theorem 5.4-1 (ベクトル場のリー微分：ベクトル場 $Y$ に対して、次が成り立つ。 $L_XY = [X,Y]$)
  - Proof ($(\theta_t^*Y)_p = d\theta_{-t}(Y_{\theta_t(p)})$ なので、Theorem 4.4-1 そのものである)

- **2. 計算法則**
  - Proposition 5.4-1 (積の法則：(1) $L_X(S \otimes T) = L_XS \otimes T + S \otimes L_XT$ が成り立つ。 (2) $L_X$ は縮約と可換である。 (3) $L_X(df) = d(Xf)$ が成り立つ)
  - Proof ($\theta_t^*(S \otimes T) = \theta_t^*S \otimes \theta_t^*T$ と、$\theta_t^*$ が縮約を保つことを、$t = 0$ で微分する。(3) は $\theta_t^*(df) = d(f \circ \theta_t)$ を微分する)
  - Theorem 5.4-2 (共変テンソルの公式：$(0,s)$ 型テンソル場 $T$ とベクトル場 $Y_i$ に対して、次が成り立つ。 $(L_XT)(Y_1, \ldots, Y_s) \quad = X\bigl(T(Y_1, \ldots, Y_s)\bigr) \qquad - \sum_{i=1}^sT(Y_1, \ldots, [X,Y_i], \ldots, Y_s)$)
  - Proof ($T(Y_1,\ldots,Y_s)$ は、$T \otimes Y_1 \otimes \cdots \otimes Y_s$ を縮約して得られる。Proposition 5.4-1 より、その $L_X$ は各因子に順に作用させた和である。Example 5.4-1 と Theorem 5.4-1 を代入して移項する)
  - Example 5.4-2 (回転で不変な計量：$X = -y\,\partial_x + x\,\partial_y$、$g = dx^2 + dy^2$ とする。Proposition 5.4-1 より $L_X\,dx = d(Xx) = -dy$、$L_X\,dy = dx$ なので $L_Xg = -2\,dx\,dy + 2\,dx\,dy = 0$ である（$dx\,dy$ は対称化した積）。回転は長さを変えないことを表している)
  - Remark (対称性と保存量：計量 $g$ を保つベクトル場、すなわち $L_Xg = 0$ となる $X$ をキリングベクトル場といいます。時空の対称性を表し、一般相対性理論では保存量を与えます。リー微分は、対称性を無限小で記述する言葉です)

---

## Chapter 6: 微分形式と外微分
**テーマ:** $k$-形式・ウェッジ積・外微分・引き戻し・内部積

### §6.1 微分形式の定義
**内容:** 外積代数（多重線形代数学の結果）を用いた交代テンソル場としての$k$-形式、局所座標による表示

- **1. k次微分形式**
  - Definition 6.1-1 (微分形式：各点 $p$ に $\omega_p \in \Lambda^kT_p^*M$ を滑らかに対応させるものを、$k$ 次微分形式（differential form）、または $k$-形式という。その全体を $\Omega^k(M)$ と書く。$\Omega^0(M) = C^\infty(M)$ である)
  - Example 6.1-1 (平面の2次形式：$dx \wedge dy$ は、2つの接ベクトル $u, v$ に $u^1v^2 - u^2v^1$ を対応させる。これは $u, v$ が張る平行四辺形の符号付き面積である。$dy \wedge dx = -dx \wedge dy$ である)

- **2. 局所座標表示**
  - Proposition 6.1-1 (座標表示：局所座標の範囲で、$k$-形式は一意に次の形に書ける。 $\omega = \sum_I\omega_I\,dx^I$ 係数は $\omega_I = \omega(\partial_{i_1}, \ldots, \partial_{i_k})$ で、$\omega$ が滑らかであることは、すべての $\omega_I$ が滑らかであることと同値である)
  - Proof (多重線形代数学より $dx^I$ は $\Lambda^kT_p^*M$ の基底で、$dx^I(\partial_J)$ は $I = J$ のとき $1$、それ以外で $0$ である。これで表示と係数の式が従う。滑らかさは、テンソル場の成分の滑らかさである)
  - Example 6.1-2 (3次元の場合：$\mathbb{R}^3$ では、1-形式は $P\,dx + Q\,dy + R\,dz$、2-形式は $A\,dy \wedge dz + B\,dz \wedge dx + C\,dx \wedge dy$、3-形式は $f\,dx \wedge dy \wedge dz$ と書ける。次元はそれぞれ $3, 3, 1$ である)
  - Remark (向きをもつ面積：物理の流束は「面を通り抜ける量」で、面の向きを変えると符号が変わります。2-形式は、小さな面の切れ端に数を対応させる量として、この性質を最初から備えています。長さや面積の測り方（計量）を使わずに定義できる点が重要です)

### §6.2 ウェッジ積
**内容:** 外積の定義・反対称性・次数の加法性、基底の構成

- **1. ウェッジ積の定義**
  - Definition 6.2-1 (ウェッジ積：$\omega \in \Omega^k(M)$、$\eta \in \Omega^l(M)$ に対し、各点の外積代数の積をとった $(\omega \wedge \eta)_p = \omega_p \wedge \eta_p$ をウェッジ積（wedge product）、または外積という。$0$ 次の $f$ との積は $f\omega$ とする)
  - Example 6.2-1 (1次形式の積：$\omega = x\,dx + y\,dy$、$\eta = -y\,dx + x\,dy$ では $\omega \wedge \eta = x^2\,dx \wedge dy - y^2\,dy \wedge dx = (x^2 + y^2)\,dx \wedge dy$ である)
  - Proposition 6.2-1 (代数的性質：ウェッジ積は $C^\infty(M)$ 双線形で結合的であり、次が成り立つ。 $\eta \wedge \omega = (-1)^{kl}\,\omega \wedge \eta$)
  - Proof (双線形性と結合法則は、各点の外積代数の性質である。1次の元の反対称性 $\alpha \wedge \beta = -\beta \wedge \alpha$ を使うと、$k$ 個の1次の元を $l$ 個の1次の元の後ろに移すのに $kl$ 回の交換がいる。一般の形式は1次の元の積の和なので、双線形性から従う)
  - Example 6.2-2 (平方が零でない2次形式：$\mathbb{R}^4$ の $\omega = dx^1 \wedge dx^2 + dx^3 \wedge dx^4$ は $\omega \wedge \omega = 2\,dx^1 \wedge dx^2 \wedge dx^3 \wedge dx^4$ となり、$0$ でない)

- **2. 交代形式としての値**
  - Proposition 6.2-2 (値の公式：1次形式 $\alpha$ と $k$-形式 $\eta$ に対して、次が成り立つ。 $(\alpha \wedge \eta)(v_0, \ldots, v_k) \quad = \sum_{i=0}^k(-1)^i\alpha(v_i)\, \eta(v_0, \ldots, \widehat{v_i}, \ldots, v_k)$ ここで $\widehat{v_i}$ は $v_i$ を除くことを表す)
  - Proof (両辺は $\eta$ について線形なので、$\eta = \beta^1 \wedge \cdots \wedge \beta^k$ としてよい。左辺は、$\alpha, \beta^1, \ldots, \beta^k$ を行に、$v_0, \ldots, v_k$ を列にした行列式である。第1行で余因子展開すると右辺になる)
  - Example 6.2-3 (2次形式の値：$(\alpha \wedge \beta)(u,v) = \alpha(u)\beta(v) - \alpha(v)\beta(u)$ である。$\mathbb{R}^3$ で $dx \wedge dy$ に $u = (1,0,5)$、$v = (2,3,7)$ を代入すると $3$ になる。$z$ 成分は影響しない)
  - Remark (ベクトル積との関係：$\mathbb{R}^3$ で1次形式を成分ベクトルと同一視すると、2つの1次形式のウェッジ積の成分は、ベクトル積の成分に一致します。ベクトル積が3次元でしか定義できないのに対し、ウェッジ積はすべての次元で使えます)

### §6.3 外微分
**内容:** $d$の座標不変な定義、$d^2 = 0$の証明、ライプニッツ則

- **1. 外微分の特徴づけ**
  - Theorem 6.3-1 (外微分の存在と一意性：次を満たす $\mathbb{R}$ 線形写像 $d : \Omega^k(M) \to \Omega^{k+1}(M)$（$k \ge 0$）がただ1組存在する。 (1) 関数 $f$ に対し、$df$ は関数の微分である。 (2) $\omega \in \Omega^k(M)$ に対して次が成り立つ。 $d(\omega \wedge \eta) = d\omega \wedge \eta + (-1)^k\omega \wedge d\eta$ (3) $d \circ d = 0$ が成り立つ。これを外微分（exterior derivative）という。局所座標では次の式になる。 $d\Bigl(\sum_I\omega_I\,dx^I\Bigr) = \sum_Id\omega_I \wedge dx^I$)
  - Proof (まず座標近傍で、上の式を定義として性質を確かめる。(1) は明らかである。(2) は $\omega = f\,dx^I$、$\eta = g\,dx^J$ について、$d(fg) = g\,df + f\,dg$ と、$dg$ を $dx^I$ の前に移す符号 $(-1)^k$ から従う)
  - Example 6.3-1 (ベクトル解析の演算：$\mathbb{R}^3$ で $\omega = P\,dx + Q\,dy + R\,dz$ とすると $d\omega = (R_y - Q_z)\,dy \wedge dz \quad + (P_z - R_x)\,dz \wedge dx \quad + (Q_x - P_y)\,dx \wedge dy$ で、係数は回転の成分である。2-形式の $d$ は発散を、関数の $d$ は勾配を与える。$d \circ d = 0$ は、勾配の回転と回転の発散が $0$ という公式である)

- **2. 座標によらない公式**
  - Proposition 6.3-1 (1次形式の外微分：$\omega \in \Omega^1(M)$ とベクトル場 $X, Y$ に対して、次が成り立つ。 $d\omega(X,Y) = X(\omega(Y)) - Y(\omega(X)) \quad - \omega([X,Y])$)
  - Proof (局所的に $\omega = f\,dg$ の形の和なので、この形で示せばよい。左辺は $(df \wedge dg)(X,Y) = (Xf)(Yg) - (Yf)(Xg)$ である。右辺は $X(f\,Yg) - Y(f\,Xg) - f\,[X,Y]g$ で、展開すると同じ式になる)
  - Example 6.3-2 (角の形式は閉：$\omega_\theta = (x\,dy - y\,dx)/(x^2+y^2)$ の係数を $P = -y/r^2$、$Q = x/r^2$ とすると $Q_x = P_y = \frac{y^2 - x^2}{(x^2+y^2)^2}$ なので $d\omega_\theta = 0$ である)
  - Remark (マクスウェル方程式：時空の上の電磁場は2-形式 $F$ で表され、マクスウェル方程式の半分は $dF = 0$ という1つの式になります。局所的に $F = dA$ と書ける $A$ が電磁ポテンシャルです)

### §6.4 引き戻し
**内容:** 写像$f$による微分形式の引き戻し$f^*\omega$の定義と外微分との可換性

- **1. 引き戻し**
  - Definition 6.4-1 (引き戻し：滑らかな $F : M \to N$ と $\omega \in \Omega^k(N)$ に対し、次で定まる $F^*\omega \in \Omega^k(M)$ を $F$ による引き戻し（pullback）という。 $(F^*\omega)_p(v_1, \ldots, v_k) \quad = \omega_{F(p)}(dF_pv_1, \ldots, dF_pv_k)$ $k = 0$ では $F^*f = f \circ F$ とする)
  - Example 6.4-1 (極座標：$F(r,\theta) = (r\cos\theta, r\sin\theta)$ で $dx \wedge dy$ を引き戻すと $F^*(dx \wedge dy) = (\cos\theta\,dr - r\sin\theta\,d\theta) \quad \wedge (\sin\theta\,dr + r\cos\theta\,d\theta) = r\,dr \wedge d\theta$ となる)
  - Theorem 6.4-1 (引き戻しの性質：次が成り立つ。 (1) $F^*(\omega \wedge \eta) = F^*\omega \wedge F^*\eta$ (2) $(G \circ F)^* = F^* \circ G^*$ (3) $F^*(d\omega) = d(F^*\omega)$)
  - Proof ((1)(2) は各点の線形写像 $dF_p$ による引き戻しの性質（多重線形代数学）と、連鎖律である。(3) 関数では $F^*(df) = d(f \circ F)$ である)

- **2. 最高次の形式**
  - Proposition 6.4-1 (ヤコビ行列式：$n$ 次元の座標をもつ開集合の間の滑らかな $F$ について、次が成り立つ。 $F^*(g\,dy^1 \wedge \cdots \wedge dy^n) \quad = (g \circ F)\det(DF)\, dx^1 \wedge \cdots \wedge dx^n$)
  - Proof (両辺は $n$-形式なので、$(\partial_1, \ldots, \partial_n)$ での値を比べればよい。左辺は $(g \circ F)\det(dy^i(dF\,\partial_j))$ で、$dy^i(dF\,\partial_j)$ はヤコビ行列の成分である)
  - Example 6.4-2 (部分多様体への制限：包含写像 $\iota : S^1 \to \mathbb{R}^2$ による引き戻しは、形式を円周の接ベクトルに制限する操作である。$\iota^*(x\,dx + y\,dy) = d(\iota^*(x^2+y^2))/2 = 0$ となる)
  - Remark (なぜ形式は引き戻せるのか：ベクトル場は、写像が単射や全射でないと移せません。形式は「移した先で測る」だけなので、どんな写像でも定義できます。コホモロジーが多様体の不変量になるのは、この自然さによります)

### §6.5 内部積とカルタンの公式
**内容:** ベクトル場による内部積$\iota_X$の定義、カルタンの公式$L_X = d \circ \iota_X + \iota_X \circ d$の証明、リー微分（§5.4）との整合性

- **1. 内部積**
  - Definition 6.5-1 (内部積：ベクトル場 $X$ と $k$-形式 $\omega$（$k \ge 1$）に対し、 $(\iota_X\omega)(Y_2, \ldots, Y_k) \quad = \omega(X, Y_2, \ldots, Y_k)$ で定まる $(k-1)$-形式を内部積（interior product）という。$i_X\omega$、$X \lrcorner\, \omega$ とも書く。関数に対しては $\iota_Xf = 0$ とする)
  - Example 6.5-1 (体積形式の内部積：$\displaystyle X = \sum X^i\partial_i$ と $\mathbb{R}^3$ の $dx \wedge dy \wedge dz$ では $\iota_X(dx \wedge dy \wedge dz) = X^1\,dy \wedge dz \quad + X^2\,dz \wedge dx \quad + X^3\,dx \wedge dy$ である)
  - Proposition 6.5-1 (内部積の性質：$\iota_X \circ \iota_X = 0$ で、$\omega \in \Omega^k(M)$ に対して次が成り立つ。 $\iota_X(\omega \wedge \eta) = \iota_X\omega \wedge \eta \quad + (-1)^k\omega \wedge \iota_X\eta$)
  - Proof (前半は交代性による。後半は、$\omega$ が1次形式の積のときに示せばよい。$k = 1$ は Proposition 6.2-2 で $v_0 = X$ の項を分けた式である。$k$ に関する帰納法で、$\omega = \alpha \wedge \omega'$ に $k=1$ の場合と帰納法の仮定を順に使う)

- **2. カルタンの公式**
  - Lemma 6.5-1 (形式のリー微分：$L_X(\omega \wedge \eta) = L_X\omega \wedge \eta + \omega \wedge L_X\eta$ と $L_X(d\omega) = d(L_X\omega)$ が成り立つ)
  - Proof (Theorem 6.4-1 より $\theta_t^*(\omega \wedge \eta) = \theta_t^*\omega \wedge \theta_t^*\eta$、$\theta_t^*d\omega = d\theta_t^*\omega$ である。$t = 0$ で微分する)
  - Theorem 6.5-1 (カルタンの公式：微分形式 $\omega$ に対して、次が成り立つ。 $L_X\omega = d(\iota_X\omega) + \iota_X(d\omega)$)
  - Proof ($P = d\iota_X + \iota_Xd$ とおく。Proposition 6.5-1 と外微分の積の法則を組み合わせると、符号つきの項が打ち消し合って $P(\omega \wedge \eta) = P\omega \wedge \eta + \omega \wedge P\eta$ となる)
  - Example 6.5-2 (発散の意味：$\Omega = dx \wedge dy \wedge dz$ とする。$d\Omega = 0$ なので $L_X\Omega = d(\iota_X\Omega)$ で、Example 6.5-1 の外微分をとると $L_X\Omega = (\mathrm{div}\,X)\,\Omega$ となる。発散が $0$ のベクトル場のフローは、体積を保つ)
  - Remark (ハミルトン力学：$\mathbb{R}^2$ の $\Omega = dq \wedge dp$ に対し、$\iota_X\Omega = dH$ で定まる $X$ がハミルトンベクトル場です)

---

## Chapter 7: 向き付けと多様体上の積分
**テーマ:** 向き付け・体積形式・積分・境界付き多様体・ストークスの定理

### §7.1 向き付けの定義
**内容:** アトラスの整合性による向き付けの定義、向き付け不可能な例としてメビウスの帯

- **1. 向き付け**
  - Definition 7.1-1 (向き付け：どの座標変換のヤコビ行列式も正であるアトラスを、向きのついたアトラス（oriented atlas）という。そのようなアトラスをもつ多様体は向き付け可能（orientable）であるという。向きのついた極大なアトラスを1つ選ぶことを向き付け（orientation）といい、そのチャートを正の向きのチャートという)
  - Example 7.1-1 (円周：円周の角座標は、座標変換が $\theta \mapsto \theta + 2\pi m$ で、微分は $1$ である。よって $S^1$ は向き付け可能で、反時計回りを正とする向きが定まる)
  - Proposition 7.1-1 (向きの比較：$M, N$ を向き付けられた $n$ 次元多様体、$F : M \to N$ を局所微分同相写像とする。$M$ が連結ならば、$F$ はすべての点で向きを保つか、すべての点で向きを反転する)
  - Proof (正の向きのチャートで表した $F$ のヤコビ行列式の符号は、チャートの選び方によらない。この符号は $0$ にならず連続なので局所定数で、連結性より定数である)

- **2. 向き付け不可能な例**
  - Example 7.1-2 (メビウスの帯：$\tau(x,y) = (x+1, -y)$ とし、$\mathbb{R} \times (-1,1)$ で点 $z$ と $\tau z$ を同一視した曲面 $B$ をメビウスの帯（Möbius band）という。商写像 $q$ は局所微分同相で、$q \circ \tau = q$ である)
  - Proposition 7.1-2 (メビウスの帯の向き付け不可能性：メビウスの帯は向き付け可能でない)
  - Proof (向き付けがあるとする。Proposition 7.1-1 より、連結な $\mathbb{R} \times (-1,1)$ 上で $q$ は向きを一様に保つか反転する。一方 $\tau$ のヤコビ行列式は $-1$ なので、$\tau$ は向きを反転する)
  - Remark (裏表のない曲面：メビウスの帯の中心線に沿って1周すると、左右が入れ替わって戻ってきます。閉じた曲面では、クラインの壺や実射影平面が向き付け不可能です。これらは3次元空間に自己交差なしには置けません)

### §7.2 体積形式
**内容:** 向き付け可能な多様体上の体積形式の存在と局所座標表示

- **1. 体積形式と向き付け可能性**
  - Definition 7.2-1 (体積形式：$n$ 次元多様体の、どの点でも $0$ でない $n$-形式を体積形式（volume form）という)
  - Example 7.2-1 (標準体積形式：$\mathbb{R}^n$ の $dx^1 \wedge \cdots \wedge dx^n$ は体積形式である。平面の極座標では $r\,dr \wedge d\theta$ と表され、$r > 0$ で $0$ にならない)
  - Theorem 7.2-1 (向き付け可能性の判定：滑らかな多様体 $M$ が向き付け可能であることは、体積形式をもつことと同値である)
  - Proof (向きのついたアトラス $(U_\alpha, x_\alpha)$ と、従属する1の分割 $\psi_\alpha$ をとり、$\displaystyle \Omega = \sum_\alpha\psi_\alpha\,dx_\alpha^1 \wedge \cdots \wedge dx_\alpha^n$ とする)

- **2. 超曲面と射影空間**
  - Proposition 7.2-1 (正則な超曲面の向き：$c$ が $f : \mathbb{R}^{n+1} \to \mathbb{R}$ の正則値ならば、$S = f^{-1}(c)$ は向き付け可能である)
  - Proof ($N = \mathrm{grad}\,f$ は $S$ 上で $0$ でなく、$T_pS = \mathrm{Ker}\,df_p$ に直交する)
  - Example 7.2-2 (球面の体積形式：$S^n$ では外向き法線 $x$ を使って、次の体積形式を得る。 $\omega_0 = \sum_{i=1}^{n+1}(-1)^{i-1}x^i\, dx^1 \wedge \cdots \widehat{dx^i} \cdots \wedge dx^{n+1}$ 対蹠写像 $a(x) = -x$ では、各項に符号が $n+1$ 回現れて $a^*\omega_0 = (-1)^{n+1}\omega_0$ となる)
  - Theorem 7.2-2 (射影空間の向き付け：$\mathbb{R}P^n$（$n \ge 1$）が向き付け可能であることは、$n$ が奇数であることと同値である)
  - Proof ($\pi : S^n \to \mathbb{R}P^n$ は局所微分同相で、$\pi \circ a = \pi$ である。$n$ が奇数なら $a^*\omega_0 = \omega_0$ なので、$\pi$ の局所逆写像で $\omega_0$ を引き戻したものは選び方によらず、体積形式を定める)
  - Remark (体積と密度：向き付け不可能な多様体には体積形式がありません。それでも、符号を無視した「密度」という対象を使えば、関数の積分は定義できます。向きが必要なのは、流束のように符号をもつ量を積分する場面です)

### §7.3 コンパクト台をもつ形式の積分
**内容:** 1の分割（§1.5）を用いた積分の定義と座標変換に関する整合性の証明

- **1. 準備：累次積分**
  - Lemma 7.3-1 (直方体上の累次積分：$f$ を直方体 $Q = Q' \times [a,b] \subset \mathbb{R}^n$ 上の連続関数とすると、次が成り立つ。 $\int_Qf = \int_{Q'}\Bigl(\int_a^bf(x', t)\,dt\Bigr)dx'$ とくに、連続関数の直方体上の積分は、1変数の積分を任意の順で繰り返して計算できる)
  - Proof ($\displaystyle g(x') = \int_a^bf(x',t)\,dt$ は、$f$ の一様連続性より連続である。$Q'$ の分割の代表点 $\xi_i$ と、$[a,b]$ の分割の小区間 $I_j$ をとる)

- **2. 形式の積分**
  - Lemma 7.3-2 (微分同相による不変性：$F : U \to V$ を $\mathbb{R}^n$ の開集合の間の微分同相写像で、ヤコビ行列式が正とする。$\omega \in \Omega^n_c(V)$ に対して次が成り立つ。 $\int_UF^*\omega = \int_V\omega$)
  - Proof ($\omega = g\,dy^1 \wedge \cdots \wedge dy^n$ とする。$F^{-1}(\mathrm{supp}\,g)$ はコンパクトなので、これを内部に含む有限個の閉立方体の和 $E \subset U$ がとれ、$E$ の境界の体積は $0$ である)
  - Definition 7.3-1 (形式の積分：向き付けられた $n$ 次元多様体 $M$（$n \ge 1$）と $\omega \in \Omega^n_c(M)$ に対し、正の向きのチャート $(U_\alpha,\varphi_\alpha)$ の被覆と、従属する1の分割 $\psi_\alpha$ をとり $\int_M\omega = \sum_\alpha\int_{\varphi_\alpha(U_\alpha)} (\varphi_\alpha^{-1})^*(\psi_\alpha\omega)$ と定める)
  - Example 7.3-1 (円周の積分：$S^1$ を2つの開弧で覆い、1の分割を $\rho$、$1-\rho$ とする。$\omega = x\,dy - y\,dx$ は、角座標で $d\theta$ である。2つの項は $\int\rho\,d\theta$ と $\int(1-\rho)\,d\theta$ で、周期性より1周分の積分にまとめられる。よって $\displaystyle \int_{S^1}\omega = \int_0^{2\pi}d\theta = 2\pi$ である)
  - Theorem 7.3-1 (定義の整合性：$\displaystyle \int_M\omega$ は、チャートと1の分割の選び方によらない。また積分は線形で、向きを反対にすると符号が変わり、向きを保つ微分同相写像 $F$ に対して $\int F^*\omega = \int\omega$ が成り立つ)
  - Proof (別の組 $(V_\beta, \chi_\beta)$、$\sigma_\beta$ をとる。$\psi_\alpha\sigma_\beta\omega$ の台は $U_\alpha \cap V_\beta$ に含まれ、座標変換のヤコビ行列式は正なので、Lemma 7.3-2 より、どちらの座標で積分しても値は同じである)
  - Remark (向きと符号：$\displaystyle \int_a^bf\,dx = -\int_b^af\,dx$ という約束は、区間の向きを考えていたことになります。絶対値つきの変数変換公式を使う重積分と違い、形式の積分は向きの情報を保ちます)

### §7.4 境界付き多様体
**内容:** 上半空間をモデルとする境界付き多様体の定義、境界の誘導される向き付け

- **1. 上半空間をモデルにする**
  - Definition 7.4-1 (境界付き多様体：Definition 1.1-1 の局所ユークリッド性を「$\mathbb{H}^n$ の開集合と同相な近傍をもつ」に置き換え、座標変換が滑らかなアトラスを与えたものを境界付き多様体（manifold with boundary）という。チャートで $x^n = 0$ に対応する点を境界点といい、その全体を $\partial M$ と書く)
  - Example 7.4-1 (閉区間と閉円板：閉区間 $[a,b]$ は1次元の境界付き多様体で、$\partial M = \{a,b\}$ である。閉円板 $\{x^2+y^2 \le 1\}$ は2次元で、境界は単位円周である)
  - Proposition 7.4-1 (境界の不変性：$\mathbb{H}^n$ の開集合の間の微分同相写像は、$x^n = 0$ の点を $x^n = 0$ の点に移す。したがって $\partial M$ はチャートによらず定まり、境界をもたない $n-1$ 次元多様体になる)
  - Proof ($F$ が境界点 $p$ を内部の点 $q$ に移すとする。$q$ の近くで $F^{-1}$ は $\mathbb{R}^n$ の開集合で定義され、$dF^{-1}_q$ は $dF_p$（$F$ の拡張の微分）の逆なので同型である。Theorem 3.1-1 より $F^{-1}$ は $q$ の近傍を $p$ の開近傍に移す)

- **2. 境界の向き**
  - Definition 7.4-2 (誘導される向き：向き付けられた $M$ の境界点で、$N$ を外向きの接ベクトルとする。$T_p(\partial M)$ の基底 $(v_1, \ldots, v_{n-1})$ は、$(N, v_1, \ldots, v_{n-1})$ が $T_pM$ の正の向きのとき正と定める。これを $\partial M$ に誘導される向きという。$n = 1$ では、各境界点に符号を与え、外向きの $N$ が正のとき $+1$、負のとき $-1$ とする)
  - Example 7.4-2 (区間と上半空間：$[a,b]$ では、$b$ の外向きは正の方向なので符号は $+1$、$a$ の符号は $-1$ である。$\mathbb{H}^n$ では $N = -\partial_n$ である。$(-\partial_n, \partial_1, \ldots, \partial_{n-1})$ の向きの符号は $(-1)^n$ なので、$\partial\mathbb{H}^n$ の向きは $\mathbb{R}^{n-1}$ の標準の向きの $(-1)^n$ 倍である)
  - Proposition 7.4-2 (不等式で定まる領域：$c$ が滑らかな $f : M \to \mathbb{R}$ の正則値ならば、$\{f \le c\}$ は境界付き多様体で、境界は $f^{-1}(c)$ である)
  - Proof ($f < c$ の点は $M$ の開集合の点である。$f = c$ の点では $df \ne 0$ なので、Corollary 3.2-1 (2) より $c - f$ を最後の座標にもつ局所座標がとれる。そこで $\{f \le c\}$ は $x^n \ge 0$ である)
  - Remark (境界の境界：境界 $\partial M$ はそれ自身は境界をもちません。「境界の境界は空」という幾何の事実は、外微分の $d \circ d = 0$ と対応しています)

### §7.5 ストークスの定理
**内容:** 一般ストークスの定理の証明、ベクトル解析のグリーン・ガウス・ストークスの古典的定理の統一としての位置づけ

- **1. 一般ストークスの定理**
  - Theorem 7.5-1 (ストークスの定理：$M$ を向き付けられた $n$ 次元境界付き多様体、$\omega$ を台がコンパクトな $(n-1)$-形式とする。$\partial M$ に誘導される向きを与えると、次が成り立つ。 $\int_Md\omega = \int_{\partial M}\omega$ 右辺の $\omega$ は境界への引き戻しで、$\partial M$ が空なら右辺は $0$ である)
  - Proof (正の向きのチャートに従属する1の分割で $\displaystyle \omega = \sum\psi_\alpha\omega$ と分ける。有限和で、$\displaystyle \sum d(\psi_\alpha\omega) = d\omega$ なので、$\omega$ の台が1つのチャートに含まれる場合を示せばよい)
  - Corollary 7.5-1 (閉多様体：$M$ がコンパクトで境界をもたないならば、完全な $n$-形式の積分は $0$ である)
  - Proof ($\displaystyle \int_Md\omega$ は、右辺の境界が空なので $0$ である)

- **2. 古典的な積分定理**
  - Example 7.5-1 (基本定理とグリーンの定理：$M = [a,b]$、$\omega = f$ では $\displaystyle \int_a^bf' = f(b) - f(a)$ である。$M$ が平面の領域で $\omega = P\,dx + Q\,dy$ なら $\int_M(Q_x - P_y)\,dx\,dy = \int_{\partial M}P\,dx + Q\,dy$ で、境界は領域を左に見る向きにたどる。これがグリーンの定理である)
  - Example 7.5-2 (ガウスの定理と回転の定理：$\omega = F_1\,dy \wedge dz + F_2\,dz \wedge dx + F_3\,dx \wedge dy$ では $d\omega = (\mathrm{div}\,F)\,dx \wedge dy \wedge dz$ である。曲面を $r(u,v)$ で表すと、$r^*\omega = F \cdot (r_u \times r_v)\,du \wedge dv$ となり、右辺は流束である。よって発散定理を得る。曲面 $M$ 上で $\omega = F \cdot dr$ とすると、Example 6.3-1 より $d\omega$ は回転の流束の形式で、3次元のストークスの定理を得る)
  - Example 7.5-3 (球面の面積：$\omega_0 = x\,dy \wedge dz + y\,dz \wedge dx + z\,dx \wedge dy$ の外微分は $3\,dx \wedge dy \wedge dz$ である。単位球 $B$ に定理を使うと $\int_{S^2}\omega_0 = 3\,\mathrm{vol}(B) = 4\pi$ となる)
  - Remark (境界作用素との双対性：定理は、形式と図形の「内積」$\displaystyle \langle\omega, M\rangle = \int_M\omega$ を考えると、$\langle d\omega, M\rangle = \langle\omega, \partial M\rangle$ と書けます)

---

## Chapter 8: ド・ラームコホモロジー
**テーマ:** 閉形式・完全形式・ポアンカレの補題・マイヤー＝ビートリス完全系列・ド・ラームの定理

### §8.1 ド・ラームコホモロジーの定義
**内容:** 閉形式と完全形式の差を測る商空間としての定義、関手的性質

- **1. 定義**
  - Definition 8.1-1 (ド・ラームコホモロジー：$Z^k(M) = \{\omega \in \Omega^k \mid d\omega = 0\}$、$B^k(M) = d\,\Omega^{k-1}$（$B^0 = 0$）とする。商ベクトル空間 $H^k_{\mathrm{dR}}(M) = Z^k(M)/B^k(M)$ を $k$ 次のド・ラームコホモロジー（de Rham cohomology）という。以下 $H^k(M)$ と書き、閉形式 $\omega$ の類を $[\omega]$ と表す)
  - Example 8.1-1 (直線：$\mathbb{R}$ の $0$ 次の閉形式は定数なので $H^0 = \mathbb{R}$ である。1-形式 $f\,dx$ は、原始関数 $F$ により $dF = f\,dx$ と書けるので $H^1 = 0$ である)
  - Proposition 8.1-1 (0次のコホモロジー：$M$ の連結成分が $m$ 個ならば、$H^0(M) \cong \mathbb{R}^m$ である)
  - Proof ($H^0 = Z^0$ は $df = 0$ の関数の全体である。Proposition 5.2-1 (2) より、$f$ は各連結成分で定数である。多様体の連結成分は開集合なので、成分ごとの定数は自由に選べる)

- **2. 写像との両立**
  - Proposition 8.1-2 (関手性：滑らかな $F : M \to N$ は、$F^*[\omega] = [F^*\omega]$ により線形写像 $F^* : H^k(N) \to H^k(M)$ を定め、次が成り立つ。 $(G \circ F)^* = F^* \circ G^*, \qquad \mathrm{id}^* = \mathrm{id}$ とくに微分同相な多様体のコホモロジーは同型である。またウェッジ積は積 $H^k \times H^l \to H^{k+l}$ を定める)
  - Proof (Theorem 6.4-1 より $F^*$ は閉形式を閉形式に、完全形式を完全形式に移す。合成の式も同じ定理による。積については、$\omega, \eta$ が閉ならば $\omega \wedge \eta$ は閉で、$d\alpha \wedge \eta = d(\alpha \wedge \eta)$ は完全である)
  - Example 8.1-2 (穴のあいた平面：$\mathbb{R}^2 \setminus \{0\}$ の $\omega_\theta$ は閉で、単位円周上の線積分が $2\pi \ne 0$ なので完全でない（Theorem 5.2-1）。よって $[\omega_\theta] \ne 0$、$H^1 \ne 0$ である)
  - Remark (解析と位相の橋：コホモロジーは微分方程式 $d\eta = \omega$ の可解性という解析の問題から定義されます。ところが次節以降で見るように、その次元は多様体の形だけで決まります。解析の言葉で位相の情報が取り出せるのです)

### §8.2 ポアンカレの補題
**内容:** 滑らかに可縮な多様体上で1次以上の閉形式がすべて完全であることの証明、ホモトピー作用素の構成

- **1. ホモトピー作用素**
  - Lemma 8.2-1 (ホモトピー公式：$k$-形式 $\omega \in \Omega^k(M \times \mathbb{R})$ に対し $K\omega = \int_0^1i_t^*(\iota_{\partial_t}\omega)\,dt$ と定めると、次が成り立つ。 $i_1^*\omega - i_0^*\omega = d(K\omega) + K(d\omega)$)
  - Proof ($\partial_t$ のフローは平行移動 $\tau_s(p,t) = (p, t+s)$ で、$i_t = \tau_t \circ i_0$ である。よって $\frac{d}{dt}i_t^*\omega = i_t^*(L_{\partial_t}\omega)$ となる)
  - Theorem 8.2-1 (ホモトピー不変性：滑らかな $H : M \times \mathbb{R} \to N$ で $F = H \circ i_0$、$G = H \circ i_1$ とする（このとき $F$ と $G$ は滑らかにホモトピックであるという）。このとき $F^* = G^* : H^k(N) \to H^k(M)$ である)
  - Proof (閉形式 $\omega$ に対し、Lemma 8.2-1 を $H^*\omega$ に使う。$d(H^*\omega) = 0$ なので $G^*\omega - F^*\omega = d(KH^*\omega)$ となり、右辺は完全形式である)

- **2. ポアンカレの補題**
  - Theorem 8.2-2 (ポアンカレの補題：滑らかに可縮な多様体では、$k \ge 1$ の閉 $k$-形式はすべて完全である。すなわち $H^k(M) = 0$ である)
  - Proof (定値写像 $c$ は $dc = 0$ なので、$k \ge 1$ の形式の引き戻し $c^*$ は $0$ である。Theorem 8.2-1 より $\mathrm{id}^* = c^* = 0$ なので、$H^k(M) = 0$ である)
  - Example 8.2-1 (星形の領域：$U \subset \mathbb{R}^n$ が原点について星形のとき、滑らかな $\lambda : \mathbb{R} \to [0,1]$ で $\lambda(0) = 0$、$\lambda(1) = 1$ のものを使うと、$H(x,t) = \lambda(t)x$ は定値写像と恒等写像を結ぶ。よって $H^k(U) = 0$（$k \ge 1$）である。とくに $\mathbb{R}^n$ で成り立つ)
  - Corollary 8.2-1 (ホモトピー同値な多様体：滑らかな $F : M \to N$、$G : N \to M$ があり、$G \circ F$、$F \circ G$ がそれぞれ恒等写像に滑らかにホモトピックならば、$H^k(M) \cong H^k(N)$ である)
  - Proof (Theorem 8.2-1 と Proposition 8.1-2 より、$F^* \circ G^* = (G \circ F)^* = \mathrm{id}$、同様に $G^* \circ F^* = \mathrm{id}$ である)
  - Example 8.2-2 (直積と穴あき空間：射影 $M \times \mathbb{R} \to M$ と $i_0$ に Corollary 8.2-1 を使うと $H^k(M \times \mathbb{R}) \cong H^k(M)$ である。また $\mathbb{R}^n \setminus \{0\}$ は $x \mapsto (x/|x|, \log|x|)$ で $S^{n-1} \times \mathbb{R}$ と微分同相なので、$S^{n-1}$ と同じコホモロジーをもつ)
  - Remark (連続なホモトピーとの関係：連続なホモトピー同値でもコホモロジーは同型になります。それを示すには、連続写像を滑らかな写像で近似するホイットニーの近似定理が必要です。この定理は微分トポロジーで扱うので、本科目では滑らかなホモトピーに限って述べました)

### §8.3 マイヤー＝ビートリス完全系列
**内容:** 開被覆に関するド・ラームコホモロジーの長完全系列の構成と証明

- **1. 完全系列**
  - Definition 8.3-1 (完全系列と余鎖複体：線形写像の列 $A \xrightarrow{f} B \xrightarrow{g} C$ は、$\mathrm{Im}\,f = \mathrm{Ker}\,g$ のとき $B$ で完全（exact）という。ベクトル空間と線形写像の列 $A^k \xrightarrow{d} A^{k+1}$ で $d \circ d = 0$ のものを余鎖複体（cochain complex）といい、$H^k(A) = \mathrm{Ker}\,d/\mathrm{Im}\,d$ をそのコホモロジーという)
  - Example 8.3-1 (短完全系列：$0 \to \mathbb{R} \to \mathbb{R}^2 \to \mathbb{R} \to 0$、$a \mapsto (a,a)$、$(a,b) \mapsto b - a$ は、すべての場所で完全である。両端が $0$ の完全系列を短完全系列という)
  - Lemma 8.3-1 (ジグザグ補題：余鎖複体の短完全系列 $0 \to A \xrightarrow{\alpha} B \xrightarrow{\beta} C \to 0$（$\alpha, \beta$ は $d$ と可換）があれば、次の長完全系列が存在する。 $\cdots \to H^k(A) \to H^k(B) \to H^k(C) \xrightarrow{\delta} H^{k+1}(A) \to H^{k+1}(B) \to \cdots$)
  - Proof ($\delta$ の定義。 $c \in C^k$、$dc = 0$ に対し、$\beta b = c$ となる $b$ をとる。$\beta(db) = dc = 0$ なので $db = \alpha a$ となる $a$ がある。$\alpha(da) = ddb = 0$ と単射性より $da = 0$ である)

- **2. マイヤー＝ビートリス完全系列**
  - Theorem 8.3-1 (マイヤー＝ビートリス完全系列：次の長完全系列が存在する。 $\cdots \to H^k(M) \to H^k(U) \oplus H^k(V) \to H^k(U \cap V) \xrightarrow{\delta} H^{k+1}(M) \to \cdots$)
  - Proof (形式の列 $0 \to \Omega^k(M) \xrightarrow{\alpha} \Omega^k(U) \oplus \Omega^k(V) \xrightarrow{\beta} \Omega^k(U \cap V) \to 0$ の完全性を示せば、Lemma 8.3-1 が使える。$\alpha$ は単射である)
  - Example 8.3-2 (円周：$S^1$ を2つの開弧 $U, V$ で覆うと、$U \cap V$ は2つの弧である。系列の始めは $0 \to H^0(S^1) \to \mathbb{R}^2 \xrightarrow{\beta} \mathbb{R}^2 \xrightarrow{\delta} H^1(S^1) \to 0$ で、$\beta(a,b) = (b-a, b-a)$ の階数は $1$ である。よって $H^1(S^1) \cong \mathbb{R}$ である)
  - Remark (部分から全体へ：同じ形の完全系列は、ホモロジーや層のコホモロジーでも現れます。局所的にはわかっている情報を貼り合わせて全体を計算するという、現代の幾何学の基本的な方法です)

### §8.4 ド・ラームコホモロジーの計算例
**内容:** マイヤー＝ビートリス完全系列などを用いた球面・トーラス・実射影空間の具体的計算

- **1. 球面**
  - Theorem 8.4-1 (球面のコホモロジー：$n \ge 1$ のとき、$H^k(S^n)$ は $k = 0, n$ で $\mathbb{R}$、それ以外の $k$ で $0$ である)
  - Proof ($n$ に関する帰納法を使う。$n = 1$ は Proposition 8.1-1 と Example 8.3-2 である。$n \ge 2$ とし、$U, V$ を南北の極を除いた集合とする)
  - Theorem 8.4-2 (球面のベクトル場：$n$ が偶数ならば、$S^n$ 上の滑らかなベクトル場は必ず零点をもつ)
  - Proof (零点のないベクトル場があれば、長さで割って $|v(x)| = 1$、$v(x) \perp x$ とできる。 $H(x,t) = (\cos\pi t)\,x + (\sin\pi t)\,v(x)$ は $S^n$ に値をもち、恒等写像と対蹠写像 $a$ を結ぶ)

- **2. 実射影空間**
  - Theorem 8.4-3 (射影空間のコホモロジー：$n \ge 1$ のとき、$H^0(\mathbb{R}P^n) = \mathbb{R}$ であり、$0 < k < n$ で $H^k = 0$ である。$H^n$ は、$n$ が奇数なら $\mathbb{R}$、偶数なら $0$ である)
  - Proof ($\mathbb{R}P^n$ の形式は、$\pi^*$ により $a^*\eta = \eta$ を満たす $S^n$ の形式と1対1に対応する。$\pi^* : H^k(\mathbb{R}P^n) \to H^k(S^n)$ は単射である)

- **3. トーラス**
  - Proposition 8.4-1 (円周との直積：$H^*(M)$ がすべて有限次元ならば、次が成り立つ（$H^{-1} = 0$）。 $\dim H^k(M \times S^1) = \dim H^k(M) \quad + \dim H^{k-1}(M)$)
  - Proof ($S^1$ を2つの開弧で覆い、$U, V$ をそれらと $M$ の直積とする。Example 8.2-2 より $H^k(U) = H^k(V) = H^k(M)$、重なりは2つの成分をもち $H^k(U \cap V) = H^k(M)^2$ である)
  - Example 8.4-1 (トーラス：$T^n = T^{n-1} \times S^1$ に帰納的に使うと、二項係数の漸化式と同じになり $\dim H^k(T^n) = \binom{n}{k}$ である。$T^2$ では次元が $1, 2, 1$ で、2つの角の形式 $d\theta_1$、$d\theta_2$ が $H^1$ の基底になる)
  - Remark (毛玉の定理の一般化：偶数次元の球面のオイラー標数は $2$ で $0$ ではありません。コンパクトな多様体上のベクトル場の零点の指数の和は、オイラー標数に等しいことが知られています（ポアンカレ＝ホップの定理）。この一般化は微分トポロジーで扱います)

### §8.5 ド・ラームの定理
**内容:** 特異コホモロジーとの同型定理の主張と意義、代数的トポロジーとの接続

- **1. 特異立方体とホモロジー**
  - Definition 8.5-1 (滑らかな特異ホモロジー：$[0,1]^k$ の近傍からの滑らかな写像 $c$ を特異 $k$ 立方体という。ある座標によらないものを退化立方体という。立方体の整数係数の形式和を、退化立方体で割った群を $C_k(M)$ とする。$i$ 番目の座標を $\varepsilon \in \{0,1\}$ に固定した面を $c_{i,\varepsilon}$ として、境界を $\partial c = \sum_{i=1}^k\sum_{\varepsilon=0,1} (-1)^{i+\varepsilon}c_{i,\varepsilon}$ と定める。$H_k(M) = \mathrm{Ker}\,\partial/\mathrm{Im}\,\partial$ を（滑らかな）特異ホモロジー群という)
  - Example 8.5-1 (円周の1周：$c(t) = (\cos 2\pi t, \sin 2\pi t)$ は $S^1$ の特異 $1$ 立方体で、$\partial c = c(1) - c(0) = 0$ である。よって $c$ は $H_1(S^1)$ の元を定める)

- **2. 積分による対応**
  - Lemma 8.5-1 (立方体上のストークスの定理：$\displaystyle \int_c\omega = \int_{[0,1]^k}c^*\omega$ とし、和には線形に広げる。$(k-1)$-形式 $\omega$ に対して次が成り立つ。 $\int_cd\omega = \int_{\partial c}\omega$)
  - Proof (退化立方体では $c^*\omega = 0$ なので、積分は $C_k$ で定まる。$\displaystyle c^*\omega = \sum_jf_j\,dx^1 \wedge \cdots \widehat{dx^j} \cdots \wedge dx^k$ とする)
  - Definition 8.5-2 (ド・ラーム写像：$H^k(M;\mathbb{R}) = \mathrm{Hom}(H_k(M), \mathbb{R})$ を実係数の特異コホモロジーという。$I[\omega]$ を、$\displaystyle [z] \mapsto \int_z\omega$ で定める)
  - Example 8.5-2 (周期：角の形式と Example 8.5-1 の $c$ では $\displaystyle \int_cd\theta = 2\pi$ である。この値を $d\theta$ の $c$ に関する周期という。周期が $0$ でないので、$d\theta$ は完全でない)

- **3. ド・ラームの定理**
  - Theorem 8.5-1 (ド・ラームの定理：任意の滑らかな多様体 $M$ とすべての $k$ に対し、$I : H^k_{\mathrm{dR}}(M) \to H^k(M;\mathbb{R})$ は同型である)
  - Proof (概略を述べる。第1に、$\mathbb{R}^n$ の凸開集合では、両辺とも $0$ 次が $\mathbb{R}$、他が $0$ で、$I$ は同型である。第2に、特異コホモロジーもマイヤー＝ビートリス完全系列をもち、$I$ は2つの系列の写像と可換である)
  - Example 8.5-3 (トーラスの周期：$T^2$ の2つの円周 $c_1, c_2$ に対し、$d\theta_1/2\pi$、$d\theta_2/2\pi$ の周期の行列は単位行列である。$H^1$ は2次元（Example 8.4-1）なので、周期をとる写像は $H^1$ から $\mathbb{R}^2$ への同型になる)
  - Remark (代数的トポロジーへ：代数的トポロジーでは、単体からの写像を使って特異ホモロジーを定義し、連続写像の範囲でその性質を調べます。滑らかな立方体を使ったここでの定義と、同じ群が得られます。ド・ラームの定理は、解析と位相を結ぶ定理の出発点で、ホッジ理論や指数定理へと発展します)
