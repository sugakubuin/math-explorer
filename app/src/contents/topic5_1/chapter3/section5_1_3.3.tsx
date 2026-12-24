import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TemperedDistributions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">関数 <InlineMath math="f" /> は、積分 <InlineMath math="\varphi \mapsto \int f\varphi\, dx" /> を通じて、<InlineMath math="\mathcal{S}" /> 上の線形汎関数とみなせます。この見方を広げて、<InlineMath math="\mathcal{S}" /> 上の連続な線形汎関数全体を、「一般化された関数」として扱うのが、緩増加超関数の理論です。ディラックのデルタのような、関数でない対象や、<InlineMath math="1/x" /> のような、可積分でない関数の「主値」も、この枠組みで厳密に扱えます。</p>

            <p className="leading-relaxed">この節では、緩増加超関数 <InlineMath math="\mathcal{S}'(\mathbb{R}^n)" /> を定義し、典型的な例を調べます。また、超関数の微分、フーリエ変換を定義し、<InlineMath math="\mathrm{pv}\,(1/x)" /> のフーリエ変換を計算します。最後に、超関数の列の極限に関する完備性を示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">緩増加超関数</h2>

            <ContentBox type="definition" title="Definition 3.3-1 (緩増加超関数)">
                <p><InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> 上の連続な線形汎関数を、<b>緩増加超関数</b>（かんぞうかちょうかんすう、tempered distribution）といい、その全体を <InlineMath math="\mathcal{S}'(\mathbb{R}^n)" /> で表す。線形汎関数 <InlineMath math="T" /> が連続であることは、ある <InlineMath math="C" /> と <InlineMath math="N" /> が存在して、次が成り立つことと同値である。</p>
                <BlockMath math="|T(\varphi)| \le C \sum_{|\alpha|, |\beta| \le N} p_{\alpha, \beta}(\varphi) \qquad (\varphi \in \mathcal{S})" />
                <p><InlineMath math="T(\varphi)" /> を <InlineMath math="\langle T, \varphi \rangle" /> とも書く。<InlineMath math="T_k \to T" />（<InlineMath math="\mathcal{S}'" /> で）とは、すべての <InlineMath math="\varphi \in \mathcal{S}" /> で <InlineMath math="\langle T_k, \varphi \rangle \to \langle T, \varphi \rangle" /> となることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (関数とデルタ)">
                <p>次の対象は、緩増加超関数である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>ディラックのデルタ <InlineMath math="\delta_a" />：<InlineMath math="\langle \delta_a, \varphi \rangle = \varphi(a)" />。<InlineMath math="|\varphi(a)| \le p_{0, 0}(\varphi)" /> である。</li>
                    <li><InlineMath math="f \in L^p(\mathbb{R}^n)" />（<InlineMath math="1 \le p \le \infty" />）：<InlineMath math="\langle T_f, \varphi \rangle = \displaystyle \int f\varphi\, dx" />。ヘルダーの不等式により <InlineMath math="|\langle T_f, \varphi \rangle| \le \|f\|_p\|\varphi\|_{p'}" /> で、<InlineMath math="\|\varphi\|_{p'}" /> は、<InlineMath math="\varphi" /> の有限個のセミノルムで評価される。</li>
                    <li>多項式増大の連続関数 <InlineMath math="|f(x)| \le C(1 + |x|)^m" />。</li>
                    <li>一方、<InlineMath math="e^x" /> は、緩増加超関数を定めない。<InlineMath math="\varphi(x) = e^{-\sqrt{1 + x^2}} \in \mathcal{S}(\mathbb{R})" /> に対し、<InlineMath math="\displaystyle \int e^{x - \sqrt{1 + x^2}}\, dx" /> は、被積分関数が <InlineMath math="x \to \infty" /> で <InlineMath math="1" /> に近づくので、発散する。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">超関数の微分は、関数の部分積分の公式を、定義として採用します。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (超関数の微分と多項式倍)">
                <p><InlineMath math="T \in \mathcal{S}'" />、多重指数 <InlineMath math="\alpha" />、多項式 <InlineMath math="P" /> に対し、<InlineMath math="\partial^\alpha T" /> と <InlineMath math="PT" /> を、次で定める。</p>
                <BlockMath math="\langle \partial^\alpha T, \varphi \rangle = (-1)^{|\alpha|}\langle T, \partial^\alpha\varphi \rangle, \qquad \langle PT, \varphi \rangle = \langle T, P\varphi \rangle" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (ヘヴィサイド関数の微分)">
                <p><InlineMath math="H(x) = \mathbf{1}_{[0, \infty)}(x)" /> とする。<InlineMath math="\displaystyle \langle H', \varphi \rangle = -\displaystyle \int_0^\infty \varphi'(x)\, dx = \varphi(0)" /> で、<InlineMath math="H' = \delta_0" /> である。さらに、<InlineMath math="|x|" /> の 2 階微分は、<InlineMath math="(|x|)' = \operatorname{sgn} x" />、<InlineMath math="(\operatorname{sgn} x)' = 2\delta_0" /> から、<InlineMath math="(|x|)'' = 2\delta_0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">超関数では、微分がいつでも可能で、しかも連続です。この性質が、次の命題で保証されます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (微分の連続性)">
                <p><InlineMath math="T \in \mathcal{S}'" /> ならば、<InlineMath math="\partial^\alpha T" />、<InlineMath math="PT \in \mathcal{S}'" /> である。また、<InlineMath math="T_k \to T" />（<InlineMath math="\mathcal{S}'" /> で）ならば、<InlineMath math="\partial^\alpha T_k \to \partial^\alpha T" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.1-1 により、<InlineMath math="\varphi \mapsto \partial^\alpha\varphi" /> と <InlineMath math="\varphi \mapsto P\varphi" /> は、<InlineMath math="\mathcal{S}" /> の連続な自己写像なので、<InlineMath math="\partial^\alpha T" />、<InlineMath math="PT" /> は連続な汎関数である。また、<InlineMath math="\langle \partial^\alpha T_k, \varphi \rangle = (-1)^{|\alpha|}\langle T_k, \partial^\alpha\varphi \rangle \to (-1)^{|\alpha|}\langle T, \partial^\alpha\varphi \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">関数列が通常の意味で収束していても、その導関数が収束するとは限りません。超関数の意味では、導関数も収束することを見ます。</p>

            <ContentBox type="example" title="Example 3.3-3 (滑らかでない関数の収束)">
                <p><InlineMath math="f_k(x) = \dfrac{1}{k}\sin(k^2x)" /> は、<InlineMath math="\mathbb{R}" /> 上で一様に <InlineMath math="0" /> に収束するので、<InlineMath math="\mathcal{S}'" /> でも <InlineMath math="0" /> に収束する。したがって、<InlineMath math="f_k' = k\cos(k^2x)" /> は <InlineMath math="\mathcal{S}'" /> で <InlineMath math="0" /> に収束する。一方、各点では収束せず、<InlineMath math="\sup|f_k'| = k \to \infty" /> である。超関数の収束では、微分がこの意味で連続になる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">主値と有限部分</h2>

            <p className="leading-relaxed"><InlineMath math="1/x" /> は、原点で可積分でなく、関数としては <InlineMath math="\mathcal{S}'" /> の元を定めません。そこで、対称な区間を除いた積分の極限で、超関数を定義します。</p>

            <ContentBox type="definition" title="Definition 3.3-3 (主値)">
                <p><InlineMath math="\mathbb{R}" /> 上の<b>主値</b>（しゅち、principal value）<InlineMath math="\mathrm{pv}\,\dfrac{1}{x}" /> を、次で定める。</p>
                <BlockMath math="\left\langle \mathrm{pv}\,\frac{1}{x}, \varphi \right\rangle = \lim_{\varepsilon \to 0^+} \int_{|x| > \varepsilon} \frac{\varphi(x)}{x}\, dx" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-4 (主値の値)">
                <p><InlineMath math="\varphi(x) = e^{-x^2}" /> は偶関数なので、<InlineMath math="\displaystyle \int_{|x| > \varepsilon}\frac{\varphi(x)}{x}\, dx = 0" /> で、<InlineMath math="\langle \mathrm{pv}\,(1/x), \varphi \rangle = 0" /> である。<InlineMath math="\varphi(x) = xe^{-x^2}" /> では、<InlineMath math="\displaystyle \int e^{-x^2}\, dx = \sqrt{\pi}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">主値 <InlineMath math="\mathrm{pv}\,(1/x)" /> が、緩増加超関数になることを確かめます。同時に、<InlineMath math="\log|x|" /> の微分として表されることも示します。</p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (主値は緩増加超関数)">
                <p><InlineMath math="\mathrm{pv}\,(1/x)" /> は、<InlineMath math="\mathcal{S}'(\mathbb{R})" /> の元で、<InlineMath math="\mathrm{pv}\,\dfrac{1}{x} = \dfrac{d}{dx}\log|x|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi \in \mathcal{S}" /> に対し、<InlineMath math="\displaystyle \int_{|x| > \varepsilon}\frac{\varphi(x)}{x}\, dx = \int_{\varepsilon < |x| < 1}\frac{\varphi(x) - \varphi(0)}{x}\, dx + \int_{|x| \ge 1}\frac{\varphi(x)}{x}\, dx" /> である（<InlineMath math="\displaystyle \int_{\varepsilon < |x| < 1}\frac{dx}{x} = 0" /> による）。第 1 項の被積分関数は、平均値の定理により <InlineMath math="|\varphi'|" /> で押さえられ、有界で、<InlineMath math="\varepsilon \to 0" /> で極限をもち、<InlineMath math="p_{0, 1}(\varphi)" /> で評価される。第 2 項は、<InlineMath math="p_{1, 0}" /> のセミノルムの定数倍で評価される。よって、極限は存在し、連続である。また、<InlineMath math="\log|x|" /> は局所可積分で多項式増大なので <InlineMath math="\mathcal{S}'" /> に属し、<InlineMath math="\displaystyle \langle (\log|x|)', \varphi \rangle = -\displaystyle \int \log|x|\,\varphi'\, dx = \lim_{\varepsilon \to 0}\int_{|x| > \varepsilon}\frac{\varphi}{x}\, dx" />（部分積分で、境界項 <InlineMath math="\log\varepsilon\,(\varphi(\varepsilon) - \varphi(-\varepsilon)) \to 0" />）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、新しい概念を定義します。</p>

            <ContentBox type="definition" title="Definition 3.3-4 (有限部分)">
                <p><InlineMath math="\mathbb{R}" /> 上の<b>有限部分</b>（ゆうげんぶぶん、finite part）<InlineMath math="\mathrm{Pf}\,\dfrac{1}{x^2}" /> を、<InlineMath math="\mathrm{Pf}\,\dfrac{1}{x^2} = -\dfrac{d}{dx}\,\mathrm{pv}\,\dfrac{1}{x}" /> で定める。すなわち、<InlineMath math="\langle \mathrm{Pf}\,x^{-2}, \varphi \rangle = \langle \mathrm{pv}\,x^{-1}, \varphi' \rangle" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-5 (有限部分の値)">
                <p><InlineMath math="\varphi(x) = e^{-x^2}" /> のとき、<InlineMath math="\varphi' = -2xe^{-x^2}" /> なので、<InlineMath math="\langle \mathrm{Pf}\,x^{-2}, \varphi \rangle = \displaystyle \int (-2e^{-x^2})\, dx = -2\sqrt{\pi} < 0" /> である。<InlineMath math="1/x^2 > 0" /> にもかかわらず、値が負になるのは、発散する部分を、定数として捨てたからである。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フーリエ変換</h2>

            <ContentBox type="definition" title="Definition 3.3-5 (緩増加超関数のフーリエ変換)">
                <p><InlineMath math="T \in \mathcal{S}'(\mathbb{R}^n)" /> のフーリエ変換 <InlineMath math="\hat{T}" /> を、次で定める。</p>
                <BlockMath math="\langle \hat{T}, \varphi \rangle = \langle T, \hat{\varphi} \rangle \qquad (\varphi \in \mathcal{S})" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-6 (デルタと定数関数の変換)">
                <p><InlineMath math="\langle \hat{\delta_0}, \varphi \rangle = \hat{\varphi}(0) = \displaystyle \int\varphi\, dx" /> なので、<InlineMath math="\hat{\delta_0} = 1" /> である。<InlineMath math="f = 1" /> では、<InlineMath math="\langle \hat{1}, \varphi \rangle = \displaystyle \int\hat{\varphi}\, d\xi = (2\pi)^n\varphi(0)" />（反転公式）で、<InlineMath math="\hat{1} = (2\pi)^n\delta_0" /> である。また、<InlineMath math="e^{ia \cdot x}" /> の変換は <InlineMath math="(2\pi)^n\delta_a" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">これまでの例では、デルタ関数と定数関数のフーリエ変換を計算しました。次に、主値のフーリエ変換を求めます。この結果は、§4.2 のヒルベルト変換と深く関係します。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.3-1 (<InlineMath math="\mathrm{pv}\,(1/x)" /> のフーリエ変換)</span>}>
                <p><InlineMath math="\mathrm{pv}\,\dfrac{1}{x}" /> のフーリエ変換は、次である。</p>
                <BlockMath math="\widehat{\mathrm{pv}\,\frac{1}{x}}(\xi) = -i\pi\,\operatorname{sgn}\xi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi \in \mathcal{S}" /> とする。<InlineMath math="\displaystyle \langle \widehat{\mathrm{pv}\,x^{-1}}, \varphi \rangle = \lim_{\varepsilon \to 0}\int_{|x| > \varepsilon}\frac{\hat{\varphi}(x)}{x}\, dx" /> である。<InlineMath math="R > \varepsilon" /> で区間を打ち切り、フビニの定理を使うと、次のようになる。</p>
                <BlockMath math="\int_{\varepsilon < |x| < R}\frac{\hat{\varphi}(x)}{x}\, dx = -2i\int_{\mathbb{R}}\varphi(\xi)\int_\varepsilon^R\frac{\sin(x\xi)}{x}\, dx\, d\xi" />
                <p className="mt-2"><InlineMath math="\displaystyle \int_\varepsilon^R\frac{\sin(x\xi)}{x}\, dx = \operatorname{sgn}\xi\int_{\varepsilon|\xi|}^{R|\xi|}\frac{\sin u}{u}\, du" /> で、<InlineMath math="\displaystyle \left|\displaystyle\int_a^b\frac{\sin u}{u}\, du\right| \le C" />（<InlineMath math="a, b" /> によらない）なので、<InlineMath math="\varphi \in L^1" /> に対して優収束定理が使える。<InlineMath math="R \to \infty" /> で <InlineMath math="\displaystyle \int_{\varepsilon|\xi|}^\infty\frac{\sin u}{u}\, du" /> に収束し、その後 <InlineMath math="\varepsilon \to 0" /> で <InlineMath math="\dfrac{\pi}{2}" /> に収束する。よって、極限は <InlineMath math="-2i\cdot\dfrac{\pi}{2}\displaystyle \int\varphi(\xi)\operatorname{sgn}\xi\, d\xi = \langle -i\pi\operatorname{sgn}, \varphi \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 3.3-1 を使い、符号関数のフーリエ変換を求めます。</p>

            <ContentBox type="example" title="Example 3.3-7 (符号関数の変換)">
                <p>Theorem 3.3-1 と、2 回の変換の公式 <InlineMath math="\mathcal{F}^2T = 2\pi\, T(-\,\cdot)" /> から、<InlineMath math="\widehat{\operatorname{sgn}} = -2i\ \mathrm{pv}\,\dfrac{1}{\xi}" /> を得る。実際、<InlineMath math="\mathcal{F}^2\,\mathrm{pv}\,x^{-1} = -2\pi\ \mathrm{pv}\,x^{-1}" /> と <InlineMath math="-i\pi\,\widehat{\operatorname{sgn}}" /> が等しいので、<InlineMath math="\widehat{\operatorname{sgn}} = \dfrac{-2\pi}{-i\pi}\mathrm{pv}\,\xi^{-1} = -2i\ \mathrm{pv}\,\xi^{-1}" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超関数の列の完備性</h2>

            <p className="leading-relaxed">超関数の列が各テスト関数で収束すれば、極限も超関数になります。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.3-2 (<InlineMath math="\mathcal{S}'" /> の列完備性)</span>}>
                <p><InlineMath math="T_k \in \mathcal{S}'" /> とし、すべての <InlineMath math="\varphi \in \mathcal{S}" /> について <InlineMath math="\langle T_k, \varphi \rangle" /> が収束するとする。<InlineMath math="\displaystyle \langle T, \varphi \rangle = \displaystyle \lim_k\langle T_k, \varphi \rangle" /> とおくと、<InlineMath math="T \in \mathcal{S}'" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> は線形である。連続性を示す。各 <InlineMath math="\varphi" /> で <InlineMath math="\{\langle T_k, \varphi \rangle\}_k" /> は有界なので、フレシェ空間に対する一様有界性の原理（4-1 関数解析 の Theorem 11.2-3）により、同程度連続である。すなわち、ある <InlineMath math="C" /> と <InlineMath math="N" /> が存在して、すべての <InlineMath math="k" /> と <InlineMath math="\varphi" /> で <InlineMath math="\displaystyle |\langle T_k, \varphi \rangle| \le C\sum_{|\alpha|, |\beta| \le N}p_{\alpha, \beta}(\varphi)" /> である。<InlineMath math="k \to \infty" /> で、同じ評価が <InlineMath math="T" /> について成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 3.3-2 の列完備性の例として、デルタ関数の和が、<InlineMath math="\mathcal{S}'" /> でディラックの櫛に収束することを見ます。</p>

            <ContentBox type="example" title="Example 3.3-8 (ディラックの櫛と振動する指数関数)">
                <p><InlineMath math="\displaystyle T_N = \displaystyle \sum_{|m| \le N}\delta_m" /> は、<InlineMath math="\mathcal{S}'(\mathbb{R})" /> で、ディラックの櫛 <InlineMath math="\displaystyle \mathrm{III} = \displaystyle \sum_{m \in \mathbb{Z}}\delta_m" /> に収束する。<InlineMath math="\displaystyle \langle T_N, \varphi \rangle = \displaystyle \sum_{|m| \le N}\varphi(m)" /> は、<InlineMath math="\varphi \in \mathcal{S}" /> で絶対収束するからである。また、<InlineMath math="e^{iNx} \to 0" />（<InlineMath math="N \to \infty" />、<InlineMath math="\mathcal{S}'" /> で）である。<InlineMath math="\displaystyle \int e^{iNx}\varphi(x)\, dx = \hat{\varphi}(-N) \to 0" /> だからである。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 2.4-4 のポアソンの和公式は、この記号で、<InlineMath math="\hat{\mathrm{III}} = 2\pi\mathrm{III}" /> と書けます。</p>

            <ContentBox type="remark" title="超関数の理論の歴史と他の空間">
                <p>超関数は、ディラックの形式的な記法から、ソボレフとシュワルツによって、20 世紀半ばに厳密化されました。<InlineMath math="\mathcal{S}'" /> では、フーリエ変換が自由に使え、偏微分方程式の基本解の構成に有効です。他方、<InlineMath math="C_c^\infty" /> をテスト関数とする、より大きな超関数の空間 <InlineMath math="\mathcal{D}'" /> もあります。<InlineMath math="\mathcal{S}'" /> は、そのうち、無限遠での増大が多項式程度のものです。<InlineMath math="\mathcal{D}'" /> とコンパクト台の超関数は、§3.5 で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、緩増加超関数の定義、基本的な演算、そして、フーリエ変換との整合性を確かめました。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>緩増加超関数は、<InlineMath math="\mathcal{S}" /> 上の連続な線形汎関数で、<InlineMath math="L^p" /> 関数、デルタ、多項式増大の関数を含む（Definition 3.3-1）。</li>
                    <li>微分と多項式倍は、双対の式で定義され、<InlineMath math="\mathcal{S}'" /> で連続である（Definition 3.3-2、Proposition 3.3-1）。</li>
                    <li>主値 <InlineMath math="\mathrm{pv}\,(1/x)" /> と有限部分が、<InlineMath math="\mathcal{S}'" /> の元として定まる（Proposition 3.3-2、Definition 3.3-4）。</li>
                    <li>フーリエ変換は、<InlineMath math="\langle \hat{T}, \varphi \rangle = \langle T, \hat{\varphi} \rangle" /> で拡張され、<InlineMath math="\widehat{\mathrm{pv}\,(1/x)} = -i\pi\operatorname{sgn}" /> である（Theorem 3.3-1）。</li>
                    <li>各点収束する超関数の列の極限は、超関数である（Theorem 3.3-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
