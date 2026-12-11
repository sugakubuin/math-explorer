import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function MaximalIdeals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                素イデアルが剰余環として整域を与えるのに対し、剰余環として体を与えるのが極大イデアルです。この節では極大イデアルを定義し、剰余環が体になることとの同値性を証明します。その結果、極大イデアルは素イデアルであることが分かります。以下、環は可換とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極大イデアルの定義</h2>

            <p className="leading-relaxed">
                真のイデアルの中で、包含関係について極大なものを考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (極大イデアル)">
                <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="M" /> が次を満たすとき、<InlineMath math="M" /> を<b>極大イデアル</b>（maximal ideal）という。</p>
                <p className="mt-2">(1) <InlineMath math="M \neq R" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="M \subset J \subset R" /> となるイデアル <InlineMath math="J" /> は <InlineMath math="J = M" /> または <InlineMath math="J = R" /> に限る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (極大イデアルとそうでない例)">
                <p><InlineMath math="\mathbb{Z}" /> で <InlineMath math="p\mathbb{Z} \subset n\mathbb{Z}" /> は <InlineMath math="n \mid p" /> を意味するので、素数 <InlineMath math="p" /> について <InlineMath math="n = \pm 1" /> または <InlineMath math="n = \pm p" /> である。よって <InlineMath math="p\mathbb{Z}" /> は極大イデアルである。<InlineMath math="(0) \subsetneq 2\mathbb{Z} \subsetneq \mathbb{Z}" /> なので <InlineMath math="(0)" /> は極大でない。</p>
                <p className="mt-2"><InlineMath math="\mathbb{Z}[x]" /> では <InlineMath math="(x) \subsetneq (2, x) \subsetneq \mathbb{Z}[x]" /> である（<InlineMath math="2 \notin (x)" />、<InlineMath math="1 \notin (2, x)" />）。よって <InlineMath math="(x)" /> は極大イデアルでない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                極大イデアルは、剰余環が体であることで特徴づけられます。体のイデアルは自明なものしかないこと（Example 2.1-3）と、対応定理を組み合わせても示せますが、ここでは逆元を直接構成します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (極大イデアルと体)">
                <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="M" /> について、<InlineMath math="M" /> が極大イデアルであることと、<InlineMath math="R/M" /> が体であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> が極大イデアルであるとする。<InlineMath math="M \neq R" /> より <InlineMath math="R/M" /> は零環でない。<InlineMath math="\bar{a} \neq \bar{0}" />、すなわち <InlineMath math="a \notin M" /> とする。イデアル <InlineMath math="M + (a)" /> は <InlineMath math="M" /> を真に含むので、極大性より <InlineMath math="M + (a) = R" /> である。よって <InlineMath math="1 = m + ab" />（<InlineMath math="m \in M" />、<InlineMath math="b \in R" />）と書け、<InlineMath math="\bar{a}\bar{b} = \bar{1}" /> となる。したがって <InlineMath math="R/M" /> は体である。</p>
                <p className="mt-2">逆に <InlineMath math="R/M" /> が体であるとする。<InlineMath math="\bar{1} \neq \bar{0}" /> より <InlineMath math="M \neq R" /> である。<InlineMath math="M \subsetneq J" /> となるイデアル <InlineMath math="J" /> をとり、<InlineMath math="a \in J \setminus M" /> とする。<InlineMath math="\bar{a} \neq \bar{0}" /> なので <InlineMath math="\bar{a}\bar{b} = \bar{1}" /> となる <InlineMath math="b" /> があり、<InlineMath math="1 - ab \in M \subset J" /> である。<InlineMath math="ab \in J" /> なので <InlineMath math="1 \in J" />、すなわち <InlineMath math="J = R" /> である。よって <InlineMath math="M" /> は極大イデアルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                剰余環を計算することで、極大イデアルであることを確かめられます。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (剰余環による判定)">
                <p>Example 2.5-3 より <InlineMath math="\mathbb{Z}[x]/(2, x) \cong \mathbb{Z}/2\mathbb{Z}" /> は体なので、<InlineMath math="(2, x)" /> は <InlineMath math="\mathbb{Z}[x]" /> の極大イデアルである。Example 2.4-3 より <InlineMath math="\mathbb{R}[x]/(x^2 + 1) \cong \mathbb{C}" /> は体なので、<InlineMath math="(x^2 + 1)" /> は <InlineMath math="\mathbb{R}[x]" /> の極大イデアルである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極大イデアルと素イデアル</h2>

            <p className="leading-relaxed">
                体は整域なので、2 つの定理を組み合わせると直ちに次が従います。
            </p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (極大イデアルは素イデアル)">
                <p>可換環の極大イデアルは素イデアルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> が極大イデアルなら、Theorem 3.2-1 より <InlineMath math="R/M" /> は体であり、体は整域である（Proposition 1.4-3）。Theorem 3.1-1 より <InlineMath math="M" /> は素イデアルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                逆は一般には成り立ちません。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (素イデアルだが極大でない例)">
                <p><InlineMath math="\mathbb{Z}[x]" /> の <InlineMath math="(x)" /> は、<InlineMath math="\mathbb{Z}[x]/(x) \cong \mathbb{Z}" /> が整域なので素イデアルである（Example 3.1-2）。しかし <InlineMath math="\mathbb{Z}" /> は体でないので、<InlineMath math="(x)" /> は極大イデアルでない。これは Example 3.2-1 の包含 <InlineMath math="(x) \subsetneq (2, x)" /> と整合する。同様に <InlineMath math="\mathbb{Z}" /> の <InlineMath math="(0)" /> も素イデアルだが極大でない。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<><InlineMath math="\mathbb{Z}[x]" /> のイデアルの包含関係。<InlineMath math="(x)" /> は素イデアルだが極大でなく、<InlineMath math="(2,x)" /> は極大イデアルである。</>}>
                <Fig3_2_1 />
            </Figure>

            <p className="leading-relaxed">
                ただし、有限環では素イデアルと極大イデアルの区別はなくなります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (有限環の素イデアル)">
                <p>有限可換環では、素イデアルと極大イデアルは一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極大イデアルが素イデアルであることは Corollary 3.2-1 で示した。<InlineMath math="P" /> を有限可換環 <InlineMath math="R" /> の素イデアルとすると、<InlineMath math="R/P" /> は有限整域であり、Theorem 1.4-1 より体である。Theorem 3.2-1 より <InlineMath math="P" /> は極大イデアルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                無限環で極大イデアルを見つける典型的な方法は、体への全射準同型を作ることです。関数環で試してみます。
            </p>

            <ContentBox type="example" title={<span>Example 3.2-4 (<InlineMath math="C([0, 1])" /> の極大イデアル)</span>}>
                <p><InlineMath math="c \in [0, 1]" /> を固定し、代入写像 <InlineMath math="\mathrm{ev}_c : C([0, 1]) \to \mathbb{R}" />、<InlineMath math="f \mapsto f(c)" /> を考える。これは環準同型で、定数関数の像を見れば全射である。第一同型定理より</p>
                <BlockMath math="C([0, 1])/M_c \cong \mathbb{R}, \quad M_c = \{f \mid f(c) = 0\}" />
                <p>であり、<InlineMath math="\mathbb{R}" /> は体なので <InlineMath math="M_c" /> は極大イデアルである。実は <InlineMath math="C([0, 1])" /> の極大イデアルはすべてこの形であることが、<InlineMath math="[0, 1]" /> のコンパクト性を使って示せる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                多項式環の極大イデアルについても、同様の記述が知られています。
            </p>

            <ContentBox type="remark" title="極大イデアルと点">
                <p>Example 3.2-4 では、極大イデアル <InlineMath math="M_c" /> と点 <InlineMath math="c" /> が対応していました。同様に、<InlineMath math="(a_1, \ldots, a_n) \in \mathbb{C}^n" /> について <InlineMath math="(x_1 - a_1, \ldots, x_n - a_n)" /> は <InlineMath math="\mathbb{C}[x_1, \ldots, x_n]" /> の極大イデアルであり、逆に極大イデアルはすべてこの形です。これはヒルベルトの零点定理の一形態で、可換環論で証明されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>真のイデアルで包含について極大なものを極大イデアルという。</li>
                    <li><InlineMath math="M" /> が極大イデアルであることと、<InlineMath math="R/M" /> が体であることは同値である。</li>
                    <li>極大イデアルは素イデアルであるが、逆は成り立たない（<InlineMath math="\mathbb{Z}[x]" /> の <InlineMath math="(x)" />）。</li>
                    <li>有限可換環では素イデアルと極大イデアルは一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
