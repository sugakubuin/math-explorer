import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HeatEquationDerivation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この章では、放物型方程式の代表である熱方程式を扱います。波動方程式が形を保って進む波を記述したのに対し、熱方程式は温度の偏りがならされていく様子を記述します。まず熱方程式を導き、その解が時間の向きを区別する（不可逆である）ことを確かめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">熱いコーヒーは冷め、室内の温度のむらは次第になくなります。こうした現象は、熱の量が保存されることと、熱の流れ方の法則という2つの事実から導けます。まず、棒という1次元の場合で考え、方程式を組み立てます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">熱方程式の物理的導出</h2>

            <p className="leading-relaxed">
                断面積が一定で側面が断熱された細い棒を考え、位置 <InlineMath math="x" />、時刻 <InlineMath math="t" /> での温度を <InlineMath math="u(x, t)" /> とします。棒の密度を <InlineMath math="\rho" />、比熱を <InlineMath math="c_p" />、熱伝導率を <InlineMath math="k" /> とします。熱は温度の高い方から低い方へ流れ、その流れの強さ（熱流束）は温度勾配に比例するというのがフーリエの法則 <InlineMath math="q = -ku_x" /> です。
            </p>

            <ContentBox type="example" title="Example 7.1-1 (棒の熱収支)">
                <p>断面積を 1 とし、区間 <InlineMath math="[x, x + \Delta x]" /> の熱量 <InlineMath math="\displaystyle \int_x^{x+\Delta x}\rho c_pu\,dy" /> の変化を考える。熱量の増加率は、左端から流れ込む熱流束と右端から流れ出る熱流束の差に等しいので</p>
                <BlockMath math="\frac{d}{dt}\int_x^{x+\Delta x}\rho c_pu\,dy = q(x, t) - q(x + \Delta x, t)" />
                <p>である。<InlineMath math="\Delta x" /> で割って <InlineMath math="\Delta x \to 0" /> とすると <InlineMath math="\rho c_pu_t = -q_x" /> となり、フーリエの法則 <InlineMath math="q = -ku_x" /> を代入すると</p>
                <BlockMath math="u_t = \kappa u_{xx}, \qquad \kappa = \frac{k}{\rho c_p}" />
                <p>を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                空間の次元を一般にして、方程式を定義として述べます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (熱方程式)">
                <p>定数 <InlineMath math="\kappa > 0" /> に対する方程式</p>
                <BlockMath math="u_t = \kappa\Delta u, \qquad \Delta u = \sum_{i=1}^n\frac{\partial^2u}{\partial x_i^2}" />
                <p>を<b>熱方程式</b>または<b>拡散方程式</b>といい、<InlineMath math="\kappa" /> を<b>熱拡散率</b>（拡散係数）という。<InlineMath math="n = 1" /> のときは <InlineMath math="u_t = \kappa u_{xx}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (減衰するモードと時間尺度)">
                <p><InlineMath math="u = e^{-\kappa k^2t}\sin kx" /> とおくと <InlineMath math="u_t = -\kappa k^2u" />、<InlineMath math="\kappa u_{xx} = -\kappa k^2u" /> なので解である。波数 <InlineMath math="k" /> の温度の凹凸は、時間 <InlineMath math="1/(\kappa k^2)" /> 程度で減衰する。</p>
                <p>長さ <InlineMath math="L" /> の棒では <InlineMath math="k \approx 1/L" /> の凹凸が最も遅く、時間尺度は <InlineMath math="L^2/\kappa" /> である。銅（<InlineMath math="\kappa \approx 1.1 \times 10^{-4}" /> m<sup>2</sup>/s）の長さ 0.1 m の棒では</p>
                <BlockMath math="\frac{L^2}{\kappa} = \frac{0.01}{1.1 \times 10^{-4}} \approx 91\ \text{s}" />
                <p>である。長さが 2 倍になると、時間尺度は 4 倍になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                時間尺度が長さの 2 乗に比例することは、拡散現象の共通の特徴です。
            </p>

            <ContentBox type="remark" title="拡散方程式の広がり">
                <p>同じ方程式は、インクが水に広がる物質の拡散（フィックの法則）や、ブラウン運動する粒子の位置の確率密度にも現れます。金融工学のブラック＝ショールズ方程式も、変数変換で熱方程式に帰着します。熱方程式の性質は、これらすべての現象に共通する性質です。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">方程式が得られ、波長の短い模様ほど速く消えることがわかりました。次に、解全体に共通する性質を調べます。注目するのは、時間の向きによる違いです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">不可逆性</h2>

            <p className="leading-relaxed">
                波動方程式ではエネルギーが保存されました（Proposition 6.3-1）。熱方程式では、温度の 2 乗の積分が単調に減少します。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (エネルギーの減少)">
                <p><InlineMath math="u" /> を <InlineMath math="[0, L] \times [0, T]" /> で <InlineMath math="u, u_x, u_{xx}, u_t" /> が連続な <InlineMath math="u_t = \kappa u_{xx}" /> の解とし、<InlineMath math="u(0, t) = u(L, t) = 0" /> とする。このとき</p>
                <BlockMath math="\frac{d}{dt}\int_0^Lu^2\,dx = -2\kappa\int_0^Lu_x^2\,dx \le 0" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積分記号下で微分し、方程式を代入して部分積分すると</p>
                <BlockMath math="\begin{aligned} \frac{d}{dt}\int_0^Lu^2\,dx &= 2\kappa\int_0^Luu_{xx}\,dx \\ &= 2\kappa\Big[uu_x\Big]_0^L - 2\kappa\int_0^Lu_x^2\,dx \end{aligned}" />
                <p>である。境界条件から境界項は 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">次は時間の向きについて考えます。</p>

            <p className="leading-relaxed">
                波動方程式とは異なり、熱方程式は時間反転で別の方程式に移ります。
            </p>

            <ContentBox type="example" title="Example 7.1-3 (後退熱方程式)">
                <p><InlineMath math="u" /> が熱方程式の解のとき、<InlineMath math="v(x, t) = u(x, -t)" /> は <InlineMath math="v_t = -u_t(x, -t) = -\kappa v_{xx}" /> を満たす。これを<b>後退熱方程式</b>という。<InlineMath math="v_n = e^{\kappa n^2t}\sin(nx)/n" /> は後退熱方程式の解で、初期値の最大値は <InlineMath math="1/n" /> と小さいが、時刻 <InlineMath math="t = 1" /> で</p>
                <BlockMath math="\max_x|v_n(x, 1)| = \frac{e^{\kappa n^2}}{n}" />
                <p>となる。<InlineMath math="\kappa = 1" />、<InlineMath math="n = 5" /> でも <InlineMath math="e^{25}/5 \approx 1.4 \times 10^{10}" /> である。初期値のわずかな凹凸が爆発的に増大する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例は、熱方程式を過去に向かって解くことの難しさを示しています。
            </p>

            <ContentBox type="remark" title="不可逆性と逆問題">
                <p>熱方程式は高い周波数の成分を急速に消します。逆に、現在の温度分布から過去の温度分布を復元しようとすると、観測の小さな誤差のうち高い周波数の成分が増幅されます。この問題は解が初期値に連続に依存せず、不適切な問題の典型例です（§9.4）。熱方程式が時間の向きを区別することは、熱力学の第二法則の数学的な表れといえます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「熱方程式の導出と基本的性質」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「基本解（熱核）」を扱います。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>熱収支とフーリエの法則から熱方程式 <InlineMath math="u_t = \kappa u_{xx}" />（<InlineMath math="\kappa = k/(\rho c_p)" />）が導かれる。</li>
                    <li>波数 <InlineMath math="k" /> の成分は <InlineMath math="e^{-\kappa k^2t}" /> で減衰し、長さ <InlineMath math="L" /> の系の時間尺度は <InlineMath math="L^2/\kappa" /> である。</li>
                    <li>両端 0 の解では <InlineMath math="\int u^2\,dx" /> が単調に減少する。</li>
                    <li>時間反転した後退熱方程式では小さなデータが急速に増大し、熱方程式は不可逆である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
