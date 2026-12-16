import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_3_1 } from '../figures/Figures';

export default function LyapunovFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §7.2 の線形化は、ヤコビ行列の固有値に実部が 0 のものがあると使えませんでした。本節では、解を求めずに安定性を判定するもう一つの方法、リャプノフの方法を学びます。アイデアは物理のエネルギーに由来します。摩擦のある振り子ではエネルギーが減り続け、最もエネルギーの低い状態、つまり真下の静止状態に落ち着きます。この「解に沿って減り続ける量」を一般化したものがリャプノフ関数です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リャプノフ関数</h2>

            <p>
                平衡点で最小値 0 をとる関数 <InlineMath math="V" /> を考え、解に沿って <InlineMath math="V" /> がどう変化するかを調べます。解を知らなくても、<InlineMath math="V" /> の変化率は方程式の右辺から計算できます。
            </p>

            <ContentBox type="definition" title="Definition 7.3-1 (正定値関数と軌道微分)">
                <p><InlineMath math="\boldsymbol{y}^*" /> を自律系 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(\boldsymbol{y})" /> の平衡点、<InlineMath math="U \subset D" /> を <InlineMath math="\boldsymbol{y}^*" /> を含む開集合、<InlineMath math="V : U \to \mathbb{R}" /> を <InlineMath math="C^1" /> 級関数とする。<InlineMath math="V(\boldsymbol{y}^*) = 0" /> かつ <InlineMath math="\boldsymbol{y} \in U" />、<InlineMath math="\boldsymbol{y} \neq \boldsymbol{y}^*" /> で <InlineMath math="V(\boldsymbol{y}) > 0" /> のとき、<InlineMath math="V" /> は <InlineMath math="\boldsymbol{y}^*" /> で<b>正定値（positive definite）</b>であるという。また</p>
                <BlockMath math="\dot{V}(\boldsymbol{y}) = \nabla V(\boldsymbol{y}) \cdot \boldsymbol{f}(\boldsymbol{y}) = \sum_{i=1}^{n}\frac{\partial V}{\partial y_i}(\boldsymbol{y})\,f_i(\boldsymbol{y})" />
                <p className="mt-2">を、<InlineMath math="V" /> の自律系に沿った導関数（<b>軌道微分</b>）という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (軌道微分の計算)">
                <p><InlineMath math="V = y_1^2 + y_2^2" /> は原点で正定値であり、<InlineMath math="\nabla V = (2y_1, 2y_2)" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -y_1" /> では <InlineMath math="\dot{V} = 2y_1y_2 + 2y_2(-y_1) = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="y_1' = -y_1" />、<InlineMath math="y_2' = -2y_2" /> では <InlineMath math="\dot{V} = 2y_1(-y_1) + 2y_2(-2y_2) = -2y_1^2 - 4y_2^2" /> である。</p>

            </ContentBox>

            <p>
                軌道微分という名前は、それが解に沿った <InlineMath math="V" /> の変化率に等しいことに由来します。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (軌道微分の意味)">
                <p><InlineMath math="\boldsymbol{\phi}(t)" /> を自律系の解で、値が <InlineMath math="U" /> に含まれるものとすると</p>
                <BlockMath math="\frac{d}{dt}V(\boldsymbol{\phi}(t)) = \dot{V}(\boldsymbol{\phi}(t))" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> は <InlineMath math="C^1" /> 級なので全微分可能であり、多変数の連鎖律（2-2 微分積分学II 第5章）より</p>
                <BlockMath math="\begin{aligned} \frac{d}{dt}V(\boldsymbol{\phi}(t)) &= \sum_{i=1}^{n}\frac{\partial V}{\partial y_i}(\boldsymbol{\phi}(t))\,\phi_i'(t) \\ &= \sum_{i=1}^{n}\frac{\partial V}{\partial y_i}(\boldsymbol{\phi}(t))\,f_i(\boldsymbol{\phi}(t)) \\ &= \dot{V}(\boldsymbol{\phi}(t)) \end{aligned}" />
                <p className="mt-2">となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                したがって <InlineMath math="\dot{V} \leq 0" /> ならば、<InlineMath math="V" /> は解に沿って増えません。この性質をもつ正定値関数に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 7.3-2 (リャプノフ関数)">
                <p><InlineMath math="\boldsymbol{y}^*" /> で正定値な <InlineMath math="C^1" /> 級関数 <InlineMath math="V : U \to \mathbb{R}" /> が、<InlineMath math="U" /> 上で</p>
                <BlockMath math="\dot{V} \leq 0" />
                <p>をみたすとき、<InlineMath math="V" /> を <InlineMath math="\boldsymbol{y}^*" /> に対する<b>リャプノフ関数（Lyapunov function）</b>という。さらに <InlineMath math="\boldsymbol{y} \in U" />、<InlineMath math="\boldsymbol{y} \neq \boldsymbol{y}^*" /> で <InlineMath math="\dot{V}(\boldsymbol{y}) < 0" /> のとき、<b>狭義リャプノフ関数（strict Lyapunov function）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.3-2 (狭義リャプノフ関数の例)">
                <p>自律系 <InlineMath math="y_1' = -y_2 - y_1^3" />、<InlineMath math="y_2' = y_1 - y_2^3" /> の平衡点 <InlineMath math="(0, 0)" /> に対し、<InlineMath math="V = y_1^2 + y_2^2" /> とすると</p>
                <BlockMath math="\begin{aligned} \dot{V} &= 2y_1(-y_2 - y_1^3) + 2y_2(y_1 - y_2^3) \\ &= -2(y_1^4 + y_2^4) \end{aligned}" />
                <p className="mt-2">である。原点以外では <InlineMath math="y_1^4 + y_2^4 > 0" /> なので <InlineMath math="\dot{V} < 0" /> であり、<InlineMath math="V" /> は平面全体で狭義リャプノフ関数である。</p>

            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>自律系 <InlineMath math="y_1'=-y_2-y_1^3" />、<InlineMath math="y_2'=y_1-y_2^3" /> とリャプノフ関数 <InlineMath math="V=y_1^2+y_2^2" /> の等高線。解は等高線を内側へ横切るので、<InlineMath math="V" /> が減少する。</>}>
                <Fig7_3_1 />
            </Figure>

            <p>
                <InlineMath math="V" /> の等高線 <InlineMath math="V = c" /> は平衡点を囲む閉曲線のような形をしており、<InlineMath math="\dot{V} \leq 0" /> は解がこの等高線を内側から外側へ横切らないことを意味します。この直観から、安定性の判定法が得られます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リャプノフの安定性定理</h2>

            <p>
                リャプノフ関数が存在すれば安定、狭義リャプノフ関数が存在すれば漸近安定、というのが本節の主定理です。証明では、平衡点を囲む球面上での <InlineMath math="V" /> の最小値を「壁」として使います。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (リャプノフの安定性定理)">
                <p><InlineMath math="\boldsymbol{y}^*" /> を自律系 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(\boldsymbol{y})" /> の平衡点とする。</p>
                <p className="mt-2">(1) <InlineMath math="\boldsymbol{y}^*" /> に対するリャプノフ関数が存在すれば、<InlineMath math="\boldsymbol{y}^*" /> は安定である。</p>
                <p className="mt-2">(2) <InlineMath math="\boldsymbol{y}^*" /> に対する狭義リャプノフ関数が存在すれば、<InlineMath math="\boldsymbol{y}^*" /> は漸近安定である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B_\rho = \{\boldsymbol{y} : |\boldsymbol{y} - \boldsymbol{y}^*| \leq \rho\}" />、<InlineMath math="S_\rho = \{\boldsymbol{y} : |\boldsymbol{y} - \boldsymbol{y}^*| = \rho\}" /> と書く。</p>
                <p className="mt-2">(1) <InlineMath math="\varepsilon > 0" /> を与える。<InlineMath math="\varepsilon" /> を小さくしても示すべき主張は強くなるだけなので、<InlineMath math="B_\varepsilon \subset U" /> と仮定してよい。<InlineMath math="S_\varepsilon" /> は有界閉集合で、その上で <InlineMath math="V" /> は連続かつ正なので、正の最小値 <InlineMath math="m" /> をもつ。<InlineMath math="V" /> は <InlineMath math="\boldsymbol{y}^*" /> で連続で <InlineMath math="V(\boldsymbol{y}^*) = 0" /> なので、<InlineMath math="0 < \delta < \varepsilon" /> を、<InlineMath math="|\boldsymbol{y} - \boldsymbol{y}^*| < \delta" /> ならば <InlineMath math="V(\boldsymbol{y}) < m" /> となるようにとれる。</p>
                <p className="mt-2"><InlineMath math="|\boldsymbol{y}_0 - \boldsymbol{y}^*| < \delta" /> とし、<InlineMath math="\boldsymbol{\phi}" /> を <InlineMath math="\boldsymbol{\phi}(0) = \boldsymbol{y}_0" /> の最大解、右端を <InlineMath math="\beta" /> とする。ある <InlineMath math="t \in [0, \beta)" /> で <InlineMath math="|\boldsymbol{\phi}(t) - \boldsymbol{y}^*| \geq \varepsilon" /> となったとすると、連続性より <InlineMath math="|\boldsymbol{\phi}(t_1) - \boldsymbol{y}^*| = \varepsilon" /> となる最初の時刻 <InlineMath math="t_1 > 0" /> がある。<InlineMath math="[0, t_1]" /> 上で <InlineMath math="\boldsymbol{\phi}" /> は <InlineMath math="B_\varepsilon \subset U" /> にあるので、Proposition 7.3-1 と <InlineMath math="\dot{V} \leq 0" /> より <InlineMath math="V(\boldsymbol{\phi}(t))" /> は単調非増加であり、<InlineMath math="V(\boldsymbol{\phi}(t_1)) \leq V(\boldsymbol{y}_0) < m" /> となる。しかし <InlineMath math="\boldsymbol{\phi}(t_1) \in S_\varepsilon" /> なので <InlineMath math="V(\boldsymbol{\phi}(t_1)) \geq m" /> であり、矛盾する。よって <InlineMath math="[0, \beta)" /> で <InlineMath math="|\boldsymbol{\phi}(t) - \boldsymbol{y}^*| < \varepsilon" /> である。<InlineMath math="\beta < \infty" /> ならば <InlineMath math="(t, \boldsymbol{\phi}(t))" /> が有界閉集合 <InlineMath math="[0, \beta] \times B_\varepsilon" /> にとどまり、Theorem 3.4-1 (2)（ベクトル版）に反するので、<InlineMath math="\beta = \infty" /> である。以上で安定性が示された。</p>
                <p className="mt-2">(2) (1) より安定である。<InlineMath math="B_{\varepsilon_0} \subset U" /> となる <InlineMath math="\varepsilon_0 > 0" /> をとり、(1) でこれに対応する <InlineMath math="\delta" /> を <InlineMath math="\delta_0" /> とする。<InlineMath math="|\boldsymbol{y}_0 - \boldsymbol{y}^*| < \delta_0" /> ならば、解 <InlineMath math="\boldsymbol{\phi}" /> はすべての <InlineMath math="t \geq 0" /> で <InlineMath math="B_{\varepsilon_0}" /> にとどまる。<InlineMath math="V(\boldsymbol{\phi}(t))" /> は単調非増加で 0 以上なので、極限 <InlineMath math="c \geq 0" /> をもつ。</p>
                <p className="mt-2"><InlineMath math="c > 0" /> と仮定する。<InlineMath math="V" /> の連続性より、<InlineMath math="|\boldsymbol{y} - \boldsymbol{y}^*| < \eta" /> ならば <InlineMath math="V(\boldsymbol{y}) < c" /> となる <InlineMath math="\eta > 0" /> がある。<InlineMath math="V(\boldsymbol{\phi}(t)) \geq c" /> なので、<InlineMath math="\boldsymbol{\phi}(t)" /> はつねに有界閉集合 <InlineMath math="K = \{\eta \leq |\boldsymbol{y} - \boldsymbol{y}^*| \leq \varepsilon_0\}" /> に属する。<InlineMath math="K" /> 上で <InlineMath math="\dot{V}" /> は連続かつ負なので、最大値 <InlineMath math="-\kappa < 0" /> をもつ。すると <InlineMath math="V(\boldsymbol{\phi}(t)) \leq V(\boldsymbol{y}_0) - \kappa t" /> となり、<InlineMath math="t" /> が大きいと負になって矛盾する。よって <InlineMath math="c = 0" /> である。</p>
                <p className="mt-2">最後に、任意の <InlineMath math="\eta \in (0, \varepsilon_0)" /> について、<InlineMath math="\{\eta \leq |\boldsymbol{y} - \boldsymbol{y}^*| \leq \varepsilon_0\}" /> 上の <InlineMath math="V" /> の最小値 <InlineMath math="m_\eta > 0" /> をとると、<InlineMath math="t" /> が十分大きければ <InlineMath math="V(\boldsymbol{\phi}(t)) < m_\eta" /> なので <InlineMath math="|\boldsymbol{\phi}(t) - \boldsymbol{y}^*| < \eta" /> である。よって <InlineMath math="\boldsymbol{\phi}(t) \to \boldsymbol{y}^*" /> であり、漸近安定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                リャプノフの定理の強みは、線形化で判定できない場合にも使えることです。Example 7.3-2 の系に当てはめてみましょう。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (線形化が中心でも漸近安定な例)">
                <p>Example 7.3-2 の系 <InlineMath math="y_1' = -y_2 - y_1^3" />、<InlineMath math="y_2' = y_1 - y_2^3" /> の原点でのヤコビ行列は <InlineMath math="\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" /> であり、固有値は <InlineMath math="\pm i" /> なので、Theorem 7.2-2 は使えない。しかし Example 7.3-2 より <InlineMath math="V = y_1^2 + y_2^2" /> は狭義リャプノフ関数なので、Theorem 7.3-1 (2) より原点は漸近安定である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.3-4 (線形系への適用)">
                <p>線形系 <InlineMath math="y_1' = -y_1 + y_2" />、<InlineMath math="y_2' = -y_1 - y_2" /> に対し <InlineMath math="V = y_1^2 + y_2^2" /> とすると</p>
                <BlockMath math="\begin{aligned} \dot{V} &= 2y_1(-y_1 + y_2) + 2y_2(-y_1 - y_2) \\ &= -2(y_1^2 + y_2^2) \end{aligned}" />
                <p className="mt-2">であり、原点以外で負である。Theorem 7.3-1 (2) より原点は漸近安定である。係数行列の跡は <InlineMath math="-2 < 0" />、行列式は <InlineMath math="1 + 1 = 2 > 0" /> であり、Corollary 7.2-1 の判定とも一致する。</p>

            </ContentBox>

            <p>
                リャプノフ関数をどう見つけるかには一般的な処方がありません。しかし力学系では、エネルギーが自然な候補になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エネルギー関数としてのリャプノフ関数</h2>

            <p>
                振り子の力学的エネルギーは、運動エネルギーと位置エネルギーの和です。これがリャプノフ関数になることを確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-5 (振り子のエネルギー)">
                <p>振り子の自律系 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -\sin y_1" /> に対し、力学的エネルギー</p>
                <BlockMath math="E(y_1, y_2) = \frac{y_2^2}{2} + 1 - \cos y_1" />
                <p className="mt-2">を <InlineMath math="U = (-\pi, \pi) \times \mathbb{R}" /> で考える。<InlineMath math="E(0, 0) = 0" /> であり、<InlineMath math="0 < |y_1| < \pi" /> なら <InlineMath math="1 - \cos y_1 > 0" />、<InlineMath math="y_1 = 0" /> かつ <InlineMath math="y_2 \neq 0" /> なら <InlineMath math="y_2^2/2 > 0" /> なので、<InlineMath math="E" /> は原点で正定値である。軌道微分は</p>
                <BlockMath math="\dot{E} = \sin y_1 \cdot y_2 + y_2 \cdot (-\sin y_1) = 0" />
                <p className="mt-2">であるから、<InlineMath math="E" /> はリャプノフ関数であり、Theorem 7.3-1 (1) より下方の平衡点 <InlineMath math="(0, 0)" /> は安定である。<InlineMath math="\dot{E} = 0" /> はエネルギー保存則を表している。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.3-6 (減衰のある振り子のエネルギー)">
                <p>摩擦のある振り子 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -\sin y_1 - \gamma y_2" />（<InlineMath math="\gamma > 0" />）に同じ <InlineMath math="E" /> を使うと</p>
                <BlockMath math="\dot{E} = y_2\sin y_1 + y_2(-\sin y_1 - \gamma y_2) = -\gamma y_2^2 \leq 0" />
                <p className="mt-2">である。<InlineMath math="E" /> はリャプノフ関数なので原点は安定である。しかし <InlineMath math="y_2 = 0" /> の点（<InlineMath math="y_1" /> 軸上）では <InlineMath math="\dot{E} = 0" /> となるので、<InlineMath math="E" /> は狭義リャプノフ関数ではなく、Theorem 7.3-1 からは漸近安定性までは結論できない。漸近安定であることは、線形化（Example 7.2-4）から確かめられる。</p>

            </ContentBox>

            <p>
                Example 7.3-6 では、エネルギーが減らない点（<InlineMath math="y_2 = 0" />）があるものの、解がそこにとどまり続けることはできません。この点を補う理論について補足します。
            </p>

            <ContentBox type="remark" title="リャプノフの方法の歴史と発展">
                <p>リャプノフは1892年の学位論文で、運動の安定性の一般理論を確立しました。本節の方法は、解を求めずに関数 <InlineMath math="V" /> だけで安定性を判定するので「直接法（第二の方法）」と呼ばれます。Example 7.3-6 のように <InlineMath math="\dot{V} \leq 0" /> しか成り立たない場合でも、<InlineMath math="\dot{V} = 0" /> となる集合に解がとどまれないことを示せば漸近安定性が結論できます。これはラサールの不変性原理と呼ばれ、より進んだ微分方程式論で扱います。リャプノフ関数を見つける一般的な方法はなく、物理的なエネルギーや二次形式 <InlineMath math="V = \boldsymbol{y}^\top P\boldsymbol{y}" /> を試すのが基本です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「リャプノフ関数と安定性」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §7.4 では「応用例」を扱います。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平衡点で 0、それ以外で正の関数を正定値といい、<InlineMath math="\dot{V} = \nabla V \cdot \boldsymbol{f}" /> は解に沿った <InlineMath math="V" /> の変化率である（Proposition 7.3-1）。</li>
                    <li><InlineMath math="\dot{V} \leq 0" /> をみたす正定値関数をリャプノフ関数、平衡点以外で <InlineMath math="\dot{V} < 0" /> のものを狭義リャプノフ関数という。</li>
                    <li>リャプノフ関数があれば安定、狭義リャプノフ関数があれば漸近安定である（Theorem 7.3-1）。</li>
                    <li>リャプノフの方法は、線形化が中心になって判定できない場合にも使える。</li>
                    <li>力学系では、力学的エネルギーがリャプノフ関数の自然な候補になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
