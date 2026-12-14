import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_5_2 } from '../figures/Figures';

export default function WKBAndAiryFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">大きなパラメータをもつ微分方程式 <InlineMath math="y'' = \lambda^2q(x)y" /> は、量子力学や波動の問題に現れます。係数が定数なら指数関数が解ですが、ゆっくり変化する場合にも似た形の近似解があります。これが WKB 法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">係数が定数でない2階の線形微分方程式は、一般には初等関数で解けません。しかし、大きなパラメータがあると、係数が解の振動の尺度に比べてゆっくり変化するとみなせるので、近似解を構成できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">WKB 近似</h2>
            <p className="leading-relaxed">解を <InlineMath math="y = e^{\lambda S}" /> の形において、<InlineMath math="\lambda" /> の高い次数から順に決めると、<InlineMath math="(S')^2 = q" /> と振幅の補正が得られます。その結果の精度は次の定理で保証されます。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (WKB 近似)">
                <p><InlineMath math="q" /> を <InlineMath math="[a,b]" /> 上の滑らかな正の関数とする。<InlineMath math="\lambda \to \infty" /> で、<InlineMath math="y'' = \lambda^2qy" /> には次の形の2つの解 <InlineMath math="y_{\pm}" /> がある。誤差は <InlineMath math="x" /> について一様である。</p>
                <BlockMath math="\begin{aligned} y_{\pm}(x) &= q(x)^{-1/4} \exp\left(\pm\lambda\int_a^x\sqrt{q}\,dt\right) \\ &\quad\times\bigl(1 + O(1/\lambda)\bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \xi = \int_a^x\sqrt{q}\,dt" />、<InlineMath math="w = q^{1/4}y" /> と変換すると、方程式は <InlineMath math="w_{\xi\xi} = (\lambda^2 + r)w" />（<InlineMath math="r" /> は有界）になる。<InlineMath math="w = e^{\lambda\xi}(1 + h)" /> とおくと <InlineMath math="h'' + 2\lambda h' = r(1+h)" /> で、<InlineMath math="h(0) = h'(0) = 0" /> の解は次の積分方程式を満たす。</p>
                <BlockMath math="h(\xi) = \int_0^\xi \frac{1 - e^{-2\lambda(\xi - s)}}{2\lambda}\,r(s)(1 + h(s))\,ds" />
                <p>核は <InlineMath math="1/(2\lambda)" /> 以下なので、逐次近似により解があり、グロンウォールの不等式から <InlineMath math="|h| \le \exp\bigl(\int|r|/(2\lambda)\bigr) - 1 = O(1/\lambda)" /> である。<InlineMath math="y_-" /> は右端から同様に構成する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="q < 0" /> の区間では、指数関数の代わりに振動する解になります。</p>

            <ContentBox type="example" title="Example 2.5-1 (振動する領域)">
                <p><InlineMath math="q = -p^2 < 0" /> のとき、近似解は次の形になる。振幅は <InlineMath math="p^{-1/2}" /> で、波長が長いところほど大きい。</p>
                <BlockMath math="y \approx \frac{A}{\sqrt{p(x)}} \cos\left(\lambda\int p\,dx - \delta\right)" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">近似解の指数の肩には、係数の平方根の積分が現れます。定数係数の場合の指数を、場所ごとに積み重ねたものと考えることができます。振幅の因子は、解の間のロンスキアンが一定であることと対応しています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">転回点とエアリー関数</h2>
            <p className="leading-relaxed"><InlineMath math="q(x) = 0" /> となる点を<b>転回点</b>といいます。そこでは近似の振幅 <InlineMath math="q^{-1/4}" /> が発散し、WKB 近似は使えません。転回点の近くでは <InlineMath math="q" /> を1次式で近似でき、方程式は次の標準形になります。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (エアリー関数)">
                <p>微分方程式 <InlineMath math="y'' = xy" /> を<b>エアリーの方程式</b>という。<InlineMath math="e^{-\pi i/3}" /> の方向の無限遠から <InlineMath math="e^{\pi i/3}" /> の方向の無限遠へ向かう道 <InlineMath math="C" /> による次の積分を、<b>エアリー関数</b>という。</p>
                <BlockMath math="\mathrm{Ai}(x) = \frac{1}{2\pi i}\int_Ce^{t^3/3 - xt}\,dt" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-2 (実積分の形)">
                <p>道 <InlineMath math="C" /> を虚軸に近づけて <InlineMath math="t = is" /> とおくと、次の振動積分の形になる。</p>
                <BlockMath math="\mathrm{Ai}(x) = \frac1\pi\int_0^\infty \cos\left(\frac{s^3}{3} + xs\right)ds" />
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<>エアリー関数 <InlineMath math="\mathrm{Ai}(x)" />。</>}>
                <Fig2_5_2 />
            </Figure>
            <p className="leading-relaxed">積分表示から、方程式を満たすことと大きな引数でのふるまいがわかります。</p>

            <ContentBox type="theorem" title="Theorem 2.5-2 (エアリー関数の性質)">
                <p><InlineMath math="\mathrm{Ai}" /> は整関数でエアリーの方程式を満たす。<InlineMath math="x \to +\infty" /> で、<InlineMath math="\zeta = \frac23x^{3/2}" /> として次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \mathrm{Ai}(x) &\sim \frac{e^{-\zeta}}{2\sqrt{\pi}\,x^{1/4}} \\ \mathrm{Ai}(-x) &= \frac{\sin(\zeta + \pi/4)}{\sqrt{\pi}\,x^{1/4}} + o\left(x^{-1/4}\right) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>道の両端で被積分関数は急速に減るので、積分記号下で微分でき、整関数である。また</p>
                <BlockMath math="\mathrm{Ai}'' - x\,\mathrm{Ai} = \frac{1}{2\pi i}\int_C(t^2 - x)e^{t^3/3 - xt}dt = 0" />
                <p>である。被積分関数が <InlineMath math="e^{t^3/3 - xt}" /> の導関数だからである。第1の漸近式は、<InlineMath math="t = \sqrt{x}\,u" /> とおいて鞍点 <InlineMath math="u = 1" /> に最急降下法を使う。<InlineMath math="\phi(t) = t^3/3 - xt" /> は <InlineMath math="\phi(\sqrt{x}) = -\zeta" />、<InlineMath math="\phi'' = 2\sqrt{x}" /> で、道の向きは <InlineMath math="i" /> である。第2は Example 2.5-2 の形に停留位相法を使う。停留点は <InlineMath math="s = \sqrt{x}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">片側では指数的に減衰し、反対側では振動します。この1つの関数が、2つの領域の WKB 解をつなぎます。</p>

            <ContentBox type="theorem" title="Theorem 2.5-3 (接続公式)">
                <p><InlineMath math="q(x_0) = 0" />、<InlineMath math="q'(x_0) > 0" /> で、他に転回点がないとする。<InlineMath math="x > x_0" /> で減衰する解は、<InlineMath math="x < x_0" /> では次の振動解につながる（<InlineMath math="\lambda \to \infty" /> の主要項、<InlineMath math="A" /> は定数）。</p>
                <BlockMath math="\frac{2A}{|q|^{1/4}} \cos\left(\lambda\int_x^{x_0}\sqrt{|q|}\,dt - \frac\pi4\right)" />
                <p>ここで右側の解は <InlineMath math="\displaystyle Aq^{-1/4}\exp\bigl(-\lambda\int_{x_0}^x\sqrt{q}\,dt\bigr)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="x_0" /> の近くでは <InlineMath math="q \approx q'(x_0)(x - x_0)" /> なので、<InlineMath math="z = (\lambda^2q'(x_0))^{1/3}(x - x_0)" /> により方程式はほぼエアリーの方程式になる。減衰する解は <InlineMath math="\mathrm{Ai}(z)" /> の定数倍である。<InlineMath math="z" /> が正に大きい側と負に大きい側で Theorem 2.5-2 の漸近式を使い、それぞれの WKB 解と係数を合わせる。この近似の誤差を一様に評価する部分は省略する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">接続公式の応用として、固有値を近似的に求めます。</p>

            <ContentBox type="example" title="Example 2.5-3 (調和振動子の固有値)">
                <p><InlineMath math="-y'' + x^2y = Ey" /> には転回点 <InlineMath math="\pm\sqrt{E}" /> がある。両側の接続条件が両立する条件は <InlineMath math="\displaystyle \int_{-\sqrt{E}}^{\sqrt{E}}\sqrt{E - x^2}\,dx = (n + 1/2)\pi" /> である。左辺は <InlineMath math="\pi E/2" /> なので <InlineMath math="E = 2n + 1" /> となり、厳密な固有値と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">このように、近似解を領域ごとに作り、転回点で正しくつなぐことで、問題全体の解がわかります。境界条件を満たすという要求が、固有値を飛び飛びの値に制限するのです。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ボーア＝ゾンマーフェルトの量子化条件">
                <p>Example 2.5-3 の条件は、前期量子論でボーアとゾンマーフェルトが提案した量子化の規則に、<InlineMath math="1/2" /> の補正を加えたものです。WKB の名は、1926年にこの方法を量子力学に使ったヴェンツェル、クラマース、ブリルアンに由来します。</p>
            </ContentBox>
            <p className="leading-relaxed">漸近解析では、厳密な解が書けない問題でも、大きなパラメータがあれば解の主な形がわかります。次章からは、特定の微分方程式から生まれる特殊関数を調べます。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="y'' = \lambda^2qy" /> の解は <InlineMath math="q^{-1/4}e^{\pm\lambda\int\sqrt{q}}" /> で近似できる（Theorem 2.5-1）。</li>
                    <li>転回点の近くの標準形はエアリーの方程式である（Definition 2.5-1、Theorem 2.5-2）。</li>
                    <li>接続公式が、減衰する領域と振動する領域の解を結ぶ（Theorem 2.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
