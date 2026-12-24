import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH11 } from '../figures/Figures';

export default function FourierTransformOnL1PlusL2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">フーリエ解析では、フーリエ変換を 2 通りの方法で定義しました。可積分関数に対しては積分で定義し、2 乗可積分関数に対しては、プランシュレルの定理を使って、<InlineMath math="L^1 \cap L^2" /> 上の変換を連続に拡張して定義しました。この 2 つの定義は、別々の舞台で作られたもので、<InlineMath math="L^1" /> にも <InlineMath math="L^2" /> にも入らない関数、たとえば <InlineMath math="1 < p < 2" /> の <InlineMath math="L^p" /> 関数については、まだ変換が定まっていません。この章の目標は、<InlineMath math="L^p" /> 空間の上で、フーリエ変換を統一的に扱うことです。</p>

            <p className="leading-relaxed">この節では、まず、2 つの定義を <InlineMath math="L^1 + L^2" /> 上で 1 つにまとめます。つぎに、可積分関数の変換が 0 に収束するという、リーマン＝ルベーグの補題を、減衰の速さまで含む形に精密化します。最後に、<InlineMath math="L^1" /> の変換の値域が、連続関数の空間 <InlineMath math="C_0" /> 全体にはならないことを示します。以下、<InlineMath math="\mathbb{R}^n" /> 上のフーリエ変換は、フーリエ解析での約束と同じく、次のように書きます。</p>

            <BlockMath math="\hat{f}(\xi) = \int_{\mathbb{R}^n} f(x)\, e^{-i x \cdot \xi}\, dx" />

            <p className="leading-relaxed">逆変換の係数は <InlineMath math="(2\pi)^{-n}" /> で、<InlineMath math="L^2" /> ではプランシュレルの等式 <InlineMath math="\|\hat{f}\|_2 = (2\pi)^{n/2} \|f\|_2" /> が成り立ちます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^1 + L^2" /> 上のフーリエ変換</h2>

            <p className="leading-relaxed"><InlineMath math="L^1(\mathbb{R}^n)" /> の関数と <InlineMath math="L^2(\mathbb{R}^n)" /> の関数の和として書ける関数全体を考えます。<InlineMath math="1 < p < 2" /> の <InlineMath math="L^p" /> 関数は、<InlineMath math="|f| > 1" /> の部分が <InlineMath math="L^1" /> に、<InlineMath math="|f| \le 1" /> の部分が <InlineMath math="L^2" /> に入るので、この空間に含まれます（Lemma 1.3-1 で確かめます）。</p>

            <ContentBox type="definition" title={<span>Definition 1.1-1 (<InlineMath math="L^1 + L^2" /> 上のフーリエ変換)</span>}>
                <p><InlineMath math="L^1 + L^2" /> を、<InlineMath math="f = f_1 + f_2" />（<InlineMath math="f_1 \in L^1(\mathbb{R}^n)" />、<InlineMath math="f_2 \in L^2(\mathbb{R}^n)" />）と書ける可測関数全体とし、<b><InlineMath math="L^1 + L^2" /> 空間</b>（sum space）という。</p>
                <p><InlineMath math="f_1 \in L^1" /> の変換を <InlineMath math="\mathcal{F}_1 f_1 = \hat{f_1}" />（積分による定義）とし、<InlineMath math="f_2 \in L^2" /> の変換 <InlineMath math="\mathcal{F}_2 f_2" /> を、<InlineMath math="L^1 \cap L^2" /> 上の変換の <InlineMath math="L^2" /> への唯一の連続拡張とする。<InlineMath math="f = f_1 + f_2" /> に対して、次で定まる関数を、<InlineMath math="f" /> の<b>フーリエ変換</b>といい、<InlineMath math="\hat{f}" /> または <InlineMath math="\mathcal{F}f" /> と書く。</p>
                <BlockMath math="\hat{f} = \mathcal{F}_1 f_1 + \mathcal{F}_2 f_2" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-1 (<InlineMath math="L^1 + L^2" /> の関数の変換)</span>}>
                <p><InlineMath math="n = 1" /> とし、<InlineMath math="f(x) = e^{-|x|} + \dfrac{\sin x}{x}" /> を考える。第 1 項は <InlineMath math="L^1" /> に、第 2 項は <InlineMath math="L^2" /> に属する（<InlineMath math="L^1" /> には属さない）。フーリエ解析で求めたとおり、<InlineMath math="e^{-|x|}" /> の変換は <InlineMath math="2/(1+\xi^2)" /> で、<InlineMath math="\sin x / x" /> の変換は <InlineMath math="\pi \mathbf{1}_{[-1, 1]}(\xi)" /> である。よって、次が成り立つ。</p>
                <BlockMath math="\hat{f}(\xi) = \frac{2}{1 + \xi^2} + \pi \mathbf{1}_{[-1, 1]}(\xi)" />
                <p><InlineMath math="\hat{f}" /> は <InlineMath math="\xi = \pm 1" /> で不連続なので、<InlineMath math="C_0" /> に属さない。変換の値域が、<InlineMath math="C_0 + L^2" /> になることが、この例からわかる。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<><InlineMath math="n = 1" /> の関数 <InlineMath math="f(x) = e^{-|x|} + \sin x / x" />（左）と、その変換 <InlineMath math="\hat{f}(\xi) = 2/(1+\xi^2) + \pi \mathbf{1}_{[-1,1]}(\xi)" />（右）。変換は <InlineMath math="\xi = \pm 1" /> で跳びをもつ。</>}>
                <FigH11 />
            </Figure>

            <p className="leading-relaxed">2 つの定義が整合していて、<InlineMath math="f_1 + f_2 = g_1 + g_2" /> と 2 通りに書いても変換が変わらないことを、確かめておく必要があります。同時に、この変換が <InlineMath math="L^1 + L^2" /> 上で単射であることも示します。</p>

            <ContentBox type="proposition" title={<span>Proposition 1.1-1 (<InlineMath math="L^1 + L^2" /> 上の変換の基本性質)</span>}>
                <p>(1) <InlineMath math="f \in L^1 + L^2" /> の変換 <InlineMath math="\hat{f}" /> は、分解 <InlineMath math="f = f_1 + f_2" /> のとり方によらずに定まる。</p>
                <p>(2) <InlineMath math="\mathcal{F} : L^1 + L^2 \to C_0 + L^2" /> は線形で、<InlineMath math="\hat{f} = 0" />（ほとんどすべての <InlineMath math="\xi" /> で）ならば <InlineMath math="f = 0" />（ほとんどすべての <InlineMath math="x" /> で）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f_1 + f_2 = g_1 + g_2" /> とすると、<InlineMath math="f_1 - g_1 = g_2 - f_2" /> は <InlineMath math="L^1 \cap L^2" /> に属する。<InlineMath math="L^1 \cap L^2" /> 上では <InlineMath math="\mathcal{F}_1" /> と <InlineMath math="\mathcal{F}_2" /> は一致するので、<InlineMath math="\mathcal{F}_1 f_1 - \mathcal{F}_1 g_1 = \mathcal{F}_2 g_2 - \mathcal{F}_2 f_2" /> である。これを移項すると、<InlineMath math="\mathcal{F}_1 f_1 + \mathcal{F}_2 f_2 = \mathcal{F}_1 g_1 + \mathcal{F}_2 g_2" /> を得る。<InlineMath math="\mathcal{F}_1 f_1 \in C_0" /> はリーマン＝ルベーグの補題（3-4 フーリエ解析 の Theorem 4.3-1）による。</p>
                <p className="mt-2">(2) 線形性は明らかである。<InlineMath math="\hat{f} = 0" /> とし、<InlineMath math="f = f_1 + f_2" /> と書く。<InlineMath math="\varphi \in \mathcal{S}(\mathbb{R}^n)" /> に対して、乗法公式</p>
                <BlockMath math="\int \hat{f}(\xi)\, \varphi(\xi)\, d\xi = \int f(x)\, \hat{\varphi}(x)\, dx" />
                <p className="mt-2">が成り立つことを示す。<InlineMath math="f_1 \in L^1" /> のときは、<InlineMath math="\varphi \in L^1" /> とフビニの定理による。<InlineMath math="f_2 \in L^2" /> のときは、<InlineMath math="L^1 \cap L^2" /> の関数で近似すると、両辺が <InlineMath math="L^2" /> ノルムについて連続なので、同じ式を得る。</p>
                <p className="mt-2"><InlineMath math="a \in \mathbb{R}^n" />、<InlineMath math="\varepsilon > 0" /> に対して、ガウス関数 <InlineMath math="g(x) = e^{-|x - a|^2/(2\varepsilon^2)}" /> の逆変換 <InlineMath math="\varphi = \mathcal{F}^{-1} g" /> は、ガウス関数に位相因子をかけたもので、<InlineMath math="\varphi \in \mathcal{S}" /> であり、反転公式から <InlineMath math="\hat{\varphi} = g" /> である。よって、上の式の左辺は 0 で、次を得る。</p>
                <BlockMath math="\int f(x)\, e^{-|x - a|^2/(2\varepsilon^2)}\, dx = 0" />
                <p className="mt-2">これは、<InlineMath math="f" /> とガウス型の近似的単位元（<InlineMath math="L^1" /> のノルムが 1 になるように係数を調整したもの）の畳み込みが、すべての <InlineMath math="a" /> で 0 になることを表す。近似的単位元との畳み込みは、<InlineMath math="\varepsilon \to 0" /> のとき、<InlineMath math="f_1" /> は <InlineMath math="L^1" /> で、<InlineMath math="f_2" /> は <InlineMath math="L^2" /> で、<InlineMath math="f_1" />、<InlineMath math="f_2" /> にそれぞれ収束する（<InlineMath math="L^p" /> での平行移動の連続性による）。よって <InlineMath math="f_1 + f_2 = 0" />、すなわち <InlineMath math="f = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 1.1-1 により、<InlineMath math="\mathcal{F}" /> は <InlineMath math="L^1 + L^2" /> 上の「ひとつの」変換になりました。次に、<InlineMath math="L^1" /> の関数の変換の値が、<InlineMath math="|\xi| \to \infty" /> でどれだけ速く 0 に近づくかを調べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン＝ルベーグの補題の精密化</h2>

            <p className="leading-relaxed">リーマン＝ルベーグの補題は、<InlineMath math="f \in L^1" /> ならば <InlineMath math="\hat{f}(\xi) \to 0" /> という主張ですが、収束の速さについては何も述べていません。実は、速さは、<InlineMath math="f" /> の平行移動に対する滑らかさ、すなわち <InlineMath math="\|f(\cdot + h) - f\|_1" /> が <InlineMath math="h \to 0" /> でどれだけ速く 0 に近づくかで、はっきり表せます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (リーマン＝ルベーグの補題の精密化)">
                <p><InlineMath math="f \in L^1(\mathbb{R}^n)" /> とし、<InlineMath math="\omega_1(f; h) = \displaystyle \sup_{|y| \le h} \|f(\cdot + y) - f\|_1" /> とおく。</p>
                <p>(1) <InlineMath math="\xi \ne 0" /> ならば、次が成り立つ。</p>
                <BlockMath math="|\hat{f}(\xi)| \le \frac{1}{2}\, \omega_1\!\left(f; \frac{\pi}{|\xi|}\right)" />
                <p>(2) ある <InlineMath math="A > 0" />、<InlineMath math="0 < \alpha \le 1" /> について <InlineMath math="\omega_1(f; h) \le A h^{\alpha}" /> ならば、次が成り立つ。</p>
                <BlockMath math="|\hat{f}(\xi)| \le \frac{A}{2} \left( \frac{\pi}{|\xi|} \right)^{\alpha}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\xi \ne 0" /> とし、<InlineMath math="y = \pi \xi / |\xi|^2" /> とおく。<InlineMath math="|y| = \pi / |\xi|" /> で、<InlineMath math="y \cdot \xi = \pi" /> である。積分変数を <InlineMath math="x \to x + y" /> と取り替えると、次を得る。</p>
                <BlockMath math="\begin{aligned} \hat{f}(\xi) &= \int f(x + y)\, e^{-i (x + y) \cdot \xi}\, dx \\ &= - \int f(x + y)\, e^{-i x \cdot \xi}\, dx \end{aligned}" />
                <p className="mt-2">これと元の式を足して 2 で割ると、次のようになる。</p>
                <BlockMath math="\hat{f}(\xi) = \frac{1}{2} \int \bigl( f(x) - f(x + y) \bigr)\, e^{-i x \cdot \xi}\, dx" />
                <p className="mt-2">絶対値をとって、<InlineMath math="|e^{-ix \cdot \xi}| = 1" /> を使うと、<InlineMath math="|\hat{f}(\xi)| \le \frac{1}{2} \|f - f(\cdot + y)\|_1 \le \frac{1}{2} \omega_1(f; \pi/|\xi|)" /> である。(2) は (1) に仮定を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な関数で、この評価を確かめます。</p>

            <ContentBox type="example" title="Example 1.1-2 (指数関数の減衰評価)">
                <p><InlineMath math="n = 1" />、<InlineMath math="f(x) = e^{-|x|}" /> とする。<InlineMath math="f" /> は連続で、区間ごとに微分可能であり、<InlineMath math="\|f'\|_1 = 2" /> なので、<InlineMath math="\|f(\cdot + h) - f\|_1 \le h \|f'\|_1 = 2h" /> である。Theorem 1.1-1 (2) で <InlineMath math="A = 2" />、<InlineMath math="\alpha = 1" /> とすると、<InlineMath math="|\hat{f}(\xi)| \le \pi / |\xi|" /> を得る。実際の値は <InlineMath math="\hat{f}(\xi) = 2/(1 + \xi^2)" /> なので、<InlineMath math="\xi = 10" /> では、評価が <InlineMath math="\pi/10 \approx 0.314" />、実際の値が <InlineMath math="2/101 \approx 0.0198" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 1.1-2 のように、Theorem 1.1-1 の評価は、実際の減衰より弱いことがあります。<InlineMath math="e^{-|x|}" /> は原点で角をもつだけで、<InlineMath math="\hat{f}" /> は <InlineMath math="1/\xi^2" /> の速さで減衰しますが、<InlineMath math="\omega_1" /> だけを使う評価では、<InlineMath math="1/|\xi|" /> の速さまでしか出ません。より高い次数の滑らかさを使う評価は、フーリエ解析で調べたとおり、導関数の変換との関係から得られます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変換の値域と連続関数の空間</h2>

            <p className="leading-relaxed">リーマン＝ルベーグの補題は、<InlineMath math="\mathcal{F}" /> が <InlineMath math="L^1" /> から <InlineMath math="C_0" /> への有界な線形写像であることを述べています。逆に、<InlineMath math="C_0" /> のどんな関数も、ある <InlineMath math="L^1" /> 関数の変換になるでしょうか。<InlineMath math="L^2" /> では、プランシュレルの定理により全射でしたが、<InlineMath math="L^1" /> では、そうなりません。</p>

            <ContentBox type="theorem" title={<span>Theorem 1.1-2 (<InlineMath math="L^1" /> の変換の値域)</span>}>
                <p><InlineMath math="n = 1" /> とする。<InlineMath math="\mathcal{F} : L^1(\mathbb{R}) \to C_0(\mathbb{R})" /> は単射で、全射でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単射性は、<InlineMath math="\hat{f} = 0" /> ならば、反転公式（3-4 フーリエ解析 の Theorem 4.3-1 (4)）により <InlineMath math="f = 0" /> となることから従う。</p>
                <p className="mt-2">全射でないことを示す。連続関数 <InlineMath math="g" /> を、<InlineMath math="\xi \ge 0" /> で <InlineMath math="g(\xi) = \dfrac{\min(\xi, 1)}{\log(e + \xi)}" /> とし、<InlineMath math="g(-\xi) = -g(\xi)" /> で奇関数に拡張する。<InlineMath math="g \in C_0(\mathbb{R})" /> で、<InlineMath math="\displaystyle \int_1^{\infty} \frac{g(\xi)}{\xi}\, d\xi" /> は発散する。実際、<InlineMath math="\xi \ge 2" /> では <InlineMath math="e + \xi \le \xi^2" /> なので <InlineMath math="\log(e + \xi) \le 2 \log \xi" /> で、<InlineMath math="\displaystyle \int_2^{\infty} \frac{d\xi}{2 \xi \log \xi} = \infty" /> である。</p>
                <p className="mt-2"><InlineMath math="g = \hat{f}" /> となる <InlineMath math="f \in L^1" /> があると仮定する。<InlineMath math="g" /> は奇関数なので、<InlineMath math="f" /> の奇関数部分 <InlineMath math="(f(x) - f(-x))/2" /> の変換も <InlineMath math="g" /> になる。よって、<InlineMath math="f" /> は奇関数としてよく、<InlineMath math="\hat{f}(\xi) = -2i \displaystyle \int_0^{\infty} f(x) \sin (x \xi)\, dx" /> である。<InlineMath math="R > 1" /> に対して、フビニの定理により、次を得る。</p>
                <BlockMath math="\int_1^{R} \frac{\hat{f}(\xi)}{\xi}\, d\xi = -2i \int_0^{\infty} f(x) \bigl( \mathrm{Si}(Rx) - \mathrm{Si}(x) \bigr)\, dx" />
                <p className="mt-2">ここで <InlineMath math="\mathrm{Si}(t) = \displaystyle \int_0^t \frac{\sin u}{u}\, du" /> で、<InlineMath math="|\mathrm{Si}(t)| \le 2" />（最大値は <InlineMath math="\mathrm{Si}(\pi) \approx 1.852" />）である。よって右辺の絶対値は <InlineMath math="8 \|f\|_1" /> 以下で、<InlineMath math="R" /> によらない。一方、左辺は <InlineMath math="\displaystyle \int_1^R g(\xi)/\xi \, d\xi \to \infty" /> である。これは矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明で作った関数が、実際にどれほどゆっくり 0 に近づくかを、数値で見ておきます。</p>

            <ContentBox type="example" title="Example 1.1-3 (値域に入らない連続関数)">
                <p>Theorem 1.1-2 の関数 <InlineMath math="g" /> は、<InlineMath math="\xi \to \infty" /> で <InlineMath math="1/\log \xi" /> の遅さで 0 に収束する。<InlineMath math="\xi = 100" /> では <InlineMath math="g(100) = 1/\log(e + 100) \approx 0.216" /> で、<InlineMath math="\xi = 10^6" /> でも <InlineMath math="g \approx 0.072" /> にすぎない。可積分関数の変換は、リーマン＝ルベーグの補題により 0 に収束するが、その収束の速さには、下限がない（どれだけ遅くてもよい）ことが、この例から読み取れる。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 1.1-2 から、変換の値域が閉集合でないことも、次の形でわかります。</p>

            <ContentBox type="corollary" title="Corollary 1.1-1 (変換の逆評価の不成立)">
                <p><InlineMath math="n = 1" /> とする。<InlineMath math="L^1(\mathbb{R})" /> のすべての <InlineMath math="f" /> について <InlineMath math="\|f\|_1 \le C \|\hat{f}\|_\infty" /> となる定数 <InlineMath math="C" /> は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような <InlineMath math="C" /> があるとする。<InlineMath math="\mathcal{F} : L^1 \to C_0" /> は有界な単射で、<InlineMath math="\|f\|_1 \le C \|\hat{f}\|_\infty" /> から、値域が閉集合になる（<InlineMath math="\hat{f}_k" /> がコーシー列ならば、<InlineMath math="f_k" /> もコーシー列で、<InlineMath math="L^1" /> の完備性により収束する）。一方、シュワルツ空間 <InlineMath math="\mathcal{S}(\mathbb{R})" /> は、フーリエ変換で自分自身に写る（3-4 フーリエ解析 の Theorem 4.1-1）ので、値域は <InlineMath math="\mathcal{S}" /> を含む。<InlineMath math="\mathcal{S}" /> は <InlineMath math="C_0" /> で稠密なので、値域が閉ならば <InlineMath math="C_0" /> 全体になるが、これは Theorem 1.1-2 に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、関数解析の言葉で読み直します。</p>

            <ContentBox type="remark" title="関数解析での読み方">
                <p>Corollary 1.1-1 は、開写像定理（関数解析）の形で読めます。全単射な有界作用素の逆は有界ですが、<InlineMath math="\mathcal{F} : L^1 \to C_0" /> は単射で値域が稠密なのに、全射でないので、逆写像が連続でないのです。<InlineMath math="L^1" /> 関数の変換の「特徴づけ」は、<InlineMath math="L^2" /> のように簡単には得られません。これが、<InlineMath math="L^p" /> の変換を調べる動機になります。次の節では、<InlineMath math="1 < p < 2" /> の <InlineMath math="L^p" /> に変換を拡張するための道具として、リース＝トーリンの補間定理を証明します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、<InlineMath math="L^1" /> と <InlineMath math="L^2" /> の変換を、ひとつの枠組みにまとめました。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="L^1 + L^2" /> 上の変換 <InlineMath math="\mathcal{F}" /> が、分解によらずに定まり、単射である（Proposition 1.1-1）。</li>
                    <li><InlineMath math="|\hat{f}(\xi)| \le \tfrac{1}{2}\, \omega_1(f; \pi/|\xi|)" /> で、変換の減衰の速さが、<InlineMath math="f" /> の平行移動に対する滑らかさで測られる（Theorem 1.1-1）。</li>
                    <li><InlineMath math="\mathcal{F} : L^1 \to C_0" /> は単射だが全射でなく、値域は閉でない（Theorem 1.1-2、Corollary 1.1-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
