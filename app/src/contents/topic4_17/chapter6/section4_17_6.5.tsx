import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41721 } from '../figures/Figures';

export default function MM1Queue() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">銀行の窓口に並ぶ列を考えます。客はばらばらの時刻に到着し、係員は1人で、対応にかかる時間もまちまちです。平均すると対応が追いついていても、偶然の重なりで列は長くなります。どれくらい待たされるのかを、定量的に調べます。</p>

            <p className="leading-relaxed">最も基本的な模型がM/M/1待ち行列です。記号は、到着の間隔が指数分布、対応時間が指数分布、窓口が1つ、という意味です。出生死滅過程の結果がそのまま使え、すべての量が明示的に求まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定常分布</h2>

            <p className="leading-relaxed">模型を定めます。</p>

            <ContentBox type="definition" title="Definition 6.5-1 (M/M/1待ち行列)">
                <p>出生率が一定の <InlineMath math="\lambda" />、死亡率が一定の <InlineMath math="\mu" />（<InlineMath math="n \geq 1" />）の出生死滅過程を、<b>M/M/1待ち行列</b>という。状態は系の中の客の数（対応中を含む）で、<InlineMath math="\rho = \lambda/\mu" /> を<b>利用率</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (窓口の数値)">
                <p>客が1時間に平均 <InlineMath math="8" /> 人来て、対応が平均6分なら、<InlineMath math="\lambda = 8" />、<InlineMath math="\mu = 10" />、<InlineMath math="\rho = 0.8" /> である。係員は時間の8割を対応に使う。</p>
            </ContentBox>

            <p className="leading-relaxed">定常分布の有無は、利用率が1より小さいかどうかで決まります。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (M/M/1の定常分布)">
                <p>定常分布があるのは <InlineMath math="\rho < 1" /> のときに限り、次で与えられる。</p>
                <BlockMath math="\pi_n = (1 - \rho) \rho^n" />
                <p className="mt-2">このとき、系内の客の数の平均は <InlineMath math="L = \rho/(1-\rho)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.4-1 の和は <InlineMath math="\displaystyle \sum \rho^n" /> で、<InlineMath math="\rho < 1" /> のときに限り有限である。正規化して <InlineMath math="\pi_n" /> を得る。平均は <InlineMath math="\displaystyle \sum n (1-\rho) \rho^n = \rho/(1-\rho)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">利用率が1に近づくと、列は急激に長くなります。</p>

            <ContentBox type="example" title="Example 6.5-2 (利用率と混雑)">
                <p><InlineMath math="\rho = 0.8" /> では <InlineMath math="L = 4" />、<InlineMath math="\rho = 0.95" /> では <InlineMath math="L = 19" /> である。わずかな利用率の上昇で、混雑は大きく悪化する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">待ち時間とリトルの公式</h2>

            <p className="leading-relaxed">到着した客が、実際に何人の客を見るかを調べます。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (到着した客が見る分布)">
                <p>定常状態のM/M/1待ち行列では、到着した客が直前に見る客の数は、分布 <InlineMath math="\pi" /> に従う。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Lambda = \lambda + \mu" /> の時計で構成する。各回の出来事は、確率 <InlineMath math="\lambda/\Lambda" /> で到着、残りで対応の完了（客がいなければ何も起こらない）とでき、状態と独立に選ばれる。よって到着の直前の状態は、その回の種類と独立で、分布は時計の回の直前の状態の分布 <InlineMath math="\pi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質は、到着がポアソン過程であることから生じます。PASTAと呼ばれます。滞在時間の分布が、これで求まります。</p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (滞在時間の分布)">
                <p><InlineMath math="\rho < 1" /> の定常状態で、先着順に対応する。客が系に滞在する時間 <InlineMath math="W" /> は、強度 <InlineMath math="\mu - \lambda" /> の指数分布に従う。特に <InlineMath math="\mathbb{E}[W] = 1/(\mu - \lambda)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> 人を見た客の滞在時間は、指数分布の無記憶性より、強度 <InlineMath math="\mu" /> の指数分布 <InlineMath math="n+1" /> 個の和である。その密度を重み <InlineMath math="(1-\rho)\rho^n" /> で足すと</p>
                <BlockMath math="\begin{aligned} &(1-\rho) \mu e^{-\mu t} \sum_{n=0}^{\infty} \frac{(\rho \mu t)^n}{n!} \\ &\quad = (\mu - \lambda) e^{-(\mu - \lambda) t} \end{aligned}" />
                <p className="mt-2">となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">滞在時間と客の数の間には、簡単な関係があります。</p>

            <ContentBox type="theorem" title="Theorem 6.5-3 (リトルの公式)">
                <p>到着の回数を <InlineMath math="A(t)" />、<InlineMath math="i" /> 番目の客の滞在時間を <InlineMath math="W_i" /> とする。<InlineMath math="A(t)/t \to \lambda > 0" />、<InlineMath math="\displaystyle \frac{1}{n} \sum_{i \leq n} W_i \to W < \infty" /> ならば、時刻 <InlineMath math="t" /> の客の数 <InlineMath math="L(t)" /> の時間平均は次を満たす。</p>
                <BlockMath math="\lim_{T \to \infty} \frac{1}{T} \int_0^T L(t) \, dt = \lambda W" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積分は、各客の滞在区間と <InlineMath math="[0,T]" /> の重なりの長さの和である。上からは、<InlineMath math="T" /> までに到着した客の <InlineMath math="W_i" /> の和で抑えられる。仮定より <InlineMath math="W_n/n \to 0" /> で、到着時刻を <InlineMath math="A_n" /> とすると <InlineMath math="A_n/n \to 1/\lambda" /> だから、<InlineMath math="W_n/A_n \to 0" /> である。よって任意の <InlineMath math="\varepsilon > 0" /> に対し、有限人を除き、<InlineMath math="T/(1+\varepsilon)" /> までに到着した客は <InlineMath math="T" /> までに退去する。下からはこれらの客の和で抑えられる。両側を <InlineMath math="T" /> で割って極限をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.5-1" caption={<>客ごとの滞在区間を積み上げた図。塗った面積は、客の数の積分であり、滞在時間の和でもある。</>}>
                <Fig41721 />
            </Figure>

            <p className="leading-relaxed">公式は、分布の形によらず成り立ちます。M/M/1の値で確かめます。</p>

            <ContentBox type="example" title="Example 6.5-3 (公式の確認)">
                <p><InlineMath math="\lambda = 8" />、<InlineMath math="\mu = 10" /> では、<InlineMath math="W = 1/2" /> 時間（30分）で、<InlineMath math="\lambda W = 4" /> は <InlineMath math="L = 4" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">リトルの公式は、窓口の内側や外側など、系の切り取り方を変えても使えます。待ち列だけに適用すれば、平均の待ち人数は、到着率と平均の待ち時間の積です。</p>

            <ContentBox type="remark" title="待ち時間の感覚">
                <p>係員を遊ばせないように利用率を100パーセントに近づけると、平均の滞在時間は際限なく長くなります。偶然のばらつきがある系では、余裕が必要なのです。これは病院や計算機の資源の設計でも重要な教訓です。</p>
            </ContentBox>

            <p className="leading-relaxed">M/M/1の結果は、待ち行列の設計の基準になります。到着が2倍になったとき、対応の速さも2倍にすれば、利用率は変わらず、客の数の分布も同じですが、滞在時間は半分になります。規模の大きい系ほど、同じ利用率でも速くさばけるのです。到着率と対応率の両方を見る必要があります。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>M/M/1の定常分布は、利用率 <InlineMath math="\rho < 1" /> のとき幾何分布である。</li>
                    <li>先着順の滞在時間は、強度 <InlineMath math="\mu - \lambda" /> の指数分布に従う。</li>
                    <li>リトルの公式により、平均の客の数は到着率と平均滞在時間の積である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
