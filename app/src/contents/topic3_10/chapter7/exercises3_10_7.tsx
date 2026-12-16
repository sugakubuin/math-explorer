import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_10_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>群 <InlineMath math="G" /> が可解群であることの定義を述べよ。また <InlineMath math="S_3" /> が可解群であることを示せ。</p>
                    <ExerciseSolution>
                        <p>部分群の列 <InlineMath math="G = G_0 \supset G_1 \supset \cdots \supset G_r = \{e\}" /> で、各 <InlineMath math="i" /> について <InlineMath math="G_{i+1} \trianglelefteq G_i" /> かつ <InlineMath math="G_i/G_{i+1}" /> がアーベル群であるものが存在するとき、<InlineMath math="G" /> を可解群という（Definition 7.1-1）。</p>
                        <p className="mt-4"><InlineMath math="A_3" /> は指数 2 の部分群なので <InlineMath math="S_3" /> の正規部分群であり、<InlineMath math="S_3/A_3 \cong \mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="A_3 \cong \mathbb{Z}/3\mathbb{Z}" /> はアーベル群である。よって <InlineMath math="S_3 \supset A_3 \supset \{e\}" /> は可解列であり、<InlineMath math="S_3" /> は可解群である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>モニック多項式 <InlineMath math="f" /> の判別式の定義を述べよ。また <InlineMath math="x^3 + px + q" /> の判別式が <InlineMath math="-4p^3 - 27q^2" /> であることを用いて、<InlineMath math="x^3 - x - 1" /> の判別式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> の根を <InlineMath math="\alpha_1, \ldots, \alpha_n" /> とするとき、<InlineMath math="\displaystyle \Delta = \prod_{i < j}(\alpha_i - \alpha_j)^2" /> を <InlineMath math="f" /> の判別式という（Definition 7.2-2）。</p>
                        <p className="mt-4"><InlineMath math="p = -1" />、<InlineMath math="q = -1" /> なので</p>
                        <BlockMath math="\Delta = -4(-1)^3 - 27(-1)^2 = 4 - 27 = -23" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>多項式 <InlineMath math="f \in F[x]" /> が冪根で解けることの定義を述べよ。また <InlineMath math="x^4 - 2 \in \mathbb{Q}[x]" /> が冪根で解けることを、冪根拡大の塔を具体的に挙げて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = K_0 \subset K_1 \subset \cdots \subset K_m" /> で、各 <InlineMath math="K_i = K_{i-1}(a_i)" />、<InlineMath math="a_i^{n_i} \in K_{i-1}" /> となるものを冪根拡大の塔という。<InlineMath math="f" /> の分解体が、このような <InlineMath math="K_m" /> に含まれるとき、<InlineMath math="f" /> は冪根で解けるという（Definition 7.3-1）。</p>
                        <p className="mt-4"><InlineMath math="x^4 - 2" /> の分解体は <InlineMath math="\mathbb{Q}(\sqrt[4]{2}, i)" /> である（根は <InlineMath math="\pm\sqrt[4]{2}, \pm i\sqrt[4]{2}" />）。</p>
                        <BlockMath math="\mathbb{Q} \subset \mathbb{Q}(i) \subset \mathbb{Q}(i, \sqrt[4]{2})" />
                        <p>は、<InlineMath math="i^2 = -1 \in \mathbb{Q}" />、<InlineMath math="(\sqrt[4]{2})^4 = 2 \in \mathbb{Q}(i)" /> なので冪根拡大の塔である。よって <InlineMath math="x^4 - 2" /> は冪根で解ける。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="f = x^3 - 7x + 7" /> と <InlineMath math="g = x^3 + 3x + 1" /> のそれぞれについて、<InlineMath math="\mathbb{Q}" /> 上のガロア群を求めよ。<InlineMath math="x^3 + px + q" /> の判別式が <InlineMath math="-4p^3 - 27q^2" /> であることは用いてよい。</p>
                    <ExerciseSolution>
                        <p>既約な 3 次式のガロア群は根に推移的に作用するので（Proposition 5.5-1）、位数が 3 で割り切れる <InlineMath math="S_3" /> の部分群、すなわち <InlineMath math="A_3" /> または <InlineMath math="S_3" /> である。Proposition 7.2-1 より、判別式が有理数の 2 乗なら <InlineMath math="A_3" />、そうでなければ <InlineMath math="S_3" /> である（Example 7.2-3 と同じ議論）。</p>
                        <p className="mt-4"><InlineMath math="f" /> は素数 <InlineMath math="7" /> についてのアイゼンシュタインの判定法（3-9 環論 の Theorem 8.4-1）より既約である。判別式は</p>
                        <BlockMath math="-4(-7)^3 - 27 \cdot 7^2 = 1372 - 1323 = 49 = 7^2" />
                        <p>なので、<InlineMath math="\mathrm{Gal}(f) \cong A_3 \cong \mathbb{Z}/3\mathbb{Z}" /> である。</p>
                        <p className="mt-4"><InlineMath math="g" /> の有理根の候補は <InlineMath math="\pm 1" /> で、<InlineMath math="g(1) = 5" />、<InlineMath math="g(-1) = -3" /> なので根をもたず、3 次なので既約である。判別式は</p>
                        <BlockMath math="-4 \cdot 3^3 - 27 \cdot 1^2 = -108 - 27 = -135" />
                        <p>で、負なので有理数の 2 乗でない。よって <InlineMath math="\mathrm{Gal}(g) \cong S_3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="K = \mathbb{Q}(i, \sqrt[4]{2})" /> とする。<InlineMath math="\mathrm{Gal}(K/\mathbb{Q}(i))" /> が位数 4 の巡回群であることを示せ。<InlineMath math="[K : \mathbb{Q}] = 8" /> は用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = \mathbb{Q}(i)" /> は 1 の原始 4 乗根 <InlineMath math="i" /> を含み、<InlineMath math="K = F(\sqrt[4]{2})" /> で <InlineMath math="\sqrt[4]{2}" /> は <InlineMath math="x^4 - 2" />（<InlineMath math="2 \in F^\times" />）の根である。Lemma 7.3-2 (1) より、<InlineMath math="K/F" /> はガロア拡大で、ガロア群は位数が 4 の約数の巡回群である。</p>
                        <p className="mt-4">連鎖律より <InlineMath math="[K : F] = [K : \mathbb{Q}]/[F : \mathbb{Q}] = 8/2 = 4" /> なので、ガロア群の位数は 4 である。よって <InlineMath math="\mathrm{Gal}(K/F) \cong \mathbb{Z}/4\mathbb{Z}" /> であり、生成元は <InlineMath math="\sqrt[4]{2} \mapsto i\sqrt[4]{2}" />（<InlineMath math="i \mapsto i" />）で与えられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="f = x^5 - 6x + 3 \in \mathbb{Q}[x]" /> のガロア群は <InlineMath math="S_5" /> であり、<InlineMath math="f" /> は冪根で解けないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は素数 <InlineMath math="3" /> についてのアイゼンシュタインの判定法より既約である。実根の個数を数える。<InlineMath math="f'(x) = 5x^4 - 6" /> の実根は <InlineMath math="\pm c" />（<InlineMath math="c^4 = 6/5" />）で、<InlineMath math="c^4 > 1" /> より <InlineMath math="c > 1" /> である。<InlineMath math="f" /> は <InlineMath math="(-\infty, -c]" /> で増加、<InlineMath math="[-c, c]" /> で減少、<InlineMath math="[c, \infty)" /> で増加する。<InlineMath math="c^5 = (6/5)c" /> より</p>
                        <BlockMath math="f(\pm c) = \pm\Bigl(\frac{6}{5} - 6\Bigr)c + 3 = 3 \mp \frac{24}{5}c" />
                        <p>であり、<InlineMath math="(24/5)c > 24/5 > 3" /> なので <InlineMath math="f(c) < 0 < f(-c)" /> である。<InlineMath math="x \to \pm\infty" /> で <InlineMath math="f \to \pm\infty" /> なので、3 つの単調な区間にちょうど 1 個ずつ実根があり、実根は 3 個、実数でない根は 2 個である。</p>
                        <p className="mt-4">Proposition 7.4-1 より <InlineMath math="\mathrm{Gal}(f) \cong S_5" /> である。<InlineMath math="S_5" /> は可解でない（Theorem 7.1-1）ので、ガロアの可解性定理（Theorem 7.3-1）より <InlineMath math="f" /> は冪根で解けない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="S_4" /> において、<InlineMath math="(1\,2\,3\,4)" /> と <InlineMath math="(1\,2)" /> が <InlineMath math="S_4" /> を生成することを示せ。また <InlineMath math="(1\,2\,3\,4)" /> と <InlineMath math="(1\,3)" /> は <InlineMath math="S_4" /> を生成しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma = (1\,2\,3\,4)" />、<InlineMath math="H = \langle \sigma, (1\,2) \rangle" /> とする。共役の公式 <InlineMath math="\sigma(a\,b)\sigma^{-1} = (\sigma(a)\,\sigma(b))" /> より</p>
                        <BlockMath math="\sigma(1\,2)\sigma^{-1} = (2\,3), \quad \sigma^2(1\,2)\sigma^{-2} = (3\,4)" />
                        <p>なので、<InlineMath math="H" /> は隣接互換 <InlineMath math="(1\,2), (2\,3), (3\,4)" /> を含む。<InlineMath math="(i\,j) = (j{-}1\ j)(i\ j{-}1)(j{-}1\ j)" /> を繰り返し使うとすべての互換が得られ（Lemma 7.4-1 の証明と同じ）、すべての置換は互換の積なので <InlineMath math="H = S_4" /> である。</p>
                        <p className="mt-4">一方、正方形の頂点に反時計回りに 1, 2, 3, 4 と番号を付けると、<InlineMath math="\sigma" /> は 90 度回転、<InlineMath math="(1\,3)" /> は頂点 2, 4 を通る対角線に関する鏡映である。正方形の対称性の群は位数 8 の部分群（二面体群）なので、<InlineMath math="\langle \sigma, (1\,3)\rangle" /> の位数は 8 以下であり、位数 24 の <InlineMath math="S_4" /> にはならない。この違いは、4 が素数でないため <InlineMath math="\sigma^2 = (1\,3)(2\,4)" /> が 4-巡回置換でないことによる（Example 7.4-2 (2)）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="n \geq 5" /> とし、<InlineMath math="N" /> を <InlineMath math="A_n" /> の正規部分群で、<InlineMath math="A_n/N" /> がアーベル群であるものとする。このとき <InlineMath math="N = A_n" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A_n" /> はすべての 3-巡回置換を含む。Lemma 7.1-1 を <InlineMath math="H = A_n" /> に適用すると、<InlineMath math="N" /> もすべての 3-巡回置換を含む。よって、<InlineMath math="A_n" /> が 3-巡回置換で生成されることを示せばよい。</p>
                        <p className="mt-4">偶置換は偶数個の互換の積なので、2 つの互換の積が 3-巡回置換の積で書けることを示せばよい。相異なる文字 <InlineMath math="a, b, c, d" /> について、置換を右から合成すると</p>
                        <BlockMath math="\begin{aligned} (a\,b)(a\,c) &= (a\,c\,b), \\ (a\,b)(c\,d) &= (a\,b\,c)(b\,c\,d) \end{aligned}" />
                        <p>である。実際、第 2 式の右辺は <InlineMath math="a \mapsto a \mapsto b" />、<InlineMath math="b \mapsto c \mapsto a" />、<InlineMath math="c \mapsto d \mapsto d" />、<InlineMath math="d \mapsto b \mapsto c" /> であり、左辺と一致する。第 1 式も同様に <InlineMath math="a \mapsto c" />、<InlineMath math="c \mapsto b" />、<InlineMath math="b \mapsto a" /> と確かめられる。また <InlineMath math="(a\,b)(a\,b) = e" /> である。よって偶置換はすべて 3-巡回置換の積であり、<InlineMath math="A_n \subset N" />、すなわち <InlineMath math="N = A_n" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="f \in \mathbb{Q}[x]" /> を既約な 3 次式とし、<InlineMath math="f" /> の実根がちょうど 1 個であるとする。このとき <InlineMath math="\mathrm{Gal}(f) \cong S_3" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は既約で標数 <InlineMath math="0" /> なので重根をもたない（Corollary 2.1-1）。<InlineMath math="K \subset \mathbb{C}" /> を分解体、<InlineMath math="G = \mathrm{Gal}(f) \subset S_3" /> とする。根 <InlineMath math="\alpha" /> について <InlineMath math="[\mathbb{Q}(\alpha) : \mathbb{Q}] = 3" /> は <InlineMath math="[K : \mathbb{Q}] = |G|" /> を割り切るので、<InlineMath math="3 \mid |G|" /> である。</p>
                        <p className="mt-4">複素共役 <InlineMath math="c" /> は <InlineMath math="f" /> の根を根に移す（係数が実数）ので、<InlineMath math="K = \mathbb{Q}(\text{根})" /> を <InlineMath math="K" /> に移し、その制限は <InlineMath math="G" /> の元である。実根は 1 個なので、残りの 2 根は実数でなく、<InlineMath math="c" /> はそれらを入れ替え、実根を固定する。よって <InlineMath math="c|_K" /> は互換で、位数 2 の元である。</p>
                        <p className="mt-4">したがって <InlineMath math="|G|" /> は 2 と 3 で割り切れ、<InlineMath math="|G| \leq |S_3| = 6" /> なので <InlineMath math="|G| = 6" /> である。よって <InlineMath math="G = S_3" /> である。これは Proposition 7.4-1 の <InlineMath math="p = 3" /> の場合である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="F" /> を標数 <InlineMath math="0" /> の体、<InlineMath math="a \in F^\times" />、<InlineMath math="n \geq 1" /> とし、<InlineMath math="K" /> を <InlineMath math="x^n - a" /> の <InlineMath math="F" /> 上の分解体とする。<InlineMath math="\mathrm{Gal}(K/F)" /> が可解群であることを、ガロアの可解性定理を使わずに証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^n - a" /> の根 <InlineMath math="\alpha" /> を 1 つとる。<InlineMath math="a \neq 0" /> なので <InlineMath math="\alpha \neq 0" /> である。<InlineMath math="(x^n - a)' = nx^{n-1}" /> と <InlineMath math="x^n - a" /> は共通根をもたないので、<InlineMath math="x^n - a" /> は <InlineMath math="n" /> 個の相異なる根をもつ（Theorem 2.1-1）。根の比 <InlineMath math="\beta/\alpha" /> は 1 の <InlineMath math="n" /> 乗根であり、相異なる <InlineMath math="n" /> 個の 1 の <InlineMath math="n" /> 乗根が得られるので、<InlineMath math="K" /> は 1 の <InlineMath math="n" /> 乗根全体を含み、特に 1 の原始 <InlineMath math="n" /> 乗根 <InlineMath math="\zeta" /> を含む（Proposition 6.1-1）。根は <InlineMath math="\zeta^k\alpha" /> なので <InlineMath math="K = F(\zeta, \alpha)" /> である。</p>
                        <p className="mt-4"><InlineMath math="E = F(\zeta)" /> とおく。Lemma 7.3-1 より <InlineMath math="E/F" /> はガロア拡大で、<InlineMath math="\mathrm{Gal}(E/F)" /> はアーベル群である。<InlineMath math="K = E(\alpha)" /> で、<InlineMath math="E" /> は 1 の原始 <InlineMath math="n" /> 乗根を含むので、Lemma 7.3-2 (1) より <InlineMath math="\mathrm{Gal}(K/E)" /> は巡回群である。</p>
                        <p className="mt-4"><InlineMath math="G = \mathrm{Gal}(K/F)" />、<InlineMath math="N = \mathrm{Gal}(K/E)" /> とする。<InlineMath math="K/F" /> は分離多項式の分解体なのでガロア拡大であり、<InlineMath math="E/F" /> は正規拡大なので、Theorem 5.4-1 より <InlineMath math="N \trianglelefteq G" />、<InlineMath math="G/N \cong \mathrm{Gal}(E/F)" /> である。よって</p>
                        <BlockMath math="G \supset N \supset \{\mathrm{id}\}" />
                        <p>は、因子 <InlineMath math="G/N" />（アーベル群）と <InlineMath math="N" />（巡回群）をもつ可解列であり、<InlineMath math="G" /> は可解群である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
