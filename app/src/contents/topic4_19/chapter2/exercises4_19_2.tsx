import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_19_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>マルチンゲール、劣マルチンゲール、優マルチンゲールの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>適合した可積分な過程 <InlineMath math="M" /> が、<InlineMath math="s < t" /> で <InlineMath math="E[M_t \mid \mathcal{F}_s] = M_s" /> を満たすときマルチンゲールという。等号を <InlineMath math="\geq" /> にしたものが劣マルチンゲール、<InlineMath math="\leq" /> にしたものが優マルチンゲールである（Definition 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p>離散時間の有界な停止時刻に関する任意抽出定理を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> が劣マルチンゲールで、停止時刻が <InlineMath math="\sigma \leq \tau \leq N" /> を満たすならば、<InlineMath math="E[X_\tau \mid \mathcal{F}_\sigma] \geq X_\sigma" /> である。マルチンゲールならば等号が成り立つ（Theorem 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p>離散時間のマルチンゲールについて、一様可積分性と同値な条件を2つ述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L^1" /> 収束すること、およびある可積分な確率変数 <InlineMath math="Z" /> により <InlineMath math="M_n = E[Z \mid \mathcal{F}_n]" /> と書けることである（Theorem 2.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="\xi_k" /> は独立で、<InlineMath math="P(\xi_k = 1) = p" />、<InlineMath math="P(\xi_k = -1) = q = 1 - p" />（<InlineMath math="0 < p < 1" />）とする。和を <InlineMath math="S_n" /> とするとき、<InlineMath math="(q/p)^{S_n}" /> がマルチンゲールであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="r = q/p" /> とする。<InlineMath math="\xi_{n+1}" /> は <InlineMath math="\mathcal{F}_n" /> と独立で</p>
                        <BlockMath math="E[r^{\xi_{n+1}}] = p r + q r^{-1} = q + p = 1" />
                        <p className="mt-2">である。よって <InlineMath math="E[r^{S_{n+1}} \mid \mathcal{F}_n] = r^{S_n}" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p>前問の設定で <InlineMath math="p \neq q" /> とする。正の整数 <InlineMath math="a, b" /> について、<InlineMath math="S_n" /> が <InlineMath math="-a" /> より先に <InlineMath math="b" /> に達する確率を求めよ。</p>
                    <ExerciseSolution>
                        <p>脱出時刻 <InlineMath math="\tau" /> は確率 <InlineMath math="1" /> で有限である（長さ <InlineMath math="a+b" /> の上りが続けば必ず出るため）。<InlineMath math="r^{S_{\min(n,\tau)}}" /> は有界なマルチンゲールだから <InlineMath math="E[r^{S_\tau}] = 1" /> である。求める確率を <InlineMath math="u" /> とすると <InlineMath math="u r^b + (1-u) r^{-a} = 1" /> より</p>
                        <BlockMath math="u = \frac{1 - r^{-a}}{r^b - r^{-a}}" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p>対称なランダムウォーク <InlineMath math="S_n" /> について、<InlineMath math="\displaystyle \max_{k \leq 100} |S_k| \geq 20" /> となる確率を上から評価せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S_k^2" /> は非負の劣マルチンゲールである。ドゥーブの最大不等式より</p>
                        <BlockMath math="P(\max_{k \leq 100} S_k^2 \geq 400) \leq \frac{E[S_{100}^2]}{400}" />
                        <p className="mt-2">で、右辺は <InlineMath math="100/400 = 0.25" /> である（Theorem 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p>赤玉と白玉が1個ずつ入った壺から1個を取り出し、同じ色の玉を1個加えて戻す操作を繰り返す。<InlineMath math="n" /> 回後の赤玉の割合 <InlineMath math="X_n" /> がマルチンゲールで、概収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 回後の玉の総数は <InlineMath math="n + 2" /> で、赤玉は <InlineMath math="(n+2) X_n" /> 個である。次に赤を引く確率は <InlineMath math="X_n" /> だから</p>
                        <BlockMath math="E[X_{n+1} \mid \mathcal{F}_n] = \frac{(n+2) X_n + X_n}{n+3} = X_n" />
                        <p className="mt-2">となる。非負のマルチンゲールなので、概収束する（Corollary 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>非負の優マルチンゲール <InlineMath math="X_n" /> と <InlineMath math="\lambda > 0" /> について、<InlineMath math="\displaystyle \lambda P(\sup_n X_n \geq \lambda) \leq E[X_0]" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma" /> を <InlineMath math="X_n \geq \lambda" /> となる最初の時刻とし、<InlineMath math="\tau = \min(\sigma, N)" /> とする。<InlineMath math="-X" /> は劣マルチンゲールだから、任意抽出定理より <InlineMath math="E[X_\tau] \leq E[X_0]" /> である。<InlineMath math="\displaystyle \max_{n \leq N} X_n \geq \lambda" /> の上では <InlineMath math="X_\tau \geq \lambda" /> で、<InlineMath math="X" /> は非負だから</p>
                        <BlockMath math="\lambda P(\max_{n \leq N} X_n \geq \lambda) \leq E[X_\tau] \leq E[X_0]" />
                        <p className="mt-2">となる。<InlineMath math="N \to \infty" /> とすると、左辺の事象は増加する。上限が <InlineMath math="\lambda" /> に等しく到達しない場合は、<InlineMath math="\lambda" /> より少し小さい値に上の不等式を使い、極限をとればよい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p>適合した可積分な過程 <InlineMath math="X_n" /> は、マルチンゲール <InlineMath math="M" /> と、<InlineMath math="A_0 = 0" /> で <InlineMath math="A_n" /> が <InlineMath math="\mathcal{F}_{n-1}" /> 可測な過程 <InlineMath math="A" /> の和にただ1通りに分解できることを示せ。さらに <InlineMath math="X" /> が劣マルチンゲールであることと <InlineMath math="A" /> が非減少であることが同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>存在。<InlineMath math="A_n" /> を次で定め、<InlineMath math="M = X - A" /> とする。</p>
                        <BlockMath math="A_n = \sum_{k=1}^n E[X_k - X_{k-1} \mid \mathcal{F}_{k-1}]" />
                        <p className="mt-2"><InlineMath math="A_n" /> は <InlineMath math="\mathcal{F}_{n-1}" /> 可測で、<InlineMath math="E[M_n - M_{n-1} \mid \mathcal{F}_{n-1}] = 0" /> である。</p>
                        <p className="mt-2">一意性。2つの分解の差 <InlineMath math="D = M - M' = A' - A" /> は、マルチンゲールで <InlineMath math="D_n" /> が <InlineMath math="\mathcal{F}_{n-1}" /> 可測だから、<InlineMath math="D_n = E[D_n \mid \mathcal{F}_{n-1}] = D_{n-1}" /> となる。<InlineMath math="D_0 = 0" /> より <InlineMath math="D = 0" /> である。</p>
                        <p className="mt-2">最後に <InlineMath math="A_n - A_{n-1} = E[X_n - X_{n-1} \mid \mathcal{F}_{n-1}]" /> だから、これが非負であることと劣マルチンゲール性は同じである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="M_0 = 0" /> で、増分が定数 <InlineMath math="c" /> 以下の大きさに抑えられたマルチンゲール <InlineMath math="M_n" /> を考える。確率 <InlineMath math="1" /> で、<InlineMath math="M_n" /> は有限な値に収束するか、下極限が <InlineMath math="-\infty" /> かつ上極限が <InlineMath math="\infty" /> となることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K > 0" /> とし、<InlineMath math="\tau" /> を <InlineMath math="M_n \leq -K" /> となる最初の時刻とする。停止した過程に <InlineMath math="K + c" /> を加えたものは非負のマルチンゲールだから収束する（Corollary 2.3-1）。したがって <InlineMath math="\tau = \infty" /> の上で <InlineMath math="M_n" /> は収束する。<InlineMath math="K" /> を整数にわたって動かすと、下に有界な道の上で <InlineMath math="M_n" /> は有限な値に収束する。<InlineMath math="-M" /> に同じ議論を使うと、上に有界な道の上でも収束する。よって収束しない道は、下にも上にも有界でなく、下極限は <InlineMath math="-\infty" />、上極限は <InlineMath math="\infty" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
