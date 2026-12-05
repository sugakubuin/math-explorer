import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IndependenceOfEvents() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                独立性は、確率論を測度論から区別する最も重要な概念です。2 回のコイン投げのように、一方の結果が他方に影響しないという直感を、確率の積の公式として定式化します。この節では、2 つの事象の独立性と、多数の事象の相互独立性を定義します。対ごとの独立性と相互独立性が異なることを例で確かめ、補集合への置き換えで独立性が保たれることを証明します。§4.2 では、これを確率変数の独立性へと広げます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2 事象の独立性</h2>

            <p className="leading-relaxed">
                事象 <InlineMath math="B" /> が起こったと知っても <InlineMath math="A" /> の確率が変わらない、すなわち <InlineMath math="P(A \mid B) = P(A)" /> となることを、<InlineMath math="A" /> が <InlineMath math="B" /> と無関係であることの表現と考えます。条件付き確率の定義に代入すると <InlineMath math="P(A \cap B) = P(A)P(B)" /> となります。この形なら <InlineMath math="P(B) = 0" /> の場合も含められ、<InlineMath math="A" /> と <InlineMath math="B" /> について対称です。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (2 事象の独立性)">
                <p>事象 <InlineMath math="A, B" /> が</p>
                <BlockMath math="P(A \cap B) = P(A)P(B)" />
                <p>を満たすとき、<InlineMath math="A" /> と <InlineMath math="B" /> は<b>独立（independent）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (サイコロでの独立と非独立)">
                <p>公正なサイコロで、<InlineMath math="A = \{2, 4, 6\}" />（偶数）、<InlineMath math="B = \{1, 2\}" />、<InlineMath math="C = \{1, 2, 3\}" /> とする。</p>
                <p>(1) <InlineMath math="A \cap B = \{2\}" /> なので <InlineMath math="P(A \cap B) = 1/6" /> であり、<InlineMath math="P(A)P(B) = (1/2)(1/3) = 1/6" /> に等しい。よって <InlineMath math="A" /> と <InlineMath math="B" /> は独立である。</p>
                <p>(2) <InlineMath math="A \cap C = \{2\}" /> なので <InlineMath math="P(A \cap C) = 1/6" /> だが、<InlineMath math="P(A)P(C) = 1/4" /> である。よって <InlineMath math="A" /> と <InlineMath math="C" /> は独立でない。<InlineMath math="C" /> の中では偶数は 3 つのうち 1 つしかないので、<InlineMath math="C" /> が起これば偶数の確率は <InlineMath math="1/3" /> に下がる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="A" /> が <InlineMath math="B" /> と無関係なら、<InlineMath math="A" /> は「<InlineMath math="B" /> が起こらないこと」とも無関係であるはずです。実際、独立性は補集合をとっても保たれます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (独立性の同値な言い換え)">
                <p>事象 <InlineMath math="A, B" /> について、次の 3 条件は同値である。</p>
                <p>(1) <InlineMath math="A" /> と <InlineMath math="B" /> は独立。</p>
                <p>(2) <InlineMath math="A" /> と <InlineMath math="B^c" /> は独立。</p>
                <p>(3) <InlineMath math="A^c" /> と <InlineMath math="B^c" /> は独立。</p>
                <p>さらに <InlineMath math="P(B) > 0" /> なら、これらは <InlineMath math="P(A \mid B) = P(A)" /> とも同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="A" /> は <InlineMath math="A \cap B" /> と <InlineMath math="A \cap B^c" /> の互いに素な和なので</p>
                <BlockMath math="\begin{aligned} P(A \cap B^c) &= P(A) - P(A \cap B) = P(A) - P(A)P(B) \\ &= P(A)(1 - P(B)) = P(A)P(B^c) \end{aligned}" />
                <p>である。</p>
                <p>(2) <InlineMath math="\Rightarrow" /> (1)：いま示したことを <InlineMath math="A" /> と <InlineMath math="B^c" /> に適用すると、<InlineMath math="A" /> と <InlineMath math="(B^c)^c = B" /> が独立になる。</p>
                <p>(2) <InlineMath math="\Leftrightarrow" /> (3)：同じ議論を、役割を入れ替えて <InlineMath math="B^c" /> と <InlineMath math="A" /> に適用すればよい。</p>
                <p>最後の主張は、<InlineMath math="P(A \mid B) = P(A \cap B)/P(B)" /> に (1) を代入する、あるいは逆に両辺に <InlineMath math="P(B)" /> を掛けることで得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                独立は日常語の「無関係」に近い概念ですが、「排反」と混同しやすいので注意が必要です。
            </p>

            <ContentBox type="remark" title="独立と排反は違う">
                <p><InlineMath math="A" /> と <InlineMath math="B" /> が排反で、<InlineMath math="P(A), P(B) > 0" /> なら、<InlineMath math="P(A \cap B) = 0 < P(A)P(B)" /> なので独立ではありません。実際、排反なら「<InlineMath math="B" /> が起これば <InlineMath math="A" /> は決して起こらない」ので、<InlineMath math="B" /> は <InlineMath math="A" /> について強い情報を与えています。排反は事象の集合としての関係ですが、独立は確率測度 <InlineMath math="P" /> に依存する関係であり、同じ事象でも確率の与え方によって独立になったりならなかったりします。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相互独立性</h2>

            <p className="leading-relaxed">
                3 つ以上の事象については、どの 2 つも独立であるというだけでは、「すべてが互いに無関係」とはいえません。どの部分族についても積の公式が成り立つことを要求します。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (相互独立性)">
                <p>事象の族 <InlineMath math="\{A_i\}_{i \in I}" />（添字集合 <InlineMath math="I" /> は無限でもよい）が<b>相互独立（mutually independent）</b>であるとは、相異なる有限個の添字 <InlineMath math="i_1, \ldots, i_k \in I" /> をどのように選んでも</p>
                <BlockMath math="P(A_{i_1} \cap \cdots \cap A_{i_k}) = P(A_{i_1}) \cdots P(A_{i_k})" />
                <p>が成り立つことをいう。単に「独立」ともいう。<InlineMath math="k = 2" /> の場合だけが成り立つとき、<b>対ごとに独立（pairwise independent）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (対ごとに独立だが相互独立でない例)">
                <p><InlineMath math="\Omega = \{1, 2, 3, 4\}" /> 上の一様な確率で、<InlineMath math="A = \{1, 2\}" />、<InlineMath math="B = \{1, 3\}" />、<InlineMath math="C = \{1, 4\}" /> とする。各事象の確率は <InlineMath math="1/2" /> で、どの 2 つの共通部分も <InlineMath math="\{1\}" /> なので</p>
                <BlockMath math="P(A \cap B) = \frac{1}{4} = P(A)P(B)" />
                <p>となり、他の組も同様である。よって対ごとに独立である。しかし</p>
                <BlockMath math="P(A \cap B \cap C) = P(\{1\}) = \frac{1}{4} \ne \frac{1}{8} = P(A)P(B)P(C)" />
                <p>なので相互独立でない。<InlineMath math="A" /> と <InlineMath math="B" /> がともに起これば <InlineMath math="C" /> も必ず起こる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (3 つの積だけが成り立つ例)">
                <p><InlineMath math="\Omega = \{1, \ldots, 8\}" /> 上の一様な確率で、<InlineMath math="A = \{1, 2, 3, 4\}" />、<InlineMath math="B = \{1, 2, 3, 5\}" />、<InlineMath math="C = \{1, 6, 7, 8\}" /> とする。各確率は <InlineMath math="1/2" /> で、<InlineMath math="A \cap B \cap C = \{1\}" /> なので</p>
                <BlockMath math="P(A \cap B \cap C) = \frac{1}{8} = P(A)P(B)P(C)" />
                <p>である。しかし <InlineMath math="A \cap B = \{1, 2, 3\}" /> なので <InlineMath math="P(A \cap B) = 3/8 \ne 1/4" /> であり、<InlineMath math="A" /> と <InlineMath math="B" /> は独立でない。3 つ全部の積の公式だけでは相互独立にならず、定義のようにすべての部分族を確かめる必要がある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                相互独立性も、2 事象の場合と同じく、事象を補集合に置き換えても保たれます。これにより「どれも起こらない」確率などが積で計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (補集合への置き換え)">
                <p><InlineMath math="\{A_i\}_{i \in I}" /> が相互独立なら、各 <InlineMath math="i" /> について <InlineMath math="B_i" /> を <InlineMath math="A_i" /> または <InlineMath math="A_i^c" /> のどちらかとした族 <InlineMath math="\{B_i\}_{i \in I}" /> も相互独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義は有限部分族についての条件なので、<InlineMath math="I" /> が有限の場合に示せば十分である。さらに、補集合への置き換えを 1 つずつ行えばよいので、1 つの添字 <InlineMath math="j" /> について <InlineMath math="A_j" /> を <InlineMath math="A_j^c" /> に置き換えた族が相互独立であることを示す。</p>
                <p>置き換えた族の有限部分族を考える。<InlineMath math="A_j^c" /> を含まない部分族では積の公式は仮定そのものである。<InlineMath math="A_j^c" /> を含む部分族を <InlineMath math="A_j^c, A_{i_1}, \ldots, A_{i_k}" /> とし、<InlineMath math="D = A_{i_1} \cap \cdots \cap A_{i_k}" /> とおく。<InlineMath math="D" /> は <InlineMath math="D \cap A_j" /> と <InlineMath math="D \cap A_j^c" /> の互いに素な和なので、仮定から</p>
                <BlockMath math="\begin{aligned} P(A_j^c \cap D) &= P(D) - P(A_j \cap D) \\ &= \prod_{l=1}^k P(A_{i_l}) - P(A_j)\prod_{l=1}^k P(A_{i_l}) \\ &= P(A_j^c)\prod_{l=1}^k P(A_{i_l}) \end{aligned}" />
                <p>となる。よって置き換えた族も相互独立である。この操作をくり返せば、任意の有限個の置き換えが許される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題の典型的な使い方は、「少なくとも 1 つが起こる」確率を、余事象「どれも起こらない」の確率の積から求めることです。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (並列システムの信頼性)">
                <p>3 個の部品が並列につながれたシステムは、少なくとも 1 個が動けば動く。部品 <InlineMath math="i" /> が動く事象 <InlineMath math="A_i" /> が相互独立で、<InlineMath math="P(A_i) = 0.9" /> とする。Proposition 4.1-2 より <InlineMath math="A_1^c, A_2^c, A_3^c" /> も相互独立なので</p>
                <BlockMath math="\begin{aligned} P(A_1 \cup A_2 \cup A_3) &= 1 - P(A_1^c \cap A_2^c \cap A_3^c) \\ &= 1 - 0.1^3 = 0.999 \end{aligned}" />
                <p>である。一方、直列システム（すべて動く必要がある）が動く確率は <InlineMath math="0.9^3 = 0.729" /> である。同様に、公正なコインを独立に <InlineMath math="n" /> 回投げて少なくとも 1 回表が出る確率は <InlineMath math="1 - 2^{-n}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                並列にすると信頼性が大きく上がるのは、独立な部品がすべて同時に故障する確率が、個々の故障確率の積として非常に小さくなるためです。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>事象 <InlineMath math="A, B" /> は <InlineMath math="P(A \cap B) = P(A)P(B)" /> のとき独立であり、<InlineMath math="P(B) > 0" /> なら <InlineMath math="P(A \mid B) = P(A)" /> と同値である。</li>
                    <li>独立性は補集合への置き換えで保たれる。独立と排反は異なる概念である。</li>
                    <li>相互独立性はすべての有限部分族で積の公式が成り立つことであり、対ごとの独立性より真に強い。</li>
                    <li>相互独立なら「どれも起こらない」確率が積で計算でき、システムの信頼性などに使われる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
