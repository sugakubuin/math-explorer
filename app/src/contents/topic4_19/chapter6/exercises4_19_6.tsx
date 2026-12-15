import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_19_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>スネル包絡の定義と、最適停止時刻を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="U_N = Z_N" />、<InlineMath math="U_n = \max(Z_n, E[U_{n+1} \mid \mathcal{F}_n])" /> で定まる過程である。<InlineMath math="U_n = Z_n" /> となる最初の時刻が最適停止時刻である（Definition 6.1-1、Theorem 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={2}>
                    <p>同値マルチンゲール測度の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>もとの測度と同じ零集合をもち、割引した株価 <InlineMath math="e^{-rt} S_t" /> がマルチンゲールになる確率測度である（Definition 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={3}>
                    <p>定常列がエルゴード的であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>ずらしの操作で不変な集合 <InlineMath math="A" /> について、事象 <InlineMath math="\{ X \in A \}" /> の確率がつねに <InlineMath math="0" /> か <InlineMath math="1" /> であることをいう（Definition 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>目が <InlineMath math="1" /> から <InlineMath math="4" /> の公平なサイコロを2回まで振り、出た目の値を受け取る。最適な規則と価値を求めよ。</p>
                    <ExerciseSolution>
                        <p>2回目の価値は <InlineMath math="2.5" /> である。1回目は、目が <InlineMath math="3" /> 以上ならば止める。価値は</p>
                        <BlockMath math="\frac{3 + 4}{4} + \frac{2}{4} \cdot 2.5 = 3" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={5}>
                    <p>同じ満期と価格の、売る権利の価格 <InlineMath math="P" /> と買う権利の価格 <InlineMath math="C" /> について <InlineMath math="C - P = s - K e^{-rT}" /> を示し、<InlineMath math="s = K = 100" />、<InlineMath math="r = 0.05" />、<InlineMath math="C = 10.45" /> のときの <InlineMath math="P" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(S_T - K)^+ - (K - S_T)^+ = S_T - K" /> である。同値マルチンゲール測度で割引した期待値をとると、<InlineMath math="e^{-rT} E_Q S_T = s" /> より主張の式を得る。</p>
                        <p className="mt-2">数値は <InlineMath math="K e^{-rT} \approx 95.12" /> だから、<InlineMath math="P \approx 10.45 - 100 + 95.12 = 5.57" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="dX = \alpha \, dt + dB" /> で、費用が <InlineMath math="\displaystyle \int \alpha^2 \, ds + c X_T^2" />（<InlineMath math="c > 0" />）の制御問題の価値関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="w = P(t) x^2 + q(t)" /> を HJB方程式に代入すると <InlineMath math="P' = P^2" />、<InlineMath math="q' = -P" /> で、<InlineMath math="P(T) = c" />、<InlineMath math="q(T) = 0" /> である。解くと</p>
                        <BlockMath math="w = \frac{c x^2}{1 + c (T-t)} + \log(1 + c (T-t))" />
                        <p className="mt-2">となる。最適制御は <InlineMath math="\alpha = -P(t) X" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={7}>
                    <p>定常なオルンシュタイン＝ウーレンベック過程の共分散が <InlineMath math="e^{-|h|}" /> であるとき、時間平均 <InlineMath math="\displaystyle \frac{1}{T} \int_0^T X_t \, dt" /> の分散を求めよ。</p>
                    <ExerciseSolution>
                        <p>分散は共分散の2重積分を <InlineMath math="T^2" /> で割ったものである。</p>
                        <BlockMath math="\frac{2}{T^2} \int_0^T (T - h) e^{-h} \, dh = \frac{2 (T - 1 + e^{-T})}{T^2}" />
                        <p className="mt-2"><InlineMath math="T \to \infty" /> で、およそ <InlineMath math="2/T" /> の速さで <InlineMath math="0" /> に近づく。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>受取額 <InlineMath math="Z_n" />（<InlineMath math="0 \leq n \leq N" />）が劣マルチンゲールならば、最後まで待つ時刻 <InlineMath math="\tau = N" /> が最適停止時刻であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>任意の停止時刻 <InlineMath math="\tau \leq N" /> をとる。有界な停止時刻の任意抽出定理より</p>
                        <BlockMath math="Z_\tau \leq E[Z_N \mid \mathcal{F}_\tau]" />
                        <p className="mt-2">である（Theorem 2.3-1）。期待値をとると <InlineMath math="E Z_\tau \leq E Z_N" /> となる。<InlineMath math="N" /> 自身も停止時刻だから、最大値は <InlineMath math="\tau = N" /> で達成される。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={9}>
                    <p>ブラック・ショールズのモデルで、買う権利の価格 <InlineMath math="C" /> が <InlineMath math="\max(s - K e^{-rT}, 0) \leq C \leq s" /> を満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y = e^{-rT} S_T" />、<InlineMath math="k = K e^{-rT}" /> とおくと、<InlineMath math="C = E_Q (Y - k)^+" /> で、<InlineMath math="E_Q Y = s" /> である。</p>
                        <p className="mt-2"><InlineMath math="x \mapsto (x - k)^+" /> は凸だから、イェンセンの不等式より <InlineMath math="C \geq (s - k)^+" /> となる。</p>
                        <p className="mt-2">一方 <InlineMath math="k > 0" />、<InlineMath math="Y > 0" /> より <InlineMath math="(Y - k)^+ \leq Y" /> だから <InlineMath math="C \leq s" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="X" /> を定常でエルゴード的な列とし、<InlineMath math="f(X)" /> が可積分とする。<InlineMath math="S_n" /> を <InlineMath math="f(\theta^k X)" /> の <InlineMath math="k < n" /> にわたる和とすると、<InlineMath math="S_n / n" /> が <InlineMath math="E f(X)" /> に <InlineMath math="L^1" /> 収束することを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> が有界ならば、エルゴード定理の概収束と有界収束定理より従う（Theorem 6.4-1）。一般の <InlineMath math="f" /> では、大きさ <InlineMath math="K" /> で打ち切った関数を <InlineMath math="f_K" /> とする。定常性より</p>
                        <BlockMath math="E \Big| \frac{S_n(f) - S_n(f_K)}{n} \Big| \leq E |f(X) - f_K(X)|" />
                        <p className="mt-2">である。したがって <InlineMath math="E |S_n(f)/n - E f|" /> は、<InlineMath math="f_K" /> についての同じ量と <InlineMath math="2 E|f - f_K|" /> の和以下である。<InlineMath math="n \to \infty" />、続いて <InlineMath math="K \to \infty" /> とすればよい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
