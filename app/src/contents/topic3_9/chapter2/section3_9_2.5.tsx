import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SecondAndThirdIsomorphismTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                群の場合と同様に、環でも第一同型定理から第二・第三同型定理が導かれます。どちらも、適切な全射準同型を作って核を計算するという同じ手順で証明できます。この節では両定理を証明し、剰余環を段階的に計算する方法を紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第二同型定理</h2>

            <p className="leading-relaxed">
                部分環 <InlineMath math="S" /> とイデアル <InlineMath math="I" /> があるとき、<InlineMath math="S" /> の元を <InlineMath math="I" /> を法として考えると、<InlineMath math="S" /> と <InlineMath math="I" /> の共通部分だけが <InlineMath math="0" /> になります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (第二同型定理)">
                <p>環 <InlineMath math="R" /> の部分環 <InlineMath math="S" /> と両側イデアル <InlineMath math="I" /> について、<InlineMath math="S + I = \{s + a \mid s \in S,\ a \in I\}" /> は <InlineMath math="R" /> の部分環、<InlineMath math="I" /> は <InlineMath math="S + I" /> の両側イデアル、<InlineMath math="S \cap I" /> は <InlineMath math="S" /> の両側イデアルであり、</p>
                <BlockMath math="(S + I)/I \cong S/(S \cap I)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S + I" /> が差で閉じることは明らかで、<InlineMath math="1 = 1 + 0 \in S + I" /> である。積は</p>
                <BlockMath math="(s + a)(t + b) = st + (sb + at + ab)" />
                <p>で、<InlineMath math="st \in S" />、括弧内は <InlineMath math="I" /> に属するので <InlineMath math="S + I" /> に属する。よって <InlineMath math="S + I" /> は部分環であり、<InlineMath math="I" /> はその両側イデアルである。</p>
                <p className="mt-2">写像 <InlineMath math="\varphi : S \to (S + I)/I" />、<InlineMath math="s \mapsto s + I" /> は自然な射影の制限なので環準同型である。<InlineMath math="(s + a) + I = s + I" /> より <InlineMath math="\varphi" /> は全射である。<InlineMath math="\varphi(s) = 0" /> は <InlineMath math="s \in I" /> と同値なので <InlineMath math="\ker\varphi = S \cap I" /> であり、特に <InlineMath math="S \cap I" /> は <InlineMath math="S" /> の両側イデアルである（Proposition 2.4-1）。第一同型定理（Theorem 2.4-1）より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス整数環の中で、整数の部分環とイデアルを組み合わせた例を見ます。
            </p>

            <ContentBox type="example" title="Example 2.5-1 (第二同型定理の例)">
                <p><InlineMath math="R = \mathbb{Z}[i]" />、<InlineMath math="S = \mathbb{Z}" />、<InlineMath math="I = 2\mathbb{Z}[i] = \{2a + 2bi\}" /> とする。<InlineMath math="S \cap I = 2\mathbb{Z}" /> なので、右辺は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> である。左辺の <InlineMath math="S + I = \{a + 2bi \mid a, b \in \mathbb{Z}\}" /> を <InlineMath math="I" /> で割ると、剰余類は <InlineMath math="a" /> の偶奇だけで決まり、<InlineMath math="\{\bar{0}, \bar{1}\}" /> の 2 元からなる。確かに両辺とも 2 個の元からなる環 <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> と同型である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第三同型定理</h2>

            <p className="leading-relaxed">
                イデアル <InlineMath math="I \subset J" /> があるとき、まず <InlineMath math="I" /> で割り、次に <InlineMath math="J" /> の像で割ることは、最初から <InlineMath math="J" /> で割ることと同じです。
            </p>

            <ContentBox type="theorem" title="Theorem 2.5-2 (第三同型定理)">
                <p>環 <InlineMath math="R" /> の両側イデアル <InlineMath math="I \subset J" /> について、<InlineMath math="J/I = \{a + I \mid a \in J\}" /> は <InlineMath math="R/I" /> の両側イデアルであり、</p>
                <BlockMath math="(R/I)/(J/I) \cong R/J" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>写像 <InlineMath math="\psi : R/I \to R/J" />、<InlineMath math="a + I \mapsto a + J" /> を考える。<InlineMath math="a + I = b + I" /> なら <InlineMath math="a - b \in I \subset J" /> なので <InlineMath math="a + J = b + J" /> であり、<InlineMath math="\psi" /> は well-defined である。<InlineMath math="\psi" /> は代表元ごとに和と積を保ち、<InlineMath math="1 + I \mapsto 1 + J" /> なので環準同型であり、明らかに全射である。</p>
                <p className="mt-2"><InlineMath math="\psi(a + I) = 0" /> は <InlineMath math="a \in J" /> と同値なので、<InlineMath math="\ker\psi = J/I" /> である。よって <InlineMath math="J/I" /> は両側イデアルであり（Proposition 2.4-1）、第一同型定理より <InlineMath math="(R/I)/(J/I) \cong R/J" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                整数の剰余環で、元の個数を数えて確かめてみます。
            </p>

            <ContentBox type="example" title="Example 2.5-2 (剰余類環での確認)">
                <p><InlineMath math="R = \mathbb{Z}" />、<InlineMath math="I = 12\mathbb{Z} \subset J = 2\mathbb{Z}" /> とする。<InlineMath math="J/I = \{\bar{0}, \bar{2}, \bar{4}, \bar{6}, \bar{8}, \overline{10}\}" /> は <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の 6 個の元からなるイデアルで、<InlineMath math="(\mathbb{Z}/12\mathbb{Z})/(J/I)" /> の元の個数は <InlineMath math="12/6 = 2" /> である。Theorem 2.5-2 より、これは <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> と同型である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.5-3 (<InlineMath math="\mathbb{Z}[x]/(2, x)" /> の計算)</span>}>
                <p><InlineMath math="R = \mathbb{Z}[x]" />、<InlineMath math="I = (x) \subset J = (2, x)" /> とする。Example 2.4-4 の同型 <InlineMath math="R/I \cong \mathbb{Z}" />（<InlineMath math="f \mapsto f(0)" />）で、<InlineMath math="J/I" /> は <InlineMath math="J" /> の元の定数項全体、すなわち <InlineMath math="2\mathbb{Z}" /> に対応する。よって</p>
                <BlockMath math="\mathbb{Z}[x]/(2, x) \cong (R/I)/(J/I) \cong \mathbb{Z}/2\mathbb{Z}" />
                <p>である。2 段階で割ることで、複数の生成元をもつイデアルによる剰余環を計算できる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上の同型定理は、群の同型定理と並行しています。
            </p>

            <ContentBox type="remark" title="群の同型定理との対応">
                <p>環の同型定理は、加法群としての同型定理（2-8 群論I の Theorem 6.1-1、Theorem 6.2-1、Theorem 6.3-1）に、積を保つことの確認を加えたものです。群での正規部分群の役割を、環では両側イデアルが果たします。第二同型定理では、群の場合の <InlineMath math="HN" /> が環では <InlineMath math="S + I" /> になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第二同型定理：部分環 <InlineMath math="S" /> とイデアル <InlineMath math="I" /> について <InlineMath math="(S + I)/I \cong S/(S \cap I)" />。</li>
                    <li>第三同型定理：イデアル <InlineMath math="I \subset J" /> について <InlineMath math="(R/I)/(J/I) \cong R/J" />。</li>
                    <li>どちらも全射準同型の核を計算し、第一同型定理を適用して示す。</li>
                    <li>2 段階で割ることで、<InlineMath math="\mathbb{Z}[x]/(2, x) \cong \mathbb{Z}/2\mathbb{Z}" /> のような剰余環を計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
