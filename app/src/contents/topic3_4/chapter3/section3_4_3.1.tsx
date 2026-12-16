import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function FourierTransformDefinitionAndProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                フーリエ級数は周期関数を離散的な周波数 <InlineMath math="n \in \mathbb{Z}" /> の成分に分解しました。周期を持たない関数では、すべての実数の周波数 <InlineMath math="\xi" /> の成分が現れます。この成分を取り出す積分変換がフーリエ変換です。この節では、可積分関数のフーリエ変換を定義し、それが有界で一様連続で、無限遠で 0 に近づくこと（リーマン＝ルベーグの補題）を示します。さらに、平行移動・拡大縮小・微分がフーリエ変換でどう変わるかをまとめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義とリーマン＝ルベーグの補題</h2>

            <p className="leading-relaxed">
                <InlineMath math="L^1(\mathbb{R})" /> は <InlineMath math="\mathbb{R}" /> 上のルベーグ可積分関数の全体（ほとんど至るところ等しい関数は同一視）で、ノルムは <InlineMath math="\displaystyle \|f\|_1 = \int_{\mathbb{R}}|f|\,dx" /> です。<InlineMath math="|e^{-ix\xi}| = 1" /> なので、次の積分は絶対収束します。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (フーリエ変換)">
                <p><InlineMath math="f \in L^1(\mathbb{R})" /> に対して</p>
                <BlockMath math="\hat{f}(\xi) = \int_{-\infty}^{\infty}f(x)e^{-ix\xi}\,dx \quad (\xi \in \mathbb{R})" />
                <p>で定まる関数 <InlineMath math="\hat{f}" /> を <InlineMath math="f" /> の<b>フーリエ変換（Fourier transform）</b>といい、<InlineMath math="\mathcal{F}f" /> とも書く。文献によっては <InlineMath math="e^{-2\pi ix\xi}" /> を用いたり、前に <InlineMath math="1/\sqrt{2\pi}" /> を付けたりする流儀もあり、その場合は以下の公式の定数が変わる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.1-1 (<InlineMath math="e^{-|x|}" /> のフーリエ変換)</span>}>
                <p><InlineMath math="f(x) = e^{-|x|}" /> とする。<InlineMath math="x > 0" /> と <InlineMath math="x < 0" /> に分けると</p>
                <BlockMath math="\begin{aligned} \hat{f}(\xi) &= \int_0^\infty e^{-(1+i\xi)x}\,dx + \int_0^\infty e^{-(1-i\xi)x}\,dx \\ &= \frac{1}{1 + i\xi} + \frac{1}{1 - i\xi} = \frac{2}{1 + \xi^2} \end{aligned}" />
                <p>である。<InlineMath math="\hat{f}(0) = 2" /> は <InlineMath math="\int e^{-|x|}\,dx = 2" /> に一致する。一般に <InlineMath math="\hat{f}(0) = \int f" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (区間の定義関数のフーリエ変換)">
                <p><InlineMath math="a > 0" /> とし、<InlineMath math="f = \mathbf{1}_{[-a,a]}" /> とする。<InlineMath math="\xi \neq 0" /> では</p>
                <BlockMath math="\hat{f}(\xi) = \int_{-a}^{a}e^{-ix\xi}\,dx = \frac{e^{ia\xi} - e^{-ia\xi}}{i\xi} = \frac{2\sin a\xi}{\xi}" />
                <p>であり、<InlineMath math="\hat{f}(0) = 2a" /> である（これは <InlineMath math="\xi \to 0" /> の極限に一致する）。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>区間の定義関数のフーリエ変換。<InlineMath math="\mathbf{1}_{[-a,a]}" /> の変換 <InlineMath math="\hat{f}(\xi)=2\sin(a\xi)/\xi" /> は、<InlineMath math="\xi=0" /> で <InlineMath math="2a" /> をとり、<InlineMath math="\xi=k\pi/a" /> で零になる（図は <InlineMath math="a=1" />）。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">
                2つの例の変換は、どちらも連続で、<InlineMath math="|\xi| \to \infty" /> で 0 に近づいています。これは一般に成り立つ性質です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (基本性質とリーマン＝ルベーグの補題)">
                <p><InlineMath math="f \in L^1(\mathbb{R})" /> とする。</p>
                <p>(1) すべての <InlineMath math="\xi" /> で <InlineMath math="|\hat{f}(\xi)| \le \|f\|_1" /> である。</p>
                <p>(2) <InlineMath math="\hat{f}" /> は <InlineMath math="\mathbb{R}" /> 上で一様連続である。</p>
                <p>(3) <InlineMath math="|\xi| \to \infty" /> のとき <InlineMath math="\hat{f}(\xi) \to 0" /> である（<b>リーマン＝ルベーグの補題</b>）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="|f(x)e^{-ix\xi}| = |f(x)|" /> から従う。</p>
                <p>(2) <InlineMath math="h \in \mathbb{R}" /> に対して</p>
                <BlockMath math="|\hat{f}(\xi + h) - \hat{f}(\xi)| \le \int|f(x)|\,|e^{-ixh} - 1|\,dx" />
                <p>であり、右辺は <InlineMath math="\xi" /> によらない。被積分関数は <InlineMath math="2|f|" /> で抑えられ、<InlineMath math="h \to 0" /> で各点で 0 に収束するので、優収束定理（測度論）より右辺は 0 に収束する。</p>
                <p>(3) まず <InlineMath math="f = \mathbf{1}_{[\alpha,\beta]}" /> のとき、<InlineMath math="\xi \neq 0" /> で</p>
                <BlockMath math="|\hat{f}(\xi)| = \left|\frac{e^{-i\alpha\xi} - e^{-i\beta\xi}}{i\xi}\right| \le \frac{2}{|\xi|}" />
                <p>なので主張が成り立つ。線形性から、階段関数（区間の定義関数の有限一次結合）でも成り立つ。階段関数は <InlineMath math="L^1(\mathbb{R})" /> で稠密である（測度論）。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\|f - s\|_1 < \varepsilon" /> となる階段関数 <InlineMath math="s" /> を取ると、(1) より <InlineMath math="|\hat{f}(\xi)| \le \varepsilon + |\hat{s}(\xi)|" /> なので、<InlineMath math="\displaystyle \limsup_{|\xi|\to\infty}|\hat{f}(\xi)| \le \varepsilon" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                減衰の速さは関数によって異なります。2つの例で比べます。
            </p>

            <ContentBox type="example" title="Example 3.1-3 (減衰の速さの比較)">
                <p>Example 3.1-1 の <InlineMath math="2/(1 + \xi^2)" /> は <InlineMath math="1/\xi^2" /> の速さで減衰する。Example 3.1-2 の <InlineMath math="2\sin a\xi/\xi" /> は <InlineMath math="|2\sin a\xi/\xi| \le 2/|\xi|" /> であり、<InlineMath math="\xi = (k + \frac{1}{2})\pi/a" /> では等号が成り立つので、<InlineMath math="1/|\xi|" /> より速くは減衰しない。<InlineMath math="e^{-|x|}" /> は連続だが <InlineMath math="x = 0" /> に角を持ち、区間の定義関数は跳びを持つ。フーリエ級数（§2.3）と同様に、滑らかさが減衰の速さに表れている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                フーリエ変換は、フーリエ級数で周期を無限に大きくした極限と見ることができます。
            </p>

            <ContentBox type="remark" title="フーリエ級数からの移行">
                <p><InlineMath math="f" /> が <InlineMath math="[-L, L]" /> の外で 0 であるとし、周期 <InlineMath math="2L" /> に延長して展開すると、係数は <InlineMath math="\displaystyle c_n = \frac{1}{2L}\int_{-L}^{L}f(x)e^{-in\pi x/L}dx = \frac{1}{2L}\hat{f}(\xi_n)" />（<InlineMath math="\xi_n = n\pi/L" />）です。よって <InlineMath math="\Delta\xi = \pi/L" /> とすると</p>
                <BlockMath math="f(x) \sim \sum_{n\in\mathbb{Z}}\frac{1}{2\pi}\hat{f}(\xi_n)e^{i\xi_nx}\,\Delta\xi" />
                <p>となり、<InlineMath math="L \to \infty" /> では右辺が積分 <InlineMath math="\frac{1}{2\pi}\int\hat{f}(\xi)e^{ix\xi}\,d\xi" /> に近づくと予想されます。周波数の間隔 <InlineMath math="\pi/L" /> が 0 に近づき、離散的なスペクトルが連続的なスペクトルに変わるわけです。この予想が正しいことは §3.2 の反転公式で示します。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">演算規則</h2>

            <p className="leading-relaxed">
                関数に施す基本的な操作が、フーリエ変換ではどのような操作に変わるかを調べます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (推移・変調・スケール変換)">
                <p><InlineMath math="f \in L^1(\mathbb{R})" />、<InlineMath math="a, b \in \mathbb{R}" />、<InlineMath math="\lambda \neq 0" /> とする。</p>
                <p>(1) 推移：<InlineMath math="g(x) = f(x - a)" /> ならば <InlineMath math="\hat{g}(\xi) = e^{-ia\xi}\hat{f}(\xi)" /> である。</p>
                <p>(2) 変調：<InlineMath math="g(x) = e^{ibx}f(x)" /> ならば <InlineMath math="\hat{g}(\xi) = \hat{f}(\xi - b)" /> である。</p>
                <p>(3) スケール変換：<InlineMath math="g(x) = f(\lambda x)" /> ならば <InlineMath math="\hat{g}(\xi) = |\lambda|^{-1}\hat{f}(\xi/\lambda)" /> である。</p>
                <p>(4) 共役：<InlineMath math="g = \bar{f}" /> ならば <InlineMath math="\hat{g}(\xi) = \overline{\hat{f}(-\xi)}" /> である。特に、<InlineMath math="f" /> が実数値の偶関数ならば <InlineMath math="\hat{f}" /> も実数値の偶関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="y = x - a" /> と置換すると <InlineMath math="\hat{g}(\xi) = \int f(y)e^{-i(y+a)\xi}\,dy = e^{-ia\xi}\hat{f}(\xi)" /> である。</p>
                <p>(2) <InlineMath math="e^{ibx}e^{-ix\xi} = e^{-ix(\xi - b)}" /> から直ちに従う。</p>
                <p>(3) <InlineMath math="y = \lambda x" /> と置換すると <InlineMath math="dx = dy/|\lambda|" />（<InlineMath math="\lambda < 0" /> では積分の向きが反転するので絶対値が付く）であり、<InlineMath math="\hat{g}(\xi) = |\lambda|^{-1}\int f(y)e^{-iy\xi/\lambda}\,dy" /> となる。</p>
                <p>(4) <InlineMath math="\hat{g}(\xi) = \int\overline{f(x)e^{ix\xi}}\,dx = \overline{\hat{f}(-\xi)}" /> である。<InlineMath math="f" /> が偶関数なら (3) で <InlineMath math="\lambda = -1" /> として <InlineMath math="\hat{f}(-\xi) = \hat{f}(\xi)" /> であり、さらに実数値なら (4) より <InlineMath math="\hat{f}(\xi) = \overline{\hat{f}(-\xi)} = \overline{\hat{f}(\xi)}" /> となって実数値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                これらの規則を使うと、既知の変換から多くの変換が計算なしで得られます。
            </p>

            <ContentBox type="example" title="Example 3.1-4 (演算規則による計算)">
                <p>Example 3.1-1 の <InlineMath math="f(x) = e^{-|x|}" />、<InlineMath math="\hat{f}(\xi) = 2/(1 + \xi^2)" /> から次が得られる。</p>
                <p>(1) 推移：<InlineMath math="e^{-|x-1|}" /> の変換は <InlineMath math="2e^{-i\xi}/(1 + \xi^2)" /> である。絶対値は変わらず、位相だけが回転する。</p>
                <p>(2) スケール変換：<InlineMath math="e^{-2|x|} = f(2x)" /> の変換は <InlineMath math="\frac{1}{2}\cdot\frac{2}{1 + \xi^2/4} = \frac{4}{4 + \xi^2}" /> である。関数の幅が半分になると、変換の幅は2倍になる。</p>
                <p>(3) 変調：<InlineMath math="\cos x\cdot e^{-|x|} = \frac{1}{2}(e^{ix} + e^{-ix})e^{-|x|}" /> の変換は次のようになる。</p>
                <BlockMath math="\frac{1}{1 + (\xi - 1)^2} + \frac{1}{1 + (\xi + 1)^2}" />
            </ContentBox>

            <p className="leading-relaxed">
                フーリエ変換の最も重要な性質は、微分を掛け算に変えることです。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (微分と乗算)">
                <p>(1) <InlineMath math="f" /> が <InlineMath math="C^1" /> 級で、<InlineMath math="f, f' \in L^1(\mathbb{R})" /> ならば、<InlineMath math="\widehat{f'}(\xi) = i\xi\hat{f}(\xi)" /> である。</p>
                <p>(2) <InlineMath math="f \in L^1(\mathbb{R})" /> かつ <InlineMath math="xf(x) \in L^1(\mathbb{R})" /> ならば、<InlineMath math="\hat{f}" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="(\hat{f})'(\xi) = \mathcal{F}[-ixf(x)](\xi)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle f(x) = f(0) + \int_0^x f'(t)\,dt" /> であり、<InlineMath math="f' \in L^1" /> なので <InlineMath math="x \to \infty" /> で <InlineMath math="f(x)" /> は極限 <InlineMath math="\ell" /> を持つ。<InlineMath math="\ell \neq 0" /> なら十分大きい <InlineMath math="x" /> で <InlineMath math="|f(x)| \ge |\ell|/2" /> となり <InlineMath math="f \in L^1" /> に反するので、<InlineMath math="\ell = 0" /> である。<InlineMath math="x \to -\infty" /> でも同様である。<InlineMath math="[-R, R]" /> 上で部分積分すると</p>
                <BlockMath math="\begin{aligned} \int_{-R}^{R}f'(x)e^{-ix\xi}\,dx &= \Big[f(x)e^{-ix\xi}\Big]_{-R}^{R} \\ &\quad + i\xi\int_{-R}^{R}f(x)e^{-ix\xi}\,dx \end{aligned}" />
                <p>であり、<InlineMath math="R \to \infty" /> とすると境界項は 0 に、積分はそれぞれ <InlineMath math="\widehat{f'}(\xi)" /> と <InlineMath math="\hat{f}(\xi)" /> に収束する（優収束定理）。</p>
                <p>(2) <InlineMath math="h \neq 0" /> に対して</p>
                <BlockMath math="\frac{\hat{f}(\xi + h) - \hat{f}(\xi)}{h} = \int f(x)e^{-ix\xi}\frac{e^{-ixh} - 1}{h}\,dx" />
                <p>である。<InlineMath math="|e^{-ixh} - 1| \le |xh|" /> なので被積分関数は <InlineMath math="|xf(x)|" /> で抑えられ、<InlineMath math="h \to 0" /> で <InlineMath math="-ixf(x)e^{-ix\xi}" /> に収束する。優収束定理より <InlineMath math="(\hat{f})'(\xi) = \mathcal{F}[-ixf](\xi)" /> であり、これは Theorem 3.1-1 (2) により連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) を使うと、<InlineMath math="x" /> を掛けた関数の変換が、元の変換の微分で求まります。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-5 (<InlineMath math="xe^{-|x|}" /> のフーリエ変換)</span>}>
                <p><InlineMath math="f(x) = e^{-|x|}" /> は <InlineMath math="xf \in L^1" /> を満たす。Proposition 3.1-2 (2) より <InlineMath math="\mathcal{F}[xf] = i(\hat{f})'" /> なので</p>
                <BlockMath math="\mathcal{F}[xe^{-|x|}](\xi) = i\frac{d}{d\xi}\frac{2}{1 + \xi^2} = -\frac{4i\xi}{(1 + \xi^2)^2}" />
                <p>である。直接計算でも</p>
                <BlockMath math="\begin{aligned} &\int_0^\infty xe^{-(1+i\xi)x}dx - \int_0^\infty xe^{-(1-i\xi)x}dx \\ &\quad= \frac{1}{(1+i\xi)^2} - \frac{1}{(1-i\xi)^2} = -\frac{4i\xi}{(1 + \xi^2)^2} \end{aligned}" />
                <p>となり一致する。<InlineMath math="xe^{-|x|}" /> は実数値の奇関数なので、変換は純虚数値の奇関数になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、ここまでの演算規則の意味をまとめておきます。
            </p>

            <ContentBox type="remark" title="演算規則の対応関係">
                <p>フーリエ変換は、平行移動を位相因子の掛け算に、拡大を縮小に、微分 <InlineMath math="d/dx" /> を <InlineMath math="i\xi" /> の掛け算に移します。逆に、<InlineMath math="x" /> の掛け算は <InlineMath math="i\,d/d\xi" /> に対応します。この「微分と掛け算の交換」が、定数係数の線形微分方程式をフーリエ変換で代数方程式に変えられる理由であり、Chapter 8 で偏微分方程式を解くときの基本原理になります。また、関数が滑らかであるほど変換は速く減衰し、関数が速く減衰するほど変換は滑らかになる、という双対性も (1)、(2) から読み取れます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「フーリエ変換の定義と基本性質」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「逆フーリエ変換と反転公式」を扱います。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可積分関数のフーリエ変換を <InlineMath math="\hat{f}(\xi) = \int f(x)e^{-ix\xi}dx" /> で定める。</li>
                    <li><InlineMath math="\hat{f}" /> は有界（<InlineMath math="|\hat{f}| \le \|f\|_1" />）かつ一様連続で、無限遠で 0 に収束する（リーマン＝ルベーグの補題）。</li>
                    <li>平行移動は位相因子 <InlineMath math="e^{-ia\xi}" /> を掛け、変調は変換を平行移動し、<InlineMath math="f(\lambda x)" /> の変換は <InlineMath math="|\lambda|^{-1}\hat{f}(\xi/\lambda)" /> である。</li>
                    <li>微分は <InlineMath math="i\xi" /> の掛け算に、<InlineMath math="x" /> の掛け算は変換の微分に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
