import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_13_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>代数閉体 <InlineMath math="k" /> 上の結節点曲線 <InlineMath math="V(y^2 - x^2 - x^3)" /> の原点での接空間の次元を求め、特異点かどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = y^2 - x^2 - x^3" /> の偏微分 <InlineMath math="(-2 x - 3 x^2, \, 2 y)" /> は原点で <InlineMath math="(0, 0)" /> である。よって接空間は <InlineMath math="2" /> 次元で、曲線の次元 <InlineMath math="1" /> より大きいので、原点は特異点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p>代数閉体上の <InlineMath math="X = V(x y) \subset \mathbb{A}^2" /> で、原点以外の点では接空間が <InlineMath math="1" /> 次元、原点では <InlineMath math="2" /> 次元であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>勾配は <InlineMath math="(y, x)" /> である。原点以外の点では <InlineMath math="0" /> でないので、接空間は <InlineMath math="2 - 1 = 1" /> 次元である。原点では勾配が <InlineMath math="0" /> なので <InlineMath math="2" /> 次元である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p>代数閉体 <InlineMath math="k" /> 上の <InlineMath math="\mathbb{A}^2" /> の原点の局所環の極大イデアル <InlineMath math="\mathfrak{m}" /> について、<InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> の基底を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{O} = k[x, y]_{(x, y)}" /> で <InlineMath math="\mathfrak{m} = (x, y)" /> である。<InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> の基底は <InlineMath math="x" />、<InlineMath math="y" /> の類で、次元は <InlineMath math="2 = \dim \mathbb{A}^2" /> なので、原点は非特異点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>代数閉体 <InlineMath math="k" /> の標数が <InlineMath math="2" /> でないとする。射影曲線 <InlineMath math="V(Y^2 Z - X^3 - X^2 Z) \subset \mathbb{P}^2" /> の特異点をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = Y^2 Z - X^3 - X^2 Z" /> の偏微分は <InlineMath math="F_X = -3 X^2 - 2 X Z" />、<InlineMath math="F_Y = 2 Y Z" />、<InlineMath math="F_Z = Y^2 - X^2" /> である。<InlineMath math="F_Y = 0" /> より <InlineMath math="Y = 0" /> か <InlineMath math="Z = 0" /> である。<InlineMath math="Y = 0" /> なら <InlineMath math="F_Z = 0" /> より <InlineMath math="X = 0" /> で、点 <InlineMath math="(0 : 0 : 1)" /> は <InlineMath math="F = F_X = 0" /> も満たす。<InlineMath math="Z = 0" /> なら <InlineMath math="F_X = 0" /> から <InlineMath math="X = 0" />（標数 <InlineMath math="3" /> でも <InlineMath math="F = -X^3 = 0" /> から <InlineMath math="X = 0" />）で、<InlineMath math="F_Z = Y^2 \neq 0" /> となり解はない。よって特異点は <InlineMath math="(0 : 0 : 1)" /> だけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p>代数閉体 <InlineMath math="k" /> の標数が <InlineMath math="2" /> でないとする。曲面 <InlineMath math="V(x^2 - y^2 z) \subset \mathbb{A}^3" /> の特異点全体を求めよ。</p>
                    <ExerciseSolution>
                        <p>偏微分は <InlineMath math="(2 x, \, -2 y z, \, -y^2)" /> である。すべて <InlineMath math="0" /> になるのは <InlineMath math="x = 0" />、<InlineMath math="y = 0" /> のときである。このとき方程式も満たされる。よって特異点は <InlineMath math="z" /> 軸 <InlineMath math="V(x, y)" /> 全体である。これは曲面の真の閉部分集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p>代数閉体 <InlineMath math="k" /> の標数が <InlineMath math="2" /> でないとする。平面曲線 <InlineMath math="y^2 = x^4 + x^5" /> の原点を、ブローアップを繰り返して非特異にせよ。</p>
                    <ExerciseSolution>
                        <p>座標 <InlineMath math="(x, t)" />（<InlineMath math="y = t x" />）では <InlineMath math="t^2 x^2 = x^4 + x^5" /> なので、固有変換は <InlineMath math="t^2 = x^2 + x^3" /> で、原点に結節点がある。もう一度 <InlineMath math="t = w x" /> とすると <InlineMath math="w^2 = 1 + x" /> で、偏微分 <InlineMath math="(-1, 2 w)" /> は <InlineMath math="0" /> にならないので非特異である。例外直線との交点は <InlineMath math="w = \pm 1" /> の 2 点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p>代数閉体 <InlineMath math="k" /> 上で、<InlineMath math="C = V(y^2 - x^5)" /> の正規化が <InlineMath math="\mathbb{A}^1 \to C" />、<InlineMath math="t \mapsto (t^2, t^5)" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>像は <InlineMath math="C" /> に入り、<InlineMath math="a \neq 0" /> の点 <InlineMath math="(a, b)" /> は <InlineMath math="t = b/a^2" /> の像、<InlineMath math="a = 0" /> の点は <InlineMath math="t = 0" /> の像である。<InlineMath math="k[C]" /> は <InlineMath math="k[x][y]/(y^2 - x^5)" /> で、<InlineMath math="1" />、<InlineMath math="y" /> の <InlineMath math="k[x]" /> 加群なので、<InlineMath math="p(x) + q(x) y \mapsto p(t^2) + q(t^2) t^5" /> は偶奇が分かれて単射である。よって <InlineMath math="k[C] \cong k[t^2, t^5]" /> である。商体は <InlineMath math="t = y/x^2" /> を含むので <InlineMath math="k(t)" /> で、<InlineMath math="t^2 = x" /> より <InlineMath math="t" /> は <InlineMath math="k[C]" /> 上整である。<InlineMath math="k[t]" /> は整閉なので、<InlineMath math="k[C]" /> の整閉包は <InlineMath math="k[t]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>代数閉体 <InlineMath math="k" /> 上のアフィン代数的集合 <InlineMath math="X" /> の点 <InlineMath math="P" /> で、局所環 <InlineMath math="k[X]_{\mathfrak{m}_P}" /> が正則ならば、<InlineMath math="P" /> を通る <InlineMath math="X" /> の既約成分はただ 1 つであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>正則局所環は整域である（4-12 可換環論 の Theorem 8.4-1）。<InlineMath math="X" /> の既約成分は、<InlineMath math="k[X]" /> の極小素イデアル <InlineMath math="\mathfrak{p}" /> に対応し、<InlineMath math="P" /> を通る成分は <InlineMath math="\mathfrak{p} \subset \mathfrak{m}_P" /> となるものである。これらは局所化 <InlineMath math="k[X]_{\mathfrak{m}_P}" /> の極小素イデアルと 1 対 1 に対応する。整域の極小素イデアルは <InlineMath math="0" /> だけなので、そのような <InlineMath math="\mathfrak{p}" /> は 1 つである。<InlineMath math="P" /> を通る成分は少なくとも 1 つあるので、ちょうど 1 つである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p>標数 <InlineMath math="0" /> の代数閉体 <InlineMath math="k" /> 上の定数でない既約多項式 <InlineMath math="f \in k[x_1, \ldots, x_n]" /> について、超曲面 <InlineMath math="V(f)" /> の特異点でない点が存在することを、偏微分の次数を使って証明せよ。ただし非特異点は勾配が <InlineMath math="0" /> でない点である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は定数でないので、ある変数 <InlineMath math="x_i" /> が現れ、標数 <InlineMath math="0" /> より <InlineMath math="g = \partial f/\partial x_i \neq 0" /> である。<InlineMath math="g" /> の全次数は <InlineMath math="f" /> より小さいので、<InlineMath math="f" /> は <InlineMath math="g" /> を割らない。もし <InlineMath math="V(f)" /> の全点で勾配が <InlineMath math="0" /> なら、<InlineMath math="V(f) \subset V(g)" /> である。強形の零点定理と <InlineMath math="(f)" /> が素イデアルであることから <InlineMath math="g \in (f)" /> となり、<InlineMath math="f" /> が <InlineMath math="g" /> を割ることになって矛盾する。よって勾配が <InlineMath math="0" /> でない点がある。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="A" /> を整閉整域、<InlineMath math="G" /> を <InlineMath math="A" /> の自己同型からなる有限群とする。不変部分環 <InlineMath math="A^G = \{ a \in A \mid \sigma a = a \ (\sigma \in G) \}" /> も整閉整域であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^G" /> は整域 <InlineMath math="A" /> の部分環なので整域である。<InlineMath math="z" /> を <InlineMath math="A^G" /> の商体の元で <InlineMath math="A^G" /> 上整とする。<InlineMath math="z = a/b" />（<InlineMath math="a, b \in A^G" />、<InlineMath math="b \neq 0" />）と書ける。<InlineMath math="z" /> は <InlineMath math="A" /> の商体の元で、<InlineMath math="A" /> 上整である。<InlineMath math="A" /> は整閉なので <InlineMath math="z \in A" /> である。<InlineMath math="\sigma \in G" /> に対し <InlineMath math="b z = a" /> に <InlineMath math="\sigma" /> を施すと <InlineMath math="b \sigma z = a" /> なので、<InlineMath math="\sigma z = z" /> である。よって <InlineMath math="z \in A^G" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
