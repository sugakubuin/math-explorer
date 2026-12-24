import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_3_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>常微分方程式 <InlineMath math="u' = -u^3" /> の初期値 <InlineMath math="u(0) = 2" /> の解と、初期値 <InlineMath math="v(0) = 1" /> の解を求め、時刻 <InlineMath math="t = 1" /> での値 <InlineMath math="u(1)" />、<InlineMath math="v(1)" /> と差 <InlineMath math="|u(1) - v(1)|" /> を求めよ。この差が初期値の差 <InlineMath math="1" /> 以下であることを、単調作用素の縮小性（Theorem 6.1-1）と結びつけて説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u' = -u^3" /> は変数分離形で、<InlineMath math="\dfrac{d}{dt}u^{-2} = -2u^{-3}u' = 2" /> なので、<InlineMath math="u^{-2} = u_0^{-2} + 2t" /> である。<InlineMath math="u_0 = 2" /> では <InlineMath math="u(t) = \left(\dfrac{1}{4} + 2t\right)^{-1/2}" /> で、<InlineMath math="u(1) = \left(\dfrac{9}{4}\right)^{-1/2} = \dfrac{2}{3}" /> である。<InlineMath math="v_0 = 1" /> では <InlineMath math="v(t) = (1 + 2t)^{-1/2}" /> で、<InlineMath math="v(1) = 3^{-1/2} \approx 0.5774" /> である。</p>
                        <p>したがって、<InlineMath math="|u(1) - v(1)| \approx 0.6667 - 0.5774 = 0.0893" /> で、初期値の差 <InlineMath math="1" /> より小さい。</p>
                        <p><InlineMath math="A(x) = x^3" /> は単調（<InlineMath math="(x^3 - y^3)(x - y) \ge 0" />）なので、<InlineMath math="u' = -Au" /> の解は、<InlineMath math="\dfrac{d}{dt}\dfrac{1}{2}|u - v|^2 = -(u^3 - v^3)(u - v) \le 0" /> により、<InlineMath math="|u(t) - v(t)|" /> が非増加になる。これが、単調作用素が生成する半群の縮小性であり、上の結果と合っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="A(x) = x^3" /> とする。ヨシダ近似 <InlineMath math="A_\lambda = \dfrac{1}{\lambda}(I - J_\lambda)" />（<InlineMath math="J_\lambda = (I + \lambda A)^{-1}" />）について、<InlineMath math="\lambda = \dfrac{1}{4}" /> のとき、<InlineMath math="J_\lambda(2)" /> と <InlineMath math="A_\lambda(2)" /> を小数第 4 位まで求めよ。また、<InlineMath math="A_\lambda(x) = A(J_\lambda x)" /> が成り立つことを確かめ、<InlineMath math="0 \le A_\lambda(2) \le A(2)" /> を示せ。（Lemma 6.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = J_\lambda(2)" /> は、<InlineMath math="y + \dfrac{1}{4}y^3 = 2" /> の解である。左辺は <InlineMath math="y" /> について狭義単調増加なので、解はただ 1 つで、数値的に <InlineMath math="y \approx 1.3647" /> である。実際、<InlineMath math="1.3647 + \dfrac{1}{4}\cdot1.3647^3 \approx 1.3647 + 0.6353 = 2.0000" /> である。</p>
                        <p><InlineMath math="A_\lambda(2) = \dfrac{2 - y}{1/4} = 4(2 - 1.3647) \approx 2.5414" /> である。一方、<InlineMath math="y + \lambda y^3 = x" /> から <InlineMath math="\dfrac{x - y}{\lambda} = y^3 = A(y)" /> なので、<InlineMath math="A_\lambda(x) = A(J_\lambda x)" /> である。実際、<InlineMath math="1.3647^3 \approx 2.5414" /> で、上の値と一致する。</p>
                        <p><InlineMath math="0 \le J_\lambda(2) \le 2" /> なので、<InlineMath math="0 \le A_\lambda(2) = A(J_\lambda(2)) \le A(2) = 8" /> である。実際、<InlineMath math="A_\lambda(2) \approx 2.5414 < 8" /> であり、<InlineMath math="\lambda \to 0" /> で <InlineMath math="A_\lambda(2) \to A(2)" /> に近づく。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>区間 <InlineMath math="(0, 1)" /> 上の方程式 <InlineMath math="u_t = u_{xx} + |u|" />、<InlineMath math="u(0, t) = u(1, t) = 0" />、初期値 <InlineMath math="u(x, 0) = \sqrt{2}\sin\pi x" /> の解が、<InlineMath math="u(x, t) = e^{-(\pi^2 - 1)t}\sqrt{2}\sin\pi x" /> であることを確かめ、<InlineMath math="t = 0.1" /> での <InlineMath math="L^2" /> ノルム <InlineMath math="\|u(\cdot, t)\|_{L^2}" /> を求めよ。（Example 6.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \le x \le 1" /> で <InlineMath math="\sin\pi x \ge 0" /> なので、<InlineMath math="u \ge 0" /> であり、<InlineMath math="|u| = u" /> である。<InlineMath math="u_t = -(\pi^2 - 1)u" />、<InlineMath math="u_{xx} = -\pi^2u" /> なので、<InlineMath math="u_{xx} + |u| = -\pi^2u + u = -(\pi^2 - 1)u = u_t" /> が成り立つ。境界条件 <InlineMath math="u(0, t) = u(1, t) = 0" /> と初期値も満たす。</p>
                        <p><InlineMath math="\displaystyle \int_0^1 2\sin^2\pi x\, dx = 1" /> なので、<InlineMath math="\|u(\cdot, t)\|_{L^2} = e^{-(\pi^2 - 1)t}" /> である。<InlineMath math="t = 0.1" /> では、<InlineMath math="e^{-0.88696} \approx 0.4119" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>区間 <InlineMath math="(0, 1)" /> 上の方程式 <InlineMath math="u_t = u_{xx} - u^3" />、<InlineMath math="u(0, t) = u(1, t) = 0" />、<InlineMath math="u(x, 0) = \sqrt{2}\sin\pi x" /> の十分なめらかな解について、エネルギー不等式 <InlineMath math="\|u(t)\|_{L^2}^2 \le e^{-2\pi^2t}\|u_0\|_{L^2}^2" /> を示せ。また、<InlineMath math="\displaystyle \int_0^T\!\!\int_0^1u_x^2\, dx\, dt \le \dfrac{1}{2}" /> を示せ。（Theorem 6.2-1）</p>
                    <ExerciseSolution>
                        <p>方程式に <InlineMath math="u" /> をかけて <InlineMath math="x" /> で積分し、部分積分すると、次を得る。</p>
                        <BlockMath math="\frac{1}{2}\frac{d}{dt}\int_0^1u^2\, dx = -\int_0^1u_x^2\, dx - \int_0^1u^4\, dx" />
                        <p>右辺の第 2 項は <InlineMath math="\le 0" /> である。<InlineMath math="H_0^1(0, 1)" /> のポアンカレ不等式（最良の定数 <InlineMath math="\pi^2" />）から、<InlineMath math="\displaystyle \int u_x^2 \ge \pi^2\int u^2" /> なので、<InlineMath math="\dfrac{d}{dt}\displaystyle \int u^2 \le -2\pi^2\int u^2" /> である。グロンウォールの不等式から、<InlineMath math="\|u(t)\|^2 \le e^{-2\pi^2t}\|u_0\|^2" /> を得る。<InlineMath math="\|u_0\|^2 = 1" /> で、<InlineMath math="t = 0.1" /> では、<InlineMath math="e^{-1.9739} \approx 0.1389" /> である。</p>
                        <p>上の等式を <InlineMath math="[0, T]" /> で積分すると、<InlineMath math="\displaystyle \dfrac{1}{2}\|u(T)\|^2 + \displaystyle \int_0^T\!\!\int_0^1u_x^2\, dx\, dt + \int_0^T\!\!\int_0^1u^4\, dx\, dt = \dfrac{1}{2}\|u_0\|^2 = \dfrac{1}{2}" /> である。左辺の第 1 項と第 3 項は <InlineMath math="\ge 0" /> なので、<InlineMath math="\displaystyle \int_0^T\!\!\int u_x^2 \le \dfrac{1}{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="u'' + u^3 = 0" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u'(0) = 1" /> の解が、すべての <InlineMath math="t \in \mathbb{R}" /> で存在することを、エネルギー <InlineMath math="E = \dfrac{1}{2}u'^2 + \dfrac{1}{4}u^4" /> を使って示し、<InlineMath math="|u| \le 2^{1/4} \approx 1.1892" /> と <InlineMath math="|u'| \le 1" /> を示せ。（Theorem 6.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E' = u'u'' + u^3u' = u'(u'' + u^3) = 0" /> なので、<InlineMath math="E" /> は一定で、<InlineMath math="E = E(0) = \dfrac{1}{2}" /> である。</p>
                        <p><InlineMath math="\dfrac{1}{2}u'^2 \le E = \dfrac{1}{2}" /> から <InlineMath math="|u'| \le 1" />、<InlineMath math="\dfrac{1}{4}u^4 \le \dfrac{1}{2}" /> から <InlineMath math="|u| \le 2^{1/4}" /> である。</p>
                        <p>解は有界で、<InlineMath math="(u, u')" /> は有界集合の中にとどまるので、延長原理から、有限時間で爆発せず、すべての時刻で存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="u'' = 2u^3" />、<InlineMath math="u(0) = 1" />、<InlineMath math="u'(0) = 1" /> の解が <InlineMath math="u(t) = \dfrac{1}{1 - t}" /> であることを確かめ、爆発時刻を求めよ。また、エネルギー <InlineMath math="E = \dfrac{1}{2}u'^2 - \dfrac{1}{2}u^4" /> が保存されることを確かめ、保存則があるにもかかわらず爆発することを述べよ。（Example 6.3-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = (1 - t)^{-1}" /> から <InlineMath math="u' = (1 - t)^{-2}" />、<InlineMath math="u'' = 2(1 - t)^{-3} = 2u^3" /> である。<InlineMath math="u(0) = 1" />、<InlineMath math="u'(0) = 1" /> も満たす。<InlineMath math="t \to 1^-" /> で <InlineMath math="u \to \infty" /> なので、爆発時刻は <InlineMath math="t = 1" /> である。</p>
                        <p><InlineMath math="E = \dfrac{1}{2}(1 - t)^{-4} - \dfrac{1}{2}(1 - t)^{-4} = 0" /> で、一定である（<InlineMath math="E' = u'(u'' - 2u^3) = 0" />）。</p>
                        <p>エネルギーが保存されても、ポテンシャル <InlineMath math="-\dfrac{1}{2}u^4" /> が下に有界でないため、<InlineMath math="|u|" /> と <InlineMath math="|u'|" /> を同時に抑える評価が得られず、爆発を妨げない。これが、Theorem 6.3-2 で、エネルギーが強圧的であることを仮定する理由である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>1 次元の方程式 <InlineMath math="u_t = u_{xx} + u^3" />、<InlineMath math="u(0, t) = u(1, t) = 0" />、<InlineMath math="u(x, 0) = 7\sin\pi x" /> について、次の値を使って爆発時刻の上界を求めよ。<InlineMath math="\displaystyle a_0 = \displaystyle \int_0^1u_0^2\, dx = \dfrac{49}{2}" />、<InlineMath math="E(u_0) = \dfrac{1}{2}\displaystyle \int u_{0,x}^2 - \dfrac{1}{4}\int u_0^4 \approx -104.19" />、<InlineMath math="d_* = \pi^2" />、上界は <InlineMath math="T \le \dfrac{4p\,a_0}{(p - 1)^2(p + 1)\Delta}" />（<InlineMath math="p = 3" />、<InlineMath math="\Delta = d_* - E(u_0)" />）である。（Theorem 6.4-2、Example 6.4-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta = \pi^2 - (-104.19) \approx 9.870 + 104.19 = 114.06" /> である。<InlineMath math="p = 3" /> なので、<InlineMath math="4p = 12" />、<InlineMath math="(p - 1)^2(p + 1) = 4 \times 4 = 16" /> である。</p>
                        <p>よって、次を得る。</p>
                        <BlockMath math="T \le \frac{12 \times 24.5}{16 \times 114.06} \approx 0.1611" />
                        <p><InlineMath math="E(u_0) < 0 < d_*" /> であり、<InlineMath math="\displaystyle \int u_{0,x}^2 - \int u_0^4 = \dfrac{49\pi^2}{2} - \dfrac{3 \cdot 7^4}{8} \approx 241.8 - 900.4 < 0" /> なので、初期値はポテンシャル井戸の外側にあり、解は有限時間で爆発する。初期値の振幅が大きい（<InlineMath math="A = 7" />）ので、<InlineMath math="A = 6" /> の場合の上界 <InlineMath math="0.3173" /> より、爆発が早い。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="H" /> を実ヒルベルト空間とし、<InlineMath math="A : H \to H" /> を単調（<InlineMath math="\langle Ax - Ay, x - y\rangle \ge 0" />）とする。<InlineMath math="u, v : [0, T] \to H" /> が、どちらも <InlineMath math="C^1" /> 級で、<InlineMath math="u' = -Au" />、<InlineMath math="v' = -Av" /> を満たすとき、<InlineMath math="\|u(t) - v(t)\|" /> は <InlineMath math="t" /> について非増加であることを証明せよ。特に、初期値が等しければ、解は一致する。（Theorem 6.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="w = u - v" /> とおくと、<InlineMath math="w' = -(Au - Av)" /> である。<InlineMath math="\|w\|^2" /> を <InlineMath math="t" /> で微分すると、次を得る。</p>
                        <BlockMath math="\frac{d}{dt}\|w\|^2 = 2\langle w', w\rangle = -2\langle Au - Av, u - v\rangle \le 0" />
                        <p>したがって、<InlineMath math="\|w(t)\|^2" /> は非増加であり、<InlineMath math="\|w(t)\|" /> も非増加である。</p>
                        <p><InlineMath math="u(0) = v(0)" /> ならば、<InlineMath math="\|w(0)\| = 0" /> なので、<InlineMath math="\|w(t)\| \le \|w(0)\| = 0" /> であり、<InlineMath math="u(t) = v(t)" /> がすべての <InlineMath math="t" /> で成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="a \in C^2[0, T^*)" /> が、<InlineMath math="a > 0" />、<InlineMath math="a'(0) > 0" /> で、ある定数 <InlineMath math="\gamma > 1" /> について <InlineMath math="aa'' - \gamma a'^2 \ge 0" /> を満たすとする。このとき、<InlineMath math="T^* \le \dfrac{a(0)}{(\gamma - 1)a'(0)}" /> であることを証明せよ。（Theorem 6.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\beta = a^{1 - \gamma}" /> とおく。<InlineMath math="\beta > 0" /> で、<InlineMath math="\beta' = (1 - \gamma)a^{-\gamma}a'" />、<InlineMath math="\beta'' = (1 - \gamma)a^{-\gamma - 1}\bigl(aa'' - \gamma a'^2\bigr)" /> である。<InlineMath math="\gamma > 1" /> で、仮定から <InlineMath math="aa'' - \gamma a'^2 \ge 0" /> なので、<InlineMath math="\beta'' \le 0" /> である。</p>
                        <p><InlineMath math="a'' \ge \gamma\dfrac{a'^2}{a} \ge 0" /> なので、<InlineMath math="a'" /> は非減少で、<InlineMath math="a'(t) \ge a'(0) > 0" /> である。<InlineMath math="\beta" /> は凹関数なので、接線の下にあり、次が成り立つ。</p>
                        <BlockMath math="\beta(t) \le \beta(0) + \beta'(0)t" />
                        <p><InlineMath math="\beta'(0) = (1 - \gamma)a(0)^{-\gamma}a'(0) < 0" /> である。<InlineMath math="\beta(t) > 0" /> が <InlineMath math="[0, T^*)" /> で成り立つので、<InlineMath math="\beta(0) + \beta'(0)t > 0" /> が <InlineMath math="0 \le t < T^*" /> で成り立つ。ゆえに、次を得る。</p>
                        <BlockMath math="\begin{aligned}T^* &\le -\frac{\beta(0)}{\beta'(0)} \\ &= \frac{a(0)^{1 - \gamma}}{(\gamma - 1)a(0)^{-\gamma}a'(0)} \\ &= \frac{a(0)}{(\gamma - 1)a'(0)}\end{aligned}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="\Phi \in C^2(\mathbb{R}^n)" /> とし、<InlineMath math="u : [0, T) \to \mathbb{R}^n" /> を <InlineMath math="u' = -\nabla\Phi(u)" /> の解（<InlineMath math="C^1" /> 級）とする。このとき、<InlineMath math="0 \le t < T" /> で次が成り立つことを証明せよ。さらに、<InlineMath math="\Phi" /> が下に有界ならば、<InlineMath math="\displaystyle \int_0^T|u'|^2\, dt \le \Phi(u(0)) - \inf\Phi" /> である。（Proposition 6.3-1）</p>
                    <BlockMath math="\Phi(u(t)) + \int_0^t|u'(s)|^2\, ds = \Phi(u(0))" />
                    <ExerciseSolution>
                        <p>連鎖律により、<InlineMath math="\dfrac{d}{dt}\Phi(u(t)) = \nabla\Phi(u)\cdot u' = -|u'|^2" /> である。ここで、<InlineMath math="\nabla\Phi(u) = -u'" /> を使った。</p>
                        <p>これを <InlineMath math="[0, t]" /> で積分すると、<InlineMath math="\displaystyle \Phi(u(t)) - \Phi(u(0)) = -\displaystyle \int_0^t|u'|^2\, ds" /> であり、与えられた等式を得る。</p>
                        <p><InlineMath math="\Phi" /> が下に有界なら、<InlineMath math="\Phi(u(t)) \ge \inf\Phi" /> なので、等式から <InlineMath math="\displaystyle \int_0^t|u'|^2\, ds = \Phi(u(0)) - \Phi(u(t)) \le \Phi(u(0)) - \inf\Phi" /> である。<InlineMath math="t \to T" /> として、<InlineMath math="\displaystyle \int_0^T|u'|^2\, dt \le \Phi(u(0)) - \inf\Phi" /> を得る。</p>
                        <p>例として、<InlineMath math="\Phi(x) = -\dfrac{x^2}{2} + \dfrac{x^4}{4}" /> で、<InlineMath math="x(0) = 2" /> のとき、<InlineMath math="\Phi(2) = 2" />、<InlineMath math="\inf\Phi = \Phi(\pm 1) = -\dfrac{1}{4}" /> である。<InlineMath math="x(t) \to 1" /> なので、<InlineMath math="\displaystyle \int_0^\infty|x'|^2\, dt = 2 - \left(-\dfrac{1}{4}\right) = \dfrac{9}{4}" /> となる。これは、Example 6.3-4 の値と一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
