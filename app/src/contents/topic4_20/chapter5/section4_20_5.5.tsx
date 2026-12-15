import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420x } from '../figures/Figures';

export default function CredibleIntervals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ベイズの立場では、パラメータが確率変数なので、事後分布から「パラメータがこの区間に入る確率」を直接述べることができます。そのような区間を信用区間といいます。見かけは信頼区間と似ていますが、確率の意味が違います。</p>

            <p className="leading-relaxed">信頼区間では区間が確率的に動き、パラメータは固定されています。信用区間ではデータを固定し、パラメータが分布します。両者は一致することもあれば、大きく食い違うこともあります。この節ではその関係を整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">信用区間</h2>

            <ContentBox type="definition" title="Definition 5.5-1 (信用区間)">
                <p>事後分布 <InlineMath math="\pi(\cdot \mid x)" /> について、<InlineMath math="\pi(\theta \in C(x) \mid x) \geq 1 - \alpha" /> を満たす集合 <InlineMath math="C(x)" /> を、信用度 <InlineMath math="1 - \alpha" /> の<b>信用集合</b>といい、区間のとき<b>信用区間</b>という。事後密度がしきい値以上の集合を<b>最高事後密度</b>（HPD）集合という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (正規分布の場合)">
                <p>4.1節の正規モデルでは事後分布が <InlineMath math="N(\mu_n, \tau_n^2)" /> なので、<InlineMath math="\mu_n \pm z_{\alpha/2} \tau_n" /> が信用区間である。<InlineMath math="\tau \to \infty" /> とすると、<InlineMath math="\bar{x} \pm z_{\alpha/2} \sigma / \sqrt{n}" /> となり、信頼区間と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">事後分布の両端から確率を等しく除く区間を<b>等裾区間</b>といいます。非対称な分布では、HPD区間の方が短くなります。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (最高事後密度集合の最小性)">
                <p>事後分布は密度 <InlineMath math="\pi(\theta \mid x)" /> をもつとする。<InlineMath math="C^* = \{ \theta : \pi(\theta \mid x) \geq k \}" />（<InlineMath math="k > 0" />）の事後確率がちょうど <InlineMath math="1 - \alpha" /> ならば、事後確率が <InlineMath math="1 - \alpha" /> 以上のどの集合 <InlineMath math="C" /> に対しても、<InlineMath math="C^*" /> の体積は <InlineMath math="C" /> の体積以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(1_{C^*} - 1_C)(\pi - k)" /> はいたるところ非負である。積分すると、<InlineMath math="C^*" /> と <InlineMath math="C" /> の事後確率の差が、<InlineMath math="k" /> と体積の差の積以上になる。左辺は <InlineMath math="0" /> 以下だから、体積の差も <InlineMath math="0" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">信頼区間との違い</h2>

            <p className="leading-relaxed">信用区間が、繰り返しの意味での被覆確率をもつとは限りません。それでも、事前分布で平均した意味では成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (平均の意味の被覆確率)">
                <p><InlineMath math="C(x)" /> の事後確率がすべての <InlineMath math="x" /> でちょうど <InlineMath math="1 - \alpha" /> ならば、次が成り立つ。</p>
                <BlockMath math="\int P_\theta(\theta \in C(X)) \, \pi(d\theta) = 1 - \alpha" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺は、<InlineMath math="\theta" /> と <InlineMath math="X" /> の同時分布についての事象 <InlineMath math="\theta \in C(X)" /> の確率である。<InlineMath math="X" /> で条件づけると、その確率は <InlineMath math="\pi(C(X) \mid X) = 1 - \alpha" /> の期待値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">つまり、事前分布が正しければ、長い目で見て信用度の割合で当たります。しかし、個々の <InlineMath math="\theta" /> では大きく外れることがあります。</p>

            <ContentBox type="example" title="Example 5.5-2 (事前分布が合わない場合)">
                <p><InlineMath math="X" /> が <InlineMath math="N(\theta, 1)" />、事前分布が <InlineMath math="N(0, 1)" /> ならば、95パーセント信用区間は <InlineMath math="x/2 \pm 1.386" /> である。被覆確率は <InlineMath math="\theta = 0" /> で約 <InlineMath math="0.994" /> だが、<InlineMath math="\theta = 3" /> では約 <InlineMath math="0.41" /> にすぎない。</p>
            </ContentBox>

            <p className="leading-relaxed">次の図は、この被覆確率を <InlineMath math="\theta" /> の関数として描いたものです。</p>

            <Figure label="Figure 5.5-1" caption={<>事前分布 <InlineMath math="N(0,1)" /> の 95 パーセント信用区間の被覆確率</>}>
                <Fig420x />
            </Figure>

            <p className="leading-relaxed">標本が大きくなると、事前分布の影響が薄れ、正則なモデルでは事後分布は最尤推定量の周りの正規分布に近づきます（ベルンシュタイン＝フォン・ミーゼスの定理）。このとき信用区間と信頼区間はほぼ一致します。</p>

            <ContentBox type="remark" title="どちらを使うか">
                <p>信頼区間は、どのパラメータの値についても性能を保証したいときに向きます。信用区間は、事前の知識を取り入れ、得られたデータについての結論を述べたいときに向きます。どちらの確率を述べているのかを、報告に明記することが大切です。</p>
            </ContentBox>

            <p className="leading-relaxed">どちらの区間を使う場合も、前提を述べることが大切です。信頼区間はモデルの仮定に、信用区間はモデルと事前分布の両方に依存します。事前分布を変えて結果がどのくらい動くかを調べる感度分析は、ベイズの結論の安定性を確かめる基本的な方法です。</p>

            <p className="leading-relaxed">次の章では、区間推定と表裏の関係にある仮説検定を扱います。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>信用区間は、事後分布でパラメータが入る確率が指定以上の区間である。</li>
                    <li>最高事後密度の集合は、同じ事後確率の集合の中で体積が最小である。</li>
                    <li>信用区間の被覆確率は、事前分布の平均の意味では正しいが、個々の値では保証されない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
