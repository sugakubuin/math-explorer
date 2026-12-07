import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>線形写像の定義を述べよ。また、次の写像 <InlineMath math="\mathbb{R}^2 \to \mathbb{R}^2" /> が線形写像であるかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="f(x, y) = (x + y, 2x)" /></p>
                    <p className="mt-2">(2) <InlineMath math="g(x, y) = (x + 1, y)" /></p>
                    <ExerciseSolution>
                        <p>写像 <InlineMath math="f: V \to W" /> が、すべての <InlineMath math="\boldsymbol{u}, \boldsymbol{v} \in V" /> とスカラー <InlineMath math="c" /> について</p>
                        <BlockMath math="f(\boldsymbol{u} + \boldsymbol{v}) = f(\boldsymbol{u}) + f(\boldsymbol{v}), \qquad f(c\boldsymbol{u}) = cf(\boldsymbol{u})" />
                        <p className="mt-2">をみたすとき、線形写像という（Definition 3.1-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="f(x, y) = \begin{pmatrix} 1 & 1 \\ 2 & 0 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}" /> と行列の積で書けるので、線形写像である（Example 3.1-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="g(0, 0) = (1, 0) \neq (0, 0)" /> である。線形写像は零ベクトルを零ベクトルに移すので（Proposition 3.1-1）、<InlineMath math="g" /> は線形写像ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>線形写像 <InlineMath math="f: V \to W" /> の核と像の定義を述べ、次元定理を述べよ。また、<InlineMath math="f(\boldsymbol{x}) = A\boldsymbol{x}" />、<InlineMath math="A = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \end{pmatrix}" /> で定まる <InlineMath math="f: \mathbb{R}^3 \to \mathbb{R}^2" /> について、これを確かめよ。</p>
                    <ExerciseSolution>
                        <p>核は <InlineMath math="\mathrm{Ker}\,f = \{\boldsymbol{x} \in V \mid f(\boldsymbol{x}) = \boldsymbol{0}\}" />、像は <InlineMath math="\mathrm{Im}\,f = \{f(\boldsymbol{x}) \mid \boldsymbol{x} \in V\}" /> である（Definition 3.2-1、Definition 3.2-2）。<InlineMath math="V" /> が有限次元のとき</p>
                        <BlockMath math="\dim V = \dim \mathrm{Ker}\,f + \dim \mathrm{Im}\,f" />
                        <p className="mt-2">が成り立つ（Theorem 3.3-1）。</p>
                        <p className="mt-2"><InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> は <InlineMath math="x + z = 0" />、<InlineMath math="y + z = 0" /> なので、<InlineMath math="\mathrm{Ker}\,f = \mathrm{Span}\{(-1, -1, 1)\}" /> で次元は <InlineMath math="1" /> である。像は <InlineMath math="A" /> の列 <InlineMath math="(1, 0)" />、<InlineMath math="(0, 1)" />、<InlineMath math="(1, 1)" /> で生成され（Proposition 3.2-3）、最初の 2 本で <InlineMath math="\mathbb{R}^2" /> 全体となるので次元は <InlineMath math="2" /> である。<InlineMath math="3 = 1 + 2" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>線形写像の表現行列の定義を述べよ。また、微分 <InlineMath math="D(p) = p'" /> で定まる線形写像 <InlineMath math="D: \mathbb{R}[x]_{\leq 2} \to \mathbb{R}[x]_{\leq 2}" /> の、基底 <InlineMath math="\{1, x, x^2\}" /> に関する表現行列を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V" /> の基底 <InlineMath math="\{\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n\}" /> と <InlineMath math="W" /> の基底 <InlineMath math="\{\boldsymbol{w}_1, \ldots, \boldsymbol{w}_m\}" /> をとり、<InlineMath math="\displaystyle f(\boldsymbol{v}_j) = \sum_{i=1}^m a_{ij}\boldsymbol{w}_i" /> と展開する。この係数を並べた <InlineMath math="m \times n" /> 行列 <InlineMath math="A = (a_{ij})" /> を、<InlineMath math="f" /> の表現行列という（Definition 3.4-1）。第 <InlineMath math="j" /> 列は <InlineMath math="f(\boldsymbol{v}_j)" /> の座標ベクトルである。</p>
                        <p className="mt-2"><InlineMath math="D(1) = 0" />、<InlineMath math="D(x) = 1" />、<InlineMath math="D(x^2) = 2x" /> なので、各像の座標ベクトルを列に並べて</p>
                        <BlockMath math="\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}" />
                        <p className="mt-2">である（Example 3.4-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 1 & 1 \end{pmatrix}" /> について、<InlineMath math="\mathrm{Ker}(A)" /> と <InlineMath math="\mathrm{Im}(A)" /> の基底をそれぞれ求め、<InlineMath math="\mathrm{rank}\,A + \dim \mathrm{Ker}(A) = 3" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p>第 2 行から第 1 行の 2 倍を引き、第 3 行から第 1 行を引くと</p>
                        <BlockMath math="\begin{pmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ 0 & -1 & -2 \end{pmatrix}" />
                        <p className="mt-2">となる。<InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> は <InlineMath math="x + 2y + 3z = 0" />、<InlineMath math="-y - 2z = 0" /> と同値であり、<InlineMath math="z = t" /> とおくと <InlineMath math="y = -2t" />、<InlineMath math="x = t" /> である。よって <InlineMath math="\mathrm{Ker}(A) = \mathrm{Span}\{(1, -2, 1)^T\}" /> で、次元は <InlineMath math="1" /> である。</p>
                        <p className="mt-2">像は列ベクトルで生成される（Proposition 3.2-3）。第 1 列 <InlineMath math="(1, 2, 1)^T" /> と第 2 列 <InlineMath math="(2, 4, 1)^T" /> は比例しないので線形独立である。第 3 列は <InlineMath math="(3, 6, 1)^T = -(1, 2, 1)^T + 2(2, 4, 1)^T" /> と書ける。よって <InlineMath math="\mathrm{Im}(A)" /> の基底は <InlineMath math="\{(1, 2, 1)^T, (2, 4, 1)^T\}" /> で、<InlineMath math="\mathrm{rank}\,A = 2" /> である。<InlineMath math="2 + 1 = 3" /> が成り立つ（Corollary 3.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>線形写像 <InlineMath math="f: \mathbb{R}[x]_{\leq 2} \to \mathbb{R}^2" /> を <InlineMath math="f(p) = (p(0), p(1))" /> で定める。<InlineMath math="\mathrm{Ker}\,f" /> と <InlineMath math="\mathrm{Im}\,f" /> を求め、<InlineMath math="f" /> が単射か全射かを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p(x) = a + bx + cx^2" /> とすると <InlineMath math="f(p) = (a, a + b + c)" /> である。</p>
                        <p className="mt-2">核：<InlineMath math="a = 0" /> かつ <InlineMath math="a + b + c = 0" /> より <InlineMath math="p(x) = c(x^2 - x)" /> なので、<InlineMath math="\mathrm{Ker}\,f = \mathrm{Span}\{x^2 - x\}" /> で次元は <InlineMath math="1" /> である。</p>
                        <p className="mt-2">像：次元定理（Theorem 3.3-1）より <InlineMath math="\dim \mathrm{Im}\,f = 3 - 1 = 2" /> であり、<InlineMath math="\mathrm{Im}\,f" /> は <InlineMath math="\mathbb{R}^2" /> の 2 次元部分空間なので <InlineMath math="\mathbb{R}^2" /> 全体である（Proposition 2.4-1）。</p>
                        <p className="mt-2">核が <InlineMath math="\{0\}" /> でないので単射ではなく（Proposition 3.2-4）、像が <InlineMath math="\mathbb{R}^2" /> なので全射である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="f(\boldsymbol{x}) = A\boldsymbol{x}" />、<InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> で定まる線形変換 <InlineMath math="f: \mathbb{R}^2 \to \mathbb{R}^2" /> の、基底 <InlineMath math="E' = \{(1, 1), (1, -1)\}" /> に関する表現行列 <InlineMath math="A'" /> を求めよ。また、<InlineMath math="A' = P^{-1}AP" /> を確かめよ。ここで <InlineMath math="P" /> は標準基底から <InlineMath math="E'" /> への基底変換行列である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(1, 1) = (3, 3) = 3(1, 1)" />、<InlineMath math="f(1, -1) = (1, -1) = 1 \cdot (1, -1)" /> なので、Definition 3.4-1 より</p>
                        <BlockMath math="A' = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" /> であり、<InlineMath math="\det P = -2" /> より <InlineMath math="P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" /> である。<InlineMath math="AP = \begin{pmatrix} 3 & 1 \\ 3 & -1 \end{pmatrix}" /> なので</p>
                        <BlockMath math="P^{-1}AP = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3 & 1 \\ 3 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 6 & 0 \\ 0 & 2 \end{pmatrix} = A'" />
                        <p className="mt-2">であり、Theorem 3.5-1 が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>次の 2 つの行列の組が相似であるかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}" />、<InlineMath math="B = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}" /></p>
                    <p className="mt-2">(2) <InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" />、<InlineMath math="B = I" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\det A = 3" />、<InlineMath math="\det B = 4" /> である。相似な行列は行列式が等しいので（Proposition 3.5-1）、<InlineMath math="A" /> と <InlineMath math="B" /> は相似でない。</p>
                        <p className="mt-4">(2) トレースと行列式はともに <InlineMath math="2" /> と <InlineMath math="1" /> で等しい。しかし任意の正則行列 <InlineMath math="P" /> について <InlineMath math="P^{-1}IP = I \neq A" /> なので、<InlineMath math="I" /> と相似な行列は <InlineMath math="I" /> だけである（Definition 3.5-1）。よって相似でない。不変量が一致しても相似とは限らない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="V = \mathbb{R}^3" />、<InlineMath math="W = \{ (x, y, z) \mid x + y + z = 0 \}" /> とする。商ベクトル空間 <InlineMath math="V/W" /> の次元と基底を1組求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\dim W = 2" /> なので、Theorem 3.6-1 より <InlineMath math="\dim V/W = 3 - 2 = 1" /> である。<InlineMath math="\mathbf{e}_1 = (1,0,0)" /> は <InlineMath math="x + y + z = 1 \neq 0" /> より <InlineMath math="W" /> に入らない。よって <InlineMath math="[\mathbf{e}_1] \neq 0" /> であり、<InlineMath math="[\mathbf{e}_1]" /> が <InlineMath math="V/W" /> の基底である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="f: V \to W" /> を単射な線形写像とする。<InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n \in V" /> が線形独立ならば、<InlineMath math="f(\boldsymbol{v}_1), \ldots, f(\boldsymbol{v}_n)" /> も線形独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c_1f(\boldsymbol{v}_1) + \cdots + c_nf(\boldsymbol{v}_n) = \boldsymbol{0}" /> とする。<InlineMath math="f" /> の線形性より</p>
                        <BlockMath math="f(c_1\boldsymbol{v}_1 + \cdots + c_n\boldsymbol{v}_n) = \boldsymbol{0}" />
                        <p className="mt-2">なので、<InlineMath math="c_1\boldsymbol{v}_1 + \cdots + c_n\boldsymbol{v}_n \in \mathrm{Ker}\,f" /> である。<InlineMath math="f" /> は単射なので <InlineMath math="\mathrm{Ker}\,f = \{\boldsymbol{0}\}" /> であり（Proposition 3.2-4）、<InlineMath math="c_1\boldsymbol{v}_1 + \cdots + c_n\boldsymbol{v}_n = \boldsymbol{0}" /> である。<InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_n" /> の線形独立性から <InlineMath math="c_1 = \cdots = c_n = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="f: U \to V" />、<InlineMath math="g: V \to W" /> を有限次元ベクトル空間の間の線形写像とする。次の不等式が成り立つことを示せ。</p>
                    <BlockMath math="\dim \mathrm{Im}(g \circ f) \leq \min\{\dim \mathrm{Im}\,f,\ \dim \mathrm{Im}\,g\}" />
                    <ExerciseSolution>
                        <p><InlineMath math="g \circ f" /> は線形写像である（Proposition 3.1-2）。</p>
                        <p className="mt-2"><InlineMath math="\mathrm{Im}\,g" /> との比較：<InlineMath math="(g \circ f)(\boldsymbol{u}) = g(f(\boldsymbol{u})) \in \mathrm{Im}\,g" /> なので、<InlineMath math="\mathrm{Im}(g \circ f) \subseteq \mathrm{Im}\,g" /> である。部分空間の次元は全体の次元以下なので（Proposition 2.4-1）、<InlineMath math="\dim \mathrm{Im}(g \circ f) \leq \dim \mathrm{Im}\,g" /> である。</p>
                        <p className="mt-2"><InlineMath math="\mathrm{Im}\,f" /> との比較：<InlineMath math="g" /> を <InlineMath math="\mathrm{Im}\,f" /> に制限した線形写像 <InlineMath math="h: \mathrm{Im}\,f \to W" /> を考えると、<InlineMath math="\mathrm{Im}\,h = \{g(f(\boldsymbol{u})) \mid \boldsymbol{u} \in U\} = \mathrm{Im}(g \circ f)" /> である。<InlineMath math="h" /> に次元定理（Theorem 3.3-1）を適用すると</p>
                        <BlockMath math="\dim \mathrm{Im}\,f = \dim \mathrm{Ker}\,h + \dim \mathrm{Im}(g \circ f) \geq \dim \mathrm{Im}(g \circ f)" />
                        <p className="mt-2">である。2 つの不等式を合わせて主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={11}>
                    <p><InlineMath math="A" /> を零行列でない 2 次実正方行列とし、<InlineMath math="A^2 = O" /> とする。このとき <InlineMath math="\mathrm{Im}(A) = \mathrm{Ker}(A)" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Im}(A) \subseteq \mathrm{Ker}(A)" /> を示す。<InlineMath math="\boldsymbol{y} = A\boldsymbol{x} \in \mathrm{Im}(A)" /> ならば <InlineMath math="A\boldsymbol{y} = A^2\boldsymbol{x} = \boldsymbol{0}" /> なので、<InlineMath math="\boldsymbol{y} \in \mathrm{Ker}(A)" /> である。</p>
                        <p className="mt-2">次元を比べる。<InlineMath math="r = \mathrm{rank}\,A = \dim \mathrm{Im}(A)" /> とすると、Corollary 3.3-2 より <InlineMath math="\dim \mathrm{Ker}(A) = 2 - r" /> である。包含関係と Proposition 2.4-1 より <InlineMath math="r \leq 2 - r" />、すなわち <InlineMath math="r \leq 1" /> である。<InlineMath math="A \neq O" /> なので <InlineMath math="r \geq 1" /> であり、<InlineMath math="r = 1" /> である。</p>
                        <p className="mt-2">よって <InlineMath math="\mathrm{Im}(A)" /> は <InlineMath math="1" /> 次元の部分空間 <InlineMath math="\mathrm{Ker}(A)" /> に含まれる <InlineMath math="1" /> 次元の部分空間であり、Proposition 2.4-1 より両者は等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={12}>
                    <p><InlineMath math="U \subset W \subset V" /> を部分空間とする。次の同型を証明せよ。</p>
                    <BlockMath math="(V/U) / (W/U) \cong V/W" />
                    <ExerciseSolution>
                        <p>写像 <InlineMath math="f \colon V/U \to V/W" /> を <InlineMath math="f(v + U) = v + W" /> で定める。<InlineMath math="v - v' \in U" /> ならば <InlineMath math="U \subset W" /> より <InlineMath math="v - v' \in W" /> なので、<InlineMath math="f" /> は well-defined であり、線形である。任意の <InlineMath math="v + W" /> は <InlineMath math="f(v + U)" /> なので全射である。</p>
                        <p><InlineMath math="f(v + U) = 0" /> は <InlineMath math="v \in W" /> と同値なので、<InlineMath math="\mathrm{Ker}\, f = W/U" /> である。Theorem 3.6-2（準同型定理）より <InlineMath math="(V/U)/(W/U) \cong V/W" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
