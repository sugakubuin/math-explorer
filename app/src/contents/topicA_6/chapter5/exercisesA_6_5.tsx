import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_6_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="\mathbb{F}_8 = \mathbb{F}_2[x]/(x^3 + x + 1)" /> で、<InlineMath math="\alpha" /> を <InlineMath math="x" /> の類とする。<InlineMath math="\alpha^4 \cdot \alpha^5" /> と <InlineMath math="\alpha^3 + \alpha^5" /> を、<InlineMath math="\alpha^j" /> の形で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha^7 = 1" /> なので、<InlineMath math="\alpha^4 \cdot \alpha^5 = \alpha^9 = \alpha^2" /> である。</p>
                        <p><InlineMath math="\alpha^3 = \alpha + 1" />、<InlineMath math="\alpha^5 = \alpha^2 + \alpha + 1" /> なので、<InlineMath math="\alpha^3 + \alpha^5 = (\alpha + 1) + (\alpha^2 + \alpha + 1) = \alpha^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="\mathbb{F}_{16} = \mathbb{F}_2[x]/(x^4 + x + 1)" /> の原始元を <InlineMath math="\alpha" /> とする。<InlineMath math="\alpha^3" /> が <InlineMath math="x^4 + x^3 + x^2 + x + 1" /> の根であることを示し、<InlineMath math="\alpha^3" /> の最小多項式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha" /> の位数は 15 なので、<InlineMath math="(\alpha^3)^5 = 1" /> で、<InlineMath math="\alpha^3 \ne 1" /> である。<InlineMath math="x^5 - 1 = (x - 1)(x^4 + x^3 + x^2 + x + 1)" /> で、<InlineMath math="\alpha^3 - 1 \ne 0" /> なので、<InlineMath math="\alpha^3" /> は <InlineMath math="x^4 + x^3 + x^2 + x + 1" /> の根である。</p>
                        <p><InlineMath math="\alpha^3" /> の共役は <InlineMath math="\alpha^3, \alpha^6, \alpha^{12}, \alpha^9" /> の 4 個で、最小多項式の次数は 4 である。したがって、最小多項式は、この 4 次式 <InlineMath math="x^4 + x^3 + x^2 + x + 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>2 元で <InlineMath math="n = 15" />、<InlineMath math="t = 3" /> の狭義の BCH 符号の生成多項式は <InlineMath math="g = m_\alpha m_{\alpha^3} m_{\alpha^5}" /> である。<InlineMath math="m_\alpha, m_{\alpha^3}, m_{\alpha^5}" /> の次数が 4, 4, 2 であることを使って、符号の次元と、最小距離の下界を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\deg g = 4 + 4 + 2 = 10" /> なので、次元は <InlineMath math="15 - 10 = 5" /> である。根 <InlineMath math="\alpha, \ldots, \alpha^6" /> は連続する 6 個（<InlineMath math="m_{\alpha^2} = m_{\alpha^4} = m_\alpha" />、<InlineMath math="m_{\alpha^6} = m_{\alpha^3}" />）なので、BCH 限界により <InlineMath math="d \ge 7" /> で、<InlineMath math="[15, 5, \ge 7]" /> 符号である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>長さ 7 の 2 元巡回符号で、根の集合が <InlineMath math="Z = \{1, 2, 4\}" /> のものと、<InlineMath math="Z = \{0, 1, 2, 4\}" /> のものについて、BCH 限界から得られる最小距離の下界を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Z = \{1, 2, 4\}" /> では、連続する根 <InlineMath math="\alpha, \alpha^2" /> があり、<InlineMath math="\delta = 3" /> で、<InlineMath math="d \ge 3" /> である。</p>
                        <p><InlineMath math="Z = \{0, 1, 2, 4\}" /> では、連続する根 <InlineMath math="\alpha^0, \alpha^1, \alpha^2" /> があり、<InlineMath math="\delta = 4" /> で、<InlineMath math="d \ge 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\mathbb{F}_{16} = \mathbb{F}_2[x]/(x^4 + x + 1)" />（<InlineMath math="\alpha" /> は <InlineMath math="x" /> の類）で、2 元 <InlineMath math="[15, 7, 5]" /> BCH 符号の符号語に、位置 0 と 1 の誤りが入った。シンドロームは <InlineMath math="S_1 = 1 + \alpha = \alpha^4" />、<InlineMath math="S_3 = 1 + \alpha^3 = \alpha^{14}" /> である。<InlineMath math="\sigma_1 = S_1" />、<InlineMath math="\sigma_2 = (S_3 + S_1^3)/S_1" /> から、<InlineMath math="\sigma(x)" /> を求め、根を調べて誤りの位置を確かめよ。ただし、<InlineMath math="\alpha^4 = \alpha + 1" /> を使ってよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S_1^3 = \alpha^{12}" /> で、<InlineMath math="S_3 + S_1^3 = \alpha^{14} + \alpha^{12} = \alpha^5" /> である（<InlineMath math="\alpha^{14} = \alpha^3 + 1,\ \alpha^{12} = \alpha^3 + \alpha^2 + \alpha + 1,\ \alpha^5 = \alpha^2 + \alpha" /> による）。よって <InlineMath math="\sigma_2 = \alpha^5/\alpha^4 = \alpha" /> で、<InlineMath math="\sigma(x) = 1 + \alpha^4 x + \alpha x^2" /> である。</p>
                        <p><InlineMath math="x = 1 = \alpha^{-0}" /> で、<InlineMath math="\sigma(1) = 1 + \alpha^4 + \alpha = 1 + (\alpha + 1) + \alpha = 0" /> である。<InlineMath math="x = \alpha^{-1} = \alpha^{14}" /> で、<InlineMath math="\sigma(\alpha^{14}) = 1 + \alpha^{18} + \alpha^{29} = 1 + \alpha^3 + \alpha^{14} = 1 + \alpha^3 + (\alpha^3 + 1) = 0" /> である。したがって、根は <InlineMath math="\alpha^{-0}, \alpha^{-1}" /> で、誤りの位置は 0 と 1 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="\mathbb{F}_2" /> の列 <InlineMath math="S = (1, 0, 0, 1, 0, 1, 1)" /> に、バーレカンプ＝マッシーのアルゴリズムを適用して、この列を生成する最短の LFSR <InlineMath math="(C(x), L)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>各ステップの不一致量 <InlineMath math="\Delta_n" />、更新後の <InlineMath math="C(x)" />、<InlineMath math="L" /> は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} n = 1:\ & \Delta = 1,\ C = 1 + x,\ L = 1, \\ n = 2:\ & \Delta = 1,\ C = 1,\ L = 1, \\ n = 3:\ & \Delta = 0,\ C = 1,\ L = 1, \\ n = 4:\ & \Delta = 1,\ C = 1 + x^3,\ L = 3, \\ n = 5:\ & \Delta = 0,\ C = 1 + x^3,\ L = 3, \\ n = 6:\ & \Delta = 1,\ C = 1 + x^2 + x^3,\ L = 3, \\ n = 7:\ & \Delta = 0,\ C = 1 + x^2 + x^3,\ L = 3 \end{aligned}" />
                        <p>したがって、<InlineMath math="C(x) = 1 + x^2 + x^3" />、<InlineMath math="L = 3" /> で、<InlineMath math="S_l = S_{l-2} + S_{l-3}" /> である。実際、<InlineMath math="S_4 = S_2 + S_1 = 1" />、<InlineMath math="S_5 = S_3 + S_2 = 0" />、<InlineMath math="S_6 = S_4 + S_3 = 1" />、<InlineMath math="S_7 = S_5 + S_4 = 1" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="\mathbb{F}_7" /> 上の <InlineMath math="[6, 2, 5]_7" /> 符号（<InlineMath math="\alpha = 3" />、<InlineMath math="t = 2" />）の零語に、位置 2 の誤り（値 3）が入り、<InlineMath math="y = (0, 0, 3, 0, 0, 0)" /> が受信された。シンドローム、誤り位置多項式、誤り評価多項式を求め、フォーニーの公式で誤り値が 3 になることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X = \alpha^2 = 2" />、<InlineMath math="Y = 3" /> で、<InlineMath math="S_l = 3 \cdot 2^l" /> である。<InlineMath math="(S_1, S_2, S_3, S_4) = (6, 5, 3, 6)" /> で、<InlineMath math="S(x) = 6 + 5x + 3x^2 + 6x^3" /> である。</p>
                        <p>誤り位置多項式は <InlineMath math="\sigma = 1 - 2x = 1 + 5x" /> である。<InlineMath math="S(x) \sigma(x) \bmod x^4" /> の係数は、<InlineMath math="x^0: 6" />、<InlineMath math="x^1: 5 + 5 \cdot 6 = 35 = 0" />、<InlineMath math="x^2: 3 + 5 \cdot 5 = 28 = 0" />、<InlineMath math="x^3: 6 + 5 \cdot 3 = 21 = 0" /> なので、<InlineMath math="\Omega = 6" /> である。</p>
                        <p><InlineMath math="\sigma'(x) = 5" /> で、フォーニーの公式により、<InlineMath math="Y = -\Omega/\sigma' = -6/5 = -6 \cdot 3 = -18 \equiv 3" /> である（<InlineMath math="5^{-1} = 3" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="f \in \mathbb{F}_2[x]" /> について、<InlineMath math="f(\beta) = 0" /> ならば <InlineMath math="f(\beta^2) = 0" /> であることを証明せよ。これを使って、<InlineMath math="\mathbb{F}_{2^m}" /> の元 <InlineMath math="\beta" /> について、<InlineMath math="m_{\beta^2} = m_\beta" /> であることを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = \sum a_i x^i" />（<InlineMath math="a_i \in \mathbb{F}_2" />）とすると、標数 2 で <InlineMath math="(u + v)^2 = u^2 + v^2" /> で、<InlineMath math="a_i^2 = a_i" /> なので、次の式が成り立つ。</p>
                        <BlockMath math="f(\beta)^2 = \sum a_i^2 \beta^{2i} = \sum a_i (\beta^2)^i = f(\beta^2)" />
                        <p><InlineMath math="f(\beta) = 0" /> なら、<InlineMath math="f(\beta^2) = f(\beta)^2 = 0" /> である。</p>
                        <p>最小多項式 <InlineMath math="m_\beta" /> に適用すると、<InlineMath math="m_\beta(\beta^2) = 0" /> で、<InlineMath math="m_{\beta^2} \mid m_\beta" /> である。<InlineMath math="m_\beta" /> は既約なので、<InlineMath math="m_{\beta^2}" />（モニックで次数が正）は <InlineMath math="m_\beta" /> に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="v = 1" /> 個の誤り（位置 <InlineMath math="X" />、値 <InlineMath math="Y \ne 0" />）があるとき、<InlineMath math="S_l = Y X^l" /> である。<InlineMath math="t \ge 2" /> のとき、ハンケル行列 <InlineMath math="M_1 = (S_1)" /> が正則で、<InlineMath math="M_2 = \begin{pmatrix} S_1 & S_2 \\ S_2 & S_3 \end{pmatrix}" /> が特異であることを、直接の計算で証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M_1 = (S_1) = (YX)" /> で、<InlineMath math="Y \ne 0" />、<InlineMath math="X \ne 0" /> なので、<InlineMath math="M_1" /> は正則である。</p>
                        <p><InlineMath math="M_2" /> の行列式は、次のとおりである。</p>
                        <BlockMath math="S_1 S_3 - S_2^2 = (YX)(YX^3) - (YX^2)^2 = Y^2 X^4 - Y^2 X^4 = 0" />
                        <p>したがって、<InlineMath math="M_2" /> は特異である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="v = 2" />、誤り位置 <InlineMath math="X_1, X_2" /> の誤り位置多項式 <InlineMath math="\sigma(x) = (1 - X_1 x)(1 - X_2 x) = 1 + \sigma_1 x + \sigma_2 x^2" /> について、<InlineMath math="p_l = X_1^l + X_2^l" /> とおく。<InlineMath math="\sigma_1 = -p_1" />、<InlineMath math="2\sigma_2 = p_1^2 - p_2" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p>展開すると、<InlineMath math="\sigma(x) = 1 - (X_1 + X_2) x + X_1 X_2 x^2" /> で、<InlineMath math="\sigma_1 = -(X_1 + X_2) = -p_1" />、<InlineMath math="\sigma_2 = X_1 X_2" /> である。</p>
                        <p><InlineMath math="p_1^2 - p_2 = (X_1 + X_2)^2 - (X_1^2 + X_2^2) = 2X_1 X_2 = 2\sigma_2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
