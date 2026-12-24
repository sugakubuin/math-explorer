import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Approximation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ソボレフ空間の元は、一般には、なめらかでありません。しかし、なめらかな関数で、<InlineMath math="W^{k,p}" /> のノルムの意味でいくらでも近似できることが分かると、不等式や公式を、なめらかな関数について示したうえで、極限をとって一般の元に拡張できます。この節では、軟化子による近似を調べ、ソボレフ空間でなめらかな関数が稠密（ちゅうみつ）であることを示します。</p>

            <p className="leading-relaxed">軟化子 <InlineMath math="\eta_\varepsilon" /> は、§1.1 で定義したものです。関数 <InlineMath math="u" /> に対し、<InlineMath math="\Omega_\varepsilon = \{x \in \Omega : \operatorname{dist}(x, \partial\Omega) > \varepsilon\}" /> 上で、<InlineMath math="u_\varepsilon = \eta_\varepsilon * u" />、すなわち <InlineMath math="\displaystyle u_\varepsilon(x) = \displaystyle \int_\Omega\eta_\varepsilon(x - y)u(y)\, dy" /> とおきます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">軟化子による局所的な近似</h2>

            <ContentBox type="lemma" title="Lemma 1.3-1 (軟化子による近似)">
                <p><InlineMath math="u \in W^{k,p}(\Omega)" />（<InlineMath math="1 \le p < \infty" />）とする。このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="u_\varepsilon \in C^\infty(\Omega_\varepsilon)" /> で、<InlineMath math="\Omega_\varepsilon" /> 上で <InlineMath math="D^\alpha u_\varepsilon = \eta_\varepsilon * D^\alpha u" />（<InlineMath math="|\alpha| \le k" />）である。</p>
                <p>(2) <InlineMath math="\Omega" /> にコンパクトに含まれる任意の開集合 <InlineMath math="V" /> について、<InlineMath math="\varepsilon \to 0" /> のとき、<InlineMath math="V" /> 上で <InlineMath math="u_\varepsilon \to u" /> が、<InlineMath math="W^{k,p}(V)" /> のノルムで成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x \in \Omega_\varepsilon" /> とする。積分記号下での微分により、<InlineMath math="u_\varepsilon \in C^\infty" /> で、<InlineMath math="\partial_{x_i}u_\varepsilon(x) = \displaystyle \int u(y)(\partial_i\eta_\varepsilon)(x - y)\, dy" /> である。<InlineMath math="y \mapsto \eta_\varepsilon(x - y)" /> はテスト関数で、その <InlineMath math="y_i" /> での微分は <InlineMath math="-(\partial_i\eta_\varepsilon)(x - y)" /> なので、弱微分の定義を使うと、次を得る。</p>
                <BlockMath math="\partial_iu_\varepsilon(x) = \int\partial_iu(y)\,\eta_\varepsilon(x - y)\, dy = (\eta_\varepsilon * \partial_iu)(x)" />
                <p>高階の微分も、この操作のくり返しで得られる。</p>
                <p>(2) <InlineMath math="\delta = \operatorname{dist}(V, \partial\Omega)/2" /> とし、<InlineMath math="f = D^\alpha u" /> を、<InlineMath math="\delta" />-近傍の外で <InlineMath math="0" /> とおいて <InlineMath math="\mathbb{R}^n" /> 全体に拡張する。<InlineMath math="\varepsilon < \delta" /> では、<InlineMath math="V" /> 上で <InlineMath math="D^\alpha u_\varepsilon = \eta_\varepsilon * f" /> である。<InlineMath math="L^p" /> での連続関数の稠密性（3-3 測度論 の Theorem 4.5-2）により、<InlineMath math="f" /> を <InlineMath math="g \in C_c(\mathbb{R}^n)" /> で近似すると、<InlineMath math="g" /> は一様連続なので、<InlineMath math="\|g(\cdot - z) - g\|_p \to 0" />（<InlineMath math="z \to 0" />）である。よって、<InlineMath math="\|f(\cdot - z) - f\|_p \to 0" />（<InlineMath math="z \to 0" />）が従う。ミンコフスキーの不等式（積分形）により、次を得る。</p>
                <BlockMath math="\begin{aligned}\|\eta_\varepsilon * f - f\|_{L^p} &\le \int\eta_\varepsilon(z)\|f(\cdot - z) - f\|_p\, dz \\ &\le \sup_{|z| \le \varepsilon}\|f(\cdot - z) - f\|_p\end{aligned}" />
                <p>右辺は <InlineMath math="\varepsilon \to 0" /> で <InlineMath math="0" /> に近づく。すべての <InlineMath math="|\alpha| \le k" /> について成り立つので、(2) を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、近似の様子を確かめます。</p>

            <ContentBox type="example" title={<span>Example 1.3-1 (<InlineMath math="|x|" /> の軟化)</span>}>
                <p><InlineMath math="\Omega = (-1, 1)" />、<InlineMath math="u(x) = |x|" /> とする。<InlineMath math="|x| \ge \varepsilon" /> では、<InlineMath math="\eta_\varepsilon * u = u" /> である（<InlineMath math="u" /> は、<InlineMath math="|x| \ge \varepsilon" /> の近傍で線形で、軟化子が偶関数だから）。<InlineMath math="|x| < \varepsilon" /> でも、<InlineMath math="|u_\varepsilon - u| \le \varepsilon" /> で、<InlineMath math="u_\varepsilon' = \eta_\varepsilon * \operatorname{sgn}" /> の絶対値は <InlineMath math="1" /> 以下である。したがって、次を得る。</p>
                <BlockMath math="\|u_\varepsilon - u\|_{H^1(-1/2, 1/2)}^2 \le 2\varepsilon^2 + 2\varepsilon\cdot4 \to 0" />
                <p>ここで、<InlineMath math="u_\varepsilon' - u'" /> は <InlineMath math="|x| < \varepsilon" /> の外で <InlineMath math="0" /> で、内で絶対値が <InlineMath math="2" /> 以下であることを使った。<InlineMath math="u_\varepsilon" /> は <InlineMath math="C^\infty" /> 級なので、折れ曲がりが、なめらかな関数でおきかえられている。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">大域的な近似</h2>

            <p className="leading-relaxed">軟化子による近似は、<InlineMath math="\Omega" /> の内部でしか使えません。境界まで近似するには、1 の分解を使って、局所的な近似を貼り合わせます。次の定理は、関数の境界での性質に何も仮定せずに、<InlineMath math="\Omega" /> 全体で、なめらかな関数による近似を与えます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (マイヤーズ＝セリンの定理)">
                <p><InlineMath math="1 \le p < \infty" /> とする。<InlineMath math="C^\infty(\Omega) \cap W^{k,p}(\Omega)" /> は、<InlineMath math="W^{k,p}(\Omega)" /> で稠密である。すなわち、<InlineMath math="u \in W^{k,p}(\Omega)" /> と <InlineMath math="\delta > 0" /> に対し、<InlineMath math="v \in C^\infty(\Omega) \cap W^{k,p}(\Omega)" /> で、<InlineMath math="\|u - v\|_{W^{k,p}} < \delta" /> をみたすものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="j \ge 1" /> に対し、<InlineMath math="\Omega_j = \{x \in \Omega : |x| < j,\ \operatorname{dist}(x, \partial\Omega) > 1/j\}" /> とおき、<InlineMath math="\Omega_0 = \Omega_{-1} = \emptyset" />、<InlineMath math="V_j = \Omega_{j+1}\setminus\overline{\Omega_{j-1}}" />（<InlineMath math="j \ge 1" />）とする。<InlineMath math="V_j" /> は開集合で、<InlineMath math="\displaystyle \bigcup_jV_j = \Omega" /> であり、各点は高々 3 個の <InlineMath math="V_j" /> に属する。<InlineMath math="\{\zeta_j\}" /> を、<InlineMath math="\{V_j\}" /> に従属する 1 の分解（<InlineMath math="\zeta_j \in C_c^\infty(V_j)" />、<InlineMath math="0 \le \zeta_j \le 1" />、<InlineMath math="\displaystyle \sum_j\zeta_j = 1" />）とする。</p>
                <p><InlineMath math="\zeta_ju \in W^{k,p}" /> で、台は <InlineMath math="V_j" /> の中のコンパクト集合に含まれる（積の規則、Proposition 1.1-2 のくり返し）。<InlineMath math="\delta > 0" /> に対し、<InlineMath math="\varepsilon_j > 0" /> を十分小さくとると、<InlineMath math="u_j = \eta_{\varepsilon_j}*(\zeta_ju)" /> は、台が <InlineMath math="V_j" /> に含まれる <InlineMath math="C_c^\infty(V_j)" /> の元で、Lemma 1.3-1 により、次を満たす。</p>
                <BlockMath math="\|u_j - \zeta_ju\|_{W^{k,p}(\Omega)} \le \frac{\delta}{2^{j+1}}" />
                <p><InlineMath math="\displaystyle v = \displaystyle \sum_ju_j" /> とおく。各点の近傍で、有限個の項しか <InlineMath math="0" /> でないので、<InlineMath math="v \in C^\infty(\Omega)" /> である。また、<InlineMath math="\displaystyle u = \displaystyle \sum_j\zeta_ju" /> なので、次を得る。</p>
                <BlockMath math="\|v - u\|_{W^{k,p}} \le \sum_j\|u_j - \zeta_ju\|_{W^{k,p}} \le \frac{\delta}{2}" />
                <p>よって、<InlineMath math="v \in W^{k,p}" /> で、<InlineMath math="\|u - v\| < \delta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">領域が全空間のとき、テスト関数でも近似できます。これは、<InlineMath math="W^{k,p}(\mathbb{R}^n)" /> には、「境界」がないことを意味します。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (全空間での稠密性)">
                <p><InlineMath math="1 \le p < \infty" /> のとき、<InlineMath math="W_0^{k,p}(\mathbb{R}^n) = W^{k,p}(\mathbb{R}^n)" /> である。すなわち、<InlineMath math="C_c^\infty(\mathbb{R}^n)" /> は <InlineMath math="W^{k,p}(\mathbb{R}^n)" /> で稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\zeta \in C_c^\infty(\mathbb{R}^n)" /> を、<InlineMath math="|x| \le 1" /> で <InlineMath math="1" />、<InlineMath math="|x| \ge 2" /> で <InlineMath math="0" /> とし、<InlineMath math="\zeta_R(x) = \zeta(x/R)" /> とおく。<InlineMath math="u \in W^{k,p}" /> に対し、<InlineMath math="\zeta_Ru" /> は台がコンパクトで、ライプニッツの規則により、<InlineMath math="D^\alpha(\zeta_Ru) - \zeta_RD^\alpha u" /> は、<InlineMath math="\partial^\beta\zeta_R = O(R^{-|\beta|})" /> を係数とする、<InlineMath math="u" /> の低階の微分の一次結合である。したがって、<InlineMath math="R \to \infty" /> で、優収束定理により、<InlineMath math="\zeta_Ru \to u" /> が <InlineMath math="W^{k,p}" /> で成り立つ。</p>
                <p>次に、<InlineMath math="\zeta_Ru" /> の台はコンパクトで、<InlineMath math="\Omega_\varepsilon = \mathbb{R}^n" /> なので、Lemma 1.3-1 により、<InlineMath math="\eta_\varepsilon*(\zeta_Ru) \in C_c^\infty" /> は、<InlineMath math="\varepsilon \to 0" /> で、<InlineMath math="\zeta_Ru" /> に <InlineMath math="W^{k,p}(\mathbb{R}^n)" /> で収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有界領域でも、境界がなめらかなら、領域の閉包上でなめらかな関数による近似ができます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-3 (境界までの近似)">
                <p><InlineMath math="\Omega" /> を有界な開集合で、境界 <InlineMath math="\partial\Omega" /> が <InlineMath math="C^1" /> 級とする。<InlineMath math="1 \le p < \infty" /> のとき、<InlineMath math="C^\infty(\bar{\Omega})" />（<InlineMath math="\bar{\Omega}" /> の近傍で定義された <InlineMath math="C^\infty" /> 関数の制限）は、<InlineMath math="W^{k,p}(\Omega)" /> で稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) 境界上の各点 <InlineMath math="x_0" /> の近傍で、<InlineMath math="\Omega" /> が、<InlineMath math="C^1" /> 級のグラフ <InlineMath math="x_n > \gamma(x')" /> の上側にあるように座標をとる。1 の分解で、<InlineMath math="u" /> を、各近傍に台をもつ関数 <InlineMath math="\zeta_ju" /> の和に分ける。各 <InlineMath math="\zeta_ju" /> を、<InlineMath math="x_n" /> の正の方向に <InlineMath math="\lambda\varepsilon" />（<InlineMath math="\lambda > 0" /> は、近傍の大きさによる定数）だけ平行移動して、<InlineMath math="u^\varepsilon(x) = (\zeta_ju)(x + \lambda\varepsilon e_n)" /> とすると、<InlineMath math="u^\varepsilon" /> は、<InlineMath math="\Omega" /> の内部で定義された関数の台が、境界から少し離れ、<InlineMath math="u^\varepsilon \to \zeta_ju" /> が <InlineMath math="W^{k,p}" /> で成り立つ（平行移動の連続性）。その後、<InlineMath math="\varepsilon" /> より小さい半径の軟化子で近似すると、<InlineMath math="C^\infty(\bar{\Omega})" /> の元が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">近似定理の応用として、弱微分についての連鎖律と、関数の正部分 <InlineMath math="u^+ = \max(u, 0)" /> の微分を求めます。後で、最大値原理や、非線形方程式の議論で使います。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (連鎖律と正部分)">
                <p><InlineMath math="u \in W^{1,p}_{\mathrm{loc}}(\Omega)" />（<InlineMath math="1 \le p < \infty" />）とする。</p>
                <p>(1) <InlineMath math="G \in C^1(\mathbb{R})" /> で <InlineMath math="G'" /> が有界ならば、<InlineMath math="G(u) \in W^{1,p}_{\mathrm{loc}}" /> で、<InlineMath math="\nabla G(u) = G'(u)\nabla u" /> である。</p>
                <p>(2) <InlineMath math="u^+ \in W^{1,p}_{\mathrm{loc}}" /> で、次が成り立つ。</p>
                <BlockMath math="\nabla u^+ = \begin{cases}\nabla u & (u > 0) \\ 0 & (u \le 0)\end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="V" /> を <InlineMath math="\Omega" /> にコンパクトに含まれる開集合とし、<InlineMath math="|G'| \le M" /> とする。Lemma 1.3-1 により、<InlineMath math="u_\varepsilon \to u" /> が <InlineMath math="W^{1,p}(V)" /> で成り立つので、部分列で、ほとんどすべての点で <InlineMath math="u_\varepsilon \to u" /> である。<InlineMath math="\varphi \in C_c^\infty(V)" /> に対し、<InlineMath math="G(u_\varepsilon)" /> は <InlineMath math="C^1" /> 級なので、通常の連鎖律と部分積分により、次が成り立つ。</p>
                <BlockMath math="\int G(u_\varepsilon)\,\partial_i\varphi\, dx = -\int G'(u_\varepsilon)\,\partial_iu_\varepsilon\,\varphi\, dx" />
                <p><InlineMath math="|G(u_\varepsilon) - G(u)| \le M|u_\varepsilon - u|" /> により、左辺は <InlineMath math="\displaystyle \int G(u)\partial_i\varphi" /> に収束する。右辺では、<InlineMath math="G'(u_\varepsilon)\partial_iu_\varepsilon - G'(u)\partial_iu = G'(u_\varepsilon)(\partial_iu_\varepsilon - \partial_iu) + (G'(u_\varepsilon) - G'(u))\partial_iu" /> と分け、第 1 項は <InlineMath math="M\|\partial_iu_\varepsilon - \partial_iu\|_{L^1(V)} \to 0" />、第 2 項は、優収束定理（被積分関数は <InlineMath math="2M|\partial_iu|" /> で抑えられる）により <InlineMath math="0" /> に収束する。よって、極限で <InlineMath math="\displaystyle \int G(u)\partial_i\varphi = -\int G'(u)\partial_iu\,\varphi" /> を得る。</p>
                <p>(2) <InlineMath math="\delta > 0" /> に対し、<InlineMath math="G_\delta(t) = \sqrt{t^2 + \delta^2} - \delta" />（<InlineMath math="t > 0" />）、<InlineMath math="G_\delta(t) = 0" />（<InlineMath math="t \le 0" />）とおくと、<InlineMath math="G_\delta \in C^1" /> で <InlineMath math="|G_\delta'| \le 1" /> である。(1) により、<InlineMath math="\nabla G_\delta(u) = \dfrac{u}{\sqrt{u^2 + \delta^2}}\mathbf{1}_{\{u > 0\}}\nabla u" /> である。<InlineMath math="\delta \to 0" /> で、<InlineMath math="G_\delta(u) \to u^+" /> は、<InlineMath math="|G_\delta(u) - u^+| \le \delta" /> により一様に、<InlineMath math="\dfrac{u}{\sqrt{u^2 + \delta^2}}\mathbf{1}_{\{u > 0\}} \to \mathbf{1}_{\{u > 0\}}" /> はほとんどすべての点で成り立つ。優収束定理により、弱微分の定義の式で <InlineMath math="\delta \to 0" /> とすると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">たとえば、<InlineMath math="|x|" /> を <InlineMath math="u^+ + u^-" /> と書けば、Example 1.1-1 の結果が再現されます。</p>

            <ContentBox type="example" title="Example 1.3-2 (正部分の勾配)">
                <p><InlineMath math="\Omega = (-1, 1)" />、<InlineMath math="u(x) = x" /> とする。<InlineMath math="u^+(x) = \max(x, 0)" /> の弱微分は、Proposition 1.3-1 (2) により、<InlineMath math="\mathbf{1}_{\{x > 0\}}" /> である。<InlineMath math="u^- = \max(-x, 0)" /> の弱微分は <InlineMath math="-\mathbf{1}_{\{x < 0\}}" /> なので、<InlineMath math="|x| = u^+ + u^-" /> の弱微分は <InlineMath math="\mathbf{1}_{\{x > 0\}} - \mathbf{1}_{\{x < 0\}} = \operatorname{sgn}x" /> で、Example 1.1-1 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">近似定理は、以後の節で何度も使います。その使い方と、成り立たない場合について述べます。</p>

            <ContentBox type="remark" title="近似定理の使い方と限界">
                <p>近似定理は、「なめらかな関数について成り立つ性質が、ソボレフ空間の元でも成り立つ」ことを示す標準的な道具で、次の節以降の埋め込み定理やトレース定理の証明で、くり返し使います。Theorem 1.3-3 は、境界が <InlineMath math="C^1" /> 級という条件が必要です。たとえば、円板からスリット（切れ込み）<InlineMath math="\{x_1 \ge 0, x_2 = 0\}" /> を除いた領域では、スリットの両側で値が違う関数が <InlineMath math="W^{1,p}" /> に属しますが、<InlineMath math="C^\infty(\bar{\Omega})" /> の元では近似できません。</p>
                <p>また、<InlineMath math="\Omega \ne \mathbb{R}^n" /> では、一般に、<InlineMath math="W_0^{k,p}(\Omega) \ne W^{k,p}(\Omega)" /> です。たとえば、定数関数 <InlineMath math="1" /> は、有界領域で <InlineMath math="W^{1,p}" /> に属しますが、<InlineMath math="W_0^{1,p}" /> には属しません（§1.6、§1.7 で、トレースとポアンカレの不等式から示します）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、ソボレフ空間の元をなめらかな関数で近似する方法を調べました。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>軟化子 <InlineMath math="\eta_\varepsilon * u" /> は、<InlineMath math="\Omega" /> の内部で、<InlineMath math="u" /> に <InlineMath math="W^{k,p}_{\mathrm{loc}}" /> で収束し、微分は軟化と可換である（Lemma 1.3-1）。</li>
                    <li>一般の <InlineMath math="\Omega" /> で、<InlineMath math="C^\infty(\Omega) \cap W^{k,p}(\Omega)" /> は稠密である（Theorem 1.3-1）。全空間では、<InlineMath math="C_c^\infty" /> が稠密で、<InlineMath math="W_0^{k,p} = W^{k,p}" /> である（Theorem 1.3-2）。</li>
                    <li><InlineMath math="C^1" /> 級の境界をもつ有界領域では、<InlineMath math="C^\infty(\bar{\Omega})" /> が稠密である（Theorem 1.3-3）。</li>
                    <li>近似により、連鎖律 <InlineMath math="\nabla G(u) = G'(u)\nabla u" /> と、<InlineMath math="\nabla u^+ = \mathbf{1}_{\{u > 0\}}\nabla u" /> が成り立つ（Proposition 1.3-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
