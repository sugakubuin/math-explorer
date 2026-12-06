import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CentralSimpleAlgebras() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                アルティン＝ウェダーバーンの定理によれば、半単純環を理解するには斜体を理解すればよいことになります。この節では、体 <InlineMath math="k" /> 上の有限次元の多元環で、両側イデアルが自明で中心が <InlineMath math="k" /> であるもの（中心的単純環）を扱います。四元数環を主な例とし、中心的単純環の自己同型がすべて内部自己同型であるというスコレム＝ネーターの定理を紹介します。<InlineMath math="k" /> は体とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と例</h2>

            <p className="leading-relaxed">
                行列環のように、体上のベクトル空間でもある環を考えます。
            </p>

            <ContentBox type="definition" title="Definition 12.3-1 (多元環・単純環・中心的単純環)">
                <p>(1) 環 <InlineMath math="A" /> と、<InlineMath math="k" /> から <InlineMath math="A" /> の中心 <InlineMath math="Z(A) = \{z \mid za = az \ (a \in A)\}" /> への単射環準同型の組を、<InlineMath math="k" /> 上の<b>多元環</b>（<InlineMath math="k" />-代数、algebra）という。<InlineMath math="A" /> は <InlineMath math="k" />-ベクトル空間となり、その次元を <InlineMath math="\dim_k A" /> と書く。</p>
                <p className="mt-2">(2) <InlineMath math="A \neq 0" /> で、両側イデアルが <InlineMath math="0" /> と <InlineMath math="A" /> だけである環を<b>単純環</b>（simple ring）という。</p>
                <p className="mt-2">(3) 有限次元の <InlineMath math="k" />-多元環 <InlineMath math="A" /> が単純環で</p>
                <BlockMath math="Z(A) = k" />
                <p>を満たすとき、<b>中心的単純環</b>（central simple algebra）という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 12.3-1 (<InlineMath math="M_n(k)" /> は中心的単純環)</span>}>
                <p><InlineMath math="A = M_n(k)" /> は <InlineMath math="\dim_k A = n^2" /> の多元環である。Example 12.1-2 の計算より、すべての行列単位と可換な行列はスカラー行列なので <InlineMath math="Z(A) = k" /> である。<InlineMath math="I" /> を <InlineMath math="0" /> でない両側イデアルとし、<InlineMath math="X \in I" /> の成分 <InlineMath math="x_{pq} \neq 0" /> をとる。行列単位の積の規則 <InlineMath math="E_{ab}E_{cd} = \delta_{bc}E_{ad}" /> より</p>
                <BlockMath math="E_{ip} X E_{qj} = x_{pq} E_{ij}" />
                <p>なので <InlineMath math="E_{ij} \in I" /> がすべての <InlineMath math="i, j" /> で成り立ち、<InlineMath math="I = A" /> である。よって <InlineMath math="M_n(k)" /> は中心的単純環である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                行列環以外の重要な例が四元数環です。以下、<InlineMath math="k" /> の標数は <InlineMath math="2" /> でないとします。
            </p>

            <ContentBox type="definition" title="Definition 12.3-2 (四元数環)">
                <p><InlineMath math="a, b \in k^\times" /> とする。<InlineMath math="1, i, j, ij" /> を基底とする 4 次元の <InlineMath math="k" />-多元環で、</p>
                <BlockMath math="i^2 = a, \quad j^2 = b, \quad ij = -ji" />
                <p>を満たすものを<b>四元数環</b>（quaternion algebra）といい <InlineMath math="(a, b)_k" /> と書く。基底の元どうしの積はこの関係から決まり、それを双線形に延長して積を定める（このような多元環が存在することは、行列による実現などで確かめられる）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.3-2 (ハミルトンの四元数と行列環)">
                <p>(1) <InlineMath math="(-1, -1)_{\mathbb{R}}" /> はハミルトンの四元数体 <InlineMath math="\mathbb{H}" /> である。<InlineMath math="q = \alpha + \beta i + \gamma j + \delta ij" /> の共役を <InlineMath math="\bar{q} = \alpha - \beta i - \gamma j - \delta ij" /> とすると <InlineMath math="q\bar{q} = \alpha^2 + \beta^2 + \gamma^2 + \delta^2" /> であり、<InlineMath math="q \neq 0" /> なら <InlineMath math="\bar{q}/(q\bar{q})" /> が逆元になる。よって <InlineMath math="\mathbb{H}" /> は斜体である。</p>
                <p className="mt-2">(2) <InlineMath math="(1, 1)_k \cong M_2(k)" /> である。実際</p>
                <BlockMath math="I = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \quad J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" />
                <p>とおくと <InlineMath math="I^2 = J^2 = E" />（単位行列）、<InlineMath math="IJ = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = -JI" /> である。<InlineMath math="E, I" /> は対角行列を、<InlineMath math="J, IJ" /> は非対角行列を張る（<InlineMath math="J + IJ = 2E_{12}" />、<InlineMath math="J - IJ = 2E_{21}" />）ので、<InlineMath math="E, I, J, IJ" /> は <InlineMath math="M_2(k)" /> の基底である。よって <InlineMath math="1, i, j, ij" /> をこれらに送る写像は多元環の同型である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                四元数環は常に中心的単純環です。証明では、基底の元との交換関係を使って中心と両側イデアルを調べます。
            </p>

            <ContentBox type="proposition" title="Proposition 12.3-1 (四元数環は中心的単純環)">
                <p>標数が <InlineMath math="2" /> でない体 <InlineMath math="k" /> 上の四元数環 <InlineMath math="A = (a, b)_k" /> は、4 次元の中心的単純環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>関係式から <InlineMath math="i(ij) = aj" />、<InlineMath math="(ij)i = -aj" />、<InlineMath math="j(ij) = -bi" />、<InlineMath math="(ij)j = bi" /> となる。よって <InlineMath math="i" /> は <InlineMath math="1, i" /> と可換で <InlineMath math="j, ij" /> と反可換であり、<InlineMath math="j" /> は <InlineMath math="1, j" /> と可換で <InlineMath math="i, ij" /> と反可換である。</p>
                <p className="mt-2">中心：<InlineMath math="z = \alpha + \beta i + \gamma j + \delta ij" /> が中心にあれば、<InlineMath math="0 = iz - zi = 2\gamma ij + 2\delta aj" /> より <InlineMath math="\gamma = \delta = 0" />、<InlineMath math="0 = jz - zj = -2\beta ij" /> より <InlineMath math="\beta = 0" /> である。よって <InlineMath math="Z(A) = k" /> である。</p>
                <p className="mt-2">単純性：<InlineMath math="0 \neq z \in I" />（<InlineMath math="I" /> は両側イデアル）とする。上の交換関係から</p>
                <BlockMath math="z + a^{-1} i z i = 2(\alpha + \beta i)" />
                <p>であり、同様に <InlineMath math="w = \alpha + \beta i" /> について <InlineMath math="w + b^{-1} j w j = 2\alpha" /> である。よって <InlineMath math="4\alpha \in I" /> である。<InlineMath math="z" /> の代わりに <InlineMath math="iz, jz, (ij)z \in I" /> を使うと、それらの <InlineMath math="1" /> の係数は <InlineMath math="a\beta, b\gamma, -ab\delta" /> なので、<InlineMath math="z \neq 0" /> ならいずれかの元で <InlineMath math="1" /> の係数が <InlineMath math="0" /> でない。その係数を <InlineMath math="c" /> とすると <InlineMath math="4c \in I" /> は <InlineMath math="k^\times" /> の元、すなわち単元なので、<InlineMath math="I = A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">構造とスコレム＝ネーターの定理</h2>

            <p className="leading-relaxed">
                中心的単純環は、アルティン＝ウェダーバーンの定理によって斜体上の行列環として表されます。
            </p>

            <ContentBox type="proposition" title="Proposition 12.3-2 (中心的単純環の構造)">
                <p><InlineMath math="k" /> 上の中心的単純環 <InlineMath math="A" /> は、ある正の整数 <InlineMath math="n" /> と、中心が <InlineMath math="k" /> である有限次元の斜体 <InlineMath math="D" />（<b>中心的斜体</b>）によって <InlineMath math="A \cong M_n(D)" /> と表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> は有限次元なので、<InlineMath math="0" /> でない左イデアルのうち次元が最小のものは極小左イデアルであり、極小左イデアルが存在する。極小左イデアル全体の和を <InlineMath math="N" /> とする。極小左イデアル <InlineMath math="L" /> と <InlineMath math="a \in A" /> について、<InlineMath math="x \mapsto xa" /> は左加群の準同型 <InlineMath math="L \to La" /> なので、<InlineMath math="La" /> は <InlineMath math="0" /> か <InlineMath math="L" /> と同型な極小左イデアルである。よって <InlineMath math="Na \subset N" /> で、<InlineMath math="N" /> は <InlineMath math="0" /> でない両側イデアルであり、単純性から <InlineMath math="N = A" /> である。Theorem 12.1-1 より <InlineMath math="A" /> は半単純環であり、Theorem 12.2-1 より <InlineMath math="\displaystyle A \cong \prod_l M_{n_l}(D_l)" /> となる。各因子は両側イデアルなので、単純性から因子は 1 個である。<InlineMath math="M_n(D)" /> の中心は <InlineMath math="D" /> の中心の元のスカラー行列なので（Example 12.3-1 と同じ計算）、<InlineMath math="Z(D) \cong Z(A) = k" /> であり、<InlineMath math="D" /> はスカラー行列として <InlineMath math="A" /> に含まれるので有限次元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{R}" /> 上の四元数環で、2 つの場合を比べてみます。
            </p>

            <ContentBox type="example" title={<span>Example 12.3-3 (<InlineMath math="\mathbb{H}" /> と <InlineMath math="M_2(\mathbb{R})" />)</span>}>
                <p><InlineMath math="\mathbb{H}" /> と <InlineMath math="M_2(\mathbb{R})" /> はともに <InlineMath math="\mathbb{R}" /> 上 4 次元の中心的単純環である。<InlineMath math="\mathbb{H}" /> は斜体なので Proposition 12.3-2 の表示は <InlineMath math="n = 1" />、<InlineMath math="D = \mathbb{H}" /> である。<InlineMath math="M_2(\mathbb{R})" /> は <InlineMath math="E_{11}E_{22} = 0" /> という零因子をもつので斜体でなく、表示は <InlineMath math="n = 2" />、<InlineMath math="D = \mathbb{R}" /> である。零因子の有無が異なるので、両者は同型でない。一般に <InlineMath math="\mathbb{R}" /> 上の四元数環 <InlineMath math="(a, b)_{\mathbb{R}}" /> は、<InlineMath math="a, b" /> がともに負なら <InlineMath math="\mathbb{H}" /> に、そうでなければ <InlineMath math="M_2(\mathbb{R})" /> に同型である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                中心的単純環の重要な性質として、部分環の埋め込みが共役を除いて一意であることが挙げられます。ここでは主張と証明の概略を述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 12.3-1 (スコレム＝ネーターの定理)">
                <p><InlineMath math="A" /> を <InlineMath math="k" /> 上の中心的単純環、<InlineMath math="B" /> を有限次元の単純 <InlineMath math="k" />-多元環とし、<InlineMath math="f, g : B \to A" /> を <InlineMath math="k" />-多元環の準同型とする。このとき、<InlineMath math="A" /> の単元 <InlineMath math="u" /> で、すべての <InlineMath math="b \in B" /> について</p>
                <BlockMath math="g(b) = u f(b) u^{-1}" />
                <p>を満たすものが存在する。特に、中心的単純環の <InlineMath math="k" />-多元環としての自己同型はすべて内部自己同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）<InlineMath math="A" /> を、<InlineMath math="b \otimes c" /> が <InlineMath math="x \mapsto f(b)xc" /> として作用する加群 <InlineMath math="A_f" /> と、<InlineMath math="x \mapsto g(b)xc" /> として作用する加群 <InlineMath math="A_g" /> とみなす。ここで <InlineMath math="B \otimes_k A^{\mathrm{op}}" /> は §12.4 で定義するテンソル積で、<InlineMath math="B" /> が単純、<InlineMath math="A^{\mathrm{op}}" /> が中心的単純なので単純環になる。単純な有限次元多元環上の加群は 1 つの単純加群の直和（Theorem 12.2-1 と Proposition 12.2-1）なので、次元が等しい加群は同型である。<InlineMath math="A_f" /> と <InlineMath math="A_g" /> はともに <InlineMath math="\dim_k A" /> 次元なので同型 <InlineMath math="\varphi : A_f \to A_g" /> がある。<InlineMath math="A^{\mathrm{op}}" /> の作用との可換性から <InlineMath math="\varphi(x) = \varphi(1)x" /> となり、<InlineMath math="u = \varphi(1)" /> は単元で、<InlineMath math="B" /> の作用との可換性 <InlineMath math="\varphi(f(b)) = g(b)\varphi(1)" /> が <InlineMath math="uf(b) = g(b)u" /> を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理を行列環と四元数体に適用してみます。
            </p>

            <ContentBox type="example" title="Example 12.3-4 (内部自己同型の例)">
                <p>(1) <InlineMath math="M_n(k)" /> の <InlineMath math="k" />-多元環としての自己同型 <InlineMath math="\sigma" /> に、<InlineMath math="B = A = M_n(k)" />、<InlineMath math="f = \mathrm{id}" />、<InlineMath math="g = \sigma" /> として定理を適用すると、可逆行列 <InlineMath math="P" /> で <InlineMath math="\sigma(X) = PXP^{-1}" /> となるものがある。すなわち行列環の自己同型は共役に限る。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{H}" /> において、<InlineMath math="i" /> と <InlineMath math="j" /> はともに <InlineMath math="x^2 = -1" /> を満たすので、<InlineMath math="B = \mathbb{R}[x]/(x^2 + 1) \cong \mathbb{C}" /> からの 2 つの埋め込み <InlineMath math="x \mapsto i" />、<InlineMath math="x \mapsto j" /> が定理の仮定を満たす。実際 <InlineMath math="u = i + j" /> とすると</p>
                <BlockMath math="\begin{aligned} ui &= i^2 + ji = -1 - ij \\ ju &= ji + j^2 = -ij - 1 \end{aligned}" />
                <p>なので <InlineMath math="ui = ju" /> であり、<InlineMath math="u\bar{u} = 2 \neq 0" /> より <InlineMath math="u" /> は単元なので <InlineMath math="uiu^{-1} = j" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{R}" /> 上の中心的斜体については、完全な分類が知られています。
            </p>

            <ContentBox type="remark" title="フロベニウスの定理">
                <p>フロベニウス（1878 年）は、<InlineMath math="\mathbb{R}" /> 上の有限次元の斜体が <InlineMath math="\mathbb{R}" />、<InlineMath math="\mathbb{C}" />、<InlineMath math="\mathbb{H}" /> の 3 つに限られることを証明しました。このうち中心が <InlineMath math="\mathbb{R}" /> であるのは <InlineMath math="\mathbb{R}" /> と <InlineMath math="\mathbb{H}" /> です。したがって Proposition 12.3-2 より、<InlineMath math="\mathbb{R}" /> 上の中心的単純環は <InlineMath math="M_n(\mathbb{R})" /> か <InlineMath math="M_n(\mathbb{H})" /> のいずれかになります。この事実は次節で <InlineMath math="\mathbb{R}" /> のブラウアー群を求めるときに使います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§12.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限次元の <InlineMath math="k" />-多元環で、単純かつ中心が <InlineMath math="k" /> であるものを中心的単純環という。<InlineMath math="M_n(k)" /> と四元数環 <InlineMath math="(a, b)_k" /> は中心的単純環である。</li>
                    <li><InlineMath math="(-1, -1)_{\mathbb{R}} = \mathbb{H}" /> は斜体であり、<InlineMath math="(1, 1)_k \cong M_2(k)" /> である。</li>
                    <li>中心的単純環は中心的斜体 <InlineMath math="D" /> 上の行列環 <InlineMath math="M_n(D)" /> と同型である。</li>
                    <li>スコレム＝ネーターの定理：単純部分環の埋め込みは共役を除いて一意であり、中心的単純環の自己同型は内部自己同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
