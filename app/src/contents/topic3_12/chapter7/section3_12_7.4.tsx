import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConstantCurvatureGeometries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この章の最後に、曲率が <InlineMath math="0, 1, -1" /> の 3 つの幾何、すなわちユークリッド平面、球面、双曲平面を並べて比較します。余弦定理や、三角形の面積の公式が、曲率 <InlineMath math="K" /> を含む 1 つの式にまとめられることを見ます。この見方は、曲面や多様体の微分幾何学への入り口になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3 つの幾何の比較</h2>

            <p className="leading-relaxed">
                まず、比較の対象となる空間を定めます。曲率は、空間の曲がり具合を表す数で、平面は <InlineMath math="0" />、球面は正、双曲平面は負の値をとります。曲率の厳密な定義は微分幾何学で扱います。ここでは、3 つの空間につけた目印と考えて構いません。
            </p>

            <ContentBox type="definition" title="Definition 7.4-1 (定曲率空間)">
                <p>曲率 <InlineMath math="K = 0" /> のユークリッド平面 <InlineMath math="\mathbb{R}^2" />、曲率 <InlineMath math="K = 1/R^2 > 0" /> の半径 <InlineMath math="R" /> の球面、曲率 <InlineMath math="K = -1/R^2 < 0" /> の双曲平面（§6.3 の距離を <InlineMath math="R" /> 倍したもの）を、<b>定曲率空間（space of constant curvature）</b>という。ガウス曲率の定義は、曲面の微分幾何学で扱う。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (比較表)">
                <p>3 つの幾何の性質を比較する（左から、球面、ユークリッド平面、双曲平面）。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>平行線の本数：<InlineMath math="0" /> 本（どの 2 直線も交わる）、<InlineMath math="1" /> 本、無限に多い。</li>
                    <li>三角形の内角の和：<InlineMath math="\pi" /> より大きい、<InlineMath math="\pi" />、<InlineMath math="\pi" /> より小さい。</li>
                    <li>半径 <InlineMath math="r" /> の円の周長：<InlineMath math="2\pi\sin r" />、<InlineMath math="2\pi r" />、<InlineMath math="2\pi\sinh r" />。<InlineMath math="r = 1" /> では、それぞれ約 <InlineMath math="5.287" />、約 <InlineMath math="6.283" />、約 <InlineMath math="7.384" /> である。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">
                球面と双曲平面の余弦定理は、半径 <InlineMath math="R" /> を用いて、次のようにまとめられます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (余弦定理の統一)">
                <p>曲率 <InlineMath math="K = 1/R^2" /> の球面の測地三角形（辺の長さ <InlineMath math="a, b, c" />、<InlineMath math="c" /> の対角が <InlineMath math="\gamma" />）について、次が成り立つ。</p>
                <BlockMath math="\cos\frac{c}{R} = \cos\frac{a}{R}\cos\frac{b}{R} + \sin\frac{a}{R}\sin\frac{b}{R}\cos\gamma" />
                <p>曲率 <InlineMath math="K = -1/R^2" /> の双曲平面では、次が成り立つ。</p>
                <BlockMath math="\cosh\frac{c}{R} = \cosh\frac{a}{R}\cosh\frac{b}{R} - \sinh\frac{a}{R}\sinh\frac{b}{R}\cos\gamma" />
                <p>また、<InlineMath math="K \to 0" />（<InlineMath math="R \to \infty" />）の極限では、どちらもユークリッドの余弦定理 <InlineMath math="c^2 = a^2 + b^2 - 2ab\cos\gamma" /> に近づく。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>半径 <InlineMath math="R" /> の球面は、単位球面の距離を <InlineMath math="R" /> 倍したもので、角は変わらない。したがって、Theorem 7.1-1 を、辺の長さ <InlineMath math="a/R, b/R, c/R" /> に適用すればよい。双曲平面の場合も、Theorem 6.5-1 から同様に従う。</p>
                <p>極限を調べる。<InlineMath math="\varepsilon = 1/R" /> とおくと、<InlineMath math="\cos x = 1 - x^2/2 + \cdots" /> より、球面の式は</p>
                <BlockMath math="1 - \frac{c^2\varepsilon^2}{2} = \Bigl(1 - \frac{a^2\varepsilon^2}{2}\Bigr)\Bigl(1 - \frac{b^2\varepsilon^2}{2}\Bigr) + ab\varepsilon^2\cos\gamma + O(\varepsilon^4)" />
                <p>となる。両辺の <InlineMath math="\varepsilon^2" /> の係数を比べると <InlineMath math="-c^2/2 = -a^2/2 - b^2/2 + ab\cos\gamma" />、すなわち <InlineMath math="c^2 = a^2 + b^2 - 2ab\cos\gamma" /> である。双曲平面でも、<InlineMath math="\cosh x = 1 + x^2/2 + \cdots" /> を用いて同じ結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                地球の大きさでは、球面の効果がどの程度の違いになるのかを、計算してみます。
            </p>

            <ContentBox type="example" title="Example 7.4-2 (地球上の直角三角形)">
                <p>地球を半径 <InlineMath math="R = 6371" /> km の球面とみなし、<InlineMath math="a = b = 100" /> km、<InlineMath math="\gamma = 90°" /> の測地三角形を考える。Theorem 7.4-1 から <InlineMath math="\cos\dfrac{c}{R} = \cos^2\dfrac{a}{R}" /> であり、数値計算により <InlineMath math="c \approx 141.418" /> km を得る。ユークリッド幾何の <InlineMath math="\sqrt{2} \cdot 100 \approx 141.421" /> km との差は、約 <InlineMath math="3" /> m と小さい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                円の周長も、曲率 <InlineMath math="\pm 1" /> の空間で具体的に計算できます。ユークリッド平面では、半径 <InlineMath math="r" /> の円の周長は <InlineMath math="2\pi r" /> でした。球面ではこれより短く、双曲平面ではこれより長くなります。
            </p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (測地円の周長)">
                <p>曲率 <InlineMath math="K = \pm 1" /> の空間で、中心から距離 <InlineMath math="r" /> の点の全体（測地円）の周長は、球面では <InlineMath math="2\pi\sin r" />、双曲平面では <InlineMath math="2\pi\sinh r" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>球面では、中心を北極とすると、測地円は緯度一定の円で、その半径は <InlineMath math="\sin r" /> である。よって周長は <InlineMath math="2\pi\sin r" /> である。</p>
                <p>双曲平面では、円板モデルで中心を原点にとる。Proposition 6.3-1 により、距離 <InlineMath math="r" /> の点の全体は円 <InlineMath math="|w| = \rho" />（<InlineMath math="r = \log\dfrac{1 + \rho}{1 - \rho}" />）で、その周長は</p>
                <BlockMath math="\int_0^{2\pi} \frac{2\rho\,d\theta}{1 - \rho^2} = \frac{4\pi\rho}{1 - \rho^2} = 2\pi\sinh r" />
                <p>である。ここで <InlineMath math="\sinh r = \dfrac{2\rho}{1 - \rho^2}" /> を用いた（Theorem 6.5-1 の証明を参照）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス・ボネの公式と曲率</h2>

            <p className="leading-relaxed">
                三角形の面積の公式も、曲率を使って 1 つの式にまとめられます。球面では内角の和が <InlineMath math="\pi" /> を超え、双曲平面では <InlineMath math="\pi" /> に足りませんでした。内角の和から <InlineMath math="\pi" /> を引いた値（双曲平面では負）を面積で割ると、曲率に等しくなります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (三角形の内角の和と面積)">
                <p>曲率 <InlineMath math="K" /> の定曲率空間の測地三角形の内角を <InlineMath math="\alpha, \beta, \gamma" />、面積を <InlineMath math="S" /> とすると、次が成り立つ。</p>
                <BlockMath math="\alpha + \beta + \gamma - \pi = KS" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K = 1" /> の場合は Theorem 7.1-3、<InlineMath math="K = -1" /> の場合は Theorem 6.3-2、<InlineMath math="K = 0" /> の場合は Corollary 1.3-2 である。一般の <InlineMath math="K = \pm 1/R^2" /> では、距離を <InlineMath math="R" /> 倍すると面積が <InlineMath math="R^2" /> 倍になり、角は変わらない。よって、半径 <InlineMath math="R" /> の球面では <InlineMath math="S = R^2(\alpha + \beta + \gamma - \pi)" />、すなわち <InlineMath math="\alpha + \beta + \gamma - \pi = S/R^2 = KS" /> となる。双曲平面では <InlineMath math="S = R^2(\pi - \alpha - \beta - \gamma)" /> より <InlineMath math="\alpha + \beta + \gamma - \pi = -S/R^2 = KS" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な三角形で確認します。
            </p>

            <ContentBox type="example" title="Example 7.4-3 (数値例)">
                <p>単位球面の八分球面（角が <InlineMath math="\pi/2" /> の 3 つ）では、<InlineMath math="3\pi/2 - \pi = \pi/2 = 1 \cdot S" /> より <InlineMath math="S = \pi/2" /> である。双曲平面（<InlineMath math="K = -1" />）で角が <InlineMath math="\pi/4" /> の 3 つの三角形では、<InlineMath math="3\pi/4 - \pi = -\pi/4 = -S" /> より <InlineMath math="S = \pi/4" /> である（Example 6.3-5）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この公式は、より一般の曲面に拡張されます。
            </p>

            <ContentBox type="remark" title="微分幾何への接続">
                <p>ガウス曲率は、曲面の第一基本形式（長さの測り方）だけから決まります（ガウスのテオレマ・エグレギウム）。一般の曲面上の測地三角形に対しては、内角の和と面積の関係が、曲率の積分を含む形のガウス・ボネの公式になります。これらは、曲面の微分幾何学では曲面の曲率とガウス・ボネの定理として、リーマン幾何学ではリーマン多様体の曲率として発展します。平面上の定曲率の幾何は、これらの理論の特別な場合として統一されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲率 <InlineMath math="0, 1/R^2, -1/R^2" /> の 3 つの定曲率空間が、ユークリッド・球面・双曲幾何に対応する（Definition 7.4-1）。</li>
                    <li>余弦定理は、曲率に応じて三角関数または双曲線関数で表され、<InlineMath math="K \to 0" /> でユークリッドの余弦定理になる（Theorem 7.4-1）。</li>
                    <li>測地円の周長は、<InlineMath math="2\pi\sin r" />、<InlineMath math="2\pi r" />、<InlineMath math="2\pi\sinh r" /> である（Proposition 7.4-1）。</li>
                    <li>三角形の内角の和と面積の関係は <InlineMath math="\alpha + \beta + \gamma - \pi = KS" /> と統一される（Theorem 7.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
