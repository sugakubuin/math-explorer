import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="\mathbb{Q}[x]" /> のイデアル <InlineMath math="(x^3 - x,\ x^2 + 2x + 1)" /> の生成元を互除法で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x - 2)(x^2 + 2x + 1) = x^3 - 3x - 2" /> より</p>
                        <BlockMath math="x^3 - x = (x - 2)(x^2 + 2x + 1) + (2x + 2)" />
                        <p>である。次に <InlineMath math="x^2 + 2x + 1 = \tfrac{1}{2}(x + 1)(2x + 2)" /> で割り切れる。よって最大公約数は <InlineMath math="2x + 2 \sim x + 1" /> であり、互除法の最後の余りはイデアルを生成するので（Theorem 5.3-1）、イデアルは <InlineMath math="(x + 1)" /> である。実際 <InlineMath math="x^3 - x = x(x - 1)(x + 1)" />、<InlineMath math="x^2 + 2x + 1 = (x + 1)^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>整数の方程式 <InlineMath math="15x + 21y = 9" /> と <InlineMath math="15x + 21y = 10" /> のそれぞれについて、解をもつかどうかを判定し、もつ場合は解を 1 つ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gcd(15, 21) = 3" /> であり、<InlineMath math="3 = 3 \cdot 15 - 2 \cdot 21" />（<InlineMath math="45 - 42" />）である。<InlineMath math="3 \mid 9" /> なので第 1 式は解をもち、3 倍して <InlineMath math="(x, y) = (9, -6)" /> が解である（<InlineMath math="135 - 126 = 9" />）。<InlineMath math="3 \nmid 10" /> なので第 2 式は解をもたない（Proposition 6.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>ベズーの等式を用いて、<InlineMath math="\mathbb{Z}/40\mathbb{Z}" /> における <InlineMath math="\bar{7}" /> の逆元を求めよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="\begin{aligned} 40 &= 5 \cdot 7 + 5 \\ 7 &= 1 \cdot 5 + 2 \\ 5 &= 2 \cdot 2 + 1 \end{aligned}" />
                        <p>より、逆にたどって</p>
                        <BlockMath math="\begin{aligned} 1 &= 5 - 2 \cdot 2 = 3 \cdot 5 - 2 \cdot 7 \\ &= 3 \cdot 40 - 17 \cdot 7 \end{aligned}" />
                        <p>である。よって <InlineMath math="\bar{7}^{-1} = \overline{-17} = \overline{23}" /> である。検算：<InlineMath math="7 \cdot 23 = 161 = 4 \cdot 40 + 1" />。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>PID <InlineMath math="D" /> の元 <InlineMath math="a, b" /> について、<InlineMath math="(a) \cap (b) = (m)" /> となる <InlineMath math="m" /> は <InlineMath math="a, b" /> の最小公倍数、すなわち <InlineMath math="a \mid m" />、<InlineMath math="b \mid m" /> で、<InlineMath math="a, b" /> の任意の公倍数 <InlineMath math="n" /> について <InlineMath math="m \mid n" /> となる元であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(a) \cap (b)" /> はイデアルなので <InlineMath math="(m)" /> と書ける。<InlineMath math="m \in (a)" />、<InlineMath math="m \in (b)" /> より <InlineMath math="a \mid m" />、<InlineMath math="b \mid m" /> である。<InlineMath math="n" /> が公倍数なら <InlineMath math="n \in (a) \cap (b) = (m)" /> なので <InlineMath math="m \mid n" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="\mathbb{Z}[i]/(5) \cong \mathbb{Z}/5\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}" /> を示せ。<InlineMath math="\mathbb{Z}[i]/(2 + i) \cong \mathbb{Z}/5\mathbb{Z}" />（Example 6.3-3）は使ってよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="5 = (2 + i)(2 - i)" /> である。イデアル <InlineMath math="(2 + i) + (2 - i)" /> は <InlineMath math="4 = (2 + i) + (2 - i)" /> と <InlineMath math="5" /> を含むので <InlineMath math="1 = 5 - 4" /> を含み、<InlineMath math="(2 + i)" /> と <InlineMath math="(2 - i)" /> は互いに素である。Proposition 2.6-1 より <InlineMath math="(2 + i) \cap (2 - i) = (2 + i)(2 - i) = (5)" /> であり、中国剰余定理（Theorem 2.6-2）より</p>
                        <BlockMath math="\mathbb{Z}[i]/(5) \cong \mathbb{Z}[i]/(2 + i) \times \mathbb{Z}[i]/(2 - i)" />
                        <p>である。複素共役 <InlineMath math="\mathbb{Z}[i] \to \mathbb{Z}[i]" /> は環同型で <InlineMath math="(2 + i)" /> を <InlineMath math="(2 - i)" /> に写すので、<InlineMath math="\mathbb{Z}[i]/(2 - i) \cong \mathbb{Z}[i]/(2 + i) \cong \mathbb{Z}/5\mathbb{Z}" /> である。よって主張を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="x^3 - x" /> を含む <InlineMath math="\mathbb{Q}[x]" /> のイデアルをすべて求めよ。また、そのうち素イデアルであるものを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Q}[x]" /> は PID なので、<InlineMath math="x^3 - x" /> を含むイデアルは <InlineMath math="(d)" />（<InlineMath math="d \mid x^3 - x" />）の形であり、<InlineMath math="d" /> はモニックにとれる。<InlineMath math="x^3 - x = x(x - 1)(x + 1)" /> のモニックな約数は 1 次式の積として</p>
                        <BlockMath math="\begin{aligned} &1,\ x,\ x - 1,\ x + 1, \\ &x(x - 1),\ x(x + 1),\ x^2 - 1,\ x^3 - x \end{aligned}" />
                        <p>の 8 個である（モニックな約数 <InlineMath math="d" /> を <InlineMath math="\mathbb{C}[x]" /> で 1 次式の積に分解すると、その根はすべて <InlineMath math="x^3 - x" /> の根 <InlineMath math="0, \pm 1" /> であり、<InlineMath math="x^3 - x" /> の根は重複しないので、<InlineMath math="d" /> は <InlineMath math="x, x - 1, x + 1" /> のいくつかの積である）。よってイデアルは 8 個である。</p>
                        <p className="mt-4">素イデアルは、剰余環が整域になるもので、<InlineMath math="(x)" />、<InlineMath math="(x - 1)" />、<InlineMath math="(x + 1)" /> の 3 個である（剰余環は <InlineMath math="\mathbb{Q}" /> と同型）。2 次以上の <InlineMath math="d" /> では、たとえば <InlineMath math="x \cdot (x - 1) \in (x(x - 1))" /> だが <InlineMath math="x, x - 1 \notin (x(x - 1))" /> のように素イデアルにならず、<InlineMath math="(1)" /> は真のイデアルでない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>PID <InlineMath math="D" /> の元 <InlineMath math="a, b, c" /> について、<InlineMath math="a, b" /> が互いに素で <InlineMath math="a \mid c" />、<InlineMath math="b \mid c" /> ならば <InlineMath math="ab \mid c" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c = as" /> と書く。<InlineMath math="b \mid as" /> で <InlineMath math="a, b" /> は互いに素なので、ユークリッドの補題（Proposition 6.4-1）より <InlineMath math="b \mid s" />、すなわち <InlineMath math="s = bt" /> である。よって <InlineMath math="c = abt" /> で、<InlineMath math="ab \mid c" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>PID <InlineMath math="D" /> の <InlineMath math="0" /> でない元 <InlineMath math="p" /> について、<InlineMath math="(p)" /> が極大イデアルであるための必要十分条件は、<InlineMath math="p" /> が単元でなく、<InlineMath math="p = ab" /> ならば <InlineMath math="a" /> または <InlineMath math="b" /> が単元となることであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(p)" /> が極大とする。<InlineMath math="(p) \neq D" /> より <InlineMath math="p" /> は単元でない。<InlineMath math="p = ab" /> なら <InlineMath math="(p) \subset (a)" /> なので、極大性より <InlineMath math="(a) = (p)" /> または <InlineMath math="(a) = D" /> である。<InlineMath math="(a) = D" /> なら <InlineMath math="a" /> は単元である。<InlineMath math="(a) = (p)" /> なら <InlineMath math="a = pc" /> と書け、<InlineMath math="p = pcb" /> から消去法則で <InlineMath math="cb = 1" />、すなわち <InlineMath math="b" /> は単元である。</p>
                        <p className="mt-4">逆に条件を仮定する。<InlineMath math="p" /> は単元でないので <InlineMath math="(p) \neq D" /> である。<InlineMath math="(p) \subset J" /> となるイデアルを <InlineMath math="J = (a)" /> とすると、<InlineMath math="p = ab" /> と書ける。仮定より <InlineMath math="a" /> が単元なら <InlineMath math="J = D" />、<InlineMath math="b" /> が単元なら <InlineMath math="a = pb^{-1}" /> で <InlineMath math="J = (p)" /> である。よって <InlineMath math="(p)" /> は極大イデアルである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>整域 <InlineMath math="D" /> が次の 2 条件を満たすとする。(i) 任意の <InlineMath math="a, b \in D" /> について、イデアル <InlineMath math="(a, b)" /> は主イデアルである。(ii) 主イデアルの増大列 <InlineMath math="(a_1) \subset (a_2) \subset \cdots" /> は、ある番号から先で一定になる。このとき <InlineMath math="D" /> は PID であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>(i) を繰り返し使うと、有限生成イデアル <InlineMath math="(c_1, \ldots, c_k)" /> はすべて主イデアルである（<InlineMath math="(c_1, c_2) = (d)" /> なら <InlineMath math="(c_1, c_2, c_3) = (d, c_3)" />、以下同様）。</p>
                        <p className="mt-4"><InlineMath math="I" /> を <InlineMath math="(0)" /> でないイデアルとし、<InlineMath math="I" /> が主イデアルでないと仮定する。<InlineMath math="a_1 \in I" /> をとると <InlineMath math="(a_1) \subsetneq I" /> なので、<InlineMath math="c_2 \in I \setminus (a_1)" /> がとれ、<InlineMath math="(a_1, c_2) = (a_2)" /> とおくと <InlineMath math="(a_1) \subsetneq (a_2) \subset I" /> である。<InlineMath math="(a_2) \neq I" /> なので同様に <InlineMath math="(a_2) \subsetneq (a_3) \subset I" /> となる <InlineMath math="a_3" /> がとれる。これを続けると、主イデアルの真の増大列</p>
                        <BlockMath math="(a_1) \subsetneq (a_2) \subsetneq (a_3) \subsetneq \cdots" />
                        <p>が得られ、(ii) に反する。よって <InlineMath math="I" /> は主イデアルであり、<InlineMath math="D" /> は PID である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="D" /> を PID、<InlineMath math="S" /> を <InlineMath math="0 \notin S" /> を満たす積閉集合とする。局所化 <InlineMath math="S^{-1}D" />（商体の部分環とみなす）も PID であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^{-1}D" /> は商体 <InlineMath math="\mathrm{Frac}(D)" /> の部分環なので整域である（Definition 4.4-2 の注意）。<InlineMath math="J" /> を <InlineMath math="S^{-1}D" /> のイデアルとし、<InlineMath math="I = \{x \in D \mid x/1 \in J\}" /> とおく。<InlineMath math="I" /> は <InlineMath math="\lambda : D \to S^{-1}D" /> による <InlineMath math="J" /> の逆像なので <InlineMath math="D" /> のイデアルであり、<InlineMath math="I = (a)" /> と書ける。</p>
                        <p className="mt-4"><InlineMath math="J = (a/1)" /> を示す。<InlineMath math="a \in I" /> より <InlineMath math="a/1 \in J" /> なので <InlineMath math="(a/1) \subset J" /> である。逆に <InlineMath math="x/s \in J" /> なら <InlineMath math="x/1 = (s/1)(x/s) \in J" /> なので <InlineMath math="x \in I" />、すなわち <InlineMath math="x = ra" /> である。よって</p>
                        <BlockMath math="\frac{x}{s} = \frac{r}{s} \cdot \frac{a}{1} \in (a/1)" />
                        <p>である。したがって <InlineMath math="J = (a/1)" /> であり、<InlineMath math="S^{-1}D" /> は PID である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
