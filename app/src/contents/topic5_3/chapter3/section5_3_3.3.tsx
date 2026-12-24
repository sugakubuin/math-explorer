import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigMountainPass } from '../figures/Figures';

export default function MinimaxPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">汎関数 <InlineMath math="I" /> が最小点をもたなくても、臨界点が存在することがあります。丘と丘の間の峠は、最小点でも最大点でもありませんが、勾配が 0 になります。このように、ある集合族の上で「<InlineMath math="I" /> の最大値」を作り、それを集合族の中で最小にして得られる値（ミニマックス値）が、臨界値になるというのが、ミニマックス原理です。この節では、変形補題（Theorem 3.2-1）から、一般のミニマックス原理を導き、その最も重要な場合である峠の補題を証明します。</p>

            <p className="leading-relaxed">5-2 偏微分方程式 では、峠の補題を、変形補題の証明を概略にとどめて扱いました。この節で、変形補題を完全に証明したので、峠の補題の証明が完結します。さらに、非線形項に関する条件を、<InlineMath math="|u|^{q-1}u" /> の形から、一般の超線形項（アンブロセッティ＝ラビノヴィッツの条件）に広げます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ミニマックス原理</h2>

            <p className="leading-relaxed">まず、どのような集合族なら、ミニマックス値が臨界値になるかを定めます。必要なのは、変形補題の写像 <InlineMath math="\eta" /> で集合を動かしても、その像が、再び同じ族に入ることです。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (変形で安定な族)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="B \subset X" /> を閉集合とする。<InlineMath math="X" /> の空でない部分集合の族 <InlineMath math="\Gamma" /> が <b><InlineMath math="B" /> に関して変形で安定</b>であるとは、次が成り立つことをいう。<InlineMath math="A \in \Gamma" /> と、<InlineMath math="\eta(0, \cdot) = \mathrm{id}" /> かつすべての <InlineMath math="t \in [0, 1]" />、<InlineMath math="u \in B" /> について <InlineMath math="\eta(t, u) = u" /> を満たす連続写像 <InlineMath math="\eta: [0, 1] \times X \to X" /> について、次が成り立つ。</p>
                <BlockMath math="\eta(1, A) \in \Gamma" />
                <p>このとき、<InlineMath math="I \in C^1(X, \mathbb{R})" /> に対して、</p>
                <BlockMath math="c = \inf_{A \in \Gamma}\ \sup_{u \in A} I(u)" />
                <p>を、<InlineMath math="\Gamma" /> に関する<b>ミニマックス値</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (二重井戸の峠)">
                <p><InlineMath math="X = \mathbb{R}^2" />、<InlineMath math="I(x, y) = (x^2 - 1)^2 + y^2" /> とし、<InlineMath math="e_1 = (-1, 0)" />、<InlineMath math="e_2 = (1, 0)" />、<InlineMath math="B = \{e_1, e_2\}" /> とおく。<InlineMath math="e_1" /> と <InlineMath math="e_2" /> を結ぶ連続な道 <InlineMath math="\gamma: [0, 1] \to \mathbb{R}^2" />（<InlineMath math="\gamma(0) = e_1" />、<InlineMath math="\gamma(1) = e_2" />）の像全体を <InlineMath math="\Gamma" /> とする。<InlineMath math="A = \gamma([0, 1]) \in \Gamma" /> と、<InlineMath math="B" /> を固定する <InlineMath math="\eta" /> について、<InlineMath math="\eta(1, \gamma(\cdot))" /> は <InlineMath math="\eta(1, e_1) = e_1" /> から <InlineMath math="\eta(1, e_2) = e_2" /> への連続な道なので、<InlineMath math="\eta(1, A) \in \Gamma" /> である。よって <InlineMath math="\Gamma" /> は <InlineMath math="B" /> に関して変形で安定である。</p>
                <p>ミニマックス値は <InlineMath math="c = 1" /> である。実際、<InlineMath math="e_1" /> から <InlineMath math="e_2" /> への連続な道は、中間値の定理により、<InlineMath math="x = 0" /> の直線と交わる。その点では <InlineMath math="I(0, y) = 1 + y^2 \ge 1" /> なので、<InlineMath math="c \ge 1" /> である。一方、直線の道 <InlineMath math="\gamma(t) = (2t - 1, 0)" /> では、<InlineMath math="I(2t - 1, 0) = ((2t-1)^2 - 1)^2 \le 1" /> で、最大値は <InlineMath math="t = 1/2" /> のときの <InlineMath math="1" /> なので、<InlineMath math="c \le 1" /> である。</p>
                <p>臨界点は、<InlineMath math="\nabla I = (4x(x^2 - 1),\ 2y) = 0" /> より <InlineMath math="(0, 0)" /> と <InlineMath math="(\pm 1, 0)" /> で、値はそれぞれ <InlineMath math="1" /> と <InlineMath math="0" /> である。<InlineMath math="c = 1" /> は臨界値で、<InlineMath math="(0, 0)" /> が峠の点である。<InlineMath math="I" /> は <InlineMath math="|(x, y)| \to \infty" /> で <InlineMath math="+\infty" /> に発散するので、(PS) 条件が成り立つ。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>二重井戸 <InlineMath math="I(x, y) = (x^2 - 1)^2 + y^2" /> の等高線。2 つの谷 <InlineMath math="(\pm 1, 0)" /> を結ぶ道の最高点の最小値が、峠 <InlineMath math="(0, 0)" /> での値 <InlineMath math="1" /> になる。</>}>
                <FigMountainPass />
            </Figure>

            <p className="leading-relaxed">この定義のもとで、ミニマックス値が臨界値になることを示します。証明は、変形補題を使った背理法です。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (ミニマックス原理)">
                <p><InlineMath math="X" /> を可分なバナッハ空間、<InlineMath math="I \in C^1(X, \mathbb{R})" />、<InlineMath math="B \subset X" /> を閉集合とし、<InlineMath math="\Gamma" /> を <InlineMath math="B" /> に関して変形で安定な族とする。ミニマックス値 <InlineMath math="c" /> が有限で、</p>
                <BlockMath math="\sup_{u \in B} I(u) < c" />
                <p>であり、<InlineMath math="I" /> が (PS)<InlineMath math="_c" /> 条件を満たすとする。このとき、<InlineMath math="c" /> は <InlineMath math="I" /> の臨界値である。すなわち、<InlineMath math="K_c \neq \emptyset" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K_c = \emptyset" /> と仮定して矛盾を導く。<InlineMath math="\displaystyle \bar{\varepsilon} = \tfrac12\bigl(c - \sup_B I\bigr) > 0" /> とおく。Theorem 3.2-1 を <InlineMath math="N = \emptyset" /> で適用して、<InlineMath math="\varepsilon \in (0, \bar{\varepsilon})" /> と <InlineMath math="\eta" /> を得る。<InlineMath math="u \in B" /> では <InlineMath math="I(u) \le c - 2\bar{\varepsilon} < c - \bar{\varepsilon}" /> なので、<InlineMath math="\eta(t, u) = u" /> である。よって <InlineMath math="\Gamma" /> の安定性が使える。</p>
                <p>ミニマックス値の定義から、<InlineMath math="\displaystyle \sup_A I \le c + \varepsilon" /> を満たす <InlineMath math="A \in \Gamma" /> がある。このとき <InlineMath math="A \subset I^{c+\varepsilon}" /> で、Theorem 3.2-1 により <InlineMath math="\eta(1, A) \subset I^{c-\varepsilon}" /> である。一方、<InlineMath math="\Gamma" /> の安定性から <InlineMath math="\eta(1, A) \in \Gamma" /> なので、<InlineMath math="\displaystyle c \le \sup_{\eta(1, A)} I \le c - \varepsilon" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理が最もよく使われるのは、<InlineMath math="\Gamma" /> が、2 点を結ぶ道の像全体になる場合で、これが峠の補題です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">峠の補題</h2>

            <ContentBox type="theorem" title="Theorem 3.3-2 (峠の補題)">
                <p><InlineMath math="X" /> を可分なバナッハ空間、<InlineMath math="I \in C^1(X, \mathbb{R})" /> とし、<InlineMath math="I" /> が (PS) 条件を満たすとする。次の 2 つの条件を仮定する。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="I(0) = 0" /> で、ある <InlineMath math="\rho > 0" /> と <InlineMath math="\alpha > 0" /> について、<InlineMath math="\|u\| = \rho" /> ならば <InlineMath math="I(u) \ge \alpha" /> である。</li>
                    <li><InlineMath math="\|e\| > \rho" /> で <InlineMath math="I(e) \le 0" /> を満たす <InlineMath math="e \in X" /> がある。</li>
                </ul>
                <p>このとき、<InlineMath math="\Gamma = \{\gamma \in C([0, 1], X) : \gamma(0) = 0,\ \gamma(1) = e\}" /> とおくと、次で定まる <InlineMath math="c" /> は <InlineMath math="I" /> の臨界値で、<InlineMath math="c \ge \alpha" /> である。</p>
                <BlockMath math="c = \inf_{\gamma \in \Gamma}\ \max_{t \in [0, 1]} I(\gamma(t))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="\gamma \in \Gamma" /> について、<InlineMath math="t \mapsto \|\gamma(t)\|" /> は連続で、<InlineMath math="0" /> から <InlineMath math="\|e\| > \rho" /> まで動くので、中間値の定理により、<InlineMath math="\|\gamma(t_0)\| = \rho" /> となる <InlineMath math="t_0" /> がある。よって <InlineMath math="\displaystyle \max_t I(\gamma(t)) \ge I(\gamma(t_0)) \ge \alpha" /> で、<InlineMath math="c \ge \alpha" /> である。一方、<InlineMath math="\gamma(t) = te" /> は <InlineMath math="\Gamma" /> の元なので、<InlineMath math="c" /> は有限である。</p>
                <p><InlineMath math="B = \{0, e\}" /> とおく。<InlineMath math="\displaystyle \sup_B I \le 0 < \alpha \le c" /> である。族 <InlineMath math="\{\gamma([0, 1]) : \gamma \in \Gamma\}" /> は、<InlineMath math="B" /> に関して変形で安定である（Example 3.3-1 と同じ論法で、<InlineMath math="\eta(1, \gamma(\cdot))" /> が、<InlineMath math="0" /> から <InlineMath math="e" /> への連続な道になる）。Theorem 3.3-1 により、<InlineMath math="c" /> は臨界値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">峠の補題の仮定のうち、(PS) 条件は省けません。次の例は、幾何的な仮定がすべて成り立つのに、<InlineMath math="c" /> が臨界値にならない例です。</p>

            <ContentBox type="example" title="Example 3.3-2 ((PS) 条件が成り立たない例)">
                <p><InlineMath math="X = \mathbb{R}^2" />、<InlineMath math="I(x, y) = x^2 + (1 - x)^3 y^2" /> とする。<InlineMath math="I(0, 0) = 0" /> である。<InlineMath math="\rho = 1/2" /> とすると、<InlineMath math="|(x, y)| = 1/2" /> のとき <InlineMath math="|x| \le 1/2" /> なので <InlineMath math="(1 - x)^3 \ge 1/8" /> で、<InlineMath math="I(x, y) \ge x^2 + y^2/8 \ge 1/32" /> である。また、<InlineMath math="e = (2, 3)" /> では、<InlineMath math="I(e) = 4 + (-1)^3 \cdot 9 = -5 < 0" /> で、<InlineMath math="|e| > \rho" /> である。したがって、峠の補題の幾何的な仮定が成り立つ。</p>
                <p>一方、臨界点を求める。<InlineMath math="\partial_y I = 2(1 - x)^3 y = 0" /> から <InlineMath math="x = 1" /> か <InlineMath math="y = 0" /> である。<InlineMath math="x = 1" /> なら <InlineMath math="\partial_x I = 2 \neq 0" />。<InlineMath math="y = 0" /> なら <InlineMath math="\partial_x I = 2x = 0" /> から <InlineMath math="x = 0" />。よって臨界点は原点だけで、臨界値は 0 のみである。ところが、峠のミニマックス値は <InlineMath math="c \ge 1/32 > 0" /> である。(PS)<InlineMath math="_c" /> 条件が成り立てば、Theorem 3.3-2 により <InlineMath math="c" /> が臨界値になるはずなので、この <InlineMath math="I" /> は (PS)<InlineMath math="_c" /> 条件を満たさない。</p>
                <p>実際に、条件を破る点列も具体的に書ける。<InlineMath math="x_n = 1 - 1/n" />、<InlineMath math="y_n = \sqrt{2x_n/3}\,/\,(1/n)" /> とおくと、<InlineMath math="\partial_x I(x_n, y_n) = 0" />、<InlineMath math="\partial_y I(x_n, y_n) = 2 n^{-3} y_n \to 0" />、<InlineMath math="I(x_n, y_n) \to 1" /> で、<InlineMath math="y_n \to \infty" /> である。たとえば <InlineMath math="n = 100" /> では <InlineMath math="I = 0.9867" />、<InlineMath math="|\partial_y I| = 1.6 \times 10^{-4}" />、<InlineMath math="y_n = 81.2" /> である。この点列は収束する部分列をもたないので、(PS)<InlineMath math="_1" /> は成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">峠の補題を、非線形の境界値問題に応用します。(PS) 条件を確かめるために、非線形項に、次の条件を課します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アンブロセッティ＝ラビノヴィッツの条件と応用</h2>

            <ContentBox type="definition" title="Definition 3.3-2 (アンブロセッティ＝ラビノヴィッツの条件)">
                <p><InlineMath math="f \in C(\mathbb{R})" />、<InlineMath math="\displaystyle F(s) = \int_0^s f(\tau)\,d\tau" /> とする。ある <InlineMath math="\theta > 2" /> と <InlineMath math="R > 0" /> が存在して、<InlineMath math="|s| \ge R" /> のすべての <InlineMath math="s" /> について、次が成り立つとき、<InlineMath math="f" /> は<b>アンブロセッティ＝ラビノヴィッツ（AR）の条件</b>を満たすという。</p>
                <BlockMath math="0 < \theta F(s) \le s f(s)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (べき乗の非線形項)">
                <p><InlineMath math="p > 1" /> とし、<InlineMath math="f(s) = |s|^{p-1}s" /> とする。<InlineMath math="F(s) = |s|^{p+1}/(p+1)" /> で、<InlineMath math="s f(s) = |s|^{p+1} = (p+1)F(s)" /> である。<InlineMath math="\theta = p + 1 > 2" /> とすると、すべての <InlineMath math="s \neq 0" /> で <InlineMath math="0 < \theta F(s) = s f(s)" /> なので、AR の条件が成り立つ（<InlineMath math="R" /> は任意）。たとえば <InlineMath math="p = 3" />、<InlineMath math="f(s) = s^3" /> では、<InlineMath math="F(s) = s^4/4" />、<InlineMath math="\theta = 4" /> である。</p>
                <p>一方、<InlineMath math="f(s) = s" />（線形）では、<InlineMath math="F(s) = s^2/2" /> で、<InlineMath math="\theta F(s) = \theta s^2/2 \le s^2" /> となるのは <InlineMath math="\theta \le 2" /> のときだけなので、<InlineMath math="\theta > 2" /> は取れない。AR の条件は、<InlineMath math="f" /> が 2 次より速く増える（超線形）ことを要求している。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、5-2 偏微分方程式 の Theorem 5.5-2 の、1 次元の場合を、より一般の <InlineMath math="f" /> に広げたものです。</p>

            <ContentBox type="theorem" title="Theorem 3.3-3 (超線形な 2 点境界値問題)">
                <p><InlineMath math="f \in C(\mathbb{R})" /> が AR の条件を満たし、<InlineMath math="s \to 0" /> で <InlineMath math="f(s) = o(s)" /> であるとする。このとき、次の境界値問題は、<InlineMath math="u \not\equiv 0" /> となる <InlineMath math="C^2" /> 級の解をもつ。</p>
                <BlockMath math="-u'' = f(u) \quad (0 < x < 1), \qquad u(0) = u(1) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H = H_0^1(0, 1)" /> に、ノルム <InlineMath math="\|u\| = \|u'\|_{L^2}" /> を入れる（5-2 偏微分方程式 の Theorem 1.7-1 により、<InlineMath math="\|u\|_{L^2} \le C_P\|u\|" /> を満たす定数 <InlineMath math="C_P" /> がある）。<InlineMath math="\displaystyle u(x) = \int_0^x u'" /> から、<InlineMath math="|u(x)| \le \|u\|" />、<InlineMath math="|u(x) - u(y)| \le |x - y|^{1/2}\|u\|" /> なので、<InlineMath math="H" /> の有界列は、一様有界かつ同程度連続である。アスコリ＝アルツェラの定理（2-3 実解析 の Theorem 7.5-1）により、<InlineMath math="C([0, 1])" /> で一様収束する部分列を取り出せる。</p>
                <p><b>(1) <InlineMath math="I \in C^1" />。</b><InlineMath math="\displaystyle I(u) = \tfrac12\|u\|^2 - \int_0^1 F(u)\,dx" /> とおく。<InlineMath math="F \in C^1" /> で、<InlineMath math="f" /> は有界集合上で一様連続なので、<InlineMath math="C([0, 1])" /> 上で <InlineMath math="u \mapsto \int F(u)" /> はフレシェ微分可能で、微分は <InlineMath math="v \mapsto \int f(u)v" /> である。<InlineMath math="\|v\|_\infty \le \|v\|" /> より、<InlineMath math="H" /> 上でも <InlineMath math="C^1" /> 級である。<InlineMath math="I'(u)v = \int u'v' - \int f(u)v" /> である。</p>
                <p><b>(2) 原点の近くの評価。</b><InlineMath math="f(s) = o(s)" /> より、<InlineMath math="\delta \in (0, 1]" /> が存在して、<InlineMath math="|s| \le \delta" /> で <InlineMath math="|F(s)| \le s^2/(4C_P^2)" /> となる。<InlineMath math="\rho = \delta" /> とすると、<InlineMath math="\|u\| = \rho" /> のとき <InlineMath math="|u| \le \rho = \delta" /> で、<InlineMath math="\int F(u) \le \|u\|_{L^2}^2/(4C_P^2) \le \|u\|^2/4" /> である。よって <InlineMath math="I(u) \ge \tfrac12\rho^2 - \tfrac14\rho^2 = \rho^2/4 =: \alpha" /> である。</p>
                <p><b>(3) <InlineMath math="I(e) \le 0" /> となる <InlineMath math="e" />。</b>AR から、<InlineMath math="s \ge R" /> では <InlineMath math="\dfrac{d}{ds}\bigl(F(s)s^{-\theta}\bigr) = (s f(s) - \theta F(s))s^{-\theta - 1} \ge 0" /> なので、<InlineMath math="F(s) \ge F(R)(s/R)^\theta" /> である。<InlineMath math="s \le -R" /> でも同様に <InlineMath math="F(s) \ge F(-R)(|s|/R)^\theta" /> である。<InlineMath math="a = R^{-\theta}\min\{F(R), F(-R)\} > 0" /> とおくと、ある定数 <InlineMath math="b" /> について、すべての <InlineMath math="s" /> で <InlineMath math="F(s) \ge a|s|^\theta - b" /> となる。<InlineMath math="\varphi \in H" /> を 0 でないものとすると、</p>
                <BlockMath math="I(t\varphi) \le \frac{t^2}{2}\|\varphi\|^2 - a t^\theta \int_0^1|\varphi|^\theta + b \to -\infty \quad (t \to \infty)" />
                <p>である（<InlineMath math="\theta > 2" />）。十分大きな <InlineMath math="t" /> で <InlineMath math="e = t\varphi" /> とおけば、<InlineMath math="\|e\| > \rho" /> かつ <InlineMath math="I(e) \le 0" /> である。</p>
                <p><b>(4) (PS) 条件。</b><InlineMath math="I(u_n) \to c" />、<InlineMath math="I'(u_n) \to 0" /> とする。AR から、<InlineMath math="|s| \ge R" /> では <InlineMath math="\theta F(s) - sf(s) \le 0" /> なので、<InlineMath math="\displaystyle C_0 = \max_{|s| \le R}|\theta F(s) - s f(s)|" /> として、</p>
                <BlockMath math="\begin{aligned} \theta I(u) - I'(u)u &= \Bigl(\frac{\theta}{2} - 1\Bigr)\|u\|^2 - \int_0^1\bigl(\theta F(u) - u f(u)\bigr) \\ &\ge \Bigl(\frac{\theta}{2} - 1\Bigr)\|u\|^2 - C_0 \end{aligned}" />
                <p>である。<InlineMath math="u = u_n" /> とすると、左辺は <InlineMath math="\theta I(u_n) + \|I'(u_n)\|\|u_n\|" /> 以下で、<InlineMath math="\theta > 2" /> から <InlineMath math="\{u_n\}" /> が有界であることが従う。そこで、部分列が一様収束するとしてよい。このとき、</p>
                <BlockMath math="\begin{aligned} \|u_n - u_m\|^2 &= \bigl(I'(u_n) - I'(u_m)\bigr)(u_n - u_m) \\ &\quad + \int_0^1\bigl(f(u_n) - f(u_m)\bigr)(u_n - u_m) \end{aligned}" />
                <p>の右辺で、第 1 項は <InlineMath math="(\|I'(u_n)\| + \|I'(u_m)\|)\|u_n - u_m\| \to 0" />、第 2 項は <InlineMath math="\|f(u_n) - f(u_m)\|_\infty\|u_n - u_m\|_\infty \to 0" /> である。したがって <InlineMath math="\{u_n\}" /> は <InlineMath math="H" /> のコーシー列で、収束する。</p>
                <p><b>(5) 結論。</b>峠の補題（Theorem 3.3-2）により、<InlineMath math="I" /> は臨界値 <InlineMath math="c \ge \alpha > 0" /> をもち、臨界点 <InlineMath math="u" /> について <InlineMath math="I(u) = c > 0 = I(0)" /> なので <InlineMath math="u \neq 0" /> である。臨界点は、<InlineMath math="\int u'v' = \int f(u)v" />（<InlineMath math="v \in H" />）を満たす弱解である。<InlineMath math="\displaystyle G(x) = -\int_0^x f(u)\,d\tau" /> とおくと、<InlineMath math="\int(u' - G)v' = 0" /> が、すべての <InlineMath math="v \in C_c^\infty(0, 1)" /> で成り立つ。変分法の基本補題（デュ・ボア＝レイモンの補題）により、<InlineMath math="u' - G" /> は定数で、<InlineMath math="u' \in C^1" />、<InlineMath math="u'' = G' = -f(u)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の結論を、最も簡単な非線形項 <InlineMath math="f(s) = s^3" /> で、数値で確かめましょう。</p>

            <ContentBox type="example" title={<span>Example 3.3-4 (<InlineMath math="-u'' = u^3" /> の正値解)</span>}>
                <p><InlineMath math="f(s) = s^3" /> は、AR の条件と <InlineMath math="f(s) = o(s)" /> を満たす（Example 3.3-3）。Theorem 3.3-3 により、<InlineMath math="-u'' = u^3" />、<InlineMath math="u(0) = u(1) = 0" /> は、<InlineMath math="u \not\equiv 0" /> の解をもつ。<InlineMath math="I" /> は偶関数なので、<InlineMath math="u" /> が解なら <InlineMath math="-u" /> も解である。</p>
                <p>解を具体的に調べる。<InlineMath math="u(0) = 0" />、<InlineMath math="u'(0) = a > 0" /> から出発する解を考えると、エネルギー保存 <InlineMath math="\tfrac12 u'^2 + \tfrac14 u^4 = " /> 一定 より、最大値 <InlineMath math="M" /> で <InlineMath math="\tfrac12 u'^2 = \tfrac14(M^4 - u^4)" /> が成り立つ。半周期の長さは、</p>
                <BlockMath math="\int_0^M\frac{ds}{\sqrt{(M^4 - s^4)/2}} = \frac{\sqrt{2}}{M}\int_0^1\frac{dt}{\sqrt{1 - t^4}} = \frac{\sqrt{2}\,K}{M}" />
                <p>である（<InlineMath math="\displaystyle K = \int_0^1 (1 - t^4)^{-1/2}dt = 1.3110\ldots" />）。<InlineMath math="(0, 1)" /> の全体が 1 つの山になる条件は、<InlineMath math="2\sqrt{2}K/M = 1" /> で、<InlineMath math="M = 2\sqrt{2}\,K \approx 3.708" /> である。このとき <InlineMath math="u'(0) = M^2/\sqrt{2} \approx 9.723" /> で、数値積分すると <InlineMath math="u(1) \approx 5 \times 10^{-11}" />（0 と見てよい）、<InlineMath math="u(1/2) \approx 3.708" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">この結果から、峠の補題の意味を整理します。</p>

            <ContentBox type="remark" title="峠の補題と 5-2 の存在定理">
                <p>5-2 偏微分方程式 の Theorem 5.5-2 は、領域 <InlineMath math="\Omega \subset \mathbb{R}^n" /> での方程式 <InlineMath math="-\Delta u = |u|^{q-1}u" /> に対して、峠の補題で解の存在を示しました。そこでは変形補題の証明が概略でした。この節で、変形補題を擬勾配ベクトル場の流れとして完全に証明したので、その定理の証明が完結しました。</p>
                <p>AR の条件は、(PS) 条件を、<InlineMath math="I(u_n)" /> の有界性から <InlineMath math="\{u_n\}" /> の有界性へ橋渡しするために使われます。有界性が得られた後は、弱収束から強収束への持ち上げ（<InlineMath math="I'" /> のコンパクト摂動の構造）が必要で、Theorem 3.3-3 の (4) では、1 次元の埋め込みのコンパクト性を使って、これを直接示しました。AR の条件は、非線形項の増え方を制限しすぎる（たとえば <InlineMath math="f(s) = s^3/\log(2 + |s|)" /> のような形は含まない）ので、より弱い条件が研究されています。</p>
                <p>ミニマックス値 <InlineMath math="c" /> が、峠の点の値になるという直観的な見方は、次の節で、鞍点定理（Corollary 3.4-1）とリンキング定理（Corollary 3.4-2）に拡張されます。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、峠の補題までの手順がそろいました。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>集合族 <InlineMath math="\Gamma" /> が、閉集合 <InlineMath math="B" /> を固定する変形で安定ならば、<InlineMath math="\displaystyle c = \inf_{A \in \Gamma}\sup_A I" /> をミニマックス値という（Definition 3.3-1）。</li>
                    <li><InlineMath math="\displaystyle \sup_B I < c" /> と (PS)<InlineMath math="_c" /> のもとで、<InlineMath math="c" /> は臨界値である（Theorem 3.3-1）。証明は、変形補題による背理法である。</li>
                    <li>峠の補題（Theorem 3.3-2）: <InlineMath math="I(0) = 0" />、球面上で <InlineMath math="I \ge \alpha > 0" />、外に <InlineMath math="I(e) \le 0" /> の点があれば、2 点を結ぶ道のミニマックス値 <InlineMath math="c \ge \alpha" /> は臨界値である。(PS) 条件は省けない（Example 3.3-2）。</li>
                    <li>AR の条件のもとで、<InlineMath math="-u'' = f(u)" /> の 0 でない解が存在する（Theorem 3.3-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
