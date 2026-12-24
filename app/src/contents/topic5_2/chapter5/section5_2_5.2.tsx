import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP52 } from '../figures/Figures';

export default function LowerSemicontinuityCoercivity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">直接法を成功させる条件は 2 つです。1 つ目は、最小化列が有界になること（強圧性）です。有界な列からは、反射的な空間で、弱収束する部分列が取り出せます（4-1 関数解析 の Theorem 5.4-4）。2 つ目は、弱収束する列の極限でエネルギーが大きくならないこと（弱下半連続性）です。弱収束は、強収束よりずっと弱いので、エネルギーが弱収束で連続になることは、一般にはありません。それでも、<b>下から</b>の評価なら、<InlineMath math="F" /> が <InlineMath math="\xi" /> について凸であれば、成り立ちます。</p>

            <p className="leading-relaxed">この節では、この 2 つの条件を定義し、具体的な汎関数で確かめます。<InlineMath math="\Omega" /> は有界な開集合、<InlineMath math="1 < p < \infty" />、<InlineMath math="p' = p/(p-1)" /> とし、許容関数は、境界で <InlineMath math="0" /> になる <InlineMath math="W_0^{1,p}(\Omega)" /> の関数とします（<InlineMath math="u_0 = 0" />）。また、ポアンカレ＝フリードリクスの不等式（Theorem 1.7-1）により、<InlineMath math="\|\nabla u\|_{L^p}" /> は、<InlineMath math="W_0^{1,p}" /> の、同値なノルムです。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強圧性</h2>

            <ContentBox type="definition" title="Definition 5.2-1 (強圧性と弱下半連続性)">
                <p>エネルギー汎関数 <InlineMath math="I: W_0^{1,p}(\Omega) \to (-\infty, \infty]" /> について、次のように定める。</p>
                <p>(1) <InlineMath math="I" /> が<b>強圧的</b>であるとは、<InlineMath math="\|u\|_{W^{1,p}} \to \infty" /> のとき、<InlineMath math="I[u] \to \infty" /> となることをいう。</p>
                <p>(2) <InlineMath math="I" /> が<b>弱下半連続</b>であるとは、<InlineMath math="W_0^{1,p}" /> で <InlineMath math="u_k \rightharpoonup u" />（弱収束）ならば、次が成り立つことをいう。</p>
                <BlockMath math="I[u] \le \liminf_{k\to\infty}I[u_k]" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (ノルムの弱下半連続性)">
                <p><InlineMath math="I[u] = \|\nabla u\|_{L^p}^p" /> は、強圧的で、弱下半連続である。強圧性は、ポアンカレの不等式から従う。弱下半連続性は、次のようにして分かる。<InlineMath math="u_k \rightharpoonup u" /> ならば、<InlineMath math="\nabla u_k \rightharpoonup \nabla u" />（<InlineMath math="L^p" /> で）で、<InlineMath math="\|\nabla u\|_{L^p} = \sup\{\int\nabla u \cdot \phi\,dx : \|\phi\|_{L^{p'}} \le 1\}" /> の、各 <InlineMath math="\phi" /> に対する <InlineMath math="\int\nabla u_k \cdot \phi\,dx" /> は、<InlineMath math="\int\nabla u \cdot \phi\,dx" /> に収束する。したがって、<InlineMath math="\int\nabla u \cdot \phi\,dx \le \liminf\|\nabla u_k\|_{L^p}" /> で、<InlineMath math="\phi" /> について上限をとると、<InlineMath math="\|\nabla u\|_{L^p} \le \liminf\|\nabla u_k\|_{L^p}" /> である。<InlineMath math="I" /> は弱収束で連続ではない。その例は、Example 5.2-3 で見る。</p>
            </ContentBox>

            <p className="leading-relaxed">汎関数の形から、強圧性が分かる、基本的な場合を述べます。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (成長条件による強圧性)">
                <p><InlineMath math="\alpha > 0" />、<InlineMath math="c \ge 0" />、<InlineMath math="f \in L^{p'}(\Omega)" /> とし、<InlineMath math="F(x, s, \xi) \ge \alpha|\xi|^p - f(x)s - c" /> とする。このとき、ある定数 <InlineMath math="C_1" /> について、すべての <InlineMath math="u \in W_0^{1,p}" /> に対し、次が成り立つ。</p>
                <BlockMath math="I[u] \ge \alpha\|\nabla u\|_{L^p}^p - C_1\|f\|_{L^{p'}}\|\nabla u\|_{L^p} - c|\Omega|" />
                <p>特に、<InlineMath math="I" /> は強圧的で、<InlineMath math="I" /> の値が <InlineMath math="M" /> 以下の <InlineMath math="u" /> の集合は、<InlineMath math="W_0^{1,p}" /> で有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ヘルダーの不等式とポアンカレ＝フリードリクスの不等式から、<InlineMath math="\left|\displaystyle \int fu\,dx\right| \le \|f\|_{L^{p'}}\|u\|_{L^p} \le C_1\|f\|_{L^{p'}}\|\nabla u\|_{L^p}" /> である。これを <InlineMath math="F" /> の下からの評価に代入して積分すると、不等式を得る。<InlineMath math="p > 1" /> なので、右辺は、<InlineMath math="a = \|\nabla u\|_{L^p} \to \infty" /> で <InlineMath math="+\infty" /> に発散する（<InlineMath math="a^p" /> が、<InlineMath math="a" /> の 1 次の項より速く増える）。<InlineMath math="I[u] \le M" /> ならば、右辺が <InlineMath math="M" /> 以下なので、<InlineMath math="a" /> は、<InlineMath math="M" />、<InlineMath math="f" />、<InlineMath math="c" /> だけで決まる定数以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 5.2-1 の下界が、どの程度のものかを、具体的に確かめます。</p>

            <ContentBox type="example" title="Example 5.2-2 (強圧性の下界)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 2" />、<InlineMath math="F = \dfrac{1}{2}\xi^2 - s" />（<InlineMath math="\alpha = \dfrac{1}{2}" />、<InlineMath math="f = 1" />、<InlineMath math="c = 0" />）とする。ポアンカレの不等式の最良定数は <InlineMath math="\|u\| \le \|u'\|/\pi" />（Example 1.7-1）なので、<InlineMath math="a = \|u'\|" /> として、<InlineMath math="I[u] \ge \dfrac{1}{2}a^2 - \dfrac{a}{\pi}" /> である。右辺は、<InlineMath math="a = \dfrac{1}{\pi}" /> で最小値 <InlineMath math="-\dfrac{1}{2\pi^2} \approx -0.0507" /> をとる。実際の最小値 <InlineMath math="-\dfrac{1}{24} \approx -0.0417" />（Example 5.1-2）は、この下界より大きく、矛盾しない。また、<InlineMath math="I[u] \le 0" /> ならば、<InlineMath math="a \le \dfrac{2}{\pi}" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱下半連続性</h2>

            <p className="leading-relaxed">弱下半連続性は、<InlineMath math="F" /> の <InlineMath math="\xi" /> についての凸性から従います。証明には、4-1 関数解析 の Theorem 5.3-2（マズールの定理）を使います。弱収束する列の凸結合は、強収束する列を作れる、という内容です。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (凸な汎関数の弱下半連続性)">
                <p><InlineMath math="F: \Omega \times \mathbb{R}^n \to [0, \infty)" /> は、<InlineMath math="x" /> について可測、<InlineMath math="\xi" /> について連続で凸とし、<InlineMath math="f \in L^{p'}(\Omega)" /> とする。このとき、次の汎関数は、<InlineMath math="W_0^{1,p}(\Omega)" /> で弱下半連続である。</p>
                <BlockMath math="I[u] = \int_\Omega F(x, \nabla u(x))\,dx - \int_\Omega f(x)\,u(x)\,dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u_k \rightharpoonup u" /> とし、<InlineMath math="\ell = \liminf I[u_k]" /> とおく。<InlineMath math="\ell = \infty" /> なら明らかなので、<InlineMath math="\ell < \infty" /> とし、部分列をとって、<InlineMath math="I[u_k] \to \ell" /> としてよい。<InlineMath math="u \mapsto \int fu" /> は有界な線形汎関数なので、弱収束で連続で、<InlineMath math="\int fu_k \to \int fu" /> である。<InlineMath math="I_0[u] = \int F(x, \nabla u)\,dx" /> とおくと、<InlineMath math="I_0[u_k] \to \ell_0 = \ell + \int fu" /> である。以下、<InlineMath math="I_0[u] \le \ell_0" /> を示す。</p>
                <p>マズールの定理により、各 <InlineMath math="j" /> に対し、<InlineMath math="u_k" />（<InlineMath math="k \ge j" />）の凸結合 <InlineMath math="\displaystyle v_j = \displaystyle \sum_{k=j}^{N_j}\lambda_{jk}u_k" />（<InlineMath math="\lambda_{jk} \ge 0" />、<InlineMath math="\displaystyle \sum_k\lambda_{jk} = 1" />）で、<InlineMath math="\|v_j - u\|_{W^{1,p}} < 1/j" /> となるものがある。<InlineMath math="F(x, \cdot)" /> の凸性から、<InlineMath math="\displaystyle F(x, \nabla v_j) \le \sum_k\lambda_{jk}F(x, \nabla u_k)" /> で、積分すると、<InlineMath math="\displaystyle I_0[v_j] \le \sup_{k \ge j}I_0[u_k]" /> である。右辺は、<InlineMath math="j \to \infty" /> で <InlineMath math="\ell_0" /> に収束する。</p>
                <p><InlineMath math="\nabla v_j \to \nabla u" />（<InlineMath math="L^p" /> で）なので、部分列で、ほとんどすべての <InlineMath math="x" /> で <InlineMath math="\nabla v_j(x) \to \nabla u(x)" /> となる。<InlineMath math="F" /> は <InlineMath math="\xi" /> について連続なので、<InlineMath math="F(x, \nabla v_j) \to F(x, \nabla u)" /> で、<InlineMath math="F \ge 0" /> なので、ファトゥの補題により、<InlineMath math="I_0[u] \le \liminf I_0[v_j] \le \ell_0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">弱収束のもとで、エネルギーが、実際に下がる例を見ます。</p>

            <ContentBox type="example" title="Example 5.2-3 (弱収束のもとでのエネルギーの下がり方)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 2" />、<InlineMath math="F = \dfrac{1}{2}\xi^2" />（<InlineMath math="f = 0" />）、<InlineMath math="u_k = \dfrac{1}{k}\sin k\pi x" /> とする。<InlineMath math="u_k \rightharpoonup 0" />（<InlineMath math="H_0^1" /> で）で、<InlineMath math="I[u_k] = \dfrac{1}{2}\cdot\dfrac{\pi^2}{2} = \dfrac{\pi^2}{4} \approx 2.467" />、<InlineMath math="I[0] = 0" /> である。Theorem 5.2-1 の不等式 <InlineMath math="I[0] \le \liminf I[u_k]" /> は、<InlineMath math="0 < 2.467" /> で、真の不等式として成り立つ。差は、<InlineMath math="u_k" /> の振動に、エネルギーが閉じ込められていることを表す。</p>
            </ContentBox>

            <p className="leading-relaxed">凸性が欠けると、下半連続性は、一般に成り立ちません。</p>

            <p className="leading-relaxed">弱下半連続性が成り立たない例を、<InlineMath math="F" /> が凸でない場合に、具体的に作ります。</p>

            <ContentBox type="example" title={<span>Example 5.2-4 (凸でない <InlineMath math="F" /> の例)</span>}>
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 2" />、<InlineMath math="F = (\xi^2 - 1)^2 + s^2" /> とする。<InlineMath math="F" /> は、<InlineMath math="\xi" /> について凸ではない。<InlineMath math="u_k(x) = \operatorname{dist}\bigl(x, \tfrac{1}{k}\mathbb{Z}\bigr)" />（周期 <InlineMath math="\tfrac{1}{k}" /> の、のこぎり波）とすると、<InlineMath math="u_k(0) = u_k(1) = 0" /> で、<InlineMath math="|u_k'| = 1" /> なので、<InlineMath math="\displaystyle I[u_k] = \displaystyle \int_0^1u_k^2\,dx = \dfrac{1}{12k^2} \to 0" /> である（三角波の高さ <InlineMath math="\tfrac{1}{2k}" /> の 2 乗の平均は、高さの 2 乗の <InlineMath math="\tfrac{1}{3}" />）。一方、<InlineMath math="0 \le u_k \le \dfrac{1}{2k}" /> から、<InlineMath math="u_k \to 0" /> は一様収束で、<InlineMath math="H^1" /> で有界なので、弱収束でもある。ところが、<InlineMath math="\displaystyle I[0] = \displaystyle \int_0^1(0 - 1)^2dx = 1" /> で、<InlineMath math="I[0] > \liminf I[u_k] = 0" /> となり、弱下半連続性が成り立たない。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>のこぎり波 <InlineMath math="u_4" />（Example 5.2-4。<InlineMath math="|u_4'| = 1" /> で、最大値は <InlineMath math="1/8" />。<InlineMath math="k \to \infty" /> で <InlineMath math="0" /> に一様収束する）</>}>
                <FigP52 />
            </Figure>

            <p className="leading-relaxed">この例から、凸性の役割を、読み取ります。</p>

            <ContentBox type="remark" title="凸性の役割と一般化">
                <p>Example 5.2-4 は、直接法の限界を示します。<InlineMath math="\inf I = 0" /> ですが、最小元は存在しません。<InlineMath math="I[u] = 0" /> ならば、<InlineMath math="u = 0" /> かつ <InlineMath math="|u'| = 1" /> が、ほとんどすべての <InlineMath math="x" /> で成り立つ必要があり、これは矛盾するからです。最小化列は、のこぎり波のように、勾配の向きを細かく振動させて、<InlineMath math="|u'| = 1" /> を保ちながら、<InlineMath math="u" /> を <InlineMath math="0" /> に近づけようとします。この現象は、複数の相が共存する材料の微細構造を表すものとして、物理的にも重要です。</p>
                <p><InlineMath math="\xi" /> についての凸性は、弱下半連続性に十分ですが、必要条件ではありません。<InlineMath math="u" /> が多次元のベクトル値のときは、<b>準凸性</b>（モリー）という、より弱い条件が、必要十分になります。また、<InlineMath math="F" /> が <InlineMath math="s" /> にも依存する場合は、<InlineMath math="F" /> が <InlineMath math="\xi" /> について凸で、下から押さえられていれば、同様の結果が成り立ちます（トネリの定理）。ここでは、その証明は省きます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、強圧性が最小化列の有界性を、凸性が弱下半連続性を与えることを示しました。次の §5.3 では、これらを組み合わせて、最小元の存在定理を証明します。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>強圧性は、<InlineMath math="I[u] \to \infty" />（<InlineMath math="\|u\| \to \infty" />）で、成長条件 <InlineMath math="F \ge \alpha|\xi|^p - fs - c" />（<InlineMath math="p > 1" />）から従い、最小化列の有界性を与える（Proposition 5.2-1）。</li>
                    <li><InlineMath math="F" /> が <InlineMath math="\xi" /> について凸ならば、<InlineMath math="I" /> は弱下半連続である。証明は、マズールの定理による凸結合と、ファトゥの補題を使う（Theorem 5.2-1）。</li>
                    <li>凸性が欠けると、下半連続性は壊れ、のこぎり波の最小化列のように、最小元が存在しないことがある（Example 5.2-4）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
