import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_10_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>体の拡大 <InlineMath math="K/F" /> の拡大次数 <InlineMath math="[K : F]" /> の定義を述べよ。また <InlineMath math="[\mathbb{C} : \mathbb{R}]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K" /> を <InlineMath math="F" /> 上のベクトル空間とみたときの次元 <InlineMath math="\dim_F K" /> を拡大次数という（Definition 1.1-3）。</p>
                        <p className="mt-4">複素数はすべて <InlineMath math="a + bi" />（<InlineMath math="a, b \in \mathbb{R}" />）とただ 1 通りに書けるので、<InlineMath math="1, i" /> は <InlineMath math="\mathbb{C}" /> の <InlineMath math="\mathbb{R}" /> 上の基底である。よって <InlineMath math="[\mathbb{C} : \mathbb{R}] = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>元 <InlineMath math="\alpha" /> が体 <InlineMath math="F" /> 上代数的であることの定義を述べよ。また、<InlineMath math="\sqrt{2} + \sqrt{3}" /> を根にもつ <InlineMath math="0" /> でない有理数係数の多項式を 1 つ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(\alpha) = 0" /> となる <InlineMath math="0" /> でない多項式 <InlineMath math="f \in F[x]" /> が存在するとき、<InlineMath math="\alpha" /> は <InlineMath math="F" /> 上代数的であるという（Definition 1.2-1）。</p>
                        <p className="mt-4"><InlineMath math="\alpha = \sqrt{2} + \sqrt{3}" /> とすると <InlineMath math="\alpha^2 = 5 + 2\sqrt{6}" /> なので、<InlineMath math="(\alpha^2 - 5)^2 = 24" />、すなわち</p>
                        <BlockMath math="\alpha^4 - 10\alpha^2 + 1 = 0" />
                        <p>である。よって <InlineMath math="x^4 - 10x^2 + 1" /> が求める多項式の 1 つである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>代数的な元 <InlineMath math="\alpha" /> の <InlineMath math="F" /> 上の最小多項式の定義を述べよ。また <InlineMath math="\sqrt[3]{2}" /> の <InlineMath math="\mathbb{Q}" /> 上の最小多項式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha" /> を根にもつ <InlineMath math="F[x]" /> のモニック多項式のうち、次数が最小のものを最小多項式という（Definition 1.3-1）。</p>
                        <p className="mt-4"><InlineMath math="x^3 - 2" /> はモニックで <InlineMath math="\sqrt[3]{2}" /> を根にもち、素数 <InlineMath math="2" /> についてのアイゼンシュタインの判定法（3-9 環論 の Theorem 8.4-1）より <InlineMath math="\mathbb{Q}" /> 上既約である。根をもつモニックな既約多項式は最小多項式に限る（Theorem 1.3-1 (3)）ので、<InlineMath math="\mathrm{min}_\mathbb{Q}(\sqrt[3]{2}) = x^3 - 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="[\mathbb{Q}(\sqrt{2}, \sqrt[3]{3}) : \mathbb{Q}] = 6" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K = \mathbb{Q}(\sqrt{2}, \sqrt[3]{3})" /> とする。<InlineMath math="\sqrt{2}" /> の最小多項式は <InlineMath math="x^2 - 2" />、<InlineMath math="\sqrt[3]{3}" /> の最小多項式は <InlineMath math="x^3 - 3" />（アイゼンシュタインの判定法で既約）なので、Theorem 1.3-2 より</p>
                        <BlockMath math="[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2, \quad [\mathbb{Q}(\sqrt[3]{3}) : \mathbb{Q}] = 3" />
                        <p>である。Corollary 1.1-1 (1) より、<InlineMath math="2" /> と <InlineMath math="3" /> はともに <InlineMath math="[K : \mathbb{Q}]" /> を割り切るので、<InlineMath math="6 \mid [K : \mathbb{Q}]" /> である。</p>
                        <p className="mt-4">一方、<InlineMath math="\sqrt[3]{3}" /> は <InlineMath math="\mathbb{Q}(\sqrt{2})" /> 上の多項式 <InlineMath math="x^3 - 3" /> の根なので、その <InlineMath math="\mathbb{Q}(\sqrt{2})" /> 上の最小多項式の次数は <InlineMath math="3" /> 以下であり、<InlineMath math="[K : \mathbb{Q}(\sqrt{2})] \leq 3" /> である。連鎖律（Theorem 1.1-1）より <InlineMath math="[K : \mathbb{Q}] \leq 2 \cdot 3 = 6" /> である。以上より <InlineMath math="[K : \mathbb{Q}] = 6" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\theta = \sqrt[3]{2}" /> とする。<InlineMath math="\mathbb{Q}(\theta)" /> の元 <InlineMath math="1/(1 + \theta)" /> を、<InlineMath math="a + b\theta + c\theta^2" />（<InlineMath math="a, b, c \in \mathbb{Q}" />）の形で表せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 1.3-2 より <InlineMath math="1, \theta, \theta^2" /> は <InlineMath math="\mathbb{Q}(\theta)" /> の <InlineMath math="\mathbb{Q}" /> 上の基底なので、求める表示はただ 1 通りである。<InlineMath math="\theta^3 = 2" /> と因数分解 <InlineMath math="1 + y^3 = (1 + y)(1 - y + y^2)" /> より</p>
                        <BlockMath math="(1 + \theta)(1 - \theta + \theta^2) = 1 + \theta^3 = 3" />
                        <p>である。よって</p>
                        <BlockMath math="\frac{1}{1 + \theta} = \frac{1}{3} - \frac{1}{3}\theta + \frac{1}{3}\theta^2" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="\alpha = \sqrt{2} + \sqrt{3}" /> とする。<InlineMath math="\mathbb{Q}(\alpha) = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> と <InlineMath math="[\mathbb{Q}(\alpha) : \mathbb{Q}] = 4" /> を示し、<InlineMath math="\alpha" /> の <InlineMath math="\mathbb{Q}" /> 上と <InlineMath math="\mathbb{Q}(\sqrt{2})" /> 上の最小多項式をそれぞれ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\sqrt{3} + \sqrt{2})(\sqrt{3} - \sqrt{2}) = 1" /> より <InlineMath math="\alpha^{-1} = \sqrt{3} - \sqrt{2}" /> なので、</p>
                        <BlockMath math="\sqrt{3} = \frac{\alpha + \alpha^{-1}}{2}, \quad \sqrt{2} = \frac{\alpha - \alpha^{-1}}{2}" />
                        <p>はともに <InlineMath math="\mathbb{Q}(\alpha)" /> に属する。逆の包含は明らかなので <InlineMath math="\mathbb{Q}(\alpha) = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> である。</p>
                        <p className="mt-4">次に <InlineMath math="\sqrt{3} \notin \mathbb{Q}(\sqrt{2})" /> を示す。<InlineMath math="\sqrt{3} = a + b\sqrt{2}" />（<InlineMath math="a, b \in \mathbb{Q}" />）とすると、2 乗して <InlineMath math="3 = a^2 + 2b^2 + 2ab\sqrt{2}" /> であり、<InlineMath math="\sqrt{2} \notin \mathbb{Q}" /> より <InlineMath math="ab = 0" /> である。<InlineMath math="b = 0" /> なら <InlineMath math="\sqrt{3} = a \in \mathbb{Q}" />、<InlineMath math="a = 0" /> なら <InlineMath math="b^2 = 3/2" /> となり、いずれも矛盾する。よって <InlineMath math="x^2 - 3" /> は <InlineMath math="\mathbb{Q}(\sqrt{2})" /> 上で根をもたず既約で、<InlineMath math="[\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}(\sqrt{2})] = 2" /> である。連鎖律より <InlineMath math="[\mathbb{Q}(\alpha) : \mathbb{Q}] = 2 \cdot 2 = 4" /> である。</p>
                        <p className="mt-4">問題 1.2 より <InlineMath math="\alpha" /> は 4 次のモニック多項式 <InlineMath math="x^4 - 10x^2 + 1" /> の根である。最小多項式はこれを割り切り（Theorem 1.3-1 (2)）、次数は <InlineMath math="[\mathbb{Q}(\alpha) : \mathbb{Q}] = 4" />（Theorem 1.3-2）なので、両者は一致し <InlineMath math="\mathrm{min}_\mathbb{Q}(\alpha) = x^4 - 10x^2 + 1" /> である。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{Q}(\sqrt{2})" /> 上では、<InlineMath math="(\alpha - \sqrt{2})^2 = 3" /> より <InlineMath math="\alpha" /> は</p>
                        <BlockMath math="x^2 - 2\sqrt{2}\,x - 1" />
                        <p>の根である。<InlineMath math="[\mathbb{Q}(\sqrt{2})(\alpha) : \mathbb{Q}(\sqrt{2})] = [\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}(\sqrt{2})] = 2" /> なので、同じ理由でこれが <InlineMath math="\mathbb{Q}(\sqrt{2})" /> 上の最小多項式である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>次の複素数が、定規とコンパスで作図可能かどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\sqrt{1 + \sqrt{2}}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\sqrt[3]{5}" /></p>
                    <ExerciseSolution>
                        <p>(1) 作図可能数全体 <InlineMath math="\mathcal{C}" /> は <InlineMath math="\mathbb{C}" /> の部分体で、平方根をとる操作で閉じている（Proposition 1.4-1 (2)(3)）。<InlineMath math="2 \in \mathcal{C}" /> より <InlineMath math="\sqrt{2} \in \mathcal{C}" />、よって <InlineMath math="1 + \sqrt{2} \in \mathcal{C}" />、さらに <InlineMath math="\sqrt{1 + \sqrt{2}} \in \mathcal{C}" /> である。作図可能である。</p>
                        <p className="mt-4">(2) <InlineMath math="x^3 - 5" /> は素数 <InlineMath math="5" /> についてのアイゼンシュタインの判定法により <InlineMath math="\mathbb{Q}" /> 上既約なので、<InlineMath math="\mathrm{min}_\mathbb{Q}(\sqrt[3]{5}) = x^3 - 5" /> であり、<InlineMath math="[\mathbb{Q}(\sqrt[3]{5}) : \mathbb{Q}] = 3" /> である。これは <InlineMath math="2" /> の冪でないので、Theorem 1.4-1 より <InlineMath math="\sqrt[3]{5}" /> は作図可能でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="K/F" /> を次数 <InlineMath math="n" /> の有限次拡大とし、<InlineMath math="K" /> を含む体の元 <InlineMath math="\alpha" /> が <InlineMath math="F" /> 上代数的で、<InlineMath math="\deg \mathrm{min}_F(\alpha) = m" /> とする。<InlineMath math="\gcd(m, n) = 1" /> なら、<InlineMath math="\mathrm{min}_K(\alpha) = \mathrm{min}_F(\alpha)" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>体の塔 <InlineMath math="F \subset K \subset K(\alpha)" /> と <InlineMath math="F \subset F(\alpha) \subset K(\alpha)" /> に連鎖律（Theorem 1.1-1）を適用すると</p>
                        <BlockMath math="[K(\alpha) : K] \cdot n = [K(\alpha) : F(\alpha)] \cdot m" />
                        <p>である（Theorem 1.3-2 より <InlineMath math="[F(\alpha) : F] = m" />）。<InlineMath math="m" /> は左辺を割り切り、<InlineMath math="\gcd(m, n) = 1" /> なので <InlineMath math="m \mid [K(\alpha) : K]" /> である。</p>
                        <p className="mt-4">一方、<InlineMath math="\mathrm{min}_F(\alpha) \in K[x]" /> は <InlineMath math="\alpha" /> を根にもつので、Theorem 1.3-1 (2) を <InlineMath math="K" /> 上で用いると <InlineMath math="\mathrm{min}_K(\alpha) \mid \mathrm{min}_F(\alpha)" /> であり、<InlineMath math="[K(\alpha) : K] = \deg \mathrm{min}_K(\alpha) \leq m" /> である。よって <InlineMath math="\deg \mathrm{min}_K(\alpha) = m" /> である。</p>
                        <p className="mt-4">モニック多項式 <InlineMath math="\mathrm{min}_K(\alpha)" /> が同じ次数のモニック多項式 <InlineMath math="\mathrm{min}_F(\alpha)" /> を割り切るので、両者は等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>体の塔 <InlineMath math="F \subset E \subset K" /> において、<InlineMath math="E/F" /> と <InlineMath math="K/E" /> がともに代数拡大なら、<InlineMath math="K/F" /> も代数拡大であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha \in K" /> を任意にとる。<InlineMath math="\alpha" /> は <InlineMath math="E" /> 上代数的なので、<InlineMath math="E" /> 係数の <InlineMath math="0" /> でない多項式</p>
                        <BlockMath math="g(x) = c_k x^k + \cdots + c_1 x + c_0" />
                        <p>で <InlineMath math="g(\alpha) = 0" /> となるものがある。<InlineMath math="E' = F(c_0, \ldots, c_k)" /> とおく。各 <InlineMath math="c_i \in E" /> は <InlineMath math="F" /> 上代数的なので、Corollary 1.3-1 (1) より <InlineMath math="[E' : F]" /> は有限である。</p>
                        <p className="mt-4"><InlineMath math="g \in E'[x]" /> なので <InlineMath math="\alpha" /> は <InlineMath math="E'" /> 上代数的であり、Theorem 1.3-2 より <InlineMath math="[E'(\alpha) : E']" /> は有限である。連鎖律（Theorem 1.1-1）より</p>
                        <BlockMath math="[E'(\alpha) : F] = [E'(\alpha) : E']\,[E' : F] < \infty" />
                        <p>である。有限次拡大は代数拡大なので（Theorem 1.2-1）、<InlineMath math="\alpha \in E'(\alpha)" /> は <InlineMath math="F" /> 上代数的である。<InlineMath math="\alpha" /> は任意なので、<InlineMath math="K/F" /> は代数拡大である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>代数的数全体の集合 <InlineMath math="\overline{\mathbb{Q}} \subset \mathbb{C}" /> は <InlineMath math="\mathbb{C}" /> の部分体であり、<InlineMath math="[\overline{\mathbb{Q}} : \mathbb{Q}] = \infty" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Corollary 1.3-1 (2) を <InlineMath math="K = \mathbb{C}" />、<InlineMath math="F = \mathbb{Q}" /> に適用すると、<InlineMath math="\mathbb{Q}" /> 上代数的な複素数全体 <InlineMath math="\overline{\mathbb{Q}}" /> は <InlineMath math="\mathbb{C}" /> の部分体である。</p>
                        <p className="mt-4">次に、<InlineMath math="n \geq 1" /> について <InlineMath math="\alpha_n = \sqrt[n]{2}" />（正の実数）とする。<InlineMath math="x^n - 2" /> は素数 <InlineMath math="2" /> についてのアイゼンシュタインの判定法（3-9 環論 の Theorem 8.4-1）により <InlineMath math="\mathbb{Q}" /> 上既約なので、<InlineMath math="\mathrm{min}_\mathbb{Q}(\alpha_n) = x^n - 2" /> であり、Theorem 1.3-2 より <InlineMath math="[\mathbb{Q}(\alpha_n) : \mathbb{Q}] = n" /> である。</p>
                        <p className="mt-4"><InlineMath math="\alpha_n" /> は代数的数なので <InlineMath math="\mathbb{Q}(\alpha_n) \subset \overline{\mathbb{Q}}" /> である。<InlineMath math="[\overline{\mathbb{Q}} : \mathbb{Q}] = d" /> が有限なら、Corollary 1.1-1 (1) より <InlineMath math="n = [\mathbb{Q}(\alpha_n) : \mathbb{Q}]" /> は <InlineMath math="d" /> を割り切り、すべての <InlineMath math="n" /> で <InlineMath math="n \leq d" /> となって矛盾する。よって <InlineMath math="[\overline{\mathbb{Q}} : \mathbb{Q}] = \infty" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
