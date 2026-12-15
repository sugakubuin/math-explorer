import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1v } from '../figures/Figures';

export default function HamiltonCycles() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">19世紀、ハミルトンは、正十二面体の頂点を都市に見立て、すべての都市を1回ずつ訪れて戻る経路を探すパズルを考案しました。</p>

            <p className="leading-relaxed">オイラー路が辺をもれなく通る歩き方だったのに対し、こちらは頂点をもれなく通る歩き方です。問題の見かけは似ていますが、難しさはまったく違います。</p>

            <p className="leading-relaxed">この節では定義と例を見て、ペテルセングラフにはそのような閉路がないことを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハミルトン路と閉路</h2>

            <p className="leading-relaxed">頂点に着目した定義です。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (ハミルトン路とハミルトン閉路)">
                <p>すべての頂点をちょうど1回ずつ通る道を<b>ハミルトン路</b>（Hamiltonian path）、すべての頂点を通る閉路を<b>ハミルトン閉路</b>（Hamiltonian cycle）という。ハミルトン閉路を持つグラフを<b>ハミルトングラフ</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (完全グラフのハミルトン閉路)">
                <p><InlineMath math="K_n" />（<InlineMath math="n \geq 3" />）では、頂点をどの順に並べても閉路になる。出発点と回る向きの違いを除くと、ハミルトン閉路の個数は <InlineMath math="(n-1)!/2" /> である。<InlineMath math="K_5" /> では <InlineMath math="4!/2 = 12" /> 個である。</p>
            </ContentBox>

            <p className="leading-relaxed">正十二面体の頂点と辺が作るグラフは、20頂点の3正則グラフです。このグラフにはハミルトン閉路があります。</p>

            <ContentBox type="example" title="Example 5.4-2 (正十二面体グラフ)">
                <p>外側の頂点を <InlineMath math="u_0, \dots, u_9" />、内側を <InlineMath math="v_0, \dots, v_9" /> とし、辺を <InlineMath math="u_i u_{i+1}" />、<InlineMath math="u_i v_i" />、<InlineMath math="v_i v_{i+2}" />（番号は <InlineMath math="10" /> で割った余りで考える）とすると、正十二面体グラフになる。次の順にたどる閉路はすべての頂点を1回ずつ通る。</p>
                <BlockMath math="\begin{aligned} & v_1 v_9 v_7 v_5 v_3 u_3 u_2 v_2 v_0 v_8 \\ & v_6 v_4 u_4 u_5 u_6 u_7 u_8 u_9 u_0 u_1 v_1 \end{aligned}" />
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>正十二面体グラフと上のハミルトン閉路（赤い辺）</>}>
                <FigA1v />
            </Figure>

            <p className="leading-relaxed">見つかったハミルトン閉路は、赤い辺を追うと確かめられます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ペテルセングラフの場合</h2>

            <p className="leading-relaxed">閉路がないことを示すには、あらゆる可能性を排除しなければなりません。ペテルセングラフの特殊な性質を使います。</p>

            <ContentBox type="lemma" title="Lemma 5.4-1 (ペテルセングラフの短い閉路)">
                <p>ペテルセングラフは、長さ <InlineMath math="3" /> と長さ <InlineMath math="4" /> の閉路を持たない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>頂点は <InlineMath math="1" /> から <InlineMath math="5" /> の文字の2個組で、隣接は共通の文字がないことである。三角形があれば、互いに共通の文字を持たない3組が必要で、文字が <InlineMath math="6" /> 個要るので不可能である。長さ <InlineMath math="4" /> の閉路があれば、隣接しない2頂点 <InlineMath math="x, y" /> に共通の隣接点が2つある。隣接しない異なる2組は1文字を共有するので、<InlineMath math="x" /> と <InlineMath math="y" /> の文字は合わせて <InlineMath math="3" /> 個である。共通の隣接点は残りの <InlineMath math="2" /> 文字からなる組だけなので、1つしかない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使うと、すべての閉じ方を短い議論で排除できます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (ペテルセングラフの非ハミルトン性)">
                <p>ペテルセングラフはハミルトン閉路を持たない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ハミルトン閉路があるとし、頂点を閉路の順に <InlineMath math="v_0, v_1, \dots, v_9" /> とする（番号は <InlineMath math="10" /> を法とする）。3正則なので、閉路にない辺は各頂点に1本ずつあり、5本の「弦」が組を作る。弦で結ばれる2頂点の番号の差を、回り方の短い方で測る。差が <InlineMath math="2" /> か <InlineMath math="3" /> なら長さ <InlineMath math="3" /> か <InlineMath math="4" /> の閉路ができるので、差は <InlineMath math="4" /> か <InlineMath math="5" /> である。</p>
                <p className="mt-2">すべての差が <InlineMath math="5" /> なら、弦 <InlineMath math="v_0 v_5" />、<InlineMath math="v_1 v_6" /> があり、<InlineMath math="v_0 v_1 v_6 v_5" /> が長さ <InlineMath math="4" /> の閉路になる。よって差が <InlineMath math="4" /> の弦があり、番号を付け直して <InlineMath math="v_0 v_4" /> とする。<InlineMath math="v_5" /> の弦の相手は、差が <InlineMath math="4" /> か <InlineMath math="5" /> の <InlineMath math="v_9" />、<InlineMath math="v_1" />、<InlineMath math="v_0" /> のいずれかで、<InlineMath math="v_0" /> はすでに使われている。相手が <InlineMath math="v_1" /> なら <InlineMath math="v_0 v_1 v_5 v_4" /> が長さ <InlineMath math="4" /> の閉路になる。相手が <InlineMath math="v_9" /> なら <InlineMath math="v_0 v_4 v_5 v_9" /> が長さ <InlineMath math="4" /> の閉路になる。どちらも補題に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一方、ペテルセングラフから1頂点を除いたグラフにはハミルトン閉路があります。このように、ハミルトン閉路の有無は、ごく小さな違いに左右されます。</p>

            <ContentBox type="remark" title="オイラー路との対照">
                <p>オイラー閉路の有無は、次数を見るだけで判定できました。ハミルトン閉路の有無には、そのような効率のよい判定法が知られていません。この問題は NP 完全と呼ばれる問題の代表で、効率よく解けるかどうかは計算の理論の大きな未解決問題に結びついています。</p>
            </ContentBox>

            <p className="leading-relaxed">有無の判定が難しい問題の代表として、覚えておいてください。</p>

            <p className="leading-relaxed">オイラー路の場合には、局所的な情報である次数だけで答えが決まりました。ハミルトン閉路では、グラフ全体の形が関係します。ある1本の辺を加えたり除いたりするだけで、答えが変わることがあります。</p>

            <p className="leading-relaxed">そのため、存在しないことの証明には、そのグラフに固有の性質を使う必要がありました。</p>

            <p className="leading-relaxed">次の節では、ハミルトン閉路があると保証できる条件を調べます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての頂点を1回ずつ通る閉路をハミルトン閉路という</li>
                    <li>正十二面体グラフはハミルトン閉路を持つ</li>
                    <li>ペテルセングラフはハミルトン閉路を持たない</li>
                    <li>判定の難しさは、オイラー閉路の場合と大きく異なる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
