import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HolderSchauder() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでの正則性は、ソボレフ空間 <InlineMath math="H^m" /> で測りました。これに対し、この節では、関数のなめらかさを、ヘルダー連続性で測ります。ヘルダー空間は、古典解（連続な 2 階の微分をもつ解）を、適切なノルムで扱える空間で、ポアソン方程式 <InlineMath math="-\Delta u = f" /> の右辺 <InlineMath math="f" /> がヘルダー連続なら、解 <InlineMath math="u" /> の 2 階の微分もヘルダー連続になる、というシャウダー評価が成り立ちます。</p>

            <p className="leading-relaxed">興味深いのは、<InlineMath math="f" /> が連続なだけでは、解が <InlineMath math="C^2" /> 級になるとは限らないことです。ヘルダー連続性は、<InlineMath math="C^2" /> 解を得るために必要な、ちょうど良い条件になっています。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘルダー空間</h2>

            <ContentBox type="definition" title="Definition 2.6-1 (ヘルダー空間)">
                <p><InlineMath math="0 < \alpha \le 1" /> とする。<InlineMath math="u: \Omega \to \mathbb{R}" /> の<b>ヘルダー半ノルム</b>を、<InlineMath math="\displaystyle [u]_\alpha = \displaystyle \sup_{x \ne y}\dfrac{|u(x) - u(y)|}{|x - y|^\alpha}" /> で定める。整数 <InlineMath math="k \ge 0" /> に対し、<b>ヘルダー空間</b> <InlineMath math="C^{k,\alpha}(\bar{\Omega})" /> を、<InlineMath math="u \in C^k(\bar{\Omega})" /> で、<InlineMath math="|\beta| = k" /> をみたすすべての <InlineMath math="\beta" /> について <InlineMath math="[D^\beta u]_\alpha < \infty" /> となるものの全体とし、ノルムを次で定める。</p>
                <BlockMath math="\|u\|_{C^{k,\alpha}} = \sum_{|\beta| \le k}\sup|D^\beta u| + \sum_{|\beta| = k}[D^\beta u]_\alpha" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-1 (ヘルダー連続だが微分可能でない関数)">
                <p><InlineMath math="\Omega = (-1, 1)" /> で、<InlineMath math="u(x) = |x|^{1/2}" /> は、<InlineMath math="|\sqrt{a} - \sqrt{b}| \le \sqrt{|a - b|}" /> により、<InlineMath math="[u]_{1/2} \le 1" /> で、<InlineMath math="u \in C^{0,1/2}" /> である。しかし、リプシッツ連続ではなく（原点で <InlineMath math="|u(x) - u(0)|/|x| = |x|^{-1/2} \to \infty" />）、<InlineMath math="C^{0,1}" /> には属さない。<InlineMath math="u(x) = |x|^{1+\alpha}" />（<InlineMath math="0 < \alpha < 1" />）では、<InlineMath math="u'(x) = (1 + \alpha)|x|^\alpha\operatorname{sgn}x" /> が <InlineMath math="C^{0,\alpha}" /> に属するので、<InlineMath math="u \in C^{1,\alpha}" /> だが、<InlineMath math="C^2" /> ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">ヘルダー空間は、次の基本的な性質をもちます。</p>

            <ContentBox type="proposition" title="Proposition 2.6-1 (ヘルダー空間の性質)">
                <p><InlineMath math="\Omega" /> を有界な開集合とする。</p>
                <p>(1) <InlineMath math="C^{k,\alpha}(\bar{\Omega})" /> は、バナッハ空間である。</p>
                <p>(2) <InlineMath math="u, v \in C^{0,\alpha}(\bar{\Omega})" /> ならば、積 <InlineMath math="uv \in C^{0,\alpha}" /> で、<InlineMath math="\|uv\|_{C^{0,\alpha}} \le \|u\|_{C^{0,\alpha}}\|v\|_{C^{0,\alpha}}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(u_m)" /> をコーシー列とすると、<InlineMath math="D^\beta u_m" />（<InlineMath math="|\beta| \le k" />）は一様収束し、極限 <InlineMath math="u \in C^k" /> に対し <InlineMath math="D^\beta u_m \to D^\beta u" /> である。ヘルダー半ノルムについては、<InlineMath math="|D^\beta(u_m - u_l)(x) - D^\beta(u_m - u_l)(y)| \le \varepsilon|x - y|^\alpha" />（<InlineMath math="m, l" /> が大きいとき）で <InlineMath math="l \to \infty" /> とすると、<InlineMath math="[D^\beta(u_m - u)]_\alpha \le \varepsilon" /> を得る。</p>
                <p>(2) <InlineMath math="|uv(x) - uv(y)| \le |u(x)||v(x) - v(y)| + |v(y)||u(x) - u(y)|" /> により、<InlineMath math="[uv]_\alpha \le \sup|u|[v]_\alpha + \sup|v|[u]_\alpha" /> である。したがって、<InlineMath math="\|uv\|_{C^{0,\alpha}} = \sup|uv| + [uv]_\alpha \le \|u\|\|v\|" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ニュートン・ポテンシャルとシャウダー評価</h2>

            <p className="leading-relaxed">ポアソン方程式 <InlineMath math="-\Delta w = f" /> の、<InlineMath math="\mathbb{R}^n" /> 全体での解は、基本解 <InlineMath math="\Gamma" /> との畳み込みで書けます。ここで、<InlineMath math="\omega_n" /> を単位球の体積として、次のようにおきます。</p>

            <BlockMath math="\begin{aligned}\Gamma(x) &= \frac{1}{n(n - 2)\omega_n}|x|^{2-n} \quad (n \ge 3) \\ \Gamma(x) &= -\frac{1}{2\pi}\ln|x| \quad (n = 2)\end{aligned}" />

            <p className="leading-relaxed"><InlineMath math="-\Delta\Gamma = \delta_0" /> です。<InlineMath math="f" /> の<b>ニュートン・ポテンシャル</b>は、<InlineMath math="w(x) = \displaystyle \int\Gamma(x - y)f(y)\,dy" /> です。</p>

            <ContentBox type="theorem" title="Theorem 2.6-1 (ニュートン・ポテンシャルのヘルダー評価)">
                <p><InlineMath math="0 < \alpha < 1" /> とし、<InlineMath math="f \in C^{0,\alpha}(\mathbb{R}^n)" /> で、台は単位球 <InlineMath math="B_1" /> に含まれるとする。このとき、<InlineMath math="w = \Gamma * f \in C^{2,\alpha}(\mathbb{R}^n)" /> で、<InlineMath math="-\Delta w = f" /> が成り立ち、次の評価が成り立つ。</p>
                <BlockMath math="\|w\|_{C^{2,\alpha}(B_2)} \le C\|f\|_{C^{0,\alpha}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) <InlineMath math="|\partial_i\Gamma(z)| \le C|z|^{1-n}" /> は局所可積分なので、<InlineMath math="w \in C^1" /> で <InlineMath math="\partial_iw = \displaystyle \int\partial_i\Gamma(x - y)f(y)\,dy" /> である。2 階の微分の核は <InlineMath math="|D^2\Gamma(z)| \le C|z|^{-n}" /> で可積分でないが、<InlineMath math="\Gamma" /> が <InlineMath math="z \ne 0" /> で調和（<InlineMath math="\sum\partial_{ii}\Gamma = 0" />）で、核が球対称な形をもつことから、球面 <InlineMath math="|z| = r" /> 上での平均は <InlineMath math="0" /> である。また、超関数としては、<InlineMath math="\partial_{ij}\Gamma" /> は、主値積分 <InlineMath math="\mathrm{p.v.}\,\partial_{ij}\Gamma" /> と、点の寄与 <InlineMath math="-\dfrac{\delta_{ij}}{n}\delta_0" /> の和になる。これらを使うと、<InlineMath math="x" /> を中心とする球 <InlineMath math="B = B(x, \rho) \supset \operatorname{supp}f" /> をとって、次の形で書ける。</p>
                <BlockMath math="\begin{aligned}\partial_{ij}w(x) &= \int_B\partial_{ij}\Gamma(x - y)\bigl(f(y) - f(x)\bigr)\,dy \\ &\quad - \frac{\delta_{ij}}{n}f(x)\end{aligned}" />
                <p>第 1 項の被積分関数は、<InlineMath math="|f(y) - f(x)| \le [f]_\alpha|x - y|^\alpha" /> により、<InlineMath math="|x - y|^{\alpha - n}" /> で抑えられ、可積分である。したがって、<InlineMath math="w \in C^2" /> で、<InlineMath math="-\Delta w = f" /> である（第 1 項のトレースは <InlineMath math="\displaystyle \sum_i\partial_{ii}\Gamma = 0" /> により <InlineMath math="0" /> で、第 2 項のトレースが <InlineMath math="-f(x)" /> なので、<InlineMath math="\Delta w = -f" />）。</p>
                <p>ヘルダー評価は、<InlineMath math="x, x'" /> に対し <InlineMath math="d = |x - x'|" /> とおき、積分領域を <InlineMath math="\{|x - y| < 2d\}" /> と外側に分けて、近くでは <InlineMath math="|x - y|^{\alpha-n}" /> の積分が <InlineMath math="d^\alpha" /> で抑えられること、外側では、<InlineMath math="|D^2\Gamma(x - y) - D^2\Gamma(x' - y)| \le Cd|x - y|^{-n-1}" /> から、積分が <InlineMath math="d^\alpha" /> で抑えられることを使って得る。これは、標準的な特異積分の議論（カルデロン＝ジグムント型）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ニュートン・ポテンシャルの評価に加えて、調和関数の微分の評価が必要です。</p>

            <ContentBox type="lemma" title="Lemma 2.6-1 (調和関数の微分の評価)">
                <p><InlineMath math="h" /> が <InlineMath math="B(x_0, r)" /> で調和ならば、<InlineMath math="k" /> 階の微分について、次が成り立つ。</p>
                <BlockMath math="|D^\beta h(x_0)| \le \Bigl(\frac{nk}{r}\Bigr)^k\sup_{B(x_0, r)}|h| \qquad (|\beta| = k)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k = 1" /> では、<InlineMath math="\partial_ih" /> も調和なので、平均値の性質（3-5 微分方程式II の Theorem 8.2-1）と発散定理により、<InlineMath math="\displaystyle \partial_ih(x) = \dfrac{1}{|B_\rho|}\displaystyle \int_{\partial B(x, \rho)}h\,\nu_i\,dS" /> で、<InlineMath math="|\partial_ih(x)| \le \dfrac{|\partial B_\rho|}{|B_\rho|}\sup|h| = \dfrac{n}{\rho}\sup|h|" /> である。<InlineMath math="k" /> 階では、半径 <InlineMath math="r/k" /> ずつ小さくした球の列に、この評価を <InlineMath math="k" /> 回使うと、<InlineMath math="|D^\beta h(x_0)| \le \Bigl(\dfrac{nk}{r}\Bigr)^k\sup|h|" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上を組み合わせて、ポアソン方程式の内部シャウダー評価を示します。</p>

            <ContentBox type="theorem" title="Theorem 2.6-2 (ポアソン方程式の内部シャウダー評価)">
                <p><InlineMath math="0 < \alpha < 1" /> とし、<InlineMath math="u \in C^2(B_1)" /> が <InlineMath math="-\Delta u = f" />（<InlineMath math="B_1" /> 内）、<InlineMath math="f \in C^{0,\alpha}(\bar{B}_1)" /> をみたし、<InlineMath math="u" /> は有界とする。このとき、次が成り立つ。</p>
                <BlockMath math="\|u\|_{C^{2,\alpha}(B_{1/2})} \le C\Bigl(\sup_{B_1}|u| + \|f\|_{C^{0,\alpha}(B_1)}\Bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\chi \in C_c^\infty(B_1)" /> を、<InlineMath math="B_{3/4}" /> で <InlineMath math="1" /> とし、<InlineMath math="g = \chi f \in C^{0,\alpha}" /> とおく。<InlineMath math="w = \Gamma * g" /> とすると、Theorem 2.6-1（スケーリングで半径 <InlineMath math="1" /> に合わせたもの）により、<InlineMath math="\|w\|_{C^{2,\alpha}(B_1)} \le C\|f\|_{C^{0,\alpha}(B_1)}" /> で、<InlineMath math="B_{3/4}" /> で <InlineMath math="-\Delta w = f" /> である。</p>
                <p><InlineMath math="h = u - w" /> は <InlineMath math="B_{3/4}" /> で調和で、<InlineMath math="\sup|h| \le \sup|u| + C\|f\|_{C^{0,\alpha}}" /> である。Lemma 2.6-1 を、半径 <InlineMath math="1/4" /> の球（中心は <InlineMath math="B_{1/2}" /> の点）に使うと、<InlineMath math="B_{1/2}" /> で <InlineMath math="|D^\beta h| \le C\sup|h|" />（<InlineMath math="|\beta| \le 3" />）で、<InlineMath math="D^2h" /> のヘルダー半ノルムは <InlineMath math="3" /> 階の微分の上限で抑えられる。<InlineMath math="u = w + h" /> なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的なポアソン方程式で、ヘルダー指数の保存を確かめます。</p>

            <ContentBox type="example" title="Example 2.6-2 (ヘルダー連続性の保存)">
                <p><InlineMath math="n = 1" /> とし、<InlineMath math="-u'' = f" />、<InlineMath math="f(x) = |x|^\alpha" />（<InlineMath math="0 < \alpha < 1" />）とする。<InlineMath math="f \in C^{0,\alpha}" /> である。解は、<InlineMath math="u(x) = -\dfrac{|x|^{\alpha + 2}}{(\alpha + 1)(\alpha + 2)}" /> で、<InlineMath math="u'' = -|x|^\alpha" /> をみたす。<InlineMath math="u'' \in C^{0,\alpha}" /> なので、<InlineMath math="u \in C^{2,\alpha}" /> で、ヘルダー指数は、<InlineMath math="f" /> から <InlineMath math="u''" /> に、そのまま引き継がれる（Theorem 2.6-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">一般の係数をもつ方程式については、係数を各点で凍結して、定数係数の場合に帰着する方法（摂動（せつどう）の議論）で、同じ形の評価が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 2.6-3 (一般の楕円型方程式のシャウダー評価)">
                <p><InlineMath math="L = -\displaystyle \sum a_{ij}\partial_{ij} + \sum b_i\partial_i + c" /> の係数 <InlineMath math="a_{ij}, b_i, c" /> が <InlineMath math="C^{0,\alpha}(\bar{\Omega})" /> に属し、一様楕円的であるとする。<InlineMath math="u \in C^{2,\alpha}(\Omega)" /> が <InlineMath math="Lu = f \in C^{0,\alpha}" /> をみたすとき、<InlineMath math="V \subset\subset \Omega" /> について、次が成り立つ。</p>
                <BlockMath math="\|u\|_{C^{2,\alpha}(V)} \le C\bigl(\|u\|_{C^0(\Omega)} + \|f\|_{C^{0,\alpha}(\Omega)}\bigr)" />
                <p>さらに、<InlineMath math="\partial\Omega" /> が <InlineMath math="C^{2,\alpha}" /> 級で、<InlineMath math="c \ge 0" /> ならば、<InlineMath math="Lu = f" />（<InlineMath math="\Omega" /> 内）、<InlineMath math="u = g" />（<InlineMath math="\partial\Omega" /> 上）の解が、<InlineMath math="g \in C^{2,\alpha}(\bar{\Omega})" /> に対し、<InlineMath math="C^{2,\alpha}(\bar{\Omega})" /> にただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) 各点で係数を凍結した定数係数作用素 <InlineMath math="L_{x_0}" /> に、Theorem 2.6-2 と同様の評価が成り立ち（座標変換で <InlineMath math="-\Delta" /> に帰着）、<InlineMath math="L - L_{x_0}" /> の項は、小球での係数の振動が小さいことから、<InlineMath math="\|u\|_{C^{2,\alpha}}" /> の小さい倍数で吸収される。1 の分解で局所評価を貼り合わせ、<InlineMath math="\|u\|_{C^{2,\alpha}}" /> を、補間不等式で、<InlineMath math="\|u\|_{C^0}" /> に置き換える。存在は、連続法（係数を <InlineMath math="-\Delta" /> からつなぐ）と、弱最大値原理（Theorem 2.4-1）による一意性・<InlineMath math="C^0" /> 評価から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の例は、右辺 <InlineMath math="f" /> が連続なだけでは、<InlineMath math="C^2" /> 解が得られないことを示します。ヘルダー連続性が、ちょうど良い条件になっていることが分かります。</p>

            <ContentBox type="example" title={<span>Example 2.6-3 (<InlineMath math="f" /> が連続でも <InlineMath math="u \notin C^2" /> となる例)</span>}>
                <p><InlineMath math="n = 2" />、<InlineMath math="B = \{|x| < 1/2\}" /> とし、<InlineMath math="u(x) = x_1x_2\log\bigl|\log|x|\bigr|" /> とおく。直接計算すると、次を得る。</p>
                <BlockMath math="\Delta u = f(x) = \frac{4x_1x_2\bigl(2\ln|x|^2 - 1\bigr)}{|x|^2\bigl(\ln|x|^2\bigr)^2}" />
                <p><InlineMath math="|x_1x_2| \le |x|^2/2" /> なので、<InlineMath math="|f(x)| \le \dfrac{2\bigl(2|\ln|x|^2| + 1\bigr)}{(\ln|x|^2)^2} \to 0" />（<InlineMath math="x \to 0" />）で、<InlineMath math="f(0) = 0" /> とおくと、<InlineMath math="f" /> は連続である。一方、<InlineMath math="\partial_{12}u(x) \sim \log\bigl|\log|x|\bigr|" />（たとえば、対角線 <InlineMath math="x_1 = x_2 = t/\sqrt{2}" /> で計算すると、<InlineMath math="t = 10^{-2}, 10^{-4}, 10^{-8}, 10^{-16}" /> で、<InlineMath math="1.41, 2.16, 2.89, 3.59" />）は、原点で有界でなく、<InlineMath math="u \notin C^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、ヘルダー空間による理論が、この章の理論の中でどう位置づけられるかを述べます。</p>

            <ContentBox type="remark" title="ヘルダー空間による理論の位置づけ">
                <p>シャウダー評価は、<InlineMath math="C^{2,\alpha}" /> の古典解を、ヘルダー連続な非線形項をもつ方程式（準線形・完全非線形の楕円型方程式）まで扱う基礎で、ハルナックの不等式や、ド・ジョルジ＝ナッシュの定理（<InlineMath math="L^\infty" /> 係数の方程式の弱解のヘルダー連続性）と組み合わせて、非線形方程式の正則性を示す標準的な手順になっています。<InlineMath math="L^p" /> ノルムでの同様の評価（カルデロン＝ジグムントの <InlineMath math="W^{2,p}" /> 評価）もあり、<InlineMath math="C^{k,\alpha}" /> と <InlineMath math="W^{k,p}" /> は、相補的に使われます。</p>
                <p>これで楕円型方程式の弱解の理論（存在・正則性・最大値原理・固有値）が揃いました。次の章では、時間変数を含む放物型方程式を、同じ枠組みで扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、ヘルダー空間と、シャウダー評価を調べました。</p>

            <ContentBox type="note" title="§2.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヘルダー空間 <InlineMath math="C^{k,\alpha}" /> は、バナッハ空間で、<InlineMath math="C^{0,\alpha}" /> は積について閉じている（Definition 2.6-1、Proposition 2.6-1）。</li>
                    <li>ニュートン・ポテンシャルは、<InlineMath math="f \in C^{0,\alpha}" /> なら <InlineMath math="C^{2,\alpha}" /> に属し（Theorem 2.6-1）、これから、ポアソン方程式の内部シャウダー評価が従う（Theorem 2.6-2）。</li>
                    <li>一般の楕円型方程式にも、同様の評価が成り立つ（Theorem 2.6-3）。右辺が連続なだけでは、解は <InlineMath math="C^2" /> とは限らない（Example 2.6-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
