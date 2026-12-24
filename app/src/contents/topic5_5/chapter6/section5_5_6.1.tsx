import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigWaveEnergy } from '../figures/Figures';

export default function StochasticWaveEquation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 5 章までは、放物型（熱方程式型）の方程式を扱いました。この章では、双曲型の波動方程式と、楕円型の方程式を扱い、さらに、時間が十分経ったときの解の統計的な性質（不変測度）を調べます。この節では、確率的な波動方程式を扱います。熱方程式と違い、波動方程式の半群は、平滑化の効果をもたず、解の正則性は、ノイズの正則性より、ちょうど 1 だけ高くなります。</p>

            <p className="leading-relaxed">波動方程式は、2 階の時間微分をもつので、位置と速度の組を 1 つの変数にして、1 階の発展方程式に直します。エネルギー（運動エネルギーと位置エネルギーの和）が、自然なノルムで、解の存在は、エネルギー評価で示せます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">減衰つき確率波動方程式</h2>

            <ContentBox type="definition" title="Definition 6.1-1 (減衰つき確率波動方程式)">
                <p><InlineMath math="\gamma \ge 0" /> とし、区間 <InlineMath math="(0, \pi)" /> 上の次の方程式（ディリクレ条件 <InlineMath math="u(t, 0) = u(t, \pi) = 0" />）を、<b>減衰つき確率波動方程式（stochastic damped wave equation）</b>という。</p>
                <BlockMath math="\partial_t^2u + \gamma\,\partial_tu = \partial_x^2u + \dot{W}" />
                <p>ここで、<InlineMath math="W" /> は <InlineMath math="Q" />-ウィーナー過程で、<InlineMath math="Qe_k = q_ke_k" />（<InlineMath math="e_k = \sqrt{2/\pi}\sin kx" />）である。<InlineMath math="v = \partial_tu" /> を速度とし、<InlineMath math="X = (u, v)" /> とおくと、次の 1 階の方程式になる。</p>
                <BlockMath math="\begin{aligned} &dX = \mathcal{A}X\,dt + \begin{pmatrix}0 \\ dW\end{pmatrix}, \\ &\mathcal{A} = \begin{pmatrix}0 & I \\ \partial_x^2 & -\gamma\end{pmatrix} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (モードごとの方程式)">
                <p><InlineMath math="\displaystyle u = \displaystyle\sum_ku_k(t)e_k" /> とおくと、各モードは、<InlineMath math="\ddot{u}_k + \gamma\dot{u}_k + k^2u_k = \sqrt{q_k}\,\dot{\beta}_k" /> を満たす。<InlineMath math="\gamma = 1" />、<InlineMath math="k = 1" /> のとき、位置と速度の組の行列 <InlineMath math="\begin{pmatrix}0 & 1 \\ -1 & -1\end{pmatrix}" /> の固有値は <InlineMath math="-\dfrac{1}{2} \pm \dfrac{\sqrt{3}}{2}i \approx -0.5 \pm 0.866i" /> である。実部が負なので、解は減衰振動し、<InlineMath math="e^{-t/2}" /> で減衰する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エネルギー空間での解</h2>

            <p className="leading-relaxed">状態空間は、エネルギーのノルムで決めます。</p>

            <p className="leading-relaxed">波動方程式では、位置 <InlineMath math="u" /> と速度 <InlineMath math="\partial_tu" /> の組が状態を表します。エネルギー空間は、この組に、勾配の <InlineMath math="L^2" /> ノルムと速度の <InlineMath math="L^2" /> ノルムから決まるノルムを入れた空間です。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (エネルギー空間とエネルギー)">
                <p><InlineMath math="\mathcal{H} = H_0^1(0, \pi) \times L^2(0, \pi)" /> に、ノルム <InlineMath math="\|(u, v)\|_{\mathcal{H}}^2 = \|\partial_xu\|_{L^2}^2 + \|v\|_{L^2}^2" /> を入れる。<InlineMath math="X = (u, v)" /> の<b>エネルギー</b>を <InlineMath math="\mathcal{E}(X) = \dfrac{1}{2}\|X\|_{\mathcal{H}}^2" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (エネルギーの値)">
                <p><InlineMath math="u = e_1 = \sqrt{2/\pi}\sin x" />、<InlineMath math="v = 0" /> のとき、<InlineMath math="\|\partial_xu\|^2 = 1" />（<InlineMath math="e_1" /> の <InlineMath math="V" /> ノルム、Example 4.6-1）、<InlineMath math="\|v\|^2 = 0" /> で、エネルギーは <InlineMath math="\mathcal{E} = 1/2" /> である。<InlineMath math="u = e_2" />、<InlineMath math="v = 0" /> では、<InlineMath math="\|\partial_xu\|^2 = 4" /> で、<InlineMath math="\mathcal{E} = 2" /> である。同じ振幅でも、高い周波数のモードほど、エネルギーが大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">例で確かめた事実は、一般にも成り立ちます。Proposition 6.1-1（エネルギーの散逸）として述べます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (エネルギーの散逸)">
                <p><InlineMath math="\mathcal{A}" /> は、定義域 <InlineMath math="D(\mathcal{A}) = (H^2 \cap H_0^1) \times H_0^1" /> で、<InlineMath math="\mathcal{H}" /> 上の縮小半群 <InlineMath math="S(t)" /> を生成する。ここで、<InlineMath math="\|S(t)\|_{\mathcal{H}} \le 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X = (u, v) \in D(\mathcal{A})" /> について、<InlineMath math="\langle\mathcal{A}X, X\rangle_{\mathcal{H}} = \langle\partial_xv, \partial_xu\rangle + \langle\partial_x^2u - \gamma v, v\rangle" /> である。部分積分で、<InlineMath math="\langle\partial_x^2u, v\rangle = -\langle\partial_xu, \partial_xv\rangle" /> なので、第 1 項と第 2 項の前半が打ち消し合い、<InlineMath math="\langle\mathcal{A}X, X\rangle_{\mathcal{H}} = -\gamma\|v\|^2 \le 0" /> となる。したがって、<InlineMath math="\mathcal{A}" /> は散逸的である。さらに、<InlineMath math="\mathcal{A} - \lambda" />（<InlineMath math="\lambda > 0" />）の値域が <InlineMath math="\mathcal{H}" /> 全体であること（固有関数展開で、各モードの <InlineMath math="2 \times 2" /> 行列が可逆であることから従う）を確かめると、ルーマー＝フィリップスの定理により、縮小半群が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">解の存在は、ノイズのエネルギーへの影響で決まります。</p>

            <p className="leading-relaxed">減衰があるときの半群は縮小半群になります（Proposition 6.1-1）。ヒレ＝吉田の定理により、エネルギー空間で半群が定義されます。これに、前の章の確率コンボリューションの理論を適用して、解を作ります。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (エネルギー空間での解)">
                <p><InlineMath math="\displaystyle \mathrm{Tr}\,Q = \displaystyle\sum_kq_k < \infty" /> とする。このとき、方程式のマイルド解 <InlineMath math="X = (u, v)" /> が、<InlineMath math="\mathcal{H}" /> 値の過程として存在し、エネルギーについて次が成り立つ。</p>
                <BlockMath math="\frac{d}{dt}E\,\mathcal{E}(X(t)) = -\gamma E\|v(t)\|^2 + \frac{1}{2}\mathrm{Tr}\,Q" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ノイズは、第 2 成分にだけ入り、<InlineMath math="\mathcal{H}" /> の中での共分散作用素の跡は <InlineMath math="\mathrm{Tr}\,Q" /> である。したがって、Theorem 2.4-1 の条件 <InlineMath math="\displaystyle\int_0^T\|S(r)BQ^{1/2}\|_{HS}^2\,dr < \infty" />（<InlineMath math="B" /> は第 2 成分への埋め込み）は、<InlineMath math="\|S(r)BQ^{1/2}\|_{HS}^2 \le \mathrm{Tr}\,Q" />（縮小性）から従い、確率コンボリューションが <InlineMath math="\mathcal{H}" /> に値をもつ。エネルギーの式は、伊藤の公式（Theorem 2.3-1）を <InlineMath math="\|X\|_{\mathcal{H}}^2/2" /> に適用して得られる。ドリフト項は <InlineMath math="\langle\mathcal{A}X, X\rangle_{\mathcal{H}} = -\gamma\|v\|^2" />（Proposition 6.1-1）、伊藤の補正項は <InlineMath math="\dfrac{1}{2}\mathrm{Tr}\,Q" />（第 2 成分のノイズのトレース）、マルチンゲール項は期待値が <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.1-1 の主張が実際にどう働くかを、「定常状態のエネルギー」で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-3 (定常状態のエネルギー)">
                <p>各モードの、定常状態での分散は、<InlineMath math="E[v_k^2] = \dfrac{q_k}{2\gamma}" />、<InlineMath math="k^2E[u_k^2] = \dfrac{q_k}{2\gamma}" /> である（位置のエネルギーと運動エネルギーが等しい、エネルギー等分配）。したがって、<InlineMath math="E\|v\|^2 = \dfrac{\mathrm{Tr}\,Q}{2\gamma}" />、定常エネルギーは <InlineMath math="E\,\mathcal{E} = \dfrac{\mathrm{Tr}\,Q}{2\gamma}" /> で、Theorem 6.1-1 の定常条件 <InlineMath math="-\gamma E\|v\|^2 + \dfrac{1}{2}\mathrm{Tr}\,Q = 0" /> と一致する。<InlineMath math="q_k = k^{-2}" />、<InlineMath math="\gamma = 1" /> のとき、<InlineMath math="\mathrm{Tr}\,Q = \dfrac{\pi^2}{6}" /> で、<InlineMath math="E\|v\|^2 = \dfrac{\pi^2}{12} \approx 0.8225" />、<InlineMath math="E\,\mathcal{E} = \dfrac{\pi^2}{12} \approx 0.8225" /> である。<InlineMath math="\gamma = 0.5" /> では、これらは 2 倍の <InlineMath math="\dfrac{\pi^2}{6} \approx 1.645" /> になる。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>減衰つき波動方程式の定常エネルギー <InlineMath math="\mathrm{Tr}\,Q/(2\gamma)" />（Example 6.1-3、<InlineMath math="q_k = k^{-2}" />、<InlineMath math="\mathrm{Tr}\,Q = \pi^2/6" />）を、減衰 <InlineMath math="\gamma" /> の関数として描いた図。<InlineMath math="\gamma = 0.5" /> で <InlineMath math="1.645" />、<InlineMath math="\gamma = 1" /> で <InlineMath math="0.8225" /> である。減衰が強いほど、エネルギーが小さい。</>}>
                <FigWaveEnergy />
            </Figure>

            <p className="leading-relaxed">熱方程式との違いを、まとめます。</p>

            <ContentBox type="remark" title="波動方程式と熱方程式の違い">
                <p>熱方程式では、半群が平滑化するため、白色雑音でも、1 次元で <InlineMath math="L^2" /> の解が得られました（Proposition 4.1-1）。波動方程式の半群は平滑化せず、位置と速度のエネルギーを保存します（<InlineMath math="\gamma = 0" /> なら等長）。このため、エネルギー空間で解をもつには、<InlineMath math="\mathrm{Tr}\,Q < \infty" />、つまり、ノイズが十分に滑らかであることが必要です。解の正則性は、ノイズの正則性を、ちょうど 1 だけ上げる（<InlineMath math="X \in H^{s+1} \times H^s" /> なら、ノイズは <InlineMath math="H^s" />）という、性質をもちます。</p>
                <p>次の節では、時間を含まない楕円型の方程式を扱います。波動方程式と熱方程式の定常状態の共通点も、そこで明らかになります。</p>
            </ContentBox>

            <p className="leading-relaxed">「波動方程式と熱方程式の違い」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>減衰つき確率波動方程式 <InlineMath math="\partial_t^2u + \gamma\partial_tu = \partial_x^2u + \dot{W}" /> は、<InlineMath math="(u, v)" /> の 1 階の系になり、エネルギー空間 <InlineMath math="\mathcal{H} = H_0^1 \times L^2" /> で、縮小半群を生成する。</li>
                    <li><InlineMath math="\mathrm{Tr}\,Q < \infty" /> のとき、エネルギー空間で解が存在し、<InlineMath math="\frac{d}{dt}E\mathcal{E} = -\gamma E\|v\|^2 + \frac{1}{2}\mathrm{Tr}\,Q" /> が成り立つ。</li>
                    <li>定常状態では、位置のエネルギーと運動エネルギーが等しい。<InlineMath math="q_k = k^{-2}" />、<InlineMath math="\gamma = 1" /> で、<InlineMath math="E\|v\|^2 = E\mathcal{E} = \pi^2/12 \approx 0.8225" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
