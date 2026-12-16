import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_7_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>整数 <InlineMath math="a" /> が整数 <InlineMath math="b" /> を割り切ること（<InlineMath math="a \mid b" />）の定義を述べよ。また、次の主張の真偽を判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="-6 \mid 42" /></p>
                    <p className="mt-2">(2) <InlineMath math="0 \mid 5" /></p>
                    <p className="mt-2">(3) <InlineMath math="7 \mid 0" /></p>
                    <ExerciseSolution>
                        <p>整数 <InlineMath math="a, b" /> について、<InlineMath math="b = ka" /> となる整数 <InlineMath math="k" /> が存在するとき、<InlineMath math="a" /> は <InlineMath math="b" /> を割り切るといい、<InlineMath math="a \mid b" /> と書く（Definition 1.1-1）。</p>
                        <p className="mt-4">(1) 真である。<InlineMath math="42 = (-7) \times (-6)" /> であり、<InlineMath math="k = -7" /> は整数である。</p>
                        <p className="mt-4">(2) 偽である。どの整数 <InlineMath math="k" /> についても <InlineMath math="k \times 0 = 0 \neq 5" /> なので、<InlineMath math="5 = k \cdot 0" /> となる整数 <InlineMath math="k" /> は存在しない。</p>
                        <p className="mt-4">(3) 真である。<InlineMath math="0 = 0 \times 7" /> であり、<InlineMath math="k = 0" /> とすればよい。一般に、すべての整数は <InlineMath math="0" /> を割り切る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>最大公約数と最小公倍数の定義を述べよ。また、<InlineMath math="\gcd(84, 120)" /> と <InlineMath math="\mathrm{lcm}(84, 120)" /> を約数・倍数を書き出して求め、<InlineMath math="\gcd(a, b) \cdot \mathrm{lcm}(a, b) = ab" /> が成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>整数 <InlineMath math="a, b" /> の両方を割り切る整数を公約数といい、<InlineMath math="a, b" /> の少なくとも一方が <InlineMath math="0" /> でないとき、公約数のうち最大のものを最大公約数 <InlineMath math="\gcd(a, b)" /> という（Definition 1.2-1）。<InlineMath math="a, b" /> の両方の倍数である整数を公倍数といい、<InlineMath math="a, b" /> がともに <InlineMath math="0" /> でないとき、正の公倍数のうち最小のものを最小公倍数 <InlineMath math="\mathrm{lcm}(a, b)" /> という（Definition 1.2-2）。</p>
                        <p className="mt-2"><InlineMath math="84" /> と <InlineMath math="120" /> の正の約数はそれぞれ</p>
                        <BlockMath math="\begin{aligned} 84 &: 1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84, \\ 120 &: 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, \\ &\quad\ 20, 24, 30, 40, 60, 120 \end{aligned}" />
                        <p className="mt-2">である。公約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> とその符号を変えたものなので、<InlineMath math="\gcd(84, 120) = 12" /> である。</p>
                        <p className="mt-2"><InlineMath math="84" /> の正の倍数 <InlineMath math="84, 168, 252, 336, 420, 504, 588, 672, 756, 840" /> のうち、<InlineMath math="120" /> で割り切れる最初のものは <InlineMath math="840 = 120 \times 7" /> なので、<InlineMath math="\mathrm{lcm}(84, 120) = 840" /> である。</p>
                        <p className="mt-2"><InlineMath math="12 \times 840 = 10080" />、<InlineMath math="84 \times 120 = 10080" /> なので、Theorem 1.2-1 の等式が成り立っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>整数 <InlineMath math="a" /> と正の整数 <InlineMath math="b" /> についての除法の原理を述べよ。また、<InlineMath math="a = -17" />、<InlineMath math="b = 5" /> のときの商 <InlineMath math="q" /> と余り <InlineMath math="r" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>整数 <InlineMath math="a" /> と正の整数 <InlineMath math="b" /> に対し、<InlineMath math="a = bq + r" />、<InlineMath math="0 \leq r < b" /> をみたす整数 <InlineMath math="q, r" /> がただ一組存在する（Theorem 1.3-1）。<InlineMath math="q" /> を商、<InlineMath math="r" /> を余りという（Definition 1.3-1）。</p>
                        <p className="mt-2"><InlineMath math="-17 = 5 \times (-4) + 3" /> であり、<InlineMath math="0 \leq 3 < 5" /> をみたすので、<InlineMath math="q = -4" />、<InlineMath math="r = 3" /> である。<InlineMath math="-17 = 5 \times (-3) - 2" /> という書き方もできるが、余り <InlineMath math="-2" /> は <InlineMath math="0 \leq r < 5" /> をみたさないので、除法の原理の余りではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>ユークリッドの互除法を用いて <InlineMath math="\gcd(1071, 462)" /> を求めよ。各段の割り算をすべて示すこと。</p>
                    <ExerciseSolution>
                        <p>互除法（Theorem 1.3-2）を行うと</p>
                        <BlockMath math="\begin{aligned} 1071 &= 462 \times 2 + 147, \\ 462 &= 147 \times 3 + 21, \\ 147 &= 21 \times 7 + 0 \end{aligned}" />
                        <p className="mt-2">である。Lemma 1.3-1 より、各段で最大公約数は変わらないので</p>
                        <BlockMath math="\begin{aligned} \gcd(1071, 462) &= \gcd(462, 147) \\ &= \gcd(147, 21) = \gcd(21, 0) = 21 \end{aligned}" />
                        <p className="mt-2">である。最後の等号は Proposition 1.2-1 (2) による。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>すべての整数 <InlineMath math="n" /> について、<InlineMath math="\gcd(3n + 2, 2n + 1) = 1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Lemma 1.3-1 は、整数 <InlineMath math="a, b, q, r" /> が <InlineMath math="a = bq + r" /> をみたせば、<InlineMath math="a, b" /> の公約数全体と <InlineMath math="b, r" /> の公約数全体が一致することを主張している（<InlineMath math="r" /> の範囲に条件はない）。これを次の等式に順に適用する。</p>
                        <BlockMath math="\begin{aligned} 3n + 2 &= (2n + 1) \times 1 + (n + 1), \\ 2n + 1 &= (n + 1) \times 1 + n, \\ n + 1 &= n \times 1 + 1 \end{aligned}" />
                        <p className="mt-2">すると、<InlineMath math="3n + 2" /> と <InlineMath math="2n + 1" /> の公約数全体は、<InlineMath math="n" /> と <InlineMath math="1" /> の公約数全体に一致する。<InlineMath math="1" /> の約数は <InlineMath math="\pm 1" /> だけなので、公約数全体は <InlineMath math="\{1, -1\}" /> であり、<InlineMath math="\gcd(3n + 2, 2n + 1) = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>フィボナッチ数列 <InlineMath math="F_1 = F_2 = 1" />、<InlineMath math="F_{n+2} = F_{n+1} + F_n" /> の <InlineMath math="F_1" /> から <InlineMath math="F_{10}" /> までを求めよ。また、<InlineMath math="(34, 21)" /> に互除法を適用し、ステップ数（余りが <InlineMath math="0" /> になるまでの割り算の回数）を求めよ。</p>
                    <ExerciseSolution>
                        <p>漸化式（Definition 1.4-2）より</p>
                        <BlockMath math="F_1, \ldots, F_{10} = 1, 1, 2, 3, 5, 8, 13, 21, 34, 55" />
                        <p className="mt-2">である。<InlineMath math="34 = F_9" />、<InlineMath math="21 = F_8" /> に互除法を適用すると</p>
                        <BlockMath math="\begin{aligned} 34 &= 21 \times 1 + 13, & 21 &= 13 \times 1 + 8, & 13 &= 8 \times 1 + 5, \\ 8 &= 5 \times 1 + 3, & 5 &= 3 \times 1 + 2, & 3 &= 2 \times 1 + 1, \\ 2 &= 1 \times 2 + 0 \end{aligned}" />
                        <p className="mt-2">であり、ステップ数は <InlineMath math="7" /> である（Definition 1.4-1）。最後を除くすべての商が <InlineMath math="1" /> で、余りが一つ前のフィボナッチ数になっている。これは Proposition 1.4-1 で <InlineMath math="n = 8" /> とした場合のステップ数 <InlineMath math="n - 1 = 7" /> に一致し、<InlineMath math="\gcd(34, 21) = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="a > b > 0" /> とし、<InlineMath math="b = 100" /> とする。このとき互除法のステップ数が <InlineMath math="10" /> 以下であることを示せ。また、<InlineMath math="b" /> の桁数から得られるラメの定理の評価と比べよ。（Lemma 1.4-1）</p>
                    <ExerciseSolution>
                        <p>ステップ数を <InlineMath math="k" /> とすると、Lemma 1.4-1 より <InlineMath math="b \geq F_{k+1}" />、すなわち <InlineMath math="F_{k+1} \leq 100" /> である。フィボナッチ数は</p>
                        <BlockMath math="F_{11} = 89, \quad F_{12} = 144" />
                        <p className="mt-2">であり、<InlineMath math="n \geq 2" /> で <InlineMath math="F_n" /> は単調増加（<InlineMath math="F_{n+1} = F_n + F_{n-1} > F_n" />）なので、<InlineMath math="F_{k+1} \leq 100" /> ならば <InlineMath math="k + 1 \leq 11" /> である。よって <InlineMath math="k \leq 10" /> である。</p>
                        <p className="mt-2">一方、<InlineMath math="b = 100" /> は3桁なので、ラメの定理（Theorem 1.4-1）からはステップ数が <InlineMath math="5 \times 3 = 15" /> 以下であることがわかる。フィボナッチ数を直接使う評価のほうが精密である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>すべての正の整数 <InlineMath math="n" /> について <InlineMath math="\gcd(F_{n+1}, F_n) = 1" /> であることを、<InlineMath math="n" /> についての帰納法で証明せよ。ここで <InlineMath math="F_n" /> はフィボナッチ数である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 1" /> のとき <InlineMath math="\gcd(F_2, F_1) = \gcd(1, 1) = 1" /> である。</p>
                        <p className="mt-2"><InlineMath math="n \geq 2" /> とし、<InlineMath math="\gcd(F_n, F_{n-1}) = 1" /> を仮定する。フィボナッチ数列の定義（Definition 1.4-2）より</p>
                        <BlockMath math="F_{n+1} = F_n \times 1 + F_{n-1}" />
                        <p className="mt-2">であり、<InlineMath math="F_n \neq 0" /> なので、Lemma 1.3-1 より</p>
                        <BlockMath math="\gcd(F_{n+1}, F_n) = \gcd(F_n, F_{n-1}) = 1" />
                        <p className="mt-2">である。帰納法により、すべての <InlineMath math="n \geq 1" /> で主張が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>すべての正の整数 <InlineMath math="n" /> について、<InlineMath math="\gcd(n! + 1, (n + 1)! + 1) = 1" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = n! + 1" /> とおく。<InlineMath math="(n + 1)! = (n + 1) \cdot n! = (n + 1)(A - 1)" /> なので</p>
                        <BlockMath math="(n + 1)! + 1 = (n + 1)A - n" />
                        <p className="mt-2">である。これを <InlineMath math="(n + 1)! + 1 = A \times (n + 1) + (-n)" /> と見ると、Lemma 1.3-1 より、<InlineMath math="(n + 1)! + 1" /> と <InlineMath math="A" /> の公約数全体は、<InlineMath math="A" /> と <InlineMath math="-n" /> の公約数全体に一致する。<InlineMath math="-n" /> と <InlineMath math="n" /> の約数は同じなので、それは <InlineMath math="A" /> と <InlineMath math="n" /> の公約数全体である。</p>
                        <p className="mt-2">次に、<InlineMath math="n \geq 1" /> より <InlineMath math="(n - 1)!" /> が定義されて <InlineMath math="n! = n \cdot (n - 1)!" /> なので</p>
                        <BlockMath math="A = n \times (n - 1)! + 1" />
                        <p className="mt-2">である。再び Lemma 1.3-1 より、<InlineMath math="A" /> と <InlineMath math="n" /> の公約数全体は <InlineMath math="n" /> と <InlineMath math="1" /> の公約数全体 <InlineMath math="\{1, -1\}" /> に一致する。</p>
                        <p className="mt-2">以上より <InlineMath math="n! + 1" /> と <InlineMath math="(n + 1)! + 1" /> の公約数は <InlineMath math="\pm 1" /> だけであり、最大公約数は <InlineMath math="1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>正の整数 <InlineMath math="m, n" /> について</p>
                    <BlockMath math="\gcd(2^m - 1, 2^n - 1) = 2^{\gcd(m, n)} - 1" />
                    <p className="mt-2">が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m + n" /> についての強い帰納法で示す。</p>
                        <p className="mt-2"><InlineMath math="m = n" /> のときは、両辺とも <InlineMath math="2^m - 1" /> である（<InlineMath math="\gcd(a, a) = |a|" />）。</p>
                        <p className="mt-2"><InlineMath math="m > n" /> のとき、</p>
                        <BlockMath math="2^m - 1 = 2^{m-n}(2^n - 1) + (2^{m-n} - 1)" />
                        <p className="mt-2">が成り立つ（右辺を展開すると <InlineMath math="2^m - 2^{m-n} + 2^{m-n} - 1" /> である）。<InlineMath math="n \geq 1" /> より <InlineMath math="2^n - 1 \neq 0" /> なので、Lemma 1.3-1 より</p>
                        <BlockMath math="\gcd(2^m - 1, 2^n - 1) = \gcd(2^n - 1, 2^{m-n} - 1)" />
                        <p className="mt-2">である。<InlineMath math="m - n \geq 1" /> かつ <InlineMath math="n + (m - n) = m < m + n" /> なので、帰納法の仮定より右辺は <InlineMath math="2^{\gcd(n, m-n)} - 1" /> である。さらに <InlineMath math="m = n \times 1 + (m - n)" /> に Lemma 1.3-1 を適用すると <InlineMath math="\gcd(m, n) = \gcd(n, m - n)" /> なので、左辺は <InlineMath math="2^{\gcd(m, n)} - 1" /> に等しい。</p>
                        <p className="mt-2"><InlineMath math="m < n" /> のときは、<InlineMath math="m" /> と <InlineMath math="n" /> の役割を入れ替えて同様に示せる（最大公約数は対称である、Proposition 1.2-1 (1)）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
