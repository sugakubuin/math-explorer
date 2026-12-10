import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_5_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>凸関数 <InlineMath math="f" /> の点 <InlineMath math="x" />（<InlineMath math="f(x)" /> は有限）における劣勾配と劣微分の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="z" /> で <InlineMath math="f(z) \ge f(x) + \langle g, z - x\rangle" /> を満たす <InlineMath math="g" /> を劣勾配といい、その全体を劣微分 <InlineMath math="\partial f(x)" /> という。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="f(x) = |x - 1|" /> の劣微分を、すべての <InlineMath math="x \in \mathbb{R}" /> で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x < 1" /> で <InlineMath math="\{-1\}" />、<InlineMath math="x = 1" /> で <InlineMath math="[-1,1]" />、<InlineMath math="x > 1" /> で <InlineMath math="\{1\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>区間 <InlineMath math="C = [-1, 2]" /> の指示関数の劣微分（法線錐）を求めよ。</p>
                    <ExerciseSolution>
                        <p>内点では <InlineMath math="\{0\}" />、<InlineMath math="x = -1" /> で <InlineMath math="(-\infty, 0]" />、<InlineMath math="x = 2" /> で <InlineMath math="[0,\infty)" />、<InlineMath math="C" /> の外では空集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="f(x_1,x_2) = \max\{x_1, x_2\}" /> の原点における劣微分と、方向 <InlineMath math="d = (1,-2)" /> の方向微分を求めよ。</p>
                    <ExerciseSolution>
                        <p>原点では2つの関数がともに有効なので、<InlineMath math="\partial f(0)" /> は <InlineMath math="(1,0)" /> と <InlineMath math="(0,1)" /> を結ぶ線分である。方向微分は <InlineMath math="\max\{d_1, d_2\} = 1" /> で、線分上の <InlineMath math="g" /> に対する <InlineMath math="\langle g, d\rangle" /> の最大値と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="f(x) = (x-3)^2/2 + 2|x|" /> の最小点を、劣微分を使って求めよ。</p>
                    <ExerciseSolution>
                        <p>条件は <InlineMath math="0 \in x - 3 + 2\,\partial|x|" /> である。<InlineMath math="x > 0" /> とすると <InlineMath math="x - 3 + 2 = 0" /> より <InlineMath math="x = 1" /> で、条件に合う。<InlineMath math="f" /> は強凸なので、最小点は <InlineMath math="x = 1" /> だけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="x_1 + x_2 \ge 2" /> のもとで <InlineMath math="(x_1^2 + x_2^2)/2" /> を最小化する問題を、法線錐を使った最適性条件で解け。</p>
                    <ExerciseSolution>
                        <p>条件は <InlineMath math="0 \in x + N_C(x)" /> である。最小点は境界 <InlineMath math="x_1 + x_2 = 2" /> にあり、そこでの法線錐は <InlineMath math="\{-\lambda(1,1) \mid \lambda \ge 0\}" /> である。よって <InlineMath math="x = \lambda(1,1)" /> で、<InlineMath math="\lambda = 1" />、<InlineMath math="x = (1,1)" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="f = \delta_C" />、<InlineMath math="g = \delta_D" /> とする。<InlineMath math="C" /> は中心 <InlineMath math="(0,1)" />、半径 <InlineMath math="1" /> の閉円板、<InlineMath math="D" /> は横軸である。原点で <InlineMath math="\partial(f+g) \ne \partial f + \partial g" /> であることを確かめよ。この例で和の公式の仮定は何が破れているか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C \cap D = \{0\}" /> なので <InlineMath math="\partial(f+g)(0) = \mathbb{R}^2" /> である。一方 <InlineMath math="\partial f(0) = \{(0,-t) \mid t \ge 0\}" />、<InlineMath math="\partial g(0)" /> は縦軸なので、和は縦軸だけである。<InlineMath math="\mathrm{ri}\,C" /> と <InlineMath math="\mathrm{ri}\,D" /> が交わらないため、和の公式は使えない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="f" /> を真凸関数、<InlineMath math="x \in \mathrm{dom}\,f" /> とする。<InlineMath math="x" /> が <InlineMath math="f" /> の最小点であることと <InlineMath math="0 \in \partial f(x)" /> が同値であることを示せ。さらに、<InlineMath math="f" /> が狭義凸ならば最小点は高々1つであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \in \partial f(x)" /> は、定義より、すべての <InlineMath math="z" /> で <InlineMath math="f(z) \ge f(x) + \langle 0, z - x\rangle = f(x)" /> であることを意味する。これは <InlineMath math="x" /> が最小点であることそのものである。次に <InlineMath math="x \ne y" /> がともに最小点で最小値が <InlineMath math="m" /> とすると、狭義凸性より</p>
                        <BlockMath math="f\Bigl(\frac{x+y}{2}\Bigr) < \frac{f(x) + f(y)}{2} = m" />
                        <p>となり矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>真凸関数 <InlineMath math="f" /> の劣微分は単調である、すなわち <InlineMath math="g \in \partial f(x)" />、<InlineMath math="h \in \partial f(y)" /> ならば <InlineMath math="\langle g - h, x - y\rangle \ge 0" /> であることを示せ。さらに <InlineMath math="f" /> が定数 <InlineMath math="L" /> のリプシッツ連続な有限関数ならば、すべての劣勾配が <InlineMath math="\|g\| \le L" /> を満たすことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(y) \ge f(x) + \langle g, y - x\rangle" /> と <InlineMath math="f(x) \ge f(y) + \langle h, x - y\rangle" /> を足すと単調性を得る。後半は、<InlineMath math="g \ne 0" /> に対し <InlineMath math="z = x + g/\|g\|" /> とすると</p>
                        <BlockMath math="\|g\| \le f(z) - f(x) \le L\|z - x\| = L" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="f, g" /> を真凸関数とする。包含 <InlineMath math="\partial f(x) + \partial g(x) \subset \partial(f+g)(x)" /> を示せ。また <InlineMath math="g" /> が微分可能な有限凸関数ならば等号が成り立つことを、定義と方向微分を用いて証明せよ。</p>
                    <ExerciseSolution>
                        <p>包含は、2つの劣勾配不等式を足せば得られる。等号を示す。<InlineMath math="v \in \partial(f+g)(x)" />、<InlineMath math="a = \nabla g(x)" /> とする。<InlineMath math="z \in \mathrm{dom}\,f" />、<InlineMath math="x_t = x + t(z - x)" /> に対し</p>
                        <BlockMath math="\begin{aligned} &f(x_t) - f(x) + g(x_t) - g(x) \\ &\quad \ge t\langle v, z - x\rangle \end{aligned}" />
                        <p>である。凸性より <InlineMath math="f(x_t) - f(x) \le t(f(z) - f(x))" /> なので、<InlineMath math="t" /> で割って <InlineMath math="t \to 0" /> とすると</p>
                        <BlockMath math="f(z) - f(x) \ge \langle v - a, z - x\rangle" />
                        <p>を得る。よって <InlineMath math="v - a \in \partial f(x)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
