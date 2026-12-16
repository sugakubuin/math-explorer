import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BorelCantelliLemmas() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                大数の法則は、試行をくり返したときの相対頻度が確率に近づくという、確率論の最も基本的な定理です。この章ではその弱い形と強い形を証明し、応用としてモンテカルロ法を扱います。この節では、その準備として、事象列が「無限回起こる」確率を判定するボレル＝カンテリの補題を示します。§1.1 で導入した上極限 <InlineMath math="\displaystyle \limsup_n A_n" /> は、まさに「<InlineMath math="A_n" /> が無限回起こる」という事象でした。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第 1 補題</h2>

            <p className="leading-relaxed">
                確率の和が有限なら、事象はほとんど確実に有限回しか起こりません。Theorem 6.1-2 の証明で使った議論を、独立した補題として述べます。
            </p>

            <ContentBox type="lemma" title="Lemma 8.1-1 (ボレル＝カンテリの第 1 補題)">
                <p>事象列 <InlineMath math="A_1, A_2, \ldots" /> が <InlineMath math="\displaystyle \sum_{n=1}^\infty P(A_n) < \infty" /> を満たすなら</p>
                <BlockMath math="P\Big(\limsup_{n \to \infty} A_n\Big) = 0" />
                <p>である。すなわち、ほとんど確実に <InlineMath math="A_n" /> は有限回しか起こらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \limsup_n A_n = \bigcap_{n=1}^\infty \bigcup_{k \ge n} A_k" /> なので、各 <InlineMath math="n" /> について <InlineMath math="\displaystyle \limsup_n A_n \subset \bigcup_{k \ge n} A_k" /> である。可算劣加法性より</p>
                <BlockMath math="P\Big(\limsup_{n \to \infty} A_n\Big) \le \sum_{k = n}^\infty P(A_k)" />
                <p>であり、右辺は収束する級数の裾なので <InlineMath math="n \to \infty" /> で 0 に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                §6.1 の例を、この補題の言葉で読み直します。
            </p>

            <ContentBox type="example" title={<span>Example 8.1-1 (確率が <InlineMath math="1/n^2" /> の事象)</span>}>
                <p><InlineMath math="P(X_n = 1) = 1/n^2" />、<InlineMath math="P(X_n = 0) = 1 - 1/n^2" /> とし、<InlineMath math="A_n = \{X_n = 1\}" /> とする。<InlineMath math="\displaystyle \sum_n 1/n^2 < \infty" /> なので、第 1 補題より <InlineMath math="\displaystyle P(\limsup_n A_n) = 0" /> である。つまり、ほとんどすべての <InlineMath math="\omega" /> について <InlineMath math="X_n(\omega) = 1" /> となる <InlineMath math="n" /> は有限個で、ある番号から先は <InlineMath math="X_n(\omega) = 0" /> となる。これは Example 6.1-3 の結論 <InlineMath math="X_n \to 0" /> a.s. と同じである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                第 1 補題の重要な特徴は、仮定の弱さにあります。
            </p>

            <ContentBox type="remark" title="第 1 補題は独立性を必要としない">
                <p>第 1 補題の証明では可算劣加法性しか使っておらず、事象どうしの関係について何も仮定していません。したがって、どんなに複雑に依存し合う事象列にも適用できます。この汎用性のため、第 1 補題は概収束を示す標準的な道具になっています（§8.3）。これに対して、次の第 2 補題は独立性を本質的に必要とします。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第 2 補題</h2>

            <p className="leading-relaxed">
                逆に確率の和が無限大なら、事象は無限回起こるでしょうか。独立性を仮定すれば、答えは肯定的です。証明では、補集合の確率の積を評価するために、不等式 <InlineMath math="1 - x \le e^{-x}" />（<InlineMath math="g(x) = e^{-x} - 1 + x" /> は <InlineMath math="x = 0" /> で最小値 0 をとる）を使います。
            </p>

            <ContentBox type="lemma" title="Lemma 8.1-2 (ボレル＝カンテリの第 2 補題)">
                <p>事象列 <InlineMath math="A_1, A_2, \ldots" /> が相互独立で <InlineMath math="\displaystyle \sum_{n=1}^\infty P(A_n) = \infty" /> を満たすなら</p>
                <BlockMath math="P\Big(\limsup_{n \to \infty} A_n\Big) = 1" />
                <p>である。すなわち、ほとんど確実に <InlineMath math="A_n" /> は無限回起こる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>補集合は <InlineMath math="\displaystyle (\limsup_n A_n)^c = \bigcup_{n=1}^\infty \bigcap_{k \ge n} A_k^c" /> なので、各 <InlineMath math="n" /> について <InlineMath math="\displaystyle P(\bigcap_{k \ge n} A_k^c) = 0" /> を示せばよい。<InlineMath math="m > n" /> とすると、Proposition 4.1-2 より <InlineMath math="A_k^c" /> も相互独立なので</p>
                <BlockMath math="\begin{aligned} P\Big(\bigcap_{k=n}^m A_k^c\Big) &= \prod_{k=n}^m (1 - P(A_k)) \\ &\le \exp\Big(-\sum_{k=n}^m P(A_k)\Big) \end{aligned}" />
                <p>である。<InlineMath math="m \to \infty" /> とすると右辺は 0 に収束し、左辺の事象は <InlineMath math="\displaystyle \bigcap_{k \ge n} A_k^c" /> に単調に減少するので、確率の連続性（Theorem 1.3-1）より <InlineMath math="\displaystyle P(\bigcap_{k \ge n} A_k^c) = 0" /> である。可算個の零集合の和は零集合なので、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                第 2 補題を使うと、コイン投げの直感的な事実が厳密に証明できます。
            </p>

            <ContentBox type="example" title="Example 8.1-2 (表の出方)">
                <p>公正なコインを独立に投げ続ける。</p>
                <p>(1) <InlineMath math="A_n" /> を「<InlineMath math="n" /> 回目が表」とすると、<InlineMath math="A_n" /> は相互独立で <InlineMath math="\displaystyle \sum_n 1/2 = \infty" /> なので、表はほとんど確実に無限回出る。</p>
                <p>(2) <InlineMath math="k \ge 1" /> を固定し、<InlineMath math="B_j" /> を「<InlineMath math="(j-1)k + 1" /> 回目から <InlineMath math="jk" /> 回目までの <InlineMath math="k" /> 回がすべて表」とする。<InlineMath math="B_j" /> は互いに重ならない回の結果で決まるので相互独立であり（Corollary 4.2-2 (1) により、どの有限個についても積の公式が成り立つ）、<InlineMath math="P(B_j) = 2^{-k}" /> である。<InlineMath math="\displaystyle \sum_j 2^{-k} = \infty" /> なので、<InlineMath math="B_j" /> はほとんど確実に無限回起こる。とくに、表が <InlineMath math="k" /> 回続く並びは、どんなに <InlineMath math="k" /> が大きくても、ほとんど確実に無限回現れる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-3 (独立性が必要な例)">
                <p><InlineMath math="P(A) = 1/2" /> の事象 <InlineMath math="A" /> をとり、すべての <InlineMath math="n" /> で <InlineMath math="A_n = A" /> とする。<InlineMath math="\displaystyle \sum_n P(A_n) = \infty" /> だが、<InlineMath math="\displaystyle \limsup_n A_n = A" /> なので <InlineMath math="\displaystyle P(\limsup_n A_n) = 1/2" /> である。<InlineMath math="A_n" /> は独立でないので、第 2 補題の結論は成り立たない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用：極値の増大度</h2>

            <p className="leading-relaxed">
                2 つの補題を組み合わせると、確率変数列が「どのくらいの速さで大きな値をとるか」を正確に決められます。第 1 補題で上からの評価を、第 2 補題で下からの評価を得るのが典型的な使い方です。
            </p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (指数分布列の上極限)">
                <p><InlineMath math="X_1, X_2, \ldots" /> を <InlineMath math="\mathrm{Exp}(1)" /> の i.i.d. 列とすると</p>
                <BlockMath math="\limsup_{n \to \infty} \frac{X_n}{\log n} = 1 \quad \text{a.s.}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c > 0" />、<InlineMath math="n \ge 2" /> について <InlineMath math="P(X_n > c\log n) = e^{-c\log n} = n^{-c}" /> である。</p>
                <p>上からの評価：<InlineMath math="c > 1" /> なら <InlineMath math="\displaystyle \sum_n n^{-c} < \infty" /> なので、第 1 補題より、ほとんど確実に <InlineMath math="X_n > c\log n" /> は有限回しか起こらず、<InlineMath math="\displaystyle \limsup_n X_n/\log n \le c" /> である。<InlineMath math="c = 1 + 1/k" />（<InlineMath math="k = 1, 2, \ldots" />）について可算個の確率 1 の事象の共通部分をとると、<InlineMath math="\displaystyle \limsup_n X_n/\log n \le 1" /> a.s. となる。</p>
                <p>下からの評価：事象 <InlineMath math="\{X_n > \log n\}" /> は独立な確率変数 <InlineMath math="X_n" /> で決まるので相互独立であり、<InlineMath math="\displaystyle \sum_n n^{-1} = \infty" /> である。第 2 補題より、ほとんど確実に <InlineMath math="X_n > \log n" /> が無限回起こり、<InlineMath math="\displaystyle \limsup_n X_n/\log n \ge 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                第 2 補題は、確率収束と概収束の違いを示す例も与えます。§6.2 で予告した結果を証明します。
            </p>

            <ContentBox type="example" title="Example 8.1-4 (確率収束するが概収束しない独立列)">
                <p><InlineMath math="X_1, X_2, \ldots" /> は独立で、<InlineMath math="P(X_n = n) = 1/n" />、<InlineMath math="P(X_n = 0) = 1 - 1/n" /> とする。<InlineMath math="P(|X_n| > \varepsilon) \le 1/n \to 0" /> なので、<InlineMath math="X_n \xrightarrow{P} 0" /> である。一方、事象 <InlineMath math="\{X_n = n\}" /> は相互独立で <InlineMath math="\displaystyle \sum_n 1/n = \infty" /> なので、第 2 補題より、ほとんど確実に <InlineMath math="X_n = n" /> が無限回起こる。よって、ほとんどすべての <InlineMath math="\omega" /> で <InlineMath math="X_n(\omega)" /> は 0 に収束しない。確率収束の極限は 0 しかありえないので（極限はほとんど確実に一意）、<InlineMath math="X_n" /> はどんな確率変数にも概収束しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                第 2 補題の結論が「確率 1」であり、確率 <InlineMath math="1/2" /> のような中間の値にならなかったことには、深い理由があります。
            </p>

            <ContentBox type="remark" title="コルモゴロフの 0-1 法則">
                <p>独立な確率変数列 <InlineMath math="X_1, X_2, \ldots" /> について、有限個の <InlineMath math="X_n" /> の値を変えても起こるかどうかが変わらない事象を末尾事象といいます。「<InlineMath math="X_n = n" /> が無限回起こる」や「<InlineMath math="\bar{X}_n" /> が収束する」は末尾事象です。コルモゴロフの 0-1 法則によれば、独立列の末尾事象の確率は 0 か 1 のどちらかです。ボレル＝カンテリの補題は、その確率が 0 と 1 のどちらであるかを判定する具体的な基準とみることができます。0-1 法則の証明はより進んだ確率論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ボレル＝カンテリの補題」の内容を、次にまとめます。続く §8.2 では「弱大数の法則」に進みます。
            </p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第 1 補題：<InlineMath math="\sum P(A_n) < \infty" /> なら、ほとんど確実に <InlineMath math="A_n" /> は有限回しか起こらない。独立性は不要である。</li>
                    <li>第 2 補題：<InlineMath math="A_n" /> が相互独立で <InlineMath math="\sum P(A_n) = \infty" /> なら、ほとんど確実に <InlineMath math="A_n" /> は無限回起こる。独立性は外せない。</li>
                    <li>2 つの補題を組み合わせると、<InlineMath math="\limsup X_n/\log n = 1" />（指数分布列）のような極値の増大度が決まる。</li>
                    <li>独立で <InlineMath math="P(X_n = n) = 1/n" /> の列は、確率収束するが概収束しない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
