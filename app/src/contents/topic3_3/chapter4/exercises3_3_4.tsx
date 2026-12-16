import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_3_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>測度空間 <InlineMath math="(X, \mathcal{A}, \mu)" /> と可測関数 <InlineMath math="f" /> について、次を定義せよ。</p>
                    <p>(1) <InlineMath math="1 \le p < \infty" /> のときの <InlineMath math="L^p" /> ノルム <InlineMath math="\|f\|_p" /></p>
                    <p>(2) 本質的上限 <InlineMath math="\|f\|_\infty" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\displaystyle \|f\|_p = \bigl(\int_X |f|^p \, d\mu\bigr)^{1/p}" /> である（Definition 4.1-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="\|f\|_\infty = \inf\{M \ge 0 \mid \mu(\{|f| > M\}) = 0\}" /> である。そのような <InlineMath math="M" /> がなければ <InlineMath math="\|f\|_\infty = \infty" /> とする（Definition 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>共役指数の定義を述べ、ヘルダーの不等式とミンコフスキーの不等式の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="1 < p < \infty" /> について <InlineMath math="1/p + 1/q = 1" /> を満たす <InlineMath math="q = p/(p - 1)" /> を共役指数という。<InlineMath math="p = 1" /> の共役指数は <InlineMath math="\infty" />、<InlineMath math="p = \infty" /> の共役指数は <InlineMath math="1" /> とする。</p>
                        <p className="mt-4">ヘルダーの不等式（Theorem 4.3-1）：<InlineMath math="1 \le p \le \infty" /> と共役指数 <InlineMath math="q" /> について、可測関数 <InlineMath math="f, g" /> に対し <InlineMath math="\|fg\|_1 \le \|f\|_p \|g\|_q" /> が成り立つ。</p>
                        <p className="mt-4">ミンコフスキーの不等式（Theorem 4.3-2）：<InlineMath math="1 \le p \le \infty" />、<InlineMath math="f, g \in L^p" /> について <InlineMath math="\|f + g\|_p \le \|f\|_p + \|g\|_p" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="\mathbb{R}" /> 上の <InlineMath math="f = 2 \cdot \mathbf{1}_{[0, 1]} + \mathbf{1}_{(1, 4]}" /> について、<InlineMath math="\|f\|_1" />、<InlineMath math="\|f\|_2" />、<InlineMath math="\|f\|_\infty" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は <InlineMath math="[0, 1]" /> で <InlineMath math="2" />、<InlineMath math="(1, 4]" /> で <InlineMath math="1" />、それ以外で <InlineMath math="0" /> である。</p>
                        <BlockMath math="\begin{aligned} \|f\|_1 &= 2 \cdot 1 + 1 \cdot 3 = 5, \\ \|f\|_2 &= (2^2 \cdot 1 + 1^2 \cdot 3)^{1/2} = \sqrt{7} \end{aligned}" />
                        <p>である。<InlineMath math="M < 2" /> ならば <InlineMath math="\{|f| > M\} \supset [0, 1]" /> は正の測度をもち、<InlineMath math="\{|f| > 2\} = \emptyset" /> なので、<InlineMath math="\|f\|_\infty = 2" /> である（Definition 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="(0, \infty)" /> 上の関数 <InlineMath math="f(x) = x^{-1/3}(1 + x)^{-1}" /> が <InlineMath math="L^p((0, \infty))" /> に属するような <InlineMath math="p \in [1, \infty]" /> をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(0, 1]" /> と <InlineMath math="[1, \infty)" /> に分けて調べる。<InlineMath math="1 \le p < \infty" /> とする。</p>
                        <p><b><InlineMath math="(0, 1]" /> 上</b>：<InlineMath math="1 \le 1 + x \le 2" /> なので <InlineMath math="2^{-p} x^{-p/3} \le |f|^p \le x^{-p/3}" /> である。Example 3.5-1 より、<InlineMath math="\displaystyle \int_{(0, 1]} |f|^p < \infty" /> となるのは <InlineMath math="p/3 < 1" />、すなわち <InlineMath math="p < 3" /> のときである。</p>
                        <p><b><InlineMath math="[1, \infty)" /> 上</b>：<InlineMath math="x \le 1 + x \le 2x" /> なので <InlineMath math="2^{-p} x^{-4p/3} \le |f|^p \le x^{-4p/3}" /> である。<InlineMath math="4p/3 > 1" /> は <InlineMath math="p \ge 1" /> で常に成り立つので、積分は有限である。</p>
                        <p className="mt-4"><InlineMath math="p = \infty" /> については、<InlineMath math="x \to 0" /> で <InlineMath math="f(x) \to \infty" /> なので、任意の <InlineMath math="M" /> について <InlineMath math="\{f > M\}" /> は <InlineMath math="0" /> の近くの区間を含み、正の測度をもつ。よって <InlineMath math="f \notin L^\infty" /> である。</p>
                        <p className="mt-4">以上より、<InlineMath math="f \in L^p((0, \infty))" /> となるのは <InlineMath math="1 \le p < 3" /> のときである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="f \in L^2([0, 1])" /> とする。</p>
                    <p>(1) <InlineMath math="\displaystyle \int_0^1 |f| \, dx \le \|f\|_2" /> を示せ。</p>
                    <p>(2) <InlineMath math="\displaystyle \int_0^1 \sqrt{x}\,|f(x)| \, dx \le \|f\|_2 / \sqrt{2}" /> を示せ。</p>
                    <p>(3) <InlineMath math="f(x) = \sqrt{x}" /> のとき、(2) で等号が成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="|f|" /> と定数関数 <InlineMath math="1" /> にコーシー＝シュワルツの不等式（Theorem 4.3-1、<InlineMath math="p = q = 2" />）を使うと、<InlineMath math="\displaystyle \int_0^1 |f| \cdot 1 \le \|f\|_2 \|1\|_2 = \|f\|_2" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="g(x) = \sqrt{x}" /> とすると <InlineMath math="\displaystyle \|g\|_2^2 = \int_0^1 x \, dx = 1/2" /> なので、コーシー＝シュワルツの不等式より</p>
                        <BlockMath math="\int_0^1 \sqrt{x}\,|f(x)| \, dx \le \|g\|_2 \|f\|_2 = \frac{\|f\|_2}{\sqrt{2}}" />
                        <p>である。</p>
                        <p className="mt-4">(3) <InlineMath math="f(x) = \sqrt{x}" /> のとき、左辺は <InlineMath math="\displaystyle \int_0^1 x \, dx = 1/2" />、右辺は <InlineMath math="\|f\|_2/\sqrt{2} = (1/\sqrt{2})/\sqrt{2} = 1/2" /> であり、等号が成り立つ。<InlineMath math="f" /> が <InlineMath math="g" /> の定数倍のとき、ヤングの不等式（Lemma 4.3-1）が各点で等号になるからである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>実数値の <InlineMath math="L^2([-1, 1])" /> において、<InlineMath math="1" /> と <InlineMath math="x" /> が張る部分空間 <InlineMath math="M" /> への <InlineMath math="f(x) = x^2" /> の直交射影 <InlineMath math="g" /> を求め、距離 <InlineMath math="\|f - g\|_2" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M" /> は2次元の部分空間であり、有限次元なので閉である。<InlineMath math="g = a + bx" /> とおく。射影定理（Theorem 4.6-2）より、<InlineMath math="f - g \perp M" /> となる <InlineMath math="g \in M" /> がただ一つあり、それが射影である。条件は</p>
                        <BlockMath math="\begin{aligned} \langle x^2 - a - bx, 1 \rangle &= \frac{2}{3} - 2a = 0, \\ \langle x^2 - a - bx, x \rangle &= -\frac{2}{3}b = 0 \end{aligned}" />
                        <p>である（<InlineMath math="\displaystyle \int_{-1}^1 x^3 \, dx = \int_{-1}^1 x \, dx = 0" />、<InlineMath math="\displaystyle \int_{-1}^1 x^2 \, dx = 2/3" /> を使った）。よって <InlineMath math="a = 1/3" />、<InlineMath math="b = 0" /> であり、<InlineMath math="g = 1/3" /> である。距離は</p>
                        <BlockMath math="\begin{aligned} \|f - g\|_2^2 &= \int_{-1}^1 \Bigl(x^4 - \frac{2}{3}x^2 + \frac{1}{9}\Bigr) dx \\ &= \frac{2}{5} - \frac{4}{9} + \frac{2}{9} = \frac{8}{45} \end{aligned}" />
                        <p>より <InlineMath math="\|f - g\|_2 = \sqrt{8/45} = 2\sqrt{10}/15" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="a > 0" />、<InlineMath math="1 \le p < \infty" /> とし、<InlineMath math="[0, 1]" /> 上で <InlineMath math="f_n = n^a \mathbf{1}_{[0, 1/n]}" /> とする。</p>
                    <p>(1) <InlineMath math="f_n" /> は <InlineMath math="0" /> に概収束かつ測度収束することを示せ。</p>
                    <p>(2) <InlineMath math="f_n" /> が <InlineMath math="L^p" /> で <InlineMath math="0" /> に収束するための <InlineMath math="a, p" /> の条件を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x > 0" /> ならば、<InlineMath math="n > 1/x" /> で <InlineMath math="f_n(x) = 0" /> なので、<InlineMath math="f_n \to 0" /> は <InlineMath math="\{0\}" /> の外で成り立ち、概収束する。<InlineMath math="\varepsilon > 0" /> について <InlineMath math="\lambda(\{|f_n| \ge \varepsilon\}) \le \lambda([0, 1/n]) = 1/n \to 0" /> なので、測度収束もする。</p>
                        <p className="mt-4">(2) 次のように計算できる。</p>
                        <BlockMath math="\|f_n\|_p^p = n^{ap} \cdot \frac{1}{n} = n^{ap - 1}" />
                        <p>なので、<InlineMath math="\|f_n\|_p \to 0" /> となるのは <InlineMath math="ap < 1" /> のときであり、そのときに限る（<InlineMath math="ap = 1" /> では <InlineMath math="\|f_n\|_p = 1" />、<InlineMath math="ap > 1" /> では発散）。たとえば <InlineMath math="a = 1/2" /> ならば <InlineMath math="p = 1" /> では <InlineMath math="L^1" /> 収束するが、<InlineMath math="p = 2" /> では <InlineMath math="L^2" /> 収束しない。概収束や測度収束から <InlineMath math="L^p" /> 収束は従わない（Proposition 4.4-1 の逆は成り立たない）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="\mu(X) < \infty" />、<InlineMath math="1 \le p < r < \infty" /> とする。可測関数列 <InlineMath math="f_n" /> が <InlineMath math="f" /> に概収束し、<InlineMath math="\displaystyle \sup_n \|f_n\|_r \le C < \infty" /> を満たすならば、<InlineMath math="\|f_n - f\|_p \to 0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（極限の評価）</b>：<InlineMath math="|f_n|^r \to |f|^r" /> a.e. なので、ファトゥの補題（Corollary 3.4-1）より <InlineMath math="\int |f|^r \le C^r" />、すなわち <InlineMath math="\|f\|_r \le C" /> である。ミンコフスキーの不等式より <InlineMath math="\|f_n - f\|_r \le 2C" /> である。</p>
                        <p className="mt-4"><b>Step 2（小さい集合上の評価）</b>：可測集合 <InlineMath math="E" /> について、<InlineMath math="|f_n - f|^p" /> と <InlineMath math="\mathbf{1}_E" /> にヘルダーの不等式を指数 <InlineMath math="r/p" /> とその共役指数で使うと（Proposition 4.3-1 の証明と同様）</p>
                        <BlockMath math="\begin{aligned} \int_E |f_n - f|^p &\le \|f_n - f\|_r^p \, \mu(E)^{1 - p/r} \\ &\le (2C)^p \mu(E)^{1 - p/r} \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 3（エゴロフの定理）</b>：<InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="(2C)^p \delta^{1 - p/r} < \varepsilon/2" /> となる <InlineMath math="\delta > 0" /> をとる。エゴロフの定理（Theorem 2.5-1）より、<InlineMath math="\mu(E) < \delta" /> で <InlineMath math="X \setminus E" /> 上で <InlineMath math="f_n \to f" /> が一様収束するような <InlineMath math="E" /> がある。十分大きい <InlineMath math="n" /> で <InlineMath math="\displaystyle \sup_{X \setminus E} |f_n - f|^p \, \mu(X) < \varepsilon/2" /> となるので、</p>
                        <BlockMath math="\begin{aligned} \|f_n - f\|_p^p &= \int_{X \setminus E} |f_n - f|^p + \int_E |f_n - f|^p \\ &< \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon \end{aligned}" />
                        <p>である。よって <InlineMath math="\|f_n - f\|_p \to 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="1 \le p < s < r < \infty" /> とし、<InlineMath math="0 < \theta < 1" /> を <InlineMath math="\dfrac{1}{s} = \dfrac{\theta}{p} + \dfrac{1 - \theta}{r}" /> で定める。<InlineMath math="f \in L^p \cap L^r" /> ならば <InlineMath math="f \in L^s" /> であり、</p>
                    <BlockMath math="\|f\|_s \le \|f\|_p^\theta \, \|f\|_r^{1 - \theta}" />
                    <p>が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha = \dfrac{p}{\theta s}" />、<InlineMath math="\beta = \dfrac{r}{(1 - \theta)s}" /> とおく。<InlineMath math="\theta" /> の定義の両辺に <InlineMath math="s" /> を掛けると</p>
                        <BlockMath math="\frac{1}{\alpha} + \frac{1}{\beta} = \frac{\theta s}{p} + \frac{(1 - \theta)s}{r} = 1" />
                        <p>であり、2つの項はともに正なので <InlineMath math="\alpha, \beta > 1" /> は互いに共役指数である。</p>
                        <p className="mt-4"><InlineMath math="|f|^s = |f|^{\theta s} \cdot |f|^{(1 - \theta)s}" /> にヘルダーの不等式（Theorem 4.3-1）を指数 <InlineMath math="\alpha, \beta" /> で使うと</p>
                        <BlockMath math="\int |f|^s \le \Bigl(\int |f|^{\theta s \alpha}\Bigr)^{1/\alpha} \Bigl(\int |f|^{(1 - \theta)s\beta}\Bigr)^{1/\beta}" />
                        <p>である。<InlineMath math="\theta s \alpha = p" />、<InlineMath math="(1 - \theta)s\beta = r" /> なので、右辺は</p>
                        <BlockMath math="\|f\|_p^{p/\alpha} \|f\|_r^{r/\beta} = \|f\|_p^{\theta s} \|f\|_r^{(1 - \theta)s}" />
                        <p>であり、有限である。よって <InlineMath math="f \in L^s" /> であり、両辺の <InlineMath math="1/s" /> 乗をとると主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="f \in L^1(\mathbb{R})" /> ならば</p>
                    <BlockMath math="\lim_{t \to \infty} \int_{\mathbb{R}} f(x) \cos(tx) \, dx = 0" />
                    <p>であることを証明せよ（リーマン＝ルベーグの補題）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I_t(f) = \int f(x)\cos(tx) \, dx" /> とおく。<InlineMath math="|\cos| \le 1" /> なので <InlineMath math="I_t" /> は線形で <InlineMath math="|I_t(f)| \le \|f\|_1" /> を満たす（Proposition 3.5-1）。</p>
                        <p className="mt-4"><b>Step 1（区間の特性関数）</b>：<InlineMath math="f = \mathbf{1}_{[a, b]}" /> ならば、<InlineMath math="t > 0" /> について</p>
                        <BlockMath math="|I_t(f)| = \Bigl|\frac{\sin(tb) - \sin(ta)}{t}\Bigr| \le \frac{2}{t} \to 0" />
                        <p>である。線形性より、区間の特性関数の有限な線形結合（階段関数）<InlineMath math="\varphi" /> についても <InlineMath math="I_t(\varphi) \to 0" /> である。</p>
                        <p className="mt-4"><b>Step 2（階段関数による近似）</b>：<InlineMath math="\varepsilon > 0" /> とする。Theorem 4.5-2 より <InlineMath math="\|f - g\|_1 < \varepsilon/2" /> となる <InlineMath math="g \in C_c(\mathbb{R})" /> がある。<InlineMath math="\operatorname{supp} g \subset [-R, R]" /> とすると、<InlineMath math="g" /> は一様連続なので、<InlineMath math="[-R, R]" /> を十分細かく等分し、各小区間上で <InlineMath math="g" /> の左端の値をとる階段関数 <InlineMath math="\varphi" /> は <InlineMath math="\sup |g - \varphi| < \varepsilon/(8R)" /> を満たす（<InlineMath math="[-R, R]" /> の外では <InlineMath math="\varphi = 0" />）。よって <InlineMath math="\|g - \varphi\|_1 < \varepsilon/4" /> である。</p>
                        <p className="mt-4"><b>Step 3（結論）</b>：Step 1 より、十分大きい <InlineMath math="t" /> で <InlineMath math="|I_t(\varphi)| < \varepsilon/4" /> である。このとき</p>
                        <BlockMath math="\begin{aligned} |I_t(f)| &\le |I_t(f - \varphi)| + |I_t(\varphi)| \\ &\le \|f - g\|_1 + \|g - \varphi\|_1 + |I_t(\varphi)| \\ &< \frac{\varepsilon}{2} + \frac{\varepsilon}{4} + \frac{\varepsilon}{4} = \varepsilon \end{aligned}" />
                        <p>である。よって <InlineMath math="I_t(f) \to 0" /> である。これは §4.5 備考の稠密論法の典型例である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
