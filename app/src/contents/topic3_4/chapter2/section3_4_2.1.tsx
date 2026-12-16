import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function FourierSeriesGeneralPeriod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                Chapter 1 では周期 <InlineMath math="2\pi" /> の関数を扱いました。応用では、長さ <InlineMath math="L" /> の弦や棒のように、周期が <InlineMath math="2\pi" /> でない状況が普通です。この節では、変数の拡大縮小によって一般の周期 <InlineMath math="2L" /> の場合を周期 <InlineMath math="2\pi" /> の場合に帰着させ、Chapter 1 の結果がそのまま使えることを確かめます。また、区間上で与えられた関数を周期関数に延長する方法を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">周期 <InlineMath math="2L" /> のフーリエ係数</h2>

            <p className="leading-relaxed">
                周期 <InlineMath math="2L" /> の関数を展開するには、基底として同じ周期を持つ指数関数 <InlineMath math="e^{in\pi x/L}" /> を使います。これらは <InlineMath math="[-L, L]" /> 上で直交し、<InlineMath math="\displaystyle \int_{-L}^{L}|e^{in\pi x/L}|^2\,dx = 2L" /> です。
            </p>

            <ContentBox type="definition" title={<span>Definition 2.1-1 (周期 <InlineMath math="2L" /> のフーリエ係数)</span>}>
                <p><InlineMath math="L > 0" /> とし、<InlineMath math="f" /> を周期 <InlineMath math="2L" /> の関数で <InlineMath math="[-L, L]" /> 上可積分なものとする。</p>
                <BlockMath math="c_n = \frac{1}{2L}\int_{-L}^{L}f(x)e^{-in\pi x/L}\,dx \quad (n \in \mathbb{Z})" />
                <p>を <InlineMath math="f" /> の複素フーリエ係数といい、</p>
                <BlockMath math="\begin{aligned} a_n &= \frac{1}{L}\int_{-L}^{L}f(x)\cos\frac{n\pi x}{L}\,dx, \\ b_n &= \frac{1}{L}\int_{-L}^{L}f(x)\sin\frac{n\pi x}{L}\,dx \end{aligned}" />
                <p>を実フーリエ係数という。フーリエ級数は次の形である。</p>
                <BlockMath math="\begin{aligned} f(x) &\sim \sum_{n\in\mathbb{Z}}c_n e^{in\pi x/L} \\ &= \frac{a_0}{2} + \sum_{n=1}^\infty\left(a_n\cos\frac{n\pi x}{L} + b_n\sin\frac{n\pi x}{L}\right) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.1-1 (周期 2 の <InlineMath math="x^2" /> の展開)</span>}>
                <p><InlineMath math="f(x) = x^2" />（<InlineMath math="-1 \le x \le 1" />）を周期 2 で延長する（<InlineMath math="L = 1" />）。偶関数なので <InlineMath math="b_n = 0" /> であり、<InlineMath math="\displaystyle a_0 = \int_{-1}^{1}x^2\,dx = \frac{2}{3}" /> である。<InlineMath math="n \ge 1" /> では <InlineMath math="t = \pi x" /> と置換し、Example 1.2-6 の計算 <InlineMath math="\displaystyle \int_0^\pi t^2\cos nt\,dt = 2\pi(-1)^n/n^2" /> を使うと</p>
                <BlockMath math="\begin{aligned} a_n &= 2\int_0^1 x^2\cos n\pi x\,dx \\ &= \frac{2}{\pi^3}\int_0^{\pi}t^2\cos nt\,dt = \frac{4(-1)^n}{\pi^2n^2} \end{aligned}" />
                <p>となる。よって次の対応が得られる。</p>
                <BlockMath math="x^2 \sim \frac{1}{3} + \frac{4}{\pi^2}\sum_{n=1}^\infty\frac{(-1)^n}{n^2}\cos n\pi x" />
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.1-1 の計算で見たように、変数変換 <InlineMath math="t = \pi x/L" /> によって周期 <InlineMath math="2\pi" /> の場合の計算に帰着できます。これを一般的に述べます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 2.1-1 (周期 <InlineMath math="2\pi" /> への帰着)</span>}>
                <p><InlineMath math="f" /> を周期 <InlineMath math="2L" /> の関数とし、<InlineMath math="g(t) = f(Lt/\pi)" /> とおく。</p>
                <p>(1) <InlineMath math="g" /> は周期 <InlineMath math="2\pi" /> を持ち、<InlineMath math="g" /> の係数（Definition 1.1-1）は <InlineMath math="f" /> の係数（Definition 2.1-1）と一致する。部分和について <InlineMath math="S_N f(x) = S_N g(\pi x/L)" /> である。</p>
                <p>(2) <InlineMath math="f" /> が区分的 <InlineMath math="C^1" /> 級ならば、すべての <InlineMath math="x" /> で <InlineMath math="S_N f(x) \to (f(x+0) + f(x-0))/2" /> である。</p>
                <p>(3) <InlineMath math="\displaystyle \int_{-L}^{L}|f|^2 < \infty" /> ならば、次のパーセバルの等式が成り立ち、<InlineMath math="\displaystyle \int_{-L}^{L}|f - S_N f|^2 \to 0" /> である。</p>
                <BlockMath math="\frac{1}{2L}\int_{-L}^{L}|f(x)|^2\,dx = \sum_{n\in\mathbb{Z}}|c_n|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="g(t + 2\pi) = f(Lt/\pi + 2L) = g(t)" /> である。<InlineMath math="x = Lt/\pi" /> と置換すると <InlineMath math="dx = (L/\pi)\,dt" /> なので</p>
                <BlockMath math="\begin{aligned} &\frac{1}{2L}\int_{-L}^{L}f(x)e^{-in\pi x/L}\,dx \\ &= \frac{1}{2L}\cdot\frac{L}{\pi}\int_{-\pi}^{\pi}g(t)e^{-int}\,dt \\ &= \frac{1}{2\pi}\int_{-\pi}^{\pi}g(t)e^{-int}\,dt \end{aligned}" />
                <p>となり、係数が一致する。部分和は係数と <InlineMath math="e^{in\pi x/L} = e^{int}" />（<InlineMath math="t = \pi x/L" />）で作られるので、<InlineMath math="S_N f(x) = S_N g(\pi x/L)" /> である。</p>
                <p>(2) <InlineMath math="f" /> が区分的 <InlineMath math="C^1" /> 級なら <InlineMath math="g" /> もそうであり、<InlineMath math="g(t \pm 0) = f(x \pm 0)" /> である。(1) とディリクレの定理（Theorem 1.2-1）から従う。</p>
                <p>(3) 同じ置換で <InlineMath math="\displaystyle \frac{1}{2L}\int_{-L}^{L}|f|^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi}|g|^2" />、<InlineMath math="\displaystyle \int_{-L}^{L}|f - S_N f|^2 = \frac{L}{\pi}\int_{-\pi}^{\pi}|g - S_N g|^2" /> である。Theorem 1.3-1 と Theorem 1.3-2 を <InlineMath math="g" /> に適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                周期を変えても、代入によって級数の和を求める手法はそのまま使えます。
            </p>

            <ContentBox type="example" title={<span>Example 2.1-2 (<InlineMath math="|x|" /> の展開とバーゼル問題)</span>}>
                <p><InlineMath math="f(x) = |x|" />（<InlineMath math="-L \le x \le L" />）を周期 <InlineMath math="2L" /> で延長する。偶関数なので <InlineMath math="b_n = 0" />、<InlineMath math="\displaystyle a_0 = \frac{1}{L}\int_{-L}^{L}|x|\,dx = L" /> である。<InlineMath math="n \ge 1" /> では部分積分により</p>
                <BlockMath math="a_n = \frac{2}{L}\int_0^{L}x\cos\frac{n\pi x}{L}\,dx = \frac{2L}{\pi^2n^2}\big((-1)^n - 1\big)" />
                <p>であり、奇数 <InlineMath math="n" /> で <InlineMath math="-4L/(\pi^2n^2)" />、偶数で 0 である。<InlineMath math="f" /> は連続で区分的 <InlineMath math="C^1" /> 級なので、Proposition 2.1-1 (2) より <InlineMath math="x = 0" /> で</p>
                <BlockMath math="0 = \frac{L}{2} - \frac{4L}{\pi^2}\sum_{n\ \text{odd}}\frac{1}{n^2}" />
                <p>となり、<InlineMath math="\displaystyle \sum_{n\ \text{odd}}1/n^2 = \pi^2/8" /> を得る（<InlineMath math="L" /> によらない）。<InlineMath math="\displaystyle S = \sum_{n=1}^\infty 1/n^2" /> とおくと、偶数項の和は <InlineMath math="S/4" /> なので <InlineMath math="S = \pi^2/8 + S/4" /> であり、<InlineMath math="S = \pi^2/6" /> が再び得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">区間上の関数と周期延長</h2>

            <p className="leading-relaxed">
                応用では、関数は有限区間の上でしか与えられないことが多くあります。そのような関数にフーリエ級数を使うには、まず周期関数に延ばします。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (周期延長)">
                <p><InlineMath math="f" /> を区間 <InlineMath math="[-L, L)" /> 上の関数とする。各 <InlineMath math="x \in \mathbb{R}" /> に対して <InlineMath math="x - 2kL \in [-L, L)" /> となる整数 <InlineMath math="k" /> がただ1つあるので、</p>
                <BlockMath math="\tilde{f}(x) = f(x - 2kL)" />
                <p>と定める。<InlineMath math="\tilde{f}" /> を <InlineMath math="f" /> の<b>周期延長（periodic extension）</b>という。<InlineMath math="\tilde{f}" /> は周期 <InlineMath math="2L" /> を持ち、<InlineMath math="[-L, L)" /> 上で <InlineMath math="f" /> に一致する。以下、<InlineMath math="f" /> のフーリエ級数といえば <InlineMath math="\tilde{f}" /> のフーリエ級数を指す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (のこぎり波)">
                <p><InlineMath math="f(x) = x" />（<InlineMath math="-L \le x < L" />）の周期延長は、傾き 1 で上昇し <InlineMath math="x = L, 3L, \ldots" /> で <InlineMath math="L" /> から <InlineMath math="-L" /> へ跳ぶ「のこぎり波」である。<InlineMath math="g(t) = f(Lt/\pi) = (L/\pi)t" /> なので、Proposition 2.1-1 (1) と Example 1.1-6 から</p>
                <BlockMath math="b_n = \frac{L}{\pi}\cdot\frac{2(-1)^{n+1}}{n}, \qquad a_n = 0" />
                <p>である。跳びの点 <InlineMath math="x = L" /> では、部分和は左右極限の平均 <InlineMath math="(L + (-L))/2 = 0" /> に収束する（実際、すべての項 <InlineMath math="\sin n\pi" /> が 0 である）。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>のこぎり波。<InlineMath math="f(x)=x" />（<InlineMath math="-L\le x<L" />）の周期延長は、<InlineMath math="x=L,3L,\ldots" /> で跳ぶ。</>}>
                <Fig2_1_1 />
            </Figure>

            <p className="leading-relaxed"></p>

            <ContentBox type="example" title={<span>Example 2.1-4 (<InlineMath math="e^x" /> の展開と係数の減衰)</span>}>
                <p><InlineMath math="f(x) = e^x" />（<InlineMath math="-\pi \le x < \pi" />）を周期 <InlineMath math="2\pi" /> で延長する。<InlineMath math="e^{\pm in\pi} = (-1)^n" /> より</p>
                <BlockMath math="\begin{aligned} c_n &= \frac{1}{2\pi}\int_{-\pi}^{\pi}e^{(1-in)x}\,dx \\ &= \frac{1}{2\pi}\cdot\frac{(-1)^n(e^{\pi} - e^{-\pi})}{1 - in} \\ &= \frac{(-1)^n\sinh\pi}{\pi(1 - in)} \end{aligned}" />
                <p>である。<InlineMath math="|c_n| = \frac{\sinh\pi}{\pi\sqrt{1 + n^2}}" /> は <InlineMath math="1/|n|" /> 程度でしか減衰しない。<InlineMath math="e^x" /> 自体は滑らかでも、周期延長が <InlineMath math="x = \pi" /> で跳ぶからである。</p>
                <p><InlineMath math="x = \pi" /> では、ディリクレの定理より部分和は <InlineMath math="(e^{\pi} + e^{-\pi})/2 = \cosh\pi" /> に収束する。<InlineMath math="c_ne^{in\pi} = \frac{\sinh\pi}{\pi}\cdot\frac{1 + in}{1 + n^2}" /> であり、対称な部分和では虚部が打ち消し合うので</p>
                <BlockMath math="\cosh\pi = \frac{\sinh\pi}{\pi}\sum_{n\in\mathbb{Z}}\frac{1}{1 + n^2}" />
                <p>となる。よって <InlineMath math="\displaystyle \sum_{n\in\mathbb{Z}}\frac{1}{1 + n^2} = \pi\coth\pi \approx 3.153" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.1-4 が示すように、周期延長の仕方は係数の性質に大きく影響します。
            </p>

            <ContentBox type="remark" title="周期延長の連続性と係数の減衰">
                <p>区間上の関数 <InlineMath math="f" /> がどれほど滑らかでも、<InlineMath math="\displaystyle f(-L) \neq \lim_{x\to L-0}f(x)" /> なら周期延長には跳びが生じ、係数は <InlineMath math="1/|n|" /> 程度でしか減衰せず、ギブス現象（§1.4）も現れます。端点の値がそろっていれば延長は連続になり、係数の減衰が速くなります（§2.3）。区間 <InlineMath math="[0, L]" /> 上の境界値問題では、延長の仕方を問題の境界条件に合わせて選ぶことができ、それが次節の正弦展開と余弦展開です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「一般周期2Lのフーリエ級数」を学びました。大切な点を次に整理します。続く §2.2 では「フーリエ正弦展開とフーリエ余弦展開」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>周期 <InlineMath math="2L" /> の関数は基底 <InlineMath math="e^{in\pi x/L}" /> で展開し、係数は <InlineMath math="\displaystyle c_n = \frac{1}{2L}\int_{-L}^{L}f(x)e^{-in\pi x/L}dx" /> で与えられる。</li>
                    <li>変数変換 <InlineMath math="t = \pi x/L" /> により周期 <InlineMath math="2\pi" /> の場合に帰着し、ディリクレの定理やパーセバルの等式がそのまま成り立つ。</li>
                    <li>区間上の関数は周期延長してから展開する。延長に跳びがあると係数の減衰は遅い。</li>
                    <li>代入によって <InlineMath math="\sum 1/n^2 = \pi^2/6" /> や <InlineMath math="\sum 1/(1+n^2) = \pi\coth\pi" /> などの和が求まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
