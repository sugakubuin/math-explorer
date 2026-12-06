import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_5_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="9" number={1}>
                    <p><InlineMath math="u = |x|" /> が、<InlineMath math="\mathbb{R}" /> 上で <InlineMath math="u' = \mathrm{sgn}\,x" /> の弱解であること、すなわちすべてのテスト関数 <InlineMath math="\varphi" /> について <InlineMath math="\int|x|(-\varphi')\,dx = \int\mathrm{sgn}(x)\varphi\,dx" /> であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L = d/dx" /> の形式的共役は <InlineMath math="L^* = -d/dx" /> である（Definition 9.1-1）。<InlineMath math="x > 0" /> と <InlineMath math="x < 0" /> に分けて部分積分すると、<InlineMath math="\varphi" /> の台がコンパクトで <InlineMath math="x = 0" /> では <InlineMath math="|x| = 0" /> なので境界項は消え</p>
                        <BlockMath math="\begin{aligned} -\int|x|\varphi'\,dx &= -\int_0^\infty x\varphi'\,dx + \int_{-\infty}^0x\varphi'\,dx \\ &= \int_0^\infty\varphi\,dx - \int_{-\infty}^0\varphi\,dx \end{aligned}" />
                        <p>であり、これは <InlineMath math="\int\mathrm{sgn}(x)\varphi\,dx" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>次の方程式が、<InlineMath math="t" /> を時間変数とするコワレフスカヤ型（正規形）かどうかを判定せよ。</p>
                    <p className="mt-4">(1) <InlineMath math="u_{tt} = u_{xxx}" /></p>
                    <p>(2) <InlineMath math="u_t = u_x + u" /></p>
                    <p>(3) <InlineMath math="u_{tt} = u_{xt} + u_{xx}" /></p>
                    <ExerciseSolution>
                        <p>Definition 9.3-1 の条件は、右辺の導関数が <InlineMath math="t" /> について <InlineMath math="m - 1" /> 階以下、全体で <InlineMath math="m" /> 階以下であることである。</p>
                        <p>(1) <InlineMath math="m = 2" /> だが <InlineMath math="u_{xxx}" /> は 3 階なので、正規形でない。</p>
                        <p>(2) <InlineMath math="m = 1" /> で、<InlineMath math="u_x" /> は <InlineMath math="t" /> について 0 階、全体で 1 階なので、正規形である。</p>
                        <p>(3) <InlineMath math="m = 2" /> で、<InlineMath math="u_{xt}" /> は <InlineMath math="t" /> について 1 階、全体で 2 階、<InlineMath math="u_{xx}" /> は全体で 2 階なので、正規形である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>上半平面で <InlineMath math="\Delta u = 0" />、<InlineMath math="u(x, 0) = 0" />、<InlineMath math="u_y(x, 0) = \sin(5x)/5" /> の解 <InlineMath math="u = \sinh(5y)\sin(5x)/25" /> について、データ <InlineMath math="u_y(x, 0)" /> の最大値と、<InlineMath math="y = 1" /> での解の最大値を求めよ。</p>
                    <ExerciseSolution>
                        <p>データの最大値は <InlineMath math="1/5 = 0.2" /> である。<InlineMath math="y = 1" /> での最大値は <InlineMath math="\sinh 5/25 \approx 74.2/25 \approx 2.97" /> で、データの約 15 倍である（Example 9.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="u = \max(x, 0)" /> とする。すべてのテスト関数 <InlineMath math="\varphi" /> について <InlineMath math="\int u\varphi''\,dx = \varphi(0)" /> であることを示し、<InlineMath math="u" /> が <InlineMath math="u'' = 0" /> の弱解でないことを確かめよ。また、<InlineMath math="u" /> は <InlineMath math="u' = H(x)" />（ヘヴィサイド関数）の弱解であることを示せ。</p>
                    <ExerciseSolution>
                        <p>部分積分すると</p>
                        <BlockMath math="\int_0^\infty x\varphi''\,dx = \Big[x\varphi'\Big]_0^\infty - \int_0^\infty\varphi'\,dx = \varphi(0)" />
                        <p>である。<InlineMath math="\varphi(0) \ne 0" /> のテスト関数で 0 でないので、<InlineMath math="u'' = 0" /> の弱解ではない（<InlineMath math="u'' = \delta" /> に対応する）。また <InlineMath math="\displaystyle -\int u\varphi'\,dx = -[x\varphi]_0^\infty + \int_0^\infty\varphi\,dx = \int H\varphi\,dx" /> なので、<InlineMath math="u' = H" /> の弱解である。<InlineMath math="u" /> は <InlineMath math="x \ne 0" /> では 1 次関数だが、1 次元のワイルの補題（問題 9.8）から、<InlineMath math="\mathbb{R}" /> 全体で弱い意味の解になるのは 1 次関数だけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p><InlineMath math="u_t = uu_x" />、<InlineMath math="u(x, 0) = x" /> の解の <InlineMath math="t" /> についてのテイラー係数 <InlineMath math="u_t(x, 0)" />、<InlineMath math="u_{tt}(x, 0)/2" /> を方程式から求めよ。さらに解を推測し、それが方程式を満たすことと、解が存在する <InlineMath math="t" /> の範囲を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u_t(x, 0) = x\cdot 1 = x" /> である。方程式を <InlineMath math="t" /> で微分すると <InlineMath math="u_{tt} = u_tu_x + uu_{xt}" /> で、<InlineMath math="t = 0" /> では <InlineMath math="u_{xt}(x, 0) = 1" /> なので <InlineMath math="u_{tt}(x, 0) = x + x = 2x" />、<InlineMath math="u_{tt}/2 = x" /> である。係数がすべて <InlineMath math="x" /> と推測すると</p>
                        <BlockMath math="u = x\sum_{k=0}^\infty t^k = \frac{x}{1 - t}" />
                        <p>である。<InlineMath math="u_t = x/(1 - t)^2" />、<InlineMath math="uu_x = \frac{x}{1 - t}\cdot\frac{1}{1 - t}" /> で一致する。解は <InlineMath math="t < 1" /> でしか存在しない（Example 9.3-2 と同様の局所解）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p>角度 <InlineMath math="\alpha" /> の扇形 <InlineMath math="\{0 < \theta < \alpha\}" /> で、<InlineMath math="u = r^{\pi/\alpha}\sin(\pi\theta/\alpha)" /> は調和で、2 辺上で 0 である。<InlineMath math="\alpha = \pi/2" />、<InlineMath math="\alpha = 2\pi" /> のそれぞれについて、<InlineMath math="u" /> を具体的に書き、原点の近くで <InlineMath math="|\nabla u|" /> が有界かどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = \mathrm{Im}\,z^{\pi/\alpha}" /> なので <InlineMath math="|\nabla u| = |(z^{\pi/\alpha})'| = (\pi/\alpha)r^{\pi/\alpha - 1}" /> である（Example 9.2-2）。</p>
                        <p>(1) <InlineMath math="\alpha = \pi/2" /> では <InlineMath math="u = r^2\sin 2\theta = 2xy" /> で、<InlineMath math="|\nabla u| = 2r" /> は有界である（凸な角では滑らか）。</p>
                        <p>(2) <InlineMath math="\alpha = 2\pi" />（亀裂）では <InlineMath math="u = r^{1/2}\sin(\theta/2)" /> で、<InlineMath math="|\nabla u| = r^{-1/2}/2" /> は <InlineMath math="r \to 0" /> で非有界である（§9.2 備考の応力集中）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p>後退熱方程式 <InlineMath math="u_t = -u_{xx}" /> の解 <InlineMath math="e^{n^2t}\sin(nx)/n" /> について、時刻 <InlineMath math="t = 0.1" /> での最大値が初期値の最大値の <InlineMath math="10^6" /> 倍以上になる最小の自然数 <InlineMath math="n" /> を求めよ（<InlineMath math="\ln 10 \approx 2.303" />）。</p>
                    <ExerciseSolution>
                        <p>増幅率は <InlineMath math="e^{n^2t}" /> なので（Example 9.4-3）、<InlineMath math="e^{0.1n^2} \ge 10^6" />、すなわち <InlineMath math="n^2 \ge 10\cdot 6\ln 10 \approx 138.2" /> が条件である。<InlineMath math="11^2 = 121 < 138.2 \le 144 = 12^2" /> なので <InlineMath math="n = 12" /> である。波長 <InlineMath math="2\pi/12 \approx 0.52" /> 程度の誤差が、わずか 0.1 の時間で 100 万倍に増幅される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="9" number={8}>
                    <p><InlineMath math="u" /> を <InlineMath math="\mathbb{R}" /> 上の連続関数とし、すべてのテスト関数 <InlineMath math="\varphi \in C_c^\infty(\mathbb{R})" /> について <InlineMath math="\int u\varphi''\,dx = 0" /> とする。このとき <InlineMath math="u" /> は 1 次関数であることを証明せよ。ただし、<InlineMath math="\eta" /> を <InlineMath math="[-1, 1]" /> に台を持つ非負の <InlineMath math="C^\infty" /> 関数で <InlineMath math="\int\eta = 1" /> とし、<InlineMath math="\eta_\varepsilon(x) = \eta(x/\varepsilon)/\varepsilon" /> とするとき、<InlineMath math="u_\varepsilon = \eta_\varepsilon * u" /> は <InlineMath math="C^\infty" /> 級で、有界区間上で <InlineMath math="u" /> に一様収束することを用いてよい。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（軟化した関数は 1 次関数）</b> <InlineMath math="x" /> を固定すると <InlineMath math="\varphi(y) = \eta_\varepsilon(x - y)" /> はテスト関数で、<InlineMath math="\frac{d^2}{dx^2}\eta_\varepsilon(x - y) = \varphi''(y)" /> である。積分記号下で微分して</p>
                        <BlockMath math="u_\varepsilon''(x) = \int u(y)\varphi''(y)\,dy = 0" />
                        <p>なので、<InlineMath math="u_\varepsilon(x) = a_\varepsilon + b_\varepsilon x" /> と書ける。</p>
                        <p><b>Step 2（係数の収束）</b> <InlineMath math="a_\varepsilon = u_\varepsilon(0) \to u(0)" />、<InlineMath math="a_\varepsilon + b_\varepsilon = u_\varepsilon(1) \to u(1)" /> なので、<InlineMath math="a_\varepsilon \to a = u(0)" />、<InlineMath math="b_\varepsilon \to b = u(1) - u(0)" /> である。</p>
                        <p><b>Step 3（結論）</b> 各 <InlineMath math="x" /> で <InlineMath math="u(x) = \lim u_\varepsilon(x) = \lim(a_\varepsilon + b_\varepsilon x) = a + bx" /> である。よって <InlineMath math="u" /> は 1 次関数である。これは 1 次元でのワイルの補題（Theorem 9.2-1）である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p><InlineMath math="c" /> を実数、<InlineMath math="F" /> を <InlineMath math="\mathbb{R}" /> 上の局所可積分関数とする。<InlineMath math="u(x, t) = F(x - ct)" /> が、<InlineMath math="\mathbb{R}^2" /> 上で輸送方程式 <InlineMath math="u_t + cu_x = 0" /> の弱解であること、すなわちすべてのテスト関数 <InlineMath math="\varphi \in C_c^\infty(\mathbb{R}^2)" /> について</p>
                    <BlockMath math="\int\!\!\int F(x - ct)(\varphi_t + c\varphi_x)\,dx\,dt = 0" />
                    <p>であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（変数変換）</b> <InlineMath math="s = x - ct" />、<InlineMath math="\tau = t" /> とおくと、<InlineMath math="(x, t) = (s + c\tau, \tau)" /> でヤコビアンは 1 である。<InlineMath math="\psi(s, \tau) = \varphi(s + c\tau, \tau)" /> とおくと、<InlineMath math="\psi" /> は <InlineMath math="C^\infty" /> 級でコンパクトな台を持ち、連鎖律から</p>
                        <BlockMath math="\psi_\tau(s, \tau) = c\varphi_x + \varphi_t" />
                        <p>である（右辺は <InlineMath math="(s + c\tau, \tau)" /> で評価）。</p>
                        <p><b>Step 2（積分）</b> よって左辺は</p>
                        <BlockMath math="\int\!\!\int F(s)\psi_\tau(s, \tau)\,ds\,d\tau = \int F(s)\Big(\int\psi_\tau\,d\tau\Big)ds" />
                        <p>である（<InlineMath math="F" /> は局所可積分、<InlineMath math="\psi_\tau" /> は有界でコンパクトな台を持つので、フビニの定理が使える）。</p>
                        <p><b>Step 3（結論）</b> 各 <InlineMath math="s" /> で <InlineMath math="\tau \mapsto \psi(s, \tau)" /> はコンパクトな台を持つので、<InlineMath math="\int\psi_\tau\,d\tau = 0" /> である。よって左辺は 0 である。<InlineMath math="F = H" />、<InlineMath math="c = 1" /> とすると Example 9.1-3 になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p>帯 <InlineMath math="S = \mathbb{R} \times [0, 1]" /> 上で <InlineMath math="C^2" /> 級の調和関数 <InlineMath math="u" /> 全体を考える。どんな定数 <InlineMath math="C" /> をとっても、すべての有界な <InlineMath math="u" /> について</p>
                    <BlockMath math="\sup_x|u(x, 1)| \le C\Big(\sup_x|u(x, 0)| + \sup_x|u_y(x, 0)|\Big)" />
                    <p>が成り立つことはないことを証明せよ。すなわち、ラプラス方程式のコーシー問題は、最大値ノルムで連続依存性を持たない。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（反例の族）</b> 自然数 <InlineMath math="n" /> に対し <InlineMath math="u_n = \sinh(ny)\sin(nx)/n^2" /> とおく。<InlineMath math="\Delta u_n = (n^2 - n^2)u_n = 0" /> で、<InlineMath math="S" /> 上で <InlineMath math="|u_n| \le \sinh(n)/n^2" /> と有界である（Example 9.4-2）。</p>
                        <p><b>Step 2（両辺の計算）</b> <InlineMath math="u_n(x, 0) = 0" />、<InlineMath math="\partial_yu_n(x, 0) = \sin(nx)/n" /> なので右辺の括弧内は <InlineMath math="1/n" /> である。左辺は <InlineMath math="\sinh(n)/n^2" /> である（<InlineMath math="\sin(nx) = 1" /> となる <InlineMath math="x" /> がある）。</p>
                        <p><b>Step 3（矛盾）</b> 不等式が成り立つと仮定すると、すべての <InlineMath math="n" /> について <InlineMath math="\sinh(n)/n^2 \le C/n" />、すなわち <InlineMath math="\sinh(n)/n \le C" /> である。しかし <InlineMath math="\sinh(n)/n \ge (e^n - 1)/(2n) \to \infty" /> なので矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
