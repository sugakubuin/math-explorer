import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigMovingPlane } from '../figures/Figures';

export default function ComparisonMovingPlane() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">非線形方程式の解については、「2 つの解を比べる」ことと、「解の形（対称性）を調べる」ことが、存在と同じくらい大切です。この節では、前半で、線形の最大値原理を、準線形方程式 <InlineMath math="-\operatorname{div} a(\nabla u) = f" /> に拡張した<b>比較原理</b>を示します。ポアソン方程式やラプラス方程式の解では、右辺が大きいほど解も大きい、という単調性が成り立ちますが、これを非線形な場合にも言えることを確かめます。</p>

            <p className="leading-relaxed">後半では、<b>移動平面法</b>（いどうへいめんほう）を学びます。球の上で <InlineMath math="-\Delta u = f(u)" /> を満たす正の解が、必ず球対称であることを示す方法で、ガイダス、ニ、ニーレンバーグの定理として知られています。平面（鏡）を動かして、解とその鏡映（きょうえい、鏡に映した像）を比べ、最大値原理で、両者の大小関係を保ちながら鏡を中心まで動かします。方程式が球対称でなくても、解が球対称になることが、この方法の意外な点です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">準線形方程式の比較原理</h2>

            <ContentBox type="definition" title="Definition 5.4-1 (強単調なベクトル場)">
                <p><InlineMath math="a: \mathbb{R}^n \to \mathbb{R}^n" /> を連続とする。すべての <InlineMath math="\xi \ne \eta" /> について次が成り立つとき、<InlineMath math="a" /> は<b>強単調</b>であるという。</p>
                <BlockMath math="\bigl(a(\xi) - a(\eta)\bigr) \cdot (\xi - \eta) > 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (p-ラプラシアンの場合)">
                <p><InlineMath math="a(\xi) = |\xi|^{p-2}\xi" />（<InlineMath math="p > 1" />）は、強単調である。<InlineMath math="n = 1" />、<InlineMath math="p = 3" /> では <InlineMath math="a(s) = |s|s" /> で、<InlineMath math="s \mapsto |s|s" /> が狭義増加なので、<InlineMath math="s \ne t" /> ならば <InlineMath math="(|s|s - |t|t)(s - t) > 0" /> である。たとえば、<InlineMath math="s = 1" />、<InlineMath math="t = -1" /> で、<InlineMath math="(1 - (-1))\bigl(1 - (-1)\bigr) = 4 > 0" /> である。一般の <InlineMath math="n" /> でも、<InlineMath math="a = \nabla\bigl(|\xi|^p/p\bigr)" /> は、狭義凸関数の勾配なので、強単調である。このとき、<InlineMath math="-\operatorname{div} a(\nabla u) = -\Delta_pu" /> は、§5.1 で扱った p-ラプラシアンである。</p>
            </ContentBox>

            <p className="leading-relaxed">古典解が持つ性質を、そのまま弱い形に書いておきます。<InlineMath math="u \in C^2" /> ならば、部分積分から、<InlineMath math="-\operatorname{div} a(\nabla u) \le g" /> は、台がコンパクトで、非負のリプシッツ関数 <InlineMath math="\varphi" /> について、<InlineMath math="\displaystyle\int a(\nabla u)\cdot\nabla\varphi \le \int g\varphi" /> と同値です。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (準線形方程式の比較原理)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界開集合、<InlineMath math="a" /> を強単調なベクトル場とし、<InlineMath math="u, v \in C^1(\Omega) \cap C(\bar\Omega)" /> が、次を満たすとする。</p>
                <BlockMath math="\int_\Omega a(\nabla u)\cdot\nabla\varphi\,dx \le \int_\Omega a(\nabla v)\cdot\nabla\varphi\,dx" />
                <p>これは、<InlineMath math="\Omega" /> に台がコンパクトに含まれる、すべての非負のリプシッツ関数 <InlineMath math="\varphi" /> について成り立つ（弱い意味で <InlineMath math="-\operatorname{div} a(\nabla u) \le -\operatorname{div} a(\nabla v)" />）。さらに、<InlineMath math="\partial\Omega" /> 上で <InlineMath math="u \le v" /> ならば、<InlineMath math="\Omega" /> 全体で <InlineMath math="u \le v" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> について、<InlineMath math="U_\varepsilon = \{x \in \Omega : u(x) - v(x) > \varepsilon\}" /> とおく。<InlineMath math="\partial\Omega" /> 上で <InlineMath math="u - v \le 0" /> で、<InlineMath math="u - v" /> は <InlineMath math="\bar\Omega" /> 上で連続なので、<InlineMath math="\overline{U_\varepsilon}" /> は <InlineMath math="\Omega" /> のコンパクト部分集合である。<InlineMath math="\varphi = (u - v - \varepsilon)^+" /> は、非負で、台がコンパクトなリプシッツ関数で、<InlineMath math="U_\varepsilon" /> 上で <InlineMath math="\nabla\varphi = \nabla(u - v)" />、その外で <InlineMath math="\nabla\varphi = 0" /> である。仮定に代入すると、次が成り立つ。</p>
                <BlockMath math="\int_{U_\varepsilon}\bigl(a(\nabla u) - a(\nabla v)\bigr)\cdot(\nabla u - \nabla v)\,dx \le 0" />
                <p>被積分関数は、強単調性から <InlineMath math="\ge 0" /> で、<InlineMath math="U_\varepsilon" /> 上で連続である。積分が <InlineMath math="\le 0" /> なので、<InlineMath math="U_\varepsilon" /> 上で恒等的に <InlineMath math="0" /> で、強単調性から <InlineMath math="\nabla u = \nabla v" /> が <InlineMath math="U_\varepsilon" /> 上で成り立つ。したがって、<InlineMath math="u - v" /> は、<InlineMath math="U_\varepsilon" /> の各連結成分 <InlineMath math="V" /> 上で定数である。一方、<InlineMath math="V" /> の境界は <InlineMath math="\{u - v = \varepsilon\}" /> に含まれる（<InlineMath math="\overline{V} \subset \Omega" /> で、<InlineMath math="V" /> の境界点では <InlineMath math="u - v \le \varepsilon" />、連続性から <InlineMath math="\ge \varepsilon" /> でもある）ので、定数は <InlineMath math="\varepsilon" /> だが、<InlineMath math="V" /> 内では <InlineMath math="u - v > \varepsilon" /> で、矛盾する。ゆえに、<InlineMath math="U_\varepsilon = \emptyset" /> で、<InlineMath math="\varepsilon > 0" /> が任意なので、<InlineMath math="u \le v" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な数値で、右辺の大小が、解の大小に反映される様子を確かめます。</p>

            <ContentBox type="example" title="Example 5.4-2 (p-ラプラシアンの単調性)">
                <p><InlineMath math="n = 1" />、<InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 3" /> とし、<InlineMath math="-(|w'|w')' = c" />（<InlineMath math="c > 0" />）、<InlineMath math="w(0) = w(1) = 0" /> の解を <InlineMath math="w_c" /> とする。<InlineMath math="w_1(x) = \tfrac23\bigl(2^{-3/2} - |x - \tfrac12|^{3/2}\bigr)" /> とおくと、<InlineMath math="w_1' = -\operatorname{sgn}(x - \tfrac12)|x - \tfrac12|^{1/2}" /> から <InlineMath math="|w_1'|w_1' = -(x - \tfrac12)" /> で、<InlineMath math="-(|w_1'|w_1')' = 1" />、<InlineMath math="w_1(0) = w_1(1) = 0" /> である。<InlineMath math="w" /> を <InlineMath math="c^{1/2}" /> 倍すると <InlineMath math="|w'|w'" /> が <InlineMath math="c" /> 倍になるので、<InlineMath math="w_c = c^{1/2}w_1" /> である。</p>
                <p>右辺が <InlineMath math="1 \le 2" /> なので、Theorem 5.4-1 から <InlineMath math="w_1 \le w_2" /> のはずである。実際、<InlineMath math="w_2 = \sqrt2\,w_1" /> で、<InlineMath math="x = \tfrac12" /> では <InlineMath math="w_1(\tfrac12) = \tfrac23\cdot2^{-3/2} \approx 0.2357" />、<InlineMath math="w_2(\tfrac12) = \tfrac13 \approx 0.3333" />、<InlineMath math="x = \tfrac14" /> では <InlineMath math="w_1(\tfrac14) \approx 0.1524" />、<InlineMath math="w_2(\tfrac14) \approx 0.2155" /> で、大小関係が保たれている。</p>
            </ContentBox>

            <p className="leading-relaxed">比較原理は、2 つの解の差が、領域の内部で正の最大値をとれない、という性質です。次に、この原理を、領域が小さいときに、線形の方程式 <InlineMath math="-\Delta w = cw" /> へ拡張します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">小さな領域での最大値原理</h2>

            <ContentBox type="lemma" title="Lemma 5.4-1 (測度の小さい領域での最大値原理)">
                <p><InlineMath math="n \ge 2" />、<InlineMath math="L > 0" /> とする。<InlineMath math="n" /> と <InlineMath math="L" /> だけで決まる <InlineMath math="\delta > 0" /> が存在して、次が成り立つ。<InlineMath math="\Omega \subset \mathbb{R}^n" /> を、測度 <InlineMath math="|\Omega| < \delta" /> の有界開集合とし、<InlineMath math="c: \Omega \to \mathbb{R}" /> を <InlineMath math="c \le L" /> を満たす関数とし、<InlineMath math="w \in C^2(\Omega) \cap C(\bar\Omega)" /> が、次を満たすとする。</p>
                <BlockMath math="-\Delta w = c(x)w \quad (\Omega \text{ 内}), \qquad w \ge 0 \quad (\partial\Omega \text{ 上})" />
                <p>このとき、<InlineMath math="\Omega" /> 全体で <InlineMath math="w \ge 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(小さな領域でのポアンカレ型の不等式) 5-2 偏微分方程式 の Theorem 1.4-1 で <InlineMath math="p = 1" /> とした不等式 <InlineMath math="\|\psi\|_{n/(n-1)} \le C_S\|\nabla\psi\|_1" /> を、コンパクトな台をもつリプシッツ関数 <InlineMath math="\psi" /> に使う（<InlineMath math="C_1" /> 級の関数の極限で近似する）。台が <InlineMath math="\Omega" /> に含まれるリプシッツ関数 <InlineMath math="\varphi" /> について、<InlineMath math="\psi = \varphi^2" /> とおく。ヘルダーの不等式（指数 <InlineMath math="n" /> と <InlineMath math="n/(n-1)" />）により、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \int\varphi^2 &\le |\Omega|^{1/n}\|\varphi^2\|_{n/(n-1)} \\ &\le 2C_S|\Omega|^{1/n}\int|\varphi||\nabla\varphi| \\ &\le 2C_S|\Omega|^{1/n}\|\varphi\|_2\|\nabla\varphi\|_2 \end{aligned}" />
                <p><InlineMath math="\|\varphi\|_2" /> で割ると、<InlineMath math="\|\varphi\|_2 \le 2C_S|\Omega|^{1/n}\|\nabla\varphi\|_2" /> である。<InlineMath math="L(2C_S)^2\delta^{2/n} = \tfrac12" /> となるように <InlineMath math="\delta" /> を選ぶ。</p>
                <p>(エネルギー評価) <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="\varphi = (-w - \varepsilon)^+" /> とおく。<InlineMath math="w \ge 0" /> が <InlineMath math="\partial\Omega" /> 上で成り立ち、<InlineMath math="w" /> が <InlineMath math="\bar\Omega" /> 上で連続なので、<InlineMath math="\{w \le -\varepsilon\}" /> は <InlineMath math="\Omega" /> のコンパクト部分集合で、<InlineMath math="\varphi" /> は、台がコンパクトなリプシッツ関数である。<InlineMath math="\varphi > 0" /> の集合で <InlineMath math="\nabla\varphi = -\nabla w" /> なので、部分積分から、次が成り立つ。</p>
                <BlockMath math="-\int|\nabla\varphi|^2 = \int\nabla w\cdot\nabla\varphi = \int(-\Delta w)\varphi = -\int c\,(\varphi + \varepsilon)\varphi" />
                <p>最後の等号は、<InlineMath math="\varphi > 0" /> の集合で <InlineMath math="w = -(\varphi + \varepsilon)" /> であることによる。<InlineMath math="c \le L" />、<InlineMath math="\varphi(\varphi + \varepsilon) \ge 0" /> から、次を得る。</p>
                <BlockMath math="\int|\nabla\varphi|^2 \le L\int\varphi^2 + L\varepsilon\int\varphi" />
                <p>前半の不等式を使うと、<InlineMath math="L\int\varphi^2 \le \tfrac12\int|\nabla\varphi|^2" /> なので、<InlineMath math="\int|\nabla\varphi|^2 \le 2L\varepsilon\int\varphi \le 2L\varepsilon\|w\|_\infty|\Omega|" /> である。<InlineMath math="\varepsilon \to 0" /> とすると、<InlineMath math="\int|\nabla\varphi_\varepsilon|^2 \to 0" /> で、ふたたび前半の不等式から <InlineMath math="\int\varphi_\varepsilon^2 \to 0" /> である。<InlineMath math="\varphi_\varepsilon" /> は <InlineMath math="\varepsilon \downarrow 0" /> で <InlineMath math="w^- = \max(-w, 0)" /> に単調増加するので、<InlineMath math="\int(w^-)^2 = 0" /> で、<InlineMath math="w^-" /> は連続なので、<InlineMath math="w^- \equiv 0" />、すなわち <InlineMath math="w \ge 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、<InlineMath math="w \ge 0" /> の関数が、領域の内点で <InlineMath math="0" /> になれないことと、境界で <InlineMath math="0" /> になるときの法線微分の符号を、係数 <InlineMath math="L" /> のついた方程式について示します。これは、5-2 偏微分方程式 の強最大値原理とホップの補題を、変数変換で <InlineMath math="c = 0" /> の場合に帰着させて使います。</p>

            <ContentBox type="lemma" title="Lemma 5.4-2 (強最大値原理とホップの補題)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を連結な有界開集合、<InlineMath math="L > 0" /> とし、<InlineMath math="w \in C^2(\Omega)" /> が、次を満たすとする。</p>
                <BlockMath math="w \ge 0, \qquad -\Delta w + Lw \ge 0 \quad (\Omega \text{ 内})" />
                <p>(1) <InlineMath math="w" /> が <InlineMath math="\Omega" /> の 1 点で <InlineMath math="0" /> になるならば、<InlineMath math="\Omega" /> 全体で <InlineMath math="w \equiv 0" /> である。</p>
                <p>(2) <InlineMath math="w > 0" />（<InlineMath math="\Omega" /> 内）とし、<InlineMath math="x_0 \in \partial\Omega" /> が、内側から接する球 <InlineMath math="B \subset \Omega" />（<InlineMath math="x_0 \in \partial B" />）をもち、<InlineMath math="w \in C^1(\Omega \cup \{x_0\})" />、<InlineMath math="w(x_0) = 0" /> ならば、外向き法線微分は <InlineMath math="\dfrac{\partial w}{\partial\nu}(x_0) < 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(x) = \cosh(\sqrt L\,x_1)" /> とおく。<InlineMath math="g > 0" /> で、<InlineMath math="\Delta g = Lg" /> である。<InlineMath math="z = w/g" /> とすると、次が成り立つ。</p>
                <BlockMath math="-\Delta w + Lw = g\Bigl(-\Delta z - b\cdot\nabla z\Bigr), \qquad b = \frac{2\nabla g}{g} = 2\sqrt L\tanh(\sqrt L\,x_1)\,e_1" />
                <p>実際、<InlineMath math="-\Delta(gz) = -g\Delta z - 2\nabla g\cdot\nabla z - z\Delta g" /> で、<InlineMath math="-z\Delta g + Lgz = 0" /> である。したがって、<InlineMath math="z \ge 0" />、<InlineMath math="-\Delta z - b\cdot\nabla z \ge 0" /> で、<InlineMath math="b" /> は有界である。<InlineMath math="-z" /> は、5-2 偏微分方程式 の §2.4 の演算子（<InlineMath math="a_{ij} = \delta_{ij}" />、<InlineMath math="b_i \to -b_i" />、<InlineMath math="c = 0" />）について <InlineMath math="L(-z) \le 0" /> を満たす。</p>
                <p>(1) <InlineMath math="w" /> が内点で <InlineMath math="0" /> になれば、<InlineMath math="-z" /> が内点で最大値 <InlineMath math="0" /> をとるので、強最大値原理（5-2 偏微分方程式 の Theorem 2.4-2）により、<InlineMath math="z \equiv 0" />、すなわち <InlineMath math="w \equiv 0" /> である。(2) <InlineMath math="-z(x_0) = 0 > -z(x)" />（<InlineMath math="x \in B" />）なので、ホップの補題（5-2 偏微分方程式 の Lemma 2.4-1）により、<InlineMath math="\partial(-z)/\partial\nu(x_0) > 0" /> である。<InlineMath math="z(x_0) = 0" /> から <InlineMath math="\dfrac{\partial w}{\partial\nu}(x_0) = g\dfrac{\partial z}{\partial\nu}(x_0) + z\dfrac{\partial g}{\partial\nu}(x_0) = g\dfrac{\partial z}{\partial\nu}(x_0) < 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">移動平面法</h2>

            <p className="leading-relaxed">ここから、球 <InlineMath math="B = \{|x| < 1\} \subset \mathbb{R}^n" />（<InlineMath math="n \ge 2" />）での、正の解の対称性を調べます。鏡の役を果たす平面 <InlineMath math="x_1 = \lambda" /> を、<InlineMath math="\lambda = -1" />（球に外から接する位置）から <InlineMath math="\lambda = 0" />（球の中心）まで動かし、各位置で、鏡の左側の解と、右側の解の鏡映を比べます。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (移動平面と鏡映)">
                <p><InlineMath math="-1 < \lambda \le 0" /> について、次のようにおく。</p>
                <BlockMath math="\begin{aligned} T_\lambda &= \{x : x_1 = \lambda\}, \qquad \Sigma_\lambda = \{x \in B : x_1 < \lambda\}, \\ x^\lambda &= (2\lambda - x_1,\ x_2, \ldots, x_n) \end{aligned}" />
                <p><InlineMath math="x^\lambda" /> は、<InlineMath math="x" /> の平面 <InlineMath math="T_\lambda" /> に関する<b>鏡映</b>である。関数 <InlineMath math="u" /> に対し、<InlineMath math="\Sigma_\lambda" /> 上の関数 <InlineMath math="w_\lambda" /> を、次で定める。</p>
                <BlockMath math="w_\lambda(x) = u(x^\lambda) - u(x)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (円板での具体例)">
                <p><InlineMath math="n = 2" />、<InlineMath math="B" /> を単位円板、<InlineMath math="u(x) = 1 - |x|^2" />（<InlineMath math="-\Delta u = 4" />、<InlineMath math="u > 0" />、<InlineMath math="u = 0" /> on <InlineMath math="\partial B" />）とする。<InlineMath math="x_1 < \lambda < 0" /> のとき、<InlineMath math="x^\lambda = (2\lambda - x_1, x_2)" /> で、次が成り立つ。</p>
                <BlockMath math="w_\lambda(x) = |x|^2 - |x^\lambda|^2 = x_1^2 - (2\lambda - x_1)^2 = 4\lambda(x_1 - \lambda)" />
                <p><InlineMath math="\lambda < 0" />、<InlineMath math="x_1 - \lambda < 0" /> から <InlineMath math="w_\lambda > 0" />（<InlineMath math="\Sigma_\lambda" /> 内）で、<InlineMath math="T_\lambda" /> 上で <InlineMath math="w_\lambda = 0" /> である。<InlineMath math="T_\lambda" /> での外向き法線は <InlineMath math="e_1" /> で、<InlineMath math="\partial w_\lambda/\partial x_1 = 4\lambda < 0" /> である。たとえば、<InlineMath math="\lambda = -\tfrac12" /> では、<InlineMath math="w_\lambda(x) = -2(x_1 + \tfrac12) > 0" />（<InlineMath math="x_1 < -\tfrac12" />）で、法線微分は <InlineMath math="-2" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>単位円板、移動平面 <InlineMath math="T_\lambda" />（<InlineMath math="x_1 = \lambda = -\tfrac12" />）、領域 <InlineMath math="\Sigma_\lambda" />（青）、点 <InlineMath math="x = (-0.8,\ 0.45)" /> とその鏡映 <InlineMath math="x^\lambda = (-0.2,\ 0.45)" />（Example 5.4-3）</>}>
                <FigMovingPlane />
            </Figure>

            <p className="leading-relaxed">以下の定理が、移動平面法の主定理です。<InlineMath math="f" /> は、<InlineMath math="u" /> の値の範囲でリプシッツ連続でありさえすればよく、方程式の右辺に <InlineMath math="x" /> が現れないこと（球対称な方程式であること）が、解の対称性を導きます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (ガイダス＝ニ＝ニーレンバーグの定理)">
                <p><InlineMath math="n \ge 2" />、<InlineMath math="B" /> を単位球、<InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> をリプシッツ連続とし、<InlineMath math="u \in C^2(B) \cap C(\bar B)" /> が次を満たすとする。</p>
                <BlockMath math="-\Delta u = f(u) \quad (B \text{ 内}), \qquad u > 0 \quad (B \text{ 内}), \qquad u = 0 \quad (\partial B \text{ 上})" />
                <p>このとき、<InlineMath math="u" /> は球対称（<InlineMath math="u(x) = \phi(|x|)" />）で、<InlineMath math="\phi'(r) < 0" />（<InlineMath math="0 < r < 1" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L" /> を <InlineMath math="f" /> のリプシッツ定数とする。<InlineMath math="x \in \Sigma_\lambda" />、<InlineMath math="-1 < \lambda \le 0" /> について、<InlineMath math="|2\lambda - x_1| < |x_1|" /> なので <InlineMath math="|x^\lambda| < |x| < 1" />、すなわち <InlineMath math="x^\lambda \in B" /> で、<InlineMath math="w_\lambda" /> は <InlineMath math="\Sigma_\lambda" /> で定義される。次の 3 点を確かめる。</p>
                <p>(a) 方程式。<InlineMath math="-\Delta w_\lambda = f(u(x^\lambda)) - f(u(x)) = c_\lambda(x)w_\lambda" /> である（<InlineMath math="c_\lambda" /> は、差分商 <InlineMath math="\dfrac{f(u(x^\lambda)) - f(u(x))}{u(x^\lambda) - u(x)}" />、<InlineMath math="w_\lambda = 0" /> のところでは <InlineMath math="0" /> とする）。<InlineMath math="|c_\lambda| \le L" /> である。</p>
                <p>(b) 境界値。<InlineMath math="T_\lambda" /> 上では <InlineMath math="x^\lambda = x" /> で <InlineMath math="w_\lambda = 0" /> である。<InlineMath math="\partial B \cap \{x_1 < \lambda\}" /> 上では <InlineMath math="u(x) = 0" />、<InlineMath math="x^\lambda \in B" /> から <InlineMath math="w_\lambda = u(x^\lambda) > 0" /> である。したがって、<InlineMath math="\partial\Sigma_\lambda" /> 上で <InlineMath math="w_\lambda \ge 0" /> で、<InlineMath math="w_\lambda \in C^2(\Sigma_\lambda) \cap C(\bar\Sigma_\lambda)" /> である。</p>
                <p>(c) 球対称性への準備。次の主張を示す。</p>
                <BlockMath math="\text{すべての } \lambda \in (-1, 0] \text{ について、}\ \Sigma_\lambda \text{ で } w_\lambda \ge 0 \text{ である}" />
                <p>(出発) Lemma 5.4-1 の <InlineMath math="\delta = \delta(n, L)" /> をとる。<InlineMath math="\lambda \to -1" /> のとき、<InlineMath math="|\Sigma_\lambda| \to 0" /> なので、ある <InlineMath math="\lambda_1 > -1" /> について、<InlineMath math="-1 < \lambda \le \lambda_1" /> ならば <InlineMath math="|\Sigma_\lambda| < \delta" /> である。(a)、(b) から、Lemma 5.4-1 により、<InlineMath math="w_\lambda \ge 0" /> である。</p>
                <p>(継続) <InlineMath math="\lambda_0 = \sup\{\lambda \in (-1, 0] : \text{すべての } \mu \in (-1, \lambda] \text{ で } w_\mu \ge 0\}" /> とおく。出発の段階から <InlineMath math="\lambda_0 \ge \lambda_1 > -1" /> で、<InlineMath math="w_\mu(x)" /> が <InlineMath math="\mu" /> について連続なので、<InlineMath math="w_{\lambda_0} \ge 0" /> である。<InlineMath math="\lambda_0 < 0" /> と仮定して矛盾を導く。</p>
                <p><InlineMath math="\partial B \cap \{x_1 < \lambda_0\}" /> の点 <InlineMath math="x" /> で、<InlineMath math="w_{\lambda_0}(x) = u(x^{\lambda_0}) > 0" /> なので、<InlineMath math="w_{\lambda_0} \not\equiv 0" /> である。<InlineMath math="\Sigma_{\lambda_0}" /> は凸で連結なので、Lemma 5.4-2 (1)（<InlineMath math="w = w_{\lambda_0}" />、<InlineMath math="-\Delta w + Lw = (L + c)w \ge 0" />）により、<InlineMath math="\Sigma_{\lambda_0}" /> 内で <InlineMath math="w_{\lambda_0} > 0" /> である。</p>
                <p>コンパクト集合 <InlineMath math="K \subset \Sigma_{\lambda_0}" /> を、<InlineMath math="|\Sigma_{\lambda_0} \setminus K| < \delta/2" /> となるようにとり、<InlineMath math="\displaystyle \eta = \min_Kw_{\lambda_0} > 0" /> とおく。<InlineMath math="u" /> は <InlineMath math="\bar B" /> 上で一様連続なので、<InlineMath math="\lambda > \lambda_0" /> が <InlineMath math="\lambda_0" /> に十分近ければ、<InlineMath math="K \subset \Sigma_\lambda" />、<InlineMath math="K" /> 上で <InlineMath math="w_\lambda > 0" />、<InlineMath math="|\Sigma_\lambda \setminus \Sigma_{\lambda_0}| < \delta/2" /> となり、<InlineMath math="|\Sigma_\lambda \setminus K| < \delta" /> である。</p>
                <p>開集合 <InlineMath math="\Omega = \Sigma_\lambda \setminus K" /> で、<InlineMath math="w_\lambda" /> は (a) を満たし、<InlineMath math="\partial\Omega \subset \partial\Sigma_\lambda \cup K" /> 上で <InlineMath math="w_\lambda \ge 0" /> である。Lemma 5.4-1 により、<InlineMath math="\Omega" /> で <InlineMath math="w_\lambda \ge 0" /> である。<InlineMath math="K" /> 上でも <InlineMath math="w_\lambda > 0" /> なので、<InlineMath math="\Sigma_\lambda" /> 全体で <InlineMath math="w_\lambda \ge 0" /> である。これを、<InlineMath math="\lambda_0 < \mu \le \lambda" /> のすべての <InlineMath math="\mu" /> で行えば、<InlineMath math="\lambda_0" /> の定義に反する。したがって <InlineMath math="\lambda_0 = 0" /> で、(c) が示された。</p>
                <p>(対称性) (c) で <InlineMath math="\lambda = 0" /> とすると、<InlineMath math="x_1 < 0" /> で <InlineMath math="u(-x_1, x') \ge u(x_1, x')" /> である。<InlineMath math="\tilde u(x) = u(-x_1, x')" /> も、同じ条件を満たすので、<InlineMath math="\tilde u" /> に同じ結論を使うと、<InlineMath math="u(x_1, x') \ge u(-x_1, x')" />（<InlineMath math="x_1 < 0" />）である。ゆえに、<InlineMath math="u" /> は <InlineMath math="x_1" /> の偶関数である。方程式と球は回転で不変なので、任意の方向 <InlineMath math="e" /> について、<InlineMath math="u" /> は、<InlineMath math="e" /> に直交する原点を通る平面に関して対称である。<InlineMath math="|x| = |y|" />、<InlineMath math="x \ne y" /> のとき、<InlineMath math="x - y" /> に直交する原点を通る平面での鏡映が <InlineMath math="x" /> を <InlineMath math="y" /> に写すので、<InlineMath math="u(x) = u(y)" /> で、<InlineMath math="u" /> は球対称である。</p>
                <p>(単調性) <InlineMath math="-1 < \lambda < 0" /> とする。(c) と同様に、<InlineMath math="w_\lambda \ge 0" />、<InlineMath math="w_\lambda \not\equiv 0" /> で、Lemma 5.4-2 (1) から、<InlineMath math="\Sigma_\lambda" /> で <InlineMath math="w_\lambda > 0" /> である。<InlineMath math="T_\lambda \cap B" /> の点 <InlineMath math="x" /> では、<InlineMath math="w_\lambda(x) = 0" /> で、<InlineMath math="\Sigma_\lambda" /> は <InlineMath math="x" /> で内側から接する球をもつので、Lemma 5.4-2 (2) により <InlineMath math="\partial w_\lambda/\partial x_1(x) < 0" /> である。一方、<InlineMath math="\partial w_\lambda/\partial x_1(x) = -u_{x_1}(x^\lambda) - u_{x_1}(x) = -2u_{x_1}(x)" /> なので、<InlineMath math="u_{x_1}(x) > 0" /> である。<InlineMath math="x_1 = \lambda" /> は <InlineMath math="(-1, 0)" /> の任意の値なので、<InlineMath math="B" /> 内の <InlineMath math="x_1 < 0" /> で <InlineMath math="u_{x_1} > 0" /> である。<InlineMath math="u = \phi(|x|)" /> とすると、<InlineMath math="u_{x_1} = \phi'(|x|)x_1/|x|" /> で、<InlineMath math="x = (-r, 0, \ldots, 0)" /> とすると <InlineMath math="\phi'(r) < 0" />（<InlineMath math="0 < r < 1" />）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な球対称な解で、定理の内容を確認します。</p>

            <ContentBox type="example" title="Example 5.4-4 (3 次元の球での第 1 固有関数)">
                <p><InlineMath math="n = 3" />、<InlineMath math="f(u) = \pi^2u" />（リプシッツ定数 <InlineMath math="\pi^2" />）とし、<InlineMath math="u(x) = \dfrac{\sin(\pi|x|)}{|x|}" /> とする。<InlineMath math="r = |x|" /> とすると、<InlineMath math="ru = \sin\pi r" /> で、球対称な関数の式 <InlineMath math="\Delta u = \dfrac1r(ru)''" /> から、<InlineMath math="\Delta u = -\pi^2\dfrac{\sin\pi r}{r} = -\pi^2u" /> である。<InlineMath math="u > 0" />（<InlineMath math="0 < r < 1" />）、<InlineMath math="u(0) = \pi" />、<InlineMath math="u(1) = 0" /> で、Theorem 5.4-2 の仮定を満たす。</p>
                <p>定理の結論の通り、<InlineMath math="u" /> は球対称で、<InlineMath math="u'(r) = \dfrac{\pi r\cos\pi r - \sin\pi r}{r^2}" /> は、<InlineMath math="0 < r < \tfrac12" /> では <InlineMath math="\tan\pi r > \pi r" /> から、<InlineMath math="r \ge \tfrac12" /> では <InlineMath math="\cos\pi r \le 0" /> から、負である。数値では、<InlineMath math="u(0) = \pi \approx 3.1416" />、<InlineMath math="u(\tfrac12) = 2" />、<InlineMath math="u(0.9) \approx 0.3434" /> と単調に減少し、<InlineMath math="u'(\tfrac12) = -4" />、<InlineMath math="u'(0.9) \approx -3.701" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この定理が示すように、球の上では、方程式の対称性が、正の解の形を決めます。最後に、定理の適用範囲と、その周辺の話題をまとめます。</p>

            <ContentBox type="remark" title="球以外の領域と、方法の広がり">
                <p>Theorem 5.4-2 で、球という仮定は本質的です。環状領域（球から小さな球を取り除いたもの）では、正の解が球対称でないものも存在することが知られています。移動平面法は、鏡映が領域の内側に入る領域（球など）で働きます。凸な領域でも、鏡映が領域に収まる方向では、解が単調になることが、同じ方法で示されます。</p>
                <p>正値性の仮定も外せません。符号が変わる解には、球対称でないものも存在します。また、境界で <InlineMath math="u = 0" /> という仮定を、全空間 <InlineMath math="\mathbb{R}^n" /> で、<InlineMath math="|x| \to \infty" /> で <InlineMath math="u \to 0" /> という条件に置き換えると、同じ方法で、<InlineMath math="-\Delta u = f(u)" /> の正の解が、ある点に関して球対称であることが示されます。球面の鏡映を使う<b>移動球面法</b>も、同じ考えの変形です。</p>
                <p>1 次元（<InlineMath math="n = 1" />）では、エネルギー保存則 <InlineMath math="\tfrac12u'^2 + F(u) = \text{定数}" />（<InlineMath math="F' = f" />）から、対称性がすぐに従います。p-ラプラシアンの場合は、強最大値原理が、そのままでは使えないため、対称性の証明は、はるかに難しくなります。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、比較原理が、解の大小関係を、移動平面法が、解の対称性を、それぞれ導くことを見ました。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>強単調なベクトル場 <InlineMath math="a" /> による <InlineMath math="-\operatorname{div} a(\nabla u)" /> に対し、比較原理が成り立つ。右辺が小さければ、解も小さい（Theorem 5.4-1）。1 次元の 3-ラプラシアンでは、<InlineMath math="w_c = \sqrt c\,w_1" /> で、<InlineMath math="w_1(\tfrac12) \approx 0.2357" />、<InlineMath math="w_2(\tfrac12) \approx 0.3333" /> となる（Example 5.4-2）。</li>
                    <li>測度の小さい領域では、<InlineMath math="-\Delta w = cw" />（<InlineMath math="c \le L" />）に対し、境界で <InlineMath math="w \ge 0" /> ならば内部でも <InlineMath math="w \ge 0" /> である（Lemma 5.4-1）。<InlineMath math="-\Delta w + Lw \ge 0" /> の非負関数には、強最大値原理とホップの補題が成り立つ（Lemma 5.4-2）。</li>
                    <li>移動平面法: 平面 <InlineMath math="x_1 = \lambda" /> を <InlineMath math="\lambda = -1" /> から <InlineMath math="0" /> まで動かし、鏡映との差 <InlineMath math="w_\lambda \ge 0" /> を保ちながら、中心まで進む（Definition 5.4-2）。</li>
                    <li>単位球での <InlineMath math="-\Delta u = f(u)" /> の正の解は、球対称で、半径について狭義減少である（Theorem 5.4-2）。3 次元の <InlineMath math="\sin(\pi|x|)/|x|" /> がその例である（Example 5.4-4）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
