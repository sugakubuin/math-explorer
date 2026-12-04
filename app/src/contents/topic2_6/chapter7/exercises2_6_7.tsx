import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_6_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>自律系の平衡点の定義を述べよ。また、自律系 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = y_1 - y_1^3" /> の平衡点をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{f}(\boldsymbol{y}^*) = \boldsymbol{0}" /> をみたす点 <InlineMath math="\boldsymbol{y}^*" /> を、自律系 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(\boldsymbol{y})" /> の平衡点という（Definition 7.1-3）。</p>
                        <p className="mt-2">平衡点は <InlineMath math="y_2 = 0" /> かつ <InlineMath math="y_1 - y_1^3 = y_1(1 - y_1)(1 + y_1) = 0" /> をみたす点なので</p>
                        <BlockMath math="(0, 0), \quad (1, 0), \quad (-1, 0)" />
                        <p className="mt-2">の三つである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>平衡点が安定であること、漸近安定であることの定義を述べよ。また、<InlineMath math="y' = -y^3" /> の平衡点 <InlineMath math="0" /> は漸近安定であることを、解を具体的に求めて示せ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="\varepsilon > 0" /> に対しある <InlineMath math="\delta > 0" /> が存在して、<InlineMath math="|\boldsymbol{y}_0 - \boldsymbol{y}^*| < \delta" /> ならば解 <InlineMath math="\boldsymbol{\phi}(t; \boldsymbol{y}_0)" /> がすべての <InlineMath math="t \geq 0" /> で定義され <InlineMath math="|\boldsymbol{\phi}(t; \boldsymbol{y}_0) - \boldsymbol{y}^*| < \varepsilon" /> をみたすとき、<InlineMath math="\boldsymbol{y}^*" /> は安定であるという。安定であり、さらにある <InlineMath math="\delta_0 > 0" /> について、<InlineMath math="|\boldsymbol{y}_0 - \boldsymbol{y}^*| < \delta_0" /> なら <InlineMath math="\boldsymbol{\phi}(t; \boldsymbol{y}_0) \to \boldsymbol{y}^*" />（<InlineMath math="t \to \infty" />）となるとき、漸近安定であるという（Definition 7.1-4）。</p>
                        <p className="mt-2"><InlineMath math="y_0 = 0" /> の解は <InlineMath math="0" /> である。<InlineMath math="y_0 \neq 0" /> のとき、変数分離により</p>
                        <BlockMath math="\phi(t) = \frac{y_0}{\sqrt{1 + 2y_0^2t}} \quad (t \geq 0)" />
                        <p className="mt-2">を得る。実際 <InlineMath math="\phi' = -y_0^3(1 + 2y_0^2t)^{-3/2} = -\phi^3" />、<InlineMath math="\phi(0) = y_0" /> である。<InlineMath math="t \geq 0" /> で <InlineMath math="|\phi(t)| \leq |y_0|" /> なので、<InlineMath math="\delta = \varepsilon" /> とすれば安定性の条件をみたす。さらに <InlineMath math="\phi(t) \to 0" /> なので漸近安定である。なお、<InlineMath math="f'(0) = 0" /> なので線形化では判定できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>次の行列 <InlineMath math="A" /> について、線形系 <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の原点の型（結節点、鞍点、渦状点、中心）を判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}" /></p>
                    <p className="mt-2">(2) <InlineMath math="A = \begin{pmatrix} -2 & 1 \\ -1 & -2 \end{pmatrix}" /></p>
                    <p className="mt-2">(3) <InlineMath math="A = \begin{pmatrix} 0 & 1 \\ -4 & 0 \end{pmatrix}" /></p>
                    <ExerciseSolution>
                        <p>固有多項式 <InlineMath math="\lambda^2 - (\operatorname{tr}A)\lambda + \det A" /> の根で判定する（Definition 7.2-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="\lambda^2 - 3\lambda - 4 = (\lambda - 4)(\lambda + 1)" /> であり、固有値 <InlineMath math="4" />、<InlineMath math="-1" /> は異符号の実数なので鞍点である。</p>
                        <p className="mt-4">(2) <InlineMath math="\lambda^2 + 4\lambda + 5 = 0" /> より <InlineMath math="\lambda = -2 \pm i" /> であり、実部が負なので安定渦状点である。</p>
                        <p className="mt-4">(3) <InlineMath math="\lambda^2 + 4 = 0" /> より <InlineMath math="\lambda = \pm 2i" /> であり、中心である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="a" /> を実数の定数とし、<InlineMath math="y'' + ay' + 2y = 0" /> を <InlineMath math="y_1 = y" />、<InlineMath math="y_2 = y'" /> として線形系に書き換える。原点が漸近安定であるための <InlineMath math="a" /> の条件を求め、<InlineMath math="a = 0" /> および <InlineMath math="a < 0" /> のときの原点の安定性を判定せよ。</p>
                    <ExerciseSolution>
                        <p>係数行列は <InlineMath math="A = \begin{pmatrix} 0 & 1 \\ -2 & -a \end{pmatrix}" /> であり、<InlineMath math="\operatorname{tr}A = -a" />、<InlineMath math="\det A = 2 > 0" /> である。Corollary 7.2-1 より、原点が漸近安定であるための必要十分条件は <InlineMath math="-a < 0" />、すなわち <InlineMath math="a > 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="a = 0" /> のとき、固有値は <InlineMath math="\pm i\sqrt{2}" /> なので、Theorem 7.2-1 (3) より安定だが漸近安定でない。</p>
                        <p className="mt-2"><InlineMath math="a < 0" /> のとき、固有値の和は <InlineMath math="-a > 0" />、積は <InlineMath math="2 > 0" /> である。実数なら両方正であり、複素共役 <InlineMath math="\alpha \pm i\beta" /> なら <InlineMath math="2\alpha = -a > 0" /> である。いずれの場合も実部が正の固有値があるので、Theorem 7.2-1 (2) より不安定である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>競争系</p>
                    <BlockMath math="\begin{aligned} y_1' &= y_1(3 - y_1 - 2y_2), \\ y_2' &= y_2(2 - y_1 - y_2) \end{aligned}" />
                    <p className="mt-2">の平衡点をすべて求め、各平衡点のヤコビ行列を計算せよ。また、線形化安定性定理によって漸近安定であると判定できる平衡点を答えよ。</p>
                    <ExerciseSolution>
                        <p>平衡点は、<InlineMath math="y_1 = 0" /> または <InlineMath math="3 - y_1 - 2y_2 = 0" />、かつ <InlineMath math="y_2 = 0" /> または <InlineMath math="2 - y_1 - y_2 = 0" /> をみたす点である。組合せを調べて <InlineMath math="(0, 0)" />、<InlineMath math="(0, 2)" />、<InlineMath math="(3, 0)" />、<InlineMath math="(1, 1)" /> を得る。ヤコビ行列は</p>
                        <BlockMath math="D\boldsymbol{f} = \begin{pmatrix} 3 - 2y_1 - 2y_2 & -2y_1 \\ -y_2 & 2 - y_1 - 2y_2 \end{pmatrix}" />
                        <p className="mt-2">である（Definition 7.2-2）。</p>
                        <p className="mt-2"><InlineMath math="(0, 0)" /> では <InlineMath math="\begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix}" /> で、固有値は <InlineMath math="3, 2" /> である。</p>
                        <p className="mt-2"><InlineMath math="(3, 0)" /> では <InlineMath math="\begin{pmatrix} -3 & -6 \\ 0 & -1 \end{pmatrix}" /> で、固有値は <InlineMath math="-3, -1" /> である。</p>
                        <p className="mt-2"><InlineMath math="(0, 2)" /> では <InlineMath math="\begin{pmatrix} -1 & 0 \\ -2 & -2 \end{pmatrix}" /> で、固有値は <InlineMath math="-1, -2" /> である。</p>
                        <p className="mt-2"><InlineMath math="(1, 1)" /> では <InlineMath math="\begin{pmatrix} -1 & -2 \\ -1 & -1 \end{pmatrix}" /> で、<InlineMath math="\det = 1 - 2 = -1 < 0" /> より固有値は異符号の実数である。</p>
                        <p className="mt-2">固有値の実部がすべて負なのは <InlineMath math="(3, 0)" /> と <InlineMath math="(0, 2)" /> であり、Theorem 7.2-2 よりこの二つは漸近安定である。<InlineMath math="(0, 0)" /> と <InlineMath math="(1, 1)" /> には正の固有値があり、Theorem 7.2-2 からは漸近安定と結論できない（§7.2 備考で述べたように、実際には不安定である）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>自律系 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -y_1 - y_2^3" /> について、<InlineMath math="V = y_1^2 + y_2^2" /> の軌道微分を計算し、原点が安定であることを示せ。また、線形化では原点の安定性が判定できないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>Definition 7.3-1 より</p>
                        <BlockMath math="\dot{V} = 2y_1 \cdot y_2 + 2y_2(-y_1 - y_2^3) = -2y_2^4 \leq 0" />
                        <p className="mt-2">である。<InlineMath math="V" /> は原点で正定値なので、リャプノフ関数である（Definition 7.3-2）。Theorem 7.3-1 (1) より原点は安定である。</p>
                        <p className="mt-2">原点でのヤコビ行列は <InlineMath math="\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}" /> であり、固有値は <InlineMath math="\pm i" /> である。実部が 0 なので Theorem 7.2-2 は適用できず、線形化では判定できない。なお、<InlineMath math="y_1" /> 軸上（<InlineMath math="y_2 = 0" />）で <InlineMath math="\dot{V} = 0" /> となるので、<InlineMath math="V" /> は狭義リャプノフ関数ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>ロトカ＝ヴォルテラ方程式 <InlineMath math="x' = 2x - xy" />、<InlineMath math="y' = -3y + xy" /> について、次の問いに答えよ。</p>
                    <p className="mt-2">(1) 平衡点をすべて求めよ。</p>
                    <p className="mt-2">(2) 第1象限で <InlineMath math="H = x - 3\ln x + y - 2\ln y" /> が解に沿って一定であることを確かめよ。</p>
                    <p className="mt-2">(3) 第1象限の周期解について、<InlineMath math="x" /> と <InlineMath math="y" /> の時間平均を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x(2 - y) = 0" /> かつ <InlineMath math="y(x - 3) = 0" /> より、平衡点は <InlineMath math="(0, 0)" /> と <InlineMath math="(3, 2)" /> である。</p>
                        <p className="mt-4">(2) 解に沿って</p>
                        <BlockMath math="\begin{aligned} \frac{dH}{dt} &= \left(1 - \frac{3}{x}\right)x(2 - y) + \left(1 - \frac{2}{y}\right)y(x - 3) \\ &= (x - 3)(2 - y) + (y - 2)(x - 3) = 0 \end{aligned}" />
                        <p className="mt-2">である（Proposition 7.4-1 で <InlineMath math="a = 2" />、<InlineMath math="b = 1" />、<InlineMath math="c = 3" />、<InlineMath math="d = 1" /> の場合）。</p>
                        <p className="mt-4">(3) Proposition 7.4-2 より、時間平均は <InlineMath math="x" /> が <InlineMath math="c/d = 3" />、<InlineMath math="y" /> が <InlineMath math="a/b = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}" /> 上の <InlineMath math="C^1" /> 級関数とし、<InlineMath math="f(y^*) = 0" />、<InlineMath math="f'(y^*) > 0" /> とする。このとき、自律系 <InlineMath math="y' = f(y)" /> の平衡点 <InlineMath math="y^*" /> は不安定であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k = f'(y^*)/2 > 0" /> とする。微分係数の定義より、ある <InlineMath math="r > 0" /> があって <InlineMath math="y^* < y \leq y^* + r" /> ならば</p>
                        <BlockMath math="f(y) = f(y) - f(y^*) \geq k(y - y^*) > 0" />
                        <p className="mt-2">となる。<InlineMath math="\varepsilon = r" /> として、どんな <InlineMath math="\delta > 0" /> に対しても条件をみたさない解があることを示す。<InlineMath math="0 < s < \min(\delta, r)" /> とし、<InlineMath math="y_0 = y^* + s" /> の最大解を <InlineMath math="\phi" />、その右端を <InlineMath math="\beta" /> とする。</p>
                        <p className="mt-2"><InlineMath math="\phi" /> がすべての <InlineMath math="t \in [0, \beta)" /> で <InlineMath math="|\phi(t) - y^*| < r" /> をみたすと仮定して矛盾を導く。<InlineMath math="y = y^*" /> は定数解なので、Proposition 7.1-2 より <InlineMath math="\phi" /> の値は <InlineMath math="y^*" /> にならず、連続性より <InlineMath math="[0, \beta)" /> で <InlineMath math="y^* < \phi(t) < y^* + r" /> である。このとき <InlineMath math="\phi' = f(\phi) \geq k(\phi - y^*)" /> なので、<InlineMath math="u = \phi - y^* > 0" /> について <InlineMath math="(\ln u)' = u'/u \geq k" /> であり</p>
                        <BlockMath math="\phi(t) - y^* \geq se^{kt} \quad (0 \leq t < \beta)" />
                        <p className="mt-2">となる。<InlineMath math="\beta < \infty" /> ならば、<InlineMath math="(t, \phi(t))" /> は有界閉集合 <InlineMath math="[0, \beta] \times [y^*, y^* + r]" /> にとどまり、Theorem 3.4-1 (2) に反する。よって <InlineMath math="\beta = \infty" /> であり、<InlineMath math="se^{kt} < r" /> がすべての <InlineMath math="t \geq 0" /> で成り立つことになるが、これは <InlineMath math="t \to \infty" /> で成り立たない。したがって <InlineMath math="\phi" /> はいつか <InlineMath math="|\phi(t) - y^*| \geq r" /> となり、<InlineMath math="y^*" /> は不安定である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="U" /> を <InlineMath math="\mathbb{R}^n" /> 上の <InlineMath math="C^2" /> 級関数とし、勾配系 <InlineMath math="\boldsymbol{y}' = -\nabla U(\boldsymbol{y})" /> を考える。点 <InlineMath math="\boldsymbol{y}^*" /> と <InlineMath math="r > 0" /> について、<InlineMath math="\nabla U(\boldsymbol{y}^*) = \boldsymbol{0}" /> であり、<InlineMath math="0 < |\boldsymbol{y} - \boldsymbol{y}^*| < r" /> ならば <InlineMath math="U(\boldsymbol{y}) > U(\boldsymbol{y}^*)" /> かつ <InlineMath math="\nabla U(\boldsymbol{y}) \neq \boldsymbol{0}" /> であるとする。このとき <InlineMath math="\boldsymbol{y}^*" /> は漸近安定な平衡点であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="U" /> は <InlineMath math="C^2" /> 級なので、右辺 <InlineMath math="\boldsymbol{f} = -\nabla U" /> は <InlineMath math="C^1" /> 級であり、<InlineMath math="\boldsymbol{f}(\boldsymbol{y}^*) = \boldsymbol{0}" /> より <InlineMath math="\boldsymbol{y}^*" /> は平衡点である。開球 <InlineMath math="B = \{|\boldsymbol{y} - \boldsymbol{y}^*| < r\}" /> 上で</p>
                        <BlockMath math="V(\boldsymbol{y}) = U(\boldsymbol{y}) - U(\boldsymbol{y}^*)" />
                        <p className="mt-2">とおく。<InlineMath math="V(\boldsymbol{y}^*) = 0" /> であり、仮定より <InlineMath math="\boldsymbol{y} \neq \boldsymbol{y}^*" /> で <InlineMath math="V > 0" /> なので、<InlineMath math="V" /> は正定値である。軌道微分は</p>
                        <BlockMath math="\dot{V} = \nabla U \cdot \boldsymbol{f} = -|\nabla U(\boldsymbol{y})|^2" />
                        <p className="mt-2">であり、仮定より <InlineMath math="\boldsymbol{y} \neq \boldsymbol{y}^*" /> で <InlineMath math="\dot{V} < 0" /> である。よって <InlineMath math="V" /> は狭義リャプノフ関数であり（Definition 7.3-2）、Theorem 7.3-1 (2) より <InlineMath math="\boldsymbol{y}^*" /> は漸近安定である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="\boldsymbol{y}^*" /> を自律系 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(\boldsymbol{y})" /> の平衡点とし、<InlineMath math="\boldsymbol{y}^*" /> を含む開集合 <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級関数 <InlineMath math="V" /> が <InlineMath math="\boldsymbol{y}^*" /> で正定値で、<InlineMath math="U" /> 上で <InlineMath math="\dot{V} = 0" /> をみたすとする。このとき <InlineMath math="\boldsymbol{y}^*" /> は安定だが漸近安定でないことを示せ。また、これを用いて、自律系 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -y_1 - y_1^3" /> の原点は安定だが漸近安定でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V" /> はリャプノフ関数なので、Theorem 7.3-1 (1) より <InlineMath math="\boldsymbol{y}^*" /> は安定である。</p>
                        <p className="mt-2">漸近安定であると仮定し、定義の <InlineMath math="\delta_0" /> をとる。閉球 <InlineMath math="\{|\boldsymbol{y} - \boldsymbol{y}^*| \leq \varepsilon\}" /> が <InlineMath math="U" /> に含まれるように <InlineMath math="\varepsilon > 0" /> をとり、安定性の定義でこれに対応する <InlineMath math="\delta" /> をとる。<InlineMath math="0 < |\boldsymbol{y}_0 - \boldsymbol{y}^*| < \min(\delta, \delta_0)" /> となる <InlineMath math="\boldsymbol{y}_0" /> の解 <InlineMath math="\boldsymbol{\phi}" /> は、すべての <InlineMath math="t \geq 0" /> で <InlineMath math="U" /> にとどまる。Proposition 7.3-1 と <InlineMath math="\dot{V} = 0" /> より <InlineMath math="V(\boldsymbol{\phi}(t)) = V(\boldsymbol{y}_0) > 0" /> は一定である。一方、<InlineMath math="\boldsymbol{\phi}(t) \to \boldsymbol{y}^*" /> と <InlineMath math="V" /> の連続性より <InlineMath math="V(\boldsymbol{\phi}(t)) \to V(\boldsymbol{y}^*) = 0" /> となり、矛盾する。よって漸近安定でない。</p>
                        <p className="mt-2">自律系 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -y_1 - y_1^3" /> については</p>
                        <BlockMath math="V = \frac{y_2^2}{2} + \frac{y_1^2}{2} + \frac{y_1^4}{4}" />
                        <p className="mt-2">とおく。<InlineMath math="V(0, 0) = 0" /> であり、原点以外では <InlineMath math="V > 0" /> である。軌道微分は</p>
                        <BlockMath math="\dot{V} = (y_1 + y_1^3)y_2 + y_2(-y_1 - y_1^3) = 0" />
                        <p className="mt-2">であるから、前半の結果より原点は安定だが漸近安定でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
