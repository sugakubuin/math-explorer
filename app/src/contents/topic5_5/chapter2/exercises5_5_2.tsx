import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_5_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p><InlineMath math="H = \mathbb{R}^2" /> 上のウィーナー過程の共分散作用素を <InlineMath math="Q = \mathrm{diag}(1, \tfrac14)" /> とする。<InlineMath math="H" /> 上の線形作用素 <InlineMath math="\Phi" /> について、ヒルベルト＝シュミットのノルム <InlineMath math="\|\Phi\|_{L_2^0} = \|\Phi Q^{1/2}\|_{HS}" /> の定義を述べよ。また、<InlineMath math="\Phi = \begin{pmatrix}1 & 2 \\ 0 & 1\end{pmatrix}" /> のとき、<InlineMath math="\|\Phi\|_{L_2^0}^2" /> を求めよ。（Definition 2.1-1、Example 2.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \|\Phi\|_{L_2^0}^2 = \|\Phi Q^{1/2}\|_{HS}^2 = \displaystyle\sum_k\|\Phi Q^{1/2}e_k\|^2" />（<InlineMath math="(e_k)" /> は正規直交基底）である。<InlineMath math="Qe_k = q_ke_k" /> とすると、これは <InlineMath math="\displaystyle\sum_kq_k\|\Phi e_k\|^2" /> に等しい。</p>
                        <p>ここでは <InlineMath math="q_1 = 1" />、<InlineMath math="q_2 = \dfrac14" /> で、<InlineMath math="\Phi e_1 = (1, 0)^T" />、<InlineMath math="\Phi e_2 = (2, 1)^T" /> である。したがって、次を得る。</p>
                        <BlockMath math="\|\Phi\|_{L_2^0}^2 = 1\cdot1 + \frac14\cdot5 = \frac94 = 2.25" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="Q" />-ウィーナー過程 <InlineMath math="W" /> と、<InlineMath math="H" /> 上の有界作用素 <InlineMath math="\Phi" />（確定的で時間によらない）に対する確率積分の等長性 <InlineMath math="\displaystyle E\Bigl\|\displaystyle\int_0^t\Phi\,dW\Bigr\|^2 = t\|\Phi\|_{L_2^0}^2" /> を述べよ。これを用いて、<InlineMath math="H = \mathbb{R}^2" />、<InlineMath math="Q = \mathrm{diag}(1, \tfrac14)" />、<InlineMath math="\Phi = I" />（単位行列）、<InlineMath math="t = 3" /> のとき、<InlineMath math="E\|W(3)\|^2" /> を求めよ。（Proposition 2.1-1、Theorem 2.2-1）</p>
                    <ExerciseSolution>
                        <p>等長性は、上の式のとおりで、一般には、予測可能な <InlineMath math="\Phi" /> について <InlineMath math="\displaystyle E\Bigl\|\displaystyle\int_0^t\Phi\,dW\Bigr\|^2 = E\displaystyle\int_0^t\|\Phi(s)\|_{L_2^0}^2\,ds" /> である。</p>
                        <p><InlineMath math="\Phi = I" /> では、<InlineMath math="\displaystyle \|I\|_{L_2^0}^2 = \displaystyle\sum_kq_k = \mathrm{Tr}\,Q = \dfrac54" /> である。したがって、<InlineMath math="E\|W(3)\|^2 = 3\cdot\dfrac54 = 3.75" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="H" /> 値の確率過程 <InlineMath math="\displaystyle X(t) = x + \displaystyle\int_0^t\Phi(s)\,dW(s)" /> に対する、<InlineMath math="\|X\|^2" /> の伊藤の公式を述べよ。これを用いて、<InlineMath math="X = W" />（<InlineMath math="x = 0" />、<InlineMath math="\Phi = I" />）、<InlineMath math="Q" /> の固有値が <InlineMath math="q_k = k^{-2}" /> のとき、<InlineMath math="E\|W(2)\|^2" /> を求めよ。（Theorem 2.3-1、Example 2.3-2）</p>
                    <ExerciseSolution>
                        <p>伊藤の公式は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} &\|X(t)\|^2 \\ &= \|x\|^2 + 2\int_0^t\langle X(s), \Phi(s)\,dW(s) \rangle \\ &\quad + \int_0^t\|\Phi(s)\|_{L_2^0}^2\,ds \end{aligned}" />
                        <p>右辺の確率積分は、期待値が <InlineMath math="0" /> である（マルチンゲール）。<InlineMath math="X = W" />、<InlineMath math="\Phi = I" /> では、<InlineMath math="E\|W(t)\|^2 = t\,\mathrm{Tr}\,Q" /> である。<InlineMath math="q_k = k^{-2}" /> では、<InlineMath math="\mathrm{Tr}\,Q = \dfrac{\pi^2}{6}" /> なので、<InlineMath math="E\|W(2)\|^2 = \dfrac{\pi^2}{3} \approx 3.290" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="W" /> を、固有値が <InlineMath math="q_k = k^{-2}" /> の <InlineMath math="Q" />-ウィーナー過程とする。伊藤の公式により、<InlineMath math="\displaystyle \|W(t)\|^2 - t\,\mathrm{Tr}\,Q = 2\displaystyle\int_0^t\langle W(s), dW(s) \rangle" /> と書ける。この右辺の確率積分の分散を、等長性を用いて計算し、<InlineMath math="\mathrm{Var}\bigl(\|W(t)\|^2\bigr) = 2t^2\,\mathrm{Tr}(Q^2)" /> を導け。<InlineMath math="t = 1" /> の値も求めよ。ただし、<InlineMath math="\|\langle W(s), \cdot \rangle\|_{L_2^0}^2 = \langle QW(s), W(s) \rangle" /> および <InlineMath math="E\langle QW(s), W(s) \rangle = s\,\mathrm{Tr}(Q^2)" /> を用いてよい。（Theorem 2.3-1、Example 2.3-2）</p>
                    <ExerciseSolution>
                        <p>確率積分 <InlineMath math="\displaystyle M_t = 2\displaystyle\int_0^t\langle W(s), dW(s) \rangle" /> の被積分関数 <InlineMath math="\Phi(s) = 2\langle W(s), \cdot \rangle" /> は、<InlineMath math="H" /> から <InlineMath math="\mathbb{R}" /> への作用素で、<InlineMath math="\|\Phi(s)\|_{L_2^0}^2 = 4\langle QW(s), W(s) \rangle" /> である。等長性により、次を得る。</p>
                        <BlockMath math="\begin{aligned} E M_t^2 &= 4\int_0^tE\langle QW(s), W(s) \rangle\,ds \\ &= 4\int_0^ts\,\mathrm{Tr}(Q^2)\,ds = 2t^2\,\mathrm{Tr}(Q^2) \end{aligned}" />
                        <p><InlineMath math="E M_t = 0" /> なので、これが <InlineMath math="\|W(t)\|^2" /> の分散である。<InlineMath math="q_k = k^{-2}" /> では、<InlineMath math="\mathrm{Tr}(Q^2) = \displaystyle\sum k^{-4} = \dfrac{\pi^4}{90}" /> なので、<InlineMath math="t = 1" /> で <InlineMath math="2\cdot\dfrac{\pi^4}{90} \approx 2.165" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>区間 <InlineMath math="(0, \pi)" /> のディリクレ・ラプラシアン <InlineMath math="A = \partial_x^2" /> が生成する熱半群を <InlineMath math="S(t)" />（固有値 <InlineMath math="e^{-k^2t}" />）とし、<InlineMath math="W" /> を固有値 <InlineMath math="q_k = 1" /> の円柱ウィーナー過程とする。確率コンボリューション <InlineMath math="\displaystyle W_A(t) = \displaystyle\int_0^tS(t - s)\,dW(s)" /> の第 <InlineMath math="k" /> 成分の分散を求め、<InlineMath math="t = 0.5" />、<InlineMath math="k = 1" /> の値を計算せよ。さらに、<InlineMath math="t \to \infty" /> での <InlineMath math="E\|W_A(t)\|^2" /> の極限を求めよ。（Definition 2.4-1、Example 2.4-1）</p>
                    <ExerciseSolution>
                        <p>第 <InlineMath math="k" /> 成分は <InlineMath math="\displaystyle\int_0^te^{-k^2(t-s)}\,d\beta_k(s)" /> で、伊藤の等長性により、その分散は次のとおりである。</p>
                        <BlockMath math="\int_0^te^{-2k^2(t-s)}\,ds = \frac{1 - e^{-2k^2t}}{2k^2}" />
                        <p><InlineMath math="t = 0.5" />、<InlineMath math="k = 1" /> では、<InlineMath math="\dfrac{1 - e^{-1}}{2} \approx 0.3161" /> である。</p>
                        <p>各成分の分散は <InlineMath math="\dfrac{1}{2k^2}" /> 以下で、<InlineMath math="t \to \infty" /> で <InlineMath math="\dfrac{1}{2k^2}" /> に収束する。したがって、単調収束定理により、次を得る。</p>
                        <BlockMath math="\begin{aligned} \lim_{t \to \infty}E\|W_A(t)\|^2 &= \sum_{k=1}^\infty\frac{1}{2k^2} \\ &= \frac{\pi^2}{12} \approx 0.8225 \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>1 次元のブラウン運動 <InlineMath math="B" /> と定数 <InlineMath math="\sigma > 0" /> に対し、<InlineMath math="X(t) = \sigma B(t)" /> とする。伊藤の公式を <InlineMath math="f(x) = x^4" /> に適用して、<InlineMath math="EX(t)^4 = 3\sigma^4t^2" /> を導け。<InlineMath math="\sigma = 1" />、<InlineMath math="t = 2" /> の値も求めよ。（Theorem 2.3-1、Example 2.3-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = x^4" /> では、<InlineMath math="f' = 4x^3" />、<InlineMath math="f'' = 12x^2" /> である。<InlineMath math="dX = \sigma\,dB" /> に伊藤の公式を使うと、次を得る。</p>
                        <BlockMath math="X(t)^4 = \int_0^t4X^3\sigma\,dB + \frac12\int_0^t12X^2\sigma^2\,ds" />
                        <p>確率積分の期待値は <InlineMath math="0" /> である（<InlineMath math="X^3" /> が適切に可積分なため）。<InlineMath math="EX(s)^2 = \sigma^2s" /> なので、次を得る。</p>
                        <BlockMath math="EX(t)^4 = 6\sigma^2\int_0^t\sigma^2s\,ds = 3\sigma^4t^2" />
                        <p><InlineMath math="\sigma = 1" />、<InlineMath math="t = 2" /> では、<InlineMath math="3\cdot4 = 12" /> である。これは、正規分布 <InlineMath math="N(0, 2)" /> の 4 次モーメント <InlineMath math="3\cdot2^2 = 12" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="H = \mathbb{R}^2" />、<InlineMath math="Q = \mathrm{diag}(1, \tfrac14)" /> とし、被積分関数を <InlineMath math="\Phi(s) = s\,I" />（<InlineMath math="0 \le s \le 1" />）とする。確率積分 <InlineMath math="\displaystyle\int_0^1s\,dW(s)" /> の分布が、平均 <InlineMath math="0" />、共分散行列 <InlineMath math="\dfrac13Q" /> のガウス分布であることを示し、<InlineMath math="\displaystyle E\Bigl\|\displaystyle\int_0^1s\,dW(s)\Bigr\|^2" /> の値を求めよ。（Proposition 2.1-1、Theorem 2.2-1）</p>
                    <ExerciseSolution>
                        <p>第 <InlineMath math="k" /> 成分は <InlineMath math="\displaystyle \sqrt{q_k}\displaystyle\int_0^1s\,d\beta_k(s)" /> である。確定的な被積分関数の伊藤積分は、平均 <InlineMath math="0" /> で分散 <InlineMath math="\displaystyle q_k\displaystyle\int_0^1s^2\,ds = \dfrac{q_k}{3}" /> の正規分布に従う。成分は独立なので、共分散行列は <InlineMath math="\dfrac13Q" /> である。</p>
                        <p>したがって、<InlineMath math="\displaystyle E\Bigl\|\displaystyle\int_0^1s\,dW(s)\Bigr\|^2 = \dfrac13\mathrm{Tr}\,Q = \dfrac13\cdot\dfrac54 = \dfrac{5}{12} \approx 0.4167" /> である。これは、等長性 <InlineMath math="\displaystyle\int_0^1s^2\|I\|_{L_2^0}^2\,ds" /> による値と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="W" /> を <InlineMath math="Q" />-ウィーナー過程とし、<InlineMath math="0 \le a < b" />、有界な線形作用素 <InlineMath math="\Phi_0" /> とする。<InlineMath math="\Phi_0" /> が <InlineMath math="\mathcal{F}_a" /> に関して可測で、<InlineMath math="E\|\Phi_0\|_{L_2^0}^2 < \infty" /> を満たす有界な確率変数であるとき、<InlineMath math="\displaystyle\int_a^b\Phi_0\,dW = \Phi_0\bigl(W(b) - W(a)\bigr)" /> について、次を証明せよ。</p>
                    <BlockMath math="\begin{aligned} &E\bigl\|\Phi_0\bigl(W(b) - W(a)\bigr)\bigr\|^2 \\ &= (b - a)\,E\|\Phi_0\|_{L_2^0}^2 \end{aligned}" />
                    <p>（Proposition 2.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \Delta = W(b) - W(a) = \displaystyle\sum_k\sqrt{q_k}\,\Delta\beta_ke_k" />（<InlineMath math="\Delta\beta_k = \beta_k(b) - \beta_k(a)" />）とおく。<InlineMath math="\Delta\beta_k" /> は <InlineMath math="\mathcal{F}_a" /> と独立で、<InlineMath math="N(0, b - a)" /> に従い、互いに独立である。</p>
                        <p><InlineMath math="\displaystyle \|\Phi_0\Delta\|^2 = \displaystyle\sum_{j,k}\sqrt{q_jq_k}\,\Delta\beta_j\Delta\beta_k\langle\Phi_0e_j, \Phi_0e_k \rangle" /> である。<InlineMath math="\mathcal{F}_a" /> で条件付き期待値をとると、<InlineMath math="\Phi_0" /> は <InlineMath math="\mathcal{F}_a" /> 可測で、<InlineMath math="\Delta\beta_j\Delta\beta_k" /> は <InlineMath math="\mathcal{F}_a" /> と独立なので、<InlineMath math="j \ne k" /> の項は <InlineMath math="E[\Delta\beta_j\Delta\beta_k] = 0" /> により消える。<InlineMath math="j = k" /> の項は <InlineMath math="E[(\Delta\beta_k)^2] = b - a" /> である。</p>
                        <p>したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned} E\bigl[\|\Phi_0\Delta\|^2 \mid \mathcal{F}_a\bigr] &= (b - a)\sum_kq_k\|\Phi_0e_k\|^2 \\ &= (b - a)\|\Phi_0\|_{L_2^0}^2 \end{aligned}" />
                        <p>両辺の期待値をとると、結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="\Phi : [0, T] \to L(H)" /> を確定的な有界関数で、各 <InlineMath math="s" /> で <InlineMath math="\Phi(s)" /> が有限個の区間上の定数（階段関数）であるものとする。このとき、<InlineMath math="\displaystyle\int_0^T\Phi\,dW" /> が、平均 <InlineMath math="0" />、共分散作用素 <InlineMath math="\displaystyle\int_0^T\Phi(s)Q\Phi(s)^*\,ds" /> のガウス分布に従うことを証明せよ。（Theorem 2.2-1、Proposition 2.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \Phi = \displaystyle\sum_{i=1}^n\Phi_i1_{(t_{i-1}, t_i]}" />（<InlineMath math="\Phi_i" /> は確定的な有界作用素）とすると、<InlineMath math="\displaystyle\int_0^T\Phi\,dW = \sum_{i=1}^n\Phi_i\bigl(W(t_i) - W(t_{i-1})\bigr)" /> である。</p>
                        <p>増分 <InlineMath math="W(t_i) - W(t_{i-1})" /> は互いに独立で、<InlineMath math="N\bigl(0, (t_i - t_{i-1})Q\bigr)" /> に従う。有界作用素による線形変換 <InlineMath math="\Phi_i" /> はガウス性を保ち、<InlineMath math="\Phi_i\Delta_i" /> は <InlineMath math="N\bigl(0, (t_i - t_{i-1})\Phi_iQ\Phi_i^*\bigr)" /> に従う。実際、任意の <InlineMath math="h" /> について、<InlineMath math="\langle\Phi_i\Delta_i, h \rangle = \langle\Delta_i, \Phi_i^*h \rangle" /> の特性関数は、<InlineMath math="\exp\bigl(-\tfrac12(t_i - t_{i-1})\langle Q\Phi_i^*h, \Phi_i^*h \rangle\bigr)" /> である。</p>
                        <p>独立な中心化ガウス変数の和は、中心化ガウスで、共分散が和になる。したがって、積分の特性関数は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} &\exp\Bigl(-\frac12\sum_i(t_i - t_{i-1})\langle\Phi_iQ\Phi_i^*h, h \rangle\Bigr) \\ &= \exp\Bigl(-\frac12\Bigl\langle\int_0^T\Phi Q\Phi^*\,ds\;h, h\Bigr\rangle\Bigr) \end{aligned}" />
                        <p>これは、共分散作用素 <InlineMath math="\displaystyle\int_0^T\Phi(s)Q\Phi(s)^*\,ds" /> のガウス測度の特性関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="A = \partial_x^2" />（区間 <InlineMath math="(0, \pi)" /> のディリクレ・ラプラシアン）が生成する熱半群を <InlineMath math="S(t)" /> とし、<InlineMath math="W" /> を、<InlineMath math="Qe_k = q_ke_k" /> の <InlineMath math="Q" />-ウィーナー過程（<InlineMath math="\mathrm{Tr}\,Q = \displaystyle\sum q_k < \infty" />）とする。確率コンボリューション <InlineMath math="\displaystyle W_A(t) = \displaystyle\int_0^tS(t - s)\,dW(s)" /> について、次を証明せよ。</p>
                    <BlockMath math="\begin{aligned} E\|W_A(t)\|^2 &= \sum_{k=1}^\infty q_k\frac{1 - e^{-2k^2t}}{2k^2} \\ &\le \min\Bigl(t\,\mathrm{Tr}\,Q,\ \sum_k\frac{q_k}{2k^2}\Bigr) \end{aligned}" />
                    <p>（Definition 2.4-1、Theorem 2.4-1）</p>
                    <ExerciseSolution>
                        <p>第 <InlineMath math="k" /> 成分は <InlineMath math="\displaystyle \sqrt{q_k}\displaystyle\int_0^te^{-k^2(t-s)}\,d\beta_k(s)" /> で、伊藤の等長性により、その 2 乗の期待値は <InlineMath math="\displaystyle q_k\displaystyle\int_0^te^{-2k^2r}\,dr = q_k\dfrac{1 - e^{-2k^2t}}{2k^2}" /> である。成分は直交するので、和をとって、前半の等式を得る。</p>
                        <p>不等式 <InlineMath math="1 - e^{-y} \le \min(1, y)" />（<InlineMath math="y \ge 0" />）を <InlineMath math="y = 2k^2t" /> に使う。<InlineMath math="1 - e^{-y} \le 1" /> より、各項が <InlineMath math="\dfrac{q_k}{2k^2}" /> 以下で、和は <InlineMath math="\displaystyle\sum_k\dfrac{q_k}{2k^2}" /> 以下である。<InlineMath math="1 - e^{-y} \le y" /> より、各項が <InlineMath math="q_k\dfrac{2k^2t}{2k^2} = q_kt" /> 以下で、和は <InlineMath math="t\,\mathrm{Tr}\,Q" /> 以下である。</p>
                        <p>2 つの上界のうち小さい方でも成り立つので、証明が終わる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
