import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>(1) <InlineMath math="f = 12x^3 - 18x + 6 \in \mathbb{Z}[x]" /> の内容 <InlineMath math="c(f)" /> を求め、<InlineMath math="f = c(f) f_0" />（<InlineMath math="f_0" /> は原始多項式）と表せ。</p>
                    <p className="mt-2">(2) <InlineMath math="g = \frac{3}{4}x^2 - \frac{1}{2}x + 1 \in \mathbb{Q}[x]" /> を、有理数と原始多項式の積で表せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\gcd(12, 0, -18, 6) = 6" /> なので <InlineMath math="c(f) = 6" /> であり、<InlineMath math="f = 6(2x^3 - 3x + 1)" /> である。<InlineMath math="\gcd(2, -3, 1) = 1" /> なので <InlineMath math="2x^3 - 3x + 1" /> は原始的である。</p>
                        <p className="mt-4">(2) 分母の最小公倍数 <InlineMath math="4" /> を掛けると <InlineMath math="4g = 3x^2 - 2x + 4" /> で、<InlineMath math="\gcd(3, -2, 4) = 1" /> なので原始的である。よって <InlineMath math="g = \frac{1}{4}(3x^2 - 2x + 4)" /> である（Lemma 8.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>アイゼンシュタインの判定法を用いて、次の多項式が <InlineMath math="\mathbb{Q}[x]" /> で既約であることを示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="x^4 + 10x + 5" />　(2) <InlineMath math="2x^5 - 6x^3 + 9x^2 - 15" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="p = 5" /> とする。最高次係数 <InlineMath math="1" /> は <InlineMath math="5" /> で割り切れず、他の係数 <InlineMath math="0, 0, 10, 5" /> は <InlineMath math="5" /> で割り切れ、定数項 <InlineMath math="5" /> は <InlineMath math="25" /> で割り切れない。よって既約である（Theorem 8.4-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="p = 3" /> とする。最高次係数 <InlineMath math="2" /> は <InlineMath math="3" /> で割り切れず、他の係数 <InlineMath math="0, -6, 9, 0, -15" /> は <InlineMath math="3" /> で割り切れ、定数項 <InlineMath math="-15" /> は <InlineMath math="9" /> で割り切れない。よって既約である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>有理根定理を用いて <InlineMath math="f = 2x^3 - x^2 - 2x + 1" /> の有理数の根をすべて求め、<InlineMath math="f" /> を <InlineMath math="\mathbb{Z}[x]" /> で既約分解せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 8.2-1 より、有理根 <InlineMath math="p/q" /> は <InlineMath math="p \mid 1" />、<InlineMath math="q \mid 2" /> を満たすので、候補は <InlineMath math="\pm 1, \pm 1/2" /> である。</p>
                        <BlockMath math="\begin{aligned} f(1) &= 2 - 1 - 2 + 1 = 0 \\ f(-1) &= -2 - 1 + 2 + 1 = 0 \\ f(1/2) &= 1/4 - 1/4 - 1 + 1 = 0 \end{aligned}" />
                        <p>であり、<InlineMath math="f(-1/2) = -1/4 - 1/4 + 1 + 1 = 3/2 \neq 0" /> である。よって有理根は <InlineMath math="1, -1, 1/2" /> で、</p>
                        <BlockMath math="f = (x - 1)(x + 1)(2x - 1)" />
                        <p>である。3 つの因子は原始的な 1 次式なので <InlineMath math="\mathbb{Z}[x]" /> の既約元であり（Proposition 8.3-1）、<InlineMath math="c(f) = 1" /> なので、これが既約分解である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="x^4 + 1" /> が <InlineMath math="\mathbb{Q}[x]" /> で既約であることを、<InlineMath math="x" /> を <InlineMath math="x + 1" /> に置き換えて示せ。</p>
                    <ExerciseSolution>
                        <p>二項定理より</p>
                        <BlockMath math="(x + 1)^4 + 1 = x^4 + 4x^3 + 6x^2 + 4x + 2" />
                        <p>である。<InlineMath math="p = 2" /> について、最高次係数 <InlineMath math="1" /> は <InlineMath math="2" /> で割り切れず、他の係数 <InlineMath math="4, 6, 4, 2" /> は <InlineMath math="2" /> で割り切れ、定数項 <InlineMath math="2" /> は <InlineMath math="4" /> で割り切れない。よってアイゼンシュタインの判定法より既約であり、Proposition 8.4-1 より <InlineMath math="x^4 + 1" /> も既約である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="f = x^4 + 4x^3 + 3x + 5" /> が <InlineMath math="\mathbb{Q}[x]" /> で既約であることを、法 2 での還元を用いて示せ。</p>
                    <ExerciseSolution>
                        <p>法 2 で還元すると <InlineMath math="\bar{f} = x^4 + x + 1 \in \mathbb{F}_2[x]" /> である。<InlineMath math="\bar{f}(0) = 1" />、<InlineMath math="\bar{f}(1) = 1" /> なので根をもたず、1 次の因子をもたない。<InlineMath math="\bar{f}" /> が 2 次式 2 つの積なら、どちらも根をもたないので <InlineMath math="\mathbb{F}_2" /> 上の既約 2 次式である。<InlineMath math="\mathbb{F}_2" /> 上のモニックな 2 次式 <InlineMath math="x^2, x^2 + 1, x^2 + x, x^2 + x + 1" /> のうち根をもたないのは <InlineMath math="x^2 + x + 1" /> だけなので、<InlineMath math="\bar{f} = (x^2 + x + 1)^2 = x^4 + x^2 + 1" /> となるが、これは <InlineMath math="x^4 + x + 1" /> と異なる。よって <InlineMath math="\bar{f}" /> は既約であり、<InlineMath math="f" /> はモニックなので Proposition 8.4-2 より <InlineMath math="\mathbb{Q}[x]" /> で既約である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p><InlineMath math="x^2 + y^2 - 1" /> が <InlineMath math="\mathbb{Q}[x, y]" /> で既約であることを、<InlineMath math="D = \mathbb{Q}[y]" /> 上の <InlineMath math="x" /> の多項式とみてアイゼンシュタインの判定法を適用することで示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Q}[x, y] = D[x]" />（<InlineMath math="D = \mathbb{Q}[y]" />）とみると、<InlineMath math="f = x^2 + 0 \cdot x + (y^2 - 1)" /> である。<InlineMath math="D" /> は PID なので UFD であり、<InlineMath math="p = y - 1" /> は 1 次式なので既約元、したがって素元である。最高次係数 <InlineMath math="1" /> は <InlineMath math="p" /> で割り切れず、<InlineMath math="x" /> の係数 <InlineMath math="0" /> と定数項 <InlineMath math="y^2 - 1 = (y - 1)(y + 1)" /> は <InlineMath math="p" /> で割り切れる。<InlineMath math="p^2 = (y - 1)^2" /> は <InlineMath math="y^2 - 1" /> を割らない（<InlineMath math="y + 1" /> は <InlineMath math="y - 1" /> で割り切れない）。<InlineMath math="f" /> はモニックで原始的なので、Theorem 8.4-1 より <InlineMath math="D[x] = \mathbb{Q}[x, y]" /> で既約である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p>モニックな <InlineMath math="f \in \mathbb{Z}[x]" /> が <InlineMath math="\mathbb{Q}[x]" /> でモニックな多項式の積 <InlineMath math="f = gh" /> に分解されるならば、<InlineMath math="g, h \in \mathbb{Z}[x]" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Lemma 8.2-1 より <InlineMath math="g = a g_0" />、<InlineMath math="h = b h_0" />（<InlineMath math="a, b \in \mathbb{Q}^\times" />、<InlineMath math="g_0, h_0" /> は原始的）と書ける。<InlineMath math="g_0, h_0" /> の最高次係数を <InlineMath math="m, n \in \mathbb{Z}" /> とすると、<InlineMath math="g" /> がモニックなので <InlineMath math="am = 1" />、同様に <InlineMath math="bn = 1" /> である。<InlineMath math="f = (ab) g_0 h_0" /> で <InlineMath math="g_0 h_0" /> はガウスの補題より原始的、<InlineMath math="f" /> もモニックで原始的なので、Lemma 8.2-1 の一意性より <InlineMath math="ab = \pm 1" /> である。すると <InlineMath math="mn = 1/(ab) = \pm 1" /> なので <InlineMath math="m, n = \pm 1" /> であり、<InlineMath math="a = 1/m = \pm 1" />、<InlineMath math="b = \pm 1" /> である。よって <InlineMath math="g = \pm g_0" />、<InlineMath math="h = \pm h_0" /> は <InlineMath math="\mathbb{Z}[x]" /> に属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p><InlineMath math="f \in \mathbb{Z}[x]" /> が有理数の根 <InlineMath math="a/b" />（<InlineMath math="\gcd(a, b) = 1" />、<InlineMath math="b > 0" />）をもつならば、<InlineMath math="\mathbb{Z}[x]" /> において <InlineMath math="(bx - a) \mid f" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = 0" /> なら明らかなので <InlineMath math="f \neq 0" /> とする。因数定理より <InlineMath math="\mathbb{Q}[x]" /> で <InlineMath math="f = (x - a/b)Q" /> と書けるので、<InlineMath math="f = (bx - a) Q'" />（<InlineMath math="Q' = Q/b \in \mathbb{Q}[x]" />）である。Lemma 8.2-1 より <InlineMath math="Q' = c Q_0" />（<InlineMath math="c \in \mathbb{Q}^\times" />、<InlineMath math="Q_0" /> は原始的）と書ける。<InlineMath math="\gcd(a, b) = 1" /> なので <InlineMath math="bx - a" /> は原始的であり、ガウスの補題より <InlineMath math="(bx - a)Q_0" /> も原始的である。</p>
                        <p className="mt-4"><InlineMath math="f = c \cdot (bx - a)Q_0" /> は <InlineMath math="f" /> の Lemma 8.2-1 の表示であり、<InlineMath math="f \in \mathbb{Z}[x]" /> なので <InlineMath math="c \sim c(f) \in \mathbb{Z}" /> である。よって <InlineMath math="Q' = cQ_0 \in \mathbb{Z}[x]" /> であり、<InlineMath math="\mathbb{Z}[x]" /> で <InlineMath math="(bx - a) \mid f" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="f = a_n x^n + \cdots + a_1 x + a_0 \in \mathbb{Z}[x]" />（<InlineMath math="n \geq 1" />）を原始多項式とし、素数 <InlineMath math="p" /> が <InlineMath math="p \nmid a_0" />、<InlineMath math="p \mid a_i" />（<InlineMath math="1 \leq i \leq n" />）、<InlineMath math="p^2 \nmid a_n" /> を満たすとする。<InlineMath math="f" /> は <InlineMath math="\mathbb{Z}[x]" /> で既約であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>多項式 <InlineMath math="g" /> の次数を <InlineMath math="m" /> とし、<InlineMath math="g^*(x) = x^m g(1/x)" />（係数の順序を逆にした多項式）とおく。<InlineMath math="f^* = a_0 x^n + a_1 x^{n-1} + \cdots + a_n" /> は <InlineMath math="p" /> についてアイゼンシュタインの条件を満たし、係数の集合は <InlineMath math="f" /> と同じなので原始的である。よって Theorem 8.4-1 より <InlineMath math="f^*" /> は <InlineMath math="\mathbb{Z}[x]" /> で既約である。</p>
                        <p className="mt-4"><InlineMath math="f = gh" />（<InlineMath math="g, h" /> は単元でない）と分解したとする。<InlineMath math="f" /> は原始的なので、<InlineMath math="g, h" /> はともに次数が正である（定数の因子は係数の公約数になり単元）。<InlineMath math="a_0 = g(0)h(0) \neq 0" /> なので <InlineMath math="g(0), h(0) \neq 0" /> であり、<InlineMath math="\deg g^* = \deg g" />、<InlineMath math="\deg h^* = \deg h" /> である。<InlineMath math="x^n f(1/x) = x^{\deg g} g(1/x) \cdot x^{\deg h} h(1/x)" /> より <InlineMath math="f^* = g^* h^*" /> となり、<InlineMath math="f^*" /> が次数正の 2 つの多項式の積になって既約性に反する。よって <InlineMath math="f" /> は既約である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="f = x^4 - 10x^2 + 1" /> は <InlineMath math="\mathbb{Q}[x]" /> で既約であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>有理根の候補は <InlineMath math="\pm 1" /> で、<InlineMath math="f(\pm 1) = -8 \neq 0" /> なので 1 次の因子をもたない。<InlineMath math="f" /> が 2 次式 2 つの積に分解するなら、問題 8.7 よりモニックな整数係数の 2 次式の積 <InlineMath math="(x^2 + ax + b)(x^2 + a'x + c)" /> に書ける。<InlineMath math="x^3" /> の係数を比べて <InlineMath math="a' = -a" /> であり、展開すると</p>
                        <BlockMath math="x^4 + (b + c - a^2)x^2 + a(c - b)x + bc" />
                        <p>である。係数を比べて <InlineMath math="b + c - a^2 = -10" />、<InlineMath math="a(c - b) = 0" />、<InlineMath math="bc = 1" /> を得る。</p>
                        <p className="mt-4"><InlineMath math="a = 0" /> なら <InlineMath math="b + c = -10" />、<InlineMath math="bc = 1" /> で、<InlineMath math="b, c" /> は <InlineMath math="t^2 + 10t + 1 = 0" /> の根となるが、判別式 <InlineMath math="96" /> は平方数でないので整数解はない。<InlineMath math="c = b" /> なら <InlineMath math="b^2 = 1" /> より <InlineMath math="b = \pm 1" /> で、<InlineMath math="a^2 = 2b + 10 \in \{12, 8\}" /> となるが、どちらも平方数でない。いずれも矛盾するので、<InlineMath math="f" /> は既約である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
