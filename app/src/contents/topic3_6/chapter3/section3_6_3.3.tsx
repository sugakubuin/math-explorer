import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1, Fig3_3_2 } from '../figures/Figures';

export default function MovingEndpointExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、横断性条件（Theorem 3.2-1）と自然境界条件（Theorem 3.1-1）を具体的な問題に使います。まず両端がそれぞれ曲線上を動く場合に横断性条件を拡張し、2 つの曲線の最短距離を求めます。次に、終点を固定しない最速降下線の問題を解きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線から曲線への最短距離</h2>

            <p className="leading-relaxed">
                左端点も曲線上を動く場合、左端では積分区間の下端が変わります。符号に注意して同じ計算を行うと、同じ形の条件が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (両端が動く場合)">
                <p><InlineMath math="\psi, \phi" /> を <InlineMath math="C^1" /> 級とし、左端点が <InlineMath math="y = \psi(x)" /> 上、右端点が <InlineMath math="y = \phi(x)" /> 上を動く問題で、<InlineMath math="u" /> が <InlineMath math="[a, b]" /> 上で Theorem 3.2-1 と同じ意味の極値を与えるとする（両端で <InlineMath math="u' \ne \psi'" />、<InlineMath math="u' \ne \phi'" />）。このとき <InlineMath math="u" /> は E-L 方程式と、両端での横断性条件</p>
                <BlockMath math="\begin{aligned} \big[F + (\psi' - u')F_{u'}\big]_{x = a} &= 0, \\ \big[F + (\phi' - u')F_{u'}\big]_{x = b} &= 0 \end{aligned}" />
                <p>を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>E-L 方程式と右端の条件は、左端の近くで 0 となる変分方向に Theorem 3.2-1 の証明を適用すれば得られる。左端については、右端の近くで 0 となる変分方向 <InlineMath math="\eta" /> をとり、左の交点 <InlineMath math="a(\varepsilon)" /> を陰関数定理で定める。Theorem 3.2-1 の Step 1 と同様に <InlineMath math="\eta(a) = (\psi' - u')a'(0)" /> である。<InlineMath math="\displaystyle \Phi(\varepsilon) = \int_{a(\varepsilon)}^b F(x, u_\varepsilon, u_\varepsilon')\,dx" /> の微分では下端の変化が負の符号で現れ、部分積分の境界項も <InlineMath math="-F_{u'}\eta|_{x = a}" /> になるので</p>
                <BlockMath math="\begin{aligned} \Phi'(0) &= -F\big|_a\,a'(0) - F_{u'}\big|_a\,\eta(a) \\ &= -a'(0)\big[F + (\psi' - u')F_{u'}\big]_{x = a} \end{aligned}" />
                <p>である。<InlineMath math="\eta(a) \ne 0" /> の変分方向では <InlineMath math="a'(0) \ne 0" /> なので、<InlineMath math="\Phi'(0) = 0" /> から左端の条件を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                弧長汎関数では、Example 3.2-2 と同様に両端の条件はどちらも直交条件になります。最短の線分は、両方の曲線と直交する「共通法線」です。
            </p>

            <ContentBox type="example" title="Example 3.3-1 (放物線と直線の最短距離)">
                <p>放物線 <InlineMath math="y = x^2" /> と直線 <InlineMath math="y = x - 1" /> を結ぶ最短の線分を求める。極値曲線は直線 <InlineMath math="u = mx + n" /> である。右端（直線上、<InlineMath math="\phi' = 1" />）の直交条件 <InlineMath math="1 + m = 0" /> から <InlineMath math="m = -1" /> である。左端 <InlineMath math="(x_0, x_0^2)" />（<InlineMath math="\psi' = 2x_0" />）の条件 <InlineMath math="1 + m \cdot 2x_0 = 0" /> から <InlineMath math="x_0 = 1/2" /> である。線分は <InlineMath math="(1/2, 1/4)" /> を通る傾き <InlineMath math="-1" /> の直線 <InlineMath math="y = -x + 3/4" /> 上にあり、<InlineMath math="y = x - 1" /> との交点は <InlineMath math="(7/8, -1/8)" /> である。長さは</p>
                <BlockMath math="\sqrt{\Big(\frac{3}{8}\Big)^2 + \Big(\frac{3}{8}\Big)^2} = \frac{3\sqrt{2}}{8} \approx 0.530" />
                <p>である。点と直線の距離の公式で確かめると、<InlineMath math="(1/2, 1/4)" /> と <InlineMath math="x - y - 1 = 0" /> の距離は <InlineMath math="|1/2 - 1/4 - 1|/\sqrt{2} = 3/(4\sqrt{2}) = 3\sqrt{2}/8" /> で一致する。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>放物線 <InlineMath math="y=x^2" /> と直線 <InlineMath math="y=x-1" /> の最短の線分。<InlineMath math="(1/2,1/4)" /> から <InlineMath math="(7/8,-1/8)" /> まで、長さは <InlineMath math="3\sqrt2/8" /> である。</>}>
                <Fig3_3_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、端点の一方が円周上を動く場合を調べます。</p>

            <ContentBox type="example" title="Example 3.3-2 (点から円への最短距離)">
                <p>原点から円 <InlineMath math="(x - 3)^2 + (y - 4)^2 = 1" /> への最短経路を求める。終点は円の下側の弧 <InlineMath math="\phi(x) = 4 - \sqrt{1 - (x - 3)^2}" /> 上にあるとする。極値曲線は原点を通る直線 <InlineMath math="u = mx" /> で、横断性条件から終点で円と直交する。円の法線は中心を通るので、線分は原点と中心 <InlineMath math="(3, 4)" /> を結ぶ直線上にあり、<InlineMath math="m = 4/3" /> である。終点は中心から原点の方向に半径 1 だけ戻った点 <InlineMath math="(3, 4) - \frac{1}{5}(3, 4) = (2.4, 3.2)" /> で、最短距離は <InlineMath math="5 - 1 = 4" /> である。実際、<InlineMath math="\phi'(2.4) = (2.4 - 3)/\sqrt{1 - 0.36} = -3/4" /> で、<InlineMath math="1 + m\phi' = 1 - 1 = 0" /> を満たす。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最速降下線の変形</h2>

            <p className="leading-relaxed">
                最速降下線（Example 2.2-1、Example 2.2-2）で、終点を一点に決めず、ある線に到達すればよいとします。<InlineMath math="y" /> 軸は下向きで、極値曲線は原点を通るサイクロイド <InlineMath math="x = r(\theta - \sin\theta)" />、<InlineMath math="y = r(1 - \cos\theta)" /> です。その傾きは <InlineMath math="y' = \sin\theta/(1 - \cos\theta) = \cot(\theta/2)" /> です。
            </p>

            <ContentBox type="example" title="Example 3.3-3 (鉛直線への最速降下線)">
                <p>原点から鉛直線 <InlineMath math="x = x_1" /> に最も早く到達する曲線を求める。右端自由の問題なので、自然境界条件（Theorem 3.1-1）は</p>
                <BlockMath math="F_{y'} = \frac{y'}{\sqrt{y}\sqrt{1 + y'^2}} = 0" />
                <p>で、終点で <InlineMath math="y' = 0" /> である。<InlineMath math="\cot(\theta/2) = 0" /> から <InlineMath math="\theta = \pi" />、すなわち終点はサイクロイドの最下点である。<InlineMath math="x_1 = r\pi" /> から <InlineMath math="r = x_1/\pi" /> で、所要時間は Example 2.2-2 から</p>
                <BlockMath math="T = \pi\sqrt{\frac{r}{g}} = \sqrt{\frac{\pi x_1}{g}}" />
                <p>である。<InlineMath math="x_1 = 1" /> m、<InlineMath math="g = 9.8\ \mathrm{m/s^2}" /> では <InlineMath math="T \approx 0.57" /> 秒である。</p>
            </ContentBox>

            <Figure label="Figure 3.3-2" caption={<>鉛直線 <InlineMath math="x=1" /> への最速降下線。サイクロイド（<InlineMath math="r=1/\pi" />）の最下点 <InlineMath math="(1,2/\pi)" /> で、鉛直線に水平に到達する。</>}>
                <Fig3_3_2 />
            </Figure>

            <p className="leading-relaxed">終点が斜めの直線上を動く場合も調べます。</p>

            <ContentBox type="example" title="Example 3.3-4 (斜めの直線への最速降下線)">
                <p>原点から直線 <InlineMath math="x + y = c" />（<InlineMath math="c > 0" />、<InlineMath math="\phi = c - x" />）に最も早く到達する曲線を求める。<InlineMath math="F = \sqrt{1 + y'^2}/\sqrt{y}" /> の横断性条件は、Example 3.2-2 と同じ計算で</p>
                <BlockMath math="F + (\phi' - y')F_{y'} = \frac{1 + y'\phi'}{\sqrt{y}\sqrt{1 + y'^2}} = 0" />
                <p>となり、ここでも終点で直線と直交する。<InlineMath math="\phi' = -1" /> から <InlineMath math="y' = 1" />、すなわち <InlineMath math="\cot(\theta/2) = 1" /> で <InlineMath math="\theta = \pi/2" /> である。終点 <InlineMath math="(r(\pi/2 - 1), r)" /> が直線上にあることから <InlineMath math="r\pi/2 = c" />、<InlineMath math="r = 2c/\pi" /> で、所要時間は</p>
                <BlockMath math="T = \frac{\pi}{2}\sqrt{\frac{r}{g}} = \sqrt{\frac{\pi c}{2g}}" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                終点の位置や到達時刻を自由にした最適化は、工学の最適制御問題でも基本的な設定です。
            </p>

            <ContentBox type="remark" title="最適制御への接続">
                <p>ロケットをできるだけ短い時間で目標の軌道に乗せる、といった最適制御問題では、終端の時刻や状態が自由であることがよくあります。ポントリャーギンの最大原理では、このとき随伴変数（Chapter 5 の一般化運動量に当たる量）の終端値に、ここで導いた横断性条件と同じ形の条件が課されます。変分法の端点条件は、最適制御理論にそのまま受け継がれています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「端点が動く問題の例」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「折れ角をもつ極値曲線」を扱います。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>両端が曲線上を動く場合、両端で同じ形の横断性条件が成り立つ。</li>
                    <li>2 つの曲線の最短距離は、両方に直交する線分（共通法線）で実現される。</li>
                    <li>鉛直線への最速降下線は、終点で水平になるサイクロイドの半周期分である。</li>
                    <li>斜めの直線への最速降下線は、終点でその直線と直交する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
