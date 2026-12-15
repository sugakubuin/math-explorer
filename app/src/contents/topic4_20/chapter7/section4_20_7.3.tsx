import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420ff } from '../figures/Figures';

export default function ANOVA() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">3つの肥料を使った区画の収穫量を比べたいとします。2つずつt検定を繰り返すと、検定の回数が増えて、偶然に有意になる確率が高くなります。まず「どの群の平均も同じか」を1回の検定で調べるのがよい方法です。</p>

            <p className="leading-relaxed">分散分析は、データ全体のばらつきを、群の間の違いによる部分と群の中の偶然の部分に分けます。前者が後者に比べて大きければ、群の平均に差があると判断します。名前に反して、調べているのは平均の違いです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一元配置モデル</h2>

            <ContentBox type="definition" title="Definition 7.3-1 (一元配置の分散分析モデル)">
                <p><InlineMath math="k" /> 個の群について、次のモデルを<b>一元配置</b>という。</p>
                <BlockMath math="Y_{ij} = \mu_i + \varepsilon_{ij} \quad (j = 1, \dots, n_i)" />
                <p className="mt-2">誤差 <InlineMath math="\varepsilon_{ij}" /> は独立に <InlineMath math="N(0, \sigma^2)" /> に従う。<InlineMath math="\displaystyle N = \sum n_i" /> とし、群の平均を <InlineMath math="\bar{Y}_{i}" />、全体の平均を <InlineMath math="\bar{Y}" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (3つの群)">
                <p>群の観測値が <InlineMath math="4,5,6" />、<InlineMath math="6,7,8" />、<InlineMath math="8,9,10" /> とする。群の平均は <InlineMath math="5,7,9" />、全体の平均は <InlineMath math="7" /> である。群間の平方和は <InlineMath math="3 (4 + 0 + 4) = 24" />、群内の平方和は <InlineMath math="2+2+2 = 6" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">図にすると、群の中の散らばりに比べて、群の平均の違いが大きいことが分かります。</p>

            <Figure label="Figure 7.3-1" caption={<>3つの群の観測値（点）、群の平均（横線）、全体の平均（点線）</>}>
                <Fig420ff />
            </Figure>

            <ContentBox type="proposition" title="Proposition 7.3-1 (平方和の分解)">
                <p>次が成り立つ。</p>
                <BlockMath math="\sum_{i,j} (Y_{ij} - \bar{Y})^2 = S_B + S_W" />
                <p className="mt-2">ここで <InlineMath math="\displaystyle S_B = \sum_i n_i (\bar{Y}_i - \bar{Y})^2" />、<InlineMath math="\displaystyle S_W = \sum_{i,j} (Y_{ij} - \bar{Y}_i)^2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y_{ij} - \bar{Y} = (Y_{ij} - \bar{Y}_i) + (\bar{Y}_i - \bar{Y})" /> を2乗して和をとる。交差する項は、群ごとに <InlineMath math="\displaystyle \sum_j (Y_{ij} - \bar{Y}_i) = 0" /> だから消える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="S_B" /> を<b>群間平方和</b>、<InlineMath math="S_W" /> を<b>群内平方和</b>といいます。分解の背後には、直交する2つの射影があります。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (分散分析のF検定)">
                <p><InlineMath math="H_0 : \mu_1 = \dots = \mu_k" /> のもとで、次の量は自由度 <InlineMath math="(k-1, N-k)" /> のF分布に従う。</p>
                <BlockMath math="F = \frac{S_B / (k-1)}{S_W / (N-k)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>群の指示ベクトルが張る空間への射影を <InlineMath math="P_G" />、定数ベクトルへの射影を <InlineMath math="P_1" /> とすると、<InlineMath math="S_B = |(P_G - P_1) Y|^2" />、<InlineMath math="S_W = |(I - P_G) Y|^2" /> である。<InlineMath math="H_0" /> のもとで平均ベクトルは定数なので、両方の射影で消える。<InlineMath math="P_G - P_1" /> と <InlineMath math="I - P_G" /> は互いに直交する射影で、階数は <InlineMath math="k-1" /> と <InlineMath math="N-k" /> である。標準正規ベクトルに合わせた基底をとると、射影の分解の定理と同じく、2つは独立なカイ二乗変数になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">先ほどの3つの群のデータに、この検定を当てはめます。</p>

            <ContentBox type="example" title="Example 7.3-2 (F検定の実行)">
                <p>上の例では <InlineMath math="F = (24/2)/(6/6) = 12" /> である。<InlineMath math="F_{2,6}" /> の上側5パーセント点は約 <InlineMath math="5.14" /> なので、平均がすべて等しいという仮説は棄却される。</p>
            </ContentBox>

            <p className="leading-relaxed">F検定は、第6章の尤度比検定と同じ判定をします。尤度比が <InlineMath math="S_W" /> と全変動の比の単調な関数になるからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多重比較</h2>

            <p className="leading-relaxed">仮説が棄却されても、どの群が違うかは分かりません。群の対を1つずつ比べる場合は、水準の調整が必要です。前の章のボンフェローニの方法のほか、すべての対を同時に扱うテューキーの方法や、すべての対比を扱うシェッフェの方法があります。</p>

            <ContentBox type="remark" title="2つの要因がある場合">
                <p>要因が2つあるときは、平方和を行の効果、列の効果、交互作用、誤差に分けます。釣り合いのとれた計画では、これらの射影が直交するので、同じ考え方で複数のF検定ができます。第8章の回帰モデルは、この考え方の一般化です。</p>
            </ContentBox>

            <p className="leading-relaxed">分散分析の正確な結果は、誤差が正規分布に従い、群の分散が等しいという仮定にもとづきます。群の大きさがそろっていれば、分散の多少の違いの影響は小さいことが知られています。大きく違う場合は、分散の違いを考慮した方法を使います。正規性が疑わしい場合には、順位にもとづくクラスカル＝ウォリス検定もあります。</p>

            <p className="leading-relaxed">次の節では、分布の形を仮定しない検定を扱います。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分散分析は、全体のばらつきを群間と群内の平方和に分ける。</li>
                    <li>すべての平均が等しいという仮説のもとで、平均平方の比はF分布に従う。</li>
                    <li>どの群に差があるかは、水準を調整した多重比較で調べる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
