import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigCatenoidInstability } from '../figures/Figures';

export default function SecondVariationStability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、極小曲面を、面積の臨界点として捉え、第一変分が <InlineMath math="0" /> になることを調べました。臨界点が、実際に面積の極小値を与えるか（それとも鞍点か）を判定するには、第二変分を調べる必要があります。一変数関数の臨界点で、2 階微分の符号を調べるのと同じ考え方です。針金に張ったシャボン膜が、実際に現れるのは、面積が（少なくとも局所的に）最小のものです。</p>

            <p className="leading-relaxed">この節では、超曲面（余次元 <InlineMath math="1" /> の曲面）の、法線方向の変分に対する第二変分公式を導きます。第二変分は、ヤコビ作用素 <InlineMath math="L = \Delta + |A|^2" /> の 2 次形式で書けます。この 2 次形式が非負である極小曲面を、安定という概念で定め、正のヤコビ場の存在から、安定性を示す方法を述べます。最後に、キャリブレーションという方法で、面積最小性を直接示します。以下、<InlineMath math="\Sigma^n \subset \mathbb{R}^{n+1}" /> は、向きづけられた超曲面で、単位法ベクトル <InlineMath math="\nu" /> をもつものとし、<InlineMath math="|A|^2" /> は第二基本形式の長さの 2 乗（主曲率の 2 乗和）、<InlineMath math="\Delta" /> は <InlineMath math="\Sigma" /> のラプラス＝ベルトラミ作用素です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第二変分公式</h2>

            <p className="leading-relaxed">超曲面の変分を、法線方向への変位 <InlineMath math="f\nu" /> で与え、その平均曲率の変化を調べます。ここで、<InlineMath math="h = \langle n\vec{H}, \nu\rangle" /> を、<InlineMath math="\nu" /> に関する平均曲率（主曲率の和）とします。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (平均曲率の変分)">
                <p>超曲面 <InlineMath math="\Sigma^n \subset \mathbb{R}^{n+1}" /> と、<InlineMath math="f \in C_c^\infty(\Sigma)" /> に対し、<InlineMath math="F_s(x) = x + sf(x)\nu(x)" /> とおく。<InlineMath math="\Sigma_s = F_s(\Sigma)" /> の、点 <InlineMath math="F_s(x)" /> における平均曲率を <InlineMath math="h_s(x)" /> とすると、次が成り立つ。</p>
                <BlockMath math="\frac{d}{ds}\Big|_{s=0}h_s(x) = \Delta f(x) + |A|^2(x)f(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Sigma" /> の局所座標 <InlineMath math="(x^1, \ldots, x^n)" /> をとり、<InlineMath math="g_{ij} = \langle\partial_ix, \partial_jx\rangle" />、<InlineMath math="h_{ij} = \langle\partial_i\partial_jx, \nu\rangle" /> とおく。形状作用素は <InlineMath math="\partial_i\nu = -h_i^ke_k" /> で、<InlineMath math="|A|^2 = h^{ij}h_{ij}" />、<InlineMath math="h = g^{ij}h_{ij}" /> である。<InlineMath math="\partial_iF_s = \partial_ix + s(\partial_if\,\nu + f\partial_i\nu)" /> なので、<InlineMath math="s" /> の 1 次まで、<InlineMath math="g_{ij}(s) = g_{ij} - 2sf\,h_{ij}" />、<InlineMath math="g^{ij}(s) = g^{ij} + 2sf\,h^{ij}" /> である。単位法ベクトルは <InlineMath math="\nu_s = \nu - s\nabla f + O(s^2)" /> である。</p>
                <p>次に、<InlineMath math="\partial_i\partial_jF_s = \partial_i\partial_jx + s(\partial_i\partial_jf\,\nu + \partial_if\,\partial_j\nu + \partial_jf\,\partial_i\nu + f\partial_i\partial_j\nu)" /> である。<InlineMath math="\nu_s" /> との内積をとると、<InlineMath math="\langle\partial_i\partial_jx, -s\nabla f\rangle = -s\Gamma_{ij}^k\partial_kf" />（<InlineMath math="\partial_i\partial_jx" /> の接成分がクリストッフェル記号 <InlineMath math="\Gamma_{ij}^k" /> で書ける）、<InlineMath math="\langle\partial_j\nu, \nu\rangle = 0" />、<InlineMath math="\langle\partial_i\partial_j\nu, \nu\rangle = -\langle\partial_j\nu, \partial_i\nu\rangle = -h_{ik}h_j^k" /> なので、次を得る。</p>
                <BlockMath math="h_{ij}(s) = h_{ij} + s\bigl(\nabla_i\nabla_jf - f\,h_{ik}h_j^k\bigr) + O(s^2)" />
                <p>したがって、<InlineMath math="h_s = g^{ij}(s)h_{ij}(s) = h + s\bigl(2f|A|^2 + \Delta f - f|A|^2\bigr) + O(s^2)" /> で、<InlineMath math="\dfrac{d}{ds}h_s|_{s=0} = \Delta f + |A|^2f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を使うと、第二変分公式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (第二変分公式)">
                <p><InlineMath math="\Sigma^n \subset \mathbb{R}^{n+1}" /> を、極小超曲面（<InlineMath math="h = 0" />）とし、<InlineMath math="f \in C_c^\infty(\Sigma \setminus \partial\Sigma)" /> に対し、<InlineMath math="F_s(x) = x + sf(x)\nu(x)" /> とおく。このとき、次が成り立つ。</p>
                <BlockMath math="\frac{d^2}{ds^2}\Big|_{s=0}\mathrm{Area}(F_s(\Sigma)) = \int_\Sigma\bigl(|\nabla f|^2 - |A|^2f^2\bigr)\,dA" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A(s) = \mathrm{Area}(F_s(\Sigma))" /> とおく。<InlineMath math="\Sigma_s = F_s(\Sigma)" /> は、<InlineMath math="f" /> の台の外では動かないので、第一変分公式（Theorem 3.1-1）から、<InlineMath math="\displaystyle A'(s) = -\displaystyle\int_{\Sigma_s}\langle n\vec{H}_s, V_s\rangle\,dA_s" /> である。ここで、<InlineMath math="V_s = \partial_sF_s = f\nu" /> は、点 <InlineMath math="x" /> では定ベクトルで、<InlineMath math="\nu_s" /> と平行でなく、その差は <InlineMath math="O(s)" /> である。<InlineMath math="n\vec{H}_s = h_s\nu_s" /> で、<InlineMath math="h_0 = 0" /> なので、<InlineMath math="s" /> で微分して <InlineMath math="s = 0" /> とおくと、<InlineMath math="\dfrac{d}{ds}\bigl(h_s\langle\nu_s, f\nu\rangle\,dA_s\bigr)|_{s=0} = \dfrac{dh_s}{ds}\Big|_0f\,dA" /> である。したがって、次を得る。</p>
                <BlockMath math="\begin{aligned}A''(0) &= -\int_\Sigma f\bigl(\Delta f + |A|^2f\bigr)\,dA \\ &= \int_\Sigma\bigl(|\nabla f|^2 - |A|^2f^2\bigr)\,dA\end{aligned}" />
                <p>最後の等号は、<InlineMath math="f" /> が台をコンパクトにもつことから、部分積分で成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第二変分は、作用素 <InlineMath math="L = \Delta + |A|^2" /> の 2 次形式 <InlineMath math="-\int fLf" /> です。この作用素を、ヤコビ作用素とよび、第二変分の符号によって、極小曲面の安定性を定めます。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (ヤコビ作用素と安定性)">
                <p>極小超曲面 <InlineMath math="\Sigma" /> に対し、<b>ヤコビ作用素（Jacobi operator）</b>を、<InlineMath math="L = \Delta + |A|^2" /> で定める。<InlineMath math="Lw = 0" /> を満たす関数 <InlineMath math="w" /> を、<b>ヤコビ場（Jacobi field）</b>という。また、すべての <InlineMath math="f \in C_c^\infty(\Sigma \setminus \partial\Sigma)" /> について、次が成り立つとき、<InlineMath math="\Sigma" /> は<b>安定（stable）</b>であるという。</p>
                <BlockMath math="Q(f) = \int_\Sigma\bigl(|\nabla f|^2 - |A|^2f^2\bigr)\,dA \ge 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (平面とカテノイド)">
                <p>平面では <InlineMath math="|A| = 0" /> で、<InlineMath math="Q(f) = \displaystyle\int|\nabla f|^2 \ge 0" /> なので、安定である。</p>
                <p>カテノイド <InlineMath math="r = \cosh z" /> では、主曲率が <InlineMath math="\pm1/\cosh^2z" /> なので、<InlineMath math="|A|^2 = 2/\cosh^4z" /> である。計量が <InlineMath math="\cosh^2z\,(dz^2 + d\phi^2)" /> と共形的なので、<InlineMath math="\displaystyle\int|\nabla f|^2dA = \int(f_z^2 + f_\phi^2)\,dz\,d\phi" />（2 次元で、共形変換に対し <InlineMath math="\int|\nabla f|^2" /> は不変）で、<InlineMath math="|A|^2dA = 2\,dz\,d\phi/\cosh^2z" /> である。<InlineMath math="\phi" /> によらない関数 <InlineMath math="f(z)" /> では、次が成り立つ。</p>
                <BlockMath math="Q(f) = 2\pi\int\Bigl(f'(z)^2 - \frac{2f(z)^2}{\cosh^2z}\Bigr)dz" />
                <p><InlineMath math="f = 1/\cosh z - 1/\cosh2" />（<InlineMath math="|z| < 2" />）、<InlineMath math="f = 0" />（<InlineMath math="|z| \ge 2" />）をとると、<InlineMath math="f" /> は台がコンパクトで、数値積分で <InlineMath math="\displaystyle\int_{-2}^2\Bigl(f'^2 - \frac{2f^2}{\cosh^2z}\Bigr)dz = -0.680" /> となる。したがって、<InlineMath math="Q(f) = 2\pi\cdot(-0.680) = -4.27 < 0" /> で、カテノイドは安定でない。</p>
                <p>なお、<InlineMath math="f = 1/\cosh z" /> をそのまま使うと、<InlineMath math="\displaystyle\int_{-\infty}^\infty\frac{\sinh^2z - 2}{\cosh^4z}dz = 2 - 3\cdot\frac{4}{3} = -2" />（<InlineMath math="\int\mathrm{sech}^2 = 2" />、<InlineMath math="\int\mathrm{sech}^4 = 4/3" />）で、<InlineMath math="Q = -4\pi" /> である（台はコンパクトでない）。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>Example 3.2-1 のカテノイドでの試験関数 <InlineMath math="f = 1/\cosh z" /> に対する、<InlineMath math="f'^2 = \sinh^2z/\cosh^4z" />（青）と <InlineMath math="2f^2/\cosh^2z = 2/\cosh^4z" />（赤）。<InlineMath math="|z| < \sinh^{-1}\sqrt{2} \approx 1.146" /> では赤が青を上回り、全体の積分 <InlineMath math="\int(f'^2 - 2f^2/\cosh^2z)dz = -2" /> は負である。</>}>
                <FigCatenoidInstability />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">安定性の判定</h2>

            <p className="leading-relaxed">安定性を、2 次形式の符号を直接調べずに判定するために、ヤコビ場を使います。まず、平行移動から作られるヤコビ場を示します。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (平行移動のヤコビ場)">
                <p><InlineMath math="\Sigma^n \subset \mathbb{R}^{n+1}" /> を極小超曲面とし、<InlineMath math="e \in \mathbb{R}^{n+1}" /> を定ベクトルとする。このとき、<InlineMath math="w = \langle e, \nu\rangle" /> は、ヤコビ場である。</p>
                <BlockMath math="\Delta w + |A|^2w = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Sigma_s = \Sigma + se" />（平行移動）は、すべて極小で、点 <InlineMath math="x + se \in \Sigma_s" /> での平均曲率は <InlineMath math="0" /> である。この変分を、法線成分 <InlineMath math="w\nu" /> と接成分 <InlineMath math="e^T" /> に分けると、<InlineMath math="\Sigma_s" /> は、法線方向の変分 <InlineMath math="x \mapsto x + sw(x)\nu(x)" /> と、接線方向の再パラメータ付けの合成と、<InlineMath math="O(s^2)" /> の差を除いて等しい。接線方向の動きは、<InlineMath math="h \equiv 0" /> なので、平均曲率の変化に寄与しない（<InlineMath math="\langle e^T, \nabla h\rangle = 0" />）。したがって、Lemma 3.2-1 により、<InlineMath math="0 = \dfrac{d}{ds}h_s = \Delta w + |A|^2w" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">平行移動から作られるヤコビ場を、具体的な曲面で確かめましょう。</p>

            <ContentBox type="example" title="Example 3.2-2 (らせん面のヤコビ場)">
                <p>Example 3.1-2 のらせん面 <InlineMath math="z = \arctan(y/x)" /> では、上向き単位法ベクトル <InlineMath math="\nu = (-\nabla u, 1)/W" /> の <InlineMath math="z" /> 成分 <InlineMath math="w = \langle e_3, \nu\rangle = 1/W = r/\sqrt{r^2 + 1}" /> は、<InlineMath math="r > 0" /> で正のヤコビ場である（Proposition 3.2-1 で <InlineMath math="e = e_3" />）。平面 <InlineMath math="z = c" /> では <InlineMath math="w = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">正のヤコビ場が存在すれば、安定性が従います。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (正のヤコビ場と安定性)">
                <p>極小超曲面 <InlineMath math="\Sigma" /> 上に、<InlineMath math="w > 0" /> で <InlineMath math="Lw = 0" /> を満たす関数 <InlineMath math="w" /> があれば、<InlineMath math="\Sigma" /> は安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \in C_c^\infty(\Sigma \setminus \partial\Sigma)" /> とし、<InlineMath math="\varphi = f/w" /> とおく（<InlineMath math="w > 0" /> なので滑らか）。<InlineMath math="\nabla f = w\nabla\varphi + \varphi\nabla w" /> から、次が成り立つ。</p>
                <BlockMath math="|\nabla f|^2 = w^2|\nabla\varphi|^2 + \langle\nabla w, \nabla(\varphi^2w)\rangle" />
                <p>最後の項は、<InlineMath math="\langle\nabla w, \nabla(\varphi^2w)\rangle = \varphi^2|\nabla w|^2 + 2w\varphi\langle\nabla w, \nabla\varphi\rangle" /> で、<InlineMath math="|\nabla f|^2" /> の展開の残りの 2 項と一致する。部分積分と <InlineMath math="\Delta w = -|A|^2w" /> を使うと、<InlineMath math="\displaystyle\int\langle\nabla w, \nabla(\varphi^2w)\rangle = -\int\varphi^2w\,\Delta w = \int|A|^2\varphi^2w^2 = \int|A|^2f^2" /> である。したがって、<InlineMath math="Q(f) = \displaystyle\int w^2|\nabla\varphi|^2 \ge 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">極小グラフは、<InlineMath math="z" /> 方向の平行移動から作られる、正のヤコビ場をもつので、安定です。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (極小グラフの安定性)">
                <p>極小曲面方程式を満たす関数 <InlineMath math="u" /> のグラフは、安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>グラフの上向き単位法ベクトル <InlineMath math="\nu = (-\nabla u, 1)/W" /> に対し、<InlineMath math="w = \langle e_{n+1}, \nu\rangle = 1/W > 0" /> で、Proposition 3.2-1 により、ヤコビ場である。Theorem 3.2-2 を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、極小グラフに対して、正のヤコビ場が具体的に作れることを、シェルクの曲面で確かめましょう。</p>

            <ContentBox type="example" title="Example 3.2-3 (シェルクの曲面の安定性)">
                <p><InlineMath math="u(x, y) = \log\cos y - \log\cos x" />（<InlineMath math="|x|, |y| < \pi/2" />）を考える。<InlineMath math="u_x = \tan x" />、<InlineMath math="u_y = -\tan y" />、<InlineMath math="u_{xx} = \sec^2x" />、<InlineMath math="u_{yy} = -\sec^2y" />、<InlineMath math="u_{xy} = 0" /> である。極小曲面方程式に <InlineMath math="W^3" /> を掛けた形 <InlineMath math="(1 + u_y^2)u_{xx} - 2u_xu_yu_{xy} + (1 + u_x^2)u_{yy} = 0" /> の左辺は、<InlineMath math="\sec^2y\sec^2x - \sec^2x\sec^2y = 0" /> となり、<InlineMath math="u" /> は極小曲面方程式を満たす（シェルクの曲面）。したがって、グラフは安定で、ヤコビ場は <InlineMath math="w = 1/W = (1 + \tan^2x + \tan^2y)^{-1/2} > 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、キャリブレーションを使って、面積最小性を直接示す方法を述べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">キャリブレーション</h2>

            <p className="leading-relaxed">安定性は、近くの曲面と面積を比べる局所的な性質です。キャリブレーションは、閉じた微分形式を使って、境界を共有する、すべての曲面と面積を比べる方法です。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (キャリブレーション)">
                <p><InlineMath math="\mathbb{R}^N" /> 上の閉じた <InlineMath math="k" /> 次微分形式 <InlineMath math="\omega" />（<InlineMath math="d\omega = 0" />）で、すべての <InlineMath math="k" /> 次元の向きづけられた接平面 <InlineMath math="\xi" />（単位 <InlineMath math="k" /> ベクトル）に対し、<InlineMath math="\omega(\xi) \le 1" /> となるものを、<b>キャリブレーション（calibration）</b>という。向きづけられた <InlineMath math="k" /> 次元部分多様体 <InlineMath math="\Sigma" /> が、<InlineMath math="\omega|_\Sigma = dA" />（<InlineMath math="\Sigma" /> の面積形式）を満たすとき、<InlineMath math="\Sigma" /> は <InlineMath math="\omega" /> に関して<b>キャリブレートされている</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-4 (平面のキャリブレーション)">
                <p><InlineMath math="\mathbb{R}^3" /> の、<InlineMath math="xy" /> 平面 <InlineMath math="\Sigma = \{z = 0\}" /> を考える。2 次形式 <InlineMath math="\omega = dx\wedge dy" /> は閉じていて、単位 2 ベクトル <InlineMath math="\xi" /> に対し、<InlineMath math="\omega(\xi) = \langle\xi, e_1 \wedge e_2\rangle \le 1" /> である。<InlineMath math="\Sigma" /> 上では <InlineMath math="\omega|_\Sigma = dx\wedge dy = dA" /> なので、<InlineMath math="\Sigma" /> は <InlineMath math="\omega" /> に関してキャリブレートされている。</p>
            </ContentBox>

            <p className="leading-relaxed">平面のキャリブレーションに続いて、キャリブレートされた曲面が、面積最小であることを示しましょう。</p>

            <ContentBox type="theorem" title="Theorem 3.2-3 (キャリブレートされた曲面の面積最小性)">
                <p><InlineMath math="\omega" /> をキャリブレーションとし、<InlineMath math="\Sigma" /> を、<InlineMath math="\omega" /> に関してキャリブレートされた、コンパクトな <InlineMath math="k" /> 次元の向きづけられた部分多様体とする。<InlineMath math="\Sigma'" /> を、<InlineMath math="\partial\Sigma' = \partial\Sigma" /> で、<InlineMath math="\Sigma - \Sigma'" /> が、ある <InlineMath math="(k+1)" /> 次元のコンパクトな領域 <InlineMath math="D" /> の境界（<InlineMath math="\partial D = \Sigma - \Sigma'" /> の意味）となるものとする。このとき、次が成り立つ。</p>
                <BlockMath math="\mathrm{Area}(\Sigma) \le \mathrm{Area}(\Sigma')" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\omega|_\Sigma = dA" /> より、<InlineMath math="\displaystyle \mathrm{Area}(\Sigma) = \displaystyle\int_\Sigma\omega" /> である。ストークスの定理と <InlineMath math="d\omega = 0" /> から、<InlineMath math="\displaystyle\int_\Sigma\omega - \int_{\Sigma'}\omega = \int_{\partial D}\omega = \int_Dd\omega = 0" /> である。キャリブレーションの条件 <InlineMath math="\omega(\xi) \le 1" /> により、<InlineMath math="\displaystyle\int_{\Sigma'}\omega \le \mathrm{Area}(\Sigma')" /> である。したがって、<InlineMath math="\displaystyle \mathrm{Area}(\Sigma) = \displaystyle\int_\Sigma\omega = \int_{\Sigma'}\omega \le \mathrm{Area}(\Sigma')" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">極小グラフは、キャリブレーションをもち、同じ境界をもつ、どの曲面よりも面積が小さくなります。</p>

            <ContentBox type="example" title="Example 3.2-5 (極小グラフのキャリブレーション)">
                <p><InlineMath math="u" /> が <InlineMath math="\Omega" /> 上で極小曲面方程式を満たすとする。<InlineMath math="\Omega \times \mathbb{R}" /> 上のベクトル場 <InlineMath math="N(x, z) = (-\nabla u(x), 1)/W(x)" /> は、<InlineMath math="z" /> によらないので、<InlineMath math="\mathrm{div}\,N = -\mathrm{div}(\nabla u/W) = 0" /> である。<InlineMath math="n" /> 次形式 <InlineMath math="\omega = \iota_N(dx^1\wedge\cdots\wedge dx^n\wedge dz)" /> は、<InlineMath math="d\omega = (\mathrm{div}\,N)\,dx^1\wedge\cdots\wedge dz = 0" /> で閉じていて、単位 <InlineMath math="n" /> 平面 <InlineMath math="\xi" /> の単位法ベクトルを <InlineMath math="\nu_\xi" /> とすると、<InlineMath math="\omega(\xi) = \langle N, \nu_\xi\rangle \le 1" /> である。グラフ上では <InlineMath math="N = \nu" /> なので、<InlineMath math="\omega|_{\Sigma_u} = dA" /> で、グラフは <InlineMath math="\omega" /> に関してキャリブレートされている。</p>
                <p>たとえば、<InlineMath math="\Omega" /> を単位円板、<InlineMath math="u \equiv 0" />（平面の円板、面積 <InlineMath math="\pi" />）とし、競合する曲面 <InlineMath math="\Sigma'" /> を、同じ境界の単位円周をもつ、上半球面（面積 <InlineMath math="2\pi" />）とする。<InlineMath math="\Sigma_u" /> と <InlineMath math="\Sigma'" /> は、半球の領域 <InlineMath math="D" /> を囲むので、Theorem 3.2-3 から、<InlineMath math="\mathrm{Area}(\Sigma_u) = \pi \le 2\pi = \mathrm{Area}(\Sigma')" /> が従う。実際に、<InlineMath math="\pi \le 2\pi" /> が成り立っている。</p>
            </ContentBox>

            <p className="leading-relaxed">安定性が、局所的な（近くの曲面との）比較であるのに対し、キャリブレーションは、大域的な最小性を与えます。</p>

            <ContentBox type="remark" title="指数と安定性の一般化">
                <p>極小曲面 <InlineMath math="\Sigma" /> の指数とは、2 次形式 <InlineMath math="Q" /> が負になる部分空間の次元の最大値（コンパクトな台をもつ関数のなす空間で）です。安定な極小曲面は、指数が <InlineMath math="0" /> です。カテノイドの指数は <InlineMath math="1" /> で、全曲率が有限な完備極小曲面については、指数が、ガウス写像の次数と関係づけられます（フィッシャー＝コルブリー、ロサーダの結果）。</p>
                <p>3 次元ユークリッド空間の、完備な安定極小曲面は、平面に限る、というのが、フィッシャー＝コルブリー＝シェーン、ドカルモ＝ペンの定理（1980）で、3.5 節のベルンシュタインの定理の背景にあります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、極小曲面が、面積の臨界点であるだけでなく、第二変分の符号で分類されること、キャリブレーションによって大域的な最小性が従う場合があることを見ました。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極小超曲面の法線方向の変分 <InlineMath math="f\nu" /> に対し、第二変分は <InlineMath math="Q(f) = \int(|\nabla f|^2 - |A|^2f^2)" /> で、ヤコビ作用素 <InlineMath math="L = \Delta + |A|^2" /> の 2 次形式である。</li>
                    <li><InlineMath math="Q \ge 0" /> のとき安定という。平面は安定で、カテノイドは安定でない（試験関数 <InlineMath math="1/\cosh z" /> で <InlineMath math="Q = -4\pi" />）。</li>
                    <li>正のヤコビ場があれば安定で、極小グラフには <InlineMath math="w = 1/W > 0" /> がある。</li>
                    <li>閉じた形式 <InlineMath math="\omega" /> でキャリブレートされた曲面は、境界を共有する曲面のうち面積が最小である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
