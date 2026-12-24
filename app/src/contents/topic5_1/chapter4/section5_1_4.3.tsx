import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CalderonZygmundKernels() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ヒルベルト変換の積分核 <InlineMath math="1/(\pi x)" /> は、原点で <InlineMath math="|x|^{-1}" /> のように発散し、遠方では <InlineMath math="|x|^{-1}" /> のように減衰しますが、符号が反転する（奇関数）ため、積分が打ち消し合います。この性質を、一般の次元に拡張したものが、カルデロン＝ジグムント核です。この節では、核に対する 2 つの条件（大きさの条件とヘルマンダー条件）を定め、ヒルベルト変換の高次元版であるリース変換を、フーリエ乗数 <InlineMath math="-i\xi_j/|\xi|" /> の作用素として構成します。最後に、リースポテンシャルを導入し、ハーディ＝リトルウッド＝ソボレフの不等式を、極大関数を使って証明します。</p>

            <p className="leading-relaxed">以下の核は、すべて <InlineMath math="\mathbb{R}^n \setminus \{0\}" /> 上で定義された関数で、<InlineMath math="K(x - y)" /> の形で、作用素の積分核になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標準的なカルデロン＝ジグムント核</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (標準的な核)">
                <p><InlineMath math="K : \mathbb{R}^n \setminus \{0\} \to \mathbb{C}" /> が<b>カルデロン＝ジグムント核</b>（標準的な核）であるとは、次の 2 条件を満たすことをいう。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>大きさの条件：<InlineMath math="|K(x)| \le A|x|^{-n}" />（<InlineMath math="x \ne 0" />）。</li>
                    <li>ヘルマンダー条件：すべての <InlineMath math="y \ne 0" /> について、次が成り立つ。</li>
                </ul>
                <BlockMath math="\int_{|x| > 2|y|}|K(x - y) - K(x)|\, dx \le B" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (ヒルベルト変換の核)">
                <p><InlineMath math="n = 1" />、<InlineMath math="K(x) = \dfrac{1}{\pi x}" /> とする。<InlineMath math="|K| = \dfrac{1}{\pi|x|}" /> なので、<InlineMath math="A = 1/\pi" /> である。<InlineMath math="y = 1" /> とすると、<InlineMath math="\displaystyle \int_{|x| > 2}\left|\frac{1}{x - 1} - \frac{1}{x}\right|\frac{dx}{\pi} = \frac{1}{\pi}\int_{|x| > 2}\frac{dx}{|x||x - 1|} = \frac{1}{\pi}(\log 2 + \log\tfrac{3}{2}) = \frac{\log 3}{\pi}" /> である。スケール変換により、同じ値が、すべての <InlineMath math="y" /> で得られる。<InlineMath math="B = \dfrac{\log 3}{\pi} \approx 0.350" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">高次元では、特異積分の核が満たすべき条件を、核そのものの評価に帰着させると扱いやすくなります。次の命題が、その十分条件です。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (勾配条件からの導出)">
                <p><InlineMath math="K \in C^1(\mathbb{R}^n \setminus \{0\})" /> で、<InlineMath math="|K(x)| \le A|x|^{-n}" /> かつ <InlineMath math="|\nabla K(x)| \le A'|x|^{-n-1}" /> ならば、<InlineMath math="K" /> はカルデロン＝ジグムント核である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|x| > 2|y|" /> のとき、<InlineMath math="x" /> と <InlineMath math="x - y" /> を結ぶ線分上で <InlineMath math="|z| \ge |x|/2" /> なので、平均値の定理により <InlineMath math="|K(x - y) - K(x)| \le |y|\,A'(|x|/2)^{-n-1}" /> である。これを積分して、次を得る。</p>
                <BlockMath math="\begin{aligned} &\int_{|x| > 2|y|}|K(x - y) - K(x)|\, dx \\ &\le 2^{n+1}A'|y|\,\sigma_{n-1}\int_{2|y|}^\infty r^{-2}\, dr \\ &= 2^nA'\sigma_{n-1} \end{aligned}" />
                <p>ここで <InlineMath math="\sigma_{n-1}" /> は、単位球面の面積である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 4.3-1 の条件を、リース変換の核に似た形の、べき乗型の核で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-2 (べき乗型の核)">
                <p><InlineMath math="K(x) = x_j/|x|^{n+1}" /> は、<InlineMath math="|K| \le |x|^{-n}" /> で、<InlineMath math="|\nabla K| \le C|x|^{-n-1}" /> なので、Proposition 4.3-1 により、カルデロン＝ジグムント核である。<InlineMath math="n = 1" /> では <InlineMath math="K(x) = x/|x|^2 = 1/x" /> で、ヒルベルト変換の核である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リース変換</h2>

            <p className="leading-relaxed">ヒルベルト変換を、高次元に拡張します。</p>

            <ContentBox type="definition" title="Definition 4.3-2 (リース変換)">
                <p><InlineMath math="j = 1, \dots, n" /> に対し、<InlineMath math="f \in \mathcal{S}(\mathbb{R}^n)" /> の<b>リース変換</b>（Riesz transform）<InlineMath math="R_jf" /> を、次で定める。ここで <InlineMath math="c_n = \dfrac{\Gamma((n + 1)/2)}{\pi^{(n+1)/2}}" /> である。</p>
                <BlockMath math="R_jf(x) = c_n\,\mathrm{pv}\!\int_{\mathbb{R}^n}\frac{x_j - y_j}{|x - y|^{n+1}}f(y)\, dy" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (1 次元の場合)">
                <p><InlineMath math="n = 1" /> では、<InlineMath math="c_1 = \Gamma(1)/\pi = 1/\pi" /> で、<InlineMath math="R_1f(x) = \dfrac{1}{\pi}\mathrm{pv}\displaystyle\int\dfrac{x - y}{|x - y|^2}f(y)\, dy = \dfrac{1}{\pi}\,\mathrm{pv}\int\dfrac{f(y)}{x - y}\, dy" /> で、ヒルベルト変換である。<InlineMath math="n = 3" /> では、<InlineMath math="c_3 = \Gamma(2)/\pi^2 = 1/\pi^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">リース変換は、フーリエ変換の側では、乗数 <InlineMath math="-i\xi_j/|\xi|" /> をかける操作になります。これが次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (リース変換のフーリエ乗数)">
                <p><InlineMath math="f \in \mathcal{S}(\mathbb{R}^n)" /> に対して、次が成り立つ。</p>
                <BlockMath math="\widehat{R_jf}(\xi) = -i\,\frac{\xi_j}{|\xi|}\,\hat{f}(\xi)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k_j(x) = x_j/|x|^{n+1}" /> の（主値超関数としての）変換を求める。<InlineMath math="\mu = (n + 1)/2" /> として、<InlineMath math="\displaystyle |x|^{-(n+1)} = \dfrac{1}{\Gamma(\mu)}\displaystyle \int_0^\infty s^{\mu - 1}e^{-s|x|^2}\, ds" /> と書く。<InlineMath math="x_je^{-s|x|^2}" /> の変換は、<InlineMath math="i\partial_{\xi_j}" /> を、ガウス関数の変換 <InlineMath math="(\pi/s)^{n/2}e^{-|\xi|^2/(4s)}" /> に作用させて、次になる。</p>
                <BlockMath math="\mathcal{F}[x_je^{-s|x|^2}](\xi) = -i\Bigl(\frac{\pi}{s}\Bigr)^{n/2}\frac{\xi_j}{2s}\,e^{-|\xi|^2/(4s)}" />
                <p className="mt-2">テスト関数と対にして、<InlineMath math="s" /> の積分と <InlineMath math="x" /> の積分を交換する（<InlineMath math="k_j" /> は奇関数なので、原点のまわりで打ち消し合い、主値で積分が収束する）。<InlineMath math="s" /> の積分は、<InlineMath math="\displaystyle \int_0^\infty s^{-3/2}e^{-a/s}\, ds = \sqrt{\pi}\,a^{-1/2}" />（<InlineMath math="a = |\xi|^2/4" />）を使って、次のように計算される。</p>
                <BlockMath math="\begin{aligned} \hat{k_j}(\xi) &= \frac{-i\xi_j\pi^{n/2}}{2\Gamma(\mu)}\cdot\frac{2\sqrt{\pi}}{|\xi|} \\ &= -i\,\frac{\pi^{(n+1)/2}}{\Gamma((n + 1)/2)}\,\frac{\xi_j}{|\xi|} \end{aligned}" />
                <p className="mt-2"><InlineMath math="c_n" /> をかけると、主張の乗数を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">乗数が、<InlineMath math="n = 1" /> でヒルベルト変換の乗数と一致することと、乗数の 2 乗の和が 1 になることを確かめます。</p>

            <ContentBox type="example" title="Example 4.3-4 (乗数の確認)">
                <p><InlineMath math="n = 1" /> では、乗数が <InlineMath math="-i\xi/|\xi| = -i\operatorname{sgn}\xi" /> で、Theorem 4.2-1 と一致する。また、<InlineMath math="\displaystyle \sum_{j=1}^n\left(-i\frac{\xi_j}{|\xi|}\right)^2 = -\sum_j\frac{\xi_j^2}{|\xi|^2} = -1" /> なので、<InlineMath math="\displaystyle \sum_jR_j^2 = -\mathrm{Id}" /> である。<InlineMath math="n = 2" /> で <InlineMath math="\xi = (3, 4)" /> のとき、乗数は <InlineMath math="(-3i/5, -4i/5)" /> で、その 2 乗の和は <InlineMath math="-9/25 - 16/25 = -1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">乗数の絶対値が 1 以下なので、リース変換は <InlineMath math="L^2" /> の有界作用素に拡張されます。これが次の系です。</p>

            <ContentBox type="corollary" title={<span>Corollary 4.3-1 (リース変換の <InlineMath math="L^2" /> 有界性)</span>}>
                <p><InlineMath math="R_j" /> は、<InlineMath math="L^2(\mathbb{R}^n)" /> の有界作用素に拡張され、<InlineMath math="\|R_jf\|_2 \le \|f\|_2" /> である。<InlineMath math="\displaystyle \sum_j\|R_jf\|_2^2 = \|f\|_2^2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>プランシュレルの等式と、乗数の大きさ <InlineMath math="|\xi_j|/|\xi| \le 1" />、<InlineMath math="\displaystyle \sum_j\xi_j^2/|\xi|^2 = 1" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 4.3-1 の不等式を、<InlineMath math="n = 1" /> のガウス関数 <InlineMath math="e^{-x^2/2}" /> のリース変換で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-5 (ガウス関数のリース変換)">
                <p><InlineMath math="n = 1" />、<InlineMath math="f = e^{-x^2/2}" /> のとき、<InlineMath math="R_1f" /> の変換は、<InlineMath math="-i\operatorname{sgn}(\xi)\sqrt{2\pi}\,e^{-\xi^2/2}" /> で、これは奇関数である。<InlineMath math="\|R_1f\|_2 = \|f\|_2" />（<InlineMath math="\xi = 0" /> は零集合）である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リースポテンシャルと HLS 不等式</h2>

            <p className="leading-relaxed">次に、べき乗の核による畳み込みを考えます。</p>

            <ContentBox type="definition" title="Definition 4.3-3 (リースポテンシャル)">
                <p><InlineMath math="0 < \alpha < n" /> に対し、<b>リースポテンシャル</b>（Riesz potential）<InlineMath math="I_\alpha f" /> を、次で定める。</p>
                <BlockMath math="I_\alpha f(x) = \int_{\mathbb{R}^n}\frac{f(y)}{|x - y|^{n - \alpha}}\, dy" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-6 (ニュートンポテンシャル)">
                <p><InlineMath math="n = 3" />、<InlineMath math="\alpha = 2" /> では、核は <InlineMath math="|x|^{-1}" /> で、<InlineMath math="u = \dfrac{1}{4\pi}I_2f" /> は、ポアソン方程式 <InlineMath math="-\Delta u = f" /> の解（ニュートンポテンシャル）である。核 <InlineMath math="|x|^{-1}" /> のフーリエ変換は <InlineMath math="4\pi/|\xi|^2" /> で、<InlineMath math="-\Delta" /> の乗数 <InlineMath math="|\xi|^2" /> の逆数と一致する。一般に、<InlineMath math="|x|^{\alpha - n}" /> の変換は、<InlineMath math="|\xi|^{-\alpha}" /> の定数倍である。</p>
            </ContentBox>

            <p className="leading-relaxed">リース・ポテンシャル <InlineMath math="I_\alpha f" /> を、指数を変えて <InlineMath math="L^p" /> から <InlineMath math="L^q" /> への写像として評価します。次の定理は、<InlineMath math="p" /> と <InlineMath math="q" /> の関係を正確に与えます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ハーディ＝リトルウッド＝ソボレフの不等式)">
                <p><InlineMath math="0 < \alpha < n" />、<InlineMath math="1 < p < n/\alpha" /> とし、<InlineMath math="\dfrac{1}{q} = \dfrac{1}{p} - \dfrac{\alpha}{n}" /> とする。このとき、ある <InlineMath math="C = C(n, \alpha, p)" /> が存在して、次が成り立つ。</p>
                <BlockMath math="\|I_\alpha f\|_q \le C\,\|f\|_p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \ge 0" /> としてよい。<InlineMath math="R > 0" /> を固定し、積分を <InlineMath math="|y| < R" /> と <InlineMath math="|y| \ge R" /> に分ける。近い部分は、核 <InlineMath math="|y|^{\alpha - n}\mathbf{1}_{\{|y| < R\}}" /> が、放射状に減少し、<InlineMath math="L^1" /> ノルムが <InlineMath math="\sigma_{n-1}R^\alpha/\alpha" /> なので、Proposition 4.1-1 により <InlineMath math="\dfrac{\sigma_{n-1}}{\alpha}R^\alpha Mf(x)" /> 以下である。遠い部分は、ヘルダーの不等式により、<InlineMath math="\displaystyle \|f\|_p\Bigl(\displaystyle \int_{|y| \ge R}|y|^{(\alpha - n)p'}dy\Bigr)^{1/p'} = C\|f\|_pR^{\alpha - n/p}" /> 以下である（<InlineMath math="\alpha < n/p" /> で積分が収束する）。</p>
                <p className="mt-2"><InlineMath math="R = \bigl(\|f\|_p/Mf(x)\bigr)^{p/n}" /> とすると、<InlineMath math="R^{-n/p}\|f\|_p = Mf(x)" /> なので、2 つの項は等しく、次を得る。</p>
                <BlockMath math="I_\alpha f(x) \le C\,Mf(x)^{1 - \alpha p/n}\,\|f\|_p^{\alpha p/n}" />
                <p className="mt-2"><InlineMath math="(1 - \alpha p/n)q = p" /> なので、両辺を <InlineMath math="q" /> 乗して積分し、Corollary 4.1-1（<InlineMath math="p > 1" />）を使うと、<InlineMath math="\|I_\alpha f\|_q^q \le C\|f\|_p^{\alpha pq/n}\|Mf\|_p^p \le C'\|f\|_p^{\alpha pq/n + p}" /> である。<InlineMath math="\alpha pq/n + p = q" /> なので、<InlineMath math="\|I_\alpha f\|_q \le C\|f\|_p" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.3-2 の指数の関係を、<InlineMath math="n = 3" />、<InlineMath math="\alpha = 2" /> の場合に、具体的な数値で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-7 (指数の組)">
                <p><InlineMath math="n = 3" />、<InlineMath math="\alpha = 2" /> のとき、<InlineMath math="p = 6/5" /> に対して、<InlineMath math="\dfrac{1}{q} = \dfrac{5}{6} - \dfrac{2}{3} = \dfrac{1}{6}" />、<InlineMath math="q = 6" /> である。<InlineMath math="n = 3" />、<InlineMath math="\alpha = 1" /> のときは、<InlineMath math="p = 3/2" /> に対して <InlineMath math="\dfrac{1}{q} = \dfrac{2}{3} - \dfrac{1}{3} = \dfrac{1}{3}" />、<InlineMath math="q = 3" /> である。<InlineMath math="p = n/\alpha" /> では <InlineMath math="q = \infty" /> となり、不等式は成り立たない（端点）。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、この定理とソボレフの不等式の関係を述べます。</p>

            <ContentBox type="remark" title="ソボレフの不等式との関係">
                <p>Theorem 4.3-2 から、ソボレフの不等式 <InlineMath math="\|u\|_{q} \le C\|\nabla u\|_p" />（<InlineMath math="1/q = 1/p - 1/n" />）が従います。実際、乗数を比べると <InlineMath math="\displaystyle |\xi|\hat{u} = \sum_j\bigl(-i\xi_j/|\xi|\bigr)(i\xi_j\hat{u})" /> なので、<InlineMath math="u" /> は、<InlineMath math="I_1" /> の定数倍を、<InlineMath math="\displaystyle \sum_jR_j\partial_ju" /> に作用させたものに等しくなります。また、リース変換は、<InlineMath math="\|\nabla u\|_p \simeq \|(-\Delta)^{1/2}u\|_p" /> のような、<InlineMath math="L^p" /> での微分の評価にも使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、カルデロン＝ジグムント核の定義と、その代表例であるリース変換とリースポテンシャルを調べました。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>カルデロン＝ジグムント核は、大きさの条件とヘルマンダー条件を満たす核で、勾配の評価から従う（Definition 4.3-1、Proposition 4.3-1）。</li>
                    <li>リース変換は、フーリエ乗数 <InlineMath math="-i\xi_j/|\xi|" /> をもつ作用素で、<InlineMath math="L^2" /> で有界である（Theorem 4.3-1、Corollary 4.3-1）。</li>
                    <li>リースポテンシャルは、HLS 不等式により <InlineMath math="L^p" /> から <InlineMath math="L^q" /> へ有界になる（Theorem 4.3-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
