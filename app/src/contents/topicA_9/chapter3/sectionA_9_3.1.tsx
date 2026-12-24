import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DualProblemDerivation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">Example 1.4-1 では、Example 1.1-1 の目的関数 <InlineMath math="3x_1 + 4x_2" /> が 18 以下であることを、2 本の制約に、係数 <InlineMath math="3/2" /> と <InlineMath math="1/2" /> をかけて足し合わせることで示しました。そして、単体法が停止したとき、縮小費用係数 <InlineMath math="3/2" />、<InlineMath math="1/2" /> として、同じ数が現れました（Example 2.3-1）。これは偶然ではありません。</p>

            <p className="leading-relaxed">この章では、LP に、もう 1 つの LP を対応させます。制約に係数をかけて足し合わせ、目的関数の最良の下界（最大化問題ならば上界）を与えるような係数を探す問題が、双対問題です。この節では、双対問題を導き、いろいろな形の LP に対して、双対問題がどのような形になるかを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対問題の導出</h2>

            <p className="leading-relaxed">標準形の LP を、次のように書きます。</p>
            <BlockMath math="\text{(P)} \quad \text{minimize } c^{\top} x \quad \text{subject to } A x = b, \ x \ge 0" />
            <p className="leading-relaxed">実行可能な <InlineMath math="x" /> について、<InlineMath math="A x = b" /> の各等式に、符号を問わない係数 <InlineMath math="y_1, \ldots, y_m" /> をかけて足すと、<InlineMath math="y^{\top} A x = y^{\top} b" /> が成り立ちます。もし、すべての <InlineMath math="j" /> について <InlineMath math="a_j^{\top} y \le c_j" /> が成り立てば、<InlineMath math="x \ge 0" /> から、次の不等式が従います。</p>
            <BlockMath math="c^{\top} x \ge (A^{\top} y)^{\top} x = y^{\top} A x = b^{\top} y" />
            <p className="leading-relaxed">すなわち、<InlineMath math="b^{\top} y" /> は、目的関数の下界です。この下界のうち、最大のものを求める問題が、次の双対問題です。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (双対問題)">
                <p>標準形の LP (P) に対して、次の LP (D) を、(P) の<b>双対問題</b>（dual problem）という。このとき、もとの (P) を<b>主問題</b>（primal problem）という。</p>
                <BlockMath math="\text{(D)} \quad \text{maximize } b^{\top} y \quad \text{subject to } A^{\top} y \le c" />
                <p>変数 <InlineMath math="y \in \mathbb{R}^m" /> を<b>双対変数</b>といい、符号の制約はない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (生産計画の双対問題)">
                <p>Example 1.1-1 の問題（<InlineMath math="3x_1 + 4x_2" /> の最大化）を、<InlineMath math="-3x_1 - 4x_2" /> の最小化と、2 本の制約 <InlineMath math="x_1 + 2x_2 \le 8" />、<InlineMath math="3x_1 + 2x_2 \le 12" /> のスラック変数 <InlineMath math="x_3, x_4" /> を用いた標準形で書く。<InlineMath math="c = (-3, -4, 0, 0)^{\top}" />、<InlineMath math="b = (8, 12)^{\top}" /> である。双対問題 (D) は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} \text{maximize} \quad & 8y_1 + 12y_2 \\ \text{subject to} \quad & y_1 + 3y_2 \le -3, \quad 2y_1 + 2y_2 \le -4 \\ & y_1 \le 0, \quad y_2 \le 0 \end{aligned}" />
                <p>ここで <InlineMath math="z = -y" /> とおくと、これは、<InlineMath math="8z_1 + 12z_2" /> の最小化で、制約は <InlineMath math="z_1 + 3z_2 \ge 3" />、<InlineMath math="2z_1 + 2z_2 \ge 4" />、<InlineMath math="z \ge 0" /> である。<InlineMath math="z = (3/2, 1/2)" /> は実行可能で、値 <InlineMath math="8 \cdot 3/2 + 12 \cdot 1/2 = 18" /> は、Example 1.4-1 の上界 18 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">標準形ではない LP の双対問題は、標準形に直してから、Definition 3.1-1 を適用して求められます。典型的な形について、結果を整理しておきます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (いろいろな形の双対問題)">
                <p>(1) 主問題 <InlineMath math="\min \{ c^{\top} x \mid A x \ge b, \ x \ge 0 \}" /> の双対問題は、次の LP である。</p>
                <BlockMath math="\max \{ b^{\top} y \mid A^{\top} y \le c, \ y \ge 0 \}" />
                <p className="mt-2">(2) 主問題 <InlineMath math="\min \{ c^{\top} x \mid A x \ge b \}" />（<InlineMath math="x" /> に符号の制約なし）の双対問題は、次の LP である。</p>
                <BlockMath math="\max \{ b^{\top} y \mid A^{\top} y = c, \ y \ge 0 \}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 余剰変数 <InlineMath math="s \ge 0" /> を引いて、<InlineMath math="A x - s = b" /> とすると、主問題は、行列 <InlineMath math="[A \ \ {-I}]" />、変数 <InlineMath math="(x, s)" />、費用 <InlineMath math="(c, 0)" /> の標準形になる。<InlineMath math="[A \ \ {-I}]" /> は <InlineMath math="-I" /> を含むので、階数は <InlineMath math="m" /> である。Definition 3.1-1 により、双対問題の制約は、次のとおりである。</p>
                <BlockMath math="\begin{pmatrix} A^{\top} \\ -I \end{pmatrix} y \le \begin{pmatrix} c \\ 0 \end{pmatrix}" />
                <p className="mt-2">これは <InlineMath math="A^{\top} y \le c" /> と <InlineMath math="y \ge 0" /> であり、目的関数は <InlineMath math="b^{\top} y" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="x = x^{+} - x^{-}" />（<InlineMath math="x^{\pm} \ge 0" />）とおき、さらに余剰変数を引くと、主問題は、行列 <InlineMath math="[A \ \ {-A} \ \ {-I}]" />、費用 <InlineMath math="(c, -c, 0)" /> の標準形になる。双対問題の制約は、<InlineMath math="A^{\top} y \le c" />、<InlineMath math="-A^{\top} y \le -c" />、<InlineMath math="-y \le 0" /> で、前の 2 つは <InlineMath math="A^{\top} y = c" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この対応は、主問題の不等式の制約が、双対問題の符号の制約に、主問題の符号の制約が、双対問題の不等式の制約に、それぞれ対応していることを示しています。小さな具体例で、確かめます。</p>

            <ContentBox type="example" title="Example 3.1-2 (食事問題の双対)">
                <p>Example 2.4-1 の問題 <InlineMath math="\min \{ 2x_1 + 3x_2 \mid x_1 + x_2 \ge 2, \ x_1 + 3x_2 \ge 3, \ x \ge 0 \}" /> に Proposition 3.1-1 (1) を適用すると、双対問題は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} \text{maximize} \quad & 2y_1 + 3y_2 \\ \text{subject to} \quad & y_1 + y_2 \le 2, \quad y_1 + 3y_2 \le 3 \\ & y_1 \ge 0, \quad y_2 \ge 0 \end{aligned}" />
                <p>2 本の不等式がともに等号になる <InlineMath math="y = (3/2, 1/2)" /> は実行可能で、値は <InlineMath math="2 \cdot 3/2 + 3 \cdot 1/2 = 9/2" /> である。これは、Example 2.4-2 で求めた主問題の最適値 <InlineMath math="9/2" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">双対問題をもう一度作ると、もとの主問題に戻ります。この対称性があるので、主問題と双対問題のどちらを先に定めるかは、本質的でなく、どちらも「互いの双対」と呼ぶことができます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (双対の双対)">
                <p>(P) の双対問題 (D) の双対問題は、(P) と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(D) は、<InlineMath math="\max b^{\top} y" /> であるが、これは <InlineMath math="\min (-b)^{\top} y" /> と同じである。<InlineMath math="y = y^{+} - y^{-}" /> とおき、スラック変数 <InlineMath math="s \ge 0" /> を加えると、<InlineMath math="A^{\top} y^{+} - A^{\top} y^{-} + s = c" /> で、行列 <InlineMath math="[A^{\top} \ \ {-A^{\top}} \ \ I]" />（階数 <InlineMath math="n" />）、費用 <InlineMath math="(-b, b, 0)" /> の標準形になる。Definition 3.1-1 により、この双対問題は、変数 <InlineMath math="x' \in \mathbb{R}^n" /> の次の LP である。</p>
                <BlockMath math="\max \, c^{\top} x' \quad \text{s.t.} \quad A x' \le -b, \ -A x' \le b, \ x' \le 0" />
                <p className="mt-2">最初の 2 本は <InlineMath math="A x' = -b" /> と同値である。<InlineMath math="x = -x'" /> とおくと、<InlineMath math="A x = b" />、<InlineMath math="x \ge 0" /> で、目的関数は <InlineMath math="\max c^{\top} x' = -\min c^{\top} x" /> である。したがって、(P) と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">双対変数の意味について、補足します。</p>

            <ContentBox type="remark" title="双対変数の経済的な意味">
                <p>Example 1.1-1 の生産計画で、制約 <InlineMath math="x_1 + 2x_2 \le 8" /> と <InlineMath math="3x_1 + 2x_2 \le 12" /> は、それぞれ、ある資源の使用量の上限と見なせます。双対変数 <InlineMath math="z_1, z_2" /> は、それぞれの資源 1 単位の価値を表します。双対問題は、「資源を、利益 3 と 4 を下回らない価格で、買い取るときの、総額の最小値」を求める問題です。最適な価格 <InlineMath math="z = (3/2, 1/2)" /> を<b>影の価格</b>（shadow price、シャドウプライス）といい、資源 1 単位を追加したとき、利益がどれだけ増えるかを表します。この解釈は、§3.5 で正確に述べます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、主問題と双対問題の実行可能解の値の間に、常に成り立つ不等式（弱双対定理）を示します。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>標準形 (P) の双対問題は、<InlineMath math="\max b^{\top} y" />、<InlineMath math="A^{\top} y \le c" /> である。目的関数の最良の下界を与える係数を求める問題として導かれる。</li>
                    <li>主問題の不等式の制約は、双対問題の符号の制約に、主問題の符号の制約は、双対問題の不等式の制約に対応する。</li>
                    <li>双対の双対は、もとの問題と同値である。</li>
                    <li>双対変数は、資源の影の価格と解釈できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
