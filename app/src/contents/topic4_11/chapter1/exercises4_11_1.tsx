import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_11_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="\mathbb{C}" /> の 2 元 <InlineMath math="\pi" />、<InlineMath math="\pi^2 + 1" /> は <InlineMath math="\mathbb{Q}" /> 上代数的独立か。理由とともに答えよ。</p>
                    <ExerciseSolution>
                        <p>代数的独立でない。<InlineMath math="0" /> でない多項式 <InlineMath math="f = x_2 - x_1^2 - 1" /> が <InlineMath math="f(\pi, \pi^2 + 1) = 0" /> を満たすからである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="F" /> を標数が <InlineMath math="2" /> でない体とする。<InlineMath math="F(x, y)" /> において <InlineMath math="\lbrace x + y, \; x - y \rbrace" /> は <InlineMath math="F" /> 上の超越基底であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = \frac{(x+y) + (x-y)}{2}" />、<InlineMath math="y = \frac{(x+y) - (x-y)}{2}" /> なので <InlineMath math="F(x+y, x-y) = F(x, y)" /> である。超越次数は <InlineMath math="2" /> で、<InlineMath math="2" /> 個の元が全体を生成するので、超越基底である（Proposition 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p><InlineMath math="\mathbb{Q}(\sqrt{2}, \pi, \sqrt{\pi})" /> の <InlineMath math="\mathbb{Q}" /> 上の超越次数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi" /> は超越的で、<InlineMath math="\sqrt{2}" /> と <InlineMath math="\sqrt{\pi}" /> は <InlineMath math="\mathbb{Q}(\pi)" /> 上代数的である。よって <InlineMath math="\lbrace \pi \rbrace" /> が超越基底で、超越次数は <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="n \geq 1" /> とする。<InlineMath math="F(t)" /> において <InlineMath math="\lbrace t^n \rbrace" /> が <InlineMath math="F" /> 上の超越基底であることを示し、<InlineMath math="[F(t) : F(t^n)]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t^n" /> は超越的である。<InlineMath math="t" /> は <InlineMath math="X^n - t^n" /> の根なので <InlineMath math="F(t)" /> は <InlineMath math="F(t^n)" /> 上代数的で、超越基底である。</p>
                        <p className="mt-2"><InlineMath math="u = t^n" /> とおくと <InlineMath math="X^n - u" /> は <InlineMath math="F[u][X]" /> で素元 <InlineMath math="u" /> に関するアイゼンシュタイン多項式なので、<InlineMath math="F(u)" /> 上既約である。よって次数は <InlineMath math="n" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="x, z" /> を不定元とし、<InlineMath math="y = z^2 / x" /> とする。体 <InlineMath math="K = F(x, y, z)" /> の超越次数を求め、<InlineMath math="K" /> が <InlineMath math="F" /> の純超越拡大であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y \in F(x, z)" /> なので <InlineMath math="K = F(x, z)" /> である。<InlineMath math="x, z" /> は不定元なので <InlineMath math="K/F" /> は純超越拡大で、超越次数は <InlineMath math="2" /> である。生成元の間には関係式 <InlineMath math="z^2 = x y" /> があるが、別の独立な生成系がとれる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="F(x, y, z)" /> の基本対称式 <InlineMath math="u = x + y + z" />、<InlineMath math="v = xy + yz + zx" />、<InlineMath math="w = xyz" /> が <InlineMath math="F" /> 上代数的独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x, y, z" /> は <InlineMath math="X^3 - u X^2 + v X - w" /> の根なので、<InlineMath math="F(x, y, z)" /> は <InlineMath math="F(u, v, w)" /> 上代数的である。超越次数は <InlineMath math="3" /> なので、<InlineMath math="\lbrace u, v, w \rbrace" /> に含まれる超越基底（Theorem 1.2-1）は <InlineMath math="3" /> 個の元をもつ。よって <InlineMath math="u, v, w" /> 自身が独立である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="E = F(x^2) \subset K = F(x, y)" /> とする。<InlineMath math="\mathrm{trdeg}_E K" /> を求め、超越基底を 1 組与えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{trdeg}_F K = 2" />、<InlineMath math="\mathrm{trdeg}_F E = 1" /> なので、加法性により <InlineMath math="\mathrm{trdeg}_E K = 1" /> である（Theorem 1.3-1）。<InlineMath math="\lbrace y \rbrace" /> が超越基底である。<InlineMath math="x" /> は <InlineMath math="E" /> 上代数的で、<InlineMath math="K" /> は <InlineMath math="E(y)" /> 上 <InlineMath math="X^2 - x^2" /> の根 <InlineMath math="x" /> で生成されるからである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="K/F" /> を体の拡大、<InlineMath math="E" /> を <InlineMath math="F" /> 上代数的な中間体、<InlineMath math="\alpha_1, \ldots, \alpha_n \in K" /> を <InlineMath math="F" /> 上代数的独立な元とする。<InlineMath math="\alpha_1, \ldots, \alpha_n" /> は <InlineMath math="E" /> 上でも代数的独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L = E(\alpha_1, \ldots, \alpha_n)" /> とする。<InlineMath math="\mathrm{trdeg}_F L \geq n" /> である。一方 <InlineMath math="E/F" /> は代数的なので <InlineMath math="\mathrm{trdeg}_F E = 0" /> で、加法性により <InlineMath math="\mathrm{trdeg}_E L = \mathrm{trdeg}_F L \geq n" /> である。<InlineMath math="L" /> は <InlineMath math="n" /> 個の元 <InlineMath math="\alpha_i" /> で <InlineMath math="E" /> 上生成されるので、超越基底はその中から選べて、個数は <InlineMath math="n" /> 以上である。よって <InlineMath math="\lbrace \alpha_1, \ldots, \alpha_n \rbrace" /> 全体が <InlineMath math="E" /> 上の超越基底で、独立である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="K/F" /> を有限生成な体の拡大、<InlineMath math="\sigma : K \to K" /> を <InlineMath math="F" /> の元を固定する体の準同型とする。<InlineMath math="K" /> は <InlineMath math="\sigma(K)" /> の有限次拡大であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma" /> は <InlineMath math="K" /> から <InlineMath math="\sigma(K)" /> への <InlineMath math="F" /> 上の同型なので、<InlineMath math="\mathrm{trdeg}_F \sigma(K) = \mathrm{trdeg}_F K" /> で、この値は有限である。加法性により</p>
                        <BlockMath math="\mathrm{trdeg}_F K = \mathrm{trdeg}_F \sigma(K) + \mathrm{trdeg}_{\sigma(K)} K" />
                        <p className="mt-2">なので <InlineMath math="\mathrm{trdeg}_{\sigma(K)} K = 0" />、すなわち <InlineMath math="K/\sigma(K)" /> は代数拡大である。<InlineMath math="K" /> は <InlineMath math="\sigma(K)" /> 上有限生成なので、有限次である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="x" /> を不定元、<InlineMath math="\alpha \in F(x) \setminus F" /> とする。<InlineMath math="\alpha" /> は <InlineMath math="F" /> 上超越的で、<InlineMath math="[F(x) : F(\alpha)]" /> は有限であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F(x)/F" /> は純超越拡大なので、<InlineMath math="F" /> 上代数的な元は <InlineMath math="F" /> に属する（Proposition 1.4-1）。よって <InlineMath math="\alpha" /> は超越的である。<InlineMath math="\mathrm{trdeg}_F F(\alpha) = 1 = \mathrm{trdeg}_F F(x)" /> なので、加法性により <InlineMath math="F(x)" /> は <InlineMath math="F(\alpha)" /> 上代数的である。<InlineMath math="F(x)" /> は <InlineMath math="x" /> で生成されるので、次数は有限である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
