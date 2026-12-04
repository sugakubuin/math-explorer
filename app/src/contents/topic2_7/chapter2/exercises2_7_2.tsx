import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_7_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>ベズーの等式の主張を述べよ。また、<InlineMath math="12x + 42y = \gcd(12, 42)" /> をみたす整数 <InlineMath math="x, y" /> を一組求めよ。</p>
                    <ExerciseSolution>
                        <p>少なくとも一方が <InlineMath math="0" /> でない整数 <InlineMath math="a, b" /> について、<InlineMath math="ax + by = \gcd(a, b)" /> をみたす整数 <InlineMath math="x, y" /> が存在する（Theorem 2.1-1）。</p>
                        <p className="mt-2">互除法により <InlineMath math="42 = 12 \times 3 + 6" />、<InlineMath math="12 = 6 \times 2" /> なので <InlineMath math="\gcd(12, 42) = 6" /> である。第1式から <InlineMath math="6 = 42 - 12 \times 3" /> なので</p>
                        <BlockMath math="12 \times (-3) + 42 \times 1 = -36 + 42 = 6" />
                        <p className="mt-2">であり、<InlineMath math="(x, y) = (-3, 1)" /> が一組の解である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>整数 <InlineMath math="a, b" /> が互いに素であることの定義を述べよ。また、<InlineMath math="35x + 48y = 1" /> をみたす整数 <InlineMath math="x, y" /> を求めることで、<InlineMath math="35" /> と <InlineMath math="48" /> が互いに素であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gcd(a, b) = 1" /> のとき、<InlineMath math="a" /> と <InlineMath math="b" /> は互いに素であるという（Definition 2.4-1）。</p>
                        <p className="mt-2">互除法を行うと</p>
                        <BlockMath math="\begin{aligned} 48 &= 35 \times 1 + 13, & 35 &= 13 \times 2 + 9, \\ 13 &= 9 \times 1 + 4, & 9 &= 4 \times 2 + 1 \end{aligned}" />
                        <p className="mt-2">である。下から逆にたどると</p>
                        <BlockMath math="\begin{aligned} 1 &= 9 - 4 \times 2 = 9 - (13 - 9) \times 2 = 9 \times 3 - 13 \times 2 \\ &= (35 - 13 \times 2) \times 3 - 13 \times 2 = 35 \times 3 - 13 \times 8 \\ &= 35 \times 3 - (48 - 35) \times 8 = 35 \times 11 - 48 \times 8 \end{aligned}" />
                        <p className="mt-2">なので、<InlineMath math="(x, y) = (11, -8)" /> である。実際 <InlineMath math="385 - 384 = 1" /> である。このような <InlineMath math="x, y" /> が存在するので、Theorem 2.4-1 より <InlineMath math="35" /> と <InlineMath math="48" /> は互いに素である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>1次不定方程式 <InlineMath math="ax + by = c" /> が整数解をもつための必要十分条件を述べよ。また、次の方程式が整数解をもつかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="6x + 15y = 9" /></p>
                    <p className="mt-2">(2) <InlineMath math="6x + 15y = 10" /></p>
                    <p className="mt-2">(3) <InlineMath math="14x + 21y = 35" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="ax + by = c" /> が整数解をもつための必要十分条件は <InlineMath math="\gcd(a, b) \mid c" /> である（Theorem 2.2-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="\gcd(6, 15) = 3" /> であり <InlineMath math="3 \mid 9" /> なので、整数解をもつ。例えば <InlineMath math="(x, y) = (-1, 1)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\gcd(6, 15) = 3" /> であり <InlineMath math="3 \nmid 10" /> なので、整数解をもたない。</p>
                        <p className="mt-4">(3) <InlineMath math="\gcd(14, 21) = 7" /> であり <InlineMath math="7 \mid 35" /> なので、整数解をもつ。例えば <InlineMath math="(x, y) = (1, 1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="a = 240" />、<InlineMath math="b = 46" /> に拡張ユークリッド法を適用し、<InlineMath math="r_k, q_k, s_k, t_k" /> の表を作れ。また、<InlineMath math="\gcd(240, 46) = 240s + 46t" /> をみたす整数 <InlineMath math="s, t" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>互除法の商は <InlineMath math="240 = 46 \times 5 + 10" />、<InlineMath math="46 = 10 \times 4 + 6" />、<InlineMath math="10 = 6 \times 1 + 4" />、<InlineMath math="6 = 4 \times 1 + 2" />、<InlineMath math="4 = 2 \times 2 + 0" /> より <InlineMath math="q_1, \ldots, q_5 = 5, 4, 1, 1, 2" /> である。<InlineMath math="s_{k+1} = s_{k-1} - q_k s_k" />、<InlineMath math="t_{k+1} = t_{k-1} - q_k t_k" />（Definition 2.3-1）で計算すると、次の表を得る。</p>
                        <BlockMath math="\begin{array}{c|ccccccc} k & 0 & 1 & 2 & 3 & 4 & 5 & 6 \\ \hline r_k & 240 & 46 & 10 & 6 & 4 & 2 & 0 \\ q_k & & 5 & 4 & 1 & 1 & 2 & \\ s_k & 1 & 0 & 1 & -4 & 5 & -9 & \\ t_k & 0 & 1 & -5 & 21 & -26 & 47 & \end{array}" />
                        <p className="mt-2">最後の <InlineMath math="0" /> でない余りは <InlineMath math="r_5 = 2" /> なので <InlineMath math="\gcd(240, 46) = 2" /> であり、Proposition 2.3-1 より <InlineMath math="(s, t) = (s_5, t_5) = (-9, 47)" /> である。検算すると</p>
                        <BlockMath math="240 \times (-9) + 46 \times 47 = -2160 + 2162 = 2" />
                        <p className="mt-2">である。途中の段でも、例えば <InlineMath math="240 \times 5 + 46 \times (-26) = 1200 - 1196 = 4 = r_4" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="7x + 11y = 100" /> の整数解全体を求めよ。また、<InlineMath math="x, y" /> がともに正である解をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gcd(7, 11) = 1" /> であり、<InlineMath math="7 \times (-3) + 11 \times 2 = 1" /> である。両辺を <InlineMath math="100" /> 倍すると、<InlineMath math="(x_0, y_0) = (-300, 200)" /> が一つの解である。Theorem 2.2-2 より、整数解全体は</p>
                        <BlockMath math="x = -300 + 11t, \quad y = 200 - 7t \quad (t \in \mathbb{Z})" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="x > 0" /> となるのは <InlineMath math="11t > 300" />、すなわち <InlineMath math="t \geq 28" /> のときであり（<InlineMath math="11 \times 27 = 297" />、<InlineMath math="11 \times 28 = 308" />）、<InlineMath math="y > 0" /> となるのは <InlineMath math="7t < 200" />、すなわち <InlineMath math="t \leq 28" /> のときである（<InlineMath math="7 \times 28 = 196" />、<InlineMath math="7 \times 29 = 203" />）。よって <InlineMath math="t = 28" /> だけであり、正の解は <InlineMath math="(x, y) = (8, 4)" /> のみである。実際 <InlineMath math="56 + 44 = 100" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="17x" /> を <InlineMath math="43" /> で割った余りが <InlineMath math="1" /> となる整数 <InlineMath math="x" /> を、<InlineMath math="1 \leq x \leq 42" /> の範囲で求めよ。（Corollary 2.3-1）</p>
                    <ExerciseSolution>
                        <p>互除法を行うと</p>
                        <BlockMath math="\begin{aligned} 43 &= 17 \times 2 + 9, \quad 17 = 9 \times 1 + 8, \\ 9 &= 8 \times 1 + 1 \end{aligned}" />
                        <p className="mt-2">である。逆にたどると</p>
                        <BlockMath math="\begin{aligned} 1 &= 9 - 8 = 9 - (17 - 9) \\ &= 2 \times 9 - 17 = 2(43 - 2 \times 17) - 17 \\ &= 2 \times 43 - 5 \times 17 \end{aligned}" />
                        <p className="mt-2">なので、<InlineMath math="17 \times (-5) = 1 - 2 \times 43" /> である。<InlineMath math="x = -5 + 43 = 38" /> とすると</p>
                        <BlockMath math="\begin{aligned} 17 \times 38 &= 17 \times (-5) + 17 \times 43 \\ &= 1 + 43 \times (17 - 2) = 1 + 43 \times 15 \end{aligned}" />
                        <p className="mt-2">なので、<InlineMath math="17 \times 38 = 646" /> を <InlineMath math="43" /> で割った余りは <InlineMath math="1" /> である。<InlineMath math="1 \leq 38 \leq 42" /> なので、求める <InlineMath math="x" /> は <InlineMath math="38" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>正の整数 <InlineMath math="a, b" /> が互いに素ならば、<InlineMath math="a + b" /> と <InlineMath math="ab" /> も互いに素であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a + b = a \times 1 + b" /> に Lemma 1.3-1 を適用すると <InlineMath math="\gcd(a + b, a) = \gcd(a, b) = 1" /> である。同様に <InlineMath math="a + b = b \times 1 + a" /> より <InlineMath math="\gcd(a + b, b) = \gcd(b, a) = 1" /> である。</p>
                        <p className="mt-2"><InlineMath math="a + b" /> は <InlineMath math="a" /> とも <InlineMath math="b" /> とも互いに素なので、Proposition 2.4-2 より <InlineMath math="\gcd(a + b, ab) = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="a, b" /> を互いに素な正の整数とする。次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="(a - 1)(b - 1)" /> 以上のすべての整数 <InlineMath math="n" /> は、非負整数 <InlineMath math="x, y" /> を用いて <InlineMath math="n = ax + by" /> と表せる。</p>
                    <p className="mt-2">(2) <InlineMath math="ab - a - b" /> は、非負整数 <InlineMath math="x, y" /> を用いて <InlineMath math="ax + by" /> と表すことができない。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\gcd(a, b) = 1 \mid n" /> なので、Theorem 2.2-1 より <InlineMath math="ax + by = n" /> の整数解 <InlineMath math="(x_0, y_0)" /> が存在する。Theorem 2.2-2 より、すべての整数 <InlineMath math="t" /> について <InlineMath math="(x_0 + bt, y_0 - at)" /> も解である。除法の原理（Theorem 1.3-1）により <InlineMath math="x_0 = bq + r" />、<InlineMath math="0 \leq r \leq b - 1" /> と書けるので、<InlineMath math="t = -q" /> とすれば <InlineMath math="x = r" /> は <InlineMath math="0 \leq x \leq b - 1" /> をみたす。このとき</p>
                        <BlockMath math="\begin{aligned} by &= n - ax \\ &\geq (a - 1)(b - 1) - a(b - 1) \\ &= -(b - 1) > -b \end{aligned}" />
                        <p className="mt-2">なので <InlineMath math="y > -1" />、すなわち <InlineMath math="y \geq 0" /> である。よって <InlineMath math="n = ax + by" />（<InlineMath math="x, y \geq 0" />）と表せる。</p>
                        <p className="mt-4">(2) <InlineMath math="ab - a - b = ax + by" />（<InlineMath math="x, y \geq 0" />）と表せたと仮定する。移項すると</p>
                        <BlockMath math="a(x + 1) + b(y + 1) = ab" />
                        <p className="mt-2">である。<InlineMath math="a \mid ab - a(x + 1) = b(y + 1)" /> であり <InlineMath math="\gcd(a, b) = 1" /> なので、ユークリッドの補題（Proposition 2.4-1）より <InlineMath math="a \mid y + 1" /> である。<InlineMath math="y + 1 \geq 1" /> なので <InlineMath math="y + 1 \geq a" /> である。同様に <InlineMath math="b \mid x + 1" /> より <InlineMath math="x + 1 \geq b" /> である。すると</p>
                        <BlockMath math="a(x + 1) + b(y + 1) \geq ab + ab = 2ab > ab" />
                        <p className="mt-2">となり矛盾する。よって <InlineMath math="ab - a - b" /> はこの形に表せない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>整数 <InlineMath math="a, b" /> が互いに素ならば、<InlineMath math="\gcd(a + b, a - b)" /> は <InlineMath math="1" /> または <InlineMath math="2" /> であることを証明せよ。また、どちらの場合も実際に起こることを例で示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a, b" /> は互いに素なので、少なくとも一方は <InlineMath math="0" /> でなく、<InlineMath math="a + b" /> と <InlineMath math="a - b" /> の少なくとも一方も <InlineMath math="0" /> でない（両方が <InlineMath math="0" /> なら <InlineMath math="a = b = 0" />）。よって <InlineMath math="d = \gcd(a + b, a - b)" /> が定まる。</p>
                        <p className="mt-2">Theorem 2.4-1 より <InlineMath math="ax + by = 1" /> をみたす整数 <InlineMath math="x, y" /> がある。このとき</p>
                        <BlockMath math="(a + b)(x + y) + (a - b)(x - y) = 2ax + 2by = 2" />
                        <p className="mt-2">である。<InlineMath math="d" /> は <InlineMath math="a + b" /> と <InlineMath math="a - b" /> を割り切るので、Proposition 1.1-2 より左辺を割り切り、<InlineMath math="d \mid 2" /> である。<InlineMath math="d" /> は正なので <InlineMath math="d = 1" /> または <InlineMath math="d = 2" /> である。</p>
                        <p className="mt-2">例として、<InlineMath math="(a, b) = (2, 1)" /> では <InlineMath math="\gcd(3, 1) = 1" /> であり、<InlineMath math="(a, b) = (3, 1)" /> では <InlineMath math="\gcd(4, 2) = 2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>整数 <InlineMath math="a, b, c" /> について、<InlineMath math="a \neq 0" /> かつ <InlineMath math="\gcd(a, b) = 1" /> ならば</p>
                    <BlockMath math="\gcd(a, bc) = \gcd(a, c)" />
                    <p className="mt-2">が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a \neq 0" /> なので、両辺の最大公約数は定まる。<InlineMath math="d = \gcd(a, c)" />、<InlineMath math="e = \gcd(a, bc)" /> とおく。</p>
                        <p className="mt-2"><InlineMath math="d \mid a" /> かつ <InlineMath math="d \mid c" /> より <InlineMath math="d \mid bc" /> なので、<InlineMath math="d" /> は <InlineMath math="a" /> と <InlineMath math="bc" /> の公約数である。Corollary 2.1-1 より <InlineMath math="d \mid e" /> である。</p>
                        <p className="mt-2">逆に、Theorem 2.4-1 より <InlineMath math="ax + by = 1" /> をみたす整数 <InlineMath math="x, y" /> がある。両辺に <InlineMath math="c" /> を掛けると</p>
                        <BlockMath math="c = a(cx) + (bc)y" />
                        <p className="mt-2">である。<InlineMath math="e \mid a" /> かつ <InlineMath math="e \mid bc" /> なので、Proposition 1.1-2 より <InlineMath math="e \mid c" /> である。よって <InlineMath math="e" /> は <InlineMath math="a" /> と <InlineMath math="c" /> の公約数であり、Corollary 2.1-1 より <InlineMath math="e \mid d" /> である。</p>
                        <p className="mt-2"><InlineMath math="d, e" /> は正の整数で互いに割り切り合うので、Proposition 1.1-4 より <InlineMath math="d = e" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
