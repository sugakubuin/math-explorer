import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FourierSineAndCosineExpansions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                区間 <InlineMath math="[0, L]" /> 上で与えられた関数は、まず <InlineMath math="[-L, L]" /> に延ばしてから周期延長します。左半分への延ばし方として、奇関数にする方法と偶関数にする方法があり、それぞれ正弦関数だけ、余弦関数だけの展開が得られます。この節では2つの展開の収束先を調べ、それらが境界条件と対応していることを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">偶関数・奇関数と正弦展開</h2>

            <p className="leading-relaxed">
                Proposition 1.1-2 (3) を周期 <InlineMath math="2L" /> の場合に述べ直し、係数を半区間の積分で表します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (偶関数・奇関数の係数)">
                <p><InlineMath math="f" /> を周期 <InlineMath math="2L" /> の関数で <InlineMath math="[-L, L]" /> 上可積分なものとする。</p>
                <p>(1) <InlineMath math="f" /> が偶関数ならば、すべての <InlineMath math="b_n" /> は 0 で、<InlineMath math="\displaystyle a_n = \frac{2}{L}\int_0^L f(x)\cos\frac{n\pi x}{L}\,dx" /> である。</p>
                <p>(2) <InlineMath math="f" /> が奇関数ならば、すべての <InlineMath math="a_n" /> は 0 で、<InlineMath math="\displaystyle b_n = \frac{2}{L}\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可積分関数 <InlineMath math="h" /> について、<InlineMath math="[-L, 0]" /> 上の積分で <InlineMath math="x \mapsto -x" /> と置換すると <InlineMath math="\displaystyle \int_{-L}^0 h(x)\,dx = \int_0^L h(-x)\,dx" /> である。よって <InlineMath math="h" /> が偶関数なら <InlineMath math="\displaystyle \int_{-L}^L h = 2\int_0^L h" />、奇関数なら <InlineMath math="\displaystyle \int_{-L}^L h = 0" /> である。</p>
                <p>(1) <InlineMath math="f" /> が偶関数なら、<InlineMath math="f(x)\cos(n\pi x/L)" /> は偶関数、<InlineMath math="f(x)\sin(n\pi x/L)" /> は奇関数なので、主張が従う。(2) も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                計算量が半分になるだけでなく、展開に現れる関数の種類が限定されます。
            </p>

            <ContentBox type="example" title={<span>Example 2.2-1 (<InlineMath math="x^3" /> の展開)</span>}>
                <p><InlineMath math="f(x) = x^3" />（<InlineMath math="-\pi < x < \pi" />）は奇関数なので <InlineMath math="a_n = 0" /> である。部分積分と Example 1.2-6 の計算 <InlineMath math="\displaystyle \int_0^\pi x^2\cos nx\,dx = 2\pi(-1)^n/n^2" /> から</p>
                <BlockMath math="\begin{aligned} \int_0^{\pi}x^3\sin nx\,dx &= -\frac{\pi^3(-1)^n}{n} + \frac{3}{n}\int_0^{\pi}x^2\cos nx\,dx \\ &= (-1)^n\left(\frac{6\pi}{n^3} - \frac{\pi^3}{n}\right) \end{aligned}" />
                <p>なので、Proposition 2.2-1 (2) より</p>
                <BlockMath math="b_n = \frac{2}{\pi}\int_0^{\pi}x^3\sin nx\,dx = (-1)^{n+1}\left(\frac{2\pi^2}{n} - \frac{12}{n^3}\right)" />
                <p>である。たとえば <InlineMath math="b_1 = 2\pi^2 - 12 \approx 7.74" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                区間 <InlineMath math="[0, L]" /> 上の関数を奇関数として延ばせば、Proposition 2.2-1 (2) により正弦関数だけの展開が得られます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (フーリエ正弦展開)">
                <p><InlineMath math="f" /> を <InlineMath math="[0, L]" /> 上の可積分関数とする。<InlineMath math="0 < x < L" /> で <InlineMath math="f_{\mathrm{o}}(x) = f(x)" />、<InlineMath math="f_{\mathrm{o}}(-x) = -f(x)" />、<InlineMath math="f_{\mathrm{o}}(0) = f_{\mathrm{o}}(L) = 0" /> と定め、周期 <InlineMath math="2L" /> で延長した関数を<b>奇関数延長（odd extension）</b>という。その展開</p>
                <BlockMath math="\begin{aligned} f(x) &\sim \sum_{n=1}^\infty b_n\sin\frac{n\pi x}{L}, \\ b_n &= \frac{2}{L}\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx \end{aligned}" />
                <p>を <InlineMath math="f" /> の<b>フーリエ正弦展開（Fourier sine expansion）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (定数関数の正弦展開)">
                <p><InlineMath math="f = 1" />（<InlineMath math="0 < x < \pi" />）とする。</p>
                <BlockMath math="b_n = \frac{2}{\pi}\int_0^{\pi}\sin nx\,dx = \frac{2(1 - (-1)^n)}{n\pi}" />
                <p>なので、奇数 <InlineMath math="n" /> で <InlineMath math="4/(n\pi)" />、偶数で 0 である。奇関数延長は矩形波（Example 1.1-5）そのものであり、</p>
                <BlockMath math="1 \sim \frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)" />
                <p>となる。端点 <InlineMath math="x = 0, \pi" /> では右辺のすべての項が 0 である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.2-3 (<InlineMath math="x" /> の正弦展開)</span>}>
                <p><InlineMath math="f(x) = x" />（<InlineMath math="0 < x < \pi" />）の奇関数延長は、Example 1.1-6 の関数（<InlineMath math="-\pi < x < \pi" /> で <InlineMath math="x" />）である。よって <InlineMath math="b_n = 2(-1)^{n+1}/n" /> であり、</p>
                <BlockMath math="x \sim 2\left(\sin x - \frac{\sin 2x}{2} + \frac{\sin 3x}{3} - \cdots\right)" />
                <p>となる。係数が <InlineMath math="1/n" /> でしか減衰しないのは、延長が <InlineMath math="x = \pi" /> で <InlineMath math="\pi" /> から <InlineMath math="-\pi" /> へ跳ぶからである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">余弦展開と収束先</h2>

            <p className="leading-relaxed">
                今度は偶関数として延ばします。この延長は <InlineMath math="x = 0" /> で常に連続です。
            </p>

            <ContentBox type="definition" title="Definition 2.2-2 (フーリエ余弦展開)">
                <p><InlineMath math="f" /> を <InlineMath math="[0, L]" /> 上の可積分関数とする。<InlineMath math="f_{\mathrm{e}}(x) = f(|x|)" />（<InlineMath math="-L \le x \le L" />）を周期 <InlineMath math="2L" /> で延長した関数を<b>偶関数延長（even extension）</b>という。その展開</p>
                <BlockMath math="\begin{aligned} f(x) &\sim \frac{a_0}{2} + \sum_{n=1}^\infty a_n\cos\frac{n\pi x}{L}, \\ a_n &= \frac{2}{L}\int_0^L f(x)\cos\frac{n\pi x}{L}\,dx \end{aligned}" />
                <p>を <InlineMath math="f" /> の<b>フーリエ余弦展開（Fourier cosine expansion）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.2-4 (<InlineMath math="x" /> の余弦展開)</span>}>
                <p><InlineMath math="f(x) = x" />（<InlineMath math="0 < x < \pi" />）の偶関数延長は <InlineMath math="|x|" /> の周期延長である。<InlineMath math="\displaystyle a_0 = \frac{2}{\pi}\int_0^\pi x\,dx = \pi" /> であり、<InlineMath math="n \ge 1" /> では</p>
                <BlockMath math="a_n = \frac{2}{\pi}\int_0^{\pi}x\cos nx\,dx = \frac{2((-1)^n - 1)}{\pi n^2}" />
                <p>なので、奇数 <InlineMath math="n" /> で <InlineMath math="-4/(\pi n^2)" />、偶数で 0 である。</p>
                <BlockMath math="x \sim \frac{\pi}{2} - \frac{4}{\pi}\left(\cos x + \frac{\cos 3x}{3^2} + \frac{\cos 5x}{5^2} + \cdots\right)" />
                <p>係数は <InlineMath math="1/n^2" /> で減衰し、Example 2.2-3 の正弦展開より速い。延長が連続だからである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                2つの展開の収束先は、内点では同じですが、端点では延長の仕方を反映して異なります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (正弦・余弦展開の収束)">
                <p><InlineMath math="f" /> は <InlineMath math="[0, L]" /> 上で区分的 <InlineMath math="C^1" /> 級（有限個の分点を除いて <InlineMath math="C^1" /> 級で、<InlineMath math="f" />、<InlineMath math="f'" /> が分点と端点で片側極限を持つ）とする。</p>
                <p>(1) 正弦展開は、<InlineMath math="0 < x < L" /> で <InlineMath math="(f(x+0) + f(x-0))/2" /> に、<InlineMath math="x = 0" /> と <InlineMath math="x = L" /> で 0 に収束する。</p>
                <p>(2) 余弦展開は、<InlineMath math="0 < x < L" /> で <InlineMath math="(f(x+0) + f(x-0))/2" /> に、<InlineMath math="x = 0" /> で <InlineMath math="f(0+0)" /> に、<InlineMath math="x = L" /> で <InlineMath math="f(L-0)" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>奇関数延長 <InlineMath math="f_{\mathrm{o}}" /> と偶関数延長 <InlineMath math="f_{\mathrm{e}}" /> は周期 <InlineMath math="2L" /> の区分的 <InlineMath math="C^1" /> 級関数であり、Proposition 2.2-1 よりそれらのフーリエ級数がそれぞれ正弦展開と余弦展開である。Proposition 2.1-1 (2) から、各点で左右極限の平均に収束する。内点では延長は <InlineMath math="f" /> に一致するので (1)、(2) の内点の主張が従う。</p>
                <p>端点を調べる。<InlineMath math="f_{\mathrm{o}}(0+0) = f(0+0)" />、<InlineMath math="f_{\mathrm{o}}(0-0) = -f(0+0)" /> なので平均は 0 である。<InlineMath math="x = L" /> では <InlineMath math="f_{\mathrm{o}}(L-0) = f(L-0)" /> であり、周期性から <InlineMath math="f_{\mathrm{o}}(L+0) = f_{\mathrm{o}}(-L+0) = -f(L-0)" /> なので平均は 0 である。偶関数延長では <InlineMath math="f_{\mathrm{e}}(0 \pm 0) = f(0+0)" />、<InlineMath math="f_{\mathrm{e}}(L+0) = f_{\mathrm{e}}(-L+0) = f(L-0)" /> なので、平均はそれぞれ <InlineMath math="f(0+0)" />、<InlineMath math="f(L-0)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                端点で 0 になる関数の正弦展開は、延長が連続になるので速く収束します。その例で級数の和を求めます。
            </p>

            <ContentBox type="example" title={<span>Example 2.2-5 (<InlineMath math="x(\pi - x)" /> の正弦展開)</span>}>
                <p><InlineMath math="f(x) = x(\pi - x)" />（<InlineMath math="0 \le x \le \pi" />）とする。部分積分を繰り返すと</p>
                <BlockMath math="\begin{aligned} \int_0^{\pi}(\pi x - x^2)\sin nx\,dx &= \frac{2(1 - (-1)^n)}{n^3} \end{aligned}" />
                <p>となるので、奇数 <InlineMath math="n" /> で <InlineMath math="b_n = \frac{2}{\pi}\cdot\frac{4}{n^3} = \frac{8}{\pi n^3}" />、偶数で 0 である。<InlineMath math="f" /> は端点で 0 なので奇関数延長は連続であり、Theorem 2.2-1 (1) よりすべての <InlineMath math="x \in [0, \pi]" /> で</p>
                <BlockMath math="x(\pi - x) = \frac{8}{\pi}\sum_{k=0}^\infty\frac{\sin(2k+1)x}{(2k+1)^3}" />
                <p>が成り立つ。<InlineMath math="x = \pi/2" /> では <InlineMath math="\sin((2k+1)\pi/2) = (-1)^k" /> なので</p>
                <BlockMath math="\frac{\pi^2}{4} = \frac{8}{\pi}\left(1 - \frac{1}{3^3} + \frac{1}{5^3} - \cdots\right)" />
                <p>となり、<InlineMath math="1 - \frac{1}{3^3} + \frac{1}{5^3} - \cdots = \frac{\pi^3}{32}" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正弦展開と余弦展開の使い分けは、偏微分方程式の境界条件と結びついています。
            </p>

            <ContentBox type="remark" title="境界条件との対応">
                <p>正弦展開の各項 <InlineMath math="\sin(n\pi x/L)" /> は <InlineMath math="x = 0, L" /> で 0 になるので、両端の値を 0 に固定する<b>ディリクレ境界条件</b>（両端を固定した弦、両端を温度 0 に保った棒）の問題に向いています。余弦展開の各項 <InlineMath math="\cos(n\pi x/L)" /> は <InlineMath math="x = 0, L" /> で導関数が 0 になるので、両端で導関数を 0 とする<b>ノイマン境界条件</b>（両端が断熱された棒）の問題に向いています。ただし、展開される関数自身が境界条件を満たす必要はありません。たとえば <InlineMath math="f = 1" /> の正弦展開（Example 2.2-2）は端点で 0 に収束し、内点では 1 に収束します。熱方程式への応用は §8.4 で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「フーリエ正弦展開とフーリエ余弦展開」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「フーリエ級数の微分と積分」を扱います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>偶関数の展開は余弦項だけ、奇関数の展開は正弦項だけからなり、係数は半区間の積分の2倍で求まる。</li>
                    <li><InlineMath math="[0, L]" /> 上の関数を奇関数として延ばすと正弦展開、偶関数として延ばすと余弦展開が得られる。</li>
                    <li>内点ではどちらも左右極限の平均に収束する。端点では正弦展開は 0 に、余弦展開は片側極限に収束する。</li>
                    <li>正弦展開はディリクレ境界条件、余弦展開はノイマン境界条件の問題に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
