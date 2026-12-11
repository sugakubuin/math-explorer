import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1, Fig3_2_2 } from '../figures/Figures';

export default function FocusDirectrixAndReflection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §3.1 では二次曲線を代数的に分類しましたが、楕円・放物線・双曲線には、それぞれ固有の幾何学的な性質があります。楕円は 2 つの焦点からの距離の和が一定の曲線、放物線は焦点と準線から等距離の曲線として知られています。この節では、これらを「焦点と準線からの距離の比が一定」という 1 つの性質で統一し、さらに接線の方程式と反射性質を導きます。反射性質は、パラボラアンテナやサーチライトの原理です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">焦点・準線・離心率</h2>

            <p className="leading-relaxed">
                定点（焦点）と定直線（準線）からの距離の比を一定にすると、離心率という 1 つのパラメータで 3 種類の曲線が連続的につながります。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (焦点・準線・離心率)">
                <p>定点 <InlineMath math="F" />、<InlineMath math="F" /> を通らない定直線 <InlineMath math="\ell" />、正の実数 <InlineMath math="e" /> に対し、</p>
                <BlockMath math="|PF| = e \cdot d(P, \ell)" />
                <p>を満たす点 <InlineMath math="P" /> の全体を考える。<InlineMath math="F" /> を<b>焦点（focus）</b>、<InlineMath math="\ell" /> を<b>準線（directrix）</b>、<InlineMath math="e" /> を<b>離心率（eccentricity）</b>という。<InlineMath math="0 < e < 1" /> のとき<b>楕円</b>、<InlineMath math="e = 1" /> のとき<b>放物線</b>、<InlineMath math="e > 1" /> のとき<b>双曲線</b>と呼ぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (放物線)">
                <p><InlineMath math="F = (1, 0)" />、<InlineMath math="\ell : x = -1" />、<InlineMath math="e = 1" /> のとき、条件は <InlineMath math="(x - 1)^2 + y^2 = (x + 1)^2" /> であり、展開して整理すると <InlineMath math="y^2 = 4x" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般の離心率で、条件を式に直します。焦点を <InlineMath math="(ae, 0)" />、準線を <InlineMath math="x = a/e" /> とおくと、対称な標準形が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (焦点・準線による標準形)">
                <p><InlineMath math="a > 0" />、<InlineMath math="e > 0" />、<InlineMath math="e \neq 1" /> とし、<InlineMath math="F = (ae, 0)" />、<InlineMath math="\ell : x = a/e" /> とする。<InlineMath math="|PF| = e\,d(P, \ell)" /> を満たす点の全体は、方程式</p>
                <BlockMath math="\frac{x^2}{a^2} + \frac{y^2}{a^2(1 - e^2)} = 1" />
                <p>で表される。<InlineMath math="e < 1" /> なら楕円（<InlineMath math="b^2 = a^2(1 - e^2)" />）、<InlineMath math="e > 1" /> なら双曲線（<InlineMath math="b^2 = a^2(e^2 - 1)" /> とおくと <InlineMath math="x^2/a^2 - y^2/b^2 = 1" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>条件の両辺を 2 乗すると <InlineMath math="(x - ae)^2 + y^2 = e^2(x - a/e)^2 = (ex - a)^2" /> である。両辺を展開すると</p>
                <BlockMath math="x^2 - 2aex + a^2e^2 + y^2 = e^2x^2 - 2aex + a^2" />
                <p>で、<InlineMath math="-2aex" /> が両辺で消えて <InlineMath math="(1 - e^2)x^2 + y^2 = a^2(1 - e^2)" /> となる。両辺を <InlineMath math="a^2(1 - e^2)" /> で割ると主張の式を得る。<InlineMath math="e < 1" /> のとき <InlineMath math="1 - e^2 > 0" /> で楕円、<InlineMath math="e > 1" /> のとき <InlineMath math="a^2(1 - e^2) = -b^2 < 0" /> で双曲線である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な楕円で、焦点・準線・離心率を計算します。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (楕円の焦点と準線)">
                <p><InlineMath math="x^2/25 + y^2/9 = 1" /> では <InlineMath math="a = 5" />、<InlineMath math="b = 3" />、<InlineMath math="c = \sqrt{a^2 - b^2} = 4" />、<InlineMath math="e = c/a = 4/5" /> である。焦点は <InlineMath math="(\pm 4, 0)" />、準線は <InlineMath math="x = \pm a/e = \pm 25/4" /> である。点 <InlineMath math="P = (0, 3)" /> で、焦点 <InlineMath math="F = (4, 0)" /> との距離は <InlineMath math="\sqrt{16 + 9} = 5" />、準線 <InlineMath math="x = 25/4" /> との距離は <InlineMath math="25/4" /> で、比は <InlineMath math="5/(25/4) = 4/5 = e" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>楕円 <InlineMath math="x^2/25+y^2/9=1" /> の焦点・準線と点 <InlineMath math="P=(0,3)" />。</>}>
                <Fig3_2_1 />
            </Figure>

            <p className="leading-relaxed">
                楕円や双曲線は、2 つの焦点と準線をもちます。それぞれの焦点からの距離の和（差）が一定であるという古典的な定義も、ここから得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (2 焦点の性質)">
                <p>楕円 <InlineMath math="x^2/a^2 + y^2/b^2 = 1" /> の 2 つの焦点を <InlineMath math="F, F'" /> とすると、楕円上の点 <InlineMath math="P" /> に対し <InlineMath math="|PF| + |PF'| = 2a" /> である。双曲線 <InlineMath math="x^2/a^2 - y^2/b^2 = 1" /> では <InlineMath math="\bigl||PF| - |PF'|\bigr| = 2a" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>楕円上の点 <InlineMath math="P = (x, y)" /> について、<InlineMath math="F = (ae, 0)" />、準線 <InlineMath math="x = a/e" /> に対し <InlineMath math="|x| \leqq a < a/e" /> であるから <InlineMath math="d(P, \ell) = a/e - x" /> で、Theorem 3.2-1 より <InlineMath math="|PF| = e(a/e - x) = a - ex" />。対称な焦点 <InlineMath math="F' = (-ae, 0)" />、準線 <InlineMath math="x = -a/e" /> についても <InlineMath math="|PF'| = a + ex" /> である。和は <InlineMath math="2a" />。</p>
                <p>双曲線の右の枝では <InlineMath math="x \geqq a > a/e" /> であるから <InlineMath math="|PF| = e(x - a/e) = ex - a" />、<InlineMath math="|PF'| = ex + a" /> となり、差は <InlineMath math="2a" />。左の枝も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">接線と反射性質</h2>

            <p className="leading-relaxed">
                曲線上の点での接線は、その点での勾配ベクトルを法線とする直線です。標準形の二次曲線について、接線の方程式を書き下します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (接線の方程式)">
                <p>(1) 楕円 <InlineMath math="x^2/a^2 + y^2/b^2 = 1" /> 上の点 <InlineMath math="(x_0, y_0)" /> での接線は、次で与えられる。</p>
                <BlockMath math="\frac{x_0x}{a^2} + \frac{y_0y}{b^2} = 1" />
                <p>(2) 放物線 <InlineMath math="y^2 = 4px" /> 上の点 <InlineMath math="(x_0, y_0)" /> での接線は、次で与えられる。</p>
                <BlockMath math="y_0y = 2p(x + x_0)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="g(x, y) = x^2/a^2 + y^2/b^2 - 1" /> の勾配は <InlineMath math="(2x_0/a^2, 2y_0/b^2)" /> で、これは接線の法線ベクトルである。接線は <InlineMath math="\frac{x_0}{a^2}(x - x_0) + \frac{y_0}{b^2}(y - y_0) = 0" />、すなわち <InlineMath math="\frac{x_0x}{a^2} + \frac{y_0y}{b^2} = \frac{x_0^2}{a^2} + \frac{y_0^2}{b^2} = 1" />。</p>
                <p>(2) <InlineMath math="g = y^2 - 4px" /> の勾配は <InlineMath math="(-4p, 2y_0)" /> で、接線は <InlineMath math="-4p(x - x_0) + 2y_0(y - y_0) = 0" />。<InlineMath math="y_0^2 = 4px_0" /> を用いて整理すると <InlineMath math="y_0y = 2p(x - x_0) + 4px_0 = 2p(x + x_0)" />。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (接線の計算)">
                <p>楕円 <InlineMath math="x^2/25 + y^2/9 = 1" /> 上の点 <InlineMath math="(4, 9/5)" /> を考える。<InlineMath math="16/25 + (81/25)/9 = 16/25 + 9/25 = 1" /> で曲線上にある。接線は <InlineMath math="\dfrac{4x}{25} + \dfrac{(9/5)y}{9} = \dfrac{4x}{25} + \dfrac{y}{5} = 1" />、すなわち <InlineMath math="4x + 5y = 25" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                接線を使って、二次曲線の最も有名な性質である反射性質を証明します。楕円の一方の焦点から出た光（または音）は、楕円の内側で反射して、もう一方の焦点に集まります。放物線では、軸に平行な光が、反射して焦点に集まります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (反射性質)">
                <p>(1) 楕円上の点 <InlineMath math="P" /> での接線は、線分 <InlineMath math="PF" /> と <InlineMath math="PF'" /> に対して等しい角をなす。</p>
                <p>(2) 放物線の軸に平行な光線は、放物線上の点 <InlineMath math="P" /> で反射して焦点 <InlineMath math="F" /> を通る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 楕円上の点 <InlineMath math="P = (x_0, y_0)" /> での接線 <InlineMath math="T" /> の法線ベクトルを <InlineMath math="n = (x_0/a^2, y_0/b^2)" /> とする。焦点 <InlineMath math="F = (ae, 0)" /> から <InlineMath math="T" /> までの距離は、Proposition 3.2-2 より</p>
                <BlockMath math="\begin{aligned} d(F, T) &= \frac{|aex_0/a^2 - 1|}{|n|} \\ &= \frac{1 - ex_0/a}{|n|} \\ &= \frac{a - ex_0}{a|n|} \\ &= \frac{|PF|}{a|n|} \end{aligned}" />
                <p>である（<InlineMath math="ex_0/a < 1" /> を用いた）。同様に <InlineMath math="d(F', T) = |PF'|/(a|n|)" />。したがって、線分 <InlineMath math="PF" />、<InlineMath math="PF'" /> が <InlineMath math="T" /> となす角の正弦は、どちらも <InlineMath math="d/|PF| = 1/(a|n|)" /> で等しい。<InlineMath math="F, F'" /> は <InlineMath math="T" /> の同じ側にあるので、頂点 <InlineMath math="P = (\pm a, 0)" />（接線が軸に垂直で、2 つの角はどちらも直角）以外では、<InlineMath math="PF" /> と <InlineMath math="PF'" /> は <InlineMath math="T" /> の反対向きの半直線と等しい角をなす。</p>
                <p>(2) 放物線 <InlineMath math="y^2 = 4px" />（<InlineMath math="F = (p, 0)" />）上の点 <InlineMath math="P = (x_0, y_0)" /> での接線 <InlineMath math="y_0y = 2p(x + x_0)" /> と <InlineMath math="x" /> 軸の交点は <InlineMath math="T = (-x_0, 0)" /> で、<InlineMath math="|FT| = p + x_0" />。一方、焦点と準線 <InlineMath math="x = -p" /> の関係（<InlineMath math="e = 1" />）から <InlineMath math="|PF| = x_0 + p" /> であるから <InlineMath math="|FT| = |FP|" />、三角形 <InlineMath math="FPT" /> は二等辺三角形で <InlineMath math="\angle FPT = \angle FTP" />。<InlineMath math="\angle FTP" /> は接線と軸のなす角で、軸に平行な入射光線と接線のなす角に等しい（錯角）から、反射光線 <InlineMath math="PF" /> と接線のなす角は入射光線と接線のなす角に等しい。したがって反射光線は焦点を通る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                放物線の場合の計算を、具体的な点で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-4 (放物線の反射)">
                <p><InlineMath math="y^2 = 4x" />（<InlineMath math="p = 1" />、<InlineMath math="F = (1, 0)" />）上の点 <InlineMath math="P = (4, 4)" /> での接線は <InlineMath math="4y = 2(x + 4)" />、すなわち <InlineMath math="y = x/2 + 2" /> で、<InlineMath math="x" /> 軸との交点は <InlineMath math="T = (-4, 0)" /> である。<InlineMath math="|FT| = 5" />、<InlineMath math="|PF| = \sqrt{3^2 + 4^2} = 5" /> で等しく、三角形 <InlineMath math="FPT" /> は二等辺三角形である。</p>
            </ContentBox>

            <Figure label="Figure 3.2-2" caption={<>放物線 <InlineMath math="y^2=4x" /> の点 <InlineMath math="P=(4,4)" /> での接線と二等辺三角形 <InlineMath math="FPT" />。</>}>
                <Fig3_2_2 />
            </Figure>

            <p className="leading-relaxed">
                離心率と惑星の運動との関係を補足します。
            </p>

            <ContentBox type="remark" title="離心率と惑星の軌道">
                <p>ケプラーの第 1 法則によれば、惑星は太陽を 1 つの焦点とする楕円軌道を描きます。地球の軌道の離心率は約 0.017 で円に近く、ハレー彗星の軌道は離心率が約 0.97 の細長い楕円です。離心率が <InlineMath math="1" /> に達すると放物線軌道、<InlineMath math="1" /> を超えると双曲線軌道で、太陽に一度だけ近づいて去っていく天体の軌道がこれに当たります。円は <InlineMath math="e \to 0" /> の極限で、2 つの焦点が一致する場合です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>焦点と準線からの距離の比 <InlineMath math="e" /> が一定の点の軌跡が二次曲線で、<InlineMath math="e" /> の大きさで楕円・放物線・双曲線が決まる（Theorem 3.2-1）。</li>
                    <li>楕円は焦点からの距離の和が、双曲線は差が一定である（Proposition 3.2-1）。</li>
                    <li>楕円上の点での接線の方程式は <InlineMath math="x_0x/a^2 + y_0y/b^2 = 1" />（Proposition 3.2-2）。</li>
                    <li>楕円の接線は 2 つの焦点と等角をなし、放物線の軸に平行な光線は焦点に集まる（Theorem 3.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
