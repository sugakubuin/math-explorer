import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP63 } from '../figures/Figures';

export default function ConservationLawsShocks() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">3-5 微分方程式II の §4.3 で、スカラーの保存則 <InlineMath math="u_t + f(u)_x = 0" /> の解が、有限時間で特性曲線の衝突により破綻し、そのあとは、弱解（衝撃波）を考えること、弱解が一意でないことを学びました。この節では、その続きとして、弱解の中から物理的に意味のあるものを選ぶ基準（エントロピー条件）を定式化し、リーマン問題を完全に解きます。</p>

            <p className="leading-relaxed">以下、<InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> を、なめらかな凸関数（<InlineMath math="f'' > 0" />）とし、初期値問題 <InlineMath math="u_t + f(u)_x = 0" />（<InlineMath math="x \in \mathbb{R}" />、<InlineMath math="t > 0" />）、<InlineMath math="u(x, 0) = u_0(x)" /> を考えます。具体例では、<InlineMath math="f(u) = u^2/2" /> の、バーガース方程式 <InlineMath math="u_t + uu_x = 0" /> を使います。ランキン＝ユゴニオ条件は、不連続な弱解 <InlineMath math="u = u_l" />（左）、<InlineMath math="u = u_r" />（右）が、速さ <InlineMath math="s" /> の曲線で分かれているとき、<InlineMath math="s = \dfrac{f(u_r) - f(u_l)}{u_r - u_l}" /> が成り立つ、という条件です（3-5 微分方程式II の Theorem 4.3-1）。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エントロピー条件</h2>

            <p className="leading-relaxed">弱解を選ぶ基準は、保存される量以外の量（エントロピー）が、衝撃波で減ることです。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (エントロピーとエントロピー流束)">
                <p><InlineMath math="\eta: \mathbb{R} \to \mathbb{R}" /> が凸関数で、<InlineMath math="q: \mathbb{R} \to \mathbb{R}" /> が <InlineMath math="q'(u) = \eta'(u)f'(u)" /> を満たすとき、<InlineMath math="(\eta, q)" /> を、<b>エントロピーとエントロピー流束の対</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (バーガース方程式の対)">
                <p><InlineMath math="f(u) = u^2/2" /> のとき、<InlineMath math="\eta(u) = \dfrac{u^2}{2}" />、<InlineMath math="q(u) = \dfrac{u^3}{3}" /> は、<InlineMath math="q' = u^2 = \eta'f'" /> なので、エントロピーの対である。また、<InlineMath math="\eta_k(u) = |u - k|" />（<InlineMath math="k" /> は定数）は、凸だが、<InlineMath math="u = k" /> でなめらかでない。これと、<InlineMath math="q_k(u) = \operatorname{sgn}(u - k)(f(u) - f(k))" /> の組を、クルシュコフの対という（なめらかなエントロピーの対の極限として得られる）。</p>
            </ContentBox>

            <p className="leading-relaxed">クルシュコフの対を使って、エントロピー条件を、弱形式で述べます。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (クルシュコフのエントロピー解)">
                <p><InlineMath math="u_0 \in L^\infty" /> とする。実数 <InlineMath math="k" /> に対し、<InlineMath math="S_k(u) = \operatorname{sgn}(u - k)(f(u) - f(k))" /> とおく。<InlineMath math="u \in L^\infty(\mathbb{R} \times (0, \infty))" /> が、次を満たすとき、初期値問題の<b>エントロピー解</b>という。すべての実数 <InlineMath math="k" /> と、すべての非負の <InlineMath math="\phi \in C_c^\infty(\mathbb{R} \times [0, \infty))" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}&\iint\bigl(|u - k|\phi_t + S_k(u)\phi_x\bigr)dx\,dt \\ &\quad + \int|u_0 - k|\phi(x, 0)\,dx \ge 0\end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-2 (定数解)">
                <p><InlineMath math="u_0 \equiv c" />（定数）のとき、<InlineMath math="u \equiv c" /> は、エントロピー解である。実際、<InlineMath math="|c - k|" /> と <InlineMath math="\operatorname{sgn}(c - k)(f(c) - f(k))" /> は、<InlineMath math="x" />、<InlineMath math="t" /> によらない定数なので、<InlineMath math="\phi_t" /> の積分は <InlineMath math="-\displaystyle \int\phi(x, 0)dx" /> に、<InlineMath math="\phi_x" /> の積分は <InlineMath math="0" /> になり、不等式の左辺は <InlineMath math="|c - k|\bigl(-\int\phi(x, 0)dx + \int\phi(x, 0)dx\bigr) = 0 \ge 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">不連続な弱解がエントロピー解になる条件を、バーガース方程式で調べます。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (衝撃波が許される条件)">
                <p><InlineMath math="f(u) = u^2/2" /> とし、<InlineMath math="u = u_l" />（<InlineMath math="x < st" />）、<InlineMath math="u = u_r" />（<InlineMath math="x > st" />）が、ランキン＝ユゴニオ条件 <InlineMath math="s = \dfrac{u_l + u_r}{2}" /> を満たす弱解とする。エントロピー <InlineMath math="\eta = u^2/2" /> について、次が成り立つ。</p>
                <BlockMath math="s\,(\eta(u_r) - \eta(u_l)) - (q(u_r) - q(u_l)) = \frac{(u_l - u_r)^3}{12}" />
                <p>この量が <InlineMath math="0" /> 以上であること（エントロピー不等式 <InlineMath math="\eta_t + q_x \le 0" /> の、衝撃波での形）は、<InlineMath math="u_l \ge u_r" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s = \dfrac{u_l + u_r}{2}" /> から、左辺は、<InlineMath math="\dfrac{u_l + u_r}{2}\cdot\dfrac{u_r^2 - u_l^2}{2} - \dfrac{u_r^3 - u_l^3}{3} = (u_r - u_l)\Bigl[\dfrac{(u_l + u_r)^2}{4} - \dfrac{u_l^2 + u_lu_r + u_r^2}{3}\Bigr]" /> である。括弧の中は、<InlineMath math="\dfrac{3(u_l + u_r)^2 - 4(u_l^2 + u_lu_r + u_r^2)}{12} = -\dfrac{(u_l - u_r)^2}{12}" /> なので、全体は <InlineMath math="-\dfrac{(u_r - u_l)(u_l - u_r)^2}{12} = \dfrac{(u_l - u_r)^3}{12}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">符号の条件を、具体的な数値で確かめます。</p>

            <ContentBox type="example" title="Example 6.3-3 (許される衝撃波と許されない衝撃波)">
                <p><InlineMath math="u_l = 2" />、<InlineMath math="u_r = 0" /> では、<InlineMath math="s = 1" /> で、<InlineMath math="\dfrac{(2 - 0)^3}{12} = \dfrac{2}{3} > 0" /> なので、この衝撃波は許される。粒子（特性曲線）が、左右から衝撃波に流れ込む形（<InlineMath math="f'(u_l) = 2 > s = 1 > f'(u_r) = 0" />）である。<InlineMath math="u_l = 0" />、<InlineMath math="u_r = 2" /> では、<InlineMath math="s = 1" /> で、量は <InlineMath math="\dfrac{(0 - 2)^3}{12} = -\dfrac{2}{3} < 0" /> なので、許されない。この場合、特性曲線は、衝撃波から湧き出す形（<InlineMath math="0 < 1 < 2" />）で、3-5 微分方程式II の Example 4.3-5 の、物理的でない弱解にあたる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン問題</h2>

            <p className="leading-relaxed">初期値が、<InlineMath math="x = 0" /> で 1 回だけ跳ぶ、最も単純な不連続な初期値を、完全に解きます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (バーガース方程式のリーマン問題)">
                <p><InlineMath math="f(u) = u^2/2" />、<InlineMath math="u_0(x) = u_l" />（<InlineMath math="x < 0" />）、<InlineMath math="u_0(x) = u_r" />（<InlineMath math="x > 0" />）とする。このとき、エントロピー解は、次の形で与えられる。</p>
                <p>(1) <InlineMath math="u_l > u_r" /> のとき（衝撃波）：<InlineMath math="s = \dfrac{u_l + u_r}{2}" /> として、<InlineMath math="u = u_l" />（<InlineMath math="x < st" />）、<InlineMath math="u = u_r" />（<InlineMath math="x > st" />）である。</p>
                <p>(2) <InlineMath math="u_l < u_r" /> のとき（希薄波）：次の式で定まる。</p>
                <BlockMath math="u(x, t) = \begin{cases}u_l & (x < u_lt) \\ x/t & (u_lt \le x \le u_rt) \\ u_r & (x > u_rt)\end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ランキン＝ユゴニオ条件を満たすので、<InlineMath math="u" /> は弱解である。Proposition 6.3-1 により、エントロピー不等式が成り立つ。クルシュコフの対についても、同様に確かめられる（詳細は省く）。</p>
                <p>(2) <InlineMath math="u_lt < x < u_rt" /> では、<InlineMath math="u = x/t" /> で、<InlineMath math="u_t + uu_x = -\dfrac{x}{t^2} + \dfrac{x}{t}\cdot\dfrac{1}{t} = 0" /> である。<InlineMath math="x = u_lt" /> と <InlineMath math="x = u_rt" /> では、<InlineMath math="u" /> は連続（それぞれ <InlineMath math="u_l" />、<InlineMath math="u_r" /> に一致）で、<InlineMath math="u" /> は、<InlineMath math="x" /> について区分的に <InlineMath math="C^1" /> で連続である。したがって、弱解である。連続で区分的に <InlineMath math="C^1" /> な解は、任意のエントロピー対について、ほとんど至るところ <InlineMath math="\eta_t + q_x = 0" /> を満たす（連鎖律）ので、エントロピー不等式が（等号で）成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の 2 つの場合を、具体的な数値で見ます。</p>

            <ContentBox type="example" title="Example 6.3-4 (具体的なリーマン問題)">
                <p>(1) <InlineMath math="u_l = 1" />、<InlineMath math="u_r = 0" />：衝撃波で、<InlineMath math="s = \dfrac{1}{2}" /> である。<InlineMath math="t = 2" /> では、不連続は <InlineMath math="x = 1" /> にあり、<InlineMath math="x < 1" /> で <InlineMath math="u = 1" />、<InlineMath math="x > 1" /> で <InlineMath math="u = 0" /> である。</p>
                <p>(2) <InlineMath math="u_l = 0" />、<InlineMath math="u_r = 1" />：希薄波で、<InlineMath math="0 < x < t" /> で <InlineMath math="u = x/t" /> である。<InlineMath math="t = 2" /> では、<InlineMath math="u(x, 2) = x/2" />（<InlineMath math="0 \le x \le 2" />）で、<InlineMath math="x = 2" /> で <InlineMath math="1" /> に、連続につながる。同じ初期値に対する、不連続な弱解 <InlineMath math="u = 0" />（<InlineMath math="x < t/2" />）、<InlineMath math="u = 1" />（<InlineMath math="x > t/2" />）は、ランキン＝ユゴニオ条件を満たすが（<InlineMath math="s = \dfrac{1}{2}" />）、エントロピー条件に反し、許されない。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>バーガース方程式のリーマン問題の特性曲線（Example 6.3-4。左は衝撃波 <InlineMath math="x = t/2" />、右は希薄波 <InlineMath math="u = x/t" />）</>}>
                <FigP63 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意性と安定性</h2>

            <p className="leading-relaxed">エントロピー解は、一意に定まり、初期値に連続に依存します。これは、クルシュコフの定理として知られています。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (クルシュコフの定理)">
                <p><InlineMath math="u_0 \in L^\infty \cap L^1" /> とする。このとき、エントロピー解がただ一つ存在する。2 つのエントロピー解 <InlineMath math="u" />、<InlineMath math="v" />（初期値 <InlineMath math="u_0" />、<InlineMath math="v_0" />）は、次を満たす。</p>
                <BlockMath math="\|u(t) - v(t)\|_{L^1} \le \|u_0 - v_0\|_{L^1} \qquad (t \ge 0)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）存在は、粘性消滅法（次の節で述べる）による。方程式 <InlineMath math="u_t + f(u)_x = \varepsilon u_{xx}" /> のなめらかな解 <InlineMath math="u^\varepsilon" /> をとり、<InlineMath math="\varepsilon \to 0" /> の極限が、エントロピー解になることを、全変動の評価とコンパクト性から示す。一意性と <InlineMath math="L^1" /> 収縮は、クルシュコフの「変数の 2 重化」による。<InlineMath math="u(x, t)" /> と <InlineMath math="v(y, s)" /> のエントロピー不等式に、<InlineMath math="k = v(y, s)" />、<InlineMath math="k = u(x, t)" /> を、それぞれ代入し、<InlineMath math="\phi(x, t, y, s) = \psi\bigl(\tfrac{x+y}{2}, \tfrac{t+s}{2}\bigr)\delta_\varepsilon\bigl(\tfrac{x-y}{2}\bigr)\delta_\varepsilon\bigl(\tfrac{t-s}{2}\bigr)" /> をテスト関数にして足すと、<InlineMath math="|u - v|_t + (\operatorname{sgn}(u - v)(f(u) - f(v)))_x \le 0" />（超関数の意味）を得る。これを <InlineMath math="x" /> で積分して、<InlineMath math="L^1" /> 収縮を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">エントロピー解が満たす、片側の傾きの評価を、確かめます。</p>

            <ContentBox type="example" title="Example 6.3-5 (オレイニクの片側条件)">
                <p>凸な <InlineMath math="f" />（<InlineMath math="f'' \ge 1" /> のとき）では、エントロピー解は、<b>オレイニクの条件</b> <InlineMath math="u(x + h, t) - u(x, t) \le \dfrac{h}{t}" />（<InlineMath math="h > 0" />）を満たす。バーガース方程式の希薄波 <InlineMath math="u = x/t" /> は、傾き <InlineMath math="u_x = \dfrac{1}{t}" /> で、等号が成り立つ。衝撃波では、<InlineMath math="u" /> は下向きに跳ぶので（<InlineMath math="u_l > u_r" />）、<InlineMath math="u(x + h) - u(x) < 0 \le h/t" /> で成り立つ。許されない衝撃波（<InlineMath math="u_l < u_r" />、Example 6.3-4）では、上向きの跳びが、<InlineMath math="h" /> を小さくしても <InlineMath math="u_r - u_l > h/t" /> となり、条件に反する。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の結果から、弱解とエントロピー解の関係を、整理します。</p>

            <ContentBox type="remark" title="弱解とエントロピー解の関係">
                <p>エントロピー条件は、弱解の集合から、物理的な解を選びます。同じ初期値の、他の弱解は、どれも、粘性消滅法の極限としては得られません。エントロピー解は、一意性だけでなく、<InlineMath math="L^1" /> 収縮という、強い安定性をもちます。この性質は、保存則の数値解法（風上差分など）の収束の理論の基礎になります。</p>
                <p>エントロピー解は、一般に、時間とともに、情報を失います。たとえば、<InlineMath math="u_l > u_r" /> の衝撃波では、保存される量 <InlineMath math="\int u\,dx" /> は変わりませんが、エントロピー <InlineMath math="\int u^2/2" /> は減り続けます。この不可逆性が、熱方程式の拡散と同じ向きの、時間の矢をもたらします。一方、時間を逆に戻る解は、一意性を失います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、弱解の中から、物理的な解をエントロピー条件で選び、その存在と一意性を述べました。次の §6.4 では、完全非線形の方程式にも使える、粘性解の理論を述べます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱解の中から、物理的な解を選ぶ基準が、エントロピー条件である。バーガース方程式では、衝撃波が許されるのは <InlineMath math="u_l > u_r" /> のときに限る（Proposition 6.3-1）。</li>
                    <li>リーマン問題では、<InlineMath math="u_l > u_r" /> のとき衝撃波、<InlineMath math="u_l < u_r" /> のとき希薄波（連続な解）が、エントロピー解になる（Theorem 6.3-1）。</li>
                    <li>エントロピー解は、ただ一つ存在し、<InlineMath math="L^1" /> 収縮の安定性をもつ（クルシュコフの定理、Theorem 6.3-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
