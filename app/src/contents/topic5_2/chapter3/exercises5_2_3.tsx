import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_2_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、<InlineMath math="L = -d^2/dx^2" />（ディリクレ境界条件）とし、<InlineMath math="f = 0" />、<InlineMath math="g = \sin\pi x + 3\sin2\pi x" /> とする。熱方程式 <InlineMath math="\partial_tu + Lu = 0" /> の解 <InlineMath math="u(x, t)" /> を求め、<InlineMath math="t = 0.1" /> で <InlineMath math="\|u(t)\|_{L^2} \le e^{-\pi^2t}\|g\|_{L^2}" /> が成り立つことを確かめよ。（Proposition 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sin k\pi x" /> は、固有値 <InlineMath math="k^2\pi^2" /> の固有関数なので、解は次で与えられる。</p>
                        <BlockMath math="u(x, t) = e^{-\pi^2t}\sin\pi x + 3e^{-4\pi^2t}\sin2\pi x" />
                        <p><InlineMath math="\displaystyle \int_0^1\sin^2k\pi x\, dx = \dfrac{1}{2}" /> と直交性から、<InlineMath math="\|u(t)\|^2 = \dfrac{1}{2}e^{-2\pi^2t} + \dfrac{9}{2}e^{-8\pi^2t}" />、<InlineMath math="\|g\|^2 = \dfrac{1}{2} + \dfrac{9}{2} = 5" /> である。</p>
                        <p><InlineMath math="t = 0.1" /> では、<InlineMath math="e^{-2\pi^2/10} \approx 0.1389" />、<InlineMath math="e^{-8\pi^2/10} \approx 3.7 \times 10^{-4}" /> なので、<InlineMath math="\|u(t)\|^2 \approx 0.0694 + 0.0017 = 0.0711" /> で、<InlineMath math="\|u(t)\| \approx 0.267" /> である。一方、<InlineMath math="e^{-\pi^2t}\|g\| \approx 0.3725 \times 2.236 \approx 0.833" /> である。したがって、不等式は成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、<InlineMath math="L = -d^2/dx^2" />（ディリクレ境界条件）とし、<InlineMath math="f(x, t) = \sin\pi x" />（<InlineMath math="t" /> によらない）、<InlineMath math="g = 0" /> とする。デュアメルの公式を用いて、<InlineMath math="\partial_tu + Lu = f" /> の解 <InlineMath math="u" /> を求め、<InlineMath math="t \to \infty" /> での極限が、定常問題 <InlineMath math="Lu = f" /> の解になっていることを確かめよ。（Theorem 3.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(s) = \sin\pi x" /> は、固有値 <InlineMath math="\pi^2" /> の固有関数なので、<InlineMath math="S(t - s)f(s) = e^{-\pi^2(t - s)}\sin\pi x" /> である。デュアメルの公式により、次を得る。</p>
                        <BlockMath math="u(x, t) = \int_0^te^{-\pi^2(t - s)}\, ds\,\sin\pi x = \frac{1 - e^{-\pi^2t}}{\pi^2}\sin\pi x" />
                        <p><InlineMath math="t \to \infty" /> では、<InlineMath math="u \to \dfrac{\sin\pi x}{\pi^2}" /> である。これは、<InlineMath math="-u'' = \sin\pi x" />、<InlineMath math="u(0) = u(1) = 0" /> の解である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>1 次元の熱核 <InlineMath math="\Phi(x, t) = (4\pi t)^{-1/2}e^{-x^2/(4t)}" /> について、<InlineMath math="t = 1/16" /> での値 <InlineMath math="\Phi(0, t)" /> と、<InlineMath math="\displaystyle \int_{|x| \ge 1/2}\Phi(x, t)\, dx" /> を求めよ。ただし、<InlineMath math="\operatorname{erfc}(1) \approx 0.1573" /> を用いてよい。（Proposition 3.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="4\pi t = \pi/4" /> なので、<InlineMath math="\Phi(0, t) = (\pi/4)^{-1/2} = \dfrac{2}{\sqrt{\pi}} \approx 1.128" /> である。</p>
                        <p><InlineMath math="x = 2\sqrt{t}\,z" /> と置換すると、<InlineMath math="\Phi\,dx = \dfrac{1}{\sqrt{\pi}}e^{-z^2}dz" /> で、<InlineMath math="|x| \ge 1/2" /> は <InlineMath math="|z| \ge \dfrac{1}{4\sqrt{t}} = 1" /> にあたる。したがって、次を得る。</p>
                        <BlockMath math="\int_{|x| \ge 1/2}\Phi\, dx = \frac{2}{\sqrt{\pi}}\int_1^\infty e^{-z^2}\, dz = \operatorname{erfc}(1) \approx 0.157" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、<InlineMath math="u(x, t) = e^{-\pi^2t}\sin\pi x" /> とする。これは、<InlineMath math="f = 0" />、<InlineMath math="g = \sin\pi x" /> の熱方程式の解である。エネルギー等式（Theorem 3.2-1）が、すべての <InlineMath math="t \ge 0" /> で成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|u(t)\|^2 = \dfrac{1}{2}e^{-2\pi^2t}" />、<InlineMath math="\displaystyle B[u, u] = \displaystyle \int_0^1u_x^2\, dx = \dfrac{\pi^2}{2}e^{-2\pi^2t}" /> である。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned}\frac{1}{2}\|u(t)\|^2 + \int_0^tB[u, u]\, d\tau &= \frac{1}{4}e^{-2\pi^2t} + \frac{1}{4}\bigl(1 - e^{-2\pi^2t}\bigr) \\ &= \frac{1}{4}\end{aligned}" />
                        <p>一方、<InlineMath math="\dfrac{1}{2}\|g\|^2 = \dfrac{1}{4}" /> で、<InlineMath math="f = 0" /> なので、等式の右辺は <InlineMath math="\dfrac{1}{4}" /> である。両辺は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>熱半群の評価 <InlineMath math="\|AS(t)\| \le \dfrac{1}{et}" />（Theorem 3.3-1）は、<InlineMath math="\displaystyle \sup_{\lambda > 0}\lambda e^{-\lambda t} = \dfrac{1}{et}" /> による。この上限を証明せよ。また、区間 <InlineMath math="(0, 1)" /> で <InlineMath math="g = \sqrt{2}\sin\pi x" /> とするとき、<InlineMath math="\|AS(t)g\|" /> が、ちょうど <InlineMath math="\dfrac{1}{et}" /> に等しくなる <InlineMath math="t" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h(\lambda) = \lambda e^{-\lambda t}" /> は、<InlineMath math="h'(\lambda) = (1 - \lambda t)e^{-\lambda t}" /> なので、<InlineMath math="\lambda < 1/t" /> で増加し、<InlineMath math="\lambda > 1/t" /> で減少する。したがって、最大値は <InlineMath math="h(1/t) = \dfrac{1}{et}" /> である。</p>
                        <p><InlineMath math="g = w_1" />（<InlineMath math="\lambda_1 = \pi^2" />）では、<InlineMath math="\|AS(t)g\| = \pi^2e^{-\pi^2t}" /> である。これが <InlineMath math="\dfrac{1}{et}" /> に等しいのは、<InlineMath math="\lambda_1 = \pi^2 = 1/t" /> のとき、すなわち <InlineMath math="t = \dfrac{1}{\pi^2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="\mathbb{R}" /> 上で、<InlineMath math="g = \mathbf{1}_{[-1, 1]}" /> とし、<InlineMath math="u(t) = \Phi(t) * g" /> とする。<InlineMath math="\|u(t)\|_{L^\infty}" /> の 2 つの評価 <InlineMath math="\|u(t)\|_{L^\infty} \le \|g\|_{L^\infty}" /> と <InlineMath math="\|u(t)\|_{L^\infty} \le (4\pi t)^{-1/2}\|g\|_{L^1}" /> のうち、後者のほうが有効になる <InlineMath math="t" /> の範囲を求めよ。また、<InlineMath math="u(0, t)" /> を誤差関数で表せ。（Theorem 3.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|g\|_{L^\infty} = 1" />、<InlineMath math="\|g\|_{L^1} = 2" /> なので、後者の上限は <InlineMath math="2(4\pi t)^{-1/2}" /> である。これが <InlineMath math="1" /> より小さいのは、<InlineMath math="4\pi t > 4" />、すなわち <InlineMath math="t > \dfrac{1}{\pi}" /> のときである。</p>
                        <p><InlineMath math="\displaystyle u(0, t) = \displaystyle \int_{-1}^1\Phi(y, t)\, dy = \dfrac{2}{\sqrt{\pi}}\int_0^{1/(2\sqrt{t})}e^{-z^2}\, dz = \operatorname{erf}\Bigl(\dfrac{1}{2\sqrt{t}}\Bigr)" /> である。たとえば <InlineMath math="t = 1/\pi" /> では、<InlineMath math="\operatorname{erf}(\sqrt{\pi}/2) \approx 0.79" /> で、後者の上限 <InlineMath math="1" /> より小さい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>区間 <InlineMath math="\Omega = (0, 1)" /> で、<InlineMath math="g = 1" /> とする。<InlineMath math="t = 1/16" />、<InlineMath math="x = 1/2" /> について、<InlineMath math="(S(t)g)(1/2)" /> を、固有関数展開の最初の 2 項で近似し、全空間の解との比較（Theorem 3.4-3）が成り立つことを確かめよ。ただし、<InlineMath math="\operatorname{erf}(1) \approx 0.8427" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle 1 = \displaystyle \sum_{k\,\text{奇数}}\dfrac{4}{k\pi}\sin k\pi x" /> なので、次を得る。</p>
                        <BlockMath math="(S(t)g)(x) = \sum_{k\,\text{奇数}}\frac{4}{k\pi}e^{-k^2\pi^2t}\sin k\pi x" />
                        <p><InlineMath math="x = 1/2" /> では、<InlineMath math="\sin\dfrac{k\pi}{2} = 1, -1, \dots" /> である。<InlineMath math="k = 1" /> の項は <InlineMath math="\dfrac{4}{\pi}e^{-\pi^2/16} \approx 1.273 \times 0.5395 \approx 0.687" /> で、<InlineMath math="k = 3" /> の項は <InlineMath math="-\dfrac{4}{3\pi}e^{-9\pi^2/16} \approx -0.424 \times 0.0039 \approx -0.0017" /> である。したがって、<InlineMath math="(S(t)g)(1/2) \approx 0.685" /> である。</p>
                        <p>一方、全空間の解は、<InlineMath math="\displaystyle (\Phi(t) * \mathbf{1}_{(0, 1)})(1/2) = \displaystyle \int_{-1/2}^{1/2}\Phi(y, t)\, dy = \operatorname{erf}\Bigl(\dfrac{1}{4\sqrt{t}}\Bigr) = \operatorname{erf}(1) \approx 0.843" /> である。<InlineMath math="0.685 \le 0.843" /> で、比較は成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="\Omega" /> を有界な開集合とし、<InlineMath math="\lambda_1" /> を <InlineMath math="L = -\Delta" />（ディリクレ境界条件）の第 1 固有値とする。<InlineMath math="u" /> が、<InlineMath math="f = 0" /> の熱方程式 <InlineMath math="\partial_tu + Lu = 0" /> の十分なめらかな解ならば、すべての <InlineMath math="t \ge 0" /> で、次が成り立つことを証明せよ。（Theorem 2.5-2）</p>
                    <BlockMath math="\|u(t)\|_{L^2} \le e^{-\lambda_1t}\|u(0)\|_{L^2}" />
                    <ExerciseSolution>
                        <p><InlineMath math="E(t) = \|u(t)\|_{L^2}^2" /> とする。方程式に <InlineMath math="u" /> をかけて <InlineMath math="\Omega" /> で積分し、部分積分（<InlineMath math="u = 0" /> on <InlineMath math="\partial\Omega" />）を用いると、次を得る。</p>
                        <BlockMath math="\frac{1}{2}E'(t) = (\partial_tu, u) = -B[u, u] = -\|\nabla u\|_{L^2}^2" />
                        <p>Theorem 2.5-2 により、<InlineMath math="H_0^1" /> の元 <InlineMath math="v" /> について、<InlineMath math="\|\nabla v\|^2 \ge \lambda_1\|v\|^2" /> が成り立つ。したがって、<InlineMath math="E'(t) \le -2\lambda_1E(t)" /> で、<InlineMath math="\dfrac{d}{dt}\bigl(e^{2\lambda_1t}E(t)\bigr) \le 0" /> を得る。</p>
                        <p>よって、<InlineMath math="e^{2\lambda_1t}E(t) \le E(0)" />、すなわち <InlineMath math="\|u(t)\| \le e^{-\lambda_1t}\|u(0)\|" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="\{w_k\}" /> を、<InlineMath math="L^2(\Omega)" /> の正規直交基底で、<InlineMath math="Lw_k = \lambda_kw_k" />（<InlineMath math="0 < \lambda_1 \le \lambda_2 \le \cdots" />）をみたすものとし、<InlineMath math="\displaystyle S(t)g = \displaystyle \sum_ke^{-\lambda_kt}g_kw_k" />（<InlineMath math="g_k = (g, w_k)" />）とする。<InlineMath math="S(t + s) = S(t)S(s)" /> と、<InlineMath math="\|S(t)\| \le e^{-\lambda_1t}" /> を証明せよ。（Theorem 3.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S(s)g" /> の第 <InlineMath math="k" /> 係数は <InlineMath math="e^{-\lambda_ks}g_k" /> なので、<InlineMath math="\displaystyle S(t)S(s)g = \displaystyle \sum_ke^{-\lambda_kt}e^{-\lambda_ks}g_kw_k = \sum_ke^{-\lambda_k(t + s)}g_kw_k = S(t + s)g" /> である。</p>
                        <p>また、パーセバルの等式と <InlineMath math="\lambda_k \ge \lambda_1" /> から、次を得る。</p>
                        <BlockMath math="\begin{aligned}\|S(t)g\|^2 &= \sum_ke^{-2\lambda_kt}g_k^2 \\ &\le e^{-2\lambda_1t}\sum_kg_k^2 = e^{-2\lambda_1t}\|g\|^2\end{aligned}" />
                        <p>したがって、<InlineMath math="\|S(t)\| \le e^{-\lambda_1t}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="g \in L^p(\mathbb{R}^n)" />（<InlineMath math="1 \le p < \infty" />）とし、<InlineMath math="u(t) = \Phi(t) * g" /> とする。<InlineMath math="\|u(t)\|_{L^p} \le \|g\|_{L^p}" /> を証明せよ。（Theorem 3.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi(x - \cdot, t)\,dy" /> は、確率測度（<InlineMath math="\Phi > 0" />、<InlineMath math="\displaystyle \int\Phi = 1" />）である。ジェンセンの不等式（<InlineMath math="s \mapsto |s|^p" /> は凸）から、各 <InlineMath math="x" /> について、次を得る。</p>
                        <BlockMath math="\begin{aligned}|u(x, t)|^p &= \left|\int\Phi(x - y, t)g(y)\, dy\right|^p \\ &\le \int\Phi(x - y, t)|g(y)|^p\, dy\end{aligned}" />
                        <p>これを <InlineMath math="x" /> について積分し、フビニの定理を用いると、次を得る。</p>
                        <BlockMath math="\|u(t)\|_{L^p}^p \le \int\!\!\int\Phi(x - y, t)\,dx\,|g(y)|^p\, dy = \|g\|_{L^p}^p" />
                        <p>したがって、<InlineMath math="\|u(t)\|_{L^p} \le \|g\|_{L^p}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
