import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1mm } from '../figures/Figures';

export default function FlowNetworks() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">水道管の網を考えます。浄水場から町まで、管をいくつも経由して水を送ります。管には太さがあり、1時間に流せる量に上限があります。全体として、どれだけの水を届けられるでしょうか。</p>

            <p className="leading-relaxed">通信回線のデータ、道路の交通量、工場から店への物流も、同じ形の問題です。</p>

            <p className="leading-relaxed">この章では、この問題を数学の言葉にし、完全な解答を与えます。最初の節では定義を整えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネットワークとフロー</h2>

            <p className="leading-relaxed">管の向きと太さを、有向グラフと数で表します。</p>

            <ContentBox type="definition" title="Definition 9.1-1 (フローネットワーク)">
                <p>有向グラフ <InlineMath math="D = (V, A)" />、各弧の<b>容量</b>（capacity）を与える関数 <InlineMath math="c : A \to \{x \in \mathbb{R} : x \geq 0\}" />、および異なる2頂点 <InlineMath math="s" />（<b>ソース</b>、source、源点）と <InlineMath math="t" />（<b>シンク</b>、sink、吸込点）の組を<b>フローネットワーク</b>（flow network）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-1 (4頂点のネットワーク)">
                <p>頂点を <InlineMath math="s, a, b, t" /> とし、弧と容量を <InlineMath math="c(s,a) = 3" />、<InlineMath math="c(s,b) = 2" />、<InlineMath math="c(a,b) = 2" />、<InlineMath math="c(a,t) = 2" />、<InlineMath math="c(b,t) = 3" /> とする。これを以下でネットワーク <InlineMath math="N" /> とよぶ。</p>
            </ContentBox>

            <p className="leading-relaxed">水の流れは、各弧の流量で表します。途中の地点で水が湧いたり消えたりしないことが条件です。</p>

            <ContentBox type="definition" title="Definition 9.1-2 (フロー)">
                <p>関数 <InlineMath math="f : A \to \mathbb{R}" /> が次の2条件をみたすとき、<b>フロー</b>（flow、流れ）という。</p>
                <p className="mt-2">(1) 容量制約：すべての弧 <InlineMath math="e" /> で次が成り立つ。</p>
                <BlockMath math="0 \leq f(e) \leq c(e)" />
                <p className="mt-2">(2) 流量保存：<InlineMath math="s, t" /> 以外のすべての頂点で、入る流量の和と出る流量の和が等しい。</p>
                <p className="mt-2"><InlineMath math="s" /> から出る流量の和から <InlineMath math="s" /> に入る流量の和を引いた値を、フローの<b>値</b>といい、<InlineMath math="|f|" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-2 (ネットワークNのフロー)">
                <p><InlineMath math="N" /> で <InlineMath math="f(s,a) = 2" />、<InlineMath math="f(s,b) = 1" />、<InlineMath math="f(a,b) = 2" />、<InlineMath math="f(a,t) = 0" />、<InlineMath math="f(b,t) = 3" /> とする。どの弧も容量以下で、<InlineMath math="a" /> では入る量 <InlineMath math="2" /> と出る量 <InlineMath math="2 + 0" />、<InlineMath math="b" /> では入る量 <InlineMath math="1 + 2" /> と出る量 <InlineMath math="3" /> が一致する。値は <InlineMath math="|f| = 2 + 1 = 3" /> である。</p>
            </ContentBox>

            <Figure label="Figure 9.1-1" caption={<>ネットワーク <InlineMath math="N" /> のフロー。各弧の表示は「流量 / 容量」</>}>
                <FigA1mm />
            </Figure>

            <p className="leading-relaxed">全部 <InlineMath math="0" /> のフローはいつでも存在します。問題は、値をどこまで大きくできるかです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">値の基本性質</h2>

            <p className="leading-relaxed">ソースから出た分は、すべてシンクに届くはずです。</p>

            <ContentBox type="proposition" title="Proposition 9.1-1 (フローの値)">
                <p>フローの値 <InlineMath math="|f|" /> は、<InlineMath math="t" /> に入る流量の和から <InlineMath math="t" /> から出る流量の和を引いた値に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>頂点 <InlineMath math="v" /> の正味の流出量を <InlineMath math="g(v)" />（出る和から入る和を引いた値）とする。各弧の流量は、始点で <InlineMath math="1" /> 回足され終点で <InlineMath math="1" /> 回引かれるので、全頂点の和は <InlineMath math="\displaystyle \sum_{v \in V} g(v) = 0" /> である。<InlineMath math="s, t" /> 以外では <InlineMath math="g(v) = 0" /> なので <InlineMath math="g(s) + g(t) = 0" /> となり、<InlineMath math="-g(t) = g(s) = |f|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上の命題を、先ほどのフローで確かめます。</p>

            <ContentBox type="example" title="Example 9.1-3 (値の確認)">
                <p>上のフローでは、<InlineMath math="t" /> に入る量は <InlineMath math="f(a,t) + f(b,t) = 3" /> で、<InlineMath math="t" /> から出る弧はないので、値は <InlineMath math="3" /> でソース側の値と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">値が最大のフローを<b>最大フロー</b>（maximum flow、最大流）といいます。次の節では、フローを少しずつ増やして最大に近づける方法を考えます。</p>

            <ContentBox type="remark" title="容量の単位と応用">
                <p>容量を毎秒のビット数と読めば通信網の設計に、毎日の輸送量と読めば物流の計画になります。割り当てや日程のような、一見流れと関係のない問題にも使えることは、この章の最後で見ます。</p>
            </ContentBox>

            <p className="leading-relaxed">定義の2つの条件は、どちらも1次の等式と不等式です。そのため、フローの全体は、平面や直線で区切られた多面体の形をしています。最大フローを求めることは、その上で1次式を最大にする問題です。</p>

            <p className="leading-relaxed">なお、ソースに入る弧やシンクから出る弧があってもかまいません。値は、正味の流出量として定めたので、その場合にも正しく定まります。</p>

            <p className="leading-relaxed">複数の浄水場や複数の町がある場合も、新しいソースとシンクを1つずつ追加して、十分大きな容量の弧で結べば、同じ形の問題になります。</p>

            <p className="leading-relaxed">次の節では、流れを増やす道を探す方法を学びます。</p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>容量を持つ有向グラフにソースとシンクを定めたものがフローネットワークである</li>
                    <li>フローは、容量制約と流量保存をみたす</li>
                    <li>フローの値は、ソースの正味の流出量であり、シンクの正味の流入量でもある</li>
                </ul>
            </ContentBox>
        </section>
    );
}
