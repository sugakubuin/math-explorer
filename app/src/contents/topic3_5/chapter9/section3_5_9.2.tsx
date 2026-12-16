import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EllipticRegularity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                弱解は古典解より広い概念ですが、方程式の型によっては、弱解が自動的に滑らかになることがあります。波動方程式の弱解は角を保ったまま伝えました（Example 9.1-4）。一方、ラプラス方程式の弱解は必ず滑らかになります。この性質を<b>正則性</b>といい、楕円型方程式の大きな特徴です。この節では、領域の内部での正則性と、境界の近くでの正則性を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">弱解の形で解を見つけたとき、それが本当は滑らかであれば、古典的な意味の解が得られたことになります。どの方程式でこれが起こるのかは、方程式の型と深く関わっています。</p>
            <p className="leading-relaxed">まず領域の内部で成り立つ結果を述べ、次に境界の近くの様子を例で調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">内部正則性</h2>

            <p className="leading-relaxed">
                <InlineMath math="\eta_\varepsilon" /> を §8.2 の球対称な軟化子（<InlineMath math="|x| < \varepsilon" /> に台を持ち、全積分 1）とし、<InlineMath math="\Omega_\varepsilon = \{x \in \Omega : \bar{B}_\varepsilon(x) \subset \Omega\}" /> とします。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (ワイルの補題)">
                <p><InlineMath math="u" /> を開集合 <InlineMath math="\Omega" /> 上の局所可積分関数とし、すべてのテスト関数 <InlineMath math="\varphi \in C_c^\infty(\Omega)" /> に対して</p>
                <BlockMath math="\int_\Omega u\,\Delta\varphi\,dx = 0" />
                <p>が成り立つとする。このとき、<InlineMath math="\Omega" /> 上の調和関数 <InlineMath math="v" /> があって、ほとんど至るところ <InlineMath math="u = v" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（軟化した関数は調和）</b> <InlineMath math="u_\varepsilon = \eta_\varepsilon * u" /> は <InlineMath math="\Omega_\varepsilon" /> で <InlineMath math="C^\infty" /> 級である。<InlineMath math="x \in \Omega_\varepsilon" /> を固定すると、<InlineMath math="\varphi(y) = \eta_\varepsilon(x - y)" /> はテスト関数で、<InlineMath math="\Delta_x\eta_\varepsilon(x - y) = \Delta_y\varphi(y)" /> なので</p>
                <BlockMath math="\Delta u_\varepsilon(x) = \int u(y)\Delta_y\varphi(y)\,dy = 0" />
                <p>である。よって <InlineMath math="u_\varepsilon" /> は <InlineMath math="\Omega_\varepsilon" /> で調和である。</p>
                <p><b>Step 2（軟化によらない）</b> Corollary 8.2-1 の証明から、調和関数は球対称な軟化子との畳み込みで変わらない。<InlineMath math="\varepsilon, \delta > 0" /> とすると、<InlineMath math="\Omega_{\varepsilon+\delta}" /> で</p>
                <BlockMath math="u_\varepsilon = \eta_\delta * u_\varepsilon = \eta_\delta * \eta_\varepsilon * u = \eta_\varepsilon * u_\delta = u_\delta" />
                <p>である（畳み込みの可換性と結合性）。</p>
                <p><b>Step 3（極限）</b> Step 2 から、<InlineMath math="v(x) = u_\varepsilon(x)" />（<InlineMath math="x \in \Omega_\varepsilon" />）は <InlineMath math="\varepsilon" /> によらずに定まり、<InlineMath math="\Omega" /> 上の調和関数である。一方、局所可積分関数の軟化は <InlineMath math="\varepsilon \to 0" /> で <InlineMath math="L^1_{\mathrm{loc}}" /> の意味で <InlineMath math="u" /> に収束するので、<InlineMath math="u = v" /> がほとんど至るところ成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ワイルの補題の仮定を満たさない関数の例を見ます。
            </p>

            <ContentBox type="example" title="Example 9.2-1 (弱い意味で調和でない関数)">
                <p>(1) <InlineMath math="\log|x|" /> は <InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> で調和だが、Proposition 8.4-1 から <InlineMath math="\int\log|x|\,\Delta\varphi\,dx = 2\pi\varphi(0)" /> である。<InlineMath math="\varphi(0) \ne 0" /> のテスト関数で 0 でないので、<InlineMath math="\mathbb{R}^2" /> 全体では弱い意味で調和でない。原点の特異点は、ほとんど至るところの変更では消せない。</p>
                <p>(2) <InlineMath math="u = \mathbf{1}_{\{x_1>0\}}" />（<InlineMath math="\mathbb{R}^2" />）とする。発散定理を半平面で使うと、外向き法線が <InlineMath math="-e_1" /> なので</p>
                <BlockMath math="\int_{x_1>0}\Delta\varphi\,dx = -\int_{-\infty}^\infty\varphi_{x_1}(0, x_2)\,dx_2" />
                <p>である。<InlineMath math="\varphi = x_1\chi(x)" />（<InlineMath math="\chi \ge 0" /> は原点の近くで 1 のテスト関数）とすると右辺は <InlineMath math="-\int\chi(0, x_2)\,dx_2 < 0" /> なので、<InlineMath math="u" /> は弱い意味で調和でない。</p>
            </ContentBox>

            <p className="leading-relaxed">仮定がすべてのテスト関数に対するものであることに、注意してください。</p>

            <p className="leading-relaxed">
                ワイルの補題は、より一般の楕円型方程式の正則性理論の出発点です。
            </p>

            <ContentBox type="remark" title="一般の楕円型正則性">
                <p>ポアソン方程式 <InlineMath math="\Delta u = f" /> では、<InlineMath math="f \in H^k" /> なら局所的に <InlineMath math="u \in H^{k+2}" /> となり、解は右辺より 2 階分滑らかです。ただし <InlineMath math="f" /> が連続というだけでは <InlineMath math="u \in C^2" /> とは限らず、<InlineMath math="f" /> にヘルダー連続性を仮定する必要があります（シャウダー理論）。これらは偏微分方程式で扱います。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">領域の内部では、楕円型の方程式は解を自動的に滑らかにします。しかし、この効果は境界のすぐ近くでは保証されません。境界の形が解にどう影響するかを見ます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">境界正則性</h2>

            <p className="leading-relaxed">
                内部では調和関数は常に滑らかですが、境界の近くでの滑らかさは、境界の形とデータに依存します。
            </p>

            <ContentBox type="example" title="Example 9.2-2 (角の特異性)">
                <p>角度 <InlineMath math="3\pi/2" /> の扇形領域 <InlineMath math="\{0 < r < 1,\ 0 < \theta < 3\pi/2\}" />（L 字型の角）を考える。<InlineMath math="u = r^{2/3}\sin(2\theta/3) = \mathrm{Im}\,z^{2/3}" /> は正則関数の虚部なので調和で、<InlineMath math="\theta = 0" /> と <InlineMath math="\theta = 3\pi/2" /> の辺上で 0 である（<InlineMath math="\sin(\pi) = 0" />）。しかし</p>
                <BlockMath math="|\nabla u| = \Big|\frac{d}{dz}z^{2/3}\Big| = \frac{2}{3}r^{-1/3}" />
                <p>は <InlineMath math="r \to 0" /> で非有界である。境界値は滑らか（辺上で 0）なのに、凹んだ角の頂点で勾配が発散する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-3 (滑らかな境界値の例)">
                <p>単位円板で境界値 <InlineMath math="g = \cos 3\theta" /> を与えると、Example 8.3-2 の方法で解は</p>
                <BlockMath math="u = r^3\cos 3\theta = \mathrm{Re}\,z^3 = x^3 - 3xy^2" />
                <p>である。これは多項式なので、閉円板 <InlineMath math="r \le 1" /> 全体で（境界まで含めて）無限回微分可能である。境界が滑らかで境界値も滑らかなら、解は境界まで滑らかになる。</p>
            </ContentBox>

            <p className="leading-relaxed">角のある領域では、境界の値が滑らかでも、解の微分が角の近くで大きくなることがあります。構造物の切り欠きに力が集中するのは、この現象の実例です。</p>

            <p className="leading-relaxed">
                2 つの例の違いは、境界の形にあります。
            </p>

            <ContentBox type="remark" title="境界正則性と応力集中">
                <p>一般に、境界とデータが滑らかなら、解は境界まで滑らかになります。一方、角度 <InlineMath math="\alpha" /> の角では <InlineMath math="r^{\pi/\alpha}\sin(\pi\theta/\alpha)" /> 型の解が現れ、<InlineMath math="\alpha > \pi" />（凹んだ角）なら勾配が発散します。<InlineMath math="\alpha \to 2\pi" /> の極限は亀裂で、勾配は <InlineMath math="r^{-1/2}" /> のように発散します。これは破壊力学で亀裂の先端に応力が集中する現象に対応し、構造物の角を丸める設計の理由になっています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「楕円型方程式の正則性」を学びました。大切な点を次に整理します。続く §9.3 では「コーシー＝コワレフスカヤの定理」に進みます。
            </p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱い意味で調和な局所可積分関数は、ほとんど至るところ調和関数に等しい（ワイルの補題）。</li>
                    <li>楕円型方程式の弱解は内部で滑らかになり、これは波動方程式との大きな違いである。</li>
                    <li>境界とデータが滑らかなら、解は境界まで滑らかになる。</li>
                    <li>凹んだ角では解の勾配が発散し、亀裂の先端での応力集中に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
