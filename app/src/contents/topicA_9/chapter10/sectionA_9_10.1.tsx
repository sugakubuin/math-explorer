import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConicFormulation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">線形計画問題の条件 <InlineMath math="x \ge 0" /> は、変数が、非負象限という特別な集合に属することを表しています。この集合を、他の集合に取り替えても、線形計画問題の双対理論や内点法の多くは、そのまま使えます。取り替える集合が、錐（原点から延びる半直線で埋まった集合）であれば、双対問題も、同じ形に書けます。このように一般化した問題が、錐計画問題です。</p>

            <p className="leading-relaxed">この節では、錐計画問題と、その双対問題を定式化し、弱双対性と強双対性を証明します。強双対性の証明には、凸集合と点を分離する定理の、一般の形が必要なので、第5章の分離定理から、導きます。次の節以降で調べる二次錐計画問題と、半正定値計画問題は、この一般論の特別な場合です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">錐と双対錐</h2>

            <ContentBox type="definition" title="Definition 10.1-1 (閉凸錐と内部)">
                <p><InlineMath math="K \subseteq \mathbb{R}^n" /> が、次を満たすとき、<b>凸錐</b>（convex cone）という。</p>
                <BlockMath math="x, x' \in K, \ t, t' \ge 0 \implies t x + t' x' \in K" />
                <p>閉集合である凸錐を<b>閉凸錐</b>という。<InlineMath math="K" /> の内部 <InlineMath math="\operatorname{int} K" /> が空でなく、<InlineMath math="K \cap (-K) = \{0\}" /> であるとき、<InlineMath math="K" /> を<b>固有錐</b>（proper cone）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-1 (非負象限)">
                <p><InlineMath math="\mathbb{R}^n_{+} = \{ x \mid x_j \ge 0 \}" /> は、固有錐である。非負の数の和と非負倍は非負で、閉集合であり、内部は <InlineMath math="\mathbb{R}^n_{++}" /> で、<InlineMath math="x \in \mathbb{R}^n_{+} \cap (-\mathbb{R}^n_{+})" /> ならば <InlineMath math="x = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">錐 <InlineMath math="K" /> の全体と、非負の内積をもつベクトルの集合を、双対錐といいます。不等式 <InlineMath math="s^{\top} x \ge 0" /> を、錐の中の点 <InlineMath math="x" /> のすべてで、満たす <InlineMath math="s" /> の集合です。</p>

            <ContentBox type="definition" title="Definition 10.1-2 (双対錐)">
                <p>錐 <InlineMath math="K \subseteq \mathbb{R}^n" /> に対し、次の集合を、<InlineMath math="K" /> の<b>双対錐</b>（dual cone）という。</p>
                <BlockMath math="K^{*} = \{ s \in \mathbb{R}^n \mid s^{\top} x \ge 0 \ (\forall x \in K) \}" />
                <p><InlineMath math="K^{*} = K" /> のとき、<InlineMath math="K" /> は<b>自己双対</b>（self-dual）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-2 (非負象限は自己双対)">
                <p><InlineMath math="s \in (\mathbb{R}^n_{+})^{*}" /> とする。<InlineMath math="x = e_j \in \mathbb{R}^n_{+}" /> を代入すると、<InlineMath math="s_j \ge 0" /> なので、<InlineMath math="s \in \mathbb{R}^n_{+}" /> である。逆に、<InlineMath math="s, x \ge 0" /> ならば、<InlineMath math="s^{\top} x \ge 0" /> である。したがって、<InlineMath math="(\mathbb{R}^n_{+})^{*} = \mathbb{R}^n_{+}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">錐 <InlineMath math="K" /> を使って、線形計画問題を一般化します。主問題は、標準形の <InlineMath math="x \ge 0" /> を <InlineMath math="x \in K" /> に、双対問題は、<InlineMath math="s = c - A^{\top} y \ge 0" /> を <InlineMath math="s \in K^{*}" /> に、置き換えたものです。</p>

            <ContentBox type="definition" title="Definition 10.1-3 (錐計画問題)">
                <p>固有錐 <InlineMath math="K" />、行列 <InlineMath math="A \in \mathbb{R}^{m \times n}" />（行は線形独立）、<InlineMath math="b \in \mathbb{R}^m" />、<InlineMath math="c \in \mathbb{R}^n" /> に対し、次の問題の組を、<b>錐計画問題</b>（conic programming）という。</p>
                <BlockMath math="\begin{aligned} (\mathrm{CP}) \quad & \text{minimize } c^{\top} x \ \text{ subject to } A x = b, \ x \in K \\ (\mathrm{CD}) \quad & \text{maximize } b^{\top} y \ \text{ subject to } c - A^{\top} y \in K^{*} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-3 (線形計画問題)">
                <p><InlineMath math="K = \mathbb{R}^n_{+}" /> のとき、(CP) は標準形の線形計画問題 (P) で、(CD) は双対問題 (D) である。たとえば、<InlineMath math="\min \{ x_1 + 2 x_2 \mid x_1 + x_2 = 1, \ x \ge 0 \}" /> の双対は、<InlineMath math="\max \{ y \mid 1 - y \ge 0, \ 2 - y \ge 0 \}" /> で、どちらも最適値は 1 である。</p>
            </ContentBox>

            <p className="leading-relaxed">弱双対性は、線形計画問題と同様に、簡単に証明できます。</p>

            <ContentBox type="theorem" title="Theorem 10.1-1 (弱双対性)">
                <p><InlineMath math="x" /> が (CP) の、<InlineMath math="y" /> が (CD) の実行可能解で、<InlineMath math="s = c - A^{\top} y" /> とすると、次が成り立つ。</p>
                <BlockMath math="c^{\top} x - b^{\top} y = s^{\top} x \ge 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c^{\top} x - b^{\top} y = (A^{\top} y + s)^{\top} x - y^{\top} A x = s^{\top} x" /> である。<InlineMath math="s \in K^{*}" />、<InlineMath math="x \in K" /> なので、<InlineMath math="s^{\top} x \ge 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強双対性</h2>

            <p className="leading-relaxed">強双対性の証明には、点が凸集合の外にあれば、超平面で分離できるという事実が、必要です。Theorem 5.3-1 は、閉凸集合に対してのみ証明しましたが、ここでは、閉でない凸集合にも使える形が必要なので、まず、一般化します。</p>

            <ContentBox type="lemma" title="Lemma 10.1-1 (凸集合の閉包の内部)">
                <p><InlineMath math="S \subseteq \mathbb{R}^N" /> が凸集合で、<InlineMath math="z" /> が閉包 <InlineMath math="\overline{S}" /> の内部の点ならば、<InlineMath math="z \in S" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ある <InlineMath math="r > 0" /> について、<InlineMath math="z" /> を中心とする半径 <InlineMath math="r" /> の閉球は、<InlineMath math="\overline{S}" /> に含まれる。<InlineMath math="w_1 = e_1, \ldots, w_N = e_N, \ w_0 = -(e_1 + \cdots + e_N)" /> とおく。<InlineMath math="v_i = z + \rho w_i" /> が、<InlineMath math="\rho > 0" /> が小さいとき、この球に入り、<InlineMath math="\displaystyle \sum_i w_i = 0" /> なので、<InlineMath math="\displaystyle z = \frac{1}{N+1} \sum_i v_i" /> である。</p>
                <p className="mt-2"><InlineMath math="v_i \in \overline{S}" /> なので、<InlineMath math="s_i \in S" /> を、<InlineMath math="v_i" /> に好きなだけ近くとれる。方程式 <InlineMath math="\displaystyle \sum_i \lambda_i (s_i, 1) = (z, 1)" /> の係数行列は、<InlineMath math="s_i = v_i" /> のとき、可逆（<InlineMath math="v_i" /> は、アフィン独立）で、解は <InlineMath math="\lambda_i = 1/(N+1) > 0" /> である。解は <InlineMath math="s_i" /> について連続なので、<InlineMath math="s_i" /> が <InlineMath math="v_i" /> に十分近ければ、すべての <InlineMath math="\lambda_i > 0" /> で、<InlineMath math="\displaystyle z = \sum_i \lambda_i s_i" /> は、凸結合である。<InlineMath math="S" /> は凸なので、<InlineMath math="z \in S" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、閉でない凸集合に対する分離定理を、Theorem 5.3-1 から導きます。</p>

            <ContentBox type="lemma" title="Lemma 10.1-2 (一般の分離定理)">
                <p><InlineMath math="S \subseteq \mathbb{R}^N" /> が空でない凸集合で、<InlineMath math="z \notin S" /> ならば、ある単位ベクトル <InlineMath math="a" /> について、すべての <InlineMath math="y \in S" /> で、次が成り立つ。</p>
                <BlockMath math="a^{\top} y \ge a^{\top} z" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z \notin \overline{S}" /> ならば、Theorem 5.3-1 により、成り立つ。<InlineMath math="z \in \overline{S}" /> ならば、<InlineMath math="z \notin S" /> と Lemma 10.1-1 により、<InlineMath math="z" /> は <InlineMath math="\overline{S}" /> の内部にない。したがって、<InlineMath math="z" /> に収束し、<InlineMath math="\overline{S}" /> に入らない点列 <InlineMath math="z_k" /> がある。Theorem 5.3-1 により、単位ベクトル <InlineMath math="a_k" /> で、<InlineMath math="a_k^{\top} y > a_k^{\top} z_k" />（<InlineMath math="y \in \overline{S}" />）を満たすものがある。単位球面はコンパクトなので、<InlineMath math="a_k \to a" /> となる部分列をとり、極限をとると、<InlineMath math="a^{\top} y \ge a^{\top} z" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、錐計画問題の強双対定理を、証明できます。条件は、第6章の、スレーターの条件と同じ形で、主問題が、内部の実行可能解をもつことです。</p>

            <ContentBox type="theorem" title="Theorem 10.1-2 (錐計画問題の強双対定理)">
                <p>(CP) が、<InlineMath math="A \hat{x} = b" /> を満たす <InlineMath math="\hat{x} \in \operatorname{int} K" /> をもち、最適値 <InlineMath math="p^{*}" /> が有限であるとする。このとき、(CD) は最適解をもち、その最適値は <InlineMath math="p^{*}" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>集合 <InlineMath math="S = \{ (A x - b, \, c^{\top} x - p^{*} + r) \mid x \in K, \ r > 0 \} \subseteq \mathbb{R}^{m+1}" /> は、凸である。原点は <InlineMath math="S" /> に属さない。実際、<InlineMath math="A x = b" />、<InlineMath math="x \in K" />、<InlineMath math="c^{\top} x - p^{*} + r = 0" /> となる <InlineMath math="x" /> があれば、<InlineMath math="c^{\top} x = p^{*} - r < p^{*}" /> となり、<InlineMath math="p^{*}" /> の最小性に反する。Lemma 10.1-2 により、<InlineMath math="(w, \nu) \ne 0" /> が存在し、すべての <InlineMath math="x \in K" />、<InlineMath math="r > 0" /> で、次が成り立つ。</p>
                <BlockMath math="w^{\top} (A x - b) + \nu (c^{\top} x - p^{*} + r) \ge 0 \qquad (\star)" />
                <p className="mt-2"><InlineMath math="r \to \infty" /> とすると、<InlineMath math="\nu \ge 0" /> である。次の事実を使う：<InlineMath math="a^{\top} x \ge \beta" /> がすべての <InlineMath math="x \in K" /> で成り立てば、<InlineMath math="x = 0" /> から <InlineMath math="\beta \le 0" /> で、<InlineMath math="t x \in K" />（<InlineMath math="t > 0" />）を代入して <InlineMath math="t \to \infty" /> とすると、<InlineMath math="a^{\top} x \ge 0" /> となり、<InlineMath math="a \in K^{*}" /> である。</p>
                <p className="mt-2"><InlineMath math="\nu > 0" /> の場合：<InlineMath math="\nu = 1" /> としてよい。<InlineMath math="r \to 0" /> として、<InlineMath math="(A^{\top} w + c)^{\top} x \ge w^{\top} b + p^{*}" /> を得る。上の事実により、<InlineMath math="A^{\top} w + c \in K^{*}" />、<InlineMath math="w^{\top} b + p^{*} \le 0" /> である。<InlineMath math="y = -w" /> とおくと、<InlineMath math="y" /> は (CD) の実行可能解で、<InlineMath math="b^{\top} y \ge p^{*}" /> である。弱双対性により、<InlineMath math="b^{\top} y \le p^{*}" /> なので、<InlineMath math="b^{\top} y = p^{*}" /> である。</p>
                <p className="mt-2"><InlineMath math="\nu = 0" /> の場合：<InlineMath math="w \ne 0" /> で、(⋆) から <InlineMath math="(A^{\top} w)^{\top} x \ge w^{\top} b" /> がすべての <InlineMath math="x \in K" /> で成り立つ。上の事実により、<InlineMath math="A^{\top} w \in K^{*}" />、<InlineMath math="w^{\top} b \le 0" /> である。<InlineMath math="x = \hat{x}" /> では、<InlineMath math="(A^{\top} w)^{\top} \hat{x} = w^{\top} A \hat{x} = w^{\top} b \le 0" /> である。<InlineMath math="s = A^{\top} w \in K^{*}" /> が 0 でないとすると、<InlineMath math="\hat{x}" /> が内点なので、小さな <InlineMath math="\varepsilon > 0" /> で <InlineMath math="\hat{x} - \varepsilon s \in K" /> で、<InlineMath math="s^{\top} \hat{x} \ge \varepsilon \|s\|^2 > 0" /> となり、矛盾する。よって <InlineMath math="A^{\top} w = 0" /> で、<InlineMath math="A" /> の行が線形独立なので <InlineMath math="w = 0" /> となり、<InlineMath math="(w, \nu) \ne 0" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">強双対性が成り立つときの、最適解の特徴づけは、線形計画問題の相補性条件（Theorem 3.4-1）の一般化です。</p>

            <ContentBox type="corollary" title="Corollary 10.1-1 (相補性条件)">
                <p>強双対性が成り立つとき、(CP) の実行可能解 <InlineMath math="x" /> と、(CD) の実行可能解 <InlineMath math="y" /> が、ともに最適解であることは、次と同値である。</p>
                <BlockMath math="s^{\top} x = 0, \qquad s = c - A^{\top} y" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 10.1-1 により、<InlineMath math="c^{\top} x - b^{\top} y = s^{\top} x" /> である。強双対性により、両方が最適であることは、<InlineMath math="c^{\top} x = b^{\top} y" />、すなわち <InlineMath math="s^{\top} x = 0" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 10.1-3 の問題で、相補性条件を確かめます。</p>

            <ContentBox type="example" title="Example 10.1-4 (相補性条件の確認)">
                <p>Example 10.1-3 で、最適解は <InlineMath math="x^{*} = (1, 0)" />、<InlineMath math="y^{*} = 1" /> で、<InlineMath math="s = c - A^{\top} y = (1 - 1, 2 - 1) = (0, 1)" /> である。<InlineMath math="s^{\top} x^{*} = 0 \cdot 1 + 1 \cdot 0 = 0" /> となり、相補性条件が成り立つ。<InlineMath math="K = \mathbb{R}^n_{+}" /> では、<InlineMath math="s^{\top} x = 0" /> は、各成分で <InlineMath math="x_j s_j = 0" /> と同値で、Theorem 3.4-1 に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">強双対性の条件と、錐の選び方について、備考にまとめます。</p>

            <ContentBox type="remark" title="スレーターの条件と錐の選び方">
                <p>Theorem 10.1-2 の、内部の実行可能解をもつという条件は、線形計画問題では不要でしたが、一般の錐では必要です。この条件がないと、最適値が一致しなかったり、最適解が存在しなかったりする例が、半正定値計画問題で知られています（§10.3）。また、主問題と双対問題の役割を入れ替えて、(CD) が、<InlineMath math="c - A^{\top} y \in \operatorname{int} K^{*}" /> となる実行可能解をもち、最適値が有限ならば、(CP) が最適解をもち、最適値が一致する、という定理も成り立ちます。内点法が使えるのは、両方が内部の実行可能解をもつ場合です。次の節で、実用上、特に重要な 2 つの錐、二次錐と半正定値錐を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、錐計画問題を定式化し、強双対定理を証明しました。</p>

            <ContentBox type="note" title="§10.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>錐計画問題は、線形計画問題の <InlineMath math="x \ge 0" /> を <InlineMath math="x \in K" /> に、双対問題の <InlineMath math="s \ge 0" /> を <InlineMath math="s \in K^{*}" /> に置き換えた、問題の組である。</li>
                    <li>弱双対性 <InlineMath math="c^{\top} x - b^{\top} y = s^{\top} x \ge 0" /> は常に成り立ち、内部の実行可能解があれば、強双対性が成り立つ。</li>
                    <li>強双対性が成り立つとき、最適性は <InlineMath math="s^{\top} x = 0" /> で特徴づけられる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
