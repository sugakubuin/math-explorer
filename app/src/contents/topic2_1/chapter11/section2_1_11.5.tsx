import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RayleighQuotientMinimax() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">実対称行列やエルミート行列の固有値は、固有方程式を使わず、ある比の最大値・最小値として特徴付けられます。本節では、このレイリー商とミニマックス原理を学びます。以下、<InlineMath math="A" /> は <InlineMath math="n" /> 次エルミート行列で、固有値を <InlineMath math="\lambda_1 \geq \lambda_2 \geq \cdots \geq \lambda_n" /> と並べ、対応する正規直交固有ベクトルを <InlineMath math="\mathbf{u}_1, \ldots, \mathbf{u}_n" /> とします。内積は <InlineMath math="\langle \mathbf{x}, \mathbf{y} \rangle" /> と書きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レイリー商</h2>
            <p className="leading-relaxed">ベクトル <InlineMath math="\mathbf{x}" /> の方向で、<InlineMath math="A" /> がどれだけ伸ばすかを測る量を考えます。</p>

            <ContentBox type="definition" title="Definition 11.5-1 (レイリー商)">
                <p><InlineMath math="\mathbf{x} \neq \mathbf{0}" /> に対し、次の実数を <InlineMath math="A" /> の<b>レイリー商（Rayleigh quotient）</b>という。</p>
                <BlockMath math="R_A(\mathbf{x}) = \frac{\langle A \mathbf{x}, \mathbf{x} \rangle}{\langle \mathbf{x}, \mathbf{x} \rangle}" />
            </ContentBox>

            <ContentBox type="example" title="Example 11.5-1 (レイリー商の値)">
                <p><InlineMath math="A = \mathrm{diag}(3, 1)" /> では <InlineMath math="R_A(x, y) = (3x^2 + y^2)/(x^2 + y^2)" /> である。<InlineMath math="(1, 0)" /> で <InlineMath math="3" />、<InlineMath math="(0, 1)" /> で <InlineMath math="1" />、<InlineMath math="(1, 1)" /> で <InlineMath math="2" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">固有ベクトルの基底で展開すると、レイリー商は固有値の加重平均になります。</p>

            <ContentBox type="theorem" title="Theorem 11.5-1 (固有値の最大最小による特徴付け)">
                <p>任意の <InlineMath math="\mathbf{x} \neq \mathbf{0}" /> について <InlineMath math="\lambda_n \leq R_A(\mathbf{x}) \leq \lambda_1" /> であり、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \lambda_1 &= \max_{\mathbf{x} \neq \mathbf{0}} R_A(\mathbf{x}), \\ \lambda_n &= \min_{\mathbf{x} \neq \mathbf{0}} R_A(\mathbf{x}) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \mathbf{x} = \sum c_i \mathbf{u}_i" /> とおくと、正規直交性により次の式を得る。</p>
                <BlockMath math="R_A(\mathbf{x}) = \frac{\sum_i \lambda_i |c_i|^2}{\sum_i |c_i|^2}" />
                <p>これは固有値の加重平均なので、<InlineMath math="\lambda_n" /> と <InlineMath math="\lambda_1" /> の間にある。<InlineMath math="\mathbf{x} = \mathbf{u}_1" /> で <InlineMath math="\lambda_1" />、<InlineMath math="\mathbf{x} = \mathbf{u}_n" /> で <InlineMath math="\lambda_n" /> が実現する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最大と最小以外の固有値は、部分空間を使って表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クーラン・フィッシャーのミニマックス原理</h2>
            <p className="leading-relaxed"><InlineMath math="k" /> 番目の固有値は、「<InlineMath math="k" /> 次元の部分空間の中の最小値」を、部分空間を動かして最大にしたものです。</p>

            <ContentBox type="theorem" title="Theorem 11.5-2 (ミニマックス原理)">
                <p><InlineMath math="k = 1, \ldots, n" /> について次が成り立つ。ここで <InlineMath math="S" /> は <InlineMath math="\mathbb{C}^n" /> の部分空間を動き、<InlineMath math="\mathbf{x}" /> は <InlineMath math="S" /> の <InlineMath math="\mathbf{0}" /> でない元を動く。</p>
                <BlockMath math="\begin{aligned} \lambda_k &= \max_{\dim S = k} \; \min_{\mathbf{x} \in S} R_A(\mathbf{x}) \\ &= \min_{\dim S = n - k + 1} \; \max_{\mathbf{x} \in S} R_A(\mathbf{x}) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1式を示す。<InlineMath math="S_0 = \langle \mathbf{u}_1, \ldots, \mathbf{u}_k \rangle" /> では、<InlineMath math="R_A" /> は <InlineMath math="\lambda_1, \ldots, \lambda_k" /> の加重平均なので最小値は <InlineMath math="\lambda_k" /> である。よって右辺は <InlineMath math="\lambda_k" /> 以上である。</p>
                <p>次に任意の <InlineMath math="k" /> 次元部分空間 <InlineMath math="S" /> をとる。<InlineMath math="T = \langle \mathbf{u}_k, \ldots, \mathbf{u}_n \rangle" /> は <InlineMath math="n - k + 1" /> 次元である。次元の和が <InlineMath math="n + 1" /> なので、<InlineMath math="S \cap T" /> は <InlineMath math="\mathbf{0}" /> でない元 <InlineMath math="\mathbf{x}" /> を含む。<InlineMath math="\mathbf{x} \in T" /> より <InlineMath math="R_A(\mathbf{x}) \leq \lambda_k" /> である。よって <InlineMath math="S" /> での最小値は <InlineMath math="\lambda_k" /> 以下となる。</p>
                <p>第2式は、第1式を <InlineMath math="-A" /> に適用すれば得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">固有ベクトルを知らなくても比較ができる点が、この原理の強みです。その応用として、行列に小さな変化を加えたとき、固有値がどれだけ動くかを評価できます。もとの行列に加える小さな変化を<strong>摂動</strong>（せつどう）といいます。</p>

            <ContentBox type="corollary" title="Corollary 11.5-1 (ワイルの摂動不等式)">
                <p><InlineMath math="B" /> もエルミート行列とし、<InlineMath math="E = B - A" /> の固有値がすべて <InlineMath math="[-\delta, \delta]" /> にあるとする。<InlineMath math="B" /> の <InlineMath math="k" /> 番目に大きい固有値を <InlineMath math="\mu_k" /> とすると、次が成り立つ。</p>
                <BlockMath math="|\mu_k - \lambda_k| \leq \delta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 11.5-1 より、すべての <InlineMath math="\mathbf{x}" /> で <InlineMath math="-\delta \leq R_E(\mathbf{x}) \leq \delta" /> である。<InlineMath math="R_B = R_A + R_E" /> なので <InlineMath math="R_A - \delta \leq R_B \leq R_A + \delta" /> となる。各辺に「<InlineMath math="k" /> 次元部分空間上の最小値の最大値」をとると、Theorem 11.5-2 より <InlineMath math="\lambda_k - \delta \leq \mu_k \leq \lambda_k + \delta" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この不等式は、エルミート行列の固有値が誤差に対して安定であることを保証します。</p>

            <ContentBox type="example" title="Example 11.5-2 (小さな摂動)">
                <p><InlineMath math="A = \mathrm{diag}(3, 1)" /> に、非対角成分が <InlineMath math="0.1" />、対角成分が <InlineMath math="0" /> の行列 <InlineMath math="E" /> を加える。<InlineMath math="E" /> の固有値は <InlineMath math="\pm 0.1" /> なので、<InlineMath math="B = A + E" /> の固有値は <InlineMath math="[2.9, 3.1]" /> と <InlineMath math="[0.9, 1.1]" /> にある。実際の値は <InlineMath math="2 \pm \sqrt{1.01}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="振動の固有振動数">
                <p>膜や弦の固有振動数は、エネルギーの比の最小値やミニマックス値として特徴付けられます。部分空間を制限すれば固有値の上からの評価が得られ、これがレイリー・リッツ法の考え方です。無限次元の場合は、変分法や関数解析で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§11.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>レイリー商は、固有値の加重平均である。</li>
                    <li>最大固有値と最小固有値は、レイリー商の最大値と最小値である。</li>
                    <li><InlineMath math="k" /> 番目の固有値は、ミニマックス原理で特徴付けられる。</li>
                    <li>摂動による固有値の変化は、摂動の固有値の大きさで抑えられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
