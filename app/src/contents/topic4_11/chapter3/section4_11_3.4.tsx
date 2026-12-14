import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormAndTrace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">拡大体の元を基礎体の元に移す方法があると、拡大の性質を基礎体の上の計算で調べられます。複素数の絶対値の 2 乗 <InlineMath math="z \bar{z}" /> はその典型です。</p>

            <p className="leading-relaxed">ガロア拡大のノルムとトレースは、共役の積と和でした。ここでは、任意の有限次拡大に定義を広げます。以下、<InlineMath math="K/F" /> は有限次拡大、<InlineMath math="\Omega" /> は <InlineMath math="F" /> の代数閉包とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と特性多項式</h2>

            <p className="leading-relaxed">共役を使わずに定義する鍵は、元 <InlineMath math="\alpha" /> を掛ける写像が <InlineMath math="F" /> 線形写像であることです。すると、行列式、跡、特性多項式という線形代数の道具がそのまま使えます。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (ノルム・トレース・特性多項式)">
                <p><InlineMath math="\alpha \in K" /> に対して、<InlineMath math="F" /> 線形写像 <InlineMath math="m_\alpha : K \to K" />、<InlineMath math="x \mapsto \alpha x" /> の行列式とトレースをそれぞれ<b>ノルム（norm）</b> <InlineMath math="N_{K/F}(\alpha)" />、<b>トレース（trace、跡）</b> <InlineMath math="\mathrm{Tr}_{K/F}(\alpha)" /> といい、<InlineMath math="m_\alpha" /> の特性多項式を <InlineMath math="\alpha" /> の<b>特性多項式</b> <InlineMath math="\chi_\alpha(x)" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (2 次体のノルムとトレース)">
                <p><InlineMath math="K = \mathbb{Q}(\sqrt{d})" />、<InlineMath math="\alpha = a + b \sqrt{d}" /> とする。基底 <InlineMath math="1, \sqrt{d}" /> に関する <InlineMath math="m_\alpha" /> の行列は次のとおりである。</p>
                <BlockMath math="\begin{pmatrix} a & b d \\ b & a \end{pmatrix}" />
                <p className="mt-2">よって <InlineMath math="N_{K/\mathbb{Q}}(\alpha) = a^2 - d b^2" />、<InlineMath math="\mathrm{Tr}_{K/\mathbb{Q}}(\alpha) = 2a" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">行列の性質から、ノルムは乗法的で、トレースは <InlineMath math="F" /> 線形です。また <InlineMath math="\alpha \in F" /> なら <InlineMath math="N(\alpha) = \alpha^{[K : F]}" />、<InlineMath math="\mathrm{Tr}(\alpha) = [K : F] \alpha" /> です。</p>

            <p className="leading-relaxed">実際の計算には行列を作る必要はありません。特性多項式が、最小多項式の冪になるからです。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (特性多項式と最小多項式)">
                <p><InlineMath math="\alpha \in K" /> の <InlineMath math="F" /> 上の最小多項式を <InlineMath math="f" />、<InlineMath math="r = [K : F(\alpha)]" /> とすると <InlineMath math="\chi_\alpha = f^{r}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \deg f" /> とする。<InlineMath math="F(\alpha)" /> 上の <InlineMath math="m_\alpha" /> の行列を <InlineMath math="A" /> とすると、<InlineMath math="A" /> の最小多項式は <InlineMath math="f" /> であり、次数 <InlineMath math="d" /> のモニックな特性多項式はケイリー・ハミルトンの定理により <InlineMath math="f" /> で割り切れるので <InlineMath math="f" /> に等しい。</p>
                <p className="mt-2"><InlineMath math="K" /> の <InlineMath math="F(\alpha)" /> 上の基底を <InlineMath math="e_1, \ldots, e_r" /> とすると、<InlineMath math="e_j \alpha^i" />（<InlineMath math="0 \leq i < d" />）が <InlineMath math="F" /> 上の基底で、<InlineMath math="m_\alpha" /> の行列は <InlineMath math="A" /> を <InlineMath math="r" /> 個並べたブロック対角行列になる。よって <InlineMath math="\chi_\alpha = f^r" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特性多項式の係数から、ノルムとトレースは最小多項式の係数で読み取れます。3 乗根の場合に計算します。</p>

            <ContentBox type="example" title="Example 3.4-2 (3 乗根のノルム)">
                <p><InlineMath math="\alpha = \sqrt[3]{2}" />、<InlineMath math="K = \mathbb{Q}(\alpha)" /> では <InlineMath math="\chi_\alpha = x^3 - 2" /> なので、<InlineMath math="\mathrm{Tr}(\alpha) = 0" />、<InlineMath math="N(\alpha) = 2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">埋め込みによる表示</h2>

            <p className="leading-relaxed">次に、共役による表示を回復します。埋め込みを使えば、ガロア拡大でなくても表示できます。非分離な場合には、埋め込みが足りない分を非分離次数の冪で補います。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (埋め込みによる公式)">
                <p><InlineMath math="\sigma" /> が <InlineMath math="F" /> 上の埋め込み <InlineMath math="K \to \Omega" /> の全体を動くとすると、次が成り立つ。</p>
                <BlockMath math="\chi_\alpha(x) = \prod_{\sigma} (x - \sigma(\alpha))^{[K : F]_i}" />
                <p className="mt-2">特に、次の 2 つの式が成り立つ。</p>
                <BlockMath math="N_{K/F}(\alpha) = \Big( \prod_{\sigma} \sigma(\alpha) \Big)^{[K : F]_i}" />
                <BlockMath math="\mathrm{Tr}_{K/F}(\alpha) = [K : F]_i \sum_{\sigma} \sigma(\alpha)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha" /> の最小多項式を <InlineMath math="\displaystyle f = \prod_j (x - \gamma_j)^{p^e}" />（<InlineMath math="\gamma_j" /> は相異なる根）とする（標数 <InlineMath math="0" /> では <InlineMath math="p^e = 1" /> とする）。埋め込み <InlineMath math="\sigma" /> の <InlineMath math="F(\alpha)" /> への制限は <InlineMath math="\alpha \mapsto \gamma_j" /> で決まり、各 <InlineMath math="j" /> に対して <InlineMath math="K" /> への延長は <InlineMath math="[K : F(\alpha)]_s" /> 個ある。よって</p>
                <BlockMath math="\prod_\sigma (x - \sigma(\alpha)) = \prod_j (x - \gamma_j)^{[K : F(\alpha)]_s}" />
                <p className="mt-2">である。Theorem 2.2-1 により <InlineMath math="[K : F]_i = p^e [K : F(\alpha)]_i" /> なので、これを <InlineMath math="[K : F]_i" /> 乗すると指数は <InlineMath math="p^e [K : F(\alpha)]" /> になる。これは Proposition 3.4-1 の <InlineMath math="f^{[K : F(\alpha)]}" /> に一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="K/F" /> がガロア拡大なら、この公式はガロア群にわたる積と和になり、以前の定義と一致します。一方、純非分離な場合には様子が大きく変わり、トレースが恒等的に <InlineMath math="0" /> になります。</p>

            <ContentBox type="example" title="Example 3.4-3 (純非分離拡大のノルム)">
                <p><InlineMath math="F = \mathbb{F}_2(t)" />、<InlineMath math="K = F(u)" />、<InlineMath math="u^2 = t" /> とする。埋め込みは 1 個で <InlineMath math="[K : F]_i = 2" /> なので、<InlineMath math="\alpha = a + b u" /> に対して次が成り立つ。</p>
                <BlockMath math="N(\alpha) = \alpha^2 = a^2 + b^2 t, \quad \mathrm{Tr}(\alpha) = 0" />
            </ContentBox>

            <p className="leading-relaxed">拡大が塔になっているときは、段ごとにノルムやトレースをとれば全体の値になります。埋め込みの公式を使うと、この推移性が示せます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (推移性)">
                <p>有限次拡大の塔 <InlineMath math="F \subset E \subset K" /> について、次が成り立つ。</p>
                <BlockMath math="N_{K/F} = N_{E/F} \circ N_{K/E}" />
                <BlockMath math="\mathrm{Tr}_{K/F} = \mathrm{Tr}_{E/F} \circ \mathrm{Tr}_{K/E}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> 上の埋め込み <InlineMath math="\tau : E \to \Omega" /> ごとに、延長する自己同型 <InlineMath math="\tilde{\tau}" /> を 1 つ選ぶ。<InlineMath math="\tau" /> を延長する <InlineMath math="K" /> の埋め込みは、<InlineMath math="\tilde{\tau} \rho" />（<InlineMath math="\rho" /> は <InlineMath math="E" /> 上の埋め込み <InlineMath math="K \to \Omega" />）の形にちょうど 1 回ずつ現れる。<InlineMath math="\beta = N_{K/E}(\alpha)" /> とおくと、Theorem 3.4-1 により</p>
                <BlockMath math="N_{K/F}(\alpha) = \Big( \prod_{\tau} \tilde{\tau} \Big( \prod_{\rho} \rho(\alpha) \Big)^{[K : E]_i} \Big)^{[E : F]_i}" />
                <p className="mt-2">であり、内側は <InlineMath math="\tau(\beta)" /> に等しい。よって右辺は <InlineMath math="N_{E/F}(\beta)" /> である。トレースも、積を和に、冪を定数倍に置き換えて同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トレース形式と分離性</h2>

            <p className="leading-relaxed">例で、純非分離拡大のトレースは消えてしまいました。実は、トレースが <InlineMath math="0" /> でないかどうかが、分離性をちょうど判定します。</p>

            <ContentBox type="theorem" title="Theorem 3.4-3 (分離性の判定)">
                <p>有限次拡大 <InlineMath math="K/F" /> について、次の 3 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="K/F" /> は分離拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{Tr}_{K/F} : K \to F" /> は零写像でない。</p>
                <p className="mt-2">(3) 双線形形式 <InlineMath math="(x, y) \mapsto \mathrm{Tr}_{K/F}(x y)" /> は非退化である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) から (1)：<InlineMath math="K/F" /> が分離的でなければ <InlineMath math="[K : F]_i" /> は <InlineMath math="p" /> の倍数なので（Corollary 2.2-1）、Theorem 3.4-1 により <InlineMath math="\mathrm{Tr} = 0" /> である。</p>
                <p className="mt-2">(1) から (2)：相異なる埋め込み <InlineMath math="\sigma : K \to \Omega" /> は <InlineMath math="K^\times" /> から <InlineMath math="\Omega^\times" /> への相異なる群準同型なので、デデキントの補題（3-10 体論I の Lemma 5.2-1）により <InlineMath math="\displaystyle \sum \sigma \neq 0" /> である。</p>
                <p className="mt-2">(2) と (3)：<InlineMath math="\mathrm{Tr}(z) \neq 0" /> となる <InlineMath math="z" /> があれば、<InlineMath math="x \neq 0" /> に対して <InlineMath math="y = x^{-1} z" /> は <InlineMath math="\mathrm{Tr}(x y) \neq 0" /> を満たす。逆に非退化なら、<InlineMath math="\mathrm{Tr}" /> は零でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分離拡大ではトレースの作る双線形形式が非退化なので、内積のように使えます。その結果、双対基底が作れます。</p>

            <ContentBox type="example" title="Example 3.4-4 (2 次体の双対基底)">
                <p><InlineMath math="\mathbb{Q}(\sqrt{d})" /> で、基底 <InlineMath math="1, \sqrt{d}" /> のトレース形式の行列は対角成分が <InlineMath math="2, 2d" /> の対角行列である。双対基底は <InlineMath math="\displaystyle \frac{1}{2}, \frac{\sqrt{d}}{2d}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">双対基底を作るときに現れる行列の行列式は、基底の判別式とよばれる重要な量です。整数論で果たす役割に触れておきます。</p>

            <ContentBox type="remark" title="判別式との関係">
                <p>基底 <InlineMath math="e_1, \ldots, e_n" /> に対する <InlineMath math="\det (\mathrm{Tr}(e_i e_j))" /> を判別式といいます。分離拡大ではこれが <InlineMath math="0" /> でありません。代数体の整数環では、この値が素数の分岐を支配します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ノルムとトレースを一般の有限次拡大に定義し、分離性との関係を示しました。次の節では、これらを背景に、冪根の拡大を分類します。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ノルムとトレースは、掛け算写像の行列式とトレースである。</li>
                    <li>特性多項式は最小多項式の冪である。</li>
                    <li>埋め込みにわたる積と和に、非分離次数を冪や係数として付けて表せる。</li>
                    <li>ノルムとトレースは推移的で、<InlineMath math="K/F" /> が分離的であることと <InlineMath math="\mathrm{Tr} \neq 0" /> は同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
