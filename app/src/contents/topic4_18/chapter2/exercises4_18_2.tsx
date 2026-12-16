import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_18_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>独立で平均 <InlineMath math="0" /> の三角配列について、リンデベルグ条件を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle s_n^2 = \sum_k E[X_{nk}^2]" /> として、すべての <InlineMath math="\varepsilon > 0" /> で次が成り立つことである（Definition 2.1-1）。</p>
                        <BlockMath math="\frac{1}{s_n^2} \sum_k E\big[ X_{nk}^2 ; |X_{nk}| > \varepsilon s_n \big] \to 0" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="X_i" /> が <InlineMath math="\pm 1" /> を等確率でとる独立な列とする。<InlineMath math="n = 400" /> のとき、<InlineMath math="S_n / \sqrt{n}" /> の分布関数と標準正規分布の分布関数の差について、ベリー＝エセーンの定理の上界（定数 <InlineMath math="4.5" />）を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\rho = E|X_1|^3 = 1" /> だから、上界は <InlineMath math="4.5 / \sqrt{400} = 0.225" /> である（Theorem 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p>次の分布の最大間隔を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\{ 1, 4, 7 \}" /> の上の一様分布。</p>
                    <p className="mt-2">(2) <InlineMath math="\{ 0, 2, 3 \}" /> の上の一様分布。</p>
                    <ExerciseSolution>
                        <p>(1) 値の差は <InlineMath math="3" />、<InlineMath math="6" /> で、すべて <InlineMath math="3" /> の倍数である。最大間隔は <InlineMath math="3" /> である。</p>
                        <p className="mt-2">(2) 値の差は <InlineMath math="2" />、<InlineMath math="3" />、<InlineMath math="1" /> で、最大公約数は <InlineMath math="1" /> である。最大間隔は <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="X_k" /> が独立で、<InlineMath math="\pm \sqrt{k}" /> を等確率でとる。<InlineMath math="S_n = X_1 + \cdots + X_n" /> を適当に正規化すると標準正規分布に収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle s_n^2 = \sum_{k \leq n} k = n(n+1)/2" /> である。<InlineMath math="k \leq n" /> で <InlineMath math="|X_k| \leq \sqrt{n}" /> であり、<InlineMath math="\sqrt{n}/s_n \to 0" /> だから、大きい <InlineMath math="n" /> では <InlineMath math="|X_k| > \varepsilon s_n" /> となる項はない。リンデベルグ条件が成り立つので、<InlineMath math="S_n / s_n \xrightarrow{d} N(0,1)" /> である（Theorem 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p>独立な <InlineMath math="X_k" /> が、<InlineMath math="\pm 1" /> をそれぞれ確率 <InlineMath math="(1 - k^{-2})/2" /> で、<InlineMath math="\pm k" /> をそれぞれ確率 <InlineMath math="k^{-2}/2" /> でとる。<InlineMath math="S_n/\sqrt{n}" /> が標準正規分布に収束し、一方で <InlineMath math="\mathrm{Var}(S_n)/n \to 2" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Var}(X_k) = (1 - k^{-2}) + 1 = 2 - k^{-2}" /> だから、<InlineMath math="\mathrm{Var}(S_n)/n \to 2" /> である。</p>
                        <p className="mt-2"><InlineMath math="\eta_k" /> を <InlineMath math="X_k" /> の符号とすると、<InlineMath math="\eta_k" /> は独立な公平な符号である。<InlineMath math="\displaystyle \sum P(X_k \neq \eta_k) = \sum k^{-2} < \infty" /> なので、ボレル＝カンテリの補題より、有限個を除き <InlineMath math="X_k = \eta_k" /> である。よって <InlineMath math="\displaystyle (S_n - \sum_{k \leq n} \eta_k)/\sqrt{n} \to 0" /> a.s. となる。<InlineMath math="\displaystyle \sum \eta_k / \sqrt{n}" /> は標準正規分布に収束するので、スルツキーの定理より結論を得る。この列ではリンデベルグ条件は成り立たない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="N_n" /> が平均 <InlineMath math="n" /> のポアソン分布に従うとき、<InlineMath math="\sqrt{2 \pi n} \, P(N_n = n) \to 1" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N_n" /> は、平均 <InlineMath math="1" /> のポアソン変数の独立な <InlineMath math="n" /> 個の和と同じ分布をもつ。<InlineMath math="X_k" /> を平均 <InlineMath math="1" /> のポアソン変数から <InlineMath math="1" /> を引いたものとすると、最大間隔は <InlineMath math="1" />、分散は <InlineMath math="1" /> である。局所極限定理を <InlineMath math="x = 0" /> で使うと（Theorem 2.3-1）</p>
                        <BlockMath math="\sqrt{n} \, P(N_n - n = 0) \to \frac{1}{\sqrt{2\pi}}" />
                        <p className="mt-2">を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="Z" /> を標準正規変数とし、<InlineMath math="X = (Z^2 - 1)/\sqrt{2}" /> とする。<InlineMath math="\mu_3 = E[X^3]" /> を求め、<InlineMath math="n = 50" /> の第1次エッジワース近似の <InlineMath math="x = 0" /> での値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E[(Z^2 - 1)^3] = 15 - 9 + 3 - 1 = 8" /> だから、<InlineMath math="\mu_3 = 8 / 2^{3/2} = 2\sqrt{2}" /> である。<InlineMath math="G_n(0) = 0.5 + \mu_3 \phi(0)/(6 \sqrt{n})" /> であり（Definition 2.4-1）</p>
                        <BlockMath math="G_{50}(0) \approx 0.5 + \frac{2.828 \times 0.399}{6 \times 7.071} \approx 0.527" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>独立な <InlineMath math="X_k" /> が平均 <InlineMath math="0" /> で <InlineMath math="|X_k| \leq c" /> を満たし、<InlineMath math="\displaystyle s_n^2 = \sum_{k \leq n} \mathrm{Var}(X_k) \to \infty" /> とする。このとき級数 <InlineMath math="\displaystyle \sum X_k" /> は確率 <InlineMath math="1" /> では収束しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s_n \to \infty" /> なので、大きい <InlineMath math="n" /> では <InlineMath math="|X_k| > \varepsilon s_n" /> となる項はなく、リンデベルグ条件が成り立つ。よって <InlineMath math="S_n / s_n \xrightarrow{d} N(0,1)" /> である（Theorem 2.1-1）。</p>
                        <p className="mt-2"><InlineMath math="S_n" /> がほとんど確実に有限な値に収束するならば、<InlineMath math="S_n / s_n \to 0" /> a.s. となり、分布収束の極限は <InlineMath math="0" /> でなければならない。これは極限が標準正規分布であることに反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p>整数値の独立同分布な <InlineMath math="X_k" /> が平均 <InlineMath math="0" />、分散 <InlineMath math="\sigma^2 > 0" /> で、最大間隔が <InlineMath math="1" /> とする。<InlineMath math="S_n" /> の和が <InlineMath math="0" /> になる回数の期待値は無限大であることを示せ。</p>
                    <BlockMath math="\sum_{n=1}^{\infty} P(S_n = 0) = \infty" />
                    <ExerciseSolution>
                        <p><InlineMath math="X_1" /> は整数値で最大間隔が <InlineMath math="1" /> だから、<InlineMath math="a = 0" />、<InlineMath math="h = 1" /> にとれる。局所極限定理を <InlineMath math="x = 0" /> で使うと（Theorem 2.3-1）</p>
                        <BlockMath math="\sqrt{n} \, P(S_n = 0) \to \frac{1}{\sqrt{2 \pi \sigma^2}} > 0" />
                        <p className="mt-2">である。よってある <InlineMath math="c > 0" /> と <InlineMath math="n_0" /> で、<InlineMath math="n \geq n_0" /> のとき <InlineMath math="P(S_n = 0) \geq c/\sqrt{n}" /> となる。<InlineMath math="\displaystyle \sum n^{-1/2}" /> は発散するので、結論を得る。期待値は、定義関数の和の期待値としてこの級数に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p>分布関数 <InlineMath math="F_n" /> の特性関数 <InlineMath math="\varphi_n" /> が、すべての <InlineMath math="T > 0" /> で次を満たすとする。このとき <InlineMath math="\displaystyle \sup_x |F_n(x) - \Phi(x)| \to 0" /> を示せ。</p>
                    <BlockMath math="\int_{-T}^{T} \left| \frac{\varphi_n(t) - e^{-t^2/2}}{t} \right| dt \to 0" />
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi" /> の導関数は <InlineMath math="m = 1/\sqrt{2\pi}" /> 以下で、可積分である。エセーンの平滑化不等式より（Theorem 2.2-1）</p>
                        <BlockMath math="\sup |F_n - \Phi| \leq \frac1\pi I_n(T) + \frac{24 m}{\pi T}" />
                        <p className="mt-2">となる。ここで <InlineMath math="I_n(T)" /> は問題の積分である。<InlineMath math="n \to \infty" /> で上極限をとると <InlineMath math="24 m/(\pi T)" /> 以下になる。<InlineMath math="T" /> は任意に大きくできるので、左辺は <InlineMath math="0" /> に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
