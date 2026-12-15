import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_17_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>状態 <InlineMath math="0, 1" /> をもち、遷移確率行列が次の <InlineMath math="P" /> のマルコフ連鎖を考える。状態 <InlineMath math="0" /> から出発するとき、<InlineMath math="X_1 = 1" />、<InlineMath math="X_2 = 1" />、<InlineMath math="X_3 = 0" /> となる確率を求めよ。</p>
                    <BlockMath math="P = \begin{pmatrix} 0.5 & 0.5 \\ 0.2 & 0.8 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p>経路の確率は遷移確率の積である（Theorem 1.1-1）。よって求める確率は <InlineMath math="0.5 \cdot 0.8 \cdot 0.2 = 0.08" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p>遷移確率行列 <InlineMath math="P" /> が次で与えられるとき、<InlineMath math="p^{(2)}(0,0)" /> と定常分布を求めよ。</p>
                    <BlockMath math="P = \begin{pmatrix} 0.5 & 0.5 \\ 0.2 & 0.8 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p><InlineMath math="p^{(2)}(0,0) = 0.5 \cdot 0.5 + 0.5 \cdot 0.2 = 0.35" /> である。定常分布は <InlineMath math="0.5 \, \pi(0) = 0.2 \, \pi(1)" /> と <InlineMath math="\pi(0) + \pi(1) = 1" /> を満たすので、<InlineMath math="\pi = (2/7, 5/7)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p>頂点 <InlineMath math="1, 2, 3, 4" /> と辺 <InlineMath math="12, 13, 14, 23" /> をもつグラフ上のランダムウォークについて、定常分布を求めよ。</p>
                    <ExerciseSolution>
                        <p>次数は順に <InlineMath math="3, 2, 2, 1" /> で、和は <InlineMath math="8" /> である。次数に比例する分布が定常分布だから（Proposition 1.3-1）、<InlineMath math="\pi = (3/8, 1/4, 1/4, 1/8)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>状態 <InlineMath math="0, 1" /> で <InlineMath math="p(0,1) = 0.5" />、<InlineMath math="p(1,0) = 0.2" /> とする。<InlineMath math="p^{(n)}(0,0)" /> を <InlineMath math="n" /> の式で表し、定常分布の値 <InlineMath math="\pi(0)" /> との差が <InlineMath math="0.01" /> より小さくなる最小の <InlineMath math="n" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>2状態の連鎖の冪の公式（Proposition 1.2-1）で <InlineMath math="a = 0.5" />、<InlineMath math="b = 0.2" /> とすると、次を得る。</p>
                        <BlockMath math="p^{(n)}(0,0) = \frac{2}{7} + \frac{5}{7} \, 0.3^n" />
                        <p className="mt-2">差は <InlineMath math="(5/7) \, 0.3^n" /> である。<InlineMath math="n = 3" /> では約 <InlineMath math="0.019" />、<InlineMath math="n = 4" /> では約 <InlineMath math="0.0058" /> だから、最小の <InlineMath math="n" /> は <InlineMath math="4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p>玉が4個のエーレンフェストの壺で、左の箱が空の状態 <InlineMath math="0" /> から出発する。<InlineMath math="p^{(2)}(0,0)" /> と <InlineMath math="p^{(4)}(0,0)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>1回目は必ず状態 <InlineMath math="1" /> に移り、2回目は確率 <InlineMath math="1/4" /> で <InlineMath math="0" />、確率 <InlineMath math="3/4" /> で <InlineMath math="2" /> に移る。よって <InlineMath math="p^{(2)}(0,0) = 1/4" /> である。</p>
                        <p className="mt-2">状態 <InlineMath math="2" /> から2回後に <InlineMath math="0" /> にいるには、<InlineMath math="1" /> を経由するしかないので、<InlineMath math="p^{(2)}(2,0) = (1/2)(1/4) = 1/8" /> である。2回後の位置は <InlineMath math="0" /> か <InlineMath math="2" /> だから</p>
                        <BlockMath math="p^{(4)}(0,0) = \frac14 \cdot \frac14 + \frac34 \cdot \frac18 = \frac{5}{32}" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p>状態 <InlineMath math="0" /> と、状態の集合 <InlineMath math="A" /> を固定する。次の時刻が停止時刻かどうかを、理由をつけて答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="n \geq 1" /> で初めて状態 <InlineMath math="0" /> にいる時刻 <InlineMath math="T" />。</p>
                    <p className="mt-2">(2) <InlineMath math="A" /> への到達時刻 <InlineMath math="H_A" /> に <InlineMath math="1" /> を足した <InlineMath math="H_A + 1" />。</p>
                    <p className="mt-2">(3) <InlineMath math="\max(H_A - 1, 0)" />。</p>
                    <ExerciseSolution>
                        <p>(1) 停止時刻である。<InlineMath math="\lbrace T = n \rbrace" /> は <InlineMath math="X_1, \ldots, X_n" /> の値だけで書ける。</p>
                        <p className="mt-2">(2) 停止時刻である。<InlineMath math="n \geq 1" /> で <InlineMath math="\lbrace H_A + 1 = n \rbrace = \lbrace H_A = n - 1 \rbrace" /> は <InlineMath math="\mathcal{F}_{n-1}" /> に属し、したがって <InlineMath math="\mathcal{F}_n" /> に属する。</p>
                        <p className="mt-2">(3) 一般には停止時刻でない。<InlineMath math="n \geq 1" /> で <InlineMath math="\lbrace \max(H_A - 1, 0) = n \rbrace = \lbrace H_A = n + 1 \rbrace" /> となり、時刻 <InlineMath math="n+1" /> の値 <InlineMath math="X_{n+1}" /> を見ないと判定できないからである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p>整数上の対称な単純ランダムウォークを <InlineMath math="0" /> から出発させ、状態 <InlineMath math="2" /> への到達時刻を <InlineMath math="T" /> とする。<InlineMath math="\mathbb{P}_0(T < \infty) = 1" /> を認めて、<InlineMath math="\mathbb{P}_0(X_{T+2} = 2)" /> と <InlineMath math="\mathbb{P}_0(X_{T+1} = 3, X_{T+2} = 4)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T" /> は停止時刻で <InlineMath math="X_T = 2" /> である。強マルコフ性（Theorem 1.4-2）より、時刻 <InlineMath math="T" /> 以後は <InlineMath math="2" /> から出発する連鎖になる。よって</p>
                        <BlockMath math="\mathbb{P}_0(X_{T+2} = 2) = \mathbb{P}_2(X_2 = 2) = \frac12" />
                        <p className="mt-2">である。また <InlineMath math="\mathbb{P}_0(X_{T+1} = 3, X_{T+2} = 4) = (1/2)^2 = 1/4" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>遷移確率行列 <InlineMath math="P" /> のマルコフ連鎖 <InlineMath math="(X_n)" /> がある。<InlineMath math="S" /> を互いに交わらないブロックに分割し、任意のブロック <InlineMath math="A, B" /> について、和 <InlineMath math="\displaystyle \sum_{y \in B} p(x,y)" /> が <InlineMath math="x \in A" /> の選び方によらず一定値 <InlineMath math="\hat{p}(A,B)" /> になるとする。<InlineMath math="X_n" /> が属するブロックを <InlineMath math="Y_n" /> とするとき、<InlineMath math="(Y_n)" /> は遷移確率 <InlineMath math="\hat{p}" /> のマルコフ連鎖であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X_0" /> の分布を <InlineMath math="\mu" /> とし、<InlineMath math="\displaystyle \hat{\mu}(A) = \sum_{x \in A} \mu(x)" /> とおく。積の公式（Theorem 1.1-1）より</p>
                        <BlockMath math="\begin{aligned} &\mathbb{P}(Y_0 = A_0, \ldots, Y_n = A_n) \\ &\quad = \sum \mu(x_0) p(x_0,x_1) \cdots p(x_{n-1},x_n) \end{aligned}" />
                        <p className="mt-2">である。和は <InlineMath math="x_i \in A_i" /> の全体についてとる。先に <InlineMath math="x_n \in A_n" /> について和をとると、最後の因子は <InlineMath math="\hat{p}(A_{n-1}, A_n)" /> になり、<InlineMath math="x_{n-1}" /> によらないので和の外に出せる。これを <InlineMath math="x_{n-1}, \ldots, x_1" /> の順に繰り返し、最後に <InlineMath math="x_0" /> の和をとると</p>
                        <BlockMath math="\hat{\mu}(A_0) \, \hat{p}(A_0,A_1) \cdots \hat{p}(A_{n-1},A_n)" />
                        <p className="mt-2">を得る。また <InlineMath math="\displaystyle \sum_B \hat{p}(A,B) = 1" /> だから <InlineMath math="\hat{p}" /> は確率行列である。よって Theorem 1.1-1 より、<InlineMath math="(Y_n)" /> は初期分布 <InlineMath math="\hat{\mu}" />、遷移確率 <InlineMath math="\hat{p}" /> のマルコフ連鎖である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="N" /> 個の状態をもつ確率行列 <InlineMath math="P" /> について、次を証明せよ。</p>
                    <p className="mt-2">(1) 一様分布が定常分布であることと、<InlineMath math="P" /> の各列の和が <InlineMath math="1" /> であることは同値である。</p>
                    <p className="mt-2">(2) 各行の和も各列の和も <InlineMath math="1" /> である非負行列 <InlineMath math="P, R" /> の積 <InlineMath math="PR" /> は、同じ性質をもつ。</p>
                    <ExerciseSolution>
                        <p>(1) 一様分布を <InlineMath math="\pi(x) = 1/N" /> とする。このとき <InlineMath math="\displaystyle (\pi P)(y) = \frac{1}{N} \sum_x p(x,y)" /> である。これが <InlineMath math="\pi(y) = 1/N" /> に等しいことは、<InlineMath math="\displaystyle \sum_x p(x,y) = 1" /> と同値である。</p>
                        <p className="mt-2">(2) <InlineMath math="PR" /> の成分は非負の数の積の和だから非負である。すべての成分が <InlineMath math="1" /> の縦ベクトルを <InlineMath math="\mathbf{1}" /> とする。仮定は <InlineMath math="P \mathbf{1} = \mathbf{1}" />、<InlineMath math="\mathbf{1}^{T} P = \mathbf{1}^{T}" /> などと書ける。よって <InlineMath math="PR \mathbf{1} = P \mathbf{1} = \mathbf{1}" /> であり、<InlineMath math="\mathbf{1}^{T} PR = \mathbf{1}^{T} R = \mathbf{1}^{T}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="T" /> と <InlineMath math="U" /> を同じ連鎖に関する停止時刻とする。<InlineMath math="\min(T,U)" />、<InlineMath math="\max(T,U)" />、<InlineMath math="T+U" /> がいずれも停止時刻であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>停止時刻の条件は、すべての <InlineMath math="n" /> で <InlineMath math="\lbrace T \leq n \rbrace \in \mathcal{F}_n" /> となることと同値である。実際、<InlineMath math="\displaystyle \lbrace T \leq n \rbrace = \bigcup_{k \leq n} \lbrace T = k \rbrace" /> であり、<InlineMath math="\lbrace T = n \rbrace" /> は <InlineMath math="\lbrace T \leq n \rbrace" /> から <InlineMath math="\lbrace T \leq n-1 \rbrace" /> を除いた集合である。</p>
                        <p className="mt-2"><InlineMath math="\lbrace \min(T,U) \leq n \rbrace" /> は <InlineMath math="\lbrace T \leq n \rbrace" /> と <InlineMath math="\lbrace U \leq n \rbrace" /> の和集合、<InlineMath math="\lbrace \max(T,U) \leq n \rbrace" /> はこの2つの共通部分だから、どちらも <InlineMath math="\mathcal{F}_n" /> に属する。</p>
                        <p className="mt-2">和については</p>
                        <BlockMath math="\lbrace T + U = n \rbrace = \bigcup_{k=0}^{n} \lbrace T = k \rbrace \cap \lbrace U = n-k \rbrace" />
                        <p className="mt-2">である。<InlineMath math="k \leq n" /> かつ <InlineMath math="n - k \leq n" /> だから、右辺の各事象は <InlineMath math="\mathcal{F}_n" /> に属する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
