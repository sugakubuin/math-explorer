import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SchwartzSpaceRn() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">3-4 フーリエ解析 では、1 変数の急減少関数の空間 <InlineMath math="\mathcal{S}(\mathbb{R})" /> で、フーリエ変換が自己同型になることを示しました。この章では、多変数の空間 <InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> と、その双対である緩増加超関数の空間 <InlineMath math="\mathcal{S}'(\mathbb{R}^n)" /> を、多重指数を使って体系的に扱います。この節では、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> をセミノルムの族で定義し、フレシェ空間であること、基本的な作用素が連続であること、および <InlineMath math="C_c^\infty" /> が稠密であることを示します。</p>

            <p className="leading-relaxed">多重指数 <InlineMath math="\alpha = (\alpha_1, \dots, \alpha_n) \in \mathbb{Z}_{\ge 0}^n" /> に対し、<InlineMath math="|\alpha| = \alpha_1 + \cdots + \alpha_n" />、<InlineMath math="x^\alpha = x_1^{\alpha_1} \cdots x_n^{\alpha_n}" />、<InlineMath math="\partial^\alpha = \partial_1^{\alpha_1} \cdots \partial_n^{\alpha_n}" /> と書きます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シュワルツ空間とセミノルム</h2>

            <ContentBox type="definition" title="Definition 3.1-1 (シュワルツ空間)">
                <p><InlineMath math="f \in C^\infty(\mathbb{R}^n)" /> が<b>急減少</b>であるとは、すべての多重指数 <InlineMath math="\alpha, \beta" /> について、次の量が有限であることをいう。</p>
                <BlockMath math="p_{\alpha, \beta}(f) = \sup_{x \in \mathbb{R}^n} \bigl|x^\alpha\, \partial^\beta f(x)\bigr|" />
                <p>急減少関数の全体を、<b>シュワルツ空間</b>（Schwartz space）<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> という。<InlineMath math="p_{\alpha, \beta}" /> は、<InlineMath math="\mathcal{S}" /> 上のセミノルムで、これらが定める位相を、<InlineMath math="\mathcal{S}" /> の位相とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (ガウス関数のセミノルム)">
                <p><InlineMath math="n = 1" />、<InlineMath math="f(x) = e^{-x^2}" /> とする。<InlineMath math="f" /> は <InlineMath math="\mathcal{S}(\mathbb{R})" /> に属し、<InlineMath math="p_{0, 0}(f) = 1" />、<InlineMath math="p_{1, 0}(f) = \sup |x e^{-x^2}| = \dfrac{1}{\sqrt{2e}} \approx 0.4289" />（<InlineMath math="x = 1/\sqrt{2}" /> で最大）、<InlineMath math="p_{0, 1}(f) = \sup |2x e^{-x^2}| \approx 0.8578" /> である。多項式とガウス関数の積 <InlineMath math="x^k e^{-|x|^2}" /> も、<InlineMath math="\mathcal{S}" /> に属する。一方、<InlineMath math="(1 + x^2)^{-1}" /> は、<InlineMath math="p_{2, 0} = \infty" /> なので、<InlineMath math="\mathcal{S}" /> に属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">シュワルツ空間が超関数の理論の土台になるのは、微分と多項式の積という 2 つの基本操作が、この空間の中で閉じているからです。この事実を、連続性を含めて述べます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (微分と多項式の積の連続性)">
                <p>各多重指数 <InlineMath math="\gamma" /> に対し、<InlineMath math="f \mapsto \partial^\gamma f" /> と <InlineMath math="f \mapsto x^\gamma f" /> は、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> から自身への連続な線形写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ライプニッツの法則と定義から、<InlineMath math="p_{\alpha, \beta}(\partial_j f) = p_{\alpha, \beta + e_j}(f)" /> である。また、<InlineMath math="x_j f" /> に対しては、<InlineMath math="\partial^\beta(x_j f) = x_j \partial^\beta f + \beta_j \partial^{\beta - e_j} f" /> から、<InlineMath math="p_{\alpha, \beta}(x_j f) \le p_{\alpha + e_j, \beta}(f) + \beta_j\, p_{\alpha, \beta - e_j}(f)" /> である。どちらも、有限個のセミノルムで評価されるので、連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 3.1-1 の関数に微分を作用させて、Proposition 3.1-1 の主張を数値で確かめます。</p>

            <ContentBox type="example" title="Example 3.1-2 (微分の作用)">
                <p>Example 3.1-1 の <InlineMath math="f = e^{-x^2}" /> の導関数は <InlineMath math="f' = -2xe^{-x^2}" /> で、<InlineMath math="p_{0, 0}(f') = p_{0, 1}(f) \approx 0.8578" /> である。また、<InlineMath math="p_{1, 0}(f') = \sup 2x^2 e^{-x^2} = 2/e \approx 0.7358" />（<InlineMath math="x = 1" /> で最大）で、<InlineMath math="p_{1, 1}(f) = p_{1, 0}(f')" /> と等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">位相の性質を調べます。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.1-1 (<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> はフレシェ空間)</span>}>
                <p><InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> は、可算個のセミノルム <InlineMath math="p_{\alpha, \beta}" /> で定まる位相について、距離付け可能で完備な局所凸空間（フレシェ空間）である。位相は、次の距離で与えられる。</p>
                <BlockMath math="\begin{aligned} d(f, g) &= \sum_{k \ge 0} 2^{-k}\, \frac{q_k(f - g)}{1 + q_k(f - g)}, \\ q_k &= \max_{|\alpha|, |\beta| \le k} p_{\alpha, \beta} \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。可算個のセミノルムが点を分離するので、距離付け可能です。完備性は、コーシー列がすべての階数の導関数で一様コーシー列になり、各点収束と一様収束の微分に関する定理から、極限が滑らかで、導関数が導関数の極限になることを使って示します。</p>

            <ContentBox type="proof" title="Proof">
                <p>セミノルムが可算個で、点を分離する（<InlineMath math="p_{0, 0}(f) = 0" /> なら <InlineMath math="f = 0" />）ので、4-1 関数解析 §11.2 により、距離付け可能である。完備性を示す。<InlineMath math="(f_k)" /> をコーシー列とする。すべての <InlineMath math="\alpha, \beta" /> について、<InlineMath math="x^\alpha\partial^\beta f_k" /> は、<InlineMath math="\mathbb{R}^n" /> 上で一様コーシー列で、ある連続関数 <InlineMath math="g_{\alpha, \beta}" /> に一様収束する。<InlineMath math="f = g_{0, 0}" /> とおく。<InlineMath math="\partial_j f_k \to g_{0, e_j}" /> が一様収束なので、各点収束と一様収束の微分に関する定理により、<InlineMath math="f" /> は <InlineMath math="C^1" /> で <InlineMath math="\partial_j f = g_{0, e_j}" /> である。これを繰り返すと、<InlineMath math="f \in C^\infty" /> で <InlineMath math="\partial^\beta f = g_{0, \beta}" /> である。<InlineMath math="x^\alpha\partial^\beta f_k \to x^\alpha g_{0, \beta}" /> から、<InlineMath math="g_{\alpha, \beta} = x^\alpha\partial^\beta f" /> で、<InlineMath math="p_{\alpha, \beta}(f_k - f) \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">セミノルムによる収束を、具体的な関数列で確かめます。</p>

            <ContentBox type="example" title="Example 3.1-3 (収束列の例)">
                <p><InlineMath math="f_k(x) = e^{-x^2}/k" /> は、<InlineMath math="\mathcal{S}(\mathbb{R})" /> で 0 に収束する。<InlineMath math="p_{\alpha, \beta}(f_k) = p_{\alpha, \beta}(f_1)/k \to 0" /> だからである。一方、<InlineMath math="g_k(x) = e^{-(x - k)^2}" /> は、各点では 0 に収束するが、<InlineMath math="p_{0, 0}(g_k) = 1" /> なので、<InlineMath math="\mathcal{S}" /> では 0 に収束しない。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">稠密性</h2>

            <p className="leading-relaxed">次に、コンパクト台をもつ滑らかな関数が、<InlineMath math="\mathcal{S}" /> や <InlineMath math="L^p" /> の中で稠密であることを示します。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (稠密性)">
                <p><InlineMath math="C_c^\infty(\mathbb{R}^n)" /> は、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> で稠密である。また、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> は、<InlineMath math="1 \le p < \infty" /> のとき <InlineMath math="L^p(\mathbb{R}^n)" /> で稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\chi \in C_c^\infty" /> を、<InlineMath math="|x| \le 1" /> で <InlineMath math="1" />、<InlineMath math="|x| \ge 2" /> で <InlineMath math="0" /> となるものとし、<InlineMath math="\chi_R(x) = \chi(x/R)" /> とおく。<InlineMath math="f \in \mathcal{S}" /> に対し、<InlineMath math="f - \chi_R f" /> は <InlineMath math="|x| \ge R" /> でのみ 0 でなく、ライプニッツの法則から、<InlineMath math="R \ge 1" /> のとき、<InlineMath math="x^\alpha\partial^\beta(f - \chi_R f)" /> は、<InlineMath math="|x| \ge R" /> で、<InlineMath math="x^\alpha\partial^\gamma f" />（<InlineMath math="\gamma \le \beta" />）の定数倍の和で評価される。定数は <InlineMath math="R" /> によらない（<InlineMath math="|\partial^\delta\chi_R| \le C_\delta" /> による）。<InlineMath math="|x| \ge R" /> では、<InlineMath math="|x^\alpha\partial^\gamma f(x)| \le R^{-1}\sup |x|^{|\alpha| + 1}|\partial^\gamma f|" /> で、右辺の上限は有限個の <InlineMath math="p_{\alpha', \gamma}(f)" />（<InlineMath math="|\alpha'| = |\alpha| + 1" />）で評価できるので、<InlineMath math="R \to \infty" /> で 0 に近づく。したがって <InlineMath math="\chi_R f \to f" />（<InlineMath math="\mathcal{S}" /> で）である。第 2 の主張は、<InlineMath math="C_c^\infty" /> が <InlineMath math="L^p" /> で稠密であること（コンパクト台をもつ連続関数の稠密性と、近似単位元との畳み込み）から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 3.1-2（稠密性）で使う、コンパクト台をもつ滑らかな関数の代表例を挙げます。</p>

            <ContentBox type="example" title="Example 3.1-4 (バンプ関数)">
                <p><InlineMath math="\varphi(x) = \exp\bigl(-1/(1 - |x|^2)\bigr)" />（<InlineMath math="|x| < 1" />）、<InlineMath math="\varphi(x) = 0" />（<InlineMath math="|x| \ge 1" />）は、<InlineMath math="C_c^\infty(\mathbb{R}^n)" /> に属する。台は単位閉球で、<InlineMath math="\varphi(0) = e^{-1} \approx 0.3679" /> である。<InlineMath math="\varphi_k(x) = k^n \varphi(kx)/c" />（<InlineMath math="c = \int \varphi" />）は、近似単位元で、<InlineMath math="f \in L^p" /> との畳み込みで、<InlineMath math="f" /> を <InlineMath math="C^\infty" /> 関数で近似する。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> が、解析の基本的な作用素に関して閉じた、完備な空間であることがわかりました。</p>

            <ContentBox type="remark" title="シュワルツ空間の別の特徴づけ">
                <p><InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> の位相は、ノルムの族 <InlineMath math="\displaystyle \|f\|_{N} = \displaystyle \sup_{|\beta| \le N} \sup_x (1 + |x|)^N |\partial^\beta f(x)|" />（<InlineMath math="N = 0, 1, 2, \dots" />）でも与えられます。これらは <InlineMath math="\mathcal{S}" /> の位相を同じものに定めます。また、<InlineMath math="\mathcal{S}" /> は、核型空間という良い性質をもち、有界閉集合がコンパクトになるなど、<InlineMath math="\mathbb{R}^n" /> に近い振る舞いをします。次の節では、<InlineMath math="\mathcal{S}" /> 上のフーリエ変換が同型であること（フレシェ空間の同型）を示します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> を、セミノルムの族で定め、基本的な性質を確かめました。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> は、セミノルム <InlineMath math="p_{\alpha, \beta}(f) = \sup|x^\alpha\partial^\beta f|" /> で位相を定めた急減少関数の空間である（Definition 3.1-1）。</li>
                    <li>微分と多項式倍は、<InlineMath math="\mathcal{S}" /> から自身への連続な線形写像である（Proposition 3.1-1）。</li>
                    <li><InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> はフレシェ空間である（Theorem 3.1-1）。</li>
                    <li><InlineMath math="C_c^\infty" /> は <InlineMath math="\mathcal{S}" /> で稠密で、<InlineMath math="\mathcal{S}" /> は <InlineMath math="L^p" /> で稠密である（Proposition 3.1-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
