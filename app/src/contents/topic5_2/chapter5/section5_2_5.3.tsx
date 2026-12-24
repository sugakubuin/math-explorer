import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MinimizationTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、直接法に必要な 2 つの条件（強圧性と弱下半連続性）を調べました。この節では、それらを組み合わせて、最小元の存在定理を証明します。最小化列の有界性から、弱収束する部分列を取り出すために、関数空間が反射的であることが必要です。この点が、<InlineMath math="1 < p < \infty" /> という仮定の意味です。</p>

            <p className="leading-relaxed">存在定理を、<InlineMath math="p" /> ラプラス方程式に応用して、最小元（弱解）の存在を示します。<InlineMath math="p = 2" /> のときには、第 2 章のラックス＝ミルグラムの定理の結果と一致します。さらに、<InlineMath math="F" /> の狭義凸性から、最小元の一意性も示せます。<InlineMath math="\Omega" /> は有界な開集合、<InlineMath math="1 < p < \infty" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">抽象的な最小化定理</h2>

            <ContentBox type="theorem" title="Theorem 5.3-1 (直接法による最小元の存在)">
                <p><InlineMath math="X" /> を、反射的なバナッハ空間とし、<InlineMath math="I: X \to (-\infty, \infty]" /> を、次の 3 つを満たす汎関数とする。</p>
                <p>(1) <InlineMath math="I \not\equiv \infty" />（有限な値をとる元がある）。</p>
                <p>(2) <InlineMath math="I" /> は強圧的である。すなわち、<InlineMath math="\|u\|_X \to \infty" /> のとき、<InlineMath math="I[u] \to \infty" /> である。</p>
                <p>(3) <InlineMath math="I" /> は弱（点列）下半連続である。すなわち、<InlineMath math="u_k \rightharpoonup u" /> ならば、<InlineMath math="I[u] \le \liminf I[u_k]" /> である。</p>
                <p>このとき、<InlineMath math="I" /> は、<InlineMath math="X" /> で最小値をもつ。つまり、<InlineMath math="\displaystyle I[u_*] = \inf_XI" /> となる <InlineMath math="u_* \in X" /> が存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針は、直接法そのものです。最小化列を取り、強圧性で有界性を得て、反射性から弱収束する部分列を取り出します。弱下半連続性により、その極限が最小元になります。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle m = \inf_XI" /> とおく。(1) より <InlineMath math="m < \infty" /> で、<InlineMath math="I > -\infty" /> なので、<InlineMath math="m \in [-\infty, \infty)" /> である。<InlineMath math="I[u_k] \to m" /> となる列 <InlineMath math="\{u_k\}" />（最小化列）をとる。<InlineMath math="I[u_k]" /> は上に有界なので、ある <InlineMath math="M" /> について、<InlineMath math="I[u_k] \le M" />（すべての <InlineMath math="k" />）である。強圧性（2）により、<InlineMath math="\{u : I[u] \le M\}" /> は有界で、<InlineMath math="\{u_k\}" /> は有界である。</p>
                <p><InlineMath math="X" /> は反射的なので、有界列 <InlineMath math="\{u_k\}" /> は、弱収束する部分列 <InlineMath math="u_{k_j} \rightharpoonup u_*" /> をもつ（4-1 関数解析 の Theorem 5.4-4）。下半連続性（3）から、<InlineMath math="I[u_*] \le \liminf I[u_{k_j}] = m" /> である。<InlineMath math="I[u_*] > -\infty" /> なので、<InlineMath math="m > -\infty" /> で、<InlineMath math="I[u_*] \ge m" /> なので、<InlineMath math="I[u_*] = m" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の仮定を、1 次元の具体的な問題で、確かめます。</p>

            <ContentBox type="example" title="Example 5.3-1 (1 次元の最小化問題)">
                <p><InlineMath math="X = H_0^1(0, 1)" />（反射的）、<InlineMath math="\displaystyle I[u] = \displaystyle \int_0^1\Bigl(\frac{1}{2}u'^2 - u\Bigr)dx" /> とする。Example 5.2-2 により <InlineMath math="I" /> は強圧的で、Theorem 5.2-1 により弱下半連続である。Theorem 5.3-1 から、最小元が存在し、Example 5.1-2 により、それは <InlineMath math="u_* = \dfrac{x(1-x)}{2}" /> で、最小値は <InlineMath math="-\dfrac{1}{24}" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="p" /> ラプラス方程式への応用</h2>

            <p className="leading-relaxed">具体的な非線形問題に、存在定理を使います。</p>

            <ContentBox type="theorem" title={<span>Theorem 5.3-2 (<InlineMath math="p" /> エネルギーの最小元の存在と一意性)</span>}>
                <p><InlineMath math="f \in L^{p'}(\Omega)" /> とし、次の汎関数を考える。</p>
                <BlockMath math="I[u] = \int_\Omega\Bigl(\frac{1}{p}|\nabla u|^p - fu\Bigr)dx \qquad (u \in W_0^{1,p}(\Omega))" />
                <p>このとき、<InlineMath math="I" /> は、<InlineMath math="W_0^{1,p}(\Omega)" /> で、ただ一つの最小元をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">仮定の確認が、証明の中心です。Theorem 5.3-1 の 3 つの条件を確かめれば、最小元の存在が従います。一意性は、汎関数が、<InlineMath math="1 < p < \infty" /> で狭義凸であることから従います。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X = W_0^{1,p}(\Omega)" /> は、反射的である（Theorem 1.2-2）。Proposition 5.2-1（<InlineMath math="\alpha = 1/p" />、<InlineMath math="c = 0" />）により、<InlineMath math="I" /> は強圧的で、Theorem 5.2-1（<InlineMath math="F = |\xi|^p/p" /> は凸）により、弱下半連続である。<InlineMath math="I[0] = 0" /> は有限である。よって、Theorem 5.3-1 により、最小元 <InlineMath math="u_*" /> が存在する。</p>
                <p>一意性を示す。<InlineMath math="u_1 \ne u_2" /> を、どちらも最小元とし、<InlineMath math="u_3 = (u_1 + u_2)/2" /> とおく。<InlineMath math="\nabla u_1 = \nabla u_2" /> がほとんどすべての <InlineMath math="x" /> で成り立てば、ポアンカレの不等式から <InlineMath math="u_1 = u_2" /> なので、<InlineMath math="\nabla u_1 \ne \nabla u_2" /> となる集合 <InlineMath math="E" /> は、正の測度をもつ。<InlineMath math="\xi \mapsto |\xi|^p/p" />（<InlineMath math="p > 1" />）は狭義凸なので、<InlineMath math="E" /> 上で <InlineMath math="\dfrac{1}{p}|\nabla u_3|^p < \dfrac{1}{2}\cdot\dfrac{1}{p}|\nabla u_1|^p + \dfrac{1}{2}\cdot\dfrac{1}{p}|\nabla u_2|^p" /> で、<InlineMath math="E" /> の外では等号である。<InlineMath math="fu" /> の項は線形なので、<InlineMath math="I[u_3] < \dfrac{1}{2}I[u_1] + \dfrac{1}{2}I[u_2] = m" /> となり、<InlineMath math="m" /> の最小性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非線形な場合の最小元を、1 次元で具体的に求めます。</p>

            <ContentBox type="example" title={<span>Example 5.3-2 (1 次元の <InlineMath math="p = 4" /> の最小元)</span>}>
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 4" />、<InlineMath math="f = 1" /> とする。<InlineMath math="\displaystyle I[u] = \displaystyle \int_0^1\Bigl(\dfrac{1}{4}u'^4 - u\Bigr)dx" /> は、<InlineMath math="W_0^{1,4}(0, 1)" /> に、ただ一つの最小元をもつ（Theorem 5.3-2）。次の節で導く方程式 <InlineMath math="-(u'^3)' = 1" /> を解くと、<InlineMath math="u_*(x) = \dfrac{3}{4}\Bigl(2^{-4/3} - \bigl|\tfrac{1}{2} - x\bigr|^{4/3}\Bigr)" /> となる。最小値は、<InlineMath math="I[u_*] = -\dfrac{9}{14}\cdot 2^{-7/3} \approx -0.1276" /> で、最大値は <InlineMath math="u_*(1/2) = \dfrac{3}{4}\cdot 2^{-4/3} \approx 0.298" /> である。<InlineMath math="p = 2" /> の最小値 <InlineMath math="-\dfrac{1}{24} \approx -0.0417" /> より小さく、最大値は <InlineMath math="p = 2" /> の <InlineMath math="\dfrac{1}{8}" />（Example 5.3-1）より大きい。勾配が小さい範囲（<InlineMath math="|u'| < \sqrt{2}" />）では、<InlineMath math="\dfrac{1}{4}u'^4 < \dfrac{1}{2}u'^2" /> なので、勾配のコストが <InlineMath math="p = 2" /> のときより軽く、解が大きくなるためである。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の結果が、空間の反射性に、どう依存しているかを、整理します。</p>

            <ContentBox type="remark" title={<span>反射性の役割と <InlineMath math="p = 1" /> の場合</span>}>
                <p>Theorem 5.3-1 は、反射性を使います。<InlineMath math="W^{1,p}" /> は、<InlineMath math="1 < p < \infty" /> で反射的ですが、<InlineMath math="p = 1" /> と <InlineMath math="p = \infty" /> では、反射的ではありません。そのため、<InlineMath math="p = 1" /> のとき（たとえば、面積汎関数 <InlineMath math="\int\sqrt{1 + |\nabla u|^2}\,dx" /> は、線形成長で、<InlineMath math="p = 1" /> にあたる）、最小化列が弱収束する部分列をもつとは限りません。最小化列の極限は、<InlineMath math="W^{1,1}" /> の外の、<b>有界変動関数</b>（BV 関数）になり、極小曲面の理論では、BV 空間で最小元を探します。</p>
                <p>非線形な項（<InlineMath math="F" /> が <InlineMath math="s" /> にも依存する場合）の扱いは、レリッヒ＝コンドラショフの定理（Theorem 1.5-1）に頼ります。<InlineMath math="u_k \rightharpoonup u" /> から <InlineMath math="u_k \to u" />（<InlineMath math="L^q" /> で強収束）が得られるので、<InlineMath math="s" /> についての非線形項は、極限で連続になります。次の節以降で、そのような例を見ます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、反射的な空間での最小元の存在定理を証明し、<InlineMath math="p" /> エネルギーに応用しました。次の §5.4 では、最小元が方程式を満たすことを、第 1 変分から示します。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>反射的なバナッハ空間で、強圧的かつ弱下半連続な汎関数は、最小元をもつ（Theorem 5.3-1）。証明は、最小化列、有界性、弱収束する部分列、下半連続性の順に進む。</li>
                    <li><InlineMath math="p" /> エネルギー <InlineMath math="I[u] = \int\bigl(\frac{1}{p}|\nabla u|^p - fu\bigr)dx" /> は、<InlineMath math="W_0^{1,p}" />（<InlineMath math="1 < p < \infty" />）に、ただ一つの最小元をもつ（Theorem 5.3-2）。</li>
                    <li><InlineMath math="p = 1" /> では、空間が反射的でなく、最小元の存在が、一般には保証されない。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
