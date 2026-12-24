import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InfiniteDimensionalItoFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">確率過程論で、伊藤の公式は、確率積分を使う計算のほぼすべての場面の土台でした。ヒルベルト空間値の過程でも、同じ形の公式が成り立ちます。ただし、2 階微分の項で、有限次元の場合の「共分散行列との積の和」が、「共分散作用素とのトレース」になります。この項は、ノイズの方向が無限個あることを、反映しています。</p>

            <p className="leading-relaxed">この節では、公式を述べ、有限次元の公式からの極限で証明します。そして、トレース項の働きを具体例で確かめたあとで、公式の応用として、確率積分の <InlineMath math="p" /> 次モーメントの評価を導きます。この評価は、ブルクホルダー＝デイビス＝ガンディの不等式の <InlineMath math="p \ge 2" /> の場合にあたり、第 4 章の解の存在と正則性の証明で使います。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">公式の主張と証明</h2>

            <p className="leading-relaxed">確率積分とふつうの積分の和で表される過程を、伊藤過程と呼びます。</p>

            <ContentBox type="definition" title={<span>Definition 2.3-1 (<InlineMath math="H" /> 値の伊藤過程)</span>}>
                <p><InlineMath math="X_0" /> を <InlineMath math="\mathcal{F}_0" /> 可測な <InlineMath math="H" /> 値確率変数、<InlineMath math="\Psi" /> を <InlineMath math="H" /> 値の予測可能な過程で <InlineMath math="\displaystyle E\displaystyle\int_0^T\|\Psi\|\, ds < \infty" /> を満たすもの、<InlineMath math="\Phi \in \mathcal{N}_W^2(0, T; L_2^0)" /> とする。次の過程 <InlineMath math="X" /> を、<b>伊藤過程</b>という。</p>
                <BlockMath math="X(t) = X_0 + \int_0^t\Psi(s)\, ds + \int_0^t\Phi(s)\, dW(s)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (ウィーナー過程と、ドリフトつきの過程)">
                <p><InlineMath math="\Psi = 0" />、<InlineMath math="\Phi = I" />（<InlineMath math="U = H" />）の伊藤過程 <InlineMath math="X = W" /> は、ウィーナー過程そのものである。<InlineMath math="\Psi = m" />（定数ベクトル）、<InlineMath math="\Phi = I" /> なら、<InlineMath math="X(t) = tm + W(t)" /> で、ドリフトつきのウィーナー過程である。<InlineMath math="\Phi = I" /> は、<InlineMath math="\|I\|_{L_2^0}^2 = \mathrm{Tr}\,Q < \infty" /> なので、<InlineMath math="\mathcal{N}_W^2" /> に属する。</p>
            </ContentBox>

            <p className="leading-relaxed">公式に現れる関数 <InlineMath math="F" /> は、微分が連続なものに限ります。<InlineMath math="F_x(t, x) \in H" /> は <InlineMath math="x" /> に関する勾配、<InlineMath math="F_{xx}(t, x) \in L(H)" /> は 2 階微分です。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (無限次元の伊藤の公式)">
                <p><InlineMath math="X" /> を伊藤過程とし、<InlineMath math="F : [0, T] \times H \to \mathbb{R}" /> を、<InlineMath math="F, F_t, F_x, F_{xx}" /> が存在して連続（<InlineMath math="F_x" /> は <InlineMath math="H" /> 値、<InlineMath math="F_{xx}" /> は作用素ノルムで連続）であるものとする。このとき、すべての <InlineMath math="t \in [0, T]" /> で、ほとんど確実に、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} F(t, X(t)) & \\ &= F(0, X_0) + \int_0^t\bigl\langle F_x(s, X(s)), \Phi(s)\, dW(s) \bigr\rangle \\ &\quad + \int_0^t\Bigl[F_t + \langle F_x, \Psi \rangle + \frac{1}{2}\mathrm{Tr}\bigl(F_{xx}\,\Phi Q\Phi^*\bigr)\Bigr]ds \end{aligned}" />
                <p>ここで、トレース項は <InlineMath math="\displaystyle \mathrm{Tr}(F_{xx}\Phi Q\Phi^*) = \displaystyle\sum_k\langle F_{xx}(s, X(s))\,\Phi g_k, \Phi g_k \rangle" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明は、有限次元の伊藤の公式（4-19 確率過程論 の Theorem 4.2-1）からの極限による。概略を述べる。<InlineMath math="(f_j)" /> を <InlineMath math="H" /> の正規直交基底とし、<InlineMath math="P_n" /> を <InlineMath math="\mathrm{span}(f_1, \ldots, f_n)" /> への射影とする。</p>
                <p>(1) 有限個のブラウン運動での近似：<InlineMath math="\displaystyle X^{(n, m)}(t) = P_nX_0 + \displaystyle\int_0^tP_n\Psi\, ds + \sum_{k \le m}\int_0^tP_n\Phi g_k\, d\beta_k" /> は、<InlineMath math="n" /> 次元の伊藤過程で、<InlineMath math="m" /> 個のブラウン運動で駆動される。有限次元の伊藤の公式を <InlineMath math="F(t, \cdot)|_{P_nH}" /> に適用すると、トレース項は <InlineMath math="\displaystyle\sum_{k \le m}\langle F_{xx}P_n\Phi g_k, P_n\Phi g_k \rangle" /> で、確率積分の項は <InlineMath math="\displaystyle\sum_{k \le m}\int\langle F_x, P_n\Phi g_k \rangle\, d\beta_k" /> である。</p>
                <p>(2) <InlineMath math="m \to \infty" />：<InlineMath math="\displaystyle\sum_k\|P_n\Phi g_k\|^2 \le \|\Phi\|_{L_2^0}^2" /> で、<InlineMath math="s" /> について可積分なので、トレース項は優収束定理で、確率積分の項は等長性で収束する。<InlineMath math="X^{(n, m)} \to P_nX" /> も、<InlineMath math="m \to \infty" /> で一様に成り立つ（Theorem 2.2-1 の最大不等式）。</p>
                <p>(3) <InlineMath math="n \to \infty" />：<InlineMath math="X" /> の道は連続なので、<InlineMath math="[0, T]" /> の像はコンパクトである。したがって、<InlineMath math="P_nX \to X" /> が <InlineMath math="[0, T]" /> で一様に成り立ち、<InlineMath math="F, F_t, F_x, F_{xx}" /> の連続性から、被積分関数が各点で収束し、一様に有界である。トレース項は、<InlineMath math="\|F_{xx}\|\,\|\Phi g_k\|^2" /> で抑えられ、優収束定理が使える。確率積分の項は、停止時刻による局所化と等長性により、確率収束する。以上で、極限として公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式の意味を、最も簡単な <InlineMath math="F(x) = \|x\|^2" /> の場合で確かめます。この場合、<InlineMath math="F_x = 2x" />、<InlineMath math="F_{xx} = 2I" /> なので、トレース項は <InlineMath math="\dfrac{1}{2}\mathrm{Tr}(2\,\Phi Q\Phi^*) = \|\Phi\|_{L_2^0}^2" /> になります。</p>

            <ContentBox type="example" title="Example 2.3-2 (2 乗ノルムの伊藤の公式)">
                <p><InlineMath math="F(x) = \|x\|^2" /> のとき、伊藤過程 <InlineMath math="X" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\|X(t)\|^2 \\ &= \|X_0\|^2 + 2\int_0^t\langle X, \Psi \rangle\, ds + 2\int_0^t\langle X, \Phi\, dW \rangle \\ &\quad + \int_0^t\|\Phi\|_{L_2^0}^2\, ds \end{aligned}" />
                <p>特に、<InlineMath math="X = W" />（<InlineMath math="\Psi = 0" />、<InlineMath math="\Phi = I" />）なら、<InlineMath math="\displaystyle \|W(t)\|^2 = 2\displaystyle\int_0^t\langle W, dW \rangle + t\,\mathrm{Tr}\,Q" /> で、これは Example 2.2-2 の等式にあたる。期待値をとると、<InlineMath math="E\|W(t)\|^2 = t\,\mathrm{Tr}\,Q" /> である。<InlineMath math="Q = \mathrm{diag}(1, \frac{1}{4})" /> なら、<InlineMath math="t = 1" /> で <InlineMath math="\mathrm{Tr}\,Q = 1.25" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">トレース項は、有限次元の公式の「次元の数 <InlineMath math="\times" /> 時間」にあたる項を、無限次元に拡張したものです。この項が、白色雑音で駆動される場合に、なぜ問題になるかを、次の例で見ます。</p>

            <ContentBox type="example" title="Example 2.3-3 (トレース項の次元依存性)">
                <p><InlineMath math="H = U = \mathbb{R}^n" />、<InlineMath math="Q = I_n" />（標準的な <InlineMath math="n" /> 次元ブラウン運動 <InlineMath math="W" />）とする。Example 2.3-2 により、<InlineMath math="\displaystyle \|W(t)\|^2 = 2\displaystyle\int_0^t\langle W, dW \rangle + nt" /> で、<InlineMath math="E\|W(t)\|^2 = nt" /> である。<InlineMath math="n = 2" /> で <InlineMath math="t = 1" /> なら <InlineMath math="2" />、<InlineMath math="n = 100" /> なら <InlineMath math="100" /> となる。</p>
                <p><InlineMath math="n \to \infty" /> で、トレース項 <InlineMath math="nt" /> が発散する。これは、Example 1.1-4 の標準ガウス円柱測度では、<InlineMath math="\|x\|^2 = \infty" /> となることと対応している。トレース項が有限であるためには、被積分関数が <InlineMath math="\mathrm{Tr}(\Phi Q\Phi^*) < \infty" />、つまり <InlineMath math="\|\Phi\|_{L_2^0} < \infty" /> を満たす必要がある。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="p" /> 次モーメントの評価</h2>

            <p className="leading-relaxed">伊藤の公式の応用として、確率積分の高次モーメントを評価します。<InlineMath math="p = 2" /> の場合は、伊藤の等長性と同じですが、一般の <InlineMath math="p \ge 2" /> では、公式の 2 階微分の項を使います。</p>

            <ContentBox type="corollary" title={<span>Corollary 2.3-1 (確率積分の <InlineMath math="p" /> 次モーメントの評価)</span>}>
                <p><InlineMath math="p \ge 2" /> とし、<InlineMath math="\Phi" /> を予測可能な <InlineMath math="L_2^0" /> 値過程で、<InlineMath math="\displaystyle E\Bigl(\displaystyle\int_0^T\|\Phi\|_{L_2^0}^2\, ds\Bigr)^{p/2} < \infty" /> を満たすものとする。このとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &E\sup_{t \le T}\Bigl\|\int_0^t\Phi\, dW\Bigr\|^p \\ &\le c_p\, E\Bigl(\int_0^T\|\Phi\|_{L_2^0}^2\, ds\Bigr)^{p/2} \end{aligned}" />
                <p>ここで、<InlineMath math="c_p = \Bigl[\Bigl(\dfrac{p}{p - 1}\Bigr)^p\dfrac{p(p - 1)}{2}\Bigr]^{p/2}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle M(t) = \displaystyle\int_0^t\Phi\, dW" />、<InlineMath math="\displaystyle G = \displaystyle\int_0^T\|\Phi\|_{L_2^0}^2\, ds" /> とおく。停止時刻 <InlineMath math="\tau_R = \inf\{t : \|M(t)\| \ge R\} \wedge T" /> で局所化し、<InlineMath math="M" /> を <InlineMath math="M(\cdot \wedge \tau_R)" /> に置き換える（以下、同じ記号で書く）。<InlineMath math="F(x) = \|x\|^p" /> は、<InlineMath math="p \ge 2" /> で 2 回連続微分可能で、次の形である。</p>
                <BlockMath math="\begin{aligned} &F_x = p\|x\|^{p-2}x, \\ &F_{xx} = p\|x\|^{p-2}I + p(p - 2)\|x\|^{p-4}\,x \otimes x \end{aligned}" />
                <p><InlineMath math="\|F_{xx}\| \le p(p - 1)\|x\|^{p-2}" /> なので、<InlineMath math="\mathrm{Tr}(F_{xx}\Phi Q\Phi^*) \le p(p - 1)\|x\|^{p-2}\|\Phi\|_{L_2^0}^2" /> である。伊藤の公式（Theorem 2.3-1）の期待値をとると、確率積分の項は消えて、次を得る。</p>
                <BlockMath math="\begin{aligned} &E\|M(t)\|^p \\ &\le \frac{p(p - 1)}{2}E\int_0^t\|M(s)\|^{p-2}\|\Phi(s)\|_{L_2^0}^2\, ds \\ &\le \frac{p(p - 1)}{2}E\Bigl[\sup_{s \le t}\|M(s)\|^{p-2}\,G\Bigr] \end{aligned}" />
                <p>ヘルダーの不等式（指数 <InlineMath math="\dfrac{p}{p - 2}" /> と <InlineMath math="\dfrac{p}{2}" />）を使うと、<InlineMath math="\displaystyle S_t = E\displaystyle\sup_{s \le t}\|M(s)\|^p" /> について、<InlineMath math="E\|M(t)\|^p \le \dfrac{p(p - 1)}{2}\,S_t^{(p-2)/p}\,(E\,G^{p/2})^{2/p}" /> である。ドゥーブの不等式（Proposition 1.4-4）により <InlineMath math="S_T \le \Bigl(\dfrac{p}{p - 1}\Bigr)^pE\|M(T)\|^p" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned} &S_T \\ &\le \Bigl(\frac{p}{p - 1}\Bigr)^p\frac{p(p - 1)}{2}\,S_T^{(p-2)/p}\,(E\,G^{p/2})^{2/p} \end{aligned}" />
                <p>局所化により <InlineMath math="S_T \le R^p < \infty" /> なので、両辺を <InlineMath math="S_T^{(p-2)/p}" /> で割って <InlineMath math="p/2" /> 乗すれば、主張の形になる。<InlineMath math="R \to \infty" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">評価の定数は粗いですが、<InlineMath math="p = 2" /> では、ドゥーブの不等式と等長性による評価と一致します。ガウス型の場合に、モーメントの厳密な値と比べてみます。</p>

            <ContentBox type="example" title="Example 2.3-4 (4 次モーメントの厳密な値)">
                <p><InlineMath math="\Phi = I" />、<InlineMath math="X = W" /> について、<InlineMath math="F(x) = \|x\|^4" /> に伊藤の公式を適用する。<InlineMath math="F_{xx} = 4\|x\|^2I + 8\,x \otimes x" /> なので、トレース項は <InlineMath math="\dfrac{1}{2}\mathrm{Tr}(F_{xx}Q) = 2\|x\|^2\mathrm{Tr}\,Q + 4\langle Qx, x \rangle" /> である。期待値をとり、<InlineMath math="E\|W(s)\|^2 = s\,\mathrm{Tr}\,Q" />、<InlineMath math="E\langle QW(s), W(s) \rangle = s\,\mathrm{Tr}\,Q^2" /> を使うと、次を得る。</p>
                <BlockMath math="\begin{aligned} E\|W(t)\|^4 &= \int_0^t\bigl(2s(\mathrm{Tr}\,Q)^2 + 4s\,\mathrm{Tr}\,Q^2\bigr)ds \\ &= t^2\bigl((\mathrm{Tr}\,Q)^2 + 2\,\mathrm{Tr}\,Q^2\bigr) \end{aligned}" />
                <p><InlineMath math="Q = \mathrm{diag}(1, \frac{1}{4})" />、<InlineMath math="t = 1" /> では、<InlineMath math="(1.25)^2 + 2 \times 1.0625 = 3.6875" /> である。Corollary 2.3-1 の上界は、<InlineMath math="c_4 = \bigl((4/3)^4 \cdot 6\bigr)^2 \approx 359.6" /> を使って、<InlineMath math="c_4(\mathrm{Tr}\,Q)^2 \approx 562" /> で、厳密な値の約 150 倍である。定数は粗いが、評価の形（<InlineMath math="\|\Phi\|_{L_2^0}^2" /> の <InlineMath math="p/2" /> 乗の期待値）は正しい。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、この公式を使うときの注意を述べます。</p>

            <ContentBox type="remark" title="半群が入る過程への適用">
                <p>Theorem 2.3-1 は、<InlineMath math="X" /> が伊藤過程のとき、つまり、時間についてなめらかなドリフトと確率積分の和のときに使えます。確率偏微分方程式のマイルド解 <InlineMath math="\displaystyle X(t) = S(t)\xi + \displaystyle\int_0^tS(t - s)B\, dW" /> は、そのままでは伊藤過程ではありません。時刻 <InlineMath math="t" /> が、積分の被積分関数にも入るからです。そのため、マイルド解に対しては、(1) ガラーキン近似で有限次元の方程式にして伊藤の公式を適用してから極限をとる、(2) 強解や弱解の枠組み（§3.3、§4.6）で公式を使う、という方法をとります。</p>
                <p>Example 2.3-4 のように、ガウス型の場合は、伊藤の公式からモーメントの厳密な値が得られます。次の節では、半群が入る確率積分を、「確率コンボリューション」として定義し、その性質を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">「半群が入る過程への適用」までの内容を、次のまとめで整理します。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>伊藤過程 <InlineMath math="X = X_0 + \int\Psi\,ds + \int\Phi\,dW" /> に対して、<InlineMath math="F(t, X(t))" /> の公式は、2 階微分の項が <InlineMath math="\displaystyle \frac{1}{2}\mathrm{Tr}(F_{xx}\Phi Q\Phi^*) = \frac{1}{2}\sum_k\langle F_{xx}\Phi g_k, \Phi g_k\rangle" /> になる点だけが、有限次元と異なる。</li>
                    <li>証明は、<InlineMath math="P_n" /> への射影と有限個のブラウン運動での打ち切りを、有限次元の伊藤の公式で処理し、極限をとる。</li>
                    <li><InlineMath math="F = \|x\|^2" /> では、<InlineMath math="\|X(t)\|^2 = \|X_0\|^2 + 2\int\langle X, \Psi\rangle + 2\int\langle X, \Phi\,dW\rangle + \int\|\Phi\|_{L_2^0}^2\,ds" /> である。<InlineMath math="E\|W(t)\|^2 = t\,\mathrm{Tr}\,Q" /> で、白色雑音ではトレース項が発散する。</li>
                    <li><InlineMath math="p \ge 2" /> について、<InlineMath math="E\sup\|\int\Phi\,dW\|^p \le c_pE(\int\|\Phi\|_{L_2^0}^2\,ds)^{p/2}" /> である。<InlineMath math="E\|W(1)\|^4 = (\mathrm{Tr}\,Q)^2 + 2\,\mathrm{Tr}\,Q^2" /> が、伊藤の公式から厳密に得られる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
