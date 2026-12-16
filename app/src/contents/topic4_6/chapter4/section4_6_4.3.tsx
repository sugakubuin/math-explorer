import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function FlowsOfVectorFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ベクトル場を速度の場とみると、各点から出発する粒子の運動が定まります。その軌跡が積分曲線、全体をまとめた時間発展がフローです。数学的には、常微分方程式の解の理論を多様体の上で行います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ベクトル場を風の流れと考えると、粒子を置けば流れに沿って動いていきます。微分方程式の解の理論を使うと、この運動が局所的に一意に定まります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">解の初期値への依存</h2>
            <p className="leading-relaxed">常微分方程式の基本定理は、解の存在と一意性を保証します。フローを扱うには、解が初期値にも滑らかに依存することが必要です。まず、パラメータをもつ線形方程式を調べます。以下、<InlineMath math="x" /> は <InlineMath math="\mathbb{R}^n" /> の閉球 <InlineMath math="W" /> を動くパラメータ、<InlineMath math="J = [-\varepsilon, \varepsilon]" /> とします。</p>

            <ContentBox type="lemma" title="Lemma 4.3-1 (パラメータをもつ線形方程式)">
                <p>行列値の <InlineMath math="A(t,x)" />、<InlineMath math="B(t,x)" /> と <InlineMath math="C(x)" /> が <InlineMath math="C^k" /> 級（<InlineMath math="k \ge 0" />）で、<InlineMath math="J \times W" /> 上 <InlineMath math="\|A\| \le L" />、<InlineMath math="L\varepsilon < 1" /> とする。このとき</p>
                <BlockMath math="\partial_tK = AK + B, \qquad K(0,x) = C(x)" />
                <p>の解 <InlineMath math="K" /> がただ1つあり、<InlineMath math="J \times \mathrm{int}\,W" /> で <InlineMath math="C^k" /> 級である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>写像 <InlineMath math="\displaystyle K \mapsto C + \int_0^t(AK + B)\,ds" /> は、<InlineMath math="J \times W" /> 上の連続関数の空間で定数 <InlineMath math="L\varepsilon" /> の縮小写像なので、連続な解がただ1つある（2-5 位相空間論 の Theorem 10.4-1）。<InlineMath math="k" /> に関する帰納法を行う。<InlineMath math="k \ge 1" /> とし、<InlineMath math="x_i" /> 方向について、方程式</p>
                <BlockMath math="\partial_tK_i = AK_i + (\partial_iA)K + \partial_iB" />
                <p>を初期値 <InlineMath math="\partial_iC" /> で解く。<InlineMath math="\Delta = K(t, x + he_i) - K(t,x) - hK_i(t,x)" /> は <InlineMath math="\partial_t\Delta = A\Delta + r" /> を満たし、<InlineMath math="A, B" /> の微分可能性と <InlineMath math="K" /> の連続性から <InlineMath math="r" /> と <InlineMath math="\Delta(0)" /> は一様に <InlineMath math="o(h)" /> である。グロンウォールの不等式（2-6 微分方程式I の Lemma 2.3-2）より <InlineMath math="\Delta = o(h)" />、すなわち <InlineMath math="\partial_iK = K_i" /> である。帰納法の仮定より <InlineMath math="K_i" /> は <InlineMath math="C^{k-1}" /> 級で、<InlineMath math="\partial_tK = AK + B" /> も <InlineMath math="C^{k-1}" /> 級なので、<InlineMath math="K" /> は <InlineMath math="C^k" /> 級である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">非線形の方程式の解の滑らかさは、この線形方程式に帰着します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (解の存在と滑らかな依存)">
                <p><InlineMath math="V \subset \mathbb{R}^n" /> を開集合、<InlineMath math="f : V \to \mathbb{R}^n" /> を滑らかとする。各 <InlineMath math="x_0 \in V" /> に、近傍 <InlineMath math="W_0" />、<InlineMath math="\varepsilon > 0" />、滑らかな <InlineMath math="\theta : (-\varepsilon,\varepsilon) \times W_0 \to V" /> で</p>
                <BlockMath math="\partial_t\theta = f(\theta), \qquad \theta(0,x) = x" />
                <p>を満たすものがある。初期値が同じ2つの解は、共通の定義区間で一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉球 <InlineMath math="\overline{B}(x_0, 2r) \subset V" /> 上で <InlineMath math="|f| \le m" />、<InlineMath math="\|Df\| \le L" /> とし、<InlineMath math="m\varepsilon \le r" />、<InlineMath math="L\varepsilon < 1" /> となる <InlineMath math="\varepsilon" /> をとる。<InlineMath math="W = \overline{B}(x_0, r)" /> とする。<InlineMath math="J \times W" /> から <InlineMath math="\overline{B}(x_0,2r)" /> への連続写像の空間で、<InlineMath math="\displaystyle u \mapsto x + \int_0^tf(u)\,ds" /> は縮小写像であり、不動点 <InlineMath math="\theta" /> が解である。2つの解の差は <InlineMath math="\displaystyle |\Delta(t)| \le L|\int_0^t|\Delta|\,ds|" /> を満たすので、グロンウォールの不等式より <InlineMath math="0" /> である（区間全体では、一致する時刻の集合が開かつ閉であることを使う）。同じ不等式から <InlineMath math="|\theta(t,x+h) - \theta(t,x)| \le e^{L\varepsilon}|h|" /> である。次に <InlineMath math="K" /> を <InlineMath math="\partial_tK = Df(\theta)K" />、<InlineMath math="K(0) = I" /> の解とする（Lemma 4.3-1）。<InlineMath math="\Delta = \theta(t,x+h) - \theta(t,x) - Kh" /> は <InlineMath math="\partial_t\Delta = Df(\theta)\Delta + o(|h|)" /> を満たすので <InlineMath math="\Delta = o(|h|)" />、すなわち <InlineMath math="D_x\theta = K" /> である。よって <InlineMath math="\theta" /> は <InlineMath math="C^1" /> 級である。<InlineMath math="\theta" /> が <InlineMath math="C^k" /> 級ならば <InlineMath math="Df(\theta)" /> も <InlineMath math="C^k" /> 級なので、Lemma 4.3-1 より <InlineMath math="D_x\theta = K" /> は <InlineMath math="C^k" /> 級、<InlineMath math="\partial_t\theta = f(\theta)" /> も <InlineMath math="C^k" /> 級で、<InlineMath math="\theta" /> は <InlineMath math="C^{k+1}" /> 級になる。<InlineMath math="W_0 = \mathrm{int}\,W" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解が初期値に滑らかに依存するという性質は、当たり前に見えて証明の必要な事実です。この性質があるので、流れに沿った変形を、微分同相写像として使うことができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">積分曲線とフロー</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (積分曲線)">
                <p>曲線 <InlineMath math="\gamma : I \to M" /> がすべての <InlineMath math="t \in I" /> で</p>
                <BlockMath math="\gamma'(t) = X_{\gamma(t)}" />
                <p>を満たすとき、<InlineMath math="\gamma" /> をベクトル場 <InlineMath math="X" /> の<b>積分曲線（integral curve）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (回転の積分曲線)">
                <p><InlineMath math="X = -y\,\partial/\partial x + x\,\partial/\partial y" /> の積分曲線は <InlineMath math="x' = -y" />、<InlineMath math="y' = x" /> の解で、<InlineMath math="(x_0,y_0)" /> を通るものは、原点中心の円周上の角速度 <InlineMath math="1" /> の回転である。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>回転の積分曲線。</>}>
                <Fig4_3_1 />
            </Figure>
            <p className="leading-relaxed">座標で書けば <InlineMath math="x' = X(x)" /> という方程式なので、Theorem 4.3-1 より、各点を通る積分曲線が局所的に存在し、一意です。多様体はハウスドルフなので、2つの積分曲線が一致する時刻の集合は閉集合でもあり、共通の区間全体で一致します。したがって、<InlineMath math="p" /> を時刻 <InlineMath math="0" /> で通る積分曲線をすべて合わせた、最大の定義区間 <InlineMath math="I_p" /> をもつ解がただ1つあります。</p>

            <ContentBox type="definition" title="Definition 4.3-2 (フロー)">
                <p><InlineMath math="D = \{(t,p) \mid t \in I_p\}" /> とし、<InlineMath math="\theta(t,p)" /> を、<InlineMath math="p" /> から出発する最大積分曲線の時刻 <InlineMath math="t" /> の点とする。<InlineMath math="\theta : D \to M" /> を <InlineMath math="X" /> の<b>フロー（flow）</b>という。<InlineMath math="\theta_t(p) = \theta(t,p)" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (平行移動と拡大)">
                <p><InlineMath math="\mathbb{R}^n" /> の定ベクトル場 <InlineMath math="X = a" /> のフローは <InlineMath math="\theta_t(p) = p + ta" /> である。<InlineMath math="X_p = p" /> のフローは <InlineMath math="\theta_t(p) = e^tp" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">フローは、全体として滑らかな写像になります。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (フローの基本定理)">
                <p><InlineMath math="D" /> は <InlineMath math="\mathbb{R} \times M" /> の開集合で、<InlineMath math="\theta" /> は滑らかである。また右辺が定義されるとき、次が成り立つ。</p>
                <BlockMath math="\theta_s(\theta_t(p)) = \theta_{s+t}(p)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>群の性質は、<InlineMath math="s \mapsto \theta_{s+t}(p)" /> が <InlineMath math="\theta_t(p)" /> を通る積分曲線であることと一意性による。<InlineMath math="(t_0,p_0) \in D" />、<InlineMath math="t_0 \ge 0" /> とする。コンパクト集合 <InlineMath math="C = \theta([0,t_0], p_0)" /> の各点に Theorem 4.3-1 の局所フローがあり、有限個で覆えば、<InlineMath math="C" /> の近傍 <InlineMath math="O" /> と共通の <InlineMath math="\varepsilon" /> の上で滑らかな局所フロー <InlineMath math="h_s" /> を得る（重なりでは一意性により一致する）。<InlineMath math="t_0/N < \varepsilon" /> となる <InlineMath math="N" /> をとると、<InlineMath math="(t,p)" /> が <InlineMath math="(t_0,p_0)" /> に近いとき</p>
                <BlockMath math="\theta(t,p) = h_{t/N} \circ \cdots \circ h_{t/N}(p) \quad (N \text{回})" />
                <p>で、途中の点は連続性により <InlineMath math="O" /> にとどまる。右辺は滑らかである。<InlineMath math="t_0 < 0" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">フローは、時刻をパラメータとする写像の族で、時間を続けて進めると合成になります。この群の性質が、以後のリー微分の計算で何度も使われます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">完備なベクトル場</h2>

            <ContentBox type="definition" title="Definition 4.3-3 (完備ベクトル場)">
                <p><InlineMath math="D = \mathbb{R} \times M" />、すなわちすべての積分曲線が全時刻で定義されるベクトル場を<b>完備（complete）</b>という。このとき <InlineMath math="\theta_t" /> は微分同相写像の<b>1パラメータ変換群</b>をなす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (有限時間で飛び去る解)">
                <p><InlineMath math="\mathbb{R}" /> の <InlineMath math="X = x^2\,\partial/\partial x" /> の積分曲線は <InlineMath math="x(t) = x_0/(1 - x_0t)" /> である。<InlineMath math="x_0 > 0" /> では <InlineMath math="t = 1/x_0" /> で発散するので、完備でない。</p>
            </ContentBox>
            <p className="leading-relaxed">どんなときに完備になるかを調べます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (完備性の判定)">
                <p>台がコンパクトなベクトル場は完備である。とくにコンパクト多様体のベクトル場は完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>台を <InlineMath math="C" /> とする。<InlineMath math="C" /> の点を有限個の局所フローで覆うと、共通の <InlineMath math="\varepsilon > 0" /> で、<InlineMath math="C" /> の近傍の点の解が <InlineMath math="|t| < \varepsilon" /> で存在する。台の外の点の解は定値で全時刻に存在する。よってすべての点の解が <InlineMath math="|t| < \varepsilon" /> で存在し、群の性質で繰り返しつなげば全時刻に延びる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、零でない点の近くでは、ベクトル場はいつも同じ形に見えることを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-3 (直線化定理)">
                <p><InlineMath math="X_p \ne 0" /> ならば、<InlineMath math="p" /> の近くの局所座標で次の形になるものがある。</p>
                <BlockMath math="X = \frac{\partial}{\partial x^1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> が原点で <InlineMath math="X_p = \partial/\partial x^1" /> となる座標をとる。<InlineMath math="\Phi(t, a^2, \ldots, a^n) = \theta_t(0, a^2, \ldots, a^n)" /> の原点での微分は恒等写像なので、Theorem 3.1-1 より局所微分同相である。群の性質より <InlineMath math="d\Phi(\partial/\partial t) = X" /> なので、<InlineMath math="\Phi^{-1}" /> を座標にすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="力学系としての見方">
                <p>フローは、時間が連続に進む力学系そのものです。平衡点の安定性は、常微分方程式の基本的な話題です。多様体の上では、周期軌道や回帰性といった大域的な性質が、空間の位相と深く関係します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>常微分方程式の解は、初期値に滑らかに依存する（Theorem 4.3-1）。</li>
                    <li>ベクトル場は、開集合上の滑らかなフローを定める（Theorem 4.3-2）。</li>
                    <li>コンパクト多様体のベクトル場は完備である（Proposition 4.3-1）。</li>
                    <li>零でない点の近くでは、ベクトル場は直線化できる（Theorem 4.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
