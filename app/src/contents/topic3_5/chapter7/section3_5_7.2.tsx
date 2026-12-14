import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HeatKernelProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                全直線上の熱方程式では、原点に集中した単位の熱量が広がっていく様子を表す特別な解が、すべての解の基礎になります。この節では、この解（熱核）を定義し、その性質を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">初期状態が一点に集中している場合を解いておけば、一般の初期状態はその重ね合わせとして扱えます。このような基本になる解を見つけ、性質を詳しく調べておくことが、この節の目的です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">熱核の導出</h2>

            <p className="leading-relaxed">
                熱核は、時間とともに幅が <InlineMath math="\sqrt{t}" /> に比例して広がるガウス関数です。
            </p>

            <ContentBox type="definition" title="Definition 7.2-1 (熱核)">
                <p><InlineMath math="x \in \mathbb{R}" />、<InlineMath math="t > 0" /> に対して</p>
                <BlockMath math="K(x, t) = \frac{1}{\sqrt{4\pi\kappa t}}\,e^{-x^2/(4\kappa t)}" />
                <p>を熱方程式 <InlineMath math="u_t = \kappa u_{xx}" /> の<b>熱核</b>（<b>基本解</b>、heat kernel）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (熱核の値と全積分)">
                <p><InlineMath math="\kappa = 1" /> のとき <InlineMath math="K(0, t) = 1/\sqrt{4\pi t}" /> で、</p>
                <p>(1) <InlineMath math="t = 0.01" /> で <InlineMath math="K(0, t) \approx 2.821" /></p>
                <p>(2) <InlineMath math="t = 0.1" /> で <InlineMath math="K(0, t) \approx 0.892" /></p>
                <p>(3) <InlineMath math="t = 1" /> で <InlineMath math="K(0, t) \approx 0.282" /></p>
                <p>である。中心の高さは <InlineMath math="t^{-1/2}" /> に比例して下がる。一方、ガウス積分 <InlineMath math="\int e^{-y^2}dy = \sqrt{\pi}" /> と置換 <InlineMath math="x = \sqrt{4t}\,y" /> から</p>
                <BlockMath math="\int_{-\infty}^\infty K(x, t)\,dx = \frac{\sqrt{4t}}{\sqrt{4\pi t}}\int_{-\infty}^\infty e^{-y^2}\,dy = 1" />
                <p>であり、全熱量は時間によらず 1 である。</p>
            </ContentBox>

            <p className="leading-relaxed">以下の性質は、次節の解の公式の証明でそのまま使います。</p>

            <p className="leading-relaxed">
                熱核の基本的な性質をまとめます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (熱核の性質)">
                <p>(1) <InlineMath math="K" /> は <InlineMath math="t > 0" /> で熱方程式 <InlineMath math="K_t = \kappa K_{xx}" /> を満たす。</p>
                <p>(2) <InlineMath math="K > 0" /> かつ <InlineMath math="\displaystyle \int_{-\infty}^\infty K(x, t)\,dx = 1" /> である。</p>
                <p>(3) 任意の <InlineMath math="\delta > 0" /> に対し、<InlineMath math="t \to +0" /> のとき <InlineMath math="\displaystyle \int_{|x|>\delta}K(x, t)\,dx \to 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 直接微分すると</p>
                <BlockMath math="\begin{aligned} K_x &= -\frac{x}{2\kappa t}K, \\ K_{xx} &= \Big(\frac{x^2}{4\kappa^2t^2} - \frac{1}{2\kappa t}\Big)K, \\ K_t &= \Big(\frac{x^2}{4\kappa t^2} - \frac{1}{2t}\Big)K \end{aligned}" />
                <p>なので <InlineMath math="K_t = \kappa K_{xx}" /> である。</p>
                <p>(2) 正値性は明らかである。置換 <InlineMath math="y = x/\sqrt{4\kappa t}" /> で <InlineMath math="\int K\,dx = \pi^{-1/2}\int e^{-y^2}dy = 1" /> である。</p>
                <p>(3) 同じ置換で</p>
                <BlockMath math="\int_{|x|>\delta}K\,dx = \frac{1}{\sqrt{\pi}}\int_{|y|>\delta/\sqrt{4\kappa t}}e^{-y^2}\,dy" />
                <p>であり、<InlineMath math="t \to +0" /> で積分範囲の下限が <InlineMath math="\infty" /> に向かうので、可積分関数の裾の積分として 0 に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) と (3) は、<InlineMath math="t \to +0" /> で <InlineMath math="K" /> の熱量が原点に集中すること、つまり <InlineMath math="K(\cdot, t)" /> がデルタ関数に近づくことを表しています。熱核の形は、次のように方程式の対称性から導くこともできます。
            </p>

            <ContentBox type="example" title="Example 7.2-2 (自己相似解としての導出)">
                <p><InlineMath math="\kappa = 1" /> とする。熱方程式は <InlineMath math="x \mapsto \lambda x" />、<InlineMath math="t \mapsto \lambda^2t" /> の変換で不変なので、<InlineMath math="u = t^{-1/2}v(\xi)" />、<InlineMath math="\xi = x/\sqrt{t}" /> の形の解を探す。<InlineMath math="t^{-1/2}" /> は全積分を一定にするための因子である。計算すると</p>
                <BlockMath math="\begin{aligned} u_t &= -\frac{1}{2}t^{-3/2}\big(v + \xi v'\big), \\ u_{xx} &= t^{-3/2}v'' \end{aligned}" />
                <p>なので、方程式は <InlineMath math="v'' + \frac{1}{2}(\xi v)' = 0" /> となる。<InlineMath math="\xi \to \pm\infty" /> で <InlineMath math="v, v' \to 0" /> とすると積分定数は 0 で、<InlineMath math="v' + \xi v/2 = 0" /> である。これを解くと <InlineMath math="v = Ae^{-\xi^2/4}" /> であり、全積分を 1 にすると <InlineMath math="A = 1/\sqrt{4\pi}" />、すなわち <InlineMath math="u = K(x, t)" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">熱核が方程式を満たし、全体の熱量が常に一定であることを確かめました。次に、時間を分割して考えたときの整合性を調べます。これは熱の広がり方が持つ重要な構造です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">熱核の性質</h2>

            <p className="leading-relaxed">
                時間 <InlineMath math="s" /> だけ広がった後、さらに時間 <InlineMath math="t" /> だけ広がることは、時間 <InlineMath math="t + s" /> だけ広がることと同じです。これを式で表したのが半群性です。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (半群性)">
                <p><InlineMath math="t, s > 0" /> に対して</p>
                <BlockMath math="\int_{-\infty}^\infty K(x - y, t)K(y, s)\,dy = K(x, t + s)" />
                <p>が成り立つ。すなわち <InlineMath math="K(\cdot, t) * K(\cdot, s) = K(\cdot, t + s)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>指数部分を <InlineMath math="y" /> について平方完成すると、<InlineMath math="m = sx/(t + s)" />、<InlineMath math="\alpha = (t + s)/(4\kappa ts)" /> として</p>
                <BlockMath math="\begin{aligned} &\frac{(x - y)^2}{4\kappa t} + \frac{y^2}{4\kappa s} \\ &= \alpha(y - m)^2 + \frac{x^2}{4\kappa(t + s)} \end{aligned}" />
                <p>である（<InlineMath math="y^2" />、<InlineMath math="y" />、定数の各項の係数を比べればよい）。ガウス積分 <InlineMath math="\int e^{-\alpha(y-m)^2}dy = \sqrt{\pi/\alpha}" /> から、左辺は</p>
                <BlockMath math="\begin{aligned} &\frac{1}{4\pi\kappa\sqrt{ts}}\sqrt{\frac{4\pi\kappa ts}{t + s}}\,e^{-x^2/(4\kappa(t+s))} \\ &= \frac{1}{\sqrt{4\pi\kappa(t + s)}}\,e^{-x^2/(4\kappa(t+s))} \end{aligned}" />
                <p>となり、<InlineMath math="K(x, t + s)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">抽象的な公式は、具体的な点で値を比べると理解が深まります。まず一番簡単な点で確かめます。</p>

            <p className="leading-relaxed">
                <InlineMath math="x = 0" /> の場合を、平方完成を使わずに直接確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-3 (原点での半群性)">
                <p><InlineMath math="K" /> は <InlineMath math="x" /> について偶関数なので、<InlineMath math="x = 0" /> での左辺は</p>
                <BlockMath math="\begin{aligned} &\int K(y, t)K(y, s)\,dy \\ &= \frac{1}{4\pi\kappa\sqrt{ts}}\int e^{-y^2(t+s)/(4\kappa ts)}\,dy \\ &= \frac{1}{4\pi\kappa\sqrt{ts}}\sqrt{\frac{4\pi\kappa ts}{t + s}} = \frac{1}{\sqrt{4\pi\kappa(t + s)}} \end{aligned}" />
                <p>であり、<InlineMath math="K(0, t + s)" /> に一致する。<InlineMath math="\kappa = 1" />、<InlineMath math="t = s = 0.05" /> なら、値は <InlineMath math="K(0, 0.1) \approx 0.892" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                熱核と正規分布の関係から、半群性には確率論的な意味があります。
            </p>

            <ContentBox type="remark" title="確率論との接続">
                <p><InlineMath math="K(\cdot, t)" /> は平均 0、分散 <InlineMath math="2\kappa t" /> の正規分布の確率密度です。独立な確率変数の和の密度は密度の畳み込みなので、半群性は「分散 <InlineMath math="2\kappa t" /> と <InlineMath math="2\kappa s" /> の独立な正規変数の和は、分散 <InlineMath math="2\kappa(t + s)" /> の正規変数である」ことに対応します。熱核は、ブラウン運動する粒子の時刻 <InlineMath math="t" /> での位置の分布でもあります。</p>
            </ContentBox>

            <p className="leading-relaxed">熱核は、滑らかで、正の値をとり、積分が <InlineMath math="1" /> になる関数です。この3つの性質が、次節で作る解に滑らかさや正値性をもたらします。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>熱核 <InlineMath math="K = (4\pi\kappa t)^{-1/2}e^{-x^2/(4\kappa t)}" /> は熱方程式の正の解で、全積分は 1 である。</li>
                    <li><InlineMath math="t \to +0" /> で熱核の熱量は原点に集中し、デルタ関数に近づく。</li>
                    <li>熱核は、スケール変換に関する自己相似解として導かれる。</li>
                    <li>半群性 <InlineMath math="K(\cdot, t) * K(\cdot, s) = K(\cdot, t + s)" /> が成り立ち、正規分布の分散の加法性に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
