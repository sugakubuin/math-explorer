import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_7_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>有限連分数 <InlineMath math="[a_0; a_1, \ldots, a_n]" /> の定義と、単純連分数の定義を述べよ。また、<InlineMath math="[1; 2, 3]" /> を既約分数で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="[a_0] = a_0" />、<InlineMath math="[a_0; a_1, \ldots, a_n] = a_0 + 1/[a_1; \ldots, a_n]" /> で定まる式を有限連分数という。<InlineMath math="a_0" /> が整数で <InlineMath math="a_1, \ldots, a_n" /> が正の整数のとき、単純連分数という（Definition 8.1-1）。</p>
                        <p className="mt-2">内側から計算すると</p>
                        <BlockMath math="\begin{aligned} [1; 2, 3] &= 1 + \cfrac{1}{2 + \cfrac{1}{3}} \\ &= 1 + \cfrac{1}{\frac{7}{3}} = 1 + \frac{3}{7} = \frac{10}{7} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>ユークリッドの互除法を用いて、<InlineMath math="43/30" /> を単純連分数に展開せよ。</p>
                    <ExerciseSolution>
                        <p>互除法を行うと</p>
                        <BlockMath math="\begin{aligned} 43 &= 30 \times 1 + 13, \quad 30 = 13 \times 2 + 4, \\ 13 &= 4 \times 3 + 1, \quad 4 = 1 \times 4 \end{aligned}" />
                        <p className="mt-2">なので、商を並べて <InlineMath math="43/30 = [1; 2, 3, 4]" /> である（Theorem 8.1-1）。検算すると <InlineMath math="3 + 1/4 = 13/4" />、<InlineMath math="2 + 4/13 = 30/13" />、<InlineMath math="1 + 13/30 = 43/30" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>二次無理数の定義を述べよ。また、次の数が二次無理数であるかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\sqrt{5}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\sqrt{9}" /></p>
                    <p className="mt-2">(3) <InlineMath math="(2 + \sqrt{3})/5" /></p>
                    <ExerciseSolution>
                        <p>整数 <InlineMath math="a, b, c" />（<InlineMath math="a \neq 0" />）を係数とする2次方程式 <InlineMath math="ax^2 + bx + c = 0" /> の解となる実数の無理数を、二次無理数という（Definition 8.4-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="\sqrt{5}" /> は <InlineMath math="x^2 - 5 = 0" /> の解であり、<InlineMath math="5" /> は平方数でないので Lemma 8.4-1 (1) より無理数である。よって二次無理数である。</p>
                        <p className="mt-4">(2) <InlineMath math="\sqrt{9} = 3" /> は有理数なので、二次無理数ではない。</p>
                        <p className="mt-4">(3) <InlineMath math="x = (2 + \sqrt{3})/5" /> とすると <InlineMath math="5x - 2 = \sqrt{3}" /> であり、両辺を2乗して <InlineMath math="25x^2 - 20x + 4 = 3" />、すなわち <InlineMath math="25x^2 - 20x + 1 = 0" /> をみたす。<InlineMath math="\sqrt{3}" /> は無理数なので <InlineMath math="x" /> も無理数であり、二次無理数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="43/30 = [1; 2, 3, 4]" /> の近似分数 <InlineMath math="p_k/q_k" /> をすべて求め、<InlineMath math="p_3 q_2 - p_2 q_3" /> の値を確かめよ。また、それを用いて <InlineMath math="43x + 30y = 1" /> の整数解を一組求めよ。</p>
                    <ExerciseSolution>
                        <p>漸化式 <InlineMath math="p_k = a_k p_{k-1} + p_{k-2}" />、<InlineMath math="q_k = a_k q_{k-1} + q_{k-2}" />（<InlineMath math="p_{-2} = 0" />、<InlineMath math="p_{-1} = 1" />、<InlineMath math="q_{-2} = 1" />、<InlineMath math="q_{-1} = 0" />）で計算すると（Definition 8.1-2、Theorem 8.1-2）</p>
                        <BlockMath math="\begin{aligned} p_0 &= 1, & q_0 &= 1, \\ p_1 &= 2 \cdot 1 + 1 = 3, & q_1 &= 2 \cdot 1 + 0 = 2, \\ p_2 &= 3 \cdot 3 + 1 = 10, & q_2 &= 3 \cdot 2 + 1 = 7, \\ p_3 &= 4 \cdot 10 + 3 = 43, & q_3 &= 4 \cdot 7 + 2 = 30 \end{aligned}" />
                        <p className="mt-2">なので、近似分数は <InlineMath math="1, 3/2, 10/7, 43/30" /> である。</p>
                        <BlockMath math="\begin{aligned} p_3 q_2 - p_2 q_3 &= 43 \times 7 - 10 \times 30 \\ &= 301 - 300 = 1 = (-1)^{3-1} \end{aligned}" />
                        <p className="mt-2">であり、Theorem 8.1-3 のとおりである。Corollary 8.1-1 より、<InlineMath math="n = 3" /> として <InlineMath math="x = (-1)^2 q_2 = 7" />、<InlineMath math="y = (-1)^3 p_2 = -10" /> は <InlineMath math="43x + 30y = 1" /> の解である。実際 <InlineMath math="301 - 300 = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="\sqrt{5}" /> を連分数に展開し、近似分数 <InlineMath math="p_k/q_k" />（<InlineMath math="k = 0, 1, 2, 3" />）を求めよ。また、<InlineMath math="k = 2" /> について <InlineMath math="|\sqrt{5} - p_2/q_2| < 1/q_2^2" /> が成り立つことを数値で確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2 < \sqrt{5} < 3" /> より <InlineMath math="a_0 = 2" /> であり（Definition 8.2-1）</p>
                        <BlockMath math="x_1 = \frac{1}{\sqrt{5} - 2} = \frac{\sqrt{5} + 2}{5 - 4} = \sqrt{5} + 2 = 4.236\ldots" />
                        <p className="mt-2">なので <InlineMath math="a_1 = 4" /> である。<InlineMath math="x_2 = 1/(x_1 - 4) = 1/(\sqrt{5} - 2) = x_1" /> なので、以後くり返し、<InlineMath math="\sqrt{5} = [2; 4, 4, 4, \ldots]" /> である。</p>
                        <p className="mt-2">近似分数は <InlineMath math="p_k = 4p_{k-1} + p_{k-2}" />、<InlineMath math="q_k = 4q_{k-1} + q_{k-2}" />（<InlineMath math="k \geq 1" />）より</p>
                        <BlockMath math="\frac{p_0}{q_0} = \frac{2}{1}, \quad \frac{p_1}{q_1} = \frac{9}{4}, \quad \frac{p_2}{q_2} = \frac{38}{17}, \quad \frac{p_3}{q_3} = \frac{161}{72}" />
                        <p className="mt-2">である。<InlineMath math="\sqrt{5} = 2.2360679\ldots" />、<InlineMath math="38/17 = 2.2352941\ldots" /> なので</p>
                        <BlockMath math="\left|\sqrt{5} - \frac{38}{17}\right| = 0.000773\ldots < \frac{1}{17^2} = 0.00346\ldots" />
                        <p className="mt-2">であり、Theorem 8.3-1 のとおりである。さらに Theorem 8.2-1 の上限 <InlineMath math="1/(q_2 q_3) = 1/1224 = 0.000816\ldots" /> よりも小さい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>周期連分数 <InlineMath math="[3; \overline{6}] = [3; 6, 6, 6, \ldots]" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = [\overline{6}] = [6; 6, 6, \ldots]" /> とおくと、Theorem 8.2-2 の証明で見た関係 <InlineMath math="\alpha_j = a_j + 1/\alpha_{j+1}" /> と、末尾の列が同じ <InlineMath math="6, 6, \ldots" /> であることから <InlineMath math="y = 6 + 1/y" /> であり、<InlineMath math="y > 1" /> である。よって <InlineMath math="y^2 - 6y - 1 = 0" /> であり、<InlineMath math="y = 3 + \sqrt{10}" /> である。求める値は</p>
                        <BlockMath math="x = 3 + \frac{1}{y} = 3 + \frac{1}{3 + \sqrt{10}} = 3 + \frac{\sqrt{10} - 3}{10 - 9} = \sqrt{10}" />
                        <p className="mt-2">である。実際 <InlineMath math="3 < \sqrt{10} < 4" /> であり、<InlineMath math="\sqrt{10}" /> を展開すると <InlineMath math="a_0 = 3" />、<InlineMath math="x_1 = 1/(\sqrt{10} - 3) = \sqrt{10} + 3" />、<InlineMath math="a_1 = 6" />、<InlineMath math="x_2 = x_1" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="\sqrt{2} = [1; 2, 2, 2, \ldots]" /> について、次の分数が近似分数であるかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="99/70" /></p>
                    <p className="mt-2">(2) <InlineMath math="24/17" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sqrt{2}" /> の近似分数は、<InlineMath math="p_k = 2p_{k-1} + p_{k-2}" />、<InlineMath math="q_k = 2q_{k-1} + q_{k-2}" /> より</p>
                        <BlockMath math="\frac{1}{1}, \quad \frac{3}{2}, \quad \frac{7}{5}, \quad \frac{17}{12}, \quad \frac{41}{29}, \quad \frac{99}{70}, \quad \ldots" />
                        <p className="mt-2">であり、分母は <InlineMath math="1, 2, 5, 12, 29, 70, \ldots" /> と増加する。</p>
                        <p className="mt-4">(1) <InlineMath math="\sqrt{2} = 1.41421356\ldots" />、<InlineMath math="99/70 = 1.41428571\ldots" /> なので <InlineMath math="|\sqrt{2} - 99/70| = 0.0000721\ldots" /> であり、<InlineMath math="1/(2 \cdot 70^2) = 1/9800 = 0.000102\ldots" /> より小さい。<InlineMath math="99/70" /> は既約（<InlineMath math="\gcd(99, 70) = 1" />）なので、ルジャンドルの判定法（Theorem 8.3-4）より近似分数であり、実際に第5近似分数である。</p>
                        <p className="mt-4">(2) <InlineMath math="|\sqrt{2} - 24/17| = |1.41421\ldots - 1.41176\ldots| = 0.00245\ldots" /> であり、<InlineMath math="1/(2 \cdot 17^2) = 0.00173\ldots" /> より大きいので判定法は使えない。近似分数の分母は狭義増加で、<InlineMath math="12 < 17 < 29" /> なので <InlineMath math="17" /> は分母に現れない。<InlineMath math="24/17" /> は既約なので、近似分数ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p>無理数 <InlineMath math="x" /> の近似分数を <InlineMath math="C_k = p_k/q_k" /> とする。すべての <InlineMath math="k \geq 0" /> について</p>
                    <BlockMath math="C_{k+2} - C_k = \frac{(-1)^k a_{k+2}}{q_k q_{k+2}}" />
                    <p className="mt-2">が成り立つことを証明せよ。さらに、これを用いて <InlineMath math="C_0 < C_2 < C_4 < \cdots < x < \cdots < C_5 < C_3 < C_1" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 8.1-3 より、<InlineMath math="j \geq 1" /> で</p>
                        <BlockMath math="\begin{aligned} C_j - C_{j-1} &= \frac{p_j q_{j-1} - p_{j-1} q_j}{q_j q_{j-1}} \\ &= \frac{(-1)^{j-1}}{q_j q_{j-1}} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="j = k + 2" /> と <InlineMath math="j = k + 1" /> の式を足すと</p>
                        <BlockMath math="\begin{aligned} C_{k+2} - C_k &= \frac{(-1)^{k+1}}{q_{k+2} q_{k+1}} + \frac{(-1)^k}{q_{k+1} q_k} \\ &= \frac{(-1)^k (q_{k+2} - q_k)}{q_k q_{k+1} q_{k+2}} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="q_{k+2} - q_k = a_{k+2} q_{k+1}" />（Definition 8.1-2）を代入して約分すると、主張の等式を得る。</p>
                        <p className="mt-2"><InlineMath math="a_{k+2} \geq 1" />、<InlineMath math="q_k, q_{k+2} > 0" /> なので、<InlineMath math="C_{k+2} - C_k" /> の符号は <InlineMath math="(-1)^k" /> である。よって <InlineMath math="k" /> が偶数なら <InlineMath math="C_k < C_{k+2}" />、奇数なら <InlineMath math="C_k > C_{k+2}" /> であり、<InlineMath math="C_0 < C_2 < C_4 < \cdots" />、<InlineMath math="C_1 > C_3 > C_5 > \cdots" /> である。さらに Theorem 8.2-1 より、偶数番目の近似分数は <InlineMath math="x" /> より小さく、奇数番目の近似分数は <InlineMath math="x" /> より大きい。以上を合わせて主張の不等式を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p>正の整数 <InlineMath math="n" /> について、<InlineMath math="\sqrt{n^2 + 1}" /> の連分数展開は</p>
                    <BlockMath math="\sqrt{n^2 + 1} = [n; \overline{2n}]" />
                    <p className="mt-2">であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n^2 < n^2 + 1 < (n + 1)^2" /> なので <InlineMath math="n < \sqrt{n^2 + 1} < n + 1" /> であり、<InlineMath math="n^2 + 1" /> は平方数でない。Lemma 8.4-1 (1) より <InlineMath math="\sqrt{n^2 + 1}" /> は無理数であり、<InlineMath math="a_0 = \lfloor \sqrt{n^2 + 1} \rfloor = n" /> である（Definition 8.2-1）。次の完全商は</p>
                        <BlockMath math="x_1 = \frac{1}{\sqrt{n^2 + 1} - n} = \frac{\sqrt{n^2 + 1} + n}{(n^2 + 1) - n^2} = \sqrt{n^2 + 1} + n" />
                        <p className="mt-2">である。<InlineMath math="2n < x_1 < 2n + 1" /> なので <InlineMath math="a_1 = 2n" /> であり</p>
                        <BlockMath math="x_2 = \frac{1}{x_1 - 2n} = \frac{1}{\sqrt{n^2 + 1} - n} = x_1" />
                        <p className="mt-2">である。完全商は直前の完全商だけで決まるので、以後すべての <InlineMath math="k \geq 1" /> で <InlineMath math="x_k = x_1" />、<InlineMath math="a_k = 2n" /> である。よって <InlineMath math="\sqrt{n^2 + 1} = [n; \overline{2n}]" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p>正の整数 <InlineMath math="a, b" /> について、純周期連分数 <InlineMath math="x = [\overline{a, b}]" /> は</p>
                    <BlockMath math="x = \frac{ab + \sqrt{a^2 b^2 + 4ab}}{2b}" />
                    <p className="mt-2">であり、二次無理数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 8.2-2 の証明で見た関係 <InlineMath math="\alpha_j = a_j + 1/\alpha_{j+1}" /> を2回使うと、末尾の列がもとの列と同じなので <InlineMath math="x = [a; b, x]" /> であり、<InlineMath math="x > 1" /> である。よって</p>
                        <BlockMath math="x = a + \cfrac{1}{b + \cfrac{1}{x}} = a + \frac{x}{bx + 1}" />
                        <p className="mt-2">である。分母を払うと <InlineMath math="x(bx + 1) = a(bx + 1) + x" />、すなわち</p>
                        <BlockMath math="bx^2 - abx - a = 0" />
                        <p className="mt-2">である。解の公式より <InlineMath math="x = (ab \pm \sqrt{a^2 b^2 + 4ab})/(2b)" /> であり、マイナスの符号では <InlineMath math="\sqrt{a^2 b^2 + 4ab} > ab" /> より負になるので、<InlineMath math="x > 0" /> からプラスの符号をとる。</p>
                        <p className="mt-2"><InlineMath math="D = a^2 b^2 + 4ab" /> が平方数でないことを示す。<InlineMath math="ab \geq 1" /> より</p>
                        <BlockMath math="(ab)^2 < D < (ab)^2 + 4ab + 4 = (ab + 2)^2" />
                        <p className="mt-2">なので、<InlineMath math="D" /> が平方数なら <InlineMath math="D = (ab + 1)^2 = a^2 b^2 + 2ab + 1" /> であり、<InlineMath math="2ab = 1" /> となって矛盾する。よって Lemma 8.4-1 (1) より <InlineMath math="\sqrt{D}" /> は無理数であり、<InlineMath math="x" /> は整数係数の2次方程式 <InlineMath math="bx^2 - abx - a = 0" /> の無理数解、すなわち二次無理数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
