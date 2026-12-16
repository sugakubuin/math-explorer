import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InferenceRulesAndFormalProofs() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">真理表は命題論理の真偽を完全に判定しますが、数学の証明は真理表を並べて行うものではありません。仮定と公理から出発し、決まった規則で結論を導きます。本節では、この「記号の操作としての証明」を定義し、その基本的な性質を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">推論規則と形式的証明</h2>
            <p className="leading-relaxed">体系を調べやすくするために、記号と規則はできるだけ少なくします。Theorem 1.2-2 の後で述べたように結合子は絞り込めるので、本節以降の証明体系では <InlineMath math="\neg" /> と <InlineMath math="\to" /> だけを基本の記号とし、他の結合子は次の略記とみなします。</p>
            <BlockMath math="\begin{aligned} \varphi \lor \psi &:= \neg\varphi \to \psi, \\ \varphi \land \psi &:= \neg(\varphi \to \neg\psi), \\ \varphi \leftrightarrow \psi &:= (\varphi \to \psi) \land (\psi \to \varphi) \end{aligned}" />
            <p className="leading-relaxed">どの略記も、Definition 1.1-3 の真理値と一致します。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (ヒルベルト流の公理体系)">
                <p>任意の論理式 <InlineMath math="\varphi, \psi, \chi" /> に対する次の形の論理式を<b>公理（axiom）</b>とする。</p>
                <p>(H1)</p>
                <BlockMath math="\varphi \to (\psi \to \varphi)" />
                <p>(H2)</p>
                <BlockMath math="\begin{aligned} &(\varphi \to (\psi \to \chi)) \\ &\quad \to ((\varphi \to \psi) \to (\varphi \to \chi)) \end{aligned}" />
                <p>(H3)</p>
                <BlockMath math="(\neg\varphi \to \neg\psi) \to (\psi \to \varphi)" />
                <p><b>推論規則（rule of inference）</b>は、<InlineMath math="\varphi" /> と <InlineMath math="\varphi \to \psi" /> から <InlineMath math="\psi" /> を得る<b>モーダス・ポネンス（modus ponens、前件肯定、分離規則、MP）</b>だけとする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (公理図式の例)">
                <p>(H1) は一つの論理式ではなく、無限個の公理をまとめた<b>公理図式（axiom schema）</b>である。たとえば <InlineMath math="p \to (q \to p)" /> も、<InlineMath math="\neg r \to ((p \to q) \to \neg r)" /> も (H1) の具体例である。</p>
            </ContentBox>
            <p className="leading-relaxed">公理と規則が決まると、「証明」とは何かを有限の記号列として定義できます。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (形式的証明と証明可能性)">
                <p><InlineMath math="\Gamma" /> を論理式の集合とする。有限列 <InlineMath math="\alpha_1, \dots, \alpha_n" /> の各 <InlineMath math="\alpha_i" /> が、公理であるか、<InlineMath math="\Gamma" /> の要素であるか、それより前の2つの項から MP で得られるとき、この列を <InlineMath math="\Gamma" /> からの <InlineMath math="\alpha_n" /> の<b>形式的証明（formal proof、導出）</b>と呼ぶ。</p>
                <p><InlineMath math="\varphi" /> の形式的証明が存在するとき、<InlineMath math="\varphi" /> は <InlineMath math="\Gamma" /> から<b>証明可能（provable）</b>であるといい、<InlineMath math="\Gamma \vdash \varphi" /> と書く。<InlineMath math="\Gamma" /> が空のときは <InlineMath math="\vdash \varphi" /> と書き、<InlineMath math="\varphi" /> を<b>定理（theorem）</b>と呼ぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (同一律の形式的証明)">
                <p><InlineMath math="\varphi \to \varphi" /> は次の5行で証明できる。<InlineMath math="\theta = \varphi \to \varphi" /> とおく。</p>
                <p>(1) <InlineMath math="\varphi \to (\theta \to \varphi)" />　（H1）</p>
                <p>(2) <InlineMath math="(\varphi \to (\theta \to \varphi)) \to ((\varphi \to \theta) \to (\varphi \to \varphi))" />　（H2）</p>
                <p>(3) <InlineMath math="(\varphi \to \theta) \to (\varphi \to \varphi)" />　（1, 2 に MP）</p>
                <p>(4) <InlineMath math="\varphi \to (\varphi \to \varphi)" />　（H1、これは <InlineMath math="\varphi \to \theta" /> である）</p>
                <p>(5) <InlineMath math="\varphi \to \varphi" />　（4, 3 に MP）</p>
            </ContentBox>
            <p className="leading-relaxed">定義から、証明に使う仮定は常に有限個です。また <InlineMath math="\Gamma \subseteq \Delta" /> で <InlineMath math="\Gamma \vdash \varphi" /> ならば <InlineMath math="\Delta \vdash \varphi" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">演繹定理と基本的な導出</h2>
            <p className="leading-relaxed">上の例が示すように、公理から直接証明を書くのは手間がかかります。数学で普段行う「<InlineMath math="\varphi" /> を仮定して <InlineMath math="\psi" /> を示す」という方法を使えるようにするのが、次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (演繹定理)">
                <p>論理式の集合 <InlineMath math="\Gamma" /> と論理式 <InlineMath math="\varphi, \psi" /> に対して、次の2条件は同値である。</p>
                <BlockMath math="\Gamma \cup \{\varphi\} \vdash \psi" />
                <BlockMath math="\Gamma \vdash \varphi \to \psi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第2の条件を仮定する。<InlineMath math="\Gamma \cup \{\varphi\}" /> から <InlineMath math="\varphi \to \psi" /> と <InlineMath math="\varphi" /> が得られるので、MP により <InlineMath math="\psi" /> が得られる。</p>
                <p>第1の条件を仮定し、<InlineMath math="\alpha_1, \dots, \alpha_n = \psi" /> をその形式的証明とする。各 <InlineMath math="i" /> について <InlineMath math="\Gamma \vdash \varphi \to \alpha_i" /> を <InlineMath math="i" /> に関する帰納法で示す。</p>
                <p>(a) <InlineMath math="\alpha_i" /> が公理か <InlineMath math="\Gamma" /> の要素の場合。<InlineMath math="\alpha_i" /> と (H1) の <InlineMath math="\alpha_i \to (\varphi \to \alpha_i)" /> に MP を使う。</p>
                <p>(b) <InlineMath math="\alpha_i = \varphi" /> の場合。Example 1.3-2 より <InlineMath math="\vdash \varphi \to \varphi" /> である。</p>
                <p>(c) <InlineMath math="\alpha_i" /> が <InlineMath math="\alpha_j" /> と <InlineMath math="\alpha_k = \alpha_j \to \alpha_i" /> から MP で得られた場合。帰納法の仮定から <InlineMath math="\Gamma \vdash \varphi \to \alpha_j" /> と <InlineMath math="\Gamma \vdash \varphi \to (\alpha_j \to \alpha_i)" /> である。(H2) と MP を2回使うと <InlineMath math="\Gamma \vdash \varphi \to \alpha_i" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-3 (三段論法)">
                <p><InlineMath math="\{\varphi \to \psi,\ \psi \to \chi,\ \varphi\}" /> からは MP を2回使って <InlineMath math="\chi" /> が得られる。演繹定理（えんえきていり）により、次がわかる。</p>
                <BlockMath math="\{\varphi \to \psi,\ \psi \to \chi\} \vdash \varphi \to \chi" />
            </ContentBox>
            <p className="leading-relaxed">否定に関する基本的な推論は、(H3) から導かれます。次の3つは、完全性定理の証明の土台になります。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (否定に関する導出)">
                <p>任意の論理式 <InlineMath math="\varphi, \psi" /> に対して、次が成り立つ。</p>
                <p>(1) 爆発律</p>
                <BlockMath math="\{\neg\varphi\} \vdash \varphi \to \psi" />
                <p>(2) 二重否定の除去</p>
                <BlockMath math="\{\neg\neg\varphi\} \vdash \varphi" />
                <p>(3) 二重否定の導入</p>
                <BlockMath math="\{\varphi\} \vdash \neg\neg\varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\neg\varphi" /> と (H1) から <InlineMath math="\neg\psi \to \neg\varphi" /> を得る。(H3) の <InlineMath math="(\neg\psi \to \neg\varphi) \to (\varphi \to \psi)" /> と MP により <InlineMath math="\varphi \to \psi" /> を得る。</p>
                <p>(2) <InlineMath math="\theta" /> を公理の一つとする。(1) を <InlineMath math="\neg\varphi" /> に適用すると、<InlineMath math="\{\neg\neg\varphi\} \vdash \neg\varphi \to \neg\theta" /> である。(H3) により <InlineMath math="\theta \to \varphi" /> が得られ、<InlineMath math="\theta" /> は公理なので <InlineMath math="\varphi" /> が得られる。</p>
                <p>(3) (2) と演繹定理から <InlineMath math="\vdash \neg\neg\neg\varphi \to \neg\varphi" /> である。(H3) の <InlineMath math="(\neg\neg\neg\varphi \to \neg\varphi) \to (\varphi \to \neg\neg\varphi)" /> に MP を使うと <InlineMath math="\vdash \varphi \to \neg\neg\varphi" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(1) は、矛盾する2つの式 <InlineMath math="\varphi" /> と <InlineMath math="\neg\varphi" /> があれば、どんな式でも証明できることを意味します。</p>

            <ContentBox type="remark" title="証明体系はほかにもある">
                <p>公理を多くして規則を MP だけにする方式は、ヒルベルト流と呼ばれます。体系の性質を数学的に調べるには便利ですが、実際に証明を書くには不向きです。数学の普段の推論に近い体系として、Chapter 4 では自然演繹を扱います。どの公理を選ぶかには任意性があり、大切なのは証明できる論理式の全体が望みどおりになることです。次節でそれを確かめます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヒルベルト流の体系は、公理図式 (H1)〜(H3) と推論規則 MP からなる。</li>
                    <li><InlineMath math="\Gamma \vdash \varphi" /> は、<InlineMath math="\Gamma" /> からの有限の形式的証明が存在することを意味する。</li>
                    <li>演繹定理により、<InlineMath math="\Gamma \cup \{\varphi\} \vdash \psi" /> と <InlineMath math="\Gamma \vdash \varphi \to \psi" /> は同値である。</li>
                    <li>爆発律と二重否定の法則は、(H1)〜(H3) から導ける。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
