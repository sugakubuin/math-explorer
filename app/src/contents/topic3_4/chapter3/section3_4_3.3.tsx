import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function ConvolutionTheoremSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                2つの関数の畳み込みは、一方の関数を他方の関数を重みとして平均する操作です。フーリエ変換はこの複雑な積分を単なる掛け算に変えます（畳み込み定理）。この節では、可積分関数の畳み込みの基本性質と畳み込み定理を示し、さらに §3.2 のポアソン核の議論を一般化した近似単位元を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">畳み込みの定義と <InlineMath math="L^1" /> での性質</h2>

            <p className="leading-relaxed">
                Lemma 3.2-2 で現れた積分 <InlineMath math="\int f(x - y)P_\varepsilon(y)\,dy" /> は、次の畳み込みの一例です。
            </p>

            <ContentBox type="definition" title="Definition 3.3-1 (畳み込み)">
                <p><InlineMath math="\mathbb{R}" /> 上の可測関数 <InlineMath math="f, g" /> に対して、積分</p>
                <BlockMath math="(f * g)(x) = \int_{-\infty}^{\infty}f(x - y)g(y)\,dy" />
                <p>が絶対収束する点 <InlineMath math="x" /> で定まる関数 <InlineMath math="f * g" /> を、<InlineMath math="f" /> と <InlineMath math="g" /> の<b>畳み込み（合成積、convolution）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (箱関数どうしの畳み込み)">
                <p><InlineMath math="f = g = \mathbf{1}_{[0,1]}" /> とする。<InlineMath math="f(x - y)g(y) = 1" /> となるのは <InlineMath math="y \in [0, 1] \cap [x - 1, x]" /> のときなので、<InlineMath math="(f * g)(x)" /> はこの区間の長さに等しい。</p>
                <BlockMath math="(f * g)(x) = \begin{cases} x & (0 \le x \le 1) \\ 2 - x & (1 \le x \le 2) \\ 0 & (\text{それ以外}) \end{cases}" />
                <p>跳びを持つ箱関数から、連続な三角形の関数ができた。畳み込みは関数を滑らかにする。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>箱関数の畳み込み。<InlineMath math="f=g=\mathbf{1}_{[0,1]}" /> の畳み込み <InlineMath math="f*g" /> は、頂点 <InlineMath math="(1,1)" /> の三角形の関数であり、連続になる。</>}>
                <Fig3_3_1 />
            </Figure>

            <p className="leading-relaxed">
                可積分関数どうしの畳み込みは、常に可積分関数として定まります。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 3.3-1 (<InlineMath math="L^1" /> での畳み込み)</span>}>
                <p><InlineMath math="f, g, h \in L^1(\mathbb{R})" /> とする。</p>
                <p>(1) <InlineMath math="(f * g)(x)" /> の積分はほとんどすべての <InlineMath math="x" /> で絶対収束し、<InlineMath math="f * g \in L^1(\mathbb{R})" /> かつ <InlineMath math="\|f * g\|_1 \le \|f\|_1\|g\|_1" /> である。また <InlineMath math="\int f * g = \int f\int g" /> である。</p>
                <p>(2) <InlineMath math="f * g = g * f" />、<InlineMath math="(f * g) * h = f * (g * h)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(x, y) \mapsto f(x - y)g(y)" /> は可測である（測度論）。トネリの定理と、<InlineMath math="x" /> についての平行移動不変性から</p>
                <BlockMath math="\begin{aligned} &\iint|f(x - y)g(y)|\,dx\,dy \\ &\quad = \int|g(y)|\left(\int|f(x - y)|\,dx\right)dy \\ &\quad = \|f\|_1\|g\|_1 < \infty \end{aligned}" />
                <p>である。よってほとんどすべての <InlineMath math="x" /> で <InlineMath math="\int|f(x-y)g(y)|\,dy < \infty" /> であり、<InlineMath math="\|f * g\|_1 \le \iint|f(x-y)g(y)|\,dx\,dy = \|f\|_1\|g\|_1" /> である。絶対値を外して同じ計算をフビニの定理で行えば <InlineMath math="\int f * g = \int f\int g" /> を得る。</p>
                <p>(2) <InlineMath math="y \mapsto x - y" /> と置換すると <InlineMath math="(f * g)(x) = \int f(y)g(x - y)\,dy = (g * f)(x)" /> である。結合律は、三重積分 <InlineMath math="\iint f(x - y - z)g(z)h(y)\,dz\,dy" /> が (1) と同じ評価で絶対収束することから、フビニの定理で積分の順序を交換し、変数を置換して示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                非負の関数どうしでは、ノルムの不等式は等号になります。
            </p>

            <ContentBox type="example" title={<span>Example 3.3-2 (<InlineMath math="e^{-|x|}" /> どうしの畳み込み)</span>}>
                <p><InlineMath math="f(x) = e^{-|x|}" /> とし、<InlineMath math="x \ge 0" /> で <InlineMath math="(f * f)(x)" /> を計算する。積分を <InlineMath math="y < 0" />、<InlineMath math="0 \le y \le x" />、<InlineMath math="y > x" /> に分けると</p>
                <BlockMath math="\begin{aligned} (f * f)(x) &= e^{-x}\int_{-\infty}^0 e^{2y}dy + \int_0^x e^{-x}\,dy \\ &\qquad + e^{x}\int_x^\infty e^{-2y}dy \\ &= \frac{e^{-x}}{2} + xe^{-x} + \frac{e^{-x}}{2} = (1 + x)e^{-x} \end{aligned}" />
                <p>である。<InlineMath math="f * f" /> は偶関数なので <InlineMath math="(f * f)(x) = (1 + |x|)e^{-|x|}" /> である。<InlineMath math="\displaystyle \|f * f\|_1 = 2\int_0^\infty(1 + x)e^{-x}dx = 4" /> であり、<InlineMath math="\|f\|_1^2 = 2^2 = 4" /> と等しい。<InlineMath math="f \ge 0" /> では <InlineMath math="\|f * f\|_1 = \int f * f = (\int f)^2" /> となるからである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">畳み込み定理と近似単位元</h2>

            <p className="leading-relaxed">
                畳み込みは積分の形をしていますが、フーリエ変換すると変換どうしの積になります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (畳み込み定理)">
                <p><InlineMath math="f, g \in L^1(\mathbb{R})" /> ならば、すべての <InlineMath math="\xi" /> で次が成り立つ。</p>
                <BlockMath math="\widehat{f * g}(\xi) = \hat{f}(\xi)\,\hat{g}(\xi)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.3-1 の証明と同様に <InlineMath math="(x, y) \mapsto f(x - y)g(y)e^{-ix\xi}" /> は <InlineMath math="\mathbb{R}^2" /> 上可積分なので、フビニの定理で積分の順序を交換できる。<InlineMath math="e^{-ix\xi} = e^{-i(x-y)\xi}e^{-iy\xi}" /> と分けて、内側の積分で <InlineMath math="t = x - y" /> と置換すると</p>
                <BlockMath math="\begin{aligned} &\widehat{f * g}(\xi) \\ &\quad = \int g(y)e^{-iy\xi}\left(\int f(x - y)e^{-i(x-y)\xi}\,dx\right)dy \\ &\quad = \int g(y)e^{-iy\xi}\,\hat{f}(\xi)\,dy \\ &\quad = \hat{f}(\xi)\hat{g}(\xi) \end{aligned}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                畳み込み定理を、すでに計算した例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.3-3 (三角形の関数の変換)">
                <p><InlineMath math="b = \mathbf{1}_{[-1/2,1/2]}" /> とすると、Example 3.1-2 より <InlineMath math="\hat{b}(\xi) = 2\sin(\xi/2)/\xi" /> である。Example 3.3-1 と同様に <InlineMath math="(b * b)(x) = \Lambda(x) = \max(1 - |x|, 0)" /> なので、畳み込み定理から</p>
                <BlockMath math="\hat{\Lambda}(\xi) = \left(\frac{2\sin(\xi/2)}{\xi}\right)^2 = \frac{4\sin^2(\xi/2)}{\xi^2}" />
                <p>である。直接計算すると、<InlineMath math="\Lambda" /> は偶関数なので部分積分により</p>
                <BlockMath math="\begin{aligned} \hat{\Lambda}(\xi) &= 2\int_0^1(1 - x)\cos x\xi\,dx = \frac{2}{\xi}\int_0^1\sin x\xi\,dx \\ &= \frac{2(1 - \cos\xi)}{\xi^2} = \frac{4\sin^2(\xi/2)}{\xi^2} \end{aligned}" />
                <p>となり、一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-4 (指数関数の畳み込みの変換)">
                <p>Example 3.3-2 と畳み込み定理から、<InlineMath math="(1 + |x|)e^{-|x|}" /> の変換は <InlineMath math="(2/(1 + \xi^2))^2 = 4/(1 + \xi^2)^2" /> のはずである。直接計算で確かめる。<InlineMath math="e^{-|x|}" /> の変換は <InlineMath math="2/(1 + \xi^2)" /> であり、<InlineMath math="|x|e^{-|x|}" /> の変換は</p>
                <BlockMath math="\begin{aligned} &\int_0^\infty xe^{-(1+i\xi)x}dx + \int_0^\infty xe^{-(1-i\xi)x}dx \\ &\quad= \frac{1}{(1 + i\xi)^2} + \frac{1}{(1 - i\xi)^2} = \frac{2(1 - \xi^2)}{(1 + \xi^2)^2} \end{aligned}" />
                <p>である。和は <InlineMath math="\frac{2(1 + \xi^2) + 2(1 - \xi^2)}{(1 + \xi^2)^2} = \frac{4}{(1 + \xi^2)^2}" /> となり、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Lemma 3.2-2 では、ポアソン核との畳み込みが元の関数に近づくことを示しました。同じことは、積分が 1 の可積分関数を縮めて作った核なら何でも成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (近似単位元)">
                <p><InlineMath math="K \in L^1(\mathbb{R})" />、<InlineMath math="\int K = 1" /> とし、<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="K_\varepsilon(x) = \varepsilon^{-1}K(x/\varepsilon)" /> とおく（<InlineMath math="\int K_\varepsilon = 1" />）。</p>
                <p>(1) <InlineMath math="1 \le p < \infty" />、<InlineMath math="f \in L^p(\mathbb{R})" /> ならば、<InlineMath math="K_\varepsilon * f" /> はほとんど至るところ定まり、<InlineMath math="\|K_\varepsilon * f\|_p \le \|K\|_1\|f\|_p" /> かつ <InlineMath math="\varepsilon \to 0" /> で <InlineMath math="\|K_\varepsilon * f - f\|_p \to 0" /> である。</p>
                <p>(2) <InlineMath math="f" /> が有界可測で点 <InlineMath math="x_0" /> で連続ならば、<InlineMath math="(K_\varepsilon * f)(x_0) \to f(x_0)" /> である。<InlineMath math="f" /> が有界かつ一様連続ならば、この収束は一様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F(x, y) = |f(x - y) - f(x)|" /> とする。<InlineMath math="p > 1" /> のとき、測度 <InlineMath math="|K_\varepsilon(y)|dy" /> に関するヘルダーの不等式（測度論）から</p>
                <BlockMath math="\begin{aligned} &\left(\int F(x, y)|K_\varepsilon(y)|\,dy\right)^p \\ &\quad\le \|K\|_1^{p-1}\int F(x, y)^p|K_\varepsilon(y)|\,dy \end{aligned}" />
                <p>である（<InlineMath math="p = 1" /> では等号）。<InlineMath math="\int K_\varepsilon = 1" /> から <InlineMath math="|(K_\varepsilon * f)(x) - f(x)| \le \int F(x, y)|K_\varepsilon(y)|\,dy" /> なので、<InlineMath math="x" /> で積分してトネリの定理を使い、<InlineMath math="y = \varepsilon z" /> と置換すると</p>
                <BlockMath math="\begin{aligned} &\|K_\varepsilon * f - f\|_p^p \\ &\quad\le \|K\|_1^{p-1}\int\|\tau_{\varepsilon z}f - f\|_p^p\,|K(z)|\,dz \end{aligned}" />
                <p>を得る（<InlineMath math="\tau_yf(x) = f(x - y)" />）。被積分関数は <InlineMath math="2^p\|f\|_p^p|K(z)|" /> で抑えられ、平行移動の <InlineMath math="L^p" /> 連続性（測度論）より各 <InlineMath math="z" /> で 0 に収束するので、優収束定理より右辺は 0 に収束する。同じ計算を <InlineMath math="F(x, y) = |f(x - y)|" /> で行えば <InlineMath math="K_\varepsilon * f" /> がほとんど至るところ定まることと <InlineMath math="\|K_\varepsilon * f\|_p \le \|K\|_1\|f\|_p" /> が得られる。</p>
                <p>(2) <InlineMath math="M = \sup|f|" /> とし、<InlineMath math="\eta > 0" /> とする。連続性から <InlineMath math="|y| < \delta" /> で <InlineMath math="|f(x_0 - y) - f(x_0)| < \eta" /> となる <InlineMath math="\delta" /> を取ると</p>
                <BlockMath math="\begin{aligned} &|(K_\varepsilon * f)(x_0) - f(x_0)| \\ &\quad\le \eta\|K\|_1 + 2M\int_{|y|\ge\delta}|K_\varepsilon(y)|\,dy \\ &\quad= \eta\|K\|_1 + 2M\int_{|z|\ge\delta/\varepsilon}|K(z)|\,dz \end{aligned}" />
                <p>である。最後の積分は <InlineMath math="\varepsilon \to 0" /> で 0 に収束する（優収束定理）。<InlineMath math="\eta" /> は任意なので主張が従う。一様連続なら <InlineMath math="\delta" /> を <InlineMath math="x_0" /> によらずに取れるので、収束は一様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                近似単位元の典型例は、ガウス関数から作った核です。
            </p>

            <ContentBox type="example" title="Example 3.3-5 (ガウス核)">
                <p><InlineMath math="K(x) = \pi^{-1/2}e^{-x^2}" /> とすると、ガウス積分 <InlineMath math="\int e^{-x^2}dx = \sqrt{\pi}" /> より <InlineMath math="\int K = 1" /> であり、<InlineMath math="K_\varepsilon(x) = (\varepsilon\sqrt{\pi})^{-1}e^{-x^2/\varepsilon^2}" /> である。<InlineMath math="|x| \ge \delta" /> の部分の積分は <InlineMath math="\displaystyle \int_{|z|\ge\delta/\varepsilon}K(z)\,dz" /> であり、たとえば <InlineMath math="\delta/\varepsilon = 2" /> では約 <InlineMath math="0.0047" />、<InlineMath math="\delta/\varepsilon = 3" /> では約 <InlineMath math="2.2 \times 10^{-5}" /> である。ポアソン核（Example 3.2-3）と比べて裾が非常に速く減衰するので、原点への集中が速い。</p>
            </ContentBox>

            <p className="leading-relaxed">
                畳み込み定理は、信号処理の線形フィルタの理論の基礎でもあります。
            </p>

            <ContentBox type="remark" title="線形フィルタへの応用">
                <p>入力信号 <InlineMath math="u(t)" /> に対して、時間をずらしても応答の形が変わらない線形なシステム（線形時不変システム）の出力は、ある関数 <InlineMath math="h" /> との畳み込み <InlineMath math="y = h * u" /> で表されます。<InlineMath math="h" /> はインパルス応答と呼ばれます。畳み込み定理より <InlineMath math="\hat{y}(\xi) = \hat{h}(\xi)\hat{u}(\xi)" /> となり、システムは周波数ごとに入力の成分を <InlineMath math="\hat{h}(\xi)" /> 倍する操作になります。<InlineMath math="\hat{h}" /> を周波数応答といい、高周波で <InlineMath math="\hat{h}" /> が小さいものは低域通過フィルタです。ガウス核やポアソン核による平滑化は、その典型例です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「畳み込み定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「プランシュレルの定理」を扱います。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>畳み込み <InlineMath math="(f * g)(x) = \int f(x - y)g(y)dy" /> は、可積分関数どうしでは可積分であり、<InlineMath math="\|f * g\|_1 \le \|f\|_1\|g\|_1" /> を満たし、可換かつ結合的である。</li>
                    <li>畳み込み定理 <InlineMath math="\widehat{f * g} = \hat{f}\hat{g}" /> により、畳み込みは変換の積に変わる。</li>
                    <li>積分が 1 の核 <InlineMath math="K" /> を縮めた <InlineMath math="K_\varepsilon" /> は近似単位元であり、<InlineMath math="K_\varepsilon * f" /> は <InlineMath math="L^p" />（<InlineMath math="p < \infty" />）で、また連続点では各点で <InlineMath math="f" /> に収束する。</li>
                    <li>線形時不変システムは畳み込みで表され、周波数領域では周波数応答との積になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
