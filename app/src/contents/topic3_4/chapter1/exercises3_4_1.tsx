import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_4_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>周期 <InlineMath math="2\pi" /> の関数 <InlineMath math="f(x) = \sin^3 x" /> について、次に答えよ。</p>
                    <p>(1) 実フーリエ係数 <InlineMath math="a_n" />、<InlineMath math="b_n" /> をすべて求めよ。</p>
                    <p>(2) 複素フーリエ係数 <InlineMath math="c_n" /> をすべて求め、<InlineMath math="c_{-n} = \overline{c_n}" /> が成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) 3倍角の公式 <InlineMath math="\sin 3x = 3\sin x - 4\sin^3 x" /> より <InlineMath math="\sin^3 x = \frac{3}{4}\sin x - \frac{1}{4}\sin 3x" /> である。三角関数系の直交関係（Proposition 1.1-1）から、係数を計算すると右辺の係数がそのまま得られ、</p>
                        <BlockMath math="b_1 = \frac{3}{4}, \qquad b_3 = -\frac{1}{4}" />
                        <p>で、他の <InlineMath math="a_n" />、<InlineMath math="b_n" /> はすべて 0 である（<InlineMath math="f" /> は奇関数なので <InlineMath math="a_n = 0" /> は Proposition 1.1-2 (3) からもわかる）。</p>
                        <p className="mt-4">(2) <InlineMath math="c_n = (a_n - ib_n)/2" />、<InlineMath math="c_{-n} = (a_n + ib_n)/2" />（Proposition 1.1-2 (1)）より</p>
                        <BlockMath math="\begin{aligned} c_1 &= -\frac{3i}{8}, \quad c_{-1} = \frac{3i}{8}, \\ c_3 &= \frac{i}{8}, \quad c_{-3} = -\frac{i}{8} \end{aligned}" />
                        <p>で、他は 0 である。<InlineMath math="\overline{-3i/8} = 3i/8" />、<InlineMath math="\overline{i/8} = -i/8" /> なので <InlineMath math="c_{-n} = \overline{c_n}" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>ディリクレの定理の主張を述べよ。また、<InlineMath math="f(x) = e^x" />（<InlineMath math="-\pi < x < \pi" />）を周期 <InlineMath math="2\pi" /> で延長した関数のフーリエ級数が、<InlineMath math="x = 0" />、<InlineMath math="x = \pi/2" />、<InlineMath math="x = \pi" /> でそれぞれどの値に収束するかを答えよ。</p>
                    <ExerciseSolution>
                        <p>周期 <InlineMath math="2\pi" /> の区分的 <InlineMath math="C^1" /> 級関数 <InlineMath math="f" /> について、すべての <InlineMath math="x" /> で部分和 <InlineMath math="S_N f(x)" /> は左右極限の平均 <InlineMath math="(f(x+0) + f(x-0))/2" /> に収束する（Theorem 1.2-1）。</p>
                        <p className="mt-4">周期延長した <InlineMath math="e^x" /> は区分的 <InlineMath math="C^1" /> 級であり、<InlineMath math="x = \pm\pi" /> 以外では連続である。よって <InlineMath math="x = 0" /> では <InlineMath math="e^0 = 1" />、<InlineMath math="x = \pi/2" /> では <InlineMath math="e^{\pi/2}" /> に収束する。<InlineMath math="x = \pi" /> では左極限 <InlineMath math="e^{\pi}" /> と右極限 <InlineMath math="e^{-\pi}" />（周期性から <InlineMath math="x = -\pi" /> の右極限）の平均</p>
                        <BlockMath math="\frac{e^{\pi} + e^{-\pi}}{2} = \cosh\pi" />
                        <p>に収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>次の定理の主張を述べよ。</p>
                    <p>(1) パーセバルの等式（<InlineMath math="L^2(\mathbb{T})" /> の関数についてのもの）</p>
                    <p>(2) フェイェールの定理</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f \in L^2(\mathbb{T})" /> ならば</p>
                        <BlockMath math="\frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x)|^2\,dx = \sum_{n\in\mathbb{Z}}|c_n|^2" />
                        <p>が成り立つ（Theorem 1.3-2）。</p>
                        <p className="mt-4">(2) <InlineMath math="f" /> が周期 <InlineMath math="2\pi" /> の連続関数ならば、チェザロ平均 <InlineMath math="\displaystyle \sigma_N f = \frac{1}{N}\sum_{k=0}^{N-1}S_k f" /> は <InlineMath math="N \to \infty" /> で <InlineMath math="f" /> に一様収束する（Theorem 1.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>周期 <InlineMath math="\pi" /> の関数 <InlineMath math="f(x) = |\sin x|" /> を周期 <InlineMath math="2\pi" /> の関数と見て、そのフーリエ級数を求めよ。さらに、次の2つの級数の和を求めよ。</p>
                    <BlockMath math="\sum_{k=1}^\infty\frac{1}{4k^2 - 1}, \qquad \sum_{k=1}^\infty\frac{(-1)^k}{4k^2 - 1}" />
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は偶関数なので <InlineMath math="b_n = 0" /> である。積和公式 <InlineMath math="\sin x\cos nx = \frac{1}{2}(\sin(n+1)x - \sin(n-1)x)" /> と、<InlineMath math="k \neq 0" /> に対する <InlineMath math="\displaystyle \int_0^\pi\sin kx\,dx = (1 - (-1)^k)/k" /> を使う。</p>
                        <BlockMath math="a_n = \frac{2}{\pi}\int_0^{\pi}\sin x\cos nx\,dx" />
                        <p>において、<InlineMath math="n = 1" /> では <InlineMath math="\sin x\cos x = \frac{1}{2}\sin 2x" /> なので <InlineMath math="a_1 = 0" /> である。<InlineMath math="n \neq 1" /> では</p>
                        <BlockMath math="a_n = \frac{1}{\pi}\left(\frac{1 - (-1)^{n+1}}{n+1} - \frac{1 - (-1)^{n-1}}{n-1}\right)" />
                        <p>である。<InlineMath math="n" /> が奇数なら両項の分子が 0 なので <InlineMath math="a_n = 0" />、偶数なら</p>
                        <BlockMath math="a_n = \frac{2}{\pi}\left(\frac{1}{n+1} - \frac{1}{n-1}\right) = -\frac{4}{\pi(n^2 - 1)}" />
                        <p>である（<InlineMath math="n = 0" /> では <InlineMath math="a_0 = 4/\pi" />）。<InlineMath math="f" /> は連続で区分的 <InlineMath math="C^1" /> 級なので、ディリクレの定理（Theorem 1.2-1）よりすべての <InlineMath math="x" /> で</p>
                        <BlockMath math="|\sin x| = \frac{2}{\pi} - \frac{4}{\pi}\sum_{k=1}^\infty\frac{\cos 2kx}{4k^2 - 1}" />
                        <p>が成り立つ。</p>
                        <p className="mt-4"><InlineMath math="x = 0" /> を代入すると <InlineMath math="0 = \frac{2}{\pi} - \frac{4}{\pi}\sum\frac{1}{4k^2-1}" /> なので、第1の和は <InlineMath math="\frac{1}{2}" /> である（部分分数 <InlineMath math="\frac{1}{4k^2-1} = \frac{1}{2}\left(\frac{1}{2k-1} - \frac{1}{2k+1}\right)" /> の望遠鏡和とも一致する）。<InlineMath math="x = \pi/2" /> を代入すると <InlineMath math="\cos k\pi = (-1)^k" /> なので</p>
                        <BlockMath math="1 = \frac{2}{\pi} - \frac{4}{\pi}\sum_{k=1}^\infty\frac{(-1)^k}{4k^2 - 1}" />
                        <p>となり、第2の和は <InlineMath math="\frac{\pi}{4}\left(\frac{2}{\pi} - 1\right) = \frac{1}{2} - \frac{\pi}{4}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="a" /> を整数でない実数とし、<InlineMath math="f(x) = \cos ax" />（<InlineMath math="-\pi \le x \le \pi" />）を周期 <InlineMath math="2\pi" /> で延長する。<InlineMath math="f" /> のフーリエ級数を求め、それを用いて次の等式を示せ。</p>
                    <BlockMath math="\pi\cot(a\pi) = \frac{1}{a} + \sum_{n=1}^\infty\frac{2a}{a^2 - n^2}" />
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は偶関数なので <InlineMath math="b_n = 0" /> である。積和公式から</p>
                        <BlockMath math="\begin{aligned} a_n &= \frac{1}{\pi}\int_0^{\pi}\big(\cos(a-n)x + \cos(a+n)x\big)dx \\ &= \frac{1}{\pi}\left(\frac{\sin(a-n)\pi}{a-n} + \frac{\sin(a+n)\pi}{a+n}\right) \end{aligned}" />
                        <p>である（<InlineMath math="a" /> は整数でないので分母は 0 でない）。<InlineMath math="\sin(a \mp n)\pi = (-1)^n\sin a\pi" /> より</p>
                        <BlockMath math="a_n = \frac{(-1)^n\sin a\pi}{\pi}\cdot\frac{2a}{a^2 - n^2}" />
                        <p>であり、特に <InlineMath math="a_0 = \frac{2\sin a\pi}{a\pi}" /> である。よって</p>
                        <BlockMath math="\cos ax \sim \frac{\sin a\pi}{a\pi} + \frac{2a\sin a\pi}{\pi}\sum_{n=1}^\infty\frac{(-1)^n\cos nx}{a^2 - n^2}" />
                        <p>である。<InlineMath math="f(-\pi) = f(\pi)" /> なので周期延長は連続であり、区分的 <InlineMath math="C^1" /> 級なので、ディリクレの定理（Theorem 1.2-1）より <InlineMath math="x = \pi" /> でも等号が成り立つ。<InlineMath math="(-1)^n\cos n\pi = 1" /> なので</p>
                        <BlockMath math="\cos a\pi = \frac{\sin a\pi}{a\pi} + \frac{2a\sin a\pi}{\pi}\sum_{n=1}^\infty\frac{1}{a^2 - n^2}" />
                        <p>となる。<InlineMath math="\sin a\pi \neq 0" /> なので、両辺に <InlineMath math="\pi/\sin a\pi" /> を掛けて求める等式を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="f(x) = |x|" />（<InlineMath math="-\pi \le x \le \pi" />）の実フーリエ係数は <InlineMath math="a_0 = \pi" />、奇数 <InlineMath math="n" /> で <InlineMath math="a_n = -4/(\pi n^2)" />、それ以外の係数は 0 である。パーセバルの等式を用いて、次の和を求めよ。</p>
                    <BlockMath math="\sum_{k=1}^\infty\frac{1}{(2k-1)^4}" />
                    <ExerciseSolution>
                        <p>実形式のパーセバルの等式（Theorem 1.3-2）</p>
                        <BlockMath math="\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)^2\,dx = \frac{a_0^2}{2} + \sum_{n=1}^\infty(a_n^2 + b_n^2)" />
                        <p>を適用する。左辺は <InlineMath math="\frac{1}{\pi}\cdot\frac{2\pi^3}{3} = \frac{2\pi^2}{3}" /> である。右辺は</p>
                        <BlockMath math="\frac{\pi^2}{2} + \frac{16}{\pi^2}\sum_{k=1}^\infty\frac{1}{(2k-1)^4}" />
                        <p>である。よって</p>
                        <BlockMath math="\sum_{k=1}^\infty\frac{1}{(2k-1)^4} = \frac{\pi^2}{16}\left(\frac{2\pi^2}{3} - \frac{\pi^2}{2}\right) = \frac{\pi^4}{96}" />
                        <p>である。これは <InlineMath math="\sum 1/n^4 = \pi^4/90" />（Example 1.3-6）から偶数項 <InlineMath math="\frac{1}{16}\cdot\frac{\pi^4}{90}" /> を引いた値 <InlineMath math="\frac{15}{16}\cdot\frac{\pi^4}{90} = \frac{\pi^4}{96}" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>2次以下の実三角多項式 <InlineMath math="P(x) = \alpha_0 + \alpha_1\cos x + \beta_1\sin x + \alpha_2\cos 2x + \beta_2\sin 2x" /> の中で、</p>
                    <BlockMath math="\int_{-\pi}^{\pi}\big(|x| - P(x)\big)^2\,dx" />
                    <p>を最小にするものと、その最小値を求めよ。ただし、<InlineMath math="|x|" />（<InlineMath math="-\pi \le x \le \pi" />）の実フーリエ係数は <InlineMath math="a_0 = \pi" />、奇数 <InlineMath math="n" /> で <InlineMath math="a_n = -4/(\pi n^2)" /> であり、それ以外の係数は 0 である。</p>
                    <ExerciseSolution>
                        <p>最良近似の性質（Proposition 1.3-1 (1)）より、最小にするのは部分和 <InlineMath math="S_2 f" /> である。与えられた係数から <InlineMath math="a_2 = 0" />、<InlineMath math="b_n = 0" /> なので</p>
                        <BlockMath math="P(x) = S_2 f(x) = \frac{\pi}{2} - \frac{4}{\pi}\cos x" />
                        <p>である。誤差の公式（Proposition 1.3-1 (2)）より、正規化したノルムで</p>
                        <BlockMath math="\|f - S_2 f\|_2^2 = \|f\|_2^2 - \sum_{|n|\le 2}|c_n|^2" />
                        <p>である。<InlineMath math="\displaystyle \|f\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi}x^2\,dx = \frac{\pi^2}{3}" />、<InlineMath math="c_0 = \pi/2" />、<InlineMath math="c_{\pm 1} = a_1/2 = -2/\pi" />、<InlineMath math="c_{\pm 2} = 0" /> なので</p>
                        <BlockMath math="\|f - S_2 f\|_2^2 = \frac{\pi^2}{3} - \frac{\pi^2}{4} - \frac{8}{\pi^2} = \frac{\pi^2}{12} - \frac{8}{\pi^2}" />
                        <p>である。求める積分はこの <InlineMath math="2\pi" /> 倍なので、最小値は</p>
                        <BlockMath math="\frac{\pi^3}{6} - \frac{16}{\pi} \approx 0.0747" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="f" /> を周期 <InlineMath math="2\pi" /> の <InlineMath math="C^2" /> 級関数とし、<InlineMath math="\displaystyle M = \sup_x|f''(x)|" /> とする。すべての <InlineMath math="N \ge 1" /> について次が成り立つことを証明せよ。</p>
                    <BlockMath math="\sup_{x\in\mathbb{R}}|f(x) - S_N f(x)| \le \frac{2M}{N}" />
                    <ExerciseSolution>
                        <p><b>Step 1（係数の評価）</b>：<InlineMath math="f" /> と <InlineMath math="f'" /> は連続な周期関数で <InlineMath math="C^1" /> 級なので、フーリエ係数の微分公式（Proposition 1.1-3 (3)）を2回使うと <InlineMath math="c_n(f'') = (in)^2c_n(f) = -n^2c_n(f)" /> である。Proposition 1.1-3 (1) より <InlineMath math="|c_n(f'')| \le M" /> なので、<InlineMath math="n \neq 0" /> で <InlineMath math="|c_n(f)| \le M/n^2" /> である。</p>
                        <p className="mt-4"><b>Step 2（一様収束）</b>：<InlineMath math="\displaystyle \sum_{n\neq 0}M/n^2 < \infty" /> なので、ワイエルシュトラスの M 判定法により <InlineMath math="S_N f" /> はある連続関数 <InlineMath math="g" /> に一様収束する。一様収束なので積分と極限を交換でき、</p>
                        <BlockMath math="c_m(g) = \lim_{N\to\infty}\frac{1}{2\pi}\int_{-\pi}^{\pi}S_N f(x)e^{-imx}\,dx = c_m(f)" />
                        <p>である（<InlineMath math="N \ge |m|" /> で積分は <InlineMath math="c_m(f)" /> に等しい）。<InlineMath math="f - g" /> は係数がすべて 0 の連続関数なので、Corollary 1.4-1 (1) より <InlineMath math="f = g" /> である。</p>
                        <p className="mt-4"><b>Step 3（誤差の評価）</b>：以上から、すべての <InlineMath math="x" /> で</p>
                        <BlockMath math="\begin{aligned} |f(x) - S_N f(x)| &= \Big|\sum_{|n| > N}c_n(f)e^{inx}\Big| \\ &\le 2M\sum_{n=N+1}^\infty\frac{1}{n^2} \end{aligned}" />
                        <p>である。<InlineMath math="\displaystyle 1/n^2 \le \int_{n-1}^{n}dx/x^2" /> より <InlineMath math="\displaystyle \sum_{n > N}1/n^2 \le \int_N^\infty dx/x^2 = 1/N" /> なので、主張が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="f" /> を周期 <InlineMath math="2\pi" /> の有界な可測関数とし、点 <InlineMath math="x_0" /> で右極限 <InlineMath math="f(x_0+0)" /> と左極限 <InlineMath math="f(x_0-0)" /> が存在するとする。チェザロ平均について次が成り立つことを証明せよ。</p>
                    <BlockMath math="\lim_{N\to\infty}\sigma_N f(x_0) = \frac{f(x_0+0) + f(x_0-0)}{2}" />
                    <p>ただし、フェイェール核 <InlineMath math="F_N" /> が偶関数で、非負、平均値 1 であり、<InlineMath math="0 < \delta \le |t| \le \pi" /> で <InlineMath math="F_N(t) \le 1/(N\sin^2(\delta/2))" /> を満たすこと（Proposition 1.4-1）は用いてよい。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（積分表示）</b>：<InlineMath math="\displaystyle \sigma_N f(x_0) = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x_0 - t)F_N(t)\,dt" /> である。<InlineMath math="[-\pi, 0]" /> の部分で <InlineMath math="t \mapsto -t" /> と置換し、<InlineMath math="F_N" /> が偶関数であることを使うと</p>
                        <BlockMath math="\sigma_N f(x_0) = \frac{1}{2\pi}\int_0^{\pi}\big(f(x_0 + t) + f(x_0 - t)\big)F_N(t)\,dt" />
                        <p>となる。また偶関数性と平均値 1 から <InlineMath math="\displaystyle \frac{1}{2\pi}\int_0^\pi F_N = \frac{1}{2}" /> である。<InlineMath math="h(t) = f(x_0+t) - f(x_0+0) + f(x_0-t) - f(x_0-0)" /> とおくと</p>
                        <BlockMath math="\begin{aligned} &\sigma_N f(x_0) - \frac{f(x_0+0) + f(x_0-0)}{2} \\ &= \frac{1}{2\pi}\int_0^{\pi}h(t)F_N(t)\,dt \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 2（評価）</b>：<InlineMath math="\varepsilon > 0" /> とする。片側極限の定義から、<InlineMath math="0 < t < \delta" /> で <InlineMath math="|h(t)| < \varepsilon" /> となる <InlineMath math="\delta \in (0, \pi)" /> がある。<InlineMath math="F_N \ge 0" /> なので</p>
                        <BlockMath math="\frac{1}{2\pi}\int_0^{\delta}|h|F_N \le \varepsilon\cdot\frac{1}{2\pi}\int_0^{\pi}F_N = \frac{\varepsilon}{2}" />
                        <p>である。<InlineMath math="K = \sup|f|" /> とすると <InlineMath math="|h| \le 4K" /> なので、核の評価から</p>
                        <BlockMath math="\begin{aligned} \frac{1}{2\pi}\int_{\delta}^{\pi}|h|F_N &\le \frac{1}{2\pi}\cdot\pi\cdot\frac{4K}{N\sin^2(\delta/2)} \\ &= \frac{2K}{N\sin^2(\delta/2)} \end{aligned}" />
                        <p>であり、これは <InlineMath math="N \to \infty" /> で 0 に収束する。よって十分大きい <InlineMath math="N" /> で差の絶対値は <InlineMath math="\varepsilon" /> 未満になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>（ヴィルティンガーの不等式）<InlineMath math="f" /> を周期 <InlineMath math="2\pi" /> の <InlineMath math="C^1" /> 級関数とし、<InlineMath math="\displaystyle \int_{-\pi}^{\pi}f(x)\,dx = 0" /> を満たすとする。次の不等式を証明し、等号が成り立つのは定数 <InlineMath math="\alpha, \beta \in \mathbb{C}" /> によって <InlineMath math="f(x) = \alpha e^{ix} + \beta e^{-ix}" /> と書けるときに限ることを示せ。</p>
                    <BlockMath math="\int_{-\pi}^{\pi}|f(x)|^2\,dx \le \int_{-\pi}^{\pi}|f'(x)|^2\,dx" />
                    <ExerciseSolution>
                        <p><b>Step 1（係数の関係）</b>：仮定から <InlineMath math="c_0(f) = 0" /> である。<InlineMath math="f" /> は連続な周期関数で <InlineMath math="C^1" /> 級なので、Proposition 1.1-3 (3) より <InlineMath math="c_n(f') = in\,c_n(f)" /> である。</p>
                        <p className="mt-4"><b>Step 2（パーセバルの等式）</b>：<InlineMath math="f" />、<InlineMath math="f'" /> は連続なので <InlineMath math="L^2(\mathbb{T})" /> に属する。パーセバルの等式（Theorem 1.3-2）を両方に適用すると</p>
                        <BlockMath math="\begin{aligned} \frac{1}{2\pi}\int_{-\pi}^{\pi}|f'|^2 &= \sum_{n\neq 0}n^2|c_n(f)|^2 \\ &\ge \sum_{n\neq 0}|c_n(f)|^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi}|f|^2 \end{aligned}" />
                        <p>となる。これが求める不等式である。</p>
                        <p className="mt-4"><b>Step 3（等号条件）</b>：等号が成り立つのは <InlineMath math="\displaystyle \sum_{n\neq 0}(n^2 - 1)|c_n(f)|^2 = 0" /> のとき、すなわち <InlineMath math="|n| \ge 2" /> のすべての <InlineMath math="n" /> で <InlineMath math="c_n(f) = 0" /> のときである。このとき <InlineMath math="f" /> と <InlineMath math="g(x) = c_1e^{ix} + c_{-1}e^{-ix}" /> は係数がすべて等しい連続関数なので、Corollary 1.4-1 (1) より <InlineMath math="f = g" /> である。逆に <InlineMath math="f = \alpha e^{ix} + \beta e^{-ix}" /> なら、<InlineMath math="|f'|^2" /> と <InlineMath math="|f|^2" /> の積分はどちらも <InlineMath math="2\pi(|\alpha|^2 + |\beta|^2)" /> で等号が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
