import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_5_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>波動方程式 <InlineMath math="u_{tt} = u_{xx}" />（<InlineMath math="x \in \mathbb{R}" />）の初期値問題 <InlineMath math="u(x, 0) = 0" />、<InlineMath math="u_t(x, 0) = \cos x" /> の解を、ダランベールの公式</p>
                    <BlockMath math="\begin{aligned} u &= \frac{f(x + ct) + f(x - ct)}{2} \\ &\quad + \frac{1}{2c}\int_{x-ct}^{x+ct}g(s)\,ds \end{aligned}" />
                    <p>で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c = 1" />、<InlineMath math="f = 0" /> なので（Theorem 6.2-1）</p>
                        <BlockMath math="u = \frac{1}{2}\int_{x-t}^{x+t}\cos s\,ds = \frac{\sin(x + t) - \sin(x - t)}{2} = \cos x\sin t" />
                        <p>である。<InlineMath math="u_{tt} = -\cos x\sin t = u_{xx}" /> で、<InlineMath math="u(x, 0) = 0" />、<InlineMath math="u_t(x, 0) = \cos x" /> を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>波速 <InlineMath math="c = 2" /> の波動方程式について、点 <InlineMath math="(x_0, t_0) = (3, 1)" /> の依存域を求めよ。また、初期値が区間 <InlineMath math="[-1, 0]" /> の外で 0 のとき、時刻 <InlineMath math="t = 2" /> で解が 0 でありうる <InlineMath math="x" /> の範囲を求めよ。</p>
                    <ExerciseSolution>
                        <p>依存域は <InlineMath math="[3 - 2, 3 + 2] = [1, 5]" /> である（Definition 6.2-1）。初期値の台 <InlineMath math="[-1, 0]" /> の各点の影響域の和は <InlineMath math="\{-1 - 2t \le x \le 2t\}" /> なので、<InlineMath math="t = 2" /> で解が 0 でありうるのは <InlineMath math="-5 \le x \le 4" /> である（Proposition 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>長さ <InlineMath math="L = 0.5" /> m の両端を固定した弦の波速が <InlineMath math="c = 200" /> m/s のとき、第 <InlineMath math="n" /> モードの振動数（Hz）を求めよ。</p>
                    <ExerciseSolution>
                        <p>固有角振動数は <InlineMath math="\omega_n = n\pi c/L" />（Example 6.3-1）なので、振動数は</p>
                        <BlockMath math="\frac{\omega_n}{2\pi} = \frac{nc}{2L} = \frac{200n}{1} = 200n\ \text{Hz}" />
                        <p>である。基本振動数は 200 Hz、倍音は 400 Hz、600 Hz、… である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>両端を固定した弦 <InlineMath math="u_{tt} = u_{xx}" />（<InlineMath math="0 < x < \pi" />）で、<InlineMath math="u(x, 0) = \sin x + \frac{1}{2}\sin 3x" />、<InlineMath math="u_t(x, 0) = \sin 2x" /> の解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L = \pi" />、<InlineMath math="c = 1" /> なので <InlineMath math="\omega_n = n" /> である。固有モード <InlineMath math="\sin nx(A_n\cos nt + B_n\sin nt)" />（Example 6.3-1）の係数は <InlineMath math="A_1 = 1" />、<InlineMath math="A_3 = 1/2" />、<InlineMath math="2B_2 = 1" /> で、他は 0 である。よって</p>
                        <BlockMath math="u = \sin x\cos t + \frac{1}{2}\sin 3x\cos 3t + \frac{1}{2}\sin 2x\sin 2t" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>問題 6.4 の解のエネルギー <InlineMath math="\displaystyle E = \frac{1}{2}\int_0^\pi(u_t^2 + u_x^2)\,dx" /> を、<InlineMath math="t = 0" /> での値から直接計算せよ。また、それが各モードのエネルギー <InlineMath math="A^2\omega^2L/4" />（振幅 <InlineMath math="A" />、角振動数 <InlineMath math="\omega" />）の和に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t = 0" /> で <InlineMath math="u_t = \sin 2x" />、<InlineMath math="u_x = \cos x + \frac{3}{2}\cos 3x" /> である。異なる三角関数の積の積分は 0 で、<InlineMath math="\displaystyle \int_0^\pi\sin^2kx = \int_0^\pi\cos^2kx = \pi/2" /> なので</p>
                        <BlockMath math="E = \frac{1}{2}\Big(\frac{\pi}{2} + \frac{\pi}{2} + \frac{9}{4}\cdot\frac{\pi}{2}\Big) = \frac{17\pi}{16}" />
                        <p>である。モードごとには、第 1 モード（<InlineMath math="A = 1" />、<InlineMath math="\omega = 1" />）が <InlineMath math="\pi/4" />、第 2 モード（振幅 <InlineMath math="1/2" />、<InlineMath math="\omega = 2" />）が <InlineMath math="\frac{1}{4}\cdot 4\cdot\frac{\pi}{4} = \frac{\pi}{4}" />、第 3 モード（<InlineMath math="A = 1/2" />、<InlineMath math="\omega = 3" />）が <InlineMath math="\frac{1}{4}\cdot 9\cdot\frac{\pi}{4} = \frac{9\pi}{16}" /> で（Example 6.3-3）、和は <InlineMath math="17\pi/16" /> に一致する。直交性のため、異なるモードの間でエネルギーのやりとりはない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>半無限の弦 <InlineMath math="x > 0" /> で端が自由（<InlineMath math="u_x(0, t) = 0" />）とし、<InlineMath math="u(x, 0) = f(x)" />、<InlineMath math="u_t(x, 0) = 0" /> とする（<InlineMath math="f" /> は <InlineMath math="C^2" /> で <InlineMath math="f'(0) = 0" />）。<InlineMath math="f" /> を偶関数 <InlineMath math="\tilde{f}" /> に延長してダランベールの公式を使うと、境界条件が満たされることを示せ。また、端での反射で波の符号はどうなるか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = (\tilde{f}(x + ct) + \tilde{f}(x - ct))/2" /> とおく。<InlineMath math="f'(0) = 0" /> なので偶関数延長 <InlineMath math="\tilde{f}" /> は <InlineMath math="C^2" /> 級で、<InlineMath math="\tilde{f}'" /> は奇関数である。よって</p>
                        <BlockMath math="u_x(0, t) = \frac{\tilde{f}'(ct) + \tilde{f}'(-ct)}{2} = 0" />
                        <p>である。左に進む山が端に達すると、延長部分から来た同じ向きの山 <InlineMath math="\tilde{f}(-x) = f(x)" /> が右に進むので、自由端では符号を変えずに反射する。固定端で符号が反転する（Example 6.2-4）のと対照的である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>3 次元の波動方程式 <InlineMath math="u_{tt} = c^2\Delta u" /> で、<InlineMath math="u(x, 0) = 0" />、<InlineMath math="u_t(x, 0) = e^{-|x|^2}" /> の球対称な解を、<InlineMath math="v = ru" /> が 1 次元波動方程式を満たすことを使って求めよ。また原点での値 <InlineMath math="u(0, t)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 6.5-1 で <InlineMath math="F = 0" />、<InlineMath math="G(s) = se^{-s^2}" /> とすると</p>
                        <BlockMath math="\begin{aligned} u(r, t) &= \frac{1}{2cr}\int_{r-ct}^{r+ct}se^{-s^2}\,ds \\ &= \frac{e^{-(r-ct)^2} - e^{-(r+ct)^2}}{4cr} \end{aligned}" />
                        <p>である。<InlineMath math="r \to 0" /> では分子が 0 に近づくので、分子の <InlineMath math="r = 0" /> での微分係数 <InlineMath math="4cte^{-c^2t^2}" /> を使うと</p>
                        <BlockMath math="u(0, t) = te^{-c^2t^2}" />
                        <p>である。原点の値は時刻 <InlineMath math="1/(\sqrt{2}c)" /> で最大になり、その後急速に 0 に近づく。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="k > 0" /> とし、減衰のある波動方程式 <InlineMath math="u_{tt} + 2ku_t = c^2u_{xx}" />（<InlineMath math="0 < x < L" />）を、境界条件 <InlineMath math="u(0, t) = u(L, t) = 0" /> のもとで考える。<InlineMath math="C^2" /> 解に対して <InlineMath math="\displaystyle E(t) = \frac{1}{2}\int_0^L(u_t^2 + c^2u_x^2)\,dx" /> は単調非増加であることを示し、初期境界値問題の解が一意であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（エネルギーの微分）</b> Proposition 6.3-1 の証明と同様に、積分記号下で微分して部分積分すると</p>
                        <BlockMath math="E'(t) = \int_0^Lu_t(u_{tt} - c^2u_{xx})\,dx + \Big[c^2u_xu_t\Big]_0^L" />
                        <p>である。境界条件から <InlineMath math="u_t(0, t) = u_t(L, t) = 0" /> なので境界項は 0 であり、方程式から <InlineMath math="u_{tt} - c^2u_{xx} = -2ku_t" /> なので</p>
                        <BlockMath math="E'(t) = -2k\int_0^Lu_t^2\,dx \le 0" />
                        <p>である。</p>
                        <p><b>Step 2（一意性）</b> 2 つの解の差 <InlineMath math="w" /> は同じ方程式と斉次の境界条件を満たし、<InlineMath math="w(x, 0) = w_t(x, 0) = 0" /> である。<InlineMath math="E_w(0) = 0" /> で、Step 1 から <InlineMath math="0 \le E_w(t) \le E_w(0) = 0" /> なので <InlineMath math="E_w \equiv 0" /> である。よって <InlineMath math="w_t = w_x = 0" /> で <InlineMath math="w" /> は定数、<InlineMath math="w(x, 0) = 0" /> から <InlineMath math="w = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="u" /> を <InlineMath math="u_{tt} = c^2u_{xx}" /> の <InlineMath math="\mathbb{R}^2" /> 上の <InlineMath math="C^2" /> 解とする。<InlineMath math="(x, t)" /> 平面で、辺が特性直線 <InlineMath math="x + ct = " /> 一定、<InlineMath math="x - ct = " /> 一定に平行な平行四辺形の頂点を順に <InlineMath math="A, B, C, D" /> とする（<InlineMath math="A, C" /> が向かい合う頂点）。このとき <InlineMath math="u(A) + u(C) = u(B) + u(D)" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（一般解）</b> Theorem 6.2-1 の証明（Example 4.4-3）から、<InlineMath math="C^2" /> 解は <InlineMath math="u = F(\xi) + G(\eta)" />、<InlineMath math="\xi = x + ct" />、<InlineMath math="\eta = x - ct" /> と書ける。</p>
                        <p><b>Step 2（頂点の座標）</b> 平行四辺形の辺は <InlineMath math="\xi" /> 一定または <InlineMath math="\eta" /> 一定の直線なので、<InlineMath math="(\xi, \eta)" /> 座標では辺が座標軸に平行な長方形である。よって頂点は順に <InlineMath math="A = (\xi_1, \eta_1)" />、<InlineMath math="B = (\xi_2, \eta_1)" />、<InlineMath math="C = (\xi_2, \eta_2)" />、<InlineMath math="D = (\xi_1, \eta_2)" /> と表せる。</p>
                        <p><b>Step 3（等式）</b> したがって</p>
                        <BlockMath math="\begin{aligned} u(A) + u(C) &= F(\xi_1) + G(\eta_1) + F(\xi_2) + G(\eta_2), \\ u(B) + u(D) &= F(\xi_2) + G(\eta_1) + F(\xi_1) + G(\eta_2) \end{aligned}" />
                        <p>であり、両者は等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="u" /> を <InlineMath math="\mathbb{R} \times [0, T]" /> で <InlineMath math="u_{tt} = c^2u_{xx}" /> を満たす <InlineMath math="C^2" /> 関数とし、<InlineMath math="(x_0, t_0)" />（<InlineMath math="0 < t_0 \le T" />）を固定する。<InlineMath math="0 \le t \le t_0" /> に対して</p>
                    <BlockMath math="e(t) = \frac{1}{2}\int_{a(t)}^{b(t)}\big(u_t^2 + c^2u_x^2\big)\,dx" />
                    <p>とおく。ここで <InlineMath math="a(t) = x_0 - c(t_0 - t)" />、<InlineMath math="b(t) = x_0 + c(t_0 - t)" /> である。</p>
                    <p><InlineMath math="e" /> が単調非増加であることを示し、<InlineMath math="u(x, 0)" /> と <InlineMath math="u_t(x, 0)" /> が区間 <InlineMath math="[x_0 - ct_0, x_0 + ct_0]" /> で 0 ならば <InlineMath math="u(x_0, t_0) = 0" /> であることを、ダランベールの公式を使わずに証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（微分）</b> <InlineMath math="a' = c" />、<InlineMath math="b' = -c" /> である。被積分関数を <InlineMath math="\epsilon = \frac{1}{2}(u_t^2 + c^2u_x^2)" /> とすると、積分範囲が動く場合の微分公式から</p>
                        <BlockMath math="e'(t) = -c\,\epsilon(b) - c\,\epsilon(a) + \int_a^b(u_tu_{tt} + c^2u_xu_{xt})\,dx" />
                        <p>である。方程式 <InlineMath math="u_{tt} = c^2u_{xx}" /> から被積分関数は <InlineMath math="c^2(u_xu_t)_x" /> なので、積分は <InlineMath math="c^2[u_xu_t]_a^b" /> に等しい。</p>
                        <p><b>Step 2（符号）</b> 右端の寄与は</p>
                        <BlockMath math="-\frac{c}{2}(u_t^2 + c^2u_x^2) + c^2u_xu_t = -\frac{c}{2}(u_t - cu_x)^2 \le 0" />
                        <p>であり、左端の寄与は</p>
                        <BlockMath math="-\frac{c}{2}(u_t^2 + c^2u_x^2) - c^2u_xu_t = -\frac{c}{2}(u_t + cu_x)^2 \le 0" />
                        <p>である（それぞれ <InlineMath math="x = b" />、<InlineMath math="x = a" /> で評価）。よって <InlineMath math="e'(t) \le 0" /> である。</p>
                        <p><b>Step 3（結論）</b> 仮定から <InlineMath math="t = 0" /> の区間 <InlineMath math="[x_0 - ct_0, x_0 + ct_0]" /> で <InlineMath math="u_t = 0" />、また <InlineMath math="u = 0" /> から <InlineMath math="u_x = 0" /> なので <InlineMath math="e(0) = 0" /> である。<InlineMath math="0 \le e(t) \le e(0) = 0" /> から、錐 <InlineMath math="\{|x - x_0| \le c(t_0 - t)\}" /> の中で <InlineMath math="u_t = u_x = 0" /> である（<InlineMath math="t < t_0" /> では区間の長さが正で被積分関数は連続、<InlineMath math="t = t_0" /> は連続性による）。よって <InlineMath math="u" /> は錐の中で定数で、底辺での値 0 に等しく、<InlineMath math="u(x_0, t_0) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
