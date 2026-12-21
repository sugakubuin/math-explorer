import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_19_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>ブラウン運動の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B_0 = 0" /> で道が連続であり、重ならない区間の増分が独立で、<InlineMath math="s < t" /> の増分 <InlineMath math="B_t - B_s" /> が <InlineMath math="N(0, t-s)" /> に従う過程である（Definition 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p>ブラウン運動の最大値 <InlineMath math="\displaystyle M_t = \max_{s \leq t} B_s" /> について、<InlineMath math="a > 0" /> に対する <InlineMath math="P(M_t \geq a)" /> を終点の分布で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(M_t \geq a) = 2 P(B_t \geq a) = P(|B_t| \geq a)" /> である（Theorem 3.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p>ドンスカーの不変原理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>平均 <InlineMath math="0" />、分散 <InlineMath math="1" /> の独立同分布な変数の部分和 <InlineMath math="S_k" /> から、時刻 <InlineMath math="k/n" /> で値 <InlineMath math="S_k/\sqrt{n}" /> をとる折れ線 <InlineMath math="W_n" /> をつくると、<InlineMath math="W_n" /> は <InlineMath math="C[0,1]" /> の上でブラウン運動に分布収束する（Theorem 3.6-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>ブラウン運動について、<InlineMath math="B_1 + B_2" /> の分布を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B_1 + B_2 = 2 B_1 + (B_2 - B_1)" /> で、2つの項は独立である。分散は <InlineMath math="4 + 1 = 5" /> だから <InlineMath math="N(0, 5)" /> に従う。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="s < t" /> について <InlineMath math="E[B_s^2 B_t^2]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D = B_t - B_s" /> は <InlineMath math="B_s" /> と独立である。<InlineMath math="B_t = B_s + D" /> より</p>
                        <BlockMath math="E[B_s^2 B_t^2] = E[B_s^4] + 2 E[B_s^3 D] + E[B_s^2 D^2]" />
                        <p className="mt-2">で、値は <InlineMath math="3 s^2 + 0 + s (t-s) = 2 s^2 + st" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="X_t = B_t - t B_1" />（<InlineMath math="0 \leq t \leq 1" />）の平均と共分散を求めよ。</p>
                    <ExerciseSolution>
                        <p>平均は <InlineMath math="0" /> である。<InlineMath math="s \leq t" /> では</p>
                        <BlockMath math="\mathrm{Cov}(X_s, X_t) = s - st - st + st = s (1-t)" />
                        <p className="mt-2">となる。これはブラウン橋の共分散である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p>水準 <InlineMath math="1" /> に初めて達する時刻 <InlineMath math="\tau_1" /> について、<InlineMath math="P(\tau_1 > 4)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(\tau_1 > 4) = 1 - P(M_4 \geq 1)" /> で、これは <InlineMath math="P(|B_4| < 1)" /> に等しい。標準正規変数 <InlineMath math="Z" /> で書くと <InlineMath math="P(|Z| < 0.5) \approx 0.383" /> である（Corollary 3.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>ブラウン運動について、確率 <InlineMath math="1" /> で <InlineMath math="\displaystyle \limsup_{t \to \infty} B_t / \sqrt{t} = \infty" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K > 0" /> とする。<InlineMath math="B_n \geq K \sqrt{n}" /> の確率は、すべての <InlineMath math="n" /> で <InlineMath math="p = P(Z \geq K) > 0" /> である。無限回起こる事象の確率は、各事象の確率の上極限以上だから、<InlineMath math="p" /> 以上である。</p>
                        <p className="mt-2">事象 <InlineMath math="\displaystyle E_K = \{ \limsup B_n / \sqrt{n} \geq K \}" /> は、独立な増分 <InlineMath math="B_k - B_{k-1}" /> の最初の有限個を変えても変わらない。<InlineMath math="B_n" /> の変化は有界で、<InlineMath math="\sqrt{n}" /> で割ると <InlineMath math="0" /> に近づくからである。0-1法則より <InlineMath math="P(E_K)" /> は <InlineMath math="0" /> か <InlineMath math="1" /> で、<InlineMath math="p > 0" /> 以上だから <InlineMath math="1" /> である（Corollary 2.4-2）。<InlineMath math="K" /> を整数にわたって動かせばよい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="\tau" /> を時刻 <InlineMath math="1" /> 以降で <InlineMath math="B_t = 0" /> となる最初の時刻とする。<InlineMath math="\tau" /> が確率 <InlineMath math="1" /> で有限であることと、任意の <InlineMath math="\varepsilon > 0" /> について <InlineMath math="(\tau, \tau + \varepsilon)" /> の中にも零点があることを示せ。</p>
                    <ExerciseSolution>
                        <p>前問を <InlineMath math="B" /> と <InlineMath math="-B" /> に使うと、道は確率 <InlineMath math="1" /> で、いくらでも大きい時刻で正の値と負の値をとる。連続性より時刻 <InlineMath math="1" /> の後にも零点があり、<InlineMath math="\tau < \infty" /> である。零点の集合は閉集合で、<InlineMath math="\tau" /> は停止時刻である。</p>
                        <p className="mt-2">強マルコフ性より <InlineMath math="W_t = B_{\tau + t} - B_\tau = B_{\tau+t}" /> はブラウン運動である（Theorem 3.3-1）。ブラウン運動は出発直後の区間 <InlineMath math="(0, \varepsilon)" /> で正の値と負の値をとるので、中間値の定理より零点がある。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="B, W" /> を独立なブラウン運動とする。<InlineMath math="[0,t]" /> の分割の幅が <InlineMath math="0" /> に近づくとき、<InlineMath math="\displaystyle \sum \Delta_k B \, \Delta_k W" /> が <InlineMath math="0" /> に <InlineMath math="L^2" /> 収束することを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\delta_k" /> を区間の長さとする。項 <InlineMath math="\Delta_k B \, \Delta_k W" /> は区間ごとに独立で、平均は <InlineMath math="0" /> である。独立性より</p>
                        <BlockMath math="E[(\Delta_k B)^2 (\Delta_k W)^2] = \delta_k^2" />
                        <p className="mt-2">となる。異なる項は直交するので</p>
                        <BlockMath math="E\Big[ \Big( \sum_k \Delta_k B \, \Delta_k W \Big)^2 \Big] = \sum_k \delta_k^2 \leq t |\Delta|" />
                        <p className="mt-2">で、右辺は <InlineMath math="0" /> に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
