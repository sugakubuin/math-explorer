import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="\sqrt{2}" /> の無理数性に関する定理を述べよ。また、集合 <InlineMath math="A = \{q \in \mathbb{Q} \mid q > 0,\ q^2 < 2\}" /> について、有理数の範囲で上限が存在しないことが何を意味するかを説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^2 = 2" /> をみたす有理数 <InlineMath math="x" /> は存在しない（Theorem 1.1-1）。</p>
                        <p className="mt-2"><InlineMath math="A" /> は有理数の範囲で上に有界（たとえば <InlineMath math="2" /> が上界）であるが、有理数の中に最小の上界は存在しない（Proposition 1.1-1）。上限の候補は <InlineMath math="\sqrt{2}" /> であり、それが有理数でないからである。これは、有理数全体には「すき間」があり、上に有界な集合が上限をもつという性質（連続性）が成り立たないことを意味する。実数はこのすき間を埋めるために構成される（§1.1 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>デデキント切断の定義を述べよ。また、<InlineMath math="\sqrt{2}" /> に対応する切断 <InlineMath math="(A, B)" /> を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Q}" /> を 2 つの空でない部分集合 <InlineMath math="A" />、<InlineMath math="B" /> に分割した組 <InlineMath math="(A, B)" /> で、次をみたすものをデデキント切断という（Definition 1.2-1）。</p>
                        <p className="mt-4">(1) <InlineMath math="\mathbb{Q} = A \cup B" />、<InlineMath math="A \cap B = \emptyset" /> である。</p>
                        <p className="mt-4">(2) 任意の <InlineMath math="a \in A" />、<InlineMath math="b \in B" /> について <InlineMath math="a < b" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="A" /> は最大元をもたない。</p>
                        <p className="mt-2"><InlineMath math="\sqrt{2}" /> に対応する切断は</p>
                        <BlockMath math="\begin{aligned} A &= \{q \in \mathbb{Q} \mid q \leq 0 \text{ or } q^2 < 2\}, \\ B &= \{q \in \mathbb{Q} \mid q > 0,\ q^2 > 2\} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="q^2 = 2" /> となる有理数はないので、これは <InlineMath math="\mathbb{Q}" /> の分割である。<InlineMath math="B" /> も最小元をもたない（Example 1.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>有理数列がコーシー列であることの定義と、2 つの有理コーシー列が同値であることの定義を述べよ。また、<InlineMath math="a_n = \frac{1}{n}" /> と <InlineMath math="b_n = \frac{1}{n^2}" /> が同値であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>任意の正の有理数 <InlineMath math="\varepsilon" /> に対して、ある <InlineMath math="N" /> があって、<InlineMath math="m, n \geq N" /> ならば <InlineMath math="|a_m - a_n| < \varepsilon" /> となるとき、<InlineMath math="\{a_n\}" /> をコーシー列という（Definition 1.3-1）。2 つのコーシー列の差 <InlineMath math="a_n - b_n" /> が <InlineMath math="0" /> に収束するとき、両者は同値であるという（Definition 1.3-2）。</p>
                        <p className="mt-2"><InlineMath math="|a_n - b_n| = \frac{1}{n} - \frac{1}{n^2} < \frac{1}{n}" /> である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="N > \frac{1}{\varepsilon}" /> をとれば、<InlineMath math="n \geq N" /> で <InlineMath math="|a_n - b_n| < \varepsilon" /> である。よって同値であり、どちらも実数 <InlineMath math="0" /> を表す（Definition 1.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>有理数列 <InlineMath math="\displaystyle a_n = \sum_{k=1}^n \frac{1}{k^2}" /> がコーシー列であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m > n \geq 1" /> とする。<InlineMath math="k \geq 2" /> について <InlineMath math="\frac{1}{k^2} < \frac{1}{k(k - 1)} = \frac{1}{k - 1} - \frac{1}{k}" /> なので</p>
                        <BlockMath math="\begin{aligned} |a_m - a_n| &= \sum_{k=n+1}^m \frac{1}{k^2} \\ &< \sum_{k=n+1}^m \left(\frac{1}{k - 1} - \frac{1}{k}\right) = \frac{1}{n} - \frac{1}{m} < \frac{1}{n} \end{aligned}" />
                        <p className="mt-2">である。任意の正の有理数 <InlineMath math="\varepsilon" /> に対して <InlineMath math="N > \frac{1}{\varepsilon}" /> となる自然数 <InlineMath math="N" /> をとると、<InlineMath math="m > n \geq N" /> ならば <InlineMath math="|a_m - a_n| < \frac{1}{N} < \varepsilon" /> である（Definition 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>有理数列 <InlineMath math="a_n = 1 - 10^{-n}" />（<InlineMath math="0.9,\ 0.99,\ 0.999,\ \ldots" />）と定数列 <InlineMath math="b_n = 1" /> は、同値な有理コーシー列であることを示せ。これは <InlineMath math="0.999\ldots = 1" /> の厳密な意味を与える。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m > n" /> のとき <InlineMath math="|a_m - a_n| = 10^{-n} - 10^{-m} < 10^{-n} \leq \frac{1}{n}" /> なので、<InlineMath math="\{a_n\}" /> はコーシー列である（Definition 1.3-1）。定数列 <InlineMath math="\{b_n\}" /> もコーシー列である。</p>
                        <p className="mt-2"><InlineMath math="|a_n - b_n| = 10^{-n} \leq \frac{1}{n}" /> なので、<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="N > \frac{1}{\varepsilon}" /> とすれば、<InlineMath math="n \geq N" /> で <InlineMath math="|a_n - b_n| < \varepsilon" /> である。よって 2 つは同値であり（Definition 1.3-2）、同じ実数を表す（Definition 1.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>各 <InlineMath math="n" /> について、有理数 <InlineMath math="1 - \frac{1}{n}" /> に対応する切断の下組を <InlineMath math="A_n = \left\{q \in \mathbb{Q} \mid q < 1 - \frac{1}{n}\right\}" /> とする。これらの実数全体の上限を表す切断の下組を求めよ。</p>
                    <ExerciseSolution>
                        <p>上に有界な切断の集合の上限は、下組の和集合を下組とする切断である（Theorem 1.2-1）。</p>
                        <BlockMath math="\bigcup_{n=1}^\infty A_n = \{q \in \mathbb{Q} \mid q < 1\}" />
                        <p className="mt-2">を示す。<InlineMath math="q < 1 - \frac{1}{n}" /> ならば <InlineMath math="q < 1" /> なので、左辺は右辺に含まれる。逆に <InlineMath math="q < 1" /> ならば、<InlineMath math="\frac{1}{n} < 1 - q" /> となる <InlineMath math="n" /> をとると <InlineMath math="q < 1 - \frac{1}{n}" /> なので、<InlineMath math="q \in A_n" /> である。</p>
                        <p className="mt-2">よって上限は下組 <InlineMath math="\{q \in \mathbb{Q} \mid q < 1\}" /> の切断、すなわち有理数 <InlineMath math="1" /> に対応する実数である（Example 1.2-1、Example 1.2-5）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="u" /> を <InlineMath math="u > 0" />、<InlineMath math="u^2 > 2" /> をみたす有理数とし、<InlineMath math="u' = \frac{u}{2} + \frac{1}{u}" /> とおく。<InlineMath math="u'" /> は有理数で <InlineMath math="0 < u' < u" /> かつ <InlineMath math="u'^2 > 2" /> であることを示せ。これから、<InlineMath math="A = \{q \in \mathbb{Q} \mid q > 0,\ q^2 < 2\}" /> の有理数の上界に最小のものがないことを説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u'" /> は有理数の和と商なので有理数で、<InlineMath math="u' > 0" /> である。</p>
                        <BlockMath math="\begin{aligned} u - u' &= \frac{u}{2} - \frac{1}{u} = \frac{u^2 - 2}{2u} > 0, \\ u'^2 - 2 &= \frac{u^2}{4} + 1 + \frac{1}{u^2} - 2 \\ &= \left(\frac{u}{2} - \frac{1}{u}\right)^2 = \frac{(u^2 - 2)^2}{4u^2} > 0 \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="A" /> の正の有理数の上界 <InlineMath math="u" /> は <InlineMath math="u^2 \geq 2" /> をみたし、Theorem 1.1-1 より <InlineMath math="u^2 > 2" /> である。上の <InlineMath math="u'" /> は <InlineMath math="u'^2 > 2" /> なので <InlineMath math="A" /> の上界であり、<InlineMath math="u" /> より小さい。よって最小の上界は有理数の中にない（Proposition 1.1-1、Example 1.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="\sqrt{2} + \sqrt{3}" /> は無理数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="r = \sqrt{2} + \sqrt{3}" /> が有理数であると仮定する。<InlineMath math="r^2 = 5 + 2\sqrt{6}" /> なので <InlineMath math="\sqrt{6} = \frac{r^2 - 5}{2}" /> は有理数である。</p>
                        <p className="mt-2"><InlineMath math="\sqrt{6} = \frac{p}{q}" />（<InlineMath math="p, q" /> は互いに素な正の整数）とおくと <InlineMath math="p^2 = 6q^2" /> なので <InlineMath math="p^2" /> は偶数であり、<InlineMath math="p" /> も偶数である。<InlineMath math="p = 2p'" /> とおくと <InlineMath math="4p'^2 = 6q^2" />、すなわち <InlineMath math="2p'^2 = 3q^2" /> なので、<InlineMath math="3q^2" /> は偶数で <InlineMath math="q" /> も偶数である。<InlineMath math="p, q" /> がともに偶数となり、互いに素であることに反する。</p>
                        <p className="mt-2">よって <InlineMath math="\sqrt{2} + \sqrt{3}" /> は無理数である（Theorem 1.1-1 と同じ論法）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="\{a_n\}" />、<InlineMath math="\{b_n\}" /> を有理コーシー列とする。<InlineMath math="\{a_n + b_n\}" /> と <InlineMath math="\{a_nb_n\}" /> もコーシー列であることを示せ。</p>
                    <ExerciseSolution>
                        <p>和：<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="m, n \geq N_1" /> で <InlineMath math="|a_m - a_n| < \frac{\varepsilon}{2}" />、<InlineMath math="m, n \geq N_2" /> で <InlineMath math="|b_m - b_n| < \frac{\varepsilon}{2}" /> となる <InlineMath math="N_1, N_2" /> をとる。<InlineMath math="N = \max\{N_1, N_2\}" /> とすると、<InlineMath math="m, n \geq N" /> で</p>
                        <BlockMath math="|(a_m + b_m) - (a_n + b_n)| \leq |a_m - a_n| + |b_m - b_n| < \varepsilon" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">積：Lemma 1.3-1 より、すべての <InlineMath math="n" /> で <InlineMath math="|a_n| \leq M" />、<InlineMath math="|b_n| \leq M" /> となる正の有理数 <InlineMath math="M" /> がある。</p>
                        <BlockMath math="\begin{aligned} |a_mb_m - a_nb_n| &= |a_m(b_m - b_n) + b_n(a_m - a_n)| \\ &\leq M|b_m - b_n| + M|a_m - a_n| \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="m, n \geq N" /> で <InlineMath math="|a_m - a_n| < \frac{\varepsilon}{2M}" />、<InlineMath math="|b_m - b_n| < \frac{\varepsilon}{2M}" /> となる <InlineMath math="N" /> をとれば、右辺は <InlineMath math="\varepsilon" /> より小さい（Definition 1.3-1）。</p>
                        <p className="mt-2">この性質により、同値類の上の和と積（Proposition 1.3-2）が定義できる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="A = \{q \in \mathbb{Q} \mid q \leq 0 \text{ or } q^2 < 2\}" /> は最大元をもたないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a \in A" /> を任意にとり、<InlineMath math="a" /> より大きい <InlineMath math="A" /> の元を見つける。</p>
                        <p className="mt-2"><InlineMath math="a \leq 0" /> のとき：<InlineMath math="1 \in A" />（<InlineMath math="1^2 < 2" />）で、<InlineMath math="1 > a" /> である。</p>
                        <p className="mt-2"><InlineMath math="a > 0" /> のとき：<InlineMath math="a^2 < 2" /> である。有理数 <InlineMath math="h = \min\left\{\frac{1}{2}, \frac{2 - a^2}{2a + 1}\right\} > 0" /> をとる。<InlineMath math="h \leq \frac{1}{2} < 1" /> より <InlineMath math="h^2 < h" /> なので</p>
                        <BlockMath math="\begin{aligned} (a + h)^2 &= a^2 + 2ah + h^2 \\ &< a^2 + h(2a + 1) \leq a^2 + (2 - a^2) = 2 \end{aligned}" />
                        <p className="mt-2">である。よって <InlineMath math="a + h \in A" /> で、<InlineMath math="a + h > a" /> である。</p>
                        <p className="mt-2">いずれの場合も <InlineMath math="a" /> は最大元でないので、<InlineMath math="A" /> は最大元をもたず、Definition 1.2-1 の条件 (3) をみたす。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
