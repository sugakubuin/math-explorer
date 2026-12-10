import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_5_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="\mathbb{R}^n" /> の凸集合の定義を述べ、閉半空間 <InlineMath math="\{x \mid \langle a, x\rangle \le b\}" /> が凸であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>任意の2点を結ぶ線分を含む集合を凸集合という。<InlineMath math="x, y" /> が半空間に属し <InlineMath math="0 \le t \le 1" /> ならば</p>
                        <BlockMath math="\begin{aligned} &\langle a, (1-t)x + ty\rangle \\ &\quad \le (1-t)b + tb = b \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>凸錐の定義を述べ、非負象限 <InlineMath math="\mathbb{R}^2_+" /> の極錐 <InlineMath math="\{y \mid \langle y, x\rangle \le 0\ (x \in \mathbb{R}^2_+)\}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>凸集合であって、任意の正の定数倍で閉じている集合を凸錐という。<InlineMath math="x = (1,0), (0,1)" /> を代入すると <InlineMath math="y_1 \le 0" />、<InlineMath math="y_2 \le 0" /> が必要で、このとき <InlineMath math="\langle y, x\rangle \le 0" /> はすべての <InlineMath math="x \ge 0" /> で成り立つ。よって極錐は <InlineMath math="\{y \mid y_1 \le 0,\ y_2 \le 0\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>集合 <InlineMath math="C = \{(s, 0) \mid 0 \le s \le 1\} \subset \mathbb{R}^2" /> の内部と相対的内部を求めよ。</p>
                    <ExerciseSolution>
                        <p>内部は空である。アフィン包は横軸なので、相対的内部は <InlineMath math="\{(s,0) \mid 0 < s < 1\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="C = \{x \in \mathbb{R}^2 \mid x_1 > 0,\ x_1x_2 \ge 1\}" /> が凸集合であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x, y \in C" />、<InlineMath math="0 \le t \le 1" /> とする。<InlineMath math="x_2 \ge 1/x_1" />、<InlineMath math="y_2 \ge 1/y_1" /> と、<InlineMath math="s \mapsto 1/s" /> の <InlineMath math="s > 0" /> での凸性より</p>
                        <BlockMath math="\begin{aligned} (1-t)x_2 + ty_2 &\ge \frac{1-t}{x_1} + \frac{t}{y_1} \\ &\ge \frac{1}{(1-t)x_1 + ty_1} \end{aligned}" />
                        <p>である。第1成分は正なので、凸結合は <InlineMath math="C" /> に属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>集合 <InlineMath math="S = \{(0,0), (1,0), (0,1), (1,1), (1/2, 1/2)\}" /> の凸包の端点をすべて求め、点 <InlineMath math="(1/2,1/2)" /> を <InlineMath math="S" /> の3点以下の凸結合で表せ。</p>
                    <ExerciseSolution>
                        <p>凸包は正方形 <InlineMath math="[0,1]^2" /> で、端点は4つの頂点である。</p>
                        <BlockMath math="(1/2,1/2) = \frac12(0,0) + \frac12(1,1)" />
                        <p>と、2点の凸結合で表せる（Theorem 1.3-2 が保証する個数は <InlineMath math="3" /> 以下である）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="\mathbb{R}^2" /> の4点 <InlineMath math="(0,0)" />、<InlineMath math="(2,0)" />、<InlineMath math="(0,2)" />、<InlineMath math="(1/2,1/2)" /> を、凸包が交わる2組に分けよ。（Theorem 1.3-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{(1/2,1/2)\}" /> と残りの3点に分ける。</p>
                        <BlockMath math="\begin{aligned} (1/2,1/2) &= \tfrac12(0,0) + \tfrac14(2,0) \\ &\quad + \tfrac14(0,2) \end{aligned}" />
                        <p>なので、1点は3点の凸包に含まれる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="C = \{x \in \mathbb{R}^3 \mid x_i \ge 0,\ x_1 + x_2 + x_3 = 1\}" /> のアフィン包、内部、相対的内部、次元を求めよ。</p>
                    <ExerciseSolution>
                        <p>アフィン包は平面 <InlineMath math="x_1 + x_2 + x_3 = 1" /> で、次元は <InlineMath math="2" /> である。<InlineMath math="C" /> はこの平面に含まれるので、<InlineMath math="\mathbb{R}^3" /> での内部は空である。相対的内部は、すべての成分が正である点の全体である。成分に <InlineMath math="0" /> がある点では、平面内のどれだけ近くにも負の成分をもつ点がある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="\mathbb{R}^n" /> の <InlineMath math="n+2" /> 個の点は、凸包が交わる2つの組に分けられることを証明せよ。（Theorem 1.3-3）</p>
                    <ExerciseSolution>
                        <p>点を <InlineMath math="x_1, \ldots, x_{n+2}" /> とする。<InlineMath math="\mathbb{R}^{n+1}" /> の <InlineMath math="n+2" /> 個のベクトル <InlineMath math="(x_i, 1)" /> は1次従属なので、すべては <InlineMath math="0" /> でない <InlineMath math="\lambda_i" /> で</p>
                        <BlockMath math="\sum_i\lambda_ix_i = 0, \qquad \sum_i\lambda_i = 0" />
                        <p>を満たすものがある。<InlineMath math="I = \{i \mid \lambda_i > 0\}" />、<InlineMath math="J" /> をその残りとすると、<InlineMath math="I" /> は空でなく、<InlineMath math="\displaystyle s = \sum_{i\in I}\lambda_i > 0" /> である。</p>
                        <BlockMath math="p = \sum_{i\in I}\frac{\lambda_i}{s}x_i = \sum_{j\in J}\frac{-\lambda_j}{s}x_j" />
                        <p>の両辺はどちらも凸結合なので、<InlineMath math="p" /> は2つの組の凸包の両方に属する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="C \subset \mathbb{R}^n" /> を凸集合、<InlineMath math="x \in \mathrm{int}\,C" />、<InlineMath math="y \in \overline{C}" />、<InlineMath math="0 \le t < 1" /> とする。<InlineMath math="(1-t)x + ty \in \mathrm{int}\,C" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B(x, r) \subset C" /> とする。<InlineMath math="z = (1-t)x + ty" />、<InlineMath math="\rho = (1-t)r/2" /> とおき、<InlineMath math="\|w - z\| < \rho" /> とする。<InlineMath math="y' \in C" /> を <InlineMath math="t\|y' - y\| < \rho" /> となるようにとる。</p>
                        <BlockMath math="x' = x + \frac{(w - z) - t(y' - y)}{1-t}" />
                        <p>とすると <InlineMath math="\|x' - x\| < 2\rho/(1-t) = r" /> なので <InlineMath math="x' \in C" /> である。<InlineMath math="w = (1-t)x' + ty'" /> となるので <InlineMath math="w \in C" /> である。よって <InlineMath math="B(z,\rho) \subset C" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="U \subset \mathbb{R}^n" /> を開集合とする。凸集合 <InlineMath math="C" /> の内部が凸であることを示し、それを用いて <InlineMath math="U" /> の凸包 <InlineMath math="\mathrm{conv}\,U" /> が開集合であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x, y" /> が <InlineMath math="C" /> の内点で、半径 <InlineMath math="r" /> の開球 <InlineMath math="B(x,r)" />、<InlineMath math="B(y,r)" /> が <InlineMath math="C" /> に含まれるとする。<InlineMath math="z = (1-t)x + ty" />、<InlineMath math="\|h\| < r" /> ならば</p>
                        <BlockMath math="z + h = (1-t)(x+h) + t(y+h) \in C" />
                        <p>なので、<InlineMath math="z" /> も内点である。よって内部は凸である。次に <InlineMath math="C = \mathrm{conv}\,U" /> とする。<InlineMath math="U" /> は開集合で <InlineMath math="C" /> に含まれるので、<InlineMath math="U \subset \mathrm{int}\,C" /> である。<InlineMath math="\mathrm{int}\,C" /> は <InlineMath math="U" /> を含む凸集合だから、凸包の最小性より <InlineMath math="C \subset \mathrm{int}\,C" /> となる。したがって <InlineMath math="C" /> は開集合である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
