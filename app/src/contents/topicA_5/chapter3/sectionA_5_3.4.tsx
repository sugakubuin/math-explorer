import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function GaussianChannel() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでの通信路は、入力も出力も有限個の記号でした。しかし、電話線や無線のような実際の通信路は、電圧や電波の強さのような、連続な値を送ります。そのとき、雑音は、受信した値に、ランダムな値が足される形で現れるのが普通です。この節では、足される雑音が正規分布に従う<b>加法的ガウス通信路</b>で、通信路符号化定理を示します。</p>

            <p className="leading-relaxed">連続な値をいくらでも大きくできるなら、1 回の通信で、いくらでも多くの情報を送れてしまいます。そこで、送信する信号の電力に上限を設けます。この電力制約のもとで、容量が <InlineMath math="\frac{1}{2}\log(1 + P/N)" /> という、信号と雑音の電力の比だけで決まる形になることを示します。さらに、雑音の大きさが異なる通信路を並べたとき、限られた電力を、どう配分すれば容量が最大になるか（水の注ぎ込み）を調べます。この節では、対数の底を 2 にとり、微分エントロピーも相互情報量もビット単位で測ります。Theorem 1.4-2 などは自然対数で述べましたが、<InlineMath math="\ln" /> を <InlineMath math="\log" /> に替えても、同じ形で成り立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス通信路の容量</h2>

            <ContentBox type="definition" title="Definition 3.4-1 (加法的ガウス通信路)">
                <p><b>加法的ガウス通信路</b>（additive Gaussian channel）とは、入力 <InlineMath math="X" />（実数値）に、<InlineMath math="X" /> と独立な雑音 <InlineMath math="Z \sim N(0, N)" /> が足されて、出力が次で与えられる通信路である。</p>
                <BlockMath math="Y = X + Z" />
                <p>入力には、<b>電力制約</b>（power constraint）<InlineMath math="E[X^2] \le P" /> がある。この通信路を <InlineMath math="n" /> 回使う符号では、雑音は毎回独立で、各符号語が <InlineMath math="\displaystyle \frac{1}{n} \sum_{i=1}^{n} x_i(w)^2 \le P" /> を満たす必要がある。容量は、電力制約のもとでの相互情報量の最大値として、次で定める。</p>
                <BlockMath math="C = \max_{f(x):\, E[X^2] \le P} I(X; Y)" />
                <p>率と達成可能性は、Definition 3.1-2 と同様に定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (入力が正規分布のときの相互情報量)">
                <p><InlineMath math="P = 3" />、<InlineMath math="N = 1" /> とし、入力を <InlineMath math="X \sim N(0, 3)" /> とする。<InlineMath math="Y = X + Z" /> は、独立な正規変数の和なので <InlineMath math="Y \sim N(0, 4)" /> である。<InlineMath math="h(Y \mid X) = h(Z)" /> なので（Proposition 1.4-1）、相互情報量は次のとおりである。</p>
                <BlockMath math="\begin{aligned} I(X; Y) &= h(Y) - h(Z) \\ &= \frac{1}{2} \log (2\pi e \cdot 4) - \frac{1}{2} \log (2\pi e \cdot 1) \\ &= \frac{1}{2} \log 4 = 1 \end{aligned}" />
                <p>1 回の使用で、ちょうど 1 ビットの情報が通る。</p>
            </ContentBox>

            <p className="leading-relaxed">正規分布の入力を使うのが最適であることが、正規分布の最大エントロピー性（Theorem 1.4-2）からわかります。これにより、容量が閉じた式で求まります。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (ガウス通信路の容量)">
                <p>加法的ガウス通信路の容量は、次で与えられる。</p>
                <BlockMath math="C = \frac{1}{2} \log \left( 1 + \frac{P}{N} \right)" />
                <p>容量は、入力が <InlineMath math="N(0, P)" /> に従うときに達成される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E[X^2] \le P" /> を満たす入力 <InlineMath math="X" /> を考える。<InlineMath math="X" /> と <InlineMath math="Z" /> は独立で <InlineMath math="E[Z] = 0" /> なので、<InlineMath math="E[Y^2] = E[X^2] + N \le P + N" /> であり、<InlineMath math="Y" /> の分散は <InlineMath math="P + N" /> 以下である（平均が 0 でないときも、分散は 2 次の積率以下）。Theorem 1.4-2 により、次が成り立つ。</p>
                <BlockMath math="h(Y) \le \frac{1}{2} \log \bigl( 2\pi e (P + N) \bigr)" />
                <p>また <InlineMath math="h(Y \mid X) = h(Z) = \frac{1}{2} \log (2\pi e N)" /> なので、次を得る。</p>
                <BlockMath math="I(X; Y) = h(Y) - h(Z) \le \frac{1}{2} \log \frac{P + N}{N} = \frac{1}{2} \log \left( 1 + \frac{P}{N} \right)" />
                <p><InlineMath math="X \sim N(0, P)" /> とすると、<InlineMath math="Y \sim N(0, P + N)" /> で、<InlineMath math="h(Y)" /> は上界に達する。したがって <InlineMath math="C = \frac{1}{2} \log (1 + P/N)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">離散の場合と同様に、この <InlineMath math="C" /> が、実際に誤りなく送れる率の境目であることを示すことができます。証明の方針は Theorem 3.3-2、Theorem 3.3-3 と同じですが、入力が連続なので、結合典型性のかわりに、<b>情報密度</b>（information density）<InlineMath math="i(x^n; y^n) = \log \dfrac{f(y^n \mid x^n)}{f(y^n)}" /> の大きさで復号を決めます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (ガウス通信路符号化定理)">
                <p>(1) <InlineMath math="R < C = \frac{1}{2} \log (1 + P/N)" /> ならば、率 <InlineMath math="R" /> は達成可能である。すなわち、電力制約を満たし、最大誤り確率が 0 に収束する符号の列が存在する。</p>
                <p>(2) 電力制約を満たし、平均誤り確率が 0 に収束する符号の列があれば、その率は <InlineMath math="C" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="R < \tau < C' = \frac{1}{2} \log (1 + P'/N) < C" /> となる <InlineMath math="P' < P" /> と <InlineMath math="\tau" /> をとる。<InlineMath math="M = \lceil 2^{nR'} \rceil" />（<InlineMath math="R < R' < \tau" />）とし、符号語 <InlineMath math="X^n(w)" /> を、各成分が <InlineMath math="N(0, P')" /> に従うように、すべて独立に選ぶ。出力の密度を <InlineMath math="f(y) = N(0, P' + N)" />（成分ごと）とし、復号は次の規則とする。<InlineMath math="i(x^n(w); y^n) > n\tau" /> となる <InlineMath math="w" /> が、ちょうど 1 つあれば、それを答え、そうでなければ誤りとする。電力制約を超える符号語は、誤りとみなす（この符号語の誤り確率を 1 とする）。</p>
                <p className="mt-2">メッセージ 1 を送ったとして、次の 3 つの事象を考える。</p>
                <p>(a) <InlineMath math="E_0" />：<InlineMath math="\displaystyle \frac{1}{n} \sum_i X_i(1)^2 > P" />。<InlineMath math="E[X_i^2] = P' < P" /> なので、弱大数の法則（3-7 確率論I の Theorem 8.2-1）より、<InlineMath math="P(E_0) \to 0" />。</p>
                <p>(b) <InlineMath math="E_1" />：<InlineMath math="i(X^n(1); Y^n) \le n\tau" />。<InlineMath math="i(X^n; Y^n)" /> は、<InlineMath math="\log \bigl( f(Y_i \mid X_i)/f(Y_i) \bigr)" /> の独立同分布の和で、平均が <InlineMath math="n I(X; Y) = nC'" /> であり、<InlineMath math="C' > \tau" /> なので、同じく弱大数の法則から、<InlineMath math="P(E_1) \to 0" /> である。</p>
                <p>(c) <InlineMath math="E_w" />（<InlineMath math="w \ge 2" />）：<InlineMath math="i(X^n(w); Y^n) > n\tau" />。<InlineMath math="X^n(w)" /> は <InlineMath math="Y^n" /> と独立で、<InlineMath math="f(y^n) < 2^{-n\tau} f(y^n \mid x^n)" /> となる範囲での積分なので、次のように評価できる。</p>
                <BlockMath math="\begin{aligned} P(E_w) &= \iint_{i > n\tau} f(x^n)\, f(y^n)\, dx^n dy^n \\ &\le 2^{-n\tau} \iint f(x^n)\, f(y^n \mid x^n)\, dx^n dy^n \\ &= 2^{-n\tau} \end{aligned}" />
                <p>よって、<InlineMath math="P(\text{誤り} \mid W = 1) \le P(E_0) + P(E_1) + M\, 2^{-n\tau}" /> で、<InlineMath math="M\, 2^{-n\tau} \le 2^{-n(\tau - R')} \cdot 2 \to 0" /> なので、符号の選び方について平均した平均誤り確率は 0 に収束する。Theorem 3.3-2 と同様に、平均誤り確率が小さい符号を 1 つ選び、Lemma 3.3-1 の議論で符号語の下位半分を取り除く。残る符号語の誤り確率は <InlineMath math="1" /> 未満なので、電力制約を超える符号語は残らない。したがって、電力制約を満たす率 <InlineMath math="R" /> の符号で、最大誤り確率が 0 に収束するものが得られる。</p>
                <p className="mt-2">(2) 符号語 <InlineMath math="x^n(w)" /> の第 <InlineMath math="i" /> 成分の 2 乗平均を <InlineMath math="\displaystyle P_i = \frac{1}{M} \sum_w x_i(w)^2" /> とおくと、電力制約より <InlineMath math="\displaystyle \frac{1}{n} \sum_i P_i \le P" /> である。連続変数でも、データ処理不等式は同じ証明で成り立つので、Theorem 3.3-3 と同じ議論で、<InlineMath math="nR \le 1 + P_e^{(n)} nR + I(X^n; Y^n)" /> を得る。ここで、<InlineMath math="\displaystyle h(Y^n \mid X^n) = h(Z^n) = \sum_i h(Z_i)" /> と、Theorem 1.4-1 から出る <InlineMath math="\displaystyle h(Y^n) \le \sum_i h(Y_i)" /> により、<InlineMath math="\displaystyle I(X^n; Y^n) \le \sum_i I(X_i; Y_i)" /> である。Theorem 3.4-1 の証明と同様に <InlineMath math="I(X_i; Y_i) \le \frac{1}{2} \log (1 + P_i/N)" /> であり、<InlineMath math="\displaystyle \bar{P} = \frac{1}{n} \sum_i P_i \le P" /> とおく。Lemma 1.1-1 から、<InlineMath math="\ln (1 + P_i/N) - \ln (1 + \bar{P}/N) \le \frac{P_i - \bar{P}}{N + \bar{P}}" /> が成り立ち、これを <InlineMath math="i" /> について足すと右辺の和は 0 になる。よって次が成り立つ。</p>
                <BlockMath math="\sum_{i=1}^{n} \frac{1}{2} \log \left( 1 + \frac{P_i}{N} \right) \le \frac{n}{2} \log \left( 1 + \frac{\bar{P}}{N} \right) \le nC" />
                <p>したがって <InlineMath math="nR \le 1 + P_e^{(n)} nR + nC" /> で、<InlineMath math="n \to \infty" /> で <InlineMath math="R \le C" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">ガウス通信路の符号化定理を、信号対雑音比と容量の例で見ます。</p>

            <ContentBox type="example" title="Example 3.4-2 (信号対雑音比と容量)">
                <p><InlineMath math="P/N" /> を<b>信号対雑音比</b>（SN 比）という。<InlineMath math="P/N = 3" /> なら、<InlineMath math="C = \frac{1}{2} \log 4 = 1" /> ビット／使用である。SN 比を 15 倍にして <InlineMath math="P/N = 45" /> にすると、<InlineMath math="C = \frac{1}{2} \log 46 \approx 2.76" /> ビットで、SN 比が大きいとき、SN 比を 4 倍にするごとに、容量は約 1 ビットずつ増える。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">並列ガウス通信路と水の注ぎ込み</h2>

            <p className="leading-relaxed">実際の通信路は、周波数帯ごとに雑音の大きさが違うことがあります。そのような通信路は、雑音の大きさの異なる、独立なガウス通信路を並べたものとみなせます。限られた全体の電力を、どの通信路にどれだけ配分すれば、容量が最大になるでしょうか。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (並列ガウス通信路)">
                <p><b>並列ガウス通信路</b>とは、<InlineMath math="k" /> 個のガウス通信路 <InlineMath math="Y_j = X_j + Z_j" />（<InlineMath math="Z_j \sim N(0, N_j)" />、すべて独立）を同時に使う通信路で、全体の電力制約を次で与えるものをいう。</p>
                <BlockMath math="E\!\left[ \sum_{j=1}^{k} X_j^2 \right] \le P" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (電力を均等に配る)">
                <p><InlineMath math="N = (1, 2, 5)" />、<InlineMath math="P = 4" /> の 3 つの通信路に、電力を均等に <InlineMath math="4/3" /> ずつ配ると、独立な正規入力による相互情報量は、次のとおりである。</p>
                <BlockMath math="\frac{1}{2} \left[ \log \frac{7}{3} + \log \frac{5}{3} + \log \frac{19}{15} \right] \approx \frac{1}{2} [1.222 + 0.737 + 0.341] \approx 1.150" />
                <p>これは、後で求める最大値 1.307 より小さい。雑音が大きい 3 番目の通信路に電力を使うのは、効率が悪いからである。</p>
            </ContentBox>

            <p className="leading-relaxed">最適な配分は、雑音の小さい通信路に、より多くの電力を回し、雑音が大きすぎる通信路は使わない、というものです。雑音の大きさ <InlineMath math="N_j" /> を、容器の底の高さと見立てると、そこに水を電力の総量 <InlineMath math="P" /> だけ注いだときの、水面の高さ <InlineMath math="\nu" /> が、最適な配分を決めます。これを<b>水の注ぎ込み</b>（water-filling）といいます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-3 (水の注ぎ込み)">
                <p>並列ガウス通信路で、<InlineMath math="\nu" /> を <InlineMath math="\displaystyle \sum_{j=1}^{k} (\nu - N_j)^+ = P" /> を満たす数とし（ここで <InlineMath math="t^+ = \max(t, 0)" />）、各通信路への電力を <InlineMath math="P_j^* = (\nu - N_j)^+" /> と定める。このとき、容量は次で与えられる。</p>
                <BlockMath math="C = \sum_{j=1}^{k} \frac{1}{2} \log \left( 1 + \frac{P_j^*}{N_j} \right)" />
                <p>容量は、<InlineMath math="X_j \sim N(0, P_j^*)" /> を独立にとったときに達成される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \nu \mapsto \sum_j (\nu - N_j)^+" /> は、連続で、<InlineMath math="\displaystyle \nu \le \min_j N_j" /> では 0、その先では単調増加で、いくらでも大きくなるので、<InlineMath math="P > 0" /> に対して <InlineMath math="\nu" /> は一意に定まる。</p>
                <p className="mt-2"><InlineMath math="P_j = E[X_j^2]" /> とおく。Theorem 3.4-1 の証明と同じく、<InlineMath math="\displaystyle h(Y^k) \le \sum_j h(Y_j)" />（Theorem 1.4-1）、<InlineMath math="h(Y_j) \le \frac{1}{2} \log \bigl( 2\pi e (P_j + N_j) \bigr)" /> により、<InlineMath math="\displaystyle I(X^k; Y^k) \le \sum_j \frac{1}{2} \log (1 + P_j/N_j)" /> である。等号は、<InlineMath math="X_j \sim N(0, P_j)" /> が独立のときに成り立つ。したがって、容量は、<InlineMath math="\sum P_j \le P" /> のもとでの <InlineMath math="\displaystyle g(P_1, \ldots, P_k) = \sum_j \frac{1}{2} \log (1 + P_j/N_j)" /> の最大値である。</p>
                <p className="mt-2">任意の <InlineMath math="P_j \ge 0" />（<InlineMath math="\sum P_j \le P" />）について <InlineMath math="g(P_1, \ldots, P_k) \le g(P_1^*, \ldots, P_k^*)" /> を示す。Lemma 1.1-1 より、各 <InlineMath math="j" /> で次が成り立つ。</p>
                <BlockMath math="\ln \frac{N_j + P_j}{N_j + P_j^*} \le \frac{P_j - P_j^*}{N_j + P_j^*}" />
                <p>ここで <InlineMath math="N_j + P_j^* = \max(\nu, N_j)" /> である。<InlineMath math="N_j < \nu" /> の通信路では分母が <InlineMath math="\nu" /> で、<InlineMath math="N_j \ge \nu" /> の通信路では <InlineMath math="P_j^* = 0" /> なので、右辺は <InlineMath math="P_j / N_j \le P_j / \nu" /> である。どちらの場合も、右辺は <InlineMath math="(P_j - P_j^*)/\nu" /> 以下なので、<InlineMath math="j" /> について足すと、次を得る。</p>
                <BlockMath math="\sum_{j} \ln \frac{N_j + P_j}{N_j + P_j^*} \le \frac{1}{\nu} \sum_j (P_j - P_j^*) \le 0" />
                <p>左辺の各項は <InlineMath math="\ln (1 + P_j/N_j) - \ln (1 + P_j^*/N_j)" /> なので、<InlineMath math="g(P_1, \ldots, P_k) \le g(P_1^*, \ldots, P_k^*)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">水の注ぎ込みを、具体的な数値で計算します。</p>

            <ContentBox type="example" title="Example 3.4-4 (N = (1, 2, 5)、P = 4 の水の注ぎ込み)">
                <p><InlineMath math="\nu = 3.5" /> とすると、<InlineMath math="(\nu - N_j)^+ = (2.5,\, 1.5,\, 0)" /> で、和が <InlineMath math="4 = P" /> となるので、水面の高さは <InlineMath math="\nu = 3.5" /> である。3 番目の通信路の雑音は <InlineMath math="N_3 = 5 > \nu" /> で、電力は割り当てない。容量は、次のとおりである。</p>
                <BlockMath math="C = \frac{1}{2} \left[ \log (1 + 2.5) + \log (1 + 0.75) \right] = \frac{1}{2} \log 6.125 \approx 1.307" />
                <p>Example 3.4-3 の均等配分の 1.150 ビットより、約 0.157 ビット大きい。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>Example 3.4-4 の水の注ぎ込み。灰色が雑音の大きさ <InlineMath math="N_j" />、青が配分された電力 <InlineMath math="P_j^*" />、点線が水面 <InlineMath math="\nu = 3.5" /> である。</>}>
                <Fig3_4_1 />
            </Figure>

            <ContentBox type="remark" title="周波数選択性のある通信路と電力割り当て">
                <p>実際の無線通信では、周波数ごとに電波の通りやすさが違い、周波数 <InlineMath math="f" /> での実効的な雑音の大きさ <InlineMath math="N(f)" /> が変わります。この通信路は、細かく分けた多数の周波数帯を、並列ガウス通信路とみなして扱えます。Theorem 3.4-3 によれば、最適な配分は、<InlineMath math="N(f)" /> が水面 <InlineMath math="\nu" /> より低い周波数だけに、<InlineMath math="\nu - N(f)" /> の電力を配るものです。ADSL（電話線を使う高速通信）や、無線 LAN で使われる OFDM という方式では、この考え方を使って、周波数帯ごとに送るビット数を調整します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ガウス通信路の容量が <InlineMath math="\frac{1}{2} \log (1 + P/N)" /> であることを示し、並列通信路での最適な電力配分が、水の注ぎ込みであることを調べました。次の章では、誤りを少しだけ許す代わりに、情報をさらに圧縮する問題を扱います。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>電力制約 <InlineMath math="E[X^2] \le P" /> の加法的ガウス通信路の容量は <InlineMath math="\frac{1}{2} \log (1 + P/N)" /> で、正規入力で達成される（Theorem 3.4-1）。</li>
                    <li>符号化定理は、情報密度による閾値（いきち）復号のランダム符号化と、ファノの不等式から従う（Theorem 3.4-2）。</li>
                    <li>並列ガウス通信路では、電力を <InlineMath math="P_j^* = (\nu - N_j)^+" /> と配るのが最適で、雑音の大きい通信路には電力を割り当てない（Theorem 3.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
