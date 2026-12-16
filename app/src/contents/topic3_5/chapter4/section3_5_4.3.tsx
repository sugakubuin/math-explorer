import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1, Fig4_3_2 } from '../figures/Figures';

export default function QuasilinearPDEAndShockWaves() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                交通流や気体の流れでは、波の進む速さがその場所の量 <InlineMath math="u" /> 自身に依存します。このような準線形の方程式では、速い部分が遅い部分に追いつき、なめらかな初期値からでも有限時間で解が不連続になることがあります。この節では、その仕組みと、不連続な解（衝撃波）を扱うための弱解の考え方を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">渋滞では、車の密度が高いほど流れが遅くなり、後ろから来た車が次々に追いつきます。波の速さが量そのものに依存すると、このような現象が数学の上でも起こります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">準線形方程式と特性曲線の交差</h2>

            <p className="leading-relaxed">
                保存則 <InlineMath math="u_t + F(u)_x = 0" /> を考えます。<InlineMath math="F" /> は <InlineMath math="C^1" /> 級の流束関数です。なめらかな解では <InlineMath math="u_t + F'(u)u_x = 0" /> と書けます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (保存則と特性曲線)">
                <p>保存則 <InlineMath math="u_t + F(u)_x = 0" /> の <InlineMath math="C^1" /> 解 <InlineMath math="u" /> に対して、<InlineMath math="dx/dt = F'(u(x, t))" /> の解曲線を<b>特性曲線</b>という。特性曲線に沿って <InlineMath math="\frac{d}{dt}u(X(t), t) = u_t + F'(u)u_x = 0" /> なので <InlineMath math="u" /> は一定であり、したがって特性曲線は速さ <InlineMath math="F'(u)" /> の直線である。<InlineMath math="F(u) = u^2/2" /> の場合 <InlineMath math="u_t + uu_x = 0" /> を<b>バーガーズ方程式</b>（非粘性）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (特性曲線の集中)">
                <p>バーガーズ方程式で <InlineMath math="u(x, 0) = \phi(x) = -x" /> とする。<InlineMath math="x_0" /> から出る特性曲線は速さ <InlineMath math="\phi(x_0) = -x_0" /> の直線 <InlineMath math="x = x_0(1 - t)" /> で、その上で <InlineMath math="u = -x_0" /> である。<InlineMath math="x_0 = x/(1 - t)" /> を代入すると</p>
                <BlockMath math="u(x, t) = \frac{x}{t - 1} \qquad (t < 1)" />
                <p>を得る。すべての特性曲線は <InlineMath math="t = 1" /> で原点に集まり、<InlineMath math="t \to 1" /> で <InlineMath math="u_x = 1/(t - 1) \to -\infty" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>特性曲線の集中。<InlineMath math="u(x,0)=-x" /> では、<InlineMath math="x=x_0(1-t)" /> がすべて <InlineMath math="t=1" /> で原点に集まる。</>}>
                <Fig4_3_1 />
            </Figure>

            <p className="leading-relaxed">
                一般に、初期値に減少する部分があれば特性曲線は交差し、その時刻が古典解の寿命になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (破綻時刻)">
                <p><InlineMath math="\phi" /> を <InlineMath math="C^1" /> 級で <InlineMath math="\phi'" /> が有界、<InlineMath math="\phi'" /> の最小値 <InlineMath math="m" /> が負であるとする。<InlineMath math="T^* = -1/m" /> とおくと、バーガーズ方程式の初期値問題 <InlineMath math="u(x, 0) = \phi(x)" /> は <InlineMath math="0 \le t < T^*" /> で <InlineMath math="C^1" /> 解を持ち、<InlineMath math="t \to T^*" /> で <InlineMath math="\displaystyle \sup_x|u_x(x, t)| \to \infty" /> となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \le t < T^*" /> を固定し、<InlineMath math="X(x_0) = x_0 + \phi(x_0)t" /> とおく。<InlineMath math="X'(x_0) = 1 + \phi'(x_0)t \ge 1 + mt = 1 - t/T^* > 0" /> なので、<InlineMath math="X" /> は狭義増加で、<InlineMath math="X(x_0) - X(y_0) \ge (1 - t/T^*)(x_0 - y_0)" /> から <InlineMath math="\mathbb{R}" /> 全体への全単射である。逆関数定理から <InlineMath math="x_0 = x_0(x, t)" /> は <InlineMath math="C^1" /> 級であり、<InlineMath math="u(x, t) = \phi(x_0(x, t))" /> と定めると、<InlineMath math="x_0 = x - ut" /> から <InlineMath math="u = \phi(x - ut)" /> である。これを <InlineMath math="x, t" /> で微分すると</p>
                <BlockMath math="u_x = \phi'(x_0)(1 - tu_x), \qquad u_t = \phi'(x_0)(-u - tu_t)" />
                <p>なので</p>
                <BlockMath math="\begin{aligned} u_x &= \frac{\phi'(x_0)}{1 + \phi'(x_0)t}, \\ u_t &= -\frac{u\,\phi'(x_0)}{1 + \phi'(x_0)t} \end{aligned}" />
                <p>であり、<InlineMath math="u_t + uu_x = 0" /> を満たす。<InlineMath math="\phi'(x_0) = m" /> となる点から出た特性曲線上では <InlineMath math="u_x = m/(1 + mt) = m/(1 - t/T^*)" /> であり、<InlineMath math="t \to T^*" /> で <InlineMath math="-\infty" /> に発散する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                なめらかで有界な初期値でも、破綻は起こります。
            </p>

            <ContentBox type="example" title="Example 4.3-2 (なめらかな初期値の破綻時刻)">
                <p><InlineMath math="\phi(x) = 1/(1 + x^2)" /> では <InlineMath math="\phi'(x) = -2x/(1 + x^2)^2" /> である。<InlineMath math="\phi''(x) = (6x^2 - 2)/(1 + x^2)^3" /> なので、<InlineMath math="\phi'" /> は <InlineMath math="x = 1/\sqrt{3}" /> で最小値</p>
                <BlockMath math="m = -\frac{2/\sqrt{3}}{(4/3)^2} = -\frac{3\sqrt{3}}{8}" />
                <p>をとる。よって破綻時刻は <InlineMath math="T^* = 8/(3\sqrt{3}) = 8\sqrt{3}/9 \approx 1.540" /> である。山の前面（<InlineMath math="x > 0" /> 側）が切り立って、そこで最初に勾配が無限大になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解が不連続になると、偏微分はもはや意味をもちません。そこで、方程式の意味を広げて、不連続な関数も解と呼べるようにします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">衝撃波とランキン＝ユゴニオ条件</h2>

            <p className="leading-relaxed">
                破綻時刻より後も物理的な状態は続くので、不連続な関数も解として認める必要があります。そのために、方程式に滑らかな関数を掛けて積分し、微分をその関数に移します。以下、テスト関数とは、<InlineMath math="\mathbb{R} \times [0, \infty)" /> 上の <InlineMath math="C^1" /> 級で、有界集合の外では 0 になる関数 <InlineMath math="\varphi" /> のことです。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 (弱解)">
                <p>局所有界な可測関数 <InlineMath math="u" /> が、任意のテスト関数 <InlineMath math="\varphi" /> に対して</p>
                <BlockMath math="\begin{aligned} &\int_0^\infty\!\!\int_{\mathbb{R}}\big(u\varphi_t + F(u)\varphi_x\big)\,dx\,dt \\ &+ \int_{\mathbb{R}}u_0(x)\varphi(x, 0)\,dx = 0 \end{aligned}" />
                <p>を満たすとき、<InlineMath math="u" /> を保存則 <InlineMath math="u_t + F(u)_x = 0" />、<InlineMath math="u(x, 0) = u_0(x)" /> の<b>弱解</b>という。弱解が不連続になる曲線を<b>衝撃波</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (古典解は弱解)">
                <p><InlineMath math="u" /> を <InlineMath math="C^1" /> 級の古典解とする。<InlineMath math="(u_t + F(u)_x)\varphi = 0" /> を積分し、<InlineMath math="t" /> について部分積分すると境界 <InlineMath math="t = 0" /> から <InlineMath math="-\int u_0\varphi(x, 0)\,dx" /> が出る。<InlineMath math="x" /> についての部分積分では、<InlineMath math="\varphi" /> が遠方で 0 なので境界項は出ない。よって</p>
                <BlockMath math="-\iint(u\varphi_t + F(u)\varphi_x) - \int u_0\varphi(x, 0) = 0" />
                <p>となり、<InlineMath math="u" /> は弱解である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                区分的になめらかな弱解では、不連続線の速さが両側の値で決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ランキン＝ユゴニオ条件)">
                <p><InlineMath math="C^1" /> 曲線 <InlineMath math="x = \xi(t)" /> の左右で、<InlineMath math="u" /> はそれぞれ <InlineMath math="C^1" /> 級の古典解で、曲線まで連続に延び、曲線上での左右の極限を <InlineMath math="u_L, u_R" /> とする。<InlineMath math="u" /> が弱解であるための必要十分条件は、曲線上の各点で</p>
                <BlockMath math="s\,(u_L - u_R) = F(u_L) - F(u_R), \qquad s = \xi'(t)" />
                <p>が成り立つことである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>台が <InlineMath math="t > 0" /> にあるテスト関数 <InlineMath math="\varphi" /> をとり、積分を左の領域 <InlineMath math="\Omega_L = \{x < \xi(t)\}" /> と右の領域 <InlineMath math="\Omega_R" /> に分ける。<InlineMath math="\Omega_L" /> では <InlineMath math="u" /> は古典解なので、ベクトル場 <InlineMath math="(F(u)\varphi, u\varphi)" />（<InlineMath math="(x, t)" /> 成分）に発散定理を使うと</p>
                <BlockMath math="\iint_{\Omega_L}(u\varphi_t + F(u)\varphi_x) = \int_{\Gamma}(F(u_L)n_x + u_Ln_t)\varphi\,dS" />
                <p>となる。ここで <InlineMath math="\Gamma" /> は曲線、<InlineMath math="(n_x, n_t) = (1, -s)/\sqrt{1 + s^2}" /> は <InlineMath math="\Omega_L" /> の外向き法線である。<InlineMath math="\Omega_R" /> では外向き法線の符号が逆になる。足し合わせると、弱解の等式の左辺は</p>
                <BlockMath math="\int_\Gamma\frac{(F(u_L) - F(u_R)) - s(u_L - u_R)}{\sqrt{1 + s^2}}\,\varphi\,dS" />
                <p>に等しい。これがすべての <InlineMath math="\varphi" /> で 0 になることは、被積分関数の分子が <InlineMath math="\Gamma" /> 上で 0 であることと同値である（分子は連続なので、0 でない点があればその近くに台を持つ <InlineMath math="\varphi \ge 0" /> で積分が 0 でなくなる）。<InlineMath math="t = 0" /> に台が触れる <InlineMath math="\varphi" /> については、両側の領域の <InlineMath math="t = 0" /> の境界から初期値の項が打ち消し合うことを Example 4.3-3 と同様に確かめればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                バーガーズ方程式では <InlineMath math="F(u) = u^2/2" /> なので、衝撃波の速さは <InlineMath math="s = (u_L + u_R)/2" />、すなわち両側の値の平均です。
            </p>

            <ContentBox type="example" title="Example 4.3-4 (衝撃波の速さ)">
                <p>初期値 <InlineMath math="u_0 = 1" />（<InlineMath math="x < 0" />）、<InlineMath math="u_0 = 0" />（<InlineMath math="x > 0" />）では、左側の特性曲線は速さ 1、右側は速さ 0 で、すぐに交差する。Theorem 4.3-1 から、不連続線の速さは</p>
                <BlockMath math="s = \frac{1/2 - 0}{1 - 0} = \frac{1}{2}" />
                <p>であり、<InlineMath math="u = 1" />（<InlineMath math="x < t/2" />）、<InlineMath math="u = 0" />（<InlineMath math="x > t/2" />）が弱解である。</p>
            </ContentBox>

            <Figure label="Figure 4.3-2" caption={<>衝撃波。<InlineMath math="x<0" /> で <InlineMath math="u=1" />、<InlineMath math="x>0" /> で <InlineMath math="u=0" /> の初期値では、特性曲線が <InlineMath math="x=t/2" /> で止まり、不連続線の速さは <InlineMath math="s=1/2" /> である。</>}>
                <Fig4_3_2 />
            </Figure>

            <p className="leading-relaxed">ただし、弱解は一意とは限りません。</p>

            <ContentBox type="example" title="Example 4.3-5 (弱解の非一意性)">
                <p>初期値を逆にして <InlineMath math="u_0 = 0" />（<InlineMath math="x < 0" />）、<InlineMath math="u_0 = 1" />（<InlineMath math="x > 0" />）とする。速さ <InlineMath math="1/2" /> の不連続解 <InlineMath math="u = 0" />（<InlineMath math="x < t/2" />）、<InlineMath math="u = 1" />（<InlineMath math="x > t/2" />）はランキン＝ユゴニオ条件を満たすので弱解である。一方</p>
                <BlockMath math="u = \begin{cases} 0 & (x < 0) \\ x/t & (0 < x < t) \\ 1 & (x > t) \end{cases}" />
                <p>は連続で区分的に <InlineMath math="C^1" /> であり、各部分で <InlineMath math="u_t + uu_x = 0" />（中央では <InlineMath math="-x/t^2 + (x/t)(1/t) = 0" />）を満たすので、これも弱解である。これを希薄波（膨張波）という。同じ初期値に 2 つの弱解がある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                弱解の一意性を回復するには、物理的に意味のある解を選ぶ追加の条件が必要です。
            </p>

            <ContentBox type="remark" title="エントロピー条件">
                <p>物理的な衝撃波では、両側の特性曲線が不連続線に流れ込み、情報が不連続線で失われます。これを式にしたラックスのエントロピー条件 <InlineMath math="F'(u_L) > s > F'(u_R)" /> を課すと、Example 4.3-4 の衝撃波（<InlineMath math="1 > 1/2 > 0" />）は許され、Example 4.3-5 の不連続解（<InlineMath math="0 > 1/2" /> が成り立たない）は除外されて、希薄波が選ばれます。粘性項を加えた <InlineMath math="u_t + uu_x = \varepsilon u_{xx}" /> の解の <InlineMath math="\varepsilon \to 0" /> の極限も、同じ解を選びます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「1階準線形PDEと衝撃波」を学びました。大切な点を次に整理します。続く §4.4 では「2階線形PDEの分類」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>保存則 <InlineMath math="u_t + F(u)_x = 0" /> の特性曲線は速さ <InlineMath math="F'(u)" /> の直線で、その上で <InlineMath math="u" /> は一定である。</li>
                    <li>バーガーズ方程式の古典解は、<InlineMath math="\min\phi' < 0" /> なら時刻 <InlineMath math="-1/\min\phi'" /> で勾配が発散して破綻する。</li>
                    <li>不連続な解は弱解として定式化され、衝撃波の速さはランキン＝ユゴニオ条件 <InlineMath math="s[u] = [F(u)]" /> で決まる。</li>
                    <li>弱解は一意とは限らず、エントロピー条件で物理的な解を選ぶ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
