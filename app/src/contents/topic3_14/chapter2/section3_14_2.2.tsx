import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TangentPlaneAndNormalVector() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                曲線に接線があるように、曲面には接平面があります。この節では、曲面上の曲線の速度ベクトルとして接ベクトルを定め、それらの全体が、偏微分ベクトル <InlineMath math="\sigma_u, \sigma_v" /> の張る平面になることを示します。さらに、この平面に直交する単位法ベクトルを定義し、グラフや等位面での表示を求めます。以下、<InlineMath math="S" /> は正則曲面、<InlineMath math="\sigma: U \to S" /> は正則な局所座標とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">接ベクトルと接平面</h2>

            <p className="leading-relaxed">
                曲面上を動く曲線の速度ベクトルを、接ベクトルと呼びます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (接ベクトルと接平面)">
                <p>点 <InlineMath math="p \in S" /> に対し、<InlineMath math="C^\infty" /> 級曲線 <InlineMath math="\gamma: (-\varepsilon, \varepsilon) \to S" /> で <InlineMath math="\gamma(0) = p" /> となるものの速度ベクトル <InlineMath math="\gamma'(0)" /> を、<InlineMath math="p" /> における<b>接ベクトル（tangent vector）</b>という。接ベクトル全体の集合を、<InlineMath math="p" /> における<b>接平面（tangent plane）</b>といい、<InlineMath math="T_pS" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (球面の接ベクトル)">
                <p>単位球面 <InlineMath math="S^2" /> 上の点 <InlineMath math="p = (0, 0, 1)" /> を通る曲線 <InlineMath math="\gamma(t) = (\sin t, 0, \cos t)" /> は、<InlineMath math="S^2" /> 上にあり、<InlineMath math="\gamma'(0) = (1, 0, 0)" /> は <InlineMath math="p" /> における接ベクトルである。同様に、<InlineMath math="(0, \sin t, \cos t)" /> から <InlineMath math="(0, 1, 0)" /> も接ベクトルである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                接ベクトルの全体は、2 つの偏微分ベクトルが張る平面になります。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 2.2-1 (<InlineMath math="T_pS" /> は <InlineMath math="\sigma_u, \sigma_v" /> が張る平面)</span>}>
                <p><InlineMath math="p = \sigma(u_0, v_0)" /> とするとき、</p>
                <BlockMath math="T_pS = \mathrm{span}\{\sigma_u(u_0, v_0),\ \sigma_v(u_0, v_0)\}" />
                <p>が成り立つ。特に、<InlineMath math="T_pS" /> は 2 次元ベクトル空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma(t) = \sigma(u(t), v(t))" />（<InlineMath math="(u(0), v(0)) = (u_0, v_0)" />）とすると、連鎖律により、</p>
                <BlockMath math="\gamma'(0) = u'(0)\,\sigma_u + v'(0)\,\sigma_v" />
                <p>であるから、<InlineMath math="\gamma'(0) \in \mathrm{span}\{\sigma_u, \sigma_v\}" /> である。ただし、<InlineMath math="S" /> 上の任意の曲線は、<InlineMath math="\sigma" /> が同相写像であるから、この形に書ける（<InlineMath math="\sigma^{-1} \circ \gamma" /> が滑らかであることは、Theorem 2.3-1 と同様に示される）。</p>
                <p className="mt-4">逆に、<InlineMath math="a\sigma_u + b\sigma_v" /> が与えられたとき、<InlineMath math="\gamma(t) = \sigma(u_0 + at, v_0 + bt)" /> は <InlineMath math="S" /> 上の曲線で、<InlineMath math="\gamma'(0) = a\sigma_u + b\sigma_v" /> である。<InlineMath math="\sigma_u, \sigma_v" /> は 1 次独立であるから、次元は <InlineMath math="2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.2-2 (グラフの接平面)">
                <p>グラフ <InlineMath math="z = f(u, v)" /> では、<InlineMath math="\sigma_u = (1, 0, f_u)" />、<InlineMath math="\sigma_v = (0, 1, f_v)" /> であるから、点 <InlineMath math="(u_0, v_0, f(u_0, v_0))" /> での接平面（原点を通る形）は、</p>
                <BlockMath math="T_pS = \{(x, y, z) : z = f_u(u_0, v_0)\,x + f_v(u_0, v_0)\,y\}" />
                <p>である。放物面 <InlineMath math="z = u^2 + v^2" /> の点 <InlineMath math="(1, 0, 1)" /> では、<InlineMath math="z = 2x" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単位法ベクトル</h2>

            <p className="leading-relaxed">
                接平面に直交する単位ベクトルを、曲面の向きを表すものとして用います。
            </p>

            <ContentBox type="definition" title="Definition 2.2-2 (単位法ベクトル)">
                <p>正則曲面片 <InlineMath math="\sigma(u, v)" /> に対し、</p>
                <BlockMath math="N = \frac{\sigma_u \times \sigma_v}{|\sigma_u \times \sigma_v|}" />
                <p>を、<b>単位法ベクトル（unit normal vector）</b>という。<InlineMath math="N" /> は <InlineMath math="T_pS" /> に直交する単位ベクトルである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (球面とグラフの単位法ベクトル)">
                <p>半径 <InlineMath math="r" /> の球面の球面座標では、Example 2.1-2 により、</p>
                <BlockMath math="N = (\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta) = \frac{1}{r}\,\sigma" />
                <p>で、外向きの単位法ベクトルである。グラフ <InlineMath math="z = f(u, v)" /> では、</p>
                <BlockMath math="N = \frac{(-f_u, -f_v, 1)}{\sqrt{1 + f_u^2 + f_v^2}}" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                等位面 <InlineMath math="F = c" /> では、法ベクトルを、局所座標を使わずに、勾配ベクトルから求められます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (等位面の法ベクトル)">
                <p><InlineMath math="S = F^{-1}(c)" />（<InlineMath math="\nabla F \ne 0" />）の点 <InlineMath math="p" /> で、単位法ベクトルは、</p>
                <BlockMath math="N = \pm\frac{\nabla F(p)}{|\nabla F(p)|}" />
                <p>で与えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v \in T_pS" /> を、<InlineMath math="S" /> 上の曲線 <InlineMath math="\gamma" /> の速度ベクトル <InlineMath math="\gamma'(0)" /> とする。<InlineMath math="F(\gamma(t)) = c" /> を <InlineMath math="t = 0" /> で微分すると、連鎖律により <InlineMath math="\langle \nabla F(p), v \rangle = 0" /> を得る。したがって、<InlineMath math="\nabla F(p)" /> は <InlineMath math="T_pS" /> に直交する。<InlineMath math="T_pS" /> は 2 次元であるから、その直交補空間は 1 次元で、<InlineMath math="\nabla F(p) \ne 0" /> を単位化したものが、<InlineMath math="N" /> に符号を除いて一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.2-4 (楕円面の法ベクトル)">
                <p>楕円面 <InlineMath math="F = x^2/a^2 + y^2/b^2 + z^2/c^2 = 1" /> の点 <InlineMath math="p = (a, 0, 0)" /> では、<InlineMath math="\nabla F = (2/a, 0, 0)" /> で、<InlineMath math="N = \pm(1, 0, 0)" /> である。点 <InlineMath math="p" /> を通る接平面は、平面 <InlineMath math="x = a" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="法ベクトルの向きと向き付け可能性">
                <p>単位法ベクトル <InlineMath math="N" /> は、局所座標のとり方で、符号が変わる場合があります（§2.3 で調べます）。曲面全体にわたって、連続な単位法ベクトル場がとれるとき、曲面は<b>向き付け可能</b>であるといいます。球面、トーラス、グラフ、等位面は向き付け可能ですが、メビウスの帯は、1 周すると法ベクトルが逆向きになるため、向き付け不可能です。第 4 章以降の第二基本形式や、第 7 章のガウス＝ボンネの定理では、向きを 1 つ選んで議論します（ガウス曲率は、向きの選び方によりません）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「接平面と法ベクトル」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「パラメータ変換と構造の不変性」を扱います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>接平面 <InlineMath math="T_pS" /> は、<InlineMath math="\sigma_u, \sigma_v" /> が張る 2 次元ベクトル空間である（Proposition 2.2-1）。</li>
                    <li>単位法ベクトルは <InlineMath math="N = \sigma_u \times \sigma_v/|\sigma_u \times \sigma_v|" /> で、グラフや等位面では具体的に書ける（Definition 2.2-2、Proposition 2.2-2）。</li>
                    <li>法ベクトルの向きは、局所座標の選び方に依存しうる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
