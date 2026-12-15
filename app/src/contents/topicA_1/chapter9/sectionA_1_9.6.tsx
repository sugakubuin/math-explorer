import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1qq } from '../figures/Figures';

export default function MaxFlowApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">最大流のアルゴリズムは、流れとは一見関係のない問題も解きます。うまくネットワークを作れば、求めたい量がフローの値になるのです。</p>

            <p className="leading-relaxed">整数の最大フローが存在するという性質が、「組を作る」「道を数える」という離散的な問題に答えを与えます。</p>

            <p className="leading-relaxed">この節では、その代表例を見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二部マッチングと連結度</h2>

            <p className="leading-relaxed">まずマッチングです。</p>

            <ContentBox type="proposition" title="Proposition 9.6-1 (二部マッチングの帰着)">
                <p>二部グラフ <InlineMath math="(X, Y, E)" /> に、ソース <InlineMath math="s" /> から <InlineMath math="X" /> の各頂点への弧、<InlineMath math="Y" /> の各頂点からシンク <InlineMath math="t" /> への弧、各辺 <InlineMath math="xy" /> の弧 <InlineMath math="x \to y" /> を作り、容量をすべて <InlineMath math="1" /> とする。このネットワークの最大フローの値は、最大マッチングの本数に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整数のフローでは、流量 <InlineMath math="1" /> の辺の弧の集合はマッチングになる（各 <InlineMath math="x" /> には <InlineMath math="s" /> から高々 <InlineMath math="1" />、各 <InlineMath math="y" /> から <InlineMath math="t" /> へも高々 <InlineMath math="1" /> しか流れないため）。値はその本数に等しい。逆にマッチングの各辺 <InlineMath math="xy" /> に沿う道 <InlineMath math="s x y t" /> に <InlineMath math="1" /> ずつ流せば、値がその本数のフローになる。整数の最大フローがあるので、両者の最大値は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題の手順を、具体的な割り当て問題で実行します。</p>

            <ContentBox type="example" title="Example 9.6-1 (3対3の割り当て)">
                <p><InlineMath math="X = \{a, b, c\}" />、<InlineMath math="Y = \{d, e, f\}" />、辺 <InlineMath math="ad, ae, bd, ce, cf" /> とする。<InlineMath math="s a d t" /> に流し、次に <InlineMath math="s b d a e t" />（<InlineMath math="a d" /> の流れを押し戻す）、最後に <InlineMath math="s c f t" /> に流すと値は <InlineMath math="3" /> になり、マッチング <InlineMath math="\{ae, bd, cf\}" /> が得られる。</p>
            </ContentBox>

            <Figure label="Figure 9.6-1" caption={<>二部グラフのマッチングをネットワークの流れに置き換える</>}>
                <FigA1qq />
            </Figure>

            <p className="leading-relaxed">残余グラフでの増加路は、マッチングの増加路と同じ形をしています。ケーニヒの定理も、最小カットから導くことができます。</p>

            <p className="leading-relaxed">次に連結度です。グラフを分断するのに必要な辺の最小本数を<b>辺連結度</b>といい、<InlineMath math="\lambda(G)" /> と書きます。</p>

            <ContentBox type="example" title="Example 9.6-2 (辺連結度の計算)">
                <p>頂点 <InlineMath math="s" /> を固定し、他の各頂点 <InlineMath math="t" /> に対して、単位容量の最大流を計算して最小値をとると <InlineMath math="\lambda(G)" /> が得られる。グラフを分断する辺の集合は、<InlineMath math="s" /> とある <InlineMath math="t" /> を必ず分けるからである。<InlineMath math="C_5" /> ではどの <InlineMath math="t" /> でも値が <InlineMath math="2" /> なので <InlineMath math="\lambda = 2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">工程管理への応用</h2>

            <p className="leading-relaxed">依存関係のある作業の計画にも、グラフの考えが使われます。</p>

            <ContentBox type="example" title="Example 9.6-3 (クリティカルパス)">
                <p>作業を弧、作業の区切りを頂点とする DAG を作り、弧の重みを所要時間とする。全体の最短の完了時間は、開始から終了への最も長い道の長さになる。DAG では位相ソートの順に、各頂点への最長の長さを順に計算できる。最長の道を<b>クリティカルパス</b>（critical path）という。</p>
            </ContentBox>

            <p className="leading-relaxed">クリティカルパス上の作業が遅れると全体が遅れます。重要な作業を見つけて資源を配分するのが、工程管理の基本です。</p>

            <p className="leading-relaxed">工程の時間を費用を払って縮める問題は、最小費用の流れの問題になり、最大流の理論の延長で解けます。</p>

            <ContentBox type="remark" title="画像の切り分け">
                <p>画像を対象と背景に切り分ける方法では、画素を頂点にし、隣り合う画素の似方を容量にしたネットワークの最小カットを求めます。最大流の理論は、画像処理の道具にもなっています。</p>
            </ContentBox>

            <p className="leading-relaxed">帰着という方法をまとめておきます。解きたい問題からネットワークを作り、最大フローを計算して、元の問題の答えに読み替えます。整数のフローがあることと、読み替えが両方向にできることを確認するのが要点です。</p>

            <p className="leading-relaxed">一度この形にできれば、効率のよいアルゴリズムと最小カットによる最適性の証明が、自動的に手に入ります。割り当て、座席の配置、試合日程の可否など、多くの問題がこの方法で解けます。</p>

            <p className="leading-relaxed">次の章では、行列の固有値を使ってグラフを調べます。</p>

            <ContentBox type="note" title="§9.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二部グラフの最大マッチングは、単位容量の最大流で求まる</li>
                    <li>辺連結度は、1点を固定した最大流の最小値で求まる</li>
                    <li>工程のクリティカルパスは、DAG の最長の道である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
