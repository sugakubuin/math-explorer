import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_5_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="7" number={1}>
                    <p><InlineMath math="u = x^2 + 2\kappa t" /> が熱方程式 <InlineMath math="u_t = \kappa u_{xx}" /> の解であることを確かめよ。また、<InlineMath math="v = e^{-\kappa k^2t}\cos kx" /> も解であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u_t = 2\kappa" />、<InlineMath math="u_{xx} = 2" /> なので <InlineMath math="u_t = \kappa u_{xx}" /> である。また <InlineMath math="v_t = -\kappa k^2v" />、<InlineMath math="v_{xx} = -k^2v" /> なので <InlineMath math="v_t = \kappa v_{xx}" /> である（Example 7.1-2 と同様）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p><InlineMath math="\kappa = 1" /> の熱核 <InlineMath math="K(x, t) = (4\pi t)^{-1/2}e^{-x^2/(4t)}" /> について、<InlineMath math="K(0, 1/4)" /> と <InlineMath math="K(1, 1/4)" /> の値を小数第 3 位まで求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="4\pi t = \pi" />、<InlineMath math="4t = 1" /> なので</p>
                        <BlockMath math="\begin{aligned} K\Big(0, \frac{1}{4}\Big) &= \frac{1}{\sqrt{\pi}} \approx 0.564, \\ K\Big(1, \frac{1}{4}\Big) &= \frac{e^{-1}}{\sqrt{\pi}} \approx 0.208 \end{aligned}" />
                        <p>である（Definition 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>両端を断熱した棒 <InlineMath math="u_t = \kappa u_{xx}" />、<InlineMath math="u_x(0, t) = u_x(1, t) = 0" /> で、初期温度が <InlineMath math="f(x) = 1 + \cos\pi x" /> のときの解を求めよ。また <InlineMath math="t \to \infty" /> での極限が初期温度の平均値に一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>初期値がすでに余弦級数の形なので、各項に減衰因子を付けて（Example 7.4-2）</p>
                        <BlockMath math="u = 1 + e^{-\kappa\pi^2t}\cos\pi x" />
                        <p>である。<InlineMath math="t \to \infty" /> で <InlineMath math="u \to 1" /> で、<InlineMath math="\displaystyle \int_0^1(1 + \cos\pi x)\,dx = 1" /> に一致する（Proposition 7.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="u_t = u_{xx}" />（<InlineMath math="0 < x < \pi" />）、<InlineMath math="u(0, t) = u(\pi, t) = 0" />、<InlineMath math="u(x, 0) = \sin x + 3\sin 2x" /> の解を求めよ。また、第 2 モードの振幅が第 1 モードの振幅の 1% 以下になる時刻を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L = \pi" /> なので第 <InlineMath math="n" /> モードは <InlineMath math="e^{-n^2t}" /> で減衰し</p>
                        <BlockMath math="u = e^{-t}\sin x + 3e^{-4t}\sin 2x" />
                        <p>である。振幅の比は <InlineMath math="3e^{-3t}" /> なので、<InlineMath math="3e^{-3t} \le 0.01" /> から <InlineMath math="t \ge \frac{\ln 300}{3} \approx 1.90" /> である。初期には第 2 モードが 3 倍大きいが、この時刻以降は第 1 モードが支配的になる（§7.4 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>全直線上の熱方程式 <InlineMath math="u_t = \kappa u_{xx}" /> で、初期値 <InlineMath math="f" /> を <InlineMath math="|x| < 1" /> で 1、<InlineMath math="|x| > 1" /> で 0 とする。誤差関数 <InlineMath math="\displaystyle \mathrm{erf}(z) = \frac{2}{\sqrt{\pi}}\int_0^ze^{-s^2}ds" /> を用いて解を表し、<InlineMath math="\kappa = t = 1" /> での <InlineMath math="u(0, 1)" /> を求めよ（<InlineMath math="\mathrm{erf}(0.5) \approx 0.5205" />）。</p>
                    <ExerciseSolution>
                        <p>Example 7.3-2 と同様に <InlineMath math="z = x - y" /> と置換すると、<InlineMath math="s = 2\sqrt{\kappa t}" /> として</p>
                        <BlockMath math="\begin{aligned} u &= \int_{-1}^1K(x - y, t)\,dy = \int_{x-1}^{x+1}K(z, t)\,dz \\ &= \frac{1}{2}\Big(\mathrm{erf}\frac{x + 1}{s} - \mathrm{erf}\frac{x - 1}{s}\Big) \end{aligned}" />
                        <p>である。<InlineMath math="x = 0" />、<InlineMath math="s = 2" /> では erf が奇関数なので <InlineMath math="u(0, 1) = \mathrm{erf}(0.5) \approx 0.52" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>全直線上の問題 <InlineMath math="u_t = \kappa u_{xx} + \cos x" />、<InlineMath math="u(x, 0) = \cos x" /> の有界な解を、斉次問題の解とデュアメルの原理による解の和として求め、方程式を満たすことを検算せよ。</p>
                    <ExerciseSolution>
                        <p>斉次問題 <InlineMath math="v_t = \kappa v_{xx}" />、<InlineMath math="v(x, 0) = \cos x" /> の解は <InlineMath math="v = e^{-\kappa t}\cos x" /> である。熱源の部分は、Example 7.3-3 (2) と同様に <InlineMath math="\int K(y, \tau)\cos(x - y)\,dy = e^{-\kappa\tau}\cos x" /> なので（Theorem 7.3-2）</p>
                        <BlockMath math="w = \cos x\int_0^te^{-\kappa(t-s)}\,ds = \frac{1 - e^{-\kappa t}}{\kappa}\cos x" />
                        <p>である。よって <InlineMath math="u = \big(e^{-\kappa t} + (1 - e^{-\kappa t})/\kappa\big)\cos x" /> である。検算すると、<InlineMath math="u = a(t)\cos x" /> で <InlineMath math="a' = -\kappa e^{-\kappa t} + e^{-\kappa t}" />、<InlineMath math="-\kappa a + 1 = -\kappa e^{-\kappa t} - 1 + e^{-\kappa t} + 1" /> は等しく、<InlineMath math="u_t = \kappa u_{xx} + \cos x" /> を満たす。<InlineMath math="a(0) = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="u" /> を <InlineMath math="u_t = u_{xx}" />（<InlineMath math="0 < x < 1" />）、<InlineMath math="u(0, t) = u(1, t) = 0" />、<InlineMath math="u(x, 0) = x(1 - x)" /> の解とする。不等式 <InlineMath math="0 \le x(1 - x) \le \sin(\pi x)/\pi" />（<InlineMath math="0 \le x \le 1" />）を用いて、すべての <InlineMath math="t \ge 0" /> で</p>
                    <BlockMath math="0 \le u(x, t) \le \frac{e^{-\pi^2t}}{\pi}" />
                    <p>であることを、最大値原理から導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v = e^{-\pi^2t}\sin(\pi x)/\pi" /> は熱方程式の解で、側面で 0 である。<InlineMath math="w = u - v" /> は熱方程式を満たし、側面で 0、底辺で <InlineMath math="x(1 - x) - \sin(\pi x)/\pi \le 0" /> なので、弱最大値原理（Theorem 7.5-1）から <InlineMath math="w \le 0" />、すなわち <InlineMath math="u \le v \le e^{-\pi^2t}/\pi" /> である。また <InlineMath math="-u" /> は放物的境界で 0 以下なので、同様に <InlineMath math="u \ge 0" /> である（Example 7.5-3 の比較原理）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="u_1, u_2" /> を <InlineMath math="[0, L] \times [0, T]" /> で <InlineMath math="u, u_x, u_{xx}, u_t" /> が連続な関数とし、どちらも <InlineMath math="u_t = \kappa u_{xx} + h(x, t)" />、<InlineMath math="u(x, 0) = f(x)" />、<InlineMath math="u(0, t) = a(t)" />、<InlineMath math="u(L, t) = b(t)" /> を満たすとする。<InlineMath math="\displaystyle \int_0^L(u_1 - u_2)^2\,dx" /> を考えることで、<InlineMath math="u_1 = u_2" /> であることを証明せよ（最大値原理は使わないこと）。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（差の問題）</b> <InlineMath math="w = u_1 - u_2" /> は <InlineMath math="w_t = \kappa w_{xx}" />、<InlineMath math="w(x, 0) = 0" />、<InlineMath math="w(0, t) = w(L, t) = 0" /> を満たす。</p>
                        <p><b>Step 2（減少性）</b> <InlineMath math="\displaystyle I(t) = \int_0^Lw^2\,dx" /> とおく。積分記号下で微分して部分積分すると、境界項 <InlineMath math="2\kappa[ww_x]_0^L" /> は 0 なので</p>
                        <BlockMath math="I'(t) = 2\kappa\int_0^Lww_{xx}\,dx = -2\kappa\int_0^Lw_x^2\,dx \le 0" />
                        <p>である（Proposition 7.1-1）。</p>
                        <p><b>Step 3（結論）</b> <InlineMath math="I(0) = 0" /> で <InlineMath math="I" /> は非増加かつ 0 以上なので <InlineMath math="I \equiv 0" /> である。<InlineMath math="w" /> は連続なので、各 <InlineMath math="t" /> で <InlineMath math="w(\cdot, t) = 0" /> である。よって <InlineMath math="u_1 = u_2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="f" /> を <InlineMath math="[0, \infty)" /> 上の有界連続関数とし、<InlineMath math="t > 0" />、<InlineMath math="x \ge 0" /> で</p>
                    <BlockMath math="u(x, t) = \int_0^\infty\big(K(x - y, t) - K(x + y, t)\big)f(y)\,dy" />
                    <p>とおく（<InlineMath math="K" /> は熱核 <InlineMath math="(4\pi\kappa t)^{-1/2}e^{-x^2/(4\kappa t)}" />）。<InlineMath math="u" /> は <InlineMath math="x > 0" />、<InlineMath math="t > 0" /> で熱方程式を満たし、<InlineMath math="u(0, t) = 0" /> であり、<InlineMath math="x_0 > 0" /> で <InlineMath math="(x, t) \to (x_0, +0)" /> のとき <InlineMath math="u \to f(x_0)" /> となることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（奇関数延長）</b> <InlineMath math="\tilde{f}(y) = f(y)" />（<InlineMath math="y \ge 0" />）、<InlineMath math="\tilde{f}(y) = -f(-y)" />（<InlineMath math="y < 0" />）とおくと、<InlineMath math="\tilde{f}" /> は有界可測である。<InlineMath math="y < 0" /> の部分で <InlineMath math="y \mapsto -y" /> と置換すると</p>
                        <BlockMath math="\int_{-\infty}^\infty K(x - y, t)\tilde{f}(y)\,dy = u(x, t)" />
                        <p>である。</p>
                        <p><b>Step 2（方程式と初期値）</b> Theorem 7.3-1 から、<InlineMath math="u" /> は <InlineMath math="t > 0" /> で熱方程式を満たす <InlineMath math="C^\infty" /> 関数である。<InlineMath math="x_0 > 0" /> の近くでは <InlineMath math="\tilde{f} = f" /> で連続なので、<InlineMath math="(x, t) \to (x_0, +0)" /> で <InlineMath math="u \to f(x_0)" /> である。</p>
                        <p><b>Step 3（境界条件）</b> <InlineMath math="K" /> は <InlineMath math="x" /> について偶関数なので、<InlineMath math="x = 0" /> では <InlineMath math="K(-y, t) - K(y, t) = 0" /> となり <InlineMath math="u(0, t) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="u" /> を <InlineMath math="[0, L] \times [0, \infty)" /> で <InlineMath math="u, u_x, u_{xx}, u_t" /> が連続な <InlineMath math="u_t = \kappa u_{xx}" /> の解とし、<InlineMath math="u(0, t) = u(L, t) = 0" />、<InlineMath math="u(x, 0) = f(x)" /> とする。<InlineMath math="w(0) = w(L) = 0" /> を満たす <InlineMath math="C^1" /> 関数 <InlineMath math="w" /> について成り立つ不等式</p>
                    <BlockMath math="\int_0^Lw'^2\,dx \ge \frac{\pi^2}{L^2}\int_0^Lw^2\,dx" />
                    <p>を用いて、次を証明せよ。</p>
                    <BlockMath math="\int_0^Lu(x, t)^2\,dx \le e^{-2\kappa\pi^2t/L^2}\int_0^Lf^2\,dx" />
                    <ExerciseSolution>
                        <p><b>Step 1（微分不等式）</b> <InlineMath math="\displaystyle I(t) = \int_0^Lu^2\,dx" />、<InlineMath math="\lambda = \kappa\pi^2/L^2" /> とおく。Proposition 7.1-1 と与えられた不等式（<InlineMath math="w = u(\cdot, t)" /> に適用）から</p>
                        <BlockMath math="I'(t) = -2\kappa\int_0^Lu_x^2\,dx \le -2\lambda I(t)" />
                        <p>である。</p>
                        <p><b>Step 2（積分因子）</b> <InlineMath math="J(t) = e^{2\lambda t}I(t)" /> とおくと</p>
                        <BlockMath math="J'(t) = e^{2\lambda t}\big(I'(t) + 2\lambda I(t)\big) \le 0" />
                        <p>なので <InlineMath math="J" /> は非増加で、<InlineMath math="\displaystyle J(t) \le J(0) = \int_0^Lf^2\,dx" /> である。</p>
                        <p><b>Step 3（結論）</b> 両辺に <InlineMath math="e^{-2\lambda t}" /> を掛けると主張を得る。等号は <InlineMath math="f = \sin(\pi x/L)" /> のとき成り立つので、減衰率 <InlineMath math="2\kappa\pi^2/L^2" /> は改善できない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
