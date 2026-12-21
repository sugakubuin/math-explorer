import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_6_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>2 元符号 <InlineMath math="C = \{00000,\ 11100,\ 00111,\ 11011\}" /> の最小距離を求めよ。また、この符号が検出できる誤りの個数の最大値と、訂正できる誤りの個数の最大値を求めよ。</p>
                    <ExerciseSolution>
                        <p>6 通りの組のハミング距離は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} d(00000,11100) &= 3, & d(00000,00111) &= 3, \\ d(00000,11011) &= 4, & d(11100,00111) &= 4, \\ d(11100,11011) &= 3, & d(00111,11011) &= 3 \end{aligned}" />
                        <p>したがって、最小距離は <InlineMath math="d = 3" /> である。最小距離 <InlineMath math="d" /> の符号は、<InlineMath math="d - 1 = 2" /> 個以下の誤りを検出でき、<InlineMath math="\lfloor (d - 1)/2 \rfloor = 1" /> 個以下の誤りを訂正できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>3 元の語 <InlineMath math="\mathbb{F}_3^{\,4}" /> で、ある語から距離 2 以内にある語の個数 <InlineMath math="V_3(4, 2)" /> を求めよ。また、2 元の語 <InlineMath math="\mathbb{F}_2^{\,7}" /> で、距離 1 以内にある語の個数 <InlineMath math="V_2(7, 1)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>距離がちょうど <InlineMath math="i" /> の語は、<InlineMath math="i" /> 個の座標を選び、各座標で元の値以外の <InlineMath math="q - 1" /> 通りを選ぶので、<InlineMath math="\binom{n}{i}(q-1)^i" /> 個である。</p>
                        <BlockMath math="V_3(4, 2) = 1 + 4 \cdot 2 + 6 \cdot 4 = 33, \qquad V_2(7, 1) = 1 + 7 = 8" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>最小距離 5 の符号を使って、受信語に誤りが 1 個あるとき、同時に訂正できる消失の最大個数を求めよ。また、誤りがないとき、訂正できる消失の最大個数を求めよ。（Proposition 1.3-2）</p>
                    <ExerciseSolution>
                        <p>消失 <InlineMath math="s" /> 個と誤り <InlineMath math="e" /> 個を同時に訂正できる条件は、<InlineMath math="s + 2e < d = 5" />、すなわち <InlineMath math="s + 2e \le 4" /> である。</p>
                        <p><InlineMath math="e = 1" /> のとき、<InlineMath math="s \le 2" /> で、消失は最大 2 個である。<InlineMath math="e = 0" /> のとき、<InlineMath math="s \le 4" /> で、消失は最大 4 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>2 元で長さ 8、最小距離 3 の符号の語数 <InlineMath math="M" /> について、ハミング限界から得られる上界を求めよ。また、長さ 6、最小距離 3 についても求めよ。</p>
                    <ExerciseSolution>
                        <p>最小距離 3 の符号は、半径 <InlineMath math="t = 1" /> の球が互いに交わらない。球の大きさは <InlineMath math="V_2(n, 1) = 1 + n" /> で、<InlineMath math="M(1 + n) \le 2^n" /> である。</p>
                        <p><InlineMath math="n = 8" /> では、<InlineMath math="M \le 256/9 \approx 28.4" /> で、<InlineMath math="M \le 28" /> である。<InlineMath math="n = 6" /> では、<InlineMath math="M \le 64/7 \approx 9.14" /> で、<InlineMath math="M \le 9" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>誤り確率 <InlineMath math="p = 0.1" /> の 2 元対称通信路で、長さ 3 の繰り返し符号 <InlineMath math="\{000, 111\}" /> を使う。(1) 誤りが検出されない確率を求めよ。(2) 多数決で復号したとき、復号を誤る確率を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) 誤りが検出されないのは、符号語が別の符号語に変わるとき、すなわち 3 ビットすべてが反転するときで、確率は <InlineMath math="p^3 = 0.001" /> である。</p>
                        <p>(2) 多数決で誤るのは、2 ビット以上が反転するときで、次のとおりである。</p>
                        <BlockMath math="3p^2(1 - p) + p^3 = 3 \cdot 0.01 \cdot 0.9 + 0.001 = 0.028" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>2 元の <InlineMath math="[7, 4, 3]" /> ハミング符号の重み分布は、重み 0 が 1 個、重み 3 が 7 個、重み 4 が 7 個、重み 7 が 1 個である。各符号語の末尾に、全体のパリティ（全成分の和）を加えて、長さ 8 の符号を作る。この符号の最小距離を求めよ。</p>
                    <ExerciseSolution>
                        <p>パリティを加えると、すべての符号語の重みが偶数になる。重みが奇数の語は、パリティ 1 が加わって、重みが 1 増える。したがって、重み 3 の 7 個は重み 4 に、重み 7 の 1 個は重み 8 になり、重み 4 の 7 個は変わらない。</p>
                        <p>0 でない符号語の重みは、4（<InlineMath math="7 + 7 = 14" /> 個）か 8（1 個）で、最小の重みは 4 である。この符号は線形なので、最小距離は 4 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>3 元の長さ 5 の語 <InlineMath math="x" /> について、<InlineMath math="x" /> から距離がちょうど 2 の語の個数と、距離 2 以内の語の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>距離がちょうど 2 の語は、座標を 2 個選び、各座標で元と異なる 2 通りを選ぶので、<InlineMath math="\binom{5}{2} \cdot 2^2 = 40" /> 個である。距離 1 の語は <InlineMath math="5 \cdot 2 = 10" /> 個なので、距離 2 以内の語は <InlineMath math="1 + 10 + 40 = 51" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="\mathbb{F}_q^{\,n}" /> の語 <InlineMath math="x, y, z" /> に対し、ハミング距離が三角不等式 <InlineMath math="d(x, z) \le d(x, y) + d(y, z)" /> を満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_i \ne z_i" /> となる座標 <InlineMath math="i" /> を考える。このとき、<InlineMath math="x_i \ne y_i" /> か <InlineMath math="y_i \ne z_i" /> の少なくとも一方が成り立つ。なぜなら、両方が成り立たないとすると、<InlineMath math="x_i = y_i = z_i" /> となるからである。したがって、次の包含が成り立つ。</p>
                        <BlockMath math="\{ i \mid x_i \ne z_i \} \subset \{ i \mid x_i \ne y_i \} \cup \{ i \mid y_i \ne z_i \}" />
                        <p>両辺の個数を比べると、<InlineMath math="d(x, z) \le d(x, y) + d(y, z)" /> が得られる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>最小距離 <InlineMath math="d" /> が奇数の 2 元符号 <InlineMath math="(n, M, d)" /> から、最小距離 <InlineMath math="d + 1" /> の 2 元符号 <InlineMath math="(n + 1, M, d + 1)" /> が作れることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>各符号語 <InlineMath math="c" /> の末尾に、成分の和（<InlineMath math="\bmod 2" />）を加えて、長さ <InlineMath math="n + 1" /> の語 <InlineMath math="\hat c" /> を作る。<InlineMath math="c \mapsto \hat c" /> は単射なので、語数は <InlineMath math="M" /> のままである。</p>
                        <p>2 つの異なる符号語 <InlineMath math="c, c'" /> について、<InlineMath math="d(\hat c, \hat c')" /> を調べる。<InlineMath math="d(c, c')" /> が偶数なら、パリティは一致し、<InlineMath math="d(\hat c, \hat c') = d(c, c') \ge d + 1" /> である（<InlineMath math="d" /> が奇数なので、偶数の <InlineMath math="d(c, c') \ge d" /> は <InlineMath math="d + 1" /> 以上である）。<InlineMath math="d(c, c')" /> が奇数なら、パリティは異なり、<InlineMath math="d(\hat c, \hat c') = d(c, c') + 1 \ge d + 1" /> である。</p>
                        <p>したがって、最小距離は <InlineMath math="d + 1" /> 以上である。<InlineMath math="d(c, c') = d" /> となる組があり、その距離は <InlineMath math="d + 1" /> になるので、最小距離はちょうど <InlineMath math="d + 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>最小距離 <InlineMath math="d" /> の <InlineMath math="q" /> 元符号 <InlineMath math="C \subset \mathbb{F}_q^{\,n}" /> と、<InlineMath math="t = \lfloor (d - 1)/2 \rfloor" /> について、次の不等式を証明せよ。</p>
                    <BlockMath math="|C|\, V_q(n, t) \le q^n" />
                    <ExerciseSolution>
                        <p>各符号語 <InlineMath math="c" /> を中心とする、半径 <InlineMath math="t" /> の球 <InlineMath math="B(c, t) = \{ x \mid d(x, c) \le t \}" /> を考える。異なる符号語 <InlineMath math="c, c'" /> について、<InlineMath math="B(c, t) \cap B(c', t) = \emptyset" /> を示す。もし共通の語 <InlineMath math="x" /> があれば、三角不等式から <InlineMath math="d(c, c') \le d(c, x) + d(x, c') \le 2t \le d - 1" /> となり、最小距離 <InlineMath math="d" /> に反する。</p>
                        <p>したがって、<InlineMath math="|C|" /> 個の球は互いに交わらない。各球は <InlineMath math="V_q(n, t)" /> 個の語を含み、すべて <InlineMath math="\mathbb{F}_q^{\,n}" /> の部分集合なので、<InlineMath math="|C|\, V_q(n, t) \le q^n" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
