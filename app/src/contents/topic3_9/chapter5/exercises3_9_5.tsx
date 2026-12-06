import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="\mathbb{Z}[i]" /> で <InlineMath math="17 + 5i" /> を <InlineMath math="3 + 2i" /> で割り、<InlineMath math="N(r) < N(3 + 2i)" /> を満たす商 <InlineMath math="q" /> と余り <InlineMath math="r" /> を求めよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="\frac{17 + 5i}{3 + 2i} = \frac{(17 + 5i)(3 - 2i)}{13} = \frac{61 - 19i}{13}" />
                        <p>であり、<InlineMath math="61/13 \approx 4.69" />、<InlineMath math="-19/13 \approx -1.46" /> に最も近い整数は <InlineMath math="5, -1" /> なので <InlineMath math="q = 5 - i" /> とする。<InlineMath math="(5 - i)(3 + 2i) = 17 + 7i" /> より</p>
                        <BlockMath math="r = (17 + 5i) - (17 + 7i) = -2i" />
                        <p>であり、<InlineMath math="N(r) = 4 < 13 = N(3 + 2i)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>互除法で <InlineMath math="\gcd(105, 91)" /> を求め、それを <InlineMath math="105x + 91y" /> の形に表せ。</p>
                    <ExerciseSolution>
                        <BlockMath math="\begin{aligned} 105 &= 1 \cdot 91 + 14 \\ 91 &= 6 \cdot 14 + 7 \\ 14 &= 2 \cdot 7 \end{aligned}" />
                        <p>より <InlineMath math="\gcd(105, 91) = 7" /> である。逆にたどると</p>
                        <BlockMath math="\begin{aligned} 7 &= 91 - 6 \cdot 14 = 91 - 6(105 - 91) \\ &= 7 \cdot 91 - 6 \cdot 105 \end{aligned}" />
                        <p>であり、<InlineMath math="x = -6" />、<InlineMath math="y = 7" /> である（<InlineMath math="637 - 630 = 7" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="\mathbb{Z}[i]" /> で <InlineMath math="3 + i" /> の同伴元をすべて求め、<InlineMath math="1 + 3i" /> が <InlineMath math="3 + i" /> と同伴でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>単元は <InlineMath math="\pm 1, \pm i" /> なので（Proposition 5.2-1）、同伴元は Proposition 5.3-1 より</p>
                        <BlockMath math="3 + i,\ \ -3 - i,\ \ i(3 + i) = -1 + 3i,\ \ -i(3 + i) = 1 - 3i" />
                        <p>の 4 個である。<InlineMath math="1 + 3i" /> はこの中にないので同伴でない。実際 <InlineMath math="(1 + 3i)/(3 + i) = (6 + 8i)/10 \notin \mathbb{Z}[i]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbb{Q}[x]" /> で互除法を用いて、<InlineMath math="a = x^4 + 2x^3 + 2x^2 + 2x + 1" /> と <InlineMath math="b = x^3 + 1" /> の最大公約数（モニックなもの）を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x + 2)(x^3 + 1) = x^4 + 2x^3 + x + 2" /> より</p>
                        <BlockMath math="a = (x + 2)b + (2x^2 + x - 1)" />
                        <p>である。次に <InlineMath math="b" /> を <InlineMath math="r_1 = 2x^2 + x - 1" /> で割ると</p>
                        <BlockMath math="x^3 + 1 = \Bigl(\frac{1}{2}x - \frac{1}{4}\Bigr) r_1 + \frac{3}{4}(x + 1)" />
                        <p>である（右辺を展開して確かめられる）。さらに <InlineMath math="r_1 = (2x - 1)(x + 1)" /> で割り切れる。よって最後の <InlineMath math="0" /> でない余りは <InlineMath math="\frac{3}{4}(x + 1)" /> であり、モニックな最大公約数は <InlineMath math="x + 1" /> である。実際 <InlineMath math="a = (x + 1)^2(x^2 + 1)" />、<InlineMath math="b = (x + 1)(x^2 - x + 1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>ユークリッド関数 <InlineMath math="\delta" /> が <InlineMath math="0" /> でない任意の <InlineMath math="a, b" /> について <InlineMath math="\delta(a) \leq \delta(ab)" /> を満たすユークリッド整域 <InlineMath math="D" /> で、<InlineMath math="a, b \neq 0" /> かつ <InlineMath math="\delta(ab) = \delta(a)" /> ならば <InlineMath math="b" /> は単元であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a" /> を <InlineMath math="ab" /> で割って <InlineMath math="a = q \cdot ab + r" /> とする。<InlineMath math="r = a(1 - qb)" /> である。<InlineMath math="r \neq 0" /> なら、仮定より <InlineMath math="\delta(r) = \delta(a(1 - qb)) \geq \delta(a) = \delta(ab)" /> となり、<InlineMath math="\delta(r) < \delta(ab)" /> に反する。よって <InlineMath math="r = 0" />、すなわち <InlineMath math="a(1 - qb) = 0" /> である。<InlineMath math="a \neq 0" /> で <InlineMath math="D" /> は整域なので <InlineMath math="qb = 1" /> となり、<InlineMath math="b" /> は単元である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="\mathbb{Z}[i]" /> で互除法を用いて <InlineMath math="\gcd(3 + 4i, 1 + 3i)" /> を求め、それを <InlineMath math="(3 + 4i)x + (1 + 3i)y" /> の形に表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(3 + 4i)/(1 + 3i) = (15 - 5i)/10 = 1.5 - 0.5i" /> である。商として <InlineMath math="q = 1" /> をとると、余りは <InlineMath math="r = 2 + i" /> で <InlineMath math="N(r) = 5 < 10" /> である。次に</p>
                        <BlockMath math="\frac{1 + 3i}{2 + i} = \frac{(1 + 3i)(2 - i)}{5} = 1 + i" />
                        <p>で割り切れる。よって <InlineMath math="\gcd \sim 2 + i" /> であり、<InlineMath math="2 + i = (3 + 4i) \cdot 1 + (1 + 3i) \cdot (-1)" /> である。実際 <InlineMath math="3 + 4i = (2 + i)^2" />、<InlineMath math="1 + 3i = (2 + i)(1 + i)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="\omega = (-1 + \sqrt{-3})/2" /> とし、<InlineMath math="\mathbb{Z}[\omega] = \{a + b\omega \mid a, b \in \mathbb{Z}\}" /> とする（<InlineMath math="\omega^2 = -1 - \omega" /> より部分環である）。<InlineMath math="N(a + b\omega) = |a + b\omega|^2 = a^2 - ab + b^2" /> をユークリッド関数として、<InlineMath math="\mathbb{Z}[\omega]" /> がユークリッド整域であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega = -\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}i" /> なので <InlineMath math="|a + b\omega|^2 = (a - b/2)^2 + 3b^2/4 = a^2 - ab + b^2" /> であり、<InlineMath math="N" /> は複素数の絶対値の 2 乗として乗法的で、<InlineMath math="s, t \in \mathbb{Q}" /> についても <InlineMath math="N(s + t\omega) = s^2 - st + t^2" /> である。</p>
                        <p className="mt-4"><InlineMath math="\alpha, \beta \in \mathbb{Z}[\omega]" />、<InlineMath math="\beta \neq 0" /> とする。<InlineMath math="\alpha/\beta = \alpha\bar{\beta}/N(\beta)" /> で、<InlineMath math="\bar{\beta} \in \mathbb{Z}[\omega]" />（<InlineMath math="\bar{\omega} = \omega^2" />）なので、<InlineMath math="\alpha/\beta = x + y\omega" />（<InlineMath math="x, y \in \mathbb{Q}" />）と書ける。<InlineMath math="|x - m|, |y - n| \leq 1/2" /> となる整数をとり <InlineMath math="q = m + n\omega" />、<InlineMath math="r = \alpha - q\beta" /> とおくと、<InlineMath math="s = x - m" />、<InlineMath math="t = y - n" /> について</p>
                        <BlockMath math="\begin{aligned} N(r) &= N(\beta)(s^2 - st + t^2) \\ &\leq N(\beta)\Bigl(\frac{1}{4} + \frac{1}{4} + \frac{1}{4}\Bigr) < N(\beta) \end{aligned}" />
                        <p>である。よって <InlineMath math="\mathbb{Z}[\omega]" /> はユークリッド整域である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="p" /> を <InlineMath math="p \equiv 3 \pmod 4" /> を満たす素数とする。<InlineMath math="p = \alpha\beta" />（<InlineMath math="\alpha, \beta \in \mathbb{Z}[i]" />）ならば、<InlineMath math="\alpha" /> または <InlineMath math="\beta" /> は <InlineMath math="\mathbb{Z}[i]" /> の単元であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>ノルムをとると <InlineMath math="p^2 = N(p) = N(\alpha)N(\beta)" /> である（Proposition 5.2-1）。<InlineMath math="N(\alpha), N(\beta)" /> は正の整数なので、<InlineMath math="(N(\alpha), N(\beta))" /> は <InlineMath math="(1, p^2)" />、<InlineMath math="(p, p)" />、<InlineMath math="(p^2, 1)" /> のいずれかである。</p>
                        <p className="mt-4"><InlineMath math="N(\alpha) = p" /> と仮定し、<InlineMath math="\alpha = a + bi" /> とすると <InlineMath math="a^2 + b^2 = p" /> である。整数の平方は <InlineMath math="4" /> を法として <InlineMath math="0" /> または <InlineMath math="1" /> なので、<InlineMath math="a^2 + b^2 \equiv 0, 1, 2 \pmod 4" /> である。これは <InlineMath math="p \equiv 3 \pmod 4" /> に反する。よって <InlineMath math="N(\alpha) = 1" /> または <InlineMath math="N(\beta) = 1" /> であり、Proposition 5.2-1 (2) より <InlineMath math="\alpha" /> または <InlineMath math="\beta" /> は単元である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="D" /> をユークリッド関数 <InlineMath math="\delta" /> をもつユークリッド整域とする。<InlineMath math="a \neq 0" /> について</p>
                    <BlockMath math="\delta'(a) = \min\{\delta(ab) \mid b \in D \setminus \{0\}\}" />
                    <p>とおく。<InlineMath math="\delta'" /> もユークリッド関数であり、<InlineMath math="0" /> でない任意の <InlineMath math="a, c" /> について <InlineMath math="\delta'(a) \leq \delta'(ac)" /> を満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>最小値は非負整数の空でない集合の最小値として存在し、<InlineMath math="b = 1" /> をとれば <InlineMath math="\delta'(a) \leq \delta(a)" /> である。</p>
                        <p className="mt-4"><b>単調性。</b><InlineMath math="\{acb \mid b \neq 0\} \subset \{ab' \mid b' \neq 0\}" />（<InlineMath math="b' = cb \neq 0" />、整域なので）だから、最小値を比べて <InlineMath math="\delta'(ac) \geq \delta'(a)" /> である。</p>
                        <p className="mt-4"><b>割り算。</b><InlineMath math="a \in D" />、<InlineMath math="b \neq 0" /> とし、<InlineMath math="\delta'(b) = \delta(bc)" /> となる <InlineMath math="c \neq 0" /> をとる。<InlineMath math="a" /> を <InlineMath math="bc" /> で <InlineMath math="\delta" /> について割ると <InlineMath math="a = q(bc) + r" />、<InlineMath math="r = 0" /> または <InlineMath math="\delta(r) < \delta(bc)" /> である。すると <InlineMath math="a = (qc)b + r" /> であり、<InlineMath math="r \neq 0" /> なら</p>
                        <BlockMath math="\delta'(r) \leq \delta(r) < \delta(bc) = \delta'(b)" />
                        <p>である。よって <InlineMath math="\delta'" /> はユークリッド関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="\mathbb{Z}[\sqrt{2}] = \{a + b\sqrt{2} \mid a, b \in \mathbb{Z}\}" /> は、<InlineMath math="\delta(a + b\sqrt{2}) = |a^2 - 2b^2|" /> をユークリッド関数とするユークリッド整域であることを証明せよ。<InlineMath math="\sqrt{2}" /> が無理数であることは使ってよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s, t \in \mathbb{Q}" /> について <InlineMath math="\sigma(s + t\sqrt{2}) = s - t\sqrt{2}" />、<InlineMath math="\mathrm{N}(\xi) = \xi\sigma(\xi) = s^2 - 2t^2" /> とおく。<InlineMath math="\sigma" /> は積を保つ（積の公式で <InlineMath math="\sqrt{2}" /> の係数の符号が反転するだけである）ので、<InlineMath math="\mathrm{N}(\xi\eta) = \mathrm{N}(\xi)\mathrm{N}(\eta)" /> である。<InlineMath math="\sqrt{2}" /> は無理数なので、<InlineMath math="\xi \neq 0" /> なら <InlineMath math="\mathrm{N}(\xi) \neq 0" /> である。よって <InlineMath math="\delta = |\mathrm{N}|" /> は <InlineMath math="\mathbb{Z}[\sqrt{2}] \setminus \{0\}" /> 上で正の整数値をとる。<InlineMath math="\mathbb{Z}[\sqrt{2}]" /> は <InlineMath math="\mathbb{R}" /> の部分環なので整域である。</p>
                        <p className="mt-4"><InlineMath math="\alpha, \beta \in \mathbb{Z}[\sqrt{2}]" />、<InlineMath math="\beta \neq 0" /> とする。<InlineMath math="\alpha/\beta = \alpha\sigma(\beta)/\mathrm{N}(\beta) = x + y\sqrt{2}" />（<InlineMath math="x, y \in \mathbb{Q}" />）と書ける。<InlineMath math="|x - m|, |y - n| \leq 1/2" /> となる整数をとり、<InlineMath math="q = m + n\sqrt{2}" />、<InlineMath math="r = \alpha - q\beta \in \mathbb{Z}[\sqrt{2}]" /> とおく。<InlineMath math="s = x - m" />、<InlineMath math="t = y - n" /> とすると <InlineMath math="r = \beta(s + t\sqrt{2})" /> なので</p>
                        <BlockMath math="\delta(r) = \delta(\beta)\,|s^2 - 2t^2|" />
                        <p>である。<InlineMath math="0 \leq s^2 \leq 1/4" />、<InlineMath math="0 \leq 2t^2 \leq 1/2" /> より <InlineMath math="|s^2 - 2t^2| \leq \max(s^2, 2t^2) \leq 1/2" /> なので、<InlineMath math="r \neq 0" /> なら <InlineMath math="\delta(r) \leq \delta(\beta)/2 < \delta(\beta)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
