import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_21_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>関数 <InlineMath math="g(\vec{x})" /> と <InlineMath math="h(\vec{x}, y, z)" /> から原始再帰で定まる関数 <InlineMath math="f(\vec{x}, y)" /> の2つの定義式を述べよ。</p>
                    <ExerciseSolution>
                        <p>次の2式である（Definition 1.1-1）。</p>
                        <BlockMath math="\begin{aligned} f(\vec{x}, 0) &= g(\vec{x}), \\ f(\vec{x}, y + 1) &= h(\vec{x}, y, f(\vec{x}, y)) \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p>部分関数 <InlineMath math="g" /> に対して、<InlineMath math="\mu y \, [g(x, y) = 0]" /> の値が <InlineMath math="y" /> であるための条件を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x, y)" /> が定義されて <InlineMath math="0" /> であり、かつすべての <InlineMath math="z \lt y" /> で <InlineMath math="g(x, z)" /> が定義されて <InlineMath math="0" /> でないことである（Definition 1.2-1）。途中で値が定義されない <InlineMath math="z" /> があれば、全体も定義されない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p>チャーチ＝チューリングのテーゼの主張を述べ、これが定理ではない理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>直感的な意味でアルゴリズムによって計算できる部分関数は、部分再帰関数に一致する、という主張である。一方の「アルゴリズムで計算できる」は数学的に定義されていない日常の概念なので、証明の対象にならない（Definition 1.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="\max(x, y)" /> と <InlineMath math="\min(x, y)" /> が原始再帰関数であることを示せ。</p>
                    <ExerciseSolution>
                        <p>打ち切り引き算を使うと、次の式が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \max(x, y) &= x + (y \mathbin{\dot{-}} x), \\ \min(x, y) &= x \mathbin{\dot{-}} (x \mathbin{\dot{-}} y) \end{aligned}" />
                        <p className="mt-2">加法と打ち切り引き算は原始再帰的なので、合成により2つとも原始再帰的である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p>アッカーマン関数の値 <InlineMath math="A(2, 3)" /> と <InlineMath math="A(3, 2)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A(2, y) = 2y + 3" /> より <InlineMath math="A(2, 3) = 9" /> である。<InlineMath math="A(3, y) = 2^{y+3} - 3" /> より <InlineMath math="A(3, 2) = 29" /> である（Example 1.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p>列 <InlineMath math="(1, 0, 2)" /> の符号 <InlineMath math="c" /> を求め、<InlineMath math="c" /> から <InlineMath math="\mathrm{lh}(c)" /> と <InlineMath math="(c)_2" /> を読み取れ。</p>
                    <ExerciseSolution>
                        <p>符号は次のとおりである。</p>
                        <BlockMath math="c = 2^{2} \cdot 3^{1} \cdot 5^{3} = 1500" />
                        <p className="mt-2"><InlineMath math="7" /> は <InlineMath math="1500" /> を割り切らないので <InlineMath math="\mathrm{lh}(c) = 3" /> である。<InlineMath math="5" /> の指数は <InlineMath math="3" /> なので <InlineMath math="(c)_2 = 3 - 1 = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="x" /> を <InlineMath math="r_1" />、<InlineMath math="y" /> を <InlineMath math="r_2" /> に入れて、打ち切り引き算 <InlineMath math="x \mathbin{\dot{-}} y" /> を <InlineMath math="r_0" /> に出力するレジスタ機械のプログラムを作れ。</p>
                    <ExerciseSolution>
                        <p>次の4命令でよい。</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>命令0: <InlineMath math="\mathrm{dec}(2, 1, 2)" /></li>
                            <li>命令1: <InlineMath math="\mathrm{dec}(1, 0, 0)" /></li>
                            <li>命令2: <InlineMath math="\mathrm{dec}(1, 3, 4)" /></li>
                            <li>命令3: <InlineMath math="\mathrm{inc}(0, 2)" /></li>
                        </ul>
                        <p className="mt-2">命令0と1の繰り返しで、<InlineMath math="r_2" /> が尽きるまで <InlineMath math="r_1" /> も1ずつ減らす（<InlineMath math="r_1" /> が <InlineMath math="0" /> ならそのまま）。そのあと命令2と3で <InlineMath math="r_1" /> を <InlineMath math="r_0" /> に移す。命令4はないので停止し、<InlineMath math="r_0 = x \mathbin{\dot{-}} y" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>全単射な再帰関数 <InlineMath math="f : \mathbb{N} \to \mathbb{N}" /> の逆関数は再帰関数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x) = \mu y \, [|f(y) - x| = 0]" /> と定める。<InlineMath math="|f(y) - x|" /> は再帰関数の合成なので再帰的であり、<InlineMath math="g" /> は部分再帰的である。<InlineMath math="f" /> は全射なので、任意の <InlineMath math="x" /> に対して <InlineMath math="f(y) = x" /> となる <InlineMath math="y" /> があり、<InlineMath math="f(y)" /> は常に定義されるから探索は停止する。よって <InlineMath math="g" /> は全域である。<InlineMath math="f" /> は単射なので <InlineMath math="g(x)" /> はその唯一の <InlineMath math="y" /> で、<InlineMath math="g = f^{-1}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p>フィボナッチ数列 <InlineMath math="F_0 = 0" />、<InlineMath math="F_1 = 1" />、<InlineMath math="F_{n+2} = F_{n+1} + F_n" /> は原始再帰関数であることを示せ。</p>
                    <ExerciseSolution>
                        <p>累積帰納法を使う。値の列の符号 <InlineMath math="\bar{F}(n) = \langle F_0, \dots, F_{n-1} \rangle" /> に対して、<InlineMath math="h(n, c)" /> を次で定める。<InlineMath math="n = 0" /> なら <InlineMath math="0" />、<InlineMath math="n = 1" /> なら <InlineMath math="1" />、<InlineMath math="n \geq 2" /> なら <InlineMath math="(c)_{n-1} + (c)_{n-2}" /> とする。場合分けと成分の取り出しは原始再帰的なので、<InlineMath math="h" /> は原始再帰的である。<InlineMath math="F_n = h(n, \bar{F}(n))" /> だから、累積帰納法の定理（Theorem 1.1-1）により <InlineMath math="F" /> は原始再帰的である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="g(x) = A(x, x)" /> とする。任意の原始再帰関数 <InlineMath math="f : \mathbb{N} \to \mathbb{N}" /> に対して、十分大きいすべての <InlineMath math="x" /> で <InlineMath math="f(x) \lt g(x)" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p>アッカーマン関数の定理の証明（Theorem 1.2-1）で示したように、<InlineMath math="f" /> に対して定数 <InlineMath math="c" /> があって、すべての <InlineMath math="x" /> で <InlineMath math="f(x) \lt A(c, x)" /> となる。補題（Lemma 1.2-1）より <InlineMath math="A" /> は第1引数について単調に増加するので、<InlineMath math="x \geq c" /> ならば <InlineMath math="A(c, x) \leq A(x, x)" /> である。よって <InlineMath math="x \geq c" /> で <InlineMath math="f(x) \lt g(x)" /> となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
