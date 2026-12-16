import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LyapunovFunctionMethod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                非線形系の安定性を、解を求めずに判定する方法がリャプノフ関数法です。物理系では、エネルギーが減少し続ければ系は最低エネルギーの状態に落ち着きます。この考え方を一般化し、「解に沿って減少する、平衡点で最小になる関数」を見つけることで安定性を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">谷底に置いた球は、摩擦があれば、少し揺らしても底に戻ります。高さという1つの量が減り続けることが、その理由です。同じ役割をする量を一般の系で見つけることを考えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">リャプノフ関数の定義</h2>

            <p className="leading-relaxed">
                以下、<InlineMath math="x^*" /> を自律系 <InlineMath math="x' = f(x)" /> の平衡点とし、<InlineMath math="U" /> をその開近傍とします。まず、平衡点で最小になる関数を定義します。
            </p>

            <ContentBox type="definition" title="Definition 3.3-1 (正定値関数)">
                <p><InlineMath math="U" /> 上の連続関数 <InlineMath math="V" /> が <InlineMath math="V(x^*) = 0" /> を満たし、<InlineMath math="x \neq x^*" /> で <InlineMath math="V(x) > 0" /> となるとき、<InlineMath math="V" /> は<b>正定値</b>であるという。<InlineMath math="-V" /> が正定値のとき、<InlineMath math="V" /> は<b>負定値</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (正定値関数の例)">
                <p><InlineMath math="x^* = 0" /> とする。<InlineMath math="x_1^2 + x_2^2" /> と <InlineMath math="x_1^2 + x_2^4" /> は正定値である。<InlineMath math="1 - \cos x_1 + x_2^2/2" /> は <InlineMath math="U = \{|x_1| < 2\pi\}" /> で正定値である。<InlineMath math="1 - \cos x_1 = 0" /> となるのはこの範囲で <InlineMath math="x_1 = 0" /> だけだからである。一方 <InlineMath math="x_1^2" /> は <InlineMath math="x_2" /> 軸上で 0 になるので、正定値ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                関数 <InlineMath math="V" /> の解に沿った時間変化は、連鎖律から <InlineMath math="\frac{d}{dt}V(x(t)) = \nabla V(x(t))\cdot f(x(t))" /> です。右辺は解を知らなくても計算できます。
            </p>

            <ContentBox type="definition" title="Definition 3.3-2 (リャプノフ関数)">
                <p><InlineMath math="U" /> 上の正定値な <InlineMath math="C^1" /> 関数 <InlineMath math="V" /> が、<InlineMath math="U" /> 上で</p>
                <BlockMath math="\dot{V}(x) = \nabla V(x)\cdot f(x) \le 0" />
                <p>を満たすとき、<InlineMath math="V" /> を<b>リャプノフ関数</b>という。さらに <InlineMath math="\dot{V}" /> が負定値のとき、<b>強いリャプノフ関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (リャプノフ関数の計算)">
                <p><InlineMath math="x_1' = -x_1" />、<InlineMath math="x_2' = -2x_2" /> と <InlineMath math="V = x_1^2 + x_2^2" /> では</p>
                <BlockMath math="\dot{V} = 2x_1(-x_1) + 2x_2(-2x_2) = -2x_1^2 - 4x_2^2" />
                <p>は負定値なので、<InlineMath math="V" /> は強いリャプノフ関数である。</p>
                <p>単振り子 <InlineMath math="x_1' = x_2" />、<InlineMath math="x_2' = -\sin x_1" /> とエネルギー <InlineMath math="V = 1 - \cos x_1 + x_2^2/2" /> では</p>
                <BlockMath math="\dot{V} = \sin x_1\cdot x_2 + x_2\cdot(-\sin x_1) = 0" />
                <p>なので、<InlineMath math="V" /> はリャプノフ関数だが、強いリャプノフ関数ではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">関数の値の変化が、解を解かずに計算できることがわかりました。あとは、その符号から解の振る舞いを結論する定理を整えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">リャプノフの安定性定理</h2>

            <p className="leading-relaxed">
                リャプノフ関数があれば、解は <InlineMath math="V" /> の等高線を内側にしか横切れないので、平衡点の近くに閉じ込められます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (リャプノフの安定性定理)">
                <p><InlineMath math="x^*" /> の近傍 <InlineMath math="U" /> にリャプノフ関数 <InlineMath math="V" /> が存在すれば、<InlineMath math="x^*" /> は安定である。強いリャプノフ関数が存在すれば、<InlineMath math="x^*" /> は漸近安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>安定性：<InlineMath math="\varepsilon > 0" /> を、閉球 <InlineMath math="\bar{B}_\varepsilon(x^*)" /> が <InlineMath math="U" /> に含まれるようにとる（小さい <InlineMath math="\varepsilon" /> について示せば十分である）。球面 <InlineMath math="|x - x^*| = \varepsilon" /> はコンパクトで <InlineMath math="V > 0" /> なので、最小値 <InlineMath math="m > 0" /> を持つ。<InlineMath math="V" /> は連続で <InlineMath math="V(x^*) = 0" /> なので、<InlineMath math="|x - x^*| < \delta" /> で <InlineMath math="V(x) < m" /> となる <InlineMath math="\delta \in (0, \varepsilon)" /> がある。<InlineMath math="|x_0 - x^*| < \delta" /> の解が球の内部にある間は <InlineMath math="\dot{V} \le 0" /> なので <InlineMath math="V(x(t)) \le V(x_0) < m" /> であり、解は球面に達しない。解はコンパクトな閉球に留まるので、すべての <InlineMath math="t \ge 0" /> で存在し、<InlineMath math="|x(t) - x^*| < \varepsilon" /> である。</p>
                <p>漸近安定性：上の <InlineMath math="\delta" /> を <InlineMath math="\delta_0" /> とし、<InlineMath math="|x_0 - x^*| < \delta_0" /> とする。<InlineMath math="V(x(t))" /> は単調減少で下に有界なので、極限 <InlineMath math="c \ge 0" /> を持つ。<InlineMath math="c > 0" /> と仮定すると、<InlineMath math="V < c" /> となる球 <InlineMath math="B_\eta(x^*)" /> があり、解は常に <InlineMath math="V \ge c" /> なのでコンパクト集合 <InlineMath math="K = \{\eta \le |x - x^*| \le \varepsilon\}" /> に留まる。<InlineMath math="\dot{V}" /> は <InlineMath math="K" /> 上で負の最大値 <InlineMath math="-\gamma" /> を持つので、<InlineMath math="V(x(t)) \le V(x_0) - \gamma t \to -\infty" /> となり矛盾する。よって <InlineMath math="V(x(t)) \to 0" /> である。もし <InlineMath math="x(t) \not\to x^*" /> なら、ある <InlineMath math="\eta > 0" /> と <InlineMath math="t_k \to \infty" /> で <InlineMath math="\eta \le |x(t_k) - x^*| \le \varepsilon" /> となり、<InlineMath math="V(x(t_k))" /> はこの集合上の <InlineMath math="V" /> の正の最小値以上で、<InlineMath math="V(x(t)) \to 0" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                線形化では判断しにくい項を含む系にも、適当な範囲でこの定理を使えます。
            </p>

            <ContentBox type="example" title="Example 3.3-3 (非線形項を含む系)">
                <p><InlineMath math="x_1' = -x_1 + x_1x_2^2" />、<InlineMath math="x_2' = -x_2" /> に <InlineMath math="V = x_1^2 + x_2^2" /> を使うと</p>
                <BlockMath math="\dot{V} = -2x_1^2(1 - x_2^2) - 2x_2^2" />
                <p>である。<InlineMath math="U = \{|x| < 1\}" /> では <InlineMath math="1 - x_2^2 > 0" /> なので、<InlineMath math="x \neq 0" /> で <InlineMath math="\dot{V} < 0" /> である。よって Theorem 3.3-1 から、原点は漸近安定である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                線形化のすべての固有値の実部が負なら、線形化から作った 2 次形式が、元の系の強いリャプノフ関数になります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (線形化による安定性)">
                <p><InlineMath math="f" /> を <InlineMath math="C^1" /> 級とし、<InlineMath math="A = Df(x^*)" /> のすべての固有値の実部が負であるとする。このとき <InlineMath math="x^*" /> は漸近安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.4-1 から <InlineMath math="\|e^{At}\| \le Ke^{-\alpha t}" /> なので、積分</p>
                <BlockMath math="P = \int_0^\infty e^{A^Tt}e^{At}\,dt" />
                <p>は収束する。<InlineMath math="P" /> は対称で、<InlineMath math="y \neq 0" /> に対し <InlineMath math="\displaystyle y^TPy = \int_0^\infty|e^{At}y|^2\,dt > 0" /> なので正定値である。また</p>
                <BlockMath math="\begin{aligned} A^TP + PA &= \int_0^\infty\frac{d}{dt}\big(e^{A^Tt}e^{At}\big)\,dt \\ &= \Big[e^{A^Tt}e^{At}\Big]_0^\infty = -I \end{aligned}" />
                <p>である。<InlineMath math="y = x - x^*" />、<InlineMath math="V(x) = y^TPy" /> とおく。<InlineMath math="f" /> は <InlineMath math="x^*" /> で微分可能なので、<InlineMath math="f(x) = Ay + g(y)" /> と書くと <InlineMath math="|g(y)|/|y| \to 0" /> である。よって</p>
                <BlockMath math="\begin{aligned} \dot{V} &= y^T(A^TP + PA)y + 2y^TPg(y) \\ &\le -|y|^2 + 2\|P\||y||g(y)| \end{aligned}" />
                <p>である。<InlineMath math="|y| < \rho" /> で <InlineMath math="|g(y)| \le |y|/(4\|P\|)" /> となる <InlineMath math="\rho" /> をとると、そこで <InlineMath math="\dot{V} \le -|y|^2/2" /> となり、<InlineMath math="\dot{V}" /> は負定値である。Theorem 3.3-1 から <InlineMath math="x^*" /> は漸近安定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                減衰のある振り子では、エネルギーは強いリャプノフ関数になりませんが、線形化から漸近安定性がわかります。
            </p>

            <ContentBox type="example" title="Example 3.3-4 (減衰のある振り子)">
                <p><InlineMath math="x_1' = x_2" />、<InlineMath math="x_2' = -\sin x_1 - x_2" /> の原点での線形化は <InlineMath math="A = \begin{pmatrix}0&1\\-1&-1\end{pmatrix}" /> で、固有値は <InlineMath math="\lambda^2 + \lambda + 1 = 0" /> の根 <InlineMath math="(-1 \pm i\sqrt{3})/2" /> である。実部が負なので、Theorem 3.3-2 から原点は漸近安定である。エネルギー <InlineMath math="V = 1 - \cos x_1 + x_2^2/2" /> では <InlineMath math="\dot{V} = -x_2^2" /> で、<InlineMath math="x_1" /> 軸上で 0 になるため負定値ではない（§3.5 で別の方法を扱う）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                不安定性も、関数の増加を使って示せます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-3 (チェタエフの不安定性定理)">
                <p><InlineMath math="V" /> を <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 関数とし、<InlineMath math="V(x^*) = 0" /> で、<InlineMath math="x^*" /> の任意の近傍に <InlineMath math="V > 0" /> となる点があるとする。さらに <InlineMath math="U \cap \{V > 0\}" /> で <InlineMath math="\dot{V} > 0" /> ならば、<InlineMath math="x^*" /> は不安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\bar{B}_r(x^*) \subset U" /> となる <InlineMath math="r > 0" /> をとり、<InlineMath math="x^*" /> が安定であると仮定する。<InlineMath math="\varepsilon = r" /> に対する <InlineMath math="\delta" /> をとり、<InlineMath math="|x_0 - x^*| < \delta" /> かつ <InlineMath math="V(x_0) = a > 0" /> となる <InlineMath math="x_0" /> を選ぶ。解は常に <InlineMath math="B_r(x^*)" /> にある。<InlineMath math="V > 0" /> である間は <InlineMath math="V(x(t))" /> は増加するので、<InlineMath math="V(x(t)) \ge a" /> がすべての <InlineMath math="t \ge 0" /> で成り立つ。集合 <InlineMath math="K = \{x \in \bar{B}_r(x^*) : V(x) \ge a\}" /> はコンパクトで、<InlineMath math="K \subset U \cap \{V > 0\}" /> なので、<InlineMath math="K" /> 上で <InlineMath math="\dot{V}" /> は正の最小値 <InlineMath math="\gamma" /> を持つ。よって <InlineMath math="V(x(t)) \ge a + \gamma t \to \infty" /> となるが、<InlineMath math="V" /> は <InlineMath math="\bar{B}_r(x^*)" /> 上で有界なので矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                鞍点型の平衡点に非線形項を加えた例に適用します。
            </p>

            <ContentBox type="example" title="Example 3.3-5 (チェタエフの定理の適用)">
                <p><InlineMath math="x_1' = x_1 + x_2^2" />、<InlineMath math="x_2' = -x_2 + x_1^2" /> と <InlineMath math="V = x_1^2 - x_2^2" /> を考える。<InlineMath math="V(0) = 0" /> で、<InlineMath math="x_1" /> 軸上の点では <InlineMath math="V > 0" /> である。</p>
                <BlockMath math="\begin{aligned} \dot{V} &= 2x_1(x_1 + x_2^2) - 2x_2(-x_2 + x_1^2) \\ &= 2|x|^2 + 2x_1x_2(x_2 - x_1) \end{aligned}" />
                <p>であり、<InlineMath math="|x_1x_2| \le |x|^2/2" />、<InlineMath math="|x_2 - x_1| \le \sqrt{2}|x|" /> から <InlineMath math="\dot{V} \ge 2|x|^2 - \sqrt{2}|x|^3" /> である。よって <InlineMath math="U = \{|x| < \sqrt{2}\}" /> の原点以外で <InlineMath math="\dot{V} > 0" /> であり、Theorem 3.3-3 から原点は不安定である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                リャプノフ関数法の難しさは、関数をどう見つけるかにあります。
            </p>

            <ContentBox type="remark" title="リャプノフ関数の構成">
                <p>力学系ではエネルギーが、化学反応や生態系では相対エントロピーに似た関数がリャプノフ関数の候補になります。一般的な構成法はありませんが、線形系では Theorem 3.3-2 の証明のように、リャプノフ方程式 <InlineMath math="A^TP + PA = -Q" />（<InlineMath math="Q" /> は正定値）を解けば系統的に得られます。この方程式は制御系の設計で基本的な役割を果たします（制御理論で扱います）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「リャプノフ関数法」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「ポアンカレ＝ベンディクソンの定理」を扱います。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平衡点で最小となり、解に沿って増えない関数（リャプノフ関数）があれば、平衡点は安定である。</li>
                    <li>解に沿った変化率 <InlineMath math="\dot{V} = \nabla V\cdot f" /> が負定値なら、平衡点は漸近安定である。</li>
                    <li>線形化のすべての固有値の実部が負なら、2 次形式 <InlineMath math="y^TPy" /> が強いリャプノフ関数になり、非線形系でも漸近安定である。</li>
                    <li>チェタエフの定理は、<InlineMath math="V > 0" /> の領域で <InlineMath math="V" /> が増加することから不安定性を示す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
