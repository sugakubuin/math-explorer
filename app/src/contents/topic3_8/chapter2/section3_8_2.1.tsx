import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FixedPointSet() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第 1 章では、点 <InlineMath math="x" /> を固定して「<InlineMath math="x" /> を動かさない元」を集めた固定部分群を考えました。この章では見方を入れ替え、群の元 <InlineMath math="g" /> を固定して「<InlineMath math="g" /> が動かさない点」を集めます。この 2 つの見方を突き合わせる二重の数え上げが、次の §2.2 で証明するバーンサイドの補題の核心です。バーンサイドの補題は、対称性で同一視したときの「本質的に異なるもの」の個数を数える公式で、§2.3 でネックレスや立体の塗り分けに応用します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不動点集合の定義</h2>

            <p className="leading-relaxed">
                群の 1 つの元が動かさない点の全体に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (不動点集合)">
                <p>群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとする。<InlineMath math="g \in G" /> について</p>
                <BlockMath math="X^g = \{x \in X \mid g \cdot x = x\}" />
                <p>を <InlineMath math="g" /> の<b>不動点集合（fixed-point set）</b>という。<InlineMath math="\mathrm{Fix}(g)" /> とも書く。§1.4 の <InlineMath math="X^G" />（すべての元で固定される点の集合）は <InlineMath math="\displaystyle X^G = \bigcap_{g \in G} X^g" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.1-1 (<InlineMath math="S_3" /> の各元の不動点集合)</span>}>
                <p><InlineMath math="S_3" /> を <InlineMath math="X = \{1, 2, 3\}" /> に自然に作用させる。</p>
                <p>(1) 恒等置換はすべての点を固定するので <InlineMath math="X^e = X" />、<InlineMath math="|X^e| = 3" /> である。</p>
                <p>(2) 互換 <InlineMath math="(1\,2)" /> は 3 だけを固定するので <InlineMath math="X^{(1\,2)} = \{3\}" /> である。他の互換も 1 点ずつ固定する。</p>
                <p>(3) 3-巡回置換 <InlineMath math="(1\,2\,3)" /> はどの点も動かすので <InlineMath math="X^{(1\,2\,3)} = \emptyset" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.1-1 で、互換どうしは不動点の個数が等しくなりました。これは互換どうしが共役であることの帰結です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (共役な元の不動点集合)">
                <p>すべての <InlineMath math="g, h \in G" /> について</p>
                <BlockMath math="X^{hgh^{-1}} = h \cdot X^g = \{h \cdot x \mid x \in X^g\}" />
                <p>が成り立つ。とくに、共役な元の不動点集合の大きさは等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y \in X" /> について <InlineMath math="x = h^{-1} \cdot y" /> とおくと、作用の条件より</p>
                <BlockMath math="\begin{aligned} (hgh^{-1}) \cdot y = y &\iff h \cdot (g \cdot x) = h \cdot x \\ &\iff g \cdot x = x \end{aligned}" />
                <p>である（最後の同値は両辺に <InlineMath math="h^{-1}" /> を作用させて得る）。よって <InlineMath math="y \in X^{hgh^{-1}}" /> であることは <InlineMath math="h^{-1} \cdot y \in X^g" />、すなわち <InlineMath math="y \in h \cdot X^g" /> と同値である。写像 <InlineMath math="x \mapsto h \cdot x" /> は全単射（逆写像は <InlineMath math="h^{-1}" /> の作用）なので、<InlineMath math="|X^{hgh^{-1}}| = |X^g|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題により、不動点の個数は共役類ごとに計算すれば十分です。対称群では共役類が巡回型で決まるので、計算はとくに簡単です。
            </p>

            <ContentBox type="example" title="Example 2.1-2 (置換の不動点の個数)">
                <p><InlineMath math="S_n" /> を <InlineMath math="\{1, \ldots, n\}" /> に自然に作用させると、<InlineMath math="|X^\sigma|" /> は <InlineMath math="\sigma" /> の巡回置換分解に現れる長さ 1 の巡回置換の個数である。たとえば <InlineMath math="S_4" /> では</p>
                <BlockMath math="\begin{aligned} |X^{(1\,2)}| &= 2, \quad |X^{(1\,2\,3)}| = 1, \\ |X^{(1\,2)(3\,4)}| &= 0, \quad |X^{(1\,2\,3\,4)}| = 0 \end{aligned}" />
                <p>である。これらの値は巡回型だけで決まり、2-8 群論I の Theorem 7.1-3 より巡回型が等しい置換は共役なので、Proposition 2.1-1 と整合している。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二重の数え上げ</h2>

            <p className="leading-relaxed">
                「<InlineMath math="g" /> が <InlineMath math="x" /> を固定する」という関係を満たす組 <InlineMath math="(g, x)" /> を数えるのに、<InlineMath math="g" /> ごとに数える方法と <InlineMath math="x" /> ごとに数える方法があります。前者は不動点集合、後者は固定部分群の大きさの和になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (不動点と固定部分群の二重の数え上げ)">
                <p>有限群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用しているとき</p>
                <BlockMath math="\sum_{g \in G} |X^g| = \sum_{x \in X} |G_x|" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>集合 <InlineMath math="F = \{(g, x) \in G \times X \mid g \cdot x = x\}" /> の元の個数を 2 通りに数える。<InlineMath math="g" /> を固定すると、<InlineMath math="(g, x) \in F" /> となる <InlineMath math="x" /> の全体は <InlineMath math="X^g" /> なので、<InlineMath math="\displaystyle |F| = \sum_g |X^g|" /> である。<InlineMath math="x" /> を固定すると、<InlineMath math="(g, x) \in F" /> となる <InlineMath math="g" /> の全体は <InlineMath math="G_x" /> なので、<InlineMath math="\displaystyle |F| = \sum_x |G_x|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                正方形の頂点への作用で、両辺を実際に計算してみます。
            </p>

            <ContentBox type="example" title="Example 2.1-3 (正方形の頂点への作用の不動点)">
                <p><InlineMath math="D_4" /> を正方形の頂点 <InlineMath math="X = \{0, 1, 2, 3\}" /> に作用させる（<InlineMath math="r(x) = x + 1" />、<InlineMath math="s(x) = -x" />、<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> の計算）。8 個の元の不動点の個数は次のとおりである。</p>
                <p>(1) 回転 <InlineMath math="e, r, r^2, r^3" />：<InlineMath math="r^k(x) = x + k" /> は <InlineMath math="k \neq 0" /> なら点を固定しないので、<InlineMath math="|X^e| = 4" />、<InlineMath math="|X^r| = |X^{r^2}| = |X^{r^3}| = 0" />。</p>
                <p>(2) 鏡映 <InlineMath math="r^ks(x) = -x + k" />：<InlineMath math="2x = k" /> の解が不動点である。<InlineMath math="k = 0" /> なら <InlineMath math="x = 0, 2" />、<InlineMath math="k = 2" /> なら <InlineMath math="x = 1, 3" /> の 2 点ずつ（対角線に関する鏡映）、<InlineMath math="k = 1, 3" /> なら解なし（辺の中点を通る直線に関する鏡映）である。</p>
                <p>よって <InlineMath math="\displaystyle \sum_g |X^g| = 4 + 0 + 0 + 0 + 2 + 0 + 2 + 0 = 8" /> である。一方、Example 1.3-2 (2) より各頂点の固定部分群の位数は 2 なので、<InlineMath math="\displaystyle \sum_x |G_x| = 4 \times 2 = 8" /> となり、Proposition 2.1-2 が確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                不動点の個数を群の元の関数とみると、表現論の重要な概念につながります。
            </p>

            <ContentBox type="remark" title="不動点の個数と指標">
                <p>関数 <InlineMath math="\chi(g) = |X^g|" /> は、置換表現 <InlineMath math="\rho : G \to S_X" /> を置換行列の表現とみたときの行列のトレース（対角成分の和）に等しくなります。置換行列の対角成分は、点が固定されるところだけ 1 になるからです。Proposition 2.1-1 は、この関数が共役類の上で一定であること（類関数であること）を述べています。表現のトレースを並べたものを<b>指標</b>といい、群の表現を調べる最も強力な道具です。指標の理論は表現論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「不動点集合」を学びました。大切な点を次に整理します。続く §2.2 では「バーンサイドの補題」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>元 <InlineMath math="g" /> が固定する点全体 <InlineMath math="X^g" /> を不動点集合という。</li>
                    <li>共役な元の不動点集合は <InlineMath math="X^{hgh^{-1}} = h \cdot X^g" /> の関係にあり、大きさが等しい。</li>
                    <li>組 <InlineMath math="(g, x)" /> を 2 通りに数えると <InlineMath math="\displaystyle \sum_g |X^g| = \sum_x |G_x|" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
