import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_6_1, Fig5_6_2 } from '../figures/Figures';

export default function ErdosSzekeresTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">相異なる数を一列に並べると、どんな並べ方でも、増えていく部分か減っていく部分が、ある程度の長さで見つかります。たとえば10個の数をどう並べても、4個が増加する順に並んだ部分か、4個が減少する順に並んだ部分があります。</p>

            <p className="leading-relaxed">§5.4 では、無限列が単調な無限部分列をもつことを、無限ラムゼーの定理から導きました。この節では有限の場合を考え、単調な部分列の長さについて、正確な限界を与えるエルデシュ＝セケレシュの定理を証明します。証明は、各項に2つの数の組を対応させて鳩の巣原理を使う、短く鮮やかなものです。さらに、この限界がこれ以上改良できないことも、具体的な並びで確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調部分列</h2>

            <p className="leading-relaxed">数列から、順序を保ったままいくつかの項を抜き出したものを部分列といいます。抜き出した項が隣り合っている必要はありません。</p>

            <ContentBox type="definition" title="Definition 5.6-1 (部分列と単調部分列)">
                <p>相異なる実数の列 <InlineMath math="x_1, x_2, \ldots, x_n" /> と、添字 <InlineMath math="i_1 < i_2 < \cdots < i_m" /> に対して、列 <InlineMath math="x_{i_1}, x_{i_2}, \ldots, x_{i_m}" /> を長さ <InlineMath math="m" /> の <b>部分列（subsequence）</b>という。<InlineMath math="x_{i_1} < x_{i_2} < \cdots < x_{i_m}" /> のとき <b>増加部分列</b>、<InlineMath math="x_{i_1} > x_{i_2} > \cdots > x_{i_m}" /> のとき <b>減少部分列</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.6-1 (列 <InlineMath math="4, 1, 3, 5, 2" />)</span>}>
                <p>列 <InlineMath math="4, 1, 3, 5, 2" /> では、<InlineMath math="1, 3, 5" /> が長さ3の増加部分列で、長さ4の増加部分列はない。<InlineMath math="4, 3, 2" /> が長さ3の減少部分列で、長さ4の減少部分列はない。<InlineMath math="1, 3, 2" /> は部分列だが、増加部分列でも減少部分列でもない。</p>
            </ContentBox>

            <Figure label="Figure 5.6-1" caption={<>Example 5.6-1 の列を、<InlineMath math="i" /> 番目の項を点 <InlineMath math="(i, x_i)" /> として描いたもの。実線は増加部分列 <InlineMath math="1, 3, 5" />、破線は減少部分列 <InlineMath math="4, 3, 2" />。各点の組は Example 5.6-2 の <InlineMath math="(u_i, v_i)" /></>}>
                <Fig5_6_1 />
            </Figure>

            <p className="leading-relaxed">図のように列を点で描くと、増加部分列は右上がりにたどれる点の列、減少部分列は右下がりにたどれる点の列です。5個の点では、どちらかが長さ3になることが避けられません。これを一般化したのが、次の定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルデシュ＝セケレシュの定理</h2>

            <p className="leading-relaxed">証明では、各項で終わる最長の増加部分列と減少部分列の長さを考えます。2つの項でこの長さの組がいつも異なることが、鍵となる観察です。</p>

            <ContentBox type="theorem" title="Theorem 5.6-1 (エルデシュ＝セケレシュの定理)">
                <p>正の整数 <InlineMath math="r, s" /> に対して、<InlineMath math="rs + 1" /> 個の相異なる実数の列は、長さ <InlineMath math="r + 1" /> の増加部分列か、長さ <InlineMath math="s + 1" /> の減少部分列をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>列を <InlineMath math="x_1, \ldots, x_{rs+1}" /> とする。各 <InlineMath math="i" /> に対して、<InlineMath math="x_i" /> で終わる最長の増加部分列の長さを <InlineMath math="u_i" />、<InlineMath math="x_i" /> で終わる最長の減少部分列の長さを <InlineMath math="v_i" /> とする。</p>
                <p className="mt-2"><InlineMath math="i < j" /> なら <InlineMath math="(u_i, v_i) \ne (u_j, v_j)" /> である。実際、<InlineMath math="x_i < x_j" /> なら、<InlineMath math="x_i" /> で終わる最長の増加部分列の後に <InlineMath math="x_j" /> をつなげられるので <InlineMath math="u_j \ge u_i + 1" /> である。<InlineMath math="x_i > x_j" /> なら、同様に <InlineMath math="v_j \ge v_i + 1" /> である。</p>
                <p className="mt-2">長さ <InlineMath math="r + 1" /> の増加部分列も長さ <InlineMath math="s + 1" /> の減少部分列もないと仮定すると、<InlineMath math="1 \le u_i \le r" />、<InlineMath math="1 \le v_i \le s" /> なので、組 <InlineMath math="(u_i, v_i)" /> は <InlineMath math="rs" /> 通りしかない。<InlineMath math="rs + 1" /> 個の項に組を対応させると、鳩の巣原理より同じ組をもつ2項があり、上のことに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明で使った長さの組を、具体的な列で計算してみます。</p>

            <ContentBox type="example" title="Example 5.6-2 (長さの組の計算)">
                <p>Example 5.6-1 の列 <InlineMath math="4, 1, 3, 5, 2" /> で、各項の <InlineMath math="(u_i, v_i)" /> は次のとおりである。</p>
                <p className="mt-2"><InlineMath math="4" />：<InlineMath math="(1, 1)" />、<InlineMath math="1" />：<InlineMath math="(1, 2)" />（減少部分列 <InlineMath math="4, 1" />）、<InlineMath math="3" />：<InlineMath math="(2, 2)" />（<InlineMath math="1, 3" /> と <InlineMath math="4, 3" />）、<InlineMath math="5" />：<InlineMath math="(3, 1)" />（<InlineMath math="1, 3, 5" />）、<InlineMath math="2" />：<InlineMath math="(2, 3)" />（<InlineMath math="1, 2" /> と <InlineMath math="4, 3, 2" />）。</p>
                <p className="mt-2">5つの組はすべて異なる。<InlineMath math="r = s = 2" /> とすると <InlineMath math="rs + 1 = 5" /> で、定理どおり長さ3の増加部分列（<InlineMath math="u = 3" /> の項で終わる）と長さ3の減少部分列（<InlineMath math="v = 3" /> の項で終わる）がある。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の <InlineMath math="rs + 1" /> は、<InlineMath math="rs" /> に下げることができません。減少する塊を、値が増えるように並べると、ちょうど限界の例ができます。</p>

            <ContentBox type="proposition" title="Proposition 5.6-1 (定理の最良性)">
                <p>正の整数 <InlineMath math="r, s" /> に対して、長さ <InlineMath math="r + 1" /> の増加部分列も長さ <InlineMath math="s + 1" /> の減少部分列ももたない、<InlineMath math="rs" /> 個の相異なる実数の列が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b = 1, \ldots, r" /> について、<InlineMath math="s" /> 個の整数の塊 <InlineMath math="bs, bs - 1, \ldots, (b-1)s + 1" /> を作り、塊を <InlineMath math="b = 1, 2, \ldots, r" /> の順に並べる。各塊の中は減少しているので、増加部分列は各塊から多くとも1項しか含まず、長さは <InlineMath math="r" /> 以下である。後の塊の数は前の塊の数よりすべて大きいので、減少部分列は1つの塊の中にしかなく、長さは <InlineMath math="s" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の構成を、小さな <InlineMath math="r, s" /> で具体的に書き下してみます。</p>

            <ContentBox type="example" title={<span>Example 5.6-3 (<InlineMath math="r = 2" />, <InlineMath math="s = 3" />)</span>}>
                <p>証明の構成で <InlineMath math="r = 2" />、<InlineMath math="s = 3" /> とすると、列 <InlineMath math="3, 2, 1, 6, 5, 4" /> を得る。最長の増加部分列は <InlineMath math="1, 6" /> などで長さ2、最長の減少部分列は <InlineMath math="3, 2, 1" /> などで長さ3である。この列に7個目の数をどこに加えても、長さ3の増加部分列か長さ4の減少部分列ができる。</p>
            </ContentBox>

            <Figure label="Figure 5.6-2" caption={<>Example 5.6-3 の列 <InlineMath math="3, 2, 1, 6, 5, 4" />。右下がりの塊（長さ3）が2つ、右上がりに並ぶ</>}>
                <Fig5_6_2 />
            </Figure>

            <p className="leading-relaxed">図の点の配置は、右下がりの塊を <InlineMath math="r" /> 個、右上がりに並べたものです。右上がりにたどると各塊から1点しか拾えず、右下がりにたどると1つの塊から出られません。この形は、次の章の §6.2 で、ヤング図形の形として再び現れます。</p>

            <ContentBox type="remark" title="幸せな結末の問題">
                <p>エルデシュとセケレシュがこの定理を示したのは、1935年の論文で、平面上の点の問題を解くためでした。クラインは、どの3点も一直線上にない5点の中には、凸四角形をなす4点が必ずあることに気づきました。では、凸 <InlineMath math="n" /> 角形をなす <InlineMath math="n" /> 点を必ず含むには、何点あればよいでしょうか。エルデシュとセケレシュは、十分多くの点があればよいことを示し、その数は <InlineMath math="2^{n-2} + 1" /> であると予想しました。この問題がきっかけでセケレシュとクラインが結婚したことから、<b>幸せな結末の問題（happy ending problem）</b>と呼ばれます。予想は <InlineMath math="n \le 6" /> で正しいことが確かめられていますが、一般には未解決です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、<InlineMath math="rs + 1" /> 個の相異なる実数の列が、長さ <InlineMath math="r + 1" /> の増加部分列か長さ <InlineMath math="s + 1" /> の減少部分列をもつことを、長さの組と鳩の巣原理で証明しました。限界が最良であることも確かめました。これで第5章を終えます。次の章では、極値グラフ理論、代数的組合せ論、位相的組合せ論という3つの方向から、組合せ論の広がりを眺めます。</p>

            <ContentBox type="note" title="§5.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>部分列は順序を保って項を抜き出したもので、増加部分列と減少部分列を考える</li>
                    <li>エルデシュ＝セケレシュの定理：<InlineMath math="rs + 1" /> 項の列には、長さ <InlineMath math="r + 1" /> の増加部分列か長さ <InlineMath math="s + 1" /> の減少部分列がある</li>
                    <li>証明は、各項で終わる最長の増加・減少部分列の長さの組が、すべて異なることによる</li>
                    <li>減少する塊を増加するように並べると、<InlineMath math="rs" /> 項でどちらもない列ができる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
