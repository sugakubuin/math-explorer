import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function GeometricTheoremProving() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">「平行四辺形の対角線は、互いの中点で交わる」のような、初等幾何の定理は、点の座標を使うと、多項式の等式の言葉に書き直せます。仮定は、座標の間の多項式の等式で、結論も多項式の等式です。このとき、定理が正しいことは、「仮定の多項式がすべて 0 になる点では、結論の多項式も 0 になる」という代数の主張になります。</p>

            <p className="leading-relaxed">この節では、幾何の定理を代数化する方法を定め、結論が仮定のイデアルの根基に入るかどうかを、グレブナー基底で判定する方法を調べます。また、図形が退化している場合（三角形がつぶれて 1 本の線分になる場合など）に、定理が成り立たなくなることがあるので、そのような場合を排除する条件の扱いも学びます。以下、体は <InlineMath math="\mathbb{R}" /> または <InlineMath math="\mathbb{C}" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の代数化</h2>

            <p className="leading-relaxed">幾何の定理に出てくる点の座標のうち、自由に選べるものを <InlineMath math="u_1, \ldots, u_m" />、他の点との関係で決まるものを <InlineMath math="x_1, \ldots, x_n" /> と書き、仮定と結論を、これらの多項式で表します。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (幾何の定理の代数化)">
                <p>幾何の定理の<b>代数化（algebraization）</b>とは、自由な座標 <InlineMath math="u_1, \ldots, u_m" /> と、従属な座標 <InlineMath math="x_1, \ldots, x_n" /> の多項式環 <InlineMath math="K[u_1, \ldots, u_m, x_1, \ldots, x_n]" /> で、仮定を表す多項式 <InlineMath math="h_1, \ldots, h_r" /> と、結論を表す多項式 <InlineMath math="g" /> を定めることである。定理は、次の主張として表される。</p>
                <BlockMath math="h_1 = \cdots = h_r = 0 \ \Longrightarrow\ g = 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (平行四辺形の対角線)">
                <p>平行四辺形 <InlineMath math="ABCD" /> で、<InlineMath math="A = (0, 0)" />、<InlineMath math="B = (u_1, 0)" />、<InlineMath math="D = (u_2, u_3)" /> は自由に選べる。<InlineMath math="C = (x_1, x_2)" />、対角線 <InlineMath math="AC" /> と <InlineMath math="BD" /> の交点を <InlineMath math="P = (x_3, x_4)" /> とする。</p>
                <p className="mt-2">仮定は、<InlineMath math="AB \parallel DC" />、<InlineMath math="BC \parallel AD" />、<InlineMath math="P" /> が <InlineMath math="AC" /> 上、<InlineMath math="P" /> が <InlineMath math="BD" /> 上である。2 つのベクトルの平行を、成分の外積が 0 になることで表すと、次の 4 式を得る。</p>
                <BlockMath math="\begin{aligned} h_1 &= x_2 - u_3 \\ h_2 &= (x_1 - u_1) u_3 - x_2 u_2 \\ h_3 &= x_3 x_2 - x_4 x_1 \\ h_4 &= (x_3 - u_1) u_3 - x_4 (u_2 - u_1) \end{aligned}" />
                <p>結論は、<InlineMath math="P" /> が <InlineMath math="AC" /> の中点であること、すなわち <InlineMath math="g = 2 x_3 - x_1" />（と <InlineMath math="2 x_4 - x_2" />）が 0 になることである。たとえば <InlineMath math="u = (u_1, u_2, u_3) = (4, 1, 2)" /> では、<InlineMath math="C = (5, 2)" />、<InlineMath math="P = (5/2, 1)" /> で、仮定の 4 式がすべて 0 になる。</p>
            </ContentBox>

            <p className="leading-relaxed">この数値例を、図で確かめます。</p>

            <Figure label="Figure 4.3-1" caption={<>平行四辺形 <InlineMath math="ABCD" />（<InlineMath math="A = (0, 0)" />、<InlineMath math="B = (4, 0)" />、<InlineMath math="D = (1, 2)" />、<InlineMath math="C = (5, 2)" />）と、対角線の交点 <InlineMath math="P = (5/2, 1)" />。<InlineMath math="P" /> は <InlineMath math="AC" /> の中点である（Example 4.3-1）。</>}>
                <Fig4_3_1 />
            </Figure>

            <p className="leading-relaxed">結論が、仮定のイデアルの根基に入れば、結論が成り立つことが示せます。ここで根基は、Definition 3.4-1 で定義したもので、そこで示したとおり、根基の元は、零点集合の全点で 0 になります。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (根基と定理の成立)">
                <p>仮定のイデアルを <InlineMath math="H = \langle h_1, \ldots, h_r \rangle" /> とする。<InlineMath math="g \in \sqrt{H}" /> ならば、<InlineMath math="h_1 = \cdots = h_r = 0" /> を満たすすべての点で、<InlineMath math="g = 0" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.4-1 により、<InlineMath math="g \in \sqrt{H}" /> は <InlineMath math="V(H)" /> のすべての点で 0 になる。<InlineMath math="V(H)" /> は、<InlineMath math="h_1, \ldots, h_r" /> の共通零点の集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">退化条件</h2>

            <p className="leading-relaxed">幾何の定理は、「三角形がつぶれていない」のような、暗黙の仮定のもとで成り立つことが多く、代数化した主張では、その仮定が抜けています。Example 4.3-1 では、実際に、結論 <InlineMath math="g" /> 自体は、仮定のイデアルの根基に入りません。しかし、非退化条件を表す多項式を掛けると、入ります。</p>

            <ContentBox type="example" title="Example 4.3-2 (非退化条件が必要な場合)">
                <p>Example 4.3-1 の <InlineMath math="H = \langle h_1, h_2, h_3, h_4 \rangle" /> について、グレブナー基底による割り算で、次を確かめられる。</p>
                <BlockMath math="u_1 u_3 (2 x_3 - x_1) \in H, \qquad u_1 u_3 (2 x_4 - x_2) \in H" />
                <p><InlineMath math="u_1 \ne 0" /> は <InlineMath math="A \ne B" /> を、<InlineMath math="u_3 \ne 0" /> は <InlineMath math="D" /> が直線 <InlineMath math="AB" /> 上にないことを表す。つまり、<InlineMath math="u_1 u_3 \ne 0" /> は、<InlineMath math="ABCD" /> が実際に面積を持つ平行四辺形であるという条件である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、非退化条件の多項式 <InlineMath math="d" /> を掛けた <InlineMath math="dg" /> が根基に入れば、<InlineMath math="d \ne 0" /> の範囲で、定理が成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (非退化条件つきの定理)">
                <p>多項式 <InlineMath math="d" /> について <InlineMath math="d g \in \sqrt{H}" /> ならば、<InlineMath math="h_1 = \cdots = h_r = 0" /> かつ <InlineMath math="d \ne 0" /> を満たすすべての点で、<InlineMath math="g = 0" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a" /> を、仮定の多項式がすべて 0 になる点で、<InlineMath math="d(a) \ne 0" /> を満たすものとする。<InlineMath math="d g \in \sqrt{H}" /> と Proposition 3.4-1 により、<InlineMath math="d(a) g(a) = 0" /> である。<InlineMath math="d(a) \ne 0" /> なので、<InlineMath math="g(a) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非退化条件を外すと、定理が成り立たない例があることも、確かめておきます。</p>

            <ContentBox type="example" title="Example 4.3-3 (退化した場合の反例)">
                <p>Example 4.3-1 で <InlineMath math="u_3 = 0" /> とすると、<InlineMath math="D" /> が直線 <InlineMath math="AB" /> 上にある退化した場合になる。<InlineMath math="(u_1, u_2, u_3) = (1, 0, 0)" />、<InlineMath math="(x_1, x_2, x_3, x_4) = (5, 0, 0, 0)" /> を取ると、次のようになる。</p>
                <BlockMath math="\begin{aligned} h_1 &= 0 - 0 = 0, \\ h_2 &= 4 \cdot 0 - 0 = 0, \\ h_3 &= 0 \cdot 0 - 0 \cdot 5 = 0, \\ h_4 &= (-1) \cdot 0 - 0 \cdot (-1) = 0 \end{aligned}" />
                <p>仮定の 4 式はすべて 0 になるが、<InlineMath math="2 x_3 - x_1 = -5 \ne 0" /> で、結論は成り立たない。したがって、<InlineMath math="g = 2 x_3 - x_1" /> は、Proposition 4.3-1 の意味では、<InlineMath math="\sqrt{H}" /> に属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">一方で、非退化条件が不要な定理もあります。その場合は、結論が、仮定のイデアルの元になります。</p>

            <ContentBox type="example" title="Example 4.3-4 (中点連結定理)">
                <p>三角形 <InlineMath math="ABC" />（<InlineMath math="A = (0, 0)" />、<InlineMath math="B = (u_1, 0)" />、<InlineMath math="C = (u_2, u_3)" />）で、<InlineMath math="AB" /> の中点を <InlineMath math="M = (x_1, x_2)" />、<InlineMath math="AC" /> の中点を <InlineMath math="N = (x_3, x_4)" /> とする。仮定は次の 4 式である。</p>
                <BlockMath math="h_1 = 2 x_1 - u_1, \quad h_2 = 2 x_2, \quad h_3 = 2 x_3 - u_2, \quad h_4 = 2 x_4 - u_3" />
                <p>結論は、<InlineMath math="MN \parallel BC" /> で、外積を使うと次の式である。</p>
                <BlockMath math="g = (x_3 - x_1) u_3 - (x_4 - x_2)(u_2 - u_1)" />
                <p>仮定の 4 式が 0 になると、<InlineMath math="x_1 = u_1/2" />、<InlineMath math="x_2 = 0" />、<InlineMath math="x_3 = u_2/2" />、<InlineMath math="x_4 = u_3/2" /> なので、<InlineMath math="g = \dfrac{u_2 - u_1}{2} u_3 - \dfrac{u_3}{2} (u_2 - u_1) = 0" /> である。実際、<InlineMath math="g" /> は <InlineMath math="H" /> の元で、グレブナー基底による割り算の余りが 0 になる。この場合、非退化条件は不要で、三角形がつぶれていても、定理は成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の方法についての注意を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (実数の幾何と複素数の零点)">
                <p>代数化した主張は、複素数を座標とする点も含めて、すべての共通零点で、結論が成り立つことを要求します。実数の平面幾何の定理は、実数の点だけで成り立てばよいので、複素数の零点を含む分だけ、判定が厳しくなります。したがって、結論が <InlineMath math="\sqrt{H}" /> に入らなくても、実数の点では定理が成り立つことがあります。この難しさを扱う方法として、呉の方法（多項式の擬剰余を使う方法）や、実代数幾何を使う判定法があります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>幾何の定理は、座標の多項式 <InlineMath math="h_1, \ldots, h_r" />（仮定）と <InlineMath math="g" />（結論）に代数化される。</li>
                    <li><InlineMath math="g \in \sqrt{H}" /> ならば、仮定の共通零点で結論が成り立つ。</li>
                    <li>退化した図形では定理が成り立たないことがあり、非退化条件の多項式 <InlineMath math="d" /> を掛けた <InlineMath math="dg \in \sqrt{H}" /> を確かめればよい。</li>
                    <li>非退化条件が不要な定理では、結論そのものが <InlineMath math="H" /> の元になる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
