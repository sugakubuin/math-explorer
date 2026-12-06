import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter10() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="10" number={1}>
                    <p>長方形領域上の連続関数に関するフビニの定理を述べよ。また、<InlineMath math="\displaystyle \iint_{[0,1] \times [0,2]} xy^2\,dx\,dy" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> が <InlineMath math="D = [a, b] \times [c, d]" /> 上で連続ならば、二重積分はどちらの順序の累次積分とも等しい（Theorem 10.2-1）。</p>
                        <BlockMath math="\iint_D f\,dx\,dy = \int_a^b\left(\int_c^d f\,dy\right)dx = \int_c^d\left(\int_a^b f\,dx\right)dy" />
                        <p className="mt-2">被積分関数が <InlineMath math="x" /> の関数と <InlineMath math="y" /> の関数の積なので</p>
                        <BlockMath math="\int_0^1 x\,dx\int_0^2 y^2\,dy = \frac{1}{2} \cdot \frac{8}{3} = \frac{4}{3}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={2}>
                    <p>二重積分の極座標変換の公式と、ガウス積分の値を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> が極座標で <InlineMath math="E = \{\alpha \leq \theta \leq \beta,\ r_1(\theta) \leq r \leq r_2(\theta)\}" /> と表されるとき</p>
                        <BlockMath math="\begin{aligned} &\iint_D f(x, y)\,dx\,dy \\ &\quad = \int_\alpha^\beta\int_{r_1(\theta)}^{r_2(\theta)} f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta \end{aligned}" />
                        <p className="mt-2">である（Theorem 10.3-1）。ガウス積分は <InlineMath math="\displaystyle \int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}" /> である（Theorem 10.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={3}>
                    <p>ガンマ関数とベータ関数の定義、および両者の関係を述べよ。また、<InlineMath math="\Gamma(1)" />、<InlineMath math="\Gamma(2)" />、<InlineMath math="B(1, 1)" /> を求めて関係式を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s > 0" /> について <InlineMath math="\displaystyle \Gamma(s) = \int_0^\infty t^{s-1}e^{-t}\,dt" />、<InlineMath math="p, q > 0" /> について <InlineMath math="\displaystyle B(p, q) = \int_0^1 t^{p-1}(1 - t)^{q-1}\,dt" /> である（Definition 10.5-3）。<InlineMath math="B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p + q)}" /> が成り立つ（Theorem 10.5-1）。</p>
                        <p className="mt-2"><InlineMath math="\displaystyle \Gamma(1) = \int_0^\infty e^{-t}\,dt = 1" />、<InlineMath math="\displaystyle \Gamma(2) = \int_0^\infty te^{-t}\,dt = \bigl[-te^{-t}\bigr]_0^\infty + \int_0^\infty e^{-t}\,dt = 1" />、<InlineMath math="\displaystyle B(1, 1) = \int_0^1 dt = 1" /> である。<InlineMath math="\frac{\Gamma(1)\Gamma(1)}{\Gamma(2)} = 1 = B(1, 1)" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="10" number={4}>
                    <p>積分の順序を交換して、<InlineMath math="\displaystyle \int_0^1\left(\int_{\sqrt{y}}^1 \sqrt{1 + x^3}\,dx\right)dy" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>積分領域は <InlineMath math="0 \leq y \leq 1" />、<InlineMath math="\sqrt{y} \leq x \leq 1" /> であり、これは <InlineMath math="0 \leq x \leq 1" />、<InlineMath math="0 \leq y \leq x^2" /> と同じである（Proposition 10.2-1）。よって</p>
                        <BlockMath math="\begin{aligned} \int_0^1\left(\int_0^{x^2} \sqrt{1 + x^3}\,dy\right)dx &= \int_0^1 x^2\sqrt{1 + x^3}\,dx \\ &= \Bigl[\frac{2}{9}(1 + x^3)^{3/2}\Bigr]_0^1 = \frac{2}{9}(2\sqrt{2} - 1) \end{aligned}" />
                        <p className="mt-2">である。内側の積分を <InlineMath math="x" /> で行う元の順序では計算できない（§10.2 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={5}>
                    <p><InlineMath math="D = \{(x, y) \mid 1 \leq x^2 + y^2 \leq 4\}" /> とする。<InlineMath math="\displaystyle \iint_D \frac{1}{x^2 + y^2}\,dx\,dy" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> は極座標で <InlineMath math="0 \leq \theta \leq 2\pi" />、<InlineMath math="1 \leq r \leq 2" /> に対応する。Theorem 10.3-1 より</p>
                        <BlockMath math="\int_0^{2\pi}\int_1^2 \frac{1}{r^2}\,r\,dr\,d\theta = 2\pi\bigl[\ln r\bigr]_1^2 = 2\pi\ln 2" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={6}>
                    <p>放物面 <InlineMath math="z = x^2 + y^2" /> と平面 <InlineMath math="z = 4" /> で囲まれた立体の体積を、円柱座標を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p>立体は円柱座標で <InlineMath math="0 \leq \theta \leq 2\pi" />、<InlineMath math="0 \leq r \leq 2" />、<InlineMath math="r^2 \leq z \leq 4" /> と表される。<InlineMath math="dx\,dy\,dz = r\,dr\,d\theta\,dz" />（Proposition 10.4-1）より</p>
                        <BlockMath math="\begin{aligned} V &= \int_0^{2\pi}\int_0^2 (4 - r^2)\,r\,dr\,d\theta \\ &= 2\pi\Bigl[2r^2 - \frac{r^4}{4}\Bigr]_0^2 = 2\pi(8 - 4) = 8\pi \end{aligned}" />
                        <p className="mt-2">である（Example 10.4-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={7}>
                    <p>広義重積分 <InlineMath math="\displaystyle \iint_{\mathbb{R}^2} \frac{1}{(1 + x^2 + y^2)^2}\,dx\,dy" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>原点中心、半径 <InlineMath math="R" /> の円板 <InlineMath math="D_R" /> 上の積分を極座標で計算すると</p>
                        <BlockMath math="\begin{aligned} \int_0^{2\pi}\int_0^R \frac{r}{(1 + r^2)^2}\,dr\,d\theta &= 2\pi\Bigl[-\frac{1}{2(1 + r^2)}\Bigr]_0^R \\ &= \pi\left(1 - \frac{1}{1 + R^2}\right) \end{aligned}" />
                        <p className="mt-2">である。被積分関数は正なので、<InlineMath math="R \to \infty" /> の極限が広義重積分の値であり（Definition 10.5-1、Example 10.5-1）、値は <InlineMath math="\pi" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="10" number={8}>
                    <p><InlineMath math="s > 0" /> について <InlineMath math="\Gamma(s + 1) = s\Gamma(s)" /> が成り立つことを示せ。さらに、<InlineMath math="0" /> 以上の整数 <InlineMath math="n" /> について <InlineMath math="\Gamma(n + 1) = n!" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < \varepsilon < R" /> として部分積分を行うと</p>
                        <BlockMath math="\begin{aligned} \int_\varepsilon^R t^se^{-t}\,dt &= \bigl[-t^se^{-t}\bigr]_\varepsilon^R \\ &\quad + s\int_\varepsilon^R t^{s-1}e^{-t}\,dt \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="s > 0" /> より <InlineMath math="\varepsilon^se^{-\varepsilon} \to 0" />（<InlineMath math="\varepsilon \to 0+" />）であり、<InlineMath math="R^se^{-R} \to 0" />（<InlineMath math="R \to \infty" />）である。後者は、指数関数が任意のべきより速く増大することによる（Proposition 2.4-1 の繰り返し）。極限をとると <InlineMath math="\Gamma(s + 1) = s\Gamma(s)" /> を得る（Definition 10.5-3）。</p>
                        <p className="mt-2"><InlineMath math="\Gamma(1) = 1" />（問題 10.3）なので、帰納法により <InlineMath math="\Gamma(n + 1) = n\Gamma(n) = n \cdot (n - 1)! = n!" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={9}>
                    <p>ベータ関数の値 <InlineMath math="B\left(\frac{1}{2}, \frac{1}{2}\right)" /> を置換積分で計算し、ベータ関数とガンマ関数の関係を用いて <InlineMath math="\Gamma\left(\frac{1}{2}\right) = \sqrt{\pi}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle B\left(\frac{1}{2}, \frac{1}{2}\right) = \int_0^1 \frac{dt}{\sqrt{t(1 - t)}}" /> において <InlineMath math="t = \sin^2\theta" />（<InlineMath math="0 < \theta < \frac{\pi}{2}" />）とおくと、<InlineMath math="dt = 2\sin\theta\cos\theta\,d\theta" />、<InlineMath math="\sqrt{t(1 - t)} = \sin\theta\cos\theta" /> なので</p>
                        <BlockMath math="B\left(\frac{1}{2}, \frac{1}{2}\right) = \int_0^{\pi/2} 2\,d\theta = \pi" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">Theorem 10.5-1 と <InlineMath math="\Gamma(1) = 1" /> より、<InlineMath math="\Gamma\left(\frac{1}{2}\right)^2 = \Gamma(1)B\left(\frac{1}{2}, \frac{1}{2}\right) = \pi" /> である。<InlineMath math="\Gamma\left(\frac{1}{2}\right)" /> は正の関数の積分なので正であり、<InlineMath math="\Gamma\left(\frac{1}{2}\right) = \sqrt{\pi}" /> である。これはガウス積分（Theorem 10.3-2）と <InlineMath math="t = x^2" /> の置換から得られる値と一致する（Example 10.5-6）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={10}>
                    <p><InlineMath math="\alpha > 0" /> とし、<InlineMath math="D = \{(x, y) \mid 0 < x^2 + y^2 \leq 1\}" /> とする。広義重積分 <InlineMath math="\displaystyle \iint_D \frac{dx\,dy}{(x^2 + y^2)^{\alpha/2}}" /> は、<InlineMath math="\alpha < 2" /> のとき収束し、<InlineMath math="\alpha \geq 2" /> のとき発散することを示せ。</p>
                    <ExerciseSolution>
                        <p>被積分関数は原点で無限大に発散するので、<InlineMath math="D_\varepsilon = \{\varepsilon^2 \leq x^2 + y^2 \leq 1\}" /> 上の積分の <InlineMath math="\varepsilon \to 0+" /> の極限を考える（Definition 10.5-2）。極座標で</p>
                        <BlockMath math="\begin{aligned} &\iint_{D_\varepsilon} \frac{dx\,dy}{(x^2 + y^2)^{\alpha/2}} \\ &\quad = 2\pi\int_\varepsilon^1 r^{1 - \alpha}\,dr \end{aligned}" />
                        <p className="mt-2">である（Theorem 10.3-1）。</p>
                        <p className="mt-2"><InlineMath math="\alpha < 2" /> のとき：<InlineMath math="2\pi\Bigl[\frac{r^{2 - \alpha}}{2 - \alpha}\Bigr]_\varepsilon^1 = \frac{2\pi}{2 - \alpha}(1 - \varepsilon^{2 - \alpha}) \to \frac{2\pi}{2 - \alpha}" /> なので収束する。</p>
                        <p className="mt-2"><InlineMath math="\alpha = 2" /> のとき：<InlineMath math="\displaystyle 2\pi\int_\varepsilon^1 \frac{dr}{r} = -2\pi\ln\varepsilon \to \infty" /> なので発散する。</p>
                        <p className="mt-2"><InlineMath math="\alpha > 2" /> のとき：<InlineMath math="\frac{2\pi}{\alpha - 2}(\varepsilon^{2 - \alpha} - 1) \to \infty" /> なので発散する（Example 10.5-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
