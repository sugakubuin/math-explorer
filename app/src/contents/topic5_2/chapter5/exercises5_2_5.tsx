import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_2_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="\displaystyle J[u] = \displaystyle \int_{-1}^1x^2u'(x)^2\, dx" /> について、<InlineMath math="u(x) = x" /> と <InlineMath math="u(x) = x^3" /> のときの <InlineMath math="J[u]" /> をそれぞれ求めよ。いずれも、<InlineMath math="u(-1) = -1" />、<InlineMath math="u(1) = 1" /> をみたす。（Proposition 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = x" /> では、<InlineMath math="u' = 1" /> なので、<InlineMath math="\displaystyle J[u] = \displaystyle \int_{-1}^1x^2\, dx = \dfrac{2}{3}" /> である。</p>
                        <p><InlineMath math="u = x^3" /> では、<InlineMath math="u' = 3x^2" /> なので、<InlineMath math="\displaystyle J[u] = \displaystyle \int_{-1}^19x^6\, dx = \dfrac{18}{7}" /> である。</p>
                        <p>いずれも正の値である。<InlineMath math="\inf J = 0" /> に近づけるには、これらとは別の関数列が必要である（問題 5.10）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、<InlineMath math="\displaystyle I[v] = \dfrac{1}{2}\displaystyle \int_0^1v'^2\, dx - \int_0^1v\, dx" />（<InlineMath math="v \in H_0^1(0, 1)" />）とする。<InlineMath math="\|v\|_{L^1} \le \|v\|_{L^2} \le \dfrac{1}{\pi}\|v'\|_{L^2}" /> を用いて、<InlineMath math="a = \|v'\|_{L^2}" /> に関する下からの評価 <InlineMath math="I[v] \ge \dfrac{1}{2}a^2 - \dfrac{a}{\pi}" /> を示し、<InlineMath math="\inf I \ge -\dfrac{1}{2\pi^2}" /> を導け。（Proposition 5.2-1）</p>
                    <ExerciseSolution>
                        <p>コーシー＝シュワルツの不等式から <InlineMath math="\|v\|_{L^1} \le \|v\|_{L^2}" /> で、ポアンカレの不等式（最良の定数 <InlineMath math="1/\pi" />）から <InlineMath math="\|v\|_{L^2} \le a/\pi" /> である。したがって、次を得る。</p>
                        <BlockMath math="I[v] \ge \frac{1}{2}a^2 - \frac{a}{\pi}" />
                        <p>右辺は、<InlineMath math="a = \dfrac{1}{\pi}" /> で最小値 <InlineMath math="-\dfrac{1}{2\pi^2}" /> をとるので、<InlineMath math="\inf I \ge -\dfrac{1}{2\pi^2} \approx -0.0507" /> である。実際の最小値は <InlineMath math="-\dfrac{1}{24} \approx -0.0417" /> で、この評価と矛盾しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="\mathbb{R}^n" /> 上の関数 <InlineMath math="F(\xi)" /> として、次の 3 つのうち、<InlineMath math="\xi" /> について凸であるものを答えよ。（Theorem 5.2-1）</p>
                    <p>(1) <InlineMath math="F_1 = |\xi|^2" />　(2) <InlineMath math="F_2 = (|\xi|^2 - 1)^2" />　(3) <InlineMath math="F_3 = \sqrt{1 + |\xi|^2}" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_1" /> は凸である（2 次形式）。</p>
                        <p><InlineMath math="F_2" /> は凸でない。<InlineMath math="\xi = te_1" />（<InlineMath math="e_1" /> は 1 つの単位ベクトル）に制限すると、<InlineMath math="\phi(t) = (t^2 - 1)^2" /> で、<InlineMath math="\phi''(t) = 12t^2 - 4" /> は、<InlineMath math="t = 0" /> で <InlineMath math="-4 < 0" /> である。</p>
                        <p><InlineMath math="F_3" /> は凸である。<InlineMath math="|\xi|" /> は凸で、<InlineMath math="s \mapsto \sqrt{1 + s^2}" /> は、<InlineMath math="s \ge 0" /> で、凸かつ単調増加なので、合成も凸である。実際、<InlineMath math="F_3" /> は、ベクトル <InlineMath math="(1, \xi)" /> のユークリッドノルムなので、三角不等式からも凸が従う。</p>
                        <p>よって、凸であるものは、<InlineMath math="F_1" /> と <InlineMath math="F_3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、<InlineMath math="p = 3" />、<InlineMath math="f = 1" /> とする。<InlineMath math="\displaystyle I[u] = \displaystyle \int_0^1\Bigl(\dfrac{1}{3}|u'|^3 - u\Bigr)dx" /> の <InlineMath math="W_0^{1,3}(0, 1)" /> における最小元 <InlineMath math="u" /> と、最小値を求めよ。（Theorem 5.3-2）</p>
                    <ExerciseSolution>
                        <p>最小元は、<InlineMath math="p" /> ラプラス方程式 <InlineMath math="-(|u'|u')' = 1" /> の弱解である（Theorem 5.4-1）。<InlineMath math="|u'|u' = c - x" /> で、対称性から <InlineMath math="c = \dfrac{1}{2}" /> である。したがって、<InlineMath math="u' = \operatorname{sgn}\bigl(\tfrac{1}{2} - x\bigr)\bigl|\tfrac{1}{2} - x\bigr|^{1/2}" /> で、<InlineMath math="u(0) = 0" /> から、次を得る。</p>
                        <BlockMath math="u(x) = \frac{2}{3}\Bigl(2^{-3/2} - \bigl|\tfrac{1}{2} - x\bigr|^{3/2}\Bigr)" />
                        <p>弱解の条件で <InlineMath math="v = u" /> とおくと、<InlineMath math="\displaystyle \int|u'|^3 = \int u" /> である。<InlineMath math="\displaystyle \int_0^1u\, dx = \dfrac{2}{3}\Bigl(2^{-3/2} - 2\int_0^{1/2}s^{3/2}\, ds\Bigr) = \dfrac{2}{3}\cdot2^{-3/2}\Bigl(1 - \dfrac{2}{5}\Bigr) = \dfrac{2}{5}\cdot2^{-3/2}" /> である。</p>
                        <p>したがって、最小値は、<InlineMath math="I[u] = \Bigl(\dfrac{1}{3} - 1\Bigr)\displaystyle \int u = -\dfrac{2}{3}\cdot\dfrac{2}{5}\cdot2^{-3/2} = -\dfrac{\sqrt{2}}{15} \approx -0.0943" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\displaystyle I[u] = \displaystyle \int_0^1\sqrt{1 + u'^2}\, dx" />（<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" />）の最小元 <InlineMath math="u" /> が存在すると仮定する。オイラー＝ラグランジュ方程式から、<InlineMath math="u" /> を求め、最小値を計算せよ。（Theorem 5.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = x + v_0" />（<InlineMath math="v_0 \in H_0^1(0, 1)" />）と書く。<InlineMath math="v_0" /> は、<InlineMath math="\tilde{F}(\xi) = \sqrt{1 + (1 + \xi)^2}" /> に対する <InlineMath math="\displaystyle \int_0^1\tilde{F}(v_0')\, dx" /> の <InlineMath math="H_0^1" /> での最小元である。<InlineMath math="\tilde{F}_\xi(\xi) = \dfrac{1 + \xi}{\sqrt{1 + (1 + \xi)^2}}" /> なので、Theorem 5.4-2 により、すべての <InlineMath math="v \in H_0^1" /> について、次が成り立つ。</p>
                        <BlockMath math="\int_0^1\frac{u'}{\sqrt{1 + u'^2}}\,v'\, dx = 0" />
                        <p>これは、<InlineMath math="\dfrac{u'}{\sqrt{1 + u'^2}}" /> の弱微分が <InlineMath math="0" /> であることを意味し、問題 1.8 により、この関数は定数である。<InlineMath math="s \mapsto \dfrac{s}{\sqrt{1 + s^2}}" /> は単射なので、<InlineMath math="u'" /> は定数で、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> から、<InlineMath math="u(x) = x" /> である。</p>
                        <p>最小値は、<InlineMath math="\displaystyle \int_0^1\sqrt{2}\, dx = \sqrt{2}" /> である。これは、2 点 <InlineMath math="(0, 0)" />、<InlineMath math="(1, 1)" /> を結ぶ線分の長さである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、<InlineMath math="\displaystyle I[u] = \dfrac{1}{2}\displaystyle \int_0^1u'^2\, dx - \dfrac{1}{3}\int_0^1|u|^3\, dx" /> とし、<InlineMath math="w = \sqrt{2}\sin\pi x" /> とする。<InlineMath math="t \ge 0" /> に対し、<InlineMath math="I[tw]" /> を求め、<InlineMath math="t \mapsto I[tw]" /> の最大値を求めよ。（Example 5.5-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \int w'^2\, dx = \pi^2" />、<InlineMath math="\displaystyle \int|w|^3\, dx = 2\sqrt{2}\int_0^1\sin^3\pi x\, dx = 2\sqrt{2}\cdot\dfrac{4}{3\pi} = \dfrac{8\sqrt{2}}{3\pi}" /> なので、次を得る。</p>
                        <BlockMath math="I[tw] = \frac{\pi^2}{2}t^2 - \frac{8\sqrt{2}}{9\pi}t^3" />
                        <p><InlineMath math="\dfrac{d}{dt}I[tw] = \pi^2t - \dfrac{8\sqrt{2}}{3\pi}t^2 = 0" /> から、<InlineMath math="t_* = \dfrac{3\pi^3}{8\sqrt{2}} \approx 8.22" /> である。このとき、<InlineMath math="\dfrac{8\sqrt{2}}{9\pi}t_*^3 = \dfrac{\pi^2}{3}t_*^2" /> なので、最大値は <InlineMath math="\dfrac{\pi^2}{6}t_*^2 = \dfrac{\pi^2}{6}\cdot\dfrac{9\pi^6}{128} = \dfrac{3\pi^8}{256} \approx 111.2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="X = \mathbb{R}" /> 上の <InlineMath math="C^1" /> 級の汎関数 <InlineMath math="I(u) = e^{-u}" /> は、パレ＝スメイルの条件を満たさないことを示せ。（Definition 5.5-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u_k = k" /> とする。<InlineMath math="I(u_k) = e^{-k} \in (0, 1]" /> は有界で、<InlineMath math="I'(u_k) = -e^{-k} \to 0" /> である。しかし、<InlineMath math="u_k = k \to \infty" /> なので、収束する部分列はない。したがって、(PS) 条件は成り立たない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="\Omega" /> を有界な開集合とし、<InlineMath math="f \in L^2(\Omega)" /> とする。<InlineMath math="\displaystyle I[u] = \dfrac{1}{2}\displaystyle \int_\Omega|\nabla u|^2\, dx - \int_\Omega fu\, dx" /> が、<InlineMath math="H_0^1(\Omega)" /> で弱下半連続であることを、定義から直接に証明せよ。（Definition 5.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u_k \rightharpoonup u" />（<InlineMath math="H_0^1" /> で弱収束）とする。<InlineMath math="v \mapsto \displaystyle \int fv\, dx" /> は、<InlineMath math="H_0^1" /> 上の有界な線形汎関数なので、<InlineMath math="\displaystyle \int fu_k \to \int fu" /> である。</p>
                        <p>次に、<InlineMath math="\nabla u_k \rightharpoonup \nabla u" />（<InlineMath math="L^2" /> で弱収束）なので、<InlineMath math="(\nabla u_k, \nabla u) \to \|\nabla u\|^2" /> である。コーシー＝シュワルツの不等式から、<InlineMath math="(\nabla u_k, \nabla u) \le \|\nabla u_k\|\|\nabla u\|" /> なので、次を得る。</p>
                        <BlockMath math="\|\nabla u\|^2 \le \liminf_{k\to\infty}\|\nabla u_k\|\,\|\nabla u\|" />
                        <p><InlineMath math="\nabla u = 0" /> なら、<InlineMath math="\|\nabla u\|^2 = 0 \le \liminf\|\nabla u_k\|^2" /> は自明である。<InlineMath math="\nabla u \ne 0" /> なら、両辺を <InlineMath math="\|\nabla u\|" /> で割って、<InlineMath math="\|\nabla u\| \le \liminf\|\nabla u_k\|" /> を得る。2 乗すると、<InlineMath math="\|\nabla u\|^2 \le \liminf\|\nabla u_k\|^2" /> である。</p>
                        <p>したがって、<InlineMath math="I[u] \le \liminf I[u_k]" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="\displaystyle I[u] = \dfrac{1}{2}\displaystyle \int_\Omega|\nabla u|^2\, dx - \int_\Omega fu\, dx" />（<InlineMath math="u \in H_0^1(\Omega)" />）の最小元は、高々 1 つであることを証明せよ。（Theorem 5.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u, v \in H_0^1" /> に対し、次の等式が成り立つ（平行四辺形の等式）。</p>
                        <BlockMath math="\Bigl\|\nabla\frac{u + v}{2}\Bigr\|^2 = \frac{1}{2}\|\nabla u\|^2 + \frac{1}{2}\|\nabla v\|^2 - \frac{1}{4}\|\nabla(u - v)\|^2" />
                        <p><InlineMath math="\displaystyle \int f\,\dfrac{u + v}{2} = \dfrac{1}{2}\int fu + \dfrac{1}{2}\int fv" /> は線形なので、次を得る。</p>
                        <BlockMath math="I\Bigl[\frac{u + v}{2}\Bigr] = \frac{1}{2}I[u] + \frac{1}{2}I[v] - \frac{1}{8}\|\nabla(u - v)\|^2" />
                        <p><InlineMath math="u" />、<InlineMath math="v" /> がともに最小元で、<InlineMath math="I[u] = I[v] = m" /> とする。すると、<InlineMath math="I\bigl[\tfrac{u + v}{2}\bigr] = m - \dfrac{1}{8}\|\nabla(u - v)\|^2 \ge m" /> から、<InlineMath math="\|\nabla(u - v)\| = 0" /> を得る。<InlineMath math="u - v \in H_0^1" /> なので、ポアンカレの不等式から <InlineMath math="u - v = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="\displaystyle J[u] = \displaystyle \int_{-1}^1x^2u'(x)^2\, dx" /> を、<InlineMath math="u \in H^1(-1, 1)" />、<InlineMath math="u(-1) = -1" />、<InlineMath math="u(1) = 1" /> の範囲で考える。<InlineMath math="\inf J = 0" /> であること、および、<InlineMath math="J[u] = 0" /> となる <InlineMath math="u" /> は存在しないことを証明せよ。（Proposition 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < \varepsilon < 1" /> に対し、<InlineMath math="u_\varepsilon(x) = \max\bigl(-1, \min(1, x/\varepsilon)\bigr)" /> とおく。<InlineMath math="u_\varepsilon \in H^1(-1, 1)" /> で、<InlineMath math="u_\varepsilon(\pm1) = \pm1" /> である。<InlineMath math="|x| < \varepsilon" /> で <InlineMath math="u_\varepsilon' = 1/\varepsilon" />、<InlineMath math="|x| > \varepsilon" /> で <InlineMath math="u_\varepsilon' = 0" /> なので、次を得る。</p>
                        <BlockMath math="J[u_\varepsilon] = \int_{-\varepsilon}^\varepsilon\frac{x^2}{\varepsilon^2}\, dx = \frac{2\varepsilon}{3} \to 0 \qquad (\varepsilon \to 0)" />
                        <p><InlineMath math="J \ge 0" /> なので、<InlineMath math="\inf J = 0" /> である。</p>
                        <p><InlineMath math="J[u] = 0" /> となる <InlineMath math="u" /> があると仮定する。<InlineMath math="x^2u'^2 = 0" /> がほとんどいたるところ成り立つので、ほとんどいたるところ <InlineMath math="u' = 0" /> である。問題 1.8 により、<InlineMath math="u" /> は定数である。しかし、<InlineMath math="u(-1) = -1 \ne 1 = u(1)" /> で、<InlineMath math="u" /> は連続（絶対連続）なので、これは矛盾である。したがって、最小元は存在しない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
