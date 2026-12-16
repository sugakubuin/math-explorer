import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1, Fig2_2_2 } from '../figures/Figures';

export default function ClassicalExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、§1.1 で定式化した古典的な変分問題を、E-L 方程式（Theorem 2.1-1）と第一積分（Proposition 2.1-1）を使って実際に解きます。いずれもラグランジアンが独立変数を含まないので、ベルトラミの公式によって 2 階の方程式が 1 階に下がることが鍵になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最速降下線</h2>

            <p className="leading-relaxed">
                Example 1.1-4 の所要時間 <InlineMath math="T[y]" /> から定数 <InlineMath math="1/\sqrt{2g}" /> を除くと、ラグランジアンは <InlineMath math="F = \sqrt{(1 + y'^2)/y}" /> です。<InlineMath math="y" /> 軸は下向きで、出発点 <InlineMath math="y = 0" /> では被積分関数が発散しますが、内部の小区間ごとに E-L 方程式を適用できます。
            </p>

            <ContentBox type="example" title="Example 2.2-1 (最速降下線の方程式)">
                <p><InlineMath math="F" /> は <InlineMath math="x" /> を含まないので、ベルトラミの公式 <InlineMath math="F - y'F_{y'} = C" /> が使える。<InlineMath math="F_{y'} = y'/(\sqrt{y}\sqrt{1 + y'^2})" /> なので</p>
                <BlockMath math="\begin{aligned} F - y'F_{y'} &= \frac{1 + y'^2 - y'^2}{\sqrt{y}\sqrt{1 + y'^2}} \\ &= \frac{1}{\sqrt{y(1 + y'^2)}} = C \end{aligned}" />
                <p>である。<InlineMath math="2r = 1/C^2" /> とおくと、最速降下線は 1 階の方程式</p>
                <BlockMath math="y(1 + y'^2) = 2r" />
                <p>を満たす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (サイクロイド)">
                <p>媒介変数 <InlineMath math="\theta" /> で表した曲線</p>
                <BlockMath math="\begin{aligned} x &= r(\theta - \sin\theta), \\ y &= r(1 - \cos\theta) \end{aligned}" />
                <p>（半径 <InlineMath math="r" /> の円が転がるときの円周上の点の軌跡、<b>サイクロイド</b>）を考える。<InlineMath math="y' = \frac{dy/d\theta}{dx/d\theta} = \frac{\sin\theta}{1 - \cos\theta}" /> なので</p>
                <BlockMath math="1 + y'^2 = \frac{(1 - \cos\theta)^2 + \sin^2\theta}{(1 - \cos\theta)^2} = \frac{2}{1 - \cos\theta}" />
                <p>となり、<InlineMath math="y(1 + y'^2) = 2r" /> を満たす。<InlineMath math="\theta = 0" /> で原点を通る。所要時間は、<InlineMath math="ds = r\sqrt{2(1 - \cos\theta)}\,d\theta" /> と速さ <InlineMath math="\sqrt{2gr(1 - \cos\theta)}" /> の比を積分して</p>
                <BlockMath math="T = \int_0^{\theta_1}\sqrt{\frac{r}{g}}\,d\theta = \theta_1\sqrt{\frac{r}{g}}" />
                <p>である。終点 <InlineMath math="(\pi, 2)" />（<InlineMath math="r = 1" />、<InlineMath math="\theta_1 = \pi" />）、<InlineMath math="g = 9.8" /> では <InlineMath math="T = \pi/\sqrt{9.8} \approx 1.00" /> 秒である。同じ 2 点を結ぶ線分（長さ <InlineMath math="L = \sqrt{\pi^2 + 4}" />、加速度 <InlineMath math="g \cdot 2/L" />）では <InlineMath math="L = \frac{1}{2}\cdot\frac{2g}{L}T^2" /> から <InlineMath math="T = L/\sqrt{g} \approx 1.19" /> 秒かかる。最短の道（線分）が最速の道ではない。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>サイクロイド（赤）と、同じ 2 点 <InlineMath math="(0,0)" />、<InlineMath math="(\pi,2)" /> を結ぶ線分（青破線）。所要時間は、サイクロイドで約 1.00 秒、線分で約 1.19 秒である（<InlineMath math="r=1" />、<InlineMath math="g=9.8" />）。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">
                サイクロイドは途中で一度深く潜ってから終点へ向かいます。最初に急に落ちて速さを稼ぐほうが、遠回りでも早く着くのです。
            </p>

            <ContentBox type="remark" title="ベルヌーイの挑戦問題">
                <p>最速降下線（brachistochrone、ギリシャ語で「最短の時間」）の問題は、1696 年にヨハン・ベルヌーイが学術誌で数学者たちに挑戦状として出題しました。解を寄せたのは、ヨハン自身のほか、兄ヤコブ・ベルヌーイ、ライプニッツ、ロピタル、そして匿名のニュートンでした。ニュートンの解を見たヨハンは「爪あとで獅子がわかる」と述べたと伝えられます。ヤコブの解法は曲線全体を少しずつ変えて比較するもので、変分法の出発点の一つになりました。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地線</h2>

            <p className="leading-relaxed">
                曲面上の 2 点を、曲面から離れずに結ぶ最短の曲線を考えます。曲面上の曲線の長さを座標で書けば、弧長汎関数になります。その極値曲線を<b>測地線（geodesic）</b>といいます。
            </p>

            <ContentBox type="example" title="Example 2.2-3 (円柱面の測地線)">
                <p>半径 <InlineMath math="R" /> の円柱面の点を <InlineMath math="(R\cos\varphi, R\sin\varphi, z)" /> と表す。曲線 <InlineMath math="z = z(\varphi)" /> の微小な長さは <InlineMath math="ds^2 = R^2d\varphi^2 + dz^2" /> なので、弧長は</p>
                <BlockMath math="J[z] = \int\sqrt{R^2 + z'^2}\,d\varphi" />
                <p>である。<InlineMath math="F" /> は <InlineMath math="z" /> を含まないので（Proposition 2.1-1 (1)）、<InlineMath math="F_{z'} = z'/\sqrt{R^2 + z'^2}" /> が一定、したがって <InlineMath math="z'" /> が一定であり、<InlineMath math="z = c\varphi + d" /> を得る。これは<b>つる巻線</b>（螺旋）である。円柱を切り開いて平面に広げると、つる巻線は直線になり、平面の最短経路と一致する。</p>
            </ContentBox>

            <Figure label="Figure 2.2-2" caption={<>円柱面を切り開いた平面。つる巻線 <InlineMath math="z=c\varphi+d" /> は直線になる（<InlineMath math="c=0.4" />、<InlineMath math="d=0.3" />）。</>}>
                <Fig2_2_2 />
            </Figure>

            <p className="leading-relaxed">球面でも、測地線を同じ方法で求めます。</p>

            <ContentBox type="example" title="Example 2.2-4 (球面の測地線)">
                <p>半径 <InlineMath math="R" /> の球面を余緯度 <InlineMath math="\theta" />（北極からの角度）と経度 <InlineMath math="\varphi" /> で表すと <InlineMath math="ds^2 = R^2(d\theta^2 + \sin^2\theta\,d\varphi^2)" /> である。曲線 <InlineMath math="\varphi = \varphi(\theta)" /> の弧長は、定数 <InlineMath math="R" /> を除いて</p>
                <BlockMath math="J[\varphi] = \int\sqrt{1 + \sin^2\theta\,\varphi'^2}\,d\theta" />
                <p>である。<InlineMath math="F" /> は <InlineMath math="\varphi" /> を含まないので</p>
                <BlockMath math="F_{\varphi'} = \frac{\sin^2\theta\,\varphi'}{\sqrt{1 + \sin^2\theta\,\varphi'^2}} = c" />
                <p>が一定である。<InlineMath math="c = 0" /> なら <InlineMath math="\varphi" /> は一定で、経線（大円）である。<InlineMath math="c > 0" /> なら、これを <InlineMath math="\varphi'" /> について解いて <InlineMath math="w = \cot\theta" /> と置換する。<InlineMath math="\sin^2\theta - c^2 = \sin^2\theta(1 - c^2 - c^2w^2)" />、<InlineMath math="dw = -d\theta/\sin^2\theta" /> から</p>
                <BlockMath math="\frac{d\varphi}{dw} = -\frac{1}{\sqrt{k^2 - w^2}} \qquad \Big(k^2 = \frac{1 - c^2}{c^2}\Big)" />
                <p>となり、積分して <InlineMath math="\varphi - \varphi_0 = \arccos(w/k)" />、すなわち</p>
                <BlockMath math="\cot\theta = k\cos(\varphi - \varphi_0)" />
                <p>を得る。両辺に <InlineMath math="R\sin\theta" /> を掛けると、<InlineMath math="z = R\cos\theta" /> と <InlineMath math="x = R\sin\theta\cos\varphi" />、<InlineMath math="y = R\sin\theta\sin\varphi" /> について <InlineMath math="z = k(x\cos\varphi_0 + y\sin\varphi_0)" /> となる。これは原点を通る平面なので、測地線は球面と原点を通る平面の交わり、すなわち<b>大円</b>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                球面の測地線が大円であることは、地球上の航路に直接関係します。
            </p>

            <ContentBox type="remark" title="測地線と航路">
                <p>東京からニューヨークへの航空機は、地図上ではアラスカ付近まで北上する曲線を描きます。これは大円に沿う大圏航路が最短だからです。ただし大円は「停留」する曲線であって、2 点を結ぶ大円の 2 つの弧のうち長いほうは最短ではありません。この違いは第二変分と共役点の理論（§4.3）で説明されます。一般の曲面や多様体での測地線は、微分幾何で曲率と結びつけて扱います。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小回転面</h2>

            <p className="leading-relaxed">
                最後に、Example 1.1-5 の回転面の面積を最小にする問題を解きます。
            </p>

            <ContentBox type="example" title="Example 2.2-5 (懸垂面)">
                <p><InlineMath math="F = y\sqrt{1 + y'^2}" />（定数 <InlineMath math="2\pi" /> を除く）は <InlineMath math="x" /> を含まないので、ベルトラミの公式から</p>
                <BlockMath math="F - y'F_{y'} = \frac{y(1 + y'^2) - yy'^2}{\sqrt{1 + y'^2}} = \frac{y}{\sqrt{1 + y'^2}} = c" />
                <p>である。<InlineMath math="y = c\cosh((x - x_0)/c)" /> とおくと <InlineMath math="y' = \sinh((x - x_0)/c)" />、<InlineMath math="\sqrt{1 + y'^2} = \cosh((x - x_0)/c)" /> なので、確かに <InlineMath math="y/\sqrt{1 + y'^2} = c" /> を満たす。この曲線を<b>懸垂線（けんすいせん、カテナリー）</b>、回転してできる曲面を<b>懸垂面（カテノイド）</b>という。半径 1 の輪を <InlineMath math="x = \pm a" /> に置くと、対称性から <InlineMath math="x_0 = 0" /> で、条件は <InlineMath math="c\cosh(a/c) = 1" /> である。<InlineMath math="c\cosh(a/c) = 1" /> を満たす <InlineMath math="c" /> は <InlineMath math="a \le 0.6627\ldots" /> のときにしか存在しない。輪を離しすぎると、石鹸膜は懸垂面を保てずに 2 枚の円板に分かれる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                懸垂線は、長さを決めた鎖が垂れ下がる形としても現れます。こちらは制約付きの変分問題として §7.2 で導きます。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最速降下線はサイクロイドであり、線分より速く終点に到達する。</li>
                    <li>円柱面の測地線はつる巻線、球面の測地線は大円である。</li>
                    <li>最小回転面の母線は懸垂線であり、輪の間隔が大きいと解が存在しない。</li>
                    <li>いずれもラグランジアンが変数の一部を含まないことから、第一積分で方程式が 1 階に下がる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
