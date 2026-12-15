import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41710 } from '../figures/Figures';

export default function ConvergenceTotalVariation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">時間平均は定常分布に収束しました。次は、十分長い時間が経った一つの時刻で、連鎖の分布そのものが定常分布に近いかを問います。カードを何回も混ぜたあと、並びはでたらめになっているか、という問いがこれです。</p>

            <p className="leading-relaxed">この問いに答えるには、分布の近さを測る尺度と、2つの分布を比べる巧妙な方法が必要です。前者が全変動距離、後者がカップリングです。カップリングは、2つの連鎖を同じ確率空間の上で走らせ、出会ったら一緒に動かすという、直感的な考え方です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全変動距離とカップリング</h2>

            <p className="leading-relaxed">分布の差は、事象の確率の差の最大値で測ります。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (全変動距離)">
                <p><InlineMath math="S" /> 上の確率分布 <InlineMath math="\mu, \nu" /> に対して</p>
                <BlockMath math="d(\mu, \nu) = \sup_{A \subset S} |\mu(A) - \nu(A)|" />
                <p className="mt-2">を<b>全変動距離</b>（total variation distance）という。<InlineMath math="\|\mu - \nu\|_{\mathrm{TV}}" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (2点の分布)">
                <p><InlineMath math="\mu = (0.8, 0.2)" />、<InlineMath math="\nu = (0.5, 0.5)" /> では、差が最大になる事象は <InlineMath math="\lbrace 0 \rbrace" /> で、<InlineMath math="d(\mu,\nu) = 0.3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">上限は、成分の差の和で書けます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (全変動距離の公式)">
                <p>次が成り立つ。</p>
                <BlockMath math="d(\mu, \nu) = \frac{1}{2} \sum_{x \in S} |\mu(x) - \nu(x)|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B = \lbrace x \mid \mu(x) > \nu(x) \rbrace" /> とする。<InlineMath math="\mu(A) - \nu(A) \leq \mu(B) - \nu(B)" /> である。全体の差の和は <InlineMath math="0" /> だから、<InlineMath math="B" /> 上の正の差の和は、外の負の差の和の絶対値に等しい。よって <InlineMath math="\mu(B) - \nu(B)" /> は絶対値の和の半分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>全変動距離は、2つの分布の棒の重ならない部分の一方の面積に等しい。</>}>
                <Fig41710 />
            </Figure>

            <p className="leading-relaxed">次に、2つの分布を同時に実現する方法を考えます。</p>

            <p className="leading-relaxed">距離が小さいということは、どんな事象を調べても、2つの分布の確率がほとんど変わらないということです。そのため、統計的な検定でも区別が難しくなります。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (カップリング)">
                <p>同じ確率空間上の確率変数の組 <InlineMath math="(X, Y)" /> で、<InlineMath math="X" /> の分布が <InlineMath math="\mu" />、<InlineMath math="Y" /> の分布が <InlineMath math="\nu" /> のものを、<InlineMath math="\mu" /> と <InlineMath math="\nu" /> の<b>カップリング</b>（coupling、結合）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (コインの結合)">
                <p>表の確率が <InlineMath math="0.8" /> と <InlineMath math="0.5" /> のコインは、一様乱数 <InlineMath math="U" /> を1つ使い、<InlineMath math="U < 0.8" /> と <InlineMath math="U < 0.5" /> で表を決めると結合できる。結果が異なる確率は <InlineMath math="0.3" /> で、全変動距離に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">一般に、2つの変数が異なる確率は、距離を上から抑えます。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (カップリング不等式)">
                <p><InlineMath math="\mu, \nu" /> のカップリング <InlineMath math="(X,Y)" /> について <InlineMath math="d(\mu,\nu) \leq \mathbb{P}(X \neq Y)" /> である。また、等号が成り立つカップリングがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu(A) - \nu(A) = \mathbb{P}(X \in A) - \mathbb{P}(Y \in A)" /> は <InlineMath math="\mathbb{P}(X \in A, Y \notin A)" /> 以下で、これは <InlineMath math="\mathbb{P}(X \neq Y)" /> 以下である。</p>
                <p className="mt-2"><InlineMath math="\delta = d(\mu,\nu)" /> とする。確率 <InlineMath math="1 - \delta" /> で、<InlineMath math="\min(\mu,\nu)/(1-\delta)" /> に従う共通の値をとり、確率 <InlineMath math="\delta" /> で、<InlineMath math="(\mu - \nu)" /> の正の部分と負の部分を <InlineMath math="\delta" /> で割った分布からそれぞれ <InlineMath math="X" /> と <InlineMath math="Y" /> をとる。周辺分布は <InlineMath math="\mu, \nu" /> で、台が交わらないので <InlineMath math="\mathbb{P}(X \neq Y) = \delta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束定理</h2>

            <p className="leading-relaxed">不等式を使うと、収束は2つの連鎖が出会うまでの時間の問題になります。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (マルコフ連鎖の収束定理)">
                <p>連鎖は既約、非周期的、正再帰的とする。すべての <InlineMath math="x" /> に対して次が成り立つ。</p>
                <BlockMath math="\lim_{n \to \infty} d(p^{(n)}(x, \cdot), \pi) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> から出発する連鎖 <InlineMath math="(X_n)" /> と、<InlineMath math="\pi" /> から出発する連鎖 <InlineMath math="(Y_n)" /> を独立にとる。組 <InlineMath math="(X_n, Y_n)" /> は連鎖で、Lemma 2.4-2 より既約である。積 <InlineMath math="\pi \times \pi" /> が定常分布だから、Theorem 3.1-3 より正再帰的である。よって状態 <InlineMath math="(z,z)" /> への到達時刻 <InlineMath math="T" /> は確率1で有限である。</p>
                <p className="mt-2"><InlineMath math="n < T" /> では <InlineMath math="Z_n = Y_n" />、<InlineMath math="n \geq T" /> では <InlineMath math="Z_n = X_n" /> とする。強マルコフ性より <InlineMath math="(Z_n)" /> は <InlineMath math="(Y_n)" /> と同じ法則をもち、<InlineMath math="Z_n" /> の分布は <InlineMath math="\pi" /> である。Lemma 3.4-1 より</p>
                <BlockMath math="d(p^{(n)}(x, \cdot), \pi) \leq \mathbb{P}(T > n) \to 0" />
                <p className="mt-2">となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非周期性がないと、この結論は成り立ちません。</p>

            <ContentBox type="example" title="Example 3.4-3 (周期2の反例)">
                <p>2状態を交互に移る連鎖では、異なる状態から出発した2つの連鎖は決して出会わない。<InlineMath math="x = 0" /> では、距離はすべての <InlineMath math="n" /> で <InlineMath math="1/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">収束の速さは、一般には分かりません。ある一様な条件があれば、幾何級数的な速さが得られます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (デーブリン条件と幾何収束)">
                <p>ある <InlineMath math="m \geq 1" />、<InlineMath math="0 < \delta \leq 1" />、確率分布 <InlineMath math="\nu" /> があって、すべての <InlineMath math="x, y" /> で <InlineMath math="p^{(m)}(x,y) \geq \delta \, \nu(y)" /> とする。定常分布 <InlineMath math="\pi" /> があれば</p>
                <BlockMath math="d(p^{(n)}(x, \cdot), \pi) \leq (1 - \delta)^{\lfloor n/m \rfloor}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\delta < 1" /> の場合、<InlineMath math="P^m" /> は、すべての行が <InlineMath math="\nu" /> の行列の <InlineMath math="\delta" /> 倍と、確率行列 <InlineMath math="R" /> の <InlineMath math="1 - \delta" /> 倍の和に書ける。分布 <InlineMath math="\mu, \mu'" /> の差には前者は作用しないので</p>
                <BlockMath math="d(\mu P^m, \mu' P^m) \leq (1 - \delta) \, d(\mu, \mu')" />
                <p className="mt-2">である。確率行列を掛けても距離は増えないから、<InlineMath math="\mu' = \pi" /> として繰り返せば主張を得る。<InlineMath math="\delta = 1" /> の場合は <InlineMath math="\mu P^m = \nu = \pi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">天気のモデルで、この評価の鋭さを確かめます。</p>

            <ContentBox type="example" title="Example 3.4-4 (天気のデーブリン条件)">
                <p><InlineMath math="m = 1" /> で、各列の最小値は <InlineMath math="0.4" /> と <InlineMath math="0.2" /> である。<InlineMath math="\delta = 0.6" /> となり、距離は <InlineMath math="0.4^n" /> 以下である。第2固有値と同じ速さである。</p>
            </ContentBox>

            <p className="leading-relaxed">分布の収束が確立しました。速さをさらに詳しく調べる方法は、第5章の混合時間で扱います。</p>

            <ContentBox type="remark" title="カップリングの応用範囲">
                <p>カップリングは、収束の証明だけでなく、2つの確率的な模型の大小を比べる場面でも使われます。同じ乱数で2つの系を動かし、一方が常に他方を上回ることを示すのです。パーコレーションや相互作用する粒子系の研究で基本的な道具です。</p>
            </ContentBox>

            <p className="leading-relaxed">収束定理の3つの仮定は、どれも必要です。既約でなければ出発点の類に依存し、周期があれば振動し、正再帰的でなければ確率はどの状態からも逃げていきます。仮定がそろえば、出発点がどこであっても、同じ分布に落ち着きます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>全変動距離は、成分の差の絶対値の和の半分である。</li>
                    <li>距離は、カップリングした2つの変数が異なる確率以下である。</li>
                    <li>既約で非周期的な正再帰連鎖の分布は、定常分布に収束する（Theorem 3.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
