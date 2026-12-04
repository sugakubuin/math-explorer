import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>ベクトル空間 <InlineMath math="V" /> の部分集合 <InlineMath math="W" /> が部分空間であるための 3 条件を述べよ。また、<InlineMath math="W = \{(x, y, z) \in \mathbb{R}^3 \mid x + 2y - z = 0\}" /> が <InlineMath math="\mathbb{R}^3" /> の部分空間であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W" /> が <InlineMath math="V" /> の部分空間であるための必要十分条件は、次の 3 条件である（Theorem 1.3-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="\boldsymbol{0} \in W" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\boldsymbol{u}, \boldsymbol{v} \in W" /> ならば <InlineMath math="\boldsymbol{u} + \boldsymbol{v} \in W" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="\boldsymbol{u} \in W" />、<InlineMath math="c \in \mathbb{R}" /> ならば <InlineMath math="c\boldsymbol{u} \in W" /> である。</p>
                        <p className="mt-2">与えられた <InlineMath math="W" /> について確かめる。<InlineMath math="0 + 0 - 0 = 0" /> なので <InlineMath math="(0, 0, 0) \in W" /> である。<InlineMath math="(x_1, y_1, z_1)" />、<InlineMath math="(x_2, y_2, z_2) \in W" /> ならば</p>
                        <BlockMath math="\begin{aligned} &(x_1 + x_2) + 2(y_1 + y_2) - (z_1 + z_2) \\ &\quad = (x_1 + 2y_1 - z_1) + (x_2 + 2y_2 - z_2) \quad = 0 \end{aligned}" />
                        <p className="mt-2">なので和も <InlineMath math="W" /> に属する。<InlineMath math="c(x + 2y - z) = 0" /> よりスカラー倍も <InlineMath math="W" /> に属する。よって <InlineMath math="W" /> は部分空間である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>ベクトルの線形結合と、ベクトルの組が生成する部分空間（スパン）の定義を述べよ。また、<InlineMath math="\boldsymbol{v}_1 = (1, 1, 1)" />、<InlineMath math="\boldsymbol{v}_2 = (0, 2, 1)" /> とするとき、<InlineMath math="\boldsymbol{w} = (1, 5, 3)" /> が <InlineMath math="\mathrm{Span}\{\boldsymbol{v}_1, \boldsymbol{v}_2\}" /> に属するかどうかを調べよ。</p>
                    <ExerciseSolution>
                        <p>スカラー <InlineMath math="c_1, \ldots, c_n" /> を用いて <InlineMath math="c_1\boldsymbol{v}_1 + \cdots + c_n\boldsymbol{v}_n" /> と表されるベクトルを、<InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n" /> の線形結合という（Definition 1.4-1）。その全体を <InlineMath math="\mathrm{Span}\{\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n\}" /> と書き、<InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n" /> が生成する部分空間という（Definition 1.4-2）。</p>
                        <p className="mt-2"><InlineMath math="a\boldsymbol{v}_1 + b\boldsymbol{v}_2 = (a, a + 2b, a + b) = (1, 5, 3)" /> とおくと、<InlineMath math="a = 1" />、<InlineMath math="1 + 2b = 5" /> より <InlineMath math="b = 2" /> であり、第 3 成分も <InlineMath math="1 + 2 = 3" /> で一致する。よって <InlineMath math="\boldsymbol{w} = \boldsymbol{v}_1 + 2\boldsymbol{v}_2" /> であり、<InlineMath math="\boldsymbol{w}" /> はスパンに属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>部分空間 <InlineMath math="W_1" />、<InlineMath math="W_2" /> の和空間と直和の定義を述べよ。また、和が直和であるための条件を、共通部分を用いて述べよ。</p>
                    <ExerciseSolution>
                        <p>和空間は <InlineMath math="W_1 + W_2 = \{\boldsymbol{w}_1 + \boldsymbol{w}_2 \mid \boldsymbol{w}_1 \in W_1,\ \boldsymbol{w}_2 \in W_2\}" /> である（Definition 1.5-1）。<InlineMath math="W_1 + W_2" /> の各ベクトルが <InlineMath math="\boldsymbol{w}_1 + \boldsymbol{w}_2" /> の形にただ一通りに表されるとき、和は直和であるといい、<InlineMath math="W_1 \oplus W_2" /> と書く（Definition 1.5-2）。</p>
                        <p className="mt-2">和が直和であるための必要十分条件は、<InlineMath math="W_1 \cap W_2 = \{\boldsymbol{0}\}" /> である（Theorem 1.5-2）。たとえば <InlineMath math="\mathbb{R}^2" /> で <InlineMath math="W_1 = \mathrm{Span}\{(1, 0)\}" />、<InlineMath math="W_2 = \mathrm{Span}\{(1, 1)\}" /> とすると、共通部分は <InlineMath math="\{\boldsymbol{0}\}" /> なので和は直和である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>次の <InlineMath math="\mathbb{R}^3" /> の部分集合が部分空間であるかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="W_1 = \{(x, y, z) \mid x + y + z = 1\}" /></p>
                    <p className="mt-2">(2) <InlineMath math="W_2 = \{(x, y, z) \mid xy = 0\}" /></p>
                    <p className="mt-2">(3) <InlineMath math="W_3 = \{(x, y, z) \mid x = 2y,\ z = 0\}" /></p>
                    <ExerciseSolution>
                        <p>Theorem 1.3-1 の 3 条件で判定する。</p>
                        <p className="mt-4">(1) <InlineMath math="0 + 0 + 0 \neq 1" /> なので <InlineMath math="\boldsymbol{0} \notin W_1" /> であり、部分空間ではない（§1.3 備考）。</p>
                        <p className="mt-4">(2) <InlineMath math="(1, 0, 0)" /> と <InlineMath math="(0, 1, 0)" /> は <InlineMath math="W_2" /> に属するが、和 <InlineMath math="(1, 1, 0)" /> は <InlineMath math="1 \cdot 1 \neq 0" /> なので属さない。和について閉じていないので、部分空間ではない。</p>
                        <p className="mt-4">(3) <InlineMath math="W_3 = \{(2t, t, 0) \mid t \in \mathbb{R}\}" /> である。<InlineMath math="t = 0" /> で零ベクトルを含み、<InlineMath math="(2s, s, 0) + (2t, t, 0) = (2(s + t), s + t, 0)" />、<InlineMath math="c(2t, t, 0) = (2ct, ct, 0)" /> はいずれも <InlineMath math="W_3" /> に属する。よって部分空間である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>次の集合が、指定されたベクトル空間の部分空間であるかどうかを判定せよ。ここで <InlineMath math="M_2(\mathbb{R})" /> は 2 次実正方行列全体、<InlineMath math="\mathbb{R}[x]_{\leq 2}" /> は 2 次以下の実係数多項式全体である。</p>
                    <p className="mt-2">(1) <InlineMath math="\{A \in M_2(\mathbb{R}) \mid \mathrm{tr}\,A = 0\}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\{A \in M_2(\mathbb{R}) \mid \det A = 0\}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\{p \in \mathbb{R}[x]_{\leq 2} \mid p(1) = 0\}" /></p>
                    <ExerciseSolution>
                        <p>(1) 部分空間である。<InlineMath math="\mathrm{tr}\,O = 0" /> であり、<InlineMath math="\mathrm{tr}(A + B) = \mathrm{tr}\,A + \mathrm{tr}\,B" />、<InlineMath math="\mathrm{tr}(cA) = c\,\mathrm{tr}\,A" /> なので、和とスカラー倍について閉じている（Theorem 1.3-1）。</p>
                        <p className="mt-4">(2) 部分空間ではない。<InlineMath math="A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}" />、<InlineMath math="B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}" /> はともに行列式が <InlineMath math="0" /> だが、<InlineMath math="A + B = I" /> の行列式は <InlineMath math="1" /> である。</p>
                        <p className="mt-4">(3) 部分空間である。零多項式は <InlineMath math="1" /> で値 <InlineMath math="0" /> をとる。<InlineMath math="p(1) = q(1) = 0" /> ならば <InlineMath math="(p + q)(1) = 0" />、<InlineMath math="(cp)(1) = cp(1) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="\mathbb{R}^3" /> の部分空間 <InlineMath math="W_1 = \{(x, y, z) \mid x + y + z = 0\}" /> と <InlineMath math="W_2 = \mathrm{Span}\{(1, 1, 1)\}" /> について、<InlineMath math="\mathbb{R}^3 = W_1 \oplus W_2" /> であることを確かめよ。また、<InlineMath math="(3, 0, 0)" /> を <InlineMath math="W_1" /> の元と <InlineMath math="W_2" /> の元の和に分解せよ。</p>
                    <ExerciseSolution>
                        <p>共通部分：<InlineMath math="t(1, 1, 1) \in W_1" /> とすると <InlineMath math="3t = 0" /> より <InlineMath math="t = 0" /> なので、<InlineMath math="W_1 \cap W_2 = \{\boldsymbol{0}\}" /> である。</p>
                        <p className="mt-2">和が全体になること：任意の <InlineMath math="\boldsymbol{x} = (x, y, z)" /> について <InlineMath math="m = \frac{x + y + z}{3}" /> とおくと</p>
                        <BlockMath math="\boldsymbol{x} = (x - m,\ y - m,\ z - m) + m(1, 1, 1)" />
                        <p className="mt-2">であり、第 1 項の成分の和は <InlineMath math="x + y + z - 3m = 0" /> なので <InlineMath math="W_1" /> に属する。よって <InlineMath math="W_1 + W_2 = \mathbb{R}^3" /> である。</p>
                        <p className="mt-2">Theorem 1.5-2 より、和は直和である。<InlineMath math="(3, 0, 0)" /> では <InlineMath math="m = 1" /> なので</p>
                        <BlockMath math="(3, 0, 0) = (2, -1, -1) + (1, 1, 1)" />
                        <p className="mt-2">と分解される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\mathbb{R}^3" /> の部分空間 <InlineMath math="W_1 = \{(x, y, z) \mid z = 0\}" />、<InlineMath math="W_2 = \{(x, y, z) \mid x = 0\}" /> について、<InlineMath math="W_1 \cap W_2" /> と <InlineMath math="W_1 + W_2" /> を求め、和空間の次元定理が成り立つことを確かめよ。また、和が直和であるかどうかを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W_1 \cap W_2 = \{(0, y, 0) \mid y \in \mathbb{R}\}" /> であり、これは <InlineMath math="y" /> 軸で次元は <InlineMath math="1" /> である。任意の <InlineMath math="(x, y, z)" /> は</p>
                        <BlockMath math="(x, y, z) = (x, y, 0) + (0, 0, z)" />
                        <p className="mt-2">と <InlineMath math="W_1" /> の元と <InlineMath math="W_2" /> の元の和で書けるので、<InlineMath math="W_1 + W_2 = \mathbb{R}^3" /> である。</p>
                        <p className="mt-2"><InlineMath math="\dim W_1 = \dim W_2 = 2" /> なので、<InlineMath math="\dim W_1 + \dim W_2 - \dim(W_1 \cap W_2) = 2 + 2 - 1 = 3 = \dim(W_1 + W_2)" /> となり、Theorem 1.5-1 が成り立つ。共通部分が <InlineMath math="\{\boldsymbol{0}\}" /> でないので、Theorem 1.5-2 より和は直和でない。たとえば <InlineMath math="(0, 1, 0)" /> は <InlineMath math="(0, 1, 0) + \boldsymbol{0}" /> とも <InlineMath math="\boldsymbol{0} + (0, 1, 0)" /> とも書ける。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="W_1" />、<InlineMath math="W_2" /> をベクトル空間 <InlineMath math="V" /> の部分空間とする。和集合 <InlineMath math="W_1 \cup W_2" /> が <InlineMath math="V" /> の部分空間であるための必要十分条件は、<InlineMath math="W_1 \subseteq W_2" /> または <InlineMath math="W_2 \subseteq W_1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>十分性：<InlineMath math="W_1 \subseteq W_2" /> なら <InlineMath math="W_1 \cup W_2 = W_2" />、<InlineMath math="W_2 \subseteq W_1" /> なら <InlineMath math="W_1 \cup W_2 = W_1" /> であり、いずれも部分空間である。</p>
                        <p className="mt-2">必要性：対偶を示す。<InlineMath math="W_1 \not\subseteq W_2" /> かつ <InlineMath math="W_2 \not\subseteq W_1" /> とすると、<InlineMath math="\boldsymbol{u} \in W_1 \setminus W_2" /> と <InlineMath math="\boldsymbol{v} \in W_2 \setminus W_1" /> がとれる。<InlineMath math="\boldsymbol{u} + \boldsymbol{v} \in W_1 \cup W_2" /> と仮定する。<InlineMath math="\boldsymbol{u} + \boldsymbol{v} \in W_1" /> なら、<InlineMath math="W_1" /> は部分空間なので <InlineMath math="\boldsymbol{v} = (\boldsymbol{u} + \boldsymbol{v}) + (-1)\boldsymbol{u} \in W_1" /> となり矛盾する。<InlineMath math="\boldsymbol{u} + \boldsymbol{v} \in W_2" /> なら、同様に <InlineMath math="\boldsymbol{u} \in W_2" /> となり矛盾する。よって <InlineMath math="\boldsymbol{u} + \boldsymbol{v} \notin W_1 \cup W_2" /> であり、和について閉じていないので部分空間ではない（Theorem 1.3-1、Example 1.5-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="W_1" />、<InlineMath math="W_2" /> をベクトル空間 <InlineMath math="V" /> の部分空間とする。<InlineMath math="W_1 + W_2" /> は <InlineMath math="W_1" /> と <InlineMath math="W_2" /> をともに含む部分空間であり、<InlineMath math="W_1" /> と <InlineMath math="W_2" /> をともに含む任意の部分空間 <InlineMath math="U" /> について <InlineMath math="W_1 + W_2 \subseteq U" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W_1 + W_2" /> は部分空間である（Proposition 1.5-1）。<InlineMath math="\boldsymbol{w}_1 \in W_1" /> は <InlineMath math="\boldsymbol{w}_1 + \boldsymbol{0}" /> と書け、<InlineMath math="\boldsymbol{0} \in W_2" /> なので <InlineMath math="\boldsymbol{w}_1 \in W_1 + W_2" /> である。よって <InlineMath math="W_1 \subseteq W_1 + W_2" /> であり、同様に <InlineMath math="W_2 \subseteq W_1 + W_2" /> である。</p>
                        <p className="mt-2"><InlineMath math="U" /> を <InlineMath math="W_1" /> と <InlineMath math="W_2" /> をともに含む部分空間とする。<InlineMath math="W_1 + W_2" /> の任意の元 <InlineMath math="\boldsymbol{w}_1 + \boldsymbol{w}_2" /> について、<InlineMath math="\boldsymbol{w}_1, \boldsymbol{w}_2 \in U" /> であり、<InlineMath math="U" /> は和について閉じているので <InlineMath math="\boldsymbol{w}_1 + \boldsymbol{w}_2 \in U" /> である。よって <InlineMath math="W_1 + W_2 \subseteq U" /> である。</p>
                        <p className="mt-2">したがって、<InlineMath math="W_1 + W_2" /> は <InlineMath math="W_1 \cup W_2" /> を含む最小の部分空間である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="V = C[-1, 1]" /> を区間 <InlineMath math="[-1, 1]" /> 上の実数値連続関数全体のベクトル空間とする。偶関数全体 <InlineMath math="W_e = \{f \in V \mid f(-x) = f(x)\}" /> と奇関数全体 <InlineMath math="W_o = \{f \in V \mid f(-x) = -f(x)\}" /> について、<InlineMath math="V = W_e \oplus W_o" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W_e" /> と <InlineMath math="W_o" /> が部分空間であること：零関数は偶関数かつ奇関数である。<InlineMath math="f, g" /> が偶関数なら <InlineMath math="(f + g)(-x) = f(x) + g(x)" />、<InlineMath math="(cf)(-x) = cf(x)" /> なので、和とスカラー倍も偶関数である。奇関数についても同様である（Theorem 1.3-1）。</p>
                        <p className="mt-2">和が <InlineMath math="V" /> 全体になること：<InlineMath math="f \in V" /> に対し</p>
                        <BlockMath math="\begin{aligned} f_e(x) &= \frac{f(x) + f(-x)}{2}, \\ f_o(x) &= \frac{f(x) - f(-x)}{2} \end{aligned}" />
                        <p className="mt-2">とおく。これらは連続で、<InlineMath math="f_e(-x) = f_e(x)" />、<InlineMath math="f_o(-x) = -f_o(x)" /> をみたし、<InlineMath math="f = f_e + f_o" /> である。よって <InlineMath math="V = W_e + W_o" /> である。</p>
                        <p className="mt-2">共通部分：<InlineMath math="f \in W_e \cap W_o" /> ならば、すべての <InlineMath math="x" /> で <InlineMath math="f(x) = f(-x) = -f(x)" /> なので <InlineMath math="f(x) = 0" /> である。よって <InlineMath math="W_e \cap W_o = \{0\}" /> であり、Theorem 1.5-2 より <InlineMath math="V = W_e \oplus W_o" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
