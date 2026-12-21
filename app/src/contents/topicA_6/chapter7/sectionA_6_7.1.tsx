import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function LDPCCodesOverview() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでの章の符号は、代数的な構造を使って、最小距離を保証するものでした。一方、現代の通信規格（Wi-Fi、5G、衛星放送など）では、検査行列の 1 の個数が非常に少ない符号、LDPC 符号（low-density parity-check code、低密度パリティ検査符号）が広く使われています。最小距離の保証はやや弱くなりますが、簡単な反復的アルゴリズムで、シャノン限界に迫る性能が出ます。</p>

            <p className="leading-relaxed">この節では、検査行列の疎な構造を、二部グラフ（タナーグラフ）で表し、いくつかの基本的な性質を証明します。次に、消失通信路での、最も簡単な復号法（ピーリング復号）が成功する条件を、グラフの構造（停止集合）で特徴づけます。例には、完全グラフ <InlineMath math="K_4" /> から作る小さな符号を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">疎な検査行列とタナーグラフ</h2>

            <ContentBox type="definition" title="Definition 7.1-1 (正則 LDPC 符号とタナーグラフ)">
                <p>検査行列 <InlineMath math="H" /> の各列に 1 がちょうど <InlineMath math="d_v" /> 個、各行に 1 がちょうど <InlineMath math="d_c" /> 個あり、<InlineMath math="d_v, d_c" /> が符号長 <InlineMath math="n" /> に比べて小さい <InlineMath math="\mathbb{F}_2" /> 上の符号を、<b>正則 <InlineMath math="(d_v, d_c)" /> LDPC 符号</b>という。</p>
                <p className="mt-2"><InlineMath math="H" /> に対し、列に対応する<b>変数ノード</b>と、行に対応する<b>検査ノード</b>をもつ二部グラフを、<b>タナーグラフ</b>という。<InlineMath math="H_{ij} = 1" /> のとき、検査ノード <InlineMath math="i" /> と変数ノード <InlineMath math="j" /> を辺で結ぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (K_4 の符号)">
                <p>完全グラフ <InlineMath math="K_4" /> の頂点を <InlineMath math="0, 1, 2, 3" />、辺を <InlineMath math="01, 02, 03, 12, 13, 23" /> とし、頂点と辺の接続行列を検査行列とする。</p>
                <BlockMath math="H = \begin{pmatrix} 1 & 1 & 1 & 0 & 0 & 0 \\ 1 & 0 & 0 & 1 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 & 1 & 1 \end{pmatrix}" />
                <p>各列（辺）には、両端の 2 頂点に対応する 1 が 2 個、各行（頂点）には、接続する 3 辺に対応する 1 が 3 個あるので、正則 <InlineMath math="(2, 3)" /> の符号である。変数ノードは 6 個の辺、検査ノードは 4 個の頂点である。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<><InlineMath math="K_4" /> の接続行列に対するタナーグラフ。上の 6 個が変数ノード（辺）、下の 4 個が検査ノード（頂点）で、各変数ノードは 2 個、各検査ノードは 3 個の相手と結ばれる（Example 7.1-1）。</>}>
                <Fig7_1_1 />
            </Figure>

            <p className="leading-relaxed">LDPC 符号の符号化率は、検査行列の行数と、1 の個数の関係から評価できます。行がすべて独立とは限らないので、符号化率は、下から評価されます。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (設計レート)">
                <p>検査行列 <InlineMath math="H" /> の行数を <InlineMath math="m" /> とすると、<InlineMath math="k \ge n - m" /> である。正則 <InlineMath math="(d_v, d_c)" /> LDPC 符号では、<InlineMath math="m \le n\,d_v/d_c" /> が成り立つので、符号化率は次の下界をもつ。</p>
                <BlockMath math="\frac{k}{n} \ge 1 - \frac{d_v}{d_c}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>符号の次元は、<InlineMath math="k = n - \operatorname{rank} H" /> である。<InlineMath math="\operatorname{rank} H \le m" /> なので、<InlineMath math="k \ge n - m" /> である。</p>
                <p className="mt-2">正則な場合、1 の総数を 2 通りに数える。各列に <InlineMath math="d_v" /> 個で、全体では <InlineMath math="n\,d_v" /> 個である。各行に <InlineMath math="d_c" /> 個で、全体では <InlineMath math="m\,d_c" /> 個である。両者は等しいので、<InlineMath math="m = n\,d_v/d_c" /> である。したがって、<InlineMath math="k \ge n - m = n(1 - d_v/d_c)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.1-2 (K_4 の符号のレート)">
                <p><InlineMath math="K_4" /> の符号で、<InlineMath math="n = 6" />、<InlineMath math="m = 4" />、<InlineMath math="d_v = 2" />、<InlineMath math="d_c = 3" /> である。設計レートは <InlineMath math="1 - 2/3 = 1/3" /> で、<InlineMath math="k \ge 6 - 4 = 2" /> である。</p>
                <p className="mt-2">実際には、4 つの行の和が 0 になる（各列に 1 が 2 個）ので、行は独立ではなく、階数は 3 である。したがって <InlineMath math="k = 6 - 3 = 3" /> で、実際のレート <InlineMath math="1/2" /> は、設計レートより大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、検査行列が、グラフの接続行列になっている符号は、グラフの閉路と結びつきます。最小距離が、グラフの最短の閉路の長さ（ガース）に等しくなります。</p>

            <ContentBox type="proposition" title="Proposition 7.1-2 (閉路符号の最小距離)">
                <p>閉路をもつグラフ <InlineMath math="G" /> の頂点と辺の接続行列を検査行列とする <InlineMath math="\mathbb{F}_2" /> 上の符号（<b>閉路符号</b>）の最小距離は、<InlineMath math="G" /> の最短の閉路の長さ（<b>ガース</b>）に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>辺の集合 <InlineMath math="F" /> の特性ベクトルが符号語であることは、各頂点に接続する <InlineMath math="F" /> の辺の個数が偶数であることと同値である。閉路の辺の集合は、各頂点の次数が 0 か 2 なので、符号語で、重みは閉路の長さに等しい。したがって、<InlineMath math="d \le" /> ガースである。</p>
                <p className="mt-2">逆に、空でない符号語 <InlineMath math="F" /> では、<InlineMath math="F" /> に接続する各頂点の次数は 2 以上の偶数である。<InlineMath math="F" /> の辺をたどる最長の路を考えると、その終点は、次数 2 以上なので、路上の別の頂点とも結ばれ、閉路ができる。したがって <InlineMath math="F" /> は閉路を含み、重みはガース以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.1-3 (K_4 のガース)">
                <p><InlineMath math="K_4" /> は、任意の 3 頂点が三角形をなすので、ガースは 3 で、符号の最小距離は 3 である。重み 3 の符号語は、4 個の三角形に対応する。</p>
                <BlockMath math="000111,\quad 110100,\quad 101010,\quad 011001" />
                <p>たとえば <InlineMath math="110100" /> は、辺 <InlineMath math="01, 02, 12" /> の三角形である。したがって、<InlineMath math="K_4" /> の符号は <InlineMath math="[6, 3, 3]" /> 符号である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">消失通信路での復号</h2>

            <p className="leading-relaxed">消失通信路は、記号が確率的に消えて、どの位置が消えたかが、受信側に分かる通信路です。この通信路では、LDPC 符号の復号が、検査式を 1 つずつ使って、未知の記号を順に決めていく単純な手順になります。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (停止集合とピーリング復号)">
                <p><b>ピーリング復号</b>は、次の操作を、可能な限りくり返す。消えた記号を含む検査式で、未知の記号がちょうど 1 個のものを選び、その式から、その記号の値を決める。</p>
                <p className="mt-2">変数ノードの空でない集合 <InlineMath math="S" /> で、<InlineMath math="S" /> に隣接するどの検査ノードも、<InlineMath math="S" /> の中の変数ノードと 2 個以上つながっているものを、<b>停止集合</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 (K_4 の符号のピーリング復号)">
                <p>符号語 <InlineMath math="110100" /> の位置 1 と 4（辺 <InlineMath math="01" /> と <InlineMath math="12" />）が消えて、<InlineMath math="(?, 1, 0, ?, 0, 0)" /> が受信されたとする。</p>
                <p className="mt-2">頂点 0（辺 01, 02, 03）の検査式では、未知は辺 01 だけで、<InlineMath math="x_{01} + 1 + 0 = 0" /> から <InlineMath math="x_{01} = 1" /> が決まる。次に頂点 1（辺 01, 12, 13）の検査式で、未知は辺 12 だけになり、<InlineMath math="1 + x_{12} + 0 = 0" /> から <InlineMath math="x_{12} = 1" /> が決まる。復号の結果は <InlineMath math="(1, 1, 0, 1, 0, 0)" /> で、送られた符号語に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">ピーリング復号が成功するかどうかは、消えた位置の集合が、停止集合を含むかどうかだけで決まります。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (ピーリング復号の成否)">
                <p>消失通信路で、ピーリング復号が、すべての消失を回復することは、消失位置の集合 <InlineMath math="E" /> が、停止集合を含まないことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E" /> が停止集合 <InlineMath math="S" /> を含むとする。復号が進む間、<InlineMath math="S" /> の変数が 1 つも決まっていなければ、<InlineMath math="S" /> に隣接する各検査式は、<InlineMath math="S" /> 内の未知を 2 個以上含むので、未知が 1 個だけの式にはならない。したがって、<InlineMath math="S" /> の変数を決める式は、最初から存在せず、<InlineMath math="S" /> の変数は、決まらないまま残る。</p>
                <p className="mt-2">逆に、<InlineMath math="E" /> が停止集合を含まないとする。復号が止まったときの未知の集合 <InlineMath math="U \subset E" /> が空でなければ、止まった状態では、<InlineMath math="U" /> に隣接するどの検査式も、未知を 1 個だけ含むことがなく、2 個以上含む。つまり <InlineMath math="U" /> は停止集合で、<InlineMath math="E" /> に含まれる。これは仮定に反するので、<InlineMath math="U = \emptyset" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.1-5 (K_4 の符号の停止集合)">
                <p>三角形をなす 3 辺 <InlineMath math="01, 02, 12" />（位置 1, 2, 4）の消失を考える。頂点 0 の検査式（辺 01, 02, 03）の未知は 01 と 02 の 2 個、頂点 1（辺 01, 12, 13）は 01 と 12 の 2 個、頂点 2（辺 02, 12, 23）は 02 と 12 の 2 個である。頂点 3 の検査式は、未知を含まない。</p>
                <p className="mt-2">未知が 1 個の式がないので、復号は止まる。この 3 辺は停止集合である。実際、この 3 辺は、符号語 <InlineMath math="110100" /> の台でもあり、これらの位置の値だけでは、符号語を決められない。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="密度発展とタナーグラフの性質">
                <p>LDPC 符号の性能は、タナーグラフの構造で決まります。この符号は、1960 年代にギャラガー（Gallager）が考案し、1990 年代に再発見されました。符号長が大きいランダムなグラフに対して、反復復号の性能を解析する方法が、密度発展です。</p>
                <p>LDPC 符号は、5G の標準規格や Wi-Fi、衛星放送、ハードディスクの誤り訂正などに使われています。短い符号では、小さな停止集合が性能を決めるので、タナーグラフの設計が重要になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、LDPC 符号をタナーグラフで表し、閉路符号の最小距離と、消失通信路でのピーリング復号の成否を調べました。次の節では、別の方向から、シャノン限界に迫る符号として、ターボ符号を調べます。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正則 <InlineMath math="(d_v, d_c)" /> LDPC 符号の符号化率は、<InlineMath math="1 - d_v/d_c" /> 以上である（Proposition 7.1-1）。</li>
                    <li>グラフの閉路符号の最小距離は、ガースに等しい（Proposition 7.1-2）。</li>
                    <li>消失通信路でのピーリング復号は、消失位置が停止集合を含まないときに限って成功する（Theorem 7.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
