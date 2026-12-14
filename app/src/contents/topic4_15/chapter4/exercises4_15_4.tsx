import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_15_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="5" /> の分割をすべて書き、5次対称群の既約表現の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(5)" />、<InlineMath math="(4,1)" />、<InlineMath math="(3,2)" />、<InlineMath math="(3,1,1)" />、<InlineMath math="(2,2,1)" />、<InlineMath math="(2,1,1,1)" />、<InlineMath math="(1,1,1,1,1)" /> の7個である。よって既約表現は7個ある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p>分割 <InlineMath math="\lambda = (4,2,1)" /> の共役分割を求めよ。</p>
                    <ExerciseSolution>
                        <p>ヤング図形の列の長さは、左から <InlineMath math="3, 2, 1, 1" /> である。よって <InlineMath math="\lambda' = (3,2,1,1)" /> である。箱の総数はともに <InlineMath math="7" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p>形 <InlineMath math="(4,1)" /> のフック長をすべて求め、次数を計算せよ。（Theorem 4.3-2）</p>
                    <ExerciseSolution>
                        <p>第1行は <InlineMath math="5, 3, 2, 1" />、第2行は <InlineMath math="1" /> である。したがって</p>
                        <BlockMath math="f^{(4,1)} = \frac{5!}{5 \cdot 3 \cdot 2 \cdot 1 \cdot 1} = 4" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>5次対称群のすべての既約表現の次数を求め、2乗の和が <InlineMath math="120" /> になることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>フック長公式により、分割 <InlineMath math="(5), (4,1), (3,2), (3,1,1)" /> の次数は順に <InlineMath math="1, 4, 5, 6" /> であり、共役な分割は同じ次数をもつ。よって次数は <InlineMath math="1, 4, 5, 6, 5, 4, 1" /> である。2乗の和は</p>
                        <BlockMath math="1 + 16 + 25 + 36 + 25 + 16 + 1 = 120" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="S^{(3,2)}" /> の <InlineMath math="S_4" /> への制限と、<InlineMath math="S^{(2,1)}" /> の <InlineMath math="S_4" /> への誘導を、分岐則で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(3,2)" /> から箱を1つ除くと <InlineMath math="(2,2)" /> と <InlineMath math="(3,1)" /> だから、制限は <InlineMath math="S^{(2,2)} \oplus S^{(3,1)}" /> で、次元は <InlineMath math="2 + 3 = 5" /> である。<InlineMath math="(2,1)" /> に箱を1つ加えると <InlineMath math="(3,1), (2,2), (2,1,1)" /> だから、誘導は3つの直和で、次元は <InlineMath math="3 + 2 + 3 = 8 = 4 \cdot 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p>形 <InlineMath math="(3,2)" /> の標準盤をすべて書け。</p>
                    <ExerciseSolution>
                        <p>第1行と第2行を順に並べて表すと、次の5個である。</p>
                        <BlockMath math="\begin{aligned} &123/45, \ 124/35, \ 125/34, \\ &134/25, \ 135/24 \end{aligned}" />
                        <p className="mt-2">個数は <InlineMath math="f^{(3,2)} = 5" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p>4次対称群で <InlineMath math="S^{(2,1,1)}" /> の指標を、共役類 <InlineMath math="e, (1\,2), (1\,2)(3\,4), (1\,2\,3), (1\,2\,3\,4)" /> の順に求めよ。（Proposition 4.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(2,1,1)" /> は <InlineMath math="(3,1)" /> の共役分割だから、指標は <InlineMath math="S^{(3,1)}" /> の指標と符号指標の積である。<InlineMath math="S^{(3,1)}" /> の指標は <InlineMath math="(3, 1, -1, 0, -1)" />、符号指標は <InlineMath math="(1, -1, 1, 1, -1)" /> なので</p>
                        <BlockMath math="(3, -1, -1, 0, 1)" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="0 \leq 2k \leq n" /> のとき、次の等式を証明せよ。</p>
                    <BlockMath math="f^{(n-k, k)} = \binom{n}{k} - \binom{n}{k-1}" />
                    <p className="mt-2">ただし <InlineMath math="k = 0" /> では第2項を <InlineMath math="0" /> とする。</p>
                    <ExerciseSolution>
                        <p>第1行のフック長は、列 <InlineMath math="j \leq k" /> で <InlineMath math="n - k - j + 2" />、列 <InlineMath math="j > k" /> で <InlineMath math="n - k - j + 1" /> である。第1行の積は</p>
                        <BlockMath math="\frac{(n-k+1)!}{n - 2k + 1}" />
                        <p className="mt-2">となり、第2行の積は <InlineMath math="k!" /> である。フック長公式により</p>
                        <BlockMath math="f^{(n-k,k)} = \frac{n! \, (n - 2k + 1)}{(n-k+1)! \, k!}" />
                        <p className="mt-2">である。右辺の2つの二項係数の差を通分すると、同じ値になる。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="\displaystyle a_n = \sum_{\lambda \vdash n} (f^{\lambda})^2" /> とおく。分岐則だけを使って <InlineMath math="a_{n+1} = (n+1) a_n" /> を証明し、<InlineMath math="a_n = n!" /> を導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda \vdash n" /> の誘導の分岐則（Theorem 4.4-2）の次元を比べると、<InlineMath math="(n+1) f^{\lambda}" /> は、<InlineMath math="\lambda" /> に箱を1つ加えた <InlineMath math="\mu" /> にわたる <InlineMath math="f^{\mu}" /> の和である。制限の分岐則（Theorem 4.4-1）より、<InlineMath math="f^{\mu}" /> は <InlineMath math="\mu" /> から箱を1つ除いた <InlineMath math="\lambda" /> にわたる <InlineMath math="f^{\lambda}" /> の和である。和の順序を交換すると</p>
                        <BlockMath math="\begin{aligned} a_{n+1} &= \sum_{\mu} f^{\mu} \sum_{\lambda} f^{\lambda} \\ &= \sum_{\lambda} f^{\lambda} \sum_{\mu} f^{\mu} \\ &= (n+1) a_n \end{aligned}" />
                        <p className="mt-2">となる。<InlineMath math="a_1 = 1" /> だから帰納的に <InlineMath math="a_n = n!" /> である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="\lambda \vdash n" /> で <InlineMath math="f^{\lambda} = 1" /> となるのは、<InlineMath math="\lambda = (n)" /> か <InlineMath math="\lambda = (1, \ldots, 1)" /> に限ることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \leq 2" /> では明らかに正しい。<InlineMath math="n \geq 3" /> とし、<InlineMath math="f^{\lambda} = 1" /> とする。分岐則により <InlineMath math="f^{\lambda}" /> は、箱を1つ除いた図形の次数の和で、各項は <InlineMath math="1" /> 以上だから、除ける角の箱はただ1つである。よって図形は長方形である。長方形の行数と列数がともに2以上とすると、角を除いた図形 <InlineMath math="\mu" /> は角を2つもつので <InlineMath math="f^{\mu} \geq 2" /> となり、<InlineMath math="f^{\lambda} = f^{\mu}" /> に反する。よって1行か1列である。逆にこれらの次数は <InlineMath math="1" /> である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
