import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1n } from '../figures/Figures';

export default function RootedTrees() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">会社の組織図、ファイルのフォルダ、トーナメント表は、1つの頂点から枝分かれしていく形をしています。どの項目にも、そこへ至る経路がただ1つあります。</p>

            <p className="leading-relaxed">このような構造が根付き木です。探索や整列のアルゴリズムの多くは、根付き木の上で説明できます。</p>

            <p className="leading-relaxed">この節では、用語を定め、枝分かれの数が限られる場合に、頂点の個数が高さの指数関数になることを見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">根付き木の定義</h2>

            <p className="leading-relaxed">根から各頂点への道がただ1つ、という条件で定義します。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (根付き木)">
                <p>有向グラフ <InlineMath math="T" /> の頂点 <InlineMath math="r" /> から、すべての頂点への有向道がちょうど1本ずつあり、<InlineMath math="r" /> に入る弧がないとき、<InlineMath math="T" /> を <InlineMath math="r" /> を根とする<b>根付き木</b>（rooted tree）という。弧 <InlineMath math="(u, v)" /> があるとき、<InlineMath math="u" /> を <InlineMath math="v" /> の<b>親</b>、<InlineMath math="v" /> を <InlineMath math="u" /> の<b>子</b>という。子のない頂点を<b>葉</b>（leaf）、子のある頂点を<b>内部頂点</b>という。根からの道の長さを<b>深さ</b>、深さの最大値を<b>高さ</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (フォルダの階層)">
                <p>ルート <InlineMath math="r" /> の下にフォルダ <InlineMath math="a, b" /> があり、<InlineMath math="a" /> の中にファイル <InlineMath math="c, d" /> があるとする。これは高さ <InlineMath math="2" /> の根付き木で、葉は <InlineMath math="b, c, d" /> の3枚、内部頂点は <InlineMath math="r, a" /> の2個である。</p>
            </ContentBox>

            <p className="leading-relaxed">根以外の頂点は、親をちょうど1つ持ちます。親が2つあると、根からの道が2本できてしまうからです。そのため、頂点が <InlineMath math="n" /> 個の根付き木の弧は <InlineMath math="n - 1" /> 本です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二分木と完全二分木</h2>

            <p className="leading-relaxed">子の数を2以下に制限した木は、計算機の中で特によく使われます。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (二分木)">
                <p>各頂点の子が <InlineMath math="2" /> 個以下の根付き木を<b>二分木</b>（binary tree）という。すべての内部頂点がちょうど <InlineMath math="2" /> 個の子を持ち、すべての葉の深さが等しい二分木を<b>完全二分木</b>（perfect binary tree）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (高さ2の完全二分木)">
                <p>高さ <InlineMath math="2" /> の完全二分木は、根、深さ <InlineMath math="1" /> の頂点 <InlineMath math="2" /> 個、深さ <InlineMath math="2" /> の葉 <InlineMath math="4" /> 枚からなり、頂点は全部で <InlineMath math="7" /> 個である。</p>
            </ContentBox>

            <p className="leading-relaxed">高さが大きくなると、頂点の数は急速に増えます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (完全二分木の大きさ)">
                <p>高さ <InlineMath math="h" /> の完全二分木は、<InlineMath math="2^h" /> 枚の葉を持ち、頂点の総数は次の値である。</p>
                <BlockMath math="2^{h+1} - 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>深さ <InlineMath math="k" /> の頂点の個数が <InlineMath math="2^k" /> であることを、<InlineMath math="k" /> の帰納法で示す。<InlineMath math="k = 0" /> は根だけである。深さ <InlineMath math="k \lt h" /> の頂点はすべて内部頂点で子を <InlineMath math="2" /> 個ずつ持ち、深さ <InlineMath math="k+1" /> の頂点はどれかの子なので、個数は <InlineMath math="2^{k+1}" /> になる。葉は深さ <InlineMath math="h" /> の頂点なので <InlineMath math="2^h" /> 枚である。総数は次の等比数列の和である。</p>
                <BlockMath math="\sum_{k=0}^{h} 2^k = 2^{h+1} - 1" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>高さ <InlineMath math="3" /> の完全二分木。<InlineMath math="15" /> 頂点のうち葉は <InlineMath math="8" /> 枚</>}>
                <FigA1n />
            </Figure>

            <p className="leading-relaxed">逆に、葉が <InlineMath math="m" /> 枚の二分木の高さは <InlineMath math="\log_2 m" /> 以上になります。深さ <InlineMath math="h" /> までには葉が <InlineMath math="2^h" /> 枚しか収まらないからです。</p>

            <ContentBox type="example" title="Example 3.4-3 (高さ3の完全二分木と探索)">
                <p>高さ <InlineMath math="3" /> の完全二分木には <InlineMath math="15" /> 個の頂点がある。各頂点に数を、左の子孫は小さく右の子孫は大きいように置くと、根から高々 <InlineMath math="4" /> 回の比較で <InlineMath math="15" /> 個の中から目的の数を見つけられる。</p>
            </ContentBox>

            <p className="leading-relaxed">データが増えても比較の回数はゆっくりしか増えません。<InlineMath math="100" /> 万個の値でも、高さが <InlineMath math="19" /> の完全二分木に収まります。</p>

            <ContentBox type="remark" title="二分探索木">
                <p>上の例のような二分木を二分探索木といいます。探索、挿入、削除の手間は木の高さに比例するため、木が片寄らないように形を保つ工夫が研究されてきました。</p>
            </ContentBox>

            <p className="leading-relaxed">根付き木の上では、再帰的な考え方がよく働きます。根の子を新しい根とする部分木も根付き木なので、木全体の性質を、子の部分木の性質から組み立てられます。高さや葉の個数は、この方法で計算できます。</p>

            <p className="leading-relaxed">式を木で表す場合も同じです。内部頂点に演算、葉に数を置けば、下から順に値を計算することで式全体の値が求まります。</p>

            <p className="leading-relaxed">次の章では、向きを忘れた「木」を調べます。閉路のない連結グラフという単純な条件が、多くの同値な性質を持ちます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>根から各頂点への有向道が1本だけのグラフを根付き木という</li>
                    <li>子のない頂点を葉、根からの距離を深さという</li>
                    <li>二分木は子が <InlineMath math="2" /> 個以下の根付き木である</li>
                    <li>高さ <InlineMath math="h" /> の完全二分木の葉は <InlineMath math="2^h" /> 枚、頂点は <InlineMath math="2^{h+1} - 1" /> 個である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
