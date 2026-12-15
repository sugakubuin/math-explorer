import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1ll } from '../figures/Figures';

export default function BlossomAlgorithm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ベルゲの定理より、増加路を見つけられれば最大マッチングが求まります。問題は、二部でないグラフでどうやって見つけるかです。</p>

            <p className="leading-relaxed">自由な頂点から交互に探索していくと、奇数長の閉路に出会うことがあります。閉路の上の頂点には、どちら向きに回るかで、偶数歩でも奇数歩でも着けてしまうため、探索の場合分けが壊れます。</p>

            <p className="leading-relaxed">エドモンズは、この閉路を1点に縮めるという方法で解決しました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">開花</h2>

            <p className="leading-relaxed">問題になる構造に名前があります。</p>

            <ContentBox type="definition" title="Definition 8.6-1 (開花)">
                <p>長さ <InlineMath math="2k + 1" /> の閉路で、<InlineMath math="M" /> の辺を <InlineMath math="k" /> 本含むものを<b>開花</b>（blossom、花）という。閉路の中で、閉路内の <InlineMath math="M" /> の辺に覆われない頂点を<b>付け根</b>（base）という。付け根が自由な頂点か、自由な頂点から偶数長の交互道で結ばれるとき、探索の中で開花として扱う。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.6-1 (5頂点の開花)">
                <p>閉路 <InlineMath math="b c d e f b" /> で <InlineMath math="M" /> が <InlineMath math="cd" /> と <InlineMath math="ef" /> を含むとする。長さ <InlineMath math="5 = 2 \cdot 2 + 1" /> で <InlineMath math="M" /> の辺が <InlineMath math="2" /> 本なので開花であり、付け根は <InlineMath math="b" /> である。</p>
            </ContentBox>

            <Figure label="Figure 8.6-1" caption={<>開花（左）を1点に縮約したグラフ（右）。付け根への道は交互道のまま残る</>}>
                <FigA1ll />
            </Figure>

            <p className="leading-relaxed">開花の上の頂点は、付け根から時計回りか反時計回りのどちらかで、最後がマッチング辺となる交互道で到達できます。この性質のおかげで、開花を1点にまとめてよいのです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮約の正しさ</h2>

            <p className="leading-relaxed">開花の全体を1点 <InlineMath math="b" /> にまとめたグラフを <InlineMath math="G / B" />、残るマッチングを <InlineMath math="M / B" /> と書きます。</p>

            <ContentBox type="proposition" title="Proposition 8.6-1 (開花の縮約)">
                <p><InlineMath math="B" /> を、付け根が自由な頂点かそこへ偶数長の交互道がある開花とする。<InlineMath math="M" /> が <InlineMath math="G" /> の最大マッチングであることと、<InlineMath math="M / B" /> が <InlineMath math="G / B" /> の最大マッチングであることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>付け根への偶数長の交互道があれば、その辺を入れ替えると、本数の等しいマッチングで付け根が自由になる。<InlineMath math="B" /> 内の辺はそのままで、最大性は本数だけで決まるので、初めから付け根 <InlineMath math="r" /> は自由としてよい。ベルゲの定理より、増加路の有無を比べればよい。</p>
                <p className="mt-2"><InlineMath math="G/B" /> に増加路があるとする。<InlineMath math="b" /> を通らなければ <InlineMath math="G" /> の増加路である。<InlineMath math="b" /> を通れば、<InlineMath math="b" /> は自由なので端であり、その端の辺は <InlineMath math="G" /> で <InlineMath math="B" /> の頂点 <InlineMath math="x" /> に接続する。<InlineMath math="x" /> から開花を、最初がマッチング辺になる向きに付け根まで回ると、<InlineMath math="G" /> の増加路になる。</p>
                <p className="mt-2"><InlineMath math="G" /> に増加路 <InlineMath math="P" /> があるとする。<InlineMath math="B" /> の中の自由な頂点は <InlineMath math="r" /> だけなので、<InlineMath math="P" /> の一方の端 <InlineMath math="s" /> は <InlineMath math="B" /> の外にある。<InlineMath math="s" /> から <InlineMath math="B" /> に初めて入るまでをたどると、最後の辺は非マッチングである。縮約すると、自由な <InlineMath math="b" /> で終わる <InlineMath math="G/B" /> の増加路になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題の使い方を、小さなグラフで追跡します。</p>

            <ContentBox type="example" title="Example 8.6-2 (縮約して増加路を見つける)">
                <p>道 <InlineMath math="s a b" /> と閉路 <InlineMath math="b c d e f b" /> と辺 <InlineMath math="d t" /> があり、<InlineMath math="M = \{ab, cd, ef\}" /> とする。<InlineMath math="s" /> と <InlineMath math="t" /> が自由である。開花は <InlineMath math="bcdef" /> で、付け根 <InlineMath math="b" /> へは偶数長の交互道 <InlineMath math="s a b" /> がある。縮約すると道 <InlineMath math="s a (B) t" /> になり、<InlineMath math="s a" /> は非マッチング、<InlineMath math="a (B)" /> はマッチング、<InlineMath math="(B) t" /> は非マッチングなので増加路である。展開すると <InlineMath math="s a b f e d t" /> という <InlineMath math="G" /> の増加路が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">展開では、開花の中を通る向きを、交互になるように選びます。上の例では <InlineMath math="b" /> から <InlineMath math="f, e, d" /> と回ると、<InlineMath math="bf" /> が非マッチング、<InlineMath math="fe" /> がマッチング、<InlineMath math="ed" /> が非マッチングとなり、条件がそろいます。</p>

            <p className="leading-relaxed">アルゴリズム全体は、交互の探索木を育て、開花が見つかるたびに縮約し、増加路が見つかれば展開して入れ替える、という繰り返しです。</p>

            <ContentBox type="remark" title="計算の手間">
                <p>開花アルゴリズムは、素朴な実装で <InlineMath math="O(n^4)" />、工夫すると <InlineMath math="O(n^2 m)" /> 以下の手間で最大マッチングを求めます。エドモンズは1965年のこの研究で、「効率的」とは多項式時間のことだという考えを打ち出しました。ハミルトン閉路の問題との対照は印象的です。</p>
            </ContentBox>

            <p className="leading-relaxed">縮約を繰り返すと、グラフは次第に小さくなるので、探索は必ず終わります。</p>

            <p className="leading-relaxed">開花アルゴリズムは、組合せの最適化の研究における大きな到達点です。縮約という操作で難しい構造を隠し、二部グラフの場合の探索をそのまま使えるようにしました。</p>

            <p className="leading-relaxed">次の章では、辺に流量の上限があるネットワークを考えます。</p>

            <ContentBox type="note" title="§8.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>交互にたどって現れる奇閉路を開花という</li>
                    <li>開花を1点に縮約しても、最大性の判定は変わらない</li>
                    <li>増加路の探索と縮約を組み合わせて、最大マッチングを求める</li>
                </ul>
            </ContentBox>
        </section>
    );
}
