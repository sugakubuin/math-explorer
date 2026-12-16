import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LinearDisjointness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">合成体の次数が積になるのは、<InlineMath math="K" /> と <InlineMath math="L" /> が「線形代数の意味で独立」なときです。共通部分が <InlineMath math="F" /> だけ、という条件より強い独立性が必要です。</p>

            <p className="leading-relaxed">この節ではこの条件を定式化し、テンソル積で言い換えます。<InlineMath math="K, L" /> は <InlineMath math="F" /> の拡大で、共通の体 <InlineMath math="M" /> に含まれるとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形無交</h2>

            <ContentBox type="definition" title="Definition 3.3-1 (線形無交)">
                <p><InlineMath math="K" /> の元で <InlineMath math="F" /> 上一次独立な任意の有限個の元が、<InlineMath math="L" /> 上でも一次独立であるとき、<InlineMath math="K" /> と <InlineMath math="L" /> は <InlineMath math="F" /> 上<b>線形無交（linearly disjoint）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (無交な例と無交でない例)">
                <p>(1) <InlineMath math="\mathbb{Q}(\sqrt{2})" /> と <InlineMath math="\mathbb{Q}(\sqrt{3})" /> は線形無交である。<InlineMath math="1, \sqrt{2}" /> は <InlineMath math="\mathbb{Q}(\sqrt{3})" /> 上一次独立だからである。</p>
                <p className="mt-2">(2) <InlineMath math="K = L = \mathbb{Q}(\sqrt{2})" /> は線形無交でない。<InlineMath math="1, \sqrt{2}" /> は <InlineMath math="\mathbb{Q}" /> 上一次独立だが、<InlineMath math="\sqrt{2} \cdot 1 - 1 \cdot \sqrt{2} = 0" /> は <InlineMath math="L" /> 係数の一次関係である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義は <InlineMath math="K" /> の元の一次独立性が <InlineMath math="L" /> 上で保たれる、という形で、<InlineMath math="K" /> と <InlineMath math="L" /> について非対称に見えます。基底を使うと、対称な条件に書き直せます。</p>

            <p className="leading-relaxed">次の同値条件のために、<InlineMath math="F" /> ベクトル空間のテンソル積を使います。<InlineMath math="K" /> の基底 <InlineMath math="(a_p)" /> と <InlineMath math="L" /> の基底 <InlineMath math="(b_q)" /> に対し、記号 <InlineMath math="a_p \otimes b_q" /> を基底とするベクトル空間が <InlineMath math="K \otimes_F L" /> で、有限次元の場合の定義（3-9 環論 の Definition 12.4-1）を無限個の基底にそのまま広げたものです。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (線形無交の同値条件)">
                <p>次の 3 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="K" /> と <InlineMath math="L" /> は <InlineMath math="F" /> 上線形無交である。</p>
                <p className="mt-2">(2) <InlineMath math="K" /> の基底 <InlineMath math="(a_p)" /> と <InlineMath math="L" /> の基底 <InlineMath math="(b_q)" /> の積 <InlineMath math="a_p b_q" /> の全体は <InlineMath math="F" /> 上一次独立である。</p>
                <p className="mt-2">(3) 積 <InlineMath math="a \otimes b \mapsto a b" /> で定まる環準同型 <InlineMath math="K \otimes_F L \to M" /> は単射である。</p>
                <p className="mt-2">特に、線形無交性は <InlineMath math="K" /> と <InlineMath math="L" /> について対称である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) と (3) の同値は、写像が基底 <InlineMath math="a_p \otimes b_q" /> を <InlineMath math="a_p b_q" /> に写すことから明らかである。</p>
                <p className="mt-2">(1) から (2)：有限和 <InlineMath math="\displaystyle \sum c_{pq} a_p b_q = 0" />（<InlineMath math="c_{pq} \in F" />）を <InlineMath math="\displaystyle \sum_p \big( \sum_q c_{pq} b_q \big) a_p = 0" /> と書くと、(1) により各 <InlineMath math="\displaystyle \sum_q c_{pq} b_q" /> は <InlineMath math="0" /> である。<InlineMath math="b_q" /> は一次独立なので <InlineMath math="c_{pq} = 0" /> である。</p>
                <p className="mt-2">(2) から (1)：<InlineMath math="x_1, \ldots, x_n \in K" /> が <InlineMath math="F" /> 上一次独立とする。<InlineMath math="x_i" /> を含む <InlineMath math="K" /> の基底をとる。<InlineMath math="\displaystyle \sum_i l_i x_i = 0" />（<InlineMath math="l_i \in L" />）に <InlineMath math="\displaystyle l_i = \sum_q c_{iq} b_q" /> を代入すると、(2) により <InlineMath math="c_{iq} = 0" /> である。</p>
                <p className="mt-2">(2) は <InlineMath math="K" /> と <InlineMath math="L" /> を入れ替えても同じ条件なので、対称性が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限次の場合には、一次独立性を調べる代わりに、合成体の次数を計算するだけで判定できます。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (次数による判定)">
                <p><InlineMath math="K/F" /> を有限次拡大とする。</p>
                <p className="mt-2">(1) <InlineMath math="K" /> と <InlineMath math="L" /> が線形無交であることと、<InlineMath math="[KL : L] = [K : F]" /> は同値である。</p>
                <p className="mt-2">(2) <InlineMath math="L/F" /> も有限次で次数が互いに素なら、線形無交である。</p>
                <p className="mt-2">(3) 線形無交ならば <InlineMath math="K \cap L = F" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="K" /> の基底 <InlineMath math="a_1, \ldots, a_n" /> は <InlineMath math="KL" /> を <InlineMath math="L" /> 上生成する（Proposition 3.2-1）。それが一次独立であることと次数が <InlineMath math="n" /> であることは同値で、Theorem 3.3-1 の (2) と同じ条件である。</p>
                <p className="mt-2">(2) Proposition 3.2-1 の (3) により <InlineMath math="[KL : L] = [K : F]" /> となる。</p>
                <p className="mt-2">(3) <InlineMath math="\theta \in K \cap L" /> が <InlineMath math="F" /> に入らなければ、<InlineMath math="1, \theta" /> は <InlineMath math="F" /> 上一次独立だが <InlineMath math="L" /> 上一次従属である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">線形無交ならば <InlineMath math="K \cap L = F" /> ですが、逆は一般には成り立ちません。一方がガロア拡大なら逆も成り立ちます。ガロア性がどこで効くかに注目してください。</p>

            <ContentBox type="example" title="Example 3.3-2 (共通部分と線形無交)">
                <p>(1) §3.2 の <InlineMath math="\mathbb{Q}(\sqrt[3]{2})" /> と <InlineMath math="\mathbb{Q}(\omega \sqrt[3]{2})" /> は <InlineMath math="K \cap L = \mathbb{Q}" /> だが、次数の等式が成り立たないので線形無交でない。</p>
                <p className="mt-2">(2) <InlineMath math="K/F" /> が有限次ガロア拡大なら、推進定理により <InlineMath math="[KL : L] = [K : K \cap L]" /> なので、線形無交であることと <InlineMath math="K \cap L = F" /> は同値である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テンソル積と超越拡大</h2>

            <p className="leading-relaxed">線形無交という条件には、もう 1 つ見方があります。有限次の場合、合成体がテンソル積そのものになる、という条件です。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (テンソル積と合成体)">
                <p><InlineMath math="K/F" /> を有限次拡大とする。<InlineMath math="K" /> と <InlineMath math="L" /> が線形無交であることと、積写像が同型 <InlineMath math="K \otimes_F L \cong KL" /> を与えることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積写像の像は <InlineMath math="a b" /> の有限和の全体で、Proposition 3.2-1 により <InlineMath math="KL" /> に等しい。よって単射性（Theorem 3.3-1）と同型は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">テンソル積は、共通の体 <InlineMath math="M" /> を使わずに作れます。そのため、テンソル積を調べると、合成体の候補が何種類あるかもわかります。体にならない場合は、候補が複数あります。</p>

            <ContentBox type="example" title="Example 3.3-3 (テンソル積が体にならない例)">
                <p><InlineMath math="\mathbb{Q}(\sqrt{2}) \otimes_{\mathbb{Q}} \mathbb{Q}(\sqrt{2})" /> は <InlineMath math="\mathbb{Q}(\sqrt{2})[x] / (x^2 - 2)" /> と同型で、<InlineMath math="x^2 - 2 = (x - \sqrt{2})(x + \sqrt{2})" /> なので <InlineMath math="\mathbb{Q}(\sqrt{2}) \times \mathbb{Q}(\sqrt{2})" /> と同型になる。零因子があるので、どんな埋め込み方でも 2 つは線形無交にならない。</p>
            </ContentBox>

            <p className="leading-relaxed">代数拡大と純超越拡大は、性質がまったく違うので、互いに影響を与えません。次の定理は、この直観を線形無交性として述べます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (代数拡大と純超越拡大の無交性)">
                <p><InlineMath math="K/F" /> を拡大、<InlineMath math="S \subset M" /> を <InlineMath math="K" /> 上代数的独立な集合とする。このとき <InlineMath math="K" /> と <InlineMath math="F(S)" /> は <InlineMath math="F" /> 上線形無交である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a_1, \ldots, a_n \in K" /> が <InlineMath math="F" /> 上一次独立で、<InlineMath math="\displaystyle \sum r_i a_i = 0" />（<InlineMath math="r_i \in F(S)" />）とする。分母を払って <InlineMath math="r_i" /> を <InlineMath math="S" /> の元の <InlineMath math="F" /> 係数多項式にする。<InlineMath math="S" /> は <InlineMath math="K" /> 上独立なので、各単項式 <InlineMath math="m" /> の係数について <InlineMath math="\displaystyle \sum_i c_{i m} a_i = 0" />（<InlineMath math="c_{im} \in F" />）が成り立つ。<InlineMath math="a_i" /> の一次独立性から <InlineMath math="c_{im} = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、定数体を広げる操作の基礎になります。係数の体を大きくしても、不定元との間に新しい関係は生じません。</p>

            <ContentBox type="example" title="Example 3.3-4 (定数体拡大)">
                <p><InlineMath math="K/F" /> が <InlineMath math="n" /> 次拡大で <InlineMath math="t" /> が <InlineMath math="K" /> 上超越的なら、<InlineMath math="[K(t) : F(t)] = n" /> である。実際、<InlineMath math="K(t) = K \cdot F(t)" /> で、Theorem 3.3-2 により線形無交なので Corollary 3.3-1 が使える。</p>
            </ContentBox>

            <p className="leading-relaxed">線形無交性は、代数幾何では「定義体を広げても性質が変わらない」条件として現れます。その代表的な用語を紹介します。</p>

            <ContentBox type="remark" title="正則拡大と分離拡大">
                <p><InlineMath math="K" /> が <InlineMath math="F" /> の代数閉包と線形無交であるような拡大 <InlineMath math="K/F" /> を、正則拡大とよびます。また超越拡大に対する分離性も、完全閉包との線形無交性で定義されます。線形無交性は、体の拡大の性質を記述する基本的な言葉です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、線形無交性を定義し、テンソル積による言い換えを得ました。次の節では、拡大の元を数値で調べる道具であるノルムとトレースを扱います。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="K" /> と <InlineMath math="L" /> が線形無交とは、<InlineMath math="K" /> の一次独立な元が <InlineMath math="L" /> 上でも一次独立なことである。</li>
                    <li>基底の積の独立性、<InlineMath math="K \otimes_F L \to M" /> の単射性と同値で、対称な条件である。</li>
                    <li>有限次では <InlineMath math="[KL : L] = [K : F]" /> と同値である。</li>
                    <li>代数拡大と、独立な元が生成する純超越拡大は線形無交である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
