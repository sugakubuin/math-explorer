import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LpHolderMinkowski() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、<InlineMath math="L^p" /> 空間の理論を支える2つの不等式、ヘルダーの不等式とミンコフスキーの不等式を証明します。ミンコフスキーの不等式は <InlineMath math="\|\cdot\|_p" /> の三角不等式であり、これで <InlineMath math="L^p" /> がノルム空間であることが確定します。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘルダーの不等式</h2>

            <p className="leading-relaxed">
                <InlineMath math="1 < p < \infty" /> に対して、<InlineMath math="1/p + 1/q = 1" /> を満たす <InlineMath math="q = p/(p - 1)" /> を <InlineMath math="p" /> の<b>共役指数（conjugate exponent）</b>といいます。<InlineMath math="p = 1" /> の共役指数は <InlineMath math="q = \infty" />、<InlineMath math="p = \infty" /> の共役指数は <InlineMath math="q = 1" /> と定めます。まず、2つの数の積を評価する不等式を示します。
            </p>

            <ContentBox type="lemma" title="Lemma 4.3-1 (ヤングの不等式)">
                <p><InlineMath math="1 < p < \infty" />、<InlineMath math="q" /> を共役指数とすると、<InlineMath math="a, b \ge 0" /> について次が成り立つ。</p>
                <BlockMath math="ab \le \frac{a^p}{p} + \frac{b^q}{q}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = 0" /> または <InlineMath math="b = 0" /> ならば明らかなので、<InlineMath math="a, b > 0" /> とする。<InlineMath math="\log" /> は凹関数で、<InlineMath math="1/p + 1/q = 1" /> なので</p>
                <BlockMath math="\begin{aligned} \log\Bigl(\frac{a^p}{p} + \frac{b^q}{q}\Bigr) &\ge \frac{1}{p}\log a^p + \frac{1}{q}\log b^q \\ &= \log a + \log b = \log(ab) \end{aligned}" />
                <p>である。<InlineMath math="\log" /> は単調増加なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な数値で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.3-1 (ヤングの不等式の確認)">
                <p>(1) <InlineMath math="p = q = 2" /> のとき、不等式は <InlineMath math="ab \le (a^2 + b^2)/2" /> であり、これは <InlineMath math="(a - b)^2 \ge 0" /> と同値である。</p>
                <p>(2) <InlineMath math="p = 3" /> のとき <InlineMath math="q = 3/2" /> である。<InlineMath math="a = 2" />、<InlineMath math="b = 1" /> とすると、左辺は <InlineMath math="2" />、右辺は</p>
                <BlockMath math="\frac{2^3}{3} + \frac{1^{3/2}}{3/2} = \frac{8}{3} + \frac{2}{3} = \frac{10}{3}" />
                <p>であり、<InlineMath math="2 \le 10/3" /> が確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ヤングの不等式を各点で使い、積分すると、積の積分の評価が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ヘルダーの不等式)">
                <p><InlineMath math="1 \le p \le \infty" />、<InlineMath math="q" /> を共役指数とする。可測関数 <InlineMath math="f, g" /> について次が成り立つ。</p>
                <BlockMath math="\|fg\|_1 \le \|f\|_p \|g\|_q" />
                <p>特に <InlineMath math="f \in L^p" />、<InlineMath math="g \in L^q" /> ならば <InlineMath math="fg \in L^1" /> である（右辺が <InlineMath math="0 \cdot \infty" /> の形になるときは <InlineMath math="0" /> と約束する）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b><InlineMath math="p = 1" />（<InlineMath math="q = \infty" />）の場合</b>：Proposition 4.2-1 より <InlineMath math="|fg| \le |f|\|g\|_\infty" /> a.e. であり、積分すればよい。<InlineMath math="p = \infty" /> の場合も同様である。</p>
                <p><b><InlineMath math="1 < p < \infty" /> の場合</b>：<InlineMath math="\|f\|_p = 0" /> ならば <InlineMath math="f = 0" /> a.e. なので両辺は <InlineMath math="0" /> である。<InlineMath math="\|g\|_q = 0" /> も同様である。右辺が <InlineMath math="\infty" /> ならば明らかである。そこで <InlineMath math="0 < \|f\|_p, \|g\|_q < \infty" /> とし、<InlineMath math="F = |f|/\|f\|_p" />、<InlineMath math="G = |g|/\|g\|_q" /> とおくと <InlineMath math="\|F\|_p = \|G\|_q = 1" /> である。ヤングの不等式を各点で使うと</p>
                <BlockMath math="FG \le \frac{F^p}{p} + \frac{G^q}{q}" />
                <p>であり、積分して</p>
                <BlockMath math="\int FG \, d\mu \le \frac{1}{p} + \frac{1}{q} = 1" />
                <p>を得る。<InlineMath math="\|f\|_p \|g\|_q" /> を掛ければ主張となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="p = q = 2" /> の場合が、よく知られたコーシー＝シュワルツの不等式です。
            </p>

            <ContentBox type="example" title="Example 4.3-2 (コーシー＝シュワルツの不等式)">
                <p><InlineMath math="p = q = 2" /> のヘルダーの不等式 <InlineMath math="\int |fg| \le \|f\|_2 \|g\|_2" /> を<b>コーシー＝シュワルツの不等式（Cauchy–Schwarz inequality）</b>という。<InlineMath math="[0, 1]" /> 上で <InlineMath math="f(x) = x" />、<InlineMath math="g(x) = e^x" /> とすると、左辺は</p>
                <BlockMath math="\int_0^1 xe^x \, dx = \bigl[(x - 1)e^x\bigr]_0^1 = 1" />
                <p>であり、右辺は</p>
                <BlockMath math="\Bigl(\int_0^1 x^2 \, dx\Bigr)^{1/2} \Bigl(\int_0^1 e^{2x} \, dx\Bigr)^{1/2} = \sqrt{\frac{1}{3} \cdot \frac{e^2 - 1}{2}}" />
                <p>である。<InlineMath math="e^2 \approx 7.389" /> より右辺は約 <InlineMath math="1.032" /> であり、<InlineMath math="1 \le 1.032" /> が確かめられる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ミンコフスキーの不等式</h2>

            <p className="leading-relaxed">
                ヘルダーの不等式を使うと、<InlineMath math="\|\cdot\|_p" /> の三角不等式が証明できます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ミンコフスキーの不等式)">
                <p><InlineMath math="1 \le p \le \infty" />、<InlineMath math="f, g \in L^p" /> について次が成り立つ。</p>
                <BlockMath math="\|f + g\|_p \le \|f\|_p + \|g\|_p" />
                <p>特に、Proposition 4.1-2、Proposition 4.2-2 と合わせて、<InlineMath math="\|\cdot\|_p" /> は <InlineMath math="L^p" /> 上のノルムである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = 1" /> の場合は <InlineMath math="|f + g| \le |f| + |g|" /> を積分すればよく、<InlineMath math="p = \infty" /> の場合は Proposition 4.2-2 である。</p>
                <p><InlineMath math="1 < p < \infty" /> とし、<InlineMath math="q = p/(p - 1)" /> を共役指数とする。Proposition 4.1-1 より <InlineMath math="\|f + g\|_p < \infty" /> である。<InlineMath math="\|f + g\|_p = 0" /> ならば明らかなので、<InlineMath math="\|f + g\|_p > 0" /> とする。各点で</p>
                <BlockMath math="|f + g|^p \le |f||f + g|^{p-1} + |g||f + g|^{p-1}" />
                <p>である。<InlineMath math="(p - 1)q = p" /> なので <InlineMath math="\||f + g|^{p-1}\|_q = \|f + g\|_p^{p/q}" /> であり、右辺の各項にヘルダーの不等式を使うと</p>
                <BlockMath math="\|f + g\|_p^p \le (\|f\|_p + \|g\|_p)\, \|f + g\|_p^{p/q}" />
                <p>を得る。両辺を <InlineMath math="\|f + g\|_p^{p/q}" /> で割ると、<InlineMath math="p - p/q = 1" /> より主張となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な関数で三角不等式を確かめ、さらに <InlineMath math="p < 1" /> では成り立たないことを見ます。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (三角不等式の確認)">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" />、<InlineMath math="g = \mathbf{1}_{[0, 2]}" />、<InlineMath math="p = 2" /> とする。<InlineMath math="f + g" /> は <InlineMath math="[0, 1]" /> で <InlineMath math="2" />、<InlineMath math="(1, 2]" /> で <InlineMath math="1" /> なので、<InlineMath math="\|f + g\|_2 = \sqrt{4 + 1} = \sqrt{5} \approx 2.24" /> である。一方 <InlineMath math="\|f\|_2 + \|g\|_2 = 1 + \sqrt{2} \approx 2.41" /> であり、三角不等式が成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.3-4 (<InlineMath math="p < 1" /> で崩れる例)</span>}>
                <p><InlineMath math="p = 1/2" /> とし、<InlineMath math="\|f\|_{1/2} = (\int |f|^{1/2})^2" /> とおく。<InlineMath math="f = \mathbf{1}_{[0, 1]}" />、<InlineMath math="g = \mathbf{1}_{[1, 2]}" /> とすると <InlineMath math="\|f\|_{1/2} = \|g\|_{1/2} = 1" /> である。<InlineMath math="f + g" /> は <InlineMath math="[0, 2]" /> 上で（1点を除き）<InlineMath math="1" /> なので</p>
                <BlockMath math="\begin{aligned} \|f + g\|_{1/2} &= \Bigl(\int_0^2 1 \, dx\Bigr)^2 = 4 \\ &> 2 = \|f\|_{1/2} + \|g\|_{1/2} \end{aligned}" />
                <p>となり、三角不等式は成り立たない。<InlineMath math="p < 1" /> では <InlineMath math="t \mapsto t^p" /> が凹関数になることが原因である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^p" /> 空間の包含関係</h2>

            <p className="leading-relaxed">
                ヘルダーの不等式のもう1つの応用として、異なる <InlineMath math="p" /> の <InlineMath math="L^p" /> 空間の関係を調べます。有限測度空間では、指数が大きいほど空間は小さくなります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (有限測度空間での包含)">
                <p><InlineMath math="\mu(X) < \infty" />、<InlineMath math="1 \le p < r \le \infty" /> とする。このとき <InlineMath math="L^r \subset L^p" /> であり、<InlineMath math="f \in L^r" /> について次が成り立つ（<InlineMath math="r = \infty" /> のときは <InlineMath math="1/r = 0" /> とする）。</p>
                <BlockMath math="\|f\|_p \le \mu(X)^{1/p - 1/r} \|f\|_r" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r = \infty" /> の場合は Proposition 4.2-3 の証明の評価である。<InlineMath math="r < \infty" /> とし、<InlineMath math="s = r/p > 1" /> とその共役指数 <InlineMath math="s'" />（<InlineMath math="1/s' = 1 - p/r" />）をとる。<InlineMath math="|f|^p" /> と定数関数 <InlineMath math="1" /> にヘルダーの不等式を使うと</p>
                <BlockMath math="\begin{aligned} \int |f|^p \cdot 1 \, d\mu &\le \||f|^p\|_s \, \|1\|_{s'} \\ &= \|f\|_r^p \, \mu(X)^{1 - p/r} \end{aligned}" />
                <p>である。両辺の <InlineMath math="1/p" /> 乗をとると主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                測度が無限の場合には、この包含は成り立ちません。数列空間では、包含の向きが逆になります。
            </p>

            <ContentBox type="example" title="Example 4.3-5 (包含が無限測度で崩れる例)">
                <p>(1) <InlineMath math="[1, \infty)" /> 上の <InlineMath math="f(x) = 1/x" /> は、Example 4.1-1 より <InlineMath math="L^2" /> に属するが <InlineMath math="L^1" /> に属さない。よって <InlineMath math="L^2([1, \infty)) \not\subset L^1([1, \infty))" /> である。</p>
                <p>(2) 数列空間では逆に <InlineMath math="\ell^1 \subset \ell^2" /> である。実際 <InlineMath math="(a_n) \in \ell^1" /> ならば <InlineMath math="a_n \to 0" /> なので、ある番号から先で <InlineMath math="|a_n| \le 1" />、したがって <InlineMath math="|a_n|^2 \le |a_n|" /> であり、<InlineMath math="\sum |a_n|^2 < \infty" /> である。<InlineMath math="(1/n) \in \ell^2 \setminus \ell^1" />（Example 4.1-3）なので、包含は真である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ヘルダーの不等式と並んでよく使われる不等式に、凸関数についてのイェンセンの不等式があります。
            </p>

            <ContentBox type="remark" title="イェンセンの不等式と凸性">
                <p><InlineMath math="\mu" /> が確率測度で <InlineMath math="\varphi" /> が凸関数ならば、可積分関数 <InlineMath math="f" /> について <InlineMath math="\varphi(\int f \, d\mu) \le \int \varphi(f) \, d\mu" /> が成り立ちます（イェンセンの不等式）。<InlineMath math="\varphi(t) = |t|^{r/p}" /> を <InlineMath math="|f|^p" /> に適用すると、確率測度について <InlineMath math="\|f\|_p \le \|f\|_r" /> が得られ、Proposition 4.3-1 の特別な場合になります。ヤングの不等式も <InlineMath math="\log" /> の凹性（<InlineMath math="-\log" /> の凸性）の帰結であり、<InlineMath math="L^p" /> の不等式の多くは凸性に由来しています。確率論では、イェンセンの不等式は期待値の評価に頻繁に使われます（確率論）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「主要な不等式」を学びました。大切な点を次に整理します。続く §4.4 では「<InlineMath math="L^p" />空間の完備性」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="ab \le a^p/p + b^q/q" />（ヤングの不等式）は <InlineMath math="\log" /> の凹性から従う。</li>
                    <li>共役指数 <InlineMath math="p, q" /> について <InlineMath math="\|fg\|_1 \le \|f\|_p\|g\|_q" />（ヘルダーの不等式）。<InlineMath math="p = q = 2" /> がコーシー＝シュワルツの不等式である。</li>
                    <li><InlineMath math="\|f + g\|_p \le \|f\|_p + \|g\|_p" />（ミンコフスキーの不等式）により、<InlineMath math="1 \le p \le \infty" /> で <InlineMath math="L^p" /> はノルム空間である。<InlineMath math="p < 1" /> では成り立たない。</li>
                    <li>有限測度空間では <InlineMath math="p < r" /> のとき <InlineMath math="L^r \subset L^p" /> であり、無限測度では一般に成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
