import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1gg } from '../figures/Figures';

export default function MatchingDefinitions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">求職者と求人、学生と実習先、臓器の提供者と患者。できるだけ多くの組を作りたいが、1人は1つの組にしか入れない、という問題は至るところにあります。</p>

            <p className="leading-relaxed">組になれる可能性を辺で表すと、求めるのは「端点を共有しない辺の集まり」です。これをマッチングといいます。</p>

            <p className="leading-relaxed">この節では言葉を整理します。特に「これ以上足せない」ことと「数が最も多い」ことは違うので、注意が必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マッチングの定義</h2>

            <p className="leading-relaxed">端点を共有しない辺を選びます。</p>

            <ContentBox type="definition" title="Definition 8.1-1 (マッチング)">
                <p>辺の集合 <InlineMath math="M \subset E" /> で、どの2辺も端点を共有しないものを<b>マッチング</b>（matching）という。<InlineMath math="M" /> の辺の端点である頂点は <InlineMath math="M" /> に<b>覆われる</b>（saturated、covered）という。覆われていない頂点を<b>自由な頂点</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (6頂点の輪のマッチング)">
                <p><InlineMath math="C_6" /> の頂点を順に <InlineMath math="1, \dots, 6" /> とする。<InlineMath math="\{12, 45\}" /> はマッチングで、頂点 <InlineMath math="3, 6" /> が自由である。<InlineMath math="\{12, 23\}" /> は頂点 <InlineMath math="2" /> を共有するのでマッチングではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極大と最大の違い</h2>

            <p className="leading-relaxed">良いマッチングとは何かを、3通りに区別します。</p>

            <ContentBox type="definition" title="Definition 8.1-2 (極大、最大、完全マッチング)">
                <p>どの辺を加えてもマッチングでなくなるものを<b>極大マッチング</b>（maximal matching）という。辺の本数が最大のものを<b>最大マッチング</b>（maximum matching）といい、その本数を <InlineMath math="\nu(G)" /> と書く。すべての頂点を覆うものを<b>完全マッチング</b>（perfect matching）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-2 (極大だが最大でない例)">
                <p><InlineMath math="C_6" /> で <InlineMath math="\{12, 45\}" /> は、残りの頂点 <InlineMath math="3, 6" /> が隣接しないので極大である。しかし <InlineMath math="\{12, 34, 56\}" /> は3本あるので、最大ではない。後者はすべての頂点を覆う完全マッチングである。</p>
            </ContentBox>

            <Figure label="Figure 8.1-1" caption={<><InlineMath math="C_6" /> の極大だが最大でないマッチング（左）と完全マッチング（右）</>}>
                <FigA1gg />
            </Figure>

            <p className="leading-relaxed">完全マッチングは最大マッチングであり、最大マッチングは極大です。逆はどちらも成り立ちません。</p>

            <p className="leading-relaxed">極大マッチングは、足せる辺を順に足すだけで作れます。しかし上の例のように、それでは最大にならないことがあります。</p>

            <p className="leading-relaxed">それでも、極大マッチングは最大の半分以上の本数を持ちます。</p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (極大マッチングの大きさ)">
                <p>極大マッチング <InlineMath math="M" /> について、次が成り立つ。</p>
                <BlockMath math="|M| \geq \frac{\nu(G)}{2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最大マッチングを <InlineMath math="M^*" /> とする。<InlineMath math="M" /> は極大なので、<InlineMath math="M^*" /> の各辺は少なくとも一方の端点が <InlineMath math="M" /> に覆われている。<InlineMath math="M^*" /> の辺は端点を共有しないので、覆われる頂点は <InlineMath math="M^*" /> の辺ごとに異なる。<InlineMath math="M" /> が覆う頂点は <InlineMath math="2 |M|" /> 個なので、<InlineMath math="|M^*| \leq 2 |M|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この保証があっても、完全マッチングが作れるとは限りません。</p>

            <ContentBox type="example" title="Example 8.1-3 (完全マッチングがないグラフ)">
                <p><InlineMath math="K_{2,3}" /> では、どの辺も2頂点の側を1つ使うので、マッチングは高々2本で、5頂点すべては覆えない。一般に、頂点が奇数個のグラフには完全マッチングがない。</p>
            </ContentBox>

            <p className="leading-relaxed">頂点が偶数個でも完全マッチングがないことがあります。どんなときにあるのかが、この章の中心の問いです。</p>

            <ContentBox type="remark" title="2つの存在定理">
                <p>二部グラフの場合の条件がホールの定理、一般のグラフの場合の条件がチュッテの定理です。どちらも「もし無ければ、無いことの分かりやすい原因がある」という形をしています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節からは、存在の条件と探し方の2つを順に調べます。</p>

            <p className="leading-relaxed">マッチングの問題は、何を最大にするかで変わります。組の個数のほかに、組ごとの好ましさの合計を最大にする問題や、各人の希望順位を考慮した安定な組み合わせを求める問題もあります。この章では、個数を最大にする問題を扱います。</p>

            <p className="leading-relaxed">最初に目指すのは、最大であることを確かめる方法を見つけることです。</p>

            <p className="leading-relaxed">次の節では、二部グラフの場合を扱います。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>端点を共有しない辺の集合をマッチングという</li>
                    <li>極大マッチングは、足せる辺がないもので、最大とは限らない</li>
                    <li>全頂点を覆うマッチングを完全マッチングという</li>
                    <li>極大マッチングは、最大の本数の半分以上である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
