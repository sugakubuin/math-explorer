import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EulerLagrangeEquationsForMultipleVariables() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §8.1 で多重積分汎関数の第一変分を求めました。この節では、1 変数の場合（Theorem 2.1-1）と同じ手順で、部分積分と基本補題から多変数の E-L 方程式を導きます。ディリクレ積分からはラプラス方程式が、面積汎関数からは極小曲面方程式が得られます。また、ディリクレ原理を、調和関数が存在する場合について証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多変数 E-L 方程式の導出</h2>

            <p className="leading-relaxed">
                まず、変分法の基本補題（Lemma 2.1-1）を多変数に拡張します。証明の考え方は 1 変数の場合と同じで、関数が正になる小さな球の中だけで正になるテスト関数を使います。
            </p>

            <ContentBox type="lemma" title="Lemma 8.2-1 (多変数の基本補題)">
                <p><InlineMath math="g \in C(\Omega)" /> が、すべてのテスト関数 <InlineMath math="\eta \in C_c^\infty(\Omega)" /> について <InlineMath math="\displaystyle \int_\Omega g\eta\,dx = 0" /> を満たすならば、<InlineMath math="\Omega" /> 上で <InlineMath math="g \equiv 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ある <InlineMath math="x_0 \in \Omega" /> で <InlineMath math="g(x_0) > 0" /> と仮定する。<InlineMath math="g" /> は連続なので、閉球 <InlineMath math="\bar{B}(x_0, r) \subset \Omega" /> で <InlineMath math="g > g(x_0)/2" /> となる <InlineMath math="r > 0" /> がある。</p>
                <BlockMath math="\eta(x) = \begin{cases} e^{-1/(r^2 - |x - x_0|^2)} & (|x - x_0| < r) \\ 0 & (|x - x_0| \ge r) \end{cases}" />
                <p>とおくと、<InlineMath math="t \mapsto e^{-1/t}" />（<InlineMath math="t > 0" />）、<InlineMath math="0" />（<InlineMath math="t \le 0" />）が無限回微分可能であることから <InlineMath math="\eta \in C_c^\infty(\Omega)" /> である。<InlineMath math="\eta" /> は球 <InlineMath math="B(x_0, r)" /> で正、その外で 0 なので、<InlineMath math="\displaystyle \int_\Omega g\eta\,dx \ge \frac{g(x_0)}{2}\int_{B(x_0, r)}\eta\,dx > 0" /> となり、仮定に反する。<InlineMath math="g(x_0) < 0" /> の場合は <InlineMath math="-g" /> を考えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                第一変分の <InlineMath math="\eta_{x_i}" /> の項を部分積分で <InlineMath math="\eta" /> の項に直せば、基本補題が使えます。テスト関数は境界の近くで 0 なので、境界項は現れません。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (多変数のオイラー＝ラグランジュ方程式)">
                <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 級とし、<InlineMath math="u \in \mathcal{A}" /> とする。<InlineMath math="u" /> が <InlineMath math="J" /> の停留関数である、すなわちすべての <InlineMath math="\eta \in C_c^\infty(\Omega)" /> について <InlineMath math="\delta J[u; \eta] = 0" /> であることと、<InlineMath math="\Omega" /> 上で</p>
                <BlockMath math="F_u - \sum_{i=1}^n\frac{\partial}{\partial x_i}F_{p_i}(x, u, \nabla u) = 0" />
                <p>が成り立つことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \in C^2(\Omega)" /> なので、<InlineMath math="\phi_i(x) = F_{p_i}(x, u(x), \nabla u(x))" /> は <InlineMath math="\Omega" /> 上で <InlineMath math="C^1" /> 級である。<InlineMath math="\eta" /> の台 <InlineMath math="K" /> は <InlineMath math="\Omega" /> 内のコンパクト集合なので、<InlineMath math="\phi_i\eta" /> を <InlineMath math="\Omega" /> の外で 0 として <InlineMath math="\mathbb{R}^n" /> 上の <InlineMath math="C^1" /> 級関数とみなせる。<InlineMath math="K" /> を含む直方体の上で <InlineMath math="x_i" /> について先に積分すると、<InlineMath math="\int\partial_{x_i}(\phi_i\eta)\,dx = 0" /> なので</p>
                <BlockMath math="\int_\Omega\phi_i\eta_{x_i}\,dx = -\int_\Omega(\partial_{x_i}\phi_i)\eta\,dx" />
                <p>である。Proposition 8.1-1 に代入すると</p>
                <BlockMath math="\delta J[u; \eta] = \int_\Omega\Big(F_u - \sum_i\partial_{x_i}\phi_i\Big)\eta\,dx" />
                <p>である。E-L 方程式が成り立てば右辺は 0 である。逆に、すべての <InlineMath math="\eta" /> で右辺が 0 なら、括弧内は連続なので Lemma 8.2-1 から 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最も基本的な例は、ディリクレ積分とその変形です。
            </p>

            <ContentBox type="example" title="Example 8.2-1 (ラプラス方程式とポアソン方程式)">
                <p>(1) ディリクレ積分 <InlineMath math="F = \frac{1}{2}|p|^2" /> では <InlineMath math="F_u = 0" />、<InlineMath math="F_{p_i} = p_i" /> なので、E-L 方程式は <InlineMath math="\displaystyle -\sum_i\partial_{x_i}u_{x_i} = 0" />、すなわちラプラス方程式</p>
                <BlockMath math="\Delta u = \sum_{i=1}^nu_{x_ix_i} = 0" />
                <p>である。その解を<b>調和関数</b>という。</p>
                <p>(2) 連続関数 <InlineMath math="f" /> に対し <InlineMath math="F = \frac{1}{2}|p|^2 - f(x)u" /> とすると <InlineMath math="F_u = -f" /> なので、E-L 方程式はポアソン方程式 <InlineMath math="-\Delta u = f" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ディリクレ積分については、E-L 方程式の解（調和関数）が実際に最小点であることを示せます。証明にはグリーンの公式（発散定理）を使うので、以下では <InlineMath math="\partial\Omega" /> は区分的に滑らかであるとし、外向き単位法線を <InlineMath math="\nu" /> と書きます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (ディリクレ原理)">
                <p><InlineMath math="u \in \mathcal{A} \cap C^2(\bar{\Omega})" /> が <InlineMath math="\Omega" /> で調和であるとする。このとき、すべての <InlineMath math="v \in \mathcal{A}" /> について <InlineMath math="D[v] \ge D[u]" /> であり、等号は <InlineMath math="v = u" /> のときに限る。すなわち <InlineMath math="u" /> は <InlineMath math="\mathcal{A}" /> でのディリクレ積分の唯一の最小点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = v - u" /> とおくと <InlineMath math="w \in C^1(\bar{\Omega})" />、<InlineMath math="\partial\Omega" /> 上で <InlineMath math="w = 0" /> である。<InlineMath math="|\nabla(u + w)|^2" /> を展開すると</p>
                <BlockMath math="D[v] = D[u] + \int_\Omega\nabla u \cdot \nabla w\,dx + D[w]" />
                <p>である。<InlineMath math="\mathrm{div}(w\nabla u) = \nabla w \cdot \nabla u + w\Delta u" /> に発散定理を使うと</p>
                <BlockMath math="\int_\Omega\nabla u \cdot \nabla w\,dx = \int_{\partial\Omega}w\,\partial_\nu u\,dS - \int_\Omega w\Delta u\,dx" />
                <p>で、<InlineMath math="\partial\Omega" /> 上で <InlineMath math="w = 0" />、<InlineMath math="\Omega" /> で <InlineMath math="\Delta u = 0" /> なので右辺は 0 である。よって <InlineMath math="D[v] = D[u] + D[w] \ge D[u]" /> である。等号なら <InlineMath math="\int|\nabla w|^2 = 0" /> から <InlineMath math="\nabla w \equiv 0" /> で、<InlineMath math="\Omega" /> は連結なので <InlineMath math="w" /> は定数である。<InlineMath math="w" /> は <InlineMath math="\bar{\Omega}" /> で連続で境界で 0 なので <InlineMath math="w = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 8.1-3 の 2 つの許容関数で、ディリクレ原理を数値的に確かめます。
            </p>

            <ContentBox type="example" title="Example 8.2-2 (ディリクレ積分の比較)">
                <p>単位円板で <InlineMath math="g = x" /> とする。<InlineMath math="u = x" /> は調和で、<InlineMath math="|\nabla u|^2 = 1" /> から <InlineMath math="D[u] = \pi/2" /> である。<InlineMath math="v = x + (1 - x^2 - y^2)" /> では <InlineMath math="\nabla v = (1 - 2x, -2y)" /> で</p>
                <BlockMath math="|\nabla v|^2 = 1 - 4x + 4(x^2 + y^2)" />
                <p>である。<InlineMath math="\int x\,dx\,dy = 0" />、<InlineMath math="\int 4r^2 = 2\pi" /> なので <InlineMath math="D[v] = \frac{1}{2}(\pi + 2\pi) = \frac{3\pi}{2}" /> で、<InlineMath math="D[v] > D[u]" /> である。<InlineMath math="w = 1 - x^2 - y^2" /> について <InlineMath math="D[w] = \pi" /> なので、<InlineMath math="D[v] = D[u] + D[w]" /> も確かめられる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極小曲面方程式</h2>

            <p className="leading-relaxed">
                面積汎関数（Example 8.1-2）の E-L 方程式は、石けん膜のように面積を極小にする曲面を記述します。ラプラス方程式と異なり、これは非線形の方程式です。
            </p>

            <ContentBox type="example" title="Example 8.2-3 (極小曲面方程式)">
                <p><InlineMath math="n = 2" />、<InlineMath math="F = \sqrt{1 + |p|^2}" /> とし、<InlineMath math="W = \sqrt{1 + u_x^2 + u_y^2}" /> とおく。<InlineMath math="F_u = 0" />、<InlineMath math="F_{p_i} = p_i/F" /> なので、E-L 方程式は</p>
                <BlockMath math="\frac{\partial}{\partial x}\Big(\frac{u_x}{W}\Big) + \frac{\partial}{\partial y}\Big(\frac{u_y}{W}\Big) = 0" />
                <p>である。<InlineMath math="W_x = (u_xu_{xx} + u_yu_{xy})/W" /> などを使って展開し、<InlineMath math="W^3" /> を掛けると</p>
                <BlockMath math="\begin{aligned} &(1 + u_y^2)u_{xx} - 2u_xu_yu_{xy} \\ &+ (1 + u_x^2)u_{yy} = 0 \end{aligned}" />
                <p>を得る。これを<b>極小曲面方程式（minimal surface equation）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-4 (シェルクの曲面)">
                <p><InlineMath math="|x|, |y| < \pi/2" /> で <InlineMath math="u = \log(\cos y/\cos x)" /> とする。<InlineMath math="u_x = \tan x" />、<InlineMath math="u_y = -\tan y" />、<InlineMath math="u_{xx} = \sec^2x" />、<InlineMath math="u_{yy} = -\sec^2y" />、<InlineMath math="u_{xy} = 0" /> で、<InlineMath math="1 + \tan^2 = \sec^2" /> から</p>
                <BlockMath math="\sec^2y\sec^2x - \sec^2x\sec^2y = 0" />
                <p>となり、極小曲面方程式を満たす。これを<b>シェルクの曲面</b>という。正方形の境界に近づくと <InlineMath math="u \to \pm\infty" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                グラフで表される曲面に限らず、一般の曲面についても極小曲面を考えることができます。
            </p>

            <ContentBox type="remark" title="プラトー問題">
                <p>空間内の閉曲線を与えたとき、それを境界とする面積最小の曲面は存在するか、という問題を<b>プラトー問題</b>といいます。針金の枠を石けん水に浸すと膜が張ることを実験で調べたプラトーにちなんだ名前です。この問題は 1930 年ごろに、ダグラスとラドーによって独立に解決されました。ダグラスはこの業績により、1936 年に第 1 回のフィールズ賞を受賞しました。極小曲面の幾何学は、微分幾何で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「多変数オイラー＝ラグランジュ方程式」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §8.3 では「弱定式化の動機」を扱います。
            </p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多変数の基本補題と部分積分から、E-L 方程式 <InlineMath math="F_u - \sum\partial_{x_i}F_{p_i} = 0" /> が得られる。</li>
                    <li>ディリクレ積分からラプラス方程式が、<InlineMath math="\frac{1}{2}|\nabla u|^2 - fu" /> からポアソン方程式が得られる。</li>
                    <li>調和関数は、同じ境界値をもつ関数の中でディリクレ積分を最小にする（ディリクレ原理）。</li>
                    <li>面積汎関数の E-L 方程式は非線形の極小曲面方程式で、シェルクの曲面はその解である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
