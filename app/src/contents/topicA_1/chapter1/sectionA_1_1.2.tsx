import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1c, FigA1d } from '../figures/Figures';

export default function GraphIsomorphism() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">同じ人間関係を2人が別々に図にすると、点の置き方が違って、まったく別の図に見えることがあります。それでも結びつきの仕方が同じなら、グラフとしては区別する理由がありません。この「同じ形」という考えを正確にするのがこの節の目的です。</p>

            <p className="leading-relaxed">同じであることを示すには、頂点の対応を1つ見つければ足ります。逆に、同じでないことを示すには、あらゆる対応が失敗することを確かめる必要があります。頂点が <InlineMath math="n" /> 個なら対応は <InlineMath math="n!" /> 通りもあるので、すべて調べるのは現実的ではありません。</p>

            <p className="leading-relaxed">そこで、対応の付け方によらない量、つまり不変量を使います。後半では、グラフを自分自身に重ねる対応を集めて、グラフの対称性を測る方法を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラフの同型</h2>

            <p className="leading-relaxed">形が同じとは、頂点の名前を付け替えれば辺まで含めて一致することです。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (グラフの同型)">
                <p>グラフ <InlineMath math="G_1 = (V_1, E_1)" /> と <InlineMath math="G_2 = (V_2, E_2)" /> に対し、全単射 <InlineMath math="f : V_1 \to V_2" /> で、すべての <InlineMath math="u, v \in V_1" /> について次をみたすものを<b>同型写像</b>（isomorphism）という。</p>
                <BlockMath math="uv \in E_1 \iff f(u) f(v) \in E_2" />
                <p className="mt-2">同型写像が存在するとき、<InlineMath math="G_1" /> と <InlineMath math="G_2" /> は<b>同型</b>（isomorphic）であるといい、<InlineMath math="G_1 \cong G_2" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (4頂点の閉じた輪)">
                <p><InlineMath math="G_1" /> を頂点 <InlineMath math="1, 2, 3, 4" />、辺 <InlineMath math="12, 23, 34, 41" /> のグラフ、<InlineMath math="G_2" /> を頂点 <InlineMath math="a, b, c, d" />、辺 <InlineMath math="ac, cb, bd, da" /> のグラフとする。<InlineMath math="f(1) = a" />、<InlineMath math="f(2) = c" />、<InlineMath math="f(3) = b" />、<InlineMath math="f(4) = d" /> と定めると、<InlineMath math="G_1" /> の4本の辺はそれぞれ <InlineMath math="ac, cb, bd, da" /> に移り、<InlineMath math="G_2" /> の辺と過不足なく一致する。よって <InlineMath math="G_1 \cong G_2" /> である。このような <InlineMath math="n" /> 頂点の輪を<b>閉路グラフ</b> <InlineMath math="C_n" /> という。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>同型な2つのグラフ。同じ色の頂点が <InlineMath math="f" /> で対応する</>}>
                <FigA1c />
            </Figure>

            <p className="leading-relaxed">図の上では右のグラフは辺が交差して見えますが、結びつきの仕方は左の四角形と同じです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同型不変量</h2>

            <p className="leading-relaxed">同型なグラフで必ず一致する量を<b>不変量</b>（invariant）といいます。不変量が1つでも異なれば、同型でないと結論できます。</p>

            <p className="leading-relaxed">次の性質で使う言葉を用意します。頂点 <InlineMath math="v" /> に接続する辺の本数を <InlineMath math="v" /> の<b>次数</b>（degree）といい、<InlineMath math="\deg(v)" /> と書きます。次数を小さい順に並べた列を<b>次数列</b>（degree sequence）といいます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (基本的な同型不変量)">
                <p><InlineMath math="G_1 \cong G_2" /> ならば、次が成り立つ。</p>
                <p className="mt-2">(1) 頂点の個数が等しい。</p>
                <p className="mt-2">(2) 辺の本数が等しい。</p>
                <p className="mt-2">(3) 次数列が等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同型写像を <InlineMath math="f" /> とする。(1) <InlineMath math="f" /> は <InlineMath math="V_1" /> から <InlineMath math="V_2" /> への全単射である。</p>
                <p className="mt-2">(2) <InlineMath math="uv \mapsto f(u) f(v)" /> は <InlineMath math="E_1" /> から <InlineMath math="E_2" /> への対応である。<InlineMath math="f" /> が単射なので異なる辺は異なる辺に移り、<InlineMath math="f" /> が全射で同型の条件が両向きに成り立つので、すべての <InlineMath math="E_2" /> の辺が像になる。</p>
                <p className="mt-2">(3) <InlineMath math="v" /> に隣接する頂点の全体は、<InlineMath math="f" /> によって <InlineMath math="f(v)" /> に隣接する頂点の全体に一対一に移る。よって <InlineMath math="\deg(v) = \deg(f(v))" /> であり、次数列が一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不変量は、同型でないことの証拠として働きます。</p>

            <ContentBox type="example" title="Example 1.2-2 (次数列による判定)">
                <p><InlineMath math="C_4" /> と、三角形に辺を1本ぶら下げたグラフ（辺 <InlineMath math="12, 23, 31, 34" />）は、どちらも4頂点4辺である。しかし次数列は <InlineMath math="C_4" /> が <InlineMath math="(2, 2, 2, 2)" />、後者が <InlineMath math="(1, 2, 2, 3)" /> なので、同型ではない。</p>
            </ContentBox>

            <Figure label="Figure 1.2-2" caption={<>頂点数と辺数が同じでも次数列が異なれば同型でない。数字は次数</>}>
                <FigA1d />
            </Figure>

            <p className="leading-relaxed">次数列が一致しても同型とは限りません。たとえば <InlineMath math="C_6" /> と、2つの三角形を並べた6頂点のグラフは、どちらも全頂点の次数が <InlineMath math="2" /> です。しかし後者には、辺でたどって行き来できない頂点の組があるので、同型ではありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己同型群</h2>

            <p className="leading-relaxed">グラフを自分自身に重ねる対応には、そのグラフの対称性が現れます。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (自己同型)">
                <p><InlineMath math="G" /> から <InlineMath math="G" /> への同型写像を <InlineMath math="G" /> の<b>自己同型</b>（automorphism）という。自己同型の全体を <InlineMath math="\mathrm{Aut}(G)" /> と書く。恒等写像は自己同型であり、自己同型の合成と逆写像も自己同型である。この意味で <InlineMath math="\mathrm{Aut}(G)" /> は写像の合成について閉じた集まりであり、<InlineMath math="G" /> の<b>自己同型群</b>（automorphism group）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (完全グラフと道グラフ)">
                <p><InlineMath math="K_3" /> では、頂点のどの並べ替えも辺を保つので、自己同型は <InlineMath math="3! = 6" /> 個ある。これは3文字の置換の全体（3次対称群 <InlineMath math="S_3" />）である。<InlineMath math="P_3" /> では、次数 <InlineMath math="2" /> の中央の頂点は動かせないので、自己同型は恒等写像と両端の入れ替えの2個だけである。</p>
            </ContentBox>

            <p className="leading-relaxed">自己同型が多いほど、グラフは対称性が高いといえます。逆に、恒等写像しか自己同型を持たないグラフもあり、頂点が多くなるとほとんどのグラフがそうなることが知られています。</p>

            <ContentBox type="remark" title="同型判定の難しさ">
                <p>2つのグラフが同型かどうかを判定する問題は、答えが「同型」なら対応を示して簡単に確かめられます。一方で、どんな入力にも多項式時間で判定できる方法があるかどうかは未解決です。2015年にはバーバイが、準多項式時間で判定できることを示しました。</p>
            </ContentBox>

            <p className="leading-relaxed">同型という考えを使うと、以降の章の主張は、頂点の名前によらないグラフの形についての主張になります。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>辺を保つ全単射があるとき、2つのグラフは同型であるという</li>
                    <li>頂点数、辺数、次数列は同型不変量である</li>
                    <li>不変量が一致しても、同型とは限らない</li>
                    <li>自分自身への同型の全体を自己同型群という</li>
                </ul>
            </ContentBox>
        </section>
    );
}
