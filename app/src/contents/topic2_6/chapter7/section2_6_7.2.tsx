import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function LinearizationAndLocalStability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §7.1 で安定性を定義しましたが、定義に従って直接確かめるには解の振る舞いを知る必要があります。本節では、まず2次元の線形系について、係数行列の固有値から平衡点の安定性を完全に判定します。次に、非線形系を平衡点の近くで線形系で近似する「線形化」を導入し、線形系の判定がどこまで非線形系に引き継がれるかを調べます。Chapter 6 で求めた <InlineMath math="e^{At}" /> の具体形が主な道具です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2次元線形系の平衡点の分類</h2>

            <p>
                2次元の線形系 <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> は、平衡点として原点をもちます。§6.2、§6.3 で見たように、解の振る舞いは <InlineMath math="A" /> の固有値で決まるので、固有値によって原点の型を分類します。
            </p>

            <ContentBox type="definition" title="Definition 7.2-1 (2次元線形系の平衡点の型)">
                <p><InlineMath math="A" /> を <InlineMath math="\det A \neq 0" /> の <InlineMath math="2 \times 2" /> 実行列とし、その固有値を <InlineMath math="\lambda_1" />、<InlineMath math="\lambda_2" /> とする。線形系 <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の平衡点である原点を、次のように呼ぶ。</p>
                <p className="mt-2">(1) <InlineMath math="\lambda_1" />、<InlineMath math="\lambda_2" /> が実数でともに負のとき<b>安定結節点（stable node）</b>、ともに正のとき<b>不安定結節点（unstable node）</b>という。</p>
                <p className="mt-2">(2) <InlineMath math="\lambda_1" />、<InlineMath math="\lambda_2" /> が実数で異符号のとき<b>鞍点（saddle point）</b>という。</p>
                <p className="mt-2">(3) <InlineMath math="\lambda_{1,2} = \alpha \pm i\beta" />（<InlineMath math="\beta \neq 0" />）のとき、<InlineMath math="\alpha < 0" /> なら<b>安定渦状点（stable spiral、安定焦点）</b>、<InlineMath math="\alpha > 0" /> なら<b>不安定渦状点（unstable spiral）</b>、<InlineMath math="\alpha = 0" /> なら<b>中心（center）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (結節点と鞍点の軌道)">
                <p>(1) <InlineMath math="A = \operatorname{diag}(-1, -2)" /> の解は <InlineMath math="(c_1e^{-t}, c_2e^{-2t})" /> である。<InlineMath math="c_1 \neq 0" /> のとき <InlineMath math="y_2 = c_2e^{-2t} = (c_2/c_1^2)y_1^2" /> なので、軌道は放物線 <InlineMath math="y_2 = cy_1^2" /> の一部であり、すべての軌道が原点に引き込まれる。原点は安定結節点である。</p>
                <p className="mt-2">(2) <InlineMath math="A = \operatorname{diag}(1, -1)" /> の解は <InlineMath math="(c_1e^t, c_2e^{-t})" /> である。<InlineMath math="y_1y_2 = c_1c_2" /> が一定なので、軌道は双曲線 <InlineMath math="y_1y_2 = c" /> の一部である。<InlineMath math="y_2" /> 軸上の軌道だけが原点に向かい（安定多様体）、<InlineMath math="y_1" /> 軸上の軌道は原点から離れる（不安定多様体）。原点は鞍点である。</p>

            </ContentBox>

            <Figure label="Figure 7.2-1" caption={<>平衡点の型。安定結節点、鞍点、安定渦状点、渦心点（中心）の軌道。</>}>
                <Fig7_1_1 />
            </Figure>

            <p>
                型の名前は、相図の見た目に由来します。安定性を判定するには、解の大きさを評価する必要があります。その基本となる評価を補題として示します。
            </p>

            <ContentBox type="lemma" title="Lemma 7.2-1 (指数的な減衰の評価)">
                <p><InlineMath math="A" /> を <InlineMath math="2 \times 2" /> 実行列とし、その固有値の実部がすべて負であるとする。このとき定数 <InlineMath math="C \geq 1" />、<InlineMath math="\mu > 0" /> が存在して、すべての <InlineMath math="t \geq 0" /> と <InlineMath math="\boldsymbol{c} \in \mathbb{R}^2" /> について</p>
                <BlockMath math="|e^{At}\boldsymbol{c}| \leq Ce^{-\mu t}|\boldsymbol{c}|" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>固有値の実部の最大値を <InlineMath math="-\mu_0" />（<InlineMath math="\mu_0 > 0" />）とし、<InlineMath math="\mu = \mu_0/2" /> とおく。<InlineMath math="e^{At}" /> の各成分が、ある定数 <InlineMath math="K" /> について <InlineMath math="t \geq 0" /> で <InlineMath math="Ke^{-\mu t}" /> 以下であることを示せばよい。実際そうであれば、ベクトルの長さの評価から <InlineMath math="|e^{At}\boldsymbol{c}| \leq 2Ke^{-\mu t}|\boldsymbol{c}|" /> となるので、<InlineMath math="C = \max(1, 2K)" /> とすればよい。</p>
                <p className="mt-2">（相異なる実固有値の場合）Theorem 6.2-2 より <InlineMath math="e^{At} = P\operatorname{diag}(e^{\lambda_1t}, e^{\lambda_2t})P^{-1}" /> であり、各成分は <InlineMath math="e^{\lambda_1t}" />、<InlineMath math="e^{\lambda_2t}" /> の定数係数の線形結合である。<InlineMath math="\lambda_k \leq -\mu_0" /> なので、各成分は <InlineMath math="K e^{-\mu_0t} \leq Ke^{-\mu t}" /> で抑えられる。</p>
                <p className="mt-2">（複素固有値 <InlineMath math="\alpha \pm i\beta" /> の場合）Theorem 6.3-1 の実数解を並べた基本解行列を <InlineMath math="\Phi(t)" /> とすると、<InlineMath math="\Phi(t)\Phi(0)^{-1}" /> は <InlineMath math="t = 0" /> で単位行列となる基本解行列なので、Theorem 6.2-1 と一意性より <InlineMath math="e^{At} = \Phi(t)\Phi(0)^{-1}" /> である。各成分は <InlineMath math="e^{\alpha t}\cos\beta t" />、<InlineMath math="e^{\alpha t}\sin\beta t" /> の線形結合なので、<InlineMath math="\alpha = -\mu_0" /> より <InlineMath math="Ke^{-\mu_0t}" /> で抑えられる。</p>
                <p className="mt-2">（重複する実固有値 <InlineMath math="\lambda = -\mu_0" /> の場合）ケーリー＝ハミルトンの定理（線形代数学）より <InlineMath math="N = A - \lambda I" /> は <InlineMath math="N^2 = O" /> をみたす。<InlineMath math="\lambda I" /> と <InlineMath math="N" /> は可換なので二項定理が使え、<InlineMath math="A^k = \lambda^kI + k\lambda^{k-1}N" /> となる。Example 6.2-5 と同じ計算で <InlineMath math="e^{At} = e^{\lambda t}(I + tN)" /> を得る。各成分は <InlineMath math="K(1 + t)e^{-\mu_0t}" /> で抑えられ、<InlineMath math="(1 + t)e^{-\mu_0t/2}" /> は <InlineMath math="t \geq 0" /> で有界なので、<InlineMath math="K'e^{-\mu t}" /> で抑えられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この補題を使うと、2次元線形系の安定性は固有値の実部の符号で完全に判定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (2次元線形系の安定性)">
                <p><InlineMath math="A" /> を <InlineMath math="2 \times 2" /> 実行列とし、線形系 <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の平衡点 <InlineMath math="\boldsymbol{0}" /> を考える。</p>
                <p className="mt-2">(1) <InlineMath math="A" /> の固有値の実部がすべて負ならば、<InlineMath math="\boldsymbol{0}" /> は漸近安定である。</p>
                <p className="mt-2">(2) 実部が正の固有値があれば、<InlineMath math="\boldsymbol{0}" /> は不安定である。</p>
                <p className="mt-2">(3) 固有値が <InlineMath math="\pm i\beta" />（<InlineMath math="\beta > 0" />）ならば、<InlineMath math="\boldsymbol{0}" /> は安定だが漸近安定でない。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>線形系の解は <InlineMath math="\boldsymbol{\phi}(t) = e^{At}\boldsymbol{y}_0" /> であり、すべての <InlineMath math="t" /> で定義されている（Theorem 6.2-1）。</p>
                <p className="mt-2">(1) Lemma 7.2-1 より <InlineMath math="|\boldsymbol{\phi}(t)| \leq Ce^{-\mu t}|\boldsymbol{y}_0| \leq C|\boldsymbol{y}_0|" /> である。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="\delta = \varepsilon/C" /> とすれば安定性の条件をみたし、さらに <InlineMath math="|\boldsymbol{\phi}(t)| \to 0" /> である。</p>
                <p className="mt-2">(2) 正の実固有値 <InlineMath math="\lambda" /> があるとき、長さ 1 の実固有ベクトル <InlineMath math="\boldsymbol{v}" /> をとる。<InlineMath math="\delta > 0" /> に対し、<InlineMath math="\boldsymbol{y}_0 = (\delta/2)\boldsymbol{v}" /> の解は <InlineMath math="(\delta/2)e^{\lambda t}\boldsymbol{v}" /> であり、長さは <InlineMath math="(\delta/2)e^{\lambda t} \to \infty" /> となる。複素固有値 <InlineMath math="\alpha \pm i\beta" />（<InlineMath math="\alpha > 0" />）のときは、Theorem 6.3-1 の解 <InlineMath math="\boldsymbol{y}_1(t) = e^{\alpha t}(\boldsymbol{p}\cos\beta t - \boldsymbol{q}\sin\beta t)" /> を小さな正の数 <InlineMath math="s" /> 倍した解を考える。初期値 <InlineMath math="s\boldsymbol{p}" /> はいくらでも原点に近くとれるが、<InlineMath math="t_k = 2\pi k/\beta" /> では <InlineMath math="s\boldsymbol{y}_1(t_k) = se^{\alpha t_k}\boldsymbol{p}" /> であり、長さは <InlineMath math="k \to \infty" /> で限りなく大きくなる。どちらの場合も、<InlineMath math="\varepsilon = 1" /> に対して条件をみたす <InlineMath math="\delta" /> が存在しないので、<InlineMath math="\boldsymbol{0}" /> は不安定である。</p>
                <p className="mt-2">(3) Lemma 7.2-1 の証明と同様に <InlineMath math="e^{At} = \Phi(t)\Phi(0)^{-1}" /> と書け、<InlineMath math="\alpha = 0" /> なので各成分は <InlineMath math="\cos\beta t" />、<InlineMath math="\sin\beta t" /> の線形結合である。よって <InlineMath math="e^{At}" /> は周期 <InlineMath math="2\pi/\beta" /> の周期関数であり、連続なので成分は有界で、ある <InlineMath math="K" /> について <InlineMath math="|e^{At}\boldsymbol{c}| \leq K|\boldsymbol{c}|" /> となる。<InlineMath math="\delta = \varepsilon/K" /> とすれば安定である。一方、<InlineMath math="\boldsymbol{y}_0 \neq \boldsymbol{0}" /> なら <InlineMath math="\boldsymbol{\phi}(2\pi k/\beta) = \boldsymbol{y}_0" /> であるから、<InlineMath math="\boldsymbol{\phi}(t)" /> は <InlineMath math="\boldsymbol{0}" /> に収束せず、漸近安定でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="2 \times 2" /> 行列の固有値は、跡と行列式から決まる2次方程式の根です。したがって漸近安定性は、固有値を求めなくても判定できます。
            </p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (跡と行列式による判定)">
                <p><InlineMath math="2 \times 2" /> 実行列 <InlineMath math="A" /> について、線形系 <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の原点が漸近安定であるための必要十分条件は</p>
                <BlockMath math="\operatorname{tr}A < 0 \quad \text{かつ} \quad \det A > 0" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>固有値を <InlineMath math="\lambda_1" />、<InlineMath math="\lambda_2" /> とすると <InlineMath math="\lambda_1 + \lambda_2 = \operatorname{tr}A" />、<InlineMath math="\lambda_1\lambda_2 = \det A" /> である。</p>
                <p className="mt-2">（十分性）固有値が共役な複素数 <InlineMath math="\alpha \pm i\beta" /> なら <InlineMath math="\operatorname{tr}A = 2\alpha < 0" /> より実部は負である。実数なら、積が正なので同符号であり、和が負なのでともに負である。Theorem 7.2-1 (1) より漸近安定である。</p>
                <p className="mt-2">（必要性）原点が漸近安定とする。Theorem 7.2-1 (2) より、実部が正の固有値はない。固有値 0 があれば、その固有ベクトル <InlineMath math="\boldsymbol{v}" /> の定数倍 <InlineMath math="s\boldsymbol{v}" /> は平衡点であり、原点にいくら近くても原点に収束しないので漸近安定性に反する。固有値が純虚数 <InlineMath math="\pm i\beta" /> なら Theorem 7.2-1 (3) に反する。よって固有値の実部はともに負であり、<InlineMath math="\operatorname{tr}A < 0" /> である。また、複素数の場合は <InlineMath math="\det A = \alpha^2 + \beta^2 > 0" />、実数の場合はともに負なので <InlineMath math="\det A > 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この判定法は計算が簡単なので、実際の問題でよく使われます。具体例で固有値と比較しましょう。
            </p>

            <ContentBox type="example" title="Example 7.2-2 (跡と行列式による判定)">
                <p><InlineMath math="A = \begin{pmatrix} 0 & 1 \\ -2 & -3 \end{pmatrix}" /> は <InlineMath math="\operatorname{tr}A = -3 < 0" />、<InlineMath math="\det A = 0 \cdot (-3) - 1 \cdot (-2) = 2 > 0" /> なので、Corollary 7.2-1 より原点は漸近安定である。実際、固有多項式 <InlineMath math="\lambda^2 + 3\lambda + 2 = (\lambda + 1)(\lambda + 2)" /> の根は <InlineMath math="-1" />、<InlineMath math="-2" /> であり、原点は安定結節点である。これは減衰振動の方程式 <InlineMath math="y'' + 3y' + 2y = 0" />（過減衰、Example 4.4-3）を連立系に書き換えたものである。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤコビ行列による線形化</h2>

            <p>
                非線形の自律系でも、平衡点のごく近くでは右辺を1次近似できます。多変数関数の全微分（2-2 微分積分学II 第4章）を使い、非線形系を線形系で近似します。
            </p>

            <ContentBox type="definition" title="Definition 7.2-2 (線形化)">
                <p><InlineMath math="\boldsymbol{y}^*" /> を自律系 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(\boldsymbol{y})" /> の平衡点とする。行列</p>
                <BlockMath math="J = D\boldsymbol{f}(\boldsymbol{y}^*) = \left(\frac{\partial f_i}{\partial y_j}(\boldsymbol{y}^*)\right)_{i,j}" />
                <p className="mt-2">を <InlineMath math="\boldsymbol{y}^*" /> における<b>ヤコビ行列（Jacobian matrix）</b>といい、線形系 <InlineMath math="\boldsymbol{u}' = J\boldsymbol{u}" /> を <InlineMath math="\boldsymbol{y}^*" /> における<b>線形化方程式（linearized equation）</b>という。<InlineMath math="J" /> の固有値に実部が 0 のものがないとき、<InlineMath math="\boldsymbol{y}^*" /> は<b>双曲型（hyperbolic）</b>であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.2-3 (振り子の線形化)">
                <p>振り子の自律系 <InlineMath math="\boldsymbol{f}(\boldsymbol{y}) = (y_2, -\sin y_1)" /> のヤコビ行列は</p>
                <BlockMath math="D\boldsymbol{f}(\boldsymbol{y}) = \begin{pmatrix} 0 & 1 \\ -\cos y_1 & 0 \end{pmatrix}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(1) 下方の平衡点 <InlineMath math="(0, 0)" /> では <InlineMath math="J = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}" /> であり、固有値は <InlineMath math="\pm i" /> である。線形化方程式の原点は中心であり、双曲型でない。</p>
                <p className="mt-2">(2) 上方の平衡点 <InlineMath math="(\pi, 0)" /> では <InlineMath math="\cos\pi = -1" /> より <InlineMath math="J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" /> であり、固有値は <InlineMath math="\pm 1" /> である。線形化方程式の原点は鞍点であり、双曲型である。</p>

            </ContentBox>

            <p>
                線形化方程式の原点が漸近安定なら、もとの非線形系の平衡点も漸近安定になると期待されます。<InlineMath math="\boldsymbol{y}^*" /> の近くでは非線形の項が1次の項に比べて小さいからです。この期待が正しいことを証明します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (線形化安定性定理)">
                <p><InlineMath math="n = 1" /> または <InlineMath math="n = 2" /> とし、<InlineMath math="\boldsymbol{y}^*" /> を自律系 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(\boldsymbol{y})" /> の平衡点とする。ヤコビ行列 <InlineMath math="J = D\boldsymbol{f}(\boldsymbol{y}^*)" /> の固有値の実部がすべて負ならば、<InlineMath math="\boldsymbol{y}^*" /> は漸近安定である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{u} = \boldsymbol{y} - \boldsymbol{y}^*" /> と置き換えれば、<InlineMath math="\boldsymbol{y}^* = \boldsymbol{0}" /> としてよい。<InlineMath math="\boldsymbol{g}(\boldsymbol{u}) = \boldsymbol{f}(\boldsymbol{u}) - J\boldsymbol{u}" /> とおくと、方程式は <InlineMath math="\boldsymbol{u}' = J\boldsymbol{u} + \boldsymbol{g}(\boldsymbol{u})" /> となる。<InlineMath math="\boldsymbol{f}" /> は <InlineMath math="C^1" /> 級で <InlineMath math="\boldsymbol{f}(\boldsymbol{0}) = \boldsymbol{0}" /> なので、全微分可能性の定義より <InlineMath math="|\boldsymbol{g}(\boldsymbol{u})|/|\boldsymbol{u}| \to 0" />（<InlineMath math="\boldsymbol{u} \to \boldsymbol{0}" />）である。</p>
                <p className="mt-2">（第1段：準備）<InlineMath math="n = 2" /> なら Lemma 7.2-1 により、<InlineMath math="n = 1" /> なら <InlineMath math="J < 0" /> として <InlineMath math="C = 1" />、<InlineMath math="\mu = -J" /> とすることにより、<InlineMath math="|e^{Jt}\boldsymbol{c}| \leq Ce^{-\mu t}|\boldsymbol{c}|" />（<InlineMath math="t \geq 0" />）が成り立つ。<InlineMath math="\varepsilon = \mu/(2C)" /> とし、<InlineMath math="r > 0" /> を、閉球 <InlineMath math="|\boldsymbol{u}| \leq r" /> が <InlineMath math="D" /> に含まれ、そこで <InlineMath math="|\boldsymbol{g}(\boldsymbol{u})| \leq \varepsilon|\boldsymbol{u}|" /> となるようにとる。<InlineMath math="\delta_0 = r/(2C)" /> とおく。</p>
                <p className="mt-2">（第2段：解の表示）<InlineMath math="|\boldsymbol{u}_0| < \delta_0" /> とし、<InlineMath math="\boldsymbol{\phi}" /> を <InlineMath math="\boldsymbol{\phi}(0) = \boldsymbol{u}_0" /> の最大解、その右端を <InlineMath math="\beta" /> とする。<InlineMath math="\boldsymbol{b}(t) = \boldsymbol{g}(\boldsymbol{\phi}(t))" /> とおくと、<InlineMath math="\boldsymbol{\phi}" /> は非斉次線形系 <InlineMath math="\boldsymbol{u}' = J\boldsymbol{u} + \boldsymbol{b}(t)" /> の解である。<InlineMath math="\Phi(t) = e^{Jt}" /> について <InlineMath math="\Phi(t)\Phi(s)^{-1} = e^{J(t - s)}" /> が成り立つ（両辺は <InlineMath math="t" /> の関数として <InlineMath math="X' = JX" /> をみたし、<InlineMath math="t = s" /> で単位行列になるので、一意性により一致する）。Theorem 6.1-3 と一意性より</p>
                <BlockMath math="\boldsymbol{\phi}(t) = e^{Jt}\boldsymbol{u}_0 + \int_0^t e^{J(t - s)}\boldsymbol{g}(\boldsymbol{\phi}(s))\,ds" />
                <p className="mt-2">である。</p>
                <p className="mt-2">（第3段：評価）<InlineMath math="T" /> を、<InlineMath math="[0, t]" /> 上で <InlineMath math="|\boldsymbol{\phi}| \leq r" /> となる <InlineMath math="t \in [0, \beta)" /> の上限とする（<InlineMath math="|\boldsymbol{u}_0| < r" /> と連続性より <InlineMath math="T > 0" />）。<InlineMath math="0 \leq t < T" /> では</p>
                <BlockMath math="\begin{aligned} |\boldsymbol{\phi}(t)| &\leq Ce^{-\mu t}|\boldsymbol{u}_0| \\ &\quad + \int_0^t Ce^{-\mu(t - s)}\varepsilon|\boldsymbol{\phi}(s)|\,ds \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="w(t) = e^{\mu t}|\boldsymbol{\phi}(t)|" /> とおくと <InlineMath math="\displaystyle w(t) \leq C|\boldsymbol{u}_0| + C\varepsilon\int_0^t w(s)\,ds" /> となり、Lemma 2.3-2 より <InlineMath math="w(t) \leq C|\boldsymbol{u}_0|e^{C\varepsilon t} = C|\boldsymbol{u}_0|e^{\mu t/2}" /> である。よって</p>
                <BlockMath math="|\boldsymbol{\phi}(t)| \leq C|\boldsymbol{u}_0|e^{-\mu t/2} \leq C\delta_0 = \frac{r}{2} \quad (0 \leq t < T)" />
                <p className="mt-2">を得る。</p>
                <p className="mt-2">（第4段：大域的な存在）<InlineMath math="T < \beta" /> ならば、連続性より <InlineMath math="|\boldsymbol{\phi}(T)| \leq r/2" /> であり、<InlineMath math="T" /> の少し先まで <InlineMath math="|\boldsymbol{\phi}| \leq r" /> が成り立って <InlineMath math="T" /> の定義に反する。よって <InlineMath math="T = \beta" /> である。<InlineMath math="\beta < \infty" /> ならば、<InlineMath math="t \in [0, \beta)" /> で <InlineMath math="(t, \boldsymbol{\phi}(t))" /> は有界閉集合 <InlineMath math="[0, \beta] \times \{|\boldsymbol{u}| \leq r/2\}" /> にとどまり、Theorem 3.4-1 (2)（ベクトル版）に反する。よって <InlineMath math="\beta = \infty" /> であり、評価はすべての <InlineMath math="t \geq 0" /> で成り立つ。</p>
                <p className="mt-2">以上より、<InlineMath math="\varepsilon' > 0" /> に対し <InlineMath math="\delta = \min(\delta_0, \varepsilon'/C)" /> とすれば <InlineMath math="|\boldsymbol{\phi}(t)| < \varepsilon'" /> となり安定であり、さらに <InlineMath math="|\boldsymbol{\phi}(t)| \to 0" /> であるから漸近安定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明から、解は指数関数的な速さで平衡点に近づくこともわかります。Corollary 7.2-1 と組み合わせると、2次元では「ヤコビ行列の跡が負で行列式が正」なら平衡点は漸近安定です。
            </p>

            <ContentBox type="example" title="Example 7.2-4 (減衰のある振り子)">
                <p>摩擦のある振り子 <InlineMath math="\theta'' + \gamma\theta' + \sin\theta = 0" />（<InlineMath math="\gamma > 0" />）は、<InlineMath math="y_1 = \theta" />、<InlineMath math="y_2 = \theta'" /> として <InlineMath math="\boldsymbol{f}(\boldsymbol{y}) = (y_2, -\sin y_1 - \gamma y_2)" /> の自律系になる。平衡点 <InlineMath math="(0, 0)" /> でのヤコビ行列は</p>
                <BlockMath math="J = \begin{pmatrix} 0 & 1 \\ -1 & -\gamma \end{pmatrix}" />
                <p className="mt-2">であり、<InlineMath math="\operatorname{tr}J = -\gamma < 0" />、<InlineMath math="\det J = 1 > 0" /> である。Corollary 7.2-1 の証明より <InlineMath math="J" /> の固有値の実部はともに負なので、Theorem 7.2-2 より <InlineMath math="(0, 0)" /> は漸近安定である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.2-5 (ロジスティック方程式)">
                <p><InlineMath math="y' = f(y) = y(1 - y)" />（<InlineMath math="n = 1" />）の平衡点は <InlineMath math="0" /> と <InlineMath math="1" /> である。<InlineMath math="f'(y) = 1 - 2y" /> より <InlineMath math="f'(1) = -1 < 0" /> なので、Theorem 7.2-2 より平衡点 <InlineMath math="1" /> は漸近安定である。一方 <InlineMath math="f'(0) = 1 > 0" /> である。<InlineMath math="0 < y_0 < 1" /> の解は Example 1.4-2 より <InlineMath math="t \to \infty" /> で <InlineMath math="1" /> に近づくので、<InlineMath math="\varepsilon = 1/2" /> に対してどれほど小さな <InlineMath math="y_0 > 0" /> から出発しても解は <InlineMath math="(-1/2, 1/2)" /> の外に出る。よって平衡点 <InlineMath math="0" /> は不安定である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形化で判定できない場合</h2>

            <p>
                ヤコビ行列の固有値に実部が 0 のものがあると、線形化では安定性が判定できません。非線形の項がわずかでも、結果が変わってしまうからです。
            </p>

            <ContentBox type="example" title="Example 7.2-6 (線形化が中心になる例)">
                <p><InlineMath math="a" /> を実数とし、<InlineMath math="r^2 = y_1^2 + y_2^2" /> として自律系</p>
                <BlockMath math="y_1' = -y_2 + ay_1r^2, \quad y_2' = y_1 + ay_2r^2" />
                <p className="mt-2">を考える。原点のヤコビ行列は <InlineMath math="a" /> によらず <InlineMath math="\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" /> であり、固有値は <InlineMath math="\pm i" />（中心）である。一方、解に沿って</p>
                <BlockMath math="\begin{aligned} (r^2)' &= 2y_1(-y_2 + ay_1r^2) + 2y_2(y_1 + ay_2r^2) \\ &= 2ar^4 \end{aligned}" />
                <p className="mt-2">である。これを解くと、初期値 <InlineMath math="r_0 > 0" /> に対し <InlineMath math="r(t)^2 = r_0^2/(1 - 2ar_0^2t)" /> となる。<InlineMath math="a < 0" /> なら <InlineMath math="r(t)" /> は減少して 0 に収束し、原点は漸近安定である。<InlineMath math="a > 0" /> なら <InlineMath math="r(t)" /> は時刻 <InlineMath math="1/(2ar_0^2)" /> で発散し、原点は不安定である。<InlineMath math="a = 0" /> なら線形系そのもので、安定だが漸近安定でない。</p>

            </ContentBox>

            <p>
                Example 7.2-6 は、線形化が中心になる場合には、非線形の項によって安定にも不安定にもなりうることを示しています。そのような場合には、§7.3 のリャプノフ関数が有効です。
            </p>

            <ContentBox type="remark" title="双曲型平衡点とハートマン＝グロブマンの定理">
                <p>平衡点が双曲型であれば、その近くでの非線形系の相図は、線形化方程式の相図を連続的に変形したものと同じ形になることが知られています（ハートマン＝グロブマンの定理）。特に、ヤコビ行列に実部が正の固有値があれば、平衡点は不安定です。これらの一般的な証明はより進んだ微分方程式論で扱います。本書では、不安定性は振り子（Example 7.4-2）のように個別の議論で確かめます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「線形化と局所安定性」の内容を、次にまとめます。続く §7.3 では「リャプノフ関数と安定性」に進みます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2次元線形系の原点は、固有値によって結節点・鞍点・渦状点・中心に分類される（Definition 7.2-1）。</li>
                    <li>固有値の実部がすべて負なら漸近安定、正の実部があれば不安定、純虚数なら安定だが漸近安定でない（Theorem 7.2-1）。</li>
                    <li><InlineMath math="2 \times 2" /> の場合、漸近安定であることは <InlineMath math="\operatorname{tr}A < 0" /> かつ <InlineMath math="\det A > 0" /> と同値である（Corollary 7.2-1）。</li>
                    <li>非線形系の平衡点は、ヤコビ行列の固有値の実部がすべて負なら漸近安定である（Theorem 7.2-2）。</li>
                    <li>線形化が中心のときは、非線形の項によって安定性が変わりうる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
