import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigPendulum } from '../figures/Figures';

export default function CrandallRabinowitz() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の章では、汎関数の臨界点を、変分的な方法で見つけました。この章では、パラメータ <InlineMath math="\lambda" /> を含む方程式 <InlineMath math="F(\lambda, x) = 0" /> の解が、<InlineMath math="\lambda" /> とともにどのように変化するかを調べます。典型的な場面は、細い柱を上から押す荷重 <InlineMath math="\lambda" /> を増やしていくときです。荷重が小さいうちは、柱はまっすぐで、まっすぐな状態（自明解）だけが解です。荷重がある値を超えると、柱が曲がった状態（非自明解）が現れます。これが<b>分岐</b>です。</p>

            <p className="leading-relaxed">この節では、まず、どの <InlineMath math="\lambda" /> で分岐が起こりうるかの必要条件を、陰関数定理から導きます。次に、その条件が「単純な」固有値で十分条件になるというクランドール＝ラビノヴィッツの定理を証明します。証明は、前章で見たコンパクトでない場面と違って、陰関数定理（Theorem 1.3-3）を 2 回使うだけで完結します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分岐点</h2>

            <p className="leading-relaxed"><InlineMath math="X" />、<InlineMath math="Y" /> をバナッハ空間、<InlineMath math="F: \mathbb{R} \times X \to Y" /> を <InlineMath math="C^1" /> 級で、すべての <InlineMath math="\lambda" /> について <InlineMath math="F(\lambda, 0) = 0" />（<InlineMath math="x = 0" /> が自明解）であるとします。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (分岐点)">
                <p><InlineMath math="(\lambda_0, 0) \in \mathbb{R} \times X" /> が <InlineMath math="F" /> の<b>分岐点</b>であるとは、<InlineMath math="(\lambda_0, 0)" /> のどんな近傍にも、<InlineMath math="F(\lambda, x) = 0" /> かつ <InlineMath math="x \neq 0" /> を満たす <InlineMath math="(\lambda, x)" /> があることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (熊手型分岐)">
                <p><InlineMath math="X = Y = \mathbb{R}" />、<InlineMath math="F(\lambda, x) = x(\lambda - x^2)" /> とする。<InlineMath math="F(\lambda, 0) = 0" /> である。<InlineMath math="\lambda \le 0" /> では、<InlineMath math="F(\lambda, x) = 0" /> の解は <InlineMath math="x = 0" /> だけである。<InlineMath math="\lambda > 0" /> では、<InlineMath math="x = 0" /> のほかに <InlineMath math="x = \pm\sqrt{\lambda}" /> がある。<InlineMath math="\lambda \to 0^+" /> のとき <InlineMath math="(\lambda, \pm\sqrt{\lambda}) \to (0, 0)" /> なので、<InlineMath math="(0, 0)" /> は分岐点である。解の集合は、横向きの放物線 <InlineMath math="\lambda = x^2" /> と直線 <InlineMath math="x = 0" /> で、熊手の形をしている。</p>
                <p>一方、<InlineMath math="F(\lambda, x) = x(1 + \lambda - x^2)" /> なら、<InlineMath math="(0, 0)" /> の近くでは <InlineMath math="1 + \lambda - x^2 > 0" /> なので、解は <InlineMath math="x = 0" /> だけで、<InlineMath math="(0, 0)" /> は分岐点でない。</p>
            </ContentBox>

            <p className="leading-relaxed">例の 2 つの違いは、<InlineMath math="F_x(\lambda_0, 0)" /> に現れます。前者では <InlineMath math="F_x(\lambda, x) = \lambda - 3x^2" /> より <InlineMath math="F_x(0, 0) = 0" />、後者では <InlineMath math="F_x(0, 0) = 1 \neq 0" /> です。これが、一般の必要条件です。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (分岐の必要条件)">
                <p><InlineMath math="F \in C^1(\mathbb{R} \times X, Y)" /> で、<InlineMath math="F(\lambda, 0) = 0" /> とする。<InlineMath math="(\lambda_0, 0)" /> が分岐点ならば、<InlineMath math="F_x(\lambda_0, 0) \in B(X, Y)" /> は全単射でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F_x(\lambda_0, 0)" /> が全単射だとする。陰関数定理（Theorem 1.3-3）を、パラメータ <InlineMath math="\lambda" />、未知数 <InlineMath math="x" /> として適用すると、<InlineMath math="(\lambda_0, 0)" /> の近傍で、<InlineMath math="F(\lambda, x) = 0" /> の解は、<InlineMath math="C^1" /> 級の関数 <InlineMath math="x = \varphi(\lambda)" /> に限られる。<InlineMath math="F(\lambda, 0) = 0" /> なので、<InlineMath math="\varphi(\lambda) = 0" /> で、近傍に非自明解はない。これは分岐点であることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題を、2 点境界値問題に適用して、候補を絞ります。</p>

            <ContentBox type="example" title="Example 4.1-2 (固有値問題の分岐の候補)">
                <p><InlineMath math="X = \{u \in C^2[0, \pi] : u(0) = u(\pi) = 0\}" />、<InlineMath math="Y = C[0, \pi]" />、<InlineMath math="F(\lambda, u) = u'' + \lambda u" /> とする。<InlineMath math="F_u(\lambda, 0) = d^2/dx^2 + \lambda" /> である。<InlineMath math="\lambda \neq k^2" />（<InlineMath math="k = 1, 2, \ldots" />）なら、<InlineMath math="v'' + \lambda v = h" />、<InlineMath math="v(0) = v(\pi) = 0" /> は、任意の <InlineMath math="h \in Y" /> に対して、定数変化法により一意の解 <InlineMath math="v \in X" /> をもつ。逆写像は有界（グリーン関数による）なので、<InlineMath math="F_u(\lambda, 0)" /> は全単射である。よって、分岐点は <InlineMath math="(k^2, 0)" />（<InlineMath math="k = 1, 2, \ldots" />）に限られる。</p>
                <p><InlineMath math="\lambda = k^2" /> では、<InlineMath math="F_u(k^2, 0)" /> の核は <InlineMath math="\operatorname{span}\{\sin kx\}" /> で、全単射でない。実際に分岐が起こるかどうかは、次の定理で決まる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クランドール＝ラビノヴィッツの定理</h2>

            <p className="leading-relaxed">必要条件 <InlineMath math="F_x(\lambda_0, 0)" /> が全単射でない、が十分条件になるための、追加の条件を述べます。核が 1 次元で、<InlineMath math="\lambda" /> を動かしたときの、固有値の動きが非自明であることが条件です。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (クランドール＝ラビノヴィッツの分岐定理)">
                <p><InlineMath math="X" />、<InlineMath math="Y" /> をバナッハ空間とし、<InlineMath math="F \in C^2(\mathbb{R} \times X, Y)" /> が、すべての <InlineMath math="\lambda" /> について <InlineMath math="F(\lambda, 0) = 0" /> を満たすとする。<InlineMath math="L = F_x(\lambda_0, 0)" /> とおき、次の 3 つを仮定する。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\dim N(L) = 1" /> で、<InlineMath math="N(L) = \operatorname{span}\{x_0\}" /> である。</li>
                    <li>値域 <InlineMath math="R(L)" /> は閉部分空間で、<InlineMath math="\operatorname{codim} R(L) = 1" /> である。</li>
                    <li><InlineMath math="F_{\lambda x}(\lambda_0, 0)x_0 \notin R(L)" /> である。</li>
                </ul>
                <p>このとき、<InlineMath math="X = \operatorname{span}\{x_0\} \oplus Z" /> と分解すると、<InlineMath math="\varepsilon > 0" /> と、<InlineMath math="C^1" /> 級の写像 <InlineMath math="\lambda: (-\varepsilon, \varepsilon) \to \mathbb{R}" />、<InlineMath math="r: (-\varepsilon, \varepsilon) \to Z" /> が存在して、<InlineMath math="\lambda(0) = \lambda_0" />、<InlineMath math="r(0) = 0" />、<InlineMath math="r'(0) = 0" /> で、</p>
                <BlockMath math="F\bigl(\lambda(s),\ sx_0 + r(s)\bigr) = 0" />
                <p>が成り立つ。さらに、<InlineMath math="(\lambda_0, 0)" /> の近傍 <InlineMath math="U" /> があって、<InlineMath math="U" /> に含まれる <InlineMath math="F" /> の零点は、自明解 <InlineMath math="\{(\lambda, 0)\}" /> と、曲線 <InlineMath math="\{(\lambda(s), sx_0 + r(s))\}" /> のどちらかに属する。特に、<InlineMath math="(\lambda_0, 0)" /> は分岐点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R(L)" /> は閉で余次元 1 なので、<InlineMath math="Y = R(L) \oplus \operatorname{span}\{y_1\}" /> と書け、射影 <InlineMath math="Q: Y \to R(L)" /> と、<InlineMath math="\ker\ell = R(L)" /> となる連続な 1 次汎関数 <InlineMath math="\ell: Y \to \mathbb{R}" /> により、<InlineMath math="y = Qy + \ell(y)y_1" /> である。<InlineMath math="N(L)" /> は有限次元なので、閉部分空間 <InlineMath math="Z" /> で <InlineMath math="X = \operatorname{span}\{x_0\} \oplus Z" /> となるものがある。<InlineMath math="x \in X" /> を <InlineMath math="x = sx_0 + w" />（<InlineMath math="s \in \mathbb{R}" />、<InlineMath math="w \in Z" />）と書く。</p>
                <p><b>(1) <InlineMath math="Z" /> 方向の方程式。</b><InlineMath math="\Phi(\lambda, s, w) = QF(\lambda, sx_0 + w)" /> とおくと、<InlineMath math="\Phi: \mathbb{R} \times \mathbb{R} \times Z \to R(L)" /> は <InlineMath math="C^2" /> 級で、<InlineMath math="\Phi(\lambda_0, 0, 0) = 0" /> である。<InlineMath math="\partial_w\Phi(\lambda_0, 0, 0) = L|_Z: Z \to R(L)" /> は、単射（<InlineMath math="N(L) \cap Z = \{0\}" />）かつ全射（<InlineMath math="L(X) = L(Z)" />、<InlineMath math="Lx_0 = 0" /> のため）で、開写像定理（4-1 関数解析 の Theorem 4.4-1）により、有界な逆をもつ。陰関数定理により、<InlineMath math="(\lambda_0, 0)" /> の近傍で、<InlineMath math="\Phi(\lambda, s, w) = 0" /> の解は、<InlineMath math="C^2" /> 級の関数 <InlineMath math="w = w(\lambda, s)" /> に限られる。<InlineMath math="\Phi(\lambda, 0, 0) = QF(\lambda, 0) = 0" /> なので、一意性から <InlineMath math="w(\lambda, 0) = 0" /> である。<InlineMath math="\Phi(\lambda, s, w(\lambda, s)) = 0" /> を <InlineMath math="s" /> で微分して <InlineMath math="(\lambda_0, 0)" /> で評価すると、<InlineMath math="QL(x_0 + w_s) = Lw_s = 0" /> なので、<InlineMath math="w_s(\lambda_0, 0) \in N(L) \cap Z = \{0\}" /> である。</p>
                <p><b>(2) 1 次元の方程式。</b><InlineMath math="F(\lambda, sx_0 + w(\lambda, s))" /> の <InlineMath math="y_1" /> 成分を <InlineMath math="g(\lambda, s) = \ell(F(\lambda, sx_0 + w(\lambda, s)))" /> とおく。近傍で <InlineMath math="F(\lambda, sx_0 + w) = 0" /> となるのは、<InlineMath math="w = w(\lambda, s)" /> かつ <InlineMath math="g(\lambda, s) = 0" /> のときである。<InlineMath math="g(\lambda, 0) = \ell(F(\lambda, 0)) = 0" /> なので、<InlineMath math="g(\lambda, s) = s\,h(\lambda, s)" />、<InlineMath math="\displaystyle h(\lambda, s) = \int_0^1 g_s(\lambda, ts)\,dt" /> と書ける。<InlineMath math="h" /> は <InlineMath math="C^1" /> 級である。</p>
                <p><InlineMath math="h(\lambda_0, 0) = g_s(\lambda_0, 0) = \ell(L(x_0 + w_s(\lambda_0, 0))) = \ell(Lx_0) = 0" /> である。<InlineMath math="g_s(\lambda, 0) = \ell\bigl(F_x(\lambda, 0)[x_0 + w_s(\lambda, 0)]\bigr)" /> を <InlineMath math="\lambda" /> で微分して <InlineMath math="\lambda_0" /> で評価すると、</p>
                <BlockMath math="\begin{aligned} h_\lambda(\lambda_0, 0) &= \ell\bigl(F_{\lambda x}(\lambda_0, 0)x_0\bigr) + \ell\bigl(L\,w_{s\lambda}(\lambda_0, 0)\bigr) \\ &= \ell\bigl(F_{\lambda x}(\lambda_0, 0)x_0\bigr) \end{aligned}" />
                <p>である（第 2 項は <InlineMath math="L(\cdot) \in R(L) = \ker\ell" /> で 0）。仮定 <InlineMath math="F_{\lambda x}(\lambda_0, 0)x_0 \notin R(L) = \ker\ell" /> から、<InlineMath math="h_\lambda(\lambda_0, 0) \neq 0" /> である。</p>
                <p><b>(3) 結論。</b>陰関数定理を <InlineMath math="h(\lambda, s) = 0" /> に適用すると、<InlineMath math="(\lambda_0, 0)" /> の近傍で、解は <InlineMath math="C^1" /> 級の関数 <InlineMath math="\lambda = \lambda(s)" />（<InlineMath math="\lambda(0) = \lambda_0" />）に限られる。<InlineMath math="r(s) = w(\lambda(s), s)" /> とおくと、<InlineMath math="r(0) = w(\lambda_0, 0) = 0" /> で、<InlineMath math="r'(0) = w_\lambda\lambda'(0) + w_s(\lambda_0, 0) = 0" />（<InlineMath math="w(\lambda, 0) = 0" /> より <InlineMath math="w_\lambda(\lambda_0, 0) = 0" />）である。零点は、<InlineMath math="s = 0" />（このとき <InlineMath math="w = 0" />、<InlineMath math="x = 0" />）か <InlineMath math="h = 0" />（<InlineMath math="\lambda = \lambda(s)" />）のどちらかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、振り子の方程式に適用して、実際の曲線を数値で確かめます。</p>

            <ContentBox type="example" title="Example 4.1-3 (振り子の方程式の分岐)">
                <p><InlineMath math="X" />、<InlineMath math="Y" /> を Example 4.1-2 のものとし、<InlineMath math="F(\lambda, u) = u'' + \lambda\sin u" /> とする。<InlineMath math="F" /> は <InlineMath math="C^\infty" /> 級で、<InlineMath math="F(\lambda, 0) = 0" /> である。<InlineMath math="F_u(\lambda, 0) = d^2/dx^2 + \lambda" /> は Example 4.1-2 と同じなので、<InlineMath math="\lambda_0 = k^2" /> で、<InlineMath math="N(L) = \operatorname{span}\{x_0\}" />、<InlineMath math="x_0 = \sin kx" /> である。値域は、<InlineMath math="h \in Y" /> で <InlineMath math="\displaystyle \int_0^\pi h(x)\sin kx\,dx = 0" /> を満たすもの全体で、余次元 1 の閉部分空間である（定数変化法で <InlineMath math="v(\pi) = 0" /> の条件が、この直交条件と同値になる）。</p>
                <p><InlineMath math="F_{\lambda u}(\lambda, 0)v = v" /> なので、<InlineMath math="F_{\lambda u}(k^2, 0)x_0 = \sin kx" /> で、<InlineMath math="\displaystyle \int_0^\pi\sin^2kx\,dx = \pi/2 \neq 0" /> だから、<InlineMath math="\sin kx \notin R(L)" /> である。定理の 3 つの仮定が成り立ち、<InlineMath math="(k^2, 0)" /> から非自明解の枝が出る。<InlineMath math="k = 1" /> で、<InlineMath math="u \approx s\sin x" /> の枝について、<InlineMath math="u \mapsto -u" /> の対称性から <InlineMath math="\lambda(s)" /> は偶関数で、<InlineMath math="\sin u \approx u - u^3/6" /> を代入して <InlineMath math="\sin x" /> 方向に射影すると、<InlineMath math="(\lambda - 1)\tfrac\pi2 s = \tfrac16 s^3\cdot\tfrac{3\pi}8" />、すなわち <InlineMath math="\lambda(s) = 1 + s^2/8 + O(s^4)" /> である。</p>
                <p>厳密な値は、振り子の解析解から得られる。最大振幅を <InlineMath math="\theta_0" /> とすると、<InlineMath math="(0, \pi)" /> で 1 つの山をもつ解は、<InlineMath math="\sqrt\lambda = 2K(\sin(\theta_0/2))/\pi" />（<InlineMath math="\displaystyle K(\kappa) = \int_0^{\pi/2}(1 - \kappa^2\sin^2\varphi)^{-1/2}d\varphi" />）を満たす。<InlineMath math="\theta_0 = 0.5" /> で <InlineMath math="\lambda = 1.03196" />（近似 <InlineMath math="1 + 0.25/8 = 1.03125" />）、<InlineMath math="\theta_0 = 1" /> で <InlineMath math="\lambda = 1.13707" />（近似 <InlineMath math="1.125" />）、<InlineMath math="\theta_0 = 2" /> で <InlineMath math="\lambda = 1.76599" />（近似 <InlineMath math="1.5" />）である。<InlineMath math="\theta_0 = 1" /> のとき、<InlineMath math="u'(0) = \sqrt{2\lambda(1 - \cos 1)} \approx 1.0225" /> から初期値問題を数値積分すると、<InlineMath math="u(\pi) \approx 0" />、<InlineMath math="u(\pi/2) \approx 1.0000" /> となり、確かに解である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>振り子の方程式の分岐図（Example 4.1-3。横軸は <InlineMath math="\lambda" />、縦軸は最大振幅 <InlineMath math="\theta_0" />。<InlineMath math="\lambda = 1" />（<InlineMath math="k = 1" />）と <InlineMath math="\lambda = 4" />（<InlineMath math="k = 2" />）から枝が分岐する。橙の点は <InlineMath math="\theta_0 = 0.5,\ 1,\ 2" /> での <InlineMath math="\lambda = 1.032,\ 1.137,\ 1.766" />）</>}>
                <FigPendulum />
            </Figure>

            <p className="leading-relaxed">この例から読み取れる条件の役割と、分岐の向きを整理します。</p>

            <ContentBox type="remark" title="条件の役割と分岐の向き">
                <p>3 つの仮定は、それぞれ必要です。<InlineMath math="\dim N(L) \ge 2" /> のとき（固有値が重複しているとき）は、分岐が起こるとは限りません。1 次元でも、<InlineMath math="F_{\lambda x}(\lambda_0, 0)x_0 \in R(L)" /> のとき（固有値が <InlineMath math="\lambda" /> について動かないとき）は、たとえば <InlineMath math="X = Y = \mathbb{R}" />、<InlineMath math="F(\lambda, x) = (\lambda^2 + x^2)x" /> では、<InlineMath math="F_x(0, 0) = 0" /> で核は 1 次元、値域は <InlineMath math="\{0\}" /> で余次元 1 ですが、<InlineMath math="F_{\lambda x}(0, 0) = 0" /> で、<InlineMath math="(0, 0)" /> 以外では <InlineMath math="\lambda^2 + x^2 > 0" /> なので、零点は <InlineMath math="x = 0" /> だけで、分岐は起こりません。重複する固有値の場合は、回転数や写像度で分岐を示す必要があり、§4.2 で扱います。</p>
                <p>曲線 <InlineMath math="\lambda(s)" /> の形は、分岐の向きを決めます。Example 4.1-3 では、<InlineMath math="\lambda(s) = 1 + s^2/8 + \cdots" /> で、<InlineMath math="\lambda > \lambda_0" /> の側に枝が出るので、<b>超臨界</b>（ちょうりんかい）な分岐とよばれます。逆向き（<InlineMath math="\lambda < \lambda_0" /> に出る）なら、<b>亜臨界</b>（ありんかい）です。枝の安定性との関係は、非線形発展方程式の研究で重要になります。</p>
                <p>この定理の証明では、<InlineMath math="X" /> を、核の方向と補空間 <InlineMath math="Z" /> に分け、<InlineMath math="Z" /> 方向の方程式を陰関数定理で解いて、核の方向（1 次元）の方程式だけを残しました。この手順は、<b>リャプノフ＝シュミット還元</b>とよばれ、§4.3 で一般の形で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、単純な固有値からの分岐が、陰関数定理だけで示せました。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分岐点は、<InlineMath math="F(\lambda, x) = 0" /> の非自明解が、自明解 <InlineMath math="(\lambda_0, 0)" /> に近づくところである（Definition 4.1-1）。</li>
                    <li>分岐点では、<InlineMath math="F_x(\lambda_0, 0)" /> が全単射でない（Proposition 4.1-1）。<InlineMath math="F(\lambda, u) = u'' + \lambda u" /> では、<InlineMath math="\lambda = k^2" /> だけが候補になる（Example 4.1-2）。</li>
                    <li>クランドール＝ラビノヴィッツの定理（Theorem 4.1-1）: 核が 1 次元、値域が余次元 1、<InlineMath math="F_{\lambda x}x_0 \notin R(L)" /> ならば、<InlineMath math="(\lambda_0, 0)" /> から非自明解の <InlineMath math="C^1" /> 曲線が出て、近傍の零点はその曲線と自明解だけである。</li>
                    <li>証明は、<InlineMath math="Z" /> 方向を陰関数定理で消去し、1 次元の方程式 <InlineMath math="s\,h(\lambda, s) = 0" /> に帰着して、もう一度陰関数定理を使う。</li>
                    <li>振り子の方程式では、<InlineMath math="\lambda(s) = 1 + s^2/8 + \cdots" /> で、<InlineMath math="\theta_0 = 1" /> のとき厳密に <InlineMath math="\lambda = 1.13707" /> である（Example 4.1-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
