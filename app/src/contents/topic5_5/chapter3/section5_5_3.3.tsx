import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigRegThreshold } from '../figures/Figures';

export default function WeakAndStrongSolutions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">マイルド解は、方程式を、半群を使って積分形に書き直したものでした。これとは別に、偏微分方程式の理論には、試験関数との内積で方程式を表す弱解と、方程式を <InlineMath math="H" /> の等式として直接満たす強解という、解の概念があります。この節では、これらを確率的な場合に定義し、それぞれが、どのような意味で成り立つのかを、熱方程式の例で比較します。</p>

            <p className="leading-relaxed">特に、強解は、解が <InlineMath math="D(A)" /> に入ることを要求するので、ノイズが粗いと存在しないことを示します。この「強解の正則性要求の高さ」が、弱解やマイルド解が必要になる理由です。以下、<InlineMath math="A" /> の随伴作用素を <InlineMath math="A^*" />、その定義域を <InlineMath math="D(A^*)" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱解</h2>

            <p className="leading-relaxed">半群を使わずに方程式を解釈する方法が、弱解です。方程式の両辺に、<InlineMath math="A^*" /> の定義域にあるテスト関数をかけて内積をとると、非有界作用素 <InlineMath math="A" /> を、テスト関数の側に移すことができます。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (弱解)">
                <p>予測可能な <InlineMath math="H" /> 値の過程 <InlineMath math="X" /> が、<InlineMath math="\displaystyle\sup_{t \le T}E\|X(t)\|^2 < \infty" /> を満たし、すべての <InlineMath math="h \in D(A^*)" /> について、すべての <InlineMath math="t \in [0, T]" /> で、ほとんど確実に次が成り立つとき、<InlineMath math="X" /> を方程式の<b>弱解（weak solution）</b>という。</p>
                <BlockMath math="\begin{aligned} \langle X(t), h \rangle & \\ &= \langle \xi, h \rangle + \int_0^t\bigl(\langle X(s), A^*h \rangle + \langle F(X(s)), h \rangle\bigr)ds \\ &\quad + \sum_{k=1}^\infty\int_0^t\langle B(X(s))g_k, h \rangle\, d\beta_k(s) \end{aligned}" />
                <p>ここで、<InlineMath math="g_k" /> は <InlineMath math="U_0" /> の正規直交基底、<InlineMath math="\beta_k" /> は対応するブラウン運動である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (熱方程式の弱解)">
                <p><InlineMath math="H = U = L^2(0, \pi)" />、<InlineMath math="A = \dfrac{\partial^2}{\partial x^2}" />（ディリクレ条件）、<InlineMath math="F = 0" />、<InlineMath math="B = I" />（白色雑音）、<InlineMath math="\xi = 0" /> とする。<InlineMath math="A" /> は自己共役で、<InlineMath math="A^*h = Ah" /> である。試験関数 <InlineMath math="h = e_k" />（<InlineMath math="A^*e_k = -k^2e_k" />）をとると、弱解の条件は、<InlineMath math="x_k = \langle X, e_k \rangle" /> について次になる。</p>
                <BlockMath math="x_k(t) = -k^2\int_0^tx_k(s)\, ds + \beta_k(t)" />
                <p>これは、<InlineMath math="dx_k = -k^2x_k\,dt + d\beta_k" />、つまりオルンシュタイン＝ウーレンベック過程の方程式で、解は <InlineMath math="\displaystyle x_k(t) = \displaystyle\int_0^te^{-k^2(t-s)}\, d\beta_k(s)" /> である。これは、Example 3.2-2 のマイルド解の成分に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">弱解よりも強い概念が、強解です。強解では、<InlineMath math="X(t)" /> 自身が <InlineMath math="A" /> の定義域に入り、<InlineMath math="AX(t)" /> が通常の意味で積分できます。次の例で見るように、強解が存在するかどうかは、ノイズの滑らかさに強く依存します。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (強解)">
                <p><InlineMath math="H" /> 値で予測可能な過程 <InlineMath math="X" /> が、ほとんど確実に <InlineMath math="X(t) \in D(A)" /> がほとんどすべての <InlineMath math="t" /> で成り立ち、<InlineMath math="\displaystyle\int_0^T\|AX(t)\|\, dt < \infty" /> を満たし、すべての <InlineMath math="t \in [0, T]" /> で、ほとんど確実に次が <InlineMath math="H" /> の等式として成り立つとき、<InlineMath math="X" /> を<b>強解（strong solution）</b>という。</p>
                <BlockMath math="\begin{aligned} &X(t) \\ &= \xi + \int_0^t\bigl(AX(s) + F(X(s))\bigr)ds \\ &\quad + \int_0^tB(X(s))\, dW(s) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (有限次元では 3 つの概念が一致する)">
                <p><InlineMath math="H = \mathbb{R}^d" /> では、<InlineMath math="D(A) = H" />、<InlineMath math="D(A^*) = H" /> なので、<InlineMath math="X(t) \in D(A)" /> の条件は常に成り立つ。強解は、確率微分方程式の通常の（強）解で、弱解の条件は、<InlineMath math="h = e_i" /> とおけば強解の成分表示と同じになる。したがって、有限次元では、強解、弱解、マイルド解（§3.4）が、すべて一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">強解が弱解であることは、すぐに従います。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (強解は弱解)">
                <p><InlineMath math="X" /> が強解ならば、<InlineMath math="X" /> は弱解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>強解の等式の両辺と <InlineMath math="h \in D(A^*)" /> の内積をとる。<InlineMath math="X(s) \in D(A)" /> のとき、<InlineMath math="\langle AX(s), h \rangle = \langle X(s), A^*h \rangle" /> である。確率積分の項は、Proposition 2.2-1 により、<InlineMath math="\displaystyle\sum_k\int\langle B(X)g_k, h \rangle\,d\beta_k" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強解の存在しない例</h2>

            <p className="leading-relaxed">逆は、一般には成り立ちません。熱方程式で、強解が存在しない状況を、具体的に見ます。</p>

            <ContentBox type="example" title="Example 3.3-3 (白色雑音の強解は存在しない)">
                <p>Example 3.2-2 の解 <InlineMath math="X(t) = W_A(t)" />（白色雑音）について、<InlineMath math="X(t) \in D((-A)^\sigma)" /> となるための条件を調べる。<InlineMath math="D((-A)^\sigma)" /> のノルムの 2 乗の期待値は、次で与えられる。</p>
                <BlockMath math="E\|(-A)^\sigma X(t)\|^2 = \sum_kk^{4\sigma}\,\frac{1 - e^{-2k^2t}}{2k^2}" />
                <p><InlineMath math="t > 0" /> を固定すると、この和は、<InlineMath math="k" /> が大きいところで <InlineMath math="\dfrac{1}{2}k^{4\sigma - 2}" /> に比例するので、有限であるための必要十分条件は <InlineMath math="4\sigma - 2 < -1" />、つまり <InlineMath math="\sigma < 1/4" /> である。<InlineMath math="D(A) = D((-A)^1)" /> は <InlineMath math="\sigma = 1" /> で、<InlineMath math="E\|AX(t)\|^2 = \infty" /> となり、<InlineMath math="X(t) \notin D(A)" /> である（ほとんど確実に）。したがって、強解は存在しない。</p>
            </ContentBox>

            <p className="leading-relaxed">ノイズの粗さと、解の正則性の関係を、一般の対角ノイズで確かめます。</p>

            <ContentBox type="example" title="Example 3.3-4 (ノイズの減衰と解の正則性)">
                <p><InlineMath math="q_k = k^{-a}" />（<InlineMath math="a \ge 0" />）とする。<InlineMath math="X(t) \in D((-A)^\sigma)" /> の条件は、<InlineMath math="\displaystyle\sum_kk^{4\sigma - 2 - a} < \infty" />、つまり <InlineMath math="\sigma < \dfrac{1 + a}{4}" /> である。<InlineMath math="a = 0, 1, 2, 3, 4" /> で、臨界の <InlineMath math="\sigma" /> は、<InlineMath math="0.25,\ 0.5,\ 0.75,\ 1,\ 1.25" /> である。</p>
                <p><InlineMath math="D(A)" />（<InlineMath math="\sigma = 1" />）に入るためには、<InlineMath math="\sigma = 1 < (1 + a)/4" />、つまり <InlineMath math="a > 3" /> が必要である。<InlineMath math="a = 3" /> では、<InlineMath math="\displaystyle\sum_k\frac{1}{k}" /> が現れて発散し、<InlineMath math="D(A)" /> に入らない。<InlineMath math="a = 4" /> なら、定常状態で <InlineMath math="\displaystyle E\|AX\|^2 = \displaystyle\sum_k\frac{k^{-4}\cdot k^4}{2k^2} = \frac{\pi^2}{12} \approx 0.8225" /> で有限である。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>ノイズ <InlineMath math="q_k = k^{-a}" /> に対する、確率コンボリューションの正則性の臨界指数 <InlineMath math="\sigma < (1 + a)/4" />（Example 3.3-4）。この直線の下では <InlineMath math="X(t) \in D((-A)^\sigma)" /> で、上では入らない。<InlineMath math="\sigma = 1" />（<InlineMath math="D(A)" />、赤の破線）を超えるのは <InlineMath math="a > 3" /> のときで、白色雑音（<InlineMath math="a = 0" />）では <InlineMath math="\sigma < 0.25" /> にとどまる。</>}>
                <FigRegThreshold />
            </Figure>

            <p className="leading-relaxed">強解が存在しないとき、方程式の意味を保つための弱解の定義は、<InlineMath math="A" /> を、試験関数 <InlineMath math="h" /> の側に移して、<InlineMath math="\langle X, A^*h \rangle" /> とすることで、解自身の正則性への要求を落としています。この点を、まとめて補足します。</p>

            <ContentBox type="remark" title="3 つの解の概念の役割分担">
                <p>強解は、方程式が <InlineMath math="H" /> の等式として成り立つ、最も強い概念ですが、<InlineMath math="X(t) \in D(A)" /> を要求するので、粗いノイズでは存在しません。弱解は、<InlineMath math="A" /> を試験関数 <InlineMath math="h \in D(A^*)" /> に移すことで、この要求を落とします。解自身の正則性は、<InlineMath math="L^2" /> に入ることだけでよく、非線形項 <InlineMath math="F" />、<InlineMath math="B" /> が意味をもつ範囲でのみ、解の正則性を追加で調べます。</p>
                <p>マイルド解は、さらに、半群が方程式の線形部分を厳密に解くことを使い、<InlineMath math="h" /> を <InlineMath math="S^*(t - s)g" /> という時間に依存する試験関数にとったものです。次の節では、この対応を証明して、3 つの概念の包含関係を整理します。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、「3 つの解の概念の役割分担」を含むこの節の内容を、短くまとめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱解は、すべての <InlineMath math="h \in D(A^*)" /> について、<InlineMath math="\displaystyle \langle X(t), h \rangle = \langle \xi, h \rangle + \int(\langle X, A^*h \rangle + \langle F(X), h \rangle)\,ds + \sum_k\int\langle B(X)g_k, h \rangle\,d\beta_k" /> を満たす。</li>
                    <li>強解は、<InlineMath math="X(t) \in D(A)" /> で、方程式が <InlineMath math="H" /> の等式として成り立つ。強解は弱解である。有限次元では、強解、弱解、マイルド解が一致する。</li>
                    <li>白色雑音で駆動される 1 次元の熱方程式では、<InlineMath math="X(t) \in D((-A)^\sigma)" /> は <InlineMath math="\sigma < 1/4" /> のときに限り、強解は存在しない。</li>
                    <li><InlineMath math="q_k = k^{-a}" /> のノイズでは、<InlineMath math="\sigma < (1 + a)/4" /> が臨界で、強解（<InlineMath math="\sigma = 1" />）が存在し得るのは <InlineMath math="a > 3" /> のときである。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
