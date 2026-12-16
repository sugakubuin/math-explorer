import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_5 } from '../figures/Figures';

export default function RiemannianMetricDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">多様体には、長さも角度もまだありません。接空間に内積を与えると、曲線の長さ、2点間の距離、体積などが定義できるようになります。本節では、この内積の滑らかな族としてリーマン計量を定義し、球面や双曲空間などの基本例を作ります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン計量の定義と存在</h2>
            <p className="leading-relaxed">ユークリッド空間では、すべての接空間が同じ <InlineMath math="\mathbb{R}^n" /> で、1つの内積を共通に使えます。一般の多様体では接空間が点ごとに異なるので、各点に内積を与え、それが点とともに滑らかに変わることを要請します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (リーマン計量)">
                <p><InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> 上の滑らかな <InlineMath math="(0,2)" /> テンソル場 <InlineMath math="g" /> が、各点 <InlineMath math="p" /> で <InlineMath math="T_pM" /> 上の内積（対称で正定値な双線形形式）を与えるとき、<InlineMath math="g" /> を<b>リーマン計量（Riemannian metric）</b>、または<b>計量テンソル（metric tensor）</b>という。<InlineMath math="g_p(v,w)" /> は <InlineMath math="g(v,w)" />、<InlineMath math="\langle v,w\rangle" /> とも書く。組 <InlineMath math="(M,g)" /> を<b>リーマン多様体（Riemannian manifold）</b>という。</p>
                <p>局所座標 <InlineMath math="(x^1,\ldots,x^n)" /> に関する成分を次で定める。</p>
                <BlockMath math="g_{ij} = g\!\left(\frac{\partial}{\partial x^i}, \frac{\partial}{\partial x^j}\right)" />
                <p><InlineMath math="(g_{ij})" /> は各点で正定値な対称行列で、その逆行列の成分を <InlineMath math="g^{ij}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (ユークリッド空間)">
                <p><InlineMath math="\mathbb{R}^n" /> の標準計量は <InlineMath math="g_{ij} = \delta_{ij}" /> で与えられる。すなわち <InlineMath math="\displaystyle g = \sum_i (dx^i)^2" /> である。<InlineMath math="v = \sum v^i\partial_i" />、<InlineMath math="w = \sum w^i\partial_i" /> に対し <InlineMath math="\displaystyle g(v,w) = \sum_i v^iw^i" /> となり、標準内積に一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">計量は、あとから与える付加的な構造です。まず、どんな多様体にも計量が存在することを示します。証明には、4-6 多様体論 の Theorem 1.5-1（1 の分割）を使います。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (計量の存在)">
                <p>任意の滑らかな多様体 <InlineMath math="M" /> は、リーマン計量をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> のアトラス <InlineMath math="\{(U_\alpha,\varphi_\alpha)\}" /> と、それに従属する1の分割 <InlineMath math="\{\rho_\alpha\}" />（<InlineMath math="\mathrm{supp}\,\rho_\alpha \subset U_\alpha" />、局所有限）をとる。各 <InlineMath math="U_\alpha" /> 上で、標準計量の引き戻し <InlineMath math="\displaystyle h_\alpha = \sum_i (dx_\alpha^i)^2" /> は正定値な対称テンソル場である。<InlineMath math="\rho_\alpha h_\alpha" /> は <InlineMath math="U_\alpha" /> の外で <InlineMath math="0" /> と定めると、<InlineMath math="M" /> 全体の滑らかなテンソル場になる。</p>
                <BlockMath math="g = \sum_\alpha \rho_\alpha h_\alpha" />
                <p>とおく。和は局所有限なので <InlineMath math="g" /> は滑らかで、対称である。点 <InlineMath math="p" /> で <InlineMath math="\rho_\alpha(p) > 0" /> となる <InlineMath math="\alpha" /> が少なくとも1つあり（<InlineMath math="\sum\rho_\alpha = 1" />）、そのとき <InlineMath math="\rho_\alpha(p) h_\alpha" /> は <InlineMath math="T_pM" /> 上で正定値である。他の項は半正定値なので、<InlineMath math="v \ne 0" /> に対して <InlineMath math="g_p(v,v) > 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">計量は一意ではありません。同じ多様体に、長さの測り方の異なる計量を無数に与えられます。</p>

            <ContentBox type="example" title="Example 1.1-2 (同じ多様体の異なる計量)">
                <p><InlineMath math="\mathbb{R}" /> 上で <InlineMath math="g_1 = dx^2" /> と <InlineMath math="g_2 = e^{2x}dx^2" /> を考える。区間 <InlineMath math="[0,1]" /> の接ベクトル <InlineMath math="\partial_x" /> の長さは、<InlineMath math="g_1" /> では <InlineMath math="1" />、<InlineMath math="g_2" /> では <InlineMath math="e^x" /> である。よって区間 <InlineMath math="[0,1]" /> の長さは、<InlineMath math="g_1" /> では <InlineMath math="\displaystyle \int_0^1 dx = 1" />、<InlineMath math="g_2" /> では <InlineMath math="\displaystyle \int_0^1 e^x\,dx = e - 1" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球面と平坦トーラスの計量</h2>
            <p className="leading-relaxed">ユークリッド空間の中にある多様体には、周りの内積を制限して計量を作れます。球面とトーラスで、この計量を具体的に書き下します。</p>

            <ContentBox type="example" title="Example 1.1-3 (球面の計量)">
                <p>単位球面 <InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> の接空間は <InlineMath math="T_pS^n = p^{\perp}" /> である。各接空間に <InlineMath math="\mathbb{R}^{n+1}" /> の標準内積を制限したものは、滑らかなベクトル場 <InlineMath math="X, Y" /> に対して <InlineMath math="g(X,Y) = \langle X,Y\rangle" /> が滑らかな関数なので、リーマン計量である。これを <InlineMath math="S^n" /> の<b>標準計量</b>という。</p>
                <p><InlineMath math="n = 2" /> で球面座標 <InlineMath math="(\theta,\phi)" />（<InlineMath math="0 < \theta < \pi" />）をとる。</p>
                <BlockMath math="\begin{aligned} (x,y,z) &= (\sin\theta\cos\phi, \\ &\qquad \sin\theta\sin\phi, \cos\theta) \end{aligned}" />
                <p>座標ベクトルは次のとおりである。</p>
                <BlockMath math="\begin{aligned} \partial_\theta &= (\cos\theta\cos\phi, \cos\theta\sin\phi, -\sin\theta), \\ \partial_\phi &= (-\sin\theta\sin\phi, \sin\theta\cos\phi, 0) \end{aligned}" />
                <p>これらの内積は <InlineMath math="g_{\theta\theta} = 1" />、<InlineMath math="g_{\theta\phi} = 0" />、<InlineMath math="g_{\phi\phi} = \sin^2\theta" /> である。よって次を得る。</p>
                <BlockMath math="g = d\theta^2 + \sin^2\theta\, d\phi^2" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (平坦トーラス)">
                <p><InlineMath math="n" /> 次元トーラス <InlineMath math="T^n = S^1 \times \cdots \times S^1" /> では、各 <InlineMath math="S^1 = \mathbb{R}/\mathbb{Z}" /> の座標 <InlineMath math="\theta_i" /> は、チャートの取り替えで整数だけ変わる。座標変換 <InlineMath math="\theta_i' = \theta_i + m_i" />（<InlineMath math="m_i \in \mathbb{Z}" />）は <InlineMath math="d\theta_i' = d\theta_i" /> を満たす。したがって <InlineMath math="\displaystyle g = \sum_i d\theta_i^2" /> はチャートによらずに定まるリーマン計量であり、<b>平坦トーラス（flat torus）</b>の計量という。</p>
            </ContentBox>
            <p className="leading-relaxed">球面の計量は、曲がった空間の最初の例です。§4.2 で、この計量の曲率が <InlineMath math="1" /> であることを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲空間と共形計量</h2>
            <p className="leading-relaxed">球面とは対照的な曲がり方をする空間として、上半空間に別の計量を与えたものがあります。ユークリッド空間の内積を、場所ごとの倍率で伸び縮みさせた計量です。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (双曲空間)">
                <p>上半空間 <InlineMath math="\{x = (x^1,\ldots,x^n) \in \mathbb{R}^n : x^n > 0\}" /> に、次のリーマン計量を与えたものを<b>双曲空間（hyperbolic space）</b>（上半空間モデル）といい、<InlineMath math="\mathbb{H}^n" /> と書く。</p>
                <BlockMath math="g = \frac{1}{(x^n)^2}\sum_{i=1}^n (dx^i)^2" />
                <p><InlineMath math="n = 2" /> のときは<b>上半平面（upper half-plane）</b>といい、座標を <InlineMath math="(x,y)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (上半平面での長さの測り方)">
                <p><InlineMath math="\mathbb{H}^2" /> の点 <InlineMath math="(x,y)" /> で、接ベクトル <InlineMath math="v = \partial_x" /> の長さは <InlineMath math="\sqrt{g(v,v)} = 1/y" /> である。同じ見かけの長さのベクトルでも、<InlineMath math="y" /> が小さい（境界に近い）ほど長く、<InlineMath math="y" /> が大きいほど短い。たとえば水平な線分 <InlineMath math="\{(t,y) : 0 \le t \le 1\}" /> の長さは <InlineMath math="1/y" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>上半平面で、同じ見かけの長さの水平線分。</>}>
                <Fig1_1_5 />
            </Figure>
            <p className="leading-relaxed">倍率が点ごとに変わる計量を、一般的な枠組みで扱います。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (共形計量)">
                <p>リーマン計量 <InlineMath math="g" /> と、滑らかな正値関数 <InlineMath math="\lambda" /> に対し、<InlineMath math="\tilde g = \lambda g" /> もリーマン計量である。<InlineMath math="\tilde g" /> を <InlineMath math="g" /> に<b>共形（conformal）</b>な計量という。共形な計量は、同じ点の2つのベクトルのなす角を変えない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-6 (ポアンカレ球)">
                <p>単位開球 <InlineMath math="B^n = \{x : |x| < 1\}" /> 上の計量</p>
                <BlockMath math="g_B = \frac{4}{(1-|x|^2)^2}\sum_{i=1}^n (dx^i)^2" />
                <p>は、標準計量に共形である。原点では倍率が <InlineMath math="4" /> なので、ベクトル <InlineMath math="v" /> の長さは標準の長さの <InlineMath math="2" /> 倍である。原点から <InlineMath math="(r,0,\ldots,0)" />（<InlineMath math="0 < r < 1" />）への線分の長さは次のようになる。</p>
                <BlockMath math="\int_0^r \frac{2}{1-t^2}\,dt = \log\frac{1+r}{1-r}" />
                <p>これは <InlineMath math="r \to 1" /> で発散する。有限の標準距離にある境界に、この計量では無限に遠ざかることがわかる。この計量が上半空間の計量と同じ空間を表すことは、Example 1.3-3 で（<InlineMath math="n = 2" /> で）確かめる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、物理との関係に触れておきます。</p>

            <ContentBox type="remark" title="時空の計量">
                <p>一般相対性理論では、時空は4次元の多様体で、各点の接空間に符号が <InlineMath math="(-,+,+,+)" /> の計量が与えられます。正定値でない計量はローレンツ計量とよばれ、光の進み方や時間の流れを決めます。本コースでは、正定値の場合を扱います。長さと曲率の理論の骨格は、この場合に最もきれいに見えるからです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リーマン計量は、接空間の内積を滑らかにとった <InlineMath math="(0,2)" /> テンソル場である（Definition 1.1-1）。</li>
                    <li>任意の多様体に、1の分割で計量が構成できる（Proposition 1.1-1）。</li>
                    <li>球面は周りの空間の内積から、トーラスは座標の平行移動不変性から計量をもつ（Example 1.1-3、Example 1.1-4）。</li>
                    <li>双曲空間とポアンカレ球は、標準計量に共形な計量である（Definition 1.1-2、Example 1.1-6）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
