import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ZermeloFraenkelAxioms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">2-4 素朴集合論では、「性質を満たすもの全体」を自由に集合と考えました。この素朴な立場はラッセルのパラドックスで破綻します。本節では、集合の作り方を公理として明示するツェルメロ＝フレンケル集合論（ZF）を扱います。言語は2項述語記号 <InlineMath math="\in" /> だけの一階の言語で、対象はすべて集合です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本の公理</h2>
            <p className="leading-relaxed">まず、集合とは何によって決まるかを定めます。</p>

            <ContentBox type="axiom" title="Axiom 7.1-1 (外延性公理)">
                <p>元がすべて一致する集合は等しい。</p>
                <BlockMath math="\begin{aligned} \forall x\, \forall y\, \bigl(& \forall z\, (z \in x \leftrightarrow z \in y) \\ &\to x = y\bigr) \end{aligned}" />
            </ContentBox>
            <p className="leading-relaxed">次の公理群は、既にある集合から新しい集合を作る操作を保証します。</p>

            <ContentBox type="axiom" title="Axiom 7.1-2 (空集合・対・和集合・べき集合)">
                <p>次の集合が存在する。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><b>空集合（empty set）</b>：元をもたない集合 <InlineMath math="\emptyset" /></li>
                    <li><b>対（pairing）</b>：任意の <InlineMath math="a, b" /> に対し、元が <InlineMath math="a, b" /> だけの集合 <InlineMath math="\{a, b\}" /></li>
                    <li><b>和集合（union）</b>：任意の <InlineMath math="x" /> に対し、<InlineMath math="x" /> の元の元の全体 <InlineMath math="\displaystyle \bigcup x" /></li>
                    <li><b>べき集合（power set）</b>：任意の <InlineMath math="x" /> に対し、<InlineMath math="x" /> の部分集合の全体。<InlineMath math="\mathcal{P}(x)" />、<InlineMath math="2^x" />、<InlineMath math="\mathfrak{P}(x)" /> と書く。</li>
                </ul>
            </ContentBox>
            <p className="leading-relaxed">「性質で集合を切り出す」操作は、既にある集合の中に限って認めます。</p>

            <ContentBox type="axiom" title="Axiom 7.1-3 (分出公理図式)">
                <p>任意の論理式 <InlineMath math="\varphi" />（パラメータを含んでよい）と集合 <InlineMath math="a" /> に対し、次の集合が存在する。</p>
                <BlockMath math="\{ z \in a \mid \varphi(z) \}" />
            </ContentBox>
            <p className="leading-relaxed">この制限が、パラドックスを回避する鍵になります。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (全体集合は存在しない)">
                <p>すべての集合を元とする集合は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような集合 <InlineMath math="V" /> があるとする。分出公理により <InlineMath math="R = \{ z \in V \mid z \notin z \}" /> が存在する。<InlineMath math="R" /> は集合なので <InlineMath math="R \in V" /> である。すると <InlineMath math="R \in R" /> と <InlineMath math="R \notin R" /> が同値になり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.1-1 (真のクラス)">
                <p>「すべての集合」「すべての群」のように、集合にならないほど大きな集まりを<b>真のクラス（proper class）</b>という。ZF では、クラスは対象ではなく、論理式 <InlineMath math="\varphi(x)" /> の言い換えとして扱う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対から関数へ</h2>
            <p className="leading-relaxed">関数や関係などの数学の対象は、これらの公理から作れます。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (順序対)">
                <p>集合 <InlineMath math="a, b" /> の<b>順序対（ordered pair）</b>を次で定める（クラトフスキの定義）。</p>
                <BlockMath math="(a, b) := \{ \{a\}, \{a, b\} \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (成分が等しい場合)">
                <p><InlineMath math="a = b" /> のとき、<InlineMath math="(a, a) = \{\{a\}, \{a, a\}\} = \{\{a\}\}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">順序対の定義は、次の性質さえ満たせばどのようなものでもかまいません。</p>

            <ContentBox type="proposition" title="Proposition 7.1-2 (順序対の特徴的性質)">
                <p><InlineMath math="(a, b) = (c, d)" /> ならば <InlineMath math="a = c" /> かつ <InlineMath math="b = d" /> である。また、集合 <InlineMath math="A, B" /> の直積 <InlineMath math="A \times B" /> は集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(a, b) = (c, d)" /> とする。<InlineMath math="a = b" /> ならば左辺は <InlineMath math="\{\{a\}\}" /> なので、<InlineMath math="\{c\} = \{c, d\} = \{a\}" /> となり、<InlineMath math="a = b = c = d" /> である。<InlineMath math="a \neq b" /> ならば、左辺は2元をもち、そのうち1元集合は <InlineMath math="\{a\}" /> だけである。右辺の <InlineMath math="\{c\}" /> は1元集合なので <InlineMath math="c = a" /> である。残りの元を比べると <InlineMath math="\{a, b\} = \{a, d\}" /> で、<InlineMath math="b \neq a" /> から <InlineMath math="d = b" /> となる。</p>
                <p>直積については、<InlineMath math="a \in A" />、<InlineMath math="b \in B" /> のとき <InlineMath math="\{a\}, \{a, b\} \in \mathcal{P}(A \cup B)" /> なので、<InlineMath math="(a, b) \in \mathcal{P}(\mathcal{P}(A \cup B))" /> である。右辺の集合から分出公理で <InlineMath math="A \times B" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">関数は、順序対の集合（グラフ）として定義されます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限・置換・正則性</h2>
            <p className="leading-relaxed">ここまでの公理だけでは、無限集合の存在は保証されません。</p>

            <ContentBox type="axiom" title="Axiom 7.1-4 (無限公理)">
                <p><InlineMath math="\emptyset" /> を元にもち、<InlineMath math="x" /> を元にもてば <InlineMath math="S(x) = x \cup \{x\}" /> も元にもつ集合（<b>帰納的集合</b>）が存在する。</p>
            </ContentBox>
            <p className="leading-relaxed">帰納的集合全部の共通部分をとると、自然数の全体 <InlineMath math="\omega = \{0, 1, 2, \dots\}" /> が得られます。次の公理は、集合の像が集合になることを保証します。</p>

            <ContentBox type="axiom" title="Axiom 7.1-5 (置換公理図式)">
                <p>論理式 <InlineMath math="\varphi(x, y)" /> が、集合 <InlineMath math="a" /> の各元 <InlineMath math="x" /> に対して <InlineMath math="y" /> をただ一つ定めるならば、それらの <InlineMath math="y" /> の全体は集合である。</p>
            </ContentBox>
            <p className="leading-relaxed">置換公理は、<InlineMath math="\omega" /> より大きい順序数を作るときに本質的です（Chapter 8）。最後の公理は、集合の構造を整えます。</p>

            <ContentBox type="axiom" title="Axiom 7.1-6 (正則性公理（基礎の公理）)">
                <p>空でない集合 <InlineMath math="x" /> は、<InlineMath math="x" /> と共通の元をもたない元をもつ。</p>
                <BlockMath math="\begin{aligned} x \neq \emptyset \to \exists y\, \bigl(& y \in x \\ &\land y \cap x = \emptyset\bigr) \end{aligned}" />
            </ContentBox>
            <p className="leading-relaxed">正則性公理により、自分自身を含むような集合が排除されます。</p>

            <ContentBox type="proposition" title="Proposition 7.1-3 (所属の循環の排除)">
                <p>どの集合 <InlineMath math="a, b" /> についても、<InlineMath math="a \notin a" /> であり、<InlineMath math="a \in b" /> かつ <InlineMath math="b \in a" /> となることはない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = \{a\}" /> に正則性公理を使うと、<InlineMath math="a \cap \{a\} = \emptyset" /> なので <InlineMath math="a \notin a" /> である。次に <InlineMath math="a \in b" /> かつ <InlineMath math="b \in a" /> とする。<InlineMath math="x = \{a, b\}" /> の元 <InlineMath math="a" /> は <InlineMath math="x" /> の元 <InlineMath math="b" /> を含み、元 <InlineMath math="b" /> は <InlineMath math="x" /> の元 <InlineMath math="a" /> を含むので、どちらも <InlineMath math="x" /> と交わる。これは正則性公理に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 7.1-3 (自然数の構成)">
                <p><InlineMath math="0 = \emptyset" />、<InlineMath math="1 = \{0\}" />、<InlineMath math="2 = \{0, 1\}" />、<InlineMath math="3 = \{0, 1, 2\}" /> である。各自然数は、それより小さい自然数の全体であり、<InlineMath math="m < n" /> は <InlineMath math="m \in n" /> と同じになる。</p>
            </ContentBox>
            <p className="leading-relaxed">このように ZF の中で数・関数・構造が作れるので、通常の数学は ZF（に選択公理を加えた体系）の中で展開できます。</p>

            <ContentBox type="remark" title="公理系の成立">
                <p>ツェルメロは1908年に集合論の公理系を与え、フレンケルとスコーレムが1920年代に置換公理と「性質」の意味の明確化を加えました。「性質」を一階の論理式と定めることで、ZF は通常の一階の理論になります。そのため不完全性定理やレーベンハイム＝スコーレムの定理が適用されます。ZF は有限個の公理では公理化できないことも知られています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ZF は、<InlineMath math="\in" /> だけをもつ一階の言語の理論である。</li>
                    <li>分出公理は既存の集合の中でだけ集合を作るので、全体集合は存在しない。</li>
                    <li>順序対・直積・関数は、集合として定義できる。</li>
                    <li>無限公理と置換公理は大きな集合を保証し、正則性公理は所属の循環を排除する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
