import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH64 } from '../figures/Figures';

export default function ContinuousWaveletTransform() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の 2 節では、ウェーブレットを、2 のべきの拡大 <InlineMath math="2^j" /> と整数の平行移動 <InlineMath math="k" /> で離散化して、正規直交基底を作りました。この節では、拡大の倍率 <InlineMath math="a" /> と平行移動 <InlineMath math="b" /> を、連続的に動かした変換を調べます。これが連続ウェーブレット変換です。フーリエ変換が、関数を、周波数ごとの波 <InlineMath math="e^{ix\xi}" /> に分解するのに対し、連続ウェーブレット変換は、位置 <InlineMath math="b" /> と尺度 <InlineMath math="a" /> の 2 つのパラメーターで、関数の局所的な振る舞いを調べます。</p>

            <p className="leading-relaxed"><InlineMath math="(a, b) \mapsto |a|^{-1/2}\psi((x - b)/a)" /> は、ax+b 群（§2.1 で扱った、直線 <InlineMath math="\mathbb{R}" /> のアフィン変換 <InlineMath math="x \mapsto ax + b" /> のなす群）の、<InlineMath math="L^2(\mathbb{R})" /> へのユニタリ表現です。この節では、この表現が「二乗可積分」になる条件が、ウェーブレットの許容条件と一致することを示し、プランシュレル型の等式と逆変換の公式を導きます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続ウェーブレット変換と許容条件</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (連続ウェーブレット変換)">
                <p><InlineMath math="\psi \in L^2(\mathbb{R})" /> とする。<InlineMath math="f \in L^2(\mathbb{R})" /> の、<InlineMath math="\psi" /> に関する<b>連続ウェーブレット変換</b>（continuous wavelet transform、CWT）を、<InlineMath math="a \in \mathbb{R}\setminus\{0\}" />、<InlineMath math="b \in \mathbb{R}" /> に対して、次で定める。</p>
                <BlockMath math="W_\psi f(a, b) = \frac{1}{\sqrt{|a|}}\int_{\mathbb{R}}f(x)\,\overline{\psi\!\left(\frac{x - b}{a}\right)}\, dx" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (メキシカンハットによるガウス関数の変換)">
                <p><InlineMath math="\psi(x) = (1 - x^2)e^{-x^2/2}" />（メキシカンハット）、<InlineMath math="f(x) = e^{-x^2/2}" /> とする。フーリエ変換 <InlineMath math="\hat{f}(\xi) = \sqrt{2\pi}e^{-\xi^2/2}" />、<InlineMath math="\hat{\psi}(\xi) = \sqrt{2\pi}\,\xi^2e^{-\xi^2/2}" /> を使って、<InlineMath math="s = 1 + a^2" /> とおくと、次のように書ける。</p>
                <BlockMath math="W_\psi f(a, b) = |a|^{5/2}\sqrt{2\pi}\;s^{-3/2}\left(1 - \frac{b^2}{s}\right)e^{-b^2/(2s)}" />
                <p>たとえば <InlineMath math="b = 0" />、<InlineMath math="a = 1" /> では、<InlineMath math="W_\psi f(1, 0) = \sqrt{2\pi}\,2^{-3/2} = \dfrac{\sqrt{\pi}}{2} \approx 0.886" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>メキシカンハット <InlineMath math="\psi(x) = (1 - x^2)e^{-x^2/2}" /> と、その拡大 <InlineMath math="\psi(x/a)" />（<InlineMath math="a = 1/2, 1, 2" />）。<InlineMath math="\psi(0) = 1" />、零点は <InlineMath math="x = \pm 1" />、極小値は <InlineMath math="\psi(\pm\sqrt{3}) = -2e^{-3/2} \approx -0.446" /> である。</>}>
                <FigH64 />
            </Figure>

            <ContentBox type="definition" title="Definition 6.4-2 (許容条件)">
                <p><InlineMath math="\psi \in L^2(\mathbb{R})" /> が<b>許容的</b>（admissible）であるとは、次が成り立つことをいう。</p>
                <BlockMath math="C_\psi = \int_{\mathbb{R}}\frac{|\hat{\psi}(\xi)|^2}{|\xi|}\, d\xi < \infty" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-2 (メキシカンハットの許容定数)">
                <p>メキシカンハットでは、<InlineMath math="|\hat{\psi}(\xi)|^2 = 2\pi\xi^4e^{-\xi^2}" /> なので、次のように <InlineMath math="C_\psi" /> が求まる。</p>
                <BlockMath math="C_\psi = 2\pi\int_{\mathbb{R}}|\xi|^3e^{-\xi^2}\, d\xi = 4\pi\int_0^\infty\xi^3e^{-\xi^2}\, d\xi = 4\pi\cdot\frac{1}{2} = 2\pi" />
            </ContentBox>

            <p className="leading-relaxed">許容定数が有限であるためには、ウェーブレットの平均が 0 でなければなりません。次の命題が、許容条件と平均値の関係を与えます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (許容条件と平均値)">
                <p><InlineMath math="\psi \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})" /> が許容的ならば、<InlineMath math="\displaystyle \int\psi\, dx = 0" /> である。逆に、<InlineMath math="\displaystyle \int(1 + |x|)|\psi(x)|\, dx < \infty" /> かつ <InlineMath math="\displaystyle \int\psi\, dx = 0" /> ならば、<InlineMath math="\psi" /> は許容的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\psi \in L^1" /> なので、<InlineMath math="\hat{\psi}" /> は連続で、<InlineMath math="\hat{\psi}(0) = \displaystyle \int\psi" /> である。<InlineMath math="\hat{\psi}(0) \neq 0" /> とすると、<InlineMath math="0" /> の近くで <InlineMath math="|\hat{\psi}|^2 \ge c > 0" /> となり、<InlineMath math="\displaystyle \int_{|\xi| < \delta}\frac{c}{|\xi|}\, d\xi = \infty" /> で、<InlineMath math="C_\psi = \infty" /> となる。よって、許容的ならば <InlineMath math="\hat{\psi}(0) = 0" /> である。</p>
                <p>逆に、<InlineMath math="(1 + |x|)\psi \in L^1" /> なら、<InlineMath math="\hat{\psi}" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="|\hat{\psi}'| \le \displaystyle \int|x||\psi|\, dx =: M" /> である。<InlineMath math="\hat{\psi}(0) = 0" /> なので、<InlineMath math="|\hat{\psi}(\xi)| \le M|\xi|" /> で、<InlineMath math="\displaystyle \int_{|\xi| < 1}\frac{|\hat{\psi}|^2}{|\xi|}\, d\xi \le M^2\int_{|\xi| < 1}|\xi|\, d\xi < \infty" /> である。<InlineMath math="|\xi| \ge 1" /> では、<InlineMath math="\displaystyle \int_{|\xi| \ge 1}\frac{|\hat{\psi}|^2}{|\xi|}\, d\xi \le \|\hat{\psi}\|_2^2 < \infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 6.4-1 の平均値の条件を満たさない例として、ガウス関数を調べます。</p>

            <ContentBox type="example" title="Example 6.4-3 (許容的でない例)">
                <p>ガウス関数 <InlineMath math="\psi(x) = e^{-x^2/2}" /> は、<InlineMath math="\displaystyle \int\psi = \sqrt{2\pi} \neq 0" /> なので、許容的でない。実際、<InlineMath math="|\hat{\psi}(\xi)|^2 = 2\pi e^{-\xi^2}" /> で、<InlineMath math="0" /> の近くで <InlineMath math="\displaystyle \int\frac{d\xi}{|\xi|} = \infty" /> となる。一方、ガウス関数の 2 階微分 <InlineMath math="\psi''" />（メキシカンハットの <InlineMath math="-1" /> 倍）は、許容的である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">プランシュレル型の等式と逆変換</h2>

            <p className="leading-relaxed">許容的なウェーブレットに対し、変換は、<InlineMath math="L^2(\mathbb{R})" /> から、ax+b 群上の <InlineMath math="L^2" /> への等長写像（定数倍）になります。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (連続ウェーブレット変換のプランシュレルの等式)">
                <p><InlineMath math="\psi" /> を許容的とする。任意の <InlineMath math="f \in L^2(\mathbb{R})" /> に対し、次が成り立つ。</p>
                <BlockMath math="\int_{\mathbb{R}\setminus\{0\}}\int_{\mathbb{R}}|W_\psi f(a, b)|^2\, db\,\frac{da}{a^2} = C_\psi\|f\|_2^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>固定した <InlineMath math="a" /> に対し、<InlineMath math="W_\psi f(a, \cdot)" /> は、<InlineMath math="f" /> と <InlineMath math="\overline{\psi(-x/a)}|a|^{-1/2}" /> のたたみ込みである。<InlineMath math="\overline{\psi(-x/a)}" /> のフーリエ変換は、<InlineMath math="x = -au" /> の置換により、<InlineMath math="|a|\,\overline{\hat{\psi}(a\xi)}" /> なので、次を得る。</p>
                <BlockMath math="\widehat{W_\psi f(a, \cdot)}(\xi) = |a|^{1/2}\hat{f}(\xi)\,\overline{\hat{\psi}(a\xi)}" />
                <p>プランシュレルの等式 <InlineMath math="\|g\|_2^2 = \dfrac{1}{2\pi}\|\hat{g}\|_2^2" /> により、次を得る。</p>
                <BlockMath math="\int|W_\psi f(a, b)|^2\, db = \frac{|a|}{2\pi}\int|\hat{f}(\xi)|^2|\hat{\psi}(a\xi)|^2\, d\xi" />
                <p>これを <InlineMath math="\dfrac{da}{a^2}" /> で積分し、トネリの定理で順序を入れ替える。各 <InlineMath math="\xi \neq 0" /> に対し、<InlineMath math="\eta = a\xi" /> の置換で、<InlineMath math="\displaystyle \int\frac{|\hat{\psi}(a\xi)|^2}{|a|}\, da = \int\frac{|\hat{\psi}(\eta)|^2}{|\eta|}\, d\eta = C_\psi" /> である。よって、全体は <InlineMath math="\dfrac{C_\psi}{2\pi}\|\hat{f}\|_2^2 = C_\psi\|f\|_2^2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.4-1 の等式を、メキシカンハットとガウス関数で、両辺を計算して確かめます。</p>

            <ContentBox type="example" title="Example 6.4-4 (等式の確認)">
                <p>メキシカンハット（<InlineMath math="C_\psi = 2\pi" />）、<InlineMath math="f(x) = e^{-x^2/2}" />（<InlineMath math="\|f\|_2^2 = \sqrt{\pi}" />）では、右辺は <InlineMath math="2\pi\sqrt{\pi}" /> である。左辺を、Example 6.4-1 の式で計算する。<InlineMath math="b = \sqrt{s}\,t" />（<InlineMath math="s = 1 + a^2" />）と置換し、<InlineMath math="\displaystyle \int(1 - t^2)^2e^{-t^2}\, dt = \dfrac{3\sqrt{\pi}}{4}" /> を使うと、次を得る。</p>
                <BlockMath math="\int|W_\psi f(a, b)|^2\, db = \frac{3\pi\sqrt{\pi}}{2}\cdot\frac{|a|^5}{(1 + a^2)^{5/2}}" />
                <p>これを <InlineMath math="\dfrac{da}{a^2}" /> で積分する。<InlineMath math="\displaystyle \int_0^\infty\frac{a^3}{(1 + a^2)^{5/2}}\, da = \dfrac{1}{2}B\!\left(2, \dfrac{1}{2}\right) = \dfrac{2}{3}" /> で、<InlineMath math="a" /> の正負で 2 倍になるので、全体は <InlineMath math="\dfrac{3\pi\sqrt{\pi}}{2}\cdot2\cdot\dfrac{2}{3} = 2\pi\sqrt{\pi}" /> となり、右辺と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">プランシュレルの等式を、内積の形に書き直すと、元の関数を連続ウェーブレット変換から再構成する公式が得られます。これが次の系です。</p>

            <ContentBox type="corollary" title="Corollary 6.4-1 (再構成公式)">
                <p><InlineMath math="\psi" /> を許容的とする。<InlineMath math="f, g \in L^2(\mathbb{R})" /> に対し、次が成り立つ。</p>
                <BlockMath math="\langle f, g\rangle = \frac{1}{C_\psi}\int_{\mathbb{R}\setminus\{0\}}\int_{\mathbb{R}}W_\psi f(a, b)\,\overline{W_\psi g(a, b)}\, db\,\frac{da}{a^2}" />
                <p>特に、<InlineMath math="f = \dfrac{1}{C_\psi}\displaystyle \iint W_\psi f(a, b)\,|a|^{-1/2}\psi\!\left(\dfrac{\cdot - b}{a}\right)db\,\dfrac{da}{a^2}" /> が、弱い意味で成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.4-1 を、<InlineMath math="f + g" />、<InlineMath math="f + ig" /> などに適用し、分極恒等式 <InlineMath math="\displaystyle \langle f, g\rangle = \dfrac{1}{4}\sum_{k=0}^3i^k\|f + i^kg\|_2^2" /> を使う。変換 <InlineMath math="W_\psi" /> が線形なので、両辺が一致する。後半は、<InlineMath math="\overline{W_\psi g(a, b)} = \langle\pi(a, b)\psi, g\rangle" /> を使って、<InlineMath math="g" /> を任意にとれば得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 6.4-1 を、<InlineMath math="ax + b" /> 群の表現として見直します。</p>

            <ContentBox type="example" title="Example 6.4-5 (ax+b 群の表現としての見方)">
                <p>群 <InlineMath math="G = \{(a, b) : a \neq 0\}" /> に、積 <InlineMath math="(a, b)(a', b') = (aa', b + ab')" /> を入れ、<InlineMath math="\pi(a, b)\psi(x) = |a|^{-1/2}\psi((x - b)/a)" /> とおく。<InlineMath math="\pi" /> は、<InlineMath math="L^2(\mathbb{R})" /> のユニタリ表現で、<InlineMath math="G" /> の左ハール測度は <InlineMath math="db\,da/a^2" /> である。<InlineMath math="W_\psi f(a, b) = \langle f, \pi(a, b)\psi\rangle" /> なので、Theorem 6.4-1 は、<InlineMath math="\pi" /> が二乗可積分な表現で、許容的なベクトル <InlineMath math="\psi" /> があることを述べている。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所的な正則性の検出</h2>

            <p className="leading-relaxed">連続ウェーブレット変換の、<InlineMath math="a \to 0" /> での減衰の速さは、関数の局所的な滑らかさを反映します。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (ヘルダー連続性と減衰)">
                <p><InlineMath math="\psi" /> を、<InlineMath math="\displaystyle \int\psi = 0" /> かつ <InlineMath math="\displaystyle \int|u|^\alpha|\psi(u)|\, du < \infty" /> をみたす関数とし、<InlineMath math="0 < \alpha \le 1" /> とする。<InlineMath math="f" /> が点 <InlineMath math="b" /> で、次の意味でヘルダー連続ならば、</p>
                <BlockMath math="|f(x) - f(b)| \le C|x - b|^\alpha" />
                <p>次が成り立つ。</p>
                <BlockMath math="|W_\psi f(a, b)| \le C\left(\int|u|^\alpha|\psi(u)|\, du\right)|a|^{\alpha + 1/2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \int\overline{\psi((x - b)/a)}\, dx = |a|\,\overline{\int\psi} = 0" /> なので、<InlineMath math="f(x)" /> を <InlineMath math="f(x) - f(b)" /> に置き換えてよい。<InlineMath math="u = (x - b)/a" /> の置換で、次を得る。</p>
                <BlockMath math="\begin{aligned}|W_\psi f(a, b)| &\le |a|^{-1/2}\int C|x - b|^\alpha\left|\psi\!\left(\frac{x - b}{a}\right)\right|dx \\ &= C|a|^{\alpha + 1/2}\int|u|^\alpha|\psi(u)|\, du\end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.4-2 の主張を、<InlineMath math="f(x) = |x|^{1/2}" /> の特異点で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-6 (平方根の特異点)">
                <p><InlineMath math="f(x) = |x|^{1/2}" /> は、<InlineMath math="b = 0" /> で <InlineMath math="\alpha = 1/2" /> のヘルダー連続である。偶関数のウェーブレット <InlineMath math="\psi" /> に対し、<InlineMath math="u = x/a" /> の置換で、<InlineMath math="W_\psi f(a, 0) = |a|^{-1/2}\displaystyle \int|x|^{1/2}\psi(x/a)\, dx = |a|\,c" />、<InlineMath math="c = \displaystyle \int|u|^{1/2}\psi(u)\, du" /> を得る。これは、減衰の指数 <InlineMath math="\alpha + 1/2 = 1" /> と一致する。メキシカンハットでは、<InlineMath math="c = -2^{-1/4}\Gamma(3/4) \approx -1.031" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、連続ウェーブレット変換の離散化について述べます。</p>

            <ContentBox type="remark" title="連続ウェーブレット変換と離散化">
                <p>連続ウェーブレット変換は冗長で、<InlineMath math="(a, b)" /> の 2 次元の情報を、1 次元の関数から作ります。実際の計算では、前の節の離散ウェーブレット変換（<InlineMath math="a = 2^{-j}" />、<InlineMath math="b = k2^{-j}" />）や、その間の格子（フレーム）が使われます。連続変換の利点は、特異点の位置と強さを、<InlineMath math="(a, b)" /> 平面上の「骨格」（変換の極大値の連なり）として視覚化できることで、地震波や心電図などの解析に使われています。</p>
                <p>次の章では、調和解析の、偏微分方程式への応用を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、連続ウェーブレット変換のプランシュレル型の等式と、局所的な正則性との関係を調べました。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続ウェーブレット変換は、<InlineMath math="W_\psi f(a, b) = \langle f, \pi(a, b)\psi\rangle" /> で、許容条件 <InlineMath math="C_\psi < \infty" /> は、<InlineMath math="\int\psi = 0" /> を意味する（Proposition 6.4-1）。</li>
                    <li><InlineMath math="\iint|W_\psi f|^2\,db\,da/a^2 = C_\psi\|f\|_2^2" /> で、<InlineMath math="\langle f, g\rangle" /> の再構成公式が従う（Theorem 6.4-1、Corollary 6.4-1）。</li>
                    <li>点 <InlineMath math="b" /> でのヘルダー指数 <InlineMath math="\alpha" /> は、<InlineMath math="W_\psi f(a, b) = O(|a|^{\alpha + 1/2})" /> を導く（Theorem 6.4-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
