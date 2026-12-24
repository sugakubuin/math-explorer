import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_3_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>区間 <InlineMath math="(0, 1)" /> 上の問題 <InlineMath math="-(|u'|^2u')' = 1" />、<InlineMath math="u(0) = u(1) = 0" />（<InlineMath math="p = 4" /> の <InlineMath math="p" />-ラプラシアン）の解が、<InlineMath math="u(x) = \dfrac{3}{4}\left(2^{-4/3} - \left|x - \dfrac{1}{2}\right|^{4/3}\right)" /> であることを確かめ、<InlineMath math="u\left(\dfrac{1}{2}\right)" /> と <InlineMath math="u\left(\dfrac{1}{4}\right)" /> を小数第 4 位まで求めよ。（Example 5.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < x < \dfrac{1}{2}" /> では、<InlineMath math="u'(x) = \dfrac{3}{4}\cdot\dfrac{4}{3}\left(\dfrac{1}{2} - x\right)^{1/3} = \left(\dfrac{1}{2} - x\right)^{1/3}" /> である。これより、<InlineMath math="|u'|^2u' = u'^3 = \dfrac{1}{2} - x" /> である。<InlineMath math="\dfrac{1}{2} < x < 1" /> でも同様に、<InlineMath math="|u'|^2u' = \dfrac{1}{2} - x" /> となる。したがって、全体で <InlineMath math="|u'|^2u' = \dfrac{1}{2} - x" /> であり、その微分は <InlineMath math="-1" /> なので、<InlineMath math="-(|u'|^2u')' = 1" /> が成り立つ。</p>
                        <p><InlineMath math="u(0) = \dfrac{3}{4}\left(2^{-4/3} - 2^{-4/3}\right) = 0" /> であり、対称性から <InlineMath math="u(1) = 0" /> である。</p>
                        <p>数値は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned}u\left(\frac{1}{2}\right) &= \frac{3}{4}\cdot2^{-4/3} \approx 0.2976 \\ u\left(\frac{1}{4}\right) &= \frac{3}{4}\left(2^{-4/3} - 4^{-4/3}\right) \approx 0.1795\end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="\varphi(t) = t^3 + t" /> について、<InlineMath math="p = 4" /> として、次の 3 条件を満たす定数があることを示せ。<InlineMath math="\varphi" /> は連続で狭義単調増加であり、<InlineMath math="|\varphi(t)| \le C(1 + |t|^3)" />、<InlineMath math="\varphi(t)t \ge c|t|^4 - C_0" /> が成り立つ。（Theorem 5.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi'(t) = 3t^2 + 1 > 0" /> なので、<InlineMath math="\varphi" /> は連続で、狭義単調増加である。</p>
                        <p><InlineMath math="|t| \le 1" /> ならば <InlineMath math="|t| \le 1" />、<InlineMath math="|t| > 1" /> ならば <InlineMath math="|t| \le |t|^3" /> なので、つねに <InlineMath math="|t| \le 1 + |t|^3" /> である。したがって、<InlineMath math="|\varphi(t)| \le |t|^3 + |t| \le 1 + 2|t|^3 \le 2(1 + |t|^3)" /> となり、<InlineMath math="C = 2" /> で成り立つ。</p>
                        <p><InlineMath math="\varphi(t)t = t^4 + t^2 \ge t^4 = |t|^4" /> なので、<InlineMath math="c = 1" />、<InlineMath math="C_0 = 0" /> で成り立つ。</p>
                        <p>したがって、任意の <InlineMath math="f \in (W_0^{1, 4}(0, 1))^*" /> に対し、<InlineMath math="\displaystyle \int_0^1(u'^3 + u')v'\, dx = \langle f, v\rangle" /> は、ただ 1 つの解をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="\mathbb{R}" /> 上の関数 <InlineMath math="A(x) = 2x + \dfrac{1}{2}\sin x" /> について、<InlineMath math="\langle Au - Av, u - v\rangle \ge m|u - v|^2" /> と <InlineMath math="|Au - Av| \le L|u - v|" /> の定数 <InlineMath math="m" />、<InlineMath math="L" /> を求めよ。<InlineMath math="f = 1" />、<InlineMath math="t = m/L^2" /> として、<InlineMath math="u_0 = 0" /> から反復 <InlineMath math="u_{k+1} = u_k - t(Au_k - f)" /> の <InlineMath math="u_1" />、<InlineMath math="u_2" /> と、縮小率 <InlineMath math="q" /> を求めよ。（Theorem 5.1-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A'(x) = 2 + \dfrac{1}{2}\cos x \in \left[\dfrac{3}{2}, \dfrac{5}{2}\right]" /> なので、平均値の定理から、<InlineMath math="m = \dfrac{3}{2}" />、<InlineMath math="L = \dfrac{5}{2}" /> である。</p>
                        <p><InlineMath math="t = \dfrac{m}{L^2} = \dfrac{3/2}{25/4} = 0.24" /> であり、縮小率は <InlineMath math="q = \sqrt{1 - \dfrac{m^2}{L^2}} = \sqrt{1 - 0.36} = 0.8" /> である。</p>
                        <p><InlineMath math="u_1 = 0 - 0.24(A(0) - 1) = 0.24" /> である。<InlineMath math="A(0.24) = 0.48 + 0.5\sin 0.24 \approx 0.59883" /> なので、<InlineMath math="u_2 = 0.24 - 0.24(0.59883 - 1) \approx 0.33628" /> である。方程式 <InlineMath math="A(x) = 1" /> の解は <InlineMath math="x^* \approx 0.40215" /> であり、誤差は <InlineMath math="0.16215" /> から <InlineMath math="0.06587" /> に減る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>障害物問題 <InlineMath math="K = \{v \in H_0^1(0, 1) : v \ge \psi\}" />、<InlineMath math="\psi(x) = 3 - 16\left(x - \dfrac{1}{2}\right)^2" /> で、<InlineMath math="f = 0" /> の変分不等式の解 <InlineMath math="u" /> を求めよ。接触集合 <InlineMath math="\{u = \psi\}" />、相補性条件の測度 <InlineMath math="\mu = -u''" /> の接触集合上の値、エネルギー <InlineMath math="\displaystyle J(u) = \dfrac{1}{2}\displaystyle \int_0^1u'^2\, dx" /> を求めよ。（Example 5.2-2、Theorem 5.2-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\psi(0) = \psi(1) = -1 \le 0" /> なので、<InlineMath math="K" /> は空でない。対称性から、接触集合は <InlineMath math="\left[\dfrac{1}{2} - a, \dfrac{1}{2} + a\right]" /> とおける。その外では <InlineMath math="u'' = 0" /> で、<InlineMath math="u" /> は直線である。原点を通る直線が <InlineMath math="x_1 = \dfrac{1}{2} - a" /> で <InlineMath math="\psi" /> に接する条件は、<InlineMath math="\psi(x_1) = x_1\psi'(x_1)" /> である。</p>
                        <p><InlineMath math="\psi(x_1) = 3 - 16a^2" />、<InlineMath math="\psi'(x_1) = 32a" /> なので、<InlineMath math="3 - 16a^2 = \left(\dfrac{1}{2} - a\right)32a = 16a - 32a^2" /> である。整理して、<InlineMath math="16a^2 - 16a + 3 = 0" /> となり、<InlineMath math="a = \dfrac{1}{4}" /> または <InlineMath math="\dfrac{3}{4}" /> である。<InlineMath math="a < \dfrac{1}{2}" /> から <InlineMath math="a = \dfrac{1}{4}" /> である。</p>
                        <p>したがって、接触集合は <InlineMath math="\left[\dfrac{1}{4}, \dfrac{3}{4}\right]" /> で、直線の傾きは <InlineMath math="\psi'\left(\dfrac{1}{4}\right) = 8" /> である。解は、<InlineMath math="0 \le x \le \dfrac{1}{4}" /> で <InlineMath math="u = 8x" />、接触集合で <InlineMath math="u = \psi" />（<InlineMath math="u\left(\dfrac{1}{2}\right) = 3" />）、<InlineMath math="\dfrac{3}{4} \le x \le 1" /> で <InlineMath math="u = 8(1 - x)" /> である。</p>
                        <p>接触集合上で、<InlineMath math="\mu = -u'' = -\psi'' = 32 > 0" /> である。エネルギーは、次のとおりである。</p>
                        <BlockMath math="\begin{aligned}J(u) &= \frac{1}{2}\left(2\int_0^{1/4}64\, dx + \int_{1/4}^{3/4}1024\left(x - \frac{1}{2}\right)^2dx\right) \\ &= \frac{1}{2}\left(32 + \frac{32}{3}\right) = \frac{64}{3}\end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="H = \mathbb{R}^2" />、<InlineMath math="K = \{v : v_1 \ge 0,\ v_2 \ge 0\}" />、<InlineMath math="a(u, v) = \langle Au, v\rangle" />（<InlineMath math="A = \begin{pmatrix}3 & 1 \\ 1 & 2\end{pmatrix}" />）、<InlineMath math="f = (-1, 2)" /> の変分不等式の解を、相補性条件 <InlineMath math="u \ge 0" />、<InlineMath math="Au - f \ge 0" />、<InlineMath math="\langle u, Au - f\rangle = 0" /> から求めよ。また、その解が変分不等式を満たすことを確かめよ。（Example 5.2-1、Theorem 5.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^{-1}f = \dfrac{1}{5}\begin{pmatrix}2 & -1 \\ -1 & 3\end{pmatrix}\begin{pmatrix}-1 \\ 2\end{pmatrix} = \left(-\dfrac{4}{5}, \dfrac{7}{5}\right)" /> の第 1 成分は負なので、<InlineMath math="K" /> の外にある。<InlineMath math="u_1 = 0" />、<InlineMath math="u_2 > 0" /> とおくと、<InlineMath math="(Au - f)_2 = u_1 + 2u_2 - 2 = 0" /> から <InlineMath math="u_2 = 1" /> である。このとき、<InlineMath math="(Au - f)_1 = 3u_1 + u_2 + 1 = 2 \ge 0" /> である。</p>
                        <p>したがって、<InlineMath math="u = (0, 1)" /> は、<InlineMath math="u \ge 0" />、<InlineMath math="Au - f = (2, 0) \ge 0" />、<InlineMath math="\langle u, Au - f\rangle = 0" /> を満たす。<InlineMath math="A" /> は正定値（<InlineMath math="a(v, v) = 3v_1^2 + 2v_1v_2 + 2v_2^2 > 0" />）なので、スタンパッキアの定理から、解は一意で、これが解である。</p>
                        <p>実際、<InlineMath math="v \in K" /> とすると、<InlineMath math="a(u, v - u) - \langle f, v - u\rangle = \langle Au - f, v - u\rangle = \langle Au - f, v\rangle - \langle Au - f, u\rangle = 2v_1 \ge 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="-u'' = 12u(1 - u^2)" />、<InlineMath math="u(0) = u(1) = 0" /> について、<InlineMath math="\alpha = 0.4\sin\pi x" /> が下解、<InlineMath math="\beta = 1" /> が上解であることを確かめ、<InlineMath math="0.4\sin\pi x \le u \le 1" /> の解の存在を示せ。また、<InlineMath math="\lambda = 9" />（<InlineMath math="\lambda \le \pi^2" />）の同じ形の問題 <InlineMath math="-u'' = 9u(1 - u^2)" /> には、<InlineMath math="0 < u" /> の解が存在しない理由を述べよ。（Theorem 5.3-1、Proposition 5.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\beta = 1" /> は、<InlineMath math="-\beta'' = 0 = 12\cdot1\cdot(1 - 1)" /> であり、<InlineMath math="\beta(0) = \beta(1) = 1 \ge 0" /> なので、上解である。<InlineMath math="\alpha = 0.4\sin\pi x" /> は、<InlineMath math="-\alpha'' = 0.4\pi^2\sin\pi x" /> で、<InlineMath math="12\alpha(1 - \alpha^2) = 12\cdot0.4\sin\pi x(1 - 0.16\sin^2\pi x) \ge 12\cdot0.4\sin\pi x\cdot0.84" /> である。係数を比べると、<InlineMath math="12\cdot0.84 = 10.08 \ge \pi^2 \approx 9.8696" /> なので、<InlineMath math="-\alpha'' \le f(x, \alpha)" /> である。<InlineMath math="\alpha(0) = \alpha(1) = 0" /> で、<InlineMath math="\alpha \le 1 = \beta" /> である。</p>
                        <p>したがって、上下解の方法から、<InlineMath math="0.4\sin\pi x \le u \le 1" /> を満たす解が存在する。</p>
                        <p><InlineMath math="\lambda = 9 \le \pi^2" /> のとき、Proposition 5.3-1 により、解は <InlineMath math="u = 0" /> のみである。<InlineMath math="u > 0" /> の解があるとすると、方程式に <InlineMath math="\sin\pi x" /> をかけて積分した等式 <InlineMath math="(\pi^2 - 9)\displaystyle \int u\sin\pi x\, dx = -9\int u^3\sin\pi x\, dx" /> で、左辺は <InlineMath math="\ge 0" />、右辺は <InlineMath math="< 0" /> となり、矛盾する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="-u'' = 15u(1 - u^2)" />、<InlineMath math="u(0) = u(1) = 0" /> の上解 <InlineMath math="\beta = 1" />、下解 <InlineMath math="\alpha = 0" /> に単調反復法を適用する。<InlineMath math="f(s, t)" /> の単調性の定数 <InlineMath math="M" /> を求め、<InlineMath math="v_0 = \beta = 1" /> から <InlineMath math="v_1" /> を求めよ。また、<InlineMath math="v_1\left(\dfrac{1}{2}\right)" /> を小数第 4 位まで求めよ。（Theorem 5.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(u) = 15u(1 - u^2)" /> の導関数は <InlineMath math="f'(u) = 15(1 - 3u^2)" /> で、<InlineMath math="0 \le u \le 1" /> では <InlineMath math="f' \ge -30" /> である。したがって、<InlineMath math="0 \le s \le t \le 1" /> のとき、<InlineMath math="f(t) - f(s) \ge -30(t - s)" /> なので、<InlineMath math="M = 30" /> とできる。</p>
                        <p><InlineMath math="v_1" /> は、<InlineMath math="-v_1'' + 30v_1 = f(1) + 30\cdot1 = 30" />、<InlineMath math="v_1(0) = v_1(1) = 0" /> の解である。特解は定数 <InlineMath math="1" /> で、境界条件を満たす解は、次のとおりである。</p>
                        <BlockMath math="v_1(x) = 1 - \frac{\cosh\bigl(\sqrt{30}(x - \tfrac{1}{2})\bigr)}{\cosh(\sqrt{30}/2)}" />
                        <p><InlineMath math="x = \dfrac{1}{2}" /> では、<InlineMath math="\sqrt{30}/2 \approx 2.7386" /> なので、<InlineMath math="v_1\left(\dfrac{1}{2}\right) = 1 - \dfrac{1}{\cosh 2.7386} \approx 0.8712" /> である。これは、上解 <InlineMath math="1" /> より小さく、最大解（<InlineMath math="u\left(\dfrac{1}{2}\right) \approx 0.6683" />）より大きい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="A : X \to X^*" /> を、ある <InlineMath math="m > 0" /> について、すべての <InlineMath math="u, v \in X" /> で <InlineMath math="\langle Au - Av, u - v\rangle \ge m\|u - v\|^2" /> を満たすものとする。<InlineMath math="Au = f" />、<InlineMath math="Av = g" /> ならば、<InlineMath math="\|u - v\| \le \dfrac{1}{m}\|f - g\|_{X^*}" /> が成り立つことを証明せよ。特に、<InlineMath math="Au = f" /> の解は一意である。（Theorem 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Au - Av = f - g" /> なので、強い単調性から、次を得る。</p>
                        <BlockMath math="\begin{aligned}m\|u - v\|^2 &\le \langle Au - Av, u - v\rangle \\ &= \langle f - g, u - v\rangle \\ &\le \|f - g\|_{X^*}\|u - v\|\end{aligned}" />
                        <p><InlineMath math="u \ne v" /> ならば、両辺を <InlineMath math="\|u - v\|" /> で割って、<InlineMath math="m\|u - v\| \le \|f - g\|_{X^*}" /> を得る。<InlineMath math="u = v" /> のときは、自明である。</p>
                        <p><InlineMath math="f = g" /> とすると、<InlineMath math="\|u - v\| \le 0" /> なので <InlineMath math="u = v" /> であり、解は一意である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="H" /> を実ヒルベルト空間、<InlineMath math="K \subset H" /> を空でない閉凸集合、<InlineMath math="a" /> を有界で強圧的（<InlineMath math="a(v, v) \ge m\|v\|^2" />）な双線形形式とする。<InlineMath math="u_1, u_2 \in K" /> が、それぞれ <InlineMath math="f_1, f_2 \in H^*" /> に対する変分不等式の解であるとき、<InlineMath math="\|u_1 - u_2\| \le \dfrac{1}{m}\|f_1 - f_2\|_{H^*}" /> が成り立つことを証明せよ。（Theorem 5.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u_1" /> の変分不等式に <InlineMath math="v = u_2" /> を、<InlineMath math="u_2" /> の変分不等式に <InlineMath math="v = u_1" /> を代入する。</p>
                        <BlockMath math="\begin{aligned}a(u_1, u_2 - u_1) &\ge \langle f_1, u_2 - u_1\rangle \\ a(u_2, u_1 - u_2) &\ge \langle f_2, u_1 - u_2\rangle\end{aligned}" />
                        <p>2 式を足すと、<InlineMath math="-a(u_1 - u_2, u_1 - u_2) \ge \langle f_1 - f_2, u_2 - u_1\rangle" />、すなわち次を得る。</p>
                        <BlockMath math="a(u_1 - u_2, u_1 - u_2) \le \langle f_1 - f_2, u_1 - u_2\rangle" />
                        <p>強圧性から、左辺は <InlineMath math="m\|u_1 - u_2\|^2" /> 以上で、右辺は <InlineMath math="\|f_1 - f_2\|_{H^*}\|u_1 - u_2\|" /> 以下である。<InlineMath math="u_1 \ne u_2" /> なら <InlineMath math="\|u_1 - u_2\|" /> で割って、<InlineMath math="m\|u_1 - u_2\| \le \|f_1 - f_2\|_{H^*}" /> を得る。<InlineMath math="u_1 = u_2" /> なら自明である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="f : [0, 1] \times \mathbb{R} \to \mathbb{R}" /> を連続で、各 <InlineMath math="x" /> について <InlineMath math="s \mapsto f(x, s)" /> が非増加（<InlineMath math="s \le t" /> ならば <InlineMath math="f(x, s) \ge f(x, t)" />）であるとする。このとき、<InlineMath math="-u'' = f(x, u)" />、<InlineMath math="u(0) = u(1) = 0" /> の解は、高々 1 つであることを証明せよ。（Theorem 5.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u, v \in C^2[0, 1]" /> をどちらも解とし、<InlineMath math="w = u - v" /> とおく。<InlineMath math="w(0) = w(1) = 0" /> で、<InlineMath math="-w'' = f(x, u) - f(x, v)" /> である。</p>
                        <p>この式に <InlineMath math="w" /> をかけて <InlineMath math="[0, 1]" /> で積分し、<InlineMath math="w(0) = w(1) = 0" /> を使って部分積分すると、次を得る。</p>
                        <BlockMath math="\int_0^1w'^2\, dx = \int_0^1\bigl(f(x, u) - f(x, v)\bigr)w\, dx" />
                        <p><InlineMath math="f" /> が非増加なので、<InlineMath math="u \ge v" /> のとき <InlineMath math="f(x, u) - f(x, v) \le 0" /> で、<InlineMath math="w \ge 0" /> なので積は <InlineMath math="\le 0" /> である。<InlineMath math="u \le v" /> のときも、<InlineMath math="f(x, u) - f(x, v) \ge 0" /> で、<InlineMath math="w \le 0" /> なので積は <InlineMath math="\le 0" /> である。よって、右辺は <InlineMath math="\le 0" /> であり、<InlineMath math="\displaystyle \int_0^1w'^2\, dx \le 0" /> である。</p>
                        <p>したがって、<InlineMath math="w' \equiv 0" /> であり、<InlineMath math="w(0) = 0" /> から <InlineMath math="w \equiv 0" /> となる。すなわち、<InlineMath math="u = v" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
