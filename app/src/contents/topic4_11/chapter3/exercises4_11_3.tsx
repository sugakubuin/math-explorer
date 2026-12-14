import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_11_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p><InlineMath math="\mathbb{Q}(\sqrt[3]{5})/\mathbb{Q}" /> の正規閉包とその次数を求めよ。</p>
                    <ExerciseSolution>
                        <p>共役は <InlineMath math="\sqrt[3]{5}" />、<InlineMath math="\omega \sqrt[3]{5}" />、<InlineMath math="\omega^2 \sqrt[3]{5}" /> なので、正規閉包は <InlineMath math="\mathbb{Q}(\sqrt[3]{5}, \omega)" /> である。次数は <InlineMath math="3 \cdot 2 = 6" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="K = \mathbb{Q}(\sqrt{2})" /> と <InlineMath math="L = \mathbb{Q}(\sqrt{5})" /> は線形無交かを判定し、<InlineMath math="[KL : \mathbb{Q}]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sqrt{2} \notin L" /> なので <InlineMath math="[KL : L] = 2 = [K : \mathbb{Q}]" /> で、線形無交である（Corollary 3.3-1）。<InlineMath math="[KL : \mathbb{Q}] = 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="K = \mathbb{Q}(\sqrt[3]{2})" /> の元 <InlineMath math="\alpha = 1 + \sqrt[3]{2}" /> のトレースとノルムを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha" /> の最小多項式は <InlineMath math="(x - 1)^3 - 2 = x^3 - 3 x^2 + 3 x - 3" /> である。これが特性多項式なので、<InlineMath math="\mathrm{Tr}(\alpha) = 3" />、<InlineMath math="N(\alpha) = 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="\theta = \sqrt{1 + \sqrt{2}}" /> とする。<InlineMath math="\mathbb{Q}(\theta)/\mathbb{Q}" /> のガロア閉包を求め、その次数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\theta" /> の最小多項式は <InlineMath math="x^4 - 2 x^2 - 1" /> で、根は <InlineMath math="\pm \theta" />、<InlineMath math="\pm \theta'" />（<InlineMath math="\theta' = \sqrt{1 - \sqrt{2}}" />）である。<InlineMath math="\theta \theta' = \sqrt{-1}" /> なので、ガロア閉包は <InlineMath math="\mathbb{Q}(\theta, i)" /> である。<InlineMath math="\mathbb{Q}(\theta)" /> は実の体なので <InlineMath math="i" /> を含まず、次数は <InlineMath math="4 \cdot 2 = 8" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="[\mathbb{Q}(\sqrt{2}, \sqrt{3}, \sqrt{5}) : \mathbb{Q}] = 8" /> を、クンマー理論を使って示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta" /> を <InlineMath math="2, 3, 5" /> と <InlineMath math="\mathbb{Q}^{\times 2}" /> が生成する群とする。素因数分解の一意性から <InlineMath math="2^a 3^b 5^c" />（<InlineMath math="a, b, c \in \lbrace 0, 1 \rbrace" />）が平方数になるのは <InlineMath math="a = b = c = 0" /> のときだけである。よって <InlineMath math="|\Delta / \mathbb{Q}^{\times 2}| = 8" /> で、次数は <InlineMath math="8" /> である（Theorem 3.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="\mathbb{F}_4 = \mathbb{F}_2(\omega)" />（<InlineMath math="\omega^2 + \omega + 1 = 0" />）上で <InlineMath math="x^2 + x + \omega" /> が既約であることを示し、その根が生成する体を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\wp(\mathbb{F}_4) = \lbrace b^2 + b \mid b \in \mathbb{F}_4 \rbrace = \lbrace 0, 1 \rbrace" /> なので <InlineMath math="\omega \notin \wp(\mathbb{F}_4)" /> である。よって既約で（Theorem 3.6-1）、根は <InlineMath math="\mathbb{F}_4" /> の 2 次拡大 <InlineMath math="\mathbb{F}_{16}" /> を生成する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="\mathbb{F}_{q^n}/\mathbb{F}_q" /> のノルムが <InlineMath math="N(\alpha) = \alpha^{(q^n - 1)/(q - 1)}" /> で与えられ、<InlineMath math="\mathbb{F}_{q^n}^\times" /> から <InlineMath math="\mathbb{F}_q^\times" /> への全射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>ガロア群は <InlineMath math="x \mapsto x^{q^i}" />（<InlineMath math="0 \leq i < n" />）なので <InlineMath math="\displaystyle N(\alpha) = \prod_i \alpha^{q^i} = \alpha^{1 + q + \cdots + q^{n-1}}" /> である。<InlineMath math="\mathbb{F}_{q^n}^\times" /> の生成元 <InlineMath math="g" /> の像は、位数が <InlineMath math="q - 1" /> の元なので、<InlineMath math="\mathbb{F}_q^\times" /> を生成する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="K/F" /> を有限次ガロア拡大、<InlineMath math="L/F" /> を有限次拡大とし、<InlineMath math="K, L" /> は共通の体に含まれるとする。<InlineMath math="[KL : F] \, [K \cap L : F] = [K : F] \, [L : F]" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>推進定理により <InlineMath math="[KL : L] = [K : K \cap L]" /> である（3-10 体論I の Theorem 5.4-2）。連鎖律により <InlineMath math="[KL : F] = [KL : L] [L : F] = [K : K \cap L] [L : F]" /> である。両辺に <InlineMath math="[K \cap L : F]" /> を掛けて <InlineMath math="[K : K \cap L] [K \cap L : F] = [K : F]" /> を使えば、主張が得られる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="\alpha" /> を <InlineMath math="F" /> 上の <InlineMath math="n" /> 次分離的な元、<InlineMath math="f" /> を最小多項式、<InlineMath math="K = F(\alpha)" /> とする。<InlineMath math="0 \leq i \leq n - 1" /> に対して <InlineMath math="\mathrm{Tr}_{K/F}(\alpha^i / f'(\alpha))" /> は、<InlineMath math="i < n - 1" /> なら <InlineMath math="0" />、<InlineMath math="i = n - 1" /> なら <InlineMath math="1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> の代数閉包での根を <InlineMath math="\gamma_1, \ldots, \gamma_n" />（相異なる）とする。<InlineMath math="i \leq n - 1" /> なら、ラグランジュの補間公式により</p>
                        <BlockMath math="x^i = \sum_{j=1}^{n} \frac{\gamma_j^i}{f'(\gamma_j)} \cdot \frac{f(x)}{x - \gamma_j}" />
                        <p className="mt-2">が成り立つ。両辺は次数が <InlineMath math="n" /> より小さく、<InlineMath math="n" /> 点 <InlineMath math="\gamma_k" /> で一致するからである。<InlineMath math="f(x)/(x - \gamma_j)" /> はモニックな <InlineMath math="n - 1" /> 次式なので、<InlineMath math="x^{n-1}" /> の係数を比べると、右辺は <InlineMath math="\displaystyle \sum_j \gamma_j^i / f'(\gamma_j)" /> である。これは <InlineMath math="\mathrm{Tr}(\alpha^i / f'(\alpha))" /> に等しい（Theorem 3.4-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="n \geq 1" />、<InlineMath math="F" /> は標数が <InlineMath math="n" /> を割らず <InlineMath math="1" /> の原始 <InlineMath math="n" /> 乗根を含む体とし、<InlineMath math="a, b \in F^\times" /> とする。<InlineMath math="F(\sqrt[n]{a}) = F(\sqrt[n]{b})" /> であることと、<InlineMath math="a" /> と <InlineMath math="b" /> が <InlineMath math="F^\times / F^{\times n}" /> で同じ部分群を生成することが同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta_a" /> を <InlineMath math="a" /> と <InlineMath math="F^{\times n}" /> が生成する群とする。<InlineMath math="F" /> は <InlineMath math="1" /> の冪根を含むので、<InlineMath math="F(\sqrt[n]{a}) = K_{\Delta_a}" /> である。<InlineMath math="b" /> についても同様である。クンマー理論の主定理により、<InlineMath math="\Delta \mapsto K_\Delta" /> は単射なので、<InlineMath math="K_{\Delta_a} = K_{\Delta_b}" /> と <InlineMath math="\Delta_a = \Delta_b" /> は同値である（Theorem 3.5-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
