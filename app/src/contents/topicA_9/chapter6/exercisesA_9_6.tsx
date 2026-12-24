import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_9_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>等式制約付き問題 <InlineMath math="\min \{ f(x) \mid h_j(x) = 0 \ (j = 1, \ldots, p) \}" /> のラグランジュ関数と、ラグランジュの乗数法の主張を述べよ。（Definition 6.1-1、Theorem 6.1-1）</p>
                    <ExerciseSolution>
                        <p>乗数 <InlineMath math="\mu = (\mu_1, \ldots, \mu_p)" /> に対して、ラグランジュ関数は次の関数である。</p>
                        <BlockMath math="L(x, \mu) = f(x) + \sum_{j=1}^{p} \mu_j h_j(x)" />
                        <p className="mt-2">ラグランジュの乗数法は、次を主張する。<InlineMath math="x^{*}" /> が局所最小点で、正則点（<InlineMath math="\nabla h_1(x^{*}), \ldots, \nabla h_p(x^{*})" /> が一次独立）ならば、次を満たす <InlineMath math="\mu^{*} \in \mathbb{R}^p" /> がただ 1 つ存在する。</p>
                        <BlockMath math="\nabla f(x^{*}) + \sum_{j=1}^{p} \mu_j^{*} \nabla h_j(x^{*}) = 0" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>不等式制約 <InlineMath math="g_i(x) \le 0" /> と等式制約 <InlineMath math="h_j(x) = 0" /> をもつ問題の KKT 条件を、4 つの条件に分けて述べよ。（Definition 6.3-1）</p>
                    <ExerciseSolution>
                        <p>ラグランジュ関数を <InlineMath math="\displaystyle L(x, \lambda, \mu) = f(x) + \sum_i \lambda_i g_i(x) + \sum_j \mu_j h_j(x)" /> とする。点 <InlineMath math="x^{*}" /> と乗数 <InlineMath math="(\lambda, \mu)" /> が、次の 4 つの条件を満たすとき、KKT 条件を満たすという。</p>
                        <p className="mt-2">(1) 停留性：<InlineMath math="\nabla_x L(x^{*}, \lambda, \mu) = 0" /></p>
                        <p className="mt-2">(2) 実行可能性：<InlineMath math="g_i(x^{*}) \le 0" />、<InlineMath math="h_j(x^{*}) = 0" /></p>
                        <p className="mt-2">(3) 乗数の符号：<InlineMath math="\lambda_i \ge 0" /></p>
                        <p className="mt-2">(4) 相補性：すべての <InlineMath math="i" /> で <InlineMath math="\lambda_i \, g_i(x^{*}) = 0" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>制約想定とは何かを述べ、LICQ とスレーターの条件を、それぞれ述べよ。（Definition 6.4-1、Theorem 6.4-1）</p>
                    <ExerciseSolution>
                        <p>制約想定とは、実行可能な点で、接線錐 <InlineMath math="T_C(\bar{x})" /> と線形化錐 <InlineMath math="L(\bar{x})" /> が一致する（アバディの制約想定）ことを保証する、制約に関する条件である。この一致のもとで、局所最小点は KKT 条件を満たす（Theorem 6.3-1）。</p>
                        <p className="mt-2">LICQ（一次独立性の制約想定）は、有効な不等式制約と等式制約の勾配 <InlineMath math="\nabla g_i(\bar{x})" />（<InlineMath math="i" /> は有効）と <InlineMath math="\nabla h_j(\bar{x})" /> が、一次独立であることをいう。</p>
                        <p className="mt-2">スレーターの条件は、凸計画問題で、すべての <InlineMath math="g_i(\hat{x}) < 0" /> と <InlineMath math="h_j(\hat{x}) = 0" /> を満たす点 <InlineMath math="\hat{x}" /> が存在することをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>円 <InlineMath math="x_1^2 + x_2^2 = 2" /> の上で、関数 <InlineMath math="f(x) = x_1 + x_2" /> を最小化する。ラグランジュの乗数法を用いて、最小点と最小値を求めよ。（Theorem 6.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h(x) = x_1^2 + x_2^2 - 2" /> とおく。<InlineMath math="\nabla h = (2 x_1, 2 x_2)" /> は、制約を満たす点では <InlineMath math="0" /> でないので、すべての実行可能な点が正則点である。</p>
                        <p className="mt-2">ラグランジュ関数は <InlineMath math="L = x_1 + x_2 + \mu (x_1^2 + x_2^2 - 2)" /> である。最小点では、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} 1 + 2 \mu x_1 &= 0 \\ 1 + 2 \mu x_2 &= 0 \end{aligned}" />
                        <p>したがって、<InlineMath math="\mu \ne 0" /> で、<InlineMath math="x_1 = x_2 = -1/(2\mu)" /> である。<InlineMath math="x_1^2 + x_2^2 = 2" /> に代入すると、<InlineMath math="x_1 = x_2 = \pm 1" /> を得る。</p>
                        <p className="mt-2">停留点は <InlineMath math="(1, 1)" />（<InlineMath math="\mu = -1/2" />、<InlineMath math="f = 2" />）と、<InlineMath math="(-1, -1)" />（<InlineMath math="\mu = 1/2" />、<InlineMath math="f = -2" />）の 2 つである。円は有界閉集合で、<InlineMath math="f" /> は連続なので、最小点が存在する。最小点は停留点のどちらかなので、値の小さい方が最小点である。</p>
                        <p className="mt-2">したがって、最小点は <InlineMath math="(-1, -1)" />、最小値は <InlineMath math="-2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>単位円板 <InlineMath math="x_1^2 + x_2^2 \le 1" /> の上で、関数 <InlineMath math="f(x) = (x_1 - 2)^2 + (x_2 - 2)^2" /> を最小化する。KKT 条件を満たす点を求め、それが大域的な最小点であることを示せ。（Definition 6.3-1、Theorem 6.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x) = x_1^2 + x_2^2 - 1 \le 0" /> とおく。KKT 条件の停留性は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} 2 (x_1 - 2) + 2 \lambda x_1 &= 0 \\ 2 (x_2 - 2) + 2 \lambda x_2 &= 0 \end{aligned}" />
                        <p>これより <InlineMath math="(1 + \lambda) x_i = 2" /> で、<InlineMath math="x_1 = x_2 = 2/(1 + \lambda)" /> である。</p>
                        <p className="mt-2">相補性 <InlineMath math="\lambda g(x) = 0" /> を考える。<InlineMath math="\lambda = 0" /> ならば <InlineMath math="x = (2, 2)" /> だが、<InlineMath math="g(2, 2) = 7 > 0" /> で実行可能でない。したがって、<InlineMath math="\lambda > 0" /> で、<InlineMath math="g(x) = 0" /> すなわち <InlineMath math="2 \cdot \bigl( 2/(1 + \lambda) \bigr)^2 = 1" /> である。</p>
                        <p className="mt-2">これを解くと <InlineMath math="1 + \lambda = 2\sqrt{2}" />、<InlineMath math="\lambda = 2\sqrt{2} - 1 > 0" /> で、次を得る。</p>
                        <BlockMath math="x^{*} = \Bigl( \frac{1}{\sqrt{2}}, \ \frac{1}{\sqrt{2}} \Bigr)" />
                        <p className="mt-2">この問題は、目的関数 <InlineMath math="f" /> が凸関数、制約関数 <InlineMath math="g" /> も凸関数の、凸計画問題である。KKT 条件を満たす点は、大域的な最小点である（Theorem 6.5-1）。したがって、最小点は <InlineMath math="x^{*}" /> で、最小値は <InlineMath math="f(x^{*}) = 2 (1/\sqrt{2} - 2)^2 = 9 - 4\sqrt{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>次の問題を考える。実行可能領域がただ 1 点 <InlineMath math="(0, 0)" /> であることを示し、その点が最小点であるにもかかわらず、KKT 条件を満たす乗数が存在しないことを示せ。また、どの制約想定が成り立たないかを答えよ。（Theorem 6.3-1、Definition 6.4-1）</p>
                    <BlockMath math="\begin{aligned} \text{minimize} \quad & x_1 \\ \text{subject to} \quad & x_1^2 + (x_2 - 1)^2 - 1 \le 0 \\ & x_1^2 + (x_2 + 1)^2 - 1 \le 0 \end{aligned}" />
                    <ExerciseSolution>
                        <p>第 1 の制約は、中心 <InlineMath math="(0, 1)" />、半径 <InlineMath math="1" /> の円板、第 2 の制約は、中心 <InlineMath math="(0, -1)" />、半径 <InlineMath math="1" /> の円板である。2 つの円板は、原点で外接するので、共通部分は原点だけである。実際、<InlineMath math="x_1^2 + x_2^2 \le 2 x_2" /> と <InlineMath math="x_1^2 + x_2^2 \le -2 x_2" /> から、<InlineMath math="x_1^2 + x_2^2 \le 0" /> を得て、<InlineMath math="x = (0, 0)" /> である。</p>
                        <p className="mt-2">したがって、実行可能領域は <InlineMath math="\{(0, 0)\}" /> で、<InlineMath math="(0, 0)" /> が最小点である。</p>
                        <p className="mt-2">KKT 条件の停留性を調べる。<InlineMath math="\nabla f = (1, 0)" />、<InlineMath math="\nabla g_1(0) = (0, -2)" />、<InlineMath math="\nabla g_2(0) = (0, 2)" /> なので、次のようになる。</p>
                        <BlockMath math="\begin{pmatrix} 1 \\ 0 \end{pmatrix} + \lambda_1 \begin{pmatrix} 0 \\ -2 \end{pmatrix} + \lambda_2 \begin{pmatrix} 0 \\ 2 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 (\lambda_2 - \lambda_1) \end{pmatrix}" />
                        <p>第 1 成分は常に <InlineMath math="1 \ne 0" /> なので、停留性を満たす乗数は存在しない。</p>
                        <p className="mt-2">制約想定について。有効な 2 つの制約の勾配 <InlineMath math="(0, -2)" /> と <InlineMath math="(0, 2)" /> は、一次従属なので、LICQ は成り立たない。内部の点がない（実行可能領域が 1 点）ので、スレーターの条件も成り立たない。接線錐は <InlineMath math="T_C(0) = \{0\}" /> だが、線形化錐は <InlineMath math="L(0) = \{ d \mid d_2 = 0 \}" /> なので、アバディの制約想定も成り立たない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>凸計画問題 <InlineMath math="\min \{ x_1^2 + x_2^2 \mid 4 - x_1 - 2 x_2 \le 0 \}" /> について、ラグランジュ双対関数 <InlineMath math="q(\lambda)" /> を求め、双対問題を解いて、双対の最適値と主問題の最適値が等しいことを確かめよ。（Definition 6.5-2、Theorem 6.5-2）</p>
                    <ExerciseSolution>
                        <p>ラグランジュ関数は <InlineMath math="L(x, \lambda) = x_1^2 + x_2^2 + \lambda (4 - x_1 - 2 x_2)" /> である。<InlineMath math="x" /> について凸な二次関数なので、<InlineMath math="\nabla_x L = 0" /> が最小点の条件である。</p>
                        <BlockMath math="2 x_1 - \lambda = 0, \quad 2 x_2 - 2 \lambda = 0 \ \Longrightarrow \ x_1 = \frac{\lambda}{2}, \ x_2 = \lambda" />
                        <p className="mt-2">これを代入して、次を得る。</p>
                        <BlockMath math="q(\lambda) = \frac{\lambda^2}{4} + \lambda^2 + \lambda \Bigl( 4 - \frac{\lambda}{2} - 2 \lambda \Bigr) = 4 \lambda - \frac{5}{4} \lambda^2" />
                        <p className="mt-2">双対問題は <InlineMath math="\lambda \ge 0" /> での <InlineMath math="q" /> の最大化である。<InlineMath math="q'(\lambda) = 4 - \tfrac{5}{2} \lambda = 0" /> から <InlineMath math="\lambda = 8/5" /> で、最大値は <InlineMath math="q(8/5) = 32/5 - 16/5 = 16/5" /> である。</p>
                        <p className="mt-2">主問題は、原点から直線 <InlineMath math="x_1 + 2 x_2 = 4" /> への最短距離の 2 乗を求める問題で、最小点は <InlineMath math="(4/5, 8/5)" />（直線上で法線方向 <InlineMath math="(1, 2)" /> の点）、最適値は <InlineMath math="16/25 + 64/25 = 16/5" /> である。</p>
                        <p className="mt-2">したがって、双対の最適値と主問題の最適値は、ともに <InlineMath math="16/5" /> で等しい。<InlineMath math="x_1 = \lambda/2 = 4/5" />、<InlineMath math="x_2 = \lambda = 8/5" /> は、双対の最適解 <InlineMath math="\lambda = 8/5" /> から復元される主問題の最適解でもある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>凸計画問題（<InlineMath math="f, g_1, \ldots, g_m" /> は凸関数で微分可能、<InlineMath math="h_1, \ldots, h_p" /> は 1 次関数）で、<InlineMath math="x^{*}" /> と乗数 <InlineMath math="(\lambda, \mu)" /> が KKT 条件を満たすならば、<InlineMath math="x^{*}" /> は大域的な最小点であることを証明せよ。（Theorem 6.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle L(x) = f(x) + \sum_i \lambda_i g_i(x) + \sum_j \mu_j h_j(x)" /> とおく。<InlineMath math="\lambda_i \ge 0" /> で、<InlineMath math="g_i" /> は凸関数、<InlineMath math="h_j" /> は 1 次関数なので、<InlineMath math="L" /> は凸関数である。KKT 条件の停留性から <InlineMath math="\nabla L(x^{*}) = 0" /> で、凸関数の勾配が 0 の点は最小点なので（Theorem 5.2-2）、すべての <InlineMath math="x" /> で <InlineMath math="L(x) \ge L(x^{*})" /> である。</p>
                        <p className="mt-2">相補性から、すべての <InlineMath math="i" /> で <InlineMath math="\lambda_i g_i(x^{*}) = 0" />、実行可能性から <InlineMath math="h_j(x^{*}) = 0" /> なので、次が成り立つ。</p>
                        <BlockMath math="L(x^{*}) = f(x^{*})" />
                        <p className="mt-2"><InlineMath math="y" /> を任意の実行可能解とする。<InlineMath math="\lambda_i \ge 0" />、<InlineMath math="g_i(y) \le 0" />、<InlineMath math="h_j(y) = 0" /> から、<InlineMath math="\displaystyle \sum_i \lambda_i g_i(y) \le 0" /> である。したがって、次の連鎖を得る。</p>
                        <BlockMath math="\begin{aligned} f(y) &\ge f(y) + \sum_i \lambda_i g_i(y) + \sum_j \mu_j h_j(y) \\ &= L(y) \ge L(x^{*}) = f(x^{*}) \end{aligned}" />
                        <p>したがって、<InlineMath math="x^{*}" /> は大域的な最小点である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>凸計画問題（<InlineMath math="f, g_1, \ldots, g_m" /> は凸関数で微分可能、<InlineMath math="h_1, \ldots, h_p" /> は 1 次関数）で、<InlineMath math="x^{*}" /> と乗数 <InlineMath math="(\lambda, \mu)" /> が KKT 条件を満たすならば、<InlineMath math="(\lambda, \mu)" /> はラグランジュ双対問題の最適解で、双対ギャップは <InlineMath math="0" /> であることを証明せよ。ただし、双対関数は <InlineMath math="\displaystyle q(\lambda, \mu) = \inf_x L(x, \lambda, \mu)" /> である。（Theorem 6.5-2）</p>
                    <ExerciseSolution>
                        <p>まず、弱双対性を示す。<InlineMath math="\lambda' \ge 0" /> を満たす任意の乗数 <InlineMath math="(\lambda', \mu')" /> と、任意の実行可能解 <InlineMath math="y" /> について、<InlineMath math="\displaystyle \sum_i \lambda'_i g_i(y) \le 0" /> と <InlineMath math="h_j(y) = 0" /> から、次が成り立つ。</p>
                        <BlockMath math="q(\lambda', \mu') \le L(y, \lambda', \mu') \le f(y)" />
                        <p className="mt-2">特に、<InlineMath math="y = x^{*}" /> とすれば、<InlineMath math="q(\lambda', \mu') \le f(x^{*})" /> である。</p>
                        <p className="mt-2">次に、KKT 点での双対関数の値を求める。<InlineMath math="L(\cdot, \lambda, \mu)" /> は凸関数で、<InlineMath math="\nabla_x L(x^{*}, \lambda, \mu) = 0" /> なので、<InlineMath math="x^{*}" /> は <InlineMath math="L(\cdot, \lambda, \mu)" /> の最小点である（Theorem 5.2-2）。したがって、次が成り立つ。</p>
                        <BlockMath math="q(\lambda, \mu) = L(x^{*}, \lambda, \mu) = f(x^{*})" />
                        <p>ここで、相補性 <InlineMath math="\lambda_i g_i(x^{*}) = 0" /> と、<InlineMath math="h_j(x^{*}) = 0" /> を用いた。</p>
                        <p className="mt-2">以上により、任意の <InlineMath math="(\lambda', \mu')" /> で <InlineMath math="q(\lambda', \mu') \le f(x^{*}) = q(\lambda, \mu)" /> なので、<InlineMath math="(\lambda, \mu)" /> は双対問題の最適解で、双対の最適値は <InlineMath math="f(x^{*})" /> である。<InlineMath math="x^{*}" /> は主問題の最小点でもある（問題 6.8）ので、双対ギャップは <InlineMath math="0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>実行可能領域を <InlineMath math="C = \{ x \mid g_i(x) \le 0 \ (\forall i), \ h_j(x) = 0 \ (\forall j) \}" />（<InlineMath math="g_i, h_j" /> は <InlineMath math="C^1" /> 級）とする。接線錐を <InlineMath math="T_C(\bar{x}) = \{ d \mid \exists x_k \in C,\ t_k \downarrow 0:\ x_k \to \bar{x},\ (x_k - \bar{x})/t_k \to d \}" /> として、<InlineMath math="T_C(\bar{x}) \subseteq L(\bar{x})" /> であることを証明せよ。ここで <InlineMath math="L(\bar{x})" /> は、有効な <InlineMath math="g_i" /> について <InlineMath math="\nabla g_i(\bar{x})^{\top} d \le 0" />、すべての <InlineMath math="h_j" /> について <InlineMath math="\nabla h_j(\bar{x})^{\top} d = 0" /> を満たす <InlineMath math="d" /> の集合である。（Lemma 6.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d \in T_C(\bar{x})" /> とし、定義の点列 <InlineMath math="x_k \in C" /> と <InlineMath math="t_k \downarrow 0" /> をとる。<InlineMath math="d_k = (x_k - \bar{x})/t_k \to d" /> とおくと、<InlineMath math="x_k = \bar{x} + t_k d_k" /> である。</p>
                        <p className="mt-2">等式制約 <InlineMath math="h_j" /> について。<InlineMath math="h_j(x_k) = 0 = h_j(\bar{x})" /> で、<InlineMath math="h_j" /> は <InlineMath math="C^1" /> 級なので、微分の定義から、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} 0 &= \frac{h_j(\bar{x} + t_k d_k) - h_j(\bar{x})}{t_k} \\ &= \nabla h_j(\bar{x})^{\top} d_k + \frac{o(t_k \|d_k\|)}{t_k} \end{aligned}" />
                        <p><InlineMath math="d_k" /> は有界なので、剰余項は <InlineMath math="k \to \infty" /> で <InlineMath math="0" /> に収束する。したがって、<InlineMath math="\nabla h_j(\bar{x})^{\top} d = 0" /> である。</p>
                        <p className="mt-2">有効な不等式制約 <InlineMath math="g_i" />（<InlineMath math="g_i(\bar{x}) = 0" />）について。<InlineMath math="x_k \in C" /> から <InlineMath math="g_i(x_k) \le 0 = g_i(\bar{x})" /> なので、同様に、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} 0 &\ge \frac{g_i(\bar{x} + t_k d_k) - g_i(\bar{x})}{t_k} \\ &= \nabla g_i(\bar{x})^{\top} d_k + \frac{o(t_k \|d_k\|)}{t_k} \end{aligned}" />
                        <p><InlineMath math="k \to \infty" /> として、<InlineMath math="\nabla g_i(\bar{x})^{\top} d \le 0" /> を得る。</p>
                        <p className="mt-2">以上により、<InlineMath math="d \in L(\bar{x})" /> である。したがって、<InlineMath math="T_C(\bar{x}) \subseteq L(\bar{x})" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
