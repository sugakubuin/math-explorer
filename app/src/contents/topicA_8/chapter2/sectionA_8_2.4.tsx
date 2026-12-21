import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ReducedGroebnerBasis() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">グレブナー基底は一意ではなく、不要な元を加えたり、定数倍したりしても、グレブナー基底のままでした。このままでは、2 つのイデアルが等しいかどうかを、グレブナー基底を比べて判定することはできません。</p>

            <p className="leading-relaxed">この節では、グレブナー基底を標準的な形に整えた、被約グレブナー基底を定義します。被約グレブナー基底は、イデアルと単項式順序を決めれば、ただ 1 つに決まります。したがって、2 つのイデアルが等しいかどうかが、被約グレブナー基底を計算して比べることで、判定できます。一変数の場合に、これがユークリッドの互除法に一致することも確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被約グレブナー基底</h2>

            <p className="leading-relaxed">グレブナー基底から、不要な元を除き、各元を定数倍し、さらに他の元の先頭項で割り切れる項を取り除くと、標準的な形になります。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (被約グレブナー基底)">
                <p>イデアル <InlineMath math="I" /> のグレブナー基底 <InlineMath math="G" /> が<b>被約（reduced）</b>であるとは、次の 2 条件を満たすことをいう。</p>
                <p>(1) すべての <InlineMath math="g \in G" /> について、<InlineMath math="\mathrm{LC}(g) = 1" /> である。</p>
                <p className="mt-2">(2) すべての <InlineMath math="g \in G" /> について、<InlineMath math="g" /> のどの項も、<InlineMath math="G \setminus \{g\}" /> のどの元の先頭項でも割り切れない。</p>
                <p className="mt-2">被約であるグレブナー基底を、<b>被約グレブナー基底（reduced Gröbner basis）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (被約グレブナー基底の例)">
                <p>Example 2.3-2 の <InlineMath math="G = \{x^2, xy, y^2 - x/2\}" /> は、全次数辞書式順序での被約グレブナー基底である。先頭係数がすべて 1 で、<InlineMath math="y^2 - x/2" /> の項 <InlineMath math="x" /> は、<InlineMath math="x^2" /> でも <InlineMath math="xy" /> でも割り切れず、<InlineMath math="y^2" /> は、<InlineMath math="x^2" /> でも <InlineMath math="xy" /> でも割り切れないからである。</p>
                <p className="mt-2">もう 1 つの例として、ねじれ三次曲線のイデアル <InlineMath math="I = \langle y - x^2,\ z - x^3 \rangle" /> の、辞書式順序 <InlineMath math="x > y > z" /> での被約グレブナー基底は</p>
                <BlockMath math="\{\,x^2 - y,\ xy - z,\ xz - y^2,\ y^3 - z^2\,\}" />
                <p>である。先頭単項式は <InlineMath math="x^2, xy, xz, y^3" /> で、どの元のどの項も、他の元の先頭単項式で割り切れない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">存在と一意性</h2>

            <p className="leading-relaxed">被約グレブナー基底は、どんな 0 でないイデアルにもただ 1 つ存在します。一意性の鍵は、先頭項イデアルを生成する単項式の最小の組が、一意に決まることです。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (被約グレブナー基底の存在と一意性)">
                <p>0 でないイデアル <InlineMath math="I" /> と単項式順序を決めると、<InlineMath math="I" /> の被約グレブナー基底が、ただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(存在) <InlineMath math="I" /> のグレブナー基底 <InlineMath math="G" /> を 1 つ取る。Proposition 2.3-1 により、先頭項が他の元の先頭項で割り切れる元を、順に除いていく。残った元の先頭単項式は、どれも他の先頭単項式で割り切れない。各元を、先頭係数で割って、先頭係数を 1 にする。次に、各元 <InlineMath math="g" /> を、<InlineMath math="G \setminus \{g\}" /> で割った余りに取り替える。<InlineMath math="g" /> の先頭項は、他のどの元の先頭項でも割り切れないので、割り算で <InlineMath math="g" /> の先頭項は変わらず、残りの項だけが、簡約される。これを元ごとに行うと、先頭項を変えないので、先頭項イデアルは変わらず、被約グレブナー基底になる。</p>
                <p className="mt-2">(一意性) <InlineMath math="G, G'" /> を被約グレブナー基底とする。どちらも先頭単項式は互いに割り切れず、<InlineMath math="\langle \mathrm{LT}(I) \rangle" /> の生成元の最小の組、つまり、<InlineMath math="\langle \mathrm{LT}(I) \rangle" /> の単項式のうち、他の単項式で割り切れないものの全体になる。したがって <InlineMath math="G" /> と <InlineMath math="G'" /> の先頭単項式の集合は一致する。<InlineMath math="g \in G" /> を取り、同じ先頭単項式の <InlineMath math="g' \in G'" /> を取る。<InlineMath math="g - g' \in I" /> で、<InlineMath math="g - g'" /> の項は、<InlineMath math="g" /> と <InlineMath math="g'" /> の先頭項が打ち消し合って、先頭単項式以外の項だけからなる。それらの項は、被約性により、<InlineMath math="G" /> のほかの元の先頭単項式でも、<InlineMath math="G'" /> のほかの元の先頭単項式でも割り切れず、<InlineMath math="\mathrm{LM}(g)" /> より真に小さいので <InlineMath math="\mathrm{LM}(g)" /> でも割り切れない。ところが、<InlineMath math="g - g' \ne 0" /> なら、その先頭項は <InlineMath math="\langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(G) \rangle" /> に属し、<InlineMath math="G" /> の先頭単項式で割り切れる。これは矛盾なので、<InlineMath math="g = g'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">被約グレブナー基底は、単項式順序に依存します。変数の順序や、順序の種類を変えると、同じイデアルでも別の被約グレブナー基底になります。</p>

            <ContentBox type="example" title="Example 2.4-2 (順序による被約グレブナー基底の違い)">
                <p>Example 2.4-1 のねじれ三次曲線のイデアル <InlineMath math="I = \langle y - x^2,\ z - x^3 \rangle" /> を、辞書式順序 <InlineMath math="z > y > x" /> で考える。先頭単項式は <InlineMath math="z" /> と <InlineMath math="y" /> で互いに素なので、Proposition 2.2-1 により、生成元 <InlineMath math="\{z - x^3,\ y - x^2\}" /> がそのまま被約グレブナー基底である。<InlineMath math="x > y > z" /> で得られた 4 個の元とは、元の個数も形も異なる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">イデアルの同値判定と一変数の場合</h2>

            <p className="leading-relaxed">被約グレブナー基底がイデアルだけで決まることから、2 つのイデアルが等しいかどうかを判定できます。</p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (イデアルの同値判定)">
                <p>2 つのイデアル <InlineMath math="I, J" /> について、<InlineMath math="I = J" /> であることと、同じ単項式順序での被約グレブナー基底が等しいことは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I = J" /> なら、被約グレブナー基底はイデアルと順序だけで決まるので（Theorem 2.4-1）、等しい。逆に、被約グレブナー基底 <InlineMath math="G" /> が等しければ、Proposition 2.1-1 により <InlineMath math="I = \langle G \rangle = J" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">生成元の見かけが違っても、同じイデアルになることがあります。被約グレブナー基底が、それを見抜きます。</p>

            <ContentBox type="example" title="Example 2.4-3 (2 つのイデアルが等しいことの確認)">
                <p><InlineMath math="I = \langle y - x^2,\ z - x^3 \rangle" /> と <InlineMath math="J = \langle y - x^2,\ z - xy \rangle" /> を、辞書式順序 <InlineMath math="z > y > x" /> で比べる。<InlineMath math="I" /> の被約グレブナー基底は Example 2.4-2 の <InlineMath math="\{z - x^3, y - x^2\}" /> である。<InlineMath math="J" /> の生成元の先頭単項式は <InlineMath math="z" /> と <InlineMath math="y" /> で互いに素なので、<InlineMath math="\{z - xy, y - x^2\}" /> はグレブナー基底である。<InlineMath math="z - xy" /> の項 <InlineMath math="xy" /> は <InlineMath math="y" /> で割り切れるので被約でなく、<InlineMath math="y - x^2" /> で割ると、<InlineMath math="z - xy = (z - x^3) - x (y - x^2)" /> から余りは <InlineMath math="z - x^3" /> である。したがって、<InlineMath math="J" /> の被約グレブナー基底は <InlineMath math="\{z - x^3, y - x^2\}" /> で、<InlineMath math="I" /> のものと一致するので、<InlineMath math="I = J" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一変数では、ブッフベルガーのアルゴリズムは、単項イデアル整域での最大公約式の計算になります。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (一変数の場合)">
                <p><InlineMath math="K[x]" /> のイデアル <InlineMath math="I = \langle f_1, \ldots, f_s \rangle" /> の被約グレブナー基底は、<InlineMath math="f_1, \ldots, f_s" /> の monic な最大公約式 1 個からなる。また、ブッフベルガーのアルゴリズムは、ユークリッドの互除法に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K[x]" /> は単項イデアル整域なので、<InlineMath math="I = \langle d \rangle" /> と、1 つの元 <InlineMath math="d" />（<InlineMath math="f_1, \ldots, f_s" /> の最大公約式）で生成される。単項式順序は次数による順序で、先頭項イデアルは <InlineMath math="\langle \mathrm{LT}(d) \rangle" /> である。したがって、<InlineMath math="d" /> を monic にした 1 元の集合が、被約グレブナー基底である。<InlineMath math="s = 2" /> のとき、<InlineMath math="S(f_1, f_2)" /> は、次数の高い方の先頭項を、他方の倍数で打ち消す操作で、その余りを求める操作は、ユークリッドの互除法の 1 ステップに一致する。余りが 0 になるまで続けた最後の 0 でない余りが、最大公約式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一変数の場合を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-4 (互除法による被約グレブナー基底)">
                <p><InlineMath math="I = \langle x^4 - 1,\ x^6 - 1 \rangle" /> を考える。<InlineMath math="S(x^4 - 1, x^6 - 1) = x^2 (x^4 - 1) - (x^6 - 1) = -x^2 + 1" /> である。割ると余りは <InlineMath math="-x^2 + 1" /> で、<InlineMath math="g_3 = x^2 - 1" /> を加える（先頭係数を 1 にした）。次に <InlineMath math="x^4 - 1 = (x^2 + 1)(x^2 - 1)" /> と <InlineMath math="x^6 - 1 = (x^4 + x^2 + 1)(x^2 - 1)" /> は、どちらも <InlineMath math="g_3" /> で割り切れる。他の組の余りもすべて 0 で、<InlineMath math="x^4 - 1, x^6 - 1" /> の先頭単項式は <InlineMath math="x^2" /> で割り切れるので、これらを除くと、被約グレブナー基底は <InlineMath math="\{x^2 - 1\}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">実用上、計算機代数システムが「グレブナー基底」として出力するのは、通常、この被約グレブナー基底です。</p>

            <ContentBox type="remark" title="Remark (被約グレブナー基底と標準形)">
                <p>被約グレブナー基底 <InlineMath math="G" /> で割った余り <InlineMath math="\overline{f}^{\,G}" /> は、<InlineMath math="f" /> を剰余環 <InlineMath math="K[x_1, \ldots, x_n]/I" /> の元として見たときの、標準的な代表元（標準形）になります。2 つの多項式 <InlineMath math="f, g" /> が、<InlineMath math="I" /> を法として等しいことは、<InlineMath math="\overline{f}^{\,G} = \overline{g}^{\,G}" /> と同値です。これは、イデアルの合同を決定する、環の語の問題の解決になっています。この性質は、第 4 章で、剰余環の構造を調べるときに、再び使います。</p>
            </ContentBox>

            <p className="leading-relaxed">第 3 章では、辞書式順序のグレブナー基底が、変数の消去と連立方程式の解法に使えることを学びます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>被約グレブナー基底：先頭係数が 1 で、どの元のどの項も、他の元の先頭項で割り切れないグレブナー基底。</li>
                    <li>0 でないイデアルと単項式順序ごとに、被約グレブナー基底がただ 1 つ存在する。</li>
                    <li>イデアルが等しいことと、被約グレブナー基底が等しいことは同値。</li>
                    <li>一変数では、被約グレブナー基底は最大公約式で、ブッフベルガーのアルゴリズムは互除法に一致する。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
