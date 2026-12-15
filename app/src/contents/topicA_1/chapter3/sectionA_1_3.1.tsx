import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1k } from '../figures/Figures';

export default function DirectedGraphBasics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">一方通行の道路、ウェブページのリンク、仕事の前後関係には、向きがあります。<InlineMath math="a" /> から <InlineMath math="b" /> へ行けても、<InlineMath math="b" /> から <InlineMath math="a" /> へ行けるとは限りません。このような関係を表すには、辺に向きを持たせたグラフを使います。</p>

            <p className="leading-relaxed">向きが付くと、頂点から出る辺と入る辺を区別できるようになり、次数も2種類になります。</p>

            <p className="leading-relaxed">この節では、基本の言葉を定め、無向グラフの握手補題に対応する等式を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有向グラフの定義</h2>

            <p className="leading-relaxed">辺を順序対にすれば、向きが表せます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (有向グラフ)">
                <p>有限集合 <InlineMath math="V" /> と、順序対の集合 <InlineMath math="A \subset V \times V" /> の組 <InlineMath math="D = (V, A)" /> を<b>有向グラフ</b>（directed graph、digraph）という。<InlineMath math="A" /> の元を<b>弧</b>（arc、有向辺）といい、弧 <InlineMath math="(u, v)" /> は <InlineMath math="u" /> から <InlineMath math="v" /> へ向かうと考える。<InlineMath math="u" /> を<b>始点</b>（尾）、<InlineMath math="v" /> を<b>終点</b>（頭）という。以下では、特に断らない限り、始点と終点が同じ弧はないものとする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (3点の循環)">
                <p><InlineMath math="V = \{a, b, c\}" />、<InlineMath math="A = \{(a,b), (b,c), (c,a)\}" /> は、<InlineMath math="a \to b \to c \to a" /> と回る有向グラフである。<InlineMath math="(b, a)" /> は弧ではないので、<InlineMath math="b" /> から <InlineMath math="a" /> へは1歩では行けない。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>3点の循環。矢印が弧の向きを表す</>}>
                <FigA1k />
            </Figure>

            <p className="leading-relaxed">有向グラフの弧の向きを忘れてできる無向グラフを<b>基礎グラフ</b>といいます。向きのない性質を調べるときは、基礎グラフに移して考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次数と握手補題</h2>

            <p className="leading-relaxed">向きがあるので、頂点ごとに2つの数を考えます。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (入次数と出次数)">
                <p>頂点 <InlineMath math="v" /> を終点とする弧の本数を <InlineMath math="v" /> の<b>入次数</b>（in-degree）、始点とする弧の本数を<b>出次数</b>（out-degree）といい、それぞれ <InlineMath math="\deg^-(v)" />、<InlineMath math="\deg^+(v)" /> と書く。入次数が <InlineMath math="0" /> の頂点を<b>源点</b>（source、ソース）、出次数が <InlineMath math="0" /> の頂点を<b>吸込点</b>（sink、シンク）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (循環と一直線の違い)">
                <p>3点の循環では、どの頂点も <InlineMath math="\deg^+ = \deg^- = 1" /> で、源点も吸込点もない。弧が <InlineMath math="(1,2), (2,3)" /> の有向グラフでは、<InlineMath math="1" /> が源点、<InlineMath math="3" /> が吸込点である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の等式は、無向グラフの握手補題に当たるものです。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (有向グラフの握手補題)">
                <p>有向グラフ <InlineMath math="D = (V, A)" /> について、次が成り立つ。</p>
                <BlockMath math="\sum_{v \in V} \deg^+(v) = \sum_{v \in V} \deg^-(v) = |A|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各弧はちょうど1つの始点を持つので、始点ごとに弧を分類すると <InlineMath math="|A|" /> は出次数の和になる。終点ごとに分類すると、入次数の和になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この等式から、全員が自分より多くの人に手紙を出し、受け取るのは少ない、という状況は起こりえないことが分かります。出した数の合計と受け取った数の合計は一致するからです。</p>

            <ContentBox type="example" title="Example 3.1-3 (ウェブのリンク)">
                <p>ウェブページを頂点、ハイパーリンクを弧とすると、出次数はそのページに置かれたリンクの数、入次数はそのページを指すリンクの数になる。検索エンジンは、入ってくるリンクの構造を使ってページの重要度を測る。</p>
            </ContentBox>

            <p className="leading-relaxed">応用では、弧に重みや確率を持たせて使うことが多くあります。向きのあるグラフは、状態の移り変わりを表すのにも適しています。</p>

            <ContentBox type="remark" title="無向グラフとの関係">
                <p>無向グラフの辺 <InlineMath math="uv" /> を、2本の弧 <InlineMath math="(u,v)" /> と <InlineMath math="(v,u)" /> に置き換えると、有向グラフになります。このため、有向グラフについての多くの結果は、無向グラフにも応用できます。実際、ネットワークフローの章では、この置き換えを使います。</p>
            </ContentBox>

            <p className="leading-relaxed">向きのあるグラフでは、無向の場合に当たり前だったことが成り立たなくなります。辺をたどって行けても戻れないかもしれませんし、基礎グラフが連結でも移動できない組が生じます。そのため、定理を使うときは、向きを考慮した条件かどうかを確認する必要があります。</p>

            <p className="leading-relaxed">次数の等式は単純ですが、有向グラフの一筆書きの条件を考えるときの出発点になります。入る弧と出る弧の本数のつり合いは、後の章で何度も現れます。</p>

            <p className="leading-relaxed">次の節では、弧の向きに沿った移動を考え、互いに行き来できる頂点の塊を取り出します。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有向グラフの辺は順序対で、弧と呼ぶ</li>
                    <li>入次数は入ってくる弧の数、出次数は出ていく弧の数である</li>
                    <li>出次数の総和も入次数の総和も、弧の本数に等しい</li>
                </ul>
            </ContentBox>
        </section>
    );
}
