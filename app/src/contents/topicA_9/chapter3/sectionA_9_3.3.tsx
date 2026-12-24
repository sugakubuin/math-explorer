import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StrongDuality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">弱双対定理は、主問題の値が、双対問題の値より小さくならないことを述べるだけで、2 つの値が一致するかどうかには触れていません。Example 1.1-1 では、最適値が、たまたま一致しました。これが偶然ではなく、LP の一般的な性質であることを示すのが、この節の強双対定理です。</p>

            <p className="leading-relaxed">証明は、単体法を使います。単体法が停止したときの基底から、双対問題の最適解が、自然に作れることを示します。そのうえで、主問題と双対問題が、どのような組合せで実行可能・非有界・最適になり得るかを整理し、最後に、強双対定理の応用として、ファルカスの補題を証明します。ファルカスの補題は、第6章で KKT 条件を導くときにも使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強双対定理</h2>

            <p className="leading-relaxed">以下、<InlineMath math="A" /> の階数は <InlineMath math="m" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (強双対定理)">
                <p>主問題 (P) が最適解をもつならば、双対問題 (D) も最適解をもち、最適値は等しい。さらに、(P) の最適な基底 <InlineMath math="B" /> を使って、(D) の最適解を、次のように与えられる。</p>
                <BlockMath math="y^{*} = (A_B^{\top})^{-1} c_B" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.3-2 の証明の構成により、(P) が最適解をもつならば、ブランドの規則による単体法は、縮小費用係数がすべて 0 以上になる基底 <InlineMath math="B" /> で停止し、その基底実行可能解 <InlineMath math="x^{B}" /> が最適解である。この <InlineMath math="B" /> に対して、<InlineMath math="y^{*} = (A_B^{\top})^{-1} c_B" /> とおく。</p>
                <p className="mt-2">縮小費用係数の定義（Definition 2.1-1）から、<InlineMath math="\bar{c}_j = c_j - c_B^{\top} A_B^{-1} a_j = c_j - a_j^{\top} y^{*}" /> である。基底の <InlineMath math="j" /> では <InlineMath math="\bar{c}_j = 0" /> で、非基底の <InlineMath math="j" /> では <InlineMath math="\bar{c}_j \ge 0" /> なので、すべての <InlineMath math="j" /> で <InlineMath math="a_j^{\top} y^{*} \le c_j" />、すなわち <InlineMath math="A^{\top} y^{*} \le c" /> が成り立つ。したがって、<InlineMath math="y^{*}" /> は (D) の実行可能解である。</p>
                <p className="mt-2">目的関数の値は、<InlineMath math="b^{\top} y^{*} = c_B^{\top} A_B^{-1} b = c_B^{\top} x^{B}_B = c^{\top} x^{B}" /> となり、主問題の最適値と等しい。Corollary 3.2-1 (2) により、<InlineMath math="y^{*}" /> は (D) の最適解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明は、単体法が、主問題の最適解を求めると同時に、双対問題の最適解も求めていることを示しています。縮小費用係数が、双対問題の制約のゆとり <InlineMath math="c_j - a_j^{\top} y" /> に当たります。</p>

            <ContentBox type="example" title="Example 3.3-1 (最適基底からの双対解)">
                <p>Example 3.1-1 の問題の最適基底は <InlineMath math="B = (1, 2)" /> で、<InlineMath math="A_B = \begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}" />、<InlineMath math="c_B = (-3, -4)^{\top}" /> である。<InlineMath math="A_B^{-1} = \begin{pmatrix} -1/2 & 1/2 \\ 3/4 & -1/4 \end{pmatrix}" /> なので、次のとおりである。</p>
                <BlockMath math="y^{*\top} = c_B^{\top} A_B^{-1} = (-3, -4) \begin{pmatrix} -1/2 & 1/2 \\ 3/4 & -1/4 \end{pmatrix} = \left( -\tfrac{3}{2}, -\tfrac{1}{2} \right)" />
                <p>これは、Example 3.2-1 の <InlineMath math="y^{*}" /> と一致し、<InlineMath math="b^{\top} y^{*} = -18 = c^{\top} x^{*}" /> である。また、Example 2.3-1 の縮小費用係数 <InlineMath math="\bar{c}_3 = 3/2" />、<InlineMath math="\bar{c}_4 = 1/2" /> は、<InlineMath math="c_3 - a_3^{\top} y^{*} = 0 + 3/2" />、<InlineMath math="c_4 - a_4^{\top} y^{*} = 0 + 1/2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">主問題と双対問題の関係</h2>

            <p className="leading-relaxed">強双対定理と、弱双対定理の帰結を合わせると、2 つの問題の状態の組合せは、4 通りに限られます。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (双対性の 4 通り)">
                <p>(P) と (D) の状態の組合せは、次の 4 通りのいずれかである。</p>
                <p>(1) どちらも最適解をもち、最適値は等しい。</p>
                <p className="mt-2">(2) (P) は非有界で、(D) は実行不可能である。</p>
                <p className="mt-2">(3) (P) は実行不可能で、(D) は非有界である。</p>
                <p className="mt-2">(4) どちらも実行不可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(D) は、Proposition 3.1-2 の証明のように変形すると、階数が <InlineMath math="n" /> の行列をもつ標準形の LP になる。したがって、(P) と (D) のどちらにも、Theorem 2.3-2 を適用でき、それぞれ、実行不可能、非有界、最適解をもつ、のどれか 1 つが成り立つ。</p>
                <p className="mt-2">(P) が最適解をもつならば、Theorem 3.3-1 により、(D) も最適解をもつ。逆に、(D) が最適解をもつならば、Theorem 3.3-1 を (D) に適用し、Proposition 3.1-2 により、(D) の双対問題が (P) と同値なので、(P) も最適解をもつ。このとき、最適値は等しい。したがって、一方だけが最適解をもつことはない。</p>
                <p className="mt-2">(P) が非有界ならば、Corollary 3.2-1 (1) により、(D) は実行不可能である。(D) が非有界ならば、(P) は実行不可能である。以上から、(1) 〜 (4) 以外の組合せは起こらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">4 通りのうち、(1)、(2)、(4) は、これまでの例に現れました。(3) は、(2) の主問題と双対問題を取り替えたものです。</p>

            <ContentBox type="example" title="Example 3.3-2 (4 通りの例)">
                <p>(1) Example 3.1-1 の問題は、どちらも最適解をもつ（最適値 <InlineMath math="-18" />）。</p>
                <p className="mt-2">(2) Example 3.2-2 の主問題は非有界で、双対問題は実行不可能である。</p>
                <p className="mt-2">(3) Example 3.2-2 の双対問題 <InlineMath math="\max \{ y \mid y \le -1, \ -y \le -1 \}" /> は実行不可能である。これを新しい主問題と見なすと、その双対問題は、Proposition 3.1-2 により Example 3.2-2 の主問題と同値で、非有界である。</p>
                <p className="mt-2">(4) Example 3.2-3 は、どちらも実行不可能である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ファルカスの補題</h2>

            <p className="leading-relaxed">Corollary 3.3-1 の (3) を使うと、連立一次方程式 <InlineMath math="A x = b" /> が、非負の解をもたないことを、証拠で確かめる方法が得られます。この定理は、ファルカスの補題とよばれ、LP の双対性の核心を、不等式の言葉で述べたものです。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (ファルカスの補題)">
                <p><InlineMath math="A \in \mathbb{R}^{m \times n}" />、<InlineMath math="b \in \mathbb{R}^m" /> に対して、次の 2 つのうち、ちょうど 1 つが成り立つ。</p>
                <p>(a) <InlineMath math="A x = b" />、<InlineMath math="x \ge 0" /> を満たす <InlineMath math="x \in \mathbb{R}^n" /> が存在する。</p>
                <p className="mt-2">(b) <InlineMath math="A^{\top} y \ge 0" />、<InlineMath math="b^{\top} y < 0" /> を満たす <InlineMath math="y \in \mathbb{R}^m" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、(a) と (b) が同時に成り立たないことを示す。両方が成り立てば、<InlineMath math="b^{\top} y = x^{\top} A^{\top} y \ge 0" /> となり、<InlineMath math="b^{\top} y < 0" /> に反する。</p>
                <p className="mt-2">次に、(a) が成り立たなければ (b) が成り立つことを示す。<InlineMath math="A" /> の階数が <InlineMath math="m" /> 未満の場合を先に処理する。<InlineMath math="b" /> が <InlineMath math="A" /> の列空間にないならば、(a) は成り立たず、<InlineMath math="A^{\top} y = 0" /> かつ <InlineMath math="b^{\top} y \ne 0" /> となる <InlineMath math="y" /> がある（列空間の直交補空間を考える）。必要なら <InlineMath math="y" /> の符号を変えて、<InlineMath math="b^{\top} y < 0" /> とすれば、(b) が成り立つ。<InlineMath math="b" /> が列空間にあるときは、他の行の一次結合になる行を削除しても、(a) の成否は変わらない。削除したあとの系に (b) の <InlineMath math="y" /> があれば、削除した行の成分に 0 を補って、もとの系の (b) の <InlineMath math="y" /> が得られる。したがって、以下では、階数は <InlineMath math="m" /> とする。</p>
                <p className="mt-2">LP (P0): <InlineMath math="\min \{ 0 \mid A x = b, \ x \ge 0 \}" /> とその双対問題 (D0): <InlineMath math="\max \{ b^{\top} y \mid A^{\top} y \le 0 \}" /> を考える。(a) が成り立たないとすると、(P0) は実行不可能である。一方、<InlineMath math="y = 0" /> は (D0) の実行可能解である。Corollary 3.3-1 により、(P0) が実行不可能で (D0) が実行可能な場合は、(D0) は非有界である。(D0) の制約は <InlineMath math="y" /> の正の定数倍で保たれるので、非有界であることは、<InlineMath math="A^{\top} y \le 0" /> かつ <InlineMath math="b^{\top} y > 0" /> となる <InlineMath math="y" /> が存在することと同じである。<InlineMath math="-y" /> を考えると、(b) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(b) の <InlineMath math="y" /> は、(a) が成り立たないことの証拠として、使えます。</p>

            <ContentBox type="example" title="Example 3.3-3 (実行不可能性の証拠)">
                <p><InlineMath math="A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}" />、<InlineMath math="b = (1, -1)^{\top}" /> のとき、<InlineMath math="A x = b" />、<InlineMath math="x \ge 0" /> は、第 2 式 <InlineMath math="x_2 + x_3 = -1" /> が、左辺が 0 以上であることに反するので、解をもたない。この事実は、<InlineMath math="y = (0, 1)^{\top}" /> によって示せる。実際、<InlineMath math="A^{\top} y = (0, 1, 1)^{\top} \ge 0" /> で、<InlineMath math="b^{\top} y = -1 < 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ファルカスの補題は、凸集合の幾何の言葉で言い換えると、より見通しがよくなります。</p>

            <ContentBox type="remark" title="ファルカスの補題の幾何的な意味">
                <p><InlineMath math="A" /> の列ベクトル <InlineMath math="a_1, \ldots, a_n" /> の非負の一次結合全体 <InlineMath math="\{ A x \mid x \ge 0 \}" /> は、原点を頂点とする錐（かど）をなします。(a) は、<InlineMath math="b" /> がこの錐に入ることを意味し、(b) は、錐の外にある <InlineMath math="b" /> を、錐から分離する超平面 <InlineMath math="y^{\top} z = 0" /> が存在することを意味します。つまり、ファルカスの補題は、錐と点を超平面で分離できるという、分離定理の特別な場合です。一般の凸集合の分離定理は、第5章で証明します。また、ファルカスの補題は、第6章で、KKT 条件の導出にも使います。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、強双対定理から、主問題と双対問題の最適解どうしが満たす関係式を導きます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>強双対定理：主問題が最適解をもつならば、双対問題も最適解をもち、最適値は等しい。最適基底 <InlineMath math="B" /> から、<InlineMath math="y^{*} = (A_B^{\top})^{-1} c_B" /> が双対問題の最適解になる。</li>
                    <li>主問題と双対問題の状態は、(最適, 最適)、(非有界, 実行不可能)、(実行不可能, 非有界)、(実行不可能, 実行不可能) の 4 通りに限られる。</li>
                    <li>ファルカスの補題：<InlineMath math="A x = b" />、<InlineMath math="x \ge 0" /> が解をもつか、<InlineMath math="A^{\top} y \ge 0" />、<InlineMath math="b^{\top} y < 0" /> が解をもつか、ちょうど一方が成り立つ。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
