import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CardinalityDefinitions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                数学の歴史において、ゲオルク・カントールがもたらした最大の衝撃の一つは、「無限には異なる大きさ（階層）がある」という発見でした。
                この章では、有限の数の概念を超えて、集合の「大きさ」そのものを数学の対象とする<strong>濃度の理論（Theory of Cardinality）</strong>を学びます。
                まずは、2つの集合が「同じ大きさである」とはどういうことか、その厳密な定義から始めましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">集合の対等（等濃）</h2>

            <p>
                2つの集合の元を数え上げることなく、それらが「同じ数」だけ元を持っていることを確認するには、どうすればよいでしょうか。
                その答えは、「1対1のペアが過不足なく作れるか」という点にあります。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (集合の対等)">
                <p>
                    2つの集合 <InlineMath math="A, B" /> の間に<strong>全単射</strong> <InlineMath math="f \colon A \to B" /> が存在するとき、
                    <InlineMath math="A" /> と <InlineMath math="B" /> は<strong>対等（Equipollent / Equinumerous）</strong>である、または<strong>等濃</strong>であるといい、
                    <InlineMath math="A \sim B" /> または <InlineMath math="A \approx B" /> と表す。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (対等な集合の例)">
                <p><InlineMath math="\{1, 2, 3\}" /> と <InlineMath math="\{a, b, c\}" /> は、<InlineMath math="1 \mapsto a" />、<InlineMath math="2 \mapsto b" />、<InlineMath math="3 \mapsto c" /> という全単射により対等である。</p>
                <p className="mt-2"><InlineMath math="\mathbb{N}" /> と <InlineMath math="\mathbb{N}_{>0} = \{1, 2, 3, \dots\}" /> は、<InlineMath math="n \mapsto n + 1" /> により対等である。また、<InlineMath math="\mathbb{N}" /> と偶数全体 <InlineMath math="2\mathbb{N}" /> は、<InlineMath math="n \mapsto 2n" /> により対等である。</p>
                <p className="mt-2">閉区間 <InlineMath math="[0, 1]" /> と <InlineMath math="[0, 2]" /> は、<InlineMath math="x \mapsto 2x" /> により対等である。</p>
            </ContentBox>

            <p>
                対等が集合の大きさを比べる関係として妥当であるためには、同値関係になっている必要があります。この点を確認しておきましょう。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (対等は同値関係)">
                <p>任意の集合 <InlineMath math="A, B, C" /> について、</p>
                <p className="mt-2">(1) <InlineMath math="A \sim A" />、</p>
                <p className="mt-2">(2) <InlineMath math="A \sim B" /> ならば <InlineMath math="B \sim A" />、</p>
                <p className="mt-2">(3) <InlineMath math="A \sim B" /> かつ <InlineMath math="B \sim C" /> ならば <InlineMath math="A \sim C" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 恒等写像 <InlineMath math="\mathrm{id}_A" /> は全単射である。</p>
                <p className="mt-2">(2) 全単射 <InlineMath math="f \colon A \to B" /> は逆写像 <InlineMath math="f^{-1} \colon B \to A" /> をもち、これも全単射である（Theorem 2.3-1）。</p>
                <p className="mt-2">(3) 全単射 <InlineMath math="f \colon A \to B" />、<InlineMath math="g \colon B \to C" /> の合成 <InlineMath math="g \circ f" /> は、単射同士・全射同士の合成であるから全単射である（Proposition 2.3-2）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="mt-4">
                「対等である」という関係は、すべての集合の集まりにおいて<strong>同値関係</strong>の条件を満たします。
                この同値関係による「抽象化された集合のサイズ」が<strong>濃度</strong>です。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (濃度)">
                <p>
                    集合 <InlineMath math="A" /> に対して、その「大きさ」を表す記号 <InlineMath math="|A|" /> または <InlineMath math="\text{card}(A)" /> を対応させる。
                    これらを<strong>濃度（Cardinality / Cardinal Number）</strong>という。
                    2つの集合 <InlineMath math="A, B" /> について：
                    <BlockMath math="|A| = |B| \iff A \sim B" />
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (濃度の例)">
                <p><InlineMath math="A = \{a, b, c\}" /> は <InlineMath math="\{1, 2, 3\}" /> と対等であるから、<InlineMath math="|A| = 3" /> である。<InlineMath math="\mathbb{N}" /> と <InlineMath math="2\mathbb{N}" /> は対等であるから、<InlineMath math="|\mathbb{N}| = |2\mathbb{N}|" /> である。一方、<InlineMath math="|\{1, 2\}| \ne |\{1, 2, 3\}|" /> である（Proposition 2.2-1 と同じ個数の議論による）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">有限集合と無限集合</h2>

            <p>
                濃度は、有限集合の「元の個数」を無限集合へ拡張する概念です。まず、有限集合と無限集合を対等の言葉で定義します。
            </p>

            <ContentBox type="definition" title="Definition 5.1-3 (有限集合・無限集合)">
                <p>空集合、または、ある自然数 <InlineMath math="n \ge 1" /> について <InlineMath math="\{1, 2, \dots, n\}" /> と対等な集合を<b>有限集合</b>（Finite set）といい、このとき <InlineMath math="|A| = n" />（空集合では <InlineMath math="|\emptyset| = 0" />）と定める。有限でない集合を<b>無限集合</b>（Infinite set）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (有限集合の確認)">
                <p><InlineMath math="A = \{a, b, c\}" /> は <InlineMath math="\{1, 2, 3\}" /> と対等であるから有限集合であり、<InlineMath math="|A| = 3" /> である。<InlineMath math="\mathcal{P}(\{1, 2\})" /> は4個の元をもつ有限集合である。</p>
            </ContentBox>

            <p>
                有限集合と無限集合の違いは、真部分集合との対等性に現れます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (有限集合は真部分集合と対等でない)">
                <p>有限集合 <InlineMath math="A" /> は、その真部分集合 <InlineMath math="B \subsetneq A" /> と対等でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A \sim B" /> とし、全単射 <InlineMath math="f \colon A \to B" /> をとる。これを <InlineMath math="A" /> から <InlineMath math="A" /> への写像と見ると、<InlineMath math="f" /> は単射である。有限集合 <InlineMath math="A" /> 上の単射は全射でもある（Proposition 2.2-1）ので、<InlineMath math="f(A) = A" /> である。一方 <InlineMath math="f(A) = B \subsetneq A" /> であり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題の対偶を使って、集合が無限であることを示してみましょう。
            </p>

            <ContentBox type="example" title="Example 5.1-4 (無限集合の確認)">
                <p><InlineMath math="n \mapsto 2n" /> は <InlineMath math="\mathbb{N}" /> から真部分集合 <InlineMath math="2\mathbb{N}" /> への全単射である。命題の対偶により、<InlineMath math="\mathbb{N}" /> は有限集合ではなく、無限集合である。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">濃度の演算</h2>

            <p>
                通常の数と同じように、濃度同士にも足し算や掛け算を定義することができます。これらは集合の演算（和集合や直積）をベースに定義されます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-4 (濃度の演算)">
                <p>
                    <InlineMath math="\mathfrak{a} = |A|, \mathfrak{b} = |B|" /> とし、<InlineMath math="A \cap B = \emptyset" /> と仮定する。このとき、以下の演算を定義する。
                </p>
                <ol className="list-decimal list-inside space-y-4 mt-4 ml-4">
                    <li>
                        <strong>和：</strong> <InlineMath math="\mathfrak{a} + \mathfrak{b} = |A \cup B|" />
                    </li>
                    <li>
                        <strong>積：</strong> <InlineMath math="\mathfrak{a} \cdot \mathfrak{b} = |A \times B|" />
                    </li>
                    <li>
                        <strong>べき（指数）：</strong> <InlineMath math="\mathfrak{a}^{\mathfrak{b}} = |A^B|" />
                        （ここで <InlineMath math="A^B" /> は <InlineMath math="B" /> から <InlineMath math="A" /> への写像全体の集合）
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-5 (濃度の演算の計算)">
                <p><InlineMath math="A = \{a, b\}" />、<InlineMath math="B = \{1, 2, 3\}" />（<InlineMath math="A \cap B = \emptyset" />）とする。<InlineMath math="|A \cup B| = 5 = 2 + 3" />、<InlineMath math="|A \times B| = 6 = 2 \cdot 3" /> である。<InlineMath math="B" /> から <InlineMath math="A" /> への写像は、<InlineMath math="1, 2, 3" /> のそれぞれに <InlineMath math="a, b" /> の2通りの値を割り当てるので、<InlineMath math="|A^B| = 2^3 = 8" /> である。</p>
            </ContentBox>

            <p>
                濃度の演算は、代表元を選んで定義しました。この定義が代表元の取り方によらないことを、確認しておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-3 (濃度の演算の整合性)">
                <p><InlineMath math="A \sim A'" />、<InlineMath math="B \sim B'" /> とすると、<InlineMath math="A \times B \sim A' \times B'" />、<InlineMath math="A^B \sim A'^{B'}" /> であり、<InlineMath math="A \cap B = A' \cap B' = \emptyset" /> ならば <InlineMath math="A \cup B \sim A' \cup B'" /> である。したがって、濃度の和・積・べきは代表元の取り方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>全単射 <InlineMath math="f \colon A \to A'" />、<InlineMath math="g \colon B \to B'" /> をとる。<InlineMath math="(a, b) \mapsto (f(a), g(b))" /> は <InlineMath math="A \times B" /> から <InlineMath math="A' \times B'" /> への全単射である。<InlineMath math="\varphi \in A^B" /> に対して <InlineMath math="f \circ \varphi \circ g^{-1} \in A'^{B'}" /> を対応させる写像は、<InlineMath math="f^{-1} \circ \psi \circ g" /> を逆写像にもつので全単射である。<InlineMath math="A \cup B" /> では、<InlineMath math="x \in A" /> のとき <InlineMath math="f(x)" />、<InlineMath math="x \in B" /> のとき <InlineMath math="g(x)" /> を対応させる写像が全単射である（<InlineMath math="A \cap B = \emptyset" />、<InlineMath math="A' \cap B' = \emptyset" /> による）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                べき集合の濃度も、この演算の言葉で表すことができます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-4 (べき集合の濃度)">
                <p>任意の集合 <InlineMath math="A" /> について、<InlineMath math="\mathcal{P}(A)" /> は <InlineMath math="\{0, 1\}^A" />（<InlineMath math="A" /> から <InlineMath math="\{0, 1\}" /> への写像全体）と対等である。したがって <InlineMath math="|\mathcal{P}(A)| = 2^{|A|}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分集合 <InlineMath math="X \subset A" /> に特性関数 <InlineMath math="\chi_X \colon A \to \{0, 1\}" />（<InlineMath math="x \in X" /> のとき <InlineMath math="1" />、<InlineMath math="x \notin X" /> のとき <InlineMath math="0" />）を対応させる。逆に、写像 <InlineMath math="\chi \colon A \to \{0, 1\}" /> には <InlineMath math="X = \{x \in A \mid \chi(x) = 1\}" /> を対応させる。この2つの対応は互いに逆であるから、全単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                特性関数による対応を、小さな集合で確認しましょう。
            </p>

            <ContentBox type="example" title="Example 5.1-6 (特性関数による対応)">
                <p><InlineMath math="A = \{1, 2, 3\}" /> とすると、<InlineMath math="\{1, 3\} \subset A" /> の特性関数は <InlineMath math="(\chi(1), \chi(2), \chi(3)) = (1, 0, 1)" /> である。<InlineMath math="\mathcal{P}(A)" /> の元の個数は 8 であり、<InlineMath math="\{0, 1\}^A" /> の元の個数 <InlineMath math="2^3 = 8" /> と一致する。</p>
            </ContentBox>

            <p>
                無限集合には、有限集合にはない不思議な性質があります。その一端を、次の備考で紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <ContentBox type="remark" title="無限集合の奇妙な性質：デデキント無限">
                <p>
                    有限集合の場合、「自分自身の真部分集合と対等になる」ことは絶対にありません。
                    しかし、無限集合ではこれが起こり得ます。例えば、自然数全体の集合 <InlineMath math="\mathbb{N}" /> と、偶数全体の集合 <InlineMath math="2\mathbb{N}" /> は、
                    写像 <InlineMath math="n \mapsto 2n" /> によって全単射が作れるため、対等です。
                </p>
                <p className="mt-4">
                    リヒャルト・デデキントは、この性質を逆手に取って、<strong>「自分自身の真部分集合と対等な部分集合を持つ集合」</strong>を<strong>無限集合</strong>と定義しました。
                    無限の世界では、「全体は部分よりも大きい」という常識が必ずしも通用しなくなるのです。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「集合の対等と濃度の定義」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「可算集合の例と証明」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2つの集合が<strong>対等</strong>であるとは、その間に全単射が存在することをいう。</li>
                    <li><strong>濃度</strong>は、対等という同値関係によって集合を分類したときの「サイズ」の概念である。</li>
                    <li>濃度の和・積・べきは、集合の合併・直積・写像集合を用いて自然に定義される。</li>
                    <li>無限集合は、自分自身の真部分集合と対等になりうるという、有限集合にはない特徴を持つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
