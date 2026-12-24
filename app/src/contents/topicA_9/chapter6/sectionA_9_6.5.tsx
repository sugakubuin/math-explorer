import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function KktSufficiencyConvex() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の 3 つの節では、KKT 条件が、局所最小点の必要条件であることを調べました。必要条件を満たす点は、最小点の候補にすぎず、最小点とは限りません。たとえば、制約のない関数 <InlineMath math="f(x) = -x^2" /> の <InlineMath math="x = 0" /> では、勾配が 0 ですが、これは最大点です。</p>

            <p className="leading-relaxed">しかし、凸最適化問題では、状況が変わります。この節では、目的関数と不等式制約が凸関数で、等式制約が 1 次関数である問題では、KKT 条件が、最小点であるための十分条件にもなることを証明します。さらに、スレーターの条件のもとでは、KKT 条件が必要十分になります。また、ラグランジュ双対問題を定義し、KKT 点では、主問題と双対問題の最適値が一致する（双対ギャップが 0 である）ことを示します。線形計画の強双対定理の、非線形計画への拡張です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">KKT 条件の十分性</h2>

            <ContentBox type="definition" title="Definition 6.5-1 (凸計画問題)">
                <p>Definition 6.2-1 の問題で、<InlineMath math="f" /> と <InlineMath math="g_1, \ldots, g_m" /> が凸関数、<InlineMath math="h_1, \ldots, h_p" /> が 1 次関数（アフィン関数）であるとき、これを<b>凸計画問題</b>という。このとき、実行可能領域は凸集合である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (凸計画問題の例)">
                <p><InlineMath math="\min \{ x_1^2 + 2 x_2^2 \mid 1 - x_1 - x_2 \le 0 \}" /> は、目的関数が凸（ヘッセ行列 <InlineMath math="\operatorname{diag}(2, 4)" /> が正定値）で、制約が 1 次関数なので、凸計画問題である。線形計画問題も、凸計画問題である。</p>
            </ContentBox>

            <p className="leading-relaxed">凸計画問題では、KKT 条件を満たす点が、そのまま最小点になります。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (KKT 条件の十分性)">
                <p>凸計画問題で、<InlineMath math="x^{*}" /> と乗数 <InlineMath math="(\lambda, \mu)" /> が KKT 条件を満たすならば、<InlineMath math="x^{*}" /> は大域的な最小点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実行可能な任意の <InlineMath math="x" /> をとる。Theorem 5.2-2 により、<InlineMath math="f(x) \ge f(x^{*}) + \nabla f(x^{*})^{\top} (x - x^{*})" /> である。定常性により、<InlineMath math="\nabla f(x^{*})" /> を、制約の勾配で置き換えると、次を得る。</p>
                <BlockMath math="\begin{aligned} f(x) \ge{} & f(x^{*}) - \sum_i \lambda_i \nabla g_i(x^{*})^{\top} (x - x^{*}) \\ & - \sum_j \mu_j \nabla h_j^{\top} (x - x^{*}) \end{aligned}" />
                <p className="mt-2"><InlineMath math="h_j" /> は 1 次関数なので、<InlineMath math="\nabla h_j^{\top} (x - x^{*}) = h_j(x) - h_j(x^{*}) = 0" /> である。<InlineMath math="g_i" /> は凸なので、Theorem 5.2-2 から <InlineMath math="\nabla g_i(x^{*})^{\top} (x - x^{*}) \le g_i(x) - g_i(x^{*})" /> で、<InlineMath math="\lambda_i \ge 0" /> を掛けて、相補性 <InlineMath math="\lambda_i g_i(x^{*}) = 0" /> を使うと、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} -\lambda_i \nabla g_i(x^{*})^{\top} (x - x^{*}) &\ge -\lambda_i g_i(x) + \lambda_i g_i(x^{*}) \\ &= -\lambda_i g_i(x) \ge 0 \end{aligned}" />
                <p className="mt-2">最後の不等号は、<InlineMath math="g_i(x) \le 0" />、<InlineMath math="\lambda_i \ge 0" /> による。したがって、<InlineMath math="f(x) \ge f(x^{*})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、具体的な凸計画問題に使ってみます。</p>

            <ContentBox type="example" title="Example 6.5-2 (KKT 条件による最小点)">
                <p>Example 6.5-1 の問題の KKT 条件は、<InlineMath math="2 x_1 - \lambda = 0" />、<InlineMath math="4 x_2 - \lambda = 0" />、<InlineMath math="\lambda \ge 0" />、<InlineMath math="\lambda (1 - x_1 - x_2) = 0" /> である。<InlineMath math="\lambda = 0" /> ならば <InlineMath math="x = 0" /> で実行可能でないので、<InlineMath math="\lambda > 0" /> で、<InlineMath math="x_1 = \lambda / 2" />、<InlineMath math="x_2 = \lambda / 4" />、<InlineMath math="x_1 + x_2 = 1" /> から <InlineMath math="\lambda = 4/3" />、<InlineMath math="x^{*} = (2/3, 1/3)" /> である。Theorem 6.5-1 により、これは大域的な最小点で、最小値は <InlineMath math="4/9 + 2/9 = 2/3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">凸でない問題では、KKT 点は、最小点とは限りません。凸性が必要であることを、反例で確かめます。</p>

            <ContentBox type="example" title="Example 6.5-3 (凸性が必要な例)">
                <p><InlineMath math="\min \{ -x^2 \mid -1 \le x \le 1 \}" /> では、<InlineMath math="x = 0" /> は、有効な制約がなく、<InlineMath math="f'(0) = 0" /> なので、<InlineMath math="\lambda = 0" /> で KKT 条件を満たす。しかし、<InlineMath math="f(0) = 0 > f(\pm 1) = -1" /> で、最小点ではない。目的関数が凸でないので、Theorem 6.5-1 は適用できない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラグランジュ双対性</h2>

            <p className="leading-relaxed">第3章で、LP の主問題と双対問題を調べました。同じ考え方を、一般の問題に広げます。ラグランジュ関数を、<InlineMath math="x" /> について最小化した値は、乗数 <InlineMath math="\lambda \ge 0" /> のもとで、最適値の下界になります。</p>

            <ContentBox type="definition" title="Definition 6.5-2 (ラグランジュ双対問題)">
                <p>Definition 6.3-1 のラグランジュ関数に対し、次の関数を<b>ラグランジュ双対関数</b>という。</p>
                <BlockMath math="q(\lambda, \mu) = \inf_{x} L(x, \lambda, \mu)" />
                <p>次の問題を、もとの問題（主問題）の<b>ラグランジュ双対問題</b>という。</p>
                <BlockMath math="\text{maximize } q(\lambda, \mu) \quad \text{subject to } \lambda \ge 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-4 (双対関数の計算)">
                <p>Example 6.5-1 の問題の双対関数は、<InlineMath math="\displaystyle q(\lambda) = \inf_x \{ x_1^2 + 2 x_2^2 + \lambda (1 - x_1 - x_2) \}" /> である。凸な 2 次関数の最小点は、<InlineMath math="x_1 = \lambda / 2" />、<InlineMath math="x_2 = \lambda / 4" /> で、次を得る。</p>
                <BlockMath math="q(\lambda) = \lambda - \frac{3}{8} \lambda^2" />
                <p><InlineMath math="q" /> は <InlineMath math="\lambda = 4/3" /> で最大値 <InlineMath math="4/3 - 2/3 = 2/3" /> をとり、これは、Example 6.5-2 の主問題の最小値に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">双対関数の値は、実行可能な <InlineMath math="x" /> では <InlineMath math="L(x, \lambda, \mu) \le f(x)" /> なので、常に最適値以下です（弱双対性）。凸計画問題の KKT 点では、等号が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (KKT 点の双対ギャップ)">
                <p>凸計画問題で、<InlineMath math="x^{*}" /> と乗数 <InlineMath math="(\lambda, \mu)" /> が KKT 条件を満たすならば、<InlineMath math="(\lambda, \mu)" /> はラグランジュ双対問題の最適解で、次が成り立つ。</p>
                <BlockMath math="q(\lambda, \mu) = f(x^{*})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda \ge 0" /> なので、<InlineMath math="x \mapsto L(x, \lambda, \mu)" /> は、凸関数 <InlineMath math="f" />、<InlineMath math="g_i" />（係数 <InlineMath math="\lambda_i \ge 0" />）と、1 次関数 <InlineMath math="h_j" /> の和で、凸関数である。定常性により <InlineMath math="\nabla_x L(x^{*}, \lambda, \mu) = 0" /> なので、Theorem 5.4-1 により、<InlineMath math="x^{*}" /> は <InlineMath math="L(\cdot, \lambda, \mu)" /> の最小点である。したがって、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} q(\lambda, \mu) &= L(x^{*}, \lambda, \mu) \\ &= f(x^{*}) + \sum_i \lambda_i g_i(x^{*}) + \sum_j \mu_j h_j(x^{*}) \\ &= f(x^{*}) \end{aligned}" />
                <p className="mt-2">最後の等号は、相補性 <InlineMath math="\lambda_i g_i(x^{*}) = 0" /> と <InlineMath math="h_j(x^{*}) = 0" /> による。任意の <InlineMath math="\lambda' \ge 0" /> と <InlineMath math="\mu'" /> について、<InlineMath math="q(\lambda', \mu') \le L(x^{*}, \lambda', \mu') \le f(x^{*})" /> なので、<InlineMath math="(\lambda, \mu)" /> は双対問題の最適解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">必要性と十分性を合わせて、凸計画問題で、KKT 条件が最小点の特徴づけになる場合をまとめます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-3 (スレーターの条件のもとでの特徴づけ)">
                <p>凸計画問題に、すべての <InlineMath math="g_i(\hat{x}) < 0" />、<InlineMath math="h_j(\hat{x}) = 0" /> を満たす点 <InlineMath math="\hat{x}" />（スレーターの条件）が存在するとする。このとき、実行可能な点 <InlineMath math="x^{*}" /> が最小点であることは、<InlineMath math="x^{*}" /> が、適当な乗数のもとで KKT 条件を満たすことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性は、Theorem 6.5-1 による。必要性：<InlineMath math="x^{*}" /> が最小点ならば、局所最小点でもある。凸性から、<InlineMath math="d_0 = \hat{x} - x^{*}" /> は、有効な <InlineMath math="g_i" /> で <InlineMath math="\nabla g_i(x^{*})^{\top} d_0 \le g_i(\hat{x}) - g_i(x^{*}) = g_i(\hat{x}) < 0" />、<InlineMath math="h_j" /> が 1 次関数なので <InlineMath math="\nabla h_j^{\top} d_0 = h_j(\hat{x}) - h_j(x^{*}) = 0" /> を満たす。したがって、Theorem 6.4-1 (b) により <InlineMath math="T_C = L" /> で、Theorem 6.3-1 により、KKT 条件を満たす乗数が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">凸最適化と双対性の関係について、補足します。</p>

            <ContentBox type="remark" title="双対性の一般論へ">
                <p>Theorem 6.5-2 は、凸計画問題で、KKT 点があれば、双対ギャップが 0 であることを示しています。線形計画問題では、Proposition 6.3-1 により、これは、強双対定理（Theorem 3.3-1）に当たります。スレーターの条件があれば、Theorem 6.5-3 により、最小点には必ず乗数が存在するので、双対ギャップは 0 です。第10章では、この双対性を、錐計画問題という、さらに一般の枠組みで扱います。また、KKT 条件は、第7章以降の算法の停止条件としても使われます。近似的に KKT 条件を満たす点で、計算を打ち切ります。</p>
            </ContentBox>

            <p className="leading-relaxed">第6章では、制約付き問題の最適性の条件を調べました。次の章からは、最適解を実際に求める算法に移り、まず、勾配だけを使う一階法を調べます。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>凸計画問題では、KKT 条件を満たす点は、大域的な最小点である。凸性がないと、KKT 点は最小点とは限らない。</li>
                    <li>ラグランジュ双対関数 <InlineMath math="\displaystyle q(\lambda, \mu) = \inf_x L" /> は、最適値の下界を与える。KKT 点では、双対ギャップは 0 である。</li>
                    <li>スレーターの条件のもとでは、最小点であることと、KKT 条件を満たすことは同値である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
