import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConvolutionOfDistributionsStructure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、緩増加超関数の微分とフーリエ変換を定義しました。この節では、超関数とテスト関数の畳み込みを定義し、それが、滑らかな関数を与えること、フーリエ変換が畳み込みを積に変えることを示します。この畳み込みを使うと、任意の緩増加超関数が、<InlineMath math="\mathcal{S}" /> の関数で近似できること（稠密性）が証明できます。最後に、緩増加超関数が、重み付き <InlineMath math="L^2" /> 関数の有限階の微分の和で書けるという、構造定理を示します。</p>

            <p className="leading-relaxed">ここで扱う畳み込みは、超関数どうしの畳み込みではなく、超関数とテスト関数の畳み込みです。超関数どうしの畳み込みは、台に関する条件が必要で、次の節で扱います。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">乗法子とたたみ込み</h2>

            <ContentBox type="definition" title="Definition 3.4-1 (乗法子)">
                <p><InlineMath math="C^\infty(\mathbb{R}^n)" /> の関数 <InlineMath math="a" /> で、すべての <InlineMath math="\alpha" /> について、ある <InlineMath math="C_\alpha" /> と <InlineMath math="m_\alpha" /> が存在して <InlineMath math="|\partial^\alpha a(x)| \le C_\alpha(1 + |x|)^{m_\alpha}" /> となるものの全体を、<InlineMath math="\mathcal{O}_M" /> で表す。<InlineMath math="a \in \mathcal{O}_M" />、<InlineMath math="T \in \mathcal{S}'" /> に対し、<InlineMath math="aT" /> を <InlineMath math="\langle aT, \varphi \rangle = \langle T, a\varphi \rangle" /> で定める。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.4-1 (<InlineMath math="\mathcal{O}_M" /> の元)</span>}>
                <p>多項式、<InlineMath math="e^{ia \cdot x}" />、<InlineMath math="(1 + |x|^2)^{s}" />（<InlineMath math="s \in \mathbb{R}" />）は、<InlineMath math="\mathcal{O}_M" /> に属する。<InlineMath math="e^{|x|^2}" /> は、微分が多項式増大でないので属さない。<InlineMath math="a \in \mathcal{O}_M" /> ならば、<InlineMath math="\varphi \mapsto a\varphi" /> は <InlineMath math="\mathcal{S}" /> の連続な自己写像で（Proposition 3.1-1 と同様）、<InlineMath math="aT" /> は <InlineMath math="\mathcal{S}'" /> の元である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、新しい概念を定義します。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (超関数とテスト関数の畳み込み)">
                <p><InlineMath math="T \in \mathcal{S}'" />、<InlineMath math="\varphi \in \mathcal{S}" /> に対し、<InlineMath math="T * \varphi" /> を、次で定める。<InlineMath math="\tilde{\varphi}(x) = \varphi(-x)" /> とおく。</p>
                <BlockMath math="(T * \varphi)(x) = \langle T,\ \varphi(x - \cdot)\rangle" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (畳み込みの例)">
                <p><InlineMath math="\delta_a * \varphi(x) = \varphi(x - a)" /> で、特に <InlineMath math="\delta_0 * \varphi = \varphi" /> である。<InlineMath math="H = \mathbf{1}_{[0, \infty)}" /> では、<InlineMath math="\displaystyle (H * \varphi)(x) = \displaystyle \int_0^\infty\varphi(x - y)\, dy = \int_{-\infty}^x\varphi(t)\, dt" /> である。<InlineMath math="f \in L^1" /> のときは、通常の畳み込み <InlineMath math="f * \varphi" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">超関数と関数の畳み込みは、滑らかな関数を与え、微分もきちんと動きます。次の命題が、その基本的な性質です。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (畳み込みの性質)">
                <p><InlineMath math="T \in \mathcal{S}'" />、<InlineMath math="\varphi, \psi \in \mathcal{S}" /> とする。次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="T * \varphi \in C^\infty" /> で、多項式増大であり、<InlineMath math="\partial^\alpha(T * \varphi) = (\partial^\alpha T) * \varphi = T * \partial^\alpha\varphi" /> である。</li>
                    <li><InlineMath math="\langle T * \varphi, \psi \rangle = \langle T, \tilde{\varphi} * \psi \rangle" /> である。</li>
                    <li><InlineMath math="\widehat{T * \varphi} = \hat{\varphi}\,\hat{T}" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>滑らかさと増大度</b>：<InlineMath math="|(T * \varphi)(x)| \le C\sum p_{\alpha, \beta}(\varphi(x - \cdot))" /> で、<InlineMath math="(1 + |y|)^{|\alpha|} \le (1 + |x|)^{|\alpha|}(1 + |x - y|)^{|\alpha|}" /> から、<InlineMath math="p_{\alpha, \beta}(\varphi(x - \cdot)) \le C(1 + |x|)^{|\alpha|}" /> である。よって、多項式増大である。差分商 <InlineMath math="\dfrac{\varphi(x + he_j - \cdot) - \varphi(x - \cdot)}{h}" /> は、<InlineMath math="h \to 0" /> で <InlineMath math="\partial_j\varphi(x - \cdot)" /> に、<InlineMath math="\mathcal{S}" /> で収束する（テイラーの定理と、セミノルムの評価による）。<InlineMath math="T" /> の連続性から、<InlineMath math="\partial_j(T * \varphi) = T * \partial_j\varphi" /> である。また <InlineMath math="\partial_{y_j}[\varphi(x - y)] = -(\partial_j\varphi)(x - y)" /> から、<InlineMath math="T * \partial_j\varphi = (\partial_j T) * \varphi" /> を得る。</p>
                <p className="mt-2"><b>随伴の公式</b>：<InlineMath math="\displaystyle \int\varphi(x - \cdot)\psi(x)\, dx = \tilde{\varphi} * \psi" /> で、この <InlineMath math="\mathcal{S}" /> 値の積分は、リーマン和の <InlineMath math="\mathcal{S}" /> での極限として得られる。<InlineMath math="T" /> は連続な線形汎関数なので、積分と交換でき、<InlineMath math="\langle T * \varphi, \psi \rangle = \displaystyle \int\langle T, \varphi(x - \cdot)\rangle\psi(x)\, dx = \langle T, \tilde{\varphi} * \psi \rangle" /> である。</p>
                <p className="mt-2"><b>フーリエ変換</b>：随伴の公式と <InlineMath math="\hat{\psi}" /> を使うと、<InlineMath math="\langle\widehat{T * \varphi}, \psi \rangle = \langle T * \varphi, \hat{\psi}\rangle = \langle T, \tilde{\varphi} * \hat{\psi}\rangle" /> である。一方、<InlineMath math="\mathcal{F}[\hat{\varphi}\psi] = (2\pi)^{-n}\mathcal{F}\hat{\varphi} * \hat{\psi} = \tilde{\varphi} * \hat{\psi}" />（Proposition 3.2-1 により <InlineMath math="\mathcal{F}\hat{\varphi} = (2\pi)^n\tilde{\varphi}" />）なので、<InlineMath math="\langle T, \tilde{\varphi} * \hat{\psi}\rangle = \langle T, \mathcal{F}[\hat{\varphi}\psi]\rangle = \langle \hat{T}, \hat{\varphi}\psi \rangle = \langle\hat{\varphi}\hat{T}, \psi \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="T = \delta_0" /> の場合に、Proposition 3.4-1 の随伴の公式を確かめます。</p>

            <ContentBox type="example" title="Example 3.4-3 (随伴の公式の確認)">
                <p><InlineMath math="T = \delta_0" /> では、<InlineMath math="\langle\delta_0 * \varphi, \psi\rangle = \displaystyle \int\varphi\psi\, dx" /> で、右辺 <InlineMath math="\langle\delta_0, \tilde{\varphi} * \psi\rangle = (\tilde{\varphi} * \psi)(0) = \displaystyle \int\tilde{\varphi}(-y)\psi(y)\, dy = \int\varphi\psi\, dy" /> と一致する。また、<InlineMath math="\widehat{\delta_0 * \varphi} = \hat{\varphi}" /> は、<InlineMath math="\hat{\delta_0} = 1" /> と整合する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">稠密性</h2>

            <p className="leading-relaxed">畳み込みと、台を小さくする切り落としを組み合わせて、<InlineMath math="\mathcal{S}'" /> の元を、<InlineMath math="\mathcal{S}" /> の関数で近似します。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.4-1 (<InlineMath math="\mathcal{S}" /> の <InlineMath math="\mathcal{S}'" /> での稠密性)</span>}>
                <p><InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> は、<InlineMath math="\mathcal{S}'(\mathbb{R}^n)" /> で、弱 * 位相について（列の意味で）稠密である。すなわち、任意の <InlineMath math="T \in \mathcal{S}'" /> に対し、<InlineMath math="T_k \in C_c^\infty" /> で、<InlineMath math="T_k \to T" />（<InlineMath math="\mathcal{S}'" /> で）となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\rho \in C_c^\infty" />、<InlineMath math="\rho \ge 0" />、<InlineMath math="\displaystyle \int\rho = 1" /> とし、<InlineMath math="\rho_\varepsilon(x) = \varepsilon^{-n}\rho(x/\varepsilon)" /> とする。<InlineMath math="\chi_k(x) = \chi(x/k)" />（Proposition 3.1-2 のカットオフ）として、<InlineMath math="T_k = \chi_k\cdot(T * \rho_{1/k})" /> とおく。Proposition 3.4-1 により <InlineMath math="T * \rho_{1/k} \in C^\infty" /> で多項式増大なので、<InlineMath math="T_k \in C_c^\infty" /> である。<InlineMath math="\varphi \in \mathcal{S}" /> に対し、随伴の公式から、次を得る。</p>
                <BlockMath math="\langle T_k, \varphi\rangle = \langle T * \rho_{1/k}, \chi_k\varphi\rangle = \langle T, \tilde{\rho}_{1/k} * (\chi_k\varphi)\rangle" />
                <p className="mt-2"><InlineMath math="\chi_k\varphi \to \varphi" />（Proposition 3.1-2）で、<InlineMath math="\tilde{\rho}_{1/k} * g \to g" />（<InlineMath math="\mathcal{S}" /> で、<InlineMath math="g \in \mathcal{S}" />）である。後者は、<InlineMath math="\partial^\beta(\tilde{\rho}_\varepsilon * g) = \tilde{\rho}_\varepsilon * \partial^\beta g" /> と、平均値の定理により、<InlineMath math="\displaystyle |x^\alpha(\tilde{\rho}_\varepsilon * g - g)(x)| \le \varepsilon\,C\,\sup_{|y| \le 1}\bigl|x^\alpha\nabla g(x - y)\bigr|" /> が、<InlineMath math="x" /> について一様に <InlineMath math="0" /> に近づくからである。したがって <InlineMath math="\tilde{\rho}_{1/k} * (\chi_k\varphi) \to \varphi" /> で、<InlineMath math="\langle T_k, \varphi\rangle \to \langle T, \varphi \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">デルタ関数を滑らかな関数で近似する様子を、ガウス型の核で確かめます。</p>

            <ContentBox type="example" title="Example 3.4-4 (デルタ関数の近似)">
                <p><InlineMath math="\rho(x) = \dfrac{1}{\sqrt{\pi}}e^{-x^2}" />（<InlineMath math="n = 1" />）とすると、<InlineMath math="\delta_0 * \rho_\varepsilon = \rho_\varepsilon" /> で、<InlineMath math="\rho_\varepsilon = \dfrac{1}{\varepsilon\sqrt{\pi}}e^{-x^2/\varepsilon^2}" /> は、<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="\delta_0" /> に <InlineMath math="\mathcal{S}'" /> で収束する。実際、<InlineMath math="\displaystyle \int\rho_\varepsilon\varphi\, dx = \int\rho(y)\varphi(\varepsilon y)\, dy \to \varphi(0)" /> である。<InlineMath math="\rho_\varepsilon(0) = \dfrac{1}{\varepsilon\sqrt{\pi}}" /> は、<InlineMath math="\varepsilon \to 0" /> で発散する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">構造定理</h2>

            <p className="leading-relaxed">最後に、緩増加超関数が、どれだけ「悪くなりうるか」を、定量的に述べます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (緩増加超関数の構造定理)">
                <p><InlineMath math="T \in \mathcal{S}'(\mathbb{R}^n)" /> とする。ある整数 <InlineMath math="k, m \ge 0" /> と、<InlineMath math="L^2(\mathbb{R}^n)" /> の関数 <InlineMath math="g_\alpha" />（<InlineMath math="|\alpha| \le m" />）が存在して、次の形に書ける（符号は <InlineMath math="g_\alpha" /> に含める）。</p>
                <BlockMath math="T = \sum_{|\alpha| \le m}\partial^\alpha\bigl((1 + |x|^2)^{k/2}\, g_\alpha\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ノルム <InlineMath math="\displaystyle \|\varphi\|_{k, m}^2 = \displaystyle \sum_{|\alpha| \le m}\int(1 + |x|^2)^k|\partial^\alpha\varphi|^2\, dx" /> を考える。<InlineMath math="s > n/2" /> を整数とする。反転公式とコーシー＝シュワルツの不等式、およびプランシュレルの等式により、<InlineMath math="\displaystyle |\psi(x)| \le (2\pi)^{-n}\displaystyle \int|\hat{\psi}|\, d\xi \le C\Bigl(\int(1 + |\xi|^2)^s|\hat{\psi}|^2\, d\xi\Bigr)^{1/2} \le C'\sum_{|\alpha| \le s}\|\partial^\alpha\psi\|_2" /> である。これを <InlineMath math="\psi = x^\gamma\partial^\delta\varphi" /> に使い、ライプニッツの法則を適用すると、すべてのセミノルム <InlineMath math="p_{\gamma, \delta}" /> が、ある <InlineMath math="\|\cdot\|_{k, m}" />（<InlineMath math="k, m" /> は <InlineMath math="\gamma, \delta, s" /> で決まる）で評価される。したがって、<InlineMath math="T" /> の連続性から、ある <InlineMath math="k, m" /> について <InlineMath math="|\langle T, \varphi\rangle| \le C\|\varphi\|_{k, m}" /> である。</p>
                <p className="mt-2">写像 <InlineMath math="J\varphi = \bigl((1 + |x|^2)^{k/2}\partial^\alpha\varphi\bigr)_{|\alpha| \le m}" /> は、<InlineMath math="\mathcal{S}" /> から <InlineMath math="L^2(\mathbb{R}^n)^M" />（<InlineMath math="M" /> は成分の数）への等長写像で、<InlineMath math="T \circ J^{-1}" /> は、像の上の有界な線形汎関数である。ハーン＝バナッハの定理（またはリースの表現定理）により、<InlineMath math="L^2(\mathbb{R}^n)^M" /> 全体の有界汎関数に拡張され、<InlineMath math="\displaystyle \langle T, \varphi\rangle = \displaystyle \sum_\alpha\int g_\alpha(1 + |x|^2)^{k/2}\partial^\alpha\varphi\, dx" />（<InlineMath math="g_\alpha \in L^2" />）と書ける。部分積分（超関数の微分の定義）により、これは主張の形である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 3.4-2（構造定理）の例として、デルタ関数と主値を、微分と通常の関数で書き表します。</p>

            <ContentBox type="example" title="Example 3.4-5 (デルタと主値の表示)">
                <p><InlineMath math="n = 1" /> で、<InlineMath math="\delta = H'" /> である。<InlineMath math="H = (1 + x^2)^{1/2}g" />、<InlineMath math="g = H(1 + x^2)^{-1/2}" /> は、<InlineMath math="\displaystyle \int_0^\infty\frac{dx}{1 + x^2} = \dfrac{\pi}{2} < \infty" /> なので <InlineMath math="L^2" /> に属し、<InlineMath math="\delta = \partial\bigl((1 + x^2)^{1/2}g\bigr)" />（<InlineMath math="k = 1" />、<InlineMath math="m = 1" />）である。同様に、<InlineMath math="\mathrm{pv}\,\dfrac{1}{x} = (\log|x|)'" /> で、<InlineMath math="\log|x| = (1 + x^2)^{1/2}g" />、<InlineMath math="g = \log|x|\,(1 + x^2)^{-1/2}" /> も <InlineMath math="L^2" /> に属する。</p>
            </ContentBox>

            <p className="leading-relaxed">構造定理から、緩増加超関数は、有限階で、多項式的な増大をもつことがわかります。これは、<InlineMath math="\mathcal{S}'" /> の元の局所的な性質を調べるときの、基本的な道具です。</p>

            <ContentBox type="remark" title="超関数の階数とソボレフ空間">
                <p>構造定理の <InlineMath math="L^2" /> を、<InlineMath math="L^p" /> や連続関数に置き換える版もあります（シュワルツの構造定理）。また、<InlineMath math="\|\varphi\|_{k, m}" /> のような、<InlineMath math="L^2" /> ノルムでの微分の評価は、後の章のソボレフ空間 <InlineMath math="H^s" /> の定義（フーリエ変換側の重み <InlineMath math="\langle\xi\rangle^s" />）につながります。階数 <InlineMath math="m" /> と増大の指数 <InlineMath math="k" /> は、<InlineMath math="T" /> で決まり、たとえば <InlineMath math="\delta" /> は <InlineMath math="m = 1" />、<InlineMath math="k = 1" />（Example 3.4-5）、<InlineMath math="\delta'" /> は <InlineMath math="m = 2" /> です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、超関数とテスト関数の畳み込みの基本的な性質、稠密性、そして構造定理を示しました。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="T * \varphi" /> は、滑らかで多項式増大で、フーリエ変換は <InlineMath math="\hat{\varphi}\hat{T}" /> である（Proposition 3.4-1）。</li>
                    <li><InlineMath math="\mathcal{S}" /> の関数は <InlineMath math="\mathcal{S}'" /> で稠密である（Theorem 3.4-1）。</li>
                    <li>緩増加超関数は、重み付き <InlineMath math="L^2" /> 関数の有限階の微分の和で書ける（Theorem 3.4-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
