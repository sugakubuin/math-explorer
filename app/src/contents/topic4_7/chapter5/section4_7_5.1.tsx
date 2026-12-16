import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SecondVariation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">測地線は、エネルギーの臨界点（1階微分が <InlineMath math="0" />）ですが、極小点とは限りません。極小かどうかは、2階微分で決まります。本節では、エネルギーの第2変分公式を導き、その2次形式（指数形式）の符号が、共役点の有無で決まることを示します。この結果が、第5章全体の出発点になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第2変分公式</h2>
            <p className="leading-relaxed">以下、<InlineMath math="\gamma : [0,b] \to M" /> を測地線とし、固定端点の変分 <InlineMath math="H(s,t)" />（Definition 3.2-1）を考えます。変分ベクトル場を <InlineMath math="V = \partial_sH(0,\cdot)" /> とし、<InlineMath math="V' = D_tV" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (第2変分公式)">
                <p>測地線 <InlineMath math="\gamma" /> の固定端点の変分 <InlineMath math="H" /> について、次が成り立つ。</p>
                <BlockMath math="\frac{d^2}{ds^2}\Big|_{s=0}E(c_s) = \int_0^b\Bigl(|V'|^2 - g\bigl(R(V,\gamma')\gamma',V\bigr)\Bigr)dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.2-1 の証明より、すべての <InlineMath math="s" /> で <InlineMath math="\displaystyle E'(s) = \int_0^bg(D_t\partial_sH,\partial_tH)\,dt" /> である。これをもう一度 <InlineMath math="s" /> で微分すると</p>
                <BlockMath math="\begin{aligned} E''(s) = \int_0^b\Bigl(&g(D_sD_t\partial_sH,\partial_tH) \\ &+ g(D_t\partial_sH,D_s\partial_tH)\Bigr)dt \end{aligned}" />
                <p>である。Lemma 4.4-1 より <InlineMath math="D_sD_t\partial_sH = D_tD_s\partial_sH + R(\partial_sH,\partial_tH)\partial_sH" /> である。<InlineMath math="s = 0" /> で、Lemma 3.2-1 より第2項は <InlineMath math="|V'|^2" /> である。第1項のうち <InlineMath math="A = D_s\partial_sH(0,t)" /> を使う部分は</p>
                <BlockMath math="\begin{aligned} &\int_0^bg(D_tA,\gamma')\,dt \\ &\quad = \sum_i\Bigl[g(A,\gamma')\Bigr]_{t_{i-1}}^{t_i} \\ &\quad \quad - \int_0^bg(A,D_t\gamma')\,dt \\ &\quad = 0 \end{aligned}" />
                <p>である。実際、<InlineMath math="A" /> は <InlineMath math="s \mapsto H(s,t_i)" /> の加速度なので、分点で左右から同じ値をとり、<InlineMath math="\gamma'" /> は連続なので、分点の寄与は打ち消し合う。端点では、<InlineMath math="H(s,0)" /> が定数なので <InlineMath math="A = 0" /> である。また、<InlineMath math="D_t\gamma' = 0" /> である。残りは <InlineMath math="g(R(V,\gamma')V,\gamma') = -g(R(V,\gamma')\gamma',V)" /> （Proposition 4.1-2 (2)）で、公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右辺は、変分の詳細ではなく、変分ベクトル場 <InlineMath math="V" /> だけで決まります。そこで、この2次形式を、独立に定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数形式</h2>
            <p className="leading-relaxed"><InlineMath math="\gamma" /> に沿う区分的に滑らかなベクトル場で、両端で <InlineMath math="0" /> になるものの全体を <InlineMath math="\mathcal{V}_0" /> と書きます。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (指数形式)">
                <p>測地線 <InlineMath math="\gamma : [0,b] \to M" /> に対し、<InlineMath math="V,W \in \mathcal{V}_0" /> の対称な双線形形式 <InlineMath math="I" /> を、次で定め、<b>指数形式（index form）</b>という。</p>
                <BlockMath math="I(V,W) = \int_0^b\Bigl(g(V',W') - g\bigl(R(V,\gamma')\gamma',W\bigr)\Bigr)dt" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (ユークリッド空間と球面)">
                <p><InlineMath math="\mathbb{R}^n" /> では <InlineMath math="I(V,V) = \int|V'|^2dt" /> で、<InlineMath math="V \in \mathcal{V}_0" /> が <InlineMath math="V' = 0" /> ならば <InlineMath math="V = 0" /> なので、<InlineMath math="V \ne 0" /> で <InlineMath math="I(V,V) > 0" /> である。</p>
                <p><InlineMath math="S^n" /> の単位速さの測地線 <InlineMath math="\gamma" /> で長さ <InlineMath math="b > \pi" /> のものと、平行な単位ベクトル場 <InlineMath math="E \perp \gamma'" /> に対し、<InlineMath math="V = \sin(\pi t/b)E" /> とおく。<InlineMath math="R(V,\gamma')\gamma' = V" /> なので、次のとおりである。</p>
                <BlockMath math="I(V,V) = \int_0^b\Bigl(\frac{\pi^2}{b^2}\cos^2\frac{\pi t}{b} - \sin^2\frac{\pi t}{b}\Bigr)dt = \frac b2\Bigl(\frac{\pi^2}{b^2} - 1\Bigr) < 0" />
            </ContentBox>
            <p className="leading-relaxed">指数形式の零空間は、ヤコビ場で与えられます。そのために、部分積分で第2変分を書き直します。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (指数形式の部分積分と零空間)">
                <p>(1) <InlineMath math="V,W \in \mathcal{V}_0" /> と、<InlineMath math="V" /> が滑らかな区間を分ける分点 <InlineMath math="0 < t_1 < \cdots < t_{k-1} < b" /> に対し、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} I(V,W) &= -\int_0^bg\bigl(V'' + R(V,\gamma')\gamma',W\bigr)dt \\ &\quad - \sum_{i=1}^{k-1}g\bigl(W(t_i),V'(t_i^+) - V'(t_i^-)\bigr) \end{aligned}" />
                <p>(2) <InlineMath math="W \in \mathcal{V}_0" /> が、すべての <InlineMath math="V \in \mathcal{V}_0" /> に対し <InlineMath math="I(V,W) = 0" /> を満たすことは、<InlineMath math="W" /> が <InlineMath math="\gamma" /> に沿う（滑らかな）ヤコビ場であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 各小区間で <InlineMath math="\int g(V',W')dt = [g(V',W)] - \int g(V'',W)dt" /> である。<InlineMath math="W" /> は連続で、両端で <InlineMath math="0" /> なので、分点での項が、公式の第2項になる。</p>
                <p>(2) <InlineMath math="W" /> がヤコビ場ならば、(1) で <InlineMath math="V \leftrightarrow W" /> の役割を入れ替えると（<InlineMath math="I" /> は対称）、<InlineMath math="W'' + R(W,\gamma')\gamma' = 0" /> と、<InlineMath math="W'" /> の連続性から、<InlineMath math="I(V,W) = 0" /> を得る。逆に、すべての <InlineMath math="V" /> で <InlineMath math="I(V,W) = 0" /> とする。<InlineMath math="W" /> の滑らかな小区間の内部で正、分点で <InlineMath math="0" /> となる関数 <InlineMath math="\varphi" /> に対し、<InlineMath math="V = \varphi\bigl(W'' + R(W,\gamma')\gamma'\bigr)" /> をとると、<InlineMath math="0 = -\int\varphi\,|W'' + R(W,\gamma')\gamma'|^2dt" /> で、各小区間でヤコビ方程式が成り立つ。次に、<InlineMath math="V(t_i) = W'(t_i^+) - W'(t_i^-)" /> となるような <InlineMath math="V" /> をとると、<InlineMath math="0 = -|W'(t_i^+) - W'(t_i^-)|^2" /> で、<InlineMath math="W'" /> は分点で連続である。ヤコビ方程式の解の一意性より、<InlineMath math="W" /> は全体で滑らかなヤコビ場である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特に、<InlineMath math="I" /> の零空間が <InlineMath math="0" /> でないことは、<InlineMath math="\gamma(b)" /> が <InlineMath math="\gamma(0)" /> の共役点であることと同値です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数形式と共役点</h2>
            <p className="leading-relaxed">共役点を過ぎると、測地線は最短でなくなります。逆に、共役点がなければ、指数形式は正定値です。まず、共役点を越える場合を調べます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (共役点を越えると負の方向がある)">
                <p>測地線 <InlineMath math="\gamma : [0,b] \to M" /> が、ある <InlineMath math="0 < t_0 < b" /> で <InlineMath math="\gamma(0)" /> の共役点 <InlineMath math="\gamma(t_0)" /> をもつならば、<InlineMath math="I(V,V) < 0" /> となる <InlineMath math="V \in \mathcal{V}_0" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J \not\equiv 0" /> を、<InlineMath math="J(0) = J(t_0) = 0" /> のヤコビ場とし、<InlineMath math="W = J" />（<InlineMath math="[0,t_0]" />）、<InlineMath math="W = 0" />（<InlineMath math="[t_0,b]" />）とおく。<InlineMath math="W \in \mathcal{V}_0" /> で、Proposition 5.1-1 (1) より <InlineMath math="I(W,W) = 0" /> である。<InlineMath math="J(t_0) = 0" /> かつ <InlineMath math="J \not\equiv 0" /> より <InlineMath math="J'(t_0) \ne 0" /> で、<InlineMath math="W'" /> は <InlineMath math="t_0" /> で飛ぶ。</p>
                <p>滑らかな <InlineMath math="V \in \mathcal{V}_0" /> を <InlineMath math="V(t_0) = -J'(t_0)" /> となるようにとる。Proposition 5.1-1 (1) を <InlineMath math="W" /> に適用して、<InlineMath math="I(V,W) = I(W,V) = -g\bigl(V(t_0),0 - J'(t_0)\bigr) = -|J'(t_0)|^2 < 0" /> を得る。したがって、小さい <InlineMath math="\varepsilon > 0" /> に対し</p>
                <BlockMath math="I(W+\varepsilon V,W+\varepsilon V) = 2\varepsilon\,I(W,V) + \varepsilon^2I(V,V) < 0" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆に、共役点が存在しなければ、指数形式は正定値です。証明では、<InlineMath math="\gamma(0)" /> から出るヤコビ場の基底を使います。</p>

            <ContentBox type="theorem" title="Theorem 5.1-3 (共役点がなければ指数形式は正定値)">
                <p>測地線 <InlineMath math="\gamma : [0,b] \to M" /> に、区間 <InlineMath math="(0,b]" /> で <InlineMath math="\gamma(0)" /> の共役点がないならば、<InlineMath math="V \in \mathcal{V}_0" />、<InlineMath math="V \ne 0" /> に対し <InlineMath math="I(V,V) > 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e_1,\ldots,e_n" /> を <InlineMath math="T_{\gamma(0)}M" /> の基底とし、<InlineMath math="J_i" /> を <InlineMath math="J_i(0) = 0" />、<InlineMath math="J_i'(0) = e_i" /> のヤコビ場とする。共役点がないので（Proposition 4.4-2）、<InlineMath math="t \in (0,b]" /> で <InlineMath math="J_1(t),\ldots,J_n(t)" /> は <InlineMath math="T_{\gamma(t)}M" /> の基底である。また、<InlineMath math="g(J_i',J_j) - g(J_i,J_j')" /> は、微分すると <InlineMath math="g(J_i'',J_j) - g(J_i,J_j'') = -g(R(J_i,\gamma')\gamma',J_j) + g(J_i,R(J_j,\gamma')\gamma') = 0" /> （Proposition 4.1-2 (4)）で、<InlineMath math="t = 0" /> で <InlineMath math="0" /> なので、常に <InlineMath math="0" /> である。</p>
                <p><InlineMath math="V \in \mathcal{V}_0" /> に対し、<InlineMath math="\displaystyle V = \sum_if_iJ_i" />（<InlineMath math="t \in (0,b]" />）と書く。<InlineMath math="f_i" /> は、分点を除いて滑らかで連続である。<InlineMath math="V(0) = 0" /> より、<InlineMath math="V(t) = tU(t)" /> と書けるので、<InlineMath math="f_i" /> は <InlineMath math="t \to 0" /> で有界である。</p>
                <p><InlineMath math="\displaystyle A = \sum_if_i'J_i" />、<InlineMath math="\displaystyle B = \sum_if_iJ_i'" /> とおくと、<InlineMath math="V' = A + B" /> である。<InlineMath math="J_i'' = -R(J_i,\gamma')\gamma'" /> と、上のヴロンスキアンの恒等式 <InlineMath math="g(J_j,J_i') = g(J_j',J_i)" /> より</p>
                <BlockMath math="\begin{aligned} \frac{d}{dt}\,g(V,B) &= g(V',B) + g(V,B') \\ &= 2g(A,B) + |B|^2 - g\bigl(R(V,\gamma')\gamma',V\bigr) \end{aligned}" />
                <p>である。したがって <InlineMath math="|V'|^2 - g(R(V,\gamma')\gamma',V) = |A|^2 + \frac{d}{dt}g(V,B)" /> で、区間 <InlineMath math="[\varepsilon,b]" /> で積分して、<InlineMath math="\varepsilon \to 0" /> とする（<InlineMath math="V(\varepsilon) \to 0" />、<InlineMath math="B" /> は有界、<InlineMath math="V(b) = 0" />、また分点で <InlineMath math="g(V,B)" /> は連続）と、次を得る。</p>
                <BlockMath math="I(V,V) = \int_0^b|A|^2dt \ge 0" />
                <p>等号なら、<InlineMath math="A = 0" /> すなわち <InlineMath math="f_i' = 0" /> で、<InlineMath math="V = \sum c_iJ_i" /> はヤコビ場である。<InlineMath math="V(b) = 0" /> で、<InlineMath math="b" /> は共役点でないので、<InlineMath math="V = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これらから、最短測地線が共役点をもつ位置について、次の結論が得られます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (最短測地線の指数形式は非負)">
                <p>測地線 <InlineMath math="\gamma : [0,b] \to M" /> が、端点を結ぶ曲線の中で最短ならば、すべての <InlineMath math="W \in \mathcal{V}_0" /> に対し <InlineMath math="I(W,W) \ge 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H(s,t) = \exp_{\gamma(t)}(sW(t))" /> は固定端点の変分で、各 <InlineMath math="s" /> で <InlineMath math="s \mapsto H(s,t)" /> が測地線なので、Theorem 5.1-1 の証明の <InlineMath math="A" /> は <InlineMath math="0" /> である。<InlineMath math="E'(0) = 0" /> で、<InlineMath math="E''(0) = I(W,W)" /> である。もし <InlineMath math="I(W,W) < 0" /> ならば、小さい <InlineMath math="s \ne 0" /> で <InlineMath math="E(c_s) < E(\gamma)" /> である。一方、Proposition 3.2-1 と、<InlineMath math="\gamma" /> の最短性（定速度）より <InlineMath math="2bE(c_s) \ge L(c_s)^2 \ge L(\gamma)^2 = 2bE(\gamma)" /> で矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、最短測地線と共役点を述べます。</p>

            <ContentBox type="corollary" title="Corollary 5.1-1 (最短測地線と共役点)">
                <p>測地線 <InlineMath math="\gamma : [0,b] \to M" /> が、端点を結ぶ曲線の中で最短ならば、<InlineMath math="\gamma(0)" /> の共役点は、<InlineMath math="\gamma((0,b))" /> に存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>共役点 <InlineMath math="\gamma(t_0)" />（<InlineMath math="0 < t_0 < b" />）があれば、Theorem 5.1-2 より <InlineMath math="I(W,W) < 0" /> となる <InlineMath math="W \in \mathcal{V}_0" /> があり、Proposition 5.1-2 に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面の測地線を見ます。</p>

            <ContentBox type="example" title="Example 5.1-2 (球面の測地線)">
                <p><InlineMath math="S^n" /> で、単位速さの測地線 <InlineMath math="\gamma" /> の最初の共役点は <InlineMath math="\gamma(\pi)" /> である（Example 4.4-2）。よって、<InlineMath math="b < \pi" /> では指数形式は正定値で、<InlineMath math="b > \pi" /> では負の方向がある。<InlineMath math="\gamma|_{[0,b]}" /> が最短であるのは <InlineMath math="b \le \pi" /> のときに限る。</p>
            </ContentBox>
            <p className="leading-relaxed">指数形式について、補足します。</p>

            <ContentBox type="remark" title="モース指数定理">
                <p>指数形式 <InlineMath math="I" /> が負定値となる <InlineMath math="\mathcal{V}_0" /> の部分空間の最大次元を、<InlineMath math="\gamma" /> の<b>指数</b>といいます。モースの指数定理は、この値が、<InlineMath math="(0,b)" /> にある <InlineMath math="\gamma(0)" /> の共役点の重複度の総和に等しいと述べます。Theorem 5.1-2 と Theorem 5.1-3 は、その特別な場合（指数が <InlineMath math="0" /> かどうか）にあたります。測地線が最短であるための条件は、共役点がないことだけでは足りません。長い測地線は、共役点をもたなくても、別の短い曲線をもつことがあります（円柱 <InlineMath math="S^1\times\mathbb{R}" /> の、円周を何周もする測地線）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第2変分は <InlineMath math="\int(|V'|^2 - g(R(V,\gamma')\gamma',V))dt" /> で与えられる（Theorem 5.1-1）。</li>
                    <li>指数形式の零空間は、ヤコビ場で与えられる（Definition 5.1-1、Proposition 5.1-1）。</li>
                    <li>共役点を越えると、負の方向がある（Theorem 5.1-2）。</li>
                    <li>共役点がなければ、指数形式は正定値である（Theorem 5.1-3）。</li>
                    <li>最短測地線では指数形式が非負で、共役点を内部にもつ測地線は最短でない（Proposition 5.1-2、Corollary 5.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
