import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_2_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>長方形領域上の二重積分に関するフビニの定理を述べよ。また、<InlineMath math="D = \{(x, y) \mid 0 \leq x \leq 1,\ 0 \leq y \leq 2\}" /> として <InlineMath math="\displaystyle \iint_D (x + y)\,dx\,dy" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x, y)" /> が長方形領域 <InlineMath math="D = \{(x, y) \mid a \leq x \leq b,\ c \leq y \leq d\}" /> 上で連続ならば、二重積分は累次積分で計算でき、積分の順序によらない（Theorem 6.1-1）。</p>
                        <BlockMath math="\begin{aligned} \iint_D f(x, y)\,dx\,dy &= \int_a^b \left(\int_c^d f(x, y)\,dy\right)dx \\ &= \int_c^d \left(\int_a^b f(x, y)\,dx\right)dy \end{aligned}" />
                        <p className="mt-2"><InlineMath math="y" /> から先に積分すると</p>
                        <BlockMath math="\int_0^1 \left(\int_0^2 (x + y)\,dy\right)dx = \int_0^1 (2x + 2)\,dx = 1 + 2 = 3" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>変数変換 <InlineMath math="x = x(u, v)" />、<InlineMath math="y = y(u, v)" /> のヤコビアンの定義を述べよ。また、<InlineMath math="x = u + v" />、<InlineMath math="y = u - v" /> のヤコビアンを求めよ。</p>
                    <ExerciseSolution>
                        <p>偏導関数を並べた行列式</p>
                        <BlockMath math="J = \frac{\partial(x, y)}{\partial(u, v)} = \det\begin{pmatrix} x_u & x_v \\ y_u & y_v \end{pmatrix} = x_uy_v - x_vy_u" />
                        <p className="mt-2">をヤコビアンという（Definition 6.3-1）。</p>
                        <p className="mt-2"><InlineMath math="x_u = 1" />、<InlineMath math="x_v = 1" />、<InlineMath math="y_u = 1" />、<InlineMath math="y_v = -1" /> なので、<InlineMath math="J = 1 \cdot (-1) - 1 \cdot 1 = -2" /> である。二重積分の変数変換では絶対値 <InlineMath math="|J| = 2" /> を掛ける（Theorem 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>極座標 <InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" /> による変数変換で、<InlineMath math="dx\,dy" /> がどう置き換わるかを述べよ。また、これを用いて半径 <InlineMath math="a" /> の円板の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p>極座標のヤコビアンは <InlineMath math="J = r" /> であり、<InlineMath math="dx\,dy = r\,dr\,d\theta" /> と置き換わる（Proposition 6.4-1）。</p>
                        <p className="mt-2">被積分関数を <InlineMath math="1" /> とした二重積分は領域の面積を表す（§6.1 備考）。半径 <InlineMath math="a" /> の円板は <InlineMath math="0 \leq r \leq a" />、<InlineMath math="0 \leq \theta \leq 2\pi" /> に対応するので</p>
                        <BlockMath math="\int_0^{2\pi}\int_0^a r\,dr\,d\theta = 2\pi \cdot \frac{a^2}{2} = \pi a^2" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="D = \{(x, y) \mid 0 \leq x \leq 1,\ x^2 \leq y \leq x\}" /> とする。<InlineMath math="\displaystyle \iint_D xy\,dx\,dy" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> は縦線領域なので、<InlineMath math="y" /> から先に積分する（§6.1 備考）。</p>
                        <BlockMath math="\begin{aligned} \iint_D xy\,dx\,dy &= \int_0^1 x\Bigl[\frac{y^2}{2}\Bigr]_{x^2}^{x}dx \\ &= \frac{1}{2}\int_0^1 (x^3 - x^5)\,dx = \frac{1}{2}\left(\frac{1}{4} - \frac{1}{6}\right) = \frac{1}{24} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>積分の順序を交換して、次の累次積分の値を求めよ。</p>
                    <BlockMath math="\int_0^2 \left(\int_{x/2}^1 \cos(y^2)\,dy\right)dx" />
                    <ExerciseSolution>
                        <p><InlineMath math="\cos(y^2)" /> の原始関数は初等関数で表せないので、このままでは内側の積分を計算できない。積分領域は <InlineMath math="0 \leq x \leq 2" />、<InlineMath math="\frac{x}{2} \leq y \leq 1" /> であり、これは横線領域 <InlineMath math="0 \leq y \leq 1" />、<InlineMath math="0 \leq x \leq 2y" /> と同じである（§6.1 備考、Example 6.1-1）。よって</p>
                        <BlockMath math="\begin{aligned} \int_0^1 \left(\int_0^{2y} \cos(y^2)\,dx\right)dy &= \int_0^1 2y\cos(y^2)\,dy \\ &= \Bigl[\sin(y^2)\Bigr]_0^1 = \sin 1 \end{aligned}" />
                        <p className="mt-2">である。最後の積分は <InlineMath math="t = y^2" /> の置換による（Theorem 3.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="D = \{(x, y) \mid x^2 + y^2 \leq 4,\ x \geq 0,\ y \geq 0\}" /> とする。極座標を用いて <InlineMath math="\displaystyle \iint_D \sqrt{x^2 + y^2}\,dx\,dy" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> は <InlineMath math="0 \leq r \leq 2" />、<InlineMath math="0 \leq \theta \leq \frac{\pi}{2}" /> に対応し、<InlineMath math="\sqrt{x^2 + y^2} = r" /> である。Proposition 6.4-1 より</p>
                        <BlockMath math="\iint_D \sqrt{x^2 + y^2}\,dx\,dy = \int_0^{\pi/2}\int_0^2 r \cdot r\,dr\,d\theta = \frac{\pi}{2} \cdot \frac{8}{3} = \frac{4\pi}{3}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="D" /> を 4 直線 <InlineMath math="x + y = 0" />、<InlineMath math="x + y = 2" />、<InlineMath math="x - y = -1" />、<InlineMath math="x - y = 1" /> で囲まれた領域とする。変数変換 <InlineMath math="u = x + y" />、<InlineMath math="v = x - y" /> を用いて <InlineMath math="\displaystyle \iint_D (x - y)^2e^{x+y}\,dx\,dy" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> は <InlineMath math="0 \leq u \leq 2" />、<InlineMath math="-1 \leq v \leq 1" /> に対応する。<InlineMath math="x = \frac{u + v}{2}" />、<InlineMath math="y = \frac{u - v}{2}" /> なので、ヤコビアン（Definition 6.3-1）は</p>
                        <BlockMath math="J = \det\begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix} = -\frac{1}{4} - \frac{1}{4} = -\frac{1}{2}" />
                        <p className="mt-2">であり、<InlineMath math="|J| = \frac{1}{2}" /> である。Theorem 6.3-1 より</p>
                        <BlockMath math="\begin{aligned} \iint_D (x - y)^2e^{x+y}\,dx\,dy &= \frac{1}{2}\int_{-1}^1 v^2\,dv\int_0^2 e^u\,du \\ &= \frac{1}{2} \cdot \frac{2}{3} \cdot (e^2 - 1) = \frac{e^2 - 1}{3} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="f" /> を区間 <InlineMath math="[0, 1]" /> 上の連続関数とするとき、次の等式が成り立つことを示せ。</p>
                    <BlockMath math="\int_0^1 \left(\int_0^x f(y)\,dy\right)dx = \int_0^1 (1 - y)f(y)\,dy" />
                    <ExerciseSolution>
                        <p>左辺は、縦線領域 <InlineMath math="D = \{(x, y) \mid 0 \leq x \leq 1,\ 0 \leq y \leq x\}" /> 上の二重積分 <InlineMath math="\displaystyle \iint_D f(y)\,dx\,dy" /> の累次積分である。同じ <InlineMath math="D" /> は横線領域 <InlineMath math="\{(x, y) \mid 0 \leq y \leq 1,\ y \leq x \leq 1\}" /> とも表せる。被積分関数は <InlineMath math="D" /> 上で連続なので、<InlineMath math="x" /> から先に積分してもよい（§6.1 備考）。よって</p>
                        <BlockMath math="\begin{aligned} \iint_D f(y)\,dx\,dy &= \int_0^1 \left(\int_y^1 f(y)\,dx\right)dy \\ &= \int_0^1 (1 - y)f(y)\,dy \end{aligned}" />
                        <p className="mt-2">であり、等式が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>底面の半径が <InlineMath math="a" />、高さが <InlineMath math="h" /> の直円錐の体積が <InlineMath math="\frac{1}{3}\pi a^2h" /> であることを、円柱座標を用いて示せ。</p>
                    <ExerciseSolution>
                        <p>直円錐を、底面が <InlineMath math="xy" /> 平面上の円板 <InlineMath math="x^2 + y^2 \leq a^2" /> で頂点が <InlineMath math="(0, 0, h)" /> にある立体とする。円柱座標（Definition 6.4-2）では、中心軸からの距離 <InlineMath math="r" /> における高さが <InlineMath math="h\left(1 - \frac{r}{a}\right)" /> なので、立体は</p>
                        <BlockMath math="0 \leq r \leq a, \qquad 0 \leq \theta \leq 2\pi, \qquad 0 \leq z \leq h\left(1 - \frac{r}{a}\right)" />
                        <p className="mt-2">と表される。体積は被積分関数 <InlineMath math="1" /> の三重積分で（§6.2 備考）、<InlineMath math="dx\,dy\,dz = r\,dr\,d\theta\,dz" />（Proposition 6.4-2）なので</p>
                        <BlockMath math="\begin{aligned} V &= \int_0^{2\pi}\int_0^a h\left(1 - \frac{r}{a}\right)r\,dr\,d\theta \\ &= 2\pi h\left(\frac{a^2}{2} - \frac{a^2}{3}\right) = \frac{1}{3}\pi a^2h \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="V = \{(x, y, z) \mid x^2 + y^2 + z^2 \leq R^2\}" /> とする。次の等式が成り立つことを示せ。</p>
                    <BlockMath math="\iiint_V (x^2 + y^2 + z^2)\,dx\,dy\,dz = \frac{4}{5}\pi R^5" />
                    <ExerciseSolution>
                        <p>球座標（Definition 6.4-3）で <InlineMath math="V" /> は <InlineMath math="0 \leq r \leq R" />、<InlineMath math="0 \leq \theta \leq 2\pi" />、<InlineMath math="0 \leq \phi \leq \pi" /> に対応し、<InlineMath math="x^2 + y^2 + z^2 = r^2" /> である。<InlineMath math="dx\,dy\,dz = r^2\sin\phi\,dr\,d\theta\,d\phi" />（Proposition 6.4-3）なので、積分は変数ごとに分かれ</p>
                        <BlockMath math="\int_0^R r^4\,dr \int_0^{2\pi} d\theta \int_0^\pi \sin\phi\,d\phi = \frac{R^5}{5} \cdot 2\pi \cdot 2 = \frac{4}{5}\pi R^5" />
                        <p className="mt-2">である（Theorem 6.3-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
