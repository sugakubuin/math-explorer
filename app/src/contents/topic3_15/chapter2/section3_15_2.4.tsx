import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SentencesAndTheories() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">自由変数のない論理式は、変数の値によらない確定した主張を表します。本節ではこのような論理式（文）と、文を集めた公理系（理論）を導入し、数学のさまざまな構造が理論として記述できることを見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">文と閉包</h2>
            <p className="leading-relaxed">群の公理は、どれも「すべての元について」という形をした、値を指定しなくてよい主張です。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (文)">
                <p>自由変数をもたない論理式を<b>文（sentence、閉論理式 closed formula）</b>という。論理式 <InlineMath math="\varphi" /> の自由変数が <InlineMath math="x_1, \dots, x_n" /> のとき、文 <InlineMath math="\forall x_1 \cdots \forall x_n\, \varphi" /> を <InlineMath math="\varphi" /> の<b>全称閉包（universal closure）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (文と文でない論理式)">
                <p><InlineMath math="\forall x\, \exists y\, (x < y)" /> は文である。<InlineMath math="\exists y\, (x < y)" /> は <InlineMath math="x" /> が自由なので文ではない。後者の全称閉包が前者である。</p>
            </ContentBox>
            <p className="leading-relaxed">自由変数をもつ公理 <InlineMath math="x \cdot e = x" /> のような書き方は、全称閉包を意味すると約束するのが普通です。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (文の組み立て)">
                <p><InlineMath math="\varphi, \psi" /> が文ならば、<InlineMath math="\neg\varphi" /> と <InlineMath math="\varphi \to \psi" /> は文である。また <InlineMath math="\mathrm{FV}(\varphi) \subseteq \{x\}" /> ならば、<InlineMath math="\forall x\, \varphi" /> は文であり、閉項 <InlineMath math="t" /> に対して <InlineMath math="\varphi[t/x]" /> も文である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Definition 2.3-1 の再帰式により、<InlineMath math="\mathrm{FV}(\neg\varphi)" /> と <InlineMath math="\mathrm{FV}(\varphi \to \psi)" /> は空集合の合併であるから空である。また <InlineMath math="\mathrm{FV}(\forall x\, \varphi) = \mathrm{FV}(\varphi) \setminus \{x\}" /> は空である。閉項は代入可能で変数を含まないので、Proposition 2.3-2 により <InlineMath math="\varphi[t/x]" /> の自由変数もない（<InlineMath math="x" /> が自由でなければ <InlineMath math="\varphi[t/x] = \varphi" /> である）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">理論の例</h2>
            <p className="leading-relaxed">公理を定めて、そこから何が従うかを調べる。この数学の方法は、次の定義で形式化されます。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (理論)">
                <p><InlineMath math="\mathcal{L}" /> の文の集合 <InlineMath math="T" /> を <InlineMath math="\mathcal{L}" /> の<b>理論（theory）</b>という。<InlineMath math="T" /> の要素を <InlineMath math="T" /> の<b>公理（axiom）</b>といい、<InlineMath math="T" /> を<b>公理系（axiom system）</b>ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 (群の理論)">
                <p>群の言語 <InlineMath math="\{e, \cdot, {}^{-1}\}" /> で、次の3つの文からなる理論 <InlineMath math="T_{\mathrm{grp}}" /> を考える。</p>
                <BlockMath math="\begin{aligned} &\forall x\, \forall y\, \forall z\, \bigl((x \cdot y) \cdot z = x \cdot (y \cdot z)\bigr), \\ &\forall x\, (x \cdot e = x \land e \cdot x = x), \\ &\forall x\, (x \cdot x^{-1} = e \land x^{-1} \cdot x = e) \end{aligned}" />
                <p>これに <InlineMath math="\forall x\, \forall y\, (x \cdot y = y \cdot x)" /> を加えると、アーベル群の理論になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (稠密な全順序の理論)">
                <p>順序の言語 <InlineMath math="\{<\}" /> で、非反射性 <InlineMath math="\forall x\, \neg(x < x)" />、推移性、比較可能性 <InlineMath math="\forall x\, \forall y\, (x < y \lor x = y \lor y < x)" />、稠密性、最大元も最小元もないこと、を述べる文の集合を <InlineMath math="\mathrm{DLO}" /> と書く。有理数全体の通常の順序は、これらをすべて満たす。</p>
            </ContentBox>
            <p className="leading-relaxed">理論は有限個の公理からなるとは限りません。「元が無限にある」ことは、無限個の文で表します。</p>

            <ContentBox type="example" title="Example 2.4-4 (元の個数を述べる文)">
                <p><InlineMath math="n \geq 2" /> に対して、次の文を <InlineMath math="\lambda_n" /> とする。</p>
                <BlockMath math="\exists x_1 \cdots \exists x_n \bigwedge_{1 \leq i < j \leq n} x_i \neq x_j" />
                <p><InlineMath math="\lambda_n" /> は「異なる元が少なくとも <InlineMath math="n" /> 個ある」ことを述べる。理論 <InlineMath math="\{\lambda_n \mid n \geq 2\}" /> は、「元が無限個ある」という条件を表す。</p>
            </ContentBox>
            <p className="leading-relaxed">一方、「元が有限個である」という条件は、どんな文の集合を使っても表せません。これはコンパクト性定理の帰結として §5.3 で証明します。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (有限個の公理の連言)">
                <p>理論 <InlineMath math="T = \{\sigma_1, \dots, \sigma_n\}" /> が有限個の文からなるとき、<InlineMath math="\sigma = \sigma_1 \land \dots \land \sigma_n" /> は一つの文である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\land" /> は <InlineMath math="\neg" /> と <InlineMath math="\to" /> の略記なので、Proposition 2.4-1 を繰り返し使えば、<InlineMath math="\sigma" /> は文である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">このように有限の公理系は一つの文にまとめられます。しかし、数学の重要な理論には、公理図式によって無限個の公理をもつものが多くあります。Chapter 6 のペアノ算術と Chapter 7 の集合論がその例です。</p>

            <ContentBox type="remark" title="公理の意味の変化">
                <p>古代ギリシアでは、公理は「自明な真理」と考えられていました。現代の数学では、公理はむしろ「どのような構造を考えるかの指定」です。群の公理は何かが真だと主張しているのではなく、群と呼ぶものの条件を定めています。一方、算術や集合論の公理には、意図された一つの対象を記述しようとする側面もあり、その成否が Chapter 6 の主題になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自由変数をもたない論理式を文という。</li>
                    <li>文の集合を理論といい、その要素を公理という。</li>
                    <li>群や順序などの構造の条件は、理論として表せる。</li>
                    <li>理論は無限個の文を含んでもよく、有限個の場合は一つの文にまとめられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
