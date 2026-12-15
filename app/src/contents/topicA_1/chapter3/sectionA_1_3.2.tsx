import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1l } from '../figures/Figures';

export default function StrongConnectivity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">一方通行ばかりの町では、ある地点から別の地点へ行けても、帰れないことがあります。町の交通として望ましいのは、どの地点からどの地点へも行けることです。</p>

            <p className="leading-relaxed">この性質が強連結性です。強連結でない有向グラフも、互いに行き来できる塊に分けると、塊の間の関係はとても単純になります。</p>

            <p className="leading-relaxed">この節では、その分解と、塊をつぶしたグラフに循環がないことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有向道と強連結性</h2>

            <p className="leading-relaxed">歩き方は、矢印の向きに沿うものだけを考えます。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (有向道と有向閉路)">
                <p>頂点の列 <InlineMath math="v_0 v_1 \cdots v_k" /> で、各 <InlineMath math="(v_{i-1}, v_i)" /> が弧であるものを<b>有向歩道</b>という。頂点の重複がないものを<b>有向道</b>、<InlineMath math="v_0 = v_k" /> のほかに重複がない長さ <InlineMath math="1" /> 以上のものを<b>有向閉路</b>という。<InlineMath math="u" /> から <InlineMath math="v" /> への有向道があるとき、<InlineMath math="v" /> は <InlineMath math="u" /> から<b>到達可能</b>（reachable）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (往復の有向閉路)">
                <p>弧 <InlineMath math="(a,b)" /> と <InlineMath math="(b,a)" /> があるとき、<InlineMath math="a b a" /> は長さ <InlineMath math="2" /> の有向閉路である。無向グラフと違い、行きと帰りが別の弧なので、閉路とみなす。</p>
            </ContentBox>

            <p className="leading-relaxed">有向歩道があれば有向道があることは、無向の場合と同じく、最も短いものをとれば分かります。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (強連結)">
                <p>任意の2頂点 <InlineMath math="u, v" /> について、<InlineMath math="u" /> から <InlineMath math="v" /> へも <InlineMath math="v" /> から <InlineMath math="u" /> へも到達可能であるとき、<InlineMath math="D" /> は<b>強連結</b>（strongly connected）であるという。基礎グラフが連結であるときは<b>弱連結</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (強連結な例とそうでない例)">
                <p>3点の循環 <InlineMath math="a \to b \to c \to a" /> は、どの2点も回って到達できるので強連結である。弧が <InlineMath math="(1,2), (2,3)" /> の有向グラフは弱連結だが、<InlineMath math="3" /> から <InlineMath math="1" /> へ到達できないので強連結ではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強連結成分</h2>

            <p className="leading-relaxed">強連結でないグラフでは、互いに到達できる頂点どうしをまとめます。</p>

            <ContentBox type="definition" title="Definition 3.2-3 (強連結成分)">
                <p>頂点 <InlineMath math="v" /> と互いに到達可能な頂点の全体を <InlineMath math="S(v)" /> とする。<InlineMath math="S(v)" /> が誘導する部分有向グラフを<b>強連結成分</b>（strongly connected component）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (5頂点の分解)">
                <p><InlineMath math="V = \{1, \dots, 5\}" />、弧 <InlineMath math="(1,2), (2,1), (2,3), (3,4), (4,5), (5,3)" /> とする。<InlineMath math="1" /> と <InlineMath math="2" /> は互いに到達でき、<InlineMath math="3, 4, 5" /> は循環している。<InlineMath math="3" /> から <InlineMath math="1" /> や <InlineMath math="2" /> へは到達できないので、強連結成分は <InlineMath math="\{1,2\}" /> と <InlineMath math="\{3,4,5\}" /> の2個である。</p>
            </ContentBox>

            <p className="leading-relaxed">無向グラフの連結成分と同じく、<InlineMath math="S(u)" /> と <InlineMath math="S(v)" /> は一致するか交わらないかのどちらかです。互いに到達可能であるという関係が、道をつなぐことで推移するからです。</p>

            <p className="leading-relaxed">成分をそれぞれ1点につぶし、異なる成分の間に弧があれば対応する点の間に弧を引いたグラフを、<b>凝縮グラフ</b>（condensation）といいます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (凝縮グラフの非巡回性)">
                <p>凝縮グラフは有向閉路を含まない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>凝縮グラフに、成分 <InlineMath math="S_1, S_2, \dots, S_k, S_1" /> を順にたどる有向閉路があって <InlineMath math="k \geq 2" /> とする。<InlineMath math="S_1" /> の任意の頂点から、成分内の有向道と成分の間の弧をつないで <InlineMath math="S_2" /> の任意の頂点へ到達でき、続けて一周すれば <InlineMath math="S_1" /> へ戻れる。よって <InlineMath math="S_1" /> と <InlineMath math="S_2" /> の頂点は互いに到達可能となり、同じ成分に属する。これは <InlineMath math="S_1 \neq S_2" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>5頂点の有向グラフの強連結成分（左）と凝縮グラフ（右）</>}>
                <FigA1l />
            </Figure>

            <p className="leading-relaxed">つまりどんな有向グラフも、互いに行き来できる塊と、塊の間の一方向の流れに分けて理解できます。一方向の流れの部分が、次の節の主役です。</p>

            <ContentBox type="remark" title="分解の計算">
                <p>強連結成分は、深さ優先探索を使うと、頂点と弧の数の和に比例する手間で求められます。タージャンの方法やコサラジュの方法が知られています。コンパイラの解析や、論理式の充足可能性の判定などで使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">強連結成分への分解は、大きな有向グラフを理解する手順として役に立ちます。まず成分に分け、次に凝縮グラフの前後関係を調べます。成分の中では自由に行き来でき、成分の間では後戻りができないという2つの性質に分けて考えられるからです。</p>

            <p className="leading-relaxed">たとえば状態の移り変わりを表すグラフでは、出ていく弧のない成分は、一度入ると抜け出せない状態の集まりを表します。確率の過程を調べるときにも、この分解が基本になります。</p>

            <p className="leading-relaxed">次の節では、有向閉路のないグラフを調べます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有向道は、弧の向きに沿った道である</li>
                    <li>どの2頂点も互いに到達可能なグラフを強連結という</li>
                    <li>頂点は強連結成分に分割される</li>
                    <li>成分をつぶした凝縮グラフには有向閉路がない</li>
                </ul>
            </ContentBox>
        </section>
    );
}
