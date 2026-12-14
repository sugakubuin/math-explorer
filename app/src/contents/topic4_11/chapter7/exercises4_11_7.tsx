import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_11_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="7" number={1}>
                    <p>標数 <InlineMath math="0" /> の代数閉体 <InlineMath math="k" /> 上で、<InlineMath math="y^2 = x^3 + x" /> が定める曲線の次元を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y^2 - x^3 - x" /> は既約なので、超曲面の次元の公式により次元は <InlineMath math="2 - 1 = 1" /> である（Theorem 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={2}>
                    <p><InlineMath math="u = t^2 / (t + 1)" /> に対して <InlineMath math="[F(t) : F(u)]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>分子と分母は互いに素なので、次数は <InlineMath math="\max(2, 1) = 2" /> である（Proposition 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="f = x^2 / (x - 1)^3 \in F(x)" /> の <InlineMath math="v_x" />、<InlineMath math="v_{x-1}" />、<InlineMath math="v_\infty" /> の値を求め、積公式を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v_x = 2" />、<InlineMath math="v_{x-1} = -3" />、<InlineMath math="v_\infty = 3 - 2 = 1" /> で、ほかの付値は <InlineMath math="0" /> である。<InlineMath math="2 - 3 + 1 = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\mathfrak{p} = (y - x^2, z - x^3) \subset k[x, y, z]" /> が定める曲線の次元を求め、有理曲線であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k[x, y, z]/\mathfrak{p} \cong k[x]" />（<InlineMath math="y \mapsto x^2" />、<InlineMath math="z \mapsto x^3" />）なので <InlineMath math="\mathfrak{p}" /> は素イデアルで、関数体は <InlineMath math="k(x)" /> である。次元は <InlineMath math="1" /> で、有理曲線である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={5}>
                    <p>曲線 <InlineMath math="y^2 = x^2 (x + 1)" /> が有理曲線であることを示せ。</p>
                    <ExerciseSolution>
                        <p>関数体で <InlineMath math="t = y/x" /> とおくと <InlineMath math="t^2 = x + 1" /> なので、<InlineMath math="x = t^2 - 1" />、<InlineMath math="y = t (t^2 - 1)" /> である。よって <InlineMath math="k(V) = k(t)" /> で、<InlineMath math="x" /> は定数でないので <InlineMath math="t" /> は超越的である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="F" /> の標数は <InlineMath math="2" /> でないとする。<InlineMath math="F(t)" /> の自己同型 <InlineMath math="t \mapsto -t" /> の固定体を求めよ。</p>
                    <ExerciseSolution>
                        <p>固定体 <InlineMath math="E" /> は <InlineMath math="t^2" /> を含み、<InlineMath math="[F(t) : F(t^2)] = 2" /> である。自己同型は恒等でないので <InlineMath math="[F(t) : E] = 2" /> で、<InlineMath math="E = F(t^2)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="x e^{x^2}" /> と <InlineMath math="e^{x^2}" /> のうち、初等的な原始関数をもつのはどちらか。指数型の判定条件を使って答えよ。</p>
                    <ExerciseSolution>
                        <p>条件は <InlineMath math="f = a' + 2 x a" /> となる <InlineMath math="a \in \mathbb{C}(x)" /> の存在である（Corollary 7.3-1）。<InlineMath math="f = x" /> では <InlineMath math="a = 1/2" /> があり、原始関数は <InlineMath math="e^{x^2}/2" /> である。<InlineMath math="f = 1" /> では、<InlineMath math="a" /> は多項式でなければならず、次数を比べると解がないので、初等的な原始関数はない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="e^x / x" /> は、定数体を <InlineMath math="\mathbb{C}" /> とする初等拡大に原始関数をもたないことを示せ。</p>
                    <ExerciseSolution>
                        <p>原始関数をもてば、<InlineMath math="\displaystyle \frac{1}{x} = a' + a" /> となる <InlineMath math="a \in \mathbb{C}(x)" /> がある（Corollary 7.3-1）。<InlineMath math="a" /> が <InlineMath math="x = 0" /> に <InlineMath math="k \geq 1" /> 位の極をもてば、<InlineMath math="a' + a" /> は <InlineMath math="k + 1 \geq 2" /> 位の極をもち、<InlineMath math="1/x" /> にならない。<InlineMath math="a" /> が <InlineMath math="0" /> に極をもたなければ、<InlineMath math="a' + a" /> も <InlineMath math="0" /> に極をもたず、やはり矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="G" /> を <InlineMath math="\mathrm{Aut}(F(t)/F)" /> の有限部分群とする。固定体はある <InlineMath math="u" /> により <InlineMath math="F(u)" /> と書け、<InlineMath math="[F(t) : F(u)] = |G|" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>アルティンの定理により、固定体 <InlineMath math="E = F(t)^G" /> について <InlineMath math="[F(t) : E] = |G|" /> である。<InlineMath math="E" /> は <InlineMath math="F" /> を含む。<InlineMath math="E = F" /> なら <InlineMath math="F(t)/F" /> が有限次になり、<InlineMath math="t" /> の超越性に反する。よって <InlineMath math="F \subsetneq E \subset F(t)" /> で、リューロートの定理により <InlineMath math="E = F(u)" /> である（Theorem 7.2-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="v" /> を体 <InlineMath math="K" /> の離散付値とする。<InlineMath math="v(a) < v(b)" /> なら <InlineMath math="v(a + b) = v(a)" /> であることを示せ。さらに、付値環の <InlineMath math="0" /> でないイデアルはすべて、<InlineMath math="v(\pi) = 1" /> の元 <InlineMath math="\pi" /> の冪で生成されることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v(a + b) \geq v(a)" /> である。<InlineMath math="v(-1) = 0" /> なので <InlineMath math="v(-b) = v(b)" /> である。<InlineMath math="v(a + b) > v(a)" /> なら、<InlineMath math="a = (a + b) + (-b)" /> から <InlineMath math="v(a) \geq \min(v(a + b), v(b)) > v(a)" /> となり矛盾する。</p>
                        <p className="mt-2">付値環を <InlineMath math="O" />、<InlineMath math="I \neq 0" /> をそのイデアルとする。<InlineMath math="I" /> の <InlineMath math="0" /> でない元の値の最小値を <InlineMath math="n \geq 0" /> とし、<InlineMath math="v(c) = n" /> の <InlineMath math="c \in I" /> をとる。<InlineMath math="c \pi^{-n}" /> と逆元はともに値が <InlineMath math="0" /> なので <InlineMath math="O" /> の単元で、<InlineMath math="\pi^n \in I" /> である。任意の <InlineMath math="d \in I" /> は <InlineMath math="v(d \pi^{-n}) \geq 0" /> なので <InlineMath math="d \in (\pi^n)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
