import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_3_1 } from '../figures/Figures';

export default function RepresentativeConformalMaps() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                メビウス変換は円を円に写しますが、角をもつ領域や帯状の領域を円板に写すことはできません。本節では、冪関数・指数関数・ジューコフスキー変換という代表的な等角写像を調べ、それらを組み合わせてさまざまな領域を標準的な領域に写す方法を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">問題を解きやすい領域に移し替えるには、写像の部品を手元にそろえておくと便利です。ここで扱う関数は、それぞれ得意な形の領域をもっています。</p>
            <p className="leading-relaxed">いずれも、写像の前後で境界の形がどう変わるかに注目して読んでください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">冪関数と指数関数</h2>

            <p>
                原点を頂点とする扇形の角は、冪関数で開いたり閉じたりできます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (冪関数による扇形の写像)">
                <p><InlineMath math="0 < \beta \le \pi" />、<InlineMath math="\alpha > 0" />、<InlineMath math="\alpha\beta \le 2\pi" /> とし、扇形 <InlineMath math="S_\beta = \{z \neq 0 \mid 0 < \mathrm{Arg}\, z < \beta\}" /> を考える。主値 <InlineMath math="z^\alpha = e^{\alpha\,\mathrm{Log}\, z}" /> は、<InlineMath math="S_\beta" /> から扇形 <InlineMath math="\{w = \rho e^{i\varphi} \mid \rho > 0,\ 0 < \varphi < \alpha\beta\}" /> への等角写像であり、導関数は <InlineMath math="0" /> にならない。とくに <InlineMath math="n \ge 1" /> が整数なら、<InlineMath math="z^n" /> は <InlineMath math="S_{\pi/n}" /> を上半平面の上へ等角に写す。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S_\beta \subset \mathbb{C} \setminus (-\infty, 0]" /> なので、Proposition 3.4-2 より <InlineMath math="z^\alpha" /> は <InlineMath math="S_\beta" /> 上で正則で、導関数 <InlineMath math="\alpha z^\alpha/z" /> は <InlineMath math="0" /> にならない。<InlineMath math="z = re^{i\theta}" />（<InlineMath math="r > 0" />、<InlineMath math="0 < \theta < \beta" />）なら <InlineMath math="z^\alpha = r^\alpha e^{i\alpha\theta}" /> であり、<InlineMath math="(r, \theta) \mapsto (r^\alpha, \alpha\theta)" /> は <InlineMath math="(0, \infty) \times (0, \beta)" /> から <InlineMath math="(0, \infty) \times (0, \alpha\beta)" /> への全単射である。<InlineMath math="\alpha\beta \le 2\pi" /> なので、偏角が <InlineMath math="(0, \alpha\beta)" /> の範囲で異なれば点も異なる。よって <InlineMath math="z^\alpha" /> は2つの扇形の間の全単射な正則関数である。<InlineMath math="\alpha = n" />、<InlineMath math="\beta = \pi/n" /> なら像は <InlineMath math="\{0 < \varphi < \pi\}" />、すなわち上半平面である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="w = z^2" /> の場合を、直交座標で見直します。
            </p>

            <ContentBox type="example" title={<span>Example 8.3-1 (<InlineMath math="w = z^2" /> と双曲線)</span>}>
                <p>Proposition 8.3-1 より <InlineMath math="w = z^2" /> は第1象限を上半平面に写す。<InlineMath math="u = x^2 - y^2" />、<InlineMath math="v = 2xy" /> なので、第1象限の中の双曲線 <InlineMath math="x^2 - y^2 = c" /> は直線 <InlineMath math="u = c" /> に、双曲線 <InlineMath math="2xy = c" />（<InlineMath math="c > 0" />）は直線 <InlineMath math="v = c" /> に写る。2つの双曲線族は互いに直交し、その像である縦線と横線も直交している。これは Theorem 8.1-1 の等角性の現れである。逆に、上半平面の直交格子を逆写像 <InlineMath math="\sqrt{w}" /> で引き戻すと、角の内部の流れの流線と等ポテンシャル線が得られる。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 8.3-2 (<InlineMath math="w = e^z" /> による帯と半帯の写像)</span>}>
                <p>Example 8.1-4 より、<InlineMath math="e^z" /> は帯 <InlineMath math="\{0 < \mathrm{Im}\, z < \pi\}" /> を上半平面に等角に写す。この帯の左半分 <InlineMath math="\{x < 0,\ 0 < y < \pi\}" /> では <InlineMath math="|e^z| = e^x < 1" /> なので、像は上半平面と単位円板の共通部分、すなわち上半円板 <InlineMath math="\{|w| < 1,\ \mathrm{Im}\, w > 0\}" /> である（逆に上半円板の点 <InlineMath math="w" /> は、<InlineMath math="\mathrm{Log}\, w" /> によって半帯の点から写される）。帯の境界の実軸は正の実軸に、直線 <InlineMath math="\mathrm{Im}\, z = \pi" /> は負の実軸に写る。</p>

            </ContentBox>

            <p>
                これらの写像とメビウス変換を合成すると、より複雑な領域も扱えます。
            </p>

            <ContentBox type="example" title="Example 8.3-3 (合成による写像の構成)">
                <p>単位円板の上半分 <InlineMath math="D^+ = \{|z| < 1,\ \mathrm{Im}\, z > 0\}" /> を上半平面に写す等角写像を作る。<InlineMath math="T(z) = (1 + z)/(1 - z)" /> とすると、計算により</p>
                <BlockMath math="\begin{aligned} \mathrm{Re}\, T(z) &= \frac{1 - |z|^2}{|1 - z|^2}, \\ \mathrm{Im}\, T(z) &= \frac{2\,\mathrm{Im}\, z}{|1 - z|^2} \end{aligned}" />
                <p className="mt-2">なので、<InlineMath math="z \in D^+" /> であることと <InlineMath math="T(z)" /> が第1象限にあることは同値である。<InlineMath math="T" /> は <InlineMath math="\hat{\mathbb{C}}" /> の全単射なので、<InlineMath math="T" /> は <InlineMath math="D^+" /> を第1象限の上へ1対1に写す。さらに Proposition 8.3-1 より <InlineMath math="w \mapsto w^2" /> は第1象限を上半平面に写すので、合成 <InlineMath math="((1 + z)/(1 - z))^2" /> は <InlineMath math="D^+" /> から上半平面への等角写像である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">冪関数は扇形の角度を調整し、指数関数は帯を扇形に変えます。これらとメビウス変換をつなげば、多くの基本的な領域が単位円板に写ります。次に扱う写像は、線分の切れ込みがある領域に対応します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ジューコフスキー変換</h2>

            <p>
                円の外部を、線分を除いた平面に写す写像として、次の変換があります。
            </p>

            <ContentBox type="definition" title="Definition 8.3-1 (ジューコフスキー変換)">
                <p><InlineMath math="\mathbb{C} \setminus \{0\}" /> 上の正則関数</p>
                <BlockMath math="J(z) = z + \frac{1}{z}" />
                <p className="mt-2">を<b>ジューコフスキー変換（Joukowski transformation）</b>という。<InlineMath math="J'(z) = 1 - 1/z^2" /> なので、<InlineMath math="J" /> の臨界点は <InlineMath math="\pm 1" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 8.3-4 (同心円と放射状の直線の像)">
                <p><InlineMath math="z = re^{i\theta}" /> とすると</p>
                <BlockMath math="\begin{aligned} J(z) &= re^{i\theta} + r^{-1}e^{-i\theta} \\ &= \left(r + \frac{1}{r}\right)\cos\theta + i\left(r - \frac{1}{r}\right)\sin\theta \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="r > 1" /> を固定すると、円周 <InlineMath math="|z| = r" /> の像は楕円 <InlineMath math="u^2/(r + 1/r)^2 + v^2/(r - 1/r)^2 = 1" /> であり、<InlineMath math="(r + 1/r)^2 - (r - 1/r)^2 = 4" /> なので焦点はすべて <InlineMath math="\pm 2" /> である。<InlineMath math="r = 1" /> なら <InlineMath math="J(e^{i\theta}) = 2\cos\theta" /> なので、単位円周は線分 <InlineMath math="[-2, 2]" /> を往復する曲線に写る。<InlineMath math="\theta" /> を固定し（<InlineMath math="\cos\theta\sin\theta \neq 0" />）、<InlineMath math="r" /> を動かすと、像は <InlineMath math="u^2/(4\cos^2\theta) - v^2/(4\sin^2\theta) = 1" /> を満たし、同じ焦点 <InlineMath math="\pm 2" /> をもつ双曲線の一部になる。</p>

            </ContentBox>

            <Figure label="Figure 8.3-1" caption={<>ジューコフスキー変換。円周 <InlineMath math="|z|=r" /> は、焦点 <InlineMath math="\pm2" /> の楕円に、半直線 <InlineMath math="\arg z=\theta" /> は、同じ焦点の双曲線に写る。</>}>
                <Fig8_3_1 />
            </Figure>

            <p className="leading-relaxed">次の命題で、この対応が1対1であることを確かめます。</p>

            <p>
                例で見たように、単位円周は線分 <InlineMath math="[-2, 2]" /> に潰れます。円の外部は、この線分を除いた平面全体に写ります。
            </p>

            <ContentBox type="proposition" title="Proposition 8.3-2 (ジューコフスキー変換の等角性)">
                <p><InlineMath math="J" /> は <InlineMath math="\{|z| > 1\}" /> から <InlineMath math="\mathbb{C} \setminus [-2, 2]" /> への等角写像である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w \in \mathbb{C}" /> に対し、<InlineMath math="J(z) = w" />（<InlineMath math="z \neq 0" />）は <InlineMath math="z^2 - wz + 1 = 0" /> と同値であり、その2根 <InlineMath math="z_1" />、<InlineMath math="z_2" /> は <InlineMath math="z_1 z_2 = 1" />、<InlineMath math="z_1 + z_2 = w" /> を満たす。<InlineMath math="|z_1| = 1" /> となる根があれば <InlineMath math="z_2 = 1/z_1 = \overline{z_1}" /> なので <InlineMath math="w = z_1 + \overline{z_1} = 2\,\mathrm{Re}\, z_1 \in [-2, 2]" /> である。したがって <InlineMath math="w \notin [-2, 2]" /> なら、どちらの根も絶対値が <InlineMath math="1" /> でなく、<InlineMath math="|z_1||z_2| = 1" /> よりちょうど一方の根が <InlineMath math="|z| > 1" /> を満たす。すなわち <InlineMath math="w" /> は <InlineMath math="\{|z| > 1\}" /> の点のちょうど1つの像である。逆に <InlineMath math="w \in [-2, 2]" /> なら、<InlineMath math="w = 2\cos\theta" /> と書くと根は <InlineMath math="e^{\pm i\theta}" /> で、ともに単位円周上にあり、<InlineMath math="w" /> は <InlineMath math="\{|z| > 1\}" /> の点の像ではない。以上より <InlineMath math="J" /> は <InlineMath math="\{|z| > 1\}" /> から <InlineMath math="\mathbb{C} \setminus [-2, 2]" /> への全単射な正則関数であり、等角写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ジューコフスキー変換は、流体力学への応用で有名です。
            </p>

            <ContentBox type="remark" title="翼型への応用">
                <p>単位円の外側の流れ（一様な流れの中に円柱を置いたときの流れ）は、具体的な正則関数で表されます。ジューコフスキー変換は、円の外部を線分の外部に写すので、この流れを線分のまわりの流れに変換します。さらに、中心を少しずらして点 <InlineMath math="1" /> を通る円を考えると、その像は丸い前縁ととがった後縁をもつ翼の断面のような形になります。これを<b>ジューコフスキー翼</b>といい、円柱のまわりの流れを翼のまわりの流れに変換することで、翼に働く揚力を計算できます。とがった後縁は、臨界点 <InlineMath math="z = 1" /> で角が2倍に開かれること（Proposition 8.1-1）に由来します。</p>

            </ContentBox>

            <p className="leading-relaxed">等角写像を構成するときは、一度で目的の形にしようとせず、角を開く、帯にする、円板に写すといった段階に分けて考えます。各段階で境界がどこへ写るかを確かめることが大切です。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>主値 <InlineMath math="z^\alpha" /> は扇形の角を <InlineMath math="\alpha" /> 倍に開く等角写像であり、<InlineMath math="z^n" /> は角 <InlineMath math="\pi/n" /> の扇形を上半平面に写す。</li>
                    <li><InlineMath math="e^z" /> は帯 <InlineMath math="\{0 < \mathrm{Im}\, z < \pi\}" /> を上半平面に、半帯を上半円板に写す。</li>
                    <li>冪関数・指数関数・メビウス変換を合成すると、多くの領域を上半平面や単位円板に写せる。</li>
                    <li>ジューコフスキー変換 <InlineMath math="z + 1/z" /> は単位円の外部を <InlineMath math="\mathbb{C} \setminus [-2, 2]" /> に等角に写し、同心円を楕円に写す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
