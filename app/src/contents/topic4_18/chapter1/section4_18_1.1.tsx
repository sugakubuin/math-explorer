import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4181 } from '../figures/Figures';

export default function WeakConvergenceAndPortmanteau() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">確率論の極限定理の多くは、確率変数そのものではなく、その分布が近づくことを主張します。中心極限定理がその代表です。実数値の確率変数については、分布関数の収束で分布収束を定義できました。しかし、ランダムな曲線やランダムな行列のように、値が実数でない対象には分布関数がありません。</p>

            <p className="leading-relaxed">そこで、分布関数を使わずに収束を述べ直します。手がかりは、分布収束が有界連続関数の期待値の収束と同値であるという事実です（3-7 確率論I の Theorem 6.4-3）。この条件は、値の空間に距離さえあれば意味をもちます。この節では、この条件を定義に採用し、使いやすい言い換えを整えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱収束の定義</h2>

            <p className="leading-relaxed">以下では <InlineMath math="(S, d)" /> を距離空間とし、開集合が生成する <InlineMath math="\sigma" />-加法族を <InlineMath math="\mathcal{B}(S)" /> と書きます。<InlineMath math="S" /> 上の確率測度とは、<InlineMath math="\mathcal{B}(S)" /> 上の確率測度のことです。測度そのものを直接比べるのは難しいので、関数を積分した値を通して比べます。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (弱収束)">
                <p><InlineMath math="\mu_n" />、<InlineMath math="\mu" /> を <InlineMath math="S" /> 上の確率測度とする。すべての有界連続関数 <InlineMath math="f : S \to \mathbb{R}" /> について</p>
                <BlockMath math="\int_S f \, d\mu_n \to \int_S f \, d\mu \quad (n \to \infty)" />
                <p className="mt-2">が成り立つとき、<InlineMath math="\mu_n" /> は <InlineMath math="\mu" /> に<b>弱収束</b>（weak convergence）するといい、<InlineMath math="\mu_n \Rightarrow \mu" /> と書く。<InlineMath math="S" /> に値をとる確率変数 <InlineMath math="X_n" />、<InlineMath math="X" /> の分布が弱収束するとき、<InlineMath math="X_n" /> は <InlineMath math="X" /> に<b>分布収束</b>（convergence in distribution、法則収束）するといい、<InlineMath math="X_n \xrightarrow{d} X" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (1点に集中する測度)">
                <p>点 <InlineMath math="x" /> に全質量をもつ測度を <InlineMath math="\delta_x" /> と書く。<InlineMath math="x_n \to x" /> ならば、任意の有界連続関数 <InlineMath math="f" /> について</p>
                <BlockMath math="\int f \, d\delta_{x_n} = f(x_n) \to f(x)" />
                <p className="mt-2">である。よって <InlineMath math="\delta_{x_n} \Rightarrow \delta_x" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">弱収束は、個々の集合の測度の収束とは異なります。上の例で <InlineMath math="S = \mathbb{R}" />、<InlineMath math="x_n = 1/n" /> とすると、<InlineMath math="\delta_{x_n}(\{0\}) = 0" /> はいつまでも <InlineMath math="1" /> に近づきません。どの集合なら測度が収束するのかは、この後の定理で答えます。</p>

            <p className="leading-relaxed">まず、定義を扱うための道具を2つ用意します。1つめは、距離空間の確率測度が、閉集合と開集合で内と外から近似できるという性質です。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (正則性)">
                <p><InlineMath math="\mu" /> を <InlineMath math="S" /> 上の有限なボレル測度とする。任意の <InlineMath math="A \in \mathcal{B}(S)" /> と <InlineMath math="\varepsilon > 0" /> に対して、閉集合 <InlineMath math="F" /> と開集合 <InlineMath math="G" /> で次を満たすものがある。</p>
                <BlockMath math="F \subset A \subset G, \qquad \mu(G \setminus F) < \varepsilon" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>条件を満たす <InlineMath math="A" /> の全体を <InlineMath math="\mathcal{A}" /> とする。<InlineMath math="A \in \mathcal{A}" /> ならば、<InlineMath math="F" />、<InlineMath math="G" /> の補集合を考えて補集合も <InlineMath math="\mathcal{A}" /> に属する。</p>
                <p className="mt-2"><InlineMath math="A_k \in \mathcal{A}" /> に対して、<InlineMath math="F_k \subset A_k \subset G_k" /> を <InlineMath math="\mu(G_k \setminus F_k) < \varepsilon 2^{-k-1}" /> となるようにとる。<InlineMath math="\displaystyle G = \bigcup G_k" /> は開集合である。測度の連続性より、十分大きい <InlineMath math="N" /> で <InlineMath math="\displaystyle F = \bigcup_{k \leq N} F_k" /> は <InlineMath math="\displaystyle \mu(\bigcup F_k \setminus F) < \varepsilon / 2" /> を満たす。これより <InlineMath math="\displaystyle \bigcup A_k \in \mathcal{A}" /> である。</p>
                <p className="mt-2">閉集合 <InlineMath math="A" /> については、<InlineMath math="G_m = \{ x : d(x, A) < 1/m \}" /> が開集合で、<InlineMath math="m \to \infty" /> のとき <InlineMath math="A" /> に減少する。よって <InlineMath math="A \in \mathcal{A}" /> である。したがって <InlineMath math="\mathcal{A}" /> はすべてのボレル集合を含む。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つめは、測度がどのような関数の積分で決まるかという問題です。有界リプシッツ関数だけを調べれば十分であることがわかります。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (リプシッツ関数による比較)">
                <p><InlineMath math="\mu" />、<InlineMath math="\nu" /> を <InlineMath math="S" /> 上の有限なボレル測度とする。すべての非負の有界リプシッツ関数 <InlineMath math="f" /> で次が成り立つならば、すべての <InlineMath math="A \in \mathcal{B}(S)" /> で <InlineMath math="\mu(A) \leq \nu(A)" /> である。</p>
                <BlockMath math="\int f \, d\mu \leq \int f \, d\nu" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉集合 <InlineMath math="F" /> に対して <InlineMath math="f_k(x) = \max(0, 1 - k \, d(x, F))" /> とおく。<InlineMath math="f_k" /> はリプシッツ連続で、<InlineMath math="k \to \infty" /> のとき <InlineMath math="1_F" /> に減少する。優収束定理より <InlineMath math="\mu(F) \leq \nu(F)" /> である。一般の <InlineMath math="A" /> には、Proposition 1.1-1 を <InlineMath math="\mu" /> に用いて閉集合 <InlineMath math="F \subset A" /> で <InlineMath math="\mu(A \setminus F) < \varepsilon" /> となるものをとる。このとき <InlineMath math="\mu(A) \leq \mu(F) + \varepsilon \leq \nu(A) + \varepsilon" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">とくに、すべての有界リプシッツ関数の積分が一致する2つの測度は一致します。これより、弱収束の極限はただ1つに定まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポートマントーの定理</h2>

            <p className="leading-relaxed">次の定理は、弱収束のさまざまな言い換えをまとめたものです。旅行かばんを意味する名前のとおり、多くの条件が詰め込まれています。集合 <InlineMath math="A" /> の境界を <InlineMath math="\partial A" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (ポートマントーの定理)">
                <p><InlineMath math="S" /> 上の確率測度 <InlineMath math="\mu_n" />、<InlineMath math="\mu" /> について、次の条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="\mu_n \Rightarrow \mu" />。</p>
                <p className="mt-2">(2) すべての有界リプシッツ関数 <InlineMath math="f" /> で <InlineMath math="\displaystyle \int f \, d\mu_n \to \int f \, d\mu" />。</p>
                <p className="mt-2">(3) すべての閉集合 <InlineMath math="F" /> で <InlineMath math="\displaystyle \limsup_n \mu_n(F) \leq \mu(F)" />。</p>
                <p className="mt-2">(4) すべての開集合 <InlineMath math="G" /> で <InlineMath math="\displaystyle \liminf_n \mu_n(G) \geq \mu(G)" />。</p>
                <p className="mt-2">(5) <InlineMath math="\mu(\partial A) = 0" /> を満たすすべての <InlineMath math="A \in \mathcal{B}(S)" /> で <InlineMath math="\mu_n(A) \to \mu(A)" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2) は明らかである。(2) を仮定し、閉集合 <InlineMath math="F" /> に対して <InlineMath math="f_k = \max(0, 1 - k \, d(\cdot, F))" /> とおく。<InlineMath math="1_F \leq f_k" /> より、<InlineMath math="\displaystyle \limsup_n \mu_n(F) \leq \int f_k \, d\mu" /> である。<InlineMath math="k \to \infty" /> として (3) を得る。</p>
                <p className="mt-2">(3) と (4) は、補集合をとれば互いに言い換えられる。(3) と (4) を仮定する。<InlineMath math="A" /> の内部を <InlineMath math="A^{\circ}" />、閉包を <InlineMath math="\bar{A}" /> とする。<InlineMath math="\mu(\partial A) = 0" /> ならば <InlineMath math="\mu(A^{\circ}) = \mu(A) = \mu(\bar{A})" /> だから、次の不等式の両端が一致し、(5) を得る。</p>
                <BlockMath math="\begin{aligned} \mu(A^{\circ}) &\leq \liminf_n \mu_n(A) \\ &\leq \limsup_n \mu_n(A) \leq \mu(\bar{A}) \end{aligned}" />
                <p className="mt-2">(5) を仮定する。(1) を示すには、<InlineMath math="0 < f < 1" /> を満たす連続関数 <InlineMath math="f" /> を考えれば十分である。層別表示より次が成り立つ。</p>
                <BlockMath math="\int f \, d\mu_n = \int_0^1 \mu_n(f > t) \, dt" />
                <p className="mt-2"><InlineMath math="\{ f > t \}" /> の境界は <InlineMath math="\{ f = t \}" /> に含まれる。<InlineMath math="\mu(f = t) > 0" /> となる <InlineMath math="t" /> は高々可算個だから、ほとんどすべての <InlineMath math="t" /> で <InlineMath math="\mu_n(f > t) \to \mu(f > t)" /> である。有界収束定理より (1) を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>一様分布を近似する離散分布の分布関数。分点を増やすと、階段は直線に近づく。</>}>
                <Fig4181 />
            </Figure>

            <ContentBox type="example" title="Example 1.1-2 (離散一様分布の極限)">
                <p><InlineMath math="\mu_n" /> を <InlineMath math="\{ 1/n, 2/n, \ldots, n/n \}" /> 上の一様分布とする。<InlineMath math="[0, 1]" /> 上の連続関数 <InlineMath math="f" /> について</p>
                <BlockMath math="\int f \, d\mu_n = \frac1n \sum_{k=1}^n f\left( \frac{k}{n} \right) \to \int_0^1 f(x) \, dx" />
                <p className="mt-2">だから、<InlineMath math="\mu_n" /> は一様分布 <InlineMath math="\lambda" /> に弱収束する。有理数の全体 <InlineMath math="A" /> については <InlineMath math="\mu_n(A) = 1" /> だが <InlineMath math="\lambda(A) = 0" /> である。<InlineMath math="\partial A = [0, 1]" /> なので、(5) の仮定は満たされない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続写像定理</h2>

            <p className="leading-relaxed">分布収束する確率変数を関数で写すと、像も分布収束すると期待されます。実数の場合は、連続関数について成り立ちました。ここでは、不連続点があっても、極限がそこに乗らなければよいことを示します。</p>

            <ContentBox type="theorem" title="Theorem 1.1-2 (連続写像定理)">
                <p><InlineMath math="S'" /> を距離空間、<InlineMath math="h : S \to S'" /> を可測写像、<InlineMath math="D_h" /> を <InlineMath math="h" /> の不連続点の全体とする。<InlineMath math="\mu_n \Rightarrow \mu" /> かつ <InlineMath math="\mu(D_h) = 0" /> ならば、像測度について次が成り立つ。</p>
                <BlockMath math="\mu_n \circ h^{-1} \Rightarrow \mu \circ h^{-1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="D_h" /> はボレル集合である。<InlineMath math="A_{k,m}" /> を、<InlineMath math="B(x, 1/m)" /> 内に <InlineMath math="h" /> の値が <InlineMath math="1/k" /> より離れる2点があるような <InlineMath math="x" /> の全体とすると、これは開集合で、<InlineMath math="\displaystyle D_h = \bigcup_k \bigcap_m A_{k,m}" /> となる。</p>
                <p className="mt-2"><InlineMath math="F \subset S'" /> を閉集合とする。<InlineMath math="h^{-1}(F)" /> の閉包の点が <InlineMath math="D_h" /> に属さなければ、そこでの <InlineMath math="h" /> の連続性より、その点は <InlineMath math="h^{-1}(F)" /> に属する。よって閉包は <InlineMath math="h^{-1}(F) \cup D_h" /> に含まれる。Theorem 1.1-1 の (3) より</p>
                <BlockMath math="\begin{aligned} \limsup_n \mu_n(h^{-1}F) &\leq \limsup_n \mu_n(\overline{h^{-1}F}) \\ &\leq \mu(\overline{h^{-1}F}) \\ &\leq \mu(h^{-1}F) \end{aligned}" />
                <p className="mt-2">であり、再び (3) より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の意味を、不連続な写像の具体例で確かめます。極限の分布が不連続点に質量をもつかどうかが分かれ目です。</p>

            <ContentBox type="example" title="Example 1.1-3 (符号関数による像)">
                <p><InlineMath math="h(x)" /> を、<InlineMath math="x > 0" /> で <InlineMath math="1" />、<InlineMath math="x \leq 0" /> で <InlineMath math="0" /> とする。<InlineMath math="D_h = \{ 0 \}" /> である。<InlineMath math="x_n \to 1" /> ならば <InlineMath math="\delta_{x_n} \circ h^{-1} \Rightarrow \delta_1" /> となる。一方 <InlineMath math="x_n = 1/n" /> では <InlineMath math="h(x_n) = 1" /> だが、極限の像は <InlineMath math="\delta_{h(0)} = \delta_0" /> である。<InlineMath math="\mu(D_h) = 1" /> なので定理は使えず、実際に結論も成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、弱収束という用語の由来を補足します。</p>

            <ContentBox type="remark" title="弱収束という名前">
                <p>確率測度は、有界連続関数に数を対応させる線形な働きとみなせます。定義の収束は、関数ごとに値が収束するという意味ですから、関数解析の言葉では弱<InlineMath math="*" />収束にあたります。確率論では歴史的な理由で弱収束と呼びます。分布関数による定義と比べると、値の空間の順序を使わない点が大きな利点です。</p>
            </ContentBox>

            <p className="leading-relaxed">弱収束を扱うときは、調べたい場面に合わせて条件を選びます。収束を示すにはリプシッツ関数の条件が扱いやすく、収束を使うには閉集合や連続集合の条件が便利です。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱収束は、有界連続関数の積分の収束として定義する。</li>
                    <li>閉集合では上極限が抑えられ、開集合では下極限が抑えられる。</li>
                    <li>境界の測度が0の集合では、測度そのものが収束する。</li>
                    <li>不連続点の測度が0の写像は、弱収束を保つ。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">この節で得た言い換えは、この章の全体で繰り返し使います。次の節では、与えられた確率測度の列から、弱収束する部分列を取り出せる条件を調べます。</p>
        </section>
    );
}
