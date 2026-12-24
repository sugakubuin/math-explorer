import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_1_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p><InlineMath math="n = 1" /> とし、<InlineMath math="f(x) = e^{-x^2/2}" /> とする。シュレーディンガー群 <InlineMath math="e^{it\Delta}" /> は、<InlineMath math="\widehat{e^{it\Delta}f}(\xi) = e^{-it\xi^2}\hat{f}(\xi)" /> で定める。<InlineMath math="\hat{f}(\xi) = \sqrt{2\pi}\,e^{-\xi^2/2}" /> を使って、次を示せ。</p>
                    <p>(1) <InlineMath math="|e^{it\Delta}f(x)| = (1 + 4t^2)^{-1/4}\exp\!\left(-\dfrac{x^2}{2(1 + 4t^2)}\right)" /> である。</p>
                    <p>(2) <InlineMath math="\|e^{it\Delta}f\|_2 = \|f\|_2" /> であり、<InlineMath math="\|e^{it\Delta}f\|_\infty \le (4\pi|t|)^{-1/2}\|f\|_1" /> である。（Theorem 7.1-1）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="a = 1 + 2it" /> とおくと、<InlineMath math="\widehat{e^{it\Delta}f}(\xi) = \sqrt{2\pi}\,e^{-a\xi^2/2}" /> である。ガウス積分 <InlineMath math="\displaystyle \int e^{-a\xi^2/2}e^{ix\xi}\, d\xi = \sqrt{2\pi/a}\,e^{-x^2/(2a)}" />（<InlineMath math="\operatorname{Re}a > 0" />）により、<InlineMath math="e^{it\Delta}f(x) = a^{-1/2}e^{-x^2/(2a)}" /> である。<InlineMath math="|a|^2 = 1 + 4t^2" /> で、<InlineMath math="\operatorname{Re}\dfrac{1}{a} = \dfrac{1}{1 + 4t^2}" /> なので、主張の絶対値の式を得る。</p>
                        <p>(2) (1) より、<InlineMath math="\displaystyle \int|e^{it\Delta}f|^2\, dx = (1 + 4t^2)^{-1/2}\int e^{-x^2/(1 + 4t^2)}\, dx = \sqrt{\pi}" /> で、これは <InlineMath math="\|f\|_2^2 = \displaystyle \int e^{-x^2}\, dx = \sqrt{\pi}" /> に等しい。また、<InlineMath math="\|e^{it\Delta}f\|_\infty = (1 + 4t^2)^{-1/4} \le (4t^2)^{-1/4} = \dfrac{1}{\sqrt{2|t|}}" /> で、<InlineMath math="\|f\|_1 = \sqrt{2\pi}" /> なので、<InlineMath math="(4\pi|t|)^{-1/2}\|f\|_1 = \dfrac{1}{\sqrt{2|t|}}" /> である。よって、不等式が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p><InlineMath math="n = 3" /> のとき、<InlineMath math="L^2" /> 許容対とは、<InlineMath math="2 \le q, r \le \infty" /> で、<InlineMath math="\dfrac{2}{q} + \dfrac{3}{r} = \dfrac{3}{2}" /> を満たす組 <InlineMath math="(q, r)" /> のことである（<InlineMath math="(q, r, n) = (2, \infty, 2)" /> は除くが、<InlineMath math="n = 3" /> では関係しない）。次の組のうち、許容対であるものをすべて選べ。</p>
                    <p><InlineMath math="(\infty, 2)" />、<InlineMath math="(2, 6)" />、<InlineMath math="(3, 6)" />、<InlineMath math="(4, 3)" />、<InlineMath math="\left(5, \dfrac{30}{11}\right)" />（Definition 7.1-2）</p>
                    <ExerciseSolution>
                        <p>各組で <InlineMath math="\dfrac{2}{q} + \dfrac{3}{r}" /> を計算する。</p>
                        <p><InlineMath math="(\infty, 2)" />：<InlineMath math="0 + \dfrac{3}{2} = \dfrac{3}{2}" /> で、許容対である。</p>
                        <p><InlineMath math="(2, 6)" />：<InlineMath math="1 + \dfrac{1}{2} = \dfrac{3}{2}" /> で、許容対である。</p>
                        <p><InlineMath math="(3, 6)" />：<InlineMath math="\dfrac{2}{3} + \dfrac{1}{2} = \dfrac{7}{6} \ne \dfrac{3}{2}" /> で、許容対ではない。</p>
                        <p><InlineMath math="(4, 3)" />：<InlineMath math="\dfrac{1}{2} + 1 = \dfrac{3}{2}" /> で、許容対である。</p>
                        <p><InlineMath math="\left(5, \dfrac{30}{11}\right)" />：<InlineMath math="\dfrac{2}{5} + \dfrac{33}{30} = \dfrac{12}{30} + \dfrac{33}{30} = \dfrac{45}{30} = \dfrac{3}{2}" /> で、<InlineMath math="\dfrac{30}{11} \ge 2" /> なので、許容対である。</p>
                        <p>よって、<InlineMath math="(3, 6)" /> 以外の 4 組が許容対である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="\displaystyle G(a, p) = \displaystyle \sum_{x = 0}^{p - 1}e\!\left(\dfrac{ax^2}{p}\right)" />（<InlineMath math="e(t) = e^{2\pi it}" />）とする。<InlineMath math="G(1, 3)" />、<InlineMath math="G(1, 5)" />、<InlineMath math="G(2, 5)" /> を求め、いずれも <InlineMath math="|G(a, p)| = \sqrt{p}" /> を満たすことを確かめよ。ただし、<InlineMath math="\cos\dfrac{2\pi}{5} = \dfrac{\sqrt{5} - 1}{4}" />、<InlineMath math="\cos\dfrac{4\pi}{5} = -\dfrac{\sqrt{5} + 1}{4}" /> を使ってよい。（Theorem 7.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p = 3" /> では、<InlineMath math="x^2 \equiv 0, 1, 1" /> なので、<InlineMath math="G(1, 3) = 1 + 2e(1/3) = 1 + 2\left(-\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}i\right) = i\sqrt{3}" /> で、<InlineMath math="|G| = \sqrt{3}" /> である。</p>
                        <p><InlineMath math="p = 5" /> では、<InlineMath math="x^2 \equiv 0, 1, 4, 4, 1" /> なので、<InlineMath math="G(1, 5) = 1 + 2e(1/5) + 2e(4/5) = 1 + 4\cos\dfrac{2\pi}{5} = 1 + (\sqrt{5} - 1) = \sqrt{5}" /> である。</p>
                        <p><InlineMath math="a = 2" /> では、<InlineMath math="2x^2 \equiv 0, 2, 3, 3, 2" /> なので、<InlineMath math="G(2, 5) = 1 + 2e(2/5) + 2e(3/5) = 1 + 4\cos\dfrac{4\pi}{5} = 1 - (\sqrt{5} + 1) = -\sqrt{5}" /> である。いずれも <InlineMath math="|G| = \sqrt{p}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="e(t) = e^{2\pi it}" /> とし、<InlineMath math="\|\alpha\|" /> を <InlineMath math="\alpha" /> から最も近い整数までの距離とする。次を確かめよ。</p>
                    <p>(1) <InlineMath math="\alpha = \dfrac{1}{4}" />、<InlineMath math="N = 6" /> のとき、<InlineMath math="\displaystyle \sum_{n=1}^Ne(\alpha n) = i - 1" /> であり、<InlineMath math="\displaystyle \left|\displaystyle \sum_{n=1}^Ne(\alpha n)\right| \le \min\!\left(N, \dfrac{1}{2\|\alpha\|}\right)" /> が成り立つ。</p>
                    <p>(2) <InlineMath math="\alpha = \dfrac{1}{2}" /> では、任意の <InlineMath math="N \ge 1" /> について、<InlineMath math="\displaystyle \left|\displaystyle \sum_{n=1}^Ne(\alpha n)\right| \le 1" /> で、右辺の <InlineMath math="\min" /> と等しくなる <InlineMath math="N" /> が存在する。（Proposition 7.3-1）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="e(n/4) = i^n" /> で、<InlineMath math="i, -1, -i, 1, i, -1" /> を足すと、<InlineMath math="i - 1" /> である（前の 4 項の和は <InlineMath math="0" />）。<InlineMath math="|i - 1| = \sqrt{2}" /> である。一方、<InlineMath math="\|1/4\| = 1/4" /> なので、<InlineMath math="\dfrac{1}{2\|\alpha\|} = 2" /> で、<InlineMath math="\min(6, 2) = 2" /> である。<InlineMath math="\sqrt{2} \le 2" /> なので、不等式が成り立つ。</p>
                        <p>(2) <InlineMath math="e(n/2) = (-1)^n" /> なので、和は <InlineMath math="N" /> が奇数のとき <InlineMath math="-1" />、偶数のとき <InlineMath math="0" /> である。<InlineMath math="\|1/2\| = 1/2" /> で、<InlineMath math="\dfrac{1}{2\|\alpha\|} = 1" /> なので、右辺は <InlineMath math="\min(N, 1) = 1" /> である。<InlineMath math="N" /> が奇数なら 和の絶対値は <InlineMath math="1" /> で、等号が成り立ち、偶数なら <InlineMath math="0 \le 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="f(n) = \dfrac{n^2}{3}" />、<InlineMath math="N = 3" /> とし、<InlineMath math="\displaystyle S = \displaystyle \sum_{n=1}^3e(f(n))" /> とおく。次の等式（ワイルの差分法の恒等式）を、両辺を実際に計算して確かめよ。</p>
                    <BlockMath math="|S|^2 = N + 2\operatorname{Re}\sum_{h=1}^{N-1}\sum_{n=1}^{N-h}e\bigl(f(n + h) - f(n)\bigr)" />
                    <p>（Lemma 7.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(1) = \dfrac{1}{3}" />、<InlineMath math="f(2) = \dfrac{4}{3}" />、<InlineMath math="f(3) = 3" /> なので、<InlineMath math="S = e(1/3) + e(4/3) + e(3) = 1 + 2e(1/3) = i\sqrt{3}" /> で、<InlineMath math="|S|^2 = 3" /> である。</p>
                        <p>右辺では、<InlineMath math="h = 1" /> の項は、<InlineMath math="e(f(2) - f(1)) = e(1) = 1" /> と、<InlineMath math="e(f(3) - f(2)) = e(5/3) = e(2/3)" /> である。<InlineMath math="h = 2" /> の項は、<InlineMath math="e(f(3) - f(1)) = e(8/3) = e(2/3)" /> である。したがって、次を得る。</p>
                        <BlockMath math="\operatorname{Re}\bigl(1 + 2e(2/3)\bigr) = 1 + 2\left(-\frac{1}{2}\right) = 0" />
                        <p>よって、右辺は <InlineMath math="3 + 2\cdot0 = 3" /> で、左辺 <InlineMath math="|S|^2 = 3" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>自然数 <InlineMath math="m" /> の正の約数の個数を <InlineMath math="d(m)" /> とする。次を示せ。</p>
                    <p>(1) すべての <InlineMath math="m \ge 1" /> について、<InlineMath math="d(m) \le 2\sqrt{m}" /> である。</p>
                    <p>(2) <InlineMath math="m = 360" /> で、<InlineMath math="d(m)" /> を求め、(1) の評価と比べよ。（Lemma 7.3-3）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="m" /> の約数 <InlineMath math="k" /> と <InlineMath math="m/k" /> は対になり、対のうち少なくとも一方は <InlineMath math="\sqrt{m}" /> 以下である。<InlineMath math="\sqrt{m}" /> 以下の約数の個数は、<InlineMath math="\sqrt{m}" /> 以下の自然数の個数以下で、<InlineMath math="\lfloor\sqrt{m}\rfloor \le \sqrt{m}" /> である。各約数は、<InlineMath math="\sqrt{m}" /> 以下の約数を <InlineMath math="k" /> として、<InlineMath math="k" /> か <InlineMath math="m/k" /> の形に書けるので、<InlineMath math="d(m) \le 2\sqrt{m}" /> である。</p>
                        <p>(2) <InlineMath math="360 = 2^3\cdot3^2\cdot5" /> なので、<InlineMath math="d(360) = 4\cdot3\cdot2 = 24" /> である。一方、<InlineMath math="2\sqrt{360} \approx 37.9" /> なので、<InlineMath math="24 \le 37.9" /> で、(1) の評価は成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="n \ge 2" /> とし、<InlineMath math="p_{ST} = \dfrac{2(n + 1)}{n + 3}" /> とおく（ステイン・トマスの範囲の端）。次を示せ。</p>
                    <p>(1) <InlineMath math="p_{ST}" /> の共役指数 <InlineMath math="p_{ST}'" />（<InlineMath math="\dfrac{1}{p_{ST}} + \dfrac{1}{p_{ST}'} = 1" />）は、<InlineMath math="\dfrac{2(n + 1)}{n - 1}" /> である。</p>
                    <p>(2) <InlineMath math="n = 2, 3, 4" /> について、<InlineMath math="p_{ST}" /> と <InlineMath math="p_{ST}'" /> の値を求めよ。（Proposition 7.2-2）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\dfrac{1}{p_{ST}} = \dfrac{n + 3}{2(n + 1)}" /> なので、次を得る。</p>
                        <BlockMath math="\frac{1}{p_{ST}'} = 1 - \frac{n + 3}{2(n + 1)} = \frac{2n + 2 - n - 3}{2(n + 1)} = \frac{n - 1}{2(n + 1)}" />
                        <p>よって、<InlineMath math="p_{ST}' = \dfrac{2(n + 1)}{n - 1}" /> である。</p>
                        <p>(2) <InlineMath math="n = 2" /> では、<InlineMath math="p_{ST} = \dfrac{6}{5}" />、<InlineMath math="p_{ST}' = 6" /> である。<InlineMath math="n = 3" /> では、<InlineMath math="p_{ST} = \dfrac{8}{6} = \dfrac{4}{3}" />、<InlineMath math="p_{ST}' = 4" /> である。<InlineMath math="n = 4" /> では、<InlineMath math="p_{ST} = \dfrac{10}{7}" />、<InlineMath math="p_{ST}' = \dfrac{10}{3}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="\lambda \ne 0" /> とし、ハイゼンベルク群 <InlineMath math="\mathbb{H} = \mathbb{R}^3" /> の積を、次で定める。</p>
                    <BlockMath math="\begin{aligned}&(x, y, t)(x', y', t') \\ &= \Bigl(x + x',\, y + y',\, t + t' + \tfrac{1}{2}(xy' - x'y)\Bigr)\end{aligned}" />
                    <p><InlineMath math="L^2(\mathbb{R})" /> 上の作用素を、<InlineMath math="\bigl[\pi_\lambda(x, y, t)\varphi\bigr](u) = e^{i\lambda(t + yu + xy/2)}\varphi(u + x)" /> で定める。次を証明せよ。</p>
                    <p>(1) <InlineMath math="T_x\varphi(u) = \varphi(u + x)" />、<InlineMath math="M_y\varphi(u) = e^{i\lambda yu}\varphi(u)" /> とおくと、<InlineMath math="T_xM_y = e^{i\lambda xy}M_yT_x" /> である。</p>
                    <p>(2) <InlineMath math="\pi_\lambda(a)\pi_\lambda(b) = \pi_\lambda(ab)" />（<InlineMath math="a, b \in \mathbb{H}" />）である。（Proposition 7.4-1）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\varphi" /> に対し、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned}T_xM_y\varphi(u) &= e^{i\lambda y(u + x)}\varphi(u + x) \\ M_yT_x\varphi(u) &= e^{i\lambda yu}\varphi(u + x)\end{aligned}" />
                        <p>よって、<InlineMath math="T_xM_y\varphi(u) = e^{i\lambda xy}M_yT_x\varphi(u)" /> である。</p>
                        <p>(2) <InlineMath math="a = (x, y, t)" />、<InlineMath math="b = (x', y', t')" /> とする。<InlineMath math="\pi_\lambda(a)\bigl(\pi_\lambda(b)\varphi\bigr)(u)" /> は、<InlineMath math="\pi_\lambda(a)" /> の定義で <InlineMath math="\varphi" /> を <InlineMath math="\pi_\lambda(b)\varphi" /> に置き換えたものなので、次のとおりである。</p>
                        <BlockMath math="\begin{aligned}&e^{i\lambda(t + yu + xy/2)}\,e^{i\lambda(t' + y'(u + x) + x'y'/2)} \\ &\quad\times\varphi(u + x + x')\end{aligned}" />
                        <p>位相をまとめると、<InlineMath math="\lambda\bigl(t + t' + (y + y')u + \tfrac{xy}{2} + \tfrac{x'y'}{2} + xy'\bigr)" /> である。一方、<InlineMath math="ab = \bigl(x + x', y + y', t + t' + \tfrac{1}{2}(xy' - x'y)\bigr)" /> なので、<InlineMath math="\pi_\lambda(ab)\varphi(u)" /> の位相は、次のとおりである。</p>
                        <BlockMath math="\lambda\Bigl(t + t' + \tfrac{xy' - x'y}{2} + (y + y')u + \tfrac{(x + x')(y + y')}{2}\Bigr)" />
                        <p><InlineMath math="\dfrac{xy' - x'y}{2} + \dfrac{(x + x')(y + y')}{2} = \dfrac{xy}{2} + \dfrac{x'y'}{2} + xy'" /> なので、2 つの位相は一致し、<InlineMath math="\varphi(u + x + x')" /> の因子も同じである。よって、<InlineMath math="\pi_\lambda(a)\pi_\lambda(b) = \pi_\lambda(ab)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="\alpha" /> を実数、<InlineMath math="Q \ge 1" /> を整数とする。このとき、整数 <InlineMath math="q, b" /> で、次を満たすものが存在することを証明せよ。</p>
                    <BlockMath math="1 \le q \le Q, \qquad |q\alpha - b| < \frac{1}{Q}" />
                    <p>（ディリクレの近似定理。ヒント：<InlineMath math="Q + 1" /> 個の数 <InlineMath math="\{k\alpha\}" />（<InlineMath math="k = 0, 1, \dots, Q" />）に、鳩の巣原理を使う。<InlineMath math="\{t\}" /> は <InlineMath math="t" /> の小数部分。）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Q + 1" /> 個の数 <InlineMath math="\{k\alpha\} \in [0, 1)" />（<InlineMath math="k = 0, 1, \dots, Q" />）を考える。区間 <InlineMath math="[0, 1)" /> を、長さ <InlineMath math="\dfrac{1}{Q}" /> の <InlineMath math="Q" /> 個の区間 <InlineMath math="\left[\dfrac{j}{Q}, \dfrac{j + 1}{Q}\right)" />（<InlineMath math="j = 0, \dots, Q - 1" />）に分ける。鳩の巣原理により、ある 2 個の添字 <InlineMath math="k_1 < k_2" /> について、<InlineMath math="\{k_1\alpha\}" /> と <InlineMath math="\{k_2\alpha\}" /> は同じ区間に入る。区間は半開なので、<InlineMath math="|\{k_2\alpha\} - \{k_1\alpha\}| < \dfrac{1}{Q}" /> である。</p>
                        <p><InlineMath math="q = k_2 - k_1" /> とおくと、<InlineMath math="1 \le q \le Q" /> である。また、<InlineMath math="\{t\} = t - \lfloor t\rfloor" /> なので、次のようになる。</p>
                        <BlockMath math="\{k_2\alpha\} - \{k_1\alpha\} = q\alpha - b, \qquad b = \lfloor k_2\alpha\rfloor - \lfloor k_1\alpha\rfloor" />
                        <p><InlineMath math="b" /> は整数で、<InlineMath math="|q\alpha - b| < \dfrac{1}{Q}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="\phi" /> を区間 <InlineMath math="[a, b]" /> 上の実数値の <InlineMath math="C^2" /> 級関数とし、<InlineMath math="\phi'" /> が単調で、<InlineMath math="[a, b]" /> 上で <InlineMath math="|\phi'| \ge \lambda > 0" /> を満たすとする。このとき、次の評価が成り立つことを証明せよ。</p>
                    <BlockMath math="\left|\int_a^be^{i\phi(t)}\, dt\right| \le \frac{3}{\lambda}" />
                    <p>（ファン・デル・コルプートの補題の 1 階の場合。）（Lemma 7.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\phi'" /> は連続で、<InlineMath math="|\phi'| \ge \lambda > 0" /> なので、<InlineMath math="[a, b]" /> 上で符号が変わらない。<InlineMath math="\dfrac{1}{\phi'}" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="e^{i\phi} = \dfrac{(e^{i\phi})'}{i\phi'}" /> である。部分積分を使うと、次を得る。</p>
                        <BlockMath math="\int_a^be^{i\phi}\, dt = \left[\frac{e^{i\phi}}{i\phi'}\right]_a^b - \int_a^be^{i\phi}\left(\frac{1}{i\phi'}\right)'\, dt" />
                        <p>境界項は、<InlineMath math="|e^{i\phi}| = 1" /> と <InlineMath math="\dfrac{1}{|\phi'|} \le \dfrac{1}{\lambda}" /> により、絶対値が <InlineMath math="\dfrac{2}{\lambda}" /> 以下である。</p>
                        <p>積分の項については、<InlineMath math="\left|\left(\dfrac{1}{i\phi'}\right)'\right| = \left|\left(\dfrac{1}{\phi'}\right)'\right|" /> である。<InlineMath math="\phi'" /> は単調で符号が一定なので、<InlineMath math="\dfrac{1}{\phi'}" /> も単調で、<InlineMath math="\left(\dfrac{1}{\phi'}\right)'" /> は符号が一定である。したがって、次のようになる。</p>
                        <BlockMath math="\int_a^b\left|\left(\frac{1}{\phi'}\right)'\right|dt = \left|\frac{1}{\phi'(b)} - \frac{1}{\phi'(a)}\right|" />
                        <p><InlineMath math="\dfrac{1}{\phi'(a)}" /> と <InlineMath math="\dfrac{1}{\phi'(b)}" /> は同符号で、絶対値は <InlineMath math="\dfrac{1}{\lambda}" /> 以下なので、差の絶対値は <InlineMath math="\dfrac{1}{\lambda}" /> 以下である。よって、積分の項は絶対値が <InlineMath math="\dfrac{1}{\lambda}" /> 以下で、合計して <InlineMath math="\dfrac{3}{\lambda}" /> 以下である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
