import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_11_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>有限次元ベクトル空間 <InlineMath math="V, W" /> について、<InlineMath math="V^* \otimes W" /> と <InlineMath math="\mathrm{Hom}(V, W)" /> の間の自然な同型 <InlineMath math="\Phi" /> を、純粋テンソルの行き先で述べよ。また <InlineMath math="V = W = K^2" />（<InlineMath math="W" /> の基底を <InlineMath math="f_1, f_2" /> と書く）のとき、<InlineMath math="\Phi(e^2 \otimes f_1)" /> の表現行列を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi(\varphi \otimes w)(v) = \varphi(v)\, w" /> で定まる線形写像 <InlineMath math="\Phi : V^* \otimes W \to \mathrm{Hom}(V, W)" /> は同型である（Theorem 6.1-1）。</p>
                        <p className="mt-4"><InlineMath math="\Phi(e^2 \otimes f_1)" /> は <InlineMath math="v \mapsto v^2 f_1" /> なので、<InlineMath math="e_1 \mapsto 0" />、<InlineMath math="e_2 \mapsto f_1" /> であり、表現行列は</p>
                        <BlockMath math="E_{12} = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>自己準同型のトレースを、基底を用いずに定義せよ。また <InlineMath math="V = \mathbb{R}^2" /> で <InlineMath math="\varphi = 2e^1 - e^2" />、<InlineMath math="w = (1, 3)" /> とし、<InlineMath math="f(v) = \varphi(v)\, w" /> のトレースを求めよ。</p>
                    <ExerciseSolution>
                        <p>同型 <InlineMath math="\Phi^{-1} : \mathrm{End}(V) \to V^* \otimes V" /> と縮約 <InlineMath math="C(\varphi \otimes v) = \varphi(v)" /> の合成 <InlineMath math="\mathrm{tr} = C \circ \Phi^{-1}" /> をトレースという（Definition 6.2-1）。</p>
                        <p className="mt-4"><InlineMath math="f = \Phi(\varphi \otimes w)" /> なので <InlineMath math="\mathrm{tr} f = \varphi(w) = 2 \cdot 1 - 3 = -1" /> である。検算：<InlineMath math="f(e_1) = 2w = (2, 6)" />、<InlineMath math="f(e_2) = -w = (-1, -3)" /> なので表現行列は <InlineMath math="\begin{pmatrix} 2 & -1 \\ 6 & -3 \end{pmatrix}" /> で、対角和は <InlineMath math="2 - 3 = -1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="(p, q)" /> 型テンソルの縮約 <InlineMath math="C^a_b" /> の定義を、純粋テンソルの行き先で述べよ。また <InlineMath math="T = e_1 \otimes e_1 \otimes e^2 + 3e_2 \otimes e_1 \otimes e^2 \in T^2_1(K^2)" /> について <InlineMath math="C^1_1 T" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C^a_b : T^p_q(V) \to T^{p - 1}_{q - 1}(V)" /> は、純粋テンソル <InlineMath math="v_1 \otimes \cdots \otimes v_p \otimes \varphi^1 \otimes \cdots \otimes \varphi^q" /> を、<InlineMath math="v_a" /> と <InlineMath math="\varphi^b" /> を取り除いた純粋テンソルの <InlineMath math="\varphi^b(v_a)" /> 倍に移す線形写像である（Definition 6.3-1）。</p>
                        <p className="mt-4">第 <InlineMath math="1" /> 反変因子と共変因子をペアリングすると</p>
                        <BlockMath math="\begin{aligned} C^1_1 T &= e^2(e_1)\, e_1 + 3e^2(e_2)\, e_1 \\ &= 0 + 3e_1 = 3e_1 \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>行列 <InlineMath math="M = \begin{pmatrix} 2 & 6 \\ 1 & 3 \end{pmatrix}" /> の表す線形写像 <InlineMath math="K^2 \to K^2" /> を、純粋テンソル <InlineMath math="\varphi \otimes w \in (K^2)^* \otimes K^2" /> に対応する写像として表せ。また行列 <InlineMath math="N = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}" /> の表す写像は純粋テンソルに対応しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M" /> の第 <InlineMath math="2" /> 列は第 <InlineMath math="1" /> 列の <InlineMath math="3" /> 倍なので、<InlineMath math="M = \begin{pmatrix} 2 \\ 1 \end{pmatrix}(1, 3)" /> である。よって <InlineMath math="\varphi = e^1 + 3e^2" />、<InlineMath math="w = 2f_1 + f_2" /> とすると</p>
                        <BlockMath math="\begin{aligned} \Phi(\varphi \otimes w)(v) &= (v^1 + 3v^2)(2, 1) \\ &= (2v^1 + 6v^2,\ v^1 + 3v^2) = Mv \end{aligned}" />
                        <p>である（Theorem 6.1-1）。</p>
                        <p className="mt-4"><InlineMath math="\det N = 4 - 6 = -2 \neq 0" /> なので <InlineMath math="\mathrm{rank}\, N = 2" /> である。Proposition 6.1-1 より、<InlineMath math="N" /> に対応するテンソルを純粋テンソルの和で書くには最低 <InlineMath math="2" /> 項必要であり、純粋テンソルではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="K" /> を標数 <InlineMath math="0" /> の体、<InlineMath math="n \geq 1" /> とする。<InlineMath math="AB - BA = E" />（<InlineMath math="E" /> は単位行列）を満たす <InlineMath math="n" /> 次正方行列 <InlineMath math="A, B" /> は存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>Proposition 6.2-1 (2)（<InlineMath math="V = W = K^n" /> の場合）より <InlineMath math="\mathrm{tr}(AB) = \mathrm{tr}(BA)" /> であり、トレースは線形なので</p>
                        <BlockMath math="\mathrm{tr}(AB - BA) = \mathrm{tr}(AB) - \mathrm{tr}(BA) = 0" />
                        <p>である。一方 Proposition 6.2-1 (3) より <InlineMath math="\mathrm{tr}\, E = n" /> であり、標数 <InlineMath math="0" /> なので <InlineMath math="n \neq 0" /> である。よって <InlineMath math="AB - BA = E" /> は成り立たない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 0 \end{pmatrix}" /> の固有多項式と固有値を求め、固有値の和と積がそれぞれ <InlineMath math="\mathrm{tr}\, A" /> と <InlineMath math="\det A" /> に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>固有多項式は</p>
                        <BlockMath math="\begin{aligned} \det(xE - A) &= (x - 1)x - 6 \\ &= x^2 - x - 6 = (x - 3)(x + 2) \end{aligned}" />
                        <p>なので、固有値は <InlineMath math="3, -2" /> である。和は <InlineMath math="1 = 1 + 0 = \mathrm{tr}\, A" />、積は <InlineMath math="-6 = 1 \cdot 0 - 2 \cdot 3 = \det A" /> であり、Proposition 6.2-2 の通り <InlineMath math="x" /> の係数 <InlineMath math="-1 = -\mathrm{tr}\, A" />、定数項 <InlineMath math="-6 = (-1)^2 \det A" /> になっている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="V = K^2" /> の <InlineMath math="(1, 2)" /> 型テンソル</p>
                    <BlockMath math="\begin{aligned} T &= e_1 \otimes e^1 \otimes e^2 + 2e_2 \otimes e^2 \otimes e^2 \\ &\quad + 5e_1 \otimes e^2 \otimes e^1 \end{aligned}" />
                    <p>について、反変因子を第 <InlineMath math="1" /> 共変因子と縮約した <InlineMath math="C^1_1 T" /> と、第 <InlineMath math="2" /> 共変因子と縮約した <InlineMath math="C^1_2 T" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Definition 6.3-1 より、各項で <InlineMath math="e_i" /> と指定した共変因子をペアリングし、残りの共変因子を残す。</p>
                        <BlockMath math="\begin{aligned} C^1_1 T &= e^1(e_1)\, e^2 + 2e^2(e_2)\, e^2 + 5e^2(e_1)\, e^1 \\ &= e^2 + 2e^2 + 0 = 3e^2, \\ C^1_2 T &= e^2(e_1)\, e^1 + 2e^2(e_2)\, e^2 + 5e^1(e_1)\, e^2 \\ &= 0 + 2e^2 + 5e^2 = 7e^2 \end{aligned}" />
                        <p>である。成分で書くと <InlineMath math="\displaystyle (C^1_1 T)_k = \sum_i T^i{}_{ik}" />、<InlineMath math="\displaystyle (C^1_2 T)_j = \sum_i T^i{}_{ji}" /> であり（Proposition 6.3-1）、縮約する位置によって結果が異なる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="\lambda : M_n(K) \to K" /> を線形写像とし、すべての <InlineMath math="A, B \in M_n(K)" /> について <InlineMath math="\lambda(AB) = \lambda(BA)" /> が成り立つとする。ある <InlineMath math="c \in K" /> により <InlineMath math="\lambda = c \cdot \mathrm{tr}" /> と書けることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>行列単位 <InlineMath math="E_{ij}" /> は <InlineMath math="E_{ij} E_{kl} = \delta_{jk} E_{il}" /> を満たす（Example 6.1-4 と同じ計算）。</p>
                        <p className="mt-4">非対角成分：<InlineMath math="i \neq j" /> のとき <InlineMath math="E_{ij} = E_{ii} E_{ij}" />、<InlineMath math="E_{ij} E_{ii} = 0" /> なので</p>
                        <BlockMath math="\lambda(E_{ij}) = \lambda(E_{ii} E_{ij}) = \lambda(E_{ij} E_{ii}) = \lambda(0) = 0" />
                        <p>である。</p>
                        <p className="mt-4">対角成分：任意の <InlineMath math="i, j" /> について <InlineMath math="E_{ii} = E_{ij} E_{ji}" />、<InlineMath math="E_{jj} = E_{ji} E_{ij}" /> なので <InlineMath math="\lambda(E_{ii}) = \lambda(E_{jj})" /> である。この共通の値を <InlineMath math="c" /> とおく。</p>
                        <p className="mt-4"><InlineMath math="\lambda" /> は線形なので、<InlineMath math="\displaystyle A = \sum_{i, j} a_{ij} E_{ij}" /> について</p>
                        <BlockMath math="\lambda(A) = \sum_{i, j} a_{ij} \lambda(E_{ij}) = c \sum_i a_{ii} = c\, \mathrm{tr}\, A" />
                        <p>である（Theorem 6.2-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="V" /> を <InlineMath math="n" /> 次元ベクトル空間とし、<InlineMath math="p \in \mathrm{End}(V)" /> が <InlineMath math="p \circ p = p" /> を満たすとする。<InlineMath math="\mathrm{tr}\, p = \mathrm{rank}\, p" />（右辺は <InlineMath math="K" /> の元 <InlineMath math="1 + \cdots + 1" /> とみる）であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>まず <InlineMath math="V = \mathrm{Im}\, p \oplus \ker p" /> を示す。任意の <InlineMath math="v" /> は <InlineMath math="v = p(v) + (v - p(v))" /> と書け、<InlineMath math="p(v - p(v)) = p(v) - p(p(v)) = 0" /> なので第 <InlineMath math="2" /> 項は <InlineMath math="\ker p" /> に属する。また <InlineMath math="v = p(w) \in \ker p" /> なら <InlineMath math="v = p(w) = p(p(w)) = p(v) = 0" /> である。</p>
                        <p className="mt-4"><InlineMath math="r = \mathrm{rank}\, p" /> とし、<InlineMath math="\mathrm{Im}\, p" /> の基底 <InlineMath math="e_1, \ldots, e_r" /> と <InlineMath math="\ker p" /> の基底 <InlineMath math="e_{r + 1}, \ldots, e_n" /> を合わせて <InlineMath math="V" /> の基底とする。<InlineMath math="e_i = p(w_i)" />（<InlineMath math="i \leq r" />）なら <InlineMath math="p(e_i) = p(p(w_i)) = e_i" /> であり、<InlineMath math="i > r" /> なら <InlineMath math="p(e_i) = 0" /> である。よってこの基底での表現行列は <InlineMath math="\mathrm{diag}(1, \ldots, 1, 0, \ldots, 0)" />（<InlineMath math="1" /> が <InlineMath math="r" /> 個）であり、Theorem 6.2-1 より</p>
                        <BlockMath math="\mathrm{tr}\, p = \underbrace{1 + \cdots + 1}_{r} = \mathrm{rank}\, p" />
                        <p>である。トレースは基底によらないので、この特別な基底で計算してよい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="V" /> の基底 <InlineMath math="e_i" /> から <InlineMath math="\displaystyle e'_j = \sum_i P^i{}_j e_i" /> へ取り替え、<InlineMath math="Q = P^{-1}" /> とする。<InlineMath math="\varphi \in V^*" />、<InlineMath math="v \in V" />、<InlineMath math="A \in T^1_1(V)" /> の成分が</p>
                    <BlockMath math="\begin{aligned} \varphi'_j &= \sum_i \varphi_i P^i{}_j, \qquad v'^i = \sum_j Q^i{}_j v^j, \\ A'^i{}_j &= \sum_{k, l} Q^i{}_k A^k{}_l P^l{}_j \end{aligned}" />
                    <p>と変わることを用いて、<InlineMath math="\displaystyle \sum_i \varphi_i v^i" /> と <InlineMath math="\displaystyle \sum_{i, j} \varphi_i A^i{}_j v^j" /> がどちらの基底の成分で計算しても同じ値になることを、成分の計算だけで証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="PQ = QP = E" />、すなわち <InlineMath math="\displaystyle \sum_j P^i{}_j Q^j{}_k = \delta^i_k" /> を使う。第 <InlineMath math="1" /> の量について</p>
                        <BlockMath math="\begin{aligned} \sum_j \varphi'_j v'^j &= \sum_j \Bigl(\sum_i \varphi_i P^i{}_j\Bigr)\Bigl(\sum_k Q^j{}_k v^k\Bigr) \\ &= \sum_{i, k} \varphi_i \Bigl(\sum_j P^i{}_j Q^j{}_k\Bigr) v^k \\ &= \sum_{i, k} \varphi_i\, \delta^i_k\, v^k = \sum_i \varphi_i v^i \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4">第 <InlineMath math="2" /> の量について、まず <InlineMath math="A'v'" /> の成分を計算すると</p>
                        <BlockMath math="\begin{aligned} \sum_j A'^i{}_j v'^j &= \sum_{k, l} Q^i{}_k A^k{}_l \sum_j P^l{}_j \sum_m Q^j{}_m v^m \\ &= \sum_{k, l, m} Q^i{}_k A^k{}_l\, \delta^l_m\, v^m \\ &= \sum_k Q^i{}_k \Bigl(\sum_l A^k{}_l v^l\Bigr) \end{aligned}" />
                        <p>となる。すなわち <InlineMath math="\displaystyle w^k = \sum_l A^k{}_l v^l" /> とおくと、<InlineMath math="A'v'" /> の成分はベクトル <InlineMath math="w" /> の新しい成分 <InlineMath math="w'^i" /> の変換則に従う。第 <InlineMath math="1" /> の量の結果を <InlineMath math="\varphi" /> と <InlineMath math="w" /> に適用して</p>
                        <BlockMath math="\begin{aligned} \sum_{i, j} \varphi'_i A'^i{}_j v'^j &= \sum_i \varphi'_i w'^i = \sum_k \varphi_k w^k \\ &= \sum_{k, l} \varphi_k A^k{}_l v^l \end{aligned}" />
                        <p>を得る。これは Proposition 6.3-2 を成分の計算で確かめたものである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
