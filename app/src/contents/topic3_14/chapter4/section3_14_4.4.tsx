import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalCurvatureAndEulerFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                曲面上の点 <InlineMath math="p" /> を通る曲線は、さまざまな方向に曲がります。その中で、曲面の法線方向への曲がり具合を取り出したものが、法曲率です。この節では、法曲率を接ベクトルの方向の関数として定義し、曲線の曲率との関係（ムーニエの定理）、主曲率との関係（オイラーの公式）を示します。以下、<InlineMath math="N" /> は単位法ベクトルの 1 つの選択です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">法曲率</h2>

            <p className="leading-relaxed">
                単位接ベクトル <InlineMath math="w" /> に対して、第二基本形式の値を、その方向の法曲率とします。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (法曲率)">
                <p>点 <InlineMath math="p \in S" /> と、単位接ベクトル <InlineMath math="w \in T_pS" />（<InlineMath math="|w| = 1" />）に対し、</p>
                <BlockMath math="\kappa_n(w) = \mathrm{II}_p(w) = \langle S_p w, w \rangle" />
                <p>を、方向 <InlineMath math="w" /> の<b>法曲率（normal curvature）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (球面と円柱の法曲率)">
                <p>球面（外向きの <InlineMath math="N" />）では、<InlineMath math="S = -\mathrm{id}/r" /> であるから、すべての方向で <InlineMath math="\kappa_n = -1/r" /> である。円柱では、母線方向の単位ベクトルで <InlineMath math="\kappa_n = 0" />、円周方向の単位ベクトルで <InlineMath math="\kappa_n = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                法曲率は、曲面上の曲線の曲率と、次のように結びつきます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ムーニエの定理)">
                <p><InlineMath math="\gamma(s)" /> を、<InlineMath math="S" /> 上の弧長パラメータ付き曲線とし、<InlineMath math="\gamma(0) = p" />、<InlineMath math="\gamma'(0) = w" /> とする。<InlineMath math="\gamma" /> の曲率を <InlineMath math="\kappa" />、主法線ベクトルを <InlineMath math="n_\gamma" /> とし、<InlineMath math="n_\gamma" /> と <InlineMath math="N" /> のなす角を <InlineMath math="\theta" /> とする。このとき、</p>
                <BlockMath math="\kappa_n(w) = \langle \gamma''(0), N \rangle = \kappa\cos\theta" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\langle \gamma'(s), N(\gamma(s)) \rangle = 0" /> を <InlineMath math="s" /> で微分して、</p>
                <BlockMath math="\begin{aligned} \langle \gamma'', N \rangle &= -\langle \gamma', dN(\gamma') \rangle \\ &= \langle \gamma', S\gamma' \rangle = \mathrm{II}(\gamma') \end{aligned}" />
                <p>を得る。<InlineMath math="s = 0" /> での値が <InlineMath math="\kappa_n(w)" /> である。また、<InlineMath math="\gamma'' = \kappa n_\gamma" /> であるから、<InlineMath math="\langle \gamma'', N \rangle = \kappa\langle n_\gamma, N \rangle = \kappa\cos\theta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.4-2 (球面上の緯線)">
                <p>半径 <InlineMath math="r" /> の球面の緯線 <InlineMath math="\theta = \theta_0" /> は、半径 <InlineMath math="r\sin\theta_0" /> の円で、曲率は <InlineMath math="\kappa = 1/(r\sin\theta_0)" /> である。主法線ベクトルは、円の中心を向く単位ベクトルで、外向きの <InlineMath math="N" /> とのなす角 <InlineMath math="\theta" /> について、<InlineMath math="\cos\theta = -\sin\theta_0" /> である。したがって、<InlineMath math="\kappa\cos\theta = -1/r" /> で、法曲率 <InlineMath math="\kappa_n = -1/r" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラーの公式</h2>

            <p className="leading-relaxed">
                法曲率は、方向を変えると変化します。その変化は、主曲率と主方向で、完全に記述されます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (オイラーの公式)">
                <p><InlineMath math="\{e_1, e_2\}" /> を、主曲率 <InlineMath math="\kappa_1, \kappa_2" /> に対応する主方向の正規直交基底とする。単位接ベクトル <InlineMath math="w = \cos\psi\,e_1 + \sin\psi\,e_2" /> に対し、</p>
                <BlockMath math="\kappa_n(w) = \kappa_1\cos^2\psi + \kappa_2\sin^2\psi" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Sw = \cos\psi\,\kappa_1e_1 + \sin\psi\,\kappa_2e_2" /> で、<InlineMath math="\{e_1, e_2\}" /> が正規直交であるから、</p>
                <BlockMath math="\kappa_n(w) = \langle Sw, w \rangle = \kappa_1\cos^2\psi + \kappa_2\sin^2\psi" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.4-3 (円柱と鞍面の法曲率)">
                <p>円柱では <InlineMath math="\kappa_1 = 1" />、<InlineMath math="\kappa_2 = 0" /> で、<InlineMath math="e_1" /> から角 <InlineMath math="\psi" /> の方向の法曲率は <InlineMath math="\cos^2\psi" /> である。特に <InlineMath math="\psi = \pi/4" /> の螺旋方向では <InlineMath math="1/2" /> である。鞍面 <InlineMath math="z = uv" /> の原点では、<InlineMath math="\kappa_1 = 1, \kappa_2 = -1" /> で、<InlineMath math="\kappa_n = \cos^2\psi - \sin^2\psi = \cos 2\psi" /> であり、<InlineMath math="\psi = \pm\pi/4" /> の方向（座標軸の方向 <InlineMath math="u, v" />）で <InlineMath math="\kappa_n = 0" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                オイラーの公式から、主曲率が、法曲率の最大値と最小値であることがわかります。また、平均曲率は、法曲率の平均になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (主曲率の極値性と平均曲率)">
                <p>(1) 単位接ベクトル全体における法曲率の最大値は <InlineMath math="\kappa_1" />、最小値は <InlineMath math="\kappa_2" /> である。</p>
                <p>(2) 平均曲率は、<InlineMath math="H = \dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}\kappa_n(\psi)\,d\psi" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 4.4-2 より、<InlineMath math="\kappa_n = \kappa_2 + (\kappa_1 - \kappa_2)\cos^2\psi" /> で、<InlineMath math="\kappa_1 \ge \kappa_2" /> から <InlineMath math="\kappa_2 \le \kappa_n \le \kappa_1" /> である。<InlineMath math="\psi = 0" /> で <InlineMath math="\kappa_1" />、<InlineMath math="\psi = \pi/2" /> で <InlineMath math="\kappa_2" /> に等しい。</p>
                <p className="mt-4">(2) <InlineMath math="\displaystyle\int_0^{2\pi}\cos^2\psi\,d\psi = \int_0^{2\pi}\sin^2\psi\,d\psi = \pi" /> であるから、<InlineMath math="\displaystyle\frac{1}{2\pi}\int_0^{2\pi}\kappa_n\,d\psi = \frac{\kappa_1 + \kappa_2}{2} = H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.4-4 (トーラスの外側の点)">
                <p>トーラス（Example 4.3-2）の外側の点（<InlineMath math="u = 0" />）では、<InlineMath math="\kappa_1 = 1/r" />、<InlineMath math="\kappa_2 = 1/(R + r)" /> である（<InlineMath math="g = \mathrm{diag}(r^2, (R + r)^2)" />、<InlineMath math="h = \mathrm{diag}(r, R + r)" /> から <InlineMath math="A = \mathrm{diag}(1/r, 1/(R + r))" />）。したがって、法曲率は、<InlineMath math="1/(R + r)" /> から <InlineMath math="1/r" /> の間にあり、最大値は子午線方向、最小値は緯線方向でとられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="主曲率・法曲率と曲面の局所形状">
                <p>オイラーの公式は、点 <InlineMath math="p" /> での曲面の形が、主曲率と主方向（直交する 2 方向）だけで決まることを表します。接平面上で、方向 <InlineMath math="w" /> に長さ <InlineMath math="1/\sqrt{|\kappa_n(w)|}" /> をとった点の軌跡は、<InlineMath math="\kappa_1\kappa_2 > 0" /> なら楕円、<InlineMath math="\kappa_1\kappa_2 < 0" /> なら 2 つの双曲線になり、デュパンの指示曲線と呼ばれます。これは、Proposition 4.3-2 の分類を、図形的に表したものです。法曲率が <InlineMath math="0" /> になる方向（漸近方向）は、双曲点にだけ存在します。第 5 章では、ガウス曲率 <InlineMath math="K = \kappa_1\kappa_2" /> が、実は曲面の内的な量であることを示します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「法曲率とオイラーの公式」について見てきました。最後に、要点をまとめておきます。次の §4.5 では「漸近曲線と曲率線」を扱います。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>法曲率 <InlineMath math="\kappa_n(w) = \mathrm{II}(w)" /> は、曲線の曲率と <InlineMath math="\kappa_n = \kappa\cos\theta" /> で結ばれる（Definition 4.4-1、Theorem 4.4-1）。</li>
                    <li>オイラーの公式 <InlineMath math="\kappa_n = \kappa_1\cos^2\psi + \kappa_2\sin^2\psi" /> が成り立つ（Theorem 4.4-2）。</li>
                    <li>主曲率は法曲率の最大値・最小値で、平均曲率は法曲率の平均である（Proposition 4.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
