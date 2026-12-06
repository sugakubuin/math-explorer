import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_12_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>ユークリッド平面に無限遠点を付け加えて射影平面を構成する方法を述べよ。また、2 直線 <InlineMath math="y = 3x + 2" /> と <InlineMath math="y = 3x - 5" /> の交点を、斉次座標 <InlineMath math="[x : y : z]" /> で求めよ。</p>
                    <ExerciseSolution>
                        <p>ユークリッド平面の直線を、平行なものどうしの類（平行類）に分け、各平行類に 1 つずつ点（無限遠点）を付け加える。無限遠点全体を無限遠直線 <InlineMath math="\ell_\infty" /> とし、各直線にその平行類の無限遠点を加え、<InlineMath math="\ell_\infty" /> も直線とみなす（Definition 4.1-1）。</p>
                        <p className="mt-4">2 直線を斉次化すると <InlineMath math="3x - y + 2z = 0" /> と <InlineMath math="3x - y - 5z = 0" /> である。辺々の差から <InlineMath math="7z = 0" />、すなわち <InlineMath math="z = 0" /> で、<InlineMath math="y = 3x" /> を得る。交点は <InlineMath math="[1 : 3 : 0]" /> で、これは方向 <InlineMath math="(1, 3)" /> の無限遠点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>射影空間 <InlineMath math="\mathbb{P}^n(K)" /> の点の斉次座標の定義と、<InlineMath math="[x_0 : \cdots : x_n] = [y_0 : \cdots : y_n]" /> となるための条件を述べよ。また、<InlineMath math="\mathbb{P}^2(\mathbb{R})" /> の点 <InlineMath math="[2 : -4 : 6]" /> と <InlineMath math="[-1 : 2 : -3]" /> が等しいか、<InlineMath math="[1 : 2 : 3]" /> と <InlineMath math="[2 : 4 : 7]" /> が等しいかを答え、さらに <InlineMath math="\mathbb{P}^2(\mathbb{F}_5)" /> の点の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>零でないベクトル <InlineMath math="(x_0, \ldots, x_n)" /> が張る直線を <InlineMath math="[x_0 : \cdots : x_n]" /> と表し、2 つの座標が同じ点を表すのは、ある <InlineMath math="\lambda \neq 0" /> に対し <InlineMath math="(y_0, \ldots, y_n) = \lambda(x_0, \ldots, x_n)" /> となるときである（Definition 4.2-1）。</p>
                        <p className="mt-4"><InlineMath math="(-1, 2, -3) = -\dfrac{1}{2}(2, -4, 6)" /> であるから、<InlineMath math="[2 : -4 : 6] = [-1 : 2 : -3]" /> である。一方、<InlineMath math="(2, 4, 7)" /> は <InlineMath math="(1, 2, 3)" /> の定数倍でない（第 1、第 2 成分は 2 倍だが第 3 成分は 2 倍でない）ので、<InlineMath math="[1 : 2 : 3] \neq [2 : 4 : 7]" /> である。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{F}_5^3" /> の零でないベクトルは <InlineMath math="5^3 - 1 = 124" /> 個で、各点は <InlineMath math="5 - 1 = 4" /> 個の零でないベクトルをもつから</p>
                        <BlockMath math="|\mathbb{P}^2(\mathbb{F}_5)| = \frac{124}{4} = 31 = 25 + 5 + 1" />
                        <p>である（Example 4.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>射影変換の定義を述べよ。また、<InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}" /> が定める <InlineMath math="\mathbb{P}^1(\mathbb{R})" /> の射影変換 <InlineMath math="f" /> を、座標 <InlineMath math="t = x/y" /> で表し、<InlineMath math="0, 1, \infty" /> の像と、<InlineMath math="\infty" /> に移る点を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A \in GL_{n+1}(K)" /> に対し、<InlineMath math="[x] \mapsto [Ax]" /> で定まる <InlineMath math="\mathbb{P}^n(K)" /> の写像を射影変換という（Definition 4.3-1）。</p>
                        <p className="mt-4"><InlineMath math="[t : 1]" /> は <InlineMath math="[2t + 1 : t + 1]" /> に移るので</p>
                        <BlockMath math="f(t) = \frac{2t + 1}{t + 1}" />
                        <p>である。したがって <InlineMath math="f(0) = 1" />、<InlineMath math="f(1) = \dfrac{3}{2}" />、<InlineMath math="f(\infty) = [2 : 1] = 2" /> である。分母 <InlineMath math="t + 1 = 0" /> となる <InlineMath math="t = -1" /> が <InlineMath math="\infty" /> に移る（<InlineMath math="[1 : 0]" /> の逆像を求めると <InlineMath math="[-1 : 1]" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\mathbb{P}^2(\mathbb{R})" /> の 2 点 <InlineMath math="p = [1 : 2 : 1]" />、<InlineMath math="q = [3 : -1 : 2]" /> を通る直線の方程式を、外積を用いて求めよ。また、点 <InlineMath math="r = [4 : 1 : 3]" /> がこの直線上にあるかを調べ、この直線と直線 <InlineMath math="x + y + z = 0" /> の交点を求めよ。</p>
                    <ExerciseSolution>
                        <p>直線の線座標は <InlineMath math="p \times q" /> である（Proposition 4.4-2 (1)）。</p>
                        <BlockMath math="\begin{aligned} (1, 2, 1) \times (3, -1, 2) &= (2 \cdot 2 - 1 \cdot (-1),\ 1 \cdot 3 - 1 \cdot 2, \\ &\qquad 1 \cdot (-1) - 2 \cdot 3) \\ &= (5, 1, -7) \end{aligned}" />
                        <p>より、直線は <InlineMath math="5x + y - 7z = 0" /> である。<InlineMath math="p" /> で <InlineMath math="5 + 2 - 7 = 0" />、<InlineMath math="q" /> で <InlineMath math="15 - 1 - 14 = 0" /> となり、確かに両方を通る。</p>
                        <p className="mt-4"><InlineMath math="r = [4 : 1 : 3]" /> では <InlineMath math="20 + 1 - 21 = 0" /> であるから、<InlineMath math="r" /> は直線上にある（実際 <InlineMath math="(4, 1, 3) = p + q" /> である）。</p>
                        <p className="mt-4">交点は、2 直線の線座標の外積（Proposition 4.4-2 (2)）</p>
                        <BlockMath math="\begin{aligned} (5, 1, -7) \times (1, 1, 1) &= (1 + 7,\ -7 - 5,\ 5 - 1) \\ &= (8, -12, 4) \end{aligned}" />
                        <p>より <InlineMath math="[2 : -3 : 1]" /> である。確かに <InlineMath math="10 - 3 - 7 = 0" />、<InlineMath math="2 - 3 + 1 = 0" /> を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="\mathbb{P}^1(\mathbb{R})" /> の 3 点 <InlineMath math="0, 1, \infty" /> を、それぞれ <InlineMath math="\infty, 0, 1" /> に移す射影変換 <InlineMath math="f" /> を求めよ。また、<InlineMath math="f \circ f \circ f" /> が恒等変換であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(t) = \dfrac{at + b}{ct + d}" /> とおく。<InlineMath math="f(0) = b/d = \infty" /> より <InlineMath math="d = 0" />、<InlineMath math="f(1) = (a + b)/(c + d) = 0" /> より <InlineMath math="b = -a" />、<InlineMath math="f(\infty) = a/c = 1" /> より <InlineMath math="c = a" /> である。<InlineMath math="a = 1" /> とおいて</p>
                        <BlockMath math="f(t) = \frac{t - 1}{t}" />
                        <p>を得る。Theorem 4.3-1 により、これが唯一の射影変換である。</p>
                        <p className="mt-4">合成を計算すると、</p>
                        <BlockMath math="\begin{aligned} f(f(t)) &= \frac{f(t) - 1}{f(t)} = \frac{-1/t}{(t - 1)/t} = \frac{1}{1 - t}, \\ f^3(t) &= \frac{1/(1 - t) - 1}{1/(1 - t)} = 1 - (1 - t) = t \end{aligned}" />
                        <p>である（<InlineMath math="0, 1, \infty" /> でも成り立つ。たとえば <InlineMath math="0 \mapsto \infty \mapsto 1 \mapsto 0" />）。したがって <InlineMath math="f^3 = \mathrm{id}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="\mathbb{P}^2(\mathbb{R})" /> の標準射影枠 <InlineMath math="[1 : 0 : 0], [0 : 1 : 0], [0 : 0 : 1], [1 : 1 : 1]" /> を、それぞれ長方形の頂点 <InlineMath math="v_0 = [0 : 0 : 1]" />、<InlineMath math="v_1 = [2 : 0 : 1]" />、<InlineMath math="v_2 = [0 : 1 : 1]" />、<InlineMath math="v_3 = [2 : 1 : 1]" /> に移す射影変換の行列を求めよ。</p>
                    <ExerciseSolution>
                        <p>行列の第 1、2、3 列を <InlineMath math="c_0v_0, c_1v_1, c_2v_2" /> の形にとる。<InlineMath math="(1, 1, 1)" /> の像が <InlineMath math="v_3" /> の定数倍になる条件は <InlineMath math="c_0v_0 + c_1v_1 + c_2v_2 = v_3" />（代表ベクトルを <InlineMath math="v_3 = (2, 1, 1)" /> とする）である。成分を比べて</p>
                        <BlockMath math="\begin{aligned} 2c_1 &= 2, \\ c_2 &= 1, \\ c_0 + c_1 + c_2 &= 1 \end{aligned}" />
                        <p>となり、<InlineMath math="c_1 = 1" />、<InlineMath math="c_2 = 1" />、<InlineMath math="c_0 = -1" /> である。したがって</p>
                        <BlockMath math="A = \begin{pmatrix} 0 & 2 & 0 \\ 0 & 0 & 1 \\ -1 & 1 & 1 \end{pmatrix}" />
                        <p>である。確認すると、<InlineMath math="Ae_1 = (0, 0, -1) = [0 : 0 : 1]" />、<InlineMath math="Ae_2 = (2, 0, 1)" />、<InlineMath math="Ae_3 = (0, 1, 1)" />、<InlineMath math="A(1, 1, 1)^{\mathsf{T}} = (2, 1, 1)" /> で、すべて条件を満たす（Theorem 4.3-1、Example 4.3-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>射影平面の条件「どの 3 点も同一直線上にない 4 点が存在する」の双対命題を述べよ。また、<InlineMath math="\mathbb{P}^2(\mathbb{R})" /> で、線座標が <InlineMath math="[1 : 0 : 0]" />、<InlineMath math="[0 : 1 : 0]" />、<InlineMath math="[0 : 0 : 1]" />、<InlineMath math="[1 : 1 : 1]" /> の 4 直線について、どの 3 本も共点でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>点と直線を入れ替え、「共線」を「共点」に置き換えて、「どの 3 直線も 1 点で交わらない 4 直線が存在する」となる（Theorem 4.4-1）。</p>
                        <p className="mt-4">3 直線が共点であるための必要十分条件は、その線座標を並べた行列の行列式が <InlineMath math="0" /> であることである（双対の Proposition 4.4-2 (3)）。4 通りの組について</p>
                        <BlockMath math="\begin{aligned} &\det\bigl[(1,0,0), (0,1,0), (0,0,1)\bigr] = 1, \\ &\det\bigl[(1,0,0), (0,1,0), (1,1,1)\bigr] = 1, \\ &\det\bigl[(1,0,0), (0,0,1), (1,1,1)\bigr] = -1, \\ &\det\bigl[(0,1,0), (0,0,1), (1,1,1)\bigr] = 1 \end{aligned}" />
                        <p>であり、すべて <InlineMath math="0" /> でない。したがって、どの 3 本も共点でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="A, B \in GL_{n+1}(K)" /> が <InlineMath math="\mathbb{P}^n(K)" /> に同じ射影変換を定めるならば、ある <InlineMath math="\lambda \in K^\times" /> について <InlineMath math="B = \lambda A" /> となることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C = B^{-1}A \in GL_{n+1}(K)" /> とおく。すべての零でない <InlineMath math="x" /> に対し <InlineMath math="[Ax] = [Bx]" /> であるから、ある <InlineMath math="\mu(x) \neq 0" /> が存在して <InlineMath math="Ax = \mu(x)Bx" />、すなわち <InlineMath math="Cx = \mu(x)x" /> が成り立つ。つまり、零でないすべてのベクトルが <InlineMath math="C" /> の固有ベクトルである。</p>
                        <p className="mt-4">標準基底 <InlineMath math="e_0, \ldots, e_n" /> について <InlineMath math="Ce_i = \lambda_ie_i" /> とおく。<InlineMath math="i \neq j" /> のとき <InlineMath math="e_i + e_j" /> も固有ベクトルで、固有値を <InlineMath math="\nu" /> とすると</p>
                        <BlockMath math="C(e_i + e_j) = \lambda_ie_i + \lambda_je_j = \nu(e_i + e_j)" />
                        <p>である。<InlineMath math="e_i, e_j" /> は一次独立であるから <InlineMath math="\lambda_i = \nu = \lambda_j" /> を得る。したがってすべての <InlineMath math="\lambda_i" /> が等しく、その値を <InlineMath math="\lambda" /> とすると、<InlineMath math="C = \lambda I" /> である。<InlineMath math="C" /> は可逆なので <InlineMath math="\lambda \neq 0" /> で、<InlineMath math="A = BC = \lambda B" /> となる。よって <InlineMath math="B = \lambda^{-1}A" /> で、定数 <InlineMath math="\lambda^{-1} \in K^\times" /> について命題が成り立つ（Proposition 4.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="\mathbb{P}^3" /> の相異なる 2 直線 <InlineMath math="\ell, m" /> について、<InlineMath math="\ell \cap m = \emptyset" /> であることと、<InlineMath math="\ell" /> と <InlineMath math="m" /> を含む射影平面が存在しないことが同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>射影空間 <InlineMath math="\mathbb{P}(V)" />（<InlineMath math="\dim V = 4" />）の直線 <InlineMath math="\ell = \mathbb{P}(U)" />、<InlineMath math="m = \mathbb{P}(W)" />（<InlineMath math="\dim U = \dim W = 2" />）に対し、次元公式（Theorem 4.2-1）から</p>
                        <BlockMath math="\dim(\ell \vee m) + \dim(\ell \cap m) = 1 + 1 = 2" />
                        <p>である。ここで <InlineMath math="\ell \vee m = \mathbb{P}(U + W)" /> であり、<InlineMath math="\ell \neq m" /> より <InlineMath math="\dim(\ell \vee m) \in \{2, 3\}" /> である。</p>
                        <p className="mt-4">(<InlineMath math="\Rightarrow" />) <InlineMath math="\ell \cap m = \emptyset" /> なら <InlineMath math="\dim(\ell \cap m) = -1" /> で、<InlineMath math="\dim(\ell \vee m) = 3" />、すなわち <InlineMath math="\ell \vee m = \mathbb{P}^3" /> である。<InlineMath math="\ell, m" /> を含む射影平面 <InlineMath math="\Pi" /> があれば、結びの最小性により <InlineMath math="\ell \vee m \subset \Pi" /> となり、<InlineMath math="\dim \Pi = 2 < 3" /> に反する。よって、そのような射影平面は存在しない。</p>
                        <p className="mt-4">(<InlineMath math="\Leftarrow" />) 対偶を示す。<InlineMath math="\ell \cap m \neq \emptyset" /> とすると <InlineMath math="\dim(\ell \cap m) \geqq 0" /> で、<InlineMath math="\dim(\ell \vee m) \leqq 2" />、すなわち <InlineMath math="\ell \vee m" /> は <InlineMath math="\ell \neq m" /> より、ちょうど次元 <InlineMath math="2" /> の射影平面である。これは <InlineMath math="\ell, m" /> をともに含む射影平面である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="\mathbb{P}^2(\mathbb{R})" /> の 3 直線の線座標 <InlineMath math="\ell_1, \ell_2, \ell_3" /> について、3 直線が共点（3 直線をすべて含む点が存在する）ための必要十分条件は <InlineMath math="\det(\ell_1, \ell_2, \ell_3) = 0" /> であることを証明せよ。また、3 直線 <InlineMath math="x + y - 2z = 0" />、<InlineMath math="2x - y - z = 0" />、<InlineMath math="x - 2y + z = 0" /> が共点であることを示し、その点を求めよ。</p>
                    <ExerciseSolution>
                        <p>点 <InlineMath math="[p]" /> が直線 <InlineMath math="\ell_i" /> 上にあるとは <InlineMath math="\ell_i \cdot p = 0" /> のことである。行列 <InlineMath math="M" /> の第 <InlineMath math="i" /> 行を <InlineMath math="\ell_i" /> とすると、3 直線が共点であることは、<InlineMath math="Mp = 0" /> の零でない解 <InlineMath math="p" /> が存在することと同値である。これは、<InlineMath math="M" /> が正則でないこと、すなわち <InlineMath math="\det M = 0" /> と同値である。</p>
                        <p className="mt-4">与えられた 3 直線では、</p>
                        <BlockMath math="\begin{aligned} \det\begin{pmatrix} 1 & 1 & -2 \\ 2 & -1 & -1 \\ 1 & -2 & 1 \end{pmatrix} &= 1 \cdot (-1 - 2) - 1 \cdot (2 + 1) \\ &\quad + (-2)(-4 + 1) \\ &= -3 - 3 + 6 = 0 \end{aligned}" />
                        <p>であるから、共点である。交点は最初の 2 直線の外積</p>
                        <BlockMath math="(1, 1, -2) \times (2, -1, -1) = (-3, -3, -3)" />
                        <p>より <InlineMath math="[1 : 1 : 1]" /> である。第 3 の直線についても <InlineMath math="1 - 2 + 1 = 0" /> で、確かに通る（Proposition 4.4-2 (2)）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
