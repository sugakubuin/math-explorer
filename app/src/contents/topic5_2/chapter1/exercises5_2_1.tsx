import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_2_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>区間 <InlineMath math="(-1, 1)" /> 上の関数 <InlineMath math="u(x) = x|x|" /> の弱微分が <InlineMath math="2|x|" /> であることを、弱微分の定義から確かめよ。（Definition 1.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi \in C_c^\infty(-1, 1)" /> とする。<InlineMath math="\varphi(\pm 1) = 0" /> なので、<InlineMath math="x < 0" /> と <InlineMath math="x > 0" /> に分けて部分積分すると、次を得る。</p>
                        <p><InlineMath math="\displaystyle \int_{-1}^0(-x^2)\varphi'\, dx = \bigl[-x^2\varphi\bigr]_{-1}^0 + \int_{-1}^02x\varphi\, dx = \int_{-1}^02x\varphi\, dx" /> であり、<InlineMath math="\displaystyle \int_0^1x^2\varphi'\, dx = \bigl[x^2\varphi\bigr]_0^1 - \int_0^12x\varphi\, dx = -\int_0^12x\varphi\, dx" /> である。<InlineMath math="u = x|x|" /> は <InlineMath math="x < 0" /> で <InlineMath math="-x^2" />、<InlineMath math="x > 0" /> で <InlineMath math="x^2" /> なので、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned}\int_{-1}^1x|x|\varphi'\, dx &= \int_{-1}^02x\varphi\, dx - \int_0^12x\varphi\, dx \\ &= -\int_{-1}^1 2|x|\varphi\, dx\end{aligned}" />
                        <p>弱微分の定義は <InlineMath math="\displaystyle \int u\varphi' = -\int v\varphi" /> なので、<InlineMath math="v = 2|x|" /> が弱微分である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>区間 <InlineMath math="(-1, 1)" /> 上の関数 <InlineMath math="u(x) = |x|^{1/2}" /> について、弱微分が存在することを認めて、<InlineMath math="u \in W^{1,p}(-1, 1)" /> となる <InlineMath math="p \in [1, \infty)" /> の範囲を求めよ。（Example 1.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u" /> は連続で、<InlineMath math="x \ne 0" /> で微分可能であり、<InlineMath math="u'(x) = \dfrac{1}{2}|x|^{-1/2}\operatorname{sgn}x" /> である。弱微分は、これに一致する。</p>
                        <p><InlineMath math="\displaystyle \int_{-1}^1|u'|^p\, dx = 2\cdot2^{-p}\int_0^1x^{-p/2}\, dx" /> は、<InlineMath math="\dfrac{p}{2} < 1" />、すなわち <InlineMath math="p < 2" /> のときに限り有限である。また、<InlineMath math="u \in L^p" /> はつねに成り立つ。したがって、<InlineMath math="u \in W^{1,p}(-1, 1)" /> となるのは、<InlineMath math="1 \le p < 2" /> のときである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>区間 <InlineMath math="(0, 1)" /> 上で、<InlineMath math="\displaystyle \|u\|^2 = \displaystyle \int_0^1(u^2 + u'^2)\, dx" /> を <InlineMath math="H^1" /> ノルムの 2 乗とする。<InlineMath math="u(x) = x" /> と <InlineMath math="v(x) = \sin\pi x" /> について、<InlineMath math="\|u\|^2" />、<InlineMath math="\|v\|^2" /> を求めよ。（Definition 1.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \|u\|^2 = \int_0^1(x^2 + 1)\, dx = \dfrac{1}{3} + 1 = \dfrac{4}{3}" /> である。</p>
                        <p><InlineMath math="\displaystyle \int_0^1\sin^2\pi x\, dx = \int_0^1\cos^2\pi x\, dx = \dfrac{1}{2}" /> なので、<InlineMath math="\|v\|^2 = \dfrac{1}{2} + \pi^2 \cdot \dfrac{1}{2} = \dfrac{1 + \pi^2}{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>区間 <InlineMath math="(0, 1)" /> 上の <InlineMath math="u \in H^1(0, 1)" />（絶対連続な代表元をとる）について、次の不等式を証明せよ。</p>
                    <BlockMath math="\max_{[0, 1]}|u|^2 \le \int_0^1(2u^2 + u'^2)\, dx" />
                    <ExerciseSolution>
                        <p><InlineMath math="x, y \in [0, 1]" /> に対し、<InlineMath math="\displaystyle u(x)^2 = u(y)^2 + 2\displaystyle \int_y^xuu'\, dt" /> である。<InlineMath math="|2uu'|" /> を <InlineMath math="[0, 1]" /> 全体で積分して、次を得る。</p>
                        <BlockMath math="\begin{aligned}u(x)^2 &\le u(y)^2 + 2\int_0^1|u||u'|\, dt \\ &\le u(y)^2 + \int_0^1(u^2 + u'^2)\, dt\end{aligned}" />
                        <p>これを <InlineMath math="y \in [0, 1]" /> について積分すると、<InlineMath math="\displaystyle u(x)^2 \le \displaystyle \int_0^1u^2\, dy + \int_0^1(u^2 + u'^2)\, dt = \int_0^1(2u^2 + u'^2)\, dt" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="u \in H_0^1(0, 1)" /> に対し、次の不等式を証明せよ。</p>
                    <BlockMath math="\int_0^1u^2\, dx \le \frac{1}{2}\int_0^1u'^2\, dx" />
                    <p>（最良の定数は <InlineMath math="1/\pi^2" /> である。Example 1.7-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u(0) = 0" /> で、<InlineMath math="u" /> は絶対連続なので、コーシー＝シュワルツの不等式から、次を得る。</p>
                        <BlockMath math="u(x)^2 = \left(\int_0^xu'\, dt\right)^2 \le x\int_0^xu'^2\, dt \le x\int_0^1u'^2\, dt" />
                        <p><InlineMath math="x" /> について <InlineMath math="[0, 1]" /> で積分して、<InlineMath math="\displaystyle \int_0^1u^2\, dx \le \dfrac{1}{2}\int_0^1u'^2\, dt" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>平面の単位円板 <InlineMath math="B = \{|x| < 1\}" /> 上の関数 <InlineMath math="u(x) = |x|^{-1/2}" /> について、<InlineMath math="u \in W^{1,p}(B)" /> となる <InlineMath math="p \in [1, \infty)" /> の範囲を求めよ。ただし、原点の近くで古典的な勾配が弱勾配になることを、半径 <InlineMath math="\varepsilon" /> の円の上の境界項が <InlineMath math="\varepsilon \to 0" /> で <InlineMath math="0" /> に近づくことで確かめること。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \ne 0" /> で <InlineMath math="\nabla u = -\dfrac{1}{2}|x|^{-5/2}x" />、<InlineMath math="|\nabla u| = \dfrac{1}{2}|x|^{-3/2}" /> である。<InlineMath math="\varphi \in C_c^\infty(B)" /> に対し、<InlineMath math="\{\varepsilon < |x| < 1\}" /> で部分積分すると、次を得る。</p>
                        <BlockMath math="\int_{|x| > \varepsilon}u\,\partial_i\varphi\, dx = -\int_{|x| > \varepsilon}\partial_iu\,\varphi\, dx - \int_{|x| = \varepsilon}u\varphi\,\nu_i\, dS" />
                        <p>境界項は、<InlineMath math="|u| = \varepsilon^{-1/2}" /> と周の長さ <InlineMath math="2\pi\varepsilon" /> から、大きさ <InlineMath math="\le 2\pi\varepsilon^{1/2}\sup|\varphi| \to 0" /> である。<InlineMath math="\nabla u \in L^1(B)" /> なので（下で確かめる）、<InlineMath math="\varepsilon \to 0" /> で、<InlineMath math="\nabla u" /> が弱勾配になる。</p>
                        <p><InlineMath math="\displaystyle \int_B|\nabla u|^p\, dx = 2\pi \cdot 2^{-p}\int_0^1r^{-3p/2 + 1}\, dr" /> は、<InlineMath math="-\dfrac{3p}{2} + 1 > -1" />、すなわち <InlineMath math="p < \dfrac{4}{3}" /> のときに限り有限である。<InlineMath math="u \in L^p" /> は、<InlineMath math="\displaystyle \int_0^1r^{-p/2 + 1}\, dr < \infty" />、すなわち <InlineMath math="p < 4" /> で成り立つ。したがって、<InlineMath math="u \in W^{1,p}(B)" /> となるのは、<InlineMath math="1 \le p < \dfrac{4}{3}" /> のときである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>単位正方形 <InlineMath math="\Omega = (0, 1)^2" /> 上で、<InlineMath math="u = x^2 + y^2" />、<InlineMath math="v = x" /> とする。グリーンの公式</p>
                    <p><InlineMath math="\displaystyle \int_\Omega\nabla u \cdot \nabla v\, dx = -\int_\Omega\Delta u\,v\, dx + \int_{\partial\Omega}\frac{\partial u}{\partial\nu}v\, dS" /></p>
                    <p>の両辺を計算して、一致することを確かめよ。（Proposition 1.6-1）</p>
                    <ExerciseSolution>
                        <p>左辺：<InlineMath math="\nabla u \cdot \nabla v = 2x" /> なので、<InlineMath math="\displaystyle \int_\Omega2x\, dxdy = 1" /> である。</p>
                        <p>右辺の第 1 項：<InlineMath math="\Delta u = 4" /> なので、<InlineMath math="\displaystyle -\displaystyle \int_\Omega4x\, dxdy = -2" /> である。</p>
                        <p>右辺の第 2 項：<InlineMath math="\partial u/\partial\nu" /> は、辺 <InlineMath math="x = 1" /> で <InlineMath math="2x = 2" />、辺 <InlineMath math="y = 1" /> で <InlineMath math="2y = 2" />、辺 <InlineMath math="x = 0" /> で <InlineMath math="-2x = 0" />、辺 <InlineMath math="y = 0" /> で <InlineMath math="-2y = 0" /> である。<InlineMath math="v = x" /> は、辺 <InlineMath math="x = 1" /> で <InlineMath math="1" />、辺 <InlineMath math="y = 1" /> で <InlineMath math="x" /> なので、積分は <InlineMath math="\displaystyle \int_0^12\, dy + \int_0^12x\, dx = 2 + 1 = 3" /> である。</p>
                        <p>よって、右辺 <InlineMath math="= -2 + 3 = 1" /> で、左辺と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を連結な開集合とし、<InlineMath math="u \in W^{1,p}(\Omega)" />（<InlineMath math="1 \le p < \infty" />）が、ほとんどいたるところ <InlineMath math="\nabla u = 0" /> をみたすとする。<InlineMath math="u" /> がほとんどいたるところ定数であることを証明せよ。（Lemma 1.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\rho_\varepsilon" /> を軟化子とし、<InlineMath math="\Omega_\varepsilon = \{x \in \Omega : \operatorname{dist}(x, \partial\Omega) > \varepsilon\}" /> 上で、<InlineMath math="u_\varepsilon = \rho_\varepsilon * u" /> を定める。<InlineMath math="u_\varepsilon \in C^\infty(\Omega_\varepsilon)" /> で、<InlineMath math="\nabla u_\varepsilon = \rho_\varepsilon * \nabla u = 0" /> である。</p>
                        <p><InlineMath math="x_0 \in \Omega" /> とし、<InlineMath math="B(x_0, 2r) \subset \Omega" /> となる <InlineMath math="r > 0" /> をとる。<InlineMath math="\varepsilon < r" /> では、<InlineMath math="B(x_0, r)" /> は連結で <InlineMath math="\Omega_\varepsilon" /> に含まれ、<InlineMath math="u_\varepsilon" /> はそこで定数 <InlineMath math="c_\varepsilon" /> である。<InlineMath math="\varepsilon \to 0" /> で、<InlineMath math="u_\varepsilon \to u" />（<InlineMath math="L^p(B(x_0, r))" />）なので、定数列 <InlineMath math="c_\varepsilon" /> は、<InlineMath math="L^p" /> で収束する。したがって、<InlineMath math="c_\varepsilon" /> は収束し、<InlineMath math="u" /> は <InlineMath math="B(x_0, r)" /> でほとんどいたるところ定数である。</p>
                        <p>こうして、<InlineMath math="u" /> は、各点の近くで定数となる。<InlineMath math="\Omega" /> は連結なので、これらの定数は、重なる球の間で一致し、<InlineMath math="u" /> は <InlineMath math="\Omega" /> 全体で定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="u \in C_c^1(0, 1)" /> に対し、次のハーディの不等式を証明せよ。</p>
                    <BlockMath math="\int_0^1\frac{u(x)^2}{x^2}\, dx \le 4\int_0^1u'(x)^2\, dx" />
                    <ExerciseSolution>
                        <p><InlineMath math="u" /> の台は、<InlineMath math="(0, 1)" /> のコンパクト部分集合に含まれるので、左辺は有限である。部分積分すると、境界項は <InlineMath math="0" /> なので、次を得る。</p>
                        <BlockMath math="\int_0^1\frac{u^2}{x^2}\, dx = \left[-\frac{u^2}{x}\right]_0^1 + \int_0^1\frac{2uu'}{x}\, dx = 2\int_0^1\frac{u}{x}u'\, dx" />
                        <p>コーシー＝シュワルツの不等式により、<InlineMath math="\displaystyle \int_0^1\frac{u^2}{x^2}\, dx \le 2\left(\int_0^1\frac{u^2}{x^2}\, dx\right)^{1/2}\left(\int_0^1u'^2\, dx\right)^{1/2}" /> を得る。左辺が有限なので、両辺を <InlineMath math="\left(\displaystyle \int u^2/x^2\right)^{1/2}" /> で割って（左辺が <InlineMath math="0" /> なら自明）、2 乗すると、<InlineMath math="\displaystyle \int_0^1\frac{u^2}{x^2}\, dx \le 4\int_0^1u'^2\, dx" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="(u_k)" /> を <InlineMath math="H^1(0, 1)" /> の有界列とする。部分列が、<InlineMath math="[0, 1]" /> 上で一様収束することを証明せよ。（Theorem 1.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle M = \sup_k\|u_k\|_{H^1}" /> とする。絶対連続な代表元をとると、<InlineMath math="x, y \in [0, 1]" /> に対し、コーシー＝シュワルツの不等式から、次を得る。</p>
                        <BlockMath math="\begin{aligned}|u_k(x) - u_k(y)| &= \left|\int_y^xu_k'\, dt\right| \\ &\le |x - y|^{1/2}\|u_k'\|_{L^2} \\ &\le M|x - y|^{1/2}\end{aligned}" />
                        <p>したがって、<InlineMath math="(u_k)" /> は同程度連続である。また、問題 1.4 の不等式により、<InlineMath math="\max|u_k|^2 \le 2M^2" /> なので、一様有界である。アスコリ＝アルツェラの定理により、一様収束する部分列が存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
