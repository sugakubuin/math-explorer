import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_11_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="k" /> 重線形写像 <InlineMath math="f : V^k \to U" /> が交代的であることの定義を述べよ。また <InlineMath math="\Lambda^3 K^3" /> で、<InlineMath math="e_3 \wedge e_1 \wedge e_2" /> と <InlineMath math="e_2 \wedge e_1 \wedge e_3" /> を <InlineMath math="e_1 \wedge e_2 \wedge e_3" /> の定数倍で表せ。</p>
                    <ExerciseSolution>
                        <p>ある <InlineMath math="i \neq j" /> について <InlineMath math="v_i = v_j" /> ならば <InlineMath math="f(v_1, \ldots, v_k) = 0" /> となるとき、<InlineMath math="f" /> は交代的であるという（Definition 4.1-1）。</p>
                        <p className="mt-4">Proposition 4.1-2 より、因子を置換 <InlineMath math="\sigma" /> で並べ替えると <InlineMath math="\mathrm{sgn}(\sigma)" /> 倍になる。<InlineMath math="(e_3, e_1, e_2)" /> から <InlineMath math="(e_1, e_2, e_3)" /> へは隣り合う因子の入れ替え <InlineMath math="2" /> 回で移る（<InlineMath math="e_3" /> を右へ <InlineMath math="2" /> つ移す）ので</p>
                        <BlockMath math="e_3 \wedge e_1 \wedge e_2 = (-1)^2\, e_1 \wedge e_2 \wedge e_3 = e_1 \wedge e_2 \wedge e_3" />
                        <p>であり、<InlineMath math="e_2 \wedge e_1 \wedge e_3" /> は <InlineMath math="1" /> 回の入れ替えなので <InlineMath math="-e_1 \wedge e_2 \wedge e_3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="\dim V = n" /> のとき <InlineMath math="\dim \Lambda^k V" /> を答えよ。また <InlineMath math="\Lambda^2 K^4" /> の基底を一つ書き下せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 4.2-1 より <InlineMath math="\dim \Lambda^k V = \binom{n}{k}" />（<InlineMath math="k > n" /> では <InlineMath math="0" />）である。基底は増加列 <InlineMath math="i_1 < \cdots < i_k" /> に対する <InlineMath math="e_{i_1} \wedge \cdots \wedge e_{i_k}" /> で与えられるので、<InlineMath math="\Lambda^2 K^4" /> の基底として</p>
                        <BlockMath math="\begin{aligned} &e_1 \wedge e_2,\ e_1 \wedge e_3,\ e_1 \wedge e_4, \\ &e_2 \wedge e_3,\ e_2 \wedge e_4,\ e_3 \wedge e_4 \end{aligned}" />
                        <p>の <InlineMath math="\binom{4}{2} = 6" /> 個がとれる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="n" /> 次元空間 <InlineMath math="V" /> の線形変換 <InlineMath math="f" /> の行列式を、<InlineMath math="n" /> 次外積空間を用いて定義せよ。また <InlineMath math="f(e_1) = 3e_1 + e_2" />、<InlineMath math="f(e_2) = 2e_1 + 4e_2" /> で定まる <InlineMath math="f : K^2 \to K^2" /> の行列式を、ウェッジ積を計算して求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Lambda^n V" /> は <InlineMath math="1" /> 次元なので、誘導写像 <InlineMath math="\Lambda^n f" /> はスカラー倍写像であり、その倍率を <InlineMath math="\det f" /> と定める。すなわち <InlineMath math="f(e_1) \wedge \cdots \wedge f(e_n) = \det f \cdot e_1 \wedge \cdots \wedge e_n" /> である（Definition 4.3-2）。</p>
                        <p className="mt-4"><InlineMath math="e_1 \wedge e_1 = e_2 \wedge e_2 = 0" />、<InlineMath math="e_2 \wedge e_1 = -e_1 \wedge e_2" /> より</p>
                        <BlockMath math="\begin{aligned} (3e_1 + e_2) \wedge (2e_1 + 4e_2) &= 12\, e_1 \wedge e_2 + 2\, e_2 \wedge e_1 \\ &= 10\, e_1 \wedge e_2 \end{aligned}" />
                        <p>なので <InlineMath math="\det f = 10" /> である（<InlineMath math="3 \cdot 4 - 2 \cdot 1 = 10" /> と一致）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\Lambda^3 K^3" /> において</p>
                    <BlockMath math="(e_1 + 2e_2) \wedge (e_2 + e_3) \wedge (e_1 + e_3)" />
                    <p>を <InlineMath math="e_1 \wedge e_2 \wedge e_3" /> の定数倍で表し、その定数が <InlineMath math="3" /> つのベクトルを列に並べた行列の行列式に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>まず <InlineMath math="e_2 \wedge e_2 = 0" /> より</p>
                        <BlockMath math="\begin{aligned} (e_1 + 2e_2) \wedge (e_2 + e_3) &= e_1 \wedge e_2 + e_1 \wedge e_3 \\ &\quad + 2e_2 \wedge e_3 \end{aligned}" />
                        <p>である。これに <InlineMath math="e_1 + e_3" /> を掛けると、同じ因子を含む項は <InlineMath math="0" /> なので、残るのは <InlineMath math="e_1 \wedge e_2 \wedge e_3" /> と <InlineMath math="2e_2 \wedge e_3 \wedge e_1" /> だけである。<InlineMath math="e_2 \wedge e_3 \wedge e_1 = e_1 \wedge e_2 \wedge e_3" />（巡回置換、符号 <InlineMath math="+1" />）なので、結果は <InlineMath math="3\, e_1 \wedge e_2 \wedge e_3" /> である。</p>
                        <p className="mt-4">一方、第 <InlineMath math="1" /> 行で展開すると</p>
                        <BlockMath math="\det \begin{pmatrix} 1 & 0 & 1 \\ 2 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} = 1 \cdot 1 - 0 + 1 \cdot 2 = 3" />
                        <p>であり、一致する（Definition 4.3-2、Theorem 4.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="f : K^3 \to K^3" /> の標準基底に関する表現行列を</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}" />
                    <p>とする。<InlineMath math="\Lambda^2 f(e_1 \wedge e_2)" /> を、ウェッジ積の直接計算と <InlineMath math="2" /> 次小行列式の両方で求めよ。</p>
                    <ExerciseSolution>
                        <p>直接計算：<InlineMath math="f(e_1) = e_1 + e_3" />、<InlineMath math="f(e_2) = e_2" /> なので（Definition 4.3-1）</p>
                        <BlockMath math="\begin{aligned} \Lambda^2 f(e_1 \wedge e_2) &= (e_1 + e_3) \wedge e_2 \\ &= e_1 \wedge e_2 - e_2 \wedge e_3 \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4">小行列式：Proposition 4.3-2 より、<InlineMath math="e_I" /> の係数は <InlineMath math="A" /> の行 <InlineMath math="I" />・列 <InlineMath math="\{1, 2\}" /> の小行列式である。</p>
                        <BlockMath math="\begin{aligned} I = \{1, 2\} &: \det \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = 1, \\ I = \{1, 3\} &: \det \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix} = 0, \\ I = \{2, 3\} &: \det \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = -1 \end{aligned}" />
                        <p>となり、直接計算と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>行列</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 0 & 1 \end{pmatrix}" />
                    <p>の階数を、小行列式を用いて求めよ。（Corollary 4.3-1）</p>
                    <ExerciseSolution>
                        <p>Corollary 4.3-1 より、階数は <InlineMath math="0" /> でない小行列式の最大次数である。<InlineMath math="3" /> 次の小行列式は <InlineMath math="\det A" /> だけで、第 <InlineMath math="1" /> 行で展開すると</p>
                        <BlockMath math="\begin{aligned} \det A &= 1(4 - 0) - 2(2 - 6) + 3(0 - 4) \\ &= 4 + 8 - 12 = 0 \end{aligned}" />
                        <p>である。一方、第 <InlineMath math="1, 3" /> 行・第 <InlineMath math="1, 2" /> 列の <InlineMath math="2" /> 次小行列式は</p>
                        <BlockMath math="\det \begin{pmatrix} 1 & 2 \\ 1 & 0 \end{pmatrix} = -2 \neq 0" />
                        <p>なので、<InlineMath math="\mathrm{rank}\, A = 2" /> である。第 <InlineMath math="2" /> 行が第 <InlineMath math="1" /> 行の <InlineMath math="2" /> 倍であることとも整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}^3" />、<InlineMath math="f(x, y) = (x + y, x - y, 2x)" /> とする。プルバック <InlineMath math="f^*(e^1 \wedge e^2)" />、<InlineMath math="f^*(e^1 \wedge e^3)" />、<InlineMath math="f^*(e^2 \wedge e^3)" /> を <InlineMath math="e^1 \wedge e^2" /> の定数倍で表せ。また、<InlineMath math="f^*(e^1 \wedge e^2)" /> の値を <InlineMath math="(f^*\omega)(e_1, e_2) = \omega(f(e_1), f(e_2))" /> で検算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^*e^i = e^i \circ f" /> より <InlineMath math="f^*e^1 = e^1 + e^2" />、<InlineMath math="f^*e^2 = e^1 - e^2" />、<InlineMath math="f^*e^3 = 2e^1" /> である。Definition 4.4-2 より</p>
                        <BlockMath math="\begin{aligned} f^*(e^1 \wedge e^2) &= (e^1 + e^2) \wedge (e^1 - e^2) = -2\, e^1 \wedge e^2, \\ f^*(e^1 \wedge e^3) &= (e^1 + e^2) \wedge 2e^1 = -2\, e^1 \wedge e^2, \\ f^*(e^2 \wedge e^3) &= (e^1 - e^2) \wedge 2e^1 = 2\, e^1 \wedge e^2 \end{aligned}" />
                        <p>である（<InlineMath math="e^2 \wedge e^1 = -e^1 \wedge e^2" /> を使った）。</p>
                        <p className="mt-4">検算：<InlineMath math="f(e_1) = (1, 1, 2)" />、<InlineMath math="f(e_2) = (1, -1, 0)" /> なので、Theorem 4.4-1 と Proposition 4.4-1 より</p>
                        <BlockMath math="(e^1 \wedge e^2)(f(e_1), f(e_2)) = 1 \cdot (-1) - 1 \cdot 1 = -2" />
                        <p>であり、<InlineMath math="(-2\, e^1 \wedge e^2)(e_1, e_2) = -2" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={8}>
                    <p>4次の交代行列で、<InlineMath math="a_{12} = 2" />、<InlineMath math="a_{13} = 1" />、<InlineMath math="a_{14} = 0" />、<InlineMath math="a_{23} = 1" />、<InlineMath math="a_{24} = 3" />、<InlineMath math="a_{34} = 1" /> であるもののパフィアンと行列式を求めよ。</p>
                    <ExerciseSolution>
                        <p>4次のパフィアンの公式（Example 4.5-1）より、次を得る。</p>
                        <BlockMath math="\mathrm{Pf}(A) = 2 \cdot 1 - 1 \cdot 3 + 0 \cdot 1 = -1" />
                        <p>Theorem 4.5-2 より <InlineMath math="\det A = (-1)^2 = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="V" /> を有限次元ベクトル空間とする。<InlineMath math="v_1, \ldots, v_k \in V" /> が一次独立であるための必要十分条件は <InlineMath math="v_1 \wedge \cdots \wedge v_k \neq 0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v_1, \ldots, v_k" /> が一次従属なら、<InlineMath math="v_1 \wedge \cdots \wedge v_k = 0" /> である（Proposition 4.1-2 (3)）。対偶をとれば、<InlineMath math="v_1 \wedge \cdots \wedge v_k \neq 0" /> なら一次独立である。</p>
                        <p className="mt-4">逆に一次独立なら、<InlineMath math="v_1, \ldots, v_k" /> を <InlineMath math="V" /> の基底 <InlineMath math="v_1, \ldots, v_n" /> に延長できる。この基底に Theorem 4.2-1 を適用すると、増加列 <InlineMath math="(1, 2, \ldots, k)" /> に対応する <InlineMath math="v_1 \wedge \cdots \wedge v_k" /> は <InlineMath math="\Lambda^k V" /> の基底の元であり、<InlineMath math="0" /> でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="V" /> を有限次元ベクトル空間、<InlineMath math="v \in V" /> を <InlineMath math="0" /> でないベクトル、<InlineMath math="\omega \in \Lambda^2 V" /> とする。<InlineMath math="v \wedge \omega = 0" /> であるための必要十分条件は、ある <InlineMath math="w \in V" /> により <InlineMath math="\omega = v \wedge w" /> と書けることであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega = v \wedge w" /> なら、<InlineMath math="v \wedge \omega = v \wedge v \wedge w" /> は等しい因子を含むので <InlineMath math="0" /> である（Proposition 4.1-2）。</p>
                        <p className="mt-4">逆を示す。<InlineMath math="e_1 = v" /> として <InlineMath math="V" /> の基底 <InlineMath math="e_1, \ldots, e_n" /> をとる（<InlineMath math="n = 1" /> なら <InlineMath math="\Lambda^2 V = 0" /> で <InlineMath math="\omega = 0 = v \wedge 0" />）。Theorem 4.2-1 より <InlineMath math="\displaystyle \omega = \sum_{i < j} c_{ij}\, e_i \wedge e_j" /> と書ける。<InlineMath math="e_1 \wedge e_1 \wedge e_j = 0" /> なので</p>
                        <BlockMath math="v \wedge \omega = \sum_{1 < i < j} c_{ij}\, e_1 \wedge e_i \wedge e_j" />
                        <p>である。右辺の <InlineMath math="e_1 \wedge e_i \wedge e_j" />（<InlineMath math="1 < i < j" />）は <InlineMath math="\Lambda^3 V" /> の相異なる基底の元なので（Theorem 4.2-1）、<InlineMath math="v \wedge \omega = 0" /> から <InlineMath math="c_{ij} = 0" />（<InlineMath math="1 < i < j" />）を得る。よって</p>
                        <BlockMath math="\omega = \sum_{j > 1} c_{1j}\, e_1 \wedge e_j = v \wedge \Bigl(\sum_{j > 1} c_{1j} e_j\Bigr)" />
                        <p>であり、<InlineMath math="\displaystyle w = \sum_{j > 1} c_{1j} e_j" /> とおけばよい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={11}>
                    <p><InlineMath math="A" /> を <InlineMath math="m" /> 次正方行列、<InlineMath math="B" /> を <InlineMath math="(n - m)" /> 次正方行列、<InlineMath math="C" /> を <InlineMath math="m \times (n - m)" /> 行列とするとき、</p>
                    <BlockMath math="\det \begin{pmatrix} A & C \\ O & B \end{pmatrix} = \det A \cdot \det B" />
                    <p>が成り立つことを、外積を用いて証明せよ。</p>
                    <ExerciseSolution>
                        <p>左辺の行列を <InlineMath math="M" /> とし、<InlineMath math="f(x) = Mx" /> とする。<InlineMath math="K^n" /> の標準基底 <InlineMath math="e_1, \ldots, e_n" /> について <InlineMath math="U = \langle e_1, \ldots, e_m \rangle" /> とおく。<InlineMath math="M" /> の形から</p>
                        <BlockMath math="\begin{aligned} f(e_j) &= \sum_{i \leq m} a_{ij} e_i \quad (j \leq m), \\ f(e_{m + l}) &= u_l + \sum_{k} b_{kl}\, e_{m + k} \quad (u_l \in U) \end{aligned}" />
                        <p>である。まず <InlineMath math="f(e_1), \ldots, f(e_m)" /> は <InlineMath math="U" /> の元で、<InlineMath math="U" /> 上の写像としての表現行列は <InlineMath math="A" /> なので、Definition 4.3-2 を <InlineMath math="U" /> に適用して</p>
                        <BlockMath math="f(e_1) \wedge \cdots \wedge f(e_m) = \det A \cdot e_1 \wedge \cdots \wedge e_m" />
                        <p>である（<InlineMath math="\Lambda^m U \to \Lambda^m K^n" /> は Theorem 4.2-1 より基底を基底の一部に移す）。</p>
                        <p className="mt-4">次に、<InlineMath math="\omega = e_1 \wedge \cdots \wedge e_m" /> と <InlineMath math="u \in U" /> について <InlineMath math="\omega \wedge u" /> は、<InlineMath math="u" /> を展開すると各項が等しい因子を含むので <InlineMath math="0" /> である。よって <InlineMath math="f(e_{m + l})" /> の <InlineMath math="U" /> 成分 <InlineMath math="u_l" /> は多重線形性で展開した結果に寄与せず、<InlineMath math="\displaystyle w_l = \sum_k b_{kl}\, e_{m + k}" /> として</p>
                        <BlockMath math="\begin{aligned} &\det M \cdot e_1 \wedge \cdots \wedge e_n \\ &\quad = \det A \cdot \omega \wedge f(e_{m + 1}) \wedge \cdots \wedge f(e_n) \\ &\quad = \det A \cdot \omega \wedge w_1 \wedge \cdots \wedge w_{n - m} \end{aligned}" />
                        <p>となる（第 <InlineMath math="1" /> の等号は <InlineMath math="\det M \cdot e_1 \wedge \cdots \wedge e_n = f(e_1) \wedge \cdots \wedge f(e_n)" /> に前段の結果を代入したもの）。最後に <InlineMath math="w_1 \wedge \cdots \wedge w_{n - m}" /> を Theorem 4.3-2 の証明と同様に展開すると、<InlineMath math="\det B \cdot e_{m + 1} \wedge \cdots \wedge e_n" /> に等しい（<InlineMath math="B" /> を表現行列とする <InlineMath math="\langle e_{m + 1}, \ldots, e_n \rangle" /> 上の写像に Definition 4.3-2 を適用してもよい）。したがって <InlineMath math="\det M \cdot e_1 \wedge \cdots \wedge e_n = \det A \det B \cdot e_1 \wedge \cdots \wedge e_n" /> であり、<InlineMath math="e_1 \wedge \cdots \wedge e_n \neq 0" /> から主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={12}>
                    <p><InlineMath math="n" /> 次の任意の正方行列 <InlineMath math="C" /> に対し、ブロック行列 <InlineMath math="A = \begin{pmatrix} O & C \\ -{}^t C & O \end{pmatrix}" /> は交代行列である。次を証明せよ。</p>
                    <BlockMath math="\mathrm{Pf}(A) = (-1)^{n(n-1)/2} \det C" />
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \omega_A = \sum_{i,j} c_{ij}\, e_i \wedge e_{n+j}" /> である。<InlineMath math="\displaystyle v_i = \sum_j c_{ij} e_{n+j}" /> とおくと <InlineMath math="\displaystyle \omega_A = \sum_i e_i \wedge v_i" /> となる。</p>
                        <p>2形式 <InlineMath math="e_i \wedge v_i" /> は互いに可換で、2乗は <InlineMath math="0" /> なので、<InlineMath math="\omega_A^{\wedge n} = n!\, (e_1 \wedge v_1) \wedge \cdots \wedge (e_n \wedge v_n)" /> である。</p>
                        <p><InlineMath math="e" /> をすべて前に集める並べ替えの符号は <InlineMath math="(-1)^{n(n-1)/2}" /> である。また <InlineMath math="v_1 \wedge \cdots \wedge v_n = \det C \cdot e_{n+1} \wedge \cdots \wedge e_{2n}" /> である。よって次を得る。</p>
                        <BlockMath math="\frac{\omega_A^{\wedge n}}{n!} = (-1)^{\frac{n(n-1)}{2}} \det C\; e_1 \wedge \cdots \wedge e_{2n}" />
                        <p>Definition 4.5-1 より主張が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
