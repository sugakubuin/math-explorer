import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>逆写像定理を述べよ。また、<InlineMath math="\boldsymbol{f}(x, y) = (e^x\cos y,\ e^x\sin y)" /> はすべての点でヤコビ行列式が <InlineMath math="0" /> でないが、<InlineMath math="\mathbb{R}^2" /> 上で単射でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D \subset \mathbb{R}^n" /> を開集合、<InlineMath math="\boldsymbol{f}: D \to \mathbb{R}^n" /> を <InlineMath math="C^1" /> 級とし、点 <InlineMath math="\boldsymbol{a}" /> で <InlineMath math="\det J_{\boldsymbol{f}}(\boldsymbol{a}) \neq 0" /> とする。このとき <InlineMath math="\boldsymbol{a}" /> の開近傍 <InlineMath math="U" /> と <InlineMath math="\boldsymbol{f}(\boldsymbol{a})" /> の開近傍 <InlineMath math="V" /> があって、<InlineMath math="\boldsymbol{f}: U \to V" /> は全単射で、逆写像も <InlineMath math="C^1" /> 級である（Theorem 9.2-2）。</p>
                        <p className="mt-2"><InlineMath math="J_{\boldsymbol{f}} = \begin{pmatrix} e^x\cos y & -e^x\sin y \\ e^x\sin y & e^x\cos y \end{pmatrix}" /> の行列式は <InlineMath math="e^{2x} > 0" /> である。しかし <InlineMath math="\boldsymbol{f}(x, y + 2\pi) = \boldsymbol{f}(x, y)" /> なので単射でない。逆写像定理は局所的な主張であり、大域的な単射性は保証しない（§9.2 備考、Example 9.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>縮小写像の原理を述べよ。また、<InlineMath math="T(x) = \cos x" /> が区間 <InlineMath math="[0, 1]" /> 上の縮小写像であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X \subset \mathbb{R}^n" /> を空でない閉集合とし、<InlineMath math="T: X \to X" /> がある <InlineMath math="0 \leq k < 1" /> について <InlineMath math="\|T(\boldsymbol{x}) - T(\boldsymbol{y})\| \leq k\|\boldsymbol{x} - \boldsymbol{y}\|" /> をみたすとする。このとき <InlineMath math="T" /> はただ一つの不動点をもち、任意の初期値からの反復 <InlineMath math="\boldsymbol{x}_{n+1} = T(\boldsymbol{x}_n)" /> はそれに収束する（Theorem 9.2-1）。</p>
                        <p className="mt-2"><InlineMath math="0 \leq x \leq 1" /> では <InlineMath math="0 < \cos 1 \leq \cos x \leq 1" /> なので、<InlineMath math="T" /> は <InlineMath math="[0, 1]" /> をそれ自身に写す。平均値定理より <InlineMath math="|\cos x - \cos y| = |\sin c||x - y| \leq \sin 1 \cdot |x - y|" /> であり、<InlineMath math="k = \sin 1 < 1" /> である（Example 9.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>線形写像による体積の拡大率に関する補題を述べよ。また、<InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}" /> による単位正方形の像の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> と可測集合 <InlineMath math="E" /> について、<InlineMath math="\mathrm{vol}(A(E)) = |\det A|\,\mathrm{vol}(E)" /> である（Lemma 9.1-1）。</p>
                        <p className="mt-2"><InlineMath math="\det A = 6 - 1 = 5" /> なので、単位正方形の像（ベクトル <InlineMath math="(2, 1)" />、<InlineMath math="(1, 3)" /> が張る平行四辺形）の面積は <InlineMath math="5" /> である（Example 9.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="\boldsymbol{f}(x, y) = (x^2 - y^2,\ 2xy)" /> について、ヤコビ行列式が <InlineMath math="0" /> となる点を求めよ。また、点 <InlineMath math="(1, 1)" /> の近くの局所逆写像 <InlineMath math="\boldsymbol{g}" /> について、<InlineMath math="\boldsymbol{f}(1, 1) = (0, 2)" /> におけるヤコビ行列 <InlineMath math="J_{\boldsymbol{g}}(0, 2)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="J_{\boldsymbol{f}} = \begin{pmatrix} 2x & -2y \\ 2y & 2x \end{pmatrix}" /> で、<InlineMath math="\det J_{\boldsymbol{f}} = 4(x^2 + y^2)" /> なので、<InlineMath math="0" /> となるのは原点だけである。</p>
                        <p className="mt-2"><InlineMath math="(1, 1)" /> では <InlineMath math="\det J_{\boldsymbol{f}} = 8 \neq 0" /> なので、逆写像定理（Theorem 9.2-2）より局所逆写像 <InlineMath math="\boldsymbol{g}" /> がある。<InlineMath math="\boldsymbol{g} \circ \boldsymbol{f} = \mathrm{id}" /> に連鎖律（Proposition 5.2-1）を用いると <InlineMath math="J_{\boldsymbol{g}}(\boldsymbol{f}(1, 1)) = J_{\boldsymbol{f}}(1, 1)^{-1}" /> なので</p>
                        <BlockMath math="J_{\boldsymbol{g}}(0, 2) = \begin{pmatrix} 2 & -2 \\ 2 & 2 \end{pmatrix}^{-1} = \frac{1}{8}\begin{pmatrix} 2 & 2 \\ -2 & 2 \end{pmatrix} = \begin{pmatrix} 1/4 & 1/4 \\ -1/4 & 1/4 \end{pmatrix}" />
                        <p className="mt-2">である。なお <InlineMath math="\boldsymbol{f}(-x, -y) = \boldsymbol{f}(x, y)" /> なので、<InlineMath math="\boldsymbol{f}" /> は大域的には単射でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p><InlineMath math="T(x) = \frac{1}{2}\left(x + \frac{2}{x}\right)" /> について、次の問いに答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="T" /> が区間 <InlineMath math="[1, 2]" /> 上の縮小写像であることを示せ。</p>
                    <p className="mt-2">(2) <InlineMath math="x_0 = 1" /> から反復 <InlineMath math="x_{n+1} = T(x_n)" /> を 2 回行い、不動点を答えよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="T'(x) = \frac{1}{2} - \frac{1}{x^2}" /> は <InlineMath math="[1, 2]" /> で <InlineMath math="-\frac{1}{2} \leq T'(x) \leq \frac{1}{4}" /> なので、<InlineMath math="|T'(x)| \leq \frac{1}{2}" /> である。平均値定理より <InlineMath math="|T(x) - T(y)| \leq \frac{1}{2}|x - y|" /> である。また、相加・相乗平均より <InlineMath math="T(x) \geq \sqrt{2} > 1" />、端点で <InlineMath math="T(1) = T(2) = \frac{3}{2}" /> で <InlineMath math="T" /> は <InlineMath math="[1, \sqrt{2}]" /> で減少、<InlineMath math="[\sqrt{2}, 2]" /> で増加するので、<InlineMath math="T(x) \leq \frac{3}{2}" /> である。よって <InlineMath math="T" /> は <InlineMath math="[1, 2]" /> を自身に写し、<InlineMath math="k = \frac{1}{2}" /> の縮小写像である（Theorem 9.2-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="x_1 = T(1) = \frac{3}{2}" />、<InlineMath math="x_2 = \frac{1}{2}\left(\frac{3}{2} + \frac{4}{3}\right) = \frac{17}{12} \approx 1.4167" /> である。不動点は <InlineMath math="x = \frac{1}{2}\left(x + \frac{2}{x}\right)" />、すなわち <InlineMath math="x^2 = 2" /> の解で、<InlineMath math="\sqrt{2} \approx 1.4142" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p>変数変換 <InlineMath math="x = u(1 - v)" />、<InlineMath math="y = uv" /> のヤコビ行列式を求めよ。また、この変換が <InlineMath math="u > 0" />、<InlineMath math="0 < v < 1" /> の領域で単射であることを、逆変換を求めて確かめよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="\det\frac{\partial(x, y)}{\partial(u, v)} = \det\begin{pmatrix} 1 - v & -u \\ v & u \end{pmatrix} = u(1 - v) + uv = u" />
                        <p className="mt-2">である。<InlineMath math="u > 0" /> では <InlineMath math="0" /> にならず、面積要素は <InlineMath math="dx\,dy = u\,du\,dv" /> に変わる（Proposition 9.4-1）。</p>
                        <p className="mt-2"><InlineMath math="x + y = u" />、<InlineMath math="\frac{y}{x + y} = v" /> なので、逆変換は <InlineMath math="u = x + y" />、<InlineMath math="v = \frac{y}{x + y}" /> である。<InlineMath math="u > 0" />、<InlineMath math="0 < v < 1" /> は <InlineMath math="x > 0" />、<InlineMath math="y > 0" /> に対応し、各点 <InlineMath math="(x, y)" /> に <InlineMath math="(u, v)" /> がただ一つ対応するので単射である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p><InlineMath math="f(x) = x + x^3" /> は <InlineMath math="\mathbb{R}" /> 上で逆関数 <InlineMath math="g" /> をもつことを示し、<InlineMath math="g'(2)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f'(x) = 1 + 3x^2 > 0" /> なので <InlineMath math="f" /> は狭義単調増加であり、<InlineMath math="x \to \pm\infty" /> で <InlineMath math="f(x) \to \pm\infty" /> なので、中間値の定理より全射である。よって逆関数 <InlineMath math="g" /> をもつ。</p>
                        <p className="mt-2"><InlineMath math="f(1) = 2" /> であり、<InlineMath math="f'(1) = 4 \neq 0" /> なので、逆写像定理（Theorem 9.2-2 の 1 変数の場合、Example 9.3-1）より</p>
                        <BlockMath math="g'(2) = \frac{1}{f'(1)} = \frac{1}{4}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p>縮小写像の原理（Theorem 9.2-1）の仮定のもとで、次を示せ。</p>
                    <p className="mt-2">(1) 不動点は高々 1 個である。</p>
                    <p className="mt-2">(2) <InlineMath math="\boldsymbol{p}" /> を不動点とすると、反復 <InlineMath math="\boldsymbol{x}_{n+1} = T(\boldsymbol{x}_n)" /> について <InlineMath math="\|\boldsymbol{x}_n - \boldsymbol{p}\| \leq k^n\|\boldsymbol{x}_0 - \boldsymbol{p}\|" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\boldsymbol{p}" />、<InlineMath math="\boldsymbol{q}" /> を不動点とすると</p>
                        <BlockMath math="\|\boldsymbol{p} - \boldsymbol{q}\| = \|T(\boldsymbol{p}) - T(\boldsymbol{q})\| \leq k\|\boldsymbol{p} - \boldsymbol{q}\|" />
                        <p className="mt-2">である。<InlineMath math="(1 - k)\|\boldsymbol{p} - \boldsymbol{q}\| \leq 0" /> と <InlineMath math="1 - k > 0" /> より <InlineMath math="\|\boldsymbol{p} - \boldsymbol{q}\| = 0" />、すなわち <InlineMath math="\boldsymbol{p} = \boldsymbol{q}" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 0" /> では等号で成り立つ。<InlineMath math="n" /> で成り立つとすると、<InlineMath math="T(\boldsymbol{p}) = \boldsymbol{p}" /> より</p>
                        <BlockMath math="\begin{aligned} \|\boldsymbol{x}_{n+1} - \boldsymbol{p}\| &= \|T(\boldsymbol{x}_n) - T(\boldsymbol{p})\| \\ &\leq k\|\boldsymbol{x}_n - \boldsymbol{p}\| \leq k^{n+1}\|\boldsymbol{x}_0 - \boldsymbol{p}\| \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="0 \leq k < 1" /> より右辺は <InlineMath math="0" /> に収束するので、反復は <InlineMath math="\boldsymbol{p}" /> に収束する（§9.2 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p>極座標の写像 <InlineMath math="\boldsymbol{f}(r, \theta) = (r\cos\theta,\ r\sin\theta)" /> について、次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="r > 0" /> のすべての点で、<InlineMath math="\boldsymbol{f}" /> は局所的に逆写像をもつ。</p>
                    <p className="mt-2">(2) <InlineMath math="\boldsymbol{f}" /> は <InlineMath math="(0, \infty) \times \mathbb{R}" /> 上で単射でないが、<InlineMath math="(0, \infty) \times (-\pi, \pi)" /> 上では単射である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\det J_{\boldsymbol{f}} = r" />（Example 9.4-3）なので、<InlineMath math="r > 0" /> では <InlineMath math="0" /> でない。逆写像定理（Theorem 9.2-2）より、各点の近くで <InlineMath math="C^1" /> 級の逆写像をもつ。</p>
                        <p className="mt-4">(2) <InlineMath math="\boldsymbol{f}(r, \theta + 2\pi) = \boldsymbol{f}(r, \theta)" /> なので、<InlineMath math="(0, \infty) \times \mathbb{R}" /> 上では単射でない。</p>
                        <p className="mt-2"><InlineMath math="(0, \infty) \times (-\pi, \pi)" /> 上で <InlineMath math="\boldsymbol{f}(r_1, \theta_1) = \boldsymbol{f}(r_2, \theta_2)" /> とする。両辺のノルムをとると <InlineMath math="r_1 = r_2" /> である。すると <InlineMath math="\cos\theta_1 = \cos\theta_2" />、<InlineMath math="\sin\theta_1 = \sin\theta_2" /> なので、<InlineMath math="\theta_1 - \theta_2" /> は <InlineMath math="2\pi" /> の整数倍である。<InlineMath math="|\theta_1 - \theta_2| < 2\pi" /> なので <InlineMath math="\theta_1 = \theta_2" /> である。よって単射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p><InlineMath math="\mathbb{R}^2" /> のベクトル <InlineMath math="\boldsymbol{u} = (a, c)" />、<InlineMath math="\boldsymbol{v} = (b, d)" /> が張る平行四辺形の面積が <InlineMath math="|ad - bc|" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{u}" /> と <InlineMath math="\boldsymbol{v}" /> のなす角を <InlineMath math="\theta" /> とすると、面積 <InlineMath math="S" /> は底辺 <InlineMath math="\|\boldsymbol{u}\|" /> と高さ <InlineMath math="\|\boldsymbol{v}\||\sin\theta|" /> の積である。<InlineMath math="\cos\theta = \frac{\boldsymbol{u} \cdot \boldsymbol{v}}{\|\boldsymbol{u}\|\|\boldsymbol{v}\|}" /> より</p>
                        <BlockMath math="S^2 =\|\boldsymbol{u}\|^2\|\boldsymbol{v}\|^2(1 - \cos^2\theta) = \|\boldsymbol{u}\|^2\|\boldsymbol{v}\|^2 - (\boldsymbol{u} \cdot \boldsymbol{v})^2" />
                        <p className="mt-2">である。成分で計算すると</p>
                        <BlockMath math="\begin{aligned} &(a^2 + c^2)(b^2 + d^2) - (ab + cd)^2 \\ &\quad = a^2d^2 + b^2c^2 - 2abcd \\ &\quad = (ad - bc)^2 \end{aligned}" />
                        <p className="mt-2">である。面積は <InlineMath math="0" /> 以上なので <InlineMath math="|ad - bc|" /> に等しい。これは Lemma 9.1-1 の 2 次元・単位正方形の場合である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
