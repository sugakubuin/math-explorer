import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigPointVariance } from '../figures/Figures';

export default function AdditiveNoiseHeatEquation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 3 章までで、解の概念と、そのあいだの関係を整えました。この章では、具体的な方程式で、解の存在、一意性、正則性を調べます。最初に、最も基本的な、加法的ノイズをもつ熱方程式を取り上げます。この方程式では、解が確率コンボリューションとして明示的に書け、前の章で導入した道具が、そのまま使えます。</p>

            <p className="leading-relaxed">ここでは、区間 <InlineMath math="(0, \pi)" /> 上のディリクレ条件の熱方程式を考え、解の各点での分散を、具体的な級数として計算します。この計算は、以降の節で、解の連続性とヘルダー正則性を調べる出発点になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">方程式と解の表示</h2>

            <ContentBox type="definition" title="Definition 4.1-1 (加法的ノイズの熱方程式)">
                <p><InlineMath math="H = L^2(0, \pi)" />、<InlineMath math="e_k(x) = \sqrt{2/\pi}\,\sin kx" />、<InlineMath math="A = \dfrac{\partial^2}{\partial x^2}" />（ディリクレ条件）、<InlineMath math="Ae_k = -k^2e_k" /> とする。<InlineMath math="Q" /> を <InlineMath math="Qe_k = q_ke_k" />（<InlineMath math="q_k \ge 0" />）で定まる作用素とし、<InlineMath math="W" /> を <InlineMath math="Q" />-ウィーナー過程とする。次の方程式を<b>加法的ノイズの熱方程式（stochastic heat equation with additive noise）</b>という。</p>
                <BlockMath math="dX(t) = AX(t)\,dt + dW(t), \qquad X(0) = 0" />
                <p>形式的には、<InlineMath math="\dfrac{\partial u}{\partial t} = \dfrac{\partial^2u}{\partial x^2} + \dot{W}" /> に対応する。<InlineMath math="q_k = 1" /> のときは、時空白色雑音で駆動される熱方程式である（Example 3.1-2）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (係数の列と解の成分)">
                <p><InlineMath math="q_k = 1" />（白色雑音）のとき、<InlineMath math="x_k(t) = \langle X(t), e_k \rangle" /> は、Example 3.3-1 のとおり、<InlineMath math="\displaystyle x_k(t) = \displaystyle\int_0^te^{-k^2(t-s)}\, d\beta_k(s)" /> で、平均 <InlineMath math="0" />、分散 <InlineMath math="\dfrac{1 - e^{-2k^2t}}{2k^2}" /> の正規分布に従い、<InlineMath math="k" /> について互いに独立である。<InlineMath math="t = 0.1" /> のとき、<InlineMath math="k = 1, 2, 3" /> の分散は、<InlineMath math="0.0906,\ 0.0688,\ 0.0464" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">解の一意の存在は、Proposition 3.2-1 でわかっています。条件の確認を、この方程式で行います。</p>

            <p className="leading-relaxed">マイルド解は確率コンボリューションで書けるので、存在の条件は、<InlineMath math="E\|W_A(t)\|^2" /> の有限性に帰着します。係数 <InlineMath math="q_k" /> が小さいほど、高いモードのノイズが弱まり、条件が成り立ちやすくなります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (マイルド解の存在条件)">
                <p>加法的ノイズの熱方程式のマイルド解 <InlineMath math="\displaystyle X(t) = W_A(t) = \displaystyle\int_0^te^{(t-s)A}\, dW(s)" /> が <InlineMath math="H" /> 値の過程として存在するための必要十分条件は、次である。</p>
                <BlockMath math="\sum_{k=1}^\infty\frac{q_k}{k^2} < \infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.4-1 の条件は、<InlineMath math="\displaystyle\int_0^T\|S(r)Q^{1/2}\|_{HS}^2\, dr < \infty" /> であった。<InlineMath math="S(r)Q^{1/2}" /> の基底 <InlineMath math="e_k" /> への作用は <InlineMath math="e^{-k^2r}\sqrt{q_k}\,e_k" /> なので、<InlineMath math="\displaystyle \|S(r)Q^{1/2}\|_{HS}^2 = \displaystyle\sum_ke^{-2k^2r}q_k" /> である。これを <InlineMath math="[0, T]" /> で積分すると、<InlineMath math="\displaystyle\sum_kq_k\frac{1 - e^{-2k^2T}}{2k^2}" /> になる。<InlineMath math="k" /> が大きいとき <InlineMath math="1 - e^{-2k^2T} \to 1" /> なので、有限であることは <InlineMath math="\displaystyle\sum_kq_k/k^2 < \infty" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 4.1-1 は一般的な主張なので、具体例で感触をつかみます。「白色雑音の場合」を見ます。</p>

            <ContentBox type="example" title="Example 4.1-2 (白色雑音の場合)">
                <p><InlineMath math="q_k = 1" /> のとき、<InlineMath math="\displaystyle\sum_k\frac{1}{k^2} = \frac{\pi^2}{6} < \infty" /> なので、条件を満たす。これは、1 次元では、白色雑音で駆動される熱方程式のマイルド解が <InlineMath math="L^2(0, \pi)" /> 値の過程として存在することを意味する（Proposition 3.1-2 の <InlineMath math="d = 1" />）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">各点での分散</h2>

            <p className="leading-relaxed">解 <InlineMath math="X(t)" /> は、<InlineMath math="L^2(0, \pi)" /> の元ですが、1 次元では、各点 <InlineMath math="x" /> での値 <InlineMath math="X(t, x)" /> も意味をもちます。その分散を計算します。</p>

            <p className="leading-relaxed"><InlineMath math="L^2(0, \pi)" /> での有限性は、解が各点で意味をもつことまでは保証しません。各点 <InlineMath math="x" /> での値を考えるために、各点での分散を、固有関数の展開から直接計算します。次の命題で、その式を与えます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (各点での分散)">
                <p><InlineMath math="q_k = 1" /> のとき、各 <InlineMath math="t > 0" />、<InlineMath math="x \in (0, \pi)" /> について、次が成り立つ。</p>
                <BlockMath math="E|X(t, x)|^2 = \sum_{k=1}^\infty\frac{2}{\pi}\sin^2(kx)\,\frac{1 - e^{-2k^2t}}{2k^2}" />
                <p>この値は有限で、<InlineMath math="t" /> について単調に増加し、<InlineMath math="t \to \infty" /> で、定常分散 <InlineMath math="\displaystyle\sum_k\frac{1}{\pi k^2}\sin^2(kx)" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle X(t, x) = \displaystyle\sum_kx_k(t)e_k(x)" /> で、<InlineMath math="x_k" /> は独立な正規確率変数なので、分散は成分の分散の和である。<InlineMath math="e_k(x)^2 = \dfrac{2}{\pi}\sin^2kx" /> と、Example 4.1-1 の分散を代入すると、式が得られる。各項は <InlineMath math="\dfrac{1}{\pi k^2}" /> 以下なので、和は有限である。各項は <InlineMath math="t" /> について増加するので、和も増加し、<InlineMath math="t \to \infty" /> で <InlineMath math="e^{-2k^2t} \to 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Proposition 4.1-2 の結論を確かめてみましょう。次の例（中点での分散）です。</p>

            <ContentBox type="example" title="Example 4.1-3 (中点での分散)">
                <p><InlineMath math="x = \pi/2" /> のとき、<InlineMath math="\sin^2(k\pi/2)" /> は <InlineMath math="k" /> が奇数のとき <InlineMath math="1" />、偶数のとき <InlineMath math="0" /> である。<InlineMath math="t = 0.01,\ 0.1,\ 1" /> のとき、分散は、それぞれ約 <InlineMath math="0.0399,\ 0.1261,\ 0.3496" /> で、定常値は <InlineMath math="\displaystyle \dfrac{1}{\pi}\displaystyle\sum_{k\text{ 奇}}\frac{1}{k^2} = \dfrac{1}{\pi}\cdot\frac{\pi^2}{8} = \dfrac{\pi}{8} \approx 0.3927" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>白色雑音の熱方程式の中点 <InlineMath math="x = \pi/2" /> での分散 <InlineMath math="E|X(t, \pi/2)|^2" />（Example 4.1-3）。<InlineMath math="t = 0.01,\ 0.1,\ 1" /> での値 <InlineMath math="0.0399,\ 0.1261,\ 0.3496" /> を点で示し、定常値 <InlineMath math="\pi/8 \approx 0.3927" /> を破線で示した。</>}>
                <FigPointVariance />
            </Figure>

            <p className="leading-relaxed">時刻が小さいとき、分散は <InlineMath math="\sqrt{t}" /> のオーダーで増えます。この様子を、無限領域の場合と比べると、次のようになります。</p>

            <ContentBox type="remark" title="熱核と分散の関係">
                <p>区間 <InlineMath math="(0, \pi)" /> を、全空間 <InlineMath math="\mathbb{R}" /> に置き換えると、白色雑音の熱方程式の解の分散は、熱核 <InlineMath math="p_s(x) = \dfrac{1}{\sqrt{4\pi s}}e^{-x^2/(4s)}" /> の <InlineMath math="L^2" /> ノルムの 2 乗の時間積分で、<InlineMath math="\displaystyle\int_0^t\int p_s(x)^2\,dx\,ds = \int_0^t\frac{1}{\sqrt{8\pi s}}\,ds = \sqrt{\frac{t}{2\pi}}" /> になります。Example 4.1-3 で、<InlineMath math="t = 0.01" /> のとき、<InlineMath math="\sqrt{0.01/(2\pi)} \approx 0.0399" /> で、区間上の値 <InlineMath math="0.0399" /> とよく一致します。短い時間では、境界の影響が小さいためです。</p>
                <p>この <InlineMath math="\sqrt{t}" /> の増え方が、時間方向の <InlineMath math="1/4" /> 次のヘルダー連続性を生みます。次の節で、この正則性を調べるために、まず、方程式が非線形な場合の解の存在を扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、「熱核と分散の関係」を含むこの節の内容を、短くまとめます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>加法的ノイズの熱方程式 <InlineMath math="dX = AX\,dt + dW" /> のマイルド解は、確率コンボリューション <InlineMath math="W_A(t)" /> である。</li>
                    <li>マイルド解が <InlineMath math="H" /> 値の過程として存在するための必要十分条件は、<InlineMath math="\displaystyle \sum_kq_k/k^2 < \infty" /> である。白色雑音（<InlineMath math="q_k = 1" />）では、1 次元で成り立つ。</li>
                    <li>白色雑音の各点分散は、<InlineMath math="\displaystyle E|X(t, x)|^2 = \sum_k\frac{2}{\pi}\sin^2(kx)\frac{1 - e^{-2k^2t}}{2k^2}" /> で、中点では <InlineMath math="0.0399,\ 0.1261,\ 0.3496" />（<InlineMath math="t = 0.01,\ 0.1,\ 1" />）、定常値 <InlineMath math="\pi/8" /> に収束する。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
