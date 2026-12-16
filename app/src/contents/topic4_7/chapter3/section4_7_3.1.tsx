import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_3, Fig3_1_5 } from '../figures/Figures';

export default function GeodesicEquation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ユークリッド空間の直線は、加速度が <InlineMath math="0" /> の曲線です。曲がった空間でも、「加速度が <InlineMath math="0" />」という条件を接続で定式化すれば、直線の類似物が得られます。これが測地線です。本節では、測地線を定義し、その方程式を導き、初期値に対して一意的に存在することを示します。球面の大円や双曲平面の半円が、測地線の例になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地線の定義</h2>
            <p className="leading-relaxed">曲線 <InlineMath math="\gamma" /> の速度ベクトル <InlineMath math="\gamma'" /> は、<InlineMath math="\gamma" /> に沿うベクトル場です。これを曲線自身に沿って共変微分したものが、加速度です。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (測地線)">
                <p>リーマン多様体 <InlineMath math="(M,g)" /> の滑らかな曲線 <InlineMath math="\gamma : I \to M" /> が、レビ＝チビタ接続に関して</p>
                <BlockMath math="\frac{D\gamma'}{dt} = 0" />
                <p>を満たすとき、<InlineMath math="\gamma" /> を<b>測地線（geodesic）</b>という。局所座標では、次の<b>測地線方程式（geodesic equation）</b>と同値である。</p>
                <BlockMath math="\ddot\gamma^k + \sum_{i,j}\Gamma^k_{ij}(\gamma)\,\dot\gamma^i\dot\gamma^j = 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (ユークリッド空間)">
                <p><InlineMath math="\mathbb{R}^n" /> ではクリストッフェル記号がすべて <InlineMath math="0" /> なので、測地線方程式は <InlineMath math="\ddot\gamma^k = 0" /> で、解は <InlineMath math="\gamma(t) = p + tv" />、すなわち等速直線運動である。</p>
            </ContentBox>
            <p className="leading-relaxed">測地線は、一定の速さで進む曲線です。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (測地線の速さは一定)">
                <p>測地線 <InlineMath math="\gamma" /> の速さ <InlineMath math="|\gamma'|" /> は一定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>レビ＝チビタ接続は計量的なので、Proposition 2.2-2 の証明で示した式より</p>
                <BlockMath math="\frac{d}{dt}\,g(\gamma',\gamma') = 2\,g\!\left(\frac{D\gamma'}{dt},\gamma'\right) = 0" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">球面と上半平面で、測地線方程式を実際に確かめます。クリストッフェル記号は Example 2.3-2 と Example 2.3-3 のものです。</p>

            <ContentBox type="example" title="Example 3.1-2 (球面の子午線と赤道)">
                <p><InlineMath math="S^2" /> の方程式は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} \ddot\theta - \sin\theta\cos\theta\,\dot\phi^2 &= 0, \\ \ddot\phi + 2\cot\theta\,\dot\theta\dot\phi &= 0 \end{aligned}" />
                <p>赤道 <InlineMath math="(\theta,\phi) = (\pi/2,t)" /> は、<InlineMath math="\cos(\pi/2) = 0" /> で第1式が、<InlineMath math="\dot\theta = 0" /> で第2式が成り立つ。子午線 <InlineMath math="(\theta,\phi) = (t,\phi_0)" /> も、<InlineMath math="\ddot\theta = 0" />、<InlineMath math="\dot\phi = 0" /> で成り立つ。一方、緯線 <InlineMath math="(\theta_0,t)" />（<InlineMath math="\theta_0 \ne \pi/2" />）では、第1式の左辺が <InlineMath math="-\sin\theta_0\cos\theta_0 \ne 0" /> なので測地線でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (上半平面の鉛直線と半円)">
                <p><InlineMath math="\mathbb{H}^2" /> の方程式は、Example 2.3-3 より次のとおりである。</p>
                <BlockMath math="\begin{aligned} \ddot x - \frac2y\,\dot x\dot y &= 0, \\ \ddot y + \frac1y\,\dot x^2 - \frac1y\,\dot y^2 &= 0 \end{aligned}" />
                <p>鉛直線 <InlineMath math="(x_0,e^t)" /> は、<InlineMath math="\dot x = 0" /> で第1式が成り立ち、<InlineMath math="e^t - e^{2t}/e^t = 0" /> で第2式が成り立つ。また半円 <InlineMath math="(a + R\tanh t,\ R/\cosh t)" /> は、<InlineMath math="\dot x = R/\cosh^2t" />、<InlineMath math="\dot y = -R\sinh t/\cosh^2t" /> から、第1式の両辺が <InlineMath math="-2R\sinh t/\cosh^3t" /> になり、第2式も代入して確かめられる。速さは <InlineMath math="\sqrt{\dot x^2 + \dot y^2}/y = 1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>上半平面の測地線。</>}>
                <Fig3_1_3 />
            </Figure>
            <p className="leading-relaxed">測地線方程式は2階の常微分方程式なので、位置と速度を与えれば、ただ1つの測地線が決まるはずです。次に、これを正確に述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地線の存在と一意性</h2>
            <p className="leading-relaxed">2階の方程式を1階の連立方程式に直すために、位置 <InlineMath math="x" /> と速度 <InlineMath math="\xi = \dot x" /> を合わせて、接束 <InlineMath math="TM" /> 上の点として扱います。すると測地線は、<InlineMath math="TM" /> 上のあるベクトル場の積分曲線として得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (測地線の存在・一意性・滑らかな依存)">
                <p>各 <InlineMath math="p \in M" />、<InlineMath math="v \in T_pM" /> に対し、<InlineMath math="\gamma(0) = p" />、<InlineMath math="\gamma'(0) = v" /> を満たす最大の測地線 <InlineMath math="\gamma_v : I_v \to M" /> がただ1つ存在する。ここで <InlineMath math="I_v" /> は <InlineMath math="0" /> を含む開区間である。さらに、集合 <InlineMath math="\{(t,v) : t \in I_v\} \subset \mathbb{R}\times TM" /> は開集合で、写像 <InlineMath math="(t,v) \mapsto \gamma_v(t)" /> は滑らかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>チャート <InlineMath math="U" /> に対し、<InlineMath math="TU" /> の座標を <InlineMath math="(x^k,\xi^k)" /> とし、次のベクトル場 <InlineMath math="G_U" /> を定める。</p>
                <BlockMath math="G_U = \sum_k\xi^k\frac{\partial}{\partial x^k} - \sum_{i,j,k}\Gamma^k_{ij}(x)\,\xi^i\xi^j\frac{\partial}{\partial\xi^k}" />
                <p>曲線 <InlineMath math="\gamma" /> が <InlineMath math="U" /> の中で測地線であることと、<InlineMath math="t \mapsto (\gamma(t),\gamma'(t))" /> が <InlineMath math="G_U" /> の積分曲線であることは同値である。測地線の条件 <InlineMath math="D\gamma'/dt = 0" /> は座標によらない（Proposition 2.1-3）ので、2つのチャートの重なりの上で、<InlineMath math="G_U" /> と <InlineMath math="G_V" /> は同じ積分曲線をもつ。各点 <InlineMath math="(p,v)" /> を通る積分曲線は、その点での接ベクトルを決めるので、<InlineMath math="G_U = G_V" /> である。したがって、<InlineMath math="TM" /> 全体の滑らかなベクトル場 <InlineMath math="G" /> が定まる。</p>
                <p>4-6 多様体論 の Theorem 4.3-2（フローの基本定理）より、<InlineMath math="G" /> の最大積分曲線は一意的で、フローの定義域は開集合で、フローは滑らかである。<InlineMath math="v \in TM" /> を通る積分曲線を <InlineMath math="t \mapsto (\gamma_v(t),\dot\gamma_v(t))" /> と書き、<InlineMath math="TM \to M" /> への射影をとったものが <InlineMath math="\gamma_v" /> である。積分曲線の第2成分が第1成分の速度になるので、積分曲線の一意性は測地線の一意性を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ベクトル場 <InlineMath math="G" /> のフローを<b>測地流（geodesic flow）</b>といいます。測地線は、速度を何倍かしても形が変わりません。この性質は、指数写像の定義（§3.3）で使います。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (測地線の再パラメータ化)">
                <p><InlineMath math="a \ne 0" /> に対し、<InlineMath math="\gamma_{av}(t) = \gamma_v(at)" /> が成り立つ。定義域は <InlineMath math="I_{av} = a^{-1}I_v" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma(t) = \gamma_v(at)" /> とおくと、<InlineMath math="\sigma' = a\gamma_v'(at)" /> で、<InlineMath math="D\sigma'/dt = a^2(D\gamma_v'/dt)(at) = 0" /> である。<InlineMath math="\sigma(0) = p" />、<InlineMath math="\sigma'(0) = av" /> なので、Theorem 3.1-1 の一意性より <InlineMath math="\sigma = \gamma_{av}" /> である。最大性から定義域も一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、延びない測地線を見ます。</p>

            <ContentBox type="example" title="Example 3.1-4 (延びない測地線)">
                <p><InlineMath math="M = \mathbb{R}^2\setminus\{0\}" /> の標準計量で、点 <InlineMath math="p = (1,0)" />、<InlineMath math="v = (-1,0)" /> の測地線は <InlineMath math="\gamma_v(t) = (1-t,0)" /> である。これは <InlineMath math="t = 1" /> で原点に達し、<InlineMath math="M" /> から出てしまう。したがって最大区間は <InlineMath math="I_v = (-\infty,1)" /> で、<InlineMath math="\mathbb{R}" /> ではない。測地線が無限に延びるかどうかは、空間の「穴」の有無に関係する。これは §3.4 の完備性の主題である。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、測地線が等長写像で保たれることを示します。これにより、対称性のある空間の測地線を、座標計算なしで決定できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">等長写像と測地線</h2>
            <p className="leading-relaxed">局所等長写像は、レビ＝チビタ接続を保ちました（Corollary 2.2-1）。測地線は接続だけで決まる概念なので、同様に保たれます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-3 (等長写像は測地線を測地線に写す)">
                <p>局所等長写像 <InlineMath math="f : (M,g) \to (N,h)" /> と、<InlineMath math="M" /> の測地線 <InlineMath math="\gamma" /> に対し、<InlineMath math="f\circ\gamma" /> は <InlineMath math="N" /> の測地線である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma = f\circ\gamma" /> とおく。<InlineMath math="\gamma" /> に沿うベクトル場 <InlineMath math="V" /> に対し、<InlineMath math="D_t(df\,V) = df(D_tV)" /> を示す。<InlineMath math="V = Y\circ\gamma" /> と書ける局所的な場合、<InlineMath math="df\,V = (f_*Y)\circ\sigma" /> なので、Proposition 2.1-3 (3) と Corollary 2.2-1 より</p>
                <BlockMath math="\begin{aligned} D_t(df\,V) &= \nabla^h_{\sigma'}(f_*Y) = \nabla^h_{df\,\gamma'}(f_*Y) \\ &= df(\nabla^g_{\gamma'}Y) = df(D_tV) \end{aligned}" />
                <p>である。一般の <InlineMath math="V" /> は、座標ベクトル場の線形結合で書けるので、Proposition 2.1-3 (1)、(2) から従う。<InlineMath math="V = \gamma'" /> とすると <InlineMath math="\sigma' = df\,\gamma'" /> なので、<InlineMath math="D\sigma'/dt = df(D\gamma'/dt) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面の測地線は大円を見ます。</p>

            <ContentBox type="example" title="Example 3.1-5 (球面の測地線は大円)">
                <p>反射 <InlineMath math="\rho(x,y,z) = (x,y,-z)" /> は <InlineMath math="S^2" /> の等長変換である（Example 1.3-5）。赤道を単位速さで <InlineMath math="\gamma(t) = (\cos t,\sin t,0)" /> と表すと、<InlineMath math="\rho\circ\gamma = \gamma" /> なので、<InlineMath math="d\rho(\gamma') = \gamma'" /> である。<InlineMath math="A = D\gamma'/dt" /> とおくと、Proposition 3.1-3 の証明の式より <InlineMath math="d\rho(A) = A" /> である。点 <InlineMath math="\gamma(t)" /> で <InlineMath math="d\rho" /> が固定するベクトルは、<InlineMath math="T_{\gamma(t)}S^2 = \gamma(t)^\perp" /> の中で第3成分が <InlineMath math="0" /> のもの、すなわち <InlineMath math="\gamma'(t)" /> の定数倍だけである。よって <InlineMath math="A = \lambda\gamma'" /> である。一方、速さが一定なので <InlineMath math="g(A,\gamma') = \tfrac12\,\tfrac{d}{dt}|\gamma'|^2 = 0" /> で、<InlineMath math="\lambda = 0" />、すなわち <InlineMath math="A = 0" /> となり、赤道は測地線である。</p>
                <p>任意の点 <InlineMath math="p" /> と単位ベクトル <InlineMath math="v \in T_pS^2" /> に対し、<InlineMath math="O(3)" /> の元で赤道上の点と接ベクトルを <InlineMath math="(p,v)" /> に移すものがある。Proposition 3.1-3 より、その像の大円は測地線で、Theorem 3.1-1 の一意性より、<InlineMath math="S^2" /> の測地線は、一定の速さで進む大円にほかならない。</p>
            </ContentBox>

            <Figure label="Figure 3.1-2" caption={<>球面の大円。</>}>
                <Fig3_1_5 />
            </Figure>
            <p className="leading-relaxed">ここで、測地線の物理的な意味に触れておきます。</p>

            <ContentBox type="remark" title="測地線と自由粒子">
                <p>測地線は、「力を受けない粒子の運動」を、曲がった空間で表したものです。拘束された曲面の上を運動する質点は、面の法線方向の力だけを受けると、測地線に沿って等速で動きます。一般相対性理論では、重力は時空の曲がりとして表され、自由落下する粒子や光は、時空の測地線に沿って運動します。測地線が、最短の経路でもあることは §3.2 と §3.3 で示します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>測地線は <InlineMath math="D\gamma'/dt = 0" /> を満たす曲線で、速さは一定である（Definition 3.1-1、Proposition 3.1-1）。</li>
                    <li>位置と速度を与えると、最大の測地線がただ1つ存在し、初期値に滑らかに依存する（Theorem 3.1-1）。</li>
                    <li>等長写像は測地線を測地線に写し、球面の測地線は大円である（Proposition 3.1-3、Example 3.1-5）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
