import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigCatenoidDensity } from '../figures/Figures';

export default function AreaFunctionalFirstVariation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">針金の輪にシャボン膜を張ると、膜は、表面張力で、面積がなるべく小さくなる形をとります。この現象を数学で扱うのが、極小曲面の理論で、面積という汎関数の臨界点（第一変分が <InlineMath math="0" /> になる曲面）として、極小曲面を捉えます。微分幾何IIでは、閉じた部分多様体の体積の第一変分公式（4-7 微分幾何II の Proposition 6.3-1）と、極小部分多様体の定義、カテノイドの例を学びました。</p>

            <p className="leading-relaxed">この節では、まず、グラフの形で書かれた曲面の面積汎関数を調べ、その臨界点の方程式（極小曲面方程式）を導きます。次に、境界のある曲面に対して、境界の動きによる項を含む第一変分公式を示します。最後に、第一変分公式の応用として、極小曲面の面積が、中心を動かさずに半径とともに増える割合が減らないという、単調性公式を証明します。以下、<InlineMath math="\Sigma^k \subset \mathbb{R}^N" /> は、コンパクトな <InlineMath math="k" /> 次元部分多様体（境界があってもよい）で、<InlineMath math="dA" /> は <InlineMath math="\Sigma" /> の面積要素とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラフの面積汎関数と極小曲面方程式</h2>

            <p className="leading-relaxed">曲面のうち、最も扱いやすいのは、領域上の関数のグラフです。グラフの面積は、関数とその勾配だけで書けます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (グラフの面積汎関数)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を、滑らかな境界をもつ有界領域とし、<InlineMath math="u \in C^1(\overline{\Omega})" /> とする。<InlineMath math="u" /> のグラフ <InlineMath math="\Sigma_u = \{(x, u(x)) : x \in \Omega\} \subset \mathbb{R}^{n+1}" /> の面積を、次で定め、<b>面積汎関数（area functional）</b>という。</p>
                <BlockMath math="\mathcal{A}(u) = \int_\Omega\sqrt{1 + |\nabla u|^2}\,dx" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (放物面の面積)">
                <p><InlineMath math="\Omega = \{x \in \mathbb{R}^2 : |x| < 1\}" /> 上で、<InlineMath math="u(x) = |x|^2/2" /> とする。<InlineMath math="|\nabla u| = |x| = r" /> なので、極座標で、次のようになる。</p>
                <BlockMath math="\begin{aligned}\mathcal{A}(u) &= \int_0^{2\pi}\int_0^1\sqrt{1 + r^2}\,r\,dr\,d\theta \\ &= \frac{2\pi}{3}\bigl(2\sqrt{2} - 1\bigr) \approx 3.8294\end{aligned}" />
                <p>同じ領域上の、平らな <InlineMath math="u \equiv 0" /> の面積は <InlineMath math="\pi \approx 3.1416" /> で、放物面の方が大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">面積汎関数の臨界点を求めます。<InlineMath math="\Omega" /> の境界の近くで <InlineMath math="0" /> になる関数 <InlineMath math="\varphi" /> で、<InlineMath math="u" /> を動かして、第一変分を計算します。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (面積汎関数のオイラー＝ラグランジュ方程式)">
                <p><InlineMath math="u \in C^2(\overline{\Omega})" /> と <InlineMath math="\varphi \in C_c^\infty(\Omega)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\frac{d}{ds}\Big|_{s=0}\mathcal{A}(u + s\varphi) = -\int_\Omega\varphi\,\mathrm{div}\Bigl(\frac{\nabla u}{\sqrt{1 + |\nabla u|^2}}\Bigr)dx" />
                <p>したがって、<InlineMath math="u" /> が、境界の値を固定した変分に関して、<InlineMath math="\mathcal{A}" /> の臨界点であることは、次の<b>極小曲面方程式（minimal surface equation）</b>と同値である。</p>
                <BlockMath math="\mathrm{div}\Bigl(\frac{\nabla u}{\sqrt{1 + |\nabla u|^2}}\Bigr) = 0" />
                <p>さらに、グラフの平均曲率ベクトルを <InlineMath math="\vec{H}" /> とすると、上向き単位法ベクトル <InlineMath math="\nu = (-\nabla u, 1)/\sqrt{1 + |\nabla u|^2}" /> について、<InlineMath math="n\vec{H} = \mathrm{div}(\nabla u/\sqrt{1 + |\nabla u|^2})\,\nu" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W = \sqrt{1 + |\nabla u|^2}" /> とおく。<InlineMath math="\dfrac{d}{ds}\sqrt{1 + |\nabla u + s\nabla\varphi|^2}\Big|_{s=0} = \dfrac{\langle\nabla u, \nabla\varphi\rangle}{W}" /> なので、<InlineMath math="\displaystyle \dfrac{d}{ds}\mathcal{A}(u + s\varphi)\Big|_{s=0} = \displaystyle\int_\Omega\frac{\langle\nabla u, \nabla\varphi\rangle}{W}\,dx" /> である。<InlineMath math="\varphi" /> は <InlineMath math="\Omega" /> の境界の近くで <InlineMath math="0" /> なので、部分積分（4-7 微分幾何II の Corollary 2.4-1 のグリーンの公式、または発散定理）により、これは <InlineMath math="\displaystyle -\displaystyle\int_\Omega\varphi\,\mathrm{div}(\nabla u/W)\,dx" /> に等しい。任意の <InlineMath math="\varphi" /> について <InlineMath math="0" /> になるための条件は、連続な被積分関数が <InlineMath math="0" /> であることと同値（変分法の基本補題）である。</p>
                <p>平均曲率との関係は、グラフを <InlineMath math="F(x) = (x, u(x))" /> と書き、後で示す第一変分公式（Theorem 3.1-1）を、鉛直な変分 <InlineMath math="X = \varphi e_{n+1}" /> に適用して、上の式と比べることで得られる。このとき、面積要素は <InlineMath math="dA = W\,dx" /> で、<InlineMath math="\langle e_{n+1}, \nu\rangle = 1/W" /> なので、<InlineMath math="-\int\langle X, n\vec{H}\rangle dA = -\int\varphi\,(\mathrm{div}(\nabla u/W))\,dx" /> となり、<InlineMath math="n\vec{H} = \mathrm{div}(\nabla u/W)\,\nu" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">極小曲面方程式を満たす関数の例を、実際に確かめてみましょう。</p>

            <ContentBox type="example" title="Example 3.1-2 (平面とらせん面)">
                <p><InlineMath math="u(x, y) = ax + by + c" /> は、<InlineMath math="\nabla u" /> が定数なので、極小曲面方程式を満たす（平面）。</p>
                <p>次に、<InlineMath math="u(x, y) = \arctan(y/x)" />（<InlineMath math="x > 0" />）を考える。<InlineMath math="r = \sqrt{x^2 + y^2}" /> とすると、<InlineMath math="u_x = -y/r^2" />、<InlineMath math="u_y = x/r^2" /> で、<InlineMath math="|\nabla u|^2 = 1/r^2" />、<InlineMath math="W = \sqrt{r^2 + 1}/r" /> である。<InlineMath math="\dfrac{1}{r^2W} = \dfrac{1}{r\sqrt{r^2 + 1}} =: \psi(r)" /> とおくと、<InlineMath math="\nabla u/W = (-y\psi, x\psi)" /> で、次の計算ができる。</p>
                <BlockMath math="\mathrm{div}(\nabla u/W) = \partial_x(-y\psi) + \partial_y(x\psi) = -y\psi'\frac{x}{r} + x\psi'\frac{y}{r} = 0" />
                <p>したがって、<InlineMath math="u" /> は極小曲面方程式を満たし、グラフは、らせん面の一部（<InlineMath math="z = \arctan(y/x)" />、すなわち <InlineMath math="x\sin z = y\cos z" />）である。</p>
            </ContentBox>

            <p className="leading-relaxed">グラフに限らず、一般の曲面でも、面積の変化を、変形のベクトル場と平均曲率で表せます。次に、境界のある曲面の第一変分公式を示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">境界項をもつ第一変分公式</h2>

            <p className="leading-relaxed">4-7 微分幾何II の Proposition 6.3-1 は、閉じた部分多様体の、体積の第一変分公式でした。境界のある曲面では、境界が動くことで、面積が変化する項が加わります。以下、<InlineMath math="\vec{H}" /> は、第二基本形式のトレースを <InlineMath math="k" /> で割った平均曲率ベクトル（4-7 の記号）で、<InlineMath math="\eta" /> は、<InlineMath math="\partial\Sigma" /> の、<InlineMath math="\Sigma" /> の外向き単位余法ベクトル（<InlineMath math="\Sigma" /> に接し、<InlineMath math="\partial\Sigma" /> に直交し、外を向くもの）です。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (境界項をもつ第一変分公式)">
                <p><InlineMath math="\Sigma^k \subset \mathbb{R}^N" /> を、コンパクトな部分多様体（境界つき）とし、<InlineMath math="X" /> を <InlineMath math="\mathbb{R}^N" /> 上の滑らかなベクトル場で、流れ <InlineMath math="\Phi_s" /> をもつものとする。次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\frac{d}{ds}\Big|_{s=0}\mathrm{Area}(\Phi_s(\Sigma)) = &-k\int_\Sigma\langle\vec{H}, X\rangle\,dA \\ &+ \int_{\partial\Sigma}\langle X, \eta\rangle\,d\sigma\end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi_s" /> による面積の変化は、<InlineMath math="\displaystyle\frac{d}{ds}\Big|_{s=0}\mathrm{Area}(\Phi_s(\Sigma)) = \int_\Sigma\mathrm{div}_\Sigma X\,dA" /> である（<InlineMath math="\displaystyle \mathrm{div}_\Sigma X = \sum_{i=1}^k\langle\nabla_{e_i}X, e_i\rangle" /> は、<InlineMath math="\Sigma" /> の接空間の正規直交基底 <InlineMath math="e_i" /> をとったときの、接空間への発散。面積要素の変化率は <InlineMath math="\mathrm{div}_\Sigma X" /> である）。<InlineMath math="X = X^T + X^\perp" />（接成分と法成分）と分解すると、<InlineMath math="\displaystyle \mathrm{div}_\Sigma X^\perp = \sum_i\langle\nabla_{e_i}X^\perp, e_i\rangle = -\sum_i\langle X^\perp, \mathrm{II}(e_i, e_i)\rangle = -k\langle\vec{H}, X\rangle" />（<InlineMath math="\langle X^\perp, e_i\rangle = 0" /> を微分した）である。接成分には、<InlineMath math="\Sigma" /> 上の発散定理（4-7 微分幾何II の Theorem 2.4-1）が使え、<InlineMath math="\displaystyle\int_\Sigma\mathrm{div}_\Sigma X^T\,dA = \int_{\partial\Sigma}\langle X^T, \eta\rangle\,d\sigma = \int_{\partial\Sigma}\langle X, \eta\rangle\,d\sigma" /> である。足し合わせると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">閉じた半球面と平面の円板で、境界項の働きを確かめます。</p>

            <ContentBox type="example" title="Example 3.1-3 (円板と半球面の第一変分)">
                <p><InlineMath math="\Sigma" /> を、<InlineMath math="\mathbb{R}^2" /> の単位円板（<InlineMath math="k = 2" />、<InlineMath math="N = 2" />）とし、<InlineMath math="X(x) = x" />（原点からの拡大）とする。<InlineMath math="\Sigma" /> は平らなので、<InlineMath math="\vec{H} = 0" /> で、<InlineMath math="\partial\Sigma" />（単位円周）上で <InlineMath math="\eta = x" />、<InlineMath math="\langle X, \eta\rangle = 1" />、円周の長さ <InlineMath math="2\pi" /> なので、公式の右辺は <InlineMath math="2\pi" /> である。一方、拡大 <InlineMath math="\Phi_s(x) = (1 + s)x" /> で面積は <InlineMath math="\pi(1 + s)^2" /> なので、<InlineMath math="s" /> について微分して、<InlineMath math="s = 0" /> で <InlineMath math="2\pi" /> となり、一致する。</p>
                <p>次に、<InlineMath math="\Sigma" /> を、単位球面 <InlineMath math="S^2" /> の上半球面（<InlineMath math="k = 2" />）とし、<InlineMath math="X = e_3" />（平行移動）とする。<InlineMath math="\vec{H} = -x" />（中心向き）なので、<InlineMath math="-k\displaystyle\int\langle\vec{H}, X\rangle dA = 2\int z\,dA = 2\pi" />（<InlineMath math="\displaystyle \int_{\text{上半球}}z\,dA = 2\pi\int_0^{\pi/2}\cos\phi\sin\phi\,d\phi = \pi" />）である。境界は赤道で、<InlineMath math="\eta = -e_3" />（半球の外向き）、<InlineMath math="\langle X, \eta\rangle = -1" />、長さ <InlineMath math="2\pi" /> なので、境界項は <InlineMath math="-2\pi" /> である。足すと、<InlineMath math="0" /> で、平行移動で面積が変わらないことと整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">閉じた曲面の場合は、境界項がなく、4-7 微分幾何II の Proposition 6.3-1 に帰着します。極小曲面とは、<InlineMath math="\vec{H} = 0" /> の曲面でした。極小曲面では、第一変分公式が、境界項だけになります。</p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (極小曲面の第一変分)">
                <p><InlineMath math="\Sigma" /> が極小曲面（<InlineMath math="\vec{H} = 0" />）ならば、次が成り立つ。</p>
                <BlockMath math="\frac{d}{ds}\Big|_{s=0}\mathrm{Area}(\Phi_s(\Sigma)) = \int_{\partial\Sigma}\langle X, \eta\rangle\,d\sigma" />
                <p>特に、<InlineMath math="X" /> が <InlineMath math="\partial\Sigma" /> 上で <InlineMath math="0" /> ならば、面積の第一変分は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.1-1 で <InlineMath math="\vec{H} = 0" /> とおくだけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、第一変分公式を、ベクトル場 <InlineMath math="X = x" />（原点からの拡大）に適用して、面積の増え方を調べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調性公式</h2>

            <p className="leading-relaxed">極小曲面では、「半径 <InlineMath math="r" /> の球に含まれる面積」を <InlineMath math="r^k" /> で割った比が、<InlineMath math="r" /> について減りません。これを単調性公式といい、極小曲面の局所的な構造を調べるときに、基本的に使われます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (単調性公式)">
                <p><InlineMath math="\Sigma^k \subset \mathbb{R}^N" /> を、極小曲面とし、<InlineMath math="p \in \mathbb{R}^N" />、<InlineMath math="R > 0" /> とする。<InlineMath math="\overline{B_R(p)} \cap \Sigma" /> がコンパクトで、<InlineMath math="\partial\Sigma \cap B_R(p) = \emptyset" /> ならば、次の関数は、<InlineMath math="0 < r < R" /> で単調非減少である。</p>
                <BlockMath math="r \mapsto \frac{\mathrm{Area}(\Sigma \cap B_r(p))}{r^k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = 0" /> としてよい。<InlineMath math="\rho = |x|" /> とおき、<InlineMath math="\Sigma" /> 上の勾配を <InlineMath math="\nabla^\Sigma\rho = x^T/\rho" /> と書く（<InlineMath math="|\nabla^\Sigma\rho| \le 1" />）。<InlineMath math="\phi: [0, \infty) \to [0, 1]" /> を、<InlineMath math="[0, 1/2]" /> で <InlineMath math="1" />、<InlineMath math="[1, \infty)" /> で <InlineMath math="0" /> となる、非増加の滑らかな関数とし、<InlineMath math="0 < r < R" /> に対し、<InlineMath math="X = \phi(\rho/r)\,x" /> をとる。<InlineMath math="X" /> は <InlineMath math="\overline{B_r}" /> の外で <InlineMath math="0" /> で、<InlineMath math="\Sigma \cap \mathrm{supp}\,X" /> は <InlineMath math="\partial\Sigma" /> と交わらない。</p>
                <p><InlineMath math="\mathrm{div}_\Sigma x = k" /> なので、<InlineMath math="\mathrm{div}_\Sigma X = k\phi(\rho/r) + \phi'(\rho/r)\dfrac{1}{r}\langle\nabla^\Sigma\rho, x\rangle = k\phi(\rho/r) + \phi'(\rho/r)\dfrac{\rho}{r}|\nabla^\Sigma\rho|^2" /> である（<InlineMath math="\langle\nabla^\Sigma\rho, x\rangle = \langle x^T, x\rangle/\rho = |x^T|^2/\rho = \rho|\nabla^\Sigma\rho|^2" />）。<InlineMath math="\Sigma" /> は極小なので、Corollary 3.1-1（境界項は <InlineMath math="X" /> の台が境界と交わらないので <InlineMath math="0" />）から、<InlineMath math="\displaystyle\int_\Sigma\mathrm{div}_\Sigma X\,dA = 0" /> で、次が成り立つ。</p>
                <BlockMath math="k\int_\Sigma\phi\Bigl(\frac{\rho}{r}\Bigr)dA = -\int_\Sigma\phi'\Bigl(\frac{\rho}{r}\Bigr)\frac{\rho}{r}|\nabla^\Sigma\rho|^2\,dA" />
                <p><InlineMath math="\displaystyle I(r) = \displaystyle\int_\Sigma\phi(\rho/r)\,dA" /> とおくと、<InlineMath math="I'(r) = -\dfrac{1}{r}\displaystyle\int\phi'(\rho/r)\dfrac{\rho}{r}dA" /> である。したがって、上の等式を使って、次の計算ができる。</p>
                <BlockMath math="\begin{aligned}\frac{d}{dr}\bigl(r^{-k}I(r)\bigr) &= r^{-k-1}\bigl(-kI + rI'\bigr) \\ &= r^{-k-1}\int_\Sigma\bigl(-\phi'\bigr)\Bigl(\frac{\rho}{r}\Bigr)\frac{\rho}{r}\bigl(1 - |\nabla^\Sigma\rho|^2\bigr)\,dA \\ &\ge 0\end{aligned}" />
                <p><InlineMath math="-\phi' \ge 0" /> と <InlineMath math="|\nabla^\Sigma\rho| \le 1" /> を使った。したがって、各 <InlineMath math="\phi" /> について <InlineMath math="r^{-k}I(r)" /> は単調非減少である。<InlineMath math="\phi" /> を、<InlineMath math="[0, 1)" /> の指示関数に（単調に）近づけると、<InlineMath math="I(r) \to \mathrm{Area}(\Sigma \cap B_r)" /> で、単調非減少な関数の各点極限は、単調非減少である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">平面と、カテノイドで、単調性公式を確かめましょう。</p>

            <ContentBox type="example" title="Example 3.1-4 (平面とカテノイドでの単調性)">
                <p>平面では、<InlineMath math="\mathrm{Area}(\Sigma \cap B_r(p)) = \pi r^2" />（<InlineMath math="p \in \Sigma" />）で、比 <InlineMath math="\mathrm{Area}/(\pi r^2) = 1" /> は定数である。</p>
                <p>カテノイド <InlineMath math="r = \cosh z" />（<InlineMath math="a = 1" />）の、原点（首の中心で、曲面上の点ではない）を中心とする球 <InlineMath math="B_R(0)" /> との共通部分を考える。曲面上の点 <InlineMath math="(\cosh z\cos\theta, \cosh z\sin\theta, z)" /> は <InlineMath math="|x|^2 = \cosh^2z + z^2" /> で、面積要素は <InlineMath math="\cosh^2z\,dz\,d\theta" /> である。<InlineMath math="\cosh^2z_R + z_R^2 = R^2" /> の解を <InlineMath math="z_R" /> とすると、<InlineMath math="\displaystyle \mathrm{Area}(\Sigma \cap B_R) = 2\pi\int_{-z_R}^{z_R}\cosh^2z\,dz = 2\pi(z_R + \sinh z_R\cosh z_R)" /> である。比 <InlineMath math="\mathrm{Area}/(\pi R^2)" /> は、次の値をとる。</p>
                <BlockMath math="\begin{aligned}&R = 2:\ 1.667,\quad R = 3:\ 1.677,\quad R = 5:\ 1.753, \\ &R = 10:\ 1.875,\quad R = 20:\ 1.948\end{aligned}" />
                <p>単調に増加し、<InlineMath math="R \to \infty" /> で <InlineMath math="2" />（上と下の 2 枚の平面にほぼ重なるので、面積が <InlineMath math="2\pi R^2" /> に近づく）に近づく。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>Example 3.1-4 のカテノイド <InlineMath math="r = \cosh z" /> の、原点を中心とする球 <InlineMath math="B_R" /> に含まれる面積の比 <InlineMath math="\mathrm{Area}(\Sigma \cap B_R)/(\pi R^2)" />。<InlineMath math="R = 2, 3, 5, 10, 20" /> で <InlineMath math="1.667, 1.677, 1.753, 1.875, 1.948" /> と単調に増え、<InlineMath math="R \to \infty" /> で <InlineMath math="2" /> に近づく。</>}>
                <FigCatenoidDensity />
            </Figure>

            <p className="leading-relaxed">単調性公式から、極小曲面の面積について、下からの評価が得られます。</p>

            <ContentBox type="corollary" title="Corollary 3.1-2 (面積の下界)">
                <p><InlineMath math="\Sigma^k \subset \mathbb{R}^N" /> を極小曲面とし、<InlineMath math="p \in \Sigma \setminus \partial\Sigma" /> で、<InlineMath math="B_R(p) \cap \partial\Sigma = \emptyset" /> とする。このとき、<InlineMath math="0 < r < R" /> に対し、次が成り立つ。</p>
                <BlockMath math="\mathrm{Area}(\Sigma \cap B_r(p)) \ge \omega_kr^k" />
                <p>ここで、<InlineMath math="\omega_k" /> は <InlineMath math="\mathbb{R}^k" /> の単位球の体積である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Sigma" /> は <InlineMath math="p" /> で滑らかなので、<InlineMath math="r \to 0" /> で <InlineMath math="\mathrm{Area}(\Sigma \cap B_r(p))/r^k \to \omega_k" /> である（接平面で近似される）。Theorem 3.1-2 により、比は <InlineMath math="r" /> について単調非減少なので、<InlineMath math="r^{-k}\mathrm{Area}(\Sigma \cap B_r(p)) \ge \omega_k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">カテノイドの首の円周上の点を中心にして、面積の下界を数値で確かめてみましょう。</p>

            <ContentBox type="example" title="Example 3.1-5 (カテノイドの面積の下界)">
                <p>カテノイド <InlineMath math="r = \cosh z" /> 上の点 <InlineMath math="p = (1, 0, 0)" />（首の円周上）を中心とする球 <InlineMath math="B_\rho(p)" /> に含まれる面積を、数値積分（面積要素 <InlineMath math="\cosh^2z\,dz\,d\theta" />、<InlineMath math="|x - p|^2 = \cosh^2z - 2\cosh z\cos\theta + 1 + z^2 < \rho^2" /> の領域）で求めると、次のようになる。</p>
                <BlockMath math="\begin{aligned}&\rho = 0.25:\ 0.1979,\quad \rho = 0.5:\ 0.8092, \\ &\rho = 1:\ 3.4975,\quad \rho = 2:\ 18.281\end{aligned}" />
                <p>これらは、Corollary 3.1-2 の下界 <InlineMath math="\pi\rho^2 = 0.1963,\ 0.7854,\ 3.1416,\ 12.566" /> をそれぞれ上回る。比は <InlineMath math="1.008,\ 1.030,\ 1.113,\ 1.455" /> と単調に増えている。</p>
            </ContentBox>

            <p className="leading-relaxed">単調性公式は、極小曲面が、点の近くでどのくらいの質量をもつかを、全体の形から切り離して評価します。この性質は、次の節の安定性、3.4 節の幾何学的測度論、3.5 節のベルンシュタインの定理で、繰り返し使います。</p>

            <ContentBox type="remark" title="一般の余次元と平均曲率が有界な曲面">
                <p>単調性公式は、余次元によらず（<InlineMath math="N - k" /> が何でも）成り立ちます。証明では、法成分が出てこないことを使いました。さらに、平均曲率が有界（<InlineMath math="|\vec{H}| \le \Lambda" />）の場合にも、<InlineMath math="e^{\Lambda r}r^{-k}\mathrm{Area}(\Sigma \cap B_r(p))" /> が単調非減少であることが示されます（証明は、等式の右辺に平均曲率の項が加わる）。</p>
                <p>極限として得られる <InlineMath math="\displaystyle \Theta(p) = \lim_{r\to0}\dfrac{\mathrm{Area}(\Sigma \cap B_r(p))}{\omega_kr^k}" /> を、<InlineMath math="p" /> における密度といい、滑らかな点では <InlineMath math="1" /> です。密度が <InlineMath math="1" /> に近い点では、曲面が正則であることを主張するアラードの正則性定理が、3.4 節以降の議論の基礎になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、面積の第一変分から、極小曲面の方程式と、面積の増加に関する単調性を導きました。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>グラフの面積汎関数 <InlineMath math="\mathcal{A}(u) = \int\sqrt{1 + |\nabla u|^2}" /> の臨界点は、極小曲面方程式 <InlineMath math="\mathrm{div}(\nabla u/\sqrt{1 + |\nabla u|^2}) = 0" /> を満たし、この左辺は平均曲率ベクトルの法線成分である。</li>
                    <li>一般の曲面の第一変分公式は、<InlineMath math="\displaystyle -k\int\langle\vec{H}, X\rangle + \int_{\partial\Sigma}\langle X, \eta\rangle" /> で、境界項がある。極小曲面では境界項だけになる。</li>
                    <li>極小曲面では、面積 <InlineMath math="\mathrm{Area}(\Sigma \cap B_r(p))/r^k" /> が <InlineMath math="r" /> について単調非減少である（単調性公式）。</li>
                    <li>単調性公式から、面積の下界 <InlineMath math="\mathrm{Area}(\Sigma \cap B_r(p)) \ge \omega_kr^k" /> が導かれる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
