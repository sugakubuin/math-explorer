import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_7_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>ベクトル束の変換関数が満たすコサイクル条件を述べ、直線束 <InlineMath math="L_k \otimes L_l" /> の変換関数を答えよ。ただし <InlineMath math="L_k" /> は、変換関数 <InlineMath math="g_{NS}(w) = w^k" /> の <InlineMath math="\mathbb{C}P^1" /> 上の直線束とする。</p>
                    <ExerciseSolution>
                        <p>コサイクル条件は、<InlineMath math="g_{\alpha\beta}g_{\beta\gamma} = g_{\alpha\gamma}" /> と <InlineMath math="g_{\alpha\alpha} = I" /> である（Definition 7.1-1）。テンソル積の変換関数は、変換関数の積なので、<InlineMath math="w^k\cdot w^l = w^{k+l}" /> で、<InlineMath math="L_k\otimes L_l \cong L_{k+l}" /> である（Proposition 7.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>行列群のリー代数の括弧積と、随伴表現 <InlineMath math="\mathrm{Ad}_g" /> を述べ、<InlineMath math="\mathfrak{so}(3)" /> の次元を答えよ。</p>
                    <ExerciseSolution>
                        <p>括弧積は交換子 <InlineMath math="[A,B] = AB - BA" /> で、<InlineMath math="\mathrm{Ad}_gA = gAg^{-1}" /> である（Proposition 7.2-1、Definition 7.2-2）。<InlineMath math="\mathfrak{so}(3)" /> は、<InlineMath math="3\times3" /> 歪対称行列の空間で、次元は <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>主束上の接続形式の2条件と、曲率形式の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>接続形式は <InlineMath math="\mathfrak{g}" /> 値1次形式 <InlineMath math="\omega" /> で、<InlineMath math="\omega(\xi^*) = \xi" /> と <InlineMath math="R_g^*\omega = \mathrm{Ad}_{g^{-1}}\omega" /> を満たす（Definition 7.3-1）。曲率形式は <InlineMath math="\Omega = d\omega + \omega\wedge\omega" /> である（Definition 7.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>行列群 <InlineMath math="SU(2)" /> のリー代数の元 <InlineMath math="e_1 = \begin{pmatrix}i&0\\0&-i\end{pmatrix}" />、<InlineMath math="e_2 = \begin{pmatrix}0&1\\-1&0\end{pmatrix}" /> の交換子 <InlineMath math="[e_1,e_2]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e_1e_2 = \begin{pmatrix}0&i\\i&0\end{pmatrix}" />、<InlineMath math="e_2e_1 = \begin{pmatrix}0&-i\\-i&0\end{pmatrix}" /> なので、<InlineMath math="[e_1,e_2] = \begin{pmatrix}0&2i\\2i&0\end{pmatrix} = 2e_3" /> である（Example 7.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>ホップ束 <InlineMath math="S^3 \to S^2" /> が自明でないことを、基本群を使って示せ。</p>
                    <ExerciseSolution>
                        <p>自明ならば、<InlineMath math="S^3 \cong S^2\times U(1) = S^2\times S^1" /> である（Proposition 7.2-3）。<InlineMath math="\pi_1(S^3) = 0" /> だが <InlineMath math="\pi_1(S^2\times S^1) = \mathbb{Z}" /> なので、矛盾である。よって、ホップ束は自明でない（Example 7.2-5）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>ホップ接続 <InlineMath math="\omega = \bar z_1dz_1 + \bar z_2dz_2" /> の、<InlineMath math="U_1 = \{z_1\ne0\}" /> 上の局所表示 <InlineMath math="F" /> を、<InlineMath math="F = 2i\,du\,dv/(1+u^2+v^2)^2" />（<InlineMath math="w = u+iv" />）として、<InlineMath math="\displaystyle\int_{\mathbb{C}}F" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>極座標 <InlineMath math="u + iv = re^{i\phi}" /> で、<InlineMath math="du\,dv = r\,dr\,d\phi" /> なので、次を得る。</p>
                        <BlockMath math="\int_{\mathbb{C}}F = 2i\int_0^{2\pi}\!\!\int_0^\infty\frac{r\,dr\,d\phi}{(1+r^2)^2} = 2i\cdot2\pi\cdot\frac12 = 2\pi i" />
                        <p>（Example 7.3-4 と同じ値である。）</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>円周 <InlineMath math="M = S^1" /> 上の自明な <InlineMath math="U(1)" /> 束で、<InlineMath math="A = i\alpha\,d\varphi/(2\pi)" /> に対する、一周のホロノミーを求めよ。</p>
                    <ExerciseSolution>
                        <p>水平条件は <InlineMath math="g' = -A(\gamma')g = -\dfrac{i\alpha}{2\pi}g" />（<InlineMath math="\varphi" /> について）なので、<InlineMath math="g(\varphi) = g_0e^{-i\alpha\varphi/2\pi}" /> で、一周のホロノミーは <InlineMath math="e^{-i\alpha}" /> である（Example 7.4-5）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>直線束 <InlineMath math="L_k" /> の切断が、同変関数に対応することから、<InlineMath math="L_k \otimes L_l \cong L_{k+l}" /> を示せ。具体的には、変換関数 <InlineMath math="g_{\alpha\beta}" /> と <InlineMath math="h_{\alpha\beta}" /> の直線束について、テンソル積が、<InlineMath math="g_{\alpha\beta}h_{\alpha\beta}" /> を変換関数とすることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>直線束 <InlineMath math="E,E'" /> が、共通の被覆 <InlineMath math="\{U_\alpha\}" /> 上で、局所自明化 <InlineMath math="\phi_\alpha : E|_{U_\alpha} \to U_\alpha\times\mathbb{C}" /> と <InlineMath math="\phi'_\alpha" /> をもつとする。<InlineMath math="e_\alpha = \phi_\alpha^{-1}(\cdot,1)" />、<InlineMath math="e'_\alpha" /> は、各 <InlineMath math="U_\alpha" /> 上の切断で、変換関数の定義から <InlineMath math="e_\beta = e_\alpha g_{\alpha\beta}" /> のような関係が成り立つ（Definition 7.1-1）。</p>
                        <p><InlineMath math="E\otimes E'" /> の各ファイバーは、<InlineMath math="1" /> 次元で、<InlineMath math="e_\alpha\otimes e'_\alpha" /> は、各 <InlineMath math="U_\alpha" /> 上の消えない切断なので、局所自明化 <InlineMath math="\phi_\alpha\otimes\phi'_\alpha" /> を与える。<InlineMath math="U_\alpha\cap U_\beta" /> 上で、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} e_\beta\otimes e'_\beta &= (e_\alpha g_{\alpha\beta})\otimes(e'_\alpha h_{\alpha\beta}) \\ &= (e_\alpha\otimes e'_\alpha)\,g_{\alpha\beta}h_{\alpha\beta} \end{aligned}" />
                        <p>よって、変換関数は <InlineMath math="g_{\alpha\beta}h_{\alpha\beta}" /> である。<InlineMath math="L_k,L_l" /> では <InlineMath math="g_{NS} = w^k" />、<InlineMath math="h_{NS} = w^l" /> なので、<InlineMath math="L_k\otimes L_l" /> の変換関数は <InlineMath math="w^{k+l}" /> で、<InlineMath math="L_{k+l}" /> と一致する。同じ変換関数をもつ束は同型なので、<InlineMath math="L_k\otimes L_l \cong L_{k+l}" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>接続形式 <InlineMath math="\omega" /> の曲率 <InlineMath math="\Omega" /> について、ゲージ変換 <InlineMath math="A' = g^{-1}Ag + g^{-1}dg" /> のもとで、<InlineMath math="F' = g^{-1}Fg" /> となることを、<InlineMath math="F = dA + A\wedge A" /> から直接計算して示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d(g^{-1}) = -g^{-1}dg\,g^{-1}" /> に注意する。<InlineMath math="A' = g^{-1}Ag + g^{-1}dg" /> の外微分は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} dA' &= -g^{-1}dg\,g^{-1}\wedge Ag + g^{-1}dA\,g \\ &\quad - g^{-1}A\wedge dg - g^{-1}dg\,g^{-1}\wedge dg \end{aligned}" />
                        <p>一方、<InlineMath math="A'\wedge A'" /> は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} A'\wedge A' &= g^{-1}A\wedge Ag + g^{-1}A\wedge dg \\ &\quad + g^{-1}dg\wedge g^{-1}Ag \\ &\quad + g^{-1}dg\wedge g^{-1}dg \end{aligned}" />
                        <p>2式を足すと、<InlineMath math="-g^{-1}dg\,g^{-1}\wedge Ag" /> と <InlineMath math="g^{-1}dg\wedge g^{-1}Ag" /> は打ち消し合い（同じ式で符号が逆）、<InlineMath math="-g^{-1}A\wedge dg" /> と <InlineMath math="g^{-1}A\wedge dg" />、および <InlineMath math="-g^{-1}dg\,g^{-1}\wedge dg" /> と <InlineMath math="g^{-1}dg\wedge g^{-1}dg" /> も打ち消し合う。残りは、<InlineMath math="g^{-1}(dA + A\wedge A)g = g^{-1}Fg" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>平坦な接続をもつ主束 <InlineMath math="P \to M" /> が、<InlineMath math="M" /> の単連結な開集合 <InlineMath math="U" /> 上で自明であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P|_U" /> は、<InlineMath math="U" /> 上の主束で、接続形式 <InlineMath math="\omega" /> の制限は、平坦である。<InlineMath math="p \in P|_U" /> を通る、水平分布 <InlineMath math="H" /> の極大積分多様体を <InlineMath math="L" /> とする。曲率が <InlineMath math="0" /> なので、Theorem 7.3-1 により <InlineMath math="H" /> は括弧積で閉じ、フロベニウスの定理（4-6 多様体論 の Theorem 4.5-1）が適用できる。</p>
                        <p><InlineMath math="d\pi : H_q \to T_{\pi(q)}M" /> は同型なので、<InlineMath math="\pi|_L : L \to U" /> は局所微分同相である。<InlineMath math="U" /> の任意の曲線は、Proposition 7.4-1 により、水平に持ち上げられ、持ち上げは <InlineMath math="L" /> にある。よって <InlineMath math="\pi|_L" /> は被覆写像である。<InlineMath math="U" /> は単連結で、<InlineMath math="L" /> は連結なので、<InlineMath math="\pi|_L" /> は微分同相で、<InlineMath math="\sigma = (\pi|_L)^{-1}" /> は、<InlineMath math="U" /> 上の切断である。Proposition 7.2-3 により、<InlineMath math="P|_U" /> は自明である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
