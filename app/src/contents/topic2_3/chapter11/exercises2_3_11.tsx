import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter11() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="11" number={1}>
                    <p><InlineMath math="[a, b]" /> 上で <InlineMath math="f_n" /> が <InlineMath math="f" /> に一様収束するとき、積分の差を評価する不等式を述べよ。また、各点収束だけでは積分と極限が交換できないことを示す例を一つ述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_n" />、<InlineMath math="f" /> が可積分ならば</p>
                        <BlockMath math="\begin{aligned} &\left|\int_a^b f_n(x)\,dx - \int_a^b f(x)\,dx\right| \\ &\quad \leq (b - a)\sup_{x \in [a, b]}|f_n(x) - f(x)| \end{aligned}" />
                        <p className="mt-2">である（Proposition 11.1-1）。一様収束すれば右辺は <InlineMath math="0" /> に収束する。</p>
                        <p className="mt-2"><InlineMath math="f_n(x) = n^2x(1 - x)^n" /> は <InlineMath math="[0, 1]" /> 上で <InlineMath math="0" /> に各点収束するが、<InlineMath math="\displaystyle \int_0^1 f_n\,dx \to 1" /> である（問題 7.6）。高さが増えながら幅が縮む山も同様の例である（Example 11.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={2}>
                    <p>置換積分の定理を述べよ。また、<InlineMath math="\displaystyle \int_0^1 x\sqrt{1 - x^2}\,dx" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\phi" /> が <InlineMath math="[\alpha, \beta]" /> 上で <InlineMath math="C^1" /> 級、<InlineMath math="f" /> が <InlineMath math="\phi" /> の値域で連続ならば</p>
                        <BlockMath math="\begin{aligned} &\int_{\phi(\alpha)}^{\phi(\beta)} f(x)\,dx \\ &\quad = \int_\alpha^\beta f(\phi(t))\phi'(t)\,dt \end{aligned}" />
                        <p className="mt-2">である（Theorem 11.2-1）。</p>
                        <p className="mt-2"><InlineMath math="u = 1 - x^2" /> とおくと <InlineMath math="du = -2x\,dx" /> で、<InlineMath math="x = 0, 1" /> に <InlineMath math="u = 1, 0" /> が対応する。</p>
                        <BlockMath math="\int_0^1 x\sqrt{1 - x^2}\,dx = \frac{1}{2}\int_0^1 \sqrt{u}\,du = \frac{1}{2} \cdot \frac{2}{3} = \frac{1}{3}" />
                        <p className="mt-2">である（Example 11.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={3}>
                    <p>部分積分の定理を述べよ。また、<InlineMath math="\displaystyle \int_0^1 xe^x\,dx" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" />、<InlineMath math="g" /> が <InlineMath math="[a, b]" /> 上で <InlineMath math="C^1" /> 級ならば</p>
                        <BlockMath math="\begin{aligned} \int_a^b f(x)g'(x)\,dx &= \left[f(x)g(x)\right]_a^b \\ &\quad - \int_a^b f'(x)g(x)\,dx \end{aligned}" />
                        <p className="mt-2">である（Theorem 11.3-1）。</p>
                        <p className="mt-2"><InlineMath math="f(x) = x" />、<InlineMath math="g(x) = e^x" /> とすると</p>
                        <BlockMath math="\int_0^1 xe^x\,dx = \left[xe^x\right]_0^1 - \int_0^1 e^x\,dx = e - (e - 1) = 1" />
                        <p className="mt-2">である（Example 11.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="11" number={4}>
                    <p><InlineMath math="\displaystyle W_n = \int_0^{\pi/2}\sin^n x\,dx" /> とする。漸化式 <InlineMath math="W_n = \frac{n - 1}{n}W_{n-2}" /> を用いて、<InlineMath math="W_4" /> と <InlineMath math="W_5" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W_0 = \frac{\pi}{2}" />、<InlineMath math="\displaystyle W_1 = \int_0^{\pi/2}\sin x\,dx = 1" /> である。Proposition 11.3-1 の漸化式より</p>
                        <BlockMath math="W_2 = \frac{1}{2} \cdot \frac{\pi}{2} = \frac{\pi}{4}, \qquad W_4 = \frac{3}{4} \cdot \frac{\pi}{4} = \frac{3\pi}{16}" />
                        <BlockMath math="W_3 = \frac{2}{3} \cdot 1 = \frac{2}{3}, \qquad W_5 = \frac{4}{5} \cdot \frac{2}{3} = \frac{8}{15}" />
                        <p className="mt-2">である（Example 11.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={5}>
                    <p>ガンマ関数 <InlineMath math="\displaystyle \Gamma(s) = \int_0^\infty x^{s-1}e^{-x}\,dx" />（<InlineMath math="s > 0" />）について、次を求めよ。ただし <InlineMath math="\Gamma\left(\frac{1}{2}\right) = \sqrt{\pi}" /> を用いてよい。</p>
                    <p className="mt-2">(1) <InlineMath math="\Gamma(1)" /> と <InlineMath math="\Gamma(5)" /></p>
                    <p className="mt-2">(2) <InlineMath math="\Gamma\left(\frac{5}{2}\right)" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\displaystyle \Gamma(1) = \int_0^\infty e^{-x}\,dx = 1" /> である（問題 10.4）。関数等式 <InlineMath math="\Gamma(s + 1) = s\Gamma(s)" />（Proposition 11.3-2）より <InlineMath math="\Gamma(5) = 4! = 24" /> である。</p>
                        <p className="mt-4">(2) 関数等式を 2 回用いて</p>
                        <BlockMath math="\Gamma\left(\frac{5}{2}\right) = \frac{3}{2}\Gamma\left(\frac{3}{2}\right) = \frac{3}{2} \cdot \frac{1}{2}\Gamma\left(\frac{1}{2}\right) = \frac{3\sqrt{\pi}}{4}" />
                        <p className="mt-2">である（Example 11.3-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={6}>
                    <p>広義積分の置換積分を用いて、次を計算せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \int_0^\infty \frac{dx}{1 + x^2}" />（<InlineMath math="x = \tan\theta" />）</p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \int_0^1 \frac{dx}{\sqrt{x}}" />（<InlineMath math="x = t^2" />）</p>
                    <ExerciseSolution>
                        <p>Proposition 11.2-1 を用いる。</p>
                        <p className="mt-4">(1) <InlineMath math="\phi(\theta) = \tan\theta" /> は <InlineMath math="\left(0, \frac{\pi}{2}\right)" /> 上で狭義単調増加な <InlineMath math="C^1" /> 級関数で、<InlineMath math="\theta \to 0+" /> で <InlineMath math="0" />、<InlineMath math="\theta \to \frac{\pi}{2}-" /> で <InlineMath math="\infty" /> に近づく。<InlineMath math="\phi'(\theta) = 1 + \tan^2\theta" /> なので</p>
                        <BlockMath math="\int_0^\infty \frac{dx}{1 + x^2} = \int_0^{\pi/2}\frac{1 + \tan^2\theta}{1 + \tan^2\theta}\,d\theta = \frac{\pi}{2}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) <InlineMath math="\phi(t) = t^2" /> は <InlineMath math="(0, 1)" /> 上で狭義単調増加で、<InlineMath math="\phi'(t) = 2t" /> である。</p>
                        <BlockMath math="\int_0^1 \frac{dx}{\sqrt{x}} = \int_0^1 \frac{2t}{t}\,dt = 2" />
                        <p className="mt-2">であり、右辺は通常の積分になる（Example 11.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={7}>
                    <p>次の極限を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{n \to \infty}\int_0^1 \frac{x^n}{1 + x}\,dx" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{n \to \infty}\int_0^1 e^{-x^2/n}\,dx" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="0 \leq \frac{x^n}{1 + x} \leq x^n" /> なので、積分の単調性（Proposition 9.3-2）より</p>
                        <BlockMath math="0 \leq \int_0^1 \frac{x^n}{1 + x}\,dx \leq \int_0^1 x^n\,dx = \frac{1}{n + 1} \to 0" />
                        <p className="mt-2">である。極限は <InlineMath math="0" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="x \in [0, 1]" /> について <InlineMath math="0 \leq 1 - e^{-x^2/n} \leq 1 - e^{-1/n}" /> なので、<InlineMath math="\displaystyle \sup_{[0, 1]}|e^{-x^2/n} - 1| \leq 1 - e^{-1/n} \to 0" /> である。Proposition 11.1-1 より</p>
                        <BlockMath math="\left|\int_0^1 e^{-x^2/n}\,dx - 1\right| \leq 1 - e^{-1/n} \to 0" />
                        <p className="mt-2">なので、極限は <InlineMath math="1" /> である（Example 11.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="11" number={8}>
                    <p>非負整数 <InlineMath math="m, n" /> について、次を示せ。</p>
                    <BlockMath math="\int_0^1 x^m(1 - x)^n\,dx = \frac{m!\,n!}{(m + n + 1)!}" />
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle I(m, n) = \int_0^1 x^m(1 - x)^n\,dx" /> とおく。<InlineMath math="n \geq 1" /> のとき、部分積分（Theorem 11.3-1）より</p>
                        <BlockMath math="\begin{aligned} I(m, n) &= \left[\frac{x^{m+1}}{m + 1}(1 - x)^n\right]_0^1 \\ &\quad + \frac{n}{m + 1}\int_0^1 x^{m+1}(1 - x)^{n-1}\,dx \\ &= \frac{n}{m + 1}I(m + 1, n - 1) \end{aligned}" />
                        <p className="mt-2">である。境界項は <InlineMath math="x = 0, 1" /> でともに <InlineMath math="0" /> である。</p>
                        <p className="mt-2"><InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 0" /> のとき <InlineMath math="I(m, 0) = \frac{1}{m + 1} = \frac{m!\,0!}{(m + 1)!}" /> である。<InlineMath math="n - 1" /> で（すべての <InlineMath math="m" /> について）成り立つとすると</p>
                        <BlockMath math="\begin{aligned} I(m, n) &= \frac{n}{m + 1} \cdot \frac{(m + 1)!\,(n - 1)!}{(m + n + 1)!} \\ &= \frac{m!\,n!}{(m + n + 1)!} \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={9}>
                    <p><InlineMath math="\displaystyle W_n = \int_0^{\pi/2}\sin^n x\,dx" /> とする。<InlineMath math="\displaystyle \lim_{n \to \infty}\frac{W_{2n}}{W_{2n+1}} = 1" /> を示せ。ただし、漸化式 <InlineMath math="W_n = \frac{n - 1}{n}W_{n-2}" />（<InlineMath math="n \geq 2" />）を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \leq x \leq \frac{\pi}{2}" /> で <InlineMath math="0 \leq \sin x \leq 1" /> なので <InlineMath math="\sin^{k+1}x \leq \sin^kx" /> であり、積分の単調性（Proposition 9.3-2）より <InlineMath math="W_{k+1} \leq W_k" /> である。また <InlineMath math="W_k > 0" /> である（被積分関数は連続で非負、かつ恒等的に <InlineMath math="0" /> でない。問題 9.9）。よって</p>
                        <BlockMath math="W_{2n+1} \leq W_{2n} \leq W_{2n-1}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">漸化式（Proposition 11.3-1）より <InlineMath math="W_{2n+1} = \frac{2n}{2n + 1}W_{2n-1}" /> なので、上の不等式を <InlineMath math="W_{2n+1}" /> で割ると</p>
                        <BlockMath math="1 \leq \frac{W_{2n}}{W_{2n+1}} \leq \frac{W_{2n-1}}{W_{2n+1}} = \frac{2n + 1}{2n}" />
                        <p className="mt-2">である。右辺は <InlineMath math="1" /> に収束するので、はさみうちにより極限は <InlineMath math="1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={10}>
                    <p><InlineMath math="f" /> を <InlineMath math="[a, b]" /> 上の <InlineMath math="C^1" /> 級関数とする。次を示せ。</p>
                    <BlockMath math="\lim_{\lambda \to \infty}\int_a^b f(x)\sin(\lambda x)\,dx = 0" />
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda > 0" /> について、部分積分（Theorem 11.3-1）を <InlineMath math="g(x) = -\frac{\cos(\lambda x)}{\lambda}" /> として適用すると</p>
                        <BlockMath math="\begin{aligned} \int_a^b f(x)\sin(\lambda x)\,dx &= \left[-\frac{f(x)\cos(\lambda x)}{\lambda}\right]_a^b \\ &\quad + \frac{1}{\lambda}\int_a^b f'(x)\cos(\lambda x)\,dx \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="f'" /> は連続なので可積分であり、絶対値不等式（Proposition 9.3-4）と単調性より</p>
                        <BlockMath math="\begin{aligned} &\left|\int_a^b f(x)\sin(\lambda x)\,dx\right| \\ &\quad \leq \frac{1}{\lambda}\left(|f(a)| + |f(b)| + \int_a^b |f'(x)|\,dx\right) \end{aligned}" />
                        <p className="mt-2">である。括弧内は <InlineMath math="\lambda" /> によらない定数なので、右辺は <InlineMath math="\lambda \to \infty" /> で <InlineMath math="0" /> に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
