import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_1_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" />（<InlineMath math="n = 1" />）とする。極大関数 <InlineMath math="\displaystyle Mf(x) = \displaystyle \sup_{r > 0}\frac{1}{2r}\int_{x - r}^{x + r}|f(y)|\, dy" /> の値 <InlineMath math="Mf(2)" />、<InlineMath math="Mf(-1)" />、<InlineMath math="Mf(1/2)" /> を求めよ。また、<InlineMath math="|\{x : Mf(x) > 1/4\}|" /> が、弱 <InlineMath math="(1, 1)" /> 型の評価 <InlineMath math="\dfrac{3}{t}\|f\|_1" />（<InlineMath math="t = 1/4" />）以下であることを確かめよ。（Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = 2" /> では、区間 <InlineMath math="[2 - r, 2 + r]" /> が <InlineMath math="[0, 1]" /> を完全に含むのは <InlineMath math="r \ge 2" /> のときで、平均は <InlineMath math="\dfrac{1}{2r}" /> である。<InlineMath math="1 \le r < 2" /> では、重なりは <InlineMath math="[2 - r, 1]" /> の長さ <InlineMath math="r - 1" /> で、平均 <InlineMath math="\dfrac{r - 1}{2r}" /> は <InlineMath math="r" /> について増加し、<InlineMath math="r = 2" /> で <InlineMath math="\dfrac{1}{4}" /> に達する（<InlineMath math="r < 1" /> では重なりがない）。<InlineMath math="r \ge 2" /> では、平均は <InlineMath math="r" /> とともに減少する。よって、<InlineMath math="Mf(2) = \dfrac{1}{4}" /> である。対称性から、<InlineMath math="Mf(-1) = \dfrac{1}{2(1 - (-1))} = \dfrac{1}{4}" /> である。<InlineMath math="x = 1/2" /> では、<InlineMath math="r \le 1/2" /> で平均が <InlineMath math="1" /> なので、<InlineMath math="Mf(1/2) = 1" /> である。</p>
                        <p>一般に、<InlineMath math="x > 1" /> では <InlineMath math="Mf(x) = \dfrac{1}{2x}" />、<InlineMath math="x < 0" /> では <InlineMath math="Mf(x) = \dfrac{1}{2(1 - x)}" />、<InlineMath math="0 < x < 1" /> では <InlineMath math="Mf = 1" /> である。<InlineMath math="Mf(x) > \dfrac{1}{4}" /> となるのは、<InlineMath math="x < 2" /> かつ <InlineMath math="x > -1" /> のときなので、<InlineMath math="|\{Mf > 1/4\}| = 3" /> である。一方、<InlineMath math="\dfrac{3}{t}\|f\|_1 = 12" /> なので、<InlineMath math="3 \le 12" /> で、評価が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" /> のヒルベルト変換 <InlineMath math="\displaystyle Hf(x) = \dfrac{1}{\pi}\,\mathrm{pv}\!\displaystyle \int_0^1\frac{dy}{x - y}" /> を、<InlineMath math="x \notin [0, 1]" /> で計算し、<InlineMath math="Hf(2)" /> と <InlineMath math="Hf(-1)" /> の値を求めよ。また、<InlineMath math="x = 1/2" /> では <InlineMath math="Hf(1/2) = 0" /> であることを確かめよ。（Definition 4.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \notin [0, 1]" /> では積分は通常の積分で、次を得る。</p>
                        <BlockMath math="Hf(x) = \frac{1}{\pi}\bigl[-\ln|x - y|\bigr]_{y = 0}^{y = 1} = \frac{1}{\pi}\ln\left|\frac{x}{x - 1}\right|" />
                        <p><InlineMath math="Hf(2) = \dfrac{\ln2}{\pi} \approx 0.2206" />、<InlineMath math="Hf(-1) = \dfrac{1}{\pi}\ln\dfrac{1}{2} = -\dfrac{\ln2}{\pi} \approx -0.2206" /> である。<InlineMath math="x = 1/2" /> では、主値の積分は <InlineMath math="\displaystyle \lim_{\varepsilon \to 0}\left(\int_0^{1/2 - \varepsilon} + \int_{1/2 + \varepsilon}^1\right)\dfrac{dy}{1/2 - y}" /> で、この 2 つの積分は、<InlineMath math="y \mapsto 1 - y" /> の対称性により、互いに打ち消し合って、<InlineMath math="Hf(1/2) = 0" /> である（公式からも <InlineMath math="\ln1 = 0" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="f(x) = \dfrac{1}{1 + x^2}" /> のフーリエ変換は <InlineMath math="\hat{f}(\xi) = \pi e^{-|\xi|}" /> である。ヒルベルト変換のフーリエ乗数 <InlineMath math="-i\operatorname{sgn}\xi" /> を使って、<InlineMath math="Hf(x) = \dfrac{x}{1 + x^2}" /> であることを示せ。（Theorem 4.2-1）</p>
                    <ExerciseSolution>
                        <p>Theorem 4.2-1 により、<InlineMath math="\widehat{Hf}(\xi) = -i\operatorname{sgn}(\xi)\,\pi e^{-|\xi|}" /> である。一方、<InlineMath math="\widehat{xf}(\xi) = i\hat{f}'(\xi)" /> で、<InlineMath math="\hat{f}'(\xi) = -\pi\operatorname{sgn}(\xi)e^{-|\xi|}" /> なので、<InlineMath math="\widehat{xf}(\xi) = -i\pi\operatorname{sgn}(\xi)e^{-|\xi|}" /> である。2 つのフーリエ変換が一致するので（<InlineMath math="L^2" /> の関数は、フーリエ変換で決まる）、<InlineMath math="Hf(x) = xf(x) = \dfrac{x}{1 + x^2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="f = \mathbf{1}_{B(0, 1)}" />（<InlineMath math="\mathbb{R}^n" /> の単位球の特性関数）とする。すべての <InlineMath math="x" /> で <InlineMath math="Mf(x) \ge (1 + |x|)^{-n}" /> が成り立つことを示し、<InlineMath math="Mf \notin L^1(\mathbb{R}^n)" /> を導け。（Definition 4.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in \mathbb{R}^n" /> に対し、<InlineMath math="r = 1 + |x|" /> とおくと、<InlineMath math="B(x, r) \supset B(0, 1)" /> である（<InlineMath math="|y| < 1" /> ならば <InlineMath math="|y - x| < 1 + |x|" />）。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned}Mf(x) &\ge \frac{1}{|B(x, r)|}\int_{B(x, r)}f\, dy \\ &= \frac{|B(0, 1)|}{|B(0, 1)|\,(1 + |x|)^n} = (1 + |x|)^{-n}\end{aligned}" />
                        <p>極座標で、<InlineMath math="\displaystyle \int_{\mathbb{R}^n}(1 + |x|)^{-n}\, dx = |S^{n - 1}|\int_0^\infty\frac{\rho^{n - 1}}{(1 + \rho)^n}\, d\rho = \infty" /> である（<InlineMath math="\rho \to \infty" /> で被積分関数は <InlineMath math="1/\rho" /> のように振る舞う）。よって、<InlineMath math="Mf \notin L^1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>リース変換 <InlineMath math="R_1, \dots, R_n" /> が、<InlineMath math="\widehat{R_jf}(\xi) = -i\dfrac{\xi_j}{|\xi|}\hat{f}(\xi)" /> を満たすとき、すべての <InlineMath math="f \in L^2(\mathbb{R}^n)" /> に対し、<InlineMath math="\displaystyle \sum_{j=1}^n\|R_jf\|_2^2 = \|f\|_2^2" /> が成り立つことを示せ。（Theorem 4.3-1）</p>
                    <ExerciseSolution>
                        <p>プランシュレルの等式 <InlineMath math="\|g\|_2^2 = (2\pi)^{-n}\|\hat{g}\|_2^2" /> を使うと、次を得る。</p>
                        <BlockMath math="\begin{aligned}\sum_j\|R_jf\|_2^2 &= (2\pi)^{-n}\int\sum_j\frac{\xi_j^2}{|\xi|^2}\,|\hat{f}(\xi)|^2\, d\xi \\ &= (2\pi)^{-n}\int|\hat{f}(\xi)|^2\, d\xi = \|f\|_2^2\end{aligned}" />
                        <p>ここで、<InlineMath math="\displaystyle \sum_j\xi_j^2 = |\xi|^2" /> を使った。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>リースポテンシャル <InlineMath math="I_\alpha f(x) = \displaystyle \int\frac{f(y)}{|x - y|^{n - \alpha}}\, dy" />（<InlineMath math="0 < \alpha < n" />）が、すべての <InlineMath math="f \in \mathcal{S}(\mathbb{R}^n)" /> で <InlineMath math="\|I_\alpha f\|_q \le C\|f\|_p" /> を満たすならば、<InlineMath math="\dfrac{1}{q} = \dfrac{1}{p} - \dfrac{\alpha}{n}" /> でなければならないことを、拡大 <InlineMath math="f_\lambda(x) = f(\lambda x)" /> を使って示せ。（Theorem 4.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = z/\lambda" /> の置換により、<InlineMath math="I_\alpha f_\lambda(x) = \lambda^{-\alpha}(I_\alpha f)(\lambda x)" /> である。したがって、<InlineMath math="\|I_\alpha f_\lambda\|_q = \lambda^{-\alpha - n/q}\|I_\alpha f\|_q" /> である。一方、<InlineMath math="\|f_\lambda\|_p = \lambda^{-n/p}\|f\|_p" /> なので、仮定の不等式は、すべての <InlineMath math="\lambda > 0" /> で、次を意味する。</p>
                        <BlockMath math="\lambda^{-\alpha - n/q}\|I_\alpha f\|_q \le C\lambda^{-n/p}\|f\|_p" />
                        <p><InlineMath math="f \ne 0" />（<InlineMath math="I_\alpha f \ne 0" />）なら、<InlineMath math="\lambda \to 0" /> と <InlineMath math="\lambda \to \infty" /> の両方で成り立つためには、<InlineMath math="\alpha + \dfrac{n}{q} = \dfrac{n}{p}" /> でなければならない。これは、<InlineMath math="\dfrac{1}{q} = \dfrac{1}{p} - \dfrac{\alpha}{n}" /> である。たとえば、<InlineMath math="n = 3" />、<InlineMath math="\alpha = 2" />、<InlineMath math="p = 6/5" /> なら、<InlineMath math="q = 6" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\mathbb{R}" /> 上の関数 <InlineMath math="f = \mathbf{1}_{[0, \infty)}" /> が BMO に属し、<InlineMath math="\|f\|_* = \dfrac{1}{2}" /> であることを示せ。ここで、<InlineMath math="\mathbb{R}" /> の立方体は、区間である。（Definition 4.5-1）</p>
                    <ExerciseSolution>
                        <p>区間 <InlineMath math="Q" /> について、<InlineMath math="f" /> が <InlineMath math="Q" /> 上で定数なら、<InlineMath math="f_Q = f" /> で、平均振動は <InlineMath math="0" /> である。そうでなければ、<InlineMath math="0" /> が <InlineMath math="Q" /> の内部にあり、右半分（<InlineMath math="f = 1" />）が割合 <InlineMath math="a \in (0, 1)" /> を占める。このとき、<InlineMath math="f_Q = a" /> で、次を得る。</p>
                        <BlockMath math="\frac{1}{|Q|}\int_Q|f - f_Q| = a(1 - a) + (1 - a)a = 2a(1 - a)" />
                        <p><InlineMath math="2a(1 - a)" /> は、<InlineMath math="a = 1/2" /> で最大値 <InlineMath math="1/2" /> をとる（<InlineMath math="Q = [-1, 1]" /> のとき）。よって、<InlineMath math="\|f\|_* = \dfrac{1}{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>ヒルベルト変換の核 <InlineMath math="K(x) = \dfrac{1}{\pi x}" />（<InlineMath math="n = 1" />）が、ヘルマンダー条件 <InlineMath math="\displaystyle \int_{|x| > 2|y|}|K(x - y) - K(x)|\, dx \le B" />（すべての <InlineMath math="y \ne 0" />）を、<InlineMath math="B = \dfrac{2}{\pi}" /> で満たすことを証明せよ。（Definition 4.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|x| > 2|y|" /> のとき、<InlineMath math="|x - y| \ge |x| - |y| \ge \dfrac{|x|}{2}" /> である。したがって、次の評価を得る。</p>
                        <BlockMath math="|K(x - y) - K(x)| = \frac{1}{\pi}\cdot\frac{|y|}{|x||x - y|} \le \frac{1}{\pi}\cdot\frac{2|y|}{x^2}" />
                        <p>これを積分すると、次を得る。</p>
                        <BlockMath math="\int_{|x| > 2|y|}\frac{2|y|}{\pi x^2}\, dx = \frac{2|y|}{\pi}\cdot2\int_{2|y|}^\infty\frac{dx}{x^2} = \frac{2|y|}{\pi}\cdot\frac{2}{2|y|} = \frac{2}{\pi}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="f \in L^1_{\mathrm{loc}}(\mathbb{R}^n)" />、<InlineMath math="Q" /> を立方体とする。任意の定数 <InlineMath math="c" /> に対して、次を証明せよ。ここで <InlineMath math="\displaystyle f_Q = \dfrac{1}{|Q|}\displaystyle \int_Qf" /> である。</p>
                    <BlockMath math="\frac{1}{|Q|}\int_Q|f - f_Q|\, dx \le \frac{2}{|Q|}\int_Q|f - c|\, dx" />
                    <p>（Definition 4.5-1）</p>
                    <ExerciseSolution>
                        <p>三角不等式により、<InlineMath math="|f - f_Q| \le |f - c| + |c - f_Q|" /> である。ここで、定数 <InlineMath math="|c - f_Q|" /> は、次のように評価される。</p>
                        <BlockMath math="|c - f_Q| = \left|\frac{1}{|Q|}\int_Q(c - f)\, dx\right| \le \frac{1}{|Q|}\int_Q|f - c|\, dx" />
                        <p><InlineMath math="|f - f_Q|" /> を <InlineMath math="Q" /> 上で平均すると、次を得る。</p>
                        <BlockMath math="\frac{1}{|Q|}\int_Q|f - f_Q| \le \frac{1}{|Q|}\int_Q|f - c| + |c - f_Q| \le \frac{2}{|Q|}\int_Q|f - c|" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="\varepsilon_1, \dots, \varepsilon_N" /> を、独立で、<InlineMath math="\pm 1" /> を確率 <InlineMath math="1/2" /> ずつでとる確率変数とし、<InlineMath math="a_1, \dots, a_N" /> を実数とする。<InlineMath math="\displaystyle S = \displaystyle \sum_j\varepsilon_ja_j" /> とおくとき、次を証明せよ。（Lemma 4.6-1）</p>
                    <BlockMath math="\mathbb{E}\bigl[S^2\bigr] = \sum_ja_j^2, \qquad \left(\sum_ja_j^2\right)^2 \le \mathbb{E}\bigl[S^4\bigr] \le 3\left(\sum_ja_j^2\right)^2" />
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{E}[\varepsilon_j\varepsilon_k] = \delta_{jk}" /> なので、<InlineMath math="\displaystyle \mathbb{E}[S^2] = \displaystyle \sum_{j, k}a_ja_k\mathbb{E}[\varepsilon_j\varepsilon_k] = \sum_ja_j^2" /> である。</p>
                        <p><InlineMath math="S^4" /> を展開すると、各 <InlineMath math="\varepsilon_j" /> が偶数回現れる項だけが、期待値を <InlineMath math="0" /> にしない（<InlineMath math="\mathbb{E}[\varepsilon_j] = 0" />、<InlineMath math="\mathbb{E}[\varepsilon_j^2] = 1" />）。そのような項は、4 つとも同じ添字の <InlineMath math="a_j^4" /> と、2 つの添字 <InlineMath math="j \neq k" /> が 2 回ずつ現れる項（組合せの数は <InlineMath math="\binom{4}{2} = 6" />）である。よって、次を得る。</p>
                        <BlockMath math="\begin{aligned}\mathbb{E}[S^4] &= \sum_ja_j^4 + 6\sum_{j < k}a_j^2a_k^2 \\ &= \sum_ja_j^4 + 3\sum_{j \neq k}a_j^2a_k^2\end{aligned}" />
                        <p><InlineMath math="\displaystyle \left(\displaystyle \sum_ja_j^2\right)^2 = \displaystyle \sum_ja_j^4 + \sum_{j \neq k}a_j^2a_k^2" /> なので、<InlineMath math="\left(\displaystyle \sum a_j^2\right)^2 \le \mathbb{E}[S^4]" /> である。また、<InlineMath math="\mathbb{E}[S^4] = 3\left(\displaystyle \sum a_j^2\right)^2 - 2\sum a_j^4 \le 3\left(\sum a_j^2\right)^2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
