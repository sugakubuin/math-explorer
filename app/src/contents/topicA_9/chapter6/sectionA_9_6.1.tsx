import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LagrangeMultipliers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第5章では、凸性という強い仮定のもとで、最適性の条件を調べました。この章では、凸性を仮定せず、一般の微分可能な関数 <InlineMath math="f" /> と、等式や不等式の制約をもつ問題の、最適解が満たす必要条件を導きます。その代表が、KKT 条件（カルーシュ・クーン・タッカー条件）です。</p>

            <p className="leading-relaxed">この節では、制約が等式だけの場合を扱います。微積分学で学ぶラグランジュの未定乗数法に当たる定理ですが、ここでは、陰関数定理を使って、証明を、最適化の観点から見直します。また、乗数が、制約の右辺の変化に対する、最適値の変化率を表すことを、第3章の影の価格との関係で調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラグランジュの乗数法</h2>

            <ContentBox type="definition" title="Definition 6.1-1 (等式制約付き問題とラグランジュ関数)">
                <p><InlineMath math="C^1" /> 級の関数 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> と <InlineMath math="h_1, \ldots, h_p : \mathbb{R}^n \to \mathbb{R}" /> に対し、次の問題を<b>等式制約付き最適化問題</b>という。</p>
                <BlockMath math="\text{minimize } f(x) \quad \text{subject to } h_j(x) = 0 \ (j = 1, \ldots, p)" />
                <p><InlineMath math="\mu = (\mu_1, \ldots, \mu_p)" /> を<b>ラグランジュ乗数</b>とし、次の関数を<b>ラグランジュ関数</b>（Lagrangian）という。</p>
                <BlockMath math="L(x, \mu) = f(x) + \sum_{j=1}^{p} \mu_j h_j(x)" />
                <p>実行可能な点 <InlineMath math="x" /> で、勾配 <InlineMath math="\nabla h_1(x), \ldots, \nabla h_p(x)" /> が一次独立であるとき、<InlineMath math="x" /> を<b>正則点</b>（regular point）という。この条件を、一次独立性の制約想定（LICQ）ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (直線上の最小点)">
                <p><InlineMath math="\min \{ x_1^2 + x_2^2 \mid x_1 + x_2 - 1 = 0 \}" /> を考える。<InlineMath math="h(x) = x_1 + x_2 - 1" />、<InlineMath math="\nabla h = (1, 1) \ne 0" /> なので、すべての実行可能な点が正則点である。ラグランジュ関数は <InlineMath math="L = x_1^2 + x_2^2 + \mu (x_1 + x_2 - 1)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">局所最小点では、目的関数の勾配が、制約の勾配の一次結合で表されます。これが、ラグランジュの乗数法です。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (ラグランジュの乗数法)">
                <p><InlineMath math="x^{*}" /> が等式制約付き問題の局所最小点で、正則点ならば、次を満たす <InlineMath math="\mu^{*} \in \mathbb{R}^p" /> がただ 1 つ存在する。</p>
                <BlockMath math="\nabla f(x^{*}) + \sum_{j=1}^{p} \mu^{*}_j \nabla h_j(x^{*}) = 0" />
                <p>すなわち、<InlineMath math="\nabla_x L(x^{*}, \mu^{*}) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。陰関数定理を使い、制約の定める曲線のうち、<InlineMath math="x^{*}" /> を通り、接ベクトルが <InlineMath math="d \in \ker J" /> であるものを作ります。その曲線上で <InlineMath math="f" /> が <InlineMath math="x^{*}" /> で最小になることから、<InlineMath math="\nabla f(x^{*})^{\top} d = 0" /> を得ます。これは、勾配が <InlineMath math="\ker J" /> と直交すること、つまり、制約の勾配の一次結合であることを意味します。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J" /> を、<InlineMath math="h = (h_1, \ldots, h_p)" /> の <InlineMath math="x^{*}" /> でのヤコビ行列（<InlineMath math="p \times n" />）とする。正則性により <InlineMath math="J" /> の階数は <InlineMath math="p" /> で、<InlineMath math="J J^{\top}" /> は正則である。任意の <InlineMath math="d \in \ker J" /> をとり、次の関数を考える。</p>
                <BlockMath math="\Phi(t, w) = h(x^{*} + t d + J^{\top} w) \in \mathbb{R}^p" />
                <p className="mt-2"><InlineMath math="\Phi(0, 0) = 0" /> で、<InlineMath math="w" /> に関するヤコビ行列は、<InlineMath math="(0, 0)" /> で <InlineMath math="J J^{\top}" /> である。陰関数定理により、<InlineMath math="t = 0" /> の近くで定義された <InlineMath math="C^1" /> 級の関数 <InlineMath math="w(t)" /> で、<InlineMath math="w(0) = 0" />、<InlineMath math="\Phi(t, w(t)) = 0" /> となるものがある。<InlineMath math="t" /> で微分して <InlineMath math="t = 0" /> とすると、<InlineMath math="J d + J J^{\top} w'(0) = 0" /> で、<InlineMath math="J d = 0" /> なので <InlineMath math="w'(0) = 0" /> である。</p>
                <p className="mt-2">曲線 <InlineMath math="x(t) = x^{*} + t d + J^{\top} w(t)" /> は、実行可能で、<InlineMath math="x(0) = x^{*}" />、<InlineMath math="x'(0) = d" /> である。<InlineMath math="x^{*}" /> は局所最小点なので、<InlineMath math="\varphi(t) = f(x(t))" /> は <InlineMath math="t = 0" /> で極小で、<InlineMath math="\varphi'(0) = \nabla f(x^{*})^{\top} d = 0" /> である（<InlineMath math="d" /> と <InlineMath math="-d" /> の両方に適用する）。</p>
                <p className="mt-2">これがすべての <InlineMath math="d \in \ker J" /> で成り立つので、<InlineMath math="\nabla f(x^{*}) \in (\ker J)^{\perp} = \operatorname{range} J^{\top}" /> である。すなわち、<InlineMath math="\nabla f(x^{*}) = -J^{\top} \mu^{*}" /> となる <InlineMath math="\mu^{*}" /> がある。<InlineMath math="J^{\top}" /> の列は一次独立なので、<InlineMath math="\mu^{*}" /> は一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この条件を使って、最小点の候補を求めます。</p>

            <ContentBox type="example" title="Example 6.1-2 (乗数法による最小点の候補)">
                <p>Example 6.1-1 で、<InlineMath math="\nabla f + \mu \nabla h = (2 x_1 + \mu, \ 2 x_2 + \mu) = 0" /> と <InlineMath math="x_1 + x_2 = 1" /> を解くと、<InlineMath math="x_1 = x_2 = 1/2" />、<InlineMath math="\mu = -1" /> である。最小点が存在するならば、これだけが候補で、値は <InlineMath math="f = 1/2" /> である（原点から直線への距離の 2 乗に当たる）。</p>
                <p className="mt-2">円周 <InlineMath math="x_1^2 + x_2^2 = 2" /> 上で <InlineMath math="x_1 + x_2" /> を最小化すると、<InlineMath math="(1, 1) + \mu (2 x_1, 2 x_2) = 0" /> から <InlineMath math="x_1 = x_2 = -1 / (2 \mu)" /> で、制約から <InlineMath math="x = \pm (1, 1)" /> である。候補は 2 つあり、値 <InlineMath math="-2" /> の <InlineMath math="(-1, -1)" />（<InlineMath math="\mu = 1/2" />）が最小点である。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.1-1 は、最小点の必要条件なので、条件を満たす点が最小点とは限りません。ただし、ラグランジュ関数そのものを最小化する点は、いつでも最小点になります。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (ラグランジュ関数の最小化による十分性)">
                <p><InlineMath math="x^{*}" /> が実行可能で、ある <InlineMath math="\mu^{*}" /> について、<InlineMath math="x^{*}" /> が <InlineMath math="x \mapsto L(x, \mu^{*})" /> の（制約なしの）最小点ならば、<InlineMath math="x^{*}" /> は、等式制約付き問題の最小点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実行可能な <InlineMath math="x" /> では <InlineMath math="h(x) = 0" /> なので、<InlineMath math="f(x) = L(x, \mu^{*}) \ge L(x^{*}, \mu^{*}) = f(x^{*})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 6.1-2 の第 1 の問題で、この命題を適用します。</p>

            <ContentBox type="example" title="Example 6.1-3 (十分性の適用)">
                <p>Example 6.1-2 で、<InlineMath math="\mu^{*} = -1" /> とすると、<InlineMath math="L(x, \mu^{*}) = x_1^2 + x_2^2 - (x_1 + x_2 - 1)" /> は、凸な 2 次関数で、勾配が 0 になる <InlineMath math="x = (1/2, 1/2)" /> で最小である。この点は実行可能なので、Proposition 6.1-1 により、直線上の最小点である。</p>
            </ContentBox>

            <p className="leading-relaxed">ラグランジュ乗数には、制約の右辺を動かしたときの、最適値の変化率という意味があります。</p>

            <ContentBox type="remark" title="ラグランジュ乗数の意味">
                <p>制約を <InlineMath math="h_j(x) = \varepsilon_j" /> に変え、最適値を <InlineMath math="v(\varepsilon)" /> とすると、適当な仮定のもとで、<InlineMath math="\partial v / \partial \varepsilon_j (0) = -\mu^{*}_j" /> が成り立ちます。Example 6.1-2 では、制約を <InlineMath math="x_1 + x_2 = 1 + \varepsilon" /> にすると、最小値は <InlineMath math="(1 + \varepsilon)^2 / 2" /> で、<InlineMath math="\varepsilon = 0" /> での変化率は 1 で、<InlineMath math="-\mu^{*} = 1" /> と一致します。これは、第3章の影の価格（双対変数）の一般化です。線形計画問題では、最適な双対変数が、この乗数に当たります。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、不等式の制約も含む問題に進みます。不等式は、最小点で有効（等号）になるか、ならないかで、扱いが変わります。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>等式制約付き問題のラグランジュ関数は <InlineMath math="L = f + \displaystyle\sum_j \mu_j h_j" /> で、<InlineMath math="\mu" /> をラグランジュ乗数という。</li>
                    <li>局所最小点が正則点ならば、<InlineMath math="\displaystyle\nabla f + \sum_j \mu_j \nabla h_j = 0" /> となる乗数が、一意に存在する（陰関数定理で証明した）。</li>
                    <li>ラグランジュ関数の（制約なしの）最小点が実行可能ならば、それは最小点である。</li>
                    <li>乗数は、制約の右辺に対する最適値の変化率（の符号を反転したもの）である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
