import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_12_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>二次曲線の定義と、非退化な場合の判別式による分類を述べよ。これを用いて、次の 3 つの曲線の種類を答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="x^2 + 4xy + y^2 = 1" /></p>
                    <p>(2) <InlineMath math="5x^2 + 4xy + 2y^2 = 6" /></p>
                    <p>(3) <InlineMath math="x^2 + 2xy + y^2 - 2x + 2y = 0" /></p>
                    <ExerciseSolution>
                        <p>実数 <InlineMath math="a, b, c" /> が同時には <InlineMath math="0" /> でないとき、方程式 <InlineMath math="ax^2 + 2bxy + cy^2 + 2dx + 2ey + f = 0" /> の解集合を二次曲線という。<InlineMath math="A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}" />、<InlineMath math="\tilde{A} = \begin{pmatrix} a & b & d \\ b & c & e \\ d & e & f \end{pmatrix}" /> とする。<InlineMath math="\det\tilde{A} \neq 0" /> のとき、<InlineMath math="\det A > 0" /> なら楕円型、<InlineMath math="\det A < 0" /> なら双曲線、<InlineMath math="\det A = 0" /> なら放物線である（Definition 3.1-1、Corollary 3.1-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" />、<InlineMath math="\det A = -3 < 0" />、<InlineMath math="\det\tilde{A} = -1 \cdot (1 - 4) = 3 \neq 0" /> であるから、双曲線である。</p>
                        <p className="mt-4">(2) <InlineMath math="A = \begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}" />、<InlineMath math="\det A = 6 > 0" />、<InlineMath math="\det\tilde{A} = -6 \cdot 6 = -36 \neq 0" /> であるから楕円型である。<InlineMath math="A" /> は正定値（<InlineMath math="5 > 0" />、<InlineMath math="\det A > 0" />）で右辺が正なので、空集合ではなく、楕円である。</p>
                        <p className="mt-4">(3) <InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}" />、<InlineMath math="\det A = 0" />、</p>
                        <BlockMath math="\det\tilde{A} = \begin{vmatrix} 1 & 1 & -1 \\ 1 & 1 & 1 \\ -1 & 1 & 0 \end{vmatrix} = -4 \neq 0" />
                        <p>であるから、放物線である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>二次曲線の焦点・準線・離心率の定義を述べよ。また、楕円 <InlineMath math="\dfrac{x^2}{16} + \dfrac{y^2}{7} = 1" /> の焦点、準線、離心率を求め、点 <InlineMath math="(0, \sqrt{7})" /> で定義の条件が成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>定点 <InlineMath math="F" />（焦点）、<InlineMath math="F" /> を通らない定直線 <InlineMath math="\ell" />（準線）、正の実数 <InlineMath math="e" />（離心率）に対し、<InlineMath math="|PF| = e\,d(P, \ell)" /> を満たす点 <InlineMath math="P" /> の全体を考える（Definition 3.2-1）。<InlineMath math="0 < e < 1" /> のとき楕円、<InlineMath math="e = 1" /> のとき放物線、<InlineMath math="e > 1" /> のとき双曲線である。</p>
                        <p className="mt-4"><InlineMath math="a = 4" />、<InlineMath math="b^2 = 7" /> より <InlineMath math="c = \sqrt{a^2 - b^2} = 3" />、<InlineMath math="e = c/a = 3/4" /> である。焦点は <InlineMath math="(\pm 3, 0)" />、準線は <InlineMath math="x = \pm a/e = \pm 16/3" /> である（Theorem 3.2-1）。</p>
                        <p className="mt-4">点 <InlineMath math="P = (0, \sqrt{7})" /> は楕円上にある（<InlineMath math="7/7 = 1" />）。焦点 <InlineMath math="(3, 0)" /> との距離は <InlineMath math="\sqrt{9 + 7} = 4" />、準線 <InlineMath math="x = 16/3" /> との距離は <InlineMath math="16/3" /> で、</p>
                        <BlockMath math="\frac{4}{16/3} = \frac{3}{4} = e" />
                        <p>となり、条件が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>楕円 <InlineMath math="x^2/a^2 + y^2/b^2 = 1" /> 上の点 <InlineMath math="(x_0, y_0)" /> での接線の方程式と、放物線 <InlineMath math="y^2 = 4px" /> 上の点 <InlineMath math="(x_0, y_0)" /> での接線の方程式を述べよ。また、楕円 <InlineMath math="\dfrac{x^2}{20} + \dfrac{y^2}{5} = 1" /> 上の点 <InlineMath math="(2, 2)" /> での接線と、放物線 <InlineMath math="y^2 = 8x" /> 上の点 <InlineMath math="(2, 4)" /> での接線を求めよ。</p>
                    <ExerciseSolution>
                        <p>楕円の接線は <InlineMath math="\dfrac{x_0x}{a^2} + \dfrac{y_0y}{b^2} = 1" />、放物線の接線は <InlineMath math="y_0y = 2p(x + x_0)" /> である（Proposition 3.2-2）。</p>
                        <p className="mt-4">楕円 <InlineMath math="x^2/20 + y^2/5 = 1" /> は <InlineMath math="(2, 2)" /> を通る（<InlineMath math="4/20 + 4/5 = 1" />）。接線は</p>
                        <BlockMath math="\frac{2x}{20} + \frac{2y}{5} = 1 \iff x + 4y = 10" />
                        <p>である。放物線 <InlineMath math="y^2 = 8x" /> は <InlineMath math="4p = 8" /> より <InlineMath math="p = 2" /> で、<InlineMath math="(2, 4)" /> を通る（<InlineMath math="16 = 16" />）。接線は</p>
                        <BlockMath math="4y = 4(x + 2) \iff y = x + 2" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>二次曲線 <InlineMath math="2x^2 + 2xy + 2y^2 = 3" /> を、直交座標の変換により標準形に直せ。また、この曲線の種類、長軸の方向、半軸の長さ、焦点の座標を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> の固有値は <InlineMath math="3" />（固有ベクトル <InlineMath math="(1, 1)" />）と <InlineMath math="1" />（固有ベクトル <InlineMath math="(1, -1)" />）である。<InlineMath math="X = (x + y)/\sqrt{2}" />、<InlineMath math="Y = (x - y)/\sqrt{2}" /> とおくと</p>
                        <BlockMath math="\begin{aligned} 3X^2 + Y^2 &= \frac{3(x + y)^2 + (x - y)^2}{2} \\ &= 2x^2 + 2xy + 2y^2 \end{aligned}" />
                        <p>であるから（Theorem 3.1-1）、方程式は <InlineMath math="3X^2 + Y^2 = 3" />、すなわち</p>
                        <BlockMath math="X^2 + \frac{Y^2}{3} = 1" />
                        <p>となり、楕円である。<InlineMath math="Y" /> 軸方向（<InlineMath math="(1, -1)" /> の方向）の半軸が <InlineMath math="\sqrt{3}" /> で長軸、<InlineMath math="X" /> 軸方向（<InlineMath math="(1, 1)" /> の方向）の半軸が <InlineMath math="1" /> で短軸である。</p>
                        <p className="mt-4">焦点は長軸上にあり、原点からの距離は <InlineMath math="c = \sqrt{3 - 1} = \sqrt{2}" /> である。<InlineMath math="Y = \pm\sqrt{2}" />、<InlineMath math="X = 0" /> は <InlineMath math="(x, y) = \pm(1, -1)" /> に当たるので、焦点は <InlineMath math="(1, -1)" /> と <InlineMath math="(-1, 1)" /> である。離心率は <InlineMath math="e = \sqrt{2}/\sqrt{3} = \sqrt{6}/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>焦点 <InlineMath math="F = (5, 0)" />、準線 <InlineMath math="\ell : x = 9/5" />、離心率 <InlineMath math="e = 5/3" /> の曲線の方程式を、条件 <InlineMath math="|PF| = e\,d(P, \ell)" /> から直接導き、標準形で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P = (x, y)" /> とすると、条件の両辺を 2 乗して <InlineMath math="|PF|^2 = e^2 d(P, \ell)^2" /> より</p>
                        <BlockMath math="(x - 5)^2 + y^2 = \frac{25}{9}\Bigl(x - \frac{9}{5}\Bigr)^2" />
                        <p>である。左辺は <InlineMath math="x^2 - 10x + 25 + y^2" />、右辺は <InlineMath math="\dfrac{25}{9}x^2 - 10x + 9" /> であるから、</p>
                        <BlockMath math="y^2 = \frac{16}{9}x^2 - 16 \iff \frac{x^2}{9} - \frac{y^2}{16} = 1" />
                        <p>を得る。これは <InlineMath math="e > 1" /> の双曲線で、Theorem 3.2-1 の <InlineMath math="a = 3" />（<InlineMath math="ae = 5" />、<InlineMath math="a/e = 9/5" /> を満たす）、<InlineMath math="b^2 = a^2(e^2 - 1) = 16" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>頂角の半分が <InlineMath math="\alpha = 30°" /> の円錐面を、水平面となす角が <InlineMath math="\beta" /> の平面で切る。<InlineMath math="\beta = 45°, 60°, 75°" /> のそれぞれについて、切り口の種類と離心率を求めよ。</p>
                    <ExerciseSolution>
                        <p>切り口は、<InlineMath math="\beta < 90° - \alpha = 60°" /> なら楕円、<InlineMath math="\beta = 60°" /> なら放物線、<InlineMath math="\beta > 60°" /> なら双曲線で、離心率は <InlineMath math="e = \dfrac{\sin\beta}{\cos\alpha}" /> である（Theorem 3.3-1、Corollary 3.3-1）。<InlineMath math="\cos 30° = \sqrt{3}/2" /> に注意する。</p>
                        <p className="mt-4"><InlineMath math="\beta = 45°" /> では楕円で、<InlineMath math="e = \dfrac{\sqrt{2}/2}{\sqrt{3}/2} = \sqrt{\dfrac{2}{3}} \approx 0.816" /> である。</p>
                        <p className="mt-4"><InlineMath math="\beta = 60°" /> では放物線で、<InlineMath math="e = \dfrac{\sqrt{3}/2}{\sqrt{3}/2} = 1" /> である。</p>
                        <p className="mt-4"><InlineMath math="\beta = 75°" /> では双曲線で、<InlineMath math="\sin 75° = \dfrac{\sqrt{6} + \sqrt{2}}{4}" /> より</p>
                        <BlockMath math="e = \frac{\sqrt{6} + \sqrt{2}}{2\sqrt{3}} = \frac{3\sqrt{2} + \sqrt{6}}{6} \approx 1.115" />
                        <p>である。いずれも、種類と <InlineMath math="e" /> の大小（<InlineMath math="e < 1, = 1, > 1" />）が一致している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>二次曲面 <InlineMath math="x^2 + 4yz = 4" /> を、直交座標の変換により標準形に直し、曲面の種類を答えよ。また、点 <InlineMath math="(2, 0, 0)" /> を通り、この曲面に含まれる直線を 2 本求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y = (y + z)/\sqrt{2}" />、<InlineMath math="Z = (y - z)/\sqrt{2}" /> とおくと、<InlineMath math="y = (Y + Z)/\sqrt{2}" />、<InlineMath math="z = (Y - Z)/\sqrt{2}" /> より <InlineMath math="yz = (Y^2 - Z^2)/2" /> で、<InlineMath math="4yz = 2Y^2 - 2Z^2" /> である。方程式は</p>
                        <BlockMath math="x^2 + 2Y^2 - 2Z^2 = 4 \iff \frac{x^2}{4} + \frac{Y^2}{2} - \frac{Z^2}{2} = 1" />
                        <p>となる。正の項が 2 つ、負の項が 1 つで右辺が <InlineMath math="1" /> であるから、一葉双曲面である（Theorem 3.4-1）。</p>
                        <p className="mt-4">平面 <InlineMath math="x = 2" /> と曲面の共通部分を調べる。<InlineMath math="x = 2" /> を代入すると <InlineMath math="4 + 4yz = 4" />、すなわち <InlineMath math="yz = 0" /> となるので、平面 <InlineMath math="x = 2" /> 上で、曲面は 2 直線 <InlineMath math="y = 0" /> と <InlineMath math="z = 0" /> の和集合になる。したがって、点 <InlineMath math="(2, 0, 0)" /> を通る直線として</p>
                        <BlockMath math="(2, t, 0) \quad \text{と} \quad (2, 0, t) \qquad (t \in \mathbb{R})" />
                        <p>がとれる。これは Theorem 3.4-2 の二重線織性の例である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>楕円 <InlineMath math="\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1" />（<InlineMath math="a > b > 0" />）の焦点を <InlineMath math="F = (c, 0)" />、<InlineMath math="F' = (-c, 0)" />（<InlineMath math="c = \sqrt{a^2 - b^2}" />）とする。楕円上の任意の点 <InlineMath math="P" /> に対し、<InlineMath math="|PF| + |PF'| = 2a" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P = (x, y)" /> とおく。楕円の式から <InlineMath math="y^2 = b^2(1 - x^2/a^2)" /> で、<InlineMath math="|x| \leqq a" /> である。また <InlineMath math="b^2 = a^2 - c^2" /> である。このとき</p>
                        <BlockMath math="\begin{aligned} |PF|^2 &= (x - c)^2 + y^2 \\ &= x^2 - 2cx + c^2 + (a^2 - c^2)\Bigl(1 - \frac{x^2}{a^2}\Bigr) \\ &= \frac{c^2}{a^2}x^2 - 2cx + a^2 \\ &= \Bigl(a - \frac{c}{a}x\Bigr)^2 \end{aligned}" />
                        <p>である。<InlineMath math="c < a" /> と <InlineMath math="|x| \leqq a" /> より <InlineMath math="a - cx/a > 0" /> であるから、<InlineMath math="|PF| = a - ex" />（<InlineMath math="e = c/a" />）である。同様に <InlineMath math="c" /> を <InlineMath math="-c" /> に置き換えて、<InlineMath math="|PF'| = a + ex" /> を得る。したがって</p>
                        <BlockMath math="|PF| + |PF'| = (a - ex) + (a + ex) = 2a" />
                        <p>である（Proposition 3.2-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>楕円 <InlineMath math="\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1" /> 上の点 <InlineMath math="P_0 = (x_0, y_0)" /> に対し、直線 <InlineMath math="\ell : \dfrac{x_0x}{a^2} + \dfrac{y_0y}{b^2} = 1" /> と楕円の共有点は <InlineMath math="P_0" /> のみであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P_0" /> は <InlineMath math="\ell" /> 上にあり（<InlineMath math="x_0^2/a^2 + y_0^2/b^2 = 1" />）、楕円上にある。ベクトル <InlineMath math="u = (x/a, y/b)" />、<InlineMath math="u_0 = (x_0/a, y_0/b)" /> とおく。<InlineMath math="|u_0| = 1" /> で、楕円上の点は <InlineMath math="|u| = 1" />、<InlineMath math="\ell" /> 上の点は <InlineMath math="u \cdot u_0 = 1" /> を満たす。</p>
                        <p className="mt-4"><InlineMath math="\ell" /> と楕円の共有点 <InlineMath math="(x, y)" /> をとると、<InlineMath math="u \cdot u_0 = 1" /> かつ <InlineMath math="|u| = |u_0| = 1" /> であるから、</p>
                        <BlockMath math="|u - u_0|^2 = |u|^2 - 2\,u \cdot u_0 + |u_0|^2 = 0" />
                        <p>である。よって <InlineMath math="u = u_0" />、すなわち <InlineMath math="(x, y) = (x_0, y_0)" /> である。したがって共有点は <InlineMath math="P_0" /> のみで、<InlineMath math="\ell" /> は <InlineMath math="P_0" /> での接線である（Proposition 3.2-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>曲面 <InlineMath math="S : z = x^2 - y^2" /> の任意の点を通り、<InlineMath math="S" /> に含まれる相異なる 2 本の直線が存在することを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S" /> の方程式は <InlineMath math="z = (x - y)(x + y)" /> と因数分解される。</p>
                        <p className="mt-4"><InlineMath math="S" /> の点 <InlineMath math="Q = (x_0, y_0, z_0)" /> をとり、<InlineMath math="\lambda = x_0 - y_0" />、<InlineMath math="\mu = x_0 + y_0" /> とおく。<InlineMath math="z_0 = \lambda\mu" /> である。</p>
                        <p className="mt-4">直線 <InlineMath math="L_1" /> を、<InlineMath math="x - y = \lambda" /> を満たしながら <InlineMath math="s = x + y" /> を動かしたもの、すなわち</p>
                        <BlockMath math="L_1 : \Bigl(\frac{s + \lambda}{2},\ \frac{s - \lambda}{2},\ \lambda s\Bigr) \qquad (s \in \mathbb{R})" />
                        <p>とする。<InlineMath math="s" /> の 1 次式で表されるので直線で、方向ベクトルは <InlineMath math="(1/2, 1/2, \lambda)" /> である。<InlineMath math="L_1" /> 上の点で <InlineMath math="(x - y)(x + y) = \lambda s = z" /> が成り立つので、<InlineMath math="L_1 \subset S" /> である。<InlineMath math="s = \mu" /> のとき <InlineMath math="Q" /> を通る。</p>
                        <p className="mt-4">直線 <InlineMath math="L_2" /> を、<InlineMath math="x + y = \mu" /> を満たしながら <InlineMath math="r = x - y" /> を動かしたもの、すなわち</p>
                        <BlockMath math="L_2 : \Bigl(\frac{\mu + r}{2},\ \frac{\mu - r}{2},\ \mu r\Bigr) \qquad (r \in \mathbb{R})" />
                        <p>とする。同様に <InlineMath math="L_2 \subset S" /> で、<InlineMath math="r = \lambda" /> のとき <InlineMath math="Q" /> を通り、方向ベクトルは <InlineMath math="(1/2, -1/2, \mu)" /> である。</p>
                        <p className="mt-4"><InlineMath math="L_1, L_2" /> の方向ベクトルの第 1、第 2 成分は <InlineMath math="(1/2, 1/2)" /> と <InlineMath math="(1/2, -1/2)" /> で、平行でないから、<InlineMath math="L_1 \neq L_2" /> である。よって <InlineMath math="Q" /> を通る <InlineMath math="S" /> に含まれる相異なる 2 直線が存在する（Definition 3.4-2、Proposition 3.4-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
