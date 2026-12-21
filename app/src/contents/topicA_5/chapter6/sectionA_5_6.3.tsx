import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StatisticalEstimationAndInformation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">統計学の基本的な課題の 1 つは、データから、分布のパラメータを推定することです。たとえば、コインを <InlineMath math="n" /> 回投げて、表の出る確率 <InlineMath math="p" /> を推定します。このとき、どんなに工夫しても、<InlineMath math="n" /> が有限である限り、推定には誤差が避けられません。それでは、誤差は、どこまで小さくできるのでしょうか。</p>

            <p className="leading-relaxed">この節では、情報量の考えが、この問いに、2 通りの答えを与えることを見ます。1 つ目は、前の節のフィッシャー情報量による、不偏推定量の分散の下界（クラメール＝ラオの不等式）です。2 つ目は、ファノの不等式による、あらゆる推定量に当てはまる下界（ミニマックス下界）です。この節でも、対数は自然対数とし、データは有限集合の値をとるとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クラメール＝ラオの不等式</h2>

            <ContentBox type="definition" title="Definition 6.3-1 (推定量とフィッシャー情報量)">
                <p>実数のパラメータ <InlineMath math="\theta" />（開区間 <InlineMath math="\Theta" /> を動く）をもつ有限集合上の分布の族 <InlineMath math="\{p_\theta\}" />（<InlineMath math="p_\theta(x) > 0" />、<InlineMath math="\theta" /> について何回でも微分できる）から、独立同分布の標本 <InlineMath math="X_1, \ldots, X_n \sim p_\theta" /> が得られるとする。</p>
                <p className="mt-2">(1) 標本の関数 <InlineMath math="\hat{\theta} = \hat{\theta}(X_1, \ldots, X_n)" /> を、<InlineMath math="\theta" /> の<b>推定量</b>（estimator）という。すべての <InlineMath math="\theta \in \Theta" /> で <InlineMath math="E_\theta[\hat{\theta}] = \theta" /> を満たす推定量を、<b>不偏推定量</b>（unbiased estimator）という。</p>
                <p className="mt-2">(2) 1 つの標本のスコア関数を <InlineMath math="s(x; \theta) = \dfrac{\partial}{\partial \theta} \ln p_\theta(x)" /> とし、スカラーのフィッシャー情報量を次で定める（相互情報量 <InlineMath math="I(X; Y)" /> と区別して、<InlineMath math="\mathcal{I}" /> と書く）。</p>
                <BlockMath math="\mathcal{I}(\theta) = E_\theta\bigl[ s(X; \theta)^2 \bigr]" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (ベルヌーイ分布の標本平均)">
                <p>ベルヌーイ分布 <InlineMath math="p_p" /> では、Example 6.2-1 より <InlineMath math="\mathcal{I}(p) = \dfrac{1}{p(1 - p)}" /> である。標本平均 <InlineMath math="\displaystyle \hat{p} = \frac{1}{n} \sum_i X_i" /> は、<InlineMath math="E_p[\hat{p}] = p" /> なので、不偏推定量である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、どんな不偏推定量でも、その分散が、<InlineMath math="1/(n \mathcal{I}(\theta))" /> より小さくはなれないことを述べます。フィッシャー情報量が大きいほど、パラメータについて、データが多くの情報をもち、精度の良い推定ができる、という意味です。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (クラメール＝ラオの不等式)">
                <p>Definition 6.3-1 の設定で、<InlineMath math="\hat{\theta}" /> が不偏推定量ならば、すべての <InlineMath math="\theta" /> について、次が成り立つ。</p>
                <BlockMath math="\mathrm{Var}_\theta(\hat{\theta}) \ge \frac{1}{n\, \mathcal{I}(\theta)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>標本全体のスコア関数を <InlineMath math="\displaystyle S(x^n; \theta) = \dfrac{\partial}{\partial \theta} \ln p_\theta(x^n) = \sum_{i=1}^{n} s(x_i; \theta)" /> とおく。各 <InlineMath math="s(X_i; \theta)" /> は、平均 0、分散 <InlineMath math="\mathcal{I}(\theta)" /> で互いに独立なので、<InlineMath math="E_\theta[S] = 0" />、<InlineMath math="\mathrm{Var}_\theta(S) = n \mathcal{I}(\theta)" /> である。</p>
                <p className="mt-2">不偏性の式 <InlineMath math="\displaystyle \sum_{x^n} \hat{\theta}(x^n)\, p_\theta(x^n) = \theta" /> を <InlineMath math="\theta" /> で微分する。有限和なので、微分を和の中に入れて、<InlineMath math="\partial_\theta p_\theta = p_\theta \cdot S" /> を使うと、次を得る。</p>
                <BlockMath math="\sum_{x^n} \hat{\theta}(x^n)\, p_\theta(x^n)\, S(x^n; \theta) = E_\theta[\hat{\theta}\, S] = 1" />
                <p><InlineMath math="E_\theta[S] = 0" /> なので、<InlineMath math="\mathrm{Cov}_\theta(\hat{\theta}, S) = E_\theta[\hat{\theta} S] - E_\theta[\hat{\theta}]\, E_\theta[S] = 1" /> である。コーシー＝シュワルツの不等式（3-7 確率論I の Theorem 3.3-1）より、次が成り立つ。</p>
                <BlockMath math="1 = \mathrm{Cov}_\theta(\hat{\theta}, S)^2 \le \mathrm{Var}_\theta(\hat{\theta})\, \mathrm{Var}_\theta(S) = \mathrm{Var}_\theta(\hat{\theta})\, n\, \mathcal{I}(\theta)" />
                <p>これを <InlineMath math="\mathrm{Var}_\theta(\hat{\theta})" /> について解けば、求める不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">この不等式の等号が成り立つ例を見ます。</p>

            <ContentBox type="example" title="Example 6.3-2 (ベルヌーイ分布の標本平均が下界を達成する)">
                <p>ベルヌーイ分布の標本平均 <InlineMath math="\hat{p}" /> の分散は、<InlineMath math="\mathrm{Var}(\hat{p}) = p(1 - p)/n" /> である。これは、Theorem 6.3-1 の下界 <InlineMath math="1/(n \mathcal{I}(p)) = p(1 - p)/n" /> と等しい。<InlineMath math="p = 0.3" />、<InlineMath math="n = 10" /> では、次のとおりである。</p>
                <BlockMath math="\mathrm{Var}(\hat{p}) = \frac{0.3 \times 0.7}{10} = 0.021" />
                <p>すなわち、標本平均は、不偏推定量の中で最も分散が小さい（最良不偏推定量）。これより分散の小さい不偏推定量は存在しない。</p>
            </ContentBox>

            <p className="leading-relaxed">データを、標本そのものではなく、その要約（統計量）に直すと、情報が失われる可能性があります。フィッシャー情報量も、統計量をとると、増えることはありません。これは、データ処理不等式（Theorem 1.3-2）の、フィッシャー情報量版にあたります。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (統計量とフィッシャー情報量)">
                <p>標本 <InlineMath math="X" />（分布 <InlineMath math="p_\theta" />）の統計量 <InlineMath math="T = T(X)" />（<InlineMath math="X" /> の関数）の分布を <InlineMath math="\displaystyle q_\theta(t) = \sum_{x: T(x) = t} p_\theta(x)" /> とし、そのフィッシャー情報量を <InlineMath math="\mathcal{I}_T(\theta)" />、<InlineMath math="X" /> のフィッシャー情報量を <InlineMath math="\mathcal{I}_X(\theta)" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="\mathcal{I}_T(\theta) \le \mathcal{I}_X(\theta)" />
                <p>等号は、スコア関数 <InlineMath math="s(X; \theta)" /> が <InlineMath math="T" /> の関数であるとき（特に、<InlineMath math="T" /> が十分統計量のとき）に成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> のスコア関数は、<InlineMath math="\displaystyle \partial_\theta \ln q_\theta(t) = \dfrac{\sum_{x: T(x) = t} \partial_\theta p_\theta(x)}{q_\theta(t)} = \dfrac{\sum_{x: T(x) = t} p_\theta(x)\, s(x; \theta)}{q_\theta(t)} = E_\theta[s(X; \theta) \mid T = t]" /> である。したがって、<InlineMath math="\mathcal{I}_T(\theta) = E_\theta\bigl[ \bigl( E_\theta[s \mid T] \bigr)^2 \bigr]" /> である。</p>
                <p className="mt-2">各 <InlineMath math="t" /> で、<InlineMath math="T = t" /> のもとでの分散は 0 以上なので、<InlineMath math="E_\theta[s^2 \mid T = t] - \bigl( E_\theta[s \mid T = t] \bigr)^2 \ge 0" /> である。これを <InlineMath math="t" /> の分布について平均すると、<InlineMath math="\mathcal{I}_X(\theta) = E_\theta[s^2] \ge E_\theta\bigl[ \bigl( E_\theta[s \mid T] \bigr)^2 \bigr] = \mathcal{I}_T(\theta)" /> を得る。等号は、条件付き分散が（平均して）0、すなわち <InlineMath math="s" /> が <InlineMath math="T" /> で決まるときである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">統計量をとっても情報量が減らない例を見ます。</p>

            <ContentBox type="example" title="Example 6.3-3 (コイン投げ 3 回の表の回数)">
                <p>確率 <InlineMath math="p" /> で表の出るコインを 3 回投げた結果 <InlineMath math="X = (X_1, X_2, X_3)" /> のフィッシャー情報量は、<InlineMath math="\mathcal{I}_X = 3/(p(1 - p))" /> である。表の回数 <InlineMath math="T = X_1 + X_2 + X_3" /> は <InlineMath math="\mathrm{Bin}(3, p)" /> に従い、そのスコア関数は <InlineMath math="\dfrac{t}{p} - \dfrac{3 - t}{1 - p} = \dfrac{t - 3p}{p(1 - p)}" /> である。分散は <InlineMath math="3p(1 - p)" /> なので、次のとおりである。</p>
                <BlockMath math="\mathcal{I}_T = \frac{3p(1 - p)}{p^2 (1 - p)^2} = \frac{3}{p(1 - p)} = \mathcal{I}_X" />
                <p>表の回数 <InlineMath math="T" /> は、<InlineMath math="p" /> についての十分統計量で、並び方の情報を捨てても、フィッシャー情報量は失われない。たとえば <InlineMath math="p = 0.3" /> なら、どちらも <InlineMath math="3/0.21 \approx 14.3" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ミニマックス下界</h2>

            <p className="leading-relaxed">クラメール＝ラオの不等式は、不偏推定量にしか使えません。不偏でない推定量には、偏りを許す代わりに、分散を大きく減らせるものがあり、そのような推定量には、この下界が当てはまりません。そこで、推定量の種類によらない下界を求めるために、「最悪の母数での誤差」という見方をします。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (ミニマックスリスク)">
                <p>分布の族 <InlineMath math="\{P_\theta : \theta \in \Theta\}" /> と、推定量 <InlineMath math="\hat{\theta}" /> について、<InlineMath math="\theta" /> が <InlineMath math="\Theta" /> のどこにあっても通用する、最悪の場合の誤差（二乗誤差の期待値）を考える。<b>ミニマックスリスク</b>（minimax risk）を、すべての推定量にわたる、その最小値として定める。</p>
                <BlockMath math="R^* = \inf_{\hat{\theta}} \ \sup_{\theta \in \Theta} E_\theta\bigl[ \| \hat{\theta} - \theta \|^2 \bigr]" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-4 (正規分布の平均の推定)">
                <p>分散 <InlineMath math="\sigma^2" /> が既知の正規分布 <InlineMath math="N(\theta, \sigma^2)" /> から、<InlineMath math="n" /> 個の標本をとり、平均 <InlineMath math="\theta \in \mathbb{R}" /> を推定する。標本平均 <InlineMath math="\bar{X}" /> は、<InlineMath math="N(\theta, \sigma^2/n)" /> に従うので、二乗誤差の期待値は、<InlineMath math="\theta" /> によらず <InlineMath math="\sigma^2/n" /> である。したがって <InlineMath math="R^* \le \sigma^2/n" /> で、たとえば <InlineMath math="\sigma = 1" />、<InlineMath math="n = 25" /> なら <InlineMath math="0.04" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ミニマックスリスクの下界を示す、1 つの方法が、<b>ファノ法</b>です。推定の問題を、有限個の候補から 1 つを当てる問題（仮説検定）に帰着させ、ファノの不等式で、誤りの確率を下から評価します。そのとき、候補の分布が互いに区別しにくい（KL ダイバージェンスが小さい）ほど、当てるのが難しくなります。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ファノ法による下界)">
                <p><InlineMath math="M \ge 2" /> 個の分布 <InlineMath math="P_1, \ldots, P_M" /> について、番号 <InlineMath math="V" /> を <InlineMath math="\{1, \ldots, M\}" /> から一様に選び、データ <InlineMath math="X" /> を <InlineMath math="P_V" /> から生成する。<InlineMath math="X" /> の任意の関数 <InlineMath math="\hat{V}" /> について、誤りの確率は次を満たす。</p>
                <BlockMath math="P(\hat{V} \ne V) \ge 1 - \frac{\max_{i, j} D(P_i \,\|\, P_j) + \ln 2}{\ln M}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ファノの不等式（Theorem 1.3-3 の簡易形、自然対数で書いたもの）より、<InlineMath math="H(V \mid \hat{V}) \le \ln 2 + P(\hat{V} \ne V) \ln M" /> である。<InlineMath math="V \to X \to \hat{V}" /> はマルコフ連鎖なので、データ処理不等式（Theorem 1.3-2）より <InlineMath math="I(V; \hat{V}) \le I(V; X)" /> であり、次を得る。</p>
                <BlockMath math="\ln M = H(V) = H(V \mid \hat{V}) + I(V; \hat{V}) \le \ln 2 + P(\hat{V} \ne V) \ln M + I(V; X)" />
                <p>次に、<InlineMath math="I(V; X)" /> を上から評価する。<InlineMath math="\displaystyle \bar{P} = \frac{1}{M} \sum_j P_j" /> とすると、<InlineMath math="\displaystyle I(V; X) = \frac{1}{M} \sum_i D(P_i \,\|\, \bar{P})" /> である。KL ダイバージェンスは、第 2 引数について凸（Proposition 1.2-1）なので、<InlineMath math="\displaystyle D(P_i \,\|\, \bar{P}) \le \frac{1}{M} \sum_j D(P_i \,\|\, P_j) \le \max_{i, j} D(P_i \,\|\, P_j)" /> である。よって <InlineMath math="\displaystyle I(V; X) \le \max_{i, j} D(P_i \,\|\, P_j)" /> で、これを上の不等式に代入して整理すると、求める下界を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">ファノ法を、立方体の頂点を当てる問題に使います。</p>

            <ContentBox type="example" title="Example 6.3-5 (立方体の頂点を当てる)">
                <p><InlineMath math="d" /> 次元の立方体の頂点 <InlineMath math="\theta \in \{-a, +a\}^d" />（<InlineMath math="M = 2^d" /> 個）の 1 つを平均とする正規分布 <InlineMath math="N(\theta, I_d)" /> から、<InlineMath math="n" /> 個の標本をとる。2 つの頂点 <InlineMath math="\theta, \theta'" /> について、データ全体の KL ダイバージェンスは <InlineMath math="n \|\theta - \theta'\|^2/2" /> で、<InlineMath math="\|\theta - \theta'\|^2 \le 4a^2 d" /> なので、<InlineMath math="\max D \le 2 n d a^2" /> である。Theorem 6.3-2 により、頂点を当てる誤りの確率は、次の下界をもつ。</p>
                <BlockMath math="P(\hat{V} \ne V) \ge 1 - \frac{2nda^2 + \ln 2}{d \ln 2} = 1 - \frac{2na^2}{\ln 2} - \frac{1}{d}" />
                <p><InlineMath math="a = 0.1" />、<InlineMath math="n = 17" />、<InlineMath math="d = 100" /> なら、<InlineMath math="2na^2/\ln 2 \approx 0.491" /> で、下界は <InlineMath math="1 - 0.491 - 0.01 \approx 0.499" /> である。すなわち、標本が 17 個しかなければ、どんな方法でも、頂点を当てる確率は半分を超えない。また、推定値 <InlineMath math="\hat{\theta}" /> と真の頂点の距離が <InlineMath math="a" /> 未満なら、最も近い頂点が真の頂点になるので、<InlineMath math="\|\hat{\theta} - \theta\| \ge a" /> となる確率は <InlineMath math="0.499" /> 以上で、<InlineMath math="E\|\hat{\theta} - \theta\|^2 \ge 0.499\, a^2" /> である。</p>
            </ContentBox>


            <p className="leading-relaxed">2 つの下界の違いについて、補足します。</p>

            <ContentBox type="remark" title="クラメール＝ラオの不等式とミニマックス下界の違い">
                <p>クラメール＝ラオの不等式は、不偏推定量に限った不等式で、下界 <InlineMath math="1/(n \mathcal{I}(\theta))" /> は、個々のパラメータの値ごとに決まります。標本平均のように、それを達成する推定量があれば、最も良い不偏推定量がわかります。一方、ミニマックス下界は、不偏でない推定量も含めたすべての推定量に当てはまり、最悪の母数での性能を測ります。ただし、ファノ法で得られる下界は、定数倍を除いた形のものが普通で、Example 6.3-5 のように、必要な標本数のおおよその大きさ（パラメータの次元 <InlineMath math="d" /> と誤差の大きさ <InlineMath math="a" /> に対する依存）を教えてくれます。高次元の統計では、この下界が、標本数の限界を知るための標準的な道具です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、フィッシャー情報量が、不偏推定量の分散の下界を与えること、また、ファノの不等式から、すべての推定量に当てはまる下界が得られることを示しました。最後の節では、古典的な情報理論の概念が、量子力学の世界で、どう拡張されるかを見ます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>不偏推定量の分散は <InlineMath math="1/(n \mathcal{I}(\theta))" /> 以上（クラメール＝ラオの不等式）。ベルヌーイ分布の標本平均が等号を達成する（Theorem 6.3-1、Example 6.3-2）。</li>
                    <li>統計量をとるとフィッシャー情報量は減る（十分統計量では減らない）（Proposition 6.3-1）。</li>
                    <li>ファノ法：<InlineMath math="M" /> 個の候補を当てる誤りの確率は <InlineMath math="1 - (\max D + \ln 2)/\ln M" /> 以上で、あらゆる推定量に使える（Theorem 6.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
