import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41818 } from '../figures/Figures';

export default function VaradhanLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">積分 <InlineMath math="\displaystyle \int e^{n F(x)} dx" /> は、<InlineMath math="n" /> が大きいと <InlineMath math="F" /> の最大点の近くだけで決まり、指数の係数は <InlineMath math="F" /> の最大値になります。これがラプラスの方法の第一歩です。確率の積分でも同じことを考えられます。</p>

            <p className="leading-relaxed">ただし、確率の場合には、点の近くの確率そのものが指数的に小さくなります。そのため、関数の値と起こりにくさの釣り合う点が支配的になります。ヴァラダンの補題は、この釣り合いを式で表します。統計力学で相転移を説明する基本的な道具でもあります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヴァラダンの補題</h2>

            <p className="leading-relaxed">重みの関数が大きい場所ほど期待値に寄与しますが、そこに行く確率はレート関数だけ割り引かれます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (ヴァラダンの補題)">
                <p><InlineMath math="\{ Z_n \}" /> が良いレート関数 <InlineMath math="I" /> の大偏差原理を満たし、<InlineMath math="F : S \to \mathbb{R}" /> が有界連続ならば、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\lim_{n \to \infty} \frac1n \log E\big[ e^{n F(Z_n)} \big] \\ &\quad = \sup_{x \in S} \big( F(x) - I(x) \big) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>下界を示す。<InlineMath math="x \in S" />、<InlineMath math="\delta > 0" /> に対し、<InlineMath math="x" /> の開近傍 <InlineMath math="G" /> で <InlineMath math="F > F(x) - \delta" /> となるものをとる。期待値は <InlineMath math="e^{n(F(x)-\delta)} P(Z_n \in G)" /> 以上だから、下極限は <InlineMath math="F(x) - \delta - I(x)" /> 以上である。</p>
                <p className="mt-2">上界を示す。<InlineMath math="|F| \leq M" /> とし、<InlineMath math="K = \{ I \leq a \}" /> とする。各 <InlineMath math="y \in K" /> に開球 <InlineMath math="B" /> を、閉包の上で <InlineMath math="F \leq F(y) + \delta" />、<InlineMath math="I \geq I(y) - \delta" /> となるようにとる。<InlineMath math="K" /> はコンパクトなので、有限個の <InlineMath math="B_1, \ldots, B_k" /> で覆える。期待値は</p>
                <BlockMath math="\sum_{i \leq k} e^{n (F(y_i) + \delta)} P(Z_n \in \bar{B}_i) + e^{nM} P(Z_n \in C)" />
                <p className="mt-2">以下である。<InlineMath math="C" /> は <InlineMath math="\displaystyle \bigcup B_i" /> の補集合で閉集合であり、その上で <InlineMath math="I > a" /> である。Lemma 5.2-1 より、上極限は <InlineMath math="\sup(F - I) + 2\delta" /> と <InlineMath math="M - a" /> の大きいほう以下である。<InlineMath math="a \to \infty" />、<InlineMath math="\delta \to 0" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題の最も簡単な場合は、積分についての古典的な事実です。</p>

            <ContentBox type="example" title="Example 5.3-1 (ラプラスの方法)">
                <p><InlineMath math="Z_n" /> が <InlineMath math="[0,1]" /> の一様分布に従うとき、Example 5.2-1 と定理より</p>
                <BlockMath math="\frac1n \log \int_0^1 e^{n F(x)} \, dx \to \max_{[0,1]} F" />
                <p className="mt-2">となる。<InlineMath math="F(x) = x (1 - x)" /> ならば極限は <InlineMath math="1/4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">期待値の漸近形だけでなく、重みをつけた分布そのものの大偏差原理も得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (重みをつけた分布の大偏差原理)">
                <p>定理の仮定のもとで、確率 <InlineMath math="Q_n(A) = E[e^{n F(Z_n)} 1_{\{Z_n \in A\}}] / E[e^{n F(Z_n)}]" /> は、次の良いレート関数の大偏差原理を満たす。</p>
                <BlockMath math="I_F(x) = I(x) - F(x) + \sup_S (F - I)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉集合 <InlineMath math="C" /> に対して、Theorem 5.3-1 の上界の証明を <InlineMath math="C" /> の上だけで行うと、分子の上極限は <InlineMath math="\displaystyle \sup_C (F - I)" /> 以下になる。開集合 <InlineMath math="G" /> の下界は、<InlineMath math="x \in G" /> の近傍を <InlineMath math="G" /> の中にとれば同じである。分母の極限を引けば結論を得る。<InlineMath math="F" /> は有界連続なので、<InlineMath math="I_F" /> の下位集合はコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">重みの効果は、正規分布で直接に確かめられます。</p>

            <ContentBox type="example" title="Example 5.3-2 (傾けた正規分布)">
                <p><InlineMath math="Z_n" /> が <InlineMath math="N(0, 1/n)" /> に従うとき、<InlineMath math="I(x) = x^2/2" /> である。<InlineMath math="F(x) = \theta x" /> は有界でないが、直接の計算で <InlineMath math="Q_n" /> は <InlineMath math="N(\theta, 1/n)" /> になる。レート関数は <InlineMath math="(x - \theta)^2 / 2 = I(x) - \theta x + \theta^2/2" /> で、定理の式と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">統計力学への応用</h2>

            <p className="leading-relaxed">多数の要素が弱く相互作用する模型では、全体の平均量の分布が、ちょうど重みをつけた分布の形になります。最も簡単な模型を調べます。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (キュリー＝ワイス模型の磁化)">
                <p><InlineMath math="\sigma_1, \ldots, \sigma_n" /> は <InlineMath math="\pm 1" /> の値をとり、配置の確率が <InlineMath math="\exp(\beta n m^2 / 2)" /> に比例するとする。ここで <InlineMath math="\displaystyle m = \sum \sigma_i / n" /> は磁化である。このとき <InlineMath math="m" /> は大偏差原理を満たし、レート関数の零点は次の方程式の解に含まれる。</p>
                <BlockMath math="m = \tanh(\beta m)" />
                <p className="mt-2"><InlineMath math="\beta \leq 1" /> では零点は <InlineMath math="0" /> だけで、<InlineMath math="\beta > 1" /> では零点は <InlineMath math="\pm m_*" />（<InlineMath math="m_* > 0" />）の2点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>重みがなければ <InlineMath math="m" /> は公平な符号の標本平均で、レート関数は <InlineMath math="(-1, 1)" /> 上で次を満たす。</p>
                <BlockMath math="I(m) = \frac{1+m}{2} \log(1+m) + \frac{1-m}{2} \log(1-m)" />
                <p className="mt-2"><InlineMath math="F(m) = \beta m^2 / 2" /> は <InlineMath math="[-1,1]" /> 上で有界連続だから、Theorem 5.3-2 が使える。零点は <InlineMath math="F - I" /> の最大点である。<InlineMath math="I'(m) = \mathrm{artanh}\, m" /> は端で発散するので、最大点は内部にあり、<InlineMath math="\beta m = \mathrm{artanh}\, m" /> を満たす。</p>
                <p className="mt-2"><InlineMath math="h(m) = \beta m - \mathrm{artanh}\, m" /> の導関数は <InlineMath math="\beta - 1/(1 - m^2)" /> である。<InlineMath math="\beta \leq 1" /> では <InlineMath math="h" /> は減少するので解は <InlineMath math="0" /> だけである。<InlineMath math="\beta > 1" /> では <InlineMath math="0" /> の近くで増加し、後に減少して <InlineMath math="-\infty" /> に向かうので、正の解がただ1つある。偶関数なので負の解もあり、<InlineMath math="0" /> は極小点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>キュリー＝ワイス模型の関数。相互作用が強いと最大点が2つに分かれる。</>}>
                <Fig41818 />
            </Figure>

            <ContentBox type="example" title="Example 5.3-3 (強い相互作用)">
                <p><InlineMath math="\beta = 1.5" /> とする。<InlineMath math="m = \tanh(1.5 m)" /> を <InlineMath math="m = 1" /> から繰り返し代入すると、<InlineMath math="0.905" />、<InlineMath math="0.876" />、<InlineMath math="0.865" /> と進み、約 <InlineMath math="0.859" /> に収束する。大きな <InlineMath math="n" /> では、磁化は <InlineMath math="\pm 0.859" /> の近くに集まる。</p>
            </ContentBox>

            <p className="leading-relaxed">極限で現れる現象の意味を補足します。</p>

            <ContentBox type="remark" title="相転移という現象">
                <p>有限の <InlineMath math="n" /> では、すべての量は <InlineMath math="\beta" /> の滑らかな関数です。しかし <InlineMath math="n \to \infty" /> の極限では、<InlineMath math="\beta = 1" /> を境に、磁化の集まる点が1つから2つに分かれます。温度を下げると磁石が自発的に磁化することの、最も簡単な数学的な模型です。</p>
            </ContentBox>

            <p className="leading-relaxed">ヴァラダンの補題は、確率の漸近評価を積分の漸近評価に変換します。逆に、指数的な期待値の極限がすべての有界連続関数でわかれば、大偏差原理を復元できることも知られています。弱収束が期待値の収束で特徴づけられたことと、よく似た構造です。統計力学では、この上限を達成する点が、実際に観測される状態を表します。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数的な期待値の指数は、<InlineMath math="F - I" /> の上限である。</li>
                    <li>重みをつけた分布のレート関数は、<InlineMath math="I - F" /> に定数を加えたものである。</li>
                    <li>キュリー＝ワイス模型では、<InlineMath math="\beta > 1" /> で2つの磁化が現れる。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">ここまでは大偏差原理を仮定して期待値を調べました。次の節では逆に、期待値の極限から大偏差原理を導きます。</p>
        </section>
    );
}
