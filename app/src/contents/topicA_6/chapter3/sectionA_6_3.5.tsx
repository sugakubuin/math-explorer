import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_5_1 } from '../figures/Figures';

export default function AsymptoticBounds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この章で調べた限界は、符号の長さ <InlineMath math="n" /> を固定した、個別のパラメータに関する不等式でした。符号の長さを無限に大きくしたとき、符号化率 <InlineMath math="R" /> と、相対的な最小距離 <InlineMath math="\delta = d / n" /> は、どんな関係を満たすのでしょうか。この問いには、体積の計算に現れる二項係数の漸近挙動、つまりエントロピー関数が、決定的な役割を果たします。</p>

            <p className="leading-relaxed">この節では、まず、ハミング球の体積がエントロピー関数で上から押さえられることを示し、GV 限界の漸近的な形を導きます。上からの限界（シングルトン、プロットキン）と合わせて、<InlineMath math="(\delta, R)" /> 平面で、符号が存在する領域の見取り図を描きます。次に、符号の理論の目的である、通信路容量との接続を概観します。2 元対称通信路の容量を定め、<InlineMath math="1 - h(2p)" /> までの符号化率を、限界距離復号で達成できることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">漸近的限界</h2>

            <p className="leading-relaxed">符号の長さを変えながら比べるために、符号化率と最小距離を、長さで割って規格化します。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (符号化率、相対距離、エントロピー関数)">
                <p>長さ <InlineMath math="n" />、符号語の個数 <InlineMath math="M" />、最小距離 <InlineMath math="d" /> の <InlineMath math="q" /> 元符号に対して、<InlineMath math="R = \log_q M / n" /> を<b>符号化率</b>、<InlineMath math="\delta = d / n" /> を<b>相対距離（relative distance）</b>とよぶ。<InlineMath math="0 \le x \le 1" /> に対して、次の関数を <b><InlineMath math="q" /> 元エントロピー関数</b>という。</p>
                <BlockMath math="H_q(x) = x \log_q (q - 1) - x \log_q x - (1 - x) \log_q (1 - x)" />
                <p><InlineMath math="H_2(x) = -x \log_2 x - (1 - x) \log_2 (1 - x)" /> を、2 値エントロピー関数とよんで <InlineMath math="h(x)" /> と書く。<InlineMath math="H_q(0) = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (符号の組 (R, δ) の例)">
                <p><InlineMath math="n" /> 回繰り返し符号は <InlineMath math="R = 1/n \to 0" />、<InlineMath math="\delta = 1" /> である。ハミング符号 <InlineMath math="\mathrm{Ham}(m)" /> は、<InlineMath math="R = 1 - m/(2^m - 1) \to 1" />、<InlineMath math="\delta = 3/(2^m - 1) \to 0" /> である。</p>
                <p className="mt-2">エントロピー関数の値は、<InlineMath math="h(1/2) = 1" />、<InlineMath math="h(1/4) = -\frac{1}{4}\log_2 \frac{1}{4} - \frac{3}{4}\log_2 \frac{3}{4} \approx 0.811" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の補題は、ハミング球の体積を、エントロピー関数で上から押さえるものです。二項係数の漸近的な評価で、符号の漸近的な限界のすべてで使います。</p>

            <ContentBox type="lemma" title="Lemma 3.5-1 (ハミング球の体積の上界)">
                <p><InlineMath math="0 \le \delta \le 1 - 1/q" /> ならば、次が成り立つ。</p>
                <BlockMath math="V_q(n, \lfloor \delta n \rfloor) \le q^{\,n H_q(\delta)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\delta = 0" /> のときは、<InlineMath math="V_q(n, 0) = 1 = q^0" /> で明らかなので、<InlineMath math="0 < \delta \le 1 - 1/q" /> とする。二項定理から、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} 1 &= \Bigl( (1 - \delta) \\ &\qquad + (q - 1) \cdot \tfrac{\delta}{q - 1} \Bigr)^n \\ &= \sum_{i=0}^{n} \binom{n}{i} (q - 1)^i \\ &\qquad \times \left( \frac{\delta}{q - 1} \right)^{i} (1 - \delta)^{n - i} \end{aligned}" />
                <p>右辺の各項は正なので、<InlineMath math="i \le \lfloor \delta n \rfloor" /> の項だけを残すと、1 以上である。<InlineMath math="\delta \le 1 - 1/q" /> は <InlineMath math="\delta/(q - 1) \le 1 - \delta" /> と同値なので、<InlineMath math="\left(\frac{\delta}{(q-1)(1-\delta)}\right)^i" /> は <InlineMath math="i" /> について単調に減少し、<InlineMath math="i \le \delta n" /> では、<InlineMath math="i = \delta n" /> の値以上である。したがって、各項について、次が成り立つ。</p>
                <BlockMath math="\left( \frac{\delta}{q - 1} \right)^{i} (1 - \delta)^{n - i} \ge \left( \frac{\delta}{q - 1} \right)^{\delta n} (1 - \delta)^{(1 - \delta) n} = q^{-n H_q(\delta)}" />
                <p>これを使うと、<InlineMath math="\displaystyle 1 \ge \sum_{i \le \delta n} \binom{n}{i} (q-1)^i \cdot q^{-n H_q(\delta)} = V_q(n, \lfloor \delta n \rfloor)\, q^{-n H_q(\delta)}" /> となり、補題を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な長さ 20 で、体積と上界を比べてみましょう。</p>

            <ContentBox type="example" title="Example 3.5-2 (体積の上界の確認)">
                <p><InlineMath math="q = 2" />、<InlineMath math="n = 20" />、<InlineMath math="\delta = 1/4" /> では、<InlineMath math="\lfloor \delta n \rfloor = 5" /> で、体積は次のとおりである。</p>
                <BlockMath math="V_2(20, 5) = 1 + 20 + 190 + 1140 + 4845 + 15504 = 21700" />
                <p>上界は <InlineMath math="2^{20\, h(1/4)} = 2^{16.2\ldots}" />（<InlineMath math="20 \times 0.8113 = 16.23" />）で、約 <InlineMath math="7.7 \times 10^4" /> である。確かに <InlineMath math="21700" /> はそれ以下である。</p>
            </ContentBox>

            <p className="leading-relaxed">この補題と GV 限界から、漸近的な GV 限界が従います。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (漸近的 GV 限界)">
                <p><InlineMath math="0 \le \delta \le 1 - 1/q" /> とする。任意の正の整数 <InlineMath math="n" /> について、相対距離が <InlineMath math="\delta" /> 以上で、符号化率が次を満たす <InlineMath math="q" /> 元符号が存在する。</p>
                <BlockMath math="R \ge 1 - H_q(\delta)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \lceil \delta n \rceil" /> とおく。Theorem 3.3-1 から、最小距離 <InlineMath math="d" /> 以上の符号で、符号語の個数が <InlineMath math="M \ge q^n / V_q(n, d - 1)" /> のものがある。<InlineMath math="d - 1 < \delta n" /> なので、<InlineMath math="d - 1 \le \lfloor \delta n \rfloor" /> であり、Lemma 3.5-1 により、<InlineMath math="V_q(n, d - 1) \le q^{n H_q(\delta)}" /> である。したがって <InlineMath math="M \ge q^{n(1 - H_q(\delta))}" /> で、符号化率は <InlineMath math="\log_q M / n \ge 1 - H_q(\delta)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">相対距離を決めると、符号化率の下界がわかります。たとえば、相対距離が 0.11 の符号を、符号化率をどれくらいにできるかを見てみましょう。</p>

            <ContentBox type="example" title="Example 3.5-3 (δ = 0.11 のときの下界)">
                <p><InlineMath math="q = 2" />、<InlineMath math="\delta = 0.11" /> のとき、<InlineMath math="h(0.11) \approx 0.4999" /> なので、<InlineMath math="R \ge 1 - h(0.11) \approx 0.5" /> である。つまり、符号語の 11 ％ 以上の位置が異なる符号で、符号化率が約 0.5 のものが、符号長によらず存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">上からの限界、シングルトン限界とプロットキン限界も、漸近的な形に書き直せます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (漸近的な上界)">
                <p><InlineMath math="q" /> 元符号について、次が成り立つ。</p>
                <p>(1) 符号化率と相対距離は <InlineMath math="R \le 1 - \delta + 1/n" /> を満たす（シングルトン限界）。</p>
                <p>(2) 相対距離が <InlineMath math="\delta > 1 - 1/q" /> に固定されているとき、符号化率は <InlineMath math="n \to \infty" /> で 0 に収束する（プロットキン限界）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 3.2-1 から <InlineMath math="M \le q^{n - d + 1}" /> なので、<InlineMath math="R = \log_q M / n \le (n - d + 1)/n = 1 - \delta + 1/n" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="d = \delta n > (1 - 1/q) n" /> で、Theorem 3.4-1 から <InlineMath math="M \le d / (d - (1 - 1/q) n) = \delta / (\delta - (1 - 1/q))" /> である。右辺は <InlineMath math="n" /> によらない定数なので、符号語の個数が有界であり、<InlineMath math="R = \log_q M / n \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これらの限界を、<InlineMath math="(\delta, R)" /> 平面にまとめて描くと、符号が存在する領域の見取り図になります。次の図は、2 元の場合で、ギルバート＝ヴァルシャモフ限界の下は、符号が存在し、他の限界の上は、符号が存在しません。</p>

            <ContentBox type="example" title="Example 3.5-4 (δ = 0.6 と、限界の隙間)">
                <p><InlineMath math="q = 2" /> で <InlineMath math="\delta = 0.6 > 1/2" /> のとき、Theorem 3.5-2 (2) により <InlineMath math="R \to 0" /> である。<InlineMath math="\delta = 0.11" /> では、GV 限界は <InlineMath math="R \ge 0.5" />（Example 3.5-3）、シングルトン限界は <InlineMath math="R \le 0.89" /> で、この間のどこに実際の最適な値があるかは、まだ決着がついていない問題である。</p>
            </ContentBox>

            <Figure label="Figure 3.5-1" caption={<>2 元符号の漸近的な限界。青の GV 限界より下は、符号が存在する。シングルトン、ハミング、プロットキンの各限界より上には、符号は存在しない。<InlineMath math="\delta = 0.11" /> での GV 限界は約 0.5（Example 3.5-3）。</>}>
                <Fig3_5_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">通信路容量との接続</h2>

            <p className="leading-relaxed">§1.1 の Remark で述べたように、シャノンの通信路符号化定理は、符号化率を、ある値（通信路容量）未満に保てば、誤り確率をいくらでも小さくできると述べます。2 元対称通信路の容量を、エントロピー関数で定めます。</p>

            <ContentBox type="definition" title="Definition 3.5-2 (2 元対称通信路の容量)">
                <p><InlineMath math="\mathrm{BSC}(p)" /> の<b>通信路容量（channel capacity）</b>を、次で定める。</p>
                <BlockMath math="C(p) = 1 - h(p)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-5 (容量の値)">
                <p><InlineMath math="p = 0.11" /> のとき、<InlineMath math="C = 1 - h(0.11) \approx 0.5" /> である。<InlineMath math="p = 0.05" /> のとき、<InlineMath math="h(0.05) \approx 0.2864" /> なので、<InlineMath math="C \approx 0.714" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">実際に、この容量の近くまで符号化率を上げられるかを、調べます。ここでは、最もやさしい復号法として、「最小距離の半分以内の誤りだけを訂正する」限界距離復号を使い、それで達成できる符号化率を求めます。そのために、誤りの個数が、期待値を大きく超える確率が、小さいことを示す、二項分布の裾の評価が必要です。</p>

            <ContentBox type="lemma" title="Lemma 3.5-2 (二項分布の裾の評価)">
                <p><InlineMath math="0 < p < a < 1" /> とする。このとき、ある <InlineMath math="\rho < 1" /> が存在して、すべての <InlineMath math="n \ge 1" /> について、次が成り立つ。</p>
                <BlockMath math="\sum_{i \ge a n} \binom{n}{i} p^i (1 - p)^{n - i} \le \rho^{\,n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda > 0" /> を任意にとる。<InlineMath math="i \ge a n" /> のとき <InlineMath math="e^{\lambda (i - a n)} \ge 1" /> なので、各項に、これをかけて、すべての <InlineMath math="i" /> について足すと、次を得る。</p>
                <BlockMath math="\begin{aligned} &\sum_{i \ge a n} \binom{n}{i} \\ &\qquad \times p^i (1 - p)^{n - i} \\ &\le e^{-\lambda a n} \sum_{i=0}^{n} \binom{n}{i} \\ &\qquad \times (p e^{\lambda})^i (1 - p)^{n - i} \end{aligned}" />
                <p>二項定理から、右辺は <InlineMath math="f(\lambda)^n" />、ただし <InlineMath math="f(\lambda) = e^{-\lambda a} (1 - p + p e^{\lambda})" /> である。<InlineMath math="f(0) = 1" /> で、<InlineMath math="f'(0) = -a + p < 0" /> なので、十分小さい <InlineMath math="\lambda > 0" /> で <InlineMath math="f(\lambda) < 1" /> となる。そのような <InlineMath math="\lambda" /> を 1 つとって <InlineMath math="\rho = f(\lambda)" /> とおけばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な <InlineMath math="p, a" /> で、<InlineMath math="\rho" /> を求めてみましょう。</p>

            <ContentBox type="example" title="Example 3.5-6 (ρ の計算)">
                <p><InlineMath math="p = 0.05" />、<InlineMath math="a = 0.1" /> で、<InlineMath math="\lambda = \ln 2" /> とすると、<InlineMath math="f(\ln 2) = 2^{-0.1}(0.95 + 0.05 \times 2) = 0.933 \times 1.05 \approx 0.98" /> である。<InlineMath math="n = 100" /> では、上界は <InlineMath math="0.98^{100} \approx 0.13" /> である。誤りが 10 個以上起こる確率が、<InlineMath math="n = 100" /> で 13 ％ 以下に抑えられる。</p>
            </ContentBox>

            <p className="leading-relaxed">この補題と、漸近的な GV 限界を組み合わせて、通信路 <InlineMath math="\mathrm{BSC}(p)" /> で、誤り確率を 0 に近づけられる符号化率を求めます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-3 (限界距離復号で達成できる符号化率)">
                <p><InlineMath math="0 < p < 1/4" /> とする。<InlineMath math="R < 1 - h(2p)" /> を満たす任意の <InlineMath math="R" /> に対して、<InlineMath math="\mathrm{BSC}(p)" /> で、符号化率が <InlineMath math="R" /> 以上、誤り確率が <InlineMath math="n \to \infty" /> で 0 に収束する符号の列が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R < 1 - h(2p)" /> なので、<InlineMath math="R < 1 - h(2p + 3\varepsilon)" /> かつ <InlineMath math="2p + 3\varepsilon < 1/2" /> となる <InlineMath math="\varepsilon > 0" /> がある（<InlineMath math="h" /> の連続性）。<InlineMath math="\delta = 2p + 3\varepsilon" /> とし、Theorem 3.5-1 で、相対距離 <InlineMath math="\delta" /> 以上、符号化率 <InlineMath math="1 - h(\delta) > R" /> の符号 <InlineMath math="C_n" /> を、各長さ <InlineMath math="n" /> でとる。</p>
                <p className="mt-2"><InlineMath math="t = \lfloor (p + \varepsilon) n \rfloor" /> とおく。<InlineMath math="C_n" /> の最小距離は <InlineMath math="\delta n \ge 2 (p + \varepsilon) n + \varepsilon n \ge 2t + 1" />（<InlineMath math="\varepsilon n \ge 1" /> となる大きい <InlineMath math="n" /> で）なので、<InlineMath math="C_n" /> は <InlineMath math="t" /> 重誤り訂正符号である（Theorem 1.3-1）。距離 <InlineMath math="t" /> 以内の符号語があればそれに復号する、という復号を行うと、誤りの個数が <InlineMath math="t" /> 以下のとき、必ず正しく復号できる。</p>
                <p className="mt-2">誤り確率は、誤りの個数が <InlineMath math="t + 1 > (p + \varepsilon) n" /> 個以上になる確率で抑えられる。誤りの個数は、各記号が独立に確率 <InlineMath math="p" /> で反転するので、二項分布に従う。Lemma 3.5-2 を <InlineMath math="a = p + \varepsilon" /> で使うと、この確率は <InlineMath math="\rho^n" />（<InlineMath math="\rho < 1" />）以下であり、<InlineMath math="n \to \infty" /> で 0 に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理が保証する符号化率を、実際の容量と比べてみましょう。</p>

            <ContentBox type="example" title="Example 3.5-7 (達成できる符号化率と容量の比較)">
                <p><InlineMath math="p = 0.05" /> のとき、Theorem 3.5-3 が保証する符号化率は、<InlineMath math="1 - h(0.1) \approx 1 - 0.469 = 0.531" /> 未満である。一方、通信路容量は <InlineMath math="C(0.05) \approx 0.714" />（Example 3.5-5）なので、限界距離復号だけでは、容量の約 74 ％ までしか届かない。容量そのものまで届くには、受信語に近い符号語を、距離の限界を超えて探す、最尤復号が必要になる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="容量に届く証明と明示的な符号">
                <p>実際には、符号化率が容量 <InlineMath math="1 - h(p)" /> に任意に近い、誤り確率が 0 に収束する符号が存在します（シャノンの通信路符号化定理）。この証明では、ランダムな符号と、最尤復号（またはそれに近い復号）を使います。その具体的な構成と、多項式時間で動く復号法は、長く未解決でしたが、1960 年代の連接符号（フォーニー）や、2009 年のアリカンの極符号などで、実現されています。第 5、6 章の BCH 符号とリード＝ソロモン符号は、そのような実用符号の構成要素です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ハミング球の体積をエントロピー関数で評価し、漸近的な GV 限界を導いて、符号が存在する領域の見取り図を描きました。さらに、通信路容量との接続を、限界距離復号の場合に調べました。次の章からは、これらの限界に近い符号を、有限体の代数を使って、具体的に構成する方法に進みます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>体積はエントロピー関数で <InlineMath math="V_q(n, \lfloor \delta n \rfloor) \le q^{n H_q(\delta)}" /> と押さえられる（Lemma 3.5-1）。</li>
                    <li>漸近的 GV 限界は <InlineMath math="R \ge 1 - H_q(\delta)" /> で、シングルトン限界とプロットキン限界が上からの限界である（Theorem 3.5-1、Theorem 3.5-2）。</li>
                    <li><InlineMath math="\mathrm{BSC}(p)" /> の容量は <InlineMath math="1 - h(p)" /> である（Definition 3.5-2）。</li>
                    <li>限界距離復号で、<InlineMath math="R < 1 - h(2p)" /> までは、誤り確率を 0 に近づけられる（Theorem 3.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
