import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_4_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>区間 <InlineMath math="[0, L]" /> 上の関数のフーリエ正弦展開の係数 <InlineMath math="b_n" /> の公式を書け。また、<InlineMath math="f(x) = x" />（<InlineMath math="0 < x < 1" />）のフーリエ正弦展開を求めよ。</p>
                    <ExerciseSolution>
                        <p>奇関数延長を周期 <InlineMath math="2L" /> で展開したものが正弦展開であり、係数は</p>
                        <BlockMath math="b_n = \frac{2}{L}\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx" />
                        <p>である（Definition 2.2-1）。<InlineMath math="L = 1" />、<InlineMath math="f(x) = x" /> のとき、部分積分により</p>
                        <BlockMath math="\begin{aligned} b_n &= 2\int_0^1 x\sin n\pi x\,dx \\ &= 2\left(\left[-\frac{x\cos n\pi x}{n\pi}\right]_0^1 + \int_0^1\frac{\cos n\pi x}{n\pi}\,dx\right) \\ &= \frac{2(-1)^{n+1}}{n\pi} \end{aligned}" />
                        <p>なので、<InlineMath math="\displaystyle x \sim \frac{2}{\pi}\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}\sin n\pi x" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="f(x) = x" />（<InlineMath math="0 \le x \le \pi" />）について、フーリエ正弦展開とフーリエ余弦展開が <InlineMath math="x = 0" />、<InlineMath math="x = \pi/2" />、<InlineMath math="x = \pi" /> でそれぞれどの値に収束するかを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は <InlineMath math="[0, \pi]" /> 上で <InlineMath math="C^1" /> 級なので、Theorem 2.2-1 が使える。</p>
                        <p className="mt-4">正弦展開は、内点 <InlineMath math="x = \pi/2" /> で <InlineMath math="f(\pi/2) = \pi/2" /> に、端点 <InlineMath math="x = 0" /> と <InlineMath math="x = \pi" /> で 0 に収束する。<InlineMath math="x = \pi" /> では <InlineMath math="f(\pi) = \pi" /> と異なる値になる。</p>
                        <p className="mt-4">余弦展開は、<InlineMath math="x = \pi/2" /> で <InlineMath math="\pi/2" /> に、<InlineMath math="x = 0" /> で <InlineMath math="f(0+0) = 0" /> に、<InlineMath math="x = \pi" /> で <InlineMath math="f(\pi - 0) = \pi" /> に収束する。偶関数延長は <InlineMath math="|x|" /> の周期延長で連続なので、すべての点で <InlineMath math="f" /> の値に収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>次の主張を述べよ。</p>
                    <p>(1) 項別微分についての定理（Theorem 2.3-2）</p>
                    <p>(2) 滑らかさとフーリエ係数の減衰についての定理（Theorem 2.3-3 (1)）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f" /> が周期 <InlineMath math="2\pi" /> の連続関数で区分的 <InlineMath math="C^1" /> 級ならば、<InlineMath math="c_n(f') = in\,c_n(f)" /> であり、<InlineMath math="\sum|c_n(f)| < \infty" /> で、部分和 <InlineMath math="S_N f" /> は <InlineMath math="f" /> に一様収束する。</p>
                        <p className="mt-4">(2) <InlineMath math="k \ge 1" /> とし、<InlineMath math="f" /> が周期 <InlineMath math="2\pi" /> の <InlineMath math="C^{k-1}" /> 級関数で <InlineMath math="f^{(k-1)}" /> が区分的 <InlineMath math="C^1" /> 級ならば、<InlineMath math="n^kc_n(f) \to 0" />（<InlineMath math="|n| \to \infty" />）かつ <InlineMath math="\sum n^{2k}|c_n(f)|^2 < \infty" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="f(x) = \cos x" />（<InlineMath math="0 < x < \pi" />）のフーリエ正弦展開を求めよ。また、その級数が <InlineMath math="x = 0" /> と <InlineMath math="x = \pi/2" /> で収束する値を答えよ。</p>
                    <ExerciseSolution>
                        <p>積和公式 <InlineMath math="\cos x\sin nx = \frac{1}{2}(\sin(n+1)x + \sin(n-1)x)" /> と、<InlineMath math="k \neq 0" /> に対する <InlineMath math="\displaystyle \int_0^\pi\sin kx\,dx = (1 - (-1)^k)/k" /> を使う。<InlineMath math="n = 1" /> では <InlineMath math="\cos x\sin x = \frac{1}{2}\sin 2x" /> の積分が 0 なので <InlineMath math="b_1 = 0" /> である。<InlineMath math="n \ge 2" /> では</p>
                        <BlockMath math="b_n = \frac{1}{\pi}\left(\frac{1 - (-1)^{n+1}}{n+1} + \frac{1 - (-1)^{n-1}}{n-1}\right)" />
                        <p>であり、<InlineMath math="n" /> が奇数なら 0、偶数なら</p>
                        <BlockMath math="b_n = \frac{2}{\pi}\left(\frac{1}{n+1} + \frac{1}{n-1}\right) = \frac{4n}{\pi(n^2 - 1)}" />
                        <p>である。<InlineMath math="n = 2k" /> と書くと</p>
                        <BlockMath math="\cos x \sim \frac{8}{\pi}\sum_{k=1}^\infty\frac{k\sin 2kx}{4k^2 - 1}" />
                        <p>となる。<InlineMath math="f" /> は <InlineMath math="[0, \pi]" /> 上で <InlineMath math="C^1" /> 級なので Theorem 2.2-1 (1) が使え、端点 <InlineMath math="x = 0" /> では 0 に収束する（<InlineMath math="f(0) = 1" /> とは異なる）。内点 <InlineMath math="x = \pi/2" /> では <InlineMath math="\cos(\pi/2) = 0" /> に収束する（実際、すべての項 <InlineMath math="\sin k\pi" /> が 0 である）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>矩形波 <InlineMath math="\mathrm{sgn}\,x" />（<InlineMath math="-\pi < x < \pi" />）のフーリエ級数は</p>
                    <BlockMath math="\mathrm{sgn}\,x \sim \frac{4}{\pi}\sum_{n\ \text{odd}}\frac{\sin nx}{n}" />
                    <p>である。これを <InlineMath math="0" /> から <InlineMath math="x" /> まで項別積分して <InlineMath math="|x|" />（<InlineMath math="|x| \le \pi" />）の展開を求め、<InlineMath math="\displaystyle \sum_{n\ \text{odd}}1/n^2 = \pi^2/8" /> を導け。</p>
                    <ExerciseSolution>
                        <p>矩形波は <InlineMath math="L^2(\mathbb{T})" /> に属するので、項別積分の定理（Theorem 2.3-1）が使える。<InlineMath math="\displaystyle \int_0^x\mathrm{sgn}\,t\,dt = |x|" />、<InlineMath math="\displaystyle \int_0^x\sin nt\,dt = (1 - \cos nx)/n" /> なので</p>
                        <BlockMath math="|x| = \frac{4}{\pi}\sum_{n\ \text{odd}}\frac{1 - \cos nx}{n^2}" />
                        <p>が <InlineMath math="|x| \le \pi" /> で成り立つ。右辺は絶対収束するので分けて書くと、<InlineMath math="\displaystyle |x| = C - \frac{4}{\pi}\sum_{n\ \text{odd}}\frac{\cos nx}{n^2}" />（<InlineMath math="\displaystyle C = \frac{4}{\pi}\sum_{n\ \text{odd}}\frac{1}{n^2}" />）である。</p>
                        <p className="mt-4">余弦の級数は一様収束するので項別に <InlineMath math="[-\pi, \pi]" /> 上で平均でき、各項の平均は 0 である。左辺の平均は <InlineMath math="\displaystyle \frac{1}{2\pi}\int_{-\pi}^\pi|x|\,dx = \frac{\pi}{2}" /> なので <InlineMath math="C = \pi/2" /> である。よって</p>
                        <BlockMath math="|x| = \frac{\pi}{2} - \frac{4}{\pi}\sum_{n\ \text{odd}}\frac{\cos nx}{n^2}" />
                        <p>であり、<InlineMath math="C = \pi/2" /> から <InlineMath math="\displaystyle \sum_{n\ \text{odd}}1/n^2 = \pi^2/8" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="f(x) = x(\pi^2 - x^2)" />（<InlineMath math="-\pi \le x \le \pi" />）を周期 <InlineMath math="2\pi" /> で延長する。</p>
                    <p>(1) 周期延長が <InlineMath math="C^1" /> 級であり、<InlineMath math="f'" /> が区分的 <InlineMath math="C^1" /> 級であることを確かめよ。</p>
                    <p>(2) <InlineMath math="f" /> のフーリエ級数を求め、係数の減衰が Theorem 2.3-3 と整合することを確かめよ。ただし <InlineMath math="\displaystyle \int_0^\pi x\sin nx\,dx = \pi(-1)^{n+1}/n" />、<InlineMath math="\displaystyle \int_0^\pi x^3\sin nx\,dx = (-1)^n(6\pi/n^3 - \pi^3/n)" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f(\pm\pi) = 0" /> なので延長は連続である。<InlineMath math="f'(x) = \pi^2 - 3x^2" /> は <InlineMath math="x = \pm\pi" /> でともに <InlineMath math="-2\pi^2" /> なので、延長は <InlineMath math="C^1" /> 級である。<InlineMath math="f''(x) = -6x" /> は <InlineMath math="(-\pi, \pi)" /> で連続で端点で片側極限を持つので、<InlineMath math="f'" /> は区分的 <InlineMath math="C^1" /> 級である。ただし <InlineMath math="f''" /> は <InlineMath math="x = \pm\pi" /> で <InlineMath math="-6\pi" /> と <InlineMath math="6\pi" /> の間で跳ぶので、延長は <InlineMath math="C^2" /> 級ではない。</p>
                        <p className="mt-4">(2) <InlineMath math="f" /> は奇関数なので <InlineMath math="a_n = 0" /> であり、与えられた積分から</p>
                        <BlockMath math="\begin{aligned} b_n &= \frac{2}{\pi}\left(\pi^2\cdot\frac{\pi(-1)^{n+1}}{n} - (-1)^n\Big(\frac{6\pi}{n^3} - \frac{\pi^3}{n}\Big)\right) \\ &= \frac{12(-1)^{n+1}}{n^3} \end{aligned}" />
                        <p>となる。Theorem 2.3-2 (2) よりすべての <InlineMath math="x" /> で</p>
                        <BlockMath math="x(\pi^2 - x^2) = 12\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^3}\sin nx" />
                        <p>である。(1) より Theorem 2.3-3 は <InlineMath math="k = 2" /> で適用でき <InlineMath math="n^2c_n \to 0" /> を保証するが、実際の係数は <InlineMath math="|c_n| = 6/n^3" /> であり、これと整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>2次元トーラス上で方程式 <InlineMath math="-\Delta u + u = \sin x + \cos x\cos y" /> を満たす、各変数について周期 <InlineMath math="2\pi" /> の <InlineMath math="C^2" /> 級関数 <InlineMath math="u(x, y)" /> を求めよ。また、そのような <InlineMath math="u" /> がただ1つであることを示せ。</p>
                    <ExerciseSolution>
                        <p>Proposition 2.4-2 (1) より <InlineMath math="c_{\mathbf{n}}(-\Delta u + u) = (1 + |\mathbf{n}|^2)c_{\mathbf{n}}(u)" /> なので、方程式は</p>
                        <BlockMath math="(1 + |\mathbf{n}|^2)\,c_{\mathbf{n}}(u) = c_{\mathbf{n}}(f) \quad (\mathbf{n} \in \mathbb{Z}^2)" />
                        <p>と同値な条件を導く（<InlineMath math="f" /> は右辺）。<InlineMath math="\sin x" /> の成分は <InlineMath math="\mathbf{n} = (\pm 1, 0)" />（<InlineMath math="|\mathbf{n}|^2 = 1" />）、<InlineMath math="\cos x\cos y" /> の成分は <InlineMath math="(\pm 1, \pm 1)" />（<InlineMath math="|\mathbf{n}|^2 = 2" />）にあるので、各成分をそれぞれ <InlineMath math="2" />、<InlineMath math="3" /> で割ればよい。</p>
                        <BlockMath math="u(x, y) = \frac{1}{2}\sin x + \frac{1}{3}\cos x\cos y" />
                        <p>実際、<InlineMath math="-\Delta(\sin x) = \sin x" />、<InlineMath math="-\Delta(\cos x\cos y) = 2\cos x\cos y" /> なので方程式を満たす。</p>
                        <p className="mt-4">一意性：2つの解 <InlineMath math="u_1, u_2" /> の差 <InlineMath math="v" /> は <InlineMath math="-\Delta v + v = 0" /> を満たすので、<InlineMath math="(1 + |\mathbf{n}|^2)c_{\mathbf{n}}(v) = 0" /> よりすべての係数が 0 である。パーセバルの等式（Theorem 2.4-1）より <InlineMath math="v = 0" />（ほとんど至るところ）であり、<InlineMath math="v" /> は連続なので恒等的に 0 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="f" /> を周期 <InlineMath math="2\pi" /> の連続関数とし、ある <InlineMath math="K > 0" /> と <InlineMath math="0 < \alpha \le 1" /> についてすべての <InlineMath math="x, y" /> で <InlineMath math="|f(x) - f(y)| \le K|x - y|^\alpha" /> が成り立つとする（ヘルダー連続）。すべての <InlineMath math="n \neq 0" /> について次の評価を証明せよ。</p>
                    <BlockMath math="|c_n(f)| \le \frac{K}{2}\left(\frac{\pi}{|n|}\right)^\alpha" />
                    <ExerciseSolution>
                        <p><b>Step 1（平行移動による表示）</b>：<InlineMath math="h = \pi/n" /> とおく。<InlineMath math="x = y + h" /> と置換し、被積分関数の周期性を使うと</p>
                        <BlockMath math="\begin{aligned} c_n(f) &= \frac{1}{2\pi}\int_{-\pi}^{\pi}f(y + h)e^{-in(y + h)}\,dy \\ &= -\frac{1}{2\pi}\int_{-\pi}^{\pi}f(y + h)e^{-iny}\,dy \end{aligned}" />
                        <p>である（<InlineMath math="e^{-inh} = e^{-i\pi} = -1" />）。</p>
                        <p className="mt-4"><b>Step 2（平均を取る）</b>：元の定義式と Step 1 の式を足して2で割ると</p>
                        <BlockMath math="c_n(f) = \frac{1}{4\pi}\int_{-\pi}^{\pi}\big(f(y) - f(y + h)\big)e^{-iny}\,dy" />
                        <p>となる。</p>
                        <p className="mt-4"><b>Step 3（評価）</b>：仮定より <InlineMath math="|f(y) - f(y+h)| \le K|h|^\alpha = K(\pi/|n|)^\alpha" /> なので</p>
                        <BlockMath math="|c_n(f)| \le \frac{1}{4\pi}\cdot 2\pi\cdot K\left(\frac{\pi}{|n|}\right)^\alpha = \frac{K}{2}\left(\frac{\pi}{|n|}\right)^\alpha" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="f \in L^2(\mathbb{T})" /> とし、<InlineMath math="c_0 = c_0(f)" />、<InlineMath math="\displaystyle F(x) = \int_0^x f(t)\,dt - c_0x" /> とおく。次を証明せよ。</p>
                    <p>(1) <InlineMath math="F" /> は周期 <InlineMath math="2\pi" /> の連続関数であり、<InlineMath math="n \neq 0" /> について <InlineMath math="c_n(F) = c_n(f)/(in)" /> である。</p>
                    <p>(2) <InlineMath math="F" /> のフーリエ級数は絶対収束し、<InlineMath math="F" /> に一様収束する。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（周期性と連続性）</b>：<InlineMath math="f" /> は <InlineMath math="[-\pi, \pi]" /> 上可積分なので、<InlineMath math="F" /> は連続である（積分の絶対連続性、3-3 測度論）。周期性から <InlineMath math="\displaystyle F(x + 2\pi) - F(x) = \int_x^{x+2\pi}f - 2\pi c_0 = 2\pi c_0 - 2\pi c_0 = 0" /> である。</p>
                        <p className="mt-4"><b>Step 2（係数の計算）</b>：項別積分の定理（Theorem 2.3-1）を使う。<InlineMath math="x \in [-\pi, \pi]" /> で</p>
                        <BlockMath math="F(x) = \lim_{N\to\infty}\sum_{0 < |m| \le N}c_m(f)\,\frac{e^{imx} - 1}{im}" />
                        <p>が一様に成り立つ（<InlineMath math="m = 0" /> の項 <InlineMath math="c_0x" /> は打ち消される）。一様収束なので、<InlineMath math="e^{-inx}" /> を掛けて積分したものも極限と交換できる。<InlineMath math="n \neq 0" /> のとき、<InlineMath math="m = n" /> の項だけが残り、定数項 <InlineMath math="-1/(im)" /> の寄与は 0 なので</p>
                        <BlockMath math="c_n(F) = \frac{c_n(f)}{in}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 3（絶対収束と一様収束）</b>：コーシー＝シュワルツの不等式とベッセルの不等式から</p>
                        <BlockMath math="\begin{aligned} \sum_{n\neq 0}|c_n(F)| &\le \Big(\sum_{n\neq 0}|c_n(f)|^2\Big)^{1/2} \\ &\quad \times \Big(\sum_{n\neq 0}\frac{1}{n^2}\Big)^{1/2} < \infty \end{aligned}" />
                        <p>である。よって <InlineMath math="F" /> のフーリエ級数は M 判定法で一様収束し、その極限 <InlineMath math="G" /> は連続で <InlineMath math="F" /> と同じ係数を持つ。Corollary 1.4-1 (1) を <InlineMath math="F - G" /> に適用して <InlineMath math="F = G" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="u" /> を各変数について周期 <InlineMath math="2\pi" /> を持つ2変数の <InlineMath math="C^2" /> 級関数とし、定数 <InlineMath math="\lambda \ge 0" /> について <InlineMath math="\Delta u = -\lambda u" /> を満たすとする。次を証明せよ。</p>
                    <p>(1) <InlineMath math="\lambda" /> が2つの整数の2乗の和として表せなければ、<InlineMath math="u" /> は恒等的に 0 である。</p>
                    <p>(2) <InlineMath math="\lambda = 5" /> ならば、<InlineMath math="u" /> は <InlineMath math="m^2 + n^2 = 5" /> を満たす8個の <InlineMath math="(m, n)" /> についての <InlineMath math="e^{i(mx + ny)}" /> の一次結合である。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（係数の条件）</b>：Proposition 2.4-2 (1) より <InlineMath math="c_{\mathbf{n}}(\Delta u) = -|\mathbf{n}|^2c_{\mathbf{n}}(u)" /> である。方程式の両辺の係数を比べると</p>
                        <BlockMath math="(|\mathbf{n}|^2 - \lambda)\,c_{\mathbf{n}}(u) = 0 \quad (\mathbf{n} \in \mathbb{Z}^2)" />
                        <p>となる。よって <InlineMath math="|\mathbf{n}|^2 \neq \lambda" /> となる <InlineMath math="\mathbf{n}" /> では <InlineMath math="c_{\mathbf{n}}(u) = 0" /> である。</p>
                        <p className="mt-4"><b>Step 2（(1) の証明）</b>：<InlineMath math="\lambda" /> が <InlineMath math="m^2 + n^2" /> の形でなければ、すべての <InlineMath math="\mathbf{n}" /> で <InlineMath math="c_{\mathbf{n}}(u) = 0" /> である。パーセバルの等式（Theorem 2.4-1）より <InlineMath math="u = 0" />（ほとんど至るところ）であり、<InlineMath math="u" /> は連続なので恒等的に 0 である。</p>
                        <p className="mt-4"><b>Step 3（(2) の証明）</b>：<InlineMath math="m^2 + n^2 = 5" /> の整数解は <InlineMath math="(\pm 1, \pm 2)" /> と <InlineMath math="(\pm 2, \pm 1)" /> の8個である。Step 1 より、これら以外の係数は 0 である。<InlineMath math="\displaystyle v = \sum_{|\mathbf{n}|^2 = 5}c_{\mathbf{n}}(u)e^{i\mathbf{n}\cdot\mathbf{x}}" /> とおくと、<InlineMath math="u - v" /> は係数がすべて 0 の連続関数なので、Step 2 と同じ理由で恒等的に 0 である。よって <InlineMath math="u = v" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
