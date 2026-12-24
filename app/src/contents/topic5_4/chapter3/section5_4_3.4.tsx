import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigCantor } from '../figures/Figures';

export default function GeometricMeasureTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">プラトー問題を、円板型の曲面に限らずに扱おうとすると、新しい困難が生じます。曲面の位相（穴の数、連結成分の数）が、面積を小さくしていく過程で変わってしまうからです。シャボン膜は、2 つの膜が合流する線や、膜の枚数が変わる場所をもち、滑らかな曲面の枠組みでは扱えません。そこで、「面積」と「境界」の概念を、滑らかな曲面から、もっと一般の対象に拡張します。これが、フェデラーとフレミング（1960）に始まる、幾何学的測度論です。</p>

            <p className="leading-relaxed">この節では、必要な道具を、3 段階で導入します。まず、任意の集合の「<InlineMath math="k" /> 次元の大きさ」を測るハウスドルフ測度を定義します。次に、滑らかな曲面で近似できる集合として、可求測集合（正確には、<InlineMath math="k" /> 次元可求測集合）を定めます。最後に、曲面を、微分形式への線形汎関数として扱うカレントを定義し、境界のコンパクト性（フェデラー＝フレミングの定理）から、境界を与えた面積最小のカレントの存在を示します。以下、<InlineMath math="\omega_k" /> は、<InlineMath math="\mathbb{R}^k" /> の単位球の体積とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハウスドルフ測度</h2>

            <p className="leading-relaxed">集合 <InlineMath math="E \subset \mathbb{R}^N" /> の、<InlineMath math="k" /> 次元の大きさを測るために、<InlineMath math="E" /> を、小さな集合で覆い、直径の <InlineMath math="k" /> 乗の和を調べます。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (ハウスドルフ測度)">
                <p><InlineMath math="k \ge 0" /> と <InlineMath math="\delta > 0" /> に対し、<InlineMath math="E \subset \mathbb{R}^N" /> の<b>ハウスドルフ測度（Hausdorff measure）</b>を、次で定める。</p>
                <BlockMath math="\begin{aligned}\mathcal{H}^k(E) = \lim_{\delta \to 0}\ \inf\Bigl\{&\sum_i\omega_k\Bigl(\frac{\mathrm{diam}\,C_i}{2}\Bigr)^k : \\ &E \subset \bigcup_iC_i,\ \mathrm{diam}\,C_i < \delta\Bigr\}\end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (線分と円周のハウスドルフ測度)">
                <p>長さ <InlineMath math="L" /> の線分では、<InlineMath math="k = 1" />、<InlineMath math="\omega_1 = 2" /> なので、各被覆の項 <InlineMath math="\omega_1(\mathrm{diam}\,C_i/2) = \mathrm{diam}\,C_i" /> で、小区間で覆うと直径の和が <InlineMath math="L" /> に近づき、<InlineMath math="\mathcal{H}^1 = L" /> である。単位円周では、弧を、弦の長さが <InlineMath math="\delta" /> 以下の小さな弧で覆い、弦の長さの和（円に内接する正多角形の周長）は、<InlineMath math="n" /> 角形で <InlineMath math="2n\sin(\pi/n)" /> である。<InlineMath math="n = 12" /> で <InlineMath math="12 \cdot 2\sin(15^\circ) = 6.211" />、<InlineMath math="n = 100" /> で <InlineMath math="6.2821" /> で、<InlineMath math="2\pi = 6.2832" /> に近づくので、<InlineMath math="\mathcal{H}^1(S^1) = 2\pi" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ハウスドルフ測度は、相似変換や、リプシッツ写像に対して、次のようにふるまいます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (ハウスドルフ測度の性質)">
                <p>(1) <InlineMath math="\lambda > 0" /> に対し、<InlineMath math="\mathcal{H}^k(\lambda E) = \lambda^k\mathcal{H}^k(E)" /> である。</p>
                <p>(2) <InlineMath math="f: \mathbb{R}^N \to \mathbb{R}^M" /> が、リプシッツ定数 <InlineMath math="\mathrm{Lip}(f)" /> をもつなら、<InlineMath math="\mathcal{H}^k(f(E)) \le \mathrm{Lip}(f)^k\mathcal{H}^k(E)" /> である。</p>
                <p>(3) <InlineMath math="U \subset \mathbb{R}^k" /> が開集合で、<InlineMath math="F: U \to \mathbb{R}^N" /> が単射な <InlineMath math="C^1" /> 級のはめ込みなら、次が成り立つ。</p>
                <BlockMath math="\mathcal{H}^k(F(U)) = \int_U\sqrt{\det\bigl(DF^TDF\bigr)}\,dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\lambda E" /> の被覆 <InlineMath math="\{\lambda C_i\}" /> の直径は <InlineMath math="\lambda" /> 倍で、<InlineMath math="k" /> 乗の和は <InlineMath math="\lambda^k" /> 倍になる。<InlineMath math="\delta" /> の変化は、極限 <InlineMath math="\delta \to 0" /> に影響しない。</p>
                <p>(2) <InlineMath math="E" /> の被覆 <InlineMath math="\{C_i\}" /> に対し、<InlineMath math="\{f(C_i)\}" /> は <InlineMath math="f(E)" /> を覆い、<InlineMath math="\mathrm{diam}\,f(C_i) \le \mathrm{Lip}(f)\,\mathrm{diam}\,C_i" /> なので、和は <InlineMath math="\mathrm{Lip}(f)^k" /> 倍以下になる。</p>
                <p>(3) 概略を述べる。<InlineMath math="x_0 \in U" /> の近くで、<InlineMath math="F" /> は、線形写像 <InlineMath math="DF(x_0)" /> で近似され、小さな立方体 <InlineMath math="Q" /> の像の <InlineMath math="\mathcal{H}^k" /> 測度は、<InlineMath math="\sqrt{\det(DF^TDF)}\,|Q|" /> で近似される。(1)、(2) と、体積の比較（平行六面体の <InlineMath math="k" /> 次元体積が <InlineMath math="\sqrt{\det(DF^TDF)}" />）から、<InlineMath math="U" /> を細かい立方体に分割して、和をとり、極限をとればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ハウスドルフ測度は、滑らかな曲面では、普通の面積と一致します。整数でない次元をもつ集合でも、有限で正の値をとりうることを、カントール集合の例で見ます。</p>

            <ContentBox type="example" title="Example 3.4-2 (カントール集合)">
                <p><InlineMath math="[0, 1]" /> から、中央の <InlineMath math="1/3" /> を取り除くことを繰り返して得られるカントール集合 <InlineMath math="C" /> は、<InlineMath math="m" /> 段階目で、長さ <InlineMath math="3^{-m}" /> の <InlineMath math="2^m" /> 個の区間で覆える。このとき、<InlineMath math="\mathcal{H}^1" /> に使う和は <InlineMath math="2^m\cdot3^{-m} = (2/3)^m" /> で、<InlineMath math="m = 3" /> で <InlineMath math="8/27 = 0.296" />、<InlineMath math="m \to \infty" /> で <InlineMath math="0" /> に近づくので、<InlineMath math="\mathcal{H}^1(C) = 0" /> である。一方、<InlineMath math="s = \dfrac{\log2}{\log3} = 0.6309" /> とおくと、<InlineMath math="3^{-ms} = 2^{-m}" /> なので、<InlineMath math="s" /> 次の和は <InlineMath math="2^m\cdot\omega_s\Bigl(\dfrac{3^{-m}}{2}\Bigr)^s = \omega_s2^{-s}" /> で、<InlineMath math="m" /> によらない。したがって、<InlineMath math="\mathcal{H}^s(C) \le \omega_s2^{-s} < \infty" /> で、実際には <InlineMath math="0 < \mathcal{H}^s(C) < \infty" /> である。つまり、カントール集合のハウスドルフ次元は <InlineMath math="s = 0.6309" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>Example 3.4-2 のカントール集合の構成。<InlineMath math="m = 0, 1, 2, 3" /> 段階目で、長さ <InlineMath math="3^{-m}" /> の区間が <InlineMath math="2^m" /> 個残る（<InlineMath math="1, 2, 4, 8" /> 個）。<InlineMath math="s = \log2/\log3" /> 次の和 <InlineMath math="2^m\cdot3^{-ms}" /> は、いつも <InlineMath math="1" /> で、<InlineMath math="1" /> 次の和 <InlineMath math="(2/3)^m" /> は <InlineMath math="1, 0.667, 0.444, 0.296" /> と減る。</>}>
                <FigCantor />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可求測集合</h2>

            <p className="leading-relaxed">ハウスドルフ測度は、任意の集合に対して定義できますが、「接平面をもつ」といった幾何学的な性質を調べるには、滑らかな曲面に近い集合に限る必要があります。可求測集合は、リプシッツ写像の像の可算和で覆われる集合です。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (可求測集合)">
                <p><InlineMath math="E \subset \mathbb{R}^N" /> が、<b><InlineMath math="k" /> 次元可求測集合（<InlineMath math="k" />-rectifiable set）</b>であるとは、<InlineMath math="\mathcal{H}^k(E) < \infty" /> で、<InlineMath math="\mathcal{H}^k" />-ほとんどすべての <InlineMath math="E" /> の点が、可算個のリプシッツ写像 <InlineMath math="f_j: \mathbb{R}^k \to \mathbb{R}^N" /> の像 <InlineMath math="f_j(\mathbb{R}^k)" /> のいずれかに含まれることをいう（<InlineMath math="\displaystyle E \setminus \bigcup_jf_j(\mathbb{R}^k)" /> の <InlineMath math="\mathcal{H}^k" /> 測度が <InlineMath math="0" />）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (可求測な集合とそうでない集合)">
                <p>滑らかな曲線、多角形の周は 1 次元可求測集合である。カントール集合は、<InlineMath math="\mathcal{H}^1(C) = 0" /> なので、定義の条件を（自明に）満たす。一方、コッホ雪片曲線は、<InlineMath math="m" /> 段階目の長さが <InlineMath math="(4/3)^m" /> で、<InlineMath math="m \to \infty" /> で発散する。次元は <InlineMath math="\log4/\log3 = 1.2619 > 1" /> なので、<InlineMath math="\mathcal{H}^1 = \infty" /> で、1 次元可求測集合ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">可求測集合は、ほとんどすべての点で、接平面をもちます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (可求測集合の接平面と密度)">
                <p><InlineMath math="E \subset \mathbb{R}^N" /> を <InlineMath math="k" /> 次元可求測集合とする。<InlineMath math="\mathcal{H}^k" />-ほとんどすべての <InlineMath math="x \in E" /> について、次が成り立つ。</p>
                <p>(1) 密度 <InlineMath math="\displaystyle \Theta^k(E, x) = \displaystyle\lim_{r\to0}\frac{\mathcal{H}^k(E \cap B_r(x))}{\omega_kr^k}" /> が存在して <InlineMath math="1" /> である。</p>
                <p>(2) <InlineMath math="x" /> における近似接平面 <InlineMath math="T_xE" />（<InlineMath math="k" /> 次元部分空間）が存在し、<InlineMath math="r \to 0" /> で、<InlineMath math="(E - x)/r" /> が <InlineMath math="T_xE" /> に、局所的に測度の意味で近づく。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="E" /> は、可算個のリプシッツ写像の像（グラフ）で覆えるので、<InlineMath math="\mathcal{H}^k" />-ほとんどすべての点で、リプシッツ写像は、ラーデマッハーの定理により微分可能である。その点 <InlineMath math="x" /> の近くで、<InlineMath math="E" /> は微分の像 <InlineMath math="T_xE = \mathrm{Im}(Df(x))" /> で近似され、Proposition 3.4-1 (3) により、<InlineMath math="\mathcal{H}^k(E \cap B_r(x)) \approx \omega_kr^k\,\Theta" /> で、<InlineMath math="E" /> のほかの部分が <InlineMath math="x" /> の近くに質量をもたない（ほとんどすべての点で、他の像との交わりの密度が <InlineMath math="0" />）ことから、<InlineMath math="\Theta = 1" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整数次元でない集合の例として、カントール集合のハウスドルフ測度を調べてみましょう。</p>

            <ContentBox type="example" title="Example 3.4-4 (折れ線の密度)">
                <p><InlineMath math="\mathbb{R}^2" /> の 1 次元可求測集合として、折れ線 <InlineMath math="E = \{(x, |x|) : |x| \le 1\}" /> をとる。頂点 <InlineMath math="0" /> を除くすべての点で、密度は <InlineMath math="1" /> で、近似接線は、その点を含む辺の方向である。頂点 <InlineMath math="0" /> では、<InlineMath math="E \cap B_r(0)" /> は、長さ <InlineMath math="r" /> の 2 本の線分からなり、<InlineMath math="\mathcal{H}^1(E \cap B_r(0)) = 2r" />、<InlineMath math="\omega_1r = 2r" /> なので、密度は <InlineMath math="1" /> である。ただし、近似接線は 1 本の直線ではなく、2 本の半直線である。頂点は 1 点（<InlineMath math="\mathcal{H}^1" /> 測度 <InlineMath math="0" />）なので、定理の「ほとんどすべて」に影響しない。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カレントと整数カレント</h2>

            <p className="leading-relaxed">曲面を「微分形式にその上の積分を対応させる汎関数」と見ることで、境界の概念を、ストークスの定理から出発して定義できます。</p>

            <ContentBox type="definition" title="Definition 3.4-3 (カレントと境界・質量)">
                <p><InlineMath math="\mathcal{D}^k(\mathbb{R}^N)" /> を、コンパクトな台をもつ滑らかな <InlineMath math="k" /> 次微分形式の空間とする。<InlineMath math="\mathcal{D}^k" /> 上の連続な線形汎関数 <InlineMath math="T" /> を、<b><InlineMath math="k" /> 次カレント（current）</b>という。<InlineMath math="T" /> の<b>境界</b> <InlineMath math="\partial T" /> を、<InlineMath math="(\partial T)(\omega) = T(d\omega)" />（<InlineMath math="\omega \in \mathcal{D}^{k-1}" />）で定め、<b>質量（mass）</b>を、次で定める。</p>
                <BlockMath math="\mathbf{M}(T) = \sup\{T(\omega) : \omega \in \mathcal{D}^k,\ \|\omega\| \le 1\}" />
                <p>ここで、<InlineMath math="\|\omega\|" /> は、各点でのコマス（単位単純 <InlineMath math="k" /> ベクトル <InlineMath math="\xi" /> に対する <InlineMath math="|\omega(\xi)|" /> の最大値）の、上限である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-5 (曲面とカレント)">
                <p>向きづけられた <InlineMath math="k" /> 次元のコンパクトな部分多様体 <InlineMath math="\Sigma" />（境界つき）に対し、<InlineMath math="\displaystyle [\![\Sigma]\!](\omega) = \displaystyle\int_\Sigma\omega" /> はカレントで、質量は、面積 <InlineMath math="\mathrm{Area}(\Sigma)" /> である（コマスが <InlineMath math="1" /> 以下の形式 <InlineMath math="\omega" /> では <InlineMath math="\displaystyle \int_\Sigma\omega \le \mathrm{Area}(\Sigma)" /> で、<InlineMath math="\Sigma" /> の面積形式を拡張した <InlineMath math="\omega" /> で等号が成り立つ）。ストークスの定理から、<InlineMath math="\displaystyle \partial[\![\Sigma]\!](\omega) = \displaystyle\int_\Sigma d\omega = \int_{\partial\Sigma}\omega" /> で、<InlineMath math="\partial[\![\Sigma]\!] = [\![\partial\Sigma]\!]" /> である。</p>
                <p>0 次カレント <InlineMath math="\delta_p(f) = f(p)" /> は、点 <InlineMath math="p" /> の質量 <InlineMath math="1" /> の点質量である。線分 <InlineMath math="\Sigma = [0, 1] \subset \mathbb{R}" /> のカレント <InlineMath math="\displaystyle [\![\Sigma]\!](f\,dx) = \displaystyle\int_0^1f\,dx" /> の境界は、<InlineMath math="\displaystyle \partial[\![\Sigma]\!](g) = \displaystyle\int_0^1g'\,dx = g(1) - g(0)" /> で、<InlineMath math="\delta_1 - \delta_0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">整数係数の重みを考えることで、曲面を重ねる（ある枚数だけ数える）ことができ、整数の計算が使えます。</p>

            <ContentBox type="definition" title="Definition 3.4-4 (整数重複度可求測カレントと整数カレント)">
                <p><InlineMath math="k" /> 次元可求測集合 <InlineMath math="E" />、<InlineMath math="E" /> 上で <InlineMath math="\mathcal{H}^k" />-ほとんどすべての点の向き <InlineMath math="\xi(x)" />（<InlineMath math="T_xE" /> の単位 <InlineMath math="k" /> ベクトル）、正の整数値をとる可測関数 <InlineMath math="\theta" />（重複度）に対し、次で定まるカレント <InlineMath math="T" /> を、<b>整数重複度可求測カレント</b>という。</p>
                <BlockMath math="T(\omega) = \int_E\langle\omega(x), \xi(x)\rangle\,\theta(x)\,d\mathcal{H}^k(x)" />
                <p><InlineMath math="T" /> と <InlineMath math="\partial T" /> が、ともに、質量が有限な整数重複度可求測カレントであるとき、<InlineMath math="T" /> を<b>整数カレント（integral current）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-6 (二重に数えた円板)">
                <p>単位円板 <InlineMath math="D \subset \mathbb{R}^2" /> に、重複度 <InlineMath math="\theta = 2" /> をつけたカレント <InlineMath math="T = 2[\![D]\!]" /> は、整数重複度可求測カレントで、質量は <InlineMath math="2\pi" /> である。境界は <InlineMath math="2[\![\partial D]\!]" />（円周に重複度 <InlineMath math="2" />）で、これも整数重複度可求測カレントなので、<InlineMath math="T" /> は整数カレントである。同じ円周を境界とするカレントで、<InlineMath math="[\![D]\!]" /> の質量は <InlineMath math="\pi" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">整数カレントの族に対しては、質量と境界の質量が有界ならば、収束する部分列がとれます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (フェデラー＝フレミングのコンパクト性定理)">
                <p><InlineMath math="T_j" /> を、<InlineMath math="\mathbb{R}^N" /> の整数 <InlineMath math="k" /> カレントで、台が、ある固定したコンパクト集合に含まれ、<InlineMath math="\displaystyle \sup_j\bigl(\mathbf{M}(T_j) + \mathbf{M}(\partial T_j)\bigr) < \infty" /> を満たすものとする。このとき、部分列と、整数 <InlineMath math="k" /> カレント <InlineMath math="T" /> が存在して、<InlineMath math="T_j \to T" />（すべての <InlineMath math="\omega \in \mathcal{D}^k" /> について <InlineMath math="T_j(\omega) \to T(\omega)" />）となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。証明の鍵は、変形定理である。整数カレント <InlineMath math="T" /> を、<InlineMath math="\mathbb{R}^N" /> の細かい格子の <InlineMath math="k" /> 次元の骨格上に、質量と境界の質量を、定数倍の誤差で押しながら変形し、<InlineMath math="T = P + Q + \partial R" />（<InlineMath math="P" /> は格子の面の整数の組み合わせ、<InlineMath math="Q" /> と <InlineMath math="R" /> は質量が小さい）と分解する。格子の細かさを <InlineMath math="\varepsilon \to 0" /> としながら、同じ分解を <InlineMath math="T_j" /> に使うと、<InlineMath math="P" /> は、有限個の整数の組み合わせで、収束する部分列をとれ、<InlineMath math="Q" />、<InlineMath math="R" /> の質量は <InlineMath math="0" /> に近づくので、極限が存在する。極限が整数重複度可求測であることは、整数重複度の可求測性が、弱収束で保たれるというフェデラー＝フレミングの閉性定理による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">コンパクト性と、質量の下半連続性から、面積最小の整数カレントの存在が従います。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (境界を与えた面積最小カレントの存在)">
                <p><InlineMath math="S" /> を、台がコンパクトな整数 <InlineMath math="(k-1)" /> カレントで、<InlineMath math="\partial S = 0" /> とし、<InlineMath math="S = \partial T_0" /> となる整数 <InlineMath math="k" /> カレント <InlineMath math="T_0" /> が存在するとする。このとき、<InlineMath math="\partial T = S" /> を満たす整数 <InlineMath math="k" /> カレントのうち、質量が最小のものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = \inf\{\mathbf{M}(T) : \partial T = S\} < \infty" /> とし、最小化列 <InlineMath math="T_j" /> をとる。<InlineMath math="\partial T_j = S" /> なので、<InlineMath math="\mathbf{M}(\partial T_j) = \mathbf{M}(S)" /> は一定で、<InlineMath math="\mathbf{M}(T_j) \to m" /> は有界である。台を、<InlineMath math="S" /> の台を含むある大きい球に射影して、質量が増えないようにしてよい（最近接点射影は 1 リプシッツ）。Theorem 3.4-2 により、収束する部分列があり、極限 <InlineMath math="T" /> は整数カレントである。境界は連続な操作なので、<InlineMath math="\partial T = \lim\partial T_j = S" /> である。質量は、弱収束に関して下半連続（<InlineMath math="\displaystyle \mathbf{M}(T) = \sup_\omega T(\omega)" /> は、連続な汎関数の上限）なので、<InlineMath math="\mathbf{M}(T) \le \liminf\mathbf{M}(T_j) = m" /> で、<InlineMath math="T" /> は最小である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">キャリブレーションの考え方が、カレントにも使えることを、円周の例で見ます。</p>

            <ContentBox type="example" title="Example 3.4-7 (円周を境界とするカレントの質量)">
                <p><InlineMath math="S = [\![\partial D]\!]" /> を、<InlineMath math="\mathbb{R}^2" /> の単位円周の 1 次カレントとする。<InlineMath math="\partial T = S" /> を満たす、<InlineMath math="\mathbb{R}^2" /> の任意の 2 次カレント <InlineMath math="T" /> の質量は、<InlineMath math="\mathbf{M}(T) \ge \pi" /> である。実際に、<InlineMath math="\omega = dx \wedge dy" /> とすると、コマスは <InlineMath math="1" /> で、<InlineMath math="\omega = d\alpha" />（<InlineMath math="\alpha = \tfrac12(x\,dy - y\,dx)" />）なので、<InlineMath math="\displaystyle T(\omega) = T(d\alpha) = (\partial T)(\alpha) = \displaystyle\int_{\partial D}\tfrac12(x\,dy - y\,dx) = \tfrac12\int_0^{2\pi}(\cos^2\theta + \sin^2\theta)\,d\theta = \pi" /> である。したがって、<InlineMath math="\mathbf{M}(T) \ge T(\omega) = \pi" /> である。<InlineMath math="T = [\![D]\!]" /> では、<InlineMath math="\mathbf{M}(T) = \pi" /> で、これが最小解である（Corollary 3.4-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">最小の整数カレントは、境界の近くや特異な点を除いて、滑らかであることが知られています。</p>

            <ContentBox type="remark" title="面積最小カレントの正則性">
                <p>面積最小の整数カレントは、一般には滑らかではありません。ド・ジョルジ（1961）は、<InlineMath math="\mathbb{R}^N" /> の超曲面（余次元 <InlineMath math="1" />）の面積最小カレントが、ほとんどすべての点（特異点集合の次元 <InlineMath math="\le N - 8" /> を除いて）で滑らかであることを示し、シモンズ（1968）は、<InlineMath math="N \le 7" /> で、特異点がないことを示しました。<InlineMath math="\mathbb{R}^8" /> では、シモンズ錐 <InlineMath math="\{x_1^2 + \cdots + x_4^2 = x_5^2 + \cdots + x_8^2\}" /> が、面積最小で特異点をもつ例です（ボンビエリ＝ド・ジョルジ＝ジュスティ、1969）。</p>
                <p>余次元が <InlineMath math="2" /> 以上では、アルムグレン（1983）が、特異点集合の次元が <InlineMath math="\le k - 2" /> であることを示しました。これらの結果は、3.5 節のベルンシュタインの定理の背景にある、次元に依存する現象です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、滑らかな曲面の枠組みを広げて、面積と境界を一般の集合に拡張し、その上で面積最小性の存在問題を、コンパクト性から解けることを見ました。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ハウスドルフ測度 <InlineMath math="\mathcal{H}^k" /> は、任意の集合の <InlineMath math="k" /> 次元の大きさを測り、滑らかな曲面では面積と一致する。カントール集合の次元は <InlineMath math="\log2/\log3" /> である。</li>
                    <li>可求測集合は、リプシッツ曲面で覆われ、ほとんどすべての点で、密度 <InlineMath math="1" /> と近似接平面をもつ。</li>
                    <li>カレントは、微分形式への線形汎関数で、境界は <InlineMath math="\partial T(\omega) = T(d\omega)" />、質量は <InlineMath math="\mathbf{M}(T) = \sup T(\omega)" /> である。整数カレントは、整数の重複度をもつ可求測集合に対応する。</li>
                    <li>フェデラー＝フレミングのコンパクト性定理から、境界を与えた面積最小の整数カレントが存在する。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
