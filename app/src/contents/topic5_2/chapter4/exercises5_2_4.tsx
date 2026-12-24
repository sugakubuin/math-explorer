import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_2_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、波動方程式 <InlineMath math="u_{tt} - u_{xx} = 0" />、<InlineMath math="u(0, t) = u(1, t) = 0" /> を、初期値 <InlineMath math="u(x, 0) = \sin\pi x" />、<InlineMath math="u_t(x, 0) = 0" /> のもとで考える。解 <InlineMath math="u" /> を求め、エネルギー <InlineMath math="\displaystyle E(t) = \dfrac{1}{2}\displaystyle \int_0^1(u_t^2 + u_x^2)\, dx" /> が一定であることを確かめよ。（Theorem 4.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sin\pi x" /> は固有値 <InlineMath math="\pi^2" /> の固有関数なので、解は <InlineMath math="u(x, t) = \cos(\pi t)\sin\pi x" /> である。</p>
                        <p><InlineMath math="u_t = -\pi\sin(\pi t)\sin\pi x" />、<InlineMath math="u_x = \pi\cos(\pi t)\cos\pi x" /> で、<InlineMath math="\displaystyle \int_0^1\sin^2\pi x\, dx = \int_0^1\cos^2\pi x\, dx = \dfrac{1}{2}" /> なので、次を得る。</p>
                        <BlockMath math="E(t) = \frac{1}{2}\cdot\frac{\pi^2}{2}\bigl(\sin^2\pi t + \cos^2\pi t\bigr) = \frac{\pi^2}{4}" />
                        <p>これは <InlineMath math="t" /> によらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、波動方程式 <InlineMath math="u_{tt} - u_{xx} = 0" />、<InlineMath math="u(0, t) = u(1, t) = 0" /> を、初期値 <InlineMath math="u(x, 0) = 0" />、<InlineMath math="u_t(x, 0) = \sin2\pi x" /> のもとで考える。解 <InlineMath math="u" /> を求め、<InlineMath math="t = 1/4" /> でのエネルギーが、<InlineMath math="t = 0" /> でのエネルギーに等しいことを確かめよ。（Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u(x, t) = \dfrac{1}{2\pi}\sin(2\pi t)\sin2\pi x" /> である。<InlineMath math="t = 0" /> のエネルギーは、<InlineMath math="\displaystyle \dfrac{1}{2}\displaystyle \int_0^1\sin^22\pi x\, dx = \dfrac{1}{4}" /> である。</p>
                        <p><InlineMath math="t = 1/4" /> では、<InlineMath math="u_t = \cos(2\pi t)\sin2\pi x = 0" /> で、<InlineMath math="u_x = \sin(2\pi t)\cos2\pi x = \cos2\pi x" /> なので、エネルギーは <InlineMath math="\displaystyle \dfrac{1}{2}\displaystyle \int_0^1\cos^22\pi x\, dx = \dfrac{1}{4}" /> である。2 つは一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>3 次元の波動方程式 <InlineMath math="u_{tt} = \Delta u" /> を、初期値 <InlineMath math="u(x, 0) = 0" />、<InlineMath math="u_t(x, 0) = h(x) = |x|^2" /> のもとで考える。キルヒホッフの公式 <InlineMath math="u(x, t) = t\,M_h(x; t)" />（<InlineMath math="M_h(x; t)" /> は、球面 <InlineMath math="\partial B(x, t)" /> 上での <InlineMath math="h" /> の平均）から <InlineMath math="u" /> を求め、方程式と初期条件をみたすことを確かめよ。ただし、<InlineMath math="|y|^2" /> の球面平均は <InlineMath math="|x|^2 + t^2" /> である。（Theorem 4.4-1）</p>
                    <ExerciseSolution>
                        <p>平均の値から、<InlineMath math="u(x, t) = t(|x|^2 + t^2) = t|x|^2 + t^3" /> である。</p>
                        <p><InlineMath math="u_{tt} = 6t" /> で、<InlineMath math="\Delta u = t\Delta|x|^2 = 6t" />（<InlineMath math="n = 3" /> では <InlineMath math="\Delta|x|^2 = 6" />）なので、<InlineMath math="u_{tt} = \Delta u" /> である。また、<InlineMath math="u(x, 0) = 0" />、<InlineMath math="u_t(x, 0) = |x|^2 = h" /> で、初期条件もみたす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\mathbb{R}" /> 上で、<InlineMath math="u_{tt} = u_{xx}" />、<InlineMath math="u(x, 0) = g(x) = \mathbf{1}_{[-1, 1]}(x)" />、<InlineMath math="u_t(x, 0) = 0" /> を考える。<InlineMath math="t = 3" /> での解 <InlineMath math="u(x, 3)" /> を求め、<InlineMath math="u(\cdot, 3)" /> の台が、<InlineMath math="[-4, 4]" /> に含まれることを確かめよ。（Theorem 4.3-2）</p>
                    <ExerciseSolution>
                        <p>ダランベールの公式により、<InlineMath math="u(x, t) = \dfrac{1}{2}\bigl(g(x + t) + g(x - t)\bigr)" /> である。<InlineMath math="t = 3" /> では、<InlineMath math="g(x + 3) \ne 0" /> となるのは <InlineMath math="-1 \le x + 3 \le 1" />、すなわち <InlineMath math="-4 \le x \le -2" /> のときで、<InlineMath math="g(x - 3) \ne 0" /> となるのは <InlineMath math="2 \le x \le 4" /> のときである。</p>
                        <p>したがって、<InlineMath math="u(x, 3) = \dfrac{1}{2}" />（<InlineMath math="x \in [-4, -2] \cup [2, 4]" />）、<InlineMath math="u(x, 3) = 0" />（それ以外）で、台は <InlineMath math="[-4, -2] \cup [2, 4] \subset [-4, 4]" /> である。初期値の台 <InlineMath math="[-1, 1]" /> から、速さ <InlineMath math="1" /> で広がった範囲に収まっている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>3 次元で、<InlineMath math="g = 0" />、<InlineMath math="h = \mathbf{1}_{B(0, 1)}" />（単位球の特性関数）とする。点 <InlineMath math="x" />（<InlineMath math="|x| = 3" />）での解 <InlineMath math="u(x, t)" /> が、<InlineMath math="0" /> でない値をとる <InlineMath math="t" /> の範囲を求め、<InlineMath math="u(x, 3)" /> を求めよ。（Theorem 4.4-1）</p>
                    <ExerciseSolution>
                        <p>キルヒホッフの公式により、<InlineMath math="u(x, t) = t \cdot \dfrac{|\partial B(x, t) \cap B(0, 1)|}{|\partial B(x, t)|}" /> である。球面 <InlineMath math="\partial B(x, t)" /> が単位球と交わるのは、<InlineMath math="|x| - 1 < t < |x| + 1" />、すなわち <InlineMath math="2 < t < 4" /> のときに限られる（強いホイヘンスの原理）。</p>
                        <p><InlineMath math="t = 3" /> では、<InlineMath math="y \in \partial B(x, 3)" /> の、<InlineMath math="x" /> から <InlineMath math="y" /> への向きと原点への向きのなす角を <InlineMath math="\theta" /> とすると、<InlineMath math="|y|^2 = 9 + 9 - 18\cos\theta" /> である。<InlineMath math="|y| < 1" /> は、<InlineMath math="\cos\theta > \dfrac{17}{18}" /> と同値である。球面上で、<InlineMath math="\cos\theta > c" /> となる部分の面積の割合は <InlineMath math="\dfrac{1 - c}{2}" /> なので、割合は <InlineMath math="\dfrac{1}{2}\Bigl(1 - \dfrac{17}{18}\Bigr) = \dfrac{1}{36}" /> である。</p>
                        <p>したがって、<InlineMath math="u(x, 3) = 3 \cdot \dfrac{1}{36} = \dfrac{1}{12}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、<InlineMath math="u_{tt} = u_{xx}" />、<InlineMath math="u(0, t) = u(1, t) = 0" />、<InlineMath math="u(x, 0) = g = x(1 - x)" />、<InlineMath math="u_t(x, 0) = 0" /> の解を、級数で求めよ。さらに、<InlineMath math="u(1/2, 1)" /> と <InlineMath math="u(1/2, 2)" /> を求めよ。（Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_k = (g, \sin k\pi x)" /> とすると、<InlineMath math="\displaystyle \int_0^1x(1 - x)\sin k\pi x\, dx = \dfrac{2(1 - \cos k\pi)}{(k\pi)^3}" /> なので、<InlineMath math="k" /> が奇数のとき <InlineMath math="\dfrac{4}{(k\pi)^3}" />、偶数のとき <InlineMath math="0" /> である。<InlineMath math="\{\sqrt{2}\sin k\pi x\}" /> が正規直交基底であることから、<InlineMath math="\displaystyle g = \displaystyle \sum_{k\,\text{奇数}}\dfrac{8}{(k\pi)^3}\sin k\pi x" /> である。</p>
                        <p><InlineMath math="h = 0" /> なので、各項に <InlineMath math="\cos(k\pi t)" /> をかけて、次を得る。</p>
                        <BlockMath math="u(x, t) = \sum_{k\,\text{奇数}}\frac{8}{(k\pi)^3}\cos(k\pi t)\sin k\pi x" />
                        <p><InlineMath math="k" /> が奇数のとき、<InlineMath math="\cos k\pi = -1" />、<InlineMath math="\cos2k\pi = 1" /> なので、<InlineMath math="u(x, 1) = -g(x)" />、<InlineMath math="u(x, 2) = g(x)" /> である。したがって、<InlineMath math="u(1/2, 1) = -\dfrac{1}{4}" />、<InlineMath math="u(1/2, 2) = \dfrac{1}{4}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>3 次元の波動方程式 <InlineMath math="u_{tt} = \Delta u" /> を、初期値 <InlineMath math="u(x, 0) = g(x) = |x|^2" />、<InlineMath math="u_t(x, 0) = 0" /> のもとで考える。キルヒホッフの公式 <InlineMath math="u = \dfrac{\partial}{\partial t}\bigl(t\,M_g(x; t)\bigr)" /> から <InlineMath math="u" /> を求めよ。（Theorem 4.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|y|^2" /> の球面平均は <InlineMath math="|x|^2 + t^2" /> なので、<InlineMath math="t\,M_g(x; t) = t|x|^2 + t^3" /> である。<InlineMath math="t" /> で微分して、<InlineMath math="u(x, t) = |x|^2 + 3t^2" /> を得る。</p>
                        <p>確かめると、<InlineMath math="u_{tt} = 6" />、<InlineMath math="\Delta u = 6" /> で、<InlineMath math="u(x, 0) = |x|^2" />、<InlineMath math="u_t(x, 0) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="\Omega" /> を、なめらかな境界をもつ有界な開集合とし、<InlineMath math="u \in C^2(\bar{\Omega} \times [0, T])" /> が、<InlineMath math="u_{tt} = \Delta u" />（<InlineMath math="\Omega \times (0, T)" />）、<InlineMath math="u = 0" />（<InlineMath math="\partial\Omega \times [0, T]" />）をみたすとする。エネルギー <InlineMath math="\displaystyle E(t) = \dfrac{1}{2}\displaystyle \int_\Omega(u_t^2 + |\nabla u|^2)\, dx" /> が、<InlineMath math="t" /> によらないことを証明せよ。（Theorem 4.1-2）</p>
                    <ExerciseSolution>
                        <p>積分と微分を交換して、次を得る。</p>
                        <BlockMath math="E'(t) = \int_\Omega(u_tu_{tt} + \nabla u \cdot \nabla u_t)\, dx" />
                        <p><InlineMath math="u = 0" /> が <InlineMath math="\partial\Omega" /> 上でつねに成り立つので、<InlineMath math="u_t = 0" /> も <InlineMath math="\partial\Omega" /> 上で成り立つ。発散定理（グリーンの公式）により、<InlineMath math="\displaystyle \int_\Omega\nabla u \cdot \nabla u_t\, dx = -\int_\Omega\Delta u\,u_t\, dx + \int_{\partial\Omega}\partial_\nu u\,u_t\, dS = -\int_\Omega\Delta u\,u_t\, dx" /> である。</p>
                        <p>したがって、<InlineMath math="\displaystyle E'(t) = \displaystyle \int_\Omega(u_{tt} - \Delta u)u_t\, dx = 0" /> で、<InlineMath math="E" /> は定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="u \in C^2(\mathbb{R}^n \times [0, \infty))" /> が、<InlineMath math="u_{tt} = \Delta u" /> をみたし、<InlineMath math="B(x_0, t_0)" /> 上で <InlineMath math="u(\cdot, 0) = 0" />、<InlineMath math="u_t(\cdot, 0) = 0" /> とする。このとき、後ろ向きの円錐 <InlineMath math="K = \{(x, t) : 0 \le t \le t_0, |x - x_0| \le t_0 - t\}" /> 上で、<InlineMath math="u = 0" /> であることを証明せよ。（Theorem 4.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \le t \le t_0" /> に対し、<InlineMath math="\displaystyle e(t) = \dfrac{1}{2}\displaystyle \int_{B(x_0, t_0 - t)}(u_t^2 + |\nabla u|^2)\, dx" /> とおく。ボールの半径が時間とともに縮むことと、発散定理により、次を得る。</p>
                        <BlockMath math="\begin{aligned}e'(t) &= \int_{B(x_0, t_0 - t)}(u_tu_{tt} + \nabla u \cdot \nabla u_t)\, dx \\ &\quad - \frac{1}{2}\int_{\partial B(x_0, t_0 - t)}(u_t^2 + |\nabla u|^2)\, dS\end{aligned}" />
                        <p>発散定理から、<InlineMath math="\displaystyle \int_B\nabla u \cdot \nabla u_t\, dx = -\int_B\Delta u\,u_t\, dx + \int_{\partial B}\partial_\nu u\,u_t\, dS" /> なので、<InlineMath math="u_{tt} = \Delta u" /> を使うと、次を得る。</p>
                        <BlockMath math="e'(t) = \int_{\partial B}\partial_\nu u\,u_t\, dS - \frac{1}{2}\int_{\partial B}(u_t^2 + |\nabla u|^2)\, dS" />
                        <p><InlineMath math="|\partial_\nu u\,u_t| \le |\nabla u||u_t| \le \dfrac{1}{2}(u_t^2 + |\nabla u|^2)" /> なので、<InlineMath math="e'(t) \le 0" /> である。<InlineMath math="e(0) = 0" /> なので、<InlineMath math="e(t) \le 0" /> で、<InlineMath math="e \ge 0" /> から <InlineMath math="e(t) = 0" /> を得る。</p>
                        <p>したがって、<InlineMath math="K" /> の各時刻の断面で <InlineMath math="u_t = 0" />、<InlineMath math="\nabla u = 0" /> で、<InlineMath math="u_t = 0" /> から <InlineMath math="u(x, t) = u(x, 0) = 0" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>3 次元で、<InlineMath math="u(x, t) = v(r, t)" />（<InlineMath math="r = |x|" />）が、<InlineMath math="u_{tt} = \Delta u" /> をみたすなめらかな球対称解であるとする。<InlineMath math="w(r, t) = rv(r, t)" /> が、1 次元の波動方程式 <InlineMath math="w_{tt} = w_{rr}" />（<InlineMath math="r > 0" />）をみたすことを証明せよ。（Lemma 4.4-1）</p>
                    <ExerciseSolution>
                        <p>球対称な関数のラプラシアンは、<InlineMath math="\Delta u = v_{rr} + \dfrac{2}{r}v_r" /> である。したがって、方程式は <InlineMath math="v_{tt} = v_{rr} + \dfrac{2}{r}v_r" /> である。</p>
                        <p><InlineMath math="w = rv" /> なので、<InlineMath math="w_{rr} = (v + rv_r)_r = 2v_r + rv_{rr}" /> で、これは <InlineMath math="r\Bigl(v_{rr} + \dfrac{2}{r}v_r\Bigr) = rv_{tt}" /> に等しい。一方、<InlineMath math="w_{tt} = rv_{tt}" /> である。したがって、<InlineMath math="w_{tt} = w_{rr}" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
