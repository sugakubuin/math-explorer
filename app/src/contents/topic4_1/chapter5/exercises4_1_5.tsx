import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>弱収束と弱*収束の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> の点列は、すべての <InlineMath math="f \in X^*" /> で <InlineMath math="f(x_n) \to f(x)" /> のとき <InlineMath math="x" /> に弱収束する（Definition 5.3-1）。<InlineMath math="X^*" /> の点列は、すべての <InlineMath math="x \in X" /> で <InlineMath math="f_n(x) \to f(x)" /> のとき <InlineMath math="f" /> に弱*収束する（Definition 5.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>反射的空間の定義を述べ、反射的でないバナッハ空間の例を挙げよ。</p>
                    <ExerciseSolution>
                        <p>標準埋め込み <InlineMath math="J : X \to X^{\ast\ast}" /> が全射である空間である（Definition 5.4-2）。<InlineMath math="c_0" /> は第2双対が <InlineMath math="\ell^\infty" /> なので反射的でない（Example 5.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>凸集合の端点の定義を述べ、<InlineMath math="\mathbb{R}^2" /> の三角形（内部を含む）の端点を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K" /> の相異なる2点の内分点として表せない点である（Definition 5.6-1）。三角形の端点は3つの頂点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\ell^2" /> 上の汎関数 <InlineMath math="\displaystyle f(x) = \sum_{n} x_n / 2^n" /> のノルムを求め、ノルムを達成する単位ベクトルを与えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a_n = 2^{-n}" /> に対応するので、Theorem 5.2-1 より <InlineMath math="\|f\| = \|a\|_2" /> である。<InlineMath math="\displaystyle \sum 4^{-n} = 1/3" /> なので <InlineMath math="\|f\| = 1/\sqrt{3}" /> である。<InlineMath math="x = a/\|a\|_2" />、すなわち <InlineMath math="x_n = \sqrt{3}\,2^{-n}" /> で <InlineMath math="f(x) = 1/\sqrt{3}" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="L^2(0,1)" /> で <InlineMath math="f_n = \sqrt{n}\,1_{(0,1/n)}" /> は <InlineMath math="0" /> に弱収束するが、強収束しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|f_n\|_2 = 1" /> なので有界で、<InlineMath math="0" /> には強収束しない。有界関数 <InlineMath math="g" /> に対して</p>
                        <BlockMath math="\Bigl|\int_0^1 f_n g\Bigr| \le \sqrt{n}\cdot\frac{\|g\|_\infty}{n} \to 0" />
                        <p>である。有界関数全体は <InlineMath math="L^2" /> で稠密なので、Proposition 5.3-1 より <InlineMath math="f_n \rightharpoonup 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="\ell^2" /> の左シフト <InlineMath math="S_l" /> について、双対作用素を求め、<InlineMath math="\mathrm{Ran}\,S_l" /> の閉包を <InlineMath math="\mathrm{Ker}\,S_l^*" /> を使って確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle f_a(S_l x) = \sum_n a_n x_{n+1}" /> なので <InlineMath math="S_l^* a = (0, a_1, a_2, \ldots)" />（右シフト）である。右シフトは単射なので <InlineMath math="\mathrm{Ker}\,S_l^* = \{0\}" />、したがって <InlineMath math="\overline{\mathrm{Ran}\,S_l} = \ell^2" /> である（Proposition 5.5-1）。実際 <InlineMath math="S_l" /> は全射である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>実の <InlineMath math="\ell^\infty" /> の閉単位球の端点は、すべての <InlineMath math="n" /> で <InlineMath math="|x_n| = 1" /> となる数列全体であることを示せ。</p>
                    <ExerciseSolution>
                        <p>ある <InlineMath math="N" /> で <InlineMath math="|x_N| < 1" /> なら、<InlineMath math="\delta = 1 - |x_N|" /> として <InlineMath math="x \pm \delta e_N" /> は単位球に属し、<InlineMath math="x" /> はその中点なので端点でない。逆にすべて <InlineMath math="|x_n| = 1" /> とし、<InlineMath math="x = (1-t)y + tz" />（<InlineMath math="0<t<1" />、<InlineMath math="y, z" /> は単位球の元）とする。各成分で <InlineMath math="x_n = \pm 1" /> は <InlineMath math="[-1,1]" /> の端点なので <InlineMath math="y_n = z_n = x_n" /> となる。よって端点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>反射的バナッハ空間 <InlineMath math="X" /> では、任意の <InlineMath math="f \in X^*" /> がそのノルムを達成する、すなわち <InlineMath math="\|x\| \le 1" />、<InlineMath math="f(x) = \|f\|" /> となる <InlineMath math="x" /> が存在することを示せ。また、<InlineMath math="c_0" /> ではこれが成り立たない <InlineMath math="f" /> があることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|x_n\| \le 1" />、<InlineMath math="|f(x_n)| \to \|f\|" /> となる列をとり、絶対値 <InlineMath math="1" /> の数を掛けて <InlineMath math="f(x_n) \ge 0" /> とする。Theorem 5.4-4 より部分列が <InlineMath math="x" /> に弱収束し、<InlineMath math="\displaystyle f(x) = \lim f(x_{n_k}) = \|f\|" /> となる。Theorem 5.3-1 (3) より <InlineMath math="\|x\| \le 1" /> である。</p>
                        <p><InlineMath math="c_0" /> では <InlineMath math="\displaystyle f(x) = \sum 2^{-n}x_n" /> をとる。<InlineMath math="\displaystyle \|f\| = \sum 2^{-n} = 1" /> である。<InlineMath math="x \in c_0" />、<InlineMath math="\|x\|_\infty \le 1" /> ならば、<InlineMath math="x_n \to 0" /> より <InlineMath math="|x_N| < 1" /> となる <InlineMath math="N" /> があるので、<InlineMath math="|f(x)| < 1" /> となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="X, Y" /> をバナッハ空間、<InlineMath math="T : X \to Y" /> を線形作用素とする。すべての <InlineMath math="g \in Y^*" /> で <InlineMath math="g \circ T \in X^*" /> ならば、<InlineMath math="T" /> は有界であることを示せ。</p>
                    <ExerciseSolution>
                        <p>閉グラフ定理（Theorem 4.5-2）を使う。<InlineMath math="x_n \to x" />、<InlineMath math="Tx_n \to y" /> とする。<InlineMath math="g \in Y^*" /> に対し、<InlineMath math="g(Tx_n) \to g(y)" /> である。一方 <InlineMath math="g \circ T" /> は連続なので <InlineMath math="g(Tx_n) \to g(Tx)" /> である。よってすべての <InlineMath math="g" /> で <InlineMath math="g(y) = g(Tx)" /> となり、Corollary 4.2-1 (3) より <InlineMath math="y = Tx" /> である。グラフが閉なので <InlineMath math="T" /> は有界である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="X" /> が可分なノルム空間ならば、<InlineMath math="B_{X^*}" /> の弱*位相は距離付け可能であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{x_j\}" /> を <InlineMath math="X" /> の閉単位球の稠密な点列とし、</p>
                        <BlockMath math="d(f,g) = \sum_{j=1}^\infty 2^{-j} |f(x_j) - g(x_j)|" />
                        <p>と定める。<InlineMath math="d(f,g) = 0" /> なら稠密性と連続性から <InlineMath math="f = g" /> なので距離である。恒等写像を <InlineMath math="(B_{X^*}, \text{弱*}) \to (B_{X^*}, d)" /> とみる。級数は一様収束し、各項は弱*連続なので、<InlineMath math="d(\cdot, g)" /> は弱*連続である。よって恒等写像は連続である。左側はコンパクト（Theorem 5.4-1）、右側はハウスドルフなので、連続な全単射は同相である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
