import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_5_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>関数 <InlineMath math="f : \mathbb{R}^n \to (-\infty, +\infty]" /> が凸であること、下半連続であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>凸であるとは、すべての <InlineMath math="x, y" /> と <InlineMath math="0 \le t \le 1" /> で <InlineMath math="f((1-t)x + ty) \le (1-t)f(x) + tf(y)" /> が成り立つことである。下半連続であるとは、<InlineMath math="x_k \to x" /> ならば <InlineMath math="\displaystyle f(x) \le \liminf f(x_k)" /> が成り立つことである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="f(0) = a" />、<InlineMath math="x \ne 0" /> で <InlineMath math="f(x) = 0" /> とする <InlineMath math="\mathbb{R}" /> 上の関数が下半連続になる実数 <InlineMath math="a" /> の範囲を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0" /> に近づく点列での下極限は <InlineMath math="0" /> なので、条件は <InlineMath math="a \le 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="f(x) = x^2" /> は強凸であることを確かめ、強凸性の定数 <InlineMath math="\mu" /> の最大値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) - \mu x^2/2 = (1 - \mu/2)x^2" /> が凸であることが条件なので、<InlineMath math="\mu \le 2" /> である。最大値は <InlineMath math="2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="f(x_1, x_2) = x_1^2 + x_1x_2 + x_2^2" /> が強凸であることを示し、最大の定数 <InlineMath math="\mu" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>ヘッセ行列は、対角成分が <InlineMath math="2" />、非対角成分が <InlineMath math="1" /> の対称行列で、固有値は <InlineMath math="1" /> と <InlineMath math="3" /> である。<InlineMath math="f - \mu\|x\|^2/2" /> のヘッセ行列が半正定値である条件は <InlineMath math="\mu \le 1" /> なので、最大値は <InlineMath math="\mu = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="f(x) = \sqrt{1 + x^2}" /> が凸かつ定数 <InlineMath math="1" /> のリプシッツ連続であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f''(x) = (1+x^2)^{-3/2} > 0" /> なので凸である。<InlineMath math="|f'(x)| = |x|/\sqrt{1+x^2} < 1" /> なので、平均値の定理より定数 <InlineMath math="1" /> のリプシッツ連続である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="a_1, \ldots, a_m \in \mathbb{R}^n" />、<InlineMath math="b_i \in \mathbb{R}" /> とする。<InlineMath math="\displaystyle f(x) = \max_i(\langle a_i, x\rangle + b_i)" /> が閉凸関数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> のエピグラフは</p>
                        <BlockMath math="\bigcap_{i}\{(x,r) \mid \langle a_i, x\rangle + b_i \le r\}" />
                        <p>である。各集合は閉半空間なので、共通部分は閉凸集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="f(x) = e^x" /> は <InlineMath math="\mathbb{R}" /> 上で下に有界で狭義凸だが、最小点をもたないことを確かめよ。この関数が満たさない条件は何か。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f > 0" /> で <InlineMath math="x \to -\infty" /> のとき <InlineMath math="f \to 0" /> なので、下限 <InlineMath math="0" /> は達成されない。<InlineMath math="x \to -\infty" /> で <InlineMath math="f" /> が <InlineMath math="+\infty" /> に発散しない、すなわち強圧的でない。強凸でもない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="f" /> を開凸集合 <InlineMath math="U \subset \mathbb{R}^n" /> 上の微分可能な関数とする。<InlineMath math="f" /> が凸であることと、すべての <InlineMath math="x, y \in U" /> で <InlineMath math="f(y) \ge f(x) + \langle\nabla f(x), y - x\rangle" /> であることは同値であることを証明せよ。（Theorem 3.1-1）</p>
                    <ExerciseSolution>
                        <p>凸ならば <InlineMath math="0 < t \le 1" /> で</p>
                        <BlockMath math="\frac{f(x + t(y - x)) - f(x)}{t} \le f(y) - f(x)" />
                        <p>であり、<InlineMath math="t \to 0" /> とすると不等式を得る。逆に不等式が成り立つとし、<InlineMath math="z = (1-t)x + ty" /> とする。<InlineMath math="f(x) \ge f(z) + \langle\nabla f(z), x - z\rangle" /> に <InlineMath math="1 - t" />、<InlineMath math="y" /> についての式に <InlineMath math="t" /> を掛けて足すと、内積の項は <InlineMath math="(1-t)x + ty - z = 0" /> より消え、<InlineMath math="(1-t)f(x) + tf(y) \ge f(z)" /> となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="f" /> を下半連続な真の関数とし、<InlineMath math="\|x\| \to \infty" /> のとき <InlineMath math="f(x) \to +\infty" /> とする。<InlineMath math="f" /> が最小点をもつことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x_0) < \infty" /> となる <InlineMath math="x_0" /> をとる。仮定より、ある <InlineMath math="R" /> で <InlineMath math="\|x\| > R" /> ならば <InlineMath math="f(x) > f(x_0)" /> である。下限は閉球 <InlineMath math="\|x\| \le R" /> 上の下限に等しい。その球の点列 <InlineMath math="x_k" /> で <InlineMath math="f(x_k) \to \inf f" /> となるものをとり、部分列で <InlineMath math="x_k \to x^*" /> とする。下半連続性より</p>
                        <BlockMath math="f(x^*) \le \liminf_{k} f(x_k) = \inf f" />
                        <p>である。<InlineMath math="f(x^*) > -\infty" /> なので下限は有限で、<InlineMath math="x^*" /> は最小点である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}^n" /> 上の有限な凸関数で、<InlineMath math="|f(x)| \le M" /> が閉球 <InlineMath math="\|x\| \le 2r" /> で成り立つとする。<InlineMath math="\|x\|, \|y\| \le r" /> で</p>
                    <BlockMath math="|f(x) - f(y)| \le \frac{2M}{r}\|x - y\|" />
                    <p>を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \ne y" /> とし、<InlineMath math="u = (y - x)/\|y - x\|" />、<InlineMath math="z = y + ru" /> とする。<InlineMath math="\|z\| \le 2r" /> である。<InlineMath math="y = (1-t)x + tz" />、<InlineMath math="t = \|y - x\|/(\|y - x\| + r)" /> と書けるので、凸性より</p>
                        <BlockMath math="\begin{aligned} f(y) - f(x) &\le t(f(z) - f(x)) \\ &\le \frac{2M}{r}\|y - x\| \end{aligned}" />
                        <p>である。<InlineMath math="x" /> と <InlineMath math="y" /> を入れ替えて結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
