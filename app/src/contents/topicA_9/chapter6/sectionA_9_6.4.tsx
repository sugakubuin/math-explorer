import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConstraintQualifications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">Theorem 6.3-1 は、接線錐と線形化錐が一致するという前提のもとで、KKT 条件が必要であることを述べていました。この前提は、いつでも成り立つわけではありません。制約の形によっては、最小点でありながら、KKT 条件を満たす乗数が存在しない場合があります。KKT 条件が、最小点で必ず成り立つことを保証する、制約に関する条件を、制約想定（constraint qualification）といいます。</p>

            <p className="leading-relaxed">この節では、制約想定の主なもの（一次独立性、マンガサリアン・フロモビッツ、線形制約）を定義し、それぞれが、接線錐と線形化錐の一致を導くことを証明します。さらに、制約想定が成り立たないために、KKT 条件が最小点で成り立たない例を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制約想定の定義と失敗例</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (制約想定)">
                <p>実行可能な点 <InlineMath math="\bar{x}" /> について、次の条件を定める。</p>
                <p>(1) <b>アバディの制約想定</b>：<InlineMath math="T_C(\bar{x}) = L(\bar{x})" />。</p>
                <p className="mt-2">(2) <b>LICQ</b>（一次独立性の制約想定）：<InlineMath math="\nabla g_i(\bar{x})" />（<InlineMath math="i \in \mathcal{A}(\bar{x})" />）と <InlineMath math="\nabla h_j(\bar{x})" /> が、あわせて一次独立である。</p>
                <p className="mt-2">(3) <b>MFCQ</b>（マンガサリアン・フロモビッツの制約想定）：<InlineMath math="\nabla h_j(\bar{x})" /> が一次独立で、次を満たす <InlineMath math="d_0" /> が存在する。</p>
                <BlockMath math="\nabla g_i(\bar{x})^{\top} d_0 < 0 \ (i \in \mathcal{A}(\bar{x})), \qquad \nabla h_j(\bar{x})^{\top} d_0 = 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (制約想定が成り立たない例)">
                <p>次の問題を考える。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & -x_1 \\ \text{subject to} \quad & g_1(x) = x_2 - (1 - x_1)^3 \le 0 \\ & g_2(x) = -x_2 \le 0 \end{aligned}" />
                <p>実行可能領域は <InlineMath math="0 \le x_2 \le (1 - x_1)^3" /> で、これを満たすには <InlineMath math="x_1 \le 1" /> が必要なので、<InlineMath math="x^{*} = (1, 0)" /> が最小点で、値は <InlineMath math="-1" /> である。ここで <InlineMath math="\nabla g_1(x^{*}) = (0, 1)" />、<InlineMath math="\nabla g_2(x^{*}) = (0, -1)" /> で、一次従属であり、LICQ は成り立たない。</p>
                <p className="mt-2">線形化錐は <InlineMath math="L = \{ d_2 = 0 \}" /> で、方向 <InlineMath math="(1, 0)" /> を含むが、接線錐は <InlineMath math="T_C \subseteq \{ d_1 \le 0 \}" /> で、方向 <InlineMath math="(1, 0)" /> を含まない。<InlineMath math="T_C \ne L" /> である。実際、KKT の定常性 <InlineMath math="\nabla f + \lambda_1 \nabla g_1 + \lambda_2 \nabla g_2 = (-1, \ \lambda_1 - \lambda_2)" /> は、どの <InlineMath math="\lambda" /> でも 0 にならず、KKT 条件を満たす乗数は存在しない。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 6.4-1 の最小点は、KKT 点でもありません。制約想定の役割は、このような病的な状況を排除することです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制約想定からアバディの制約想定へ</h2>

            <p className="leading-relaxed">証明に、接線錐が閉集合であることを使うので、先に示しておきます。</p>

            <ContentBox type="lemma" title="Lemma 6.4-1 (接線錐は閉集合)">
                <p><InlineMath math="T_C(\bar{x})" /> は、閉集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d_k \in T_C(\bar{x})" /> が <InlineMath math="d" /> に収束するとする。各 <InlineMath math="k" /> について、<InlineMath math="d_k" /> の定義から、<InlineMath math="x \in C" /> と <InlineMath math="t > 0" /> で、<InlineMath math="\|x - \bar{x}\| < 1/k" />、<InlineMath math="t < 1/k" />、<InlineMath math="\|(x - \bar{x})/t - d_k\| < 1/k" /> となるものがある。これを <InlineMath math="x_k, t_k" /> とすると、<InlineMath math="x_k \to \bar{x}" />、<InlineMath math="t_k \downarrow 0" /> で、<InlineMath math="\|(x_k - \bar{x})/t_k - d\| \le 1/k + \|d_k - d\| \to 0" /> である。したがって <InlineMath math="d \in T_C(\bar{x})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、制約想定から、接線錐と線形化錐の一致を導きます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (制約想定とアバディの制約想定)">
                <p><InlineMath math="\bar{x} \in C" /> で、次のいずれかが成り立てば、<InlineMath math="T_C(\bar{x}) = L(\bar{x})" /> である。</p>
                <p>(a) すべての <InlineMath math="g_i, h_j" /> が、1 次関数（アフィン関数）である。</p>
                <p className="mt-2">(b) すべての <InlineMath math="h_j" /> が 1 次関数で、<InlineMath math="d_0" /> が、Definition 6.4-1 (3) の不等式と等式を満たす。</p>
                <p className="mt-2">(c) MFCQ が成り立つ。</p>
                <p className="mt-2">(d) LICQ が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 6.2-1 により、<InlineMath math="T_C \subseteq L" /> は成り立つので、逆の包含 <InlineMath math="L \subseteq T_C" /> を示す。</p>
                <p className="mt-2">(a) <InlineMath math="d \in L" /> とする。有効な <InlineMath math="g_i" /> では <InlineMath math="g_i(\bar{x} + t d) = t \nabla g_i^{\top} d \le 0" />、有効でない <InlineMath math="g_i" /> では連続性から小さい <InlineMath math="t > 0" /> で負、<InlineMath math="h_j(\bar{x} + t d) = t \nabla h_j^{\top} d = 0" /> なので、<InlineMath math="x_k = \bar{x} + t_k d \in C" />（<InlineMath math="t_k \downarrow 0" />）で、<InlineMath math="(x_k - \bar{x}) / t_k = d" /> である。よって <InlineMath math="d \in T_C" /> である。</p>
                <p className="mt-2">(b), (c) 次の集合を考える。</p>
                <BlockMath math="L^{\circ} = \{ d \mid \nabla g_i(\bar{x})^{\top} d < 0 \ (i \in \mathcal{A}), \ \nabla h_j(\bar{x})^{\top} d = 0 \}" />
                <p className="mt-2">まず <InlineMath math="L^{\circ} \subseteq T_C" /> を示す。<InlineMath math="d \in L^{\circ}" /> とする。(b) では <InlineMath math="x(t) = \bar{x} + t d" /> は等式制約を満たす。(c) では、Theorem 6.1-1 の証明と同じ陰関数定理を使い、<InlineMath math="h(x(t)) = 0" />、<InlineMath math="x(0) = \bar{x}" />、<InlineMath math="x'(0) = d" /> の曲線 <InlineMath math="x(t)" /> をとる。いずれの場合も、有効な <InlineMath math="g_i" /> では <InlineMath math="g_i(x(t)) = t \nabla g_i^{\top} d + o(t) < 0" />（小さい <InlineMath math="t > 0" />）、有効でない <InlineMath math="g_i" /> では連続性から負なので、<InlineMath math="x(t) \in C" /> である。<InlineMath math="x_k = x(t_k)" /> とすると、<InlineMath math="(x_k - \bar{x}) / t_k \to d" /> で、<InlineMath math="d \in T_C" /> である。</p>
                <p className="mt-2">次に、<InlineMath math="d \in L" /> とし、<InlineMath math="d_0 \in L^{\circ}" /> を仮定の <InlineMath math="d_0" /> とする。<InlineMath math="\varepsilon > 0" /> について、<InlineMath math="d + \varepsilon d_0 \in L^{\circ}" />（<InlineMath math="\nabla g_i^{\top} (d + \varepsilon d_0) \le \varepsilon \nabla g_i^{\top} d_0 < 0" />）なので、<InlineMath math="d + \varepsilon d_0 \in T_C" /> で、<InlineMath math="\varepsilon \to 0" /> と Lemma 6.4-1 により、<InlineMath math="d \in T_C" /> を得る。</p>
                <p className="mt-2">(d) LICQ ならば、<InlineMath math="\nabla g_i^{\top}" />（<InlineMath math="i \in \mathcal{A}" />）と <InlineMath math="\nabla h_j^{\top}" /> を行とする行列の行が一次独立なので、連立方程式 <InlineMath math="\nabla g_i^{\top} d = -1" />、<InlineMath math="\nabla h_j^{\top} d = 0" /> は解 <InlineMath math="d_0" /> をもつ。したがって MFCQ が成り立ち、(c) に帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.3-1 と Theorem 6.4-1 を合わせると、これらの制約想定のもとで、局所最小点は KKT 条件を満たします。具体的な問題で、制約想定を確かめます。</p>

            <ContentBox type="example" title="Example 6.4-2 (制約想定の確認)">
                <p>Example 6.3-1 の問題 <InlineMath math="g(x) = 1 - x_1 - x_2 \le 0" /> は、制約が 1 次関数なので、Theorem 6.4-1 (a) の条件を満たす。したがって、局所最小点は KKT 条件を満たす。</p>
                <p className="mt-2">Example 6.2-1 の円板 <InlineMath math="g(x) = x_1^2 + x_2^2 - 2 \le 0" /> では、境界の点 <InlineMath math="x^{*}" /> で <InlineMath math="\nabla g(x^{*}) = 2 x^{*} \ne 0" /> なので、LICQ が成り立つ。Theorem 6.4-1 (d) により、局所最小点は KKT 条件を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">制約想定の強さの関係と、凸問題での簡便な条件について、補足します。</p>

            <ContentBox type="remark" title="制約想定の階層とスレーターの条件">
                <p>Theorem 6.4-1 の証明から、LICQ は MFCQ を導き、MFCQ はアバディの制約想定を導くことが分かります。逆は成り立ちません。凸最適化問題（<InlineMath math="g_i" /> が凸関数、<InlineMath math="h_j" /> が 1 次関数）では、すべての <InlineMath math="g_i" /> が負になる点 <InlineMath math="\hat{x}" />（スレーターの条件）があれば、<InlineMath math="d_0 = \hat{x} - x^{*}" /> が (b) の条件を満たします。実際、凸性から <InlineMath math="\nabla g_i(x^{*})^{\top} d_0 \le g_i(\hat{x}) - g_i(x^{*}) = g_i(\hat{x}) < 0" /> です。次の節で、この事実を使います。また、制約想定は、KKT 条件が最小点で成り立つための十分条件であって、必要条件ではなく、制約想定が成り立たなくても、KKT 条件が成り立つ最小点はあります。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、凸問題で、KKT 条件が、最小点であるための十分条件にもなることを示します。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>制約想定は、接線錐と線形化錐が一致すること（アバディの制約想定）を保証する、制約の条件である。</li>
                    <li>制約が 1 次関数、MFCQ、LICQ のいずれかが成り立てば、アバディの制約想定が成り立つ。</li>
                    <li>制約想定が成り立たないと、最小点でも KKT 条件を満たす乗数が存在しない場合がある（尖点の例）。</li>
                    <li>凸問題では、スレーターの条件から、(b) の条件が従う。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
