import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_11_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>実ベクトル空間の <InlineMath math="2" /> つの順序付き基底が「同じ向き」であることの定義を述べよ。また <InlineMath math="\mathbb{R}^2" /> の基底 <InlineMath math="(e_1 + e_2, e_2)" /> と <InlineMath math="(e_2, e_1 + e_2)" /> のそれぞれが、標準基底 <InlineMath math="(e_1, e_2)" /> と同じ向きかどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p>基底 <InlineMath math="(v_i)" /> から <InlineMath math="(w_i)" /> への変換行列 <InlineMath math="P" />（<InlineMath math="\displaystyle w_j = \sum_i P^i{}_j v_i" />）が <InlineMath math="\det P > 0" /> を満たすとき、同じ向きであるという（Definition 5.1-1）。</p>
                        <p className="mt-4"><InlineMath math="(e_1 + e_2, e_2)" /> の変換行列は <InlineMath math="\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}" /> で行列式は <InlineMath math="1 > 0" /> なので、同じ向きである。<InlineMath math="(e_2, e_1 + e_2)" /> の変換行列は <InlineMath math="\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}" /> で行列式は <InlineMath math="-1 < 0" /> なので、逆の向きである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="n" /> 次元実ベクトル空間の体積形式の定義を述べよ。また <InlineMath math="\mathbb{R}^3" /> の体積形式 <InlineMath math="\Omega = e^1 \wedge e^2 \wedge e^3" /> について、<InlineMath math="\Omega(e_2, e_3, e_1)" /> と <InlineMath math="\Omega(e_1, e_1 + e_2, e_3)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0" /> でない <InlineMath math="\Omega \in \Lambda^n V^*" />、すなわち <InlineMath math="0" /> でない交代 <InlineMath math="n" /> 形式を体積形式という（Definition 5.2-1）。</p>
                        <p className="mt-4">Theorem 4.4-1 より <InlineMath math="\Omega(v_1, v_2, v_3)" /> は <InlineMath math="v_j" /> を列に並べた行列の行列式である。<InlineMath math="(e_2, e_3, e_1)" /> は巡回置換で符号 <InlineMath math="+1" /> なので <InlineMath math="\Omega(e_2, e_3, e_1) = 1" /> である。また交代性と多重線形性から</p>
                        <BlockMath math="\begin{aligned} \Omega(e_1, e_1 + e_2, e_3) &= \Omega(e_1, e_1, e_3) + \Omega(e_1, e_2, e_3) \\ &= 0 + 1 = 1 \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>実内積空間のベクトル <InlineMath math="v_1, \ldots, v_k" /> のグラム行列の定義を述べよ。また <InlineMath math="\mathbb{R}^3" /> の標準内積で <InlineMath math="v_1 = (1, 2, 0)" />、<InlineMath math="v_2 = (0, 1, 1)" /> のグラム行列とグラム行列式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(i, j)" /> 成分が <InlineMath math="\langle v_i, v_j \rangle" /> の <InlineMath math="k" /> 次正方行列 <InlineMath math="G(v_1, \ldots, v_k)" /> をグラム行列という（Definition 5.3-1）。</p>
                        <p className="mt-4"><InlineMath math="\langle v_1, v_1 \rangle = 5" />、<InlineMath math="\langle v_1, v_2 \rangle = 2" />、<InlineMath math="\langle v_2, v_2 \rangle = 2" /> なので</p>
                        <BlockMath math="G = \begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}, \qquad \det G = 10 - 4 = 6" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbb{R}^3" /> に標準的な向きを入れる。基底 <InlineMath math="((1, 1, 0), (0, 1, 1), (1, 0, 1))" /> が正の基底か負の基底かを、ウェッジ積を計算して判定せよ。また、最初の <InlineMath math="2" /> つのベクトルを入れ替えた基底についても判定せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 5.1-2 より、<InlineMath math="w_1 \wedge w_2 \wedge w_3" /> が <InlineMath math="e_1 \wedge e_2 \wedge e_3" /> の正の数倍かどうかを調べればよい。<InlineMath math="e_2 \wedge e_2 = 0" /> などを使うと</p>
                        <BlockMath math="\begin{aligned} (e_1 + e_2) \wedge (e_2 + e_3) &= e_1 \wedge e_2 + e_1 \wedge e_3 \\ &\quad + e_2 \wedge e_3 \end{aligned}" />
                        <p>であり、これに <InlineMath math="e_1 + e_3" /> を掛けると、残るのは <InlineMath math="e_1 \wedge e_2 \wedge e_3" /> と <InlineMath math="e_2 \wedge e_3 \wedge e_1 = e_1 \wedge e_2 \wedge e_3" /> なので、結果は <InlineMath math="2\, e_1 \wedge e_2 \wedge e_3" /> である。係数 <InlineMath math="2 > 0" /> なので正の基底である。</p>
                        <p className="mt-4">最初の <InlineMath math="2" /> つを入れ替えるとウェッジ積は <InlineMath math="-1" /> 倍になり（Proposition 4.1-2）、係数 <InlineMath math="-2 < 0" /> なので負の基底である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\mathbb{R}^2" /> の <InlineMath math="3" /> 点 <InlineMath math="A = (1, 1)" />、<InlineMath math="B = (4, 2)" />、<InlineMath math="C = (2, 5)" /> を頂点とする三角形の面積を、体積形式 <InlineMath math="\Omega = e^1 \wedge e^2" /> を用いて求めよ。さらに、この三角形を線形写像 <InlineMath math="f(x, y) = (2x + y, x + y)" /> で移した三角形の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v = B - A = (3, 1)" />、<InlineMath math="w = C - A = (1, 4)" /> の張る平行四辺形の面積は（Definition 5.2-2）</p>
                        <BlockMath math="|\Omega(v, w)| = |3 \cdot 4 - 1 \cdot 1| = 11" />
                        <p>であり、三角形はその半分なので面積は <InlineMath math="\tfrac{11}{2}" /> である。</p>
                        <p className="mt-4"><InlineMath math="f" /> は辺のベクトル <InlineMath math="v, w" /> を <InlineMath math="f(v), f(w)" /> に移すので、像の三角形は <InlineMath math="f(v), f(w)" /> の張る平行四辺形の半分である。<InlineMath math="f" /> の表現行列 <InlineMath math="\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}" /> の行列式は <InlineMath math="1" /> なので、Theorem 5.2-1 より面積は変わらず <InlineMath math="\tfrac{11}{2}" /> である。実際 <InlineMath math="f(v) = (7, 4)" />、<InlineMath math="f(w) = (6, 5)" /> で <InlineMath math="7 \cdot 5 - 4 \cdot 6 = 11" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="\mathbb{R}^3" /> のベクトル <InlineMath math="u = (1, 0, 1)" />、<InlineMath math="v = (0, 2, 1)" /> が張る平行四辺形の面積を、グラム行列式を用いて求めよ。また、クロス積 <InlineMath math="u \times v" /> の長さと一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\langle u, u \rangle = 2" />、<InlineMath math="\langle u, v \rangle = 1" />、<InlineMath math="\langle v, v \rangle = 5" /> なので</p>
                        <BlockMath math="\det G(u, v) = 2 \cdot 5 - 1^2 = 9" />
                        <p>であり、Definition 5.3-2 より面積は <InlineMath math="\mathrm{vol}_2(u, v) = \sqrt{9} = 3" /> である。一方</p>
                        <BlockMath math="\begin{aligned} u \times v &= (0 \cdot 1 - 1 \cdot 2,\ 1 \cdot 0 - 1 \cdot 1,\ 1 \cdot 2 - 0 \cdot 0) \\ &= (-2, -1, 2) \end{aligned}" />
                        <p>で、長さは <InlineMath math="\sqrt{4 + 1 + 4} = 3" /> であり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="\mathbb{R}^2" /> に標準内積と標準的な向きを入れる。基底 <InlineMath math="b_1 = (2, 0)" />、<InlineMath math="b_2 = (1, 1)" /> とその双対基底 <InlineMath math="b^1, b^2" /> を用いて、計量体積形式 <InlineMath math="\Omega_g" /> を <InlineMath math="b^1 \wedge b^2" /> の定数倍で表せ。</p>
                    <ExerciseSolution>
                        <p>変換行列 <InlineMath math="\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}" /> の行列式は <InlineMath math="2 > 0" /> なので、<InlineMath math="(b_1, b_2)" /> は正の基底である。<InlineMath math="g_{11} = 4" />、<InlineMath math="g_{12} = 2" />、<InlineMath math="g_{22} = 2" /> より <InlineMath math="\det(g_{ij}) = 8 - 4 = 4" /> なので、Theorem 5.3-2 より</p>
                        <BlockMath math="\Omega_g = \sqrt{4}\; b^1 \wedge b^2 = 2\, b^1 \wedge b^2" />
                        <p>である。検算：<InlineMath math="\Omega_g = e^1 \wedge e^2" /> なので <InlineMath math="\Omega_g(b_1, b_2) = 2 \cdot 1 - 0 \cdot 1 = 2" /> であり、<InlineMath math="(2\, b^1 \wedge b^2)(b_1, b_2) = 2" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="V" /> を向き付けられた有限次元実ベクトル空間とし、向きを保つ <InlineMath math="f \in GL(V)" /> 全体を <InlineMath math="GL^+(V)" /> とする。<InlineMath math="GL^+(V)" /> は <InlineMath math="GL(V)" /> の指数 <InlineMath math="2" /> の正規部分群であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 5.1-3 より <InlineMath math="GL^+(V) = \{f \in GL(V) \mid \det f > 0\}" /> である。写像 <InlineMath math="\varepsilon : GL(V) \to \{1, -1\}" /> を <InlineMath math="\det f" /> の符号で定めると、Theorem 4.3-1 より <InlineMath math="\det(gf) = \det g \det f" /> なので <InlineMath math="\varepsilon(gf) = \varepsilon(g)\varepsilon(f)" /> であり、<InlineMath math="\varepsilon" /> は群準同型である（<InlineMath math="\det f \neq 0" /> なので符号は定まる）。</p>
                        <p className="mt-4"><InlineMath math="GL^+(V) = \ker \varepsilon" /> なので、<InlineMath math="GL^+(V)" /> は正規部分群である。また基底 <InlineMath math="(v_i)" /> をとり、<InlineMath math="r(v_1) = -v_1" />、<InlineMath math="r(v_i) = v_i" />（<InlineMath math="i \geq 2" />）とすると <InlineMath math="\det r = -1" /> なので、<InlineMath math="\varepsilon" /> は全射である。準同型定理より <InlineMath math="GL(V)/GL^+(V) \cong \{1, -1\}" /> となり、指数は <InlineMath math="2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="V" /> を向き付けられた <InlineMath math="n" /> 次元実内積空間とし、<InlineMath math="f \in \mathrm{End}(V)" /> がすべての <InlineMath math="v, w" /> について <InlineMath math="\langle f(v), f(w) \rangle = \langle v, w \rangle" /> を満たすとする。次を証明せよ。</p>
                    <p className="mt-2">(1) 任意の <InlineMath math="v_1, \ldots, v_k" /> について <InlineMath math="\mathrm{vol}_k(f(v_1), \ldots, f(v_k)) = \mathrm{vol}_k(v_1, \ldots, v_k)" /> である。ここで <InlineMath math="\mathrm{vol}_k = \sqrt{\det G}" /> はグラム行列式による <InlineMath math="k" /> 次元体積である。</p>
                    <p className="mt-2">(2) <InlineMath math="\det f = \pm 1" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) 仮定より <InlineMath math="\langle f(v_i), f(v_j) \rangle = \langle v_i, v_j \rangle" /> なので、グラム行列は一致し <InlineMath math="G(f(v_1), \ldots, f(v_k)) = G(v_1, \ldots, v_k)" /> である。Definition 5.3-2 より体積も一致する。</p>
                        <p className="mt-4">(2) 正の正規直交基底 <InlineMath math="e_1, \ldots, e_n" /> をとる。Theorem 5.3-2 と (1) の計算より</p>
                        <BlockMath math="\begin{aligned} \Omega_g(f(e_1), \ldots, f(e_n))^2 &= \det G(f(e_1), \ldots, f(e_n)) \\ &= \det G(e_1, \ldots, e_n) = \det E = 1 \end{aligned}" />
                        <p>である。一方 Theorem 5.2-1 と Theorem 5.3-1 より</p>
                        <BlockMath math="\Omega_g(f(e_1), \ldots, f(e_n)) = \det f \cdot \Omega_g(e_1, \ldots, e_n) = \det f" />
                        <p>である。よって <InlineMath math="(\det f)^2 = 1" />、すなわち <InlineMath math="\det f = \pm 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="\mathbb{R}^n" /> の標準内積について、任意の <InlineMath math="v_1, \ldots, v_n \in \mathbb{R}^n" /> に対し</p>
                    <BlockMath math="|\det(v_1, \ldots, v_n)| \leq \|v_1\| \cdots \|v_n\|" />
                    <p>が成り立つこと（アダマールの不等式）を証明せよ。ここで <InlineMath math="\det(v_1, \ldots, v_n)" /> は <InlineMath math="v_j" /> を列に並べた行列の行列式である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v_1, \ldots, v_n" /> が一次従属なら左辺は <InlineMath math="0" /> なので成り立つ。一次独立とし、グラム・シュミットの直交化の途中段階として</p>
                        <BlockMath math="u_k = v_k - p_k \qquad (k = 1, \ldots, n)" />
                        <p>とおく。ここで <InlineMath math="p_k" /> は <InlineMath math="v_k" /> の <InlineMath math="W_{k - 1} = \langle v_1, \ldots, v_{k - 1} \rangle" /> への正射影（<InlineMath math="p_1 = 0" />）である。<InlineMath math="u_k \perp W_{k - 1}" /> で、<InlineMath math="u_1, \ldots, u_{k - 1} \in W_{k - 1}" /> なので <InlineMath math="u_1, \ldots, u_n" /> は互いに直交する。また <InlineMath math="\|v_k\|^2 = \|u_k\|^2 + \|p_k\|^2 \geq \|u_k\|^2" /> である。</p>
                        <p className="mt-4"><InlineMath math="p_k \in W_{k - 1}" /> は <InlineMath math="v_1, \ldots, v_{k - 1}" /> の一次結合なので、多重線形性で展開すると <InlineMath math="p_k" /> の部分は等しい因子を含む項となって消え（Proposition 4.1-2）、</p>
                        <BlockMath math="v_1 \wedge \cdots \wedge v_n = u_1 \wedge \cdots \wedge u_n" />
                        <p>が成り立つ（<InlineMath math="k = n, n - 1, \ldots, 2" /> の順に <InlineMath math="v_k" /> を <InlineMath math="u_k" /> に置き換えていく）。標準的な向きでは <InlineMath math="\Omega_g = e^1 \wedge \cdots \wedge e^n" /> で、<InlineMath math="\det(v_1, \ldots, v_n) = \Omega_g(v_1, \ldots, v_n) = \Omega_g(u_1, \ldots, u_n)" /> である（Theorem 4.4-1）。</p>
                        <p className="mt-4"><InlineMath math="u_k" /> は互いに直交するので <InlineMath math="G(u_1, \ldots, u_n) = \mathrm{diag}(\|u_1\|^2, \ldots, \|u_n\|^2)" /> であり、Theorem 5.3-2 より</p>
                        <BlockMath math="\begin{aligned} |\det(v_1, \ldots, v_n)| &= \sqrt{\det G(u_1, \ldots, u_n)} \\ &= \|u_1\| \cdots \|u_n\| \\ &\leq \|v_1\| \cdots \|v_n\| \end{aligned}" />
                        <p>を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
