import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41819 } from '../figures/Figures';

export default function SanovTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">標本平均は、データを1つの数に要約したものです。データ全体の情報をもつのは、各値がどの割合で現れたかを記録した経験分布です。大数の法則により、経験分布は真の分布に近づきます。では、まったく別の分布のように見える確率はどれくらいでしょうか。</p>

            <p className="leading-relaxed">サノフの定理は、その指数が相対エントロピーであることを示します。情報理論や統計学で現れるこの量の、最も直接的な意味づけです。有限集合の場合には、組合せ論だけで証明できます。この考え方は型の方法と呼ばれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">経験分布と相対エントロピー</h2>

            <p className="leading-relaxed"><InlineMath math="\Sigma = \{ 1, \ldots, k \}" /> とし、<InlineMath math="\mu" /> を <InlineMath math="\Sigma" /> 上の確率分布とします。<InlineMath math="\Sigma" /> 上の確率分布の全体 <InlineMath math="\mathcal{M}" /> は、<InlineMath math="\mathbb{R}^k" /> の単体で、コンパクトです。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (経験分布と相対エントロピー)">
                <p><InlineMath math="X_1, \ldots, X_n" /> の<b>経験分布</b>（empirical distribution）を <InlineMath math="L_n(i) = \#\{ j \leq n : X_j = i \} / n" /> と定める。<InlineMath math="\nu \in \mathcal{M}" /> の <InlineMath math="\mu" /> に対する<b>相対エントロピー</b>（relative entropy、カルバック＝ライブラー情報量、KL ダイバージェンス）を</p>
                <BlockMath math="H(\nu \mid \mu) = \sum_{i \in \Sigma} \nu(i) \log \frac{\nu(i)}{\mu(i)}" />
                <p className="mt-2">と定める。<InlineMath math="D(\nu \| \mu)" /> とも書く。<InlineMath math="0 \log 0 = 0" /> とし、<InlineMath math="\mu(i) = 0 < \nu(i)" /> となる <InlineMath math="i" /> があれば <InlineMath math="\infty" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (偏った硬貨)">
                <p><InlineMath math="\mu = (0.5, 0.5)" />、<InlineMath math="\nu = (0.8, 0.2)" /> ならば</p>
                <BlockMath math="H(\nu \mid \mu) = 0.8 \log 1.6 + 0.2 \log 0.4 \approx 0.193" />
                <p className="mt-2">である。逆向きの <InlineMath math="H(\mu \mid \nu)" /> は約 <InlineMath math="0.223" /> で、この量は対称でない。</p>
            </ContentBox>

            <p className="leading-relaxed">非対称なので距離ではありませんが、分布の違いを測る量として働きます。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (非負性)">
                <p><InlineMath math="H(\nu \mid \mu) \geq 0" /> で、等号は <InlineMath math="\nu = \mu" /> のときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H" /> が有限のときを考える。<InlineMath math="\log x \geq 1 - 1/x" />（<InlineMath math="x > 0" />）で、等号は <InlineMath math="x = 1" /> のときに限る。<InlineMath math="x = \nu(i)/\mu(i)" /> とすると</p>
                <BlockMath math="H(\nu \mid \mu) \geq \sum_{\nu(i) > 0} (\nu(i) - \mu(i)) \geq 0" />
                <p className="mt-2">である。等号ならば <InlineMath math="\nu(i) > 0" /> の所で <InlineMath math="\nu(i) = \mu(i)" /> で、その和が <InlineMath math="1" /> なので <InlineMath math="\nu = \mu" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">型の方法</h2>

            <p className="leading-relaxed"><InlineMath math="L_n" /> がとり得る値、つまり各成分が <InlineMath math="1/n" /> の整数倍の分布を、型と呼びます。型の数は <InlineMath math="(n+1)^k" /> 以下で、<InlineMath math="n" /> の多項式の大きさしかありません。指数の尺度では、この個数は無視できます。</p>

            <ContentBox type="lemma" title="Lemma 5.5-1 (型の確率)">
                <p>型 <InlineMath math="\nu" /> について次が成り立つ。</p>
                <BlockMath math="\frac{e^{-n H(\nu \mid \mu)}}{(n+1)^{k}} \leq P(L_n = \nu) \leq e^{-n H(\nu \mid \mu)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H = \infty" /> なら明らかである。<InlineMath math="N_{\nu}" /> を型が <InlineMath math="\nu" /> の列の個数とすると、<InlineMath math="\displaystyle P(L_n = \nu) = N_{\nu} \prod \mu(i)^{n\nu(i)}" /> である。標本の分布を <InlineMath math="\nu" /> にした確率 <InlineMath math="P_{\nu}" /> では <InlineMath math="\displaystyle P_{\nu}(L_n = \nu) = N_{\nu} \prod \nu(i)^{n \nu(i)}" /> で、2つの比は <InlineMath math="e^{-nH}" /> である。</p>
                <p className="mt-2">よって <InlineMath math="(n+1)^{-k} \leq P_{\nu}(L_n = \nu) \leq 1" /> を示せばよい。多項分布で <InlineMath math="P_{\nu}(L_n = \nu')" /> と <InlineMath math="P_{\nu}(L_n = \nu)" /> の比は、<InlineMath math="a! / b! \leq a^{a-b}" /> より <InlineMath math="1" /> 以下である。つまり <InlineMath math="\nu" /> が最も確率の大きい型で、型は <InlineMath math="(n+1)^k" /> 個以下だから、下からの評価を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">型の確率の評価を、小さな場合の計算で確かめます。</p>

            <ContentBox type="example" title="Example 5.5-2 (4回の試行の型)">
                <p><InlineMath math="k = 2" />、<InlineMath math="\mu = (0.5, 0.5)" />、<InlineMath math="n = 4" />、<InlineMath math="\nu = (0.75, 0.25)" /> とする。<InlineMath math="P(L_4 = \nu) = 4/16 = 0.25" /> である。<InlineMath math="H \approx 0.131" /> だから <InlineMath math="e^{-4H} \approx 0.593" /> で、下界はその <InlineMath math="1/25" /> の約 <InlineMath math="0.024" /> である。確かに間に入る。</p>
            </ContentBox>

            <p className="leading-relaxed">型の個数と確率の評価がそろったので、定理はすぐに従います。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (サノフの定理)">
                <p><InlineMath math="\{ L_n \}" /> は、<InlineMath math="\mathcal{M}" /> 上で良いレート関数 <InlineMath math="H(\cdot \mid \mu)" /> の大偏差原理を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H(\cdot \mid \mu)" /> は下半連続で、<InlineMath math="\mathcal{M}" /> はコンパクトだから良いレート関数である。閉集合 <InlineMath math="F" /> では、Lemma 5.5-1 より</p>
                <BlockMath math="P(L_n \in F) \leq (n+1)^k e^{-n \inf_F H}" />
                <p className="mt-2">となり、上界を得る。開集合 <InlineMath math="G" /> と <InlineMath math="H(\nu \mid \mu) < \infty" /> の <InlineMath math="\nu \in G" /> について、台が <InlineMath math="\nu" /> の台に含まれる型 <InlineMath math="\nu_n \to \nu" /> をとる。大きい <InlineMath math="n" /> で <InlineMath math="\nu_n \in G" /> である。下からの評価と、この面の上の <InlineMath math="H" /> の連続性より、下極限は <InlineMath math="-H(\nu \mid \mu)" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>3点集合の確率分布の単体と、相対エントロピーの等高線。</>}>
                <Fig41819 />
            </Figure>

            <p className="leading-relaxed">サノフの定理と縮約原理を組み合わせると、経験分布の連続な関数の大偏差原理がすべて得られます。</p>

            <ContentBox type="corollary" title="Corollary 5.5-1 (有限の値をとる標本平均)">
                <p>関数 <InlineMath math="f : \Sigma \to \mathbb{R}" /> について、<InlineMath math="\displaystyle \frac1n \sum f(X_j)" /> は次のレート関数の大偏差原理を満たす。</p>
                <BlockMath math="J(x) = \inf \Big\{ H(\nu \mid \mu) : \sum_i \nu(i) f(i) = x \Big\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \frac1n \sum f(X_j) = \sum_i L_n(i) f(i)" /> は <InlineMath math="L_n" /> の連続関数である。Theorem 5.5-1 と Theorem 5.2-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系を使うと、平均に条件があるときに最も起こりやすい分布が計算できます。</p>

            <ContentBox type="example" title="Example 5.5-3 (さいころの平均)">
                <p>公平なさいころの目の平均が <InlineMath math="4.5" /> 付近になる場合、<InlineMath math="H" /> を最小にする <InlineMath math="\nu" /> は <InlineMath math="\nu(i)" /> が <InlineMath math="e^{\lambda i}" /> に比例する形である。平均の条件から <InlineMath math="\lambda \approx 0.371" /> で、大きい目ほど多く出る。この分布は、平均を固定してエントロピーを最大にする分布でもある。</p>
            </ContentBox>

            <p className="leading-relaxed">この結果の解釈を補足します。</p>

            <ContentBox type="remark" title="条件つきの極限定理">
                <p>平均が <InlineMath math="x" /> 以上という事象が起きたと知ったとき、経験分布は <InlineMath math="H" /> を最小にする分布の近くに集中します。これはギブスの条件つけ原理と呼ばれます。統計力学で、エネルギーを固定した多粒子系の1粒子の分布が指数型になることと、同じ仕組みです。</p>
            </ContentBox>

            <p className="leading-relaxed">サノフの定理は、平均という1つの数ではなく、分布全体の偏り方の確率を教えます。仮説検定の誤り確率の指数が相対エントロピーになることも、この定理から理解できます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>経験分布は、相対エントロピーをレート関数とする大偏差原理を満たす。</li>
                    <li>型の数は多項式なので、指数の尺度では最も起こりやすい型が支配する。</li>
                    <li>縮約原理により、標本平均の大偏差が再び得られる。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">大偏差は平均の振る舞いを調べました。次の章では、平均ではなく最大値の極限を調べます。</p>
        </section>
    );
}
