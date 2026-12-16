import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_5_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>最小化問題 <InlineMath math="\displaystyle \inf_x (f(x) + g(Ax))" /> に対するフェンシェル双対問題を書き、弱双対性を述べよ。</p>
                    <ExerciseSolution>
                        <p>双対問題は</p>
                        <BlockMath math="\sup_y\bigl(-f^*(A^\top y) - g^*(-y)\bigr)" />
                        <p>である。弱双対性は、双対問題の値が主問題の値以下であることをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="x \ge 1" /> のもとで <InlineMath math="(x+1)^2" /> を最小化する問題の、ラグランジュ関数と双対関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L(x,\lambda) = (x+1)^2 + \lambda(1 - x)" />（<InlineMath math="\lambda \ge 0" />）である。<InlineMath math="x = \lambda/2 - 1" /> で最小となり、双対関数は <InlineMath math="q(\lambda) = 2\lambda - \lambda^2/4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>関数 <InlineMath math="K(x,y)" /> の鞍点の定義を述べよ。<InlineMath math="K(x,y) = x^2 - y^2" /> の鞍点を求めよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="x, y" /> で <InlineMath math="K(\bar{x},y) \le K(\bar{x},\bar{y}) \le K(x,\bar{y})" /> となる点である。<InlineMath math="K = x^2 - y^2" /> では <InlineMath math="(0,0)" /> が鞍点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="x \ge 1" /> のもとで <InlineMath math="(x+1)^2" /> を最小化する問題の双対関数は <InlineMath math="q(\lambda) = 2\lambda - \lambda^2/4" /> である。<InlineMath math="q" /> を最大化して主問題の値と比べ、KKT条件を満たす点を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q" /> は <InlineMath math="\lambda = 4" /> で最大値 <InlineMath math="4" /> をとる。主問題の値も <InlineMath math="x = 1" /> で <InlineMath math="4" /> である。<InlineMath math="x = 1" />、<InlineMath math="\lambda = 4" /> は、停留性 <InlineMath math="2(x+1) - \lambda = 0" />、相補性 <InlineMath math="\lambda(1 - x) = 0" /> を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="\displaystyle \inf_x\bigl((x - a)^2/2 + |x|\bigr)" /> のフェンシェル双対問題を作り、両方を解いて値が一致することを <InlineMath math="a = 3" /> で確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = (x-a)^2/2" />、<InlineMath math="g = |\cdot|" /> とすると <InlineMath math="f^*(y) = y^2/2 + ay" />、<InlineMath math="g^* = \delta_{[-1,1]}" /> である。双対問題は <InlineMath math="|y| \le 1" /> 上で <InlineMath math="-(y^2/2 + ay)" /> を最大化することである。<InlineMath math="a = 3" /> では <InlineMath math="y = -1" /> で値 <InlineMath math="5/2" /> となる。主問題は <InlineMath math="x = 2" /> で値 <InlineMath math="1/2 + 2 = 5/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="x^2 \le 0" /> のもとで <InlineMath math="x" /> を最小化する問題について、双対問題の値と、双対最適解の有無を調べよ。</p>
                    <ExerciseSolution>
                        <p>実行可能点は <InlineMath math="x = 0" /> だけで主問題の値は <InlineMath math="0" /> である。<InlineMath math="\displaystyle q(\lambda) = \inf_x(x + \lambda x^2)" /> は、<InlineMath math="\lambda > 0" /> で <InlineMath math="-1/(4\lambda)" />、<InlineMath math="\lambda = 0" /> で <InlineMath math="-\infty" /> である。双対問題の値は <InlineMath math="0" /> だが、達成されない。スレーター条件が成り立たないためである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="K(x,y) = xy" /> を <InlineMath math="[-1,1] \times [-1,1]" /> 上で考え、<InlineMath math="\displaystyle \min_x\max_y K" /> と <InlineMath math="\displaystyle \max_y\min_x K" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \max_y xy = |x|" /> なので前者は <InlineMath math="0" /> である。<InlineMath math="\displaystyle \min_x xy = -|y|" /> なので後者も <InlineMath math="0" /> である。鞍点は <InlineMath math="(0,0)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>任意の集合 <InlineMath math="X, Y" /> と関数 <InlineMath math="K : X \times Y \to \mathbb{R}" /> について <InlineMath math="\displaystyle \sup_y\inf_x K \le \inf_x\sup_y K" /> を示せ。さらに <InlineMath math="(\bar{x},\bar{y})" /> が鞍点ならば、両辺はともに <InlineMath math="K(\bar{x},\bar{y})" /> に等しいことを示せ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="x', y'" /> で <InlineMath math="\displaystyle \inf_x K(x,y') \le K(x',y') \le \sup_y K(x',y)" /> である。左辺で <InlineMath math="y'" /> の上限、右辺で <InlineMath math="x'" /> の下限をとると不等式を得る。鞍点ならば</p>
                        <BlockMath math="\begin{aligned} \inf_x\sup_y K &\le \sup_y K(\bar{x},y) = K(\bar{x},\bar{y}) \\ &= \inf_x K(x,\bar{y}) \le \sup_y\inf_x K \end{aligned}" />
                        <p>である。前半の不等式と合わせて、すべて等号になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="f, g_1, \ldots, g_m" /> を <InlineMath math="\mathbb{R}^n" /> 上の微分可能な凸関数とする。<InlineMath math="\bar{x}" /> と <InlineMath math="\bar{\lambda}" /> がKKT条件（<InlineMath math="g_i(\bar{x}) \le 0" />、<InlineMath math="\bar{\lambda}_i \ge 0" />、<InlineMath math="\bar{\lambda}_ig_i(\bar{x}) = 0" />、<InlineMath math="\displaystyle \nabla f(\bar{x}) + \sum\bar{\lambda}_i\nabla g_i(\bar{x}) = 0" />）を満たすならば、<InlineMath math="\bar{x}" /> は制約 <InlineMath math="g_i \le 0" /> のもとでの <InlineMath math="f" /> の最小点であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle h = f + \sum\bar{\lambda}_ig_i" /> は凸で、停留性より <InlineMath math="\nabla h(\bar{x}) = 0" /> なので <InlineMath math="\bar{x}" /> は <InlineMath math="h" /> の最小点である。実行可能な <InlineMath math="x" /> に対し、<InlineMath math="\bar{\lambda}_ig_i(x) \le 0" /> と相補性を使うと</p>
                        <BlockMath math="f(x) \ge h(x) \ge h(\bar{x}) = f(\bar{x})" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="f, g \in \Gamma_0(\mathbb{R}^n)" /> とする。<InlineMath math="\bar{x}" />、<InlineMath math="\bar{y}" /> が <InlineMath math="\bar{y} \in \partial f(\bar{x})" />、<InlineMath math="-\bar{y} \in \partial g(\bar{x})" /> を満たすならば、<InlineMath math="\bar{x}" /> は <InlineMath math="f + g" /> の最小点、<InlineMath math="\bar{y}" /> は <InlineMath math="-f^*(y) - g^*(-y)" /> の最大点で、2つの値は一致することを証明せよ。</p>
                    <ExerciseSolution>
                        <p>弱双対性より、すべての <InlineMath math="x, y" /> で</p>
                        <BlockMath math="-f^*(y) - g^*(-y) \le f(x) + g(x)" />
                        <p>である（ヤング＝フェンシェルの不等式を2つ足す）。仮定は、2つの不等式の等号</p>
                        <BlockMath math="\begin{aligned} f(\bar{x}) + f^*(\bar{y}) &= \langle\bar{x},\bar{y}\rangle, \\ g(\bar{x}) + g^*(-\bar{y}) &= -\langle\bar{x},\bar{y}\rangle \end{aligned}" />
                        <p>を与える。足すと <InlineMath math="-f^*(\bar{y}) - g^*(-\bar{y}) = f(\bar{x}) + g(\bar{x})" /> となる。弱双対性と合わせて、両者がそれぞれ最適である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
