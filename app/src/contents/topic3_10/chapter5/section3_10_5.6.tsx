import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormTraceHilbert90() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">拡大体の元を、基礎体の元へ「押し下げる」方法があります。すべての共役を掛け合わせるノルムと、足し合わせるトレースです。本節ではその性質を調べ、巡回拡大におけるヒルベルトの定理90を証明します。以下、<InlineMath math="L/K" /> は有限次ガロア拡大、<InlineMath math="G = \mathrm{Gal}(L/K)" />、<InlineMath math="n = |G| = [L : K]" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルムとトレース</h2>
            <p className="leading-relaxed">ガロア群のすべての元で動かした結果をまとめます。</p>

            <ContentBox type="definition" title="Definition 5.6-1 (ノルムとトレース)">
                <p><InlineMath math="x \in L" /> に対し、次の元を順に <InlineMath math="x" /> の<b>ノルム（norm）</b>、<b>トレース（跡、trace）</b>という。</p>
                <BlockMath math="\begin{aligned} N_{L/K}(x) &= \prod_{\sigma \in G} \sigma(x), \\ \mathrm{Tr}_{L/K}(x) &= \sum_{\sigma \in G} \sigma(x) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.6-1 (2次体)">
                <p><InlineMath math="L = \mathbb{Q}(\sqrt{d})" />、<InlineMath math="x = a + b\sqrt{d}" /> とする。<InlineMath math="G" /> は恒等写像と <InlineMath math="\sqrt{d} \mapsto -\sqrt{d}" /> からなるので、<InlineMath math="N(x) = a^2 - d b^2" />、<InlineMath math="\mathrm{Tr}(x) = 2a" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">どちらの値も基礎体に落ちます。</p>

            <ContentBox type="proposition" title="Proposition 5.6-1 (基本性質)">
                <p><InlineMath math="N_{L/K}(x)" /> と <InlineMath math="\mathrm{Tr}_{L/K}(x)" /> は <InlineMath math="K" /> の元である。ノルムは乗法的で、トレースは <InlineMath math="K" /> 線形である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau \in G" /> を施すと、<InlineMath math="\sigma" /> が <InlineMath math="G" /> を動くとき <InlineMath math="\tau \sigma" /> も <InlineMath math="G" /> 全体を動くので、積と和は変わらない。ガロア拡大では <InlineMath math="G" /> の固定体は <InlineMath math="K" /> である。乗法性と線形性は、各 <InlineMath math="\sigma" /> が体の準同型で <InlineMath math="K" /> の元を動かさないことから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次の補題は、異なる自己同型が「独立」であることを述べます。</p>

            <ContentBox type="lemma" title="Lemma 5.6-1 (指標の一次独立性)">
                <p><InlineMath math="\sigma_1, \ldots, \sigma_m" /> を相異なる体の準同型 <InlineMath math="L \to L" /> とする。<InlineMath math="c_i \in L" /> で、すべての <InlineMath math="x" /> について <InlineMath math="\displaystyle \sum c_i \sigma_i(x) = 0" /> ならば、すべての <InlineMath math="c_i" /> は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>非自明な関係のうち、<InlineMath math="0" /> でない係数の個数が最小のものをとる。個数が <InlineMath math="1" /> なら <InlineMath math="c_1 \sigma_1(1) = c_1 = 0" /> となり矛盾する。<InlineMath math="c_1, c_2 \neq 0" /> とし、<InlineMath math="\sigma_1(y) \neq \sigma_2(y)" /> となる <InlineMath math="y" /> をとる。関係式の <InlineMath math="x" /> を <InlineMath math="yx" /> に置き換えた式から、もとの式の <InlineMath math="\sigma_1(y)" /> 倍を引くと、次を得る。</p>
                <BlockMath math="\sum_{i} c_i \bigl( \sigma_i(y) - \sigma_1(y) \bigr) \sigma_i(x) = 0" />
                <p>第1項は消え、第2項は残る。より短い非自明な関係ができるので矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特にトレースは恒等的に <InlineMath math="0" /> にはなりません。<InlineMath math="G" /> の元の和が、写像として <InlineMath math="0" /> でないからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルベルトの定理90</h2>
            <p className="leading-relaxed"><InlineMath math="G" /> が <InlineMath math="\sigma" /> で生成される巡回群のとき、ノルムが <InlineMath math="1" /> の元は完全に記述できます。</p>

            <ContentBox type="theorem" title="Theorem 5.6-1 (ヒルベルトの定理90)">
                <p><InlineMath math="L/K" /> を巡回拡大とし、<InlineMath math="\sigma" /> を <InlineMath math="G" /> の生成元とする。<InlineMath math="\beta \in L" /> について、<InlineMath math="N_{L/K}(\beta) = 1" /> であるための必要十分条件は、次の形に書けることである。</p>
                <BlockMath math="\beta = \frac{\alpha}{\sigma(\alpha)} \qquad (\alpha \in L, \; \alpha \neq 0)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性は <InlineMath math="N(\sigma \alpha) = N(\alpha)" /> から従う。必要性を示す。<InlineMath math="b_0 = 1" />、<InlineMath math="b_i = \beta \sigma(\beta) \cdots \sigma^{i-1}(\beta)" /> とおく。Lemma 5.6-1 より、次の写像は恒等的に <InlineMath math="0" /> ではない。</p>
                <BlockMath math="\Theta(x) = \sum_{i=0}^{n-1} b_i\, \sigma^i(x)" />
                <p><InlineMath math="\alpha = \Theta(x) \neq 0" /> となる <InlineMath math="x" /> をとる。<InlineMath math="\beta \sigma(b_i) = b_{i+1}" /> なので <InlineMath math="\displaystyle \beta \sigma(\alpha) = \sum_{i=1}^{n} b_i \sigma^i(x)" /> である。<InlineMath math="b_n = N(\beta) = 1" />、<InlineMath math="\sigma^n = \mathrm{id}" /> より第 <InlineMath math="n" /> 項は第 <InlineMath math="0" /> 項に等しい。よって <InlineMath math="\beta \sigma(\alpha) = \alpha" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">加法についても、同じ形の定理が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 5.6-2 (加法版の定理90)">
                <p>同じ仮定で、<InlineMath math="\mathrm{Tr}_{L/K}(\beta) = 0" /> であることと、<InlineMath math="\beta = \alpha - \sigma(\alpha)" /> となる <InlineMath math="\alpha \in L" /> が存在することは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性は <InlineMath math="\mathrm{Tr}(\sigma \alpha) = \mathrm{Tr}(\alpha)" /> による。必要性を示す。<InlineMath math="\mathrm{Tr}(c) \neq 0" /> となる <InlineMath math="c" /> をとり、<InlineMath math="s_i = \beta + \sigma\beta + \cdots + \sigma^i \beta" /> とおく。次の元を考える。</p>
                <BlockMath math="\alpha = \frac{1}{\mathrm{Tr}(c)} \sum_{i=0}^{n-2} s_i\, \sigma^i(c)" />
                <p><InlineMath math="\sigma(s_i) = s_{i+1} - \beta" /> と <InlineMath math="s_{n-1} = \mathrm{Tr}(\beta) = 0" /> を使って <InlineMath math="\alpha - \sigma(\alpha)" /> を整理すると、<InlineMath math="\displaystyle \beta \sum_{i=0}^{n-1} \sigma^i(c) / \mathrm{Tr}(c) = \beta" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理90から、クンマー拡大の基本定理がすぐに従います。</p>

            <ContentBox type="corollary" title="Corollary 5.6-1 (巡回拡大とべき根)">
                <p><InlineMath math="K" /> の標数が <InlineMath math="n" /> を割らず、<InlineMath math="K" /> が1の原始 <InlineMath math="n" /> 乗根 <InlineMath math="\zeta" /> を含むとする。<InlineMath math="L/K" /> が <InlineMath math="n" /> 次の巡回拡大ならば、<InlineMath math="L = K(\alpha)" />、<InlineMath math="\alpha^n \in K" /> となる <InlineMath math="\alpha" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\zeta \in K" /> なので <InlineMath math="N(\zeta) = \zeta^n = 1" /> である。Theorem 5.6-1 より <InlineMath math="\zeta = \alpha / \sigma(\alpha)" />、すなわち <InlineMath math="\sigma(\alpha) = \zeta^{-1} \alpha" /> となる <InlineMath math="\alpha \neq 0" /> がある。<InlineMath math="\sigma(\alpha^n) = \alpha^n" /> より <InlineMath math="\alpha^n \in K" /> である。<InlineMath math="\sigma^i(\alpha) = \zeta^{-i} \alpha" />（<InlineMath math="0 \leq i < n" />）は相異なるので、<InlineMath math="[K(\alpha) : K] \geq n" /> となり、<InlineMath math="L = K(\alpha)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、整数論との結び付きを見ておきます。</p>

            <ContentBox type="example" title="Example 5.6-2 (単位円の有理点)">
                <p><InlineMath math="L = \mathbb{Q}(i)" /> では、<InlineMath math="N(a + bi) = a^2 + b^2" /> である。定理90より、<InlineMath math="a^2 + b^2 = 1" /> を満たす有理数の組は <InlineMath math="a + bi = \alpha / \bar{\alpha}" />、<InlineMath math="\alpha = m + ni" />（<InlineMath math="m, n" /> は整数）と書ける。展開すると次を得て、ピタゴラス数の公式が再現される。</p>
                <BlockMath math="a + bi = \frac{(m^2 - n^2) + 2mn\, i}{m^2 + n^2}" />
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ガロアコホモロジー">
                <p>定理90は、現代の言葉では「乗法群 <InlineMath math="L^{\times}" /> に係数をもつガロア群の1次コホモロジーは自明である」と述べられます。この形は巡回でないガロア拡大でも成り立ちます。ヒルベルトの数論に関する報告書の90番目の定理だったことが、名前の由来です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ノルムとトレースは、すべての共役の積と和で、値は基礎体にある。</li>
                    <li>相異なる体の準同型は、一次独立である。</li>
                    <li>巡回拡大でノルム <InlineMath math="1" /> の元は <InlineMath math="\alpha / \sigma(\alpha)" /> の形である。</li>
                    <li>1の原始 <InlineMath math="n" /> 乗根があれば、<InlineMath math="n" /> 次巡回拡大は <InlineMath math="n" /> 乗根の添加で得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
