import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AbstractStochasticEvolutionEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">偏微分方程式の初期値境界値問題は、関数解析の言葉では、ヒルベルト空間 <InlineMath math="H" /> に値をとる関数 <InlineMath math="u(t)" /> についての、常微分方程式 <InlineMath math="u' = Au + f(u)" /> と書けました。ここで <InlineMath math="A" /> は、境界条件を込めた空間微分作用素です。この枠組みを、確率的偏微分方程式に拡張します。方程式に、ヒルベルト空間値のウィーナー過程 <InlineMath math="W" /> による、確率積分の項を加えます。</p>

            <p className="leading-relaxed">この節では、まず、方程式の形と各項の意味を定めます。次に、第 4 章までの解析で使う、半群についての標準的な仮定を導入して、主な評価を示します。最後に、白色雑音が意味をもつのが、1 次元に限られることを確認します。以下、<InlineMath math="H" />、<InlineMath math="U" /> を可分なヒルベルト空間、<InlineMath math="W" /> を <InlineMath math="U" /> 上の <InlineMath math="Q" />-ウィーナー過程または円柱ウィーナー過程、<InlineMath math="U_0 = Q^{1/2}U" />、<InlineMath math="L_2^0 = L_2(U_0, H)" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">方程式の形</h2>

            <ContentBox type="definition" title="Definition 3.1-1 (抽象的確率発展方程式)">
                <p>次の形の方程式を、<b>抽象的確率発展方程式</b>という。</p>
                <BlockMath math="\begin{aligned} &dX(t) \\ &= \bigl(AX(t) + F(X(t))\bigr)dt + B(X(t))\, dW(t), \\ &X(0) = \xi \end{aligned}" />
                <p>ここで、<InlineMath math="A : D(A) \subset H \to H" /> は、強連続半群 <InlineMath math="S(t)" /> の生成作用素、<InlineMath math="F : H \to H" /> はドリフト項、<InlineMath math="B : H \to L_2^0" /> はノイズの係数（拡散項）、<InlineMath math="\xi" /> は <InlineMath math="\mathcal{F}_0" /> 可測な <InlineMath math="H" /> 値確率変数である。<InlineMath math="B" /> が定数のとき、ノイズは<b>加法的</b>、<InlineMath math="B(x)" /> が <InlineMath math="x" /> に依存するとき、<b>乗法的</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (有限次元の確率微分方程式)">
                <p><InlineMath math="H = \mathbb{R}^d" />、<InlineMath math="U = \mathbb{R}^m" /> とする。<InlineMath math="A" /> は <InlineMath math="d \times d" /> 行列で、<InlineMath math="S(t) = e^{tA}" /> である。方程式は、確率過程論で学んだ確率微分方程式 <InlineMath math="dX = (AX + F(X))\,dt + B(X)\,dW" /> そのものである。例えば <InlineMath math="d = m = 1" />、<InlineMath math="A = -a" />（<InlineMath math="a > 0" />）、<InlineMath math="F = 0" />、<InlineMath math="B = \sigma" />（定数）なら、<InlineMath math="dX = -aX\,dt + \sigma\,dW" /> で、オルンシュタイン＝ウーレンベック過程である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (確率熱方程式)">
                <p>区間 <InlineMath math="(0, \pi)" /> 上の、時空白色雑音 <InlineMath math="\dot{W}(t, x)" /> で駆動される熱方程式を考える。</p>
                <BlockMath math="\begin{aligned} &\frac{\partial u}{\partial t} = \frac{\partial^2u}{\partial x^2} + f(u) + \sigma(u)\,\dot{W}, \\ &u(t, 0) = u(t, \pi) = 0 \end{aligned}" />
                <p><InlineMath math="H = U = L^2(0, \pi)" />、<InlineMath math="A = \dfrac{\partial^2}{\partial x^2}" />（<InlineMath math="D(A) = H^2 \cap H^1_0" />）、<InlineMath math="F(u)(x) = f(u(x))" />、<InlineMath math="B(u)h = \sigma(u)h" />（掛け算作用素）、<InlineMath math="W" /> は円柱ウィーナー過程とすると、これは Definition 3.1-1 の形である。<InlineMath math="\sigma" /> が定数なら加法的、<InlineMath math="\sigma(u) = u" /> のような関数なら乗法的である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標準的な仮定とその帰結</h2>

            <p className="leading-relaxed">第 4 章までの解析では、半群についての具体的な評価を使います。ここでは、最も扱いやすい、自己共役な場合を仮定します。一般の解析的半群についての理論は、関数解析で扱った内容（4-1 関数解析 の §12.1）に含まれます。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (標準仮定)">
                <p><InlineMath math="A" /> が自己共役で、<InlineMath math="H" /> の正規直交基底 <InlineMath math="(e_k)" /> と、<InlineMath math="0 < \mu_1 \le \mu_2 \le \cdots" />、<InlineMath math="\mu_k \to \infty" /> により、次を満たすとき、<InlineMath math="A" /> は<b>標準仮定</b>を満たすという。</p>
                <BlockMath math="Ae_k = -\mu_k e_k" />
                <p>このとき、<InlineMath math="S(t)e_k = e^{-\mu_kt}e_k" /> で、<InlineMath math="\alpha \ge 0" /> について、<b>分数冪</b>を <InlineMath math="(-A)^\alpha e_k = \mu_k^\alpha e_k" />、定義域を <InlineMath math="\displaystyle D((-A)^\alpha) = \Bigl\{x : \displaystyle\sum_k\mu_k^{2\alpha}\langle x, e_k \rangle^2 < \infty\Bigr\}" /> で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (ディリクレ・ラプラシアン)">
                <p><InlineMath math="H = L^2(0, \pi)" />、<InlineMath math="A = \dfrac{d^2}{dx^2}" />（ディリクレ条件）では、<InlineMath math="e_k = \sqrt{2/\pi}\,\sin kx" />、<InlineMath math="\mu_k = k^2" /> である。<InlineMath math="D((-A)^{1/2}) = H_0^1(0, \pi)" />、<InlineMath math="D(A) = H^2 \cap H^1_0" /> である。一般に、<InlineMath math="D((-A)^\alpha)" /> は、<InlineMath math="\alpha" /> が大きいほど滑らかな関数の空間である。</p>
                <p>立方体 <InlineMath math="(0, \pi)^d" /> 上のディリクレ・ラプラシアンでは、<InlineMath math="\displaystyle e_n(x) = \displaystyle\prod_i\sqrt{2/\pi}\,\sin n_ix_i" />、<InlineMath math="\mu_n = |n|^2" />（<InlineMath math="n \in \mathbb{N}^d" />）である。</p>
            </ContentBox>

            <p className="leading-relaxed">半群の評価を、次の命題にまとめます。以降の章で繰り返し使います。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (半群の評価)">
                <p>標準仮定のもとで、次が成り立つ。</p>
                <p>(1) <InlineMath math="\alpha > 0" />、<InlineMath math="t > 0" /> について、<InlineMath math="\|(-A)^\alpha S(t)\| \le \Bigl(\dfrac{\alpha}{et}\Bigr)^\alpha" /> である。</p>
                <p>(2) <InlineMath math="0 \le \alpha \le 1" />、<InlineMath math="t \ge 0" /> について、<InlineMath math="\|(S(t) - I)(-A)^{-\alpha}\| \le t^\alpha" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle \|(-A)^\alpha S(t)\| = \displaystyle\sup_k\mu_k^\alpha e^{-\mu_kt} \le \sup_{x > 0}x^\alpha e^{-xt}" /> である。<InlineMath math="x^\alpha e^{-xt}" /> は <InlineMath math="x = \alpha/t" /> で最大値 <InlineMath math="(\alpha/t)^\alpha e^{-\alpha}" /> をとる。</p>
                <p>(2) <InlineMath math="\displaystyle \|(S(t) - I)(-A)^{-\alpha}\| = \displaystyle\sup_k\frac{1 - e^{-\mu_kt}}{\mu_k^\alpha}" /> である。<InlineMath math="x \ge 0" /> と <InlineMath math="0 \le \alpha \le 1" /> について <InlineMath math="1 - e^{-x} \le x^\alpha" /> なので（<InlineMath math="x \le 1" /> なら <InlineMath math="1 - e^{-x} \le x \le x^\alpha" />、<InlineMath math="x \ge 1" /> なら <InlineMath math="1 - e^{-x} \le 1 \le x^\alpha" />）、<InlineMath math="\dfrac{1 - e^{-\mu_kt}}{\mu_k^\alpha} \le t^\alpha" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 3.1-1 の主張が実際にどう働くかを、「数値で確かめる」で確かめます。</p>

            <ContentBox type="example" title="Example 3.1-4 (数値で確かめる)">
                <p>ディリクレ・ラプラシアン（<InlineMath math="\mu_k = k^2" />）で、<InlineMath math="t = 0.1" />、<InlineMath math="\alpha = 1/2" /> とする。<InlineMath math="\displaystyle \|(-A)^{1/2}S(t)\| = \displaystyle\max_k ke^{-0.1k^2}" /> は、<InlineMath math="k = 2" /> で最大値 <InlineMath math="2e^{-0.4} = 1.3406" /> をとる。(1) の上界は <InlineMath math="\Bigl(\dfrac{1}{2e \times 0.1}\Bigr)^{1/2} = 1.3562" /> で、上から抑えている。</p>
                <p>ヒルベルト＝シュミットノルムは、<InlineMath math="\displaystyle \|S(0.1)\|_{HS}^2 = \displaystyle\sum_ke^{-0.2k^2} = 1.4817" /> である。<InlineMath math="\displaystyle\sum_{k \ge 1}e^{-ak^2} \le \int_0^\infty e^{-ax^2}\, dx = \dfrac{1}{2}\sqrt{\pi/a}" /> なので、一般に <InlineMath math="\|S(t)\|_{HS}^2 \le \dfrac{1}{2}\sqrt{\pi/(2t)}" /> で、<InlineMath math="t = 0.1" /> では上界は <InlineMath math="1.9817" /> である。<InlineMath math="t \to 0" /> での増加は、<InlineMath math="t^{-1/2}" /> の程度である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">白色雑音が意味をもつ次元</h2>

            <p className="leading-relaxed">Example 2.4-1 で見たように、白色雑音で駆動される確率コンボリューションが <InlineMath math="H" /> 値になるかどうかは、<InlineMath math="\displaystyle\int_0^T\|S(r)\|_{HS}^2\, dr < \infty" /> に帰着します。これは、空間の次元で決まります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (白色雑音の許容次元)">
                <p><InlineMath math="D = (0, \pi)^d" /> 上のディリクレ・ラプラシアン <InlineMath math="A" /> と、円柱ウィーナー過程 <InlineMath math="W" />（<InlineMath math="Q = I" />）に対し、確率コンボリューション <InlineMath math="\displaystyle W_A(t) = \displaystyle\int_0^tS(t - s)\, dW(s)" /> について、<InlineMath math="E\|W_A(t)\|^2 < \infty" />（<InlineMath math="t > 0" />）となるための必要十分条件は、<InlineMath math="d = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 2.4-1 の計算により、<InlineMath math="\displaystyle E\|W_A(t)\|^2 = \displaystyle\sum_{n \in \mathbb{N}^d}\frac{1 - e^{-2|n|^2t}}{2|n|^2}" /> である。<InlineMath math="|n|^2 \ge 1" /> で、<InlineMath math="1 - e^{-2|n|^2t} \ge 1 - e^{-2t} > 0" /> なので、この和は <InlineMath math="\displaystyle\sum_n|n|^{-2}" /> と同時に収束する。</p>
                <p><InlineMath math="\displaystyle\sum_{n \in \mathbb{N}^d}|n|^{-2}" /> は、積分 <InlineMath math="\displaystyle\int_{|x| \ge 1}|x|^{-2}\, dx \sim \int_1^\infty r^{d-3}\, dr" /> と比較できる。<InlineMath math="d = 1" /> なら <InlineMath math="\displaystyle\sum_n n^{-2} = \pi^2/6" /> で有限、<InlineMath math="d \ge 2" /> なら発散する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 3.1-2 は一般的な主張なので、具体例で感触をつかみます。「2 次元での発散」を見ます。</p>

            <ContentBox type="example" title="Example 3.1-5 (2 次元での発散)">
                <p><InlineMath math="d = 2" /> で、<InlineMath math="|n| \le R" /> の範囲の部分和 <InlineMath math="\displaystyle\sum_{n_1, n_2 \ge 1,\ |n| \le R}\frac{1}{n_1^2 + n_2^2}" /> を数値で求めると、<InlineMath math="R = 10,\ 100,\ 1000" /> で、それぞれ <InlineMath math="2.720,\ 6.245,\ 9.853" /> である。<InlineMath math="R" /> が 10 倍になるごとに、約 <InlineMath math="3.6" /> ずつ増えている（<InlineMath math="\dfrac{\pi}{2}\ln 10 \approx 3.62" />）。つまり、部分和は <InlineMath math="R" /> の対数のように発散する。<InlineMath math="d = 1" /> なら、和は <InlineMath math="\pi^2/6 \approx 1.645" /> に収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">この命題は、2 次元以上の空間では、時空白色雑音のままでは、解が <InlineMath math="L^2" /> 値の過程として存在しないことを意味します。第 4 章では、空間的に相関のあるノイズ（§4.4）や、特異 SPDE の理論（第 5 章）で、この壁を扱います。最後に、方程式の記述についての注意を述べます。</p>

            <ContentBox type="remark" title="方程式の各項の意味と半群への要請">
                <p>Definition 3.1-1 の方程式は、形式的な記述です。<InlineMath math="X(t)" /> が <InlineMath math="D(A)" /> に入る保証はなく、<InlineMath math="B(X(t))\,dW(t)" /> も、確率積分として意味づける必要があります。次の節では、半群を使って、方程式を積分形（マイルド形）に書き直して、解を定義します。</p>
                <p>半群 <InlineMath math="S(t)" /> に解析性を要請するのは、<InlineMath math="t > 0" /> で <InlineMath math="S(t)" /> が空間を滑らかにする（Proposition 3.1-1 (1)）という性質を使うためです。この性質で、確率積分 <InlineMath math="\displaystyle\int_0^tS(t - s)B\, dW(s)" /> が、見かけより高い正則性をもつことが説明できます。波動方程式のような、滑らかにしない半群（ユニタリ群）の場合は、別の議論が必要で、§6.1 で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">「方程式の各項の意味と半群への要請」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>抽象的確率発展方程式は <InlineMath math="dX = (AX + F(X))\,dt + B(X)\,dW" />、<InlineMath math="X(0) = \xi" /> である。<InlineMath math="A" /> は半群 <InlineMath math="S(t)" /> の生成作用素、<InlineMath math="B : H \to L_2^0" /> はノイズの係数で、<InlineMath math="B" /> が定数なら加法的、<InlineMath math="B(x)" /> が <InlineMath math="x" /> に依存すれば乗法的である。</li>
                    <li>標準仮定（<InlineMath math="A" /> が自己共役で <InlineMath math="Ae_k = -\mu_ke_k" />）のもとで、<InlineMath math="\|(-A)^\alpha S(t)\| \le (\alpha/(et))^\alpha" />、<InlineMath math="\|(S(t) - I)(-A)^{-\alpha}\| \le t^\alpha" />（<InlineMath math="0 \le \alpha \le 1" />）が成り立つ。</li>
                    <li>ディリクレ・ラプラシアン（<InlineMath math="\mu_k = k^2" />）では、<InlineMath math="\|S(t)\|_{HS}^2 \le \frac{1}{2}\sqrt{\pi/(2t)}" /> である。</li>
                    <li>立方体 <InlineMath math="(0, \pi)^d" /> 上の白色雑音で駆動される確率コンボリューションが <InlineMath math="L^2" /> 値になるのは、<InlineMath math="d = 1" /> のときに限る。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
