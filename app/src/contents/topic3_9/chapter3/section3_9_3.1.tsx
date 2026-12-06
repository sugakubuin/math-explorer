import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimeIdeals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                素数 <InlineMath math="p" /> は「<InlineMath math="p \mid ab" /> ならば <InlineMath math="p \mid a" /> または <InlineMath math="p \mid b" />」という性質をもちます。これをイデアル <InlineMath math="p\mathbb{Z}" /> の性質として述べ直したものが素イデアルです。この節では素イデアルを定義し、剰余環が整域になることとの同値性を示します。以下、環は可換とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素イデアルの定義</h2>

            <p className="leading-relaxed">
                素数の性質「<InlineMath math="ab" /> が <InlineMath math="p" /> の倍数なら、<InlineMath math="a" /> か <InlineMath math="b" /> が <InlineMath math="p" /> の倍数」を、倍数全体のイデアルについての条件に書き換えます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (素イデアル)">
                <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="P" /> が次を満たすとき、<InlineMath math="P" /> を<b>素イデアル</b>（prime ideal）という。</p>
                <p className="mt-2">(1) <InlineMath math="P \neq R" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="ab \in P" /> ならば <InlineMath math="a \in P" /> または <InlineMath math="b \in P" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.1-1 (<InlineMath math="\mathbb{Z}" /> の素イデアル)</span>}>
                <p>素数 <InlineMath math="p" /> について、<InlineMath math="ab \in p\mathbb{Z}" /> は <InlineMath math="p \mid ab" /> を意味し、素数の性質から <InlineMath math="p \mid a" /> または <InlineMath math="p \mid b" /> なので、<InlineMath math="p\mathbb{Z}" /> は素イデアルである。また <InlineMath math="\mathbb{Z}" /> は整域なので、<InlineMath math="ab = 0" /> から <InlineMath math="a = 0" /> または <InlineMath math="b = 0" /> となり、<InlineMath math="(0)" /> も素イデアルである。</p>
                <p className="mt-2">一方、<InlineMath math="2 \cdot 3 = 6 \in 6\mathbb{Z}" /> だが <InlineMath math="2, 3 \notin 6\mathbb{Z}" /> なので、<InlineMath math="6\mathbb{Z}" /> は素イデアルでない。<InlineMath math="\mathbb{Z}" /> の素イデアルは <InlineMath math="(0)" /> と <InlineMath math="p\mathbb{Z}" />（<InlineMath math="p" /> は素数）に限る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                素イデアルの条件は、剰余環の言葉で簡潔に言い換えられます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (素イデアルと整域)">
                <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="P" /> について、<InlineMath math="P" /> が素イデアルであることと、<InlineMath math="R/P" /> が整域であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P \neq R" /> は <InlineMath math="R/P" /> が零環でないこと、すなわち <InlineMath math="\bar{1} \neq \bar{0}" /> と同値である（Proposition 2.3-2）。また <InlineMath math="\bar{a} = \bar{0}" /> は <InlineMath math="a \in P" /> と同値なので、</p>
                <BlockMath math="\bar{a}\bar{b} = \bar{0} \implies \bar{a} = \bar{0} \ \text{または}\ \bar{b} = \bar{0}" />
                <p>は「<InlineMath math="ab \in P" /> ならば <InlineMath math="a \in P" /> または <InlineMath math="b \in P" />」と同値である。<InlineMath math="R/P" /> は可換環なので、2 つの条件を合わせると結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理を使うと、剰余環を計算することで素イデアルかどうかを判定できます。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-2 (<InlineMath math="\mathbb{Z}[x]" /> の <InlineMath math="(x)" /> と <InlineMath math="(x^2)" />)</span>}>
                <p>Example 2.4-4 より <InlineMath math="\mathbb{Z}[x]/(x) \cong \mathbb{Z}" /> は整域なので、<InlineMath math="(x)" /> は素イデアルである。一方、<InlineMath math="\mathbb{Z}[x]/(x^2)" /> では <InlineMath math="\bar{x} \neq \bar{0}" />（<InlineMath math="x" /> は <InlineMath math="x^2" /> の倍数でない）だが <InlineMath math="\bar{x}^2 = \bar{0}" /> なので、整域でない。よって <InlineMath math="(x^2)" /> は素イデアルでない。直接には <InlineMath math="x \cdot x \in (x^2)" />、<InlineMath math="x \notin (x^2)" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素イデアルと準同型</h2>

            <p className="leading-relaxed">
                素イデアルは準同型による逆像で保たれます。これは素イデアルが扱いやすい理由の 1 つです。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (素イデアルの逆像)">
                <p>可換環の準同型 <InlineMath math="f : R \to S" /> と <InlineMath math="S" /> の素イデアル <InlineMath math="Q" /> について、<InlineMath math="f^{-1}(Q)" /> は <InlineMath math="R" /> の素イデアルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f^{-1}(Q)" /> がイデアルであることは、<InlineMath math="f(a - b) = f(a) - f(b)" />、<InlineMath math="f(ra) = f(r)f(a)" /> から分かる。<InlineMath math="f(1) = 1 \notin Q" /> なので <InlineMath math="1 \notin f^{-1}(Q)" /> であり、<InlineMath math="f^{-1}(Q) \neq R" /> である。<InlineMath math="ab \in f^{-1}(Q)" /> なら <InlineMath math="f(a)f(b) = f(ab) \in Q" /> なので、<InlineMath math="f(a) \in Q" /> または <InlineMath math="f(b) \in Q" />、すなわち <InlineMath math="a \in f^{-1}(Q)" /> または <InlineMath math="b \in f^{-1}(Q)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                部分環への包含写像に適用すると、素イデアルと部分環の共通部分は素イデアルになります。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-3 (<InlineMath math="(1 + i) \cap \mathbb{Z}" />)</span>}>
                <p><InlineMath math="\mathbb{Z}[i]/(1 + i)" /> では <InlineMath math="i \equiv -1" /> より各元が整数の像になり、<InlineMath math="2 = (1 + i)(1 - i)" /> が <InlineMath math="0" /> になるので、高々 2 個の元 <InlineMath math="\bar{0}, \bar{1}" /> からなる。<InlineMath math="1 \in (1 + i)" /> なら <InlineMath math="1 = (1 + i)(a + bi)" /> で、絶対値の 2 乗をとると <InlineMath math="1 = 2(a^2 + b^2)" /> となり矛盾するので、<InlineMath math="\mathbb{Z}[i]/(1 + i) \cong \mathbb{Z}/2\mathbb{Z}" /> は体、特に整域であり、<InlineMath math="(1 + i)" /> は素イデアルである。包含 <InlineMath math="\iota : \mathbb{Z} \to \mathbb{Z}[i]" /> による逆像 <InlineMath math="(1 + i) \cap \mathbb{Z}" /> は <InlineMath math="2" /> を含む真のイデアルなので <InlineMath math="2\mathbb{Z}" /> であり、確かに素イデアルである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                剰余環の素イデアルは、対応定理を通じてもとの環の素イデアルと対応します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (剰余環の素イデアル)">
                <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="I" /> について、対応定理（Theorem 2.6-1）の全単射 <InlineMath math="J \mapsto J/I" /> により、<InlineMath math="I" /> を含む <InlineMath math="R" /> の素イデアルと、<InlineMath math="R/I" /> の素イデアルが 1 対 1 に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J \supset I" /> をイデアルとする。第三同型定理（Theorem 2.5-2）より</p>
                <BlockMath math="(R/I)/(J/I) \cong R/J" />
                <p>である。Theorem 3.1-1 より、<InlineMath math="J/I" /> が素イデアルであることは左辺が整域であることと同値であり、<InlineMath math="J" /> が素イデアルであることは右辺が整域であることと同値である。両者は同型なので、2 つの条件は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                剰余類環の素イデアルを、この命題を使って決定します。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-4 (<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の素イデアル)</span>}>
                <p><InlineMath math="12\mathbb{Z}" /> を含む <InlineMath math="\mathbb{Z}" /> の素イデアルは <InlineMath math="p\mathbb{Z}" />（<InlineMath math="p \mid 12" /> の素数）、すなわち <InlineMath math="2\mathbb{Z}" /> と <InlineMath math="3\mathbb{Z}" /> である（<InlineMath math="(0)" /> は <InlineMath math="12\mathbb{Z}" /> を含まない）。よって Proposition 3.1-2 より、<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の素イデアルは <InlineMath math="(\bar{2})" /> と <InlineMath math="(\bar{3})" /> の 2 つである。Example 2.6-1 の 6 個のイデアルのうち、<InlineMath math="(\bar{4})" /> や <InlineMath math="(\bar{0})" /> は素イデアルでない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                素イデアル全体を 1 つの空間とみなす考え方は、現代の代数幾何学の出発点です。
            </p>

            <ContentBox type="remark" title="素イデアルと空間">
                <p>可換環 <InlineMath math="R" /> の素イデアル全体の集合を <InlineMath math="R" /> のスペクトルといい、<InlineMath math="\mathrm{Spec}\, R" /> と書きます。たとえば <InlineMath math="\mathrm{Spec}\, \mathbb{Z}" /> は <InlineMath math="(0)" /> と各素数 <InlineMath math="(p)" /> からなり、素数を「点」とみなす空間と考えられます。Proposition 3.1-1 は、環準同型 <InlineMath math="R \to S" /> が逆向きの写像 <InlineMath math="\mathrm{Spec}\, S \to \mathrm{Spec}\, R" /> を与えることを意味します。この見方は 4-13 代数幾何I で展開されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>素イデアルは <InlineMath math="P \neq R" /> で、<InlineMath math="ab \in P" /> なら <InlineMath math="a \in P" /> または <InlineMath math="b \in P" /> となるイデアルである。</li>
                    <li><InlineMath math="P" /> が素イデアルであることと、<InlineMath math="R/P" /> が整域であることは同値である。</li>
                    <li>環準同型による素イデアルの逆像は素イデアルである。</li>
                    <li><InlineMath math="R/I" /> の素イデアルは、<InlineMath math="I" /> を含む <InlineMath math="R" /> の素イデアルと 1 対 1 に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
