import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function ScalarFieldAndGradient() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ベクトル解析は、空間の各点に量が割り当てられた「場」を微分・積分する理論です。多変数関数の偏微分や重積分は微分積分学の基本ですが、本トピックではそれを物理的・幾何学的な意味をもつ演算子（勾配・発散・回転）として整理し、最後にはグリーン・ガウス・ストークスの積分定理に到達します。本節では、空間の各点に数を対応させるスカラー場と、その変化を表す勾配を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内積・外積とスカラー場</h2>

            <p>
                ベクトル解析の公式は、3次元ベクトルの内積と外積で書かれます。線形代数学の基本事項ですが、記号と成分表示を確認しておきます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (内積と外積)">
                <p><InlineMath math="\mathbf{A} = (A_1, A_2, A_3)" />、<InlineMath math="\mathbf{B} = (B_1, B_2, B_3) \in \mathbb{R}^3" /> に対して、</p>
                <BlockMath math="\mathbf{A} \cdot \mathbf{B} = A_1 B_1 + A_2 B_2 + A_3 B_3" />
                <p className="mt-2">を<b>内積（ドット積、inner product）</b>という。また</p>
                <BlockMath math="\mathbf{A} \times \mathbf{B} = (A_2 B_3 - A_3 B_2,\ A_3 B_1 - A_1 B_3,\ A_1 B_2 - A_2 B_1)" />
                <p className="mt-2">を<b>外積（クロス積、ベクトル積、cross product）</b>という。基本ベクトルを <InlineMath math="\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3" /> とすると、外積は形式的な行列式</p>
                <BlockMath math="\mathbf{A} \times \mathbf{B} = \begin{vmatrix} \mathbf{e}_1 & \mathbf{e}_2 & \mathbf{e}_3 \\ A_1 & A_2 & A_3 \\ B_1 & B_2 & B_3 \end{vmatrix}" />
                <p className="mt-2">を第1行で展開したものとして覚えられる。ベクトルの大きさを <InlineMath math="|\mathbf{A}| = \sqrt{\mathbf{A} \cdot \mathbf{A}}" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (内積と外積の計算)">
                <p><InlineMath math="\mathbf{A} = (1, 2, 3)" />、<InlineMath math="\mathbf{B} = (4, -5, 6)" /> とする。</p>
                <BlockMath math="\mathbf{A} \cdot \mathbf{B} = 4 - 10 + 18 = 12" />
                <p className="mt-2">である。外積は</p>
                <BlockMath math="\begin{aligned} \mathbf{A} \times \mathbf{B} &= (2 \cdot 6 - 3 \cdot (-5),\ 3 \cdot 4 - 1 \cdot 6,\ 1 \cdot (-5) - 2 \cdot 4) \\ &= (27, 6, -13) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="(27, 6, -13) \cdot (1, 2, 3) = 27 + 12 - 39 = 0" />、<InlineMath math="(27, 6, -13) \cdot (4, -5, 6) = 108 - 30 - 78 = 0" /> なので、外積は <InlineMath math="\mathbf{A}" /> と <InlineMath math="\mathbf{B}" /> の両方に直交している。</p>

            </ContentBox>

            <p>
                内積の値はスカラー、外積の値はベクトルです。次に、空間の各点にスカラーを対応させる「場」を定義します。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (スカラー場)">
                <p>開集合 <InlineMath math="U \subset \mathbb{R}^n" /> 上で定義された実数値関数 <InlineMath math="f : U \to \mathbb{R}" /> を、<InlineMath math="U" /> 上の<b>スカラー場（scalar field）</b>という。定数 <InlineMath math="c" /> に対して集合 <InlineMath math="\{\mathbf{x} \in U \mid f(\mathbf{x}) = c\}" /> を、<InlineMath math="n = 3" /> のとき<b>等値面（等位面、level surface）</b>、<InlineMath math="n = 2" /> のとき<b>等高線（level curve）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (等高線と等値面)">
                <p>(1) <InlineMath math="h(x, y) = x^2 + y^2" /> の等高線 <InlineMath math="h = c" /> は、<InlineMath math="c > 0" /> のとき原点中心で半径 <InlineMath math="\sqrt{c}" /> の円であり、<InlineMath math="c = 0" /> のとき原点のみ、<InlineMath math="c < 0" /> のとき空集合である。</p>
                <p className="mt-2">(2) <InlineMath math="f(x, y, z) = x^2 + y^2 + z^2" /> の等値面 <InlineMath math="f = c" />（<InlineMath math="c > 0" />）は、原点中心で半径 <InlineMath math="\sqrt{c}" /> の球面である。気温分布や気圧分布もスカラー場の例であり、天気図の等圧線は気圧の等高線である。</p>

            </ContentBox>

            <p>
                外積には、3次元特有の性質と向きの約束があります。
            </p>

            <ContentBox type="remark" title="外積と右手系">
                <p>外積は3次元空間に特有の演算です。<InlineMath math="\mathbf{A} \times \mathbf{B}" /> は <InlineMath math="\mathbf{A}" /> と <InlineMath math="\mathbf{B}" /> の両方に直交し、その長さは2つのベクトルが張る平行四辺形の面積に等しくなります。向きは <InlineMath math="\mathbf{A}" /> から <InlineMath math="\mathbf{B}" /> へ右ねじを回したときに進む向きで、<InlineMath math="\mathbf{e}_1 \times \mathbf{e}_2 = \mathbf{e}_3" /> となる座標系（右手系）を使うことが前提です。本トピックでは常に右手系を用います。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">方向微分</h2>

            <p>
                スカラー場がある方向に沿ってどれだけ変化するかを測るのが方向微分です。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 (方向微分)">
                <p><InlineMath math="f" /> を開集合 <InlineMath math="U \subset \mathbb{R}^n" /> 上のスカラー場、<InlineMath math="\mathbf{p} \in U" />、<InlineMath math="\mathbf{u}" /> を単位ベクトル（<InlineMath math="|\mathbf{u}| = 1" />）とする。極限</p>
                <BlockMath math="D_{\mathbf{u}} f(\mathbf{p}) = \lim_{h \to 0} \frac{f(\mathbf{p} + h\mathbf{u}) - f(\mathbf{p})}{h}" />
                <p className="mt-2">が存在するとき、これを <InlineMath math="f" /> の点 <InlineMath math="\mathbf{p}" /> における <InlineMath math="\mathbf{u}" /> 方向の<b>方向微分（directional derivative）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (定義による方向微分の計算)">
                <p><InlineMath math="f(x, y) = xy" />、<InlineMath math="\mathbf{p} = (1, 2)" />、<InlineMath math="\mathbf{u} = (3/5, 4/5)" /> とする。<InlineMath math="|\mathbf{u}| = 1" /> である。</p>
                <BlockMath math="f(\mathbf{p} + h\mathbf{u}) = \left(1 + \frac{3h}{5}\right)\left(2 + \frac{4h}{5}\right) = 2 + 2h + \frac{12h^2}{25}" />
                <p className="mt-2">なので</p>
                <BlockMath math="\frac{f(\mathbf{p} + h\mathbf{u}) - f(\mathbf{p})}{h} = 2 + \frac{12h}{25} \to 2 \quad (h \to 0)" />
                <p className="mt-2">となり、<InlineMath math="D_{\mathbf{u}} f(1, 2) = 2" /> である。</p>

            </ContentBox>

            <p>
                方向微分は、偏微分を任意の方向へ広げたものです。
            </p>

            <ContentBox type="remark" title="偏微分との関係">
                <p><InlineMath math="\mathbf{u} = \mathbf{e}_1 = (1, 0, 0)" /> のとき、方向微分は <InlineMath math="\displaystyle \lim_{h \to 0} (f(x + h, y, z) - f(x, y, z))/h" /> となり、偏微分 <InlineMath math="\partial f/\partial x" /> に一致します。つまり偏微分は座標軸の方向の方向微分です。逆に、すべての方向微分を知るには偏微分だけで十分であることを、次の Theorem 1.1-1 で示します。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">勾配ベクトル</h2>

            <p>
                各方向の変化率をひとまとめにするのが勾配ベクトルです。
            </p>

            <ContentBox type="definition" title="Definition 1.1-4 (勾配)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> 上の <InlineMath math="C^1" /> 級スカラー場 <InlineMath math="f" /> に対して、</p>
                <BlockMath math="\nabla f = \mathrm{grad}\, f = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}, \frac{\partial f}{\partial z}\right)" />
                <p className="mt-2">を <InlineMath math="f" /> の<b>勾配（gradient）</b>という。記号 <InlineMath math="\nabla" /> は<b>ナブラ（nabla）</b>と読み、形式的なベクトル <InlineMath math="\nabla = (\partial/\partial x, \partial/\partial y, \partial/\partial z)" /> を<b>ハミルトン演算子（Hamilton operator）</b>ともいう。2変数の場合も同様に <InlineMath math="\nabla f = (f_x, f_y)" /> と定める。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (勾配の計算)">
                <p><InlineMath math="f(x, y) = x^2 + 4y^2" /> のとき、<InlineMath math="\nabla f = (2x, 8y)" /> である。点 <InlineMath math="(1, 1)" /> では <InlineMath math="\nabla f(1, 1) = (2, 8)" />、点 <InlineMath math="(2, 0)" /> では <InlineMath math="\nabla f(2, 0) = (4, 0)" /> である。</p>

            </ContentBox>

            <p>
                勾配を使うと、あらゆる方向の方向微分が内積で計算できます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (方向微分と勾配の関係)">
                <p><InlineMath math="f" /> を開集合 <InlineMath math="U \subset \mathbb{R}^3" /> 上の <InlineMath math="C^1" /> 級スカラー場、<InlineMath math="\mathbf{p} \in U" />、<InlineMath math="\mathbf{u}" /> を単位ベクトルとする。このとき方向微分 <InlineMath math="D_{\mathbf{u}} f(\mathbf{p})" /> は存在して</p>
                <BlockMath math="D_{\mathbf{u}} f(\mathbf{p}) = \nabla f(\mathbf{p}) \cdot \mathbf{u}" />
                <p className="mt-2">が成り立つ。さらに <InlineMath math="\nabla f(\mathbf{p}) \neq \mathbf{0}" /> ならば、<InlineMath math="D_{\mathbf{u}} f(\mathbf{p})" /> の最大値は <InlineMath math="|\nabla f(\mathbf{p})|" /> であり、それは <InlineMath math="\mathbf{u} = \nabla f(\mathbf{p})/|\nabla f(\mathbf{p})|" /> のときに限り達成される。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> は開集合なので、<InlineMath math="|h|" /> が十分小さいとき <InlineMath math="\mathbf{p} + h\mathbf{u} \in U" /> である。<InlineMath math="g(h) = f(\mathbf{p} + h\mathbf{u})" /> とおくと、<InlineMath math="f" /> は <InlineMath math="C^1" /> 級なので連鎖律（微分積分学）より <InlineMath math="g" /> は微分可能で</p>
                <BlockMath math="\begin{aligned} g'(h) &= \frac{\partial f}{\partial x}(\mathbf{p} + h\mathbf{u})\,u_1 + \frac{\partial f}{\partial y}(\mathbf{p} + h\mathbf{u})\,u_2 \\ &\quad + \frac{\partial f}{\partial z}(\mathbf{p} + h\mathbf{u})\,u_3 \end{aligned}" />
                <p className="mt-2">である。方向微分の定義は <InlineMath math="g'(0)" /> そのものなので、<InlineMath math="D_{\mathbf{u}} f(\mathbf{p}) = g'(0) = \nabla f(\mathbf{p}) \cdot \mathbf{u}" /> を得る。</p>
                <p className="mt-2">後半を示す。コーシー＝シュワルツの不等式より</p>
                <BlockMath math="\nabla f(\mathbf{p}) \cdot \mathbf{u} \le |\nabla f(\mathbf{p})|\,|\mathbf{u}| = |\nabla f(\mathbf{p})|" />
                <p className="mt-2">であり、等号は <InlineMath math="\mathbf{u}" /> が <InlineMath math="\nabla f(\mathbf{p})" /> の正の定数倍のとき、すなわち <InlineMath math="\mathbf{u} = \nabla f(\mathbf{p})/|\nabla f(\mathbf{p})|" /> のときに限り成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理から、勾配の向きは <InlineMath math="f" /> が最も急に増加する方向であり、勾配の大きさはその最大の増加率であることがわかります。
            </p>

            <ContentBox type="example" title="Example 1.1-5 (勾配による方向微分の計算)">
                <p>Example 1.1-3 の <InlineMath math="f(x, y) = xy" /> では <InlineMath math="\nabla f = (y, x)" /> なので、<InlineMath math="\nabla f(1, 2) = (2, 1)" /> である。Theorem 1.1-1 より</p>
                <BlockMath math="D_{\mathbf{u}} f(1, 2) = (2, 1) \cdot \left(\frac{3}{5}, \frac{4}{5}\right) = \frac{6}{5} + \frac{4}{5} = 2" />
                <p className="mt-2">となり、定義から計算した値と一致する。点 <InlineMath math="(1, 2)" /> での最大増加率は <InlineMath math="|\nabla f(1, 2)| = \sqrt{5}" /> で、その方向は <InlineMath math="(2, 1)/\sqrt{5}" /> である。</p>

            </ContentBox>

            <p>
                勾配は、等値面に対しても幾何学的な意味をもちます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-2 (等値面と勾配の直交性)">
                <p><InlineMath math="f" /> を開集合 <InlineMath math="U \subset \mathbb{R}^3" /> 上の <InlineMath math="C^1" /> 級スカラー場とし、<InlineMath math="\mathbf{r} : (-\delta, \delta) \to U" /> を等値面 <InlineMath math="f = c" /> 上にある微分可能な曲線とする（すべての <InlineMath math="t" /> で <InlineMath math="f(\mathbf{r}(t)) = c" />）。このとき、すべての <InlineMath math="t" /> で</p>
                <BlockMath math="\nabla f(\mathbf{r}(t)) \cdot \mathbf{r}'(t) = 0" />
                <p className="mt-2">が成り立つ。すなわち、勾配は等値面上の曲線の接ベクトルと直交する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(\mathbf{r}(t)) = c" /> の両辺を <InlineMath math="t" /> で微分する。右辺は定数なので微分は <InlineMath math="0" /> である。左辺は連鎖律より</p>
                <BlockMath math="\begin{aligned} \frac{d}{dt} f(\mathbf{r}(t)) &= \frac{\partial f}{\partial x} x'(t) + \frac{\partial f}{\partial y} y'(t) + \frac{\partial f}{\partial z} z'(t) \\ &= \nabla f(\mathbf{r}(t)) \cdot \mathbf{r}'(t) \end{aligned}" />
                <p className="mt-2">である。よって <InlineMath math="\nabla f(\mathbf{r}(t)) \cdot \mathbf{r}'(t) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                等値面上のどの曲線の接ベクトルとも直交するので、<InlineMath math="\nabla f \neq \mathbf{0}" /> の点では勾配は等値面の法線方向を向いています。2変数の場合も同じ証明で、勾配は等高線に直交します。
            </p>

            <ContentBox type="example" title="Example 1.1-6 (等高線と勾配の直交)">
                <p><InlineMath math="f(x, y) = x^2 + 4y^2" /> の点 <InlineMath math="(1, 1)" /> を通る等高線は楕円 <InlineMath math="x^2 + 4y^2 = 5" /> である。この楕円を点 <InlineMath math="(1, 1)" /> の近くで <InlineMath math="y" /> を <InlineMath math="x" /> の関数とみて微分すると <InlineMath math="2x + 8yy' = 0" /> なので、点 <InlineMath math="(1, 1)" /> で <InlineMath math="y' = -1/4" /> である。よって接ベクトルとして <InlineMath math="(4, -1)" /> がとれる。Example 1.1-4 の勾配 <InlineMath math="(2, 8)" /> との内積は <InlineMath math="8 - 8 = 0" /> であり、勾配が等高線に直交することが確かめられる。</p>

            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>等高線と勾配。<InlineMath math="f(x,y)=x^2+4y^2" /> の点 <InlineMath math="(1,1)" /> を通る等高線 <InlineMath math="x^2+4y^2=5" /> と、勾配 <InlineMath math="(2,8)" />、接ベクトル <InlineMath math="(4,-1)" />。両者は直交する。</>}>
                <Fig1_1_1 />
            </Figure>

            <p>
                勾配は物理学ではポテンシャルとして現れます。
            </p>

            <ContentBox type="remark" title="物理のポテンシャル">
                <p>力の場 <InlineMath math="\mathbf{F}" /> があるスカラー場 <InlineMath math="U" /> によって <InlineMath math="\mathbf{F} = -\nabla U" /> と書けるとき、<InlineMath math="U" /> を位置エネルギー（ポテンシャルエネルギー）といいます。地表付近の重力では <InlineMath math="U = mgz" /> で、<InlineMath math="\mathbf{F} = -\nabla U = (0, 0, -mg)" /> です。マイナス符号は、物体が位置エネルギーの低い方へ力を受けることを表しています。数学では符号をつけずに <InlineMath math="\mathbf{F} = \nabla\phi" /> となる <InlineMath math="\phi" /> をポテンシャルと呼ぶことが多く、§3.4 ではこちらの約束を使います。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「スカラー場と勾配（grad）」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「ベクトル場と発散（div）」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>内積はスカラー、外積は両方のベクトルに直交するベクトルであり、外積は右手系で定義される。</li>
                    <li>スカラー場は開集合上の実数値関数であり、その値が一定の集合が等値面・等高線である。</li>
                    <li><InlineMath math="C^1" /> 級スカラー場の方向微分は <InlineMath math="D_{\mathbf{u}} f = \nabla f \cdot \mathbf{u}" /> で与えられ、勾配の向きが最急上昇方向、大きさが最大増加率である。</li>
                    <li>勾配は等値面（等高線）に直交する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
