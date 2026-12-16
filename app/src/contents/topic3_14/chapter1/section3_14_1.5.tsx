import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FundamentalTheoremOfCurves() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                曲率 <InlineMath math="\kappa(s)" /> と捩率 <InlineMath math="\tau(s)" /> は、座標軸の取り方に依存しない量でした。では逆に、この 2 つの関数を与えれば、曲線は定まるのでしょうか。この節では、「剛体運動を除いて、ちょうど 1 つの曲線が定まる」という、曲線の基本定理を示します。これは、曲線の形が 2 つの関数 <InlineMath math="\kappa, \tau" /> に完全に集約されることを意味します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剛体運動と不変量</h2>

            <p className="leading-relaxed">
                同じ形の曲線を、空間内で動かして重ねられるとき、「同じ形」とみなします。そのような動かし方を、次のように定式化します。
            </p>

            <ContentBox type="definition" title="Definition 1.5-1 (剛体運動と合同)">
                <p><InlineMath math="A \in SO(3)" />（<InlineMath math="A^{\top}A = I" /> かつ <InlineMath math="\det A = 1" />）と <InlineMath math="v \in \mathbb{R}^3" /> に対し、写像</p>
                <BlockMath math="\Phi(x) = Ax + v" />
                <p>を、<b>剛体運動（rigid motion）</b>という。2 つの曲線 <InlineMath math="\alpha, \beta" /> が、ある剛体運動 <InlineMath math="\Phi" /> で <InlineMath math="\beta = \Phi \circ \alpha" /> と表されるとき、<InlineMath math="\alpha" /> と <InlineMath math="\beta" /> は<b>合同（congruent）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-1 (回転による合同)">
                <p>常螺旋 <InlineMath math="\alpha(t) = (a\cos t, a\sin t, bt)" /> を、<InlineMath math="z" /> 軸のまわりに角 <InlineMath math="\theta" /> だけ回転すると、<InlineMath math="\beta(t) = (a\cos(t + \theta), a\sin(t + \theta), bt)" /> を得る。これは <InlineMath math="\alpha(t + \theta)" /> を <InlineMath math="z" /> 方向に <InlineMath math="-b\theta" /> だけ平行移動したものでもあり、パラメータをずらして平行移動した曲線に等しい。したがって、<InlineMath math="\alpha" /> と <InlineMath math="\beta" /> は合同である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                剛体運動で動かしても、曲率と捩率は変わりません。基本定理の「一意性」の部分は、この逆にあたります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (剛体運動に対する不変性)">
                <p>弧長パラメータ付き曲線 <InlineMath math="\alpha(s)" />（<InlineMath math="\kappa > 0" />）と剛体運動 <InlineMath math="\Phi(x) = Ax + v" /> に対し、<InlineMath math="\beta = \Phi \circ \alpha" /> も弧長パラメータ付きで、曲率と捩率は <InlineMath math="\alpha" /> のものに等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\beta' = A\alpha'" />、<InlineMath math="\beta'' = A\alpha''" />、<InlineMath math="\beta''' = A\alpha'''" /> である。<InlineMath math="A" /> は直交行列であるから、<InlineMath math="|\beta'| = |\alpha'| = 1" /> で、<InlineMath math="\beta" /> も弧長パラメータ付きである。また <InlineMath math="\kappa_\beta = |A\alpha''| = |\alpha''| = \kappa_\alpha" /> で、<InlineMath math="N_\beta = AN_\alpha" /> である。さらに、<InlineMath math="\det A = 1" /> のとき、外積は <InlineMath math="Au \times Aw = A(u \times w)" /> を満たすから、<InlineMath math="B_\beta = AT \times AN = AB_\alpha" /> で、</p>
                <BlockMath math="\begin{aligned} \tau_\beta &= \langle \beta' \times \beta'', \beta''' \rangle/\kappa^2 \\ &= \langle A(\alpha' \times \alpha''), A\alpha''' \rangle/\kappa^2 = \tau_\alpha \end{aligned}" />
                <p>を得る（Proposition 1.3-3 と、<InlineMath math="A" /> が内積を保つことによる）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.5-2 (不変量による区別)">
                <p>半径 <InlineMath math="1" /> の円（<InlineMath math="\kappa = 1" />、<InlineMath math="\tau = 0" />）と半径 <InlineMath math="2" /> の円（<InlineMath math="\kappa = 1/2" />、<InlineMath math="\tau = 0" />）は、曲率が異なる。Proposition 1.5-1 により、合同な曲線は同じ曲率をもつから、この 2 つの円は合同ではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線の基本定理</h2>

            <p className="leading-relaxed">
                曲率と捩率が、曲線を決めることを述べます。証明では、フルネ＝セレの公式を、標構を未知関数とする線形常微分方程式とみなします。
            </p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (曲線の基本定理)">
                <p>区間 <InlineMath math="I" /> 上の滑らかな関数 <InlineMath math="\kappa(s) > 0" /> と <InlineMath math="\tau(s)" /> が与えられたとする。このとき、次が成り立つ。</p>
                <p>(1) （存在）弧長パラメータ付き曲線 <InlineMath math="\alpha: I \to \mathbb{R}^3" /> で、曲率が <InlineMath math="\kappa" />、捩率が <InlineMath math="\tau" /> であるものが存在する。</p>
                <p>(2) （一意性）そのような曲線は、剛体運動を除いて一意である。すなわち、<InlineMath math="\alpha, \beta" /> がともに条件を満たせば、剛体運動 <InlineMath math="\Phi" /> で <InlineMath math="\beta = \Phi \circ \alpha" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s_0 \in I" /> を 1 つ固定する。<InlineMath math="3 \times 3" /> 行列 <InlineMath math="F(s)" /> を未知関数として、線形常微分方程式</p>
                <BlockMath math="F'(s) = K(s)F(s), \qquad F(s_0) = I" />
                <p>を考える。ここで <InlineMath math="K" /> は、Proposition 1.4-1 の反対称行列である。線形常微分方程式の解の存在と一意性により、<InlineMath math="I" /> 全体で定義された、滑らかな解 <InlineMath math="F" /> がただ 1 つ存在する。</p>
                <p className="mt-4">(1) <InlineMath math="G = FF^{\top}" /> とおくと、<InlineMath math="K^{\top} = -K" /> より、</p>
                <BlockMath math="G' = KFF^{\top} + FF^{\top}K^{\top} = KG - GK" />
                <p>である。<InlineMath math="G(s_0) = I" /> で、定数関数 <InlineMath math="I" /> も同じ方程式（と初期条件）を満たすから、一意性により <InlineMath math="G \equiv I" />、すなわち <InlineMath math="F(s)" /> は直交行列である。<InlineMath math="\det F" /> は連続で <InlineMath math="\pm 1" /> の値をとり、<InlineMath math="\det F(s_0) = 1" /> であるから、<InlineMath math="\det F \equiv 1" /> である。<InlineMath math="F" /> の行ベクトルを順に <InlineMath math="T, N, B" /> とすると、これらは右手系の正規直交基底で、<InlineMath math="B = T \times N" /> である。</p>
                <p className="mt-4"><InlineMath math="\alpha(s) = \displaystyle\int_{s_0}^{s} T(u)\,du" /> と定める。<InlineMath math="\alpha' = T" /> で <InlineMath math="|\alpha'| = 1" />、<InlineMath math="\alpha'' = T' = \kappa N" /> であるから、曲率は <InlineMath math="\kappa > 0" />、主法線ベクトルは <InlineMath math="N" /> である。さらに、<InlineMath math="B = T \times N" /> と <InlineMath math="B' = -\tau N" /> により、捩率は <InlineMath math="\tau" /> である。</p>
                <p className="mt-4">(2) <InlineMath math="\alpha, \beta" /> のフルネ標構を、それぞれ <InlineMath math="F_\alpha, F_\beta" /> とする。どちらも右手系の正規直交基底であるから、<InlineMath math="A = F_\beta(s_0)^{\top}F_\alpha(s_0) \in SO(3)" />（ここでは <InlineMath math="F" /> の行が標構）として、<InlineMath math="F_\beta(s_0) = F_\alpha(s_0)A^{\top}" /> が成り立つ。</p>
                <p>剛体運動 <InlineMath math="\Phi(x) = A(x - \alpha(s_0)) + \beta(s_0)" /> を用いて、<InlineMath math="\tilde\alpha = \Phi \circ \alpha" /> とおくと、Proposition 1.5-1 により、<InlineMath math="\tilde\alpha" /> は曲率 <InlineMath math="\kappa" />、捩率 <InlineMath math="\tau" /> をもち、その標構は <InlineMath math="F_{\tilde\alpha} = F_\alpha A^{\top}" /> である。したがって <InlineMath math="F_{\tilde\alpha}(s_0) = F_\beta(s_0)" /> である。</p>
                <p>右から <InlineMath math="A^{\top}" /> をかけても、方程式 <InlineMath math="F' = KF" /> は保たれるから、<InlineMath math="F_{\tilde\alpha}" /> と <InlineMath math="F_\beta" /> は、同じ初期値をもつ同じ線形常微分方程式の解で、一意性により一致する。特に <InlineMath math="\tilde\alpha' = T_{\tilde\alpha} = T_\beta = \beta'" /> であり、<InlineMath math="\tilde\alpha(s_0) = \beta(s_0)" /> と合わせて <InlineMath math="\tilde\alpha = \beta" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                基本定理を使うと、曲線の「正体」を、微分方程式を解かずに決められる場合があります。
            </p>

            <ContentBox type="example" title="Example 1.5-3 (定曲率・定捩率の曲線)">
                <p><InlineMath math="\kappa > 0" /> と <InlineMath math="\tau" /> を定数とする。<InlineMath math="c^2 = 1/(\kappa^2 + \tau^2)" />、<InlineMath math="a = \kappa c^2" />、<InlineMath math="b = \tau c^2" /> とおくと、<InlineMath math="a^2 + b^2 = c^2(\kappa^2 + \tau^2)c^2 = c^2" /> であるから、常螺旋の曲率は <InlineMath math="a/c^2 = \kappa" />、捩率は <InlineMath math="b/c^2 = \tau" /> である。Theorem 1.5-1 (2) により、曲率 <InlineMath math="\kappa" />、捩率 <InlineMath math="\tau" /> が共に定数の曲線は、すべて、この常螺旋と合同である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-4 (平面曲線の場合)">
                <p><InlineMath math="\tau \equiv 0" /> で <InlineMath math="\kappa" /> が定数 <InlineMath math="k > 0" /> の曲線は、半径 <InlineMath math="1/k" /> の円と合同である。実際、円は <InlineMath math="\kappa = k" />、<InlineMath math="\tau = 0" /> を満たし、一意性が適用できる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="基本定理の意味と曲面論との対比">
                <p>基本定理は、曲線の形が、2 つの関数 <InlineMath math="\kappa(s), \tau(s)" /> という「内的な」データに完全に集約されることを述べています。曲率と捩率の組は、曲線の合同類の完全な不変量です。注意すべき点は、<InlineMath math="\kappa > 0" /> の仮定が、フルネ標構を定めるために必要であることです（<InlineMath math="\kappa = 0" /> となる点では主法線ベクトルが定まりません）。第 2 章以降の曲面論でも、似た問題を考えます。すなわち、第一基本形式と第二基本形式を与えれば、曲面が（剛体運動を除いて）定まるか、という問いです。その答え（ボネの定理）には、第 5 章のガウス方程式とコダッチ方程式が、両立条件として現れます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「曲線の基本定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.6 では「平面閉曲線の大域的性質」を扱います。
            </p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>剛体運動 <InlineMath math="x \mapsto Ax + v" />（<InlineMath math="A \in SO(3)" />）は、曲率と捩率を変えない（Proposition 1.5-1）。</li>
                    <li>曲線の基本定理: <InlineMath math="\kappa > 0" /> と <InlineMath math="\tau" /> を与えると、弧長パラメータ付き曲線が剛体運動を除いて一意に存在する（Theorem 1.5-1）。</li>
                    <li>証明は、フルネ＝セレの公式を線形常微分方程式とみなして行う。定数の <InlineMath math="\kappa, \tau" /> からは、常螺旋が得られる（Example 1.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
