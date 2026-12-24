import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MaxFlowMinCut() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">道路網で、ある地点から別の地点まで、1 時間に何台の車を通せるか。パイプラインで、水をどれだけ流せるか。通信網で、2 点間にどれだけのデータを送れるか。これらは、枝ごとに容量が決まったネットワークで、始点から終点まで、最大でどれだけの量を流せるかを求める、最大フロー問題です。この問題は、LP として書け、その双対問題が、ネットワークを分断する最小のカットを求める問題になります。</p>

            <p className="leading-relaxed">この節では、フローとカットを定義し、フローの値がカットの容量以下であることを示します。そのうえで、増加道を繰り返し見つけてフローを増やすフォード・ファルカーソンの算法を調べ、最大フローの値が、最小カットの容量に等しいこと（最大フロー最小カット定理）を証明します。容量が整数ならば、最大フローも整数にとれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フローとカット</h2>

            <ContentBox type="definition" title="Definition 4.5-1 (ネットワークとフロー)">
                <p>有向グラフ <InlineMath math="G = (V, E)" />、始点 <InlineMath math="s \in V" />、終点 <InlineMath math="t \in V" />、各枝 <InlineMath math="e \in E" /> の容量 <InlineMath math="u_e \ge 0" /> の組を<b>ネットワーク</b>という。各枝に実数 <InlineMath math="f_e" /> を割り当てる関数 <InlineMath math="f" /> が、次の 2 条件を満たすとき、<b>フロー</b>（flow）という。</p>
                <p>(1) 容量条件：すべての枝 <InlineMath math="e" /> で <InlineMath math="0 \le f_e \le u_e" />。</p>
                <p className="mt-2">(2) 保存条件：<InlineMath math="s, t" /> 以外のすべての頂点 <InlineMath math="v" /> で、<InlineMath math="v" /> に入る枝の <InlineMath math="f" /> の和と、出る枝の <InlineMath math="f" /> の和は等しい。</p>
                <p className="mt-2"><InlineMath math="s" /> から出る量から、<InlineMath math="s" /> に入る量を引いたものを、フローの<b>値</b> <InlineMath math="|f|" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (ネットワークとフロー)">
                <p>頂点 <InlineMath math="s, a, b, t" />、枝 <InlineMath math="s \to a" />（容量 3）、<InlineMath math="s \to b" />（容量 2）、<InlineMath math="a \to b" />（容量 1）、<InlineMath math="a \to t" />（容量 2）、<InlineMath math="b \to t" />（容量 2）のネットワークを考える。<InlineMath math="s \to a" /> に 2、<InlineMath math="a \to t" /> に 2、<InlineMath math="s \to b" /> に 1、<InlineMath math="b \to t" /> に 1、残りの枝に 0 を流すフローは、容量条件と保存条件を満たし、値 <InlineMath math="|f| = 2 + 1 = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ネットワークを、始点の側と終点の側に分けたとき、始点側から終点側へ向かう枝の容量の合計が、その分け方での通過量の上限になります。</p>

            <ContentBox type="definition" title="Definition 4.5-2 (カット)">
                <p><InlineMath math="s \in S" />、<InlineMath math="t \notin S" /> を満たす頂点の部分集合 <InlineMath math="S \subseteq V" /> を、<b><InlineMath math="s" />-<InlineMath math="t" /> カット</b>という。<InlineMath math="S" /> から出て <InlineMath math="V \setminus S" /> に入る枝の容量の合計を、そのカットの<b>容量</b>という。</p>
                <BlockMath math="\operatorname{cap}(S) = \sum_{e \,:\, S \to V \setminus S} u_e" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (カットの容量)">
                <p>Example 4.5-1 のネットワークで、4 つのカットの容量を求める。<InlineMath math="S = \{s\}" /> では <InlineMath math="3 + 2 = 5" />、<InlineMath math="S = \{s, a\}" /> では <InlineMath math="s \to b, \ a \to b, \ a \to t" /> の <InlineMath math="2 + 1 + 2 = 5" />、<InlineMath math="S = \{s, b\}" /> では <InlineMath math="s \to a, \ b \to t" /> の <InlineMath math="3 + 2 = 5" />、<InlineMath math="S = \{s, a, b\}" /> では <InlineMath math="a \to t, \ b \to t" /> の <InlineMath math="2 + 2 = 4" /> である。最小のカットの容量は 4 である。</p>
            </ContentBox>

            <p className="leading-relaxed">フローの値は、カットの容量を、超えることができません。これは、LP の弱双対定理に当たります。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (フローの値とカットの容量)">
                <p>任意のフロー <InlineMath math="f" /> と、任意の <InlineMath math="s" />-<InlineMath math="t" /> カット <InlineMath math="S" /> について、次が成り立つ。</p>
                <BlockMath math="|f| = \sum_{e : S \to V \setminus S} f_e - \sum_{e : V \setminus S \to S} f_e \le \operatorname{cap}(S)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各頂点 <InlineMath math="v \in S" /> について、<InlineMath math="v" /> から出る量から、入る量を引いた値を考える。<InlineMath math="v = s" /> では、これは <InlineMath math="|f|" /> で、<InlineMath math="v \ne s" /> では、<InlineMath math="v \ne t" /> なので、保存条件により 0 である。これらを <InlineMath math="v \in S" /> で足すと、<InlineMath math="S" /> の内部の枝の寄与は、出る量と入る量で打ち消し合い、<InlineMath math="S" /> と外部を結ぶ枝の寄与だけが残るので、最初の等式を得る。</p>
                <p className="mt-2">不等式は、容量条件により、<InlineMath math="S" /> から出る枝で <InlineMath math="f_e \le u_e" />、入る枝で <InlineMath math="f_e \ge 0" /> であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">増加道と最大フロー最小カット定理</h2>

            <p className="leading-relaxed">フローを増やす方法を考えます。まだ容量に余裕のある枝をたどって、始点から終点まで進める道があれば、その道に沿って流す量を増やせます。また、すでに流れているフローを戻す（打ち消す）ことも、増加の一種です。この 2 つを合わせたものを、残余ネットワークで表します。</p>

            <ContentBox type="definition" title="Definition 4.5-3 (残余ネットワークと増加道)">
                <p>フロー <InlineMath math="f" /> に対し、次の枝からなるグラフを<b>残余ネットワーク</b>（residual network）という。</p>
                <p>(1) 枝 <InlineMath math="e = (v \to w)" /> で、<InlineMath math="f_e < u_e" /> のものは、<InlineMath math="v \to w" /> に残余容量 <InlineMath math="u_e - f_e" /> の枝（前向きの枝）として含む。</p>
                <p className="mt-2">(2) 枝 <InlineMath math="e = (v \to w)" /> で、<InlineMath math="f_e > 0" /> のものは、逆向きの <InlineMath math="w \to v" /> に残余容量 <InlineMath math="f_e" /> の枝（後ろ向きの枝）として含む。</p>
                <p className="mt-2">残余ネットワークの中の、<InlineMath math="s" /> から <InlineMath math="t" /> への有向の道を<b>増加道</b>（augmenting path）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-3 (増加道)">
                <p>Example 4.5-1 のフロー（値 3）の残余ネットワークは、前向きの枝として、<InlineMath math="s \to a" />（1）、<InlineMath math="s \to b" />（1）、<InlineMath math="a \to b" />（1）、<InlineMath math="b \to t" />（1）をもち、後ろ向きの枝として、<InlineMath math="a \to s" />（2）、<InlineMath math="t \to a" />（2）、<InlineMath math="b \to s" />（1）、<InlineMath math="t \to b" />（1）をもつ（<InlineMath math="a \to t" /> は満杯で、前向きの枝はない）。増加道の 1 つは <InlineMath math="s \to b \to t" /> で、残余容量の最小は 1 である。この道に沿って 1 だけ流すと、<InlineMath math="s \to b" /> と <InlineMath math="b \to t" /> のフローがどちらも 2 になり、フローの値は 4 になる。</p>
            </ContentBox>

            <p className="leading-relaxed">増加道がなくなるまで、フローを増やし続ける方法が、フォード・ファルカーソンの算法です。この算法が止まったとき、フローは最大で、その値は最小カットの容量に等しくなります。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (最大フロー最小カット定理)">
                <p>すべての容量が整数のネットワークで、増加道の残余容量の最小値だけフローを増やす操作を、増加道がなくなるまで繰り返す（初期フローは 0）。このとき、操作は有限回で停止し、停止時のフロー <InlineMath math="f" /> は整数値で、次が成り立つ。</p>
                <BlockMath math="|f| = \max_{f'} |f'| = \min_{S} \operatorname{cap}(S)" />
                <p>特に、最大フローの値は、最小カットの容量に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整数性と停止性：フローが整数値ならば、残余容量も整数なので、増加道の残余容量の最小値は 1 以上の整数で、増やしたあとのフローも整数値である。フローの値は、毎回 1 以上増えるが、Proposition 4.5-1 により、<InlineMath math="\operatorname{cap}(\{s\})" /> 以下なので、操作は有限回で停止する。</p>
                <p className="mt-2">停止時には、残余ネットワークに、<InlineMath math="s" /> から <InlineMath math="t" /> への道がない。<InlineMath math="S" /> を、残余ネットワークで <InlineMath math="s" /> から到達できる頂点全体とすると、<InlineMath math="s \in S" />、<InlineMath math="t \notin S" /> で、<InlineMath math="S" /> は <InlineMath math="s" />-<InlineMath math="t" /> カットである。<InlineMath math="S" /> から出る元の枝 <InlineMath math="e" /> は、満杯 <InlineMath math="f_e = u_e" /> でなければならない（そうでなければ、前向きの枝があり、到達できる頂点が増える）。<InlineMath math="S" /> に入る元の枝 <InlineMath math="e" /> は、<InlineMath math="f_e = 0" /> でなければならない（そうでなければ、後ろ向きの枝があり、同様である）。</p>
                <p className="mt-2">したがって、Proposition 4.5-1 の等式から、<InlineMath math="|f| = \displaystyle\sum_{S \to V \setminus S} u_e - 0 = \operatorname{cap}(S)" /> となる。任意のフロー <InlineMath math="f'" /> と任意のカット <InlineMath math="S'" /> について <InlineMath math="|f'| \le \operatorname{cap}(S')" /> なので、<InlineMath math="f" /> は最大フロー、<InlineMath math="S" /> は最小カットで、値は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 4.5-3 の続きで、算法が止まる様子を確かめます。</p>

            <ContentBox type="example" title="Example 4.5-4 (最大フローの計算)">
                <p>Example 4.5-3 の続きで、フロー値 4 の残余ネットワークを調べる。このとき、<InlineMath math="s \to a" /> のフローは 2、<InlineMath math="a \to t" /> は 2、<InlineMath math="s \to b" /> は 2、<InlineMath math="b \to t" /> は 2 である。<InlineMath math="s" /> から到達できるのは、<InlineMath math="s \to a" />（残余 1）で <InlineMath math="a" />、<InlineMath math="a \to b" />（残余 1）で <InlineMath math="b" /> だけで、<InlineMath math="a \to t" /> と <InlineMath math="b \to t" /> は満杯なので、<InlineMath math="t" /> には到達できない。</p>
                <p className="mt-2">到達可能な頂点の集合 <InlineMath math="S = \{s, a, b\}" /> のカットの容量は <InlineMath math="2 + 2 = 4" /> で、フローの値 4 に等しい。したがって、最大フローは 4 で、Example 4.5-2 で求めた最小カットの容量 4 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">最大フロー最小カット定理は、LP の双対性の特別な場合として理解できます。</p>

            <ContentBox type="remark" title="LP の双対性との関係">
                <p>最大フロー問題を LP として書くと、制約行列は、有向グラフの節点と枝の接続行列で、全ユニモジュラです。したがって、容量が整数ならば、LP の頂点が整数点で、Theorem 4.5-1 の整数性が、§4.3 の結果としても導かれます。また、カット <InlineMath math="S" /> の容量を最小にする問題が、この LP の双対問題になり、最大フロー最小カット定理は、強双対定理（Theorem 3.3-1）の特別な場合です。実際の算法では、増加道を最短の道（枝の数が最小）にとるエドモンズ・カープの算法などで、反復の回数を、容量の大きさによらない多項式にできます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、この最大フロー最小カット定理を使って、二部グラフのマッチングに関する定理を導きます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フローは、容量条件と保存条件を満たす枝の流量で、値は始点から出る正味の量である。カットの容量は、始点側から出る枝の容量の合計である。</li>
                    <li>フローの値は、どのカットの容量以下である。</li>
                    <li>増加道に沿ってフローを増やす操作を、増加道がなくなるまで繰り返すと、最大フローが得られる。</li>
                    <li>最大フロー最小カット定理：最大フローの値は、最小カットの容量に等しい。容量が整数ならば、最大フローは整数値にとれる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
