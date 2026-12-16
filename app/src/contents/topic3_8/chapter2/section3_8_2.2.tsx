import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function BurnsidesLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                正方形の頂点を白と黒で塗る方法は <InlineMath math="2^4 = 16" /> 通りありますが、回転で重なるものを同じとみなすと何通りでしょうか。これは「作用の軌道がいくつあるか」という問題です。軌道を 1 つずつ書き出すのは、対象が大きくなるとすぐに不可能になります。バーンサイドの補題は、軌道の個数を、群の各元の不動点の個数の平均として与えます。各元の不動点は、多くの場合簡単に数えられます。この節では補題を証明し、彩色の数え上げに使える形に整えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">補題の主張と証明</h2>

            <p className="leading-relaxed">
                Proposition 2.1-2 の二重の数え上げに、軌道・固定部分群定理（Theorem 1.4-1）を組み合わせます。1 つの軌道の上で固定部分群の位数を足し合わせると、ちょうど <InlineMath math="|G|" /> になるのが鍵です。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (バーンサイドの補題)">
                <p>有限群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用しているとき、軌道の個数 <InlineMath math="|X/G|" /> は</p>
                <BlockMath math="|X/G| = \frac{1}{|G|}\sum_{g \in G}|X^g|" />
                <p>で与えられる。これを<b>バーンサイドの補題（Burnside's lemma）</b>または<b>コーシー＝フロベニウスの補題</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.1-2 と Theorem 1.4-1 より</p>
                <BlockMath math="\sum_{g \in G}|X^g| = \sum_{x \in X}|G_x| = \sum_{x \in X}\frac{|G|}{|G \cdot x|}" />
                <p>である。右辺の和を軌道ごとにまとめる。軌道 <InlineMath math="\mathcal{O}" /> に属する <InlineMath math="x" /> については <InlineMath math="G \cdot x = \mathcal{O}" /> なので</p>
                <BlockMath math="\sum_{x \in \mathcal{O}}\frac{|G|}{|G \cdot x|} = |\mathcal{O}| \cdot \frac{|G|}{|\mathcal{O}|} = |G|" />
                <p>である。軌道分解（Proposition 1.2-1）より <InlineMath math="X" /> は軌道の非交和なので、全体の和は <InlineMath math="|G| \cdot |X/G|" /> となる。両辺を <InlineMath math="|G|" /> で割れば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                まず、答えがわかっている場合で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.2-1 (正方形の頂点の軌道の個数)">
                <p><InlineMath math="D_4" /> の正方形の頂点への作用では、Example 2.1-3 より <InlineMath math="\displaystyle \sum_g |X^g| = 8" /> なので、軌道の個数は <InlineMath math="8/8 = 1" /> である。これは作用が推移的である（Example 1.2-1 (2)）ことと一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                推移的な作用では、不動点の個数の平均がちょうど 1 になります。ここから、群の元についての面白い存在定理が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 2.2-1 (ジョルダンの定理)">
                <p>有限群 <InlineMath math="G" /> が <InlineMath math="|X| \geq 2" /> である有限集合 <InlineMath math="X" /> に推移的に作用しているとき、不動点をもたない元 <InlineMath math="g \in G" />（<InlineMath math="X^g = \emptyset" />）が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>推移的なので軌道は 1 つであり、Theorem 2.2-1 より <InlineMath math="\displaystyle \sum_g |X^g| = |G|" /> である。すべての <InlineMath math="g" /> で <InlineMath math="|X^g| \geq 1" /> と仮定すると、<InlineMath math="|X^e| = |X| \geq 2" /> と合わせて</p>
                <BlockMath math="\sum_{g \in G}|X^g| \geq 2 + (|G| - 1) = |G| + 1" />
                <p>となり矛盾する。よって <InlineMath math="|X^g| = 0" /> となる <InlineMath math="g" /> が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                対称群に当てはめると、確率論的な解釈も得られます。
            </p>

            <ContentBox type="example" title="Example 2.2-2 (でたらめな置換の不動点の平均)">
                <p><InlineMath math="S_n" /> の自然な作用は推移的なので、Theorem 2.2-1 より</p>
                <BlockMath math="\frac{1}{n!}\sum_{\sigma \in S_n}|X^\sigma| = 1" />
                <p>である。つまり、<InlineMath math="n!" /> 個の置換から 1 つを等確率で選ぶと、不動点の個数の期待値は <InlineMath math="n" /> によらず 1 である。<InlineMath math="n = 3" /> なら Example 2.1-1 より <InlineMath math="(3 + 1 + 1 + 1 + 0 + 0)/6 = 1" /> となる。また Corollary 2.2-1 より、<InlineMath math="n \geq 2" /> なら不動点のない置換（<b>完全順列（derangement）</b>）が存在する。たとえば <InlineMath math="(1\,2\,\cdots\,n)" /> がそうである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">彩色の数え上げ</h2>

            <p className="leading-relaxed">
                数え上げの典型的な問題は、図形の各部分（頂点、辺、面など）を何色かで塗り分け、対称性で重なるものを同一視するというものです。このとき群は、部分の集合 <InlineMath math="Y" /> への作用を通じて、塗り方の集合に作用します。塗り方を写像 <InlineMath math="f : Y \to C" />（<InlineMath math="C" /> は色の集合）とみなし、<InlineMath math="g" /> で図形を動かしたときの塗り方を <InlineMath math="(g \cdot f)(y) = f(g^{-1} \cdot y)" /> と定めます。<InlineMath math="g^{-1}" /> が現れるのは、「<InlineMath math="g" /> で移った先の部分 <InlineMath math="y" /> の色は、移る前の部分 <InlineMath math="g^{-1} \cdot y" /> の色」だからで、これにより左作用の条件 <InlineMath math="(gh) \cdot f = g \cdot (h \cdot f)" /> が成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (彩色の不動点の個数)">
                <p>有限群 <InlineMath math="G" /> が有限集合 <InlineMath math="Y" /> に作用し、<InlineMath math="C" /> を <InlineMath math="k" /> 個の色の集合とする。写像 <InlineMath math="Y \to C" /> 全体の集合 <InlineMath math="X" /> に <InlineMath math="(g \cdot f)(y) = f(g^{-1} \cdot y)" /> で <InlineMath math="G" /> を作用させると</p>
                <BlockMath math="|X^g| = k^{c(g)}" />
                <p>が成り立つ。ここで <InlineMath math="c(g)" /> は、<InlineMath math="g" /> が <InlineMath math="Y" /> 上に定める置換の巡回置換分解における巡回置換の個数（長さ 1 のものも含む）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず作用であることを確かめる。<InlineMath math="e \cdot f = f" /> は明らかで、</p>
                <BlockMath math="\begin{aligned} (g \cdot (h \cdot f))(y) &= (h \cdot f)(g^{-1} \cdot y) = f(h^{-1}g^{-1} \cdot y) \\ &= ((gh) \cdot f)(y) \end{aligned}" />
                <p>である。次に、<InlineMath math="g \cdot f = f" /> はすべての <InlineMath math="y" /> で <InlineMath math="f(g^{-1} \cdot y) = f(y)" />、すなわち <InlineMath math="f(y) = f(g \cdot y)" /> と同値である。これは <InlineMath math="f" /> が巡回群 <InlineMath math="\langle g \rangle" /> の <InlineMath math="Y" /> 上の各軌道で一定であることと同値である。Example 1.2-2 で見たように、この軌道は <InlineMath math="g" /> の巡回置換分解の各巡回置換の台であり、その個数は <InlineMath math="c(g)" /> である。各軌道に独立に <InlineMath math="k" /> 色のどれかを割り当てられるので、<InlineMath math="|X^g| = k^{c(g)}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                冒頭の問題に答えます。
            </p>

            <ContentBox type="example" title="Example 2.2-3 (正方形の頂点の 2 色塗り：回転のみ)">
                <p>正方形の頂点を白と黒の 2 色で塗る。回転群 <InlineMath math="\langle r \rangle = \{e, r, r^2, r^3\}" /> の頂点上の巡回置換分解は</p>
                <BlockMath math="\begin{aligned} e &= (0)(1)(2)(3), \quad r = (0\,1\,2\,3), \\ r^2 &= (0\,2)(1\,3), \quad r^3 = (0\,3\,2\,1) \end{aligned}" />
                <p>なので、<InlineMath math="c" /> の値は <InlineMath math="4, 1, 2, 1" /> である。Proposition 2.2-1 と Theorem 2.2-1 より、回転で重なるものを同一視した塗り方は</p>
                <BlockMath math="\frac{2^4 + 2^1 + 2^2 + 2^1}{4} = \frac{16 + 2 + 4 + 2}{4} = 6" />
                <p>通りである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (正方形の頂点の 2 色塗り：裏返しも同一視)">
                <p>裏返しも許して <InlineMath math="D_4" /> で同一視する。Example 2.1-3 より、鏡映 <InlineMath math="s, r^2s" /> は 2 頂点を固定し残りの 2 頂点を入れ替えるので <InlineMath math="c = 3" />、鏡映 <InlineMath math="rs, r^3s" /> は頂点を 2 組入れ替えるので <InlineMath math="c = 2" /> である。よって</p>
                <BlockMath math="\frac{24 + 2^3 + 2^3 + 2^2 + 2^2}{8} = \frac{48}{8} = 6" />
                <p>通りである（24 は回転の寄与の和）。実際、黒の頂点が 0 個、1 個、隣り合う 2 個、向かい合う 2 個、3 個、4 個の 6 通りであり、これらはどれも回転だけで互いに移り合わないので、回転のみでも裏返しを許しても 6 通りになる。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>正方形の頂点の 2 色塗りの 6 通り。黒の頂点が 0 個、1 個、隣り合う 2 個、向かい合う 2 個、3 個、4 個の場合である。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">
                なぜ不動点の個数を数える必要があるのかを、素朴な方法と比べて考えます。
            </p>

            <ContentBox type="remark" title="総数を群の位数で割るだけではうまくいかない理由">
                <p>塗り方の総数 16 を回転群の位数 4 で割ると 4 となり、正しい答え 6 と合いません。割り算が正しいのは、どの軌道もちょうど <InlineMath math="|G|" /> 個の塗り方からなる場合だけです。ところが、全部白の塗り方は回転で変わらないので軌道の大きさは 1 であり、向かい合う 2 頂点だけ黒の塗り方は軌道の大きさが 2 です。このような対称性をもつ塗り方では、軌道・固定部分群定理より軌道が小さくなります。バーンサイドの補題の不動点の項は、まさにこの「対称な塗り方の軌道が小さい分」を補正する役割を果たしています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「バーンサイドの補題」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「数え上げ問題への応用」を扱います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>バーンサイドの補題：軌道の個数は不動点の個数の平均 <InlineMath math="\displaystyle \frac{1}{|G|}\sum_g |X^g|" /> に等しい。</li>
                    <li>推移的な作用では不動点の個数の平均は 1 であり、<InlineMath math="|X| \geq 2" /> なら不動点のない元が存在する。</li>
                    <li><InlineMath math="k" /> 色の彩色への作用では <InlineMath math="|X^g| = k^{c(g)}" />（<InlineMath math="c(g)" /> は巡回置換の個数）である。</li>
                    <li>正方形の頂点の 2 色塗りは、回転のみでも裏返しを許しても 6 通りである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
