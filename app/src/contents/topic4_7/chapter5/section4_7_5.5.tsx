import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_5_3 } from '../figures/Figures';

export default function ComparisonTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲率が一定でない空間でも、曲率の上下からの評価があれば、定曲率空間との比較によって、ヤコビ場の大きさ、三角形の形、球の体積を評価できます。本節では、これらを比較定理としてまとめます。ラウチの比較定理は、定曲率空間との比較の場合に完全に証明します。トポノゴフの比較定理とビショップ＝グロモフの体積比較は、主張と証明の概略を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラウチの比較定理</h2>
            <p className="leading-relaxed">断面曲率の上限が、ヤコビ場の下からの評価を与えます。Definition 5.4-1 の関数 <InlineMath math="\mathrm{sn}_\kappa" /> を使います。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (ラウチの比較定理)">
                <p>すべての断面曲率が <InlineMath math="\kappa" /> 以下のリーマン多様体で、単位速さの測地線 <InlineMath math="\gamma" /> に沿う、<InlineMath math="J(0) = 0" />、<InlineMath math="J'(0) \perp \gamma'(0)" /> のヤコビ場 <InlineMath math="J" /> は、次を満たす。ここで、<InlineMath math="\kappa > 0" /> のときは <InlineMath math="0 \le t < \pi/\sqrt\kappa" />、<InlineMath math="\kappa \le 0" /> のときは <InlineMath math="t \ge 0" /> とする。</p>
                <BlockMath math="|J(t)| \ge \mathrm{sn}_\kappa(t)\,|J'(0)|" />
                <p>特に、<InlineMath math="\gamma(0)" /> の共役点は、この範囲にない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J'(0) \ne 0" /> とする。<InlineMath math="J \perp \gamma'" /> が保たれる（<InlineMath math="g(J,\gamma')'' = 0" /> と初期条件）。<InlineMath math="J \ne 0" /> となる最大の区間 <InlineMath math="(0,t_*)" /> で <InlineMath math="h = |J|" /> は滑らかで、<InlineMath math="h' = g(J,J')/h" /> を微分し、コーシー＝シュワルツの不等式 <InlineMath math="g(J,J')^2 \le h^2|J'|^2" /> を使うと</p>
                <BlockMath math="\begin{aligned} h'' &= \frac{|J'|^2 + g(J'',J)}{h} - \frac{g(J,J')^2}{h^3} \\ &\ge \frac{g(J'',J)}{h} = -\frac{g(R(J,\gamma')\gamma',J)}{h} \\ &\ge -\kappa\,h \end{aligned}" />
                <p>である（最後は <InlineMath math="K \le \kappa" /> と、<InlineMath math="J \perp \gamma'" />、<InlineMath math="|\gamma'| = 1" /> による）。<InlineMath math="s = \mathrm{sn}_\kappa" /> は <InlineMath math="s'' + \kappa s = 0" /> を満たすので、<InlineMath math="s > 0" /> の範囲で</p>
                <BlockMath math="\bigl(h's - hs'\bigr)' = s\,(h'' + \kappa h) \ge 0" />
                <p>である。<InlineMath math="t \to 0" /> で <InlineMath math="h's - hs' \to 0" /> なので、<InlineMath math="h's - hs' \ge 0" />、すなわち <InlineMath math="(h/s)' \ge 0" /> である。<InlineMath math="h(t)/s(t) \to |J'(0)|" /> （<InlineMath math="t \to 0" />）なので、<InlineMath math="h \ge |J'(0)|\,s" /> を得る。<InlineMath math="t_*" /> が <InlineMath math="s > 0" /> の範囲にあれば、<InlineMath math="h(t_*) = 0" /> は、この不等式に反する。よって、この範囲で <InlineMath math="J \ne 0" /> である。最後に、<InlineMath math="J(0) = 0" /> の一般のヤコビ場は、<InlineMath math="\gamma'" /> に平行な成分 <InlineMath math="ct\gamma'" /> と、上の直交する成分の和で、両方が同時に <InlineMath math="0" /> になるのは、すべて <InlineMath math="0" /> のときに限るので、共役点はない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、ラウチの定理の使用を見ます。</p>

            <ContentBox type="example" title="Example 5.5-1 (ラウチの定理の使用)">
                <p><InlineMath math="\kappa = 0" /> の場合は、<InlineMath math="K \le 0" /> のときの評価 <InlineMath math="|J(t)| \ge t\,|J'(0)|" /> で、Proposition 4.4-3 を強めたものになる。<InlineMath math="K \le 1" /> の多様体では、<InlineMath math="\gamma" /> に沿う最初の共役点は、<InlineMath math="S^n" /> の場合の <InlineMath math="t = \pi" /> より、早く現れることはない。</p>
            </ContentBox>
            <p className="leading-relaxed">反対向きの評価（<InlineMath math="K \ge \kappa" /> のとき共役点が遅れない）は、指数形式から従います。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (正の曲率の下限と共役点)">
                <p>すべての断面曲率が <InlineMath math="\kappa > 0" /> 以上ならば、単位速さの測地線 <InlineMath math="\gamma" /> に沿う、<InlineMath math="\gamma(0)" /> の最初の共役点は、<InlineMath math="t \le \pi/\sqrt\kappa" /> にある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L > \pi/\sqrt\kappa" /> とし、Theorem 5.2-1 の証明と同じ <InlineMath math="V_i = \sin(\pi t/L)E_i" /> をとる。<InlineMath math="K \ge \kappa" /> から <InlineMath math="g(R(E_i,\gamma')\gamma',E_i) \ge \kappa" /> なので、<InlineMath math="I(V_i,V_i) \le (L/2)(\pi^2/L^2 - \kappa) < 0" /> である。Theorem 5.1-3 の対偶より、<InlineMath math="(0,L]" /> に共役点がある。<InlineMath math="L" /> は任意に <InlineMath math="\pi/\sqrt\kappa" /> に近くとれるので、最初の共役点は、<InlineMath math="t \le \pi/\sqrt\kappa" /> にある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トポノゴフの比較定理</h2>
            <p className="leading-relaxed">ラウチの定理はヤコビ場の比較ですが、トポノゴフの定理は、三角形の形の比較です。そのために、比較三角形を定義します。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (比較三角形)">
                <p>測地三角形 <InlineMath math="\triangle pqr" />（辺は最短測地線）に対し、辺の長さが同じ <InlineMath math="|pq|, |qr|, |rp|" /> であるモデル空間 <InlineMath math="M^2_\kappa" /> の測地三角形 <InlineMath math="\triangle\bar p\bar q\bar r" /> を、<b>比較三角形（comparison triangle）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-2 (比較三角形の角)">
                <p><InlineMath math="\kappa = 0" /> では、比較三角形はユークリッド平面の三角形で、角は余弦定理 <InlineMath math="\cos\bar\angle p = (|pq|^2 + |pr|^2 - |qr|^2)/(2|pq||pr|)" /> で決まる。<InlineMath math="\kappa = 1" /> では、球面三角法の余弦定理 <InlineMath math="\cos|qr| = \cos|pq|\cos|pr| + \sin|pq|\sin|pr|\cos\bar\angle p" /> で決まる。</p>
            </ContentBox>
            <p className="leading-relaxed">断面曲率が下から押さえられていると、三角形は、モデルの三角形より「太く」なります。</p>

            <ContentBox type="theorem" title="Theorem 5.5-2 (トポノゴフの比較定理)">
                <p><InlineMath math="M" /> を完備で、断面曲率が <InlineMath math="\kappa" /> 以上のリーマン多様体とし、<InlineMath math="\triangle pqr" /> を、辺が最短測地線の測地三角形（<InlineMath math="\kappa > 0" /> のときは周長が <InlineMath math="2\pi/\sqrt\kappa" /> 未満）とする。このとき、各頂点の角は、比較三角形の対応する角以上である。</p>
                <BlockMath math="\angle p \ge \bar\angle p, \qquad \angle q \ge \bar\angle q, \qquad \angle r \ge \bar\angle r" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）証明は2段階である。(1) 小さい三角形では、Proposition 5.5-1 と同様の評価を、ラウチの定理の「<InlineMath math="K \ge \kappa" />」版（ヤコビ場の上からの評価）に置き換えて、辺の長さの比較を得る。(2) 大きい三角形は、頂点を連続的に動かして小さい三角形に縮め、比較の不等式が、閉じた条件であることと、開いた条件であること（ヤコビ場の評価による）から、全体で成り立つことを示す。(2) の議論は、アレクサンドロフの方法と呼ばれ、最短測地線の存在（Theorem 3.4-1）を使う。詳細は、本書では扱わない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、内角の和を見ます。</p>

            <ContentBox type="example" title="Example 5.5-3 (内角の和)">
                <p><InlineMath math="\kappa = 0" /> のとき、<InlineMath math="K \ge 0" /> の完備な多様体の測地三角形の内角の和は、比較三角形の内角の和 <InlineMath math="\pi" /> 以上である。たとえば、単位球面（<InlineMath math="K = 1" />）の測地三角形の内角の和は <InlineMath math="\pi" /> より大きい。</p>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>測地三角形の内角の和。</>}>
                <Fig5_5_3 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ビショップ＝グロモフの体積比較</h2>
            <p className="leading-relaxed">リッチ曲率の下限は、球の体積の上限を与えます。比較の対象は、モデル空間 <InlineMath math="M^n_\kappa" /> の半径 <InlineMath math="r" /> の球の体積です。</p>

            <ContentBox type="definition" title="Definition 5.5-2 (モデル空間の球の体積)">
                <p><InlineMath math="n" /> 次元モデル空間 <InlineMath math="M^n_\kappa" /> の半径 <InlineMath math="r" /> の球の体積を、次で定め、<InlineMath math="V_\kappa^n(r)" /> と書く（<InlineMath math="\kappa > 0" /> では <InlineMath math="r \le \pi/\sqrt\kappa" />）。</p>
                <BlockMath math="V_\kappa^n(r) = \mathrm{vol}(S^{n-1})\int_0^r\mathrm{sn}_\kappa(s)^{n-1}\,ds" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-4 (モデル球の体積)">
                <p><InlineMath math="\kappa = 0" /> では <InlineMath math="V_0^n(r) = \mathrm{vol}(S^{n-1})\,r^n/n" /> である。<InlineMath math="n = 2" />、<InlineMath math="\kappa = 1" /> では <InlineMath math="\displaystyle V_1^2(r) = 2\pi\int_0^r\sin s\,ds = 2\pi(1-\cos r)" />（球冠の面積）で、<InlineMath math="r = \pi" /> で <InlineMath math="4\pi" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">体積の比が、半径について単調であることが、次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 5.5-3 (ビショップ＝グロモフの体積比較)">
                <p><InlineMath math="M" /> を完備な <InlineMath math="n" /> 次元リーマン多様体で、<InlineMath math="\mathrm{Ric} \ge (n-1)\kappa" /> とする。このとき、任意の <InlineMath math="p \in M" /> に対し、次の比は <InlineMath math="r" /> について非増加で、<InlineMath math="r \to 0" /> で <InlineMath math="1" /> に収束する（<InlineMath math="\kappa > 0" /> では <InlineMath math="r \le \pi/\sqrt\kappa" />）。</p>
                <BlockMath math="\frac{\mathrm{vol}\,B_r(p)}{V_\kappa^n(r)}" />
                <p>特に <InlineMath math="\mathrm{vol}\,B_r(p) \le V_\kappa^n(r)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）測地極座標 <InlineMath math="(r,u)" /> で、体積要素を <InlineMath math="A(r,u)\,dr\,du" /> と書く（<InlineMath math="u \in S^{n-1}" />）。<InlineMath math="A" /> は、<InlineMath math="d(\exp_p)" /> の行列式（ヤコビ場の体積）で、<InlineMath math="r \to 0" /> で <InlineMath math="r^{n-1}" /> のように振る舞う。リッチ恒等式（ボホナーの公式）から、<InlineMath math="m = \partial_r\log A" /> について、リカッチ型の不等式 <InlineMath math="m' + m^2/(n-1) + \mathrm{Ric}(\partial_r,\partial_r) \le 0" /> が得られる。<InlineMath math="\mathrm{Ric} \ge (n-1)\kappa" /> を使って、比較の関数 <InlineMath math="\mathrm{sn}_\kappa^{n-1}" /> に対する <InlineMath math="m_0 = (n-1)\,\mathrm{sn}_\kappa'/\mathrm{sn}_\kappa" /> との比較から <InlineMath math="m \le m_0" />、すなわち <InlineMath math="A/\mathrm{sn}_\kappa^{n-1}" /> が各方向 <InlineMath math="u" /> で <InlineMath math="r" /> について非増加であることを得る。切断軌跡（<InlineMath math="A" /> が使えなくなる領域）では、<InlineMath math="A" /> を <InlineMath math="0" /> と置くことで、この性質が保たれる。この比を、<InlineMath math="u" /> と <InlineMath math="r" /> について積分した比が非増加であることは、<InlineMath math="\displaystyle \int_0^r\!f\big/\!\int_0^r\!g" /> が、<InlineMath math="f/g" /> の非増加性から非増加であることによる。詳細は、本書では扱わない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、リッチ曲率が非負の場合を見ます。</p>

            <ContentBox type="example" title="Example 5.5-5 (リッチ曲率が非負の場合)">
                <p><InlineMath math="\mathrm{Ric} \ge 0" /> のとき、<InlineMath math="V_0^n(r) = c_nr^n" /> なので、<InlineMath math="\mathrm{vol}\,B_R(p)/\mathrm{vol}\,B_r(p) \le (R/r)^n" />（<InlineMath math="r \le R" />）、とくに <InlineMath math="\mathrm{vol}\,B_r(p) \le c_nr^n" /> である。したがって、体積の増大度は、<InlineMath math="\mathbb{R}^n" /> を超えない。</p>
            </ContentBox>
            <p className="leading-relaxed">比較定理の使い方について、補足します。</p>

            <ContentBox type="remark" title="比較幾何学の意味">
                <p>比較定理は、「曲率の不等式から、大域的な形を知る」ための基本的な道具です。ボンネ＝マイヤーの定理（Theorem 5.2-1）は、ラウチ型の比較（共役点の位置）の、リッチ曲率版です。また、比較定理の等号が成り立つ場合には、多様体がモデル空間と等長になることが知られています（剛性定理）。たとえば、<InlineMath math="\mathrm{vol}\,B_r(p) = V_\kappa^n(r)" /> がある <InlineMath math="r > 0" /> で成り立つなら、その球はモデル空間の球と等長です。この剛性は、本書では証明しません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="K \le \kappa" /> ならば、ヤコビ場は <InlineMath math="\mathrm{sn}_\kappa" /> より小さくならない（Theorem 5.5-1）。<InlineMath math="K \ge \kappa > 0" /> ならば、共役点は <InlineMath math="\pi/\sqrt\kappa" /> までに現れる（Proposition 5.5-1）。</li>
                    <li><InlineMath math="K \ge \kappa" /> ならば、測地三角形の角は、比較三角形の角以上である（Theorem 5.5-2、概略）。</li>
                    <li><InlineMath math="\mathrm{Ric} \ge (n-1)\kappa" /> ならば、球の体積比は非増加である（Theorem 5.5-3、概略）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
