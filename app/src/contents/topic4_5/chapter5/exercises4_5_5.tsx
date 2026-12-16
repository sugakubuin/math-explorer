import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_5_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>関数 <InlineMath math="f" /> の共役 <InlineMath math="f^*" /> の定義を述べ、<InlineMath math="f(x) = ax + b" />（<InlineMath math="\mathbb{R}" /> 上）の共役を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle f^*(y) = \sup_x(\langle x, y\rangle - f(x))" /> である。<InlineMath math="f(x) = ax + b" /> では、<InlineMath math="y = a" /> のとき <InlineMath math="-b" />、<InlineMath math="y \ne a" /> のとき <InlineMath math="+\infty" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="f(x) = x^2/2" /> の共役を求め、ヤング＝フェンシェルの不等式を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^*(y) = y^2/2" /> である。不等式は <InlineMath math="x^2/2 + y^2/2 \ge xy" /> で、等号は <InlineMath math="y = x" /> のときに成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="f(x) = |x|" /> の共役と2重共役を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^* = \delta_{[-1,1]}" /> である。<InlineMath math="\displaystyle f^{**}(x) = \sup_{|y|\le1}xy = |x|" /> で、<InlineMath math="f" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="f(x) = e^x" /> の共役を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y > 0" /> では <InlineMath math="x = \log y" /> で最大となり、<InlineMath math="f^*(y) = y\log y - y" /> である。<InlineMath math="y = 0" /> では上限は <InlineMath math="0" />、<InlineMath math="y < 0" /> では <InlineMath math="+\infty" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\mathbb{R}" /> 上の関数 <InlineMath math="f(x) = (x^2 - 1)^2" /> の2重共役（閉凸包）を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f \ge 0" /> で <InlineMath math="x = \pm1" /> で <InlineMath math="0" /> なので、閉凸包は <InlineMath math="[-1,1]" /> で <InlineMath math="0" /> になる。<InlineMath math="|x| > 1" /> では <InlineMath math="f" /> は凸で、傾きは <InlineMath math="x = \pm1" /> で <InlineMath math="0" /> につながる。よって <InlineMath math="f^{**}(x)" /> は <InlineMath math="|x| \le 1" /> で <InlineMath math="0" />、それ以外で <InlineMath math="(x^2-1)^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="Q" /> を正定値対称行列とする。<InlineMath math="f(x) = \langle Qx, x\rangle/2" /> の共役を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\langle x, y\rangle - f(x)" /> は <InlineMath math="x = Q^{-1}y" /> で最大になる。よって</p>
                        <BlockMath math="f^*(y) = \frac12\langle Q^{-1}y, y\rangle" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="f(x) = |x|" /> と <InlineMath math="g(x) = x^2/2" /> の下限畳み込み <InlineMath math="\displaystyle (f \,\square\, g)(x) = \inf_u(f(u) + g(x-u))" /> を求め、その共役が <InlineMath math="f^* + g^*" /> に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>下限は、<InlineMath math="|x| \le 1" /> で <InlineMath math="u = 0" />、<InlineMath math="|x| > 1" /> で <InlineMath math="u = x - \mathrm{sgn}\,x" /> で達成される。値は <InlineMath math="x^2/2" />、<InlineMath math="|x| - 1/2" /> である。この関数の共役は、<InlineMath math="|y| \le 1" /> では <InlineMath math="x = y" /> で最大となり <InlineMath math="y^2/2" />、<InlineMath math="|y| > 1" /> では <InlineMath math="+\infty" /> である。これは <InlineMath math="\delta_{[-1,1]}(y) + y^2/2" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="f" /> を真の関数とする。<InlineMath math="f^*" /> は下半連続な凸関数であること、および <InlineMath math="f^{**} \le f" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^*" /> は、<InlineMath math="x \in \mathrm{dom}\,f" /> にわたるアフィン関数 <InlineMath math="y \mapsto \langle x, y\rangle - f(x)" /> の上限である。そのエピグラフは閉半空間の共通部分なので閉凸である。次に <InlineMath math="x \in \mathrm{dom}\,f" /> では、定義より <InlineMath math="f^*(y) \ge \langle x, y\rangle - f(x)" />、すなわち <InlineMath math="\langle x, y\rangle - f^*(y) \le f(x)" /> がすべての <InlineMath math="y" /> で成り立つ。<InlineMath math="y" /> について上限をとると <InlineMath math="f^{**}(x) \le f(x)" /> である。<InlineMath math="x \notin \mathrm{dom}\,f" /> では右辺は <InlineMath math="+\infty" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" /> に対し、<InlineMath math="y \in \partial f(x)" /> と <InlineMath math="x \in \partial f^*(y)" /> は同値であることを示せ。ここで <InlineMath math="f^{**} = f" /> は用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y \in \partial f(x)" /> は、<InlineMath math="\langle y, z\rangle - f(z) \le \langle y, x\rangle - f(x)" />（すべての <InlineMath math="z" />）と同値で、これは <InlineMath math="f(x) + f^*(y) = \langle x, y\rangle" /> を意味する（不等式 <InlineMath math="\ge" /> は共役の定義から常に成り立つ）。同じ議論を <InlineMath math="f^*" /> に適用すると、<InlineMath math="x \in \partial f^*(y)" /> は <InlineMath math="f^*(y) + f^{**}(x) = \langle x, y\rangle" /> と同値である。<InlineMath math="f^{**} = f" /> なので2条件は一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" /> が <InlineMath math="\mu" />-強凸ならば、<InlineMath math="f^*" /> は全体で有限で微分可能、<InlineMath math="\nabla f^*" /> は定数 <InlineMath math="1/\mu" /> のリプシッツ連続であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="y" /> に対し <InlineMath math="f - \langle y, \cdot\rangle" /> は <InlineMath math="\mu" />-強凸な閉真凸関数なので、最小点 <InlineMath math="x_y" /> がただ1つある。よって <InlineMath math="f^*(y)" /> は有限で、<InlineMath math="\partial f^*(y)" /> は <InlineMath math="y \in \partial f(x)" /> となる <InlineMath math="x" /> の全体、すなわち <InlineMath math="\{x_y\}" /> である。有限凸関数の劣微分が1点なので <InlineMath math="f^*" /> は微分可能で <InlineMath math="\nabla f^*(y) = x_y" /> となる。<InlineMath math="x = x_y" />、<InlineMath math="x' = x_{y'}" /> とすると、<InlineMath math="\partial f" /> の強単調性より</p>
                        <BlockMath math="\mu\|x - x'\|^2 \le \langle y - y', x - x'\rangle" />
                        <p>で、コーシー＝シュワルツの不等式から <InlineMath math="\|x - x'\| \le \|y - y'\|/\mu" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
