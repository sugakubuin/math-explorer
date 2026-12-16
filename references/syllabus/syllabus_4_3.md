# 4-3: 楕円関数論

**前提科目:** 4-2（複素解析II）

---

## Chapter 1: 楕円積分とアーベルの定理
**テーマ:** 楕円積分の起源・三種の正規形・反転問題・アーベルの加法定理・算術幾何平均

### §1.1 楕円積分の起源
**内容:** 弧長積分・振り子の周期から生じる積分、代数関数の積分が初等関数で表せない理由

- **1. 弧長と振り子**
  - Definition 1.1-1 (楕円積分：$P$ を重根をもたない3次または4次の多項式、$R(x, y)$ を2変数の有理関数とする。次の形の積分を楕円積分（elliptic integral）という。 $\int R\bigl(x, \sqrt{P(x)}\bigr)\,dx$)
  - Example 1.1-1 (レムニスケートの弧長：レムニスケート $r^2 = \cos 2\theta$ では、原点から距離 $r$ の点までの弧長は $s(r) = \int_0^r\frac{dt}{\sqrt{1 - t^4}}$ である。これは $P(t) = 1 - t^4$ の楕円積分である)
  - Proposition 1.1-1 (振り子の周期：最大の振れ角が $\alpha \in (0, \pi)$ のとき、$k = \sin(\alpha/2)$ とおくと、周期 $T$ は次で与えられる。 $T = 4\sqrt{\frac{l}{g}}\int_0^{\pi/2}\frac{d\phi}{\sqrt{1 - k^2\sin^2\phi}}$)
  - Proof (エネルギー保存より $(\theta')^2 = (2g/l)(\cos\theta - \cos\alpha)$ である)

- **2. 初等関数で表せない理由**
  - Proposition 1.1-2 (2次式の場合：$P$ が次数2以下の多項式なら、$R(x, \sqrt{P(x)})$ の原始関数は初等関数である)
  - Proof ($y^2 = P(x)$ は2次曲線である。曲線上の1点 $(x_0, y_0)$ を通る傾き $t$ の直線は、曲線ともう1点で交わる。$x$ に関する2次方程式の一方の解が $x_0$ なので、他方の解 $x$ と $y = y_0 + t(x - x_0)$ は $t$ の有理関数である)
  - Theorem 1.1-1 (リウヴィルの初等積分定理：$F$ を定数体が $\mathbb{C}$ の関数体（微分で閉じた体）とし、$f \in F$ が初等関数の原始関数をもつとする。このとき $v_0, v_1, \ldots, v_n \in F$ と定数 $c_1, \ldots, c_n$ が存在して次が成り立つ。 $f = v_0' + \sum_{i=1}^n c_i\,\frac{v_i'}{v_i}$)
  - Proof (概略を述べる。初等関数は、$F$ に代数的な元、指数関数、対数関数を順に添加して得られる体に属する。原始関数がそのような塔の上にあるとして、塔の長さに関する帰納法を使う。最上段が指数関数や代数関数なら、微分して現れる項を比較すると、それらは原始関数に本質的には現れないことがわかる。対数関数は定数係数の1次の形でだけ現れる)
  - Theorem 1.1-2 (非初等性：$P$ を重根をもたない3次または4次の多項式とすると、$1/\sqrt{P(x)}$ の原始関数は初等関数でない)
  - Proof ($y^2 = P(x)$ をコンパクト化したリーマン面を $X$ とする。4-2 複素解析II の Theorem 3.5-3 より $X$ の種数は $1$ で、$\omega = dx/y$ は $0$ でない正則1形式である)
  - Example 1.1-2 (初等的になる場合：次の積分は $u = x^2$ の置換で計算できる。 $\int\frac{x\,dx}{\sqrt{1 - x^4}} = \frac12\arcsin x^2$)
  - Remark (曲線の種数という見方：Theorem 1.1-2 の証明で効いたのは、曲線の種数が $1$ であることでした。種数 $0$ の曲線は有理関数でパラメータ表示でき、積分は初等的です)

### §1.2 第一種・第二種楕円積分
**内容:** ルジャンドルの正規形$K(k)$・$E(k)$の定義、パラメータ$k$の意味

- **1. ルジャンドルの標準形**
  - Definition 1.2-1 (第一種・第二種楕円積分：$0 \le k < 1$ とする。次の $F(\varphi, k)$ を第一種楕円積分、$E(\varphi, k)$ を第二種楕円積分という。 $F(\varphi, k) = \int_0^{\varphi}\frac{d\theta}{\sqrt{1 - k^2\sin^2\theta}} E(\varphi, k) = \int_0^{\varphi}\sqrt{1 - k^2\sin^2\theta}\,d\theta$ $\varphi = \pi/2$ のとき、第一種・第二種の完全楕円積分といい、$K(k)$、$E(k)$ と書く。$k$ を母数（modulus）、$k' = \sqrt{1 - k^2}$ を補母数といい、$K'(k) = K(k')$、$E'(k) = E(k')$ と書く)
  - Example 1.2-1 (楕円の周長：長半径 $a$、短半径 $b$ の楕円の周長は $4aE(k)$、$k = \sqrt{1 - b^2/a^2}$ である。$k$ は離心率にあたる。$b = a$ なら $k = 0$ で、$E(0) = \pi/2$ より周長は $2\pi a$ となる)
  - Theorem 1.2-1 (標準形への帰着：任意の楕円積分は、初等関数と、第一種・第二種・第三種の楕円積分の1次結合で表せる)
  - Proof (概略を述べる。第三種は次節で定義する。$y^2 = P(x)$ より $R(x, y) = R_1(x) + R_2(x)/y$ と書け、$R_1$ の積分は初等的である。1次分数変換で $y^2 = (1 - x^2)(1 - k^2x^2)$ としてよい)

- **2. 完全楕円積分の性質**
  - Proposition 1.2-1 (単調性と端の値：$K(k)$ は $[0, 1)$ で単調増加、$E(k)$ は単調減少である。さらに次が成り立つ。 $K(0) = E(0) = \frac{\pi}{2} \lim_{k\to 1}K(k) = \infty, \quad \lim_{k\to 1}E(k) = 1$)
  - Proof (被積分関数は $k$ に関してそれぞれ単調で、$k = 0$ では $1$ である。$k \to 1$ の極限を調べる。$E$ の被積分関数は $\sqrt{\cos^2\theta + k'^2\sin^2\theta}$ で、$\cos\theta$ との差は $k'$ 以下である。よって一様収束し、次を得る。 $\lim_{k\to1}E(k) = \int_0^{\pi/2}\cos\theta\,d\theta = 1$ $K$ については、$\delta > 0$ に対し $[0, \pi/2 - \delta]$ で被積分関数が $1/\cos\theta$ に一様収束するので $\liminf_{k\to1}K(k) \ge \int_0^{\pi/2-\delta}\frac{d\theta}{\cos\theta}$ である。右辺は $\delta \to 0$ でいくらでも大きくなる)
  - Theorem 1.2-2 (べき級数展開：$c_n = \dfrac{(2n-1)!!}{(2n)!!}$（$c_0 = 1$）とすると、$0 \le k < 1$ で次が成り立つ。 $K(k) = \frac{\pi}{2}\sum_{n=0}^\infty c_n^2k^{2n} E(k) = -\frac{\pi}{2}\sum_{n=0}^\infty\frac{c_n^2k^{2n}}{2n-1}$)
  - Proof (二項定理より $\displaystyle (1 - x)^{-1/2} = \sum c_nx^n$、$\displaystyle (1 - x)^{1/2} = -\sum c_nx^n/(2n - 1)$ である)
  - Example 1.2-2 (振り子の周期の補正：Theorem 1.2-2 より $K(k) = (\pi/2)(1 + k^2/4 + 9k^4/64 + \cdots)$ である。最大の振れ角が $10^\circ$ なら $k = \sin 5^\circ \approx 0.0872$ で、周期は小振幅の値より約 $0.19\%$ 長い)

- **3. ルジャンドルの関係式**
  - Proposition 1.2-2 (母数に関する微分：$0 < k < 1$ で次が成り立つ。 $\frac{dE}{dk} = \frac{E - K}{k} \frac{dK}{dk} = \frac{E - k'^2K}{kk'^2}$)
  - Proof ($\Delta = \sqrt{1 - k^2\sin^2\theta}$ と書く。第1式は $E$ を積分記号下で微分し、$E - K = -k^2\int\sin^2\theta/\Delta\,d\theta$ を使えば従う)
  - Theorem 1.2-3 (ルジャンドルの関係式：$0 < k < 1$ で次が成り立つ。 $EK' + E'K - KK' = \frac{\pi}{2}$)
  - Proof (左辺を $W(k)$ とおく。$dk'/dk = -k/k'$ と Proposition 1.2-2 を使って微分すると、すべての項が打ち消し合い $W'(k) = 0$ となる。よって $W$ は定数である)
  - Example 1.2-3 (自己補的な母数：$k = k' = 1/\sqrt2$ では $K = K'$、$E = E'$ なので、次が成り立つ。 $2EK - K^2 = \frac{\pi}{2}$)
  - Remark (母数の記法の違い：文献や数式ソフトでは、母数 $k$ の代わりにパラメータ $m = k^2$ を引数にする流儀があります。同じ記号 $K(0.5)$ でも値が異なるので、数値を利用するときは定義を確認してください。本トピックでは、一貫して母数 $k$ を使います)

### §1.3 第三種楕円積分
**内容:** $\Pi(n, k)$の定義と他の二種との関係

- **1. 定義と特別な値**
  - Definition 1.3-1 (第三種楕円積分：$0 \le k < 1$、$n < 1$ とする。次の積分を第三種楕円積分という。 $\Pi(\varphi, n, k) = \int_0^{\varphi}\frac{d\theta}{(1 - n\sin^2\theta)\Delta(\theta)}$ ここで $\Delta(\theta) = \sqrt{1 - k^2\sin^2\theta}$ である。$\varphi = \pi/2$ のときの値を $\Pi(n, k)$ と書き、$n$ を特性（characteristic）という)
  - Example 1.3-1 (母数が $0$ の場合：$k = 0$ では $t = \tan\theta$ の置換により $\Pi(n, 0) = \int_0^\infty\frac{dt}{1 + (1 - n)t^2} = \frac{\pi}{2\sqrt{1 - n}}$ となる)
  - Proposition 1.3-1 (他の二種との関係：$0 < k < 1$ のとき、次が成り立つ。 $\Pi(0, k) = K(k) \Pi(k^2, k) = \frac{E(k)}{1 - k^2}$)
  - Proof (第1式は定義そのものである。第2式の左辺は $\displaystyle \int_0^{\pi/2}d\theta/\Delta^3$ であり、これは Proposition 1.2-2 の証明で示した値 $E/k'^2$ に等しい)
  - Proposition 1.3-2 (特性に関する展開：$|n| < 1$、$0 < k < 1$ で $\displaystyle \Pi(n, k) = \sum_{m=0}^\infty n^mS_m$ と展開でき、はじめの2項は次で与えられる。 $S_0 = K, \quad S_1 = \frac{K - E}{k^2}$)
  - Proof ($\displaystyle (1 - n\sin^2\theta)^{-1} = \sum n^m\sin^{2m}\theta$ は一様収束するので項別積分でき、$\displaystyle S_m = \int_0^{\pi/2}\sin^{2m}\theta/\Delta\,d\theta$ である)
  - Example 1.3-2 (小さい特性での近似：$k^2 = 1/2$ では $K \approx 1.8541$、$E \approx 1.3506$ なので $S_1 \approx 1.0069$ である。$n = 0.1$ のとき $\Pi \approx 1.855 + 0.101 \approx 1.955$ が1次の近似となる)

- **2. 微分形式としての分類**
  - Definition 1.3-2 (アーベル微分の種類：コンパクトリーマン面の有理型1形式のうち、正則なものを第一種、極をもつがすべての留数が $0$ のものを第二種、$0$ でない留数をもつものを第三種のアーベル微分という)
  - Example 1.3-3 (球面の場合：$\hat{\mathbb{C}}$ には $0$ でない第一種微分がない。$dz$ は $\infty$ に2位の極をもち留数が $0$ なので第二種、$dz/z$ は $0$ と $\infty$ に留数 $\pm1$ をもつので第三種である)
  - Theorem 1.3-1 (楕円積分と微分の種類：$0 < k < 1$、$n \ne 0, 1, k^2$ とする。曲線 $y^2 = (1 - x^2)(1 - k^2x^2)$ をコンパクト化した面で、次が成り立つ。 (1) $dx/y$ は第一種である。 (2) $k^2x^2\,dx/y$ は第二種である。 (3) $dx/((1 - nx^2)y)$ は第三種である)
  - Proof (分岐点 $x = \pm1, \pm1/k$ では $y$ が局所座標で、$x$ の変化は $y^2$ の程度だから、3つの形式は正則である)
  - Remark (なぜ3種類で十分か：任意の有理型1形式は、第三種の微分で留数を打ち消し、第二種の微分で極の主要部を打ち消すと、最後に第一種の微分が残ります。楕円積分の3つの標準形への帰着は、この一般的な分解を、種数 $1$ の曲線で具体的に書いたものです)

### §1.4 楕円積分の反転問題
**内容:** 積分の逆関数として楕円関数を定義するという発想の導入

- **1. 実軸上の反転**
  - Definition 1.4-1 (振幅と楕円関数 sn：$u = F(\varphi, k)$ の逆関数を $\varphi = \mathrm{am}\,u$ と書き、振幅（amplitude）という。次の3つをヤコビの楕円関数という。 $\mathrm{sn}\,u = \sin(\mathrm{am}\,u) \mathrm{cn}\,u = \cos(\mathrm{am}\,u) \mathrm{dn}\,u = \sqrt{1 - k^2\,\mathrm{sn}^2u}$)
  - Example 1.4-1 (母数が $0$ の場合：$k = 0$ では $u = \varphi$ なので、$\mathrm{sn}\,u = \sin u$、$\mathrm{cn}\,u = \cos u$、$\mathrm{dn}\,u = 1$ である。ヤコビの楕円関数は、三角関数の変形と考えられる)
  - Proposition 1.4-1 (微分と実周期：次の微分公式が成り立ち、$\mathrm{sn}$ は周期 $4K$ をもつ。 $\mathrm{sn}'u = \mathrm{cn}\,u\;\mathrm{dn}\,u \mathrm{cn}'u = -\mathrm{sn}\,u\;\mathrm{dn}\,u \mathrm{dn}'u = -k^2\,\mathrm{sn}\,u\;\mathrm{cn}\,u$)
  - Proof (逆関数の微分より $d\varphi/du = \sqrt{1 - k^2\sin^2\varphi} = \mathrm{dn}\,u$ である。連鎖律から3つの公式が従う)

- **2. 複素数の範囲の反転**
  - Proposition 1.4-2 (2つの周期：$0 < k < 1$ とする。曲線 $y^2 = (1 - x^2)(1 - k^2x^2)$ の上の閉曲線に沿う $dx/y$ の積分は、$4K$ と $2iK'$ を値にとる)
  - Proof (区間 $[-1, 1]$ を一方の葉で進み、他方の葉で戻る閉曲線では、$y$ の符号と向きがともに反転するので、積分は $\displaystyle 2\int_{-1}^{1}dx/y = 4K$ である)
  - Theorem 1.4-1 (楕円積分の反転定理：$X$ を種数 $1$ のコンパクトリーマン面、$\omega$ を $0$ でない正則1形式、$\displaystyle \Lambda = \{\int_\gamma\omega : \gamma \text{ は閉曲線}\}$ とする。このとき $\Lambda$ は格子で、次の写像は双正則である。 $X \to \mathbb{C}/\Lambda, \quad p \mapsto \int_{p_0}^p\omega \bmod \Lambda$)
  - Proof ($\deg(\omega) = 2g - 2 = 0$ より $\omega$ は零点をもたない。$X$ の普遍被覆 $\tilde{X}$ 上で $\displaystyle \Phi(p) = \int_{p_0}^p\omega$ は一価で、局所双正則である)
  - Example 1.4-2 (sn の2つの周期：Theorem 1.4-1 を Proposition 1.4-2 の曲線に適用すると、$x = \mathrm{sn}\,u$ は $\mathbb{C}$ 全体の有理型関数に延長され、$4K$ と $2iK'$ を周期にもつ。実軸上の周期 $4K$ は Proposition 1.4-1 と一致する)
  - Remark (逆にすると簡単になる理由：積分 $u(x)$ は、道の取り方で値が変わる多価関数です。無限通りの値の差は周期の整数結合ですから、逆関数 $x(u)$ の側ではそれが周期性になります。多価性という厄介な性質が、周期性という扱いやすい性質に変わるのです)

### §1.5 アーベルの加法定理
**内容:** 楕円積分の和が再び楕円積分で表されるという定理の主張、代数曲線上の点の加法との対応、後の楕円曲線の群法則との接続の予告

- **1. オイラーの加法定理**
  - Theorem 1.5-1 (sn の加法定理：$0 \le k < 1$ とする。実数 $u, v$ に対して次が成り立つ。 $\mathrm{sn}(u+v) = \frac{\mathrm{sn}\,u\,\mathrm{cn}\,v\,\mathrm{dn}\,v + \mathrm{sn}\,v\,\mathrm{cn}\,u\,\mathrm{dn}\,u}{1 - k^2\,\mathrm{sn}^2u\,\mathrm{sn}^2v}$)
  - Proof ($c = u + v$ を固定し、$s_1 = \mathrm{sn}\,u$、$s_2 = \mathrm{sn}(c - u)$ を $u$ の関数とみる。どちらも $s'' = -(1 + k^2)s + 2k^2s^3$ を満たす)
  - Example 1.5-1 (レムニスケートの倍角公式：$\displaystyle \int_0^x dt/\sqrt{1 - t^4}$ では、同じ議論が $k^2 = -1$ で成り立つ。$x$ までの弧長の2倍となる点 $z$ は次で与えられる。 $z = \frac{2x\sqrt{1 - x^4}}{1 + x^4}$ $z$ は $x$ から四則と平方根で作れる。ファニャーノはこれを使って、レムニスケートの弧を定規とコンパスで2等分した)

- **2. アーベルの加法定理**
  - Theorem 1.5-2 (アーベルの加法定理：直線が曲線と3点 $P_1, P_2, P_3$（重複度を込める）で交わるとする。このとき、周期を法として次が成り立つ。 $\sum_{i=1}^3\int_O^{P_i}\frac{dx}{y} \equiv 0$)
  - Proof (直線 $y = mx + b$ の係数を動かす。交点の $x$ 座標は $\Phi(x) = 4x^3 - g_2x - g_3 - (mx + b)^2$ の根 $x_i$ である。$\Phi(x_i) = 0$ を微分すると $\Phi'(x_i)\,dx_i = 2y_i(x_i\,dm + db)$ なので $\sum_{i=1}^3\frac{dx_i}{y_i} = 2\sum_{i=1}^3\frac{x_i\,dm + db}{\Phi'(x_i)} = 0$ となる。最後の等号は、次数1以下の多項式 $q$ に対して $\displaystyle \sum q(x_i)/\Phi'(x_i) = 0$ となることによる。実際、2次以下の多項式 $\displaystyle \sum_i q(x_i)\,\frac{\Phi(x)}{(x - x_i)\,\Phi'(x_i)}$ は3点で $q$ と一致するので $q$ に等しく、その $x^2$ の係数は $\displaystyle 4\sum q(x_i)/\Phi'(x_i)$ である。重根のある直線は例外で、残りの直線の全体は連結だから、和は定数である。直線を無限遠直線に近づけると3点はすべて $O$ に近づくので、定数は周期を法として $0$ である)
  - Example 1.5-2 (垂直な直線：直線 $x = c$ は、曲線と $(c, y)$、$(c, -y)$、$O$ で交わる。$u(O) = 0$ なので、$u(c, -y) \equiv -u(c, y)$ となる。これは $y$ の符号を変えると $dx/y$ の符号が変わることに対応する)
  - Remark (群法則の予告：Theorem 1.5-2 は、曲線の点に「共線な3点の和は $0$」という演算を入れると、積分 $u$ が群の準同型になることを述べています。これが楕円曲線の群法則です。第5章では、$\wp$ 関数を使ってこの対応を完全な形で確立します)

### §1.6 算術幾何平均とランデン変換
**内容:** ガウスの算術幾何平均、ランデン変換による第一種完全楕円積分の表示と高速計算

- **1. 算術幾何平均**
  - Definition 1.6-1 (算術幾何平均：$a \ge b > 0$ に対し、$a_0 = a$、$b_0 = b$ から次で数列を定める。 $a_{n+1} = \frac{a_n + b_n}{2}, \quad b_{n+1} = \sqrt{a_nb_n}$ 共通の極限を $a, b$ の算術幾何平均（arithmetic-geometric mean, AGM）といい、$M(a, b)$ と書く)
  - Example 1.6-1 (数値の例：$a = 1$、$b = 1/\sqrt2$ では、$(a_1, b_1) = (0.853553, 0.840896)$、$(a_2, b_2) = (0.847225, 0.847201)$ で、3回目には $0.847213$ まで一致する)
  - Proposition 1.6-1 (2次収束：$a_n$ と $b_n$ は共通の極限に収束し、次が成り立つ。 $a_{n+1} - b_{n+1} \le \frac{(a_n - b_n)^2}{8b_n}$)
  - Proof (相加相乗平均より $b_n \le b_{n+1} \le a_{n+1} \le a_n$ なので、両者は単調で有界であり収束する。また $a_{n+1} - b_{n+1} = (\sqrt{a_n} - \sqrt{b_n})^2/2$ である)

- **2. ガウスの公式**
  - Theorem 1.6-1 (ガウスの公式：$a \ge b > 0$ に対して次が成り立つ。 $\int_0^{\pi/2}\frac{d\theta}{\sqrt{a^2\cos^2\theta + b^2\sin^2\theta}} = \frac{\pi}{2M(a, b)}$)
  - Proof (左辺を $I(a, b)$ とする。$t = b\tan\theta$ の置換により $I(a, b) = \frac12\int_{-\infty}^{\infty}\frac{dt}{\sqrt{(t^2 + a^2)(t^2 + b^2)}}$ である。$A = (a+b)/2$、$G = \sqrt{ab}$ とする)
  - Corollary 1.6-1 (完全楕円積分の表示：$0 \le k < 1$ に対して次が成り立つ。 $K(k) = \frac{\pi}{2M(1, k')}$)
  - Proof (Theorem 1.6-1 で $a = 1$、$b = k'$ とすると、$\cos^2\theta + k'^2\sin^2\theta = 1 - k^2\sin^2\theta$ である)
  - Example 1.6-2 (振り子の大振幅：振れ角が $90^\circ$ の振り子では $k = k' = 1/\sqrt2$ である。Example 1.6-1 より $M \approx 0.847213$ で、$K \approx 1.854075$ となる。周期は小振幅の値の $1/M \approx 1.180$ 倍である)

- **3. ランデン変換**
  - Theorem 1.6-2 (ランデン変換：$0 < k < 1$ に対し $k_1 = (1 - k')/(1 + k')$ とおくと、$k_1 < k$ で次が成り立つ。 $K(k) = (1 + k_1)\,K(k_1)$)
  - Proof (Theorem 1.6-1 の証明より $K(k) = I(1, k') = I((1 + k')/2, \sqrt{k'})$ である)
  - Example 1.6-3 (母数の減少：$k = 1/\sqrt2$ では $k_1 \approx 0.1716$、次は $k_2 \approx 0.0075$ である。$K \approx (1 + k_1)(1 + k_2)\pi/2 \approx 1.8540$ となり、2回で4桁が合う)
  - Remark (円周率の計算：Corollary 1.6-1 をルジャンドルの関係式（Theorem 1.2-3）と組み合わせると、円周率を AGM で表す公式が得られます。ブレント＝サラミンの算法と呼ばれ、反復のたびに正しい桁数がほぼ2倍になります)

---

## Chapter 2: 複素トーラスと二重周期関数
**テーマ:** 格子・商空間としてのトーラス・二重周期関数の基本的制約

### §2.1 格子と基本周期平行四辺形
**内容:** 格子$\Lambda = \omega_1\mathbb{Z}  + \omega_2\mathbb{Z}$の定義、$\mathrm{Im}(\omega_2/\omega_1) > 0$の規格化条件、基本周期平行四辺形の構成

- **1. 格子**
  - Definition 2.1-1 (格子：$\omega_1, \omega_2 \in \mathbb{C}$ が実数体上1次独立のとき、次の集合を格子（lattice）という。 $\Lambda = \omega_1\mathbb{Z} + \omega_2\mathbb{Z}$ $(\omega_1, \omega_2)$ をその基底という。順序を入れ替えて $\mathrm{Im}(\omega_2/\omega_1) > 0$ となるように規格化し、$\tau = \omega_2/\omega_1$ と書く)
  - Example 2.1-1 (正方格子と六角格子：$\mathbb{Z} + i\mathbb{Z}$ はガウス整数の全体で、正方格子という。$\rho = e^{2\pi i/3}$ とした $\mathbb{Z} + \rho\mathbb{Z}$ は、正三角形を敷き詰めた頂点の全体で、六角格子という)
  - Proposition 2.1-1 (基底の変換：規格化された基底 $(\omega_1, \omega_2)$ と $(\omega_1', \omega_2')$ が同じ格子を生成することは、行列式が $1$ の整数行列を用いて次のように書けることと同値である。 $\begin{pmatrix}\omega_2' \\ \omega_1'\end{pmatrix} = \begin{pmatrix}a & b \\ c & d\end{pmatrix} \begin{pmatrix}\omega_2 \\ \omega_1\end{pmatrix}$)
  - Proof (同じ格子を生成するなら、整数行列 $M$ で新しい基底が書け、逆も整数行列 $N$ で書ける。$MN = I$ より $\det M = \pm1$ である)
  - Example 2.1-2 (別の基底：正方格子では、$(1, i)$ の代わりに $(1, 1 + i)$ や $(i, -1)$ をとれる。どちらも行列式 $1$ の変換で得られる)

- **2. 基本周期平行四辺形**
  - Definition 2.1-2 (基本周期平行四辺形：$a \in \mathbb{C}$ に対し、次の集合を基本周期平行四辺形（fundamental parallelogram）という。 $P_a = \{a + s\omega_1 + t\omega_2 : 0 \le s, t < 1\}$)
  - Example 2.1-3 (正方格子の場合：$\mathbb{Z} + i\mathbb{Z}$ では、$P_0$ は半開の単位正方形である。$a$ を少しずらすと、境界に特定の点が乗らないようにできる)
  - Proposition 2.1-2 (代表元の一意性：任意の $z \in \mathbb{C}$ に対し、$z - \omega \in P_a$ となる $\omega \in \Lambda$ がただ1つ存在する。また $P_a$ の面積は $|\mathrm{Im}(\overline{\omega_1}\omega_2)|$ で、基底の取り方によらない)
  - Proof ($z - a = s\omega_1 + t\omega_2$（$s, t$ は実数）とただ1通りに書ける。$s, t$ の整数部分を $m, n$ として $\omega = m\omega_1 + n\omega_2$ とすればよく、一意性も整数部分の一意性による。面積は2辺のベクトルの外積の絶対値である)
  - Theorem 2.1-1 (離散部分群の分類：$\mathbb{C}$ の加法に関する離散部分群は、$\{0\}$、$\omega\mathbb{Z}$（$\omega \ne 0$）、格子のいずれかである)
  - Proof ($G \ne \{0\}$ を離散部分群とする。有界な範囲の元は有限個だから、絶対値が最小の $0$ でない元 $\omega_1$ がある。$G \subset \mathbb{R}\omega_1$ なら、割り算の余りの最小性より $G = \omega_1\mathbb{Z}$ である)
  - Remark (周期は3つ以上にならない：Theorem 2.1-1 は、独立な周期は高々2つであることを意味します。たとえば $1$ と $\sqrt2$ をともに含む部分群は $\mathbb{R}$ で稠密になり、離散ではありません)

### §2.2 複素トーラス
**内容:** 商空間$\mathbb{C} /\Lambda$の定義、種数1のコンパクトリーマン面としての解釈

- **1. 商としてのトーラス**
  - Definition 2.2-1 (複素トーラス：格子 $\Lambda$ に対し、$z - w \in \Lambda$ のとき $z \sim w$ と定める。商空間 $\mathbb{C}/\Lambda$ を複素トーラス（complex torus）といい、自然な射影を $\pi : \mathbb{C} \to \mathbb{C}/\Lambda$ と書く)
  - Example 2.2-1 (向かい合う辺の貼り合わせ：$\mathbb{C}/(\mathbb{Z} + i\mathbb{Z})$ は、単位正方形の向かい合う辺を同じ向きに貼り合わせた空間である。左右を貼ると円筒になり、上下を貼るとドーナツの表面になる)
  - Theorem 2.2-1 (種数1のリーマン面：$\mathbb{C}/\Lambda$ はコンパクトリーマン面で、$S^1 \times S^1$ に同相であり、種数は $1$ である。また $dz$ は零点をもたない正則1形式を定める)
  - Proof (座標変換は平行移動なので、複素構造が定まる。コンパクト性は、$P_0$ の閉包が $\pi$ で全体へ写ることによる)

- **2. トーラスの間の正則写像**
  - Theorem 2.2-2 (正則写像の形：正則写像 $f : \mathbb{C}/\Lambda_1 \to \mathbb{C}/\Lambda_2$ は、$\alpha\Lambda_1 \subset \Lambda_2$ を満たす $\alpha \in \mathbb{C}$ と $\beta \in \mathbb{C}$ を用いて、次の形に書ける。 $f(z \bmod \Lambda_1) = \alpha z + \beta \bmod \Lambda_2$)
  - Proof ($\mathbb{C}$ は単連結なので、$f \circ \pi_1$ は正則関数 $F : \mathbb{C} \to \mathbb{C}$ に持ち上がる。$\omega \in \Lambda_1$ に対し、$F(z + \omega) - F(z)$ は $\Lambda_2$ に値をとる連続関数なので定数である)
  - Corollary 2.2-1 (同型の条件：$\mathbb{C}/\Lambda_1$ と $\mathbb{C}/\Lambda_2$ が双正則であることは、$\Lambda_2 = \alpha\Lambda_1$ となる $\alpha \ne 0$ が存在することと同値である)
  - Proof (双正則写像 $f$ とその逆写像を Theorem 2.2-2 の形に書くと、$\alpha\Lambda_1 \subset \Lambda_2$ と $\alpha^{-1}\Lambda_2 \subset \Lambda_1$ が得られる)
  - Example 2.2-2 (正方格子と六角格子：正方格子の最短の $0$ でないベクトルは4個、六角格子では6個である。回転と拡大は最短ベクトルの個数を保つので、2つのトーラスは同相だが双正則ではない)
  - Remark (平坦なトーラス：$\mathbb{C}/\Lambda$ には、平面の距離がそのまま定まります。この距離では曲率が至る所 $0$ で、空間内のドーナツの形とは異なります)

### §2.3 二重周期関数の定義
**内容:** $\Lambda$-周期的な有理型関数の定義

- **1. 楕円関数**
  - Definition 2.3-1 (楕円関数：$\mathbb{C}$ 上の有理型関数 $f$ が、すべての $\omega \in \Lambda$ と $z$ に対して $f(z + \omega) = f(z)$ を満たすとき、$f$ を格子 $\Lambda$ に関する楕円関数（elliptic function）、または二重周期関数という。その全体を $\mathcal{K}(\Lambda)$ と書く)
  - Example 2.3-1 (定数と導関数：定数関数は楕円関数である。$f \in \mathcal{K}(\Lambda)$ なら、$f(z + \omega) = f(z)$ を微分して $f' \in \mathcal{K}(\Lambda)$ となる。定数でない例は、第1章の $\mathrm{sn}$（格子 $4K\mathbb{Z} + 2iK'\mathbb{Z}$）である)
  - Proposition 2.3-1 (楕円関数体：$\mathcal{K}(\Lambda)$ は微分で閉じた体で、複素トーラス $\mathbb{C}/\Lambda$ の有理型関数体と同一視できる)
  - Proof (周期性は和、積、$0$ でない関数による商、微分で保たれる。楕円関数 $f$ は剰余類で値が定まるので $\mathbb{C}/\Lambda$ の関数 $F$ を定め、局所座標が $\pi$ の逆であることから $F$ は有理型である。逆に $F$ が有理型なら $F \circ \pi$ は楕円関数である)

- **2. 周期の全体**
  - Theorem 2.3-1 (周期群の離散性：定数でない有理型関数 $f$ の周期の全体 $G = \{\omega : f(z + \omega) = f(z)\}$ は、$\mathbb{C}$ の離散部分群である。したがって $G$ は $\{0\}$、$\omega\mathbb{Z}$、格子のいずれかである)
  - Proof ($G$ は明らかに部分群である。離散でないとすると、$0$ でない周期の列 $\omega_n \to 0$ がある。$f$ が正則な点 $z_0$ をとると $f(z_0 + \omega_n) = f(z_0)$ だから、$f - f(z_0)$ の零点が $z_0$ に集積する。一致の定理より $f$ は定数となり矛盾する)
  - Example 2.3-2 (周期群の3つの型：$f = z$ の周期群は $\{0\}$、$f = e^z$ では $2\pi i\mathbb{Z}$、$f = \mathrm{sn}$ では $4K\mathbb{Z} + 2iK'\mathbb{Z}$ である)
  - Proposition 2.3-2 (偶部と奇部：$\Lambda$ に関する楕円関数 $f$ は、偶の楕円関数と奇の楕円関数の和にただ1通りに分解できる)
  - Proof ($\Lambda$ は $-\omega$ を含むので $f(-z)$ も楕円関数である。$f_{\pm}(z) = (f(z) \pm f(-z))/2$ とおけばよい。一意性は、偶かつ奇の関数が $0$ だけであることによる)
  - Remark (存在は自明でない：定数でない楕円関数が本当にあるかは、定義からはわかりません)

### §2.4 リウヴィルの定理とその系
**内容:** 整関数である二重周期関数は定数であること、極の個数・留数の和・零点と極の位置に関する基本制約の証明

- **1. 第1定理と第2定理**
  - Theorem 2.4-1 (リウヴィルの第1定理：極をもたない楕円関数は定数である)
  - Proof ($f$ が整関数なら、$P_0$ の閉包で有界である。周期性より $\mathbb{C}$ 全体で有界となり、リウヴィルの定理から定数である)
  - Example 2.4-1 (主要部で決まること：2つの楕円関数 $f, g$ が同じ極をもち、各極で主要部が一致するとする。$f - g$ は極をもたないので定数である)
  - Theorem 2.4-2 (リウヴィルの第2定理：楕円関数の、基本周期平行四辺形内の留数の和は $0$ である)
  - Proof (留数定理より、留数の和は $\frac{1}{2\pi i}\oint_{\partial P}f\,dz$ である。向かい合う辺では $f$ の値が等しく、積分の向きが逆なので、積分は打ち消し合う)
  - Corollary 2.4-1 (1位の極1つの不可能性：基本周期平行四辺形内にただ1つの1位の極をもつ楕円関数は存在しない)
  - Proof (そのような極の留数は $0$ でないので、Theorem 2.4-2 に反する)

- **2. 第3定理と第4定理**
  - Definition 2.4-1 (楕円関数の位数：定数でない楕円関数 $f$ の、基本周期平行四辺形内の極の個数（重複度を込める）を $f$ の位数（order）という)
  - Example 2.4-2 (sn の位数：$\mathrm{sn}$ は格子 $4K\mathbb{Z} + 2iK'\mathbb{Z}$ に関して、基本平行四辺形内に2個の1位の極をもち、位数は $2$ である。極の位置は第7章で確認する)
  - Theorem 2.4-3 (リウヴィルの第3定理：定数でない楕円関数 $f$ の位数を $n$ とすると、任意の $c \in \mathbb{C}$ に対し、$f(z) = c$ の解は基本周期平行四辺形内に重複度を込めて $n$ 個ある)
  - Proof ($g = f'/(f - c)$ は楕円関数である。Theorem 2.4-2 より、その留数の和は $0$ である。偏角の原理より、この和は $f - c$ の零点の個数から極の個数を引いたものである。$f - c$ の極の個数は $n$ である)
  - Theorem 2.4-4 (リウヴィルの第4定理：定数でない楕円関数の、基本周期平行四辺形内の零点を $a_1, \ldots, a_n$、極を $b_1, \ldots, b_n$（重複度を込める）とすると、次が成り立つ。 $\sum_{k=1}^na_k \equiv \sum_{k=1}^nb_k \pmod{\Lambda}$)
  - Proof (留数定理より、両辺の差は $I = \frac{1}{2\pi i}\oint_{\partial P}zf'/f\,dz$ である)
  - Example 2.4-3 (位数2の楕円関数：位数 $2$ の楕円関数 $f$ が $0$ に2位の極をもつとする。$f(z) = c$ の2解 $a_1, a_2$ は $a_1 + a_2 \equiv 0$ を満たす。つまり解は $\pm a$ の組で現れる)
  - Remark (アーベルの定理との一致：Theorem 2.4-4 は、4-2 複素解析II の Theorem 9.6-2（アーベルの定理）を種数 $1$ に適用した必要性の部分です)

---

## Chapter 3: ワイエルシュトラスの$\wp$関数
**テーマ:** 定義と収束・微分方程式・ローラン展開と不変量

### §3.1 $\wp$関数の定義と収束
**内容:** 絶対収束を保証する補正項付きの無限和の定義、一様収束の証明

- **1. 格子の上の級数**
  - Lemma 3.1-1 (格子上の級数の収束：実数 $s$ に対し、$\displaystyle \sum'|\omega|^{-s}$ が収束することと $s > 2$ は同値である)
  - Proof ($\omega = m\omega_1 + n\omega_2$ のうち $\max(|m|, |n|) = N$ となるものは $8N$ 個ある。この点は $N$ 倍の平行四辺形の周上にあるので、定数 $0 < c \le C$ があって $cN \le |\omega| \le CN$ である)
  - Definition 3.1-1 (ワイエルシュトラスの $\wp$ 関数：格子 $\Lambda$ に対し、次で定まる関数をワイエルシュトラスの $\wp$ 関数（ペー関数）という。格子を明示するときは $\wp(z; \Lambda)$ と書く。 $\wp(z) = \frac{1}{z^2} + {\sum}'\left(\frac{1}{(z - \omega)^2} - \frac{1}{\omega^2}\right)$)
  - Example 3.1-1 (相似な格子：$\alpha \ne 0$ に対し、格子 $\alpha\Lambda$ の和を $\alpha\omega$ で添字づけると、次の同次性が得られる。 $\wp(\alpha z; \alpha\Lambda) = \alpha^{-2}\,\wp(z; \Lambda)$ この等式は、次の定理で絶対収束を示せば正当化される)

- **2. 収束の証明**
  - Theorem 3.1-1 ($\wp$ の収束：定義の級数は、$\mathbb{C} \setminus \Lambda$ のコンパクト集合上で絶対かつ一様に収束する。$\wp$ は $\mathbb{C}$ 上の有理型関数で、極は格子点だけであり、各極は2位で主要部は $(z - \omega)^{-2}$ である)
  - Proof ($|z| \le R$ とし、$|\omega| \ge 2R$ の項を評価する)
  - Corollary 3.1-1 ($\wp$ の導関数：$\wp'$ は次の級数で表され、$\mathbb{C} \setminus \Lambda$ のコンパクト集合上で絶対一様収束する。 $\wp'(z) = -2\sum_{\omega \in \Lambda}\frac{1}{(z - \omega)^3}$)
  - Proof (正則関数の一様収束級数は項別微分できる。絶対収束は Lemma 3.1-1 の $s = 3$ の場合である)
  - Example 3.1-2 (実数値：長方形の格子 $a\mathbb{Z} + ib\mathbb{Z}$（$a, b > 0$）は複素共役で不変である。よって $\overline{\wp(z)} = \wp(\overline{z})$ で、$\wp$ は実軸上で実数値をとる。$z \to +0$ では $\wp(z) \to +\infty$ である)
  - Remark (収束させるための定数：引き去った $\omega^{-2}$ は定数なので、極の位置や主要部を変えません。変わるのは級数の収束だけです。同じ考え方は、複素解析のミッタク＝レフラーの定理（4-2 複素解析II の Theorem 7.4-1）の特別な場合です)

### §3.2 $\wp$関数の基本性質
**内容:** 偶関数性・二重周期性・唯一の二重極の確認

- **1. 偶奇性と周期性**
  - Theorem 3.2-1 (楕円関数であること：$\wp$ は偶の楕円関数で位数 $2$、$\wp'$ は奇の楕円関数で位数 $3$ である)
  - Proof ($\Lambda = -\Lambda$ より、定義の級数で $\omega$ を $-\omega$ に置き換えると $\wp(-z) = \wp(z)$ を得る。$\wp'$ は奇である。$\displaystyle \wp'(z) = -2\sum(z - \omega)^{-3}$ は和の添字をずらせば周期性が明らかである)
  - Corollary 3.2-1 (同じ値をとる点：$u, v \notin \Lambda$ に対し、$\wp(u) = \wp(v)$ であることは $u \equiv \pm v \pmod{\Lambda}$ と同値である)
  - Proof (十分性は周期性と偶関数性による。$f(z) = \wp(z) - \wp(v)$ は位数 $2$ なので、零点は2個である。$\pm v$ は零点であり、$v \not\equiv -v$ ならこれで尽きる。$v \equiv -v$ のときは $\wp'(v) = 0$ となるので $v$ が2位の零点で、やはりこれで尽きる)
  - Example 3.2-1 (値の分布：基本周期平行四辺形で、$\wp$ は各値 $c \in \mathbb{C}$ を重複度を込めて2回とる。多くの $c$ では相異なる2点 $\pm v$ である。2点が重なる値は有限個しかない)

- **2. 半周期**
  - Definition 3.2-1 (半周期の値：3つの点を半周期といい、そこでの値を次で表す。 $e_j = \wp\left(\frac{\omega_j}{2}\right) \quad (j = 1, 2, 3)$)
  - Example 3.2-2 (正方格子：$\Lambda = \mathbb{Z} + i\mathbb{Z}$ では $i\Lambda = \Lambda$ なので $\wp(iz) = -\wp(z)$ である。したがって $e_2 = \wp(i/2) = -e_1$ となる。また $(1+i)/2$ を $i$ 倍すると法 $\Lambda$ で自分自身に戻るので、$e_3 = -e_3 = 0$ である)
  - Theorem 3.2-2 ($\wp'$ の零点：$\wp'$ の零点は、格子を法として3つの半周期だけで、それぞれ1位である。また $e_1, e_2, e_3$ は互いに異なる)
  - Proof ($\wp'$ は奇の周期関数なので、$\wp'(\omega_j/2) = \wp'(-\omega_j/2) = -\wp'(\omega_j/2)$ より $0$ である。位数は $3$ だから、零点はこの3点で尽き、すべて1位である)
  - Proposition 3.2-1 (2重被覆：$\wp : \mathbb{C}/\Lambda \to \hat{\mathbb{C}}$ は次数 $2$ の分岐被覆で、分岐値は $e_1, e_2, e_3, \infty$ の4点である)
  - Proof (位数 $2$ なので次数は $2$ である。分岐点は $\wp'$ の零点である3つの半周期と、2位の極 $0$ である。リーマン＝フルヴィッツの公式の値 $0 = 2\cdot(-2) + 4$ とも合う)
  - Remark (楕円曲線との関係：種数 $1$ の面が、4点で分岐する球面の2重被覆として現れました。これは $y^2 = (x - e_1)(x - e_2)(x - e_3)$ のリーマン面の構造そのものです)

### §3.3 $\wp$関数のローラン展開と不変量
**内容:** 原点近傍での展開、アイゼンシュタイン級数$g_2$・$g_3$の定義

- **1. アイゼンシュタイン級数**
  - Definition 3.3-1 (アイゼンシュタイン級数：整数 $k \ge 2$ に対し、次の級数を重さ $2k$ のアイゼンシュタイン級数（Eisenstein series）という。 $G_{2k} = G_{2k}(\Lambda) = {\sum}'\frac{1}{\omega^{2k}}$)
  - Example 3.3-1 (奇数次の和：同じ級数を奇数の指数で作ると、$\omega$ と $-\omega$ の項が打ち消し合って $0$ になる。そのため、偶数の指数だけを考える。収束は Lemma 3.1-1 による)
  - Theorem 3.3-1 (ローラン展開：$\displaystyle r = \min_{\omega \ne 0}|\omega|$ とすると、$0 < |z| < r$ で次が成り立つ。 $\wp(z) = \frac{1}{z^2} + \sum_{n=1}^\infty(2n + 1)\,G_{2n+2}\,z^{2n}$)
  - Proof ($|z| < |\omega|$ では $(z - \omega)^{-2} = \omega^{-2}(1 - z/\omega)^{-2}$ より $\frac{1}{(z - \omega)^2} - \frac{1}{\omega^2} = \sum_{m=1}^\infty\frac{(m + 1)z^m}{\omega^{m+2}}$ である)
  - Definition 3.3-2 (不変量 $g_2, g_3$：次の2つの数を、格子 $\Lambda$ の不変量という。 $g_2 = 60\,G_4, \quad g_3 = 140\,G_6$)
  - Example 3.3-2 (展開の最初の項：この記号を使うと、展開は次のようになる。 $\wp(z) = \frac{1}{z^2} + \frac{g_2}{20}z^2 + \frac{g_3}{28}z^4 + \cdots$ 定数項がないことも重要である)

- **2. 同次性と対称性**
  - Proposition 3.3-1 (同次性：$\alpha \ne 0$ に対して次が成り立つ。 $g_2(\alpha\Lambda) = \alpha^{-4}g_2(\Lambda) g_3(\alpha\Lambda) = \alpha^{-6}g_3(\Lambda)$)
  - Proof (和の添字を $\alpha\omega$ に取り替えると $G_{2k}(\alpha\Lambda) = \alpha^{-2k}G_{2k}(\Lambda)$ である)
  - Example 3.3-3 (正方格子と六角格子：正方格子では $i\Lambda = \Lambda$ なので $g_3 = i^{-6}g_3 = -g_3$ となり、$g_3 = 0$ である。六角格子では $\rho\Lambda = \Lambda$ より $g_2 = \rho^{-4}g_2$ で、$\rho^{-4} \ne 1$ だから $g_2 = 0$ である)
  - Proposition 3.3-2 (実の格子：格子が複素共役で不変、すなわち $\overline{\Lambda} = \Lambda$ なら、$g_2, g_3$ は実数である)
  - Proof ($\overline{G_{2k}(\Lambda)} = G_{2k}(\overline{\Lambda}) = G_{2k}(\Lambda)$ である。級数は絶対収束するので、複素共役と和は交換できる)
  - Remark (重さという考え方：$G_{2k}$ を $\tau$ の関数とみると、基底の取り替えに対して決まった因子で変換されます。このような正則関数をモジュラー形式といい、$2k$ をその重さといいます。第8章で入口を紹介し、モジュラー形式で本格的に扱います)

### §3.4 $\wp$関数の満たす微分方程式
**内容:** $(\wp')^2 = 4\wp^3 - g_2\wp - g_3$の証明

- **1. 微分方程式**
  - Theorem 3.4-1 ($\wp$ の微分方程式：$\wp$ は次の微分方程式を満たす。 $(\wp')^2 = 4\wp^3 - g_2\wp - g_3$)
  - Proof (Theorem 3.3-1 より、原点の近くで $(\wp')^2 = \frac{4}{z^6} - \frac{24G_4}{z^2} - 80G_6 + \cdots 4\wp^3 = \frac{4}{z^6} + \frac{36G_4}{z^2} + 60G_6 + \cdots$ である)
  - Corollary 3.4-1 (因数分解：次の分解が成り立つ。 $(\wp')^2 = 4(\wp - e_1)(\wp - e_2)(\wp - e_3)$ とくに次が成り立つ。 $e_1 + e_2 + e_3 = 0 e_1e_2e_3 = \frac{g_3}{4}$)
  - Proof (半周期では $\wp' = 0$ なので、$e_j$ は $4x^3 - g_2x - g_3$ の根である。3つは相異なる（Theorem 3.2-2）から、これが根のすべてである。根と係数の関係から後半が従う)
  - Example 3.4-1 (正方格子：$g_3 = 0$ なので $(\wp')^2 = \wp(4\wp^2 - g_2)$ である。根は $0$ と $\pm\sqrt{g_2}/2$ で、$e_3 = 0$、$e_2 = -e_1$ という Example 3.2-2 の結果と合う)

- **2. 帰結**
  - Corollary 3.4-2 (2階の方程式と漸化式：次が成り立つ。 $\wp'' = 6\wp^2 - \frac{g_2}{2}$ したがって、すべての $G_{2k}$ は $g_2, g_3$ の有理数係数の多項式である)
  - Proof (Theorem 3.4-1 を微分すると $2\wp'\wp'' = (12\wp^2 - g_2)\wp'$ となり、$\wp' \not\equiv 0$ で割る)
  - Example 3.4-2 (重さ8の級数：$z^4$ の係数を比べると $30c_3 = 12c_3 + 6c_1^2$ である。$c_1 = 3G_4$、$c_3 = 7G_8$ を代入して、次の恒等式を得る。 $G_8 = \frac{3}{7}G_4^2$)
  - Proposition 3.4-1 (積分表示：$w = \wp(z)$ とすると、$z$ は周期と符号の違いを除いて次の積分で与えられる。 $z = \int_w^\infty\frac{dx}{\sqrt{4x^3 - g_2x - g_3}}$)
  - Proof ($x = \wp(t)$ と置くと $dx = \wp'(t)\,dt$ で、平方根は $\pm\wp'(t)$ である。$t \to 0$ で $x \to \infty$ だから、符号を適切に選ぶと右辺は $\displaystyle \int_0^z dt = z$ となる。道の取り方による違いは周期に吸収される)
  - Remark (すべては2つの定数から：Corollary 3.4-2 は、ローラン展開のすべての係数が $g_2, g_3$ で決まることを示しています。したがって $\wp$、ひいては格子 $\Lambda$ 自体が、2つの複素数 $g_2, g_3$ だけで完全に決定されます)

### §3.5 判別式と$j$不変量
**内容:** $\Delta = g_2^3 - 27g_3^2$の定義、$j = 1728 g_2^3/\Delta$の定義と格子の同型類との対応

- **1. 判別式**
  - Definition 3.5-1 (判別式：次の数を格子 $\Lambda$ の判別式（discriminant）という。 $\Delta = g_2^3 - 27g_3^2$)
  - Example 3.5-1 (対称な格子：正方格子では $g_3 = 0$ なので $\Delta = g_2^3$、六角格子では $g_2 = 0$ なので $\Delta = -27g_3^2$ である)
  - Proposition 3.5-1 (判別式は消えない：次の等式が成り立ち、とくに $\Delta \ne 0$ である。 $\Delta = 16\,(e_1 - e_2)^2(e_2 - e_3)^2(e_3 - e_1)^2$)
  - Proof (モニックな3次式 $f(x) = x^3 + px + q$ の根を $r_i$ とすると、差の積の2乗は $-f'(r_1)f'(r_2)f'(r_3)$ に等しい。$\displaystyle \sum r_i = 0$、$\displaystyle \sum_{i<j} r_ir_j = p$、$r_1r_2r_3 = -q$ を使って $\displaystyle \prod(3r_i^2 + p)$ を展開すると、差の積の2乗は $-4p^3 - 27q^2$ となる。$p = -g_2/4$、$q = -g_3/4$ を代入すると $(g_2^3 - 27g_3^2)/16$ となる。Corollary 3.4-1 より根は $e_j$ で、Theorem 3.2-2 より相異なる)

- **2. $j$ 不変量**
  - Definition 3.5-2 ($j$ 不変量：次の数を格子 $\Lambda$ の$j$ 不変量という。 $j(\Lambda) = \frac{1728\,g_2^3}{\Delta}$)
  - Example 3.5-2 (特別な値：正方格子では $\Delta = g_2^3$ より $j = 1728$ である。六角格子では $g_2 = 0$ より $j = 0$ である)
  - Theorem 3.5-1 ($j$ による相似の判定：格子 $\Lambda_1, \Lambda_2$ が相似であることと、$j(\Lambda_1) = j(\Lambda_2)$ は同値である)
  - Proof (必要性は Proposition 3.3-1 より、$g_2^3$ と $\Delta$ がともに $\alpha^{-12}$ 倍されることによる。十分性を示す)
  - Example 3.5-3 (長方形の格子：$\Lambda = \mathbb{Z} + it\mathbb{Z}$（$t > 0$）では $e_j$ はすべて実数で $\Delta > 0$、$g_2 > 0$ なので $j \ge 1728$ となる。$t = 1$ が正方格子で、最小値 $1728$ を与える。$t \to \infty$ で $j \to \infty$ となることは第8章で確認する)
  - Remark (1728 という係数：係数 $1728 = 12^3$ は、$j$ を $\tau$ の関数として展開したときに、最初の項の係数が $1$ になるように選ばれています。この規格化により、展開の係数はすべて整数になります。第8章で、最初の2項を計算します)

### §3.6 任意の楕円関数の表示
**内容:** 任意の楕円関数が$\wp$と$\wp'$の有理式で表されることの証明

- **1. 偶の楕円関数**
  - Lemma 3.6-1 (半周期での位数：偶の楕円関数 $f \ne 0$ の、半周期と格子点での位数は偶数である)
  - Proof ($2c \in \Lambda$ とする。$f(c + z) = f(-c - z) = f(c - z)$ なので、$g(z) = f(c + z)$ は偶関数である。偶関数のローラン展開は偶数次の項だけからなるので、最初の項の次数は偶数である)
  - Theorem 3.6-1 (偶楕円関数の表示：偶の楕円関数は、$\wp$ の有理式である)
  - Proof ($f \ne 0$ とする。零点と極は $\pm a$ の組で現れ、位数は等しい。格子点でない零点と極から、組ごとに代表 $a_k$ を1つ選ぶ。$m_k$ を、$a_k$ が半周期でなければ位数 $\mathrm{ord}_{a_k}f$、半周期ならその半分とする。Lemma 3.6-1 より $m_k$ は整数である)
  - Example 3.6-1 (2倍角の関数：$f(z) = \wp(2z)$ は偶の楕円関数である。極は4つの点 $0, \omega_j/2$ でそれぞれ2位なので、分母は $\displaystyle \prod(\wp - e_j) = (\wp')^2/4$ である。具体的な式は5.3節で求める)

- **2. 一般の楕円関数**
  - Theorem 3.6-2 (楕円関数の表示定理：任意の楕円関数 $f \in \mathcal{K}(\Lambda)$ は、有理関数 $R_1, R_2$ を用いて次の形にただ1通りに書ける。 $f = R_1(\wp) + R_2(\wp)\,\wp'$)
  - Proof (Proposition 2.3-2 より $f = f_+ + f_-$ と分解する。$f_+$ と $f_-/\wp'$ はともに偶の楕円関数なので、Theorem 3.6-1 より $\wp$ の有理式である。一意性は偶奇分解の一意性と、$\wp$ が超越的であること（定数でない関数は多項式の根にならない）による)
  - Corollary 3.6-1 (楕円関数体の構造：楕円関数体について次が成り立つ。 $\mathcal{K}(\Lambda) = \mathbb{C}(\wp, \wp') \cong \mathrm{Frac}\,\mathbb{C}[x, y]/(F)$ ここで $F = y^2 - 4x^3 + g_2x + g_3$ である)
  - Proof ($x \mapsto \wp$、$y \mapsto \wp'$ は、Theorem 3.4-1 により準同型を定める。右辺の体の元は $R_1(x) + R_2(x)y$ と書け、Theorem 3.6-2 の一意性から単射、表示定理から全射である)
  - Example 3.6-2 ($\wp''$ の表示：$\wp''$ は偶なので $\wp$ の有理式である。極は格子点の4位だけだから $\wp$ の2次式で、Corollary 3.4-2 より $6\wp^2 - g_2/2$ である。$\wp'''$ は奇で、$12\wp\wp'$ となる)
  - Remark (代数曲線の関数体：Corollary 3.6-1 は、解析的に定義した楕円関数の全体が、代数的に定義される3次曲線の有理関数の全体と一致することを述べています。コンパクトリーマン面が代数曲線であるという一般的な事実の、最も具体的な現れです)

---

## Chapter 4: ワイエルシュトラスの$\zeta$関数と$\sigma$関数
**テーマ:** 定義・擬周期性・加法公式・楕円関数の因子による表示

### §4.1 ワイエルシュトラスの$\zeta$関数
**内容:** $\wp$の原始関数としての$\zeta$の定義、擬周期性$\zeta(z+\omega_i) = \zeta(z) + \eta_i$の導出

- **1. 定義**
  - Definition 4.1-1 (ワイエルシュトラスの $\zeta$ 関数：格子 $\Lambda$ に対し、次の級数で定まる関数をワイエルシュトラスの $\zeta$ 関数という。リーマンのゼータ関数とは別の関数である。 $\zeta(z) = \frac1z + {\sum}'\left( \frac{1}{z - \omega} + \frac1\omega + \frac{z}{\omega^2}\right)$)
  - Example 4.1-1 (項の大きさ：括弧の中を通分すると $z^2/(\omega^2(z - \omega))$ になる。$|\omega|$ が大きいとき大きさは $O(|\omega|^{-3})$ なので、Lemma 3.1-1 より級数はコンパクト集合上で絶対一様収束する)
  - Proposition 4.1-1 (基本性質：$\zeta$ は奇の有理型関数で、格子点に留数 $1$ の1位の極をもち、次を満たす。 $\zeta'(z) = -\wp(z)$)
  - Proof (収束は Example 4.1-1 による。項別微分すると $\zeta'(z) = -\frac1{z^2} - {\sum}'\left(\frac{1}{(z - \omega)^2} - \frac1{\omega^2}\right)$ となり、$-\wp(z)$ に等しい)

- **2. 擬周期性**
  - Theorem 4.1-1 (擬周期性：定数 $\eta_1, \eta_2$ が存在して、次が成り立つ。 $\zeta(z + \omega_j) = \zeta(z) + \eta_j \quad (j = 1, 2)$ さらに定数は次で与えられる。 $\eta_j = 2\,\zeta\left(\frac{\omega_j}{2}\right)$)
  - Proof ($\zeta(z + \omega_j) - \zeta(z)$ の導関数は $-\wp(z + \omega_j) + \wp(z) = 0$ なので定数 $\eta_j$ である。$z = -\omega_j/2$ を代入し、奇関数であることを使うと $\eta_j = 2\zeta(\omega_j/2)$ を得る)
  - Example 4.1-2 (同次性：定義の級数より $\zeta(\alpha z; \alpha\Lambda) = \alpha^{-1}\zeta(z; \Lambda)$ である。正方格子では $\Lambda = i\Lambda$ なので $\zeta(iz) = -i\zeta(z)$ となり、$\eta_2 = -i\eta_1$ を得る)

- **3. 部分分数による表示**
  - Theorem 4.1-2 (主要部による表示：楕円関数 $f$ の、格子を法とする極を $a_k$、そこでの主要部を $\displaystyle \sum_{m \ge 1}c_{km}(z - a_k)^{-m}$ とする。ある定数 $C$ に対して次が成り立つ。 $f(z) = C + \sum_kc_{k1}\,\zeta(z - a_k) \quad + \sum_k\sum_{m \ge 2} \frac{(-1)^mc_{km}}{(m-1)!}\,\wp^{(m-2)}(z - a_k)$)
  - Proof (右辺の和を $S$ とする。$\wp^{(m-2)}(z)$ の主要部は $(-1)^m(m-1)!\,z^{-m}$ なので、$S$ の主要部は $f$ と一致する。$\wp$ の導関数は周期的である)
  - Example 4.1-3 (積分の計算：$a \not\equiv 0$ とする。$f$ が $0$ に留数 $-1$、$a$ に留数 $1$ の1位の極だけをもつなら、$f = C + \zeta(z - a) - \zeta(z)$ である。原始関数は、次節以降の $\sigma$ 関数の対数で書ける)
  - Remark (第二種の積分：$\zeta$ は $\wp$ の原始関数なので、第二種楕円積分にあたります。第二種の積分は周期を回ると定数だけ増え、その増分が $\eta_j$ です。第一種の周期 $\omega_j$ と第二種の周期 $\eta_j$ の間には、次節の著しい関係があります)

### §4.2 ルジャンドルの関係式
**内容:** $\eta_1\omega_2 - \eta_2\omega_1 = 2\pi i$の証明

- **1. 関係式の証明**
  - Theorem 4.2-1 (ルジャンドルの関係式：$\mathrm{Im}(\omega_2/\omega_1) > 0$ のとき、次が成り立つ。 $\eta_1\omega_2 - \eta_2\omega_1 = 2\pi i$)
  - Proof (原点を内部に含む平行四辺形 $P_a$ をとる。向きの条件より、頂点 $a, a + \omega_1, a + \omega_1 + \omega_2, a + \omega_2$ の順は正の向きである。内部の極は $0$ だけなので $\oint_{\partial P}\zeta\,dz = 2\pi i$ である)
  - Example 4.2-1 (正方格子の擬周期：$\Lambda = \mathbb{Z} + i\mathbb{Z}$ では Example 4.1-2 より $\eta_2 = -i\eta_1$ である。関係式に代入すると $2i\eta_1 = 2\pi i$ となる。したがって次を得る。 $\eta_1 = \pi, \quad \eta_2 = -i\pi$)

- **2. 帰結**
  - Corollary 4.2-1 (擬周期の非自明性：$\eta_1$ と $\eta_2$ が同時に $0$ になることはない)
  - Proof (同時に $0$ なら、関係式の左辺が $0$ となり矛盾する)
  - Proposition 4.2-1 (基底の取り替え：$\omega_2' = a\omega_2 + b\omega_1$、$\omega_1' = c\omega_2 + d\omega_1$（$ad - bc = 1$）のとき、対応する擬周期 $\eta_j'$ について次が成り立つ。 $\eta_1'\omega_2' - \eta_2'\omega_1' = \eta_1\omega_2 - \eta_2\omega_1$)
  - Proof (擬周期は周期について加法的なので、$\eta_2' = a\eta_2 + b\eta_1$、$\eta_1' = c\eta_2 + d\eta_1$ である。行列式の積の公式より、左辺は右辺の $ad - bc = 1$ 倍である)
  - Example 4.2-2 (六角格子の擬周期：$\Lambda = \mathbb{Z} + \rho\mathbb{Z}$（$\rho = e^{2\pi i/3}$）では $\rho\Lambda = \Lambda$ より $\eta_2 = \rho^{-1}\eta_1$ である。関係式は $\eta_1(\rho - \rho^{-1}) = 2\pi i$、すなわち $\eta_1\cdot i\sqrt3 = 2\pi i$ となり、$\eta_1 = 2\pi/\sqrt3$ である)
  - Remark (楕円積分の関係式との対応：$\omega_j$ は第一種、$\eta_j$ は第二種の完全楕円積分で表せます。その言葉に直すと、本節の定理は第1章のルジャンドルの関係式（Theorem 1.2-3）になります。母数に関する微分の計算で示した恒等式が、ここでは留数定理の1行で説明されます)

### §4.3 ワイエルシュトラスの$\sigma$関数
**内容:** 整関数$\sigma$の定義、擬周期因子の構造

- **1. 定義**
  - Definition 4.3-1 (ワイエルシュトラスの $\sigma$ 関数：格子 $\Lambda$ に対し、次の無限積で定まる関数をワイエルシュトラスの $\sigma$ 関数という。 $\sigma(z) = z\,{\prod}' \left(1 - \frac{z}{\omega}\right) \exp\left(\frac{z}{\omega} + \frac{z^2}{2\omega^2}\right)$)
  - Example 4.3-1 (原点の近く：各因子の対数は $-z^3/(3\omega^3) - \cdots$ で、2次以下の項がない。さらに $\omega$ と $-\omega$ の3次の項は打ち消し合う。よって $\sigma(z) = z + O(z^5)$ である)
  - Theorem 4.3-1 ($\sigma$ の性質：$\sigma$ は奇の整関数で、零点は格子点だけであり、すべて1位である。また次が成り立つ。 $\frac{\sigma'(z)}{\sigma(z)} = \zeta(z)$)
  - Proof (因子はワイエルシュトラスの基本因子（4-2 複素解析II の Definition 7.2-1）の種数 $2$ のもので、$\displaystyle \sum'|\omega|^{-3} < \infty$ より積はコンパクト集合上で一様に絶対収束する)

- **2. 擬周期性**
  - Theorem 4.3-2 ($\sigma$ の擬周期性：$j = 1, 2$ に対して次が成り立つ。 $\sigma(z + \omega_j) = -e^{\eta_j(z + \omega_j/2)}\,\sigma(z)$)
  - Proof ($\log(\sigma(z + \omega_j)/\sigma(z))$ の導関数は $\zeta(z + \omega_j) - \zeta(z) = \eta_j$ である。よって $\sigma(z + \omega_j) = Ce^{\eta_jz}\sigma(z)$ となる)
  - Proposition 4.3-1 (一般の周期：$\omega = m\omega_1 + n\omega_2$、$\eta = m\eta_1 + n\eta_2$ とすると、次が成り立つ。 $\sigma(z + \omega) = \varepsilon\,e^{\eta(z + \omega/2)}\,\sigma(z)$ ここで $\omega/2 \in \Lambda$ なら $\varepsilon = 1$、そうでなければ $\varepsilon = -1$ である)
  - Proof (Theorem 4.3-2 の証明と同じく $\sigma(z + \omega) = Ce^{\eta z}\sigma(z)$ である。$\omega/2 \notin \Lambda$ なら $z = -\omega/2$ を代入して $C = -e^{\eta\omega/2}$ を得る)
  - Example 4.3-2 (正方格子の場合：$\Lambda = \mathbb{Z} + i\mathbb{Z}$ では $\eta_1 = \pi$、$\eta_2 = -i\pi$ である（Example 4.2-1）。したがって次が成り立つ。 $\begin{aligned} \sigma(z + 1) &= -e^{\pi(z + 1/2)}\,\sigma(z) \\ \sigma(z + i) &= -e^{-i\pi(z + i/2)}\,\sigma(z) \end{aligned}$)
  - Remark (三角関数との対応：$\sigma, \zeta, \wp$ は、それぞれ $\sin z$、$\cot z$、$\sin^{-2}z$ の類似です。対数微分で $\zeta$ が、もう一度微分して符号を変えると $\wp$ が得られる関係も同じです。周期が1つの三角関数の理論を、周期2つへ広げたものと考えると見通しがよくなります。実際、$\omega_2 \to i\infty$ の極限で格子が $\pi\mathbb{Z}$ に退化すると、$\sigma(z)$ は $\sin z\cdot e^{z^2/6}$ に近づきます)

### §4.4 楕円関数の$\sigma$関数による表示
**内容:** 零点・極のデータから楕円関数を$\sigma$関数を用いて構成する方法

- **1. 積による表示**
  - Theorem 4.4-1 ($\sigma$ による表示：$a_1, \ldots, a_n$ と $b_1, \ldots, b_n$ が $\displaystyle \sum a_k = \sum b_k$ を満たすとき、次の関数は楕円関数である。 $f(z) = c\prod_{k=1}^n\frac{\sigma(z - a_k)}{\sigma(z - b_k)}$ 逆に、$0$ でない任意の楕円関数はこの形に書ける)
  - Proof (Theorem 4.3-2 より、$z$ を $z + \omega_j$ にすると各分数は $e^{\eta_j(b_k - a_k)}$ 倍になる（符号と他の因子は打ち消し合う）。積は $\displaystyle e^{\eta_j\sum(b_k - a_k)} = 1$ 倍なので、$f$ は楕円関数である)
  - Corollary 4.4-1 (存在定理：$\mathbb{C}/\Lambda$ の点の組 $a_1, \ldots, a_n$ と $b_1, \ldots, b_n$（$\{a_k\} \cap \{b_k\} = \emptyset$）を零点と極にもつ楕円関数が存在することは、次の条件と同値である。 $\sum_{k=1}^na_k \equiv \sum_{k=1}^nb_k \pmod{\Lambda}$)
  - Proof (必要性は Theorem 2.4-4 である。十分性は、代表元を選んで $\displaystyle \sum a_k = \sum b_k$ とし、Theorem 4.4-1 の積を作ればよい)
  - Example 4.4-1 (位数2の関数：$c \notin \Lambda$ に対し、$\sigma(z - c)\sigma(z + c)/\sigma(z)^2$ は、$\pm c$ に零点、$0$ に2位の極をもつ楕円関数である。和の条件は $c + (-c) = 0 + 0$ である)

- **2. 加法公式**
  - Theorem 4.4-2 ($\wp$ の差の公式：$u, v \notin \Lambda$ に対して次が成り立つ。 $\wp(u) - \wp(v) = -\frac{\sigma(u + v)\,\sigma(u - v)}{\sigma(u)^2\,\sigma(v)^2}$)
  - Proof ($u$ の関数として、左辺は $\pm v$ に零点、$0$ に2位の極をもつ。右辺も同じ零点と極をもつので、比は定数である。$u \to 0$ とすると左辺は $u^{-2}$、右辺は $-\sigma(v)\sigma(-v)/(u^2\sigma(v)^2) = u^{-2}$ の程度なので、定数は $1$ である)
  - Corollary 4.4-2 ($\zeta$ の加法公式：次が成り立つ。 $\zeta(u + v) = \zeta(u) + \zeta(v) \quad + \frac12\,\frac{\wp'(u) - \wp'(v)}{\wp(u) - \wp(v)}$)
  - Proof (Theorem 4.4-2 の対数を $u$ で微分すると $\frac{\wp'(u)}{\wp(u) - \wp(v)} = \zeta(u+v) + \zeta(u-v) - 2\zeta(u)$ である。$v$ で微分した式と足し合わせると、$\zeta(u - v)$ の項が消えて結論を得る)
  - Example 4.4-2 (2倍公式：Corollary 4.4-2 で $v \to u$ とすると、右辺の分数は $\wp''(u)/\wp'(u)$ に収束する。 $\zeta(2u) = 2\zeta(u) + \frac{\wp''(u)}{2\,\wp'(u)}$)
  - Remark (3つの表示の使い分け：楕円関数の表し方は、これで3通りになりました。$\wp$ と $\wp'$ の有理式（3.6節）は代数的な計算に、$\zeta$ と導関数の和（4.1節）は積分に、$\sigma$ の積は零点と極の指定に向いています)

---

## Chapter 5: 楕円曲線のパラメトライゼーション
**テーマ:** $\wp$関数による楕円曲線の一意化・群法則との整合性・同型分類・等分点

### §5.1 楕円曲線$y^2 = 4x^3 - g_2x - g_3$
**内容:** ワイエルシュトラス形式の楕円曲線の定義、非特異性と$\Delta \ne 0$の関係

- **1. ワイエルシュトラス形式**
  - Definition 5.1-1 (楕円曲線：$g_2, g_3 \in \mathbb{C}$ が $\Delta = g_2^3 - 27g_3^2 \ne 0$ を満たすとする。次の方程式で定まる射影平面の曲線 $E$ を（ワイエルシュトラス形式の）楕円曲線（elliptic curve）という。 $Y^2Z = 4X^3 - g_2XZ^2 - g_3Z^3$ $Z \ne 0$ の部分は、$x = X/Z$、$y = Y/Z$ により $y^2 = 4x^3 - g_2x - g_3$ となる。$Z = 0$ 上の点はただ1つで、$O = [0:1:0]$ と書き、無限遠点という)
  - Example 5.1-1 (具体例：$y^2 = 4x^3 - 4x$ は $g_2 = 4$、$g_3 = 0$、$\Delta = 64$ の楕円曲線である。実数の点は、$-1 \le x \le 0$ の卵形の部分と、$x \ge 1$ の枝の2つの成分からなる)
  - Proposition 5.1-1 (非特異性：上の方程式で定まる射影曲線が非特異であることと、$\Delta \ne 0$ は同値である)
  - Proof ($f(x) = 4x^3 - g_2x - g_3$ とする。アフィン部分 $y^2 - f(x) = 0$ の特異点は、2つの偏導関数 $2y$ と $-f'(x)$ がともに $0$ となる点である。このとき $f(x) = 0$ かつ $f'(x) = 0$ だから、$x$ は $f$ の重根である。逆に重根は特異点を与える)
  - Example 5.1-2 (特異な曲線：$y^2 = 4x^3$ は原点に尖点をもつ。$y^2 = 4(x-1)^2(x+2)$ は $g_2 = 12$、$g_3 = -8$ で $\Delta = 0$ となり、点 $(1, 0)$ で自分自身と交わる。これらは楕円曲線ではない)

- **2. 一般の3次式からの変形**
  - Proposition 5.1-2 (標準形への変換：重根をもたない3次式による曲線 $y^2 = x^3 + ax^2 + bx + c$ は、1次の座標変換でワイエルシュトラス形式に移る)
  - Proof ($x = X - a/3$ とおくと2次の項が消え、$y^2 = X^3 + pX + q$ の形になる。$y = Y/2$ とすると $Y^2 = 4X^3 + 4pX + 4q$ である。$g_2 = -4p$、$g_3 = -4q$ とすればよい。座標変換は根の相異性を保つので $\Delta \ne 0$ である)
  - Example 5.1-3 (合同数の曲線：$y^2 = x^3 - n^2x$ は $Y = 2y$ とすると $Y^2 = 4x^3 - 4n^2x$ となり、$g_2 = 4n^2$、$g_3 = 0$ である。$n \ne 0$ なら $\Delta = 64n^6 \ne 0$ で楕円曲線である)
  - Remark (楕円と楕円曲線：楕円曲線は、楕円とは別の曲線です。楕円の弧長を表す積分に現れる平方根が、この3次曲線の座標になるので、この名前がつきました。曲線としての楕円は2次曲線で種数 $0$ ですが、楕円曲線は種数 $1$ です)

### §5.2 パラメトライゼーション定理
**内容:** 写像$z \mapsto (\wp(z), \wp'(z))$による$\mathbb{C} /\Lambda$から楕円曲線への同型の証明

- **1. トーラスから曲線へ**
  - Theorem 5.2-1 (パラメトライゼーション定理：次の写像は双正則写像である。ただし $z \in \Lambda$ の像は $O$ とする。 $\Phi : \mathbb{C}/\Lambda \to E_\Lambda, \quad z \mapsto [\wp(z) : \wp'(z) : 1]$)
  - Proof (周期性より $\Phi$ は定まり、Theorem 3.4-1 より像は $E_\Lambda$ にある。$0$ の近くでは $\Phi(z) = [z^3\wp : z^3\wp' : z^3]$ で、第2成分が $-2$ に近づくので正則である。全射性を示す。$(x, y)$ を曲線上の点とする)
  - Example 5.2-1 (半周期の像：$\wp'(\omega_j/2) = 0$ なので、$\Phi(\omega_j/2) = (e_j, 0)$ である。3つの半周期は、曲線が $x$ 軸と交わる3点に対応する)

- **2. 曲線から格子へ**
  - Theorem 5.2-2 (一意化定理：$\Delta \ne 0$ を満たす任意の $g_2, g_3$ に対し、$g_2(\Lambda) = g_2$、$g_3(\Lambda) = g_3$ となる格子 $\Lambda$ がただ1つ存在する)
  - Proof (曲線 $E$ は種数 $1$ のコンパクトリーマン面で、$\omega = dx/y$ は零点のない正則1形式である。Theorem 1.4-1 より、$\displaystyle u = \int_O^P\omega$ は $E$ から $\mathbb{C}/\Lambda$ への双正則写像となる（$\Lambda$ は周期格子）)
  - Example 5.2-2 (レムニスケートの曲線：$y^2 = 4x^3 - 4x$ の周期格子は、$g_3 = 0$ なので正方格子の相似である。実周期は次の値になる。 $\omega_1 = 2\int_1^\infty\frac{dx}{\sqrt{4x^3 - 4x}} \approx 2.6221$)
  - Proposition 5.2-1 (微分形式の対応：$\Phi$ により、$E_\Lambda$ の正則1形式 $dx/y$ は $\mathbb{C}/\Lambda$ の $dz$ に引き戻される)
  - Proof ($x = \wp(z)$、$y = \wp'(z)$ より $dx/y = \wp'(z)\,dz/\wp'(z) = dz$ である)
  - Remark (一意化という言葉：曲線の多価性を、単連結な面 $\mathbb{C}$ の上の1価関数で解消することを一意化といいます。複素解析の一意化定理は、これがすべてのリーマン面でできることを述べています)

### §5.3 群法則の解析的記述
**内容:** $\mathbb{C} /\Lambda$の加法群構造と楕円曲線の3点共線条件による群法則の一致、$\wp$関数の加法公式、第1章アーベルの定理との接続

- **1. 弦と接線による加法**
  - Definition 5.3-1 (楕円曲線の群法則：楕円曲線 $E$ の点に、無限遠点 $O$ を単位元とし、「直線と $E$ の3交点 $P, Q, R$（重複度を込める）に対して $P + Q + R = O$」となる加法を定める)
  - Example 5.3-1 (逆元：点 $P = (x, y)$ を通る垂直な直線は、$(x, -y)$ と $O$ で曲線と交わる。よって $-P = (x, -y)$ である。したがって $P + Q$ は、直線 $PQ$ の第3の交点 $R$ を $x$ 軸に関して折り返した点である)
  - Theorem 5.3-1 (共線条件：$\mathbb{C}/\Lambda$ の点 $z_1, z_2, z_3$ に対し、$\Phi(z_1), \Phi(z_2), \Phi(z_3)$ が1直線と $E_\Lambda$ の交点の全体であることは、次の条件と同値である。 $z_1 + z_2 + z_3 \equiv 0 \pmod{\Lambda}$)
  - Proof (直線 $y = mx + b$ との交点は、$f = \wp' - m\wp - b$ の零点に対応する。$f$ は位数 $3$ で極は $0$ の3位なので、零点は3個あり、Theorem 2.4-4 より和は $0$ である。垂直な直線 $x = c$ では、$\wp - c$ の零点 $\pm z$ と、第3の点 $0$ になる)
  - Corollary 5.3-1 (群の同型：Definition 5.3-1 の加法は群をなし、$\Phi : \mathbb{C}/\Lambda \to E_\Lambda$ は群の同型である)
  - Proof (Theorem 5.3-1 と Example 5.3-1 より $\Phi(z_1) + \Phi(z_2) = \Phi(z_1 + z_2)$ である。$\Phi$ は全単射なので、$\mathbb{C}/\Lambda$ の群の性質がすべて移る)

- **2. $\wp$ の加法公式**
  - Theorem 5.3-2 ($\wp$ の加法公式：$u, v, u \pm v \notin \Lambda$ のとき、次が成り立つ。 $\wp(u + v) = -\wp(u) - \wp(v) \quad + \frac14\left(\frac{\wp'(u) - \wp'(v)}{\wp(u) - \wp(v)}\right)^2$)
  - Proof ($\Phi(u), \Phi(v)$ を通る直線の傾き $m$ は、右辺の括弧の中である。直線を曲線の式に代入すると $4x^3 - m^2x^2 + \cdots = 0$ となり、3根の和は $m^2/4$ である。根は $\wp(u), \wp(v)$ と $\wp(-u-v) = \wp(u+v)$ だから、結論を得る)
  - Corollary 5.3-2 (2倍公式：$2u \notin \Lambda$ のとき、次が成り立つ。 $\wp(2u) = -2\wp(u) + \frac14\left(\frac{\wp''(u)}{\wp'(u)}\right)^2$)
  - Proof (Theorem 5.3-2 で $v \to u$ とすると、傾きは $\wp''(u)/\wp'(u)$ に収束する)
  - Example 5.3-2 (点の加法の計算：$y^2 = 4x^3 - 4x$ の3点 $(0,0), (1,0), (-1,0)$ は直線 $y = 0$ 上にある。よって $(0,0) + (1,0) = -(-1,0) = (-1,0)$ である。また垂直な接線より $2(0,0) = O$ である)
  - Remark (アーベルの定理との関係：$\Phi$ の逆写像は積分 $\displaystyle u(P) = \int_O^Pdx/y$ です。したがって $\Phi$ が群の同型であるという主張は、第1章のアーベルの加法定理（Theorem 1.5-2）と同じ内容です)

### §5.4 複素トーラスの同型分類
**内容:** 格子の相似類と楕円曲線の同型類の対応、$j$不変量による完全分類

- **1. 同型の条件**
  - Theorem 5.4-1 (同型類の対応：格子 $\Lambda_1, \Lambda_2$ に対し、次の3条件は同値である。 (1) $\mathbb{C}/\Lambda_1$ と $\mathbb{C}/\Lambda_2$ は双正則である。 (2) $\Lambda_2 = \alpha\Lambda_1$ となる $\alpha \ne 0$ がある。 (3) $j(\Lambda_1) = j(\Lambda_2)$ である。このとき曲線の同型は $(x, y) \mapsto (\alpha^{-2}x, \alpha^{-3}y)$ で与えられる)
  - Proof ((1) と (2) の同値は Corollary 2.2-1、(2) と (3) の同値は Theorem 3.5-1 である)
  - Theorem 5.4-2 ($j$ の全射性：任意の $j_0 \in \mathbb{C}$ に対し、$j$ 不変量が $j_0$ の楕円曲線が存在する。したがって、楕円曲線の同型類は $j$ により $\mathbb{C}$ と1対1に対応する)
  - Proof ($j_0 = 0$ なら $(g_2, g_3) = (0, 1)$、$j_0 = 1728$ なら $(1, 0)$ とする。それ以外では $g_2 = g_3 = \frac{27\,j_0}{j_0 - 1728}$ とする)
  - Example 5.4-1 ($j = 8000$：$j_0 = 8000$ では $g_2 = g_3 = 27\cdot 8000/6272$ である。分数の形は大きいが、座標変換で整数係数の簡単な式にできる。この値は8.4節の虚数乗法に現れる)

- **2. 上半平面による記述**
  - Proposition 5.4-1 ($\tau$ の同値：$\mathbb{C}/\Lambda_\tau$ と $\mathbb{C}/\Lambda_{\tau'}$ が双正則であることは、$ad - bc = 1$ の整数 $a, b, c, d$ を用いて次のように書けることと同値である。 $\tau' = \frac{a\tau + b}{c\tau + d}$)
  - Proof ($\Lambda_{\tau'} = \alpha\Lambda_\tau$ は、$(\alpha\tau, \alpha)$ と $(\tau', 1)$ が同じ格子の規格化された基底であることを意味する。Proposition 2.1-1 より行列式 $1$ の整数行列で移り合う。比をとると $\alpha$ が消えて上の式になる)

- **3. 自己同型**
  - Theorem 5.4-3 (自己同型群：$O$ を保つ $\mathbb{C}/\Lambda$ の自己同型の群は、$j \ne 0, 1728$ なら位数 $2$、$j = 1728$ なら位数 $4$、$j = 0$ なら位数 $6$ の巡回群である)
  - Proof (自己同型は $\alpha\Lambda = \Lambda$ となる $z \mapsto \alpha z$ である。面積の比較から $|\alpha| = 1$ である)
  - Example 5.4-2 (曲線の上の作用：$j = 1728$ の曲線 $y^2 = 4x^3 - 4x$ は、$(x, y) \mapsto (-x, iy)$ という位数 $4$ の自己同型をもつ。$j = 0$ の曲線 $y^2 = 4x^3 - 1$ は $(x, y) \mapsto (\rho x, -y)$ という位数 $6$ の自己同型をもつ)
  - Remark (モジュライ空間：同型類の全体を、それ自体の幾何学的な空間とみたものをモジュライ空間といいます。楕円曲線のモジュライ空間は、$j$ を座標とする直線です。ただし $j = 0, 1728$ では自己同型が増えるため、曲線の族を扱うときには注意が必要になります)

### §5.5 等分点とねじれ構造
**内容:** $n$-等分点$E[n]$の定義、$E[n] \cong (\mathbb{Z} /n\mathbb{Z} )^2$の証明、$n$-等分体の定義と整数論への接続の予告

- **1. 等分点**
  - Definition 5.5-1 (等分点：正の整数 $n$ に対し、次の部分群の元を$n$ 等分点（$n$-torsion point）という。 $E[n] = \{P \in E : nP = O\}$)
  - Example 5.5-1 (2等分点：$2P = O$ は $P = -P$ と同値で、$-(x, y) = (x, -y)$ だから $y = 0$ である。よって $E[2] = \{O, (e_1, 0), (e_2, 0), (e_3, 0)\}$ で、位数 $4$ である)
  - Theorem 5.5-1 (等分点の構造：次の群の同型が成り立つ。とくに $E[n]$ の位数は $n^2$ である。 $E[n] \cong (\mathbb{Z}/n\mathbb{Z})^2$)
  - Proof ($E \cong \mathbb{C}/\Lambda$ の下で、$nz \in \Lambda$ は $z \in \frac1n\Lambda$ と同値である。よって $E[n] \cong \tfrac1n\Lambda/\Lambda \cong \Lambda/n\Lambda$ である)
  - Example 5.5-2 (3等分点：$3P = O$ は $2P = -P$、すなわち $x(2P) = x(P)$（$P \ne O$）である。Corollary 5.3-2 を使うと、$x = x(P)$ は次の方程式を満たす。 $3x^4 - \frac32g_2x^2 - 3g_3x - \frac{g_2^2}{16} = 0$ 4つの根のそれぞれに2点があり、$O$ と合わせて $9$ 点となる。これらは曲線の変曲点である)

- **2. 等分体**
  - Definition 5.5-2 ($n$ 等分体：$E[n]$ の $O$ 以外のすべての点の座標を $F$ に添加した体を、$n$ 等分体といい、$F(E[n])$ と書く)
  - Example 5.5-3 (2等分体：$F(E[2])$ は、$4x^3 - g_2x - g_3$ の分解体である。たとえば $y^2 = 4x^3 - 4x$ では根がすべて有理数なので $\mathbb{Q}(E[2]) = \mathbb{Q}$ である)
  - Definition 5.5-3 (ガロア拡大とガロア群：$F$ 上代数的な有限個の数を $F$ に添加した体 $L$ が、すべての $\sigma \in \mathrm{Aut}(\mathbb{C}/F)$ に対して $\sigma(L) = L$ を満たすとき、$L$ を $F$ の有限次ガロア拡大という。このとき $\sigma$ の $L$ への制限の全体がなす群をガロア群といい、$\mathrm{Gal}(L/F)$ と書く)
  - Example 5.5-4 (2次の拡大：$L = \mathbb{Q}(\sqrt2)$ では、$\sigma(\sqrt2)$ は $x^2 = 2$ の根なので $\pm\sqrt2$ である。よって $\sigma(L) = L$ となる。$\sqrt2$ を $-\sqrt2$ に移す自己同型もあるので、ガロア群の位数は $2$ である)
  - Lemma 5.5-1 (行き先が有限個なら代数的：複素数 $a$ に対し、集合 $\{\sigma(a) : \sigma \in \mathrm{Aut}(\mathbb{C}/F)\}$ が有限ならば、$a$ は $F$ 上代数的である)
  - Proof (概略を述べる。$a$ が $F$ 上超越的だとする。ツォルンの補題により、$a$ を含み、$F$ 上代数的に独立（元の間に $F$ 係数の多項式の関係がない）で、$\mathbb{C}$ のすべての元が $F(B)$ 上代数的となる集合 $B$ がとれる。整数 $m$ に対し、$a$ を $a + m$ に移して $B$ の他の元を固定する対応は、$F(B)$ の自己同型を定める。$\mathbb{C}$ は $F(B)$ の代数閉包なので、これは $\mathbb{C}$ の自己同型に延長できる（延長にもツォルンの補題を使う）。よって $a$ の行き先は無限個になる)
  - Theorem 5.5-2 (ガロア表現：$F(E[n])$ は $F$ の有限次ガロア拡大で、ガロア群は $\mathrm{GL}_2(\mathbb{Z}/n\mathbb{Z})$ の部分群に同型である)
  - Proof ($\sigma \in \mathrm{Aut}(\mathbb{C}/F)$ は曲線の点を曲線の点に移す。加法は係数が $F$ の有理式なので $\sigma(P + Q) = \sigma P + \sigma Q$ である。よって $\sigma$ は有限集合 $E[n]$ を保つ。したがって各座標の行き先は有限個で、Lemma 5.5-1 より座標は $F$ 上代数的である。また $\sigma$ は $F(E[n])$ を自分自身に移すので、これは有限次ガロア拡大である。$\sigma$ の $E[n]$ への作用は群の自己同型で、Theorem 5.5-1 より $\mathrm{GL}_2(\mathbb{Z}/n\mathbb{Z})$ の元で表される。$E[n]$ の点をすべて固定する $\sigma$ は $F(E[n])$ 上で恒等なので、この対応は単射である)
  - Corollary 5.5-1 (2等分体のガロア群：$\mathrm{Gal}(F(E[2])/F)$ の位数は $6$ の約数である)
  - Proof ($\mathrm{GL}_2(\mathbb{Z}/2\mathbb{Z})$ の位数は $6$ である。Theorem 5.5-2 とラグランジュの定理を使う)
  - Remark (整数論への入口：素数 $\ell$ のべきの等分点をすべてまとめると、$\mathbb{Q}$ の絶対ガロア群の2次元表現が得られます。この表現は、素数ごとの曲線の点の個数を記録しており、現代の整数論の中心的な対象です)

---

## Chapter 6: テータ関数
**テーマ:** 定義と収束・変換公式・ヤコビの三重積公式・楕円関数との関係

### §6.1 テータ関数の定義
**内容:** 4種のテータ関数$\theta_1, \theta_2, \theta_3, \theta_4$の$q$級数による定義、収束の確認

- **1. 4つのテータ関数**
  - Definition 6.1-1 (テータ関数：$n$ が整数全体を動く次の和を、ヤコビのテータ関数という。 $\theta_1(v) = -i\sum(-1)^nq^{(n+1/2)^2}e^{(2n+1)\pi iv} \theta_2(v) = \sum q^{(n+1/2)^2}e^{(2n+1)\pi iv} \theta_3(v) = \sum q^{n^2}e^{2n\pi iv} \theta_4(v) = \sum(-1)^nq^{n^2}e^{2n\pi iv}$ $\tau$ を明示するときは $\theta_k(v, \tau)$ と書く。$v = 0$ での値 $\theta_k(0)$ をテータ定数といい、$\theta_k$ と略記する)
  - Example 6.1-1 (三角級数の形：$n$ と $-n$（または $-n-1$）の項をまとめると、次のようになる。 $\theta_1(v) = 2q^{1/4}(\sin\pi v - q^2\sin 3\pi v + \cdots) \theta_3(v) = 1 + 2q\cos 2\pi v + 2q^4\cos 4\pi v + \cdots$ したがって $\theta_1$ は奇関数、$\theta_2, \theta_3, \theta_4$ は偶関数で、$\theta_1(0) = 0$ である)
  - Theorem 6.1-1 (収束：4つの級数は、$v \in \mathbb{C}$、$\tau \in \mathbb{H}$ のコンパクト集合上で絶対一様収束する。したがって $\theta_k(v, \tau)$ は2変数の正則関数である)
  - Proof ($|q| \le r < 1$、$|\mathrm{Im}\,v| \le M$ とする。$\theta_3$ の一般項の絶対値は $r^{n^2}e^{2\pi M|n|}$ 以下である。隣り合う項の比は $r^{2|n|+1}e^{2\pi M}$ で $0$ に近づくので、この優級数は収束する。他の3つも同様である)
  - Example 6.1-2 (数値の目安：$\tau = i$ では $q = e^{-\pi} \approx 0.0432$ である。$\theta_3 = 1 + 2q + 2q^4 + \cdots$ は、3項で $1.086435$ となり、次の項 $2q^9$ は $10^{-12}$ の程度である)

- **2. 相互の関係**
  - Proposition 6.1-1 (半周期のずらし：次が成り立つ。 $\theta_4(v) = \theta_3(v + \tfrac12) \theta_2(v) = \theta_1(v + \tfrac12) \theta_2(v) = q^{1/4}e^{\pi iv}\,\theta_3(v + \tfrac\tau2) \theta_1(v) = -iq^{1/4}e^{\pi iv}\,\theta_4(v + \tfrac\tau2)$)
  - Proof (級数に代入して項を比べる。第3式では $\displaystyle \theta_3(v + \tau/2) = \sum q^{n^2+n}e^{2n\pi iv}$ で、$q^{1/4}e^{\pi iv}$ を掛けると指数が $(n + 1/2)^2$ と $(2n+1)$ にそろう。他も同様である)
  - Proposition 6.1-2 (熱方程式：各 $\theta_k$ は次を満たす。 $\frac{\partial\theta_k}{\partial\tau} = \frac{1}{4\pi i}\,\frac{\partial^2\theta_k}{\partial v^2}$)
  - Proof (一般項 $e^{\pi i\tau m^2 + 2\pi imv}$（$m$ は整数または半整数）を直接微分すると、両辺はともに $\pi im^2$ 倍になる。収束が一様なので項別に微分できる)
  - Remark (熱の拡散との関係：$\tau = it$ とおくと、熱方程式は円周上の熱の拡散を表す式になります。$\theta_3$ は、時刻 $0$ に1点に集中した熱が拡がる様子を記述する基本解です。変換公式（6.3節）は、同じ解を像の方法で書き直したものと解釈できます)

### §6.2 テータ関数の基本性質
**内容:** 準周期性・零点の位置・関数方程式

- **1. 準周期性と零点**
  - Theorem 6.2-1 (準周期性：$\lambda(v) = q^{-1}e^{-2\pi iv}$ とすると、次が成り立つ。 $\theta_1(v+1) = -\theta_1(v), \theta_1(v+\tau) = -\lambda\theta_1(v) \theta_2(v+1) = -\theta_2(v), \theta_2(v+\tau) = \lambda\theta_2(v) \theta_3(v+1) = \theta_3(v), \theta_3(v+\tau) = \lambda\theta_3(v) \theta_4(v+1) = \theta_4(v), \theta_4(v+\tau) = -\lambda\theta_4(v)$)
  - Proof ($v \to v + 1$ は級数の各項の符号を調べればよい)
  - Theorem 6.2-2 (零点の位置：各テータ関数の零点はすべて1位で、$\mathbb{Z} + \tau\mathbb{Z}$ を法として次の1点である。 $\theta_1$ の零点は $0$ である。；$\theta_2$ の零点は $1/2$ である。；$\theta_3$ の零点は $(1 + \tau)/2$ である。；$\theta_4$ の零点は $\tau/2$ である)
  - Proof (零点を避けた周期平行四辺形の周で $\theta_3'/\theta_3$ を積分する。左右の辺は打ち消し合う。$\theta_3'/\theta_3$ は $v \to v + \tau$ で $-2\pi i$ だけ変化するので、上下の辺の寄与は $2\pi i$ となる。よって零点はちょうど1個である。他の関数も同じ計算で1個である)
  - Example 6.2-1 (テータ定数は $0$ でない：$v = 0$ は $\theta_2, \theta_3, \theta_4$ の零点でないので、3つのテータ定数は $0$ にならない。これはすべての $\tau \in \mathbb{H}$ で成り立つ)

- **2. 2乗の間の恒等式**
  - Lemma 6.2-1 (次元の上限：正の整数 $m$ に対し、$f(v + 1) = f(v)$ と $f(v + \tau) = \lambda(v)^mf(v)$ を満たす整関数の空間は、次元が $m$ 以下である)
  - Proof ($f$ は周期 $1$ をもつので、$w = e^{2\pi iv}$ の $\mathbb{C} \setminus \{0\}$ 上の正則関数とみなせる。そのローラン展開より $\displaystyle f = \sum c_ne^{2n\pi iv}$ と書ける。第2の条件の両辺の係数を比べると $c_{n+m} = q^{m + 2n}c_n$ となる。よって $f$ は $c_0, \ldots, c_{m-1}$ で決まる)
  - Theorem 6.2-3 (2乗の関係式：次の恒等式が成り立つ。 $\theta_2^2\,\theta_4(v)^2 = \theta_4^2\,\theta_2(v)^2 + \theta_3^2\,\theta_1(v)^2 \theta_4^2\,\theta_4(v)^2 = \theta_3^2\,\theta_3(v)^2 - \theta_2^2\,\theta_2(v)^2$)
  - Proof (4つの2乗はすべて $m = 2$ の条件を満たす。$\theta_2^2(v)$ と $\theta_1^2(v)$ は零点が異なるので1次独立で、Lemma 6.2-1 より基底になる)
  - Corollary 6.2-1 (ヤコビの恒等式：テータ定数について次が成り立つ。 $\theta_3^4 = \theta_2^4 + \theta_4^4$)
  - Proof (Theorem 6.2-3 の第2式で $v = 0$ とすると $\theta_4^4 = \theta_3^4 - \theta_2^4$ である)
  - Example 6.2-2 (最初の項の確認：$\theta_3^4 = 1 + 8q + \cdots$、$\theta_4^4 = 1 - 8q + \cdots$ で、$\theta_2^4 = 16q + \cdots$ である。1次の項で両辺は一致する)
  - Remark (直線束の切断：同じ準周期性をもつ整関数は、トーラス上のある直線束の正則な切断とみなせます。Lemma 6.2-1 の次元の評価は、次数 $m$ の除数に対するリーマン＝ロッホの定理 $\ell(D) = m$ にあたります)

### §6.3 テータ関数の変換公式
**内容:** モジュラー変換$\tau \mapsto -1/\tau$のもとでのテータ関数の変換則

- **1. ポアソンの和公式**
  - Theorem 6.3-1 (ポアソンの和公式：$f$ は帯 $|\mathrm{Im}\,z| < a$ で正則で、定数 $C$ により帯の中で $|f(x + iy)| \le C/(1 + x^2)$ を満たすとする。$\displaystyle \hat{f}(\xi) = \int_{-\infty}^\infty f(x)e^{-2\pi ix\xi}dx$ とすると、実数 $x$ で次が成り立つ。 $\sum_{n \in \mathbb{Z}}f(n + x) = \sum_{k \in \mathbb{Z}}\hat{f}(k)\,e^{2\pi ikx}$)
  - Proof ($\displaystyle F(z) = \sum_n f(n + z)$ は仮定より帯の中で広義一様収束し、周期 $1$ の正則関数になる。よって $F(z) = G(e^{2\pi iz})$ となる、円環の上の正則関数 $G$ がある。$G$ のローラン展開（3-2 複素解析I の Theorem 6.1-1）より、$F$ は実軸上で一様収束する級数 $\displaystyle \sum c_ke^{2\pi ikx}$ に展開され、係数は次で与えられる。 $\begin{aligned} c_k &= \int_0^1F(x)e^{-2\pi ikx}dx \\ &= \int_{-\infty}^\infty f(x)e^{-2\pi ikx}dx \end{aligned}$ 2行目では項別に積分し、$n$ ごとの区間をつなげた。よって $c_k = \hat{f}(k)$ である)
  - Example 6.3-1 (ガウス関数：$f(z) = e^{-\pi z^2/t}$（$t > 0$）は Theorem 6.3-1 の仮定を満たす。指数を平方完成し、コーシーの定理で積分路を平行移動すると $\begin{aligned} \hat{f}(\xi) &= e^{-\pi t\xi^2} \\ &\quad \times \int_{-\infty}^\infty e^{-\pi(x + it\xi)^2/t}dx \\ &= \sqrt{t}\,e^{-\pi t\xi^2} \end{aligned}$ となる。よって次の等式が成り立つ。 $\begin{aligned} &\sum_ne^{-\pi(n+x)^2/t} \\ &= \sqrt{t}\sum_ke^{-\pi tk^2 + 2\pi ikx} \end{aligned}$)

- **2. 変換公式**
  - Theorem 6.3-2 ($\theta_3$ の変換公式：$v \in \mathbb{C}$、$\tau \in \mathbb{H}$ に対して次が成り立つ。 $\theta_3\left(\frac{v}{\tau}, -\frac1\tau\right) = \sqrt{-i\tau}\;e^{\pi iv^2/\tau}\,\theta_3(v, \tau)$)
  - Proof (まず $\tau = it$、$v$ を実数とする。Example 6.3-1 の左辺の2乗を展開すると $\sqrt{t}\,\theta_3(v, it) = e^{-\pi v^2/t}\sum_ne^{-\pi n^2/t - 2\pi nv/t}$ となる)
  - Corollary 6.3-1 (他の変換公式：$\tau' = -1/\tau$、$A = \sqrt{-i\tau}\,e^{\pi iv^2/\tau}$ とすると、次が成り立つ。 $\theta_1(v/\tau, \tau') = -iA\,\theta_1(v, \tau) \theta_2(v/\tau, \tau') = A\,\theta_4(v, \tau) \theta_4(v/\tau, \tau') = A\,\theta_2(v, \tau)$)
  - Proof ($\theta_4(w) = \theta_3(w + 1/2)$ より、Theorem 6.3-2 の $v$ を $v + \tau/2$ に置き換え、Proposition 6.1-1 を使うと第3式を得る。第3式の $\tau$ と $\tau'$ の役割を入れ替えると第2式になる)
  - Proposition 6.3-1 (平行移動の変換：次が成り立つ。 $\theta_3(v, \tau + 1) = \theta_4(v, \tau) \theta_2(v, \tau + 1) = e^{\pi i/4}\,\theta_2(v, \tau)$)
  - Proof ($q$ が $-q$、$q^{1/4}$ が $e^{\pi i/4}q^{1/4}$ に変わる。$n^2$ と $n$ の偶奇が等しいので第1式が、$(n + 1/2)^2 = n(n+1) + 1/4$ で $n(n+1)$ が偶数なので第2式が従う)
  - Example 6.3-2 (収束の加速：$v = 0$、$\tau = it$ とすると $\theta_3(0, i/t) = \sqrt{t}\,\theta_3(0, it)$ である。$t = 0.01$ では右辺の級数は多数の項が必要だが、左辺は $1 + 2e^{-100\pi} + \cdots$ で、$\theta_3(0, 0.01i) \approx 10$ とわかる)
  - Remark (ゼータ関数の関数等式：Example 6.3-2 の等式をメリン変換すると、リーマンのゼータ関数の関数等式が得られます。リーマン自身が用いた証明です。テータ関数の変換則は、解析的数論の基本的な道具で、解析的数論で再び登場します)

### §6.4 ヤコビの三重積公式
**内容:** $\theta_3$の無限積表示の証明、整数の平方和表示問題への応用

- **1. 三重積公式**
  - Theorem 6.4-1 (ヤコビの三重積公式：$|q| < 1$、$w \ne 0$ に対して次が成り立つ。 $\sum_{n \in \mathbb{Z}}q^{n^2}w^n = \prod_{n=1}^\infty(1 - q^{2n})(1 + q^{2n-1}w)(1 + q^{2n-1}w^{-1})$)
  - Proof ($\displaystyle P(w) = \prod(1 + q^{2n-1}w)(1 + q^{2n-1}w^{-1})$ とおく。因子をずらすと $P(q^2w) = P(w)/(qw)$ である)
  - Corollary 6.4-1 (テータ関数の無限積：$\displaystyle G = \prod_{n=1}^\infty(1 - q^{2n})$、$c = \cos 2\pi v$ とすると、次が成り立つ。 $\theta_1(v) = 2Gq^{1/4}\sin\pi v\prod(1 - 2q^{2n}c + q^{4n}) \theta_2(v) = 2Gq^{1/4}\cos\pi v\prod(1 + 2q^{2n}c + q^{4n}) \theta_3(v) = G\prod(1 + 2q^{2n-1}c + q^{4n-2}) \theta_4(v) = G\prod(1 - 2q^{2n-1}c + q^{4n-2})$)
  - Proof ($w = e^{2\pi iv}$ を Theorem 6.4-1 に代入すると $\theta_3$ の式を得る。他は Proposition 6.1-1 のずらしを適用する)
  - Corollary 6.4-2 (ヤコビの微分公式：次が成り立つ。 $\theta_1'(0) = \pi\,\theta_2\,\theta_3\,\theta_4$)
  - Proof (Corollary 6.4-1 より $\theta_1'(0) = 2\pi q^{1/4}G^3$ である。一方 $\theta_2\theta_3\theta_4$ は $2q^{1/4}G^3$ に $\displaystyle \prod\{(1 + q^{2n})(1 + q^{2n-1})(1 - q^{2n-1})\}^2$ を掛けたものである。ここで $\displaystyle \prod(1 - q^n) = \prod(1 - q^{2n})(1 - q^{2n-1})$ と $\displaystyle \prod(1 + q^n)(1 - q^n) = \prod(1 - q^{2n})$ を合わせると、オイラーの恒等式 $\displaystyle \prod(1 + q^n)(1 - q^{2n-1}) = 1$ を得る。よってこの積は $1$ である)
  - Example 6.4-1 (オイラーの五角数定理：Theorem 6.4-1 で $q$ を $q^{3/2}$、$w$ を $-q^{1/2}$ に置き換えると、次の恒等式を得る。 $\prod_{n=1}^\infty(1 - q^n) = \sum_{n \in \mathbb{Z}}(-1)^nq^{n(3n+1)/2}$)

- **2. 2つの平方数の和**
  - Theorem 6.4-2 ($\theta_3^2$ の展開：次が成り立つ。 $\theta_3^2 = 1 + 4\sum_{n=1}^\infty\frac{q^n}{1 + q^{2n}}$)
  - Proof (まず $0 < |q| < 1$ とし、$g(v) = \theta_3(v)/\theta_4(v)$ のフーリエ係数 $c_n$ を求める。$g(v + 1) = g(v)$、$g(v + \tau) = -g(v)$ である)
  - Corollary 6.4-3 (2平方和の個数：$N \ge 1$ の正の約数のうち、$4$ で割って $1$、$3$ 余るものの個数をそれぞれ $d_1, d_3$ とすると、次が成り立つ。 $r_2(N) = 4(d_1 - d_3)$)
  - Proof ($\displaystyle q^n/(1 + q^{2n}) = \sum_{m \ge 0}(-1)^mq^{n(2m+1)}$ である。$q^N$ の係数は、$N$ の奇数の約数 $d = 2m + 1$ についての $(-1)^m$ の和で、$d_1 - d_3$ に等しい。Theorem 6.4-2 と比べる)
  - Example 6.4-2 (素数を2平方の和で表す：奇素数 $p$ の約数は $1, p$ である。$p \equiv 1 \pmod 4$ なら $r_2(p) = 8$ で、$p = a^2 + b^2$ と表せる。$p \equiv 3 \pmod 4$ なら $r_2(p) = 0$ である。たとえば $5 = (\pm1)^2 + (\pm2)^2$ の順序を込めた表し方は $8$ 通りである)
  - Remark (積と和が出会うとき：三重積公式のような「無限積 $=$ 無限和」の等式は、整数の分割や表し方の数え上げに直接つながります。左右の一方は零点の情報を、他方はフーリエ係数の情報をもっているからです。現代では、アフィン・リー代数の指標公式として一般化されています)

### §6.5 テータ関数による楕円関数の表示
**内容:** ワイエルシュトラスの$\wp$関数・$\sigma$関数のテータ関数による表示、二つの流儀の統合

- **1. $\sigma$ 関数の表示**
  - Theorem 6.5-1 ($\sigma$ のテータ表示：次が成り立つ。 $\sigma(z) = \frac{\omega_1}{\theta_1'(0)}\, \exp\left(\frac{\eta_1z^2}{2\omega_1}\right)\theta_1(v)$)
  - Proof (右辺を $f(z)$ とする。$f$ の零点は $\sigma$ と同じく格子点で1位である。$\theta_1(v + 1) = -\theta_1(v)$ より $f(z + \omega_1) = -e^{\eta_1(z + \omega_1/2)}f(z)$ となる)
  - Corollary 6.5-1 ($\zeta$ と $\wp$ のテータ表示：次が成り立つ。 $\zeta(z) = \frac{\eta_1z}{\omega_1} + \frac{1}{\omega_1}\,\frac{\theta_1'(v)}{\theta_1(v)} \wp(z) = -\frac{\eta_1}{\omega_1} - \frac{1}{\omega_1^2}\,\frac{d^2}{dv^2}\log\theta_1(v)$)
  - Proof (Theorem 6.5-1 の対数を $z$ で微分し、$\sigma'/\sigma = \zeta$、$\zeta' = -\wp$ を使う)
  - Example 6.5-1 ($q$ 展開：無限積の対数を微分すると、$|\mathrm{Im}\,v| < \mathrm{Im}\,\tau$ で次の展開が得られる。 $\wp(z) = -\frac{\eta_1}{\omega_1} + \frac{\pi^2}{\omega_1^2}\Bigl(\frac{1}{\sin^2\pi v} - 8\sum_{m \ge 1}\frac{mq^{2m}\cos 2\pi mv}{1 - q^{2m}}\Bigr)$ $q \to 0$ では三角関数の部分だけが残る)

- **2. $\wp - e_k$ の平方根**
  - Theorem 6.5-2 (平方根の表示：$(k, e) = (2, e_1), (4, e_2), (3, e_3)$ のそれぞれについて次が成り立つ。 $\wp(z) - e = \left(\frac{\theta_1'(0)\,\theta_k(v)} {\omega_1\,\theta_k\,\theta_1(v)}\right)^2$)
  - Proof (右辺は準周期性の因子が打ち消し合うので楕円関数である。格子点に2位の極をもち、$\theta_k$ の零点にあたる半周期に2位の零点をもつ。左辺も同じ零点と極をもつので、比は定数である。$z \to 0$ で両辺はともに $z^{-2}$ の程度だから、定数は $1$ である)
  - Corollary 6.5-2 (半周期の値の差：次が成り立つ。 $e_1 - e_2 = \frac{\pi^2}{\omega_1^2}\,\theta_3^4 e_1 - e_3 = \frac{\pi^2}{\omega_1^2}\,\theta_4^4 e_3 - e_2 = \frac{\pi^2}{\omega_1^2}\,\theta_2^4$)
  - Proof (Theorem 6.5-2 に $v = 1/2$ を代入し、$\theta_1(1/2) = \theta_2$、$\theta_3(1/2) = \theta_4$、$\theta_4(1/2) = \theta_3$ と Corollary 6.4-2 を使うと、最初の2式を得る。第3式は差をとってヤコビの恒等式を使う)

- **3. 4平方和への応用**
  - Theorem 6.5-3 (ヤコビの4平方定理：$N \ge 1$ を4つの整数の2乗の和で表す方法の数は、次で与えられる。 $r_4(N) = 8\sum_{d \mid N,\ 4 \nmid d}d$)
  - Proof (Corollary 6.5-2 より $\theta_3^4 = (\omega_1/\pi)^2(e_1 - e_2)$ である)
  - Corollary 6.5-3 (ラグランジュの4平方定理：すべての正の整数は、4つの整数の2乗の和で表せる)
  - Proof ($r_4(N) \ge 8 > 0$ である)
  - Remark (2つの流儀：ワイエルシュトラスの関数は格子そのものから定まり、基底の選び方によりません。理論の記述に向いています。テータ関数は基底を1つ固定する代わりに、収束が速く、計算と数論への応用に向いています。本節の公式は、この2つを自由に行き来するための辞書です)

---

## Chapter 7: ヤコビの楕円関数
**テーマ:** sn・cn・dn関数の定義と性質・ワイエルシュトラスとの対応・応用

### §7.1 ヤコビの楕円関数の定義
**内容:** 第一種楕円積分の逆関数としてのsnの定義、cn・dnのテータ関数による定義

- **1. テータ関数による定義**
  - Definition 7.1-1 (ヤコビの楕円関数：$v = u/(\pi\theta_3^2)$ とする。次の3つを母数 $k$ のヤコビの楕円関数という。 $\mathrm{sn}\,u = \frac{\theta_3\,\theta_1(v)}{\theta_2\,\theta_4(v)} \mathrm{cn}\,u = \frac{\theta_4\,\theta_2(v)}{\theta_2\,\theta_4(v)} \mathrm{dn}\,u = \frac{\theta_4\,\theta_3(v)}{\theta_3\,\theta_4(v)}$)
  - Example 7.1-1 (原点での値：$\theta_1(0) = 0$ より $\mathrm{sn}\,0 = 0$ で、定義から $\mathrm{cn}\,0 = \mathrm{dn}\,0 = 1$ である。$\mathrm{sn}$ は奇関数、$\mathrm{cn}, \mathrm{dn}$ は偶関数である)
  - Theorem 7.1-1 (関係式と微分：次が成り立つ。 $\mathrm{sn}^2u + \mathrm{cn}^2u = 1 \mathrm{dn}^2u + k^2\,\mathrm{sn}^2u = 1 \frac{d}{du}\,\mathrm{sn}\,u = \mathrm{cn}\,u\,\mathrm{dn}\,u$)
  - Proof (第1式は Theorem 6.2-3 の第1式を $\theta_2^2\theta_4(v)^2$ で割ったものである。第2式は同定理の第2式から $\mathrm{dn}^2 - k^2\mathrm{cn}^2 = k'^2$ を得て、第1式を使う。第3式を示す)

- **2. 逆関数との一致**
  - Theorem 7.1-2 (2つの定義の一致：任意の $k \in (0, 1)$ に対し、$\theta_2^2/\theta_3^2 = k$ となる $\tau = it$（$t > 0$）がある。このとき Definition 7.1-1 の $\mathrm{sn}$ は、実軸上で第一種楕円積分の逆関数と一致し、次が成り立つ。 $K(k) = \frac\pi2\,\theta_3^2, \quad \tau = \frac{iK(k')}{K(k)}$)
  - Proof ($\tau = it$ では $q = e^{-\pi t} \in (0, 1)$ である。$t \to \infty$ で $\theta_2^2/\theta_3^2 \to 0$ となり、$t \to 0$ では変換公式（Corollary 6.3-1）により $1$ に近づく。中間値の定理より $k$ をとる $t$ がある)
  - Example 7.1-2 (自己補的な場合：$\tau = i$ では $k = k' = 1/\sqrt2$、$K = K'$ である。このとき $\theta_3^2 = 2K/\pi \approx 1.1803$ となり、$q = e^{-\pi}$ の級数 $\theta_3 \approx 1.086435$ の2乗と一致する)
  - Remark (ノーム：$q = e^{-\pi K'/K}$ を、母数 $k$ に対するノームといいます。$k = 1/\sqrt2$ でも $q \approx 0.043$ と小さいので、テータ級数は数項で十分な精度になります)

### §7.2 sn・cn・dnの基本性質
**内容:** 周期性・加法公式・相互関係式

- **1. 周期と極**
  - Theorem 7.2-1 (周期性：次が成り立つ。 $\mathrm{sn}(u + 2K) = -\mathrm{sn}\,u, \mathrm{sn}(u + 2iK') = \mathrm{sn}\,u \mathrm{cn}(u + 2K) = -\mathrm{cn}\,u, \mathrm{cn}(u + 2iK') = -\mathrm{cn}\,u \mathrm{dn}(u + 2K) = \mathrm{dn}\,u, \mathrm{dn}(u + 2iK') = -\mathrm{dn}\,u$)
  - Proof ($u = 2Kv$ より、$u$ に $2K$ を足すことは $v$ に $1$ を、$2iK'$ を足すことは $v$ に $\tau$ を足すことである。Theorem 6.2-1 の因子の比をとる)
  - Corollary 7.2-1 (周期格子と極：周期格子は、$\mathrm{sn}$ が $4K\mathbb{Z} + 2iK'\mathbb{Z}$、$\mathrm{dn}$ が $2K\mathbb{Z} + 4iK'\mathbb{Z}$ である。$\mathrm{cn}$ は $4K$ と $2K + 2iK'$ で生成される格子をもつ。3つの関数の極は $iK' + 2K\mathbb{Z} + 2iK'\mathbb{Z}$ で、すべて1位である)
  - Proof (周期は Theorem 7.2-1 の符号の組み合わせから読み取れる。極は $\theta_4(v)$ の零点 $v = \tau/2$ とその平行移動で、$u = iK'$ に対応する)
  - Example 7.2-1 (位数：$\mathrm{sn}$ の基本周期平行四辺形には、極 $iK'$ と $2K + iK'$ の2個がある。よって位数は $2$ で、留数はそれぞれ $1/k$ と $-1/k$ である)

- **2. 加法公式**
  - Theorem 7.2-2 (加法公式：$s_j = \mathrm{sn}\,u_j$、$c_j = \mathrm{cn}\,u_j$、$d_j = \mathrm{dn}\,u_j$、$D = 1 - k^2s_1^2s_2^2$ とすると、次が成り立つ。 $\mathrm{sn}(u_1 + u_2) = (s_1c_2d_2 + s_2c_1d_1)/D \mathrm{cn}(u_1 + u_2) = (c_1c_2 - s_1s_2d_1d_2)/D \mathrm{dn}(u_1 + u_2) = (d_1d_2 - k^2s_1s_2c_1c_2)/D$)
  - Proof (第1式は実数の範囲で Theorem 1.5-1 であり、両辺は有理型なので複素数でも成り立つ。第2式を示す。$D = c_1^2 + s_1^2d_2^2 = c_2^2 + s_2^2d_1^2$ が確かめられる)
  - Corollary 7.2-2 (四半周期のずらし：次が成り立つ。 $\mathrm{sn}(u + K) = \frac{\mathrm{cn}\,u}{\mathrm{dn}\,u}$)
  - Proof ($\mathrm{sn}\,K = 1$、$\mathrm{cn}\,K = 0$、$\mathrm{dn}\,K = k'$ を Theorem 7.2-2 に代入する。分子は $c_1d_1$、分母は $1 - k^2s_1^2 = d_1^2$ である)
  - Example 7.2-2 (半分の値：Corollary 7.2-2 で $u = -K/2$ とすると $\mathrm{sn}(K/2) = \mathrm{cn}(K/2)/\mathrm{dn}(K/2)$ である。$s = \mathrm{sn}(K/2)$ について解くと $s^2 = 1/(1 + k')$ を得る)

- **3. 退化**
  - Proposition 7.2-1 (母数の極限：実数 $u$ に対し、$k \to 0$ では $\mathrm{sn}\,u \to \sin u$、$k \to 1$ では次が成り立つ。 $\mathrm{sn}\,u \to \tanh u, \quad \mathrm{cn}\,u,\ \mathrm{dn}\,u \to \frac{1}{\cosh u}$)
  - Proof ($\mathrm{am}\,u$ は $F(\varphi, k) = u$ の解 $\varphi$ である。$k \to 0$ では、$F(\varphi, k)$ は $\varphi$ の有界な範囲で $\varphi$ に一様収束するので $\mathrm{am}\,u \to u$ となる。$k \to 1$ では、$(-\pi/2, \pi/2)$ に含まれる閉区間の上で $F(\varphi, k)$ が次の関数に一様収束する。 $G(\varphi) = \int_0^\varphi\frac{d\theta}{\cos\theta}$ $G$ は $(-\pi/2, \pi/2)$ から実数全体への狭義単調増加な全単射である。$\varphi_* = G^{-1}(u)$ と $\varepsilon > 0$ をとると、$k$ が $1$ に近ければ $F(\varphi_* - \varepsilon, k) < u < F(\varphi_* + \varepsilon, k)$ となるので、$\mathrm{am}\,u \to \varphi_*$ である。$G(\varphi) = u$ は $\sin\varphi = \tanh u$ と同値だから、$\mathrm{sn}\,u \to \tanh u$ を得る。$\mathrm{cn}, \mathrm{dn}$ は関係式と正の値であることから $1/\cosh u$ に収束する)
  - Remark (12個の関数：$\mathrm{sn}, \mathrm{cn}, \mathrm{dn}$ とその逆数や比を合わせた12個の関数には、$\mathrm{cd} = \mathrm{cn}/\mathrm{dn}$ のように2文字の名前がついています（グレーシャーの記法）)

### §7.3 ヤコビとワイエルシュトラスの対応
**内容:** 二つの流儀の関係、格子パラメータの対応

- **1. 基本の対応式**
  - Theorem 7.3-1 ($\wp$ と sn の関係：格子 $\Lambda$ の基底を固定し、$\tau = \omega_2/\omega_1$ に対応する母数を $k$ とする。$u = \sqrt{e_1 - e_2}\,z$ とおくと、次が成り立つ。 $\wp(z) = e_2 + \frac{e_1 - e_2}{\mathrm{sn}^2(u, k)}$ ここで $\sqrt{e_1 - e_2} = \pi\theta_3^2/\omega_1$ とする)
  - Proof (Corollary 6.5-2 より、平方根の選び方は確かに $e_1 - e_2$ の平方根である。$u = \pi\theta_3^2v$、$v = z/\omega_1$ となり、Definition 7.1-1 の変数と一致する)
  - Corollary 7.3-1 (他の半周期の値：同じ記号で次が成り立つ。 $\wp(z) - e_1 = (e_1 - e_2)\,\frac{\mathrm{cn}^2u}{\mathrm{sn}^2u} \wp(z) - e_3 = (e_1 - e_2)\,\frac{\mathrm{dn}^2u}{\mathrm{sn}^2u}$ また母数は次で与えられる。 $k^2 = \frac{e_3 - e_2}{e_1 - e_2}$)
  - Proof (母数の式は Corollary 6.5-2 の比である。2つの式は、Theorem 7.3-1 から定数を引き、$1 - \mathrm{sn}^2 = \mathrm{cn}^2$、$1 - k^2\mathrm{sn}^2 = \mathrm{dn}^2$ を使う)
  - Example 7.3-1 (長方形の格子：$\omega_1 > 0$、$\omega_2 = i\omega_1t$ のとき、テータ定数は正の実数で、$e_1 > e_3 > e_2$ となる。母数は $(0, 1)$ に入り、周期は次のように表せる。 $\omega_1 = \frac{2K}{\sqrt{e_1 - e_2}}, \quad \omega_2 = \frac{2iK'}{\sqrt{e_1 - e_2}}$)
  - Example 7.3-2 (正方格子の周期：$y^2 = 4x^3 - 4x$ では $e_1 = 1$、$e_3 = 0$、$e_2 = -1$ である。$k^2 = 1/2$ で、$\omega_1 = 2K/\sqrt2 = \sqrt2\,K \approx 2.6221$ となり、Example 5.2-2 の値と一致する)

- **2. 母数の関数としての $j$**
  - Theorem 7.3-2 ($j$ とラムダ関数：$\lambda = k^2 = \theta_2^4/\theta_3^4$ とすると、次が成り立つ。 $j = 256\,\frac{(1 - \lambda + \lambda^2)^3}{\lambda^2(1 - \lambda)^2}$)
  - Proof ($d = e_1 - e_2$ とおくと $e_3 - e_2 = \lambda d$、$e_1 - e_3 = (1 - \lambda)d$ である)
  - Example 7.3-3 (特別な値：$\lambda = 1/2$ を代入すると $j = 1728$ となる。$\lambda = e^{\pi i/3}$ では $1 - \lambda + \lambda^2 = 0$ なので $j = 0$ である)
  - Remark (ルジャンドル形式：曲線は $y^2 = x(x - 1)(x - \lambda)$ の形にも書けます。この形をルジャンドル形式といいます。ヤコビの流儀の母数は、この形の分岐点の位置 $\lambda$ の平方根です)

### §7.4 ヤコビの楕円関数の応用例
**内容:** 振り子の正確な周期の計算、楕円関数による非線形常微分方程式の求積

- **1. 振り子**
  - Lemma 7.4-1 (解の一意性：$f$ を実数全体で $C^1$ 級の関数とする。$y'' = f(y)$ の2つの解が $t = 0$ で同じ値と同じ微分係数をもてば、定義されている区間全体で一致する)
  - Proof (2つの解を $y_1, y_2$ とし、$w = y_1 - y_2$ とする。区間 $[0, T]$ では解の値は有界なので、平均値の定理より $|f(y_1) - f(y_2)| \le L|w|$ となる定数 $L$ がある。$w(0) = w'(0) = 0$ より次が成り立つ。 $w(t) = \int_0^t(t - s)\bigl(f(y_1) - f(y_2)\bigr)ds$ $M$ を $[0, T]$ での $|w|$ の最大値とする。この式の評価をくり返し代入すると、すべての $n$ で $|w(t)| \le M\,\frac{(LTt)^n}{n!}$ となる。$n \to \infty$ として $w = 0$ を得る。$t < 0$ も同様である)
  - Theorem 7.4-1 (振り子の厳密解：$\theta'' + \kappa^2\sin\theta = 0$ の解で、$\theta(0) = 0$、最大の振れ角が $\alpha \in (0, \pi)$ のものは、$k = \sin(\alpha/2)$ として次で与えられる（初速度は正）。 $\theta(t) = 2\arcsin\bigl(k\,\mathrm{sn}(\kappa t, k)\bigr)$ 周期は $4K(k)/\kappa$ である)
  - Proof ($\sin(\theta/2) = k\,\mathrm{sn}$ とすると $\cos(\theta/2) = \mathrm{dn}$ である。微分すると $(\theta'/2)\,\mathrm{dn} = k\kappa\,\mathrm{cn}\,\mathrm{dn}$、よって $\theta' = 2k\kappa\,\mathrm{cn}$ である。もう一度微分すると $\theta'' = -2k\kappa^2\,\mathrm{sn}\,\mathrm{dn} = -\kappa^2\sin\theta$ となる。$\theta(0) = 0$、$\theta'(0) = 2k\kappa > 0$ で、振れの最大は $2\arcsin k = \alpha$ である。Lemma 7.4-1 より解はこれに限る。周期は $\mathrm{sn}$ の周期 $4K$ による)
  - Example 7.4-1 (振幅と周期：$\alpha = 90^\circ$ では周期は小振幅の約 $1.180$ 倍、$\alpha = 179^\circ$ では約 $3.9$ 倍になる。$\alpha \to 180^\circ$ では $k \to 1$ で周期は無限大に発散し、解は $\theta = 2\arcsin(\tanh\kappa t)$ に近づく)

- **2. ダフィング振動子**
  - Theorem 7.4-2 (ダフィング方程式の解：$a, b > 0$ とする。$x'' + ax + bx^3 = 0$、$x(0) = A > 0$、$x'(0) = 0$ の解は次で与えられる。 $x(t) = A\,\mathrm{cn}(\Omega t, k)$ ここで定数は次で与えられる。 $\Omega^2 = a + bA^2, \quad k^2 = \frac{bA^2}{2\Omega^2}$)
  - Proof ($w = \mathrm{cn}(u, k)$ は、微分公式と関係式から次を満たす。 $\frac{d^2w}{du^2} = (2k^2 - 1)w - 2k^2w^3$ $x = Aw(\Omega t)$ を方程式に代入し、$w$ と $w^3$ の係数を比べると、上の $\Omega^2$ と $k^2$ が得られる。初期条件は $\mathrm{cn}\,0 = 1$、$\mathrm{cn}'0 = 0$ から従う。解がこれに限ることは Lemma 7.4-1 による)
  - Example 7.4-2 (線形の極限：$b \to 0$ では $\Omega \to \sqrt{a}$、$k \to 0$ となり、$x = A\cos\sqrt{a}\,t$ に戻る。$a = 1$、$b = 1$、$A = 1$ では $\Omega = \sqrt2$、$k^2 = 1/4$ で、周期は $4K(1/2)/\sqrt2 \approx 4.768$ である)

- **3. 浅水波**
  - Theorem 7.4-3 (クノイダル波：定数 $b > 0$、$d$、$k \in (0, 1)$ に対し、次の関数は速さ $c = 6d + 4b^2(2k^2 - 1)$ の進行波解である。 $f(\xi) = d + 2b^2k^2\,\mathrm{cn}^2(b\xi, k) \quad (\xi = x - ct)$)
  - Proof (進行波では方程式は $-cf' + 6ff' + f''' = 0$ で、1回積分すると $f'' + 3f^2 - cf$ が定数となる。$w = \mathrm{cn}^2(s, k)$ は $\frac{d^2w}{ds^2} = 2k'^2 + (8k^2 - 4)w - 6k^2w^2$ を満たす)
  - Example 7.4-3 (孤立波：$d = 0$ で $k \to 1$ とすると、Proposition 7.2-1 より $f(\xi) = \frac{2b^2}{\cosh^2b\xi}, \quad c = 4b^2$ となる。これは1つの山だけが形を保って進む孤立波（ソリトン）である。高い波ほど速く進む)
  - Remark (解ける理由：3つの例はどれも、エネルギーの式が $(y')^2 =$ （3次または4次の多項式）の形になります。第1章で見たように、この方程式の解は楕円積分の逆関数です。保存量を1つもつ1自由度の系で、ポテンシャルが4次以下の多項式なら、解は楕円関数で書けます)

---

## Chapter 8: 楕円関数の展望
**テーマ:** モジュラー群・モジュライ空間・整数論への接続・虚数乗法・一般化

### §8.1 モジュラー群$\mathrm{SL}_2(\mathbb{Z} )$の作用
**内容:** 格子の基底変換としての$\mathrm{SL}_2(\mathbb{Z} )$作用、基本領域の構成

- **1. 作用**
  - Definition 8.1-1 (モジュラー群：行列式が $1$ の2次の整数行列の群 $\mathrm{SL}_2(\mathbb{Z})$ は、上半平面 $\mathbb{H}$ に次のように作用する。 $\gamma\tau = \frac{a\tau + b}{c\tau + d}, \quad \gamma = \begin{pmatrix}a & b \\ c & d\end{pmatrix}$ $\pm\gamma$ は同じ変換を定めるので、$\mathrm{PSL}_2(\mathbb{Z}) = \mathrm{SL}_2(\mathbb{Z})/\{\pm I\}$ をモジュラー群（modular group）という)
  - Example 8.1-1 (2つの基本変換：$T\tau = \tau + 1$ は平行移動、$S\tau = -1/\tau$ は単位円に関する反転と虚軸に関する折り返しの合成である。$S$ は $i$ を固定し、位数は $2$ である。$ST$ は位数 $3$ で、$\rho = e^{2\pi i/3}$ を固定する)

- **2. 基本領域**
  - Definition 8.1-2 (基本領域：次の閉領域を、モジュラー群の基本領域（fundamental domain）という。 $\mathcal{F} = \left\{\tau \in \mathbb{H} : |\mathrm{Re}\,\tau| \le \tfrac12,\ |\tau| \ge 1\right\}$)
  - Example 8.1-2 (特別な点：$i$ は下の円弧の中央の点で正方格子に、$\rho$ と $\rho + 1 = e^{\pi i/3}$ は2つの角で六角格子に対応する。$\mathcal{F}$ の点の虚部は $\sqrt3/2$ 以上である)
  - Theorem 8.1-1 (基本領域の定理：次が成り立つ。 (1) すべての $\tau \in \mathbb{H}$ は、ある $\gamma$ により $\mathcal{F}$ の点に移る。 (2) $\mathcal{F}$ の内部の2点は、同値なら一致する。 (3) $\mathrm{PSL}_2(\mathbb{Z})$ は $S$ と $T$ で生成される)
  - Proof ($S, T$ が生成する群を $G$ とする。$|c\tau + d|$ が最小となる $(c, d)$ があるので、$G$ の中で $\mathrm{Im}(\gamma\tau)$ を最大にする $\gamma$ がとれる。$T$ のべきで実部を $[-1/2, 1/2]$ に入れる)
  - Proposition 8.1-1 (固定点：$\mathcal{F}$ の点で、固定する変換が恒等変換以外にあるのは、$i$、$\rho$、$\rho + 1$ の3点だけである。固定部分群の位数は、$i$ で $2$、$\rho$ と $\rho + 1$ で $3$ である)
  - Proof ($\tau$ を固定する $\gamma$ は、格子 $\mathbb{Z} + \tau\mathbb{Z}$ の自己相似 $\alpha = c\tau + d$ に対応する)
  - Example 8.1-3 (基本領域への移動：$\tau = (3 + i)/5$ は $|\tau| < 1$ である。$S$ で $-1/\tau = (-3 + i)/2$ に移り、$T^2$ を施すと $(1 + i)/2$ となる。さらに $S$ で $-1 + i$、$T$ で $i$ に移る。したがってこの格子は正方格子の相似である)
  - Remark (双曲幾何の敷き詰め：$\mathbb{H}$ には双曲計量があり、モジュラー群は等長変換として作用します。$\mathcal{F}$ の像は、合同な双曲三角形による平面の敷き詰めになります。$\mathcal{F}$ の面積は有限で $\pi/3$ です)

### §8.2 $j$関数のモジュラー性
**内容:** $j$が$\mathrm{SL}_2(\mathbb{Z} )$に関して不変な有理型関数であること、モジュラー形式への展望

- **1. 不変性と正則性**
  - Theorem 8.2-1 ($j$ 関数のモジュラー性：$j(\tau)$ は $\mathbb{H}$ 上の正則関数で、すべての $\gamma \in \mathrm{SL}_2(\mathbb{Z})$ に対して次を満たす。 $j(\gamma\tau) = j(\tau)$)
  - Proof ($G_4, G_6$ の級数は $\mathbb{H}$ のコンパクト集合上で一様収束するので、$\tau$ の正則関数である。Proposition 3.5-1 より $\Delta \ne 0$ だから $j$ は正則である)
  - Proposition 8.2-1 (アイゼンシュタイン級数の展開：$\displaystyle \sigma_m(n) = \sum_{d \mid n}d^m$ とすると、次が成り立つ。 $g_2 = \frac{4\pi^4}{3}\Bigl(1 + 240\sum_{n \ge 1}\sigma_3(n)Q^n\Bigr) g_3 = \frac{8\pi^6}{27}\Bigl(1 - 504\sum_{n \ge 1}\sigma_5(n)Q^n\Bigr)$)
  - Proof (4-2 複素解析II の Theorem 7.4-2 のコタンジェントの展開をくり返し微分すると、$k \ge 2$ で $\sum_{m \in \mathbb{Z}}\frac{1}{(\tau + m)^{2k}} = \frac{(2\pi i)^{2k}}{(2k - 1)!}\sum_{d \ge 1}d^{2k-1}Q^d$ を得る。$G_{2k}$ の和を、$m\tau + n$ の $m = 0$ の部分（$2\zeta(2k)$、$\zeta$ はリーマンのゼータ関数）と $m \ne 0$ の部分に分け、後者にこの式を使う。$\zeta(4) = \pi^4/90$、$\zeta(6) = \pi^6/945$ を代入する。この2つの値は、展開 $\displaystyle \pi z\cot\pi z = 1 - 2\sum_{k \ge 1}\zeta(2k)z^{2k}$ と、$x\cot x = 1 - x^2/3 - x^4/45 - 2x^6/945 - \cdots$ の係数を比べて得られる)
  - Corollary 8.2-1 ($j$ の $Q$ 展開：$\mathrm{Im}\,\tau$ が大きいとき、次が成り立つ。 $j(\tau) = \frac1Q + 744 \quad + 196884\,Q + O(Q^2)$)
  - Proof (Proposition 8.2-1 の括弧内を $E_4, E_6$ とすると $\Delta = (64\pi^{12}/27)(E_4^3 - E_6^2)$ である)

- **2. 値の取り方**
  - Theorem 8.2-2 ($j$ の全単射性：$j$ は、$\mathrm{SL}_2(\mathbb{Z})$ の軌道の全体と $\mathbb{C}$ の間の全単射を与える)
  - Proof (単射性は Theorem 3.5-1 と Proposition 5.4-1 による。全射性を示す。$j$ は定数でない正則関数なので、像 $j(\mathbb{H})$ は開集合である。像が閉であることを示す。$j(\tau_n) \to w$ とし、$\tau_n \in \mathcal{F}$ としてよい)
  - Example 8.2-1 (虚軸上の値：$\tau = it$（$t \ge 1$）では $Q$ が実数なので $j$ も実数である。Theorem 8.2-2 より単射だから単調で、$t = 1$ の $1728$ から $\infty$ まで増加する。$t = 2$ では $Q = e^{-4\pi}$ で、展開の3項から $j(2i) \approx 287496$ となる)

- **3. モジュラー関数**
  - Definition 8.2-1 (モジュラー関数：$\mathbb{H}$ 上の有理型関数 $f$ が $\mathrm{SL}_2(\mathbb{Z})$ で不変で、$Q$ の関数として $Q = 0$ で有理型であるとき、$f$ をモジュラー関数という)
  - Example 8.2-2 (基本の例：$j$ はモジュラー関数で、$Q = 0$ に1位の極をもつ。$j$ の有理式もすべてモジュラー関数である)
  - Theorem 8.2-3 (モジュラー関数の決定：すべてのモジュラー関数は、$j$ の有理式である)
  - Proof ($f$ は軌道上で定数なので、Theorem 8.2-2 により $F(w) = f(j^{-1}(w))$ が定まる。$j'(\tau) \ne 0$ の点の近くで $F$ は有理型である。$i, \rho$ の軌道の像 $1728, 0$ では、$F$ は穴あき近傍で有理型で、増大が高々べきの程度だから有理型に延びる)
  - Remark (モジュラー形式へ：$g_2(\tau)$ や $\Delta(\tau)$ は不変ではなく、$f(\gamma\tau) = (c\tau + d)^wf(\tau)$ という重さ $w$ の変換則に従います。このような正則関数がモジュラー形式で、有限次元の空間をなします)

### §8.3 楕円曲線と整数論
**内容:** 有理点の群構造、整数論・解析的数論との接続の概観

- **1. 有理点の群**
  - Definition 8.3-1 (有理点の群：$a, b \in \mathbb{Q}$、$4a^3 + 27b^2 \ne 0$ の楕円曲線 $E : y^2 = x^3 + ax + b$ に対し、座標が有理数の点と $O$ の全体を $E(\mathbb{Q})$ と書く)
  - Example 8.3-1 (有理点の例：$y^2 = x^3 - 25x$ は、$(0, 0), (\pm5, 0)$ と $(-4, 6)$ を有理点にもつ。点の加法は有理数係数の式なので、$E(\mathbb{Q})$ は群になる)
  - Theorem 8.3-1 (モーデルの定理：$E(\mathbb{Q})$ は有限生成アーベル群である)
  - Proof (概略を述べる。第1に、$E(\mathbb{Q})/2E(\mathbb{Q})$ が有限であることを、3次式の分解体の整数論（類数と単数の有限性）を使って示す。第2に、点の座標の分子と分母の大きさを測る高さを定義する。高さは2倍するとほぼ4倍になり、高さが一定以下の点は有限個である)
  - Lemma 8.3-1 (有限生成アーベル群の構造：有限生成アーベル群 $A$ に対し、整数 $r \ge 0$ と有限アーベル群 $T$ があって次が成り立つ。 $A \cong \mathbb{Z}^r \oplus T$ さらに $r$ と $T$ の同型類は $A$ だけで決まる)
  - Proof (概略を述べる。$n$ 個の生成元から全射 $\mathbb{Z}^n \to A$ が定まり、その核は有限個の元で生成される。生成元を並べた整数行列は、行と列の整数基本変形（ユークリッドの互除法）で対角行列にできる。したがって $A$ は $\mathbb{Z}/d_i\mathbb{Z}$ の形の群と $\mathbb{Z}$ の直和になる。$T$ は有限位数の元の全体なので $A$ から定まり、$r$ は $A/T \cong \mathbb{Z}^r$ の階数として定まる)
  - Theorem 8.3-2 (ナゲル＝ルッツの定理：$a, b$ が整数で、$(x, y) \in E(\mathbb{Q})$ の位数が有限なら、$x, y$ は整数である。さらに $y = 0$ であるか、$y^2$ は $4a^3 + 27b^2$ を割り切る)
  - Proof (概略を述べる。素数 $p$ を分母にもつ点の全体は部分群をなし、$p$ 進的な局所座標を調べると、$0$ でない有限位数の元をもたない。よって有限位数の点の座標は整数である。$2P$ の座標も整数であることを2倍公式に当てはめると、$y^2$ に関する整除の条件が得られる)
  - Example 8.3-2 (無限位数の点：$y^2 = x^3 - 25x$ の点 $(-4, 6)$ では、$4(-25)^3 = -62500$ は $36$ で割り切れない。よって位数は無限で、階数は $1$ 以上である。この曲線は、面積が $5$ の有理数辺の直角三角形の存在と対応する)
  - Theorem 8.3-3 (メイザーの定理：$E(\mathbb{Q})$ のねじれ部分群は、$\mathbb{Z}/N\mathbb{Z}$（$N \le 10$ または $N = 12$）か、$\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2N\mathbb{Z}$（$N \le 4$）のいずれかである)
  - Proof (概略を述べる。位数 $N$ の有理点をもつ曲線は、モジュラー曲線と呼ばれる代数曲線の有理点に対応する。メイザーは、モジュラー曲線のヤコビ多様体を詳しく調べ、上に挙げた以外の $N$ ではこの曲線に意味のある有理点がないことを示した)

- **2. 有限体への還元と L 関数**
  - Theorem 8.3-4 (ハッセの定理：$p \nmid 6(4a^3 + 27b^2)$ とし、$N_p$ を $\mathbb{F}_p$ 上の点の個数（$O$ を含む）、$a_p = p + 1 - N_p$ とすると、次が成り立つ。 $|a_p| \le 2\sqrt{p}$)
  - Proof (概略を述べる。座標を $p$ 乗する写像（フロベニウス写像）$\phi$ は曲線の自己準同型で、$\mathbb{F}_p$ 上の点は $1 - \phi$ の核である。自己準同型の次数は2次形式で、非負である)
  - Definition 8.3-2 (楕円曲線の L 関数：ハッセの定理の $a_p$ を使い、$\mathrm{Re}\,s > 3/2$ で次の積を考える。 $L(E, s) = \prod_p\bigl(1 - a_pp^{-s} + p^{1-2s}\bigr)^{-1}$ 曲線の還元が特異になる素数の因子は、別の簡単な形に置き換える)
  - Example 8.3-3 (点の数え上げ：$y^2 = x^3 - x$ を $p = 5$ で考えると、点は $O$、$(0,0), (1,0), (4,0)$ と $x = 2, 3$ の各2点の計 $8$ 点である。$a_5 = -2$ で、$|a_5| \le 2\sqrt5$ を満たす)
  - Theorem 8.3-5 (モジュラー性定理：$\mathbb{Q}$ 上の楕円曲線の $L(E, s)$ は、ある重さ $2$ のモジュラー形式の $L$ 関数に等しい。とくに $L(E, s)$ は全平面に正則に延び、関数等式を満たす)
  - Proof (概略を述べる。ワイルズとテイラーは、等分点のガロア表現がモジュラー形式から来ることを、表現の変形の理論を使って半安定な場合に示した。ブルイユ、コンラッド、ダイアモンド、テイラーがすべての場合に拡張した。関数等式はモジュラー形式の変換則から従う)
  - Remark (BSD 予想：バーチとスウィンナートン＝ダイアーは、$L(E, s)$ の $s = 1$ での零点の位数が階数 $r$ に等しいと予想しました。有理点という大域的な情報が、素数ごとの点の個数から読み取れるという主張です)

### §8.4 虚数乗法
**内容:** 自己準同型環が整数環より大きい楕円曲線、虚二次体の整数論と$j$不変量の値への接続

- **1. 自己準同型環**
  - Definition 8.4-1 (虚数乗法：$\mathbb{C}/\Lambda$ の $O$ を保つ正則な自己準同型の全体は、次の環と同一視できる。 $\mathrm{End}(\Lambda) = \{\alpha \in \mathbb{C} : \alpha\Lambda \subset \Lambda\}$ これが $\mathbb{Z}$ より大きいとき、曲線は虚数乗法（complex multiplication, CM）をもつという)
  - Example 8.4-1 (正方格子：$\Lambda = \mathbb{Z} + i\mathbb{Z}$ では $\mathrm{End}(\Lambda) = \mathbb{Z}[i]$ である。曲線 $y^2 = 4x^3 - 4x$ では、$i$ 倍は $(x, y) \mapsto (-x, iy)$ という写像になる)
  - Theorem 8.4-1 (自己準同型環の分類：$\Lambda = \mathbb{Z} + \tau\mathbb{Z}$ が虚数乗法をもつことと、$\tau$ が虚2次の無理数であることは同値である。このとき $\mathrm{End}(\Lambda)$ は虚2次体 $\mathbb{Q}(\tau)$ の整環（階数 $2$ の部分環）である)
  - Proof ($\alpha \in \mathrm{End}(\Lambda) \setminus \mathbb{Z}$ をとる。$\alpha = c\tau + d$、$\alpha\tau = a\tau + b$（整数）と書ける。$c = 0$ なら $\alpha$ は整数となるので $c \ne 0$ である)
  - Example 8.4-2 ($\sqrt{-2}$ 倍：$\tau = \sqrt{-2}$ では $\mathrm{End} = \mathbb{Z}[\sqrt{-2}]$ である。$\alpha = \sqrt{-2}$ 倍の核は $\Lambda/\alpha\Lambda$ に対応し、位数は $|\alpha|^2 = 2$ である)
  - Lemma 8.4-1 (整環をもつ格子の有限性：虚2次体の整環 $R$ に対し、$\mathrm{End}(\Lambda) = R$ となる格子 $\Lambda$ の相似類は有限個である)
  - Proof (格子を $\mathbb{Z} + \tau\mathbb{Z}$ とする。Theorem 8.1-1 より、$\tau$ は基本領域にあるとしてよい。$\tau$ は $A\tau^2 + B\tau + C = 0$（$A > 0$、$A, B, C$ は最大公約数が $1$ の整数）を満たす。整数 $c, d$ について $c\tau + d$ が $\mathrm{End}$ に属する条件は、$(c\tau + d)\tau$ が格子に属することである。これは $A$ が $cB$ と $cC$ を割ること、すなわち $A$ が $c$ を割ることと同値である。よって次が成り立つ。 $\mathrm{End}(\Lambda) = \mathbb{Z} + \mathbb{Z}\,A\tau$ $A\tau$ は $x^2 + Bx + AC = 0$ の根なので、判別式 $D = B^2 - 4AC < 0$ は環 $\mathrm{End}(\Lambda)$ で決まる。$\tau$ が基本領域にあることは $|B| \le A \le C$ を意味するので、次を得る。 $|D| = 4AC - B^2 \ge 3A^2$ よって $(A, B, C)$ は有限通りである)

- **2. $j$ の値**
  - Theorem 8.4-2 (特異値の代数性：$\mathbb{C}/\Lambda$ が虚数乗法をもつならば、$j(\Lambda)$ は代数的数である)
  - Proof ($R = \mathrm{End}(\Lambda)$ とする。$\sigma \in \mathrm{Aut}(\mathbb{C}/\mathbb{Q})$ を曲線の係数に施すと、$j$ は $\sigma(j)$ になる。自己準同型は有理式で書けるので、$\sigma$ で移した曲線の自己準同型環も $R$ に同型である。Lemma 8.4-1 より、そのような曲線の $j$ は有限個である。よって $\sigma(j)$ のとりうる値は有限個で、Lemma 5.5-1 より $j$ は代数的数である)
  - Theorem 8.4-3 (虚数乗法の基本定理：$F$ を虚2次体、$\mathcal{O}_F$ をその整数環とし、$\mathrm{End}(\Lambda) = \mathcal{O}_F$ とする。このとき $j(\Lambda)$ は代数的整数で、次数は $F$ の類数に等しく、$F(j(\Lambda))$ は $F$ のヒルベルト類体（最大不分岐アーベル拡大）である)
  - Proof (概略を述べる。整数性は、素数 $p$ 次の同種写像に対応するモジュラー多項式が整数係数で、最高次係数が $\pm1$ であることから従う)
  - Proposition 8.4-1 (類数1の特異値：次が成り立つ。 $j(i) = 1728, j(e^{2\pi i/3}) = 0 j(\sqrt{-2}) = 20^3, j\left(\tfrac{1 + \sqrt{-7}}{2}\right) = -15^3$ また $\tau = (1 + \sqrt{-163})/2$ では次が成り立つ。 $j(\tau) = -640320^3$)
  - Proof (最初の2つは Example 3.5-2 で示した。残りの $\tau$ では $\mathrm{End}$ が虚2次体の整数環で、判別式は順に $-8, -7, -163$ である。Lemma 8.4-1 の証明の条件を満たす $(A, B, C)$ を数えると、境界上の点の同一視を除いてそれぞれ1組だけなので、類数は $1$ である。Theorem 8.4-3 より $j(\tau)$ は有理整数となる。したがって、Corollary 8.2-1 の展開を誤差が $1/2$ より小さくなる精度まで計算し、最も近い整数をとれば値が定まる。その計算の結果が上の値である)
  - Corollary 8.4-1 (ほとんど整数：$e^{\pi\sqrt{163}}$ と整数 $640320^3 + 744$ の差は、$10^{-11}$ より小さい)
  - Proof ($\tau = (1 + \sqrt{-163})/2$ では $Q = -e^{-\pi\sqrt{163}}$ である。Proposition 8.4-1 と Corollary 8.2-1 より $-640320^3 = -e^{\pi\sqrt{163}} + 744 + 196884\,Q + \cdots$ となる)
  - Remark (クロネッカーの青春の夢：有理数体のアーベル拡大は、指数関数の値 $e^{2\pi i/n}$ で生成できます。クロネッカーは、虚2次体では $j$ の値と楕円関数の等分値が同じ役割を果たすことを夢見ました。虚数乗法論はこれを実現した理論です)

### §8.5 アーベル多様体への展望
**内容:** 高種数曲線のヤコビ多様体・アーベル関数への一般化の概観

- **1. 高次元の複素トーラス**
  - Definition 8.5-1 (複素トーラスとアーベル多様体：$\mathbb{C}^g$ の階数 $2g$ の離散部分群 $\Lambda$ による商 $\mathbb{C}^g/\Lambda$ を $g$ 次元の複素トーラスという。射影空間に正則に埋め込める複素トーラスをアーベル多様体（abelian variety）といい、その上の有理型関数をアーベル関数という)
  - Example 8.5-1 (楕円曲線の積：$g = 1$ の複素トーラスは、Theorem 5.2-1 により射影平面の3次曲線として埋め込めるので、すべてアーベル多様体である。2つの楕円曲線の直積も、2次元のアーベル多様体である)
  - Definition 8.5-2 (ジーゲル上半空間とリーマンテータ関数：対称で虚部が正定値の $g$ 次複素行列 $\Omega$ の全体をジーゲル上半空間という。$z \in \mathbb{C}^g$ に対し、次の関数をリーマンのテータ関数という。 $\theta(z, \Omega) = \sum_{n \in \mathbb{Z}^g} \exp\bigl(\pi i\,{}^tn\Omega n + 2\pi i\,{}^tnz\bigr)$)
  - Example 8.5-2 (1次元と対角行列：$g = 1$ では $\Omega = \tau$ で、$\theta$ は $\theta_3(z, \tau)$ である。$\Omega$ が対角行列なら、$\theta$ は $\theta_3(z_j, \Omega_{jj})$ の積になる)
  - Proposition 8.5-1 (収束と準周期性：級数は広義一様収束して整関数を定め、$m \in \mathbb{Z}^g$ に対して次を満たす。 $\theta(z + m, \Omega) = \theta(z, \Omega) \theta(z + \Omega m, \Omega) = e^{-\pi i\,{}^tm\Omega m - 2\pi i\,{}^tmz}\,\theta(z, \Omega)$)
  - Proof (虚部の正定値性より ${}^tn\,\mathrm{Im}\,\Omega\,n \ge c|n|^2$（$c > 0$）なので、一般項は $e^{-\pi c|n|^2 + 2\pi|n|M}$ 以下で、広義一様収束する。第1式は項ごとに明らかである)
  - Theorem 8.5-1 (リーマンの条件：$\Omega$ がジーゲル上半空間に属するとき、$\mathbb{C}^g/(\mathbb{Z}^g + \Omega\mathbb{Z}^g)$ はアーベル多様体である)
  - Proof (概略を述べる。Proposition 8.5-1 と同じ型の準周期性をもち、因子を3乗にしたテータ関数の空間は、次元 $3^g$ である。その基底 $f_1, \ldots, f_N$ は同じ因子で変化するので、$z \mapsto [f_1(z) : \cdots : f_N(z)]$ はトーラス上で定まる)

- **2. 曲線のヤコビ多様体**
  - Theorem 8.5-2 (ヤコビ多様体はアーベル多様体：種数 $g \ge 1$ のコンパクトリーマン面のヤコビ多様体は、アーベル多様体である)
  - Proof (概略を述べる。標準的な閉曲線の基底 $a_j, b_j$ をとり、正則1形式の基底を $\displaystyle \int_{a_k}\omega_j = \delta_{jk}$ と規格化する)
  - Example 8.5-3 (超楕円積分：$y^2 = x^5 - 1$ は種数 $2$ で、正則形式は $dx/y, x\,dx/y$ である。1つの積分の逆関数は一価にならないが、2点の積分の和を2つ並べた写像は反転でき（4-2 複素解析II の Theorem 9.6-3）、2変数のアーベル関数が得られる)
  - Remark (楕円関数論の先へ：本トピックで学んだ、周期、テータ関数、加法定理、モジュラー群は、すべて高次元に拡張されます。モジュラー群は $\mathrm{Sp}_{2g}(\mathbb{Z})$ に、$j$ 不変量はアーベル多様体のモジュライ空間の座標になります)
