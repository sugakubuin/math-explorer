import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_4_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="8" number={1}>
                    <p>熱核を <InlineMath math="G_t(x) = (4\pi t)^{-1/2}e^{-x^2/(4t)}" /> とする。熱方程式 <InlineMath math="u_t = u_{xx}" /> の初期値 <InlineMath math="u(x, 0) = e^{-x^2/4}" /> に対する解 <InlineMath math="u = G_t * f" /> を求めよ。また、時刻 <InlineMath math="t" /> での最大値と、全熱量 <InlineMath math="\int u(x, t)\,dx" /> を求めよ。ただし <InlineMath math="G_t * G_s = G_{t+s}" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = e^{-x^2/4} = \sqrt{4\pi}\,G_1(x)" /> なので</p>
                        <BlockMath math="\begin{aligned} u(x, t) &= \sqrt{4\pi}\,(G_t * G_1)(x) = \sqrt{4\pi}\,G_{1+t}(x) \\ &= \frac{1}{\sqrt{1 + t}}\exp\Big(-\frac{x^2}{4(1 + t)}\Big) \end{aligned}" />
                        <p>である（Theorem 8.1-1）。最大値は <InlineMath math="x = 0" /> での <InlineMath math="(1 + t)^{-1/2}" /> である。全熱量は <InlineMath math="\sqrt{4\pi}\int G_{1+t} = 2\sqrt{\pi}" /> であり、<InlineMath math="\int f = 2\sqrt{\pi}" /> と等しい（Proposition 8.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>波動方程式 <InlineMath math="u_{tt} = 4u_{xx}" /> の初期値問題 <InlineMath math="u(x, 0) = \sin x" />、<InlineMath math="u_t(x, 0) = 2\cos x" /> の解を、ダランベールの公式</p>
                    <BlockMath math="u = \tfrac{1}{2}\big(f(x + ct) + f(x - ct)\big) + \tfrac{1}{2c}\int_{x-ct}^{x+ct}g" />
                    <p>で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c = 2" /> である（Theorem 8.2-1）。第1項は <InlineMath math="\frac{1}{2}(\sin(x + 2t) + \sin(x - 2t)) = \sin x\cos 2t" /> である。第2項は</p>
                        <BlockMath math="\frac{1}{4}\int_{x-2t}^{x+2t}2\cos y\,dy = \cos x\sin 2t" />
                        <p>である。よって <InlineMath math="u = \sin x\cos 2t + \cos x\sin 2t = \sin(x + 2t)" /> であり、形を変えずに速さ 2 で左に進む波である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>上半平面 <InlineMath math="y > 0" /> で、境界値 <InlineMath math="f = \mathbf{1}_{[0,\infty)}" /> に対するポアソン積分</p>
                    <BlockMath math="u(x, y) = \frac{1}{\pi}\int_{\mathbb{R}}\frac{y\,f(t)}{(x - t)^2 + y^2}\,dt" />
                    <p>を計算せよ。また、<InlineMath math="z = x + iy" /> の偏角 <InlineMath math="\theta \in (0, \pi)" /> を使って表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\int\frac{y\,dt}{(x - t)^2 + y^2} = \arctan\frac{t - x}{y}" /> なので</p>
                        <BlockMath math="u = \frac{1}{\pi}\Big(\frac{\pi}{2} + \arctan\frac{x}{y}\Big) = \frac{1}{2} + \frac{1}{\pi}\arctan\frac{x}{y}" />
                        <p>である。<InlineMath math="y > 0" /> では <InlineMath math="\arctan(x/y) = \pi/2 - \theta" /> なので <InlineMath math="u = 1 - \theta/\pi" /> である。<InlineMath math="\theta = \mathrm{Im}\log z" /> は調和であり、<InlineMath math="x > 0" /> の境界に近づくと <InlineMath math="\theta \to 0" />、<InlineMath math="x < 0" /> では <InlineMath math="\theta \to \pi" /> なので、境界値 1 と 0 が確かめられる（Theorem 8.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="8" number={4}>
                    <p>熱方程式 <InlineMath math="u_t = \kappa u_{xx}" /> の初期値 <InlineMath math="f(x) = \cos x" /> に対する解 <InlineMath math="u = G_{\kappa t} * f" /> を求め、熱方程式を満たすことを確かめよ。ただし <InlineMath math="\int G_{\kappa t}(y)e^{-iy\xi}dy = e^{-\kappa t\xi^2}" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\cos x = \mathrm{Re}\,e^{ix}" /> であり、<InlineMath math="G_{\kappa t}" /> は実数値なので <InlineMath math="u = \mathrm{Re}(G_{\kappa t} * e^{i\cdot})" /> である。</p>
                        <BlockMath math="\begin{aligned} (G_{\kappa t} * e^{i\cdot})(x) &= \int G_{\kappa t}(y)e^{i(x - y)}dy \\ &= e^{ix}e^{-\kappa t} \end{aligned}" />
                        <p>なので <InlineMath math="u(x, t) = e^{-\kappa t}\cos x" /> である。<InlineMath math="u_t = -\kappa e^{-\kappa t}\cos x = \kappa u_{xx}" /> であり、<InlineMath math="u(x, 0) = \cos x" /> である。<InlineMath math="f" /> は可積分でないが有界連続なので Theorem 8.1-1 が適用でき、周波数 1 の成分が <InlineMath math="e^{-\kappa\xi^2t}" />（<InlineMath math="\xi = 1" />）倍に減衰する様子が見える。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p>波動方程式 <InlineMath math="u_{tt} = c^2u_{xx}" /> で、初期変位を 0、初期速度を <InlineMath math="|x| \le 1" /> で <InlineMath math="g(x) = (1 - x^2)^2" />、<InlineMath math="|x| > 1" /> で 0 とする。</p>
                    <p className="mt-4">(1) <InlineMath math="g" /> が <InlineMath math="C^1" /> 級であることを確かめ、エネルギー <InlineMath math="E = \frac{1}{2}\int(u_t^2 + c^2u_x^2)dx" /> の値を求めよ。</p>
                    <p className="mt-4">(2) <InlineMath math="t \ge 1/c" /> のとき <InlineMath math="u(0, t)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="g'(x) = -4x(1 - x^2)" /> は <InlineMath math="x = \pm 1" /> で 0 なので、<InlineMath math="g \in C^1" /> である。エネルギーは保存されるので <InlineMath math="t = 0" /> で計算すればよく（Proposition 8.2-1）、<InlineMath math="u_x(x, 0) = 0" />、<InlineMath math="u_t(x, 0) = g" /> から</p>
                        <BlockMath math="\begin{aligned} E &= \frac{1}{2}\int_{-1}^{1}(1 - x^2)^4dx = \int_0^1(1 - x^2)^4dx \\ &= 1 - \frac{4}{3} + \frac{6}{5} - \frac{4}{7} + \frac{1}{9} = \frac{128}{315} \end{aligned}" />
                        <p>である（<InlineMath math="c" /> によらない）。</p>
                        <p className="mt-4">(2) <InlineMath math="ct \ge 1" /> ならば <InlineMath math="[-ct, ct] \supset [-1, 1]" /> なので</p>
                        <BlockMath math="\begin{aligned} u(0, t) &= \frac{1}{2c}\int_{-1}^{1}(1 - x^2)^2dx \\ &= \frac{1}{2c}\cdot\frac{16}{15} = \frac{8}{15c} \end{aligned}" />
                        <p>である。原点では、初速度による変位が一定値に落ち着く。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>上半平面で有界かつ調和で、閉上半平面で連続、境界値が <InlineMath math="u(x, 0) = \frac{1}{1 + x^2}" /> となる関数 <InlineMath math="u" /> を求めよ。また、そのような関数がただ1つであることを説明せよ。ポアソン核 <InlineMath math="P_y(x) = \frac{y}{\pi(x^2 + y^2)}" /> の変換が <InlineMath math="e^{-y|\xi|}" /> であることを用いてよい。</p>
                    <ExerciseSolution>
                        <p>境界値は <InlineMath math="f = \pi P_1" /> である。ポアソン積分は <InlineMath math="u = P_y * f = \pi P_y * P_1" /> であり、変換は <InlineMath math="\pi e^{-y|\xi|}e^{-|\xi|} = \pi e^{-(1+y)|\xi|}" /> なので、フーリエ変換の一意性から</p>
                        <BlockMath math="u(x, y) = \pi P_{1+y}(x) = \frac{1 + y}{x^2 + (1 + y)^2}" />
                        <p>である。実際 <InlineMath math="\frac{i}{z + i} = \frac{(1 + y) + ix}{x^2 + (1 + y)^2}" /> の実部なので調和であり、<InlineMath math="0 < u \le 1" /> で有界、<InlineMath math="y = 0" /> で <InlineMath math="\frac{1}{1 + x^2}" /> となる。2つの解の差は、境界値 0 の有界調和関数で閉上半平面で連続なので、Proposition 8.3-1 より 0 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p>区間 <InlineMath math="0 < x < 1" /> で <InlineMath math="u_t = u_{xx}" />、<InlineMath math="u(0, t) = u(1, t) = 0" /> とし、初期値を <InlineMath math="0 \le x \le 1/2" /> で <InlineMath math="f(x) = x" />、<InlineMath math="1/2 \le x \le 1" /> で <InlineMath math="f(x) = 1 - x" /> とする。</p>
                    <p className="mt-4">(1) <InlineMath math="\displaystyle b_n = 2\int_0^1f(x)\sin n\pi x\,dx" /> を求めよ。</p>
                    <p className="mt-4">(2) 中央の温度 <InlineMath math="u(1/2, t)" /> が初期値 <InlineMath math="1/2" /> の 10 分の 1 になる時刻を、級数の第1項で近似して求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f" /> は <InlineMath math="x = 1/2" /> について対称なので、<InlineMath math="n" /> が偶数のとき <InlineMath math="b_n = 0" /> である。部分積分すると</p>
                        <BlockMath math="b_n = \frac{4}{n^2\pi^2}\sin\frac{n\pi}{2}" />
                        <p>である。検算として <InlineMath math="\displaystyle \sum_n b_n\sin\frac{n\pi}{2} = \frac{4}{\pi^2}\sum_{n:\,\text{奇数}}\frac{1}{n^2} = \frac{4}{\pi^2}\cdot\frac{\pi^2}{8} = \frac{1}{2} = f(\tfrac{1}{2})" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="f" /> は Theorem 8.4-1 の仮定を満たし、<InlineMath math="\displaystyle u(\frac{1}{2}, t) = \sum_{n:\,\text{奇数}}\frac{4}{n^2\pi^2}e^{-n^2\pi^2t}" /> である。第1項で <InlineMath math="\frac{4}{\pi^2}e^{-\pi^2t} = 0.05" /> を解くと</p>
                        <BlockMath math="t = \frac{1}{\pi^2}\log\frac{80}{\pi^2} \approx 0.212" />
                        <p>である。このとき第2項は <InlineMath math="\frac{4}{9\pi^2}e^{-9\pi^2t} \approx 3 \times 10^{-10}" /> であり、近似の誤差は無視できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="8" number={8}>
                    <p><InlineMath math="T > 0" /> とし、<InlineMath math="u" /> は閉長方形 <InlineMath math="[0, 1] \times [0, T]" /> で <InlineMath math="u" />、<InlineMath math="u_x" />、<InlineMath math="u_{xx}" />、<InlineMath math="u_t" /> が連続な関数とする。<InlineMath math="u_t = u_{xx}" />、<InlineMath math="u(0, t) = u(1, t) = 0" />、<InlineMath math="u(x, 0) = 0" /> ならば、<InlineMath math="u" /> は恒等的に 0 であることを証明せよ。これにより、有界区間の熱方程式の初期値境界値問題の解は一意である。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（エネルギーの定義）</b>：<InlineMath math="\displaystyle E(t) = \int_0^1u(x, t)^2dx" /> とおく。<InlineMath math="u" /> と <InlineMath math="u_t" /> は閉長方形で連続なので、積分記号下で微分でき、<InlineMath math="E" /> は <InlineMath math="C^1" /> 級で <InlineMath math="\displaystyle E'(t) = 2\int_0^1uu_t\,dx" /> である。</p>
                        <p className="mt-4"><b>Step 2（部分積分）</b>：方程式と境界条件 <InlineMath math="u(0, t) = u(1, t) = 0" /> から</p>
                        <BlockMath math="\begin{aligned} E'(t) &= 2\int_0^1uu_{xx}\,dx \\ &= 2\big[uu_x\big]_0^1 - 2\int_0^1u_x^2\,dx \\ &= -2\int_0^1u_x^2\,dx \le 0 \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 3（結論）</b>：<InlineMath math="E" /> は単調非増加で <InlineMath math="E(0) = 0" />、<InlineMath math="E \ge 0" /> なので、<InlineMath math="E \equiv 0" /> である。<InlineMath math="u(\cdot, t)^2" /> は連続で非負なので、<InlineMath math="u(\cdot, t) = 0" /> がすべての <InlineMath math="t" /> で成り立つ。2つの解の差にこれを適用すれば、解の一意性が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="f" /> を有界連続な関数で <InlineMath math="\int(1 + x^2)|f(x)|\,dx < \infty" /> を満たすものとし、<InlineMath math="u = G_{\kappa t} * f" />（<InlineMath math="G_{\kappa t}(x) = (4\pi\kappa t)^{-1/2}e^{-x^2/(4\kappa t)}" />）とする。<InlineMath math="t > 0" /> で</p>
                    <BlockMath math="\begin{aligned} \int xu(x, t)\,dx &= \int xf(x)\,dx \\ \int x^2u(x, t)\,dx &= \int x^2f(x)\,dx + 2\kappa t\int f(x)\,dx \end{aligned}" />
                    <p>が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（熱核のモーメント）</b>：<InlineMath math="G_{\kappa t}" /> は偶関数で <InlineMath math="\int G_{\kappa t} = 1" />、分散 <InlineMath math="\int x^2G_{\kappa t}(x)\,dx = 2\kappa t" /> である（平均 0、分散 <InlineMath math="2\kappa t" /> の正規分布の密度）。<InlineMath math="x = y + w" /> と置換すると</p>
                        <BlockMath math="\begin{aligned} \int xG_{\kappa t}(x - y)\,dx &= y \\ \int x^2G_{\kappa t}(x - y)\,dx &= y^2 + 2\kappa t \end{aligned}" />
                        <p>である（交差項 <InlineMath math="2y\int wG_{\kappa t}(w)\,dw" /> は奇関数の積分で 0）。</p>
                        <p className="mt-4"><b>Step 2（フビニの定理の適用）</b>：Step 1 より</p>
                        <BlockMath math="\begin{aligned} &\int\!\!\int x^2G_{\kappa t}(x - y)|f(y)|\,dy\,dx \\ &= \int(y^2 + 2\kappa t)|f(y)|\,dy < \infty \end{aligned}" />
                        <p>であり、<InlineMath math="|x| \le 1 + x^2" /> から1次の場合も絶対可積分である。よって積分の順序を交換できる（3-3 測度論）。</p>
                        <p className="mt-4"><b>Step 3（計算）</b>：順序を交換すると</p>
                        <BlockMath math="\begin{aligned} \int x^2u\,dx &= \int f(y)\Big(\int x^2G_{\kappa t}(x - y)\,dx\Big)dy \\ &= \int(y^2 + 2\kappa t)f(y)\,dy \end{aligned}" />
                        <p>であり、1次のモーメントも同様に <InlineMath math="\int yf(y)\,dy" /> となる。熱の重心は動かず、広がり（2次モーメント）は時間に比例して増える。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="\displaystyle \mathrm{erfc}(z) = \frac{2}{\sqrt{\pi}}\int_z^\infty e^{-v^2}dv" /> とし、<InlineMath math="x > 0" />、<InlineMath math="t > 0" /> で <InlineMath math="u(x, t) = \mathrm{erfc}\frac{x}{2\sqrt{t}}" /> とおく。次を証明せよ。</p>
                    <p className="mt-4">(1) <InlineMath math="u_t = u_{xx}" /> である。</p>
                    <p className="mt-4">(2) <InlineMath math="0 < u < 1" /> であり、<InlineMath math="u" /> は <InlineMath math="x" /> について狭義減少、<InlineMath math="t" /> について狭義増加である。</p>
                    <p className="mt-4">(3) <InlineMath math="x \to +0" /> で <InlineMath math="u \to 1" />、<InlineMath math="t \to +0" /> で <InlineMath math="u \to 0" />（<InlineMath math="x > 0" /> を固定）である。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（導関数の計算）</b>：<InlineMath math="z = x/(2\sqrt{t})" /> とおくと <InlineMath math="\frac{d}{dz}\mathrm{erfc}(z) = -\frac{2}{\sqrt{\pi}}e^{-z^2}" /> である。<InlineMath math="z_x = \frac{1}{2\sqrt{t}}" />、<InlineMath math="z_t = -\frac{x}{4t^{3/2}}" /> から</p>
                        <BlockMath math="\begin{aligned} u_x &= -\frac{1}{\sqrt{\pi t}}e^{-x^2/(4t)} \\ u_t &= \frac{x}{2\sqrt{\pi}\,t^{3/2}}e^{-x^2/(4t)} \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 2（方程式）</b>：<InlineMath math="u_x" /> をさらに <InlineMath math="x" /> で微分すると</p>
                        <BlockMath math="u_{xx} = -\frac{1}{\sqrt{\pi t}}\cdot\Big(-\frac{x}{2t}\Big)e^{-x^2/(4t)} = u_t" />
                        <p>であり、(1) が成り立つ。</p>
                        <p className="mt-4"><b>Step 3（単調性と範囲）</b>：<InlineMath math="x, t > 0" /> で <InlineMath math="u_x < 0" />、<InlineMath math="u_t > 0" /> なので、<InlineMath math="x" /> について狭義減少、<InlineMath math="t" /> について狭義増加である。<InlineMath math="\mathrm{erfc}" /> は <InlineMath math="(0, \infty)" /> で狭義減少し、<InlineMath math="\mathrm{erfc}(0) = \frac{2}{\sqrt{\pi}}\cdot\frac{\sqrt{\pi}}{2} = 1" />、<InlineMath math="\mathrm{erfc}(z) \to 0" />（<InlineMath math="z \to \infty" />）なので、<InlineMath math="z > 0" /> で <InlineMath math="0 < \mathrm{erfc}(z) < 1" /> である。</p>
                        <p className="mt-4"><b>Step 4（境界と初期の極限）</b>：<InlineMath math="x \to +0" /> のとき <InlineMath math="z \to 0" /> なので <InlineMath math="u \to 1" /> であり、<InlineMath math="t \to +0" /> のとき <InlineMath math="z \to \infty" /> なので <InlineMath math="u \to 0" /> である。したがって <InlineMath math="u" /> は、端の温度を時刻 0 に 0 から 1 に上げたときの半無限区間の有界な解である（Example 8.4-4）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
