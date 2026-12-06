import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_7_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>確率変数 <InlineMath math="X" /> が可積分であることの定義と、そのときの期待値 <InlineMath math="E[X]" /> の定義を述べよ。また、<InlineMath math="\{1, 2, \ldots, n\}" /> 上の一様分布に従う <InlineMath math="X" /> の期待値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X^+ = \max(X, 0)" />、<InlineMath math="X^- = \max(-X, 0)" /> の期待値（非負確率変数の期待値は、下から近似する単純確率変数の期待値の上限）がともに有限のとき <InlineMath math="X" /> は可積分であるといい、<InlineMath math="E[X] = E[X^+] - E[X^-]" /> と定める（Definition 3.1-2、3.1-3）。これは <InlineMath math="E|X| < \infty" /> と同値である（Proposition 3.1-1）。</p>
                        <p className="mt-4">一様分布では <InlineMath math="p(k) = 1/n" /> なので、Corollary 3.1-1 より</p>
                        <BlockMath math="E[X] = \sum_{k=1}^n \frac{k}{n} = \frac{n + 1}{2}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>マルコフの不等式とチェビシェフの不等式を述べよ。また、平均 10、分散 4 の確率変数 <InlineMath math="X" /> について、<InlineMath math="P(|X - 10| \ge 5)" /> の上界をチェビシェフの不等式で求めよ。</p>
                    <ExerciseSolution>
                        <p>マルコフの不等式：<InlineMath math="X \ge 0" />、<InlineMath math="a > 0" /> なら <InlineMath math="P(X \ge a) \le E[X]/a" />（Theorem 3.2-3）。チェビシェフの不等式：<InlineMath math="P(|X - a| \ge \varepsilon) \le E[(X - a)^2]/\varepsilon^2" /> で、とくに <InlineMath math="a = E[X]" /> なら右辺は <InlineMath math="\mathrm{Var}(X)/\varepsilon^2" />（Theorem 3.2-4）。</p>
                        <p className="mt-4">与えられた数値では</p>
                        <BlockMath math="P(|X - 10| \ge 5) \le \frac{4}{25} = 0.16" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>分散の定義を述べよ。また <InlineMath math="P(X = -1) = 1/4" />、<InlineMath math="P(X = 0) = 1/2" />、<InlineMath math="P(X = 2) = 1/4" /> のとき、<InlineMath math="E[X]" /> と <InlineMath math="\mathrm{Var}(X)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E[X^2] < \infty" /> のとき <InlineMath math="\mathrm{Var}(X) = E[(X - E[X])^2]" /> である（Definition 3.3-1）。</p>
                        <p className="mt-4"><InlineMath math="E[X] = -1/4 + 0 + 2/4 = 1/4" />、<InlineMath math="E[X^2] = 1/4 + 0 + 4/4 = 5/4" /> なので、Proposition 3.3-1 (2) より</p>
                        <BlockMath math="\mathrm{Var}(X) = \frac{5}{4} - \frac{1}{16} = \frac{19}{16}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="X \sim \mathrm{Exp}(\lambda)" />、<InlineMath math="c > 0" /> とする。(1) <InlineMath math="E[e^{-X}]" /> を求めよ。(2) 裾の公式を用いて <InlineMath math="E[\min(X, c)]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) Corollary 3.1-1 より</p>
                        <BlockMath math="E[e^{-X}] = \int_0^\infty e^{-x}\lambda e^{-\lambda x}\,dx = \frac{\lambda}{\lambda + 1}" />
                        <p>である。これは Example 3.4-3 (3) のモーメント母関数の <InlineMath math="t = -1" /> での値である。</p>
                        <p className="mt-4">(2) <InlineMath math="Y = \min(X, c) \ge 0" /> について、<InlineMath math="t < c" /> なら <InlineMath math="P(Y > t) = P(X > t) = e^{-\lambda t}" />、<InlineMath math="t \ge c" /> なら <InlineMath math="P(Y > t) = 0" /> である。Theorem 3.1-2 より</p>
                        <BlockMath math="E[Y] = \int_0^c e^{-\lambda t}\,dt = \frac{1 - e^{-\lambda c}}{\lambda}" />
                        <p>である。<InlineMath math="c \to \infty" /> で <InlineMath math="E[X] = 1/\lambda" /> に近づく（単調収束定理と整合する）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="X \sim \mathrm{Geo}(p)" />（<InlineMath math="0 < p < 1" />）のモーメント母関数を求め、それを用いて <InlineMath math="E[X]" /> と <InlineMath math="\mathrm{Var}(X)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q = 1 - p" /> とおく。<InlineMath math="qe^t < 1" />、すなわち <InlineMath math="t < -\log q" /> なら等比級数の和により</p>
                        <BlockMath math="M(t) = \sum_{k=1}^\infty e^{tk}q^{k-1}p = \frac{pe^t}{1 - qe^t}" />
                        <p>である。<InlineMath math="-\log q > 0" /> なので原点の近くで有限であり、Theorem 3.4-1 が使える。<InlineMath math="M(t) = p\,(e^{-t} - q)^{-1}" /> と書いて微分すると</p>
                        <BlockMath math="\begin{aligned} M'(t) &= pe^{-t}(e^{-t} - q)^{-2}, \\ M''(t) &= p\big(-e^{-t}(e^{-t} - q)^{-2} + 2e^{-2t}(e^{-t} - q)^{-3}\big) \end{aligned}" />
                        <p>である。<InlineMath math="t = 0" /> で <InlineMath math="e^{-t} - q = p" /> なので、<InlineMath math="E[X] = M'(0) = 1/p" />、<InlineMath math="E[X^2] = M''(0) = -1/p + 2/p^2" /> である。よって</p>
                        <BlockMath math="\mathrm{Var}(X) = \frac{2}{p^2} - \frac{1}{p} - \frac{1}{p^2} = \frac{1 - p}{p^2}" />
                        <p>である。平均は Example 3.1-5 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>赤玉 <InlineMath math="K" /> 個を含む <InlineMath math="N" /> 個の玉から、戻さずに <InlineMath math="k" /> 個（<InlineMath math="k \le N" />）を順に取り出す。取り出した赤玉の数 <InlineMath math="X" /> の期待値が <InlineMath math="kK/N" /> であることを、指示関数の和を用いて示せ。ただし、<InlineMath math="i" /> 回目に取り出す玉は <InlineMath math="N" /> 個のどれも等確率であるとしてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A_i" /> を「<InlineMath math="i" /> 回目に赤玉を取り出す」事象とすると <InlineMath math="\displaystyle X = \sum_{i=1}^k 1_{A_i}" /> である。<InlineMath math="i" /> 回目の玉は <InlineMath math="N" /> 個のどれも等確率なので <InlineMath math="P(A_i) = K/N" /> である。事象 <InlineMath math="A_i" /> どうしは無関係ではないが、期待値の線形性（Theorem 3.2-1）はそれによらず成り立つので</p>
                        <BlockMath math="E[X] = \sum_{i=1}^k P(A_i) = \frac{kK}{N}" />
                        <p>である。これは超幾何分布の平均で、復元抽出の二項分布 <InlineMath math="B(k, K/N)" /> の平均と同じである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>(1) <InlineMath math="X \in L^2" /> なら <InlineMath math="E|X| \le \sqrt{E[X^2]}" /> であることを示せ。(2) <InlineMath math="X \ge 0" />、<InlineMath math="0 < E[X^2] < \infty" /> なら</p>
                    <BlockMath math="P(X > 0) \ge \frac{(E[X])^2}{E[X^2]}" />
                    <p>であることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) コーシー＝シュワルツの不等式（Theorem 3.3-1）を <InlineMath math="X" /> と <InlineMath math="1" /> に適用すると <InlineMath math="(E|X|)^2 \le E[X^2]E[1] = E[X^2]" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="X \ge 0" /> なので <InlineMath math="X = X1_{\{X > 0\}}" /> である。コーシー＝シュワルツの不等式を <InlineMath math="X" /> と <InlineMath math="1_{\{X > 0\}}" /> に適用すると</p>
                        <BlockMath math="(E[X])^2 = \big(E[X1_{\{X > 0\}}]\big)^2 \le E[X^2]\,P(X > 0)" />
                        <p>である（<InlineMath math="1_{\{X>0\}}^2 = 1_{\{X > 0\}}" />）。<InlineMath math="E[X^2] > 0" /> で割ればよい。この不等式は、確率変数が正になる確率を下から評価する「2 次モーメント法」の基本である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>確率変数 <InlineMath math="X" /> について、次の不等式を証明せよ。</p>
                    <BlockMath math="\sum_{n=1}^\infty P(|X| \ge n) \le E|X| \le 1 + \sum_{n=1}^\infty P(|X| \ge n)" />
                    <p>とくに、<InlineMath math="X" /> が可積分であることと <InlineMath math="\displaystyle \sum_n P(|X| \ge n) < \infty" /> は同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>裾の公式（Theorem 3.1-2）より <InlineMath math="\displaystyle E|X| = \int_0^\infty P(|X| > t)\,dt = \sum_{n=1}^\infty \int_{n-1}^n P(|X| > t)\,dt" /> である（非負項の和なので区間ごとに分けてよい）。<InlineMath math="t \mapsto P(|X| > t)" /> は非増加なので、<InlineMath math="n - 1 \le t < n" /> で</p>
                        <BlockMath math="P(|X| \ge n) \le P(|X| > t) \le P(|X| \ge n - 1)" />
                        <p>である（左は <InlineMath math="\{|X| \ge n\} \subset \{|X| > t\}" />、右は <InlineMath math="\{|X| > t\} \subset \{|X| \ge n - 1\}" /> による）。区間 <InlineMath math="[n-1, n)" /> で積分して <InlineMath math="n" /> について足すと</p>
                        <BlockMath math="\sum_{n=1}^\infty P(|X| \ge n) \le E|X| \le \sum_{n=1}^\infty P(|X| \ge n - 1)" />
                        <p>となる。右辺は <InlineMath math="\displaystyle P(|X| \ge 0) + \sum_{n \ge 1}P(|X| \ge n) = 1 + \sum_{n \ge 1} P(|X| \ge n)" /> である。</p>
                        <p className="mt-4">この不等式から、<InlineMath math="E|X| < \infty" /> と <InlineMath math="\displaystyle \sum_n P(|X| \ge n) < \infty" /> は同値である。Proposition 3.1-1 より前者は可積分性と同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="X \in L^2" />、<InlineMath math="\mu = E[X]" />、<InlineMath math="\sigma^2 = \mathrm{Var}(X)" /> とする。<InlineMath math="a > 0" /> に対して、片側チェビシェフの不等式（カンテリの不等式）</p>
                    <BlockMath math="P(X - \mu \ge a) \le \frac{\sigma^2}{\sigma^2 + a^2}" />
                    <p>を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y = X - \mu" /> とおくと <InlineMath math="E[Y] = 0" />、<InlineMath math="E[Y^2] = \sigma^2" /> である。<InlineMath math="u \ge 0" /> を任意にとる。<InlineMath math="Y \ge a" /> なら <InlineMath math="Y + u \ge a + u > 0" /> なので <InlineMath math="(Y + u)^2 \ge (a + u)^2" /> である。マルコフの不等式（Theorem 3.2-3）を非負確率変数 <InlineMath math="(Y + u)^2" /> に適用すると</p>
                        <BlockMath math="\begin{aligned} P(Y \ge a) &\le P\big((Y + u)^2 \ge (a + u)^2\big) \\ &\le \frac{E[(Y + u)^2]}{(a + u)^2} = \frac{\sigma^2 + u^2}{(a + u)^2} \end{aligned}" />
                        <p>となる（<InlineMath math="E[Y] = 0" /> を使った）。右辺を最小にする <InlineMath math="u = \sigma^2/a" /> を代入すると</p>
                        <BlockMath math="\begin{aligned} &\frac{\sigma^2 + \sigma^4/a^2}{(a + \sigma^2/a)^2} \\ &= \frac{\sigma^2(a^2 + \sigma^2)/a^2}{(a^2 + \sigma^2)^2/a^2} \\ &= \frac{\sigma^2}{\sigma^2 + a^2} \end{aligned}" />
                        <p>を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>(1) 任意の <InlineMath math="t > 0" /> と <InlineMath math="x \in \mathbb{R}" /> について <InlineMath math="P(X \ge x) \le e^{-tx}M_X(t)" /> であることを示せ（チェルノフの不等式）。(2) <InlineMath math="Z \sim \mathcal{N}(0,1)" /> について、<InlineMath math="x > 0" /> で <InlineMath math="P(Z \ge x) \le e^{-x^2/2}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="t > 0" /> なので <InlineMath math="s \mapsto e^{ts}" /> は狭義増加であり、<InlineMath math="\{X \ge x\} = \{e^{tX} \ge e^{tx}\}" /> である。非負確率変数 <InlineMath math="e^{tX}" /> にマルコフの不等式（Theorem 3.2-3）を適用すると</p>
                        <BlockMath math="P(X \ge x) \le \frac{E[e^{tX}]}{e^{tx}} = e^{-tx}M_X(t)" />
                        <p>である（<InlineMath math="M_X(t) = \infty" /> のときは自明）。</p>
                        <p className="mt-4">(2) Example 3.4-4 より <InlineMath math="M_Z(t) = e^{t^2/2}" /> なので、(1) から <InlineMath math="P(Z \ge x) \le e^{t^2/2 - tx}" /> がすべての <InlineMath math="t > 0" /> で成り立つ。指数 <InlineMath math="t^2/2 - tx" /> は <InlineMath math="t = x" /> で最小値 <InlineMath math="-x^2/2" /> をとるので、<InlineMath math="P(Z \ge x) \le e^{-x^2/2}" /> を得る。チェビシェフの不等式による評価 <InlineMath math="1/x^2" /> と比べて、<InlineMath math="x" /> が大きいときはるかに鋭い。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
