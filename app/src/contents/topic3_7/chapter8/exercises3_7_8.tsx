import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_7_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>ボレル＝カンテリの第 1 補題と第 2 補題を述べよ。また、次の各場合に、事象 <InlineMath math="A_n" /> が無限回起こる確率を求めよ。(1) <InlineMath math="P(A_n) = 2^{-n}" />（依存関係は任意）。(2) <InlineMath math="A_n" /> は相互独立で <InlineMath math="P(A_n) = 1/(2n)" />。</p>
                    <ExerciseSolution>
                        <p>第 1 補題：<InlineMath math="\displaystyle \sum_n P(A_n) < \infty" /> なら <InlineMath math="\displaystyle P(\limsup_n A_n) = 0" />（Lemma 8.1-1）。第 2 補題：<InlineMath math="A_n" /> が相互独立で <InlineMath math="\displaystyle \sum_n P(A_n) = \infty" /> なら <InlineMath math="\displaystyle P(\limsup_n A_n) = 1" />（Lemma 8.1-2）。</p>
                        <p>(1) <InlineMath math="\displaystyle \sum_n 2^{-n} = 1 < \infty" /> なので、第 1 補題より確率は 0 である。</p>
                        <p>(2) <InlineMath math="\displaystyle \sum_n 1/(2n) = \infty" /> で独立なので、第 2 補題より確率は 1 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>公正なサイコロを独立に <InlineMath math="n" /> 回投げ、目の平均を <InlineMath math="\bar{X}_n" /> とする。チェビシェフの不等式を用いて、<InlineMath math="P(|\bar{X}_n - 3.5| \ge 0.1) \le 0.01" /> を保証するのに十分な <InlineMath math="n" /> を求めよ。ただし目の分散は <InlineMath math="35/12" /> である。</p>
                    <ExerciseSolution>
                        <p>Theorem 8.2-1 の評価（<InlineMath math="C = 35/12" />）より</p>
                        <BlockMath math="P(|\bar{X}_n - 3.5| \ge 0.1) \le \frac{35/12}{n \cdot 0.1^2} = \frac{875}{3n}" />
                        <p>である。これが 0.01 以下となるのは <InlineMath math="n \ge 87500/3 \approx 29166.7" /> のときなので、<InlineMath math="n \ge 29167" /> で十分である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p><InlineMath math="\displaystyle \int_0^1 x^2\,dx" /> を、<InlineMath math="U(0, 1)" /> の i.i.d. 列 <InlineMath math="U_1, \ldots, U_n" /> を用いたモンテカルロ推定量 <InlineMath math="\displaystyle \hat{I}_n = \frac{1}{n}\sum_{i=1}^n U_i^2" /> で推定する。<InlineMath math="\hat{I}_n" /> の期待値と分散を求め、<InlineMath math="n = 100" /> のときの標準偏差を計算せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 8.5-1 より <InlineMath math="\displaystyle E[\hat{I}_n] = \int_0^1 x^2\,dx = 1/3" /> である。<InlineMath math="f(x) = x^2" /> について</p>
                        <BlockMath math="\sigma_f^2 = \int_0^1 x^4\,dx - \Big(\frac{1}{3}\Big)^2 = \frac{1}{5} - \frac{1}{9} = \frac{4}{45}" />
                        <p>なので <InlineMath math="\mathrm{Var}(\hat{I}_n) = 4/(45n)" /> である。<InlineMath math="n = 100" /> では分散は約 <InlineMath math="0.000889" />、標準偏差は約 <InlineMath math="0.0298" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="U_1, U_2, \ldots" /> を <InlineMath math="U(0, 1)" /> の i.i.d. 列とし、<InlineMath math="m_n = \min(U_1, \ldots, U_n)" /> とする。ボレル＝カンテリの第 1 補題を用いて <InlineMath math="m_n \to 0" /> a.s. を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < \varepsilon < 1" /> とする。独立性より <InlineMath math="P(m_n > \varepsilon) = (1 - \varepsilon)^n" /> であり、<InlineMath math="\displaystyle \sum_n (1 - \varepsilon)^n < \infty" /> である。第 1 補題より、ほとんど確実に <InlineMath math="m_n > \varepsilon" /> は有限回しか起こらない。<InlineMath math="m_n" /> は非負なので、ほとんど確実に <InlineMath math="\displaystyle \limsup_n m_n \le \varepsilon" /> である。<InlineMath math="\varepsilon = 1/k" />（<InlineMath math="k = 2, 3, \ldots" />）について共通部分をとれば、<InlineMath math="m_n \to 0" /> a.s. である。（<InlineMath math="m_n" /> は単調非増加なので、確率収束からも直接わかる。）</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="X_1, X_2, \ldots" /> を <InlineMath math="\mathcal{N}(0, 1)" /> の i.i.d. 列とする。<InlineMath math="x > 0" /> で成り立つ不等式</p>
                    <BlockMath math="\Big(\frac{1}{x} - \frac{1}{x^3}\Big)\phi(x) \le P(X_1 > x) \le \frac{\phi(x)}{x}" />
                    <p>（<InlineMath math="\phi(x) = e^{-x^2/2}/\sqrt{2\pi}" />）を用いて、<InlineMath math="\displaystyle \limsup_n X_n/\sqrt{2\log n} = 1" /> a.s. を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a_n = \sqrt{2\log n}" />（<InlineMath math="n \ge 3" />）とおく。<InlineMath math="c > 0" /> について <InlineMath math="\phi(ca_n) = n^{-c^2}/\sqrt{2\pi}" /> である。</p>
                        <p>上からの評価：<InlineMath math="c > 1" /> なら、<InlineMath math="ca_n \ge 1" /> のとき <InlineMath math="P(X_n > ca_n) \le \phi(ca_n) \le n^{-c^2}" /> で、これは総和可能である。第 1 補題より <InlineMath math="\displaystyle \limsup_n X_n/a_n \le c" /> a.s. であり、<InlineMath math="c = 1 + 1/k" /> について共通部分をとって <InlineMath math="\le 1" /> を得る。</p>
                        <p>下からの評価：<InlineMath math="c = 1" /> とすると、<InlineMath math="a_n \to \infty" /> なので十分大きい <InlineMath math="n" /> で <InlineMath math="1/a_n - 1/a_n^3 \ge 1/(2a_n)" /> であり</p>
                        <BlockMath math="P(X_n > a_n) \ge \frac{1}{2a_n} \cdot \frac{1}{\sqrt{2\pi}\,n} = \frac{1}{4\sqrt{\pi}\,n\sqrt{\log n}}" />
                        <p>となる。<InlineMath math="\displaystyle \int^\infty \frac{dx}{x\sqrt{\log x}} = \infty" /> なので和は発散し、事象 <InlineMath math="\{X_n > a_n\}" /> は相互独立なので、第 2 補題より <InlineMath math="\displaystyle \limsup_n X_n/a_n \ge 1" /> a.s. である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p><InlineMath math="f(x) = x^2" /> のベルンシュタイン多項式 <InlineMath math="B_nf(x) = E[(S_n/n)^2]" />（<InlineMath math="S_n \sim \mathrm{Bin}(n, x)" />）を求め、<InlineMath math="\displaystyle \sup_{0 \le x \le 1}|B_nf(x) - f(x)|" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E[S_n/n] = x" />、<InlineMath math="\mathrm{Var}(S_n/n) = x(1 - x)/n" /> なので</p>
                        <BlockMath math="B_nf(x) = \mathrm{Var}(S_n/n) + (E[S_n/n])^2 = x^2 + \frac{x(1 - x)}{n}" />
                        <p>である。よって <InlineMath math="|B_nf(x) - f(x)| = x(1 - x)/n" /> で、その最大値は <InlineMath math="x = 1/2" /> での <InlineMath math="1/(4n)" /> である。Proposition 8.2-1 のとおり一様に 0 に収束し、その速さは <InlineMath math="1/n" /> の程度である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="X_1, X_2, \ldots" /> を i.i.d. で <InlineMath math="E[X_1^2] < \infty" />、<InlineMath math="\sigma^2 = \mathrm{Var}(X_1)" /> とする。標本分散 <InlineMath math="\displaystyle V_n = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X}_n)^2" /> が <InlineMath math="\sigma^2" /> に概収束することを示せ。</p>
                    <ExerciseSolution>
                        <p>展開すると <InlineMath math="\displaystyle V_n = \frac{1}{n}\sum_{i=1}^n X_i^2 - \bar{X}_n^2" /> である。<InlineMath math="X_i^2" /> は可積分な i.i.d. 列なので、強大数の法則（Theorem 8.3-2）より <InlineMath math="\frac{1}{n}\sum X_i^2 \to E[X_1^2]" /> a.s. である。また <InlineMath math="\bar{X}_n \to E[X_1]" /> a.s. である。2 つの確率 1 の事象の共通部分の上で、実数列の極限の性質より</p>
                        <BlockMath math="V_n \to E[X_1^2] - (E[X_1])^2 = \sigma^2" />
                        <p>となる。よって <InlineMath math="V_n \to \sigma^2" /> a.s. である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="8" number={8}>
                    <p>独立な <InlineMath math="X_n" /> が、確率 <InlineMath math="1/n^2" /> で <InlineMath math="n" />、確率 <InlineMath math="1 - 1/n^2" /> で <InlineMath math="0" /> をとるとする。<InlineMath math="\displaystyle \sum X_n" /> は概収束するか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c = 1" /> とする。<InlineMath math="n \geq 2" /> で <InlineMath math="P(|X_n| > 1) = 1/n^2" /> の和は収束する。<InlineMath math="Y_n = X_n 1_{\{|X_n| \leq 1\}}" /> は <InlineMath math="n \geq 2" /> で <InlineMath math="0" /> なので、<InlineMath math="E[Y_n]" />、<InlineMath math="V(Y_n)" /> の級数も収束する。</p>
                        <p>Theorem 8.4-3 より、<InlineMath math="\displaystyle \sum X_n" /> は概収束する。なお <InlineMath math="E[X_n] = 1/n" /> の和は発散する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="X_1, X_2, \ldots" /> を i.i.d. で <InlineMath math="E|X_1| < \infty" /> とする。<InlineMath math="\displaystyle \frac{1}{n}\max_{1 \le k \le n}|X_k| \to 0" /> a.s. を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="P(|X_1| > t)" /> は単調非増加なので、裾の公式（Theorem 3.1-2）より</p>
                        <BlockMath math="\begin{aligned} \sum_{n=1}^\infty P(|X_n| > \varepsilon n) &= \sum_{n=1}^\infty P\Big(\frac{|X_1|}{\varepsilon} > n\Big) \\ &\le \frac{E|X_1|}{\varepsilon} < \infty \end{aligned}" />
                        <p>である。第 1 補題より、ほとんどすべての <InlineMath math="\omega" /> について、ある <InlineMath math="N(\omega)" /> があって <InlineMath math="n > N(\omega)" /> なら <InlineMath math="|X_n(\omega)| \le \varepsilon n" /> となる。このような <InlineMath math="\omega" /> を固定し、<InlineMath math="\displaystyle C(\omega) = \max_{k \le N(\omega)}|X_k(\omega)|" /> とおくと、<InlineMath math="n > N(\omega)" /> で</p>
                        <BlockMath math="\frac{1}{n}\max_{k \le n}|X_k(\omega)| \le \frac{1}{n}\max\big(C(\omega),\ \varepsilon n\big) \le \frac{C(\omega)}{n} + \varepsilon" />
                        <p>である。よって上極限は <InlineMath math="\varepsilon" /> 以下であり、<InlineMath math="\varepsilon = 1/k" /> について確率 1 の事象の共通部分をとれば主張が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p>2 乗可積分な確率変数 <InlineMath math="X_1, X_2, \ldots" /> が対ごとに無相関で、<InlineMath math="E[X_i] = \mu" />、<InlineMath math="\mathrm{Var}(X_i) \le C" /> を満たすとする。<InlineMath math="\bar{X}_n \to \mu" /> a.s. であることを、次の手順で示せ（ライヒマンの強大数の法則）。(1) <InlineMath math="\bar{X}_{m^2} \to \mu" /> a.s.。(2) <InlineMath math="m^2 \le k < (m+1)^2" /> での変動を評価する。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y_i = X_i - \mu" />、<InlineMath math="T_n = Y_1 + \cdots + Y_n" /> とおく。示すべきことは <InlineMath math="T_n/n \to 0" /> a.s. である。</p>
                        <p>(1) 無相関性より <InlineMath math="E[T_n^2] \le nC" /> なので、チェビシェフの不等式より</p>
                        <BlockMath math="\sum_{m=1}^\infty P(|T_{m^2}| > \varepsilon m^2) \le \sum_{m=1}^\infty \frac{m^2C}{\varepsilon^2m^4} < \infty" />
                        <p>であり、Theorem 6.1-2 より <InlineMath math="T_{m^2}/m^2 \to 0" /> a.s. である。</p>
                        <p className="mt-4">(2) <InlineMath math="\displaystyle D_m = \max_{m^2 \le k < (m+1)^2}|T_k - T_{m^2}|" /> とおくと、<InlineMath math="\displaystyle D_m \le \sum_{j = m^2 + 1}^{(m+1)^2 - 1}|Y_j|" /> で、右辺の項数は <InlineMath math="2m" /> である。コーシー＝シュワルツの不等式より</p>
                        <BlockMath math="E[D_m^2] \le 2m\sum_{j}E[Y_j^2] \le 2m \cdot 2m \cdot C = 4m^2C" />
                        <p>なので、<InlineMath math="P(D_m > \varepsilon m^2) \le 4C/(\varepsilon^2m^2)" /> は総和可能であり、<InlineMath math="D_m/m^2 \to 0" /> a.s. である。<InlineMath math="m^2 \le k < (m+1)^2" /> なら</p>
                        <BlockMath math="\frac{|T_k|}{k} \le \frac{|T_{m^2}| + D_m}{m^2}" />
                        <p>であり、<InlineMath math="k \to \infty" /> のとき <InlineMath math="m \to \infty" /> なので、(1) と合わせて <InlineMath math="T_k/k \to 0" /> a.s. である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={11}>
                    <p><InlineMath math="X_1, X_2, \ldots" /> を i.i.d. で <InlineMath math="E|X_1| < \infty" />、<InlineMath math="\mu = E[X_1]" /> とする。<InlineMath math="E|\bar{X}_n - \mu| \to 0" />（<InlineMath math="L^1" /> 収束）を示せ。ただし、ヒンチンの大数の法則とヴィタリの収束定理（Theorem 6.3-2）を用いてよい。</p>
                    <ExerciseSolution>
                        <p>ヒンチンの大数の法則より <InlineMath math="\bar{X}_n \xrightarrow{P} \mu" /> なので、ヴィタリの収束定理より <InlineMath math="\{\bar{X}_n\}" /> が一様可積分であることを示せばよい。</p>
                        <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="E[|X_1| 1_{\{|X_1| > M\}}] < \varepsilon/2" /> となる <InlineMath math="M" /> をとり、<InlineMath math="\delta = \varepsilon/(2M)" /> とおく。<InlineMath math="X_i" /> は <InlineMath math="X_1" /> と同じ分布をもつので、<InlineMath math="P(A) < \delta" /> となる任意の事象 <InlineMath math="A" /> と任意の <InlineMath math="i" /> について</p>
                        <BlockMath math="E[|X_i| 1_A] \le M\,P(A) + E[|X_i| 1_{\{|X_i| > M\}}] < \varepsilon" />
                        <p>である。よって <InlineMath math="\displaystyle E[|\bar{X}_n| 1_A] \le \frac{1}{n}\sum_{i=1}^n E[|X_i| 1_A] < \varepsilon" /> がすべての <InlineMath math="n" /> で成り立つ。</p>
                        <p>一方、マルコフの不等式より <InlineMath math="P(|\bar{X}_n| > K) \le E|\bar{X}_n|/K \le E|X_1|/K" /> なので、<InlineMath math="K > E|X_1|/\delta" /> なら <InlineMath math="P(|\bar{X}_n| > K) < \delta" /> がすべての <InlineMath math="n" /> で成り立つ。上の評価で <InlineMath math="A = \{|\bar{X}_n| > K\}" /> とすると</p>
                        <BlockMath math="\sup_n E\big[|\bar{X}_n| 1_{\{|\bar{X}_n| > K\}}\big] \le \varepsilon" />
                        <p>となり、<InlineMath math="\{\bar{X}_n\}" /> は一様可積分である。ヴィタリの収束定理より <InlineMath math="E|\bar{X}_n - \mu| \to 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="8" number={12}>
                    <p>独立で非負の確率変数 <InlineMath math="X_n" /> について、<InlineMath math="\displaystyle \sum X_n" /> が概収束することと、<InlineMath math="\displaystyle \sum E[\min(X_n, 1)] < \infty" /> は同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c = 1" /> とし、<InlineMath math="Y_n = X_n 1_{\{X_n \leq 1\}}" /> とおく。<InlineMath math="\min(X_n, 1) = Y_n + 1_{\{X_n > 1\}}" /> なので、次が成り立つ。</p>
                        <BlockMath math="E[\min(X_n, 1)] = E[Y_n] + P(X_n > 1)" />
                        <p>右辺は非負の2項の和なので、<InlineMath math="\displaystyle \sum E[\min(X_n, 1)] < \infty" /> は、<InlineMath math="\displaystyle \sum E[Y_n]" /> と <InlineMath math="\displaystyle \sum P(X_n > 1)" /> がともに収束することと同値である。</p>
                        <p>このとき <InlineMath math="0 \leq Y_n \leq 1" /> より <InlineMath math="V(Y_n) \leq E[Y_n^2] \leq E[Y_n]" /> なので、<InlineMath math="\displaystyle \sum V(Y_n)" /> も収束する。よって Theorem 8.4-3 の3条件は、この2つの級数の収束と同値であり、主張が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
