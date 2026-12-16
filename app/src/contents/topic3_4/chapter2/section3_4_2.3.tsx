import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FourierSeriesCalculus() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                フーリエ級数を項ごとに積分したり微分したりしてよいのはどのようなときかを調べます。積分は級数の収束をよくする操作なので、ほとんど無条件に許されます。微分は収束を悪くする操作なので、関数の連続性が必要です。後半では、関数の滑らかさとフーリエ係数の減衰の速さが互いに対応していることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">項別積分と項別微分</h2>

            <p className="leading-relaxed">
                以下では周期 <InlineMath math="2\pi" /> の関数を扱います（§2.1 により一般の周期でも同様です）。積分は <InlineMath math="L^2" /> 収束と相性がよく、各点収束を仮定しなくても項別積分ができます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (項別積分)">
                <p><InlineMath math="f \in L^2(\mathbb{T})" /> ならば、任意の <InlineMath math="a, b \in [-\pi, \pi]" /> に対して</p>
                <BlockMath math="\int_a^b f(x)\,dx = \lim_{N\to\infty}\int_a^b S_N f(x)\,dx" />
                <p>が成り立ち、この収束は <InlineMath math="a, b" /> について一様である。右辺を具体的に書くと次のようになる。</p>
                <BlockMath math="c_0(b - a) + \lim_{N\to\infty}\sum_{0 < |n| \le N}c_n\frac{e^{inb} - e^{ina}}{in}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>コーシー＝シュワルツの不等式から、<InlineMath math="g \in L^2(\mathbb{T})" /> に対して</p>
                <BlockMath math="\int_{-\pi}^{\pi}|g|\,dx \le \sqrt{2\pi}\left(\int_{-\pi}^{\pi}|g|^2\,dx\right)^{1/2} = 2\pi\|g\|_2" />
                <p>である（<InlineMath math="\|g\|_2" /> は Definition 1.3-1 の正規化したノルム）。<InlineMath math="g = f - S_N f" /> に適用すると</p>
                <BlockMath math="\left|\int_a^b f - \int_a^b S_N f\right| \le \int_{-\pi}^{\pi}|f - S_N f| \le 2\pi\|f - S_N f\|_2" />
                <p>であり、右辺は <InlineMath math="a, b" /> によらず、Theorem 1.3-1 より <InlineMath math="N \to \infty" /> で 0 に収束する。具体形は <InlineMath math="\displaystyle \int_a^b e^{inx}\,dx = (e^{inb} - e^{ina})/(in)" />（<InlineMath math="n \neq 0" />）から得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                項別積分で、既知の展開から新しい展開を作ることができます。
            </p>

            <ContentBox type="example" title={<span>Example 2.3-1 (<InlineMath math="x" /> の展開の項別積分)</span>}>
                <p><InlineMath math="\displaystyle x = \sum_{n\ge 1}b_n\sin nx" />、<InlineMath math="b_n = 2(-1)^{n+1}/n" />（Example 1.1-6）を <InlineMath math="0" /> から <InlineMath math="x" />（<InlineMath math="|x| \le \pi" />）まで項別積分すると、Theorem 2.3-1 より</p>
                <BlockMath math="\begin{aligned} \frac{x^2}{2} &= \sum_{n=1}^\infty b_n\frac{1 - \cos nx}{n} \\ &= \sum_{n=1}^\infty\frac{2(-1)^{n+1}}{n^2}(1 - \cos nx) \end{aligned}" />
                <p>となる。右辺は絶対収束するので2つの級数に分けられ、<InlineMath math="x^2/2 = C - 2\sum(-1)^{n+1}\cos(nx)/n^2" />（<InlineMath math="C = 2\sum(-1)^{n+1}/n^2" />）となる。積分定数 <InlineMath math="C" /> を決めるため、両辺を <InlineMath math="[-\pi, \pi]" /> 上で平均する。余弦の級数は一様収束するので項別に平均でき、各項の平均は 0 である。左辺の平均は <InlineMath math="\displaystyle \frac{1}{2\pi}\int_{-\pi}^{\pi}\frac{x^2}{2}dx = \frac{\pi^2}{6}" /> なので <InlineMath math="C = \pi^2/6" /> である。よって</p>
                <BlockMath math="\frac{x^2}{2} = \frac{\pi^2}{6} + 2\sum_{n=1}^\infty\frac{(-1)^n}{n^2}\cos nx" />
                <p>であり、Example 1.2-6 の展開の半分に一致する。副産物として <InlineMath math="1 - \frac{1}{2^2} + \frac{1}{3^2} - \cdots = \frac{\pi^2}{12}" /> も得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に微分を考えます。係数の公式 <InlineMath math="c_n(f') = in\,c_n(f)" /> はすでに Proposition 1.1-3 (3) で示しました。ここでは、この公式から級数そのものの収束がよくなることを導きます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (項別微分と絶対収束)">
                <p><InlineMath math="f" /> を周期 <InlineMath math="2\pi" /> の連続関数で、区分的 <InlineMath math="C^1" /> 級とする。</p>
                <p>(1) <InlineMath math="f'" /> のフーリエ係数は <InlineMath math="c_n(f') = in\,c_n(f)" /> であり、<InlineMath math="f'" /> のフーリエ級数は <InlineMath math="f" /> のフーリエ級数を項別微分したものである。</p>
                <p>(2) <InlineMath math="\displaystyle \sum_{n\in\mathbb{Z}}|c_n(f)| < \infty" /> であり、<InlineMath math="S_N f" /> は <InlineMath math="f" /> に一様収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は Proposition 1.1-3 (3) である。</p>
                <p>(2) <InlineMath math="f'" /> は分点を除いて連続で片側極限を持つので有界であり、<InlineMath math="L^2(\mathbb{T})" /> に属する。(1) とコーシー＝シュワルツの不等式、ベッセルの不等式（Proposition 1.3-1 (3)）から</p>
                <BlockMath math="\begin{aligned} \sum_{n\neq 0}|c_n(f)| &= \sum_{n\neq 0}\frac{|c_n(f')|}{|n|} \\ &\le \Big(\sum_{n\neq 0}|c_n(f')|^2\Big)^{1/2}\Big(\sum_{n\neq 0}\frac{1}{n^2}\Big)^{1/2} \\ &\le \|f'\|_2\cdot\frac{\pi}{\sqrt{3}} < \infty \end{aligned}" />
                <p>である。よって M 判定法から <InlineMath math="S_N f" /> はある連続関数 <InlineMath math="g" /> に一様収束する。一様収束なので積分と極限を交換でき、<InlineMath math="\displaystyle c_m(g) = \lim_N c_m(S_N f) = c_m(f)" /> である。<InlineMath math="f - g" /> は係数がすべて 0 の連続関数なので、Corollary 1.4-1 (1) より <InlineMath math="f = g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                係数の関係を、すでに計算した2つの展開で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 2.3-2 (<InlineMath math="|x|" /> と <InlineMath math="\mathrm{sgn}\,x" />)</span>}>
                <p><InlineMath math="f(x) = |x|" /> の周期延長は連続で区分的 <InlineMath math="C^1" /> 級であり、<InlineMath math="f' = \mathrm{sgn}\,x" />（<InlineMath math="x \neq 0, \pm\pi" />）である。Example 1.4-5 より奇数 <InlineMath math="n" /> で <InlineMath math="c_n(f) = a_{|n|}/2 = -2/(\pi n^2)" /> なので</p>
                <BlockMath math="in\,c_n(f) = -\frac{2i}{\pi n}" />
                <p>である。一方、矩形波の係数（Example 1.1-5）は奇数 <InlineMath math="n > 0" /> で <InlineMath math="c_n = -ib_n/2 = -2i/(\pi n)" />、<InlineMath math="c_{-n} = \overline{c_n} = 2i/(\pi n)" /> であり、どちらも <InlineMath math="-2i/(\pi n)" /> の形に書ける。偶数 <InlineMath math="n" /> ではどちらも 0 である。よって Theorem 2.3-2 (1) が成り立っている。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (連続性が必要な例)">
                <p>矩形波 <InlineMath math="f = \mathrm{sgn}\,x" /> は区分的 <InlineMath math="C^1" /> 級だが連続でない。<InlineMath math="f' = 0" />（<InlineMath math="x \neq 0, \pm\pi" />）なので <InlineMath math="c_n(f') = 0" /> だが、奇数 <InlineMath math="n" /> で <InlineMath math="in\,c_n(f) = 2/\pi \neq 0" /> である。Proposition 1.1-3 (3) の証明で境界項が打ち消し合わず、跳びの分だけ残るためである。実際、級数 <InlineMath math="\displaystyle \frac{4}{\pi}\sum_{n\ \text{odd}}\sin nx/n" /> を項別微分した <InlineMath math="\displaystyle \frac{4}{\pi}\sum_{n\ \text{odd}}\cos nx" /> はどの点でも収束しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">滑らかさと係数の減衰</h2>

            <p className="leading-relaxed">
                Theorem 2.3-2 を繰り返し使うと、微分できる回数が多いほど係数が速く減衰することがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-3 (係数の減衰)">
                <p>(1) <InlineMath math="k \ge 1" /> とする。<InlineMath math="f" /> が周期 <InlineMath math="2\pi" /> の <InlineMath math="C^{k-1}" /> 級関数で、<InlineMath math="f^{(k-1)}" /> が区分的 <InlineMath math="C^1" /> 級ならば、<InlineMath math="|n| \to \infty" /> で <InlineMath math="n^kc_n(f) \to 0" /> であり、さらに <InlineMath math="\displaystyle \sum_n n^{2k}|c_n(f)|^2 < \infty" /> である。</p>
                <p>(2) <InlineMath math="f" /> が周期 <InlineMath math="2\pi" /> の <InlineMath math="C^\infty" /> 級関数ならば、すべての <InlineMath math="k" /> について <InlineMath math="n^kc_n(f) \to 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="j = 1, \ldots, k" /> について、<InlineMath math="f^{(j-1)}" /> は連続な周期関数で区分的 <InlineMath math="C^1" /> 級である（<InlineMath math="j < k" /> では <InlineMath math="C^1" /> 級）。Proposition 1.1-3 (3) を繰り返し適用すると</p>
                <BlockMath math="c_n(f^{(k)}) = (in)\,c_n(f^{(k-1)}) = \cdots = (in)^kc_n(f)" />
                <p>である。<InlineMath math="f^{(k)}" /> は有界で可積分なので、リーマン＝ルベーグの補題（Theorem 1.1-1）より <InlineMath math="|n|^k|c_n(f)| = |c_n(f^{(k)})| \to 0" /> である。また <InlineMath math="f^{(k)} \in L^2(\mathbb{T})" /> なので、ベッセルの不等式より <InlineMath math="\sum n^{2k}|c_n(f)|^2 = \sum|c_n(f^{(k)})|^2 < \infty" /> である。</p>
                <p>(2) <InlineMath math="C^\infty" /> 級の関数はすべての <InlineMath math="k" /> で (1) の仮定を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                これまでに計算した展開を、滑らかさの順に並べてみます。
            </p>

            <ContentBox type="example" title="Example 2.3-4 (滑らかさと減衰の比較)">
                <p>(1) 矩形波（不連続）：<InlineMath math="|b_n| = 4/(\pi n)" />（<InlineMath math="n" /> 奇数）であり、係数は <InlineMath math="1/n" /> 程度で減衰する。</p>
                <p>(2) <InlineMath math="|x|" />（連続で <InlineMath math="k = 1" /> の仮定を満たすが <InlineMath math="C^1" /> 級でない）：<InlineMath math="|a_n| = 4/(\pi n^2)" /> であり、<InlineMath math="1/n^2" /> 程度で減衰する。</p>
                <p>(3) <InlineMath math="x(\pi - x)" /> の奇関数延長（<InlineMath math="C^1" /> 級で、導関数 <InlineMath math="\pi - 2|x|" /> の延長が区分的 <InlineMath math="C^1" /> 級なので <InlineMath math="k = 2" /> の仮定を満たす）：<InlineMath math="b_n = 8/(\pi n^3)" /> であり、<InlineMath math="1/n^3" /> 程度で減衰する（Example 2.2-5）。</p>
                <p>いずれも Theorem 2.3-3 が保証する <InlineMath math="n^kc_n \to 0" /> を満たし、実際の減衰は <InlineMath math="1/n^{k+1}" /> 程度である。不連続点や角が残るたびに、高周波成分が多く残る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                逆に、係数が速く減衰すれば関数は滑らかです。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (減衰から滑らかさへ)">
                <p><InlineMath math="f \in L^2(\mathbb{T})" /> とし、整数 <InlineMath math="k \ge 0" /> について <InlineMath math="\displaystyle \sum_n|n|^k|c_n(f)| < \infty" /> とする。このとき、<InlineMath math="\displaystyle g(x) = \sum_n c_n(f)e^{inx}" /> は <InlineMath math="C^k" /> 級の周期関数で、ほとんど至るところ <InlineMath math="f = g" /> である。さらに <InlineMath math="j \le k" /> について <InlineMath math="\displaystyle g^{(j)}(x) = \sum_n(in)^jc_n(f)e^{inx}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="j = 0, 1, \ldots, k" /> について、級数 <InlineMath math="\displaystyle \sum_n(in)^jc_ne^{inx}" /> の各項は <InlineMath math="|n|^j|c_n| \le |n|^k|c_n|" />（<InlineMath math="n \neq 0" />）で抑えられるので、M 判定法によりすべて一様収束する。項別微分した級数が一様収束する関数項級数は項別微分でき、極限は微分可能である（微分積分学）。これを <InlineMath math="k" /> 回繰り返すと、<InlineMath math="g" /> は <InlineMath math="C^k" /> 級で導関数は主張の形になる。一様収束から <InlineMath math="c_m(g) = c_m(f)" /> であり、<InlineMath math="g" /> は連続なので <InlineMath math="L^2(\mathbb{T})" /> に属する。Corollary 1.3-1 (1) より、ほとんど至るところ <InlineMath math="f = g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                係数が指数的に減衰する例では、関数は無限回微分可能になります。
            </p>

            <ContentBox type="example" title="Example 2.3-5 (指数的に減衰する係数)">
                <p><InlineMath math="0 < r < 1" /> とし、<InlineMath math="c_n = r^{|n|}" /> とする。すべての <InlineMath math="k" /> で <InlineMath math="\sum|n|^kr^{|n|} < \infty" /> なので、Proposition 2.3-1 より級数の和は <InlineMath math="C^\infty" /> 級である。和は等比級数として計算できる。<InlineMath math="z = re^{ix}" /> とおくと</p>
                <BlockMath math="\begin{aligned} \sum_{n\in\mathbb{Z}}r^{|n|}e^{inx} &= \frac{1}{1 - z} + \frac{\bar{z}}{1 - \bar{z}} = \frac{1 - |z|^2}{|1 - z|^2} \\ &= \frac{1 - r^2}{1 - 2r\cos x + r^2} \end{aligned}" />
                <p>である。これは単位円板のポアソン核と呼ばれる関数であり、分母が 0 にならないので確かに <InlineMath math="C^\infty" /> 級である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.3-5 の関数は単に <InlineMath math="C^\infty" /> 級であるだけでなく、実解析的です。
            </p>

            <ContentBox type="remark" title="係数の減衰と関数の正則性">
                <p>Theorem 2.3-3 と Proposition 2.3-1 を合わせると、「<InlineMath math="C^\infty" /> 級であること」と「係数が任意の多項式より速く減衰すること」は同値です。さらに強く、係数がある <InlineMath math="0 < r < 1" /> について <InlineMath math="|c_n| \le Cr^{|n|}" /> と指数的に減衰することは、<InlineMath math="f" /> が実解析的である（ある帯領域 <InlineMath math="|\mathrm{Im}\,z| < \rho" /> 上の正則関数に延長できる）ことと同値であることが知られています。滑らかさの程度が、係数の減衰の速さとして段階的に読み取れるわけです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「フーリエ級数の微分と積分」の内容を、次にまとめます。続く §2.4 では「多次元フーリエ級数」に進みます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="L^2" /> 関数のフーリエ級数は、各点収束しなくても任意の区間で項別積分でき、収束は区間について一様である。</li>
                    <li>連続で区分的 <InlineMath math="C^1" /> 級の関数では <InlineMath math="c_n(f') = in\,c_n(f)" /> が成り立ち、級数は絶対収束して <InlineMath math="f" /> に一様収束する。連続性を外すと項別微分は成り立たない。</li>
                    <li><InlineMath math="k" /> 回微分できる関数の係数は <InlineMath math="n^kc_n \to 0" /> を満たし、逆に <InlineMath math="\sum|n|^k|c_n| < \infty" /> なら関数は <InlineMath math="C^k" /> 級である。</li>
                    <li>係数の減衰の速さは関数の滑らかさを表し、指数的な減衰は実解析性に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
