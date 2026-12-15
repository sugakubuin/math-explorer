import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1o } from '../figures/Figures';

export default function TreeCharacterizations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">島どうしを橋で結んで、どの島へも行けるようにしたいとします。橋の建設には費用がかかるので、無駄な橋は作りたくありません。無駄がないとは、どの橋を外しても行けない島ができるということです。</p>

            <p className="leading-relaxed">このような必要最小限のつながり方をするグラフが木です。木は、グラフの中で最も単純で、かつ最も役に立つ構造の一つです。</p>

            <p className="leading-relaxed">この節では、木がいくつもの異なる言い方で特徴づけられることを示します。状況に応じて使いやすい言い方を選べるようになります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">木の定義</h2>

            <p className="leading-relaxed">定義は2つの条件を組み合わせます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (木と森)">
                <p>閉路を含まない連結グラフを<b>木</b>（tree）という。閉路を含まないグラフを<b>森</b>（forest）という。次数が <InlineMath math="1" /> の頂点を<b>葉</b>（leaf）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (道グラフと三角形)">
                <p>道グラフ <InlineMath math="P_n" /> と星グラフ <InlineMath math="K_{1,n}" /> は木である。<InlineMath math="K_3" /> は閉路を含むので木ではない。<InlineMath math="P_2 \cup P_3" /> は閉路を含まないが連結でないので、森であって木ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">森の各連結成分は木なので、森は木がいくつか集まったものです。名前の通りになっています。</p>

            <p className="leading-relaxed">まず、木には端があることを示します。これが帰納法の足場になります。</p>

            <ContentBox type="lemma" title="Lemma 4.1-1 (葉の存在)">
                <p>頂点が <InlineMath math="2" /> 個以上の木には、葉が少なくとも <InlineMath math="2" /> 個ある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さが最大の道 <InlineMath math="v_0 v_1 \cdots v_k" /> をとる。木は連結で頂点が2個以上なので <InlineMath math="k \geq 1" /> である。<InlineMath math="v_0" /> が <InlineMath math="v_1" /> 以外の頂点 <InlineMath math="u" /> と隣接するとする。<InlineMath math="u" /> が道の上になければ道を延ばせ、最大性に反する。<InlineMath math="u = v_i" />（<InlineMath math="i \geq 2" />）なら閉路ができる。よって <InlineMath math="v_0" /> の次数は <InlineMath math="1" /> であり、<InlineMath math="v_k" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">木の同値条件</h2>

            <p className="leading-relaxed">次の定理は、木であることを、辺の本数や道の一意性で言い換えます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (木の特徴づけ)">
                <p>頂点が <InlineMath math="n" /> 個のグラフ <InlineMath math="G" /> について、次の4条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="G" /> は木である。</p>
                <p className="mt-2">(2) <InlineMath math="G" /> は連結で、辺が <InlineMath math="n - 1" /> 本である。</p>
                <p className="mt-2">(3) <InlineMath math="G" /> は閉路を含まず、辺が <InlineMath math="n - 1" /> 本である。</p>
                <p className="mt-2">(4) どの2頂点の間にも、道がちょうど1本ある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="n" /> 頂点の木の辺が <InlineMath math="n - 1" /> 本であることを帰納法で示す。<InlineMath math="n = 1" /> は明らか。<InlineMath math="n \geq 2" /> なら葉 <InlineMath math="v" /> がある。<InlineMath math="G - v" /> は閉路を含まず、<InlineMath math="v" /> を通る道は <InlineMath math="v" /> を端にするしかないので連結である。よって <InlineMath math="G - v" /> は木で辺は <InlineMath math="n - 2" /> 本、<InlineMath math="G" /> は <InlineMath math="n - 1" /> 本である。これで (1) から (2) と (3) が従う。</p>
                <p className="mt-2">(2) から (1)：<InlineMath math="G" /> に閉路があれば、閉路の辺は橋でないので、除いても連結である。閉路がなくなるまで繰り返すと、<InlineMath math="n" /> 頂点の木で辺が <InlineMath math="n - 1" /> 本より少ないものが得られ、矛盾する。</p>
                <p className="mt-2">(3) から (1)：成分を <InlineMath math="c" /> 個とし、各成分の頂点数を <InlineMath math="n_i" /> とする。各成分は木なので辺は次の本数になる。</p>
                <BlockMath math="\sum_{i=1}^{c} (n_i - 1) = n - c" />
                <p className="mt-2">これが <InlineMath math="n - 1" /> に等しいので <InlineMath math="c = 1" /> である。</p>
                <p className="mt-2">(1) から (4)：連結なので道はある。2本の異なる道があれば、道が分かれてから再び合流するまでの部分をつなぐと閉路ができ、矛盾する。</p>
                <p className="mt-2">(4) から (1)：道があるので連結である。閉路があれば、その上の2頂点の間に2本の道があるので、閉路はない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>4頂点の木は、同型を除いて道 <InlineMath math="P_4" /> と星 <InlineMath math="K_{1,3}" /> の2種類</>}>
                <FigA1o />
            </Figure>

            <ContentBox type="example" title="Example 4.1-2 (4頂点の木)">
                <p>4頂点の木は、辺が <InlineMath math="3" /> 本である。最大次数が <InlineMath math="2" /> なら道 <InlineMath math="P_4" />、<InlineMath math="3" /> なら星 <InlineMath math="K_{1,3}" /> になり、同型を除いてこの2種類しかない。</p>
            </ContentBox>

            <p className="leading-relaxed">辺の本数 <InlineMath math="n - 1" /> は、連結であるための最小の本数であり、閉路を持たないための最大の本数でもあります。木はちょうどその境目にあるグラフです。</p>

            <ContentBox type="remark" title="木の辺を1本足す、引く">
                <p>木に辺を1本加えると、閉路がちょうど1つできます。木の辺を1本除くと、2つの木に分かれます。この2つの性質は、後で最小全域木の正しさを示すときに使います。実際、加えてできた閉路から別の辺を1本除くと、再び木になります。</p>
            </ContentBox>

            <p className="leading-relaxed">証明では、葉を1つ取り除くと小さな木になるという性質を使いました。</p>

            <p className="leading-relaxed">4つの条件は、使う場面が異なります。あるグラフが木であることを確かめるには、連結性と辺の本数を調べる条件が便利です。木であると分かっているものを使うときには、道がただ1つという条件が役に立ちます。</p>

            <p className="leading-relaxed">どれか2つの性質から残りが従うという形は、線形代数学で、基底を一次独立性と生成のどちらか一方と個数で判定するのに似ています。</p>

            <p className="leading-relaxed">次の節では、連結グラフの中に木を見つける方法を考えます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>閉路のない連結グラフを木、閉路のないグラフを森という</li>
                    <li>2頂点以上の木には葉が2つ以上ある</li>
                    <li>木の辺の本数は頂点数より1だけ少ない</li>
                    <li>道の一意性も、木の特徴づけになる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
