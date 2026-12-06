import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_12_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="\mathbb{P}^1" /> の相異なる 4 点 <InlineMath math="a, b, c, d" /> の複比 <InlineMath math="(a, b; c, d)" /> の定義を述べよ。また、<InlineMath math="\lambda = (1, 3; 2, 5)" /> を求め、<InlineMath math="(3, 1; 2, 5)" /> と <InlineMath math="(1, 2; 3, 5)" /> を、<InlineMath math="\lambda" /> を用いる公式と直接の計算の両方で求めよ。</p>
                    <ExerciseSolution>
                        <p>有限点では <InlineMath math="(a, b; c, d) = \dfrac{(c - a)(d - b)}{(c - b)(d - a)}" /> である（Definition 5.1-1）。</p>
                        <p className="mt-4"><InlineMath math="\lambda = \dfrac{(2 - 1)(5 - 3)}{(2 - 3)(5 - 1)} = \dfrac{2}{-4} = -\dfrac{1}{2}" /> である。</p>
                        <p className="mt-4">隣り合う 2 点の入れ替えで複比は逆数になるので（Proposition 5.1-1 (1)）<InlineMath math="(3, 1; 2, 5) = 1/\lambda = -2" /> である。直接計算すると <InlineMath math="\dfrac{(2 - 3)(5 - 1)}{(2 - 1)(5 - 3)} = \dfrac{-4}{2} = -2" /> で一致する。</p>
                        <p className="mt-4"><InlineMath math="(1, 2; 3, 5)" /> は、<InlineMath math="(1, 3; 2, 5)" /> の中央の 2 点 <InlineMath math="3, 2" /> を入れ替えたものである。中央の 2 点の入れ替えで複比は <InlineMath math="1 - \lambda" /> になるので（Proposition 5.1-1 (2)）、<InlineMath math="(1, 2; 3, 5) = 1 - \lambda = \dfrac{3}{2}" /> である。直接計算すると <InlineMath math="\dfrac{(3 - 1)(5 - 2)}{(3 - 2)(5 - 1)} = \dfrac{6}{4} = \dfrac{3}{2}" /> で一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>調和共役の定義を述べよ。また、<InlineMath math="0, 6" /> に関して、点 <InlineMath math="2" /> と調和共役な点 <InlineMath math="d" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>相異なる 4 点 <InlineMath math="a, b, c, d" /> が <InlineMath math="(a, b; c, d) = -1" /> を満たすとき、<InlineMath math="c" /> と <InlineMath math="d" /> は <InlineMath math="a, b" /> に関して互いに調和共役であるという（Definition 5.1-3）。</p>
                        <p className="mt-4"><InlineMath math="(0, 6; 2, d) = \dfrac{(2 - 0)(d - 6)}{(2 - 6)(d - 0)} = \dfrac{2(d - 6)}{-4d} = -1" /> より、<InlineMath math="2(d - 6) = 4d" />、<InlineMath math="d = -6" /> である。確認すると <InlineMath math="(0, 6; 2, -6) = \dfrac{2 \cdot (-12)}{(-4)(-6)} = -1" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>三角形が点に関して配景的であること、直線に関して配景的であることの定義を述べよ。また、<InlineMath math="A = (1, 0)" />、<InlineMath math="B = (0, 1)" />、<InlineMath math="C = (1, 1)" /> と、<InlineMath math="A' = (3, 0)" />、<InlineMath math="B' = (0, 3)" />、<InlineMath math="C' = (3, 3)" /> が原点に関して配景的であることと、対応する辺の交点が 1 直線上にあることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>直線 <InlineMath math="AA', BB', CC'" /> が 1 点 <InlineMath math="O" /> で交わるとき、点 <InlineMath math="O" /> に関して配景的であるという。対応する辺の交点 <InlineMath math="AB \cap A'B'" />、<InlineMath math="BC \cap B'C'" />、<InlineMath math="CA \cap C'A'" /> が 1 直線上にあるとき、その直線に関して配景的であるという（Definition 5.2-1）。</p>
                        <p className="mt-4"><InlineMath math="A' = 3A" />、<InlineMath math="B' = 3B" />、<InlineMath math="C' = 3C" /> であるから、3 直線 <InlineMath math="AA', BB', CC'" /> は原点を通り、原点に関して配景的である。</p>
                        <p className="mt-4">対応する辺は <InlineMath math="AB : x + y = 1" /> と <InlineMath math="A'B' : x + y = 3" />、<InlineMath math="BC : y = 1" /> と <InlineMath math="B'C' : y = 3" />、<InlineMath math="CA : x = 1" /> と <InlineMath math="C'A' : x = 3" /> で、どの組も平行である。したがって、交点は無限遠点 <InlineMath math="[1 : -1 : 0]" />、<InlineMath math="[1 : 0 : 0]" />、<InlineMath math="[0 : 1 : 0]" /> で、どれも無限遠直線 <InlineMath math="z = 0" /> 上にある。これは、デザルグの定理（Theorem 5.2-1）の例である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="A = (0, 0)" />、<InlineMath math="B = (4, 0)" />、<InlineMath math="C = (1, 2)" />、<InlineMath math="D = (1, -3)" /> を頂点とする完全四角形について、対角点 <InlineMath math="P = AB \cap CD" />、<InlineMath math="Q = AC \cap BD" />、<InlineMath math="R = AD \cap BC" /> と、直線 <InlineMath math="QR" /> と <InlineMath math="AB" /> の交点 <InlineMath math="S" /> を求め、<InlineMath math="(A, B; P, S) = -1" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="AB : y = 0" />、<InlineMath math="CD : x = 1" /> より <InlineMath math="P = (1, 0)" /> である。</p>
                        <p className="mt-4"><InlineMath math="AC : y = 2x" />、<InlineMath math="BD" /> は傾き <InlineMath math="\dfrac{-3 - 0}{1 - 4} = 1" /> で <InlineMath math="y = x - 4" /> である。<InlineMath math="2x = x - 4" /> より <InlineMath math="Q = (-4, -8)" /> である。</p>
                        <p className="mt-4"><InlineMath math="AD : y = -3x" />、<InlineMath math="BC" /> は傾き <InlineMath math="\dfrac{2}{1 - 4} = -\dfrac{2}{3}" /> で <InlineMath math="y = -\dfrac{2}{3}(x - 4)" /> である。<InlineMath math="-3x = -\dfrac{2}{3}x + \dfrac{8}{3}" /> より <InlineMath math="x = -\dfrac{8}{7}" />、<InlineMath math="R = \Bigl(-\dfrac{8}{7}, \dfrac{24}{7}\Bigr)" /> である。</p>
                        <p className="mt-4">直線 <InlineMath math="QR" /> の傾きは <InlineMath math="\dfrac{24/7 + 8}{-8/7 + 4} = \dfrac{80/7}{20/7} = 4" /> で、<InlineMath math="y + 8 = 4(x + 4)" />、すなわち <InlineMath math="y = 4x + 8" /> である。<InlineMath math="y = 0" /> との交点は <InlineMath math="S = (-2, 0)" /> である。</p>
                        <p className="mt-4"><InlineMath math="AB" /> 上の座標 <InlineMath math="x" /> で、<InlineMath math="A = 0" />、<InlineMath math="B = 4" />、<InlineMath math="P = 1" />、<InlineMath math="S = -2" /> であるから</p>
                        <BlockMath math="(A, B; P, S) = \frac{(1 - 0)(-2 - 4)}{(1 - 4)(-2 - 0)} = \frac{-6}{6} = -1" />
                        <p>となり、Theorem 5.1-2 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>直線 <InlineMath math="\ell : y = 0" /> 上に <InlineMath math="A = (1, 0)" />、<InlineMath math="B = (3, 0)" />、<InlineMath math="C = (4, 0)" />、直線 <InlineMath math="m : x = 0" /> 上に <InlineMath math="A' = (0, 1)" />、<InlineMath math="B' = (0, 2)" />、<InlineMath math="C' = (0, 5)" /> をとる。3 点 <InlineMath math="X = AB' \cap A'B" />、<InlineMath math="Y = AC' \cap A'C" />、<InlineMath math="Z = BC' \cap B'C" /> を求め、これらが 1 直線上にあることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="AB' : 2x + y = 2" />、<InlineMath math="A'B : x + 3y = 3" /> より、<InlineMath math="y = 2 - 2x" /> を代入して <InlineMath math="-5x = -3" />、<InlineMath math="X = \Bigl(\dfrac{3}{5}, \dfrac{4}{5}\Bigr)" /> である。</p>
                        <p className="mt-4"><InlineMath math="AC' : 5x + y = 5" />、<InlineMath math="A'C : x + 4y = 4" /> より <InlineMath math="Y = \Bigl(\dfrac{16}{19}, \dfrac{15}{19}\Bigr)" /> である。</p>
                        <p className="mt-4"><InlineMath math="BC' : 5x + 3y = 15" />、<InlineMath math="B'C : x + 2y = 4" /> より、<InlineMath math="x = 4 - 2y" /> を代入して <InlineMath math="-7y = -5" />、<InlineMath math="Z = \Bigl(\dfrac{18}{7}, \dfrac{5}{7}\Bigr)" /> である。</p>
                        <p className="mt-4"><InlineMath math="XY" /> と <InlineMath math="XZ" /> の傾きを比べる。</p>
                        <BlockMath math="\begin{aligned} \frac{15/19 - 4/5}{16/19 - 3/5} &= \frac{-1/95}{23/95} = -\frac{1}{23}, \\ \frac{5/7 - 4/5}{18/7 - 3/5} &= \frac{-3/35}{69/35} = -\frac{1}{23} \end{aligned}" />
                        <p>で、傾きが等しいから <InlineMath math="X, Y, Z" /> は共線である（Theorem 5.3-1：パッポスの定理）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>実射影二次曲線の分類（射影変換で移される 5 つの標準形）を述べよ。また、次の射影二次曲線がどれにあたるかを答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="x^2 + 2y^2 + 3z^2 = 0" />　(2) <InlineMath math="x^2 - 4y^2 = 0" />　(3) <InlineMath math="xy - z^2 = 0" /></p>
                    <ExerciseSolution>
                        <p>射影二次曲線は、射影変換により、次のいずれかに移る（Theorem 5.4-1）。</p>
                        <BlockMath math="\begin{aligned} &x^2 + y^2 + z^2 = 0 \ (\text{空}), \quad x^2 + y^2 - z^2 = 0 \ (\text{非退化}), \\ &x^2 + y^2 = 0 \ (\text{1 点}), \quad x^2 - y^2 = 0 \ (\text{交わる 2 直線}), \\ &x^2 = 0 \ (\text{重複した 1 直線}) \end{aligned}" />
                        <p className="mt-4">(1) 係数がすべて正で、階数 <InlineMath math="3" />、符号数 <InlineMath math="(3, 0)" /> であるから、空集合である（どの <InlineMath math="[x : y : z]" /> でも左辺は正）。</p>
                        <p className="mt-4">(2) <InlineMath math="x^2 - 4y^2 = (x - 2y)(x + 2y)" /> で、階数 <InlineMath math="2" />、符号数 <InlineMath math="(1, 1)" /> であるから、交わる 2 直線 <InlineMath math="x = 2y" /> と <InlineMath math="x = -2y" /> である。</p>
                        <p className="mt-4">(3) 対称行列は <InlineMath math="\begin{pmatrix} 0 & 1/2 & 0 \\ 1/2 & 0 & 0 \\ 0 & 0 & -1 \end{pmatrix}" />、行列式は <InlineMath math="-1 \cdot (0 - 1/4) = 1/4 \neq 0" /> で非退化である。<InlineMath math="xy = \dfrac{(x + y)^2 - (x - y)^2}{4}" /> より、<InlineMath math="\dfrac{(x + y)^2}{4} - \dfrac{(x - y)^2}{4} - z^2" /> で符号数は <InlineMath math="(1, 2)" />、空でない非退化二次曲線（<InlineMath math="x^2 + y^2 - z^2 = 0" /> の型）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>円 <InlineMath math="C : x^2 + y^2 = 4" /> に関して、点 <InlineMath math="p = (5, 0)" /> の極線を求めよ。また、極線と円の交点での接線がどちらも <InlineMath math="p" /> を通ることと、直線 <InlineMath math="y = 0" /> が <InlineMath math="C" /> と交わる 2 点を <InlineMath math="q_1, q_2" />、極線との交点を <InlineMath math="r" /> として、<InlineMath math="(q_1, q_2; p, r) = -1" /> となることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>斉次化すると <InlineMath math="x^2 + y^2 - 4z^2 = 0" />、<InlineMath math="A = \mathrm{diag}(1, 1, -4)" />、<InlineMath math="p = [5 : 0 : 1]" /> である。<InlineMath math="Ap = (5, 0, -4)" /> より、極線は <InlineMath math="5x - 4z = 0" />、すなわち <InlineMath math="x = \dfrac{4}{5}" /> である（Definition 5.4-1）。</p>
                        <p className="mt-4">極線と円の交点は <InlineMath math="y^2 = 4 - \dfrac{16}{25} = \dfrac{84}{25}" /> より <InlineMath math="q_\pm = \Bigl(\dfrac{4}{5}, \pm\dfrac{2\sqrt{21}}{5}\Bigr)" /> である。<InlineMath math="q_\pm" /> での接線は <InlineMath math="\dfrac{4}{5}x \pm \dfrac{2\sqrt{21}}{5}y = 4" /> で、<InlineMath math="(5, 0)" /> を代入すると <InlineMath math="4 = 4" /> となり、どちらも <InlineMath math="p" /> を通る（Proposition 5.4-2）。</p>
                        <p className="mt-4">直線 <InlineMath math="y = 0" /> は <InlineMath math="q_{1,2} = (\pm 2, 0)" /> で円と交わり、極線との交点は <InlineMath math="r = (4/5, 0)" /> である。<InlineMath math="x" /> 座標で</p>
                        <BlockMath math="\begin{aligned} (2, -2; 5, \tfrac{4}{5}) &= \frac{(5 - 2)(\frac{4}{5} + 2)}{(5 + 2)(\frac{4}{5} - 2)} \\ &= \frac{42/5}{-42/5} \\ &= -1 \end{aligned}" />
                        <p>となり、Theorem 5.4-3 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>相異なる 4 点 <InlineMath math="a, b, c, d \in \mathbb{R}" /> の複比 <InlineMath math="\lambda = (a, b; c, d)" /> について、<InlineMath math="(b, a; c, d) = 1/\lambda" /> と <InlineMath math="(a, c; b, d) = 1 - \lambda" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda = \dfrac{(c - a)(d - b)}{(c - b)(d - a)}" /> である。定義より</p>
                        <BlockMath math="(b, a; c, d) = \frac{(c - b)(d - a)}{(c - a)(d - b)} = \frac{1}{\lambda}" />
                        <p>である。次に <InlineMath math="1 - \lambda" /> の分子を計算すると、</p>
                        <BlockMath math="\begin{aligned} &(c - b)(d - a) - (c - a)(d - b) \\ &\quad = (cd - ca - bd + ab) - (cd - cb - ad + ab) \\ &\quad = c(b - a) + d(a - b) = (b - a)(c - d) \end{aligned}" />
                        <p>であるから、</p>
                        <BlockMath math="\begin{aligned} 1 - \lambda &= \frac{(b - a)(c - d)}{(c - b)(d - a)} \\ &= \frac{(b - a)(d - c)}{(b - c)(d - a)} \end{aligned}" />
                        <p>である。これは <InlineMath math="(a, c; b, d) = \dfrac{(b - a)(d - c)}{(b - c)(d - a)}" /> に等しい（Proposition 5.1-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>相異なる 3 点 <InlineMath math="a, b, c \in \mathbb{R}" /> に対し、<InlineMath math="(a, b; c, d) = -1" /> を満たす <InlineMath math="d \in \mathbb{R} \cup \{\infty\}" /> がただ 1 つ存在することを証明せよ。また、<InlineMath math="2c \neq a + b" /> のとき <InlineMath math="d = \dfrac{(a + b)c - 2ab}{2c - a - b}" />、<InlineMath math="2c = a + b" /> のとき <InlineMath math="d = \infty" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d" /> が有限のとき、<InlineMath math="(a, b; c, d) = -1" /> は <InlineMath math="(c - a)(d - b) = -(c - b)(d - a)" /> と同値である。両辺を展開して整理すると</p>
                        <BlockMath math="d\,(2c - a - b) = (a + b)c - 2ab" />
                        <p>を得る。</p>
                        <p className="mt-4">(i) <InlineMath math="2c \neq a + b" /> のとき。有限の解は <InlineMath math="d = \dfrac{(a + b)c - 2ab}{2c - a - b}" /> のただ 1 つである。これが <InlineMath math="a, b, c" /> と異なることを確かめる。</p>
                        <BlockMath math="\begin{aligned} c(2c - a - b) - \bigl((a + b)c - 2ab\bigr) &= 2(c - a)(c - b), \\ a(2c - a - b) - \bigl((a + b)c - 2ab\bigr) &= (a - b)(c - a) \end{aligned}" />
                        <p>で、右辺は <InlineMath math="a, b, c" /> が相異なるので <InlineMath math="0" /> でない。したがって <InlineMath math="d \neq c" />、<InlineMath math="d \neq a" /> で、同様に <InlineMath math="d \neq b" />（<InlineMath math="b(2c - a - b) - ((a + b)c - 2ab) = (b - a)(c - b) \neq 0" />）である。また <InlineMath math="d = \infty" /> は解でない（<InlineMath math="(a, b; c, \infty) = \dfrac{c - a}{c - b} = -1" /> とすると <InlineMath math="2c = a + b" /> となる）。</p>
                        <p className="mt-4">(ii) <InlineMath math="2c = a + b" /> のとき。左辺は <InlineMath math="0" />、右辺は <InlineMath math="(a + b)c - 2ab = 2(c^2 - ab) = \dfrac{(a - b)^2}{2} \neq 0" /> となるので、有限の解はない。一方 <InlineMath math="d = \infty" /> とすると、<InlineMath math="(a, b; c, \infty) = \dfrac{c - a}{c - b} = \dfrac{(b - a)/2}{(a - b)/2} = -1" /> で、これが唯一の解である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>非退化な射影二次曲線 <InlineMath math="C : x^{\mathsf{T}}Ax = 0" /> について、相異なる 2 点 <InlineMath math="p, q" /> の極線の交点を <InlineMath math="r" /> とする。<InlineMath math="r" /> の極線は直線 <InlineMath math="pq" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> は可逆であるから、<InlineMath math="p, q" /> が相異なる（一次独立）なら <InlineMath math="Ap, Aq" /> も一次独立で、<InlineMath math="p, q" /> の極線は相異なる 2 直線であり、交点 <InlineMath math="r" /> がただ 1 つ存在する（Definition 5.4-1）。</p>
                        <p className="mt-4"><InlineMath math="r" /> は <InlineMath math="p" /> の極線上にあるので <InlineMath math="p^{\mathsf{T}}Ar = 0" />、<InlineMath math="q" /> の極線上にあるので <InlineMath math="q^{\mathsf{T}}Ar = 0" /> である。<InlineMath math="A" /> は対称であるから <InlineMath math="r^{\mathsf{T}}Ap = 0" />、<InlineMath math="r^{\mathsf{T}}Aq = 0" /> でもある（Theorem 5.4-2）。</p>
                        <p className="mt-4">直線 <InlineMath math="pq" /> 上の任意の点 <InlineMath math="sp + tq" /> に対し、</p>
                        <BlockMath math="r^{\mathsf{T}}A(sp + tq) = s\,r^{\mathsf{T}}Ap + t\,r^{\mathsf{T}}Aq = 0" />
                        <p>である。したがって、直線 <InlineMath math="pq" /> は、<InlineMath math="r" /> の極線 <InlineMath math="\{x : r^{\mathsf{T}}Ax = 0\}" /> に含まれる。どちらも直線であるから一致し、<InlineMath math="r" /> の極線は直線 <InlineMath math="pq" /> である。すなわち、<InlineMath math="r" /> は直線 <InlineMath math="pq" /> の極である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
