import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH72 } from '../figures/Figures';

export default function RestrictionTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed"><InlineMath math="L^1" /> の関数のフーリエ変換は連続で、任意の点での値が定まります。一方、<InlineMath math="L^2" /> の関数のフーリエ変換は、ほとんどすべての点でしか定まらず、測度 0 の集合（たとえば球面）への制限は意味をもちません。では、<InlineMath math="L^p" />（<InlineMath math="1 < p < 2" />）の関数のフーリエ変換は、球面に制限できるでしょうか。これが、フーリエ制限問題です。答えは、球面の曲率に支えられた、<InlineMath math="p" /> に関する条件つきの肯定になります。</p>

            <p className="leading-relaxed">この節では、球面 <InlineMath math="S^{n-1}" /> への制限定理（ステイン・トマスの定理）を、前の節と同じ <InlineMath math="TT^*" /> 論法で証明し、その最良性を、クナップの例で確かめます。証明に必要な、球面上の測度のフーリエ変換の減衰は、<InlineMath math="n = 2" /> ではファン・デル・コルプトの補題で、<InlineMath math="n = 3" /> では具体的な式で示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制限問題と球面測度の減衰</h2>

            <ContentBox type="definition" title="Definition 7.2-1 (制限作用素と拡張作用素)">
                <p><InlineMath math="S = S^{n - 1} \subset \mathbb{R}^n" />（<InlineMath math="n \ge 2" />）を単位球面とし、<InlineMath math="\sigma" /> をその表面測度とする。<InlineMath math="f \in \mathcal{S}(\mathbb{R}^n)" /> に対し、<b>制限作用素</b> <InlineMath math="R" /> を、<InlineMath math="Rf = \hat{f}|_S" /> で定める。<InlineMath math="g \in L^2(\sigma)" /> に対し、<b>拡張作用素</b> <InlineMath math="E" /> を、次で定める。</p>
                <BlockMath math="Eg(x) = \int_Sg(\omega)\,e^{ix\cdot\omega}\, d\sigma(\omega)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (p = 1 の自明な場合)">
                <p><InlineMath math="f \in L^1(\mathbb{R}^n)" /> なら、<InlineMath math="|\hat{f}| \le \|f\|_1" /> なので、<InlineMath math="\|Rf\|_{L^2(\sigma)} \le \sigma(S)^{1/2}\|f\|_1" /> である。<InlineMath math="n = 2" /> では <InlineMath math="\sigma(S) = 2\pi" /> なので、<InlineMath math="\|Rf\|_{L^2(\sigma)} \le \sqrt{2\pi}\,\|f\|_1" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="E" /> は <InlineMath math="R" /> の共役で、<InlineMath math="\langle Rf, g\rangle_{L^2(\sigma)} = \langle f, Eg\rangle" /> が成り立ちます。したがって、制限の評価 <InlineMath math="\|Rf\|_{L^2(\sigma)} \le C\|f\|_p" /> は、拡張の評価 <InlineMath math="\|Eg\|_{p'} \le C\|g\|_{L^2(\sigma)}" /> と同値です。また、<InlineMath math="ER f = f * \hat{\sigma}" /> が成り立ちます。ここで、<InlineMath math="\displaystyle \hat{\sigma}(x) = \displaystyle \int_Se^{-ix\cdot\omega}\, d\sigma(\omega)" /> で、これは偶関数で、実数値です。</p>

            <ContentBox type="lemma" title="Lemma 7.2-1 (ファン・デル・コルプト)">
                <p><InlineMath math="\phi" /> を区間 <InlineMath math="[a, b]" /> 上の実数値の <InlineMath math="C^2" /> 級関数とする。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\phi'" /> が単調で、<InlineMath math="|\phi'| \ge \lambda > 0" /> ならば、<InlineMath math="\displaystyle \left|\int_a^be^{i\phi}\, dt\right| \le \dfrac{3}{\lambda}" /> である。</li>
                    <li><InlineMath math="|\phi''| \ge \lambda > 0" /> ならば、<InlineMath math="\displaystyle \left|\int_a^be^{i\phi}\, dt\right| \le \dfrac{8}{\sqrt{\lambda}}" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第 1 式：<InlineMath math="e^{i\phi} = \dfrac{1}{i\phi'}\dfrac{d}{dt}e^{i\phi}" /> なので、部分積分により、境界項は <InlineMath math="\dfrac{2}{\lambda}" /> 以下で、積分項は <InlineMath math="\displaystyle \int\left|\frac{d}{dt}\frac{1}{\phi'}\right|dt" /> 以下である。<InlineMath math="\phi'" /> は単調で符号が一定なので、<InlineMath math="1/\phi'" /> も単調で、この積分は <InlineMath math="\left|\dfrac{1}{\phi'(b)} - \dfrac{1}{\phi'(a)}\right| \le \dfrac{1}{\lambda}" /> 以下である。よって、全体は <InlineMath math="\dfrac{3}{\lambda}" /> 以下である。</p>
                <p>第 2 式：<InlineMath math="\phi''" /> の符号が一定なので、<InlineMath math="\phi'" /> は単調である。集合 <InlineMath math="\{t : |\phi'(t)| < \sqrt{\lambda}\}" /> は、<InlineMath math="\phi'" /> の変化率が <InlineMath math="\lambda" /> 以上なので、長さ <InlineMath math="\dfrac{2}{\sqrt{\lambda}}" /> 以下の区間である。この上での積分は、自明に <InlineMath math="\dfrac{2}{\sqrt{\lambda}}" /> 以下である。残りは、高々 2 つの区間で、そこでは <InlineMath math="|\phi'| \ge \sqrt{\lambda}" /> で単調なので、第 1 式により、それぞれ <InlineMath math="\dfrac{3}{\sqrt{\lambda}}" /> 以下である。合計は <InlineMath math="\dfrac{8}{\sqrt{\lambda}}" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 7.2-1 を、<InlineMath math="\phi(t) = -r\cos t" /> の振動積分に使って、評価を具体的に導きます。</p>

            <ContentBox type="example" title="Example 7.2-2 (ファン・デル・コルプトの補題の使用)">
                <p><InlineMath math="\phi(t) = -r\cos t" />（<InlineMath math="r > 0" />）、区間 <InlineMath math="[-\pi/4, \pi/4]" /> では、<InlineMath math="\phi''(t) = r\cos t \ge \dfrac{r}{\sqrt{2}}" /> なので、第 2 式により、<InlineMath math="\displaystyle \left|\int_{-\pi/4}^{\pi/4}e^{-ir\cos t}\, dt\right| \le \dfrac{8\cdot2^{1/4}}{\sqrt{r}}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">球面上の測度のフーリエ変換が、無限遠で減衰することは、制限定理の鍵になります。次の命題が、その減衰の速さを与えます。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (球面測度の減衰)">
                <p><InlineMath math="n = 2" /> および <InlineMath math="n = 3" /> では、次が成り立つ。</p>
                <BlockMath math="|\hat{\sigma}(x)| \le C(1 + |x|)^{-(n - 1)/2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 3" />：回転対称性から、<InlineMath math="x = (0, 0, r)" /> としてよい。<InlineMath math="\omega_3 = t" /> とおくと、球面上の面積要素は、<InlineMath math="dt\, d\varphi" /> で、<InlineMath math="\displaystyle \hat{\sigma}(x) = 2\pi\displaystyle \int_{-1}^1e^{-irt}\, dt = \dfrac{4\pi\sin r}{r}" /> である。よって、<InlineMath math="|\hat{\sigma}(x)| \le 4\pi/|x|" /> である。</p>
                <p><InlineMath math="n = 2" />：同様に、<InlineMath math="x = (r, 0)" /> としてよく、<InlineMath math="\displaystyle \hat{\sigma}(x) = \displaystyle \int_0^{2\pi}e^{-ir\cos t}\, dt" /> である。区間を <InlineMath math="[-\pi/4, \pi/4]" />、<InlineMath math="[3\pi/4, 5\pi/4]" />（<InlineMath math="|\phi''| = r|\cos t| \ge r/\sqrt{2}" />）と、残りの 2 つの区間 <InlineMath math="[\pi/4, 3\pi/4]" />、<InlineMath math="[5\pi/4, 7\pi/4]" />（<InlineMath math="|\phi'| = r|\sin t| \ge r/\sqrt{2}" />）に分ける。残りの区間は、<InlineMath math="\sin t" /> の単調な 2 つの区間に分けて、Lemma 7.2-1 を使うと、各区間から <InlineMath math="C/\sqrt{r}" /> 以下を得る。よって、<InlineMath math="|\hat{\sigma}(x)| \le C/\sqrt{r}" /> で、<InlineMath math="r \le 1" /> では、<InlineMath math="|\hat{\sigma}| \le 2\pi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 7.2-1 の減衰を、<InlineMath math="n = 2" /> でのベッセル関数との関係で確かめます。</p>

            <ContentBox type="example" title="Example 7.2-3 (ベッセル関数との関係)">
                <p><InlineMath math="n = 2" /> では、<InlineMath math="\hat{\sigma}(x) = 2\pi J_0(|x|)" />（<InlineMath math="J_0" /> は 0 次のベッセル関数）で、<InlineMath math="|x| \to \infty" /> で、<InlineMath math="J_0(r) \sim \sqrt{\dfrac{2}{\pi r}}\cos\!\left(r - \dfrac{\pi}{4}\right)" /> なので、減衰の指数 <InlineMath math="-1/2" /> は最良である。<InlineMath math="n = 3" /> では、<InlineMath math="\hat{\sigma}(x) = \dfrac{4\pi\sin|x|}{|x|}" /> で、<InlineMath math="|x| = \pi/2" /> で <InlineMath math="\hat{\sigma} = 8" /> である。一般の <InlineMath math="n" /> では、<InlineMath math="\hat{\sigma}(x) = (2\pi)^{n/2}|x|^{-(n - 2)/2}J_{(n - 2)/2}(|x|)" /> で、同じ減衰 <InlineMath math="|x|^{-(n - 1)/2}" /> をもつ。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ステイン・トマスの定理</h2>

            <p className="leading-relaxed">球面測度のフーリエ変換が、遠方で減衰することが、制限定理の鍵です。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (ステイン・トマスの制限定理)">
                <p><InlineMath math="n \ge 2" /> で、<InlineMath math="|\hat{\sigma}(x)| \le C(1 + |x|)^{-(n - 1)/2}" /> が成り立つとする（Proposition 7.2-1 は <InlineMath math="n = 2, 3" />）。<InlineMath math="1 \le p < \dfrac{2(n + 1)}{n + 3}" /> のとき、次が成り立つ。</p>
                <BlockMath math="\|\hat{f}|_S\|_{L^2(\sigma)} \le C\|f\|_{L^p(\mathbb{R}^n)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \in \mathcal{S}" /> に対し、<InlineMath math="\|Rf\|_{L^2(\sigma)}^2 = \langle ERf, f\rangle = \langle f * \hat{\sigma}, f\rangle \le \|f * \hat{\sigma}\|_{p'}\|f\|_p" /> なので、<InlineMath math="\|f * \hat{\sigma}\|_{p'} \le A\|f\|_p" /> を示せばよい。</p>
                <p><InlineMath math="\psi \in C_c^\infty" /> を、<InlineMath math="|x| \le 1" /> で <InlineMath math="1" />、<InlineMath math="|x| \ge 2" /> で <InlineMath math="0" /> とし、<InlineMath math="\psi_0 = \psi" />、<InlineMath math="\psi_j(x) = \psi(2^{-j}x) - \psi(2^{-j + 1}x)" />（<InlineMath math="j \ge 1" />、台は <InlineMath math="2^{j - 1} \le |x| \le 2^{j + 1}" />）とおく。<InlineMath math="\displaystyle \sum_{j \ge 0}\psi_j = 1" /> で、<InlineMath math="K_j = \hat{\sigma}\psi_j" /> とおくと、<InlineMath math="\displaystyle \hat{\sigma} = \sum_jK_j" /> である。</p>
                <p><b><InlineMath math="L^1 \to L^\infty" />：</b> 減衰の仮定から、<InlineMath math="\|K_j\|_\infty \le C2^{-j(n - 1)/2}" /> で、<InlineMath math="\|f * K_j\|_\infty \le C2^{-j(n - 1)/2}\|f\|_1" /> である。</p>
                <p><b><InlineMath math="L^2 \to L^2" />：</b> <InlineMath math="\hat{K_j} = (2\pi)^{-n}\sigma * \hat{\psi_j}" /> で、<InlineMath math="\hat{\psi_j}" /> は、<InlineMath math="2^{jn}\hat{\psi}(2^j\xi)" /> の差である。<InlineMath math="\hat{\psi}" /> がシュワルツ関数なので、<InlineMath math="\sigma" /> の <InlineMath math="r" /> 球の測度が <InlineMath math="Cr^{n - 1}" /> 以下であることを使って、<InlineMath math="|\xi - \omega| \sim 2^{-j + m}" /> の殻に分けると、次を得る。</p>
                <BlockMath math="\|\hat{K_j}\|_\infty \le C\sum_{m \ge 0}2^{jn}2^{-m(n + 1)}\bigl(2^{-j + m}\bigr)^{n - 1} \le C2^j" />
                <p>プランシュレルの等式により、<InlineMath math="\|f * K_j\|_2 \le C2^j\|f\|_2" /> である。</p>
                <p><b>補間：</b> <InlineMath math="\dfrac{1}{p} = \dfrac{1 + \theta}{2}" />、すなわち <InlineMath math="\theta = \dfrac{2}{p} - 1" /> に対し、リース・ソーリンの補間定理（Theorem 1.2-1）により、次を得る。</p>
                <BlockMath math="\begin{aligned}\|f * K_j\|_{p'} &\le C2^{j(1 - \theta) - j\theta(n - 1)/2}\|f\|_p \\ &= C2^{-j\varepsilon}\|f\|_p, \\ \varepsilon &= \frac{\theta(n + 1)}{2} - 1\end{aligned}" />
                <p><InlineMath math="p < \dfrac{2(n + 1)}{n + 3}" /> は、<InlineMath math="\theta > \dfrac{2}{n + 1}" />、すなわち <InlineMath math="\varepsilon > 0" /> と同値である。よって、<InlineMath math="j" /> について足すと、<InlineMath math="\displaystyle \|f * \hat{\sigma}\|_{p'} \le C\sum_j2^{-j\varepsilon}\|f\|_p < \infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.2-1 の指数の範囲を、<InlineMath math="n = 2" /> と <InlineMath math="n = 3" /> で、具体的に求めます。</p>

            <ContentBox type="example" title="Example 7.2-4 (n = 2 と n = 3 の範囲)">
                <p><InlineMath math="n = 2" /> では、<InlineMath math="\dfrac{2(n + 1)}{n + 3} = \dfrac{6}{5}" /> なので、<InlineMath math="1 \le p < \dfrac{6}{5}" /> で、<InlineMath math="\|\hat{f}|_{S^1}\|_{L^2(\sigma)} \le C\|f\|_p" /> である。<InlineMath math="n = 3" /> では、<InlineMath math="\dfrac{8}{6} = \dfrac{4}{3}" /> で、<InlineMath math="1 \le p < \dfrac{4}{3}" /> である。<InlineMath math="p = 6/5" />（<InlineMath math="n = 2" />）での <InlineMath math="\varepsilon = \dfrac{\theta\cdot3}{2} - 1" /> は、<InlineMath math="\theta = \dfrac{2}{p} - 1 = \dfrac{2}{3}" /> で <InlineMath math="0" /> となり、ちょうど境界である。</p>
            </ContentBox>

            <p className="leading-relaxed">制限定理の双対を取ると、球面上の関数から作る波の評価、すなわち拡張定理が得られます。これが次の系です。</p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (拡張定理)">
                <p><InlineMath math="n \ge 2" /> で、<InlineMath math="p' > \dfrac{2(n + 1)}{n - 1}" /> とする。このとき、<InlineMath math="g \in L^2(\sigma)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|Eg\|_{L^{p'}(\mathbb{R}^n)} \le C\|g\|_{L^2(\sigma)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.2-1 の評価は、<InlineMath math="E = R^*" /> の評価と同値である（共役をとる）。<InlineMath math="p'" /> と <InlineMath math="p" /> は共役で、<InlineMath math="p < \dfrac{2(n + 1)}{n + 3}" /> は、<InlineMath math="p' > \dfrac{2(n + 1)}{n - 1}" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この範囲は、これ以上広げられません。次のクナップの例が、それを示します。</p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (クナップの例)">
                <p>評価 <InlineMath math="\|Eg\|_{p'} \le C\|g\|_{L^2(\sigma)}" /> がすべての <InlineMath math="g" /> に対して成り立つならば、<InlineMath math="p' \ge \dfrac{2(n + 1)}{n - 1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e_n = (0, \dots, 0, 1)" /> の近傍の球帽（きゅうぼう）<InlineMath math="C_\delta = \{\omega \in S : |\omega - e_n| < \delta\}" /> と、<InlineMath math="g = \mathbf{1}_{C_\delta}" /> をとる。<InlineMath math="\sigma(C_\delta) \sim \delta^{n - 1}" /> で、<InlineMath math="\|g\|_{L^2(\sigma)} \sim \delta^{(n - 1)/2}" /> である。<InlineMath math="x = (x', x_n)" /> が、<InlineMath math="|x'| \le c\delta^{-1}" />、<InlineMath math="|x_n| \le c\delta^{-2}" />（<InlineMath math="c" /> は小さい定数）を満たすとき、<InlineMath math="\omega = (\omega', \omega_n) \in C_\delta" /> に対し、<InlineMath math="|x\cdot\omega - x_n| \le |x'\cdot\omega'| + |x_n|(1 - \omega_n) \le c\delta^{-1}\delta + c\delta^{-2}\delta^2 \le 2c" /> である。したがって、<InlineMath math="\mathrm{Re}(e^{-ix_n}Eg(x)) \ge \cos(2c)\sigma(C_\delta) \ge \dfrac{1}{2}\sigma(C_\delta)" /> となり、この箱（体積 <InlineMath math="\sim\delta^{-(n + 1)}" />）の上で、<InlineMath math="|Eg| \ge c'\delta^{n - 1}" /> である。よって、次を得る。</p>
                <BlockMath math="C\delta^{(n - 1)/2} \ge \|Eg\|_{p'} \ge c''\delta^{n - 1}\delta^{-(n + 1)/p'}" />
                <p><InlineMath math="\delta \to 0" /> で成り立つためには、<InlineMath math="n - 1 - \dfrac{n + 1}{p'} \ge \dfrac{n - 1}{2}" />、すなわち <InlineMath math="p' \ge \dfrac{2(n + 1)}{n - 1}" /> が必要である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 7.2-2（クナップの例）を、<InlineMath math="n = 2" /> の具体的な数値で見ます。</p>

            <ContentBox type="example" title="Example 7.2-5 (n = 2 のクナップの箱)">
                <p><InlineMath math="n = 2" />、<InlineMath math="\delta = 1/10" />、<InlineMath math="c = 1/10" /> では、箱は <InlineMath math="|x_1| \le 1" />、<InlineMath math="|x_2| \le 10" /> で、<InlineMath math="\omega \in C_\delta" /> に対し、位相の誤差は <InlineMath math="|x_1\omega_1| + |x_2|(1 - \omega_2) \le 0.1 + 10\cdot0.005 = 0.15" /> である。したがって、箱の上で <InlineMath math="|Eg| \ge \cos(0.15)\cdot\sigma(C_\delta) \ge 0.98\cdot0.2 = 0.196" /> である。この例は、<InlineMath math="p' \ge 6" />（<InlineMath math="p \le 6/5" />）が必要であることを示す。</p>
            </ContentBox>

            <Figure label="Figure 7.2-1" caption={<>クナップの例（<InlineMath math="n = 2" />、<InlineMath math="\delta = 1/10" />）。左は、単位円と球帽 <InlineMath math="C_\delta" />（円弧の長さ約 <InlineMath math="0.2" />）。右は、拡張 <InlineMath math="Eg" /> が大きい箱 <InlineMath math="|x_1| \le 1" />、<InlineMath math="|x_2| \le 10" />（Example 7.2-5）。</>}>
                <FigH72 />
            </Figure>

            <ContentBox type="remark" title="制限予想と関連する問題">
                <p>定理の端点 <InlineMath math="p = \dfrac{2(n + 1)}{n + 3}" /> も成り立ち、ステインの解析的補間で示されます。一方、制限予想は、<InlineMath math="L^p \to L^q" /> の評価（<InlineMath math="q" /> が <InlineMath math="L^2" /> でない場合）で、<InlineMath math="p < \dfrac{2n}{n + 1}" /> と <InlineMath math="\dfrac{n + 1}{q} \le \dfrac{n - 1}{p'}" /> のとき、<InlineMath math="\|\hat{f}|_S\|_{L^q(\sigma)} \le C\|f\|_p" /> が成り立つことを主張します。<InlineMath math="n = 2" /> では、フェフェルマンとゼイグムント（1970 年代）が証明し、<InlineMath math="n \ge 3" /> は未解決です。ステイン・トマスの定理は、前の節のストリッカーツ評価の証明で使った <InlineMath math="TT^*" /> 論法と同じ型で、波動方程式、シュレーディンガー方程式の解析（分散型方程式）の基礎になっています。</p>
                <p>次の節では、調和解析の、数論への応用を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、球面への制限定理と、その最良性を調べました。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>制限作用素 <InlineMath math="R" /> と拡張作用素 <InlineMath math="E" /> は共役で、<InlineMath math="ER f = f * \hat{\sigma}" /> である（Definition 7.2-1）。</li>
                    <li>球面測度のフーリエ変換は、<InlineMath math="|\hat{\sigma}(x)| \le C|x|^{-(n - 1)/2}" /> で減衰する（Proposition 7.2-1、<InlineMath math="n = 2" /> はファン・デル・コルプトの補題で証明した）。</li>
                    <li>ステイン・トマスの定理は、<InlineMath math="1 \le p < \dfrac{2(n + 1)}{n + 3}" /> で、<InlineMath math="\|\hat{f}|_S\|_{L^2(\sigma)} \le C\|f\|_p" /> を与える（Theorem 7.2-1、<InlineMath math="TT^*" /> と補間）。</li>
                    <li>この範囲は、クナップの例により最良である（Proposition 7.2-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
