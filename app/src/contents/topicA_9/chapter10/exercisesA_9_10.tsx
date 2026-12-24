import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_9_Chapter10() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="10" number={1}>
                    <p>錐 <InlineMath math="K \subseteq \mathbb{R}^n" /> の双対錐の定義と、自己双対であることの意味を述べよ。また、二次錐の定義を述べよ。（Definition 10.1-2、Definition 10.2-1）</p>
                    <ExerciseSolution>
                        <p>錐 <InlineMath math="K" /> の双対錐は、次の集合である。</p>
                        <BlockMath math="K^{*} = \{ y \in \mathbb{R}^n \mid y^{\top} x \ge 0 \ (\forall x \in K) \}" />
                        <p className="mt-2"><InlineMath math="K^{*} = K" /> のとき、<InlineMath math="K" /> は自己双対であるという。</p>
                        <p className="mt-2"><InlineMath math="k \ge 1" /> に対し、二次錐（ローレンツ錐）は、次の集合である。</p>
                        <BlockMath math="\mathcal{Q}^{k+1} = \{ (t, u) \in \mathbb{R} \times \mathbb{R}^k \mid \|u\| \le t \}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={2}>
                    <p>錐計画問題 (CP)、(CD) を述べ、弱双対性の主張を述べよ。（Definition 10.1-3、Theorem 10.1-1）</p>
                    <ExerciseSolution>
                        <p>固有錐 <InlineMath math="K" />、行列 <InlineMath math="A" />（行は線形独立）、<InlineMath math="b" />、<InlineMath math="c" /> に対して、次の問題の組が錐計画問題である。</p>
                        <BlockMath math="\begin{aligned} (\mathrm{CP}) \quad & \text{minimize } c^{\top} x \ \text{ subject to } A x = b, \ x \in K \\ (\mathrm{CD}) \quad & \text{maximize } b^{\top} y \ \text{ subject to } c - A^{\top} y \in K^{*} \end{aligned}" />
                        <p className="mt-2">弱双対性は、(CP) の実行可能解 <InlineMath math="x" /> と、(CD) の実行可能解 <InlineMath math="y" /> について、<InlineMath math="s = c - A^{\top} y" /> とおくと、次が成り立つことをいう。</p>
                        <BlockMath math="c^{\top} x - b^{\top} y = s^{\top} x \ge 0" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={3}>
                    <p>半正定値行列の定義を述べ、シューア補行列を用いた、ブロック行列が半正定値であるための条件を述べよ。（Definition 10.3-1、Proposition 10.3-2）</p>
                    <ExerciseSolution>
                        <p>対称行列 <InlineMath math="X" /> が半正定値であるとは、すべての <InlineMath math="v \in \mathbb{R}^n" /> で <InlineMath math="v^{\top} X v \ge 0" /> が成り立つことをいい、<InlineMath math="X \succeq 0" /> と書く。</p>
                        <p className="mt-2">対称なブロック行列 <InlineMath math="M = \begin{pmatrix} P & Q \\ Q^{\top} & R \end{pmatrix}" /> で <InlineMath math="R \succ 0" /> のとき、次が成り立つ。</p>
                        <BlockMath math="M \succeq 0 \iff P - Q R^{-1} Q^{\top} \succeq 0" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="10" number={4}>
                    <p>錐 <InlineMath math="K = \{ x \in \mathbb{R}^2 \mid x_1 \ge x_2 \ge 0 \}" /> の双対錐 <InlineMath math="K^{*}" /> を求め、<InlineMath math="K" /> が自己双対でないことを示せ。（Definition 10.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in K" /> は、<InlineMath math="x = (x_1 - x_2)(1, 0) + x_2 (1, 1)" /> と書け、係数 <InlineMath math="x_1 - x_2" />、<InlineMath math="x_2" /> は非負である。したがって、<InlineMath math="K" /> は、2 つのベクトル <InlineMath math="(1, 0)" />、<InlineMath math="(1, 1)" /> から生成される錐である。</p>
                        <p className="mt-2">すべての <InlineMath math="x \in K" /> で <InlineMath math="y^{\top} x \ge 0" /> となることは、生成するベクトルで成り立つこと、すなわち <InlineMath math="y_1 \ge 0" /> と <InlineMath math="y_1 + y_2 \ge 0" /> と同値である。したがって、次を得る。</p>
                        <BlockMath math="K^{*} = \{ y \in \mathbb{R}^2 \mid y_1 \ge 0, \ y_1 + y_2 \ge 0 \}" />
                        <p className="mt-2"><InlineMath math="y = (1, -1)" /> は、<InlineMath math="K^{*}" /> に属する（<InlineMath math="1 \ge 0" />、<InlineMath math="1 - 1 = 0 \ge 0" />）が、<InlineMath math="y_2 = -1 < 0" /> なので、<InlineMath math="K" /> に属さない。したがって、<InlineMath math="K^{*} \ne K" /> で、<InlineMath math="K" /> は自己双対でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={5}>
                    <p>問題 <InlineMath math="\min \{ y_1 + y_2 \mid y_1 y_2 \ge 1, \ y_1, y_2 \ge 0 \}" /> を、二次錐の制約で表し、最適値と最適解を求めよ。（Proposition 10.2-3）</p>
                    <ExerciseSolution>
                        <p>実数 <InlineMath math="x, y, z" /> について、<InlineMath math="y, z \ge 0" /> かつ <InlineMath math="x^2 \le y z" /> であることは、<InlineMath math="(y + z, \ (2x, \, y - z)) \in \mathcal{Q}^3" /> と同値である。<InlineMath math="x = 1" /> として、制約 <InlineMath math="y_1 y_2 \ge 1" />、<InlineMath math="y_1, y_2 \ge 0" /> を、次の二次錐の制約で表せる。</p>
                        <BlockMath math="\bigl( y_1 + y_2, \ (2, \ y_1 - y_2) \bigr) \in \mathcal{Q}^3" />
                        <p className="mt-2">すなわち、<InlineMath math="y_1 + y_2 \ge \sqrt{4 + (y_1 - y_2)^2}" /> である。右辺は、<InlineMath math="\sqrt{4} = 2" /> 以上なので、<InlineMath math="y_1 + y_2 \ge 2" /> である。</p>
                        <p className="mt-2">等号は <InlineMath math="y_1 = y_2" /> のとき成り立ち、このとき <InlineMath math="y_1 y_2 \ge 1" /> から <InlineMath math="y_1 = y_2 = 1" /> である。したがって、最適値は <InlineMath math="2" />、最適解は <InlineMath math="(y_1, y_2) = (1, 1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={6}>
                    <p>ベクトル <InlineMath math="a" /> が、楕円 <InlineMath math="\mathcal{E} = \{ \bar{a} + P u \mid \|u\| \le 1 \}" />（<InlineMath math="\bar{a} = (1, 0)^{\top}" />、<InlineMath math="P = \operatorname{diag}(1, 2)" />）の中を動くとき、すべての <InlineMath math="a \in \mathcal{E}" /> で <InlineMath math="a^{\top} x \le 4" /> が成り立つ <InlineMath math="x = (x_1, x_2)" /> を考える。この条件を二次錐の条件で表し、<InlineMath math="x_1 \ge 0" /> のもとで <InlineMath math="x_2" /> の最大値を求めよ。（Theorem 10.2-1）</p>
                    <ExerciseSolution>
                        <p>Theorem 10.2-1 により、条件は、次と同値である。</p>
                        <BlockMath math="\bar{a}^{\top} x + \|P^{\top} x\| \le 4 \iff x_1 + \sqrt{x_1^2 + 4 x_2^2} \le 4" />
                        <p>これは、<InlineMath math="(4 - x_1, \ (x_1, 2 x_2)) \in \mathcal{Q}^3" /> という二次錐の条件である。</p>
                        <p className="mt-2">この条件は、<InlineMath math="4 - x_1 \ge 0" /> かつ <InlineMath math="x_1^2 + 4 x_2^2 \le (4 - x_1)^2" /> と同値である。後者を展開すると、<InlineMath math="4 x_2^2 \le 16 - 8 x_1" /> で、<InlineMath math="x_2^2 \le 4 - 2 x_1" /> である。</p>
                        <p className="mt-2"><InlineMath math="x_1 \ge 0" /> なので、<InlineMath math="x_2^2 \le 4 - 2 x_1 \le 4" /> で、<InlineMath math="x_2 \le 2" /> である。等号は <InlineMath math="x_1 = 0" /> のときに成り立つ（<InlineMath math="x = (0, 2)" /> で、条件は <InlineMath math="0 + \sqrt{16} = 4 \le 4" /> を満たす）。したがって、<InlineMath math="x_2" /> の最大値は <InlineMath math="2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={7}>
                    <p>実数 <InlineMath math="t" /> に対して、行列 <InlineMath math="M(t)" /> を、次のようにおく。</p>
                    <BlockMath math="M(t) = \begin{pmatrix} t & 1 & 1 \\ 1 & 2 & 0 \\ 1 & 0 & 2 \end{pmatrix}" />
                    <p>シューア補行列を用いて、<InlineMath math="M(t) \succeq 0" /> となる <InlineMath math="t" /> の範囲を求めよ。また、<InlineMath math="M(t)" /> が特異になる <InlineMath math="t" /> で、<InlineMath math="M(t) v = 0" /> を満たす <InlineMath math="v \ne 0" /> を 1 つ求めよ。（Proposition 10.3-2）</p>
                    <ExerciseSolution>
                        <p>ブロックに分けて、<InlineMath math="P = (t)" />、<InlineMath math="Q = (1, 1)" />、<InlineMath math="R = 2 I_2" /> とおく。<InlineMath math="R \succ 0" /> で、<InlineMath math="R^{-1} = \tfrac{1}{2} I_2" /> なので、シューア補行列は、次のとおりである。</p>
                        <BlockMath math="P - Q R^{-1} Q^{\top} = t - \frac{1}{2} (1 + 1) = t - 1" />
                        <p className="mt-2">Proposition 10.3-2 により、<InlineMath math="M(t) \succeq 0" /> となるのは、<InlineMath math="t - 1 \ge 0" /> のとき、すなわち <InlineMath math="t \ge 1" /> である。</p>
                        <p className="mt-2"><InlineMath math="t = 1" /> では、<InlineMath math="M(1)" /> は半正定値で特異である。<InlineMath math="v = (1, -1/2, -1/2)^{\top}" /> とすると、次のとおりである。</p>
                        <BlockMath math="M(1) v = \begin{pmatrix} 1 - 1/2 - 1/2 \\ 1 - 1 \\ 1 - 1 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="10" number={8}>
                    <p>二次錐 <InlineMath math="\mathcal{Q}^{k+1} = \{ (t, u) \mid \|u\| \le t \}" /> が自己双対であること、すなわち <InlineMath math="(\mathcal{Q}^{k+1})^{*} = \mathcal{Q}^{k+1}" /> を証明せよ。（Proposition 10.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{Q} = \mathcal{Q}^{k+1}" /> とおく。</p>
                        <p className="mt-2"><InlineMath math="\mathcal{Q} \subseteq \mathcal{Q}^{*}" /> を示す。<InlineMath math="(t, u), (\tau, v) \in \mathcal{Q}" /> とする。コーシー・シュワルツの不等式から <InlineMath math="u^{\top} v \ge -\|u\| \|v\|" /> で、次が成り立つ。</p>
                        <BlockMath math="t \tau + u^{\top} v \ge t \tau - \|u\| \|v\| \ge 0" />
                        <p>最後の不等式は、<InlineMath math="t \ge \|u\| \ge 0" />、<InlineMath math="\tau \ge \|v\| \ge 0" /> による。したがって、<InlineMath math="(\tau, v) \in \mathcal{Q}^{*}" /> である。</p>
                        <p className="mt-2"><InlineMath math="\mathcal{Q}^{*} \subseteq \mathcal{Q}" /> を示す。<InlineMath math="(\tau, v) \in \mathcal{Q}^{*}" /> とする。<InlineMath math="v \ne 0" /> のとき、<InlineMath math="(t, u) = (\|v\|, -v) \in \mathcal{Q}" /> に対する条件から、次を得る。</p>
                        <BlockMath math="0 \le \tau \|v\| - v^{\top} v = \|v\| (\tau - \|v\|)" />
                        <p><InlineMath math="\|v\| > 0" /> なので、<InlineMath math="\tau \ge \|v\|" /> で、<InlineMath math="(\tau, v) \in \mathcal{Q}" /> である。<InlineMath math="v = 0" /> のとき、<InlineMath math="(1, 0) \in \mathcal{Q}" /> に対する条件から <InlineMath math="\tau \ge 0 = \|v\|" /> で、同じく <InlineMath math="(\tau, v) \in \mathcal{Q}" /> である。</p>
                        <p className="mt-2">以上により、<InlineMath math="\mathcal{Q}^{*} = \mathcal{Q}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={9}>
                    <p>錐計画問題 (CP)、(CD) について、次の 2 つを証明せよ。ただし、<InlineMath math="s = c - A^{\top} y" /> とする。（Theorem 10.1-1、Corollary 10.1-1）</p>
                    <p className="mt-2">(1) (CP) の実行可能解 <InlineMath math="x" /> と、(CD) の実行可能解 <InlineMath math="y" /> について、<InlineMath math="c^{\top} x - b^{\top} y = s^{\top} x \ge 0" /> である。</p>
                    <p className="mt-2">(2) (CP) と (CD) の最適値が等しい（強双対性が成り立つ）とき、実行可能解 <InlineMath math="x, y" /> がともに最適解であることは、<InlineMath math="s^{\top} x = 0" /> と同値である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="A x = b" /> と <InlineMath math="s = c - A^{\top} y" /> から、次が成り立つ。</p>
                        <BlockMath math="s^{\top} x = c^{\top} x - y^{\top} A x = c^{\top} x - b^{\top} y" />
                        <p><InlineMath math="x \in K" />、<InlineMath math="s \in K^{*}" /> なので、双対錐の定義から <InlineMath math="s^{\top} x \ge 0" /> である。</p>
                        <p className="mt-2">(2) 共通の最適値を <InlineMath math="p^{*}" /> とする。<InlineMath math="x, y" /> が実行可能解のとき、(1) から、<InlineMath math="b^{\top} y \le p^{*} \le c^{\top} x" /> である。</p>
                        <p className="mt-2"><InlineMath math="x, y" /> がともに最適解ならば、<InlineMath math="c^{\top} x = p^{*} = b^{\top} y" /> なので、(1) から <InlineMath math="s^{\top} x = 0" /> である。</p>
                        <p className="mt-2">逆に、<InlineMath math="s^{\top} x = 0" /> ならば、(1) から <InlineMath math="c^{\top} x = b^{\top} y" /> である。上の不等式の連鎖から、<InlineMath math="c^{\top} x = p^{*}" /> かつ <InlineMath math="b^{\top} y = p^{*}" /> で、<InlineMath math="x" /> と <InlineMath math="y" /> はともに最適解である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={10}>
                    <p>対称なブロック行列 <InlineMath math="M = \begin{pmatrix} P & Q \\ Q^{\top} & R \end{pmatrix}" /> で <InlineMath math="R \succ 0" /> のとき、<InlineMath math="M \succeq 0" /> であることと、<InlineMath math="P - Q R^{-1} Q^{\top} \succeq 0" /> であることは同値であることを証明せよ。（Proposition 10.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S = P - Q R^{-1} Q^{\top}" /> とおき、次の行列を考える。</p>
                        <BlockMath math="T = \begin{pmatrix} I & Q R^{-1} \\ 0 & I \end{pmatrix}, \qquad D = \begin{pmatrix} S & 0 \\ 0 & R \end{pmatrix}" />
                        <p className="mt-2"><InlineMath math="R" /> は対称なので、<InlineMath math="T^{\top} = \begin{pmatrix} I & 0 \\ R^{-1} Q^{\top} & I \end{pmatrix}" /> で、次の計算ができる。</p>
                        <BlockMath math="T D T^{\top} = \begin{pmatrix} S & Q \\ 0 & R \end{pmatrix} T^{\top} = \begin{pmatrix} S + Q R^{-1} Q^{\top} & Q \\ Q^{\top} & R \end{pmatrix} = M" />
                        <p className="mt-2"><InlineMath math="T" /> は可逆（逆行列は <InlineMath math="\begin{pmatrix} I & -Q R^{-1} \\ 0 & I \end{pmatrix}" />）なので、<InlineMath math="v \mapsto T^{\top} v" /> は全単射で、<InlineMath math="v^{\top} M v = (T^{\top} v)^{\top} D \, (T^{\top} v)" /> である。したがって、<InlineMath math="M \succeq 0" /> と <InlineMath math="D \succeq 0" /> は同値である。</p>
                        <p className="mt-2">ブロック対角行列 <InlineMath math="D" /> が半正定値であることは、<InlineMath math="S \succeq 0" /> かつ <InlineMath math="R \succeq 0" /> と同値である。<InlineMath math="R \succ 0" /> は仮定なので、これは <InlineMath math="S \succeq 0" /> と同値である。</p>
                        <p className="mt-2">以上により、<InlineMath math="M \succeq 0 \iff P - Q R^{-1} Q^{\top} \succeq 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
