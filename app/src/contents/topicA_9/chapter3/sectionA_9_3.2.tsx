import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeakDuality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">双対問題は、主問題の目的関数の下界を与える問題として導入しました。この導入の議論そのものが、主問題の実行可能解の値は、双対問題の実行可能解の値より小さくならない、という定理になります。これが弱双対定理です。「弱」とつくのは、等号が成り立つことまでは主張せず、不等式だけを述べるからです。等号が成り立つこと（強双対定理）は、次の節で証明します。</p>

            <p className="leading-relaxed">この節では、弱双対定理を証明し、その帰結として、主問題と双対問題の実行可能性や有界性の間に成り立つ関係を調べます。弱双対定理は、証明が短いにもかかわらず、実際の計算で、解が最適であることを確かめる証拠として使われる、重要な定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱双対定理</h2>

            <p className="leading-relaxed">主問題 (P) と双対問題 (D) は、Definition 3.1-1 のとおりとします。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (弱双対定理)">
                <p><InlineMath math="x" /> が (P) の実行可能解、<InlineMath math="y" /> が (D) の実行可能解ならば、次が成り立つ。</p>
                <BlockMath math="b^{\top} y \le c^{\top} x" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A x = b" /> なので、<InlineMath math="b^{\top} y = (A x)^{\top} y = x^{\top} A^{\top} y" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="c^{\top} x - b^{\top} y = x^{\top} (c - A^{\top} y)" />
                <p className="mt-2"><InlineMath math="x \ge 0" /> であり、<InlineMath math="A^{\top} y \le c" /> から <InlineMath math="c - A^{\top} y \ge 0" /> なので、右辺は 0 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不等式の両辺の差に、名前をつけておきます。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (双対ギャップ)">
                <p><InlineMath math="x" /> を (P) の実行可能解、<InlineMath math="y" /> を (D) の実行可能解とする。</p>
                <BlockMath math="c^{\top} x - b^{\top} y" />
                <p>を、この組の<b>双対ギャップ</b>（duality gap）という。Theorem 3.2-1 により、双対ギャップは 0 以上である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (双対ギャップの計算)">
                <p>Example 3.1-1 の問題（<InlineMath math="c = (-3, -4, 0, 0)^{\top}" />、<InlineMath math="b = (8, 12)^{\top}" />）で、<InlineMath math="x = (4, 0, 4, 0)^{\top}" /> は実行可能で、<InlineMath math="c^{\top} x = -12" /> である。<InlineMath math="y = (-2, -1)^{\top}" /> は、<InlineMath math="A^{\top} y = (-5, -6, -2, -1)^{\top} \le c" /> を満たすので実行可能で、<InlineMath math="b^{\top} y = -16 - 12 = -28" /> である。双対ギャップは <InlineMath math="-12 - (-28) = 16" /> である。</p>
                <p className="mt-2">一方、最適解 <InlineMath math="x^{*} = (2, 3, 0, 0)^{\top}" />（<InlineMath math="c^{\top} x^{*} = -18" />）と、<InlineMath math="y^{*} = (-3/2, -1/2)^{\top}" />（<InlineMath math="A^{\top} y^{*} = (-3, -4, -3/2, -1/2)^{\top}" />、<InlineMath math="b^{\top} y^{*} = -18" />）の組では、双対ギャップは 0 である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱双対定理の帰結</h2>

            <p className="leading-relaxed">弱双対定理から、2 つの問題の最適性や非有界性について、すぐに分かることがあります。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (弱双対定理の帰結)">
                <p>(1) (P) が非有界ならば、(D) は実行不可能である。(D) が非有界ならば、(P) は実行不可能である。</p>
                <p className="mt-2">(2) <InlineMath math="x" /> が (P) の、<InlineMath math="y" /> が (D) の実行可能解で、<InlineMath math="c^{\top} x = b^{\top} y" /> ならば、<InlineMath math="x" /> は (P) の最適解、<InlineMath math="y" /> は (D) の最適解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) (D) に実行可能解 <InlineMath math="y" /> があれば、Theorem 3.2-1 により、(P) の実行可能解の目的関数は <InlineMath math="b^{\top} y" /> 以上となり、下に有界である。したがって、(P) が非有界ならば、(D) は実行不可能である。(D) が非有界の場合も、同様である（(P) に実行可能解 <InlineMath math="x" /> があれば、(D) の目的関数は <InlineMath math="c^{\top} x" /> 以下になる）。</p>
                <p className="mt-2">(2) 任意の (P) の実行可能解 <InlineMath math="x'" /> に対し、Theorem 3.2-1 により <InlineMath math="c^{\top} x' \ge b^{\top} y = c^{\top} x" /> となるので、<InlineMath math="x" /> は最適である。(D) の最適性も、同様に示せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(1) は、非有界な LP の双対問題が、実行不可能であることを意味します。具体的な小さい例で、確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (非有界な主問題)">
                <p>主問題 <InlineMath math="\min \{ -x_1 - x_2 \mid x_1 - x_2 = 1, \ x \ge 0 \}" /> を考える。<InlineMath math="x = (1 + t, t)^{\top}" />（<InlineMath math="t \ge 0" />）は実行可能で、目的関数は <InlineMath math="-1 - 2t \to -\infty" /> となるので、非有界である。双対問題は、<InlineMath math="\max \{ y \mid y \le -1, \ -y \le -1 \}" /> で、2 つの制約は <InlineMath math="y \le -1" /> と <InlineMath math="y \ge 1" /> になり、実行不可能である。</p>
            </ContentBox>

            <p className="leading-relaxed">逆に、主問題が実行不可能であっても、双対問題が非有界になるとは限りません。両方とも実行不可能になる場合があります。</p>

            <ContentBox type="example" title="Example 3.2-3 (両方が実行不可能な場合)">
                <p>主問題 <InlineMath math="\min \{ -x_2 \mid x_1 = -1, \ x \ge 0 \}" />（<InlineMath math="A = (1, 0)" />、<InlineMath math="b = -1" />、<InlineMath math="c = (0, -1)^{\top}" />）は、<InlineMath math="x_1 \ge 0" /> と <InlineMath math="x_1 = -1" /> が矛盾するので、実行不可能である。双対問題は、<InlineMath math="\max \{ -y \mid y \le 0, \ 0 \le -1 \}" /> で、第 2 の制約 <InlineMath math="0 \le -1" /> が成り立たないので、これも実行不可能である。</p>
            </ContentBox>

            <p className="leading-relaxed">弱双対定理の (2) は、実際の計算で最適性を保証する方法として使われます。</p>

            <ContentBox type="remark" title="最適性の証明書としての双対解">
                <p>Corollary 3.2-1 (2) は、最適解が正しいことを確かめるのに、単体法の計算の過程を追う必要はないことを示しています。主問題の解 <InlineMath math="x" /> と、双対問題の解 <InlineMath math="y" /> の 2 つを与えられれば、両方が実行可能であることと、目的関数の値が等しいことを確かめるだけで、最適性が分かります。この組を、最適性の<b>証明書</b>（certificate）ということがあります。また、後の第4章で扱う分枝限定法では、この双対問題の値が、探索を打ち切るための下界として使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、2 つの問題のどちらかが最適解をもつならば、もう一方も最適解をもち、最適値が一致することを証明します。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱双対定理：主問題と双対問題の実行可能解について、<InlineMath math="b^{\top} y \le c^{\top} x" /> が成り立つ。</li>
                    <li>この差を双対ギャップといい、0 以上である。</li>
                    <li>一方が非有界ならば、もう一方は実行不可能である。両方が実行不可能な場合もある。</li>
                    <li>実行可能解の組で、目的関数の値が等しければ、両方とも最適解である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
