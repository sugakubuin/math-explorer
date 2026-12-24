import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigStochConvVar } from '../figures/Figures';

export default function StochasticConvolution() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">確率的偏微分方程式の解を書き表すとき、中心になる対象が、確率コンボリューションです。常微分方程式 <InlineMath math="x' = Ax + f(t)" /> の解は、変数定数法により <InlineMath math="\displaystyle x(t) = e^{tA}x_0 + \displaystyle\int_0^te^{(t-s)A}f(s)\, ds" /> と書けました。ノイズが入る方程式では、<InlineMath math="f(s)\,ds" /> を <InlineMath math="\Phi\, dW(s)" /> に置き換えて、<InlineMath math="\displaystyle\int_0^tS(t - s)\Phi\, dW(s)" /> とします。これが確率コンボリューションです。</p>

            <p className="leading-relaxed">ここで、半群 <InlineMath math="S(t)" /> が、ヒルベルト＝シュミット作用素になる効果が現れます。熱半群は、<InlineMath math="t > 0" /> で、空間を大きくなめらかにするので、<InlineMath math="S(t)" /> は <InlineMath math="L^2" /> からそれ自身へのヒルベルト＝シュミット作用素です。そのため、白色雑音のように、<InlineMath math="U" /> 値の過程としては存在しないノイズでも、確率コンボリューションは <InlineMath math="H" /> 値になります。この節では、定義、ガウス性、平均二乗連続性を調べ、この現象を確認します。以下、<InlineMath math="A" /> を <InlineMath math="H" /> 上の強連続半群 <InlineMath math="S(t)" /> の生成作用素（4-1 関数解析 の Definition 12.1-1、12.1-2）とし、<InlineMath math="\|S(t)\| \le Me^{\omega t}" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率コンボリューションの定義</h2>

            <ContentBox type="definition" title="Definition 2.4-1 (確率コンボリューション)">
                <p><InlineMath math="\Phi : [0, T] \times \Omega \to L_2^0" /> を予測可能な過程とする。<InlineMath math="t \in [0, T]" /> について、次が成り立つとする。</p>
                <BlockMath math="E\int_0^t\|S(t - s)\Phi(s)\|_{L_2^0}^2\, ds < \infty" />
                <p>このとき、次で定める <InlineMath math="W_A^\Phi(t)" /> を、<InlineMath math="\Phi" /> の（半群 <InlineMath math="S" /> に関する）<b>確率コンボリューション（stochastic convolution）</b>という。</p>
                <BlockMath math="W_A^\Phi(t) = \int_0^tS(t - s)\Phi(s)\, dW(s)" />
                <p>条件は、過程 <InlineMath math="s \mapsto S(t - s)\Phi(s)" />（<InlineMath math="S" /> が強連続なので予測可能）が、<InlineMath math="\mathcal{N}_W^2(0, t; L_2^0)" /> に属することを表している。<InlineMath math="\Phi" /> が定数の作用素のときは、<InlineMath math="W_A(t)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (熱半群と白色雑音)">
                <p><InlineMath math="H = U = L^2(0, \pi)" />、<InlineMath math="A = \dfrac{\partial^2}{\partial x^2}" />（ディリクレ条件）とすると、<InlineMath math="e_k = \sqrt{2/\pi}\,\sin kx" /> について <InlineMath math="S(t)e_k = e^{-k^2t}e_k" /> である。<InlineMath math="\Phi = I" />、<InlineMath math="Qe_k = q_ke_k" /> とすると、成分ごとに次のようになる。</p>
                <BlockMath math="W_A(t) = \sum_{k=1}^\infty\sqrt{q_k}\Bigl(\int_0^te^{-k^2(t-s)}\, d\beta_k(s)\Bigr)e_k" />
                <p>各成分は、オルンシュタイン＝ウーレンベック過程で、平均 0、分散 <InlineMath math="q_k\dfrac{1 - e^{-2k^2t}}{2k^2}" /> の正規分布に従う。伊藤の等長性により、次を得る。</p>
                <BlockMath math="\begin{aligned} E\|W_A(t)\|^2 &= \int_0^t\|S(r)\|_{L_2^0}^2\, dr \\ &= \sum_{k=1}^\infty q_k\,\frac{1 - e^{-2k^2t}}{2k^2} \end{aligned}" />
                <p>白色雑音 <InlineMath math="q_k = 1" />（円柱ウィーナー過程）でも、和は <InlineMath math="\dfrac{1}{2k^2}" /> で抑えられて有限である。<InlineMath math="t = 0.1,\ 0.5,\ 1" /> で、それぞれ <InlineMath math="0.3463,\ 0.6362,\ 0.7548" /> で、<InlineMath math="t \to \infty" /> で <InlineMath math="\displaystyle\sum_k\frac{1}{2k^2} = \frac{\pi^2}{12} \approx 0.8225" /> に近づく。<InlineMath math="q_k = k^{-2}" /> なら、<InlineMath math="t \to \infty" /> の極限は <InlineMath math="\displaystyle\sum_k\frac{1}{2k^4} = \frac{\pi^4}{180} \approx 0.5412" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>熱方程式の確率コンボリューションの 2 乗平均 <InlineMath math="E\|W_A(t)\|^2" />（Example 2.4-1）。白色雑音 <InlineMath math="q_k = 1" />（青）は、<InlineMath math="t = 0.1,\ 0.5,\ 1" /> で <InlineMath math="0.3463,\ 0.6362,\ 0.7548" /> で、<InlineMath math="t \to \infty" /> で <InlineMath math="\pi^2/12 = 0.8225" /> に近づく。<InlineMath math="q_k = k^{-2}" />（赤）は、<InlineMath math="\pi^4/180 = 0.5412" /> に近づく。</>}>
                <FigStochConvVar />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス性と平均二乗連続性</h2>

            <p className="leading-relaxed">被積分関数が決定論的なとき、確率コンボリューションはガウス型で、共分散が具体的に書けます。</p>

            <p className="leading-relaxed">被積分関数が確定的なので、確率コンボリューションは、独立なガウス増分の和の極限になります。したがって、各時刻で平均 <InlineMath math="0" /> のガウス変数で、共分散が時間についての積分で書けます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (確率コンボリューションのガウス性)">
                <p><InlineMath math="\Phi \in L(U, H)" /> を定数の作用素とし、<InlineMath math="\displaystyle\int_0^T\|S(r)\Phi\|_{L_2^0}^2\, dr < \infty" /> とする。このとき、各 <InlineMath math="t \in [0, T]" /> について、<InlineMath math="W_A(t) \sim N(0, Q_t)" /> で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &Q_t = \int_0^tS(r)\,\Phi Q\Phi^*\,S(r)^*\, dr, \\ &\mathrm{Tr}\,Q_t = \int_0^t\|S(r)\Phi\|_{L_2^0}^2\, dr \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.2-1 により、<InlineMath math="h \in H" /> について、次のように書ける。</p>
                <BlockMath math="\langle W_A(t), h \rangle = \sum_k\int_0^t\langle S(t - s)\Phi g_k, h \rangle\, d\beta_k(s)" />
                <p>被積分関数が決定論的なので、各項は、独立な、平均 0 の正規分布に従う確率変数（ウィーナー積分）で、和は <InlineMath math="L^2" /> で収束する。したがって、<InlineMath math="\langle W_A(t), h \rangle" /> は正規分布に従い、分散は <InlineMath math="\displaystyle\sum_k\int_0^t\langle S(r)\Phi g_k, h \rangle^2\, dr = \langle Q_th, h \rangle" /> である。有限個の <InlineMath math="h_1, \ldots, h_n" /> についても、同様に同時正規分布になるので、特性関数は <InlineMath math="\exp(-\frac{1}{2}\langle Q_th, h \rangle)" /> である。<InlineMath math="\displaystyle \mathrm{Tr}\,Q_t = \displaystyle\int_0^t\sum_k\|S(r)\Phi g_k\|^2\, dr" /> は仮定により有限なので、<InlineMath math="Q_t \in L_1^+(H)" /> で、Definition 1.1-2 により <InlineMath math="W_A(t) \sim N(0, Q_t)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、時間についての連続性を調べます。道が連続であることの証明は、第 4 章まで待ちます。この節では、二乗平均の意味の連続性を示します。</p>

            <p className="leading-relaxed">確率コンボリューションは、時刻 <InlineMath math="t" /> ごとに別の確率積分として定義されるので、<InlineMath math="t" /> についての連続性は自明ではありません。平均二乗連続性を示すには、<InlineMath math="t" /> を <InlineMath math="t + h" /> に動かしたときの増分を 2 つの部分に分けて、それぞれを等長性で評価します。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (平均二乗連続性)">
                <p>Proposition 2.4-1 の仮定のもとで、写像 <InlineMath math="t \mapsto W_A(t)" /> は、<InlineMath math="[0, T]" /> から <InlineMath math="L^2(\Omega; H)" /> への連続写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t" /> と <InlineMath math="h > 0" />（<InlineMath math="t + h \le T" />）について、積分を、重なる部分と新しい部分に分ける。</p>
                <BlockMath math="\begin{aligned} &W_A(t + h) - W_A(t) \\ &= \int_t^{t+h}S(t + h - s)\Phi\, dW(s) \\ &\quad + \int_0^t\bigl(S(h) - I\bigr)S(t - s)\Phi\, dW(s) \end{aligned}" />
                <p>2 つの積分は、独立な区間の積分なので、直交する。伊藤の等長性により、次を得る。</p>
                <BlockMath math="\begin{aligned} &E\|W_A(t + h) - W_A(t)\|^2 \\ &= \int_0^h\|S(r)\Phi\|_{L_2^0}^2\, dr \\ &\quad + \int_0^t\bigl\|(S(h) - I)S(r)\Phi\bigr\|_{L_2^0}^2\, dr \end{aligned}" />
                <p>第 1 項は、<InlineMath math="r \mapsto \|S(r)\Phi\|_{L_2^0}^2" /> が可積分なので、<InlineMath math="h \to 0" /> で 0 に収束する。第 2 項では、各 <InlineMath math="r" /> について、<InlineMath math="\displaystyle \|(S(h) - I)S(r)\Phi\|_{L_2^0}^2 = \displaystyle\sum_k\|(S(h) - I)S(r)\Phi g_k\|^2" /> の各項が、強連続性により 0 に収束し、<InlineMath math="(M e^{\omega T} + 1)^2\|S(r)\Phi g_k\|^2" /> で抑えられる。これは <InlineMath math="k" /> について総和可能なので、各 <InlineMath math="r" /> で 0 に収束する。さらに、全体が <InlineMath math="(Me^{\omega T} + 1)^2\|S(r)\Phi\|_{L_2^0}^2" /> で抑えられ、<InlineMath math="r" /> について可積分なので、優収束定理により、第 2 項も 0 に収束する。<InlineMath math="h < 0" /> の場合は、同じ形の評価で、左側の連続性が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 2.4-1 の主張が実際にどう働くかを、「白色雑音の増分の大きさ」で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-2 (白色雑音の増分の大きさ)">
                <p>Example 2.4-1 で <InlineMath math="q_k = 1" /> とし、<InlineMath math="t \to \infty" />（定常な状態）での増分を調べる。Theorem 2.4-1 の証明の 2 項を計算すると、次のようになる。</p>
                <BlockMath math="\begin{aligned} &E\|W_A(t + h) - W_A(t)\|^2 \\ &\to \sum_k\frac{1 - e^{-2k^2h}}{2k^2} + \sum_k\frac{(1 - e^{-k^2h})^2}{2k^2} \\ &= \sum_k\frac{1 - e^{-k^2h}}{k^2} \end{aligned}" />
                <p><InlineMath math="h = 0.1" /> では、<InlineMath math="0.3463 + 0.1642 = 0.5105" /> である。<InlineMath math="h = 0.05" /> で <InlineMath math="0.3713" />、<InlineMath math="h = 0.5" /> で <InlineMath math="1.0033" /> である。<InlineMath math="h \to 0" /> で 0 に収束するが、<InlineMath math="h" /> が小さいと、<InlineMath math="\sqrt{h}" /> に比例して減る（<InlineMath math="h = 0.05" /> から <InlineMath math="0.1" /> で、<InlineMath math="0.3713" /> から <InlineMath math="0.5105" /> へ、比は <InlineMath math="1.37 \approx \sqrt{2} = 1.41" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">平均二乗連続性は、道の連続性よりも弱い性質です。この点と、確率コンボリューションの構造を、補足します。</p>

            <ContentBox type="remark" title="確率コンボリューションはマルチンゲールではない">
                <p>確率積分 <InlineMath math="\displaystyle\int_0^t\Phi\, dW" /> は <InlineMath math="t" /> について連続マルチンゲールでしたが、確率コンボリューション <InlineMath math="W_A(t)" /> は、一般にはマルチンゲールではありません。被積分関数 <InlineMath math="S(t - s)\Phi" /> が、積分の上端 <InlineMath math="t" /> に依存するからです。固定した <InlineMath math="t" /> について、<InlineMath math="\displaystyle s \mapsto \displaystyle\int_0^sS(t - r)\Phi\, dW(r)" /> が <InlineMath math="[0, t]" /> 上のマルチンゲールになるだけです。このため、ドゥーブの最大不等式を <InlineMath math="W_A" /> の <InlineMath math="t" /> に関する上限に直接適用できません。</p>
                <p>道の連続性（さらに、ヘルダー連続性）を示すには、半群の滑らかさを使う別の方法が必要です。§4.3 で、増分のモーメントの評価とコルモゴロフの連続性定理を組み合わせて、この問題を解きます。次の章では、確率コンボリューションを使って、確率的発展方程式のマイルド解を定義します。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、「確率コンボリューションはマルチンゲールではない」を含むこの節の内容を、短くまとめます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確率コンボリューションは、<InlineMath math="\displaystyle W_A^\Phi(t) = \int_0^tS(t - s)\Phi(s)\,dW(s)" /> である。<InlineMath math="\displaystyle E\int_0^t\|S(t - s)\Phi(s)\|_{L_2^0}^2\,ds < \infty" /> のとき定義される。</li>
                    <li>熱半群のように、<InlineMath math="S(t)" /> がヒルベルト＝シュミット作用素なら、白色雑音（<InlineMath math="Q = I" />）でも <InlineMath math="H" /> 値になる。<InlineMath math="\displaystyle E\|W_A(t)\|^2 = \sum_k q_k(1 - e^{-2k^2t})/(2k^2)" /> である。</li>
                    <li>決定論的な <InlineMath math="\Phi" /> について <InlineMath math="W_A(t) \sim N(0, Q_t)" />、<InlineMath math="\displaystyle Q_t = \int_0^tS(r)\Phi Q\Phi^*S(r)^*\,dr" />、<InlineMath math="\displaystyle \mathrm{Tr}\,Q_t = \int_0^t\|S(r)\Phi\|_{L_2^0}^2\,dr" /> である。</li>
                    <li><InlineMath math="t \mapsto W_A(t)" /> は <InlineMath math="L^2(\Omega; H)" /> で連続である。<InlineMath math="W_A" /> はマルチンゲールではない。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
