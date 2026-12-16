import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_20_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>成功確率の事前分布を <InlineMath math="\mathrm{Be}(1,1)" /> とする。<InlineMath math="10" /> 回中 <InlineMath math="7" /> 回成功したときの事後分布と事後平均を求めよ。</p>
                    <ExerciseSolution>
                        <p>事後分布は <InlineMath math="\mathrm{Be}(1+7, 1+3) = \mathrm{Be}(8, 4)" /> で、事後平均は <InlineMath math="8/12 = 2/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p>分散 <InlineMath math="4" /> の正規母集団から <InlineMath math="16" /> 個を観測して標本平均が <InlineMath math="1.25" /> であった。平均の事前分布を <InlineMath math="N(0,1)" /> とするとき、事後分布を求めよ。</p>
                    <ExerciseSolution>
                        <p>事後分布は正規分布で、平均は <InlineMath math="16 \cdot 1.25 / (16 + 4) = 1" />、分散は <InlineMath math="4/(16+4) = 0.2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p>事後分布が <InlineMath math="\mathrm{Be}(8, 4)" /> のとき、事後密度が最大になる点（事後最頻値）を求めよ。</p>
                    <ExerciseSolution>
                        <p>密度は <InlineMath math="\theta^7 (1-\theta)^3" /> に比例する。対数を微分して <InlineMath math="0" /> とおくと <InlineMath math="7/\theta = 3/(1-\theta)" /> で、<InlineMath math="\theta = 0.7" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>平均 <InlineMath math="\lambda" /> のポアソン分布の標本で、事前分布をガンマ分布 <InlineMath math="\mathrm{Ga}(a, b)" />（率 <InlineMath math="b" />）とする。事後分布と事後平均を求めよ。</p>
                    <ExerciseSolution>
                        <p>尤度は <InlineMath math="\displaystyle \lambda^{\sum x_i} e^{-n \lambda}" /> に、事前密度は <InlineMath math="\lambda^{a-1} e^{-b \lambda}" /> に比例する。積は <InlineMath math="\displaystyle \mathrm{Ga}(a + \sum x_i, b + n)" /> の密度に比例する。事後平均は <InlineMath math="\displaystyle (a + \sum x_i)/(b+n)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="X" /> が <InlineMath math="N(\theta, 1)" /> に従うとき、推定量 <InlineMath math="cX" /> の事前分布 <InlineMath math="N(0, \tau^2)" /> に関する2乗損失のベイズリスクを求め、最小にする <InlineMath math="c" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>リスクは <InlineMath math="c^2 + (1-c)^2 \theta^2" /> なので、ベイズリスクは <InlineMath math="c^2 + (1-c)^2 \tau^2" /> である。<InlineMath math="c" /> で微分して <InlineMath math="0" /> とおくと <InlineMath math="c = \tau^2/(1+\tau^2)" /> を得る。最小値は <InlineMath math="\tau^2/(1+\tau^2)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p>損失が <InlineMath math="w(\theta) (\theta - a)^2" />（<InlineMath math="w > 0" />）のとき、ベイズ推定量を事後分布の期待値で表せ。</p>
                    <ExerciseSolution>
                        <p>事後期待損失 <InlineMath math="E[w(\theta) (\theta - a)^2 \mid x]" /> は <InlineMath math="a" /> の2次式である。<InlineMath math="a" /> で微分して <InlineMath math="0" /> とおくと次を得る。</p>
                        <BlockMath math="a = \frac{E [w(\theta) \, \theta \mid x]}{E [w(\theta) \mid x]}" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p>大きさ <InlineMath math="16" /> のベルヌーイ標本で成功の回数を <InlineMath math="t" /> とする。推定量 <InlineMath math="(t+2)/20" /> の2乗損失のリスクが <InlineMath math="p" /> によらないことを確かめ、値を求めよ。</p>
                    <ExerciseSolution>
                        <p>偏りは <InlineMath math="(2 - 4p)/20" />、分散は <InlineMath math="16 p (1-p)/400" /> である。平均二乗誤差は次のとおりである。</p>
                        <BlockMath math="\frac{16 p (1-p) + (2 - 4p)^2}{400} = \frac{4}{400} = 0.01" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>事前分布 <InlineMath math="\pi" /> に関するベイズ決定関数 <InlineMath math="\delta" /> のリスクが <InlineMath math="\theta" /> によらず一定で有限ならば、<InlineMath math="\delta" /> はミニマックスであることを示せ。</p>
                    <ExerciseSolution>
                        <p>一定のリスクを <InlineMath math="c" /> とする。任意の決定関数 <InlineMath math="\delta'" /> について、最大値は平均以上だから、次が成り立つ。</p>
                        <BlockMath math="\sup_\theta R(\theta, \delta') \geq r(\pi, \delta') \geq r(\pi, \delta) = c" />
                        <p className="mt-2"><InlineMath math="\displaystyle \sup_\theta R(\theta, \delta) = c" /> なので、<InlineMath math="\delta" /> は最悪のリスクが最小である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="X \sim N_p(\theta, I)" />（<InlineMath math="p \geq 3" />）とし、<InlineMath math="\delta_c(X) = (1 - c/|X|^2) X" /> とする。<InlineMath math="0 < c < 2 (p-2)" /> ならば、<InlineMath math="\delta_c" /> が2乗損失で <InlineMath math="X" /> を優越することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h(x) = x/|x|^2" /> とおく。リスクを展開すると次を得る。</p>
                        <BlockMath math="R(\theta, \delta_c) = p - 2c \, E [(X - \theta)^\top h(X)] + c^2 E |h|^2" />
                        <p className="mt-2">スタインの恒等式（滑らかな近似と収束定理を使う）より <InlineMath math="E [(X-\theta)^\top h(X)] = (p-2) E |X|^{-2}" /> で、<InlineMath math="|h|^2 = |x|^{-2}" /> である。よって次が成り立つ。</p>
                        <BlockMath math="R(\theta, \delta_c) = p - c (2p - 4 - c) \, E |X|^{-2}" />
                        <p className="mt-2"><InlineMath math="0 < c < 2 (p-2)" /> ならば第2項の係数は正で、<InlineMath math="E |X|^{-2}" /> は有限な正の値である。よってすべての <InlineMath math="\theta" /> でリスクは <InlineMath math="p" /> より小さい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="\theta" /> は2乗可積分な事前分布に従うとし、2乗損失のベイズ推定量を <InlineMath math="\delta(X) = E [\theta \mid X]" /> とする。<InlineMath math="\delta" /> が不偏、すなわち <InlineMath math="E [\delta(X) \mid \theta] = \theta" /> ならば、<InlineMath math="E (\delta(X) - \theta)^2 = 0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>塔の性質を2通りに使う。<InlineMath math="X" /> で条件づけると、次が成り立つ。</p>
                        <BlockMath math="E [\delta \theta] = E [\delta \, E [\theta \mid X]] = E \delta^2" />
                        <p className="mt-2"><InlineMath math="\theta" /> で条件づけると、不偏性より次が成り立つ。</p>
                        <BlockMath math="E [\delta \theta] = E [\theta \, E [\delta \mid \theta]] = E \theta^2" />
                        <p className="mt-2">よって <InlineMath math="E (\delta - \theta)^2 = E \delta^2 - 2 E [\delta \theta] + E \theta^2 = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
