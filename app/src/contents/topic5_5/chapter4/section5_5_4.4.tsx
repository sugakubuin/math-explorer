import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigDalang } from '../figures/Figures';

export default function ColoredNoiseAndDalangCondition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまで、ノイズは、空間方向に独立な白色雑音（<InlineMath math="q_k = 1" />）か、<InlineMath math="Q" /> のトレースが有限という、ヒルベルト空間上の枠組みで与えました。しかし、白色雑音で駆動される熱方程式は、空間が 2 次元以上になると、関数値の解をもちません（Proposition 3.1-2）。そこで、ノイズに空間的な相関を入れた、色つき雑音を考えます。</p>

            <p className="leading-relaxed">この節では、全空間 <InlineMath math="\mathbb{R}^d" /> 上の、時間に関して白色で、空間に関して一様（空間移動に不変）な色つきガウス雑音を扱います。解が、確率場として存在するための必要十分条件が、ダランの条件という、ノイズのスペクトル測度の積分条件で与えられることを示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">色つき雑音とウォルシュの積分</h2>

            <ContentBox type="definition" title="Definition 4.4-1 (時間に白色、空間に一様なガウス雑音)">
                <p><InlineMath math="\dot{W}(t, x)" />（<InlineMath math="t \ge 0" />、<InlineMath math="x \in \mathbb{R}^d" />）が、平均 <InlineMath math="0" /> のガウス雑音で、共分散が次の形であるとき、<b>時間に白色で空間に一様な雑音</b>という。</p>
                <BlockMath math="E\bigl[\dot{W}(t, x)\dot{W}(s, y)\bigr] = \delta(t - s)\,f(x - y)" />
                <p>ここで、<InlineMath math="f" /> は <InlineMath math="\mathbb{R}^d" /> 上の非負定符号な関数（相関関数）である。<InlineMath math="f" /> のフーリエ変換は、非負の測度 <InlineMath math="\mu(d\xi)" />（<b>スペクトル測度</b>、spectral measure）で、<InlineMath math="f(x) = \displaystyle\int e^{ix\cdot\xi}\mu(d\xi)" /> と書ける。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (白色雑音とリース核)">
                <p><InlineMath math="f = \delta_0" />（白色雑音）のとき、<InlineMath math="\mu(d\xi) = \dfrac{d\xi}{(2\pi)^d}" />（ルベーグ測度の定数倍）である。<InlineMath math="0 < \beta < d" /> について、<InlineMath math="f(x) = |x|^{-\beta}" />（<b>リース核</b>、Riesz kernel）のとき、<InlineMath math="\mu(d\xi) = c_{d,\beta}|\xi|^{\beta - d}\,d\xi" /> である（<InlineMath math="c_{d,\beta}" /> は <InlineMath math="d" /> と <InlineMath math="\beta" /> だけで決まる正の定数）。<InlineMath math="\beta" /> が小さいほど、相関が長距離に及び、<InlineMath math="\beta \to d" /> では、白色雑音に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">このノイズに対する確率積分を、ウォルシュの意味で定義します。</p>

            <p className="leading-relaxed">空間に相関のあるノイズに対しては、時間と空間の 2 変数についての確率積分が必要になります。ウォルシュの積分は、時間についての伊藤積分を、空間の測度で重みをつけて定義する方法です。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (ウォルシュの確率積分)">
                <p>予測可能な確率場 <InlineMath math="\Phi(s, y)" /> について、<InlineMath math="\displaystyle\int_0^t\int_{\mathbb{R}^d}\Phi(s, y)\,\dot{W}(s, y)\,dy\,ds" /> を、次の等長性を満たす <InlineMath math="L^2(\Omega)" /> の元として定める（単純な被積分関数から、等長性で拡張する）。</p>
                <BlockMath math="\begin{aligned} &E\left|\int_0^t\!\!\int\Phi\,\dot{W}\right|^2 \\ &= E\int_0^t\int|\widehat{\Phi(s, \cdot)}(\xi)|^2\,\mu(d\xi)\,ds \end{aligned}" />
                <p>確定した関数 <InlineMath math="\Phi" /> については、右辺の <InlineMath math="E" /> は不要である。これを<b>ウォルシュ積分（Walsh integral）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (白色雑音の場合の等長性)">
                <p><InlineMath math="f = \delta_0" />、<InlineMath math="d = 1" /> のとき、スペクトル測度は <InlineMath math="\mu(d\xi) = \dfrac{d\xi}{2\pi}" /> で、プランシュレルの定理（5-1 調和解析 の Theorem 2.4-2）により、右辺は <InlineMath math="\displaystyle\int_0^t\|\Phi(s, \cdot)\|_{L^2}^2\,ds" /> に等しい。これは、Theorem 2.2-1 のイトー等長性と同じ形である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ダランの条件</h2>

            <p className="leading-relaxed">熱方程式のマイルド解は、全空間の熱核 <InlineMath math="p_s" /> を使って、確率積分として与えられます。その分散が有限になる条件を調べます。</p>

            <p className="leading-relaxed">ダランの条件は、解が <InlineMath math="L^2(\Omega)" /> に値をもつための必要十分条件を、ノイズの空間相関のスペクトル測度の形で与えます。空間の次元が上がるほど、ノイズの相関が強くないと、条件が成り立たなくなります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ダランの条件)">
                <p><InlineMath math="\mathbb{R}^d" /> 上の熱方程式 <InlineMath math="\dfrac{\partial u}{\partial t} = \Delta u + \dot{W}" />、<InlineMath math="u(0) = 0" /> について、マイルド解 <InlineMath math="\displaystyle u(t, x) = \displaystyle\int_0^t\int p_{t-s}(x - y)\,\dot{W}(s, y)\,dy\,ds" /> が、<InlineMath math="L^2(\Omega)" /> に値をもつための必要十分条件は、次である。</p>
                <BlockMath math="\int_{\mathbb{R}^d}\frac{\mu(d\xi)}{1 + |\xi|^2} < \infty" />
                <p>このとき、<InlineMath math="E|u(t, x)|^2 = \displaystyle\int\frac{1 - e^{-2t|\xi|^2}}{2|\xi|^2}\,\mu(d\xi)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>熱核 <InlineMath math="p_r" /> のフーリエ変換は、<InlineMath math="\widehat{p_r}(\xi) = e^{-r|\xi|^2}" /> である。Definition 4.4-2 の等長性で、<InlineMath math="\Phi(s, y) = p_{t-s}(x - y)" /> とおくと、<InlineMath math="|\widehat{\Phi}(\xi)|^2 = e^{-2(t-s)|\xi|^2}" /> で、次が得られる。</p>
                <BlockMath math="\begin{aligned} E|u(t, x)|^2 &= \int\mu(d\xi)\int_0^te^{-2(t-s)|\xi|^2}\,ds \\ &= \int\frac{1 - e^{-2t|\xi|^2}}{2|\xi|^2}\,\mu(d\xi) \end{aligned}" />
                <p><InlineMath math="|\xi| \ge 1" /> では、被積分関数は <InlineMath math="\dfrac{1}{2|\xi|^2}\cdot(1 - e^{-2t|\xi|^2})" /> で、<InlineMath math="\dfrac{1 - e^{-2t}}{2}\cdot\dfrac{1}{|\xi|^2}" /> 以上、<InlineMath math="\dfrac{1}{2|\xi|^2}" /> 以下である。<InlineMath math="|\xi| \le 1" /> では、<InlineMath math="\dfrac{1 - e^{-2t|\xi|^2}}{2|\xi|^2} \le t" /> で有界である。<InlineMath math="\mu" /> が、有界な集合の上で有限であれば、積分が有限であることと <InlineMath math="\displaystyle\int_{|\xi| \ge 1}\frac{\mu(d\xi)}{|\xi|^2} < \infty" /> は同値で、これは <InlineMath math="\displaystyle\int\frac{\mu(d\xi)}{1 + |\xi|^2} < \infty" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.4-1 の主張が実際にどう働くかを、「白色雑音の次元条件」で確かめます。</p>

            <ContentBox type="example" title="Example 4.4-3 (白色雑音の次元条件)">
                <p><InlineMath math="f = \delta_0" />（<InlineMath math="\mu = d\xi/(2\pi)^d" />）のとき、動径方向の積分は、<InlineMath math="\displaystyle\int_0^\infty\frac{r^{d-1}}{1 + r^2}\,dr" /> で、<InlineMath math="d = 1" /> では有限（<InlineMath math="= \pi/2" />）、<InlineMath math="d = 2" /> では対数発散、<InlineMath math="d \ge 3" /> では発散する。したがって、白色雑音のダラン条件は、<InlineMath math="d = 1" /> のときのみ成り立つ。<InlineMath math="d = 1" /> での分散は、<InlineMath math="\displaystyle \dfrac{1}{2\pi}\displaystyle\int_{\mathbb{R}}\frac{1 - e^{-2t\xi^2}}{2\xi^2}\,d\xi = \sqrt{\dfrac{t}{2\pi}}" /> で、<InlineMath math="t = 0.01" /> では <InlineMath math="0.0399" /> で、§4.1 備考で求めた全空間の値と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">リース核のノイズでは、相関の強さ <InlineMath math="\beta" /> を調整して、高次元でも解を得ることができます。</p>

            <ContentBox type="example" title="Example 4.4-4 (リース核のダラン条件)">
                <p><InlineMath math="\mu(d\xi) = c_{d,\beta}|\xi|^{\beta - d}\,d\xi" /> のとき、動径方向の積分は、<InlineMath math="\displaystyle\int_0^\infty\frac{r^{\beta - d}}{1 + r^2}\,r^{d-1}\,dr = \int_0^\infty\frac{r^{\beta - 1}}{1 + r^2}\,dr = \frac{\pi}{2\sin(\pi\beta/2)}" />（<InlineMath math="0 < \beta < 2" />）である。したがって、ダランの条件は <InlineMath math="\beta < 2" />（次元 <InlineMath math="d" /> によらない）となる。<InlineMath math="\beta = 1" /> のとき <InlineMath math="\pi/2 \approx 1.5708" />、<InlineMath math="\beta = 0.5" /> のとき <InlineMath math="2.2214" />、<InlineMath math="\beta = 1.9" /> のとき <InlineMath math="10.04" /> で、<InlineMath math="\beta \to 2" /> で発散する。<InlineMath math="d = 2" /> で、<InlineMath math="\beta = 1" /> なら、ダランの条件が成り立ち、2 次元でも解が存在する。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>リース核のダラン積分 <InlineMath math="\pi/(2\sin(\pi\beta/2))" /> を <InlineMath math="\beta" /> の関数として描いた図（Example 4.4-4）。<InlineMath math="\beta \to 0" /> と <InlineMath math="\beta \to 2" /> で発散し、<InlineMath math="0 < \beta < 2" /> で有限である。<InlineMath math="\beta = 0.5,\ 1,\ 1.9" /> の値 <InlineMath math="2.221,\ 1.571,\ 10.04" /> を点で示した。</>}>
                <FigDalang />
            </Figure>

            <p className="leading-relaxed">ここで、有限次元の枠組み（<InlineMath math="Q" /> のトレースが有限）との関係を、確認します。</p>

            <ContentBox type="remark" title="ヒルベルト空間の枠組みとの対応">
                <p>区間 <InlineMath math="(0, \pi)" /> 上の熱方程式（ディリクレ条件）では、色つき雑音は、共分散作用素 <InlineMath math="Q" /> の固有値 <InlineMath math="q_k" /> で与えられ、解がヒルベルト空間 <InlineMath math="L^2" /> の値をとる条件は <InlineMath math="\sum q_k/k^2 < \infty" /> でした（Proposition 4.1-1）。全空間では、スペクトル測度 <InlineMath math="\mu" /> が、<InlineMath math="q_k" /> の連続版にあたり、条件 <InlineMath math="\int\mu(d\xi)/(1 + |\xi|^2) < \infty" /> が、<InlineMath math="\sum q_k/k^2 < \infty" /> に対応します。</p>
                <p>ダランの条件は、解が、各点で <InlineMath math="L^2(\Omega)" /> の値をとることの条件です。解の空間的な連続性などの、さらに強い性質には、<InlineMath math="\mu" /> にもう少し強い条件が必要です。次の節では、非線形項とノイズの係数が、解に依存する場合を扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、「ヒルベルト空間の枠組みとの対応」を含むこの節の内容を、短くまとめます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>時間に白色で空間に一様なガウス雑音は、スペクトル測度 <InlineMath math="\mu" /> で決まる。白色雑音は <InlineMath math="\mu = d\xi/(2\pi)^d" />、リース核は <InlineMath math="\mu = c|\xi|^{\beta - d}d\xi" />。</li>
                    <li>ウォルシュ積分は、等長性 <InlineMath math="E|\int\int\Phi\dot{W}|^2 = \int ds\int|\widehat{\Phi}|^2\mu(d\xi)" /> で定義する。</li>
                    <li>Theorem 4.4-1（ダランの条件）: 熱方程式の解が <InlineMath math="L^2(\Omega)" /> に値をもつ条件は、<InlineMath math="\int\mu(d\xi)/(1 + |\xi|^2) < \infty" />。</li>
                    <li>白色雑音では <InlineMath math="d = 1" /> のみ。リース核では <InlineMath math="\beta < 2" />（<InlineMath math="d" /> によらない）で、<InlineMath math="\beta = 1" /> のときダラン積分は <InlineMath math="\pi/2" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
