import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_1_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>ハールのスケーリング関数 <InlineMath math="\varphi = \mathbf{1}_{[0, 1)}" /> では、<InlineMath math="\varphi(x) = \varphi(2x) + \varphi(2x - 1)" /> が成り立つ。これを <InlineMath math="\displaystyle \varphi(x) = \sqrt{2}\displaystyle \sum_kh_k\varphi(2x - k)" /> の形に書いて <InlineMath math="h_k" /> を求め、<InlineMath math="\displaystyle m_0(\xi) = \dfrac{1}{\sqrt{2}}\displaystyle \sum_kh_ke^{-ik\xi}" /> が <InlineMath math="|m_0(\xi)|^2 + |m_0(\xi + \pi)|^2 = 1" /> を満たすことを確かめよ。（Corollary 6.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sqrt{2}h_0 = \sqrt{2}h_1 = 1" /> なので、<InlineMath math="h_0 = h_1 = \dfrac{1}{\sqrt{2}}" /> で、他の <InlineMath math="h_k" /> は <InlineMath math="0" /> である。したがって、次を得る。</p>
                        <BlockMath math="m_0(\xi) = \frac{1 + e^{-i\xi}}{2}" />
                        <p><InlineMath math="|1 + e^{-i\xi}|^2 = 2 + 2\cos\xi" /> なので、<InlineMath math="|m_0(\xi)|^2 = \dfrac{1 + \cos\xi}{2} = \cos^2\dfrac{\xi}{2}" /> である。<InlineMath math="\xi" /> を <InlineMath math="\xi + \pi" /> に置き換えると、<InlineMath math="|m_0(\xi + \pi)|^2 = \dfrac{1 - \cos\xi}{2} = \sin^2\dfrac{\xi}{2}" /> である。よって、和は <InlineMath math="\cos^2\dfrac{\xi}{2} + \sin^2\dfrac{\xi}{2} = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="\varphi = \mathbf{1}_{[0, 1)}" /> のフーリエ変換は <InlineMath math="\hat{\varphi}(\xi) = \dfrac{1 - e^{-i\xi}}{i\xi}" /> である。公式 <InlineMath math="\displaystyle \sum_{k \in \mathbb{Z}}\frac{1}{(z + \pi k)^2} = \frac{1}{\sin^2z}" /> を使って、<InlineMath math="\displaystyle \sum_{k \in \mathbb{Z}}|\hat{\varphi}(\xi + 2\pi k)|^2 = 1" /> を示せ。（Theorem 6.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|1 - e^{-i\xi}|^2 = 2 - 2\cos\xi = 4\sin^2\dfrac{\xi}{2}" /> なので、<InlineMath math="|\hat{\varphi}(\xi)|^2 = \dfrac{4\sin^2(\xi/2)}{\xi^2}" /> である。<InlineMath math="e^{-i2\pi k} = 1" /> により、<InlineMath math="\sin^2" /> は <InlineMath math="\xi \mapsto \xi + 2\pi k" /> で変わらないので、次を得る。</p>
                        <BlockMath math="\begin{aligned}\sum_k|\hat{\varphi}(\xi + 2\pi k)|^2 &= \sin^2\frac{\xi}{2}\sum_k\frac{4}{(\xi + 2\pi k)^2} \\ &= \sin^2\frac{\xi}{2}\sum_k\frac{1}{(\xi/2 + \pi k)^2}\end{aligned}" />
                        <p>公式を <InlineMath math="z = \xi/2" /> で使うと、右辺は <InlineMath math="\sin^2\dfrac{\xi}{2}\cdot\dfrac{1}{\sin^2(\xi/2)} = 1" /> である（<InlineMath math="\xi \notin 2\pi\mathbb{Z}" /> で成り立つ。残りは測度 <InlineMath math="0" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>ハールのフィルター <InlineMath math="h = \left(\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)" />（<InlineMath math="h_0, h_1" />）と <InlineMath math="g_l = (-1)^lh_{1 - l}" /> について、<InlineMath math="a_{1, k}" />（<InlineMath math="k = 0, 1, 2, 3" />）が順に <InlineMath math="4, 2, 5, 1" /> であるとする。分解の式 <InlineMath math="\displaystyle a_{0,k} = \displaystyle \sum_lh_la_{1, 2k + l}" />、<InlineMath math="\displaystyle d_{0,k} = \displaystyle \sum_lg_la_{1, 2k + l}" /> で <InlineMath math="a_{0,k}" />、<InlineMath math="d_{0,k}" />（<InlineMath math="k = 0, 1" />）を求め、再構成の式 <InlineMath math="\displaystyle a_{1,n} = \displaystyle \sum_kh_{n - 2k}a_{0,k} + \sum_kg_{n - 2k}d_{0,k}" /> で、もとの値が戻ることを確かめよ。（Theorem 6.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_0 = h_1 = \dfrac{1}{\sqrt{2}}" />、<InlineMath math="g_1 = -h_0 = -\dfrac{1}{\sqrt{2}}" /> である。分解は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned}a_{0,0} &= \frac{4 + 2}{\sqrt{2}} = 3\sqrt{2}, & d_{0,0} &= \frac{4 - 2}{\sqrt{2}} = \sqrt{2} \\ a_{0,1} &= \frac{5 + 1}{\sqrt{2}} = 3\sqrt{2}, & d_{0,1} &= \frac{5 - 1}{\sqrt{2}} = 2\sqrt{2}\end{aligned}" />
                        <p>再構成では、<InlineMath math="n = 0, 1" /> には <InlineMath math="k = 0" /> の項だけが、<InlineMath math="n = 2, 3" /> には <InlineMath math="k = 1" /> の項だけが寄与する。<InlineMath math="a_{1,0} = \dfrac{3\sqrt{2} + \sqrt{2}}{\sqrt{2}} = 4" />、<InlineMath math="a_{1,1} = \dfrac{3\sqrt{2} - \sqrt{2}}{\sqrt{2}} = 2" />、<InlineMath math="a_{1,2} = \dfrac{3\sqrt{2} + 2\sqrt{2}}{\sqrt{2}} = 5" />、<InlineMath math="a_{1,3} = \dfrac{3\sqrt{2} - 2\sqrt{2}}{\sqrt{2}} = 1" /> となり、もとの <InlineMath math="4, 2, 5, 1" /> に戻る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>ドベシーの <InlineMath math="N = 2" /> のフィルター <InlineMath math="h = \dfrac{1}{4\sqrt{2}}\bigl(1 + \sqrt{3},\ 3 + \sqrt{3},\ 3 - \sqrt{3},\ 1 - \sqrt{3}\bigr)" /> について、次を確かめよ。</p>
                    <p>(1) <InlineMath math="\displaystyle \sum_kh_k = \sqrt{2}" />、<InlineMath math="\displaystyle \sum_kh_k^2 = 1" /> である。</p>
                    <p>(2) <InlineMath math="\displaystyle \sum_kh_kh_{k + 2} = 0" /> である。</p>
                    <p>(3) <InlineMath math="\displaystyle \sum_k(-1)^kh_k = 0" />、<InlineMath math="\displaystyle \sum_k(-1)^kkh_k = 0" /> である（<InlineMath math="m_0" /> が <InlineMath math="\xi = \pi" /> で 2 位の零点をもつことの確認）。（Theorem 6.3-1）</p>
                    <ExerciseSolution>
                        <p>(1) 分子の和は <InlineMath math="(1 + \sqrt{3}) + (3 + \sqrt{3}) + (3 - \sqrt{3}) + (1 - \sqrt{3}) = 8" /> で、<InlineMath math="\dfrac{8}{4\sqrt{2}} = \sqrt{2}" /> である。分子の 2 乗の和は、次のとおりである。</p>
                        <BlockMath math="(4 + 2\sqrt{3}) + (12 + 6\sqrt{3}) + (12 - 6\sqrt{3}) + (4 - 2\sqrt{3}) = 32" />
                        <p><InlineMath math="\dfrac{32}{(4\sqrt{2})^2} = \dfrac{32}{32} = 1" /> である。</p>
                        <p>(2) 分子で、<InlineMath math="(1 + \sqrt{3})(3 - \sqrt{3}) + (3 + \sqrt{3})(1 - \sqrt{3}) = 2\sqrt{3} + (-2\sqrt{3}) = 0" /> である。</p>
                        <p>(3) 分子で、交代和は <InlineMath math="(1 + \sqrt{3}) - (3 + \sqrt{3}) + (3 - \sqrt{3}) - (1 - \sqrt{3}) = 0" /> である。<InlineMath math="k" /> で重みをつけた交代和は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned}&-(3 + \sqrt{3}) + 2(3 - \sqrt{3}) - 3(1 - \sqrt{3}) \\ &= -3 - \sqrt{3} + 6 - 2\sqrt{3} - 3 + 3\sqrt{3} = 0\end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>自然数 <InlineMath math="N" /> に対し、<InlineMath math="(1 - y)^NP_N(y) + y^NP_N(1 - y) = 1" /> を満たす次数 <InlineMath math="N - 1" /> 以下の多項式 <InlineMath math="P_N" /> は、<InlineMath math="\displaystyle P_N(y) = \displaystyle \sum_{k=0}^{N-1}\binom{N - 1 + k}{k}y^k" /> で与えられる。<InlineMath math="N = 2" /> と <InlineMath math="N = 3" /> について、この式が成り立つことを、展開して確かめよ。（Lemma 6.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N = 2" /> では、<InlineMath math="P_2(y) = 1 + 2y" /> で、次を得る。</p>
                        <BlockMath math="\begin{aligned}(1 - y)^2(1 + 2y) &= 1 - 3y^2 + 2y^3 \\ y^2P_2(1 - y) &= y^2(3 - 2y) = 3y^2 - 2y^3\end{aligned}" />
                        <p>和は <InlineMath math="1" /> である。<InlineMath math="N = 3" /> では、<InlineMath math="P_3(y) = 1 + 3y + 6y^2" /> で、次を得る。</p>
                        <BlockMath math="\begin{aligned}(1 - y)^3(1 + 3y + 6y^2) &= 1 - 10y^3 + 15y^4 - 6y^5 \\ y^3P_3(1 - y) &= y^3(10 - 15y + 6y^2)\end{aligned}" />
                        <p><InlineMath math="P_3(1 - y) = 1 + 3(1 - y) + 6(1 - y)^2 = 10 - 15y + 6y^2" /> を使った。和は <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="\psi \in L^2(\mathbb{R})" /> と <InlineMath math="f \in L^2(\mathbb{R})" /> について、連続ウェーブレット変換を <InlineMath math="W_\psi f(a, b) = \dfrac{1}{\sqrt{|a|}}\displaystyle \int f(x)\,\overline{\psi\!\left(\dfrac{x - b}{a}\right)}\, dx" /> とする。次を示せ。</p>
                    <p>(1) <InlineMath math="c \in \mathbb{R}" /> とし、<InlineMath math="g(x) = f(x - c)" /> とおくと、<InlineMath math="W_\psi g(a, b) = W_\psi f(a, b - c)" /> である。</p>
                    <p>(2) <InlineMath math="\lambda > 0" /> とし、<InlineMath math="g(x) = f(x/\lambda)" /> とおくと、<InlineMath math="W_\psi g(a, b) = \sqrt{\lambda}\,W_\psi f\!\left(\dfrac{a}{\lambda}, \dfrac{b}{\lambda}\right)" /> である。（Definition 6.4-1）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x = y + c" /> と置換すると、次を得る。</p>
                        <BlockMath math="W_\psi g(a, b) = \frac{1}{\sqrt{|a|}}\int f(y)\,\overline{\psi\!\left(\frac{y - (b - c)}{a}\right)}\, dy" />
                        <p>これは <InlineMath math="W_\psi f(a, b - c)" /> である。</p>
                        <p>(2) <InlineMath math="x = \lambda y" /> と置換すると、<InlineMath math="dx = \lambda\, dy" /> で、次を得る。</p>
                        <BlockMath math="\begin{aligned}W_\psi g(a, b) &= \frac{\lambda}{\sqrt{|a|}}\int f(y)\,\overline{\psi\!\left(\frac{y - b/\lambda}{a/\lambda}\right)}\, dy \\ &= \frac{\lambda}{\sqrt{|a|}}\sqrt{\frac{|a|}{\lambda}}\,W_\psi f\!\left(\frac{a}{\lambda}, \frac{b}{\lambda}\right)\end{aligned}" />
                        <p><InlineMath math="\dfrac{\lambda}{\sqrt{|a|}}\sqrt{\dfrac{|a|}{\lambda}} = \sqrt{\lambda}" /> なので、主張を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="\psi(x) = xe^{-x^2/2}" /> とする。<InlineMath math="\hat{\psi}(\xi) = -i\sqrt{2\pi}\,\xi e^{-\xi^2/2}" /> であることを使って、<InlineMath math="\psi" /> が許容的であることを示し、<InlineMath math="C_\psi = \displaystyle \int\dfrac{|\hat{\psi}(\xi)|^2}{|\xi|}\, d\xi" /> を求めよ。また、<InlineMath math="\displaystyle \int\psi = 0" /> であることを確かめよ。（Definition 6.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|\hat{\psi}(\xi)|^2 = 2\pi\xi^2e^{-\xi^2}" /> なので、次を得る。</p>
                        <BlockMath math="\begin{aligned}C_\psi &= 2\pi\int_{\mathbb{R}}|\xi|e^{-\xi^2}\, d\xi \\ &= 4\pi\int_0^\infty\xi e^{-\xi^2}\, d\xi = 4\pi\cdot\frac{1}{2} = 2\pi\end{aligned}" />
                        <p>これは有限なので、<InlineMath math="\psi" /> は許容的である。また、<InlineMath math="\psi" /> は奇関数で、<InlineMath math="\displaystyle \int|\psi| < \infty" /> なので、<InlineMath math="\displaystyle \int\psi = 0" /> である（<InlineMath math="\hat{\psi}(0) = 0" /> からも分かる）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>実数列 <InlineMath math="(h_k)" /> は、有限個を除いて <InlineMath math="0" /> であるとし、<InlineMath math="\displaystyle m_0(\xi) = \dfrac{1}{\sqrt{2}}\displaystyle \sum_kh_ke^{-ik\xi}" /> が、ほとんどすべての <InlineMath math="\xi" /> で <InlineMath math="|m_0(\xi)|^2 + |m_0(\xi + \pi)|^2 = 1" /> を満たすとする。このとき、すべての整数 <InlineMath math="l" /> について、次が成り立つことを証明せよ。</p>
                    <BlockMath math="\sum_kh_kh_{k - 2l} = \delta_{l0}" />
                    <p>ここで、<InlineMath math="\delta_{l0}" /> は、<InlineMath math="l = 0" /> のとき <InlineMath math="1" />、<InlineMath math="l \ne 0" /> のとき <InlineMath math="0" /> である。（Corollary 6.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|m_0(\xi)|^2 = m_0(\xi)\overline{m_0(\xi)}" /> を展開すると、次を得る。</p>
                        <BlockMath math="|m_0(\xi)|^2 = \frac{1}{2}\sum_{k, k'}h_kh_{k'}e^{-i(k - k')\xi}" />
                        <p><InlineMath math="\xi" /> を <InlineMath math="\xi + \pi" /> に置き換えると、各項に <InlineMath math="e^{-i(k - k')\pi} = (-1)^{k - k'}" /> が掛かる。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned}&|m_0(\xi)|^2 + |m_0(\xi + \pi)|^2 \\ &= \sum_{k - k'\text{ 偶数}}h_kh_{k'}e^{-i(k - k')\xi}\end{aligned}" />
                        <p><InlineMath math="k - k' = 2l" /> とおくと、右辺は <InlineMath math="\displaystyle \sum_le^{-2il\xi}\sum_kh_kh_{k - 2l}" /> という有限和の三角多項式である。これが定数 <InlineMath math="1" /> に等しいので、三角多項式の係数の一意性（フーリエ係数の一意性）により、<InlineMath math="e^{-2il\xi}" /> の係数は、<InlineMath math="l = 0" /> で <InlineMath math="1" />、<InlineMath math="l \ne 0" /> で <InlineMath math="0" /> である。よって、<InlineMath math="\displaystyle \sum_kh_kh_{k - 2l} = \delta_{l0}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>ハールのウェーブレット <InlineMath math="\psi = \mathbf{1}_{[0, 1/2)} - \mathbf{1}_{[1/2, 1)}" /> と、<InlineMath math="\psi_{j,k}(x) = 2^{j/2}\psi(2^jx - k)" />（<InlineMath math="j, k \in \mathbb{Z}" />）について、<InlineMath math="\langle\psi_{j,k}, \psi_{j',k'}\rangle = \delta_{jj'}\delta_{kk'}" /> が成り立つこと、すなわち、<InlineMath math="\{\psi_{j,k}\}" /> が <InlineMath math="L^2(\mathbb{R})" /> の正規直交系であることを証明せよ。（Definition 6.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\psi_{j,k}" /> は、ダイアディックな区間 <InlineMath math="I_{j,k} = [k2^{-j}, (k + 1)2^{-j})" /> に台をもつ。前半と後半の半分では、値は <InlineMath math="+2^{j/2}" /> と <InlineMath math="-2^{j/2}" /> である。</p>
                        <p>まず、<InlineMath math="\|\psi_{j,k}\|_2^2 = 2^j\cdot|I_{j,k}| = 1" /> である。</p>
                        <p>次に、<InlineMath math="(j, k) \ne (j', k')" /> とする。ダイアディックな区間は、入れ子になるか、互いに素である。台 <InlineMath math="I_{j,k}" /> と <InlineMath math="I_{j',k'}" /> が互いに素なら、内積は <InlineMath math="0" /> である。そうでなければ、<InlineMath math="j \ne j'" /> としてよい（<InlineMath math="j = j'" /> なら、同じ長さのダイアディックな区間は一致するか互いに素なので、<InlineMath math="k = k'" /> となり、仮定に反する）。対称性により、<InlineMath math="j < j'" /> とすると、<InlineMath math="I_{j', k'} \subset I_{j,k}" /> である。<InlineMath math="I_{j',k'}" /> は、<InlineMath math="I_{j,k}" /> の前半か後半のどちらかに含まれる（長さが <InlineMath math="2^{-j'} \le 2^{-j-1}" /> で、ダイアディックだから）。その半分では、<InlineMath math="\psi_{j,k}" /> は定数 <InlineMath math="c" /> なので、次を得る。</p>
                        <BlockMath math="\begin{aligned}\langle\psi_{j,k}, \psi_{j',k'}\rangle &= c\int\psi_{j',k'}\, dx \\ &= c\cdot2^{j'/2}\cdot2^{-j'}\int\psi = 0\end{aligned}" />
                        <p>ここで、<InlineMath math="\displaystyle \int\psi = \dfrac{1}{2} - \dfrac{1}{2} = 0" /> を使った。よって、<InlineMath math="\{\psi_{j,k}\}" /> は正規直交系である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>実数列 <InlineMath math="(h_k)" /> は、有限個を除いて <InlineMath math="0" /> であり、<InlineMath math="\displaystyle \sum_kh_kh_{k + 2l} = \delta_{l0}" />（すべての <InlineMath math="l \in \mathbb{Z}" />）を満たすとする。<InlineMath math="g_l = (-1)^lh_{1 - l}" /> とおき、<InlineMath math="e_k = (h_{n - 2k})_{n \in \mathbb{Z}}" />、<InlineMath math="f_k = (g_{n - 2k})_{n \in \mathbb{Z}}" />（<InlineMath math="k \in \mathbb{Z}" />）とする。このとき、<InlineMath math="\{e_k\}_{k} \cup \{f_k\}_{k}" /> は、<InlineMath math="\ell^2(\mathbb{Z})" /> の正規直交系であることを証明せよ。（Theorem 6.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e_k" /> どうしの内積は、<InlineMath math="m = n - 2k'" /> と置換すると、次のとおりである。</p>
                        <BlockMath math="\begin{aligned}\langle e_k, e_{k'}\rangle &= \sum_nh_{n - 2k}h_{n - 2k'} \\ &= \sum_mh_mh_{m + 2(k' - k)} = \delta_{kk'}\end{aligned}" />
                        <p><InlineMath math="f_k" /> どうしについて、まず <InlineMath math="\displaystyle \sum_lg_lg_{l + 2p}" /> を計算する。<InlineMath math="g_lg_{l + 2p} = (-1)^l(-1)^{l + 2p}h_{1 - l}h_{1 - l - 2p} = h_{1 - l}h_{1 - l - 2p}" /> で、<InlineMath math="k = 1 - l" /> と置換すると、<InlineMath math="\displaystyle \sum_lg_lg_{l + 2p} = \sum_kh_kh_{k - 2p} = \delta_{p0}" /> である。よって、<InlineMath math="\langle f_k, f_{k'}\rangle = \delta_{kk'}" /> である。</p>
                        <p>最後に、<InlineMath math="\langle e_k, f_{k'}\rangle" /> を計算する。<InlineMath math="m = n - 2k" /> と置換し、<InlineMath math="p = k - k'" /> とおくと、次を得る。</p>
                        <BlockMath math="\langle e_k, f_{k'}\rangle = \sum_mh_mg_{m + 2p} = \sum_m(-1)^mh_mh_{1 - m - 2p}" />
                        <p>ここで、<InlineMath math="m \mapsto m' = 1 - 2p - m" /> は、和の添字の入れ替え（対合）で、固定点を持たない（<InlineMath math="2m = 1 - 2p" /> は整数解を持たない）。<InlineMath math="m" /> と <InlineMath math="m'" /> では、<InlineMath math="(-1)^{m'} = (-1)^{1 - m} = -(-1)^m" /> で、<InlineMath math="h_mh_{1 - m - 2p} = h_mh_{m'}" /> は同じなので、対応する 2 項が打ち消し合う。したがって、和は <InlineMath math="0" /> である。以上により、系は正規直交系である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
