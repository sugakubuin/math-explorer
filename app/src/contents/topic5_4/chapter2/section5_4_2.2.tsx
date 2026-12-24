import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigSphereNodal } from '../figures/Figures';

export default function LaplaceBeltramiSpectrum() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">弦の振動の基本振動数は、弦の長さと張力で決まります。太鼓の膜の振動の固有振動数は、膜の形で決まります。これらの数は、数学的には、ラプラシアンの固有値問題 <InlineMath math="-\Delta\varphi = \lambda\varphi" /> の固有値 <InlineMath math="\lambda" /> です。リーマン多様体上では、ラプラス＝ベルトラミ作用素の固有値の集まり（スペクトル）が、多様体の幾何を反映します。「太鼓の形を、音から聞き分けられるか」という問いは、スペクトルから計量が決まるか、という問題にあたります。</p>

            <p className="leading-relaxed">この節では、閉じたリーマン多様体のラプラス＝ベルトラミ作用素について、スペクトルが離散的で、固有関数が <InlineMath math="L^2" /> の正規直交基底をなすことを、前の節のコンパクト性から証明します。次に、固有値をレイリー商で特徴づけるミニマックス原理を示し、平坦トーラスと球面で、スペクトルを完全に決定します。最後に、固有関数の上界を、ソボレフ空間の評価で与えます。この上界は、次の節の熱核の構成で使います。以下、<InlineMath math="(M, g)" /> は、連結な閉じた <InlineMath math="n" /> 次元リーマン多様体、<InlineMath math="\Delta = \mathrm{div}\,\mathrm{grad}" /> は、ラプラス＝ベルトラミ作用素です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散スペクトル</h2>

            <p className="leading-relaxed">まず、固有値問題の言葉を整理します。ラプラス＝ベルトラミ作用素 <InlineMath math="\Delta" /> は非正の作用素なので（4-7 微分幾何II の Corollary 2.4-1 によるグリーンの公式）、固有値の符号を変えて、非負の数として扱います。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (固有値・固有関数・スペクトル)">
                <p>実数 <InlineMath math="\lambda" /> と、<InlineMath math="0" /> でない <InlineMath math="\varphi \in C^\infty(M)" /> が、次を満たすとき、<InlineMath math="\lambda" /> を<b>固有値（eigenvalue）</b>、<InlineMath math="\varphi" /> を<b>固有関数（eigenfunction）</b>という。</p>
                <BlockMath math="-\Delta\varphi = \lambda\varphi" />
                <p>固有値を重複度（固有空間の次元）の回数だけ並べた列を、<InlineMath math="M" /> の<b>スペクトル（spectrum）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (円周のスペクトル)">
                <p><InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> で、<InlineMath math="\Delta = d^2/d\theta^2" /> である。<InlineMath math="-\varphi'' = \lambda\varphi" /> の周期解は、<InlineMath math="\lambda = m^2" />（<InlineMath math="m = 0, 1, 2, \ldots" />）のときで、<InlineMath math="m = 0" /> では定数、<InlineMath math="m \ge 1" /> では <InlineMath math="\cos m\theta" />、<InlineMath math="\sin m\theta" /> である。したがって、スペクトルは <InlineMath math="0, 1, 1, 4, 4, 9, 9, \ldots" /> である。<InlineMath math="0 \le \lambda \le 10" /> の固有値は、<InlineMath math="0" />（重複度 <InlineMath math="1" />）、<InlineMath math="1, 4, 9" />（重複度 <InlineMath math="2" />）の 7 個である。</p>
            </ContentBox>

            <p className="leading-relaxed">閉多様体の固有値が、実際に離散的で、固有関数が基底をなすことは、レリッヒ＝コンドラショフの定理（Theorem 2.1-2）から導かれます。手続きは、ヒルベルト空間での標準的な方法で、<InlineMath math="-\Delta" /> の逆作用素にあたるコンパクト作用素を作り、コンパクト自己共役作用素のスペクトル定理（4-1 関数解析 の Theorem 9.3-2）を使います。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (スペクトル分解)">
                <p>連結な閉じたリーマン多様体 <InlineMath math="(M, g)" /> に対し、固有値の列</p>
                <BlockMath math="0 = \lambda_0 < \lambda_1 \le \lambda_2 \le \cdots \to \infty" />
                <p>と、対応する固有関数 <InlineMath math="\varphi_j \in C^\infty(M)" /> で、<InlineMath math="\{\varphi_j\}" /> が <InlineMath math="L^2(M)" /> の正規直交基底をなすものが存在する。さらに、次が成り立つ。</p>
                <p>(1) 各固有値の重複度は有限で、<InlineMath math="\lambda_0 = 0" /> の固有空間は定数関数のなす 1 次元の空間である。</p>
                <p>(2) <InlineMath math="\{\varphi_j/\sqrt{1 + \lambda_j}\}" /> は <InlineMath math="H^1(M)" /> の正規直交基底で、<InlineMath math="u \in H^1(M)" /> について、<InlineMath math="c_j = (u, \varphi_j)_{L^2}" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\int_M|\nabla u|^2 = \sum_j\lambda_jc_j^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H^1(M)" /> の内積 <InlineMath math="(u, v)_{H^1} = (u, v)_{L^2} + (\nabla u, \nabla v)_{L^2}" /> をとる。<InlineMath math="f \in L^2" /> に対し、<InlineMath math="v \mapsto (f, v)_{L^2}" /> は <InlineMath math="H^1" /> 上の有界な線形汎関数なので、リースの表現定理により、<InlineMath math="(Tf, v)_{H^1} = (f, v)_{L^2}" />（すべての <InlineMath math="v \in H^1" />）を満たす <InlineMath math="Tf \in H^1" /> がただ 1 つ存在する。<InlineMath math="v = Tf" /> とおくと、<InlineMath math="\|Tf\|_{H^1}^2 = (f, Tf) \le \|f\|_{L^2}\|Tf\|_{L^2} \le \|f\|_{L^2}\|Tf\|_{H^1}" /> なので、<InlineMath math="\|Tf\|_{H^1} \le \|f\|_{L^2}" /> である。したがって、<InlineMath math="T: L^2 \to H^1" /> は有界で、Theorem 2.1-2 により、<InlineMath math="T: L^2 \to L^2" /> はコンパクトである。</p>
                <p><InlineMath math="T" /> は対称である: <InlineMath math="(Tf, g)_{L^2} = (Tg, Tf)_{H^1} = (f, Tg)_{L^2}" />。<InlineMath math="(Tf, f)_{L^2} = \|Tf\|_{H^1}^2 \ge 0" /> で、<InlineMath math="Tf = 0" /> なら、すべての <InlineMath math="v \in H^1" /> について <InlineMath math="(f, v) = 0" /> で、<InlineMath math="H^1" /> は <InlineMath math="L^2" /> で稠密なので <InlineMath math="f = 0" /> である。つまり、<InlineMath math="T" /> は単射である。</p>
                <p>コンパクト自己共役作用素のスペクトル定理（4-1 関数解析 の Theorem 9.3-2）により、<InlineMath math="L^2" /> の正規直交基底 <InlineMath math="\{e_j\}" /> と、<InlineMath math="Te_j = \mu_je_j" />、<InlineMath math="\mu_j > 0" />、<InlineMath math="\mu_j \to 0" /> がある（<InlineMath math="T" /> は単射なので、固有ベクトルが全体を張る）。<InlineMath math="Te_j = \mu_je_j" /> を定義に代入すると、<InlineMath math="\mu_j(e_j, v) + \mu_j(\nabla e_j, \nabla v) = (e_j, v)" /> で、次を得る。</p>
                <BlockMath math="(\nabla e_j, \nabla v)_{L^2} = \lambda_j(e_j, v)_{L^2}, \qquad \lambda_j = \frac{1}{\mu_j} - 1" />
                <p><InlineMath math="v = e_j" /> とおくと、<InlineMath math="\lambda_j = \|\nabla e_j\|^2 \ge 0" /> で、<InlineMath math="\mu_j \to 0" /> より <InlineMath math="\lambda_j \to \infty" /> である。固有値 <InlineMath math="\mu \ne 0" /> の固有空間は有限次元なので、各 <InlineMath math="\lambda_j" /> の重複度は有限である。</p>
                <p>滑らかさ: 座標近傍で、この等式は、<InlineMath math="\Delta" /> を局所座標で表した、滑らかな係数をもつ一様楕円型の方程式の弱形式 <InlineMath math="-\Delta e_j = \lambda_je_j" /> である。5-2 偏微分方程式 の Theorem 2.3-2 を繰り返し適用すると、<InlineMath math="e_j \in H^m_{\mathrm{loc}}" />（すべての <InlineMath math="m" />）で、ソボレフの埋め込み定理（Theorem 2.1-1 (2)）により <InlineMath math="e_j \in C^\infty" /> である。<InlineMath math="\varphi_j = e_j" /> とおく。</p>
                <p>(1) <InlineMath math="\lambda = 0" /> なら <InlineMath math="\|\nabla e\| = 0" /> で、<InlineMath math="e" /> は弱微分が <InlineMath math="0" /> で、Theorem 2.1-3 の証明と同じ議論で定数である。したがって、<InlineMath math="0" /> は固有値で、固有空間は定数関数のなす 1 次元の空間である。<InlineMath math="\lambda_0 = 0" /> に対応する固有ベクトルを <InlineMath math="\varphi_0" /> とすると、他の固有値は <InlineMath math="\lambda_j > 0" /> である。</p>
                <p>(2) <InlineMath math="(\varphi_j, \varphi_k)_{H^1} = (1 + \lambda_j)\delta_{jk}" /> なので、<InlineMath math="\{\varphi_j/\sqrt{1 + \lambda_j}\}" /> は <InlineMath math="H^1" /> の正規直交系である。完全性: <InlineMath math="v \in H^1" /> がすべての <InlineMath math="\varphi_j" /> と <InlineMath math="H^1" /> で直交するなら、<InlineMath math="(1 + \lambda_j)(v, \varphi_j)_{L^2} = 0" /> で、<InlineMath math="(v, \varphi_j)_{L^2} = 0" /> がすべての <InlineMath math="j" /> で成り立つので、<InlineMath math="v = 0" /> である。パーセバルの等式から <InlineMath math="\|u\|_{H^1}^2 = \sum(1 + \lambda_j)c_j^2" /> で、<InlineMath math="\|u\|_{L^2}^2 = \sum c_j^2" /> を引くと、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円周の関数を、固有関数で展開して、定理の等式を確かめてみましょう。</p>

            <ContentBox type="example" title="Example 2.2-2 (円周での展開と等式の確認)">
                <p><InlineMath math="S^1" /> で、<InlineMath math="f(\theta) = |\theta|" />（<InlineMath math="-\pi \le \theta \le \pi" />）は連続で周期的なので、<InlineMath math="H^1(S^1)" /> に属する。フーリエ展開は <InlineMath math="\displaystyle f = \dfrac{\pi}{2} - \dfrac{4}{\pi}\displaystyle\sum_{k \text{ 奇数}}\dfrac{\cos k\theta}{k^2}" /> である。正規化した固有関数 <InlineMath math="\cos k\theta/\sqrt{\pi}" /> に関する係数は <InlineMath math="c_k = -\dfrac{4\sqrt{\pi}}{\pi k^2}" />（<InlineMath math="k" /> 奇数）で、<InlineMath math="\lambda_kc_k^2 = k^2 \cdot \dfrac{16}{\pi k^4} = \dfrac{16}{\pi k^2}" /> である。</p>
                <p><InlineMath math="\displaystyle\sum_{k \text{ 奇数}}\frac{1}{k^2} = \frac{\pi^2}{8}" /> より、<InlineMath math="\displaystyle\sum_j\lambda_jc_j^2 = \frac{16}{\pi}\cdot\frac{\pi^2}{8} = 2\pi" /> である。一方、<InlineMath math="\displaystyle\int_{-\pi}^\pi|f'|^2 = 2\pi" /> で、Theorem 2.2-1 (2) の等式が確かめられる。</p>
                <p>なお、<InlineMath math="g(\theta) = \theta" />（<InlineMath math="-\pi < \theta < \pi" />）は、<InlineMath math="\pm\pi" /> で値が合わず周期的でないので <InlineMath math="H^1(S^1)" /> に属さず、実際に <InlineMath math="\sum\lambda_jc_j^2 = \sum 4\pi = \infty" /> となる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ミニマックス原理</h2>

            <p className="leading-relaxed">固有値は、微分方程式を解かなくても、「レイリー商」という積分の最小値として特徴づけられます。5-2 偏微分方程式 の Theorem 2.5-2（領域でのディリクレ固有値）と同じ考え方で、多様体上で示します。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (レイリー商とミニマックス原理)">
                <p><InlineMath math="u \in H^1(M)\setminus\{0\}" /> に対し、レイリー商（Rayleigh quotient）を次で定める。</p>
                <BlockMath math="R(u) = \frac{\displaystyle\int_M|\nabla u|^2\,\mathrm{vol}_g}{\displaystyle\int_Mu^2\,\mathrm{vol}_g}" />
                <p>このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="\lambda_k = \displaystyle\min\{R(u) : u \in H^1\setminus\{0\},\ u \perp \varphi_0, \ldots, \varphi_{k-1}\}" /> で、最小値は <InlineMath math="\varphi_k" /> でとられる。</p>
                <p>(2) <InlineMath math="\displaystyle \lambda_k = \displaystyle\min_{\dim E = k+1}\ \max_{u \in E\setminus\{0\}}R(u)" /> である。ここで、<InlineMath math="E" /> は <InlineMath math="H^1(M)" /> の <InlineMath math="(k+1)" /> 次元部分空間を動く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u = \sum c_j\varphi_j" /> とすると、Theorem 2.2-1 (2) により、<InlineMath math="R(u) = \dfrac{\sum\lambda_jc_j^2}{\sum c_j^2}" /> である。</p>
                <p>(1) <InlineMath math="u \perp \varphi_0, \ldots, \varphi_{k-1}" /> なら、<InlineMath math="c_j = 0" />（<InlineMath math="j < k" />）で、<InlineMath math="\lambda_j \ge \lambda_k" />（<InlineMath math="j \ge k" />）より、<InlineMath math="\sum\lambda_jc_j^2 \ge \lambda_k\sum c_j^2" /> で、<InlineMath math="R(u) \ge \lambda_k" /> である。<InlineMath math="u = \varphi_k" /> で等号が成り立つ。</p>
                <p>(2) <InlineMath math="\dim E = k+1" /> とする。<InlineMath math="E" /> から、条件 <InlineMath math="(u, \varphi_0) = \cdots = (u, \varphi_{k-1}) = 0" />（<InlineMath math="k" /> 個の線形条件）を満たす <InlineMath math="0" /> でない元 <InlineMath math="u" /> がとれる。(1) により、<InlineMath math="R(u) \ge \lambda_k" /> なので、<InlineMath math="\displaystyle \max_ER \ge \lambda_k" /> である。<InlineMath math="E = \mathrm{span}\{\varphi_0, \ldots, \varphi_k\}" /> では、<InlineMath math="\displaystyle \max_ER = \lambda_k" /> である（<InlineMath math="R \le \lambda_k" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の例で、レイリー商の値を計算して、固有値と比べてみましょう。</p>

            <ContentBox type="example" title="Example 2.2-3 (球面でのレイリー商)">
                <p>単位球面 <InlineMath math="S^2" /> で、<InlineMath math="z" /> を高さ関数（<InlineMath math="-1 \le z \le 1" />）とする。面積要素は <InlineMath math="dA = dz\,d\phi" />（<InlineMath math="0 \le \phi \le 2\pi" />、アルキメデスの定理）で、<InlineMath math="|\nabla z|^2 = 1 - z^2" /> である。<InlineMath math="\displaystyle\int|\nabla z|^2\,dA = 2\pi\int_{-1}^1(1 - z^2)\,dz = \frac{8\pi}{3}" />、<InlineMath math="\displaystyle\int z^2\,dA = \frac{4\pi}{3}" /> なので、<InlineMath math="R(z) = 2" /> である。これは第 1 固有値 <InlineMath math="\lambda_1 = 2" /> で、<InlineMath math="z" /> はその固有関数である（Example 1.2-5）。</p>
                <p>次に、<InlineMath math="u = z^2 - \tfrac13" />（定数関数と直交する）をとる。<InlineMath math="|\nabla u|^2 = 4z^2(1 - z^2)" /> で、<InlineMath math="\displaystyle\int|\nabla u|^2\,dA = 2\pi\int_{-1}^14z^2(1 - z^2)\,dz = \frac{32\pi}{15}" />、<InlineMath math="\displaystyle\int u^2\,dA = 2\pi\int_{-1}^1\Bigl(z^2 - \frac13\Bigr)^2\,dz = \frac{16\pi}{45}" /> で、<InlineMath math="R(u) = 6" /> である。これは、<InlineMath math="l = 2" /> の固有値 <InlineMath math="l(l+1) = 6" /> に等しく、<InlineMath math="u" /> は <InlineMath math="l = 2" /> の球面調和関数（Proposition 2.2-2 の <InlineMath math="H_2" /> の元）である。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>Example 2.2-3 の <InlineMath math="S^2" /> の固有関数 <InlineMath math="z" />（<InlineMath math="l = 1" />、固有値 <InlineMath math="2" />）と <InlineMath math="z^2 - 1/3" />（<InlineMath math="l = 2" />、固有値 <InlineMath math="6" />）の符号。節（符号が変わる境界）は、<InlineMath math="z" /> では赤道 <InlineMath math="z = 0" />、<InlineMath math="z^2 - 1/3" /> では緯線 <InlineMath math="z = \pm 1/\sqrt{3}" /> である。</>}>
                <FigSphereNodal />
            </Figure>

            <p className="leading-relaxed">次に、スペクトルを具体的に決定できる、2 つの例を調べます。どちらも、固有関数を、座標を使って書き下せる、対称性の高い多様体です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平坦トーラスと球面のスペクトル</h2>

            <p className="leading-relaxed">平坦トーラスでは、スペクトルは、格子点の長さの 2 乗で与えられます。固有関数は、フーリエ級数の基底です。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (平坦トーラスのスペクトル)">
                <p><InlineMath math="T^n = \mathbb{R}^n/(2\pi\mathbb{Z})^n" />（平坦計量）の固有値は、<InlineMath math="|m|^2" />（<InlineMath math="m \in \mathbb{Z}^n" />）で、固有関数は <InlineMath math="e^{im\cdot x}" /> である。固有値 <InlineMath math="\lambda" /> の重複度は、<InlineMath math="|m|^2 = \lambda" /> を満たす <InlineMath math="m \in \mathbb{Z}^n" /> の個数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta e^{im\cdot x} = -|m|^2e^{im\cdot x}" /> なので、<InlineMath math="e^{im\cdot x}" /> は固有値 <InlineMath math="|m|^2" /> の固有関数である。これらは、<InlineMath math="L^2(T^n)" /> の完全直交系をなす（3-4 フーリエ解析 のフーリエ級数の完全性）。固有関数が、ほかの固有値 <InlineMath math="\lambda \notin \{|m|^2\}" /> をもつなら、すべての <InlineMath math="e^{im\cdot x}" /> と直交して <InlineMath math="0" /> になるので、固有値は <InlineMath math="|m|^2" /> に限られる。同じ固有値の固有空間は、<InlineMath math="|m|^2 = \lambda" /> を満たす <InlineMath math="e^{im\cdot x}" /> で張られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、長方形のトーラスも含めて、固有値を具体的に並べてみましょう。</p>

            <ContentBox type="example" title="Example 2.2-4 (正方形トーラスの固有値)">
                <p><InlineMath math="T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2" /> では、<InlineMath math="\lambda = m_1^2 + m_2^2" /> である。小さい値から、<InlineMath math="\lambda = 0" />（重複度 <InlineMath math="1" />）、<InlineMath math="1" />（<InlineMath math="(\pm1, 0), (0, \pm1)" /> の <InlineMath math="4" />）、<InlineMath math="2" />（<InlineMath math="(\pm1, \pm1)" /> の <InlineMath math="4" />）、<InlineMath math="4" />（<InlineMath math="(\pm2, 0), (0, \pm2)" /> の <InlineMath math="4" />）、<InlineMath math="5" />（<InlineMath math="(\pm1, \pm2), (\pm2, \pm1)" /> の <InlineMath math="8" />）、<InlineMath math="8" />（<InlineMath math="4" />）、<InlineMath math="9" />（<InlineMath math="4" />）、<InlineMath math="10" />（<InlineMath math="8" />）である。したがって、<InlineMath math="\lambda_1 = \lambda_2 = \lambda_3 = \lambda_4 = 1" /> で、<InlineMath math="\lambda_5 = \cdots = \lambda_8 = 2" /> である。</p>
                <p>長方形トーラス <InlineMath math="\mathbb{R}/2\pi\mathbb{Z} \times \mathbb{R}/2\pi b\mathbb{Z}" />（<InlineMath math="b > 1" />）では、固有値は <InlineMath math="m_1^2 + m_2^2/b^2" /> で、<InlineMath math="\lambda_1 = 1/b^2" /> となる。細長いトーラスほど、第 1 固有値が小さい。</p>
            </ContentBox>

            <p className="leading-relaxed">球面のスペクトルを決めるには、斉次多項式の調和な部分を、ラプラシアンの固有関数として使います。そのための代数的な補題を、先に示します。<InlineMath math="\mathcal{P}_l" /> を、<InlineMath math="N = n+1" /> 変数の <InlineMath math="l" /> 次斉次多項式の空間、<InlineMath math="\mathcal{H}_l = \{P \in \mathcal{P}_l : \Delta_{\mathbb{R}^N}P = 0\}" /> を、調和な <InlineMath math="l" /> 次斉次多項式の空間とします。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (斉次多項式の調和分解)">
                <p><InlineMath math="l \ge 2" /> に対し、次の直和分解が成り立つ。</p>
                <BlockMath math="\mathcal{P}_l = \mathcal{H}_l \oplus |x|^2\mathcal{P}_{l-2}" />
                <p>特に、<InlineMath math="\dim\mathcal{H}_l = \dbinom{n+l}{l} - \dbinom{n+l-2}{l-2}" /> で、<InlineMath math="\mathcal{P}_l = \mathcal{H}_l \oplus |x|^2\mathcal{H}_{l-2} \oplus |x|^4\mathcal{H}_{l-4} \oplus \cdots" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{P}_l" /> に、フィッシャー内積 <InlineMath math="\langle P, Q\rangle = P(\partial)Q" />（定数になる）を入れる。単項式 <InlineMath math="x^\alpha" /> について <InlineMath math="\langle x^\alpha, x^\beta\rangle = \alpha!\,\delta_{\alpha\beta}" /> なので、これは内積である。<InlineMath math="R \in \mathcal{P}_{l-2}" />、<InlineMath math="Q \in \mathcal{P}_l" /> に対し、<InlineMath math="\langle|x|^2R, Q\rangle = R(\partial)\Delta Q = \langle R, \Delta Q\rangle" /> である。したがって、<InlineMath math="Q \in |x|^2\mathcal{P}_{l-2}" /> と直交することは、すべての <InlineMath math="R" /> について <InlineMath math="\langle R, \Delta Q\rangle = 0" />、つまり <InlineMath math="\Delta Q = 0" /> と同値である。よって <InlineMath math="\mathcal{H}_l = (|x|^2\mathcal{P}_{l-2})^\perp" /> で、直和分解を得る。<InlineMath math="|x|^2" /> 倍は単射なので、<InlineMath math="\dim\mathcal{H}_l = \dim\mathcal{P}_l - \dim\mathcal{P}_{l-2}" /> で、<InlineMath math="\dim\mathcal{P}_l = \binom{n+l}{l}" /> である。後半は、帰納法による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を使って、球面の固有値をすべて決定します。</p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (球面のスペクトル)">
                <p>単位球面 <InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> の固有値は、<InlineMath math="l(l + n - 1)" />（<InlineMath math="l = 0, 1, 2, \ldots" />）で、固有空間は、<InlineMath math="\mathcal{H}_l" /> の元の <InlineMath math="S^n" /> への制限全体、重複度は <InlineMath math="\dim\mathcal{H}_l" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P \in \mathcal{H}_l" /> とする。<InlineMath math="\mathbb{R}^{n+1}" /> のラプラシアンを極座標で書くと、<InlineMath math="\Delta_{\mathbb{R}^{n+1}} = \partial_r^2 + \dfrac{n}{r}\partial_r + \dfrac{1}{r^2}\Delta_{S^n}" /> である。<InlineMath math="P = r^lY" />（<InlineMath math="Y = P|_{S^n}" />）に代入すると、<InlineMath math="0 = l(l-1) + nl + \Delta_{S^n}Y" /> で、<InlineMath math="-\Delta_{S^n}Y = l(l + n - 1)Y" /> である。<InlineMath math="P" /> は斉次なので、<InlineMath math="Y = 0" /> なら <InlineMath math="P = 0" /> で、制限は単射である。</p>
                <p>逆に、固有関数がこれらに尽きることを示す。補題により、任意の斉次多項式の <InlineMath math="S^n" /> への制限は、<InlineMath math="|x|^2 = 1" /> より、<InlineMath math="\mathcal{H}_l" /> の元の制限の和である。多項式は <InlineMath math="C(S^n)" /> で稠密（ストーン＝ワイエルシュトラスの定理）なので、<InlineMath math="L^2(S^n)" /> でも稠密である。したがって、これらの固有関数は、<InlineMath math="L^2" /> の完全系をなす。異なる固有値の固有関数は直交するので、ほかの固有値 <InlineMath math="\lambda" /> の固有関数は、すべての <InlineMath math="\mathcal{H}_l" /> の制限と直交して <InlineMath math="0" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の固有値を、次元の低い場合に具体的に書き出してみましょう。</p>

            <ContentBox type="example" title={<span>Example 2.2-5 (<InlineMath math="S^2" /> と <InlineMath math="S^3" /> の固有値)</span>}>
                <p><InlineMath math="S^2" />（<InlineMath math="n = 2" />）では、<InlineMath math="\lambda = l(l+1)" /> で、重複度は <InlineMath math="\dim\mathcal{H}_l = \binom{l+2}{2} - \binom{l}{2} = 2l + 1" /> である。固有値は <InlineMath math="0" />（<InlineMath math="1" /> 個）、<InlineMath math="2" />（<InlineMath math="3" /> 個）、<InlineMath math="6" />（<InlineMath math="5" /> 個）、<InlineMath math="12" />（<InlineMath math="7" /> 個）、<InlineMath math="\ldots" /> で、<InlineMath math="l = 1" /> の固有関数は <InlineMath math="x, y, z" /> である。</p>
                <p><InlineMath math="S^3" />（<InlineMath math="n = 3" />）では、<InlineMath math="\lambda = l(l+2)" /> で、重複度は <InlineMath math="\binom{l+3}{3} - \binom{l+1}{3}" /> である。<InlineMath math="l = 1" /> で <InlineMath math="4" />、<InlineMath math="l = 2" /> で <InlineMath math="10 - 1 = 9" />、<InlineMath math="l = 3" /> で <InlineMath math="20 - 4 = 16" /> で、一般に <InlineMath math="(l+1)^2" /> である。固有値は <InlineMath math="0, 3, 8, 15, \ldots" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有関数の評価</h2>

            <p className="leading-relaxed">最後に、固有関数の <InlineMath math="C^0" /> ノルムを、固有値で評価します。これは、次の節で熱核を固有関数展開で書くとき、級数が一様収束することを保証するために必要です。ソボレフの埋め込み定理と、楕円型の正則性評価を組み合わせます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-3 (固有関数の上界)">
                <p>整数 <InlineMath math="s > n/4" /> に対し、定数 <InlineMath math="C_s > 0" /> が存在して、<InlineMath math="L^2" /> ノルムが <InlineMath math="1" /> の固有関数 <InlineMath math="\varphi" />（固有値 <InlineMath math="\lambda" />）について、次が成り立つ。</p>
                <BlockMath math="\|\varphi\|_{C^0(M)} \le C_s(1 + \lambda)^s" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="\|\varphi\|_{H^{2s}} \le C(1 + \lambda)^s" /> を示す。<InlineMath math="s = 1" /> のとき: 座標近傍と 1 の分割をとり、<InlineMath math="v = \rho_\alpha\varphi" /> とおくと、<InlineMath math="-\Delta v = \lambda\rho_\alpha\varphi - 2\langle\nabla\rho_\alpha, \nabla\varphi\rangle - \varphi\Delta\rho_\alpha" /> である。<InlineMath math="\|\nabla\varphi\|^2 = \lambda" />（Theorem 2.2-1 (2)）に注意すると、右辺の <InlineMath math="L^2" /> ノルムは <InlineMath math="C(1 + \lambda)" /> 以下である。5-2 偏微分方程式 の Theorem 2.3-1 を座標近傍で <InlineMath math="v" /> に適用すると、<InlineMath math="\|v\|_{H^2} \le C(\|\Delta v\|_{L^2} + \|v\|_{H^1}) \le C(1 + \lambda)" /> で、<InlineMath math="\alpha" /> について和をとり、Proposition 2.1-1 を使うと、<InlineMath math="\|\varphi\|_{H^2} \le C(1 + \lambda)" /> である。</p>
                <p>一般の <InlineMath math="s" /> では、5-2 偏微分方程式 の Theorem 2.3-2 を同様に使い、帰納法で、<InlineMath math="\|\varphi\|_{H^{2s}} \le C(\|\Delta\varphi\|_{H^{2s-2}} + \|\varphi\|_{L^2}) = C(\lambda\|\varphi\|_{H^{2s-2}} + 1)" /> から、<InlineMath math="\|\varphi\|_{H^{2s}} \le C(1 + \lambda)^s" /> を得る。<InlineMath math="2s > n/2" /> より、Theorem 2.1-1 (2)（<InlineMath math="k = 2s" />、<InlineMath math="p = 2" />、<InlineMath math="m = 0" />）により、<InlineMath math="\|\varphi\|_{C^0} \le C\|\varphi\|_{H^{2s}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の帯状調和関数で、上界の大きさを実際に見積もってみましょう。</p>

            <ContentBox type="example" title="Example 2.2-6 (球面の帯状調和関数)">
                <p><InlineMath math="S^2" /> で、北極に関して回転対称な <InlineMath math="l" /> 次の固有関数（帯状調和関数）は、ルジャンドル多項式 <InlineMath math="P_l" /> を使って <InlineMath math="P_l(\cos\theta)" /> と書ける。これを <InlineMath math="L^2" /> ノルムが <InlineMath math="1" /> になるように規格化すると、北極での値は <InlineMath math="\sqrt{(2l+1)/(4\pi)}" /> で、これが最大である。<InlineMath math="\lambda = l(l+1)" /> なので、<InlineMath math="\|\varphi\|_{C^0} \approx \sqrt{l/(2\pi)} \approx \lambda^{1/4}/\sqrt{2\pi}" /> である。</p>
                <p>Proposition 2.2-3 の上界は <InlineMath math="s > 1/2" />、つまり <InlineMath math="s = 1" /> では <InlineMath math="\lambda" /> の 1 乗で、この例の <InlineMath math="\lambda^{1/4}" /> より弱い。つまり、上界は最良ではないが、固有値の多項式で評価できることが、次の節の級数の収束には十分である。</p>
            </ContentBox>

            <p className="leading-relaxed">スペクトルは、多様体の幾何を、固有値の数列として記録しています。次の節では、この数列が、熱方程式の解（熱核）にどのように現れるかを調べます。</p>

            <ContentBox type="remark" title="スペクトルから幾何が聞こえるか">
                <p>「太鼓の形を音から聞き分けられるか」（カッツ、1966）という問いに対し、スペクトルが同じで等長でない 2 つのリーマン多様体の例があります。最初の例は、ミルナー（1964）の 16 次元の平坦トーラスの対で、次の節の熱トレースが同じでも、格子が同型でないものです。2 次元の平面領域でも、1992 年にゴードン、ウェッブ、ウォルパートが、スペクトルが同じで、等長でない領域の対を構成しました。</p>
                <p>一方、スペクトルから決まる量は、確かにあります。次元、体積、全スカラー曲率（次の節）などです。また、<InlineMath math="S^2" /> のスペクトルが、<InlineMath math="S^2" /> を決定する、という方向の結果（球面の剛性）が、リッチ曲率の条件のもとで、固有値の下界（第 4 節のリヒネロヴィッツの不等式、オバタの定理）として知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">固有値の数列がどこまで幾何を決めるかについて、補足しておきます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連結な閉多様体では、<InlineMath math="0 = \lambda_0 < \lambda_1 \le \lambda_2 \le \cdots \to \infty" /> で、各固有値の重複度は有限、固有関数は滑らかで、<InlineMath math="L^2" /> の正規直交基底をなす。これは、レリッヒの定理（コンパクト性）と、コンパクト自己共役作用素のスペクトル定理による。</li>
                    <li><InlineMath math="\lambda_k" /> は、レイリー商 <InlineMath math="R(u)" /> により、<InlineMath math="\min\{R(u) : u \perp \varphi_0, \ldots, \varphi_{k-1}\}" /> または <InlineMath math="\displaystyle \min_E\max_ER" /> として特徴づけられる。</li>
                    <li>平坦トーラス <InlineMath math="T^n" /> の固有値は <InlineMath math="|m|^2" />（<InlineMath math="m \in \mathbb{Z}^n" />）、単位球面 <InlineMath math="S^n" /> の固有値は <InlineMath math="l(l+n-1)" /> で、重複度は調和斉次多項式の空間の次元 <InlineMath math="\dim\mathcal{H}_l" /> である。</li>
                    <li>固有関数は、<InlineMath math="\|\varphi\|_{C^0} \le C_s(1 + \lambda)^s" />（<InlineMath math="s > n/4" />）で評価できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
