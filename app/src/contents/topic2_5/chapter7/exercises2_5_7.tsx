import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_5_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>位相空間 <InlineMath math="X" /> の開被覆、有限部分被覆、および <InlineMath math="X" /> がコンパクトであることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 7.1-1 より、<InlineMath math="X" /> の開集合族 <InlineMath math="\{U_\lambda\}_{\lambda \in \Lambda}" /> が <InlineMath math="K \subset X" /> の開被覆であるとは、<InlineMath math="\displaystyle K \subset \bigcup_{\lambda} U_\lambda" /> が成り立つことをいう。開被覆の部分族で再び <InlineMath math="K" /> の開被覆となるものを部分被覆といい、有限個の集合からなるものを有限部分被覆という。</p>
                        <p className="mt-2">Definition 7.1-2 より、<InlineMath math="X" /> がコンパクトであるとは、<InlineMath math="X" /> の任意の開被覆が有限部分被覆をもつことをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>次の定義と定理を述べよ。</p>
                    <p className="mt-2">(1) 逐次コンパクト性の定義</p>
                    <p className="mt-2">(2) <InlineMath math="\mathbb{R}^n" /> におけるコンパクト集合の特徴づけ（ハイネ＝ボレルの定理）</p>
                    <p className="mt-2">(3) 局所コンパクト空間の定義</p>
                    <ExerciseSolution>
                        <p>(1) Definition 7.6-1 より、位相空間 <InlineMath math="X" /> が逐次コンパクトであるとは、<InlineMath math="X" /> の任意の点列が、<InlineMath math="X" /> の点に収束する部分列をもつことをいう。</p>
                        <p className="mt-2">(2) Theorem 7.5-1 より、<InlineMath math="\mathbb{R}^n" /> の部分集合 <InlineMath math="K" /> がコンパクトであることは、<InlineMath math="K" /> が有界な閉集合であることと同値である。</p>
                        <p className="mt-2">(3) Definition 7.8-1 より、ハウスドルフ空間 <InlineMath math="X" /> が局所コンパクトであるとは、すべての点 <InlineMath math="x" /> に対して、コンパクト集合 <InlineMath math="K" /> と開集合 <InlineMath math="U" /> で <InlineMath math="x \in U \subset K" /> をみたすものが存在することをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={3}>
                    <p>次を示せ。</p>
                    <p>(1) 開区間 <InlineMath math="(0, 1)" /> は、通常の位相に関してコンパクトでない。</p>
                    <p>(2) 位相空間の有限部分集合はコンパクトである。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="U_n = (1/n, 1)" />（<InlineMath math="n \geq 2" />）とおくと、<InlineMath math="\displaystyle \bigcup_{n} U_n = (0, 1)" /> であり、<InlineMath math="\{U_n\}" /> は <InlineMath math="(0, 1)" /> の開被覆である。有限個 <InlineMath math="U_{n_1}, \dots, U_{n_k}" /> をとると、<InlineMath math="N = \max n_i" /> として <InlineMath math="\displaystyle \bigcup_i U_{n_i} = U_N = (1/N, 1)" /> であり、<InlineMath math="1/(N+1) \in (0, 1)" /> を含まない。よって有限部分被覆は存在せず、<InlineMath math="(0, 1)" /> はコンパクトでない（Definition 7.1-2）。</p>
                        <p className="mt-4">(2) <InlineMath math="K = \{x_1, \dots, x_n\}" /> と <InlineMath math="K" /> の開被覆 <InlineMath math="\{U_\lambda\}" /> をとる。各 <InlineMath math="x_i" /> に対し <InlineMath math="x_i \in U_{\lambda_i}" /> となる <InlineMath math="\lambda_i" /> を選ぶと、<InlineMath math="\{U_{\lambda_1}, \dots, U_{\lambda_n}\}" /> は有限部分被覆である（Proposition 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\mathbb{R}^2" /> の部分集合 <InlineMath math="A = \{ (x, y) \mid x^2 + y^2 \leq 1 \}" />、<InlineMath math="B = \{ (x, y) \mid x^2 + y^2 < 1 \}" />、<InlineMath math="C = \{ (x, y) \mid xy = 1 \}" /> のうち、コンパクトであるものを選べ。（Theorem 7.5-1）</p>
                    <ExerciseSolution>
                        <p>Theorem 7.5-1 より、有界かつ閉であるかどうかを調べる。</p>
                        <p className="mt-2"><InlineMath math="A" />：<InlineMath math="A" /> は原点中心の閉円板で、<InlineMath math="(x, y) \in A" /> ならば <InlineMath math="|x|, |y| \leq 1" /> なので有界である。また、<InlineMath math="A" /> の補集合 <InlineMath math="\{ x^2 + y^2 > 1 \}" /> は開集合（Corollary 3.2-1）なので閉集合である。よってコンパクトである。</p>
                        <p className="mt-2"><InlineMath math="B" />：<InlineMath math="B" /> は有界であるが、点 <InlineMath math="(1, 0) \notin B" /> は <InlineMath math="B" /> の点列 <InlineMath math="(1 - 1/n, 0)" /> の極限なので <InlineMath math="B" /> は閉集合でない。よってコンパクトでない。</p>
                        <p className="mt-2"><InlineMath math="C" />：<InlineMath math="C" /> は閉集合であるが、<InlineMath math="(n, 1/n) \in C" /> であるから有界でない。よってコンパクトでない。</p>
                        <p className="mt-2">したがって、コンパクトであるのは <InlineMath math="A" /> のみである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>単位円周 <InlineMath math="S^1 = \{ (x, y) \mid x^2 + y^2 = 1 \}" /> はコンパクトであることを示し、連続関数 <InlineMath math="f(x, y) = x + 2y" /> の <InlineMath math="S^1" /> 上の最大値と最小値を求めよ。（Theorem 7.2-1、Theorem 7.3-1）</p>
                    <ExerciseSolution>
                        <p>写像 <InlineMath math="\gamma: [0, 2\pi] \to \mathbb{R}^2" />、<InlineMath math="\gamma(t) = (\cos t, \sin t)" /> は連続であり、像は <InlineMath math="S^1" /> である。<InlineMath math="[0, 2\pi]" /> は有界閉集合なのでコンパクトであり（Theorem 7.5-1）、Theorem 7.2-1 より <InlineMath math="S^1 = \gamma([0, 2\pi])" /> はコンパクトである。</p>
                        <p className="mt-2"><InlineMath math="f" /> は <InlineMath math="S^1" /> 上の連続関数であるから、Theorem 7.3-1 より最大値と最小値をとる。具体的に求める。<InlineMath math="f(\cos t, \sin t) = \cos t + 2 \sin t" /> であり、<InlineMath math="\cos\varphi = 1/\sqrt{5}" />、<InlineMath math="\sin\varphi = 2/\sqrt{5}" /> となる <InlineMath math="\varphi" /> をとると、</p>
                        <p className="mt-2 ml-4"><InlineMath math="\cos t + 2 \sin t = \sqrt{5} \cos(t - \varphi)" /></p>
                        <p>である。よって最大値は <InlineMath math="\sqrt{5}" />（<InlineMath math="t = \varphi" /> のとき）、最小値は <InlineMath math="-\sqrt{5}" />（<InlineMath math="t = \varphi + \pi" /> のとき）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>(1) 開区間 <InlineMath math="(0, 1)" /> は逐次コンパクトでないことを示せ。</p>
                    <p>(2) 実数直線 <InlineMath math="\mathbb{R}" /> は局所コンパクトであるが、コンパクトでないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) 点列 <InlineMath math="x_n = 1/n" /> は <InlineMath math="(0, 1)" /> の点列（<InlineMath math="n \geq 2" />）であり、<InlineMath math="\mathbb{R}" /> で <InlineMath math="0" /> に収束する。したがって任意の部分列も <InlineMath math="0" /> に収束し、極限の一意性より <InlineMath math="(0, 1)" /> の点には収束しない。よって <InlineMath math="(0, 1)" /> は逐次コンパクトでない（Definition 7.6-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="\mathbb{R}" /> はハウスドルフ空間である。<InlineMath math="x \in \mathbb{R}" /> に対し、<InlineMath math="U = (x - 1, x + 1)" />、<InlineMath math="K = [x - 1, x + 1]" /> とおくと、<InlineMath math="K" /> は有界閉集合なのでコンパクトであり（Theorem 7.5-1）、<InlineMath math="x \in U \subset K" /> である。よって <InlineMath math="\mathbb{R}" /> は局所コンパクトである（Definition 7.8-1）。一方、<InlineMath math="\mathbb{R}" /> は有界でないので、Theorem 7.5-1 よりコンパクトでない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>次を示せ。</p>
                    <p>(1) 空でない位相空間 <InlineMath math="X, Y" /> について、積空間 <InlineMath math="X \times Y" /> がコンパクトならば、<InlineMath math="X" /> と <InlineMath math="Y" /> はコンパクトである。</p>
                    <p>(2) <InlineMath math="\mathbb{R}^2" /> の開集合 <InlineMath math="W = \{ (x, y) \mid |xy| < 1 \}" /> は <InlineMath math="\{0\} \times \mathbb{R}" /> を含むが、<InlineMath math="U \times \mathbb{R} \subset W" /> をみたす <InlineMath math="0" /> の開近傍 <InlineMath math="U" /> は存在しない。</p>
                    <ExerciseSolution>
                        <p>(1) 射影 <InlineMath math="p_X: X \times Y \to X" /> は連続である（Definition 5.2-1）。<InlineMath math="Y \neq \emptyset" /> であるから、<InlineMath math="y_0 \in Y" /> をとると、任意の <InlineMath math="x \in X" /> について <InlineMath math="p_X(x, y_0) = x" /> であり、<InlineMath math="p_X" /> は全射である。Theorem 7.2-1 より <InlineMath math="X = p_X(X \times Y)" /> はコンパクトである。<InlineMath math="Y" /> についても同様である。</p>
                        <p className="mt-4">(2) <InlineMath math="(x, y) \mapsto xy" /> は連続であり、<InlineMath math="W" /> は開区間 <InlineMath math="(-1, 1)" /> の逆像であるから開集合である。<InlineMath math="x = 0" /> ならば <InlineMath math="|xy| = 0 < 1" /> であるから <InlineMath math="\{0\} \times \mathbb{R} \subset W" /> である。<InlineMath math="U" /> を <InlineMath math="0" /> の開近傍とすると、<InlineMath math="(-\delta, \delta) \subset U" /> をみたす <InlineMath math="\delta > 0" /> がある。<InlineMath math="x = \delta/2" />、<InlineMath math="y = 2/x" /> とおくと <InlineMath math="(x, y) \in U \times \mathbb{R}" /> であるが <InlineMath math="|xy| = 2" /> であり、<InlineMath math="(x, y) \notin W" /> である。よって <InlineMath math="U \times \mathbb{R} \not\subset W" /> である。<InlineMath math="\mathbb{R}" /> がコンパクトでないため、チューブ補題（Lemma 7.4-1）の結論が成り立たない例になっている（Example 7.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>連続写像 <InlineMath math="f: X \to Y" /> と、<InlineMath math="X" /> のコンパクト部分集合 <InlineMath math="K" /> について、像 <InlineMath math="f(K)" /> は <InlineMath math="Y" /> のコンパクト集合であることを証明せよ。（Theorem 7.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{V_\lambda\}_{\lambda \in \Lambda}" /> を <InlineMath math="f(K)" /> の開被覆（<InlineMath math="Y" /> の開集合族で <InlineMath math="f(K) \subset \bigcup V_\lambda" />）とする（Proposition 7.1-2）。</p>
                        <p className="mt-2"><InlineMath math="f" /> は連続なので、各 <InlineMath math="f^{-1}(V_\lambda)" /> は <InlineMath math="X" /> の開集合である。また、<InlineMath math="x \in K" /> ならば <InlineMath math="f(x) \in V_\lambda" /> となる <InlineMath math="\lambda" /> があり、<InlineMath math="x \in f^{-1}(V_\lambda)" /> である。よって <InlineMath math="\displaystyle K \subset \bigcup_\lambda f^{-1}(V_\lambda)" /> であり、<InlineMath math="\{f^{-1}(V_\lambda)\}" /> は <InlineMath math="K" /> の開被覆である。</p>
                        <p className="mt-2"><InlineMath math="K" /> はコンパクトなので、有限個 <InlineMath math="\lambda_1, \dots, \lambda_n" /> が存在して <InlineMath math="\displaystyle K \subset \bigcup_{i=1}^n f^{-1}(V_{\lambda_i})" /> となる。このとき <InlineMath math="\displaystyle f(K) \subset \bigcup_{i=1}^n V_{\lambda_i}" /> である。したがって、<InlineMath math="\{V_\lambda\}" /> の有限部分被覆が得られ、<InlineMath math="f(K)" /> はコンパクトである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="X" /> をハウスドルフ空間、<InlineMath math="K \subset X" /> をコンパクト集合とする。<InlineMath math="x \in X \setminus K" /> に対して、<InlineMath math="x \in U" />、<InlineMath math="K \subset V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> が存在すること、したがって <InlineMath math="K" /> は閉集合であることを証明せよ。（Theorem 7.2-2 (1)）</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="y \in K" /> について、<InlineMath math="x \neq y" /> であり、<InlineMath math="X" /> はハウスドルフなので、<InlineMath math="x \in U_y,\ y \in V_y" /> かつ <InlineMath math="U_y \cap V_y = \emptyset" /> をみたす開集合 <InlineMath math="U_y, V_y" /> がある。</p>
                        <p className="mt-2"><InlineMath math="\{V_y\}_{y \in K}" /> は <InlineMath math="K" /> の開被覆であり、<InlineMath math="K" /> はコンパクトなので、有限個 <InlineMath math="y_1, \dots, y_n" /> によって <InlineMath math="K \subset V = V_{y_1} \cup \dots \cup V_{y_n}" /> となる。<InlineMath math="U = U_{y_1} \cap \dots \cap U_{y_n}" /> とおく（<InlineMath math="K" /> が空でなければ <InlineMath math="n \geq 1" />。<InlineMath math="K = \emptyset" /> のときは <InlineMath math="U = X,\ V = \emptyset" /> とする）。</p>
                        <p className="mt-2">有限個の開集合の共通部分なので <InlineMath math="U" /> は開集合で <InlineMath math="x \in U" /> であり、<InlineMath math="V" /> は開集合で <InlineMath math="K \subset V" /> である。また、各 <InlineMath math="i" /> について <InlineMath math="U \subset U_{y_i}" /> であるから <InlineMath math="U \cap V_{y_i} = \emptyset" /> であり、<InlineMath math="U \cap V = \emptyset" /> が成り立つ。</p>
                        <p className="mt-2">したがって <InlineMath math="U \subset X \setminus K" /> であり、各 <InlineMath math="x \in X \setminus K" /> が <InlineMath math="X \setminus K" /> に含まれる開近傍 <InlineMath math="U" /> をもつので、<InlineMath math="X \setminus K" /> は開集合である。よって <InlineMath math="K" /> は閉集合である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="X" /> をコンパクト空間、<InlineMath math="Y" /> をハウスドルフ空間とする。連続な全単射 <InlineMath math="f: X \to Y" /> は同相写像であることを証明せよ。（Theorem 7.3-2）</p>
                    <ExerciseSolution>
                        <p>Proposition 4.1-2 より、連続な全単射 <InlineMath math="f" /> について、閉写像であることを示せば同相写像であることが従う。</p>
                        <p className="mt-2"><InlineMath math="F" /> を <InlineMath math="X" /> の閉集合とする。コンパクト空間の閉部分集合はコンパクトであるから（Proposition 7.2-1）、<InlineMath math="F" /> はコンパクトである。<InlineMath math="f" /> は連続なので、Theorem 7.2-1 より <InlineMath math="f(F)" /> は <InlineMath math="Y" /> のコンパクト集合である。<InlineMath math="Y" /> はハウスドルフ空間なので、Theorem 7.2-2 (1) より、コンパクト集合 <InlineMath math="f(F)" /> は <InlineMath math="Y" /> の閉集合である。</p>
                        <p className="mt-2">したがって <InlineMath math="f" /> は閉写像であり、Proposition 4.1-2 より同相写像である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={11}>
                    <p>位相空間 <InlineMath math="X" /> の部分集合の族 <InlineMath math="\{A_\lambda\}_{\lambda \in \Lambda}" /> が局所有限であるとき、次の等式が成り立つことを証明せよ。（Lemma 7.9-1）</p>
                    <BlockMath math="\overline{\bigcup_{\lambda \in \Lambda} A_\lambda} = \bigcup_{\lambda \in \Lambda} \overline{A_\lambda}" />
                    <p>また、局所有限性を仮定しないと成り立たない例を挙げよ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="\lambda" /> について <InlineMath math="A_\lambda \subset \bigcup A_\mu" /> であるから <InlineMath math="\overline{A_\lambda} \subset \overline{\bigcup A_\mu}" /> であり、右辺は左辺に含まれる。</p>
                        <p className="mt-2">逆に、<InlineMath math="x" /> が右辺に属さないとする。局所有限性（Definition 7.9-1）より、<InlineMath math="x" /> の近傍で有限個の <InlineMath math="A_{\lambda_1}, \dots, A_{\lambda_k}" /> 以外と交わらないものがあり、その内部をとって開近傍 <InlineMath math="U" /> としてよい。</p>
                        <BlockMath math="V = U \setminus (\overline{A_{\lambda_1}} \cup \dots \cup \overline{A_{\lambda_k}})" />
                        <p>とおくと、有限個の閉集合の和集合は閉集合であるから <InlineMath math="V" /> は開集合であり、<InlineMath math="x" /> は右辺に属さないので <InlineMath math="x \in V" /> である。<InlineMath math="\lambda \notin \{\lambda_1, \dots, \lambda_k\}" /> ならば <InlineMath math="V \cap A_\lambda \subset U \cap A_\lambda = \emptyset" /> であり、<InlineMath math="\lambda = \lambda_i" /> ならば <InlineMath math="V \cap A_{\lambda_i} \subset V \cap \overline{A_{\lambda_i}} = \emptyset" /> である。よって <InlineMath math="V \cap \bigcup A_\lambda = \emptyset" /> であり、<InlineMath math="x" /> は左辺に属さない。以上より等式が成り立つ。</p>
                        <p className="mt-2">反例：<InlineMath math="\mathbb{R}" /> の族 <InlineMath math="A_n = \{1/n\}" />（<InlineMath math="n \geq 1" />）では、右辺は <InlineMath math="\{1/n \mid n \geq 1\}" /> であるが、<InlineMath math="1/n \to 0" /> より <InlineMath math="0" /> は左辺に属する。<InlineMath math="0" /> の任意の近傍は無限個の <InlineMath math="A_n" /> と交わるので、この族は局所有限でない（Example 7.9-3）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={12}>
                    <p>位相空間 <InlineMath math="X" /> がハウスドルフであるための必要十分条件は、どのネットも2つ以上の点に収束しないことである。これを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> がハウスドルフで <InlineMath math="x_{\alpha} \to x" />、<InlineMath math="x_{\alpha} \to y" />、<InlineMath math="x \neq y" /> とする。交わらない近傍 <InlineMath math="U, V" /> をとる。ある <InlineMath math="\alpha_1, \alpha_2" /> から先で <InlineMath math="x_{\alpha} \in U" />、<InlineMath math="x_{\alpha} \in V" /> となる。有向性より両方の先にある <InlineMath math="\alpha" /> がとれ、<InlineMath math="x_{\alpha} \in U \cap V" /> となって矛盾する。</p>
                        <p>逆に <InlineMath math="X" /> がハウスドルフでないとする。ある <InlineMath math="x \neq y" /> の任意の開近傍 <InlineMath math="U, V" /> が交わる。組 <InlineMath math="(U, V)" /> を逆の包含関係で順序づけると有向集合になる。<InlineMath math="x_{(U,V)} \in U \cap V" /> を選ぶと、このネットは <InlineMath math="x" /> にも <InlineMath math="y" /> にも収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
