import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ParsevalEqualityAndL2Convergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                各点収束には関数の滑らかさが必要でした。この節では、2乗積分の意味での収束（<InlineMath math="L^2" /> 収束）を考えます。この枠組みではフーリエ級数は内積空間での直交展開そのものになり、2乗可積分な関数であれば必ず収束します。その結果として、係数の2乗和と関数の2乗積分が等しいというパーセバルの等式が得られます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベッセルの不等式と最良近似</h2>

            <p className="leading-relaxed">
                §1.1 の Remark「直交性の幾何学的な意味」で述べた内積を、関数空間の言葉で定式化します。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.3-1 (<InlineMath math="L^2(\mathbb{T})" /> と正規直交系)</span>}>
                <p>周期 <InlineMath math="2\pi" /> の可測関数で <InlineMath math="\displaystyle \int_{-\pi}^{\pi}|f|^2\,dx < \infty" /> となるものの全体（ほとんど至るところ等しい関数は同一視する）を <InlineMath math="L^2(\mathbb{T})" /> と書き、内積とノルムを</p>
                <BlockMath math="\langle f, g \rangle = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x)\overline{g(x)}\,dx, \qquad \|f\|_2 = \sqrt{\langle f, f \rangle}" />
                <p>で定める。関数族 <InlineMath math="\{e_n\}" /> が<b>正規直交系（orthonormal system）</b>であるとは <InlineMath math="\langle e_m, e_n \rangle = \delta_{mn}" /> となることをいい、さらにその有限一次結合全体が <InlineMath math="L^2(\mathbb{T})" /> で稠密であるとき<b>完全正規直交系（complete orthonormal system）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (正規直交系と完全性)">
                <p>(1) <InlineMath math="e_n(x) = e^{inx}" />（<InlineMath math="n \in \mathbb{Z}" />）は、Proposition 1.1-1 (1) より正規直交系である。<InlineMath math="f \in L^2(\mathbb{T})" /> の係数は <InlineMath math="c_n = \langle f, e_n \rangle" /> と書ける（<InlineMath math="L^2(\mathbb{T}) \subset L^1(\mathbb{T})" /> は、コーシー＝シュワルツの不等式 <InlineMath math="\frac{1}{2\pi}\int|f| \le \|f\|_2" /> による）。</p>
                <p>(2) 部分系 <InlineMath math="\{e^{2inx}\}_{n\in\mathbb{Z}}" /> も正規直交系だが、完全ではない。<InlineMath math="e^{ix}" /> はこの系のすべての元と直交するので、有限一次結合 <InlineMath math="P" /> に対して <InlineMath math="\|e^{ix} - P\|_2^2 = 1 + \|P\|_2^2 \ge 1" /> となり、<InlineMath math="e^{ix}" /> を近似できない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="|n| \le N" /> の <InlineMath math="e_n" /> の一次結合を <InlineMath math="N" /> 次以下の三角多項式と呼びます。部分和 <InlineMath math="S_N f" /> は、この有限次元部分空間への直交射影になっています。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (最良近似とベッセルの不等式)">
                <p><InlineMath math="f \in L^2(\mathbb{T})" /> とする。</p>
                <p>(1) <InlineMath math="N" /> 次以下の任意の三角多項式 <InlineMath math="P" /> に対して <InlineMath math="\|f - S_N f\|_2 \le \|f - P\|_2" /> である。</p>
                <p>(2) 次の誤差の公式が成り立つ。</p>
                <BlockMath math="\|f - S_N f\|_2^2 = \|f\|_2^2 - \sum_{|n|\le N}|c_n|^2" />
                <p>(3) ベッセルの不等式</p>
                <BlockMath math="\sum_{n\in\mathbb{Z}}|c_n|^2 \le \|f\|_2^2" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|m| \le N" /> に対して <InlineMath math="\displaystyle \langle S_N f, e_m \rangle = \sum_{|n|\le N}c_n\langle e_n, e_m \rangle = c_m" /> なので、<InlineMath math="\langle f - S_N f, e_m \rangle = 0" /> である。よって <InlineMath math="f - S_N f" /> は <InlineMath math="N" /> 次以下のすべての三角多項式と直交する。</p>
                <p>(1) <InlineMath math="P" /> を <InlineMath math="N" /> 次以下の三角多項式とすると、<InlineMath math="S_N f - P" /> も <InlineMath math="N" /> 次以下なので <InlineMath math="f - S_N f" /> と直交する。ピタゴラスの定理から</p>
                <BlockMath math="\begin{aligned} \|f - P\|_2^2 &= \|f - S_N f\|_2^2 + \|S_N f - P\|_2^2 \\ &\ge \|f - S_N f\|_2^2 \end{aligned}" />
                <p>である。</p>
                <p>(2) 上の式で <InlineMath math="P = 0" /> とすると <InlineMath math="\|f\|_2^2 = \|f - S_N f\|_2^2 + \|S_N f\|_2^2" /> であり、直交性から <InlineMath math="\displaystyle \|S_N f\|_2^2 = \sum_{|n|\le N}|c_n|^2" /> である。</p>
                <p>(3) (2) の左辺は非負なので、<InlineMath math="\displaystyle \sum_{|n|\le N}|c_n|^2 \le \|f\|_2^2" /> がすべての <InlineMath math="N" /> で成り立つ。<InlineMath math="N \to \infty" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                誤差の公式を使うと、最良近似の誤差が係数だけから計算できます。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (1次の最良近似の誤差)">
                <p><InlineMath math="f(x) = x" />（<InlineMath math="-\pi < x < \pi" />）では <InlineMath math="\displaystyle \|f\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi}x^2\,dx = \frac{\pi^2}{3}" /> である。Example 1.1-8 より <InlineMath math="|c_{\pm 1}| = 1" />、<InlineMath math="c_0 = 0" /> なので、</p>
                <BlockMath math="\|f - S_1 f\|_2^2 = \frac{\pi^2}{3} - 2 \approx 1.290" />
                <p>である。1次以下の三角多項式 <InlineMath math="\alpha + \beta\cos x + \gamma\sin x" /> の中で <InlineMath math="x" /> に最も近いのは <InlineMath math="S_1 f = 2\sin x" /> であり、他のどの選び方でも誤差はこれより大きい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^2" /> 収束とパーセバルの等式</h2>

            <p className="leading-relaxed">
                誤差の公式から、<InlineMath math="L^2" /> 収束はベッセルの不等式で等号が成り立つことと同値です。それを示すには、三角多項式で任意の関数を近似できること（完全性）が要ります。まず連続関数を一様に近似します。
            </p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (三角多項式による一様近似)">
                <p>周期 <InlineMath math="2\pi" /> の連続関数 <InlineMath math="f" /> と <InlineMath math="\varepsilon > 0" /> に対して、三角多項式 <InlineMath math="P" /> で <InlineMath math="\displaystyle \sup_x|f(x) - P(x)| < \varepsilon" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N \ge 1" /> に対して <InlineMath math="k_N(t) = \lambda_N\left(\frac{1 + \cos t}{2}\right)^N" /> とおき、定数 <InlineMath math="\lambda_N > 0" /> を <InlineMath math="\displaystyle \frac{1}{2\pi}\int_{-\pi}^{\pi}k_N = 1" /> となるように定める。<InlineMath math="\frac{1+\cos t}{2} = \frac{1}{4}(e^{it} + 2 + e^{-it})" /> は1次の三角多項式なので、<InlineMath math="k_N" /> は <InlineMath math="N" /> 次の三角多項式であり、<InlineMath math="k_N \ge 0" /> である。</p>
                <p>核の評価をする。<InlineMath math="0 \le \sin t \le 1" />（<InlineMath math="0 \le t \le \pi" />）と Example 1.3-3 の計算から</p>
                <BlockMath math="\begin{aligned} \frac{1}{\lambda_N} &= \frac{1}{\pi}\int_0^{\pi}\left(\frac{1 + \cos t}{2}\right)^N dt \\ &\ge \frac{1}{\pi}\int_0^{\pi}\left(\frac{1 + \cos t}{2}\right)^N\sin t\,dt = \frac{2}{\pi(N+1)} \end{aligned}" />
                <p>なので <InlineMath math="\lambda_N \le \pi(N+1)/2" /> である。<InlineMath math="0 < \delta < \pi" /> を固定し <InlineMath math="q = (1 + \cos\delta)/2 < 1" /> とおくと、<InlineMath math="\delta \le |t| \le \pi" /> で <InlineMath math="0 \le k_N(t) \le \frac{\pi(N+1)}{2}q^N" /> であり、右辺は <InlineMath math="N \to \infty" /> で 0 に収束する。</p>
                <p>次に <InlineMath math="\displaystyle P_N(x) = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x - t)k_N(t)\,dt" /> とおく。<InlineMath math="y = x - t" /> と置換すると <InlineMath math="P_N(x) = \frac{1}{2\pi}\int f(y)k_N(x - y)\,dy" /> であり、<InlineMath math="\displaystyle k_N(x - y) = \sum_{|k|\le N}\gamma_k e^{ikx}e^{-iky}" /> と展開できるので、<InlineMath math="P_N" /> は三角多項式である。<InlineMath math="k_N" /> の平均値が 1 であることから</p>
                <BlockMath math="\begin{aligned} &|P_N(x) - f(x)| \\ &\le \frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x - t) - f(x)|\,k_N(t)\,dt \end{aligned}" />
                <p>となる。<InlineMath math="f" /> は一様連続なので、<InlineMath math="|t| < \delta" /> ならすべての <InlineMath math="x" /> で <InlineMath math="|f(x - t) - f(x)| < \varepsilon/2" /> となる <InlineMath math="\delta" /> が取れる。この範囲の積分は <InlineMath math="\varepsilon/2" /> 以下である。残りの範囲では <InlineMath math="|f(x-t) - f(x)| \le 2\sup|f|" /> なので、積分は <InlineMath math="2\sup|f|\cdot\frac{\pi(N+1)}{2}q^N" /> 以下であり、<InlineMath math="N" /> が十分大きければ <InlineMath math="\varepsilon/2" /> 未満になる。よって <InlineMath math="P = P_N" /> が求めるものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明で使った正規化定数の下からの評価は、次の置換積分によるものです。
            </p>

            <ContentBox type="example" title="Example 1.3-3 (核の正規化定数の評価)">
                <p><InlineMath math="u = (1 + \cos t)/2" /> と置換すると <InlineMath math="du = -\frac{1}{2}\sin t\,dt" /> であり、<InlineMath math="t = 0" /> で <InlineMath math="u = 1" />、<InlineMath math="t = \pi" /> で <InlineMath math="u = 0" /> なので</p>
                <BlockMath math="\frac{1}{\pi}\int_0^{\pi}\left(\frac{1 + \cos t}{2}\right)^N\sin t\,dt = \frac{2}{\pi}\int_0^1 u^N\,du = \frac{2}{\pi(N+1)}" />
                <p>である。たとえば <InlineMath math="N = 1" /> では、直接計算 <InlineMath math="\displaystyle \frac{1}{\pi}\int_0^\pi\frac{1+\cos t}{2}dt = \frac{1}{2}" /> に対して下からの評価 <InlineMath math="\frac{1}{\pi} \approx 0.318" /> が成り立っている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一様近似は <InlineMath math="L^2" /> ノルムでの近似を含むので（<InlineMath math="\|g\|_2 \le \sup|g|" />）、ここから <InlineMath math="L^2" /> 収束が従います。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 1.3-1 (<InlineMath math="L^2" /> 収束)</span>}>
                <p><InlineMath math="f \in L^2(\mathbb{T})" /> ならば <InlineMath math="\displaystyle \lim_{N\to\infty}\|f - S_N f\|_2 = 0" /> である。特に、<InlineMath math="\{e^{inx}\}_{n\in\mathbb{Z}}" /> は <InlineMath math="L^2(\mathbb{T})" /> の完全正規直交系である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="(-\pi, \pi)" /> にコンパクトな台を持つ連続関数は <InlineMath math="L^2([-\pi, \pi])" /> で稠密である（測度論）。そのような関数 <InlineMath math="g" /> で <InlineMath math="\|f - g\|_2 < \varepsilon" /> となるものを取る。<InlineMath math="g" /> は端点の近くで 0 なので、周期延長は連続である。Lemma 1.3-1 より三角多項式 <InlineMath math="P" /> で <InlineMath math="\sup|g - P| < \varepsilon" /> となるものがあり、<InlineMath math="\|g - P\|_2 \le \sup|g - P| < \varepsilon" /> である。よって <InlineMath math="\|f - P\|_2 < 2\varepsilon" /> である。</p>
                <p><InlineMath math="P" /> の次数を <InlineMath math="M" /> とする。<InlineMath math="N \ge M" /> なら <InlineMath math="P" /> は <InlineMath math="N" /> 次以下でもあるので、Proposition 1.3-1 (1) より <InlineMath math="\|f - S_N f\|_2 \le \|f - P\|_2 < 2\varepsilon" /> である。完全性は、三角多項式 <InlineMath math="S_N f" /> が <InlineMath math="f" /> に収束することから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                不連続な関数でも <InlineMath math="L^2" /> 収束はします。矩形波で誤差の大きさを見積もります。
            </p>

            <ContentBox type="example" title={<span>Example 1.3-4 (矩形波の <InlineMath math="L^2" /> 誤差)</span>}>
                <p>矩形波 <InlineMath math="f" />（Example 1.1-5）では <InlineMath math="\|f\|_2^2 = 1" /> であり、奇数 <InlineMath math="n" /> に対して <InlineMath math="|c_{\pm n}| = |b_n|/2 = 2/(\pi n)" />、偶数では 0 である。誤差の公式と Theorem 1.3-1 から</p>
                <BlockMath math="\|f - S_N f\|_2^2 = \sum_{|n| > N}|c_n|^2 = \frac{8}{\pi^2}\sum_{\substack{n > N \\ n\ \text{odd}}}\frac{1}{n^2}" />
                <p>である。<InlineMath math="\displaystyle \sum_{n > N}\frac{1}{n^2} \le \int_N^\infty\frac{dx}{x^2} = \frac{1}{N}" /> なので、誤差の2乗は <InlineMath math="\frac{8}{\pi^2 N}" /> 以下である。部分和は不連続点の近くで各点としては大きくずれたままでも（§1.4 のギブス現象）、2乗平均の誤差は <InlineMath math="O(1/\sqrt{N})" /> で 0 に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">
                誤差の公式で <InlineMath math="N \to \infty" /> とすると、ベッセルの不等式が等式になります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (パーセバルの等式)">
                <p><InlineMath math="f, g \in L^2(\mathbb{T})" /> に対して次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x)|^2\,dx &= \sum_{n\in\mathbb{Z}}|c_n(f)|^2, \\ \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x)\overline{g(x)}\,dx &= \sum_{n\in\mathbb{Z}}c_n(f)\overline{c_n(g)} \end{aligned}" />
                <p>右辺の級数は絶対収束する。<InlineMath math="f" /> が実数値なら、実係数で次のように書ける。</p>
                <BlockMath math="\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)^2\,dx = \frac{a_0^2}{2} + \sum_{n=1}^{\infty}(a_n^2 + b_n^2)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.3-1 (2) で <InlineMath math="N \to \infty" /> とすると、Theorem 1.3-1 より左辺が 0 に収束するので、第1式を得る。内積の式は分極恒等式</p>
                <BlockMath math="\langle f, g \rangle = \frac{1}{4}\sum_{k=0}^{3}i^k\|f + i^k g\|_2^2" />
                <p>の右辺の各ノルムに第1式を適用し、係数の側でも同じ恒等式（<InlineMath math="\mathbb{C}" /> の数列の内積についての分極恒等式）を使えば得られる。絶対収束は <InlineMath math="|c_n(f)\overline{c_n(g)}| \le \frac{1}{2}(|c_n(f)|^2 + |c_n(g)|^2)" /> による。実形式は、Proposition 1.1-2 より <InlineMath math="|c_0|^2 = a_0^2/4" />、<InlineMath math="n \ge 1" /> で <InlineMath math="|c_n|^2 + |c_{-n}|^2 = (a_n^2 + b_n^2)/2" /> となることを代入し、両辺を2倍すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                パーセバルの等式は、級数の和を積分の計算に置き換える道具になります。
            </p>

            <ContentBox type="example" title="Example 1.3-5 (パーセバルの等式によるバーゼル問題)">
                <p><InlineMath math="f(x) = x" /> では <InlineMath math="\|f\|_2^2 = \pi^2/3" />、<InlineMath math="|c_n|^2 = 1/n^2" />（<InlineMath math="n \neq 0" />）である（Example 1.1-8）。パーセバルの等式から</p>
                <BlockMath math="\frac{\pi^2}{3} = \sum_{n \neq 0}\frac{1}{n^2} = 2\sum_{n=1}^\infty\frac{1}{n^2}" />
                <p>となり、Example 1.2-6 とは別の方法で <InlineMath math="\sum 1/n^2 = \pi^2/6" /> が得られる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-6 (4乗の逆数和)">
                <p><InlineMath math="f(x) = x^2" /> では、Example 1.2-6 より <InlineMath math="c_0 = \pi^2/3" />、<InlineMath math="c_{\pm n} = a_n/2 = 2(-1)^n/n^2" /> である。また <InlineMath math="\displaystyle \|f\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi}x^4\,dx = \frac{\pi^4}{5}" /> である。パーセバルの等式から</p>
                <BlockMath math="\frac{\pi^4}{5} = \frac{\pi^4}{9} + 2\sum_{n=1}^\infty\frac{4}{n^4}" />
                <p>なので <InlineMath math="\displaystyle \sum_{n=1}^\infty\frac{1}{n^4} = \frac{1}{8}\left(\frac{\pi^4}{5} - \frac{\pi^4}{9}\right) = \frac{\pi^4}{90}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                パーセバルの等式からは、係数による関数の特徴づけも得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (一意性とリース＝フィッシャーの定理)">
                <p>(1) <InlineMath math="f, g \in L^2(\mathbb{T})" /> のすべての係数が等しければ、ほとんど至るところ <InlineMath math="f = g" /> である。</p>
                <p>(2) 複素数列 <InlineMath math="(\gamma_n)_{n\in\mathbb{Z}}" /> が <InlineMath math="\sum|\gamma_n|^2 < \infty" /> を満たすならば、<InlineMath math="c_n(f) = \gamma_n" />（すべての <InlineMath math="n" />）となる <InlineMath math="f \in L^2(\mathbb{T})" /> がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f - g" /> の係数はすべて 0 なので、パーセバルの等式から <InlineMath math="\|f - g\|_2 = 0" /> である。</p>
                <p>(2) <InlineMath math="\displaystyle P_N = \sum_{|n|\le N}\gamma_n e_n" /> とおく。<InlineMath math="M > N" /> なら直交性から <InlineMath math="\displaystyle \|P_M - P_N\|_2^2 = \sum_{N < |n| \le M}|\gamma_n|^2" /> であり、これは <InlineMath math="N \to \infty" /> で 0 に収束する。よって <InlineMath math="(P_N)" /> は <InlineMath math="L^2" /> のコーシー列であり、<InlineMath math="L^2" /> の完備性（測度論）から極限 <InlineMath math="f" /> が存在する。内積の連続性から <InlineMath math="\displaystyle c_n(f) = \lim_N\langle P_N, e_n \rangle = \gamma_n" /> である。一意性は (1) による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) は、係数の数列が平方総和可能でさえあれば、級数が各点で収束するかどうかに関係なく関数が定まることを意味します。
            </p>

            <ContentBox type="example" title="Example 1.3-7 (各点での扱いが難しい係数列)">
                <p><InlineMath math="\gamma_n = 1/|n|" />（<InlineMath math="n \neq 0" />）、<InlineMath math="\gamma_0 = 0" /> とする。<InlineMath math="\sum|\gamma_n|^2 = 2\sum 1/n^2 = \pi^2/3 < \infty" /> なので、Corollary 1.3-1 (2) より係数がこの数列になる <InlineMath math="f \in L^2(\mathbb{T})" /> が存在し、<InlineMath math="\|f\|_2^2 = \pi^2/3" /> である。一方 <InlineMath math="\sum|\gamma_n| = \infty" /> なので、級数 <InlineMath math="\sum\gamma_n e^{inx}" /> は絶対収束せず、<InlineMath math="x = 0" /> では部分和が発散する。実際、この <InlineMath math="f" /> は <InlineMath math="x = 0" /> の近くで有界でない関数 <InlineMath math="-2\log|2\sin(x/2)|" /> であることが知られている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、2つの収束の概念の関係を整理します。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="L^2" /> 収束と各点収束の違い</span>}>
                <p><InlineMath math="L^2" /> 収束は誤差の2乗平均が 0 に近づくことであり、個々の点での誤差については何も言いません。実際、<InlineMath math="L^2" /> 収束する関数列からは、ほとんど至るところ収束する部分列が取れるだけです（測度論）。それでも、<InlineMath math="L^2(\mathbb{T})" /> の関数のフーリエ部分和そのものが、ほとんど至るところ <InlineMath math="f" /> に収束することが知られています（カールソンの定理、1966年）。その証明は非常に難しく、本トピックの範囲を超えます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「パーセバルの等式と<InlineMath math="L^2" />収束」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「ギブス現象とフェイェール総和法」を扱います。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>部分和 <InlineMath math="S_N f" /> は <InlineMath math="N" /> 次以下の三角多項式への直交射影であり、<InlineMath math="L^2" /> 距離で最良の近似を与える。</li>
                    <li>誤差の公式 <InlineMath math="\displaystyle \|f - S_N f\|_2^2 = \|f\|_2^2 - \sum_{|n|\le N}|c_n|^2" /> からベッセルの不等式が従う。</li>
                    <li>周期的な連続関数は三角多項式で一様に近似でき、そこから任意の <InlineMath math="f \in L^2(\mathbb{T})" /> で <InlineMath math="S_N f \to f" />（<InlineMath math="L^2" />）が従う。</li>
                    <li>パーセバルの等式 <InlineMath math="\|f\|_2^2 = \sum|c_n|^2" /> が成り立ち、<InlineMath math="\sum 1/n^2 = \pi^2/6" />、<InlineMath math="\sum 1/n^4 = \pi^4/90" /> などが得られる。</li>
                    <li><InlineMath math="L^2" /> 関数は係数で一意に決まり、平方総和可能な任意の数列はある <InlineMath math="L^2" /> 関数の係数である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
