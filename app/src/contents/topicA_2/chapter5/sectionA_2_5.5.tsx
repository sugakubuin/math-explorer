import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_5_1, Fig5_5_2 } from '../figures/Figures';

export default function VanDerWaerdenTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでは、グラフの辺、つまり2つの元の組を塗り分けてきました。この節では、整数そのものを塗り分けます。<InlineMath math="1" /> から <InlineMath math="N" /> までの整数を赤と青で塗ると、同じ色の3つの数が等差数列に並ぶことは避けられるでしょうか。<InlineMath math="N = 8" /> なら避けられますが、<InlineMath math="N = 9" /> では避けられません。</p>

            <p className="leading-relaxed">ヴァン・デル・ワールデンは1927年に、色の数と等差数列の長さをどう決めても、<InlineMath math="N" /> が十分大きければ単色の等差数列が必ず現れることを証明しました。この節では、その定理を「色の集中」と呼ばれる巧妙な帰納法で証明し、小さな場合の正確な値を求めます。ラムゼーの定理と同じく、十分大きな構造には秩序ある部分が必ず現れる、という主張の一例です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">等差数列と <InlineMath math="W(k; r)" /></h2>

            <p className="leading-relaxed">等差数列と整数の塗り分けを、言葉として定めておきます。公差が正であることを要求するので、同じ数をくり返したものは等差数列とみなしません。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (等差数列と整数の塗り分け)">
                <p>整数 <InlineMath math="a" /> と正の整数 <InlineMath math="d" /> に対して、次の <InlineMath math="k" /> 個の整数を、<b>長さ <InlineMath math="k" /> の等差数列</b>という。<InlineMath math="d" /> を <b>公差</b>という。</p>
                <BlockMath math="a,\ a + d,\ a + 2d,\ \ldots,\ a + (k-1)d" />
                <p>写像 <InlineMath math="\chi \colon [N] \to [r]" /> を、<InlineMath math="[N]" /> の <b><InlineMath math="r" /> 色の塗り分け</b>という。等差数列のすべての項が同じ色のとき、<b>単色の等差数列</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (単色の3項等差数列のない塗り分け)">
                <p><InlineMath math="[8]" /> を、<InlineMath math="1, 2, 5, 6" /> を赤（R）、<InlineMath math="3, 4, 7, 8" /> を青（B）で塗る。並べて書くと RRBBRRBB である。赤の4数から3つを選ぶ組 <InlineMath math="(1,2,5)" />、<InlineMath math="(1,2,6)" />、<InlineMath math="(1,5,6)" />、<InlineMath math="(2,5,6)" /> は、どれも等差数列でない。青の組 <InlineMath math="(3,4,7)" />、<InlineMath math="(3,4,8)" />、<InlineMath math="(3,7,8)" />、<InlineMath math="(4,7,8)" /> も同様である。よって単色の長さ3の等差数列はない。</p>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>Example 5.5-1 の塗り分け RRBBRRBB。<InlineMath math="9" /> を赤で塗ると <InlineMath math="1, 5, 9" /> が、青で塗ると <InlineMath math="7, 8, 9" /> が単色の等差数列になる</>}>
                <Fig5_5_1 />
            </Figure>

            <p className="leading-relaxed">図のように、この塗り分けは <InlineMath math="9" /> まで延ばせません。どんな塗り分けでもそうなることは、この節の後半で確かめます。一般の定理は次のとおりです。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (ヴァン・デル・ワールデンの定理)">
                <p>正の整数 <InlineMath math="k, r" /> に対して、次の性質をもつ正の整数 <InlineMath math="N" /> が存在する：<InlineMath math="[N]" /> のどの <InlineMath math="r" /> 色の塗り分けにも、長さ <InlineMath math="k" /> の単色の等差数列がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>性質をもつ <InlineMath math="N" /> があることを「<InlineMath math="(k, r)" /> が成り立つ」という。<InlineMath math="N" /> で性質が成り立てば、<InlineMath math="N" /> 個の連続する整数のどの塗り分けにも単色の等差数列がある。平行移動しても等差数列は等差数列だからである。<InlineMath math="k = 1" /> は明らかで、<InlineMath math="k = 2" /> は <InlineMath math="N = r + 1" /> とすれば鳩の巣原理から従う。<InlineMath math="k \ge 2" /> とし、すべての <InlineMath math="r" /> で <InlineMath math="(k, r)" /> が成り立つと仮定して、<InlineMath math="r" /> を固定し <InlineMath math="(k + 1, r)" /> を示す。</p>
                <p className="mt-2">長さ <InlineMath math="k" /> の単色の等差数列 <InlineMath math="a_i + td_i" />（<InlineMath math="0 \le t \le k-1" />、<InlineMath math="i = 1, \ldots, s" />）が、それぞれ異なる色で、次の項 <InlineMath math="f = a_i + kd_i" /> がすべて共通であるとき、これらを <b>焦点 <InlineMath math="f" /> を共有する <InlineMath math="s" /> 本の数列</b>と呼ぶ。<InlineMath math="s = 0, 1, \ldots, r" /> について、次の主張を帰納法で示す。</p>
                <p className="mt-2">(主張) ある <InlineMath math="N_s" /> があって、<InlineMath math="[N_s]" /> のどの <InlineMath math="r" /> 色の塗り分けにも、長さ <InlineMath math="k + 1" /> の単色の等差数列があるか、焦点が <InlineMath math="[N_s]" /> 内にある <InlineMath math="s" /> 本の数列がある。</p>
                <p className="mt-2"><InlineMath math="s = 0" /> は <InlineMath math="N_0 = 1" /> でよい。<InlineMath math="s = r" /> で主張が成り立てば、焦点の色は <InlineMath math="r" /> 本の数列のどれかの色と同じなので、その数列に焦点を加えると長さ <InlineMath math="k + 1" /> の単色の等差数列になる。よって <InlineMath math="(k + 1, r)" /> が成り立つ。</p>
                <p className="mt-2"><InlineMath math="s" /> で主張が成り立つとし、<InlineMath math="L = N_s" />、<InlineMath math="M" /> を <InlineMath math="(k, r^L)" /> の <InlineMath math="N" />、<InlineMath math="N_{s+1} = 2LM" /> とする。<InlineMath math="[2LM]" /> を長さ <InlineMath math="L" /> のブロック <InlineMath math="B_1, \ldots, B_{2M}" /> に区切る。ブロックの塗り方は <InlineMath math="r^L" /> 通りなので、塗り方を色とみると、最初の <InlineMath math="M" /> 個のブロックの中に、同じ塗り方のブロックが等差数列 <InlineMath math="B_j, B_{j+D}, \ldots, B_{j+(k-1)D}" /> の位置に並ぶ（<InlineMath math="D \ge 1" />）。</p>
                <p className="mt-2"><InlineMath math="B_j" /> に帰納法の仮定を使う。長さ <InlineMath math="k + 1" /> の単色の等差数列があれば終わりである。そうでなければ、<InlineMath math="B_j" /> 内に焦点 <InlineMath math="f" /> を共有する <InlineMath math="s" /> 本の数列 <InlineMath math="a_i + td_i" /> がある。<InlineMath math="f" /> の色がどれかの数列の色と同じなら、終わりである。そうでなければ、次の <InlineMath math="s + 1" /> 本を考える（<InlineMath math="0 \le t \le k - 1" />）。</p>
                <BlockMath math="\begin{aligned} &a_i + t(d_i + DL) \quad (i = 1, \ldots, s), \\ &f + tDL \end{aligned}" />
                <p><InlineMath math="a_i + td_i + tDL" /> は、ブロック <InlineMath math="B_{j+tD}" /> の中で、<InlineMath math="a_i + td_i" /> が <InlineMath math="B_j" /> の中で占めるのと同じ位置にある。これらのブロックの塗り方は同じなので、色は <InlineMath math="a_i" /> の数列の色である。同様に、<InlineMath math="f + tDL" /> の色は <InlineMath math="f" /> の色である。よって <InlineMath math="s + 1" /> 本はどれも単色で、色はすべて異なり、焦点はすべて <InlineMath math="f' = f + kDL" /> である。<InlineMath math="j + (k-1)D \le M" /> と <InlineMath math="k \ge 2" /> より <InlineMath math="D \le M" /> なので、<InlineMath math="f' \le (j + kD)L \le 2ML" /> である。よって <InlineMath math="s + 1" /> で主張が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.5-2" caption={<>Theorem 5.5-1 の証明の帰納法の1段階（<InlineMath math="k = 2" />、<InlineMath math="s = 1" />）。同じ塗り方のブロック <InlineMath math="B_j" /> と <InlineMath math="B_{j+D}" /> から、赤と青の2本の数列を作り、焦点 <InlineMath math="f'" /> に集める</>}>
                <Fig5_5_2 />
            </Figure>

            <p className="leading-relaxed">図では、<InlineMath math="B_j" /> の中の赤い数列 <InlineMath math="a, a + d" /> と、その焦点 <InlineMath math="f" />（青）から出発しています。ブロックの塗り方が同じなので、<InlineMath math="a" /> と次のブロックの <InlineMath math="a + d" /> の位置を結ぶと赤い数列に、<InlineMath math="f" /> と次のブロックの <InlineMath math="f" /> の位置を結ぶと青い数列になり、どちらも同じ <InlineMath math="f'" /> を次の項とします。色の数だけ数列が集まれば、焦点の色はどれかと一致するしかありません。</p>

            <ContentBox type="definition" title={<span>Definition 5.5-2 (ヴァン・デル・ワールデン数 <InlineMath math="W(k; r)" />)</span>}>
                <p>Theorem 5.5-1 の性質をもつ最小の <InlineMath math="N" /> を <b>ヴァン・デル・ワールデン数（van der Waerden number）</b>といい、<InlineMath math="W(k; r)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.5-2 (<InlineMath math="W(2; r) = r + 1" />)</span>}>
                <p>長さ2の等差数列は、相異なる2数の組である。<InlineMath math="[r]" /> の各数に異なる色を塗れば単色の組はないので、<InlineMath math="W(2; r) > r" /> である。<InlineMath math="[r+1]" /> では鳩の巣原理より同じ色の2数があるので、<InlineMath math="W(2; r) = r + 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">証明が与える <InlineMath math="N" /> は途方もなく大きく、正確な値はごく一部しか知られていません。最初の非自明な値は、場合分けで求められます。</p>

            <ContentBox type="proposition" title={<span>Proposition 5.5-1 (<InlineMath math="W(3; 2) = 9" />)</span>}>
                <p>長さ3、2色のヴァン・デル・ワールデン数について、次が成り立つ。</p>
                <BlockMath math="W(3; 2) = 9" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 5.5-1 より <InlineMath math="W(3; 2) > 8" /> である。<InlineMath math="[9]" /> の赤と青の塗り分けで単色の3項等差数列がないものがあるとして、矛盾を導く。以下、「<InlineMath math="(x, y, z)" /> より」は、等差数列 <InlineMath math="x, y, z" /> が単色にならないことから色が決まることを表す。</p>
                <p className="mt-2">(1) <InlineMath math="4" /> と <InlineMath math="6" /> が同じ色、たとえば赤のとき：<InlineMath math="(4,5,6)" />、<InlineMath math="(2,4,6)" />、<InlineMath math="(4,6,8)" /> より <InlineMath math="5, 2, 8" /> は青で、<InlineMath math="2, 5, 8" /> が青い等差数列になる。</p>
                <p className="mt-2">(2) <InlineMath math="4" /> と <InlineMath math="6" /> が異なる色のとき：色を入れ替えて、<InlineMath math="4" /> が赤、<InlineMath math="6" /> が青としてよい。</p>
                <p>(2a) <InlineMath math="5" /> が赤なら、<InlineMath math="(3,4,5)" /> より <InlineMath math="3" /> は青、<InlineMath math="(3,6,9)" /> より <InlineMath math="9" /> は赤、<InlineMath math="(5,7,9)" /> より <InlineMath math="7" /> は青、<InlineMath math="(6,7,8)" /> より <InlineMath math="8" /> は赤、<InlineMath math="(1,5,9)" /> より <InlineMath math="1" /> は青、<InlineMath math="(1,2,3)" /> より <InlineMath math="2" /> は赤である。すると <InlineMath math="2, 5, 8" /> が赤い等差数列になる。</p>
                <p>(2b) <InlineMath math="5" /> が青なら、<InlineMath math="(5,6,7)" /> より <InlineMath math="7" /> は赤、<InlineMath math="(1,4,7)" /> より <InlineMath math="1" /> は青、<InlineMath math="(1,3,5)" /> より <InlineMath math="3" /> は赤、<InlineMath math="(2,3,4)" /> より <InlineMath math="2" /> は青、<InlineMath math="(2,5,8)" /> より <InlineMath math="8" /> は赤、<InlineMath math="(7,8,9)" /> より <InlineMath math="9" /> は青である。すると <InlineMath math="1, 5, 9" /> が青い等差数列になる。</p>
                <p className="mt-2">どの場合も矛盾するので、<InlineMath math="W(3; 2) = 9" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限版と関連する結果</h2>

            <p className="leading-relaxed">正の整数全体を有限個の色で塗ると、定理より、どんな長さの単色の等差数列も現れます。ただし、長さごとに色が違うかもしれません。鳩の巣原理を使うと、1つの色にまとめられます。</p>

            <ContentBox type="corollary" title="Corollary 5.5-1 (無限版)">
                <p>正の整数全体 <InlineMath math="\mathbb{N}" /> を有限個の色で塗ると、ある1色があって、その色の項だけからなる長さ <InlineMath math="k" /> の等差数列が、すべての <InlineMath math="k" /> について存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>色の数を <InlineMath math="r" /> とする。各 <InlineMath math="k" /> について、Theorem 5.5-1 を <InlineMath math="[W(k; r)]" /> に使うと、長さ <InlineMath math="k" /> の単色の等差数列があり、その色を <InlineMath math="c_k" /> とする。正の整数 <InlineMath math="k" /> の全体を <InlineMath math="c_k" /> の値で <InlineMath math="r" /> 個に分けると、Lemma 5.4-1 より、<InlineMath math="c_k = c" /> となる <InlineMath math="k" /> が無限にある色 <InlineMath math="c" /> がある。任意の <InlineMath math="k" /> に対して、<InlineMath math="k' \ge k" /> で <InlineMath math="c_{k'} = c" /> となるものをとれば、長さ <InlineMath math="k'" /> の色 <InlineMath math="c" /> の等差数列の最初の <InlineMath math="k" /> 項が求めるものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系の「ある1色」は、どのような色なのでしょうか。色が有限個なので、少なくとも1色は正の整数の「かなりの割合」を占めています。実は、割合が正でありさえすれば、その色に長い等差数列があることが知られています。</p>

            <ContentBox type="remark" title="セメレディの定理とグリーン＝タオの定理">
                <p>セメレディは1975年に、正の整数の部分集合 <InlineMath math="A" /> が「正の密度」をもつならば（<InlineMath math="[N]" /> に含まれる <InlineMath math="A" /> の元の割合が、無限に多くの <InlineMath math="N" /> で一定の正の数以上ならば）、<InlineMath math="A" /> はいくらでも長い等差数列を含むことを証明しました。これは塗り分けを使わない、ヴァン・デル・ワールデンの定理の大幅な強化です。素数全体は密度が <InlineMath math="0" /> なのでこの定理は使えませんが、グリーンとタオは2004年に、素数もいくらでも長い等差数列を含むことを証明しました。たとえば <InlineMath math="5, 11, 17, 23, 29" /> は素数からなる長さ5の等差数列です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、整数の塗り分けに単色の等差数列が必ず現れることを、焦点を共有する数列を色ごとに増やす帰納法で証明しました。小さな場合として <InlineMath math="W(3; 2) = 9" /> を場合分けで求め、無限版も導きました。次の節では、塗り分けではなく数の並びの大小関係に現れる秩序として、単調な部分列についてのエルデシュ＝セケレシュの定理を学びます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヴァン・デル・ワールデンの定理：<InlineMath math="[N]" /> を <InlineMath math="r" /> 色で塗ると、<InlineMath math="N" /> が十分大きければ長さ <InlineMath math="k" /> の単色の等差数列がある</li>
                    <li>証明は、焦点を共有する異なる色の数列を1本ずつ増やす帰納法（色の集中）である</li>
                    <li><InlineMath math="W(2; r) = r + 1" />、<InlineMath math="W(3; 2) = 9" /> である</li>
                    <li>正の整数を有限個の色で塗ると、ある1色がいくらでも長い等差数列を含む</li>
                </ul>
            </ContentBox>
        </section>
    );
}
