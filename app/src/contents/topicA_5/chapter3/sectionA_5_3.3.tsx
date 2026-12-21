import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function ChannelCodingTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この節では、情報理論の最も重要な定理の 1 つである、<b>通信路符号化定理</b>を証明します。主張は、2 つの部分からなります。率が通信路容量 <InlineMath math="C" /> より小さければ、誤り確率をいくらでも小さくできる符号がある（順定理）。率が <InlineMath math="C" /> より大きければ、誤り確率を 0 に近づけることはできない（逆定理）。つまり、容量は、誤りなく送れる率の、ちょうどの境目です。</p>

            <p className="leading-relaxed">順定理の証明には、符号を 1 つずつ設計するのではなく、符号語をランダムに選んで、その誤り確率の平均を調べる、という巧みな方法を使います。復号には、第 2 章の典型性を、入力と出力の組へ拡張した結合典型性を使います。逆定理の証明には、第 1 章のファノの不等式とデータ処理不等式を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">結合典型性</h2>

            <p className="leading-relaxed">第 2 章では、1 つの情報源の系列が、エントロピーに応じた確率をもつ「典型的な」系列に、ほとんど集中することを見ました。通信路では、入力の系列 <InlineMath math="x^n" /> と出力の系列 <InlineMath math="y^n" /> の組が、典型的かどうかを考えます。受け手は、受け取った <InlineMath math="y^n" /> と「結合典型」になる符号語を探して、メッセージを推定します。以下、<InlineMath math="(X_i, Y_i)" /> は独立同分布で、確率質量関数 <InlineMath math="p(x, y)" /> をもつとし、<InlineMath math="\displaystyle p(x^n, y^n) = \prod_i p(x_i, y_i)" /> と書きます。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (結合典型集合)">
                <p><InlineMath math="\varepsilon > 0" /> に対して、次の 3 つをすべて満たす組 <InlineMath math="(x^n, y^n)" /> の全体を、<b>結合典型集合</b>（jointly typical set）といい、<InlineMath math="A_\varepsilon^{(n)}(X, Y)" /> と書く。</p>
                <BlockMath math="\begin{aligned} \left| -\tfrac{1}{n} \log p(x^n) - H(X) \right| &\le \varepsilon \\ \left| -\tfrac{1}{n} \log p(y^n) - H(Y) \right| &\le \varepsilon \\ \left| -\tfrac{1}{n} \log p(x^n, y^n) - H(X, Y) \right| &\le \varepsilon \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (BSC(0.1) での結合典型な対)">
                <p><InlineMath math="\mathrm{BSC}(0.1)" /> に一様な入力を入れる。<InlineMath math="x^n" /> と <InlineMath math="y^n" /> のハミング距離を <InlineMath math="d" /> とすると、<InlineMath math="p(x^n, y^n) = 2^{-n} \cdot 0.9^{n - d} \cdot 0.1^d" /> なので、次が成り立つ。</p>
                <BlockMath math="-\frac{1}{n} \log p(x^n, y^n) = 1 + 0.152 \Bigl(1 - \frac{d}{n}\Bigr) + 3.322 \cdot \frac{d}{n}" />
                <p>一方、<InlineMath math="H(X, Y) = 1 + h(0.1) \approx 1.469" /> である。<InlineMath math="x^n" /> と <InlineMath math="y^n" /> の周辺の条件は、一様分布なので、どの系列でも満たされる。よって、結合典型であることは、<InlineMath math="|3.17\, d/n - 0.317| \le \varepsilon" /> と同値で、すなわち <InlineMath math="d/n" /> が <InlineMath math="0.1" /> から <InlineMath math="\varepsilon / 3.17" /> 以内にあることである。<InlineMath math="n = 100" />、<InlineMath math="\varepsilon = 0.1" /> なら、<InlineMath math="d = 7, \ldots, 13" /> の組が、結合典型である。送った語と受けた語の距離が、通信路の誤り率の <InlineMath math="n" /> 倍に近いことを、この条件は述べている。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、第 2 章の漸近等分割性を、結合分布に拡張したものです。(1) は、実際に送受信された組が、ほぼ確実に結合典型になることを述べます。(3) は、符号語をでたらめに選んだとき、受け取った語と結合典型になる確率が、<InlineMath math="2^{-nI(X;Y)}" /> 程度に小さいことを述べます。復号の誤りの解析で、この評価が決め手になります。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (結合 AEP)">
                <p><InlineMath math="(X^n, Y^n)" /> を、独立同分布の組 <InlineMath math="(X_i, Y_i) \sim p(x, y)" /> の列とする。任意の <InlineMath math="\varepsilon > 0" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="P\bigl((X^n, Y^n) \in A_\varepsilon^{(n)}\bigr) \to 1" />（<InlineMath math="n \to \infty" />）。</p>
                <p>(2) <InlineMath math="\bigl| A_\varepsilon^{(n)} \bigr| \le 2^{n (H(X, Y) + \varepsilon)}" />。</p>
                <p>(3) <InlineMath math="(\tilde{X}^n, \tilde{Y}^n)" /> を、<InlineMath math="\tilde{X}^n \sim p(x^n)" />、<InlineMath math="\tilde{Y}^n \sim p(y^n)" /> が独立な確率変数（周辺分布は同じで、組としては独立）とすると、次が成り立つ。</p>
                <BlockMath math="P\bigl((\tilde{X}^n, \tilde{Y}^n) \in A_\varepsilon^{(n)}\bigr) \le 2^{-n (I(X; Y) - 3\varepsilon)}" />
                <p>また、<InlineMath math="n" /> が十分大きいとき、この確率は <InlineMath math="(1 - \varepsilon)\, 2^{-n (I(X; Y) + 3\varepsilon)}" /> 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 2.1-1 を、<InlineMath math="X_i" />、<InlineMath math="Y_i" />、<InlineMath math="(X_i, Y_i)" /> のそれぞれに適用する。定義の 3 つの条件が成り立たない確率は、どれも <InlineMath math="n \to \infty" /> で 0 に収束する。3 つの事象の少なくとも 1 つが起こる確率は、それらの確率の和以下なので、やはり 0 に収束する。</p>
                <p className="mt-2">(2) 結合典型な組では <InlineMath math="p(x^n, y^n) \ge 2^{-n(H(X, Y) + \varepsilon)}" /> なので、次のとおりである。</p>
                <BlockMath math="1 \ge \sum_{(x^n, y^n) \in A} p(x^n, y^n) \ge |A| \cdot 2^{-n(H(X, Y) + \varepsilon)}" />
                <p>(3) 結合典型な組では、<InlineMath math="p(x^n) \le 2^{-n(H(X) - \varepsilon)}" /> と <InlineMath math="p(y^n) \le 2^{-n(H(Y) - \varepsilon)}" /> が成り立つ。これと (2) より、次を得る。</p>
                <BlockMath math="\begin{aligned} P\bigl((\tilde{X}^n, \tilde{Y}^n) \in A\bigr) &= \sum_{(x^n, y^n) \in A} p(x^n)\, p(y^n) \\ &\le 2^{n(H(X, Y) + \varepsilon)} \cdot 2^{-n(H(X) - \varepsilon)} \cdot 2^{-n(H(Y) - \varepsilon)} \\ &= 2^{-n(I(X; Y) - 3\varepsilon)} \end{aligned}" />
                <p>下界は、(1) から、<InlineMath math="n" /> が大きいとき <InlineMath math="\displaystyle 1 - \varepsilon \le \sum_A p(x^n, y^n) \le |A|\, 2^{-n(H(X, Y) - \varepsilon)}" /> なので、<InlineMath math="|A| \ge (1 - \varepsilon) 2^{n(H(X, Y) - \varepsilon)}" /> である。結合典型な組では <InlineMath math="p(x^n) \ge 2^{-n(H(X) + \varepsilon)}" /> と <InlineMath math="p(y^n) \ge 2^{-n(H(Y) + \varepsilon)}" /> なので、同様に計算して次を得る。</p>
                <BlockMath math="P\bigl((\tilde{X}^n, \tilde{Y}^n) \in A\bigr) \ge (1 - \varepsilon)\, 2^{-n(I(X; Y) + 3\varepsilon)}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">結合 AEP の第 3 の主張を、例で確かめます。</p>

            <ContentBox type="example" title="Example 3.3-2 (独立な語が結合典型になる確率)">
                <p><InlineMath math="\mathrm{BSC}(0.1)" /> に一様な入力を入れる。<InlineMath math="I(X; Y) = 1 - h(0.1) \approx 0.531" /> なので、Theorem 3.3-1 (3) により、送信語と無関係な語が、受信語と結合典型になる確率は、おおよそ <InlineMath math="2^{-0.531 n}" /> である。<InlineMath math="n = 100" /> なら <InlineMath math="2^{-53.1} \approx 10^{-16}" /> で、非常にまれにしか起こらない。</p>
                <p className="mt-2">直観的には、典型な出力 <InlineMath math="y^n" /> は <InlineMath math="2^{100}" /> 個あり、1 つの符号語に対して、結合典型になる出力は <InlineMath math="2^{100 \times 0.469}" /> 個しかない。その比 <InlineMath math="2^{-53.1}" /> が、独立な語が偶然に結合典型になる確率に対応する。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>結合典型性の数え上げ。典型な出力 <InlineMath math="2^{nH(Y)}" /> 個のうち、1 つの符号語と結合典型になるのは <InlineMath math="2^{nH(Y \mid X)}" /> 個で、符号語を <InlineMath math="2^{nI(X; Y)}" /> 個まで入れても、互いの領域がほぼ重ならない。</>}>
                <Fig3_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順定理：ランダム符号化</h2>

            <p className="leading-relaxed">順定理の証明では、符号語をランダムに選びます。そのとき、符号の誤り確率の「平均」が小さいことが示せますが、定義で必要なのは、最大誤り確率が小さい 1 つの符号の存在です。この差を埋めるのが、次の補題です。</p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (平均誤り確率から最大誤り確率へ)">
                <p>平均誤り確率が <InlineMath math="P_e^{(n)} \le \varepsilon" /> の <InlineMath math="(M, n)" /> 符号から、符号語を取り除いて、メッセージ数が <InlineMath math="\lceil M/2 \rceil" /> 以上で、最大誤り確率が <InlineMath math="2\varepsilon" /> 以下の符号を作れる。このとき、率の減少は <InlineMath math="1/n" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>誤り確率が <InlineMath math="\lambda_w > 2\varepsilon" /> であるメッセージ <InlineMath math="w" /> が、<InlineMath math="M/2" /> 個より多くあるとすると、平均誤り確率は <InlineMath math="\displaystyle \frac{1}{M} \sum_w \lambda_w > \frac{1}{M} \cdot \frac{M}{2} \cdot 2\varepsilon = \varepsilon" /> となり、仮定に反する（マルコフの不等式と同じ議論）。よって、<InlineMath math="\lambda_w \le 2\varepsilon" /> のメッセージが、<InlineMath math="M/2" /> 個以上ある。それらだけを残した符号（復号は、元の復号をそのまま使う）は、最大誤り確率が <InlineMath math="2\varepsilon" /> 以下で、メッセージ数は <InlineMath math="\lceil M/2 \rceil" /> 以上である。率は、<InlineMath math="(\log M)/n" /> から <InlineMath math="(\log M - 1)/n" /> 以上に下がるだけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上の準備のもとで、順定理を証明します。証明の筋道は、次のとおりです。まず、容量を達成する入力分布で、符号語を独立に選びます。復号は、受信語と結合典型になる符号語がちょうど 1 つあれば、それを答えとし、そうでなければ失敗とします。誤りは、「送った符号語が結合典型にならない」か、「別の符号語が偶然、結合典型になる」かのどちらかで、それぞれの確率を Theorem 3.3-1 で押さえます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (通信路符号化定理：順定理)">
                <p>離散無記憶通信路の容量を <InlineMath math="C" /> とする。<InlineMath math="R < C" /> ならば、率 <InlineMath math="R" /> は達成可能である。すなわち、最大誤り確率 <InlineMath math="\lambda^{(n)} \to 0" /> となる <InlineMath math="(\lceil 2^{nR} \rceil, n)" /> 符号の列が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R < R' < C" /> となる <InlineMath math="R'" /> をとり、<InlineMath math="M = \lceil 2^{nR'} \rceil" /> として、率 <InlineMath math="R'" /> の符号を作る。<InlineMath math="p(x)" /> を、<InlineMath math="I(X; Y) = C" /> を達成する入力分布とする。</p>
                <p className="mt-2"><b>符号の生成</b>：メッセージ <InlineMath math="w = 1, \ldots, M" /> の符号語 <InlineMath math="x^n(w)" /> を、<InlineMath math="\displaystyle p(x^n) = \prod_i p(x_i)" /> に従って、互いに独立に選ぶ。符号全体（符号語の表）を確率的に決めたことになり、この表は、送り手と受け手の両方に知られているとする。</p>
                <p className="mt-2"><b>復号</b>：受信語 <InlineMath math="y^n" /> に対し、<InlineMath math="\bigl(x^n(w), y^n\bigr) \in A_\varepsilon^{(n)}" /> となるメッセージ <InlineMath math="w" /> がちょうど 1 つあれば、それを答える。そうでなければ誤りとする。</p>
                <p className="mt-2"><b>誤り確率の評価</b>：符号の選び方と、メッセージの選び方の両方について平均した誤り確率を <InlineMath math="\overline{P}_e" /> とする。符号語はどれも同じ分布に従って選ぶので、対称性から、メッセージ 1 を送ったときの誤り確率に等しい。</p>
                <BlockMath math="\overline{P}_e = P(\text{誤り} \mid W = 1)" />
                <p>誤りは、次の 2 つの事象の一方が起こるときだけである。</p>
                <p>(a) <InlineMath math="E_1 = \{ (X^n(1), Y^n) \notin A_\varepsilon^{(n)} \}" />。Theorem 3.3-1 (1) より、<InlineMath math="n" /> が十分大きいとき <InlineMath math="P(E_1) \le \varepsilon" /> である。</p>
                <p>(b) ある <InlineMath math="w \ge 2" /> で <InlineMath math="E_w = \{ (X^n(w), Y^n) \in A_\varepsilon^{(n)} \}" />。<InlineMath math="Y^n" /> は <InlineMath math="X^n(1)" /> だけから生成され、<InlineMath math="X^n(w)" />（<InlineMath math="w \ge 2" />）は <InlineMath math="X^n(1)" /> と独立なので、<InlineMath math="(X^n(w), Y^n)" /> は Theorem 3.3-1 (3) の <InlineMath math="(\tilde{X}^n, \tilde{Y}^n)" /> と同じ分布をもつ。よって <InlineMath math="P(E_w) \le 2^{-n(I(X; Y) - 3\varepsilon)} = 2^{-n(C - 3\varepsilon)}" /> である。</p>
                <p className="mt-2">和集合の評価（ユニオンバウンド）と <InlineMath math="M - 1 \le 2^{nR'}" /> より、次が成り立つ。</p>
                <BlockMath math="\overline{P}_e \le \varepsilon + (M - 1)\, 2^{-n(C - 3\varepsilon)} \le \varepsilon + 2^{-n(C - R' - 3\varepsilon)}" />
                <p><InlineMath math="\varepsilon < (C - R')/3" /> となるように <InlineMath math="\varepsilon" /> をとれば、第 2 項は <InlineMath math="n \to \infty" /> で 0 に収束し、<InlineMath math="n" /> が十分大きいとき <InlineMath math="\overline{P}_e \le 2\varepsilon" /> である。</p>
                <p className="mt-2"><b>1 つの符号を選ぶ</b>：符号全体についての平均が <InlineMath math="2\varepsilon" /> 以下なので、平均誤り確率 <InlineMath math="P_e^{(n)} \le 2\varepsilon" /> を満たす符号が、少なくとも 1 つある。Lemma 3.3-1 を使い、符号語の下位半分を取り除くと、最大誤り確率が <InlineMath math="4\varepsilon" /> 以下で、メッセージ数が <InlineMath math="\lceil M/2 \rceil \ge 2^{nR' - 1}" /> 個の符号が得られる。<InlineMath math="R' > R" /> なので、<InlineMath math="n" /> が十分大きいとき <InlineMath math="2^{nR' - 1} \ge 2^{nR}" /> であり、この符号は、率 <InlineMath math="R" /> の符号として使える。<InlineMath math="\varepsilon" /> は、いくらでも小さくとれるので、最大誤り確率が 0 に収束する符号の列が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">順定理の内容を、具体的な通信路と率で見ます。</p>

            <ContentBox type="example" title="Example 3.3-3 (BSC(0.1) で率 0.4 を送る)">
                <p><InlineMath math="C = 0.531" />、<InlineMath math="R = 0.4" /> とする。Theorem 3.3-2 の証明では、<InlineMath math="\varepsilon < (C - R)/3 \approx 0.0437" /> が必要なので、<InlineMath math="\varepsilon = 0.03" /> とおく。誤りの上界のうち、別の符号語が偶然、結合典型になる部分の指数は、次のとおりである。</p>
                <BlockMath math="C - R - 3\varepsilon = 0.531 - 0.4 - 0.09 = 0.041" />
                <p>したがって、この部分は <InlineMath math="2^{-0.041 n}" /> で、たとえば <InlineMath math="n = 500" /> なら約 <InlineMath math="6.7 \times 10^{-7}" /> である。実際の符号は、符号語が <InlineMath math="2^{0.4 \times 500} = 2^{200}" /> 個の、長さ 500 の符号になる。上界の指数が小さいのは、証明を簡単にするため、結合典型性による、粗い復号を使ったからである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆定理</h2>

            <p className="leading-relaxed">逆定理は、容量を超える率では、どんな符号でも誤り確率が 0 に近づけられない、という主張です。符号語が、入力の列として自由に選べることを考えると、入力の成分どうしが、独立である必要はありません。それでも、記憶のない通信路では、入力と出力の相互情報量が、成分ごとの和以下になります。</p>

            <ContentBox type="lemma" title="Lemma 3.3-2 (n 回の使用での相互情報量の上界)">
                <p>離散無記憶通信路を <InlineMath math="n" /> 回使うとき、入力 <InlineMath math="X^n" /> の分布によらず、次が成り立つ。</p>
                <BlockMath math="I(X^n; Y^n) \le \sum_{i=1}^{n} I(X_i; Y_i) \le nC" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.1-1（連鎖律）より、<InlineMath math="\displaystyle H(Y^n \mid X^n) = \sum_i H(Y_i \mid Y^{i-1}, X^n)" /> である。通信路が記憶をもたないので、<InlineMath math="p(y_i \mid y^{i-1}, x^n) = p(y_i \mid x_i)" /> であり、各項は <InlineMath math="H(Y_i \mid X_i)" /> に等しい。一方、連鎖律と Corollary 1.2-1（条件付けでエントロピーは増えない）より、<InlineMath math="\displaystyle H(Y^n) = \sum_i H(Y_i \mid Y^{i-1}) \le \sum_i H(Y_i)" /> である。したがって次が成り立つ。</p>
                <BlockMath math="\begin{aligned} I(X^n; Y^n) &= H(Y^n) - H(Y^n \mid X^n) \\ &\le \sum_{i=1}^{n} \bigl( H(Y_i) - H(Y_i \mid X_i) \bigr) \\ &= \sum_{i=1}^{n} I(X_i; Y_i) \end{aligned}" />
                <p>各 <InlineMath math="I(X_i; Y_i)" /> は <InlineMath math="C" /> 以下なので、和は <InlineMath math="nC" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 3.3-2 によって、<InlineMath math="n" /> 回の通信で運べる情報量が <InlineMath math="nC" /> 以下であることがわかりました。メッセージの情報量 <InlineMath math="\log M = nR" /> がそれを超えれば、受け手は、メッセージの一部を、推測で補うしかありません。これを、ファノの不等式で定量化します。</p>

            <ContentBox type="theorem" title="Theorem 3.3-3 (通信路符号化定理：逆定理)">
                <p>離散無記憶通信路の容量を <InlineMath math="C" /> とする。<InlineMath math="(\lceil 2^{nR} \rceil, n)" /> 符号の列で、平均誤り確率 <InlineMath math="P_e^{(n)} \to 0" />（特に <InlineMath math="\lambda^{(n)} \to 0" />）となるものがあれば、<InlineMath math="R \le C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>メッセージ <InlineMath math="W" /> は <InlineMath math="\{1, \ldots, M\}" /> で一様とし、<InlineMath math="M = \lceil 2^{nR} \rceil" />、<InlineMath math="X^n = x^n(W)" />、<InlineMath math="\hat{W} = g(Y^n)" /> とおく。<InlineMath math="W \to X^n \to Y^n \to \hat{W}" /> はマルコフ連鎖である。<InlineMath math="H(W) = \log M \ge nR" /> であり、これを次のように分ける。</p>
                <BlockMath math="\log M = H(W \mid \hat{W}) + I(W; \hat{W})" />
                <p>Theorem 1.3-3 で <InlineMath math="h(P_e) \le 1" /> とすると、<InlineMath math="H(W \mid \hat{W}) \le 1 + P_e^{(n)} \log M" /> である。データ処理不等式（Theorem 1.3-2）と Lemma 3.3-2 より、<InlineMath math="I(W; \hat{W}) \le I(X^n; Y^n) \le nC" /> である。したがって次が成り立つ。</p>
                <BlockMath math="\log M \le 1 + P_e^{(n)} \log M + nC" />
                <p><InlineMath math="\log M \ge nR" /> と、整理により <InlineMath math="R \le \dfrac{C + 1/n}{1 - P_e^{(n)}}" /> を得る（<InlineMath math="P_e^{(n)} < 1" /> のとき）。<InlineMath math="n \to \infty" /> で <InlineMath math="P_e^{(n)} \to 0" /> なので、<InlineMath math="R \le C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">逆定理の内容を、具体的な通信路と率で見ます。</p>

            <ContentBox type="example" title="Example 3.3-4 (BEC(0.5) で率 0.6 を送る)">
                <p><InlineMath math="\mathrm{BEC}(0.5)" /> の容量は <InlineMath math="C = 0.5" /> である。率 <InlineMath math="R = 0.6" /> の符号について、Theorem 3.3-3 の証明の不等式を、<InlineMath math="P_e^{(n)}" /> について解くと、次を得る。</p>
                <BlockMath math="P_e^{(n)} \ge 1 - \frac{C + 1/n}{R} = 1 - \frac{0.5 + 1/n}{0.6}" />
                <p><InlineMath math="n \to \infty" /> では右辺が <InlineMath math="1 - 0.5/0.6 = 1/6 \approx 0.167" /> に近づく。したがって、どんな符号の列でも、平均誤り確率を 0.167 より小さくはできない。直観的には、<InlineMath math="n" /> 個のビットのうち、半分が消失すると、残りの <InlineMath math="0.5n" /> ビットでは、<InlineMath math="0.6n" /> ビットの情報を復元できない。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 3.3-2 と Theorem 3.3-3 をあわせると、容量 <InlineMath math="C" /> が、達成可能な率の上限（最大値）であることがわかります。以下、定理の意味と、その後の発展を整理します。</p>

            <ContentBox type="remark" title="強い逆定理と有限長の符号の理論">
                <p>Theorem 3.3-3 は、<InlineMath math="R > C" /> のとき、誤り確率が 0 に収束しないことだけを述べています。実は、より強く、誤り確率が 1 に収束することが知られています（<b>強い逆定理</b>、strong converse）。また、定理は <InlineMath math="n \to \infty" /> での極限を述べるだけで、有限の長さ <InlineMath math="n" /> での、誤り確率と率の関係は教えてくれません。有限長の符号の限界を、容量だけでなく、通信路の「ばらつき」（分散に当たる量）まで含めて精密に調べるのが、有限長の情報理論です。その結果によると、長さ <InlineMath math="n" /> の符号で達成できる最大の率は、<InlineMath math="C" /> から <InlineMath math="1/\sqrt{n}" /> の程度だけ小さくなります。実用の符号の設計では、この差が重要になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、結合典型性を使って、通信路符号化定理を証明し、容量が誤りなく送れる率の境目であることを示しました。次の節では、入力も出力も連続な値をとる、ガウス通信路で、同じ問題を調べます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>結合典型な組の確率は 1 に収束し、独立な語が結合典型になる確率は <InlineMath math="2^{-nI(X;Y)}" /> 程度である（Theorem 3.3-1）。</li>
                    <li>順定理：<InlineMath math="R < C" /> なら、ランダム符号化と結合典型復号で、誤り確率が 0 に収束する符号がある。平均誤り確率から最大誤り確率へは、符号語の半分を捨てる（Lemma 3.3-1、Theorem 3.3-2）。</li>
                    <li>逆定理：誤り確率が 0 に収束する符号の率は <InlineMath math="C" /> 以下で、証明にはファノの不等式とデータ処理不等式を使う（Lemma 3.3-2、Theorem 3.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
