import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SaddleLinking() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">峠の補題は、原点が局所的な最小点で、遠くに <InlineMath math="I \le 0" /> の点があるときに働きました。では、原点が最小点でない場合、たとえば、<InlineMath math="I" /> が、ある方向には上に凸で、別の方向には下に凸な「鞍点」の形をしているときは、どうなるでしょうか。2 次の汎関数 <InlineMath math="\tfrac12\langle Lu, u\rangle" /> で <InlineMath math="L" /> が正負両方の固有値をもつ場合が、その典型です。この節では、峠の補題の「2 点を結ぶ道」を、「有限次元の球や半球」に置き換えて、鞍点定理とリンキング定理を証明します。</p>

            <p className="leading-relaxed">証明の流れは、峠の補題と同じです。(1) 集合 <InlineMath math="M_0 \subset M" /> と集合 <InlineMath math="N" /> が「リンクしている」とは、<InlineMath math="M_0" /> を固定する写像で <InlineMath math="M" /> を動かしても、必ず像が <InlineMath math="N" /> と交わることをいう。(2) リンクしていれば、ミニマックス値が <InlineMath math="\displaystyle \inf_N I" /> 以上になる。(3) ミニマックス原理（Theorem 3.3-1）で臨界値になる。(1) の部分は、第 2 章のブラウワーの写像度で示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リンクする集合</h2>

            <ContentBox type="definition" title="Definition 3.4-1 (リンクする集合)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="M" /> を <InlineMath math="X" /> のコンパクト部分集合、<InlineMath math="M_0 \subset M" /> を閉集合、<InlineMath math="N \subset X" /> を閉集合とする。次の 2 つが成り立つとき、<InlineMath math="M_0" /> と <InlineMath math="N" /> は、<InlineMath math="M" /> に関して<b>リンクしている</b>という。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="M_0 \cap N = \emptyset" /> である。</li>
                    <li><InlineMath math="\gamma \in C(M, X)" /> が <InlineMath math="\gamma|_{M_0} = \mathrm{id}" /> を満たすならば、<InlineMath math="\gamma(M) \cap N \neq \emptyset" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (2 点と直線)">
                <p><InlineMath math="X = \mathbb{R}^2" />、<InlineMath math="M = [-1, 1] \times \{0\}" />、<InlineMath math="M_0 = \{(-1, 0), (1, 0)\}" />、<InlineMath math="N = \{0\} \times \mathbb{R}" />（<InlineMath math="y" /> 軸）とする。<InlineMath math="M_0 \cap N = \emptyset" /> である。<InlineMath math="\gamma: M \to \mathbb{R}^2" /> が <InlineMath math="M_0" /> 上で恒等写像なら、<InlineMath math="t \mapsto \gamma(t, 0)" /> の第 1 成分は、<InlineMath math="t = -1" /> で <InlineMath math="-1" />、<InlineMath math="t = 1" /> で <InlineMath math="1" /> なので、中間値の定理により、第 1 成分が 0 となる <InlineMath math="t" /> がある。<InlineMath math="\gamma(t, 0) \in N" /> である。よって <InlineMath math="M_0" /> と <InlineMath math="N" /> は、<InlineMath math="M" /> に関してリンクしている。これが、峠の補題の幾何構造である（<InlineMath math="N" /> は、<InlineMath math="0" /> と <InlineMath math="e" /> を分ける球面に相当する）。</p>
            </ContentBox>

            <p className="leading-relaxed">峠の補題以外の、2 つの重要な場合を、写像度で示します。1 つ目は、有限次元部分空間の球と、補空間です。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (球と補空間)">
                <p><InlineMath math="X = Y \oplus Z" />（位相的な直和）とし、<InlineMath math="\dim Y = k < \infty" />、<InlineMath math="P: X \to Y" /> を <InlineMath math="Z" /> に沿った射影、<InlineMath math="R > 0" /> とする。<InlineMath math="M = \{y \in Y : \|y\| \le R\}" />、<InlineMath math="M_0 = \{y \in Y : \|y\| = R\}" /> とおく。このとき、<InlineMath math="M_0" /> と <InlineMath math="N = Z" /> は、<InlineMath math="M" /> に関してリンクしている。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M_0 \cap Z = \{0\} \cap M_0 = \emptyset" /> である（<InlineMath math="Y \cap Z = \{0\}" /> で、<InlineMath math="M_0" /> の点は <InlineMath math="\|y\| = R > 0" />）。<InlineMath math="\gamma \in C(M, X)" /> を <InlineMath math="M_0" /> 上で恒等写像とする。<InlineMath math="\Phi = P \circ \gamma: M \to Y" /> とおく。<InlineMath math="M_0" /> 上で <InlineMath math="\Phi = \mathrm{id}" />（<InlineMath math="y \in Y" /> では <InlineMath math="Py = y" />）である。<InlineMath math="Y \cong \mathbb{R}^k" /> と同一視し、<InlineMath math="D = \{\|y\| < R\}" /> とおくと、<InlineMath math="0 \notin \Phi(\partial D)" /> で、Theorem 2.2-2 の (5) と (1) により、<InlineMath math="\deg(\Phi, D, 0) = \deg(\mathrm{id}, D, 0) = 1" /> である。(2) により <InlineMath math="\Phi(u) = 0" /> となる <InlineMath math="u \in D" /> がある。<InlineMath math="P\gamma(u) = 0" /> は <InlineMath math="\gamma(u) \in Z" /> を意味するので、<InlineMath math="\gamma(M) \cap Z \neq \emptyset" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 つ目は、半球と、<InlineMath math="Z" /> の中の球面です。これが、リンキング定理に使われます。</p>

            <ContentBox type="lemma" title="Lemma 3.4-2 (半球と球面)">
                <p><InlineMath math="X = Y \oplus Z" />、<InlineMath math="\dim Y < \infty" />、<InlineMath math="P" /> は上と同じとし、<InlineMath math="z \in Z" />、<InlineMath math="\|z\| = 1" />、<InlineMath math="0 < r < \rho" /> とする。次のようにおく。</p>
                <BlockMath math="\begin{aligned} M &= \{y + sz : y \in Y,\ s \ge 0,\ \|y + sz\| \le \rho\}, \\ M_0 &= \{y + sz \in M : s = 0 \text{ または } \|y + sz\| = \rho\}, \\ N &= \{w \in Z : \|w\| = r\} \end{aligned}" />
                <p>このとき、<InlineMath math="M_0" /> と <InlineMath math="N" /> は、<InlineMath math="M" /> に関してリンクしている。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M_0" /> の点 <InlineMath math="y + sz" /> が <InlineMath math="Z" /> に入るのは <InlineMath math="y = 0" /> のときで、<InlineMath math="s = 0" />（ノルム 0）か <InlineMath math="s = \rho" />（ノルム <InlineMath math="\rho" />）なので、ノルム <InlineMath math="r" /> の点は <InlineMath math="M_0" /> にない。よって <InlineMath math="M_0 \cap N = \emptyset" /> である。</p>
                <p><InlineMath math="\gamma \in C(M, X)" /> を <InlineMath math="M_0" /> 上で恒等写像とする。<InlineMath math="Y \times \mathbb{R}" /> を <InlineMath math="\mathbb{R}^{k+1}" /> と同一視し、<InlineMath math="\Omega = \{(y, s) : s > 0,\ \|y + sz\| < \rho\}" /> とおく。<InlineMath math="M" /> は <InlineMath math="\overline{\Omega}" /> に対応し、<InlineMath math="\partial\Omega" /> は <InlineMath math="M_0" /> に対応する。<InlineMath math="\Phi: M \to Y \times \mathbb{R}" /> を、<InlineMath math="\Phi(u) = \bigl(P\gamma(u),\ \|(\mathrm{id} - P)\gamma(u)\| - r\bigr)" /> で定める。<InlineMath math="M_0" /> 上では、<InlineMath math="\gamma = \mathrm{id}" /> で、<InlineMath math="(\mathrm{id} - P)(y + sz) = sz" /> なので、<InlineMath math="\Phi(y + sz) = (y, s - r) =: \Phi_0(y, s)" /> である。</p>
                <p><InlineMath math="\Phi_0" /> の零点は <InlineMath math="(0, r)" /> だけで、これは <InlineMath math="\Omega" /> の内部にあり（<InlineMath math="0 < r < \rho" />）、<InlineMath math="\partial\Omega" /> 上に零点はない。<InlineMath math="\Phi_0(y, s) = (y, s) - (0, r)" /> なので、<InlineMath math="\deg(\Phi_0, \Omega, 0) = \deg(\mathrm{id}, \Omega, (0, r)) = 1" /> である（Theorem 2.2-2 の (1)）。<InlineMath math="\Phi = \Phi_0" /> が <InlineMath math="\partial\Omega" /> 上で成り立つので、(5) により <InlineMath math="\deg(\Phi, \Omega, 0) = 1" /> で、(2) により <InlineMath math="\Phi(u) = 0" /> となる <InlineMath math="u" /> がある。このとき <InlineMath math="P\gamma(u) = 0" />、<InlineMath math="\|(\mathrm{id} - P)\gamma(u)\| = r" /> なので、<InlineMath math="\gamma(u) \in Z" />、<InlineMath math="\|\gamma(u)\| = r" />、すなわち <InlineMath math="\gamma(u) \in N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般のリンキング定理</h2>

            <p className="leading-relaxed">リンクの定義から、峠の補題のときと同じ手順で、臨界点が得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (リンキング定理)">
                <p><InlineMath math="X" /> を可分なバナッハ空間、<InlineMath math="M \subset X" /> をコンパクト、<InlineMath math="M_0 \subset M" /> と <InlineMath math="N \subset X" /> を閉集合で、<InlineMath math="M" /> に関してリンクしているとする。<InlineMath math="I \in C^1(X, \mathbb{R})" /> が (PS) 条件を満たし、</p>
                <BlockMath math="a = \sup_{M_0} I\ <\ b = \inf_N I" />
                <p>であるとする。このとき、<InlineMath math="\Gamma = \{\gamma \in C(M, X) : \gamma|_{M_0} = \mathrm{id}\}" /> について、</p>
                <BlockMath math="c = \inf_{\gamma \in \Gamma}\ \max_{u \in M} I(\gamma(u))" />
                <p>は <InlineMath math="I" /> の臨界値で、<InlineMath math="b \le c < \infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{id} \in \Gamma" /> で <InlineMath math="M" /> はコンパクトなので、<InlineMath math="\displaystyle c \le \max_M I < \infty" /> である。<InlineMath math="\gamma \in \Gamma" /> について、リンクの条件から、<InlineMath math="\gamma(M) \cap N \neq \emptyset" /> なので、<InlineMath math="\displaystyle \max_M I \circ \gamma \ge \inf_N I = b" />、すなわち <InlineMath math="c \ge b" /> である。</p>
                <p>集合の族 <InlineMath math="\mathcal{A} = \{\gamma(M) : \gamma \in \Gamma\}" /> を考える。<InlineMath math="\displaystyle c = \inf_{A \in \mathcal{A}}\sup_A I" /> である。<InlineMath math="B = M_0" /> とおくと、<InlineMath math="\displaystyle \sup_B I = a < b \le c" /> である。<InlineMath math="\mathcal{A}" /> は <InlineMath math="B" /> に関して変形で安定である。実際、<InlineMath math="A = \gamma(M) \in \mathcal{A}" /> と、<InlineMath math="B" /> 上で恒等写像となる <InlineMath math="\eta" /> について、<InlineMath math="\eta(1, \gamma(\cdot))" /> は <InlineMath math="M_0" /> 上で恒等写像で、<InlineMath math="\Gamma" /> に属するので、<InlineMath math="\eta(1, A) \in \mathcal{A}" /> である。したがって、Theorem 3.3-1 により、<InlineMath math="c" /> は臨界値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、先ほどの 2 つの補題に適用して、鞍点定理とリンキング定理を得ます。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (鞍点定理)">
                <p><InlineMath math="X = Y \oplus Z" /> を可分なバナッハ空間の位相的な直和とし、<InlineMath math="1 \le \dim Y < \infty" /> とする。<InlineMath math="I \in C^1(X, \mathbb{R})" /> が (PS) 条件を満たし、ある <InlineMath math="R > 0" /> について、</p>
                <BlockMath math="\sup_{\|y\| = R,\ y \in Y} I(y)\ <\ \inf_{z \in Z} I(z)" />
                <p>であるとする。このとき、<InlineMath math="D = \{y \in Y : \|y\| \le R\}" />、<InlineMath math="\Gamma = \{h \in C(D, X) : h|_{\partial D} = \mathrm{id}\}" /> について、次の <InlineMath math="c" /> は <InlineMath math="I" /> の臨界値で、<InlineMath math="\displaystyle c \ge \inf_Z I" /> である。</p>
                <BlockMath math="c = \inf_{h \in \Gamma}\ \max_{u \in D} I(h(u))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 3.4-1 により、<InlineMath math="M_0 = \partial D" /> と <InlineMath math="N = Z" /> は、<InlineMath math="M = D" /> に関してリンクしている。<InlineMath math="N = Z" /> は閉集合で、<InlineMath math="M" /> はコンパクトである。<InlineMath math="\displaystyle a = \sup_{M_0} I < b = \inf_Z I" /> なので、Theorem 3.4-1 が適用できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な、2 次の汎関数で確かめます。</p>

            <ContentBox type="example" title="Example 3.4-2 (2 次形式の鞍点)">
                <p><InlineMath math="X = \mathbb{R}^2" />、<InlineMath math="I(x, y) = y^2 - x^2" /> とし、<InlineMath math="Y = \mathbb{R} \times \{0\}" />、<InlineMath math="Z = \{0\} \times \mathbb{R}" />、<InlineMath math="R = 1" /> とする。<InlineMath math="I'(x, y) = (-2x, 2y)" /> で、<InlineMath math="I'(u_n) \to 0" /> なら <InlineMath math="u_n \to 0" /> なので、(PS) 条件が成り立つ。<InlineMath math="\displaystyle \sup_{\partial D} I = I(\pm 1, 0) = -1" /> で、<InlineMath math="\displaystyle \inf_Z I = \inf y^2 = 0" /> なので、<InlineMath math="-1 < 0" /> が成り立つ。</p>
                <p><InlineMath math="c \ge 0" /> である。一方、<InlineMath math="h = \mathrm{id}" /> では <InlineMath math="\displaystyle \max_D I(h) = \max_{|x| \le 1}(-x^2) = 0" /> なので、<InlineMath math="c \le 0" /> である。よって <InlineMath math="c = 0" /> で、臨界点は原点（臨界値 0）である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、リンキング定理を述べます。</p>

            <ContentBox type="corollary" title="Corollary 3.4-2 (リンキング定理)">
                <p><InlineMath math="X = Y \oplus Z" /> を可分なバナッハ空間の位相的な直和とし、<InlineMath math="\dim Y < \infty" /> とする。<InlineMath math="z \in Z" />、<InlineMath math="\|z\| = 1" />、<InlineMath math="0 < r < \rho" /> とし、<InlineMath math="M" />、<InlineMath math="M_0" />、<InlineMath math="N" /> を Lemma 3.4-2 のものとする。<InlineMath math="I \in C^1(X, \mathbb{R})" /> が (PS) 条件を満たし、<InlineMath math="\displaystyle \sup_{M_0} I < \inf_N I" /> であるとする。このとき、次で定まる <InlineMath math="c" /> は <InlineMath math="I" /> の臨界値で、<InlineMath math="\displaystyle c \ge \inf_N I" /> である。</p>
                <BlockMath math="c = \inf_{\gamma \in \Gamma}\ \max_{u \in M} I(\gamma(u)), \qquad \Gamma = \{\gamma \in C(M, X) : \gamma|_{M_0} = \mathrm{id}\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> は有限次元部分空間 <InlineMath math="Y \oplus \mathbb{R}z" /> の閉有界集合なので、コンパクトである。<InlineMath math="N" /> は閉集合である。Lemma 3.4-2 により、<InlineMath math="M_0" /> と <InlineMath math="N" /> は <InlineMath math="M" /> に関してリンクしている。Theorem 3.4-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">峠の補題は <InlineMath math="Y = \{0\}" /> の場合にあたります。鞍点定理との違いは、<InlineMath math="Z" /> 全体で <InlineMath math="I" /> が下から押さえられている必要がない点です。リンキング定理では、<InlineMath math="Z" /> の中の小さい球面 <InlineMath math="N" /> の上で、<InlineMath math="I" /> が正の下限をもてば十分です。</p>

            <ContentBox type="example" title="Example 3.4-3 (リンキングの数値例)">
                <p><InlineMath math="X = \mathbb{R}^2" />、<InlineMath math="I(x, y) = y^2 - x^2 - (x^2 + y^2)^2" /> とする。<InlineMath math="Y = \mathbb{R} \times \{0\}" />、<InlineMath math="Z = \{0\} \times \mathbb{R}" />、<InlineMath math="z = (0, 1)" />、<InlineMath math="r = 1/2" />、<InlineMath math="\rho = 2" /> とする。<InlineMath math="I(u) \to -\infty" />（<InlineMath math="|u| \to \infty" />）なので、<InlineMath math="I" /> の有界な点列は有界で、(PS) 条件が成り立つ。</p>
                <p><InlineMath math="M_0" /> のうち、<InlineMath math="s = 0" /> の線分では <InlineMath math="I(x, 0) = -x^2 - x^4 \le 0" />（原点で <InlineMath math="0" />）で、<InlineMath math="\|u\| = 2" /> の円弧では <InlineMath math="I = s^2 - x^2 - 16 \le 4 - 16 = -12" /> なので、<InlineMath math="\displaystyle \sup_{M_0} I = 0" /> である。<InlineMath math="N = \{(0, \pm\tfrac12)\}" /> では <InlineMath math="I = \tfrac14 - \tfrac1{16} = \tfrac3{16}" /> なので、<InlineMath math="\displaystyle \inf_N I = 3/16 > 0" /> が成り立つ。</p>
                <p>よって <InlineMath math="c \ge 3/16" /> で、<InlineMath math="c" /> は臨界値である。実際に臨界点を求めると、<InlineMath math="\nabla I = (-2x(1 + 2(x^2 + y^2)),\ 2y(1 - 2(x^2 + y^2))) = 0" /> から、<InlineMath math="x = 0" /> で、<InlineMath math="y = 0" /> または <InlineMath math="y^2 = 1/2" /> なので、臨界点は <InlineMath math="(0, 0)" />（値 0）と <InlineMath math="(0, \pm 1/\sqrt{2})" />（値 <InlineMath math="\tfrac12 - \tfrac14 = \tfrac14" />）である。<InlineMath math="c \ge 3/16 > 0" /> なので <InlineMath math="c = 1/4" /> で、リンキング定理が与える臨界点は <InlineMath math="(0, \pm 1/\sqrt{2})" /> である（<InlineMath math="M" /> 上の <InlineMath math="I" /> の最大値も <InlineMath math="1/4" /> である）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有界な非線形項をもつ境界値問題</h2>

            <p className="leading-relaxed">鞍点定理の応用として、非線形項が有界な 2 点境界値問題を扱います。線形部分が、固有値の間にあることが本質です。<InlineMath math="-u''" /> の <InlineMath math="(0, 1)" /> でのディリクレ境界条件での固有値は <InlineMath math="\lambda_j = j^2\pi^2" />、固有関数は <InlineMath math="e_j(x) = \sqrt{2}\sin(j\pi x)" /> です。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (有界な非線形項の存在定理)">
                <p><InlineMath math="\lambda > 0" /> が、どの <InlineMath math="\lambda_j = j^2\pi^2" /> とも異なり、<InlineMath math="g \in C(\mathbb{R})" /> が有界であるとする。このとき、次の境界値問題は、<InlineMath math="C^2" /> 級の解をもつ。</p>
                <BlockMath math="-u'' = \lambda u + g(u) \quad (0 < x < 1), \qquad u(0) = u(1) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H = H_0^1(0, 1)" />、<InlineMath math="\|u\| = \|u'\|_{L^2}" />、<InlineMath math="M_g = \sup|g|" />、<InlineMath math="\displaystyle G(s) = \int_0^s g" /> とおく（<InlineMath math="|G(s)| \le M_g|s|" />）。<InlineMath math="\{e_j\}" /> は <InlineMath math="L^2(0, 1)" /> の正規直交基底で、<InlineMath math="u = \sum a_j e_j \in H" /> について、<InlineMath math="\|u\|_{L^2}^2 = \sum a_j^2" />、<InlineMath math="\|u\|^2 = \sum\lambda_j a_j^2" /> である。<InlineMath math="\displaystyle I(u) = \tfrac12\|u\|^2 - \tfrac{\lambda}{2}\|u\|_{L^2}^2 - \int_0^1 G(u)" /> とおく。Theorem 3.3-3 の (1) と同様に、<InlineMath math="I \in C^1(H)" /> で、<InlineMath math="I'(u)v = \int u'v' - \lambda\int uv - \int g(u)v" /> である。</p>
                <p><b>(1) 分解。</b><InlineMath math="\lambda_k < \lambda < \lambda_{k+1}" /> となる <InlineMath math="k \ge 1" /> を取る（<InlineMath math="\lambda < \lambda_1" /> の場合は Remark）。<InlineMath math="Y = \operatorname{span}\{e_1, \ldots, e_k\}" />、<InlineMath math="Z = \overline{\operatorname{span}}\{e_j : j > k\}" /> とおく。<InlineMath math="Y \cap Z = \{0\}" /> で、<InlineMath math="H = Y \oplus Z" /> である。<InlineMath math="y \in Y" /> では <InlineMath math="\|y\|^2 \le \lambda_k\|y\|_{L^2}^2" />、<InlineMath math="z \in Z" /> では <InlineMath math="\|z\|^2 \ge \lambda_{k+1}\|z\|_{L^2}^2" /> である。</p>
                <p><b>(2) <InlineMath math="Z" /> 上で下に有界。</b><InlineMath math="z \in Z" /> について、<InlineMath math="\int|G(z)| \le M_g\|z\|_{L^1} \le M_g\|z\|_{L^2} \le M_g\|z\|/\sqrt{\lambda_{k+1}}" /> と、<InlineMath math="\tfrac12\|z\|^2 - \tfrac{\lambda}{2}\|z\|_{L^2}^2 \ge \gamma\|z\|^2" />（<InlineMath math="\gamma = \tfrac12(1 - \lambda/\lambda_{k+1}) > 0" />）から、</p>
                <BlockMath math="I(z) \ge \gamma\|z\|^2 - \frac{M_g}{\sqrt{\lambda_{k+1}}}\|z\| \ge -\frac{M_g^2}{4\gamma\lambda_{k+1}} =: -\beta_0" />
                <p>である。<b>(3) <InlineMath math="Y" /> 上で <InlineMath math="-\infty" /> に発散。</b><InlineMath math="y \in Y" /> について、<InlineMath math="\gamma' = \tfrac12(\lambda/\lambda_k - 1) > 0" /> とおくと、<InlineMath math="I(y) \le -\gamma'\|y\|^2 + M_g\|y\|/\sqrt{\lambda_1}" /> で、<InlineMath math="\|y\| \to \infty" /> のとき <InlineMath math="-\infty" /> に発散する。<InlineMath math="R" /> を十分大きく取れば、<InlineMath math="\|y\| = R" /> で <InlineMath math="\displaystyle I(y) < -\beta_0 \le \inf_Z I" /> である。</p>
                <p><b>(4) (PS) 条件。</b><InlineMath math="I(u_n) \to c" />、<InlineMath math="I'(u_n) \to 0" /> とする。<InlineMath math="H" /> のリースの表現で、<InlineMath math="I'(u) = Au - N(u)" />（<InlineMath math="A" /> は <InlineMath math="e_j" /> の係数に <InlineMath math="1 - \lambda/\lambda_j" /> をかける作用素、<InlineMath math="\langle N(u), v\rangle = \int g(u)v" />）と書ける。<InlineMath math="\lambda \neq \lambda_j" /> なので、<InlineMath math="|1 - \lambda/\lambda_j|" /> は 0 から離れ、<InlineMath math="A" /> は有界な逆をもつ。<InlineMath math="\|N(u)\| \le M_g/\sqrt{\lambda_1}" /> なので、<InlineMath math="u_n = A^{-1}(I'(u_n) + N(u_n))" /> は有界である。有界列は一様収束する部分列をもつ（Theorem 3.3-3 の証明の冒頭）ので、<InlineMath math="g(u_n)" /> も一様収束し、<InlineMath math="\|N(u_n) - N(u_m)\| \le \|g(u_n) - g(u_m)\|_\infty/\sqrt{\lambda_1} \to 0" /> である。よって <InlineMath math="u_n = A^{-1}(\cdots)" /> はコーシー列で、収束する。</p>
                <p><b>(5) 結論。</b>鞍点定理（Corollary 3.4-1）により <InlineMath math="I" /> は臨界点をもつ。弱解が <InlineMath math="C^2" /> 級であることは、Theorem 3.3-3 の (5) と同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、具体的な <InlineMath math="\lambda" /> と <InlineMath math="g" /> で、定数を確かめます。</p>

            <ContentBox type="example" title={<span>Example 3.4-4 (<InlineMath math="\lambda = 15" />、<InlineMath math="g = \sin" />)</span>}>
                <p><InlineMath math="\lambda = 15" />、<InlineMath math="g(s) = \sin s" /> とする。<InlineMath math="\lambda_1 = \pi^2 \approx 9.870" />、<InlineMath math="\lambda_2 = 4\pi^2 \approx 39.478" /> で、<InlineMath math="\lambda_1 < 15 < \lambda_2" /> なので <InlineMath math="k = 1" />、<InlineMath math="M_g = 1" /> である。<InlineMath math="g" /> は有界で、Theorem 3.4-2 により、<InlineMath math="-u'' = 15u + \sin u" />、<InlineMath math="u(0) = u(1) = 0" /> は解をもつ。</p>
                <p>定数を具体的に求める。<InlineMath math="\gamma = \tfrac12(1 - 15/39.478) \approx 0.3100" /> で、<InlineMath math="\beta_0 = 1/(4\gamma\lambda_2) \approx 0.0204" /> なので、<InlineMath math="\displaystyle \inf_Z I \ge -0.0204" /> である。<InlineMath math="\gamma' = \tfrac12(15/9.870 - 1) \approx 0.2599" /> で、<InlineMath math="\|y\| = R" /> では <InlineMath math="I(y) \le -0.2599R^2 + R/\pi" /> である。<InlineMath math="R = 1.3" /> とすると、右辺は <InlineMath math="-0.4393 + 0.4138 = -0.0254" /> で、<InlineMath math="-0.0254 < -0.0204" /> となるので、鞍点定理の条件 <InlineMath math="\displaystyle \sup_{\|y\| = R}I < \inf_Z I" /> が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">この例から、鞍点定理との違いを整理します。</p>

            <ContentBox type="remark" title="非共鳴条件と他の場合">
                <p><InlineMath math="\lambda < \lambda_1" /> の場合（<InlineMath math="k = 0" />）は、<InlineMath math="I" /> が下に有界で強制的になるので、鞍点定理は不要で、直接法（5-2 偏微分方程式 の Theorem 5.3-1）で最小点が得られます。<InlineMath math="\lambda" /> が固有値 <InlineMath math="\lambda_j" /> に等しい共鳴の場合は、<InlineMath math="A" /> が可逆でなくなり、(PS) 条件が一般には成り立たなくなります。ランデスマン＝ラザーの条件のような、<InlineMath math="g" /> の極限での符号条件を付けた別の議論が必要になります。</p>
                <p>偏微分方程式への応用（<InlineMath math="\Omega \subset \mathbb{R}^n" /> でのラプラシアンの固有値の間の <InlineMath math="\lambda" />）も、同じ構造です。有限次元部分空間 <InlineMath math="Y" /> を固有関数で張ること、<InlineMath math="I" /> が <InlineMath math="Z" /> 上で下に有界であること、(PS) 条件を <InlineMath math="A^{-1}" /> のコンパクト摂動の構造から示すことが、証明の 3 本柱です。</p>
                <p>非線形項が超線形（AR の条件）で、<InlineMath math="\lambda" /> が固有値の間にあるときは、リンキング定理（Corollary 3.4-2）で解が得られます。このときの (PS) 条件の確認は、有界性が <InlineMath math="\theta I - I'" /> の評価だけでは得られず、より長い議論が必要で、ここでは扱いません。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、ミニマックス原理の 3 つの典型（峠、鞍点、リンキング）がそろいました。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="M_0" /> と <InlineMath math="N" /> が <InlineMath math="M" /> に関してリンクするとは、<InlineMath math="M_0" /> を固定する連続写像による <InlineMath math="M" /> の像が、必ず <InlineMath math="N" /> と交わることである（Definition 3.4-1）。</li>
                    <li>有限次元の球とその補空間（Lemma 3.4-1）、半球と補空間の球面（Lemma 3.4-2）は、ブラウワーの写像度を使ってリンクを示す。</li>
                    <li>リンクする集合では、<InlineMath math="\displaystyle \sup_{M_0}I < \inf_N I" /> と (PS) のもとで、ミニマックス値が臨界値になる（Theorem 3.4-1）。</li>
                    <li>鞍点定理（Corollary 3.4-1）とリンキング定理（Corollary 3.4-2）は、その特別な場合である。</li>
                    <li>非線形項が有界で <InlineMath math="\lambda" /> が固有値でないときは、鞍点定理から解が得られる（Theorem 3.4-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
