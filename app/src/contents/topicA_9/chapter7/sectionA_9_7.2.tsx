import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA9g } from '../figures/Figures';

export default function LinearConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、凸で滑らかな関数に対する最急降下法の誤差が、<InlineMath math="1/k" /> の速さで減ることを示しました。目的関数が、さらに強凸であれば、誤差は、反復ごとに一定の割合で縮み、指数関数的に減ります。この節では、これを証明します。また、2 次関数では、ステップ幅を最適に選ぶと、収束の速さがどうなるかも調べます。</p>

            <p className="leading-relaxed">鍵になるのは、Definition 5.2-1 で導入した条件数 <InlineMath math="\kappa = L/m" /> です。収束の速さは、この比だけで決まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強凸関数での線形収束</h2>

            <p className="leading-relaxed">指数関数的な収束に、最適化の分野で使われる名前を付けます。誤差の列が、毎回一定の割合で縮むことを、線形収束といいます。片対数のグラフで、直線になることに由来する名前です。</p>

            <ContentBox type="definition" title="Definition 7.2-1 (線形収束)">
                <p>誤差を表す非負の数列 <InlineMath math="e_k" /> が、ある定数 <InlineMath math="\rho \in (0, 1)" /> について、次を満たすとき、<InlineMath math="e_k" /> は<b>線形収束</b>（linear convergence）するといい、<InlineMath math="\rho" /> を<b>収束率</b>という。</p>
                <BlockMath math="e_{k+1} \le \rho \, e_k \quad (k = 0, 1, 2, \ldots)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (線形収束の例)">
                <p>Example 7.1-1 では、<InlineMath math="e_k = f(x_k) - f(x^{*}) = 8 (9/16)^k" /> で、<InlineMath math="e_{k+1} = (9/16) e_k" /> である。よって、収束率 <InlineMath math="9/16" /> の線形収束である。一方、<InlineMath math="e_k = 1/k" /> は、<InlineMath math="e_{k+1}/e_k = k/(k+1) \to 1" /> なので、どんな <InlineMath math="\rho < 1" /> についても、線形収束ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">強凸関数が最小点をもつこと、そして、関数値の誤差と、勾配の大きさ、最小点までの距離との関係を、先に証明します。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (強凸関数の性質)">
                <p><InlineMath math="f" /> が <InlineMath math="m" />-強凸ならば、<InlineMath math="f" /> は、ただ 1 つの最小点 <InlineMath math="x^{*}" /> をもち、すべての <InlineMath math="x" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \|\nabla f(x)\|^2 &\ge 2m \left( f(x) - f(x^{*}) \right) \\ \tfrac{m}{2} \|x - x^{*}\|^2 &\le f(x) - f(x^{*}) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：Definition 5.2-1 の強凸性の不等式で、<InlineMath math="x = 0" /> とおくと、<InlineMath math="f(y) \ge f(0) + \nabla f(0)^{\top} y + \tfrac{m}{2} \|y\|^2" /> で、<InlineMath math="\|y\| \to \infty" /> のとき <InlineMath math="f(y) \to \infty" /> である。よって、<InlineMath math="f(0)" /> 以下の部分は、有界閉集合で、連続関数 <InlineMath math="f" /> は、そこで最小値をとる（最大値・最小値の定理）。これが全体の最小点で、<InlineMath math="\nabla f(x^{*}) = 0" /> である。</p>
                <p className="mt-2">2 つ目の不等式：強凸性の不等式で <InlineMath math="x = x^{*}" />、<InlineMath math="y = x" /> とおくと、<InlineMath math="f(x) \ge f(x^{*}) + \tfrac{m}{2} \|x - x^{*}\|^2" /> である。これは、最小点の一意性も与える。</p>
                <p className="mt-2">1 つ目の不等式：強凸性の不等式で、<InlineMath math="y = x^{*}" /> とおくと、次を得る。</p>
                <BlockMath math="f(x^{*}) \ge f(x) + \nabla f(x)^{\top} d + \tfrac{m}{2} \|d\|^2, \quad d = x^{*} - x" />
                <p className="mt-2">右辺を、任意の <InlineMath math="d" /> で最小化すると、最小点は <InlineMath math="d = -\nabla f(x)/m" /> で、最小値は <InlineMath math="f(x) - \|\nabla f(x)\|^2 / (2m)" /> である。したがって、<InlineMath math="f(x^{*}) \ge f(x) - \|\nabla f(x)\|^2/(2m)" /> となり、整理すると主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、最急降下法の線形収束を、証明できます。降下補題で、関数値が、勾配の大きさの 2 乗だけ減ることが分かっています。その勾配が、誤差の大きさの定数倍以上であることが、Proposition 7.2-1 から分かります。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (強凸関数の最急降下法)">
                <p><InlineMath math="f" /> が <InlineMath math="m" />-強凸かつ <InlineMath math="L" />-滑らかであるとする。ステップ幅 <InlineMath math="\alpha_k = 1/L" /> の最急降下法について、次が成り立つ。</p>
                <BlockMath math="f(x_k) - f(x^{*}) \le \left( 1 - \frac{m}{L} \right)^k \left( f(x_0) - f(x^{*}) \right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 7.1-1 と、Proposition 7.2-1 の 1 つ目の不等式により、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} f(x_{k+1}) &\le f(x_k) - \frac{1}{2L} \|\nabla f(x_k)\|^2 \\ &\le f(x_k) - \frac{m}{L} \left( f(x_k) - f(x^{*}) \right) \end{aligned}" />
                <p className="mt-2">両辺から <InlineMath math="f(x^{*})" /> を引くと、<InlineMath math="f(x_{k+1}) - f(x^{*}) \le (1 - m/L) (f(x_k) - f(x^{*}))" /> である。これを <InlineMath math="k" /> 回繰り返すと、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">点列そのものも、最小点に線形収束します。</p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (点列の収束)">
                <p>Theorem 7.2-1 の仮定のもとで、次が成り立つ。</p>
                <BlockMath math="\|x_k - x^{*}\|^2 \le \frac{2}{m} \left( 1 - \frac{m}{L} \right)^k \left( f(x_0) - f(x^{*}) \right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 7.2-1 の 2 つ目の不等式と、Theorem 7.2-1 を、合わせると得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理から、必要な反復の回数が見積もれます。<InlineMath math="(1 - 1/\kappa)^k \le e^{-k/\kappa}" /> なので、誤差を <InlineMath math="\varepsilon" /> 以下にするには、<InlineMath math="k \ge \kappa \log ((f(x_0) - f(x^{*}))/\varepsilon)" /> 回で足ります。反復の回数は、条件数に比例し、精度の桁数に対しては、対数でしか増えません。具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.2-2 (反復回数の見積り)">
                <p>Example 7.1-1 の関数は、<InlineMath math="m = 1" />、<InlineMath math="L = 4" />、<InlineMath math="\kappa = 4" /> で、<InlineMath math="f(x_0) - f(x^{*}) = 10" /> である。Theorem 7.2-1 の上界は <InlineMath math="10 (3/4)^k" /> で、<InlineMath math="10 (3/4)^k \le 10^{-6}" /> となるのは、<InlineMath math="k \ge \ln (10^7) / \ln (4/3) \approx 56.03" /> より、<InlineMath math="k \ge 57" /> のときである。実際の収束は、Example 7.2-1 のとおり、<InlineMath math="8 (9/16)^k" /> で、より速い。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2 次関数での最適なステップ幅</h2>

            <p className="leading-relaxed">Theorem 7.2-1 のステップ幅 <InlineMath math="1/L" /> は、安全な値ですが、最良とは限りません。目的関数が 2 次関数のときは、誤差の変化を、行列の固有値で、正確に書けるので、最良のステップ幅を決められます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (2 次関数のステップ幅)">
                <p><InlineMath math="f(x) = \tfrac{1}{2} x^{\top} Q x - q^{\top} x" />（<InlineMath math="Q" /> は対称な正定値行列、最小固有値 <InlineMath math="m" />、最大固有値 <InlineMath math="L" />）に、固定ステップ幅 <InlineMath math="\alpha" /> の最急降下法を適用する。最小点を <InlineMath math="x^{*} = Q^{-1} q" /> とすると、次が成り立つ。</p>
                <BlockMath math="\|x_{k+1} - x^{*}\| \le \max \{ |1 - \alpha m|, \, |1 - \alpha L| \} \, \|x_k - x^{*}\|" />
                <p>右辺の係数は、<InlineMath math="\alpha = 2/(m + L)" /> のとき最小で、その値は、次のとおりである。</p>
                <BlockMath math="\frac{L - m}{L + m} = \frac{\kappa - 1}{\kappa + 1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\nabla f(x) = Q x - q = Q (x - x^{*})" /> なので、<InlineMath math="x_{k+1} - x^{*} = (I - \alpha Q)(x_k - x^{*})" /> である。<InlineMath math="I - \alpha Q" /> は対称行列で、固有値は、<InlineMath math="Q" /> の固有値 <InlineMath math="\lambda_i \in [m, L]" /> を使って <InlineMath math="1 - \alpha \lambda_i" /> と書ける。その作用素ノルムは、固有値の絶対値の最大値 <InlineMath math="\displaystyle \max_i |1 - \alpha \lambda_i|" /> である。<InlineMath math="\lambda \mapsto |1 - \alpha \lambda|" /> は凸関数なので、区間 <InlineMath math="[m, L]" /> での最大値は、端点でとられ、1 つ目の不等式を得る。</p>
                <p className="mt-2">最小化：<InlineMath math="\alpha \le 2/(m+L)" /> のとき、<InlineMath math="1 - \alpha m \ge 1 - 2m/(m+L) = (L-m)/(L+m)" /> である。<InlineMath math="\alpha \ge 2/(m+L)" /> のとき、<InlineMath math="\alpha L - 1 \ge (L-m)/(L+m)" /> である。どちらの場合も、係数は <InlineMath math="(L-m)/(L+m)" /> 以上で、<InlineMath math="\alpha = 2/(m+L)" /> のとき、等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.2-2 を、Example 7.1-1 の関数に適用します。</p>

            <ContentBox type="example" title="Example 7.2-3 (最適なステップ幅)">
                <p><InlineMath math="Q = \operatorname{diag}(1, 4)" /> では、<InlineMath math="m = 1" />、<InlineMath math="L = 4" /> で、最適なステップ幅は <InlineMath math="2/5" />、係数は <InlineMath math="3/5" /> である。<InlineMath math="I - Q \cdot 2/5 = \operatorname{diag}(3/5, -3/5)" /> なので、<InlineMath math="x_0 = (4, 1)" /> から、<InlineMath math="x_k = (4 (3/5)^k, \, (-3/5)^k)" /> で、<InlineMath math="\|x_k\| = \sqrt{17} \, (3/5)^k" /> である。ステップ幅 <InlineMath math="1/L = 1/4" /> のときの係数は <InlineMath math="3/4" /> で、最適なステップ幅のほうが、速く収束する。</p>
            </ContentBox>

            <Figure label="Figure 7.2-1" caption={<>行列 <InlineMath math="Q = \operatorname{diag}(1, 4)" /> の 2 次関数に、ステップ幅 <InlineMath math="2/5" /> の最急降下法を、初期点 <InlineMath math="(4, 1)" /> から適用したときの点列。点列は、最小点の周りをジグザグに進む。</>}>
                <FigA9g />
            </Figure>

            <p className="leading-relaxed">収束の速さと条件数の関係を、備考にまとめます。</p>

            <ContentBox type="remark" title="条件数と収束の速さ">
                <p>最適なステップ幅でも、収束率は <InlineMath math="(\kappa - 1)/(\kappa + 1) = 1 - 2/(\kappa + 1)" /> で、<InlineMath math="\kappa" /> が大きいと、1 に近くなります。たとえば <InlineMath math="\kappa = 100" /> では、収束率が約 0.98 で、誤差を 10 分の 1 にするのに、約 115 回の反復が必要です。最急降下法の反復回数は <InlineMath math="O(\kappa \log (1/\varepsilon))" /> で、条件数に比例します。次の節の共役勾配法や、その次の加速勾配法では、反復回数が <InlineMath math="O(\sqrt{\kappa} \log (1/\varepsilon))" /> に改善されます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、強凸性のもとで、最急降下法が線形収束することを示しました。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="m" />-強凸関数は最小点を 1 つだけもち、<InlineMath math="\|\nabla f\|^2 \ge 2m (f - f^{*})" /> を満たす。</li>
                    <li><InlineMath math="m" />-強凸かつ <InlineMath math="L" />-滑らかな関数の最急降下法（ステップ幅 <InlineMath math="1/L" />）は、収束率 <InlineMath math="1 - m/L" /> で線形収束する。</li>
                    <li>2 次関数では、ステップ幅 <InlineMath math="2/(m+L)" /> が最良で、収束率は <InlineMath math="(\kappa - 1)/(\kappa + 1)" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
