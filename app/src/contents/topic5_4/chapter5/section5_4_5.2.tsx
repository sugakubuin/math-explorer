import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function YamabeProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">2 次元の閉曲面では、一意化定理により、任意の計量が、ガウス曲率が定数の計量に共形的です。この事実の高次元版として、ヤマベ（1960）は、<InlineMath math="n \ge 3" /> 次元の閉じたリーマン多様体の任意の共形類が、スカラー曲率が定数の計量を含むことを予想しました。これがヤマベ問題です。ヤマベ自身の証明には誤りがあり、トゥルーディンガー（1968）、オーバン（1976）、シェーン（1984）の 3 段階の仕事で解決されました。</p>

            <p className="leading-relaxed">この節では、問題を定式化し、前の節のスカラー曲率の変換公式により、ヤマベ方程式という非線形の楕円型方程式に書き換えます。次に、この方程式の変分的な取り扱いで、臨界ソボレフ指数のために、通常のコンパクト性が成り立たないことを見ます。最後に、この困難を、指数を少し下げた劣臨界方程式の近似で回避する方法を述べ、オーバンの条件のもとでの解の存在を示します。以下、<InlineMath math="(M, g)" /> は <InlineMath math="n \ge 3" /> 次元の閉じたリーマン多様体で、<InlineMath math="a_n = \dfrac{4(n-1)}{n-2}" />、<InlineMath math="p = \dfrac{2n}{n-2}" /> です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤマベ方程式と変分的な定式化</h2>

            <p className="leading-relaxed">計量 <InlineMath math="g" /> に共形的な計量 <InlineMath math="\tilde g = u^{4/(n-2)}g" /> のスカラー曲率は、Corollary 5.1-1 で与えられました。これが定数 <InlineMath math="\lambda" /> であるという条件が、ヤマベ方程式です。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (ヤマベ問題とヤマベ方程式)">
                <p><InlineMath math="(M, g)" /> に対し、<InlineMath math="g" /> に共形的で、スカラー曲率が定数の計量 <InlineMath math="\tilde g = u^{4/(n-2)}g" />（<InlineMath math="u > 0" />）を求める問題を、<b>ヤマベ問題（Yamabe problem）</b>という。Corollary 5.1-1 により、これは、次の<b>ヤマベ方程式（Yamabe equation）</b>の、正の解 <InlineMath math="u" /> を求める問題と同値である。</p>
                <BlockMath math="-a_n\Delta u + s\,u = \lambda\,u^{p-1}" />
                <p>ここで、<InlineMath math="\lambda" /> は、<InlineMath math="\tilde s" /> の値（定数）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (ヤマベ方程式の自明な解)">
                <p>単位球面 <InlineMath math="S^n" /> では、<InlineMath math="s = n(n-1)" />（定数）なので、<InlineMath math="u \equiv 1" /> が、<InlineMath math="\lambda = n(n-1)" /> のヤマベ方程式の解である。平坦なトーラス <InlineMath math="T^n" />（<InlineMath math="s = 0" />）では、<InlineMath math="\lambda = 0" /> のとき、ヤマベ方程式は <InlineMath math="\Delta u = 0" /> で、閉じた多様体上の調和関数は定数なので、解は定数 <InlineMath math="u \equiv c" /> に限り、<InlineMath math="\tilde g = c^{4/(n-2)}g" /> は、もとの計量の定数倍である。</p>
            </ContentBox>

            <p className="leading-relaxed">ヤマベ方程式を、積分の汎関数の臨界点として捉えます。</p>

            <ContentBox type="definition" title="Definition 5.2-2 (ヤマベ汎関数)">
                <p><InlineMath math="u \in H^1(M)\setminus\{0\}" /> に対し、<b>ヤマベ汎関数</b>（Yamabe functional）を、次で定める。</p>
                <BlockMath math="Q_g(u) = \frac{\displaystyle\int_M\bigl(a_n|\nabla u|^2 + s\,u^2\bigr)\mathrm{vol}_g}{\Bigl(\displaystyle\int_M|u|^p\,\mathrm{vol}_g\Bigr)^{2/p}}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (球面でのヤマベ汎関数の値)">
                <p>単位球面 <InlineMath math="S^n" /> で、<InlineMath math="u \equiv 1" /> とすると、<InlineMath math="\displaystyle\int(a_n\cdot0 + n(n-1)) = n(n-1)\,\mathrm{vol}(S^n)" />、<InlineMath math="\displaystyle\Bigl(\int1\Bigr)^{2/p} = \mathrm{vol}(S^n)^{(n-2)/n}" /> で、<InlineMath math="Q(1) = n(n-1)\,\mathrm{vol}(S^n)^{2/n}" /> である。<InlineMath math="\mathrm{vol}(S^3) = 2\pi^2 = 19.739" />、<InlineMath math="\mathrm{vol}(S^4) = 8\pi^2/3 = 26.319" />、<InlineMath math="\mathrm{vol}(S^5) = \pi^3 = 31.006" /> から、<InlineMath math="Q(1) = 43.823" />（<InlineMath math="n = 3" />）、<InlineMath math="61.562" />（<InlineMath math="n = 4" />）、<InlineMath math="78.997" />（<InlineMath math="n = 5" />）である。</p>
            </ContentBox>

            <p className="leading-relaxed">ヤマベ汎関数が、共形計量の全スカラー曲率を体積で正規化したものであることを、次の命題で示します。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (ヤマベ汎関数と全スカラー曲率)">
                <p><InlineMath math="u > 0" /> が滑らかで、<InlineMath math="\tilde g = u^{4/(n-2)}g" /> のとき、次が成り立つ。</p>
                <BlockMath math="Q_g(u) = \mathrm{vol}(\tilde g)^{-\frac{n-2}{n}}\int_M\tilde s\,\mathrm{vol}_{\tilde g}" />
                <p>また、<InlineMath math="Q_g" /> の臨界点（正値）は、ヤマベ方程式の解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{vol}_{\tilde g} = u^{p}\mathrm{vol}_g" />（計量が <InlineMath math="u^{4/(n-2)}" /> 倍で、<InlineMath math="n/2" /> 乗）で、<InlineMath math="\tilde s = u^{-(n+2)/(n-2)}L_gu" /> なので、<InlineMath math="\tilde s\,\mathrm{vol}_{\tilde g} = u^{p - (n+2)/(n-2)}L_gu\,\mathrm{vol}_g = u\,L_gu\,\mathrm{vol}_g" />（<InlineMath math="p - \frac{n+2}{n-2} = 1" />）である。部分積分から <InlineMath math="\displaystyle\int uL_gu = \int(a_n|\nabla u|^2 + su^2)" /> で、<InlineMath math="\mathrm{vol}(\tilde g) = \displaystyle\int u^p" /> なので、等式が成り立つ。</p>
                <p>臨界点を求めるため、<InlineMath math="\dfrac{d}{dt}Q(u + tv)|_{t=0}" /> を計算すると、<InlineMath math="\dfrac{2\int vL_gu}{(\int u^p)^{2/p}} - \dfrac{2\int uL_gu\cdot\int u^{p-1}v}{(\int u^p)^{2/p+1}} = 0" /> である。これが任意の <InlineMath math="v" /> で成り立つことから、<InlineMath math="L_gu = \lambda u^{p-1}" />（<InlineMath math="\lambda = \int uL_gu/\int u^p" />）を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ヤマベ汎関数の下限を、ヤマベ定数といいます。</p>

            <ContentBox type="definition" title="Definition 5.2-3 (ヤマベ定数)">
                <p>共形類 <InlineMath math="[g]" /> に対し、次の値を<b>ヤマベ定数（Yamabe constant）</b>という。</p>
                <BlockMath math="Y(M, [g]) = \inf\bigl\{Q_g(u) : u \in H^1(M)\setminus\{0\}\bigr\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (平坦トーラスのヤマベ定数)">
                <p>平坦トーラス <InlineMath math="T^n" />（<InlineMath math="s = 0" />）では、<InlineMath math="Q(u) = \dfrac{a_n\int|\nabla u|^2}{\|u\|_p^2} \ge 0" /> で、<InlineMath math="u \equiv 1" /> で <InlineMath math="0" /> になるので、<InlineMath math="Y(T^n, [g_{\mathrm{flat}}]) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ヤマベ定数が、有限であること（<InlineMath math="-\infty" /> でないこと）を確かめます。これは、前の章のソボレフ不等式（Corollary 2.1-1）によります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (ヤマベ定数の有限性)">
                <p>閉じた多様体 <InlineMath math="(M, g)" /> で、<InlineMath math="Y(M, [g]) > -\infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 2.1-1 により、<InlineMath math="\|u\|_p^2 \le A\|\nabla u\|_2^2 + B\|u\|_2^2" /> である。<InlineMath math="\|u\|_2^2 \le \mathrm{vol}^{2/n}\|u\|_p^2" />（ヘルダーの不等式、<InlineMath math="1/2 = 1/p + 1/n" />）で、<InlineMath math="\|\nabla u\|_2^2 \ge (\|u\|_p^2 - B\|u\|_2^2)/A" /> である。したがって、分子は、次のように下から評価できる。</p>
                <BlockMath math="\begin{aligned}\int(a_n|\nabla u|^2 + su^2) &\ge \frac{a_n}{A}\|u\|_p^2 - \Bigl(\frac{a_nB}{A} + \|s\|_\infty\Bigr)\|u\|_2^2 \\ &\ge -C\|u\|_p^2\end{aligned}" />
                <p>ここで、<InlineMath math="C = \bigl(a_nB/A + \|s\|_\infty\bigr)\mathrm{vol}^{2/n}" /> とした。よって、<InlineMath math="Q(u) \ge -C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">臨界指数でのコンパクト性の欠如</h2>

            <p className="leading-relaxed">ヤマベ定数を実現する関数 <InlineMath math="u" /> が存在すれば、<InlineMath math="Q" /> の臨界点としてヤマベ方程式を解きます。直接法（minimizing sequence の極限をとる方法）を試みると、指数 <InlineMath math="p = 2n/(n-2)" /> が、ソボレフの埋め込み <InlineMath math="H^1 \subset L^p" /> の限界であるために、通常のコンパクト性が成り立たないことが問題になります。</p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (劣臨界のコンパクト性)">
                <p><InlineMath math="2 \le q < p" /> のとき、包含写像 <InlineMath math="H^1(M) \to L^q(M)" /> は、コンパクトである。<InlineMath math="q = p" /> では、連続だが、コンパクトでない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="2 < q < p" /> のとき、<InlineMath math="H^1" /> の有界な点列 <InlineMath math="u_j" /> から、Theorem 2.1-2 により、<InlineMath math="L^2" /> で収束する部分列をとる。ヘルダーの不等式（補間）<InlineMath math="\|u_j - u_k\|_q \le \|u_j - u_k\|_2^\theta\|u_j - u_k\|_p^{1-\theta}" />（<InlineMath math="\frac1q = \frac\theta2 + \frac{1-\theta}{p}" />、<InlineMath math="0 < \theta \le 1" />）と、<InlineMath math="\|u_j\|_p" /> の有界性（Corollary 2.1-1）から、<InlineMath math="L^q" /> でも収束する。<InlineMath math="q = p" /> でコンパクトでないことは、次の例で確かめる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">臨界指数で、コンパクト性が成り立たない例を、球面（ステレオ射影で平坦な空間）の泡（バブル）の族で見ます。</p>

            <ContentBox type="example" title="Example 5.2-4 (集中する泡の族)">
                <p><InlineMath math="\mathbb{R}^3" /> 上で、<InlineMath math="\lambda > 0" /> に対し、<InlineMath math="u_\lambda(x) = \dfrac{\lambda^{1/2}}{(\lambda^2 + |x|^2)^{1/2}}" /> とおく（<InlineMath math="n = 3" />、<InlineMath math="p = 6" />）。<InlineMath math="\displaystyle\int|u_\lambda|^6dx = 4\pi\int_0^\infty\frac{\lambda^3r^2}{(\lambda^2 + r^2)^3}dr = 4\pi\int_0^\infty\frac{t^2}{(1 + t^2)^3}dt = 4\pi\cdot\frac{\pi}{16} = \frac{\pi^2}{4}" /> で、<InlineMath math="\lambda" /> によらない。<InlineMath math="|\nabla u_\lambda|^2 = \dfrac{\lambda r^2}{(\lambda^2 + r^2)^3}" /> から、<InlineMath math="\displaystyle\int|\nabla u_\lambda|^2dx = 4\pi\int_0^\infty\frac{t^4}{(1 + t^2)^3}dt = 4\pi\cdot\frac{3\pi}{16} = \frac{3\pi^2}{4}" /> で、これも <InlineMath math="\lambda" /> によらない。</p>
                <p><InlineMath math="\lambda \to 0" /> で、<InlineMath math="u_\lambda" /> は、<InlineMath math="H^1" /> ノルム（局所的に）有界で、原点に集中する。<InlineMath math="\|u_\lambda\|_6" /> は一定で、<InlineMath math="L^6" /> 収束しない（原点以外で <InlineMath math="0" /> に収束する）。ソボレフ比は、<InlineMath math="\dfrac{\int|\nabla u_\lambda|^2}{\|u_\lambda\|_6^2} = \dfrac{3\pi^2/4}{(\pi^2/4)^{1/3}} = 5.478" /> で、これは <InlineMath math="\mathbb{R}^3" /> のソボレフ定数 <InlineMath math="3(\pi/2)^{4/3} = 5.478" /> である。<InlineMath math="a_3 = 8" /> を掛けると、<InlineMath math="8 \times 5.478 = 43.823" /> で、Example 5.2-2 の <InlineMath math="Q(1) = 43.823" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この例は、<InlineMath math="Q" /> の最小化列が、集中して極限をもたない可能性を示します。そこで、<InlineMath math="p" /> より少し小さい指数 <InlineMath math="q" /> のもとで、近似問題を解きます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">劣臨界近似と存在定理</h2>

            <p className="leading-relaxed"><InlineMath math="2 < q < p" /> に対し、<InlineMath math="Q_q(u) = \dfrac{\int(a_n|\nabla u|^2 + su^2)}{\|u\|_q^2}" /> と、<InlineMath math="Y_q = \inf Q_q" /> を考える。Lemma 5.2-1 により、劣臨界の問題では、最小点が存在します。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (劣臨界問題の解)">
                <p><InlineMath math="2 < q < p" /> に対し、<InlineMath math="\|u_q\|_q = 1" /> で、<InlineMath math="Q_q(u_q) = Y_q" /> となる、滑らかな関数 <InlineMath math="u_q > 0" /> が存在する。<InlineMath math="u_q" /> は、次を満たす。</p>
                <BlockMath math="-a_n\Delta u_q + s\,u_q = Y_q\,u_q^{q-1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y_q" /> は有限である（Proposition 5.2-2 と同様）。<InlineMath math="\|u_j\|_q = 1" /> かつ <InlineMath math="Q_q(u_j) \to Y_q" /> となる最小化列をとる。<InlineMath math="|u_j|" /> に置き換えても <InlineMath math="Q_q" /> は増えない（<InlineMath math="|\nabla|u|| \le |\nabla u|" />）ので、<InlineMath math="u_j \ge 0" /> としてよい。<InlineMath math="Q_q" /> の有界性から、<InlineMath math="\int|\nabla u_j|^2" /> と <InlineMath math="\int u_j^2" /> は有界で、<InlineMath math="(u_j)" /> は <InlineMath math="H^1" /> で有界である。部分列をとると、<InlineMath math="u_j \rightharpoonup u" />（<InlineMath math="H^1" /> で弱収束）、<InlineMath math="u_j \to u" />（<InlineMath math="L^q" /> で強収束、Lemma 5.2-1）である。したがって、<InlineMath math="\|u\|_q = 1" /> で、<InlineMath math="\int|\nabla u|^2 \le \liminf\int|\nabla u_j|^2" />（弱下半連続）と <InlineMath math="\int u_j^2 \to \int u^2" /> から、<InlineMath math="Q_q(u) \le \liminf Q_q(u_j) = Y_q" />、すなわち <InlineMath math="u" /> は最小点である。最小点の第一変分から、弱い意味の方程式を得る。</p>
                <p>正則性は、ブートストラップで示される。<InlineMath math="u \in H^1 \subset L^p" /> から、<InlineMath math="u^{q-1} \in L^{r}" />（<InlineMath math="r = p/(q-1) > 1" />）で、楕円型方程式の <InlineMath math="L^r" /> 正則性により <InlineMath math="u \in W^{2, r}" /> となり、ソボレフの埋め込みで <InlineMath math="u" /> の可積分性の指数が上がる。<InlineMath math="q < p" />（劣臨界）なので、各段階で指数が真に増え、有限回で <InlineMath math="u \in L^\infty" /> に達する。その後、<InlineMath math="u \in C^{2,\alpha}" />、そして <InlineMath math="C^\infty" /> を得る。<InlineMath math="u \ge 0" /> で、<InlineMath math="u \not\equiv 0" /> なので、強最大値原理により、<InlineMath math="u > 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">近似の極限 <InlineMath math="q \to p" /> をとったとき、極限が存在して、ヤマベ方程式の解を与えるための条件が、次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (トゥルーディンガー＝オーバンの定理)">
                <p><InlineMath math="(M, g)" /> を <InlineMath math="n \ge 3" /> 次元の閉じたリーマン多様体とし、<InlineMath math="Y(M, [g]) < Y(S^n, [g_{S^n}])" /> を仮定する。このとき、ヤマベ方程式 <InlineMath math="-a_n\Delta u + su = Y(M, [g])\,u^{p-1}" /> の、滑らかな正の解 <InlineMath math="u" /> が存在し、<InlineMath math="u" /> は <InlineMath math="Q_g" /> の最小点である。とくに、<InlineMath math="g" /> と共形的で、スカラー曲率が定数 <InlineMath math="Y(M, [g])\,\mathrm{vol}(\tilde g)^{-2/n}" /> の計量 <InlineMath math="\tilde g = u^{4/(n-2)}g" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。Theorem 5.2-1 の <InlineMath math="u_q" />（<InlineMath math="\|u_q\|_q = 1" />）を、<InlineMath math="q \uparrow p" /> で考える。<InlineMath math="Y_q \to Y(M, [g])" /> である（<InlineMath math="q \mapsto Y_q" /> の連続性）。</p>
                <p>(ステップ 1: 一様な上からの評価) <InlineMath math="\max u_q" /> が、<InlineMath math="q \to p" /> で有界であることを示す。有界でないと仮定すると、<InlineMath math="x_q" /> で <InlineMath math="u_q" /> が最大値をとる点列で、<InlineMath math="u_q(x_q) \to \infty" /> となるものがある。<InlineMath math="x_q" /> の近傍を、スケール <InlineMath math="u_q(x_q)^{-(q-2)/2}" /> で拡大し、<InlineMath math="u_q/u_q(x_q)" /> を考えると、極限として、<InlineMath math="\mathbb{R}^n" /> 上の正の関数 <InlineMath math="w" /> で、<InlineMath math="-a_n\Delta w = Y\,w^{p-1}" />（<InlineMath math="Y = \lim Y_q = Y(M, [g])" />）を満たし、<InlineMath math="\int|\nabla w|^2 < \infty" /> のものが得られる。<InlineMath math="\mathbb{R}^n" /> のソボレフの不等式（鋭い定数、Aubin と Talenti による）から、<InlineMath math="a_n\displaystyle\int|\nabla w|^2 \ge Y(S^n)\bigl(\int w^p\bigr)^{2/p}" /> である。一方、方程式に <InlineMath math="w" /> を掛けて積分すると、<InlineMath math="a_n\displaystyle\int|\nabla w|^2 = Y\int w^p" /> である。したがって、<InlineMath math="Y \ge Y(S^n)\bigl(\int w^p\bigr)^{2/p - 1}" /> で、<InlineMath math="\|u_q\|_q = 1" /> から <InlineMath math="\int w^p \le 1" />、<InlineMath math="2/p - 1 < 0" /> なので、<InlineMath math="Y(M, [g]) = Y \ge Y(S^n)" /> となる。これは仮定に反する。</p>
                <p>(ステップ 2: 収束) <InlineMath math="\max u_q" /> が有界なので、楕円型の正則性（<InlineMath math="C^{2,\alpha}" /> 評価）により、<InlineMath math="u_q" /> は、<InlineMath math="C^2" /> で収束する部分列をもつ。極限 <InlineMath math="u" /> は、<InlineMath math="u \ge 0" />、<InlineMath math="\|u\|_p = 1" />、ヤマベ方程式を満たし、<InlineMath math="u > 0" />（強最大値原理）である。<InlineMath math="Q_g(u) = \lim Y_q = Y(M, [g])" /> なので、<InlineMath math="u" /> は最小点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面について、ヤマベ定数の値を確かめ、条件の意味を数値で見ます。</p>

            <ContentBox type="example" title="Example 5.2-5 (球面と積多様体)">
                <p>Theorem 5.2-2 の仮定の右辺 <InlineMath math="Y(S^n)" /> は、Example 5.2-2 の <InlineMath math="Q(1) = n(n-1)\mathrm{vol}(S^n)^{2/n}" /> に等しい（次の節で示す）。<InlineMath math="n = 3" /> では <InlineMath math="43.823" />、<InlineMath math="n = 4" /> では <InlineMath math="61.562" /> である。仮定は、「<InlineMath math="Y(M, [g])" /> が球面のヤマベ定数より小さい」ことで、平坦なトーラス（<InlineMath math="Y = 0" />）や、負のスカラー曲率をもつ共形類（<InlineMath math="Y < 0" />）では、自動的に成り立つ。したがって、これらの場合に、ヤマベ問題が解ける。</p>
            </ContentBox>

            <p className="leading-relaxed">仮定 <InlineMath math="Y(M, [g]) < Y(S^n)" /> が、常に成り立つかどうかは、次の節の主題です。常に <InlineMath math="Y(M, [g]) \le Y(S^n)" /> が成り立つこと（オーバンの不等式）が、次の節で示されます。</p>

            <ContentBox type="remark" title="ヤマベ問題の解決の歴史">
                <p>ヤマベ（1960）は、問題を提起し、証明を試みましたが、微分の評価に誤りがありました。トゥルーディンガー（1968）は、<InlineMath math="Y(M, [g]) \le 0" /> の場合を解決しました（Theorem 5.2-2 の仮定が自明）。オーバン（1976）は、<InlineMath math="n \ge 6" /> で、局所的に共形平坦でない場合に、ワイル・テンソルを使って <InlineMath math="Y(M, [g]) < Y(S^n)" /> を示し、<InlineMath math="n = 3, 4, 5" /> と、局所共形平坦な場合を残しました。シェーン（1984）は、残りの場合に、正質量定理（次の節以降）を使って、<InlineMath math="Y(M, [g]) < Y(S^n)" /> を示し、ヤマベ問題を完全に解決しました。</p>
                <p>解は、一意とは限りません。たとえば、<InlineMath math="S^1(T) \times S^{n-1}" />（<InlineMath math="T" /> が大きいとき）の共形類には、複数の解が存在することが、シェーン（1989）により示されています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ヤマベ問題を、非線形楕円型方程式の変分問題に書き換え、劣臨界近似によって、条件付きで解を得ました。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヤマベ問題は、<InlineMath math="-a_n\Delta u + su = \lambda u^{p-1}" />（<InlineMath math="p = 2n/(n-2)" />）の正の解 <InlineMath math="u" /> を求める問題で、解 <InlineMath math="u" /> から、スカラー曲率が定数の共形計量 <InlineMath math="u^{4/(n-2)}g" /> が得られる。</li>
                    <li>ヤマベ汎関数 <InlineMath math="Q_g(u)" /> は、全スカラー曲率を体積で正規化したもので、臨界点がヤマベ方程式の解である。ヤマベ定数 <InlineMath math="Y(M, [g]) = \inf Q_g" /> は、有限である。</li>
                    <li>臨界指数 <InlineMath math="p" /> では、<InlineMath math="H^1 \to L^p" /> がコンパクトでなく、バブルが集中する。劣臨界 <InlineMath math="q < p" /> では最小点が存在する。</li>
                    <li><InlineMath math="Y(M, [g]) < Y(S^n)" /> ならば、ヤマベ問題が解ける（トゥルーディンガー＝オーバン）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
