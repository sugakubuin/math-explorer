import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PlotkinBound() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ハミング限界は、最小距離が小さい（球の半径が小さい）場合に有効な限界でした。最小距離が大きくなると、ハミング限界よりも、もっと強い制約が現れます。たとえば、長さ 8 で最小距離 5 の 2 元符号は、ハミング限界では <InlineMath math="2^8 / V_2(8, 2) = 256 / 37 = 6.9 \ldots" /> から、6 語以下とわかりますが、この節で示す限界では 5 語以下になります。最小距離が長さの半分を超えるような、遠く離れた符号語は、あまりたくさん置けないのです。</p>

            <p className="leading-relaxed">この節では、すべての符号語の対の距離を足し合わせて、2 通りに評価する方法で、プロットキン（Plotkin）限界を示します。下からは、どの対の距離も <InlineMath math="d" /> 以上であること、上からは、各座標での「異なる対の個数」が、座標ごとの記号の偏りで抑えられることを使います。さらに、最小距離がちょうど半分くらいの場合にも使える形に、拡張します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">プロットキン限界</h2>

            <p className="leading-relaxed">符号語が <InlineMath math="M" /> 個あるとき、異なる 2 語の対は <InlineMath math="\binom{M}{2}" /> 個あります。各対の距離は <InlineMath math="d" /> 以上なので、距離の総和は <InlineMath math="\binom{M}{2} d" /> 以上です。一方、座標ごとに見ると、1 つの座標で異なる記号をもつ対の個数には、上限があります。これらを組み合わせます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (プロットキン限界)">
                <p><InlineMath math="q" /> 元の <InlineMath math="(n, M, d)_q" /> 符号が、<InlineMath math="d > (1 - 1/q)\,n" /> を満たすならば、次が成り立つ。</p>
                <BlockMath math="M \le \frac{d}{d - (1 - 1/q)\, n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>符号語の異なる 2 語の対 <InlineMath math="\{c, c'\}" /> 全体（<InlineMath math="\binom{M}{2}" /> 個）にわたる距離の総和を <InlineMath math="S" /> とする。各対の距離は <InlineMath math="d" /> 以上なので、次が成り立つ。</p>
                <BlockMath math="S \ge \binom{M}{2} d = \frac{M(M - 1)}{2}\, d" />
                <p>上から評価する。座標 <InlineMath math="i" /> を固定し、記号 <InlineMath math="a \in A" /> をその座標にもつ符号語の個数を <InlineMath math="m_a" /> とする（<InlineMath math="\displaystyle \sum_a m_a = M" />）。この座標で異なる記号をもつ対の個数は、全対のうち同じ記号をもつ対 <InlineMath math="\displaystyle \sum_a \binom{m_a}{2}" /> を除いた、<InlineMath math="\displaystyle (M^2 - \sum_a m_a^2)/2" /> 個である。コーシー＝シュワルツの不等式から <InlineMath math="\displaystyle \sum_a m_a^2 \ge M^2 / q" /> なので、この個数は、次の値以下である。</p>
                <BlockMath math="\frac{M^2}{2} \left( 1 - \frac{1}{q} \right)" />
                <p><InlineMath math="S" /> は、各座標でのこの個数を、<InlineMath math="n" /> 個の座標について足したものなので、次を得る。</p>
                <BlockMath math="S \le \frac{n M^2}{2} \left( 1 - \frac{1}{q} \right)" />
                <p>下からの評価と合わせて <InlineMath math="(M - 1) d \le n M (1 - 1/q)" /> となり、整理すると <InlineMath math="M \bigl( d - (1 - 1/q) n \bigr) \le d" /> である。仮定により <InlineMath math="d - (1 - 1/q) n > 0" /> なので、これで割って限界を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">限界の値を、2 元の具体的なパラメータで求めてみましょう。シンプレックス符号は、この限界を等号で達成します。</p>

            <ContentBox type="example" title="Example 3.4-1 (2 元符号でのプロットキン限界)">
                <p><InlineMath math="q = 2" />、<InlineMath math="n = 7" />、<InlineMath math="d = 4" /> のとき、<InlineMath math="(1 - 1/2) \cdot 7 = 3.5 < 4" /> で、<InlineMath math="M \le 4 / (4 - 3.5) = 8" /> である。Example 2.6-5 のシンプレックス符号 <InlineMath math="[7, 3, 4]" /> は、<InlineMath math="M = 2^3 = 8" /> なので、等号を達成する。</p>
                <p className="mt-2"><InlineMath math="n = 8" />、<InlineMath math="d = 5" /> のとき、<InlineMath math="(1 - 1/2) \cdot 8 = 4 < 5" /> で、<InlineMath math="M \le 5 / (5 - 4) = 5" /> である。ハミング限界の 6 より強い。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (3 元符号でのプロットキン限界)">
                <p><InlineMath math="q = 3" />、<InlineMath math="n = 4" />、<InlineMath math="d = 3" /> のとき、<InlineMath math="(1 - 1/3) \cdot 4 = 8/3 < 3" /> で、<InlineMath math="M \le 3 / (3 - 8/3) = 9" /> である。Example 3.2-2 のテトラコード <InlineMath math="[4, 2, 3]_3" /> は、<InlineMath math="M = 3^2 = 9" /> なので、等号を達成する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">高最小距離域での応用</h2>

            <p className="leading-relaxed">Theorem 3.4-1 の条件 <InlineMath math="d > n/2" />（2 元）は、最小距離が長さの半分を超えることを要求します。最小距離が、ちょうど長さの半分のときは、少し工夫が必要です。1 つの座標を取り除いて、条件が成り立つ符号に直してから、プロットキン限界を使います。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (n = 2d の場合)">
                <p>任意の正の整数 <InlineMath math="d" /> について、次が成り立つ。</p>
                <BlockMath math="A_2(2d, d) \le 4d" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さ <InlineMath math="2d" />、最小距離 <InlineMath math="d" /> 以上の 2 元符号 <InlineMath math="C" /> をとり、符号語の個数を <InlineMath math="M" /> とする。最初の座標の値が 0 の符号語と、1 の符号語に分けると、少なくとも一方に <InlineMath math="M/2" /> 個以上の符号語が入る。大きい方の組をとり、最初の座標を取り除いた符号 <InlineMath math="C'" /> は、長さ <InlineMath math="2d - 1" />、最小距離 <InlineMath math="d" /> 以上（同じ値の座標を除くので、距離は変わらない）で、符号語の個数が <InlineMath math="M' \ge M/2" /> である。</p>
                <p className="mt-2"><InlineMath math="C'" /> について、<InlineMath math="(1 - 1/2)(2d - 1) = d - 1/2 < d" /> なので、Theorem 3.4-1 が使えて、<InlineMath math="M' \le d / (d - (d - 1/2)) = 2d" /> である。したがって <InlineMath math="M \le 2M' \le 4d" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="d = 4" /> の場合に確かめてみましょう。</p>

            <ContentBox type="example" title="Example 3.4-3 (d = 4 の場合)">
                <p><InlineMath math="d = 4" /> では、<InlineMath math="A_2(8, 4) \le 16" /> である。Example 3.1-3 により <InlineMath math="A_2(8, 4) = 16" /> なので、この限界は等号で達成される。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="アダマール符号とプロットキン限界の達成">
                <p>プロットキン限界を達成する符号は、アダマール（Hadamard）行列から作られることが知られています。<InlineMath math="n \times n" /> のアダマール行列とは、成分が <InlineMath math="\pm 1" /> で、どの 2 つの行も直交する行列です。そのような行列の行を、<InlineMath math="+1" /> を 0、<InlineMath math="-1" /> を 1 に直すと、長さ <InlineMath math="n" />、最小距離 <InlineMath math="n/2" /> の、<InlineMath math="2n" /> 個の符号語をもつ符号（行とその補語）が得られ、これが <InlineMath math="A_2(n, n/2) \le 2n" /> を達成します（レヴェンシュタインが示した結果です）。アダマール行列が存在する <InlineMath math="n" /> は 4 の倍数ですが、すべての 4 の倍数で存在するかは、未解決です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、符号語の対の距離の和を、2 通りに評価して、最小距離が大きいときの上界であるプロットキン限界を示しました。次の節では、符号長を無限にしたときの、ここまでの限界の漸近的な形を、エントロピー関数で表します。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="d > (1 - 1/q) n" /> のとき <InlineMath math="M \le d / (d - (1 - 1/q) n)" /> である（Theorem 3.4-1）。</li>
                    <li>この限界は、シンプレックス符号とテトラコードで、等号が達成される（Example 3.4-1、Example 3.4-2）。</li>
                    <li><InlineMath math="A_2(2d, d) \le 4d" /> である（Theorem 3.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
