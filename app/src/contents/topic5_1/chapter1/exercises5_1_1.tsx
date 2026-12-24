import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_1_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="f = f_1 + f_2" />（<InlineMath math="f_1 \in L^1(\mathbb{R}^n)" />、<InlineMath math="f_2 \in L^2(\mathbb{R}^n)" />）に対し、<InlineMath math="\hat{f} = \hat{f_1} + \hat{f_2}" /> と定める。この定義が、分解 <InlineMath math="f = f_1 + f_2" /> のとり方によらないことを示せ。（Definition 1.1-1、Proposition 1.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = f_1 + f_2 = g_1 + g_2" />（<InlineMath math="f_1, g_1 \in L^1" />、<InlineMath math="f_2, g_2 \in L^2" />）とする。<InlineMath math="h = f_1 - g_1 = g_2 - f_2" /> は、<InlineMath math="L^1" /> にも <InlineMath math="L^2" /> にも属する。<InlineMath math="L^2" /> のフーリエ変換は、<InlineMath math="L^1 \cap L^2" /> 上では、<InlineMath math="L^1" /> のフーリエ変換と一致するので、<InlineMath math="\hat{h}" /> は、どちらの意味でも同じ関数である。よって、次を得る。</p>
                        <BlockMath math="\hat{f_1} - \hat{g_1} = \hat{h} = \hat{g_2} - \hat{f_2}" />
                        <p>すなわち、<InlineMath math="\hat{f_1} + \hat{f_2} = \hat{g_1} + \hat{g_2}" /> で、定義は分解によらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" />（<InlineMath math="n = 1" />）のフーリエ変換 <InlineMath math="\hat{f}(\xi) = \displaystyle \int f(x)e^{-ix\xi}\, dx" /> を求め、<InlineMath math="\|\hat{f}\|_2^2 = 2\pi\|f\|_2^2 = 2\pi" /> が成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>定義から、<InlineMath math="\displaystyle \hat{f}(\xi) = \displaystyle \int_0^1e^{-ix\xi}\, dx = \dfrac{1 - e^{-i\xi}}{i\xi}" /> である。したがって、次を得る。</p>
                        <BlockMath math="|\hat{f}(\xi)|^2 = \frac{|1 - e^{-i\xi}|^2}{\xi^2} = \frac{4\sin^2(\xi/2)}{\xi^2}" />
                        <p><InlineMath math="\xi = 2u" /> とおくと、<InlineMath math="\displaystyle \int_{\mathbb{R}}\frac{4\sin^2(\xi/2)}{\xi^2}\, d\xi = \int_{\mathbb{R}}\frac{4\sin^2u}{4u^2}\cdot2\, du = 2\int_{\mathbb{R}}\frac{\sin^2u}{u^2}\, du = 2\pi" /> である。<InlineMath math="\|f\|_2^2 = 1" /> なので、<InlineMath math="\|\hat{f}\|_2^2 = 2\pi\|f\|_2^2" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>線形作用素 <InlineMath math="T" /> が、<InlineMath math="\|Tf\|_\infty \le 2\|f\|_1" /> と、<InlineMath math="\|Tf\|_2 \le \|f\|_2" /> を満たすとする。リース＝トーリンの補間定理により、<InlineMath math="T" /> が <InlineMath math="L^{4/3}" /> から <InlineMath math="L^4" /> への有界作用素であることを示し、<InlineMath math="\|T\|_{4/3 \to 4}" /> の評価を求めよ。（Theorem 1.2-1）</p>
                    <ExerciseSolution>
                        <p>補間のパラメーターを <InlineMath math="\theta = \dfrac{1}{2}" /> とおく。<InlineMath math="(1/p, 1/q) = (1 - \theta)(1, 0) + \theta\left(\dfrac{1}{2}, \dfrac{1}{2}\right) = \left(\dfrac{3}{4}, \dfrac{1}{4}\right)" /> なので、<InlineMath math="p = \dfrac{4}{3}" />、<InlineMath math="q = 4" /> である。Theorem 1.2-1 により、次を得る。</p>
                        <BlockMath math="\|T\|_{4/3 \to 4} \le 2^{1 - \theta}\cdot1^\theta = \sqrt{2}" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="f = g = \mathbf{1}_{[0, 1]}" />（<InlineMath math="n = 1" />）とする。たたみ込み <InlineMath math="f * g" /> を求め、<InlineMath math="\|f * g\|_2" /> を計算せよ。また、ヤングの畳み込み不等式（<InlineMath math="p = q = 4/3" />、<InlineMath math="r = 2" />）が成り立つことを確かめよ。（Theorem 1.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f * g(x) = |[0, 1] \cap [x - 1, x]|" /> なので、<InlineMath math="f * g(x) = x" />（<InlineMath math="0 \le x \le 1" />）、<InlineMath math="2 - x" />（<InlineMath math="1 \le x \le 2" />）、その他で <InlineMath math="0" /> である。<InlineMath math="\displaystyle \|f * g\|_2^2 = 2\displaystyle \int_0^1x^2\, dx = \dfrac{2}{3}" /> なので、<InlineMath math="\|f * g\|_2 = \sqrt{2/3} \approx 0.816" /> である。</p>
                        <p>一方、<InlineMath math="\|f\|_{4/3} = \|g\|_{4/3} = 1" /> である。<InlineMath math="\dfrac{3}{4} + \dfrac{3}{4} = \dfrac{3}{2} = 1 + \dfrac{1}{2}" /> なので、Theorem 1.3-2 の条件を満たし、<InlineMath math="\|f * g\|_2 \le 1" /> となる。<InlineMath math="0.816 \le 1" /> で、不等式が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="f(x) = e^{-x^2/2}" />（<InlineMath math="n = 1" />）とする。<InlineMath math="\hat{f}(\xi) = \sqrt{2\pi}\,e^{-\xi^2/2}" /> を使って、ハウスドルフ＝ヤングの不等式 <InlineMath math="\|\hat{f}\|_4 \le (2\pi)^{1/4}\|f\|_{4/3}" /> の両辺を、具体的な数値で計算し、不等式が成り立つことを確かめよ。（Theorem 1.3-1）</p>
                    <ExerciseSolution>
                        <p>ガウス積分 <InlineMath math="\displaystyle \int e^{-ax^2}\, dx = \sqrt{\pi/a}" /> を使う。左辺は、次である。</p>
                        <BlockMath math="\begin{aligned}\|\hat{f}\|_4 &= \sqrt{2\pi}\left(\int e^{-2\xi^2}\, d\xi\right)^{1/4} \\ &= \sqrt{2\pi}\left(\sqrt{\frac{\pi}{2}}\right)^{1/4} \approx 2.507\times1.058 \approx 2.652\end{aligned}" />
                        <p>右辺は、<InlineMath math="\|f\|_{4/3} = \left(\displaystyle \int e^{-2x^2/3}\, dx\right)^{3/4} = \left(\sqrt{\dfrac{3\pi}{2}}\right)^{3/4} \approx 2.171^{3/4} \approx 1.788" /> なので、<InlineMath math="(2\pi)^{1/4}\|f\|_{4/3} \approx 1.583\times1.788 \approx 2.831" /> である。<InlineMath math="2.652 \le 2.831" /> で、不等式が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="f(x) = |x|^{-1/2}\mathbf{1}_{(0, 1)}(x)" /> の分布関数 <InlineMath math="\lambda_f(t)" /> を求め、<InlineMath math="f \in L^{2,\infty}" /> かつ <InlineMath math="f \notin L^2" /> であることを示せ。<InlineMath math="\|f\|_{2,\infty}" /> も求めよ。（Definition 1.4-1、Proposition 1.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < x < 1" /> で、<InlineMath math="f(x) > t" /> となるのは、<InlineMath math="x < t^{-2}" /> のときである。したがって、<InlineMath math="\lambda_f(t) = \min(1, t^{-2})" /> である。</p>
                        <p><InlineMath math="t\lambda_f(t)^{1/2}" /> は、<InlineMath math="t \le 1" /> では <InlineMath math="t \le 1" />、<InlineMath math="t \ge 1" /> では <InlineMath math="t\cdot t^{-1} = 1" /> である。よって、<InlineMath math="\displaystyle \|f\|_{2,\infty} = \sup_{t > 0}t\lambda_f(t)^{1/2} = 1" /> で、<InlineMath math="f \in L^{2,\infty}" /> である。一方、<InlineMath math="\displaystyle \|f\|_2^2 = \displaystyle \int_0^1\dfrac{dx}{x} = \infty" /> なので、<InlineMath math="f \notin L^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="1 \le p, q \le \infty" /> とする。ある定数 <InlineMath math="C" /> が存在して、すべての <InlineMath math="f \in \mathcal{S}(\mathbb{R})" /> に対し <InlineMath math="\|\hat{f}\|_q \le C\|f\|_p" /> が成り立つならば、<InlineMath math="\dfrac{1}{p} + \dfrac{1}{q} = 1" /> であることを、拡大 <InlineMath math="f_\lambda(x) = f(\lambda x)" /> を使って示せ。（Proposition 1.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f \ne 0" /> とし、<InlineMath math="\lambda > 0" /> に対し <InlineMath math="f_\lambda(x) = f(\lambda x)" /> とおく。<InlineMath math="\|f_\lambda\|_p = \lambda^{-1/p}\|f\|_p" /> である。また、<InlineMath math="\hat{f_\lambda}(\xi) = \lambda^{-1}\hat{f}(\xi/\lambda)" /> なので、<InlineMath math="\|\hat{f_\lambda}\|_q = \lambda^{-1 + 1/q}\|\hat{f}\|_q" /> である。仮定から、すべての <InlineMath math="\lambda > 0" /> に対し、次が成り立つ。</p>
                        <BlockMath math="\lambda^{-1 + 1/q}\|\hat{f}\|_q \le C\lambda^{-1/p}\|f\|_p" />
                        <p><InlineMath math="\|\hat{f}\|_q > 0" /> なので、<InlineMath math="\lambda \to \infty" /> と <InlineMath math="\lambda \to 0" /> の両方で成り立つためには、<InlineMath math="-1 + \dfrac{1}{q} = -\dfrac{1}{p}" />、すなわち <InlineMath math="\dfrac{1}{p} + \dfrac{1}{q} = 1" /> でなければならない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="1 \le p_0 < p_1 \le \infty" />、<InlineMath math="0 < \theta < 1" /> とし、<InlineMath math="\dfrac{1}{p} = \dfrac{1 - \theta}{p_0} + \dfrac{\theta}{p_1}" /> とする。このとき、<InlineMath math="f \in L^{p_0} \cap L^{p_1}" /> に対し、次を証明せよ。</p>
                    <BlockMath math="\|f\|_p \le \|f\|_{p_0}^{1 - \theta}\,\|f\|_{p_1}^{\theta}" />
                    <p>（Corollary 1.2-1 で <InlineMath math="T" /> を恒等作用素とした場合）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p_1 < \infty" /> の場合を示す。<InlineMath math="|f|^p = |f|^{p(1 - \theta)}|f|^{p\theta}" /> とし、ヘルダーの不等式を指数 <InlineMath math="a = \dfrac{p_0}{p(1 - \theta)}" />、<InlineMath math="b = \dfrac{p_1}{p\theta}" /> で使う。<InlineMath math="\dfrac{1}{a} + \dfrac{1}{b} = \dfrac{p(1 - \theta)}{p_0} + \dfrac{p\theta}{p_1} = 1" /> なので、次を得る。</p>
                        <BlockMath math="\begin{aligned}\int|f|^p &\le \left(\int|f|^{p_0}\right)^{1/a}\left(\int|f|^{p_1}\right)^{1/b} \\ &= \|f\|_{p_0}^{p(1 - \theta)}\|f\|_{p_1}^{p\theta}\end{aligned}" />
                        <p><InlineMath math="1/p" /> 乗すれば、主張を得る。<InlineMath math="p_1 = \infty" /> の場合は、<InlineMath math="|f|^p \le \|f\|_\infty^{p - p_0}|f|^{p_0}" /> から、<InlineMath math="\|f\|_p \le \|f\|_\infty^{1 - p_0/p}\|f\|_{p_0}^{p_0/p}" /> で、<InlineMath math="\theta = 1 - p_0/p" /> に対応する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="g \in L^1(\mathbb{R}^n)" /> とする。<InlineMath math="1 \le p \le \infty" /> に対し、<InlineMath math="\|g * f\|_p \le \|g\|_1\|f\|_p" />（<InlineMath math="f \in L^p" />）が成り立つことを、リース＝トーリンの補間定理を使って証明せよ。（Theorem 1.2-1、Theorem 1.3-2）</p>
                    <ExerciseSolution>
                        <p>作用素 <InlineMath math="Tf = g * f" /> を考える。<InlineMath math="p = 1" /> では、フビニの定理により、次が成り立つ。</p>
                        <BlockMath math="\|g * f\|_1 \le \iint|g(y)||f(x - y)|\, dy\,dx = \|g\|_1\|f\|_1" />
                        <p><InlineMath math="p = \infty" /> では、<InlineMath math="|g * f(x)| \le \displaystyle \int|g(y)||f(x - y)|\, dy \le \|g\|_1\|f\|_\infty" /> である。よって、<InlineMath math="T" /> は、<InlineMath math="L^1 \to L^1" />（定数 <InlineMath math="\|g\|_1" />）と、<InlineMath math="L^\infty \to L^\infty" />（定数 <InlineMath math="\|g\|_1" />）の有界作用素である。</p>
                        <p><InlineMath math="1 < p < \infty" /> に対し、<InlineMath math="\dfrac{1}{p} = \dfrac{1 - \theta}{1} + \dfrac{\theta}{\infty}" /> をとり（<InlineMath math="\theta = 1 - 1/p" />）、Theorem 1.2-1 を <InlineMath math="(p_0, q_0) = (1, 1)" />、<InlineMath math="(p_1, q_1) = (\infty, \infty)" /> に適用する。<InlineMath math="T" /> は <InlineMath math="L^p \to L^p" /> の有界作用素で、<InlineMath math="\|T\|_{p \to p} \le \|g\|_1^{1 - \theta}\|g\|_1^\theta = \|g\|_1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>位数 <InlineMath math="N" /> の巡回群 <InlineMath math="\mathbb{Z}_N" /> 上の関数 <InlineMath math="f" /> に対し、離散フーリエ変換を <InlineMath math="\displaystyle \hat{f}(k) = \displaystyle \sum_{m = 0}^{N - 1}f(m)e^{-2\pi ikm/N}" /> とする。<InlineMath math="\mathbb{Z}_N" /> 上の数え上げ測度に関するノルムで、<InlineMath math="1 \le p \le 2" /> のとき、次を証明せよ。</p>
                    <BlockMath math="\|\hat{f}\|_{p'} \le N^{1/p'}\,\|f\|_p" />
                    <p>（Theorem 1.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T f = \hat{f}" /> を考える。<InlineMath math="p = 1" /> では、<InlineMath math="\displaystyle |\hat{f}(k)| \le \displaystyle \sum_m|f(m)|" /> なので、<InlineMath math="\|\hat{f}\|_\infty \le \|f\|_1" /> である。<InlineMath math="p = 2" /> では、直交関係 <InlineMath math="\displaystyle \sum_ke^{2\pi ik(m - m')/N} = N\delta_{mm'}" /> により、<InlineMath math="\|\hat{f}\|_2^2 = N\|f\|_2^2" />、すなわち <InlineMath math="\|\hat{f}\|_2 = \sqrt{N}\|f\|_2" /> である。</p>
                        <p><InlineMath math="1 < p < 2" /> に対し、<InlineMath math="\dfrac{1}{p} = \dfrac{1 - \theta}{1} + \dfrac{\theta}{2}" /> をとると、<InlineMath math="\theta = 2\left(1 - \dfrac{1}{p}\right) = \dfrac{2}{p'}" /> である。出力側は、<InlineMath math="\dfrac{1}{q} = \dfrac{1 - \theta}{\infty} + \dfrac{\theta}{2} = \dfrac{1}{p'}" /> なので、<InlineMath math="q = p'" /> である。Theorem 1.2-1（有限集合の数え上げ測度に対しても成り立つ）により、次を得る。</p>
                        <BlockMath math="\|\hat{f}\|_{p'} \le 1^{1 - \theta}\left(\sqrt{N}\right)^\theta\|f\|_p = N^{1/p'}\|f\|_p" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
