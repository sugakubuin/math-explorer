import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ContractionAndImplicitFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">バナッハの不動点定理（4-1 関数解析 の Theorem 2.5-1）は、写像が縮小的であれば、不動点が一意に存在し、反復によって近似できることを保証します。シャウダーの定理と違い、一意性と近似法まで与えるのが長所です。この節では、この定理を、方程式の解がパラメータとともに動く様子を調べるために使います。</p>

            <p className="leading-relaxed">具体的には、まず、縮小写像がパラメータに連続に依存するとき、不動点も連続に動くことを示します。次に、これを使って、バナッハ空間の間の写像に対する逆写像定理と陰関数定理を証明します。有限次元の陰関数定理（2-2 微分積分学II の Theorem 8.2-1）は、多変数の連立方程式を扱いましたが、ここでは、関数を未知数とする方程式を扱います。この定理は、第 4 章の分岐理論で、解の枝の局所的な構造を調べる基本的な道具になります。最後に、ニュートン法の収束を、同じ枠組みで調べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フレシェ微分</h2>

            <p className="leading-relaxed">関数空間の上の写像を微分するために、まず、微分の定義を、バナッハ空間の間の写像に一般化します。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (フレシェ微分)">
                <p><InlineMath math="X" />、<InlineMath math="Y" /> をバナッハ空間、<InlineMath math="U \subset X" /> を開集合とする。写像 <InlineMath math="F: U \to Y" /> が、点 <InlineMath math="x \in U" /> で<b>フレシェ微分可能</b>であるとは、有界線形作用素 <InlineMath math="A \in B(X, Y)" />（<InlineMath math="B(X, Y)" /> は、<InlineMath math="X" /> から <InlineMath math="Y" /> への有界線形作用素全体）で、次を満たすものが存在することをいう。</p>
                <BlockMath math="\lim_{h \to 0}\frac{\|F(x + h) - F(x) - Ah\|_Y}{\|h\|_X} = 0" />
                <p>この <InlineMath math="A" /> は一意で、<b>フレシェ微分</b>といい、<InlineMath math="F'(x)" /> と書く。<InlineMath math="U" /> の各点でフレシェ微分可能で、<InlineMath math="x \mapsto F'(x)" /> が <InlineMath math="B(X, Y)" /> のノルムについて連続であるとき、<InlineMath math="F" /> は <b><InlineMath math="C^1" /> 級</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (ネミツキー作用素)">
                <p><InlineMath math="X = C[0, 1]" /> に最大値ノルムを入れ、<InlineMath math="F: X \to X" /> を <InlineMath math="F(u) = \sin u" />（各点で <InlineMath math="\sin" /> を取る）とする。<InlineMath math="F'(u)h = (\cos u)\,h" /> である。実際、各点で <InlineMath math="|\sin(u + h) - \sin u - (\cos u)h| \le h^2/2" /> なので、<InlineMath math="\|F(u + h) - F(u) - (\cos u)h\|_\infty \le \|h\|_\infty^2/2" /> で、<InlineMath math="\|h\|_\infty" /> で割ると <InlineMath math="0" /> に収束する。</p>
                <p>また、<InlineMath math="\|F'(u) - F'(v)\| \le \|\cos u - \cos v\|_\infty \le \|u - v\|_\infty" /> なので、<InlineMath math="F'" /> は連続で、<InlineMath math="F" /> は <InlineMath math="C^1" /> 級である。</p>
            </ContentBox>

            <p className="leading-relaxed">有限次元の平均値の定理に当たるのが、次の不等式です。バナッハ空間の値をとる写像では、等式の形では成り立たないので、不等式の形で使います。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (平均値の不等式)">
                <p><InlineMath math="F: U \to Y" /> を <InlineMath math="C^1" /> 級とし、線分 <InlineMath math="\{x + th : 0 \le t \le 1\}" /> が <InlineMath math="U" /> に含まれるとする。このとき、次が成り立つ。</p>
                <BlockMath math="\|F(x + h) - F(x)\| \le \sup_{0 \le t \le 1}\|F'(x + th)\|\ \|h\|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F(x + h) \ne F(x)" /> としてよい。ハーン＝バナッハの定理（4-1 関数解析 の Theorem 4.1-1）により、<InlineMath math="\|f\| = 1" />、<InlineMath math="f(F(x + h) - F(x)) = \|F(x + h) - F(x)\|" /> となる <InlineMath math="f \in Y^*" /> が存在する。実数値関数 <InlineMath math="\varphi(t) = f(F(x + th))" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="\varphi'(t) = f(F'(x + th)h)" /> である。平均値の定理により、ある <InlineMath math="\theta \in (0, 1)" /> で <InlineMath math="\varphi(1) - \varphi(0) = \varphi'(\theta)" /> となり、次を得る。</p>
                <BlockMath math="\|F(x + h) - F(x)\| = f(F'(x + \theta h)h) \le \|F'(x + \theta h)\|\,\|h\|" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータに依存する縮小写像</h2>

            <p className="leading-relaxed">縮小写像の不動点が、パラメータの連続関数になることを示します。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (不動点のパラメータ連続性)">
                <p><InlineMath math="C" /> をバナッハ空間の閉集合、<InlineMath math="\Lambda" /> を距離空間とし、<InlineMath math="T: C \times \Lambda \to C" /> が次の 2 つを満たすとする。</p>
                <p>(1) ある <InlineMath math="k < 1" /> について、すべての <InlineMath math="\lambda \in \Lambda" />、<InlineMath math="x, x' \in C" /> で <InlineMath math="\|T(x, \lambda) - T(x', \lambda)\| \le k\|x - x'\|" /> である。</p>
                <p>(2) 各 <InlineMath math="x \in C" /> で、<InlineMath math="\lambda \mapsto T(x, \lambda)" /> は連続である。</p>
                <p>このとき、各 <InlineMath math="\lambda" /> に対し、<InlineMath math="x(\lambda) = T(x(\lambda), \lambda)" /> を満たす <InlineMath math="x(\lambda) \in C" /> が一意に存在し、<InlineMath math="\lambda \mapsto x(\lambda)" /> は連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> は完備なので、バナッハの不動点定理により、<InlineMath math="x(\lambda)" /> は一意に存在する。<InlineMath math="\lambda, \mu \in \Lambda" /> に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\|x(\lambda) - x(\mu)\| &\le \|T(x(\lambda), \lambda) - T(x(\lambda), \mu)\| \\ &\quad + \|T(x(\lambda), \mu) - T(x(\mu), \mu)\| \\ &\le \|T(x(\lambda), \lambda) - T(x(\lambda), \mu)\| + k\|x(\lambda) - x(\mu)\|\end{aligned}" />
                <p>よって次を得る。<InlineMath math="x(\lambda)" /> を固定して <InlineMath math="\mu \to \lambda" /> とすると、右辺は (2) により <InlineMath math="0" /> に収束し、<InlineMath math="x" /> は <InlineMath math="\lambda" /> で連続である。</p>
                <BlockMath math="\|x(\lambda) - x(\mu)\| \le \frac{1}{1 - k}\|T(x(\lambda), \lambda) - T(x(\lambda), \mu)\|" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">縮小写像の不動点が、パラメータとともに連続に動く様子を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-2 (パラメータをもつ方程式)">
                <p><InlineMath math="\mathbb{R}" /> 上で、<InlineMath math="T(x, \lambda) = \tfrac{\lambda}{2}\cos x" /> を考える。<InlineMath math="|\partial_xT| \le |\lambda|/2" /> なので、<InlineMath math="|\lambda| \le 1" /> では <InlineMath math="k = 1/2" /> の縮小写像で、方程式 <InlineMath math="x = \tfrac{\lambda}{2}\cos x" /> の解 <InlineMath math="x(\lambda)" /> が一意に存在し、<InlineMath math="\lambda" /> について連続である。<InlineMath math="\lambda = 1" /> では、反復 <InlineMath math="x_0 = 0" />、<InlineMath math="x_{n+1} = \tfrac{1}{2}\cos x_n" /> が、<InlineMath math="0.5" />、<InlineMath math="0.4388" />、<InlineMath math="0.4528" />、<InlineMath math="0.4496" />、<InlineMath math="\dots" /> と進み、<InlineMath math="x(1) \approx 0.4502" /> に収束する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆写像定理と陰関数定理</h2>

            <p className="leading-relaxed">縮小写像の原理を使って、非線形写像を、微分で近似する線形写像の可逆性から調べます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (バナッハ空間の逆写像定理)">
                <p><InlineMath math="X" />、<InlineMath math="Y" /> をバナッハ空間、<InlineMath math="U \subset X" /> を開集合、<InlineMath math="F: U \to Y" /> を <InlineMath math="C^1" /> 級とし、<InlineMath math="x_0 \in U" /> で <InlineMath math="F'(x_0) \in B(X, Y)" /> が全単射であるとする。このとき、<InlineMath math="x_0" /> の開近傍 <InlineMath math="V" /> と、<InlineMath math="F(x_0)" /> の開近傍 <InlineMath math="W" /> が存在して、<InlineMath math="F: V \to W" /> は全単射で、逆写像 <InlineMath math="F^{-1}: W \to V" /> も <InlineMath math="C^1" /> 級である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F(x_0 + \cdot) - F(x_0)" /> に置き換えて、<InlineMath math="x_0 = 0" />、<InlineMath math="F(0) = 0" /> としてよい。<InlineMath math="A = F'(0)" /> とおく。<InlineMath math="A" /> は有界な全単射なので、開写像定理（4-1 関数解析 の Theorem 4.4-1）により <InlineMath math="A^{-1}" /> は有界である。<InlineMath math="A^{-1}F" /> に置き換えて、<InlineMath math="Y = X" />、<InlineMath math="F'(0) = I" /> としてよい。</p>
                <p><InlineMath math="G(x) = x - F(x)" /> とおくと、<InlineMath math="G'(0) = 0" /> で、<InlineMath math="G'" /> は連続なので、ある <InlineMath math="r > 0" /> で、閉球 <InlineMath math="\overline{B}_r \subset U" /> 上 <InlineMath math="\|G'(x)\| \le 1/2" /> である。Proposition 1.3-1 により、<InlineMath math="\overline{B}_r" /> で <InlineMath math="\|G(x) - G(x')\| \le \tfrac{1}{2}\|x - x'\|" /> となる。</p>
                <p><InlineMath math="\|y\| < r/2" /> に対し、<InlineMath math="T_y(x) = y + G(x)" /> とおく。<InlineMath math="x \in \overline{B}_r" /> なら <InlineMath math="\|T_y(x)\| \le \|y\| + \|G(x) - G(0)\| < r/2 + r/2 = r" /> で、<InlineMath math="T_y" /> は <InlineMath math="\overline{B}_r" /> から開球 <InlineMath math="B_r" /> への <InlineMath math="1/2" /> の縮小写像である。<InlineMath math="x = T_y(x)" /> と <InlineMath math="F(x) = y" /> は同値なので、バナッハの不動点定理により、<InlineMath math="F(x) = y" /> を満たす <InlineMath math="x = \psi(y) \in B_r" /> が一意に存在する。<InlineMath math="V = B_r \cap F^{-1}(B_{r/2})" />、<InlineMath math="W = B_{r/2}" /> とおけば、<InlineMath math="F: V \to W" /> は全単射で、<InlineMath math="\psi" /> がその逆写像である。<InlineMath math="V" /> は開集合である。</p>
                <p><InlineMath math="x = y + G(x)" />、<InlineMath math="x' = y' + G(x')" /> から、<InlineMath math="\|x - x'\| \le \|y - y'\| + \tfrac{1}{2}\|x - x'\|" /> で、<InlineMath math="\|\psi(y) - \psi(y')\| \le 2\|y - y'\|" /> となり、<InlineMath math="\psi" /> は連続である。また、<InlineMath math="x \in V" /> で <InlineMath math="\|F'(x) - I\| = \|G'(x)\| \le 1/2" /> なので、ノイマン級数（4-1 関数解析 の Theorem 3.2-2）により、<InlineMath math="F'(x)" /> は可逆で、<InlineMath math="\|F'(x)^{-1}\| \le 2" /> である。</p>
                <p><InlineMath math="y = F(x)" /> とし、<InlineMath math="y + k = F(x + h)" />、すなわち <InlineMath math="h = \psi(y + k) - \psi(y)" /> とする。<InlineMath math="\|h\| \le 2\|k\|" /> で、<InlineMath math="k = F'(x)h + o(\|h\|)" /> から、次を得る。</p>
                <BlockMath math="\|h - F'(x)^{-1}k\| \le 2\,\|F'(x)h - k\| = o(\|h\|) = o(\|k\|)" />
                <p>よって <InlineMath math="\psi" /> は <InlineMath math="y" /> で微分可能で、<InlineMath math="\psi'(y) = F'(\psi(y))^{-1}" /> である。<InlineMath math="\psi" />、<InlineMath math="F'" />、および逆元をとる操作は連続なので、<InlineMath math="\psi'" /> は連続で、<InlineMath math="\psi" /> は <InlineMath math="C^1" /> 級である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆写像定理を、具体的な方程式に適用して、証明の中の反復の動きを確かめます。</p>

            <ContentBox type="example" title="Example 1.3-3 (逆写像定理による方程式の解)">
                <p><InlineMath math="X = C[0, 1]" /> 上で、<InlineMath math="F(u) = u + 0.3\sin u" /> とおく。Example 1.3-1 から <InlineMath math="F'(0) = 1.3\,I" /> は可逆で、Theorem 1.3-2 により、定数関数 <InlineMath math="y = 0.1" /> のような小さい <InlineMath math="y" /> に対し、<InlineMath math="F(u) = y" /> の解が一意に存在する。証明の中の反復 <InlineMath math="u_{n+1} = y - 0.3\sin u_n" /> を、<InlineMath math="u_0 = 0" /> から始めると、<InlineMath math="0.1" />、<InlineMath math="0.0701" />、<InlineMath math="0.0790" />、<InlineMath math="0.0763" />、<InlineMath math="0.0771" />、<InlineMath math="\dots" /> となり、<InlineMath math="u \approx 0.0769" /> に収束する。縮小率は、<InlineMath math="0.3" /> 以下である。</p>
            </ContentBox>

            <p className="leading-relaxed">逆写像定理から、次の陰関数定理が得られます。第 4 章の分岐理論で使うのは、この形です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-3 (バナッハ空間の陰関数定理)">
                <p><InlineMath math="X" />、<InlineMath math="Y" />、<InlineMath math="Z" /> をバナッハ空間、<InlineMath math="U \subset X \times Y" /> を開集合、<InlineMath math="F: U \to Z" /> を <InlineMath math="C^1" /> 級とし、<InlineMath math="F(x_0, y_0) = 0" /> で、偏微分 <InlineMath math="\partial_yF(x_0, y_0) \in B(Y, Z)" /> が全単射であるとする。このとき、<InlineMath math="x_0" /> の開近傍 <InlineMath math="N" /> と <InlineMath math="y_0" /> の開近傍 <InlineMath math="M" />、および <InlineMath math="C^1" /> 級の写像 <InlineMath math="\varphi: N \to M" /> が存在して、<InlineMath math="(x, y) \in N \times M" /> について、<InlineMath math="F(x, y) = 0" /> と <InlineMath math="y = \varphi(x)" /> は同値で、次が成り立つ。</p>
                <BlockMath math="\varphi'(x) = -\bigl(\partial_yF(x, \varphi(x))\bigr)^{-1}\,\partial_xF(x, \varphi(x))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi(x, y) = (x, F(x, y))" /> は、<InlineMath math="U" /> から <InlineMath math="X \times Z" /> への <InlineMath math="C^1" /> 級の写像で、<InlineMath math="\Phi'(x_0, y_0)(\xi, \eta) = (\xi,\ \partial_xF\,\xi + \partial_yF\,\eta)" /> である。この線形写像は、逆 <InlineMath math="(\xi, \zeta) \mapsto (\xi,\ (\partial_yF)^{-1}(\zeta - \partial_xF\,\xi))" /> をもつので全単射である。Theorem 1.3-2 により、<InlineMath math="\Phi" /> は <InlineMath math="(x_0, y_0)" /> の近傍で <InlineMath math="C^1" /> 級の逆写像 <InlineMath math="\Psi" /> をもつ。<InlineMath math="\Psi(x, 0) = (x, \varphi(x))" /> と書くと、<InlineMath math="\varphi" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="\Phi" /> の単射性から、<InlineMath math="F(x, y) = 0" /> と <InlineMath math="y = \varphi(x)" /> は、近傍の中で同値である。</p>
                <p><InlineMath math="F(x, \varphi(x)) = 0" /> の両辺を <InlineMath math="x" /> で微分すると、<InlineMath math="\partial_xF + \partial_yF\,\varphi' = 0" /> で、<InlineMath math="\varphi'" /> の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、境界値問題の解が、パラメータとともに動く様子を、陰関数定理で調べます。</p>

            <ContentBox type="example" title="Example 1.3-4 (小さい非線形項をもつ境界値問題)">
                <p>Example 1.2-1 の積分作用素 <InlineMath math="T" /> を使って、<InlineMath math="F(\varepsilon, u) = u - \varepsilon T(u)" /> とおく。<InlineMath math="F: \mathbb{R} \times C[0, 1] \to C[0, 1]" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="F(0, 0) = 0" />、<InlineMath math="\partial_uF(0, 0) = I" /> は全単射である。Theorem 1.3-3 により、<InlineMath math="\varepsilon = 0" /> の近くで、<InlineMath math="u = \varepsilon T(u)" /> すなわち <InlineMath math="-u'' = \varepsilon\cos u" />、<InlineMath math="u(0) = u(1) = 0" /> の解 <InlineMath math="u(\varepsilon)" /> が、一意に、<InlineMath math="C^1" /> 級に存在する。</p>
                <p>導関数は、<InlineMath math="u'(0) = -\partial_\varepsilon F(0, 0) = T(0)" /> から、<InlineMath math="\displaystyle u'(0)(x) = \int_0^1G(x, y)\,dy = x(1 - x)/2" /> である。これは、方程式を <InlineMath math="\varepsilon" /> の 1 次まで展開した、<InlineMath math="-u'' = \varepsilon" /> の解 <InlineMath math="\varepsilon x(1 - x)/2" /> と一致する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ニュートン法の収束</h2>

            <p className="leading-relaxed">最後に、方程式 <InlineMath math="F(x) = 0" /> を解く代表的な反復法であるニュートン法を、バナッハ空間で扱います。解の近くから出発すれば、誤差が 2 乗ずつ小さくなります。</p>

            <ContentBox type="theorem" title="Theorem 1.3-4 (ニュートン法の二次収束)">
                <p><InlineMath math="F: U \to Y" /> を <InlineMath math="C^1" /> 級とし、<InlineMath math="F'" /> が <InlineMath math="L" /> でリプシッツ連続、すなわち <InlineMath math="\|F'(x) - F'(x')\| \le L\|x - x'\|" /> であるとする。<InlineMath math="F(x^*) = 0" /> で、<InlineMath math="F'(x^*)" /> が全単射、<InlineMath math="\|F'(x^*)^{-1}\| \le \beta" /> とする。<InlineMath math="\overline{B}_\delta(x^*) \subset U" /> を満たす <InlineMath math="\delta \le 1/(4\beta L)" /> を取る。このとき、<InlineMath math="\|x_0 - x^*\| < \delta" /> ならば、ニュートン法の反復</p>
                <BlockMath math="x_{n+1} = x_n - F'(x_n)^{-1}F(x_n)" />
                <p>は、すべて定義でき、<InlineMath math="x^*" /> に収束し、次が成り立つ。</p>
                <BlockMath math="\|x_{n+1} - x^*\| \le 2\beta L\,\|x_n - x^*\|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|x - x^*\| \le \delta" /> とする。<InlineMath math="\|F'(x^*)^{-1}(F'(x) - F'(x^*))\| \le \beta L\delta \le 1/4" /> なので、ノイマン級数により <InlineMath math="F'(x)" /> は可逆で、<InlineMath math="\|F'(x)^{-1}\| \le \beta/(1 - 1/4) \le 2\beta" /> である。<InlineMath math="x^+ = x - F'(x)^{-1}F(x)" /> とおくと、<InlineMath math="F(x^*) = 0" /> から次の式を得る。</p>
                <BlockMath math="x^+ - x^* = F'(x)^{-1}\bigl(F'(x)(x - x^*) - F(x) + F(x^*)\bigr)" />
                <p><InlineMath math="\phi(z) = F(z) - F'(x)z" /> とおくと、<InlineMath math="\phi'(z) = F'(z) - F'(x)" /> で、<InlineMath math="\|\phi'(z)\| \le L\|z - x\|" /> である。Proposition 1.3-1 により、<InlineMath math="\|\phi(x^*) - \phi(x)\| \le L\|x - x^*\|\,\|x - x^*\|" /> で、括弧の中のノルムは <InlineMath math="L\|x - x^*\|^2" /> 以下である。よって <InlineMath math="\|x^+ - x^*\| \le 2\beta L\|x - x^*\|^2" /> を得る。</p>
                <p><InlineMath math="\|x - x^*\| < \delta \le 1/(4\beta L)" /> なら、<InlineMath math="2\beta L\|x - x^*\| \le 1/2" /> なので、<InlineMath math="\|x^+ - x^*\| \le \tfrac{1}{2}\|x - x^*\| < \delta" /> である。したがって、反復は <InlineMath math="\overline{B}_\delta(x^*)" /> に留まり、誤差は 2 つに 1 回ずつ小さくなって <InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、二次収束の速さを、最も簡単な例で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-5 (平方根の計算)">
                <p><InlineMath math="F(x) = x^2 - 2" /> とする。ニュートン法は <InlineMath math="x_{n+1} = (x_n + 2/x_n)/2" /> で、<InlineMath math="x_0 = 1.5" /> から、<InlineMath math="1.416667" />、<InlineMath math="1.414216" />、<InlineMath math="1.414214" /> と進む。誤差は <InlineMath math="8.6 \times 10^{-2}" />、<InlineMath math="2.5 \times 10^{-3}" />、<InlineMath math="2.1 \times 10^{-6}" />、約 <InlineMath math="10^{-12}" /> で、桁数がほぼ倍になる。実際、<InlineMath math="e_1/e_0^2 \approx 0.333" /> は、漸近的な定数 <InlineMath math="F''(x^*)/(2F'(x^*)) = 1/(2\sqrt{2}) \approx 0.354" /> に近い。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの定理の使い分けを、整理しておきます。</p>

            <ContentBox type="remark" title="反復法と存在定理">
                <p>逆写像定理や陰関数定理は、方程式の解が、パラメータにどう依存するかを教えます。シャウダーの定理が解の存在だけを与えるのに対し、縮小写像による定理は、解の一意性と、反復による近似も与えます。ニュートン法は、写像が大域的に縮小的でなくても、解の近くで二次収束する点が強みで、非線形の偏微分方程式の数値解法の基礎になっています。</p>
                <p>カントロヴィッチ（Kantorovich）の定理は、初期点 <InlineMath math="x_0" /> の近くの条件だけから、解の存在と収束を同時に保証する、より精密な結果です。また、ニュートン法の各反復で、線形作用素 <InlineMath math="F'(x_n)" /> の逆を求める必要があるため、実際の計算では、偏微分方程式の線形化問題を解くことになります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、バナッハの不動点定理から、陰関数定理を導き、ニュートン法の収束まで調べました。次の節では、不動点定理を、集合値写像に拡張し、ゲーム理論の均衡の存在を示します。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>バナッハ空間の写像の微分は、フレシェ微分で定め、平均値の不等式が成り立つ（Definition 1.3-1、Proposition 1.3-1）。</li>
                    <li>縮小写像の不動点は、パラメータに連続に依存する（Theorem 1.3-1）。</li>
                    <li>逆写像定理と陰関数定理は、バナッハ空間でも成り立つ（Theorem 1.3-2、1.3-3）。</li>
                    <li>ニュートン法は、解の近くで二次収束する（Theorem 1.3-4）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
