import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigSphereShrink } from '../figures/Figures';

export default function RicciFlowDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでの章では、リーマン計量を固定して、その上の関数、微分形式、写像、部分多様体を調べてきました。この章では、計量そのものを、時間とともに動かします。曲率の大きいところから曲率を拡散させて、計量を、より対称的で一様なものに近づけるという発想です。ハミルトンが 1982 年に導入したリッチフローは、熱方程式の幾何学版にあたり、ペレルマンによるポアンカレ予想の解決に使われました。</p>

            <p className="leading-relaxed">この節では、リッチフローを定義し、球面とトーラス、双曲多様体、アインシュタイン計量での振る舞いを調べます。次に、スカラー曲率と体積の発展方程式を導き、体積を一定に保つ正規化されたリッチフローが、もとのフローの時間変更と定数倍で得られることを示します。以下、<InlineMath math="M" /> は <InlineMath math="n" /> 次元の閉じた多様体、<InlineMath math="\Delta = \mathrm{div}\,\mathrm{grad}" /> とし、<InlineMath math="\mathrm{Ric}" />、<InlineMath math="s" /> はリッチ曲率とスカラー曲率（4-7 微分幾何II の記号）とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リッチフローの定義</h2>

            <p className="leading-relaxed">計量の時間発展を、リッチ曲率を使って定めます。符号は、フローが熱方程式のように、曲率を拡散させるように選びます。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (リッチフロー)">
                <p>閉じた多様体 <InlineMath math="M" /> 上のリーマン計量の滑らかな族 <InlineMath math="g(t)" />（<InlineMath math="t \in [0, T)" />）が、次を満たすとき、<b>リッチフロー（Ricci flow）</b>であるという。</p>
                <BlockMath math="\frac{\partial}{\partial t}g(t) = -2\,\mathrm{Ric}\bigl(g(t)\bigr)" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (球面の収縮)">
                <p><InlineMath math="S^n" /> の単位球面の計量を <InlineMath math="g_0" /> とすると、<InlineMath math="\mathrm{Ric}(g_0) = (n-1)g_0" /> である。<InlineMath math="g(t) = c(t)g_0" />（<InlineMath math="c(0) = 1" />）とおくと、リッチ曲率は定数倍で不変なので <InlineMath math="\mathrm{Ric}(g(t)) = (n-1)g_0" /> で、方程式は <InlineMath math="c'(t) = -2(n-1)" /> となる。したがって、<InlineMath math="g(t) = (1 - 2(n-1)t)g_0" /> で、これは、<InlineMath math="t \to T = \dfrac{1}{2(n-1)}" /> で、一点に縮む。<InlineMath math="n = 3" /> では、<InlineMath math="T = \dfrac14" /> で、<InlineMath math="t = 0.1" /> のとき <InlineMath math="c = 0.6" />、半径は <InlineMath math="\sqrt{0.6} = 0.7746" />、スカラー曲率は <InlineMath math="s = \dfrac{n(n-1)}{c} = \dfrac{6}{0.6} = 10" />、体積は <InlineMath math="c^{3/2} = 0.4648" /> 倍である。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>単位球面のリッチフローでの半径 <InlineMath math="\sqrt{1 - 2(n-1)t}" />。<InlineMath math="n = 3" /> では <InlineMath math="t = 0.1" /> で <InlineMath math="0.7746" /> で、<InlineMath math="T = 1/4" /> で一点に縮む</>}>
                <FigSphereShrink />
            </Figure>

            <p className="leading-relaxed">他の型の計量では、フローは動かない場合も、逆に広がる場合もあります。</p>

            <ContentBox type="example" title="Example 6.1-2 (平坦なトーラス、双曲多様体)">
                <p>平坦なトーラス <InlineMath math="T^n" /> では <InlineMath math="\mathrm{Ric} = 0" /> なので、<InlineMath math="g(t) = g(0)" /> は、時間によらない解（定常解）である。定曲率 <InlineMath math="-1" /> の閉じた双曲多様体では、<InlineMath math="\mathrm{Ric} = -(n-1)g_0" /> で、同様に <InlineMath math="g(t) = (1 + 2(n-1)t)g_0" /> となり、すべての <InlineMath math="t \ge 0" /> で存在して、広がり続ける。種数 <InlineMath math="2" /> の閉曲面（<InlineMath math="n = 2" />、面積 <InlineMath math="4\pi" />）では、<InlineMath math="g(t) = (1 + 2t)g_0" /> で、面積は <InlineMath math="A(t) = 4\pi(1 + 2t)" /> で、<InlineMath math="t = 1" /> では <InlineMath math="12\pi" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般に、リッチ曲率が計量の定数倍になる計量（アインシュタイン計量）は、定数倍の縮小または拡大で進みます。また、この方程式には、次の自然な対称性があります。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (リッチフローの基本的な性質)">
                <p><InlineMath math="g(t)" /> をリッチフロー、<InlineMath math="\lambda > 0" />、<InlineMath math="\varphi: M \to M" /> を微分同相とする。このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="\lambda g(t/\lambda)" /> もリッチフローである（スケール不変性）。</p>
                <p>(2) <InlineMath math="\varphi^*g(t)" /> もリッチフローである（微分同相不変性）。</p>
                <p>(3) <InlineMath math="\mathrm{Ric}(g_0) = \rho\,g_0" /> ならば、<InlineMath math="g(t) = (1 - 2\rho t)g_0" /> はリッチフローである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\tilde g(t) = \lambda g(t/\lambda)" /> とおくと、<InlineMath math="\partial_t\tilde g = (\partial_tg)(t/\lambda) = -2\mathrm{Ric}(g(t/\lambda))" /> で、リッチ曲率は計量の定数倍で変わらないので、<InlineMath math="= -2\mathrm{Ric}(\tilde g(t))" /> である。(2) <InlineMath math="\mathrm{Ric}(\varphi^*g) = \varphi^*\mathrm{Ric}(g)" /> で、<InlineMath math="\partial_t" /> と <InlineMath math="\varphi^*" /> は交換する。(3) <InlineMath math="\partial_tg = -2\rho g_0" /> で、<InlineMath math="\mathrm{Ric}(g(t)) = \mathrm{Ric}(g_0) = \rho g_0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲率と体積の発展</h2>

            <p className="leading-relaxed">リッチフローのもとで、スカラー曲率と体積要素が、どのように変わるかを調べます。基礎となるのは、計量の変分に対するスカラー曲率の変化の公式です。</p>

            <ContentBox type="lemma" title="Lemma 6.1-1 (スカラー曲率の変分)">
                <p>計量の族 <InlineMath math="g(t)" /> が <InlineMath math="\partial_tg = h" /> を満たすとき、スカラー曲率の変化は、次で与えられる。</p>
                <BlockMath math="\frac{\partial s}{\partial t} = -\Delta(\mathrm{tr}\,h) + \mathrm{div}\,\mathrm{div}\,h - \langle h, \mathrm{Ric}\rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。計量の変分 <InlineMath math="h" /> に対するレヴィ＝チヴィタ接続の変化 <InlineMath math="\dot\Gamma^k_{ij} = \frac12g^{kl}(\nabla_ih_{jl} + \nabla_jh_{il} - \nabla_lh_{ij})" /> は、テンソルである。リッチ曲率 <InlineMath math="R_{jk} = \partial_i\Gamma^i_{jk} - \cdots" /> の変化は、<InlineMath math="\dot R_{jk} = \nabla_i\dot\Gamma^i_{jk} - \nabla_j\dot\Gamma^i_{ik}" /> である。<InlineMath math="s = g^{jk}R_{jk}" /> を微分して、<InlineMath math="\dot s = -\langle h, \mathrm{Ric}\rangle + g^{jk}\dot R_{jk}" /> に代入し、<InlineMath math="g^{jk}\dot R_{jk} = \mathrm{div}\,\mathrm{div}\,h - \Delta\,\mathrm{tr}\,h" /> を、<InlineMath math="\dot\Gamma" /> の式から整理して得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この公式から、スカラー曲率の発展方程式が、拡散項と反応項をもつ形になることが分かります。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (スカラー曲率と体積要素の発展)">
                <p><InlineMath math="g(t)" /> がリッチフローのとき、スカラー曲率 <InlineMath math="s" /> と体積要素 <InlineMath math="d\mu" /> について、次が成り立つ。</p>
                <BlockMath math="\frac{\partial s}{\partial t} = \Delta s + 2|\mathrm{Ric}|^2, \qquad \frac{\partial}{\partial t}d\mu = -s\,d\mu" />
                <p>特に、全体積 <InlineMath math="V(t)" /> について、<InlineMath math="\displaystyle V'(t) = -\displaystyle\int_Ms\,d\mu" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h = -2\mathrm{Ric}" /> を Lemma 6.1-1 に代入する。<InlineMath math="\mathrm{tr}\,h = -2s" /> で、縮約されたビアンキ恒等式 <InlineMath math="\mathrm{div}\,\mathrm{Ric} = \frac12ds" /> から <InlineMath math="\mathrm{div}\,\mathrm{div}\,h = -2\cdot\frac12\Delta s = -\Delta s" />、<InlineMath math="-\langle h, \mathrm{Ric}\rangle = 2|\mathrm{Ric}|^2" /> である。よって、<InlineMath math="\partial_ts = 2\Delta s - \Delta s + 2|\mathrm{Ric}|^2 = \Delta s + 2|\mathrm{Ric}|^2" /> である。体積要素は、一般に <InlineMath math="\partial_td\mu = \frac12(\mathrm{tr}\,h)d\mu" /> で、<InlineMath math="\mathrm{tr}\,h = -2s" /> から、<InlineMath math="\partial_td\mu = -s\,d\mu" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面で、この公式を直接確かめてみましょう。</p>

            <ContentBox type="example" title="Example 6.1-3 (球面での確認)">
                <p>Example 6.1-1 の <InlineMath math="n = 3" /> の球面では、<InlineMath math="s(t) = \dfrac{6}{1 - 4t}" /> で、<InlineMath math="\dfrac{\partial s}{\partial t} = \dfrac{24}{(1-4t)^2}" /> である。一方、<InlineMath math="s" /> は空間的に定数で <InlineMath math="\Delta s = 0" />、<InlineMath math="|\mathrm{Ric}|_{g(t)}^2 = \dfrac{(n-1)^2n}{c^2} = \dfrac{12}{(1-4t)^2}" /> なので、<InlineMath math="2|\mathrm{Ric}|^2 = \dfrac{24}{(1-4t)^2}" /> で一致する。<InlineMath math="t = 0.1" /> では、どちらも <InlineMath math="24/0.36 = 66.67" /> である。体積は <InlineMath math="V = c^{3/2}V_0" /> で、<InlineMath math="V'/V = \dfrac{3}{2}\cdot\dfrac{-4}{1-4t} = -\dfrac{6}{1-4t} = -s" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">計量が常に正のスカラー曲率をもつなら、体積は単調に減少することが、この公式から分かります。</p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (正のスカラー曲率のフロー)">
                <p>初期計量が <InlineMath math="s > 0" /> を満たすとき、リッチフローの存在する間、<InlineMath math="s > 0" /> が保たれ、体積 <InlineMath math="V(t)" /> は狭義単調減少である。また、存在時間 <InlineMath math="T" /> は、<InlineMath math="T \le \dfrac{n}{2s_{\min}(0)}" /> を満たし、有限である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.3-1（次の節で示す）により、<InlineMath math="s_{\min}(t) \ge \dfrac{s_{\min}(0)}{1 - 2s_{\min}(0)t/n} > 0" /> なので、<InlineMath math="s > 0" /> が保たれる。したがって、Theorem 6.1-1 から、<InlineMath math="V'(t) = -\int s\,d\mu < 0" /> である。右辺は <InlineMath math="t \to \dfrac{n}{2s_{\min}(0)}" /> で無限大に発散するが、コンパクトな <InlineMath math="M" /> 上では、<InlineMath math="s" /> は存在する間は有限なので、存在時間は、この値以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規化されたリッチフロー</h2>

            <p className="leading-relaxed">体積が縮んでいくフローは、極限の形を調べにくいので、体積を一定に保つように、計量を定数倍で調整します。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (正規化されたリッチフロー)">
                <p>計量の族 <InlineMath math="\hat g(\tau)" /> が、次を満たすとき、<b>正規化されたリッチフロー（normalized Ricci flow）</b>であるという。</p>
                <BlockMath math="\frac{\partial}{\partial\tau}\hat g = -2\,\mathrm{Ric}(\hat g) + \frac{2}{n}\,\hat r\,\hat g" />
                <p>ここで、<InlineMath math="\hat r = \dfrac{\int s\,d\mu}{\int d\mu}" /> は、スカラー曲率の平均である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-4 (球面は定常解)">
                <p>単位球面（<InlineMath math="n = 3" />）では、<InlineMath math="\hat r = s = 6" /> で、<InlineMath math="-2\mathrm{Ric} + \dfrac{2}{3}\cdot6\,g = -4g + 4g = 0" /> となり、単位球面は、正規化されたリッチフローの定常解である。一般の <InlineMath math="n" /> でも、<InlineMath math="-2(n-1)g + \dfrac{2}{n}n(n-1)g = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">正規化されたフローは、リッチフローの体積を一定にする調整と、時間の変更で得られます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (正規化されたフローとの関係)">
                <p><InlineMath math="g(t)" /> をリッチフローとし、<InlineMath math="\psi(t) = \bigl(V_0/V(t)\bigr)^{2/n}" />、<InlineMath math="\displaystyle \tau(t) = \displaystyle\int_0^t\psi(u)\,du" /> とおく。このとき、<InlineMath math="\hat g(\tau) = \psi(t)g(t)" /> は、体積 <InlineMath math="V_0" /> の、正規化されたリッチフローである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\dfrac{dt}{d\tau} = \dfrac1\psi" /> で、<InlineMath math="\partial_\tau\hat g = \dfrac1\psi(\psi'g + \psi\partial_tg) = \dfrac{\psi'}{\psi}g - 2\mathrm{Ric}(g)" /> である。<InlineMath math="\mathrm{Ric}(g) = \mathrm{Ric}(\hat g)" />、<InlineMath math="g = \hat g/\psi" /> なので、<InlineMath math="\partial_\tau\hat g = -2\mathrm{Ric}(\hat g) + \dfrac{\psi'}{\psi^2}\hat g" /> である。<InlineMath math="\dfrac{\psi'}{\psi} = -\dfrac2n\dfrac{V'}{V} = \dfrac2n\dfrac{\int s\,d\mu}{V} = \dfrac2n\bar r" />（<InlineMath math="\bar r" /> は <InlineMath math="g" /> の平均スカラー曲率）である。<InlineMath math="\hat g" /> の平均スカラー曲率は、<InlineMath math="\hat s = s/\psi" />、<InlineMath math="d\hat\mu = \psi^{n/2}d\mu" />、<InlineMath math="\hat V = V_0 = \psi^{n/2}V" /> から、<InlineMath math="\hat r = \bar r/\psi" /> で、<InlineMath math="\dfrac{\psi'}{\psi^2} = \dfrac2n\hat r" /> である。体積は、<InlineMath math="\hat V = \psi^{n/2}V = V_0" /> で一定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面に Theorem 6.1-2 を適用して、時間の変更の様子を確かめましょう。</p>

            <ContentBox type="example" title="Example 6.1-5 (球面での時間の変更)">
                <p><InlineMath math="n = 3" /> の球面では、<InlineMath math="V = c^{3/2}V_0" />、<InlineMath math="c = 1 - 4t" /> で、<InlineMath math="\psi = (V_0/V)^{2/3} = c^{-1}" /> である。したがって、<InlineMath math="\hat g = c^{-1}g = g_0" />（定常解）で、新しい時間は <InlineMath math="\displaystyle \tau = \displaystyle\int_0^t\frac{du}{1 - 4u} = -\frac14\log(1 - 4t)" /> である。<InlineMath math="t \to T = 1/4" /> のとき <InlineMath math="\tau \to \infty" /> で、<InlineMath math="t = 0.1" /> では <InlineMath math="\tau = 0.1277" />、<InlineMath math="t = 0.2" /> では <InlineMath math="\tau = 0.4024" /> である。球面の有限時間での収縮は、正規化されたフローでは、無限時間をかけて定常解に近づく形になる。</p>
            </ContentBox>

            <p className="leading-relaxed">正規化されたフローで、一般の初期値から、どこまでの極限が得られるかが、次の節以降の問題です。</p>

            <ContentBox type="remark" title="リッチフローと熱方程式">
                <p>調和座標では、<InlineMath math="\mathrm{Ric}_{ij} = -\frac12g^{kl}\partial_k\partial_lg_{ij} + (\text{低階の項})" /> なので、リッチフローは、<InlineMath math="\partial_tg_{ij} = g^{kl}\partial_k\partial_lg_{ij} + \cdots" /> という、計量の成分に関する、熱方程式に似た形になります。この類似が、曲率を拡散させて計量を均一にするという直観の根拠です。ただし、Theorem 6.1-1 の <InlineMath math="2|\mathrm{Ric}|^2" /> の項は、曲率を増やす向きに働くので、有限時間で特異点が生じることがあります（§6.4）。熱方程式とは異なり、リッチフローは非線形であり、解の存在や一意性は自明ではありません（§6.2）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、リッチフローの定義、球面での解、スカラー曲率と体積の発展方程式、正規化されたフローとの関係を見ました。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リッチフローは <InlineMath math="\partial_tg = -2\mathrm{Ric}(g)" /> である。単位球面は <InlineMath math="g(t) = (1 - 2(n-1)t)g_0" /> で、<InlineMath math="T = 1/(2(n-1))" /> で一点に縮み、平坦なトーラスは定常、双曲多様体は広がる。</li>
                    <li>スカラー曲率は <InlineMath math="\partial_ts = \Delta s + 2|\mathrm{Ric}|^2" />、体積要素は <InlineMath math="\partial_td\mu = -s\,d\mu" /> に従う。</li>
                    <li>体積を一定に保つ正規化されたリッチフロー <InlineMath math="\partial_\tau\hat g = -2\mathrm{Ric} + \frac2n\hat r\hat g" /> は、リッチフローに、スケール <InlineMath math="\psi = (V_0/V)^{2/n}" /> と時間変更 <InlineMath math="d\tau = \psi\,dt" /> をして得られる。</li>
                    <li>球面は、正規化されたフローの定常解である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
