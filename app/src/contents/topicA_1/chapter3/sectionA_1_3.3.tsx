import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1m } from '../figures/Figures';

export default function DagAndTopologicalSort() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">料理の手順には、「材料を切ってから炒める」のような前後関係があります。前後関係に循環があっては、どの作業も始められません。循環のない有向グラフは、実行できる依存関係を表します。</p>

            <p className="leading-relaxed">このとき、すべての作業を一列に並べて、依存関係を守る順番が作れるでしょうか。</p>

            <p className="leading-relaxed">この節では、その順番が必ず作れることと、順番がただ1つに決まる条件を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有向非巡回グラフ</h2>

            <p className="leading-relaxed">まず、対象を定めます。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (有向非巡回グラフ)">
                <p>有向閉路を持たない有向グラフを<b>有向非巡回グラフ</b>（directed acyclic graph、<b>DAG</b>）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (履修の順序)">
                <p>科目を頂点とし、科目 <InlineMath math="a" /> が科目 <InlineMath math="b" /> の前提であるとき弧 <InlineMath math="(a,b)" /> を引くと、有向グラフになる。前提関係に循環があれば誰も履修できないので、これは DAG である。入次数 <InlineMath math="0" /> の頂点が、前提なしで履修できる科目にあたる。</p>
            </ContentBox>

            <p className="leading-relaxed">有限の DAG には、必ず出発点があります。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (源点の存在)">
                <p>頂点を持つ DAG には、入次数が <InlineMath math="0" /> の頂点がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さが最大の有向道 <InlineMath math="v_0 v_1 \cdots v_k" /> をとる（頂点が有限なので存在する）。<InlineMath math="v_0" /> に入る弧 <InlineMath math="(u, v_0)" /> があるとする。<InlineMath math="u" /> がこの道の上になければ、道を <InlineMath math="u" /> から始めて長くでき、最大性に反する。<InlineMath math="u = v_i" /> ならば、<InlineMath math="v_0 \cdots v_i v_0" /> が有向閉路になり、DAG であることに反する。よって <InlineMath math="v_0" /> の入次数は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位相ソート</h2>

            <p className="leading-relaxed">依存関係を守る一列の並べ方を定義します。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (位相ソート)">
                <p>有向グラフ <InlineMath math="D" /> の頂点を並べた列 <InlineMath math="v_1, v_2, \dots, v_n" /> で、<InlineMath math="(v_i, v_j) \in A" /> ならば <InlineMath math="i \lt j" /> となるものを<b>位相ソート</b>（topological sort、トポロジカル順序）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (4頂点の並べ方)">
                <p>弧 <InlineMath math="(1,2), (1,3), (2,4), (3,4)" /> の有向グラフでは、<InlineMath math="1, 2, 3, 4" /> と <InlineMath math="1, 3, 2, 4" /> の2つが位相ソートである。<InlineMath math="2" /> と <InlineMath math="3" /> の間には弧がないので、順番を入れ替えられる。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>4頂点の DAG と、位相ソート <InlineMath math="1, 2, 3, 4" /> の順に横に並べた図。弧はすべて右向き</>}>
                <FigA1m />
            </Figure>

            <p className="leading-relaxed">位相ソートがあるかどうかは、閉路の有無だけで決まります。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (位相ソートの存在)">
                <p>有向グラフ <InlineMath math="D" /> に位相ソートがあることと、<InlineMath math="D" /> が DAG であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>位相ソートがあるとする。有向閉路があれば、閉路に沿って番号は増え続けるのに出発点に戻ることになり、矛盾する。よって DAG である。</p>
                <p className="mt-2">逆に <InlineMath math="D" /> を DAG とし、頂点数の帰納法で示す。頂点が1個なら明らかに並べられる。そうでなければ、源点 <InlineMath math="v_1" /> がある。<InlineMath math="D - v_1" /> も DAG なので、帰納法の仮定から位相ソート <InlineMath math="v_2, \dots, v_n" /> がある。<InlineMath math="v_1" /> に入る弧はないので、<InlineMath math="v_1, v_2, \dots, v_n" /> は <InlineMath math="D" /> の位相ソートである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明は、そのまま「入ってくる弧のない作業から順に片付ける」という手順になります。では、順番がただ1つに決まるのはどんなときでしょうか。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (位相ソートの一意性)">
                <p>DAG の位相ソートがただ1つであることと、すべての頂点を通る有向道があることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>位相ソート <InlineMath math="v_1, \dots, v_n" /> をとる。ある <InlineMath math="i" /> で <InlineMath math="(v_i, v_{i+1})" /> が弧でないとする。<InlineMath math="(v_{i+1}, v_i)" /> も順序の条件から弧でないので、<InlineMath math="v_i" /> と <InlineMath math="v_{i+1}" /> を入れ替えた列も位相ソートである。よって一意ならば、すべての <InlineMath math="i" /> で <InlineMath math="(v_i, v_{i+1})" /> は弧であり、<InlineMath math="v_1 v_2 \cdots v_n" /> が全頂点を通る有向道である。</p>
                <p className="mt-2">逆に全頂点を通る有向道 <InlineMath math="w_1 \cdots w_n" /> があれば、どの位相ソートでも <InlineMath math="w_1" /> は <InlineMath math="w_2" /> より前、<InlineMath math="w_2" /> は <InlineMath math="w_3" /> より前となるので、並び方は <InlineMath math="w_1, \dots, w_n" /> に決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">位相ソートは、深さ優先探索を使っても作れます。各頂点からたどれる先をすべて調べ終えた順に記録し、その逆順に並べると、位相ソートになります。</p>

            <ContentBox type="remark" title="工程管理での利用">
                <p>位相ソートは、プログラムの部品を組み立てる順番や、表計算ソフトのセルを再計算する順番を決めるのに使われています。依存関係に循環があるときは並べられないので、循環の検出にもなります。</p>
            </ContentBox>

            <p className="leading-relaxed">源点を取り出していく手順は、実装も簡単です。各頂点の入次数を数えておき、入次数が0の頂点を待ち行列に入れます。取り出した頂点から出る弧を消し、行き先の入次数を減らして、0になれば待ち行列に加えます。</p>

            <p className="leading-relaxed">この手順は、弧の本数と頂点の個数の和に比例する手間で終わります。途中で待ち行列が空になっても頂点が残っていれば、残りの中に有向閉路があると分かります。存在の証明が、そのまま判定のアルゴリズムになっている例です。</p>

            <p className="leading-relaxed">次の節では、DAG の中でも特に形の単純な、根付き木を調べます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有向閉路のない有向グラフを DAG という</li>
                    <li>DAG には入次数 <InlineMath math="0" /> の頂点がある</li>
                    <li>位相ソートがあることは DAG であることと同値である</li>
                    <li>位相ソートが一意なのは、全頂点を通る有向道があるときに限る</li>
                </ul>
            </ContentBox>
        </section>
    );
}
