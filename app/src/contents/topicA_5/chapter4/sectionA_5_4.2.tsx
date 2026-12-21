import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function RateDistortionTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で定めた率・歪関数 <InlineMath math="R(D)" /> は、相互情報量の最小値として、いわば「定義上」の量でした。この節では、それが、平均の歪みを <InlineMath math="D" /> 以下に抑える符号の、実際の最小の率に等しいことを示します。通信路符号化定理と同じく、2 つの主張からなります。<InlineMath math="R > R(D)" /> の率なら、歪み <InlineMath math="D" /> 程度の符号がある。どんな符号でも、率は <InlineMath math="R(D)" /> 以上である。</p>

            <p className="leading-relaxed">達成可能性の証明には、通信路符号化定理と対になる、ランダム符号化の議論を使います。通信路では、符号語を「区別する」ことが目的でしたが、ここでは、情報源の系列を、符号語で「覆う」ことが目的です。そのための準備として、結合典型性に、歪みの条件を加えた集合を定めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">歪み典型性と達成可能性</h2>

            <ContentBox type="definition" title="Definition 4.2-1 (歪み典型集合)">
                <p>組 <InlineMath math="(X, \hat{X}) \sim p(x, \hat{x})" /> と歪み尺度 <InlineMath math="d" /> に対して、<InlineMath math="\varepsilon > 0" /> のとき、<InlineMath math="(x^n, \hat{x}^n)" /> が結合典型集合 <InlineMath math="A_\varepsilon^{(n)}(X, \hat{X})" />（Definition 3.3-1）に属し、さらに次を満たすような組の全体を、<b>歪み典型集合</b>といい、<InlineMath math="A_{d, \varepsilon}^{(n)}" /> と書く。</p>
                <BlockMath math="\bigl| d(x^n, \hat{x}^n) - E[d(X, \hat{X})] \bigr| \le \varepsilon" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (ベルヌーイ情報源の歪み典型な対)">
                <p><InlineMath math="p = 1/2" />、<InlineMath math="D = 0.11" /> のテスト通信路（Theorem 4.1-1 の証明の <InlineMath math="X = \hat{X} \oplus Z" />、<InlineMath math="Z \sim \mathrm{Bernoulli}(0.11)" />）を考える。このとき <InlineMath math="E[d(X, \hat{X})] = 0.11" /> なので、<InlineMath math="n = 100" />、<InlineMath math="\varepsilon = 0.05" /> の歪み典型な対は、ハミング距離が <InlineMath math="100 \times (0.11 \pm 0.05) = 6, \ldots, 16" /> の対（かつ結合典型）である。送った系列と、復元の系列とが、およそ <InlineMath math="11" /> 個所で異なる対が典型で、それより大きくずれた対は、まれにしか起こらない。</p>
            </ContentBox>

            <p className="leading-relaxed">次の補題は、符号語 <InlineMath math="\hat{x}^n" /> を、<InlineMath math="p(\hat{x}^n)" /> に従ってでたらめに選んだとき、与えられた典型な <InlineMath math="x^n" /> と歪み典型になる確率が、<InlineMath math="2^{-nI(X; \hat{X})}" /> 程度であることを述べます。1 つの符号語が <InlineMath math="x^n" /> を覆う確率が、これだけあるので、符号語を <InlineMath math="2^{nR}" />（<InlineMath math="R > I(X; \hat{X})" />）個用意すれば、ほぼ確実に、どれかが <InlineMath math="x^n" /> を覆います。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (被覆補題)">
                <p><InlineMath math="p(x, \hat{x})" /> を固定し、<InlineMath math="x^n" /> を、1 つの系列とする。<InlineMath math="\hat{X}^n" /> が <InlineMath math="\displaystyle p(\hat{x}^n) = \prod_i p(\hat{x}_i)" /> に従うとき、次が成り立つ。</p>
                <BlockMath math="P\bigl( (x^n, \hat{X}^n) \in A_{d, \varepsilon}^{(n)} \bigr) \ge 2^{-n(I(X; \hat{X}) + 3\varepsilon)}\, \pi(x^n)" />
                <p>ここで <InlineMath math="\pi(x^n) = P\bigl( (x^n, \tilde{X}^n) \in A_{d, \varepsilon}^{(n)} \bigr)" /> は、<InlineMath math="\tilde{X}^n" /> が条件付き分布 <InlineMath math="\displaystyle p(\hat{x}^n \mid x^n) = \prod_i p(\hat{x}_i \mid x_i)" /> に従うときの確率である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x^n, \hat{x}^n) \in A_{d, \varepsilon}^{(n)}" /> なら、結合典型性の 3 つの条件から、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \frac{p(\hat{x}^n)}{p(\hat{x}^n \mid x^n)} &= \frac{p(\hat{x}^n)\, p(x^n)}{p(x^n, \hat{x}^n)} \\ &\ge \frac{2^{-n(H(\hat{X}) + \varepsilon)}\, 2^{-n(H(X) + \varepsilon)}}{2^{-n(H(X, \hat{X}) - \varepsilon)}} \\ &= 2^{-n(I(X; \hat{X}) + 3\varepsilon)} \end{aligned}" />
                <p>したがって、歪み典型な <InlineMath math="\hat{x}^n" /> の全体についての和をとると、次を得る。</p>
                <BlockMath math="\begin{aligned} \sum_{\hat{x}^n:\, (x^n, \hat{x}^n) \in A} p(\hat{x}^n) &\ge 2^{-n(I(X; \hat{X}) + 3\varepsilon)} \\ &\quad \cdot \sum_{\hat{x}^n:\, (x^n, \hat{x}^n) \in A} p(\hat{x}^n \mid x^n) \\ &= 2^{-n(I(X; \hat{X}) + 3\varepsilon)}\, \pi(x^n) \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 4.2-1 の <InlineMath math="\pi(x^n)" /> は、ほとんどの <InlineMath math="x^n" /> で 1 に近い値です。実際、<InlineMath math="X^n" /> をランダムに選ぶと、<InlineMath math="E[\pi(X^n)] = P\bigl( (X^n, \hat{X}^n) \in A_{d, \varepsilon}^{(n)} \bigr) \to 1" />（Theorem 3.3-1 (1) と、歪みについての弱大数の法則）です。これを使って、達成可能性を示します。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (率・歪定理：達成可能性)">
                <p>独立同分布の情報源 <InlineMath math="X^n" /> と歪み尺度 <InlineMath math="d" />（最大値 <InlineMath math="d_{\max} < \infty" />）について、<InlineMath math="R > R(D)" /> とする。任意の <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="n" /> が十分大きいとき、符号語が <InlineMath math="M = \lceil 2^{nR} \rceil" /> 個以下で、平均の歪みが次を満たす符号が存在する。</p>
                <BlockMath math="E\bigl[ d(X^n, \hat{X}^n) \bigr] \le D + \varepsilon" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R(D)" /> を達成する条件付き分布 <InlineMath math="p(\hat{x} \mid x)" />（<InlineMath math="E[d] \le D" />、<InlineMath math="I(X; \hat{X}) = R(D)" />）をとり、<InlineMath math="\displaystyle p(\hat{x}) = \sum_x p(x) p(\hat{x} \mid x)" /> とする。<InlineMath math="R(D) + 3\varepsilon' < R" /> となる <InlineMath math="\varepsilon' \le \varepsilon" /> をとって、歪み典型集合は <InlineMath math="\varepsilon'" /> で作る。</p>
                <p className="mt-2"><b>符号帳</b>：符号語 <InlineMath math="\hat{x}^n(1), \ldots, \hat{x}^n(M)" /> を、<InlineMath math="p(\hat{x}^n)" /> に従って、互いに独立に選ぶ。</p>
                <p className="mt-2"><b>符号化</b>：<InlineMath math="(x^n, \hat{x}^n(i)) \in A_{d, \varepsilon'}^{(n)}" /> となる最小の <InlineMath math="i" /> を選ぶ。そのような <InlineMath math="i" /> がなければ、<InlineMath math="i = 1" /> とする。</p>
                <p className="mt-2"><b>歪みの評価</b>：そのような <InlineMath math="i" /> が見つかれば、<InlineMath math="d(x^n, \hat{x}^n(i)) \le E[d(X, \hat{X})] + \varepsilon' \le D + \varepsilon" /> である。見つからない場合の歪みは、<InlineMath math="d_{\max}" /> 以下である。よって、符号帳と <InlineMath math="X^n" /> について平均した歪みは、次で押さえられる。</p>
                <BlockMath math="E\bigl[ d(X^n, \hat{X}^n) \bigr] \le D + \varepsilon + d_{\max}\, P(\text{見つからない})" />
                <p>見つからない確率を評価する。<InlineMath math="x^n" /> を、典型（<InlineMath math="x^n \in A_{\varepsilon'}^{(n)}(X)" />）かつ <InlineMath math="\pi(x^n) \ge 1/2" /> を満たす系列とする。符号語の 1 つが歪み典型になる確率 <InlineMath math="P_{x^n}" /> は、Lemma 4.2-1 より <InlineMath math="P_{x^n} \ge \frac{1}{2} \cdot 2^{-n(R(D) + 3\varepsilon')}" /> で、符号語は独立なので、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} P(\text{見つからない} \mid x^n) &= (1 - P_{x^n})^M \le \exp(-M P_{x^n}) \\ &\le \exp\!\left( -\frac{1}{2}\, 2^{n(R - R(D) - 3\varepsilon')} \right) \end{aligned}" />
                <p>ここで <InlineMath math="1 - t \le e^{-t}" /> を使った。<InlineMath math="R - R(D) - 3\varepsilon' > 0" /> なので、右辺は <InlineMath math="n \to \infty" /> で、二重指数的に 0 に収束する。残りの <InlineMath math="x^n" />（典型でないか、<InlineMath math="\pi(x^n) < 1/2" />）の確率は、<InlineMath math="P(X^n \notin A) + P(\pi(X^n) < 1/2) \le \delta_n + 2\delta_n" />（<InlineMath math="\delta_n = 1 - E[\pi(X^n)] \to 0" />、後者はマルコフの不等式）で、0 に収束する。したがって、<InlineMath math="P(\text{見つからない}) \to 0" /> で、<InlineMath math="n" /> が十分大きいとき、平均の歪みは <InlineMath math="D + 2\varepsilon" /> 以下になる。符号帳についての平均が <InlineMath math="D + 2\varepsilon" /> 以下なので、そのような符号帳が少なくとも 1 つある。<InlineMath math="\varepsilon" /> は任意なので、定理を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">達成可能性の証明の考え方を、符号語の個数の例で見ます。</p>

            <ContentBox type="example" title="Example 4.2-2 (符号語の個数と被覆)">
                <p><InlineMath math="p = 1/2" />、<InlineMath math="D = 0.11" /> で、率 <InlineMath math="R = 0.55 > R(D) \approx 0.5" /> とし、<InlineMath math="n = 100" /> とする。符号語は <InlineMath math="2^{0.55 \times 100} = 2^{55}" /> 個である。1 つの符号語から、歪み <InlineMath math="0.11" /> 以内（ハミング距離が約 11 以内）にある系列の個数は、約 <InlineMath math="2^{n h(0.11)} = 2^{50}" /> である。したがって、符号語全体で覆える系列は約 <InlineMath math="2^{55} \cdot 2^{50} = 2^{105}" /> 個で、全体の系列 <InlineMath math="2^{100}" /> 個より多い。重なりがあっても、ほとんどの系列を覆える。率が <InlineMath math="0.5" /> を下回ると、<InlineMath math="2^{50} \cdot 2^{50} = 2^{100}" /> で、全体を覆えなくなる。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>Example 4.2-2 の被覆。全体の系列 <InlineMath math="2^{100}" /> 個を、符号語 <InlineMath math="2^{55}" /> 個の、半径が約 11 のハミング球（それぞれ約 <InlineMath math="2^{50}" /> 個の系列を含む）で覆う。</>}>
                <Fig4_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆定理</h2>

            <p className="leading-relaxed">逆定理は、どんな符号でも、歪みを <InlineMath math="D" /> 以下に抑えるには、率が <InlineMath math="R(D)" /> 以上必要であることを述べます。証明では、符号語の個数が <InlineMath math="2^{nR}" /> 以下であることから、符号語の情報量を上から押さえ、さらにデータ処理不等式で、情報源との相互情報量に結びつけます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (率・歪定理：逆定理)">
                <p>独立同分布の情報源 <InlineMath math="X^n" /> について、符号語が <InlineMath math="M \le 2^{nR}" /> 個で、符号化が <InlineMath math="X^n \mapsto \hat{X}^n" />（<InlineMath math="\hat{X}^n" /> は <InlineMath math="M" /> 個の値のどれか）である符号の平均の歪みが <InlineMath math="E[d(X^n, \hat{X}^n)] \le D" /> ならば、次が成り立つ。</p>
                <BlockMath math="R \ge R(D)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{X}^n" /> のとりうる値が <InlineMath math="M" /> 個以下なので、<InlineMath math="nR \ge \log M \ge H(\hat{X}^n) \ge I(X^n; \hat{X}^n)" /> である。次に、<InlineMath math="X_i" /> が独立なので、連鎖律（Theorem 1.1-1）と、条件付けでエントロピーが増えないこと（Corollary 1.2-1）より、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} I(X^n; \hat{X}^n) &= H(X^n) - H(X^n \mid \hat{X}^n) \\ &= \sum_{i=1}^{n} H(X_i) - \sum_{i=1}^{n} H(X_i \mid X^{i-1}, \hat{X}^n) \\ &\ge \sum_{i=1}^{n} \bigl( H(X_i) - H(X_i \mid \hat{X}_i) \bigr) = \sum_{i=1}^{n} I(X_i; \hat{X}_i) \end{aligned}" />
                <p>各 <InlineMath math="i" /> の平均歪みを <InlineMath math="D_i = E[d(X_i, \hat{X}_i)]" /> とすると、<InlineMath math="I(X_i; \hat{X}_i) \ge R(D_i)" /> である。<InlineMath math="R" /> の凸性（Proposition 4.1-1）から、<InlineMath math="n" /> 個の値についてのイェンセンの不等式（凸関数の定義を、帰納法で <InlineMath math="n" /> 個に拡張したもの）が成り立つので、次のとおりである。</p>
                <BlockMath math="\sum_{i=1}^{n} R(D_i) \ge n\, R\!\left( \frac{1}{n} \sum_{i=1}^{n} D_i \right) \ge n\, R(D)" />
                <p>最後の不等式は、<InlineMath math="\displaystyle \frac{1}{n} \sum_i D_i = E[d(X^n, \hat{X}^n)] \le D" /> と、<InlineMath math="R" /> が非増加であることによる。以上をつなげると、<InlineMath math="nR \ge n R(D)" /> で、<InlineMath math="R \ge R(D)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">逆定理の内容を、ビット列の圧縮の例で見ます。</p>

            <ContentBox type="example" title="Example 4.2-3 (長さ 100 のビット列の圧縮)">
                <p><InlineMath math="p = 1/2" /> の 100 ビットの列を、ビット誤り率の平均が <InlineMath math="0.11" /> 以下になるように圧縮する。Theorem 4.2-2 により、符号語の個数 <InlineMath math="M" /> は <InlineMath math="\log M \ge 100 \times R(0.11) \approx 49.97" />、すなわち <InlineMath math="M \ge 2^{49.97}" /> でなければならない。符号語の番号を表すのに、少なくとも 50 ビットが必要で、率 <InlineMath math="0.5" /> を下回れない。この限界は、Theorem 4.2-1 により、<InlineMath math="n" /> を大きくすれば、いくらでも近づける。</p>
            </ContentBox>


            <p className="leading-relaxed">ここまでの結果から言える、非可逆圧縮の限界について、補足します。</p>

            <ContentBox type="remark" title="非可逆圧縮の限界">
                <p>Theorem 4.2-1 と Theorem 4.2-2 により、<InlineMath math="R(D)" /> は、歪み <InlineMath math="D" /> を許したときの、圧縮の率の、最大限の限界を与えます。JPEG（画像）や MP3（音声）のような非可逆圧縮は、人間が気づきにくい成分を捨てて、歪みを許すことで、大きな圧縮率を得ています。実際の方式の性能は、この限界に、どこまで近づいているかで評価できます。ただし、実際の画像や音声は、独立同分布の情報源ではなく、またその「歪み」も、二乗誤差のような単純な尺度では測れません。この節の理論は、そのような場合に、一般化して使われる、出発点にあたります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、率・歪関数が、歪み <InlineMath math="D" /> を達成できる最小の率であることを、ランダム符号化と逆定理で示しました。次の節では、ガウス情報源の二乗誤差歪みで、率・歪関数を計算します。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>被覆補題：典型な <InlineMath math="x^n" /> を、独立に選んだ符号語が歪み典型に覆う確率は、<InlineMath math="2^{-n(I(X; \hat{X}) + 3\varepsilon)}" /> 程度（Lemma 4.2-1）。</li>
                    <li>達成可能性：<InlineMath math="R > R(D)" /> なら、平均歪みが <InlineMath math="D + \varepsilon" /> 以下の符号がある（Theorem 4.2-1）。</li>
                    <li>逆定理：平均歪みが <InlineMath math="D" /> 以下の符号の率は <InlineMath math="R(D)" /> 以上で、<InlineMath math="R(D)" /> の凸性を使う（Theorem 4.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
