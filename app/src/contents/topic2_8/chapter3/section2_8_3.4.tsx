import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IndexOfSubgroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.2 では、部分群の指数を剰余類の個数として定義しました。本節では、指数そのものの性質を調べます。部分群の列に沿って指数が掛け算で振る舞うこと、指数が <InlineMath math="2" /> の部分群では左右の剰余類が一致すること、共通部分の指数が評価できることを示します。指数は無限群でも意味をもつ量なので、以下では <InlineMath math="G" /> を有限群に限りません。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数の乗法性</h2>

            <p>
                ラグランジュの定理の書き方 <InlineMath math="|G| = [G : H]\,|H|" /> は、指数が「位数の比」であることを示しています。部分群が入れ子になっている場合には、指数どうしの間にも掛け算の関係が成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (指数の乗法性)">
                <p><InlineMath math="K \leq H \leq G" /> とし、<InlineMath math="[G : H]" /> と <InlineMath math="[H : K]" /> が有限であるとする。このとき <InlineMath math="[G : K]" /> も有限であり</p>
                <BlockMath math="[G : K] = [G : H]\,[H : K]" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> の <InlineMath math="H" /> による左剰余類の代表を <InlineMath math="g_1, \ldots, g_m" />（<InlineMath math="m = [G : H]" />）、<InlineMath math="H" /> の <InlineMath math="K" /> による左剰余類の代表を <InlineMath math="h_1, \ldots, h_n" />（<InlineMath math="n = [H : K]" />）とする。<InlineMath math="mn" /> 個の左剰余類 <InlineMath math="g_i h_j K" /> が、<InlineMath math="G" /> の <InlineMath math="K" /> による左剰余類全体にちょうど一致し、互いに異なることを示す。</p>
                <p className="mt-2">覆うこと：<InlineMath math="x \in G" /> とする。<InlineMath math="x" /> はある <InlineMath math="g_iH" /> に属するので <InlineMath math="g_i^{-1}x \in H" /> であり、これはある <InlineMath math="h_jK" /> に属する。よって <InlineMath math="x \in g_i h_j K" /> であり、<InlineMath math="xK = g_i h_j K" /> である。</p>
                <p className="mt-2">異なること：<InlineMath math="g_i h_j K = g_{i'} h_{j'} K" /> とする。<InlineMath math="h_jK \subset H" /> なので、左辺は <InlineMath math="g_iH" /> に含まれ、右辺は <InlineMath math="g_{i'}H" /> に含まれる。共通の元をもつので <InlineMath math="g_iH \cap g_{i'}H \neq \emptyset" /> であり、Corollary 3.1-1 より <InlineMath math="g_iH = g_{i'}H" />、すなわち <InlineMath math="i = i'" /> である。両辺に左から <InlineMath math="g_i^{-1}" /> を掛けると <InlineMath math="h_jK = h_{j'}K" /> であり、<InlineMath math="j = j'" /> である。</p>
                <p className="mt-2">以上より <InlineMath math="[G : K] = mn" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                無限群でも成り立つことを、整数の例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 3.4-1 (<InlineMath math="\mathbb{Z} \supset 2\mathbb{Z} \supset 6\mathbb{Z}" />)</span>}>
                <p><InlineMath math="[\mathbb{Z} : 2\mathbb{Z}] = 2" /> である。<InlineMath math="2\mathbb{Z}" /> の <InlineMath math="6\mathbb{Z}" /> による剰余類は <InlineMath math="0 + 6\mathbb{Z}" />、<InlineMath math="2 + 6\mathbb{Z}" />、<InlineMath math="4 + 6\mathbb{Z}" /> の 3 個なので <InlineMath math="[2\mathbb{Z} : 6\mathbb{Z}] = 3" /> である。Proposition 3.4-1 より <InlineMath math="[\mathbb{Z} : 6\mathbb{Z}] = 2 \times 3 = 6" /> であり、Example 3.2-1 (1) と一致する。証明の剰余類 <InlineMath math="g_i h_j + 6\mathbb{Z}" /> は、<InlineMath math="g_i \in \{0, 1\}" />、<InlineMath math="h_j \in \{0, 2, 4\}" /> の和 <InlineMath math="0, 2, 4, 1, 3, 5" /> を代表とする 6 個である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数 2 の部分群</h2>

            <p>
                Example 3.1-2 で見たように、左剰余類と右剰余類は一般には一致しません。ところが指数が <InlineMath math="2" /> の場合には、かならず一致します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (指数 2 の部分群)">
                <p><InlineMath math="H \leq G" /> が <InlineMath math="[G : H] = 2" /> をみたすならば、すべての <InlineMath math="g \in G" /> について</p>
                <BlockMath math="gH = Hg" />
                <p>が成り立つ。さらに <InlineMath math="g \notin H" /> のとき <InlineMath math="gH = Hg = G \setminus H" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g \in H" /> なら <InlineMath math="gH = H = Hg" /> である（<InlineMath math="H" /> は積で閉じ、<InlineMath math="H = g(g^{-1}H) \subset gH" />、右も同様）。</p>
                <p className="mt-2"><InlineMath math="g \notin H" /> とする。左剰余類はちょうど 2 個あり、そのうち一つは <InlineMath math="H = eH" /> である。<InlineMath math="g \in gH" /> かつ <InlineMath math="g \notin H" /> なので <InlineMath math="gH \neq H" /> であり、剰余類は <InlineMath math="G" /> の分割をなすので <InlineMath math="gH = G \setminus H" /> である。右剰余類についても、Proposition 3.1-3 よりちょうど 2 個あり、同様に <InlineMath math="Hg = G \setminus H" /> である。よって <InlineMath math="gH = Hg" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="S_3" /> の中で、指数 <InlineMath math="2" /> の部分群と指数 <InlineMath math="3" /> の部分群を比べます。
            </p>

            <ContentBox type="example" title={<span>Example 3.4-2 (<InlineMath math="S_3" /> の指数 2 の部分群)</span>}>
                <p><InlineMath math="N = \langle (1\,2\,3) \rangle = \{e, (1\,2\,3), (1\,3\,2)\}" /> は <InlineMath math="S_3" /> で指数 <InlineMath math="6/3 = 2" /> である。Example 1.4-2 より <InlineMath math="(1\,2)(1\,2\,3) = (2\,3)" />、<InlineMath math="(1\,2)(1\,3\,2) = (1\,3)" /> なので</p>
                <BlockMath math="(1\,2)N = \{(1\,2), (2\,3), (1\,3)\}" />
                <p className="mt-2">である。Example 1.4-3、Example 1.4-2 より <InlineMath math="(1\,2\,3)(1\,2) = (1\,3)" />、<InlineMath math="(1\,3\,2)(1\,2) = (2\,3)" /> なので</p>
                <BlockMath math="N(1\,2) = \{(1\,2), (1\,3), (2\,3)\}" />
                <p className="mt-2">である。両者は一致し、どちらも <InlineMath math="S_3 \setminus N" />（互換全体）である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (指数 3 の部分群との比較)">
                <p><InlineMath math="H = \langle (1\,2) \rangle" /> は <InlineMath math="S_3" /> で指数 <InlineMath math="3" /> である。Example 3.1-2 で見たとおり <InlineMath math="(1\,3)H = \{(1\,3), (1\,2\,3)\}" />、<InlineMath math="H(1\,3) = \{(1\,3), (1\,3\,2)\}" /> であり、左右の剰余類は一致しない。指数が <InlineMath math="2" /> であるという仮定は Proposition 3.4-2 に欠かせない。</p>

            </ContentBox>

            <p>
                左右の剰余類がすべて一致する部分群は、群論で特別な役割を果たします。
            </p>

            <ContentBox type="remark" title="左右の剰余類が一致する部分群へ">
                <p>すべての <InlineMath math="g" /> について <InlineMath math="gH = Hg" /> となる部分群を正規部分群といい、§4.1 で定義します。Proposition 3.4-2 は「指数 <InlineMath math="2" /> の部分群は正規部分群である」と言い換えられます。正規部分群に対しては剰余類の集合 <InlineMath math="G/H" /> に自然な群の構造が入り（§4.2）、これが群論の中心的な道具になります。アーベル群ではすべての部分群が正規部分群ですが、非可換群では <InlineMath math="\langle (1\,2) \rangle \leq S_3" /> のように正規でない部分群があります。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共通部分の指数</h2>

            <p>
                二つの部分群の指数がわかっているとき、その共通部分の指数はどのくらいになるでしょうか。剰余類の組を考えると、上からの評価が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-3 (共通部分の指数)">
                <p><InlineMath math="H, K \leq G" /> で <InlineMath math="[G : H]" />、<InlineMath math="[G : K]" /> が有限ならば、<InlineMath math="[G : H \cap K]" /> も有限であり</p>
                <BlockMath math="[G : H \cap K] \leq [G : H]\,[G : K]" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H \cap K" /> の左剰余類 <InlineMath math="g(H \cap K)" /> に、組 <InlineMath math="(gH, gK)" /> を対応させる。<InlineMath math="g, g' \in G" /> について、Corollary 3.1-1 より</p>
                <BlockMath math="g(H \cap K) = g'(H \cap K) \iff g^{-1}g' \in H \cap K" />
                <p className="mt-2">である。右辺は「<InlineMath math="g^{-1}g' \in H" /> かつ <InlineMath math="g^{-1}g' \in K" />」であり、再び Corollary 3.1-1 より「<InlineMath math="gH = g'H" /> かつ <InlineMath math="gK = g'K" />」と同値である。この同値の「<InlineMath math="\Rightarrow" />」の向きは対応が well-defined であること、「<InlineMath math="\Leftarrow" />」の向きは単射であることを意味する。対応先の組は高々 <InlineMath math="[G : H][G : K]" /> 通りなので、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                整数の例では、この評価が等号になるかどうかが、整数論の中国剰余定理と結びつきます。
            </p>

            <ContentBox type="example" title={<span>Example 3.4-4 (<InlineMath math="\mathbb{Z}" /> での共通部分の指数)</span>}>
                <p>(1) <InlineMath math="4\mathbb{Z} \cap 6\mathbb{Z} = 12\mathbb{Z}" />（Example 2.2-5）なので <InlineMath math="[\mathbb{Z} : 4\mathbb{Z} \cap 6\mathbb{Z}] = 12" /> であり、<InlineMath math="[\mathbb{Z} : 4\mathbb{Z}][\mathbb{Z} : 6\mathbb{Z}] = 24" /> より真に小さい。</p>
                <p className="mt-2">(2) <InlineMath math="4\mathbb{Z} \cap 9\mathbb{Z} = 36\mathbb{Z}" /> なので <InlineMath math="[\mathbb{Z} : 4\mathbb{Z} \cap 9\mathbb{Z}] = 36 = 4 \times 9" /> であり、等号が成り立つ。このとき証明の対応 <InlineMath math="x + 36\mathbb{Z} \mapsto (x + 4\mathbb{Z}, x + 9\mathbb{Z})" /> は全単射であり、これは <InlineMath math="\gcd(4, 9) = 1" /> のときの中国剰余定理の主張にほかならない。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「指数」を学びました。大切な点を次に整理します。次の第4章では「正規部分群と商群」を学びます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="K \leq H \leq G" /> で指数が有限なら <InlineMath math="[G : K] = [G : H][H : K]" /> である。これは無限群でも成り立つ。</li>
                    <li>指数 <InlineMath math="2" /> の部分群 <InlineMath math="H" /> では、すべての <InlineMath math="g" /> について <InlineMath math="gH = Hg" /> であり、<InlineMath math="g \notin H" /> なら <InlineMath math="gH = G \setminus H" /> である。</li>
                    <li>指数有限の部分群 <InlineMath math="H, K" /> について <InlineMath math="[G : H \cap K] \leq [G : H][G : K]" /> であり、<InlineMath math="\mathbb{Z}" /> での等号成立は中国剰余定理に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
