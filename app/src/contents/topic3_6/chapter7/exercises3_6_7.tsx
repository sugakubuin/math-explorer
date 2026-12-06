import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_6_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>積分制約 <InlineMath math="\displaystyle \int_a^bg(x, u, u')\,dx = \ell" /> のもとで <InlineMath math="\displaystyle \int_a^bF(x, u, u')\,dx" /> を極値化する問題について、オイラーの乗数法則の結論を述べよ。また、<InlineMath math="\displaystyle \int_0^\pi u'^2\,dx" /> を <InlineMath math="\displaystyle \int_0^\pi u^2\,dx = 1" /> のもとで考えるとき、乗数法則が与える方程式を書け。</p>
                    <ExerciseSolution>
                        <p>極値を与える <InlineMath math="u" /> が制約の汎関数の停留関数でなければ、ある定数 <InlineMath math="\lambda" /> があって、<InlineMath math="u" /> は <InlineMath math="F - \lambda g" /> の E-L 方程式を満たす（Theorem 7.2-1）。</p>
                        <p className="mt-4"><InlineMath math="F - \lambda g = u'^2 - \lambda u^2" /> の E-L 方程式は <InlineMath math="\frac{d}{dx}(2u') = -2\lambda u" />、すなわち</p>
                        <BlockMath math="u'' + \lambda u = 0" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>等周不等式を述べよ。また、縦 1、横 2 の長方形と 1 辺 1 の正三角形について、不等式が成り立つことを数値で確かめよ。</p>
                    <ExerciseSolution>
                        <p>長さ <InlineMath math="L" /> の区分的に <InlineMath math="C^1" /> 級の単純閉曲線が囲む面積 <InlineMath math="A" /> について <InlineMath math="4\pi A \le L^2" /> で、等号は円に限る（Theorem 7.1-1）。</p>
                        <p className="mt-4">長方形では <InlineMath math="L = 6" />、<InlineMath math="A = 2" /> で、<InlineMath math="4\pi A = 8\pi \approx 25.13 < 36" /> である。正三角形では <InlineMath math="L = 3" />、<InlineMath math="A = \sqrt{3}/4" /> で、<InlineMath math="4\pi A = \sqrt{3}\pi \approx 5.44 < 9" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>ホロノミック制約の定義を述べよ。また、放物線 <InlineMath math="y = x^2" /> に沿って動くビーズの位置 <InlineMath math="(x(t), y(t))" /> に課される制約を、ホロノミック制約の形で書け。</p>
                    <ExerciseSolution>
                        <p>未知関数 <InlineMath math="(u_1, u_2)" /> に対し、関数 <InlineMath math="g" /> を用いて各点で <InlineMath math="g(x, u_1(x), u_2(x)) = 0" /> と課される制約をホロノミック制約という（Definition 7.3-1）。積分制約が積分値 1 つについての条件であるのに対し、これは各点ごとの条件である。</p>
                        <p className="mt-4">ビーズでは独立変数が <InlineMath math="t" />、未知関数が <InlineMath math="(x, y)" /> で、制約は <InlineMath math="g(x, y) = y - x^2 = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^\pi u'^2\,dx" /> を、<InlineMath math="\displaystyle \int_0^\pi u^2\,dx = 1" />、<InlineMath math="u(0) = u(\pi) = 0" /> のもとで考える。乗数法則が与える方程式の解で、境界条件と制約を満たすものをすべて求め、それぞれの <InlineMath math="J" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p>問題 1 から <InlineMath math="u'' + \lambda u = 0" /> である。<InlineMath math="u(0) = u(\pi) = 0" /> を満たす <InlineMath math="0" /> でない解は、<InlineMath math="\lambda = n^2" />（<InlineMath math="n = 1, 2, \ldots" />）のときの <InlineMath math="u = C\sin nx" /> に限る（<InlineMath math="\lambda \le 0" /> では <InlineMath math="u = 0" /> だけである）。制約 <InlineMath math="\displaystyle C^2\int_0^\pi\sin^2nx\,dx = C^2\pi/2 = 1" /> から</p>
                        <BlockMath math="u = \pm\sqrt{\frac{2}{\pi}}\sin nx" />
                        <p>である。部分積分と <InlineMath math="u'' = -n^2u" /> から</p>
                        <BlockMath math="J[u] = -\int_0^\pi uu''\,dx = n^2\int_0^\pi u^2\,dx = n^2" />
                        <p>で、<InlineMath math="J" /> の値は乗数 <InlineMath math="\lambda = n^2" /> に等しい。最も小さい値は <InlineMath math="n = 1" /> の 1 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1u'^2\,dx" /> を、<InlineMath math="\displaystyle \int_0^1u\,dx = m" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> のもとで考える。乗数法則で極値曲線と乗数 <InlineMath math="\lambda" /> を求め、極値曲線での <InlineMath math="J" /> の値 <InlineMath math="J^*(m)" /> について <InlineMath math="\frac{dJ^*}{dm} = \lambda" /> が成り立つことを確かめよ（§7.2 備考）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u'^2 - \lambda u" /> の E-L 方程式は <InlineMath math="2u'' = -\lambda" /> である。<InlineMath math="u(0) = 0" /> から <InlineMath math="u = \alpha x^2 + \beta x" />、<InlineMath math="u(1) = 1" /> から <InlineMath math="\alpha + \beta = 1" /> である。制約から</p>
                        <BlockMath math="\frac{\alpha}{3} + \frac{1 - \alpha}{2} = m" />
                        <p>なので <InlineMath math="\alpha = 3 - 6m" />、<InlineMath math="\beta = 6m - 2" /> で、</p>
                        <BlockMath math="u = (3 - 6m)x^2 + (6m - 2)x" />
                        <p>である。<InlineMath math="u'' = 2\alpha = -\lambda/2" /> から <InlineMath math="\lambda = -4\alpha = 24m - 12" /> である。</p>
                        <p className="mt-4"><InlineMath math="u' = 2\alpha x + \beta" /> なので</p>
                        <BlockMath math="\begin{aligned} J^*(m) &= \frac{4\alpha^2}{3} + 2\alpha\beta + \beta^2 \\ &= (\alpha + \beta)^2 + \frac{\alpha^2}{3} = 1 + 3(1 - 2m)^2 \end{aligned}" />
                        <p>である。<InlineMath math="\frac{dJ^*}{dm} = 6(1 - 2m)\cdot(-2) = 24m - 12 = \lambda" /> で、確かに一致する。<InlineMath math="m = 1/2" /> では <InlineMath math="u = x" />、<InlineMath math="\lambda = 0" /> で、制約がないときの最小関数と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>円柱 <InlineMath math="u_1^2 + u_2^2 = 1" /> の上の曲線を <InlineMath math="(u_1(x), u_2(x), x)" /> と表し、長さ <InlineMath math="\int\sqrt{1 + u_1'^2 + u_2'^2}\,dx" /> を考える。制約 <InlineMath math="g = u_1^2 + u_2^2 - 1 = 0" /> のもとで、つるまき線 <InlineMath math="u_1 = \cos(kx + c)" />、<InlineMath math="u_2 = \sin(kx + c)" /> が、ある関数 <InlineMath math="\lambda(x)" /> について乗数付きの方程式 <InlineMath math="F_{u_j} - \frac{d}{dx}F_{u_j'} = \lambda g_{u_j}" />（<InlineMath math="j = 1, 2" />）を満たすことを確かめ、<InlineMath math="\lambda" /> を求めよ（Theorem 7.3-2）。</p>
                    <ExerciseSolution>
                        <p>つるまき線では <InlineMath math="u_1'^2 + u_2'^2 = k^2" /> なので、<InlineMath math="F = s := \sqrt{1 + k^2}" /> は定数である。<InlineMath math="F" /> は <InlineMath math="u_1, u_2" /> を含まないので <InlineMath math="F_{u_j} = 0" /> である。</p>
                        <BlockMath math="\begin{aligned} F_{u_1'} &= \frac{u_1'}{s} = -\frac{k}{s}\sin(kx + c), \\ \frac{d}{dx}F_{u_1'} &= -\frac{k^2}{s}\cos(kx + c) = -\frac{k^2}{s}u_1 \end{aligned}" />
                        <p>なので、<InlineMath math="F_{u_1} - \frac{d}{dx}F_{u_1'} = \frac{k^2}{s}u_1" /> である。同様に <InlineMath math="F_{u_2'} = \frac{k}{s}\cos(kx + c)" /> から <InlineMath math="F_{u_2} - \frac{d}{dx}F_{u_2'} = \frac{k^2}{s}u_2" /> である。<InlineMath math="g_{u_j} = 2u_j" /> なので、</p>
                        <BlockMath math="\lambda = \frac{k^2}{2\sqrt{1 + k^2}}" />
                        <p>（定数）とおけば両方の式が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>長さ <InlineMath math="l = 1\,\mathrm{m}" /> の振り子（質量 <InlineMath math="m" />、<InlineMath math="g = 9.8\,\mathrm{m/s^2}" />）が、最下点 <InlineMath math="\theta = 0" /> を角速度 <InlineMath math="\dot{\theta} = 2\,\mathrm{rad/s}" /> で通過する。糸の張力は <InlineMath math="T = m(l\dot{\theta}^2 + g\cos\theta)" />（Example 7.3-3）で与えられる。最下点と最大振れ角の点での張力を求めよ。</p>
                    <ExerciseSolution>
                        <p>最下点では <InlineMath math="T = m(1 \cdot 4 + 9.8) = 13.8m\,\mathrm{N}" /> である。</p>
                        <p className="mt-4">エネルギー <InlineMath math="\frac{m}{2}l^2\dot{\theta}^2 - mgl\cos\theta" /> は保存されるので、最大振れ角 <InlineMath math="\theta_{\max}" />（<InlineMath math="\dot{\theta} = 0" />）では</p>
                        <BlockMath math="\frac{1}{2}\cdot 4 - 9.8 = -9.8\cos\theta_{\max}" />
                        <p>から <InlineMath math="\cos\theta_{\max} = 1 - 2/9.8" /> である。そこでの張力は</p>
                        <BlockMath math="T = m \cdot 9.8\Big(1 - \frac{2}{9.8}\Big) = 7.8m\,\mathrm{N}" />
                        <p>である。張力は最下点で最大、最大振れ角の点で最小になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="u_0 = 60x(1 - x)(2x - 1)" /> とする。<InlineMath math="v \in C^2[0, 1]" /> が <InlineMath math="v(0) = v(1) = 0" />、<InlineMath math="\displaystyle \int_0^1v\,dx = 0" />、<InlineMath math="\displaystyle \int_0^1xv\,dx = 1" /> を満たすならば</p>
                    <BlockMath math="\int_0^1v'^2\,dx \ge \int_0^1u_0'^2\,dx = 720" />
                    <p>であり、等号は <InlineMath math="v = u_0" /> のときに限ることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（<InlineMath math="u_0" /> の性質）</b> <InlineMath math="u_0 = 60(-2x^3 + 3x^2 - x)" /> なので <InlineMath math="u_0'' = 360 - 720x" /> である。<InlineMath math="u_0(0) = u_0(1) = 0" /> で、<InlineMath math="u_0" /> は <InlineMath math="x = 1/2" /> について反対称なので <InlineMath math="\displaystyle \int_0^1u_0 = 0" />、また</p>
                        <BlockMath math="\int_0^1x^2(1 - x)(2x - 1)\,dx = \frac{3}{4} - \frac{1}{3} - \frac{2}{5} = \frac{1}{60}" />
                        <p>から <InlineMath math="\displaystyle \int_0^1xu_0 = 1" /> である。部分積分から</p>
                        <BlockMath math="\begin{aligned} \int_0^1u_0'^2\,dx &= -\int_0^1u_0''u_0\,dx \\ &= -360\int_0^1u_0 + 720\int_0^1xu_0 = 720 \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 2（差の評価）</b> <InlineMath math="w = v - u_0" /> とおくと <InlineMath math="w(0) = w(1) = 0" />、<InlineMath math="\displaystyle \int_0^1w = \int_0^1xw = 0" /> である。部分積分から</p>
                        <BlockMath math="\begin{aligned} \int_0^1u_0'w'\,dx &= -\int_0^1u_0''w\,dx \\ &= -360\int_0^1w + 720\int_0^1xw = 0 \end{aligned}" />
                        <p>なので</p>
                        <BlockMath math="\int_0^1v'^2\,dx = \int_0^1u_0'^2\,dx + \int_0^1w'^2\,dx \ge 720" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 3（等号）</b> 等号なら <InlineMath math="\displaystyle \int_0^1w'^2 = 0" /> で、<InlineMath math="w'" /> は連続なので <InlineMath math="w' = 0" />、<InlineMath math="w(0) = 0" /> から <InlineMath math="w = 0" />、すなわち <InlineMath math="v = u_0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>懸垂線について、次を証明せよ。</p>
                    <p>(1) 定数 <InlineMath math="c > 0" /> と <InlineMath math="C^2" /> 級関数 <InlineMath math="w > 0" /> が、E-L 方程式 <InlineMath math="\frac{d}{dx}\Big(\frac{ww'}{\sqrt{1 + w'^2}}\Big) = \sqrt{1 + w'^2}" /> と <InlineMath math="\frac{w}{\sqrt{1 + w'^2}} = c" /> を満たすならば、ある定数 <InlineMath math="x_0" /> について <InlineMath math="w = c\cosh((x - x_0)/c)" /> である。</p>
                    <p>(2) <InlineMath math="0 < 2a < \ell" /> ならば、方程式 <InlineMath math="2c\sinh(a/c) = \ell" /> は <InlineMath math="c > 0" /> の解をちょうど 1 つもつ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="s = \sqrt{1 + w'^2}" /> とおくと <InlineMath math="s' = w'w''/s" /> である。E-L 方程式の左辺を展開すると</p>
                        <BlockMath math="\frac{w'^2 + ww''}{s} - \frac{ww'^2w''}{s^3} = s" />
                        <p>で、<InlineMath math="s^3" /> を掛けて <InlineMath math="s^2 - w'^2 = 1" /> を使うと</p>
                        <BlockMath math="w'^2s^2 + ww'' = s^4, \quad \text{すなわち} \quad ww'' = s^2" />
                        <p>を得る。第 2 の式から <InlineMath math="s^2 = w^2/c^2" /> なので <InlineMath math="w'' = w/c^2" /> である。この線形方程式の解は</p>
                        <BlockMath math="w = A\cosh\frac{x}{c} + B\sinh\frac{x}{c}" />
                        <p>と書ける。これを <InlineMath math="w^2 = c^2(1 + w'^2)" /> に代入すると、<InlineMath math="\cosh^2 - \sinh^2 = 1" /> から <InlineMath math="A^2 - B^2 = c^2" /> である。<InlineMath math="A = w(0) > 0" /> なので、点 <InlineMath math="(A/c, -B/c)" /> は双曲線 <InlineMath math="X^2 - Y^2 = 1" /> の右側の枝の上にあり、<InlineMath math="A = c\cosh t_0" />、<InlineMath math="B = -c\sinh t_0" /> となる <InlineMath math="t_0" /> がある。<InlineMath math="x_0 = ct_0" /> とおくと、加法定理から <InlineMath math="w = c\cosh((x - x_0)/c)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\varphi(t) = \sinh t/t" />（<InlineMath math="t > 0" />）とおくと、<InlineMath math="2c\sinh(a/c) = 2a\,\varphi(a/c)" /> である。<InlineMath math="h(t) = t\cosh t - \sinh t" /> は <InlineMath math="h(0) = 0" />、<InlineMath math="h'(t) = t\sinh t > 0" /> なので <InlineMath math="t > 0" /> で正であり、<InlineMath math="\varphi'(t) = h(t)/t^2 > 0" /> である。また <InlineMath math="t \to +0" /> で <InlineMath math="\varphi \to 1" />、<InlineMath math="t \to \infty" /> で <InlineMath math="\varphi \to \infty" /> である。<InlineMath math="c \mapsto a/c" /> は <InlineMath math="(0, \infty)" /> から <InlineMath math="(0, \infty)" /> への狭義減少の全単射なので、<InlineMath math="c \mapsto 2a\,\varphi(a/c)" /> は連続な狭義減少関数で、値域は <InlineMath math="(2a, \infty)" /> である。中間値の定理と単調性から、<InlineMath math="\ell > 2a" /> となる解はちょうど 1 つである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>問題 6 の設定で、<InlineMath math="C^2" /> 級の曲線 <InlineMath math="(u_1, u_2)" /> が <InlineMath math="u_1^2 + u_2^2 = 1" /> を満たし、ある連続関数 <InlineMath math="\lambda(x)" /> について</p>
                    <BlockMath math="F_{u_j} - \frac{d}{dx}F_{u_j'} = 2\lambda u_j \quad (j = 1, 2)" />
                    <p>を満たすとする（<InlineMath math="F = \sqrt{1 + u_1'^2 + u_2'^2}" />）。曲線はつるまき線 <InlineMath math="u_1 = \cos(kx + c)" />、<InlineMath math="u_2 = \sin(kx + c)" />（<InlineMath math="k, c" /> は定数）であり、<InlineMath math="\lambda = k^2/(2\sqrt{1 + k^2})" /> であることを証明せよ。ただし、<InlineMath math="u_1 = \cos\varphi" />、<InlineMath math="u_2 = \sin\varphi" /> となる <InlineMath math="C^2" /> 級関数 <InlineMath math="\varphi" /> が存在することは認めてよい。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（方程式の書き換え）</b> <InlineMath math="u_1' = -\varphi'\sin\varphi" />、<InlineMath math="u_2' = \varphi'\cos\varphi" /> なので <InlineMath math="F = s := \sqrt{1 + \varphi'^2}" /> である。<InlineMath math="\psi = \varphi'/s" />（<InlineMath math="C^1" /> 級）とおくと</p>
                        <BlockMath math="F_{u_1'} = -\psi\sin\varphi, \qquad F_{u_2'} = \psi\cos\varphi" />
                        <p>で、<InlineMath math="F_{u_j} = 0" /> なので、仮定の方程式は</p>
                        <BlockMath math="\begin{aligned} \psi'\sin\varphi + \psi\varphi'\cos\varphi &= 2\lambda\cos\varphi, \\ -\psi'\cos\varphi + \psi\varphi'\sin\varphi &= 2\lambda\sin\varphi \end{aligned}" />
                        <p>となる。</p>
                        <p className="mt-4"><b>Step 2（<InlineMath math="\varphi'" /> が一定）</b> 第 1 式に <InlineMath math="\sin\varphi" />、第 2 式に <InlineMath math="-\cos\varphi" /> を掛けて足すと、<InlineMath math="\psi\varphi'" /> の項と <InlineMath math="\lambda" /> の項が消えて <InlineMath math="\psi' = 0" /> となる。よって <InlineMath math="\varphi'/\sqrt{1 + \varphi'^2} = \psi" /> は定数で、<InlineMath math="|\psi| < 1" /> から <InlineMath math="\varphi' = \psi/\sqrt{1 - \psi^2}" /> も定数 <InlineMath math="k" /> である。したがって <InlineMath math="\varphi = kx + c" /> で、曲線はつるまき線である。</p>
                        <p className="mt-4"><b>Step 3（乗数）</b> 第 1 式に <InlineMath math="\cos\varphi" />、第 2 式に <InlineMath math="\sin\varphi" /> を掛けて足すと <InlineMath math="\psi\varphi' = 2\lambda" /> である。<InlineMath math="\psi = k/\sqrt{1 + k^2}" />、<InlineMath math="\varphi' = k" /> を代入して <InlineMath math="\lambda = k^2/(2\sqrt{1 + k^2})" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
