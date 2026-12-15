import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41716 } from '../figures/Figures';

export default function GibbsSampler() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">多数の変数の同時分布から標本をとる場合、全部を一度に動かす提案は、ほとんど拒否されてしまいます。そこで、1回に1つの変数だけを更新することを考えます。他の変数を固定すると、1つの変数の分布は簡単に計算できることが多いのです。</p>

            <p className="leading-relaxed">この方法がギブスサンプラーです。画像の修復の研究でゲマン兄弟が広め、統計物理では熱浴法と呼ばれていました。代表的な応用例が、磁性体の模型であるイジング模型です。隣どうしの向きがそろいやすいという単純な規則から、相転移のような複雑な現象が現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">条件付き分布による更新</h2>

            <p className="leading-relaxed">有限集合 <InlineMath math="V" /> と <InlineMath math="\Lambda" /> に対し、状態空間を <InlineMath math="V^{\Lambda}" /> とします。要素 <InlineMath math="\sigma" /> は、各点 <InlineMath math="v \in \Lambda" /> の値の組です。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (ギブスサンプラー)">
                <p><InlineMath math="V^{\Lambda}" /> 上の分布 <InlineMath math="\pi > 0" /> に対し、次の手順を1回とする。点 <InlineMath math="v \in \Lambda" /> を一様に選び、<InlineMath math="v" /> の値を、他の点の値を与えたときの <InlineMath math="\pi" /> の条件付き分布に従って取り直す。この連鎖を<b>ギブスサンプラー</b>（Gibbs sampler）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (2つの変数)">
                <p><InlineMath math="V = \lbrace 0,1 \rbrace" />、2点で、<InlineMath math="\pi" /> の値が <InlineMath math="(0,0), (1,1)" /> で <InlineMath math="0.4" />、他の2つで <InlineMath math="0.1" /> とする。<InlineMath math="(0,0)" /> で1つ目を選ぶと、<InlineMath math="0" /> に留まる確率は <InlineMath math="0.4/0.5 = 0.8" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この連鎖も、目標分布に関して可逆です。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (ギブスサンプラーの可逆性)">
                <p>ギブスサンプラーは <InlineMath math="\pi" /> に関して詳細つり合いを満たす。また、既約で非周期的だから、分布は <InlineMath math="\pi" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma" /> と <InlineMath math="\tau" /> が <InlineMath math="v" /> だけで異なるとする。<InlineMath math="v" /> 以外が同じ状態全体の確率を <InlineMath math="\pi(\Omega_v)" /> とすると</p>
                <BlockMath math="\pi(\sigma) P(\sigma, \tau) = \frac{\pi(\sigma) \pi(\tau)}{|\Lambda| \, \pi(\Omega_v)}" />
                <p className="mt-2">で、対称である。2点以上異なれば両辺は <InlineMath math="0" /> である。1点ずつ値を変えれば、どの状態からどの状態へも正の確率で移れる。また <InlineMath math="P(\sigma,\sigma) > 0" /> である。Theorem 3.4-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2変数の例で、行列の一部を確かめます。</p>

            <ContentBox type="example" title="Example 5.3-2 (2変数の遷移)">
                <p><InlineMath math="(0,0)" /> からは、各座標が選ばれる確率が <InlineMath math="1/2" /> で、選ばれた座標が変わる確率が <InlineMath math="0.2" /> である。よって <InlineMath math="(1,0)" /> と <InlineMath math="(0,1)" /> へは <InlineMath math="0.1" /> ずつ、<InlineMath math="(0,0)" /> に留まる確率は <InlineMath math="0.8" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">座標ごとの更新は計算が簡単ですが、座標の間の相関が強いと、状態がなかなか変わらず、収束が遅くなります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">イジング模型</h2>

            <p className="leading-relaxed">有限グラフの頂点 <InlineMath math="\Lambda" /> の各点に、上向き <InlineMath math="+1" /> か下向き <InlineMath math="-1" /> のスピンを置きます。</p>

            <ContentBox type="definition" title="Definition 5.3-2 (イジング模型)">
                <p>逆温度 <InlineMath math="\beta \geq 0" /> に対し、<InlineMath math="\lbrace -1, +1 \rbrace^{\Lambda}" /> 上の次の分布を<b>イジング模型</b>（Ising model）の分布という。</p>
                <BlockMath math="\pi(\sigma) = \frac{1}{Z} \exp \Bigl( \beta \sum_{\lbrace u, v \rbrace} \sigma_u \sigma_v \Bigr)" />
                <p className="mt-2">和はグラフの辺についてとる。<InlineMath math="Z" /> は正規化定数で、分配関数という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-3 (2点のイジング模型)">
                <p>辺1本の2点では、そろう2状態の重みは <InlineMath math="e^{\beta}" />、そろわない2状態は <InlineMath math="e^{-\beta}" /> で、<InlineMath math="Z = 2 e^{\beta} + 2 e^{-\beta}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">格子が大きいと、<InlineMath math="Z" /> の項の数は <InlineMath math="2^{|\Lambda|}" /> になり、直接は計算できません。一方、1点の条件付き分布は簡単です。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (条件付き分布の公式)">
                <p><InlineMath math="\displaystyle s = \sum_{u \sim v} \sigma_u" />（<InlineMath math="u" /> は <InlineMath math="v" /> の隣の点）とすると、他の点を固定したとき、次が成り立つ。</p>
                <BlockMath math="\mathbb{P}(\sigma_v = +1) = \frac{1}{1 + e^{-2 \beta s}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma_v = \pm 1" /> の2つの状態の重みの比は、<InlineMath math="v" /> を含まない辺の項が約分されて <InlineMath math="e^{\beta s} : e^{-\beta s}" /> である。これを正規化する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">更新の確率は、隣の点の値だけで決まります。</p>

            <ContentBox type="example" title="Example 5.3-4 (一直線の3点)">
                <p><InlineMath math="\beta = 0.5" /> で、中央の点の両隣が <InlineMath math="+1" /> なら <InlineMath math="s = 2" /> で、<InlineMath math="+1" /> になる確率は <InlineMath math="1/(1+e^{-2}) \approx 0.88" /> である。両隣が逆向きなら <InlineMath math="s = 0" /> で <InlineMath math="0.5" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>隣のスピンの和sと、中央の点が上向きになる確率。逆温度が高いほど、急な曲線になる。</>}>
                <Fig41716 />
            </Figure>

            <p className="leading-relaxed">逆温度が大きい（低温）ほど、隣にそろう傾向が強くなります。このとき、全体が上向きの状態と下向きの状態の間を移るには、非常に長い時間がかかります。収束の速さが問題になるのです。</p>

            <ContentBox type="remark" title="相転移と混合の遅さ">
                <p>2次元の大きな正方格子のイジング模型には、ある逆温度で相転移が起こります。それより低温では、ギブスサンプラーの混合に、格子の辺の長さについて指数的な時間がかかります。物理の相転移が、計算の難しさとして現れるのです。</p>
            </ContentBox>

            <p className="leading-relaxed">ギブスサンプラーは、条件付き分布を提案に使うメトロポリス・ヘイスティングス法とみなすこともでき、その場合、受理確率は常に1になります。提案を分布の形に合わせて作れば、拒否による無駄がなくなるのです。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ギブスサンプラーは、1点を選んで条件付き分布で更新する。</li>
                    <li>目標分布に関して可逆で、分布は目標に収束する。</li>
                    <li>イジング模型では、更新確率は隣のスピンの和だけで決まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
