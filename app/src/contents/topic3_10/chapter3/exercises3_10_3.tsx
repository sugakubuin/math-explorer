import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_10_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>多項式 <InlineMath math="f \in F[x]" /> の <InlineMath math="F" /> 上の分解体の定義を述べよ。また <InlineMath math="x^2 + 1" /> の <InlineMath math="\mathbb{R}" /> 上の分解体を答えよ。</p>
                    <ExerciseSolution>
                        <p>拡大体 <InlineMath math="K" /> が、(1) <InlineMath math="f" /> は <InlineMath math="K[x]" /> で 1 次式の積 <InlineMath math="c(x - \alpha_1)\cdots(x - \alpha_n)" /> に分解する、(2) <InlineMath math="K = F(\alpha_1, \ldots, \alpha_n)" /> である、の 2 条件を満たすとき、<InlineMath math="K" /> を <InlineMath math="f" /> の <InlineMath math="F" /> 上の分解体という（Definition 3.1-1）。</p>
                        <p className="mt-4"><InlineMath math="x^2 + 1 = (x - i)(x + i)" /> であり、<InlineMath math="\mathbb{R}(i, -i) = \mathbb{C}" /> なので、分解体は <InlineMath math="\mathbb{C}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>正規拡大の定義を述べよ。また <InlineMath math="\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}" /> が正規拡大でない理由を説明せよ。</p>
                    <ExerciseSolution>
                        <p>代数拡大 <InlineMath math="K/F" /> で、<InlineMath math="F[x]" /> の既約多項式のうち <InlineMath math="K" /> に根を 1 つでももつものが、すべて <InlineMath math="K[x]" /> で 1 次式の積に分解するものを正規拡大という（Definition 3.2-1）。</p>
                        <p className="mt-4"><InlineMath math="x^3 - 2" /> は <InlineMath math="\mathbb{Q}" /> 上既約で、<InlineMath math="\mathbb{Q}(\sqrt[3]{2})" /> に根 <InlineMath math="\sqrt[3]{2}" /> をもつ。しかし他の根 <InlineMath math="\omega\sqrt[3]{2}" />、<InlineMath math="\omega^2\sqrt[3]{2}" /> は実数でなく、<InlineMath math="\mathbb{Q}(\sqrt[3]{2}) \subset \mathbb{R}" /> に属さない。よって正規拡大でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>代数閉体の定義を述べよ。また、有限体は代数閉体でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F[x]" /> の定数でない多項式がすべて <InlineMath math="F" /> に根をもつとき、<InlineMath math="F" /> を代数閉体という（Definition 3.3-1）。</p>
                        <p className="mt-4"><InlineMath math="F" /> を有限体とし、</p>
                        <BlockMath math="g(x) = 1 + \prod_{a \in F}(x - a)" />
                        <p>とおく。<InlineMath math="g" /> は次数 <InlineMath math="|F| \geq 2" /> の多項式で、すべての <InlineMath math="b \in F" /> について <InlineMath math="g(b) = 1 \neq 0" /> である。よって <InlineMath math="g" /> は <InlineMath math="F" /> に根をもたず、<InlineMath math="F" /> は代数閉体でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="x^4 - 2" /> の <InlineMath math="\mathbb{Q}" /> 上の分解体 <InlineMath math="K" /> を求め、<InlineMath math="[K : \mathbb{Q}] = 8" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\theta = \sqrt[4]{2}" />（正の実数）とすると、<InlineMath math="x^4 - 2" /> の根は <InlineMath math="\pm\theta, \pm i\theta" /> である。よって分解体は</p>
                        <BlockMath math="K = \mathbb{Q}(\theta, -\theta, i\theta, -i\theta) = \mathbb{Q}(\theta, i)" />
                        <p>である（<InlineMath math="i = (i\theta)/\theta" />）。</p>
                        <p className="mt-4"><InlineMath math="x^4 - 2" /> はアイゼンシュタインの判定法（3-9 環論 の Theorem 8.4-1）で既約なので <InlineMath math="[\mathbb{Q}(\theta) : \mathbb{Q}] = 4" /> である。<InlineMath math="\mathbb{Q}(\theta) \subset \mathbb{R}" /> は <InlineMath math="i" /> を含まないので、<InlineMath math="x^2 + 1" /> は <InlineMath math="\mathbb{Q}(\theta)" /> 上既約で <InlineMath math="[K : \mathbb{Q}(\theta)] = 2" /> である。連鎖律（Theorem 1.1-1）より <InlineMath math="[K : \mathbb{Q}] = 8" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="x^3 - 2" /> は <InlineMath math="\mathbb{F}_7" /> 上既約であることを示し、その <InlineMath math="\mathbb{F}_7" /> 上の分解体の次数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{F}_7" /> の元の 3 乗を計算すると</p>
                        <BlockMath math="\begin{aligned} &0^3 = 0, \ 1^3 = 2^3 = 4^3 = 1, \\ &3^3 = 5^3 = 6^3 = 6 \end{aligned}" />
                        <p>であり、<InlineMath math="2" /> は現れない。よって <InlineMath math="x^3 - 2" /> は <InlineMath math="\mathbb{F}_7" /> に根をもたず、3 次なので既約である。</p>
                        <p className="mt-4">根 <InlineMath math="\alpha" /> を 1 つとると <InlineMath math="[\mathbb{F}_7(\alpha) : \mathbb{F}_7] = 3" /> である。<InlineMath math="2^3 = 1" /> より <InlineMath math="2 \in \mathbb{F}_7" /> は 1 の原始 3 乗根であり、<InlineMath math="(2\alpha)^3 = (4\alpha)^3 = \alpha^3 = 2" /> なので、<InlineMath math="\alpha, 2\alpha, 4\alpha" /> が 3 つの相異なる根である。これらはすべて <InlineMath math="\mathbb{F}_7(\alpha)" /> に属するので、分解体は <InlineMath math="\mathbb{F}_7(\alpha)" /> で、次数は <InlineMath math="3" /> である。<InlineMath math="\mathbb{Q}" /> 上の分解体の次数 <InlineMath math="6" /> と異なるのは、1 の原始 3 乗根がはじめから基礎体にあるためである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="\alpha = \sqrt{2 + \sqrt{2}}" /> とする。<InlineMath math="\alpha" /> の <InlineMath math="\mathbb{Q}" /> 上の最小多項式を求め、<InlineMath math="\mathbb{Q}(\alpha)/\mathbb{Q}" /> が正規拡大であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha^2 = 2 + \sqrt{2}" /> より <InlineMath math="(\alpha^2 - 2)^2 = 2" />、すなわち <InlineMath math="\alpha^4 - 4\alpha^2 + 2 = 0" /> である。<InlineMath math="x^4 - 4x^2 + 2" /> は素数 <InlineMath math="2" /> についてのアイゼンシュタインの判定法で既約なので、これが最小多項式である。</p>
                        <p className="mt-4">その根は <InlineMath math="\pm\sqrt{2 \pm \sqrt{2}}" /> の 4 つである。<InlineMath math="\sqrt{2} = \alpha^2 - 2 \in \mathbb{Q}(\alpha)" /> であり、</p>
                        <BlockMath math="\sqrt{2 + \sqrt{2}}\,\sqrt{2 - \sqrt{2}} = \sqrt{4 - 2} = \sqrt{2}" />
                        <p>より <InlineMath math="\sqrt{2 - \sqrt{2}} = \sqrt{2}/\alpha \in \mathbb{Q}(\alpha)" /> である。よって 4 つの根はすべて <InlineMath math="\mathbb{Q}(\alpha)" /> に属し、<InlineMath math="\mathbb{Q}(\alpha)" /> は <InlineMath math="x^4 - 4x^2 + 2" /> の <InlineMath math="\mathbb{Q}" /> 上の分解体である。Theorem 3.2-1 より <InlineMath math="\mathbb{Q}(\alpha)/\mathbb{Q}" /> は正規拡大である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>体の準同型 <InlineMath math="\mathbb{Q}(\sqrt[3]{2}) \to \mathbb{C}" /> をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>体の準同型 <InlineMath math="\tau" /> は <InlineMath math="1" /> を <InlineMath math="1" /> に移すので、<InlineMath math="\mathbb{Q}" /> の元を固定する。<InlineMath math="\theta = \sqrt[3]{2}" /> とすると <InlineMath math="\tau(\theta)^3 = \tau(2) = 2" /> なので、<InlineMath math="\tau(\theta)" /> は <InlineMath math="x^3 - 2" /> の複素根 <InlineMath math="\theta, \omega\theta, \omega^2\theta" /> のいずれかである（<InlineMath math="\omega = e^{2\pi i/3}" />）。<InlineMath math="\tau" /> は <InlineMath math="\tau(\theta)" /> で決まる。</p>
                        <p className="mt-4">逆に、<InlineMath math="x^3 - 2" /> は既約なので、Lemma 3.1-1（<InlineMath math="\sigma = \mathrm{id}_\mathbb{Q}" />）より、各根 <InlineMath math="\beta" /> について <InlineMath math="\theta \mapsto \beta" /> となる同型 <InlineMath math="\mathbb{Q}(\theta) \to \mathbb{Q}(\beta) \subset \mathbb{C}" /> がある。よって求める準同型は</p>
                        <BlockMath math="\tau_k : a + b\theta + c\theta^2 \mapsto a + b\omega^k\theta + c\omega^{2k}\theta^2" />
                        <p>（<InlineMath math="k = 0, 1, 2" />）のちょうど 3 個である。像が <InlineMath math="\mathbb{Q}(\theta)" /> に入るのは <InlineMath math="\tau_0" /> だけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="K/F" /> を有限次の正規拡大、<InlineMath math="E" /> をその中間体とし、<InlineMath math="\sigma : E \to K" /> を <InlineMath math="F" /> の元を固定する体の準同型とする。このとき <InlineMath math="\sigma" /> は <InlineMath math="K" /> の自己同型に延長できることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.2-1 より、<InlineMath math="K" /> はある <InlineMath math="f \in F[x]" /> の <InlineMath math="F" /> 上の分解体であり、<InlineMath math="f" /> の根を <InlineMath math="\alpha_1, \ldots, \alpha_n" /> とすると <InlineMath math="K = F(\alpha_1, \ldots, \alpha_n)" /> である。</p>
                        <p className="mt-4"><InlineMath math="F \subset E \subset K" /> と <InlineMath math="F \subset \sigma(E) \subset K" /> より、</p>
                        <BlockMath math="K = E(\alpha_1, \ldots, \alpha_n) = \sigma(E)(\alpha_1, \ldots, \alpha_n)" />
                        <p>なので、<InlineMath math="K" /> は <InlineMath math="f" /> の <InlineMath math="E" /> 上の分解体でもあり、<InlineMath math="\sigma(E)" /> 上の分解体でもある。<InlineMath math="\sigma : E \to \sigma(E)" /> は体の同型で、<InlineMath math="f" /> の係数は <InlineMath math="F" /> に属するので <InlineMath math="\sigma f = f" /> である。</p>
                        <p className="mt-4">Theorem 3.1-2 (1) を、同型 <InlineMath math="\sigma : E \to \sigma(E)" />、多項式 <InlineMath math="f" />、分解体 <InlineMath math="K" /> と <InlineMath math="K" /> に適用すると、<InlineMath math="\sigma" /> は同型 <InlineMath math="K \to K" />、すなわち <InlineMath math="K" /> の自己同型に延長される。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>体 <InlineMath math="M" /> の部分体 <InlineMath math="K_1, K_2" /> がともに <InlineMath math="F" /> を含み、<InlineMath math="K_1/F" /> と <InlineMath math="K_2/F" /> がともに有限次の正規拡大であるとする。次を証明せよ。</p>
                    <p className="mt-2">(1) 合成体 <InlineMath math="K_1K_2" />（<InlineMath math="K_1 \cup K_2" /> で生成される <InlineMath math="M" /> の部分体）について、<InlineMath math="K_1K_2/F" /> は正規拡大である。</p>
                    <p className="mt-2">(2) <InlineMath math="(K_1 \cap K_2)/F" /> は正規拡大である。</p>
                    <ExerciseSolution>
                        <p>(1) Theorem 3.2-1 より、<InlineMath math="K_i" /> は <InlineMath math="f_i \in F[x]" /> の <InlineMath math="F" /> 上の分解体である（<InlineMath math="i = 1, 2" />）。<InlineMath math="f_1f_2" /> は <InlineMath math="K_1K_2[x]" /> で 1 次式の積に分解し、その根全体は <InlineMath math="f_1" /> の根と <InlineMath math="f_2" /> の根を合わせたものである。<InlineMath math="F" /> にこれらを添加した体は <InlineMath math="K_1" /> と <InlineMath math="K_2" /> を含む最小の体、すなわち <InlineMath math="K_1K_2" /> である。よって <InlineMath math="K_1K_2" /> は <InlineMath math="f_1f_2" /> の <InlineMath math="F" /> 上の分解体であり、Theorem 3.2-1 より正規拡大である。</p>
                        <p className="mt-4">(2) <InlineMath math="p \in F[x]" /> を既約多項式とし、<InlineMath math="K_1 \cap K_2" /> に根 <InlineMath math="\alpha" /> をもつとする。<InlineMath math="K_1/F" /> は正規なので <InlineMath math="p" /> は <InlineMath math="K_1[x]" /> で 1 次式の積に分解し、<InlineMath math="p" /> の <InlineMath math="M" /> における根はすべて <InlineMath math="K_1" /> に属する（<InlineMath math="M[x]" /> での分解の一意性）。同様にすべて <InlineMath math="K_2" /> にも属する。よって <InlineMath math="p" /> の根はすべて <InlineMath math="K_1 \cap K_2" /> に属し、<InlineMath math="p" /> は <InlineMath math="(K_1 \cap K_2)[x]" /> で 1 次式の積に分解する。<InlineMath math="K_1 \cap K_2" /> は <InlineMath math="K_1" /> の中間体なので代数拡大であり、Definition 3.2-1 より <InlineMath math="(K_1 \cap K_2)/F" /> は正規拡大である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="\Omega" /> を代数閉体、<InlineMath math="F" /> をその部分体とし、<InlineMath math="A = \{\alpha \in \Omega \mid \alpha \text{ は } F \text{ 上代数的}\}" /> とおく。<InlineMath math="A" /> は <InlineMath math="F" /> の代数閉包であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Corollary 1.3-1 (2) より <InlineMath math="A" /> は <InlineMath math="\Omega" /> の部分体であり、定義から <InlineMath math="A/F" /> は代数拡大である。Definition 3.3-2 より、<InlineMath math="A" /> が代数閉体であることを示せばよい。</p>
                        <p className="mt-4"><InlineMath math="g = c_kx^k + \cdots + c_0 \in A[x]" />（<InlineMath math="k \geq 1" />、<InlineMath math="c_k \neq 0" />）をとる。<InlineMath math="\Omega" /> は代数閉体なので、<InlineMath math="g" /> は根 <InlineMath math="\beta \in \Omega" /> をもつ。<InlineMath math="E = F(c_0, \ldots, c_k)" /> とおくと、各 <InlineMath math="c_i" /> は <InlineMath math="F" /> 上代数的なので、Corollary 1.3-1 (1) より <InlineMath math="[E : F]" /> は有限である。<InlineMath math="\beta" /> は <InlineMath math="g \in E[x]" /> の根なので <InlineMath math="E" /> 上代数的で、<InlineMath math="[E(\beta) : E]" /> は有限である（Theorem 1.3-2）。連鎖律より <InlineMath math="[E(\beta) : F]" /> は有限であり、Theorem 1.2-1 より <InlineMath math="\beta" /> は <InlineMath math="F" /> 上代数的である。</p>
                        <p className="mt-4">よって <InlineMath math="\beta \in A" /> であり、<InlineMath math="A[x]" /> の定数でない多項式はすべて <InlineMath math="A" /> に根をもつ。したがって <InlineMath math="A" /> は代数閉体であり、<InlineMath math="F" /> の代数閉包である。たとえば <InlineMath math="\Omega = \mathbb{C}" />、<InlineMath math="F = \mathbb{Q}" /> とすると、代数的数全体 <InlineMath math="\overline{\mathbb{Q}}" /> は <InlineMath math="\mathbb{Q}" /> の代数閉包である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
