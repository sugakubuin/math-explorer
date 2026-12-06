import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_4_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>2 つの集合が対等であることの定義を述べよ。また、<InlineMath math="\mathbb{N}" /> と偶数全体 <InlineMath math="E = \{0, 2, 4, \ldots\}" /> が対等であることを示せ。</p>
                    <ExerciseSolution>
                        <p>全単射 <InlineMath math="f: A \to B" /> が存在するとき、<InlineMath math="A" /> と <InlineMath math="B" /> は対等であるといい、<InlineMath math="A \sim B" /> と書く（Definition 5.1-1）。</p>
                        <p className="mt-2"><InlineMath math="f(n) = 2n" /> は <InlineMath math="\mathbb{N}" /> から <InlineMath math="E" /> への写像である。<InlineMath math="2n = 2m" /> ならば <InlineMath math="n = m" /> なので単射、<InlineMath math="E" /> の元 <InlineMath math="2k" /> は <InlineMath math="f(k)" /> なので全射である。よって <InlineMath math="\mathbb{N} \sim E" /> である。<InlineMath math="E" /> は <InlineMath math="\mathbb{N}" /> の真部分集合であり、有限集合ではこのようなことは起こらない（Proposition 5.1-2、§5.1 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>可算集合の定義を述べよ。また、<InlineMath math="\mathbb{Z}" /> が可算無限であることを、<InlineMath math="\mathbb{N} = \{0, 1, 2, \ldots\}" /> からの全単射を具体的に与えて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{N}" /> と対等な集合を可算無限といい、有限集合または可算無限集合を可算集合という（Definition 5.2-1）。</p>
                        <p className="mt-2"><InlineMath math="f: \mathbb{N} \to \mathbb{Z}" /> を <InlineMath math="f(0) = 0" />、<InlineMath math="f(2k) = k" />、<InlineMath math="f(2k - 1) = -k" />（<InlineMath math="k \geq 1" />）で定める。値は <InlineMath math="0, -1, 1, -2, 2, \ldots" /> となる。正の整数 <InlineMath math="k" /> には <InlineMath math="2k" /> がただ一つ、負の整数 <InlineMath math="-k" /> には <InlineMath math="2k - 1" /> がただ一つ対応するので、全単射である（Example 5.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>カントールの定理とシュレーダー＝ベルンシュタインの定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>カントールの定理：任意の集合 <InlineMath math="A" /> について <InlineMath math="|A| < |\mathcal{P}(A)|" /> である。すなわち、<InlineMath math="A" /> から <InlineMath math="\mathcal{P}(A)" /> への全単射は存在しない（Theorem 5.4-1）。</p>
                        <p className="mt-2">シュレーダー＝ベルンシュタインの定理：単射 <InlineMath math="f: A \to B" /> と単射 <InlineMath math="g: B \to A" /> が存在するならば、<InlineMath math="A" /> と <InlineMath math="B" /> は対等である（Theorem 5.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>写像 <InlineMath math="\pi: \mathbb{N} \times \mathbb{N} \to \mathbb{N}" /> を</p>
                    <BlockMath math="\pi(m, n) = \frac{(m + n)(m + n + 1)}{2} + n" />
                    <p className="mt-2">で定める（これは全単射である）。</p>
                    <p className="mt-2">(1) <InlineMath math="\pi(2, 1)" /> を求めよ。</p>
                    <p className="mt-2">(2) <InlineMath math="\pi(m, n) = 10" /> となる <InlineMath math="(m, n)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="m + n = 3" /> なので <InlineMath math="\pi(2, 1) = \frac{3 \cdot 4}{2} + 1 = 7" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="w = m + n" /> とおくと、<InlineMath math="\frac{w(w + 1)}{2} \leq \pi(m, n) < \frac{(w + 1)(w + 2)}{2}" /> である（<InlineMath math="0 \leq n \leq w" /> より）。<InlineMath math="\frac{4 \cdot 5}{2} = 10 \leq 10 < 15" /> なので <InlineMath math="w = 4" />、<InlineMath math="n = 10 - 10 = 0" />、<InlineMath math="m = 4" /> である。よって <InlineMath math="(m, n) = (4, 0)" /> である（Theorem 5.2-1、Example 5.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>次の対等性を、全単射を具体的に与えて示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="(0, 1) \sim (a, b)" />（<InlineMath math="a < b" />）</p>
                    <p className="mt-2">(2) <InlineMath math="(0, 1) \sim \mathbb{R}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f(x) = a + (b - a)x" /> は狭義単調増加で、<InlineMath math="(0, 1)" /> を <InlineMath math="(a, b)" /> の上へ写す。逆写像は <InlineMath math="f^{-1}(y) = \frac{y - a}{b - a}" /> なので全単射である（Theorem 2.3-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="g(x) = \tan\left(\pi x - \frac{\pi}{2}\right)" /> とする。<InlineMath math="\pi x - \frac{\pi}{2}" /> は <InlineMath math="(0, 1)" /> を <InlineMath math="\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)" /> へ全単射に写し、<InlineMath math="\tan" /> はこの区間で狭義単調増加かつ値域が <InlineMath math="\mathbb{R}" /> である。よって <InlineMath math="g" /> は全単射である（Example 5.5-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="[0, 1]" /> と <InlineMath math="[0, 1)" /> が対等であることを、次の 2 通りで示せ。</p>
                    <p className="mt-2">(1) シュレーダー＝ベルンシュタインの定理を用いる。</p>
                    <p className="mt-2">(2) 全単射を具体的に構成する。</p>
                    <ExerciseSolution>
                        <p>(1) 包含写像 <InlineMath math="[0, 1) \to [0, 1]" /> は単射である。<InlineMath math="g(x) = \frac{x}{2}" /> は <InlineMath math="[0, 1]" /> から <InlineMath math="\left[0, \frac{1}{2}\right] \subset [0, 1)" /> への単射である。Theorem 5.5-1 より対等である（Example 5.5-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="h: [0, 1] \to [0, 1)" /> を、<InlineMath math="n \geq 1" /> について <InlineMath math="h\left(\frac{1}{n}\right) = \frac{1}{n + 1}" />、それ以外の <InlineMath math="x" /> について <InlineMath math="h(x) = x" /> で定める。<InlineMath math="h(1) = \frac{1}{2}" />、<InlineMath math="h\left(\frac{1}{2}\right) = \frac{1}{3}" />、<InlineMath math="\ldots" /> と点を一つずつずらすので、<InlineMath math="1" /> だけが像から外れる。<InlineMath math="\left\{\frac{1}{n}\right\}" /> の上では <InlineMath math="\left\{\frac{1}{n} \mid n \geq 1\right\}" /> から <InlineMath math="\left\{\frac{1}{n} \mid n \geq 2\right\}" /> への全単射、それ以外では恒等写像なので、<InlineMath math="h" /> は全単射である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="|A| = 2" />、<InlineMath math="|B| = 3" /> とする。<InlineMath math="|A \times B|" />、<InlineMath math="|A^B|" />、<InlineMath math="|B^A|" />、<InlineMath math="|\mathcal{P}(B)|" /> を求めよ。ここで <InlineMath math="A^B" /> は <InlineMath math="B" /> から <InlineMath math="A" /> への写像全体である。</p>
                    <ExerciseSolution>
                        <p>Definition 5.1-4 より</p>
                        <BlockMath math="\begin{aligned} |A \times B| &= 2 \cdot 3 = 6, \quad |A^B| = 2^3 = 8, \\ |B^A| &= 3^2 = 9 \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="B" /> の各元の行き先を <InlineMath math="A" /> から独立に選ぶので <InlineMath math="|A^B| = 2^3" /> となる。</p>
                        <p className="mt-2"><InlineMath math="\mathcal{P}(B)" /> は特性関数を通じて <InlineMath math="\{0, 1\}^B" /> と対等なので、<InlineMath math="|\mathcal{P}(B)| = 2^3 = 8" /> である（Proposition 5.1-4、Example 5.1-6）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="\mathbb{N}" /> の有限部分集合全体の集合 <InlineMath math="\mathcal{F}" /> は可算無限であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi: \mathcal{F} \to \mathbb{N}" /> を <InlineMath math="\displaystyle \Phi(S) = \sum_{k \in S} 2^k" />（<InlineMath math="\Phi(\emptyset) = 0" />）で定める。<InlineMath math="S" /> は有限集合なので、和は有限和である。</p>
                        <p className="mt-2">全単射であることを示す。任意の <InlineMath math="m \in \mathbb{N}" /> は 2 進法でただ一通りに <InlineMath math="\displaystyle m = \sum_{k \in S} 2^k" />（<InlineMath math="S" /> は有限集合）と表される。存在より <InlineMath math="\Phi" /> は全射であり、一意性より単射である。</p>
                        <p className="mt-2">よって <InlineMath math="\mathcal{F} \sim \mathbb{N}" /> であり、<InlineMath math="\mathcal{F}" /> は可算無限である（Definition 5.2-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="0" /> と <InlineMath math="1" /> からなる無限列 <InlineMath math="(x_0, x_1, x_2, \ldots)" /> のうち、ある番号から先がすべて <InlineMath math="0" /> であるもの全体を <InlineMath math="Z" /> とする。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="Z" /> は可算である。</p>
                    <p className="mt-2">(2) ある番号から先がすべて <InlineMath math="0" /> ではない列全体は、非可算である。</p>
                    <ExerciseSolution>
                        <p>(1) 列 <InlineMath math="x \in Z" /> に、<InlineMath math="x_k = 1" /> となる <InlineMath math="k" /> 全体の集合 <InlineMath math="S_x" /> を対応させる。<InlineMath math="x \in Z" /> なので <InlineMath math="S_x" /> は有限集合である。逆に有限集合 <InlineMath math="S" /> からは <InlineMath math="k \in S" /> で <InlineMath math="1" />、それ以外で <InlineMath math="0" /> の列が得られ、これは <InlineMath math="Z" /> に属する。よって <InlineMath math="Z" /> は <InlineMath math="\mathbb{N}" /> の有限部分集合全体と対等であり、問題 5.8 より可算である。</p>
                        <p className="mt-4">(2) 0-1 列全体を <InlineMath math="\{0, 1\}^{\mathbb{N}}" /> とし、求める集合を <InlineMath math="Y = \{0, 1\}^{\mathbb{N}} \setminus Z" /> とする。<InlineMath math="Y" /> が可算と仮定すると、<InlineMath math="\{0, 1\}^{\mathbb{N}} = Z \cup Y" /> は 2 つの可算集合の和集合なので可算である（Proposition 5.2-2）。これは <InlineMath math="\{0, 1\}^{\mathbb{N}}" /> が非可算であること（Proposition 5.3-1）に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="\mathbb{N}" /> から <InlineMath math="\mathbb{N}" /> への写像全体の集合 <InlineMath math="\mathbb{N}^{\mathbb{N}}" /> は非可算であることを、対角線論法で示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{N}^{\mathbb{N}}" /> が可算と仮定する。空でないので、全射 <InlineMath math="n \mapsto f_n" />（<InlineMath math="\mathbb{N} \to \mathbb{N}^{\mathbb{N}}" />）が存在する（Proposition 5.2-1）。</p>
                        <p className="mt-2"><InlineMath math="g: \mathbb{N} \to \mathbb{N}" /> を <InlineMath math="g(n) = f_n(n) + 1" /> で定める。任意の <InlineMath math="n" /> について <InlineMath math="g(n) \neq f_n(n)" /> なので <InlineMath math="g \neq f_n" /> である。よって <InlineMath math="g" /> はどの <InlineMath math="f_n" /> とも異なり、全射であることに反する。</p>
                        <p className="mt-2">したがって <InlineMath math="\mathbb{N}^{\mathbb{N}}" /> は非可算である（Definition 5.3-1、Theorem 5.3-1 と同じ論法）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
