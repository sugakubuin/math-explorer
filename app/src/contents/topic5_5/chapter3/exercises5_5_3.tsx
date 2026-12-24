import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_5_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>1 次元のオルンシュタイン＝ウーレンベック過程 <InlineMath math="dX = -\lambda X\,dt + \sigma\,dB" />（<InlineMath math="X(0) = x" />、<InlineMath math="\lambda > 0" />）のマイルド解（変動定数法による解）を書き、<InlineMath math="X(t)" /> の分布を求めよ。<InlineMath math="\lambda = 2" />、<InlineMath math="\sigma = 1" />、<InlineMath math="t = 0.5" /> のときの分散と、<InlineMath math="t \to \infty" /> での分散を求めよ。（Definition 3.2-1、Example 3.2-1）</p>
                    <ExerciseSolution>
                        <p>マイルド解は、次のとおりである。</p>
                        <BlockMath math="X(t) = e^{-\lambda t}x + \sigma\int_0^te^{-\lambda(t-s)}\,dB(s)" />
                        <p>確率積分は平均 <InlineMath math="0" /> で、分散は <InlineMath math="\displaystyle \sigma^2\displaystyle\int_0^te^{-2\lambda(t-s)}\,ds = \sigma^2\dfrac{1 - e^{-2\lambda t}}{2\lambda}" /> である。したがって、<InlineMath math="X(t) \sim N\Bigl(e^{-\lambda t}x,\ \sigma^2\dfrac{1 - e^{-2\lambda t}}{2\lambda}\Bigr)" /> である。</p>
                        <p><InlineMath math="\lambda = 2" />、<InlineMath math="\sigma = 1" />、<InlineMath math="t = 0.5" /> では、分散は <InlineMath math="\dfrac{1 - e^{-2}}{4} \approx 0.2162" /> である。<InlineMath math="t \to \infty" /> では、分散は <InlineMath math="\dfrac{\sigma^2}{2\lambda} = \dfrac14" /> に収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>区間 <InlineMath math="(0, \pi)" /> のディリクレ・ラプラシアンについて、時空白色雑音（<InlineMath math="q_k = 1" />）で駆動される確率熱方程式の確率コンボリューション <InlineMath math="W_A(t)" /> が、<InlineMath math="E\|W_A(t)\|^2 < \infty" /> となることを確かめ、<InlineMath math="t \to \infty" /> での極限を求めよ。また、2 次元の領域 <InlineMath math="(0, \pi)^2" /> では、固有値が <InlineMath math="|k|^2 = k_1^2 + k_2^2" />（<InlineMath math="k = (k_1, k_2)" />）となるため、同じ量が無限大になる理由を説明せよ。（Proposition 3.1-2、Example 3.1-5）</p>
                    <ExerciseSolution>
                        <p>1 次元では、第 <InlineMath math="k" /> 成分の分散が <InlineMath math="\dfrac{1 - e^{-2k^2t}}{2k^2} \le \dfrac{1}{2k^2}" /> で、和は有限である。<InlineMath math="t \to \infty" /> の極限は、<InlineMath math="\displaystyle\sum_{k=1}^\infty\dfrac{1}{2k^2} = \dfrac{\pi^2}{12} \approx 0.8225" /> である。</p>
                        <p>2 次元では、第 <InlineMath math="k" /> 成分の分散が <InlineMath math="\dfrac{1 - e^{-2|k|^2t}}{2|k|^2}" /> で、<InlineMath math="|k| \ge 1" /> について <InlineMath math="|k|^2t" /> が大きい成分では <InlineMath math="\dfrac{1}{2|k|^2}" /> に近い。格子点 <InlineMath math="k \in \mathbb{N}^2" /> で <InlineMath math="|k| \le R" /> を満たすものの個数は、<InlineMath math="R" /> が大きいとき <InlineMath math="\dfrac{\pi R^2}{4}" /> に近い。したがって、<InlineMath math="\displaystyle\sum\dfrac{1}{|k|^2}" /> は、<InlineMath math="\displaystyle\int^R\dfrac{1}{r^2}\cdot\dfrac{\pi r}{2}\,dr = \dfrac{\pi}{2}\ln R" /> と同じ速さで増え、<InlineMath math="R \to \infty" /> で発散する。したがって、<InlineMath math="E\|W_A(t)\|^2 = \infty" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="A = \partial_x^2" />（区間 <InlineMath math="(0, \pi)" /> のディリクレ・ラプラシアン）、<InlineMath math="q_k = 1" /> の円柱ウィーナー過程で駆動される加法的ノイズの熱方程式 <InlineMath math="dX = AX\,dt + dW" />、<InlineMath math="X(0) = 0" /> のマイルド解について、第 2 モード（<InlineMath math="k = 2" />）の係数の分散を、<InlineMath math="t = 0.5" /> で求めよ。（Definition 3.2-1、Example 3.2-2）</p>
                    <ExerciseSolution>
                        <p>第 <InlineMath math="k" /> モードの係数 <InlineMath math="x_k(t) = \langle X(t), e_k \rangle" /> は、<InlineMath math="dx_k = -k^2x_k\,dt + d\beta_k" /> を満たし、その分散は <InlineMath math="\dfrac{1 - e^{-2k^2t}}{2k^2}" /> である。<InlineMath math="k = 2" />、<InlineMath math="t = 0.5" /> では、次を得る。</p>
                        <BlockMath math="\frac{1 - e^{-4}}{8} \approx 0.1227" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>区間 <InlineMath math="(0, \pi)" /> のディリクレ・ラプラシアン <InlineMath math="A = \partial_x^2" /> と、固有値 <InlineMath math="q_k = k^{-a}" />（<InlineMath math="a \ge 0" />）の <InlineMath math="Q" />-ウィーナー過程 <InlineMath math="W" /> について、方程式 <InlineMath math="dX = AX\,dt + dW" /> の定常解 <InlineMath math="X" /> が <InlineMath math="D((-A)^\sigma)" /> に属する（<InlineMath math="E\|(-A)^\sigma X\|^2 < \infty" />）ための <InlineMath math="\sigma" /> の条件を求めよ。<InlineMath math="a = 2" /> の場合に、臨界の <InlineMath math="\sigma" /> を求め、<InlineMath math="X" /> が <InlineMath math="D(A)" /> に属するかを判定せよ。<InlineMath math="a = 5" /> では、定常状態での <InlineMath math="E\|AX\|^2" /> を求めよ。ただし、<InlineMath math="\zeta(3) \approx 1.2021" /> とする。（Example 3.3-4）</p>
                    <ExerciseSolution>
                        <p>定常解の第 <InlineMath math="k" /> 成分の分散は <InlineMath math="\dfrac{q_k}{2k^2}" /> なので、<InlineMath math="\displaystyle E\|(-A)^\sigma X\|^2 = \displaystyle\sum_kk^{4\sigma}\dfrac{k^{-a}}{2k^2} = \sum_k\dfrac{k^{4\sigma - 2 - a}}{2}" /> である。これが有限であることは、<InlineMath math="4\sigma - 2 - a < -1" />、すなわち <InlineMath math="\sigma < \dfrac{1 + a}{4}" /> と同値である。</p>
                        <p><InlineMath math="a = 2" /> では臨界の <InlineMath math="\sigma" /> が <InlineMath math="\dfrac34" /> である。<InlineMath math="D(A)" /> は <InlineMath math="\sigma = 1" /> に当たり、<InlineMath math="1 \ge \dfrac34" /> なので、<InlineMath math="X" /> は <InlineMath math="D(A)" /> に属さない。</p>
                        <p><InlineMath math="a = 5" /> では、<InlineMath math="\sigma = 1 < \dfrac{6}{4}" /> なので <InlineMath math="D(A)" /> に属し、<InlineMath math="\displaystyle E\|AX\|^2 = \displaystyle\sum_kk^4\cdot\dfrac{k^{-5}}{2k^2} = \dfrac12\sum_k\dfrac{1}{k^3} = \dfrac{\zeta(3)}{2} \approx 0.6010" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>確率微分方程式 <InlineMath math="dx = -\mu x\,dt + \sqrt q\,d\beta" />（<InlineMath math="\mu > 0" />、<InlineMath math="q > 0" />、<InlineMath math="x(0) = x_0" />）の解が <InlineMath math="\displaystyle x(t) = e^{-\mu t}x_0 + \sqrt q\displaystyle\int_0^te^{-\mu(t-s)}\,d\beta(s)" /> で与えられることを、<InlineMath math="y(t) = e^{\mu t}x(t)" /> に伊藤の公式（積の公式）を用いて確かめよ。（Definition 3.2-1、Example 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y(t) = e^{\mu t}x(t)" /> とおく。<InlineMath math="e^{\mu t}" /> は有界変動で確定的なので、積の公式から、次を得る。</p>
                        <BlockMath math="\begin{aligned} dy &= \mu e^{\mu t}x\,dt + e^{\mu t}\,dx \\ &= \mu e^{\mu t}x\,dt + e^{\mu t}\bigl(-\mu x\,dt + \sqrt q\,d\beta\bigr) = \sqrt q\,e^{\mu t}\,d\beta \end{aligned}" />
                        <p>積分すると、<InlineMath math="\displaystyle y(t) = x_0 + \sqrt q\displaystyle\int_0^te^{\mu s}\,d\beta(s)" /> である。両辺に <InlineMath math="e^{-\mu t}" /> をかけて、次を得る。</p>
                        <BlockMath math="x(t) = e^{-\mu t}x_0 + \sqrt q\int_0^te^{-\mu(t-s)}\,d\beta(s)" />
                        <p>これが問題の式である。逆に、この式が方程式を満たすことも、同じ計算を逆にたどって確かめられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>区間 <InlineMath math="(0, \pi)" /> のディリクレ・ラプラシアン <InlineMath math="A = \partial_x^2" /> と、固有値 <InlineMath math="q_k = k^{-2}" /> の <InlineMath math="Q" />-ウィーナー過程 <InlineMath math="W" /> について、方程式 <InlineMath math="dX = AX\,dt + dW" />、<InlineMath math="X(0) = 0" /> のマイルド解の、時刻 <InlineMath math="t = 1" /> での <InlineMath math="E\|X(1)\|^2" /> を、級数で表し、<InlineMath math="k = 1, 2" /> の 2 項で近似せよ。また、定常状態の値 <InlineMath math="\dfrac{\pi^4}{180} \approx 0.5412" /> との差を調べよ。（Theorem 3.2-1、Example 3.2-3）</p>
                    <ExerciseSolution>
                        <p>第 <InlineMath math="k" /> モードの分散は <InlineMath math="q_k\dfrac{1 - e^{-2k^2t}}{2k^2} = \dfrac{1 - e^{-2k^2t}}{2k^4}" /> なので、次を得る。</p>
                        <BlockMath math="E\|X(1)\|^2 = \sum_{k=1}^\infty\frac{1 - e^{-2k^2}}{2k^4}" />
                        <p><InlineMath math="k = 1" /> の項は <InlineMath math="\dfrac{1 - e^{-2}}{2} \approx 0.4323" />、<InlineMath math="k = 2" /> の項は <InlineMath math="\dfrac{1 - e^{-8}}{32} \approx 0.0312" /> である。2 項の和は <InlineMath math="0.4635" /> である。</p>
                        <p><InlineMath math="k \ge 3" /> の項は、各々 <InlineMath math="\dfrac{1}{2k^4}" /> 以下で、その和は <InlineMath math="\displaystyle\sum_{k \ge 3}\dfrac{1}{2k^4} = \dfrac12\Bigl(\dfrac{\pi^4}{90} - 1 - \dfrac1{16}\Bigr) \approx 0.0099" /> 以下である。実際、全体は <InlineMath math="0.4735" /> で、定常状態の値 <InlineMath math="0.5412" /> との差は約 <InlineMath math="0.0677" /> である。この差は、主に第 1 モードの <InlineMath math="\dfrac{e^{-2}}{2} \approx 0.0677" /> から生じる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>上の方程式 <InlineMath math="dX = AX\,dt + dW" /> で、初期値を <InlineMath math="X(0) = x = e_1" />（第 1 固有関数）とする。平均 <InlineMath math="E X(t) = S(t)x" /> のノルム <InlineMath math="\|EX(t)\|" /> が <InlineMath math="e^{-t}" /> に等しいことを示し、<InlineMath math="\|EX(t)\| \le 0.05" /> となる最小の <InlineMath math="t" /> を求めよ。（Theorem 3.2-1）</p>
                    <ExerciseSolution>
                        <p>確率積分の期待値は <InlineMath math="0" /> なので、<InlineMath math="EX(t) = S(t)e_1 = e^{-t}e_1" /> で、<InlineMath math="\|EX(t)\| = e^{-t}" /> である。</p>
                        <p><InlineMath math="e^{-t} \le 0.05" /> は、<InlineMath math="t \ge \ln20 \approx 2.996" /> と同値である。したがって、最小の <InlineMath math="t" /> は、<InlineMath math="\ln20 \approx 2.996" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>確率発展方程式 <InlineMath math="\displaystyle X(t) = x + \displaystyle\int_0^tAX(s)\,ds + W(t)" /> の強解（<InlineMath math="X(s) \in D(A)" /> で、積分が有限）は、弱解（任意の <InlineMath math="z \in D(A^*)" /> について <InlineMath math="\displaystyle \langle X(t), z \rangle = \langle x, z \rangle + \displaystyle\int_0^t\langle X(s), A^*z \rangle\,ds + \langle W(t), z \rangle" />）であることを証明せよ。（Proposition 3.3-1）</p>
                    <ExerciseSolution>
                        <p>強解の定義の式に、<InlineMath math="z \in D(A^*)" /> との内積をとる。内積は線形で、連続なので、積分と交換できる。</p>
                        <BlockMath math="\langle X(t), z \rangle = \langle x, z \rangle + \int_0^t\langle AX(s), z \rangle\,ds + \langle W(t), z \rangle" />
                        <p>ほとんどすべての <InlineMath math="s" /> で <InlineMath math="X(s) \in D(A)" /> で、<InlineMath math="z \in D(A^*)" /> なので、随伴作用素の定義により <InlineMath math="\langle AX(s), z \rangle = \langle X(s), A^*z \rangle" /> である。これを代入すると、弱解の式を得る。</p>
                        <p>弱解の定義で必要な、<InlineMath math="\displaystyle\int_0^t|\langle X(s), A^*z \rangle|\,ds < \infty" /> は、右辺の等式と、<InlineMath math="\displaystyle\int_0^t\|AX(s)\|\,ds < \infty" /> により従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>区間 <InlineMath math="(0, \pi)" /> のディリクレ・ラプラシアン <InlineMath math="A = \partial_x^2" /> と、<InlineMath math="q_k = 1" /> の円柱ウィーナー過程 <InlineMath math="W" /> について、<InlineMath math="dX = AX\,dt + dW" />、<InlineMath math="X(0) = 0" /> のマイルド解 <InlineMath math="X" /> は、<InlineMath math="t > 0" /> と <InlineMath math="\sigma \ge \dfrac14" /> のとき <InlineMath math="E\|(-A)^\sigma X(t)\|^2 = \infty" /> となり、<InlineMath math="\sigma < \dfrac14" /> のとき有限であることを証明せよ。（Proposition 3.1-2、Example 3.3-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle E\|(-A)^\sigma X(t)\|^2 = \displaystyle\sum_{k=1}^\infty k^{4\sigma}\cdot\dfrac{1 - e^{-2k^2t}}{2k^2}" /> である。</p>
                        <p><InlineMath math="\sigma < \dfrac14" /> のとき、各項は <InlineMath math="\dfrac{k^{4\sigma - 2}}{2}" /> 以下で、<InlineMath math="4\sigma - 2 < -1" /> なので、和は有限である。</p>
                        <p><InlineMath math="\sigma \ge \dfrac14" /> のとき、<InlineMath math="1 - e^{-2k^2t} \ge 1 - e^{-2t}" />（<InlineMath math="k \ge 1" />）なので、各項は <InlineMath math="\dfrac{1 - e^{-2t}}{2}k^{4\sigma - 2} \ge \dfrac{1 - e^{-2t}}{2}\cdot\dfrac1k" /> である。<InlineMath math="t > 0" /> で <InlineMath math="1 - e^{-2t} > 0" /> なので、調和級数の発散により、和は無限大である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>第 <InlineMath math="k" /> モードの係数 <InlineMath math="x_k" /> が、<InlineMath math="dx_k = -k^2x_k\,dt + \sqrt{q_k}\,d\beta_k" /> を満たす定常過程（<InlineMath math="t \in \mathbb{R}" /> で定義され、<InlineMath math="x_k(0) \sim N\bigl(0, \dfrac{q_k}{2k^2}\bigr)" />）であるとき、<InlineMath math="s \le t" /> について、<InlineMath math="\mathrm{Cov}\bigl(x_k(s), x_k(t)\bigr) = \dfrac{q_k}{2k^2}e^{-k^2(t-s)}" /> となることを証明せよ。（Theorem 3.2-1、Example 3.2-3）</p>
                    <ExerciseSolution>
                        <p>マイルド解の表示を、時刻 <InlineMath math="s" /> から出発する形で書くと、次を得る。</p>
                        <BlockMath math="\begin{aligned} &x_k(t) \\ &= e^{-k^2(t-s)}x_k(s) + \sqrt{q_k}\int_s^te^{-k^2(t-r)}\,d\beta_k(r) \end{aligned}" />
                        <p>右辺の第 2 項は、<InlineMath math="\mathcal{F}_s" /> と独立で、平均が <InlineMath math="0" /> である。<InlineMath math="x_k(s)" /> は <InlineMath math="\mathcal{F}_s" /> 可測で、平均が <InlineMath math="0" /> なので、<InlineMath math="\mathrm{Cov}\bigl(x_k(s), x_k(t)\bigr) = E[x_k(s)x_k(t)]" /> は、次のようになる。</p>
                        <BlockMath math="\begin{aligned} &E[x_k(s)x_k(t)] \\ &= e^{-k^2(t-s)}E\bigl[x_k(s)^2\bigr] + \sqrt{q_k}\,E[x_k(s)]\cdot0 \\ &= e^{-k^2(t-s)}\cdot\frac{q_k}{2k^2} \end{aligned}" />
                        <p>ここで、定常性により <InlineMath math="E\bigl[x_k(s)^2\bigr] = \dfrac{q_k}{2k^2}" /> を用いた。これで証明が終わる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
