import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_3_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>ワイエルシュトラスの <InlineMath math="\wp" /> 関数の定義の級数を書け。</p>
                    <ExerciseSolution>
                        <BlockMath math="\wp(z) = \frac{1}{z^2} + {\sum}'\left(\frac{1}{(z - \omega)^2} - \frac{1}{\omega^2}\right)" />
                        <p>である。和は <InlineMath math="0" /> でない格子点にわたる（Definition 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="\wp" /> が満たす1階の微分方程式を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\wp')^2 = 4\wp^3 - g_2\wp - g_3" /> である（Theorem 3.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="j" /> 不変量の定義を述べ、正方格子と六角格子での値を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="j = 1728g_2^3/(g_2^3 - 27g_3^2)" /> である。正方格子では <InlineMath math="1728" />、六角格子では <InlineMath math="0" /> である（Definition 3.5-2、Example 3.5-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="g_2 = 4" />、<InlineMath math="g_3 = 0" /> の格子について、<InlineMath math="e_1, e_2, e_3" /> の値の集合と <InlineMath math="\Delta" />、<InlineMath math="j" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="4x^3 - 4x = 4x(x-1)(x+1)" /> なので、<InlineMath math="\{e_1, e_2, e_3\} = \{1, 0, -1\}" /> である。<InlineMath math="\Delta = 64" />、<InlineMath math="j = 1728 \cdot 64/64 = 1728" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="\wp'(z)^2" /> の基本周期平行四辺形内の極と零点を、位数とともに答えよ。</p>
                    <ExerciseSolution>
                        <p>極は格子点で6位、零点は3つの半周期でそれぞれ2位である。位数 <InlineMath math="6" /> で零点の位数の和も <InlineMath math="6" /> である（Theorem 3.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="G_8 = (3/7)G_4^2" /> を用いて、<InlineMath math="G_8" /> を <InlineMath math="g_2" /> で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G_4 = g_2/60" /> より <InlineMath math="G_8 = (3/7)\cdot g_2^2/3600 = g_2^2/8400" /> である（Example 3.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="a \notin \Lambda" />、<InlineMath math="2a \notin \Lambda" /> とする。<InlineMath math="a" /> と <InlineMath math="-a" /> に1位の極をもち、<InlineMath math="0" /> に2位の零点をもつ偶楕円関数を <InlineMath math="\wp" /> で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = 1/(\wp(z) - \wp(a))" /> である。分母は <InlineMath math="\pm a" /> に1位の零点をもち（Corollary 3.2-1）、<InlineMath math="0" /> で2位の極をもつので、<InlineMath math="f" /> は条件を満たす。定数倍の自由度がある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="e_j = \wp(\omega_j/2)" />（<InlineMath math="\omega_3 = \omega_1 + \omega_2" />）とする。次の等式を証明せよ。</p>
                    <BlockMath math="\begin{aligned} &(\wp(z) - e_1)(\wp(z + \omega_1/2) - e_1) \\ &= (e_1 - e_2)(e_1 - e_3) \end{aligned}" />
                    <ExerciseSolution>
                        <p><InlineMath math="f(z) = (\wp(z) - e_1)(\wp(z + \omega_1/2) - e_1)" /> は楕円関数である。<InlineMath math="\wp(z) - e_1" /> は <InlineMath math="0" /> に2位の極、<InlineMath math="\omega_1/2" /> に2位の零点をもつ。平行移動した因子は <InlineMath math="\omega_1/2" /> に2位の極、<InlineMath math="0" /> に2位の零点をもつ。よって <InlineMath math="f" /> は極をもたず定数である（Theorem 2.4-1）。<InlineMath math="z = \omega_2/2" /> を代入すると、<InlineMath math="\wp(\omega_2/2 + \omega_1/2) = e_3" /> より</p>
                        <BlockMath math="f = (e_2 - e_1)(e_3 - e_1)" />
                        <p>となる。これは右辺に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>任意の楕円関数 <InlineMath math="f \in \mathcal{K}(\Lambda)" /> が偶関数で、極が格子点だけならば、<InlineMath math="f" /> は <InlineMath math="\wp" /> の多項式であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> の格子点での極の位数は偶数 <InlineMath math="2n" /> である（Lemma 3.6-1）。<InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 0" /> なら定数である。<InlineMath math="f" /> の主要部の最高次の係数を <InlineMath math="c" /> とすると、<InlineMath math="f - c\wp^n" /> は偶で、極は格子点だけで位数は <InlineMath math="2n" /> より小さい。偶関数なので位数は <InlineMath math="2n - 2" /> 以下である。帰納法の仮定より <InlineMath math="f - c\wp^n" /> は <InlineMath math="\wp" /> の多項式であり、<InlineMath math="f" /> も多項式である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>2つの格子の <InlineMath math="\wp" /> 関数が一致するための必要十分条件は、<InlineMath math="(g_2, g_3)" /> が一致することであると証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\wp" /> が一致すれば、ローラン係数 <InlineMath math="g_2/20" />、<InlineMath math="g_3/28" /> が一致する（Example 3.3-2）。逆に <InlineMath math="(g_2, g_3)" /> が一致すれば、Corollary 3.4-2 の漸化式より、すべてのローラン係数が一致する。したがって2つの <InlineMath math="\wp" /> は原点の近くで一致し、一致の定理より全体で一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
