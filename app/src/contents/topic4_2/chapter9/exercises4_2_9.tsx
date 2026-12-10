import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_2_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>除数 <InlineMath math="D" /> に対する空間 <InlineMath math="L(D)" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="L(D) = \{f \in \mathcal{M}(X) : (f) + D \ge 0\} \cup \{0\}" />
                        <p>である。<InlineMath math="(f)" /> は <InlineMath math="f" /> の主除数である（Definition 9.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>リーマン＝ロッホの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>種数 <InlineMath math="g" /> のコンパクトリーマン面の任意の除数 <InlineMath math="D" /> と標準除数 <InlineMath math="K" /> に対し</p>
                        <BlockMath math="\ell(D) - \ell(K - D) = \deg D + 1 - g" />
                        <p>が成り立つ（Theorem 9.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>アーベルの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>次数 <InlineMath math="0" /> の除数 <InlineMath math="D" /> が主除数であることと、アーベル＝ヤコビ写像の値 <InlineMath math="u(D)" /> がヤコビ多様体で <InlineMath math="0" /> であることは同値である（Theorem 9.6-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="\hat{\mathbb{C}}" /> で <InlineMath math="D = 2\cdot[0] + [1] - [\infty]" /> とする。<InlineMath math="L(D)" /> の基底を求め、リーマン＝ロッホの定理と比較せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f \in L(D)" /> は、<InlineMath math="0" /> に高々2位、<InlineMath math="1" /> に高々1位の極をもち、<InlineMath math="\infty" /> で1位以上の零点をもつ。<InlineMath math="f = P(z)/(z^2(z-1))" /> とおくと、<InlineMath math="\infty" /> の条件は <InlineMath math="\deg P \le 2" /> である。基底は</p>
                        <BlockMath math="\frac{1}{z^2(z-1)}, \quad \frac{1}{z(z-1)}, \quad \frac{1}{z-1}" />
                        <p>で <InlineMath math="\ell(D) = 3" /> である。<InlineMath math="\deg D = 2" />、<InlineMath math="g = 0" /> より <InlineMath math="\deg D + 1 - g = 3" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p>種数 <InlineMath math="3" /> の面で、<InlineMath math="\deg D = 7" /> のとき <InlineMath math="\ell(D)" /> を求めよ。また <InlineMath math="\deg K" /> と <InlineMath math="\ell(K)" /> を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\deg D = 7 > 2g - 2 = 4" /> なので、Corollary 9.4-1 (2) より <InlineMath math="\ell(D) = 7 + 1 - 3 = 5" /> である。<InlineMath math="\deg K = 4" />、<InlineMath math="\ell(K) = g = 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p><InlineMath math="\mathbb{C}/\Lambda" /> の点 <InlineMath math="a, b, c" /> に対し、除数 <InlineMath math="[a] + [b] - [c] - [0]" /> が主除数となる条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>次数は <InlineMath math="0" /> である。Theorem 9.6-2 と Example 9.6-2 より</p>
                        <BlockMath math="a + b - c \in \Lambda" />
                        <p>が必要十分条件である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p>種数 <InlineMath math="2" /> の面の1点 <InlineMath math="p" /> の空隙値として起こりうる組をすべて挙げよ。</p>
                    <ExerciseSolution>
                        <p>空隙値は2個で、<InlineMath math="2g - 1 = 3" /> 以下である。<InlineMath math="1" /> は常に空隙値である（次数 <InlineMath math="1" /> の関数があれば球面となる）。残る1つは <InlineMath math="2" /> か <InlineMath math="3" /> で、組は <InlineMath math="\{1, 2\}" /> か <InlineMath math="\{1, 3\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p>種数 <InlineMath math="g \ge 2" /> の面で、次数 <InlineMath math="2" /> の有理型関数が存在すれば、<InlineMath math="\ell(D) = 2" /> となる次数 <InlineMath math="2" /> の除数 <InlineMath math="D" /> があり、逆も成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>次数 <InlineMath math="2" /> の関数 <InlineMath math="f" /> の極の除数を <InlineMath math="D = (f)_\infty" /> とすると <InlineMath math="\deg D = 2" /> で、<InlineMath math="1, f \in L(D)" /> より <InlineMath math="\ell(D) \ge 2" /> である。<InlineMath math="\ell(D) = 3" /> なら Corollary 9.2-1 より球面となり種数に反するので <InlineMath math="\ell(D) = 2" /> である。</p>
                        <p>逆に <InlineMath math="\ell(D) = 2" />、<InlineMath math="\deg D = 2" /> とする。<InlineMath math="D" /> に線形同値な有効除数に取り替えてよい。定数でない <InlineMath math="f \in L(D)" /> の極は <InlineMath math="D" /> 以下なので <InlineMath math="\deg f \le 2" /> である。<InlineMath math="\deg f = 1" /> なら球面となるので、<InlineMath math="\deg f = 2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p>種数 <InlineMath math="2" /> の面はすべて超楕円的である、すなわち次数 <InlineMath math="2" /> の有理型関数をもつことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\deg K = 2g - 2 = 2" />（Theorem 9.3-3）、<InlineMath math="\ell(K) = g = 2" />（Corollary 9.4-1）である。<InlineMath math="K" /> に線形同値な有効除数 <InlineMath math="E" />（正則形式の除数）をとると、<InlineMath math="\ell(E) = 2" /> なので定数でない <InlineMath math="f \in L(E)" /> がある。<InlineMath math="f" /> の極は <InlineMath math="E" /> 以下だから <InlineMath math="\deg f \le 2" /> である。次数 <InlineMath math="1" /> なら球面となって種数 <InlineMath math="2" /> に反する。よって <InlineMath math="\deg f = 2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p>種数 <InlineMath math="g \ge 1" /> の面では、すべての点 <InlineMath math="p" /> に対して正則1形式 <InlineMath math="\omega" /> で <InlineMath math="\omega(p) \ne 0" /> となるものがあることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>すべての正則形式が <InlineMath math="p" /> で <InlineMath math="0" /> になるとする。Proposition 9.3-1 より、これは <InlineMath math="L(K - p) = L(K)" />、すなわち <InlineMath math="\ell(K - p) = g" /> を意味する。<InlineMath math="D = p" /> にリーマン＝ロッホの定理を適用すると</p>
                        <BlockMath math="\ell(p) = \ell(K - p) + 1 + 1 - g = 2" />
                        <p>となる。このとき定数でない次数 <InlineMath math="1" /> の関数があり、<InlineMath math="X \cong \hat{\mathbb{C}}" /> となって <InlineMath math="g \ge 1" /> に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
