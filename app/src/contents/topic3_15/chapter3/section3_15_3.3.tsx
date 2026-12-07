import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LogicalConsequenceAndValidity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">特定の構造での真偽が定義できたので、すべての構造にわたる性質を考えます。「公理を満たすどんな構造でも成り立つ」という関係が論理的帰結であり、数学の定理が公理から従うということの意味論的な定式化です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">妥当式と論理的帰結</h2>
            <p className="leading-relaxed">命題論理のトートロジーにあたる概念を定めます。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (妥当式と充足可能性)">
                <p>すべての構造 <InlineMath math="\mathcal{M}" /> とすべての割り当て <InlineMath math="s" /> で <InlineMath math="\mathcal{M} \models \varphi[s]" /> となる論理式を<b>妥当式（valid formula、恒真式）</b>といい、<InlineMath math="\models \varphi" /> と書く。ある <InlineMath math="\mathcal{M}" /> と <InlineMath math="s" /> で <InlineMath math="\Gamma" /> の全要素が充足されるとき、論理式の集合 <InlineMath math="\Gamma" /> は<b>充足可能（satisfiable）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (妥当式と妥当でない式)">
                <p><InlineMath math="\forall x\, (x = x)" /> は妥当式である。<InlineMath math="\exists x\, \exists y\, (x \neq y)" /> は充足可能だが妥当でない。対象領域が1点の構造で偽になるからである。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、仮定の集合から何が従うかを定めます。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (論理的帰結)">
                <p>論理式の集合 <InlineMath math="\Gamma" /> の全要素を充足するすべての <InlineMath math="\mathcal{M}, s" /> が <InlineMath math="\varphi" /> も充足するとき、<InlineMath math="\varphi" /> は <InlineMath math="\Gamma" /> の<b>論理的帰結（logical consequence、意味論的帰結）</b>であるといい、<InlineMath math="\Gamma \models \varphi" /> と書く。<InlineMath math="\varphi \models \psi" /> と <InlineMath math="\psi \models \varphi" /> がともに成り立つとき、両者は<b>論理的に同値</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (群論の定理)">
                <p><InlineMath math="T_{\mathrm{grp}}" /> を群の公理系、<InlineMath math="\sigma" /> を「<InlineMath math="\forall x\, (x \cdot x = e)" /> ならば可換」を表す文とする。すべての元が <InlineMath math="x \cdot x = e" /> を満たす群は可換であるから、<InlineMath math="T_{\mathrm{grp}} \models \sigma" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">理論 <InlineMath math="T" /> と文 <InlineMath math="\sigma" /> については、<InlineMath math="T \models \sigma" /> は「<InlineMath math="T" /> のすべてのモデルで <InlineMath math="\sigma" /> が真」という意味です。これは次のように言い換えられます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (帰結と充足不可能性)">
                <p>理論 <InlineMath math="T" /> と文 <InlineMath math="\sigma" /> について、次の2条件は同値である。</p>
                <p>(1) <InlineMath math="T \models \sigma" /></p>
                <p>(2) <InlineMath math="T \cup \{\neg\sigma\}" /> はモデルをもたない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) が成り立てば、<InlineMath math="T" /> のモデルでは <InlineMath math="\sigma" /> が真なので <InlineMath math="\neg\sigma" /> は偽である。よって <InlineMath math="T \cup \{\neg\sigma\}" /> のモデルはない。逆に (1) が成り立たなければ、<InlineMath math="T" /> のモデルで <InlineMath math="\sigma" /> が偽のものがある。これは <InlineMath math="T \cup \{\neg\sigma\}" /> のモデルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、帰結でないことを示すには、反例となる構造を一つ作れば十分です。</p>

            <ContentBox type="example" title="Example 3.3-3 (量化子の順序の反例)">
                <p><InlineMath math="\forall x\, \exists y\, R(x, y)" /> から <InlineMath math="\exists y\, \forall x\, R(x, y)" /> は帰結しない。<InlineMath math="\mathcal{M} = (\mathbb{N}, <)" /> で <InlineMath math="R" /> を <InlineMath math="<" /> と解釈すると、前者は真、後者は偽である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本的な妥当式</h2>
            <p className="leading-relaxed">次の妥当式は、Chapter 4 の証明体系の公理になります。その健全性を、ここで先に確かめておきます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (量化子に関する妥当式)">
                <p>次の論理式は妥当である。</p>
                <p>(1) <InlineMath math="t" /> が <InlineMath math="\varphi" /> の <InlineMath math="x" /> に代入可能なとき</p>
                <BlockMath math="\forall x\, \varphi \to \varphi[t/x]" />
                <p>(2) <InlineMath math="x \notin \mathrm{FV}(\varphi)" /> のとき</p>
                <BlockMath math="\forall x\, (\varphi \to \psi) \to (\varphi \to \forall x\, \psi)" />
                <p>また、<InlineMath math="\models \varphi" /> ならば <InlineMath math="\models \forall x\, \varphi" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\forall x\, \varphi" /> が <InlineMath math="s" /> で充足されるとする。特に <InlineMath math="a = t^{\mathcal{M}}[s]" /> について <InlineMath math="\varphi" /> は <InlineMath math="s(x \mapsto a)" /> で充足される。代入の補題（Theorem 3.2-2）により、<InlineMath math="\varphi[t/x]" /> は <InlineMath math="s" /> で充足される。</p>
                <p>(2) 前件 <InlineMath math="\forall x\, (\varphi \to \psi)" /> と <InlineMath math="\varphi" /> が <InlineMath math="s" /> で充足されるとする。任意の <InlineMath math="a" /> について、<InlineMath math="x" /> は <InlineMath math="\varphi" /> で自由でないので、一致の補題により <InlineMath math="\varphi" /> は <InlineMath math="s(x \mapsto a)" /> でも充足される。前件により <InlineMath math="\psi" /> も <InlineMath math="s(x \mapsto a)" /> で充足される。よって <InlineMath math="\forall x\, \psi" /> が充足される。</p>
                <p>最後の主張は、<InlineMath math="\varphi" /> がすべての割り当てで充足されるなら、<InlineMath math="s(x \mapsto a)" /> でも充足されることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">等号についても、次が成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-3 (等号に関する妥当式)">
                <p>次の論理式は妥当である。</p>
                <p>(1)</p>
                <BlockMath math="x = x" />
                <p>(2) <InlineMath math="\varphi" /> を原子論理式とし、<InlineMath math="\varphi'" /> を <InlineMath math="\varphi" /> の中の <InlineMath math="x" /> のいくつかを <InlineMath math="y" /> に置き換えたものとするとき</p>
                <BlockMath math="x = y \to (\varphi \to \varphi')" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="s(x) = s(x)" /> である。(2) <InlineMath math="s(x) = s(y)" /> とする。<InlineMath math="\varphi" /> と <InlineMath math="\varphi'" /> に現れる項は、対応する位置で <InlineMath math="x" /> が <InlineMath math="y" /> に代わっただけなので、項の帰納法により値が一致する。原子論理式の充足は項の値だけで決まるので、<InlineMath math="\varphi" /> が充足されれば <InlineMath math="\varphi'" /> も充足される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(1) と (2) から、等号の対称律と推移律も導かれます。このように、少数の妥当な図式から多くの妥当式が得られます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-4 (量化子の双対性と束縛変数の付け替え)">
                <p>次の論理的同値が成り立つ。</p>
                <p>(1)</p>
                <BlockMath math="\neg\forall x\, \varphi \ \text{と}\ \exists x\, \neg\varphi" />
                <p>(2) <InlineMath math="y" /> が <InlineMath math="\varphi" /> に現れないとき</p>
                <BlockMath math="\forall x\, \varphi \ \text{と}\ \forall y\, \varphi[y/x]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\exists x\, \neg\varphi" /> は <InlineMath math="\neg\forall x\, \neg\neg\varphi" /> の略記であり、<InlineMath math="\neg\neg\varphi" /> と <InlineMath math="\varphi" /> は常に充足が一致する。</p>
                <p>(2) <InlineMath math="y" /> は <InlineMath math="\varphi" /> に現れないので代入可能である。代入の補題により、<InlineMath math="\varphi[y/x]" /> が <InlineMath math="s(y \mapsto a)" /> で充足されることは、<InlineMath math="\varphi" /> が <InlineMath math="s(y \mapsto a)(x \mapsto a)" /> で充足されることと同値である。<InlineMath math="y" /> は <InlineMath math="\varphi" /> に現れないので、一致の補題により、これは <InlineMath math="s(x \mapsto a)" /> での充足と同値である。両辺ですべての <InlineMath math="a" /> にわたって条件をとればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この (2) が、§2.3 で述べた「束縛変数の名前は付け替えてよい」という事実の正確な形です。</p>

            <ContentBox type="remark" title="妥当性は判定できるか">
                <p>命題論理のトートロジーは、真理表で必ず有限の手順で判定できました。述語論理では、構造が無限に多く、無限の対象領域もあるので、すべてを調べることはできません。実際、述語論理の妥当式かどうかを判定するアルゴリズムは存在しないことが、1936年にチャーチとチューリングによって示されました（決定問題の否定的解決）。ただし、妥当式を順に列挙することはできます。それを保証するのが Chapter 5 の完全性定理です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての構造と割り当てで充足される論理式が妥当式である。</li>
                    <li><InlineMath math="T \models \sigma" /> は、<InlineMath math="T \cup \{\neg\sigma\}" /> がモデルをもたないことと同値である。</li>
                    <li>帰結しないことは、反例の構造を一つ作れば示せる。</li>
                    <li>量化子と等号の基本的な図式は妥当であり、次章の公理になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
