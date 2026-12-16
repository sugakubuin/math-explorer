import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PoissonEquationAndFundamentalSolution() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                熱方程式の初期値問題は、熱核との畳み込みで解けました（§7.3）。同様に、ポアソン方程式 <InlineMath math="\Delta u = f" /> も、点源に対する解（基本解）との畳み込みで解けます。この節では、§8.1 で求めた球対称な調和関数から基本解を作り、ポアソン方程式の解を表示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">熱核が点に置いた熱量の広がりを表したように、ポアソン方程式にも、1点に集中した源が作る解があります。それを足し合わせれば、任意の源に対する解が得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本解の構成</h2>

            <p className="leading-relaxed">
                球対称な調和関数 <InlineMath math="a + b\log r" />、<InlineMath math="a + br^{2-n}" />（Proposition 8.1-1）のうち、原点を囲む球面を通る流束がちょうど 1 になるように <InlineMath math="b" /> を選びます。<InlineMath math="\omega_n" /> は単位球面の面積です。
            </p>

            <ContentBox type="definition" title="Definition 8.4-1 (ラプラシアンの基本解)">
                <p><InlineMath math="x \ne 0" /> に対して</p>
                <BlockMath math="\Phi(x) = \begin{cases} \dfrac{1}{2\pi}\log|x| & (n = 2) \\[2mm] -\dfrac{1}{(n - 2)\omega_n|x|^{n-2}} & (n \ge 3) \end{cases}" />
                <p>をラプラシアンの<b>基本解</b>という。いずれの場合も <InlineMath math="\Phi" /> は原点以外で調和で、<InlineMath math="r = |x|" /> について <InlineMath math="\Phi'(r) = 1/(\omega_nr^{n-1})" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (3 次元の基本解)">
                <p><InlineMath math="n = 3" /> では <InlineMath math="\omega_3 = 4\pi" /> なので <InlineMath math="\Phi = -1/(4\pi|x|)" /> である。半径 <InlineMath math="r" /> の球面を外向きに通る流束は</p>
                <BlockMath math="\int_{|x|=r}\frac{\partial\Phi}{\partial r}\,dS = \frac{1}{4\pi r^2}\cdot 4\pi r^2 = 1" />
                <p>で、<InlineMath math="r" /> によらない。これは原点に単位の「湧き出し」があることを表す。質量 <InlineMath math="m" /> の質点の重力ポテンシャル <InlineMath math="-Gm/|x|" /> や、点電荷 <InlineMath math="q" /> のクーロンポテンシャル <InlineMath math="q/(4\pi\varepsilon_0|x|)" /> は、<InlineMath math="\Phi" /> の定数倍である。</p>
            </ContentBox>

            <p className="leading-relaxed">原点で値が定まらない関数を扱うので、方程式を満たすことの意味を述べ直す必要があります。</p>

            <p className="leading-relaxed">
                <InlineMath math="\Phi" /> は原点で特異ですが、積分可能です。そして、テスト関数に対する作用を通して <InlineMath math="\Delta\Phi = \delta" />（デルタ関数）が成り立つことを示せます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (基本解の性質)">
                <p><InlineMath math="\Phi" /> は <InlineMath math="\mathbb{R}^n" /> で局所可積分であり、<InlineMath math="C^2" /> 級でコンパクトな台を持つ任意の関数 <InlineMath math="\psi" /> に対して</p>
                <BlockMath math="\int_{\mathbb{R}^n}\Phi(x)\Delta\psi(x)\,dx = \psi(0)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>局所可積分性。</b> 極座標で <InlineMath math="\displaystyle \int_{|x|<1}|\Phi|\,dx = \omega_n\int_0^1|\Phi(r)|r^{n-1}\,dr" /> であり、被積分関数は <InlineMath math="n = 2" /> で <InlineMath math="r|\log r|/(2\pi)" />、<InlineMath math="n \ge 3" /> で定数倍の <InlineMath math="r" /> なので有限である。</p>
                <p><b>グリーンの公式。</b> <InlineMath math="\psi" /> の台が <InlineMath math="B_R(0)" /> に含まれるとし、<InlineMath math="A_\varepsilon = \{\varepsilon < |x| < R\}" /> とする。<InlineMath math="A_\varepsilon" /> で <InlineMath math="\Delta\Phi = 0" /> なので、グリーンの第 2 公式から</p>
                <BlockMath math="\int_{A_\varepsilon}\Phi\Delta\psi\,dx = \int_{|x|=\varepsilon}\Big(\Phi\frac{\partial\psi}{\partial\nu} - \psi\frac{\partial\Phi}{\partial\nu}\Big)dS" />
                <p>である（外側の球面上では <InlineMath math="\psi" /> とその導関数が 0）。ここで <InlineMath math="\nu = -x/|x|" /> は <InlineMath math="A_\varepsilon" /> の外向き法線である。</p>
                <p><b>極限。</b> 第 1 項は <InlineMath math="|\Phi(\varepsilon)|\,\omega_n\varepsilon^{n-1}\sup|\nabla\psi|" /> 以下で、<InlineMath math="n = 2" /> なら <InlineMath math="\varepsilon|\log\varepsilon|" />、<InlineMath math="n \ge 3" /> なら <InlineMath math="\varepsilon" /> に比例して 0 に近づく。第 2 項は <InlineMath math="\partial\Phi/\partial\nu = -\Phi'(\varepsilon) = -1/(\omega_n\varepsilon^{n-1})" /> なので</p>
                <BlockMath math="-\int_{|x|=\varepsilon}\psi\frac{\partial\Phi}{\partial\nu}\,dS = \frac{1}{\omega_n\varepsilon^{n-1}}\int_{|x|=\varepsilon}\psi\,dS" />
                <p>であり、これは <InlineMath math="\psi" /> の球面平均なので <InlineMath math="\psi(0)" /> に収束する。左辺は <InlineMath math="\Phi" /> の局所可積分性から <InlineMath math="\int\Phi\Delta\psi\,dx" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                2 次元の基本解でも、流束が 1 であることを確かめます。
            </p>

            <ContentBox type="example" title="Example 8.4-2 (2 次元の基本解の流束)">
                <p><InlineMath math="n = 2" /> では <InlineMath math="\Phi = \frac{1}{2\pi}\log r" />、<InlineMath math="\Phi'(r) = \frac{1}{2\pi r}" /> なので、半径 <InlineMath math="r" /> の円周を通る流束は <InlineMath math="\frac{1}{2\pi r}\cdot 2\pi r = 1" /> である。<InlineMath math="\Phi" /> は <InlineMath math="r \to \infty" /> で 0 に近づかず、<InlineMath math="\log r" /> のように増大する。これは 3 次元以上の <InlineMath math="\Phi \to 0" /> と異なる点である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">基本解が点源に対する解であることがわかりました。あとは、分布した源を点源の集まりと見て重ね合わせます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアソン方程式の解の表示</h2>

            <p className="leading-relaxed">
                点 <InlineMath math="y" /> に強さ <InlineMath math="f(y)\,dy" /> の点源があるとき、そのポテンシャルは <InlineMath math="\Phi(x - y)f(y)\,dy" /> です。これらを重ね合わせると、ポアソン方程式の解が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (ポアソン方程式の解)">
                <p><InlineMath math="f" /> を <InlineMath math="C^2" /> 級でコンパクトな台を持つ関数とし、</p>
                <BlockMath math="u(x) = (\Phi * f)(x) = \int_{\mathbb{R}^n}\Phi(y)f(x - y)\,dy" />
                <p>とおく。このとき <InlineMath math="u" /> は <InlineMath math="C^2" /> 級で、<InlineMath math="\Delta u = f" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>微分を <InlineMath math="f" /> に移す。</b> <InlineMath math="x" /> が有界な範囲を動くとき、<InlineMath math="f(x - y)" /> とその 2 階までの導関数は、<InlineMath math="y" /> のある有界集合の外で 0 で、一様に有界である。<InlineMath math="\Phi" /> は局所可積分なので、優収束定理から積分記号下で 2 回微分でき、</p>
                <BlockMath math="\Delta u(x) = \int\Phi(y)\Delta_xf(x - y)\,dy" />
                <p>であり、これは <InlineMath math="x" /> について連続である。</p>
                <p><b>基本解の性質を使う。</b> <InlineMath math="\psi(y) = f(x - y)" /> とおくと <InlineMath math="\Delta_xf(x - y) = \Delta_y\psi(y)" /> であり、<InlineMath math="\psi" /> は <InlineMath math="C^2" /> 級でコンパクトな台を持つ。Proposition 8.4-1 から</p>
                <BlockMath math="\Delta u(x) = \int\Phi(y)\Delta\psi(y)\,dy = \psi(0) = f(x)" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">一般の公式を具体的な形にするため、対称性のある場合を考えます。</p>

            <p className="leading-relaxed">
                球対称な密度では、畳み込みを計算せずに解を求められます。
            </p>

            <ContentBox type="example" title="Example 8.4-3 (一様な球のポテンシャル)">
                <p><InlineMath math="n = 3" /> で、<InlineMath math="f" /> を半径 <InlineMath math="a" /> の球の内部で 1、外部で 0 とする（<InlineMath math="f" /> は不連続だが、<InlineMath math="u = \Phi * f" /> は定義でき、<InlineMath math="C^1" /> 級である）。<InlineMath math="u" /> は球対称で、外部では調和で <InlineMath math="r \to \infty" /> で 0 に近づく。外部では全質量 <InlineMath math="4\pi a^3/3" /> が中心に集まったものと同じで</p>
                <BlockMath math="u = -\frac{4\pi a^3}{3}\cdot\frac{1}{4\pi r} = -\frac{a^3}{3r} \quad (r \ge a)" />
                <p>である。内部では <InlineMath math="\Delta u = 1" /> で、<InlineMath math="\Delta(r^2/6) = 1" />（Proposition 8.1-1 (1)）から <InlineMath math="u = r^2/6 + C" /> とおく（原点で有界なので <InlineMath math="1/r" /> の項はない）。<InlineMath math="r = a" /> で外部の値と連続になるように <InlineMath math="C = -a^2/2" /> とすると</p>
                <BlockMath math="u = \frac{r^2 - 3a^2}{6} \quad (r \le a)" />
                <p>である。<InlineMath math="r = a" /> での微分は、内側から <InlineMath math="a/3" />、外側から <InlineMath math="a^3/(3a^2) = a/3" /> で一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                外部の値が中心に質量を集めた場合と一致するのは、ニュートンが示した球殻定理の内容です。
            </p>

            <ContentBox type="remark" title="ポテンシャル論との接続">
                <p>重力や静電気力のように距離の 2 乗に反比例する力は、ポテンシャル <InlineMath math="u" /> の勾配で表され、<InlineMath math="u" /> は質量密度や電荷密度を右辺とするポアソン方程式を満たします。基本解はその点源の場合で、一般の分布によるポテンシャルは基本解の重ね合わせ <InlineMath math="\Phi * f" /> として統一的に書けます。この理論はポテンシャル論と呼ばれ、偏微分方程式論の源流の 1 つです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ポアソン方程式と基本解」について見てきました。最後に、要点をまとめておきます。次の §8.5 では「グリーン関数」を扱います。
            </p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>基本解 <InlineMath math="\Phi" /> は <InlineMath math="n = 2" /> で <InlineMath math="\frac{1}{2\pi}\log|x|" />、<InlineMath math="n \ge 3" /> で <InlineMath math="-|x|^{2-n}/((n - 2)\omega_n)" /> であり、球面を通る流束は 1 である。</li>
                    <li><InlineMath math="\Phi" /> は局所可積分で、テスト関数に対して <InlineMath math="\int\Phi\Delta\psi = \psi(0)" />、すなわち <InlineMath math="\Delta\Phi = \delta" /> である。</li>
                    <li>ポアソン方程式 <InlineMath math="\Delta u = f" /> の解は <InlineMath math="u = \Phi * f" /> で与えられる。</li>
                    <li>一様な球のポテンシャルは、外部では全質量を中心に集めた場合と一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
