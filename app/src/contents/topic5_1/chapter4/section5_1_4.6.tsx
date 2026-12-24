import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH46 } from '../figures/Figures';

export default function LittlewoodPaleyMikhlin() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">フーリエ乗数 <InlineMath math="m(\xi)" /> が与える作用素 <InlineMath math="T_mf = \mathcal{F}^{-1}[m\hat{f}]" /> は、<InlineMath math="m" /> が有界であれば <InlineMath math="L^2" /> で有界ですが、<InlineMath math="L^p" />（<InlineMath math="p \ne 2" />）では、<InlineMath math="m" /> の滑らかさが必要です。この節では、その十分条件として、ミフリンの乗数定理を、カルデロン＝ジグムント理論（Theorem 4.4-2）を使って証明します。そのために、フーリエ変換側を二進的な環状領域に分解する、リトルウッド＝ペイリー分解を導入し、<InlineMath math="L^p" /> ノルムを、各周波数帯の関数の二乗和（平方関数）で特徴づけます。</p>

            <p className="leading-relaxed">周波数を <InlineMath math="2^j" /> 程度に局限する操作は、調和解析で繰り返し使われる、標準的な道具です。ここで得られる不等式は、ソボレフ空間やベゾフ空間の定義と、偏微分方程式の評価の基礎になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二進分解と <InlineMath math="L^2" /> の等式</h2>

            <ContentBox type="definition" title="Definition 4.6-1 (リトルウッド＝ペイリー分解)">
                <p><InlineMath math="\varphi \in C_c^\infty(\mathbb{R}^n)" /> を、<InlineMath math="0 \le \varphi \le 1" />、<InlineMath math="|\xi| \le 1" /> で <InlineMath math="\varphi = 1" />、<InlineMath math="|\xi| \ge 2" /> で <InlineMath math="\varphi = 0" /> となる放射状に非増加な関数とし、<InlineMath math="\eta(\xi) = \varphi(\xi) - \varphi(2\xi)" /> とおく。<InlineMath math="\eta" /> は、<InlineMath math="\dfrac{1}{2} \le |\xi| \le 2" /> に台をもち、<InlineMath math="\displaystyle \sum_{j \in \mathbb{Z}}\eta(2^{-j}\xi) = 1" />（<InlineMath math="\xi \ne 0" />）を満たす。<InlineMath math="f \in L^2" /> に対し、<InlineMath math="\Delta_jf = \mathcal{F}^{-1}\bigl[\eta(2^{-j}\xi)\hat{f}(\xi)\bigr]" /> を、周波数 <InlineMath math="2^j" /> 付近の成分という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-1 (分割の確認)">
                <p><InlineMath math="\xi \ne 0" /> のとき、<InlineMath math="N \to \infty" /> で、和 <InlineMath math="\displaystyle \sum_{j=-N}^N\eta(2^{-j}\xi) = \varphi(2^{-N}\xi) - \varphi(2^{N+1}\xi)" /> は、<InlineMath math="1 - 0 = 1" /> に収束する。<InlineMath math="|\xi| = 1.5" /> のとき、<InlineMath math="\eta(2^{-j}\xi) \ne 0" /> となるのは、<InlineMath math="2^{-j}\cdot 1.5 \in (1/2, 2)" />、すなわち <InlineMath math="j = 0" />（引数 <InlineMath math="1.5" />）、<InlineMath math="j = 1" />（引数 <InlineMath math="0.75" />）の 2 つだけで、各点で重なりは高々 2 つである。</p>
            </ContentBox>

            <Figure label="Figure 4.6-1" caption={<>二進分解の台。<InlineMath math="\eta(2^{-j}\xi)" />（<InlineMath math="j = -1, 0, 1, 2" />）の台は、環状領域 <InlineMath math="2^{j-1} \le |\xi| \le 2^{j+1}" /> で、隣り合うものだけが重なる。重なりの部分で、和は 1 になる。</>}>
                <FigH46 />
            </Figure>

            <ContentBox type="theorem" title={<span>Theorem 4.6-1 (<InlineMath math="L^2" /> のリトルウッド＝ペイリーの等式)</span>}>
                <p><InlineMath math="f \in L^2(\mathbb{R}^n)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\frac{1}{2}\|f\|_2^2 \le \sum_{j \in \mathbb{Z}}\|\Delta_jf\|_2^2 \le \|f\|_2^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>プランシュレルの等式により、<InlineMath math="\displaystyle \sum_j\|\Delta_jf\|_2^2 = \dfrac{1}{(2\pi)^n}\int\Bigl(\sum_j\eta(2^{-j}\xi)^2\Bigr)|\hat{f}|^2\, d\xi" /> である。各点で、<InlineMath math="\eta \ge 0" /> の項が高々 2 つで、和が 1 なので、<InlineMath math="\displaystyle \sum_j\eta^2 \le \sum_j\eta = 1" /> と、コーシー＝シュワルツの不等式 <InlineMath math="\displaystyle 1 = \bigl(\sum_j\eta\bigr)^2 \le 2\sum_j\eta^2" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">周波数を、2 のべきの区間で急に切り分けた場合に、Theorem 4.6-1 の等式を確かめます。</p>

            <ContentBox type="example" title="Example 4.6-2 (急な切り分けでの等式)">
                <p>急な切り分け <InlineMath math="\mathbf{1}_{\{2^j \le |\xi| < 2^{j+1}\}}" /> では、直交性から <InlineMath math="\displaystyle \sum_j\|\Delta_jf\|_2^2 = \|f\|_2^2" /> が等号で成り立つ。<InlineMath math="n = 1" />、<InlineMath math="\hat{f}(\xi) = e^{-|\xi|}" /> では、<InlineMath math="\|\Delta_jf\|_2^2 = \dfrac{1}{2\pi}\bigl(e^{-2^{j+1}} - e^{-2^{j+2}}\bigr)" /> で、<InlineMath math="j \in \mathbb{Z}" /> の和は、望遠鏡のように打ち消し合って <InlineMath math="\dfrac{1}{2\pi}" /> になる。これは <InlineMath math="\|f\|_2^2 = \dfrac{1}{2\pi}\displaystyle \int e^{-2|\xi|}d\xi = \dfrac{1}{2\pi}" /> と一致する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ミフリンの乗数定理</h2>

            <p className="leading-relaxed"><InlineMath math="L^p" /> での有界性を示す、次の定理を証明します。</p>

            <ContentBox type="theorem" title="Theorem 4.6-2 (ミフリンの乗数定理)">
                <p><InlineMath math="s = \lfloor n/2\rfloor + 1" /> とし、<InlineMath math="m \in C^s(\mathbb{R}^n \setminus \{0\})" /> が、<InlineMath math="|\alpha| \le s" /> のすべての <InlineMath math="\alpha" /> について、次を満たすとする。</p>
                <BlockMath math="|\partial^\alpha m(\xi)| \le A\,|\xi|^{-|\alpha|} \qquad (\xi \ne 0)" />
                <p>このとき、<InlineMath math="T_mf = \mathcal{F}^{-1}[m\hat{f}]" /> は、<InlineMath math="1 < p < \infty" /> で <InlineMath math="L^p" /> 有界で、<InlineMath math="\|T_mf\|_p \le C_{n, p}A\|f\|_p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m_j(\xi) = m(\xi)\eta(2^{-j}\xi)" /> とし、<InlineMath math="\mu_j(\zeta) = m_j(2^j\zeta) = m(2^j\zeta)\eta(\zeta)" /> とおく。仮定から <InlineMath math="|\partial^\alpha\mu_j| \le C_\alpha A" />（<InlineMath math="j" /> によらない）で、<InlineMath math="\mu_j" /> は、<InlineMath math="\dfrac{1}{2} \le |\zeta| \le 2" /> に台をもつ。<InlineMath math="k_j = \mathcal{F}^{-1}\mu_j" />、<InlineMath math="K_j(x) = 2^{jn}k_j(2^jx)" /> とすると、<InlineMath math="K_j = \mathcal{F}^{-1}m_j" /> である。</p>
                <p className="mt-2"><b>核の評価</b>：プランシュレルの等式から、<InlineMath math="\displaystyle \int|x|^{2s}|k_j|^2dx \le C\sum_{|\alpha| = s}\|\partial^\alpha\mu_j\|_2^2 \le CA^2" /> で、<InlineMath math="\displaystyle \int|k_j|^2 \le CA^2" /> である。コーシー＝シュワルツの不等式と <InlineMath math="2s > n" /> により、<InlineMath math="\|k_j\|_1 \le \Bigl(\displaystyle \int(1 + |x|^2)^{-s}\Bigr)^{1/2}\Bigl(\int(1 + |x|^2)^s|k_j|^2\Bigr)^{1/2} \le CA" /> で、さらに <InlineMath math="R > 0" /> に対して <InlineMath math="\displaystyle \int_{|u| > R}|k_j| \le CAR^{-(s - n/2)}" /> である。<InlineMath math="\partial_{x_l}K_j" /> にも、同じ議論（乗数 <InlineMath math="i\zeta_l\mu_j" />）を使うと、<InlineMath math="\|\nabla K_j\|_1 \le CA\,2^j" /> である。</p>
                <p className="mt-2"><b>ヘルマンダー条件</b>：<InlineMath math="\displaystyle K = \sum_jK_j" />（<InlineMath math="x \ne 0" /> で局所一様収束）とすると、<InlineMath math="y \ne 0" /> に対し、<InlineMath math="2^j|y| \le 1" /> のとき <InlineMath math="\displaystyle \int|K_j(x - y) - K_j(x)|dx \le |y|\|\nabla K_j\|_1 \le CA\,2^j|y|" /> で、<InlineMath math="2^j|y| > 1" /> のとき、<InlineMath math="\displaystyle \int_{|x| > 2|y|}|K_j(x - y) - K_j(x)|dx \le 2\int_{|x| > |y|}|K_j| \le CA\,(2^j|y|)^{-(s - n/2)}" /> である。<InlineMath math="j" /> について和をとると、<InlineMath math="\displaystyle \sum_{2^j|y| \le 1}2^j|y| \le 2" /> と、<InlineMath math="s > n/2" /> による幾何級数の和から、<InlineMath math="\displaystyle \int_{|x| > 2|y|}|K(x - y) - K(x)|dx \le CA" /> を得る。<InlineMath math="T_m" /> は、<InlineMath math="|m| \le A" /> により <InlineMath math="L^2" /> で有界なので、Theorem 4.4-2 により主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.6-2 の条件を満たす乗数の例を挙げます。リース変換の乗数や、0 次斉次な滑らかな関数が、これに当たります。</p>

            <ContentBox type="example" title="Example 4.6-3 (ミフリンの条件を満たす乗数)">
                <p>次は、ミフリンの条件を満たす。(a) <InlineMath math="m(\xi) = \xi_j/|\xi|" />（リース変換）。(b) 0 次斉次な滑らかな関数 <InlineMath math="m(\xi) = \xi_1\xi_2/|\xi|^2" />（<InlineMath math="n = 2" />）。斉次性により <InlineMath math="|\partial^\alpha m| \le C|\xi|^{-|\alpha|}" /> である。(c) 純虚数のべき <InlineMath math="m(\xi) = |\xi|^{i\gamma}" />（<InlineMath math="\gamma \in \mathbb{R}" />）。<InlineMath math="|\partial^\alpha m| \le C(1 + |\gamma|)^{|\alpha|}|\xi|^{-|\alpha|}" /> である。一方、<InlineMath math="m = \mathbf{1}_{\{|\xi| < 1\}}" />（球の指示関数）は、不連続なので条件を満たさない（<InlineMath math="n \ge 2" /> では、<InlineMath math="p \ne 2" /> で <InlineMath math="L^p" /> 有界でないことが、フェフェルマンにより示された）。</p>
            </ContentBox>

            <p className="leading-relaxed">ミフリンの乗数定理を、<InlineMath math="\xi_k\xi_l/|\xi|^2" /> に適用すると、ラプラシアンによる 2 階微分の評価が得られます。これが次の系です。</p>

            <ContentBox type="corollary" title="Corollary 4.6-1 (楕円型評価)">
                <p><InlineMath math="1 < p < \infty" /> に対し、<InlineMath math="f \in \mathcal{S}(\mathbb{R}^n)" /> で、次が成り立つ。</p>
                <BlockMath math="\|\partial_k\partial_lf\|_p \le C_{n, p}\,\|\Delta f\|_p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\widehat{\partial_k\partial_lf} = -\xi_k\xi_l\hat{f}" /> と <InlineMath math="\widehat{\Delta f} = -|\xi|^2\hat{f}" /> から、<InlineMath math="\partial_k\partial_lf = T_m(\Delta f)" />、<InlineMath math="m(\xi) = \xi_k\xi_l/|\xi|^2" /> である。<InlineMath math="m" /> は、0 次斉次で滑らかなので、Theorem 4.6-2 の条件を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="p = 2" /> の場合に、Corollary 4.6-1 の最良定数を、乗数の大きさから求めます。</p>

            <ContentBox type="example" title={<span>Example 4.6-4 (<InlineMath math="p = 2" /> での最良定数)</span>}>
                <p><InlineMath math="p = 2" /> では、乗数の大きさ <InlineMath math="\left|\dfrac{\xi_k\xi_l}{|\xi|^2}\right|" /> の上限が定数で、<InlineMath math="k = l" /> のときは <InlineMath math="1" />、<InlineMath math="k \ne l" /> のときは <InlineMath math="\dfrac{1}{2}" />（<InlineMath math="|\xi_1\xi_2| \le |\xi|^2/2" />）である。したがって、<InlineMath math="n = 2" />、<InlineMath math="f = x_1x_2e^{-|x|^2/2}" /> などで、<InlineMath math="\|\partial_1\partial_2f\|_2 \le \dfrac{1}{2}\|\Delta f\|_2" /> が成り立ち、定数 <InlineMath math="1/2" /> は最良である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リトルウッド＝ペイリーの不等式</h2>

            <p className="leading-relaxed">最後に、<InlineMath math="L^p" /> ノルムを、各周波数帯の関数の二乗和で測ります。まず、乱数符号の和の評価を準備します。</p>

            <ContentBox type="lemma" title="Lemma 4.6-1 (ヒンチンの不等式)">
                <p><InlineMath math="\varepsilon_j = \pm 1" /> を、独立で、確率 <InlineMath math="1/2" /> ずつの確率変数とする。<InlineMath math="1 \le p < \infty" /> に対し、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} c_p\Bigl(\sum_j|a_j|^2\Bigr)^{1/2} &\le \Bigl(\mathbb{E}\Bigl|\sum_j\varepsilon_ja_j\Bigr|^p\Bigr)^{1/p} \\ &\le C_p\Bigl(\sum_j|a_j|^2\Bigr)^{1/2} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a_j" /> は実数としてよい（複素数は実部と虚部に分ける）。<InlineMath math="\displaystyle X = \sum_j\varepsilon_ja_j" /> とおく。<InlineMath math="\displaystyle \mathbb{E}e^{tX} = \prod_j\cosh(ta_j) \le e^{t^2\sum a_j^2/2}" /> から、<InlineMath math="P(|X| > \lambda) \le 2e^{-\lambda^2/(2\sigma^2)}" />（<InlineMath math="\sigma^2 = \sum a_j^2" />）で、これより <InlineMath math="\mathbb{E}|X|^p \le C_p\sigma^p" /> を得る。逆向きは、<InlineMath math="\mathbb{E}X^2 = \sigma^2" /> と、ヘルダーの不等式（<InlineMath math="\|X\|_2 \le \|X\|_p^\theta\|X\|_4^{1-\theta}" />、<InlineMath math="p < 2" /> のとき）と <InlineMath math="\|X\|_4 \le C\|X\|_2" /> から従う。<InlineMath math="p \ge 2" /> では、<InlineMath math="\|X\|_p \ge \|X\|_2 = \sigma" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 4.6-1（ヒンチンの不等式）を、<InlineMath math="p = 4" /> の場合に、直接計算して確かめます。</p>

            <ContentBox type="example" title={<span>Example 4.6-5 (<InlineMath math="p = 4" /> の計算)</span>}>
                <p><InlineMath math="a_1 = a_2 = 1" /> のとき、<InlineMath math="X = \varepsilon_1 + \varepsilon_2" /> は、確率 <InlineMath math="1/4" /> で <InlineMath math="\pm 2" />、確率 <InlineMath math="1/2" /> で <InlineMath math="0" /> である。<InlineMath math="\mathbb{E}X^2 = 2 = \sum a_j^2" />、<InlineMath math="\mathbb{E}X^4 = \dfrac{1}{4}\cdot 16\cdot 2 = 8" /> である。一般に <InlineMath math="\mathbb{E}X^4 = 3\sigma^4 - 2\sum a_j^4" /> で、<InlineMath math="3\cdot 4 - 2\cdot 2 = 8" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">ヒンチンの不等式を使うと、周波数を 2 のべきで切り分けた成分の 2 乗和が、<InlineMath math="f" /> の <InlineMath math="L^p" /> ノルムと同値になることが示せます。これがリトルウッド＝ペイリーの不等式です。</p>

            <ContentBox type="theorem" title="Theorem 4.6-3 (リトルウッド＝ペイリーの不等式)">
                <p><InlineMath math="1 < p < \infty" /> に対し、ある定数 <InlineMath math="c_p, C_p > 0" /> があって、すべての <InlineMath math="f \in L^p(\mathbb{R}^n)" /> で、次が成り立つ。</p>
                <BlockMath math="c_p\|f\|_p \le \Bigl\|\Bigl(\sum_{j \in \mathbb{Z}}|\Delta_jf|^2\Bigr)^{1/2}\Bigr\|_p \le C_p\|f\|_p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>右の不等式</b>：符号 <InlineMath math="\varepsilon = (\varepsilon_j)" /> に対し、<InlineMath math="\displaystyle T_\varepsilon f = \sum_j\varepsilon_j\Delta_jf" /> の乗数 <InlineMath math="\displaystyle m_\varepsilon(\xi) = \sum_j\varepsilon_j\eta(2^{-j}\xi)" /> は、各点で高々 2 項の和で、<InlineMath math="|\partial^\alpha m_\varepsilon(\xi)| \le C_\alpha|\xi|^{-|\alpha|}" /> が <InlineMath math="\varepsilon" /> によらず成り立つ。Theorem 4.6-2 により、<InlineMath math="\|T_\varepsilon f\|_p \le C\|f\|_p" />（<InlineMath math="C" /> は <InlineMath math="\varepsilon" /> によらない）である。ヒンチンの不等式（Lemma 4.6-1）を各 <InlineMath math="x" /> で使い、<InlineMath math="\varepsilon" /> について平均してから <InlineMath math="x" /> で積分すると、次を得る。</p>
                <BlockMath math="\int\Bigl(\sum_j|\Delta_jf|^2\Bigr)^{p/2}dx \le C\,\mathbb{E}\|T_\varepsilon f\|_p^p \le C'\|f\|_p^p" />
                <p className="mt-2"><b>左の不等式</b>：<InlineMath math="\tilde{\eta} = \eta(2\,\cdot) + \eta + \eta(\cdot/2)" /> は、<InlineMath math="\operatorname{supp}\eta" /> 上で 1 なので、<InlineMath math="\tilde{\Delta}_j" /> を同様に定めると、<InlineMath math="\displaystyle \int f\bar{g}\,dx = \sum_j\int\Delta_jf\,\overline{\tilde{\Delta}_jg}\,dx" />（プランシュレルの等式による）である。<InlineMath math="g \in L^{p'}" /> に対し、コーシー＝シュワルツの不等式とヘルダーの不等式を使うと、次を得る。</p>
                <BlockMath math="\Bigl|\int f\bar{g}\Bigr| \le \Bigl\|\Bigl(\sum_j|\Delta_jf|^2\Bigr)^{1/2}\Bigr\|_p\Bigl\|\Bigl(\sum_j|\tilde{\Delta}_jg|^2\Bigr)^{1/2}\Bigr\|_{p'}" />
                <p className="mt-2"><InlineMath math="\tilde{\Delta}_j = \Delta_{j-1} + \Delta_j + \Delta_{j+1}" /> なので、その平方関数は <InlineMath math="g" /> の平方関数の 3 倍以下で、右の不等式により、後者は <InlineMath math="C\|g\|_{p'}" /> 以下である。<InlineMath math="g" /> について上限をとると、左の不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.6-3 の平方関数を、周波数が 1 つの環状領域だけに含まれる場合に計算します。</p>

            <ContentBox type="example" title="Example 4.6-6 (平方関数の計算)">
                <p><InlineMath math="f" /> の周波数が、1 つの環状領域だけに含まれる（<InlineMath math="\hat{f}" /> が <InlineMath math="\{3/4 \le |\xi| \le 1\}" /> に台をもつ）場合、<InlineMath math="\Delta_jf \ne 0" /> となるのは、<InlineMath math="j = 0, 1" /> の 2 つだけで、平方関数 <InlineMath math="(|\Delta_0f|^2 + |\Delta_1f|^2)^{1/2}" /> は、<InlineMath math="f" /> と同程度の大きさをもつ。<InlineMath math="p = 2" /> では、Theorem 4.6-1 により、<InlineMath math="\displaystyle \|S(f)\|_2^2 = \sum_j\|\Delta_jf\|_2^2" /> が <InlineMath math="\|f\|_2^2" /> の <InlineMath math="1/2" /> 倍から 1 倍の間にある。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、リトルウッド＝ペイリー理論が、関数空間の特徴づけにどう使われるかを述べます。</p>

            <ContentBox type="remark" title="関数空間の特徴づけ">
                <p>リトルウッド＝ペイリーの不等式は、ソボレフ空間 <InlineMath math="W^{s, p}" /> やベゾフ空間、トリーベル＝リゾルキン空間の、周波数分解による特徴づけの出発点です。<InlineMath math="\dot{W}^{s, p}" /> のノルムは、<InlineMath math="\displaystyle \Bigl\|\Bigl(\displaystyle \sum_j2^{2js}|\Delta_jf|^2\Bigr)^{1/2}\Bigr\|_p" /> と同値になります。この見方は、非線形偏微分方程式の評価（パラ積分の理論など）で使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、乗数の <InlineMath math="L^p" /> 有界性と、周波数分解による <InlineMath math="L^p" /> ノルムの特徴づけを示しました。</p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二進分解 <InlineMath math="\displaystyle \sum_j\eta(2^{-j}\xi) = 1" /> により、関数を周波数帯に分ける（Definition 4.6-1）。<InlineMath math="L^2" /> では、成分のノルムの二乗和が元のノルムと同値である（Theorem 4.6-1）。</li>
                    <li>ミフリンの乗数定理：<InlineMath math="|\partial^\alpha m| \le A|\xi|^{-|\alpha|}" /> なら <InlineMath math="T_m" /> は <InlineMath math="L^p" /> 有界である（Theorem 4.6-2）。</li>
                    <li>楕円型評価 <InlineMath math="\|\partial_k\partial_lf\|_p \le C\|\Delta f\|_p" /> が成り立つ（Corollary 4.6-1）。</li>
                    <li>リトルウッド＝ペイリーの不等式：<InlineMath math="\displaystyle \|f\|_p \simeq \bigl\|\bigl(\sum_j|\Delta_jf|^2\bigr)^{1/2}\bigr\|_p" />（Theorem 4.6-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
