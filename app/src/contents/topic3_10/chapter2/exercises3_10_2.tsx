import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_10_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>多項式 <InlineMath math="\displaystyle f = \sum_{k=0}^{n} a_k x^k \in F[x]" /> の形式的微分の定義を述べよ。また <InlineMath math="\mathbb{F}_3[x]" /> において <InlineMath math="f = x^6 + x^3 + 2x" /> の形式的微分を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle f' = \sum_{k=1}^{n} k\,a_k x^{k-1}" /> を形式的微分という。ここで <InlineMath math="k a_k" /> は <InlineMath math="a_k" /> を <InlineMath math="k" /> 回足したものである（Definition 2.1-1）。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{F}_3" /> では <InlineMath math="6 = 3 = 0" /> なので</p>
                        <BlockMath math="f' = 6x^5 + 3x^2 + 2 = 2" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>多項式が分離的であることの定義を述べよ。また <InlineMath math="x^3 - 1 \in \mathbb{F}_3[x]" /> が分離的かどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0" /> でない多項式 <InlineMath math="f \in F[x]" /> が、どの拡大体においても重根をもたないとき、<InlineMath math="f" /> は分離的であるという（Definition 2.2-1）。これは <InlineMath math="\gcd(f, f') = 1" /> と同値である（Theorem 2.1-1 (2)）。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{F}_3" /> では <InlineMath math="(x^3 - 1)' = 3x^2 = 0" /> なので <InlineMath math="\gcd(f, f') = f \neq 1" /> であり、分離的でない。実際、標数 <InlineMath math="3" /> の二項定理（Proposition 2.3-1）より <InlineMath math="x^3 - 1 = (x - 1)^3" /> で、<InlineMath math="1" /> は重複度 <InlineMath math="3" /> の根である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>完全体の定義を述べよ。また、完全体の例と、完全体でない体の例を 1 つずつ挙げよ。</p>
                    <ExerciseSolution>
                        <p>体 <InlineMath math="F" /> 上の既約多項式がすべて分離的であるとき、<InlineMath math="F" /> を完全体という（Definition 2.3-2）。</p>
                        <p className="mt-4">標数 <InlineMath math="0" /> の体、たとえば <InlineMath math="\mathbb{Q}" /> は完全体である（Theorem 2.3-1 (1)）。有限体 <InlineMath math="\mathbb{F}_p" /> も完全体である（Corollary 2.3-1）。</p>
                        <p className="mt-4">有理関数体 <InlineMath math="F = \mathbb{F}_p(t)" /> は完全体でない。実際、<InlineMath math="t = (g/h)^p" />（<InlineMath math="g, h \in \mathbb{F}_p[t]" />、<InlineMath math="h \neq 0" />）とすると <InlineMath math="t\,h^p = g^p" /> であり、次数を比べると <InlineMath math="1 + p\deg h = p\deg g" /> となって、両辺を <InlineMath math="p" /> で割った余りが一致しない。よって <InlineMath math="t \notin F^p" /> で、フロベニウス写像は全射でないから、Theorem 2.3-1 (2) より <InlineMath math="F" /> は完全体でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="f = x^4 + 2x^3 - 2x - 1 \in \mathbb{Q}[x]" /> について、<InlineMath math="\gcd(f, f')" /> を求め、<InlineMath math="f" /> の重根とその重複度を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(-1) = 1 - 2 + 2 - 1 = 0" /> なので <InlineMath math="x + 1" /> で割ると、</p>
                        <BlockMath math="\begin{aligned} f &= (x + 1)(x^3 + x^2 - x - 1) \\ &= (x + 1)^2(x^2 - 1) = (x + 1)^3(x - 1) \end{aligned}" />
                        <p>である。ライプニッツ則（Proposition 2.1-1）より</p>
                        <BlockMath math="\begin{aligned} f' &= 3(x + 1)^2(x - 1) + (x + 1)^3 \\ &= (x + 1)^2(4x - 2) \end{aligned}" />
                        <p>である。<InlineMath math="x - 1" /> と <InlineMath math="4x - 2" /> は共通の根をもたないので、<InlineMath math="\gcd(f, f') = (x + 1)^2" /> である。</p>
                        <p className="mt-4">Theorem 2.1-1 (1) より、重根は <InlineMath math="f" /> と <InlineMath math="f'" /> の共通根 <InlineMath math="-1" /> だけであり、因数分解からその重複度は <InlineMath math="3" /> である。<InlineMath math="1" /> は単根である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="F = \mathbb{F}_2(t)" /> とする。次の多項式が <InlineMath math="F" /> 上分離的かどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="x^2 + tx + t" /></p>
                    <p className="mt-2">(2) <InlineMath math="x^4 + t" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f = x^2 + tx + t" /> とすると <InlineMath math="f' = 2x + t = t" /> であり、これは <InlineMath math="F" /> の <InlineMath math="0" /> でない定数なので <InlineMath math="\gcd(f, f') = 1" /> である。Theorem 2.1-1 (2) より <InlineMath math="f" /> は分離的である。</p>
                        <p className="mt-4">(2) <InlineMath math="f = x^4 + t" /> とすると <InlineMath math="f' = 4x^3 = 0" /> なので <InlineMath math="\gcd(f, f') = f \neq 1" /> であり、<InlineMath math="f" /> は分離的でない。実際、<InlineMath math="f = g(x^2)" />（<InlineMath math="g = x^2 + t" />）の形をしている（Proposition 2.2-1 (2) を参照）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="\gamma = \sqrt{2} + i" /> とする。<InlineMath math="\mathbb{Q}(\gamma) = \mathbb{Q}(\sqrt{2}, i)" /> を示し、<InlineMath math="\gamma" /> の <InlineMath math="\mathbb{Q}" /> 上の最小多項式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma - i = \sqrt{2}" /> を 2 乗すると <InlineMath math="\gamma^2 - 2i\gamma - 1 = 2" />、すなわち</p>
                        <BlockMath math="\gamma^2 - 3 = 2i\gamma" />
                        <p>である。<InlineMath math="\gamma \neq 0" /> なので <InlineMath math="i = (\gamma^2 - 3)/(2\gamma) \in \mathbb{Q}(\gamma)" />、<InlineMath math="\sqrt{2} = \gamma - i \in \mathbb{Q}(\gamma)" /> である。逆の包含は明らかなので <InlineMath math="\mathbb{Q}(\gamma) = \mathbb{Q}(\sqrt{2}, i)" /> であり、<InlineMath math="\gamma" /> は原始元である（Definition 2.4-1）。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{Q}(\sqrt{2}) \subset \mathbb{R}" /> は <InlineMath math="i" /> を含まないので <InlineMath math="[\mathbb{Q}(\sqrt{2}, i) : \mathbb{Q}(\sqrt{2})] = 2" /> であり、連鎖律より <InlineMath math="[\mathbb{Q}(\gamma) : \mathbb{Q}] = 4" /> である。一方、<InlineMath math="\gamma^2 - 3 = 2i\gamma" /> を 2 乗すると <InlineMath math="(\gamma^2 - 3)^2 = -4\gamma^2" />、すなわち</p>
                        <BlockMath math="\gamma^4 - 2\gamma^2 + 9 = 0" />
                        <p>である。最小多項式はこの 4 次のモニック多項式を割り切り、次数が <InlineMath math="4" /> なので、<InlineMath math="\mathrm{min}_\mathbb{Q}(\gamma) = x^4 - 2x^2 + 9" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="p" /> を素数とする。任意の <InlineMath math="f \in \mathbb{F}_p[x]" /> について、<InlineMath math="f(x)^p = f(x^p)" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle f = \sum_k a_k x^k" />（<InlineMath math="a_k \in \mathbb{F}_p" />）とする。<InlineMath math="\mathbb{F}_p[x]" /> は標数 <InlineMath math="p" /> の可換環なので、標数 <InlineMath math="p" /> の二項定理（Proposition 2.3-1）より</p>
                        <BlockMath math="f(x)^p = \sum_k a_k^p\, x^{kp}" />
                        <p>である。フェルマーの小定理より <InlineMath math="a^p = a" />（<InlineMath math="a \in \mathbb{F}_p" />）なので、右辺は <InlineMath math="\displaystyle \sum_k a_k (x^p)^k = f(x^p)" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="F" /> を標数 <InlineMath math="p" /> の体とし、<InlineMath math="a \in F" /> は <InlineMath math="F" /> のどの元の <InlineMath math="p" /> 乗でもないとする。このとき <InlineMath math="x^p - a" /> は <InlineMath math="F" /> 上既約であり、分離的でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^p - a" /> の根 <InlineMath math="\alpha" /> を、ある拡大体の中にとる。<InlineMath math="\alpha^p = a" /> と標数 <InlineMath math="p" /> の二項定理（Proposition 2.3-1）より</p>
                        <BlockMath math="x^p - a = x^p - \alpha^p = (x - \alpha)^p" />
                        <p>である。</p>
                        <p className="mt-4">既約でないとし、<InlineMath math="x^p - a" /> がモニックな <InlineMath math="g \in F[x]" />（<InlineMath math="1 \leq \deg g = d \leq p - 1" />）で割り切れるとする。拡大体での分解の一意性より <InlineMath math="g = (x - \alpha)^d" /> であり、その <InlineMath math="x^{d-1}" /> の係数 <InlineMath math="-d\alpha" /> は <InlineMath math="F" /> に属する。<InlineMath math="0 < d < p" /> なので <InlineMath math="d" /> は <InlineMath math="F" /> の中で <InlineMath math="0" /> でなく、<InlineMath math="\alpha \in F" /> となる。すると <InlineMath math="a = \alpha^p" /> は <InlineMath math="F" /> の元の <InlineMath math="p" /> 乗となり、仮定に反する。よって <InlineMath math="x^p - a" /> は既約である。</p>
                        <p className="mt-4">また <InlineMath math="(x^p - a)' = p x^{p-1} = 0" /> なので、Corollary 2.1-1 より <InlineMath math="x^p - a" /> は重根をもち、分離的でない（実際 <InlineMath math="\alpha" /> は重複度 <InlineMath math="p" /> の根である）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="F" /> を標数 <InlineMath math="p" /> の体、<InlineMath math="K/F" /> を拡大、<InlineMath math="\alpha \in K" /> を <InlineMath math="F" /> 上分離的な元とする。このとき <InlineMath math="F(\alpha) = F(\alpha^p)" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E = F(\alpha^p)" /> とおく。<InlineMath math="E \subset F(\alpha)" /> は明らかなので、<InlineMath math="\alpha \in E" /> を示せばよい。</p>
                        <p className="mt-4"><InlineMath math="m = \mathrm{min}_E(\alpha)" /> とする。<InlineMath math="\mathrm{min}_F(\alpha) \in E[x]" /> は <InlineMath math="\alpha" /> を根にもつので、Theorem 1.3-1 (2) より <InlineMath math="m \mid \mathrm{min}_F(\alpha)" /> である。<InlineMath math="\mathrm{min}_F(\alpha)" /> は重根をもたないので、その約数 <InlineMath math="m" /> も重根をもたない。</p>
                        <p className="mt-4">一方、<InlineMath math="\alpha" /> は <InlineMath math="E[x]" /> の多項式</p>
                        <BlockMath math="x^p - \alpha^p = (x - \alpha)^p" />
                        <p>の根なので、<InlineMath math="m \mid (x - \alpha)^p" /> であり、<InlineMath math="m = (x - \alpha)^k" />（<InlineMath math="k \geq 1" />）の形である。<InlineMath math="m" /> は重根をもたないので <InlineMath math="k = 1" />、すなわち <InlineMath math="m = x - \alpha \in E[x]" /> である。よって <InlineMath math="\alpha \in E" /> であり、<InlineMath math="F(\alpha) = F(\alpha^p)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="F" /> を標数 <InlineMath math="p" /> の完全体、<InlineMath math="K/F" /> を代数拡大とする。このとき <InlineMath math="K" /> も完全体であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 2.3-1 (2) より、<InlineMath math="K^p = K" /> を示せばよい。<InlineMath math="\alpha \in K" /> をとり、<InlineMath math="E = F(\alpha)" /> とおく。<InlineMath math="\alpha" /> は <InlineMath math="F" /> 上代数的なので <InlineMath math="n = [E : F]" /> は有限であり、<InlineMath math="e_1, \ldots, e_n" /> をその基底とする。</p>
                        <p className="mt-4">フロベニウス写像 <InlineMath math="E \to E" />、<InlineMath math="x \mapsto x^p" /> は単射な環準同型で（Definition 2.3-1）、その像 <InlineMath math="E^p" /> は <InlineMath math="E" /> の部分体である。<InlineMath math="F" /> は完全体なので <InlineMath math="F^p = F \subset E^p" /> である。<InlineMath math="E" /> の元 <InlineMath math="\displaystyle \sum_i c_i e_i" />（<InlineMath math="c_i \in F" />）の像は</p>
                        <BlockMath math="\Bigl(\sum_i c_i e_i\Bigr)^p = \sum_i c_i^p\, e_i^p" />
                        <p>であり、<InlineMath math="c \mapsto c^p" /> は <InlineMath math="F" /> の全単射なので、<InlineMath math="e_1^p, \ldots, e_n^p" /> は <InlineMath math="E^p" /> を <InlineMath math="F" /> 上張る。さらに <InlineMath math="\displaystyle \sum_i d_i e_i^p = 0" />（<InlineMath math="d_i \in F" />）なら、<InlineMath math="d_i = c_i^p" /> と書くと <InlineMath math="\displaystyle (\sum_i c_i e_i)^p = 0" /> より <InlineMath math="\displaystyle \sum_i c_i e_i = 0" /> で、<InlineMath math="c_i = 0" />、よって <InlineMath math="d_i = 0" /> である。したがって <InlineMath math="[E^p : F] = n = [E : F]" /> である。</p>
                        <p className="mt-4"><InlineMath math="E^p \subset E" /> で <InlineMath math="F" /> 上の次元が等しいので <InlineMath math="E^p = E" /> であり（Corollary 1.1-1 (2)）、<InlineMath math="\alpha \in E^p \subset K^p" /> である。<InlineMath math="\alpha" /> は任意なので <InlineMath math="K^p = K" /> であり、<InlineMath math="K" /> は完全体である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
