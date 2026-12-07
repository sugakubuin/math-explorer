import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_2_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p><InlineMath math="1, i, -1" /> をそれぞれ <InlineMath math="0, 1, \infty" /> に写すメビウス変換 <InlineMath math="T" /> を求めよ。また、<InlineMath math="T" /> による単位円周の像を答えよ。（Theorem 8.2-2）</p>
                    <ExerciseSolution>
                        <p>Theorem 8.2-2 より、<InlineMath math="T(z)" /> は複比 <InlineMath math="(z, 1, i, -1)" /> に等しい。実際 <InlineMath math="(T(z), 0, 1, \infty)" /> は <InlineMath math="\infty" /> を含む因子を除いて <InlineMath math="T(z)" /> となるので</p>
                        <BlockMath math="T(z) = \frac{(z - 1)(i + 1)}{(z + 1)(i - 1)}" />
                        <p className="mt-2">である。<InlineMath math="(i + 1)/(i - 1) = (1 + i)(-1 - i)/((i - 1)(-1 - i)) = -2i/2 = -i" /> なので、<InlineMath math="T(z) = -i\frac{z - 1}{z + 1}" /> である。<InlineMath math="T(1) = 0" />、<InlineMath math="T(-1) = \infty" />、<InlineMath math="T(i) = -i(i - 1)/(i + 1) = 1" /> であり、確かに条件を満たす。</p>
                        <p className="mt-2">単位円周は <InlineMath math="1, i, -1" /> を通る円なので、円円対応（Theorem 8.2-1）により、その像は <InlineMath math="0, 1, \infty" /> を通る一般化された円である。<InlineMath math="\infty" /> を通るので直線であり、<InlineMath math="0" /> と <InlineMath math="1" /> を通るので実軸である。よって単位円周の像は <InlineMath math="\mathbb{R} \cup \{\infty\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p><InlineMath math="f(z) = z^3 - 3z" /> が等角でない点を求めよ。また、その点で曲線のなす角は何倍になるかを答えよ。（Theorem 8.1-1、Proposition 8.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f'(z) = 3z^2 - 3 = 3(z - 1)(z + 1)" /> である。Theorem 8.1-1 より、<InlineMath math="f" /> は <InlineMath math="f'(z) \neq 0" /> の点、すなわち <InlineMath math="z \neq \pm 1" /> で等角である。</p>
                        <p className="mt-2"><InlineMath math="z = 1" /> では <InlineMath math="f(1) = -2" /> であり、<InlineMath math="f(z) - f(1) = z^3 - 3z + 2 = (z - 1)^2(z + 2)" /> なので、<InlineMath math="1" /> は <InlineMath math="f - f(1)" /> の2位の零点である。Proposition 8.1-1 より、<InlineMath math="1" /> を通る2曲線のなす角は2倍になる。<InlineMath math="z = -1" /> でも <InlineMath math="f(z) - f(-1) = z^3 - 3z - 2 = (z + 1)^2(z - 2)" /> なので、同様に角は2倍になる。角の大きさが変わるので、<InlineMath math="\pm 1" /> で <InlineMath math="f" /> は等角でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>メビウス変換 <InlineMath math="T(z) = \frac{2z + 1}{z + 2}" /> の不動点をすべて求めよ。また <InlineMath math="S(z) = z + 1" /> の <InlineMath math="\hat{\mathbb{C}}" /> における不動点を答えよ。（Proposition 8.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T" /> は <InlineMath math="a = 2" />、<InlineMath math="b = 1" />、<InlineMath math="c = 1" />、<InlineMath math="d = 2" /> で <InlineMath math="ad - bc = 3 \neq 0" /> である。<InlineMath math="c \neq 0" /> なので <InlineMath math="\infty" /> は不動点でなく、Proposition 8.2-2 の証明より、有限の不動点は <InlineMath math="cz^2 + (d - a)z - b = z^2 - 1 = 0" /> の根 <InlineMath math="z = \pm 1" /> である。実際 <InlineMath math="T(1) = 3/3 = 1" />、<InlineMath math="T(-1) = -1/1 = -1" /> である。</p>
                        <p className="mt-2"><InlineMath math="S(z) = z + 1" /> は <InlineMath math="c = 0" />、<InlineMath math="a = d = 1" /> であり、有限の点 <InlineMath math="z" /> について <InlineMath math="z + 1 = z" /> となることはない。<InlineMath math="S(\infty) = \infty" /> なので、不動点は <InlineMath math="\infty" /> だけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p>写像 <InlineMath math="w = 1/z" /> による円板 <InlineMath math="\{|z - 1| < 1\}" /> の像を求めよ。（Theorem 8.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|z - 1| < 1" /> は <InlineMath math="|z|^2 - 2\,\mathrm{Re}\, z + 1 < 1" />、すなわち <InlineMath math="|z|^2 < 2\,\mathrm{Re}\, z" /> と同値である。この円板は <InlineMath math="0" /> を含まないので、<InlineMath math="z = 1/w" />（<InlineMath math="w \neq 0" />、<InlineMath math="w \neq \infty" />）とおける。<InlineMath math="\mathrm{Re}(1/w) = \mathrm{Re}\,\overline{w}/|w|^2 = \mathrm{Re}\, w/|w|^2" /> なので、条件は</p>
                        <BlockMath math="\frac{1}{|w|^2} < \frac{2\,\mathrm{Re}\, w}{|w|^2}" />
                        <p className="mt-2">すなわち <InlineMath math="\mathrm{Re}\, w > 1/2" /> と同値である。<InlineMath math="w = 1/z" /> は <InlineMath math="\hat{\mathbb{C}}" /> の全単射であり、半平面 <InlineMath math="\mathrm{Re}\, w > 1/2" /> は <InlineMath math="0" /> も <InlineMath math="\infty" /> も含まないので、像はちょうど半平面 <InlineMath math="\{\mathrm{Re}\, w > 1/2\}" /> である。境界の円 <InlineMath math="|z - 1| = 1" /> は <InlineMath math="0" /> を通るので、その像は直線 <InlineMath math="\mathrm{Re}\, w = 1/2" />（と <InlineMath math="\infty" />）であり、円円対応（Theorem 8.2-1）と整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p>上半平面 <InlineMath math="H = \{\mathrm{Im}\, z > 0\}" /> を単位円板 <InlineMath math="\mathbb{D}" /> の上へ写し、<InlineMath math="2i" /> を <InlineMath math="0" /> に写す等角写像を1つ求めよ。さらに、それを用いて第1象限 <InlineMath math="\{\mathrm{Re}\, z > 0,\ \mathrm{Im}\, z > 0\}" /> を <InlineMath math="\mathbb{D}" /> の上へ写し、<InlineMath math="1 + i" /> を <InlineMath math="0" /> に写す等角写像を求めよ。（Proposition 8.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T(z) = \frac{z - 2i}{z + 2i}" /> とする。<InlineMath math="z \in \mathbb{C}" /> について</p>
                        <BlockMath math="|z + 2i|^2 - |z - 2i|^2 = 8\,\mathrm{Im}\, z" />
                        <p className="mt-2">なので、Example 8.2-2 と同様に、<InlineMath math="|T(z)| < 1" /> であることと <InlineMath math="\mathrm{Im}\, z > 0" /> は同値である。<InlineMath math="T" /> は <InlineMath math="\hat{\mathbb{C}}" /> の全単射なので（Proposition 8.2-1）、<InlineMath math="T" /> は <InlineMath math="H" /> から <InlineMath math="\mathbb{D}" /> への等角写像であり、<InlineMath math="T(2i) = 0" /> である。</p>
                        <p className="mt-2">Proposition 8.3-1（<InlineMath math="n = 2" />）より、<InlineMath math="z^2" /> は第1象限を <InlineMath math="H" /> の上へ等角に写し、<InlineMath math="(1 + i)^2 = 2i" /> である。よって合成</p>
                        <BlockMath math="f(z) = T(z^2) = \frac{z^2 - 2i}{z^2 + 2i}" />
                        <p className="mt-2">は第1象限から <InlineMath math="\mathbb{D}" /> への等角写像で、<InlineMath math="f(1 + i) = 0" /> である（等角写像の合成は等角写像である）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>ジューコフスキー変換 <InlineMath math="J(z) = z + 1/z" /> について、次を示せ。（Proposition 8.3-2）</p>
                    <p className="mt-2">(1) 円周 <InlineMath math="|z| = 2" /> の像は楕円 <InlineMath math="\frac{u^2}{(5/2)^2} + \frac{v^2}{(3/2)^2} = 1" /> である。</p>
                    <p className="mt-2">(2) <InlineMath math="J" /> は <InlineMath math="\{|z| > 1,\ \mathrm{Im}\, z > 0\}" /> を上半平面の上へ1対1に写す。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z = re^{i\theta}" /> とすると、Example 8.3-4 と同様に</p>
                        <BlockMath math="J(z) = \left(r + \frac{1}{r}\right)\cos\theta + i\left(r - \frac{1}{r}\right)\sin\theta" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(1) <InlineMath math="r = 2" /> なら <InlineMath math="u = \frac{5}{2}\cos\theta" />、<InlineMath math="v = \frac{3}{2}\sin\theta" /> であり、<InlineMath math="\theta" /> が <InlineMath math="[0, 2\pi)" /> を動くとき、点 <InlineMath math="(u, v)" /> は楕円 <InlineMath math="u^2/(5/2)^2 + v^2/(3/2)^2 = 1" /> 全体を動く。</p>
                        <p className="mt-4">(2) <InlineMath math="r > 1" /> なら <InlineMath math="r - 1/r > 0" /> なので、<InlineMath math="\mathrm{Im}\, J(z)" /> は <InlineMath math="\sin\theta" /> と同じ符号をもつ。よって <InlineMath math="|z| > 1" /> の点について、<InlineMath math="\mathrm{Im}\, z > 0" /> と <InlineMath math="\mathrm{Im}\, J(z) > 0" /> は同値である。Proposition 8.3-2 より <InlineMath math="J" /> は <InlineMath math="\{|z| > 1\}" /> から <InlineMath math="\mathbb{C} \setminus [-2, 2]" /> への全単射であり、上半平面は <InlineMath math="\mathbb{C} \setminus [-2, 2]" /> に含まれる。したがって、上半平面の各点は <InlineMath math="\{|z| > 1\}" /> のただ1つの点の像であり、その点は <InlineMath math="\mathrm{Im}\, z > 0" /> を満たす。これは主張を意味する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="\mathbb{D}" /> の自己等角写像 <InlineMath math="f" /> で、<InlineMath math="f(i/2) = 0" /> かつ <InlineMath math="f'(i/2) > 0" /> を満たすものを求めよ。（Theorem 8.5-1）</p>
                    <ExerciseSolution>
                        <p>Theorem 8.5-1 より <InlineMath math="f(z) = e^{i\theta}\frac{z - a}{1 - \overline{a}z}" /> と書け、<InlineMath math="f(i/2) = 0" /> より <InlineMath math="a = i/2" />、<InlineMath math="\overline{a} = -i/2" /> である。Example 8.5-1 と同様に</p>
                        <BlockMath math="\begin{aligned} f'(z) &= e^{i\theta}\frac{1 - |a|^2}{(1 - \overline{a}z)^2}, \\ f'(a) &= \frac{e^{i\theta}}{1 - |a|^2} = \frac{4}{3}e^{i\theta} \end{aligned}" />
                        <p className="mt-2">である（<InlineMath math="1 - \overline{a}a = 1 - |a|^2" /> を用いた）。これが正となるのは <InlineMath math="e^{i\theta} = 1" /> のときに限るので</p>
                        <BlockMath math="f(z) = \frac{z - i/2}{1 + iz/2} = \frac{2z - i}{2 + iz}" />
                        <p className="mt-2">である。<InlineMath math="z = i/2" /> で分子は <InlineMath math="0" /> であり、分母は <InlineMath math="2 - 1/2 = 3/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="8" number={8}>
                    <p>円 <InlineMath math="|z - 1| = 2" /> に関する、点 <InlineMath math="z = 2" /> の鏡像を求めよ。</p>
                    <ExerciseSolution>
                        <p>Definition 8.4-1 で <InlineMath math="c = 1" />、<InlineMath math="R = 2" /> とする。</p>
                        <BlockMath math="z^{\ast} = 1 + \frac{4}{\bar{2} - 1} = 1 + 4 = 5" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="a, b, c, d" /> を実数とし、<InlineMath math="ad - bc > 0" /> とする。メビウス変換 <InlineMath math="T(z) = \frac{az + b}{cz + d}" /> は、上半平面 <InlineMath math="H = \{\mathrm{Im}\, z > 0\}" /> を <InlineMath math="H" /> の上へ1対1に写すことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z \in H" /> とする。<InlineMath math="c \neq 0" /> なら <InlineMath math="-d/c" /> は実数なので <InlineMath math="cz + d \neq 0" /> であり、<InlineMath math="c = 0" /> なら <InlineMath math="d \neq 0" /> なので <InlineMath math="cz + d = d \neq 0" /> である。よって <InlineMath math="T(z) \in \mathbb{C}" /> である。係数が実数であることに注意して計算すると</p>
                        <BlockMath math="\begin{aligned} T(z) &= \frac{(az + b)(c\overline{z} + d)}{|cz + d|^2} \\ &= \frac{ac|z|^2 + adz + bc\overline{z} + bd}{|cz + d|^2} \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="\mathrm{Im}(adz + bc\overline{z}) = (ad - bc)\,\mathrm{Im}\, z" /> なので</p>
                        <BlockMath math="\mathrm{Im}\, T(z) = \frac{(ad - bc)\,\mathrm{Im}\, z}{|cz + d|^2} > 0" />
                        <p className="mt-2">である。よって <InlineMath math="T(H) \subset H" /> である。</p>
                        <p className="mt-2">Proposition 8.2-1 (1) より <InlineMath math="T" /> の逆写像は <InlineMath math="T^{-1}(w) = \frac{dw - b}{-cw + a}" /> であり、これも実数係数で、行列式は <InlineMath math="da - (-b)(-c) = ad - bc > 0" /> である。上と同じ議論で <InlineMath math="T^{-1}(H) \subset H" /> であり、<InlineMath math="H \subset T(H)" /> が従う。<InlineMath math="T" /> は単射なので、<InlineMath math="T" /> は <InlineMath math="H" /> から <InlineMath math="H" /> への全単射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p>穴あき円板 <InlineMath math="\mathbb{D} \setminus \{0\}" /> と単位円板 <InlineMath math="\mathbb{D}" /> は等角同値でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>等角写像 <InlineMath math="f : \mathbb{D} \setminus \{0\} \to \mathbb{D}" /> があったと仮定する。<InlineMath math="|f| < 1" /> なので <InlineMath math="f" /> は <InlineMath math="0" /> の穴あき円板の上で有界であり、リーマンの除去可能特異点定理（Theorem 6.2-1）より、<InlineMath math="f(0) = w_0" /> と定めて <InlineMath math="f" /> を <InlineMath math="\mathbb{D}" /> 上の正則関数に拡張できる。<InlineMath math="|w_0| \le 1" /> である。もし <InlineMath math="|w_0| = 1" /> なら、<InlineMath math="|f|" /> は <InlineMath math="\mathbb{D}" /> 上の最大値を内部の点 <InlineMath math="0" /> でとるので、最大値原理（Theorem 5.3-1）より <InlineMath math="f" /> は定数となり、単射性に反する。よって <InlineMath math="w_0 \in \mathbb{D}" /> であり、<InlineMath math="f" /> は <InlineMath math="\mathbb{D} \setminus \{0\}" /> から <InlineMath math="\mathbb{D}" /> への全射なので、ある <InlineMath math="z_1 \in \mathbb{D} \setminus \{0\}" /> で <InlineMath math="f(z_1) = w_0" /> となる。</p>
                        <p className="mt-2"><InlineMath math="f" /> は定数でないので、Proposition 5.4-1 (2) より <InlineMath math="0" /> と <InlineMath math="z_1" /> は <InlineMath math="f - w_0" /> の孤立した零点である。十分小さな <InlineMath math="r > 0" /> をとって、閉円板 <InlineMath math="\overline{D}(0, r)" /> と <InlineMath math="\overline{D}(z_1, r)" /> が互いに交わらず <InlineMath math="\mathbb{D}" /> に含まれ、2つの円周上で <InlineMath math="f \neq w_0" /> となるようにする。2つの円周上の <InlineMath math="|f - w_0|" /> の最小値を <InlineMath math="\delta > 0" /> とし、<InlineMath math="w" /> を <InlineMath math="0 < |w - w_0| < \delta" /> を満たす点とする。各円周上で <InlineMath math="|w_0 - w| < \delta \le |f - w_0|" /> なので、ルーシェの定理（Theorem 7.4-2）より、<InlineMath math="f - w = (f - w_0) + (w_0 - w)" /> は <InlineMath math="D(0, r)" /> と <InlineMath math="D(z_1, r)" /> のそれぞれに少なくとも1つの零点をもつ。<InlineMath math="f(0) = w_0 \neq w" /> なので、<InlineMath math="D(0, r)" /> 内の零点は <InlineMath math="0" /> でない。よって <InlineMath math="\mathbb{D} \setminus \{0\}" /> の相異なる2点で <InlineMath math="f" /> の値が <InlineMath math="w" /> となり、<InlineMath math="f" /> の単射性に反する。したがって等角写像は存在しない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={11}>
                    <p>相異なる有限の4点 <InlineMath math="z, z_1, z_2, z_3" /> について、次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="T" /> をメビウス変換とし、<InlineMath math="T(z), T(z_1), T(z_2), T(z_3)" /> がすべて有限であるとき、<InlineMath math="(T(z), T(z_1), T(z_2), T(z_3)) = (z, z_1, z_2, z_3)" /> が成り立つ。</p>
                    <p className="mt-2">(2) <InlineMath math="z" /> が <InlineMath math="z_1, z_2, z_3" /> を通る一般化された円の上にあるための必要十分条件は、複比 <InlineMath math="(z, z_1, z_2, z_3)" /> が実数であることである。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="S(\zeta) = (\zeta, z_1, z_2, z_3)" /> はメビウス変換で、<InlineMath math="S(z_1) = 0" />、<InlineMath math="S(z_2) = 1" />、<InlineMath math="S(z_3) = \infty" /> を満たす（Theorem 8.2-2 の証明）。同様に <InlineMath math="S'(\zeta) = (\zeta, T(z_1), T(z_2), T(z_3))" /> は <InlineMath math="T(z_k)" /> を順に <InlineMath math="0, 1, \infty" /> に写す。<InlineMath math="S' \circ T" /> はメビウス変換であり（Proposition 8.2-1 (1)）、<InlineMath math="z_1, z_2, z_3" /> を <InlineMath math="0, 1, \infty" /> に写す。Theorem 8.2-2 の一意性より <InlineMath math="S' \circ T = S" /> であり、<InlineMath math="z" /> で値をとると主張を得る。</p>
                        <p className="mt-4">(2) <InlineMath math="S" /> を (1) のとおりとする。<InlineMath math="S^{-1}" /> はメビウス変換なので、円円対応（Theorem 8.2-1）より <InlineMath math="C_0 = S^{-1}(\mathbb{R} \cup \{\infty\})" /> は一般化された円であり、<InlineMath math="S^{-1}(0) = z_1" />、<InlineMath math="S^{-1}(1) = z_2" />、<InlineMath math="S^{-1}(\infty) = z_3" /> を含む。逆に、<InlineMath math="z_1, z_2, z_3" /> を通る任意の一般化された円 <InlineMath math="C" /> について、<InlineMath math="S(C)" /> は <InlineMath math="0, 1, \infty" /> を通る一般化された円であり、<InlineMath math="\infty" /> を通るので直線と <InlineMath math="\infty" /> の和であり、<InlineMath math="0" /> と <InlineMath math="1" /> を通るので <InlineMath math="\mathbb{R} \cup \{\infty\}" /> である。<InlineMath math="S" /> は全単射なので <InlineMath math="C = C_0" /> であり、<InlineMath math="z_1, z_2, z_3" /> を通る一般化された円は <InlineMath math="C_0" /> ただ1つである。</p>
                        <p className="mt-2"><InlineMath math="z \neq z_3" /> なので <InlineMath math="S(z)" /> は有限である。よって <InlineMath math="z \in C_0" /> であることと、<InlineMath math="S(z) = (z, z_1, z_2, z_3)" /> が実数であることは同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="8" number={12}>
                    <p>整関数 <InlineMath math="f" /> が実軸上で実数値をとり、虚軸上で純虚数値をとるとする。このとき <InlineMath math="f" /> は奇関数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は実軸上で実数値なので、鏡像の原理と一致の定理より <InlineMath math="f(z) = \overline{f(\bar{z})}" /> が成り立つ。</p>
                        <p>実数 <InlineMath math="y" /> に対して <InlineMath math="f(iy)" /> は純虚数なので、<InlineMath math="\overline{f(iy)} = -f(iy)" /> である。上の関係で <InlineMath math="z = -iy" /> とすると <InlineMath math="f(-iy) = \overline{f(iy)} = -f(iy)" /> を得る。</p>
                        <p>よって <InlineMath math="f(-z) = -f(z)" /> が虚軸上で成り立つ。両辺は整関数なので、一致の定理より全平面で成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
