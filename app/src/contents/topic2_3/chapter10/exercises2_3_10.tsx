import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter10() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="10" number={1}>
                    <p>無限区間上の広義積分 <InlineMath math="\displaystyle \int_a^\infty f(x)\,dx" /> の定義を述べよ。また、<InlineMath math="\displaystyle \int_1^\infty x^{-p}\,dx" /> が収束する <InlineMath math="p" /> の範囲と、そのときの値を答えよ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="R > a" /> で <InlineMath math="f" /> が <InlineMath math="[a, R]" /> 上可積分で、極限 <InlineMath math="\displaystyle \lim_{R \to \infty}\int_a^R f(x)\,dx" /> が存在するとき、その値を <InlineMath math="\displaystyle \int_a^\infty f(x)\,dx" /> と書き、広義積分は収束するという（Definition 10.1-1）。</p>
                        <p className="mt-2"><InlineMath math="p \neq 1" /> のとき <InlineMath math="\displaystyle \int_1^R x^{-p}\,dx = \frac{R^{1-p} - 1}{1 - p}" />、<InlineMath math="p = 1" /> のとき <InlineMath math="\ln R" /> である。よって収束するのは <InlineMath math="p > 1" /> のときで、値は <InlineMath math="\frac{1}{p - 1}" /> である（Example 10.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={2}>
                    <p>被積分関数が端点 <InlineMath math="b" /> で無界になる場合の広義積分の定義を述べよ。また、<InlineMath math="\displaystyle \int_0^1 x^{-p}\,dx" />（<InlineMath math="p > 0" />）が収束する <InlineMath math="p" /> の範囲と、そのときの値を答えよ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="\varepsilon \in (0, b - a)" /> で <InlineMath math="f" /> が <InlineMath math="[a, b - \varepsilon]" /> 上可積分のとき、<InlineMath math="\displaystyle \lim_{\varepsilon \to 0+}\int_a^{b-\varepsilon} f(x)\,dx" /> が存在すれば、その値を広義積分 <InlineMath math="\displaystyle \int_a^b f(x)\,dx" /> と定める。左端点で無界な場合も同様である（Definition 10.2-1）。</p>
                        <p className="mt-2"><InlineMath math="p \neq 1" /> のとき <InlineMath math="\displaystyle \int_\varepsilon^1 x^{-p}\,dx = \frac{1 - \varepsilon^{1-p}}{1 - p}" />、<InlineMath math="p = 1" /> のとき <InlineMath math="-\ln\varepsilon" /> である。収束するのは <InlineMath math="0 < p < 1" /> のときで、値は <InlineMath math="\frac{1}{1 - p}" /> である（Example 10.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={3}>
                    <p>広義積分の絶対収束と条件収束の定義を述べ、両者の関係を述べよ。また、非負関数に対する比較判定法を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \int_a^\infty |f(x)|\,dx" /> が収束するとき絶対収束、<InlineMath math="\displaystyle \int_a^\infty f(x)\,dx" /> は収束するが絶対収束しないとき条件収束という（Definition 10.1-2）。絶対収束する広義積分は収束する（Proposition 10.1-1）。</p>
                        <p className="mt-2">比較判定法：<InlineMath math="0 \leq f \leq g" /> のとき、<InlineMath math="\displaystyle \int_a^\infty g" /> が収束すれば <InlineMath math="\displaystyle \int_a^\infty f" /> も収束し、<InlineMath math="\displaystyle \int_a^\infty f" /> が発散すれば <InlineMath math="\displaystyle \int_a^\infty g" /> も発散する（Theorem 10.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="10" number={4}>
                    <p>次の広義積分の値を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \int_0^\infty e^{-x}\,dx" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \int_0^\infty \frac{dx}{1 + x^2}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \int_0^1 \ln x\,dx" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\displaystyle \int_0^R e^{-x}\,dx = 1 - e^{-R} \to 1" /> である（Definition 10.1-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="\displaystyle \int_0^R \frac{dx}{1 + x^2} = \arctan R \to \frac{\pi}{2}" /> である（Example 10.1-2）。</p>
                        <p className="mt-4">(3) <InlineMath math="x = 0" /> で無界なので、<InlineMath math="\varepsilon \to 0+" /> の極限を考える（Definition 10.2-1）。<InlineMath math="(x\ln x - x)' = \ln x" /> より</p>
                        <BlockMath math="\int_\varepsilon^1 \ln x\,dx = -1 - \varepsilon\ln\varepsilon + \varepsilon" />
                        <p className="mt-2">である。<InlineMath math="\varepsilon\ln\varepsilon \to 0" />（問題 6.6 の (2)）なので、値は <InlineMath math="-1" /> である（Example 10.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={5}>
                    <p>比較判定法を用いて、次の広義積分の収束・発散を判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \int_1^\infty \frac{dx}{x^2 + x}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \int_2^\infty \frac{dx}{\ln x}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \int_1^\infty e^{-x^2}\,dx" /></p>
                    <ExerciseSolution>
                        <p>Theorem 10.3-1 を用いる。</p>
                        <p className="mt-4">(1) <InlineMath math="0 < \frac{1}{x^2 + x} \leq \frac{1}{x^2}" /> であり、<InlineMath math="\displaystyle \int_1^\infty x^{-2}\,dx" /> は収束するので、収束する。</p>
                        <p className="mt-4">(2) <InlineMath math="x \geq 2" /> では <InlineMath math="0 < \ln x < x" /> なので <InlineMath math="\frac{1}{\ln x} > \frac{1}{x}" /> である。<InlineMath math="\displaystyle \int_2^\infty \frac{dx}{x}" /> は発散するので、発散する。</p>
                        <p className="mt-4">(3) <InlineMath math="x \geq 1" /> では <InlineMath math="x^2 \geq x" /> なので <InlineMath math="0 < e^{-x^2} \leq e^{-x}" /> である。<InlineMath math="\displaystyle \int_1^\infty e^{-x}\,dx" /> は収束するので、収束する（Example 10.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={6}>
                    <p>積分判定法を述べ、それを用いて <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n^p}" /> が <InlineMath math="p > 1" /> で収束することを示せ。また、<InlineMath math="\displaystyle 1 < \sum_{n=1}^\infty \frac{1}{n^2} < 2" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> が <InlineMath math="[1, \infty)" /> 上で非負かつ単調減少ならば、<InlineMath math="\sum f(n)" /> と <InlineMath math="\displaystyle \int_1^\infty f(x)\,dx" /> は同時に収束または発散する（Theorem 10.3-2）。<InlineMath math="f(x) = x^{-p}" /> は非負単調減少で、<InlineMath math="p > 1" /> で <InlineMath math="\displaystyle \int_1^\infty x^{-p}\,dx" /> は収束する（問題 10.1）ので、<InlineMath math="\sum n^{-p}" /> は収束する。</p>
                        <p className="mt-2"><InlineMath math="n \geq 2" /> と <InlineMath math="x \in [n - 1, n]" /> について <InlineMath math="\frac{1}{n^2} \leq \frac{1}{x^2}" /> であり、<InlineMath math="n - 1 < x < n" /> では狭義の不等号が成り立つので、<InlineMath math="\displaystyle \frac{1}{n^2} < \int_{n-1}^n \frac{dx}{x^2}" /> である。<InlineMath math="n = 2, 3, \ldots" /> で和をとると</p>
                        <BlockMath math="\sum_{n=2}^\infty \frac{1}{n^2} < \int_1^\infty \frac{dx}{x^2} = 1" />
                        <p className="mt-2">である。よって <InlineMath math="\displaystyle 1 < \sum_{n=1}^\infty \frac{1}{n^2} < 1 + 1 = 2" /> である（Example 10.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={7}>
                    <p>次の主値積分の値を求めよ。</p>
                    <BlockMath math="\mathrm{P.V.}\int_{-1}^2 \frac{dx}{x}" />
                    <p className="mt-2">また、通常の広義積分 <InlineMath math="\displaystyle \int_{-1}^2 \frac{dx}{x}" /> は収束しないことを説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon > 0" /> について</p>
                        <BlockMath math="\begin{aligned} &\int_{-1}^{-\varepsilon}\frac{dx}{x} + \int_\varepsilon^2 \frac{dx}{x} \\ &\quad = (\ln\varepsilon - \ln 1) + (\ln 2 - \ln\varepsilon) \\ &\quad = \ln 2 \end{aligned}" />
                        <p className="mt-2">なので、主値は <InlineMath math="\ln 2" /> である（Definition 10.2-2）。</p>
                        <p className="mt-2">通常の広義積分では、<InlineMath math="0" /> の両側の極限を独立にとる必要がある。<InlineMath math="\displaystyle \int_\varepsilon^2 \frac{dx}{x} = \ln 2 - \ln\varepsilon \to \infty" /> なので、右側の広義積分がすでに発散し、全体も収束しない（Example 10.2-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="10" number={8}>
                    <p><InlineMath math="\displaystyle \int_1^\infty \frac{\sin x}{x}\,dx" /> は収束することを、部分積分を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R > 1" /> について、部分積分（Theorem 11.3-1）より</p>
                        <BlockMath math="\begin{aligned} \int_1^R \frac{\sin x}{x}\,dx &= \left[-\frac{\cos x}{x}\right]_1^R - \int_1^R \frac{\cos x}{x^2}\,dx \\ &= \cos 1 - \frac{\cos R}{R} - \int_1^R \frac{\cos x}{x^2}\,dx \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="R \to \infty" /> で <InlineMath math="\left|\frac{\cos R}{R}\right| \leq \frac{1}{R} \to 0" /> である。<InlineMath math="\left|\frac{\cos x}{x^2}\right| \leq \frac{1}{x^2}" /> で <InlineMath math="\displaystyle \int_1^\infty x^{-2}\,dx" /> は収束するので、比較判定法（Theorem 10.3-1）より <InlineMath math="\displaystyle \int_1^\infty \frac{\cos x}{x^2}\,dx" /> は絶対収束し、したがって収束する（Proposition 10.1-1）。</p>
                        <p className="mt-2">よって右辺は <InlineMath math="R \to \infty" /> で極限をもち、<InlineMath math="\displaystyle \int_1^\infty \frac{\sin x}{x}\,dx" /> は収束する（Example 10.3-4）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={9}>
                    <p><InlineMath math="\displaystyle \int_1^\infty \frac{|\sin x|}{x}\,dx" /> は発散することを示せ。問題 10.8 と合わせて、<InlineMath math="\displaystyle \int_1^\infty \frac{\sin x}{x}\,dx" /> は条件収束であることを結論せよ。</p>
                    <ExerciseSolution>
                        <p>自然数 <InlineMath math="k \geq 1" /> について、区間 <InlineMath math="[k\pi, (k + 1)\pi]" /> では <InlineMath math="\frac{1}{x} \geq \frac{1}{(k + 1)\pi}" /> なので</p>
                        <BlockMath math="\begin{aligned} \int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\,dx &\geq \frac{1}{(k + 1)\pi}\int_{k\pi}^{(k+1)\pi}|\sin x|\,dx \\ &= \frac{2}{(k + 1)\pi} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="\pi > 1" /> なので、<InlineMath math="R = (N + 1)\pi" /> について</p>
                        <BlockMath math="\int_1^R \frac{|\sin x|}{x}\,dx \geq \sum_{k=1}^N \frac{2}{(k + 1)\pi}" />
                        <p className="mt-2">である。右辺は調和級数の部分和の定数倍なので <InlineMath math="N \to \infty" /> で発散する。被積分関数は非負なので、<InlineMath math="\displaystyle \int_1^R" /> は <InlineMath math="R" /> について単調増加であり、広義積分は発散する。</p>
                        <p className="mt-2">問題 10.8 より <InlineMath math="\displaystyle \int_1^\infty \frac{\sin x}{x}\,dx" /> は収束するので、条件収束である（Definition 10.1-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={10}>
                    <p><InlineMath math="t > 0" /> について <InlineMath math="\displaystyle \int_0^\infty e^{-tx}\,dx = \frac{1}{t}" /> である。パラメータに関する微分と積分の交換を用いて、自然数 <InlineMath math="n" /> と <InlineMath math="t > 0" /> について</p>
                    <BlockMath math="\int_0^\infty x^ne^{-tx}\,dx = \frac{n!}{t^{n+1}}" />
                    <p className="mt-2">を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 0" /> のとき、<InlineMath math="\displaystyle \int_0^R e^{-tx}\,dx = \frac{1 - e^{-tR}}{t} \to \frac{1}{t}" /> である。</p>
                        <p className="mt-2"><InlineMath math="n" /> で成り立つとし、<InlineMath math="\displaystyle F_n(t) = \int_0^\infty x^ne^{-tx}\,dx = \frac{n!}{t^{n+1}}" /> とする。<InlineMath math="0 < \alpha < \beta" /> を任意にとり、<InlineMath math="t \in [\alpha, \beta]" /> で考える。<InlineMath math="f(x, t) = x^ne^{-tx}" /> と <InlineMath math="\frac{\partial f}{\partial t} = -x^{n+1}e^{-tx}" /> は連続で</p>
                        <BlockMath math="\left|\frac{\partial f}{\partial t}(x, t)\right| \leq x^{n+1}e^{-\alpha x}" />
                        <p className="mt-2">である。右辺は <InlineMath math="t" /> によらない。<InlineMath math="x^{n+1}e^{-\alpha x/2}" /> は <InlineMath math="[0, \infty)" /> 上で有界なので、ある定数 <InlineMath math="C" /> について <InlineMath math="x^{n+1}e^{-\alpha x} \leq Ce^{-\alpha x/2}" /> であり、比較判定法（Theorem 10.3-1）より <InlineMath math="\displaystyle \int_0^\infty x^{n+1}e^{-\alpha x}\,dx" /> は収束する。よって広義積分のライプニッツ則（Theorem 10.4-3）が適用でき</p>
                        <BlockMath math="F_n'(t) = -\int_0^\infty x^{n+1}e^{-tx}\,dx" />
                        <p className="mt-2">である。左辺は <InlineMath math="\frac{d}{dt}\frac{n!}{t^{n+1}} = -\frac{(n + 1)!}{t^{n+2}}" /> なので、<InlineMath math="\displaystyle \int_0^\infty x^{n+1}e^{-tx}\,dx = \frac{(n + 1)!}{t^{n+2}}" /> である。<InlineMath math="\alpha, \beta" /> は任意なので、すべての <InlineMath math="t > 0" /> で成り立つ（Example 10.4-5）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
