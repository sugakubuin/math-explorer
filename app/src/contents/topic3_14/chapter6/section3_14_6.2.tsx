import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExamplesOfGeodesics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                測地線の方程式は、一般には、解析的に解けませんが、対称性の高い曲面では、具体的に求められます。この節では、まず球面の測地線がすべて大円であることを示し、次に、回転面の測地線が満たす保存則（クレローの関係式）を導きます。添字の規約は、§5.1 と同じです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球面の測地線</h2>

            <p className="leading-relaxed">
                球面では、すべての点と方向に対して、大円が、その方向に進む測地線を与えます。測地線の一意性（Theorem 6.1-2）を使うと、これ以外に測地線がないことがわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (球面の測地線は大円)">
                <p>半径 <InlineMath math="r" /> の球面 <InlineMath math="S" /> の測地線は、原点を中心とする大円を、等速で動く曲線である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p \in S" /> と <InlineMath math="w \in T_pS" />（<InlineMath math="w \ne 0" />）を任意にとる。<InlineMath math="\omega = |w|/r" /> として、</p>
                <BlockMath math="c(t) = \cos(\omega t)\,p + \sin(\omega t)\,\frac{r\,w}{|w|}" />
                <p>とおく。<InlineMath math="p \perp w" /> と <InlineMath math="|p| = r" /> から、<InlineMath math="|c(t)| = r" /> で、<InlineMath math="c" /> は <InlineMath math="S" /> 上の曲線である。<InlineMath math="c(0) = p" />、<InlineMath math="c'(0) = \omega r w/|w| = w" /> であり、<InlineMath math="c'' = -\omega^2c" /> は、<InlineMath math="N = c/r" /> に平行であるから、<InlineMath math="c" /> は測地線である。Theorem 6.1-2 により、<InlineMath math="p" /> から方向 <InlineMath math="w" /> に出る測地線は、<InlineMath math="c" /> に一致する。<InlineMath math="c" /> は、原点を通る平面 <InlineMath math="\mathrm{span}\{p, w\}" /> 内の大円である。<InlineMath math="w = 0" /> のときは、定値曲線で、自明である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-1 (大円と航空路)">
                <p>単位球面上で、赤道上の点 <InlineMath math="p = (1, 0, 0)" /> から、北向き <InlineMath math="w = (0, 0, 1)" /> に出る測地線は、<InlineMath math="c(t) = (\cos t, 0, \sin t)" /> で、経線の大円である。また、<InlineMath math="w = (0, 1, 0)" /> のときは <InlineMath math="c(t) = (\cos t, \sin t, 0)" /> で、赤道である。長距離の航空路が、地図上で曲がって見えるのは、2 点を結ぶ最短曲線である大円の弧を、平面に写すためである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">回転面の測地線とクレローの関係式</h2>

            <p className="leading-relaxed">
                回転面 <InlineMath math="\sigma(u, v) = (h(u)\cos v, h(u)\sin v, k(u))" />（<InlineMath math="h > 0" />）を考えます。ここで <InlineMath math="u" /> は、母線（子午線）の弧長パラメータとし、<InlineMath math="h'^2 + k'^2 = 1" /> とします。このとき、<InlineMath math="E = 1" />、<InlineMath math="F = 0" />、<InlineMath math="G = h^2" />（Example 3.1-2）です。まず、子午線と緯線のうち、測地線であるものを調べます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (子午線と緯線)">
                <p>回転面について、次が成り立つ。</p>
                <p>(1) 子午線 <InlineMath math="v = \text{一定}" /> は、弧長パラメータで測地線である。</p>
                <p>(2) 緯線 <InlineMath math="u = u_0" /> は、等速のパラメータで、<InlineMath math="h'(u_0) = 0" /> のときに限って測地線である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.1-2 より、<InlineMath math="E = 1" />、<InlineMath math="G = h^2" /> のとき、<InlineMath math="\Gamma^1_{11} = 0" />、<InlineMath math="\Gamma^2_{11} = 0" />、<InlineMath math="\Gamma^1_{22} = -hh'" />、<InlineMath math="\Gamma^2_{12} = h'/h" />、<InlineMath math="\Gamma^1_{12} = \Gamma^2_{22} = 0" /> である。(1) 子午線 <InlineMath math="u = t" />、<InlineMath math="v = v_0" /> では、<InlineMath math="\ddot u + \Gamma^1_{11}\dot u^2 = 0" /> と <InlineMath math="\ddot v + \Gamma^2_{11}\dot u^2 = 0" /> が成り立つ。</p>
                <p className="mt-4">(2) 緯線 <InlineMath math="u = u_0" />、<InlineMath math="v = \omega t" /> では、第 2 式は <InlineMath math="\ddot v = 0" /> で成り立ち、第 1 式は <InlineMath math="\Gamma^1_{22}\omega^2 = -hh'(u_0)\omega^2 = 0" /> となる。<InlineMath math="h > 0" />、<InlineMath math="\omega \ne 0" /> であるから、これは <InlineMath math="h'(u_0) = 0" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (球面・円柱・トーラスの緯線)">
                <p>球面（<InlineMath math="h = r\sin(u/r)" />）では、<InlineMath math="h' = \cos(u/r) = 0" /> となる赤道だけが測地線である緯線である。円柱（<InlineMath math="h = 1" />）では、すべての緯線（円周）が測地線である。トーラスで、測地線である緯線は、<InlineMath math="h'= 0" /> となる、最も外側の円と、最も内側の円である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般の測地線については、回転対称性から、保存量が得られます。これが、クレローの関係式です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (クレローの関係式)">
                <p>回転面上の弧長パラメータ付き測地線 <InlineMath math="\gamma(t)" /> について、軸からの距離を <InlineMath math="\rho = h(u(t))" />、<InlineMath math="\gamma'" /> と緯線の方向（<InlineMath math="\sigma_v" /> の方向）のなす角を <InlineMath math="\psi" /> とすると、</p>
                <BlockMath math="\rho\cos\psi = c \quad (\text{定数})" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>測地線の方程式の第 2 式は、Proposition 6.2-2 の証明の値で、<InlineMath math="\ddot v + \dfrac{2h'}{h}\dot u\dot v = 0" /> である。<InlineMath math="G = h^2" /> であるから、<InlineMath math="\dfrac{d}{dt}(h^2\dot v) = 2hh'\dot u\dot v + h^2\ddot v = h^2\Bigl(\ddot v + \dfrac{2h'}{h}\dot u\dot v\Bigr) = 0" /> で、<InlineMath math="h^2\dot v" /> は定数である。</p>
                <p className="mt-4">一方、<InlineMath math="\gamma' = \dot u\sigma_u + \dot v\sigma_v" /> で、<InlineMath math="\langle \sigma_u, \sigma_v \rangle = 0" />、<InlineMath math="|\sigma_v| = h" />、<InlineMath math="|\gamma'| = 1" /> であるから、<InlineMath math="\cos\psi = \dfrac{\langle \gamma', \sigma_v \rangle}{|\gamma'||\sigma_v|} = \dfrac{h^2\dot v}{h} = h\dot v" /> である。したがって、<InlineMath math="\rho\cos\psi = h\cdot h\dot v = h^2\dot v" /> は、定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-3 (球面でのクレロー)">
                <p>球面では <InlineMath math="\rho = r\sin\theta" /> で、クレローの関係式は <InlineMath math="r\sin\theta\cos\psi = c" /> である。測地線（大円）が、最も北に達する点では、緯線に平行（<InlineMath math="\cos\psi = 1" />）で、<InlineMath math="r\sin\theta_{\min} = c" /> となる。赤道 <InlineMath math="\theta = \pi/2" /> を、角 <InlineMath math="\psi_0" /> で出た大円は、<InlineMath math="c = r\cos\psi_0" /> であるから、最北緯 <InlineMath math="\sin\theta_{\min} = \cos\psi_0" /> で止まる。円柱（<InlineMath math="\rho = 1" />）では、<InlineMath math="\cos\psi" /> が一定、すなわち、螺旋の傾きが一定になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                クレローの関係式から、測地線が到達できる範囲と、軌道の方程式が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (測地線の到達範囲と軌道の積分表示)">
                <p>クレローの定数 <InlineMath math="c \ne 0" /> の測地線は、<InlineMath math="h(u) \ge |c|" /> の領域にとどまる。また、<InlineMath math="h(u) > |c|" /> の範囲で、測地線は、</p>
                <BlockMath math="v - v_0 = \pm\int c\,\frac{du}{h\sqrt{h^2 - c^2}}" />
                <p>を満たす（<InlineMath math="E = 1" />）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\cos\psi| \le 1" /> から、<InlineMath math="|c| = h|\cos\psi| \le h" /> である。軌道については、<InlineMath math="h^2\dot v = c" /> と、<InlineMath math="E\dot u^2 + G\dot v^2 = 1" /> から、<InlineMath math="\dot u^2 = 1 - c^2/h^2" /> であるから、</p>
                <BlockMath math="\frac{dv}{du} = \frac{\dot v}{\dot u} = \frac{c/h^2}{\pm\sqrt{1 - c^2/h^2}} = \pm\frac{c}{h\sqrt{h^2 - c^2}}" />
                <p>を得る。これを <InlineMath math="u" /> で積分すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-4 (鼓形の曲面)">
                <p>くびれのある回転面（カテノイドなど）では、軸からの距離 <InlineMath math="h" /> は、くびれで最小値 <InlineMath math="h_0" /> をとる。Corollary 6.2-1 により、<InlineMath math="|c| < h_0" /> の測地線は、<InlineMath math="h \ge |c|" /> の条件に妨げられず、くびれを通り抜ける。<InlineMath math="|c| > h_0" /> の測地線は、<InlineMath math="h = |c|" /> となる円で折り返し、くびれに達しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="対称性と保存則">
                <p>クレローの関係式は、回転面が、軸のまわりの回転で不変であることから生じる保存則です。これは、力学で、回転対称なポテンシャルの下の運動で、角運動量が保存されることに対応しています。実際、測地線は、曲面上を、力を受けずに動く質点の軌道で、<InlineMath math="h^2\dot v" /> が、軸まわりの角運動量です。一般の曲面では、測地線の方程式は解けませんが、対称性があれば、保存則によって、積分に帰着できます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「測地線の例」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「測地的完備性の概念」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>球面の測地線は、大円を等速で動く曲線である（Proposition 6.2-1）。</li>
                    <li>回転面では、子午線は測地線で、緯線は <InlineMath math="h' = 0" /> のときだけ測地線である（Proposition 6.2-2）。</li>
                    <li>クレローの関係式 <InlineMath math="\rho\cos\psi = c" /> が成り立ち、測地線の到達範囲と軌道が決まる（Theorem 6.2-1、Corollary 6.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
