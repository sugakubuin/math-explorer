import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1x, FigA1y } from '../figures/Figures';

export default function PlanarEmbeddings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">電子回路の基板では、同じ層の配線どうしが交差すると短絡してしまいます。回路をグラフとみなしたとき、辺を交差させずに平面に描けるかどうかは、製造上の切実な問題です。</p>

            <p className="leading-relaxed">グラフは点の置き方を問わないので、「交差がある絵」を描けたからといって、交差のない描き方がないとは限りません。</p>

            <p className="leading-relaxed">この節では、交差のない描き方とは何かを定め、面という概念を導入します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平面埋め込み</h2>

            <p className="leading-relaxed">辺は、曲がってもよい線で描きます。議論を厳密にするため、ここでは有限本の線分をつないだ折れ線で描くことにします。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (平面グラフ)">
                <p>グラフの頂点を平面の異なる点に、各辺 <InlineMath math="uv" /> を <InlineMath math="u" /> と <InlineMath math="v" /> を結ぶ自分自身と交わらない折れ線に対応させ、異なる辺の折れ線が共通の端点以外で交わらないようにした描き方を、<b>平面埋め込み</b>（planar embedding、平面描画）という。平面埋め込みを持つグラフを<b>平面的グラフ</b>（planar graph）といい、埋め込みを指定したものを<b>平面グラフ</b>（plane graph）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (4頂点の完全グラフ)">
                <p><InlineMath math="K_4" /> を正方形の4頂点と対角線で描くと、対角線が交差する。しかし、三角形の内部に4つ目の頂点を置き、3つの角と線分で結べば交差がない。よって <InlineMath math="K_4" /> は平面的である。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<><InlineMath math="K_4" /> の2通りの描き方。左は対角線が交差し、右は交差がない平面埋め込み</>}>
                <FigA1x />
            </Figure>

            <p className="leading-relaxed">埋め込みによって平面は、いくつかの領域に分けられます。ここで必要になるのが、平面の位相的な性質です。直感的には明らかですが、証明が必要な事実です。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (折れ線に対するジョルダンの曲線定理)">
                <p>自分自身と交わらない閉じた折れ線 <InlineMath math="P" /> の補集合は、ちょうど2つの連結な領域に分かれる。一方は有界（内側）、他方は非有界（外側）で、<InlineMath math="P" /> の各点のどんな近くにも両方の領域の点がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="p \notin P" /> から、<InlineMath math="P" /> の折れ点の方向を避けて半直線を引き、<InlineMath math="P" /> と交わる回数の偶奇を数える。半直線の向きを少しずつ変えると、折れ点を通り過ぎるときに交わる回数は <InlineMath math="0" /> か <InlineMath math="2" /> だけ変化するので、偶奇は向きによらない。<InlineMath math="P" /> と交わらずに点を動かしても偶奇は変わらないので、偶数の点と奇数の点は <InlineMath math="P" /> を横切らずに結べない。辺の両側の近い点は偶奇が違うので、どちらの類もある。同じ偶奇の2点は、<InlineMath math="P" /> に沿ってすぐそばを進む折れ線で結べる。遠くの点は交わる回数が <InlineMath math="0" /> の向きを持つので、偶数の類が外側、奇数の類が内側である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">面と境界</h2>

            <p className="leading-relaxed">この定理を土台に、埋め込みが作る領域を考えます。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (面)">
                <p>平面グラフの描かれた点の全体を平面から除いた残りの、連結な各領域を<b>面</b>（face）という。非有界な面を<b>外面</b>（outer face）という。面の境界にある辺の全体を、その面の<b>境界</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (4頂点の完全グラフの面)">
                <p>上の平面埋め込みの <InlineMath math="K_4" /> には、小さな三角形の面が3つと、外面が1つあり、面は全部で4つである。</p>
            </ContentBox>

            <p className="leading-relaxed">辺と面の関係について、次の事実を確認しておきます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (辺の両側の面)">
                <p>平面グラフの辺 <InlineMath math="e" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="e" /> が閉路に含まれるならば、<InlineMath math="e" /> の両側は異なる面であり、<InlineMath math="e" /> を除くとこの2つの面が1つになる。</p>
                <p className="mt-2">(2) <InlineMath math="e" /> が橋ならば、<InlineMath math="e" /> の両側は同じ面であり、<InlineMath math="e" /> を除いても面の個数は変わらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="e" /> を含む閉路は、単純な閉じた折れ線を作る。ジョルダンの曲線定理より、<InlineMath math="e" /> の両側の点は内側と外側に分かれるので、同じ面にはなりえない。<InlineMath math="e" /> を除くと両側はつながり、それ以外の面は変わらないので、2つの面が1つになる。</p>
                <p className="mt-2">(2) <InlineMath math="e = uv" /> を除くと、<InlineMath math="u" /> 側の成分と <InlineMath math="v" /> 側の成分は別々になる。<InlineMath math="e" /> の片側の点から、<InlineMath math="u" /> 側の成分の描かれた図形のすぐ外を一周すると、<InlineMath math="e" /> の反対側に到達する。成分は互いに交わらないので、この道は描かれた線を横切らない。よって両側は同じ面である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.1-2" caption={<>閉路の辺を除くと2つの面が1つになる（左から右）</>}>
                <FigA1y />
            </Figure>

            <p className="leading-relaxed">平面に描けないグラフの代表が、<InlineMath math="K_5" /> と <InlineMath math="K_{3,3}" /> です。描こうとすると、どうしても最後の1本が交差します。</p>

            <ContentBox type="example" title="Example 6.1-3 (描けないグラフの直感)">
                <p>3軒の家を、水道、電気、ガスの3つの設備にそれぞれ結びたい。これは <InlineMath math="K_{3,3}" /> を平面に描く問題である。いろいろ試しても、8本まで引くと9本目は必ずどこかと交差する。同様に <InlineMath math="K_5" /> も10本目が引けない。厳密な証明は後の節で行う。</p>
            </ContentBox>

            <p className="leading-relaxed">試行錯誤では「できない」ことを証明できません。次の節で、数の関係を手に入れます。</p>

            <ContentBox type="remark" title="曲線で描いても同じ">
                <p>辺を一般の連続な曲線で描くことを許しても、平面的なグラフの範囲は変わりません。曲線を近くの折れ線で置き換えられるからです。さらに、どの平面的な単純グラフも、すべての辺を線分で描けることがファーリの定理として知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">平面性は、グラフの定義には含まれていない、描き方に関する性質です。それでも、どのグラフが平面的かは、頂点と辺の結びつきだけで決まります。この章の後半では、その判定条件を組合せの言葉で述べます。</p>

            <p className="leading-relaxed">また、埋め込みは1通りとは限りません。同じ平面的グラフでも、描き方によって各面を囲む辺が異なることがあります。</p>

            <p className="leading-relaxed">次の節では、頂点、辺、面の個数の間に成り立つ関係を調べます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>辺を交差させずに描けるグラフを平面的グラフという</li>
                    <li>埋め込みの補集合の領域を面といい、外面も数える</li>
                    <li>閉路の辺の両側は異なる面、橋の両側は同じ面である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
