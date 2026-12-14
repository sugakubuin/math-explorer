import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_2 } from '../figures/Figures';

export default function HyperbolicDistanceAndGeodesics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">長さの測り方が決まれば、2点間の距離と、それを実現する最短の曲線が定まります。本節では双曲距離の明示的な公式と測地線の形を求め、三角形の面積の公式を導きます。</p>

            <p className="leading-relaxed">距離の公式、最短の曲線の形、三角形の面積という順に調べます。どれも、自己同型で図形を扱いやすい位置に移すのが基本の手法です。計算の多くは、一方の点を原点に置くことで簡単になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">計量が定まると、曲線の長さが測れます。2点を結ぶ曲線は無数にありますが、その中で最も短いものを調べることで、この幾何における「直線」が何かがわかります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲距離の公式</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (双曲距離)">
                <p><InlineMath math="z, w \in \mathbb{D}" /> に対し、<InlineMath math="z" /> と <InlineMath math="w" /> を結ぶ区分的に滑らかな曲線の双曲的長さの下限を<b>双曲距離（hyperbolic distance）</b><InlineMath math="d(z,w)" /> という。下限を実現する曲線の弧を<b>測地線（geodesic）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (原点からの距離)">
                <p>任意の曲線 <InlineMath math="\gamma" /> で <InlineMath math="|\gamma'| \ge |\,|\gamma|'\,|" /> だから、<InlineMath math="0" /> から <InlineMath math="r" /> への長さは <InlineMath math="\displaystyle \int_0^r 2\,d\rho/(1-\rho^2)" /> 以上である。線分がこれを実現するので</p>
                <BlockMath math="d(0, r) = \log\frac{1+r}{1-r}" />
                <p>である。</p>
            </ContentBox>
            <p className="leading-relaxed">自己同型で一方の点を原点に移せば、一般の公式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (距離の公式)">
                <p><InlineMath math="z, w \in \mathbb{D}" /> に対し <InlineMath math="\delta = |(z-w)/(1-\overline{w}z)|" /> とおくと、次が成り立つ。</p>
                <BlockMath math="d(z,w) = \log\frac{1+\delta}{1-\delta}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi_w" /> は等長写像で（Theorem 6.2-1）、<InlineMath math="w" /> を <InlineMath math="0" />、<InlineMath math="z" /> を絶対値 <InlineMath math="\delta" /> の点に移す。回転も等長だから <InlineMath math="d(z,w) = d(0,\delta)" /> である。Example 6.4-1 より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">距離が式で書けると、具体的な計算ができるようになります。次に、その距離を実現する曲線の形を決定します。</p>

            <p className="leading-relaxed">上の式は <InlineMath math="\delta = \tanh(d/2)" /> と書き直せます。次に最短曲線の形を調べます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (測地線)">
                <p><InlineMath math="\mathbb{D}" /> の測地線は、単位円周に直交する円弧と直径の弧である。相異なる2点を結ぶ測地線はただ1つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0" /> と <InlineMath math="r" /> を結ぶ曲線の長さが <InlineMath math="d(0,r)" /> になるのは、Example 6.4-1 の不等式が等号となる場合、すなわち偏角が一定で <InlineMath math="|\gamma|" /> が単調な場合、つまり線分に限る。一般の2点は <InlineMath math="\mathrm{Aut}(\mathbb{D})" /> で <InlineMath math="0" /> と <InlineMath math="r" /> に移せる。メビウス変換は円と直線を保ち（Theorem 4.2-3）、等角なので、直径の像は単位円周に直交する円弧か直径である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>単位円板の測地線。一般の場合を示した。</>}>
                <Fig6_4_2 />
            </Figure>
            <p className="leading-relaxed">上半平面では、測地線は実軸に直交する半円と半直線になります。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (上半平面の距離)">
                <p><InlineMath math="z, w \in \mathbb{H}" /> に対して次が成り立つ。</p>
                <BlockMath math="\cosh d(z,w) = 1 + \frac{|z-w|^2}{2\,\mathrm{Im}\,z\,\mathrm{Im}\,w}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ケーリー変換で移すと <InlineMath math="\delta = |(z-w)/(z-\overline{w})|" /> である。<InlineMath math="\delta = \tanh(d/2)" /> より <InlineMath math="\cosh d = (1+\delta^2)/(1-\delta^2)" /> となる。<InlineMath math="|z - \overline{w}|^2 - |z-w|^2 = 4\,\mathrm{Im}\,z\,\mathrm{Im}\,w" /> を使って整理する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">公式を具体的な点で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-2 (距離の計算)">
                <p><InlineMath math="z = i" />、<InlineMath math="w = 2i" /> では <InlineMath math="\cosh d = 1 + 1/4 = 5/4" /> で、<InlineMath math="d = \log 2" /> である。<InlineMath math="z = i" />、<InlineMath math="w = 1 + i" /> では <InlineMath math="\cosh d = 3/2" /> となる。水平線分の長さ <InlineMath math="1" /> より短い半円が測地線である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">直線にあたる測地線がわかったので、それを辺とする図形を考えます。最も基本的な三角形について、ユークリッド幾何との違いを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">三角形の面積</h2>
            <p className="leading-relaxed">双曲幾何では、三角形の内角の和は <InlineMath math="\pi" /> より小さく、不足分が面積になります。頂点が境界上にある場合（角は <InlineMath math="0" />）も含めて考えます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-3 (ガウス＝ボンネの公式)">
                <p>内角が <InlineMath math="\alpha, \beta, \gamma" /> の双曲三角形の面積は次で与えられる。</p>
                <BlockMath math="\pi - (\alpha + \beta + \gamma)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>上半平面で、面積要素は <InlineMath math="dxdy/y^2" /> である。まず1頂点が <InlineMath math="\infty" /> の場合を考える。残りの辺は単位円の弧としてよく、領域は <InlineMath math="-\cos\alpha \le x \le \cos\beta" />、<InlineMath math="y \ge \sqrt{1-x^2}" /> である。面積は</p>
                <BlockMath math="\int_{-\cos\alpha}^{\cos\beta}\frac{dx}{\sqrt{1-x^2}} = \pi - \alpha - \beta" />
                <p>となる。一般の三角形では、1辺を延長して境界上の点を作ると、三角形は境界に頂点をもつ2つの三角形の差で表せる。延長した点での角は <InlineMath math="0" /> で、補角が打ち消し合い、公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">三角形の面積は <InlineMath math="\pi" /> を超えられません。</p>

            <ContentBox type="example" title="Example 6.4-3 (理想三角形)">
                <p>3頂点がすべて境界上にある三角形は内角がすべて <InlineMath math="0" /> で、面積は <InlineMath math="\pi" /> である。これが双曲三角形の面積の上限である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="曲面のタイル張り">
                <p>内角の和が小さいので、双曲平面は1つの頂点に正八角形を8枚集めて敷き詰めることができます。この八角形の辺を貼り合わせると、種数 <InlineMath math="2" /> の曲面が得られます。ガウス＝ボンネの公式から面積は <InlineMath math="4\pi = -2\pi\chi" /> となり、位相と幾何が一致します。</p>
            </ContentBox>
            <p className="leading-relaxed">双曲幾何では、平行線の公理が成り立たず、三角形の内角の和は2直角より小さくなります。正則関数の理論の中に、非ユークリッド幾何が現れているのです。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双曲距離は <InlineMath math="\log((1+\delta)/(1-\delta))" /> で与えられる（Theorem 6.4-1）。</li>
                    <li>測地線は境界に直交する円弧である（Theorem 6.4-2）。</li>
                    <li>三角形の面積は角の不足分に等しい（Theorem 6.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
