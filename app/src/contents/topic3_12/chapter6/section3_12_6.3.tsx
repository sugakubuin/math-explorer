import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1 } from '../figures/Figures';

export default function HyperbolicDistanceAndArea() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                前の節で、双曲平面のモデルを 2 つ作りました。この節では、これらのモデルに距離と面積を与えます。距離は曲線の長さの下限で定められ、実現する曲線がちょうど測地線になります。面積は、三角形の内角の和が <InlineMath math="\pi" /> から不足する量に等しいという、美しい公式で与えられます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲距離</h2>

            <p className="leading-relaxed">
                上半平面では、高さが小さい所ほど、同じユークリッド的な長さが「長く」測られるようにします。たとえば、高さ <InlineMath math="y" /> の点の近くにある短い線分は、ユークリッド的な長さを <InlineMath math="y" /> で割った値を、双曲的な長さとみなします。実軸に近づくと <InlineMath math="y" /> は <InlineMath math="0" /> に近づくので、実軸は無限に遠い「境界」になります。
            </p>

            <ContentBox type="definition" title="Definition 6.3-1 (双曲計量と距離)">
                <p><InlineMath math="\mathbb{H}" /> の曲線 <InlineMath math="\gamma : [0, 1] \to \mathbb{H}" /> の<b>双曲長</b>を</p>
                <BlockMath math="L(\gamma) = \int_0^1 \frac{|\gamma'(t)|}{\mathrm{Im}\,\gamma(t)}\,dt" />
                <p>と定める。2 点 <InlineMath math="z, w" /> の<b>双曲距離（hyperbolic distance）</b><InlineMath math="d(z, w)" /> は、<InlineMath math="z" /> と <InlineMath math="w" /> を結ぶ曲線の双曲長の下限である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (虚軸上の距離)">
                <p><InlineMath math="ai" /> から <InlineMath math="bi" />（<InlineMath math="a < b" />）への線分は <InlineMath math="\gamma(t) = i\,y(t)" /> と表され、双曲長は</p>
                <BlockMath math="\int_a^b \frac{dy}{y} = \log\frac{b}{a}" />
                <p>である。たとえば <InlineMath math="i" /> から <InlineMath math="2i" /> への線分の双曲長は <InlineMath math="\log 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                双曲距離は、複素数の式として具体的に表されます。定義のままでは、2 点を結ぶすべての曲線について長さの下限を考えなければならず、計算に向きません。次の定理は、2 点の座標だけから距離を求める式を与えます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (双曲距離の公式)">
                <p><InlineMath math="z, w \in \mathbb{H}" /> に対し、次が成り立つ。</p>
                <BlockMath math="d(z, w) = \operatorname{arccosh}\!\left(1 + \frac{|z - w|^2}{2\,\mathrm{Im}\,z\,\mathrm{Im}\,w}\right)" />
                <p>距離を実現する曲線は、2 点を結ぶ測地線の線分である。また、<InlineMath math="PSL_2(\mathbb{R})" /> の元は距離を保つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(z) = \dfrac{az + b}{cz + d}" /> に対し、<InlineMath math="|g'(z)| = \dfrac{1}{|cz + d|^2}" /> と <InlineMath math="\mathrm{Im}\,g(z) = \dfrac{\mathrm{Im}\,z}{|cz + d|^2}" /> から、</p>
                <BlockMath math="\frac{|(g \circ \gamma)'|}{\mathrm{Im}\,(g \circ \gamma)} = \frac{|\gamma'|}{\mathrm{Im}\,\gamma}" />
                <p>となり、<InlineMath math="L(g \circ \gamma) = L(\gamma)" /> である。よって <InlineMath math="g" /> は距離を保つ。また <InlineMath math="g(z) - g(w) = \dfrac{z - w}{(cz + d)(cw + d)}" /> と <InlineMath math="\mathrm{Im}" /> の式から、公式の右辺の分数 <InlineMath math="\dfrac{|z - w|^2}{\mathrm{Im}\,z\,\mathrm{Im}\,w}" /> も <InlineMath math="g" /> で不変である。</p>
                <p>2 点 <InlineMath math="z, w" /> を、まず推移性（Theorem 6.2-1）で <InlineMath math="z" /> を <InlineMath math="i" /> に移す。次に、<InlineMath math="i" /> を固定する変換（円板モデルでは <InlineMath math="w \mapsto e^{i\theta}w" />、Proposition 6.2-3）で <InlineMath math="w" /> を虚軸上の点 <InlineMath math="ki" /> に移す。<InlineMath math="k < 1" /> なら <InlineMath math="z \mapsto -1/z" />（<InlineMath math="i" /> を固定し <InlineMath math="ki" /> を <InlineMath math="i/k" /> に移す）を用いて、<InlineMath math="k \geqq 1" /> としてよい。</p>
                <p><InlineMath math="i" /> から <InlineMath math="ki" /> を結ぶ曲線 <InlineMath math="\gamma(t) = x(t) + i\,y(t)" /> について、<InlineMath math="|\gamma'| \geqq |y'|" /> であるから、</p>
                <BlockMath math="L(\gamma) \geqq \int_0^1 \frac{|y'|}{y}\,dt \geqq \log k" />
                <p>で、等号は <InlineMath math="x' = 0" /> かつ <InlineMath math="y" /> が単調なときのみ、すなわち虚軸上の線分のみで成り立つ。したがって <InlineMath math="d(i, ki) = \log k" /> で、実現する曲線は測地線の線分である。このとき</p>
                <BlockMath math="1 + \frac{(k - 1)^2}{2k} = \frac{k^2 + 1}{2k} = \cosh(\log k)" />
                <p>で、公式が成り立つ。両辺が不変であるから、一般の <InlineMath math="z, w" /> でも成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-2 (距離の計算)">
                <p><InlineMath math="d(i, 1 + i) = \operatorname{arccosh}\!\left(1 + \dfrac{1}{2}\right) = \operatorname{arccosh}\dfrac{3}{2} = \log\dfrac{3 + \sqrt{5}}{2} \approx 0.9624" /> である。水平な線分 <InlineMath math="i \to 1 + i" /> の双曲長は <InlineMath math="\displaystyle\int_0^1 \dfrac{dx}{1} = 1" /> で、これより長い。したがって水平線は測地線ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                円板モデルでは、距離の公式は次のようになります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (円板モデルの距離)">
                <p>円板モデルの双曲計量は <InlineMath math="ds = \dfrac{2|dw|}{1 - |w|^2}" /> で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} d(0, w) &= \log\frac{1 + |w|}{1 - |w|}, \\ \cosh d(w_1, w_2) &= 1 + \frac{2|w_1 - w_2|^2}{(1 - |w_1|^2)(1 - |w_2|^2)} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>逆ケーリー変換 <InlineMath math="z = \dfrac{i(1 + w)}{1 - w}" /> について、</p>
                <BlockMath math="\mathrm{Im}\,z = \frac{1 - |w|^2}{|1 - w|^2}, \qquad |dz| = \frac{2|dw|}{|1 - w|^2}" />
                <p>であるから <InlineMath math="\dfrac{|dz|}{\mathrm{Im}\,z} = \dfrac{2|dw|}{1 - |w|^2}" /> である。また <InlineMath math="z_1 - z_2 = \dfrac{2i(w_1 - w_2)}{(1 - w_1)(1 - w_2)}" /> より <InlineMath math="|z_1 - z_2|^2 = \dfrac{4|w_1 - w_2|^2}{|1 - w_1|^2|1 - w_2|^2}" />。これらを Theorem 6.3-1 に代入すると、<InlineMath math="\cosh d" /> の式を得る。<InlineMath math="w_1 = 0" />、<InlineMath math="w_2 = r > 0" /> のときは、<InlineMath math="\cosh d = 1 + \dfrac{2r^2}{1 - r^2} = \dfrac{1 + r^2}{1 - r^2}" /> で、これは <InlineMath math="d = \log\dfrac{1 + r}{1 - r}" /> に当たる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (円板での距離)">
                <p><InlineMath math="d(0, 1/2) = \log\dfrac{3/2}{1/2} = \log 3" /> である。一方、<InlineMath math="\cosh d = 1 + \dfrac{2 \cdot 1/4}{3/4} = \dfrac{5}{3}" /> で、<InlineMath math="\cosh(\log 3) = \dfrac{3 + 1/3}{2} = \dfrac{5}{3}" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲面積</h2>

            <p className="leading-relaxed">
                面積は、距離と同様に、高さの 2 乗で重みをつけた積分で定めます。
            </p>

            <ContentBox type="definition" title="Definition 6.3-2 (面積要素)">
                <p><InlineMath math="\mathbb{H}" /> の<b>面積要素</b>を <InlineMath math="dA = \dfrac{dx\,dy}{y^2}" /> と定め、領域 <InlineMath math="\Omega" /> の<b>双曲面積</b>を</p>
                <BlockMath math="\iint_\Omega \frac{dx\,dy}{y^2}" />
                <p>とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-4 (理想三角形の面積)">
                <p>頂点 <InlineMath math="-1, 1, \infty" /> の理想三角形 <InlineMath math="\{|x| \leqq 1,\ y \geqq \sqrt{1 - x^2}\}" /> の面積は、次のように <InlineMath math="\pi" /> である。</p>
                <BlockMath math="\int_{-1}^1 \int_{\sqrt{1 - x^2}}^\infty \frac{dy}{y^2}\,dx = \int_{-1}^1 \frac{dx}{\sqrt{1 - x^2}} = \pi" />
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>頂点 <InlineMath math="-1,1,\infty" /> の理想三角形。</>}>
                <Fig6_3_1 />
            </Figure>

            <p className="leading-relaxed">
                面積は、内角で決まります。ユークリッド平面では、内角の和はつねに <InlineMath math="\pi" /> で、相似な三角形は角が等しくても面積が異なりました。双曲平面では、3 つの内角がわかれば、面積がただ 1 つに決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (双曲三角形の面積公式)">
                <p>内角が <InlineMath math="\alpha, \beta, \gamma" /> の双曲三角形の面積は、次で与えられる。</p>
                <BlockMath math="\pi - (\alpha + \beta + \gamma)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、頂点の 1 つが <InlineMath math="\infty" />（角 <InlineMath math="0" />）の三角形を考える。他の 2 頂点を結ぶ測地線を、メビウス変換 <InlineMath math="z \mapsto (z - c)/\rho" /> で単位円 <InlineMath math="|z| = 1" /> の弧としてよい。2 頂点での内角を <InlineMath math="\alpha, \beta" /> とすると、頂点の <InlineMath math="x" /> 座標は <InlineMath math="-\cos\alpha" /> と <InlineMath math="\cos\beta" /> であり、面積は</p>
                <BlockMath math="\int_{-\cos\alpha}^{\cos\beta} \frac{dx}{\sqrt{1 - x^2}} = \Bigl(\frac{\pi}{2} - \beta\Bigr) + \Bigl(\frac{\pi}{2} - \alpha\Bigr) = \pi - \alpha - \beta" />
                <p>である。</p>
                <p>一般の三角形 <InlineMath math="ABC" /> では、変換により、辺 <InlineMath math="AB" /> の延長のうち <InlineMath math="B" /> 側の端点を <InlineMath math="\infty" /> に移し、<InlineMath math="A, B" /> を同じ鉛直線上（<InlineMath math="B" /> が上）におく。<InlineMath math="C" /> から上へ引いた鉛直線に対し、三角形 <InlineMath math="T_1 = A C \infty" /> と <InlineMath math="T_2 = B C \infty" /> を考えると、<InlineMath math="ABC = T_1 \setminus T_2" /> である。<InlineMath math="T_1" /> の <InlineMath math="A" /> での角は <InlineMath math="\alpha" />、<InlineMath math="C" /> での角は <InlineMath math="\varphi_1" />、<InlineMath math="T_2" /> の <InlineMath math="B" /> での角は <InlineMath math="\pi - \beta" />、<InlineMath math="C" /> での角は <InlineMath math="\varphi_2" /> で、<InlineMath math="\gamma = \varphi_1 - \varphi_2" /> である。したがって面積は</p>
                <BlockMath math="(\pi - \alpha - \varphi_1) - \bigl(\pi - (\pi - \beta) - \varphi_2\bigr) = \pi - \alpha - \beta - \gamma" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この公式から、双曲幾何の三角形についての重要な性質が従います。面積は正なので、内角の和は <InlineMath math="\pi" /> より小さくなければなりません。また、内角はどれも <InlineMath math="0" /> 以上なので、面積は <InlineMath math="\pi" /> を超えません。
            </p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (欠損と面積)">
                <p>双曲平面のすべての三角形について、内角の和は <InlineMath math="\pi" /> 未満であり、面積は <InlineMath math="\pi" /> 未満である。さらに、欠損（ラジアンで測る）は面積に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.3-2 の面積は正であるから <InlineMath math="\alpha + \beta + \gamma < \pi" /> である。また <InlineMath math="\alpha, \beta, \gamma > 0" /> であるから、面積 <InlineMath math="\pi - (\alpha + \beta + \gamma) < \pi" /> である。欠損 <InlineMath math="\pi - (\alpha + \beta + \gamma)" /> は面積そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-5 (面積の計算)">
                <p>3 つの角がすべて <InlineMath math="\pi/4" /> の三角形の面積は <InlineMath math="\pi - 3\pi/4 = \pi/4" /> である。3 つの角がすべて <InlineMath math="\pi/3" /> の三角形は、面積が <InlineMath math="\pi - \pi = 0" /> になるので、双曲平面には存在しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                円の周長と面積についても補足します。
            </p>

            <ContentBox type="remark" title="双曲平面の円とガウス曲率">
                <p>双曲平面で半径 <InlineMath math="r" /> の円の周長は <InlineMath math="2\pi\sinh r" />、面積は <InlineMath math="2\pi(\cosh r - 1)" /> で、<InlineMath math="r" /> について指数関数的に増えます。ユークリッド平面（周長 <InlineMath math="2\pi r" />、面積 <InlineMath math="\pi r^2" />）と比べると、はるかに速く増えることが分かります。この性質は、双曲平面のガウス曲率が <InlineMath math="-1" /> であることを反映しています（§7.4）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双曲長は <InlineMath math="\int |\gamma'|/\mathrm{Im}\,\gamma\,dt" /> で、距離は <InlineMath math="\operatorname{arccosh}" /> を用いた公式で与えられる（Theorem 6.3-1）。</li>
                    <li>円板モデルでは <InlineMath math="ds = 2|dw|/(1 - |w|^2)" /> で、<InlineMath math="d(0, w) = \log\dfrac{1 + |w|}{1 - |w|}" /> である（Proposition 6.3-1）。</li>
                    <li>双曲三角形の面積は <InlineMath math="\pi - (\alpha + \beta + \gamma)" /> である（Theorem 6.3-2）。</li>
                    <li>双曲三角形の内角の和は <InlineMath math="\pi" /> 未満で、欠損は面積に等しい（Corollary 6.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
