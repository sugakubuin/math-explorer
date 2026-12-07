import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConvergenceCauchyOpenSets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ノルムが距離を定めることがわかったので、収束・コーシー列・開集合といった位相の言葉をノルム空間で整理します。無限次元の空間では、部分空間が閉じているとは限らないなど、有限次元にはない現象が現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束とコーシー列</h2>
            <p className="leading-relaxed">まず、点列の収束を確認します。関数の空間では、どのノルムを使うかによって収束の意味が変わります。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (ノルム収束とコーシー列)">
                <p>ノルム空間 <InlineMath math="X" /> の点列 <InlineMath math="(x_n)" /> が <InlineMath math="x \in X" /> に<b>ノルム収束（norm convergence）</b>する、または<b>強収束（strong convergence）</b>するとは、<InlineMath math="\|x_n - x\| \to 0" /> となることをいい、<InlineMath math="x_n \to x" /> と書く。また、任意の <InlineMath math="\varepsilon > 0" /> に対して番号 <InlineMath math="N" /> が存在し、<InlineMath math="m, n \ge N" /> ならば</p>
                <BlockMath math="\|x_m - x_n\| < \varepsilon" />
                <p>となるとき、<InlineMath math="(x_n)" /> を<b>コーシー列（Cauchy sequence）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (ノルムによって収束が変わる)">
                <p><InlineMath math="f_n(t) = t^n" />（<InlineMath math="0 \le t \le 1" />）は、<InlineMath math="L^1" /> ノルムでは <InlineMath math="\|f_n\|_1 = 1/(n+1) \to 0" /> なので <InlineMath math="0" /> に収束する。一様ノルムでは <InlineMath math="\|f_n\|_\infty = 1" /> なので <InlineMath math="0" /> に収束しない。さらに <InlineMath math="\|f_{2n} - f_n\|_\infty \ge 1/4" />（<InlineMath math="t^n = 1/2" /> の点で差が <InlineMath math="1/4" />）なので、一様ノルムではコーシー列でもない。</p>
            </ContentBox>
            <p className="leading-relaxed">収束列はコーシー列であり、コーシー列は有界です。どちらも距離空間の一般論と同じ議論ですが、ノルムを使うと短く書けます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (コーシー列の基本性質)">
                <p>(1) 収束列はコーシー列である。</p>
                <p>(2) コーシー列 <InlineMath math="(x_n)" /> は有界である。すなわち <InlineMath math="\displaystyle \sup_n \|x_n\| < \infty" /> となる。</p>
                <p>(3) コーシー列が収束する部分列をもてば、列全体が同じ極限に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x_n \to x" /> ならば <InlineMath math="\|x_m - x_n\| \le \|x_m - x\| + \|x - x_n\|" /> が小さくなる。</p>
                <p>(2) <InlineMath math="\varepsilon = 1" /> に対する <InlineMath math="N" /> をとると、<InlineMath math="n \ge N" /> で <InlineMath math="\|x_n\| \le \|x_N\| + 1" /> となる。残りは有限個である。</p>
                <p>(3) <InlineMath math="x_{n_k} \to x" /> とする。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="m, n \ge N" /> で <InlineMath math="\|x_m - x_n\| < \varepsilon/2" /> となる <InlineMath math="N" /> と、<InlineMath math="n_k \ge N" /> かつ <InlineMath math="\|x_{n_k} - x\| < \varepsilon/2" /> となる <InlineMath math="k" /> をとると、<InlineMath math="n \ge N" /> で <InlineMath math="\|x_n - x\| < \varepsilon" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">開集合・閉部分空間・稠密性</h2>
            <p className="leading-relaxed">開集合は、各点のまわりに小さな開球がとれる集合です。閉集合はその補集合であり、「点列の極限をとってもはみ出さない集合」と言い換えられます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (閉集合の点列による特徴づけ)">
                <p>ノルム空間の部分集合 <InlineMath math="F" /> が閉集合であるための必要十分条件は、<InlineMath math="F" /> の点列が <InlineMath math="X" /> の点 <InlineMath math="x" /> に収束するとき常に <InlineMath math="x \in F" /> となることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> が閉で <InlineMath math="x_n \in F" />、<InlineMath math="x_n \to x" /> とする。<InlineMath math="x \notin F" /> ならば、補集合が開なので <InlineMath math="B(x, r) \cap F = \emptyset" /> となる <InlineMath math="r > 0" /> があるが、十分大きい <InlineMath math="n" /> で <InlineMath math="x_n \in B(x,r)" /> となり矛盾する。逆に点列の条件を仮定し、<InlineMath math="x \notin F" /> とする。どの <InlineMath math="n" /> でも <InlineMath math="B(x, 1/n)" /> が <InlineMath math="F" /> と交われば、<InlineMath math="x_n \in B(x, 1/n) \cap F" /> は <InlineMath math="x" /> に収束し <InlineMath math="x \in F" /> となって矛盾する。よって <InlineMath math="x" /> のまわりに <InlineMath math="F" /> と交わらない開球があり、補集合は開である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">関数解析では、閉じた部分空間とそうでない部分空間の区別が重要です。有限次元と違い、部分空間は自動的には閉になりません。</p>

            <ContentBox type="example" title="Example 1.3-2 (閉でない部分空間)">
                <p>有限個の項を除いて <InlineMath math="0" /> である数列全体を <InlineMath math="c_{00}" /> とする。<InlineMath math="c_{00}" /> は <InlineMath math="\ell^2" /> の部分空間である。<InlineMath math="x = (1, 1/2, 1/3, \ldots)" /> と、その最初の <InlineMath math="n" /> 項だけを残した <InlineMath math="x^{(n)} \in c_{00}" /> をとると</p>
                <BlockMath math="\|x - x^{(n)}\|_2^2 = \sum_{k > n} \frac{1}{k^2} \to 0" />
                <p>だが <InlineMath math="x \notin c_{00}" /> である。したがって <InlineMath math="c_{00}" /> は <InlineMath math="\ell^2" /> で閉でない。</p>
            </ContentBox>
            <p className="leading-relaxed">逆に、真の部分空間は内点をもちません。「薄い」部分空間という直感は正しいのです。</p>

            <ContentBox type="proposition" title="Proposition 1.3-3 (部分空間の閉包と内部)">
                <p><InlineMath math="M" /> をノルム空間 <InlineMath math="X" /> の部分空間とする。</p>
                <p>(1) 閉包 <InlineMath math="\overline{M}" /> も部分空間である。</p>
                <p>(2) <InlineMath math="M \ne X" /> ならば、<InlineMath math="M" /> は内点をもたない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x, y \in \overline{M}" /> に対し <InlineMath math="x_n, y_n \in M" /> を <InlineMath math="x_n \to x" />、<InlineMath math="y_n \to y" /> にとる。Theorem 1.2-2 より <InlineMath math="\alpha x_n + \beta y_n \to \alpha x + \beta y" /> なので、右辺は <InlineMath math="\overline{M}" /> に属する。</p>
                <p>(2) <InlineMath math="B(x_0, r) \subset M" /> とする。任意の <InlineMath math="z \ne 0" /> に対し <InlineMath math="y = x_0 + (r / (2\|z\|)) z" /> は <InlineMath math="B(x_0, r)" /> に属する。<InlineMath math="M" /> は部分空間なので <InlineMath math="z = (2\|z\|/r)(y - x_0) \in M" /> となり、<InlineMath math="M = X" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、空間全体を可算個の点で近似できるかという性質を定義します。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (稠密性と可分性)">
                <p>部分集合 <InlineMath math="D \subset X" /> が</p>
                <BlockMath math="\overline{D} = X" />
                <p>を満たすとき、<InlineMath math="D" /> は <InlineMath math="X" /> で<b>稠密（dense）</b>であるという。可算な稠密部分集合をもつノルム空間を<b>可分（separable）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (可分な空間と可分でない空間)">
                <p><InlineMath math="1 \le p < \infty" /> のとき <InlineMath math="\ell^p" /> は可分である。実際、有理数（複素の場合は実部と虚部が有理数）を成分とする <InlineMath math="c_{00}" /> の元全体は可算で稠密である。一方 <InlineMath math="\ell^\infty" /> は可分でない。<InlineMath math="0" /> と <InlineMath math="1" /> からなる数列は非可算個あり、異なる2つの距離は <InlineMath math="1" /> である。半径 <InlineMath math="1/2" /> の開球は互いに交わらないので、稠密集合は非可算個の点を含まなければならない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="一様収束と平均収束">
                <p>一様ノルムによる収束は、2-3 実解析で学んだ一様収束そのものです。<InlineMath math="L^p" /> ノルムによる収束は平均収束と呼ばれ、各点での収束を意味しません。ただし <InlineMath math="L^p" /> で収束する列は、ほとんど至るところ収束する部分列をもちます（3-3 測度論 Corollary 4.4-1）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>収束はノルム <InlineMath math="\|x_n - x\| \to 0" /> で定義し、収束列はコーシー列である（Proposition 1.3-1）。</li>
                    <li>閉集合は点列の極限で閉じた集合である（Proposition 1.3-2）。</li>
                    <li>無限次元では閉でない部分空間があり、真の部分空間は内点をもたない。</li>
                    <li>可算な稠密部分集合をもつ空間を可分という。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
