import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SchwartzSpaceSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第3章では、反転公式やプランシュレルの定理を述べるたびに「<InlineMath math="f" /> と <InlineMath math="\hat{f}" /> がともに可積分」などの条件を確かめる必要がありました。この節では、何回微分しても、どんな多項式を掛けても可積分であり続ける関数の空間（シュワルツ空間）を導入します。この空間はフーリエ変換で自分自身に写り、そこではすべての公式が条件なしに成り立ちます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シュワルツ空間の定義と性質</h2>

            <p className="leading-relaxed">
                関数の滑らかさと減衰の速さを、多項式の重みを付けた導関数の上限で測ります。
            </p>

            <ContentBox type="definition" title={<span>Definition 4.1-1 (シュワルツ空間 <InlineMath math="\mathcal{S}(\mathbb{R})" />)</span>}>
                <p><InlineMath math="C^\infty" /> 級関数 <InlineMath math="f: \mathbb{R} \to \mathbb{C}" /> と整数 <InlineMath math="k, m \ge 0" /> に対して</p>
                <BlockMath math="\|f\|_{k,m} = \sup_{x\in\mathbb{R}}|x^k f^{(m)}(x)|" />
                <p>とおく。すべての <InlineMath math="k, m" /> で <InlineMath math="\|f\|_{k,m} < \infty" /> となる <InlineMath math="f" /> を<b>急減少関数（rapidly decreasing function）</b>といい、その全体を<b>シュワルツ空間（Schwartz space）</b> <InlineMath math="\mathcal{S}(\mathbb{R})" />（または <InlineMath math="\mathcal{S}" />）と書く。<InlineMath math="\|\cdot\|_{k,m}" /> を <InlineMath math="\mathcal{S}" /> の<b>セミノルム（seminorm）</b>という。</p>
                <p><InlineMath math="f_j, f \in \mathcal{S}" /> について、すべての <InlineMath math="k, m" /> で <InlineMath math="\|f_j - f\|_{k,m} \to 0" /> となるとき、<InlineMath math="f_j" /> は <InlineMath math="\mathcal{S}" /> で <InlineMath math="f" /> に<b>収束する</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (シュワルツ空間に属する関数と属さない関数)">
                <p>(1) <InlineMath math="f(x) = e^{-x^2}" /> の導関数は、帰納法により <InlineMath math="f^{(m)}(x) = P_m(x)e^{-x^2}" />（<InlineMath math="P_m" /> は <InlineMath math="m" /> 次多項式）の形である。<InlineMath math="e^{-x^2}" /> は任意の多項式より速く 0 に近づくので、<InlineMath math="x^kP_m(x)e^{-x^2}" /> は有界であり、<InlineMath math="f \in \mathcal{S}" /> である。多項式とガウス関数の積 <InlineMath math="Q(x)e^{-ax^2}" />（<InlineMath math="a > 0" />）も同様に <InlineMath math="\mathcal{S}" /> に属する。</p>
                <p>(2) <InlineMath math="|x| < 1" /> で <InlineMath math="\phi(x) = e^{-1/(1 - x^2)}" />、<InlineMath math="|x| \ge 1" /> で <InlineMath math="\phi(x) = 0" /> とすると、<InlineMath math="\phi" /> は <InlineMath math="C^\infty" /> 級で台が <InlineMath math="[-1, 1]" /> に含まれる。各導関数は連続で有界な台を持つので有界であり、<InlineMath math="\phi \in \mathcal{S}" /> である。</p>
                <p>(3) <InlineMath math="e^{-|x|}" /> は原点で微分可能でないので <InlineMath math="\mathcal{S}" /> に属さない。<InlineMath math="1/(1 + x^2)" /> は <InlineMath math="C^\infty" /> 級だが、<InlineMath math="x^3/(1 + x^2)" /> が有界でないので <InlineMath math="\|\cdot\|_{3,0} = \infty" /> となり、属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                シュワルツ空間は、微分や多項式倍といった操作で閉じており、すべての <InlineMath math="L^p" /> 空間に含まれます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (シュワルツ空間の安定性)">
                <p><InlineMath math="f, g \in \mathcal{S}" />、<InlineMath math="P" /> を多項式とする。</p>
                <p>(1) <InlineMath math="f'" />、<InlineMath math="Pf" />、<InlineMath math="fg" /> はいずれも <InlineMath math="\mathcal{S}" /> に属する。</p>
                <p>(2) すべての <InlineMath math="1 \le p \le \infty" /> で <InlineMath math="f \in L^p(\mathbb{R})" /> である。さらに次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \int_{-\infty}^{\infty}|f(x)|\,dx &\le \pi\sup_x(1 + x^2)|f(x)| \\ &\le \pi\big(\|f\|_{0,0} + \|f\|_{2,0}\big) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\|f'\|_{k,m} = \|f\|_{k,m+1} < \infty" /> である。<InlineMath math="P(x) = x^j" /> の場合、ライプニッツの公式より</p>
                <BlockMath math="\begin{aligned} &x^k(x^jf)^{(m)} \\ &\quad= \sum_{i=0}^{\min(j,m)}\binom{m}{i}\frac{j!}{(j-i)!}\,x^{k+j-i}f^{(m-i)} \end{aligned}" />
                <p>であり、各項は有界なので <InlineMath math="x^jf \in \mathcal{S}" /> である。一般の多項式は線形結合で従う。積については</p>
                <BlockMath math="x^k(fg)^{(m)} = \sum_{i=0}^{m}\binom{m}{i}\big(x^kf^{(i)}\big)g^{(m-i)}" />
                <p>であり、<InlineMath math="x^kf^{(i)}" /> と <InlineMath math="g^{(m-i)}" /> がともに有界なので、各項は有界である。</p>
                <p>(2) <InlineMath math="M = \sup(1 + x^2)|f(x)|" /> とおくと <InlineMath math="M \le \|f\|_{0,0} + \|f\|_{2,0}" /> であり、<InlineMath math="|f(x)| \le M/(1 + x^2)" /> なので <InlineMath math="\int|f| \le M\int dx/(1 + x^2) = \pi M" /> である。<InlineMath math="f" /> は有界なので、<InlineMath math="1 \le p < \infty" /> では <InlineMath math="|f|^p \le \|f\|_{0,0}^{p-1}|f|" /> より <InlineMath math="f \in L^p" /> であり、<InlineMath math="p = \infty" /> では明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                評価 (2) が具体的な関数でどの程度の精度を持つかを見てみます。
            </p>

            <ContentBox type="example" title={<span>Example 4.1-2 (<InlineMath math="L^1" /> ノルムの評価の確認)</span>}>
                <p><InlineMath math="f(x) = e^{-x^2}" /> とする。<InlineMath math="t = x^2 \ge 0" /> とおくと <InlineMath math="(1 + t)e^{-t}" /> の導関数は <InlineMath math="-te^{-t} \le 0" /> なので、<InlineMath math="\sup(1 + x^2)e^{-x^2} = 1" />（<InlineMath math="x = 0" />）である。評価は <InlineMath math="\int e^{-x^2}dx \le \pi" /> となり、実際の値 <InlineMath math="\sqrt{\pi} \approx 1.772" /> は確かに <InlineMath math="\pi \approx 3.142" /> 以下である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この評価により、<InlineMath math="\mathcal{S}" /> の関数の <InlineMath math="L^1" /> ノルムはセミノルムで制御されます。この事実が次の同型定理の鍵になります。
            </p>

            <ContentBox type="remark" title="シュワルツ空間が良い空間である理由">
                <p>シュワルツ空間では、微分、多項式倍、そして次に示すフーリエ変換が、すべて空間の中で閉じています。そのため、反転公式や畳み込み定理などを、可積分性の条件を気にせずに自由に組み合わせられます。また <InlineMath math="\mathcal{S}" /> は <InlineMath math="L^p" />（<InlineMath math="1 \le p < \infty" />）で稠密なので（コンパクト台の滑らかな関数が稠密であることによる、測度論）、<InlineMath math="\mathcal{S}" /> で示した等式を極限によって <InlineMath math="L^p" /> に拡張できます。§3.4 のプランシュレルの定理も、この方針で示すことができます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フーリエ変換の同型性</h2>

            <p className="leading-relaxed">
                フーリエ変換は、微分を多項式倍に、多項式倍を微分に入れ替えます（Proposition 3.1-2）。シュワルツ空間は両方の操作で閉じているので、フーリエ変換で自分自身に写ります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (フーリエ変換の同型性)">
                <p><InlineMath math="f \in \mathcal{S}" /> ならば <InlineMath math="\hat{f} \in \mathcal{S}" /> である。<InlineMath math="\mathcal{F}: \mathcal{S} \to \mathcal{S}" /> は全単射であり、逆写像は</p>
                <BlockMath math="\mathcal{F}^{-1}\phi(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty}\phi(\xi)e^{ix\xi}\,d\xi" />
                <p>である。さらに <InlineMath math="\mathcal{F}" /> と <InlineMath math="\mathcal{F}^{-1}" /> は連続である。すなわち、<InlineMath math="\mathcal{S}" /> で <InlineMath math="f_j \to f" /> ならば <InlineMath math="\hat{f}_j \to \hat{f}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（滑らかさ）</b>：<InlineMath math="f \in \mathcal{S}" /> ならば、Proposition 4.1-1 よりすべての <InlineMath math="j" /> で <InlineMath math="x^jf \in L^1" /> である。Proposition 3.1-2 (2) を繰り返し使うと、<InlineMath math="\hat{f}" /> は <InlineMath math="C^\infty" /> 級で <InlineMath math="(\hat{f})^{(m)} = \mathcal{F}[(-ix)^mf]" /> である。</p>
                <p><b>Step 2（減衰）</b>：<InlineMath math="g = (-ix)^mf \in \mathcal{S}" /> の導関数はすべて可積分なので、Proposition 3.1-2 (1) を繰り返し使うと <InlineMath math="\mathcal{F}[g^{(k)}] = (i\xi)^k\hat{g}" /> である。よって</p>
                <BlockMath math="\xi^k(\hat{f})^{(m)}(\xi) = (-i)^k\,\mathcal{F}\big[\big((-ix)^mf\big)^{(k)}\big](\xi)" />
                <p>であり、Theorem 3.1-1 (1) と Proposition 4.1-1 (2) から</p>
                <BlockMath math="\begin{aligned} \|\hat{f}\|_{k,m} &\le \big\|(x^mf)^{(k)}\big\|_1 \\ &\le \pi\sup_x(1 + x^2)\big|(x^mf)^{(k)}(x)\big| \end{aligned}" />
                <p>を得る。右辺はライプニッツの公式で展開すると、<InlineMath math="f" /> の有限個のセミノルムの定数倍の和で抑えられる。よって <InlineMath math="\hat{f} \in \mathcal{S}" /> である。この評価を <InlineMath math="f_j - f" /> に適用すれば、<InlineMath math="\mathcal{F}" /> の連続性が従う。</p>
                <p><b>Step 3（全単射性）</b>：<InlineMath math="(R\phi)(x) = \phi(-x)" /> とおくと <InlineMath math="\mathcal{F}^{-1}\phi = \frac{1}{2\pi}R\hat{\phi}" /> なので、Step 2 より <InlineMath math="\mathcal{F}^{-1}" /> も <InlineMath math="\mathcal{S}" /> を <InlineMath math="\mathcal{S}" /> に連続に写す。<InlineMath math="f \in \mathcal{S}" /> では <InlineMath math="f" /> と <InlineMath math="\hat{f}" /> がともに可積分で <InlineMath math="f" /> は連続なので、反転公式（Theorem 3.2-1）から <InlineMath math="\mathcal{F}^{-1}\mathcal{F}f = f" /> である。また <InlineMath math="\phi \in \mathcal{S}" /> について</p>
                <BlockMath math="\mathcal{F}\mathcal{F}^{-1}\phi(\xi) = \frac{1}{2\pi}\int\hat{\phi}(y)e^{iy\xi}\,dy = \phi(\xi)" />
                <p>である（<InlineMath math="x = -y" /> と置換し、<InlineMath math="\phi" /> に反転公式を使う）。よって <InlineMath math="\mathcal{F}" /> は全単射で、逆写像は <InlineMath math="\mathcal{F}^{-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス関数に多項式を掛けた関数の変換を、同型性の証明で使った規則から計算してみます。
            </p>

            <ContentBox type="example" title="Example 4.1-3 (変換の固有関数)">
                <p><InlineMath math="f(x) = e^{-x^2/2}" /> とすると <InlineMath math="\hat{f}(\xi) = \sqrt{2\pi}\,e^{-\xi^2/2}" /> である（Example 3.5-1）。Proposition 3.1-2 (2) より <InlineMath math="\mathcal{F}[xf] = i(\hat{f})'" /> なので</p>
                <BlockMath math="\mathcal{F}\big[xe^{-x^2/2}\big](\xi) = -i\sqrt{2\pi}\,\xi e^{-\xi^2/2}" />
                <p>である。したがって <InlineMath math="xe^{-x^2/2}" /> は <InlineMath math="\mathcal{F}" /> の固有値 <InlineMath math="-i\sqrt{2\pi}" /> の固有関数である。<InlineMath math="e^{-x^2/2}" />（固有値 <InlineMath math="\sqrt{2\pi}" />）と合わせ、ユニタリ化した変換 <InlineMath math="(2\pi)^{-1/2}\mathcal{F}" /> の固有値として <InlineMath math="1" /> と <InlineMath math="-i" /> が現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                同型性から、第3章の公式は <InlineMath math="\mathcal{S}" /> 上で条件なしに成り立ちます。さらに、積の変換が変換どうしの畳み込みになるという、畳み込み定理と対になる公式も得られます。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 4.1-1 (<InlineMath math="\mathcal{S}" /> 上の公式)</span>}>
                <p><InlineMath math="f, g \in \mathcal{S}" /> とする。</p>
                <p>(1) <InlineMath math="f * g \in \mathcal{S}" /> であり、<InlineMath math="\widehat{f * g} = \hat{f}\hat{g}" /> である。</p>
                <p>(2) 積の変換について <InlineMath math="\widehat{fg} = \frac{1}{2\pi}\hat{f} * \hat{g}" /> である。</p>
                <p>(3) プランシュレルの等式</p>
                <BlockMath math="\int\hat{f}\,\overline{\hat{g}}\,d\xi = 2\pi\int f\bar{g}\,dx" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="h = \mathcal{F}^{-1}(\hat{f}\hat{g})" /> とおくと、Proposition 4.1-1 と Theorem 4.1-1 より <InlineMath math="h \in \mathcal{S}" /> である。畳み込み定理（Theorem 3.3-1）より <InlineMath math="\widehat{f * g} = \hat{f}\hat{g} = \hat{h}" /> なので、一意性（Corollary 3.2-1）からほとんど至るところ <InlineMath math="f * g = h" /> である。<InlineMath math="f * g" /> は連続なので（<InlineMath math="\displaystyle |(f * g)(x) - (f * g)(x')| \le \|f\|_1\sup_y|g(x - y) - g(x' - y)|" /> と <InlineMath math="g" /> の一様連続性による）、すべての点で <InlineMath math="f * g = h \in \mathcal{S}" /> である。</p>
                <p>(2) 反転公式から <InlineMath math="\mathcal{F}\mathcal{F}\phi = 2\pi R\phi" />（<InlineMath math="\phi \in \mathcal{S}" />）である。(1) を <InlineMath math="\hat{f}, \hat{g} \in \mathcal{S}" /> に使うと</p>
                <BlockMath math="\mathcal{F}\big[\hat{f} * \hat{g}\big] = (2\pi Rf)(2\pi Rg) = 4\pi^2R(fg)" />
                <p>となる。一方 <InlineMath math="\mathcal{F}[\widehat{fg}] = 2\pi R(fg)" /> なので、<InlineMath math="\mathcal{F}[\widehat{fg}] = \mathcal{F}\big[\frac{1}{2\pi}\hat{f} * \hat{g}\big]" /> である。<InlineMath math="\mathcal{F}" /> は単射なので (2) が従う。</p>
                <p>(3) <InlineMath math="h = \overline{\hat{g}}" /> とおくと、反転公式から <InlineMath math="\hat{h}(x) = \overline{\int\hat{g}(\xi)e^{ix\xi}d\xi} = 2\pi\overline{g(x)}" /> である。乗法公式（Lemma 3.2-1）<InlineMath math="\int\hat{f}h = \int f\hat{h}" /> に代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                積の変換の公式を、両辺を計算できるガウス関数で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (積の変換の公式の検証)">
                <p><InlineMath math="f = g = e^{-x^2/2}" /> とする。左辺は <InlineMath math="\widehat{fg} = \mathcal{F}[e^{-x^2}] = \sqrt{\pi}\,e^{-\xi^2/4}" /> である（Proposition 3.5-1）。右辺については <InlineMath math="\hat{f} = \hat{g} = \sqrt{2\pi}\,e^{-\xi^2/2}" /> であり、<InlineMath math="\eta^2/2 + (\xi - \eta)^2/2 = (\eta - \xi/2)^2 + \xi^2/4" /> より</p>
                <BlockMath math="\begin{aligned} \frac{1}{2\pi}(\hat{f} * \hat{g})(\xi) &= e^{-\xi^2/4}\int e^{-(\eta - \xi/2)^2}\,d\eta \\ &= \sqrt{\pi}\,e^{-\xi^2/4} \end{aligned}" />
                <p>となり、両辺は一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で、フーリエ変換を自由に扱える土台が整いました。次節では、この空間を使って関数の概念そのものを広げます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>シュワルツ空間 <InlineMath math="\mathcal{S}" /> は、すべてのセミノルム <InlineMath math="\sup|x^kf^{(m)}|" /> が有限な <InlineMath math="C^\infty" /> 級関数の全体である。</li>
                    <li><InlineMath math="\mathcal{S}" /> は微分・多項式倍・積で閉じ、すべての <InlineMath math="L^p" /> に含まれる。</li>
                    <li>フーリエ変換は <InlineMath math="\mathcal{S}" /> から <InlineMath math="\mathcal{S}" /> への連続な全単射であり、逆写像は逆フーリエ変換である。</li>
                    <li><InlineMath math="\mathcal{S}" /> 上では畳み込み定理、積の変換の公式 <InlineMath math="\widehat{fg} = \frac{1}{2\pi}\hat{f} * \hat{g}" />、プランシュレルの等式が条件なしに成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
