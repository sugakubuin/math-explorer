import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SyntaxVersusSemantics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">記号 <InlineMath math="\vdash" /> と <InlineMath math="\models" /> はよく似ていますが、定義はまったく違います。本節では両者の違いを整理し、証明できることは正しいという健全性定理を示します。逆向きの完全性定理は Chapter 5 の主題です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">構文論と意味論</h2>
            <p className="leading-relaxed"><InlineMath math="\Gamma \vdash \varphi" /> は「有限の記号列である証明が存在する」という主張です。一方 <InlineMath math="\Gamma \models \varphi" /> は「すべての構造と割り当てについて」という、一般には無限に多くの対象にわたる主張です。</p>
            <p className="leading-relaxed">前者のように記号の形だけに関わる側を<b>構文論（syntax）</b>、構造と真偽に関わる側を<b>意味論（semantics）</b>と呼びます。まず、前者から後者が従うことを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (健全性定理)">
                <p>論理式の集合 <InlineMath math="\Gamma" /> と論理式 <InlineMath math="\varphi" /> について、<InlineMath math="\Gamma \vdash \varphi" /> ならば次が成り立つ。</p>
                <BlockMath math="\Gamma \models \varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず論理公理がすべて妥当であることを示す。(H1)〜(H3) はトートロジーの代入例なので妥当である。(Q1) は Proposition 3.3-2 (1) による。(Q2) は、<InlineMath math="\forall x\, (\varphi \to \psi)" /> と <InlineMath math="\forall x\, \varphi" /> が充足されれば、各 <InlineMath math="a" /> で <InlineMath math="\psi" /> が <InlineMath math="s(x \mapsto a)" /> で充足されることから従う。(Q3) は一致の補題（Theorem 3.2-1）による。(E1)、(E2) は Proposition 3.3-3 である。全称閉包は、Proposition 3.3-2 の最後の主張により妥当である。</p>
                <p>次に、<InlineMath math="\mathcal{M}, s" /> が <InlineMath math="\Gamma" /> を充足するとする。証明の各行は、公理なら妥当性により、<InlineMath math="\Gamma" /> の要素なら仮定により充足される。MP は充足を保つ。よって <InlineMath math="\varphi" /> も充足される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-1 (証明できないことの証明)">
                <p><InlineMath math="\vdash \forall x\, \exists y\, R(x, y) \to \exists y\, \forall x\, R(x, y)" /> は成り立たない。Example 3.3-3 の構造でこの文は偽になるので、健全性定理の対偶により証明は存在しない。</p>
            </ContentBox>
            <p className="leading-relaxed">「証明がない」ことは、すべての記号列を調べなくても、構造を一つ示せば確定します。これは健全性定理の実用上の大きな意義です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無矛盾性</h2>
            <p className="leading-relaxed">公理系が矛盾を導かないことは、公理系にとって最低限の要請です。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (無矛盾な理論)">
                <p><InlineMath math="\Gamma" /> から証明できない論理式があるとき、<InlineMath math="\Gamma" /> は<b>無矛盾（consistent）</b>であるという。そうでないとき<b>矛盾する（inconsistent）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (群の理論の無矛盾性)">
                <p><InlineMath math="T_{\mathrm{grp}}" /> は、1元からなる群というモデルをもつ。もし <InlineMath math="T_{\mathrm{grp}}" /> がすべての式を証明するなら、特に <InlineMath math="e \neq e" /> を証明し、健全性定理により、この式がモデルで真になって矛盾する。よって <InlineMath math="T_{\mathrm{grp}}" /> は無矛盾である。</p>
            </ContentBox>
            <p className="leading-relaxed">この論法は、一般の理論で使えます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (モデルをもてば無矛盾)">
                <p>理論 <InlineMath math="T" /> がモデルをもつならば、<InlineMath math="T" /> は無矛盾である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{M} \models T" /> とする。<InlineMath math="\sigma" /> を任意の文とすると、<InlineMath math="\sigma" /> と <InlineMath math="\neg\sigma" /> の一方は <InlineMath math="\mathcal{M}" /> で偽である。健全性定理により、<InlineMath math="\mathcal{M}" /> で偽の文は <InlineMath math="T" /> から証明できない。よって <InlineMath math="T" /> は無矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">無矛盾性には、次の特徴づけがあります。</p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (矛盾と有限性)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="\Gamma" /> が矛盾するための必要十分条件は、ある <InlineMath math="\varphi" /> について <InlineMath math="\Gamma \vdash \varphi" /> かつ <InlineMath math="\Gamma \vdash \neg\varphi" /> となることである。</p>
                <p>(2) <InlineMath math="\Gamma" /> の任意の有限部分集合が無矛盾ならば、<InlineMath math="\Gamma" /> は無矛盾である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 矛盾すればすべての式が証明できる。逆に <InlineMath math="\varphi" /> と <InlineMath math="\neg\varphi" /> が証明できれば、トートロジー <InlineMath math="\neg\varphi \to (\varphi \to \psi)" /> により、任意の <InlineMath math="\psi" /> が証明できる。</p>
                <p>(2) 対偶を示す。<InlineMath math="\Gamma" /> が矛盾すれば、(1) の <InlineMath math="\varphi" /> と <InlineMath math="\neg\varphi" /> の証明が使う仮定は有限個である。それらからなる有限部分集合は矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 4.3-3 (無矛盾な理論の増加列)">
                <p>文 <InlineMath math="\lambda_n" />（異なる元が少なくとも <InlineMath math="n" /> 個ある）について、<InlineMath math="T = \{\lambda_n \mid n \geq 2\}" /> の有限部分集合は、十分大きな有限集合をモデルにもつので無矛盾である。(2) により <InlineMath math="T" /> は無矛盾である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、完全性定理が成り立てば、無矛盾な理論はモデルをもつことになります。次章でそれを証明します。</p>

            <ContentBox type="remark" title="2つの異なる「完全」">
                <p>「完全」という言葉は、2つの異なる意味で使われます。<b>完全性定理</b>の完全は、論理の証明体系が妥当な帰結をすべて証明できることです。一方、理論 <InlineMath math="T" /> が<b>完全</b>であるとは、すべての文 <InlineMath math="\sigma" /> について <InlineMath math="T \vdash \sigma" /> か <InlineMath math="T \vdash \neg\sigma" /> が成り立つことです。Chapter 6 の不完全性定理は後者の意味で、算術の理論が完全でないことを述べます。完全性定理と矛盾するものではありません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\vdash" /> は有限の証明の存在、<InlineMath math="\models" /> はすべての構造にわたる帰結である。</li>
                    <li>健全性定理により、証明できる式は論理的帰結である。</li>
                    <li>モデルをもつ理論は無矛盾である。</li>
                    <li>無矛盾性は、すべての有限部分集合の無矛盾性で決まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
