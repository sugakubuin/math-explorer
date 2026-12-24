import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InequalityConstraints() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">不等式の制約をもつ問題では、最小点で、不等式が等号になっている（有効である）制約と、ゆとりがある（有効でない）制約とが、混在します。有効でない制約は、最小点の近くでは、あってもなくても同じなので、最小点の条件に影響しません。有効な制約だけが、最小点で、どの方向に動けるかを制限します。</p>

            <p className="leading-relaxed">この節では、一般の制約付き最適化問題を定義し、実行可能領域への「動ける方向」を、接線錐として厳密に定式化します。そして、局所最小点では、接線錐のどの方向に動いても、目的関数が減らない、という、幾何的な必要条件を証明します。次の節で、この条件を、勾配の言葉（KKT 条件）に言い換えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の制約付き最適化問題</h2>

            <ContentBox type="definition" title="Definition 6.2-1 (制約付き最適化問題と有効な制約)">
                <p><InlineMath math="C^1" /> 級の関数 <InlineMath math="f, g_1, \ldots, g_m, h_1, \ldots, h_p : \mathbb{R}^n \to \mathbb{R}" /> に対し、次の問題を考える。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & f(x) \\ \text{subject to} \quad & g_i(x) \le 0 \ (i = 1, \ldots, m) \\ & h_j(x) = 0 \ (j = 1, \ldots, p) \end{aligned}" />
                <p>実行可能領域を <InlineMath math="C" /> と書く。<InlineMath math="\bar{x} \in C" /> で <InlineMath math="g_i(\bar{x}) = 0" /> となる <InlineMath math="i" /> を、<InlineMath math="\bar{x}" /> で<b>有効な</b>不等式制約といい、その添字の集合を <InlineMath math="\mathcal{A}(\bar{x})" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (円板上の最小化)">
                <p><InlineMath math="\min \{ x_1 + x_2 \mid g(x) = x_1^2 + x_2^2 - 2 \le 0 \}" /> は、円板上で <InlineMath math="x_1 + x_2" /> を最小化する問題である。点 <InlineMath math="(-1, -1)" /> では <InlineMath math="g = 0" /> で、不等式制約は有効である。原点では <InlineMath math="g = -2 < 0" /> で、有効でない。</p>
            </ContentBox>

            <p className="leading-relaxed">有効でない制約は、連続性から、最小点の近くでは、成り立ち続けます。したがって、有効でない制約は、取り除いて考えてよいことが分かります。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (有効でない制約の無視)">
                <p><InlineMath math="\bar{x}" /> が問題の局所最小点ならば、<InlineMath math="\bar{x}" /> は、有効な不等式制約と等式制約だけをもつ問題の、局所最小点でもある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有効でない <InlineMath math="i" /> では <InlineMath math="g_i(\bar{x}) < 0" /> で、<InlineMath math="g_i" /> は連続なので、<InlineMath math="\bar{x}" /> の近傍 <InlineMath math="U" /> で <InlineMath math="g_i < 0" /> である。したがって、<InlineMath math="U" /> の中では、有効でない制約は、すべての点で成り立つので、実行可能領域は、有効な制約だけの問題と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">接線錐と線形化錐</h2>

            <p className="leading-relaxed">実行可能な点 <InlineMath math="\bar{x}" /> から、実行可能領域の中を、どの方向に動けるかを、極限として定義します。曲がった領域では、直線に沿って動けなくても、曲線に沿って動けることがあるためです。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (接線錐と線形化錐)">
                <p><InlineMath math="\bar{x} \in C" /> に対し、次の集合を、<InlineMath math="\bar{x}" /> における <InlineMath math="C" /> の<b>接線錐</b>（tangent cone）という。</p>
                <BlockMath math="T_C(\bar{x}) = \left\{ d \ \middle| \ \exists x_k \in C, \ t_k \downarrow 0: \ x_k \to \bar{x}, \ \frac{x_k - \bar{x}}{t_k} \to d \right\}" />
                <p>また、制約の勾配で定まる次の集合を、<b>線形化錐</b>（linearized cone）という。</p>
                <BlockMath math="L(\bar{x}) = \{ d \mid \nabla g_i(\bar{x})^{\top} d \le 0 \ (i \in \mathcal{A}(\bar{x})), \ \nabla h_j(\bar{x})^{\top} d = 0 \ (\forall j) \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (円板と円周)">
                <p>円板 <InlineMath math="C = \{ x_1^2 + x_2^2 \le 1 \}" /> の点 <InlineMath math="\bar{x} = (1, 0)" /> では、<InlineMath math="\mathcal{A} = \{1\}" />、<InlineMath math="\nabla g = (2, 0)" /> で、<InlineMath math="L = \{ d \mid d_1 \le 0 \}" /> である。円板の点は、<InlineMath math="d_1 \le 0" /> の任意の方向に向かって、<InlineMath math="\bar{x}" /> に近づけるので、<InlineMath math="T_C(\bar{x}) = \{ d_1 \le 0 \}" /> で、<InlineMath math="T_C = L" /> である。</p>
                <p className="mt-2">円周 <InlineMath math="C = \{ x_1^2 + x_2^2 = 1 \}" /> では、<InlineMath math="\nabla h = (2, 0)" /> で、<InlineMath math="L = \{ d_1 = 0 \}" /> である。円周上の点 <InlineMath math="x_k = (\cos \theta_k, \sin \theta_k)" />（<InlineMath math="\theta_k \to 0" />）をとると、<InlineMath math="(x_k - \bar{x}) / \theta_k \to (0, 1)" /> となるので、<InlineMath math="(0, \pm 1) \in T_C" /> で、<InlineMath math="T_C = L" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">接線錐は、いつでも、線形化錐に含まれます。逆の包含（<InlineMath math="T_C = L" />）は、制約の形によっては、成り立ちません。それを保証する条件が、§6.4 の制約想定です。</p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (接線錐と線形化錐)">
                <p>すべての <InlineMath math="\bar{x} \in C" /> について、<InlineMath math="T_C(\bar{x}) \subseteq L(\bar{x})" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d \in T_C(\bar{x})" /> とし、<InlineMath math="x_k, t_k" /> を定義のとおりとする。<InlineMath math="i \in \mathcal{A}(\bar{x})" /> について、<InlineMath math="g_i(x_k) \le 0 = g_i(\bar{x})" /> で、テイラー展開により、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} 0 &\ge \frac{g_i(x_k) - g_i(\bar{x})}{t_k} \\ &= \nabla g_i(\bar{x})^{\top} \frac{x_k - \bar{x}}{t_k} + \frac{o(\|x_k - \bar{x}\|)}{t_k} \end{aligned}" />
                <p className="mt-2">右辺の第 1 項は <InlineMath math="\nabla g_i(\bar{x})^{\top} d" /> に収束する。<InlineMath math="\|x_k - \bar{x}\| / t_k" /> は有界なので、第 2 項は 0 に収束する。したがって、<InlineMath math="\nabla g_i(\bar{x})^{\top} d \le 0" /> である。等式制約では、左辺が 0 なので、<InlineMath math="\nabla h_j(\bar{x})^{\top} d = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">接線錐を使うと、局所最小点の必要条件が、最も一般的な形で書けます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (局所最小点の必要条件)">
                <p><InlineMath math="\bar{x}" /> が問題の局所最小点ならば、すべての <InlineMath math="d \in T_C(\bar{x})" /> について、次が成り立つ。</p>
                <BlockMath math="\nabla f(\bar{x})^{\top} d \ge 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d \in T_C(\bar{x})" /> と、定義の <InlineMath math="x_k, t_k" /> をとる。<InlineMath math="k" /> が大きいとき、<InlineMath math="x_k" /> は、<InlineMath math="\bar{x}" /> の近くの実行可能な点なので、<InlineMath math="f(x_k) \ge f(\bar{x})" /> である。テイラー展開により、次を得る。</p>
                <BlockMath math="\begin{aligned} 0 &\le \frac{f(x_k) - f(\bar{x})}{t_k} \\ &= \nabla f(\bar{x})^{\top} \frac{x_k - \bar{x}}{t_k} + \frac{o(\|x_k - \bar{x}\|)}{t_k} \end{aligned}" />
                <p className="mt-2"><InlineMath math="k \to \infty" /> として、<InlineMath math="0 \le \nabla f(\bar{x})^{\top} d" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 6.2-1 の問題で、この必要条件を確かめます。</p>

            <ContentBox type="example" title="Example 6.2-3 (円板上の最小化の必要条件)">
                <p>Example 6.2-1 の最小点 <InlineMath math="\bar{x} = (-1, -1)" /> では、<InlineMath math="\nabla g = (2 \bar{x}_1, 2 \bar{x}_2) = (-2, -2)" />、接線錐は <InlineMath math="T = \{ d \mid -2 d_1 - 2 d_2 \le 0 \} = \{ d_1 + d_2 \ge 0 \}" /> で、<InlineMath math="\nabla f = (1, 1)" /> である。<InlineMath math="T" /> のすべての <InlineMath math="d" /> で、<InlineMath math="\nabla f^{\top} d = d_1 + d_2 \ge 0" /> となり、必要条件を満たす。</p>
                <p className="mt-2">一方、実行可能領域の内部の点、たとえば原点は、<InlineMath math="T = \mathbb{R}^2" /> なので、<InlineMath math="d = -\nabla f = (-1, -1)" /> で <InlineMath math="\nabla f^{\top} d = -2 < 0" /> となり、必要条件を満たさない。原点は最小点ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.2-1 の条件は、接線錐という幾何的な対象に関する条件で、そのままでは、計算に使えません。勾配だけで書けるのは、線形化錐です。</p>

            <ContentBox type="remark" title="幾何的な条件から代数的な条件へ">
                <p>必要条件を、「すべての <InlineMath math="d \in T_C" /> で <InlineMath math="\nabla f^{\top} d \ge 0" />」から、<InlineMath math="T_C" /> を線形化錐 <InlineMath math="L" /> に置き換えた、「すべての <InlineMath math="d \in L" /> で <InlineMath math="\nabla f^{\top} d \ge 0" />」に取り替えるためには、<InlineMath math="T_C = L" /> が成り立つことが必要です。Lemma 6.2-1 の包含は、<InlineMath math="L" /> のほうが大きいので、置き換えると条件は強くなります。§6.4 で、<InlineMath math="T_C = L" /> を保証する制約想定を調べます。置き換えが可能ならば、<InlineMath math="L" /> が多面錐なので、第5章の法錐の計算（Theorem 5.4-3）を使い、条件を、勾配の言葉に書き直せます。これが、次の節の KKT 条件です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、この方針で、KKT 条件を導きます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有効でない不等式制約は、局所最小点の近くでは、無視してよい。</li>
                    <li>接線錐は、実行可能領域の中を、動ける方向の極限で、接線錐は線形化錐に含まれる。</li>
                    <li>局所最小点では、接線錐のすべての方向 <InlineMath math="d" /> で <InlineMath math="\nabla f^{\top} d \ge 0" /> となる。</li>
                    <li>この条件を勾配の言葉にするには、接線錐と線形化錐が一致する必要がある。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
