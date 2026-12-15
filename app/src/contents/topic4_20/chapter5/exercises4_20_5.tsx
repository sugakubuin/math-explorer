import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_20_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>標準偏差が <InlineMath math="2" /> と分かっている正規母集団から <InlineMath math="100" /> 個を観測し、標本平均が <InlineMath math="10" /> であった。母平均の95パーセント信頼区間を求めよ。</p>
                    <ExerciseSolution>
                        <p>区間は <InlineMath math="10 \pm 1.96 \cdot 2/10" /> で、<InlineMath math="[9.608, 10.392]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p>分散が未知の正規母集団で、<InlineMath math="n = 9" />、<InlineMath math="\bar{x} = 5" />、<InlineMath math="s = 3" /> であった。<InlineMath math="t_8" /> の上側2.5パーセント点を <InlineMath math="2.306" /> として、95パーセント信頼区間を求めよ。</p>
                    <ExerciseSolution>
                        <p>区間は <InlineMath math="5 \pm 2.306 \cdot 3/3" /> で、<InlineMath math="[2.694, 7.306]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p>指数分布の標本で <InlineMath math="n = 5" />、<InlineMath math="\displaystyle \sum x_i = 20" /> であった。<InlineMath math="\chi^2_{10}" /> の下側と上側の2.5パーセント点を <InlineMath math="3.247" />、<InlineMath math="20.483" /> として、率 <InlineMath math="\lambda" /> の95パーセント信頼区間を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle 2 \lambda \sum X_i" /> は <InlineMath math="\chi^2_{10}" /> に従う。不等式を解くと区間は <InlineMath math="[3.247/40, \, 20.483/40]" /> で、約 <InlineMath math="[0.081, 0.512]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>区間 <InlineMath math="(0, \theta)" /> の一様分布からの大きさ <InlineMath math="n" /> の標本の最大値を <InlineMath math="M" /> とする。<InlineMath math="M/\theta" /> がピボット量であることを示し、<InlineMath math="[M, M \alpha^{-1/n}]" /> の被覆確率を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < u < 1" /> で <InlineMath math="P(M/\theta \leq u) = u^n" /> で、<InlineMath math="\theta" /> によらない。<InlineMath math="M \leq \theta" /> は常に成り立つので、求める確率は <InlineMath math="P(\theta \leq M \alpha^{-1/n})" /> である。これは <InlineMath math="P(M/\theta \geq \alpha^{1/n}) = 1 - \alpha" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="n = 100" />、標本の割合 <InlineMath math="\hat{p} = 0.1" /> のとき、95パーセントのワルドの区間とウィルソンの区間を求めよ。</p>
                    <ExerciseSolution>
                        <p>ワルドの区間は <InlineMath math="0.1 \pm 1.96 \cdot 0.03" /> で、約 <InlineMath math="[0.041, 0.159]" /> である。ウィルソンの区間は、<InlineMath math="z^2 = 3.8415" /> として中心が約 <InlineMath math="0.115" />、半幅が約 <InlineMath math="0.060" /> で、約 <InlineMath math="[0.055, 0.174]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p>逆正弦変換を使った成功確率 <InlineMath math="p" /> の漸近95パーセント信頼区間の式を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sqrt{n} (\arcsin \sqrt{\hat{p}} - \arcsin \sqrt{p})" /> は <InlineMath math="N(0, 1/4)" /> に分布収束する。端点を <InlineMath math="L = \arcsin \sqrt{\hat{p}} - 1.96/(2 \sqrt{n})" />、<InlineMath math="U = \arcsin \sqrt{\hat{p}} + 1.96/(2 \sqrt{n})" /> とし、<InlineMath math="[0, \pi/2]" /> に制限する。<InlineMath math="p" /> の区間は <InlineMath math="[\sin^2 L, \sin^2 U]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p>事後密度が <InlineMath math="e^{-\theta}" />（<InlineMath math="\theta > 0" />）のとき、95パーセントの最高事後密度区間と等裾区間を求め、長さを比べよ。</p>
                    <ExerciseSolution>
                        <p>密度は減少するので、最高事後密度区間は <InlineMath math="[0, -\log 0.05]" /> で、長さは約 <InlineMath math="3.00" /> である。等裾区間は <InlineMath math="[-\log 0.975, -\log 0.025]" /> で、約 <InlineMath math="[0.025, 3.689]" />、長さは約 <InlineMath math="3.66" /> である。最高事後密度区間の方が短い。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>母集団の分布関数は連続で、<InlineMath math="p" /> 分位点 <InlineMath math="q" />（<InlineMath math="F(q) = p" />）がただ1つに定まるとする。<InlineMath math="j < k" /> について次を示せ。</p>
                    <BlockMath math="P(X_{(j)} \leq q < X_{(k)}) = \sum_{i=j}^{k-1} \binom{n}{i} p^i (1-p)^{n-i}" />
                    <ExerciseSolution>
                        <p><InlineMath math="N" /> を <InlineMath math="q" /> 以下の観測値の個数とする。各観測が <InlineMath math="q" /> 以下である確率は <InlineMath math="F(q) = p" /> で、観測は独立だから、<InlineMath math="N" /> は二項分布 <InlineMath math="(n, p)" /> に従う。<InlineMath math="X_{(j)} \leq q" /> は <InlineMath math="N \geq j" /> と同値で、<InlineMath math="q < X_{(k)}" /> は <InlineMath math="N < k" /> と同値である。よって事象は <InlineMath math="j \leq N < k" /> に等しく、二項分布の確率を足すと主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p>平均 <InlineMath math="\lambda > 0" /> のポアソン分布の標本について、<InlineMath math="\bar{X} \pm z_{\alpha/2} \sqrt{\bar{X}/n}" /> が漸近信頼区間であることを示せ。</p>
                    <ExerciseSolution>
                        <p>中心極限定理より <InlineMath math="\sqrt{n} (\bar{X} - \lambda)/\sqrt{\lambda}" /> は標準正規分布に分布収束する。大数の法則より <InlineMath math="\bar{X} \to \lambda > 0" /> だから、<InlineMath math="\sqrt{\lambda/\bar{X}}" /> は <InlineMath math="1" /> に確率収束する（<InlineMath math="\bar{X} = 0" /> の確率は <InlineMath math="0" /> に近づく）。スルツキーの定理より <InlineMath math="\sqrt{n} (\bar{X} - \lambda)/\sqrt{\bar{X}}" /> も標準正規分布に収束する。この量の絶対値が <InlineMath math="z_{\alpha/2}" /> 以下である確率は <InlineMath math="1 - \alpha" /> に近づき、この事象は <InlineMath math="\lambda" /> が区間に含まれることと同じである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p>データ <InlineMath math="x_1, \dots, x_n" /> はすべて異なるとする。ブートストラップ標本の平均 <InlineMath math="\bar{X}^*" /> の条件付き平均と分散を求め、ブートストラップ標本が最大値を含む確率が <InlineMath math="1 - e^{-1}" /> に収束することを示せ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="X_i^*" /> は経験分布に従うので、平均は <InlineMath math="\bar{x}" />、分散は <InlineMath math="\displaystyle \hat{\sigma}^2 = \sum (x_i - \bar{x})^2/n" /> である。独立性より次を得る。</p>
                        <BlockMath math="E^* \bar{X}^* = \bar{x}, \quad V^*(\bar{X}^*) = \frac{\hat{\sigma}^2}{n}" />
                        <p className="mt-2">最大値はただ1つの点だから、1回の抽出で選ばれない確率は <InlineMath math="1 - 1/n" /> である。<InlineMath math="n" /> 回とも選ばれない確率は <InlineMath math="(1 - 1/n)^n" /> なので、含む確率は <InlineMath math="1 - (1 - 1/n)^n" /> で、<InlineMath math="1 - e^{-1}" /> に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
