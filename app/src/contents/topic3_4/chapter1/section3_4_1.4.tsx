import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1, Fig1_4_2 } from '../figures/Figures';

export default function GibbsPhenomenonAndFejerSummation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                不連続点を持つ関数では、ディリクレの定理により部分和は各点で収束しますが、収束は一様ではありません。不連続点のすぐ近くで部分和が関数の値を一定の割合で超えてしまい、その超過が <InlineMath math="N" /> を大きくしても消えないからです（ギブス現象）。この節の後半では、部分和の算術平均を取るフェイェール総和法を導入し、連続関数に対しては一様収束が回復することを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ギブス現象</h2>

            <p className="leading-relaxed">
                矩形波 <InlineMath math="f" />（Example 1.1-5）の部分和を、不連続点 <InlineMath math="x = 0" /> の右側で調べます。偶数次の係数は 0 なので、<InlineMath math="N = 2m - 1" /> とすれば
            </p>

            <BlockMath math="S_{2m-1}f(x) = \frac{4}{\pi}\sum_{j=1}^{m}\frac{\sin((2j-1)x)}{2j-1}" />

            <p className="leading-relaxed">
                です（<InlineMath math="S_{2m}f = S_{2m-1}f" /> です）。<InlineMath math="0 < x < \pi" /> では <InlineMath math="f(x) = 1" /> です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ギブス現象)">
                <p>矩形波 <InlineMath math="f" /> と <InlineMath math="x_m = \pi/(2m)" /> に対して</p>
                <BlockMath math="\lim_{m\to\infty}S_{2m-1}f(x_m) = \frac{2}{\pi}\int_0^{\pi}\frac{\sin t}{t}\,dt \approx 1.1790" />
                <p>が成り立つ。したがって</p>
                <BlockMath math="\liminf_{N\to\infty}\,\sup_{0 < x < \pi}\big(S_N f(x) - f(x)\big) \ge 0.179" />
                <p>であり、<InlineMath math="S_N f" /> は <InlineMath math="(0, \pi)" /> 上で <InlineMath math="f" /> に一様収束しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t_j = (2j-1)\pi/(2m)" />（<InlineMath math="j = 1, \ldots, m" />）とおき、<InlineMath math="\Delta = \pi/m" /> とする。<InlineMath math="t_j" /> は <InlineMath math="[0, \pi]" /> を <InlineMath math="m" /> 等分した各小区間の中点である。<InlineMath math="2j - 1 = 2m t_j/\pi" /> なので</p>
                <BlockMath math="\begin{aligned} S_{2m-1}f(x_m) &= \frac{4}{\pi}\sum_{j=1}^{m}\frac{\sin t_j}{2m t_j/\pi} \\ &= \frac{2}{\pi}\sum_{j=1}^{m}\frac{\sin t_j}{t_j}\,\Delta \end{aligned}" />
                <p>となる。<InlineMath math="\varphi(t) = \sin t/t" />（<InlineMath math="\varphi(0) = 1" />）は <InlineMath math="[0, \pi]" /> 上で連続なので、右辺の和は <InlineMath math="\varphi" /> の中点リーマン和であり、<InlineMath math="m \to \infty" /> で <InlineMath math="\displaystyle \int_0^\pi\varphi(t)\,dt" /> に収束する。</p>
                <p>後半について、<InlineMath math="N = 2m - 1" /> または <InlineMath math="2m" /> のとき <InlineMath math="x_m \in (0, \pi)" /> なので</p>
                <BlockMath math="\sup_{0 < x < \pi}\big(S_N f(x) - 1\big) \ge S_{2m-1}f(x_m) - 1" />
                <p>であり、右辺は <InlineMath math="1.1790 - 1 > 0.179" /> に収束する。一様収束するなら左辺は 0 に収束するはずなので、一様収束しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                数値で極限への近づき方を見ておきます。
            </p>

            <ContentBox type="example" title="Example 1.4-1 (オーバーシュートの数値)">
                <p><InlineMath math="S_{2m-1}f(\pi/(2m))" /> を計算すると次のようになる。</p>
                <p>(1) <InlineMath math="m = 1" />：<InlineMath math="\frac{4}{\pi}\sin\frac{\pi}{2} \approx 1.2732" /></p>
                <p>(2) <InlineMath math="m = 2" />：<InlineMath math="\frac{4}{\pi}\left(\sin\frac{\pi}{4} + \frac{1}{3}\sin\frac{3\pi}{4}\right) = \frac{4}{\pi}\cdot\frac{4}{3}\cdot\frac{\sqrt{2}}{2} \approx 1.2004" /></p>
                <p>(3) <InlineMath math="m = 5" />：約 <InlineMath math="1.1823" />、<InlineMath math="m = 10" />：約 <InlineMath math="1.1798" /></p>
                <p>極限は <InlineMath math="\displaystyle \frac{2}{\pi}\int_0^\pi\frac{\sin t}{t}\,dt = \frac{2}{\pi}\cdot 1.85194 \approx 1.1790" /> である。跳びの大きさは <InlineMath math="1 - (-1) = 2" /> なので、超過量 <InlineMath math="0.179" /> は跳びの約 <InlineMath math="8.95\%" /> にあたる。超過が起きる点 <InlineMath math="x_m = \pi/(2m)" /> は不連続点に近づいていくが、超過の高さは減らない。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>ギブス現象。矩形波の部分和 <InlineMath math="S_{19}f" />（<InlineMath math="m=10" />）は、跳びの近く <InlineMath math="x=\pi/20" /> で約 <InlineMath math="1.1798" /> まで超過する。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">
                ギブス現象は、収束の仕方について次のことを教えています。
            </p>

            <ContentBox type="remark" title="ギブス現象の意味">
                <p>各点 <InlineMath math="x \in (0, \pi)" /> を固定すれば、ディリクレの定理により <InlineMath math="S_N f(x) \to 1" /> です。しかし、超過の山は <InlineMath math="1/N" /> 程度の幅に縮みながら不連続点へ寄っていくので、どの固定点もいずれ山の外に出る一方、山の高さ自体は残ります。これが「各点収束するが一様収束しない」ことの具体的な姿です。同じ現象は、跳びを持つ一般の区分的 <InlineMath math="C^1" /> 級関数でも起こり、超過は跳びの約 <InlineMath math="9\%" /> になります。信号処理では、急峻な信号を有限個の周波数成分で表したときに現れるリンギング（波打ち）として知られています。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フェイェール総和法</h2>

            <p className="leading-relaxed">
                部分和の列が振動するときは、その算術平均を取ると振動がならされて収束しやすくなります。この操作をフーリエ級数に適用します。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (チェザロ平均とフェイェール核)">
                <p><InlineMath math="f \in L^1(\mathbb{T})" /> と <InlineMath math="N \ge 1" /> に対して</p>
                <BlockMath math="\sigma_N f(x) = \frac{1}{N}\sum_{k=0}^{N-1}S_k f(x)" />
                <p>を <InlineMath math="f" /> のフーリエ級数の<b>チェザロ平均（Cesàro mean）</b>という。また</p>
                <BlockMath math="F_N(t) = \frac{1}{N}\sum_{k=0}^{N-1}D_k(t)" />
                <p>を<b>フェイェール核（Fejér kernel）</b>という。Proposition 1.2-1 (3) より <InlineMath math="\displaystyle \sigma_N f(x) = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x - t)F_N(t)\,dt" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-2 (<InlineMath math="N = 2" /> のフェイェール核)</span>}>
                <p><InlineMath math="F_2(t) = \frac{1}{2}(D_0 + D_1) = \frac{1}{2}(1 + 1 + 2\cos t) = 1 + \cos t" /> である。これは <InlineMath math="2\cos^2(t/2) \ge 0" /> と書けるので非負である。対応するチェザロ平均は</p>
                <BlockMath math="\sigma_2 f(x) = c_0 + \frac{1}{2}\left(c_1e^{ix} + c_{-1}e^{-ix}\right)" />
                <p>であり、部分和 <InlineMath math="S_1 f" /> と比べて1次の項の重みが <InlineMath math="1/2" /> に減っている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ディリクレ核と違って、フェイェール核は常に非負です。これが一様収束の鍵になります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (フェイェール核の性質)">
                <p>(1) <InlineMath math="t \notin 2\pi\mathbb{Z}" /> に対して次が成り立つ。また <InlineMath math="F_N(0) = N" /> である。</p>
                <BlockMath math="F_N(t) = \frac{1}{N}\left(\frac{\sin(Nt/2)}{\sin(t/2)}\right)^2" />
                <p>(2) <InlineMath math="F_N \ge 0" /> であり、<InlineMath math="\displaystyle \frac{1}{2\pi}\int_{-\pi}^{\pi}F_N(t)\,dt = 1" /> である。</p>
                <p>(3) <InlineMath math="0 < \delta \le |t| \le \pi" /> ならば <InlineMath math="F_N(t) \le 1/(N\sin^2(\delta/2))" /> である。</p>
                <p>(4) <InlineMath math="\displaystyle \sigma_N f(x) = \sum_{|k| < N}\left(1 - \frac{|k|}{N}\right)c_k e^{ikx}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 1.2-1 (1) と積和公式 <InlineMath math="\sin\alpha\sin\beta = \frac{1}{2}(\cos(\alpha - \beta) - \cos(\alpha + \beta))" /> から</p>
                <BlockMath math="\begin{aligned} N\sin^2\tfrac{t}{2}\,F_N(t) &= \sum_{k=0}^{N-1}\sin\big((k + \tfrac{1}{2})t\big)\sin\tfrac{t}{2} \\ &= \frac{1}{2}\sum_{k=0}^{N-1}\big(\cos kt - \cos(k+1)t\big) \\ &= \frac{1 - \cos Nt}{2} = \sin^2\frac{Nt}{2} \end{aligned}" />
                <p>となる（望遠鏡和）。<InlineMath math="\displaystyle F_N(0) = \frac{1}{N}\sum_{k=0}^{N-1}(2k+1) = N" /> である。</p>
                <p>(2) 非負性は (1) から明らかである（<InlineMath math="t \in 2\pi\mathbb{Z}" /> では <InlineMath math="N" />）。平均値は各 <InlineMath math="D_k" /> の平均値 1（Proposition 1.2-1 (2)）の平均なので 1 である。</p>
                <p>(3) <InlineMath math="\delta \le |t| \le \pi" /> では <InlineMath math="\sin^2(t/2) \ge \sin^2(\delta/2)" /> であり、分子は 1 以下である。</p>
                <p>(4) <InlineMath math="S_k f" /> は <InlineMath math="|j| \le k" /> の項 <InlineMath math="c_j e^{ijx}" /> の和なので、<InlineMath math="\displaystyle \sum_{k=0}^{N-1}S_k f" /> における <InlineMath math="c_j e^{ijx}" /> の個数は <InlineMath math="|j| \le k \le N-1" /> を満たす <InlineMath math="k" /> の個数 <InlineMath math="N - |j|" />（<InlineMath math="|j| < N" />）である。<InlineMath math="N" /> で割ればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定義の和と閉じた形が一致することを、<InlineMath math="N = 3" /> で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 1.4-3 (<InlineMath math="N = 3" /> のフェイェール核の値)</span>}>
                <p>定義から</p>
                <BlockMath math="F_3(t) = \frac{1}{3}(D_0 + D_1 + D_2) = \frac{3 + 4\cos t + 2\cos 2t}{3}" />
                <p>である。<InlineMath math="t = 0" /> では <InlineMath math="9/3 = 3" />、<InlineMath math="t = \pi" /> では <InlineMath math="(3 - 4 + 2)/3 = 1/3" /> である。閉じた形では <InlineMath math="F_3(\pi) = \frac{1}{3}\left(\frac{\sin(3\pi/2)}{\sin(\pi/2)}\right)^2 = \frac{1}{3}" /> となり一致する。<InlineMath math="D_2(\pi) = 1 - 2 + 2 = 1" />、<InlineMath math="D_1(\pi) = -1" /> と符号が入れ替わるディリクレ核に対し、その平均は正の値にならされている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                核が非負で、平均値が 1 で、原点から離れたところで小さくなるという3つの性質から、次の定理が従います。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (フェイェールの定理)">
                <p><InlineMath math="f" /> が周期 <InlineMath math="2\pi" /> の連続関数ならば、<InlineMath math="\sigma_N f" /> は <InlineMath math="N \to \infty" /> で <InlineMath math="f" /> に一様収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.4-1 (2) より <InlineMath math="f(x) = \frac{1}{2\pi}\int f(x)F_N(t)\,dt" /> なので、<InlineMath math="F_N \ge 0" /> を使って</p>
                <BlockMath math="\begin{aligned} &|\sigma_N f(x) - f(x)| \\ &\le \frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x - t) - f(x)|\,F_N(t)\,dt \end{aligned}" />
                <p>である。<InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="f" /> は一様連続なので、<InlineMath math="|t| < \delta" /> ならすべての <InlineMath math="x" /> で <InlineMath math="|f(x - t) - f(x)| < \varepsilon" /> となる <InlineMath math="\delta \in (0, \pi)" /> がある。<InlineMath math="|t| < \delta" /> の部分の積分は、核の平均値が 1 なので <InlineMath math="\varepsilon" /> 以下である。<InlineMath math="\delta \le |t| \le \pi" /> の部分は、<InlineMath math="M = \sup|f|" /> とすると Proposition 1.4-1 (3) より</p>
                <BlockMath math="\frac{1}{2\pi}\int_{\delta\le|t|\le\pi}2M\,F_N(t)\,dt \le \frac{2M}{N\sin^2(\delta/2)}" />
                <p>であり、<InlineMath math="x" /> によらず <InlineMath math="N \to \infty" /> で 0 に収束する。よって十分大きい <InlineMath math="N" /> ですべての <InlineMath math="x" /> について <InlineMath math="|\sigma_N f(x) - f(x)| < 2\varepsilon" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                核の非負性は、不連続な関数に対しても効果を持ちます。矩形波で部分和と比べます。
            </p>

            <ContentBox type="example" title="Example 1.4-4 (矩形波のチェザロ平均)">
                <p>矩形波 <InlineMath math="f" /> は <InlineMath math="|f| \le 1" /> を満たす。<InlineMath math="F_N \ge 0" /> と平均値 1 から</p>
                <BlockMath math="|\sigma_N f(x)| \le \frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x - t)|\,F_N(t)\,dt \le 1" />
                <p>がすべての <InlineMath math="x" /> と <InlineMath math="N" /> で成り立つ。部分和が <InlineMath math="1.179" /> 付近まで超過する（Theorem 1.4-1）のに対し、チェザロ平均は決して <InlineMath math="f" /> の値域 <InlineMath math="[-1, 1]" /> をはみ出さない。たとえば <InlineMath math="\sigma_2 f(x) = \frac{2}{\pi}\sin x" /> であり、最大値は <InlineMath math="2/\pi \approx 0.637" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.4-2" caption={<>矩形波のチェザロ平均。<InlineMath math="\sigma_2f(x)=(2/\pi)\sin x" /> は、値域 <InlineMath math="[-1,1]" /> をはみ出さない。</>}>
                <Fig1_4_2 />
            </Figure>

            <p className="leading-relaxed">
                フェイェールの定理から、連続関数はフーリエ係数で決まること、および部分和が収束するならその極限は正しい値であることが従います。
            </p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (連続関数の一意性と収束先の同定)">
                <p><InlineMath math="f" /> を周期 <InlineMath math="2\pi" /> の連続関数とする。</p>
                <p>(1) <InlineMath math="f" /> のフーリエ係数がすべて 0 ならば、<InlineMath math="f" /> は恒等的に 0 である。</p>
                <p>(2) ある点 <InlineMath math="x" /> で <InlineMath math="S_N f(x)" /> が収束するならば、その極限は <InlineMath math="f(x)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 1.4-1 (4) より <InlineMath math="\sigma_N f = 0" /> であり、Theorem 1.4-2 より <InlineMath math="f = \lim\sigma_N f = 0" /> である。</p>
                <p>(2) <InlineMath math="s_k = S_k f(x) \to s" /> とする。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="k \ge K" /> で <InlineMath math="|s_k - s| < \varepsilon" /> となる <InlineMath math="K" /> を取ると、<InlineMath math="N > K" /> で</p>
                <BlockMath math="\left|\frac{1}{N}\sum_{k=0}^{N-1}s_k - s\right| \le \frac{1}{N}\sum_{k=0}^{K-1}|s_k - s| + \varepsilon" />
                <p>であり、右辺第1項は <InlineMath math="N \to \infty" /> で 0 に収束する。よって <InlineMath math="\sigma_N f(x) \to s" /> である。一方 Theorem 1.4-2 より <InlineMath math="\sigma_N f(x) \to f(x)" /> なので <InlineMath math="s = f(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) を使うと、級数が収束することさえわかれば、その和を関数の値として読み取れます。
            </p>

            <ContentBox type="example" title="Example 1.4-5 (奇数の逆数の2乗和)">
                <p><InlineMath math="f(x) = |x|" />（<InlineMath math="-\pi \le x \le \pi" />）の周期延長は連続な偶関数である。<InlineMath math="a_0 = \pi" /> であり、<InlineMath math="n \ge 1" /> では部分積分により</p>
                <BlockMath math="a_n = \frac{2}{\pi}\int_0^{\pi}x\cos nx\,dx = \frac{2}{\pi}\cdot\frac{(-1)^n - 1}{n^2}" />
                <p>となる。奇数 <InlineMath math="n" /> で <InlineMath math="a_n = -4/(\pi n^2)" />、偶数で 0 である。<InlineMath math="\sum|a_n| < \infty" /> なので、<InlineMath math="x = 0" /> での部分和 <InlineMath math="\displaystyle \frac{\pi}{2} - \frac{4}{\pi}\sum_{n \le N,\ n\ \text{odd}}\frac{1}{n^2}" /> は収束する。Corollary 1.4-1 (2) よりその極限は <InlineMath math="f(0) = 0" /> なので</p>
                <BlockMath math="1 + \frac{1}{3^2} + \frac{1}{5^2} + \cdots = \frac{\pi^2}{8}" />
                <p>である。これは <InlineMath math="\sum 1/n^2 = \pi^2/6" /> から偶数項 <InlineMath math="\frac{1}{4}\cdot\frac{\pi^2}{6}" /> を引いた値と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ディリクレ核とフェイェール核の違いを振り返っておきます。
            </p>

            <ContentBox type="remark" title="非負の核の意義">
                <p>部分和はディリクレ核との積分であり、核が負の値を取るために、近似の値が関数の値域をはみ出したり（ギブス現象）、連続関数でも発散したりします。チェザロ平均は高い周波数の成分に <InlineMath math="1 - |k|/N" /> という減衰する重みを掛ける操作であり、その結果として核が非負になり、近似が安定します。Lemma 1.3-1 の証明で使った核も同じ性質を持っていました。信号処理で、急に打ち切る代わりに滑らかに減衰する窓関数を掛けてリンギングを抑えるのも、同じ考え方です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ギブス現象とフェイェール総和法」の内容を、次にまとめます。次の第2章では「フーリエ級数の発展」を学びます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>矩形波の部分和は不連続点の近くで極限 <InlineMath math="\displaystyle \frac{2}{\pi}\int_0^\pi\frac{\sin t}{t}dt \approx 1.179" /> まで超過し、跳びの約 9% の超過が消えない（ギブス現象）。</li>
                    <li>チェザロ平均 <InlineMath math="\sigma_N f" /> はフェイェール核 <InlineMath math="F_N(t) = \frac{1}{N}(\sin(Nt/2)/\sin(t/2))^2 \ge 0" /> との積分で表される。</li>
                    <li>周期的な連続関数では <InlineMath math="\sigma_N f" /> が <InlineMath math="f" /> に一様収束する（フェイェールの定理）。</li>
                    <li>連続関数はフーリエ係数で一意に決まり、部分和が収束すればその極限は関数の値に等しい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
