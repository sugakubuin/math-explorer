import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_20_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="8" number={1}>
                    <p>点 <InlineMath math="(0,1), (1,3), (2,4)" /> に単回帰直線を当てはめ、残差平方和を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\bar{x} = 1" />、<InlineMath math="\bar{y} = 8/3" /> で、傾きは <InlineMath math="3/2" />、切片は <InlineMath math="7/6" /> である。残差は <InlineMath math="-1/6, 1/3, -1/6" /> で、残差平方和は <InlineMath math="1/6" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={2}>
                    <p>点 <InlineMath math="(0,1), (1,3), (2,4)" /> の単回帰の決定係数を求めよ。残差平方和は <InlineMath math="1/6" /> である。</p>
                    <ExerciseSolution>
                        <p>全平方和は <InlineMath math="(25 + 1 + 16)/9 = 14/3" /> である。決定係数は <InlineMath math="1 - (1/6)/(14/3) = 27/28" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={3}>
                    <p>ロジスティック回帰で切片が <InlineMath math="-2" />、傾きが <InlineMath math="0.5" /> とする。<InlineMath math="x = 4" /> のときの成功確率と、<InlineMath math="x" /> が <InlineMath math="1" /> 増えるときのオッズの比を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = 4" /> では線形予測子が <InlineMath math="0" /> なので、成功確率は <InlineMath math="1/2" /> である。オッズの比は <InlineMath math="e^{0.5} \approx 1.65" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="8" number={4}>
                    <p>原点を通る回帰 <InlineMath math="y_i = \beta x_i + \varepsilon_i" />（誤差は平均 <InlineMath math="0" />、分散 <InlineMath math="\sigma^2" /> で無相関）の最小二乗推定量とその分散を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \sum (y_i - \beta x_i)^2" /> を微分して <InlineMath math="0" /> とおくと <InlineMath math="\displaystyle \hat{\beta} = \sum x_i y_i / \sum x_i^2" /> を得る。<InlineMath math="y_i" /> は無相関で分散 <InlineMath math="\sigma^2" /> だから、分散は <InlineMath math="\displaystyle \sigma^2 / \sum x_i^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={5}>
                    <p>定数の列を含む線形回帰で、残差の和が <InlineMath math="0" /> であり、当てはめ値と残差が直交することを示せ。</p>
                    <ExerciseSolution>
                        <p>正規方程式より <InlineMath math="X^\top e = 0" /> である。定数の列と <InlineMath math="e" /> の内積は残差の和だから、<InlineMath math="0" /> である。当てはめ値は <InlineMath math="X \hat{\beta}" /> なので、<InlineMath math="\hat{y}^\top e = \hat{\beta}^\top X^\top e = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={6}>
                    <p><InlineMath math="x" /> の値が <InlineMath math="0, 1, 2" /> の単回帰のてこ比を求め、和を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\bar{x} = 1" />、<InlineMath math="\displaystyle \sum (x_i - \bar{x})^2 = 2" /> である。<InlineMath math="h_{ii} = 1/3 + (x_i - 1)^2/2" /> より、値は <InlineMath math="5/6, 1/3, 5/6" /> で、和は <InlineMath math="2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={7}>
                    <p>説明変数が <InlineMath math="0" /> か <InlineMath math="1" /> の値だけをとるポアソン回帰 <InlineMath math="\log \mu_i = \beta_0 + \beta_1 x_i" /> の最尤推定量を求めよ。各群の標本平均 <InlineMath math="\bar{y}_0, \bar{y}_1" /> は正とする。</p>
                    <ExerciseSolution>
                        <p>尤度方程式は <InlineMath math="\displaystyle \sum (y_i - \mu_i) = 0" /> と <InlineMath math="\displaystyle \sum x_i (y_i - \mu_i) = 0" /> である。第2式は <InlineMath math="x = 1" /> の群で <InlineMath math="\mu = \bar{y}_1" /> を、2式の差は <InlineMath math="x = 0" /> の群で <InlineMath math="\mu = \bar{y}_0" /> を与える。よって次を得る。</p>
                        <BlockMath math="\hat{\beta}_0 = \log \bar{y}_0, \quad \hat{\beta}_1 = \log \frac{\bar{y}_1}{\bar{y}_0}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="8" number={8}>
                    <p>線形回帰モデルで、<InlineMath math="\hat{\beta}" /> と残差 <InlineMath math="e" /> が無相関であることを示し、正規線形モデルでは独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\hat{\beta} - \beta = (X^\top X)^{-1} X^\top \varepsilon" />、<InlineMath math="e = (I - H) \varepsilon" /> である。共分散行列は次のとおりである。</p>
                        <BlockMath math="\sigma^2 (X^\top X)^{-1} X^\top (I - H) = 0" />
                        <p className="mt-2">ここで <InlineMath math="X^\top H = X^\top" /> を使った。正規線形モデルでは <InlineMath math="(\hat{\beta}, e)" /> は正規ベクトルの1次変換で、多変量正規分布に従う。共分散がブロック対角なので特性関数が2つの部分の積になり、<InlineMath math="\hat{\beta}" /> と <InlineMath math="e" /> は独立である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={9}>
                    <p>説明変数の列を1つ追加しても残差平方和は増えないことを示せ。また、自由度調整済み決定係数が増えるのは、追加した係数の F 値が <InlineMath math="1" /> より大きいとき、かつそのときに限ることを示せ。ただし追加後も行列の階数は列の数に等しく、追加後の残差平方和は正とする。</p>
                    <ExerciseSolution>
                        <p>追加前の列の数を <InlineMath math="p" />、残差平方和を <InlineMath math="\mathrm{RSS}_0" />、追加後を <InlineMath math="\mathrm{RSS}_1" /> とする。追加前の係数は、追加した係数を <InlineMath math="0" /> にした場合にあたる。より広い範囲で最小化するので <InlineMath math="\mathrm{RSS}_1 \leq \mathrm{RSS}_0" /> である。</p>
                        <p className="mt-2">調整済み決定係数が増えることは、次の不等式と同じである。</p>
                        <BlockMath math="\frac{\mathrm{RSS}_1}{n-p-1} < \frac{\mathrm{RSS}_0}{n-p}" />
                        <p className="mt-2">両辺を整理すると <InlineMath math="(n-p) \, \mathrm{RSS}_1 < (n-p-1) \, \mathrm{RSS}_0" /> となる。移項すると次を得る。</p>
                        <BlockMath math="\frac{\mathrm{RSS}_0 - \mathrm{RSS}_1}{\mathrm{RSS}_1/(n-p-1)} > 1" />
                        <p className="mt-2">左辺は追加した係数が <InlineMath math="0" /> という制約の F 値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="\lambda > 0" /> とする。<InlineMath math="|y - X\beta|^2 + \lambda |\beta|^2" /> を最小にするのは <InlineMath math="(X^\top X + \lambda I)^{-1} X^\top y" /> であることを示せ。また <InlineMath math="y \sim N(X \beta, \sigma^2 I)" />、事前分布 <InlineMath math="\beta \sim N(0, (\sigma^2/\lambda) I)" /> のとき、これが事後平均であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M = X^\top X + \lambda I" /> は正定値である。<InlineMath math="b = M^{-1} X^\top y" /> として平方完成すると、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} & |y - X \beta|^2 + \lambda |\beta|^2 \\ &= (\beta - b)^\top M (\beta - b) + c \end{aligned}" />
                        <p className="mt-2">ここで <InlineMath math="c" /> は <InlineMath math="\beta" /> によらない。<InlineMath math="M" /> が正定値だから、最小点は <InlineMath math="b" /> だけである。</p>
                        <p className="mt-2">事後密度は尤度と事前密度の積に比例し、指数部は上の式の <InlineMath math="-1/(2\sigma^2)" /> 倍である。よって事後分布は平均 <InlineMath math="b" />、共分散 <InlineMath math="\sigma^2 M^{-1}" /> の多変量正規分布で、事後平均は <InlineMath math="b" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
