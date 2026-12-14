import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function CenterManifoldTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平衡点が双曲型でないとき、線形化の固有値の一部は、虚軸上にあります。その方向（中心部分空間）では、線形化は何も決めず、振る舞いは非線形項で決まります。中心多様体は、中心部分空間に接する不変な曲面で、系の長時間の挙動を、より低次元の系に縮約するための舞台です。本節では、中心多様体を定義し、その存在定理と、テイラー展開による近似法を学びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中心多様体の定義</h2>
            <p className="leading-relaxed">平衡点を原点にとり、座標を <InlineMath math="E^c" /> の座標 <InlineMath math="u" /> と、双曲的な部分 <InlineMath math="E^s\oplus E^u" /> の座標 <InlineMath math="v" /> に分けて、系を次の形に書きます。</p>
            <BlockMath math="\begin{aligned} \dot u &= Bu+g(u,v), \\ \dot v &= Cv+k(u,v) \end{aligned}" />
            <p className="leading-relaxed">ここで <InlineMath math="B" /> の固有値の実部はすべて <InlineMath math="0" />、<InlineMath math="C" /> は双曲型で、<InlineMath math="g,k" /> は <InlineMath math="C^r" /> 級で、<InlineMath math="g(0)=0,\ k(0)=0,\ Dg(0)=0,\ Dk(0)=0" /> を満たすとします。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (局所中心多様体)">
                <p>原点の近傍 <InlineMath math="N" /> と <InlineMath math="C^k" /> 級の関数 <InlineMath math="h : N_c\to E^h" />（<InlineMath math="E^h = E^s\oplus E^u" />、<InlineMath math="N_c\subset E^c" /> は原点の近傍）で、<InlineMath math="h(0) = 0" />、<InlineMath math="Dh(0) = 0" /> を満たすものがあり、グラフ <InlineMath math="W^c_{\mathrm{loc}} = \{(u,h(u))\}" /> が <InlineMath math="N" /> の中で局所不変（<InlineMath math="W^c_{\mathrm{loc}}" /> から出発した解は、<InlineMath math="N" /> にとどまる間、<InlineMath math="W^c_{\mathrm{loc}}" /> にとどまる）であるとき、<InlineMath math="W^c_{\mathrm{loc}}" /> を<b>局所中心多様体（local center manifold）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (中心多様体の非一意性)">
                <p><InlineMath math="\dot x = x^2,\ \dot y = -y" /> では、<InlineMath math="E^c" /> は <InlineMath math="x" /> 軸、<InlineMath math="E^s" /> は <InlineMath math="y" /> 軸である。<InlineMath math="y = h(x)" /> が不変であることは、<InlineMath math="h'(x)x^2 = -h(x)" /> と同値で、<InlineMath math="x<0" /> では一般解が <InlineMath math="h(x) = Ce^{1/x}" /> である。<InlineMath math="x\to0^-" /> で、この関数はすべての階数の導関数とともに <InlineMath math="0" /> に収束するので、</p>
                <BlockMath math="h(x) = \begin{cases} Ce^{1/x} & (x<0), \\ 0 & (x\ge0) \end{cases}" />
                <p>は <InlineMath math="C^\infty" /> 級の中心多様体である。定数 <InlineMath math="C" /> は任意なので、中心多様体は無数にあり、一意的でない。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>中心多様体の非一意性。</>}>
                <Fig4_1_1 />
            </Figure>

            <p className="leading-relaxed">中心多様体は、次の不変性方程式で特徴づけられます。この方程式から、<InlineMath math="h" /> のテイラー係数を計算します。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (不変性方程式)">
                <p>滑らかな関数 <InlineMath math="h" /> のグラフが局所不変であることは、次の方程式と同値である。</p>
                <BlockMath math="Dh(u)\bigl(Bu+g(u,h(u))\bigr) = Ch(u)+k(u,h(u))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>グラフが不変であるとは、グラフ上から出発した解 <InlineMath math="(u(t),v(t))" /> が <InlineMath math="v(t) = h(u(t))" /> を満たし続けることである。両辺を <InlineMath math="t" /> で微分すれば、<InlineMath math="\dot v = Dh(u)\dot u" /> となり、方程式に代入して <InlineMath math="Dh(u)(Bu+g)=Ch+k" /> を得る。逆に、この方程式が成り立つなら、<InlineMath math="\dot u = Bu+g(u,h(u))" /> の解 <InlineMath math="u(t)" /> に対し <InlineMath math="v = h(u(t))" /> が、<InlineMath math="\dot v = Cv+k(u,v)" /> を満たす。解の一意性により、グラフ上から出発した解はグラフにとどまる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中心多様体定理</h2>
            <p className="leading-relaxed">中心多様体の存在は、次の定理で保証されます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (中心多様体定理)">
                <p>上の系で <InlineMath math="g,k" /> が <InlineMath math="C^r" /> 級（<InlineMath math="r\ge1" />）とする。このとき、任意の <InlineMath math="k\le r" /> に対し、原点の近傍 <InlineMath math="N" /> と、<InlineMath math="C^k" /> 級の局所中心多様体 <InlineMath math="W^c_{\mathrm{loc}}" /> が存在する。さらに、<InlineMath math="N" /> 内に全時間（<InlineMath math="t\in\mathbb{R}" />）とどまる解は、すべて <InlineMath math="W^c_{\mathrm{loc}}" /> の上にある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>非線形項 <InlineMath math="g,k" /> を、原点の近傍の外で打ち切って、<InlineMath math="C^1" /> ノルムが小さな関数 <InlineMath math="\tilde g,\tilde k" /> にとりかえる。<InlineMath math="C" /> の固有値の実部の絶対値の最小を <InlineMath math="2\beta" /> として、<InlineMath math="0<\eta<\beta" /> を固定する。重みつき空間 <InlineMath math="\displaystyle X_\eta = \{x : \sup_te^{-\eta|t|}|x(t)|<\infty\}" /> で、<InlineMath math="C^s" /> 部分と <InlineMath math="C^u" /> 部分を、それぞれ過去からと未来からの積分で表す。</p>
                <BlockMath math="\begin{aligned} v(t) &= \int_{-\infty}^te^{(t-s)C_s}\tilde k_s(u,v)\,ds \\ &\quad - \int_t^\infty e^{(t-s)C_u}\tilde k_u(u,v)\,ds \end{aligned}" />
                <p>中心方向 <InlineMath math="\dot u = Bu+\tilde g(u,v)" /> に、初期値 <InlineMath math="u(0) = \xi\in E^c" /> を与える。<InlineMath math="e^{tB}" /> の増大度が <InlineMath math="\eta" /> より小さい（実部が <InlineMath math="0" />）ことから、<InlineMath math="v" /> の右辺は <InlineMath math="X_\eta" /> で縮小写像になる（スペクトルの隙間 <InlineMath math="\beta-\eta>0" /> による）。不動点として <InlineMath math="v(t;\xi)" /> が定まり、<InlineMath math="h(\xi) = v(0;\xi)" /> とおいて、そのグラフが不変となる。<InlineMath math="h" /> の <InlineMath math="C^k" /> 級の滑らかさは、<InlineMath math="k" /> を増やすごとに、重み <InlineMath math="\eta" /> の条件 <InlineMath math="k\eta<\beta" /> が厳しくなるため、近傍 <InlineMath math="N" /> が <InlineMath math="k" /> に依存して小さくなる。<InlineMath math="Dh(0) = 0" /> は <InlineMath math="D\tilde k(0) = 0" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理で保証される <InlineMath math="h" /> は、具体的には書けませんが、テイラー展開を不変性方程式から逐次的に決められます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (中心多様体の近似)">
                <p><InlineMath math="\psi : N_c\to E^h" /> が <InlineMath math="C^1" /> 級で、<InlineMath math="\psi(0) = 0,\ D\psi(0) = 0" /> を満たし、<InlineMath math="q>1" /> について、次が成り立つとする。</p>
                <BlockMath math="\begin{aligned}D\psi(u)\bigl(Bu+g(u,\psi(u))\bigr)&-C\psi(u)-k(u,\psi(u))\\&= O(|u|^q)\end{aligned}" />
                <p>このとき、中心多様体を表す関数 <InlineMath math="h" /> は、<InlineMath math="h(u)-\psi(u) = O(|u|^q)" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="w = h-\psi" /> は、不変性方程式の差をとることで、<InlineMath math="Dw(u)Bu-Cw = O(|u|^q)" /> の形の方程式を、小さな補正項を除いて満たす。この方程式を、<InlineMath math="E^s" /> 成分は過去から、<InlineMath math="E^u" /> 成分は未来からの積分で解き、<InlineMath math="C" /> の固有値の実部がゼロから離れていることと、<InlineMath math="e^{tB}" /> の増大度が小さいことを使うと、<InlineMath math="|w(u)|\le K|u|^q" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">中心多様体を、テイラー展開で具体的に求めます。</p>

            <ContentBox type="example" title="Example 4.1-2 (テイラー展開による中心多様体の計算)">
                <p><InlineMath math="\dot x = x^2,\ \dot y = -y+x^2" /> で、<InlineMath math="y = h(x) = a_2x^2+a_3x^3+a_4x^4+\cdots" /> とおく。不変性方程式は <InlineMath math="h'(x)x^2 = -h(x)+x^2" /> である。左辺は <InlineMath math="2a_2x^3+3a_3x^4+\cdots" />、右辺は <InlineMath math="(1-a_2)x^2-a_3x^3-a_4x^4-\cdots" /> である。係数を比べて、<InlineMath math="a_2 = 1" />、<InlineMath math="a_3 = -2a_2 = -2" />、<InlineMath math="a_4 = -3a_3 = 6" /> を得る。</p>
                <BlockMath math="h(x) = x^2-2x^3+6x^4-\cdots" />
                <p>よって中心多様体上の流れは、<InlineMath math="\dot x = x^2" /> であり、原点は半安定である。</p>
            </ContentBox>
            <p className="leading-relaxed">この例は、非線形項が、中心多様体への「寄与」を持つことを示しています。</p>

            <ContentBox type="remark" title="中心多様体の一意性と滑らかさ">
                <p>Example 4.1-1 が示すように、中心多様体は一般に一意ではありません。しかし、すべての中心多様体は、同じテイラー展開をもちます（Theorem 4.1-2 による）。したがって、テイラー係数による議論には曖昧さがありません。また、<InlineMath math="k" /> を大きくとると、定理の近傍 <InlineMath math="N" /> が小さくなり、一般には <InlineMath math="C^\infty" /> 級の中心多様体が存在するとは限りません。一方、実解析的な系でも、中心多様体が解析的になるとは限らず、テイラー級数が発散することもあります（Example 4.1-2 の級数は、係数が階乗的に増加し、発散します）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>局所中心多様体は、中心部分空間に接する局所不変なグラフで、一般には一意でない（Definition 4.1-1、Example 4.1-1）。</li>
                    <li>グラフが不変であることは、不変性方程式で表される（Proposition 4.1-1）。</li>
                    <li>中心多様体は <InlineMath math="C^k" /> 級で存在し、そのテイラー展開は不変性方程式から決まる（Theorem 4.1-1、Theorem 4.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
