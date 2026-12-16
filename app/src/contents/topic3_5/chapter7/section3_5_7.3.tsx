import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_3_1, Fig7_3_2 } from '../figures/Figures';

export default function HeatInitialValueProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                初期温度 <InlineMath math="f(y)" /> は、各点 <InlineMath math="y" /> に置かれた熱量 <InlineMath math="f(y)\,dy" /> の集まりと見なせます。各点の熱量は熱核に従って広がるので、それらを重ね合わせれば解が得られます。この節では、この考えで初期値問題を解き、さらに熱源のある問題に拡張します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">熱方程式は線形なので、解を足し合わせても解になります。点ごとに置いた熱量が別々に広がり、その結果を加え合わせたものが全体の温度分布です。和が無限個になるので、積分の形で表します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">畳み込み解の構成</h2>

            <p className="leading-relaxed">
                重ね合わせは、熱核と初期値の畳み込みで表されます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (熱方程式の初期値問題の解)">
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}" /> 上の有界可測関数とし、<InlineMath math="t > 0" /> で</p>
                <BlockMath math="u(x, t) = \int_{-\infty}^\infty K(x - y, t)f(y)\,dy" />
                <p>とおく。このとき次が成り立つ。</p>
                <p>(1) <InlineMath math="u" /> は <InlineMath math="t > 0" /> で <InlineMath math="C^\infty" /> 級であり、<InlineMath math="u_t = \kappa u_{xx}" /> を満たす。</p>
                <p>(2) <InlineMath math="|u(x, t)| \le \sup|f|" /> である。</p>
                <p>(3) <InlineMath math="f" /> が点 <InlineMath math="x_0" /> で連続ならば、<InlineMath math="(x, t) \to (x_0, +0)" /> のとき <InlineMath math="u(x, t) \to f(x_0)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="K" /> の偏導関数は、<InlineMath math="x" /> と <InlineMath math="1/t" /> の多項式と <InlineMath math="K" /> の積である。<InlineMath math="t" /> が <InlineMath math="[t_1, t_2]" />（<InlineMath math="t_1 > 0" />）、<InlineMath math="x" /> が有界区間を動くとき、<InlineMath math="K(x - y, t)" /> の偏導関数は <InlineMath math="y" /> の多項式と <InlineMath math="e^{-y^2/(8\kappa t_2)}" /> の積の定数倍で一様に抑えられ、これは可積分である。<InlineMath math="f" /> は有界なので、優収束定理により積分記号下で何回でも微分でき、Proposition 7.2-1 (1) から <InlineMath math="u_t - \kappa u_{xx} = \int(K_t - \kappa K_{xx})f\,dy = 0" /> である。</p>
                <p>(2) <InlineMath math="K > 0" />、<InlineMath math="\int K = 1" /> から <InlineMath math="|u| \le \sup|f|\int K\,dy = \sup|f|" /> である。</p>
                <p>(3) <InlineMath math="M = \sup|f|" /> とする。<InlineMath math="\int K = 1" /> から</p>
                <BlockMath math="u(x, t) - f(x_0) = \int K(x - y, t)\big(f(y) - f(x_0)\big)\,dy" />
                <p>である。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="|y - x_0| < \delta" /> で <InlineMath math="|f(y) - f(x_0)| < \varepsilon" /> となる <InlineMath math="\delta" /> をとる。<InlineMath math="|x - x_0| < \delta/2" /> とすると、積分を <InlineMath math="|y - x_0| < \delta" /> の部分と残りに分けて</p>
                <BlockMath math="|u(x, t) - f(x_0)| \le \varepsilon + 2M\int_{|z|>\delta/2}K(z, t)\,dz" />
                <p>である（残りの部分では <InlineMath math="|x - y| > \delta/2" />）。Proposition 7.2-1 (3) から第 2 項は <InlineMath math="t \to +0" /> で 0 に収束するので、<InlineMath math="\limsup|u - f(x_0)| \le \varepsilon" /> である。<InlineMath math="\varepsilon" /> は任意なので主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">抽象的な積分の公式だけでは様子がわかりにくいので、計算できる例を見ます。</p>

            <p className="leading-relaxed">
                ガウス型の初期値では、解を閉じた形で書けます。
            </p>

            <ContentBox type="example" title="Example 7.3-1 (ガウス型の初期値)">
                <p><InlineMath math="a > 0" />、<InlineMath math="f = e^{-ax^2}" /> とする。<InlineMath math="4\kappa t_0 = 1/a" /> となる <InlineMath math="t_0" /> をとると <InlineMath math="f = \sqrt{\pi/a}\,K(x, t_0)" /> なので、半群性（Proposition 7.2-2）から <InlineMath math="u = \sqrt{\pi/a}\,K(x, t + t_0)" /> である。<InlineMath math="4\kappa(t + t_0) = (1 + 4\kappa at)/a" /> を代入すると</p>
                <BlockMath math="u(x, t) = \frac{1}{\sqrt{1 + 4\kappa at}}\exp\Big(-\frac{ax^2}{1 + 4\kappa at}\Big)" />
                <p>である。山の高さは <InlineMath math="(1 + 4\kappa at)^{-1/2}" /> に下がり、幅は <InlineMath math="\sqrt{1 + 4\kappa at}" /> 倍に広がる。</p>
            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>ガウス型の初期値 <InlineMath math="e^{-x^2}" />（<InlineMath math="\kappa=1" />）の解。<InlineMath math="t=0,0.25,1" /> で、山の高さは <InlineMath math="(1+4t)^{-1/2}" /> に下がり、幅は広がる。</>}>
                <Fig7_3_1 />
            </Figure>

            <p className="leading-relaxed">不連続な初期値の場合も計算します。</p>

            <ContentBox type="example" title="Example 7.3-2 (ステップ型の初期値)">
                <p><InlineMath math="f" /> を <InlineMath math="x > 0" /> で 1、<InlineMath math="x < 0" /> で 0 とする。<InlineMath math="z = x - y" /> と置換し、誤差関数 <InlineMath math="\displaystyle \mathrm{erf}(z) = \frac{2}{\sqrt{\pi}}\int_0^ze^{-s^2}ds" /> を使うと</p>
                <BlockMath math="\begin{aligned} u(x, t) &= \int_0^\infty K(x - y, t)\,dy = \int_{-\infty}^xK(z, t)\,dz \\ &= \frac{1}{2}\Big(1 + \mathrm{erf}\frac{x}{2\sqrt{\kappa t}}\Big) \end{aligned}" />
                <p>である。<InlineMath math="t > 0" /> では不連続な初期値がただちに滑らかになり、<InlineMath math="x = 0" /> では常に <InlineMath math="u = 1/2" /> である。<InlineMath math="f" /> は <InlineMath math="x_0 \ne 0" /> で連続なので、そこでは Theorem 7.3-1 (3) のとおり <InlineMath math="u \to f(x_0)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.3-2" caption={<>ステップ型の初期値の解（<InlineMath math="\kappa=1" />）。<InlineMath math="t=0.05,0.5,2" /> で、不連続性はただちに消え、<InlineMath math="x=0" /> では常に <InlineMath math="u=1/2" /> である。</>}>
                <Fig7_3_2 />
            </Figure>

            <p className="leading-relaxed">
                Example 7.3-2 で、<InlineMath math="t > 0" /> なら <InlineMath math="x" /> がどれほど負でも <InlineMath math="u > 0" /> です。熱方程式では、影響が無限の速さで伝わります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ここまでは、熱の出入りがない場合を扱いました。実際には、外から加熱したり内部で発熱したりすることがあります。このような場合にも、同じ熱核が使えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">非斉次問題とデュアメルの原理</h2>

            <p className="leading-relaxed">
                熱源 <InlineMath math="h(x, t)" /> がある場合を考えます。時刻 <InlineMath math="s" /> に加えられた熱量 <InlineMath math="h(\cdot, s)\,ds" /> は、その後の時間 <InlineMath math="t - s" /> だけ熱核に従って広がります。これらを重ね合わせます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (デュアメルの原理)">
                <p><InlineMath math="h, h_t, h_x, h_{xx}" /> が <InlineMath math="\mathbb{R} \times [0, \infty)" /> で有界連続とする。このとき</p>
                <BlockMath math="u(x, t) = \int_0^t\int_{-\infty}^\infty K(x - y, t - s)h(y, s)\,dy\,ds" />
                <p>は <InlineMath math="t > 0" /> で <InlineMath math="u_t = \kappa u_{xx} + h" /> を満たし、<InlineMath math="t \to +0" /> で一様に <InlineMath math="u \to 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>微分を <InlineMath math="h" /> に移す。</b> <InlineMath math="y \mapsto x - y" />、<InlineMath math="s \mapsto t - s" /> と置換すると</p>
                <BlockMath math="u(x, t) = \int_0^t\int K(y, s)h(x - y, t - s)\,dy\,ds" />
                <p>である。<InlineMath math="h" /> の導関数が有界なので積分記号下で微分でき、<InlineMath math="H = (\partial_t - \kappa\partial_x^2)h" /> とおくと</p>
                <BlockMath math="\begin{aligned} u_t - \kappa u_{xx} &= \int_0^t\int K(y, s)H(x - y, t - s)\,dy\,ds \\ &\quad + \int K(y, t)h(x - y, 0)\,dy \end{aligned}" />
                <p>である（最後の項は <InlineMath math="s" /> の積分の上端 <InlineMath math="t" /> の微分から生じる）。</p>
                <p><b>部分積分。</b> <InlineMath math="0 < \varepsilon < t" /> をとり、<InlineMath math="s" /> の積分を <InlineMath math="[0, \varepsilon]" /> と <InlineMath math="[\varepsilon, t]" /> に分ける。前者は <InlineMath math="\varepsilon(\sup|h_t| + \kappa\sup|h_{xx}|)" /> 以下である。後者では <InlineMath math="\partial_th(x - y, t - s) = -\partial_s[h(x - y, t - s)]" />、<InlineMath math="\partial_x^2 = \partial_y^2" /> を使い、<InlineMath math="s" /> と <InlineMath math="y" /> について部分積分する（<InlineMath math="y" /> の境界項は <InlineMath math="K" /> の急減少から 0）。すると</p>
                <BlockMath math="\begin{aligned} &\int_\varepsilon^t\int(K_s - \kappa K_{yy})h\,dy\,ds \\ &+ \int K(y, \varepsilon)h(x - y, t - \varepsilon)\,dy - \int K(y, t)h(x - y, 0)\,dy \end{aligned}" />
                <p>となる。第 1 項は Proposition 7.2-1 (1) から 0、第 3 項は上の式の最後の項と打ち消し合う。</p>
                <p><b>極限。</b> よって</p>
                <BlockMath math="\begin{aligned} u_t - \kappa u_{xx} &= \int K(y, \varepsilon)h(x - y, t - \varepsilon)\,dy \\ &\quad + O(\varepsilon) \end{aligned}" />
                <p>である。<InlineMath math="h" /> は一様連続ではないかもしれないが、<InlineMath math="h(x - y, t - \varepsilon) - h(x - y, t)" /> は <InlineMath math="\varepsilon\sup|h_t|" /> 以下なので、第 1 項は <InlineMath math="\int K(y, \varepsilon)h(x - y, t)\,dy + O(\varepsilon)" /> に等しい。これは Theorem 7.3-1 (3) により <InlineMath math="\varepsilon \to +0" /> で <InlineMath math="h(x, t)" /> に収束する。よって <InlineMath math="u_t - \kappa u_{xx} = h" /> である。また <InlineMath math="|u| \le t\sup|h|" /> から <InlineMath math="u \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">熱源の形が単純であれば、積分は手で実行できます。</p>

            <p className="leading-relaxed">
                簡単な熱源で、公式を確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (一様な熱源と周期的な熱源)">
                <p>(1) <InlineMath math="h = 1" /> のとき、<InlineMath math="\int K\,dy = 1" /> から <InlineMath math="\displaystyle u = \int_0^t1\,ds = t" /> である。<InlineMath math="u_t = 1 = \kappa u_{xx} + 1" /> を満たす。</p>
                <p>(2) <InlineMath math="h = \sin x" /> のとき、<InlineMath math="\int K(y, \tau)\cos y\,dy = e^{-\kappa\tau}" />、<InlineMath math="\int K(y, \tau)\sin y\,dy = 0" /> から <InlineMath math="\int K(y, \tau)\sin(x - y)\,dy = e^{-\kappa\tau}\sin x" /> である。よって</p>
                <BlockMath math="u = \sin x\int_0^te^{-\kappa(t-s)}\,ds = \frac{1 - e^{-\kappa t}}{\kappa}\sin x" />
                <p>である。検算すると <InlineMath math="u_t = e^{-\kappa t}\sin x" />、<InlineMath math="\kappa u_{xx} = -(1 - e^{-\kappa t})\sin x" /> で、差は <InlineMath math="\sin x" /> である。<InlineMath math="t \to \infty" /> で <InlineMath math="u" /> は定常解 <InlineMath math="\sin x/\kappa" /> に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の2つの公式を合わせると、初期値と熱源の両方がある問題の解が、それぞれの寄与の和として書けます。全直線の問題は、これで熱核を使った積分に帰着しました。</p>

            <p className="leading-relaxed">
                デュアメルの原理は、常微分方程式でおなじみの考え方の拡張です。
            </p>

            <ContentBox type="remark" title="デュアメルの原理の意味">
                <p>線形系 <InlineMath math="x' = Ax + b(t)" /> の解の公式 <InlineMath math="\displaystyle x(t) = \int_0^te^{A(t-s)}b(s)\,ds" />（初期値 0、Theorem 2.4-1）では、時刻 <InlineMath math="s" /> の入力 <InlineMath math="b(s)" /> が斉次方程式の流れ <InlineMath math="e^{A(t-s)}" /> で運ばれます。デュアメルの原理はその偏微分方程式版で、<InlineMath math="e^{A(t-s)}" /> の役割を熱核との畳み込みが果たしています。同じ原理は波動方程式など他の線形発展方程式にも使えます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「初期値問題と畳み込みによる解」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §7.4 では「境界値問題と分離変数」を扱います。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有界な初期値 <InlineMath math="f" /> に対し、<InlineMath math="u = K(\cdot, t) * f" /> は <InlineMath math="t > 0" /> で滑らかな解であり、<InlineMath math="f" /> の連続点で初期値をとる。</li>
                    <li>解は <InlineMath math="\sup|f|" /> を超えず、不連続な初期値もただちに滑らかになる。</li>
                    <li>熱方程式では影響が無限の速さで伝わる。</li>
                    <li>熱源 <InlineMath math="h" /> がある問題は、デュアメルの原理で <InlineMath math="\displaystyle \int_0^tK(\cdot, t - s) * h(\cdot, s)\,ds" /> と解ける。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
