import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_5_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>確率 <InlineMath math="p = 0.2" /> で 1 をとるベルヌーイ情報源に、ハミング歪みを使うとき、率・歪関数 <InlineMath math="R(D)" /> を、<InlineMath math="D = 0.05" />、<InlineMath math="D = 0.2" />、<InlineMath math="D = 0.3" /> について、ビットで求めよ。ただし、<InlineMath math="h(0.2) \approx 0.722" />、<InlineMath math="h(0.05) \approx 0.286" /> とする（Theorem 4.1-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \le D \le p" /> では <InlineMath math="R(D) = h(p) - h(D)" />、<InlineMath math="D > p" /> では <InlineMath math="R(D) = 0" /> である。</p>
                        <p><InlineMath math="D = 0.05" /> では、<InlineMath math="R = 0.722 - 0.286 = 0.436" /> ビットである。<InlineMath math="D = 0.2 = p" /> では、<InlineMath math="R = h(0.2) - h(0.2) = 0" /> である。<InlineMath math="D = 0.3 > p" /> では、<InlineMath math="R = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>分散 <InlineMath math="\sigma^2 = 4" /> のガウス情報源に、二乗誤差歪みを使うとき、<InlineMath math="D = 1" />、<InlineMath math="D = 1/4" />、<InlineMath math="D = 5" /> での率・歪関数をビットで求めよ（Theorem 4.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R(D) = \max\{0, \tfrac{1}{2} \log_2 (\sigma^2/D)\}" /> である。</p>
                        <p><InlineMath math="D = 1" /> では <InlineMath math="\tfrac{1}{2} \log_2 4 = 1" /> ビット、<InlineMath math="D = 1/4" /> では <InlineMath math="\tfrac{1}{2} \log_2 16 = 2" /> ビットである。<InlineMath math="D = 5 > \sigma^2" /> では、<InlineMath math="\log_2 (4/5) < 0" /> なので、<InlineMath math="R(D) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>長さ 4 の 2 値系列 <InlineMath math="x^4 = 0110" /> と <InlineMath math="\hat{x}^4 = 0011" /> のハミング歪み、および、実数列 <InlineMath math="x^3 = (1.0, -0.5, 2.0)" /> と <InlineMath math="\hat{x}^3 = (0.5, 0, 1.5)" /> の二乗誤差歪みを、系列の歪み <InlineMath math="\displaystyle d(x^n, \hat{x}^n) = \tfrac{1}{n} \sum_i d(x_i, \hat{x}_i)" /> として求めよ（Definition 4.1-1）。</p>
                    <ExerciseSolution>
                        <p>ハミング歪みでは、2 番目と 4 番目が異なるので、<InlineMath math="d = 2/4 = 0.5" /> である。</p>
                        <p>二乗誤差歪みでは、各成分の差が <InlineMath math="0.5, -0.5, 0.5" /> なので、<InlineMath math="d = \tfrac{1}{3} (0.25 + 0.25 + 0.25) = 0.25" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>独立な成分の分散が <InlineMath math="\sigma_1^2 = 3" />、<InlineMath math="\sigma_2^2 = 1" />、<InlineMath math="\sigma_3^2 = 1/2" /> の並列ガウス情報源で、全歪み <InlineMath math="D = 5/2" /> のとき、逆水の注ぎ込みによる水位 <InlineMath math="\lambda" />、各成分の歪み <InlineMath math="D_i" />、率・歪関数をビットで求めよ。ただし、<InlineMath math="\log_2 3 \approx 1.585" /> とする（Theorem 4.3-2）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda = 1" /> とすると、<InlineMath math="\min(1, 3) + \min(1, 1) + \min(1, 1/2) = 1 + 1 + 1/2 = 5/2 = D" /> となるので、水位は <InlineMath math="\lambda = 1" /> である。</p>
                        <p>各成分の歪みは <InlineMath math="D_1 = 1" />、<InlineMath math="D_2 = 1" />、<InlineMath math="D_3 = 1/2" /> である。率・歪関数は、次のとおりである。</p>
                        <BlockMath math="R(D) = \tfrac{1}{2} \log_2 \tfrac{3}{1} + \tfrac{1}{2} \log_2 \tfrac{1}{1} + \tfrac{1}{2} \log_2 \tfrac{1/2}{1/2} = \tfrac{1}{2} \log_2 3 \approx 0.793" />
                        <p>第 2、第 3 成分は、分散が水位以下なので、符号に率を割り当てず、復元値を 0 とする（歪みが分散に等しい）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>確率 <InlineMath math="1/2" /> で 1 をとるベルヌーイ情報源のハミング歪みでの率・歪関数 <InlineMath math="R(D) = 1 - h(D)" /> について、<InlineMath math="D_1 = 0.1" />、<InlineMath math="D_2 = 0.3" /> と、その中点 <InlineMath math="D = 0.2" /> で、<InlineMath math="R(D) \le \tfrac{1}{2} \bigl( R(D_1) + R(D_2) \bigr)" /> が成り立つことを確かめよ。ただし、<InlineMath math="h(0.1) \approx 0.469" />、<InlineMath math="h(0.2) \approx 0.722" />、<InlineMath math="h(0.3) \approx 0.881" /> とする（Proposition 4.1-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R(0.1) = 1 - 0.469 = 0.531" />、<InlineMath math="R(0.3) = 1 - 0.881 = 0.119" />、<InlineMath math="R(0.2) = 1 - 0.722 = 0.278" /> である。</p>
                        <p>平均は <InlineMath math="(0.531 + 0.119)/2 = 0.325" /> で、<InlineMath math="0.278 \le 0.325" /> が成り立つ。凸関数の性質に合っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>確率 <InlineMath math="0.2" /> で 1 をとるベルヌーイ情報源を、<InlineMath math="\mathrm{BSC}(0.1)" /> で、1 記号を 1 回の使用に対応させて送る。長さ <InlineMath math="n = 100" /> の符号について、誤り確率 <InlineMath math="P_e^{(n)} = P(\hat{V}^n \ne V^n)" /> が、<InlineMath math="P_e^{(n)} \ge \dfrac{H(V) - C - 1/n}{\log_2 |\mathcal{V}|}" /> を満たすことを使って、下界を求めよ。ただし、<InlineMath math="h(0.2) \approx 0.722" />、<InlineMath math="h(0.1) \approx 0.469" /> とする（Theorem 4.4-1）。</p>
                    <ExerciseSolution>
                        <p>情報源のエントロピーは <InlineMath math="H(V) = h(0.2) \approx 0.722" />、通信路の容量は <InlineMath math="C = 1 - h(0.1) \approx 0.531" /> である。<InlineMath math="|\mathcal{V}| = 2" /> なので、<InlineMath math="\log_2 |\mathcal{V}| = 1" /> である。</p>
                        <BlockMath math="P_e^{(100)} \ge 0.722 - 0.531 - 0.01 = 0.181" />
                        <p><InlineMath math="H(V) > C" /> なので、符号を長くしても、誤り確率は <InlineMath math="0.19" /> 程度より小さくならない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>分散 <InlineMath math="\sigma^2 = 4" /> のガウス情報源の 1 記号を、<InlineMath math="P/N = 3" /> の加法的ガウス通信路の 1 回の使用で送る。分離符号化で達成できる最小の二乗誤差 <InlineMath math="D" /> を求めよ。ただし、情報源の率・歪関数が <InlineMath math="R(D) = \tfrac{1}{2} \log_2 (\sigma^2/D)" />、通信路の容量が <InlineMath math="C = \tfrac{1}{2} \log_2 (1 + P/N)" /> で、<InlineMath math="R(D) \le C" /> であれば達成できることを使ってよい（Theorem 4.4-2）。</p>
                    <ExerciseSolution>
                        <p>通信路の容量は <InlineMath math="C = \tfrac{1}{2} \log_2 (1 + 3) = 1" /> ビットである。</p>
                        <p><InlineMath math="R(D) \le C" /> は <InlineMath math="\tfrac{1}{2} \log_2 (4/D) \le 1" />、すなわち <InlineMath math="4/D \le 4" /> と同じなので、<InlineMath math="D \ge 1" /> である。したがって、最小の二乗誤差は <InlineMath math="D = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>離散情報源 <InlineMath math="X \sim p(x)" /> と歪み尺度 <InlineMath math="d" /> について、<InlineMath math="\displaystyle D_{\max} = \min_{\hat{x}} E[d(X, \hat{x})]" /> とおく。<InlineMath math="D \ge D_{\max}" /> ならば、率・歪関数が <InlineMath math="R(D) = 0" /> であることを証明せよ（Definition 4.1-2）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\hat{x}_0" /> を、<InlineMath math="E[d(X, \hat{x}_0)] = D_{\max}" /> を達成する復元の記号とする（有限個の候補の最小なので存在する）。条件付き分布を、入力によらず確率 1 で <InlineMath math="\hat{X} = \hat{x}_0" /> とする。</p>
                        <p>このとき、平均の歪みは <InlineMath math="E[d(X, \hat{X})] = D_{\max} \le D" /> で、<InlineMath math="\hat{X}" /> は定数なので <InlineMath math="X" /> と独立であり、<InlineMath math="I(X; \hat{X}) = 0" /> である。</p>
                        <p>相互情報量は 0 以上なので、最小値 <InlineMath math="R(D)" /> は <InlineMath math="0 \le R(D) \le I(X; \hat{X}) = 0" /> を満たし、<InlineMath math="R(D) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>分散 <InlineMath math="\sigma^2" /> のガウス情報源 <InlineMath math="X" /> と <InlineMath math="0 < D < \sigma^2" /> について、<InlineMath math="\hat{X} \sim N(0, \sigma^2 - D)" /> と、これと独立な <InlineMath math="Z \sim N(0, D)" /> を使って <InlineMath math="X = \hat{X} + Z" /> と書けるとする。このとき <InlineMath math="E[(X - \hat{X})^2] = D" /> であり、<InlineMath math="I(X; \hat{X}) = \tfrac{1}{2} \log \dfrac{\sigma^2}{D}" /> であることを証明せよ。ただし、分散 <InlineMath math="s" /> の正規分布の微分エントロピーが <InlineMath math="\tfrac{1}{2} \log (2\pi e s)" /> であることを使ってよい（Theorem 4.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X - \hat{X} = Z" /> なので、<InlineMath math="E[(X - \hat{X})^2] = E[Z^2] = D" /> である。</p>
                        <p><InlineMath math="X = \hat{X} + Z" /> は、独立な正規分布の和なので、分散が <InlineMath math="(\sigma^2 - D) + D = \sigma^2" /> の正規分布で、<InlineMath math="h(X) = \tfrac{1}{2} \log (2\pi e \sigma^2)" /> である。<InlineMath math="\hat{X}" /> を与えたとき、<InlineMath math="X" /> は <InlineMath math="Z" /> の平行移動なので、<InlineMath math="h(X \mid \hat{X}) = h(Z) = \tfrac{1}{2} \log (2\pi e D)" /> である。したがって、次を得る。</p>
                        <BlockMath math="I(X; \hat{X}) = h(X) - h(X \mid \hat{X}) = \tfrac{1}{2} \log \frac{\sigma^2}{D}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>離散確率変数 <InlineMath math="X_1, X_2" /> が独立であるとき、任意の復元 <InlineMath math="(\hat{X}_1, \hat{X}_2)" /> について、次の不等式が成り立つことを証明せよ（並列情報源の率・歪関数の下界の鍵になる不等式、Corollary 1.2-1）。</p>
                    <BlockMath math="I(X_1, X_2; \hat{X}_1, \hat{X}_2) \ge I(X_1; \hat{X}_1) + I(X_2; \hat{X}_2)" />
                    <ExerciseSolution>
                        <p><InlineMath math="X_1, X_2" /> が独立なので、<InlineMath math="H(X_1, X_2) = H(X_1) + H(X_2)" /> である。条件付きエントロピーの連鎖律より、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} H(X_1, X_2 \mid \hat{X}_1, \hat{X}_2) &= H(X_1 \mid \hat{X}_1, \hat{X}_2) \\ &\quad + H(X_2 \mid X_1, \hat{X}_1, \hat{X}_2) \end{aligned}" />
                        <p>条件付けでエントロピーは増えないので（Corollary 1.2-1）、<InlineMath math="H(X_1 \mid \hat{X}_1, \hat{X}_2) \le H(X_1 \mid \hat{X}_1)" /> と、<InlineMath math="H(X_2 \mid X_1, \hat{X}_1, \hat{X}_2) \le H(X_2 \mid \hat{X}_2)" /> が成り立つ。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned} I(X_1, X_2; \hat{X}_1, \hat{X}_2) &= H(X_1, X_2) - H(X_1, X_2 \mid \hat{X}_1, \hat{X}_2) \\ &\ge H(X_1) - H(X_1 \mid \hat{X}_1) + H(X_2) - H(X_2 \mid \hat{X}_2) \\ &= I(X_1; \hat{X}_1) + I(X_2; \hat{X}_2) \end{aligned}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
