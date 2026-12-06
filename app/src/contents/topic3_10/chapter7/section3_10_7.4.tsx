import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AbelRuffiniTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ここまでの結果を組み合わせると、5 次以上の一般方程式に解の公式が存在しないこと（アーベル＝ルフィニの定理）が直ちに従います。さらにこの節では、「一般方程式」ではなく、<InlineMath math="x^5 - 4x + 2" /> のような具体的な有理数係数の方程式が冪根で解けないことも示します。そのために、ガロア群が対称群全体になるための簡単な十分条件を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アーベル＝ルフィニの定理</h2>

            <p className="leading-relaxed">
                Proposition 7.2-2、Theorem 7.1-1、Theorem 7.3-1 を順に適用します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (アーベル＝ルフィニの定理)">
                <p><InlineMath math="F" /> を標数 <InlineMath math="0" /> の体とし、<InlineMath math="n \geq 5" /> とする。<InlineMath math="E = F(s_1, \ldots, s_n)" /> 上の一般 <InlineMath math="n" /> 次方程式</p>
                <BlockMath math="x^n - s_1x^{n-1} + \cdots + (-1)^n s_n = 0" />
                <p>は冪根で解けない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一般 <InlineMath math="n" /> 次方程式の根 <InlineMath math="t_1, \ldots, t_n" /> は相異なるので、多項式は重根をもたず、<InlineMath math="E" /> は標数 <InlineMath math="0" /> である。Proposition 7.2-2 よりガロア群は <InlineMath math="S_n" /> であり、<InlineMath math="n \geq 5" /> なので Theorem 7.1-1 より可解でない。よって Theorem 7.3-1 より冪根で解けない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                次数ごとに、ガロア群と解の公式の関係を整理します。
            </p>

            <ContentBox type="example" title="Example 7.4-1 (次数と解の公式)">
                <p>一般 <InlineMath math="n" /> 次方程式のガロア群は <InlineMath math="S_n" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="n = 2" />：<InlineMath math="S_2 \supset \{e\}" /> は可解列で、平方根 1 回の添加に対応する（2 次方程式の解の公式）。</p>
                <p className="mt-2">(2) <InlineMath math="n = 3" />：<InlineMath math="S_3 \supset A_3 \supset \{e\}" /> の因子 <InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> は、判別式の平方根と立方根の添加に対応する（カルダノの公式）。</p>
                <p className="mt-2">(3) <InlineMath math="n = 4" />：<InlineMath math="S_4 \supset A_4 \supset V_4 \supset \{e\}" /> の因子は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/3\mathbb{Z}" />、<InlineMath math="V_4" /> で、3 次の分解方程式を解く段階を経由する（フェラーリの公式）。</p>
                <p className="mt-2">(4) <InlineMath math="n = 5" />：<InlineMath math="S_5" /> は可解でなく、解の公式は存在しない。ただし、これは個々の 5 次方程式が冪根で解けないという意味ではない。たとえば <InlineMath math="x^5 - 2" /> は冪根で解ける（Example 7.3-4）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">冪根で解けない具体的な方程式</h2>

            <p className="leading-relaxed">
                具体的な方程式のガロア群が <InlineMath math="S_p" /> になることを示すために、<InlineMath math="S_p" /> の生成元についての補題を用意します。
            </p>

            <ContentBox type="lemma" title={<span>Lemma 7.4-1 (<InlineMath math="S_p" /> の生成元)</span>}>
                <p><InlineMath math="p" /> を素数とする。<InlineMath math="S_p" /> の部分群 <InlineMath math="H" /> が <InlineMath math="p" />-巡回置換と互換を含むなら、<InlineMath math="H = S_p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma \in H" /> を <InlineMath math="p" />-巡回置換、<InlineMath math="\tau = (a\,b) \in H" /> を互換とする。<InlineMath math="\sigma" /> は <InlineMath math="p" /> 文字すべてを 1 つの巡回で動かすので、<InlineMath math="\sigma^k(a) = b" /> となる <InlineMath math="1 \leq k \leq p - 1" /> がある。<InlineMath math="p" /> は素数なので <InlineMath math="\sigma^k" /> の位数も <InlineMath math="p" /> であり、<InlineMath math="\sigma^k" /> も <InlineMath math="p" />-巡回置換である。文字の番号を付け替えて、<InlineMath math="\sigma^k = (1\,2\,\cdots\,p)" />、<InlineMath math="\tau = (1\,2)" /> としてよい。<InlineMath math="\rho = \sigma^k" /> とおくと、共役による計算</p>
                <BlockMath math="\rho^{i}(1\,2)\rho^{-i} = (\rho^i(1)\ \rho^i(2)) = (i{+}1\ \ i{+}2)" />
                <p>より、<InlineMath math="H" /> は隣接互換 <InlineMath math="(1\,2), (2\,3), \ldots, (p{-}1\ p)" /> をすべて含む。<InlineMath math="i < j" /> について <InlineMath math="(i\,j) = (j{-}1\ j)(i\ j{-}1)(j{-}1\ j)" /> なので、<InlineMath math="j - i" /> についての帰納法により <InlineMath math="H" /> はすべての互換を含む。すべての置換は互換の積なので <InlineMath math="H = S_p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="p = 5" /> の場合に、証明の計算を具体的に行います。また、素数の仮定が必要であることも確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 7.4-2 (<InlineMath math="S_5" /> の生成)</span>}>
                <p>(1) <InlineMath math="\sigma = (1\,2\,3\,4\,5)" />、<InlineMath math="\tau = (1\,2)" /> とすると、</p>
                <BlockMath math="\begin{aligned} \sigma\tau\sigma^{-1} &= (2\,3), \\ \sigma^2\tau\sigma^{-2} &= (3\,4), \\ \sigma^3\tau\sigma^{-3} &= (4\,5) \end{aligned}" />
                <p>である。さらに <InlineMath math="(2\,3)(1\,2)(2\,3) = (1\,3)" /> のように、すべての互換が得られる。</p>
                <p className="mt-2">(2) <InlineMath math="p = 4" /> は素数でなく、<InlineMath math="(1\,2\,3\,4)" /> と <InlineMath math="(1\,3)" /> が生成する部分群は、正方形の頂点 1, 2, 3, 4 の対称性の群（位数 8 の二面体群）であり、<InlineMath math="S_4" /> ではない。証明で <InlineMath math="\sigma^2 = (1\,3)(2\,4)" /> が 4-巡回置換でないことが原因である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                補題を、複素共役が互換として作用する状況に適用します。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 7.4-1 (ガロア群が <InlineMath math="S_p" /> となる条件)</span>}>
                <p><InlineMath math="p" /> を素数とし、<InlineMath math="f \in \mathbb{Q}[x]" /> を <InlineMath math="p" /> 次の既約多項式とする。<InlineMath math="f" /> が複素数の範囲でちょうど 2 個の実数でない根をもつなら、<InlineMath math="\mathrm{Gal}(f) \cong S_p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> は既約で標数 <InlineMath math="0" /> なので重根をもたない（Corollary 2.1-1）。<InlineMath math="K \subset \mathbb{C}" /> を分解体、<InlineMath math="G = \mathrm{Gal}(f) \subset S_p" /> とする。根 <InlineMath math="\alpha" /> について <InlineMath math="[\mathbb{Q}(\alpha) : \mathbb{Q}] = p" /> は <InlineMath math="[K : \mathbb{Q}] = |G|" /> を割るので、コーシーの定理（3-8 群論II Theorem 3.1-1）より <InlineMath math="G" /> は位数 <InlineMath math="p" /> の元をもつ。置換の位数は巡回置換分解の長さの最小公倍数であり、長さは <InlineMath math="p" /> 以下なので、位数 <InlineMath math="p" /> の元は <InlineMath math="p" />-巡回置換である。</p>
                <p className="mt-2">一方、複素共役は <InlineMath math="f" /> の根を根に移すので <InlineMath math="K" /> を <InlineMath math="K" /> に移し、その制限は <InlineMath math="G" /> の元である。これは実根を固定し、2 つの虚根を入れ替えるので互換である。Lemma 7.4-1 より <InlineMath math="G = S_p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                実根の個数は微分と符号の変化から数えられます。
            </p>

            <ContentBox type="example" title={<span>Example 7.4-3 (<InlineMath math="x^5 - 4x + 2" /> は冪根で解けない)</span>}>
                <p><InlineMath math="f = x^5 - 4x + 2" /> は素数 2 についてのアイゼンシュタインの判定法（3-9 環論 Theorem 8.4-1）より既約である。<InlineMath math="f'(x) = 5x^4 - 4" /> の実根は <InlineMath math="\pm c" />（<InlineMath math="c^4 = 4/5" />、<InlineMath math="c \approx 0.946" />）で、<InlineMath math="f" /> は <InlineMath math="(-\infty, -c]" /> で増加、<InlineMath math="[-c, c]" /> で減少、<InlineMath math="[c, \infty)" /> で増加する。<InlineMath math="c^5 = (4/5)c" /> より</p>
                <BlockMath math="f(\pm c) = \pm\Bigl(\frac{4}{5} - 4\Bigr)c + 2 = 2 \mp \frac{16}{5}c" />
                <p>であり、<InlineMath math="c > 5/8" />（<InlineMath math="(5/8)^4 < 4/5" />）なので <InlineMath math="f(c) < 0 < f(-c)" /> である。<InlineMath math="x \to \pm\infty" /> で <InlineMath math="f \to \pm\infty" /> なので、3 つの単調な区間にそれぞれちょうど 1 個の実根があり、実根は 3 個、虚根は 2 個である。Proposition 7.4-1 より <InlineMath math="\mathrm{Gal}(f) \cong S_5" /> であり、これは可解でないので、Theorem 7.3-1 より <InlineMath math="f" /> は冪根で解けない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、この章の結果の歴史的な位置づけと、その先の理論を紹介します。
            </p>

            <ContentBox type="remark" title="歴史と展望">
                <p>5 次方程式の解の公式が存在しないことは、ルフィニ（1799 年、証明に不備あり）とアーベル（1824 年）によって示されました。ガロア（1832 年没）は、個々の方程式が冪根で解けるための条件を群の言葉で与え、この章の理論の原型を作りました。冪根で解けない方程式も、楕円関数やモジュラー関数を使えば解けることが知られています（エルミートによる 5 次方程式の解法）。また、ガロア理論は無限次拡大や、数論的な対象（類体論、代数数論）へと発展していきます。これらは 4-11 体論II や 5-18 代数数論で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>標数 <InlineMath math="0" /> で <InlineMath math="n \geq 5" /> なら、一般 <InlineMath math="n" /> 次方程式はガロア群 <InlineMath math="S_n" /> が可解でないので、冪根で解けない（アーベル＝ルフィニの定理）。</li>
                    <li>素数 <InlineMath math="p" /> について、<InlineMath math="p" />-巡回置換と互換は <InlineMath math="S_p" /> を生成する。</li>
                    <li>有理数係数の <InlineMath math="p" /> 次既約多項式がちょうど 2 個の虚根をもてば、ガロア群は <InlineMath math="S_p" /> である。たとえば <InlineMath math="x^5 - 4x + 2" /> は冪根で解けない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
