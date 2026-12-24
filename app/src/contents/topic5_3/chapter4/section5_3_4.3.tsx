import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LyapunovSchmidt() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§4.1 のクランドール＝ラビノヴィッツの定理の証明では、方程式を 2 つに分けました。核に垂直な方向（無限次元）の方程式は、陰関数定理で解いて消去し、核の方向（1 次元）の方程式だけを残しました。この手順は、核が 1 次元でなくても、有限次元であれば使えます。無限次元の問題が、核の次元の分だけの有限個の方程式に帰着されるわけで、これが<b>リャプノフ＝シュミット還元</b>です。</p>

            <p className="leading-relaxed">この節では、還元を一般の形で定式化し、還元された方程式（分岐方程式）の係数を、もとの写像の微分で書き表します。それを使って、分岐の向きを決める公式を導き、前章の変分構造が還元で保たれることも確かめます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">還元の定式化</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (指数 0 のフレドホルム作用素)">
                <p><InlineMath math="X" />、<InlineMath math="Y" /> をバナッハ空間とする。<InlineMath math="L \in B(X, Y)" /> が<b>指数 0 のフレドホルム作用素</b>であるとは、核 <InlineMath math="N(L)" /> が有限次元で、値域 <InlineMath math="R(L)" /> が閉部分空間で、次が成り立つことをいう。</p>
                <BlockMath math="\dim N(L) = \operatorname{codim} R(L) < \infty" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (フレドホルム作用素の例)">
                <p><InlineMath math="K \in B(X)" /> がコンパクトなら、<InlineMath math="L = I - K" /> は指数 0 のフレドホルム作用素である（4-1 関数解析 の Theorem 9.5-3 と、4-1 関数解析 の Theorem 9.5-4（リース＝シャウダー）により、核は有限次元、値域は閉、<InlineMath math="\dim N(I - K) = \dim N(I - K^*) = \operatorname{codim} R(I - K)" /> である）。</p>
                <p>2 点境界値問題の作用素 <InlineMath math="L = d^2/dx^2 + k^2" />（<InlineMath math="X" /> は境界条件つきの <InlineMath math="C^2[0, \pi]" />、<InlineMath math="Y = C[0, \pi]" />）では、<InlineMath math="N(L) = \operatorname{span}\{\sin kx\}" /> で 1 次元、<InlineMath math="\displaystyle R(L) = \{h : \int_0^\pi h\sin kx\,dx = 0\}" /> で余次元 1 なので、指数 0 のフレドホルム作用素である。</p>
            </ContentBox>

            <p className="leading-relaxed">以下では、<InlineMath math="F" /> が <InlineMath math="C^k" /> 級の写像で、<InlineMath math="x_0" /> で <InlineMath math="F(x_0) = 0" /> とし、<InlineMath math="L = F'(x_0)" /> が指数 0 のフレドホルム作用素とします。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (リャプノフ＝シュミット還元)">
                <p><InlineMath math="X" />、<InlineMath math="Y" /> をバナッハ空間、<InlineMath math="U \subset X" /> を <InlineMath math="x_0" /> を含む開集合、<InlineMath math="F: U \to Y" /> を <InlineMath math="C^k" /> 級（<InlineMath math="k \ge 1" />）とし、<InlineMath math="F(x_0) = 0" />、<InlineMath math="L = F'(x_0)" /> は指数 0 のフレドホルム作用素で、<InlineMath math="n = \dim N(L)" /> とする。<InlineMath math="X = N(L) \oplus Z" />（<InlineMath math="Z" /> は閉部分空間）、<InlineMath math="Y = R(L) \oplus V" />（<InlineMath math="\dim V = n" />）と分解し、<InlineMath math="Q: Y \to R(L)" /> を <InlineMath math="V" /> に沿った射影とする。このとき、<InlineMath math="0 \in N(L)" /> の近傍 <InlineMath math="\mathcal{N}" /> と、<InlineMath math="C^k" /> 級の写像 <InlineMath math="w: \mathcal{N} \to Z" /> で、<InlineMath math="w(0) = 0" />、<InlineMath math="w'(0) = 0" /> を満たすものが存在して、<InlineMath math="x_0" /> の近傍で、<InlineMath math="x = x_0 + v + z" />（<InlineMath math="v \in N(L)" />、<InlineMath math="z \in Z" />）に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} F(x) = 0 &\iff z = w(v)\ \text{かつ}\ \Phi(v) = 0, \\ \Phi(v) &= (I - Q)F\bigl(x_0 + v + w(v)\bigr) \end{aligned}" />
                <p>ここで <InlineMath math="\Phi: \mathcal{N} \to V" /> は <InlineMath math="C^k" /> 級で、<InlineMath math="\Phi(0) = 0" />、<InlineMath math="\Phi'(0) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Psi(v, z) = QF(x_0 + v + z)" /> とおくと、<InlineMath math="\Psi: N(L) \times Z \to R(L)" /> は <InlineMath math="C^k" /> 級で、<InlineMath math="\Psi(0, 0) = QF(x_0) = 0" /> である。<InlineMath math="\partial_z\Psi(0, 0) = QL|_Z = L|_Z: Z \to R(L)" /> は、単射（<InlineMath math="N(L) \cap Z = \{0\}" />）かつ全射（<InlineMath math="L(X) = L(Z)" />）で、開写像定理（4-1 関数解析 の Theorem 4.4-1）により、有界な逆をもつ。陰関数定理（Theorem 1.3-3）により、近傍で <InlineMath math="\Psi(v, z) = 0 \iff z = w(v)" /> となる <InlineMath math="C^k" /> 級の <InlineMath math="w" /> がある。<InlineMath math="w(0) = 0" /> である。<InlineMath math="\Psi(v, w(v)) = 0" /> を <InlineMath math="v" /> で微分して <InlineMath math="v = 0" /> で評価すると、<InlineMath math="L(h + w'(0)h) = Lw'(0)h = 0" /> なので、<InlineMath math="w'(0)h \in N(L) \cap Z = \{0\}" />、すなわち <InlineMath math="w'(0) = 0" /> である。</p>
                <p><InlineMath math="F(x) = 0" /> は、<InlineMath math="QF(x) = 0" /> と <InlineMath math="(I - Q)F(x) = 0" /> の 2 つと同値で、前者は <InlineMath math="z = w(v)" /> と同値である。後者に代入したものが <InlineMath math="\Phi(v) = 0" /> である。<InlineMath math="\Phi(0) = (I - Q)F(x_0) = 0" /> で、<InlineMath math="\Phi'(0)h = (I - Q)L(h + w'(0)h) = 0" />（<InlineMath math="L" /> の値域は <InlineMath math="R(L) = \ker(I - Q)" />）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">還元の様子を、有限次元の例で見ます。</p>

            <ContentBox type="example" title="Example 4.3-2 (有限次元の還元)">
                <p><InlineMath math="X = Y = \mathbb{R}^2" />、<InlineMath math="F(x, y) = (x - y^2,\ xy - y^4)" /> とする。<InlineMath math="F(0, 0) = 0" />、<InlineMath math="L = F'(0, 0) = \begin{pmatrix}1 & 0\\0 & 0\end{pmatrix}" /> で、<InlineMath math="N(L) = \{(0, y)\}" />（<InlineMath math="n = 1" />）、<InlineMath math="R(L) = \{(x, 0)\}" /> である。<InlineMath math="Z = \{(x, 0)\}" />、<InlineMath math="V = \{(0, y)\}" />、<InlineMath math="Q(a, b) = (a, 0)" /> とする。</p>
                <p><InlineMath math="QF = 0" /> は <InlineMath math="x - y^2 = 0" /> で、<InlineMath math="x = w(y) = y^2" /> である（<InlineMath math="w(0) = 0" />、<InlineMath math="w'(0) = 0" />）。これを第 2 成分に代入すると、<InlineMath math="\Phi(y) = y^3 - y^4 = y^3(1 - y)" /> である。<InlineMath math="\Phi(0) = \Phi'(0) = 0" /> で、<InlineMath math="F = 0" /> の解は、<InlineMath math="y = 0" />（<InlineMath math="(x, y) = (0, 0)" />）と <InlineMath math="y = 1" />（<InlineMath math="(1, 1)" />）で、原点の近くでは原点だけである。実際、原点の近くの零点が孤立していることは、<InlineMath math="\Phi" /> の零点 <InlineMath math="y = 0" /> が孤立していることから、直ちにわかる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分岐方程式の展開</h2>

            <p className="leading-relaxed">パラメータ <InlineMath math="\lambda" /> を含み、自明解 <InlineMath math="F(\lambda, 0) = 0" /> をもつ場合に、還元された方程式を 3 次まで展開して、分岐の向きを決める公式を得ます。仮定は、Theorem 4.1-1 と同じ（<InlineMath math="n = 1" />）ですが、<InlineMath math="F" /> を <InlineMath math="C^3" /> 級とします。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (分岐方程式の展開)">
                <p><InlineMath math="F \in C^3(\mathbb{R} \times X, Y)" />、<InlineMath math="F(\lambda, 0) = 0" /> とし、Theorem 4.1-1 の 3 つの仮定が成り立つとする。<InlineMath math="x_0" />、<InlineMath math="Z" />、<InlineMath math="Q" />、<InlineMath math="\ell" />（<InlineMath math="\ker\ell = R(L)" />）を、そのときのものとし、<InlineMath math="F_{xx} = F_{xx}(\lambda_0, 0)" /> などと略記する。次の量を定める。</p>
                <BlockMath math="a = \ell(F_{\lambda x}x_0), \qquad w_2 = -\tfrac12(L|_Z)^{-1}QF_{xx}[x_0, x_0]" />
                <BlockMath math="\begin{aligned} b_2 &= \tfrac12\ell(F_{xx}[x_0, x_0]), \\ b_3 &= \ell(F_{xx}[x_0, w_2]) + \tfrac16\ell(F_{xxx}[x_0, x_0, x_0]) \end{aligned}" />
                <p>このとき、<InlineMath math="a \neq 0" /> で、Theorem 4.1-1 の分岐曲線 <InlineMath math="\lambda(s)" /> について、次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="b_2 \neq 0" /> ならば、<InlineMath math="\lambda(s) = \lambda_0 - \dfrac{b_2}{a}s + o(s)" /> である。</li>
                    <li><InlineMath math="b_2 = 0" /> ならば、<InlineMath math="\lambda(s) = \lambda_0 - \dfrac{b_3}{a}s^2 + o(s^2)" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.1-1 の証明の記号を使う。<InlineMath math="a = h_\lambda(\lambda_0, 0) = \ell(F_{\lambda x}x_0) \neq 0" /> は、そこで示した。<InlineMath math="F" /> が <InlineMath math="C^3" /> 級なので、<InlineMath math="w(\lambda, s)" /> は <InlineMath math="C^3" /> 級、<InlineMath math="g(\lambda, s) = \ell(F(\lambda, sx_0 + w))" /> も <InlineMath math="C^3" /> 級、<InlineMath math="h = g/s" /> は <InlineMath math="C^2" /> 級である。</p>
                <p><InlineMath math="w(\lambda_0, 0) = 0" />、<InlineMath math="w_s(\lambda_0, 0) = 0" /> なので、<InlineMath math="w(\lambda_0, s) = O(s^2)" /> である。<InlineMath math="QF(\lambda_0, sx_0 + w) = 0" /> を、<InlineMath math="F(\lambda_0, x) = Lx + \tfrac12F_{xx}[x, x] + o(\|x\|^2)" /> で展開すると、<InlineMath math="Lw + \tfrac12s^2QF_{xx}[x_0, x_0] = o(s^2)" /> で、<InlineMath math="w(\lambda_0, s) = s^2w_2 + o(s^2)" /> である。</p>
                <p><InlineMath math="h(\lambda_0, s)" /> を求める。<InlineMath math="g(\lambda_0, s) = \ell(F(\lambda_0, x))" />、<InlineMath math="x = sx_0 + s^2w_2 + o(s^2)" /> で、<InlineMath math="\ell(Lx) = 0" /> なので、</p>
                <BlockMath math="\begin{aligned} g(\lambda_0, s) &= \tfrac12s^2\ell(F_{xx}[x_0, x_0]) \\ &\quad + s^3\bigl(\ell(F_{xx}[x_0, w_2]) + \tfrac16\ell(F_{xxx}[x_0^3])\bigr) + o(s^3) \end{aligned}" />
                <p><InlineMath math="= b_2s^2 + b_3s^3 + o(s^3)" /> である。よって <InlineMath math="h(\lambda_0, s) = b_2s + b_3s^2 + o(s^2)" /> で、<InlineMath math="h_\lambda(\lambda_0, 0) = a" /> から、<InlineMath math="\tau = \lambda - \lambda_0" /> として、</p>
                <BlockMath math="h(\lambda, s) = a\tau + b_2s + b_3s^2 + O(\tau^2 + |\tau||s|) + o(s^2)" />
                <p>である。分岐曲線では <InlineMath math="h(\lambda(s), s) = 0" /> で、<InlineMath math="\tau(s) = \lambda(s) - \lambda_0 = O(s)" /> である。<InlineMath math="b_2 \neq 0" /> なら、<InlineMath math="a\tau = -b_2s + o(s)" /> から第 1 の式を得る。<InlineMath math="b_2 = 0" /> なら、<InlineMath math="a\tau = -b_3s^2 + O(\tau^2 + |\tau||s|) + o(s^2) = O(s^2)" /> から <InlineMath math="\tau = O(s^2)" /> がわかり、<InlineMath math="O(\tau^2 + |\tau||s|) = O(s^3)" /> で、<InlineMath math="\tau = -(b_3/a)s^2 + o(s^2)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式を、前の節の振り子の方程式に適用して、<InlineMath math="\lambda(s) = 1 + s^2/8" /> を再導出します。</p>

            <ContentBox type="example" title={<span>Example 4.3-3 (振り子の方程式: <InlineMath math="b_2 = 0" />)</span>}>
                <p><InlineMath math="F(\lambda, u) = u'' + \lambda\sin u" />、<InlineMath math="\lambda_0 = k^2" />、<InlineMath math="x_0 = \sin kx" />、<InlineMath math="\displaystyle \ell(h) = \tfrac2\pi\int_0^\pi h\sin kx\,dx" />（<InlineMath math="\ker\ell = R(L)" />、<InlineMath math="\ell(x_0) = 1" />）とする。<InlineMath math="F_{\lambda x}x_0 = \sin kx" /> で <InlineMath math="a = 1" />。<InlineMath math="F_{uu}(\lambda, 0) = -\lambda\sin 0 = 0" /> なので、<InlineMath math="b_2 = 0" />、<InlineMath math="w_2 = 0" />。<InlineMath math="F_{uuu}(\lambda, 0)[v, v, v] = -\lambda v^3" /> なので、</p>
                <BlockMath math="\begin{aligned} b_3 &= \tfrac16\ell\bigl(-k^2\sin^3kx\bigr) \\ &= -\tfrac{k^2}{6}\cdot\tfrac2\pi\int_0^\pi\sin^4kx\,dx \\ &= -\tfrac{k^2}{6}\cdot\tfrac2\pi\cdot\tfrac{3\pi}8 = -\tfrac{k^2}8 \end{aligned}" />
                <p>である。Theorem 4.3-2 により、<InlineMath math="\lambda(s) = k^2 + \tfrac{k^2}8s^2 + o(s^2)" /> で、<InlineMath math="k = 1" /> なら <InlineMath math="\lambda(s) = 1 + s^2/8 + o(s^2)" /> である。これは、§4.1 の Lindstedt の方法による計算と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">一方、<InlineMath math="F" /> が偶関数でない場合には、<InlineMath math="b_2 \neq 0" /> になり、枝が横向きに出ます。</p>

            <ContentBox type="example" title={<span>Example 4.3-4 (ロジスティック型: <InlineMath math="b_2 \neq 0" />)</span>}>
                <p><InlineMath math="F(\lambda, u) = u'' + \lambda(u - u^2)" />、<InlineMath math="k = 1" />、<InlineMath math="\lambda_0 = 1" /> とする。<InlineMath math="x_0 = \sin x" />、<InlineMath math="a = \ell(\sin x) = 1" />。<InlineMath math="F_{uu}[v, v] = -2\lambda v^2" /> なので、<InlineMath math="\displaystyle b_2 = \tfrac12\ell(-2\sin^2x) = -\tfrac2\pi\int_0^\pi\sin^3x\,dx = -\tfrac2\pi\cdot\tfrac43 = -\tfrac8{3\pi} \approx -0.8488" /> である。Theorem 4.3-2 により、<InlineMath math="\lambda(s) = 1 + \tfrac8{3\pi}s + o(s)" /> で、<InlineMath math="\lambda(s) \approx 1 + 0.8488\,s" /> である。</p>
                <p>数値で確かめる。<InlineMath math="u'(0) = a" /> を与えて、<InlineMath math="u(\pi) = 0" /> となる <InlineMath math="\lambda" /> を求め、<InlineMath math="\displaystyle s = \tfrac2\pi\int_0^\pi u\sin x\,dx" /> を計算した。<InlineMath math="u'(0) = 0.01" /> で <InlineMath math="\lambda = 1.008554" />、<InlineMath math="s = 0.009993" />、<InlineMath math="(\lambda - 1)/s = 0.856" /> である。<InlineMath math="u'(0) = 0.02" /> で <InlineMath math="\lambda = 1.017241" />、<InlineMath math="s = 0.019971" />、比は <InlineMath math="0.863" />、<InlineMath math="u'(0) = 0.05" /> で <InlineMath math="\lambda = 1.044133" />、<InlineMath math="s = 0.049817" />、比は <InlineMath math="0.886" /> である。<InlineMath math="s \to 0" /> で、比が <InlineMath math="0.8488" /> に近づく（誤差は <InlineMath math="s" /> に比例して増える）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変分構造の保存</h2>

            <p className="leading-relaxed"><InlineMath math="F" /> がある汎関数 <InlineMath math="I" /> の勾配 <InlineMath math="F = \nabla I" /> であれば、還元された方程式も、有限次元の汎関数の勾配になります。これにより、前章の臨界点理論を、有限次元の問題に対して使えます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (還元された汎関数)">
                <p><InlineMath math="H" /> を実ヒルベルト空間、<InlineMath math="U \subset H" /> を <InlineMath math="x_0" /> を含む開集合、<InlineMath math="I \in C^2(U, \mathbb{R})" /> とし、<InlineMath math="F = \nabla I" />、<InlineMath math="\nabla I(x_0) = 0" /> で、<InlineMath math="L = \nabla^2I(x_0)" /> が指数 0 のフレドホルム作用素であるとする。<InlineMath math="N = N(L)" />、<InlineMath math="Z = N^\perp" />、<InlineMath math="V = N" /> とし、<InlineMath math="Q" /> を <InlineMath math="R(L) = N^\perp" /> への直交射影とする。Theorem 4.3-1 の <InlineMath math="w" />、<InlineMath math="\Phi" /> に対して、<InlineMath math="I_{\mathrm{red}}(v) = I(x_0 + v + w(v))" />（<InlineMath math="v \in N" />）とおくと、<InlineMath math="I_{\mathrm{red}} \in C^2" /> で、</p>
                <BlockMath math="\nabla I_{\mathrm{red}}(v) = \Phi(v)" />
                <p>が成り立つ。特に、<InlineMath math="x_0" /> の近くの <InlineMath math="I" /> の臨界点は、<InlineMath math="I_{\mathrm{red}}" /> の臨界点と、<InlineMath math="x = x_0 + v + w(v)" /> により 1 対 1 に対応し、臨界値も一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L" /> は自己共役で、<InlineMath math="R(L) = N^\perp" /> である。<InlineMath math="h \in N" /> について、<InlineMath math="I_{\mathrm{red}}" /> の微分は、<InlineMath math="\langle\nabla I(x), h + w'(v)h\rangle" />（<InlineMath math="x = x_0 + v + w(v)" />）である。<InlineMath math="w" /> の定義から <InlineMath math="Q\nabla I(x) = 0" /> で、<InlineMath math="\nabla I(x) \in N" /> である。<InlineMath math="w'(v)h \in Z = N^\perp" /> なので、<InlineMath math="\langle\nabla I(x), w'(v)h\rangle = 0" /> で、<InlineMath math="\langle\nabla I(x), h\rangle" /> だけが残る。これは <InlineMath math="\langle\Phi(v), h\rangle" />（<InlineMath math="\Phi(v) = (I - Q)\nabla I(x) = \nabla I(x)" />、<InlineMath math="N" /> に属する）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を、最も簡単な有限次元の例で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-5 (還元された汎関数の例)">
                <p><InlineMath math="H = \mathbb{R}^2" />、<InlineMath math="I(x, y) = \tfrac12x^2 - xy^2 + \tfrac14y^4 = \tfrac12(x - y^2)^2 - \tfrac14y^4" /> とする。<InlineMath math="\nabla I = (x - y^2,\ -2xy + y^3)" /> で、<InlineMath math="\nabla I(0, 0) = 0" />、<InlineMath math="L = \nabla^2I(0, 0) = \begin{pmatrix}1 & 0\\0 & 0\end{pmatrix}" /> である。<InlineMath math="N = \{(0, y)\}" />、<InlineMath math="Z = N^\perp = \{(x, 0)\}" /> で、<InlineMath math="QF = 0" /> は <InlineMath math="x - y^2 = 0" /> なので、<InlineMath math="w(y) = y^2" /> である。</p>
                <p><InlineMath math="I_{\mathrm{red}}(y) = I(y^2, y) = \tfrac12y^4 - y^4 + \tfrac14y^4 = -\tfrac14y^4" /> で、<InlineMath math="I_{\mathrm{red}}'(y) = -y^3" /> である。一方、<InlineMath math="\Phi(y) = -2y^3 + y^3 = -y^3" /> で、Proposition 4.3-1 の <InlineMath math="\nabla I_{\mathrm{red}} = \Phi" /> と一致する。<InlineMath math="I_{\mathrm{red}}" /> は <InlineMath math="y = 0" /> で極大点なので、<InlineMath math="I" /> は原点で、鞍点（<InlineMath math="x" /> 方向では極小、<InlineMath math="y" /> 方向では極大）である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例から、還元された汎関数の使い道を整理します。</p>

            <ContentBox type="remark" title="重い核と対称性">
                <p>核の次元が 2 以上のとき（固有値が重複しているとき）は、分岐方程式 <InlineMath math="\Phi(v) = 0" /> は、<InlineMath math="n" /> 個の未知数と <InlineMath math="n" /> 個の方程式の連立系になります。Theorem 4.3-2 のような簡単な公式はなく、一般には、有限次元の写像度や、問題の対称性を使って分岐を調べます。対称性（たとえば、回転や、<InlineMath math="u \mapsto -u" />）があれば、<InlineMath math="\Phi" /> も同じ対称性をもつので、解の枝の個数を、軌道の個数として数えられます。</p>
                <p>Proposition 4.3-1 は、前章の臨界点理論との橋渡しになります。<InlineMath math="I" /> が偶関数なら、<InlineMath math="I_{\mathrm{red}}" /> も偶関数になるので、有限次元の空間での種数による個数の評価（Theorem 3.5-1）が、そのまま使えます。また、<InlineMath math="I_{\mathrm{red}}" /> が <InlineMath math="v = 0" /> で孤立した極小点・極大点になるかどうかは、<InlineMath math="I" /> が <InlineMath math="x_0" /> の近くで、局所的に最小点・最大点になるかどうかを決めます。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、リャプノフ＝シュミット還元が、分岐の局所理論の基礎であることがわかりました。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数 0 のフレドホルム作用素 <InlineMath math="L" /> は、<InlineMath math="\dim N(L) = \operatorname{codim} R(L) < \infty" /> である（Definition 4.3-1）。</li>
                    <li>リャプノフ＝シュミット還元（Theorem 4.3-1）: <InlineMath math="F(x_0) = 0" /> のとき、<InlineMath math="QF = 0" /> を陰関数定理で <InlineMath math="z = w(v)" /> と解き、核 <InlineMath math="N(L)" /> 上の有限個の方程式 <InlineMath math="\Phi(v) = (I - Q)F(x_0 + v + w(v)) = 0" /> に帰着する。<InlineMath math="\Phi(0) = 0" />、<InlineMath math="\Phi'(0) = 0" /> である。</li>
                    <li>核が 1 次元の分岐では、<InlineMath math="a = \ell(F_{\lambda x}x_0)" />、<InlineMath math="b_2 = \tfrac12\ell(F_{xx}[x_0^2])" />、<InlineMath math="b_3" /> から、分岐の向きが決まる（Theorem 4.3-2）。<InlineMath math="b_2 \neq 0" /> なら横向き（<InlineMath math="\lambda - \lambda_0 \approx -(b_2/a)s" />）、<InlineMath math="b_2 = 0" /> なら熊手型（<InlineMath math="\lambda - \lambda_0 \approx -(b_3/a)s^2" />）である。</li>
                    <li><InlineMath math="F = \nabla I" /> なら、<InlineMath math="\Phi = \nabla I_{\mathrm{red}}" /> で、還元された汎関数 <InlineMath math="I_{\mathrm{red}}" /> の臨界点が、<InlineMath math="I" /> の臨界点に対応する（Proposition 4.3-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
