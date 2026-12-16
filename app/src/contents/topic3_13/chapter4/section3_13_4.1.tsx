import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FreeProductsAndAmalgamatedProducts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                Chapter 3 では、円周の基本群を直接計算しました。しかし、一般の空間では、空間を 2 つの部分に分けて、それぞれの基本群から全体の基本群を組み立てる方法が必要です。その言語になるのが、群の自由積と融合積です。この節では、群の表示を前提に、この 2 つの構成を定義し、その基本的な性質を調べます。次の §4.2 のファン・カンペンの定理では、空間の貼り合わせが、基本群の融合積に対応することを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自由積</h2>

            <p className="leading-relaxed">
                2 つの群 <InlineMath math="G, H" /> から、両者を「何の関係もなく」貼り合わせた群を作ります。<InlineMath math="G" /> の元と <InlineMath math="H" /> の元は、それぞれの群の中でしか積の関係をもたず、異なる群の元どうしは、一切の関係をもたない、という群です。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (自由積)">
                <p>群 <InlineMath math="G, H" /> に対し、集合 <InlineMath math="G \sqcup H" /> の元を生成元とする自由群を、次の関係で割った群を、<InlineMath math="G" /> と <InlineMath math="H" /> の<b>自由積（free product）</b>といい、<InlineMath math="G * H" /> と書く。</p>
                <p>(1) <InlineMath math="G" /> の元 <InlineMath math="g, g'" /> について、生成元としての積 <InlineMath math="g\,g'" /> が <InlineMath math="G" /> の元 <InlineMath math="gg'" /> に等しい。</p>
                <p>(2) <InlineMath math="H" /> の元 <InlineMath math="h, h'" /> について、同様の関係が成り立つ。</p>
                <p>(3) <InlineMath math="G" /> の単位元 <InlineMath math="e_G" /> と <InlineMath math="H" /> の単位元 <InlineMath math="e_H" /> は、単位元に等しい。</p>
                <p><InlineMath math="g \in G" /> と <InlineMath math="h \in H" /> の像を、同じ記号で書く。これにより、準同型 <InlineMath math="\iota_G : G \to G * H" />、<InlineMath math="\iota_H : H \to G * H" /> が定まる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.1-1 (<InlineMath math="\mathbb{Z} * \mathbb{Z}" /> は自由群)</span>}>
                <p>2 つの無限巡回群 <InlineMath math="\mathbb{Z} = \langle a \rangle" />、<InlineMath math="\mathbb{Z} = \langle b \rangle" /> の自由積 <InlineMath math="\mathbb{Z} * \mathbb{Z}" /> は、<InlineMath math="a, b" /> を生成元とする階数 2 の自由群 <InlineMath math="F_2" /> である。実際、<InlineMath math="\mathbb{Z} * \mathbb{Z}" /> から任意の群 <InlineMath math="K" /> への準同型は、<InlineMath math="a, b" /> の行き先 <InlineMath math="(k_1, k_2) \in K^2" /> を任意に指定すれば、一意に定まる（Proposition 4.1-1）。この性質は、<InlineMath math="a, b" /> を基底とする自由群の定義そのものである。<InlineMath math="a^2 b^{-1} a b^3" /> のように、<InlineMath math="a" /> の冪と <InlineMath math="b" /> の冪が交互に並ぶ語が、<InlineMath math="F_2" /> の元である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Definition 4.1-1 から、写像に関する普遍的な性質が直ちに従います。これは、自由積から他の群への準同型を作るときに、繰り返し使います。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (自由積の普遍性)">
                <p>群 <InlineMath math="K" /> と準同型 <InlineMath math="\alpha : G \to K" />、<InlineMath math="\beta : H \to K" /> に対し、</p>
                <BlockMath math="\Theta \circ \iota_G = \alpha, \qquad \Theta \circ \iota_H = \beta" />
                <p>を満たす準同型 <InlineMath math="\Theta : G * H \to K" /> が、ただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自由群の普遍性により、<InlineMath math="g \mapsto \alpha(g)" />、<InlineMath math="h \mapsto \beta(h)" /> は、<InlineMath math="G \sqcup H" /> を生成元とする自由群から <InlineMath math="K" /> への準同型 <InlineMath math="\tilde{\Theta}" /> を、ただ 1 つ定める。<InlineMath math="\alpha, \beta" /> が準同型であるから、<InlineMath math="\tilde{\Theta}" /> は Definition 4.1-1 の関係 (1)、(2)、(3) を単位元に送り、<InlineMath math="G * H" /> からの準同型 <InlineMath math="\Theta" /> を誘導する。一意性は、<InlineMath math="G * H" /> が <InlineMath math="\iota_G(G) \cup \iota_H(H)" /> で生成されることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                自由積の元を具体的に扱うには、元を表す「語」を、一意的な標準形に直す必要があります。次の定理は、<InlineMath math="G" /> の元と <InlineMath math="H" /> の元が交互に並んだ語が、標準形になることを述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (自由積の正規形)">
                <p><InlineMath math="G" /> の単位元以外の元、または <InlineMath math="H" /> の単位元以外の元を<b>文字</b>という。文字の列 <InlineMath math="(x_1, \ldots, x_k)" />（<InlineMath math="k \geqq 0" />）で、隣り合う 2 つの文字が同じ群に属さないものを、<b>既約語（reduced word）</b>という。<InlineMath math="G * H" /> の任意の元は、既約語の積 <InlineMath math="x_1 x_2 \cdots x_k" /> としてただ 1 通りに表される（空の語は単位元を表す）。特に、<InlineMath math="\iota_G, \iota_H" /> は単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：<InlineMath math="G * H" /> は <InlineMath math="G \cup H" /> で生成されるから、任意の元は文字の積である。隣り合う同じ群の文字は 1 つにまとめ、単位元になった文字は削除すると、有限回で既約語になる。</p>
                <p className="mt-4">一意性：既約語全体の集合を <InlineMath math="W" /> とする。<InlineMath math="W_H'" /> を、空語か、<InlineMath math="H" /> の文字で始まる既約語全体の集合とすると、写像 <InlineMath math="G \times W_H' \to W" /> が、<InlineMath math="g = e_G" /> のとき <InlineMath math="(g, w) \mapsto w" />、<InlineMath math="g \neq e_G" /> のとき <InlineMath math="(g, w) \mapsto (g)\,w" />（<InlineMath math="w" /> の先頭に文字 <InlineMath math="g" /> を付ける）で定まり、全単射である。<InlineMath math="G" /> を、第 1 成分への左乗法で <InlineMath math="G \times W_H'" /> に作用させ、全単射で <InlineMath math="W" /> に移すと、<InlineMath math="G" /> の <InlineMath math="W" /> への作用が得られる。この作用は、<InlineMath math="g \cdot (x_1, \ldots, x_k)" /> を、積 <InlineMath math="g x_1 \cdots x_k" /> を既約語に直したものとして与える。同様に、<InlineMath math="H" /> も <InlineMath math="W" /> に作用する。</p>
                <p className="mt-4">集合 <InlineMath math="W" /> から自分自身への全単射全体は、写像の合成を積として群をなす。これを <InlineMath math="W" /> の<b>対称群</b>といい、<InlineMath math="\mathrm{Sym}(W)" /> と書く（<InlineMath math="W = \{1, \ldots, n\}" /> のときが <InlineMath math="n" /> 次対称群 <InlineMath math="S_n" /> である）。群 <InlineMath math="G" /> の <InlineMath math="W" /> への作用は、各 <InlineMath math="g" /> に全単射 <InlineMath math="w \mapsto g \cdot w" /> を対応させる準同型 <InlineMath math="G \to \mathrm{Sym}(W)" /> と同じものである。この 2 つの作用は、準同型 <InlineMath math="G \to \mathrm{Sym}(W)" />、<InlineMath math="H \to \mathrm{Sym}(W)" /> であるから、Proposition 4.1-1 により準同型 <InlineMath math="\Theta : G * H \to \mathrm{Sym}(W)" /> が定まる。既約語 <InlineMath math="(x_1, \ldots, x_k)" /> が表す元を、空語に作用させると、右端の文字から順に先頭に付けられるので、<InlineMath math="\Theta(x_1 \cdots x_k)(\varnothing) = (x_1, \ldots, x_k)" /> である。したがって、異なる既約語は <InlineMath math="G * H" /> の異なる元を表す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.1-2 (有限群の自由積は無限群)">
                <p><InlineMath math="G = \mathbb{Z}/2 = \langle a \rangle" />、<InlineMath math="H = \mathbb{Z}/3 = \langle b \rangle" /> のとき、<InlineMath math="(ab)^n = abab \cdots ab" /> は、長さ <InlineMath math="2n" /> の既約語で、<InlineMath math="n" /> ごとに異なる。したがって <InlineMath math="ab" /> は無限位数の元で、<InlineMath math="\mathbb{Z}/2 * \mathbb{Z}/3" /> は無限群である。同様に、<InlineMath math="\mathbb{Z}/2 * \mathbb{Z}/2" /> も無限群である。また、<InlineMath math="ab" /> と <InlineMath math="ba" /> は異なる既約語であるから、<InlineMath math="ab \neq ba" /> で、可換群の自由積は可換とは限らない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">融合積</h2>

            <p className="leading-relaxed">
                空間を貼り合わせるとき、貼り合わせの部分（共通部分）の基本群が、2 つの空間の基本群の間で「同一視」されます。この同一視を、群の言葉で書いたものが融合積です。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (融合積)">
                <p>群 <InlineMath math="G, H, K" /> と準同型 <InlineMath math="\varphi : K \to G" />、<InlineMath math="\psi : K \to H" /> に対し、</p>
                <BlockMath math="G *_K H = (G * H)\,/\,N" />
                <p>を、<InlineMath math="\varphi" /> と <InlineMath math="\psi" /> に関する<b>融合積（amalgamated product、アマルガム積）</b>という。ここで <InlineMath math="N" /> は、すべての <InlineMath math="k \in K" /> に対する元 <InlineMath math="\varphi(k)\,\psi(k)^{-1}" /> が生成する、<InlineMath math="G * H" /> の正規部分群である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (融合積の例)">
                <p><InlineMath math="K" /> が自明群のとき、<InlineMath math="N" /> は自明で、<InlineMath math="G *_K H = G * H" /> である。<InlineMath math="G = H = \mathbb{Z}" />、<InlineMath math="K = \mathbb{Z}" /> で、<InlineMath math="\varphi(n) = 2n" />、<InlineMath math="\psi(n) = 3n" /> のとき、<InlineMath math="G = \langle a \rangle" />、<InlineMath math="H = \langle b \rangle" /> として、<InlineMath math="N" /> は <InlineMath math="a^2 b^{-3}" /> で生成される。したがって</p>
                <BlockMath math="\mathbb{Z} *_{\mathbb{Z}} \mathbb{Z} = \langle a, b \mid a^2 = b^3 \rangle" />
                <p>である。この群は、§5.4 でトレフォイル結び目の結び目群として現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                融合積も、自由積と同様に、普遍性をもちます。ファン・カンペンの定理の証明では、この性質を用いて、融合積から基本群への準同型を作ります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (融合積の普遍性)">
                <p>群 <InlineMath math="L" /> と準同型 <InlineMath math="\alpha : G \to L" />、<InlineMath math="\beta : H \to L" /> が、<InlineMath math="\alpha \circ \varphi = \beta \circ \psi" /> を満たすとき、<InlineMath math="\alpha" /> と <InlineMath math="\beta" /> が <InlineMath math="G, H" /> から誘導する準同型 <InlineMath math="G *_K H \to L" /> が、ただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.1-1 により、<InlineMath math="\alpha, \beta" /> から準同型 <InlineMath math="\Theta : G * H \to L" /> が定まる。<InlineMath math="\Theta(\varphi(k)\psi(k)^{-1}) = \alpha(\varphi(k))\,\beta(\psi(k))^{-1} = e" /> であるから、<InlineMath math="N \subset \ker \Theta" /> で、<InlineMath math="\Theta" /> は <InlineMath math="G *_K H" /> からの準同型を誘導する。一意性は、<InlineMath math="G *_K H" /> が <InlineMath math="G" /> と <InlineMath math="H" /> の像で生成されることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (融合積の自明な場合と非可換性)">
                <p><InlineMath math="H" /> が自明群のとき、<InlineMath math="G * H = G" /> で、<InlineMath math="G *_K H = G / \langle\!\langle \varphi(K) \rangle\!\rangle" />（<InlineMath math="\varphi(K)" /> を含む最小の正規部分群で割った商群）である。特に、<InlineMath math="G" /> と <InlineMath math="H" /> がともに自明群ならば、融合積も自明群である。</p>
                <p>また、Example 4.1-3 の群 <InlineMath math="\langle a, b \mid a^2 = b^3 \rangle" /> は非可換である。実際、<InlineMath math="a \mapsto (1\ 2)" />、<InlineMath math="b \mapsto (1\ 2\ 3)" /> は、<InlineMath math="a^2, b^3" /> がともに単位元に写るから、Proposition 4.1-2 により、<InlineMath math="3" /> 次対称群 <InlineMath math="S_3" /> への全射準同型を定める。非可換群 <InlineMath math="S_3" /> の準同型像であるから、この群は非可換である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="普遍性と圏論的な意味">
                <p>Proposition 4.1-1 は、自由積が、群の圏における余積（coproduct）であることを意味します。また、Proposition 4.1-2 は、融合積が、群の圏における押し出し（pushout、貼り合わせ）であることを意味します。これらの概念は、圏論で、一般的な枠組みの中で扱います。空間の側では、空間の「和集合」を貼り合わせる操作が押し出しに対応し、基本群が、この押し出しを保つというのが、次節のファン・カンペンの定理の内容です。なお、自由積の部分群は、ある自由群と、各因子の部分群の共役の自由積に分解することが知られています（クロッシュの定理）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「群の自由積」の内容を、次にまとめます。続く §4.2 では「ファン・カンペンの定理」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自由積 <InlineMath math="G * H" /> は、<InlineMath math="G" /> と <InlineMath math="H" /> を、積の関係以外の関係なしに貼り合わせた群で、普遍性をもつ（Definition 4.1-1、Proposition 4.1-1）。</li>
                    <li>自由積の元は、<InlineMath math="G" /> と <InlineMath math="H" /> の文字が交互に並ぶ既約語として、一意的に表される（Theorem 4.1-1）。</li>
                    <li>融合積 <InlineMath math="G *_K H" /> は、<InlineMath math="K" /> を経由して、<InlineMath math="G" /> と <InlineMath math="H" /> を貼り合わせた群で、普遍性をもつ（Definition 4.1-2、Proposition 4.1-2）。</li>
                    <li>自明群との融合積は、商群である（Example 4.1-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
