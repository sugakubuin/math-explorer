import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_9_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="7" number={1}>
                    <p>最急降下法の反復式を述べ、<InlineMath math="f" /> が凸で <InlineMath math="L" />-滑らかなとき、ステップ幅 <InlineMath math="1/L" /> の最急降下法の関数値の誤差の評価を述べよ。（Definition 7.1-1、Theorem 7.1-1）</p>
                    <ExerciseSolution>
                        <p>初期点 <InlineMath math="x_0" /> と、ステップ幅 <InlineMath math="\alpha_k > 0" /> に対し、次の反復で点列を定める算法が、最急降下法である。</p>
                        <BlockMath math="x_{k+1} = x_k - \alpha_k \nabla f(x_k)" />
                        <p className="mt-2"><InlineMath math="f" /> が凸で <InlineMath math="L" />-滑らかで、最小点 <InlineMath math="x^{*}" /> をもつとき、<InlineMath math="\alpha_k = 1/L" /> の最急降下法の点列は、すべての <InlineMath math="k \ge 1" /> で、次を満たす。</p>
                        <BlockMath math="f(x_k) - f(x^{*}) \le \frac{L \|x_0 - x^{*}\|^2}{2k}" />
                        <p>誤差は <InlineMath math="O(1/k)" /> で減る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>線形収束の定義を述べ、<InlineMath math="f" /> が <InlineMath math="m" />-強凸かつ <InlineMath math="L" />-滑らかなとき、ステップ幅 <InlineMath math="1/L" /> の最急降下法の関数値の誤差が、1 反復で何倍以下になるかを述べよ。（Definition 7.2-1、Theorem 7.2-1）</p>
                    <ExerciseSolution>
                        <p>誤差を表す非負の数列 <InlineMath math="e_k" /> が、ある定数 <InlineMath math="\rho \in (0, 1)" /> について <InlineMath math="e_{k+1} \le \rho \, e_k" /> を満たすとき、<InlineMath math="e_k" /> は線形収束するといい、<InlineMath math="\rho" /> を収束率という。</p>
                        <p className="mt-2"><InlineMath math="m" />-強凸かつ <InlineMath math="L" />-滑らかな <InlineMath math="f" /> で、<InlineMath math="\alpha_k = 1/L" /> の最急降下法では、次が成り立つ。</p>
                        <BlockMath math="f(x_{k+1}) - f(x^{*}) \le \Bigl( 1 - \frac{m}{L} \Bigr) \bigl( f(x_k) - f(x^{*}) \bigr)" />
                        <p>すなわち、1 反復で誤差が <InlineMath math="1 - m/L" /> 倍以下になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>対称な正定値行列 <InlineMath math="Q" /> に関する共役な方向の定義を述べ、<InlineMath math="n" /> 変数の 2 次関数 <InlineMath math="\tfrac{1}{2} x^{\top} Q x - b^{\top} x" /> を共役勾配法で最小化するとき、反復が何回で終わるかを述べよ。（Definition 7.3-1、Theorem 7.3-2）</p>
                    <ExerciseSolution>
                        <p>ベクトル <InlineMath math="d_0, \ldots, d_k" /> が <InlineMath math="Q" />-共役であるとは、<InlineMath math="i \ne j" /> について、次が成り立つことをいう。</p>
                        <BlockMath math="d_i^{\top} Q d_j = 0" />
                        <p className="mt-2">共役勾配法では、方向が互いに <InlineMath math="Q" />-共役になるので、反復は高々 <InlineMath math="n" /> 回で終わり、最後の点が最小点 <InlineMath math="x^{*} = Q^{-1} b" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="7" number={4}>
                    <p>関数 <InlineMath math="f(x) = \tfrac{1}{2} (x_1^2 + 4 x_2^2)" /> に、ステップ幅 <InlineMath math="\alpha = 1/4" /> の最急降下法を、初期点 <InlineMath math="x_0 = (4, 1)" /> から適用する。<InlineMath math="x_1, x_2, x_3" /> を求め、関数値の誤差が、<InlineMath math="(1 - m/L)^k \bigl( f(x_0) - f(x^{*}) \bigr)" /> 以下であることを <InlineMath math="k = 1, 2, 3" /> で確かめよ。ただし <InlineMath math="m = 1" />、<InlineMath math="L = 4" /> である。（Theorem 7.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\nabla f(x) = (x_1, 4 x_2)" /> なので、反復式は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} x_{k+1, 1} &= x_{k, 1} - \tfrac{1}{4} x_{k, 1} = \tfrac{3}{4} x_{k, 1} \\ x_{k+1, 2} &= x_{k, 2} - \tfrac{1}{4} \cdot 4 x_{k, 2} = 0 \end{aligned}" />
                        <p className="mt-2">したがって、<InlineMath math="x_1 = (3, 0)" />、<InlineMath math="x_2 = (9/4, 0)" />、<InlineMath math="x_3 = (27/16, 0)" /> である。</p>
                        <p className="mt-2">最小点は <InlineMath math="x^{*} = 0" />、最小値は <InlineMath math="0" /> である。関数値は、<InlineMath math="f(x_0) = 10" />、<InlineMath math="f(x_1) = 9/2" />、<InlineMath math="f(x_2) = 81/32" />、<InlineMath math="f(x_3) = 729/512" /> である。</p>
                        <p className="mt-2">評価の右辺は <InlineMath math="(3/4)^k \cdot 10" /> で、<InlineMath math="k = 1" /> で <InlineMath math="7.5" />、<InlineMath math="k = 2" /> で <InlineMath math="5.625" />、<InlineMath math="k = 3" /> で <InlineMath math="4.21875" /> である。実際の誤差は、<InlineMath math="4.5" />、<InlineMath math="2.53125" />、<InlineMath math="1.4238 \ldots" /> で、それぞれ右辺以下である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>関数 <InlineMath math="f(x) = \tfrac{1}{2} (x_1^2 + 4 x_2^2)" /> について、点 <InlineMath math="x = (2, 2)" /> から、負の勾配方向にバックトラッキングでステップ幅を決める。初期のステップ幅を <InlineMath math="\alpha = 1" />、<InlineMath math="c = 1/2" />、縮小率を <InlineMath math="1/2" /> として、アルミホ条件を満たす最初のステップ幅を求めよ。（Definition 7.1-2、Proposition 7.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(2, 2) = \tfrac{1}{2}(4 + 16) = 10" />、<InlineMath math="g = \nabla f(2, 2) = (2, 8)" />、<InlineMath math="\|g\|^2 = 68" /> である。アルミホ条件は、次のとおりである。</p>
                        <BlockMath math="f(x - \alpha g) \le f(x) - c \, \alpha \|g\|^2 = 10 - 34 \alpha" />
                        <p className="mt-2"><InlineMath math="\alpha = 1" /> では、<InlineMath math="x - g = (0, -6)" />、<InlineMath math="f = 72" /> で、右辺 <InlineMath math="-24" /> より大きく、満たさない。</p>
                        <p className="mt-2"><InlineMath math="\alpha = 1/2" /> では、<InlineMath math="x - g/2 = (1, -2)" />、<InlineMath math="f = 17/2" /> で、右辺 <InlineMath math="-7" /> より大きく、満たさない。</p>
                        <p className="mt-2"><InlineMath math="\alpha = 1/4" /> では、<InlineMath math="x - g/4 = (3/2, 0)" />、<InlineMath math="f = 9/8" /> で、右辺 <InlineMath math="10 - 8.5 = 3/2" /> 以下なので、満たす。</p>
                        <p className="mt-2">したがって、求めるステップ幅は <InlineMath math="\alpha = 1/4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>2 次関数 <InlineMath math="f(x) = \tfrac{1}{2} x^{\top} Q x - b^{\top} x" />（<InlineMath math="Q = \begin{pmatrix} 4 & 1 \\ 1 & 3 \end{pmatrix}" />、<InlineMath math="b = (1, 2)^{\top}" />）を、初期点 <InlineMath math="x_0 = (0, 0)" /> から共役勾配法で最小化し、2 回の反復で最小点に着くことを確かめよ。（Definition 7.3-2）</p>
                    <ExerciseSolution>
                        <p>勾配は <InlineMath math="g_k = Q x_k - b" /> で、<InlineMath math="g_0 = -b = (-1, -2)" />、<InlineMath math="d_0 = -g_0 = (1, 2)" /> である。<InlineMath math="Q d_0 = (6, 7)" /> なので、<InlineMath math="d_0^{\top} Q d_0 = 6 + 14 = 20" /> で、次のようになる。</p>
                        <BlockMath math="\alpha_0 = \frac{g_0^{\top} g_0}{d_0^{\top} Q d_0} = \frac{5}{20} = \frac{1}{4}, \qquad x_1 = \Bigl( \frac{1}{4}, \frac{1}{2} \Bigr)" />
                        <p className="mt-2">勾配は <InlineMath math="g_1 = g_0 + \alpha_0 Q d_0 = (1/2, -1/4)" />、<InlineMath math="\|g_1\|^2 = 5/16" /> である。方向の更新係数は、次のとおりである。</p>
                        <BlockMath math="\beta_0 = \frac{\|g_1\|^2}{\|g_0\|^2} = \frac{5/16}{5} = \frac{1}{16}" />
                        <p className="mt-2">したがって、<InlineMath math="d_1 = -g_1 + \beta_0 d_0 = (-7/16, \ 3/8)" /> である。<InlineMath math="Q d_1 = (-11/8, \ 11/16)" /> なので、<InlineMath math="d_1^{\top} Q d_1 = 55/64" /> で、次のようになる。</p>
                        <BlockMath math="\alpha_1 = \frac{5/16}{55/64} = \frac{4}{11}, \qquad x_2 = x_1 + \alpha_1 d_1 = \Bigl( \frac{1}{11}, \frac{7}{11} \Bigr)" />
                        <p className="mt-2">最小点は <InlineMath math="x^{*} = Q^{-1} b = \tfrac{1}{11} \begin{pmatrix} 3 & -1 \\ -1 & 4 \end{pmatrix} (1, 2)^{\top} = (1/11, 7/11)" /> で、<InlineMath math="x_2" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>実数 <InlineMath math="a_1 = 0" />、<InlineMath math="a_2 = 2" />、<InlineMath math="a_3 = 4" /> に対して、<InlineMath math="f_i(x) = \tfrac{1}{2} (x - a_i)^2" /> とし、<InlineMath math="f = \tfrac{1}{3} (f_1 + f_2 + f_3)" /> とする。ステップ幅 <InlineMath math="\alpha = 1/2" /> の確率的勾配降下法で、各反復の <InlineMath math="i" /> を一様にランダムに選ぶ。<InlineMath math="x_0 = 0" /> から始めるとき、<InlineMath math="e_k = x_k - x^{*}" />（<InlineMath math="x^{*}" /> は <InlineMath math="f" /> の最小点）について、<InlineMath math="\mathbb{E}[e_k^2]" /> の漸化式を導き、<InlineMath math="\mathbb{E}[e_1^2]" />、<InlineMath math="\mathbb{E}[e_2^2]" /> と、<InlineMath math="k \to \infty" /> の極限を求めよ。（Definition 7.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = \tfrac{1}{2} x^2 - 2x + C" />（<InlineMath math="C" /> は定数） より、最小点は <InlineMath math="x^{*} = (a_1 + a_2 + a_3)/3 = 2" /> である。<InlineMath math="\nabla f_i(x) = x - a_i" /> なので、SGD の反復は、次のとおりである。</p>
                        <BlockMath math="x_{k+1} = x_k - \alpha (x_k - a_i)" />
                        <p className="mt-2">両辺から <InlineMath math="x^{*} = 2" /> を引くと、<InlineMath math="e_{k+1} = (1 - \alpha) e_k + \alpha (a_i - 2)" /> である。<InlineMath math="a_i - 2" /> は、<InlineMath math="-2, 0, 2" /> を等確率でとり、平均は <InlineMath math="0" />、分散は <InlineMath math="\sigma^2 = 8/3" /> で、<InlineMath math="e_k" /> と独立である。したがって、交差項の期待値は <InlineMath math="0" /> で、次が成り立つ。</p>
                        <BlockMath math="\mathbb{E}[e_{k+1}^2] = (1 - \alpha)^2 \, \mathbb{E}[e_k^2] + \alpha^2 \sigma^2" />
                        <p className="mt-2"><InlineMath math="\alpha = 1/2" /> を代入して、<InlineMath math="\mathbb{E}[e_{k+1}^2] = \tfrac{1}{4} \mathbb{E}[e_k^2] + \tfrac{2}{3}" /> を得る。<InlineMath math="e_0 = -2" /> なので、<InlineMath math="\mathbb{E}[e_0^2] = 4" /> である。</p>
                        <BlockMath math="\mathbb{E}[e_1^2] = 1 + \frac{2}{3} = \frac{5}{3}, \qquad \mathbb{E}[e_2^2] = \frac{5}{12} + \frac{2}{3} = \frac{13}{12}" />
                        <p className="mt-2">極限 <InlineMath math="E" /> は、<InlineMath math="E = \tfrac{1}{4} E + \tfrac{2}{3}" /> を満たすので、<InlineMath math="E = 8/9" /> である。誤差は、<InlineMath math="0" /> に収束せず、勾配の分散で決まる値 <InlineMath math="8/9" /> の近くに留まる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> は、凸で <InlineMath math="L" />-滑らかな微分可能関数で、最小点 <InlineMath math="x^{*}" /> をもつとする。ステップ幅 <InlineMath math="1/L" /> の最急降下法の点列について、次を証明せよ。（Theorem 7.1-1）</p>
                    <BlockMath math="f(x_k) - f(x^{*}) \le \frac{L \|x_0 - x^{*}\|^2}{2k} \quad (k \ge 1)" />
                    <ExerciseSolution>
                        <p><InlineMath math="g_i = \nabla f(x_i)" /> とおく。<InlineMath math="L" />-滑らかさ（2 次の上界）で <InlineMath math="y = x_i - g_i / L" /> とすると、次を得る。</p>
                        <BlockMath math="f(x_{i+1}) \le f(x_i) - \frac{1}{2L} \|g_i\|^2" />
                        <p className="mt-2">凸性（Theorem 5.2-2）から <InlineMath math="f(x^{*}) \ge f(x_i) + g_i^{\top} (x^{*} - x_i)" /> なので、<InlineMath math="f(x_i) - f(x^{*}) \le g_i^{\top} (x_i - x^{*})" /> である。これを上の式に代入すると、次を得る。</p>
                        <BlockMath math="f(x_{i+1}) - f(x^{*}) \le g_i^{\top} (x_i - x^{*}) - \frac{1}{2L} \|g_i\|^2" />
                        <p className="mt-2">一方、<InlineMath math="x_{i+1} - x^{*} = (x_i - x^{*}) - g_i / L" /> の両辺のノルムの 2 乗をとると、次のようになる。</p>
                        <BlockMath math="\|x_{i+1} - x^{*}\|^2 = \|x_i - x^{*}\|^2 - \frac{2}{L} g_i^{\top} (x_i - x^{*}) + \frac{1}{L^2} \|g_i\|^2" />
                        <p>これを <InlineMath math="g_i^{\top} (x_i - x^{*})" /> について解いて、先の式に代入すると、次を得る。</p>
                        <BlockMath math="f(x_{i+1}) - f(x^{*}) \le \frac{L}{2} \bigl( \|x_i - x^{*}\|^2 - \|x_{i+1} - x^{*}\|^2 \bigr)" />
                        <p className="mt-2"><InlineMath math="i = 0, 1, \ldots, k - 1" /> について足すと、右辺は打ち消し合って、次になる。</p>
                        <BlockMath math="\sum_{i=0}^{k-1} \bigl( f(x_{i+1}) - f(x^{*}) \bigr) \le \frac{L}{2} \|x_0 - x^{*}\|^2" />
                        <p className="mt-2">最初の不等式から <InlineMath math="f(x_i)" /> は単調に減少するので、左辺の各項は <InlineMath math="f(x_k) - f(x^{*})" /> 以上である。したがって、<InlineMath math="k \bigl( f(x_k) - f(x^{*}) \bigr) \le \tfrac{L}{2} \|x_0 - x^{*}\|^2" /> で、求める式を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="f" /> は <InlineMath math="m" />-強凸かつ <InlineMath math="L" />-滑らかで、最小点 <InlineMath math="x^{*}" /> をもつとする。ステップ幅 <InlineMath math="1/L" /> の最急降下法について、次を証明せよ。（Theorem 7.2-1）</p>
                    <BlockMath math="f(x_{k+1}) - f(x^{*}) \le \Bigl( 1 - \frac{m}{L} \Bigr) \bigl( f(x_k) - f(x^{*}) \bigr)" />
                    <ExerciseSolution>
                        <p><InlineMath math="x = x_k" />、<InlineMath math="g = \nabla f(x)" /> とおく。<InlineMath math="L" />-滑らかさから、問題 7.8 と同様に、次が成り立つ。</p>
                        <BlockMath math="f(x_{k+1}) \le f(x) - \frac{1}{2L} \|g\|^2" />
                        <p className="mt-2">次に、<InlineMath math="\|g\|^2" /> を下から評価する。<InlineMath math="m" />-強凸性から、すべての <InlineMath math="y" /> で、次が成り立つ。</p>
                        <BlockMath math="f(y) \ge f(x) + g^{\top} (y - x) + \frac{m}{2} \|y - x\|^2" />
                        <p>右辺は <InlineMath math="y" /> の 2 次関数で、<InlineMath math="y = x - g/m" /> で最小値 <InlineMath math="f(x) - \|g\|^2 / (2m)" /> をとる。したがって、<InlineMath math="y = x^{*}" /> として、次を得る。</p>
                        <BlockMath math="f(x^{*}) \ge f(x) - \frac{1}{2m} \|g\|^2 \ \Longrightarrow \ \|g\|^2 \ge 2m \bigl( f(x) - f(x^{*}) \bigr)" />
                        <p className="mt-2">最初の不等式に代入して、両辺から <InlineMath math="f(x^{*})" /> を引く。</p>
                        <BlockMath math="\begin{aligned} f(x_{k+1}) - f(x^{*}) &\le f(x) - f(x^{*}) - \frac{m}{L} \bigl( f(x) - f(x^{*}) \bigr) \\ &= \Bigl( 1 - \frac{m}{L} \Bigr) \bigl( f(x) - f(x^{*}) \bigr) \end{aligned}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="f(x) = \tfrac{1}{2} x^{\top} Q x - b^{\top} x" />（<InlineMath math="Q" /> は対称な正定値行列）と、0 でない <InlineMath math="Q" />-共役なベクトル <InlineMath math="d_0, \ldots, d_{n-1}" /> について、任意の <InlineMath math="x_0" /> から、次の反復を行うと <InlineMath math="x_n = x^{*} = Q^{-1} b" /> であることを証明せよ。（Theorem 7.3-1）</p>
                    <BlockMath math="x_{k+1} = x_k + \alpha_k d_k, \qquad \alpha_k = -\frac{g_k^{\top} d_k}{d_k^{\top} Q d_k}" />
                    <p>ここで <InlineMath math="g_k = Q x_k - b" /> である。</p>
                    <ExerciseSolution>
                        <p>共役なベクトルは一次独立なので（Proposition 7.3-1）、<InlineMath math="d_0, \ldots, d_{n-1}" /> は <InlineMath math="\mathbb{R}^n" /> の基底である。したがって、次のように表せる。</p>
                        <BlockMath math="x^{*} - x_0 = \sum_{k=0}^{n-1} c_k d_k" />
                        <p className="mt-2">両辺に左から <InlineMath math="d_k^{\top} Q" /> をかけると、共役性から、<InlineMath math="d_k^{\top} Q d_j = 0" />（<InlineMath math="j \ne k" />）なので、次を得る。</p>
                        <BlockMath math="c_k = \frac{d_k^{\top} Q (x^{*} - x_0)}{d_k^{\top} Q d_k}" />
                        <p className="mt-2">一方、<InlineMath math="g_k = Q x_k - b = Q (x_k - x^{*})" /> である（<InlineMath math="Q x^{*} = b" />）。また、<InlineMath math="\displaystyle x_k - x_0 = \sum_{i<k} \alpha_i d_i" /> なので、共役性から <InlineMath math="d_k^{\top} Q (x_k - x_0) = 0" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} g_k^{\top} d_k &= d_k^{\top} Q (x_k - x^{*}) \\ &= d_k^{\top} Q (x_k - x_0) + d_k^{\top} Q (x_0 - x^{*}) \\ &= -d_k^{\top} Q (x^{*} - x_0) \end{aligned}" />
                        <p className="mt-2">よって <InlineMath math="\alpha_k = -g_k^{\top} d_k / (d_k^{\top} Q d_k) = c_k" /> である。したがって、<InlineMath math="\displaystyle x_n = x_0 + \sum_{k=0}^{n-1} \alpha_k d_k = x_0 + (x^{*} - x_0) = x^{*}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
