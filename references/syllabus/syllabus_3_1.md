# 3-1: ベクトル解析

**前提科目:** 2-1（線形代数学II）、2-2（微分積分学II）、2-3（実解析）

---

## Chapter 1: ベクトル場の基礎
**テーマ:** スカラー場・ベクトル場と微分演算子

### §1.1 スカラー場と勾配（grad）
**内容:** 方向微分と勾配ベクトルの幾何学的意味、ポテンシャル

- **1. 内積・外積とスカラー場**
  - Definition 1.1-1 (内積（ドット積、inner product）$\mathbf{A} \cdot \mathbf{B}$ と外積（クロス積、ベクトル積、cross product）$\mathbf{A} \times \mathbf{B}$：成分による定義)
  - Example 1.1-1 ($\mathbf{A} = (1, 2, 3)$、$\mathbf{B} = (4, -5, 6)$ の内積 $12$ と外積 $(27, 6, -13)$ の計算；外積が $\mathbf{A}$ と $\mathbf{B}$ の両方に直交することの確認)
  - Definition 1.1-2 (スカラー場（scalar field）：開集合上の実数値関数；等値面（等位面、level surface）と等高線（level curve）)
  - Example 1.1-2 ($h(x, y) = x^2 + y^2$ の等高線が原点中心の円、$f(x, y, z) = x^2 + y^2 + z^2$ の等値面が原点中心の球面になることの確認)
  - Remark (外積は3次元に特有の演算であり、右手系の向きに依存する)

- **2. 方向微分**
  - Definition 1.1-3 (方向微分（directional derivative）$D_{\mathbf{u}} f(\mathbf{p})$：単位ベクトル $\mathbf{u}$ の方向に沿った変化率)
  - Example 1.1-3 ($f(x, y) = xy$ の点 $(1, 2)$ における方向 $\mathbf{u} = (3/5, 4/5)$ の方向微分を定義から計算すると $2$ になる)
  - Remark (偏微分は座標軸方向の方向微分であり、方向微分の特別な場合である)

- **3. 勾配ベクトル**
  - Definition 1.1-4 (勾配（gradient）$\nabla f$、$\mathrm{grad}\, f$：偏導関数を並べたベクトル；ナブラ $\nabla$（ハミルトン演算子）)
  - Example 1.1-4 ($f(x, y) = x^2 + 4y^2$ の勾配 $(2x, 8y)$ と点 $(1, 1)$ での値 $(2, 8)$ の計算)
  - Theorem 1.1-1 (方向微分と勾配の関係：$D_{\mathbf{u}} f = \nabla f \cdot \mathbf{u}$；方向微分の最大値は $|\nabla f|$ で、$\nabla f$ の向きで達成される)
  - Proof (直線 $\mathbf{p} + h\mathbf{u}$ に沿った合成関数に連鎖律を適用する；最大値はコーシー＝シュワルツの不等式から従う)
  - Example 1.1-5 (Example 1.1-3 の方向微分を勾配との内積 $(2, 1) \cdot (3/5, 4/5) = 2$ で再計算し、最大増加率 $\sqrt{5}$ を求める)
  - Theorem 1.1-2 (等値面と勾配の直交性：等値面上の曲線の接ベクトルと $\nabla f$ は直交する)
  - Proof (曲線に沿って $f$ が一定であることを微分し、連鎖律を用いる)
  - Example 1.1-6 (楕円 $x^2 + 4y^2 = 5$ の点 $(1, 1)$ での接ベクトル $(4, -1)$ と勾配 $(2, 8)$ の内積が $0$ になることの確認)
  - Remark (物理のポテンシャル：力が $\mathbf{F} = -\nabla U$ と書けるとき $U$ を位置エネルギーという；符号の慣例)

### §1.2 ベクトル場と発散（div）
**内容:** 湧き出し・吸い込みのモデルと流束密度の概念

- **1. ベクトル場の定義**
  - Definition 1.2-1 (ベクトル場（vector field）：開集合の各点にベクトルを対応させる写像；$C^k$ 級ベクトル場)
  - Example 1.2-1 (放射状の場 $(x, y, z)$、回転する流れ $(-y, x, 0)$、重力場 $-GMm\,\mathbf{r}/r^3$ の具体的な点での値の計算)
  - Remark (流線（積分曲線）：ベクトル場に接する曲線として流れを可視化する)

- **2. 発散の定義と計算**
  - Definition 1.2-2 (発散（divergence）$\nabla \cdot \mathbf{F}$、$\mathrm{div}\,\mathbf{F}$：各成分の偏導関数の和)
  - Example 1.2-2 ($(x, y, z)$ の発散 $3$、$(-y, x, 0)$ の発散 $0$、$(x^2 y, yz, xz)$ の発散 $2xy + z + x$ の計算)
  - Example 1.2-3 (逆二乗則の場 $\mathbf{r}/r^3$ の発散が原点以外で $0$ になることの直接計算)

- **3. 流束密度としての発散**
  - Proposition 1.2-1 (小立方体からの流出量：点 $\mathbf{p}$ を中心とする一辺 $h$ の立方体の6面を通る流出量を $h^3$ で割ると、$h \to 0$ で $\mathrm{div}\,\mathbf{F}(\mathbf{p})$ に収束する)
  - Proof (向かい合う2面の差を微分積分学の基本定理で体積積分に書き直し、被積分関数の連続性を用いる)
  - Example 1.2-4 ($\mathbf{F} = (x^2, 0, 0)$、$\mathbf{p} = (1, 0, 0)$ で流出量 $2h^3$ を直接計算し、発散 $2$ と一致することの確認)
  - Remark (発散が正の点は湧き出し、負の点は吸い込み；非圧縮流体では速度場の発散が $0$)

### §1.3 回転（rot/curl）
**内容:** ある点での渦の強さと向きを示す循環密度の概念

- **1. 回転の定義**
  - Definition 1.3-1 (回転（rotation、curl）$\nabla \times \mathbf{F}$、$\mathrm{rot}\,\mathbf{F}$、$\mathrm{curl}\,\mathbf{F}$：形式的な行列式による成分表示)
  - Example 1.3-1 ($(yz, xz, xy)$ の回転が $\mathbf{0}$、$(-y, x, 0)$ の回転が $(0, 0, 2)$ になることの計算)
  - Remark (平面のベクトル場 $(P, Q, 0)$ の回転は $z$ 成分 $\partial Q/\partial x - \partial P/\partial y$ だけをもつ)

- **2. 剛体回転と線形なベクトル場**
  - Example 1.3-2 (角速度ベクトル $\boldsymbol{\omega}$ の剛体回転の速度場 $\boldsymbol{\omega} \times \mathbf{r}$ の回転が $2\boldsymbol{\omega}$ になることの計算)
  - Proposition 1.3-1 (線形なベクトル場 $\mathbf{F}(\mathbf{x}) = A\mathbf{x}$ の回転は $A$ の反対称部分で決まり、$\mathrm{rot}\,\mathbf{F} = \mathbf{0}$ は $A$ が対称行列であることと同値)
  - Proof (成分を書き出して回転の各成分を行列の成分で表す)
  - Example 1.3-3 ($\mathbf{F} = (2x + y, x + 3z, 3y)$ の係数行列が対称で回転が $\mathbf{0}$ になり、$\nabla(x^2 + xy + 3yz) = \mathbf{F}$ となることの確認)

- **3. 循環密度としての回転**
  - Proposition 1.3-2 (小正方形のまわりの循環：$\mathbf{e}_3$ に垂直な一辺 $h$ の正方形の周に沿った反時計回りの循環を $h^2$ で割ると、$h \to 0$ で $(\mathrm{rot}\,\mathbf{F})_3(\mathbf{p})$ に収束する)
  - Proof (向かい合う2辺の差を微分積分学の基本定理で二重積分に書き直し、連続性を用いる)
  - Example 1.3-4 ($(-y, x, 0)$ の原点中心の正方形のまわりの循環 $2h^2$ を4辺に分けて計算し、回転の $z$ 成分 $2$ と一致することの確認)
  - Remark (回転は流線の曲がり方とは別の量：まっすぐな流線のずり流れ $(y, 0, 0)$ は回転 $(0, 0, -1)$ をもち、円を描く流れ $(-y, x, 0)/(x^2 + y^2)$ は原点以外で回転 $\mathbf{0}$)

### §1.4 ベクトル演算の公式
**内容:** 三重積の代数公式、発散・回転・勾配を組み合わせた微分の公式とラプラシアン

- **1. 三重積の代数公式**
  - Proposition 1.4-1 (スカラー三重積：$\mathbf{A} \cdot (\mathbf{B} \times \mathbf{C})$ は $\mathbf{A}, \mathbf{B}, \mathbf{C}$ を行とする行列式に等しく、巡回置換で不変)
  - Proof (行列式の第1行に関する余因子展開と、行の巡回置換が偶置換であることを用いる)
  - Example 1.4-1 ($(1, 0, 0)$、$(1, 2, 0)$、$(1, 1, 3)$ のスカラー三重積 $6$ を2通りに計算し、平行六面体の体積と一致することの確認)
  - Proposition 1.4-2 (ベクトル三重積（BAC-CAB 則）：$\mathbf{A} \times (\mathbf{B} \times \mathbf{C}) = \mathbf{B}(\mathbf{A} \cdot \mathbf{C}) - \mathbf{C}(\mathbf{A} \cdot \mathbf{B})$)
  - Proof (両辺が各変数について線形なので、基本ベクトルの組み合わせで確かめれば十分である；第1成分の直接計算でもよい)
  - Example 1.4-2 ($\mathbf{A} = (1, 2, 3)$、$\mathbf{B} = \mathbf{e}_2$、$\mathbf{C} = \mathbf{e}_3$ で両辺がともに $(0, 3, -2)$ となることの確認)
  - Remark (外積は結合法則をみたさない：$\mathbf{e}_1 \times (\mathbf{e}_1 \times \mathbf{e}_2) = -\mathbf{e}_2$ だが $(\mathbf{e}_1 \times \mathbf{e}_1) \times \mathbf{e}_2 = \mathbf{0}$)

- **2. 2階微分の恒等式**
  - Theorem 1.4-1 ($C^2$ 級のスカラー場とベクトル場について $\mathrm{rot}(\nabla f) = \mathbf{0}$、$\mathrm{div}(\mathrm{rot}\,\mathbf{F}) = 0$)
  - Proof (成分を書き出し、2階偏導関数の順序交換（2-3 実解析）で項が打ち消し合うことを示す)
  - Example 1.4-3 ($f = x^2 y z^3$ で $\mathrm{rot}(\nabla f) = \mathbf{0}$、$\mathbf{F} = (xy, yz, zx)$ で $\mathrm{rot}\,\mathbf{F} = (-y, -z, -x)$ の発散が $0$ となることの確認)
  - Remark (逆向きの主張「回転が $\mathbf{0}$ なら勾配場」「発散が $0$ なら回転場」は領域の形に依存する；§3.4、§7.4 で扱う)

- **3. 積の微分公式**
  - Proposition 1.4-3 (積の公式：$\nabla(fg) = f\nabla g + g\nabla f$、$\mathrm{div}(f\mathbf{F}) = f\,\mathrm{div}\,\mathbf{F} + \nabla f \cdot \mathbf{F}$、$\mathrm{rot}(f\mathbf{F}) = f\,\mathrm{rot}\,\mathbf{F} + \nabla f \times \mathbf{F}$)
  - Proof (各成分に1変数の積の微分法則を適用する)
  - Example 1.4-4 ($\nabla r^n = n r^{n-2}\mathbf{r}$ を用いて $\mathrm{div}(r^n \mathbf{r}) = (n + 3) r^n$ を導き、$n = -3$ で Example 1.2-3 を再現する)
  - Proposition 1.4-4 (外積の微分公式：$\mathrm{div}(\mathbf{F} \times \mathbf{G}) = \mathbf{G} \cdot \mathrm{rot}\,\mathbf{F} - \mathbf{F} \cdot \mathrm{rot}\,\mathbf{G}$、$\mathrm{rot}(\mathbf{F} \times \mathbf{G}) = \mathbf{F}\,\mathrm{div}\,\mathbf{G} - \mathbf{G}\,\mathrm{div}\,\mathbf{F} + (\mathbf{G} \cdot \nabla)\mathbf{F} - (\mathbf{F} \cdot \nabla)\mathbf{G}$)
  - Proof (発散は成分を展開して整理する；回転は第1成分を計算し、補助項を加えて引くことで整理する)
  - Example 1.4-5 ($\mathbf{F} = (0, 0, x)$、$\mathbf{G} = (y, 0, 0)$ で $\mathrm{div}(\mathbf{F} \times \mathbf{G}) = x$ を両辺から計算して確認する)

- **4. ラプラシアン**
  - Definition 1.4-1 (ラプラシアン（ラプラス作用素、Laplacian）$\Delta f$、$\nabla^2 f$：$\mathrm{div}(\nabla f)$；ベクトル場への成分ごとの作用（ベクトルラプラシアン）；調和関数)
  - Example 1.4-6 ($\Delta(x^2 - y^2) = 0$、$\Delta r = 2/r$、$\Delta(1/r) = 0$（$r \neq 0$）の計算)
  - Proposition 1.4-5 (回転の回転：$\mathrm{rot}(\mathrm{rot}\,\mathbf{F}) = \nabla(\mathrm{div}\,\mathbf{F}) - \Delta \mathbf{F}$)
  - Proof (第1成分を書き出し、$\partial^2 F_1/\partial x^2$ を加えて引く)
  - Example 1.4-7 ($\mathbf{F} = (0, 0, x^2 + y^2)$ で両辺がともに $(0, 0, -4)$ となることの確認)
  - Remark (ラプラス方程式・ポアソン方程式・熱方程式・波動方程式の主役であり、微分方程式II（3-5）につながる)

---

## Chapter 2: 曲線座標系
**テーマ:** 一般座標系における微分演算

### §2.1 曲線座標系と基底ベクトル
**内容:** 局所直交座標系とラメ係数（スケール因子）の概念

- **1. 曲線座標系の定義**
  - Definition 2.1-1 (曲線座標系（curvilinear coordinates）：ヤコビ行列式が $0$ にならない $C^1$ 級の全単射 $\mathbf{r}(u_1, u_2, u_3)$；座標曲線と座標曲面)
  - Example 2.1-1 (平面極座標 $x = r\cos\theta$、$y = r\sin\theta$ のヤコビ行列式 $r$ の計算と、座標曲線が同心円と半直線になることの確認)
  - Remark (原点のようにヤコビ行列式が $0$ になる点は座標系の特異点であり、そこでは公式が使えない)

- **2. 自然基底・ラメ係数・直交曲線座標系**
  - Definition 2.1-2 (自然基底ベクトル $\partial\mathbf{r}/\partial u_i$、ラメ係数（スケール因子、計量係数、Lamé coefficient）$h_i = |\partial\mathbf{r}/\partial u_i|$、単位基底ベクトル $\hat{\mathbf{e}}_i$)
  - Example 2.1-2 (平面極座標の自然基底 $(\cos\theta, \sin\theta)$、$(-r\sin\theta, r\cos\theta)$ とラメ係数 $h_r = 1$、$h_\theta = r$ の計算)
  - Definition 2.1-3 (直交曲線座標系：自然基底が各点で互いに直交する座標系；右手系の仮定)
  - Example 2.1-3 (平面極座標が直交系であることと、斜交座標 $x = u + v$、$y = v$ が直交系でないことの比較)

- **3. 線素と体積要素**
  - Proposition 2.1-1 (直交曲線座標系の線素 $ds^2 = \sum_i h_i^2\,du_i^2$ と体積要素 $dV = h_1 h_2 h_3\,du_1\,du_2\,du_3$)
  - Proof (連鎖律で $d\mathbf{r}$ を自然基底で展開し、直交性を用いる；ヤコビ行列式の絶対値は自然基底の張る直方体の体積)
  - Example 2.1-4 (平面極座標で $ds^2 = dr^2 + r^2\,d\theta^2$、半径 $R$ の円周の長さ $2\pi R$、面積要素 $r\,dr\,d\theta$ の確認)
  - Remark (非直交座標では計量テンソル $g_{ij}$ が必要になり、微分幾何I（3-14）で一般化される)

### §2.2 円柱座標系
**内容:** 円柱座標系における勾配・発散・回転・ラプラシアンの公式導出

- **1. 円柱座標の設定**
  - Definition 2.2-1 (円柱座標（cylindrical coordinates）$(r, \theta, z)$：$x = r\cos\theta$、$y = r\sin\theta$、$z = z$)
  - Example 2.2-1 (点 $(1, 1, 2)$ の円柱座標 $(\sqrt{2}, \pi/4, 2)$ の計算)
  - Proposition 2.2-1 (円柱座標のラメ係数 $1, r, 1$、単位基底 $\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\theta, \hat{\mathbf{e}}_z$ が右手系の正規直交基底であること、$\partial\hat{\mathbf{e}}_r/\partial\theta = \hat{\mathbf{e}}_\theta$、$\partial\hat{\mathbf{e}}_\theta/\partial\theta = -\hat{\mathbf{e}}_r$)
  - Proof (自然基底を微分で求め、内積と外積を直接計算する)
  - Example 2.2-2 (体積要素 $r\,dr\,d\theta\,dz$ を用いた円柱の体積 $\pi R^2 H$ の計算)

- **2. 勾配と発散**
  - Proposition 2.2-2 (円柱座標の勾配の公式)
  - Proof (連鎖律で $\partial f/\partial r = \nabla f \cdot \hat{\mathbf{e}}_r$ などを示し、正規直交基底で展開する)
  - Example 2.2-3 ($f = r$ の勾配が $\hat{\mathbf{e}}_r$ になることを、直交座標の計算 $(x/r, y/r, 0)$ と比較して確認する)
  - Proposition 2.2-3 (円柱座標の発散の公式)
  - Proof (積の公式（Proposition 1.4-3）を用い、$\mathrm{div}\,\hat{\mathbf{e}}_r = 1/r$、$\mathrm{div}\,\hat{\mathbf{e}}_\theta = 0$ を直交座標で計算する)
  - Example 2.2-4 ($r\hat{\mathbf{e}}_r$ の発散 $2$ と $\hat{\mathbf{e}}_r/r$ の発散 $0$ の計算と、直交座標での結果との比較)

- **3. 回転とラプラシアン**
  - Proposition 2.2-4 (円柱座標の回転の公式)
  - Proof (積の公式を用い、$\mathrm{rot}\,\hat{\mathbf{e}}_r = \mathbf{0}$、$\mathrm{rot}\,\hat{\mathbf{e}}_\theta = \hat{\mathbf{e}}_z/r$ と基底の外積の関係を使う)
  - Example 2.2-5 ($r\hat{\mathbf{e}}_\theta = (-y, x, 0)$ の回転 $2\hat{\mathbf{e}}_z$ の計算と Example 1.3-1 との一致)
  - Proposition 2.2-5 (円柱座標のラプラシアンの公式)
  - Proof (勾配の公式を発散の公式に代入する)
  - Example 2.2-6 ($r^2\cos 2\theta = x^2 - y^2$ と $\log r$ のラプラシアンが $0$ になることの計算)
  - Remark (単位基底ベクトルは位置によって変わるので、成分ごとに偏微分するだけでは正しい公式にならない)

### §2.3 極座標系（球座標）
**内容:** 球座標系における勾配・発散・回転・ラプラシアンの公式導出

- **1. 球座標の設定**
  - Definition 2.3-1 (球座標（空間極座標、spherical coordinates）$(r, \phi, \theta)$：$x = r\sin\phi\cos\theta$、$y = r\sin\phi\sin\theta$、$z = r\cos\phi$；$\phi$ は天頂角、$\theta$ は方位角)
  - Example 2.3-1 (点 $(1, 1, \sqrt{2})$ の球座標 $(2, \pi/4, \pi/4)$ の計算)
  - Proposition 2.3-1 (球座標のラメ係数 $1, r, r\sin\phi$ と、$(\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\phi, \hat{\mathbf{e}}_\theta)$ が右手系の正規直交基底であること)
  - Proof (自然基底を微分で求め、内積と外積を直接計算する)
  - Example 2.3-2 (体積要素 $r^2\sin\phi\,dr\,d\phi\,d\theta$ を用いた球の体積 $4\pi R^3/3$ の計算)

- **2. 勾配と発散**
  - Proposition 2.3-2 (球座標の勾配の公式)
  - Proof (円柱座標と同様に連鎖律で各方向の成分を求める)
  - Example 2.3-3 ($\nabla(1/r) = -\hat{\mathbf{e}}_r/r^2$ の計算と、直交座標での結果 $-\mathbf{r}/r^3$ との一致)
  - Proposition 2.3-3 (球座標の発散の公式)
  - Proof (積の公式と $\mathrm{div}\,\hat{\mathbf{e}}_r = 2/r$、$\mathrm{div}\,\hat{\mathbf{e}}_\theta = 0$、$\mathrm{div}\,\hat{\mathbf{e}}_\phi = \cot\phi/r$ を用いる；最後のものは外積の発散公式（Proposition 1.4-4）で求める)
  - Example 2.3-4 ($\mathbf{r} = r\hat{\mathbf{e}}_r$ の発散 $3$ と $\hat{\mathbf{e}}_r/r^2$ の発散 $0$ の計算)

- **3. 回転とラプラシアン**
  - Proposition 2.3-4 (球座標の回転の公式)
  - Proof (単位基底を $\hat{\mathbf{e}}_r = \nabla r$、$\hat{\mathbf{e}}_\phi = r\nabla\phi$、$\hat{\mathbf{e}}_\theta = r\sin\phi\,\nabla\theta$ と書き、Theorem 1.4-1 と積の公式で基底の回転を求める)
  - Example 2.3-5 ($r\sin\phi\,\hat{\mathbf{e}}_\theta = (-y, x, 0)$ の回転が $2\hat{\mathbf{e}}_z$ になることの確認)
  - Proposition 2.3-5 (球座標のラプラシアンの公式)
  - Proof (勾配の公式を発散の公式に代入する)
  - Example 2.3-6 (球対称な関数 $f(r)$ のラプラシアン $f'' + 2f'/r$ と、$\Delta f = 0$ の球対称な解が $A/r + B$ に限ることの導出)
  - Remark (天頂角と方位角の記号は分野によって逆になる：物理学では天頂角を $\theta$、方位角を $\phi$ と書くことが多い)

### §2.4 一般直交曲線座標系での公式
**内容:** ラメ係数を用いた曲線座標系での一般公式

- **1. 勾配と座標関数の勾配**
  - Proposition 2.4-1 (直交曲線座標系の勾配 $\nabla f = \sum_i (1/h_i)(\partial f/\partial u_i)\hat{\mathbf{e}}_i$；特に $\nabla u_i = \hat{\mathbf{e}}_i/h_i$)
  - Proof (連鎖律で $\partial f/\partial u_i = h_i\,\nabla f \cdot \hat{\mathbf{e}}_i$ を示す)
  - Example 2.4-1 (放物柱座標 $x = (u^2 - v^2)/2$、$y = uv$、$z = z$ が直交系であり、ラメ係数が $\sqrt{u^2 + v^2}, \sqrt{u^2 + v^2}, 1$ であることの計算)

- **2. 発散・回転・ラプラシアンの一般公式**
  - Lemma 2.4-1 (単位基底の表示 $\hat{\mathbf{e}}_1 = h_2 h_3\,\nabla u_2 \times \nabla u_3$（巡回的に同様）と、$\mathrm{div}(\nabla u_2 \times \nabla u_3) = 0$、$\mathrm{rot}\,\nabla u_i = \mathbf{0}$)
  - Proof (Proposition 2.4-1 と右手系の外積関係、Proposition 1.4-4 と Theorem 1.4-1 を用いる)
  - Theorem 2.4-1 (直交曲線座標系における発散・回転・ラプラシアンの一般公式)
  - Proof (ベクトル場を $F_1 h_2 h_3 (\nabla u_2 \times \nabla u_3)$ や $F_i h_i \nabla u_i$ の和として書き、積の公式と Lemma 2.4-1 を適用する)
  - Example 2.4-2 (球座標のラメ係数を代入して Proposition 2.3-3 の発散の公式を再現する)
  - Example 2.4-3 (放物柱座標のラプラシアン $(f_{uu} + f_{vv})/(u^2 + v^2) + f_{zz}$ の導出と、$f = y = uv$ で $\Delta f = 0$ となることの確認)
  - Remark (新しい直交座標系ではラメ係数を計算すれば各演算子の公式が得られる；非直交の場合は計量テンソルを用いる)

---

## Chapter 3: 線積分
**テーマ:** スカラー場・ベクトル場の線積分

### §3.1 曲線のパラメータ表示
**内容:** 弧長パラメータと曲線上の接ベクトル

- **1. パラメータ曲線と接ベクトル**
  - Definition 3.1-1 (パラメータ曲線、正則曲線（滑らかな曲線）、区分的に滑らかな曲線、閉曲線、単純曲線；2-2 微分積分学II の復習)
  - Example 3.1-1 (円と螺旋（つるまき線）が正則であること、$(t^2, t^3)$ が $t = 0$ で正則でなく尖点をもつことの確認)
  - Definition 3.1-2 (接ベクトル $\mathbf{r}'(t)$ と単位接ベクトル $\mathbf{T} = \mathbf{r}'/|\mathbf{r}'|$)
  - Example 3.1-2 (螺旋 $(a\cos t, a\sin t, bt)$ の単位接ベクトルの計算と、$z$ 軸となす角が一定であることの確認)

- **2. 弧長**
  - Definition 3.1-3 (曲線の弧長 $L = \int_a^b |\mathbf{r}'(t)|\,dt$ と弧長関数 $s(t)$)
  - Example 3.1-3 (サイクロイド $(t - \sin t, 1 - \cos t)$（$0 \le t \le 2\pi$）の弧長 $8$ の計算)
  - Proposition 3.1-1 (弧長のパラメータ不変性：$C^1$ 級で導関数が $0$ にならない変数変換で弧長は変わらない)
  - Proof (置換積分を用いる；向きを逆にする変換では積分の上下が入れ替わり、絶対値で符号が相殺する)
  - Example 3.1-4 (半径 $R$ の円を $t \in [0, 2\pi]$ と $t = 2\tau$（$\tau \in [0, \pi]$）の2通りで表し、弧長がともに $2\pi R$ となることの確認)

- **3. 弧長パラメータ**
  - Proposition 3.1-2 (正則曲線は弧長で再パラメータ化でき、そのとき $|d\mathbf{r}/ds| = 1$)
  - Proof (弧長関数が狭義単調増加な $C^1$ 級関数で導関数が正であることから、逆関数定理を適用する)
  - Example 3.1-5 (螺旋の弧長パラメータ表示 $s = \sqrt{a^2 + b^2}\,t$ と、速さが $1$ になることの確認)
  - Remark (弧長パラメータを使うと曲率や捩率が定義でき、2-2 微分積分学II のフルネ＝セレの公式や微分幾何I（3-14）につながる)

### §3.2 スカラー場の線積分
**内容:** 曲線の質量や重心などのスカラー量の計算

- **1. 定義とパラメータ不変性**
  - Definition 3.2-1 (スカラー場の線積分 $\int_C f\,ds = \int_a^b f(\mathbf{r}(t))|\mathbf{r}'(t)|\,dt$；線素（弧長要素）$ds$)
  - Example 3.2-1 (螺旋 $(\cos t, \sin t, t)$（$0 \le t \le 2\pi$）上の $f = z$ の線積分 $2\sqrt{2}\pi^2$ の計算)
  - Proposition 3.2-1 (スカラー場の線積分はパラメータの取り方にも向きにもよらない)
  - Proof (Proposition 3.1-1 と同じく置換積分を用いる)
  - Example 3.2-2 (線分上の $f = x + y$ の線積分を両向きのパラメータで計算し、ともに $\sqrt{2}$ になることの確認)

- **2. 質量と重心**
  - Definition 3.2-2 (線密度 $\rho$ をもつ針金の質量 $M = \int_C \rho\,ds$ と重心 $\bar{\mathbf{r}} = (1/M)\int_C \rho\,\mathbf{r}\,ds$)
  - Example 3.2-3 (一様な半円の針金の重心 $(0, 2R/\pi)$ の計算)
  - Example 3.2-4 (線密度 $\rho = x$ の棒 $[0, L]$ の質量 $L^2/2$ と重心 $2L/3$ の計算)
  - Remark (区分的に滑らかな曲線では各区間の線積分の和をとる；慣性モーメントも同様に線積分で表される)

### §3.3 ベクトル場の線積分
**内容:** 力の場がする仕事や流体の循環の計算

- **1. 定義と向き**
  - Definition 3.3-1 (ベクトル場の線積分 $\int_C \mathbf{F} \cdot d\mathbf{r}$；成分表示 $\int_C P\,dx + Q\,dy + R\,dz$)
  - Example 3.3-1 ($\mathbf{F} = (y, -x, 0)$ の上半単位円に沿った線積分 $-\pi$ の計算)
  - Proposition 3.3-1 (接線成分による表示 $\int_C \mathbf{F} \cdot \mathbf{T}\,ds$；向きを保つ再パラメータ化で不変、逆向きでは符号が反転する)
  - Proof (置換積分で、変数変換の導関数の符号がそのまま残ることを確かめる)
  - Example 3.3-2 ($\mathbf{F} = (x^2, xy)$ を $(0, 0)$ から $(1, 1)$ まで2つの経路で積分すると $2/3$ と $11/15$ になり、一般に線積分は経路に依存することの確認)

- **2. 仕事・循環と評価**
  - Definition 3.3-2 (仕事（work）と循環（circulation）$\oint_C \mathbf{F} \cdot d\mathbf{r}$)
  - Example 3.3-3 (一様な重力場 $(0, 0, -mg)$ が $(0, 0, 0)$ から $(1, 1, h)$ への移動でする仕事 $-mgh$ の計算)
  - Example 3.3-4 ($(-y, x, 0)$ の半径 $R$ の円に沿った循環 $2\pi R^2$ の計算)
  - Proposition 3.3-2 (線積分の評価：$|\int_C \mathbf{F} \cdot d\mathbf{r}| \le (\max_C |\mathbf{F}|) \cdot L(C)$)
  - Proof (コーシー＝シュワルツの不等式と積分の単調性を用いる)
  - Example 3.3-5 (半径 $\varepsilon$ の円に沿った有界な場の循環が $\varepsilon \to 0$ で $0$ に収束することの確認)
  - Remark (力学では仕事は運動エネルギーの変化に等しい；$d\mathbf{r}$ は向きをもつ微小変位を表す記号)

### §3.4 保存力場とポテンシャル
**内容:** 経路に依存しない積分とポテンシャルの存在条件

- **1. 経路独立性とポテンシャル**
  - Definition 3.4-1 (領域（連結開集合）、ポテンシャル（スカラーポテンシャル）、保存場（保存力場、conservative field）、経路独立性)
  - Example 3.4-1 ($\mathbf{F} = (2xy + z^2, x^2, 2xz)$ のポテンシャル $x^2 y + xz^2$ を成分ごとの積分で求める)
  - Theorem 3.4-1 (線積分の基本定理：始点 $\mathbf{a}$、終点 $\mathbf{b}$ の曲線について $\int_C \nabla\phi \cdot d\mathbf{r} = \phi(\mathbf{b}) - \phi(\mathbf{a})$)
  - Proof (合成関数 $\phi(\mathbf{r}(t))$ に連鎖律と微分積分学の基本定理を適用する)
  - Example 3.4-2 (Example 3.4-1 の場の $(0, 0, 0)$ から $(1, 2, 3)$ までの線積分 $11$ の計算)
  - Theorem 3.4-2 (経路独立性の同値条件：経路独立、閉曲線上の積分が $0$、ポテンシャルが存在、の3条件は同値)
  - Proof (ポテンシャルは基準点からの線積分で定義し、座標軸に平行な線分を付け加えて偏導関数を計算する)
  - Example 3.4-3 (万有引力 $-GMm\,\mathbf{r}/r^3$ が $GMm/r$ の勾配であり、位置エネルギーが $-GMm/r$ になることの確認)

- **2. 回転による判定と領域の形**
  - Proposition 3.4-1 (必要条件：$C^1$ 級の保存場は $\mathrm{rot}\,\mathbf{F} = \mathbf{0}$ をみたす)
  - Proof (Theorem 1.4-1 から従う)
  - Example 3.4-4 ($(y, -x, 0)$ は回転 $(0, 0, -2)$ をもつので保存場でないことの判定)
  - Theorem 3.4-3 (ポアンカレの補題（星形領域の場合）：星形領域上の $C^1$ 級ベクトル場で $\mathrm{rot}\,\mathbf{F} = \mathbf{0}$ ならば、$\phi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x}) \cdot \mathbf{x}\,dt$ がポテンシャルになる)
  - Proof (積分記号下の微分（2-3 実解析）と回転が $\mathbf{0}$ であることから、被積分関数が $t\mathbf{F}(t\mathbf{x})$ の $t$ による微分になることを示す)
  - Example 3.4-5 ($(yz, xz, xy)$ に公式を適用してポテンシャル $xyz$ を得る)
  - Example 3.4-6 (原点を除いた平面上の $(-y, x)/(x^2 + y^2)$ は回転が $0$ だが、単位円に沿った循環が $2\pi$ で保存場でないことの確認)
  - Remark (穴のある領域では回転が $\mathbf{0}$ でも保存場とは限らない；単連結な領域への一般化は位相幾何学（3-13）で扱う)

---

## Chapter 4: グリーンの定理
**テーマ:** 平面領域における積分定理

### §4.1 グリーンの定理の主張
**内容:** 平面上の線積分と領域の二重積分の関係

- **1. 境界の向き**
  - Definition 4.1-1 (有界閉領域の境界の正の向き：領域を左手に見ながら進む向き)
  - Example 4.1-1 (円環 $1 \le r \le 2$ では、外側の円が反時計回り、内側の円が時計回りになることの確認)

- **2. グリーンの定理**
  - Theorem 4.1-1 (グリーンの定理：縦線型かつ横線型の有界閉領域 $D$ と $C^1$ 級関数 $P, Q$ について、境界上の $P\,dx + Q\,dy$ の線積分は $\partial Q/\partial x - \partial P/\partial y$ の二重積分に等しい)
  - Proof (Lemma 4.2-1 と Lemma 4.2-2（§4.2）の2つの等式を加える)
  - Example 4.1-2 (単位正方形上で $P = -y^2$、$Q = xy$ について両辺がともに $3/2$ になることの確認)
  - Example 4.1-3 (単位円板上で $P = -y$、$Q = x$ について両辺がともに $2\pi$ になることの確認)
  - Remark (2-2 微分積分学II で学んだグリーンの定理を、本章では証明の細部と応用・ベクトル形式まで掘り下げる；小さな正方形の循環（Proposition 1.3-2）の総和という直感)

### §4.2 グリーンの定理の証明
**内容:** 縦横に単純な領域に対する定理の証明

- **1. 縦線型・横線型領域での証明**
  - Definition 4.2-1 (縦線型領域・横線型領域・単純領域)
  - Example 4.2-1 (円板と三角形が単純領域であり、円環がどちらでもないことの確認)
  - Lemma 4.2-1 (縦線型領域では $\iint_D \partial P/\partial y\,dA = -\oint_{\partial D} P\,dx$)
  - Proof (フビニの定理で $y$ について先に積分し、上下の境界曲線の線積分と比べる；縦の線分上では $dx = 0$)
  - Lemma 4.2-2 (横線型領域では $\iint_D \partial Q/\partial x\,dA = \oint_{\partial D} Q\,dy$)
  - Proof ($x$ と $y$ の役割を入れ替えて Lemma 4.2-1 と同様に示す；向きの違いで符号が変わる)
  - Example 4.2-2 (三角形 $0 \le y \le x \le 1$ 上で $P = y^2$ について Lemma 4.2-1 の両辺がともに $1/3$ になることの確認)

- **2. 一般の領域への拡張**
  - Theorem 4.2-1 (有限個の単純領域に分割できる有界閉領域でもグリーンの定理が成り立つ)
  - Proof (各小領域に Theorem 4.1-1 を適用して加えると、内部の共有境界上の線積分は逆向きに2回現れて打ち消し合う)
  - Example 4.2-3 (円環 $1 \le r \le 2$ で $P = -y$、$Q = x$ について両辺がともに $6\pi$ になることの確認)
  - Remark (一般の単純閉曲線の内部が領域を定めることはジョルダン曲線定理によるもので、位相幾何学（3-13）で扱う)

### §4.3 面積の計算公式
**内容:** 線積分を用いた領域の面積の計算とその応用

- **1. 線積分による面積公式**
  - Proposition 4.3-1 (面積公式：面積は $\oint x\,dy$、$-\oint y\,dx$、$(1/2)\oint (x\,dy - y\,dx)$ のいずれでも与えられる)
  - Proof (グリーンの定理で被積分関数が $1$ になる $P, Q$ を選ぶ)
  - Example 4.3-1 (楕円の面積 $\pi ab$ の計算)
  - Example 4.3-2 (アステロイド $(a\cos^3 t, a\sin^3 t)$ の囲む面積 $3\pi a^2/8$ の計算)

- **2. 多角形の面積**
  - Proposition 4.3-2 (多角形の面積公式（靴ひもの公式）：反時計回りの頂点 $(x_k, y_k)$ について $(1/2)\sum_k (x_k y_{k+1} - x_{k+1} y_k)$)
  - Proof (各辺上で $x\,dy - y\,dx$ を積分すると $x_k y_{k+1} - x_{k+1} y_k$ になる)
  - Example 4.3-3 (三角形 $(0, 0)$、$(4, 0)$、$(1, 3)$ の面積 $6$ を公式で計算し、底辺と高さからの値と一致することの確認)

- **3. 極座標による面積**
  - Proposition 4.3-3 (曲線 $r = g(\theta)$（$0 \le \theta \le 2\pi$）が囲む領域の面積は $(1/2)\int_0^{2\pi} g(\theta)^2\,d\theta$)
  - Proof (境界のパラメータ表示で $x\,dy - y\,dx = g^2\,d\theta$ となることを示す)
  - Example 4.3-4 (カージオイド $r = 1 + \cos\theta$ の囲む面積 $3\pi/2$ の計算)
  - Remark (プラニメーター（面積計）は、境界をなぞるだけで面積を測る器具であり、この公式を機械で実現したものである)

### §4.4 ベクトル形式での解釈
**内容:** 2次元における発散定理やストークスの定理としての解釈

- **1. 回転形式（2次元のストークスの定理）**
  - Proposition 4.4-1 (平面のベクトル場の循環は回転の $z$ 成分の二重積分に等しい)
  - Proof (グリーンの定理で $P = F_1$、$Q = F_2$ とおく)
  - Example 4.4-1 ($\mathbf{F} = (x - y, x + y)$ の単位円に沿った循環 $2\pi$ を両辺から計算する)

- **2. 発散形式（2次元の発散定理）**
  - Definition 4.4-1 (境界の外向き単位法線ベクトル $\mathbf{n}$ と、境界を通る流出量 $\oint_{\partial D} \mathbf{F} \cdot \mathbf{n}\,ds$)
  - Example 4.4-2 (単位円の外向き単位法線が $(\cos t, \sin t)$ であることの確認)
  - Proposition 4.4-2 (流出量は発散の二重積分に等しい)
  - Proof (グリーンの定理で $P = -F_2$、$Q = F_1$ とおき、$\mathbf{n}\,ds = (dy, -dx)$ を用いる)
  - Example 4.4-3 ($\mathbf{F} = (x, y)$ の半径 $R$ の円板からの流出量 $2\pi R^2$ を両辺から計算する)
  - Remark (回転形式は Chapter 7 のストークスの定理、発散形式は Chapter 6 のガウスの発散定理の2次元版であり、多様体論（4-6）で一般のストークスの定理に統一される)

---

## Chapter 5: 面積分
**テーマ:** 曲面上の積分

### §5.1 曲面のパラメータ表示
**内容:** 接平面と法線ベクトルに基づく曲面の微小表現

- **1. パラメータ曲面**
  - Definition 5.1-1 (パラメータ曲面と正則曲面：$\mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}$；2-2 微分積分学II の復習)
  - Example 5.1-1 (球面の球座標パラメータ表示で $|\mathbf{r}_\phi \times \mathbf{r}_\theta| = R^2\sin\phi$ となり、北極と南極以外で正則であることの確認)
  - Example 5.1-2 (グラフ型曲面、円柱面、円錐面のパラメータ表示と正則性の確認)

- **2. 接平面と法線ベクトル**
  - Definition 5.1-2 (接ベクトル $\mathbf{r}_u$、$\mathbf{r}_v$、接平面、法線ベクトル $\mathbf{N} = \mathbf{r}_u \times \mathbf{r}_v$、単位法線ベクトル)
  - Example 5.1-3 (放物面 $z = x^2 + y^2$ の点 $(1, 1, 2)$ での法線ベクトル $(-2, -2, 1)$ と接平面の方程式の計算)
  - Proposition 5.1-1 (等値面 $g = c$ に含まれる正則曲面の法線ベクトルは $\nabla g$ に平行である)
  - Proof (Theorem 1.1-2 と同様に $g(\mathbf{r}(u, v)) = c$ を微分し、$\nabla g$ が $\mathbf{r}_u$、$\mathbf{r}_v$ の両方に直交することから従う)
  - Example 5.1-4 (球面で $\nabla g = 2\mathbf{r}$ と $\mathbf{r}_\phi \times \mathbf{r}_\theta = R\sin\phi\,\mathbf{r}$ が平行であることの確認)
  - Remark (パラメータの順序を入れ替えると法線ベクトルの向きが反転する)

### §5.2 曲面積要素
**内容:** 曲面のパラメータ表示から導出される面積素の幾何学的意味

- **1. 面積要素と曲面積**
  - Definition 5.2-1 (面積要素（面積素）$dS = |\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv$ と曲面積)
  - Example 5.2-1 (半径 $R$ の球面の面積 $4\pi R^2$ の計算)
  - Proposition 5.2-1 (曲面積の再パラメータ化不変性)
  - Proof (外積が $\mathbf{r}_s \times \mathbf{r}_t = \det(J)\,\mathbf{r}_u \times \mathbf{r}_v$ と変換されることと、2-2 微分積分学II の変数変換公式を用いる)
  - Example 5.2-2 (上半球面の面積をグラフ型と球座標の2通りで計算し、ともに $2\pi R^2$ になることの確認)
  - Remark (面積要素は接ベクトルの張る平行四辺形の面積であり、ラグランジュの恒等式から $\sqrt{EG - F^2}$ とも書ける)

- **2. グラフ型曲面と回転面**
  - Proposition 5.2-2 (グラフ $z = f(x, y)$ の面積要素 $\sqrt{1 + f_x^2 + f_y^2}\,dx\,dy$)
  - Proof (Example 5.1-2 の法線ベクトルの長さを計算する)
  - Example 5.2-3 (放物面 $z = x^2 + y^2$（$x^2 + y^2 \le 1$）の面積 $\pi(5\sqrt{5} - 1)/6$ の計算)
  - Proposition 5.2-3 (回転面の面積公式（パップス＝ギュルダンの定理の形）：$xz$ 平面の曲線 $(g(t), 0, k(t))$ を $z$ 軸のまわりに回転した曲面の面積は $2\pi\int g\sqrt{g'^2 + k'^2}\,dt$)
  - Proof (回転面のパラメータ表示の外積を計算する)
  - Example 5.2-4 (トーラスの面積 $4\pi^2 Ra$ の計算)

### §5.3 スカラー場の面積分
**内容:** 曲面の質量や重心などのスカラー量の面積分

- **1. 定義と基本性質**
  - Definition 5.3-1 (スカラー場の面積分 $\iint_S f\,dS$)
  - Example 5.3-1 (球面上の $z^2$ の面積分 $4\pi R^4/3$ を直接計算し、対称性からも確かめる)
  - Proposition 5.3-1 (面積分のパラメータ不変性と評価 $|\iint_S f\,dS| \le (\max_S |f|) \cdot A(S)$)
  - Proof (Proposition 5.2-1 と同じ変数変換を用いる；評価は積分の単調性による)
  - Example 5.3-2 (上半球面上の $z$ の面積分 $\pi R^3$ をグラフ型と球座標の2通りで計算する)

- **2. 質量・重心・慣性モーメント**
  - Definition 5.3-2 (面密度 $\sigma$ をもつ曲面の質量と重心)
  - Example 5.3-3 (一様な半球殻の重心の高さ $R/2$ の計算)
  - Example 5.3-4 (質量 $M$ の一様な球殻の $z$ 軸まわりの慣性モーメント $2MR^2/3$ の計算)
  - Remark (立方体の表面のような区分的に滑らかな曲面では、各面の面積分の和をとる)

### §5.4 ベクトル場の面積分（流束）
**内容:** 面の向きを考慮したベクトル場の流束の物理的意味

- **1. 向きつき曲面**
  - Definition 5.4-1 (向きつき曲面：連続な単位法線ベクトル場の選択；閉曲面では外向きを正とする慣例)
  - Example 5.4-1 (球面の外向き単位法線 $\mathbf{r}/R$ とグラフ型曲面の上向き単位法線の確認)
  - Remark (メビウスの帯のように連続な単位法線を選べない曲面もあり、向きづけ不可能という)

- **2. 流束の定義と計算**
  - Definition 5.4-2 (ベクトル場の面積分（流束、flux）$\iint_S \mathbf{F} \cdot d\mathbf{S} = \iint_S \mathbf{F} \cdot \mathbf{n}\,dS$)
  - Example 5.4-2 (一様な流れ $(0, 0, 1)$ が単位円板を通る流束 $\pi$ の計算)
  - Proposition 5.4-1 (パラメータ表示による計算：$\iint_D \mathbf{F}(\mathbf{r}) \cdot (\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv$；向きを逆にすると符号が反転；グラフ型での公式)
  - Proof (単位法線と面積要素の積が $\mathbf{r}_u \times \mathbf{r}_v\,du\,dv$ になることを用いる)
  - Example 5.4-3 ($(x, y, z)$ の半径 $R$ の球面を通る外向き流束 $4\pi R^3$ の計算)
  - Example 5.4-4 ($(x, y, 0)$ の放物面 $z = x^2 + y^2$（$x^2 + y^2 \le 1$）を上向きに通る流束 $-\pi$ の計算)
  - Remark (速度場の流束は単位時間に曲面を通過する流体の体積であり、電場や磁場の流束は電束・磁束と呼ばれる)

---

## Chapter 6: ガウスの発散定理
**テーマ:** 3次元領域での積分定理、グリーンの恒等式

### §6.1 発散定理の主張
**内容:** 閉曲面上の流束と内部領域の発散の体積積分の関係

- **1. ガウスの発散定理**
  - Theorem 6.1-1 (ガウスの発散定理：$x, y, z$ のどの方向にも単純な有界閉領域 $V$ と $C^1$ 級ベクトル場について、境界の外向き流束は発散の体積積分に等しい)
  - Proof (Lemma 6.2-1（§6.2）とその $x, y$ 方向版の3つの等式を加える)
  - Example 6.1-1 (球と $\mathbf{F} = (x, y, z)$ で両辺がともに $4\pi R^3$ になり、Example 5.4-3 と一致することの確認)
  - Remark (内部の湧き出しの総量が境界からの正味の流出量に等しい；Proposition 1.2-1 の小立方体を積み上げた形)

- **2. 計算への応用**
  - Example 6.1-2 (単位立方体と $\mathbf{F} = (x^2, y^2, z^2)$ で両辺がともに $3$ になることの確認)
  - Example 6.1-3 ($(x^3, y^3, z^3)$ の球面を通る流束を体積積分 $12\pi R^5/5$ で求める)
  - Proposition 6.1-1 (体積公式：$|V| = (1/3)\oiint_{\partial V} \mathbf{r} \cdot d\mathbf{S}$)
  - Proof (発散定理を $\mathbf{F} = \mathbf{r}$ に適用する)
  - Example 6.1-4 (円柱の体積 $\pi R^2 H$ を側面・上面・底面の面積分から求める)

### §6.2 発散定理の証明
**内容:** 標準的な領域に対する発散定理の証明

- **1. 標準領域での証明**
  - Definition 6.2-1 ($z$ 方向に単純な領域と、3方向に単純な領域（標準領域）)
  - Example 6.2-1 (球・直方体・円柱が標準領域であることの確認)
  - Lemma 6.2-1 ($z$ 方向に単純な領域では $\iiint_V \partial F_3/\partial z\,dV = \oiint_{\partial V} F_3 n_3\,dS$)
  - Proof ($z$ について先に積分し、上面と底面のグラフ型の流束と比べる；側面では $n_3 = 0$)
  - Example 6.2-2 (単位球と $F_3 = z$ で両辺がともに $4\pi/3$ になることの確認)

- **2. 一般の領域への拡張**
  - Theorem 6.2-1 (有限個の標準領域に分割できる領域でも発散定理が成り立つ)
  - Proof (共有する面では外向き法線が逆向きになり、流束が打ち消し合う)
  - Example 6.2-3 (球殻 $a \le r \le b$ と $\mathbf{F} = \mathbf{r}$ で両辺がともに $4\pi(b^3 - a^3)$ になることの確認；内側の球面では法線が原点を向く)
  - Remark (発散定理は多様体論（4-6）で一般のストークスの定理の特別な場合として統一される)

### §6.3 物理学的応用
**内容:** 質量保存則などの連続の方程式やガウスの法則への応用

- **1. 連続の方程式**
  - Lemma 6.3-1 (局所化の補題：連続関数のすべての小球上の積分が $0$ ならば、その関数は恒等的に $0$)
  - Proof (正の値をとる点があれば、連続性からその近くの小球で積分が正になる)
  - Theorem 6.3-1 (連続の方程式：任意の球で質量の保存則が成り立つことと、$\partial\rho/\partial t + \mathrm{div}(\rho\mathbf{v}) = 0$ は同値)
  - Proof (積分記号下の微分と発散定理で両辺を体積積分にそろえ、Lemma 6.3-1 を適用する)
  - Example 6.3-1 (一様に膨張する流れ $\mathbf{v} = (x, y, z)$ と密度 $\rho = \rho_0 e^{-3t}$ が連続の方程式をみたすことの確認)
  - Remark (非圧縮流体では $\mathrm{div}\,\mathbf{v} = 0$；熱の流れ $-\kappa\nabla u$ に同じ議論を適用すると熱方程式が導かれる)

- **2. 静電場のガウスの法則**
  - Theorem 6.3-2 (ガウスの法則：$\mathrm{div}\,\mathbf{E} = \rho_e/\varepsilon_0$ は、任意の標準領域について境界の電束が内部の電荷の $1/\varepsilon_0$ 倍になることと同値)
  - Proof (発散定理と Lemma 6.3-1 による)
  - Example 6.3-2 (一様に帯電した半径 $a$ の球の電場を球対称性とガウスの法則から求め、内部で $\mathrm{div}\,\mathbf{E} = \rho_e/\varepsilon_0$ を確かめる)
  - Remark (ガウスの法則はマクスウェル方程式の一つであり、§7.3 の法則と合わせて電磁気学の基礎方程式になる)

### §6.4 立体角と逆二乗則の場
**内容:** 原点を含む領域での湧き出し量の計算と立体角の概念

- **1. 立体角**
  - Definition 6.4-1 (立体角（solid angle）$\Omega = \iint_S \mathbf{r} \cdot \mathbf{n}/r^3\,dS$；単位ステラジアン（sr）)
  - Example 6.4-1 (原点中心の球面の立体角 $4\pi$ と、天頂角 $\alpha$ までの球冠の立体角 $2\pi(1 - \cos\alpha)$ の計算)
  - Remark (平面角が単位円上の弧の長さであるように、立体角は単位球面上に投影した部分の面積である)

- **2. 逆二乗則の場の流束**
  - Proposition 6.4-1 ($\mathbf{F} = \mathbf{r}/r^3$ は原点以外で発散が $0$)
  - Proof (Example 1.4-4 の $n = -3$ の場合)
  - Theorem 6.4-1 (閉曲面を通る $\mathbf{r}/r^3$ の流束は、原点が内部にあれば $4\pi$、外部にあれば $0$)
  - Proof (原点が外部なら発散定理を直接適用し、内部なら小さな球をくり抜いた領域に発散定理を適用して小球面の流束を計算する)
  - Example 6.4-2 (立方体 $[-1, 1]^3$ の流束 $4\pi$ と、対称性から各面の立体角が $2\pi/3$ になることの確認)
  - Example 6.4-3 (点電荷の電場の電束が、点電荷を囲む任意の閉曲面について $Q/\varepsilon_0$ になることの確認)
  - Remark (形式的には $\mathrm{div}(\mathbf{r}/r^3) = 4\pi\delta$ と書かれ、デルタ関数は測度論（3-3）やフーリエ解析（3-4）で厳密に扱われる)

### §6.5 グリーンの恒等式
**内容:** グリーンの第一・第二恒等式とラプラス方程式の解の一意性、基本解による表現公式

- **1. グリーンの恒等式**
  - Definition 6.5-1 (法線微分：境界 $S$ の点で、関数 $\psi$ の外向き法線方向の方向微分を法線微分（normal derivative）という。 $\frac{\partial \psi}{\partial n} = \nabla \psi \cdot \boldsymbol{n}$)
  - Example 6.5-1 (球面での法線微分：原点中心の球面では $\boldsymbol{n} = \boldsymbol{r}/r$ なので、法線微分は半径方向の微分 $\partial \psi / \partial r$ である。$\psi = r^2$ ならば値は $2r$ となる)
  - Theorem 6.5-1 (グリーンの恒等式：(1) 第一恒等式。 $\iiint_V (\varphi \Delta \psi + \nabla \varphi \cdot \nabla \psi)\, dV \quad = \iint_S \varphi \frac{\partial \psi}{\partial n}\, dS$ (2) 第二恒等式。 $\iiint_V (\varphi \Delta \psi - \psi \Delta \varphi)\, dV \quad = \iint_S \Bigl( \varphi \frac{\partial \psi}{\partial n} - \psi \frac{\partial \varphi}{\partial n} \Bigr) dS$)
  - Proof ((1) 積の微分公式より $\nabla \cdot (\varphi \nabla \psi) = \nabla \varphi \cdot \nabla \psi + \varphi \Delta \psi$ である。ベクトル場 $\varphi \nabla \psi$ に発散定理を適用する)

- **2. ラプラス方程式の解の一意性**
  - Theorem 6.5-2 (一意性：$V$ が連結であるとし、$u_1, u_2$ がともに $V$ で $\Delta u = f$ を満たすとする。 (1) 境界で $u_1 = u_2$ ならば、$V$ 全体で $u_1 = u_2$ である。 (2) 境界で法線微分が等しければ、$u_1 - u_2$ は定数である)
  - Proof ($w = u_1 - u_2$ は $\Delta w = 0$ を満たす。第一恒等式で $\varphi = \psi = w$ とすると次を得る)
  - Example 6.5-2 (境界値から定まる解：単位球で $\Delta u = 6$、境界で $u = 1$ を満たす関数を求める。$u = r^2$ は $\Delta u = 6$ と境界条件を満たす。Theorem 6.5-2 (1) より、解はこれだけである)

- **3. 基本解と表現公式**
  - Definition 6.5-2 (ラプラシアンの基本解：点 $\boldsymbol{a}$ に対し、次の関数を3次元のラプラシアンの基本解（fundamental solution）という。$\boldsymbol{x} \neq \boldsymbol{a}$ で $\Delta G = 0$ を満たす。 $G(\boldsymbol{x}) = \frac{1}{4\pi |\boldsymbol{x} - \boldsymbol{a}|}$)
  - Example 6.5-3 (調和性の確認：$\rho = |\boldsymbol{x} - \boldsymbol{a}|$ とおくと、球対称な関数のラプラシアンは $(\rho^2 g')' / \rho^2$ である。$g = 1/\rho$ では $\rho^2 g' = -1$ が定数なので、$\Delta g = 0$ となる)
  - Theorem 6.5-3 (グリーンの表現公式：$\boldsymbol{a}$ が $V$ の内部の点ならば、次が成り立つ。 $u(\boldsymbol{a}) = \iint_S \Bigl( G \frac{\partial u}{\partial n} - u \frac{\partial G}{\partial n} \Bigr) dS \quad - \iiint_V G\, \Delta u\, dV$)
  - Proof ($\boldsymbol{a}$ を中心とする半径 $\varepsilon$ の小球 $B$ を除いた領域に、第二恒等式を $\varphi = u$、$\psi = G$ として適用する)
  - Corollary 6.5-1 (球面平均値の性質：$u$ が調和で、中心 $\boldsymbol{a}$ 半径 $R$ の球が定義域に含まれるならば、$u(\boldsymbol{a})$ は球面上の $u$ の平均値に等しい)
  - Proof (表現公式を球に適用する。球面上で $G = 1/(4\pi R)$ は定数なので、第1項は $\iint \partial u/\partial n\, dS = \iiint \Delta u\, dV = 0$ の定数倍で消える)
  - Remark (静電気学との対応：基本解 $G$ は、点 $\boldsymbol{a}$ に置いた単位の点電荷がつくる電位（定数を除く）です。表現公式は、電位が領域内の電荷と境界上の面電荷で再現できることを述べています)

---

## Chapter 7: ストークスの定理
**テーマ:** 曲面と境界曲線に関する積分定理

### §7.1 ストークスの定理の主張
**内容:** 曲面上の渦の面積分と境界の循環（線積分）の関係

- **1. 境界の向きの規約**
  - Definition 7.1-1 (向きつき曲面の境界の正の向き：パラメータ領域の境界の正の向きを写したもの；法線に対して右ねじの向き)
  - Example 7.1-1 (上向き法線をもつ上半球面の境界である赤道が、上から見て反時計回りになることの確認)

- **2. ストークスの定理**
  - Theorem 7.1-1 (ストークスの定理：境界の循環は回転の流束に等しい)
  - Proof (Lemma 7.2-1（§7.2）を各成分に適用して加える)
  - Example 7.1-2 ($\mathbf{F} = (-y, x, z^2)$ と放物面 $z = 1 - x^2 - y^2$（$z \ge 0$）で両辺がともに $2\pi$ になることの確認)
  - Proposition 7.1-1 (境界を共有する2つの曲面について、回転の流束は等しい)
  - Proof (両方の曲面にストークスの定理を適用する)
  - Example 7.1-3 (Example 7.1-2 の放物面を平らな円板に取り替えても流束が $2\pi$ になることの確認)
  - Remark ($xy$ 平面上の領域に適用するとグリーンの定理（Proposition 4.4-1）が再現される)

### §7.2 ストークスの定理の証明
**内容:** 曲面のパラメータ表示を用いた成分ごとの証明

- **1. 成分ごとの証明**
  - Lemma 7.2-1 ($\mathbf{F} = (P, 0, 0)$ のときのストークスの定理)
  - Proof (線積分をパラメータ領域の境界の線積分に引き戻し、$uv$ 平面でグリーンの定理を適用して、被積分関数を外積の成分で表す)
  - Example 7.2-1 (平らな単位円板と $P = -y$ で Lemma 7.2-1 の両辺がともに $\pi$ になることの確認)

- **2. 区分的に滑らかな曲面への拡張**
  - Theorem 7.2-1 (有限個のパラメータ曲面をつないだ曲面でもストークスの定理が成り立つ)
  - Proof (共有する辺上の線積分が逆向きに2回現れて打ち消し合う)
  - Example 7.2-2 (上面のない単位立方体の箱で $(-y, x, 0)$ の回転の流束が $-2$ になり、境界の正方形を上から見て時計回りに回る循環と一致することの確認)
  - Remark (証明では $\mathbf{r}$ が $C^2$ 級であることを使う；一般化は多様体論（4-6）で微分形式を用いて行われる)

### §7.3 物理学的応用
**内容:** アンペールの法則やファラデーの電磁誘導の法則への応用

- **1. アンペールの法則**
  - Lemma 7.3-1 (面積分の局所化：連続なベクトル場のすべての小円板を通る流束が $0$ ならば、そのベクトル場は恒等的に $\mathbf{0}$)
  - Proof (零でない点で、そのベクトルを法線とする小円板を考える)
  - Theorem 7.3-1 (アンペールの法則：$\mathrm{rot}\,\mathbf{B} = \mu_0\mathbf{J}$ は、任意の曲面について境界での $\mathbf{B}$ の循環が貫く電流の $\mu_0$ 倍になることと同値)
  - Proof (ストークスの定理と Lemma 7.3-1 による)
  - Example 7.3-1 (無限に長い直線電流の磁場 $\mu_0 I/(2\pi r)\,\hat{\mathbf{e}}_\theta$ の円に沿った循環 $\mu_0 I$ と、導線の外で回転が $\mathbf{0}$ になることの確認)
  - Example 7.3-2 (一様な電流が流れる半径 $a$ の導線の内部で、磁場 $\mu_0 I r/(2\pi a^2)\,\hat{\mathbf{e}}_\theta$ が $\mathrm{rot}\,\mathbf{B} = \mu_0\mathbf{J}$ をみたすことの確認)

- **2. ファラデーの電磁誘導の法則**
  - Theorem 7.3-2 (ファラデーの法則：$\mathrm{rot}\,\mathbf{E} = -\partial\mathbf{B}/\partial t$ ならば、固定した曲面について起電力は磁束の時間変化の $-1$ 倍)
  - Proof (ストークスの定理と積分記号下の微分による)
  - Example 7.3-3 (一様に振動する磁場 $B_0\sin\omega t\,\mathbf{e}_3$ の中の半径 $a$ の円形回路の起電力 $-\pi a^2 B_0\omega\cos\omega t$ の計算)
  - Remark (ガウスの法則・磁場のガウスの法則・ファラデーの法則・アンペール＝マクスウェルの法則を合わせたものがマクスウェル方程式である)

### §7.4 ヘルムホルツの分解定理
**内容:** ベクトル場を渦なし成分と湧き出しなし成分へ分解する定理

- **1. ベクトルポテンシャル**
  - Definition 7.4-1 (渦なし場（層状場）、湧き出しなし場（管状場、ソレノイダル場）、ベクトルポテンシャル)
  - Example 7.4-1 ($\nabla(xyz)$ が渦なし場であり、$(-y, x, 0)$ が $(0, 0, -(x^2 + y^2)/2)$ の回転として書ける湧き出しなし場であることの確認)
  - Theorem 7.4-1 (ベクトルポテンシャルの存在：星形領域上の $C^1$ 級ベクトル場で $\mathrm{div}\,\mathbf{F} = 0$ ならば、$\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x}) \times \mathbf{x}\,dt$ が $\mathrm{rot}\,\mathbf{A} = \mathbf{F}$ をみたす)
  - Proof (Proposition 1.4-4 の外積の回転の公式を被積分関数に適用し、$t^2\mathbf{F}(t\mathbf{x})$ の $t$ による微分になることを示す)
  - Example 7.4-2 (一様な場 $(0, 0, 1)$ に公式を適用して $\mathbf{A} = (-y, x, 0)/2$ を得る)
  - Remark (ベクトルポテンシャルは一意でなく、勾配場 $\nabla\chi$ を加える自由度（ゲージの自由度）がある)

- **2. ヘルムホルツの分解**
  - Theorem 7.4-2 (ヘルムホルツの分解定理：ポアソン方程式 $\Delta\phi = \mathrm{div}\,\mathbf{F}$ が解をもつ星形領域では、ベクトル場は渦なし成分 $\nabla\phi$ と湧き出しなし成分 $\mathrm{rot}\,\mathbf{A}$ の和に分解される)
  - Proof ($\mathbf{F} - \nabla\phi$ の発散が $0$ であることを示し、Theorem 7.4-1 を適用する)
  - Example 7.4-3 ($\mathbf{F} = (2x - y, x, 0)$ を $\nabla(x^2)$ と $\mathrm{rot}(0, 0, -(x^2 + y^2)/2)$ の和に分解する)
  - Example 7.4-4 (調和関数の勾配 $(2x, -2y, 0)$ は渦なしかつ湧き出しなしであり、分解が一意でないことの確認)
  - Example 7.4-5 (時間変化する一様磁場のベクトルポテンシャル $\mathbf{A}$ と、$\mathbf{E} = -\partial\mathbf{A}/\partial t$ がファラデーの法則をみたすことの確認)
  - Remark (無限遠で十分速く減衰する場では分解が一意になる；関数解析（4-1）のホッジ分解や多様体論（4-6）の微分形式へ一般化される)
