import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_3 } from '../figures/Figures';

export default function CriticalPointsAndCriticalValues() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分トポロジーは、滑らかな多様体と滑らかな写像を、微分同相を同値関係として調べる分野です。その最初の道具は、写像の微分が「つぶれる」点、すなわち臨界点を調べることです。多様体論では、正則値の逆像が部分多様体になることを学びました。本節ではこの事実を、臨界点・臨界値の言葉で整理し、正則値の逆像が写像の性質をどのように反映するかを見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">臨界点と臨界値の定義</h2>

            <p className="leading-relaxed">多様体論では、微分が全射になる点を正則点とよびました（4-6 多様体論 の Definition 3.4-1）。ここでは、その否定にあたる臨界点の側から、概念を定義し直します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (臨界点・臨界値)">
                <p>滑らかな写像 <InlineMath math="f : M \to N" /> について、<InlineMath math="p \in M" /> で微分 <InlineMath math="df_p : T_pM \to T_{f(p)}N" /> が全射でないとき、<InlineMath math="p" /> を <b>臨界点（critical point）</b>という。臨界点全体の集合を <InlineMath math="\mathrm{Crit}(f)" /> と書き、その像 <InlineMath math="f(\mathrm{Crit}(f))" /> の元を <b>臨界値（critical value）</b>という。<InlineMath math="N" /> の点で臨界値でないものを <b>正則値（regular value）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (臨界点と臨界値の例)">
                <p>(1) <InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}" />、<InlineMath math="f(x, y) = x^2 + y^2" /> では、<InlineMath math="df = (2x, 2y)" /> が全射でないのは <InlineMath math="(x, y) = (0, 0)" /> のときだけである。よって <InlineMath math="\mathrm{Crit}(f) = \{(0, 0)\}" />、臨界値は <InlineMath math="0" /> のみで、<InlineMath math="f^{-1}(c)" /> は、<InlineMath math="c > 0" /> では円周、<InlineMath math="c < 0" /> では空集合である。</p>
                <p>(2) 単位球面 <InlineMath math="S^2 \subset \mathbb{R}^3" /> 上の高さ関数 <InlineMath math="h(x, y, z) = z" /> では、<InlineMath math="T_pS^2 = p^\perp" /> である。<InlineMath math="dh_p" /> は <InlineMath math="T_pS^2" /> への制限として、ベクトル <InlineMath math="(0, 0, 1)" /> との内積である。これが <InlineMath math="0" /> になるのは、<InlineMath math="(0, 0, 1)" /> が <InlineMath math="p" /> に平行なときで、<InlineMath math="p = (0, 0, \pm 1)" /> である。したがって、臨界点は北極と南極で、臨界値は <InlineMath math="\pm 1" /> である。</p>
                <p>(3) <InlineMath math="f : \mathbb{R} \to \mathbb{R}^2" />、<InlineMath math="f(t) = (t, 0)" /> では、<InlineMath math="\dim M < \dim N" /> のため、<InlineMath math="df_t" /> は全射になりえず、すべての点が臨界点である。<InlineMath math="f" /> の像であるすべての点は臨界値で、像に属さない点は（逆像が空なので）正則値である。</p>
            </ContentBox>

            <p className="leading-relaxed">例からわかるように、次元の関係と正則値の「近く」の振る舞いが重要です。次に、臨界点の集合の基本的な性質をまとめます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (臨界点の集合の性質)">
                <p><InlineMath math="f : M \to N" /> を滑らかな写像とし、<InlineMath math="m = \dim M" />、<InlineMath math="n = \dim N" /> とする。</p>
                <p>(1) <InlineMath math="\mathrm{Crit}(f)" /> は <InlineMath math="M" /> の閉集合である。</p>
                <p>(2) <InlineMath math="m < n" /> ならば、<InlineMath math="\mathrm{Crit}(f) = M" /> である。</p>
                <p>(3) <InlineMath math="m = n" /> のとき、<InlineMath math="p \notin \mathrm{Crit}(f)" /> であることは、<InlineMath math="f" /> が <InlineMath math="p" /> の近傍で局所微分同相であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="p \in M" /> のまわりのチャート <InlineMath math="(U, \varphi)" />、<InlineMath math="f(p)" /> のまわりのチャート <InlineMath math="(V, \psi)" /> で <InlineMath math="f(U) \subset V" /> となるものをとる。<InlineMath math="df_q" /> が全射であることは、ヤコビ行列 <InlineMath math="J(q)" />（<InlineMath math="n \times m" /> 行列）の階数が <InlineMath math="n" /> であることと同値である。これは、<InlineMath math="J(q)" /> のある <InlineMath math="n" /> 次小行列式が <InlineMath math="0" /> でないことと同値である。小行列式は <InlineMath math="q" /> について連続なので、<InlineMath math="p \notin \mathrm{Crit}(f)" /> ならば、<InlineMath math="p" /> の近傍で同じ小行列式が <InlineMath math="0" /> でなく、その近傍も <InlineMath math="\mathrm{Crit}(f)" /> と交わらない。よって <InlineMath math="M \setminus \mathrm{Crit}(f)" /> は開集合である。</p>
                <p>(2) <InlineMath math="\dim T_pM = m < n = \dim T_{f(p)}N" /> なので、線形写像 <InlineMath math="df_p" /> は全射になりえない。</p>
                <p>(3) <InlineMath math="m = n" /> のとき、<InlineMath math="df_p" /> が全射であることは、同型であることと同値である。逆関数定理（4-6 多様体論 の Theorem 3.1-1）より、これは <InlineMath math="f" /> が <InlineMath math="p" /> の近傍で局所微分同相であることと同値である。逆に <InlineMath math="f" /> が局所微分同相ならば、<InlineMath math="df_p" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 1.1-1 (1) は、臨界点の集合が「小さい」ことを示すものではありません。閉集合であることがわかるだけです。それでも、次の例のように、臨界値の集合が「小さい」ことは、後の節（§1.2）で、より深い形で明らかになります。</p>

            <ContentBox type="example" title="Example 1.1-2 (臨界点の集合の例)">
                <p>(1) <InlineMath math="f : \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = x^3 - 3x" /> では、<InlineMath math="f'(x) = 3x^2 - 3" /> が <InlineMath math="0" /> になるのは <InlineMath math="x = \pm 1" /> のときである。よって <InlineMath math="\mathrm{Crit}(f) = \{-1, 1\}" /> で、臨界値は <InlineMath math="f(-1) = 2" />、<InlineMath math="f(1) = -2" /> である。</p>
                <p>(2) 滑らかな関数 <InlineMath math="g : \mathbb{R} \to \mathbb{R}" /> で、<InlineMath math="x \le 0" /> のとき <InlineMath math="g(x) = 0" /> とし、<InlineMath math="x > 0" /> では <InlineMath math="g(x) = e^{-1/x}" /> とする。この関数は、<InlineMath math="g'(x) = x^{-2} e^{-1/x}" />（<InlineMath math="x > 0" />）で、<InlineMath math="x \le 0" /> では <InlineMath math="g' = 0" /> である。したがって <InlineMath math="\mathrm{Crit}(g) = (-\infty, 0]" /> で、臨界点の集合が、内点をもつ閉集合になることがある。ただし臨界値の集合は <InlineMath math="\{0\}" /> のみである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則値の逆像と点の個数</h2>

            <p className="leading-relaxed">正則値定理（4-6 多様体論 の Theorem 3.4-1）によって、正則値の逆像は <InlineMath math="m - n" /> 次元の部分多様体になります。特に <InlineMath math="m = n" /> のときは、逆像は0次元、すなわち離散集合です。コンパクトな多様体からの写像では、さらに有限集合になり、その個数が正則値の近くで変わらないことがわかります。これが、第5章で写像度を定義するときの出発点になります。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (正則値の逆像の有限性と局所一定性)">
                <p><InlineMath math="M, N" /> を同じ次元の滑らかな多様体とし、<InlineMath math="M" /> はコンパクトとする。<InlineMath math="f : M \to N" /> を滑らかな写像とするとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="y \in N" /> が正則値ならば、<InlineMath math="f^{-1}(y)" /> は有限集合である。</p>
                <p>(2) <InlineMath math="f" /> の正則値全体の集合を <InlineMath math="R" /> とすると、<InlineMath math="R" /> は <InlineMath math="N" /> の開集合で、関数 <InlineMath math="y \mapsto \# f^{-1}(y)" /> は <InlineMath math="R" /> 上で局所定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="y" /> が正則値ならば、<InlineMath math="f^{-1}(y)" /> の各点で <InlineMath math="f" /> は局所微分同相である（Proposition 1.1-1 (3)）。よって、各点 <InlineMath math="p \in f^{-1}(y)" /> に、<InlineMath math="f|_{U_p}" /> が単射となる近傍 <InlineMath math="U_p" /> がとれ、<InlineMath math="U_p \cap f^{-1}(y) = \{p\}" /> である。<InlineMath math="f^{-1}(y)" /> は <InlineMath math="M" /> の閉集合で、コンパクトなので、有限個の <InlineMath math="U_p" /> で覆われる。各 <InlineMath math="U_p" /> に <InlineMath math="f^{-1}(y)" /> の点がちょうど1つ含まれるので、<InlineMath math="f^{-1}(y)" /> は有限集合である。</p>
                <p>(2) <InlineMath math="f^{-1}(y) = \{p_1, \ldots, p_k\}" /> とする（<InlineMath math="k = 0" /> もありうる）。互いに交わらない近傍 <InlineMath math="U_i \ni p_i" /> で、<InlineMath math="f" /> が <InlineMath math="U_i" /> から開集合 <InlineMath math="f(U_i)" /> への微分同相であるものをとる。<InlineMath math="\displaystyle C = M \setminus \bigcup_i U_i" /> はコンパクトで、<InlineMath math="f(C)" /> もコンパクトである。<InlineMath math="y \notin f(C)" /> なので、<InlineMath math="N \setminus f(C)" /> は <InlineMath math="y" /> の開近傍である。<InlineMath math="\displaystyle Y = \bigcap_i f(U_i) \cap (N \setminus f(C))" /> とおく（<InlineMath math="k = 0" /> のときは <InlineMath math="N \setminus f(C)" /> とする）。<InlineMath math="Y" /> は <InlineMath math="y" /> の開近傍で、<InlineMath math="y' \in Y" /> について <InlineMath math="f^{-1}(y')" /> は、各 <InlineMath math="U_i" /> にちょうど1点をもち、<InlineMath math="C" /> に点をもたない。したがって <InlineMath math="\# f^{-1}(y') = k" /> である。さらに <InlineMath math="f" /> は <InlineMath math="\bigcup U_i" /> 上で局所微分同相で、<InlineMath math="y' \in Y" /> の逆像はこの和集合に含まれるので、<InlineMath math="Y \subset R" /> である。これは、<InlineMath math="R" /> が開集合であること、および個数が局所定数であることを示す。<InlineMath math="k = 0" /> のときも同じ議論が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(2) の証明では、<InlineMath math="M" /> のコンパクト性が本質的に使われています。具体的な例で確かめましょう。</p>

            <ContentBox type="example" title="Example 1.1-3 (逆像の個数の変化)">
                <p>(1) <InlineMath math="f : S^1 \to S^1" />、<InlineMath math="f(z) = z^k" />（<InlineMath math="k \ge 1" />）では、<InlineMath math="df" /> が各点で同型なので、すべての値が正則値である。各 <InlineMath math="w \in S^1" /> の逆像は、<InlineMath math="w" /> の <InlineMath math="k" /> 乗根のちょうど <InlineMath math="k" /> 個で、<InlineMath math="\# f^{-1}(w) = k" /> は定数である。</p>
                <p>(2) 高さ関数 <InlineMath math="h : S^1 \to \mathbb{R}" />、<InlineMath math="h(x, y) = y" /> は、<InlineMath math="\dim M = 1 = \dim N" /> である。臨界値は <InlineMath math="\pm 1" /> のみで、<InlineMath math="|c| < 1" /> のとき <InlineMath math="\# h^{-1}(c) = 2" />、<InlineMath math="|c| > 1" /> のとき <InlineMath math="\# h^{-1}(c) = 0" /> である。個数は、正則値の連結成分では一定であるが、臨界値 <InlineMath math="\pm 1" /> をまたぐと変わる（<InlineMath math="c = \pm 1" /> では、逆像は1点である）。</p>
                <p>(3) <InlineMath math="M" /> がコンパクトでない場合、(1) は成り立たない。<InlineMath math="f : \mathbb{R} \to S^1" />、<InlineMath math="f(t) = e^{it}" /> は、すべての値が正則値で、逆像は無限集合 <InlineMath math="\{\theta + 2\pi k : k \in \mathbb{Z}\}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>逆像の個数の変化。</>}>
                <Fig1_1_3 />
            </Figure>

            <p className="leading-relaxed">以上の例では、臨界値は有限個または測度ゼロの小さな集合でした。この観察が、微分トポロジー全体の方針を決めます。</p>

            <ContentBox type="remark" title="臨界値の概念が導く「一般の値」の考え方">
                <p>微分トポロジーでは、「ほとんどすべての値が正則値である」という事実（サードの定理、§1.2）を軸にします。そのため、写像が特別な性質をもつかどうかを問うのではなく、<b>一般の値</b>（正則値）に注目して調べる戦略がとられます。たとえば Example 1.1-3 (2) の個数のように、正則値の逆像の個数が、臨界値をまたぐときに変化するという現象は、モース理論（第3章）で本質的な役割を果たします。また、<InlineMath math="f^{-1}(y)" /> の個数を符号つきで数えると、変わらない量（写像度）が得られます（第5章）。</p>
            </ContentBox>

            <p className="leading-relaxed">次節では、この「ほとんどすべての値は正則値である」という事実を、サードの定理として証明します。最後に、本節の内容をまとめます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>微分が全射でない点を臨界点、その像を臨界値、臨界値でない点を正則値という。</li>
                    <li>臨界点の集合は閉集合である。<InlineMath math="\dim M < \dim N" /> ならば、すべての点が臨界点である。</li>
                    <li><InlineMath math="\dim M = \dim N" /> のとき、正則点では <InlineMath math="f" /> は局所微分同相である。</li>
                    <li><InlineMath math="M" /> がコンパクトで次元が等しいとき、正則値の逆像は有限集合で、その個数は正則値の集合上で局所定数である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
