import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConvexOptimalityConditions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">微積分学では、微分可能な関数の最小点では、勾配が 0 になることを学びます。凸関数では、この条件が、最小点であるための十分条件にもなります。さらに、劣微分を使えば、微分できない凸関数にも、同じ形の条件が使えます。制約付きの問題では、勾配が 0 になる代わりに、勾配の符号を反転したものが、実行可能領域の外向きの法線の方向を向く、という条件になります。</p>

            <p className="leading-relaxed">この節では、凸最適化問題を定義し、制約なしの場合と制約付きの場合の最適性の条件を証明します。制約付きの条件を、法錐という概念で整理し、実行可能領域が多面体の場合に、法錐が、有効な制約の法線ベクトルの非負結合で表されることを、ファルカスの補題を使って証明します。これは、次の章の KKT 条件の、最も簡単な場合です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制約なしの最適性条件</h2>

            <ContentBox type="definition" title="Definition 5.4-1 (凸最適化問題)">
                <p>凸関数 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> と、空でない閉凸集合 <InlineMath math="C \subseteq \mathbb{R}^n" /> に対し、次の問題を<b>凸最適化問題</b>（convex optimization problem）という。</p>
                <BlockMath math="\text{minimize } f(x) \quad \text{subject to } x \in C" />
                <p><InlineMath math="C = \mathbb{R}^n" /> の場合を、制約なしの問題という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (凸最適化問題の例)">
                <p>線形計画問題は、<InlineMath math="f(x) = c^{\top} x" />（線形関数は凸）で、<InlineMath math="C" /> が多面体（閉凸集合）の凸最適化問題である。また、点 <InlineMath math="z" /> に最も近い <InlineMath math="C" /> の点を求める問題 <InlineMath math="\displaystyle\min_{x \in C} \tfrac{1}{2} \|x - z\|^2" /> も、凸最適化問題である（Example 5.1-2 と Proposition 5.1-3 (3)）。</p>
            </ContentBox>

            <p className="leading-relaxed">制約なしの場合、最小点の条件は、劣微分で、次のように述べられます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (制約なしの最適性条件)">
                <p>凸関数 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> について、<InlineMath math="x^{*}" /> が <InlineMath math="f" /> の最小点であることは、次と同値である。</p>
                <BlockMath math="0 \in \partial f(x^{*})" />
                <p>特に、<InlineMath math="f" /> が <InlineMath math="x^{*}" /> で微分可能ならば、<InlineMath math="\nabla f(x^{*}) = 0" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \in \partial f(x^{*})" /> は、定義により、すべての <InlineMath math="y" /> で <InlineMath math="f(y) \ge f(x^{*}) + 0^{\top} (y - x^{*}) = f(x^{*})" /> が成り立つことで、これは <InlineMath math="x^{*}" /> が最小点であることそのものである。微分可能な場合は、Proposition 5.3-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この条件を使って、データ解析で重要な、1 変数のラッソ（絶対値による正則化）の解を求めます。</p>

            <ContentBox type="example" title="Example 5.4-2 (ソフト閾値)">
                <p>実数 <InlineMath math="a" /> と <InlineMath math="\lambda > 0" /> に対し、<InlineMath math="F(x) = \tfrac{1}{2} (x - a)^2 + \lambda |x|" /> を最小化する。<InlineMath math="F" /> は狭義凸なので、最小点は、存在すれば一意である（Theorem 5.2-1）。次の <InlineMath math="x^{*}" /> が、<InlineMath math="0 \in \partial F(x^{*})" /> を満たすことを確かめる（Proposition 5.3-2 (1) により、<InlineMath math="(x - a) + \lambda \partial |x| \subseteq \partial F(x)" /> に 0 が入ればよい）。</p>
                <BlockMath math="x^{*} = \begin{cases} a - \lambda & (a > \lambda) \\ 0 & (|a| \le \lambda) \\ a + \lambda & (a < -\lambda) \end{cases}" />
                <p><InlineMath math="a > \lambda" /> では、<InlineMath math="x^{*} > 0" /> で、<InlineMath math="(x^{*} - a) + \lambda \cdot 1 = 0" /> である。<InlineMath math="|a| \le \lambda" /> では、<InlineMath math="x^{*} = 0" /> で、<InlineMath math="(0 - a) + \lambda g = 0" /> となる <InlineMath math="g = a / \lambda \in [-1, 1] = \partial |0|" /> がある。<InlineMath math="a < -\lambda" /> は対称である。この <InlineMath math="x^{*}" /> は、<InlineMath math="a" /> を原点の方へ <InlineMath math="\lambda" /> だけ縮め、絶対値が <InlineMath math="\lambda" /> 以下ならば 0 にする操作で、<b>ソフト閾値</b>（いきち、soft thresholding）とよばれる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制約付きの最適性条件と法錐</h2>

            <p className="leading-relaxed">制約付きの問題では、最小点で勾配が 0 とは限りません。たとえば、区間 <InlineMath math="[0, 1]" /> 上で <InlineMath math="f(x) = x" /> を最小化すると、最小点 <InlineMath math="x = 0" /> では <InlineMath math="f'(0) = 1 \ne 0" /> です。この場合、勾配の符号を反転した向きは、実行可能領域の外を向いています。この「外向き」を、法錐で表します。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (法錐)">
                <p>閉凸集合 <InlineMath math="C" /> と点 <InlineMath math="\bar{x} \in C" /> に対し、次の集合を、<InlineMath math="\bar{x}" /> における <InlineMath math="C" /> の<b>法錐</b>（normal cone）という。</p>
                <BlockMath math="N_C(\bar{x}) = \{ v \in \mathbb{R}^n \mid v^{\top} (y - \bar{x}) \le 0 \ (\forall y \in C) \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (法錐の例)">
                <p><InlineMath math="C = [0, 1] \subset \mathbb{R}" /> では、<InlineMath math="N_C(0) = (-\infty, 0]" />、<InlineMath math="N_C(1) = [0, \infty)" />、<InlineMath math="0 < x < 1" /> では <InlineMath math="N_C(x) = \{0\}" /> である。半平面 <InlineMath math="C = \{ x \mid a^{\top} x \le b \}" /> の境界の点 <InlineMath math="\bar{x}" /> では、<InlineMath math="N_C(\bar{x}) = \{ \mu a \mid \mu \ge 0 \}" /> で、境界の外向きの法線である。</p>
            </ContentBox>

            <p className="leading-relaxed">法錐を使うと、微分可能な目的関数の最適性条件が、簡潔に述べられます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (制約付きの最適性条件)">
                <p><InlineMath math="f" /> を微分可能な凸関数、<InlineMath math="C" /> を閉凸集合とする。<InlineMath math="x^{*} \in C" /> が凸最適化問題の最小点であることは、次と同値である。</p>
                <BlockMath math="\nabla f(x^{*})^{\top} (y - x^{*}) \ge 0 \ (\forall y \in C) \iff -\nabla f(x^{*}) \in N_C(x^{*})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2 つの条件が同値であることは、法錐の定義による。十分性：Theorem 5.2-2 により、<InlineMath math="y \in C" /> で <InlineMath math="f(y) \ge f(x^{*}) + \nabla f(x^{*})^{\top} (y - x^{*}) \ge f(x^{*})" /> である。</p>
                <p className="mt-2">必要性：ある <InlineMath math="y \in C" /> で <InlineMath math="\nabla f(x^{*})^{\top} (y - x^{*}) < 0" /> と仮定する。<InlineMath math="t \in (0, 1]" /> に対し <InlineMath math="x^{*} + t (y - x^{*}) \in C" /> で、<InlineMath math="f" /> の方向微分が負なので、<InlineMath math="t" /> が十分小さいとき <InlineMath math="f(x^{*} + t (y - x^{*})) < f(x^{*})" /> となる。これは <InlineMath math="x^{*}" /> が最小点であることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この条件を、射影と線形計画で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-4 (射影と線形計画)">
                <p>点 <InlineMath math="z" /> の閉凸集合 <InlineMath math="C" /> への射影 <InlineMath math="p" /> は、<InlineMath math="f(x) = \tfrac{1}{2} \|x - z\|^2" /> の <InlineMath math="C" /> 上の最小点で、<InlineMath math="\nabla f(p) = p - z" /> なので、Theorem 5.4-2 により、<InlineMath math="z - p \in N_C(p)" /> である。これは、Theorem 5.3-1 の証明で使った不等式そのものである。</p>
                <p className="mt-2">Example 1.1-1 の最大化（<InlineMath math="f = -(3x_1 + 4x_2)" /> の最小化）では、最適解 <InlineMath math="x^{*} = (2, 3)" /> で、<InlineMath math="-\nabla f = (3, 4)" /> が、<InlineMath math="N_C(x^{*})" /> に入る。有効な制約 <InlineMath math="x_1 + 2x_2 \le 8" />、<InlineMath math="3x_1 + 2x_2 \le 12" /> の法線 <InlineMath math="(1, 2)" />、<InlineMath math="(3, 2)" /> を使って、<InlineMath math="(3, 4) = \tfrac{3}{2} (1, 2) + \tfrac{1}{2} (3, 2)" /> と非負の係数で表せる。係数 <InlineMath math="3/2, 1/2" /> は、双対問題の最適解（影の価格）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多面体制約での法錐</h2>

            <p className="leading-relaxed">Example 5.4-4 で見た、法錐が有効な制約の法線の非負結合になる性質は、実行可能領域が多面体ならば、いつでも成り立ちます。証明には、第3章のファルカスの補題を使います。</p>

            <ContentBox type="theorem" title="Theorem 5.4-3 (多面体の法錐)">
                <p><InlineMath math="C = \{ x \mid A x \le b \}" /> とし、<InlineMath math="\bar{x} \in C" /> で等号が成り立つ行（有効な制約）の添字の集合を <InlineMath math="I" /> とする。<InlineMath math="A_I" /> を、その行からなる行列とすると、次が成り立つ。</p>
                <BlockMath math="N_C(\bar{x}) = \{ A_I^{\top} \lambda \mid \lambda \ge 0 \}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="v \in N_C(\bar{x})" /> であることが、すべての <InlineMath math="d" />（<InlineMath math="A_I d \le 0" />）で <InlineMath math="v^{\top} d \le 0" /> となることと同値であることを示す。<InlineMath math="y \in C" /> ならば、<InlineMath math="d = y - \bar{x}" /> は <InlineMath math="A_I d = A_I y - b_I \le 0" /> を満たす。逆に、<InlineMath math="A_I d \le 0" /> の <InlineMath math="d" /> と十分小さい <InlineMath math="t > 0" /> について、<InlineMath math="\bar{x} + t d \in C" /> である（有効でない制約には、ゆとりがあるため）。したがって、同値である。</p>
                <p className="mt-2">次に、Theorem 3.3-2（ファルカスの補題）を、行列 <InlineMath math="A_I^{\top}" /> とベクトル <InlineMath math="v" /> に適用する。<InlineMath math="v = A_I^{\top} \lambda" />、<InlineMath math="\lambda \ge 0" /> となる <InlineMath math="\lambda" /> が存在するか、<InlineMath math="A_I y \ge 0" /> かつ <InlineMath math="v^{\top} y < 0" /> となる <InlineMath math="y" /> が存在するか、ちょうど一方が成り立つ。後者で <InlineMath math="d = -y" /> とおくと、<InlineMath math="A_I d \le 0" /> かつ <InlineMath math="v^{\top} d > 0" /> で、前半の条件の否定である。したがって、<InlineMath math="v \in N_C(\bar{x})" /> であることは、前者、すなわち <InlineMath math="v \in \{ A_I^{\top} \lambda \mid \lambda \ge 0 \}" /> であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.4-2 と Theorem 5.4-3 を合わせると、線形な制約をもつ凸最適化問題の最適性条件が得られます。これは、第6章の KKT 条件の、最も簡単な場合です。</p>

            <ContentBox type="corollary" title="Corollary 5.4-1 (線形制約での最適性条件)">
                <p><InlineMath math="f" /> を微分可能な凸関数、<InlineMath math="C = \{ x \mid A x \le b \}" /> とする。<InlineMath math="x^{*} \in C" /> が最小点であることは、有効な制約の添字の集合を <InlineMath math="I" /> として、次を満たす <InlineMath math="\lambda \ge 0" /> が存在することと同値である。</p>
                <BlockMath math="\nabla f(x^{*}) + A_I^{\top} \lambda = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.4-2 により、最小点であることは <InlineMath math="-\nabla f(x^{*}) \in N_C(x^{*})" /> と同値で、Theorem 5.4-3 により、これは <InlineMath math="-\nabla f(x^{*}) = A_I^{\top} \lambda" />（<InlineMath math="\lambda \ge 0" />）と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">半平面への射影で、この条件を実際に確かめます。</p>

            <ContentBox type="example" title="Example 5.4-5 (半平面への射影)">
                <p><InlineMath math="\min \{ (x_1 - 2)^2 + (x_2 - 1)^2 \mid x_1 + x_2 \le 2 \}" /> を考える。点 <InlineMath math="z = (2, 1)" /> は、<InlineMath math="x_1 + x_2 = 3 > 2" /> で領域の外にある。<InlineMath math="x^{*} = (3/2, 1/2)" /> では、<InlineMath math="x_1 + x_2 = 2" /> で制約が有効で、<InlineMath math="\nabla f(x^{*}) = (2 (3/2 - 2), \ 2 (1/2 - 1)) = (-1, -1)" /> である。<InlineMath math="A_I = (1, 1)" /> として、<InlineMath math="\nabla f(x^{*}) + \lambda A_I^{\top} = 0" /> は <InlineMath math="\lambda = 1 \ge 0" /> で成り立つ。Corollary 5.4-1 により、<InlineMath math="x^{*}" /> は最小点である。</p>
            </ContentBox>

            <p className="leading-relaxed">この条件が、制約が非線形になると、どう変わるかについて、補足します。</p>

            <ContentBox type="remark" title="非線形制約への拡張">
                <p>Corollary 5.4-1 の <InlineMath math="\lambda" /> は、制約の双対変数（ラグランジュ乗数）で、Example 5.4-4 の線形計画問題では、双対問題の最適解でした。制約が非線形の不等式 <InlineMath math="g_i(x) \le 0" /> のとき、法錐を、有効な制約の勾配 <InlineMath math="\nabla g_i(x)" /> の非負結合で表せるかどうかが問題になります。多面体では、いつでも成り立ちましたが、非線形では、制約の形によっては成り立ちません。この成否を決める条件（制約想定）と、そのもとでの最適性条件が、第6章の KKT 条件です。</p>
            </ContentBox>

            <p className="leading-relaxed">第5章では、凸集合と凸関数の基本的な性質と、最適性条件を調べました。次の章では、等式や非線形の不等式の制約をもつ、一般の制約付き最適化の条件を導きます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>制約なしの凸最適化問題では、<InlineMath math="0 \in \partial f(x^{*})" /> が、最小点であるための必要十分条件である。</li>
                    <li>制約付きでは、<InlineMath math="-\nabla f(x^{*}) \in N_C(x^{*})" /> が、必要十分条件である。法錐は、実行可能領域の、外向きの法線の全体である。</li>
                    <li>実行可能領域が多面体ならば、法錐は、有効な制約の法線の非負結合で表され、最適性条件は、<InlineMath math="\nabla f(x^{*}) + A_I^{\top} \lambda = 0" />、<InlineMath math="\lambda \ge 0" /> となる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
