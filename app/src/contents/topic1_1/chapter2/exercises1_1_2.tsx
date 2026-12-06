import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_1_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>行列の積 <InlineMath math="AB" /> の定義を述べよ。また、<InlineMath math="A" /> が <InlineMath math="2 \times 3" /> 行列、<InlineMath math="B" /> が <InlineMath math="3 \times 4" /> 行列のとき、<InlineMath math="AB" /> と <InlineMath math="BA" /> が定義されるかどうかを答え、定義される場合はその型を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> を <InlineMath math="l \times m" /> 行列、<InlineMath math="B" /> を <InlineMath math="m \times n" /> 行列とするとき、積 <InlineMath math="AB" /> は <InlineMath math="(i, j)" /> 成分が</p>
                        <BlockMath math="c_{ij} = \sum_{k=1}^{m} a_{ik}b_{kj}" />
                        <p className="mt-2">である <InlineMath math="l \times n" /> 行列である（Definition 2.2-2）。積が定義されるのは、<InlineMath math="A" /> の列の数と <InlineMath math="B" /> の行の数が等しいときに限る。</p>
                        <p className="mt-2"><InlineMath math="A" /> の列の数 <InlineMath math="3" /> と <InlineMath math="B" /> の行の数 <InlineMath math="3" /> が等しいので <InlineMath math="AB" /> は定義され、<InlineMath math="2 \times 4" /> 行列である。<InlineMath math="B" /> の列の数 <InlineMath math="4" /> と <InlineMath math="A" /> の行の数 <InlineMath math="2" /> は異なるので、<InlineMath math="BA" /> は定義されない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>転置行列の定義を述べよ。また、<InlineMath math="A = \begin{pmatrix} 1 & 3 \\ -2 & 0 \\ 4 & 5 \end{pmatrix}" /> の転置行列を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m \times n" /> 行列 <InlineMath math="A = [a_{ij}]" /> の行と列を入れ替えた <InlineMath math="n \times m" /> 行列を転置行列といい、<InlineMath math="{}^tA" /> と書く。<InlineMath math="{}^tA" /> の <InlineMath math="(i, j)" /> 成分は <InlineMath math="a_{ji}" /> である（Definition 2.3-1）。</p>
                        <p className="mt-2"><InlineMath math="A" /> の第 1 行 <InlineMath math="(1, 3)" /> を第 1 列に、第 2 行 <InlineMath math="(-2, 0)" /> を第 2 列に、第 3 行 <InlineMath math="(4, 5)" /> を第 3 列に並べて</p>
                        <BlockMath math="{}^tA = \begin{pmatrix} 1 & -2 & 4 \\ 3 & 0 & 5 \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>対称行列の定義を述べよ。また、次の行列が対称行列となるように実数 <InlineMath math="x, y" /> を定めよ。</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & x & 2 \\ 3 & 4 & y \\ 2 & -1 & 5 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p><InlineMath math="{}^tA = A" /> をみたす正方行列 <InlineMath math="A" />、すなわちすべての <InlineMath math="i, j" /> について <InlineMath math="a_{ij} = a_{ji}" /> となる正方行列を対称行列という（Definition 2.3-2）。</p>
                        <p className="mt-2"><InlineMath math="a_{12} = a_{21}" /> より <InlineMath math="x = 3" />、<InlineMath math="a_{23} = a_{32}" /> より <InlineMath math="y = -1" /> である。<InlineMath math="a_{13} = a_{31} = 2" /> はすでに成り立っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 0 \end{pmatrix}" />、<InlineMath math="B = \begin{pmatrix} -1 & 4 \\ 2 & 1 \end{pmatrix}" /> について、<InlineMath math="AB" /> と <InlineMath math="BA" /> を求め、<InlineMath math="AB \neq BA" /> であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>Definition 2.2-2 に従って計算すると</p>
                        <BlockMath math="AB = \begin{pmatrix} 1 \cdot (-1) + 2 \cdot 2 & 1 \cdot 4 + 2 \cdot 1 \\ 3 \cdot (-1) + 0 \cdot 2 & 3 \cdot 4 + 0 \cdot 1 \end{pmatrix} = \begin{pmatrix} 3 & 6 \\ -3 & 12 \end{pmatrix}" />
                        <BlockMath math="BA = \begin{pmatrix} (-1) \cdot 1 + 4 \cdot 3 & (-1) \cdot 2 + 4 \cdot 0 \\ 2 \cdot 1 + 1 \cdot 3 & 2 \cdot 2 + 1 \cdot 0 \end{pmatrix} = \begin{pmatrix} 11 & -2 \\ 5 & 4 \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="(1, 1)" /> 成分が <InlineMath math="3 \neq 11" /> なので <InlineMath math="AB \neq BA" /> であり、行列の積は一般に可換でない（§2.2 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}" />、<InlineMath math="B = \begin{pmatrix} 0 & 1 \\ -1 & 2 \end{pmatrix}" /> について、<InlineMath math="{}^t(AB)" />、<InlineMath math="{}^tB\,{}^tA" />、<InlineMath math="{}^tA\,{}^tB" /> を求め、どれが等しいかを答えよ。</p>
                    <ExerciseSolution>
                        <p>まず</p>
                        <BlockMath math="AB = \begin{pmatrix} 0 - 2 & 1 + 4 \\ 0 - 4 & 3 + 8 \end{pmatrix} = \begin{pmatrix} -2 & 5 \\ -4 & 11 \end{pmatrix}, \qquad {}^t(AB) = \begin{pmatrix} -2 & -4 \\ 5 & 11 \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="{}^tA = \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}" />、<InlineMath math="{}^tB = \begin{pmatrix} 0 & -1 \\ 1 & 2 \end{pmatrix}" /> なので</p>
                        <BlockMath math="{}^tB\,{}^tA = \begin{pmatrix} 0 - 2 & 0 - 4 \\ 1 + 4 & 3 + 8 \end{pmatrix} = \begin{pmatrix} -2 & -4 \\ 5 & 11 \end{pmatrix}, \qquad {}^tA\,{}^tB = \begin{pmatrix} 0 + 3 & -1 + 6 \\ 0 + 4 & -2 + 8 \end{pmatrix} = \begin{pmatrix} 3 & 5 \\ 4 & 6 \end{pmatrix}" />
                        <p className="mt-2">である。よって <InlineMath math="{}^t(AB) = {}^tB\,{}^tA" /> であり、<InlineMath math="{}^tA\,{}^tB" /> とは異なる。これは Theorem 2.3-1 の、積の転置では順序が逆になるという性質の具体例である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="D = \begin{pmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 3 \end{pmatrix}" />、<InlineMath math="A = \begin{pmatrix} 1 & 0 & -1 \\ 2 & 3 & 4 \\ 0 & 5 & 1 \end{pmatrix}" /> について、<InlineMath math="DA" /> と <InlineMath math="AD" /> を求めよ。また、対角行列を左から掛けることと右から掛けることが、それぞれ <InlineMath math="A" /> にどのような操作をすることにあたるかを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D" /> の <InlineMath math="(i, i)" /> 成分を <InlineMath math="d_i" /> とすると、<InlineMath math="DA" /> の <InlineMath math="(i, j)" /> 成分は <InlineMath math="\displaystyle \sum_k d_{ik}a_{kj} = d_ia_{ij}" />、<InlineMath math="AD" /> の <InlineMath math="(i, j)" /> 成分は <InlineMath math="a_{ij}d_j" /> である（Definition 2.2-2、Definition 2.4-3）。よって</p>
                        <BlockMath math="DA = \begin{pmatrix} 2 & 0 & -2 \\ -2 & -3 & -4 \\ 0 & 15 & 3 \end{pmatrix}, \qquad AD = \begin{pmatrix} 2 & 0 & -3 \\ 4 & -3 & 12 \\ 0 & -5 & 3 \end{pmatrix}" />
                        <p className="mt-2">である。対角行列を左から掛けると <InlineMath math="A" /> の第 <InlineMath math="i" /> 行が <InlineMath math="d_i" /> 倍され、右から掛けると <InlineMath math="A" /> の第 <InlineMath math="j" /> 列が <InlineMath math="d_j" /> 倍される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> について、<InlineMath math="A^2" />、<InlineMath math="A^3" /> を計算せよ。さらに、正の整数 <InlineMath math="n" /> について <InlineMath math="A^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}" /> であることを数学的帰納法で示せ。</p>
                    <ExerciseSolution>
                        <p>計算すると</p>
                        <BlockMath math="A^2 = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \qquad A^3 = A^2A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="n = 1" /> では主張は成り立つ。<InlineMath math="n = k" /> で <InlineMath math="A^k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}" /> と仮定すると、積の結合法則（Theorem 2.2-1）より</p>
                        <BlockMath math="A^{k+1} = A^kA = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & k + 1 \\ 0 & 1 \end{pmatrix}" />
                        <p className="mt-2">であり、<InlineMath math="n = k + 1" /> でも成り立つ。よってすべての正の整数 <InlineMath math="n" /> で成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>任意の正方行列 <InlineMath math="A" /> について、<InlineMath math="A + {}^tA" /> は対称行列、<InlineMath math="A - {}^tA" /> は交代行列（<InlineMath math="{}^tX = -X" /> をみたす行列）であることを証明せよ。さらに、<InlineMath math="A" /> は対称行列と交代行列の和としてただ一通りに表されることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 2.3-1 の <InlineMath math="{}^t({}^tA) = A" />、<InlineMath math="{}^t(X + Y) = {}^tX + {}^tY" />、<InlineMath math="{}^t(kX) = k\,{}^tX" /> を使う。</p>
                        <BlockMath math="\begin{aligned} {}^t(A + {}^tA) &= {}^tA + A = A + {}^tA, \\ {}^t(A - {}^tA) &= {}^tA - A = -(A - {}^tA) \end{aligned}" />
                        <p className="mt-2">なので、<InlineMath math="A + {}^tA" /> は対称行列（Definition 2.3-2）、<InlineMath math="A - {}^tA" /> は交代行列である。</p>
                        <p className="mt-2">存在：<InlineMath math="S = \frac{1}{2}(A + {}^tA)" />、<InlineMath math="K = \frac{1}{2}(A - {}^tA)" /> とおくと、上の結果とスカラー倍の性質から <InlineMath math="S" /> は対称行列、<InlineMath math="K" /> は交代行列であり、<InlineMath math="S + K = A" /> である。</p>
                        <p className="mt-2">一意性：<InlineMath math="A = S' + K'" />（<InlineMath math="S'" /> は対称行列、<InlineMath math="K'" /> は交代行列）と表されたとする。転置をとると <InlineMath math="{}^tA = S' - K'" /> である。2 式を加えて <InlineMath math="2" /> で割ると <InlineMath math="S' = \frac{1}{2}(A + {}^tA) = S" />、引いて <InlineMath math="2" /> で割ると <InlineMath math="K' = K" /> である。よって表し方はただ一通りである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="A \neq O" />、<InlineMath math="B \neq O" /> であって <InlineMath math="AB = O" /> となる 2 次正方行列 <InlineMath math="A, B" /> が存在することを示せ。さらに、その例について <InlineMath math="BA \neq O" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}" />、<InlineMath math="B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}" /> とする。どちらも <InlineMath math="0" /> でない成分をもつので <InlineMath math="A \neq O" />、<InlineMath math="B \neq O" /> である（Definition 2.4-1）。積を計算すると</p>
                        <BlockMath math="AB = \begin{pmatrix} 1 \cdot 0 + 0 \cdot 1 & 1 \cdot 0 + 0 \cdot 0 \\ 0 \cdot 0 + 0 \cdot 1 & 0 \cdot 0 + 0 \cdot 0 \end{pmatrix} = O, \qquad BA = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix} \neq O" />
                        <p className="mt-2">である。よって、実数と異なり、行列では「<InlineMath math="AB = O" /> ならば <InlineMath math="A = O" /> または <InlineMath math="B = O" />」は成り立たない。また <InlineMath math="AB \neq BA" /> でもあり、積の非可換性の例にもなっている。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>2 次正方行列 <InlineMath math="A" /> が、すべての 2 次正方行列 <InlineMath math="X" /> について <InlineMath math="AX = XA" /> をみたすならば、<InlineMath math="A" /> はスカラー行列 <InlineMath math="kI" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" /> とする。</p>
                        <p className="mt-2"><InlineMath math="X = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}" /> とすると</p>
                        <BlockMath math="AX = \begin{pmatrix} a & 0 \\ c & 0 \end{pmatrix}, \qquad XA = \begin{pmatrix} a & b \\ 0 & 0 \end{pmatrix}" />
                        <p className="mt-2">であり、<InlineMath math="AX = XA" /> より <InlineMath math="b = 0" />、<InlineMath math="c = 0" /> である（Definition 2.1-2）。</p>
                        <p className="mt-2"><InlineMath math="X = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" /> とすると</p>
                        <BlockMath math="AX = \begin{pmatrix} 0 & a \\ 0 & c \end{pmatrix}, \qquad XA = \begin{pmatrix} c & d \\ 0 & 0 \end{pmatrix}" />
                        <p className="mt-2">であり、<InlineMath math="(1, 2)" /> 成分を比べて <InlineMath math="a = d" /> である。</p>
                        <p className="mt-2">よって <InlineMath math="A = aI" /> はスカラー行列である。逆にスカラー行列はすべての正方行列と可換なので（§2.4 備考）、この条件はスカラー行列を特徴づけている。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
