import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_14_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>正則曲面片 <InlineMath math="\sigma(u, v)" /> の第一基本形式の係数 <InlineMath math="E, F, G" /> を定義し、接ベクトル <InlineMath math="w = a\sigma_u + b\sigma_v" /> に対する <InlineMath math="\mathrm{I}(w)" /> を <InlineMath math="E, F, G" /> で表せ。また、計量行列 <InlineMath math="g" /> が満たす性質を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E = \langle \sigma_u, \sigma_u \rangle" />、<InlineMath math="F = \langle \sigma_u, \sigma_v \rangle" />、<InlineMath math="G = \langle \sigma_v, \sigma_v \rangle" /> で、</p>
                        <BlockMath math="\mathrm{I}(w) = \langle w, w \rangle = Ea^2 + 2Fab + Gb^2" />
                        <p>である（Definition 3.1-1）。計量行列 <InlineMath math="g = \begin{pmatrix} E & F \\ F & G \end{pmatrix}" /> は、<InlineMath math="E > 0" />、<InlineMath math="EG - F^2 = |\sigma_u \times \sigma_v|^2 > 0" /> を満たす正定値対称行列である（Proposition 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>曲面片 <InlineMath math="\sigma(u, v)" /> 上の曲線 <InlineMath math="\gamma(t) = \sigma(u(t), v(t))" />（<InlineMath math="a \le t \le b" />）の長さと、領域 <InlineMath math="D" /> に対応する曲面の面積を、<InlineMath math="E, F, G" /> を用いて表せ。</p>
                    <ExerciseSolution>
                        <p>曲線の長さは、</p>
                        <BlockMath math="L(\gamma) = \int_a^b\sqrt{E\,u'^2 + 2F\,u'v' + G\,v'^2}\,dt" />
                        <p>である（Theorem 3.2-1）。面積は、</p>
                        <BlockMath math="A(\sigma(D)) = \iint_D\sqrt{EG - F^2}\,du\,dv" />
                        <p>である（Definition 3.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>正則曲面の間の微分同相写像 <InlineMath math="f: S_1 \to S_2" /> が等長写像であることの定義を述べよ。また、同じパラメータ領域上の局所座標 <InlineMath math="\sigma_1, \sigma_2" /> に対して、<InlineMath math="f = \sigma_2 \circ \sigma_1^{-1}" /> が等長写像であるための条件を、<InlineMath math="E, F, G" /> を用いて述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="p \in S_1" /> と <InlineMath math="w \in T_pS_1" /> に対し <InlineMath math="|df_p(w)| = |w|" /> が成り立つとき、<InlineMath math="f" /> を等長写像という（Definition 3.3-1）。また、<InlineMath math="f = \sigma_2 \circ \sigma_1^{-1}" /> が等長写像であることは、パラメータ領域上で <InlineMath math="E_1 = E_2" />、<InlineMath math="F_1 = F_2" />、<InlineMath math="G_1 = G_2" /> が成り立つことと同値である（Theorem 3.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>円柱 <InlineMath math="\sigma(u, v) = (2\cos v,\ 2\sin v,\ u)" /> の第一基本形式の係数 <InlineMath math="E, F, G" /> を求めよ。また、この円柱上の曲線 <InlineMath math="u = t,\ v = t" />（<InlineMath math="0 \le t \le 2\pi" />）の長さを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma_u = (0, 0, 1)" />、<InlineMath math="\sigma_v = (-2\sin v, 2\cos v, 0)" /> であるから、</p>
                        <BlockMath math="E = 1, \quad F = 0, \quad G = 4" />
                        <p>である。曲線は <InlineMath math="u' = v' = 1" /> で、Theorem 3.2-1 により、</p>
                        <BlockMath math="L = \int_0^{2\pi}\sqrt{E + 2F + G}\,dt = \int_0^{2\pi}\sqrt{5}\,dt = 2\sqrt{5}\,\pi" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>半径 <InlineMath math="r" /> の球面のうち、極角 <InlineMath math="\theta" /> が <InlineMath math="\pi/3 \le \theta \le \pi/2" /> を満たす部分（球帯）の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p>球面座標 <InlineMath math="\sigma(\theta, \varphi)" /> では、<InlineMath math="E = r^2" />、<InlineMath math="F = 0" />、<InlineMath math="G = r^2\sin^2\theta" /> で、<InlineMath math="\sqrt{EG - F^2} = r^2\sin\theta" /> である（Example 3.1-1）。したがって、Definition 3.2-1 により、</p>
                        <BlockMath math="\begin{aligned} A &= \int_0^{2\pi}\!\!\int_{\pi/3}^{\pi/2} r^2\sin\theta\,d\theta\,d\varphi \\ &= 2\pi r^2\Bigl[-\cos\theta\Bigr]_{\pi/3}^{\pi/2} = \pi r^2 \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>円錐 <InlineMath math="\sigma_1(u, v) = (u\cos v,\ u\sin v,\ u)" />（<InlineMath math="u > 0" />）の <InlineMath math="E, F, G" /> を求めよ。また、平面の曲面片 <InlineMath math="\sigma_2(u, v) = \bigl(\sqrt{2}\,u\cos\tfrac{v}{\sqrt{2}},\ \sqrt{2}\,u\sin\tfrac{v}{\sqrt{2}},\ 0\bigr)" /> の <InlineMath math="E, F, G" /> を求め、<InlineMath math="f = \sigma_2 \circ \sigma_1^{-1}" /> が局所等長写像であることを示せ。</p>
                    <ExerciseSolution>
                        <p>円錐では、<InlineMath math="\sigma_{1,u} = (\cos v, \sin v, 1)" />、<InlineMath math="\sigma_{1,v} = (-u\sin v, u\cos v, 0)" /> で、</p>
                        <BlockMath math="E_1 = 2, \quad F_1 = 0, \quad G_1 = u^2" />
                        <p>である。平面の曲面片では、<InlineMath math="\sigma_{2,u} = \sqrt{2}(\cos\tfrac{v}{\sqrt{2}}, \sin\tfrac{v}{\sqrt{2}}, 0)" />、<InlineMath math="\sigma_{2,v} = u(-\sin\tfrac{v}{\sqrt{2}}, \cos\tfrac{v}{\sqrt{2}}, 0)" /> で、</p>
                        <BlockMath math="E_2 = 2, \quad F_2 = 0, \quad G_2 = u^2" />
                        <p>である。したがって <InlineMath math="E_1 = E_2" />、<InlineMath math="F_1 = F_2" />、<InlineMath math="G_1 = G_2" /> で、Theorem 3.3-1 により、<InlineMath math="f" /> は局所等長写像である。円錐を、母線に沿って切り開くと、平面の扇形になることを表している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>放物面 <InlineMath math="z = x^2 + y^2" /> のうち、<InlineMath math="x^2 + y^2 \le 1" /> の部分の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p>グラフ <InlineMath math="f(u, v) = u^2 + v^2" /> では、Example 3.1-2 により <InlineMath math="EG - F^2 = 1 + f_u^2 + f_v^2 = 1 + 4(u^2 + v^2)" /> である。<InlineMath math="D = \{u^2 + v^2 \le 1\}" /> に Definition 3.2-1 を適用し、極座標 <InlineMath math="(r, \theta)" /> に変数変換すると（Proposition 3.2-2）、</p>
                        <BlockMath math="\begin{aligned} A &= \int_0^{2\pi}\!\!\int_0^1\sqrt{1 + 4r^2}\;r\,dr\,d\theta \\ &= 2\pi\Bigl[\frac{(1 + 4r^2)^{3/2}}{12}\Bigr]_0^1 \end{aligned}" />
                        <p>である。これを計算すると、<InlineMath math="A = \dfrac{\pi}{6}(5\sqrt{5} - 1)" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>同じパラメータ領域 <InlineMath math="U" /> 上の 2 つの正則曲面片 <InlineMath math="\sigma_1, \sigma_2" /> の計量行列 <InlineMath math="g_1, g_2" /> が、ある正値関数 <InlineMath math="\lambda(u, v)" /> により <InlineMath math="g_2 = \lambda g_1" /> を満たすとする。このとき、<InlineMath math="f = \sigma_2 \circ \sigma_1^{-1}" /> は、曲面上の曲線のなす角を保つ（共形写像である）ことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p = \sigma_1(u_0, v_0)" /> で交わる 2 つの曲線の接ベクトルを、<InlineMath math="w_1 = a_1\sigma_{1,u} + b_1\sigma_{1,v}" />、<InlineMath math="w_2 = a_2\sigma_{1,u} + b_2\sigma_{1,v}" /> とする。<InlineMath math="f" /> の微分で、これらは <InlineMath math="df(w_i) = a_i\sigma_{2,u} + b_i\sigma_{2,v}" /> に写される。Proposition 3.2-1 により、<InlineMath math="S_1" /> でのなす角 <InlineMath math="\omega_1" /> について、<InlineMath math="g_1" /> に関する双線形形式を <InlineMath math="\langle\cdot, \cdot\rangle_1" /> と書くと、</p>
                        <BlockMath math="\cos\omega_1 = \frac{\langle w_1, w_2 \rangle_1}{\sqrt{\langle w_1, w_1 \rangle_1\langle w_2, w_2 \rangle_1}}" />
                        <p>である。<InlineMath math="S_2" /> でのなす角 <InlineMath math="\omega_2" /> は、同じ成分 <InlineMath math="(a_i, b_i)" /> と <InlineMath math="g_2 = \lambda g_1" /> を用いて、</p>
                        <BlockMath math="\cos\omega_2 = \frac{\lambda\langle w_1, w_2 \rangle_1}{\sqrt{\lambda\langle w_1, w_1 \rangle_1\cdot\lambda\langle w_2, w_2 \rangle_1}} = \cos\omega_1" />
                        <p>となる（<InlineMath math="\lambda > 0" /> が分子・分母で約分される）。<InlineMath math="\omega_1, \omega_2 \in [0, \pi]" /> であるから、<InlineMath math="\omega_1 = \omega_2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>回転面 <InlineMath math="\sigma(u, v) = (h(u)\cos v,\ h(u)\sin v,\ k(u))" />（<InlineMath math="h > 0" />）の、<InlineMath math="a \le u \le b" />、<InlineMath math="0 \le v \le 2\pi" /> の部分の面積は、</p>
                    <BlockMath math="A = 2\pi\int_a^b h(u)\sqrt{h'(u)^2 + k'(u)^2}\,du" />
                    <p>で与えられることを証明せよ。さらに、この公式を用いて、トーラスの面積 <InlineMath math="4\pi^2Rr" /> を導け。</p>
                    <ExerciseSolution>
                        <p>Example 3.1-2 により、<InlineMath math="E = h'^2 + k'^2" />、<InlineMath math="F = 0" />、<InlineMath math="G = h^2" /> であるから、<InlineMath math="\sqrt{EG - F^2} = h\sqrt{h'^2 + k'^2}" /> である。Definition 3.2-1 により、</p>
                        <BlockMath math="\begin{aligned} A &= \int_0^{2\pi}\!\!\int_a^b h\sqrt{h'^2 + k'^2}\,du\,dv \\ &= 2\pi\int_a^b h\sqrt{h'^2 + k'^2}\,du \end{aligned}" />
                        <p>を得る。トーラスは、<InlineMath math="h = R + r\cos u" />、<InlineMath math="k = r\sin u" /> で、<InlineMath math="h'^2 + k'^2 = r^2" /> であるから、<InlineMath math="0 \le u \le 2\pi" /> として、</p>
                        <BlockMath math="A = 2\pi\int_0^{2\pi}(R + r\cos u)\,r\,du = 2\pi\cdot 2\pi Rr = 4\pi^2Rr" />
                        <p>である（<InlineMath math="\cos u" /> の積分は <InlineMath math="0" />）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>円柱 <InlineMath math="\sigma(u, v) = (\cos v,\ \sin v,\ u)" /> 上の、パラメータ平面で <InlineMath math="(0, 0)" /> と <InlineMath math="(a, b)" /> を結ぶ曲線 <InlineMath math="\gamma(t) = \sigma(u(t), v(t))" />（<InlineMath math="0 \le t \le 1" />、<InlineMath math="C^1" /> 級）の長さは、<InlineMath math="\sqrt{a^2 + b^2}" /> 以上であることを証明せよ。また、等号を満たす曲線を 1 つ挙げよ。</p>
                    <ExerciseSolution>
                        <p>円柱では <InlineMath math="E = G = 1" />、<InlineMath math="F = 0" /> であるから、Theorem 3.2-1 により、</p>
                        <BlockMath math="\begin{aligned} L(\gamma) &= \int_0^1\sqrt{u'(t)^2 + v'(t)^2}\,dt \\ &= \int_0^1\bigl|(u'(t), v'(t))\bigr|\,dt \end{aligned}" />
                        <p>である。ベクトル値関数の積分について、<InlineMath math="\Bigl|\displaystyle\int_0^1 c(t)\,dt\Bigr| \le \int_0^1|c(t)|\,dt" /> が成り立つ（積分の三角不等式）から、<InlineMath math="c(t) = (u'(t), v'(t))" /> に適用して、</p>
                        <BlockMath math="\begin{aligned} L(\gamma) &\ge \Bigl|\Bigl(\int_0^1 u'\,dt,\ \int_0^1 v'\,dt\Bigr)\Bigr| \\ &= |(a, b)| = \sqrt{a^2 + b^2} \end{aligned}" />
                        <p>を得る。等号は、直線 <InlineMath math="u = at" />、<InlineMath math="v = bt" /> で成り立つ（このとき <InlineMath math="L = \displaystyle\int_0^1\sqrt{a^2 + b^2}\,dt = \sqrt{a^2 + b^2}" />）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
