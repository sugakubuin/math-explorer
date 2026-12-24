import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA9f } from '../figures/Figures';

export default function KktConditions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、局所最小点の必要条件を、接線錐の言葉で述べました。この節では、接線錐が線形化錐に一致するという仮定のもとで、この条件を、勾配とラグランジュ乗数の言葉に書き換えます。得られる条件が、KKT 条件（カルーシュ・クーン・タッカー条件）で、非線形計画法の最も基本的な最適性条件です。</p>

            <p className="leading-relaxed">導出は、第5章で証明した多面体の法錐の表示（ファルカスの補題に基づく）を使います。さらに、線形計画問題では、KKT 条件が、第3章の双対性と、相補スラック条件に、ちょうど一致することを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">KKT 条件の定義</h2>

            <ContentBox type="definition" title="Definition 6.3-1 (KKT 条件)">
                <p>Definition 6.2-1 の問題に対し、<InlineMath math="\lambda \in \mathbb{R}^m" />、<InlineMath math="\mu \in \mathbb{R}^p" /> を乗数として、ラグランジュ関数を、次のように定める。</p>
                <BlockMath math="L(x, \lambda, \mu) = f(x) + \sum_{i=1}^{m} \lambda_i g_i(x) + \sum_{j=1}^{p} \mu_j h_j(x)" />
                <p>点 <InlineMath math="x^{*}" /> と乗数 <InlineMath math="(\lambda, \mu)" /> が、次の 4 つの条件を満たすとき、<b>KKT 条件</b>を満たすといい、<InlineMath math="x^{*}" /> を <b>KKT 点</b>という。</p>
                <p>(1) 定常性：<InlineMath math="\nabla_x L(x^{*}, \lambda, \mu) = 0" />。</p>
                <p className="mt-2">(2) 主実行可能性：<InlineMath math="g_i(x^{*}) \le 0" />、<InlineMath math="h_j(x^{*}) = 0" />。</p>
                <p className="mt-2">(3) 双対実行可能性：<InlineMath math="\lambda_i \ge 0" />。</p>
                <p className="mt-2">(4) 相補性：<InlineMath math="\lambda_i \, g_i(x^{*}) = 0" />（すべての <InlineMath math="i" />）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (KKT 条件を解く)">
                <p><InlineMath math="\min \{ x_1^2 + x_2^2 \mid g(x) = 1 - x_1 - x_2 \le 0 \}" /> の KKT 条件は、<InlineMath math="2 x_1 - \lambda = 0" />、<InlineMath math="2 x_2 - \lambda = 0" />、<InlineMath math="\lambda \ge 0" />、<InlineMath math="\lambda (1 - x_1 - x_2) = 0" /> である。<InlineMath math="\lambda = 0" /> ならば <InlineMath math="x = 0" /> で、<InlineMath math="g(0) = 1 > 0" /> となり、実行可能でない。したがって <InlineMath math="\lambda > 0" /> で、<InlineMath math="1 - x_1 - x_2 = 0" /> と <InlineMath math="x_1 = x_2 = \lambda / 2" /> から、<InlineMath math="\lambda = 1" />、<InlineMath math="x^{*} = (1/2, 1/2)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>最小点 <InlineMath math="(1/2, 1/2)" /> での目的関数の勾配 <InlineMath math="\nabla f" /> と制約関数の勾配 <InlineMath math="\nabla g" />。2 つの勾配は、逆向きで平行になり、<InlineMath math="\nabla f + \lambda \nabla g = 0" /> の関係が成り立つ。</>}>
                <FigA9f />
            </Figure>

            <p className="leading-relaxed">相補性 (4) は、不等式制約が有効でなければ（<InlineMath math="g_i < 0" />）、乗数は 0 であること、乗数が正ならば、制約は有効であることを意味します。これは、第3章の相補スラック条件と、同じ形です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">KKT 条件の導出</h2>

            <p className="leading-relaxed">接線錐と線形化錐が一致するとき、局所最小点は、KKT 条件を満たします。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (KKT 条件の必要性)">
                <p><InlineMath math="x^{*}" /> が問題の局所最小点で、<InlineMath math="T_C(x^{*}) = L(x^{*})" /> が成り立つならば、<InlineMath math="x^{*}" /> と適当な乗数 <InlineMath math="(\lambda, \mu)" /> は、KKT 条件を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。線形化錐 <InlineMath math="L(x^{*})" /> は、有限個の 1 次不等式で定まる多面体錐です。そのため、すべての <InlineMath math="d \in L(x^{*})" /> で <InlineMath math="\nabla f(x^{*})^{\top} d \ge 0" /> であるという条件に、第 5 章のファルカスの補題を使うと、勾配が、有効な制約の勾配の一次結合で書けることがわかります。</p>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.2-1 により、すべての <InlineMath math="d \in T_C(x^{*}) = L(x^{*})" /> で <InlineMath math="\nabla f(x^{*})^{\top} d \ge 0" /> である。線形化錐は、次の形に書ける。</p>
                <BlockMath math="L(x^{*}) = \{ d \mid M d \le 0 \}" />
                <p className="mt-2">ここで <InlineMath math="M" /> の行は、<InlineMath math="\nabla g_i(x^{*})^{\top}" />（<InlineMath math="i \in \mathcal{A}(x^{*})" />）、<InlineMath math="\nabla h_j(x^{*})^{\top}" />、<InlineMath math="-\nabla h_j(x^{*})^{\top}" /> である。<InlineMath math="d = 0" /> ではすべての行が等号なので、Theorem 5.4-3 により、この多面錐の <InlineMath math="d = 0" /> での法錐は、<InlineMath math="\{ M^{\top} \nu \mid \nu \ge 0 \}" /> である。<InlineMath math="\nabla f^{\top} d \ge 0" /> がすべての <InlineMath math="d \in L" /> で成り立つことは、<InlineMath math="v = -\nabla f(x^{*})" /> が、法錐の定義 <InlineMath math="v^{\top} (d - 0) \le 0" /> を満たすことなので、<InlineMath math="-\nabla f(x^{*}) \in N_L(0)" /> である。</p>
                <p className="mt-2">したがって、<InlineMath math="\lambda_i \ge 0" />（<InlineMath math="i \in \mathcal{A}" />）と、<InlineMath math="\mu_j^{+}, \mu_j^{-} \ge 0" /> で、次が成り立つ。</p>
                <BlockMath math="-\nabla f(x^{*}) = \sum_{i \in \mathcal{A}} \lambda_i \nabla g_i(x^{*}) + \sum_{j} (\mu_j^{+} - \mu_j^{-}) \nabla h_j(x^{*})" />
                <p className="mt-2">有効でない <InlineMath math="i" /> では <InlineMath math="\lambda_i = 0" />、<InlineMath math="\mu_j = \mu_j^{+} - \mu_j^{-}" /> とおけば、(1) 〜 (4) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">前提の <InlineMath math="T_C = L" /> を除けば、KKT 条件が最小点で成り立つとは限りません。この前提を保証する条件は、次の節で調べます。ここでは、前提が成り立つ典型的な例で、必要条件が成り立つことを確かめます。</p>

            <ContentBox type="example" title="Example 6.3-2 (円板上の最小点)">
                <p>Example 6.2-1 の問題の最小点 <InlineMath math="x^{*} = (-1, -1)" /> では、<InlineMath math="\nabla f = (1, 1)" />、<InlineMath math="\nabla g = (-2, -2)" /> で、<InlineMath math="\nabla f + \lambda \nabla g = 0" /> を満たす <InlineMath math="\lambda = 1/2 \ge 0" /> がある。<InlineMath math="g(x^{*}) = 0" /> なので相補性も成り立ち、KKT 点である。この点では <InlineMath math="\nabla g \ne 0" /> で、<InlineMath math="T_C = L" />（Example 6.2-2 と同様）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">KKT 条件の意味</h2>

            <p className="leading-relaxed">線形計画問題の KKT 条件は、第3章の双対性の結果と、一致します。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (線形計画の KKT 条件)">
                <p>標準形の LP <InlineMath math="\min \{ c^{\top} x \mid A x = b, \ x \ge 0 \}" /> について、<InlineMath math="x" /> と乗数が KKT 条件を満たすことは、<InlineMath math="x" /> が (P) の実行可能解で、<InlineMath math="y = -\mu" /> が (D) の実行可能解で、相補スラック条件 <InlineMath math="x_j (c_j - a_j^{\top} y) = 0" /> が成り立つことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>制約を <InlineMath math="g_j(x) = -x_j \le 0" />、<InlineMath math="h(x) = A x - b = 0" /> とする。定常性は、<InlineMath math="c - \lambda + A^{\top} \mu = 0" />、すなわち <InlineMath math="\lambda = c + A^{\top} \mu = c - A^{\top} y" /> である。双対実行可能性 <InlineMath math="\lambda \ge 0" /> は <InlineMath math="A^{\top} y \le c" /> で、(D) の制約である。相補性 <InlineMath math="\lambda_j (-x_j) = 0" /> は、<InlineMath math="x_j (c_j - a_j^{\top} y) = 0" /> である。主実行可能性は、<InlineMath math="A x = b" />、<InlineMath math="x \ge 0" /> である。したがって、2 つの条件は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第3章の生産計画の問題で、この対応を確かめます。</p>

            <ContentBox type="example" title="Example 6.3-3 (生産計画の KKT 点)">
                <p>Example 3.1-1 の標準形の LP の最適解 <InlineMath math="x^{*} = (2, 3, 0, 0)" /> と、双対最適解 <InlineMath math="y^{*} = (-3/2, -1/2)" /> では、<InlineMath math="\mu = -y^{*} = (3/2, 1/2)" />、<InlineMath math="\lambda = c - A^{\top} y^{*} = (0, 0, 3/2, 1/2)" /> で、<InlineMath math="\lambda \ge 0" /> かつ <InlineMath math="\lambda_j x^{*}_j = 0" /> である。Proposition 6.3-1 により、KKT 条件を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">KKT 条件の各条件の意味を、幾何的・経済的に整理します。</p>

            <ContentBox type="remark" title="KKT 条件の解釈">
                <p>定常性は、「<InlineMath math="-\nabla f" /> が、有効な制約の勾配の非負結合で表される」という幾何的な意味をもちます。目的関数が減る方向 <InlineMath math="-\nabla f" /> は、制約の外向きの法線の方向に向いていて、制約の壁に押し返されて、これ以上は動けません。乗数 <InlineMath math="\lambda_i" /> は、その壁が、押し返す力の大きさです。経済的には、<InlineMath math="\lambda_i" /> は、制約 <InlineMath math="g_i \le 0" /> を少し緩めたときの、最適値の改善率（影の価格）を表します。相補性は、使われていない資源（有効でない制約）の価格は 0 である、という意味です。KKT 条件は、1939 年にカルーシュが、1951 年にクーンとタッカーが、それぞれ独立に示しました。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、前提 <InlineMath math="T_C = L" /> を保証する、制約想定を調べます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>KKT 条件は、定常性、主実行可能性、双対実行可能性（<InlineMath math="\lambda \ge 0" />）、相補性（<InlineMath math="\lambda_i g_i = 0" />）の 4 つである。</li>
                    <li><InlineMath math="T_C = L" /> が成り立つとき、局所最小点は KKT 条件を満たす。証明は、多面体の法錐の表示（ファルカスの補題）による。</li>
                    <li>線形計画問題では、KKT 条件は、双対実行可能性と相補スラック条件に一致する。</li>
                    <li>乗数は、制約の影の価格で、有効でない制約の乗数は 0 である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
