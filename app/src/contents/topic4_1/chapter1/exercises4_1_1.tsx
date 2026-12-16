import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>ベクトル空間 <InlineMath math="X" /> 上のノルムが満たすべき3つの条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="x, y \in X" />、<InlineMath math="\alpha \in \mathbb{K}" /> に対して、(1) 正定値性：<InlineMath math="\|x\| = 0" /> と <InlineMath math="x = 0" /> が同値、(2) 斉次性：<InlineMath math="\|\alpha x\| = |\alpha|\,\|x\|" />、(3) 三角不等式：<InlineMath math="\|x+y\| \le \|x\| + \|y\|" />、を満たすことである（Definition 1.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>2つのノルムが同値であることの定義を述べよ。また、<InlineMath math="\mathbb{K}^n" /> の <InlineMath math="\|\cdot\|_1" /> と <InlineMath math="\|\cdot\|_\infty" /> が同値であることを不等式で示せ。</p>
                    <ExerciseSolution>
                        <p>定数 <InlineMath math="c, C > 0" /> があって、すべての <InlineMath math="x" /> で <InlineMath math="c\|x\| \le \|x\|' \le C\|x\|" /> となることである（Definition 1.4-1）。成分ごとの評価から</p>
                        <BlockMath math="\|x\|_\infty \le \|x\|_1 \le n\|x\|_\infty" />
                        <p>が成り立つので、同値である（Example 1.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>数列 <InlineMath math="x_n = n^{-2/3}" /> は <InlineMath math="\ell^1" />、<InlineMath math="\ell^2" />、<InlineMath math="c_0" /> のどれに属するか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \sum n^{-2/3}" /> は指数が <InlineMath math="1" /> 以下なので発散し、<InlineMath math="x \notin \ell^1" /> である。<InlineMath math="\displaystyle \sum n^{-4/3}" /> は収束するので <InlineMath math="x \in \ell^2" /> である。<InlineMath math="x_n \to 0" /> なので <InlineMath math="x \in c_0" /> である（Definition 1.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="C[0,1]" /> の関数 <InlineMath math="f(t) = t - t^2" /> について、<InlineMath math="\|f\|_\infty" />、<InlineMath math="\|f\|_1" />、<InlineMath math="\|f\|_2" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f \ge 0" /> で、最大値は <InlineMath math="t = 1/2" /> でとるので <InlineMath math="\|f\|_\infty = 1/4" /> である。</p>
                        <BlockMath math="\|f\|_1 = \int_0^1 (t - t^2)\,dt = \frac{1}{6}" />
                        <p>また</p>
                        <BlockMath math="\begin{aligned} \|f\|_2^2 &= \int_0^1 (t^2 - 2t^3 + t^4)\,dt \\ &= \frac13 - \frac12 + \frac15 = \frac{1}{30} \end{aligned}" />
                        <p>より <InlineMath math="\|f\|_2 = 1/\sqrt{30}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="f_n(t) = \sqrt{n}\, t^n" />（<InlineMath math="0 \le t \le 1" />）は、<InlineMath math="L^1(0,1)" /> と <InlineMath math="L^2(0,1)" /> のそれぞれで <InlineMath math="0" /> に収束するかを調べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L^1" /> では</p>
                        <BlockMath math="\|f_n\|_1 = \frac{\sqrt{n}}{n+1} \to 0" />
                        <p>なので <InlineMath math="0" /> に収束する。<InlineMath math="L^2" /> では</p>
                        <BlockMath math="\|f_n\|_2^2 = \int_0^1 n t^{2n}\,dt = \frac{n}{2n+1} \to \frac12" />
                        <p>なので <InlineMath math="0" /> に収束しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="C[0,1]" /> において <InlineMath math="M = \{ f \mid f(0) = 0 \}" /> は、一様ノルムに関して閉部分空間であることを示せ。また、<InlineMath math="\|\cdot\|_1" /> に関しては閉でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>一様ノルムの場合、<InlineMath math="f_n \in M" /> が <InlineMath math="f" /> に一様収束すれば <InlineMath math="\displaystyle f(0) = \lim f_n(0) = 0" /> なので <InlineMath math="f \in M" /> である（Proposition 1.3-2）。線形性は明らかに定義から従う。</p>
                        <p><InlineMath math="\|\cdot\|_1" /> の場合、<InlineMath math="f_n(t) = \min(nt, 1)" /> は <InlineMath math="M" /> に属し、定数関数 <InlineMath math="1" /> に対して <InlineMath math="\|f_n - 1\|_1 = 1/(2n) \to 0" /> となる。しかし <InlineMath math="1 \notin M" /> なので閉でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="x \in \ell^1" /> ならば <InlineMath math="x \in \ell^2" /> であり、<InlineMath math="\|x\|_2 \le \|x\|_1" /> が成り立つことを示せ。また、2つのノルムは <InlineMath math="\ell^1" /> 上で同値でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>有限和について <InlineMath math="\displaystyle \sum_{n \le N} |x_n|^2 \le (\sum_{n \le N} |x_n|)^2" /> が成り立つので、<InlineMath math="N \to \infty" /> として <InlineMath math="\|x\|_2 \le \|x\|_1" /> を得る。最初の <InlineMath math="N" /> 項が <InlineMath math="1" />、他が <InlineMath math="0" /> の数列 <InlineMath math="x^{(N)}" /> では <InlineMath math="\|x^{(N)}\|_1 = N" />、<InlineMath math="\|x^{(N)}\|_2 = \sqrt{N}" /> なので、比 <InlineMath math="\sqrt{N}" /> は有界でない。よって <InlineMath math="\|x\|_1 \le C\|x\|_2" /> となる定数はない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>ノルム空間 <InlineMath math="X" /> の有限次元部分空間 <InlineMath math="M" /> と <InlineMath math="x \in X" /> に対して、<InlineMath math="\displaystyle \|x - m_0\| = \inf_{m \in M} \|x - m\|" /> となる <InlineMath math="m_0 \in M" /> が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \delta = \inf_{m \in M}\|x - m\|" /> とおく。<InlineMath math="0 \in M" /> より <InlineMath math="\delta \le \|x\|" /> である。<InlineMath math="K = \{ m \in M \mid \|x - m\| \le \|x\| \}" /> は空でなく、<InlineMath math="\|m\| \le \|m - x\| + \|x\| \le 2\|x\|" /> より有界で、ノルムの連続性より閉である。<InlineMath math="M" /> は有限次元なので <InlineMath math="K" /> はコンパクトである（Corollary 1.4-1）。連続関数 <InlineMath math="m \mapsto \|x - m\|" /> は <InlineMath math="K" /> 上で最小値をとり、<InlineMath math="K" /> の外では値が <InlineMath math="\|x\|" /> より大きいので、その最小値は <InlineMath math="\delta" /> に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>ノルム空間 <InlineMath math="X" /> の閉部分空間 <InlineMath math="M" /> と有限次元部分空間 <InlineMath math="F" /> に対して、<InlineMath math="M + F" /> は閉部分空間であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\dim F = 1" />、<InlineMath math="F = \mathbb{K}e" /> の場合を示せば、帰納法で一般の場合が従う。<InlineMath math="e \in M" /> なら明らかなので <InlineMath math="e \notin M" /> とする。<InlineMath math="M" /> は閉なので <InlineMath math="\displaystyle \delta = \inf_{m \in M}\|e - m\| > 0" /> である。<InlineMath math="z = m + \alpha e" />（<InlineMath math="m \in M" />）に対し、<InlineMath math="\alpha \ne 0" /> なら <InlineMath math="\|z\| = |\alpha|\,\|e + m/\alpha\| \ge |\alpha|\delta" /> である。<InlineMath math="z_k = m_k + \alpha_k e \to z" /> とすると、<InlineMath math="z_k - z_l" /> にこの評価を使って <InlineMath math="|\alpha_k - \alpha_l| \le \|z_k - z_l\|/\delta" /> となるので、<InlineMath math="(\alpha_k)" /> はコーシー列で <InlineMath math="\alpha_k \to \alpha" /> である。このとき <InlineMath math="m_k = z_k - \alpha_k e \to z - \alpha e" /> であり、<InlineMath math="M" /> は閉なので <InlineMath math="z - \alpha e \in M" />、すなわち <InlineMath math="z \in M + F" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>無限次元ノルム空間の単位球面 <InlineMath math="\{x \mid \|x\| = 1\}" /> はコンパクトでないことを、有限個の半径 <InlineMath math="1/4" /> の開球では覆えないことによって示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_1, \ldots, x_N" /> を任意の単位ベクトルとし、それらが張る部分空間を <InlineMath math="M" /> とする。<InlineMath math="M" /> は有限次元なので閉で、<InlineMath math="X" /> は無限次元なので <InlineMath math="M \ne X" /> である。リースの補題（Lemma 1.4-1）より、単位ベクトル <InlineMath math="x" /> で <InlineMath math="M" /> からの距離が <InlineMath math="1/2" /> 以上のものがある。とくに <InlineMath math="\|x - x_j\| \ge 1/2 > 1/4" /> がすべての <InlineMath math="j" /> で成り立つので、<InlineMath math="x" /> は <InlineMath math="B(x_j, 1/4)" /> のどれにも含まれない。したがって、球面上の点を中心とする半径 <InlineMath math="1/4" /> の開球有限個では覆えない。球面は全有界でないので、コンパクトでない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
