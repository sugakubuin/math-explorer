import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_9_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>凸集合 <InlineMath math="C" /> 上の関数 <InlineMath math="f" /> が凸関数であることの定義を述べ、エピグラフを用いた同値な言い換えを述べよ。（Definition 5.1-2、Proposition 5.1-2）</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="x, y \in C" /> と <InlineMath math="\theta \in [0, 1]" /> について、次が成り立つとき、<InlineMath math="f" /> を凸関数という。</p>
                        <BlockMath math="f\bigl( (1 - \theta) x + \theta y \bigr) \le (1 - \theta) f(x) + \theta f(y)" />
                        <p className="mt-2">エピグラフを <InlineMath math="\operatorname{epi} f = \{ (x, t) \in C \times \mathbb{R} \mid f(x) \le t \}" /> とすると、<InlineMath math="f" /> が凸関数であることは、<InlineMath math="\operatorname{epi} f" /> が <InlineMath math="\mathbb{R}^{n+1}" /> の凸集合であることと同値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>凸関数 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> の、点 <InlineMath math="x" /> での劣勾配と劣微分の定義を述べ、<InlineMath math="f(x) = |x|" />（<InlineMath math="x \in \mathbb{R}" />）の <InlineMath math="x = 0" /> での劣微分を求めよ。（Definition 5.3-1）</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="y" /> について、次を満たす <InlineMath math="g \in \mathbb{R}^n" /> を、<InlineMath math="x" /> における <InlineMath math="f" /> の劣勾配という。</p>
                        <BlockMath math="f(y) \ge f(x) + g^{\top} (y - x)" />
                        <p className="mt-2">劣勾配の全体を、<InlineMath math="x" /> での劣微分といい、<InlineMath math="\partial f(x)" /> と書く。</p>
                        <p className="mt-2"><InlineMath math="f(x) = |x|" /> の <InlineMath math="x = 0" /> では、条件は、すべての <InlineMath math="y" /> で <InlineMath math="|y| \ge g y" /> である。<InlineMath math="y = \pm 1" /> から <InlineMath math="|g| \le 1" /> が必要で、逆に <InlineMath math="|g| \le 1" /> ならば、<InlineMath math="g y \le |g| |y| \le |y|" /> で成り立つ。したがって、<InlineMath math="\partial f(0) = [-1, 1]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>閉凸集合 <InlineMath math="C" /> の点 <InlineMath math="\bar{x}" /> における法錐の定義を述べ、<InlineMath math="C = [0, 1] \subset \mathbb{R}" /> について、<InlineMath math="N_C(0)" />、<InlineMath math="N_C(1)" />、<InlineMath math="N_C(1/2)" /> を求めよ。（Definition 5.4-2）</p>
                    <ExerciseSolution>
                        <p>法錐は、次の集合である。</p>
                        <BlockMath math="N_C(\bar{x}) = \{ v \in \mathbb{R}^n \mid v^{\top} (y - \bar{x}) \le 0 \ (\forall y \in C) \}" />
                        <p className="mt-2"><InlineMath math="\bar{x} = 0" /> では、すべての <InlineMath math="y \in [0, 1]" /> で <InlineMath math="v y \le 0" /> なので、<InlineMath math="v \le 0" /> である。したがって、<InlineMath math="N_C(0) = (-\infty, 0]" /> である。</p>
                        <p className="mt-2"><InlineMath math="\bar{x} = 1" /> では、すべての <InlineMath math="y \in [0, 1]" /> で <InlineMath math="v (y - 1) \le 0" /> である。<InlineMath math="y - 1 \le 0" /> なので、<InlineMath math="v \ge 0" /> である。したがって、<InlineMath math="N_C(1) = [0, \infty)" /> である。</p>
                        <p className="mt-2"><InlineMath math="\bar{x} = 1/2" /> では、<InlineMath math="y = 0" /> と <InlineMath math="y = 1" /> から、<InlineMath math="-v/2 \le 0" /> と <InlineMath math="v/2 \le 0" /> を得る。したがって、<InlineMath math="v = 0" /> で、<InlineMath math="N_C(1/2) = \{0\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>次の関数が凸関数かどうかを判定せよ。また、<InlineMath math="(1)" /> については、強凸性と滑らかさを表す定数 <InlineMath math="m, L" /> を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f(x) = x_1^2 + x_1 x_2 + x_2^2" /></p>
                    <p className="mt-2">(2) <InlineMath math="g(x) = x_1^2 - x_2^2" /></p>
                    <p className="mt-2">(3) <InlineMath math="h(x) = \max \{ x_1, \ x_2, \ x_1 + x_2 - 1 \}" /></p>
                    <ExerciseSolution>
                        <p>(1) ヘッセ行列は次のとおりで、固有値は <InlineMath math="1" /> と <InlineMath math="3" /> である。</p>
                        <BlockMath math="\nabla^2 f = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" />
                        <p>すべての点で半正定値なので、Theorem 5.2-3 により、<InlineMath math="f" /> は凸関数である。さらに <InlineMath math="1 \cdot I \preceq \nabla^2 f \preceq 3 I" /> なので、Proposition 5.2-1 により、<InlineMath math="m = 1" />、<InlineMath math="L = 3" /> である。</p>
                        <p className="mt-2">(2) ヘッセ行列は <InlineMath math="\nabla^2 g = \operatorname{diag}(2, -2)" /> で、固有値 <InlineMath math="-2" /> をもつので、半正定値でない。したがって、凸関数でない。実際、<InlineMath math="g(0, 0) = 0" /> で、<InlineMath math="g(0, 1) = g(0, -1) = -1" /> だが、中点 <InlineMath math="(0, 0)" /> で <InlineMath math="g = 0 > -1" /> であり、凸関数の不等式に反する。</p>
                        <p className="mt-2">(3) <InlineMath math="x_1" />、<InlineMath math="x_2" />、<InlineMath math="x_1 + x_2 - 1" /> は、1 次関数なので凸関数である。凸関数の最大は凸関数なので（Proposition 5.1-3）、<InlineMath math="h" /> は凸関数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>関数 <InlineMath math="f(x) = \max \{ -x, \ x, \ 2x - 1 \}" />（<InlineMath math="x \in \mathbb{R}" />）の劣微分 <InlineMath math="\partial f(x)" /> を、すべての点 <InlineMath math="x" /> で求めよ。また、<InlineMath math="f" /> の最小点を求めよ。（Proposition 5.3-2、Theorem 5.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \le 0" /> では <InlineMath math="-x" /> が、<InlineMath math="0 \le x \le 1" /> では <InlineMath math="x" /> が、<InlineMath math="x \ge 1" /> では <InlineMath math="2x - 1" /> が最大である。</p>
                        <BlockMath math="f(x) = \begin{cases} -x & (x \le 0) \\ x & (0 \le x \le 1) \\ 2x - 1 & (x \ge 1) \end{cases}" />
                        <p className="mt-2">折れ曲がっていない点では、<InlineMath math="f" /> は微分可能で、劣微分は微分係数だけからなる（Proposition 5.3-1）。<InlineMath math="x < 0" /> で <InlineMath math="\{-1\}" />、<InlineMath math="0 < x < 1" /> で <InlineMath math="\{1\}" />、<InlineMath math="x > 1" /> で <InlineMath math="\{2\}" /> である。</p>
                        <p className="mt-2">折れ曲がる点 <InlineMath math="x = 0" /> では、最大を与える 2 つの関数 <InlineMath math="-x" /> と <InlineMath math="x" /> の勾配 <InlineMath math="-1, 1" /> の凸包が劣微分になり、<InlineMath math="\partial f(0) = [-1, 1]" /> である。同様に、<InlineMath math="x = 1" /> では、<InlineMath math="x" /> と <InlineMath math="2x - 1" /> の勾配 <InlineMath math="1, 2" /> から、<InlineMath math="\partial f(1) = [1, 2]" /> である。</p>
                        <p className="mt-2">最小点は、<InlineMath math="0 \in \partial f(x^{*})" /> を満たす点である（Theorem 5.4-1）。上の結果から、これを満たす点は <InlineMath math="x^{*} = 0" /> だけで、最小値は <InlineMath math="f(0) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>半平面 <InlineMath math="C = \{ x \in \mathbb{R}^2 \mid x_1 + x_2 \le 2 \}" /> の上で、関数 <InlineMath math="f(x) = \tfrac{1}{2} \|x - (2, 1)\|^2" /> を最小化する。点 <InlineMath math="x^{*} = (3/2, 1/2)" /> が最小点であることを、法錐を用いた最適性条件で示せ。（Theorem 5.4-2、Theorem 5.4-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は微分可能な凸関数で、<InlineMath math="\nabla f(x) = x - (2, 1)" /> である。<InlineMath math="x^{*}" /> は <InlineMath math="x_1 + x_2 = 2" /> を満たすので、<InlineMath math="C" /> の境界上の点で、<InlineMath math="C" /> は 1 つの制約 <InlineMath math="a^{\top} x \le 2" />（<InlineMath math="a = (1, 1)" />）で定まる。したがって、法錐は <InlineMath math="N_C(x^{*}) = \{ \mu a \mid \mu \ge 0 \}" /> である。</p>
                        <p className="mt-2"><InlineMath math="x^{*}" /> での勾配は、次のとおりである。</p>
                        <BlockMath math="\nabla f(x^{*}) = \Bigl( \frac{3}{2} - 2, \ \frac{1}{2} - 1 \Bigr) = \Bigl( -\frac{1}{2}, -\frac{1}{2} \Bigr)" />
                        <p className="mt-2">したがって、<InlineMath math="-\nabla f(x^{*}) = \tfrac{1}{2} a" /> で、係数 <InlineMath math="1/2 \ge 0" /> なので、<InlineMath math="-\nabla f(x^{*}) \in N_C(x^{*})" /> である。Theorem 5.4-2 により、<InlineMath math="x^{*}" /> は最小点である。</p>
                        <p className="mt-2">これは、点 <InlineMath math="(2, 1)" /> から半平面 <InlineMath math="C" /> への、最も近い点を求める問題である（<InlineMath math="(2, 1)" /> は <InlineMath math="C" /> の外にある）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>3 点 <InlineMath math="(0, 0)" />、<InlineMath math="(2, 0)" />、<InlineMath math="(0, 2)" /> の凸包を <InlineMath math="C" /> とし、<InlineMath math="z = (2, 2)" /> とする。<InlineMath math="C" /> の点で <InlineMath math="z" /> に最も近い点 <InlineMath math="p" /> を求め、すべての <InlineMath math="y \in C" /> で <InlineMath math="a^{\top} y < a^{\top} z" /> となる <InlineMath math="a" /> を、<InlineMath math="z - p" /> を用いて求めよ。（Theorem 5.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C" /> は、<InlineMath math="x_1 \ge 0" />、<InlineMath math="x_2 \ge 0" />、<InlineMath math="x_1 + x_2 \le 2" /> で定まる三角形である。<InlineMath math="z" /> に最も近い点は、辺 <InlineMath math="x_1 + x_2 = 2" /> 上にあり、<InlineMath math="z" /> から、この辺に下ろした垂線の足は <InlineMath math="p = (1, 1)" /> である。実際、<InlineMath math="z - p = (1, 1)" /> は、辺に垂直である。</p>
                        <p className="mt-2"><InlineMath math="a = z - p = (1, 1)" /> とおく。<InlineMath math="C" /> の任意の点 <InlineMath math="y" /> は、<InlineMath math="y_1 + y_2 \le 2" /> を満たすので、<InlineMath math="a^{\top} y \le 2" /> である。一方、<InlineMath math="a^{\top} z = 4" /> である。</p>
                        <BlockMath math="a^{\top} y \le 2 < 4 = a^{\top} z" />
                        <p className="mt-2">したがって、超平面 <InlineMath math="x_1 + x_2 = 3" /> は、<InlineMath math="C" /> と <InlineMath math="z" /> を、真に分離する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>凸集合 <InlineMath math="C" /> 上の凸関数 <InlineMath math="f" /> について、次の 2 つを証明せよ。（Theorem 5.2-1）</p>
                    <p className="mt-2">(1) <InlineMath math="f" /> の局所最小点は、大域最小点である。</p>
                    <p className="mt-2">(2) 最小点の全体は、凸集合である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x^{*}" /> を局所最小点とし、ある <InlineMath math="r > 0" /> について、<InlineMath math="\|x - x^{*}\| < r" /> を満たす <InlineMath math="x \in C" /> で <InlineMath math="f(x) \ge f(x^{*})" /> であるとする。大域最小点でないと仮定すると、<InlineMath math="f(y) < f(x^{*})" /> となる <InlineMath math="y \in C" /> がある。</p>
                        <p className="mt-2"><InlineMath math="\theta \in (0, 1]" /> に対し、<InlineMath math="x_\theta = (1 - \theta) x^{*} + \theta y \in C" /> とおくと、凸性から、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} f(x_\theta) &\le (1 - \theta) f(x^{*}) + \theta f(y) \\ &< f(x^{*}) \end{aligned}" />
                        <p className="mt-2"><InlineMath math="\theta" /> を十分小さくすると、<InlineMath math="\|x_\theta - x^{*}\| = \theta \|y - x^{*}\| < r" /> となるが、<InlineMath math="f(x_\theta) < f(x^{*})" /> なので、<InlineMath math="x^{*}" /> が局所最小点であることに反する。したがって、<InlineMath math="x^{*}" /> は大域最小点である。</p>
                        <p className="mt-2">(2) 最小値を <InlineMath math="v" /> とし、<InlineMath math="x, y" /> を最小点とする。<InlineMath math="\theta \in [0, 1]" /> について、凸性から、次が成り立つ。</p>
                        <BlockMath math="f\bigl( (1 - \theta) x + \theta y \bigr) \le (1 - \theta) v + \theta v = v" />
                        <p>一方、<InlineMath math="v" /> は最小値なので、左辺は <InlineMath math="v" /> 以上である。したがって等号が成り立ち、<InlineMath math="(1 - \theta) x + \theta y" /> も最小点である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>開凸集合 <InlineMath math="C" /> 上の微分可能な関数 <InlineMath math="f" /> について、<InlineMath math="f" /> が凸関数であることは、すべての <InlineMath math="x, y \in C" /> で次が成り立つことと同値であることを証明せよ。（Theorem 5.2-2）</p>
                    <BlockMath math="f(y) \ge f(x) + \nabla f(x)^{\top} (y - x)" />
                    <ExerciseSolution>
                        <p>(必要性) <InlineMath math="f" /> が凸関数であるとする。<InlineMath math="x, y \in C" /> と <InlineMath math="t \in (0, 1]" /> について、凸性から、次が成り立つ。</p>
                        <BlockMath math="f\bigl( x + t (y - x) \bigr) \le (1 - t) f(x) + t f(y)" />
                        <p>整理して <InlineMath math="t" /> で割ると、次を得る。</p>
                        <BlockMath math="\frac{f\bigl( x + t (y - x) \bigr) - f(x)}{t} \le f(y) - f(x)" />
                        <p className="mt-2"><InlineMath math="t \to +0" /> とすると、左辺は方向微分 <InlineMath math="\nabla f(x)^{\top} (y - x)" /> に収束する。したがって、<InlineMath math="\nabla f(x)^{\top} (y - x) \le f(y) - f(x)" /> である。</p>
                        <p className="mt-2">(十分性) すべての <InlineMath math="x, y" /> で不等式が成り立つとする。<InlineMath math="x, y \in C" />、<InlineMath math="\theta \in [0, 1]" /> と、<InlineMath math="z = (1 - \theta) x + \theta y \in C" /> をとる。点 <InlineMath math="z" /> で、不等式を <InlineMath math="x" /> と <InlineMath math="y" /> について用いる。</p>
                        <BlockMath math="\begin{aligned} f(x) &\ge f(z) + \nabla f(z)^{\top} (x - z) \\ f(y) &\ge f(z) + \nabla f(z)^{\top} (y - z) \end{aligned}" />
                        <p>第 1 式に <InlineMath math="1 - \theta" />、第 2 式に <InlineMath math="\theta" /> をかけて足す。<InlineMath math="(1 - \theta)(x - z) + \theta (y - z) = (1 - \theta) x + \theta y - z = 0" /> なので、次を得る。</p>
                        <BlockMath math="(1 - \theta) f(x) + \theta f(y) \ge f(z)" />
                        <p>したがって、<InlineMath math="f" /> は凸関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>凸関数 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> が点 <InlineMath math="x" /> で微分可能ならば、<InlineMath math="\partial f(x) = \{ \nabla f(x) \}" /> であることを証明せよ。（Proposition 5.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\nabla f(x) \in \partial f(x)" /> を示す。<InlineMath math="f" /> は <InlineMath math="x" /> で微分可能な凸関数なので、問題 5.9 の必要性の議論（方向微分の評価）により、すべての <InlineMath math="y" /> で <InlineMath math="f(y) \ge f(x) + \nabla f(x)^{\top} (y - x)" /> が成り立つ。これは <InlineMath math="\nabla f(x)" /> が劣勾配であることを意味する。</p>
                        <p className="mt-2">逆に、<InlineMath math="g \in \partial f(x)" /> とする。任意の方向 <InlineMath math="d" /> と <InlineMath math="t > 0" /> について、劣勾配の定義から、<InlineMath math="f(x + t d) \ge f(x) + t g^{\top} d" /> である。<InlineMath math="t" /> で割って <InlineMath math="t \to +0" /> とすると、次を得る。</p>
                        <BlockMath math="\nabla f(x)^{\top} d \ge g^{\top} d" />
                        <p className="mt-2">すべての <InlineMath math="d" /> で成り立つので、<InlineMath math="d" /> を <InlineMath math="-d" /> に置き換えた式と合わせると、<InlineMath math="\nabla f(x)^{\top} d = g^{\top} d" /> である。したがって、<InlineMath math="(\nabla f(x) - g)^{\top} d = 0" /> がすべての <InlineMath math="d" /> で成り立ち、<InlineMath math="g = \nabla f(x)" /> である。</p>
                        <p className="mt-2">以上により、<InlineMath math="\partial f(x) = \{ \nabla f(x) \}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
