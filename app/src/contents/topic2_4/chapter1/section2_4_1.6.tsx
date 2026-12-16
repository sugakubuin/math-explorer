import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AxiomaticSetTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ラッセルのパラドックスによって露呈した「素朴集合論の致命的な矛盾」を解消するため、ツェルメロ（Zermelo）やフレンケル（Fraenkel）らは、「どのような操作によってならば安全に新しい集合を作ってよいか」を厳格な公理として列挙しました。
                これが現在、数学の事実上の標準基礎をなしている<strong>ZF公理系（Zermelo-Fraenkel Axioms）</strong>です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ZF公理系の主要な公理</h2>

            <p>
                ZF公理系は、ゼロから順に「安全な集合」を構築していくためのマニュアルのようなものです。ここではその主要なものを直感的な言葉で紹介します（現代の数理論理学ではすべて厳密な一階述語論理の言語によって記述されます）。
            </p>

            <ContentBox type="axiom" title="Axiom 1.6-1 (外延の公理：Axiom of Extensionality)">
                <p>
                    「2つの集合が全く同じ要素（元）を持っているならば、それらは同一の集合である。」
                </p>
                <BlockMath math="\begin{aligned} &\forall A \forall B \bigl( \forall x (x \in A \iff x \in B) \\ &\qquad \implies A = B \bigr) \end{aligned}" />
            </ContentBox>

            <p>
                外延の公理は、集合が元によって決まることを保証します。集合にとって重要なのは「中身が何か」だけであり、どのような条件で集められたかや、元を並べる順序は関係ありません。次に、そもそも集合が1つも存在しなければ議論が始まらないので、最初の集合として空集合の存在を要請します。
            </p>

            <ContentBox type="axiom" title="Axiom 1.6-2 (空集合の公理：Axiom of Empty Set)">
                <p>
                    「元を持たない集合が存在する。」
                </p>
            </ContentBox>

            <p>
                この公理が、すべての集合の構成の出発点となる「最初の無（ゼロ）」、すなわち空集合 <InlineMath math="\emptyset" /> の存在を保証します。しかし、空集合だけでは新しい集合を作る手段がありません。そこで、すでにある集合から新しい集合を作る公理を順に導入します。まず、2つの集合を元とする集合を作る対の公理です。
            </p>

            <ContentBox type="axiom" title="Axiom 1.6-3 (対の公理：Axiom of Pairing)">
                <p>
                    「任意の2つの元 <InlineMath math="a, b" /> に対して、その両方のみを要素とする新しい集合 <InlineMath math="\{a, b\}" /> が存在する。」
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-1 (小さな集合の構成)">
                <p>空集合の公理により <InlineMath math="\emptyset" /> が存在する。対の公理を <InlineMath math="a = b = \emptyset" /> に適用すると <InlineMath math="\{\emptyset\}" /> が、<InlineMath math="a = \emptyset" />、<InlineMath math="b = \{\emptyset\}" /> に適用すると <InlineMath math="\{\emptyset, \{\emptyset\}\}" /> が存在する。外延の公理により、元の等しい集合は同一であるから、これらは一意に定まる。</p>
            </ContentBox>

            <p>
                対の公理で集められる元は2個までです。もっと多くの元を一度に集めるための操作が、次の和集合の公理です。
            </p>

            <ContentBox type="axiom" title="Axiom 1.6-4 (和集合の公理：Axiom of Union)">
                <p>
                    「任意の集合の族 <InlineMath math="\mathcal{F}" /> に対して、<InlineMath math="\mathcal{F}" /> のいずれかの元に属するもの全体を集めた集合が存在する。」
                </p>
                <p>この集合を</p>
                <BlockMath math="\bigcup_{X \in \mathcal{F}} X" />
                <p>と書き、<InlineMath math="\mathcal{F}" /> の和集合という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-2 (和集合の公理の適用)">
                <p><InlineMath math="\mathcal{F} = \{\{1, 2\}, \{2, 3\}\}" /> に和集合の公理を適用すると、<InlineMath math="\displaystyle \bigcup_{X \in \mathcal{F}} X = \{1, 2, 3\}" /> が存在する。</p>
            </ContentBox>

            <p>
                ここまでの公理は、小さな集合を組み合わせるものでした。次は、ある集合のすべての部分集合を1つの集合としてまとめる公理です。
            </p>

            <ContentBox type="axiom" title="Axiom 1.6-5 (べき集合の公理：Axiom of Power Set)">
                <p>
                    「どのような集合 <InlineMath math="A" /> に対しても、その<span className="font-bold">すべての部分集合</span>を集めた集合 <InlineMath math="\mathcal{P}(A)" /> が存在する。」
                </p>
            </ContentBox>

            <p>
                たとえば <InlineMath math="A = \mathbb{N}" /> にべき集合の公理を適用すると、実数全体と同じ濃度をもつ <InlineMath math="\mathcal{P}(\mathbb{N})" /> が、集合として安全に作れるようになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラドックスを防ぐ「分出公理」と「正則性公理」</h2>

            <p>
                ここからの2つの公理は、§1.5 で見たラッセルのパラドックスを避けるための要になります。まず、条件を満たす元を集める範囲を、すでにある集合の中に限定する分出公理です。
            </p>

            <ContentBox type="axiom" title="Axiom 1.6-6 (分出公理：Axiom of Separation / Specification)">
                <p>
                    「任意の集合 <InlineMath math="A" /> と、任意の条件（論理式） <InlineMath math="P(x)" /> が与えられたとき、<strong><InlineMath math="A" /> の元であって、かつ <InlineMath math="P(x)" /> を満たすもの全体の集合</strong>が存在する。」
                </p>
                <BlockMath math="\{ x \in A \mid P(x) \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-3 (分出公理の適用)">
                <p><InlineMath math="A = \mathbb{N}" /> に対して、条件 <InlineMath math="P(x)" /> を「<InlineMath math="x" /> は偶数」とすると、分出公理により <InlineMath math="\{x \in \mathbb{N} \mid x \text{ は偶数}\}" /> は集合である。一方、ラッセルの集合 <InlineMath math="\{x \mid x \notin x\}" /> は、切り出す元となる集合 <InlineMath math="A" /> を指定していないので、分出公理では集合として存在が保証されない。</p>
            </ContentBox>

            <p>
                分出公理は「無制限の内包公理」を制限したものです。<InlineMath math="A" /> という<strong>すでに存在が保証された集合（親集合）</strong>の中でのみ、性質による切り出しを許すことで、ラッセルの集合 <InlineMath math="R" /> や「すべての集合の集合 <InlineMath math="V" />」の形成を防ぎます。<InlineMath math="R" /> はどの親集合からも切り出せないからです。
            </p>

            <p>
                分出公理によって、「すべての集合の集合」のような巨大すぎる集まりは排除されました。さらに、自分自身を元とするような奇妙な集合も、次の公理で排除します。
            </p>

            <ContentBox type="axiom" title="Axiom 1.6-7 (正則性公理：Axiom of Regularity / Foundation)">
                <p>
                    「すべての空でない集合 <InlineMath math="A" /> は、自分自身と互いに素な要素を少なくとも1つ持つ。」
                </p>
            </ContentBox>

            <p>
                この公理の最大の効用は、「<InlineMath math="x \in x" />（自分が自分の要素になる）」や「<InlineMath math="\cdots \in x_3 \in x_2 \in x_1" />（所属関係が無限に下降する）」といった<strong>異常な状態を禁止する</strong>ことです。これにより、集合はすべて空集合を出発点とする階層的な入れ子として作られていることになります。その最も基本的な帰結を、命題として示しておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.6-1 (自分自身を元とする集合の非存在)">
                <p>正則性公理のもとで、任意の集合 <InlineMath math="x" /> に対して <InlineMath math="x \notin x" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>集合 <InlineMath math="\{x\}" /> は空でないから、正則性公理により、<InlineMath math="\{x\}" /> の元で <InlineMath math="\{x\}" /> と互いに素なものが存在する。<InlineMath math="\{x\}" /> の元は <InlineMath math="x" /> のみであるから、<InlineMath math="x \cap \{x\} = \emptyset" /> である。もし <InlineMath math="x \in x" /> ならば、<InlineMath math="x \in x \cap \{x\}" /> となり矛盾する。したがって <InlineMath math="x \notin x" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題の主張を、具体的な集合で確認しておきましょう。
            </p>

            <ContentBox type="example" title="Example 1.6-4 (正則性公理の帰結)">
                <p><InlineMath math="x \notin x" /> が常に成り立つので、ラッセルの集合 <InlineMath math="R = \{x \mid x \notin x\}" /> は、すべての集合を元とする集まりになる。このような集まりは集合ではない（Proposition 1.5-1）ため、正則性公理が成り立つ世界でもラッセルのパラドックスを避けるには分出公理による制限が必要である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限を扱う公理（無限公理と置換公理）</h2>

            <p>
                これまでの公理だけだと「有限個の要素を持つ集合」しか作れません。<InlineMath math="\mathbb{N}, \mathbb{Z}, \mathbb{R}" /> などを現代数学で扱うためには、「無限」を実体ある一つの一塊（実無限）として取り扱う公理が必要です。
            </p>

            <ContentBox type="axiom" title="Axiom 1.6-8 (無限公理：Axiom of Infinity)">
                <p>
                    「空集合を要素として含み、さらに <InlineMath math="x" /> が要素なら必ず <InlineMath math="x \cup \{x\}" /> も要素であるような、無限に続く集合が存在する。」
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-5 (無限公理の帰結)">
                <p>無限公理が保証する集合 <InlineMath math="I" /> は、<InlineMath math="\emptyset \in I" />、</p>
                <BlockMath math="\{\emptyset\} = \emptyset \cup \{\emptyset\} \in I" />
                <BlockMath math="\{\emptyset, \{\emptyset\}\} = \{\emptyset\} \cup \{\{\emptyset\}\} \in I" />
                <p className="mt-2">と続き、<InlineMath math="0 = \emptyset" />、<InlineMath math="1 = \{\emptyset\}" />、<InlineMath math="2 = \{\emptyset, \{\emptyset\}\}" /> のような列を元として含む。これが §4.5 で扱う自然数の集合論的な構成の出発点となる。</p>
            </ContentBox>

            <p>
                ここまでの公理で、有限集合や自然数全体のような無限集合を扱えるようになりました。最後に、写像による像を再び集合として認める、強力な置換公理を導入します。
            </p>

            <ContentBox type="axiom" title="Axiom 1.6-9 (置換公理：Axiom of Replacement)">
                <p>
                    「集合を関数（一意な対応）で写した先の『元であること』の集まりも、また集合となる。」
                </p>
            </ContentBox>

            <p>
                分出公理が集合から元を「取り除く」操作であるのに対し、置換公理は元を「張り替える」操作です。超限順序数のような巨大な無限を、再帰的な写像によって構築する際に必要となる、フレンケルによる追加の公理です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ZFC 公理系</h2>

            <p>
                ここまでに見てきた公理の全体が ZF 公理系です。これに選択公理（第6章）を加えたものが、現代数学の標準的な土台として使われています。
            </p>

            <ContentBox type="remark" title="ZFC：ZF + 選択公理 (Axiom of Choice)">
                <p>
                    上記のツェルメロ＝フレンケル公理系 <strong>(ZF)</strong> に、現代数学で極めて強力な役割を果たすもう一つの独立した公理である<strong>「選択公理（Axiom of Choice、略して C）」</strong>を付け加えたものを、総称して <strong>ZFC 公理系</strong>と呼びます。
                </p>
                <p className="mt-4">
                    解析学や代数学、位相空間論における主要な強力な定理（すべてのベクトル空間は基底を持つ、チコノフの定理、ハーン＝バナッハの定理など）は、この ZFC （特に C の力）を前提として証明されています。これ以降の章では、暗黙にこの ZFC 公理系の世界で数学をしているものとして進めます。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「公理的集合論の概観（ZF公理系）」を学びました。大切な点を次に整理します。次の第2章では「写像」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>ZF公理系</strong>とは、ラッセルのパラドックスを回避し、「安全な公理からのみ集合をつくる」ためのルール集である。</li>
                    <li>特に<strong>分出公理</strong>は、「あらかじめ存在する全体集合 <InlineMath math="A" /> の中からのみ部分集合を切り出す」ことを規定し、矛盾の生成を防いでいる。</li>
                    <li>これらに<strong>選択公理（Axiom of Choice）</strong>を加えた「<strong>ZFC公理系</strong>」が、現在我々が学んでいる現代数学の標準的な基盤である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
