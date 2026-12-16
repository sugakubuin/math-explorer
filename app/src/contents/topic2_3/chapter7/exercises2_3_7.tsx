import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>関数列 <InlineMath math="\{f_n\}" /> が区間 <InlineMath math="I" /> 上で <InlineMath math="f" /> に各点収束することの定義を述べよ。また、<InlineMath math="[0, 1]" /> 上の <InlineMath math="f_n(x) = x^n" /> の各点極限を求め、連続性について何がわかるかを述べよ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="x \in I" /> について、数列 <InlineMath math="\{f_n(x)\}" /> が <InlineMath math="f(x)" /> に収束するとき、各点収束するという（Definition 7.1-1）。</p>
                        <p className="mt-2"><InlineMath math="0 \leq x < 1" /> ならば <InlineMath math="x^n \to 0" />、<InlineMath math="x = 1" /> ならば <InlineMath math="x^n = 1" /> である。よって極限関数は <InlineMath math="[0, 1)" /> で <InlineMath math="0" />、<InlineMath math="x = 1" /> で <InlineMath math="1" /> である。各 <InlineMath math="f_n" /> は連続だが、極限関数は <InlineMath math="x = 1" /> で連続でない。各点収束は連続性を保たない（Example 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>関数列の一様収束の定義を述べ、上限を用いた言い換えを述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="N" /> が存在し、<InlineMath math="n \geq N" /> ならばすべての <InlineMath math="x \in I" /> について <InlineMath math="|f_n(x) - f(x)| < \varepsilon" /> となるとき、<InlineMath math="f_n" /> は <InlineMath math="f" /> に <InlineMath math="I" /> 上で一様収束するという（Definition 7.2-1）。</p>
                        <p className="mt-2">これは <InlineMath math="\displaystyle \sup_{x \in I}|f_n(x) - f(x)| \to 0" />（<InlineMath math="n \to \infty" />）と同値である。一様収束すれば各点収束するが、逆は成り立たない（Proposition 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>一様収束によって保たれる性質を 2 つ述べよ。また、ディニの定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>連続関数の列が <InlineMath math="f" /> に一様収束すれば、<InlineMath math="f" /> も連続である（Theorem 7.3-1）。</p>
                        <p className="mt-2">閉区間 <InlineMath math="[a, b]" /> 上の連続関数の列が <InlineMath math="f" /> に一様収束すれば、<InlineMath math="\displaystyle \int_a^b f_n(x)\,dx \to \int_a^b f(x)\,dx" /> である（Theorem 7.3-2）。</p>
                        <p className="mt-2">ディニの定理：<InlineMath math="[a, b]" /> 上の連続関数の列が連続関数 <InlineMath math="f" /> に各点収束し、各 <InlineMath math="x" /> で <InlineMath math="\{f_n(x)\}" /> が単調ならば、収束は一様である（Theorem 7.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="f_n(x) = \frac{x}{n}" /> とする。</p>
                    <p className="mt-2">(1) <InlineMath math="f_n" /> は <InlineMath math="[0, 1]" /> 上で <InlineMath math="0" /> に一様収束することを示せ。</p>
                    <p className="mt-2">(2) <InlineMath math="f_n" /> は <InlineMath math="\mathbb{R}" /> 上で <InlineMath math="0" /> に各点収束するが、一様収束しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\displaystyle \sup_{x \in [0, 1]}\left|\frac{x}{n}\right| = \frac{1}{n} \to 0" /> なので、Proposition 7.2-1 より一様収束する。</p>
                        <p className="mt-4">(2) 各 <InlineMath math="x" /> について <InlineMath math="\frac{x}{n} \to 0" /> である。一方、<InlineMath math="x = n" /> とすると <InlineMath math="f_n(n) = 1" /> なので、<InlineMath math="\displaystyle \sup_{x \in \mathbb{R}}|f_n(x)| \geq 1" /> であり、<InlineMath math="0" /> に収束しない。よって一様収束しない（Proposition 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="f_n(x) = x^n" /> について、次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="[0, \frac{1}{2}]" /> 上で <InlineMath math="0" /> に一様収束する。</p>
                    <p className="mt-2">(2) <InlineMath math="[0, 1)" /> 上で <InlineMath math="0" /> に各点収束するが、一様収束しない。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\displaystyle \sup_{x \in [0, 1/2]} x^n = 2^{-n} \to 0" /> なので一様収束する（Proposition 7.2-1）。</p>
                        <p className="mt-4">(2) 各 <InlineMath math="x \in [0, 1)" /> で <InlineMath math="x^n \to 0" /> である。<InlineMath math="x = 2^{-1/n} \in [0, 1)" /> とすると <InlineMath math="x^n = \frac{1}{2}" /> なので、<InlineMath math="\displaystyle \sup_{x \in [0, 1)} x^n \geq \frac{1}{2}" /> であり、一様収束しない（Example 7.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="f_n(x) = n^2x(1 - x)^n" /> とする。<InlineMath math="f_n" /> は <InlineMath math="[0, 1]" /> 上で <InlineMath math="0" /> に各点収束するが、<InlineMath math="\displaystyle \int_0^1 f_n(x)\,dx \to 1" /> であることを示せ。このことから、収束が一様でないことを結論せよ。</p>
                    <ExerciseSolution>
                        <p>各点収束：<InlineMath math="f_n(0) = f_n(1) = 0" /> である。<InlineMath math="0 < x < 1" /> のとき <InlineMath math="b_n = n^2(1 - x)^n" /> とおくと、<InlineMath math="\frac{b_{n+1}}{b_n} = \left(\frac{n + 1}{n}\right)^2(1 - x) \to 1 - x < 1" /> である。比判定法（Theorem 3.5-2）より <InlineMath math="\sum b_n" /> は収束するので、<InlineMath math="b_n \to 0" /> であり（Proposition 3.5-1）、<InlineMath math="f_n(x) = xb_n \to 0" /> である。</p>
                        <p className="mt-2">積分：<InlineMath math="t = 1 - x" /> と置換すると</p>
                        <BlockMath math="\begin{aligned} \int_0^1 x(1 - x)^n\,dx &= \int_0^1 (1 - t)t^n\,dt \\ &= \frac{1}{n + 1} - \frac{1}{n + 2} = \frac{1}{(n + 1)(n + 2)} \end{aligned}" />
                        <p className="mt-2">なので、<InlineMath math="\displaystyle \int_0^1 f_n(x)\,dx = \frac{n^2}{(n + 1)(n + 2)} \to 1" /> である。</p>
                        <p className="mt-2">極限関数の積分は <InlineMath math="0" /> なので、積分と極限が交換できない。一様収束すれば交換できる（Theorem 7.3-2）ので、収束は一様でない（Example 7.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="f_n(x) = \frac{\sin nx}{n}" /> は <InlineMath math="\mathbb{R}" /> 上で <InlineMath math="0" /> に一様収束するが、導関数の列 <InlineMath math="\{f_n'\}" /> は <InlineMath math="0" /> に収束しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \sup_{x \in \mathbb{R}}|f_n(x)| = \frac{1}{n} \to 0" /> なので、<InlineMath math="0" /> に一様収束する（Proposition 7.2-1）。</p>
                        <p className="mt-2"><InlineMath math="f_n'(x) = \cos nx" /> である。<InlineMath math="x = 0" /> では <InlineMath math="f_n'(0) = 1" /> であり、<InlineMath math="0" /> に収束しない。<InlineMath math="x = \pi" /> では <InlineMath math="f_n'(\pi) = (-1)^n" /> であり、収束すらしない。極限関数 <InlineMath math="0" /> の導関数は <InlineMath math="0" /> なので、一様収束だけでは微分と極限は交換できない（§7.4 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="[0, 1]" /> 上の関数族 <InlineMath math="f_n(x) = x/(1 + nx)" />（<InlineMath math="n \geq 1" />）が、一様有界かつ同程度連続であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \leq f_n(x) \leq x \leq 1" /> なので一様有界である。導関数は <InlineMath math="f_n'(x) = 1/(1 + nx)^2" /> で、<InlineMath math="0 < f_n' \leq 1" /> である。平均値の定理より <InlineMath math="|f_n(x) - f_n(y)| \leq |x - y|" /> となる。<InlineMath math="\delta = \varepsilon" /> がすべての <InlineMath math="n" /> に使えるので、同程度連続である（Definition 7.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="f_n" />、<InlineMath math="g_n" /> を区間 <InlineMath math="I" /> 上の有界関数とし、<InlineMath math="I" /> 上で <InlineMath math="f_n \to f" />、<InlineMath math="g_n \to g" /> と一様収束するとする。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="f" /> と <InlineMath math="g" /> は有界である。</p>
                    <p className="mt-2">(2) <InlineMath math="f_ng_n" /> は <InlineMath math="fg" /> に <InlineMath math="I" /> 上で一様収束する。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\varepsilon = 1" /> に対して、<InlineMath math="n \geq N" /> で <InlineMath math="\displaystyle \sup_I|f_n - f| < 1" /> となる <InlineMath math="N" /> をとる（Definition 7.2-1）。<InlineMath math="|f_N| \leq M" /> とすると、すべての <InlineMath math="x" /> で <InlineMath math="|f(x)| < M + 1" /> である。<InlineMath math="g" /> も同様である。</p>
                        <p className="mt-4">(2) (1) より <InlineMath math="|f| \leq A" />、<InlineMath math="|g| \leq B" /> となる定数がある。ある <InlineMath math="N" /> 以降で <InlineMath math="\displaystyle \sup_I|g_n - g| < 1" /> なので、<InlineMath math="n \geq N" /> で <InlineMath math="|g_n| \leq B + 1" /> である。このとき</p>
                        <BlockMath math="\begin{aligned} |f_ng_n - fg| &\leq |f_n - f||g_n| + |f||g_n - g| \\ &\leq (B + 1)\sup_I|f_n - f| + A\sup_I|g_n - g| \end{aligned}" />
                        <p className="mt-2">である。右辺は <InlineMath math="x" /> によらず <InlineMath math="0" /> に収束するので、Proposition 7.2-1 より <InlineMath math="f_ng_n" /> は <InlineMath math="fg" /> に一様収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="f_n(x) = \frac{nx}{1 + n^2x^2}" /> とする。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="f_n" /> は <InlineMath math="[0, 1]" /> 上で <InlineMath math="0" /> に各点収束するが、一様収束しない。</p>
                    <p className="mt-2">(2) 任意の <InlineMath math="0 < a < 1" /> について、<InlineMath math="f_n" /> は <InlineMath math="[a, 1]" /> 上で <InlineMath math="0" /> に一様収束する。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f_n(0) = 0" /> である。<InlineMath math="x > 0" /> では <InlineMath math="0 < f_n(x) < \frac{nx}{n^2x^2} = \frac{1}{nx} \to 0" /> である。よって各点収束する。一方 <InlineMath math="f_n\left(\frac{1}{n}\right) = \frac{1}{2}" /> なので <InlineMath math="\displaystyle \sup_{[0, 1]} f_n \geq \frac{1}{2}" /> であり、一様収束しない（Proposition 7.2-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="x \in [a, 1]" /> について <InlineMath math="0 < f_n(x) < \frac{1}{nx} \leq \frac{1}{na}" /> である。<InlineMath math="\displaystyle \sup_{[a, 1]} f_n \leq \frac{1}{na} \to 0" /> なので一様収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={11}>
                    <p>区間 <InlineMath math="I" /> 上の一様連続関数の列 <InlineMath math="\{f_n\}" /> が <InlineMath math="f" /> に <InlineMath math="I" /> 上で一様収束するならば、<InlineMath math="f" /> も <InlineMath math="I" /> 上で一様連続であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon > 0" /> をとる。一様収束より、<InlineMath math="\displaystyle \sup_I|f_N - f| < \frac{\varepsilon}{3}" /> となる <InlineMath math="N" /> がある（Definition 7.2-1）。<InlineMath math="f_N" /> は一様連続なので、<InlineMath math="|x - y| < \delta" /> ならば <InlineMath math="|f_N(x) - f_N(y)| < \frac{\varepsilon}{3}" /> となる <InlineMath math="\delta > 0" /> がある（Definition 5.1-1）。<InlineMath math="|x - y| < \delta" /> ならば</p>
                        <BlockMath math="\begin{aligned} |f(x) - f(y)| &\leq |f(x) - f_N(x)| \\ &\quad + |f_N(x) - f_N(y)| + |f_N(y) - f(y)| \\ &< \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="\delta" /> は <InlineMath math="x, y" /> によらないので、<InlineMath math="f" /> は一様連続である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="7" number={12}>
                    <p><InlineMath math="[a, b]" /> 上の同程度連続な関数列 <InlineMath math="(f_n)" /> が、関数 <InlineMath math="f" /> に各点収束するならば、収束は一様であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon > 0" /> をとり、同程度連続性の <InlineMath math="\delta" /> を選ぶ。<InlineMath math="|x - y| < \delta" /> ならば <InlineMath math="|f_n(x) - f_n(y)| < \varepsilon" /> であり、<InlineMath math="n \to \infty" /> として <InlineMath math="|f(x) - f(y)| \leq \varepsilon" /> を得る。</p>
                        <p>有限個の点 <InlineMath math="r_1, \ldots, r_K" /> を、<InlineMath math="[a, b]" /> のどの点もどれかから <InlineMath math="\delta" /> 未満になるようにとる。各点収束より、十分大きい <InlineMath math="n" /> では、すべての <InlineMath math="k" /> で <InlineMath math="|f_n(r_k) - f(r_k)| < \varepsilon" /> となる。任意の <InlineMath math="x" /> に近い <InlineMath math="r_k" /> をとると、次を得る。</p>
                        <BlockMath math="\begin{aligned} |f_n(x) - f(x)| &\leq |f_n(x) - f_n(r_k)| \\ &\quad + |f_n(r_k) - f(r_k)| \\ &\quad + |f(r_k) - f(x)| \leq 3\varepsilon \end{aligned}" />
                        <p>右辺は <InlineMath math="x" /> によらないので、収束は一様である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
