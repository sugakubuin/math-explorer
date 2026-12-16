import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function GeodesicDefinitionAndEquation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                平面で「最も真っ直ぐな曲線」は直線で、2 点間の最短曲線でもあります。曲面上で、これに相当するのが測地線です。曲面上に住む存在から見れば、加速度が 0 であるような曲線、すなわち、曲面の中では、曲がっていない曲線です。この節では、測地線を、共変微分を用いて定義し、その微分方程式（測地線の方程式）を導きます。さらに、最短曲線が測地線であることを示します。添字の規約は、§5.1 と同じです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地線の定義</h2>

            <p className="leading-relaxed">
                曲面上の曲線の加速度 <InlineMath math="\gamma''" /> は、一般に、接成分と法線成分をもちます。法線成分は、曲面が曲がっているために生じるものですから、曲面の住人には感じられません。接成分が 0 であることを、測地線の条件とします。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (測地線)">
                <p>曲面 <InlineMath math="S" /> 上の曲線 <InlineMath math="\gamma(t)" /> が、</p>
                <BlockMath math="\frac{D\gamma'}{dt} = 0" />
                <p>を満たすとき、すなわち加速度 <InlineMath math="\gamma''(t)" /> が、各 <InlineMath math="t" /> で <InlineMath math="T_{\gamma(t)}S" /> に直交する（<InlineMath math="N" /> に平行である）とき、<InlineMath math="\gamma" /> を<b>測地線（geodesic）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (平面・球面・円柱の測地線)">
                <p>平面では、<InlineMath math="\gamma''" /> は平面に含まれ、かつ <InlineMath math="N" /> に平行であるから、<InlineMath math="\gamma'' = 0" /> で、測地線は、等速の直線である。球面（半径 <InlineMath math="r" />）の大円 <InlineMath math="\gamma(t) = r(\cos\omega t\,e_1 + \sin\omega t\,e_2)" />（<InlineMath math="e_1 \perp e_2" /> は単位ベクトル）では、<InlineMath math="\gamma'' = -\omega^2\gamma" /> が、<InlineMath math="N = \gamma/r" /> に平行であるから、大円は測地線である。円柱 <InlineMath math="\gamma(t) = (\cos\omega t, \sin\omega t, ct)" /> では、<InlineMath math="\gamma'' = (-\omega^2\cos\omega t, -\omega^2\sin\omega t, 0)" /> が、法線方向を向くから、螺旋も測地線である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                測地線は、等速で動きます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (測地線の速さは一定)">
                <p>測地線 <InlineMath math="\gamma" /> について、<InlineMath math="|\gamma'(t)|" /> は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\dfrac{d}{dt}|\gamma'|^2 = 2\langle \gamma'', \gamma' \rangle" /> で、<InlineMath math="\gamma''" /> は <InlineMath math="N" /> に平行、<InlineMath math="\gamma'" /> は接ベクトルであるから、内積は <InlineMath math="0" /> である。したがって <InlineMath math="|\gamma'|^2" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-2 (等速でない曲線)">
                <p>平面上の曲線 <InlineMath math="\gamma(t) = (t^2, 0, 0)" /> は、直線の像であるが、速さ <InlineMath math="2|t|" /> が一定でないから、Proposition 6.1-1 により、測地線ではない。測地線は、像だけでなく、パラメータの取り方（等速）も含めた概念である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地線の方程式と最短性</h2>

            <p className="leading-relaxed">
                Proposition 5.1-3 の共変微分の座標表示を使えば、測地線の条件が、2 階の常微分方程式として書けます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (測地線の方程式)">
                <p>曲線 <InlineMath math="\gamma(t) = \sigma(u^1(t), u^2(t))" /> が測地線であることは、</p>
                <BlockMath math="\ddot u^k + \Gamma^k_{ij}\,\dot u^i\dot u^j = 0 \qquad (k = 1, 2)" />
                <p>が成り立つことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma' = \dot u^k\sigma_k" /> に Proposition 5.1-3 を適用すると、<InlineMath math="\dfrac{D\gamma'}{dt} = \bigl(\ddot u^m + \Gamma^m_{ki}\dot u^i\dot u^k\bigr)\sigma_m" /> である。<InlineMath math="\sigma_1, \sigma_2" /> は 1 次独立であるから、これが <InlineMath math="0" /> であることは、すべての <InlineMath math="m" /> で係数が <InlineMath math="0" /> であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-3 (極座標と球面座標の測地線の方程式)">
                <p>平面の極座標（Example 5.1-1）では、測地線の方程式は、</p>
                <BlockMath math="\ddot r - r\dot\theta^2 = 0, \qquad \ddot\theta + \frac{2}{r}\dot r\dot\theta = 0" />
                <p>である。球面座標では、</p>
                <BlockMath math="\ddot\theta - \sin\theta\cos\theta\,\dot\varphi^2 = 0, \qquad \ddot\varphi + 2\cot\theta\,\dot\theta\dot\varphi = 0" />
                <p>である。たとえば、経線 <InlineMath math="\theta = ct" />、<InlineMath math="\varphi = \text{一定}" /> や、赤道 <InlineMath math="\theta = \pi/2" />、<InlineMath math="\varphi = ct" /> は、この方程式を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この方程式は、<InlineMath math="(u^k, \dot u^k)" /> に関する 1 階の連立常微分方程式として、書き直せます。したがって、常微分方程式の基本定理から、測地線の存在と一意性が従います。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (測地線の存在と一意性)">
                <p>点 <InlineMath math="p \in S" /> と、接ベクトル <InlineMath math="w \in T_pS" /> に対し、<InlineMath math="\varepsilon > 0" /> と、測地線 <InlineMath math="\gamma: (-\varepsilon, \varepsilon) \to S" /> で、<InlineMath math="\gamma(0) = p" />、<InlineMath math="\gamma'(0) = w" /> を満たすものが存在する。また、このような測地線は、共通の定義域で一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = \sigma(u_0^1, u_0^2)" />、<InlineMath math="w = w^k\sigma_k" /> とし、<InlineMath math="v^k = \dot u^k" /> とおく。方程式は、<InlineMath math="\dot u^k = v^k" />、<InlineMath math="\dot v^k = -\Gamma^k_{ij}(u)\,v^iv^j" /> で、右辺は <InlineMath math="(u, v)" /> について <InlineMath math="C^\infty" /> 級（特に局所リプシッツ連続）である。ピカール・リンデレーフの定理により、初期条件 <InlineMath math="u(0) = u_0" />、<InlineMath math="v(0) = w" /> に対し、局所解が存在し、一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-4 (円柱の測地線)">
                <p>円柱 <InlineMath math="\sigma(u, v) = (\cos v, \sin v, u)" /> では、<InlineMath math="E = G = 1" />、<InlineMath math="F = 0" /> で、すべての <InlineMath math="\Gamma^k_{ij} = 0" /> である。測地線の方程式は <InlineMath math="\ddot u = \ddot v = 0" /> で、解は、<InlineMath math="(u, v) = (u_0 + at, v_0 + bt)" /> である。<InlineMath math="b = 0" /> は母線、<InlineMath math="a = 0" /> は円周、それ以外は螺旋である。この結果は、円柱を平面に展開したとき、直線に対応する。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>円柱を平面に展開したときの測地線。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">
                測地線の方程式は、クリストッフェル記号だけを含むため、内的な性質です。したがって、等長写像で保たれます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (等長写像と測地線)">
                <p><InlineMath math="f: S_1 \to S_2" /> が（局所）等長写像ならば、<InlineMath math="S_1" /> の測地線 <InlineMath math="\gamma" /> に対し、<InlineMath math="f \circ \gamma" /> は、<InlineMath math="S_2" /> の測地線である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.3-1 により、<InlineMath math="\sigma_2 = f \circ \sigma_1" /> は <InlineMath math="E, F, G" /> を共有する。Theorem 5.1-1 により、クリストッフェル記号も等しい。<InlineMath math="f \circ \gamma = \sigma_2(u^1(t), u^2(t))" /> で、パラメータ <InlineMath math="u^k(t)" /> は同じであるから、Theorem 6.1-1 の方程式が、そのまま成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、2 点を結ぶ最短の曲線が、測地線であることを示します。証明では、曲線の長さの第 1 変分を計算します。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-3 (最短曲線は測地線)">
                <p>曲面 <InlineMath math="S" /> 上の 2 点 <InlineMath math="p, q" /> を結ぶ曲線のうち、長さが最小のものが存在するとき、その曲線を弧長パラメータで表すと、測地線である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma: [a, b] \to S" /> を、弧長パラメータ付きの最短曲線とする。その部分曲線も、同じ端点を結ぶ曲線の中で最短であるから、1 つの局所座標に含まれる小区間 <InlineMath math="[a', b']" /> で、<InlineMath math="D\gamma'/dt = 0" /> を示せばよい。</p>
                <p className="mt-4"><InlineMath math="\xi^k(t)" /> を、<InlineMath math="(a', b')" /> に台をもつ滑らかな関数とし、変分 <InlineMath math="\gamma_s(t) = \sigma(u^1(t) + s\xi^1(t), u^2(t) + s\xi^2(t))" /> を考える。<InlineMath math="\gamma_0 = \gamma" /> で、端点は固定される。<InlineMath math="\eta = \partial_s\gamma_s|_{s=0} = \xi^k\sigma_k" /> は、接ベクトル場である。長さ <InlineMath math="L(s) = \displaystyle\int_{a'}^{b'}|\gamma_s'|\,dt" /> は、<InlineMath math="s = 0" /> で最小であるから、<InlineMath math="L'(0) = 0" /> である。<InlineMath math="|\gamma'| = 1" /> に注意して、</p>
                <BlockMath math="\begin{aligned} L'(0) &= \int_{a'}^{b'}\langle \gamma', \eta' \rangle\,dt = -\int_{a'}^{b'}\langle \gamma'', \eta \rangle\,dt \\ &= -\int_{a'}^{b'}\Bigl\langle \frac{D\gamma'}{dt}, \eta \Bigr\rangle dt \end{aligned}" />
                <p>を得る（部分積分で、端点の項は <InlineMath math="\eta = 0" /> により消え、最後は <InlineMath math="\eta" /> が接ベクトルであることによる）。<InlineMath math="\eta = f(t)\,D\gamma'/dt" />（<InlineMath math="f \ge 0" /> は、<InlineMath math="(a', b')" /> に台をもつ滑らかな関数）と選ぶと、<InlineMath math="\displaystyle\int f\,\Bigl|\frac{D\gamma'}{dt}\Bigr|^2dt = 0" /> となる。<InlineMath math="f" /> は任意であるから、<InlineMath math="D\gamma'/dt \equiv 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-5 (球面上の最短曲線)">
                <p>球面上の 2 点を結ぶ最短曲線は、Theorem 6.1-3 により、測地線、すなわち大円の弧である。たとえば、北極と赤道上の点を結ぶ最短曲線は、経線の 4 分の 1 で、長さは <InlineMath math="\pi r/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="測地線と最短曲線の関係">
                <p>Theorem 6.1-3 の逆は、一般には成り立ちません。測地線は、短い区間では、最短ですが、長くなると最短でなくなることがあります。たとえば、球面上の大円の弧は、長さが <InlineMath math="\pi r" /> を超えると、最短でなくなります（逆回りのほうが短い）。また、円柱上では、2 点を結ぶ測地線（螺旋）が、無数にあります（何周かして結ぶ）。逆に、最短曲線が存在するかどうかも、曲面に依存します。たとえば、原点を除いた平面では、原点をはさんだ 2 点を結ぶ最短曲線がありません。この問題は、§6.3 のホップ＝リノウの定理で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「測地線の定義と方程式」を学びました。大切な点を次に整理します。続く §6.2 では「測地線の例」に進みます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>測地線は <InlineMath math="D\gamma'/dt = 0" /> を満たす曲線で、等速である（Definition 6.1-1、Proposition 6.1-1）。</li>
                    <li>測地線の方程式 <InlineMath math="\ddot u^k + \Gamma^k_{ij}\dot u^i\dot u^j = 0" /> により、点と方向から、局所的に一意に定まる（Theorem 6.1-1、Theorem 6.1-2）。</li>
                    <li>等長写像は測地線を保ち、最短曲線は測地線である（Proposition 6.1-2、Theorem 6.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
