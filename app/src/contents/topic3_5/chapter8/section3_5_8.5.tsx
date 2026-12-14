import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_5_1 } from '../figures/Figures';

export default function GreensFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                基本解 <InlineMath math="\Phi" /> は全空間でのポアソン方程式を解きますが、有界な領域で境界条件を満たすとは限りません。基本解に調和関数を加えて境界で 0 になるように修正したものがグリーン関数です。この節では、グリーン関数でディリクレ問題の解を表示し、半平面と円板で具体的に構成します。以下 <InlineMath math="\Omega" /> は滑らかな境界を持つ有界な開集合（半平面の場合を除く）、<InlineMath math="\nu" /> は外向き単位法線です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">基本解の畳み込みは境界を考慮していません。境界で指定された値をもつ解を作るには、境界の影響を打ち消す補正が必要です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">グリーン関数の定義</h2>

            <p className="leading-relaxed">
                各点 <InlineMath math="x \in \Omega" /> に対して、境界値 <InlineMath math="\Phi(y - x)" /> のディリクレ問題の解を引きます。
            </p>

            <ContentBox type="definition" title="Definition 8.5-1 (グリーン関数)">
                <p>各 <InlineMath math="x \in \Omega" /> に対し、<InlineMath math="h^x \in C^2(\bar{\Omega})" /> が <InlineMath math="\Omega" /> で調和で、<InlineMath math="y \in \partial\Omega" /> で <InlineMath math="h^x(y) = \Phi(y - x)" /> を満たすとする。このとき</p>
                <BlockMath math="G(x, y) = \Phi(y - x) - h^x(y) \quad (x \in \Omega,\ y \in \bar{\Omega},\ y \ne x)" />
                <p>を <InlineMath math="\Omega" /> の<b>グリーン関数</b>という。<InlineMath math="G" /> は <InlineMath math="y" /> について <InlineMath math="\Delta_yG = \delta_x" /> の意味で点 <InlineMath math="x" /> に単位の点源を持ち、<InlineMath math="y \in \partial\Omega" /> で <InlineMath math="G(x, y) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-1 (1 次元の類比)">
                <p>1 次元では <InlineMath math="\Phi(x) = |x|/2" /> が <InlineMath math="\Phi'' = \delta" /> を満たす（<InlineMath math="\Phi'" /> が原点で <InlineMath math="1" /> だけ跳ぶ）。区間 <InlineMath math="[0, 1]" /> で、<InlineMath math="h^x(y)" /> を <InlineMath math="y = 0" /> で <InlineMath math="x/2" />、<InlineMath math="y = 1" /> で <InlineMath math="(1 - x)/2" /> となる 1 次関数 <InlineMath math="h^x(y) = x/2 + (1 - 2x)y/2" /> とすると</p>
                <BlockMath math="G(x, y) = \begin{cases} y(x - 1) & (y \le x) \\ x(y - 1) & (y \ge x) \end{cases}" />
                <p>である。<InlineMath math="G" /> は <InlineMath math="y = 0, 1" /> で 0 で、<InlineMath math="x" /> と <InlineMath math="y" /> について対称である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                グリーン関数が求まれば、ディリクレ問題の解は積分で表せます。
            </p>

            <ContentBox type="theorem" title="Theorem 8.5-1 (グリーン関数による解の表示)">
                <p><InlineMath math="\Omega" /> のグリーン関数 <InlineMath math="G" /> が存在するとし、<InlineMath math="u \in C^2(\bar{\Omega})" /> が <InlineMath math="\Delta u = f" />（<InlineMath math="\Omega" />）、<InlineMath math="u = g" />（<InlineMath math="\partial\Omega" />）を満たすとする。このとき <InlineMath math="x \in \Omega" /> で</p>
                <BlockMath math="\begin{aligned} u(x) &= \int_\Omega G(x, y)f(y)\,dy \\ &\quad + \int_{\partial\Omega}g(y)\frac{\partial G}{\partial\nu_y}(x, y)\,dS_y \end{aligned}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>基本解の表示。</b> <InlineMath math="\Omega_\varepsilon = \Omega \setminus \bar{B}_\varepsilon(x)" /> でグリーンの第 2 公式を <InlineMath math="u" /> と <InlineMath math="\Phi(y - x)" /> に使う。Proposition 8.4-1 の証明と同じく <InlineMath math="\varepsilon \to 0" /> とすると、小球面上の項から <InlineMath math="u(x)" /> が現れ、</p>
                <BlockMath math="\begin{aligned} u(x) &= \int_\Omega\Phi(y - x)\Delta u\,dy \\ &\quad + \int_{\partial\Omega}\Big(u\frac{\partial\Phi}{\partial\nu} - \Phi\frac{\partial u}{\partial\nu}\Big)dS \end{aligned}" />
                <p>を得る（<InlineMath math="\Phi = \Phi(y - x)" />）。</p>
                <p><b>補正項。</b> <InlineMath math="h^x" /> は <InlineMath math="\Omega" /> 全体で調和なので、グリーンの第 2 公式をそのまま使って</p>
                <BlockMath math="0 = \int_\Omega h^x\Delta u\,dy + \int_{\partial\Omega}\Big(u\frac{\partial h^x}{\partial\nu} - h^x\frac{\partial u}{\partial\nu}\Big)dS" />
                <p>である。</p>
                <p><b>差をとる。</b> 上の式から下の式を引くと、<InlineMath math="G = \Phi - h^x" /> について</p>
                <BlockMath math="\begin{aligned} u(x) &= \int_\Omega G\Delta u\,dy \\ &\quad + \int_{\partial\Omega}\Big(u\frac{\partial G}{\partial\nu} - G\frac{\partial u}{\partial\nu}\Big)dS \end{aligned}" />
                <p>である。境界上で <InlineMath math="G = 0" /> なので、未知の <InlineMath math="\partial u/\partial\nu" /> を含む項が消え、<InlineMath math="\Delta u = f" />、<InlineMath math="u = g" /> を代入すると主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">まず一番簡単な区間の場合で、公式の形を確かめます。</p>

            <p className="leading-relaxed">
                1 次元の例で、公式の 2 つの項の役割を確かめます。
            </p>

            <ContentBox type="example" title="Example 8.5-2 (1 次元での解の表示)">
                <p><InlineMath math="u'' = 1" />、<InlineMath math="u(0) = u(1) = 0" /> とする。Example 8.5-1 の <InlineMath math="G" /> で</p>
                <BlockMath math="\begin{aligned} u(x) &= \int_0^xy(x - 1)\,dy + \int_x^1x(y - 1)\,dy \\ &= \frac{x^2(x - 1)}{2} - \frac{x(x - 1)^2}{2} = \frac{x(x - 1)}{2} \end{aligned}" />
                <p>であり、確かに <InlineMath math="u'' = 1" /> で両端 0 である。境界項は、外向き法線微分が <InlineMath math="y = 1" /> で <InlineMath math="\partial_yG = x" />、<InlineMath math="y = 0" /> で <InlineMath math="-\partial_yG = 1 - x" /> なので、境界値 <InlineMath math="u(0) = a" />、<InlineMath math="u(1) = b" /> に対して <InlineMath math="a(1 - x) + bx" /> を与える。これは <InlineMath math="u'' = 0" /> の解で境界値をとる 1 次関数である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">表示の公式は一般の領域で成り立ちますが、グリーン関数そのものを式で書けるのは、形の整った領域に限られます。代表的な場合を構成します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">半空間と球でのグリーン関数の構成</h2>

            <p className="leading-relaxed">
                対称性の高い領域では、境界に関して点 <InlineMath math="x" /> と対称な位置に符号が逆の点源を置くことで、境界上の値を打ち消せます。これを鏡像法といいます。
            </p>

            <ContentBox type="example" title="Example 8.5-3 (上半平面の鏡像法)">
                <p>上半平面 <InlineMath math="\{y_2 > 0\}" /> で、<InlineMath math="x = (x_1, x_2)" /> の鏡像を <InlineMath math="x^* = (x_1, -x_2)" /> とし</p>
                <BlockMath math="G(x, y) = \frac{1}{2\pi}\big(\log|y - x| - \log|y - x^*|\big)" />
                <p>とおく。<InlineMath math="x^*" /> は領域の外にあるので第 2 項は調和で、<InlineMath math="y_2 = 0" /> では <InlineMath math="|y - x| = |y - x^*|" /> なので <InlineMath math="G = 0" /> である。外向き法線は <InlineMath math="-y_2" /> 方向で、<InlineMath math="y_2 = 0" /> において</p>
                <BlockMath math="\begin{aligned} -\frac{\partial G}{\partial y_2} &= -\frac{1}{2\pi}\Big(\frac{-x_2}{|y - x|^2} - \frac{x_2}{|y - x|^2}\Big) \\ &= \frac{x_2}{\pi|y - x|^2} \end{aligned}" />
                <p>である。これは上半平面のポアソン核で、フーリエ解析でフーリエ変換から求めたものと一致する。</p>
            </ContentBox>

            <Figure label="Figure 8.5-1" caption={<>上半平面の鏡像法。境界 <InlineMath math="y_2=0" /> 上の点 <InlineMath math="y" /> では、<InlineMath math="|y-x|=|y-x^*|" /> が成り立つ。</>}>
                <Fig8_5_1 />
            </Figure>

            <p className="leading-relaxed">円の場合には、直線の場合の折り返しの代わりに、反転という操作を使います。</p>

            <p className="leading-relaxed">単位円板でも、鏡像の考え方でグリーン関数が得られます。</p>

            <ContentBox type="example" title="Example 8.5-4 (単位円板のグリーン関数)">
                <p>単位円板で、<InlineMath math="x \ne 0" /> の反転点を <InlineMath math="x^* = x/|x|^2" /> とし</p>
                <BlockMath math="G(x, y) = \frac{1}{2\pi}\big(\log|y - x| - \log(|x||y - x^*|)\big)" />
                <p>とおく。<InlineMath math="|y| = 1" /> では <InlineMath math="|x|^2|y - x^*|^2 = |x|^2 - 2x\cdot y + 1 = |y - x|^2" /> なので <InlineMath math="G = 0" /> である。外向き法線は <InlineMath math="y" /> 自身で、<InlineMath math="\nabla_y\log|y - x|\cdot y = (1 - x\cdot y)/|y - x|^2" /> と、同様の計算 <InlineMath math="\nabla_y\log|y - x^*|\cdot y = (|x|^2 - x\cdot y)/|y - x|^2" /> から</p>
                <BlockMath math="\frac{\partial G}{\partial\nu_y} = \frac{1 - |x|^2}{2\pi|x - y|^2}" />
                <p>を得る。これが円板のポアソン核で、Theorem 8.5-1 から <InlineMath math="\displaystyle u(x) = \int_{|y|=1}g(y)\frac{1 - |x|^2}{2\pi|x - y|^2}dS_y" /> である。<InlineMath math="x = 0" /> では境界値の平均になり、平均値定理と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                グリーン関数の考え方は、ラプラス方程式に限らず広く使われます。
            </p>

            <ContentBox type="remark" title="グリーン関数の普遍性">
                <p>グリーン関数は、境界条件を満たす系に点 <InlineMath math="x" /> で単位の入力を与えたときの応答です。線形な系なら、一般の入力に対する応答は点入力の応答の重ね合わせになります。同じ考え方は常微分方程式の境界値問題のグリーン関数（§5.4）や、量子力学の伝播関数、電磁気学の遅延ポテンシャルにも現れます。これらは数理物理学で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、拡散、波動、定常状態という3種類の方程式の基本的な解法がそろいました。いずれも、線形性による重ね合わせが中心的な役割を果たしています。</p>

            <ContentBox type="note" title="§8.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>グリーン関数 <InlineMath math="G = \Phi(y - x) - h^x(y)" /> は、点 <InlineMath math="x" /> に点源を持ち境界で 0 になる関数である。</li>
                    <li>ディリクレ問題の解は、<InlineMath math="G" /> と <InlineMath math="f" /> の積分と、境界値と法線微分 <InlineMath math="\partial G/\partial\nu" /> の積分の和で表される。</li>
                    <li>半平面と円板では、鏡像法でグリーン関数が構成できる。</li>
                    <li>グリーン関数の法線微分はポアソン核であり、境界値から解を直接与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
