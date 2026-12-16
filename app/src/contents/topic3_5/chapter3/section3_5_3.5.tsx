import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GlobalStabilityAndApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                リャプノフの定理（Theorem 3.3-1）で漸近安定性を示すには、<InlineMath math="\dot{V}" /> が負定値である必要がありました。しかし減衰振動子のエネルギーのように、自然なリャプノフ関数では <InlineMath math="\dot{V}" /> が一部で 0 になることがよくあります。この節では、その場合にも解の行き先を決められるラサールの不変原理を証明し、感染症の数理モデルに応用します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">摩擦のある振動子では、速度が <InlineMath math="0" /> になる瞬間にはエネルギーが減りません。しかし、その状態にとどまり続けることはできないので、エネルギーは結局減っていきます。この直感を定理にします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ラサールの不変原理</h2>

            <p className="leading-relaxed">
                解が集まる先を特定するために、解の流れで保たれる集合を考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.5-1 (不変集合・正に不変な集合)">
                <p>集合 <InlineMath math="M" /> から出発した解が、すべての <InlineMath math="t \in \mathbb{R}" /> で存在して <InlineMath math="M" /> に留まるとき、<InlineMath math="M" /> を<b>不変集合</b>という。<InlineMath math="t \ge 0" /> で留まるとき、<b>正に不変</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (不変集合の例)">
                <p>平衡点 <InlineMath math="\{x^*\}" /> と周期軌道は不変集合である。また <InlineMath math="V" /> が <InlineMath math="\dot{V} \le 0" /> を満たすとき、部分レベル集合 <InlineMath math="\{x : V(x) \le c\}" /> は正に不変である。そこから出た解に沿って <InlineMath math="V" /> は増えないので、<InlineMath math="V \le c" /> が保たれるからである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\dot{V} = 0" /> となる集合に留まり続けられる解だけが、最終的な行き先の候補になります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (ラサールの不変原理)">
                <p><InlineMath math="K" /> を正に不変なコンパクト集合とし、<InlineMath math="V" /> を <InlineMath math="K" /> を含む開集合上の <InlineMath math="C^1" /> 関数で、<InlineMath math="K" /> 上で <InlineMath math="\dot{V} \le 0" /> を満たすものとする。<InlineMath math="E = \{x \in K : \dot{V}(x) = 0\}" /> とし、<InlineMath math="M" /> を <InlineMath math="E" /> に含まれる最大の不変集合とする。このとき <InlineMath math="K" /> から出た任意の解は、<InlineMath math="t \to \infty" /> で <InlineMath math="M" /> に近づく（<InlineMath math="\mathrm{dist}(x(t), M) \to 0" />）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x_0 \in K" /> とする。解は <InlineMath math="K" /> に留まり、<InlineMath math="V(x(t))" /> は単調減少で、連続関数 <InlineMath math="V" /> のコンパクト集合上の最小値で下に有界なので、極限 <InlineMath math="c" /> を持つ。<InlineMath math="y \in \omega(x_0)" /> とし <InlineMath math="x(t_k) \to y" /> とすると、<InlineMath math="V" /> の連続性から <InlineMath math="V(y) = c" /> である。よって <InlineMath math="\omega(x_0)" /> 上で <InlineMath math="V = c" /> である。Proposition 3.4-1 から <InlineMath math="\omega(x_0)" /> は不変なので、<InlineMath math="y" /> から出た解は <InlineMath math="\omega(x_0)" /> に留まり、その上で <InlineMath math="V" /> は一定である。したがって <InlineMath math="\dot{V}(y) = 0" />、すなわち <InlineMath math="\omega(x_0) \subset E" /> である。<InlineMath math="\omega(x_0)" /> は <InlineMath math="E" /> に含まれる不変集合なので <InlineMath math="\omega(x_0) \subset M" /> であり、Proposition 3.4-1 の <InlineMath math="\mathrm{dist}(x(t), \omega(x_0)) \to 0" /> から主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">まず、身近な例でこの原理の働きを確かめます。</p>

            <p className="leading-relaxed">
                減衰振動子に適用すると、エネルギーだけで大域的な漸近安定性が示せます。
            </p>

            <ContentBox type="example" title="Example 3.5-2 (減衰振動子の大域的安定性)">
                <p><InlineMath math="x' = y" />、<InlineMath math="y' = -x - y" /> と <InlineMath math="V = (x^2 + y^2)/2" /> では</p>
                <BlockMath math="\dot{V} = xy + y(-x - y) = -y^2 \le 0" />
                <p>であり、<InlineMath math="x" /> 軸上で 0 になるので負定値ではない。<InlineMath math="E = \{y = 0\}" /> に留まり続ける解では <InlineMath math="y' = -x = 0" /> でなければならないので、<InlineMath math="M = \{0\}" /> である。任意の初期値に対し <InlineMath math="K = \{V \le V(x_0, y_0)\}" /> は正に不変なコンパクト集合（Example 3.5-1）なので、Theorem 3.5-1 からすべての解が原点に収束する。Theorem 3.3-1 と合わせて、原点は大域的に漸近安定である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">不変原理は、生物や疫学のモデルのように、自然なリャプノフ関数の微分が一部で <InlineMath math="0" /> になる場面で威力を発揮します。具体的なモデルを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">感染症モデル（SIR モデル）への応用</h2>

            <p className="leading-relaxed">
                人口を感受性者 <InlineMath math="S" />、感染者 <InlineMath math="I" />、回復者 <InlineMath math="R" /> の割合に分け、出生と死亡（率 <InlineMath math="\mu" />）、感染（率 <InlineMath math="\beta" />）、回復（率 <InlineMath math="\gamma" />）を考えたモデルを調べます。<InlineMath math="R = 1 - S - I" /> なので、<InlineMath math="(S, I)" /> の 2 次元系
            </p>

            <BlockMath math="\begin{aligned} S' &= \mu - \beta SI - \mu S, \\ I' &= \beta SI - (\gamma + \mu)I \end{aligned}" />

            <p className="leading-relaxed">
                を <InlineMath math="S > 0" />、<InlineMath math="I \ge 0" /> で考えます。1 人の感染者が全員感受性者の集団で生む 2 次感染者数の期待値 <InlineMath math="R_0 = \beta/(\gamma + \mu)" /> を基本再生産数といいます。
            </p>

            <ContentBox type="example" title="Example 3.5-3 (感染消失平衡点の大域的安定性)">
                <p><InlineMath math="R_0 \le 1" /> とし、<InlineMath math="V = S - 1 - \ln S + I" /> とおく。<InlineMath math="S - 1 - \ln S \ge 0" />（等号は <InlineMath math="S = 1" />）なので、<InlineMath math="V" /> は感染消失平衡点 <InlineMath math="(1, 0)" /> で最小値 0 をとる。計算すると</p>
                <BlockMath math="\begin{aligned} \dot{V} &= \Big(1 - \frac{1}{S}\Big)S' + I' \\ &= -\frac{\mu(1 - S)^2}{S} + (\gamma + \mu)(R_0 - 1)I \le 0 \end{aligned}" />
                <p>である。<InlineMath math="V" /> は <InlineMath math="S \to +0" />、<InlineMath math="S \to \infty" />、<InlineMath math="I \to \infty" /> で発散し、直線 <InlineMath math="I = 0" /> は不変なので、<InlineMath math="K = \{V \le c,\ S > 0,\ I \ge 0\}" /> は正に不変なコンパクト集合である。<InlineMath math="\dot{V} = 0" /> となるのは <InlineMath math="S = 1" />（<InlineMath math="R_0 < 1" /> ならさらに <InlineMath math="I = 0" />）のときで、直線 <InlineMath math="S = 1" /> に留まる解では <InlineMath math="S' = -\beta I = 0" /> なので <InlineMath math="I = 0" /> である。よって <InlineMath math="M = \{(1, 0)\}" /> であり、Theorem 3.5-1 からすべての解が <InlineMath math="(1, 0)" /> に収束する。感染は必ず消失する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-4 (風土病平衡点)">
                <p><InlineMath math="\mu = 0.02" />、<InlineMath math="\beta = 0.5" />、<InlineMath math="\gamma = 0.1" /> とすると <InlineMath math="R_0 = 0.5/0.12 \approx 4.17 > 1" /> である。<InlineMath math="(1, 0)" /> でのヤコビ行列は</p>
                <BlockMath math="\begin{pmatrix}-\mu&-\beta\\0&\beta - \gamma - \mu\end{pmatrix} = \begin{pmatrix}-0.02&-0.5\\0&0.38\end{pmatrix}" />
                <p>で、固有値 <InlineMath math="0.38 > 0" /> を持つので不安定である（鞍点）。<InlineMath math="I \neq 0" /> の平衡点は <InlineMath math="I' = 0" /> から <InlineMath math="S^* = 1/R_0 = 0.24" />、<InlineMath math="S' = 0" /> から</p>
                <BlockMath math="I^* = \frac{\mu(1 - S^*)}{\beta S^*} = \frac{0.02 \times 0.76}{0.12} \approx 0.127" />
                <p>である。感染は消えずに、人口の約 12.7% が感染者である状態が続く。</p>
            </ContentBox>

            <p className="leading-relaxed">
                このように、基本再生産数 <InlineMath math="R_0" /> が 1 を超えるかどうかで、モデルの長時間の振る舞いが決まります。
            </p>

            <ContentBox type="remark" title="SIR モデルの意義">
                <p>人口の割合 <InlineMath math="p" /> にワクチンを接種すると、実効的な再生産数は <InlineMath math="(1 - p)R_0" /> になります。これを 1 以下にする条件 <InlineMath math="p \ge 1 - 1/R_0" /> が、集団免疫に必要な接種率の目安です。上の例では <InlineMath math="1 - 0.24 = 0.76" />、すなわち 76% です。<InlineMath math="R_0 > 1" /> のとき、<InlineMath math="(S^*, I^*)" /> が大域的に漸近安定であることも、<InlineMath math="V = S - S^*\ln S + I - I^*\ln I" /> を使って同様に示せます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「大域的安定性と応用」について見てきました。最後に、要点をまとめておきます。次の §3.6 では「分岐理論・ポアンカレ写像・カオス入門」を扱います。
            </p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正に不変なコンパクト集合で <InlineMath math="\dot{V} \le 0" /> なら、解は <InlineMath math="\{\dot{V} = 0\}" /> に含まれる最大の不変集合に近づく（ラサールの不変原理）。</li>
                    <li><InlineMath math="\dot{V}" /> が負定値でなくても、不変集合が平衡点だけなら漸近安定性が示せる。</li>
                    <li>SIR モデルでは <InlineMath math="R_0 \le 1" /> なら感染消失平衡点が大域的に安定であり、<InlineMath math="R_0 > 1" /> なら風土病平衡点が現れる。</li>
                    <li>集団免疫に必要な接種率の目安は <InlineMath math="1 - 1/R_0" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
