import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LaplaceDefinitionSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                フーリエ変換は <InlineMath math="e^t" /> や <InlineMath math="\sin t" /> のように減衰しない関数を直接扱えません。また、微分方程式の初期値問題では、時刻 <InlineMath math="t = 0" /> から先の振る舞いだけが問題になります。ラプラス変換は、<InlineMath math="[0, \infty)" /> 上の関数に減衰因子 <InlineMath math="e^{-\sigma t}" /> を掛けてからフーリエ変換したものと見ることができ、指数的に増大する関数まで扱えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と収束半平面</h2>

            <p className="leading-relaxed">
                変数 <InlineMath math="s" /> は複素数とします。<InlineMath math="s" /> の実部を大きく取るほど <InlineMath math="e^{-st}" /> の減衰が強くなり、積分が収束しやすくなります。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (ラプラス変換)">
                <p><InlineMath math="f" /> を <InlineMath math="[0, \infty)" /> 上の局所可積分関数（有界区間上で可積分な関数）とする。複素数 <InlineMath math="s" /> に対して</p>
                <BlockMath math="F(s) = \int_0^\infty f(t)e^{-st}\,dt = \lim_{T\to\infty}\int_0^Tf(t)e^{-st}\,dt" />
                <p>が収束するとき、<InlineMath math="F" /> を <InlineMath math="f" /> の<b>ラプラス変換（Laplace transform）</b>といい、<InlineMath math="\mathcal{L}[f]" /> または <InlineMath math="\mathcal{L}[f(t)](s)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (定数と指数関数)">
                <p>(1) <InlineMath math="\mathrm{Re}\,s > 0" /> のとき <InlineMath math="|e^{-sT}| = e^{-T\mathrm{Re}\,s} \to 0" /> なので</p>
                <BlockMath math="\mathcal{L}[1] = \lim_{T\to\infty}\frac{1 - e^{-sT}}{s} = \frac{1}{s}" />
                <p>である。<InlineMath math="\mathrm{Re}\,s \le 0" /> では積分は収束しない。</p>
                <p>(2) 複素数 <InlineMath math="a" /> について、同様に <InlineMath math="\mathrm{Re}\,s > \mathrm{Re}\,a" /> で <InlineMath math="\displaystyle \mathcal{L}[e^{at}] = \int_0^\infty e^{-(s-a)t}dt = \frac{1}{s - a}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                収束の範囲を調べるために、関数の増大の速さを指数関数と比べます。
            </p>

            <ContentBox type="definition" title="Definition 6.1-2 (指数位数と絶対収束横座標)">
                <p>(1) 定数 <InlineMath math="M > 0" /> と実数 <InlineMath math="\alpha" /> について、ほとんどすべての <InlineMath math="t \ge 0" /> で</p>
                <BlockMath math="|f(t)| \le Me^{\alpha t}" />
                <p>が成り立つとき、<InlineMath math="f" /> は<b>指数位数 <InlineMath math="\alpha" />（exponential order）</b>であるという。</p>
                <p>(2) <InlineMath math="\displaystyle \int_0^\infty|f(t)|e^{-\sigma t}dt < \infty" /> となる実数 <InlineMath math="\sigma" /> の下限を <InlineMath math="f" /> の<b>絶対収束横座標（abscissa of absolute convergence）</b>といい、<InlineMath math="\sigma_a" /> と書く（そのような <InlineMath math="\sigma" /> がなければ <InlineMath math="\sigma_a = \infty" />）。</p>
                <p><InlineMath math="\sigma > \sigma_a" /> ならば積分は絶対収束し、<InlineMath math="\mathrm{Re}\,s > \sigma_a" /> で <InlineMath math="F(s)" /> は絶対収束する。指数位数 <InlineMath math="\alpha" /> の関数では <InlineMath math="\sigma_a \le \alpha" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (絶対収束横座標の計算)">
                <p>(1) <InlineMath math="e^{3t}" />：<InlineMath math="\int e^{(3-\sigma)t}dt" /> は <InlineMath math="\sigma > 3" /> で有限なので <InlineMath math="\sigma_a = 3" /> である。同様に <InlineMath math="e^{-t}" /> では <InlineMath math="\sigma_a = -1" /> である。</p>
                <p>(2) <InlineMath math="\sin t" />：<InlineMath math="\sigma > 0" /> なら <InlineMath math="|\sin t|e^{-\sigma t} \le e^{-\sigma t}" /> で可積分であり、<InlineMath math="\sigma = 0" /> では <InlineMath math="\displaystyle \int_0^\infty|\sin t|dt = \infty" /> なので <InlineMath math="\sigma_a = 0" /> である。</p>
                <p>(3) <InlineMath math="1/(1 + t)" />：<InlineMath math="\sigma > 0" /> で可積分、<InlineMath math="\sigma = 0" /> では <InlineMath math="\displaystyle \int_0^\infty dt/(1 + t) = \infty" /> なので <InlineMath math="\sigma_a = 0" /> である。この関数は増大しないが、減衰が遅いため <InlineMath math="\sigma = 0" /> では収束しない。</p>
                <p>(4) <InlineMath math="e^{t^2}" />：どの <InlineMath math="\sigma" /> でも <InlineMath math="e^{t^2 - \sigma t} \to \infty" /> なので、変換はどこでも収束しない（<InlineMath math="\sigma_a = \infty" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                絶対収束する範囲では、ラプラス変換は <InlineMath math="s" /> の正則関数になり、微分は <InlineMath math="-t" /> を掛けることに対応します。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (ラプラス変換の正則性)">
                <p><InlineMath math="\sigma_a < \infty" /> とする。</p>
                <p>(1) <InlineMath math="F" /> は半平面 <InlineMath math="\mathrm{Re}\,s > \sigma_a" /> で正則であり、<InlineMath math="F'(s) = \mathcal{L}[-tf(t)](s)" /> である（右辺も絶対収束する）。</p>
                <p>(2) <InlineMath math="\sigma \to +\infty" /> のとき、<InlineMath math="F(\sigma + i\omega) \to 0" /> が <InlineMath math="\omega" /> について一様に成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="s_0" /> を <InlineMath math="\sigma_0 = \mathrm{Re}\,s_0 > \sigma_a" /> とし、<InlineMath math="\sigma_a < \sigma_1 < \sigma_0" />、<InlineMath math="\delta = (\sigma_0 - \sigma_1)/2" /> とおく。<InlineMath math="0 < |h| < \delta" /> のとき <InlineMath math="|e^{-ht} - 1| \le |h|te^{|h|t}" /> なので</p>
                <BlockMath math="\begin{aligned} \left|f(t)e^{-s_0t}\frac{e^{-ht} - 1}{h}\right| &\le |f(t)|e^{-\sigma_1t}\cdot te^{-\delta t} \\ &\le \frac{|f(t)|e^{-\sigma_1t}}{e\delta} \end{aligned}" />
                <p>である（<InlineMath math="te^{-\delta t} \le 1/(e\delta)" />）。右辺は可積分なので、優収束定理より</p>
                <BlockMath math="\frac{F(s_0 + h) - F(s_0)}{h} \to \int_0^\infty(-t)f(t)e^{-s_0t}\,dt \qquad (h \to 0)" />
                <p>となる。同じ評価から <InlineMath math="tf(t)" /> の変換も <InlineMath math="\mathrm{Re}\,s > \sigma_a" /> で絶対収束する。</p>
                <p>(2) <InlineMath math="\sigma_1 > \sigma_a" /> を固定する。<InlineMath math="\sigma > \sigma_1" /> のとき</p>
                <BlockMath math="|F(\sigma + i\omega)| \le \int_0^\infty|f(t)|e^{-\sigma_1t}e^{-(\sigma - \sigma_1)t}\,dt" />
                <p>であり、右辺は <InlineMath math="\omega" /> によらない。被積分関数は可積分関数 <InlineMath math="|f|e^{-\sigma_1t}" /> で抑えられ、<InlineMath math="t > 0" /> で 0 に収束するので、優収束定理より右辺は 0 に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                微分の公式を繰り返すと、冪関数の変換が積分の計算なしに求まります。
            </p>

            <ContentBox type="example" title="Example 6.1-3 (冪関数の変換)">
                <p><InlineMath math="\mathcal{L}[1] = 1/s" />（<InlineMath math="\mathrm{Re}\,s > 0" />）に Theorem 6.1-1 (1) を <InlineMath math="n" /> 回使うと <InlineMath math="\mathcal{L}[(-t)^n] = \frac{d^n}{ds^n}\frac{1}{s} = \frac{(-1)^nn!}{s^{n+1}}" /> なので</p>
                <BlockMath math="\mathcal{L}[t^n] = \frac{n!}{s^{n+1}} \qquad (\mathrm{Re}\,s > 0)" />
                <p>である。たとえば <InlineMath math="\mathcal{L}[t] = 1/s^2" />、<InlineMath math="\mathcal{L}[t^2] = 2/s^3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ラプラス変換とフーリエ変換の関係を整理しておきます。
            </p>

            <ContentBox type="remark" title="フーリエ変換との関係">
                <p><InlineMath math="s = \sigma + i\omega" /> と書き、<InlineMath math="t < 0" /> で 0 とおいた関数 <InlineMath math="\phi_\sigma(t) = f(t)e^{-\sigma t}" /> を考えると</p>
                <BlockMath math="F(\sigma + i\omega) = \int_{-\infty}^{\infty}\phi_\sigma(t)e^{-i\omega t}\,dt = \hat{\phi}_\sigma(\omega)" />
                <p>となります。つまり、垂直線 <InlineMath math="\mathrm{Re}\,s = \sigma" /> 上のラプラス変換は、減衰因子 <InlineMath math="e^{-\sigma t}" /> を掛けた片側の関数のフーリエ変換です。この見方により、フーリエ変換の一意性（Proposition 6.1-1）や反転公式（§6.3）がラプラス変換に移されます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本関数の変換表と一意性</h2>

            <p className="leading-relaxed">
                三角関数と双曲線関数の変換は、指数関数の変換（Example 6.1-1）の線形結合として求まります。
            </p>

            <ContentBox type="example" title="Example 6.1-4 (三角関数の変換)">
                <p><InlineMath math="\omega" /> を実数とする。オイラーの公式 <InlineMath math="\sin\omega t = (e^{i\omega t} - e^{-i\omega t})/(2i)" /> と Example 6.1-1 (2) から、<InlineMath math="\mathrm{Re}\,s > 0" /> で</p>
                <BlockMath math="\mathcal{L}[\sin\omega t] = \frac{1}{2i}\left(\frac{1}{s - i\omega} - \frac{1}{s + i\omega}\right) = \frac{\omega}{s^2 + \omega^2}" />
                <p>である。同様に <InlineMath math="\mathcal{L}[\cos\omega t] = \frac{1}{2}\left(\frac{1}{s - i\omega} + \frac{1}{s + i\omega}\right) = \frac{s}{s^2 + \omega^2}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-5 (双曲線関数・遅延ステップと変換表)">
                <p>(1) 実数 <InlineMath math="a" /> について、<InlineMath math="\mathrm{Re}\,s > |a|" /> で <InlineMath math="\mathcal{L}[\sinh at] = \frac{a}{s^2 - a^2}" />、<InlineMath math="\mathcal{L}[\cosh at] = \frac{s}{s^2 - a^2}" /> である。</p>
                <p>(2) Theorem 6.1-1 (1) を <InlineMath math="e^{at}" /> に使うと <InlineMath math="\mathcal{L}[te^{at}] = -\frac{d}{ds}\frac{1}{s - a} = \frac{1}{(s - a)^2}" /> である。</p>
                <p>(3) <InlineMath math="H" /> を単位ステップ関数（<InlineMath math="t \ge 0" /> で 1、<InlineMath math="t < 0" /> で 0）とする。<InlineMath math="a \ge 0" /> について <InlineMath math="\displaystyle \mathcal{L}[H(t - a)] = \int_a^\infty e^{-st}dt = \frac{e^{-as}}{s}" />（<InlineMath math="\mathrm{Re}\,s > 0" />）である。</p>
                <p>以上をまとめると、次の変換表を得る。</p>
                <BlockMath math="\begin{array}{c|c} f(t) & F(s) \\ \hline 1 & 1/s \\ t^n & n!/s^{n+1} \\ e^{at} & 1/(s - a) \\ te^{at} & 1/(s - a)^2 \\ \sin\omega t & \omega/(s^2 + \omega^2) \\ \cos\omega t & s/(s^2 + \omega^2) \\ H(t - a) & e^{-as}/s \end{array}" />
            </ContentBox>

            <p className="leading-relaxed">
                変換表を逆向きに読んで元の関数を求めるには、ラプラス変換で関数が一意に決まることが必要です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (一意性（レルヒの定理）)">
                <p><InlineMath math="f" />、<InlineMath math="g" /> を <InlineMath math="[0, \infty)" /> 上の局所可積分関数とし、ある実数 <InlineMath math="\sigma_0" /> について <InlineMath math="\mathrm{Re}\,s > \sigma_0" /> で両方の変換が絶対収束し、<InlineMath math="F(s) = G(s)" /> であるとする。このとき、<InlineMath math="[0, \infty)" /> 上でほとんど至るところ <InlineMath math="f = g" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h = f - g" /> とし、<InlineMath math="\sigma > \sigma_0" /> を1つ取る。<InlineMath math="t \ge 0" /> で <InlineMath math="\phi(t) = h(t)e^{-\sigma t}" />、<InlineMath math="t < 0" /> で <InlineMath math="\phi(t) = 0" /> とおくと、<InlineMath math="\phi \in L^1(\mathbb{R})" /> であり、Remark の計算から <InlineMath math="\hat{\phi}(\omega) = F(\sigma + i\omega) - G(\sigma + i\omega) = 0" /> である。フーリエ変換の一意性（Corollary 3.2-1）より、ほとんど至るところ <InlineMath math="\phi = 0" />、すなわち <InlineMath math="h = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                連続関数どうしでは、ほとんど至るところ等しければすべての点で等しいので、変換は連続関数を完全に決定します。
            </p>

            <ContentBox type="example" title="Example 6.1-6 (変換から関数を特定する)">
                <p>Example 6.1-5 (2) より <InlineMath math="\mathcal{L}[te^{-t}] = 1/(s + 1)^2" />（<InlineMath math="\mathrm{Re}\,s > -1" />）である。Proposition 6.1-1 より、変換が <InlineMath math="1/(s + 1)^2" /> になる局所可積分関数はほとんど至るところ <InlineMath math="te^{-t}" /> に等しく、連続関数ならば <InlineMath math="te^{-t}" /> そのものである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次節では、この変換表と組み合わせて使う、微分・推移・畳み込みなどの法則を導きます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ラプラス変換は <InlineMath math="\displaystyle F(s) = \int_0^\infty f(t)e^{-st}dt" /> であり、指数位数 <InlineMath math="\alpha" /> の関数では <InlineMath math="\mathrm{Re}\,s > \alpha" /> で絶対収束する。</li>
                    <li><InlineMath math="F" /> は絶対収束半平面で正則で、<InlineMath math="F'(s) = \mathcal{L}[-tf]" />、<InlineMath math="\mathrm{Re}\,s \to \infty" /> で <InlineMath math="F \to 0" /> である。</li>
                    <li>基本関数の変換：<InlineMath math="\mathcal{L}[t^n] = n!/s^{n+1}" />、<InlineMath math="\mathcal{L}[e^{at}] = 1/(s - a)" />、<InlineMath math="\mathcal{L}[\sin\omega t] = \omega/(s^2 + \omega^2)" />、<InlineMath math="\mathcal{L}[\cos\omega t] = s/(s^2 + \omega^2)" />。</li>
                    <li>垂直線上の変換は減衰因子を掛けたフーリエ変換であり、そこから一意性（レルヒの定理）が従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
