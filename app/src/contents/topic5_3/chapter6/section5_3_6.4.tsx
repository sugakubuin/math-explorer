import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigBlowupPDE } from '../figures/Figures';

export default function ConcavityBlowup() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§6.3 では、エネルギーが減少し、かつ強圧的なら、解は大域的に存在することを見ました。この節では、逆に、非線形項が熱方程式の拡散に勝つ場合に、解が有限時間で爆発することを示します。5-2 偏微分方程式 の第 6 章の爆発（カプランの固有関数の方法）は、初期値が正の関数で、第 1 固有関数との積分が十分に大きいことを使いました。ここで学ぶ<b>凹性法</b>（レヴァインの方法）は、符号を問わず、エネルギーだけを条件にします。</p>

            <p className="leading-relaxed">発想は、解のノルム <InlineMath math="\|u(t)\|^2" /> の時間積分 <InlineMath math="\displaystyle M(t) = \int_0^t\|u\|^2ds" /> に注目し、ある負のべき <InlineMath math="M^{-\alpha}" /> が<b>凹関数</b>になることを示す、というものです。凹関数は、グラフが接線の下にあるので、<InlineMath math="M^{-\alpha}" /> が正であり続けることができる時間は、有限です。この節では、まず、この一般的な補題を示し、次に、ポテンシャル井戸の外側にある初期値から、爆発が起こることを証明します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">凹性法の補題</h2>

            <ContentBox type="theorem" title="Theorem 6.4-1 (レヴァインの補題)">
                <p><InlineMath math="\alpha > 0" /> とし、<InlineMath math="\Phi \in C^2[0, T)" /> が、<InlineMath math="\Phi > 0" />、<InlineMath math="\Phi'(0) > 0" /> と、次を満たすとする。</p>
                <BlockMath math="\Phi\Phi'' - (1 + \alpha)(\Phi')^2 \ge 0 \quad (0 \le t < T)" />
                <p>このとき、<InlineMath math="T \le \dfrac{\Phi(0)}{\alpha\Phi'(0)}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Psi = \Phi^{-\alpha}" /> とおくと、<InlineMath math="\Psi' = -\alpha\Phi^{-\alpha-1}\Phi'" />、<InlineMath math="\Psi'' = -\alpha\Phi^{-\alpha-2}\bigl(\Phi\Phi'' - (1 + \alpha)\Phi'^2\bigr) \le 0" /> である。したがって、<InlineMath math="\Psi" /> は凹関数で、接線より下にある。</p>
                <BlockMath math="\begin{aligned} 0 < \Psi(t) &\le \Psi(0) + \Psi'(0)t \\ &= \Phi(0)^{-\alpha} - \alpha\Phi(0)^{-\alpha-1}\Phi'(0)\,t \end{aligned}" />
                <p>右辺が <InlineMath math="0" /> 以下になる <InlineMath math="t = \Phi(0)/(\alpha\Phi'(0))" /> では、左辺が正であることに反するので、すべての <InlineMath math="t \in [0, T)" /> について <InlineMath math="t < \Phi(0)/(\alpha\Phi'(0))" /> で、<InlineMath math="T \le \Phi(0)/(\alpha\Phi'(0))" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題の不等式が、等号で成り立つ例を見ます。</p>

            <ContentBox type="example" title="Example 6.4-1 (等号の場合)">
                <p><InlineMath math="\alpha = 1" />、<InlineMath math="\Phi(t) = 1/(1 - t)" />（<InlineMath math="0 \le t < 1" />）とする。<InlineMath math="\Phi' = (1 - t)^{-2}" />、<InlineMath math="\Phi'' = 2(1 - t)^{-3}" /> なので、<InlineMath math="\Phi\Phi'' = 2(1 - t)^{-4}" />、<InlineMath math="(1 + \alpha)\Phi'^2 = 2(1 - t)^{-4}" /> で、補題の不等式は等号で成り立つ。<InlineMath math="\Phi(0) = 1" />、<InlineMath math="\Phi'(0) = 1" /> なので、補題の評価は <InlineMath math="T \le 1" /> で、実際に、<InlineMath math="\Phi" /> は <InlineMath math="t = 1" /> で発散するので、評価は最良である。</p>
            </ContentBox>

            <p className="leading-relaxed">この補題を、非線形熱方程式に適用します。そのために、爆発が起こる範囲（ポテンシャル井戸の外側）を、エネルギーとソボレフ不等式で定めます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポテンシャル井戸</h2>

            <p className="leading-relaxed">以下、<InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界領域、<InlineMath math="1 < p" />（<InlineMath math="n \ge 3" /> では <InlineMath math="p + 1 \le 2n/(n - 2)" />）として、次の問題を考えます。</p>

            <BlockMath math="u_t = \Delta u + |u|^{p-1}u \quad (\Omega \times (0, T)), \qquad u = 0 \ (\partial\Omega), \qquad u(0) = u_0" />

            <p className="leading-relaxed">解は、<InlineMath math="u \in C^1([0, T); L^2) \cap C([0, T); H^2 \cap H_0^1)" /> を満たす<b>強解</b>とします（以下の計算には、この程度の滑らかさが必要で、初期値が <InlineMath math="H^2 \cap H_0^1" /> に入れば、標準的な理論で存在します）。次の 2 つの汎関数が、方程式の構造を決めます。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (エネルギーとポテンシャル井戸)">
                <p><InlineMath math="v \in H_0^1(\Omega)" /> について、次のようにおく。</p>
                <BlockMath math="\begin{aligned} E(v) &= \tfrac12\|\nabla v\|_2^2 - \tfrac1{p+1}\|v\|_{p+1}^{p+1}, \\ I(v) &= \|\nabla v\|_2^2 - \|v\|_{p+1}^{p+1} \end{aligned}" />
                <p>ソボレフ不等式 <InlineMath math="\|v\|_{p+1} \le C_*\|\nabla v\|_2" />（<InlineMath math="v \in H_0^1" />）の定数 <InlineMath math="C_*" /> をとり、次のようにおく。</p>
                <BlockMath math="r_* = C_*^{-(p+1)/(p-1)}, \qquad d_* = \frac{p - 1}{2(p + 1)}\,r_*^2" />
                <p><InlineMath math="E(v) < d_*" /> かつ <InlineMath math="\|\nabla v\|_2 < r_*" /> を満たす <InlineMath math="v" /> の集合を<b>ポテンシャル井戸</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.4-2 (1 次元、<InlineMath math="p = 3" />)</span>}>
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 3" /> とする。<InlineMath math="v \in H_0^1(0, 1)" /> について、<InlineMath math="\displaystyle v(x) = \int_0^xv' = -\int_x^1v'" /> から <InlineMath math="\displaystyle 2|v(x)| \le \int_0^1|v'| \le \|v'\|_2" /> で、<InlineMath math="\|v\|_\infty \le \tfrac12\|v'\|_2" /> である。ポアンカレの不等式 <InlineMath math="\|v\|_2^2 \le \|v'\|_2^2/\pi^2" /> と合わせると、次が成り立つ。</p>
                <BlockMath math="\|v\|_4^4 \le \|v\|_\infty^2\|v\|_2^2 \le \frac14\|v'\|_2^2\cdot\frac{\|v'\|_2^2}{\pi^2} = \frac{\|v'\|_2^4}{4\pi^2}" />
                <p>したがって、<InlineMath math="C_* = (4\pi^2)^{-1/4}" /> をとれる。<InlineMath math="(p + 1)/(p - 1) = 2" /> なので、<InlineMath math="r_* = C_*^{-2} = 2\pi \approx 6.283" />、<InlineMath math="d_* = \tfrac{2}{8}\cdot4\pi^2 = \pi^2 \approx 9.870" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">方程式の解に沿って、エネルギーが減少すること、およびポテンシャル井戸の内側と外側が、時間とともに入れ替わらないことを確かめます。</p>

            <ContentBox type="lemma" title="Lemma 6.4-1 (井戸の不変性)">
                <p>強解 <InlineMath math="u" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\dfrac12\dfrac{d}{dt}\|u\|_2^2 = -I(u)" />、<InlineMath math="\dfrac{d}{dt}E(u) = -\|u_t\|_2^2" /> である。</p>
                <p>(2) <InlineMath math="E(u_0) < d_*" /> とする。<InlineMath math="\|\nabla u_0\| < r_*" /> ならば、すべての <InlineMath math="t" /> で <InlineMath math="\|\nabla u(t)\| < r_*" /> である。<InlineMath math="\|\nabla u_0\| > r_*" /> ならば、すべての <InlineMath math="t" /> で <InlineMath math="\|\nabla u(t)\| > r_*" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 方程式に <InlineMath math="u" /> をかけて積分すると、<InlineMath math="(u, u_t) = -\|\nabla u\|^2 + \|u\|_{p+1}^{p+1} = -I(u)" /> である。また、<InlineMath math="\dfrac{d}{dt}E(u) = (\nabla u, \nabla u_t) - (|u|^{p-1}u, u_t) = -(\Delta u + |u|^{p-1}u, u_t) = -\|u_t\|^2" /> である。</p>
                <p>(2) <InlineMath math="\varphi(s) = \tfrac12s^2 - \dfrac{C_*^{p+1}}{p+1}s^{p+1}" /> とおく。ソボレフ不等式から <InlineMath math="E(v) \ge \varphi(\|\nabla v\|)" /> である。<InlineMath math="\varphi'(s) = s(1 - C_*^{p+1}s^{p-1})" /> は、<InlineMath math="s < r_*" /> で正、<InlineMath math="s > r_*" /> で負で、<InlineMath math="C_*^{p+1}r_*^{p-1} = 1" /> から、最大値は <InlineMath math="\varphi(r_*) = \bigl(\tfrac12 - \tfrac1{p+1}\bigr)r_*^2 = d_*" /> である。(1) から <InlineMath math="E(u(t)) \le E(u_0) < d_*" /> なので、<InlineMath math="\varphi(\|\nabla u(t)\|) < d_* = \varphi(r_*)" /> で、<InlineMath math="\|\nabla u(t)\| \ne r_*" /> である。<InlineMath math="t \mapsto \|\nabla u(t)\|" /> は連続なので、<InlineMath math="r_*" /> のどちら側にあるかは、時間によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">井戸の外側での爆発</h2>

            <p className="leading-relaxed">井戸の外側（<InlineMath math="\|\nabla u_0\| > r_*" />）にある初期値からは、解は有限時間で存在できなくなります。証明は、<InlineMath math="\displaystyle \Phi(t) = \int_0^t\|u\|^2ds" /> に、少し修正を加えた関数に、Theorem 6.4-1 を使います。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (爆発)">
                <p><InlineMath math="u" /> を、<InlineMath math="[0, T)" /> 上の強解とし、<InlineMath math="E(u_0) < d_*" />、<InlineMath math="\|\nabla u_0\| > r_*" /> とする。<InlineMath math="a_0 = \|u_0\|^2" />、<InlineMath math="\Delta = d_* - E(u_0) > 0" /> とおくと、次が成り立つ。</p>
                <BlockMath math="T \le \frac{4p\,a_0}{(p - 1)^2(p + 1)\,\Delta}" />
                <p>とくに、強解は、有限時間で存在しなくなる（爆発する）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a(t) = \|u(t)\|^2" />、<InlineMath math="\displaystyle b(t) = \int_0^t\|u_s\|^2ds" /> とおく。Lemma 6.4-1 により、<InlineMath math="\|\nabla u(t)\| > r_*" /> と <InlineMath math="E(u(t)) = E(u_0) - b(t)" /> が成り立つ。<InlineMath math="\|u\|_{p+1}^{p+1} = (p + 1)\bigl(\tfrac12\|\nabla u\|^2 - E(u)\bigr)" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned} -I(u) &= \tfrac{p-1}{2}\|\nabla u\|^2 - (p + 1)E(u) \\ &\ge \tfrac{p-1}{2}r_*^2 - (p + 1)E(u(t)) \\ &= (p + 1)\bigl(\Delta + b(t)\bigr) \end{aligned}" />
                <p>最後の等号は、<InlineMath math="\tfrac{p-1}{2}r_*^2 = (p + 1)d_*" /> による。<InlineMath math="a' = -2I(u)" /> から、次が成り立つ。</p>
                <BlockMath math="a'(t) \ge 2(p + 1)\bigl(\Delta + b(t)\bigr)" />
                <p><InlineMath math="\alpha = (p - 1)/2" />、<InlineMath math="\beta = (p + 1)\Delta/p" />、<InlineMath math="\tau = a_0/(\alpha\beta)" /> とし、<InlineMath math="T_0 > 0" /> について、次の関数を考える。</p>
                <BlockMath math="F(t) = \int_0^ta\,ds + (T_0 - t)a_0 + \beta(t + \tau)^2" />
                <p>ここで <InlineMath math="0 \le t < \min(T, T_0)" /> である。</p>
                <p><InlineMath math="F > 0" />、<InlineMath math="F'(0) = 2\beta\tau > 0" /> である。また、<InlineMath math="\displaystyle a - a_0 = 2\int_0^t(u, u_s)ds" /> から、<InlineMath math="\displaystyle F' = 2\Bigl(\int_0^t(u, u_s)ds + \beta(t + \tau)\Bigr)" />、<InlineMath math="F'' = a' + 2\beta \ge 2(p + 1)(\Delta + b) + 2\beta" /> である。</p>
                <p>コーシー＝シュワルツの不等式（2 次元ベクトルの内積）により、<InlineMath math="\displaystyle \int_0^t(u, u_s)ds + \beta(t + \tau)" /> の 2 乗は、<InlineMath math="\displaystyle \Bigl(\int_0^ta\,ds + \beta(t + \tau)^2\Bigr)(b + \beta)" /> 以下である。<InlineMath math="t \le T_0" /> なので、括弧の中は <InlineMath math="F" /> 以下で、<InlineMath math="F'^2 \le 4F(b + \beta)" /> である。したがって、<InlineMath math="1 + \alpha = (p + 1)/2" /> に注意すると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &FF'' - (1 + \alpha)F'^2 \\ &\ge F\bigl[2(p + 1)(\Delta + b) + 2\beta \\ &\qquad - 2(p + 1)(b + \beta)\bigr] \\ &= F\bigl[2(p + 1)\Delta - 2p\beta\bigr] = 0 \end{aligned}" />
                <p>Theorem 6.4-1 により、<InlineMath math="\min(T, T_0) \le F(0)/(\alpha F'(0))" /> である。<InlineMath math="F(0) = T_0a_0 + \beta\tau^2" />、<InlineMath math="\alpha F'(0) = 2\alpha\beta\tau = 2a_0" />、<InlineMath math="\beta\tau^2 = a_0\tau/\alpha" /> から、次を得る。</p>
                <BlockMath math="\min(T, T_0) \le \tfrac12\Bigl(T_0 + \frac\tau\alpha\Bigr)" />
                <p><InlineMath math="T_0 > \tau/\alpha" /> ならば、右辺は <InlineMath math="T_0" /> より小さいので、<InlineMath math="T \le \tfrac12(T_0 + \tau/\alpha)" /> である。<InlineMath math="T_0 \downarrow \tau/\alpha" /> とすると、<InlineMath math="T \le \tau/\alpha = a_0/(\alpha^2\beta)" /> で、これは定理の右辺である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な初期値で、爆発時間の評価を計算し、数値計算の結果と比べます。</p>

            <ContentBox type="example" title="Example 6.4-3 (1 次元の数値例)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 3" /> とし（<InlineMath math="r_* = 2\pi" />、<InlineMath math="d_* = \pi^2" />、Example 6.4-2）、<InlineMath math="u_0 = A\sin\pi x" /> とする。<InlineMath math="a_0 = A^2/2" />、<InlineMath math="\|u_0'\|^2 = A^2\pi^2/2" />、<InlineMath math="\|u_0\|_4^4 = 3A^4/8" /> で、<InlineMath math="E(u_0) = A^2\pi^2/4 - 3A^4/32" /> である。</p>
                <p><InlineMath math="A = 6" /> では、<InlineMath math="a_0 = 18" />、<InlineMath math="\|u_0'\|^2 = 18\pi^2 \approx 177.7 > r_*^2 = 4\pi^2 \approx 39.5" />、<InlineMath math="E(u_0) \approx -32.67" /> で、<InlineMath math="\Delta \approx 42.54" /> である。定理の評価は <InlineMath math="T \le \dfrac{12\cdot18}{4\cdot4\cdot42.54} \approx 0.317" /> である。200 分割の差分法（半陰的スキーム）で計算すると、最大値は <InlineMath math="t \approx 0.0184" /> で <InlineMath math="10^4" /> を超えた。</p>
                <p><InlineMath math="A = 5" /> では、<InlineMath math="E(u_0) \approx 3.09 > 0" /> だが <InlineMath math="< d_* = \pi^2" /> で、<InlineMath math="\|u_0'\|^2 = 12.5\pi^2 \approx 123.4 > 39.5" /> なので、井戸の外側である。<InlineMath math="a_0 = 12.5" />、<InlineMath math="\Delta \approx 6.778" /> から、評価は <InlineMath math="T \le \dfrac{12\cdot12.5}{16\cdot6.778} \approx 1.383" /> で、差分法では、<InlineMath math="t \approx 0.031" /> で最大値が <InlineMath math="10^4" /> を超えた。一方、<InlineMath math="A = 2" /> では、<InlineMath math="\|u_0'\|^2 = 2\pi^2 \approx 19.7 < 39.5" />、<InlineMath math="E(u_0) \approx 8.37 < \pi^2" /> で、井戸の内側にある。Lemma 6.4-1 により <InlineMath math="\|u'(t)\| < 2\pi" /> が保たれ、差分法でも、<InlineMath math="t = 1" /> で最大値が約 <InlineMath math="1.2 \times 10^{-4}" /> まで減衰した。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>解の最大値 <InlineMath math="\displaystyle \max_x u(x, t)" /> の時間変化（Example 6.4-3。差分法、縦軸は対数。<InlineMath math="A = 6" /> と <InlineMath math="A = 5" /> は有限時間で <InlineMath math="10^4" /> を超え、<InlineMath math="A = 2" /> は減衰する）</>}>
                <FigBlowupPDE />
            </Figure>

            <p className="leading-relaxed">定理は、爆発の十分条件を与えるだけで、最良の条件ではありません。条件の周辺を整理します。</p>

            <ContentBox type="remark" title="凹性法の意味と、条件の位置づけ">
                <p>Theorem 6.4-2 の評価は、爆発時間の上からの評価で、実際の爆発時間は、Example 6.4-3 の通り、これよりかなり早いことが多いです。評価は、初期値の <InlineMath math="L^2" /> ノルムと、エネルギーの差 <InlineMath math="\Delta" /> だけに依存し、正値性を仮定しないところが、固有関数の方法（カプランの方法）との違いです。とくに、<InlineMath math="E(u_0) < 0" /> のときは、<InlineMath math="d_*" /> を使わずに、<InlineMath math="\|\nabla u_0\|" /> についての仮定も不要で、爆発が起こります（<InlineMath math="E(u_0) < 0" /> ならば、Lemma 6.4-1 の <InlineMath math="\varphi" /> について <InlineMath math="\varphi(\|\nabla u_0\|) \le E(u_0) < 0" /> で、<InlineMath math="\varphi" /> が負になるのは <InlineMath math="s > r_*" /> のときだけなので、井戸の外側に自動的にある）。</p>
                <p>ポテンシャル井戸の内側（<InlineMath math="E(u_0) < d_*" />、<InlineMath math="\|\nabla u_0\| < r_*" />）では、<InlineMath math="\|\nabla u(t)\| < r_*" /> が保たれるので、§6.3 の延長原理により、解は大域的に存在します（さらに、<InlineMath math="t \to \infty" /> で <InlineMath math="0" /> に収束することも知られています）。このように、<InlineMath math="E(u_0) < d_*" /> の範囲では、「爆発」と「大域存在・減衰」の二分法が成り立ちます。<InlineMath math="E(u_0) \ge d_*" /> の場合は、井戸の外側でも、解が爆発するとは限りません。また、<InlineMath math="d_*" /> は、一般にはソボレフ不等式の最良定数から決まる値です。Example 6.4-2 の値は、その上から（定数 <InlineMath math="C_*" /> を大きめに）評価したもので、条件はそのぶん保守的です。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、エネルギーとソボレフ不等式から決まるポテンシャル井戸が、爆発と大域存在を分けることを見ました。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\Phi\Phi'' - (1 + \alpha)\Phi'^2 \ge 0" />、<InlineMath math="\Phi'(0) > 0" /> ならば、<InlineMath math="\Phi^{-\alpha}" /> は凹で、<InlineMath math="T \le \Phi(0)/(\alpha\Phi'(0))" /> である（Theorem 6.4-1、Example 6.4-1）。</li>
                    <li><InlineMath math="u_t = \Delta u + |u|^{p-1}u" /> で、<InlineMath math="E" />、<InlineMath math="I" />、<InlineMath math="r_*" />、<InlineMath math="d_*" /> からポテンシャル井戸を定める。1 次元の <InlineMath math="p = 3" /> では、<InlineMath math="r_* = 2\pi" />、<InlineMath math="d_* = \pi^2" /> である（Definition 6.4-1、Example 6.4-2）。</li>
                    <li><InlineMath math="E(u_0) < d_*" /> ならば、<InlineMath math="\|\nabla u(t)\|" /> は、<InlineMath math="r_*" /> の同じ側に留まる（Lemma 6.4-1）。</li>
                    <li><InlineMath math="E(u_0) < d_*" />、<InlineMath math="\|\nabla u_0\| > r_*" /> ならば、解は有限時間で爆発し、<InlineMath math="T \le 4pa_0/\bigl((p - 1)^2(p + 1)\Delta\bigr)" /> である（Theorem 6.4-2）。<InlineMath math="u_0 = 6\sin\pi x" /> で、<InlineMath math="T \le 0.317" /> である（Example 6.4-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
