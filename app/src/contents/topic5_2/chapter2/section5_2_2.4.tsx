import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MaximumPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">楕円型方程式の解には、関数解析とは別の、解の大小関係を直接みる性質があります。それが最大値原理で、「解は内部で境界値より大きくならない」ことをいいます。微分方程式II では、ラプラス方程式と熱方程式について、この性質を調べました。この節では、一般の楕円型作用素について、弱最大値原理と強最大値原理を証明し、さらに、ソボレフ空間の弱解に対しても、同様の原理が成り立つことを示します。最大値原理は、解の一意性と、解の大小の比較（比較原理）を与えます。</p>

            <p className="leading-relaxed">この節の前半では、作用素を非発散形で考えます。<InlineMath math="\Omega" /> を有界な開集合とし、<InlineMath math="u \in C^2(\Omega) \cap C(\bar{\Omega})" /> に対し、次のようにおきます。ここで、<InlineMath math="a_{ij} = a_{ji}" /> は、<InlineMath math="\displaystyle \sum a_{ij}\xi_i\xi_j \ge \theta|\xi|^2" /> をみたす有界な関数、<InlineMath math="b_i, c" /> は有界な関数です。</p>

            <BlockMath math="Lu = -\sum_{i,j}a_{ij}\,\partial_{ij}u + \sum_ib_i\,\partial_iu + c\,u" />


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱最大値原理</h2>

            <ContentBox type="theorem" title="Theorem 2.4-1 (弱最大値原理)">
                <p><InlineMath math="Lu \le 0" />（<InlineMath math="\Omega" /> 内）とする。</p>
                <p>(1) <InlineMath math="c = 0" /> ならば、<InlineMath math="\displaystyle \max_{\bar{\Omega}}u = \max_{\partial\Omega}u" /> である。</p>
                <p>(2) <InlineMath math="c \ge 0" /> ならば、<InlineMath math="\displaystyle \max_{\bar{\Omega}}u \le \max_{\partial\Omega}u^+" /> である（<InlineMath math="u^+ = \max(u, 0)" />）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\lambda > \dfrac{\sup|b|}{\theta}" /> をとり、<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="v = u + \varepsilon e^{\lambda x_1}" /> とおく。<InlineMath math="L(e^{\lambda x_1}) = (-a_{11}\lambda^2 + b_1\lambda)e^{\lambda x_1} \le \lambda(-\theta\lambda + \sup|b|)e^{\lambda x_1} < 0" /> なので、<InlineMath math="Lv = Lu + \varepsilon L(e^{\lambda x_1}) < 0" /> である。<InlineMath math="v" /> が <InlineMath math="\Omega" /> の内点 <InlineMath math="x_0" /> で最大になるとすると、<InlineMath math="\nabla v(x_0) = 0" />、ヘッセ行列 <InlineMath math="D^2v(x_0)" /> は半負定値なので、<InlineMath math="-\displaystyle \sum a_{ij}\partial_{ij}v(x_0) \ge 0" /> （正定値な <InlineMath math="(a_{ij})" /> と半負定値な行列の積のトレース）となり、<InlineMath math="Lv(x_0) \ge 0" /> で矛盾する。よって、<InlineMath math="\displaystyle \max_{\bar{\Omega}}v = \max_{\partial\Omega}v" /> で、<InlineMath math="\varepsilon \to 0" /> とすると (1) を得る。</p>
                <p>(2) <InlineMath math="\Omega^+ = \{x : u(x) > 0\}" /> とする。<InlineMath math="\Omega^+" /> 上で、<InlineMath math="L_0u = Lu - cu \le -cu \le 0" /> なので、(1) を <InlineMath math="\Omega^+" /> と <InlineMath math="L_0" /> に使うと、<InlineMath math="\displaystyle \max_{\overline{\Omega^+}}u = \max_{\partial\Omega^+}u" /> である。<InlineMath math="\partial\Omega^+" /> 上では、<InlineMath math="u = 0" />（<InlineMath math="\Omega" /> の内部の点）か、<InlineMath math="\partial\Omega" /> の点なので、<InlineMath math="\displaystyle u \le \max_{\partial\Omega}u^+" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">弱最大値原理から、方程式の一意性と、境界値についての単調性が従います。</p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (一意性と比較原理)">
                <p><InlineMath math="c \ge 0" /> とし、<InlineMath math="u, w \in C^2(\Omega) \cap C(\bar{\Omega})" /> について、<InlineMath math="Lu \le Lw" />（<InlineMath math="\Omega" /> 内）、<InlineMath math="u \le w" />（<InlineMath math="\partial\Omega" /> 上）ならば、<InlineMath math="\Omega" /> 全体で <InlineMath math="u \le w" /> である。特に、<InlineMath math="Lu = Lw" /> かつ <InlineMath math="u = w" />（<InlineMath math="\partial\Omega" /> 上）ならば、<InlineMath math="u = w" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z = u - w" /> に Theorem 2.4-1 (2) を適用する。<InlineMath math="Lz \le 0" />、<InlineMath math="z \le 0" />（<InlineMath math="\partial\Omega" /> 上）なので、<InlineMath math="z^+ = 0" /> が境界上で成り立ち、<InlineMath math="z \le 0" /> である。一意性は、<InlineMath math="u \le w" /> と <InlineMath math="w \le u" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の例は、仮定 <InlineMath math="c \ge 0" /> が必要であることを示します。</p>

            <ContentBox type="example" title={<span>Example 2.4-1 (<InlineMath math="c < 0" /> では成り立たない例)</span>}>
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="Lu = -u'' - \pi^2u" />（<InlineMath math="c = -\pi^2 < 0" />）とする。<InlineMath math="u(x) = \sin\pi x" /> は、<InlineMath math="Lu = 0 \le 0" /> をみたし、<InlineMath math="u(0) = u(1) = 0" /> だが、<InlineMath math="\Omega" /> 内で <InlineMath math="u > 0" /> である。弱最大値原理 (2) が成り立つなら <InlineMath math="u \le 0" /> のはずなので、<InlineMath math="c \ge 0" /> の仮定を外すと原理は成り立たない。これは、<InlineMath math="\pi^2" /> が、<InlineMath math="-d^2/dx^2" /> の固有値（§2.5）であることに対応する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強最大値原理</h2>

            <p className="leading-relaxed">強最大値原理は、解が内部で最大値をとるなら、定数であることを言います。証明には、ホップの補題を使います。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (ホップの補題)">
                <p><InlineMath math="c = 0" />、<InlineMath math="Lu \le 0" />（<InlineMath math="\Omega" /> 内）、<InlineMath math="u \in C^2(\Omega) \cap C^1(\Omega \cup \{x_0\})" /> とする。<InlineMath math="x_0 \in \partial\Omega" /> が、内側から接する球 <InlineMath math="B \subset \Omega" />（<InlineMath math="x_0 \in \partial B" />）をもち、<InlineMath math="u(x_0) > u(x)" />（すべての <InlineMath math="x \in B" />）ならば、外向き法線微分は <InlineMath math="\dfrac{\partial u}{\partial\nu}(x_0) > 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B = B(y, R)" />、<InlineMath math="y = 0" /> としてよい。環 <InlineMath math="A = \{R/2 < |x| < R\}" /> で、補助関数 <InlineMath math="v(x) = e^{-\alpha|x|^2} - e^{-\alpha R^2}" /> を考える。<InlineMath math="\partial_{ij}v = (4\alpha^2x_ix_j - 2\alpha\delta_{ij})e^{-\alpha|x|^2}" /> なので、次を得る。</p>
                <BlockMath math="Lv = e^{-\alpha|x|^2}\Bigl(-4\alpha^2\sum a_{ij}x_ix_j + 2\alpha\sum a_{ii} - 2\alpha\,b\cdot x\Bigr)" />
                <p><InlineMath math="\sum a_{ij}x_ix_j \ge \theta|x|^2 \ge \theta R^2/4" /> なので、<InlineMath math="\alpha" /> を大きくとると、<InlineMath math="A" /> 全体で <InlineMath math="Lv < 0" /> である。</p>
                <p><InlineMath math="|x| = R/2" /> の球面（コンパクト）で、<InlineMath math="u < u(x_0) = M" /> なので、<InlineMath math="u - M \le -\delta < 0" /> となる <InlineMath math="\delta" /> がある。<InlineMath math="\varepsilon > 0" /> を、<InlineMath math="\varepsilon v \le \delta" />（<InlineMath math="|x| = R/2" /> 上）となるように選び、<InlineMath math="w = u - M + \varepsilon v" /> とおく。<InlineMath math="|x| = R/2" /> では <InlineMath math="w \le 0" />、<InlineMath math="|x| = R" /> では <InlineMath math="v = 0" /> かつ <InlineMath math="u \le M" /> なので <InlineMath math="w \le 0" /> で、<InlineMath math="Lw = Lu + \varepsilon Lv < 0" /> である。弱最大値原理（Theorem 2.4-1 (1)）を <InlineMath math="A" /> に使うと、<InlineMath math="A" /> 全体で <InlineMath math="w \le 0" /> である。<InlineMath math="w(x_0) = 0" /> なので、<InlineMath math="x_0" /> で外向きの微分 <InlineMath math="\partial_\nu w(x_0) \ge 0" /> で、<InlineMath math="\partial_\nu u(x_0) \ge -\varepsilon\partial_\nu v(x_0) = 2\alpha\varepsilon Re^{-\alpha R^2} > 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ホップの補題から、強最大値原理が得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (強最大値原理)">
                <p><InlineMath math="\Omega" /> を連結とし、<InlineMath math="c = 0" />、<InlineMath math="Lu \le 0" />（<InlineMath math="\Omega" /> 内）、<InlineMath math="u \in C^2(\Omega)" /> とする。<InlineMath math="u" /> が <InlineMath math="\Omega" /> の内点で最大値 <InlineMath math="M" /> をとるならば、<InlineMath math="u \equiv M" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Sigma = \{x \in \Omega : u(x) = M\}" /> とおく。<InlineMath math="\Sigma" /> は、<InlineMath math="\Omega" /> で閉かつ空でない。<InlineMath math="\Sigma \ne \Omega" /> と仮定する。<InlineMath math="\Omega\setminus\Sigma" /> の点 <InlineMath math="y" /> で、<InlineMath math="\Sigma" /> までの距離が <InlineMath math="\partial\Omega" /> までの距離より小さいものをとる。<InlineMath math="\Sigma" /> に最も近い点 <InlineMath math="x_0" /> までの距離を <InlineMath math="R" /> とし、<InlineMath math="B = B(y, R)" /> をとると、<InlineMath math="B \subset \Omega\setminus\Sigma" />（<InlineMath math="B" /> 内で <InlineMath math="u < M" />）で、<InlineMath math="x_0 \in \partial B \cap \Sigma" /> である。</p>
                <p>Lemma 2.4-1 により、<InlineMath math="\partial_\nu u(x_0) > 0" /> である。一方、<InlineMath math="x_0" /> は <InlineMath math="u" /> の内点での最大点なので、<InlineMath math="\nabla u(x_0) = 0" /> で、矛盾する。よって、<InlineMath math="\Sigma = \Omega" /> で、<InlineMath math="u \equiv M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱解に対する最大値原理</h2>

            <p className="leading-relaxed">ソボレフ空間の弱解では、<InlineMath math="u" /> が 2 階微分可能とは限らないので、上の議論は使えません。代わりに、<InlineMath math="u^+" /> をテスト関数にします。</p>

            <ContentBox type="theorem" title="Theorem 2.4-3 (弱解の最大値原理)">
                <p><InlineMath math="a_{ij}" /> が一様楕円的で、<InlineMath math="b_i = 0" />、<InlineMath math="c \ge 0" /> とする。<InlineMath math="u \in H^1(\Omega)" /> が、<InlineMath math="u^+ \in H_0^1(\Omega)" />（<InlineMath math="u \le 0" /> on <InlineMath math="\partial\Omega" /> の弱い意味）をみたし、すべての <InlineMath math="v \in H_0^1" />、<InlineMath math="v \ge 0" /> について <InlineMath math="B[u, v] \le 0" /> ならば、ほとんどすべての点で <InlineMath math="u \le 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v = u^+ \in H_0^1(\Omega)" /> は非負なので、<InlineMath math="B[u, u^+] \le 0" /> である。Proposition 1.3-1 により、<InlineMath math="\nabla u^+ = \mathbf{1}_{\{u > 0\}}\nabla u" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned}B[u, u^+] &= \int\sum a_{ij}\,\partial_ju\,\partial_iu^+\,dx + \int c\,uu^+\,dx \\ &= \int\sum a_{ij}\,\partial_ju^+\,\partial_iu^+\,dx + \int c\,(u^+)^2dx \\ &\ge \theta\|\nabla u^+\|_2^2\end{aligned}" />
                <p>よって、<InlineMath math="\|\nabla u^+\|_2 = 0" /> で、ポアンカレ＝フリードリクスの不等式（Theorem 1.7-1）により、<InlineMath math="u^+ = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、弱解の最大値原理（正値性の保存）を確かめます。</p>

            <ContentBox type="example" title="Example 2.4-2 (正値性の保存)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="f \ge 0" /> とする。弱解 <InlineMath math="u \in H_0^1" /> は、<InlineMath math="B[u, v] = (f, v) \ge 0" />（<InlineMath math="v \ge 0" />）なので、<InlineMath math="-u" /> に Theorem 2.4-3 を適用して、<InlineMath math="u \ge 0" /> である。たとえば、Example 2.1-2 の <InlineMath math="f = \mathbf{1}_{(1/2, 1)}" /> では、解 <InlineMath math="u" /> は、<InlineMath math="[0, 1/2]" /> で <InlineMath math="x/8 \ge 0" />、<InlineMath math="[1/2, 1]" /> で <InlineMath math="-\dfrac{x^2}{2} + \dfrac{5x}{8} - \dfrac{1}{8} = \dfrac{(1 - x)(4x - 1)}{8} \ge 0" /> で、確かに非負である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、最大値原理を使った解の評価の仕方を述べます。</p>

            <ContentBox type="remark" title="最大値原理の応用">
                <p>最大値原理は、方程式の「大域的な」構造を使う方法で、エネルギー法とは独立です。比較原理を使うと、解の上界・下界を、既知の簡単な関数（バリア関数）との比較で与えられます。非線形方程式の、劣解・優解の方法（§6.1）や、固有値問題での第 1 固有関数の符号（§2.5）、熱方程式の解の評価（§3.4）に使われます。</p>
                <p>最大値原理は、スカラーの方程式に固有の性質で、連立系（たとえば、弾性体の方程式）では、一般には成り立ちません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、最大値原理を、古典解と弱解の両方について示しました。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="c = 0" /> で <InlineMath math="Lu \le 0" /> なら、<InlineMath math="u" /> の最大値は境界でとられ、<InlineMath math="c \ge 0" /> なら <InlineMath math="\displaystyle \max u \le \max_{\partial\Omega}u^+" /> である（弱最大値原理、Theorem 2.4-1）。一意性と比較原理が従う（Corollary 2.4-1）。<InlineMath math="c < 0" /> では成り立たない（Example 2.4-1）。</li>
                    <li>連結な領域で、内点で最大値をとる解は定数である（強最大値原理、Theorem 2.4-2）。証明は、ホップの補題（Lemma 2.4-1）による。</li>
                    <li>弱解にも、<InlineMath math="u^+" /> をテスト関数とした最大値原理が成り立つ（Theorem 2.4-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
