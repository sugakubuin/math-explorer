import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function QuotientRingAndHilbertFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">グレブナー基底が与える最も大切な情報の 1 つは、剰余環 <InlineMath math="K[x_1, \ldots, x_n]/I" /> の「大きさ」です。割り算の余りは、先頭項イデアルに属さない単項式だけで書けるので、そのような単項式が、剰余環の基底になります。この基底を使うと、剰余環の乗法が、具体的な表として計算できます。</p>

            <p className="leading-relaxed">この節では、まず、標準単項式が剰余環の基底になること（マコーレーの定理）を示します。次に、剰余環の次元を、多項式の次数ごとに数えるヒルベルト関数を定義し、それが、大きな次数では多項式になることを証明します。その多項式の次数で、イデアルの次元を定義します。以下、<InlineMath math="K" /> は体、<InlineMath math="\prec" /> は単項式順序、<InlineMath math="G" /> はイデアル <InlineMath math="I" /> の <InlineMath math="\prec" /> に関するグレブナー基底とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標準単項式</h2>

            <p className="leading-relaxed">グレブナー基底で割ったときの余りは、先頭項イデアルに属する単項式を、1 つも含みません。そこで、そのような単項式に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (標準単項式)">
                <p>イデアル <InlineMath math="I" /> と単項式順序 <InlineMath math="\prec" /> に対し、先頭項イデアル <InlineMath math="\langle \mathrm{LT}(I) \rangle" /> に属さない単項式を、<b>標準単項式（standard monomial）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (標準単項式の例)">
                <p>全次数辞書式順序 <InlineMath math="x > y" /> で、<InlineMath math="G = \{x^2,\ xy,\ y^2 - x/2\}" /> は、<InlineMath math="I = \langle G \rangle" /> のグレブナー基底である（Example 2.2-3）。先頭項は <InlineMath math="x^2, xy, y^2" /> で、これらのどれでも割り切れない単項式は、<InlineMath math="1, x, y" /> の 3 つだけである。</p>
            </ContentBox>

            <p className="leading-relaxed">標準単項式は、剰余環の基底になります。この事実を、マコーレーの定理といいます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (マコーレー)">
                <p>標準単項式の類は、剰余環 <InlineMath math="K[x_1, \ldots, x_n]/I" /> の <InlineMath math="K" /> 上の基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>生成すること：任意の <InlineMath math="f" /> を <InlineMath math="G" /> で割ると、<InlineMath math="f = \sum q_i g_i + r" /> で、<InlineMath math="r" /> のどの項も、<InlineMath math="\langle \mathrm{LT}(G) \rangle = \langle \mathrm{LT}(I) \rangle" /> に属さない。したがって <InlineMath math="r" /> は標準単項式の一次結合で、<InlineMath math="f \equiv r \pmod{I}" /> である。</p>
                <p className="mt-2">一次独立であること：標準単項式の、自明でない一次結合 <InlineMath math="h = \sum c_\alpha x^\alpha" /> が <InlineMath math="I" /> に属したとする。<InlineMath math="h" /> の先頭項は、標準単項式の 1 つで、同時に <InlineMath math="\mathrm{LT}(I)" /> の元なので、標準単項式であることに矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">基底がわかると、剰余環の積が、乗法表として計算できます。Example 4.2-1 の剰余環で、積を求めてみます。</p>

            <ContentBox type="example" title="Example 4.2-2 (剰余環の乗法表)">
                <p>Example 4.2-1 の剰余環は、基底 <InlineMath math="1, x, y" /> を持つ 3 次元の空間である。積は、<InlineMath math="G" /> で割って求める。</p>
                <p className="mt-2"><InlineMath math="x \cdot x = x^2 \equiv 0" />、<InlineMath math="x \cdot y = xy \equiv 0" />、<InlineMath math="y \cdot y = y^2 \equiv x/2" /> である（<InlineMath math="y^2 - x/2 \in I" /> による）。したがって、乗法表は次のようになる。</p>
                <BlockMath math="\begin{array}{c|ccc} \cdot & 1 & x & y \\ \hline 1 & 1 & x & y \\ x & x & 0 & 0 \\ y & y & 0 & x/2 \end{array}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルベルト関数</h2>

            <p className="leading-relaxed">剰余環が無限次元のときは、次数ごとに区切って、次元を数えます。次数が <InlineMath math="d" /> 以下の多項式全体のなす空間を <InlineMath math="V_d" /> と書き、<InlineMath math="V_d" /> が、剰余環の中で、どれだけの次元を占めるかを調べます。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (ヒルベルト関数)">
                <p>次数が <InlineMath math="d" /> 以下の多項式全体を <InlineMath math="V_d" /> とする。イデアル <InlineMath math="I" /> の<b>ヒルベルト関数（Hilbert function）</b><InlineMath math="\mathrm{HF}_I(d)" /> を、次で定める。</p>
                <BlockMath math="\mathrm{HF}_I(d) = \dim_K \, V_d / (I \cap V_d)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (ヒルベルト関数の例)">
                <p><InlineMath math="I = \langle xy \rangle" /> では、<InlineMath math="xy" /> で割り切れない単項式は、<InlineMath math="1" /> と <InlineMath math="x^i, y^j" />（<InlineMath math="i, j \ge 1" />）で、次数 <InlineMath math="d" /> 以下のものは <InlineMath math="1 + 2d" /> 個ある。したがって <InlineMath math="\mathrm{HF}_I(d) = 2d + 1" /> である（Proposition 4.2-1 による）。</p>
                <p className="mt-2"><InlineMath math="I = \langle x^2, xy, y^2 \rangle" /> では、標準単項式は <InlineMath math="1, x, y" /> だけなので、<InlineMath math="\mathrm{HF}_I(0) = 1" /> で、<InlineMath math="d \ge 1" /> では <InlineMath math="\mathrm{HF}_I(d) = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ヒルベルト関数は、イデアルだけで決まり、単項式順序には依りません。一方で、次数と両立する順序（次数が小さい単項式が必ず小さい順序）を選ぶと、標準単項式を数えるだけで、ヒルベルト関数が求まります。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (標準単項式の個数)">
                <p><InlineMath math="\prec" /> が、次数が小さい単項式を小さくする単項式順序（たとえば全次数辞書式順序）のとき、<InlineMath math="\mathrm{HF}_I(d)" /> は、次数が <InlineMath math="d" /> 以下の標準単項式の個数に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次数が <InlineMath math="d" /> 以下の標準単項式の類が、<InlineMath math="V_d / (I \cap V_d)" /> の基底であることを示す。</p>
                <p className="mt-2">生成すること：<InlineMath math="f \in V_d" /> を <InlineMath math="G" /> で割る。割り算の各ステップで引かれる項の先頭単項式は、<InlineMath math="f" /> の先頭単項式以下である。順序が次数と両立するので、その次数は <InlineMath math="d" /> 以下で、余り <InlineMath math="r" /> も <InlineMath math="V_d" /> に属し、<InlineMath math="f - r \in I \cap V_d" /> である。余り <InlineMath math="r" /> は、次数が <InlineMath math="d" /> 以下の標準単項式の一次結合である。</p>
                <p className="mt-2">一次独立であること：Theorem 4.2-1 の証明と同じく、標準単項式の自明でない一次結合は <InlineMath math="I" /> に属さない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルベルト多項式と次元</h2>

            <p className="leading-relaxed">Example 4.2-3 では、ヒルベルト関数は <InlineMath math="d" /> の一次式や定数になりました。これは偶然ではなく、一般に、大きな <InlineMath math="d" /> では多項式になります。まず、単項式イデアルの場合を、包除原理（和集合の要素の個数を、共通部分の個数の交代和で数える方法）で示します。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (単項式イデアルのヒルベルト関数)">
                <p><InlineMath math="M \subset K[x_1, \ldots, x_n]" /> を単項式イデアルとする。このとき、ある <InlineMath math="d_0" /> と、<InlineMath math="d" /> の多項式 <InlineMath math="P(d)" /> が存在し、<InlineMath math="d \ge d_0" /> で <InlineMath math="\mathrm{HF}_M(d) = P(d)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Dickson の補題（Theorem 1.3-1）により、<InlineMath math="M = \langle m_1, \ldots, m_s \rangle" /> と、有限個の単項式で書ける。<InlineMath math="A_i" /> を、<InlineMath math="m_i" /> の倍数である、次数 <InlineMath math="d" /> 以下の単項式の集合とする。単項式の個数を数える（<InlineMath math="M" /> は単項式イデアルなので、標準単項式は、<InlineMath math="M" /> に属さない単項式で、<InlineMath math="\mathrm{HF}_M(d)" /> はその個数である）と、次のようになる。</p>
                <BlockMath math="\mathrm{HF}_M(d) = \binom{d + n}{n} - \left| \bigcup_{i=1}^{s} A_i \right|" />
                <p className="mt-2">包除原理により、</p>
                <BlockMath math="\left| \bigcup_{i=1}^{s} A_i \right| = \sum_{\emptyset \ne S \subset \{1, \ldots, s\}} (-1)^{|S|+1} \left| \bigcap_{i \in S} A_i \right|" />
                <p className="mt-2">である。<InlineMath math="\displaystyle \bigcap_{i \in S} A_i" /> は、<InlineMath math="m_S = \mathrm{lcm}(m_i : i \in S)" /> の倍数で、次数が <InlineMath math="d" /> 以下の単項式の集合である。<InlineMath math="e_S = \deg m_S" /> とおくと、<InlineMath math="m_S" /> の倍数は <InlineMath math="m_S \cdot (\text{単項式})" /> と書けるので、その個数は、次数が <InlineMath math="d - e_S" /> 以下の単項式の個数 <InlineMath math="\binom{d - e_S + n}{n}" />（<InlineMath math="d \ge e_S" /> のとき）である。これは <InlineMath math="d" /> の多項式 <InlineMath math="\displaystyle \prod_{k=1}^{n} (d - e_S + k)/n!" /> に等しい。<InlineMath math="\displaystyle d_0 = \max_S e_S" /> とおけば、<InlineMath math="d \ge d_0" /> では、すべての項が多項式で、<InlineMath math="\mathrm{HF}_M(d)" /> は多項式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一般のイデアルでは、Proposition 4.2-1 により、ヒルベルト関数は、先頭項イデアル（単項式イデアル）のヒルベルト関数と等しくなります。そこで、大きな <InlineMath math="d" /> での多項式を、ヒルベルト多項式と呼び、その次数でイデアルの次元を定義します。</p>

            <ContentBox type="definition" title="Definition 4.2-3 (ヒルベルト多項式と次元)">
                <p>真のイデアル <InlineMath math="I \ne K[x_1, \ldots, x_n]" /> について、<InlineMath math="d" /> が大きいとき <InlineMath math="\mathrm{HF}_I(d)" /> に等しくなる多項式を、<b>ヒルベルト多項式（Hilbert polynomial）</b><InlineMath math="\mathrm{HP}_I(d)" /> という。ヒルベルト多項式の次数を、<InlineMath math="I" /> の<b>次元（dimension）</b><InlineMath math="\dim I" /> という。ただし、定数のヒルベルト多項式の次数は 0 とする。</p>
            </ContentBox>

            <p className="leading-relaxed">この定義が意味を持つことを、確かめておきます。<InlineMath math="I" /> が真のイデアルのとき、<InlineMath math="1 \notin I" /> なので <InlineMath math="\mathrm{HF}_I(d) \ge 1" /> で、ヒルベルト多項式は 0 ではありません。また、全次数辞書式順序を使えば、Proposition 4.2-1 により <InlineMath math="\mathrm{HF}_I = \mathrm{HF}_{\langle \mathrm{LT}(I) \rangle}" /> で、先頭項イデアルは、Hilbert の基底定理（Theorem 1.4-1）により、有限生成の単項式イデアルなので、Theorem 4.2-2 が使えます。ヒルベルト関数は順序に依らないので、ヒルベルト多項式と次元も、順序に依りません。具体例を計算します。</p>

            <ContentBox type="example" title="Example 4.2-4 (ヒルベルト多項式の例)">
                <p><InlineMath math="M = \langle x^3, x^2 y, x y^3, y^4 \rangle" /> の標準単項式は、<InlineMath math="1, y, y^2, y^3" />（<InlineMath math="x^0" /> の列）、<InlineMath math="x, xy, xy^2" />（<InlineMath math="x^1" /> の列）、<InlineMath math="x^2" />（<InlineMath math="x^2" /> の列）の 8 個である。次数ごとに数えると、次の表のようになる。</p>
                <BlockMath math="\begin{array}{c|cccccc} d & 0 & 1 & 2 & 3 & 4 & \cdots \\ \hline \mathrm{HF}_M(d) & 1 & 3 & 6 & 8 & 8 & \cdots \end{array}" />
                <p>したがって <InlineMath math="\mathrm{HP}_M(d) = 8" /> で、<InlineMath math="\dim M = 0" /> である。一方、<InlineMath math="\langle xy \rangle" /> のヒルベルト多項式は <InlineMath math="2d + 1" /> で、次元は 1 である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のヒルベルト関数を、棒グラフで見てみます。</p>

            <Figure label="Figure 4.2-1" caption={<><InlineMath math="M = \langle x^3, x^2 y, x y^3, y^4 \rangle" /> のヒルベルト関数 <InlineMath math="\mathrm{HF}_M(d)" />（<InlineMath math="d = 0, \ldots, 6" />）。次数 3 までの標準単項式の個数 1, 3, 6, 8 で増加し、以後は 8 で一定になる（Example 4.2-4）。</>}>
                <Fig4_2_1 />
            </Figure>

            <p className="leading-relaxed">ヒルベルト多項式が定数であることは、剰余環が有限次元であることと同値です。このとき、定数は剰余環の次元に等しくなります。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (零次元イデアルの特徴づけ)">
                <p>真のイデアル <InlineMath math="I" /> について、<InlineMath math="I" /> が零次元イデアルであることと、ヒルベルト多項式が定数であることは同値である。このとき、その定数は <InlineMath math="\dim_K K[x_1, \ldots, x_n]/I" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>全次数辞書式順序を使う。<InlineMath math="I" /> が零次元なら、剰余環が有限次元なので、Theorem 4.2-1 により標準単項式は有限個で、その個数 <InlineMath math="N" /> は剰余環の次元に等しい。次数の最大値を <InlineMath math="D" /> とすると、<InlineMath math="d \ge D" /> では、Proposition 4.2-1 により <InlineMath math="\mathrm{HF}_I(d) = N" /> である。</p>
                <p className="mt-2">逆に、ヒルベルト多項式が定数 <InlineMath math="c" /> とすると、大きな <InlineMath math="d" /> で <InlineMath math="\mathrm{HF}_I(d) = c" /> である。<InlineMath math="\mathrm{HF}_I(d)" /> は、次数が <InlineMath math="d" /> 以下の標準単項式の個数で、<InlineMath math="d" /> について単調に増えるので、すべての <InlineMath math="d" /> について <InlineMath math="c" /> 以下である。したがって標準単項式は、全部で高々 <InlineMath math="c" /> 個で、Theorem 4.2-1 により、剰余環は有限次元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次元の概念についての補足を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (イデアルの次元と零点集合)">
                <p>一般のイデアルでも、ヒルベルト関数は先頭項イデアルのヒルベルト関数と等しく（Proposition 4.2-1）、グレブナー基底が求まれば、次元を、先頭項イデアルの単項式から読み取れます。たとえば <InlineMath math="\langle xy \rangle" /> では、<InlineMath math="V(\langle xy \rangle)" /> は 2 本の座標軸の和集合（曲線）で、次元は 1 です。このように、<InlineMath math="K" /> が代数閉体のとき、イデアルの次元は、零点集合の幾何的な次元（曲線なら 1、点なら 0）と一致することが知られています。ただし、その証明には、この教材の範囲を超える、可換環論の議論が必要です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>標準単項式は、剰余環の基底である（マコーレー）。乗法表は、グレブナー基底の割り算で求まる。</li>
                    <li>ヒルベルト関数 <InlineMath math="\mathrm{HF}_I(d)" /> は、次数が <InlineMath math="d" /> 以下の標準単項式の個数に等しい。</li>
                    <li>大きな <InlineMath math="d" /> では、ヒルベルト関数は多項式になり、その次数でイデアルの次元を定義する。</li>
                    <li>零次元イデアルは、ヒルベルト多項式が定数のものであり、定数は剰余環の次元に等しい。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
