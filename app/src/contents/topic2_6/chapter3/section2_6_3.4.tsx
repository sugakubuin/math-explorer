import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MaximalSolutionsAndGlobalExistence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.3 のピカール＝リンデレーフの定理は、初期点の近くでの解の存在を保証するだけでした。本節では、得られた局所解をどこまで延長できるかを調べます。一般の方程式では、解は「無限に大きくなる」か「定義域の境界に近づく」かしない限り延長できることを示します。そのうえで、線形方程式では解が係数の連続な区間全体に延長されることを証明し、§3.1 で先送りにした線形方程式の存在と一意性を確立します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解の延長と最大解</h2>

            <p>
                局所解を少しずつつなぎ合わせて延ばしていくと、それ以上延ばせない解に行き着きます。これを定式化します。
            </p>

            <ContentBox type="definition" title="Definition 3.4-1 (解の延長と最大解)">
                <p><InlineMath math="D" /> を平面の開集合、<InlineMath math="f" /> を <InlineMath math="D" /> 上の連続関数とする。初期値問題 <InlineMath math="y' = f(x, y)" />、<InlineMath math="y(x_0) = y_0" /> の区間 <InlineMath math="I" /> 上の解 <InlineMath math="\phi" /> と区間 <InlineMath math="J" /> 上の解 <InlineMath math="\psi" /> について、<InlineMath math="I \subset J" /> かつ <InlineMath math="I" /> 上で <InlineMath math="\psi = \phi" /> であるとき、<InlineMath math="\psi" /> を <InlineMath math="\phi" /> の<b>延長（extension）</b>という。<InlineMath math="I \neq J" /> のとき真の延長という。真の延長をもたない解を<b>最大解（maximal solution）</b>といい、その定義区間を<b>最大存在区間（maximal interval of existence）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (延長の例)">
                <p><InlineMath math="y' = y^2" />、<InlineMath math="y(1/4) = 4/3" /> を考える。<InlineMath math="\phi(x) = 1/(1 - x)" /> を区間 <InlineMath math="(0, 1/2)" /> に制限したものは解であり、<InlineMath math="(-\infty, 1)" /> 上の <InlineMath math="\psi(x) = 1/(1 - x)" /> はその真の延長である。<InlineMath math="\psi" /> は <InlineMath math="x \to 1" /> で限りなく大きくなるので、<InlineMath math="x = 1" /> を越えて連続に延長することはできない。左側へは <InlineMath math="-\infty" /> まで延びているので、<InlineMath math="\psi" /> は最大解であり、最大存在区間は <InlineMath math="(-\infty, 1)" /> である。</p>

            </ContentBox>

            <p>
                Example 3.4-1 では、解が「爆発」することで右側の延長が止まりました。一般に、延長が止まるのはこのような場合に限られることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (最大延長定理)">
                <p><InlineMath math="D" /> を平面の開集合とし、<InlineMath math="f" /> と <InlineMath math="\partial f/\partial y" /> は <InlineMath math="D" /> 上で連続とする。<InlineMath math="(x_0, y_0) \in D" /> に対し、次が成り立つ。</p>
                <p className="mt-2">(1) 初期値問題 <InlineMath math="y' = f(x, y)" />、<InlineMath math="y(x_0) = y_0" /> の最大解 <InlineMath math="\phi" /> がただ一つ存在し、その最大存在区間は開区間 <InlineMath math="(\alpha, \beta)" />（<InlineMath math="-\infty \leq \alpha < x_0 < \beta \leq \infty" />）である。初期値問題の任意の解は <InlineMath math="\phi" /> の制限である。</p>
                <p className="mt-2">(2) <InlineMath math="\beta < \infty" /> ならば、<InlineMath math="D" /> に含まれる任意の有界閉集合 <InlineMath math="K" /> に対し、ある <InlineMath math="x_K < \beta" /> が存在して、<InlineMath math="x_K < x < \beta" /> のとき <InlineMath math="(x, \phi(x)) \notin K" /> となる。<InlineMath math="\alpha > -\infty" /> のときも同様である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（第1段：解は重なる区間で一致する）<InlineMath math="\phi_1" />、<InlineMath math="\phi_2" /> を区間 <InlineMath math="I_1" />、<InlineMath math="I_2" /> 上の解とし、<InlineMath math="I = I_1 \cap I_2" /> 上で一致することを示す。<InlineMath math="x > x_0" /> で一致しない点があるとし、<InlineMath math="s" /> を、<InlineMath math="x > x_0" /> かつ <InlineMath math="\phi_1(x) \neq \phi_2(x)" /> となる <InlineMath math="x \in I" /> の下限とする。連続性より <InlineMath math="[x_0, s]" /> 上で <InlineMath math="\phi_1 = \phi_2" /> である。点 <InlineMath math="(s, \phi_1(s))" /> は開集合 <InlineMath math="D" /> に属するので、それを中心とする閉長方形 <InlineMath math="R \subset D" /> がとれ、Corollary 2.2-1 より <InlineMath math="f" /> は <InlineMath math="R" /> 上でリプシッツ条件をみたす。連続性より、ある <InlineMath math="\delta > 0" /> について <InlineMath math="[s, s + \delta] \cap I" /> 上で両方の解のグラフが <InlineMath math="R" /> に入る。両者は初期値 <InlineMath math="(s, \phi_1(s))" /> の同じ初期値問題の解なので、Theorem 2.3-1 より <InlineMath math="[s, s + \delta] \cap I" /> 上で一致する。これは <InlineMath math="s" /> が下限であることに反する。<InlineMath math="x < x_0" /> の側も同様である。</p>
                <p className="mt-2">（第2段：最大解の構成）<InlineMath math="D" /> は開集合なので <InlineMath math="(x_0, y_0)" /> を中心とする閉長方形 <InlineMath math="R_0 \subset D" /> がとれ、Corollary 2.2-1 と Theorem 2.3-2 より解が少なくとも一つ存在する。初期値問題のすべての解の定義区間の和集合を <InlineMath math="I^*" /> とすると、どれも <InlineMath math="x_0" /> を含むので <InlineMath math="I^*" /> は区間である。<InlineMath math="x \in I^*" /> に対し、<InlineMath math="x" /> を定義域に含む解 <InlineMath math="\phi_\lambda" /> をとって <InlineMath math="\phi(x) = \phi_\lambda(x)" /> と定めると、第1段より値は解の選び方によらない。各点の近くで <InlineMath math="\phi" /> はある解に一致するので、<InlineMath math="\phi" /> は <InlineMath math="I^*" /> 上の解であり、任意の解は <InlineMath math="\phi" /> の制限である。特に <InlineMath math="\phi" /> は真の延長をもたず、最大解である。最大解がただ一つであることも、第1段からわかる。</p>
                <p className="mt-2"><InlineMath math="I^*" /> が開区間であることを示す。右端 <InlineMath math="\beta" /> が <InlineMath math="I^*" /> に属するとすると、<InlineMath math="(\beta, \phi(\beta)) \in D" /> を初期点として Theorem 2.3-2 を使えば、<InlineMath math="[\beta, \beta + h]" /> 上の解 <InlineMath math="\psi" /> で <InlineMath math="\psi(\beta) = \phi(\beta)" /> をみたすものがある。<InlineMath math="x \leq \beta" /> で <InlineMath math="\phi" />、<InlineMath math="x \geq \beta" /> で <InlineMath math="\psi" /> とつないだ関数は、<InlineMath math="x = \beta" /> での左右の微分係数がともに <InlineMath math="f(\beta, \phi(\beta))" /> なので微分可能であり、より広い区間上の解になる。これは <InlineMath math="I^*" /> の定義に反するので、<InlineMath math="\beta \notin I^*" /> である。左端も同様である。</p>
                <p className="mt-2">（第3段：有界閉集合からの脱出）<InlineMath math="\beta < \infty" /> とし、<InlineMath math="K \subset D" /> を有界閉集合とする。点と <InlineMath math="D" /> の補集合との距離は連続関数で、<InlineMath math="K" /> 上で正なので正の最小値 <InlineMath math="d" /> をもつ（<InlineMath math="D" /> が平面全体なら <InlineMath math="d = 1" /> とする）。<InlineMath math="\delta = d/2" /> とおくと、<InlineMath math="(\xi, \eta) \in K" /> を中心とする正方形 <InlineMath math="Q(\xi, \eta) = [\xi - \delta, \xi + \delta] \times [\eta - \delta, \eta + \delta]" /> の点は中心から距離 <InlineMath math="\sqrt{2}\,\delta < d" /> 以内にあるので、<InlineMath math="Q(\xi, \eta) \subset D" /> である。これらの正方形の和集合 <InlineMath math="K'" /> は、<InlineMath math="K" /> のある点との座標の差がともに <InlineMath math="\delta" /> 以下となる点全体である。<InlineMath math="K'" /> は有界であり、<InlineMath math="K'" /> の点列が収束するとき、対応する <InlineMath math="K" /> の点列の収束部分列（ボルツァーノ＝ワイエルシュトラスの定理）をとれば極限も <InlineMath math="K'" /> に属するので、<InlineMath math="K'" /> は <InlineMath math="D" /> に含まれる有界閉集合である。したがって<InlineMath math="\displaystyle M = \max_{K'}|f|" />、<InlineMath math="\displaystyle L = \max_{K'}|\partial f/\partial y|" /> が存在する。<InlineMath math="h = \min(\delta, \delta/M)" /> とおくと、Theorem 2.3-2 より、<InlineMath math="K" /> の任意の点を初期点とする解が、その点の左右の幅 <InlineMath math="h" /> の区間で存在する。<InlineMath math="h" /> は点によらない。</p>
                <p className="mt-2">もし <InlineMath math="\beta - h < x_1 < \beta" /> で <InlineMath math="(x_1, \phi(x_1)) \in K" /> となる <InlineMath math="x_1" /> があれば、<InlineMath math="(x_1, \phi(x_1))" /> を初期点とする <InlineMath math="[x_1, x_1 + h]" /> 上の解 <InlineMath math="\psi" /> がある。第1段より <InlineMath math="\psi" /> は <InlineMath math="[x_1, \beta)" /> 上で <InlineMath math="\phi" /> と一致するので、<InlineMath math="\phi" /> と <InlineMath math="\psi" /> をつないだ関数は <InlineMath math="(\alpha, x_1 + h)" /> 上の解であり、<InlineMath math="x_1 + h > \beta" /> であるから最大解 <InlineMath math="\phi" /> の真の延長になって矛盾する。よって <InlineMath math="x_K = \beta - h" /> とすれば主張が成り立つ。左端についても同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Theorem 3.4-1 (2) は、最大解のグラフが最後には <InlineMath math="D" /> の「端」に向かうことを意味しています。<InlineMath math="D" /> が平面全体の場合は、<InlineMath math="|\phi(x)|" /> が限りなく大きくなるということです。
            </p>

            <ContentBox type="example" title="Example 3.4-2 (正接関数の最大解)">
                <p><InlineMath math="y' = 1 + y^2" />、<InlineMath math="y(0) = 0" /> を考える。<InlineMath math="f = 1 + y^2" /> と <InlineMath math="\partial f/\partial y = 2y" /> は平面全体で連続である。<InlineMath math="\phi(x) = \tan x" /> は <InlineMath math="(-\pi/2, \pi/2)" /> 上の解であり（Example 1.4-4）、<InlineMath math="x \to \pm\pi/2" /> で <InlineMath math="|\tan x| \to \infty" /> となるのでこれ以上延長できない。よって最大存在区間は <InlineMath math="(-\pi/2, \pi/2)" /> であり、端点では Theorem 3.4-1 (2) のとおりグラフがどの有界閉集合からも出ていく。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解が有界である条件</h2>

            <p>
                Theorem 3.4-1 を裏返すと、「解が有界にとどまるなら、延長が途中で止まることはない」という判定法が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (有界な解の延長)">
                <p><InlineMath math="J" /> を開区間とし、<InlineMath math="D = J \times \mathbb{R}" /> 上で <InlineMath math="f" /> と <InlineMath math="\partial f/\partial y" /> が連続であるとする。最大解 <InlineMath math="\phi" /> の最大存在区間を <InlineMath math="(\alpha, \beta)" /> とする。<InlineMath math="\beta < \sup J" /> ならば、<InlineMath math="\phi" /> は <InlineMath math="[x_0, \beta)" /> 上で有界でない。言い換えると、<InlineMath math="\phi" /> が <InlineMath math="[x_0, \beta)" /> 上で有界ならば <InlineMath math="\beta = \sup J" /> である。左端についても同様である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\beta < \sup J" /> であり、ある <InlineMath math="B" /> について <InlineMath math="[x_0, \beta)" /> 上で <InlineMath math="|\phi(x)| \leq B" /> であると仮定する。<InlineMath math="x_0 < \beta < \sup J" /> より <InlineMath math="[x_0, \beta] \subset J" /> であるから、<InlineMath math="K = [x_0, \beta] \times [-B, B]" /> は <InlineMath math="D" /> に含まれる有界閉集合である。すべての <InlineMath math="x \in [x_0, \beta)" /> で <InlineMath math="(x, \phi(x)) \in K" /> となるが、これは Theorem 3.4-1 (2) に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                右辺が有界な方程式では、この系から解が全域に延長されることがすぐにわかります。
            </p>

            <ContentBox type="example" title="Example 3.4-3 (右辺が有界な方程式)">
                <p><InlineMath math="y' = \sin(xy)" />、<InlineMath math="y(x_0) = y_0" /> を考える。<InlineMath math="f = \sin(xy)" />、<InlineMath math="\partial f/\partial y = x\cos(xy)" /> は平面全体で連続である。最大解 <InlineMath math="\phi" /> について <InlineMath math="|\phi'(x)| \leq 1" /> であるから、平均値の定理より</p>
                <BlockMath math="|\phi(x) - y_0| \leq |x - x_0|" />
                <p className="mt-2">である。<InlineMath math="\beta < \infty" /> ならば <InlineMath math="[x_0, \beta)" /> 上で <InlineMath math="|\phi(x)| \leq |y_0| + \beta - x_0" /> と有界になり、Corollary 3.4-1 に反する。よって <InlineMath math="\beta = \infty" /> であり、同様に <InlineMath math="\alpha = -\infty" /> である。解はこの方程式を式で解かなくても、<InlineMath math="\mathbb{R}" /> 全体で存在することがわかる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形方程式の大域的存在</h2>

            <p>
                線形方程式では、解の増え方が係数で抑えられるので爆発が起こりません。ここではベクトル値の連立線形方程式に対して、係数が連続な区間全体での存在と一意性を直接証明します。ベクトル <InlineMath math="\boldsymbol{v}" /> の長さを <InlineMath math="|\boldsymbol{v}|" /> とし、行列 <InlineMath math="A" /> に対し <InlineMath math="\displaystyle \|A\| = (\sum_{i,j}a_{ij}^2)^{1/2}" /> とおくと、コーシー＝シュワルツの不等式より <InlineMath math="|A\boldsymbol{v}| \leq \|A\|\,|\boldsymbol{v}|" /> が成り立ちます。またベクトル値関数の積分は成分ごとに定め、<InlineMath math="\displaystyle \boldsymbol{w} = \int_a^b\boldsymbol{v}\,dt" /> について <InlineMath math="\displaystyle |\boldsymbol{w}|^2 = \int_a^b \boldsymbol{w}\cdot\boldsymbol{v}\,dt \leq |\boldsymbol{w}|\int_a^b|\boldsymbol{v}|\,dt" /> から <InlineMath math="\displaystyle |\boldsymbol{w}| \leq \int_a^b|\boldsymbol{v}|\,dt" /> が従います。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (線形連立方程式の大域的存在と一意性)">
                <p><InlineMath math="J" /> を区間とし、<InlineMath math="n \times n" /> 行列値関数 <InlineMath math="A(x)" /> とベクトル値関数 <InlineMath math="\boldsymbol{b}(x)" /> の各成分は <InlineMath math="J" /> 上で連続とする。任意の <InlineMath math="x_0 \in J" /> と <InlineMath math="\boldsymbol{c} \in \mathbb{R}^n" /> に対し、初期値問題</p>
                <BlockMath math="\boldsymbol{y}' = A(x)\boldsymbol{y} + \boldsymbol{b}(x), \quad \boldsymbol{y}(x_0) = \boldsymbol{c}" />
                <p className="mt-2">の解が <InlineMath math="J" /> 全体でただ一つ存在する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（第1段：有界閉区間上の存在）<InlineMath math="x_0" /> を含む有界閉区間 <InlineMath math="[c_1, d_1] \subset J" /> をとり、その上で <InlineMath math="K = \max\|A(x)\|" />、<InlineMath math="B = \max|\boldsymbol{b}(x)|" /> とおく。<InlineMath math="\boldsymbol{\phi}_0 = \boldsymbol{c}" />、</p>
                <BlockMath math="\boldsymbol{\phi}_{k+1}(x) = \boldsymbol{c} + \int_{x_0}^{x}\bigl(A(t)\boldsymbol{\phi}_k(t) + \boldsymbol{b}(t)\bigr)\,dt" />
                <p className="mt-2">と定めると、すべての <InlineMath math="\boldsymbol{\phi}_k" /> は <InlineMath math="[c_1, d_1]" /> 全体で定義された連続関数である。線形方程式では値の範囲を制限する必要がないことに注意する。<InlineMath math="C_0 = K|\boldsymbol{c}| + B" /> とおくと <InlineMath math="|\boldsymbol{\phi}_1 - \boldsymbol{\phi}_0| \leq C_0|x - x_0|" /> であり、<InlineMath math="\displaystyle \boldsymbol{\phi}_{k+1} - \boldsymbol{\phi}_k = \int_{x_0}^x A(\boldsymbol{\phi}_k - \boldsymbol{\phi}_{k-1})\,dt" /> から、Theorem 2.3-2 の証明と同じ帰納法で</p>
                <BlockMath math="|\boldsymbol{\phi}_{k+1}(x) - \boldsymbol{\phi}_k(x)| \leq \frac{C_0K^k|x - x_0|^{k+1}}{(k+1)!}" />
                <p className="mt-2">が示される。右辺を <InlineMath math="[c_1, d_1]" /> 上で抑えた級数は収束するので、ワイエルシュトラスの <InlineMath math="M" /> 判定法により <InlineMath math="\boldsymbol{\phi}_k" /> は連続関数 <InlineMath math="\boldsymbol{\phi}" /> に一様収束する。<InlineMath math="A\boldsymbol{\phi}_k" /> も <InlineMath math="A\boldsymbol{\phi}" /> に一様収束するので、定義式で極限をとると <InlineMath math="\displaystyle \boldsymbol{\phi}(x) = \boldsymbol{c} + \int_{x_0}^x (A\boldsymbol{\phi} + \boldsymbol{b})\,dt" /> を得る。成分ごとに微分積分学の基本定理を使えば、<InlineMath math="\boldsymbol{\phi}" /> は <InlineMath math="[c_1, d_1]" /> 上の解である。</p>
                <p className="mt-2">（第2段：一意性）<InlineMath math="\boldsymbol{\phi}" />、<InlineMath math="\boldsymbol{\psi}" /> を <InlineMath math="x_0" /> を含む区間 <InlineMath math="I \subset J" /> 上の解とし、<InlineMath math="x_0" /> と <InlineMath math="x_1 \in I" /> を両端とする閉区間で考える。その上で <InlineMath math="\|A\| \leq K" /> とすると、<InlineMath math="u = |\boldsymbol{\phi} - \boldsymbol{\psi}|" /> は</p>
                <BlockMath math="u(x) \leq \left|\int_{x_0}^{x}\|A(t)\|\,u(t)\,dt\right| \leq K\left|\int_{x_0}^{x}u(t)\,dt\right|" />
                <p className="mt-2">をみたす。Lemma 2.3-2 を <InlineMath math="a = 0" /> として使えば（<InlineMath math="x < x_0" /> の側は Theorem 2.3-1 の証明と同じ変数変換による）<InlineMath math="u = 0" /> となる。<InlineMath math="x_1" /> は任意なので <InlineMath math="I" /> 上で <InlineMath math="\boldsymbol{\phi} = \boldsymbol{\psi}" /> である。</p>
                <p className="mt-2">（第3段：<InlineMath math="J" /> 全体への拡張）<InlineMath math="x \in J" /> に対し、<InlineMath math="x_0" /> と <InlineMath math="x" /> を含む有界閉区間 <InlineMath math="[c_1, d_1] \subset J" /> 上の解を第1段でとり、その <InlineMath math="x" /> での値を <InlineMath math="\boldsymbol{y}(x)" /> と定める。第2段より、この値は区間の選び方によらない。各点の近くで <InlineMath math="\boldsymbol{y}" /> はある有界閉区間上の解に一致するので、<InlineMath math="\boldsymbol{y}" /> は <InlineMath math="J" /> 全体の解である。一意性は第2段による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="n" /> 階の線形方程式は、導関数を並べたベクトルについての連立方程式に書き換えられます。これにより、§3.1 で用いた存在と一意性が得られます。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 3.4-2 (<InlineMath math="n" /> 階線形方程式の大域的存在と一意性)</span>}>
                <p>区間 <InlineMath math="J" /> 上の連続関数 <InlineMath math="p_0, \ldots, p_{n-1}" />、<InlineMath math="q" /> について、<InlineMath math="n" /> 階線形方程式 <InlineMath math="y^{(n)} + p_{n-1}y^{(n-1)} + \cdots + p_0y = q" /> を考える。任意の <InlineMath math="x_0 \in J" /> と <InlineMath math="\eta_0, \ldots, \eta_{n-1} \in \mathbb{R}" /> に対し、初期条件 <InlineMath math="y^{(k)}(x_0) = \eta_k" />（<InlineMath math="0 \leq k \leq n - 1" />）をみたす解が <InlineMath math="J" /> 全体でただ一つ存在する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y" /> が解ならば、<InlineMath math="\boldsymbol{Y} = (y, y', \ldots, y^{(n-1)})" /> は</p>
                <BlockMath math="\begin{aligned} Y_1' &= Y_2, \ \ldots, \ Y_{n-1}' = Y_n, \\ Y_n' &= q - p_0Y_1 - p_1Y_2 - \cdots - p_{n-1}Y_n \end{aligned}" />
                <p className="mt-2">をみたす。これは成分が連続な行列 <InlineMath math="A(x)" /> とベクトル <InlineMath math="\boldsymbol{b} = (0, \ldots, 0, q)" /> による連立方程式 <InlineMath math="\boldsymbol{Y}' = A(x)\boldsymbol{Y} + \boldsymbol{b}" /> である。逆に <InlineMath math="\boldsymbol{Y}" /> がこの連立方程式の解ならば、<InlineMath math="y = Y_1" /> とおくと最初の <InlineMath math="n - 1" /> 本の式から <InlineMath math="Y_{k+1} = y^{(k)}" /> であり、最後の式から <InlineMath math="y" /> は <InlineMath math="n" /> 階方程式をみたす。この対応で初期条件 <InlineMath math="y^{(k)}(x_0) = \eta_k" /> は <InlineMath math="\boldsymbol{Y}(x_0) = (\eta_0, \ldots, \eta_{n-1})" /> に対応する。Theorem 3.4-2 より連立方程式の解は <InlineMath math="J" /> 全体でただ一つ存在するので、<InlineMath math="n" /> 階方程式の解もそうである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                線形方程式では、解の存在区間は係数の性質だけで決まり、初期値によりません。係数が不連続になる点では、そこで解が止まることがあります。
            </p>

            <ContentBox type="example" title="Example 3.4-4 (係数の特異点)">
                <p><InlineMath math="xy' + y = 0" /> を考える。<InlineMath math="x > 0" /> では <InlineMath math="y' + \frac{1}{x}y = 0" /> と書け、係数 <InlineMath math="1/x" /> は <InlineMath math="J = (0, \infty)" /> 上で連続なので、Corollary 3.4-2 より任意の初期条件 <InlineMath math="y(1) = C" /> の解が <InlineMath math="J" /> 全体で存在する。実際、解は <InlineMath math="y = C/x" /> であり、<InlineMath math="(xy)' = xy' + y = 0" /> から確かめられる。<InlineMath math="C \neq 0" /> のとき <InlineMath math="x \to +0" /> で <InlineMath math="|y| \to \infty" /> となるので、解は係数が不連続になる <InlineMath math="x = 0" /> を越えて延長できない。</p>

            </ContentBox>

            <p>
                最後に、線形方程式と非線形方程式の違いをまとめておきます。
            </p>

            <ContentBox type="remark" title="線形性の恩恵">
                <p><InlineMath math="y' = y^2" /> では右辺がどこでも滑らかなのに、解は有限の点で爆発しました（Example 2.1-2）。線形方程式では、解の大きさがグロンウォールの不等式で指数関数的に抑えられるので、係数が連続である限り爆発は起こりません。解が存在しなくなるのは、Example 3.4-4 のように係数そのものが不連続になる点だけです。この「予測可能性」が、工学や物理で線形モデルが広く使われる理由の一つです。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「解の最大延長と大域的存在」を学びました。大切な点を次に整理します。次の第4章では「定数係数線形方程式」を学びます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>解の延長を重ねて得られる、それ以上延長できない解を最大解という。</li>
                    <li><InlineMath math="f" /> と <InlineMath math="\partial f/\partial y" /> が連続ならば最大解はただ一つ存在し、存在区間が有限で終わるとき、グラフは <InlineMath math="D" /> のどの有界閉集合からも出ていく（Theorem 3.4-1）。</li>
                    <li><InlineMath math="D = J \times \mathbb{R}" /> のとき、有界な解は <InlineMath math="J" /> の端まで延長できる（Corollary 3.4-1）。</li>
                    <li>線形連立方程式の解は、係数が連続な区間全体でただ一つ存在する（Theorem 3.4-2）。</li>
                    <li><InlineMath math="n" /> 階線形方程式の初期値問題も、係数が連続な区間全体でただ一つの解をもつ（Corollary 3.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
