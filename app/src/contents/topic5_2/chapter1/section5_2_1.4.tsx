import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP14 } from '../figures/Figures';

export default function SobolevEmbedding() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ソボレフ空間の元は、有界でも連続でもないことがあります（Example 1.2-2）。それでも、微分の可積分性が高ければ、関数自体の可積分性や連続性が改善されます。この節では、次元 <InlineMath math="n" />、微分の階数 <InlineMath math="k" />、可積分指数 <InlineMath math="p" /> の関係を調べ、<InlineMath math="W^{k,p}" /> が、どの <InlineMath math="L^q" /> や、ヘルダー連続関数の空間に含まれるかを決める、ソボレフの埋め込み定理を示します。</p>

            <p className="leading-relaxed">偏微分方程式の非線形項の評価は、ほとんどの場合、この埋め込みに頼ります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数はスケーリングで決まる</h2>

            <p className="leading-relaxed">まず、不等式 <InlineMath math="\|u\|_{L^q} \le C\|\nabla u\|_{L^p}" /> が成り立つために、<InlineMath math="q" /> が満たすべき条件を、スケーリングで求めます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (ソボレフ指数)">
                <p><InlineMath math="1 \le p < n" /> とする。<InlineMath math="u \in C_c^1(\mathbb{R}^n)" /> すべてに対して、<InlineMath math="u" /> によらない定数 <InlineMath math="C" /> で、次の不等式が成り立つならば、<InlineMath math="q = p^*" /> である。ここで <InlineMath math="p^*" /> は、<InlineMath math="p" /> のソボレフ共役指数である。</p>
                <BlockMath math="\|u\|_{L^q} \le C\|\nabla u\|_{L^p}, \qquad p^* = \frac{np}{n - p}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \ne 0" /> を固定し、<InlineMath math="\lambda > 0" /> に対し、<InlineMath math="u_\lambda(x) = u(\lambda x)" /> とおく。変数変換により、<InlineMath math="\|u_\lambda\|_q = \lambda^{-n/q}\|u\|_q" />、<InlineMath math="\|\nabla u_\lambda\|_p = \lambda^{1 - n/p}\|\nabla u\|_p" /> である。不等式を <InlineMath math="u_\lambda" /> に適用すると、すべての <InlineMath math="\lambda > 0" /> について、次が成り立つ。</p>
                <BlockMath math="\lambda^{-n/q}\|u\|_q \le C\lambda^{1 - n/p}\|\nabla u\|_p" />
                <p><InlineMath math="\lambda \to 0" /> と <InlineMath math="\lambda \to \infty" /> の両方で成り立つためには、<InlineMath math="-n/q = 1 - n/p" />、すなわち <InlineMath math="\dfrac{1}{q} = \dfrac{1}{p} - \dfrac{1}{n}" /> でなければならない。これは <InlineMath math="q = p^*" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な関数で、この指数が最良であることを確かめます。</p>

            <ContentBox type="example" title="Example 1.4-1 (べき関数での確認)">
                <p><InlineMath math="n = 3" />、<InlineMath math="p = 2" /> のとき、<InlineMath math="p^* = \dfrac{3\cdot2}{3 - 2} = 6" /> である。Example 1.2-2 の <InlineMath math="u = |x|^\beta" /> について、<InlineMath math="u \in H^1(B)" /> となる条件は <InlineMath math="\beta > 1 - \dfrac{3}{2} = -\dfrac{1}{2}" /> である。一方、<InlineMath math="u \in L^6(B)" /> となる条件は、<InlineMath math="\displaystyle \int_B|x|^{6\beta}\, dx < \infty" />、すなわち <InlineMath math="6\beta > -3" />、<InlineMath math="\beta > -\dfrac{1}{2}" /> である。2 つの条件が一致するので、<InlineMath math="H^1(B) \subset L^6(B)" /> は、指数 <InlineMath math="6" /> をこれ以上大きくできない（最良）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガリアルド＝ニーレンバーグ＝ソボレフの不等式</h2>

            <p className="leading-relaxed">不等式の証明では、<InlineMath math="p = 1" /> の場合をまず示し、一般の <InlineMath math="p" /> には <InlineMath math="u" /> のべき乗を使います。<InlineMath math="p = 1" /> の証明の鍵は、次の補題です。ここで、<InlineMath math="\hat{x}_i = (x_1, \dots, x_{i-1}, x_{i+1}, \dots, x_n)" /> は、第 <InlineMath math="i" /> 座標を除いた <InlineMath math="n - 1" /> 個の変数を表します。</p>

            <ContentBox type="lemma" title="Lemma 1.4-1 (ローミス＝ホイットニー型の不等式)">
                <p><InlineMath math="n \ge 2" /> とし、<InlineMath math="g_1, \dots, g_n" /> を、<InlineMath math="\mathbb{R}^{n-1}" /> 上の非負の可測関数とする。<InlineMath math="g_i" /> は、変数 <InlineMath math="\hat{x}_i" /> の関数である。このとき、次が成り立つ。</p>
                <BlockMath math="\int_{\mathbb{R}^n}\prod_{i=1}^ng_i(\hat{x}_i)^{\frac{1}{n-1}}\, dx \le \prod_{i=1}^n\Bigl(\int_{\mathbb{R}^{n-1}}g_i\, d\hat{x}_i\Bigr)^{\frac{1}{n-1}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 2" /> では、左辺は <InlineMath math="\displaystyle \int\int g_1(x_2)g_2(x_1)\, dx_1dx_2 = \int g_1\int g_2" /> で、等号が成り立つ。</p>
                <p><InlineMath math="n \ge 3" /> とし、<InlineMath math="n - 1" /> で成り立つと仮定する。<InlineMath math="g_1" /> は <InlineMath math="x_1" /> に依存しないので、まず <InlineMath math="x_1" /> で積分する。<InlineMath math="g_2, \dots, g_n" /> の <InlineMath math="n - 1" /> 個の積に、指数 <InlineMath math="n - 1" /> のヘルダーの不等式（3-3 測度論 の Theorem 4.3-1 のくり返し）を使うと、<InlineMath math="h_i = \displaystyle \int g_i\, dx_1" />（<InlineMath math="i \ge 2" />）に対し、次を得る。</p>
                <BlockMath math="\int\prod_{i=2}^ng_i^{\frac{1}{n-1}}\, dx_1 \le \prod_{i=2}^nh_i^{\frac{1}{n-1}}" />
                <p><InlineMath math="h_i" /> は、<InlineMath math="x' = (x_2, \dots, x_n)" /> のうち、<InlineMath math="x_i" /> を除いた <InlineMath math="n - 2" /> 個の変数の関数である。次に、<InlineMath math="x'" /> で積分し、指数 <InlineMath math="n - 1" /> と <InlineMath math="\dfrac{n-1}{n-2}" /> のヘルダーの不等式を使うと、次を得る。</p>
                <BlockMath math="\begin{aligned}&\int g_1^{\frac{1}{n-1}}\prod_{i=2}^nh_i^{\frac{1}{n-1}}\, dx' \\ &\le \Bigl(\int g_1\, dx'\Bigr)^{\frac{1}{n-1}} \\ &\quad\times\Bigl(\int\prod_{i=2}^nh_i^{\frac{1}{n-2}}\, dx'\Bigr)^{\frac{n-2}{n-1}}\end{aligned}" />
                <p>右辺の最後の積分に、<InlineMath math="n - 1" /> 次元での帰納法の仮定を使うと、<InlineMath math="\displaystyle \int\prod h_i^{\frac{1}{n-2}}\, dx' \le \prod_{i=2}^n\Bigl(\int h_i\Bigr)^{\frac{1}{n-2}}" /> である。<InlineMath math="\displaystyle \int h_i\, d(\text{残りの変数}) = \int g_i\, d\hat{x}_i" /> なので、すべてをまとめると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題から、<InlineMath math="p = 1" /> の不等式が従い、一般の <InlineMath math="p" /> にも拡張できます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ガリアルド＝ニーレンバーグ＝ソボレフの不等式)">
                <p><InlineMath math="1 \le p < n" /> とする。<InlineMath math="n" /> と <InlineMath math="p" /> だけで決まる定数 <InlineMath math="C" /> があって、すべての <InlineMath math="u \in C_c^1(\mathbb{R}^n)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|u\|_{L^{p^*}(\mathbb{R}^n)} \le C\|\nabla u\|_{L^p(\mathbb{R}^n)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>(i) <InlineMath math="p = 1" />。</b> <InlineMath math="u" /> の台がコンパクトなので、各 <InlineMath math="i" /> について、次が成り立つ。</p>
                <BlockMath math="|u(x)| = \left|\int_{-\infty}^{x_i}\partial_iu\, dt\right| \le \int_{\mathbb{R}}|\nabla u|\, dx_i =: g_i(\hat{x}_i)" />
                <p>これらを <InlineMath math="n" /> 個掛けて <InlineMath math="\dfrac{1}{n-1}" /> 乗すると、<InlineMath math="\displaystyle |u(x)|^{n/(n-1)} \le \displaystyle \prod_ig_i(\hat{x}_i)^{1/(n-1)}" /> である。両辺を <InlineMath math="x" /> で積分し、Lemma 1.4-1 を使うと、<InlineMath math="\displaystyle \int g_i\, d\hat{x}_i = \int|\nabla u|\, dx" /> により、次を得る。</p>
                <BlockMath math="\int|u|^{\frac{n}{n-1}}\, dx \le \Bigl(\int|\nabla u|\, dx\Bigr)^{\frac{n}{n-1}}" />
                <p>すなわち、<InlineMath math="\|u\|_{1^*} \le \|\nabla u\|_1" />（<InlineMath math="1^* = n/(n-1)" />）である。</p>
                <p><b>(ii) <InlineMath math="1 < p < n" />。</b> <InlineMath math="\gamma = \dfrac{p(n-1)}{n-p} > 1" /> とし、<InlineMath math="v = |u|^\gamma \in C_c^1" /> に (i) を適用する。<InlineMath math="|\nabla v| = \gamma|u|^{\gamma-1}|\nabla u|" /> なので、ヘルダーの不等式（指数 <InlineMath math="p'" /> と <InlineMath math="p" />）により、次を得る。</p>
                <BlockMath math="\Bigl(\int|u|^{\frac{\gamma n}{n-1}}\Bigr)^{\frac{n-1}{n}} \le \gamma\Bigl(\int|u|^{(\gamma-1)p'}\Bigr)^{\frac{1}{p'}}\|\nabla u\|_p" />
                <p><InlineMath math="\gamma" /> の定め方から、<InlineMath math="\dfrac{\gamma n}{n-1} = (\gamma - 1)p' = p^*" /> である。したがって、<InlineMath math="\displaystyle \Bigl(\int|u|^{p^*}\Bigr)^{\frac{n-1}{n} - \frac{1}{p'}} \le \gamma\|\nabla u\|_p" /> で、指数は <InlineMath math="\dfrac{n-1}{n} - \dfrac{p-1}{p} = \dfrac{1}{p} - \dfrac{1}{n} = \dfrac{1}{p^*}" /> である。よって、<InlineMath math="\|u\|_{p^*} \le \gamma\|\nabla u\|_p" /> で、<InlineMath math="C = \gamma" /> ととれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な関数で、不等式の大きさを確かめます。</p>

            <ContentBox type="example" title="Example 1.4-2 (ガウス関数での確認)">
                <p><InlineMath math="n = 3" />、<InlineMath math="p = 2" /> とすると、<InlineMath math="p^* = 6" />、<InlineMath math="\gamma = \dfrac{2\cdot2}{1} = 4" /> である。<InlineMath math="u(x) = e^{-|x|^2/2}" /> について、<InlineMath math="\displaystyle \int u^6\, dx = \int e^{-3|x|^2}\, dx = \Bigl(\frac{\pi}{3}\Bigr)^{3/2}" /> なので、<InlineMath math="\|u\|_6 = (\pi/3)^{1/4} \approx 1.012" /> である。また、<InlineMath math="|\nabla u|^2 = |x|^2e^{-|x|^2}" /> で、<InlineMath math="\displaystyle \int|x|^2e^{-|x|^2}\, dx = \frac{3}{2}\pi^{3/2}" /> なので、<InlineMath math="\|\nabla u\|_2 = \sqrt{3/2}\,\pi^{3/4} \approx 2.890" /> である。不等式の右辺は <InlineMath math="4\times2.890 \approx 11.6" /> で、<InlineMath math="1.012 \le 11.6" /> が成り立つ（定数 <InlineMath math="\gamma" /> は最良ではない）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">埋め込み定理</h2>

            <p className="leading-relaxed">密度の議論（Theorem 1.3-2）で、不等式を、<InlineMath math="C_c^1" /> の関数から、ソボレフ空間全体に拡張できます。<InlineMath math="\Omega \subset \mathbb{R}^n" /> は開集合とし、<InlineMath math="W_0^{1,p}(\Omega)" /> の元は、<InlineMath math="\Omega" /> の外で <InlineMath math="0" /> とおいて、<InlineMath math="\mathbb{R}^n" /> 上の関数とみなします。</p>

            <ContentBox type="theorem" title={<span>Theorem 1.4-2 (ソボレフの埋め込み定理（<InlineMath math="p < n" />）)</span>}>
                <p><InlineMath math="1 \le p < n" /> とする。</p>
                <p>(1) <InlineMath math="u \in W_0^{1,p}(\Omega)" /> に対し、<InlineMath math="\|u\|_{L^{p^*}(\Omega)} \le C\|\nabla u\|_{L^p(\Omega)}" /> である。特に、<InlineMath math="W_0^{1,p}(\Omega) \subset L^{p^*}(\Omega)" /> である。さらに <InlineMath math="\Omega" /> が有界ならば、<InlineMath math="1 \le q \le p^*" /> について、<InlineMath math="W_0^{1,p}(\Omega) \subset L^q(\Omega)" /> で、埋め込みは連続である。</p>
                <p>(2) <InlineMath math="\Omega = \mathbb{R}^n" /> では、<InlineMath math="W^{1,p}(\mathbb{R}^n) \subset L^q(\mathbb{R}^n)" />（<InlineMath math="p \le q \le p^*" />）で、連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="u \in W_0^{1,p}(\Omega)" /> に対し、<InlineMath math="u_m \in C_c^\infty(\Omega)" /> で <InlineMath math="u_m \to u" />（<InlineMath math="W^{1,p}" />）となるものをとる。Theorem 1.4-1 を <InlineMath math="u_m - u_l" /> に使うと、<InlineMath math="(u_m)" /> は <InlineMath math="L^{p^*}" /> のコーシー列で、極限は（<InlineMath math="L^p" /> での極限と一致するので）<InlineMath math="u" /> である。不等式で <InlineMath math="m \to \infty" /> とすると、主張を得る。<InlineMath math="\Omega" /> が有界なら、ヘルダーの不等式により、<InlineMath math="q \le p^*" /> で <InlineMath math="\|u\|_q \le |\Omega|^{1/q - 1/p^*}\|u\|_{p^*}" /> である。</p>
                <p>(2) Theorem 1.3-2 により、<InlineMath math="C_c^\infty" /> が <InlineMath math="W^{1,p}(\mathbb{R}^n)" /> で稠密なので、(1) と同様に、<InlineMath math="\|u\|_{p^*} \le C\|\nabla u\|_p \le C\|u\|_{W^{1,p}}" /> を得る。<InlineMath math="p \le q \le p^*" /> では、<InlineMath math="L^p" /> と <InlineMath math="L^{p^*}" /> の補間不等式（ヘルダーの不等式）により、<InlineMath math="\|u\|_q \le \|u\|_p^{1-\theta}\|u\|_{p^*}^\theta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">微分の指数 <InlineMath math="p" /> が次元 <InlineMath math="n" /> より大きいと、関数は連続になり、ヘルダー連続性まで得られます。この場合の証明は、球面平均による直接評価で行います。</p>

            <ContentBox type="theorem" title="Theorem 1.4-3 (モレーの不等式)">
                <p><InlineMath math="n < p \le \infty" /> とし、<InlineMath math="\gamma = 1 - \dfrac{n}{p}" /> とする。<InlineMath math="u \in C^1(\mathbb{R}^n) \cap W^{1,p}(\mathbb{R}^n)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|u\|_{C^{0,\gamma}(\mathbb{R}^n)} \le C\|u\|_{W^{1,p}(\mathbb{R}^n)}" />
                <p>ここで、<InlineMath math="\displaystyle \|u\|_{C^{0,\gamma}} = \displaystyle \sup_x|u(x)| + \sup_{x \ne y}\dfrac{|u(x) - u(y)|}{|x - y|^\gamma}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>(i) 球面平均の評価。</b> 球 <InlineMath math="B = B(x, r)" /> と <InlineMath math="y = x + s\omega" />（<InlineMath math="|\omega| = 1" />）に対し、<InlineMath math="\displaystyle |u(y) - u(x)| \le \displaystyle \int_0^s|\nabla u(x + t\omega)|\, dt" /> である。極座標で積分すると、次を得る。</p>
                <BlockMath math="\begin{aligned}\int_B|u(y) - u(x)|\, dy &\le \int_{S^{n-1}}\int_0^rs^{n-1} \\ &\qquad\times\int_0^s|\nabla u(x + t\omega)|\, dt\,ds\,d\omega \\ &\le \frac{r^n}{n}\int_{B}\frac{|\nabla u(z)|}{|z - x|^{n-1}}\, dz\end{aligned}" />
                <p>ここで、<InlineMath math="\displaystyle \int_0^rs^{n-1}ds = r^n/n" /> と、<InlineMath math="dz = t^{n-1}dt\,d\omega" /> を使った。<InlineMath math="|B| = \omega_nr^n" /> で割ると、次を得る。</p>
                <BlockMath math="\begin{aligned}&\frac{1}{|B|}\int_B|u(y) - u(x)|\, dy \\ &\le \frac{1}{n\omega_n}\int_B\frac{|\nabla u(z)|}{|z - x|^{n-1}}\, dz\end{aligned}" />
                <p><b>(ii) ヘルダーの不等式。</b> <InlineMath math="p < \infty" /> とする。右辺に、指数 <InlineMath math="p" /> と <InlineMath math="p'" /> のヘルダーの不等式を使うと、<InlineMath math="(1 - n)p' + n = \dfrac{p - n}{p - 1} > 0" /> により、次を得る。</p>
                <BlockMath math="\begin{aligned}\int_B\frac{|\nabla u(z)|}{|z - x|^{n-1}}\, dz &\le \|\nabla u\|_p \\ &\quad\times\Bigl(|S^{n-1}|\int_0^rs^{(1-n)p'+n-1}ds\Bigr)^{1/p'} \\ &= Cr^{1 - n/p}\|\nabla u\|_p\end{aligned}" />
                <p>よって、平均について <InlineMath math="\displaystyle \dfrac{1}{|B|}\displaystyle \int_B|u(y) - u(x)|\, dy \le Cr^\gamma\|\nabla u\|_p" /> である。</p>
                <p><b>(iii) 最大値とヘルダー半ノルム。</b> <InlineMath math="r = 1" /> とすると、<InlineMath math="\displaystyle |u(x)| \le \dfrac{1}{|B|}\displaystyle \int_B|u(y) - u(x)|\, dy + \dfrac{1}{|B|}\int_B|u(y)|\, dy \le C\|\nabla u\|_p + C\|u\|_p" /> なので、<InlineMath math="\sup|u| \le C\|u\|_{W^{1,p}}" /> である。<InlineMath math="x \ne y" /> に対し、<InlineMath math="r = |x - y|" />、<InlineMath math="W = B(x, r) \cap B(y, r)" /> とおくと、<InlineMath math="|W| = c_nr^n" /> である。</p>
                <BlockMath math="\begin{aligned}|u(x) - u(y)| &\le \frac{1}{|W|}\int_W\bigl(|u(x) - u(z)| \\ &\qquad + |u(z) - u(y)|\bigr)\, dz \\ &\le \frac{|B(x, r)|}{|W|}\Bigl(\frac{1}{|B(x, r)|}\int_{B(x, r)}|u(x) - u(z)|\, dz \\ &\qquad + \frac{1}{|B(y, r)|}\int_{B(y, r)}|u(y) - u(z)|\, dz\Bigr)\end{aligned}" />
                <p><InlineMath math="\dfrac{|B(x, r)|}{|W|} = \dfrac{\omega_n}{c_n}" /> は <InlineMath math="r" /> によらない定数で、括弧の中の各項は、(ii) により <InlineMath math="Cr^\gamma\|\nabla u\|_p" /> 以下である。よって、<InlineMath math="|u(x) - u(y)| \le C|x - y|^\gamma\|\nabla u\|_p" /> を得る。<InlineMath math="p = \infty" /> のときは、<InlineMath math="\gamma = 1" /> で、平均値の定理から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一般の <InlineMath math="k" /> では、2 つの定理を、くり返し使います。結果は、<InlineMath math="k - n/p" /> の符号と大きさで決まります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-4 (一般の埋め込み)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を、有界な開集合で、<InlineMath math="C^1" /> 級の境界をもつとし、<InlineMath math="1 \le p < \infty" /> とする。</p>
                <p>(1) <InlineMath math="kp < n" /> ならば、<InlineMath math="W^{k,p}(\Omega) \subset L^q(\Omega)" /> で、連続である。ここで <InlineMath math="\dfrac{1}{q} = \dfrac{1}{p} - \dfrac{k}{n}" /> である。</p>
                <p>(2) <InlineMath math="kp > n" /> のとき、<InlineMath math="m = \lfloor k - n/p \rfloor" />（<InlineMath math="k - n/p" /> が整数でないとき）、<InlineMath math="\gamma = k - \dfrac{n}{p} - m" /> とおくと、<InlineMath math="W^{k,p}(\Omega) \subset C^{m,\gamma}(\bar{\Omega})" /> で、連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) <InlineMath math="\Omega" /> の境界が <InlineMath math="C^1" /> 級なので、<InlineMath math="W^{k,p}(\Omega)" /> の元を、<InlineMath math="\mathbb{R}^n" /> の <InlineMath math="W^{k,p}" /> の元に、有界な作用素で拡張できる（拡張作用素。境界を局所的にグラフに直し、反射で拡張する）。あとは <InlineMath math="\mathbb{R}^n" /> で、Theorem 1.4-2 を、<InlineMath math="D^\alpha u" />（<InlineMath math="|\alpha| = k - 1, k - 2, \dots" />）にくり返し使って、<InlineMath math="\dfrac{1}{q_j} = \dfrac{1}{p} - \dfrac{j}{n}" /> と指数を上げていく。<InlineMath math="kp > n" /> のとき、<InlineMath math="j" /> 回目で <InlineMath math="q_j > n" /> となったところで、Theorem 1.4-3 を使えば、連続性が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<><InlineMath math="k = 1" /> のソボレフの埋め込み（横軸 <InlineMath math="1/p" />、縦軸 <InlineMath math="1/q" />。直線 <InlineMath math="1/q = 1/p - 1/n" /> より上の点では <InlineMath math="W^{1,p} \subset L^q" /> が成り立たず、<InlineMath math="1/p < 1/n" /> ではヘルダー連続関数に埋め込まれる）</>}>
                <FigP14 />
            </Figure>

            <p className="leading-relaxed">具体例で、定理の使い方を確かめます。</p>

            <ContentBox type="example" title="Example 1.4-3 (連続な埋め込みの例)">
                <p><InlineMath math="n = 3" /> のとき、<InlineMath math="H^1(\Omega) = W^{1,2}" /> は、<InlineMath math="k p = 2 < 3" /> で、<InlineMath math="\dfrac{1}{q} = \dfrac{1}{2} - \dfrac{1}{3} = \dfrac{1}{6}" /> により <InlineMath math="L^6(\Omega)" /> に連続に埋め込まれる。<InlineMath math="H^2(\Omega)" /> は、<InlineMath math="kp = 4 > 3" /> で、<InlineMath math="k - \dfrac{n}{p} = 2 - \dfrac{3}{2} = \dfrac{1}{2}" /> により、<InlineMath math="m = 0" />、<InlineMath math="\gamma = \dfrac{1}{2}" /> で、<InlineMath math="H^2(\Omega) \subset C^{0,1/2}(\bar{\Omega})" /> である。</p>
                <p>したがって、3 次元の <InlineMath math="H^2" /> の関数は、連続（実際には <InlineMath math="1/2" /> 乗ヘルダー連続）で、点での値が意味をもつ。<InlineMath math="n = 1" /> では、<InlineMath math="H^1 \subset C^{0,1/2}" /> である（<InlineMath math="k - n/p = 1 - 1/2 = 1/2" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">次の例は、<InlineMath math="p = n" /> という臨界の場合には、埋め込みが <InlineMath math="L^\infty" /> まで届かないことを示します。</p>

            <ContentBox type="example" title={<span>Example 1.4-4 (臨界の場合：<InlineMath math="W^{1,n} \not\subset L^\infty" />)</span>}>
                <p><InlineMath math="n \ge 2" />、<InlineMath math="B = B(0, 1/2) \subset \mathbb{R}^n" /> とし、<InlineMath math="u(x) = \log\log\dfrac{1}{|x|}" /> とおく。<InlineMath math="|x| = r" /> で、<InlineMath math="|\nabla u| = \dfrac{1}{r\log(1/r)}" /> なので、次を得る。</p>
                <BlockMath math="\int_B|\nabla u|^n\, dx = |S^{n-1}|\int_0^{1/2}\frac{dr}{r\,\bigl(\log(1/r)\bigr)^n} < \infty" />
                <p>(<InlineMath math="n \ge 2" /> なので、<InlineMath math="t = \log(1/r)" /> とおくと <InlineMath math="\displaystyle \int_{\log2}^\infty t^{-n}dt" /> に等しく、収束する。) <InlineMath math="u \in L^n(B)" /> も成り立つので、<InlineMath math="u \in W^{1,n}(B)" /> であるが、<InlineMath math="u" /> は原点で有界でない。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、埋め込み定理が何を意味し、どこまでが最良なのかを述べます。</p>

            <ContentBox type="remark" title="埋め込み定理の意味と限界">
                <p>埋め込み定理は、「微分が可積分なほど、関数は良くなる」という数量的な言明で、非線形の項 <InlineMath math="|u|^{p-1}u" /> の可積分性や、解の連続性を示すときの出発点です。<InlineMath math="p = n" /> の臨界の場合は、有界ではないものの、トルディンガー＝モーザーの不等式により、<InlineMath math="e^{c|u|^{n/(n-1)}}" /> が可積分になります。また、<InlineMath math="p^*" /> への埋め込みは連続ですが、コンパクトではありません（次の節で、<InlineMath math="p^*" /> より小さい指数への埋め込みがコンパクトになることを示します）。</p>
                <p>Theorem 1.4-4 の拡張作用素は、境界がなめらかでない領域では、一般に存在しません。その場合は、領域に応じて、埋め込みの成否を別に調べる必要があります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、ソボレフ空間の、可積分性とヘルダー連続性への埋め込みを調べました。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>不等式 <InlineMath math="\|u\|_q \le C\|\nabla u\|_p" /> の指数は、スケーリングで <InlineMath math="q = p^* = np/(n - p)" /> に決まる（Proposition 1.4-1）。</li>
                    <li><InlineMath math="1 \le p < n" /> で、<InlineMath math="\|u\|_{p^*} \le C\|\nabla u\|_p" /> が成り立ち（Theorem 1.4-1）、<InlineMath math="W_0^{1,p} \subset L^{p^*}" /> である（Theorem 1.4-2）。</li>
                    <li><InlineMath math="p > n" /> では、<InlineMath math="W^{1,p}" /> は <InlineMath math="C^{0,1-n/p}" /> に埋め込まれる（Theorem 1.4-3）。一般の <InlineMath math="k" /> では、<InlineMath math="kp < n" /> なら <InlineMath math="\dfrac{1}{q} = \dfrac{1}{p} - \dfrac{k}{n}" /> の <InlineMath math="L^q" /> に、<InlineMath math="kp > n" /> なら <InlineMath math="C^{m,\gamma}" /> に埋め込まれる（Theorem 1.4-4）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
