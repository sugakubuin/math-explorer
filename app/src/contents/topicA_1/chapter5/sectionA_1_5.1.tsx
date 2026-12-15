import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1t } from '../figures/Figures';

export default function EulerTrails() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">紙から鉛筆を離さず、同じ線を2度なぞらずに図形を描く遊びを一筆書きといいます。どんな図形なら一筆書きできるのでしょうか。</p>

            <p className="leading-relaxed">ケーニヒスベルクの7つの橋の問題は、この一筆書きの問題そのものです。オイラーは1736年の論文で、橋の渡り方を実際に試すことなく、不可能であることを示しました。</p>

            <p className="leading-relaxed">鍵になるのは、各頂点の次数の偶奇です。この節では、その完全な判定法を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー路の定義</h2>

            <p className="leading-relaxed">すべての辺をちょうど1回通る歩き方を定めます。この節と次の節では、多重辺も許します。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (オイラー路とオイラー閉路)">
                <p>すべての辺をちょうど1回ずつ通る歩道を<b>オイラー路</b>（Euler trail、Eulerian path）という。始点と終点が一致するオイラー路を<b>オイラー閉路</b>（Euler circuit、Eulerian cycle）という。オイラー閉路を持つグラフを<b>オイラーグラフ</b>（Eulerian graph）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (三角形と星)">
                <p><InlineMath math="K_3" /> は3辺を一周すればオイラー閉路になる。星 <InlineMath math="K_{1,3}" /> は、中心を通るたびに2本の辺を使うため、3本の辺を1回ずつ通ることはできず、オイラー路を持たない。</p>
            </ContentBox>

            <p className="leading-relaxed">歩道がある頂点を途中で通過するたびに、入る辺と出る辺の2本を使います。この単純な観察が、次の定理の核心です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラーの定理</h2>

            <p className="leading-relaxed">次の定理では、辺を持たない孤立点は考えないことにして、グラフは連結とします。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (オイラーの定理)">
                <p>辺を持つ連結な多重グラフ <InlineMath math="G" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="G" /> がオイラー閉路を持つことと、すべての頂点の次数が偶数であることは同値である。</p>
                <p className="mt-2">(2) <InlineMath math="G" /> がオイラー閉路でないオイラー路を持つことと、次数が奇数の頂点がちょうど <InlineMath math="2" /> 個であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 必要性。オイラー閉路が頂点を1回通過するごとに2本の辺を使い、すべての辺を1回ずつ使うので、次数は偶数である。始点でも、出発と到着で2本を使う。</p>
                <p className="mt-2">十分性を辺の本数の帰納法で示す。全次数が偶数で辺があれば、次数はすべて <InlineMath math="2" /> 以上である。ある頂点から出発し、未使用の辺をたどると、途中の頂点には偶数本の辺があるので、行き止まりになるのは出発点だけである。よって閉じた小道 <InlineMath math="W" /> が得られる。<InlineMath math="G" /> から <InlineMath math="W" /> の辺を除いた残りも全次数が偶数なので、帰納法の仮定から各成分はオイラー閉路を持つ。<InlineMath math="G" /> は連結なので、残りの各成分は <InlineMath math="W" /> と頂点を共有する。<InlineMath math="W" /> を歩きながら、共有する頂点で成分のオイラー閉路を差し込めば、<InlineMath math="G" /> のオイラー閉路になる。</p>
                <p className="mt-2">(2) 始点 <InlineMath math="u" /> から終点 <InlineMath math="v \neq u" /> へのオイラー路があれば、同じ数え方で <InlineMath math="u, v" /> の次数は奇数、他は偶数である。逆に奇数次の頂点が <InlineMath math="u, v" /> の2個なら、辺 <InlineMath math="uv" /> を1本加えると全次数が偶数になる。そのオイラー閉路から加えた辺を除くと、<InlineMath math="u" /> と <InlineMath math="v" /> を端点とするオイラー路が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の条件を、身近なグラフで確かめます。最初は橋の問題です。</p>

            <ContentBox type="example" title="Example 5.1-2 (ケーニヒスベルクの結論)">
                <p>ケーニヒスベルクの橋のグラフの次数は、<InlineMath math="A" /> が <InlineMath math="5" />、<InlineMath math="B, C, D" /> が <InlineMath math="3" /> である。奇数次の頂点が <InlineMath math="4" /> 個あるので、オイラー路もオイラー閉路もない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (完全グラフの場合)">
                <p><InlineMath math="K_4" /> は全頂点の次数が <InlineMath math="3" /> なので、オイラー路を持たない。<InlineMath math="K_5" /> は全頂点の次数が <InlineMath math="4" /> なので、オイラー閉路を持つ。頂点を <InlineMath math="1" /> から <InlineMath math="5" /> とすると、<InlineMath math="1 2 3 4 5 1 3 5 2 4 1" /> がその1つである。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<><InlineMath math="K_5" /> のオイラー閉路 <InlineMath math="1 2 3 4 5 1 3 5 2 4 1" />。外周の次に内側の星形をたどる</>}>
                <FigA1t />
            </Figure>

            <p className="leading-relaxed">図の外周をまず一周し、続けて内側の星形を一周すると、10本の辺をすべて1回ずつ通ります。</p>

            <ContentBox type="remark" title="奇数次の頂点が多いとき">
                <p>連結グラフの奇数次の頂点が <InlineMath math="2k" /> 個（<InlineMath math="k \geq 1" />）のとき、すべての辺をもれなく重複なく描くには、ちょうど <InlineMath math="k" /> 回の一筆書きが必要です。奇数次の頂点の間に仮の辺を <InlineMath math="k" /> 本加えてオイラー閉路を作り、仮の辺で切ればよいからです。</p>
            </ContentBox>

            <p className="leading-relaxed">なお、この定理は有限のグラフについてのもので、多重辺があってもそのまま成り立ちます。</p>

            <p className="leading-relaxed">この定理が優れているのは、判定に必要なのが次数を数えることだけだという点です。辺が何万本あっても、各頂点の次数の偶奇を調べ、連結性を確かめれば、一筆書きできるかどうかが分かります。</p>

            <p className="leading-relaxed">必要性の証明は簡単で、十分性の証明には工夫が要りました。閉じた小道を作っては残りに帰納法を適用するという方法は、そのまま閉路を作る手順にもなっています。</p>

            <p className="leading-relaxed">次の節では、オイラー閉路を1歩ずつ作る手順を調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての辺を1回ずつ通る歩道をオイラー路という</li>
                    <li>オイラー閉路があるのは、全頂点の次数が偶数のときに限る</li>
                    <li>オイラー路があるのは、奇数次の頂点が <InlineMath math="0" /> 個か <InlineMath math="2" /> 個のときに限る</li>
                </ul>
            </ContentBox>
        </section>
    );
}
