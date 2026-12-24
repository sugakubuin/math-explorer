import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ComplementarySlackness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">強双対定理は、最適な主解と双対解で、双対ギャップが 0 になることを述べます。弱双対定理の証明で、ギャップが、非負の項の和として書けることを見ました。したがって、ギャップが 0 になるのは、その和の各項が 0 になるときです。この観察が、相補スラック条件です。</p>

            <p className="leading-relaxed">相補スラック条件は、最適性の必要十分条件であり、主問題の変数が正ならば、双対問題の対応する制約は等号になる、という形で述べられます。この条件を使うと、主問題の最適解から双対解を復元することも、与えられた解が最適かどうかを判定することもできます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相補スラック条件</h2>

            <ContentBox type="theorem" title="Theorem 3.4-1 (相補スラック条件)">
                <p><InlineMath math="x" /> を (P) の実行可能解、<InlineMath math="y" /> を (D) の実行可能解とする。このとき、<InlineMath math="x" /> と <InlineMath math="y" /> がともに最適解であることと、すべての <InlineMath math="j = 1, \ldots, n" /> について次が成り立つことは同値である。</p>
                <BlockMath math="x_j \, (c_j - a_j^{\top} y) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>弱双対定理の証明（Theorem 3.2-1）から、双対ギャップは、次のように書ける。</p>
                <BlockMath math="c^{\top} x - b^{\top} y = \sum_{j=1}^{n} x_j \, (c_j - a_j^{\top} y)" />
                <p className="mt-2">各項は、<InlineMath math="x_j \ge 0" /> と <InlineMath math="c_j - a_j^{\top} y \ge 0" /> から、0 以上である。したがって、双対ギャップが 0 であることと、すべての項が 0 であることは同値である。</p>
                <p className="mt-2"><InlineMath math="x" />、<InlineMath math="y" /> がともに最適ならば、Theorem 3.3-1 により、最適値は等しく、双対ギャップは 0 になる。逆に、双対ギャップが 0 ならば、Corollary 3.2-1 (2) により、両方とも最適である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">条件の意味は、各 <InlineMath math="j" /> について、<InlineMath math="x_j > 0" /> ならば <InlineMath math="a_j^{\top} y = c_j" />（双対の制約が等号）であり、<InlineMath math="a_j^{\top} y < c_j" /> ならば <InlineMath math="x_j = 0" /> である、ということです。主問題の変数と双対問題の制約のうち、どちらか一方は、ゆとりがない（0 になる）という、相補的な関係です。</p>

            <ContentBox type="example" title="Example 3.4-1 (相補スラック条件の確認)">
                <p>Example 3.2-1 の最適な組 <InlineMath math="x^{*} = (2, 3, 0, 0)^{\top}" />、<InlineMath math="y^{*} = (-3/2, -1/2)^{\top}" /> では、<InlineMath math="c - A^{\top} y^{*} = (0, 0, 3/2, 1/2)^{\top}" /> である。<InlineMath math="x_1 = 2 > 0" /> と <InlineMath math="x_2 = 3 > 0" /> の対応する双対制約は、等号 <InlineMath math="(c - A^{\top} y^{*})_1 = (c - A^{\top} y^{*})_2 = 0" /> で、<InlineMath math="x_3 = x_4 = 0" /> の対応する双対制約にはゆとりがある。すべての積 <InlineMath math="x_j (c_j - a_j^{\top} y^{*})" /> は 0 になる。</p>
            </ContentBox>

            <p className="leading-relaxed">不等式の形の LP でも、同様の条件が成り立ちます。このとき、双対変数にも、相補性の条件が現れます。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (不等式形の相補スラック条件)">
                <p><InlineMath math="x" /> を <InlineMath math="\min \{ c^{\top} x \mid A x \ge b, \ x \ge 0 \}" /> の実行可能解、<InlineMath math="y" /> をその双対問題 <InlineMath math="\max \{ b^{\top} y \mid A^{\top} y \le c, \ y \ge 0 \}" /> の実行可能解とする。このとき、両方が最適解であることは、次の 2 つが成り立つことと同値である。</p>
                <BlockMath math="x_j \, (c_j - a_j^{\top} y) = 0, \qquad y_i \, (\alpha_i^{\top} x - b_i) = 0" />
                <p>ここで <InlineMath math="\alpha_i^{\top}" /> は <InlineMath math="A" /> の第 <InlineMath math="i" /> 行である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>余剰変数 <InlineMath math="s_i = \alpha_i^{\top} x - b_i \ge 0" /> を加えると、Proposition 3.1-1 (1) の証明のように、標準形の LP になる。余剰変数に対応する双対の制約は <InlineMath math="-y_i \le 0" /> で、そのゆとりは <InlineMath math="y_i" /> である。Theorem 3.4-1 を、この標準形に適用すると、主問題の変数 <InlineMath math="x_j" />、<InlineMath math="s_i" /> について、<InlineMath math="x_j (c_j - a_j^{\top} y) = 0" /> と <InlineMath math="s_i \, y_i = 0" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対解の復元と最適性の判定</h2>

            <p className="leading-relaxed">相補スラック条件を逆に使うと、主問題の最適解から、双対問題の最適解を復元できます。特に、基底実行可能解が非退化ならば、双対解は、ただ 1 つに定まります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (双対解の復元)">
                <p><InlineMath math="x^{*}" /> が (P) の最適な基底実行可能解で、基底 <InlineMath math="B" /> について非退化（<InlineMath math="x^{*}_j > 0, \ j \in B" />）ならば、(D) の最適解は、ただ 1 つ存在して、次で与えられる。</p>
                <BlockMath math="y^{*} = (A_B^{\top})^{-1} c_B" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>強双対定理により、(D) の最適解 <InlineMath math="y" /> が存在する。Theorem 3.4-1 により、<InlineMath math="j \in B" /> では <InlineMath math="x^{*}_j > 0" /> なので、<InlineMath math="a_j^{\top} y = c_j" />、すなわち <InlineMath math="A_B^{\top} y = c_B" /> である。<InlineMath math="A_B" /> は正則なので、<InlineMath math="y = (A_B^{\top})^{-1} c_B" /> がただ 1 つに定まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この復元を、小さい問題で実行します。</p>

            <ContentBox type="example" title="Example 3.4-2 (主解から双対解を求める)">
                <p>Example 2.4-2 の問題 <InlineMath math="\min \{ 2x_1 + 3x_2 \mid x_1 + x_2 \ge 2, \ x_1 + 3x_2 \ge 3, \ x \ge 0 \}" /> の最適解 <InlineMath math="x^{*} = (3/2, 1/2)^{\top}" /> では、<InlineMath math="x_1, x_2 > 0" /> である。Corollary 3.4-1 により、双対問題の第 1、第 2 の制約は、等号である。</p>
                <BlockMath math="y_1 + y_2 = 2, \qquad y_1 + 3y_2 = 3" />
                <p>これを解いて <InlineMath math="y = (3/2, 1/2)" /> を得る。<InlineMath math="y \ge 0" /> で、値 <InlineMath math="2 \cdot 3/2 + 3 \cdot 1/2 = 9/2" /> は、主問題の最適値と等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">相補スラック条件は、与えられた解が最適でないことを示すためにも使えます。</p>

            <ContentBox type="example" title="Example 3.4-3 (最適でないことの判定)">
                <p>同じ問題で、実行可能解 <InlineMath math="x = (0, 2)^{\top}" /> を考える。1 本目の制約は <InlineMath math="x_1 + x_2 = 2" /> で等号、2 本目は <InlineMath math="x_1 + 3x_2 = 6 > 3" /> でゆとりがある。もし <InlineMath math="x" /> が最適ならば、Corollary 3.4-1 により、<InlineMath math="y_2 = 0" /> で、<InlineMath math="x_2 > 0" /> から、双対の第 2 の制約は等号 <InlineMath math="y_1 + 3 y_2 = 3" /> となり、<InlineMath math="y = (3, 0)" /> である。ところが、第 1 の制約 <InlineMath math="y_1 + y_2 \le 2" /> に、<InlineMath math="3 \le 2" /> となって反する。したがって、<InlineMath math="x = (0, 2)^{\top}" /> は最適でない（実際、目的関数の値は 6 で、最適値 <InlineMath math="9/2" /> より大きい）。</p>
            </ContentBox>

            <p className="leading-relaxed">相補スラック条件は、ゲーム理論とも深く結びついています。</p>

            <ContentBox type="remark" title="ゼロ和ゲームと双対性">
                <p>2 人ゼロ和ゲームでは、行を選ぶプレイヤーが、行列 <InlineMath math="M" /> の利得を最大にしたく、列を選ぶプレイヤーが最小にしたいと考えます。各プレイヤーが確率的に手を選ぶ混合戦略で、最悪の場合の利得を最大化する問題は、LP になり、2 人の問題は、互いに双対になります。強双対定理は、両者の最適値が一致するという、フォン・ノイマンのミニマックス定理（1928 年）を、LP の言葉で証明します。また、強相補性（ゴールドマンとタッカー）とよばれる、相補スラック条件の強い形（各 <InlineMath math="j" /> について、<InlineMath math="x_j" /> か <InlineMath math="c_j - a_j^{\top} y" /> の、どちらか一方が正になる最適解の組が存在する）も知られており、内点法の解析（第9章）で使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節からは、最適解が、問題のデータの変化に、どのように依存するかを調べる、感度分析に進みます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>相補スラック条件：実行可能な <InlineMath math="x" />、<InlineMath math="y" /> がともに最適であることと、すべての <InlineMath math="j" /> で <InlineMath math="x_j (c_j - a_j^{\top} y) = 0" /> となることは同値である。</li>
                    <li>主問題の変数が正ならば双対の制約は等号で、双対の制約にゆとりがあれば主問題の変数は 0 である。</li>
                    <li>非退化な最適基底実行可能解から、双対の最適解は、<InlineMath math="y^{*} = (A_B^{\top})^{-1} c_B" /> と一意に求まる。</li>
                    <li>相補スラック条件は、与えられた解が最適でないことの判定にも使える。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
