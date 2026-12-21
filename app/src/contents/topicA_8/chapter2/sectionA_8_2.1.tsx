import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function GroebnerBasisDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の章の終わりで、イデアルの生成系を取り替えて、イデアルのすべての元の先頭項が、基底の先頭項で割り切れるようにしたい、という課題を立てました。このような生成系が、この章の主役、グレブナー基底（Gröbner basis）です。</p>

            <p className="leading-relaxed">この節では、グレブナー基底を、先頭項イデアルを使って定義します。そして、グレブナー基底で割ると、余りが割る順序によらず一意に決まること、したがって、多項式がイデアルに属するかどうかが、余りが 0 かどうかで判定できることを示します。グレブナー基底が実際に存在することは、前の章のヒルベルトの基底定理の証明から従い、計算する方法は次の節以降で学びます。単項式順序は固定し、<InlineMath math="I" /> は 0 でないイデアルとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グレブナー基底の定義</h2>

            <p className="leading-relaxed">Proposition 1.4-1 で見た <InlineMath math="g_1, \ldots, g_t" /> が、まさに求めている性質を持つ生成系でした。この性質を名前にします。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (グレブナー基底)">
                <p>イデアル <InlineMath math="I" /> の有限部分集合 <InlineMath math="G = \{g_1, \ldots, g_t\} \subset I" /> が、</p>
                <BlockMath math="\langle \mathrm{LT}(g_1), \ldots, \mathrm{LT}(g_t) \rangle = \langle \mathrm{LT}(I) \rangle" />
                <p>を満たすとき、<InlineMath math="G" /> を <InlineMath math="I" /> の<b>グレブナー基底（Gröbner basis）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (単項式イデアルのグレブナー基底)">
                <p>単項式 <InlineMath math="m_1, \ldots, m_k" /> が生成するイデアル <InlineMath math="I" /> では、<InlineMath math="\{m_1, \ldots, m_k\}" /> がグレブナー基底である。実際、<InlineMath math="f \in I" /> の先頭項は、<InlineMath math="f" /> の項なので、Proposition 1.3-1 により <InlineMath math="I" /> に属し、Lemma 1.3-1 により、ある <InlineMath math="m_i" /> で割り切れる。したがって、<InlineMath math="\langle \mathrm{LT}(I) \rangle \subset \langle m_1, \ldots, m_k \rangle" /> で、逆の包含は明らかである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (グレブナー基底でない生成系)">
                <p>Example 1.4-1 の <InlineMath math="F = \{x^3 - 2xy,\ x^2 y - 2y^2 + x\}" /> は、全次数辞書式順序で <InlineMath math="I = \langle F \rangle" /> のグレブナー基底ではない。<InlineMath math="-x^2 = y f_1 - x f_2 \in I" /> の先頭項 <InlineMath math="x^2" /> が、<InlineMath math="\langle x^3, x^2 y \rangle" /> に属さないからである。</p>
            </ContentBox>

            <p className="leading-relaxed">グレブナー基底は、名前のとおりイデアルの基底、つまり生成系になっています。これは、Theorem 1.4-1 の証明をそのまま使うと確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (グレブナー基底は生成系)">
                <p><InlineMath math="G" /> が <InlineMath math="I" /> のグレブナー基底ならば、<InlineMath math="I = \langle G \rangle" /> である。特に、すべてのイデアルにグレブナー基底が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\langle G \rangle \subset I" /> は明らかである。<InlineMath math="f \in I" /> を <InlineMath math="G" /> で割って <InlineMath math="f = \sum q_i g_i + r" /> と書くと、<InlineMath math="r = f - \sum q_i g_i \in I" /> である。もし <InlineMath math="r \ne 0" /> なら、<InlineMath math="\mathrm{LT}(r) \in \langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(G) \rangle" /> で、ある <InlineMath math="\mathrm{LT}(g_i)" /> で割り切れる。これは <InlineMath math="r" /> が簡約されていることに反する。よって <InlineMath math="r = 0" /> で、<InlineMath math="f \in \langle G \rangle" /> である。存在は、Proposition 1.4-1 の <InlineMath math="g_1, \ldots, g_t" /> が、グレブナー基底であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">余りの一意性と所属問題</h2>

            <p className="leading-relaxed">前の章で見た、余りが割る順序で変わるという問題は、グレブナー基底で割る場合には起こりません。グレブナー基底で割った余りは、イデアルと単項式順序だけで決まります。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (余りの一意性)">
                <p><InlineMath math="G = \{g_1, \ldots, g_t\}" /> を <InlineMath math="I" /> のグレブナー基底とする。任意の <InlineMath math="f \in K[x_1, \ldots, x_n]" /> に対して、次の 2 条件を満たす <InlineMath math="r" /> がただ 1 つ存在する。</p>
                <p>(1) <InlineMath math="r" /> のどの項も、どの <InlineMath math="\mathrm{LT}(g_i)" /> でも割り切れない。</p>
                <p className="mt-2">(2) ある <InlineMath math="g \in I" /> で、<InlineMath math="f = g + r" /> と書ける。</p>
                <p className="mt-2">特に、<InlineMath math="f" /> を <InlineMath math="G" /> で、どの順序で割っても、余りは同じ <InlineMath math="r" /> である。これを <InlineMath math="\overline{f}^{\,G}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在は割り算アルゴリズム（Theorem 1.2-1）による。<InlineMath math="f = \sum q_i g_i + r" /> の <InlineMath math="g = \sum q_i g_i \in I" /> である。一意性を示す。<InlineMath math="f = g + r = g' + r'" /> が (1)、(2) を満たすとする。<InlineMath math="r - r' = g' - g \in I" /> である。もし <InlineMath math="r - r' \ne 0" /> なら、その先頭項は <InlineMath math="\langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(G) \rangle" /> に属し、Lemma 1.3-1 により、ある <InlineMath math="\mathrm{LT}(g_i)" /> で割り切れる。ところが、<InlineMath math="r - r'" /> に現れる単項式は、<InlineMath math="r" /> か <InlineMath math="r'" /> に現れる単項式なので、どの <InlineMath math="\mathrm{LT}(g_i)" /> でも割り切れない。これは矛盾なので、<InlineMath math="r = r'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">余りが一意になった結果、イデアルへの所属問題が、割り算で完全に解決します。</p>

            <ContentBox type="corollary" title="Corollary 2.1-1 (所属問題の解決)">
                <p><InlineMath math="G" /> を <InlineMath math="I" /> のグレブナー基底とするとき、</p>
                <BlockMath math="f \in I \iff \overline{f}^{\,G} = 0" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>余りが 0 なら、Proposition 1.2-1 により <InlineMath math="f \in I" /> である。逆に <InlineMath math="f \in I" /> なら、<InlineMath math="f = f + 0" /> は、<InlineMath math="g = f \in I" />、<InlineMath math="r = 0" /> として Theorem 2.1-1 の (1)、(2) を満たす。一意性により、余りは 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で使ってみましょう。次の節で、この <InlineMath math="G" /> が実際にグレブナー基底であることを確かめます。ここでは、グレブナー基底であるとして、所属判定を行います。</p>

            <ContentBox type="example" title="Example 2.1-3 (余りによる所属判定)">
                <p>全次数辞書式順序 <InlineMath math="x > y" /> で、<InlineMath math="G = \{x^2,\ xy,\ y^2 - x/2\}" /> を <InlineMath math="I = \langle G \rangle" /> のグレブナー基底とする（Example 2.2-3 で確かめる）。</p>
                <p className="mt-2"><InlineMath math="y^3" /> を割る。<InlineMath math="\mathrm{LT}(y^3) = y^3" /> は <InlineMath math="y^2" /> で割り切れるので、<InlineMath math="y (y^2 - x/2)" /> を引き、<InlineMath math="xy/2" /> が残る。これは <InlineMath math="xy" /> で割り切れるので、<InlineMath math="(1/2)\,xy" /> を引いて 0 になる。余りは 0 なので、<InlineMath math="y^3 \in I" /> である。</p>
                <p className="mt-2"><InlineMath math="y^2" /> を割る。<InlineMath math="y^2 - x/2" /> を引くと <InlineMath math="x/2" /> が残り、これはどの先頭項でも割り切れない。余りは <InlineMath math="x/2 \ne 0" /> なので、<InlineMath math="y^2 \notin I" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>左：<InlineMath math="F" /> の先頭項 <InlineMath math="x^3, x^2 y" /> が生成するイデアル。右：<InlineMath math="\langle \mathrm{LT}(I) \rangle = \langle x^2, xy, y^2 \rangle" />。右の白い点 <InlineMath math="1, x, y" /> が標準単項式。</>}>
                <Fig2_1_1 />
            </Figure>

            <p className="leading-relaxed">グレブナー基底に、イデアルの元をさらに加えても、グレブナー基底であることは変わりません。先頭項イデアルが、小さくも大きくもならないからです。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (元を加えてもグレブナー基底)">
                <p><InlineMath math="G" /> が <InlineMath math="I" /> のグレブナー基底で、<InlineMath math="G'" /> が <InlineMath math="G \subset G' \subset I" /> を満たす有限集合ならば、<InlineMath math="G'" /> も <InlineMath math="I" /> のグレブナー基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\langle \mathrm{LT}(G) \rangle \subset \langle \mathrm{LT}(G') \rangle \subset \langle \mathrm{LT}(I) \rangle" /> で、左端と右端が一致するので、すべて等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題は、グレブナー基底が 1 つには決まらないことも示しています。基底に余分な元を加えると、別のグレブナー基底が得られます。この曖昧さを取り除くのが、この章の最後の被約グレブナー基底です。</p>

            <ContentBox type="remark" title="Remark (一般の生成系ではなぜ所属問題が難しいか)">
                <p>グレブナー基底でない生成系では、Example 1.2-4 のように、イデアルの元でも、割り算の余りが 0 になりません。これは、<InlineMath math="\langle \mathrm{LT}(F) \rangle" /> が <InlineMath math="\langle \mathrm{LT}(I) \rangle" /> より小さいため、本来なら先頭項で割れるはずの項が、割れずに余りに残るからです。グレブナー基底は、この差をなくした生成系で、一変数多項式環での「最大公約式による生成」の、多変数への一般化にあたります。グレブナー基底（Gröbner basis）の名は、ブッフベルガーが、指導教官のグレブナー（Gröbner）にちなんで名づけたものです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、与えられた生成系がグレブナー基底であるかどうかを、有限回の計算で判定する方法を学びます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>グレブナー基底：<InlineMath math="I" /> に属する有限集合 <InlineMath math="G" /> で、<InlineMath math="\langle \mathrm{LT}(G) \rangle = \langle \mathrm{LT}(I) \rangle" /> を満たすもの。</li>
                    <li>グレブナー基底は <InlineMath math="I" /> を生成し、すべてのイデアルに存在する。</li>
                    <li>グレブナー基底で割った余りは、割る順序によらず一意に決まる。</li>
                    <li><InlineMath math="f \in I" /> と、<InlineMath math="G" /> で割った余りが 0 であることは同値。</li>
                    <li>グレブナー基底は一意ではなく、元を加えても、グレブナー基底のままである。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
