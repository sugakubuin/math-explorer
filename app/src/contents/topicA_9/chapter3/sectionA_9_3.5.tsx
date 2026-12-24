import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA9d } from '../figures/Figures';

export default function RhsSensitivity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">LP の係数は、現実の問題では、測定誤差や計画の変更によって、少しずつ変わります。係数が変わるたびに、最初から解き直すのは無駄です。係数が、どの範囲で変わるまで、最適基底が変わらないか、そのとき最適値がどう変わるかを、最適基底の情報だけから知りたいという要求があります。これを<b>感度分析</b>（sensitivity analysis）といいます。</p>

            <p className="leading-relaxed">この節では、制約の右辺 <InlineMath math="b" /> が変わる場合を調べます。結果として、双対変数 <InlineMath math="y_i^{*}" /> が、右辺 <InlineMath math="b_i" /> を 1 だけ増やしたときの最適値の変化率（影の価格）であることが分かります。さらに、最適値を <InlineMath math="b" /> の関数と見たとき、それが凸な区分線形関数になることを示します。次の節では、目的関数の係数 <InlineMath math="c" /> が変わる場合を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最適基底が保たれる範囲</h2>

            <p className="leading-relaxed">基底 <InlineMath math="B" /> の縮小費用係数 <InlineMath math="\bar{c}_j = c_j - c_B^{\top} A_B^{-1} a_j" /> は、<InlineMath math="b" /> を含みません。したがって、<InlineMath math="b" /> が変わっても、基底実行可能性だけが保たれれば、最適性は保たれます。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (右辺の変化と最適基底)">
                <p>基底 <InlineMath math="B" /> は、右辺が <InlineMath math="b" /> のとき最適な基底（すべての <InlineMath math="\bar{c}_j \ge 0" />）とし、<InlineMath math="y^{*} = (A_B^{\top})^{-1} c_B" /> とする。右辺を <InlineMath math="b'" /> に取り替えたとき、次が成り立つ。</p>
                <BlockMath math="A_B^{-1} b' \ge 0 \implies B \text{ は } b' \text{ でも最適である}" />
                <p>このとき、最適値は <InlineMath math="v(b') = y^{*\top} b'" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x'_B = A_B^{-1} b' \ge 0" /> なので、<InlineMath math="B" /> は、右辺 <InlineMath math="b'" /> の基底実行可能解を与える。縮小費用係数は <InlineMath math="b" /> によらず、すべて 0 以上なので、Proposition 2.3-1 により、この基底実行可能解は最適である。最適値は <InlineMath math="c_B^{\top} A_B^{-1} b' = y^{*\top} b'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1 つの制約 <InlineMath math="b_i" /> だけを <InlineMath math="t" /> だけ変えた場合を考えます。<InlineMath math="A_B^{-1} (b + t e_i) \ge 0" /> は、<InlineMath math="t" /> についての連立不等式で、解は、0 を含む区間になります。この区間の中では、最適値が <InlineMath math="t" /> の 1 次関数になるので、その傾きに名前をつけます。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (影の価格)">
                <p>最適基底 <InlineMath math="B" /> について、<InlineMath math="A_B^{-1}(b + t e_i) \ge 0" /> を満たす <InlineMath math="t" /> の区間の中で、最適値は、次のように変化する。</p>
                <BlockMath math="v(b + t e_i) = v(b) + t \, y^{*}_i" />
                <p>この傾き <InlineMath math="y^{*}_i" /> を、第 <InlineMath math="i" /> 制約の<b>影の価格</b>（shadow price）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (生産計画の影の価格)">
                <p>Example 3.1-1 の最適基底 <InlineMath math="B = (1, 2)" /> で、<InlineMath math="A_B^{-1} = \begin{pmatrix} -1/2 & 1/2 \\ 3/4 & -1/4 \end{pmatrix}" />、<InlineMath math="y^{*} = (-3/2, -1/2)^{\top}" /> である。右辺を <InlineMath math="b = (8 + t, 12)" /> と変えると、次のとおりである。</p>
                <BlockMath math="A_B^{-1} b = \begin{pmatrix} 2 - t/2 \\ 3 + 3t/4 \end{pmatrix} \ge 0 \iff -4 \le t \le 4" />
                <p><InlineMath math="-4 \le t \le 4" /> の範囲では、最適値（最小化問題の値）は <InlineMath math="-18 - \tfrac{3}{2} t" />、すなわち、もとの最大化問題の利益は <InlineMath math="18 + \tfrac{3}{2} t" /> である。</p>
                <p className="mt-2">右辺を <InlineMath math="b = (8, 12 + t)" /> と変えると、<InlineMath math="A_B^{-1} b = (2 + t/2, \ 3 - t/4)^{\top} \ge 0" /> から、<InlineMath math="-4 \le t \le 12" /> で、利益は <InlineMath math="18 + \tfrac{1}{2} t" /> である。したがって、第 1 の資源の影の価格は <InlineMath math="3/2" />、第 2 の資源の影の価格は <InlineMath math="1/2" /> で、第 1 の資源を 1 単位増やすほうが、利益への寄与が大きい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最適値関数の形</h2>

            <p className="leading-relaxed">右辺 <InlineMath math="b" /> を動かしていくと、最適基底はいずれ変わります。そのたびに、影の価格も変わります。最適値を <InlineMath math="b" /> の関数として見ると、どのような形になるでしょうか。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (最適値関数の凸性と区分線形性)">
                <p>双対問題 (D) が実行可能であるとする。<InlineMath math="F = \{ A x \mid x \ge 0 \}" /> とし、<InlineMath math="b \in F" /> に対して、(P) の最適値を <InlineMath math="v(b)" /> とする。このとき、<InlineMath math="v" /> は <InlineMath math="F" /> 上で、凸な区分線形関数である。すなわち、<InlineMath math="F" /> は有限個の凸多面錐の和集合で、各錐の上で <InlineMath math="v" /> は線形であり、さらに、次が成り立つ。</p>
                <BlockMath math="v(\theta b + (1 - \theta) b') \le \theta v(b) + (1 - \theta) v(b') \quad (0 \le \theta \le 1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(D) が実行可能なので、弱双対定理により、<InlineMath math="b \in F" /> ならば (P) は実行可能で、下に有界である。Theorem 3.3-1 により、最適解があり、<InlineMath math="v(b)" /> は有限の値をとる。</p>
                <p className="mt-2">凸性：<InlineMath math="x" />、<InlineMath math="x'" /> を、それぞれ <InlineMath math="b" />、<InlineMath math="b'" /> に対する最適解とする。<InlineMath math="\theta x + (1 - \theta) x'" /> は、右辺 <InlineMath math="\theta b + (1 - \theta) b'" /> の実行可能解なので、最適値はその値以下である。したがって、上の不等式が成り立つ。</p>
                <p className="mt-2">区分線形性：縮小費用係数がすべて 0 以上になる基底（<InlineMath math="A" /> の基底全体の有限個の部分集合）を、<InlineMath math="B_1, \ldots, B_K" /> とする。各 <InlineMath math="B_k" /> について、錐 <InlineMath math="C_k = \{ b \mid A_{B_k}^{-1} b \ge 0 \}" /> の上で、Proposition 3.5-1 により <InlineMath math="v(b) = y_k^{\top} b" /> は線形である。任意の <InlineMath math="b \in F" /> には、最適な基底（Theorem 3.3-1 の証明）があり、それは、ある <InlineMath math="B_k" /> で、<InlineMath math="b \in C_k" /> である。よって、<InlineMath math="F = C_1 \cup \cdots \cup C_K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 3.5-1 の問題で、第 1 の資源の量 <InlineMath math="b_1" /> を 0 から増やしていったときの最適値を調べます。</p>

            <ContentBox type="example" title="Example 3.5-2 (第 1 の資源の量に対する利益の変化)">
                <p>Example 1.1-1 で、第 2 の資源を <InlineMath math="b_2 = 12" /> に固定し、第 1 の資源を <InlineMath math="b_1 \ge 0" /> とする。最大化問題の最適値 <InlineMath math="g(b_1)" /> は、次の区分線形関数である。</p>
                <BlockMath math="g(b_1) = \begin{cases} 3 b_1 & (0 \le b_1 \le 4) \\ 12 + \tfrac{3}{2} (b_1 - 4) & (4 \le b_1 \le 12) \\ 24 & (12 \le b_1) \end{cases}" />
                <p>中央の区間は、Example 3.5-1 で求めた範囲 <InlineMath math="-4 \le t \le 4" />、すなわち <InlineMath math="4 \le b_1 \le 12" /> と一致する。<InlineMath math="b_1 \le 4" /> では、第 2 の制約にゆとりがあり、<InlineMath math="x = (b_1, 0)" /> が最適で、利益は <InlineMath math="3 b_1" /> である。<InlineMath math="b_1 \ge 12" /> では、第 1 の制約が効かなくなり、<InlineMath math="x = (0, 6)" /> が最適で、利益は 24 のまま変わらない。傾き（影の価格）は、<InlineMath math="3, 3/2, 0" /> と、増やすほど小さくなる（最大化問題の最適値は凹関数になる）。</p>
            </ContentBox>

            <Figure label="Figure 3.5-1" caption={<>右辺 <InlineMath math="b_1" /> に対する最適値 <InlineMath math="g(b_1)" /> のグラフ。傾き（影の価格）は <InlineMath math="3" />、<InlineMath math="3/2" />、<InlineMath math="0" /> と、区間ごとに小さくなる。</>}>
                <FigA9d />
            </Figure>

            <p className="leading-relaxed">影の価格を使うときの注意点を補足します。</p>

            <ContentBox type="remark" title="影の価格の適用範囲と退化">
                <p>影の価格は、右辺の変化が、最適基底が変わらない範囲に収まっているときだけ、最適値の変化率として正しい値です。範囲を超えると、傾きが変わります（Example 3.5-2 の 3 つの区間）。また、最適解が退化していると、同じ最適解に対応する基底が複数あり、双対問題の最適解が一意でなくなります。このとき、右辺を増やす場合と減らす場合で、変化率が異なります（片側微分が異なる）。LP のソフトウェアが出力する「許容増加量・許容減少量」は、この範囲 <InlineMath math="t" /> を示すものです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、目的関数の係数 <InlineMath math="c" /> が変わる場合を調べます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>縮小費用係数は <InlineMath math="b" /> によらないので、<InlineMath math="A_B^{-1} b' \ge 0" /> である限り、基底 <InlineMath math="B" /> は最適で、最適値は <InlineMath math="y^{*\top} b'" /> である。</li>
                    <li>双対変数 <InlineMath math="y_i^{*}" /> は、第 <InlineMath math="i" /> 制約の影の価格で、<InlineMath math="b_i" /> が最適基底を保つ範囲で動くときの、最適値の変化率である。</li>
                    <li>最適値 <InlineMath math="v(b)" /> は、<InlineMath math="b" /> の凸な区分線形関数である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
