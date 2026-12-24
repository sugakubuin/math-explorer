import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigCircleShrink } from '../figures/Figures';

export default function StochasticGeometricFlows() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の方程式は、空間の関数（速度場）の発展でした。この節では、曲線や曲面、計量といった、幾何学的な対象そのものが、時間とともに発展する方程式を考えます。代表的な例が、曲面を平均曲率に比例した速さで動かす平均曲率流と、リーマン計量をリッチ曲率で変形するリッチフローです。</p>

            <p className="leading-relaxed">これらの方程式に、確率的な摂動を加えたものを、確率的幾何学的流れといいます。一般の理論は発展途上ですが、円のように対称性の高い場合は、問題が 1 次元の確率微分方程式に帰着し、厳密に調べられます。この節では、そのような例を扱います。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線短縮流</h2>

            <p className="leading-relaxed">平面曲線が、曲率に比例する速さで法線方向に動く現象を、曲線短縮流といいます。円は、相似を保ちながら縮み、有限時間で 1 点に潰れます。</p>

            <ContentBox type="definition" title="Definition 7.2-1 (曲線短縮流)">
                <p>平面の閉曲線 <InlineMath math="\gamma(t, \cdot)" /> が、法線方向に、曲率 <InlineMath math="\kappa" /> に等しい速さで動くとき、すなわち <InlineMath math="\partial_t\gamma = \kappa N" />（<InlineMath math="N" /> は曲線の内向きの単位法線ベクトル）を満たすとき、<b>曲線短縮流</b>（curve shortening flow）、または 1 次元の平均曲率流という。曲線が、座標 <InlineMath math="x" /> の関数のグラフ <InlineMath math="y = u(t, x)" /> で書けるとき、方程式は <InlineMath math="\partial_tu = \dfrac{\partial_x^2u}{1 + (\partial_xu)^2}" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (円の収縮)">
                <p>半径 <InlineMath math="r(t)" /> の円の曲率は <InlineMath math="\kappa = 1/r" /> なので、方程式は <InlineMath math="\dot{r} = -\dfrac{1}{r}" />、すなわち <InlineMath math="\dfrac{d}{dt}(r^2) = -2" /> である。解は <InlineMath math="r(t)^2 = r_0^2 - 2t" /> で、円は有限時間 <InlineMath math="T = r_0^2/2" /> で、1 点に縮んで消える。<InlineMath math="r_0 = 1" /> のとき <InlineMath math="T = 0.5" /> で、<InlineMath math="t = 0.25" /> での半径は <InlineMath math="\sqrt{0.5} \approx 0.7071" /> である。<InlineMath math="r_0 = 2" /> では <InlineMath math="T = 2" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-2 (グリム・リーパー)">
                <p><InlineMath math="u(t, x) = -t + \ln\cos x" />（<InlineMath math="|x| < \pi/2" />）とおく。<InlineMath math="\partial_tu = -1" />、<InlineMath math="\partial_xu = -\tan x" />、<InlineMath math="\partial_x^2u = -\sec^2x" /> で、<InlineMath math="1 + (\partial_xu)^2 = \sec^2x" /> なので、<InlineMath math="\dfrac{\partial_x^2u}{1 + (\partial_xu)^2} = -1" /> となり、曲線短縮流の方程式を満たす。この曲線は、形を変えず、下向きに一定の速さ <InlineMath math="1" /> で動く、進行波解である。</p>
            </ContentBox>

            <Figure label="Figure 7.2-1" caption={<>Example 7.2-1 の円の半径 <InlineMath math="r(t) = \sqrt{r_0^2 - 2t}" /> を、時間の関数として描いた図。<InlineMath math="r_0 = 1" />（消滅時刻 <InlineMath math="0.5" />）と <InlineMath math="r_0 = 2" />（消滅時刻 <InlineMath math="2" />）の 2 本を示した。<InlineMath math="t = 0.25" /> での半径 <InlineMath math="0.7071" /> を点で示した。</>}>
                <FigCircleShrink />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率的な摂動</h2>

            <p className="leading-relaxed">この流れにノイズを加えるとき、すべての点に同じノイズを加えるのが、最も簡単な設定です。このとき、円は円のまま動くので、半径だけの確率微分方程式に還元されます。</p>

            <ContentBox type="definition" title="Definition 7.2-2 (法線方向の一様な確率的摂動)">
                <p><InlineMath math="B" /> を 1 次元ブラウン運動、<InlineMath math="\sigma \ge 0" /> とする。曲線 <InlineMath math="\gamma" /> が、すべての点で、同じ強さのノイズを法線方向に受けて動く、次の方程式を、<b>確率的な曲線短縮流</b>という。</p>
                <BlockMath math="d\gamma = \kappa N\,dt + \sigma N\,dB(t)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-3 (円は円のまま動く)">
                <p>初期値が円（半径 <InlineMath math="r_0" />）のとき、各時刻で曲線は円のままで、半径 <InlineMath math="r(t)" /> だけが変わる。すべての点が、同じ法線方向（半径方向）に動くからである。半径は、<InlineMath math="dr = -\dfrac{1}{r}\,dt + \sigma\,dB" /> を満たす（<InlineMath math="-B" /> も標準ブラウン運動なので、ノイズの向きの符号は、分布に影響しない）。</p>
            </ContentBox>

            <p className="leading-relaxed">半径の 2 乗が満たす方程式を、求めます。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (半径の 2 乗の方程式)">
                <p><InlineMath math="s = r^2" /> は、<InlineMath math="r > 0" /> の間、次の方程式を満たす。</p>
                <BlockMath math="ds = (\sigma^2 - 2)\,dt + 2\sigma\sqrt{s}\,dB" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r > 0" /> の間は、伊藤の公式（確率過程論の Theorem 4.2-1）を <InlineMath math="f(r) = r^2" /> に適用する。<InlineMath math="ds = 2r\,dr + d\langle r\rangle = 2r\left(-\dfrac{1}{r}\,dt + \sigma\,dB\right) + \sigma^2\,dt = (-2 + \sigma^2)\,dt + 2\sigma r\,dB" /> である。<InlineMath math="r = \sqrt{s}" /> を代入して結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円が消える時刻は、確率的になります。その期待値を評価します。</p>

            <p className="leading-relaxed">半径の 2 乗は、拡散係数が <InlineMath math="\sqrt s" /> に比例する確率微分方程式に従います。ドリフトの符号を見ると、ノイズが弱ければ、円は有限時間で潰れることが分かります。消える時刻の期待値の上界を、停止時刻の議論で与えます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (消滅時刻の期待値の上界)">
                <p><InlineMath math="\sigma^2 < 2" /> とし、<InlineMath math="T = \inf\{t : r(t) = 0\}" /> を、円が消える時刻とする。このとき、次が成り立つ。</p>
                <BlockMath math="E[T] \le \frac{r_0^2}{2 - \sigma^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 7.2-1 から、<InlineMath math="M_t = s_t + (2 - \sigma^2)t" /> は、<InlineMath math="t \le T" /> で、局所マルチンゲールである（<InlineMath math="ds" /> の確率積分の項だけが残る）。停止時刻 <InlineMath math="\tau_n = \inf\{t : s_t \ge n\}" /> をとり、<InlineMath math="T \wedge t \wedge \tau_n" /> で止めると、有界停止時刻で、オプショナル・ストッピング定理が使え、<InlineMath math="E[s_{T \wedge t \wedge \tau_n}] + (2 - \sigma^2)E[T \wedge t \wedge \tau_n] = s_0 = r_0^2" /> が成り立つ。<InlineMath math="s \ge 0" /> なので、<InlineMath math="(2 - \sigma^2)E[T \wedge t \wedge \tau_n] \le r_0^2" /> である。<InlineMath math="n \to \infty" />、<InlineMath math="t \to \infty" /> で、単調収束定理により、<InlineMath math="E[T] \le \dfrac{r_0^2}{2 - \sigma^2}" /> が得られる。<InlineMath math="E[T] < \infty" /> なので、<InlineMath math="T < \infty" /> がほとんど確実に成り立ち、円はほとんど確実に有限時間で消える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.2-1 の主張が実際にどう働くかを、「消滅時刻の上界の数値」で確かめます。</p>

            <ContentBox type="example" title="Example 7.2-4 (消滅時刻の上界の数値)">
                <p><InlineMath math="r_0 = 1" /> とする。<InlineMath math="\sigma = 0" />（決定論）では、上界は <InlineMath math="\dfrac{1}{2} = 0.5" /> で、Example 7.2-1 の消滅時刻に等しい。<InlineMath math="\sigma = 0.5" /> では <InlineMath math="\dfrac{1}{2 - 0.25} \approx 0.5714" />、<InlineMath math="\sigma = 1" /> では <InlineMath math="\dfrac{1}{2 - 1} = 1" />、<InlineMath math="\sigma = 1.2" /> では <InlineMath math="\dfrac{1}{2 - 1.44} \approx 1.786" /> である。ノイズが強いほど、消滅時刻の上界は大きくなり、<InlineMath math="\sigma^2 \to 2" /> で発散する。</p>
                <p>参考に、<InlineMath math="\sigma = 0.5" /> について、時間刻み <InlineMath math="10^{-3}" /> のオイラー法で、<InlineMath math="2 \times 10^4" /> 本の経路の消滅時刻の平均を数値的に求めると、約 <InlineMath math="0.5708" /> で、上界 <InlineMath math="0.5714" /> とほぼ一致した（この数値計算は、等号が成り立つことの証明ではない）。</p>
            </ContentBox>

            <p className="leading-relaxed">例で確かめた点について、「確率的幾何学的流れの現状」の観点から補足します。</p>

            <ContentBox type="remark" title="確率的幾何学的流れの現状">
                <p>円のような対称性の高い解では、確率的な方程式が、1 次元の確率微分方程式に帰着し、上のように、厳密に調べられます。一般の曲線や曲面では、ノイズが点ごとに異なる（空間的に相関をもつ）とき、方程式は、確率的偏微分方程式になり、第 4 章の枠組みが使えます。ただし、平均曲率流の非線形性は、グラフ表示で <InlineMath math="\partial_x^2u/(1 + (\partial_xu)^2)" /> という、準線形の形で、リプシッツ条件（Definition 4.2-1）を満たさないため、固有の解析が必要です。</p>
                <p>リッチフローの確率的な変種（計量に確率的な摂動を加えたもの）の理論は、さらに、発展途上の段階にあります。この章では、一般論ではなく、解が閉じた形で書ける例を通して、確率的な摂動が、解の挙動（消滅時刻）にどう影響するかを見ました。次の節では、粒子の系の極限として現れる、確率的偏微分方程式を扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">「確率的幾何学的流れの現状」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲線短縮流 <InlineMath math="\partial_t\gamma = \kappa N" /> で、円は <InlineMath math="r(t)^2 = r_0^2 - 2t" /> に従い、有限時間 <InlineMath math="r_0^2/2" /> で消える。グラフ表示では <InlineMath math="\partial_tu = \partial_x^2u/(1 + (\partial_xu)^2)" /> で、<InlineMath math="-t + \ln\cos x" /> が進行波解である。</li>
                    <li>法線方向の一様なノイズ <InlineMath math="\sigma\,dB" /> のもとで、円は円のままで、<InlineMath math="s = r^2" /> は <InlineMath math="ds = (\sigma^2 - 2)dt + 2\sigma\sqrt{s}\,dB" /> を満たす。</li>
                    <li><InlineMath math="\sigma^2 < 2" /> のとき、消滅時刻は <InlineMath math="E[T] \le r_0^2/(2 - \sigma^2)" /> を満たし、ほとんど確実に有限である。<InlineMath math="r_0 = 1" />、<InlineMath math="\sigma = 0.5, 1, 1.2" /> で、上界は <InlineMath math="0.5714,\ 1,\ 1.786" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
