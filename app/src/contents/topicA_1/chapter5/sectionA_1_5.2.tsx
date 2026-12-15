import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FleuryAlgorithm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">オイラー閉路が存在すると分かっても、むやみに歩くと途中で行き詰まることがあります。残った辺が2つの塊に分かれてしまい、片方に戻れなくなるからです。</p>

            <p className="leading-relaxed">フルーリーのアルゴリズムは、この失敗を避けるための単純な規則を与えます。</p>

            <p className="leading-relaxed">この節では、その規則と正しさを述べ、橋を見分けることの役割を確認します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フルーリーのアルゴリズム</h2>

            <p className="leading-relaxed">規則は、「ほかに選択肢があるうちは橋を渡らない」というものです。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (フルーリーのアルゴリズム)">
                <p>全次数が偶数の連結多重グラフの頂点 <InlineMath math="s" /> から出発し、次の操作を辺がなくなるまで繰り返す。今いる頂点 <InlineMath math="x" /> に接続する残りの辺から1本を選んでたどり、その辺を除く。ただし、その辺が残りのグラフの橋であるものは、ほかに辺がないときに限って選ぶ。この手順を<b>フルーリーのアルゴリズム</b>（Fleury algorithm）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (2つの三角形)">
                <p>2つの三角形が頂点 <InlineMath math="c" /> を共有する、辺が <InlineMath math="6" /> 本のグラフを考える。一方を <InlineMath math="c a b" />、他方を <InlineMath math="c d e" /> とする。<InlineMath math="a" /> から出発して <InlineMath math="a c" /> と進むと、残りは三角形 <InlineMath math="c d e" /> と辺 <InlineMath math="c b" />、<InlineMath math="b a" /> である。このとき辺 <InlineMath math="c b" /> は橋なので後回しにし、<InlineMath math="c d" /> へ進む。<InlineMath math="c d e c" /> と回ってから <InlineMath math="c b a" /> と戻れば、全辺を通る。</p>
            </ContentBox>

            <p className="leading-relaxed">橋を渡ると、今いる側の辺には二度と戻れません。だから、こちら側に未使用の辺があるうちは渡ってはいけないのです。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (正しさ)">
                <p>全次数が偶数の連結多重グラフでは、フルーリーのアルゴリズムはオイラー閉路を作る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>残りの辺と、それが接続する頂点が作るグラフを <InlineMath math="H" /> とする。<InlineMath math="H" /> が連結で、今の位置 <InlineMath math="x" /> と出発点 <InlineMath math="s" /> が <InlineMath math="H" /> に属し、<InlineMath math="x = s" /> なら全次数が偶数、<InlineMath math="x \neq s" /> なら奇数次の頂点が <InlineMath math="x" /> と <InlineMath math="s" /> だけである、という性質が保たれることを示す。辺をたどって除くと、次数の条件は移動先について成り立つ。</p>
                <p className="mt-2">連結性を考える。<InlineMath math="x" /> に接続する辺が1本だけなら、除いたあとで <InlineMath math="x" /> は孤立して取り除かれ、残りは連結である。2本以上あるとする。<InlineMath math="x \neq s" /> の場合、橋でない辺があれば連結性は保たれる。すべて橋だとする。<InlineMath math="x" /> の次数は奇数なので橋は3本以上ある。橋を除くと <InlineMath math="x" /> と反対側の成分ができ、その成分の次数の和は、橋の端の分だけ奇数になるため、握手補題より、成分内に <InlineMath math="H" /> の奇数次の頂点がなければならない。奇数次の頂点は <InlineMath math="x" /> と <InlineMath math="s" /> だけなので、そのような成分は <InlineMath math="s" /> を含む1つしかできず、矛盾する。</p>
                <p className="mt-2"><InlineMath math="x = s" /> の場合は全次数が偶数なので、<InlineMath math="H" /> はオイラー閉路を持ち、橋はない。よって常に橋でない辺を選べる。手順は <InlineMath math="H" /> に辺がある限り進み、行き詰まるのは <InlineMath math="x" /> に辺がないとき、つまり <InlineMath math="H" /> が空のときだけである。終わったとき奇数次の頂点はないので <InlineMath math="x = s" /> であり、たどった列はオイラー閉路である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">このように、残りのグラフがつながったままであることが、手順の成功を支えています。</p>

            <ContentBox type="example" title="Example 5.2-2 (完全グラフでの実行)">
                <p><InlineMath math="K_5" /> で頂点 <InlineMath math="1" /> から出発し、<InlineMath math="1 2" />、<InlineMath math="2 3" />、<InlineMath math="3 1" />、<InlineMath math="1 4" />、<InlineMath math="4 2" />、<InlineMath math="2 5" /> の順に辺を使うと、残りは <InlineMath math="53" />、<InlineMath math="34" />、<InlineMath math="45" />、<InlineMath math="51" /> の4本で、今の位置は <InlineMath math="5" /> である。辺 <InlineMath math="51" /> は残りのグラフの橋なので後回しにし、<InlineMath math="5 3" /> を選ぶ。以後は選択肢が1つずつで、<InlineMath math="1 2 3 1 4 2 5 3 4 5 1" /> というオイラー閉路ができる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">橋判定の役割</h2>

            <p className="leading-relaxed">アルゴリズムは単純ですが、1歩ごとに橋かどうかを調べる必要があります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (手間の見積もり)">
                <p>辺が <InlineMath math="m" /> 本の連結グラフで、橋の判定を探索で行うと、フルーリーのアルゴリズムの手間は <InlineMath math="O(m^2)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>辺 <InlineMath math="uv" /> が橋かどうかは、その辺を除いて <InlineMath math="u" /> から探索し、<InlineMath math="v" /> に到達できるかを調べればよい。探索は辺数に比例する手間でできる。1歩あたり、調べる辺は橋でない辺が見つかるまでである。橋は深さ優先探索でまとめて <InlineMath math="O(m)" /> で求められるので、1歩の手間は <InlineMath math="O(m)" /> にできる。歩数は <InlineMath math="m" /> なので、全体は <InlineMath math="O(m^2)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">もっと速い方法もあります。閉じた小道を作っては、まだ辺の残る頂点で別の小道を差し込むという、定理の証明そのままの方法です。</p>

            <ContentBox type="remark" title="ヒエルホルツァーの方法">
                <p>小道を継ぎ足すこの方法はヒエルホルツァーの方法と呼ばれ、辺の本数に比例する手間でオイラー閉路を作れます。実用では、こちらがよく使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">存在を示す定理と、実際に作る手順は、区別して考える価値があります。定理だけでは、どの順に歩けばよいかは分かりません。規則を1つ定めて、その規則が必ず成功することを証明して、初めて手順が得られます。</p>

            <p className="leading-relaxed">手順の正しさの証明では、何が保たれ続けるかを見つけることが要点でした。ここでは、残りのグラフが連結で、奇数次の頂点が高々2個という性質です。このように繰り返しの中で変わらない性質は、アルゴリズムの正しさを示す一般的な道具です。</p>

            <p className="leading-relaxed">次の節では、向きのあるグラフの一筆書きを考えます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フルーリーのアルゴリズムは、橋を最後の手段にして辺をたどる</li>
                    <li>残りのグラフの連結性が保たれるので、行き詰まらない</li>
                    <li>小道を継ぎ足す方法を使うと、手間は辺数に比例する</li>
                </ul>
            </ContentBox>
        </section>
    );
}
