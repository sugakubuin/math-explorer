import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function FourierCoefficientsAndComplexSeries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                フーリエ解析の出発点は、周期関数を周波数の異なる三角関数の重ね合わせとして表すという考え方です。この節では、その基礎になる三角関数系の直交性を確かめ、フーリエ係数とフーリエ級数を定義します。最後に、係数が高周波で 0 に近づくというリーマン＝ルベーグの補題を示します。この補題は §1.2 の収束定理の鍵になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三角関数系の直交性</h2>

            <p className="leading-relaxed">
                以下では、複素数値関数を扱います。複素指数関数 <InlineMath math="e^{inx} = \cos nx + i\sin nx" />（<InlineMath math="n \in \mathbb{Z}" />）は周期 <InlineMath math="2\pi" /> を持ちます。これらの関数どうしの積分には、次の単純な関係があります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (三角関数系の直交関係)">
                <p>(1) 整数 <InlineMath math="m, n" /> に対して、次が成り立つ。</p>
                <BlockMath math="\int_{-\pi}^{\pi} e^{imx}\,\overline{e^{inx}}\,dx = \begin{cases} 2\pi & (m = n) \\ 0 & (m \neq n) \end{cases}" />
                <p>(2) 正の整数 <InlineMath math="m, n" /> に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \int_{-\pi}^{\pi} \cos mx \cos nx\,dx &= \pi\,\delta_{mn}, \\ \int_{-\pi}^{\pi} \sin mx \sin nx\,dx &= \pi\,\delta_{mn}, \\ \int_{-\pi}^{\pi} \cos mx \sin nx\,dx &= 0. \end{aligned}" />
                <p>ここで <InlineMath math="\delta_{mn}" /> はクロネッカーのデルタ（<InlineMath math="m = n" /> のとき 1、それ以外は 0）である。また、<InlineMath math="\displaystyle \int_{-\pi}^{\pi}\cos nx\,dx = \int_{-\pi}^{\pi}\sin nx\,dx = 0" />（<InlineMath math="n \ge 1" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="e^{imx}\overline{e^{inx}} = e^{i(m-n)x}" /> である。<InlineMath math="m = n" /> なら被積分関数は 1 なので、積分は <InlineMath math="2\pi" /> である。<InlineMath math="k = m - n \neq 0" /> なら、<InlineMath math="e^{ikx}/(ik)" /> が原始関数であり、これは周期 <InlineMath math="2\pi" /> を持つので</p>
                <BlockMath math="\int_{-\pi}^{\pi} e^{ikx}\,dx = \frac{e^{ik\pi} - e^{-ik\pi}}{ik} = 0" />
                <p>である。</p>
                <p>(2) オイラーの公式から <InlineMath math="\cos mx = (e^{imx} + e^{-imx})/2" />、<InlineMath math="\sin nx = (e^{inx} - e^{-inx})/(2i)" /> である。たとえば</p>
                <BlockMath math="\begin{aligned} \cos mx\cos nx = \frac{1}{4}\big(&e^{i(m+n)x} + e^{i(m-n)x} \\ &+ e^{-i(m-n)x} + e^{-i(m+n)x}\big) \end{aligned}" />
                <p>であり、<InlineMath math="m, n \ge 1" /> なので <InlineMath math="m + n \neq 0" /> である。(1) の計算から、積分に寄与するのは指数が 0 の項だけであり、それは <InlineMath math="m = n" /> のときの中央の2項で、積分は <InlineMath math="\frac{1}{4}(2\pi + 2\pi) = \pi" /> になる。<InlineMath math="\sin mx\sin nx" /> と <InlineMath math="\cos mx\sin nx" /> も同様に展開すると、前者は <InlineMath math="m = n" /> のとき <InlineMath math="\pi" /> で他は 0、後者は指数 0 の項の係数が打ち消し合って常に 0 になる。最後の主張は (1) で <InlineMath math="m = \pm n" />、<InlineMath math="n = 0" /> とした場合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な添字で確かめておきます。
            </p>

            <ContentBox type="example" title="Example 1.1-1 (直交関係の確認)">
                <p><InlineMath math="m = 1" />、<InlineMath math="n = 2" /> のとき、</p>
                <BlockMath math="\begin{aligned} \int_{-\pi}^{\pi} e^{ix}\,\overline{e^{2ix}}\,dx &= \int_{-\pi}^{\pi} e^{-ix}\,dx \\ &= \left[\frac{e^{-ix}}{-i}\right]_{-\pi}^{\pi} = \frac{(-1) - (-1)}{-i} = 0 \end{aligned}" />
                <p>である。実形式では、積和公式 <InlineMath math="\cos x\cos 2x = \frac{1}{2}(\cos 3x + \cos x)" /> から</p>
                <BlockMath math="\int_{-\pi}^{\pi}\cos x\cos 2x\,dx = \frac{1}{2}\left[\frac{\sin 3x}{3} + \sin x\right]_{-\pi}^{\pi} = 0" />
                <p>となる。一方 <InlineMath math="\displaystyle \int_{-\pi}^{\pi}\cos^2 x\,dx = \int_{-\pi}^{\pi}\frac{1 + \cos 2x}{2}\,dx = \pi" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この直交関係は、関数を幾何学的に見ると見通しがよくなります。
            </p>

            <ContentBox type="remark" title="直交性の幾何学的な意味">
                <p>周期関数 <InlineMath math="f, g" /> に対して <InlineMath math="\displaystyle \langle f, g \rangle = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)\overline{g(x)}\,dx" /> と定めると、これは内積の性質を持ち、Proposition 1.1-1 (1) は <InlineMath math="\{e^{inx}\}_{n\in\mathbb{Z}}" /> が正規直交系であることを意味します。ベクトルを正規直交基底で展開するとき、各成分は基底ベクトルとの内積で求まります。次に定義するフーリエ係数は、まさに <InlineMath math="f" /> の <InlineMath math="e^{inx}" /> 方向への成分です。この見方は §1.3 で <InlineMath math="L^2" /> 空間の理論として正確になります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フーリエ係数とフーリエ級数</h2>

            <p className="leading-relaxed">
                <InlineMath math="f(x) = \sum c_n e^{inx}" /> が成り立つと仮定して両辺に <InlineMath math="\overline{e^{imx}}" /> を掛けて積分すると、直交関係から <InlineMath math="c_m = \frac{1}{2\pi}\int f(x)e^{-imx}\,dx" /> が得られます。これを、展開を仮定せずに定義として採用します。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (周期関数の空間と複素フーリエ係数)">
                <p>周期 <InlineMath math="2\pi" /> の可測関数 <InlineMath math="f : \mathbb{R} \to \mathbb{C}" /> で <InlineMath math="\displaystyle \int_{-\pi}^{\pi}|f(x)|\,dx < \infty" /> となるものの全体を <InlineMath math="L^1(\mathbb{T})" /> と書く（<InlineMath math="\mathbb{T}" /> は円周 <InlineMath math="\mathbb{R}/2\pi\mathbb{Z}" /> を表す）。ほとんど至るところ等しい関数は同一視する。<InlineMath math="f \in L^1(\mathbb{T})" /> と <InlineMath math="n \in \mathbb{Z}" /> に対して</p>
                <BlockMath math="c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)e^{-inx}\,dx" />
                <p>を <InlineMath math="f" /> の <InlineMath math="n" /> 番目の<b>複素フーリエ係数（complex Fourier coefficient）</b>といい、<InlineMath math="\hat{f}(n)" /> とも書く。周期性から、積分区間は長さ <InlineMath math="2\pi" /> の任意の区間に取り替えてよい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (余弦関数の複素フーリエ係数)">
                <p><InlineMath math="f(x) = \cos x = \frac{1}{2}(e^{ix} + e^{-ix})" /> とする。Proposition 1.1-1 (1) より</p>
                <BlockMath math="c_n = \frac{1}{2}\cdot\frac{1}{2\pi}\int_{-\pi}^{\pi}\left(e^{i(1-n)x} + e^{-i(1+n)x}\right)dx" />
                <p>であり、これは <InlineMath math="n = 1" /> と <InlineMath math="n = -1" /> のときだけ <InlineMath math="1/2" /> で、他の <InlineMath math="n" /> では 0 である。係数は <InlineMath math="\cos x" /> をオイラーの公式で書いたときの係数と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                実数値関数を扱うときは、<InlineMath math="\cos" /> と <InlineMath math="\sin" /> による実形式の係数も便利です。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (実フーリエ係数)">
                <p><InlineMath math="f \in L^1(\mathbb{T})" /> に対して</p>
                <BlockMath math="\begin{aligned} a_n &= \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos nx\,dx \quad (n \ge 0), \\ b_n &= \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin nx\,dx \quad (n \ge 1) \end{aligned}" />
                <p>を <InlineMath math="f" /> の<b>実フーリエ係数（real Fourier coefficients）</b>という。実形式のフーリエ級数は <InlineMath math="\displaystyle \frac{a_0}{2} + \sum_{n=1}^\infty (a_n\cos nx + b_n\sin nx)" /> である。定数項 <InlineMath math="a_0/2" /> は <InlineMath math="f" /> の1周期の平均値に等しい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (実フーリエ係数の計算)">
                <p>(1) <InlineMath math="f(x) = \sin 2x" /> のとき、Proposition 1.1-1 (2) より <InlineMath math="b_2 = \frac{1}{\pi}\cdot\pi = 1" /> で、他の係数はすべて 0 である。</p>
                <p>(2) <InlineMath math="f(x) = \cos^2 x = \frac{1}{2} + \frac{1}{2}\cos 2x" /> のとき、<InlineMath math="\displaystyle a_0 = \frac{1}{\pi}\int_{-\pi}^{\pi}\cos^2 x\,dx = 1" />、<InlineMath math="a_2 = 1/2" /> で、他はすべて 0 である。定数項 <InlineMath math="a_0/2 = 1/2" /> は <InlineMath math="\cos^2 x" /> の平均値に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                2種類の係数は、オイラーの公式によって互いに換算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (実形式と複素形式の対応)">
                <p><InlineMath math="f \in L^1(\mathbb{T})" /> とする。</p>
                <p>(1) <InlineMath math="c_0 = a_0/2" />、および <InlineMath math="n \ge 1" /> に対して</p>
                <BlockMath math="c_n = \frac{a_n - ib_n}{2}, \qquad c_{-n} = \frac{a_n + ib_n}{2}" />
                <p>が成り立つ。逆に <InlineMath math="a_n = c_n + c_{-n}" />、<InlineMath math="b_n = i(c_n - c_{-n})" /> である。</p>
                <p>(2) <InlineMath math="f" /> が実数値ならば <InlineMath math="c_{-n} = \overline{c_n}" /> である。</p>
                <p>(3) <InlineMath math="f" /> が偶関数ならばすべての <InlineMath math="b_n" /> が 0、奇関数ならばすべての <InlineMath math="a_n" /> が 0 である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="e^{-inx} = \cos nx - i\sin nx" /> を係数の定義に代入すると</p>
                <BlockMath math="\begin{aligned} c_n &= \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)\cos nx\,dx - \frac{i}{2\pi}\int_{-\pi}^{\pi} f(x)\sin nx\,dx \\ &= \frac{a_n - ib_n}{2} \end{aligned}" />
                <p>となる。<InlineMath math="c_{-n}" /> は <InlineMath math="e^{inx} = \cos nx + i\sin nx" /> を代入して同様に得られ、<InlineMath math="n = 0" /> では <InlineMath math="c_0 = a_0/2" /> となる。逆の式は2つの式の和と差から得られる。</p>
                <p>(2) <InlineMath math="f" /> が実数値なら <InlineMath math="a_n, b_n" /> は実数なので、(1) より <InlineMath math="c_{-n} = \overline{c_n}" /> である。</p>
                <p>(3) <InlineMath math="g" /> が奇関数なら <InlineMath math="\displaystyle \int_{-\pi}^{\pi} g = 0" /> である（<InlineMath math="x \mapsto -x" /> と置換すると積分の符号が反転する）。<InlineMath math="f" /> が偶関数なら <InlineMath math="f(x)\sin nx" /> は奇関数なので <InlineMath math="b_n = 0" />、<InlineMath math="f" /> が奇関数なら <InlineMath math="f(x)\cos nx" /> は奇関数なので <InlineMath math="a_n = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                実数値関数では、負の添字の係数は正の添字の係数の共役で決まります。具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.1-4 (実係数と複素係数の換算)">
                <p><InlineMath math="f(x) = 3\cos x + 4\sin x" /> では <InlineMath math="a_1 = 3" />、<InlineMath math="b_1 = 4" /> で、他の実係数は 0 である。Proposition 1.1-2 (1) より</p>
                <BlockMath math="c_1 = \frac{3 - 4i}{2}, \qquad c_{-1} = \frac{3 + 4i}{2} = \overline{c_1}" />
                <p>である。実際、<InlineMath math="c_1e^{ix} + c_{-1}e^{-ix} = 2\,\mathrm{Re}(c_1e^{ix}) = 3\cos x + 4\sin x" /> となって元の関数に戻る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                係数を並べた級数を、フーリエ級数と呼びます。ただし、この段階では収束については何も主張しません。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 (フーリエ級数)">
                <p><InlineMath math="f \in L^1(\mathbb{T})" /> の係数 <InlineMath math="c_n" /> を用いた形式的な級数</p>
                <BlockMath math="\sum_{n=-\infty}^{\infty} c_n e^{inx} = \frac{a_0}{2} + \sum_{n=1}^\infty (a_n\cos nx + b_n\sin nx)" />
                <p>を <InlineMath math="f" /> の<b>フーリエ級数（Fourier series）</b>といい、<InlineMath math="f(x) \sim \sum c_n e^{inx}" /> と書く。両辺の和は、どちらも <InlineMath math="|n| \le N" /> までの部分和の極限として理解する（両者の部分和は一致する）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (矩形波のフーリエ級数)">
                <p><InlineMath math="f(x) = \mathrm{sgn}\,x" />（<InlineMath math="-\pi < x < \pi" />、<InlineMath math="x > 0" /> で 1、<InlineMath math="x < 0" /> で <InlineMath math="-1" />）を周期 <InlineMath math="2\pi" /> で延長した矩形波を考える。奇関数なので <InlineMath math="a_n = 0" /> であり、</p>
                <BlockMath math="b_n = \frac{2}{\pi}\int_0^{\pi}\sin nx\,dx = \frac{2}{\pi}\cdot\frac{1 - (-1)^n}{n}" />
                <p>である。<InlineMath math="n" /> が偶数なら <InlineMath math="b_n = 0" />、奇数なら <InlineMath math="b_n = 4/(\pi n)" /> なので、</p>
                <BlockMath math="f(x) \sim \frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)" />
                <p>となる。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>矩形波のフーリエ級数。<InlineMath math="\mathrm{sgn}\,x" /> を、<InlineMath math="(4/\pi)\sin x" />（青）、第2項まで（緑）、第8項まで（赤）の部分和で近づける。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">一次関数の場合も計算します。</p>

            <ContentBox type="example" title="Example 1.1-6 (一次関数のフーリエ級数)">
                <p><InlineMath math="f(x) = x" />（<InlineMath math="-\pi < x < \pi" />）を周期延長する。奇関数なので <InlineMath math="a_n = 0" /> であり、部分積分により</p>
                <BlockMath math="\begin{aligned} b_n &= \frac{2}{\pi}\int_0^{\pi} x\sin nx\,dx \\ &= \frac{2}{\pi}\left(\left[-\frac{x\cos nx}{n}\right]_0^{\pi} + \int_0^\pi\frac{\cos nx}{n}\,dx\right) \\ &= \frac{2}{\pi}\cdot\frac{-\pi(-1)^n}{n} = \frac{2(-1)^{n+1}}{n} \end{aligned}" />
                <p>となる。よって次の対応が得られる。</p>
                <BlockMath math="x \sim 2\left(\sin x - \frac{\sin 2x}{2} + \frac{\sin 3x}{3} - \cdots\right)" />
            </ContentBox>

            <p className="leading-relaxed">
                記号「<InlineMath math="\sim" />」を使う理由を確認しておきます。
            </p>

            <ContentBox type="remark" title="「〜」が等号でない理由">
                <p>フーリエ級数は係数から形式的に作った級数であり、それが収束するか、収束したとして極限が <InlineMath math="f(x)" /> に一致するかは、別に調べる必要があります。たとえば Example 1.1-5 の級数は <InlineMath math="x = 0" /> ですべての項が 0 なので、和は 0 であり、<InlineMath math="f(0)" /> の値（定義の仕方による）とは無関係です。また、<InlineMath math="L^1" /> の関数はほとんど至るところ等しい関数と同一視されるので、1点での値は係数に影響しません。収束の問題は、各点収束（§1.2）、<InlineMath math="L^2" /> 収束（§1.3）、平均を取った収束（§1.4）の3つの観点から調べます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フーリエ係数の基本性質</h2>

            <p className="leading-relaxed">
                係数の大きさ、関数の平行移動、微分が、係数にどう反映されるかをまとめます。区間 <InlineMath math="[-\pi, \pi]" /> を有限個の点で分けた各小区間で <InlineMath math="C^1" /> 級であり、<InlineMath math="f'" /> が各小区間の端点で片側極限を持つとき、<InlineMath math="f" /> は区分的に滑らかであるということにします（§1.2 で正式に定義します）。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-3 (フーリエ係数の基本性質)">
                <p><InlineMath math="f \in L^1(\mathbb{T})" /> とし、その係数を <InlineMath math="c_n(f)" /> と書く。</p>
                <p>(1) すべての <InlineMath math="n" /> について <InlineMath math="\displaystyle |c_n(f)| \le \frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x)|\,dx" /> である。</p>
                <p>(2) <InlineMath math="a \in \mathbb{R}" /> に対して <InlineMath math="g(x) = f(x - a)" /> とすると、<InlineMath math="c_n(g) = e^{-ina}c_n(f)" /> である。</p>
                <p>(3) <InlineMath math="f" /> が連続な周期関数で、区分的に滑らかならば、<InlineMath math="c_n(f') = in\,c_n(f)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="|e^{-inx}| = 1" /> から直ちに従う。</p>
                <p>(2) <InlineMath math="y = x - a" /> と置換すると、被積分関数が周期 <InlineMath math="2\pi" /> を持つので積分区間を <InlineMath math="[-\pi, \pi]" /> に戻せて、</p>
                <BlockMath math="c_n(g) = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(y)e^{-in(y+a)}\,dy = e^{-ina}c_n(f)" />
                <p>となる。</p>
                <p>(3) 分点を <InlineMath math="-\pi = x_0 < x_1 < \cdots < x_r = \pi" /> とする。各小区間で部分積分すると</p>
                <BlockMath math="\begin{aligned} \int_{x_{j-1}}^{x_j} f'(x)e^{-inx}\,dx &= \Big[f(x)e^{-inx}\Big]_{x_{j-1}}^{x_j} \\ &\quad + in\int_{x_{j-1}}^{x_j} f(x)e^{-inx}\,dx \end{aligned}" />
                <p>である。<InlineMath math="f" /> は連続なので、境界項を <InlineMath math="j = 1, \ldots, r" /> について足すと隣どうしが打ち消し合い、<InlineMath math="f(\pi)e^{-in\pi} - f(-\pi)e^{in\pi}" /> だけが残る。周期性から <InlineMath math="f(\pi) = f(-\pi)" /> であり、<InlineMath math="e^{-in\pi} = e^{in\pi}" /> なので、これは 0 である。両辺を <InlineMath math="2\pi" /> で割れば <InlineMath math="c_n(f') = in\,c_n(f)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) の平行移動の公式を、具体的な関数で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.1-7 (平行移動と位相因子)">
                <p><InlineMath math="f(x) = \cos x" />、<InlineMath math="a = \pi/2" /> とすると <InlineMath math="g(x) = \cos(x - \pi/2) = \sin x" /> である。Proposition 1.1-3 (2) より</p>
                <BlockMath math="\begin{aligned} c_1(g) &= e^{-i\pi/2}\cdot\frac{1}{2} = -\frac{i}{2}, \\ c_{-1}(g) &= e^{i\pi/2}\cdot\frac{1}{2} = \frac{i}{2} \end{aligned}" />
                <p>である。一方、<InlineMath math="\sin x = \frac{1}{2i}(e^{ix} - e^{-ix})" /> から直接 <InlineMath math="c_1 = \frac{1}{2i} = -\frac{i}{2}" />、<InlineMath math="c_{-1} = \frac{i}{2}" /> が読み取れ、一致する。平行移動は係数の絶対値を変えず、位相だけを回転させる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.1-5、1.1-6 の係数は、どちらも <InlineMath math="n \to \infty" /> で 0 に近づいていました。これは一般の可積分関数で成り立つ性質です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (リーマン＝ルベーグの補題（フーリエ係数版）)">
                <p><InlineMath math="f \in L^1(\mathbb{T})" /> ならば、<InlineMath math="|n| \to \infty" /> のとき <InlineMath math="c_n \to 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="f" /> が区間 <InlineMath math="[\alpha, \beta] \subset [-\pi, \pi]" /> の定義関数 <InlineMath math="\mathbf{1}_{[\alpha, \beta]}" /> の場合を考える。<InlineMath math="n \neq 0" /> のとき</p>
                <BlockMath math="|c_n| = \frac{1}{2\pi}\left|\frac{e^{-in\alpha} - e^{-in\beta}}{in}\right| \le \frac{1}{\pi|n|}" />
                <p>なので <InlineMath math="c_n \to 0" /> である。係数は <InlineMath math="f" /> について線形なので、区間の定義関数の有限一次結合（階段関数）でも <InlineMath math="c_n \to 0" /> である。</p>
                <p>一般の <InlineMath math="f \in L^1(\mathbb{T})" /> を考える。<InlineMath math="[-\pi, \pi]" /> 上の階段関数は <InlineMath math="L^1([-\pi, \pi])" /> で稠密である（測度論）。よって任意の <InlineMath math="\varepsilon > 0" /> に対して階段関数 <InlineMath math="s" /> で <InlineMath math="\displaystyle \frac{1}{2\pi}\int_{-\pi}^{\pi}|f - s| < \varepsilon" /> となるものがある。Proposition 1.1-3 (1) を <InlineMath math="f - s" /> に適用すると</p>
                <BlockMath math="|c_n(f)| \le |c_n(f - s)| + |c_n(s)| < \varepsilon + |c_n(s)|" />
                <p>である。<InlineMath math="|n| \to \infty" /> とすると <InlineMath math="c_n(s) \to 0" /> なので <InlineMath math="\limsup|c_n(f)| \le \varepsilon" /> となり、<InlineMath math="\varepsilon" /> は任意なので <InlineMath math="c_n(f) \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理は 0 に近づくことだけを保証し、その速さについては何も言いません。速さは関数の滑らかさで決まります（§2.3）。
            </p>

            <ContentBox type="example" title="Example 1.1-8 (係数の減衰の速さ)">
                <p><InlineMath math="f(x) = x" />（<InlineMath math="-\pi < x < \pi" />）の係数は、Example 1.1-6 と Proposition 1.1-2 (1) より、<InlineMath math="n \ge 1" /> で</p>
                <BlockMath math="c_n = \frac{-ib_n}{2} = \frac{i(-1)^n}{n}, \qquad c_{-n} = \overline{c_n} = \frac{-i(-1)^n}{n}" />
                <p>であり、<InlineMath math="c_0 = 0" /> である。まとめると <InlineMath math="c_n = i(-1)^n/n" />（<InlineMath math="n \neq 0" />）であり、<InlineMath math="|c_n| = 1/|n| \to 0" /> となって Theorem 1.1-1 と整合する。周期延長が <InlineMath math="x = \pm\pi" /> で跳ぶため、減衰は <InlineMath math="1/|n|" /> 程度にとどまる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、この節で扱った内容の位置づけを整理します。
            </p>

            <ContentBox type="remark" title="係数の減衰と関数の情報">
                <p>フーリエ係数は関数を「周波数ごとの成分」に分解したものです。Theorem 1.1-1 は、可積分関数であれば高い周波数の成分は小さいことを述べています。一方で、係数の列から関数を復元できるか（一意性）、どの意味で級数が関数に戻るか（収束）は、まだ示していません。これらは Corollary 1.3-1 と Corollary 1.4-1 で答えます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「フーリエ係数と複素フーリエ級数」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「フーリエ級数の各点収束（ディリクレの定理）」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数関数 <InlineMath math="e^{inx}" /> は <InlineMath math="[-\pi, \pi]" /> 上で互いに直交し、内積 <InlineMath math="\frac{1}{2\pi}\int f\bar{g}" /> について正規直交系をなす。</li>
                    <li>複素フーリエ係数は <InlineMath math="c_n = \frac{1}{2\pi}\int f(x)e^{-inx}\,dx" /> で定め、実係数とは <InlineMath math="c_n = (a_n - ib_n)/2" /> で換算できる。</li>
                    <li>フーリエ級数 <InlineMath math="\sum c_ne^{inx}" /> は形式的な級数であり、収束は別に調べる必要がある。</li>
                    <li>平行移動は係数に位相因子を掛け、連続で区分的に滑らかな関数の微分は係数を <InlineMath math="in" /> 倍する。</li>
                    <li>可積分関数のフーリエ係数は 0 に収束する（リーマン＝ルベーグの補題）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
