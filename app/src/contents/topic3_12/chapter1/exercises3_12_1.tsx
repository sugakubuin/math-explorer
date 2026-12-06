import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_12_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>公理系のモデルの定義を述べよ。また、無定義術語「点」「直線」についての次の公理系を考える。</p>
                    <p className="mt-2">(i) 相異なる 2 点を通る直線がちょうど 1 本ある。</p>
                    <p>(ii) 各直線上にはちょうど 2 点がある。</p>
                    <p>(iii) 同一直線上にない 3 点が存在する。</p>
                    <p className="mt-2">5 点の集合の、2 点からなる部分集合をすべて直線とするとモデルになることを確かめ、直線の本数を求めよ。</p>
                    <ExerciseSolution>
                        <p>無定義術語に集合や関係を割り当てて、公理がすべて成り立つようにしたものを、その公理系のモデルという（Definition 1.1-1）。</p>
                        <p className="mt-4">5 点の集合 <InlineMath math="P" /> の、2 点からなる部分集合を直線とする。(i) 相異なる 2 点 <InlineMath math="A, B" /> を含む直線は <InlineMath math="\{A, B\}" /> のみである。(ii) 各直線はちょうど 2 点からなる。(iii) 相異なる 3 点 <InlineMath math="A, B, C" /> は、どの直線にも同時には含まれない。したがってモデルになる。</p>
                        <p className="mt-4">直線の本数は、5 点から 2 点を選ぶ組合せの数で</p>
                        <BlockMath math="\binom{5}{2} = 10" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>ヒルベルトの結合の公理 (I1)〜(I3) を述べよ。また、座標平面で 2 点 <InlineMath math="(2, -1)" />、<InlineMath math="(5, 1)" /> を通る直線の方程式を求めよ。</p>
                    <ExerciseSolution>
                        <p>(I1) 相異なる 2 点を通る直線がただ 1 つ存在する。(I2) 各直線上には少なくとも 2 点がある。(I3) 同一直線上にない 3 点が存在する（Axiom 1.2-1）。</p>
                        <p className="mt-4">方向ベクトルは <InlineMath math="(5 - 2, 1 - (-1)) = (3, 2)" /> で、法線ベクトルは <InlineMath math="(2, -3)" /> である。直線を <InlineMath math="2x - 3y + c = 0" /> とおき、<InlineMath math="(2, -1)" /> を代入すると <InlineMath math="4 + 3 + c = 0" /> より <InlineMath math="c = -7" /> である。</p>
                        <BlockMath math="2x - 3y = 7" />
                        <p>点 <InlineMath math="(5, 1)" /> を代入すると <InlineMath math="10 - 3 = 7" /> となり、確かにこの直線上にある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>プレイフェアの公理を述べよ。また、3 元体 <InlineMath math="\mathbb{F}_3" /> 上の座標平面で、直線 <InlineMath math="\ell : y = x" /> と点 <InlineMath math="P = (0, 1)" /> を考える。<InlineMath math="P" /> を通る直線をすべて挙げ、<InlineMath math="\ell" /> と交わらないものがちょうど 1 本であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>直線 <InlineMath math="\ell" /> と <InlineMath math="\ell" /> 上にない点 <InlineMath math="P" /> に対し、<InlineMath math="P" /> を通り <InlineMath math="\ell" /> と交わらない直線は高々 1 本である（プレイフェアの公理、Axiom 1.2-4 (V)）。</p>
                        <p className="mt-4"><InlineMath math="P = (0, 1)" /> を通る直線は、傾きが <InlineMath math="0, 1, 2" /> の 3 本と垂直な 1 本の、計 4 本である。</p>
                        <BlockMath math="y = 1, \quad y = x + 1, \quad y = 2x + 1, \quad x = 0" />
                        <p>それぞれ <InlineMath math="\ell : y = x" /> との交点を調べる。<InlineMath math="y = 1" /> は <InlineMath math="(1, 1)" /> で、<InlineMath math="y = 2x + 1" /> は <InlineMath math="x = 2x + 1" /> より <InlineMath math="x = -1 = 2" /> で <InlineMath math="(2, 2)" /> で、<InlineMath math="x = 0" /> は <InlineMath math="(0, 0)" /> で交わる。<InlineMath math="y = x + 1" /> は <InlineMath math="x = x + 1" /> が解をもたないので、<InlineMath math="\ell" /> と交わらない。したがって、交わらない直線はちょうど 1 本である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>座標平面で、直線 <InlineMath math="\ell : x + 2y = 4" /> と点 <InlineMath math="P = (0, 0)" />、<InlineMath math="Q = (1, 1)" />、<InlineMath math="R = (4, 2)" /> を考える。線分 <InlineMath math="PQ" /> は <InlineMath math="\ell" /> と交わらず、線分 <InlineMath math="PR" /> は <InlineMath math="\ell" /> と交わることを示し、その交点を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x, y) = x + 2y - 4" /> とおく。線分 <InlineMath math="AB" /> 上の点 <InlineMath math="(1 - t)A + tB" /> での <InlineMath math="f" /> の値は <InlineMath math="(1 - t)f(A) + t f(B)" />（<InlineMath math="0 \leqq t \leqq 1" />）で、<InlineMath math="t" /> の 1 次式である。</p>
                        <p className="mt-4"><InlineMath math="f(P) = -4" />、<InlineMath math="f(Q) = -1" />、<InlineMath math="f(R) = 4" /> である。<InlineMath math="f(P), f(Q)" /> は同符号で、線分 <InlineMath math="PQ" /> 上で <InlineMath math="f" /> は負の値のみをとるから、<InlineMath math="PQ" /> は <InlineMath math="\ell" /> と交わらない。<InlineMath math="f(P) < 0 < f(R)" /> であるから、線分 <InlineMath math="PR" /> 上で <InlineMath math="f = 0" /> となる <InlineMath math="t" /> が存在し、</p>
                        <BlockMath math="-4(1 - t) + 4t = 0 \iff t = \frac{1}{2}" />
                        <p>より、交点は <InlineMath math="(2, 1)" /> である（<InlineMath math="2 + 2 = 4" /> で確かに <InlineMath math="\ell" /> 上にある）。これは、<InlineMath math="P, Q" /> が <InlineMath math="\ell" /> の同じ側、<InlineMath math="P, R" /> が反対側にあることを表す（Theorem 1.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>点も直線も有理数係数のもの（<InlineMath math="\mathbb{Q}^2" />）に限った平面で、距離が等しいことを線分の合同と定める。線分 <InlineMath math="(0, 0)" />–<InlineMath math="(1, 2)" /> と合同で、原点を端点とし <InlineMath math="x" /> 軸の正の半直線上にある線分は、この平面に存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>線分 <InlineMath math="(0, 0)" />–<InlineMath math="(1, 2)" /> の長さは <InlineMath math="\sqrt{1 + 4} = \sqrt{5}" /> である。したがって、求める端点は <InlineMath math="(x, 0)" />（<InlineMath math="x > 0" />）で、<InlineMath math="x^2 = 5" /> を満たす。</p>
                        <p className="mt-4"><InlineMath math="x" /> が有理数 <InlineMath math="m/n" />（既約、<InlineMath math="m, n" /> は正の整数）であるとすると、<InlineMath math="m^2 = 5n^2" /> である。すると <InlineMath math="5 \mid m^2" /> から <InlineMath math="5 \mid m" /> で、<InlineMath math="m = 5k" /> とおくと <InlineMath math="5k^2 = n^2" /> となり、<InlineMath math="5 \mid n" /> も得られて既約であることに反する。よって <InlineMath math="x = \sqrt{5}" /> は有理数でなく、点 <InlineMath math="(\sqrt{5}, 0)" /> は <InlineMath math="\mathbb{Q}^2" /> の点でない。</p>
                        <p className="mt-4">したがって、この平面では合同の公理 (III1) が成り立たない（Axiom 1.2-3、Example 1.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>座標平面の三角形 <InlineMath math="A = (0, 0)" />、<InlineMath math="B = (4, 0)" />、<InlineMath math="C = (1, 3)" /> で、辺 <InlineMath math="BC" /> を <InlineMath math="C" /> の側に延長した点を <InlineMath math="D = (-2, 6)" /> とする。外角 <InlineMath math="\angle ACD" /> と、内角 <InlineMath math="\angle BAC" />、<InlineMath math="\angle ABC" /> の大きさを求め、外角がそれぞれより大きいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\angle BAC" /> は、<InlineMath math="\overrightarrow{AB} = (4, 0)" />、<InlineMath math="\overrightarrow{AC} = (1, 3)" /> のなす角で、</p>
                        <BlockMath math="\cos\angle BAC = \frac{4}{4\sqrt{10}} = \frac{1}{\sqrt{10}}" />
                        <p>より <InlineMath math="\angle BAC \approx 71.57°" /> である。<InlineMath math="\angle ABC" /> は <InlineMath math="\overrightarrow{BA} = (-4, 0)" />、<InlineMath math="\overrightarrow{BC} = (-3, 3)" /> のなす角で、</p>
                        <BlockMath math="\cos\angle ABC = \frac{12}{4 \cdot 3\sqrt{2}} = \frac{1}{\sqrt{2}}" />
                        <p>より <InlineMath math="\angle ABC = 45°" /> である。内角の和が <InlineMath math="180°" /> であるから <InlineMath math="\angle ACB \approx 63.43°" /> で、<InlineMath math="B * C * D" /> より外角は <InlineMath math="\angle ACD = 180° - \angle ACB \approx 116.57°" /> である。</p>
                        <p className="mt-4">よって <InlineMath math="\angle ACD > \angle BAC" /> かつ <InlineMath math="\angle ACD > \angle ABC" /> で、外角定理（Theorem 1.3-1）と一致する。実際、<InlineMath math="71.57° + 45° = 116.57°" /> で、外角は 2 つの内角の和に等しい（ユークリッド幾何）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>体 <InlineMath math="K" /> 上の座標平面で、相異なる 2 点 <InlineMath math="P = (p_1, p_2)" />、<InlineMath math="Q = (q_1, q_2)" /> を通る直線がただ 1 つ存在することを示せ。</p>
                    <ExerciseSolution>
                        <p>(存在) <InlineMath math="(a, b) = (q_2 - p_2,\ p_1 - q_1)" /> とおくと、<InlineMath math="P \neq Q" /> より <InlineMath math="(a, b) \neq (0, 0)" /> である。<InlineMath math="c = -(ap_1 + bp_2)" /> とおくと、直線 <InlineMath math="ax + by + c = 0" /> は <InlineMath math="P" /> を通る。また</p>
                        <BlockMath math="\begin{aligned} aq_1 + bq_2 + c &= a(q_1 - p_1) + b(q_2 - p_2) \\ &= (q_2 - p_2)(q_1 - p_1) \\ &\quad + (p_1 - q_1)(q_2 - p_2) = 0 \end{aligned}" />
                        <p>であるから、<InlineMath math="Q" /> も通る（Proposition 1.4-1）。</p>
                        <p className="mt-4">(一意性) 直線 <InlineMath math="a'x + b'y + c' = 0" /> が <InlineMath math="P, Q" /> を通るとする。2 式の差から <InlineMath math="a'(q_1 - p_1) + b'(q_2 - p_2) = 0" /> を得る。<InlineMath math="(q_1 - p_1, q_2 - p_2) \neq (0, 0)" /> なので、この方程式の解 <InlineMath math="(a', b')" /> の全体は 1 次元で、<InlineMath math="(a, b)" /> の定数倍である。よって <InlineMath math="(a', b') = \lambda(a, b)" />（<InlineMath math="\lambda \neq 0" />）で、<InlineMath math="c' = -(a'p_1 + b'p_2) = \lambda c" /> である。したがって 2 つの直線の方程式は定数倍の違いしかなく、同じ直線である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>結合の公理 (I1) とプレイフェアの公理を満たす平面で、直線 <InlineMath math="\ell, m" /> に対し、「<InlineMath math="\ell = m" /> または <InlineMath math="\ell \cap m = \emptyset" />」であることを <InlineMath math="\ell \parallel m" /> と書く。<InlineMath math="\parallel" /> は同値関係であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>反射律 <InlineMath math="\ell \parallel \ell" /> は <InlineMath math="\ell = \ell" /> から、対称律は定義が <InlineMath math="\ell, m" /> について対称であることから明らかである。</p>
                        <p className="mt-4">推移律を示す。<InlineMath math="\ell \parallel m" /> かつ <InlineMath math="m \parallel n" /> とする。<InlineMath math="\ell = m" /> なら <InlineMath math="\ell \parallel n" /> は <InlineMath math="m \parallel n" /> そのものであり、<InlineMath math="m = n" /> なら <InlineMath math="\ell \parallel m = n" /> である。そこで <InlineMath math="\ell \neq m" />、<InlineMath math="m \neq n" /> とすると、<InlineMath math="\ell \cap m = \emptyset" />、<InlineMath math="m \cap n = \emptyset" /> である。</p>
                        <p className="mt-4"><InlineMath math="\ell \neq n" /> かつ <InlineMath math="\ell \cap n \neq \emptyset" /> と仮定して矛盾を導く。交点 <InlineMath math="P \in \ell \cap n" /> をとる。<InlineMath math="P \in \ell" /> で <InlineMath math="\ell \cap m = \emptyset" /> であるから <InlineMath math="P \notin m" /> である。すると、<InlineMath math="P" /> を通り <InlineMath math="m" /> と交わらない直線として、相異なる <InlineMath math="\ell" /> と <InlineMath math="n" /> の 2 本がある。これは、プレイフェアの公理（Axiom 1.2-4 (V)）に反する。</p>
                        <p className="mt-4">よって <InlineMath math="\ell = n" /> または <InlineMath math="\ell \cap n = \emptyset" /> で、<InlineMath math="\ell \parallel n" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>中立幾何で、三角形の任意の 2 つの内角の大きさの和は <InlineMath math="180°" /> 未満であることを証明せよ。（Theorem 1.3-1）</p>
                    <ExerciseSolution>
                        <p>三角形 <InlineMath math="ABC" /> の内角 <InlineMath math="\angle B" /> と <InlineMath math="\angle C" /> について示す。他の 2 つの角の組も、頂点の名前を付け替えれば同じ議論になる。</p>
                        <p className="mt-4">辺 <InlineMath math="BC" /> を <InlineMath math="C" /> の側に延長した点 <InlineMath math="D" />（<InlineMath math="B * C * D" />）をとる。<InlineMath math="\angle ACB" /> と <InlineMath math="\angle ACD" /> は補角の関係にあるので、</p>
                        <BlockMath math="\angle ACB + \angle ACD = 180°" />
                        <p>である。外角定理（Theorem 1.3-1）により、外角 <InlineMath math="\angle ACD" /> は、隣り合わない内角 <InlineMath math="\angle ABC" /> より大きい。したがって</p>
                        <BlockMath math="\angle ABC + \angle ACB < \angle ACD + \angle ACB = 180°" />
                        <p>が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="q" /> 個の元からなる有限体 <InlineMath math="\mathbb{F}_q" /> 上の座標平面について、次を証明せよ。</p>
                    <p className="mt-2">(1) 各直線はちょうど <InlineMath math="q" /> 個の点を含み、各点を通る直線はちょうど <InlineMath math="q + 1" /> 本ある。</p>
                    <p>(2) 点の個数は <InlineMath math="q^2" />、直線の本数は <InlineMath math="q(q + 1)" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) 直線 <InlineMath math="ax + by + c = 0" /> について、<InlineMath math="b \neq 0" /> なら、各 <InlineMath math="x \in \mathbb{F}_q" /> に対して <InlineMath math="y = -(ax + c)/b" /> がただ 1 つ定まるので、<InlineMath math="q" /> 個の点がある。<InlineMath math="b = 0" /> なら <InlineMath math="a \neq 0" /> で、<InlineMath math="x = -c/a" /> が定まり、<InlineMath math="y" /> は任意だから <InlineMath math="q" /> 個の点がある（Definition 1.4-1）。</p>
                        <p className="mt-4">点 <InlineMath math="P = (p_1, p_2)" /> を通る直線は、<InlineMath math="ax + by + c = 0" /> で <InlineMath math="c = -(ap_1 + bp_2)" /> を満たすものである。したがって <InlineMath math="(a, b) \neq (0, 0)" /> を選べば <InlineMath math="c" /> が定まり、方程式の定数倍は同じ直線を表す。<InlineMath math="(a, b)" /> の選び方は <InlineMath math="q^2 - 1" /> 通りで、各直線に対して、定数倍 <InlineMath math="\lambda \neq 0" /> の <InlineMath math="q - 1" /> 通りが対応するから、直線の本数は</p>
                        <BlockMath math="\frac{q^2 - 1}{q - 1} = q + 1" />
                        <p>である。</p>
                        <p className="mt-4">(2) 点の個数は <InlineMath math="|\mathbb{F}_q^2| = q^2" /> である。直線の個数を、組 (点 <InlineMath math="P" />、<InlineMath math="P" /> を通る直線) の個数で 2 通りに数える。(1) より、各点を通る直線は <InlineMath math="q + 1" /> 本あるので、組の個数は <InlineMath math="q^2(q + 1)" /> である。一方、各直線は <InlineMath math="q" /> 個の点を含むので、直線の本数を <InlineMath math="N" /> とすると組の個数は <InlineMath math="Nq" /> である。よって</p>
                        <BlockMath math="Nq = q^2(q + 1) \quad \Longrightarrow \quad N = q(q + 1)" />
                        <p>を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
