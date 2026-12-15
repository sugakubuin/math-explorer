import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421q } from '../figures/Figures';

export default function ElementarySubstructures() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">構造の間の写像としては、同型のほかに「部分構造」が自然に現れます。しかし、部分構造は元の構造と全く異なる性質をもつことがあります。整数の加法群の中の偶数全体は、群としては同じ形ですが、有理数の順序の中の整数は稠密ではありません。</p>

            <p className="leading-relaxed">そこで、部分構造であって、一階の性質まで一致するものに注目します。この概念は、大きな構造の研究を小さな構造に移す道具になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">初等同値と初等部分構造</h2>

            <p className="leading-relaxed">まず、文のレベルで一致することと、元を指定した性質まで一致することを区別します。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (初等同値と初等部分構造)">
                <p><InlineMath math="\mathcal{L}" /> 構造 <InlineMath math="\mathcal{M}, \mathcal{N}" /> が同じ文を満たすとき、<b>初等同値</b>（elementarily equivalent）といい、<InlineMath math="\mathcal{M} \equiv \mathcal{N}" /> と書く。<InlineMath math="\mathcal{M}" /> が <InlineMath math="\mathcal{N}" /> の部分構造で、すべての論理式 <InlineMath math="\varphi(\bar{x})" /> と <InlineMath math="\bar{a} \in M^n" /> について次が成り立つとき、<InlineMath math="\mathcal{M}" /> を <InlineMath math="\mathcal{N}" /> の<b>初等部分構造</b>（elementary substructure）といい、<InlineMath math="\mathcal{M} \preceq \mathcal{N}" /> と書く。</p>
                <BlockMath math="\mathcal{M} \models \varphi(\bar{a}) \iff \mathcal{N} \models \varphi(\bar{a})" />
                <p className="mt-2">このとき <InlineMath math="\mathcal{N}" /> を <InlineMath math="\mathcal{M}" /> の<b>初等拡大</b>（elementary extension）という。同じ条件をみたす写像 <InlineMath math="h : M \to N" /> を<b>初等埋め込み</b>（elementary embedding）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (初等でない部分構造)">
                <p>順序だけの言語で、<InlineMath math="\mathbb{N} \setminus \{ 0 \}" /> は <InlineMath math="\mathbb{N}" /> の部分構造で、両者は同型なので初等同値である。しかし <InlineMath math="\varphi(x) = \forall y \, (x \leq y)" /> は、元 <InlineMath math="1" /> について部分構造では真、<InlineMath math="\mathbb{N}" /> では偽である。よって初等部分構造ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">定義は、すべての論理式を調べることを要求します。量化記号の部分だけを確かめれば十分である、というのが次の判定法です。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (タルスキ＝ヴォートの判定法)">
                <p><InlineMath math="\mathcal{M}" /> を <InlineMath math="\mathcal{N}" /> の部分構造とする。<InlineMath math="\mathcal{M} \preceq \mathcal{N}" /> であることは、次の条件と同値である。任意の論理式 <InlineMath math="\varphi(x, \bar{y})" /> と <InlineMath math="\bar{a} \in M^n" /> について、<InlineMath math="\mathcal{N} \models \exists x \, \varphi(x, \bar{a})" /> ならば、ある <InlineMath math="b \in M" /> で <InlineMath math="\mathcal{N} \models \varphi(b, \bar{a})" /> となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は、<InlineMath math="\mathcal{M} \preceq \mathcal{N}" /> なら <InlineMath math="\mathcal{M} \models \exists x \, \varphi(x, \bar{a})" /> となり、<InlineMath math="\mathcal{M}" /> の証人が <InlineMath math="\mathcal{N}" /> でも証人になることによる。</p>
                <p className="mt-2">十分性を式の構造の帰納法で示す。原子式は部分構造の性質による。結合子は帰納法の仮定から明らかである。<InlineMath math="\exists x \, \psi(x, \bar{y})" /> について、<InlineMath math="\mathcal{M}" /> で真なら、証人は帰納法の仮定により <InlineMath math="\mathcal{N}" /> でも証人である。<InlineMath math="\mathcal{N}" /> で真なら、条件により <InlineMath math="M" /> の中に <InlineMath math="\mathcal{N}" /> の証人 <InlineMath math="b" /> があり、帰納法の仮定により <InlineMath math="\mathcal{M} \models \psi(b, \bar{a})" /> である。<InlineMath math="\forall" /> は <InlineMath math="\neg \exists \neg" /> で表せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">判定法を使って、身近な部分構造が初等的であることを確かめます。</p>

            <ContentBox type="example" title="Example 4.2-2 (有理数と実数)">
                <p>順序の言語で <InlineMath math="\mathbb{Q} \preceq \mathbb{R}" /> である。<InlineMath math="\mathbb{R}" /> で <InlineMath math="\bar{a} \in \mathbb{Q}^n" /> に対する証人 <InlineMath math="b" /> があると、<InlineMath math="\bar{a}" /> を固定して <InlineMath math="b" /> と同じ大小関係にある有理数 <InlineMath math="b'" /> がとれる。<InlineMath math="\bar{a}" /> を固定して <InlineMath math="b" /> を <InlineMath math="b'" /> に送る <InlineMath math="\mathbb{R}" /> の順序同型を作れるので、<InlineMath math="b'" /> も証人である。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<><InlineMath math="\mathbb{Q}" /> と <InlineMath math="\mathbb{R}" /> の順序。<InlineMath math="\mathbb{R}" /> の証人は、同じ位置関係にある有理数に置き換えられる</>}>
                <Fig421q />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">図式と初等鎖</h2>

            <p className="leading-relaxed">初等拡大を作る方法を用意します。<InlineMath math="M" /> の元をすべて定数にするのが要点です。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (初等図式)">
                <p><InlineMath math="\mathcal{M}" /> の各元 <InlineMath math="a" /> に定数記号 <InlineMath math="c_a" /> を追加した言語で、<InlineMath math="\mathcal{M}" /> で真な文の全体を <InlineMath math="\mathcal{M}" /> の<b>初等図式</b>（elementary diagram）といい、<InlineMath math="\mathrm{Th}(\mathcal{M}, M)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (図式のモデル)">
                <p><InlineMath math="\mathrm{Th}(\mathcal{M}, M)" /> のモデル <InlineMath math="\mathcal{N}" /> では、<InlineMath math="a \mapsto c_a^{\mathcal{N}}" /> が初等埋め込みになる。<InlineMath math="\mathcal{M} \models \varphi(\bar{a})" /> と <InlineMath math="\varphi(\bar{c})" /> が図式に入ることが同じだからである。よって初等拡大を作ることは、図式を含む理論のモデルを作ることである。</p>
            </ContentBox>

            <p className="leading-relaxed">部分構造の列の合併についても、初等性が保たれます。</p>

            <ContentBox type="definition" title="Definition 4.2-3 (初等鎖)">
                <p>順序数 <InlineMath math="\gamma" /> で番号づけた構造の列 <InlineMath math="(\mathcal{M}_i)_{i \lt \gamma}" /> が、<InlineMath math="i \lt j" /> なら <InlineMath math="\mathcal{M}_i \preceq \mathcal{M}_j" /> をみたすとき、<b>初等鎖</b>（elementary chain）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-4 (自然数の初等鎖)">
                <p>超実数体や PA の超準モデルは、コンパクト性を繰り返して、より大きい元を足す初等拡大の列を作れる。第1段で標準の構造をとり、各段で新しい元を足していく。</p>
            </ContentBox>

            <p className="leading-relaxed">図式を使うと、初等拡大を順に積み重ねた列が作れます。その合併の性質が次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (初等鎖の定理)">
                <p>初等鎖 <InlineMath math="(\mathcal{M}_i)_{i \lt \gamma}" /> の合併 <InlineMath math="\mathcal{M}" /> は、各 <InlineMath math="i" /> で <InlineMath math="\mathcal{M}_i \preceq \mathcal{M}" /> をみたす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>式の構造の帰納法で、すべての <InlineMath math="i" /> と <InlineMath math="\bar{a} \in M_i^n" /> について <InlineMath math="\mathcal{M}_i" /> と <InlineMath math="\mathcal{M}" /> の真偽が一致することを示す。原子式と結合子は明らかである。<InlineMath math="\exists x \, \psi" /> が <InlineMath math="\mathcal{M}_i" /> で真なら、帰納法の仮定により <InlineMath math="\mathcal{M}" /> でも真である。<InlineMath math="\mathcal{M}" /> で真なら、証人 <InlineMath math="b" /> はある <InlineMath math="M_j" />（<InlineMath math="j \gt i" /> としてよい）に属する。帰納法の仮定により <InlineMath math="\mathcal{M}_j \models \psi(b, \bar{a})" /> だから <InlineMath math="\mathcal{M}_j \models \exists x \, \psi(x, \bar{a})" /> で、<InlineMath math="\mathcal{M}_i \preceq \mathcal{M}_j" /> により <InlineMath math="\mathcal{M}_i" /> でも真である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の使いどころを、順序の鎖で確認します。</p>

            <ContentBox type="example" title="Example 4.2-5 (長さがオメガの鎖)">
                <p>各 <InlineMath math="\mathcal{M}_n" /> が端点のない稠密な順序で、<InlineMath math="\mathcal{M}_n \preceq \mathcal{M}_{n+1}" /> なら、合併も端点のない稠密な順序である。定理により、各 <InlineMath math="\mathcal{M}_n" /> の元についての性質はすべて合併でも保たれる。</p>
            </ContentBox>

            <p className="leading-relaxed">初等性の仮定が欠かせないことを、反例で述べておきます。</p>

            <ContentBox type="remark" title="初等性が崩れる鎖">
                <p><InlineMath math="\mathcal{M}_n \subseteq \mathcal{M}_{n+1}" /> というだけの鎖では、合併の性質は保たれません。たとえば、有限の順序の列を端に元を足して伸ばすと、各項には最大元がありますが、合併には最大元がありません。初等性を仮定することが本質的です。</p>
            </ContentBox>

            <p className="leading-relaxed">初等性は、この後の大きさの定理の基礎になります。</p>

            <p className="leading-relaxed">この節で学んだ判定法と初等鎖の定理は、この章の後半と第5章で何度も使います。大きいモデルを作るときは鎖を、小さいモデルを作るときは判定法を使う、というのが基本の型です。</p>

            <p className="leading-relaxed">特に、ある構造の性質を調べたいときに、同じ性質をもつ扱いやすい部分や拡大に取り替えられることが、初等性の大きな利点です。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>初等部分構造は、元を指定した一階の性質がすべて一致する部分構造である。</li>
                    <li>タルスキ＝ヴォートの判定法により、存在の証人が部分の中にとれることを確かめればよい。</li>
                    <li>初等鎖の合併は、各項の初等拡大である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
