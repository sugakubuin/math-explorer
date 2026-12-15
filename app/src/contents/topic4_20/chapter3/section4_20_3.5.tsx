import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420o } from '../figures/Figures';

export default function EMAlgorithm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">データの一部が観測できないモデルは、至るところに現れます。複数の集団が混ざったデータでは、各個体がどの集団に属するかが分かりません。欠測のある調査や、途中で打ち切られた寿命の観測も同じです。見えない部分を積分して消した尤度は、和の対数になり、直接の最大化が難しくなります。</p>

            <p className="leading-relaxed">EMアルゴリズムは、見えない部分があたかも観測できたかのような尤度を、現在のパラメータで平均して最大化することを繰り返します。各段階は簡単で、尤度が下がることがないという保証があります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アルゴリズム</h2>

            <p className="leading-relaxed">観測される変数を <InlineMath math="Y" />、観測されない<b>潜在変数</b>を <InlineMath math="Z" /> とし、両方そろった密度を <InlineMath math="p_\theta(y, z)" /> とします。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (EMアルゴリズム)">
                <p>現在の値 <InlineMath math="\theta'" /> に対して、次の関数を定める。</p>
                <BlockMath math="Q(\theta \mid \theta') = E_{\theta'} [\log p_\theta(y, Z) \mid Y = y]" />
                <p className="mt-2"><InlineMath math="\theta^{(t)}" /> から、<InlineMath math="Q(\cdot \mid \theta^{(t)})" /> を計算する<b>E段階</b>と、それを最大にする <InlineMath math="\theta^{(t+1)}" /> を選ぶ<b>M段階</b>を繰り返す方法を<b>EMアルゴリズム</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (4つの区分の多項分布)">
                <p>観測度数 <InlineMath math="(125, 18, 20, 34)" /> の確率が <InlineMath math="(1/2 + \theta/4, \, (1-\theta)/4, \, (1-\theta)/4, \, \theta/4)" /> とする。第1の区分を確率 <InlineMath math="1/2" /> と <InlineMath math="\theta/4" /> の2つに分け、後者の度数を潜在変数 <InlineMath math="Z" /> とする。<InlineMath math="\theta' = 0.5" /> では <InlineMath math="E Z = 25" /> で、M段階は <InlineMath math="(E Z + 34)/(E Z + 72) = 59/97" />（約 <InlineMath math="0.608" />）を与える。</p>
            </ContentBox>

            <p className="leading-relaxed">この例では、繰り返すと約 <InlineMath math="0.627" /> に収束します。区分を分けたおかげで、M段階は割合の計算になりました。</p>

            <ContentBox type="example" title="Example 3.5-2 (2つの正規分布の混合)">
                <p>分散 <InlineMath math="1" /> の2つの正規分布を割合 <InlineMath math="\pi_1, \pi_2" /> で混ぜる。E段階は各観測が成分 <InlineMath math="k" /> に属する確率 <InlineMath math="\gamma_{ik}" /> の計算である。M段階は次の更新になる。</p>
                <BlockMath math="\mu_k = \frac{\sum_i \gamma_{ik} y_i}{\sum_i \gamma_{ik}}, \quad \pi_k = \frac{1}{n} \sum_i \gamma_{ik}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">尤度の単調性</h2>

            <p className="leading-relaxed">以下では、現れる対数の条件付き期待値は有限とします。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (EMアルゴリズムの単調性)">
                <p>EMアルゴリズムの列について、次が成り立つ。</p>
                <BlockMath math="\log p_{\theta^{(t+1)}}(y) \geq \log p_{\theta^{(t)}}(y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H(\theta \mid \theta') = E_{\theta'} [\log p_\theta(Z \mid y) \mid Y = y]" /> とおく。<InlineMath math="p_\theta(y) = p_\theta(y, z) / p_\theta(z \mid y)" /> の対数の条件付き期待値をとると、次を得る。</p>
                <BlockMath math="\log p_\theta(y) = Q(\theta \mid \theta') - H(\theta \mid \theta')" />
                <p className="mt-2">カルバック・ライブラーの不等式を条件付き分布に使うと、<InlineMath math="H(\theta \mid \theta') \leq H(\theta' \mid \theta')" /> である。<InlineMath math="\theta' = \theta^{(t)}" /> とし、<InlineMath math="Q" /> が増え <InlineMath math="H" /> が減ることを合わせる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この分解は、対数尤度が <InlineMath math="Q" /> と定数の差以上であり、現在の点で接するという意味にもなります。下からの曲線を押し上げることで、尤度も上がるのです。</p>

            <Figure label="Figure 3.5-1" caption={<>対数尤度と、現在の点で接する下からの近似曲線</>}>
                <Fig420o />
            </Figure>

            <ContentBox type="theorem" title="Theorem 3.5-2 (極限点の停留性)">
                <p><InlineMath math="\theta" /> の範囲は開集合で、<InlineMath math="\log p_\theta(y)" /> と <InlineMath math="Q(\theta \mid \theta')" /> は連続かつ <InlineMath math="\theta" /> について微分可能とする。列の部分列が <InlineMath math="\theta^*" /> に収束し、次の値も範囲内の点に収束するならば、次が成り立つ。</p>
                <BlockMath math="\nabla_\theta \log p_{\theta^*}(y) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分列で <InlineMath math="\theta^{(t)} \to \theta^*" />、<InlineMath math="\theta^{(t+1)} \to \theta^{+}" /> とする。<InlineMath math="Q" /> の連続性より <InlineMath math="\theta^{+}" /> は <InlineMath math="Q(\cdot \mid \theta^*)" /> を最大にする。対数尤度は単調に増え、部分列では <InlineMath math="\theta^*" /> での値に近づくので、全体がその値に収束する。よって <InlineMath math="\theta^{+}" /> での値も同じである。単調性の分解より、<InlineMath math="Q(\theta^{+} \mid \theta^*) - Q(\theta^* \mid \theta^*)" /> と <InlineMath math="H(\theta^* \mid \theta^*) - H(\theta^{+} \mid \theta^*)" /> はともに非負で和が <InlineMath math="0" /> である。よって <InlineMath math="\theta^*" /> も <InlineMath math="Q(\cdot \mid \theta^*)" /> の最大点である。<InlineMath math="H(\cdot \mid \theta^*)" /> も <InlineMath math="\theta^*" /> で最大だから、両者の勾配が <InlineMath math="0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は極限点が停留点であることを述べるだけで、大域的な最大点とは限りません。実際には、いくつかの出発点から実行して、尤度の大きい結果を選びます。</p>

            <ContentBox type="remark" title="収束の速さ">
                <p>EMアルゴリズムの収束は1次で、潜在変数が多くの情報をもつほど遅くなります。ニュートン法は速い一方、尤度が下がることもあります。実用では、安定な方法で近くまで寄せてから、速い方法に切り替えることもあります。</p>
            </ContentBox>

            <p className="leading-relaxed">EMアルゴリズムは、欠測のあるデータの解析、隠れマルコフモデルの推定、画像の分割など、広い場面で使われます。共通するのは、見えない量が分かれば計算が簡単になる、という構造です。潜在変数の取り方は一意ではなく、取り方によって収束の速さが変わります。</p>

            <p className="leading-relaxed">次の章では、パラメータも確率変数とみなすベイズ推定と、推定量を比べる理論を扱います。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>EMアルゴリズムは、潜在変数の条件付き平均を使う段階と、最大化の段階を繰り返す。</li>
                    <li>各段階で観測データの対数尤度は減らない。</li>
                    <li>収束先は尤度方程式の解だが、大域的な最大点とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
