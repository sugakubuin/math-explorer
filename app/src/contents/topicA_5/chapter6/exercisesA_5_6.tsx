import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_5_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>ベルヌーイ分布 <InlineMath math="p_p" /> のフィッシャー情報量は <InlineMath math="\mathcal{I}(p) = \dfrac{1}{p(1 - p)}" /> である。<InlineMath math="p = 0.2" /> でのフィッシャー情報量と、<InlineMath math="n = 50" /> 個の標本からの不偏推定量の分散の、クラメール＝ラオの下界を求めよ（Theorem 6.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{I}(0.2) = \dfrac{1}{0.2 \times 0.8} = 6.25" /> である。</p>
                        <p>下界は、<InlineMath math="\dfrac{1}{n \mathcal{I}} = \dfrac{1}{50 \times 6.25} = 0.0032" /> である。標本平均の分散は <InlineMath math="p(1 - p)/n = 0.16/50 = 0.0032" /> で、この下界に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>次の 3 つの <InlineMath math="2 \times 2" /> の密度行列のフォン・ノイマンエントロピーを、ビットで求めよ。ただし、<InlineMath math="h(0.1) \approx 0.469" /> とする（Definition 6.4-2）。</p>
                    <p>(1) <InlineMath math="\rho_1 = \mathrm{diag}(0.9, 0.1)" /></p>
                    <p>(2) <InlineMath math="\rho_2 = I/2" /></p>
                    <p>(3) <InlineMath math="\rho_3 = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix}" /></p>
                    <ExerciseSolution>
                        <p>(1) 固有値は <InlineMath math="(0.9, 0.1)" /> なので、<InlineMath math="S(\rho_1) = h(0.1) \approx 0.469" /> である。</p>
                        <p>(2) 固有値は <InlineMath math="(1/2, 1/2)" /> なので、<InlineMath math="S(\rho_2) = 1" /> である。</p>
                        <p>(3) 特性方程式 <InlineMath math="\lambda^2 - \lambda = 0" /> より、固有値は <InlineMath math="(1, 0)" /> で、純粋状態である。<InlineMath math="S(\rho_3) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="\{0, 1, 2\}" /> 上の確率分布のうち、平均が <InlineMath math="E[X] = 1" /> を満たすもので、エントロピーが最大のものを求めよ（Theorem 6.1-1）。</p>
                    <ExerciseSolution>
                        <p>平均の制約のもとでのエントロピー最大の分布は、<InlineMath math="p(x) \propto e^{\theta x}" /> の形である。<InlineMath math="\theta = 0" /> とすると、一様分布 <InlineMath math="(1/3, 1/3, 1/3)" /> で、平均は <InlineMath math="(0 + 1 + 2)/3 = 1" /> となり、制約を満たす。</p>
                        <p>したがって、最大エントロピー分布は一様分布で、エントロピーは <InlineMath math="\log_2 3 \approx 1.585" /> ビットである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="\{0, 1, 2\}" /> 上の確率分布のうち、平均が <InlineMath math="E[X] = 1/2" /> を満たすもので、エントロピーが最大のものを求めよ。<InlineMath math="p(x) \propto r^x" />（<InlineMath math="r = e^{\theta}" />）の形になることを使ってよい。ただし、<InlineMath math="\sqrt{13} \approx 3.606" /> とする（Theorem 6.1-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p = (1, r, r^2)/(1 + r + r^2)" /> で、平均は、次のとおりである。</p>
                        <BlockMath math="\frac{r + 2r^2}{1 + r + r^2} = \frac{1}{2}" />
                        <p>分母を払って整理すると、<InlineMath math="3r^2 + r - 1 = 0" /> で、正の解は <InlineMath math="r = \dfrac{-1 + \sqrt{13}}{6} \approx 0.434" /> である。</p>
                        <p>このとき <InlineMath math="1 + r + r^2 \approx 1.623" /> で、<InlineMath math="p \approx (0.616,\ 0.268,\ 0.116)" /> である。平均は <InlineMath math="0.268 + 2 \times 0.116 = 0.500" /> となり、確かめられた。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>分散 <InlineMath math="\sigma^2 = 4" /> が既知の正規分布 <InlineMath math="N(\mu, \sigma^2)" /> の平均 <InlineMath math="\mu" /> について、1 つの標本のフィッシャー情報量 <InlineMath math="\mathcal{I}(\mu) = E\bigl[ (\partial_\mu \ln p_\mu(X))^2 \bigr]" /> を求めよ。また、<InlineMath math="n = 25" /> 個の標本の、不偏推定量の分散の下界 <InlineMath math="1/(n \mathcal{I})" /> と、標本平均の分散を比べよ（Definition 6.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\ln p_\mu(x) = -\dfrac{(x - \mu)^2}{2\sigma^2} + \text{定数}" /> なので、スコア関数は <InlineMath math="\partial_\mu \ln p_\mu(x) = \dfrac{x - \mu}{\sigma^2}" /> である。したがって、次のとおりである。</p>
                        <BlockMath math="\mathcal{I}(\mu) = E\left[ \frac{(X - \mu)^2}{\sigma^4} \right] = \frac{1}{\sigma^2} = \frac{1}{4}" />
                        <p>下界は <InlineMath math="1/(25 \times 1/4) = 4/25 = 0.16" /> である。標本平均の分散は <InlineMath math="\sigma^2/n = 4/25 = 0.16" /> で、下界に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>確率 <InlineMath math="p = 0.5" /> のコインを 3 回投げた結果 <InlineMath math="X = (X_1, X_2, X_3)" /> から、最初の 1 回だけを取り出した統計量 <InlineMath math="T = X_1" /> のフィッシャー情報量 <InlineMath math="\mathcal{I}_T" /> と、<InlineMath math="X" /> 全体のフィッシャー情報量 <InlineMath math="\mathcal{I}_X" /> を求め、<InlineMath math="\mathcal{I}_T \le \mathcal{I}_X" /> を確かめよ。ベルヌーイ分布 1 つのフィッシャー情報量は <InlineMath math="1/(p(1 - p))" />、独立な標本の情報量は足し合わされることを使ってよい（Proposition 6.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{I}_T = \dfrac{1}{0.5 \times 0.5} = 4" /> である。独立な 3 回なので、<InlineMath math="\mathcal{I}_X = 3 \times 4 = 12" /> である。</p>
                        <p><InlineMath math="4 \le 12" /> で、不等式が確かめられた。等号が成り立たないのは、<InlineMath math="T = X_1" /> が十分統計量ではなく（<InlineMath math="X_2, X_3" /> も <InlineMath math="p" /> についての情報をもつ）、情報が失われているからである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>頂点 <InlineMath math="\theta \in \{-a, +a\}^d" /> を平均とする正規分布 <InlineMath math="N(\theta, I_d)" /> から、<InlineMath math="n" /> 個の標本をとる。2 つの頂点の KL ダイバージェンスが <InlineMath math="D \le 2nda^2" />（自然対数）であるとき、頂点を当てる誤りの確率が、<InlineMath math="P(\hat{V} \ne V) \ge 1 - \dfrac{2na^2}{\ln 2} - \dfrac{1}{d}" /> を満たす。<InlineMath math="a = 0.05" />、<InlineMath math="n = 40" />、<InlineMath math="d = 64" /> のときの下界を求めよ（Theorem 6.3-2）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2na^2 = 2 \times 40 \times 0.0025 = 0.2" /> で、<InlineMath math="\ln 2 \approx 0.693" /> なので、<InlineMath math="0.2/0.693 \approx 0.289" /> である。</p>
                        <BlockMath math="P(\hat{V} \ne V) \ge 1 - 0.289 - \frac{1}{64} \approx 0.695" />
                        <p>標本が 40 個では、どんな方法でも、頂点を当てる確率は約 <InlineMath math="0.31" /> 以下である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>有限集合上の分布の族 <InlineMath math="\{p_\theta\}" />（<InlineMath math="p_\theta(x) > 0" />、<InlineMath math="\theta" /> について 2 回微分可能）について、スコア関数 <InlineMath math="s(x; \theta) = \partial_\theta \ln p_\theta(x)" /> の平均が <InlineMath math="E_\theta[s] = 0" /> で、フィッシャー情報量が <InlineMath math="\mathcal{I}(\theta) = -E_\theta[\partial_\theta^2 \ln p_\theta(X)]" /> に等しいことを証明せよ（Definition 6.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \sum_x p_\theta(x) = 1" /> の両辺を <InlineMath math="\theta" /> で微分する。有限和なので、微分は和の中に入れられ、<InlineMath math="\partial_\theta p_\theta = p_\theta \cdot s" /> より、<InlineMath math="\displaystyle \sum_x p_\theta(x)\, s(x; \theta) = 0" />、すなわち <InlineMath math="E_\theta[s] = 0" /> である。</p>
                        <p>もう一度微分する。<InlineMath math="\partial_\theta (p_\theta s) = (\partial_\theta p_\theta) s + p_\theta \partial_\theta s = p_\theta (s^2 + \partial_\theta s)" /> なので、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} 0 &= \sum_x p_\theta(x) \bigl( s(x; \theta)^2 + \partial_\theta s(x; \theta) \bigr) \\ &= \mathcal{I}(\theta) + E_\theta[\partial_\theta^2 \ln p_\theta] \end{aligned}" />
                        <p>したがって、<InlineMath math="\mathcal{I}(\theta) = -E_\theta[\partial_\theta^2 \ln p_\theta(X)]" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>有限集合上の指数型分布族 <InlineMath math="p_\theta(x) = e^{\theta T(x)} / Z(\theta)" />（<InlineMath math="\displaystyle Z(\theta) = \sum_x e^{\theta T(x)}" />）のフィッシャー情報量が、<InlineMath math="\mathcal{I}(\theta) = \mathrm{Var}_\theta(T(X))" /> に等しいことを証明せよ（Definition 6.2-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\ln p_\theta(x) = \theta T(x) - \ln Z(\theta)" /> なので、スコア関数は <InlineMath math="s(x; \theta) = T(x) - (\ln Z)'(\theta)" /> である。</p>
                        <p><InlineMath math="\displaystyle (\ln Z)'(\theta) = Z'(\theta)/Z(\theta) = \sum_x T(x) e^{\theta T(x)}/Z(\theta) = E_\theta[T]" /> なので、<InlineMath math="s(x; \theta) = T(x) - E_\theta[T]" /> である。</p>
                        <p>したがって、<InlineMath math="\mathcal{I}(\theta) = E_\theta[s^2] = E_\theta\bigl[ (T - E_\theta[T])^2 \bigr] = \mathrm{Var}_\theta(T)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>密度行列 <InlineMath math="\rho" />（固有値 <InlineMath math="\lambda_i" />、固有ベクトル <InlineMath math="u_i" />）と <InlineMath math="\sigma" />（固有値 <InlineMath math="\mu_j" />、固有ベクトル <InlineMath math="v_j" />）の、テンソル積 <InlineMath math="\rho \otimes \sigma" />（クロネッカー積）は、<InlineMath math="(\rho \otimes \sigma)(u \otimes v) = (\rho u) \otimes (\sigma v)" /> を満たし、<InlineMath math="\{u_i \otimes v_j\}" /> は正規直交基底になる。このとき、<InlineMath math="\rho \otimes \sigma" /> が密度行列であり、<InlineMath math="S(\rho \otimes \sigma) = S(\rho) + S(\sigma)" /> となることを証明せよ（Definition 6.4-2）。</p>
                    <ExerciseSolution>
                        <p>固有ベクトル <InlineMath math="u_i \otimes v_j" /> について、<InlineMath math="(\rho \otimes \sigma)(u_i \otimes v_j) = (\lambda_i u_i) \otimes (\mu_j v_j) = \lambda_i \mu_j\, (u_i \otimes v_j)" /> である。したがって、<InlineMath math="\rho \otimes \sigma" /> の固有値は <InlineMath math="\lambda_i \mu_j" />（<InlineMath math="i, j" /> は全部の組）で、これらは 0 以上である。</p>
                        <p>固有値の和は <InlineMath math="\displaystyle \sum_{i, j} \lambda_i \mu_j = \bigl( \sum_i \lambda_i \bigr) \bigl( \sum_j \mu_j \bigr) = 1" /> で、トレースは 1 である。固有ベクトルが正規直交基底をなすので、エルミートでもあり、<InlineMath math="\rho \otimes \sigma" /> は密度行列である。</p>
                        <p>エントロピーは、固有値の分布のエントロピーなので、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} S(\rho \otimes \sigma) &= -\sum_{i, j} \lambda_i \mu_j \log (\lambda_i \mu_j) \\ &= -\sum_{i, j} \lambda_i \mu_j \log \lambda_i - \sum_{i, j} \lambda_i \mu_j \log \mu_j \\ &= S(\rho) + S(\sigma) \end{aligned}" />
                        <p>最後の等号は、<InlineMath math="\displaystyle \sum_j \mu_j = 1" /> と <InlineMath math="\displaystyle \sum_i \lambda_i = 1" /> を使った。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
