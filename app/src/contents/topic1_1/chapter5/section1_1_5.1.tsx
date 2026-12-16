import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function InverseMatrixDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                「逆行列」は、実数における「逆数」に相当する概念です。
                <InlineMath math="ax = 1" /> となる <InlineMath math="x" /> が <InlineMath math="1/a" /> であったように、
                行列の世界でも <InlineMath math="AX = I" /> となる <InlineMath math="X" /> を考えます。
                しかし、すべての行列に逆行列が存在するわけではありません。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 逆行列の定義
            ────────────────────────────── */}
            <p className="leading-relaxed">この節では、逆行列の定義を述べ、存在するための条件を調べます。存在すればただ1つであることも確かめるので、計算方法は後でゆっくり考えることができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">逆行列の定義</h2>

            {/* Definition 5.1-1 */}
            <p className="leading-relaxed">数の方程式 <InlineMath math="ax = b" /> は、<InlineMath math="a" /> が <InlineMath math="0" /> でなければ、両辺に逆数を掛けて解けます。行列の方程式 <InlineMath math="A\mathbf{x} = \mathbf{b}" /> でも同じことができれば便利です。行列の積は順序を入れ替えられないので、左右どちらから掛けても単位行列になることを要求します。</p>

            <ContentBox type="definition" title="Definition 5.1-1 （正則行列と逆行列）">
                <p>
                    <InlineMath math="n \times n" /> 正方行列 <InlineMath math="A" /> に対して、
                </p>
                <BlockMath math="AX = XA = I" />
                <p>
                    を満たす <InlineMath math="n \times n" /> 行列 <InlineMath math="X" /> が存在するとき、<InlineMath math="A" /> は<strong>正則</strong>（regular, invertible、可逆）であるという。
                    この <InlineMath math="X" /> を <InlineMath math="A" /> の<strong>逆行列</strong>（inverse matrix）と呼び、<InlineMath math="A^{-1}" /> で表す（Theorem 5.1-1 で示すように、<InlineMath math="X" /> はただ一つである）。
                    正則でない正方行列を<strong>特異行列</strong>（singular matrix）という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 （逆行列であることの確認）">
                <p><InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}" />、<InlineMath math="X = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}" /> とすると、</p>
                <BlockMath math="\begin{aligned} AX &= \begin{pmatrix} 6 - 5 & -2 + 2 \\ 15 - 15 & -5 + 6 \end{pmatrix} = I, \\ XA &= \begin{pmatrix} 6 - 5 & 3 - 3 \\ -10 + 10 & -5 + 6 \end{pmatrix} = I \end{aligned}" />
                <p>
                    なので、<InlineMath math="A" /> は正則で <InlineMath math="A^{-1} = X" /> である。
                    一方、零行列 <InlineMath math="O_2" /> は、どんな <InlineMath math="X" /> に対しても <InlineMath math="O_2 X = O_2 \neq I" /> なので特異行列である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">定義では <InlineMath math="AX = I" /> と <InlineMath math="XA = I" /> の両方を要求しました。行列の積は可換ではないので、片方だけでは足りないように見えるからです（実は正方行列なら片方から他方が従いますが、それは §5.3 で確かめます）。次に、逆行列がいくつあるかを調べます。</p>

            {/* Theorem 5.1-1 */}
            <ContentBox type="theorem" title="Theorem 5.1-1 （逆行列の一意性）">
                <p>
                    行列 <InlineMath math="A" /> が正則であるとき、その逆行列 <InlineMath math="A^{-1}" /> はただ一つ存在する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="X" /> と <InlineMath math="Y" /> がともに <InlineMath math="A" /> の逆行列であると仮定する。
                    すなわち、<InlineMath math="AX = XA = I" /> かつ <InlineMath math="AY = YA = I" /> が成り立つとする。
                    このとき、
                </p>
                <BlockMath math="X = XI = X(AY) = (XA)Y = IY = Y" />
                <p>
                    より、<InlineMath math="X = Y" /> でなければならない。
                    したがって、逆行列はただ一つに定まる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 正則性条件
            ────────────────────────────── */}
            <p className="leading-relaxed">一意性の証明では、結合法則だけが使われています。逆行列がただ1つに定まるからこそ、<InlineMath math="A^{-1}" /> という記号を使うことができます。零行列でなくても逆行列をもたない行列がある点は、数の世界との大きな違いです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">逆行列の存在条件</h2>

            <p>
                どのようなときに逆行列が存在するのでしょうか。
                実は、前章で学んだ「行列式」がその判定基準になります。
            </p>

            {/* Theorem 5.1-2 */}
            <ContentBox type="theorem" title="Theorem 5.1-2 （正則条件）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> が正則である（逆行列を持つ）ための必要十分条件は、次が成り立つことである。
                </p>
                <BlockMath math="\det(A) \neq 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="(\Rightarrow)" /> <InlineMath math="A" /> が正則なら <InlineMath math="AA^{-1} = I" /> である。
                    両辺の行列式をとると、Theorem 4.5-4 と 4.5-3 より <InlineMath math="|A||A^{-1}| = |I| = 1" /> となる。
                    よって <InlineMath math="|A| \neq 0" /> である。
                </p>
                <p>
                    <InlineMath math="(\Leftarrow)" /> <InlineMath math="|A| \neq 0" /> なら、次節の Theorem 5.2-1 より、余因子行列 <InlineMath math="\tilde{A}" /> を使った <InlineMath math="X = \frac{1}{|A|}\tilde{A}" /> が <InlineMath math="AX = XA = I" /> を満たす。
                    Theorem 5.2-1 の証明は余因子展開だけを使い、この定理を使わない。よって <InlineMath math="A" /> は正則である。
                </p>
                <p>
                    なお、<InlineMath math="(\Rightarrow)" /> の計算から <InlineMath math="|A^{-1}| = 1/|A|" /> もわかる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            {/* Example 5.1-2 */}
            <p className="leading-relaxed">定理により、逆行列があるかどうかは行列式という1つの数で判定できます。行列式が <InlineMath math="0" /> の行列は、平面や空間をより低い次元へつぶしてしまうため、元に戻す操作が存在しません。具体的な行列で確かめます。</p>

            <ContentBox type="example" title="Example 5.1-2">
                <p>次の行列は正則か判定せよ。</p>
                <p>
                    (1) <InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}" />
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    (2) <InlineMath math="B = \begin{pmatrix} 2 & 4 \\ 3 & 6 \end{pmatrix}" />
                </p>
                <p className="font-bold mt-4">解．</p>
                <p>
                    <strong>(1)</strong>
                    行列式は <InlineMath math="2 \cdot 3 - 1 \cdot 5 = 6 - 5 = 1 \neq 0" />。
                    よって正則であり、逆行列を持つ。
                </p>
                <p>
                    <strong>(2)</strong>
                    行列式は <InlineMath math="2 \cdot 6 - 4 \cdot 3 = 12 - 12 = 0" />。
                    よって特異行列であり、逆行列を持たない。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">正則性は、ここまで学んだ多くの条件と結び付いています。それらをまとめておきます。</p>

            <ContentBox type="remark" title="正則性の言い換え">
                <p>
                    <InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> について、行列式が <InlineMath math="0" /> でないこと、階数が <InlineMath math="n" /> に等しいこと、方程式 <InlineMath math="A\mathbf{x} = \mathbf{0}" /> の解が零ベクトルだけであること、列ベクトルが一次独立であることは、どれも同じ性質の言い換えです。
                    行列式と階数の関係は Theorem 4.6-1 の証明で、階数と方程式・一次独立の関係は §3.4 の備考で見たとおりです。
                    逆に、階数が <InlineMath math="n" /> なら簡約行階段形は <InlineMath math="I" /> になり、行基本変形で行列式に掛かる数は <InlineMath math="0" /> でないので、<InlineMath math="|A| \neq 0" /> となります。
                </p>
            </ContentBox>

            <p className="leading-relaxed">次節では、逆行列を実際に計算します。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>正則行列</strong>: <InlineMath math="AX=I" /> となる逆行列 <InlineMath math="X" /> を持つ行列。</li>
                    <li>逆行列が存在すれば、それは唯一つに定まる。</li>
                    <li>正則である条件は <InlineMath math="\det A \neq 0" />。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
