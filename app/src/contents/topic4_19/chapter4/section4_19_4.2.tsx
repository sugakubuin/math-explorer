import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41915 } from '../figures/Figures';

export default function ItoFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">通常の微積分では、合成関数の微分は連鎖律で計算できます。ブラウン運動を含む量では、この公式がそのままでは成り立ちません。前の節の <InlineMath math="\displaystyle \int B \, dB" /> の計算にあった <InlineMath math="-t/2" /> が、その現れです。</p>

            <p className="leading-relaxed">理由は、ブラウン運動の増分の2乗が時間の長さと同じ大きさをもつことにあります。テイラー展開の2次の項が、極限で消えずに残るのです。この修正項を含む変数変換公式が伊藤の公式です。確率解析の計算のほとんどは、この公式から始まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">伊藤過程と2乗和</h2>

            <p className="leading-relaxed">時間についての積分と伊藤積分の和で表される過程が、扱いの対象です。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (伊藤過程)">
                <p><InlineMath math="X_0" /> を <InlineMath math="\mathcal{F}_0" /> 可測とし、発展的可測な <InlineMath math="a, H" /> が <InlineMath math="\displaystyle \int_0^T |a_s| \, ds < \infty" />、<InlineMath math="\displaystyle \int_0^T H_s^2 \, ds < \infty" /> を満たすとする。</p>
                <BlockMath math="X_t = X_0 + \int_0^t a_s \, ds + \int_0^t H_s \, dB_s" />
                <p className="mt-2">と表される過程を<b>伊藤過程</b>という。略して <InlineMath math="dX_t = a_t \, dt + H_t \, dB_t" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (ドリフトをもつブラウン運動)">
                <p><InlineMath math="X_t = x + \mu t + \sigma B_t" /> は <InlineMath math="a = \mu" />、<InlineMath math="H = \sigma" /> の伊藤過程である。<InlineMath math="E X_t = x + \mu t" />、<InlineMath math="\mathrm{Var}(X_t) = \sigma^2 t" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">公式の証明の中心は、増分の2乗に重みをつけた和の極限です。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (重みつき2乗和)">
                <p><InlineMath math="Y" /> を有界な連続適合過程とする。分割の幅が <InlineMath math="0" /> に近づくとき、次の和は <InlineMath math="0" /> に <InlineMath math="L^2" /> 収束する。</p>
                <BlockMath math="\sum_j Y_{s_j} \big( (B_{s_{j+1}} - B_{s_j})^2 - (s_{j+1} - s_j) \big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各項は <InlineMath math="\mathcal{F}_{s_j}" /> についての条件付き平均が <InlineMath math="0" /> なので、異なる項は直交する。<InlineMath math="E[(\Delta B^2 - \Delta s)^2] = 2 \Delta s^2" /> だから、和の2乗の期待値は <InlineMath math="\displaystyle 2 (\sup |Y|)^2 \sum \Delta s^2" /> 以下で、<InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">伊藤の公式</h2>

            <p className="leading-relaxed">時間と空間の両方に依存する関数について述べます。<InlineMath math="\partial_t f" />、<InlineMath math="\partial_x f" />、<InlineMath math="\partial_{xx} f" /> が連続な関数を <InlineMath math="C^{1,2}" /> 級といいます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (伊藤の公式)">
                <p><InlineMath math="f(t,x)" /> が <InlineMath math="C^{1,2}" /> 級で <InlineMath math="X" /> が伊藤過程ならば、<InlineMath math="Y_t = f(t, X_t)" /> も伊藤過程で</p>
                <BlockMath math="\begin{aligned} dY_t &= \Big( \partial_t f + a_t \partial_x f + \frac{H_t^2}{2} \partial_{xx} f \Big) dt \\ &\quad + H_t \, \partial_x f \, dB_t \end{aligned}" />
                <p className="mt-2">が成り立つ。右辺の <InlineMath math="f" /> の導関数は <InlineMath math="(t, X_t)" /> で評価する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1段階。<InlineMath math="a, H" /> が単純過程で、<InlineMath math="f" /> の導関数が有界とする。<InlineMath math="a, H" /> が定数の区間を細かく分割し、各小区間でテイラー展開する。</p>
                <BlockMath math="\Delta Y = \partial_t f \Delta s + \partial_x f \Delta X + \frac{1}{2} \partial_{xx} f (\Delta X)^2 + R" />
                <p className="mt-2"><InlineMath math="\partial_x f \Delta X" /> の和は、時間の積分と伊藤積分に収束する。<InlineMath math="(\Delta X)^2 = H^2 \Delta B^2 + 2 H a \Delta s \Delta B + a^2 \Delta s^2" /> のうち後の2項の和は <InlineMath math="0" /> に収束し、第1項の和は Lemma 4.2-1 より <InlineMath math="H^2" /> の時間積分の形に収束する。導関数の一様連続性より、<InlineMath math="R" /> の和は <InlineMath math="(\Delta s + (\Delta X)^2)" /> の和の小さな定数倍以下で、<InlineMath math="0" /> に確率収束する。</p>
                <p className="mt-2">第2段階。<InlineMath math="a, H" /> が有界な場合は、単純過程で <InlineMath math="L^2" /> 近似する。<InlineMath math="X" /> の近似は、部分列をとれば一様に概収束するので、両辺の各項が極限に移る。</p>
                <p className="mt-2">第3段階。一般の場合は、<InlineMath math="|X|" /> や <InlineMath math="\displaystyle \int (|a| + H^2) ds" /> が <InlineMath math="n" /> を超える時刻で停止し、その範囲で <InlineMath math="a, H" /> を大きさ <InlineMath math="K" /> で打ち切る。<InlineMath math="f" /> も有界な範囲の外で修正する。<InlineMath math="K \to \infty" />、続いて <InlineMath math="n \to \infty" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<><InlineMath math="B_t^2" /> と <InlineMath math="\displaystyle 2 \int B \, dB" /> の差は、時間 <InlineMath math="t" /> に等しい。通常の連鎖律には現れない項である。</>}>
                <Fig41915 />
            </Figure>

            <p className="leading-relaxed">公式の見た目は、通常の連鎖律に <InlineMath math="\frac{1}{2} H^2 \partial_{xx} f \, dt" /> を加えたものです。形式的には <InlineMath math="(dB)^2 = dt" /> として2次まで展開すれば得られます。</p>

            <ContentBox type="example" title="Example 4.2-2 (べき乗の平均)">
                <p><InlineMath math="f(x) = x^4" /> に適用すると <InlineMath math="d(B^4) = 6 B^2 \, dt + 4 B^3 \, dB" /> である。確率積分の平均は <InlineMath math="0" /> だから</p>
                <BlockMath math="E[B_t^4] = 6 \int_0^t s \, ds = 3 t^2" />
                <p className="mt-2">となり、正規分布の4次モーメントと一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">もう1つの基本的な例は指数関数です。これは第4章の後半の主役になります。</p>

            <ContentBox type="example" title="Example 4.2-3 (指数マルチンゲール)">
                <p><InlineMath math="Z_t = \exp(B_t - t/2)" /> に <InlineMath math="f(t,x) = e^{x - t/2}" /> として公式を適用する。<InlineMath math="\partial_t f + \partial_{xx} f / 2 = 0" /> だから <InlineMath math="dZ_t = Z_t \, dB_t" /> となる。通常の指数関数 <InlineMath math="e^x" /> の役割を、この <InlineMath math="Z" /> が果たす。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積の公式</h2>

            <p className="leading-relaxed">2つの伊藤過程の積も、公式から導けます。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (積の公式)">
                <p><InlineMath math="dX = a \, dt + H \, dB" />、<InlineMath math="dY = c \, dt + K \, dB" /> ならば、次が成り立つ。</p>
                <BlockMath math="d(XY) = X \, dY + Y \, dX + H K \, dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="2XY = (X+Y)^2 - X^2 - Y^2" /> である。<InlineMath math="f(x) = x^2" /> の伊藤の公式は <InlineMath math="d(X^2) = 2 X \, dX + H^2 \, dt" /> だから、3つを組み合わせると主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここで <InlineMath math="X \, dY" /> は <InlineMath math="X c \, dt + X K \, dB" /> を意味します。一般に、伊藤過程に関する積分はこのように、係数を掛けたものとして定めます。</p>

            <ContentBox type="example" title="Example 4.2-4 (時間との積)">
                <p><InlineMath math="X_t = t" />、<InlineMath math="Y = B" /> では <InlineMath math="H = 0" /> だから <InlineMath math="d(tB_t) = t \, dB_t + B_t \, dt" /> である。したがって <InlineMath math="\displaystyle \int_0^t s \, dB_s = t B_t - \int_0^t B_s \, ds" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">片方が滑らかなら修正項は現れず、通常の部分積分と同じ形になります。</p>

            <ContentBox type="remark" title="多次元の伊藤の公式">
                <p>独立な複数のブラウン運動がある場合も同様で、<InlineMath math="(dB^i)(dB^j)" /> は <InlineMath math="i = j" /> のとき <InlineMath math="dt" />、異なるとき <InlineMath math="0" /> と置き換えます。このとき2次の項に、ラプラシアンが現れます。偏微分方程式との関係はここから始まります。</p>
            </ContentBox>

            <p className="leading-relaxed">この公式は、この章の残りのすべての節で使います。</p>

            <p className="leading-relaxed">実際に公式を使うときは、まず調べたい量がどの関数の値かを決め、次に導関数を計算して、時間の積分の項と確率積分の項に分けます。時間の積分の項が消える関数を選べば、マルチンゲールが得られます。この考え方は、次の章の生成作用素につながります。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>伊藤の公式は、連鎖律に2次の修正項 <InlineMath math="\frac{1}{2} H^2 \partial_{xx} f \, dt" /> を加えたものである。</li>
                    <li>積の公式には、<InlineMath math="H K \, dt" /> の項が現れる。</li>
                    <li>計算では <InlineMath math="(dB)^2 = dt" /> と置き換える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
