import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LatticesAndBooleanAlgebras() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.2 では、半順序集合の部分集合に対して上限・下限を考えました。任意の2つの元に対して上限と下限がいつでも存在するような半順序集合を<strong>束</strong>といいます。実数の大小、整数の整除関係、集合の包含関係など、これまで登場した多くの順序は束の構造をもちます。
                この節では、束とその特別な場合である<strong>ブール代数</strong>を学び、集合の演算（和・共通部分・補集合）と論理演算（または・かつ・否定）の背後にある共通の代数構造を明らかにします。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">束の定義</h2>

            <p>
                実数 <InlineMath math="a, b" /> の組に対して <InlineMath math="\max\{a, b\}" /> と <InlineMath math="\min\{a, b\}" /> が定まるように、任意の2元から新しい元を作る2つの演算が順序から得られるとき、その順序集合を束といいます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (束（Lattice）)">
                <p>半順序集合 <InlineMath math="(L, \le)" /> が<b>束</b>であるとは、任意の2元 <InlineMath math="a, b \in L" /> に対して、<InlineMath math="\{a, b\}" /> の上限と下限がともに存在することをいう。上限を <InlineMath math="a \vee b" />（結び, join）、下限を <InlineMath math="a \wedge b" />（交わり, meet）と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (束の例)">
                <p><InlineMath math="(\mathbb{R}, \le)" /> では、<InlineMath math="a \vee b = \max\{a, b\}" />、<InlineMath math="a \wedge b = \min\{a, b\}" /> である。</p>
                <p className="mt-2"><InlineMath math="(\mathbb{N}_{>0}, \mid)" /> では、<InlineMath math="a \vee b" /> は最小公倍数、<InlineMath math="a \wedge b" /> は最大公約数である。たとえば <InlineMath math="4" /> と <InlineMath math="6" /> の上界は <InlineMath math="12" /> の倍数であり、その中の最小は <InlineMath math="12" /> であるから <InlineMath math="4 \vee 6 = 12" /> である。<InlineMath math="4" /> と <InlineMath math="6" /> の下界は <InlineMath math="1, 2" /> であり、整除関係で最大のものは <InlineMath math="2" /> であるから <InlineMath math="4 \wedge 6 = 2" /> である。</p>
                <p className="mt-2"><InlineMath math="(\mathcal{P}(X), \subset)" /> では、<InlineMath math="A \vee B = A \cup B" />、<InlineMath math="A \wedge B = A \cap B" /> である（§1.2）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (束でない半順序集合)">
                <p><InlineMath math="P = \{a, b, c, d\}" /> に、<InlineMath math="a < c" />、<InlineMath math="a < d" />、<InlineMath math="b < c" />、<InlineMath math="b < d" /> のみで順序を入れる。<InlineMath math="\{a, b\}" /> の上界は <InlineMath math="c" /> と <InlineMath math="d" /> であり、<InlineMath math="c" /> と <InlineMath math="d" /> は比較できないので、最小の上界は存在しない。したがって <InlineMath math="a \vee b" /> が存在せず、<InlineMath math="P" /> は束ではない。</p>
            </ContentBox>

            <p>
                束では、上限と下限を2項演算として扱えます。これらの演算の基本的な性質を調べましょう。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (束の演算の代数的性質)">
                <p>束 <InlineMath math="L" /> の任意の元 <InlineMath math="a, b, c" /> に対して、次が成り立つ。</p>
                <p className="mt-2">(1) 可換律：<InlineMath math="a \vee b = b \vee a" />、<InlineMath math="a \wedge b = b \wedge a" /></p>
                <p className="mt-2">(2) 結合律：<InlineMath math="(a \vee b) \vee c = a \vee (b \vee c)" />、<InlineMath math="(a \wedge b) \wedge c = a \wedge (b \wedge c)" /></p>
                <p className="mt-2">(3) 冪等律：<InlineMath math="a \vee a = a" />、<InlineMath math="a \wedge a = a" /></p>
                <p className="mt-2">(4) 吸収律：<InlineMath math="a \vee (a \wedge b) = a" />、<InlineMath math="a \wedge (a \vee b) = a" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(3) <InlineMath math="\{a, b\}" /> は <InlineMath math="\{b, a\}" /> と等しく、<InlineMath math="\{a, a\} = \{a\}" /> であるから、上限・下限も等しい。</p>
                <p className="mt-2">(2) <InlineMath math="u" /> が <InlineMath math="a, b, c" /> の上界であることは、<InlineMath math="u \ge a \vee b" /> かつ <InlineMath math="u \ge c" /> と同値である（<InlineMath math="u \ge a" /> かつ <InlineMath math="u \ge b" /> が <InlineMath math="u \ge a \vee b" /> と同値であるため）。したがって <InlineMath math="(a \vee b) \vee c" /> は <InlineMath math="\{a, b, c\}" /> の上界の最小元、すなわち上限である。<InlineMath math="a \vee (b \vee c)" /> も同じ上限であるから、両者は等しい。<InlineMath math="\wedge" /> についても双対的に示される。</p>
                <p className="mt-2">(4) <InlineMath math="a \wedge b \le a" /> であるから、<InlineMath math="a" /> は <InlineMath math="\{a, a \wedge b\}" /> の上界であり、かつその元であるから最小の上界である。よって <InlineMath math="a \vee (a \wedge b) = a" /> である。もう一方も双対である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                束の演算と順序は、互いに行き来できます。その関係を次の命題で述べます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (順序と演算の関係)">
                <p>束 <InlineMath math="L" /> の元 <InlineMath math="a, b" /> について、<InlineMath math="a \le b" />、<InlineMath math="a \vee b = b" />、<InlineMath math="a \wedge b = a" /> は互いに同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \le b" /> ならば、<InlineMath math="b" /> は <InlineMath math="\{a, b\}" /> の上界であり、かつその元であるから最小の上界である。よって <InlineMath math="a \vee b = b" /> である。逆に <InlineMath math="a \vee b = b" /> ならば <InlineMath math="a \le a \vee b = b" /> である。同様に、<InlineMath math="a \le b" /> ならば <InlineMath math="a" /> は <InlineMath math="\{a, b\}" /> の下界であり最大であるから <InlineMath math="a \wedge b = a" /> であり、逆に <InlineMath math="a \wedge b = a" /> ならば <InlineMath math="a = a \wedge b \le b" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                最小公倍数・最大公約数を例にして、この同値を確認しましょう。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (順序と最小公倍数)">
                <p><InlineMath math="(\mathbb{N}_{>0}, \mid)" /> で <InlineMath math="2 \mid 6" /> であり、<InlineMath math="2 \vee 6 = \mathrm{lcm}(2, 6) = 6" />、<InlineMath math="2 \wedge 6 = \gcd(2, 6) = 2" /> であって、命題の3条件がそろう。一方 <InlineMath math="4 \nmid 6" /> であり、<InlineMath math="4 \vee 6 = 12 \ne 6" />、<InlineMath math="4 \wedge 6 = 2 \ne 4" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">分配束</h2>

            <p>
                集合の演算では、和と共通部分が互いに分配されました（Proposition 1.2-1）。この性質を一般の束に対して要請したものが分配束です。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 (分配束（Distributive lattice）)">
                <p>束 <InlineMath math="L" /> が<b>分配束</b>であるとは、任意の <InlineMath math="a, b, c \in L" /> に対して、次の2つが成り立つことをいう。</p>
                <BlockMath math="a \wedge (b \vee c) = (a \wedge b) \vee (a \wedge c)" />
                <BlockMath math="a \vee (b \wedge c) = (a \vee b) \wedge (a \vee c)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-4 (分配束の例)">
                <p><InlineMath math="(\mathcal{P}(X), \subset)" /> は Proposition 1.2-1 により分配束である。<InlineMath math="(\mathbb{N}_{>0}, \mid)" /> でも、たとえば <InlineMath math="a = 2" />、<InlineMath math="b = 3" />、<InlineMath math="c = 4" /> に対し、<InlineMath math="a \wedge (b \vee c) = \gcd(2, 12) = 2" />、</p>
                <BlockMath math="(a \wedge b) \vee (a \wedge c) = \mathrm{lcm}(1, 2) = 2" />
                <p className="mt-2">で一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-5 (分配束でない例：ダイヤモンド)">
                <p><InlineMath math="L = \{0, a, b, c, 1\}" /> に、<InlineMath math="0 < a, b, c < 1" /> のみで順序を入れ、<InlineMath math="a, b, c" /> は互いに比較できないとする。中間の異なる2元の上界は <InlineMath math="1" /> のみ、下界は <InlineMath math="0" /> のみであるから、<InlineMath math="L" /> は束であり、<InlineMath math="a \vee b = 1" />、<InlineMath math="a \wedge b = 0" /> などが成り立つ。このとき <InlineMath math="a \wedge (b \vee c) = a \wedge 1 = a" /> であるが、</p>
                <BlockMath math="(a \wedge b) \vee (a \wedge c) = 0 \vee 0 = 0 \ne a" />
                <p className="mt-2">である。したがって <InlineMath math="L" /> は分配束ではない。</p>
            </ContentBox>

            <p>
                分配律が成り立たない束の例を見ました。では、分配律が自動的に成り立つ束はあるのでしょうか。最も簡単な例が全順序集合です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-3 (全順序集合は分配束)">
                <p>全順序集合 <InlineMath math="(T, \le)" /> は、<InlineMath math="a \vee b = \max\{a, b\}" />、<InlineMath math="a \wedge b = \min\{a, b\}" /> により分配束である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の2元は比較できるので、大きい方が上限、小さい方が下限であり、<InlineMath math="T" /> は束である。分配律を示す。<InlineMath math="b" /> と <InlineMath math="c" /> について対称であるから、<InlineMath math="b \le c" /> としてよい。このとき <InlineMath math="b \vee c = c" />、<InlineMath math="b \wedge c = b" /> である。</p>
                <p className="mt-2">第1式：<InlineMath math="a \wedge b \le a" /> かつ <InlineMath math="a \wedge b \le b \le c" /> であるから、<InlineMath math="a \wedge b" /> は <InlineMath math="\{a, c\}" /> の下界であり、<InlineMath math="a \wedge b \le a \wedge c" /> である。したがって</p>
                <BlockMath math="(a \wedge b) \vee (a \wedge c) = a \wedge c = a \wedge (b \vee c)" />
                <p className="mt-2">第2式：<InlineMath math="a \le a \vee c" /> かつ <InlineMath math="b \le c \le a \vee c" /> であるから、<InlineMath math="a \vee c" /> は <InlineMath math="\{a, b\}" /> の上界であり、<InlineMath math="a \vee b \le a \vee c" /> である。したがって</p>
                <BlockMath math="(a \vee b) \wedge (a \vee c) = a \vee b = a \vee (b \wedge c)" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                全順序集合での分配律を、数値で確認しておきましょう。
            </p>

            <ContentBox type="example" title="Example 4.3-6 (数値による確認)">
                <p><InlineMath math="a = 3" />、<InlineMath math="b = 5" />、<InlineMath math="c = 2" /> とすると、<InlineMath math="\min\{3, \max\{5, 2\}\} = 3" /> であり、</p>
                <BlockMath math="\max\{\min\{3, 5\}, \min\{3, 2\}\} = \max\{3, 2\} = 3" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">補元とブール代数</h2>

            <p>
                集合には補集合をとる操作があり、論理には否定があります。これに対応する操作を束に導入します。
            </p>

            <ContentBox type="definition" title="Definition 4.3-3 (有界束・補元・ブール代数（Boolean algebra）)">
                <p>束 <InlineMath math="L" /> が最小元 <InlineMath math="0" /> と最大元 <InlineMath math="1" /> をもつとき、<b>有界束</b>という。有界束の元 <InlineMath math="a" /> に対して、<InlineMath math="a \vee a' = 1" /> かつ <InlineMath math="a \wedge a' = 0" /> をみたす元 <InlineMath math="a'" /> を <InlineMath math="a" /> の<b>補元</b>（Complement）という。すべての元が補元をもつ有界な分配束を<b>ブール代数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-7 (ブール代数の例)">
                <p><InlineMath math="(\mathcal{P}(X), \subset)" /> では、<InlineMath math="0 = \emptyset" />、<InlineMath math="1 = X" /> であり、<InlineMath math="A" /> の補元は補集合 <InlineMath math="A^c" /> である。実際、<InlineMath math="A \cup A^c = X" />、<InlineMath math="A \cap A^c = \emptyset" /> が成り立つ（§1.2）。</p>
                <p className="mt-2"><InlineMath math="(\{1, 2, 3, 6\}, \mid)" /> では、<InlineMath math="0 = 1" />、<InlineMath math="1 = 6" /> であり、<InlineMath math="1' = 6" />、<InlineMath math="6' = 1" />、<InlineMath math="2' = 3" />、<InlineMath math="3' = 2" /> である。たとえば <InlineMath math="2 \vee 3 = \mathrm{lcm}(2, 3) = 6" />、<InlineMath math="2 \wedge 3 = \gcd(2, 3) = 1" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-8 (補元をもたない例)">
                <p>全順序集合 <InlineMath math="\{0, 1/2, 1\}" /> は有界な分配束であるが、<InlineMath math="1/2" /> は補元をもたない。補元 <InlineMath math="x" /> は、<InlineMath math="x \vee 1/2 = 1" /> より <InlineMath math="x = 1" />、<InlineMath math="x \wedge 1/2 = 0" /> より <InlineMath math="x = 0" /> をみたす必要があり、これは同時に成り立たない。したがって、この束はブール代数ではない。</p>
            </ContentBox>

            <p>
                補元は存在しない場合もありますが、分配束では、存在すればただ1つに定まります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-4 (補元の一意性)">
                <p>最小元 <InlineMath math="0" /> と最大元 <InlineMath math="1" /> をもつ分配束で、元 <InlineMath math="a" /> の補元は、存在すれば1つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a', a''" /> がともに <InlineMath math="a" /> の補元であるとする。このとき、分配律を用いて</p>
                <BlockMath math="\begin{aligned} a' &= a' \wedge 1 = a' \wedge (a \vee a'') \\ &= (a' \wedge a) \vee (a' \wedge a'') \\ &= 0 \vee (a' \wedge a'') = a' \wedge a'' \end{aligned}" />
                <p className="mt-2">である。同様に <InlineMath math="a'' = a'' \wedge a'" /> である。したがって <InlineMath math="a' = a''" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                約数のなす束で、補元を具体的に求めてみましょう。
            </p>

            <ContentBox type="example" title="Example 4.3-9 (約数束での補元)">
                <p><InlineMath math="(\{1, 2, 3, 6\}, \mid)" /> で <InlineMath math="2" /> の補元 <InlineMath math="x" /> は、<InlineMath math="\mathrm{lcm}(2, x) = 6" /> かつ <InlineMath math="\gcd(2, x) = 1" /> をみたす。<InlineMath math="x = 1, 2, 3, 6" /> を順に調べると、<InlineMath math="x = 3" /> のみがみたすので、補元は <InlineMath math="3" /> であり、命題と一致する。</p>
            </ContentBox>

            <p>
                補元の一意性が使えるようになったので、集合のド・モルガンの法則を一般のブール代数に拡張できます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-5 (ブール代数のド・モルガンの法則)">
                <p>ブール代数 <InlineMath math="B" /> の任意の元 <InlineMath math="a, b" /> に対して、<InlineMath math="(a \vee b)' = a' \wedge b'" />、</p>
                <BlockMath math="(a \wedge b)' = a' \vee b'" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a' \wedge b'" /> が <InlineMath math="a \vee b" /> の補元であることを示せば、補元の一意性により第1式が従う。分配律により</p>
                <BlockMath math="\begin{aligned} (a \vee b) \vee (a' \wedge b') &= (a \vee b \vee a') \wedge (a \vee b \vee b') \\ &= 1 \wedge 1 = 1 \end{aligned}" />
                <BlockMath math="\begin{aligned} (a \vee b) \wedge (a' \wedge b') &= (a \wedge a' \wedge b') \vee (b \wedge a' \wedge b') \\ &= 0 \vee 0 = 0 \end{aligned}" />
                <p className="mt-2">である。第2式は、<InlineMath math="a'" /> の補元が <InlineMath math="a" /> である（補元の定義が対称であるため）ことと第1式を <InlineMath math="a', b'" /> に適用して得られる <InlineMath math="(a' \vee b')' = a \wedge b" /> から、補元の一意性により従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                集合代数としてのブール代数で、この法則を確認しましょう。
            </p>

            <ContentBox type="example" title="Example 4.3-10 (集合での確認)">
                <p><InlineMath math="X = \{1, 2, 3\}" />、<InlineMath math="A = \{1, 2\}" />、<InlineMath math="B = \{2, 3\}" /> とする。<InlineMath math="(A \cup B)^c = \{1, 2, 3\}^c = \emptyset" /> であり、<InlineMath math="A^c \cap B^c = \{3\} \cap \{1\} = \emptyset" /> で一致する。</p>
            </ContentBox>

            <p>
                ブール代数は、集合の演算と論理の演算の両方を抽象化した構造です。その関係を、次の備考で整理します。
            </p>

            <ContentBox type="remark" title="ブール代数と集合代数・論理">
                <p>集合の包含関係 <InlineMath math="(\mathcal{P}(X), \subset)" /> は典型的なブール代数であり、有限ブール代数はすべて、ある有限集合のべき集合と順序同型になることが知られています（ストーンの表現定理の有限版）。命題論理における「または」「かつ」「否定」も同じ構造をもち、集合演算と論理演算の対応（§1.2）は、ブール代数の性質として統一的に理解できます。詳細は数理論理学で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「束とブール代数」を学びました。大切な点を次に整理します。続く §4.4 では「整列集合と数学的帰納法の基礎」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>束</strong>は、任意の2元に上限 <InlineMath math="a \vee b" /> と下限 <InlineMath math="a \wedge b" /> が存在する半順序集合である。</li>
                    <li><b>分配束</b>は、<InlineMath math="\vee" /> と <InlineMath math="\wedge" /> が互いに分配される束であり、全順序集合やべき集合は分配束である。</li>
                    <li><b>補元</b>をもつ有界な分配束を<b>ブール代数</b>といい、補元は一意で、ド・モルガンの法則が成り立つ。べき集合 <InlineMath math="\mathcal{P}(X)" /> は典型例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
