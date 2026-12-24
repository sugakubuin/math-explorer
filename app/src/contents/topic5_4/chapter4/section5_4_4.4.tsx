import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HarmonicMapsSurfaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">定義域が 2 次元のとき、調和写像の理論は、複素解析と結びつき、特別に扱いやすくなります。2 次元では、エネルギーが、定義域の計量ではなく、その共形構造だけに依存するからです。前の章で見た極小曲面の理論も、共形的な調和写像として、この枠組みに入ります（Lemma 3.3-2）。</p>

            <p className="leading-relaxed">この節では、まず、2 次元の定義域でのエネルギーの共形不変性を示し、調和写像のホップ微分が正則な 2 次微分になることを証明します。次に、定義域が球面のとき、ホップ微分が <InlineMath math="0" /> になり、調和写像が共形的になる（極小曲面を与える）ことを導きます。最後に、目標も曲面のとき、エネルギーを、正則部分と反正則部分に分解して、正則写像がエネルギー最小であることを示します。以下、<InlineMath math="M" /> は閉じた向きづけられた曲面（リーマン面）で、局所複素座標 <InlineMath math="z = x + iy" /> により、計量が <InlineMath math="g = \lambda^2|dz|^2" /> と書けるものとします。<InlineMath math="f: M \to (N, h)" /> は滑らかな写像で、<InlineMath math="f_z = \tfrac12(f_x - if_y)" />、<InlineMath math="f_{\bar z} = \tfrac12(f_x + if_y)" /> です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共形不変性とホップ微分</h2>

            <p className="leading-relaxed">2 次元の定義域では、エネルギーは、計量の共形因子 <InlineMath math="\lambda" /> によらず、座標 <InlineMath math="(x, y)" /> だけで書けます。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (エネルギーの共形不変性)">
                <p>局所座標 <InlineMath math="z = x + iy" /> で <InlineMath math="g = \lambda^2(dx^2 + dy^2)" /> とすると、次が成り立つ。</p>
                <BlockMath math="E(f) = \frac{1}{2}\int\bigl(|f_x|^2 + |f_y|^2\bigr)\,dx\,dy" />
                <p>ここで、<InlineMath math="|f_x|^2 = \langle df(\partial_x), df(\partial_x)\rangle_h" /> である。とくに、<InlineMath math="E(f)" /> は、<InlineMath math="\lambda" /> によらず、共形構造だけで決まる。さらに、調和写像の方程式 <InlineMath math="\tau_g(f) = \lambda^{-2}\tau_0(f)" /> も、<InlineMath math="\lambda" /> によらず、<InlineMath math="\tau_0(f) = 0" />（<InlineMath math="\tau_0" /> は平坦な計量 <InlineMath math="dx^2 + dy^2" /> のテンション場）と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正規直交基底は <InlineMath math="e_1 = \lambda^{-1}\partial_x" />、<InlineMath math="e_2 = \lambda^{-1}\partial_y" /> で、<InlineMath math="|df|^2 = \lambda^{-2}(|f_x|^2 + |f_y|^2)" />、<InlineMath math="\mathrm{vol}_g = \lambda^2dx\,dy" /> である。掛け合わせると、<InlineMath math="\lambda" /> が消える。テンション場については、<InlineMath math="g = \lambda^2g_0" /> のラプラシアンは、2 次元では <InlineMath math="\Delta_g = \lambda^{-2}\Delta_0" /> なので、第一変分公式（Theorem 4.1-1）からも同じ結論が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共形不変性を、単位円板の恒等写像で確かめてみましょう。</p>

            <ContentBox type="example" title="Example 4.4-1 (単位円板上のエネルギー)">
                <p><InlineMath math="f(x, y) = (x, y)" /> を、単位円板 <InlineMath math="D" /> から <InlineMath math="\mathbb{R}^2" /> への写像とみなし、<InlineMath math="D" /> の計量が、ユークリッド計量（<InlineMath math="\lambda = 1" />）と、ポアンカレ計量（<InlineMath math="\lambda = 2/(1 - |z|^2)" />）の 2 通りの場合を比べる。どちらも、<InlineMath math="|f_x|^2 + |f_y|^2 = 2" /> で、Lemma 4.4-1 により、<InlineMath math="\displaystyle E(f) = \dfrac{1}{2}\displaystyle\int_D2\,dx\,dy = \pi" /> である。計量が違っても、エネルギーは同じである。</p>
            </ContentBox>

            <p className="leading-relaxed">調和写像から、定義域の 2 次微分形式が作られます。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (ホップ微分)">
                <p><InlineMath math="f: M \to N" /> に対し、次の局所的な 2 次微分形式を、<InlineMath math="f" /> の<b>ホップ微分（Hopf differential）</b>という。</p>
                <BlockMath math="\begin{aligned}\Phi(f) &= \langle f_z, f_z\rangle\,dz^2 \\ &= \frac{1}{4}\Bigl(|f_x|^2 - |f_y|^2 - 2i\langle f_x, f_y\rangle\Bigr)dz^2\end{aligned}" />
                <p>ここで、<InlineMath math="\langle\cdot, \cdot\rangle" /> は、<InlineMath math="h" /> の複素双線形な拡張である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (ホップ微分の計算)">
                <p><InlineMath math="f(x, y) = (x^2 - y^2, 0)" />（<InlineMath math="\mathbb{C} \to \mathbb{R}^2" />、第 1 成分のみ）では、<InlineMath math="f_x = (2x, 0)" />、<InlineMath math="f_y = (-2y, 0)" /> で、<InlineMath math="|f_x|^2 - |f_y|^2 = 4(x^2 - y^2)" />、<InlineMath math="\langle f_x, f_y\rangle = -4xy" /> である。<InlineMath math="\Phi = \dfrac{1}{4}\bigl(4(x^2 - y^2) + 8ixy\bigr)dz^2 = z^2\,dz^2" /> である。これは正則で、<InlineMath math="f" /> は調和（<InlineMath math="\Delta(x^2 - y^2) = 0" />）である。</p>
                <p><InlineMath math="f(x, y) = (x^2 - y^2, 2xy)" />（<InlineMath math="z \mapsto z^2" />）では、<InlineMath math="f_x = (2x, 2y)" />、<InlineMath math="f_y = (-2y, 2x)" /> で、<InlineMath math="|f_x|^2 = |f_y|^2 = 4(x^2 + y^2)" />、<InlineMath math="\langle f_x, f_y\rangle = 0" /> なので、<InlineMath math="\Phi = 0" />（共形的）である。</p>
            </ContentBox>

            <p className="leading-relaxed">調和写像のホップ微分が満たす性質を、次の命題で述べます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (調和写像のホップ微分は正則)">
                <p><InlineMath math="f: M \to N" /> が調和写像なら、<InlineMath math="\Phi(f)" /> は、<InlineMath math="M" /> 上の正則な 2 次微分形式である（すなわち、局所座標で <InlineMath math="\partial_{\bar z}\langle f_z, f_z\rangle = 0" />）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial_{\bar z}\langle f_z, f_z\rangle = 2\langle\nabla^f_{\partial_{\bar z}}f_z, f_z\rangle = 2\langle(\nabla df)(\partial_{\bar z}, \partial_z), f_z\rangle" /> である（第二基本形式の対称性）。<InlineMath math="(\nabla df)(\partial_{\bar z}, \partial_z) = \tfrac14\bigl((\nabla df)(\partial_x, \partial_x) + (\nabla df)(\partial_y, \partial_y)\bigr) = \tfrac14\tau_0(f)" /> で、Lemma 4.4-1 により、調和写像では <InlineMath math="0" /> である。したがって、<InlineMath math="\partial_{\bar z}\langle f_z, f_z\rangle = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">調和写像で、ホップ微分が正則であることを、<InlineMath math="\mathbb{R}^2" /> への写像で確かめます。</p>

            <ContentBox type="example" title="Example 4.4-3 (調和写像のホップ微分の確認)">
                <p>Example 4.4-2 の <InlineMath math="f = (x^2 - y^2, 0)" /> では、<InlineMath math="\Phi = z^2\,dz^2" /> で、<InlineMath math="\partial_{\bar z}z^2 = 0" /> で、確かに正則である。一方、調和でない <InlineMath math="f(x, y) = (x^2, 0)" /> では、<InlineMath math="f_x = (2x, 0)" />、<InlineMath math="f_y = 0" /> で、<InlineMath math="\Phi = \dfrac{1}{4}\cdot4x^2dz^2 = x^2\,dz^2" /> で、<InlineMath math="\partial_{\bar z}x^2 = x \ne 0" />（<InlineMath math="x = (z + \bar z)/2" /> なので）となり、正則でない。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球面からの調和写像</h2>

            <p className="leading-relaxed">定義域が球面 <InlineMath math="S^2" /> の場合には、<InlineMath math="S^2" /> 上に、<InlineMath math="0" /> でない正則な 2 次微分形式が存在しないので、調和写像は、共形的になります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (球面からの調和写像は共形的)">
                <p><InlineMath math="f: S^2 \to N" /> が調和写像ならば、<InlineMath math="f" /> は共形的（<InlineMath math="|f_x| = |f_y|" /> かつ <InlineMath math="\langle f_x, f_y\rangle = 0" />、各点で <InlineMath math="\Phi(f) = 0" />）である。したがって、<InlineMath math="f" /> の像は、（分岐点を除いて）極小曲面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S^2 = \mathbb{C} \cup \{\infty\}" /> の座標 <InlineMath math="z" /> で、<InlineMath math="\Phi = \phi(z)\,dz^2" />（<InlineMath math="\phi" /> は整関数、Proposition 4.4-1）とする。<InlineMath math="\infty" /> の近くの座標 <InlineMath math="w = 1/z" /> では、<InlineMath math="dz = -w^{-2}dw" /> なので、<InlineMath math="\Phi = \phi(1/w)w^{-4}\,dw^2" /> である。<InlineMath math="\Phi" /> が <InlineMath math="w = 0" /> で滑らか（正則）なので、<InlineMath math="w \to 0" /> で <InlineMath math="\phi(1/w)w^{-4}" /> が有界、つまり <InlineMath math="|\phi(z)| \le C|z|^{-4}" />（<InlineMath math="|z| \to \infty" />）である。したがって、<InlineMath math="\phi" /> は有界な整関数で、リウヴィルの定理により定数で、<InlineMath math="z \to \infty" /> で <InlineMath math="0" /> に近づくので、<InlineMath math="\phi \equiv 0" /> である。<InlineMath math="\Phi = 0" /> は、<InlineMath math="|f_x|^2 = |f_y|^2" /> と <InlineMath math="\langle f_x, f_y\rangle = 0" /> の同値である。共形的な調和写像は、Lemma 3.3-2 により、極小曲面を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">カテノイドの共形パラメータ表示を、調和写像として確かめます。</p>

            <ContentBox type="example" title="Example 4.4-4 (カテノイドは共形的な調和写像)">
                <p><InlineMath math="f(u, v) = (\cosh u\cos v,\ \cosh u\sin v,\ u)" />（<InlineMath math="\mathbb{C} \to \mathbb{R}^3" />）は、<InlineMath math="f_u = (\sinh u\cos v, \sinh u\sin v, 1)" />、<InlineMath math="f_v = (-\cosh u\sin v, \cosh u\cos v, 0)" /> で、<InlineMath math="|f_u|^2 = \sinh^2u + 1 = \cosh^2u = |f_v|^2" />、<InlineMath math="\langle f_u, f_v\rangle = 0" /> で共形的（<InlineMath math="\Phi = 0" />）である。また、各成分が調和（<InlineMath math="\Delta(\cosh u\cos v) = \cosh u\cos v - \cosh u\cos v = 0" />、<InlineMath math="\Delta u = 0" />）なので、調和写像である。これは、Example 3.2-1 で使った、カテノイドの共形座標（<InlineMath math="z" /> と <InlineMath math="\phi" /> の座標 <InlineMath math="(u, v)" />）である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン面の間の写像</h2>

            <p className="leading-relaxed">目標 <InlineMath math="N" /> も曲面（リーマン面）で、複素座標 <InlineMath math="w" /> により <InlineMath math="h = h(w)|dw|^2" /> と書けるとき、エネルギーを、<InlineMath math="f^w" /> の <InlineMath math="z" /> 微分と <InlineMath math="\bar{z}" /> 微分で表せます。以下、<InlineMath math="f" /> は <InlineMath math="f^w(z)" /> で局所的に表され、<InlineMath math="f_z = \partial_zf^w" />、<InlineMath math="f_{\bar z} = \partial_{\bar z}f^w" /> です。</p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (エネルギーと面積の分解)">
                <p>リーマン面の間の写像 <InlineMath math="f: M \to N" /> に対し、次が成り立つ。</p>
                <p>(1) <InlineMath math="\displaystyle E(f) = \displaystyle\int_Mh(f)\bigl(|f_z|^2 + |f_{\bar z}|^2\bigr)\,dx\,dy" /> である。</p>
                <p>(2) <InlineMath math="\displaystyle\int_Mh(f)\bigl(|f_z|^2 - |f_{\bar z}|^2\bigr)\,dx\,dy = \deg(f)\cdot\mathrm{Area}(N)" /> である。</p>
                <p>したがって、<InlineMath math="E(f) \ge |\deg f|\cdot\mathrm{Area}(N)" /> で、等号は、<InlineMath math="f" /> が正則（<InlineMath math="f_{\bar z} = 0" />、<InlineMath math="\deg f \ge 0" />）、または反正則（<InlineMath math="f_z = 0" />）のときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="|f_x|^2 + |f_y|^2" /> は、<InlineMath math="h(f)" /> を使って、<InlineMath math="2(|f_z|^2 + |f_{\bar z}|^2)h(f)" /> と書けるので、Lemma 4.4-1 から従う。(2) <InlineMath math="f^*dA_N = h(f)\bigl(|f_z|^2 - |f_{\bar z}|^2\bigr)dx\wedge dy" />（ヤコビ行列式の複素表示）で、<InlineMath math="\displaystyle\int_Mf^*dA_N = \deg(f)\mathrm{Area}(N)" /> は、次数の定義である。(1)、(2) から、<InlineMath math="E(f) - \displaystyle\int f^*dA_N = 2\int h|f_{\bar z}|^2 \ge 0" /> と <InlineMath math="E(f) + \displaystyle\int f^*dA_N = 2\int h|f_z|^2 \ge 0" /> で、<InlineMath math="E(f) \ge |\deg f|\mathrm{Area}(N)" /> である。等号の条件は、各積分が <InlineMath math="0" /> になること。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面から球面への、実際の写像で、次数と下界を確かめます。</p>

            <ContentBox type="example" title="Example 4.4-5 (球面の自己写像のエネルギー)">
                <p><InlineMath math="N = S^2" />（面積 <InlineMath math="4\pi" />、<InlineMath math="h(w) = 4/(1 + |w|^2)^2" />）への写像として、<InlineMath math="f_a(z) = z|z|^{a-1}" />（<InlineMath math="a > 0" />）、すなわち極座標で <InlineMath math="(r, \theta) \mapsto (r^a, \theta)" /> を考える。次数は <InlineMath math="1" /> である。<InlineMath math="f_z" /> と <InlineMath math="f_{\bar z}" /> の大きさは、<InlineMath math="|f_z| = \tfrac{a+1}{2}r^{a-1}" />、<InlineMath math="|f_{\bar z}| = \tfrac{|a-1|}{2}r^{a-1}" /> で、Proposition 4.4-2 (1) から、次のようになる。</p>
                <BlockMath math="\begin{aligned}E(f_a) &= 2\pi\cdot\frac{a^2 + 1}{2}\int_0^\infty\frac{4r^{2a-1}}{(1 + r^{2a})^2}\,dr \\ &= 2\pi\Bigl(a + \frac{1}{a}\Bigr)\end{aligned}" />
                <p><InlineMath math="a = 1" />（恒等写像）では <InlineMath math="E = 4\pi = 12.566" /> で、下界 <InlineMath math="|\deg f|\mathrm{Area}(N) = 4\pi" /> に一致する。<InlineMath math="a = 2" /> では <InlineMath math="E = 5\pi = 15.708" /> で、下界より大きい（<InlineMath math="f_2" /> は正則でも反正則でもない）。正則写像 <InlineMath math="f(z) = z^k" />（次数 <InlineMath math="k" />）では、<InlineMath math="E = 4\pi k" /> で、<InlineMath math="k = 2" /> で <InlineMath math="8\pi = 25.13" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">球面から球面への、調和写像の分類を述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (球面から球面への調和写像)">
                <p><InlineMath math="f: S^2 \to S^2" /> が、調和写像ならば、<InlineMath math="f" /> は、定数写像、正則写像、または反正則写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。Theorem 4.4-1 により、<InlineMath math="f" /> は共形的で、<InlineMath math="\Phi = h(f)f_z\overline{f_{\bar z}}\,dz^2 = 0" /> である（<InlineMath math="N = S^2" /> の複素座標 <InlineMath math="w" /> に関し、<InlineMath math="\langle f_z, f_z\rangle = h\,f^w_zf^{\bar w}_z = h\,f_z\overline{f_{\bar z}}" />）。したがって、各点で <InlineMath math="f_z = 0" /> または <InlineMath math="f_{\bar z} = 0" /> である。調和写像は実解析的なので、<InlineMath math="f_z" /> と <InlineMath math="f_{\bar z}" /> の零点集合は、<InlineMath math="S^2" /> で、解析的な集合である。2 つの解析的な集合の和集合が <InlineMath math="S^2" /> 全体で、<InlineMath math="S^2" /> が連結なので、どちらか一方が <InlineMath math="S^2" /> 全体になる。すなわち、<InlineMath math="f_{\bar z} \equiv 0" />（正則）または <InlineMath math="f_z \equiv 0" />（反正則）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の自己写像に対する分類定理の例と非例を、確かめてみましょう。</p>

            <ContentBox type="example" title="Example 4.4-6 (調和写像の例と非例)">
                <p>恒等写像は正則で、<InlineMath math="E = 4\pi" /> である。複素共役 <InlineMath math="z \mapsto \bar z" />（赤道面での反射と同相）は反正則で、次数 <InlineMath math="-1" />、<InlineMath math="E = 4\pi" /> である。定数写像は <InlineMath math="E = 0" /> である。</p>
                <p>Example 4.4-5 の <InlineMath math="f_2(z) = z|z|" /> は、次数 <InlineMath math="1" /> だが、正則でも反正則でもないので、Theorem 4.4-2 により、調和ではない。実際に、エネルギーが <InlineMath math="5\pi > 4\pi = " /> 正則写像のエネルギーで、最小点でもない。</p>
            </ContentBox>

            <p className="leading-relaxed">目標の曲率が正でも、球面の写像では、調和写像の分類が完全にできます。</p>

            <ContentBox type="remark" title="2 次元の調和写像の広がり">
                <p><InlineMath math="S^2 \to \mathbb{CP}^n" /> の調和写像は、ディン＝ザクシェフスキー（1980）が、正則な曲線から構成されることを示し、イールズ＝ウッド（1983）が分類を与えました。<InlineMath math="S^2" /> から <InlineMath math="S^n" /> への共形的な調和写像（極小球面）は、カラビ（1967）が研究しました。</p>
                <p>定義域が種数 <InlineMath math="g \ge 2" /> の閉曲面のとき、ホップ微分の空間（正則な 2 次微分の空間、複素次元 <InlineMath math="3g - 3" />）は、タイヒミュラー空間の余接空間と同一視され、双曲曲面への調和写像の存在（ショーン＝ヤウ、サンプソン）から、タイヒミュラー空間の構造が得られます。バブリングの解析（サックス＝ウーレンベック、1981）は、エネルギー有界な調和写像の列が、極限で、調和な球面（バブル）の分だけエネルギーを失うことを記述します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、2 次元の調和写像が、ホップ微分とリーマン面の理論を通じて、解析的に扱えることを見ました。調和写像の理論は、ここまでの 4 節で、定義、剛性、存在、2 次元の構造の順に整理されました。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2 次元の定義域では、エネルギー <InlineMath math="E(f) = \frac12\int(|f_x|^2 + |f_y|^2)\,dx\,dy" /> は、共形構造だけに依存する。</li>
                    <li>調和写像のホップ微分 <InlineMath math="\Phi = \langle f_z, f_z\rangle\,dz^2" /> は正則で、<InlineMath math="S^2" /> 上では <InlineMath math="\Phi = 0" /> となり、調和写像は共形的である。共形的な調和写像は極小曲面を与える。</li>
                    <li>リーマン面の間の写像では、<InlineMath math="E(f) \ge |\deg f|\mathrm{Area}(N)" /> で、等号は正則または反正則のときに限る。</li>
                    <li><InlineMath math="S^2 \to S^2" /> の調和写像は、定数、正則、反正則のいずれかである。<InlineMath math="f_a(z) = z|z|^{a-1}" /> のエネルギーは <InlineMath math="2\pi(a + 1/a)" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
