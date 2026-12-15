import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_20_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>分散 <InlineMath math="1" /> の正規母集団から <InlineMath math="25" /> 個を観測して <InlineMath math="H_0 : \mu = 0" /> を <InlineMath math="H_1 : \mu > 0" /> に対し水準 <InlineMath math="0.05" /> で検定する。棄却の境界と、<InlineMath math="\mu = 0.5" /> での検出力を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sqrt{25} \, \bar{X} > 1.645" />、すなわち <InlineMath math="\bar{X} > 0.329" /> で棄却する。<InlineMath math="\mu = 0.5" /> では <InlineMath math="5 \bar{X}" /> は平均 <InlineMath math="2.5" /> の正規分布に従うので、検出力は <InlineMath math="\Phi(2.5 - 1.645) = \Phi(0.855)" /> で約 <InlineMath math="0.80" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={2}>
                    <p>標準正規分布に従う検定統計量の観測値が <InlineMath math="2.1" /> であった。両側検定の p 値を求め、水準 <InlineMath math="0.05" /> と <InlineMath math="0.01" /> での判定を述べよ。</p>
                    <ExerciseSolution>
                        <p>p 値は <InlineMath math="P(|Z| \geq 2.1)" /> で約 <InlineMath math="0.036" /> である。水準 <InlineMath math="0.05" /> では棄却し、水準 <InlineMath math="0.01" /> では棄却しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={3}>
                    <p>値 <InlineMath math="1, 2, 3, 4" /> の観測で、<InlineMath math="H_0" /> の確率が <InlineMath math="0.01, 0.04, 0.15, 0.8" />、<InlineMath math="H_1" /> の確率が <InlineMath math="0.2, 0.3, 0.2, 0.3" /> とする。水準 <InlineMath math="0.05" /> の最強力検定と検出力を求めよ。</p>
                    <ExerciseSolution>
                        <p>尤度比は順に <InlineMath math="20, 7.5, 1.33, 0.375" /> である。比の大きい順に選ぶと、<InlineMath math="\{1, 2\}" /> で帰無仮説の確率がちょうど <InlineMath math="0.05" /> になる。これを棄却域にすると検出力は <InlineMath math="0.5" /> である（Theorem 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>指数分布の率について、<InlineMath math="H_0 : \lambda = \lambda_0" /> を <InlineMath math="H_1 : \lambda = \lambda_1 < \lambda_0" /> に対して水準 <InlineMath math="\alpha" /> で検定する最強力検定を求めよ。</p>
                    <ExerciseSolution>
                        <p>尤度比は <InlineMath math="\displaystyle (\lambda_1/\lambda_0)^n \exp((\lambda_0 - \lambda_1) \sum x_i)" /> で、<InlineMath math="\displaystyle \sum x_i" /> の増加関数である。よって <InlineMath math="\displaystyle \sum X_i > c" /> で棄却する。<InlineMath math="H_0" /> のもとで <InlineMath math="\displaystyle 2 \lambda_0 \sum X_i" /> は <InlineMath math="\chi^2_{2n}" /> に従うので、上側 <InlineMath math="\alpha" /> 点を <InlineMath math="a" /> として <InlineMath math="c = a/(2 \lambda_0)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={5}>
                    <p>ポアソン分布の標本で、<InlineMath math="H_0 : \lambda \leq \lambda_0" />、<InlineMath math="H_1 : \lambda > \lambda_0" /> の一様最強力検定を述べよ。</p>
                    <ExerciseSolution>
                        <p>ポアソン分布は <InlineMath math="\displaystyle T = \sum X_i" /> に関して単調尤度比をもつ。<InlineMath math="T" /> は <InlineMath math="\lambda = \lambda_0" /> で平均 <InlineMath math="n \lambda_0" /> のポアソン分布に従う。<InlineMath math="T > c" /> で棄却し、<InlineMath math="T = c" /> では確率 <InlineMath math="\gamma" /> で棄却する。<InlineMath math="c, \gamma" /> は <InlineMath math="\lambda_0" /> での棄却の確率が <InlineMath math="\alpha" /> になるように定める（Theorem 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={6}>
                    <p>ポアソン分布の標本で <InlineMath math="H_0 : \lambda = \lambda_0" /> の尤度比検定の統計量 <InlineMath math="-2 \log \Lambda" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>対数尤度は定数を除いて <InlineMath math="n (\bar{x} \log \lambda - \lambda)" /> で、最尤推定値は <InlineMath math="\bar{x}" /> である。よって次を得る。</p>
                        <BlockMath math="-2 \log \Lambda = 2n \left( \bar{x} \log \frac{\bar{x}}{\lambda_0} - \bar{x} + \lambda_0 \right)" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={7}>
                    <p>片側z検定で、差 <InlineMath math="d = 0.2 \sigma" /> を水準 <InlineMath math="0.05" />、検出力 <InlineMath math="0.9" /> で見つけるのに必要な標本の大きさを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z_{0.05} = 1.645" />、<InlineMath math="z_{0.1} = 1.282" /> だから、<InlineMath math="n \geq (2.927)^2 / 0.04 \approx 214.2" /> である。<InlineMath math="215" /> 個必要である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>単純な帰無仮説のもとで検定統計量 <InlineMath math="T" /> の分布関数 <InlineMath math="F" /> が連続とする。p値 <InlineMath math="p(T) = 1 - F(T)" /> が区間 <InlineMath math="(0,1)" /> の一様分布に従うことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < u < 1" /> とする。<InlineMath math="F" /> は連続で <InlineMath math="0" /> から <InlineMath math="1" /> まで増加するので、<InlineMath math="F(t) = u" /> となる <InlineMath math="t" /> の集合は空でない閉区間で、その右端を <InlineMath math="t_u" /> とする。<InlineMath math="F(T) \leq u" /> は <InlineMath math="T \leq t_u" /> と同じ事象だから、<InlineMath math="P(F(T) \leq u) = F(t_u) = u" /> である。よって <InlineMath math="F(T)" /> は一様分布に従い、<InlineMath math="1 - F(T)" /> も同じ分布に従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={9}>
                    <p>区間 <InlineMath math="(0, \theta)" /> の一様分布からの大きさ <InlineMath math="n" /> の標本で、<InlineMath math="H_0 : \theta \leq 1" /> を <InlineMath math="H_1 : \theta > 1" /> に対して検定する。最大値が <InlineMath math="c = (1-\alpha)^{1/n}" /> を超えるとき棄却する検定が、水準 <InlineMath math="\alpha" /> の一様最強力検定であることを示せ。</p>
                    <ExerciseSolution>
                        <p>この検定を <InlineMath math="\varphi^*" /> とする。<InlineMath math="c < \theta \leq 1" /> の棄却の確率は <InlineMath math="1 - (1-\alpha)/\theta^n \leq \alpha" /> で、<InlineMath math="\theta \leq c" /> では <InlineMath math="0" /> だから、水準は <InlineMath math="\alpha" /> である。</p>
                        <p className="mt-2"><InlineMath math="\varphi" /> を水準 <InlineMath math="\alpha" /> の任意の検定とし、<InlineMath math="\theta_1 > 1" /> をとる。積分を単位立方体とその外に分けると、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} E_{\theta_1} \varphi &\leq \theta_1^{-n} \left( E_1 \varphi + \theta_1^n - 1 \right) \\ &\leq \theta_1^{-n} (\alpha + \theta_1^n - 1) \end{aligned}" />
                        <p className="mt-2">右辺は <InlineMath math="1 - (1-\alpha)/\theta_1^n = E_{\theta_1} \varphi^*" /> に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={10}>
                    <p>ポアソン分布の標本で <InlineMath math="\lambda = \lambda_0 > 0" /> のとき、<InlineMath math="-2 \log \Lambda" /> とワルド型の統計量 <InlineMath math="n (\bar{X} - \lambda_0)^2/\lambda_0" /> の差が <InlineMath math="0" /> に確率収束し、どちらも <InlineMath math="\chi^2_1" /> に分布収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x) = x \log (x/\lambda_0) - x + \lambda_0" /> は <InlineMath math="g(\lambda_0) = g'(\lambda_0) = 0" />、<InlineMath math="g''(\lambda_0) = 1/\lambda_0" /> を満たすので、次が成り立つ。</p>
                        <BlockMath math="g(x) = \frac{(x - \lambda_0)^2}{2 \lambda_0} + r(x) (x - \lambda_0)^2" />
                        <p className="mt-2">ここで <InlineMath math="r(x) \to 0" />（<InlineMath math="x \to \lambda_0" />）である。<InlineMath math="-2 \log \Lambda = 2 n g(\bar{X})" /> だから、ワルド型との差は <InlineMath math="2 r(\bar{X}) \, n (\bar{X} - \lambda_0)^2" /> である。<InlineMath math="\bar{X} \to \lambda_0" /> と <InlineMath math="\sqrt{n} (\bar{X} - \lambda_0)" /> の分布収束より、差は <InlineMath math="0" /> に確率収束する。中心極限定理よりワルド型は <InlineMath math="\chi^2_1" /> に収束するので、尤度比統計量も同じ極限をもつ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
