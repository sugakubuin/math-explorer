import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_20_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>平均 <InlineMath math="\lambda > 0" /> のポアソン分布の1回の観測について、スコア関数とフィッシャー情報量を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\log p_\lambda(x) = x \log \lambda - \lambda - \log x!" /> より、スコアは <InlineMath math="x/\lambda - 1" /> である。情報量はその分散で、次のとおりである。</p>
                        <BlockMath math="I(\lambda) = \frac{V(X)}{\lambda^2} = \frac{1}{\lambda}" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p>二項分布 <InlineMath math="(m, p)" />（<InlineMath math="m" /> は既知）を指数型分布族の形に書き、自然パラメータと対数分配関数を求めよ。また対数分配関数の微分から平均を求めよ。</p>
                    <ExerciseSolution>
                        <p>確率関数は <InlineMath math="\binom{m}{x} \exp(x \eta - A(\eta))" /> の形で、<InlineMath math="\eta = \log (p/(1-p))" />、<InlineMath math="A(\eta) = m \log (1 + e^\eta)" /> である。<InlineMath math="A'(\eta) = m e^\eta / (1 + e^\eta) = m p" /> で、これが平均である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p>率 <InlineMath math="\lambda" /> の指数分布からの大きさ <InlineMath math="n" /> の無作為標本について、十分統計量を1つ挙げ、理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>同時密度は、すべての <InlineMath math="x_i > 0" /> の指示関数を掛けた <InlineMath math="\displaystyle \lambda^n \exp(-\lambda \sum x_i)" /> である。<InlineMath math="\lambda" /> を含む部分は <InlineMath math="\displaystyle \sum x_i" /> だけの関数なので、分解定理より <InlineMath math="\displaystyle \sum X_i" /> は十分統計量である（Theorem 2.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>成功確率 <InlineMath math="p" /> のベルヌーイ標本で、成功の回数を <InlineMath math="T" /> とする。推定量 <InlineMath math="W = (T+1)/(n+2)" /> の偏り、分散、平均二乗誤差を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E T = n p" />、<InlineMath math="V(T) = n p (1-p)" /> より、偏りは <InlineMath math="(1 - 2p)/(n+2)" />、分散は <InlineMath math="n p (1-p)/(n+2)^2" /> である。平均二乗誤差は次のとおりである。</p>
                        <BlockMath math="\frac{n p (1-p) + (1-2p)^2}{(n+2)^2}" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p>ポアソン分布の無作為標本で、<InlineMath math="\lambda" /> の不偏推定量の分散の下界を求め、<InlineMath math="\bar{X}" /> が下界を達成することを示せ。また <InlineMath math="e^{-\lambda}" /> の不偏推定量の下界を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I_n(\lambda) = n/\lambda" /> だから、<InlineMath math="\lambda" /> の下界は <InlineMath math="\lambda/n" /> である。<InlineMath math="V(\bar{X}) = \lambda/n" /> なので <InlineMath math="\bar{X}" /> は下界を達成する。<InlineMath math="g(\lambda) = e^{-\lambda}" /> では <InlineMath math="g'(\lambda)^2 = e^{-2\lambda}" /> だから、下界は <InlineMath math="\lambda e^{-2\lambda}/n" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p>区間 <InlineMath math="(0, \theta)" /> の一様分布からの大きさ <InlineMath math="n" /> の標本の最大値を <InlineMath math="M" /> とする。<InlineMath math="(n+1) M / n" /> が <InlineMath math="\theta" /> の不偏推定量であることを示し、分散を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M" /> の密度は <InlineMath math="n x^{n-1}/\theta^n" />（<InlineMath math="0 < x < \theta" />）なので、<InlineMath math="E M = n \theta/(n+1)" />、<InlineMath math="E M^2 = n \theta^2/(n+2)" /> である。よって <InlineMath math="(n+1) M/n" /> の平均は <InlineMath math="\theta" /> である。分散は次のとおりである。</p>
                        <BlockMath math="\frac{(n+1)^2}{n (n+2)} \theta^2 - \theta^2 = \frac{\theta^2}{n (n+2)}" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p>率 <InlineMath math="\lambda" /> の指数分布からの大きさ <InlineMath math="n \geq 2" /> の無作為標本で、<InlineMath math="1/\lambda" /> と <InlineMath math="\lambda" /> の一様最小分散不偏推定量を求めよ。</p>
                    <ExerciseSolution>
                        <p>指数型分布族でパラメータは開区間を動くので、<InlineMath math="\displaystyle T = \sum X_i" /> は完備十分統計量である。<InlineMath math="E \bar{X} = 1/\lambda" /> だから、<InlineMath math="\bar{X}" /> が <InlineMath math="1/\lambda" /> の UMVU 推定量である。<InlineMath math="T" /> は <InlineMath math="\mathrm{Ga}(n, \lambda)" /> に従い、<InlineMath math="E (1/T) = \lambda/(n-1)" /> である。よって <InlineMath math="(n-1)/T" /> が <InlineMath math="\lambda" /> の UMVU 推定量である（Theorem 2.6-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>分散が有限な不偏推定量 <InlineMath math="W" /> がすべての <InlineMath math="\theta" /> で分散最小であるための必要十分条件は、平均が恒等的に <InlineMath math="0" /> で分散が有限なすべての統計量 <InlineMath math="U" /> と <InlineMath math="W" /> が無相関であることを示せ。</p>
                    <ExerciseSolution>
                        <p>必要性を示す。実数 <InlineMath math="a" /> に対して <InlineMath math="W + a U" /> も不偏だから、次が成り立つ。</p>
                        <BlockMath math="2 a \, \mathrm{Cov}_\theta(W, U) + a^2 V_\theta(U) \geq 0" />
                        <p className="mt-2">これがすべての <InlineMath math="a" /> で成り立つには <InlineMath math="\mathrm{Cov}_\theta(W, U) = 0" /> でなければならない。</p>
                        <p className="mt-2">十分性を示す。<InlineMath math="W'" /> を分散有限な不偏推定量とし、<InlineMath math="U = W' - W" /> とおくと <InlineMath math="E_\theta U = 0" /> である。無相関性より <InlineMath math="V_\theta(W') = V_\theta(W) + V_\theta(U) \geq V_\theta(W)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p>成功確率 <InlineMath math="p \in (0,1)" /> のベルヌーイ分布からの大きさ <InlineMath math="n" /> の標本について、オッズ <InlineMath math="p/(1-p)" /> の不偏推定量は存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>推定量 <InlineMath math="W" /> の期待値は、<InlineMath math="2^n" /> 通りの標本の値の上の和で、次の形になる。</p>
                        <BlockMath math="E_p W = \sum_x W(x) \, p^{t(x)} (1-p)^{n - t(x)}" />
                        <p className="mt-2">ここで <InlineMath math="t(x)" /> は成功の回数である。右辺は <InlineMath math="p" /> の多項式なので、区間 <InlineMath math="(0,1)" /> で有界である。一方、<InlineMath math="p/(1-p)" /> は <InlineMath math="p \to 1" /> で限りなく大きくなる。よって両者がすべての <InlineMath math="p" /> で一致することはない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p>自然パラメータ <InlineMath math="\eta" /> が1次元の指数型分布族で、<InlineMath math="\eta" /> は内点、<InlineMath math="A''(\eta) > 0" /> とする。大きさ <InlineMath math="n" /> の標本で、<InlineMath math="\displaystyle \bar{T} = \sum T(X_i)/n" /> が <InlineMath math="\mu(\eta) = A'(\eta)" /> の有効推定量であることを示せ。</p>
                    <ExerciseSolution>
                        <p>対数分配関数の微分の定理より、<InlineMath math="E \bar{T} = A'(\eta)" />、<InlineMath math="V(\bar{T}) = A''(\eta)/n" /> である。1個の観測のスコアは <InlineMath math="T(x) - A'(\eta)" /> なので、情報量は <InlineMath math="I(\eta) = A''(\eta)" /> である。<InlineMath math="g = A'" /> に対するクラメール＝ラオの下界は次のとおりである。</p>
                        <BlockMath math="\frac{g'(\eta)^2}{n I(\eta)} = \frac{A''(\eta)}{n}" />
                        <p className="mt-2">これは <InlineMath math="V(\bar{T})" /> に一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
