import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function RegularSurfaceDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第 1 章では、空間内の曲線を、1 変数のベクトル値関数として調べました。第 2 章からは、空間内の曲面を調べます。曲面は、平面の開集合から空間への滑らかな写像（パラメータ表示）の像として表され、その微分が「つぶれない」ことを要求して、正則性を定めます。この節では、曲面片と正則性、そして正則曲面の定義を述べ、グラフや等位面が正則曲面になる条件を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータ表示と正則性</h2>

            <p className="leading-relaxed">
                まず、曲面の最小単位として、平面の開集合から空間への写像を考えます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (パラメータ表示された曲面片)">
                <p><InlineMath math="U \subset \mathbb{R}^2" /> を開集合とする。<InlineMath math="C^\infty" /> 級写像</p>
                <BlockMath math="\sigma: U \to \mathbb{R}^3, \qquad (u, v) \mapsto \sigma(u, v)" />
                <p>を、<b>パラメータ表示された曲面片（parametrized surface patch）</b>といい、<InlineMath math="(u, v)" /> を<b>パラメータ</b>という。偏微分を <InlineMath math="\sigma_u = \partial\sigma/\partial u" />、<InlineMath math="\sigma_v = \partial\sigma/\partial v" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (平面と球面のパラメータ表示)">
                <p>平面は、<InlineMath math="\sigma(u, v) = p + uA + vB" />（<InlineMath math="p, A, B \in \mathbb{R}^3" />）で表される。この場合、<InlineMath math="\sigma_u = A" />、<InlineMath math="\sigma_v = B" /> である。半径 <InlineMath math="r" /> の球面は、球面座標</p>
                <BlockMath math="\sigma(\theta, \varphi) = (r\sin\theta\cos\varphi,\ r\sin\theta\sin\varphi,\ r\cos\theta)" />
                <p>で、<InlineMath math="U = (0, \pi) \times (0, 2\pi)" /> 上にパラメータ表示される。この像は、球面から 1 つの子午線（経線）の半円を除いたものである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                微分幾何では、写像のヤコビ行列の階数が 2 であること（像がつぶれないこと）を要求します。これを、正則性といいます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (正則な曲面片)">
                <p>曲面片 <InlineMath math="\sigma: U \to \mathbb{R}^3" /> が、点 <InlineMath math="(u, v) \in U" /> で<b>正則（regular）</b>であるとは、</p>
                <BlockMath math="\sigma_u(u, v) \times \sigma_v(u, v) \ne 0" />
                <p>が成り立つことをいう。<InlineMath math="U" /> のすべての点で正則であるとき、<InlineMath math="\sigma" /> を<b>正則曲面片</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (球面は正則、円錐は頂点で非正則)">
                <p>球面の <InlineMath math="\sigma(\theta, \varphi)" /> では、<InlineMath math="\sigma_\theta = r(\cos\theta\cos\varphi, \cos\theta\sin\varphi, -\sin\theta)" />、<InlineMath math="\sigma_\varphi = r(-\sin\theta\sin\varphi, \sin\theta\cos\varphi, 0)" /> で、外積を計算すると、</p>
                <BlockMath math="\sigma_\theta \times \sigma_\varphi = r^2\sin\theta\,(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta)" />
                <p>である。この大きさは <InlineMath math="r^2\sin\theta" /> で、<InlineMath math="0 < \theta < \pi" /> では <InlineMath math="0" /> でない。したがって、球面座標は正則である。</p>
                <p>一方、円錐 <InlineMath math="\sigma(u, v) = (u\cos v, u\sin v, u)" /> では、<InlineMath math="\sigma_u \times \sigma_v = (-u\cos v, -u\sin v, u)" /> で、<InlineMath math="u = 0" />（頂点）で <InlineMath math="0" /> になり、正則でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正則性の条件は、2 つの偏微分ベクトルが 1 次独立であることと同値です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (正則性の同値条件)">
                <p>曲面片 <InlineMath math="\sigma" /> について、点 <InlineMath math="(u, v)" /> で次の 3 つは同値である。</p>
                <p>(1) <InlineMath math="\sigma_u \times \sigma_v \ne 0" />。</p>
                <p>(2) <InlineMath math="\sigma_u, \sigma_v" /> が 1 次独立である。</p>
                <p>(3) ヤコビ行列 <InlineMath math="D\sigma = (\sigma_u\ \sigma_v)" />（<InlineMath math="3 \times 2" /> 行列）の階数が <InlineMath math="2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) と (3) は、行列の階数が、列ベクトルのうち 1 次独立なものの最大個数に等しいことから従う。(1) と (2) の同値は、ラグランジュの恒等式</p>
                <BlockMath math="|\sigma_u \times \sigma_v|^2 = |\sigma_u|^2|\sigma_v|^2 - \langle \sigma_u, \sigma_v \rangle^2" />
                <p>による。右辺が <InlineMath math="0" /> であることは、コーシー・シュワルツの不等式の等号成立、すなわち <InlineMath math="\sigma_u, \sigma_v" /> が 1 次従属であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この同値条件を使って、トーラスのパラメータ表示の正則性を確かめてみましょう。
            </p>

            <ContentBox type="example" title="Example 2.1-3 (トーラスのパラメータ表示)">
                <p><InlineMath math="R > r > 0" /> として、</p>
                <BlockMath math="\sigma(u, v) = \bigl((R + r\cos u)\cos v,\ (R + r\cos u)\sin v,\ r\sin u\bigr)" />
                <p>を考える。<InlineMath math="\sigma_u = r(-\sin u\cos v, -\sin u\sin v, \cos u)" />、<InlineMath math="\sigma_v = (R + r\cos u)(-\sin v, \cos v, 0)" /> で、<InlineMath math="\langle \sigma_u, \sigma_v \rangle = 0" />、<InlineMath math="|\sigma_u| = r" />、<InlineMath math="|\sigma_v| = R + r\cos u" /> である。直交する 2 つのベクトルの外積の大きさは、長さの積であるから、</p>
                <BlockMath math="|\sigma_u \times \sigma_v| = r(R + r\cos u) > 0" />
                <p>となり、<InlineMath math="\sigma" /> は正則である。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>トーラス（<InlineMath math="R=2,\,r=0.8" /> の場合）の座標曲線。</>}>
                <Fig2_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則曲面の定義と例</h2>

            <p className="leading-relaxed">
                球面のように、1 つのパラメータ表示では全体を覆えない曲面もあります。そこで、各点のまわりで正則曲面片になっている集合を、正則曲面と定めます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-3 (正則曲面)">
                <p>部分集合 <InlineMath math="S \subset \mathbb{R}^3" /> が<b>正則曲面（regular surface）</b>であるとは、各点 <InlineMath math="p \in S" /> に対し、<InlineMath math="p" /> の <InlineMath math="\mathbb{R}^3" /> における開近傍 <InlineMath math="W" /> と、次の性質をもつ正則な曲面片 <InlineMath math="\sigma: U \to \mathbb{R}^3" /> が存在することをいう。</p>
                <p>(1) <InlineMath math="\sigma(U) = S \cap W" /> である。</p>
                <p>(2) <InlineMath math="\sigma: U \to S \cap W" /> は同相写像である（逆写像が連続）。</p>
                <p>このような <InlineMath math="\sigma" /> を、<InlineMath math="p" /> のまわりの<b>局所座標（局所パラメータ表示）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 (球面は正則曲面)">
                <p>単位球面 <InlineMath math="S^2 = \{x^2 + y^2 + z^2 = 1\}" /> は、6 つの局所座標で覆われる。たとえば、<InlineMath math="z > 0" /> の部分は <InlineMath math="\sigma(u, v) = (u, v, \sqrt{1 - u^2 - v^2})" />（<InlineMath math="u^2 + v^2 < 1" />）で表され、逆写像は射影 <InlineMath math="(x, y, z) \mapsto (x, y)" /> で連続である。<InlineMath math="z < 0" />、<InlineMath math="x \gtrless 0" />、<InlineMath math="y \gtrless 0" /> の部分も同様である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                関数のグラフは、最も基本的な正則曲面です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (グラフは正則曲面)">
                <p><InlineMath math="U \subset \mathbb{R}^2" /> を開集合、<InlineMath math="f: U \to \mathbb{R}" /> を <InlineMath math="C^\infty" /> 級関数とする。グラフ <InlineMath math="S = \{(u, v, f(u, v))\}" /> は正則曲面で、<InlineMath math="\sigma(u, v) = (u, v, f(u, v))" /> は全体を覆う局所座標である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma_u = (1, 0, f_u)" />、<InlineMath math="\sigma_v = (0, 1, f_v)" /> で、外積は <InlineMath math="\sigma_u \times \sigma_v = (-f_u, -f_v, 1)" /> であり、第 3 成分が <InlineMath math="1" /> であるから、<InlineMath math="0" /> でない。また、<InlineMath math="\sigma" /> の逆写像は射影 <InlineMath math="(x, y, z) \mapsto (x, y)" /> で連続であるから、<InlineMath math="\sigma: U \to S" /> は同相写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.1-5 (放物面)">
                <p>放物面 <InlineMath math="z = u^2 + v^2" /> では <InlineMath math="f = u^2 + v^2" /> で、<InlineMath math="\sigma_u \times \sigma_v = (-2u, -2v, 1)" /> である。この大きさは <InlineMath math="\sqrt{1 + 4u^2 + 4v^2} \ge 1" /> で、確かに <InlineMath math="0" /> でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                曲面は、方程式 <InlineMath math="F = c" /> の解集合としても与えられます。その場合、勾配が消えないことが、正則曲面である条件になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-3 (等位面は正則曲面)">
                <p><InlineMath math="W \subset \mathbb{R}^3" /> を開集合、<InlineMath math="F: W \to \mathbb{R}" /> を <InlineMath math="C^\infty" /> 級関数とする。<InlineMath math="S = F^{-1}(c)" /> のすべての点で <InlineMath math="\nabla F \ne 0" /> であるとき、<InlineMath math="S" /> は正則曲面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p \in S" /> をとる。<InlineMath math="\nabla F(p) \ne 0" /> であるから、座標を入れ替えて <InlineMath math="F_z(p) \ne 0" /> とできる。陰関数定理により、<InlineMath math="p" /> の近傍 <InlineMath math="W'" /> で、<InlineMath math="S \cap W'" /> は、ある <InlineMath math="C^\infty" /> 級関数 <InlineMath math="z = f(x, y)" /> のグラフと一致する。Proposition 2.1-2 により、これは正則曲面片である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.1-6 (単一葉双曲面)">
                <p><InlineMath math="F(x, y, z) = x^2 + y^2 - z^2" /> とする。<InlineMath math="S = F^{-1}(1)" /> 上では、<InlineMath math="\nabla F = 2(x, y, -z)" /> で、原点は <InlineMath math="S" /> に含まれないから <InlineMath math="\nabla F \ne 0" /> である。したがって、<InlineMath math="S" /> は正則曲面である。一方、<InlineMath math="F^{-1}(0)" />（円錐）は、原点で <InlineMath math="\nabla F = 0" /> で、この定理は適用できない。実際、Example 2.1-2 のように、円錐は頂点で正則でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="正則性と同相条件の役割">
                <p>正則性の条件 <InlineMath math="\sigma_u \times \sigma_v \ne 0" /> は、像が接平面を、きちんと 2 次元的に定めるために必要です。たとえば、円錐の頂点や、<InlineMath math="(u^2, u^3, v)" /> のような尖った曲面では、接平面が定まりません。また、同相条件（Definition 2.1-3 (2)）は、曲面が自分自身と交差したり、不自然につながったりすることを排除します。たとえば、「8 の字」を延ばした曲面は、交差点の近くで、パラメータ表示の逆写像が連続になりません。この 2 つの条件により、曲面上で、微分や積分が矛盾なく行えます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「正則曲面の定義」を学びました。大切な点を次に整理します。続く §2.2 では「接平面と法ベクトル」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲面片 <InlineMath math="\sigma: U \to \mathbb{R}^3" /> が正則であるとは <InlineMath math="\sigma_u \times \sigma_v \ne 0" />（偏微分が 1 次独立）であることである（Definition 2.1-2、Proposition 2.1-1）。</li>
                    <li>正則曲面は、各点のまわりで正則かつ同相な局所座標をもつ集合である（Definition 2.1-3）。</li>
                    <li>関数のグラフと、勾配が消えない等位面は、正則曲面である（Proposition 2.1-2、Proposition 2.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
