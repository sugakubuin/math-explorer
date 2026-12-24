import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigBrownianBridge } from '../figures/Figures';

export default function EllipticSPDEAndStationaryDistributions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">時間を含まない確率的な方程式、つまり、楕円型作用素を、ノイズで摂動（せつどう、perturbation）した方程式を考えます。解は、時間の発展ではなく、空間のガウス確率場になり、場の量子論のガウス自由場にあたります。この節では、解が存在する条件を、空間の次元で表し、熱方程式の定常状態と、楕円型方程式のガウス場が、どう結びつくかを見ます。</p>

            <p className="leading-relaxed">この結びつきは、確率的量子化（パリージ＝ウー）とよばれる考え方の、最も簡単な場合です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楕円型の確率的方程式</h2>

            <ContentBox type="definition" title="Definition 6.2-1 (楕円型 SPDE)">
                <p><InlineMath math="L" /> を、固有値 <InlineMath math="\lambda_k > 0" />、固有関数 <InlineMath math="e_k" /> をもつ、<InlineMath math="H" /> 上の自己共役な正の作用素（たとえば、ディリクレ条件の <InlineMath math="-\partial_x^2" />）とし、<InlineMath math="\eta" /> を、<InlineMath math="H" /> 上の（円柱）ガウス雑音（白色雑音）とする。次の方程式を<b>楕円型の確率的偏微分方程式</b>という。</p>
                <BlockMath math="Lu = \eta, \qquad u = L^{-1}\eta" />
                <p>解 <InlineMath math="u" /> は、平均 <InlineMath math="0" /> のガウス確率場で、共分散作用素は <InlineMath math="L^{-2}" /> である。固有関数展開では、<InlineMath math="\displaystyle u = \displaystyle\sum_k\lambda_k^{-1}\eta_ke_k" />（<InlineMath math="\eta_k" /> は独立な標準正規）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (1 次元の楕円型方程式)">
                <p><InlineMath math="H = L^2(0, \pi)" />、<InlineMath math="L = -\partial_x^2" />（ディリクレ条件）、<InlineMath math="\lambda_k = k^2" /> とする。<InlineMath math="\displaystyle E\|u\|_{L^2}^2 = \displaystyle\sum_k\lambda_k^{-2} = \sum_k\frac{1}{k^4} = \frac{\pi^4}{90} \approx 1.0823" /> で、有限である。<InlineMath math="u" /> は、微分方程式 <InlineMath math="-u'' = \eta" />（白色雑音）の解で、<InlineMath math="u'" /> がブラウン運動、<InlineMath math="u" /> がその積分にあたる。</p>
            </ContentBox>

            <p className="leading-relaxed">次元が上がると、条件は厳しくなります。</p>

            <p className="leading-relaxed">楕円型の問題では、解がどの空間に入るかが、空間次元に強く依存します。固有値の増大の速さと、ノイズの固有値の減衰の速さを比べて、級数の収束を確かめることが、次元の条件の本質です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (楕円型方程式の解の存在)">
                <p><InlineMath math="L = -\Delta" />（トーラス <InlineMath math="\mathbb{T}^d = [0, 1]^d" /> 上、定数モードを除く）とし、<InlineMath math="\eta" /> を白色雑音とする。このとき、<InlineMath math="u = L^{-1}\eta" /> が <InlineMath math="L^2" /> に値をもつ（<InlineMath math="E\|u\|^2 < \infty" />）ための必要十分条件は、<InlineMath math="d \le 3" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>固有値は <InlineMath math="\lambda_k = 4\pi^2|k|^2" />（<InlineMath math="k \in \mathbb{Z}^d \setminus \{0\}" />）である。<InlineMath math="\displaystyle E\|u\|^2 = \displaystyle\sum_{k \ne 0}\lambda_k^{-2} = \dfrac{1}{16\pi^4}\sum_{k \ne 0}|k|^{-4}" /> である。この格子和は、積分 <InlineMath math="\displaystyle\int_{|x| \ge 1}|x|^{-4}\,dx = c_d\int_1^\infty r^{d - 5}\,dr" /> と同様に収束・発散し、<InlineMath math="d - 5 < -1" />、つまり <InlineMath math="d < 4" /> のとき、かつそのときに限り収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.2-1 は一般的な主張なので、具体例で感触をつかみます。「次元と収束の数値」を見ます。</p>

            <ContentBox type="example" title="Example 6.2-2 (次元と収束の数値)">
                <p><InlineMath math="d = 2" /> のトーラスで、<InlineMath math="\displaystyle\sum_{k \ne 0}\frac{1}{(4\pi^2|k|^2)^2} = \frac{1}{16\pi^4}\sum_{k \ne 0}|k|^{-4}" /> は、約 <InlineMath math="0.003867" /> である（<InlineMath math="|k_i| \le 400" /> の和）。<InlineMath math="d = 3" /> では、<InlineMath math="\displaystyle\sum|k|^{-4}" /> は収束するが、<InlineMath math="d = 4" /> では、<InlineMath math="\displaystyle\sum|k|^{-4}" /> が、<InlineMath math="\displaystyle\int^\infty r^{-1}\,dr" /> のように対数発散する。<InlineMath math="d = 4" /> は、<InlineMath math="\Phi^4" /> 方程式の臨界次元（Example 5.6-1）と同じである。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス自由場と確率的量子化</h2>

            <p className="leading-relaxed">楕円型方程式の解 <InlineMath math="L^{-1}\eta" /> の共分散は <InlineMath math="L^{-2}" /> ですが、場の量子論で重要なのは、共分散が <InlineMath math="L^{-1}" /> のガウス場（ガウス自由場）です。</p>

            <p className="leading-relaxed">共分散が <InlineMath math="L^{-1}" /> のガウス場は、場の量子論の自由場にあたり、ガウス自由場と呼ばれます。1 次元では、ブラウン橋と一致します。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (ガウス自由場)">
                <p>共分散作用素が <InlineMath math="L^{-1}" /> のガウス測度 <InlineMath math="\mu_L = N(0, L^{-1})" /> を、<b>ガウス自由場</b>（Gaussian free field）という。<InlineMath math="L^2" /> に値をもつための必要十分条件は、<InlineMath math="\displaystyle \mathrm{Tr}\,L^{-1} = \displaystyle\sum_k\lambda_k^{-1} < \infty" /> である（Theorem 1.1-1）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 (1 次元のガウス自由場はブラウン橋)">
                <p><InlineMath math="L = -\partial_x^2" />（<InlineMath math="(0, \pi)" />、ディリクレ条件）のとき、<InlineMath math="\mu_L" /> の共分散関数（グリーン関数）は <InlineMath math="G(x, y) = \dfrac{\min(x, y)(\pi - \max(x, y))}{\pi}" /> である。これは、区間 <InlineMath math="[0, \pi]" /> 上のブラウン橋の共分散で、<InlineMath math="u" /> は、ブラウン橋である。中点 <InlineMath math="x = \pi/2" /> での分散は、<InlineMath math="G(\pi/2, \pi/2) = \dfrac{(\pi/2)(\pi/2)}{\pi} = \dfrac{\pi}{4} \approx 0.7854" /> で、固有関数展開 <InlineMath math="\displaystyle\sum_k\frac{2}{\pi}\frac{\sin^2(k\pi/2)}{k^2} = \frac{2}{\pi}\cdot\frac{\pi^2}{8}" /> に一致する。<InlineMath math="\displaystyle \mathrm{Tr}\,L^{-1} = \displaystyle\sum_kk^{-2} = \frac{\pi^2}{6} \approx 1.645 = E\|u\|^2" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>Example 6.2-3 のガウス自由場（ブラウン橋）の分散 <InlineMath math="G(x, x) = x(\pi - x)/\pi" /> を、<InlineMath math="x \in [0, \pi]" /> の関数として描いた図。中点 <InlineMath math="x = \pi/2" /> で最大値 <InlineMath math="\pi/4 \approx 0.7854" /> をとり、両端でディリクレ条件により <InlineMath math="0" /> になる。</>}>
                <FigBrownianBridge />
            </Figure>

            <p className="leading-relaxed">ガウス自由場は、確率的な熱方程式の定常分布として現れます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (確率的量子化)">
                <p><InlineMath math="\mathrm{Tr}\,L^{-1} < \infty" /> とする。方程式 <InlineMath math="dX = -LX\,dt + \sqrt{2}\,dW" />（<InlineMath math="W" /> は <InlineMath math="H" /> 上の円柱ウィーナー過程で、各モードに独立なブラウン運動 <InlineMath math="\beta_k" /> をもつ）の解は <InlineMath math="H" /> に値をもち、その不変な（定常）分布は <InlineMath math="N(0, L^{-1})" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各モード <InlineMath math="x_k = \langle X, e_k\rangle" /> は、<InlineMath math="dx_k = -\lambda_kx_k\,dt + \sqrt{2}\,d\beta_k" /> を満たす（オルンシュタイン＝ウーレンベック過程）。<InlineMath math="\displaystyle x_k(t) = e^{-\lambda_kt}x_k(0) + \sqrt{2}\displaystyle\int_0^te^{-\lambda_k(t-s)}\,d\beta_k(s)" /> で、第 2 項の分散は <InlineMath math="2\cdot\dfrac{1 - e^{-2\lambda_kt}}{2\lambda_k} = \dfrac{1 - e^{-2\lambda_kt}}{\lambda_k}" /> である。<InlineMath math="x_k(0) \sim N(0, \lambda_k^{-1})" /> のとき、<InlineMath math="x_k(t)" /> の分散は、<InlineMath math="e^{-2\lambda_kt}\lambda_k^{-1} + \dfrac{1 - e^{-2\lambda_kt}}{\lambda_k} = \lambda_k^{-1}" /> で不変である。モードは独立なので、積測度 <InlineMath math="N(0, L^{-1})" /> が不変である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Theorem 6.2-2 の結論を確かめてみましょう。次の例（確率的量子化の数値）です。</p>

            <ContentBox type="example" title="Example 6.2-4 (確率的量子化の数値)">
                <p><InlineMath math="L = -\partial_x^2" />（<InlineMath math="(0, \pi)" />）、<InlineMath math="k = 1" /> のモードで、<InlineMath math="dx_1 = -x_1\,dt + \sqrt{2}\,d\beta_1" /> とする。定常分散は <InlineMath math="1/\lambda_1 = 1" /> である。<InlineMath math="x_1(0) = 0" /> から出発すると、分散は <InlineMath math="1 - e^{-2t}" /> で、<InlineMath math="t = 1" /> のとき <InlineMath math="0.8647" />、<InlineMath math="t = 3" /> のとき <InlineMath math="0.9975" /> で、<InlineMath math="1" /> に収束する。<InlineMath math="k = 2" /> では、定常分散 <InlineMath math="1/4" />、<InlineMath math="t = 1" /> で <InlineMath math="\dfrac{1 - e^{-8}}{4} \approx 0.2499" /> で、ほぼ収束する。高い周波数のモードほど、平衡への緩和が速い。</p>
            </ContentBox>

            <p className="leading-relaxed">「楕円型方程式と熱方程式の結びつき」について、ここで補足を加えます。</p>

            <ContentBox type="remark" title="楕円型方程式と熱方程式の結びつき">
                <p>楕円型の方程式 <InlineMath math="Lu = \eta" /> の解（共分散 <InlineMath math="L^{-2}" />）と、熱方程式の定常状態（共分散 <InlineMath math="L^{-1}" />）は、異なるガウス場です。後者は、場の量子論のガウス自由場にあたり、<InlineMath math="\Phi^4" /> 方程式（§5.1）の線形部分の定常分布です。Theorem 6.2-2 は、場の量子論の測度を、確率微分方程式の定常分布として実現する、確率的量子化の最も簡単な場合です。<InlineMath math="d = 2" /> の <InlineMath math="\Phi^4" /> 方程式の不変測度は、ガウス自由場にウィック冪の指数の重みをつけた測度で、<InlineMath math="\Phi^4_2" /> 場の量子論の測度に一致します。</p>
                <p>次の節では、非線形な方程式で、不変測度が存在することを示すための、一般的な方法を述べます。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、「楕円型方程式と熱方程式の結びつき」を含むこの節の内容を、短くまとめます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>楕円型 SPDE <InlineMath math="Lu = \eta" /> の解は、共分散 <InlineMath math="L^{-2}" /> のガウス場である。トーラス上の白色雑音では、<InlineMath math="L^2" /> に値をもつ条件は <InlineMath math="d \le 3" /> である。</li>
                    <li>ガウス自由場 <InlineMath math="N(0, L^{-1})" /> は、<InlineMath math="\mathrm{Tr}\,L^{-1} < \infty" /> のとき <InlineMath math="L^2" /> の測度で、1 次元ではブラウン橋である。中点での分散は <InlineMath math="\pi/4" />、<InlineMath math="E\|u\|^2 = \pi^2/6" /> である。</li>
                    <li>確率的量子化: <InlineMath math="dX = -LX\,dt + \sqrt{2}\,dW" /> の定常分布は <InlineMath math="N(0, L^{-1})" /> で、モードごとの OU 過程の分散 <InlineMath math="e^{-2\lambda_kt}\lambda_k^{-1} + (1 - e^{-2\lambda_kt})/\lambda_k = \lambda_k^{-1}" /> から従う。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
