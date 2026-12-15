import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421f } from '../figures/Figures';

export default function RecursivelyEnumerableSets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、停止集合は判定できないが、属するときには確認できることを見ました。このように「はい」の側だけが確認できる集合は、論理や数学のいたるところに現れます。定理の集合がその代表です。証明を順に調べていけば定理は確認できますが、定理でないことは、待っていても分かりません。</p>

            <p className="leading-relaxed">この節では、このような集合にいくつかの顔があること、そして「はい」と「いいえ」の両側が確認できれば判定できることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">再帰的可算集合</h2>

            <p className="leading-relaxed">定義は、部分再帰関数の定義域として与えます。定義域に属することは、計算が終わることで確認できるからです。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (再帰的可算集合)">
                <p>集合 <InlineMath math="A \subseteq \mathbb{N}" /> がある部分再帰関数の定義域であるとき、<InlineMath math="A" /> は<b>再帰的可算</b>（recursively enumerable、<b>r.e.</b>、<b>計算可能的可算</b> computably enumerable、<b>c.e.</b>）、または<b>半決定可能</b>（semi-decidable）であるという。番号 <InlineMath math="e" /> に対して <InlineMath math="W_e = \mathrm{dom} \, \varphi_e" /> と書く。再帰的集合は<b>決定可能</b>な集合ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (停止集合)">
                <p><InlineMath math="K" /> は <InlineMath math="x \mapsto \varphi_x(x)" /> の定義域なので再帰的可算である。同様に <InlineMath math="K_0" /> も再帰的可算である。偶数の全体のような再帰的集合は、判定して属さなければ無限に回る関数の定義域になるので、再帰的可算でもある。</p>
            </ContentBox>

            <p className="leading-relaxed">「可算」という名前は、次の定理の (3) に由来します。要素を機械的に並べ上げられるという意味です。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (再帰的可算性の特徴づけ)">
                <p><InlineMath math="A \subseteq \mathbb{N}" /> について、次の3条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="A" /> は再帰的可算である。</p>
                <p className="mt-2">(2) 原始再帰的述語 <InlineMath math="R" /> があって、<InlineMath math="x \in A \iff \exists s \, R(x, s)" /> となる。</p>
                <p className="mt-2">(3) <InlineMath math="A" /> は空であるか、ある原始再帰関数の値域である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2) は、<InlineMath math="A = W_e" /> として <InlineMath math="R(x, s)" /> を <InlineMath math="T_1(e, x, s)" /> とすればよい。</p>
                <p className="mt-2">(2) から (3) を示す。<InlineMath math="A" /> が空でないとして <InlineMath math="a \in A" /> を固定する。<InlineMath math="t = \langle x, s \rangle" /> の形で <InlineMath math="R(x, s)" /> が成り立つときは <InlineMath math="f(t) = x" />、そうでないときは <InlineMath math="f(t) = a" /> とする。<InlineMath math="f" /> は原始再帰的で、値域は <InlineMath math="A" /> である。</p>
                <p className="mt-2">(3) から (1) は、空集合はどこでも定義されない関数の定義域である。<InlineMath math="A" /> が <InlineMath math="f" /> の値域なら、<InlineMath math="g(x) \simeq \mu t \, [|f(t) - x| = 0]" /> の定義域が <InlineMath math="A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(2) は「証拠 <InlineMath math="s" /> を見つければ所属が確認できる」という形です。証拠が正しいかどうかは確実に判定でき、難しいのは証拠がいつ見つかるか分からないことです。</p>

            <ContentBox type="example" title="Example 2.2-2 (並べ上げ)">
                <p><InlineMath math="K" /> を並べ上げるには、<InlineMath math="s = 1, 2, 3, \dots" /> の順に、番号 <InlineMath math="x \leq s" /> の機械を入力 <InlineMath math="x" /> で <InlineMath math="s" /> ステップ動かし、停止したものを出力すればよい。1台の機械が止まらなくても他の機械の調査は進む。この走査の順序を<b>ダブテイル</b>（dovetailing）という。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>ダブテイル。番号とステップ数の組を斜めに走査して、停止するものを順に取り出す</>}>
                <Fig421f />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポストの定理と閉包性</h2>

            <p className="leading-relaxed">再帰的可算集合は再帰的集合より広いことが分かりました。その差は、補集合に現れます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (ポストの定理)">
                <p><InlineMath math="A" /> が再帰的であることと、<InlineMath math="A" /> とその補集合がともに再帰的可算であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> が再帰的なら補集合も再帰的で、再帰的集合は再帰的可算である。逆に、<InlineMath math="x \in A \iff \exists s \, R(x, s)" />、<InlineMath math="x \notin A \iff \exists s \, Q(x, s)" /> とする。どの <InlineMath math="x" /> もどちらかをみたすので、<InlineMath math="h(x) = \mu s \, [R(x, s) \text{ or } Q(x, s)]" /> は全域の再帰関数である。<InlineMath math="x \in A" /> は <InlineMath math="R(x, h(x))" /> と同値なので、<InlineMath math="A" /> は再帰的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理の使い方を、停止集合の補集合で確かめます。</p>

            <ContentBox type="example" title="Example 2.2-3 (停止集合の補集合)">
                <p><InlineMath math="K" /> の補集合は再帰的可算でない。再帰的可算だとすると、ポストの定理により <InlineMath math="K" /> が再帰的になるからである。「止まらない」ことには、有限の証拠がない。</p>
            </ContentBox>

            <p className="leading-relaxed">再帰的可算集合どうしを組み合わせる操作のうち、何が許されるかを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (閉包性)">
                <p>再帰的可算な集合の和集合と共通部分は再帰的可算である。また、<InlineMath math="B" /> が再帰的可算ならば <InlineMath math="\{ x : \exists y \, \langle x, y \rangle \in B \}" /> も再帰的可算である。補集合をとる操作では閉じない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in A_i \iff \exists s \, R_i(x, s)" /> とする。和は <InlineMath math="\exists s \, (R_1(x, s) \lor R_2(x, s))" /> である。共通部分は、<InlineMath math="s" /> を組とみて <InlineMath math="\exists s \, (R_1(x, (s)_0) \land R_2(x, (s)_1))" /> と書ける。射影は、<InlineMath math="\langle x, y \rangle \in B \iff \exists s \, R(x, y, s)" /> として <InlineMath math="\exists t \, R(x, (t)_0, (t)_1)" /> となる。最後の主張は上の例による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">射影の性質を使うと、次のような集合の再帰的可算性がすぐに分かります。</p>

            <ContentBox type="example" title="Example 2.2-4 (定義域が空でない番号)">
                <p><InlineMath math="\{ e : W_e \neq \emptyset \}" /> は、<InlineMath math="\exists t \, T_1(e, (t)_0, (t)_1)" /> と書けるので再帰的可算である。いろいろな入力を並行して試し、1つでも停止すれば所属が確認できる。</p>
            </ContentBox>

            <p className="leading-relaxed">再帰的可算集合は、論理学では定理の集合として現れます。</p>

            <ContentBox type="remark" title="定理の集合">
                <p>公理の番号の集合が決定可能な理論では、定理の番号の集合は再帰的可算です。<InlineMath math="x" /> が定理であることは、「ある <InlineMath math="p" /> が <InlineMath math="x" /> の証明である」と書けるからです。さらに理論が完全なら、否定の定理も並べ上げられるので、ポストの定理により決定可能になります。第3章の不完全性定理は、この関係の裏返しです。</p>
            </ContentBox>

            <p className="leading-relaxed">判定できる、半分だけ確認できる、という区別を整理します。</p>

            <p className="leading-relaxed">この節の特徴づけは、不完全性定理でも使います。定理の集合が再帰的可算であることが、理論の限界を調べる出発点になります。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>再帰的可算集合は、定義域、原始再帰的述語の存在量化、原始再帰関数の値域（または空集合）のいずれでも表せる。</li>
                    <li>集合とその補集合がともに再帰的可算なら再帰的である。</li>
                    <li>再帰的可算集合は和、共通部分、射影で閉じ、補集合では閉じない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
