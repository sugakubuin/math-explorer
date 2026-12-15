import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1j } from '../figures/Figures';

export default function BipartiteCharacterization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">求職者と仕事、学生と研究室のように、2種類の対象の間の関係を表すグラフでは、辺は必ず異なる種類の頂点を結びます。同じ種類どうしを結ぶ辺はありません。</p>

            <p className="leading-relaxed">このような形のグラフを二部グラフといいます。与えられたグラフが二部グラフかどうかは、見た目では分かりにくいことがあります。</p>

            <p className="leading-relaxed">この節の主定理は、その判定が「長さが奇数の閉路があるかどうか」に帰着するというものです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二部グラフの定義</h2>

            <p className="leading-relaxed">定義では、頂点を2色に塗り分けられることを要求します。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (二部グラフ)">
                <p>頂点集合が、交わらない2つの集合 <InlineMath math="X, Y" /> の和になり、すべての辺が <InlineMath math="X" /> の頂点と <InlineMath math="Y" /> の頂点を結ぶグラフを<b>二部グラフ</b>（bipartite graph）といい、<InlineMath math="G = (X, Y, E)" /> と書く。<InlineMath math="X" /> と <InlineMath math="Y" /> を<b>部</b>（part）という。<InlineMath math="|X| = m" />、<InlineMath math="|Y| = n" /> で、<InlineMath math="X" /> のすべての頂点が <InlineMath math="Y" /> のすべての頂点と隣接する二部グラフを<b>完全二部グラフ</b>（complete bipartite graph）といい、<InlineMath math="K_{m,n}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (完全二部グラフと四角形)">
                <p><InlineMath math="K_{2,3}" /> の辺は <InlineMath math="2 \times 3 = 6" /> 本である。<InlineMath math="X" /> の頂点を先に並べると、隣接行列は、対角の位置に零行列、残りの位置にすべての成分が <InlineMath math="1" /> の行列が並ぶ形になる。また <InlineMath math="C_4" /> は、向かい合う2頂点ずつを部とすると <InlineMath math="K_{2,2}" /> と同型である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="m = 1" /> の場合の <InlineMath math="K_{1,n}" /> は、1つの中心から <InlineMath math="n" /> 本の辺が出る形で、<b>星グラフ</b>（star）と呼びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">奇閉路による特徴づけ</h2>

            <p className="leading-relaxed">二部グラフの中を歩くと、<InlineMath math="X" /> と <InlineMath math="Y" /> を交互に訪れます。出発点に戻るには偶数回歩く必要があるので、閉路の長さは偶数です。次の定理は、この必要条件が十分条件にもなることを述べます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (二部グラフの特徴づけ)">
                <p>グラフ <InlineMath math="G" /> が二部グラフであることと、<InlineMath math="G" /> が奇閉路を含まないことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二部グラフ <InlineMath math="(X, Y, E)" /> の閉路 <InlineMath math="v_0 v_1 \cdots v_k = v_0" /> では、頂点の属する部が1歩ごとに入れ替わる。<InlineMath math="v_k = v_0" /> は同じ部に属するので、<InlineMath math="k" /> は偶数である。</p>
                <p className="mt-2">逆に <InlineMath math="G" /> に奇閉路がないとする。成分ごとに考えればよいので、<InlineMath math="G" /> は連結とする。頂点 <InlineMath math="r" /> を1つ固定し、次のように分ける。</p>
                <BlockMath math="\begin{aligned} X &= \{ v : d(r, v) \text{ は偶数} \}, \\ Y &= \{ v : d(r, v) \text{ は奇数} \} \end{aligned}" />
                <p className="mt-2">同じ部の2頂点 <InlineMath math="u, v" /> が隣接すると仮定する。<InlineMath math="r" /> から <InlineMath math="u" /> への最短路、辺 <InlineMath math="uv" />、<InlineMath math="v" /> から <InlineMath math="r" /> への最短路の逆順をつなぐと、長さ <InlineMath math="d(r,u) + 1 + d(r,v)" /> の閉じた歩道になる。<InlineMath math="d(r,u)" /> と <InlineMath math="d(r,v)" /> の偶奇が同じなので、この長さは奇数である。奇数長の閉じた歩道があれば奇閉路があるので、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>出発点 <InlineMath math="r" /> からの距離の偶奇で2色に塗る。辺は隣り合う層を結ぶ</>}>
                <FigA1j />
            </Figure>

            <p className="leading-relaxed">この証明は、そのまま判定の手順になります。1つの頂点から近い順に調べ、距離の偶奇で色を塗り、同じ色の頂点を結ぶ辺が見つかれば二部でない、と判断できます。近い順に調べる方法を<b>幅優先探索</b>（breadth-first search、BFS）といいます。</p>

            <ContentBox type="example" title="Example 2.3-2 (輪の場合)">
                <p><InlineMath math="C_6" /> の頂点を順に <InlineMath math="1, \dots, 6" /> とすると、<InlineMath math="X = \{1,3,5\}" />、<InlineMath math="Y = \{2,4,6\}" /> と分けられるので二部グラフである。一方 <InlineMath math="C_5" /> は長さ <InlineMath math="5" /> の奇閉路そのものなので、二部グラフではない。</p>
            </ContentBox>

            <p className="leading-relaxed">奇閉路があることは、1つ示せば二部でないことの証拠になります。二部であることは、2色の塗り分けを示せば証拠になります。どちらの答えにも短い証拠があるのは、定理が同値を述べているおかげです。</p>

            <ContentBox type="remark" title="二部グラフが活躍する章">
                <p>二部グラフは、2色で塗れるグラフとして彩色の章に、仕事の割り当ての舞台としてマッチングの章に現れます。また固有値の章では、隣接行列の固有値が <InlineMath math="0" /> を中心に対称に並ぶという、もう一つの特徴づけを与えます。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の形にも注目してください。「二部である」という、塗り分けの存在を問う条件が、「奇閉路がない」という、禁止される部分の有無に言い換えられました。このような言い換えは、後の平面グラフの章でも現れます。</p>

            <p className="leading-relaxed">ここまでは辺に向きのないグラフを扱いました。次の章では、向きを持つグラフを調べます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>頂点を2つの部に分け、辺が部の間だけを結ぶグラフを二部グラフという</li>
                    <li>完全二部グラフ <InlineMath math="K_{m,n}" /> の辺は <InlineMath math="mn" /> 本である</li>
                    <li>二部グラフであることと奇閉路がないことは同値である</li>
                    <li>距離の偶奇で塗り分ければ、二部かどうかを判定できる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
