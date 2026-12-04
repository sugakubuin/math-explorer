import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_1_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>次の連立 1 次方程式の拡大係数行列を書け。</p>
                    <BlockMath math="\begin{cases} 2x - y + 3z = 1 \\ x + 4y = -2 \\ -3x + 2y - z = 5 \end{cases}" />
                    <ExerciseSolution>
                        <p>係数行列 <InlineMath math="A" /> の右に定数項ベクトル <InlineMath math="\mathbf{b}" /> を付け加えた行列が拡大係数行列である（Definition 3.1-2）。第 2 式には <InlineMath math="z" /> がないので、その係数は <InlineMath math="0" /> とする。</p>
                        <BlockMath math="[A \mid \mathbf{b}] = \left(\begin{array}{ccc|c} 2 & -1 & 3 & 1 \\ 1 & 4 & 0 & -2 \\ -3 & 2 & -1 & 5 \end{array}\right)" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>3 種類の行基本変形を述べよ。また、行基本変形を拡大係数行列に施しても連立方程式の解が変わらない理由を簡潔に述べよ。</p>
                    <ExerciseSolution>
                        <p>行基本変形は次の 3 種類である（Definition 3.2-1）。</p>
                        <p className="mt-4">(1) 二つの行を入れ替える。</p>
                        <p className="mt-4">(2) ある行を <InlineMath math="0" /> でない定数 <InlineMath math="c" /> 倍する。</p>
                        <p className="mt-4">(3) ある行に、他の行の定数倍を加える。</p>
                        <p className="mt-2">これらは、方程式の順序を入れ替える、方程式の両辺に <InlineMath math="0" /> でない数を掛ける、ある方程式に他の方程式の定数倍を加える、という操作にあたる。どの操作も逆の操作で元に戻せるので、変形の前後で連立方程式の解の集合は変わらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>行列の階数の定義を述べよ。また、<InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 6 \end{pmatrix}" /> の階数を求めよ。</p>
                    <ExerciseSolution>
                        <p>行列を行基本変形で階段行列に変形したときの、零でない行の数を階数といい、<InlineMath math="\mathrm{rank}(A)" /> と書く（Definition 3.4-1）。</p>
                        <p className="mt-2">第 2 行から第 1 行の <InlineMath math="3" /> 倍を引くと</p>
                        <BlockMath math="\begin{pmatrix} 1 & 2 \\ 3 & 6 \end{pmatrix} \to \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}" />
                        <p className="mt-2">となり、零でない行は 1 本なので <InlineMath math="\mathrm{rank}(A) = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>次の連立方程式をガウスの消去法で解け。</p>
                    <BlockMath math="\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}" />
                    <ExerciseSolution>
                        <p>拡大係数行列に行基本変形を施す（Proposition 3.3-1）。第 2 行から第 1 行の <InlineMath math="2" /> 倍を、第 3 行から第 1 行を引くと</p>
                        <BlockMath math="\left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & -1 & 1 & 3 \\ 1 & 2 & -1 & 2 \end{array}\right) \to \left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -3 & -1 & -9 \\ 0 & 1 & -2 & -4 \end{array}\right)" />
                        <p className="mt-2">である。第 2 行と第 3 行を入れ替え、新しい第 3 行に新しい第 2 行の <InlineMath math="3" /> 倍を加えると</p>
                        <BlockMath math="\to \left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & -7 & -21 \end{array}\right)" />
                        <p className="mt-2">となる。後退代入により <InlineMath math="z = 3" />、<InlineMath math="y = -4 + 2z = 2" />、<InlineMath math="x = 6 - y - z = 1" /> である。検算すると <InlineMath math="2 \cdot 1 - 2 + 3 = 3" />、<InlineMath math="1 + 4 - 3 = 2" /> でどの式もみたされる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>次の行列の階数を求めよ。</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 3 & 0 \\ 3 & 5 & 1 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p>第 2 行から第 1 行の <InlineMath math="2" /> 倍を、第 3 行から第 1 行の <InlineMath math="3" /> 倍を引き、さらに第 3 行から第 2 行を引くと</p>
                        <BlockMath math="A \to \begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & -2 \\ 0 & -1 & -2 \end{pmatrix} \to \begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & -2 \\ 0 & 0 & 0 \end{pmatrix}" />
                        <p className="mt-2">となる。これは階段行列で、零でない行は 2 本なので <InlineMath math="\mathrm{rank}(A) = 2" /> である（Definition 3.4-1）。第 3 行がもとの第 1 行と第 2 行の和になっていることが、階数が <InlineMath math="3" /> にならない理由である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>次の連立方程式を解け。解が無数にある場合は、任意定数を用いて表せ。</p>
                    <BlockMath math="\begin{cases} x + 2y + 3z = 1 \\ 2x + 4y + 7z = 4 \\ 3x + 6y + 10z = 5 \end{cases}" />
                    <ExerciseSolution>
                        <p>第 2 行から第 1 行の <InlineMath math="2" /> 倍を、第 3 行から第 1 行の <InlineMath math="3" /> 倍を引き、さらに第 3 行から第 2 行を引くと</p>
                        <BlockMath math="\left(\begin{array}{ccc|c} 1 & 2 & 3 & 1 \\ 2 & 4 & 7 & 4 \\ 3 & 6 & 10 & 5 \end{array}\right) \to \left(\begin{array}{ccc|c} 1 & 2 & 3 & 1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 1 & 2 \end{array}\right) \to \left(\begin{array}{ccc|c} 1 & 2 & 3 & 1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right)" />
                        <p className="mt-2">となる。<InlineMath math="\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}]) = 2 < 3" /> なので、Theorem 3.4-1 より解は無数にある。</p>
                        <p className="mt-2"><InlineMath math="z = 2" /> であり、第 1 式から <InlineMath math="x + 2y = 1 - 6 = -5" /> である。<InlineMath math="y = t" />（<InlineMath math="t" /> は任意の実数）とおくと</p>
                        <BlockMath math="x = -5 - 2t, \qquad y = t, \qquad z = 2" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>実数 <InlineMath math="a" /> の値によって、次の連立方程式の解がどうなるかを分類し、解があるときは求めよ。</p>
                    <BlockMath math="\begin{cases} x + y = 2 \\ ax + y = a + 1 \end{cases}" />
                    <ExerciseSolution>
                        <p>第 2 行から第 1 行の <InlineMath math="a" /> 倍を引くと</p>
                        <BlockMath math="\left(\begin{array}{cc|c} 1 & 1 & 2 \\ a & 1 & a + 1 \end{array}\right) \to \left(\begin{array}{cc|c} 1 & 1 & 2 \\ 0 & 1 - a & 1 - a \end{array}\right)" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(1) <InlineMath math="a \neq 1" /> のとき：<InlineMath math="\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}]) = 2" /> なので解はただ一つである（Theorem 3.4-1）。第 2 行を <InlineMath math="1 - a" /> で割って <InlineMath math="y = 1" />、第 1 式から <InlineMath math="x = 1" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="a = 1" /> のとき：第 2 行は <InlineMath math="0 = 0" /> となり、<InlineMath math="\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}]) = 1 < 2" /> なので解は無数にある。<InlineMath math="y = t" /> とおくと <InlineMath math="x = 2 - t" /> である。</p>
                        <p className="mt-2">どの <InlineMath math="a" /> についても <InlineMath math="\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}])" /> なので、解が存在しない場合は起こらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="A" /> を <InlineMath math="m \times n" /> 行列とする。次を証明せよ。</p>
                    <p className="mt-2">(1) 同次連立方程式 <InlineMath math="A\mathbf{x} = \mathbf{0}" /> の解 <InlineMath math="\mathbf{x}_1, \mathbf{x}_2" /> と実数 <InlineMath math="c_1, c_2" /> について、<InlineMath math="c_1\mathbf{x}_1 + c_2\mathbf{x}_2" /> も解である。</p>
                    <p className="mt-2">(2) <InlineMath math="A\mathbf{x} = \mathbf{b}" /> の解 <InlineMath math="\mathbf{x}_0" /> が一つ与えられたとき、<InlineMath math="A\mathbf{x} = \mathbf{b}" /> の解全体は、<InlineMath math="\mathbf{x}_0 + \mathbf{y}" />（<InlineMath math="\mathbf{y}" /> は <InlineMath math="A\mathbf{x} = \mathbf{0}" /> の解）の形のベクトル全体に一致する。</p>
                    <ExerciseSolution>
                        <p>行列の積の分配法則とスカラー倍の性質（Theorem 2.2-1）を使う。</p>
                        <p className="mt-4">(1) <InlineMath math="A(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = c_1A\mathbf{x}_1 + c_2A\mathbf{x}_2 = c_1\mathbf{0} + c_2\mathbf{0} = \mathbf{0}" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="A\mathbf{y} = \mathbf{0}" /> なら <InlineMath math="A(\mathbf{x}_0 + \mathbf{y}) = A\mathbf{x}_0 + A\mathbf{y} = \mathbf{b}" /> なので、<InlineMath math="\mathbf{x}_0 + \mathbf{y}" /> は解である。逆に <InlineMath math="\mathbf{x}" /> を <InlineMath math="A\mathbf{x} = \mathbf{b}" /> の解とし、<InlineMath math="\mathbf{y} = \mathbf{x} - \mathbf{x}_0" /> とおくと、<InlineMath math="A\mathbf{y} = A\mathbf{x} - A\mathbf{x}_0 = \mathbf{b} - \mathbf{b} = \mathbf{0}" /> であり、<InlineMath math="\mathbf{x} = \mathbf{x}_0 + \mathbf{y}" /> と書ける。よって解全体は <InlineMath math="\mathbf{x}_0 + \mathbf{y}" /> の形のベクトル全体に一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="A" /> を <InlineMath math="m \times n" /> 行列とする。<InlineMath math="\mathrm{rank}(A) < n" /> ならば、同次連立方程式 <InlineMath math="A\mathbf{x} = \mathbf{0}" /> は <InlineMath math="\mathbf{x} = \mathbf{0}" /> 以外の解をもつことを示せ。さらに、未知数の数が方程式の数より多い同次連立方程式（<InlineMath math="m < n" />）は、<InlineMath math="\mathbf{0}" /> 以外の解をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p>拡大係数行列 <InlineMath math="[A \mid \mathbf{0}]" /> に行基本変形を施しても、最後の列は <InlineMath math="0" /> のままである。よって <InlineMath math="[A \mid \mathbf{0}]" /> を階段行列にしたときの零でない行の数は、<InlineMath math="A" /> の部分のそれと等しく、<InlineMath math="\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{0}])" /> である。とくに解は存在する（<InlineMath math="\mathbf{x} = \mathbf{0}" /> がその一つである）。</p>
                        <p className="mt-2"><InlineMath math="\mathrm{rank}(A) < n" /> のとき、Theorem 3.4-1 より解は無数にあり、とくに <InlineMath math="\mathbf{0}" /> 以外の解が存在する。</p>
                        <p className="mt-2"><InlineMath math="m < n" /> のとき、階段行列の零でない行の数は行の総数 <InlineMath math="m" /> 以下なので、<InlineMath math="\mathrm{rank}(A) \leq m < n" /> である（Definition 3.4-1）。前半の結果より、<InlineMath math="\mathbf{0}" /> 以外の解が存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>次の連立方程式の解全体が、<InlineMath math="s, t" /> を任意の実数として</p>
                    <BlockMath math="\mathbf{x} = \begin{pmatrix} 0 \\ 2 \\ 0 \\ 0 \end{pmatrix} + s\begin{pmatrix} -1 \\ 0 \\ 1 \\ 0 \end{pmatrix} + t\begin{pmatrix} 1 \\ -2 \\ 0 \\ 1 \end{pmatrix}" />
                    <p className="mt-2">と表されることを示せ。</p>
                    <BlockMath math="\begin{cases} x_1 + x_2 + x_3 + x_4 = 2 \\ x_1 + 2x_2 + x_3 + 3x_4 = 4 \end{cases}" />
                    <ExerciseSolution>
                        <p>拡大係数行列を簡約行階段形に変形する（Definition 3.2-2）。第 2 行から第 1 行を引き、次に第 1 行から新しい第 2 行を引くと</p>
                        <BlockMath math="\left(\begin{array}{cccc|c} 1 & 1 & 1 & 1 & 2 \\ 1 & 2 & 1 & 3 & 4 \end{array}\right) \to \left(\begin{array}{cccc|c} 1 & 1 & 1 & 1 & 2 \\ 0 & 1 & 0 & 2 & 2 \end{array}\right) \to \left(\begin{array}{cccc|c} 1 & 0 & 1 & -1 & 0 \\ 0 & 1 & 0 & 2 & 2 \end{array}\right)" />
                        <p className="mt-2">となる。行基本変形で解は変わらないので、もとの方程式は</p>
                        <BlockMath math="x_1 + x_3 - x_4 = 0, \qquad x_2 + 2x_4 = 2" />
                        <p className="mt-2">と同値である。主成分のない列に対応する <InlineMath math="x_3, x_4" /> は自由に選べるので、<InlineMath math="x_3 = s" />、<InlineMath math="x_4 = t" /> とおくと、<InlineMath math="x_1 = -s + t" />、<InlineMath math="x_2 = 2 - 2t" /> である。逆に、任意の <InlineMath math="s, t" /> についてこの <InlineMath math="x_1, \ldots, x_4" /> は 2 式をみたす。成分ごとに並べると、解全体は問題の式で表される。</p>
                        <p className="mt-2">なお、<InlineMath math="(0, 2, 0, 0)" /> は <InlineMath math="s = t = 0" /> としたもとの方程式の一つの解であり、残りの部分は同次方程式の解である。これは問題 3.8 (2) の構造の具体例である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
