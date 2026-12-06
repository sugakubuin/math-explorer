import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_11_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>写像 <InlineMath math="B : U \times V \to W" /> が双線形であることの定義を述べよ。また <InlineMath math="\mathbb{R}^2 \times \mathbb{R}^2" /> 上の</p>
                    <BlockMath math="B(x, y) = x_1 y_2 + 3x_2 y_1" />
                    <p>が双線形形式であることを確かめ、<InlineMath math="B(x, y) = x^{\mathsf{T}} A y" /> となる行列 <InlineMath math="A" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>各変数について、他の変数を固定するごとに線形であるとき、<InlineMath math="B" /> は双線形であるという（Definition 2.1-1）。</p>
                        <p className="mt-4"><InlineMath math="y" /> を固定すると <InlineMath math="B(x, y) = y_2 x_1 + 3y_1 x_2" /> は <InlineMath math="x" /> の一次式で線形であり、<InlineMath math="x" /> を固定しても同様に <InlineMath math="y" /> について線形である。Proposition 2.1-1 より <InlineMath math="a_{ij} = B(e_i, e_j)" /> とおけばよく、<InlineMath math="a_{11} = 0" />、<InlineMath math="a_{12} = 1" />、<InlineMath math="a_{21} = 3" />、<InlineMath math="a_{22} = 0" /> なので</p>
                        <BlockMath math="A = \begin{pmatrix} 0 & 1 \\ 3 & 0 \end{pmatrix}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>ベクトル空間 <InlineMath math="V, W" /> のテンソル積を、普遍性によって定義せよ。また、純粋テンソルとは何かを述べよ。</p>
                    <ExerciseSolution>
                        <p>ベクトル空間 <InlineMath math="T" /> と双線形写像 <InlineMath math="\otimes : V \times W \to T" /> の組で、次の性質をもつものを <InlineMath math="V" /> と <InlineMath math="W" /> のテンソル積といい、<InlineMath math="T = V \otimes W" /> と書く（Definition 2.2-1）：任意のベクトル空間 <InlineMath math="U" /> と双線形写像 <InlineMath math="f : V \times W \to U" /> に対し、<InlineMath math="f = \tilde{f} \circ \otimes" /> を満たす線形写像 <InlineMath math="\tilde{f} : T \to U" /> がただ一つ存在する。</p>
                        <p className="mt-4"><InlineMath math="\otimes(v, w) = v \otimes w" /> の形の元を純粋テンソル（分解可能テンソル）という。テンソル積は同型を除いて一意である（Theorem 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>縮約 <InlineMath math="C : V^* \otimes V \to K" /> の定義を述べよ。また <InlineMath math="V = \mathbb{R}^2" /> で <InlineMath math="C\bigl((e^1 + 2e^2) \otimes (3e_1 - e_2)\bigr)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>自然なペアリング <InlineMath math="(\varphi, v) \mapsto \varphi(v)" /> は双線形なので、普遍性により <InlineMath math="C(\varphi \otimes v) = \varphi(v)" /> を満たす線形形式 <InlineMath math="C" /> がただ一つ定まる。これを縮約という（Definition 2.4-2）。</p>
                        <p className="mt-4">定義より</p>
                        <BlockMath math="\begin{aligned} C\bigl((e^1 + 2e^2) \otimes (3e_1 - e_2)\bigr) &= (e^1 + 2e^2)(3e_1 - e_2) \\ &= 3 - 2 = 1 \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="K^2 \otimes K^2" /> において、<InlineMath math="(e_1 + 2e_2) \otimes (3f_1 - f_2)" /> を基底 <InlineMath math="e_i \otimes f_j" /> で展開せよ。また、係数を <InlineMath math="(i, j)" /> 成分とする行列が <InlineMath math="xy^{\mathsf{T}}" />（<InlineMath math="x = (1, 2)^{\mathsf{T}}" />、<InlineMath math="y = (3, -1)^{\mathsf{T}}" />）に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>テンソル積の双線形性で展開すると</p>
                        <BlockMath math="\begin{aligned} &(e_1 + 2e_2) \otimes (3f_1 - f_2) \\ &\quad = 3e_1 \otimes f_1 - e_1 \otimes f_2 \\ &\qquad + 6e_2 \otimes f_1 - 2e_2 \otimes f_2 \end{aligned}" />
                        <p>である（Theorem 2.3-2 より <InlineMath math="e_i \otimes f_j" /> は基底なので、この展開は一意）。係数の行列は</p>
                        <BlockMath math="\begin{pmatrix} 3 & -1 \\ 6 & -2 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix} (3, -1) = xy^{\mathsf{T}}" />
                        <p>であり、Proposition 2.2-1 の同一視 <InlineMath math="x \otimes y = xy^{\mathsf{T}}" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="K^2 \otimes K^2" /> の元</p>
                    <BlockMath math="\begin{aligned} S &= e_1 \otimes f_1 + 2e_1 \otimes f_2 \\ &\quad + 3e_2 \otimes f_1 + 6e_2 \otimes f_2, \\ T &= e_1 \otimes f_1 + e_1 \otimes f_2 \\ &\quad + e_2 \otimes f_1 + 2e_2 \otimes f_2 \end{aligned}" />
                    <p>のそれぞれについて、純粋テンソル <InlineMath math="v \otimes w" /> で表せるかどうかを判定し、表せる場合は <InlineMath math="v, w" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle v = \sum_i v_i e_i" />、<InlineMath math="\displaystyle w = \sum_j w_j f_j" /> とすると <InlineMath math="\displaystyle v \otimes w = \sum_{i, j} v_i w_j\, e_i \otimes f_j" /> であり、係数の行列 <InlineMath math="(v_i w_j)" /> は階数 <InlineMath math="1" /> 以下である（Example 2.2-2）。</p>
                        <p className="mt-4"><InlineMath math="S" /> の係数の行列は <InlineMath math="\begin{pmatrix} 1 & 2 \\ 3 & 6 \end{pmatrix} = \begin{pmatrix} 1 \\ 3 \end{pmatrix}(1, 2)" /> なので</p>
                        <BlockMath math="S = (e_1 + 3e_2) \otimes (f_1 + 2f_2)" />
                        <p>と純粋テンソルで表せる（展開すると確かに <InlineMath math="S" /> になる）。</p>
                        <p className="mt-4"><InlineMath math="T" /> の係数の行列 <InlineMath math="\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}" /> は行列式 <InlineMath math="2 - 1 = 1 \neq 0" /> で階数 <InlineMath math="2" /> である。<InlineMath math="T = v \otimes w" /> なら、基底 <InlineMath math="e_i \otimes f_j" /> での係数の一意性（Theorem 2.3-2）から係数の行列は <InlineMath math="(v_i w_j)" /> に等しく、その行列式 <InlineMath math="v_1 w_1 v_2 w_2 - v_1 w_2 v_2 w_1 = 0" /> に矛盾する。よって <InlineMath math="T" /> は純粋テンソルではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>線形写像 <InlineMath math="f, g : K^2 \to K^2" /> の標準基底に関する表現行列を</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}" />
                    <p>とする（<InlineMath math="f" /> の定義域の基底を <InlineMath math="e_1, e_2" />、<InlineMath math="g" /> の定義域の基底を <InlineMath math="f_1, f_2" /> と書く）。<InlineMath math="(f \otimes g)(v \otimes w) = f(v) \otimes g(w)" /> で定まる <InlineMath math="f \otimes g" /> について、<InlineMath math="(f \otimes g)(e_1 \otimes f_2 + e_2 \otimes f_1)" /> を基底 <InlineMath math="e_i \otimes f_j" /> で展開し、結果をクロネッカー積 <InlineMath math="A \otimes B" /> による計算と比べよ。基底は <InlineMath math="e_1 \otimes f_1, e_1 \otimes f_2, e_2 \otimes f_1, e_2 \otimes f_2" /> の順に並べる。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(e_1) = e_1" />、<InlineMath math="f(e_2) = e_1 + 2e_2" />、<InlineMath math="g(f_1) = f_1 + 3f_2" />、<InlineMath math="g(f_2) = f_2" /> である。Definition 2.3-3 より</p>
                        <BlockMath math="\begin{aligned} (f \otimes g)(e_1 \otimes f_2) &= e_1 \otimes f_2, \\ (f \otimes g)(e_2 \otimes f_1) &= (e_1 + 2e_2) \otimes (f_1 + 3f_2) \end{aligned}" />
                        <p>であり、後者を展開して加えると</p>
                        <BlockMath math="\begin{aligned} &(f \otimes g)(e_1 \otimes f_2 + e_2 \otimes f_1) \\ &\quad = e_1 \otimes f_1 + 4e_1 \otimes f_2 \\ &\qquad + 2e_2 \otimes f_1 + 6e_2 \otimes f_2 \end{aligned}" />
                        <p>となる。一方、クロネッカー積（Example 2.3-5）は</p>
                        <BlockMath math="A \otimes B = \begin{pmatrix} B & B \\ 0 & 2B \end{pmatrix} = \begin{pmatrix} 1 & 0 & 1 & 0 \\ 3 & 1 & 3 & 1 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 6 & 2 \end{pmatrix}" />
                        <p>で、ベクトル <InlineMath math="(0, 1, 1, 0)^{\mathsf{T}}" /> に掛けると第 <InlineMath math="2" /> 列と第 <InlineMath math="3" /> 列の和 <InlineMath math="(1, 4, 2, 6)^{\mathsf{T}}" /> となり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="\mathbb{R}^2" /> 上の双線形形式 <InlineMath math="g" /> の行列を <InlineMath math="g = \begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}" />（<InlineMath math="g_{ij} = g(e_i, e_j)" />）とする。<InlineMath math="v = (1, -1)" /> について <InlineMath math="v^\flat = g(v, \cdot) \in (\mathbb{R}^2)^*" /> の成分を求めよ。さらに、逆行列 <InlineMath math="(g^{ij})" /> を用いて添字を上げると <InlineMath math="v" /> に戻ることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>Definition 2.4-3 より <InlineMath math="v^\flat" /> の成分は <InlineMath math="\displaystyle v_j = v^\flat(e_j) = \sum_i v^i g_{ij}" /> である。</p>
                        <BlockMath math="\begin{aligned} v_1 &= 1 \cdot 1 + (-1) \cdot 2 = -1, \\ v_2 &= 1 \cdot 2 + (-1) \cdot 5 = -3 \end{aligned}" />
                        <p>なので <InlineMath math="v^\flat = -e^1 - 3e^2" /> である。<InlineMath math="\det g = 5 - 4 = 1" /> なので <InlineMath math="g" /> は非退化で、<InlineMath math="(g^{ij}) = \begin{pmatrix} 5 & -2 \\ -2 & 1 \end{pmatrix}" /> である。Proposition 2.4-3 の <InlineMath math="\displaystyle v^i = \sum_j g^{ij} v_j" /> より</p>
                        <BlockMath math="\begin{aligned} v^1 &= 5 \cdot (-1) + (-2) \cdot (-3) = 1, \\ v^2 &= (-2) \cdot (-1) + 1 \cdot (-3) = -1 \end{aligned}" />
                        <p>となり、<InlineMath math="v = (1, -1)" /> に戻る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="v, v' \in V" />、<InlineMath math="w, w' \in W" /> が <InlineMath math="v \otimes w = v' \otimes w' \neq 0" /> を満たすとする。ある <InlineMath math="c \neq 0" /> により <InlineMath math="v' = cv" />、<InlineMath math="w' = c^{-1} w" /> と書けることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v \otimes w \neq 0" /> なので、Proposition 2.3-2 より <InlineMath math="v, w, v', w'" /> はいずれも <InlineMath math="0" /> でない。</p>
                        <p className="mt-4"><InlineMath math="v" /> と <InlineMath math="v'" /> が一次独立であると仮定する。交換の同型 <InlineMath math="V \otimes W \cong W \otimes V" />（Proposition 2.3-3 (1)）で <InlineMath math="v \otimes w - v' \otimes w' = 0" /> を移すと</p>
                        <BlockMath math="w \otimes v + (-w') \otimes v' = 0" />
                        <p>であり、第 <InlineMath math="2" /> 因子 <InlineMath math="v, v'" /> が一次独立なので、Proposition 2.3-2 より <InlineMath math="w = w' = 0" /> となり矛盾する。よって <InlineMath math="v, v'" /> は一次従属で、<InlineMath math="v \neq 0" /> より <InlineMath math="v' = cv" /> と書ける。<InlineMath math="v' \neq 0" /> なので <InlineMath math="c \neq 0" /> である。</p>
                        <p className="mt-4">このとき <InlineMath math="v \otimes w = cv \otimes w' = v \otimes cw'" /> なので <InlineMath math="v \otimes (w - cw') = 0" /> であり、<InlineMath math="v \neq 0" /> と Proposition 2.3-2 より <InlineMath math="w = cw'" />、すなわち <InlineMath math="w' = c^{-1} w" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="V, W, V', W'" /> を有限次元ベクトル空間とし、線形写像 <InlineMath math="f : V \to V'" />、<InlineMath math="g : W \to W'" /> がともに単射であるとする。<InlineMath math="(f \otimes g)(v \otimes w) = f(v) \otimes g(w)" /> で定まる線形写像 <InlineMath math="f \otimes g : V \otimes W \to V' \otimes W'" /> も単射であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V" /> の基底 <InlineMath math="e_1, \ldots, e_m" /> と <InlineMath math="W" /> の基底 <InlineMath math="f_1, \ldots, f_n" /> をとる。<InlineMath math="f" /> は単射なので <InlineMath math="f(e_1), \ldots, f(e_m)" /> は一次独立であり、これを <InlineMath math="V'" /> の基底 <InlineMath math="f(e_1), \ldots, f(e_m), e'_{m + 1}, \ldots" /> に延長できる。同様に <InlineMath math="g(f_1), \ldots, g(f_n)" /> を <InlineMath math="W'" /> の基底に延長する。</p>
                        <p className="mt-4">Theorem 2.3-2 より、延長した基底どうしのテンソル積全体は <InlineMath math="V' \otimes W'" /> の基底であり、特にその一部である <InlineMath math="f(e_i) \otimes g(f_j)" />（<InlineMath math="1 \leq i \leq m" />、<InlineMath math="1 \leq j \leq n" />）は一次独立である。</p>
                        <p className="mt-4">再び Theorem 2.3-2 より <InlineMath math="e_i \otimes f_j" /> は <InlineMath math="V \otimes W" /> の基底で、<InlineMath math="f \otimes g" /> はこれを一次独立な <InlineMath math="f(e_i) \otimes g(f_j)" /> に移す（Definition 2.3-3）。基底を一次独立な元に移す線形写像は単射なので、<InlineMath math="f \otimes g" /> は単射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="V" /> を基底 <InlineMath math="e_1, \ldots, e_n" /> をもつベクトル空間、<InlineMath math="g" /> を <InlineMath math="V" /> 上の双線形形式とし、<InlineMath math="G = (g(e_i, e_j))" /> とする。次の (a)〜(c) が同値であることを証明せよ。</p>
                    <p className="mt-2">(a) すべての <InlineMath math="w" /> で <InlineMath math="g(v, w) = 0" /> ならば <InlineMath math="v = 0" />（<InlineMath math="g" /> は非退化）。</p>
                    <p className="mt-2">(b) <InlineMath math="G" /> は正則である。</p>
                    <p className="mt-2">(c) すべての <InlineMath math="v" /> で <InlineMath math="g(v, w) = 0" /> ならば <InlineMath math="w = 0" />。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v, w" /> の成分を並べた列ベクトルを <InlineMath math="x, y" /> とすると、双線形性より <InlineMath math="g(v, w) = x^{\mathsf{T}} G y" /> である（Proposition 2.1-1 と同じ計算）。</p>
                        <p className="mt-4">(a) <InlineMath math="iff" /> (b)：<InlineMath math="g(v, w) = (G^{\mathsf{T}} x)^{\mathsf{T}} y" /> なので、すべての <InlineMath math="y" /> で <InlineMath math="g(v, w) = 0" /> となることは <InlineMath math="G^{\mathsf{T}} x = 0" /> と同値である（<InlineMath math="y" /> に標準基底を代入する）。よって (a) は「<InlineMath math="G^{\mathsf{T}} x = 0 \Rightarrow x = 0" />」、すなわち <InlineMath math="G^{\mathsf{T}}" /> が正則であることと同値で、これは <InlineMath math="\det G^{\mathsf{T}} = \det G \neq 0" />、すなわち (b) と同値である。</p>
                        <p className="mt-4">(c) <InlineMath math="iff" /> (b)：同様に、すべての <InlineMath math="x" /> で <InlineMath math="x^{\mathsf{T}} G y = 0" /> となることは <InlineMath math="Gy = 0" /> と同値なので、(c) は「<InlineMath math="Gy = 0 \Rightarrow y = 0" />」、すなわち <InlineMath math="G" /> が正則であることと同値である。</p>
                        <p className="mt-4">特に、非退化性の定義（Definition 2.4-3）は左右どちらの変数で述べても同じ条件になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
