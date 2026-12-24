import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigHodgeMinimal } from '../figures/Figures';

export default function HarmonicRepresentativesAndBochnerTechnique() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、閉じたリーマン多様体上のホッジ分解 <InlineMath math="\Omega^k = \mathcal{H}^k \oplus d\Omega^{k-1} \oplus \delta\Omega^{k+1}" /> を示しました。4-7 微分幾何II の Proposition 9.2-3（ホッジの定理）は、ここから、<InlineMath math="\mathcal{H}^k \cong H^k_{\mathrm{dR}}(M)" />、つまり、各コホモロジー類がただ 1 つの調和代表元をもつことを導いていました。この節の前半では、調和代表元が、類の中で <InlineMath math="L^2" /> ノルム（エネルギー）が最小の元であることを示します。これは、後の章の変分的な議論の、最初の例です。</p>

            <p className="leading-relaxed">後半は、<b>ボホナーの技法</b>です。ホッジ＝ラプラシアン <InlineMath math="\Delta_H" /> は、計量だけでなく曲率に依存するので、曲率の符号が、調和形式の存在を制限します。具体的には、1 形式について、<InlineMath math="\Delta_H" /> とボホナー・ラプラシアン <InlineMath math="\nabla^*\nabla" /> の差が、リッチ曲率で書ける（ヴァイツェンベック公式）ことを示します。そこから、リッチ曲率が非負なら調和 1 形式は平行で <InlineMath math="b_1 \le n" />、正なら <InlineMath math="b_1 = 0" /> になることと、負のリッチ曲率の多様体にはキリング場がないことを導きます。部分積分と曲率の符号だけで、位相的な結論が得られることが、この節の主題です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">調和代表元とエネルギー最小性</h2>

            <p className="leading-relaxed">閉形式 <InlineMath math="\alpha" /> のコホモロジー類は、<InlineMath math="\alpha + d\Omega^{k-1}" /> です。この集合の中で、<InlineMath math="L^2" /> ノルムが最小の元を探すと、調和形式が現れます。Corollary 1.3-1 の分解で、閉形式の余完全成分が消えることが鍵です。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (調和代表元の最小性)">
                <p>閉じた向きづけられたリーマン多様体上で、閉形式 <InlineMath math="\alpha \in \Omega^k" /> に対し、<InlineMath math="H\alpha" /> は、類 <InlineMath math="\alpha + d\Omega^{k-1}" /> の中で、<InlineMath math="L^2" /> ノルムが最小のただ 1 つの元である。さらに、次が成り立つ。</p>
                <BlockMath math="\|\alpha\|^2 = \|H\alpha\|^2 + \|\alpha - H\alpha\|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d\alpha = 0" /> なので、Theorem 1.3-2 の証明と同様に、<InlineMath math="\alpha = H\alpha + d\delta G\alpha" /> である。<InlineMath math="H\alpha \perp d\Omega^{k-1}" /> なので、任意の <InlineMath math="\gamma \in \Omega^{k-1}" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|\alpha + d\gamma\|^2 = \|H\alpha\|^2 + \|d(\delta G\alpha + \gamma)\|^2 \ge \|H\alpha\|^2" />
                <p>等号は、<InlineMath math="d(\delta G\alpha + \gamma) = 0" />、つまり <InlineMath math="\alpha + d\gamma = H\alpha" /> のときに限る。<InlineMath math="\gamma = 0" /> とおくと、第 1 の等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この最小性を、トーラス上の具体的な閉形式で確かめます。</p>

            <ContentBox type="example" title="Example 1.4-1 (トーラスの調和代表元)">
                <p><InlineMath math="T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2" />（平坦計量）上で、<InlineMath math="\beta = \sin x\sin y" /> とおき、閉形式 <InlineMath math="\alpha = dx + d\beta" /> を考える。<InlineMath math="\alpha = (1 + \cos x\sin y)\,dx + \sin x\cos y\,dy" /> で、類 <InlineMath math="[\alpha] = [dx]" /> の調和代表元は <InlineMath math="h = dx" /> である（Example 1.2-3）。</p>
                <p><InlineMath math="\displaystyle \|h\|^2 = \displaystyle\int_0^{2\pi}\!\!\int_0^{2\pi}1\,dx\,dy = 4\pi^2" /> である。<InlineMath math="d\beta = \cos x\sin y\,dx + \sin x\cos y\,dy" /> で、<InlineMath math="\|d\beta\|^2 = \displaystyle\int(\cos^2x\sin^2y + \sin^2x\cos^2y) = \pi^2 + \pi^2 = 2\pi^2" /> である。<InlineMath math="(h, d\beta) = \displaystyle\int\cos x\sin y = 0" /> なので、<InlineMath math="\|\alpha\|^2 = 4\pi^2 + 2\pi^2 = 6\pi^2" /> である。実際に、<InlineMath math="\|\alpha\|^2 = \displaystyle\int\bigl((1 + \cos x\sin y)^2 + \sin^2x\cos^2y\bigr) = 4\pi^2 + 0 + \pi^2 + \pi^2" /> で、一致する。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>Example 1.4-1 の <InlineMath math="\alpha = dx + d\beta" /> の <InlineMath math="L^2" /> ノルム。調和成分 <InlineMath math="h = dx" />（<InlineMath math="\|h\| = 2\pi" />）と完全成分 <InlineMath math="d\beta" />（<InlineMath math="\|d\beta\| = \sqrt{2}\pi" />）は直交し、<InlineMath math="\|\alpha\| = \sqrt{6}\pi" /> である。<InlineMath math="\alpha + d\gamma" /> の形のどの元も、<InlineMath math="h" /> より短くならない。</>}>
                <FigHodgeMinimal />
            </Figure>

            <p className="leading-relaxed">調和形式は、類の中の「最も短い代表元」です。次に、ホッジ＝ラプラシアンが、曲率とどう関係するかを調べます。そのために、もう 1 つのラプラシアンを導入します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヴァイツェンベック公式</h2>

            <p className="leading-relaxed">レビ＝チビタ接続 <InlineMath math="\nabla" /> に対し、2 階の共変微分 <InlineMath math="\nabla^2_{X,Y} = \nabla_X\nabla_Y - \nabla_{\nabla_XY}" /> を考えます。正規直交基底 <InlineMath math="e_1, \ldots, e_n" /> で、その和（トレース）をとったものが、ボホナー・ラプラシアンです。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (ボホナー・ラプラシアン)">
                <p>形式 <InlineMath math="\omega" /> に対し、次で定める作用素 <InlineMath math="\nabla^*\nabla" /> を、<b>ボホナー・ラプラシアン（Bochner Laplacian）</b>、またはラフ・ラプラシアン（rough Laplacian）という。</p>
                <BlockMath math="\nabla^*\nabla\omega = -\sum_{i=1}^n\nabla^2_{e_i,e_i}\omega" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (平坦空間のボホナー・ラプラシアン)">
                <p>平坦な <InlineMath math="\mathbb{R}^n" /> や、平坦トーラス <InlineMath math="T^n" /> では、座標 <InlineMath math="x^i" /> に対して <InlineMath math="\nabla_{\partial_i}dx^j = 0" /> なので、<InlineMath math="\displaystyle \nabla^*\nabla(\sum f_I\,dx^I) = \sum(-\sum_j\partial_j^2f_I)\,dx^I" /> である。Example 1.2-1 により、<InlineMath math="\nabla^*\nabla = \Delta_H" /> である。曲率が <InlineMath math="0" /> なので、2 つのラプラシアンの間に差がない。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\nabla^*\nabla" /> という記号は、<InlineMath math="\nabla" /> の形式的随伴の合成であることを表しています。実際に、次のことが成り立ちます。これは、<InlineMath math="\Delta_H" /> について、<InlineMath math="(\Delta_H\alpha, \alpha) = \|d\alpha\|^2 + \|\delta\alpha\|^2" /> を示したのと同じ形の関係です。</p>

            <ContentBox type="proposition" title={<span>Proposition 1.4-1 (<InlineMath math="\nabla^*\nabla" /> の随伴性)</span>}>
                <p>閉じた向きづけられたリーマン多様体上の形式 <InlineMath math="\omega, \eta" /> に対し、次が成り立つ。特に、<InlineMath math="(\nabla^*\nabla\omega, \omega) = \|\nabla\omega\|^2 \ge 0" /> である。</p>
                <BlockMath math="(\nabla^*\nabla\eta, \omega) = (\nabla\eta, \nabla\omega) = \int_M\sum_i\langle\nabla_{e_i}\eta, \nabla_{e_i}\omega\rangle\,\mathrm{vol}_g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ベクトル場 <InlineMath math="V" /> を <InlineMath math="g(V, Y) = \langle\nabla_Y\eta, \omega\rangle" /> で定める。点 <InlineMath math="p" /> で <InlineMath math="\nabla e_i = 0" /> となる正規直交基底をとると、<InlineMath math="p" /> で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \mathrm{div}\,V &= \sum_ie_i\langle\nabla_{e_i}\eta, \omega\rangle \\ &= \sum_i\langle\nabla_{e_i}\nabla_{e_i}\eta, \omega\rangle \\ &\quad + \sum_i\langle\nabla_{e_i}\eta, \nabla_{e_i}\omega\rangle \end{aligned}" />
                <p><InlineMath math="p" /> で <InlineMath math="\nabla_{e_i}\nabla_{e_i}\eta = \nabla^2_{e_i,e_i}\eta" /> なので、第 1 項は <InlineMath math="-\langle\nabla^*\nabla\eta, \omega\rangle" /> である。発散定理（4-7 微分幾何II の Theorem 2.4-1）により <InlineMath math="\displaystyle\int_M\mathrm{div}\,V = 0" /> なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ホッジ＝ラプラシアンとボホナー・ラプラシアンの差が、曲率の項だけであることを、1 形式について示します。これを、ヴァイツェンベック公式、または、ボホナーの公式といいます。リッチテンソルは、<InlineMath math="\mathrm{Ric}(Y, Z) = g(\mathrm{Ric}(Y), Z)" /> により、<InlineMath math="(1,1)" /> テンソル <InlineMath math="\mathrm{Ric}: TM \to TM" /> とみなします。<InlineMath math="\omega \in \Omega^1" /> に対し、<InlineMath math="\mathrm{Ric}(\omega)" /> を <InlineMath math="\mathrm{Ric}(\omega)(X) = \omega(\mathrm{Ric}(X))" /> で定めます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (ヴァイツェンベック公式（1 形式）)">
                <p>1 形式 <InlineMath math="\omega" /> に対し、次が成り立つ。</p>
                <BlockMath math="\Delta_H\omega = \nabla^*\nabla\omega + \mathrm{Ric}(\omega)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="p" /> で <InlineMath math="\nabla e_i = 0" /> となる正規直交基底をとり、<InlineMath math="p" /> で計算する。<InlineMath math="\omega" /> の共変微分を <InlineMath math="\nabla_i = \nabla_{e_i}" /> と略す。トーションがないことから、<InlineMath math="d\omega(Y, Z) = (\nabla_Y\omega)(Z) - (\nabla_Z\omega)(Y)" /> で、<InlineMath math="\displaystyle \delta\omega = -\sum_i(\nabla_i\omega)(e_i)" /> である（Proposition 1.1-3）。</p>
                <p><InlineMath math="d\omega" /> をさらに共変微分すると、<InlineMath math="(\nabla_X d\omega)(Y, Z) = (\nabla^2_{X,Y}\omega)(Z) - (\nabla^2_{X,Z}\omega)(Y)" /> である。したがって、次を得る。</p>
                <BlockMath math="\begin{aligned} (\delta d\omega)(e_j) &= -\sum_i(\nabla_id\omega)(e_i, e_j) \\ &= (\nabla^*\nabla\omega)(e_j) \\ &\quad + \sum_i(\nabla^2_{e_i,e_j}\omega)(e_i) \end{aligned}" />
                <p>また、<InlineMath math="\displaystyle (d\delta\omega)(e_j) = e_j(\delta\omega) = -\sum_i(\nabla^2_{e_j,e_i}\omega)(e_i)" /> である。2 式の和をとる。</p>
                <BlockMath math="\begin{aligned} (\Delta_H\omega)(e_j) &= (\nabla^*\nabla\omega)(e_j) \\ &\quad + \sum_i\bigl(\nabla^2_{e_i,e_j}\omega - \nabla^2_{e_j,e_i}\omega\bigr)(e_i) \end{aligned}" />
                <p>最後の項を、曲率で表す。トーションがないので、<InlineMath math="\nabla^2_{X,Y} - \nabla^2_{Y,X} = \nabla_X\nabla_Y - \nabla_Y\nabla_X - \nabla_{[X,Y]}" /> は、曲率作用素 <InlineMath math="R(X, Y)" /> の、1 形式への作用である。これは導分なので、<InlineMath math="\bigl(R(X, Y)\omega\bigr)(Z) = -\omega(R(X, Y)Z)" /> である（<InlineMath math="R(X, Y)(\omega(Z)) = 0" /> による）。<InlineMath math="R(e_i, e_j)e_i = -R(e_j, e_i)e_i" /> より、次を得る。</p>
                <BlockMath math="\begin{aligned} \sum_i\bigl(R(e_i, e_j)\omega\bigr)(e_i) &= \sum_i\omega\bigl(R(e_j, e_i)e_i\bigr) \\ &= \omega(\mathrm{Ric}(e_j)) \end{aligned}" />
                <p>ここで、<InlineMath math="\displaystyle \mathrm{Ric}(Z) = \sum_iR(Z, e_i)e_i" />（4-7 微分幾何II の Definition 4.3-1 と、曲率の対称性 <InlineMath math="g(R(X, Y)Z, W) = g(R(Z, W)X, Y)" /> による）を使った。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式を、単位球面上の 1 形式で確かめます。右辺の 2 つの項が、曲率の寄与を分けて見せてくれます。</p>

            <ContentBox type="example" title="Example 1.4-3 (単位球面での確認)">
                <p>単位球面 <InlineMath math="S^n" />（<InlineMath math="\mathrm{Ric} = (n-1)\,\mathrm{id}" />）で、<InlineMath math="f(x) = x_1" /> とし、1 形式 <InlineMath math="\omega = df" /> を考える。Example 1.2-5 により、<InlineMath math="\nabla df = \mathrm{Hess}\,f = -f\,g" /> で、<InlineMath math="\nabla_Xdf = -f\,X^\flat" /> である。点 <InlineMath math="p" /> で <InlineMath math="\nabla e_i = 0" /> となる基底では、<InlineMath math="\nabla^2_{e_i,e_i}df = \nabla_{e_i}(-f\,e^i) = -e_i(f)\,e^i" /> で、和をとると <InlineMath math="\nabla^*\nabla df = df" /> である。</p>
                <p>一方、<InlineMath math="\Delta_Hdf = d\Delta_Hf = n\,df" />（Example 1.2-5）で、<InlineMath math="\mathrm{Ric}(df) = (n-1)\,df" /> である。したがって、<InlineMath math="\nabla^*\nabla df + \mathrm{Ric}(df) = df + (n-1)df = n\,df = \Delta_Hdf" /> で、Theorem 1.4-2 が確かめられる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ボホナーの定理</h2>

            <p className="leading-relaxed">ヴァイツェンベック公式と、<InlineMath math="\nabla^*\nabla" /> の非負性（Proposition 1.4-1）から、調和 1 形式について、強い結論が得られます。<InlineMath math="\omega" /> が調和なら、<InlineMath math="0 = (\Delta_H\omega, \omega) = \|\nabla\omega\|^2 + \int\mathrm{Ric}(\omega, \omega)" /> です。リッチ曲率が非負なら、この 2 項がともに零になります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-3 (ボホナーの定理)">
                <p>閉じた連結な向きづけられたリーマン多様体 <InlineMath math="(M, g)" /> で、<InlineMath math="\mathrm{Ric} \ge 0" /> とする。次が成り立つ。</p>
                <p>(1) 任意の調和 1 形式 <InlineMath math="\omega" /> は平行（<InlineMath math="\nabla\omega = 0" />）で、<InlineMath math="b_1(M) \le n" /> である。</p>
                <p>(2) さらに、ある点で <InlineMath math="\mathrm{Ric} > 0" /> ならば、<InlineMath math="b_1(M) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\omega \in \mathcal{H}^1" /> とする。Theorem 1.4-2 と Proposition 1.4-1 により、次が成り立つ。</p>
                <BlockMath math="0 = (\Delta_H\omega, \omega) = \|\nabla\omega\|^2 + \int_M\mathrm{Ric}(\omega^\sharp, \omega^\sharp)\,\mathrm{vol}_g" />
                <p><InlineMath math="\mathrm{Ric} \ge 0" /> なので、両項は非負で、ともに <InlineMath math="0" /> である。<InlineMath math="\|\nabla\omega\| = 0" /> より、<InlineMath math="\nabla\omega = 0" /> である。<InlineMath math="\omega" /> が平行なら、<InlineMath math="d|\omega|^2 = 2\langle\nabla\omega, \omega\rangle = 0" /> で、<InlineMath math="M" /> は連結なので <InlineMath math="|\omega|" /> は定数である。1 点 <InlineMath math="p" /> を固定すると、<InlineMath math="\omega \mapsto \omega_p \in T_p^*M" /> は線形で、<InlineMath math="\omega_p = 0" /> なら <InlineMath math="|\omega| \equiv 0" /> なので、単射である。したがって、<InlineMath math="\dim\mathcal{H}^1 \le n" /> で、ホッジの定理（4-7 微分幾何II の Proposition 9.2-3）により <InlineMath math="b_1 = \dim\mathcal{H}^1 \le n" /> である。</p>
                <p>(2) 同じく <InlineMath math="\omega \in \mathcal{H}^1" /> をとる。第 2 項が <InlineMath math="0" /> なので、<InlineMath math="\mathrm{Ric}(\omega^\sharp, \omega^\sharp) \ge 0" /> の積分が <InlineMath math="0" /> で、連続性から恒等的に <InlineMath math="0" /> である。<InlineMath math="q" /> で <InlineMath math="\mathrm{Ric} > 0" /> とすると、<InlineMath math="\omega_q = 0" /> で、<InlineMath math="\omega \equiv 0" />（(1) の単射性）である。したがって、<InlineMath math="\mathcal{H}^1 = 0" /> で、<InlineMath math="b_1 = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の結論を、いくつかの多様体で確かめます。</p>

            <ContentBox type="example" title="Example 1.4-4 (ベッチ数の制約)">
                <p>単位球面 <InlineMath math="S^n" />（<InlineMath math="n \ge 2" />）、複素射影空間 <InlineMath math="\mathbb{C}P^n" /> のフビニ＝スタディ計量では、<InlineMath math="\mathrm{Ric} > 0" /> なので、<InlineMath math="b_1 = 0" /> である。平坦トーラス <InlineMath math="T^n" /> では、<InlineMath math="\mathrm{Ric} = 0" /> で、<InlineMath math="b_1 = n" /> で、評価 <InlineMath math="b_1 \le n" /> が等号で成り立つ。</p>
                <p>積計量の <InlineMath math="S^1 \times S^2" /> では、<InlineMath math="\mathrm{Ric} \ge 0" />（<InlineMath math="S^1" /> 方向に <InlineMath math="0" />、<InlineMath math="S^2" /> 方向に <InlineMath math="1" />）で、<InlineMath math="b_1 = 1 \le 3" /> である。実際に、調和 1 形式 <InlineMath math="d\theta" /> は平行である。</p>
                <p>逆に、<InlineMath math="b_1 > 0" /> の閉多様体（種数 <InlineMath math="1" /> 以上の閉曲面、<InlineMath math="S^1 \times S^{n-1}" /> など）には、<InlineMath math="\mathrm{Ric} > 0" /> の計量が存在しない。例えば、トーラス <InlineMath math="T^2" /> は、<InlineMath math="b_1 = 2" /> なので、ガウス曲率が正の計量をもたない。</p>
            </ContentBox>

            <p className="leading-relaxed">ボホナーの技法は、調和形式以外にも使えます。次の定理は、同じ公式を、キリング場に適用したものです。キリング場は、リー群 <InlineMath math="\mathrm{Isom}(M, g)" />（等長変換群）の無限小生成元でした（4-7 微分幾何II §1.4）。</p>

            <ContentBox type="theorem" title="Theorem 1.4-4 (負のリッチ曲率とキリング場)">
                <p>閉じた向きづけられたリーマン多様体で、すべての点で <InlineMath math="\mathrm{Ric} < 0" />（負定値）ならば、<InlineMath math="0" /> でないキリング場は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> をキリング場とし、<InlineMath math="\omega = X^\flat" /> とおく。キリング方程式から、<InlineMath math="(\nabla_Y\omega)(Z) = g(\nabla_YX, Z)" /> は <InlineMath math="Y, Z" /> について反対称である。したがって、<InlineMath math="\displaystyle \delta\omega = -\sum_i(\nabla_i\omega)(e_i) = 0" /> で、<InlineMath math="d\omega(Y, Z) = 2(\nabla_Y\omega)(Z)" />、つまり <InlineMath math="d\omega = 2\nabla\omega" /> である。</p>
                <p>Theorem 1.4-2 の証明の式 <InlineMath math="\displaystyle (\delta d\omega)(e_j) = -\sum_i(\nabla_id\omega)(e_i, e_j)" /> に、<InlineMath math="\nabla_i(d\omega) = 2\nabla_i\nabla\omega" /> を代入すると、<InlineMath math="\delta d\omega = 2\nabla^*\nabla\omega" /> を得る。<InlineMath math="d\delta\omega = 0" /> なので、<InlineMath math="\Delta_H\omega = 2\nabla^*\nabla\omega" /> である。Theorem 1.4-2 により、<InlineMath math="2\nabla^*\nabla\omega = \nabla^*\nabla\omega + \mathrm{Ric}(\omega)" /> で、<InlineMath math="\nabla^*\nabla\omega = \mathrm{Ric}(\omega)" /> である。</p>
                <p>Proposition 1.4-1 により、次を得る。</p>
                <BlockMath math="\|\nabla\omega\|^2 = (\nabla^*\nabla\omega, \omega) = \int_M\mathrm{Ric}(X, X)\,\mathrm{vol}_g" />
                <p>左辺は非負、右辺は、<InlineMath math="X \not\equiv 0" /> なら負なので、矛盾する。よって <InlineMath math="X = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">同じ公式を、キリング場に使った結果を、具体的な曲面で見ます。</p>

            <ContentBox type="example" title="Example 1.4-5 (双曲曲面とキリング場)">
                <p>種数 <InlineMath math="2" /> 以上の閉曲面に、ガウス曲率が <InlineMath math="K = -1" /> の計量（双曲計量）を入れる。<InlineMath math="2" /> 次元では <InlineMath math="\mathrm{Ric} = K\,g = -g" /> で負定値なので、キリング場は存在しない。等長変換群 <InlineMath math="\mathrm{Isom}(M, g)" /> はコンパクトなリー群で、そのリー環がキリング場の空間なので、<InlineMath math="\mathrm{Isom}(M, g)" /> は有限群である。</p>
                <p>対照的に、単位球面 <InlineMath math="S^2" /> は、3 つの独立なキリング場（回転の生成元）をもち、平坦トーラス <InlineMath math="T^2" /> は、2 つ（平行移動）をもつ。これらは、<InlineMath math="\mathrm{Ric} \ge 0" /> の場合である。</p>
            </ContentBox>

            <p className="leading-relaxed">曲率の符号が、位相的・幾何的な対象（ベッチ数、等長変換群）を制限するという図式は、リーマン幾何学の大きな主題です。この節の公式は、1 形式の場合でした。</p>

            <ContentBox type="remark" title="高次の形式への拡張とボホナーの技法の広がり">
                <p><InlineMath math="k" /> 形式に対するヴァイツェンベック公式は、<InlineMath math="\Delta_H = \nabla^*\nabla + \mathcal{R}_k" /> の形で、<InlineMath math="\mathcal{R}_k" /> は曲率テンソルから作られる作用素です。<InlineMath math="\mathcal{R}_k" /> が正定値なら、<InlineMath math="b_k = 0" /> となります。例えば、曲率作用素が正定値な閉多様体では、<InlineMath math="1 \le k \le n-1" /> で <InlineMath math="b_k = 0" /> です（ガロ＝メイヤーの定理、1975）。1 形式の場合は、ボホナー（1946）が最初に示しました。</p>
                <p>ボホナーの技法の本質は、「ある量の 2 階の方程式（ここでは <InlineMath math="\Delta_H\omega = 0" />）から出発して、<InlineMath math="\int" /> で部分積分し、曲率の符号で評価する」ことです。同じ発想は、次章のリヒネロヴィッツの不等式（関数の固有値の下界）、第 4 章の調和写像の剛性、第 6 章のリッチフローの最大原理でも、中心的な役割を果たします。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでで、第 1 章の目標は達成されました。調和形式は、閉かつ余閉な形式で、ホッジ分解により、コホモロジー類の最小エネルギー代表元になり、曲率の符号によって次元が制限されます。次の章では、同じ発想を、関数に対するラプラス＝ベルトラミ作用素のスペクトルに適用します。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>閉形式のコホモロジー類の中で、調和代表元 <InlineMath math="H\alpha" /> は、<InlineMath math="L^2" /> ノルムが最小のただ 1 つの元で、<InlineMath math="\|\alpha\|^2 = \|H\alpha\|^2 + \|\alpha - H\alpha\|^2" /> が成り立つ。</li>
                    <li>ボホナー・ラプラシアン <InlineMath math="\nabla^*\nabla = -\sum\nabla^2_{e_i,e_i}" /> は非負で、<InlineMath math="(\nabla^*\nabla\omega, \omega) = \|\nabla\omega\|^2" /> である。</li>
                    <li>1 形式に対するヴァイツェンベック公式は、<InlineMath math="\Delta_H\omega = \nabla^*\nabla\omega + \mathrm{Ric}(\omega)" /> である。</li>
                    <li><InlineMath math="\mathrm{Ric} \ge 0" /> なら調和 1 形式は平行で <InlineMath math="b_1 \le n" />、ある点で <InlineMath math="\mathrm{Ric} > 0" /> なら <InlineMath math="b_1 = 0" /> である（ボホナーの定理）。</li>
                    <li><InlineMath math="\mathrm{Ric} < 0" /> なら、<InlineMath math="0" /> でないキリング場は存在しない。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
