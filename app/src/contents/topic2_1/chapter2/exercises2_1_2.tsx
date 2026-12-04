import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>ベクトル <InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n" /> が線形独立であることの定義を述べよ。また、<InlineMath math="\mathbb{R}^3" /> のベクトル <InlineMath math="(1, 0, 1)" />、<InlineMath math="(0, 1, 1)" />、<InlineMath math="(1, 1, 0)" /> が線形独立であるかどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c_1\boldsymbol{v}_1 + \cdots + c_n\boldsymbol{v}_n = \boldsymbol{0}" /> をみたすスカラーが <InlineMath math="c_1 = \cdots = c_n = 0" /> に限るとき、線形独立という。そうでないとき線形従属という（Definition 2.1-1）。</p>
                        <p className="mt-2"><InlineMath math="a(1, 0, 1) + b(0, 1, 1) + c(1, 1, 0) = \boldsymbol{0}" /> とおくと</p>
                        <BlockMath math="a + c = 0, \qquad b + c = 0, \qquad a + b = 0" />
                        <p className="mt-2">である。第 1 式と第 2 式から <InlineMath math="a = b = -c" /> であり、第 3 式に代入すると <InlineMath math="-2c = 0" /> なので <InlineMath math="c = 0" />、<InlineMath math="a = b = 0" /> である。よって線形独立である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>基底と次元の定義を述べよ。また、<InlineMath math="\mathbb{R}[x]_{\leq 3}" />（3 次以下の実係数多項式全体）と <InlineMath math="M_2(\mathbb{R})" />（2 次実正方行列全体）の次元を、基底を一つ挙げて答えよ。</p>
                    <ExerciseSolution>
                        <p>線形独立であり、かつ <InlineMath math="V" /> を生成するベクトルの組を <InlineMath math="V" /> の基底という（Definition 2.3-1）。有限次元の空間では基底の個数は基底のとり方によらず（Theorem 2.3-1）、その個数を次元 <InlineMath math="\dim V" /> という（Definition 2.4-1）。</p>
                        <p className="mt-2"><InlineMath math="\mathbb{R}[x]_{\leq 3}" /> は基底 <InlineMath math="\{1, x, x^2, x^3\}" /> をもつので <InlineMath math="\dim = 4" /> である。<InlineMath math="M_2(\mathbb{R})" /> は、<InlineMath math="(i, j)" /> 成分だけが <InlineMath math="1" /> で他が <InlineMath math="0" /> の行列 <InlineMath math="E_{11}, E_{12}, E_{21}, E_{22}" /> を基底にもつので <InlineMath math="\dim = 4" /> である（Example 2.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="n" /> 次元ベクトル空間の基底 <InlineMath math="B = \{\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n\}" /> に関する座標ベクトルの定義を述べよ。また、<InlineMath math="\mathbb{R}^2" /> の基底 <InlineMath math="B = \{(1, 1), (1, -1)\}" /> に関する <InlineMath math="(3, 1)" /> の座標ベクトルを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{x} = c_1\boldsymbol{v}_1 + \cdots + c_n\boldsymbol{v}_n" /> と表したときの係数を並べた列ベクトル <InlineMath math="[\boldsymbol{x}]_B = (c_1, \ldots, c_n)^T" /> を、<InlineMath math="B" /> に関する座標ベクトルという（Definition 2.5-1）。この表し方は一意である（Proposition 2.3-1）。</p>
                        <p className="mt-2"><InlineMath math="a(1, 1) + b(1, -1) = (3, 1)" /> とおくと <InlineMath math="a + b = 3" />、<InlineMath math="a - b = 1" /> なので <InlineMath math="a = 2" />、<InlineMath math="b = 1" /> である。よって <InlineMath math="[(3, 1)]_B = (2, 1)^T" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>行列 <InlineMath math="A = \begin{pmatrix} 1 & 2 & 1 & 0 \\ 2 & 4 & 0 & 2 \end{pmatrix}" /> の零空間 <InlineMath math="\mathrm{Ker}(A)" /> の基底と次元を求めよ。</p>
                    <ExerciseSolution>
                        <p>第 2 行から第 1 行の 2 倍を引くと <InlineMath math="\begin{pmatrix} 1 & 2 & 1 & 0 \\ 0 & 0 & -2 & 2 \end{pmatrix}" /> となる（Proposition 2.2-1）。<InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> は</p>
                        <BlockMath math="x_1 + 2x_2 + x_3 = 0, \qquad -2x_3 + 2x_4 = 0" />
                        <p className="mt-2">と同値である。<InlineMath math="x_2 = s" />、<InlineMath math="x_4 = t" /> を自由変数とすると <InlineMath math="x_3 = t" />、<InlineMath math="x_1 = -2s - t" /> なので</p>
                        <BlockMath math="\boldsymbol{x} = s(-2, 1, 0, 0)^T + t(-1, 0, 1, 1)^T" />
                        <p className="mt-2">である（Definition 2.2-1）。この 2 本は、第 2 成分と第 4 成分を見ると線形独立であることがわかる。よって <InlineMath math="\mathrm{Ker}(A)" /> の基底は <InlineMath math="\{(-2, 1, 0, 0)^T, (-1, 0, 1, 1)^T\}" /> で、次元は <InlineMath math="2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="\mathbb{R}[x]_{\leq 2}" /> の 3 つの多項式 <InlineMath math="1 + x" />、<InlineMath math="x + x^2" />、<InlineMath math="1 + x^2" /> が線形独立であることを示し、これらが <InlineMath math="\mathbb{R}[x]_{\leq 2}" /> の基底であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a(1 + x) + b(x + x^2) + c(1 + x^2) = 0" />（零多項式）とおく。係数を比較すると</p>
                        <BlockMath math="a + c = 0, \qquad a + b = 0, \qquad b + c = 0" />
                        <p className="mt-2">である。第 1 式と第 2 式から <InlineMath math="c = -a" />、<InlineMath math="b = -a" /> であり、第 3 式に代入すると <InlineMath math="-2a = 0" /> である。よって <InlineMath math="a = b = c = 0" /> であり、線形独立である（Definition 2.1-1）。</p>
                        <p className="mt-2"><InlineMath math="\dim \mathbb{R}[x]_{\leq 2} = 3" /> であり、次元と同数の線形独立なベクトルは基底をなす（Proposition 2.4-2）。よってこれらは基底である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="\mathbb{R}^3" /> の線形独立なベクトル <InlineMath math="(1, 1, 0)" />、<InlineMath math="(0, 1, 1)" /> に 1 本のベクトルを加えて、<InlineMath math="\mathbb{R}^3" /> の基底をつくれ。</p>
                    <ExerciseSolution>
                        <p>Theorem 2.4-1 より、線形独立な組は基底に拡張できる。<InlineMath math="\boldsymbol{e}_1 = (1, 0, 0)" /> を加えてみる。</p>
                        <BlockMath math="a(1, 1, 0) + b(0, 1, 1) + c(1, 0, 0) = \boldsymbol{0}" />
                        <p className="mt-2">とおくと、第 3 成分から <InlineMath math="b = 0" />、第 2 成分から <InlineMath math="a + b = 0" /> より <InlineMath math="a = 0" />、第 1 成分から <InlineMath math="a + c = 0" /> より <InlineMath math="c = 0" /> である。よって 3 本は線形独立であり、<InlineMath math="\dim \mathbb{R}^3 = 3" /> なので Proposition 2.4-2 より基底 <InlineMath math="\{(1, 1, 0), (0, 1, 1), (1, 0, 0)\}" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="\mathbb{R}^2" /> の基底 <InlineMath math="B = \{\boldsymbol{u}_1, \boldsymbol{u}_2\}" />、<InlineMath math="B' = \{\boldsymbol{v}_1, \boldsymbol{v}_2\}" /> を、<InlineMath math="\boldsymbol{u}_1 = (1, 1)" />、<InlineMath math="\boldsymbol{u}_2 = (1, 2)" />、<InlineMath math="\boldsymbol{v}_1 = (2, 3)" />、<InlineMath math="\boldsymbol{v}_2 = (0, 1)" /> で定める。<InlineMath math="B" /> から <InlineMath math="B'" /> への基底変換行列 <InlineMath math="P" /> を求めよ。また、<InlineMath math="\boldsymbol{x} = (2, 5)" /> について <InlineMath math="[\boldsymbol{x}]_B = P[\boldsymbol{x}]_{B'}" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{v}_1 = a\boldsymbol{u}_1 + b\boldsymbol{u}_2" /> とおくと <InlineMath math="a + b = 2" />、<InlineMath math="a + 2b = 3" /> より <InlineMath math="a = b = 1" /> である。<InlineMath math="\boldsymbol{v}_2 = a\boldsymbol{u}_1 + b\boldsymbol{u}_2" /> とおくと <InlineMath math="a + b = 0" />、<InlineMath math="a + 2b = 1" /> より <InlineMath math="a = -1" />、<InlineMath math="b = 1" /> である。係数を列として並べて（Definition 2.5-2）</p>
                        <BlockMath math="P = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="\boldsymbol{x} = (2, 5)" /> について、<InlineMath math="c_1\boldsymbol{v}_1 + c_2\boldsymbol{v}_2 = (2c_1, 3c_1 + c_2)" /> より <InlineMath math="[\boldsymbol{x}]_{B'} = (1, 2)^T" /> である。また <InlineMath math="a\boldsymbol{u}_1 + b\boldsymbol{u}_2 = (a + b, a + 2b)" /> より <InlineMath math="[\boldsymbol{x}]_B = (-1, 3)^T" /> である。<InlineMath math="P(1, 2)^T = (1 - 2, 1 + 2)^T = (-1, 3)^T" /> なので、Theorem 2.5-1 の関係が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>ベクトル空間 <InlineMath math="V" /> の <InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n" /> が線形独立で、<InlineMath math="\boldsymbol{v} \notin \mathrm{Span}\{\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n\}" /> とする。このとき <InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n, \boldsymbol{v}" /> は線形独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c_1\boldsymbol{v}_1 + \cdots + c_n\boldsymbol{v}_n + c\boldsymbol{v} = \boldsymbol{0}" /> とする。<InlineMath math="c \neq 0" /> と仮定すると</p>
                        <BlockMath math="\boldsymbol{v} = -\frac{c_1}{c}\boldsymbol{v}_1 - \cdots - \frac{c_n}{c}\boldsymbol{v}_n" />
                        <p className="mt-2">となり、<InlineMath math="\boldsymbol{v}" /> がスパンに属することになって仮定に反する。よって <InlineMath math="c = 0" /> である。</p>
                        <p className="mt-2">すると <InlineMath math="c_1\boldsymbol{v}_1 + \cdots + c_n\boldsymbol{v}_n = \boldsymbol{0}" /> であり、<InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n" /> の線形独立性から <InlineMath math="c_1 = \cdots = c_n = 0" /> である。Definition 2.1-1 より、<InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n, \boldsymbol{v}" /> は線形独立である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>実ベクトル空間 <InlineMath math="V" /> の <InlineMath math="\boldsymbol{v}_1, \boldsymbol{v}_2, \boldsymbol{v}_3" /> が線形独立ならば、<InlineMath math="\boldsymbol{v}_1 + \boldsymbol{v}_2" />、<InlineMath math="\boldsymbol{v}_2 + \boldsymbol{v}_3" />、<InlineMath math="\boldsymbol{v}_3 + \boldsymbol{v}_1" /> も線形独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a(\boldsymbol{v}_1 + \boldsymbol{v}_2) + b(\boldsymbol{v}_2 + \boldsymbol{v}_3) + c(\boldsymbol{v}_3 + \boldsymbol{v}_1) = \boldsymbol{0}" /> とする。整理すると</p>
                        <BlockMath math="(a + c)\boldsymbol{v}_1 + (a + b)\boldsymbol{v}_2 + (b + c)\boldsymbol{v}_3 = \boldsymbol{0}" />
                        <p className="mt-2">である。<InlineMath math="\boldsymbol{v}_1, \boldsymbol{v}_2, \boldsymbol{v}_3" /> は線形独立なので（Definition 2.1-1）</p>
                        <BlockMath math="a + c = 0, \qquad a + b = 0, \qquad b + c = 0" />
                        <p className="mt-2">である。3 式を足すと <InlineMath math="2(a + b + c) = 0" /> なので <InlineMath math="a + b + c = 0" /> であり、各式との差から <InlineMath math="b = 0" />、<InlineMath math="c = 0" />、<InlineMath math="a = 0" /> を得る。よって 3 本は線形独立である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>実数全体で定義された実数値連続関数のベクトル空間 <InlineMath math="C(\mathbb{R})" /> において、<InlineMath math="1" />、<InlineMath math="e^x" />、<InlineMath math="e^{2x}" /> が線形独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p>すべての実数 <InlineMath math="x" /> で</p>
                        <BlockMath math="a + be^x + ce^{2x} = 0" />
                        <p className="mt-2">が成り立つとする。両辺を <InlineMath math="x" /> で微分すると <InlineMath math="be^x + 2ce^{2x} = 0" /> であり、<InlineMath math="e^x > 0" /> で割ると <InlineMath math="b + 2ce^x = 0" /> である。これをもう一度微分すると <InlineMath math="2ce^x = 0" /> なので <InlineMath math="c = 0" /> である。すると <InlineMath math="b = 0" /> であり、最初の式から <InlineMath math="a = 0" /> である。</p>
                        <p className="mt-2">よって <InlineMath math="a = b = c = 0" /> に限るので、Definition 2.1-1 より <InlineMath math="1" />、<InlineMath math="e^x" />、<InlineMath math="e^{2x}" /> は線形独立である（Example 2.1-4）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
