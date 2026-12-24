import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_5_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>トーラス <InlineMath math="[0, 2\pi]^2" /> 上の速度場 <InlineMath math="u_0(x, y) = (\sin x\cos y,\ -\cos x\sin y)" /> が発散なし（<InlineMath math="\partial_xu^{(1)} + \partial_yu^{(2)} = 0" />）であることを確かめ、<InlineMath math="\|u_0\|_{L^2}^2" /> を求めよ。粘性 <InlineMath math="\nu" /> のナビエ＝ストークス方程式の解が <InlineMath math="u(t) = e^{-2\nu t}u_0" /> で与えられるとき、<InlineMath math="\nu = 0.1" />、<InlineMath math="t = 1" /> での <InlineMath math="\|u(t)\|_{L^2}^2" /> を求めよ。（Example 7.1-1、Example 7.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\partial_xu^{(1)} = \cos x\cos y" />、<InlineMath math="\partial_yu^{(2)} = -\cos x\cos y" /> なので、和は <InlineMath math="0" /> で、発散なしである。</p>
                        <p><InlineMath math="\|u_0\|^2 = \displaystyle\iint\bigl(\sin^2x\cos^2y + \cos^2x\sin^2y\bigr)\,dx\,dy" /> で、各項が <InlineMath math="\pi\cdot\pi = \pi^2" /> なので、<InlineMath math="\|u_0\|^2 = 2\pi^2 \approx 19.74" /> である。</p>
                        <p><InlineMath math="\|u(t)\|^2 = e^{-4\nu t}\|u_0\|^2 = 2\pi^2e^{-4\nu t}" /> である。<InlineMath math="\nu = 0.1" />、<InlineMath math="t = 1" /> では、<InlineMath math="2\pi^2e^{-0.4} \approx 19.74 \times 0.6703 \approx 13.23" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>上の速度場の振幅 <InlineMath math="a(t)" />（<InlineMath math="u = a(t)u_0" />）が、確率的な強制を受けて <InlineMath math="da = -2\nu a\,dt + \sigma\,dB" /> に従うとする。定常状態での <InlineMath math="Ea^2" /> を求め、<InlineMath math="\|u\|^2" /> の期待値 <InlineMath math="2\pi^2Ea^2" /> を、<InlineMath math="\sigma = 1" />、<InlineMath math="\nu = 0.1" /> で求めよ。（Example 7.1-3）</p>
                    <ExerciseSolution>
                        <p>1 次元のオルンシュタイン＝ウーレンベック過程 <InlineMath math="da = -\lambda a\,dt + \sigma\,dB" /> の定常分散は <InlineMath math="\dfrac{\sigma^2}{2\lambda}" /> である。ここでは <InlineMath math="\lambda = 2\nu" /> なので、<InlineMath math="Ea^2 = \dfrac{\sigma^2}{4\nu}" /> である。</p>
                        <p>したがって、<InlineMath math="E\|u\|^2 = \dfrac{2\pi^2\sigma^2}{4\nu} = \dfrac{\pi^2\sigma^2}{2\nu}" /> で、<InlineMath math="\sigma = 1" />、<InlineMath math="\nu = 0.1" /> では <InlineMath math="\dfrac{\pi^2}{0.2} \approx 49.35" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>平面曲線の曲線短縮流では、半径 <InlineMath math="r_0" /> の円は、半径 <InlineMath math="r(t)" /> が <InlineMath math="\dfrac{dr}{dt} = -\dfrac1r" /> に従って縮む。<InlineMath math="r(t)^2 = r_0^2 - 2t" /> となることを示し、<InlineMath math="r_0 = 3" /> のとき、消滅時刻 <InlineMath math="T" /> と、<InlineMath math="t = 2" /> での半径を求めよ。（Definition 7.2-1、Example 7.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\dfrac{d}{dt}r^2 = 2r\dfrac{dr}{dt} = -2" /> なので、<InlineMath math="r(t)^2 = r_0^2 - 2t" /> である。</p>
                        <p>半径が <InlineMath math="0" /> になる時刻は、<InlineMath math="r_0^2 - 2T = 0" /> より <InlineMath math="T = \dfrac{r_0^2}{2}" /> である。<InlineMath math="r_0 = 3" /> では <InlineMath math="T = 4.5" /> である。<InlineMath math="t = 2" /> では、<InlineMath math="r(2) = \sqrt{9 - 4} = \sqrt5 \approx 2.236" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>半径 <InlineMath math="r" /> の円が、法線方向に一様なノイズを受けて、<InlineMath math="dr = -\dfrac1r\,dt + \sigma\,dB" />（<InlineMath math="B" /> は 1 次元ブラウン運動）に従って、円のまま動くとする。伊藤の公式で <InlineMath math="s = r^2" /> の方程式 <InlineMath math="ds = (\sigma^2 - 2)\,dt + 2\sigma\sqrt s\,dB" /> を導け。<InlineMath math="\sigma = 0" /> のとき、これが <InlineMath math="r^2 = r_0^2 - 2t" /> に一致することを確かめよ。（Definition 7.2-2、Proposition 7.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(r) = r^2" /> とすると、<InlineMath math="f' = 2r" />、<InlineMath math="f'' = 2" /> である。伊藤の公式により、次を得る。</p>
                        <BlockMath math="\begin{aligned} d(r^2) &= 2r\,dr + \frac12\cdot2\,\sigma^2\,dt \\ &= 2r\Bigl(-\frac1r\,dt + \sigma\,dB\Bigr) + \sigma^2\,dt = (\sigma^2 - 2)\,dt + 2\sigma r\,dB \end{aligned}" />
                        <p><InlineMath math="r = \sqrt s" /> なので、<InlineMath math="ds = (\sigma^2 - 2)\,dt + 2\sigma\sqrt s\,dB" /> である。</p>
                        <p><InlineMath math="\sigma = 0" /> では、<InlineMath math="ds = -2\,dt" /> で、<InlineMath math="s(t) = r_0^2 - 2t" /> である。これは、確定的な円の収縮に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>関数 <InlineMath math="u(t, x) = -t + \ln\cos x" />（<InlineMath math="|x| < \pi/2" />）が、曲線短縮流のグラフ表示 <InlineMath math="\partial_tu = \dfrac{\partial_x^2u}{1 + (\partial_xu)^2}" /> を満たすことを確かめよ。また、<InlineMath math="x = 0" /> での <InlineMath math="u" /> の高さが、時間とともにどう動くかを述べよ。（Example 7.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\partial_tu = -1" />、<InlineMath math="\partial_xu = -\tan x" />、<InlineMath math="\partial_x^2u = -\dfrac{1}{\cos^2x}" /> である。<InlineMath math="1 + (\partial_xu)^2 = 1 + \tan^2x = \dfrac{1}{\cos^2x}" /> なので、右辺は、<InlineMath math="-\dfrac{1}{\cos^2x}\cdot\cos^2x = -1" /> となり、左辺と一致する。</p>
                        <p><InlineMath math="x = 0" /> では <InlineMath math="u(t, 0) = -t" /> で、一定の速さ <InlineMath math="1" /> で下に動く。曲線の形は変わらず、並進するだけの進行波（グリム・リーパー）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>マッキーン＝ヴラソフ方程式の粒子近似の誤差評価 <InlineMath math="E|X^i(t) - \tilde X^i(t)|^2 \le \dfrac{(v_0 + \sigma^2t)(1 - e^{-t})^2}{N}" /> で、<InlineMath math="v_0 = 0" />、<InlineMath math="\sigma = 1" />、<InlineMath math="t = 2" /> のとき、<InlineMath math="N = 100" /> の上界の値を求めよ。また、上界を <InlineMath math="0.001" /> 以下にする最小の <InlineMath math="N" /> を求めよ。（Theorem 7.3-1、Example 7.3-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t = 2" /> では、<InlineMath math="v_0 + \sigma^2t = 2" />、<InlineMath math="(1 - e^{-2})^2 \approx 0.8647^2 \approx 0.7476" /> なので、上界は <InlineMath math="\dfrac{2 \times 0.7476}{N} = \dfrac{1.4953}{N}" /> である。<InlineMath math="N = 100" /> では <InlineMath math="0.01495" /> である。</p>
                        <p><InlineMath math="\dfrac{1.4953}{N} \le 0.001" /> は <InlineMath math="N \ge 1495.3" /> と同値なので、最小の <InlineMath math="N" /> は <InlineMath math="1496" /> である。誤差の 2 乗の期待値は <InlineMath math="\dfrac1N" /> のオーダーなので、誤差を 10 分の 1 にするには、<InlineMath math="N" /> を 100 倍にする必要がある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>先渡し金利のドリフト条件 <InlineMath math="\displaystyle \alpha(t, T) = \sigma(t, T)\displaystyle\int_t^T\sigma(t, u)\,du" /> について、ホー＝リーモデル（<InlineMath math="\sigma(t, T) = \sigma" />、定数）の <InlineMath math="\alpha(t, T)" /> を求めよ。<InlineMath math="\sigma = 0.02" />、<InlineMath math="T - t = 5" /> の値も求めよ。また、バシチェック型のボラティリティ <InlineMath math="\sigma(t, T) = \sigma e^{-a(T-t)}" /> で、<InlineMath math="\sigma = 0.01" />、<InlineMath math="a = 0.5" />、<InlineMath math="T - t = 2" /> のときの <InlineMath math="\alpha(t, T)" /> を求めよ。（Theorem 7.4-1、Example 7.4-2、Example 7.4-3）</p>
                    <ExerciseSolution>
                        <p>ホー＝リーモデルでは、<InlineMath math="\displaystyle\int_t^T\sigma\,du = \sigma(T - t)" /> なので、<InlineMath math="\alpha = \sigma^2(T - t)" /> である。<InlineMath math="\sigma = 0.02" />、<InlineMath math="T - t = 5" /> では、<InlineMath math="0.0004 \times 5 = 0.002" /> である。</p>
                        <p>バシチェック型では、<InlineMath math="\displaystyle\int_t^T\sigma e^{-a(u-t)}\,du = \dfrac{\sigma(1 - e^{-a(T-t)})}{a}" /> なので、<InlineMath math="\alpha = \dfrac{\sigma^2}{a}e^{-a(T-t)}\bigl(1 - e^{-a(T-t)}\bigr)" /> である。<InlineMath math="\sigma = 0.01" />、<InlineMath math="a = 0.5" />、<InlineMath math="T - t = 2" /> では、<InlineMath math="e^{-1} \approx 0.3679" /> で、<InlineMath math="\dfrac{10^{-4}}{0.5} \times 0.3679 \times 0.6321 \approx 4.65 \times 10^{-5}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>トーラス上の発散なしの滑らかな速度場 <InlineMath math="u : \mathbb{T}^d \to \mathbb{R}^d" /> について、非線形項 <InlineMath math="(u \cdot \nabla)u" /> が <InlineMath math="\displaystyle\int_{\mathbb{T}^d}\bigl((u \cdot \nabla)u\bigr)\cdot u\,dx = 0" /> を満たすことを証明せよ。（Proposition 7.1-1）</p>
                    <ExerciseSolution>
                        <p>成分で書くと、<InlineMath math="\displaystyle \bigl((u \cdot \nabla)u\bigr)_i = \displaystyle\sum_ju_j\partial_ju_i" /> なので、次を得る。</p>
                        <BlockMath math="\int\sum_{i,j}u_j(\partial_ju_i)u_i\,dx = \frac12\int\sum_ju_j\,\partial_j|u|^2\,dx" />
                        <p>トーラスに境界はないので、部分積分で境界項が消える。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned} \frac12\int\sum_ju_j\,\partial_j|u|^2\,dx &= -\frac12\int\Bigl(\sum_j\partial_ju_j\Bigr)|u|^2\,dx \\ &= 0 \end{aligned}" />
                        <p>ここで <InlineMath math="\displaystyle\sum_j\partial_ju_j = \nabla \cdot u = 0" /> を用いた。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="s" /> が <InlineMath math="ds = (\sigma^2 - 2)\,dt + 2\sigma\sqrt s\,dB" />、<InlineMath math="s(0) = r_0^2 > 0" />（<InlineMath math="0 \le \sigma^2 < 2" />）に従い、<InlineMath math="T = \inf\{t : s(t) = 0\}" /> とする。このとき、<InlineMath math="E[T] \le \dfrac{r_0^2}{2 - \sigma^2}" /> を、停止時刻 <InlineMath math="\tau_n = \inf\{t : s(t) \le 1/n\}" /> を用いて証明せよ。ただし、<InlineMath math="s" /> は <InlineMath math="s(t) \ge 0" /> を保ち、<InlineMath math="\tau_n \uparrow T" />（<InlineMath math="n \to \infty" />）としてよい。（Theorem 7.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t \wedge \tau_n" /> までは <InlineMath math="s \ge \dfrac1n" /> で、<InlineMath math="s" /> は有界でない可能性があるが、確率積分の被積分関数 <InlineMath math="2\sigma\sqrt s" /> の 2 乗 <InlineMath math="4\sigma^2s" /> の期待値は、<InlineMath math="E\,s(t \wedge \tau_n)" /> について局所化すればよい。そこで、さらに <InlineMath math="\rho_m = \inf\{t : s(t) \ge m\}" /> で停止すると、<InlineMath math="s \le m" /> で被積分関数が有界になり、停止した確率積分の期待値は <InlineMath math="0" /> である。</p>
                        <p><InlineMath math="E\,s(t \wedge \tau_n \wedge \rho_m) = r_0^2 - (2 - \sigma^2)E[t \wedge \tau_n \wedge \rho_m]" /> を得る。<InlineMath math="s \ge 0" /> より左辺は <InlineMath math="0" /> 以上なので、<InlineMath math="E[t \wedge \tau_n \wedge \rho_m] \le \dfrac{r_0^2}{2 - \sigma^2}" /> である。</p>
                        <p><InlineMath math="m \to \infty" /> で <InlineMath math="\rho_m \to \infty" /> なので、単調収束定理により、<InlineMath math="E[t \wedge \tau_n] \le \dfrac{r_0^2}{2 - \sigma^2}" /> である。<InlineMath math="t \to \infty" />、続いて <InlineMath math="n \to \infty" /> としても、単調収束定理により、<InlineMath math="\tau_n \uparrow T" /> なので、<InlineMath math="E[T] \le \dfrac{r_0^2}{2 - \sigma^2}" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>先渡し金利 <InlineMath math="f(t, T)" /> が、<InlineMath math="df(t, T) = \alpha(t, T)\,dt + \sigma(t, T)\,dW(t)" />（<InlineMath math="W" /> は 1 次元ブラウン運動）に従い、短期金利を <InlineMath math="r_t = f(t, t)" />、銀行口座を <InlineMath math="\displaystyle B_t = \exp\bigl(\int_0^tr_s\,ds\bigr)" /> とする。割引債の価格 <InlineMath math="\displaystyle P(t, T) = \exp\bigl(-\int_t^Tf(t, u)\,du\bigr)" /> の対数が、<InlineMath math="d\ln P(t, T) = (r_t - A)\,dt - \Sigma\,dW" />（<InlineMath math="\displaystyle A(t, T) = \displaystyle\int_t^T\alpha(t, u)\,du" />、<InlineMath math="\displaystyle \Sigma(t, T) = \displaystyle\int_t^T\sigma(t, u)\,du" />）を満たすとする。すべての <InlineMath math="T" /> で <InlineMath math="P(t, T)/B_t" /> がマルチンゲールであるならば、<InlineMath math="\alpha(t, T) = \sigma(t, T)\Sigma(t, T)" /> であることを証明せよ。ただし、係数は十分滑らかで、<InlineMath math="T" /> で微分できるとする。（Theorem 7.4-1）</p>
                    <ExerciseSolution>
                        <p>伊藤の公式により、<InlineMath math="dP = P\bigl(d\ln P + \tfrac12\Sigma^2\,dt\bigr) = P\bigl((r - A + \tfrac12\Sigma^2)\,dt - \Sigma\,dW\bigr)" /> である。<InlineMath math="B_t" /> は有界変動なので、<InlineMath math="d(P/B) = \dfrac PB\Bigl((-A + \tfrac12\Sigma^2)\,dt - \Sigma\,dW\Bigr)" /> である。</p>
                        <p><InlineMath math="P/B" /> が（連続な）マルチンゲールであれば、有界変動の部分 <InlineMath math="\dfrac PB\bigl(-A + \tfrac12\Sigma^2\bigr)\,dt" /> は <InlineMath math="0" /> でなければならない。<InlineMath math="\dfrac PB > 0" /> なので、ほとんどすべての <InlineMath math="t" /> で、すべての <InlineMath math="T" /> について <InlineMath math="A(t, T) = \tfrac12\Sigma(t, T)^2" /> が成り立つ（係数の連続性により、すべての <InlineMath math="t" /> で）。</p>
                        <p>両辺を <InlineMath math="T" /> で微分する。<InlineMath math="\partial_TA(t, T) = \alpha(t, T)" />、<InlineMath math="\partial_T\Sigma(t, T) = \sigma(t, T)" /> なので、<InlineMath math="\alpha(t, T) = \Sigma(t, T)\,\sigma(t, T)" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
