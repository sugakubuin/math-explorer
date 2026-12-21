import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function IntegerProgramming() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整数計画問題は、整数の制約のもとで、費用を最小にする問題で、物流や日程の計画など、多くの場面に現れます。この問題が、グレブナー基底の言葉で書けるというのは、意外に思えるかもしれません。その橋渡しをするのが、「変数の単項式どうしが、同じ行列の値を持つとき、その差が生成するイデアル」である、トーリックイデアルです。</p>

            <p className="leading-relaxed">この節では、整数計画問題とトーリックイデアルを定義し、トーリックイデアルが、ある環の準同型の核であることを示します。そして、コンティ・トラヴェルソの方法として、適切な単項式順序のグレブナー基底による割り算の余りが、最適解を与えることを証明します。以下、<InlineMath math="K" /> は体、<InlineMath math="\mathbb{N}" /> は 0 以上の整数の集合とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整数計画問題とトーリックイデアル</h2>

            <p className="leading-relaxed">まず、整数計画問題を定義します。ここでは、行列の成分も、右辺も、費用も、非負の整数に限ります。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (整数計画問題)">
                <p>成分が 0 以上の整数の行列 <InlineMath math="A \in \mathbb{N}^{m \times n}" />、ベクトル <InlineMath math="b \in \mathbb{N}^m" />、正の整数を成分とする費用ベクトル <InlineMath math="c \in \mathbb{Z}_{>0}^{n}" /> に対し、次の問題を<b>整数計画問題（integer programming problem）</b>という。</p>
                <BlockMath math="\text{最小化 } c \cdot u \quad \text{条件 } Au = b,\ u \in \mathbb{N}^n" />
                <p>条件を満たす <InlineMath math="u" /> のうち、<InlineMath math="c \cdot u" /> が最小のものを、<b>最適解</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (硬貨の組み合わせ)">
                <p><InlineMath math="A = (2\ \ 3)" />、<InlineMath math="b = 12" />、<InlineMath math="c = (1, 1)" /> とする。条件 <InlineMath math="2 u_1 + 3 u_2 = 12" /> を満たす非負整数の組は、<InlineMath math="(6, 0)" />、<InlineMath math="(3, 2)" />、<InlineMath math="(0, 4)" /> の 3 つである。費用 <InlineMath math="c \cdot u = u_1 + u_2" /> は、それぞれ 6、5、4 で、最適解は <InlineMath math="(0, 4)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、条件 <InlineMath math="Au = b" /> に着目して、同じ <InlineMath math="A" /> の値を持つ単項式どうしの差を考えます。変数 <InlineMath math="x_1, \ldots, x_n" /> の単項式 <InlineMath math="x^u = x_1^{u_1} \cdots x_n^{u_n}" /> に対し、<InlineMath math="Au" /> という値が対応します。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (トーリックイデアル)">
                <p>行列 <InlineMath math="A \in \mathbb{N}^{m \times n}" /> に対し、<InlineMath math="Au = Av" /> を満たす <InlineMath math="u, v \in \mathbb{N}^n" /> のすべての組について、<InlineMath math="x^u - x^v" /> で生成される <InlineMath math="K[x_1, \ldots, x_n]" /> のイデアルを、<b>トーリックイデアル（toric ideal）</b><InlineMath math="I_A" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (A = (2 3) のトーリックイデアル)">
                <p><InlineMath math="A = (2\ \ 3)" /> で、変数を <InlineMath math="x, y" /> とする。<InlineMath math="x^a y^b" /> の値は <InlineMath math="2a + 3b" /> である。同じ値を持つ 2 つの組 <InlineMath math="(a, b), (a', b')" /> は、<InlineMath math="2(a - a') = 3(b' - b)" /> を満たすので、ある整数 <InlineMath math="s" /> で <InlineMath math="a - a' = 3s" />、<InlineMath math="b' - b = 2s" /> と書ける（<InlineMath math="s \ge 0" /> として一般性を失わない）。このとき、</p>
                <BlockMath math="x^a y^b - x^{a'} y^{b'} = x^{a'} y^{b} \bigl( x^{3s} - y^{2s} \bigr)" />
                <p>で、<InlineMath math="x^{3s} - y^{2s}" /> は <InlineMath math="x^3 - y^2" /> で割り切れる。よって <InlineMath math="I_A = \langle x^3 - y^2 \rangle" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">トーリックイデアルは、多項式環から、変数 <InlineMath math="t_1, \ldots, t_m" /> の多項式環への、環の準同型の核として表せます。この性質が、トーリックイデアルの元を、特徴づけます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (トーリックイデアルは準同型の核)">
                <p><InlineMath math="A" /> の第 <InlineMath math="j" /> 列を <InlineMath math="a_j = (a_{1j}, \ldots, a_{mj})" /> とし、<InlineMath math="t^{a_j} = t_1^{a_{1j}} \cdots t_m^{a_{mj}}" /> とおく。環の準同型 <InlineMath math="\varphi : K[x_1, \ldots, x_n] \to K[t_1, \ldots, t_m]" /> を、<InlineMath math="\varphi(x_j) = t^{a_j}" /> で定める。このとき、次が成り立つ。</p>
                <BlockMath math="I_A = \ker \varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi(x^u) = t^{Au}" /> である。<InlineMath math="Au = Av" /> なら <InlineMath math="\varphi(x^u - x^v) = 0" /> なので、<InlineMath math="I_A \subset \ker \varphi" /> である。</p>
                <p className="mt-2">逆に、<InlineMath math="\displaystyle f = \sum_u c_u x^u \in \ker \varphi" /> とする。<InlineMath math="\displaystyle \varphi(f) = \sum_u c_u t^{Au}" /> で、異なる <InlineMath math="Au" /> に対応する <InlineMath math="t^{Au}" /> は異なる単項式なので、<InlineMath math="\varphi(f) = 0" /> は、各値 <InlineMath math="\beta" /> について、<InlineMath math="Au = \beta" /> を満たす <InlineMath math="u" /> の係数 <InlineMath math="c_u" /> の和が 0 になることと同値である。各 <InlineMath math="\beta" /> について、<InlineMath math="Au = \beta" /> を満たす <InlineMath math="u" /> の 1 つ <InlineMath math="u_\beta" /> を選ぶと、次のように書ける。</p>
                <BlockMath math="\sum_{Au = \beta} c_u x^u = \sum_{Au = \beta} c_u \bigl( x^u - x^{u_\beta} \bigr) + \Bigl( \sum_{Au = \beta} c_u \Bigr) x^{u_\beta}" />
                <p className="mt-2">右辺の最後の項は 0 で、他の項は <InlineMath math="I_A" /> の元の定数倍の和である。したがって <InlineMath math="f \in I_A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンティ・トラヴェルソの方法</h2>

            <p className="leading-relaxed">整数計画問題を解くために、費用 <InlineMath math="c" /> に合わせた単項式順序を使います。単項式 <InlineMath math="x^u, x^v" /> を、まず費用 <InlineMath math="c \cdot u, c \cdot v" /> の大小で比べ、等しいときは、別の固定した単項式順序（たとえば辞書式順序）で比べる順序を <InlineMath math="\prec_c" /> とします。<InlineMath math="c" /> の成分が正なので、これは単項式順序になります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (コンティ・トラヴェルソ)">
                <p><InlineMath math="G" /> を、<InlineMath math="I_A" /> の <InlineMath math="\prec_c" /> に関するグレブナー基底とする。<InlineMath math="Au = b" /> を満たす <InlineMath math="u \in \mathbb{N}^n" /> が存在するとき、単項式 <InlineMath math="x^u" /> を <InlineMath math="G" /> で割った余りは、<InlineMath math="Av = b" /> を満たす <InlineMath math="v" /> のうち <InlineMath math="\prec_c" /> で最小のものの単項式 <InlineMath math="x^{v^*}" /> である。特に、<InlineMath math="v^*" /> は整数計画問題の最適解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>値 <InlineMath math="b" /> を持つ単項式の集合を <InlineMath math="F_b = \{x^v : Av = b\}" /> とする。<InlineMath math="F_b" /> の中の <InlineMath math="\prec_c" /> で最小の単項式 <InlineMath math="x^{v^*}" /> が、標準単項式であることをまず示す。</p>
                <p className="mt-2"><InlineMath math="x^{v^*} \in \langle \mathrm{LT}(I_A) \rangle" /> と仮定する。<InlineMath math="I_A" /> の元 <InlineMath math="f" /> で、<InlineMath math="\mathrm{LT}(f) \mid x^{v^*}" /> となるものがあり、<InlineMath math="x^{v^*} = m \cdot \mathrm{LT}(f)" /> と書ける。<InlineMath math="mf \in I_A = \ker \varphi" /> で、<InlineMath math="mf" /> の先頭項は <InlineMath math="x^{v^*}" /> である。Proposition 4.4-1 の証明のとおり、<InlineMath math="\ker \varphi" /> の元は、各値の単項式の係数の和が 0 なので、<InlineMath math="mf" /> には、<InlineMath math="F_b" /> に属する先頭項以外の項が、少なくとも 1 つある。その項は先頭項より小さく、<InlineMath math="F_b" /> の元なので、<InlineMath math="x^{v^*}" /> の最小性に反する。よって <InlineMath math="x^{v^*}" /> は標準単項式である。</p>
                <p className="mt-2"><InlineMath math="F_b" /> に属する標準単項式は、ただ 1 つである。2 つの標準単項式 <InlineMath math="x^v \ne x^w" /> が <InlineMath math="F_b" /> に属すると、<InlineMath math="x^v - x^w \in I_A" /> で、その先頭項（大きいほう）は <InlineMath math="\langle \mathrm{LT}(I_A) \rangle" /> に属し、標準単項式であることに反する。</p>
                <p className="mt-2">最後に、<InlineMath math="x^u" /> を <InlineMath math="G" /> で割った余りを <InlineMath math="r" /> とする。<InlineMath math="r" /> は標準単項式の一次結合で、<InlineMath math="x^u - r \in I_A = \ker \varphi" /> である。<InlineMath math="\ker \varphi" /> の元は、各値の単項式の係数の和が 0 になる。値 <InlineMath math="b" /> の単項式で、標準単項式は <InlineMath math="x^{v^*}" /> だけなので、<InlineMath math="x^u" /> の係数 1 が <InlineMath math="r" /> の <InlineMath math="x^{v^*}" /> の係数に等しい。他の値の単項式は、<InlineMath math="r" /> に現れない。よって <InlineMath math="r = x^{v^*}" /> である。<InlineMath math="\prec_c" /> は、まず <InlineMath math="c \cdot v" /> で比べるので、<InlineMath math="v^*" /> は <InlineMath math="c \cdot v" /> を最小にする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 4.4-1 の問題を、この方法で解き、費用を変えたときの最適解の変化も見てみます。</p>

            <ContentBox type="example" title="Example 4.4-3 (費用による最適解の変化)">
                <p><InlineMath math="A = (2\ \ 3)" /> で、<InlineMath math="I_A = \langle x^3 - y^2 \rangle" />（Example 4.4-2）である。1 つの多項式 <InlineMath math="f" /> は、<InlineMath math="\mathrm{LT}(\langle f \rangle) = \langle \mathrm{LT}(f) \rangle" /> なので、それだけでグレブナー基底をなす。</p>
                <p className="mt-2"><InlineMath math="c = (1, 1)" /> のとき、<InlineMath math="x^3" /> の費用は 3、<InlineMath math="y^2" /> の費用は 2 なので、先頭項は <InlineMath math="x^3" /> で、<InlineMath math="G = \{x^3 - y^2\}" /> である。<InlineMath math="b = 12" /> の単項式 <InlineMath math="x^6" /> を割ると、<InlineMath math="x^6 \to x^3 y^2 \to y^4" /> で、余りは <InlineMath math="y^4" /> である。したがって最適解は <InlineMath math="(0, 4)" /> で、Example 4.4-1 と一致する。</p>
                <p className="mt-2"><InlineMath math="c = (1, 2)" /> のとき、<InlineMath math="x^3" /> の費用は 3、<InlineMath math="y^2" /> の費用は 4 なので、先頭項は <InlineMath math="y^2" /> で、<InlineMath math="G = \{y^2 - x^3\}" /> である。<InlineMath math="y^4" /> を割ると、<InlineMath math="y^4 \to x^3 y^2 \to x^6" /> で、余りは <InlineMath math="x^6" /> である。最適解は <InlineMath math="(6, 0)" /> で、実際、3 つの解の費用は 6、7、8 である。</p>
            </ContentBox>

            <p className="leading-relaxed">3 つの解と、2 通りの費用を、図で確かめます。</p>

            <Figure label="Figure 4.4-1" caption={<>直線 <InlineMath math="2 u_1 + 3 u_2 = 12" /> 上の非負整数の点 <InlineMath math="(6, 0)" />、<InlineMath math="(3, 2)" />、<InlineMath math="(0, 4)" /> と、費用 <InlineMath math="c = (1, 1)" />、<InlineMath math="c = (1, 2)" /> での値。前者は <InlineMath math="(0, 4)" />（費用 4）、後者は <InlineMath math="(6, 0)" />（費用 6）が最適である（Example 4.4-3）。</>}>
                <Fig4_4_1 />
            </Figure>

            <p className="leading-relaxed">この方法の位置づけを、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (整数計画法のソルバー)">
                <p>コンティ・トラヴェルソの方法は、整数計画問題を、グレブナー基底の理論で解く、美しい方法です。費用 <InlineMath math="c" /> を変えるたびに、グレブナー基底を計算し直す必要があり、最適解が <InlineMath math="c" /> によって、どのように変わるかを、全体として調べられる利点があります。ただし、グレブナー基底の計算が重いので、実用の場面では、分枝限定法や切除平面法を使う整数計画法のソルバーが主に使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>整数計画問題は、<InlineMath math="Au = b" /> を満たす非負整数ベクトルで、費用 <InlineMath math="c \cdot u" /> を最小にする問題である。</li>
                    <li>トーリックイデアル <InlineMath math="I_A" /> は、<InlineMath math="x_j \mapsto t^{a_j}" /> で定まる準同型の核である。</li>
                    <li>費用 <InlineMath math="c" /> と両立する順序のグレブナー基底で、<InlineMath math="x^u" /> を割った余りが、最適解の単項式になる。</li>
                    <li>費用を変えると、順序が変わり、最適解も変わる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
