import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>ヘッセ行列の定義を述べよ。また、<InlineMath math="C^2" /> 級関数のヘッセ行列が対称であることの根拠を述べ、<InlineMath math="f(x, y) = x^3 + xy^2 - 2y" /> のヘッセ行列を求めよ。</p>
                    <ExerciseSolution>
                        <p>2 階偏導関数 <InlineMath math="f_{x_ix_j}" /> を <InlineMath math="(i, j)" /> 成分とする行列をヘッセ行列という（Definition 6.1-1）。<InlineMath math="C^2" /> 級ならシュワルツの定理（Theorem 5.3-1）より <InlineMath math="f_{x_ix_j} = f_{x_jx_i}" /> なので、ヘッセ行列は対称である（Proposition 6.1-1）。</p>
                        <p className="mt-2"><InlineMath math="f_x = 3x^2 + y^2" />、<InlineMath math="f_y = 2xy - 2" /> なので</p>
                        <BlockMath math="H = \begin{pmatrix} 6x & 2y \\ 2y & 2x \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>ヘッセ行列による極値判定の定理を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> を <InlineMath math="C^2" /> 級、<InlineMath math="\boldsymbol{a}" /> を臨界点（<InlineMath math="\nabla f(\boldsymbol{a}) = \boldsymbol{0}" />）、<InlineMath math="H" /> を <InlineMath math="\boldsymbol{a}" /> でのヘッセ行列とする（Theorem 6.2-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="H" /> が正定値なら、<InlineMath math="f" /> は <InlineMath math="\boldsymbol{a}" /> で極小値をとる。</p>
                        <p className="mt-4">(2) <InlineMath math="H" /> が負定値なら、<InlineMath math="f" /> は <InlineMath math="\boldsymbol{a}" /> で極大値をとる。</p>
                        <p className="mt-4">(3) <InlineMath math="H" /> が不定値なら、<InlineMath math="\boldsymbol{a}" /> は鞍点であり極値をとらない。</p>
                        <p className="mt-2"><InlineMath math="H" /> が半正定値や半負定値で正則でない場合は、この定理では判定できない（Example 6.2-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>2 変数関数の極値判定法（行列式と対角成分による判定）を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> を <InlineMath math="C^2" /> 級、<InlineMath math="(a, b)" /> を臨界点とし、<InlineMath math="D = f_{xx}f_{yy} - f_{xy}^2" /> を <InlineMath math="(a, b)" /> で計算する（Corollary 6.3-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="D > 0" /> かつ <InlineMath math="f_{xx} > 0" /> なら極小である。</p>
                        <p className="mt-4">(2) <InlineMath math="D > 0" /> かつ <InlineMath math="f_{xx} < 0" /> なら極大である。</p>
                        <p className="mt-4">(3) <InlineMath math="D < 0" /> なら鞍点である。</p>
                        <p className="mt-4">(4) <InlineMath math="D = 0" /> なら判定できない。</p>
                        <p className="mt-2"><InlineMath math="D" /> はヘッセ行列の行列式であり、2 つの固有値の積である。<InlineMath math="D > 0" /> なら固有値は同符号、<InlineMath math="D < 0" /> なら異符号である（§6.3 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="f(x, y) = x^3 - 3x + y^2" /> の臨界点をすべて求め、それぞれ極大、極小、鞍点のどれかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_x = 3x^2 - 3 = 0" />、<InlineMath math="f_y = 2y = 0" /> より、臨界点は <InlineMath math="(1, 0)" /> と <InlineMath math="(-1, 0)" /> である（Definition 6.2-1）。<InlineMath math="f_{xx} = 6x" />、<InlineMath math="f_{yy} = 2" />、<InlineMath math="f_{xy} = 0" /> なので <InlineMath math="D = 12x" /> である。</p>
                        <p className="mt-4">(1) <InlineMath math="(1, 0)" /> では <InlineMath math="D = 12 > 0" />、<InlineMath math="f_{xx} = 6 > 0" /> なので極小で、極小値は <InlineMath math="f(1, 0) = -2" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="(-1, 0)" /> では <InlineMath math="D = -12 < 0" /> なので鞍点である（Corollary 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="f(x, y, z) = x^2 + 2y^2 + 3z^2 + 2xy + 2yz" /> は原点で極小値をとることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\nabla f = (2x + 2y,\ 4y + 2x + 2z,\ 6z + 2y)" /> なので、原点は臨界点である。ヘッセ行列は</p>
                        <BlockMath math="H = \begin{pmatrix} 2 & 2 & 0 \\ 2 & 4 & 2 \\ 0 & 2 & 6 \end{pmatrix}" />
                        <p className="mt-2">であり、首座小行列式は <InlineMath math="D_1 = 2" />、<InlineMath math="D_2 = 8 - 4 = 4" />、<InlineMath math="D_3 = 2(24 - 4) - 2(12 - 0) = 16" /> である。すべて正なので <InlineMath math="H" /> は正定値であり（Proposition 6.4-1）、Theorem 6.2-1 より原点で極小値 <InlineMath math="0" /> をとる（Example 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="f(x, y) = e^x\cos y" /> の原点のまわりの 2 次近似式を求めよ。</p>
                    <ExerciseSolution>
                        <p>原点で <InlineMath math="f = 1" />、<InlineMath math="f_x = e^x\cos y = 1" />、<InlineMath math="f_y = -e^x\sin y = 0" />、<InlineMath math="f_{xx} = 1" />、<InlineMath math="f_{xy} = -e^x\sin y = 0" />、<InlineMath math="f_{yy} = -e^x\cos y = -1" /> である。Theorem 6.1-1 より</p>
                        <BlockMath math="f(x, y) \approx 1 + x + \frac{1}{2}(x^2 - y^2)" />
                        <p className="mt-2">である（Example 6.1-3、§6.1 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="f(x, y) = x^2 + y^2 - 2x" /> の、閉領域 <InlineMath math="D = \{(x, y) \mid x^2 + y^2 \leq 4\}" /> 上での最大値と最小値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> は有界閉集合で <InlineMath math="f" /> は連続なので、最大値と最小値が存在する。候補は内部の臨界点と境界上の点である（§6.4 備考、Example 6.4-4）。</p>
                        <p className="mt-2">内部：<InlineMath math="f_x = 2x - 2 = 0" />、<InlineMath math="f_y = 2y = 0" /> より臨界点は <InlineMath math="(1, 0)" /> で、<InlineMath math="f(1, 0) = -1" /> である。</p>
                        <p className="mt-2">境界：<InlineMath math="x^2 + y^2 = 4" /> 上では <InlineMath math="f = 4 - 2x" />（<InlineMath math="-2 \leq x \leq 2" />）であり、最大は <InlineMath math="x = -2" /> で <InlineMath math="8" />、最小は <InlineMath math="x = 2" /> で <InlineMath math="0" /> である。</p>
                        <p className="mt-2">候補の値を比べて、最大値は <InlineMath math="8" />（点 <InlineMath math="(-2, 0)" />）、最小値は <InlineMath math="-1" />（点 <InlineMath math="(1, 0)" />）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="f(x, y) = x^4 + y^4" /> と <InlineMath math="g(x, y) = x^4 - y^4" /> について、原点はどちらも臨界点でヘッセ行列が零行列であることを確かめよ。さらに、<InlineMath math="f" /> は原点で極小値をとり、<InlineMath math="g" /> は原点で極値をとらないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_x = 4x^3" />、<InlineMath math="f_y = 4y^3" />、2 階偏導関数は <InlineMath math="12x^2" />、<InlineMath math="0" />、<InlineMath math="12y^2" /> なので、原点で <InlineMath math="\nabla f = \boldsymbol{0}" />、<InlineMath math="H = O" /> である。<InlineMath math="g" /> も同様である。<InlineMath math="D = 0" /> なので、Corollary 6.3-1 では判定できない。</p>
                        <p className="mt-2"><InlineMath math="f" />：<InlineMath math="(x, y) \neq (0, 0)" /> ならば <InlineMath math="f(x, y) > 0 = f(0, 0)" /> なので、原点で極小値（実は最小値）<InlineMath math="0" /> をとる。</p>
                        <p className="mt-2"><InlineMath math="g" />：<InlineMath math="x" /> 軸上では <InlineMath math="g(x, 0) = x^4 > 0" />、<InlineMath math="y" /> 軸上では <InlineMath math="g(0, y) = -y^4 < 0" />（<InlineMath math="x, y \neq 0" />）である。原点のどんな近くにも <InlineMath math="g > 0" /> の点と <InlineMath math="g < 0" /> の点があるので、極値をとらない（Definition 6.2-1、Example 6.3-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="f(x, y) = (x^2 + y^2)e^{-(x^2 + y^2)}" /> の <InlineMath math="\mathbb{R}^2" /> 上での最大値は <InlineMath math="\frac{1}{e}" /> で、それをとる点はちょうど単位円 <InlineMath math="x^2 + y^2 = 1" /> 上の点であることを示せ。また、最小値は <InlineMath math="0" /> で、原点でのみとることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s = x^2 + y^2 \geq 0" /> とおくと <InlineMath math="f = h(s)" />、<InlineMath math="h(s) = se^{-s}" /> である。<InlineMath math="h'(s) = (1 - s)e^{-s}" /> なので、Corollary 2.2-1 より <InlineMath math="h" /> は <InlineMath math="[0, 1]" /> で狭義単調増加、<InlineMath math="[1, \infty)" /> で狭義単調減少である。</p>
                        <p className="mt-2">よって <InlineMath math="h" /> は <InlineMath math="s = 1" /> でのみ最大値 <InlineMath math="h(1) = \frac{1}{e}" /> をとり、<InlineMath math="f" /> の最大値は <InlineMath math="\frac{1}{e}" /> で、それをとるのは <InlineMath math="x^2 + y^2 = 1" /> の点に限る。また <InlineMath math="h(s) \geq 0" /> で、<InlineMath math="h(s) = 0" /> は <InlineMath math="s = 0" /> のときに限るので、最小値は <InlineMath math="0" /> で原点でのみとる。</p>
                        <p className="mt-2">単位円上の各点は臨界点であるが、そこでのヘッセ行列は正則でない（円に沿う方向では <InlineMath math="f" /> が一定）。このように、最大値をとる点でもヘッセ行列が負定値になるとは限らない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}^2" /> 上の <InlineMath math="C^2" /> 級関数とし、すべての点でヘッセ行列が正定値であるとする。このとき <InlineMath math="f" /> の臨界点は高々 1 個であることを示せ。</p>
                    <ExerciseSolution>
                        <p>異なる 2 つの臨界点 <InlineMath math="\boldsymbol{a}" />、<InlineMath math="\boldsymbol{b}" /> があると仮定し、<InlineMath math="\boldsymbol{h} = \boldsymbol{b} - \boldsymbol{a} \neq \boldsymbol{0}" /> とおく。</p>
                        <BlockMath math="\begin{aligned} \varphi(t) &= \nabla f(\boldsymbol{a} + t\boldsymbol{h}) \cdot \boldsymbol{h} \\ &= f_x(\boldsymbol{a} + t\boldsymbol{h})h_1 + f_y(\boldsymbol{a} + t\boldsymbol{h})h_2 \end{aligned}" />
                        <p className="mt-2">とすると、<InlineMath math="\varphi(0) = \varphi(1) = 0" /> である。<InlineMath math="f_x" />、<InlineMath math="f_y" /> は <InlineMath math="C^1" /> 級なので、連鎖律（Theorem 5.1-1）より</p>
                        <BlockMath math="\varphi'(t) = \boldsymbol{h}^TH(\boldsymbol{a} + t\boldsymbol{h})\boldsymbol{h}" />
                        <p className="mt-2">である。ヘッセ行列は正定値なので <InlineMath math="\varphi'(t) > 0" /> であり、<InlineMath math="\varphi" /> は狭義単調増加である（Corollary 2.2-1）。これは <InlineMath math="\varphi(0) = \varphi(1)" /> に矛盾する。よって臨界点は高々 1 個である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
