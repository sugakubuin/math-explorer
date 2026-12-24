import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ObjectiveSensitivity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、制約の右辺 <InlineMath math="b" /> が変わる場合を調べました。このとき、最適基底の実行可能性が問題になり、縮小費用係数は変わりませんでした。この節では、目的関数の係数 <InlineMath math="c" /> が変わる場合を調べます。今度は、基底実行可能解 <InlineMath math="x^{B}" /> はそのままで、縮小費用係数が変わるので、最適性が保たれるかどうかが問題になります。</p>

            <p className="leading-relaxed">1 つの係数 <InlineMath math="c_k" /> を変えたとき、最適基底が変わらない範囲を、縮小費用係数の符号から求めます。係数が、基底変数のものか、非基底変数のものかで、様子が異なります。最後に、最適値が <InlineMath math="c" /> の関数として、凹な区分線形関数になることを示し、前の節の結果と対にします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最適基底が保たれる係数の範囲</h2>

            <p className="leading-relaxed">最適基底 <InlineMath math="B" /> について、<InlineMath math="T = A_B^{-1} A" /> の第 <InlineMath math="j" /> 列を <InlineMath math="u_j = A_B^{-1} a_j" /> と書きます。係数 <InlineMath math="c_k" /> を <InlineMath math="c_k + \delta" /> に変えたとき、新しい縮小費用係数を調べます。</p>

            <ContentBox type="proposition" title="Proposition 3.6-1 (目的関数の係数の変化)">
                <p>基底 <InlineMath math="B" /> は、係数 <InlineMath math="c" /> で最適な基底（すべての <InlineMath math="\bar{c}_j \ge 0" />）とする。<InlineMath math="c_k" /> を <InlineMath math="c_k + \delta" /> に変えたとき、<InlineMath math="B" /> が最適であり続けるための必要十分条件は、次のとおりである。</p>
                <p>(1) <InlineMath math="k \notin B" />（非基底変数）のとき：</p>
                <BlockMath math="\delta \ge -\bar{c}_k" />
                <p>(2) <InlineMath math="k = b_r \in B" />（基底の第 <InlineMath math="r" /> 番目）のとき、すべての <InlineMath math="j \notin B" /> について：</p>
                <BlockMath math="\bar{c}_j - \delta \, (u_j)_r \ge 0" />
                <p>ここで <InlineMath math="(u_j)_r" /> は、<InlineMath math="u_j" /> の第 <InlineMath math="r" /> 成分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ここでは、基底 <InlineMath math="B" /> が最適であるとは、基底実行可能であり、縮小費用係数がすべて 0 以上であることとする（このとき Proposition 2.3-1 により、基底実行可能解は最適である）。基底実行可能性は <InlineMath math="c" /> によらないので、条件は、新しい縮小費用係数がすべて 0 以上であることと同値である。</p>
                <p className="mt-2">(1) <InlineMath math="c_B" /> は変わらないので、<InlineMath math="\bar{c}_j" /> のうち変わるのは、<InlineMath math="j = k" /> の <InlineMath math="\bar{c}_k + \delta" /> だけである。</p>
                <p className="mt-2">(2) <InlineMath math="c_B" /> の第 <InlineMath math="r" /> 成分が <InlineMath math="\delta" /> だけ増えるので、非基底の <InlineMath math="j" /> について、<InlineMath math="\bar{c}_j = c_j - c_B^{\top} u_j" /> は、<InlineMath math="\delta (u_j)_r" /> だけ減る。基底の変数の縮小費用係数は、常に 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(2) の条件は、<InlineMath math="(u_j)_r" /> の符号によって、<InlineMath math="\delta" /> の上限か下限を与えます。<InlineMath math="(u_j)_r > 0" /> ならば <InlineMath math="\delta \le \bar{c}_j / (u_j)_r" />、<InlineMath math="(u_j)_r < 0" /> ならば <InlineMath math="\delta \ge \bar{c}_j / (u_j)_r" /> で、<InlineMath math="(u_j)_r = 0" /> ならば制限はありません。Example 3.1-1 の問題で、実際に計算します。</p>

            <ContentBox type="example" title="Example 3.6-1 (生産計画の利益係数)">
                <p>最適基底 <InlineMath math="B = (1, 2)" /> で、<InlineMath math="A_B^{-1} A" /> の非基底の列は、第 3 列が <InlineMath math="u_3 = (-1/2, 3/4)^{\top}" />、第 4 列が <InlineMath math="u_4 = (1/2, -1/4)^{\top}" /> で、<InlineMath math="\bar{c}_3 = 3/2" />、<InlineMath math="\bar{c}_4 = 1/2" /> である（最小化問題の係数 <InlineMath math="c = (-3, -4, 0, 0)" />）。</p>
                <p className="mt-2"><InlineMath math="c_1 = -3" /> を <InlineMath math="-3 + \delta" /> に変える（<InlineMath math="r = 1" />）と、条件は <InlineMath math="3/2 - \delta (-1/2) \ge 0" /> と <InlineMath math="1/2 - \delta (1/2) \ge 0" /> で、<InlineMath math="-3 \le \delta \le 1" /> となる。もとの最大化問題の係数 <InlineMath math="3 - \delta" /> では、<InlineMath math="2 \le 3 - \delta \le 6" /> である。</p>
                <p className="mt-2"><InlineMath math="c_2 = -4" /> を <InlineMath math="-4 + \delta" /> に変える（<InlineMath math="r = 2" />）と、条件は <InlineMath math="3/2 - \delta (3/4) \ge 0" /> と <InlineMath math="1/2 - \delta (-1/4) \ge 0" /> で、<InlineMath math="-2 \le \delta \le 2" /> となる。もとの最大化問題の係数 <InlineMath math="4 - \delta" /> では、<InlineMath math="2 \le 4 - \delta \le 6" /> である。</p>
                <p className="mt-2">これは、等高線の傾きが、2 本の制約の傾きの間にある間は、頂点 <InlineMath math="(2, 3)" /> が最適のままであることに対応している。</p>
            </ContentBox>

            <p className="leading-relaxed">範囲を超えて係数を変えると、新しい基底が最適になります。たとえば、利益の係数 <InlineMath math="3" /> を 6 より大きくすると、最適解は <InlineMath math="(4, 0)" /> に移ります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最適値の係数への依存性</h2>

            <p className="leading-relaxed">係数 <InlineMath math="c" /> 全体を動かしたとき、最適値がどのような関数になるかも、前の節と対にして調べられます。右辺 <InlineMath math="b" /> に対する最適値は凸でした。係数 <InlineMath math="c" /> に対する最適値は、凹になります。</p>

            <ContentBox type="theorem" title="Theorem 3.6-1 (最適値の c への依存性)">
                <p><InlineMath math="b \in F = \{ A x \mid x \ge 0 \}" /> を固定する。係数 <InlineMath math="c" /> に対して (P) が有界のとき、最適値を <InlineMath math="w(c)" /> とし、その定義域を <InlineMath math="W" /> とする。このとき、<InlineMath math="W" /> は凸集合で、<InlineMath math="w" /> は <InlineMath math="W" /> 上の凹関数であり、区分線形である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実行可能領域の基底実行可能解（有限個）を <InlineMath math="x^{1}, \ldots, x^{N}" /> とする。<InlineMath math="c \in W" /> のとき、Theorem 2.3-2 により、基底実行可能解のなかに最適解があるので、次が成り立つ。</p>
                <BlockMath math="w(c) = \min_{1 \le i \le N} c^{\top} x^{i}" />
                <p className="mt-2">各 <InlineMath math="c^{\top} x^{i}" /> は <InlineMath math="c" /> の 1 次関数である。有限個の 1 次関数の最小は、凹な区分線形関数である。実際、<InlineMath math="c, c' \in W" />、<InlineMath math="0 \le \theta \le 1" /> に対し、<InlineMath math="(\theta c + (1 - \theta) c')^{\top} x^{i} = \theta c^{\top} x^{i} + (1 - \theta) c'^{\top} x^{i} \ge \theta w(c) + (1 - \theta) w(c')" /> なので、最小をとっても同じ不等式が成り立つ。この右辺は有限なので、<InlineMath math="\theta c + (1 - \theta) c' \in W" /> でもあり、<InlineMath math="W" /> は凸集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、Example 3.6-1 の利益の係数について、具体的に見ることができます。</p>

            <ContentBox type="example" title="Example 3.6-2 (利益係数に対する最適値の変化)">
                <p>Example 1.1-1 で、利益の式を <InlineMath math="a x_1 + 4 x_2" />（<InlineMath math="a \ge 0" />）に変える。頂点 <InlineMath math="(0, 4)" />、<InlineMath math="(2, 3)" />、<InlineMath math="(4, 0)" /> での利益は、それぞれ <InlineMath math="16" />、<InlineMath math="2a + 12" />、<InlineMath math="4a" /> である。最適値は、この 3 つのうち最大のものである。<InlineMath math="a \le 2" /> では <InlineMath math="16" />、<InlineMath math="2 \le a \le 6" /> では <InlineMath math="2a + 12" />、<InlineMath math="a \ge 6" /> では <InlineMath math="4a" /> となる。傾き（最適解の <InlineMath math="x_1" />）は <InlineMath math="0, 2, 4" /> と増え、最大化問題の最適値は <InlineMath math="a" /> の凸関数になる（最小化問題では凹関数である）。</p>
            </ContentBox>

            <p className="leading-relaxed">感度分析を実際に使うときの留意点をまとめます。</p>

            <ContentBox type="remark" title="複数の係数が同時に変わるとき">
                <p>1 つの係数だけを動かす分析は、他の係数が固定されているときの範囲です。複数の係数が同時に変わるときは、それぞれの許容範囲に収まっていても、最適基底が変わる可能性があります。簡単な十分条件として、それぞれの変化量が、許容範囲の限界値に対する割合で表され、その割合の合計が 1 以下ならば、最適基底は保たれる、という「100 パーセント規則」が知られています。また、Theorem 3.5-1 と Theorem 3.6-1 は、第5章で扱う凸関数の最初の例になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでで、LP の理論が、双対性を軸に揃いました。次の章では、変数が整数であるという制約を加えると、どのような問題が起こるかを調べます。</p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非基底変数の係数 <InlineMath math="c_k" /> は、<InlineMath math="\delta \ge -\bar{c}_k" /> の範囲で、最適基底が保たれる。</li>
                    <li>基底変数の係数は、非基底の <InlineMath math="j" /> について、<InlineMath math="\bar{c}_j - \delta (u_j)_r \ge 0" /> となる範囲で、最適基底が保たれる。</li>
                    <li>最適値は、<InlineMath math="b" /> の凸な区分線形関数であり、<InlineMath math="c" /> の凹な区分線形関数である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
