import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_7_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>部分多様体の、ガウスの公式とワインガルテンの公式を述べ、第二基本形式と形状作用素の関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>ガウスの公式は <InlineMath math="\bar\nabla_XY = \nabla_XY + \mathrm{II}(X,Y)" />、ワインガルテンの公式は、法ベクトル場 <InlineMath math="\xi" /> に対し <InlineMath math="\bar\nabla_X\xi = -A_\xi X + \nabla^\perp_X\xi" /> である（Definition 6.1-1、Definition 6.1-2）。両者は <InlineMath math="g(A_\xi X,Y) = \bar g(\mathrm{II}(X,Y),\xi)" /> で結ばれる（Proposition 6.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>ガウス方程式から導かれる断面曲率の関係式を述べ、ユークリッド空間の超曲面で、それがどのような式になるか答えよ。</p>
                    <ExerciseSolution>
                        <p>正規直交な <InlineMath math="X,Y" /> に対し <InlineMath math="K(X,Y) = \bar K(X,Y) + \bar g(\mathrm{II}(X,X),\mathrm{II}(Y,Y)) - |\mathrm{II}(X,Y)|^2" /> である（Corollary 6.2-1）。<InlineMath math="\mathbb{R}^{n+1}" /> の超曲面では <InlineMath math="\bar K = 0" />、<InlineMath math="\mathrm{II} = h\nu" /> なので <InlineMath math="K(X,Y) = h(X,X)h(Y,Y) - h(X,Y)^2" /> で、<InlineMath math="h" /> を <InlineMath math="\mathrm{span}(X,Y)" /> に制限した2次形式の行列式である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>極小部分多様体と、対称空間の定義を述べ、それぞれの重要な性質を1つずつ挙げよ。</p>
                    <ExerciseSolution>
                        <p>平均曲率ベクトルが <InlineMath math="0" /> の部分多様体が極小部分多様体で、体積の第一変分が <InlineMath math="0" /> になる臨界点である（Proposition 6.3-1）。対称空間は、各点 <InlineMath math="p" /> に、<InlineMath math="s_p(p) = p" />、<InlineMath math="d(s_p)_p = -\mathrm{id}" /> の等長変換 <InlineMath math="s_p" /> がある連結なリーマン多様体で、<InlineMath math="\nabla R = 0" /> が成り立ち、完備で等長変換群が推移的に作用する（Theorem 6.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>半径 <InlineMath math="r" /> の円柱面 <InlineMath math="\{x^2+y^2 = r^2\} \subset \mathbb{R}^3" /> の、主曲率、平均曲率ベクトル、断面曲率を求めよ。ただし、単位法ベクトルを <InlineMath math="\nu = (x,y,0)/r" /> とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e_1 = (-y,x,0)/r" />（円周方向）、<InlineMath math="e_2 = (0,0,1)" /> とする。<InlineMath math="D_{e_1}\nu = e_1/r" />、<InlineMath math="D_{e_2}\nu = 0" /> なので、<InlineMath math="A_\nu e_1 = -e_1/r" />、<InlineMath math="A_\nu e_2 = 0" /> で、主曲率は <InlineMath math="-1/r,\,0" /> である。<InlineMath math="h(e_1,e_1) = -1/r" /> で、平均曲率ベクトルは</p>
                        <BlockMath math="\vec H = \tfrac12\bigl(h(e_1,e_1) + h(e_2,e_2)\bigr)\nu = -\frac{1}{2r}\,\nu" />
                        <p>である。断面曲率は <InlineMath math="K = h(e_1,e_1)h(e_2,e_2) - h(e_1,e_2)^2 = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>単位球面 <InlineMath math="S^3 \subset \mathbb{R}^4" /> の小球面 <InlineMath math="\Sigma_c = \{x_4 = c\} \cap S^3" />（<InlineMath math="|c| < 1" />）は、半径 <InlineMath math="\sqrt{1-c^2}" /> の2次元球面で、全臍的（<InlineMath math="S^3" /> の中での形状作用素が <InlineMath math="\lambda\,\mathrm{id}" /> の形）である。ガウス方程式を使って、<InlineMath math="\lambda^2" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Sigma_c" /> は、半径 <InlineMath math="\sqrt{1-c^2}" /> の球面なので、断面曲率は <InlineMath math="K = 1/(1-c^2)" /> である（Example 4.2-3 の最後）。周囲 <InlineMath math="S^3" /> の断面曲率は <InlineMath math="\bar K = 1" /> で、正規直交な <InlineMath math="X,Y" /> に対し、全臍的なので <InlineMath math="h(X,X) = h(Y,Y) = \lambda" />、<InlineMath math="h(X,Y) = 0" /> である。Corollary 6.2-1 より</p>
                        <BlockMath math="\frac{1}{1-c^2} = 1 + \lambda^2" />
                        <p>で、<InlineMath math="\lambda^2 = c^2/(1-c^2)" /> である。<InlineMath math="c = 0" /> では <InlineMath math="\lambda = 0" /> で、全測地的な大球面になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>半径 <InlineMath math="R" /> の球面 <InlineMath math="S^2_R \subset \mathbb{R}^3" /> を、変分ベクトル場 <InlineMath math="V = x" />（位置ベクトル）で拡大する。面積の第一変分公式（Proposition 6.3-1）の値を求め、直接の計算と比較せよ。</p>
                    <ExerciseSolution>
                        <p>外向き単位法ベクトル <InlineMath math="\nu = x/R" /> に対し、<InlineMath math="h(e_i,e_i) = -1/R" /> なので、平均曲率ベクトルは <InlineMath math="\vec H = -\nu/R = -x/R^2" /> である。<InlineMath math="V = x" /> に対し <InlineMath math="g(\vec H,V) = -|x|^2/R^2 = -1" /> なので、<InlineMath math="k = 2" /> として</p>
                        <BlockMath math="-k\int\bar g(\vec H,V) = -2\cdot(-1)\cdot4\pi R^2 = 8\pi R^2" />
                        <p>である。直接には、変分 <InlineMath math="F_s(x) = (1+s)x" /> の面積は <InlineMath math="4\pi R^2(1+s)^2" /> で、<InlineMath math="s = 0" /> での微分は <InlineMath math="8\pi R^2" /> となり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>積 <InlineMath math="S^2\times\mathbb{R}" />（積計量）は、対称空間であることを示せ。</p>
                    <ExerciseSolution>
                        <p>点 <InlineMath math="(p,t)" /> に対し、<InlineMath math="s_{(p,t)}(x,u) = \bigl(s_p(x),\,2t - u\bigr)" /> とおく。ここで <InlineMath math="s_p(x) = -x + 2\langle x,p\rangle p" /> は <InlineMath math="S^2" /> の等長変換で、<InlineMath math="u \mapsto 2t - u" /> は <InlineMath math="\mathbb{R}" /> の等長変換なので、積の等長変換である。<InlineMath math="s_{(p,t)}(p,t) = (p,t)" /> で、<InlineMath math="d(s_{(p,t)})_{(p,t)} = (-\mathrm{id}) \oplus (-\mathrm{id}) = -\mathrm{id}" /> である（<InlineMath math="d(s_p)_p = -\mathrm{id}" />、Example 6.4-1）。<InlineMath math="S^2\times\mathbb{R}" /> は連結なので、対称空間である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="\mathbb{R}^{n+1}" /> の超曲面 <InlineMath math="M" /> で、単位法ベクトル <InlineMath math="\nu" /> と形状作用素 <InlineMath math="A = A_\nu" /> に対し、リッチテンソルが次で与えられることを証明せよ。</p>
                    <BlockMath math="\mathrm{Ric}(X,Y) = (\mathrm{tr}A)\,g(AX,Y) - g(AX,AY)" />
                    <p>特に、極小超曲面では <InlineMath math="\mathrm{Ric}(X,X) \le 0" /> である。</p>
                    <ExerciseSolution>
                        <p>正規直交基底 <InlineMath math="e_i" /> をとる。Theorem 6.2-1（<InlineMath math="\bar R = 0" />、<InlineMath math="\mathrm{II} = h\nu" />）より <InlineMath math="R(X',Y',Z',W') = -h(X',Z')h(Y',W') + h(X',W')h(Y',Z')" /> である。<InlineMath math="(X',Y',Z',W') = (e_i,X,Y,e_i)" /> を代入すると <InlineMath math="R(e_i,X,Y,e_i) = -h(e_i,Y)h(X,e_i) + h(e_i,e_i)h(X,Y)" /> である。<InlineMath math="i" /> について足すと</p>
                        <BlockMath math="\begin{aligned} \mathrm{Ric}(X,Y) &= -\sum_ih(e_i,Y)h(X,e_i) \\ &\quad + \Bigl(\sum_ih(e_i,e_i)\Bigr)h(X,Y) \end{aligned}" />
                        <p>である。<InlineMath math="h(X,Y) = g(AX,Y)" /> なので、<InlineMath math="\displaystyle \sum_ih(e_i,Y)h(X,e_i) = g(AX,AY)" />、<InlineMath math="\sum h(e_i,e_i) = \mathrm{tr}A" /> で、公式を得る。極小なら <InlineMath math="\mathrm{tr}A = 0" /> なので、<InlineMath math="\mathrm{Ric}(X,X) = -|AX|^2 \le 0" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="M^k" /> を <InlineMath math="S^N \subset \mathbb{R}^{N+1}" /> の極小部分多様体（<InlineMath math="S^N" /> の中での平均曲率ベクトルが <InlineMath math="0" />）とする。<InlineMath math="M" /> の座標関数について <InlineMath math="\Delta_Mx = -k\,x" /> が成り立つことを証明せよ。さらに、<InlineMath math="M" /> がコンパクトで境界がないならば、<InlineMath math="M" /> は、開半球 <InlineMath math="\{\langle x,e\rangle > 0\}" />（<InlineMath math="|e| = 1" />）に含まれないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Example 6.1-1 の式から、<InlineMath math="S^N \subset \mathbb{R}^{N+1}" /> の第二基本形式は <InlineMath math="-\bar g(X,Y)x" /> である。<InlineMath math="M \subset S^N \subset \mathbb{R}^{N+1}" /> の、<InlineMath math="\mathbb{R}^{N+1}" /> での第二基本形式は、<InlineMath math="\mathrm{II}_{\mathbb{R}}(X,Y) = \mathrm{II}_{S}(X,Y) - g(X,Y)\,x" /> である（<InlineMath math="D_XY = \bar\nabla^{S}_XY - g(X,Y)x" /> の、<InlineMath math="M" /> に直交する成分）。トレースの平均をとると <InlineMath math="\vec H_{\mathbb{R}} = \vec H_S - x = -x" /> で、Proposition 6.3-2 より <InlineMath math="\Delta_Mx = k\vec H_{\mathbb{R}} = -kx" /> である。</p>
                        <p><InlineMath math="f = \langle x,e\rangle" /> は <InlineMath math="\Delta_Mf = -kf" /> を満たす。<InlineMath math="M" /> が閉じているので、発散定理（§2.4）より <InlineMath math="\displaystyle \int_M\Delta_Mf\,d\mathrm{vol} = 0" /> で、<InlineMath math="\displaystyle \int_Mf = 0" /> である。<InlineMath math="M" /> が開半球に含まれると <InlineMath math="f > 0" /> で、<InlineMath math="\int f > 0" /> となり矛盾する。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>局所対称空間（<InlineMath math="\nabla R = 0" />）で、単位ベクトル <InlineMath math="v \in T_pM" /> に対し、自己準同型 <InlineMath math="R_v = R(\cdot,v)v" /> の固有値 <InlineMath math="\lambda" /> を考える。<InlineMath math="\gamma_v(t_0)" />（<InlineMath math="t_0 > 0" />）が <InlineMath math="p" /> の共役点であるための必要十分条件は、<InlineMath math="R_v" /> のある正の固有値 <InlineMath math="\lambda" /> と、ある正の整数 <InlineMath math="m" /> について <InlineMath math="t_0\sqrt\lambda = m\pi" /> が成り立つことであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R_v" /> は、Proposition 4.1-2 の (4) から自己共役なので、正規直交固有ベクトルの基底 <InlineMath math="w_i" />（固有値 <InlineMath math="\lambda_i" />）がある。Theorem 6.4-1 の証明より、<InlineMath math="J(0) = 0" />、<InlineMath math="J'(0) = w_i" /> のヤコビ場は、<InlineMath math="J_i(t) = f_i(t)P_tw_i" /> である。ここで <InlineMath math="f_i'' + \lambda_if_i = 0" />、<InlineMath math="f_i(0) = 0" />、<InlineMath math="f_i'(0) = 1" /> なので、<InlineMath math="f_i(t) = t" />（<InlineMath math="\lambda_i = 0" />）、<InlineMath math="\sin(\sqrt{\lambda_i}t)/\sqrt{\lambda_i}" />（<InlineMath math="\lambda_i > 0" />）、<InlineMath math="\sinh(\sqrt{-\lambda_i}t)/\sqrt{-\lambda_i}" />（<InlineMath math="\lambda_i < 0" />）である。</p>
                        <p><InlineMath math="J = \sum c_iJ_i" /> が <InlineMath math="t_0" /> で消えるのは、<InlineMath math="P_{t_0}w_i" /> が1次独立なので、すべての <InlineMath math="i" /> で <InlineMath math="c_if_i(t_0) = 0" /> のときである。<InlineMath math="J \ne 0" /> なら、ある <InlineMath math="c_i \ne 0" /> で <InlineMath math="f_i(t_0) = 0" /> である。<InlineMath math="\lambda_i \le 0" /> では <InlineMath math="f_i(t_0) \ne 0" />（<InlineMath math="t_0 > 0" />）なので、<InlineMath math="\lambda_i > 0" /> で <InlineMath math="\sin(\sqrt{\lambda_i}t_0) = 0" />、すなわち <InlineMath math="t_0\sqrt{\lambda_i} = m\pi" /> である。逆に、この条件のとき <InlineMath math="J = J_i" /> が、<InlineMath math="J(0) = J(t_0) = 0" /> を満たす。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
