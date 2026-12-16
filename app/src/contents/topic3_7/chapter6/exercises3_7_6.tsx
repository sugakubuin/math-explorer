import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_7_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>概収束と確率収束の定義を述べよ。また <InlineMath math="\Omega = [0, 1]" /> 上のルベーグ測度で <InlineMath math="X_n = 1_{[0, 1/n]}" /> とするとき、<InlineMath math="X_n" /> が 0 に概収束し、確率収束することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(\{\omega : X_n(\omega) \to X(\omega)\}) = 1" /> のとき概収束（Definition 6.1-1）、各 <InlineMath math="\varepsilon > 0" /> で <InlineMath math="P(|X_n - X| > \varepsilon) \to 0" /> のとき確率収束（Definition 6.2-1）という。</p>
                        <p><InlineMath math="\omega > 0" /> なら <InlineMath math="n > 1/\omega" /> で <InlineMath math="X_n(\omega) = 0" /> なので、<InlineMath math="X_n(\omega) \to 0" /> である。収束しない可能性があるのは <InlineMath math="\omega = 0" />（<InlineMath math="X_n(0) = 1" />）だけで、これは確率 0 なので概収束する。また <InlineMath math="0 < \varepsilon < 1" /> なら <InlineMath math="P(|X_n| > \varepsilon) = 1/n \to 0" /> なので、確率収束もする（Theorem 6.2-1 からも従う）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="X_n \sim \mathcal{N}(0, 1/n)" /> とする。<InlineMath math="X_n" /> が 0 に平均 2 乗収束し、確率収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E[X_n^2] = \mathrm{Var}(X_n) = 1/n \to 0" /> なので、0 に平均 2 乗収束（<InlineMath math="L^2" /> 収束）する。チェビシェフの不等式（Theorem 3.2-4）より</p>
                        <BlockMath math="P(|X_n| > \varepsilon) \le \frac{E[X_n^2]}{\varepsilon^2} = \frac{1}{n\varepsilon^2} \to 0" />
                        <p>なので確率収束する。これは Theorem 6.3-1 (1) の証明そのものである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="X_n \sim U(0, 1 + 1/n)" /> とする。<InlineMath math="X_n" /> が <InlineMath math="U(0, 1)" /> に分布収束することを、分布関数を計算して示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a_n = 1 + 1/n" /> とおくと、<InlineMath math="X_n" /> の分布関数は <InlineMath math="x < 0" /> で 0、<InlineMath math="0 \le x \le a_n" /> で <InlineMath math="x/a_n" />、<InlineMath math="x > a_n" /> で 1 である。<InlineMath math="0 \le x \le 1" /> なら <InlineMath math="x/a_n \to x" />、<InlineMath math="x > 1" /> なら十分大きい <InlineMath math="n" /> で <InlineMath math="a_n < x" /> となり値は 1、<InlineMath math="x < 0" /> なら 0 である。よって、すべての <InlineMath math="x" /> で <InlineMath math="U(0, 1)" /> の分布関数に収束し、Definition 6.4-1 より分布収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="X_n" /> は <InlineMath math="P(X_n = 1) = p_n" />、<InlineMath math="P(X_n = 0) = 1 - p_n" /> を満たすとする。(1) <InlineMath math="p \ge 1" /> について、<InlineMath math="X_n" /> が 0 に <InlineMath math="L^p" /> 収束することと <InlineMath math="p_n \to 0" /> が同値であることを示せ。(2) <InlineMath math="\displaystyle \sum_n p_n < \infty" /> なら <InlineMath math="X_n \to 0" /> a.s. であることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="|X_n|^p = X_n" /> なので <InlineMath math="E|X_n|^p = p_n" /> である。よって <InlineMath math="E|X_n - 0|^p \to 0" /> と <InlineMath math="p_n \to 0" /> は同値である。</p>
                        <p className="mt-4">(2) <InlineMath math="0 < \varepsilon < 1" /> なら <InlineMath math="P(|X_n| > \varepsilon) = p_n" />、<InlineMath math="\varepsilon \ge 1" /> なら 0 なので、<InlineMath math="\displaystyle \sum_n P(|X_n| > \varepsilon) \le \sum_n p_n < \infty" /> である。Theorem 6.1-2 より <InlineMath math="X_n \to 0" /> a.s. である。たとえば <InlineMath math="p_n = 1/n" /> なら (1) は成り立つが (2) の仮定は成り立たない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="X_n" /> が <InlineMath math="X" /> に平均 2 乗収束するなら、<InlineMath math="E[X_n] \to E[X]" /> かつ <InlineMath math="\mathrm{Var}(X_n) \to \mathrm{Var}(X)" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|Y\|_2 = (E[Y^2])^{1/2}" /> とおく。リアプノフの不等式（Proposition 3.4-1）より</p>
                        <BlockMath math="|E[X_n] - E[X]| \le E|X_n - X| \le \|X_n - X\|_2 \to 0" />
                        <p>である。また <InlineMath math="L^2" /> ノルムの三角不等式（ミンコフスキーの不等式）より <InlineMath math="\big|\|X_n\|_2 - \|X\|_2\big| \le \|X_n - X\|_2 \to 0" /> なので、<InlineMath math="E[X_n^2] \to E[X^2]" /> である。よって</p>
                        <BlockMath math="\begin{aligned} \mathrm{Var}(X_n) &= E[X_n^2] - (E[X_n])^2 \\ &\to E[X^2] - (E[X])^2 = \mathrm{Var}(X) \end{aligned}" />
                        <p>となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="X_1, X_2, \ldots" /> を <InlineMath math="\mathrm{Exp}(1)" /> の i.i.d. 列とし、<InlineMath math="M_n = \max(X_1, \ldots, X_n)" /> とする。<InlineMath math="M_n - \log n" /> が、分布関数 <InlineMath math="G(x) = \exp(-e^{-x})" /> をもつ分布（グンベル分布）に分布収束することを示せ。</p>
                    <ExerciseSolution>
                        <p>独立性より <InlineMath math="P(M_n \le t) = (1 - e^{-t})^n" />（<InlineMath math="t \ge 0" />）である。<InlineMath math="x \in \mathbb{R}" /> を固定すると、<InlineMath math="n > e^{-x}" /> では <InlineMath math="x + \log n > 0" /> なので</p>
                        <BlockMath math="P(M_n - \log n \le x) = \Big(1 - \frac{e^{-x}}{n}\Big)^n \to \exp(-e^{-x})" />
                        <p>である（<InlineMath math="(1 + a/n)^n \to e^a" /> を使った）。<InlineMath math="G" /> は連続で、すべての点で分布関数が収束するので、分布収束する。最大値は <InlineMath math="\log n" /> のように増え、その周りのゆらぎはグンベル分布で記述される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="\lambda > 0" /> とし、<InlineMath math="n > \lambda" /> について、<InlineMath math="X_n" /> は成功確率 <InlineMath math="\lambda/n" /> の独立な試行で初めて成功するまでの回数とする（<InlineMath math="P(X_n > k) = (1 - \lambda/n)^k" />、<InlineMath math="k = 0, 1, \ldots" />）。<InlineMath math="X_n / n" /> が <InlineMath math="\mathrm{Exp}(\lambda)" /> に分布収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x > 0" /> とする。<InlineMath math="X_n" /> は整数値なので <InlineMath math="P(X_n / n > x) = P(X_n > \lfloor nx \rfloor) = (1 - \lambda/n)^{\lfloor nx \rfloor}" /> である。対数をとると</p>
                        <BlockMath math="\lfloor nx \rfloor \log\Big(1 - \frac{\lambda}{n}\Big) = \frac{\lfloor nx \rfloor}{n} \cdot n\log\Big(1 - \frac{\lambda}{n}\Big) \to x \cdot (-\lambda)" />
                        <p>である（<InlineMath math="\lfloor nx \rfloor / n \to x" />、<InlineMath math="n\log(1 - \lambda/n) \to -\lambda" />）。よって <InlineMath math="P(X_n / n > x) \to e^{-\lambda x}" /> である。<InlineMath math="x \le 0" /> では <InlineMath math="P(X_n / n \le x) = 0" /> なので、分布関数はすべての点で <InlineMath math="\mathrm{Exp}(\lambda)" /> の分布関数に収束する。離散的な待ち時間を時間 <InlineMath math="1/n" /> の刻みで測ると、連続的な指数分布が現れる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="\sqrt{n}(T_n - 2)" /> が分散 <InlineMath math="3" />、平均 <InlineMath math="0" /> の正規分布に分布収束するとする。<InlineMath math="\sqrt{n}(T_n^2 - 4)" /> の極限分布を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(t) = t^2" /> とすると <InlineMath math="g'(2) = 4" /> である。Theorem 6.5-2（デルタ法）より、極限は <InlineMath math="4Z" /> の分布である。<InlineMath math="Z" /> の分散は <InlineMath math="3" /> なので、平均 <InlineMath math="0" />、分散 <InlineMath math="48" /> の正規分布である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="X_n \xrightarrow{P} X" /> かつ <InlineMath math="X_n \xrightarrow{P} Y" /> なら、<InlineMath math="X = Y" /> a.s. であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="|X - Y| > \varepsilon" /> なら、三角不等式より <InlineMath math="|X_n - X| > \varepsilon/2" /> または <InlineMath math="|X_n - Y| > \varepsilon/2" /> である。よってすべての <InlineMath math="n" /> について</p>
                        <BlockMath math="P(|X - Y| > \varepsilon) \le P\Big(|X_n - X| > \frac{\varepsilon}{2}\Big) + P\Big(|X_n - Y| > \frac{\varepsilon}{2}\Big)" />
                        <p>であり、右辺は <InlineMath math="n \to \infty" /> で 0 に収束する。左辺は <InlineMath math="n" /> によらないので <InlineMath math="P(|X - Y| > \varepsilon) = 0" /> である。<InlineMath math="\displaystyle \{X \ne Y\} = \bigcup_{k=1}^\infty \{|X - Y| > 1/k\}" /> なので、可算劣加法性より <InlineMath math="P(X \ne Y) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="X_n \xrightarrow{d} X" /> で、<InlineMath math="Y_n" /> は定数 <InlineMath math="c" /> に確率収束するとする（<InlineMath math="X_n" /> と <InlineMath math="Y_n" /> は同じ確率空間上にあるとする）。<InlineMath math="X_n + Y_n \xrightarrow{d} X + c" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> の分布関数を <InlineMath math="F" /> とすると、<InlineMath math="X + c" /> の分布関数は <InlineMath math="F(x - c)" /> である。<InlineMath math="x - c" /> を <InlineMath math="F" /> の連続点とし、<InlineMath math="\varepsilon > 0" /> を <InlineMath math="x - c \pm \varepsilon" /> が <InlineMath math="F" /> の連続点となるようにとる（不連続点は高々可算個なので、このような <InlineMath math="\varepsilon" /> はいくらでも小さくとれる）。</p>
                        <p><InlineMath math="X_n + Y_n \le x" /> かつ <InlineMath math="|Y_n - c| \le \varepsilon" /> なら <InlineMath math="X_n \le x - c + \varepsilon" /> であり、<InlineMath math="X_n \le x - c - \varepsilon" /> かつ <InlineMath math="|Y_n - c| \le \varepsilon" /> なら <InlineMath math="X_n + Y_n \le x" /> である。よって <InlineMath math="r_n = P(|Y_n - c| > \varepsilon)" /> とおくと</p>
                        <BlockMath math="\begin{aligned} P(X_n + Y_n \le x) &\le P(X_n \le x - c + \varepsilon) + r_n, \\ P(X_n + Y_n \le x) &\ge P(X_n \le x - c - \varepsilon) - r_n \end{aligned}" />
                        <p>である。<InlineMath math="r_n \to 0" /> と分布収束の定義より</p>
                        <BlockMath math="\begin{aligned} F(x - c - \varepsilon) &\le \liminf_n P(X_n + Y_n \le x) \\ &\le \limsup_n P(X_n + Y_n \le x) \le F(x - c + \varepsilon) \end{aligned}" />
                        <p>となる。<InlineMath math="\varepsilon \to 0" /> とすると、<InlineMath math="x - c" /> が連続点なので両端は <InlineMath math="F(x - c)" /> に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={11}>
                    <p><InlineMath math="X_n \xrightarrow{d} X" /> かつ <InlineMath math="\displaystyle \sup_n E[X_n^2] < \infty" /> なら、<InlineMath math="X" /> は可積分で <InlineMath math="E[X_n] \to E[X]" /> であることを示せ。ただし、スコロホッドの表現定理（Theorem 6.4-2）とヴィタリの収束定理（Theorem 6.3-2）を用いてよい。</p>
                    <ExerciseSolution>
                        <p>スコロホッドの表現定理より、<InlineMath math="(0, 1)" /> 上に <InlineMath math="Y_n \overset{d}{=} X_n" />、<InlineMath math="Y \overset{d}{=} X" />（同じ分布をもつ）で <InlineMath math="Y_n \to Y" /> a.s. となる確率変数がある。期待値は分布だけで決まるので（Theorem 3.1-1）、<InlineMath math="E[Y_n^2] = E[X_n^2]" /> は <InlineMath math="n" /> について有界である。Proposition 6.3-1 (1)（<InlineMath math="p = 2" />）より <InlineMath math="\{Y_n\}" /> は一様可積分である。</p>
                        <p>また Theorem 6.2-1 より <InlineMath math="Y_n \xrightarrow{P} Y" /> なので、ヴィタリの収束定理より <InlineMath math="Y" /> は可積分で <InlineMath math="E[Y_n] \to E[Y]" /> である。<InlineMath math="E|X| = E|Y| < \infty" />、<InlineMath math="E[X_n] = E[Y_n]" />、<InlineMath math="E[X] = E[Y]" /> なので、主張が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="6" number={12}>
                    <p><InlineMath math="X_n \xrightarrow{d} X" /> かつ <InlineMath math="a_n \to \infty" />（<InlineMath math="a_n > 0" /> は定数列）ならば、<InlineMath math="X_n / a_n \xrightarrow{P} 0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>定数列 <InlineMath math="1/a_n" /> は <InlineMath math="0" /> に確率収束する。Theorem 6.5-1 (2) より、積 <InlineMath math="X_n \cdot (1/a_n)" /> は <InlineMath math="0 \cdot X = 0" /> に分布収束する。</p>
                        <p>定数への分布収束は確率収束を意味する（Proposition 6.4-1）。よって <InlineMath math="X_n / a_n \xrightarrow{P} 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
