import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_1_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="n = 1" /> とし、<InlineMath math="\langle \xi \rangle = (1 + \xi^2)^{1/2}" /> とおく。記号 <InlineMath math="a(x, \xi) = \xi\sin x" /> が、すべての <InlineMath math="\alpha, \beta \ge 0" /> について <InlineMath math="|\partial_\xi^\alpha\partial_x^\beta a| \le C_{\alpha\beta}\langle \xi \rangle^{1 - \alpha}" /> を満たすこと（すなわち <InlineMath math="a \in S^1_{1, 0}" />）を確かめよ。（Definition 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\partial_x^\beta a" /> は、<InlineMath math="\xi" /> に <InlineMath math="\pm\sin x" /> または <InlineMath math="\pm\cos x" /> を掛けたものなので、<InlineMath math="\alpha = 0" /> のとき、<InlineMath math="|\partial_x^\beta a| \le |\xi| \le \langle \xi \rangle" /> である。<InlineMath math="\alpha = 1" /> のとき、<InlineMath math="\partial_\xi\partial_x^\beta a = \pm\sin x" /> または <InlineMath math="\pm\cos x" /> なので、絶対値は <InlineMath math="1 = \langle \xi \rangle^{0}" /> 以下である。<InlineMath math="\alpha \ge 2" /> のとき、<InlineMath math="\xi" /> の 2 階以上の微分は <InlineMath math="0" /> である。よって、<InlineMath math="C_{\alpha\beta} = 1" /> ととれて、<InlineMath math="a \in S^1_{1, 0}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="n = 1" /> とし、記号 <InlineMath math="a(x, \xi) = \xi^2" /> を考える。<InlineMath math="\operatorname{Op}(a)u(x) = \dfrac{1}{2\pi}\displaystyle \int e^{ix\xi}\xi^2\hat{u}(\xi)\, d\xi" /> は、<InlineMath math="-u''" /> に等しいことを示せ。また、<InlineMath math="u(x) = e^{-x^2/2}" /> について <InlineMath math="\operatorname{Op}(a)u" /> を求めよ。（Definition 5.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\widehat{u''}(\xi) = (i\xi)^2\hat{u}(\xi) = -\xi^2\hat{u}(\xi)" /> なので、<InlineMath math="\xi^2\hat{u} = -\widehat{u''}" /> である。フーリエ逆変換により、<InlineMath math="\operatorname{Op}(a)u = -u''" /> を得る。</p>
                        <p><InlineMath math="u = e^{-x^2/2}" /> では、<InlineMath math="u' = -xe^{-x^2/2}" />、<InlineMath math="u'' = (x^2 - 1)e^{-x^2/2}" /> なので、次を得る。</p>
                        <BlockMath math="\operatorname{Op}(a)u(x) = (1 - x^2)e^{-x^2/2}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="n = 1" /> とし、<InlineMath math="a(x, \xi) = \xi" />、<InlineMath math="b(x, \xi) = x" /> とする。<InlineMath math="\operatorname{Op}(a) = D = -i\dfrac{d}{dx}" /> であり、<InlineMath math="\operatorname{Op}(b)" /> は <InlineMath math="x" /> を掛ける作用素である。合成 <InlineMath math="\operatorname{Op}(a)\operatorname{Op}(b)" /> の記号を直接計算し、公式 <InlineMath math="\displaystyle c \sim \displaystyle \sum_\alpha\dfrac{1}{\alpha!}\partial_\xi^\alpha a\, D_x^\alpha b" /> の結果（<InlineMath math="D_x = -i\partial_x" />）と一致することを確かめよ。（Theorem 5.3-1）</p>
                    <ExerciseSolution>
                        <p>直接計算すると、次を得る。</p>
                        <BlockMath math="D(xu) = -i(xu)' = xDu - iu" />
                        <p><InlineMath math="\operatorname{Op}(x\xi)u = xDu" /> なので、<InlineMath math="D(xu) = \operatorname{Op}(x\xi - i)u" /> であり、合成の記号は <InlineMath math="x\xi - i" /> である。</p>
                        <p>公式では、<InlineMath math="\alpha = 0" /> の項が <InlineMath math="ab = x\xi" /> で、<InlineMath math="\alpha = 1" /> の項が <InlineMath math="\partial_\xi a\cdot D_xb = 1\cdot(-i)(1) = -i" /> である。<InlineMath math="\alpha \ge 2" /> では <InlineMath math="\partial_\xi^\alpha a = 0" /> である。したがって、和は <InlineMath math="x\xi - i" /> となり、直接計算と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="n = 1" /> とし、<InlineMath math="a(x, \xi) = \xi^2 + \cos x" /> とする。次を示せ。</p>
                    <p>(1) <InlineMath math="|\xi| \ge \sqrt{3}" /> ならば <InlineMath math="|a(x, \xi)| \ge \dfrac{1}{2}\langle \xi \rangle^2" /> である（よって <InlineMath math="a" /> は 2 階の楕円型である）。</p>
                    <p>(2) <InlineMath math="|\xi| \ge \sqrt{3}" /> で <InlineMath math="b_0 = \dfrac{1}{a}" /> とおくと、<InlineMath math="|b_0| \le 2\langle \xi \rangle^{-2}" />、<InlineMath math="|\partial_\xi b_0| \le C\langle \xi \rangle^{-3}" />、<InlineMath math="|\partial_xb_0| \le C\langle \xi \rangle^{-4}" /> が成り立つ。（Definition 5.4-1）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="|\xi| \ge \sqrt{3}" /> のとき、<InlineMath math="\xi^2 \ge 3" /> なので、<InlineMath math="a \ge \xi^2 - 1" /> であり、次が成り立つ。</p>
                        <BlockMath math="\xi^2 - 1 - \frac{1 + \xi^2}{2} = \frac{\xi^2 - 3}{2} \ge 0" />
                        <p>よって、<InlineMath math="|a| \ge \dfrac{1}{2}(1 + \xi^2) = \dfrac{1}{2}\langle \xi \rangle^2" /> である。</p>
                        <p>(2) (1) により <InlineMath math="|b_0| = \dfrac{1}{|a|} \le 2\langle \xi \rangle^{-2}" /> である。次に、<InlineMath math="\partial_\xi b_0 = -\dfrac{2\xi}{a^2}" /> で、<InlineMath math="|\xi| \le \langle \xi \rangle" /> と (1) から、<InlineMath math="|\partial_\xi b_0| \le 2\langle \xi \rangle\cdot 4\langle \xi \rangle^{-4} = 8\langle \xi \rangle^{-3}" /> である。また、<InlineMath math="\partial_xb_0 = \dfrac{\sin x}{a^2}" /> なので、<InlineMath math="|\partial_xb_0| \le 4\langle \xi \rangle^{-4}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="n = 1" /> とし、<InlineMath math="u(x) = e^{-|x|}" /> とする。<InlineMath math="\hat{u}(\xi) = \dfrac{2}{1 + \xi^2}" /> であることを用いて、ソボレフ空間 <InlineMath math="H^s(\mathbb{R})" />（ノルム <InlineMath math="\|u\|_{H^s}^2 = \dfrac{1}{2\pi}\displaystyle \int\langle \xi \rangle^{2s}|\hat{u}(\xi)|^2\, d\xi" />）に <InlineMath math="u" /> が属するための必要十分条件が <InlineMath math="s < 3/2" /> であることを示せ。（Definition 5.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\langle \xi \rangle^{2s} = (1 + \xi^2)^s" /> なので、次を得る。</p>
                        <BlockMath math="\|u\|_{H^s}^2 = \frac{2}{\pi}\int_{\mathbb{R}}(1 + \xi^2)^{s - 2}\, d\xi" />
                        <p>被積分関数は連続なので、有限性は <InlineMath math="|\xi| \to \infty" /> での振る舞いで決まる。<InlineMath math="|\xi| \ge 1" /> で、<InlineMath math="(1 + \xi^2)^{s - 2}" /> は <InlineMath math="|\xi|^{2s - 4}" /> と、<InlineMath math="2^{|s - 2|}" /> 倍の範囲で比較できる。<InlineMath math="\displaystyle \int_1^\infty\xi^{2s - 4}\, d\xi" /> は、<InlineMath math="2s - 4 < -1" />、すなわち <InlineMath math="s < 3/2" /> のときに限り有限である。よって、<InlineMath math="u \in H^s" /> となるのは <InlineMath math="s < 3/2" /> のときに限る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="n = 1" /> とし、<InlineMath math="u \in \mathcal{S}'(\mathbb{R})" /> が <InlineMath math="-u'' + u = \delta_0" /> を満たすとする。次を示せ。</p>
                    <p>(1) <InlineMath math="\hat{u}(\xi) = \dfrac{1}{1 + \xi^2}" /> であり、<InlineMath math="u(x) = \dfrac{1}{2}e^{-|x|}" /> である。</p>
                    <p>(2) <InlineMath math="\operatorname{sing\,supp} u = \{0\} = \operatorname{sing\,supp}\delta_0" /> である。（Corollary 5.4-1）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="-u'' + u = \delta_0" /> の両辺をフーリエ変換すると、<InlineMath math="(\xi^2 + 1)\hat{u}(\xi) = 1" /> で、<InlineMath math="\hat{u} = \dfrac{1}{1 + \xi^2}" /> である（<InlineMath math="1 + \xi^2" /> は零点を持たない滑らかな多項式なので、<InlineMath math="\dfrac{1}{1 + \xi^2}" /> を掛けてよい）。<InlineMath math="e^{-|x|}" /> のフーリエ変換は <InlineMath math="\dfrac{2}{1 + \xi^2}" /> なので、<InlineMath math="u(x) = \dfrac{1}{2}e^{-|x|}" /> である。</p>
                        <p>(2) <InlineMath math="x \ne 0" /> では、<InlineMath math="u(x) = \dfrac{1}{2}e^{-|x|}" /> は滑らかである。<InlineMath math="x = 0" /> では、右微分が <InlineMath math="-\dfrac{1}{2}" />、左微分が <InlineMath math="\dfrac{1}{2}" /> で一致せず、<InlineMath math="0" /> の近傍で滑らかでない。よって、<InlineMath math="\operatorname{sing\,supp} u = \{0\}" /> である。<InlineMath math="\delta_0" /> は <InlineMath math="0" /> の近傍で滑らかな関数ではないが、<InlineMath math="x \ne 0" /> では <InlineMath math="0" /> なので、<InlineMath math="\operatorname{sing\,supp}\delta_0 = \{0\}" /> で、両者は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="n = 1" /> とし、<InlineMath math="a(x, \xi) = \xi\sin x" />（<InlineMath math="\operatorname{Op}(a)u = \sin x\cdot Du" />、<InlineMath math="D = -i\dfrac{d}{dx}" />）とする。<InlineMath math="S" /> の元 <InlineMath math="u, v" /> について、<InlineMath math="L^2" /> 内積 <InlineMath math="(f, g) = \displaystyle \int f\bar{g}\, dx" /> による随伴作用素 <InlineMath math="\operatorname{Op}(a)^*" /> が、<InlineMath math="\operatorname{Op}(a)^*v = \sin x\cdot Dv - i\cos x\cdot v" /> で与えられることを直接示し、公式 <InlineMath math="\displaystyle a^* \sim \displaystyle \sum_\alpha\dfrac{1}{\alpha!}\partial_\xi^\alpha D_x^\alpha\bar{a}" /> の結果と一致することを確かめよ。（Proposition 5.3-1）</p>
                    <ExerciseSolution>
                        <p>部分積分により、<InlineMath math="u, v \in S" /> について、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned}(\sin x\cdot Du, v) &= (Du, \sin x\cdot v) \\ &= (u, D(\sin x\cdot v))\end{aligned}" />
                        <p>ここで、<InlineMath math="D = -i\dfrac{d}{dx}" /> は <InlineMath math="L^2" /> で対称である（<InlineMath math="\displaystyle \int(-iu')\bar{w}\, dx = \int u\overline{(-iw')}\, dx" />）ことを使った。<InlineMath math="D(\sin x\cdot v) = \sin x\cdot Dv - i\cos x\cdot v" /> なので、<InlineMath math="\operatorname{Op}(a)^*v = \sin x\cdot Dv - i\cos x\cdot v" /> である。</p>
                        <p>公式では、<InlineMath math="\bar{a} = \xi\sin x" /> で、<InlineMath math="\alpha = 0" /> の項は <InlineMath math="\xi\sin x" />、<InlineMath math="\alpha = 1" /> の項は <InlineMath math="\partial_\xi D_x\bar{a} = D_x\sin x = -i\cos x" />、<InlineMath math="\alpha \ge 2" /> の項は <InlineMath math="0" /> である。したがって、<InlineMath math="a^* = \xi\sin x - i\cos x" /> であり、これは <InlineMath math="\sin x\cdot Dv - i\cos x\cdot v" /> に対応して、直接計算と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="\rho, \delta \in [0, 1]" />、<InlineMath math="m, m' \in \mathbb{R}" /> とする。記号 <InlineMath math="a(x, \xi)" /> が <InlineMath math="S^m_{\rho, \delta}" /> に属するとは、すべての多重指数 <InlineMath math="\alpha, \beta" /> について、次を満たすことをいう。</p>
                    <BlockMath math="|\partial_\xi^\alpha\partial_x^\beta a(x, \xi)| \le C_{\alpha\beta}\langle \xi \rangle^{m - \rho|\alpha| + \delta|\beta|}" />
                    <p><InlineMath math="a \in S^m_{\rho, \delta}" />、<InlineMath math="b \in S^{m'}_{\rho, \delta}" /> ならば、積 <InlineMath math="ab \in S^{m + m'}_{\rho, \delta}" /> であることを証明せよ。（Proposition 5.1-1）</p>
                    <ExerciseSolution>
                        <p>ライプニッツの規則により、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned}\partial_\xi^\alpha\partial_x^\beta(ab) &= \sum_{\alpha' \le \alpha,\ \beta' \le \beta}\binom{\alpha}{\alpha'}\binom{\beta}{\beta'} \\ &\quad\times\partial_\xi^{\alpha'}\partial_x^{\beta'}a \\ &\quad\times\partial_\xi^{\alpha - \alpha'}\partial_x^{\beta - \beta'}b\end{aligned}" />
                        <p>各項は、仮定により、次の評価を持つ。</p>
                        <BlockMath math="\begin{aligned}&C\langle \xi \rangle^{m - \rho|\alpha'| + \delta|\beta'|}\cdot\langle \xi \rangle^{m' - \rho|\alpha - \alpha'| + \delta|\beta - \beta'|} \\ &= C\langle \xi \rangle^{m + m' - \rho|\alpha| + \delta|\beta|}\end{aligned}" />
                        <p>有限個の項の和なので、<InlineMath math="|\partial_\xi^\alpha\partial_x^\beta(ab)| \le C'_{\alpha\beta}\langle \xi \rangle^{m + m' - \rho|\alpha| + \delta|\beta|}" /> を得る。よって、<InlineMath math="ab \in S^{m + m'}_{\rho, \delta}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="m \in \mathbb{R}" /> とする。<InlineMath math="\xi \in \mathbb{R}^n" /> の関数 <InlineMath math="\langle \xi \rangle^m = (1 + |\xi|^2)^{m/2}" /> が、すべての多重指数 <InlineMath math="\alpha" /> について <InlineMath math="|\partial_\xi^\alpha\langle \xi \rangle^m| \le C_\alpha\langle \xi \rangle^{m - |\alpha|}" /> を満たすことを証明せよ（すなわち、<InlineMath math="x" /> によらない記号として <InlineMath math="\langle \xi \rangle^m \in S^m_{1, 0}" />）。（Definition 5.1-1）</p>
                    <ExerciseSolution>
                        <p>まず、<InlineMath math="|\alpha| = k" /> のとき、<InlineMath math="\partial_\xi^\alpha\langle \xi \rangle^m = p_\alpha(\xi)\langle \xi \rangle^{m - 2k}" /> と書けることを、<InlineMath math="k" /> に関する帰納法で示す。ここで、<InlineMath math="p_\alpha" /> は次数 <InlineMath math="k" /> 以下の多項式である。</p>
                        <p><InlineMath math="k = 0" /> では、<InlineMath math="p = 1" /> である。<InlineMath math="k" /> で成り立つとして、<InlineMath math="\partial_{\xi_j}" /> を作用させると、次を得る。</p>
                        <BlockMath math="\begin{aligned}\partial_{\xi_j}\bigl(p\langle \xi \rangle^{m - 2k}\bigr) &= \partial_jp\cdot\langle \xi \rangle^{m - 2k} \\ &\quad + (m - 2k)\xi_jp\langle \xi \rangle^{m - 2k - 2}\end{aligned}" />
                        <p>共通因子 <InlineMath math="\langle \xi \rangle^{m - 2k - 2}" /> でくくると、角括弧の中は <InlineMath math="\partial_jp\cdot(1 + |\xi|^2) + (m - 2k)\xi_jp" /> である。<InlineMath math="\partial_jp" /> の次数は <InlineMath math="k - 1" /> 以下、<InlineMath math="1 + |\xi|^2" /> の次数は <InlineMath math="2" /> なので、第 1 項の次数は <InlineMath math="k + 1" /> 以下である。第 2 項の次数も <InlineMath math="k + 1" /> 以下である。よって、<InlineMath math="k + 1" /> のときも成り立つ。</p>
                        <p>次数 <InlineMath math="k" /> 以下の多項式は、<InlineMath math="|p_\alpha(\xi)| \le C(1 + |\xi|)^k \le C'\langle \xi \rangle^k" /> を満たすので、<InlineMath math="|\partial_\xi^\alpha\langle \xi \rangle^m| \le C'\langle \xi \rangle^{k + m - 2k} = C'\langle \xi \rangle^{m - |\alpha|}" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="s > n/2" /> とし、<InlineMath math="u \in \mathcal{S}'(\mathbb{R}^n)" /> のフーリエ変換 <InlineMath math="\hat{u}" /> が関数で、<InlineMath math="\|u\|_{H^s}^2 = \dfrac{1}{(2\pi)^n}\displaystyle \int\langle \xi \rangle^{2s}|\hat{u}(\xi)|^2\, d\xi < \infty" /> とする。このとき、<InlineMath math="\hat{u} \in L^1" /> であり、<InlineMath math="u" /> は有界連続関数（に一致）で、次の評価が成り立つことを証明せよ。</p>
                    <BlockMath math="\|u\|_\infty \le (2\pi)^{-n/2}\left(\int\langle \xi \rangle^{-2s}\, d\xi\right)^{1/2}\|u\|_{H^s}" />
                    <p>（ソボレフの埋め込み。右辺の積分が有限であることも示すこと。）（Definition 5.3-1）</p>
                    <ExerciseSolution>
                        <p>まず、<InlineMath math="\displaystyle \int\langle \xi \rangle^{-2s}\, d\xi < \infty" /> を示す。極座標を使うと、これは <InlineMath math="\displaystyle |S^{n - 1}|\displaystyle \int_0^\infty(1 + r^2)^{-s}r^{n - 1}\, dr" /> で、<InlineMath math="r \to \infty" /> で被積分関数は <InlineMath math="r^{n - 1 - 2s}" /> と同程度に振る舞う。<InlineMath math="n - 1 - 2s < -1" />（すなわち <InlineMath math="s > n/2" />）なので、積分は有限である。この値を <InlineMath math="K^2" /> とおく。</p>
                        <p>コーシー＝シュワルツの不等式により、次を得る。</p>
                        <BlockMath math="\begin{aligned}\int|\hat{u}|\, d\xi &= \int\langle \xi \rangle^{-s}\cdot\langle \xi \rangle^{s}|\hat{u}|\, d\xi \\ &\le K\left(\int\langle \xi \rangle^{2s}|\hat{u}|^2\, d\xi\right)^{1/2} \\ &= K(2\pi)^{n/2}\|u\|_{H^s}\end{aligned}" />
                        <p>よって、<InlineMath math="\hat{u} \in L^1" /> である。<InlineMath math="\hat{u} \in L^1" /> のとき、<InlineMath math="v(x) = \dfrac{1}{(2\pi)^n}\displaystyle \int e^{ix\cdot\xi}\hat{u}(\xi)\, d\xi" /> は、優収束定理により連続で、<InlineMath math="|v(x)| \le (2\pi)^{-n}\|\hat{u}\|_1" /> を満たす。さらに、<InlineMath math="v" /> のフーリエ変換は <InlineMath math="\hat{u}" /> なので（テスト関数に対するフビニの定理による）、<InlineMath math="\mathcal{S}'" /> の元として <InlineMath math="u = v" /> である。</p>
                        <p>したがって、<InlineMath math="u" /> は連続関数に一致し、<InlineMath math="\|u\|_\infty \le (2\pi)^{-n}K(2\pi)^{n/2}\|u\|_{H^s} = (2\pi)^{-n/2}K\|u\|_{H^s}" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
