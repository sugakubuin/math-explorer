import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExtremeValueTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.2 において、開区間での連続関数は必ずしも有界にならないことを見ました。
                しかし、定義域が「有界な閉区間」である場合、関数は決して発散せず、さらには絶対に最大値と最小値を「達成」するという強力な性質が成り立ちます。
                これを主張するのが<strong>最大値・最小値定理</strong>（時にはワイエルシュトラスの定理とも呼ばれます）です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大値・最小値定理</h2>

            <p>
                関数の最大値（最小値）が存在するとは、値域が単に上に（下に）有界であるだけでなく、その上限（下限）の値をとりうる <InlineMath math="x" /> が定義域内に存在するという意味です。
            </p>


            <p>
                定理の証明は2つの段階からなります。まず、閉区間上の連続関数が有界であることを補題として示します。
            </p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (閉区間上の連続関数は有界)">
                <p>関数 <InlineMath math="f" /> が有界閉区間 <InlineMath math="[a, b]" /> 上で連続ならば、<InlineMath math="f" /> は <InlineMath math="[a, b]" /> 上で有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が上に有界でないと仮定する。各自然数 <InlineMath math="n" /> に対して <InlineMath math="f(x_n) > n" /> となる <InlineMath math="x_n \in [a, b]" /> がある。<InlineMath math="\{x_n\}" /> は有界であるから、ボルツァーノ＝ワイエルシュトラスの定理により収束部分列 <InlineMath math="\{x_{n_k}\}" /> を持ち、その極限を <InlineMath math="x^*" /> とおくと <InlineMath math="x^* \in [a, b]" /> である。<InlineMath math="f" /> は <InlineMath math="x^*" /> で連続であるから <InlineMath math="f(x_{n_k}) \to f(x^*)" /> となるが、<InlineMath math="f(x_{n_k}) > n_k \to \infty" /> であり矛盾する。下に有界でないと仮定した場合も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                有界性が示されたので、上限の達成を示します。
            </p>
            <ContentBox type="theorem" title="Theorem 4.4-1 (最大値・最小値定理)">
                <p>
                    関数 <InlineMath math="f" /> が有界な閉区間 <InlineMath math="[a, b]" /> 上で連続であるとする。
                    このとき、<InlineMath math="f" /> は <InlineMath math="[a, b]" /> 上で最大値および最小値を持つ。
                    すなわち、ある実数 <InlineMath math="c, d \in [a, b]" /> が存在して、任意の <InlineMath math="x \in [a, b]" /> に対して
                </p>
                <BlockMath math="f(d) \leq f(x) \leq f(c)" />
                <p>
                    が成り立つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M = \sup\{ f(x) \mid x \in [a, b] \}" /> とおく。Lemma 4.4-1 により <InlineMath math="f" /> は上に有界であるから、上限公理により <InlineMath math="M" /> が存在する。<InlineMath math="M" /> は上限であるから、各 <InlineMath math="n" /> について <InlineMath math="f(x_n) > M - 1/n" /> となる <InlineMath math="x_n \in [a, b]" /> がある。ボルツァーノ＝ワイエルシュトラスの定理により、<InlineMath math="\{x_n\}" /> は収束部分列 <InlineMath math="\{x_{n_k}\}" /> を持ち、その極限を <InlineMath math="c" /> とすると <InlineMath math="c \in [a, b]" /> である。<InlineMath math="f" /> は連続であるから <InlineMath math="f(x_{n_k}) \to f(c)" /> であり、<InlineMath math="M - 1/n_k < f(x_{n_k}) \le M" /> より <InlineMath math="f(x_{n_k}) \to M" /> となる。したがって <InlineMath math="f(c) = M" /> であり、<InlineMath math="f" /> は <InlineMath math="c" /> で最大値をとる。最小値は <InlineMath math="-f" /> に同じ議論を適用すれば得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 4.4-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.4-1 (最大値・最小値の確認)">
                <p><InlineMath math="f(x) = x^2 - 2x" /> は <InlineMath math="[0, 3]" /> 上で連続である。<InlineMath math="f(x) = (x - 1)^2 - 1" /> より、<InlineMath math="x = 1" /> で最小値 <InlineMath math="-1" />、端点 <InlineMath math="x = 3" /> で最大値 <InlineMath math="f(3) = 3" /> をとる。定理が保証する最大値・最小値が、実際に具体的な点で達成されている。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (仮定が外れた場合の反例)">
                <p><InlineMath math="[0, 1)" /> 上の連続関数 <InlineMath math="f(x) = x" /> は、上限 <InlineMath math="1" /> を持つが最大値を持たない。また、<InlineMath math="[0, 1]" /> 上の不連続関数 <InlineMath math="f(x) = x" /> (<InlineMath math="x < 1" />)、<InlineMath math="f(1) = 0" /> も、上限 <InlineMath math="1" /> をとる点がないので最大値を持たない。閉区間であること、連続であることのどちらも欠かせない。</p>
            </ContentBox>



            <p>
                ボルツァーノ＝ワイエルシュトラスの定理を用いたこのアプローチ以外にも、区間縮小法を用いた証明などがありますが、いずれにせよ実数の完備性（数列の集積点、あるいは上限公理）が核心的な役割を果たしています。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">閉区間の像</h2>

            <p>
                最大値・最小値定理と中間値の定理を組み合わせると、閉区間の像が何であるかが決まります。
            </p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (連続関数による閉区間の像)">
                <p><InlineMath math="[a, b]" /> 上の連続関数 <InlineMath math="f" /> の像は閉区間 <InlineMath math="[m, M]" />（<InlineMath math="m, M" /> は <InlineMath math="f" /> の最小値・最大値）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最大値・最小値定理により <InlineMath math="f" /> は最小値 <InlineMath math="m" /> と最大値 <InlineMath math="M" /> をとり、<InlineMath math="f([a, b]) \subseteq [m, M]" /> である。逆に、Corollary 4.3-2 により <InlineMath math="f([a, b])" /> は区間であり、<InlineMath math="m, M" /> を含むので <InlineMath math="[m, M]" /> を含む。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                有界閉区間のこの性質は、位相空間論でより一般的な形で扱われます。
            </p>

            <ContentBox type="remark" title="コンパクト性への一般化">
                <p>最大値・最小値定理の本質は、有界閉区間が「コンパクト」であることにあります。位相空間論 では、コンパクト集合上の連続関数が最大値・最小値をとることが一般化して示されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、この節では「最大値・最小値定理」について見てきました。最後に、要点をまとめておきます。次の §4.5 では「単調関数と凸関数」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最大値・最小値定理は、有界な閉区間上の連続関数が常に最大値と最小値を持つことを保証する。</li>
                    <li>開区間や非有界区間では成立しない大域的で強い性質である。</li>
                    <li>証明には「有界であることを示すステップ」と「上限を達成することを示すステップ」の2段階を用い、実数の完備性が本質的に利用される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
