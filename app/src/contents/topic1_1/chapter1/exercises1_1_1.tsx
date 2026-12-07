import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_1_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>ベクトルの和とスカラー倍の定義を述べよ。また、<InlineMath math="\mathbf{a} = \begin{pmatrix} 1 \\ -2 \\ 3 \end{pmatrix}" />、<InlineMath math="\mathbf{b} = \begin{pmatrix} -3 \\ 4 \\ 1 \end{pmatrix}" /> のとき、<InlineMath math="2\mathbf{a} - 3\mathbf{b}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{a}, \mathbf{b} \in \mathbb{R}^n" /> の和 <InlineMath math="\mathbf{a} + \mathbf{b}" /> は、第 <InlineMath math="i" /> 成分が <InlineMath math="a_i + b_i" /> であるベクトルである（Definition 1.2-1）。実数 <InlineMath math="c" /> によるスカラー倍 <InlineMath math="c\mathbf{a}" /> は、第 <InlineMath math="i" /> 成分が <InlineMath math="ca_i" /> であるベクトルである（Definition 1.2-2）。和は同じ次元のベクトルどうしにしか定義されない。</p>
                        <p className="mt-2">定義に従って成分ごとに計算すると</p>
                        <BlockMath math="2\mathbf{a} - 3\mathbf{b} = \begin{pmatrix} 2 \\ -4 \\ 6 \end{pmatrix} - \begin{pmatrix} -9 \\ 12 \\ 3 \end{pmatrix} = \begin{pmatrix} 11 \\ -16 \\ 3 \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>内積とノルムの定義を述べよ。また、<InlineMath math="\mathbf{a} = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}" />、<InlineMath math="\mathbf{b} = \begin{pmatrix} 1 \\ 4 \\ -2 \end{pmatrix}" /> について、<InlineMath math="\mathbf{a} \cdot \mathbf{b}" /> と <InlineMath math="\|\mathbf{a}\|" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{a}, \mathbf{b} \in \mathbb{R}^n" /> の内積は <InlineMath math="\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + \cdots + a_nb_n" /> であり（Definition 1.3-1）、<InlineMath math="\mathbf{a}" /> のノルムは <InlineMath math="\|\mathbf{a}\| = \sqrt{\mathbf{a} \cdot \mathbf{a}}" /> である（Definition 1.3-2）。内積の値は実数であり、ノルムは <InlineMath math="0" /> 以上の実数である。</p>
                        <p className="mt-2">定義より</p>
                        <BlockMath math="\begin{aligned} \mathbf{a} \cdot \mathbf{b} &= 2 \cdot 1 + (-1) \cdot 4 + 3 \cdot (-2) \\ &= 2 - 4 - 6 = -8 \end{aligned}" />
                        <BlockMath math="\|\mathbf{a}\| = \sqrt{2^2 + (-1)^2 + 3^2} = \sqrt{14}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>ベクトル <InlineMath math="\mathbf{v}_1, \ldots, \mathbf{v}_k" /> が一次独立であることの定義を述べよ。また、<InlineMath math="\mathbf{b}_1 = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}" />、<InlineMath math="\mathbf{b}_2 = \begin{pmatrix} 2 \\ 4 \\ 6 \end{pmatrix}" /> が一次独立でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>一次関係式 <InlineMath math="c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}" /> が成り立つのが <InlineMath math="c_1 = \cdots = c_k = 0" /> の場合に限るとき、<InlineMath math="\mathbf{v}_1, \ldots, \mathbf{v}_k" /> は一次独立であるという（Definition 1.4-1）。一次独立でないとき一次従属であるという。</p>
                        <p className="mt-2"><InlineMath math="\mathbf{b}_2 = 2\mathbf{b}_1" /> なので</p>
                        <BlockMath math="2\mathbf{b}_1 + (-1)\mathbf{b}_2 = \mathbf{0}" />
                        <p className="mt-2">であり、係数 <InlineMath math="(2, -1)" /> はすべてが <InlineMath math="0" /> ではない。よって <InlineMath math="\mathbf{b}_1, \mathbf{b}_2" /> は一次従属である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="\mathbf{a} = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}" />、<InlineMath math="\mathbf{b} = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}" /> のなす角 <InlineMath math="\theta" />（<InlineMath math="0 \leq \theta \leq \pi" />）を求めよ。</p>
                    <ExerciseSolution>
                        <p>内積とノルムは</p>
                        <BlockMath math="\begin{aligned} \mathbf{a} \cdot \mathbf{b} &= 1 \cdot 1 + 1 \cdot 0 + 0 \cdot 1 = 1, \\ \|\mathbf{a}\| &= \|\mathbf{b}\| = \sqrt{2} \end{aligned}" />
                        <p className="mt-2">である。Proposition 1.3-3 より</p>
                        <BlockMath math="\cos\theta = \frac{\mathbf{a} \cdot \mathbf{b}}{\|\mathbf{a}\|\,\|\mathbf{b}\|} = \frac{1}{\sqrt{2} \cdot \sqrt{2}} = \frac{1}{2}" />
                        <p className="mt-2">であり、<InlineMath math="0 \leq \theta \leq \pi" /> より <InlineMath math="\theta = \pi/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\mathbf{a} = \begin{pmatrix} 1 \\ 2 \\ -2 \end{pmatrix}" /> について、次の問いに答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\mathbf{a}" /> と同じ向きの単位ベクトルを求めよ。</p>
                    <p className="mt-2">(2) <InlineMath math="\mathbf{b} = \begin{pmatrix} x \\ 3 \\ 1 \end{pmatrix}" /> が <InlineMath math="\mathbf{a}" /> と直交するように、実数 <InlineMath math="x" /> を定めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\|\mathbf{a}\| = \sqrt{1 + 4 + 4} = 3" /> なので、Definition 1.3-3 より、求める単位ベクトルは</p>
                        <BlockMath math="\frac{\mathbf{a}}{\|\mathbf{a}\|} = \frac{1}{3}\begin{pmatrix} 1 \\ 2 \\ -2 \end{pmatrix}" />
                        <p className="mt-2">である。実際、Proposition 1.3-2 よりそのノルムは <InlineMath math="\frac{1}{3}\|\mathbf{a}\| = 1" /> である。</p>
                        <p className="mt-4">(2) 二つのベクトルが直交することは、内積が <InlineMath math="0" /> であることと同値である（§1.3 備考）。</p>
                        <BlockMath math="\mathbf{a} \cdot \mathbf{b} = x + 6 - 2 = x + 4" />
                        <p className="mt-2">なので、<InlineMath math="x = -4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>次のベクトルの組が一次独立か一次従属かを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}, \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}, \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}, \begin{pmatrix} 4 \\ 5 \\ 6 \end{pmatrix}, \begin{pmatrix} 7 \\ 8 \\ 9 \end{pmatrix}" /></p>
                    <ExerciseSolution>
                        <p>(1) 一次関係式 <InlineMath math="c_1\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} + c_2\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} + c_3\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix} = \mathbf{0}" /> を成分で書くと</p>
                        <BlockMath math="c_1 + c_2 = 0, \qquad c_2 + c_3 = 0, \qquad c_1 + c_3 = 0" />
                        <p className="mt-2">である。3 式を加えると <InlineMath math="2(c_1 + c_2 + c_3) = 0" /> なので <InlineMath math="c_1 + c_2 + c_3 = 0" /> であり、これから各式を引くと <InlineMath math="c_3 = 0" />、<InlineMath math="c_1 = 0" />、<InlineMath math="c_2 = 0" /> を得る。よって一次独立である（Definition 1.4-1）。</p>
                        <p className="mt-4">(2) 3 本を順に <InlineMath math="\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3" /> とすると</p>
                        <BlockMath math="\mathbf{v}_1 - 2\mathbf{v}_2 + \mathbf{v}_3 = \begin{pmatrix} 1 - 8 + 7 \\ 2 - 10 + 8 \\ 3 - 12 + 9 \end{pmatrix} = \mathbf{0}" />
                        <p className="mt-2">であり、係数 <InlineMath math="(1, -2, 1)" /> はすべてが <InlineMath math="0" /> ではない。よって一次従属である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\mathbf{a} = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}" />、<InlineMath math="\mathbf{b} = \begin{pmatrix} 0 \\ 3 \\ -1 \end{pmatrix}" /> とする。ベクトル <InlineMath math="\mathbf{x}" /> についての方程式 <InlineMath math="3\mathbf{x} - \mathbf{a} = 2(\mathbf{x} + \mathbf{b})" /> を解け。</p>
                    <ExerciseSolution>
                        <p>Proposition 1.2-1 の計算規則（分配法則・結合法則など）を使って変形する。右辺は <InlineMath math="2\mathbf{x} + 2\mathbf{b}" /> なので、両辺に <InlineMath math="-2\mathbf{x} + \mathbf{a}" /> を加えると</p>
                        <BlockMath math="\mathbf{x} = \mathbf{a} + 2\mathbf{b}" />
                        <p className="mt-2">である。成分を代入すると</p>
                        <BlockMath math="\mathbf{x} = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix} + \begin{pmatrix} 0 \\ 6 \\ -2 \end{pmatrix} = \begin{pmatrix} 1 \\ 5 \\ 0 \end{pmatrix}" />
                        <p className="mt-2">である。検算すると、<InlineMath math="3\mathbf{x} - \mathbf{a} = (2, 16, -2)" />、<InlineMath math="2(\mathbf{x} + \mathbf{b}) = 2(1, 8, -1) = (2, 16, -2)" />（成分を横に並べて表記）で一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="1" number={8}>
                    <p>3点 <InlineMath math="A(1, 1, 0)" />、<InlineMath math="B(2, 3, 1)" />、<InlineMath math="C(0, 2, 2)" /> がある。三角形 <InlineMath math="ABC" /> の面積と、3点を通る平面の方程式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\overrightarrow{AB} = (1, 2, 1)" />、<InlineMath math="\overrightarrow{AC} = (-1, 1, 2)" /> である。Definition 1.5-1 より外積を計算する。</p>
                        <BlockMath math="\overrightarrow{AB} \times \overrightarrow{AC} = (3, -3, 3)" />
                        <p>Theorem 1.5-1 より、三角形の面積は平行四辺形の面積の半分で、<InlineMath math="3\sqrt{3}/2" /> である。</p>
                        <p>法線ベクトルとして <InlineMath math="(1, -1, 1)" /> をとれる。点 <InlineMath math="A" /> を通るので、平面の方程式は <InlineMath math="x - y + z = 0" /> である（Definition 1.6-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={9}>
                    <p>任意の <InlineMath math="\mathbf{a}, \mathbf{b} \in \mathbb{R}^n" /> について、次の等式（平行四辺形の法則）が成り立つことを証明せよ。</p>
                    <BlockMath math="\|\mathbf{a} + \mathbf{b}\|^2 + \|\mathbf{a} - \mathbf{b}\|^2 = 2\left(\|\mathbf{a}\|^2 + \|\mathbf{b}\|^2\right)" />
                    <ExerciseSolution>
                        <p>Definition 1.3-2 より <InlineMath math="\|\mathbf{x}\|^2 = \mathbf{x} \cdot \mathbf{x}" /> である。内積の対称性と線形性（Proposition 1.3-1）を使って展開すると</p>
                        <BlockMath math="\begin{aligned} \|\mathbf{a} + \mathbf{b}\|^2 &= (\mathbf{a} + \mathbf{b}) \cdot (\mathbf{a} + \mathbf{b}) \\ &= \|\mathbf{a}\|^2 + 2\,\mathbf{a} \cdot \mathbf{b} + \|\mathbf{b}\|^2 \end{aligned}" />
                        <BlockMath math="\begin{aligned} \|\mathbf{a} - \mathbf{b}\|^2 &= (\mathbf{a} - \mathbf{b}) \cdot (\mathbf{a} - \mathbf{b}) \\ &= \|\mathbf{a}\|^2 - 2\,\mathbf{a} \cdot \mathbf{b} + \|\mathbf{b}\|^2 \end{aligned}" />
                        <p className="mt-2">である。辺々を加えると <InlineMath math="\mathbf{a} \cdot \mathbf{b}" /> の項が打ち消し合い、</p>
                        <BlockMath math="\|\mathbf{a} + \mathbf{b}\|^2 + \|\mathbf{a} - \mathbf{b}\|^2 = 2\|\mathbf{a}\|^2 + 2\|\mathbf{b}\|^2" />
                        <p className="mt-2">を得る。平行四辺形の言葉では、二本の対角線の長さの 2 乗の和が、四辺の長さの 2 乗の和に等しいことを意味する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>任意の実数 <InlineMath math="a_1, \ldots, a_n" /> について</p>
                    <BlockMath math="\left(\sum_{i=1}^{n} a_i\right)^2 \leq n\sum_{i=1}^{n} a_i^2" />
                    <p className="mt-2">が成り立つことを示せ。さらに、等号が成り立つのは <InlineMath math="a_1 = a_2 = \cdots = a_n" /> のときに限ることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{a} = (a_1, \ldots, a_n)" />、<InlineMath math="\mathbf{e} = (1, \ldots, 1)" /> を <InlineMath math="\mathbb{R}^n" /> の列ベクトルとみなす（成分を横に並べて表記）。このとき</p>
                        <BlockMath math="\begin{aligned} \mathbf{a} \cdot \mathbf{e} &= \sum_{i=1}^{n} a_i, \quad \|\mathbf{a}\|^2 = \sum_{i=1}^{n} a_i^2, \\ \|\mathbf{e}\|^2 &= n \end{aligned}" />
                        <p className="mt-2">である。コーシー＝シュワルツの不等式（Theorem 1.4-1）<InlineMath math="|\mathbf{a} \cdot \mathbf{e}| \leq \|\mathbf{a}\|\,\|\mathbf{e}\|" /> の両辺は <InlineMath math="0" /> 以上なので、2 乗して</p>
                        <BlockMath math="\left(\sum_{i=1}^{n} a_i\right)^2 \leq n\sum_{i=1}^{n} a_i^2" />
                        <p className="mt-2">を得る。</p>
                        <p className="mt-2">等号成立条件：Theorem 1.4-1 より、等号が成り立つのは <InlineMath math="\mathbf{a}" /> と <InlineMath math="\mathbf{e}" /> が平行なとき、すなわち <InlineMath math="\mathbf{e} \neq \mathbf{0}" /> なので <InlineMath math="\mathbf{a} = k\mathbf{e}" /> となる実数 <InlineMath math="k" /> があるときに限る。これは <InlineMath math="a_1 = \cdots = a_n = k" /> と同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={11}>
                    <p><InlineMath math="\mathbf{a}, \mathbf{b} \in \mathbb{R}^n" /> が一次独立ならば、<InlineMath math="\mathbf{a} + \mathbf{b}" /> と <InlineMath math="\mathbf{a} - \mathbf{b}" /> も一次独立であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>一次関係式 <InlineMath math="c_1(\mathbf{a} + \mathbf{b}) + c_2(\mathbf{a} - \mathbf{b}) = \mathbf{0}" /> が成り立つとする。Proposition 1.2-1 の分配法則で整理すると</p>
                        <BlockMath math="(c_1 + c_2)\mathbf{a} + (c_1 - c_2)\mathbf{b} = \mathbf{0}" />
                        <p className="mt-2">である。<InlineMath math="\mathbf{a}, \mathbf{b}" /> は一次独立なので（Definition 1.4-1）</p>
                        <BlockMath math="c_1 + c_2 = 0, \qquad c_1 - c_2 = 0" />
                        <p className="mt-2">である。2 式を加えて <InlineMath math="2c_1 = 0" />、引いて <InlineMath math="2c_2 = 0" /> なので <InlineMath math="c_1 = c_2 = 0" /> である。よって <InlineMath math="\mathbf{a} + \mathbf{b}" /> と <InlineMath math="\mathbf{a} - \mathbf{b}" /> は一次独立である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="1" number={12}>
                    <p><InlineMath math="\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{R}^3" /> に対し、次の等式を証明せよ。</p>
                    <BlockMath math="\mathbf{a} \times (\mathbf{b} \times \mathbf{c}) = (\mathbf{a} \cdot \mathbf{c}) \mathbf{b} - (\mathbf{a} \cdot \mathbf{b}) \mathbf{c}" />
                    <ExerciseSolution>
                        <p>両辺の第1成分を比べる。<InlineMath math="\mathbf{d} = \mathbf{b} \times \mathbf{c}" /> とおくと、左辺の第1成分は <InlineMath math="a_2 d_3 - a_3 d_2" /> である。</p>
                        <BlockMath math="\begin{aligned} &a_2 (b_1 c_2 - b_2 c_1) - a_3 (b_3 c_1 - b_1 c_3) \\ &\quad = b_1 (a_2 c_2 + a_3 c_3) \\ &\qquad - c_1 (a_2 b_2 + a_3 b_3) \end{aligned}" />
                        <p>右辺に <InlineMath math="a_1 b_1 c_1" /> を足して引くと、<InlineMath math="b_1 (\mathbf{a} \cdot \mathbf{c}) - c_1 (\mathbf{a} \cdot \mathbf{b})" /> となる。これは主張の右辺の第1成分である。</p>
                        <p>外積の定義は添字の巡回 <InlineMath math="1 \to 2 \to 3 \to 1" /> で不変なので、第2、第3成分も同じ計算で一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
