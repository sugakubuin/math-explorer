import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_5_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>閉単位球の外の点 <InlineMath math="x" /> の、閉単位球への射影を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P x = x/\|x\|" /> である。単位球の点 <InlineMath math="z" /> に対し <InlineMath math="\|x - z\| \ge \|x\| - \|z\| \ge \|x\| - 1" /> で、等号は <InlineMath math="z = x/\|x\|" /> で成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>凸集合の端点の定義を述べ、正方形 <InlineMath math="[0,1]^2" /> と閉単位円板の端点を求めよ。</p>
                    <ExerciseSolution>
                        <p>凸集合 <InlineMath math="C" /> の点で、<InlineMath math="C" /> の異なる2点を結ぶ線分の内部の点として表せないものを端点という。正方形の端点は4つの頂点である。閉単位円板の端点は、単位円周上のすべての点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>支持関数の定義を述べ、<InlineMath math="\mathbb{R}^n" /> の閉単位球の支持関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \sigma_C(y) = \sup_{x \in C}\langle y, x\rangle" /> である。閉単位球では、コーシー＝シュワルツの不等式より <InlineMath math="\langle y, x\rangle \le \|y\|" /> で、<InlineMath math="y \ne 0" /> なら <InlineMath math="x = y/\|y\|" /> で等号が成り立つ。よって <InlineMath math="\sigma_C(y) = \|y\|" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>点 <InlineMath math="a = (2, 2)" /> と閉単位円板を分離する超平面を1つ与えよ。</p>
                    <ExerciseSolution>
                        <p>射影は <InlineMath math="p = (1,1)/\sqrt2" /> で、法線を <InlineMath math="(1,1)" /> にとれる。円板上では <InlineMath math="x_1 + x_2 \le \sqrt2" />、点 <InlineMath math="a" /> では <InlineMath math="4" /> である。よって直線 <InlineMath math="x_1 + x_2 = 2" /> は両者を狭義に分離する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>行列 <InlineMath math="A" /> の列を <InlineMath math="(1,0)" />、<InlineMath math="(1,1)" /> とする。<InlineMath math="b = (1,2)" /> に対し、<InlineMath math="Ax = b" />、<InlineMath math="x \ge 0" /> が解をもたないことを、ファルカスの補題の証拠ベクトルを与えて示せ。（Theorem 2.3-1）</p>
                    <ExerciseSolution>
                        <p>解は <InlineMath math="x_2 = 2" />、<InlineMath math="x_1 = -1" /> だけなので非負解はない。証拠として <InlineMath math="y = (1,-1)" /> をとると、<InlineMath math="A^\top y = (1, 0) \ge 0" />、<InlineMath math="\langle b, y\rangle = -1 < 0" /> である。もし <InlineMath math="Ax = b" />、<InlineMath math="x \ge 0" /> ならば <InlineMath math="\langle b, y\rangle = \langle x, A^\top y\rangle \ge 0" /> となり矛盾する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>多面体 <InlineMath math="P = \{x \in \mathbb{R}^2 \mid x_1 \ge 0,\ x_2 \ge 0,\ x_1 + x_2 \ge 1\}" /> を、有限個の点の凸包と有限生成錐の和で表せ。（Theorem 2.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E = \mathrm{conv}\{(1,0), (0,1)\}" /> とすると <InlineMath math="P = E + \mathbb{R}^2_+" /> である。右辺が <InlineMath math="P" /> に含まれることは不等式から明らかである。逆に <InlineMath math="x \in P" />、<InlineMath math="s = x_1 + x_2 \ge 1" /> ならば、<InlineMath math="x/s \in E" /> で</p>
                        <BlockMath math="x = \frac{x}{s} + \Bigl(1 - \frac1s\Bigr)x" />
                        <p>の第2項は非負象限に属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="C = \{x \in \mathbb{R}^2 \mid x_2 \ge 0\}" /> の支持関数 <InlineMath math="\displaystyle \sigma_C(y) = \sup_{x\in C}\langle y, x\rangle" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y_1 \ne 0" /> ならば <InlineMath math="x_1" /> を動かして上限は <InlineMath math="+\infty" /> になる。<InlineMath math="y_1 = 0" /> のとき、<InlineMath math="y_2 \le 0" /> なら上限は <InlineMath math="0" />、<InlineMath math="y_2 > 0" /> なら <InlineMath math="+\infty" /> である。よって <InlineMath math="\sigma_C" /> は半直線 <InlineMath math="\{(0,y_2) \mid y_2 \le 0\}" /> の指示関数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="C \subset \mathbb{R}^n" /> を空でない閉凸集合、<InlineMath math="x \in \mathbb{R}^n" /> とする。<InlineMath math="p \in C" /> が <InlineMath math="x" /> にもっとも近い点であることと、すべての <InlineMath math="z \in C" /> で <InlineMath math="\langle x - p, z - p\rangle \le 0" /> であることは同値であることを証明せよ。（Theorem 2.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p" /> がもっとも近いとする。<InlineMath math="z \in C" /> と <InlineMath math="0 < t \le 1" /> に対し <InlineMath math="p + t(z - p) \in C" /> なので</p>
                        <BlockMath math="\|x - p\|^2 \le \|x - p - t(z - p)\|^2" />
                        <p>である。展開して <InlineMath math="t" /> で割ると <InlineMath math="0 \le -2\langle x - p, z - p\rangle + t\|z - p\|^2" /> となり、<InlineMath math="t \to 0" /> とする。逆に不等式が成り立てば</p>
                        <BlockMath math="\begin{aligned} \|x - z\|^2 &= \|x - p\|^2 + \|p - z\|^2 \\ &\quad - 2\langle x - p, z - p\rangle \\ &\ge \|x - p\|^2 \end{aligned}" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>閉凸錐 <InlineMath math="K" /> の極錐を <InlineMath math="K^\circ = \{y \mid \langle y, x\rangle \le 0\ (x \in K)\}" /> とする。<InlineMath math="K^{\circ\circ} = K" /> を証明せよ。（Theorem 2.2-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in K" />、<InlineMath math="y \in K^\circ" /> ならば <InlineMath math="\langle x, y\rangle \le 0" /> なので <InlineMath math="K \subset K^{\circ\circ}" /> である。逆に <InlineMath math="a \notin K" /> とし、<InlineMath math="p" /> を <InlineMath math="a" /> の <InlineMath math="K" /> への射影、<InlineMath math="y = a - p \ne 0" /> とする。射影の特徴づけより、すべての <InlineMath math="z \in K" /> で <InlineMath math="\langle y, z - p\rangle \le 0" /> である。<InlineMath math="z = 0" /> と <InlineMath math="z = 2p" /> を代入すると <InlineMath math="\langle y, p\rangle = 0" /> なので、<InlineMath math="\langle y, z\rangle \le 0" />、すなわち <InlineMath math="y \in K^\circ" /> である。一方 <InlineMath math="\langle y, a\rangle = \langle y, p\rangle + \|y\|^2 > 0" /> なので、<InlineMath math="a \notin K^{\circ\circ}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="C \subset \mathbb{R}^n" /> を空でないコンパクト凸集合、<InlineMath math="c \in \mathbb{R}^n" /> とする。<InlineMath math="C" /> はその端点の凸包に等しいことを用いて、<InlineMath math="\langle c, x\rangle" /> の <InlineMath math="C" /> 上の最大値が <InlineMath math="C" /> の端点で達成されることを証明せよ。（Theorem 2.4-1）</p>
                    <ExerciseSolution>
                        <p>連続関数はコンパクト集合上で最大値をもつので、<InlineMath math="x^* \in C" /> で最大値 <InlineMath math="M" /> をとる。仮定より、端点 <InlineMath math="e_1, \ldots, e_k" /> と <InlineMath math="t_i > 0" />、<InlineMath math="\displaystyle \sum t_i = 1" /> で <InlineMath math="\displaystyle x^* = \sum t_ie_i" /> と書ける。</p>
                        <BlockMath math="M = \langle c, x^*\rangle = \sum_it_i\langle c, e_i\rangle \le M" />
                        <p>である。<InlineMath math="t_i > 0" /> なので、すべての <InlineMath math="i" /> で <InlineMath math="\langle c, e_i\rangle = M" /> となる。よって最大値は端点で達成される。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
