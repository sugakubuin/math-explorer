import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1ii } from '../figures/Figures';

export default function AugmentingPathsAndBerge() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">今あるマッチングが最大かどうかを、どうやって判断すればよいでしょうか。辺を足せないだけでは不十分なことは、前に見ました。</p>

            <p className="leading-relaxed">しかし、すでにある組を組み替えれば、1組増やせるかもしれません。組み替えの形を表すのが増加路です。</p>

            <p className="leading-relaxed">この節では、増加路がないことが最大であることと同じだと示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">増加路</h2>

            <p className="leading-relaxed">マッチングの辺とそうでない辺を交互にたどります。</p>

            <ContentBox type="definition" title="Definition 8.3-1 (交互道と増加路)">
                <p>マッチング <InlineMath math="M" /> に関して、<InlineMath math="M" /> の辺と <InlineMath math="M" /> にない辺が交互に現れる道を<b>交互道</b>（alternating path）という。両端が自由な頂点である交互道を<b>増加路</b>（augmenting path）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (6頂点の道の増加路)">
                <p>道 <InlineMath math="1 2 3 4 5 6" /> で <InlineMath math="M = \{23, 45\}" /> とする。道全体は、非マッチング、マッチング、と交互に並び、両端 <InlineMath math="1, 6" /> が自由なので増加路である。道の上で <InlineMath math="M" /> の辺とそうでない辺を入れ替えると <InlineMath math="\{12, 34, 56\}" /> になり、本数が <InlineMath math="2" /> から <InlineMath math="3" /> に増える。</p>
            </ContentBox>

            <Figure label="Figure 8.3-1" caption={<>増加路の辺を入れ替えると、マッチングの本数が1増える</>}>
                <FigA1ii />
            </Figure>

            <p className="leading-relaxed">増加路は、両端の辺が非マッチングなので、非マッチングの辺がマッチングの辺より1本多くなります。だから入れ替えると本数が1増えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベルゲの定理</h2>

            <p className="leading-relaxed">その逆も成り立つのが次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (ベルゲの定理)">
                <p>マッチング <InlineMath math="M" /> が最大であることと、<InlineMath math="M" /> に関する増加路がないことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>増加路があれば、辺を入れ替えて本数が増えるので、<InlineMath math="M" /> は最大でない。</p>
                <p className="mt-2">逆に <InlineMath math="M" /> が最大でないとし、<InlineMath math="|M'| \gt |M|" /> となるマッチング <InlineMath math="M'" /> をとる。どちらか一方にだけ含まれる辺の全体を <InlineMath math="M \triangle M'" /> とする。このグラフでは、各頂点に <InlineMath math="M" /> の辺と <InlineMath math="M'" /> の辺が高々1本ずつ集まるので、次数は <InlineMath math="2" /> 以下で、成分は道か閉路である。閉路は2種類の辺が交互に並ぶので偶数長で、両方の辺の本数が同じである。<InlineMath math="M'" /> の辺の方が多いので、ある成分の道では <InlineMath math="M'" /> の辺が1本多い。その道は両端が <InlineMath math="M'" /> の辺である。端点は <InlineMath math="M" /> の辺に覆われていない（覆われていれば道がそこから延びる）ので、<InlineMath math="M" /> に関する増加路である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は、最大マッチングを求める手順を示唆します。空のマッチングから始め、増加路を見つけては入れ替える、という繰り返しです。本数は1ずつ増えるので、高々 <InlineMath math="n/2" /> 回で終わります。</p>

            <ContentBox type="example" title="Example 8.3-2 (二部グラフでの増加路の探索)">
                <p>二部グラフでは、<InlineMath math="X" /> の自由な頂点から出発し、<InlineMath math="X" /> から <InlineMath math="Y" /> へは非マッチング辺、<InlineMath math="Y" /> から <InlineMath math="X" /> へはマッチング辺をたどる幅優先探索で、<InlineMath math="Y" /> の自由な頂点に着けば増加路である。どの出発点からも着けなければ、増加路はなくマッチングは最大である。</p>
            </ContentBox>

            <p className="leading-relaxed">二部でないグラフでは、この探索がうまくいかない場合があります。奇数長の閉路があると、同じ頂点に2通りの偶奇で到達するからです。</p>

            <ContentBox type="remark" title="定理の役割">
                <p>ベルゲの定理は、増加路がないことを確かめれば最適性が保証される、という判定の基準です。後の節の開花アルゴリズムは、この基準に基づいています。</p>
            </ContentBox>

            <p className="leading-relaxed">定理は、局所的な改善ができないことが、全体として最適であることを意味する、と述べています。一般の最適化問題では、局所的に改善できなくても最適とは限りません。マッチングでそれが成り立つのは、対称差が道と閉路に分かれるという構造のおかげです。</p>

            <p className="leading-relaxed">証明で使った対称差の考え方は、2つの解を比較する一般的な方法です。共通部分を消して、違いだけを調べます。最小全域木の辺の交換も、同じ考え方でした。</p>

            <p className="leading-relaxed">次の節では、二部グラフの最大マッチングの大きさを別の量で表します。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>マッチングの辺と非マッチングの辺が交互に現れる道を交互道という</li>
                    <li>両端が自由な交互道が増加路である</li>
                    <li>マッチングが最大であることは、増加路がないことと同値である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
