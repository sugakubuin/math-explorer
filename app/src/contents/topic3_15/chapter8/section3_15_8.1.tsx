import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_1_1 } from '../figures/Figures';

export default function OrdinalNumbersAndArithmetic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">自然数は「何番目か」を数える道具です。これを無限の先まで延長したものが順序数です。本節ではフォン・ノイマンによる順序数の定義と、その演算を扱います。議論は ZF の中で行います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フォン・ノイマン順序数</h2>
            <p className="leading-relaxed">§7.1 で見た <InlineMath math="2 = \{0, 1\}" /> のような自然数は、「自分より小さい数の全体」でした。この性質を取り出します。</p>

            <ContentBox type="definition" title="Definition 8.1-1 (順序数)">
                <p>集合 <InlineMath math="x" /> の元がすべて <InlineMath math="x" /> の部分集合であるとき、<InlineMath math="x" /> を<b>推移的集合（transitive set）</b>という。推移的で、<InlineMath math="\in" /> により整列順序づけられる集合を<b>順序数（ordinal、ordinal number）</b>という。順序数 <InlineMath math="\alpha, \beta" /> について <InlineMath math="\alpha \in \beta" /> を <InlineMath math="\alpha < \beta" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (小さい順序数)">
                <p><InlineMath math="0 = \emptyset" />、<InlineMath math="1 = \{0\}" />、<InlineMath math="2 = \{0, 1\}" /> は順序数である。自然数の全体 <InlineMath math="\omega" /> も順序数で、最初の無限順序数である。さらに <InlineMath math="\omega + 1 = \omega \cup \{\omega\}" /> も順序数である。一方、<InlineMath math="\{1\}" /> は推移的でないので順序数でない。</p>
            </ContentBox>

            <Figure label="Figure 8.1-1" caption={<>小さい順序数の並び。</>}>
                <Fig8_1_1 />
            </Figure>
            <p className="leading-relaxed">順序数の基本性質を準備します。順序数の大小は <InlineMath math="\in" /> で定めたので、「<InlineMath math="\alpha" /> の元」と「<InlineMath math="\alpha" /> より小さい順序数」は同じものを指します。次の補題は、順序数の元や、順序数に含まれる推移的集合が、また順序数になることを述べます。</p>

            <ContentBox type="lemma" title="Lemma 8.1-1 (順序数の元と部分集合)">
                <p><InlineMath math="\alpha" /> を順序数とする。</p>
                <p>(1) <InlineMath math="\alpha" /> の元は順序数である。</p>
                <p>(2) 推移的な集合 <InlineMath math="\gamma" /> が <InlineMath math="\alpha" /> の真部分集合ならば、<InlineMath math="\gamma \in \alpha" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\beta \in \alpha" /> とする。<InlineMath math="\beta \subseteq \alpha" /> なので、<InlineMath math="\beta" /> は <InlineMath math="\in" /> で整列される。<InlineMath math="x \in y \in \beta" /> とすると、<InlineMath math="y \in \alpha" /> より <InlineMath math="x \in \alpha" /> である。<InlineMath math="\alpha" /> 上で <InlineMath math="\in" /> は順序で推移的なので、<InlineMath math="x \in \beta" /> となる。よって <InlineMath math="\beta" /> は推移的である。</p>
                <p>(2) <InlineMath math="\alpha \setminus \gamma" /> の最小元を <InlineMath math="m" /> とする。<InlineMath math="x \in m" /> ならば <InlineMath math="x \in \alpha" /> で <InlineMath math="m" /> より小さいので <InlineMath math="x \in \gamma" /> であり、<InlineMath math="m \subseteq \gamma" /> である。逆に <InlineMath math="x \in \gamma" /> とする。<InlineMath math="x = m" /> は <InlineMath math="m \notin \gamma" /> に反し、<InlineMath math="m \in x" /> ならば推移性により <InlineMath math="m \in \gamma" /> となって反する。よって <InlineMath math="x \in m" /> である。したがって <InlineMath math="\gamma = m \in \alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これから、順序数全体が一直線に並ぶことがわかります。自然数では、どの 2 つも大小を比べられました。順序数でも、どの 2 つも、等しいか、一方が他方より小さいかのどちらかになります。</p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (順序数の比較)">
                <p>順序数 <InlineMath math="\alpha, \beta" /> について、<InlineMath math="\alpha < \beta" />、<InlineMath math="\alpha = \beta" />、<InlineMath math="\beta < \alpha" /> のちょうど一つが成り立つ。また、順序数からなる空でない集合は最小元をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma = \alpha \cap \beta" /> は推移的で、順序数である。<InlineMath math="\gamma \neq \alpha" /> かつ <InlineMath math="\gamma \neq \beta" /> ならば、Lemma 8.1-1 (2) により <InlineMath math="\gamma \in \alpha" /> かつ <InlineMath math="\gamma \in \beta" />、すなわち <InlineMath math="\gamma \in \gamma" /> となり矛盾する。よって <InlineMath math="\gamma = \alpha" /> または <InlineMath math="\gamma = \beta" /> であり、再び Lemma 8.1-1 (2) から3つのいずれかが成り立つ。2つ以上が同時に成り立たないことは、<InlineMath math="\alpha \notin \alpha" /> による。</p>
                <p><InlineMath math="A" /> を順序数の空でない集合とし、<InlineMath math="\alpha \in A" /> をとる。<InlineMath math="\alpha \cap A = \emptyset" /> ならば <InlineMath math="\alpha" /> が最小である。そうでなければ、<InlineMath math="\alpha" /> の中の <InlineMath math="\alpha \cap A" /> の最小元が <InlineMath math="A" /> の最小元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 8.1-2 (すべての順序数は集合にならない)">
                <p>順序数全体が集合 <InlineMath math="\mathrm{On}" /> をなすとすると、Lemma 8.1-1 と Theorem 8.1-1 により <InlineMath math="\mathrm{On}" /> は順序数となり、<InlineMath math="\mathrm{On} \in \mathrm{On}" /> となって矛盾する。これを<b>ブラリ＝フォルティのパラドックス</b>という。</p>
            </ContentBox>
            <p className="leading-relaxed">順序数は、整列順序の「型」を代表します。たとえば、ふつうの順序で並べた自然数全体の順序型は <InlineMath math="\omega" /> です。その後ろに 1 つ点を加えた整列集合の順序型は、<InlineMath math="\omega + 1" /> です。</p>

            <ContentBox type="theorem" title="Theorem 8.1-2 (整列集合の順序型)">
                <p>任意の整列集合 <InlineMath math="W" /> は、ただ一つの順序数と順序同型である。この順序数を <InlineMath math="W" /> の<b>順序型（order type）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性：<InlineMath math="f \colon \alpha \to \beta" /> を順序同型とし、<InlineMath math="f(x) \neq x" /> となる最小の <InlineMath math="x" /> があるとする。<InlineMath math="f(x)" /> の元の全体は、<InlineMath math="y \in x" /> の像 <InlineMath math="f(y) = y" /> の全体なので、<InlineMath math="f(x) = x" /> となり矛盾する。よって <InlineMath math="f" /> は恒等写像で <InlineMath math="\alpha = \beta" /> である。</p>
                <p>存在：<InlineMath math="x \in W" /> より小さい元の全体を <InlineMath math="W_x" /> とする。<InlineMath math="W_x" /> が順序数と同型な <InlineMath math="x" /> の全体を <InlineMath math="A" />、その順序数を <InlineMath math="\alpha_x" /> とする。置換公理により <InlineMath math="\theta = \{\alpha_x \mid x \in A\}" /> は集合である。同型の制限により、<InlineMath math="A" /> は始切片で、<InlineMath math="\theta" /> は推移的である。Theorem 8.1-1 により <InlineMath math="\theta" /> は順序数で、<InlineMath math="x \mapsto \alpha_x" /> は <InlineMath math="A" /> から <InlineMath math="\theta" /> への順序同型である。<InlineMath math="A \neq W" /> ならば、<InlineMath math="W \setminus A" /> の最小元 <InlineMath math="m" /> について <InlineMath math="W_m = A \cong \theta" /> となり <InlineMath math="m \in A" />、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順序数の算術</h2>
            <p className="leading-relaxed">順序型を使うと、順序数の足し算と掛け算が定義できます。</p>

            <ContentBox type="definition" title="Definition 8.1-2 (順序数の和と積)">
                <p><InlineMath math="\alpha + \beta" /> を、<InlineMath math="\alpha" /> のコピーの後に <InlineMath math="\beta" /> のコピーを並べた整列集合の順序型とする。<InlineMath math="\alpha \cdot \beta" /> を、<InlineMath math="\beta \times \alpha" /> に辞書式順序（まず第1成分を比較）を入れた整列集合の順序型とする。つまり <InlineMath math="\alpha" /> のコピーを <InlineMath math="\beta" /> 個並べたものである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-3 (非可換性)">
                <p><InlineMath math="1 + \omega" /> は、1点の後に <InlineMath math="\omega" /> を並べたもので、全体はやはり <InlineMath math="\omega" /> と同型である。一方 <InlineMath math="\omega + 1" /> には最大元があるので <InlineMath math="\omega" /> と同型でない。</p>
                <BlockMath math="1 + \omega = \omega < \omega + 1" />
                <p>同様に <InlineMath math="2 \cdot \omega = \omega" /> だが、<InlineMath math="\omega \cdot 2 = \omega + \omega > \omega" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">交換法則は失われますが、結合法則などは残ります。整列集合を並べる操作では、並べる順番さえ守れば、どこで区切って考えても同じ結果になるからです。</p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (順序数算術の法則)">
                <p>順序数 <InlineMath math="\alpha, \beta, \gamma" /> について次が成り立つ。</p>
                <p>(1)</p>
                <BlockMath math="(\alpha + \beta) + \gamma = \alpha + (\beta + \gamma)" />
                <p>(2)</p>
                <BlockMath math="\alpha \cdot (\beta + \gamma) = \alpha \cdot \beta + \alpha \cdot \gamma" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 両辺は、ともに <InlineMath math="\alpha, \beta, \gamma" /> のコピーをこの順に並べた整列集合の順序型である。</p>
                <p>(2) 左辺は <InlineMath math="\alpha" /> のコピーを <InlineMath math="\beta + \gamma" /> 個並べたものである。これは、<InlineMath math="\beta" /> 個並べた後にさらに <InlineMath math="\gamma" /> 個並べたものであり、右辺と順序同型である。順序型の一意性（Theorem 8.1-2）により両辺は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 8.1-4 (右分配法則の失敗)">
                <p><InlineMath math="(1 + 1) \cdot \omega = 2 \cdot \omega = \omega" /> であるが、<InlineMath math="1 \cdot \omega + 1 \cdot \omega = \omega + \omega" /> である。右側の分配法則は一般に成り立たない。</p>
            </ContentBox>
            <p className="leading-relaxed">このように順序数の演算は、並べる順番を忠実に反映しています。</p>

            <ContentBox type="remark" title="順序数の使いみち">
                <p>カントールは、フーリエ級数の一意性の問題で、点集合の「極限点をとる」操作を無限回を超えて繰り返す必要に迫られ、順序数を考え出しました。現在では、超限帰納法の添字として、また理論の強さの目盛りとして使われます。§6.4 の備考で触れた <InlineMath math="\varepsilon_0" /> は、<InlineMath math="\omega, \omega^\omega, \omega^{\omega^\omega}, \dots" /> の上限である順序数です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>順序数は、推移的で <InlineMath math="\in" /> により整列される集合である。</li>
                    <li>順序数は互いに比較でき、全体は集合をなさない。</li>
                    <li>すべての整列集合は、ただ一つの順序数と同型である。</li>
                    <li>順序数の和と積は結合的だが、可換ではない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
