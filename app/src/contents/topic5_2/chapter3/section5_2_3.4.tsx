import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP34 } from '../figures/Figures';

export default function HeatKernelFundamentalSolution() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、有界領域での熱方程式の解を、固有関数による展開で表しました。この節では、領域全体が <InlineMath math="\mathbb{R}^n" /> の場合を考えます。このとき、境界がないので、固有関数の展開は使えませんが、代わりに、すべての解が、一つの関数（熱核）との畳み込みで書けます。熱核は、点に集中した熱源から、熱がどう広がるかを表す関数です。</p>

            <p className="leading-relaxed">熱核の具体的な形から、熱の伝わり方についての、さまざまな評価が得られます。また、最大値原理が、熱核が正で全積分が <InlineMath math="1" /> であるという性質の言い換えであることも分かります。この節では、<InlineMath math="n" /> 次元の熱方程式 <InlineMath math="\partial_tu = \Delta u" /> を考えます。1 次元の熱核は、3-5 微分方程式II の Definition 7.2-1 で扱いました。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="n" /> 次元の熱核</h2>

            <ContentBox type="definition" title={<span>Definition 3.4-1 (<InlineMath math="n" /> 次元の熱核)</span>}>
                <p><InlineMath math="x \in \mathbb{R}^n" />、<InlineMath math="t > 0" /> に対し、次で定まる関数 <InlineMath math="\Phi" /> を、熱方程式 <InlineMath math="\partial_tu = \Delta u" /> の<b>熱核</b>（<b>基本解</b>）という。</p>
                <BlockMath math="\Phi(x, t) = \frac{1}{(4\pi t)^{n/2}}\,e^{-|x|^2/(4t)}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (熱核の値)">
                <p><InlineMath math="n = 3" />、<InlineMath math="t = \dfrac{1}{4\pi}" /> では、<InlineMath math="4\pi t = 1" /> なので、<InlineMath math="\Phi(0, t) = 1" />、<InlineMath math="\Phi(x, t) = e^{-\pi|x|^2}" /> である。また、<InlineMath math="n = 1" />、<InlineMath math="t = \dfrac{1}{4}" /> では、<InlineMath math="\Phi(x, t) = \dfrac{1}{\sqrt{\pi}}e^{-x^2}" /> で、<InlineMath math="\Phi(0, t) = \dfrac{1}{\sqrt{\pi}} \approx 0.564" /> である。時間が <InlineMath math="0" /> に近づくと、<InlineMath math="\Phi(0, t) = (4\pi t)^{-n/2}" /> は、限りなく大きくなる。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>1 次元の熱核 <InlineMath math="\Phi(x, t)" />（Example 3.4-1。<InlineMath math="t = 1/16, 1/4, 1" />。<InlineMath math="t" /> が増えると、山は低く、裾は広くなる）</>}>
                <FigP34 />
            </Figure>

            <p className="leading-relaxed">熱核の基本的な性質を、まとめます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (熱核の性質)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="\Phi" /> は <InlineMath math="\mathbb{R}^n \times (0, \infty)" /> で、<InlineMath math="C^\infty" /> 級で、<InlineMath math="\partial_t\Phi = \Delta\Phi" /> を満たす。</p>
                <p>(2) <InlineMath math="\Phi > 0" /> で、各 <InlineMath math="t > 0" /> について、次が成り立つ。</p>
                <BlockMath math="\int_{\mathbb{R}^n}\Phi(x, t)\,dx = 1" />
                <p>(3) 任意の <InlineMath math="\delta > 0" /> について、<InlineMath math="t \to +0" /> のとき、<InlineMath math="\displaystyle \int_{|x| \ge \delta}\Phi(x, t)\,dx \to 0" /> である。</p>
                <p>(4) <InlineMath math="t, s > 0" /> について、<InlineMath math="\Phi(\cdot, t) * \Phi(\cdot, s) = \Phi(\cdot, t + s)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\partial_{x_i}\Phi = -\dfrac{x_i}{2t}\Phi" />、<InlineMath math="\partial_{x_i}^2\Phi = \Bigl(-\dfrac{1}{2t} + \dfrac{x_i^2}{4t^2}\Bigr)\Phi" /> なので、<InlineMath math="\Delta\Phi = \Bigl(-\dfrac{n}{2t} + \dfrac{|x|^2}{4t^2}\Bigr)\Phi" /> である。一方、<InlineMath math="\partial_t\Phi = \Bigl(-\dfrac{n}{2t} + \dfrac{|x|^2}{4t^2}\Bigr)\Phi" /> で、両者は一致する。</p>
                <p>(2) <InlineMath math="\Phi" /> は、1 次元の熱核の積なので、1 次元のガウス積分 <InlineMath math="\displaystyle \int_{\mathbb{R}}e^{-y^2/(4t)}dy = \sqrt{4\pi t}" /> から、全積分は <InlineMath math="1" /> である。(3) <InlineMath math="x = \sqrt{t}\,w" /> と変数変換すると、<InlineMath math="\displaystyle \int_{|x| \ge \delta}\Phi(x, t)\,dx = \int_{|w| \ge \delta/\sqrt{t}}\Phi(w, 1)\,dw" /> で、<InlineMath math="\Phi(\cdot, 1)" /> は可積分なので、<InlineMath math="t \to +0" /> で <InlineMath math="0" /> に収束する。</p>
                <p>(4) <InlineMath math="\displaystyle \Phi(x, t) = \prod_{i=1}^n\varphi_t(x_i)" />（<InlineMath math="\varphi_t" /> は 1 次元の熱核）と書ける。1 次元の半群性（3-5 微分方程式II の Proposition 7.2-2）により、<InlineMath math="\varphi_t * \varphi_s = \varphi_{t+s}" /> である。フビニの定理（3-3 測度論 の Theorem 5.4-1）により、<InlineMath math="n" /> 次元の畳み込み <InlineMath math="\Phi(t) * \Phi(s)" /> は、各変数についての 1 次元の畳み込みの積になり、<InlineMath math="\displaystyle \prod_i\varphi_{t+s}(x_i) = \Phi(x, t + s)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(4) は、1 次元でも成り立った半群性で、「時間 <InlineMath math="t" /> だけ拡散してから、時間 <InlineMath math="s" /> だけ拡散する」ことが、「時間 <InlineMath math="t + s" /> だけ拡散する」ことに等しいことを表します。</p>

            <ContentBox type="example" title="Example 3.4-2 (半群性の分散による確認)">
                <p><InlineMath math="n = 1" /> では、<InlineMath math="\Phi(\cdot, t)" /> は、平均 <InlineMath math="0" />、分散 <InlineMath math="2t" /> の正規分布の密度関数である。独立な確率変数の和の分散は、分散の和なので、<InlineMath math="\Phi(t) * \Phi(s)" /> は分散 <InlineMath math="2t + 2s = 2(t + s)" /> の正規分布の密度、すなわち <InlineMath math="\Phi(t + s)" /> である。たとえば、<InlineMath math="t = s = \dfrac{1}{4}" /> では、<InlineMath math="\Phi(t) * \Phi(s)" /> は、分散 <InlineMath math="1" /> の正規分布で、<InlineMath math="\Phi(\cdot, 1/2)" /> に等しい。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシー問題の解</h2>

            <p className="leading-relaxed">熱核を使うと、全空間のコーシー問題の解が、書き下せます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (全空間のコーシー問題)">
                <p><InlineMath math="g" /> を、<InlineMath math="\mathbb{R}^n" /> 上の有界連続関数とし、次で <InlineMath math="u" /> を定める。</p>
                <BlockMath math="u(x, t) = \int_{\mathbb{R}^n}\Phi(x - y, t)\,g(y)\,dy = (\Phi(t) * g)(x)" />
                <p>このとき、<InlineMath math="u \in C^\infty(\mathbb{R}^n \times (0, \infty))" /> で、<InlineMath math="\partial_tu = \Delta u" /> を満たす。また、<InlineMath math="\inf g \le u \le \sup g" /> で、すべての <InlineMath math="x_0 \in \mathbb{R}^n" /> について、<InlineMath math="(x, t) \to (x_0, 0)" />（<InlineMath math="t > 0" />）のとき、<InlineMath math="u(x, t) \to g(x_0)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t \ge t_0 > 0" /> では、<InlineMath math="\Phi" /> の任意の階数の偏導関数は、<InlineMath math="(1 + |x|)^m e^{-|x|^2/(4t)}" /> の形の項の和で、<InlineMath math="m" /> は階数で決まるので、<InlineMath math="x" /> について可積分な関数 <InlineMath math="\Psi(x) = C(1 + |x|)^me^{-|x|^2/(8T)}" /> で、<InlineMath math="t \in [t_0, T]" /> に対して一様に押さえられる。<InlineMath math="g" /> は有界なので、積分記号下の微分ができ、<InlineMath math="\partial_tu - \Delta u = \displaystyle \int(\partial_t - \Delta_x)\Phi(x - y, t)\,g(y)\,dy = 0" /> である。</p>
                <p><InlineMath math="\Phi > 0" /> と <InlineMath math="\int\Phi = 1" /> から、<InlineMath math="u" /> は、<InlineMath math="g" /> の値の加重平均で、<InlineMath math="\inf g \le u \le \sup g" /> である。最後に、<InlineMath math="x_0" /> を固定し、<InlineMath math="\varepsilon > 0" /> をとる。<InlineMath math="g" /> の連続性から、<InlineMath math="\delta > 0" /> が存在して、<InlineMath math="|y - x_0| < \delta" /> ならば <InlineMath math="|g(y) - g(x_0)| < \varepsilon" /> である。<InlineMath math="|x - x_0| < \delta/2" /> なら、</p>
                <BlockMath math="\begin{aligned}|u(x, t) - g(x_0)| &\le \int\Phi(x - y, t)\,|g(y) - g(x_0)|\,dy \\ &\le \varepsilon + 2\sup|g|\int_{|z| \ge \delta/2}\Phi(z, t)\,dz\end{aligned}" />
                <p>となる。ここで、<InlineMath math="|y - x_0| \ge \delta" /> ならば <InlineMath math="|x - y| \ge \delta/2" /> を使った。Proposition 3.4-1 の (3) により、右辺は、<InlineMath math="t" /> が小さければ <InlineMath math="2\varepsilon" /> 以下になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不連続な初期値の例で、解の様子を確かめます。</p>

            <ContentBox type="example" title="Example 3.4-3 (区間を初期値とする熱方程式)">
                <p><InlineMath math="n = 1" />、<InlineMath math="g = \mathbf{1}_{(-1, 1)}" />（区間 <InlineMath math="(-1, 1)" /> の指示関数）とする。<InlineMath math="g" /> は連続ではないが、<InlineMath math="u = \Phi(t) * g" /> は、<InlineMath math="t > 0" /> で意味をもち、原点では、次のようになる。</p>
                <BlockMath math="u(0, t) = \int_{-1}^1\frac{1}{\sqrt{4\pi t}}e^{-y^2/(4t)}dy = \operatorname{erf}\Bigl(\frac{1}{2\sqrt{t}}\Bigr)" />
                <p>たとえば <InlineMath math="t = \dfrac{1}{4}" /> では、<InlineMath math="\operatorname{erf}(1) \approx 0.8427" /> で、<InlineMath math="0 \le u \le 1" /> を満たす。<InlineMath math="t \to \infty" /> では <InlineMath math="u(0, t) \approx \dfrac{1}{\sqrt{\pi t}} \to 0" /> で、熱が全体に広がって、薄まる。</p>
            </ContentBox>

            <p className="leading-relaxed">熱核が非負で全積分 <InlineMath math="1" /> であることから、解の大きさについての、いくつかの評価が得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (熱核による減衰評価)">
                <p><InlineMath math="u(t) = \Phi(t) * g" /> とする。<InlineMath math="1 \le p \le \infty" /> ならば、次が成り立つ。</p>
                <BlockMath math="\|u(t)\|_{L^p} \le \|g\|_{L^p}" />
                <p>また、次の 2 つが成り立つ。</p>
                <BlockMath math="\begin{aligned}\|u(t)\|_{L^\infty} &\le (4\pi t)^{-n/2}\|g\|_{L^1}, \\ \|u(t)\|_{L^\infty} &\le (8\pi t)^{-n/4}\|g\|_{L^2}\end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p < \infty" /> とする。<InlineMath math="\Phi(x - \cdot, t)\,dy" /> は、全質量 <InlineMath math="1" /> の確率測度なので、イェンセンの不等式から、<InlineMath math="|u(x, t)|^p \le \displaystyle \int\Phi(x - y, t)\,|g(y)|^p\,dy" /> である。<InlineMath math="x" /> で積分して、フビニの定理（3-3 測度論 の Theorem 5.4-1）を使うと、<InlineMath math="\|u(t)\|_{L^p}^p \le \|g\|_{L^p}^p" /> を得る。<InlineMath math="p = \infty" /> は、加重平均であることから明らかである。</p>
                <p><InlineMath math="\Phi(z, t) \le (4\pi t)^{-n/2}" /> なので、<InlineMath math="|u(x, t)| \le (4\pi t)^{-n/2}\|g\|_{L^1}" /> である。また、コーシー＝シュワルツの不等式から、<InlineMath math="|u(x, t)| \le \|\Phi(\cdot, t)\|_{L^2}\|g\|_{L^2}" /> で、Proposition 3.4-1 の (4) により、<InlineMath math="\|\Phi(\cdot, t)\|_{L^2}^2 = (\Phi(t) * \Phi(t))(0) = \Phi(0, 2t) = (8\pi t)^{-n/2}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">評価の大きさを、数値で確かめます。</p>

            <ContentBox type="example" title="Example 3.4-4 (熱の薄まり方)">
                <p><InlineMath math="n = 3" />、<InlineMath math="g \ge 0" />、<InlineMath math="\|g\|_{L^1} = 1" />（全熱量が <InlineMath math="1" />）とする。Theorem 3.4-2 から、<InlineMath math="u(x, t) \le (4\pi t)^{-3/2}" /> で、<InlineMath math="t = \dfrac{1}{4\pi}" /> では <InlineMath math="u \le 1" />、<InlineMath math="t = \dfrac{1}{\pi}" /> では <InlineMath math="u \le 4^{-3/2} = \dfrac{1}{8}" /> である。時間が 4 倍になると、最大値の上界は <InlineMath math="8" /> 分の <InlineMath math="1" /> になる。次元 <InlineMath math="n" /> が大きいほど、拡散による薄まりは、速い。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有界領域との比較</h2>

            <p className="leading-relaxed">熱核は、有界領域での解半群 <InlineMath math="S(t)" /> とも、結びつきます。有界領域では、熱が境界から逃げるので、<InlineMath math="S(t)g" /> は、全空間の解より小さくなるはずです。</p>

            <ContentBox type="theorem" title="Theorem 3.4-3 (全空間の解との比較)">
                <p><InlineMath math="\Omega" /> を、有界な開集合とし、<InlineMath math="L = -\Delta" /> とする。<InlineMath math="g \in L^2(\Omega)" />、<InlineMath math="g \ge 0" /> とし、<InlineMath math="\bar{g}" /> を、<InlineMath math="g" /> の <InlineMath math="\Omega" /> の外を <InlineMath math="0" /> とする延長とする。このとき、ほとんどすべての <InlineMath math="x \in \Omega" />、<InlineMath math="t > 0" /> について、次が成り立つ。</p>
                <BlockMath math="(S(t)g)(x) \le (\Phi(t) * \bar{g})(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）<InlineMath math="u_1 = S(t)g" />、<InlineMath math="u_2 = \Phi(t) * \bar{g}" /> とおく。<InlineMath math="g \not\equiv 0" /> なら、<InlineMath math="u_2 > 0" /> である。<InlineMath math="u_2 \in L^2(0, T; H^1(\Omega))" />、<InlineMath math="u_2' = \Delta u_2 \in L^2(0, T; H^{-1}(\Omega))" /> で、Theorem 3.4-1 により <InlineMath math="u_2" /> は <InlineMath math="t > 0" /> で熱方程式を満たす。<InlineMath math="w = u_1 - u_2" /> とおく。<InlineMath math="w^+ = \max(w, 0) \le u_1^+" /> で、<InlineMath math="u_1 \in H_0^1" /> なので、<InlineMath math="w^+ \in H_0^1" /> である（<InlineMath math="H^1" /> の非負関数が、<InlineMath math="H_0^1" /> の関数で押さえられると、<InlineMath math="H_0^1" /> に属する）。<InlineMath math="w^+" /> を、<InlineMath math="u_1" /> と <InlineMath math="u_2" /> の弱形式の差に代入し、Lemma 3.2-1 の証明と同様に <InlineMath math="\dfrac{1}{2}\dfrac{d}{dt}\|w^+\|^2 = \langle w', w^+\rangle" /> を用いると、次を得る。</p>
                <BlockMath math="\frac{1}{2}\frac{d}{dt}\|w^+\|_{L^2}^2 = -\int_\Omega|\nabla w^+|^2\,dx \le 0" />
                <p>初期値は、<InlineMath math="w^+(0) = (g - \bar{g})^+ = 0" /> なので、<InlineMath math="w^+ \equiv 0" />、つまり <InlineMath math="u_1 \le u_2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有界領域の解と、全空間の解の差を、区間で確かめます。</p>

            <ContentBox type="example" title="Example 3.4-5 (区間の中点での比較)">
                <p><InlineMath math="\Omega = (0, 1)" /> で、中点 <InlineMath math="1/2" /> に集中する初期値（デルタ関数）を考えると、<InlineMath math="S(t)g" /> の中点での値は、ディリクレ熱核 <InlineMath math="\displaystyle p(t) = \displaystyle \sum_{k=1}^\infty e^{-k^2\pi^2t}\bigl(\sqrt{2}\sin\tfrac{k\pi}{2}\bigr)^2 = 2\sum_{k\text{ は奇数}}e^{-k^2\pi^2t}" /> になる。Theorem 3.4-3 により、<InlineMath math="p(t) \le \Phi(0, t) = (4\pi t)^{-1/2}" /> である。数値で確かめると、<InlineMath math="t = 0.01" /> では、<InlineMath math="p(t) \approx 2.82095" />、<InlineMath math="\Phi(0, t) \approx 2.82095" /> で、ほぼ等しい。<InlineMath math="t = 0.05" /> では、<InlineMath math="p(t) \approx 1.2446" />、<InlineMath math="\Phi(0, t) \approx 1.2616" /> で、境界の影響が現れ、<InlineMath math="p(t)" /> が小さくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">熱核の性質から、熱の伝わり方について、読み取れることをまとめます。</p>

            <ContentBox type="remark" title="熱核と最大値原理・無限伝播速度">
                <p>熱核 <InlineMath math="\Phi" /> は、すべての <InlineMath math="x" /> で正です。したがって、初期値が非負で <InlineMath math="0" /> でなければ、たとえ、ある小さな集合の外で <InlineMath math="0" /> であっても、<InlineMath math="t > 0" /> では、解は、あらゆる点で正になります。熱の伝わる速さは、無限です。これは、次の章の波動方程式（有限伝播速度）と、対照的な性質です。</p>
                <p>一方、<InlineMath math="\Phi" /> は、<InlineMath math="|x|" /> が大きいところで、<InlineMath math="e^{-|x|^2/(4t)}" /> という、ガウス型の速さで小さくなります。遠くへの伝わり方は、事実上、<InlineMath math="|x| \lesssim \sqrt{t}" /> の範囲に限られます。また、解が、初期値の加重平均であること（Theorem 3.4-1）は、最大値原理の別の見方です。1 次元の場合の最大値原理は、3-5 微分方程式II の Theorem 7.5-1 に現れています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、熱核を使って、全空間のコーシー問題の解を具体的に書き下し、その評価を得ました。次の §3.5 では、解がなぜ滑らかになるのかを、平滑化の評価で調べます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> 次元の熱核 <InlineMath math="\Phi(x, t) = (4\pi t)^{-n/2}e^{-|x|^2/(4t)}" /> は、熱方程式を満たし、正で、全積分が <InlineMath math="1" /> で、半群性をもつ（Proposition 3.4-1）。</li>
                    <li>有界連続な初期値 <InlineMath math="g" /> に対し、<InlineMath math="\Phi(t) * g" /> は、<InlineMath math="t > 0" /> で滑らかな解で、<InlineMath math="g" /> の値の範囲に収まり、<InlineMath math="t \to 0" /> で <InlineMath math="g" /> に収束する（Theorem 3.4-1）。</li>
                    <li>熱核から、<InlineMath math="L^p" /> 収縮と、<InlineMath math="L^1 \to L^\infty" />、<InlineMath math="L^2 \to L^\infty" /> の減衰評価が得られる（Theorem 3.4-2）。有界領域の解は、全空間の解で上から押さえられる（Theorem 3.4-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
