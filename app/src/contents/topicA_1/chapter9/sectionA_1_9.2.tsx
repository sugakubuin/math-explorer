import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1nn } from '../figures/Figures';

export default function FordFulkerson() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">今のフローから、流量を増やせるかどうかを調べるにはどうすればよいでしょうか。</p>

            <p className="leading-relaxed">ソースからシンクまで、余裕のある管をたどる道があれば、そこに水を追加できます。しかしそれだけでは足りません。すでに流した水の道筋を変える方がよい場合があるからです。</p>

            <p className="leading-relaxed">この「流れを押し戻す」可能性も含めて表すのが、残余グラフです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">残余グラフと増加路</h2>

            <p className="leading-relaxed">各弧について、増やせる量と減らせる量を記録します。</p>

            <ContentBox type="definition" title="Definition 9.2-1 (残余グラフ)">
                <p>フロー <InlineMath math="f" /> に対し、各弧 <InlineMath math="e = (u,v)" /> について次の弧を考える。<InlineMath math="f(e) \lt c(e)" /> なら、残余容量 <InlineMath math="c(e) - f(e)" /> を持つ弧 <InlineMath math="u \to v" />（順向き）。<InlineMath math="f(e) \gt 0" /> なら、残余容量 <InlineMath math="f(e)" /> を持つ弧 <InlineMath math="v \to u" />（逆向き）。これらを弧とする有向グラフを<b>残余グラフ</b>（residual graph）といい、<InlineMath math="D_f" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-1 (ネットワークNの残余グラフ)">
                <p>前の節のフローでは、順向きの弧は <InlineMath math="s \to a" />（余裕 <InlineMath math="1" />）、<InlineMath math="s \to b" />（<InlineMath math="1" />）、<InlineMath math="a \to t" />（<InlineMath math="2" />）で、逆向きの弧は <InlineMath math="a \to s" />（<InlineMath math="2" />）、<InlineMath math="b \to s" />（<InlineMath math="1" />）、<InlineMath math="b \to a" />（<InlineMath math="2" />）、<InlineMath math="t \to b" />（<InlineMath math="3" />）である。</p>
            </ContentBox>

            <Figure label="Figure 9.2-1" caption={<>値 <InlineMath math="3" /> のフローの残余グラフ。赤い道 <InlineMath math="s \to b \to a \to t" /> が増加路</>}>
                <FigA1nn />
            </Figure>

            <p className="leading-relaxed">残余グラフの道に沿って流量を変えれば、フローの値が増えます。</p>

            <ContentBox type="definition" title="Definition 9.2-2 (増加路)">
                <p>残余グラフ <InlineMath math="D_f" /> の <InlineMath math="s" /> から <InlineMath math="t" /> への有向道を<b>増加路</b>という。道の残余容量の最小値を<b>ボトルネック容量</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-2 (逆向きの弧を使う増加路)">
                <p>上の残余グラフで <InlineMath math="s \to b \to a \to t" /> は増加路で、残余容量は <InlineMath math="1, 2, 2" /> なのでボトルネックは <InlineMath math="1" /> である。<InlineMath math="s \to b" /> に <InlineMath math="1" /> 増やし、<InlineMath math="a \to b" /> の流量を <InlineMath math="1" /> 減らし、<InlineMath math="a \to t" /> を <InlineMath math="1" /> 増やすと、値は <InlineMath math="4" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">逆向きの弧は「流した水を戻して、別の行き先へ回す」操作を表しています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フォード＝ファルカーソン法</h2>

            <p className="leading-relaxed">増加路がある限り、流量を追加し続けます。</p>

            <ContentBox type="proposition" title="Proposition 9.2-1 (増加の操作)">
                <p>フロー <InlineMath math="f" /> の増加路のボトルネック容量を <InlineMath math="\varepsilon" /> とし、順向きの弧では流量を <InlineMath math="\varepsilon" /> 増やし、逆向きの弧では対応する弧の流量を <InlineMath math="\varepsilon" /> 減らす。得られる関数はフローで、値は <InlineMath math="|f| + \varepsilon" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon" /> は残余容量以下なので、容量制約は保たれる。道の途中の頂点では、入る弧と出る弧の2本で変更がある。順向きと逆向きの4通りのどれでも、正味の流出量の変化は <InlineMath math="0" /> である。<InlineMath math="s" /> では最初の弧により正味の流出量が <InlineMath math="\varepsilon" /> 増えるので、値は <InlineMath math="\varepsilon" /> 増える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">空のフローから始め、この操作を繰り返す方法を<b>フォード＝ファルカーソン法</b>（Ford–Fulkerson method）といいます。</p>

            <ContentBox type="example" title="Example 9.2-3 (ネットワークNの最大化)">
                <p>値 <InlineMath math="3" /> から <InlineMath math="s \to b \to a \to t" /> で値 <InlineMath math="4" /> にした後、残余グラフに <InlineMath math="s \to a \to t" /> があり、<InlineMath math="1" /> 増やすと値 <InlineMath math="5" /> になる。<InlineMath math="s" /> から出る弧の容量の和は <InlineMath math="3 + 2 = 5" /> なので、これが最大である。</p>
            </ContentBox>

            <p className="leading-relaxed">この方法が必ず止まるかどうかは、容量の種類に関係します。</p>

            <ContentBox type="proposition" title="Proposition 9.2-2 (整数容量での終了)">
                <p>容量がすべて整数ならば、フォード＝ファルカーソン法は有限回で終了し、すべての弧の流量が整数のフローが得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>空のフローは整数である。整数のフローの残余容量は整数なので、<InlineMath math="\varepsilon" /> は <InlineMath math="1" /> 以上の整数で、流量は整数のままである。値は毎回 <InlineMath math="1" /> 以上増え、<InlineMath math="s" /> から出る弧の容量の和を超えないので、有限回で終わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">終了の保証がない場合があることにも触れておきます。</p>

            <ContentBox type="remark" title="無理数の容量">
                <p>容量に無理数があると、増加路の選び方によっては手順が終わらず、値が最大値でない値に収束する例があります。増加路を選ぶ順番を決める方法で、この問題は解消できます。</p>
            </ContentBox>

            <p className="leading-relaxed">残余グラフは、現在の状態から実行できる変更の一覧です。フローが変われば、残余グラフも作り直します。元のネットワークの弧の向きにとらわれず、残余グラフの向きに従って道を探すことが大切です。</p>

            <p className="leading-relaxed">貪欲に流すだけで最大にならないのは、一度決めた経路を取り消せないからです。逆向きの弧は、その取り消しを可能にします。取り消しの仕組みを持たせることで、局所的な改善の繰り返しが、全体の最適解に到達するようになります。</p>

            <p className="leading-relaxed">最小全域木の場合には取り消しが不要だったことと、比べてみてください。</p>

            <p className="leading-relaxed">次の節では、増加路がなくなったとき、本当に最大であることを証明します。</p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>残余グラフは、増やせる量と減らせる量を弧で表す</li>
                    <li>残余グラフの <InlineMath math="s" /> から <InlineMath math="t" /> への道が増加路である</li>
                    <li>増加路に沿って流量を変えると、値が増える</li>
                    <li>容量が整数なら、手順は有限回で終わる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
