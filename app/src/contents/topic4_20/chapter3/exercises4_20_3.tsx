import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_20_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>平均 <InlineMath math="\lambda > 0" /> のポアソン分布からの標本 <InlineMath math="x_1, \dots, x_n" />（すべてが <InlineMath math="0" /> ではない）の最尤推定値を求めよ。</p>
                    <ExerciseSolution>
                        <p>対数尤度は定数を除いて <InlineMath math="\displaystyle (\sum x_i) \log \lambda - n \lambda" /> である。導関数を <InlineMath math="0" /> とおくと <InlineMath math="\lambda = \bar{x}" /> を得る。2階微分は負なので、これが最大点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p>指数分布の率 <InlineMath math="\lambda" /> の最尤推定量を求め、平均 <InlineMath math="1/\lambda" /> の最尤推定量を述べよ。</p>
                    <ExerciseSolution>
                        <p>対数尤度は <InlineMath math="\displaystyle n \log \lambda - \lambda \sum x_i" /> で、最大点は <InlineMath math="\hat{\lambda} = 1/\bar{x}" /> である。不変性より、平均の最尤推定量は <InlineMath math="1/\hat{\lambda} = \bar{X}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p>区間 <InlineMath math="(a, b)" /> の一様分布について、モーメント推定量を求めよ。標本平均を <InlineMath math="m" />、分母が <InlineMath math="n" /> の標本分散を <InlineMath math="v" /> とする。</p>
                    <ExerciseSolution>
                        <p>平均は <InlineMath math="(a+b)/2" />、分散は <InlineMath math="(b-a)^2/12" /> である。これらを <InlineMath math="m, v" /> に等置して解くと次を得る。</p>
                        <BlockMath math="\hat{a} = m - \sqrt{3 v}, \quad \hat{b} = m + \sqrt{3 v}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="N(\mu, v)" /> からの大きさ <InlineMath math="n" /> の標本について、<InlineMath math="(\mu, v)" /> の最尤推定量を求めよ。</p>
                    <ExerciseSolution>
                        <p>対数尤度は定数を除いて <InlineMath math="\displaystyle -(n/2) \log v - \sum (x_i - \mu)^2 / (2v)" /> である。どの <InlineMath math="v" /> でも <InlineMath math="\mu = \bar{x}" /> で最大になる。<InlineMath math="\displaystyle q = \sum (x_i - \bar{x})^2 > 0" /> として、<InlineMath math="-(n/2) \log v - q/(2v)" /> を <InlineMath math="v" /> で微分して <InlineMath math="0" /> とおくと <InlineMath math="v = q/n" /> を得る。よって <InlineMath math="\hat{\mu} = \bar{X}" />、<InlineMath math="\displaystyle \hat{v} = \sum (X_i - \bar{X})^2/n" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p>率 <InlineMath math="\lambda" /> の指数分布の標本で、<InlineMath math="\sqrt{n} (1/\bar{X} - \lambda)" /> の極限分布を求めよ。</p>
                    <ExerciseSolution>
                        <p>中心極限定理より <InlineMath math="\sqrt{n} (\bar{X} - 1/\lambda)" /> は <InlineMath math="N(0, 1/\lambda^2)" /> に分布収束する。<InlineMath math="g(x) = 1/x" /> の <InlineMath math="x = 1/\lambda" /> での微分は <InlineMath math="-\lambda^2" /> である。デルタ法より、極限は <InlineMath math="N(0, \lambda^4 / \lambda^2) = N(0, \lambda^2)" /> である（Theorem 3.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p>ベルヌーイ分布の標本割合を <InlineMath math="\hat{p}" /> とする。対数オッズ <InlineMath math="\log (\hat{p}/(1-\hat{p}))" /> の漸近分散を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(p) = \log (p/(1-p))" /> の微分は <InlineMath math="1/(p (1-p))" /> である。<InlineMath math="\hat{p}" /> の漸近分散は <InlineMath math="p (1-p)" /> だから、デルタ法より漸近分散は次のとおりである。</p>
                        <BlockMath math="\frac{p (1-p)}{p^2 (1-p)^2} = \frac{1}{p (1-p)}" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p>観測度数 <InlineMath math="(125, 18, 20, 34)" /> の確率が <InlineMath math="(1/2 + \theta/4, \, (1-\theta)/4, \, (1-\theta)/4, \, \theta/4)" /> のモデルで、第1の区分を確率 <InlineMath math="1/2" /> と <InlineMath math="\theta/4" /> に分けるEMアルゴリズムを考える。<InlineMath math="\theta' = 0.6082" /> からの1回の更新値を求めよ。</p>
                    <ExerciseSolution>
                        <p>E段階では、潜在的な度数の期待値は <InlineMath math="z = 125 \theta'/(2 + \theta')" /> で、約 <InlineMath math="29.15" /> である。M段階は次の値を与える。</p>
                        <BlockMath math="\frac{z + 34}{z + 72} \approx \frac{63.15}{101.15} \approx 0.6243" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>自然パラメータが1次元の指数型分布族で、真の値 <InlineMath math="\eta_0" /> は内点、<InlineMath math="A'' > 0" /> とする。方程式 <InlineMath math="A'(\hat{\eta}) = \bar{T}" /> の解として定まる最尤推定量が一致性をもち、<InlineMath math="\sqrt{n} (\hat{\eta} - \eta_0)" /> が <InlineMath math="N(0, 1/A''(\eta_0))" /> に分布収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A'" /> は連続で狭義に増加するので、<InlineMath math="\eta_0" /> の近くで連続な逆関数 <InlineMath math="h" /> をもつ。大数の法則より <InlineMath math="\bar{T}" /> は確率 <InlineMath math="1" /> で <InlineMath math="A'(\eta_0)" /> に収束する。よって大きい <InlineMath math="n" /> では解 <InlineMath math="\hat{\eta} = h(\bar{T})" /> が存在し、<InlineMath math="h" /> の連続性より <InlineMath math="\eta_0" /> に収束する。</p>
                        <p className="mt-2">中心極限定理より <InlineMath math="\sqrt{n} (\bar{T} - A'(\eta_0))" /> は <InlineMath math="N(0, A''(\eta_0))" /> に分布収束する。<InlineMath math="h" /> の微分は <InlineMath math="1/A''(\eta_0)" /> だから、デルタ法より極限の分散は次のとおりである。</p>
                        <BlockMath math="\frac{A''(\eta_0)}{A''(\eta_0)^2} = \frac{1}{A''(\eta_0)}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p>成功確率が <InlineMath math="p = 1/2" /> のベルヌーイ標本の割合を <InlineMath math="\hat{p}" /> とする。<InlineMath math="n (\hat{p} (1-\hat{p}) - 1/4)" /> が、<InlineMath math="U \sim \chi^2_1" /> として <InlineMath math="-U/4" /> に分布収束することを示せ。</p>
                    <ExerciseSolution>
                        <p>直接の計算により、次が成り立つ。</p>
                        <BlockMath math="\hat{p} (1-\hat{p}) - \frac{1}{4} = - \left( \hat{p} - \frac{1}{2} \right)^2" />
                        <p className="mt-2">中心極限定理より <InlineMath math="W_n = 2 \sqrt{n} (\hat{p} - 1/2)" /> は標準正規変数 <InlineMath math="Z" /> に分布収束する。左辺の <InlineMath math="n" /> 倍は <InlineMath math="-W_n^2/4" /> である。連続写像定理より、これは <InlineMath math="-Z^2/4" /> に分布収束し、<InlineMath math="Z^2" /> は <InlineMath math="\chi^2_1" /> に従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p>潜在変数 <InlineMath math="Z" /> が有限個の値をとり、<InlineMath math="p_\theta(y, z) > 0" /> とする。任意の <InlineMath math="\theta, \theta'" /> について次の不等式を示せ。</p>
                    <BlockMath math="\log \frac{p_\theta(y)}{p_{\theta'}(y)} \geq Q(\theta \mid \theta') - Q(\theta' \mid \theta')" />
                    <ExerciseSolution>
                        <p><InlineMath math="w(z) = p_{\theta'}(z \mid y)" /> とし、<InlineMath math="r(z) = p_\theta(z \mid y)/w(z)" /> とおく。<InlineMath math="p_\theta(y) = p_\theta(y,z)/p_\theta(z \mid y)" /> の対数を2つのパラメータで引き、<InlineMath math="w" /> で平均すると、左辺は次に等しい。</p>
                        <BlockMath math="Q(\theta \mid \theta') - Q(\theta' \mid \theta') - \sum_z w(z) \log r(z)" />
                        <p className="mt-2">不等式 <InlineMath math="\log u \leq u - 1" /> より、<InlineMath math="\displaystyle \sum w \log r" /> は <InlineMath math="\displaystyle \sum_z p_\theta(z \mid y) - 1 = 0" /> 以下である。よって主張が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
