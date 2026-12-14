import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_3 } from '../figures/Figures';

export default function StirlingFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">大きな階乗を直接計算するのは大変です。スターリングの公式は、<InlineMath math="n!" /> の大きさを初等関数で近似します。ラプラスの方法を使うと短く証明でき、さらに精密な展開も得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">階乗は非常に速く増大します。大きさの程度を知りたいだけなら、すべての積を計算する必要はありません。<InlineMath math="x" /> のべきと指数関数を使った式で、相対誤差の小さい近似が得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">主要項</h2>

            <ContentBox type="theorem" title="Theorem 2.3-1 (スターリングの公式)">
                <p>実数 <InlineMath math="x \to \infty" /> で次が成り立つ。</p>
                <BlockMath math="\Gamma(x+1) \sim \sqrt{2\pi x}\left(\frac{x}{e}\right)^x" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t = xu" /> と置換すると</p>
                <BlockMath math="\Gamma(x+1) = x^{x+1}\int_0^\infty e^{x(\log u - u)}du" />
                <p>である。<InlineMath math="\phi(u) = \log u - u" /> は <InlineMath math="u = 1" /> だけで最大値 <InlineMath math="-1" /> をとり、<InlineMath math="\phi''(1) = -1" /> である。<InlineMath math="u \ge 3" /> の部分は <InlineMath math="\phi(u) \le -u/2" /> より <InlineMath math="O(e^{-3x/2})" /> で、主要項より指数的に小さい。残りに Theorem 2.2-2 を適用すると、積分は <InlineMath math="e^{-x}\sqrt{2\pi/x}" /> と漸近的に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な数で、近似の精度を確かめます。</p>

            <ContentBox type="example" title={<span>Example 2.3-1 (<InlineMath math="10!" /> の近似)</span>}>
                <p><InlineMath math="10! = 3628800" /> に対し、<InlineMath math="\sqrt{20\pi}\,(10/e)^{10} \approx 3598696" /> である。相対誤差は約 <InlineMath math="0.83\%" /> で、およそ <InlineMath math="1/(12 \cdot 10)" /> に等しい。</p>
            </ContentBox>
            <p className="leading-relaxed">この誤差の項まで含めて、展開できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">主要項の相対誤差は、ほぼ <InlineMath math="1/(12x)" /> の大きさです。したがって、引数が大きくなるほど相対的には正確になります。ただし、差そのものは大きくなるので、比で近似していることを忘れないでください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ビネの公式と精密化</h2>
            <p className="leading-relaxed">主要項からのずれを、次の関数で表します。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (スターリングの剰余)">
                <p><InlineMath math="x > 0" /> に対し、次の <InlineMath math="\mu(x)" /> を<b>ビネ関数</b>（スターリングの剰余）という。</p>
                <BlockMath math="\begin{aligned} \mu(x) = \log\Gamma(x) &- \left(x - \tfrac12\right)\log x \\ &+ x - \tfrac12\log 2\pi \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (差分の計算)">
                <p>Theorem 2.3-1 より <InlineMath math="\mu(x) \to 0" /> である。また関数等式を使って直接計算すると、次の差分が得られる。</p>
                <BlockMath math="\mu(x) - \mu(x+1) = \left(x + \tfrac12\right)\log\left(1 + \tfrac1x\right) - 1" />
            </ContentBox>
            <p className="leading-relaxed">差分と極限がわかれば、関数は一意に定まります。これを使って積分表示を確認します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (ビネの公式)">
                <p><InlineMath math="x > 0" /> で次が成り立つ。</p>
                <BlockMath math="\mu(x) = \int_0^\infty \left(\frac{1}{e^t - 1} - \frac1t + \frac12\right)\frac{e^{-xt}}{t}\,dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="\nu(x)" /> とする。被積分関数の括弧は <InlineMath math="t \to 0" /> で <InlineMath math="t/12" /> の程度なので積分は収束し、<InlineMath math="\nu(x) \to 0" /> である。<InlineMath math="g(x) = \nu(x) - \nu(x+1)" /> は</p>
                <BlockMath math="g(x) = \int_0^\infty\left(\frac{1 + e^{-t}}{2} - \frac{1 - e^{-t}}{t}\right)\frac{e^{-xt}}{t}\,dt" />
                <p>となる。2回微分して積分すると</p>
                <BlockMath math="g''(x) = \frac12\left(\frac1{x^2} + \frac1{(x+1)^2}\right) - \frac1x + \frac1{x+1}" />
                <p>である。これは Example 2.3-2 の右辺の2階導関数と一致する。両者とその導関数は <InlineMath math="x \to \infty" /> で <InlineMath math="0" /> に近づくので、<InlineMath math="g" /> は <InlineMath math="\mu(x) - \mu(x+1)" /> に等しい。したがって <InlineMath math="\mu - \nu" /> は周期 <InlineMath math="1" /> をもち <InlineMath math="0" /> に収束するので、恒等的に <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この積分表示にワトソンの補題を適用すると、剰余の展開が得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-3 (スターリング級数)">
                <p><InlineMath math="x \to \infty" /> で次の漸近展開が成り立つ。</p>
                <BlockMath math="\mu(x) \sim \frac{1}{12x} - \frac{1}{360x^3} + \frac{1}{1260x^5} - \cdots" />
                <p>一般項は、ベルヌーイ数 <InlineMath math="B_{2n}" /> により <InlineMath math="B_{2n}/(2n(2n-1)x^{2n-1})" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ベルヌーイ数は <InlineMath math="\displaystyle t/(e^t - 1) = \sum B_kt^k/k!" /> で定まる。これより、ビネの公式の被積分関数で <InlineMath math="e^{-xt}" /> に掛かる部分は</p>
                <BlockMath math="\sum_{n=1}^\infty\frac{B_{2n}}{(2n)!}\,t^{2n-2}" />
                <p>と展開できる。ワトソンの補題を適用すると、<InlineMath math="t^{2n-2}" /> の項は <InlineMath math="(2n-2)!/x^{2n-1}" /> になる。<InlineMath math="B_2 = 1/6" />、<InlineMath math="B_4 = -1/30" />、<InlineMath math="B_6 = 1/42" /> を代入する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">補正項を1つ加えるだけで、精度は大きく向上します。</p>

            <ContentBox type="example" title="Example 2.3-3 (補正した近似)">
                <p><InlineMath math="\log 10!" /> の近似に <InlineMath math="1/(12\cdot 10)" /> を加えると、<InlineMath math="\sqrt{20\pi}(10/e)^{10}e^{1/120} \approx 3628810" /> となる。相対誤差は約 <InlineMath math="3\times10^{-6}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<><InlineMath math="n!" /> とスターリングの近似の比。</>}>
                <Fig2_3_3 />
            </Figure>
            <p className="leading-relaxed">組合せの数や確率を評価するときは、階乗の対数をとった形がよく使われます。積と商が和と差になり、大きな項どうしの打ち消し合いを見通しよく計算できるからです。</p>
            <p className="leading-relaxed">精度がどこまで必要かに応じて、主要項だけを使うか、補正項を加えるかを選びます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="統計力学のエントロピー">
                <p>統計力学では、<InlineMath math="N" /> 個の粒子の配置の数に <InlineMath math="N!" /> が現れます。<InlineMath math="N" /> がアボガドロ数の程度なので、<InlineMath math="\log N! \approx N\log N - N" /> という近似で十分です。ボルツマンのエントロピーの計算は、この公式に支えられています。</p>
            </ContentBox>
            <p className="leading-relaxed">スターリングの公式は、漸近解析の方法が具体的な成果を生む典型例です。次節では、指数が純虚数や複素数になる場合へ、方法を拡張します。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\Gamma(x+1) \sim \sqrt{2\pi x}(x/e)^x" /> が成り立つ（Theorem 2.3-1）。</li>
                    <li>剰余 <InlineMath math="\mu(x)" /> はビネの積分公式で表せる（Definition 2.3-1、Theorem 2.3-2）。</li>
                    <li>ワトソンの補題から、ベルヌーイ数を係数とする漸近展開が得られる（Theorem 2.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
