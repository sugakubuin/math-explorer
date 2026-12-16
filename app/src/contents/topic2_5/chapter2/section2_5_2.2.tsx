import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function InteriorClosureBoundary() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                与えられた集合 <InlineMath math="A" /> に対して、その「内側」や「ふち」や「ぎりぎりまで膨らませた範囲」を考えることは、
                位相空間における解析の基本です。
                ここでは、内部、閉包、境界、そして集積点という 4 つの重要な概念を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内部・閉包</h2>

            <p>
                ある集合に含まれる最大の開集合や、ある集合を含む最小の閉集合を考えることができます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (内部と閉包)">
                <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> に対して、次のように定める。</p>
                <p className="mt-2">(1) <InlineMath math="A" /> に含まれるすべての開集合の和集合を <InlineMath math="A" /> の <b>内部（interior）</b> といい、<InlineMath math="\mathrm{Int}(A)" />、<InlineMath math="A^\circ" /> と書く。内部の元を <InlineMath math="A" /> の <b>内点</b> という。</p>
                <BlockMath math="\mathrm{Int}(A) = \bigcup \{ U \in \mathcal{O} \mid U \subset A \}" />
                <p className="mt-2">(2) <InlineMath math="A" /> を含むすべての閉集合の共通部分を <InlineMath math="A" /> の <b>閉包（closure）</b> といい、<InlineMath math="\overline{A}" />、<InlineMath math="\mathrm{Cl}(A)" /> と書く。閉包の元を <InlineMath math="A" /> の <b>触点</b>（付着点）という。</p>
                <BlockMath math="\overline{A} = \bigcap \{ F \mid F \text{ は閉集合},\ A \subset F \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (有理数集合の内部・閉包)">
                <p>
                    実数直線 <InlineMath math="\mathbb{R}" /> において、有理数全体の集合 <InlineMath math="\mathbb{Q}" /> を考える。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-2 ml-4">
                    <li><strong>内部</strong>： <InlineMath math="\mathrm{Int}(\mathbb{Q}) = \emptyset" /> である。どんな空でない開区間 <InlineMath math="(a, b)" /> をとっても、その中には必ず無理数が含まれるため、<InlineMath math="\mathbb{Q}" /> に含まれる開集合は空集合しかない。</li>
                    <li><strong>閉包</strong>： <InlineMath math="\overline{\mathbb{Q}} = \mathbb{R}" /> である。任意の点 <InlineMath math="x \in \mathbb{R}" /> に対して、そのどんな近傍にも有理数が含まれるため、すべての実数は <InlineMath math="\mathbb{Q}" /> の触点となる。</li>
                </ul>
            </ContentBox>

            <p className="mt-4">
                定義から直ちに、内部は開集合であり、閉包は閉集合であることがわかります。次の命題は、これらが「最大」や「最小」であることを保証します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (内部・閉包の性質)">
                <ul className="list-disc list-inside space-y-2 mt-4 ml-4">
                    <li><InlineMath math="\mathrm{Int}(A)" /> は <InlineMath math="A" /> に含まれる最大の開集合である。</li>
                    <li><InlineMath math="\overline{A}" /> は <InlineMath math="A" /> を含む最小の閉集合である。</li>
                    <li><InlineMath math="A" /> が開集合 <InlineMath math="\iff A = \mathrm{Int}(A)" />。</li>
                    <li><InlineMath math="A" /> が閉集合 <InlineMath math="\iff A = \overline{A}" />。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 定義より <InlineMath math="\mathrm{Int}(A)" /> は <InlineMath math="A" /> に含まれる開集合の和集合である。位相の公理より、開集合の和集合は開集合であるから、<InlineMath math="\mathrm{Int}(A)" /> は開集合であり、<InlineMath math="A" /> に含まれる。また、<InlineMath math="A" /> に含まれる任意の開集合 <InlineMath math="U" /> は定義式の和集合の1つの項であるから <InlineMath math="U \subset \mathrm{Int}(A)" /> である。よって <InlineMath math="\mathrm{Int}(A)" /> は <InlineMath math="A" /> に含まれる最大の開集合である。</p>
                <p className="mt-2">(2) 定義より <InlineMath math="\overline{A}" /> は <InlineMath math="A" /> を含む閉集合の共通部分である。Proposition 2.1-1 より、閉集合の共通部分は閉集合であるから、<InlineMath math="\overline{A}" /> は閉集合であり、<InlineMath math="A" /> を含む。また、<InlineMath math="A" /> を含む任意の閉集合 <InlineMath math="F" /> は定義式の共通部分の1つの項であるから <InlineMath math="\overline{A} \subset F" /> である。よって <InlineMath math="\overline{A}" /> は <InlineMath math="A" /> を含む最小の閉集合である。</p>
                <p className="mt-2">(3) <InlineMath math="A" /> が開集合ならば、<InlineMath math="A" /> 自身が <InlineMath math="A" /> に含まれる最大の開集合であるから <InlineMath math="A = \mathrm{Int}(A)" /> である。逆に <InlineMath math="A = \mathrm{Int}(A)" /> ならば、(1) より <InlineMath math="\mathrm{Int}(A)" /> は開集合であるから <InlineMath math="A" /> は開集合である。</p>
                <p className="mt-2">(4) <InlineMath math="A" /> が閉集合ならば、<InlineMath math="A" /> 自身が <InlineMath math="A" /> を含む最小の閉集合であるから <InlineMath math="A = \overline{A}" /> である。逆に <InlineMath math="A = \overline{A}" /> ならば、(2) より <InlineMath math="\overline{A}" /> は閉集合であるから <InlineMath math="A" /> は閉集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                具体的な有限空間で、内部と閉包を計算してみましょう。
            </p>
            <ContentBox type="example" title="Example 2.2-2 (有限空間での内部と閉包)">
                <p><InlineMath math="X = \{a, b, c\}" /> に位相 <InlineMath math="\mathcal{O} = \{\emptyset, \{a\}, \{a, b\}, X\}" /> を入れる。閉集合は補集合が開集合であるもの、すなわち <InlineMath math="X" />、<InlineMath math="\{b, c\}" />、<InlineMath math="\{c\}" />、<InlineMath math="\emptyset" /> である。</p>
                <p className="mt-2"><InlineMath math="A = \{b\}" /> について、<InlineMath math="A" /> に含まれる開集合は <InlineMath math="\emptyset" /> のみであるから <InlineMath math="\mathrm{Int}(A) = \emptyset" /> である。<InlineMath math="A" /> を含む閉集合は <InlineMath math="\{b, c\}" /> と <InlineMath math="X" /> であるから、<InlineMath math="\overline{A} = \{b, c\} \cap X = \{b, c\}" /> である。</p>
            </ContentBox>


            <p>
                内部と閉包を、点ごとに調べる言い換えを与えます。
            </p>
            <ContentBox type="proposition" title="Proposition 2.2-2 (触点・内点の開集合による特徴づけ)">
                <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> と点 <InlineMath math="x \in X" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="x \in \overline{A}" /> であることは、<InlineMath math="x" /> を含むすべての開集合 <InlineMath math="U" /> について <InlineMath math="U \cap A \neq \emptyset" /> であることと同値である。</p>
                <p className="mt-2">(2) <InlineMath math="x \in \mathrm{Int}(A)" /> であることは、<InlineMath math="x \in U \subset A" /> をみたす開集合 <InlineMath math="U" /> が存在することと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x \notin \overline{A}" /> とする。閉包の定義より、<InlineMath math="A" /> を含むある閉集合 <InlineMath math="F" /> で <InlineMath math="x \notin F" /> となるものがある。このとき <InlineMath math="U = X \setminus F" /> は <InlineMath math="x" /> を含む開集合であり、<InlineMath math="U \cap A = \emptyset" /> である。逆に、<InlineMath math="x" /> を含む開集合 <InlineMath math="U" /> で <InlineMath math="U \cap A = \emptyset" /> となるものがあれば、<InlineMath math="X \setminus U" /> は <InlineMath math="A" /> を含む閉集合で <InlineMath math="x" /> を含まないので、<InlineMath math="x \notin \overline{A}" /> である。対偶をとれば (1) を得る。</p>
                <p className="mt-2">(2) <InlineMath math="x \in \mathrm{Int}(A)" /> ならば、内部は開集合であり <InlineMath math="A" /> に含まれる（Proposition 2.2-1）ので、<InlineMath math="U = \mathrm{Int}(A)" /> がよい。逆に <InlineMath math="x \in U \subset A" /> をみたす開集合 <InlineMath math="U" /> があれば、<InlineMath math="U" /> は <InlineMath math="A" /> に含まれる開集合であるから <InlineMath math="U \subset \mathrm{Int}(A)" /> であり、<InlineMath math="x \in \mathrm{Int}(A)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                触点であるかどうかを、この言い換えを使って判定してみます。
            </p>
            <ContentBox type="example" title="Example 2.2-3 (触点の判定)">
                <p><InlineMath math="\mathbb{R}" /> の通常の位相で <InlineMath math="A = (0, 1)" /> とする。<InlineMath math="x = 1" /> を含む開集合は、<InlineMath math="1" /> を含む開区間を含み、したがって <InlineMath math="(1 - \varepsilon, 1 + \varepsilon)" /> の形の区間を含む。この区間は <InlineMath math="A" /> の点 <InlineMath math="1 - \varepsilon/2" /> を含むから <InlineMath math="U \cap A \neq \emptyset" /> であり、<InlineMath math="1 \in \overline{A}" /> である。</p>
                <p className="mt-2">一方 <InlineMath math="x = 2" /> については、<InlineMath math="U = (1.5, 2.5)" /> が <InlineMath math="2" /> を含む開集合で <InlineMath math="U \cap A = \emptyset" /> であるから、<InlineMath math="2 \notin \overline{A}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">境界・導集合</h2>

            <p>
                集合の「ふち」にあたる部分を厳密に定義しましょう。
            </p>

            <ContentBox type="definition" title="Definition 2.2-2 (境界・導集合)">
                <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> に対して、次のように定める。</p>
                <p className="mt-2">(1) 閉包から内部を除いた部分 <InlineMath math="\overline{A} \setminus \mathrm{Int}(A)" /> を <InlineMath math="A" /> の <b>境界（boundary、frontier）</b> といい、<InlineMath math="\partial A" />、<InlineMath math="\mathrm{Fr}(A)" />、<InlineMath math="\mathrm{Bd}(A)" /> と書く。</p>
                <p className="mt-2">(2) 点 <InlineMath math="x \in X" /> について、<InlineMath math="x" /> を含む任意の開集合 <InlineMath math="U" /> が、<InlineMath math="x" /> 以外の <InlineMath math="A" /> の元を少なくとも1つ含む（<InlineMath math="U \cap (A \setminus \{x\}) \neq \emptyset" />）とき、<InlineMath math="x" /> を <InlineMath math="A" /> の <b>集積点（accumulation point）</b> という。</p>
                <p className="mt-2">(3) <InlineMath math="A" /> の集積点全体の集合を <InlineMath math="A" /> の <b>導集合（derived set）</b> といい、<InlineMath math="A'" />、<InlineMath math="A^d" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (有限空間での境界と導集合)">
                <p>Example 2.2-2 の空間 <InlineMath math="X = \{a, b, c\}" />、<InlineMath math="\mathcal{O} = \{\emptyset, \{a\}, \{a, b\}, X\}" /> で <InlineMath math="A = \{b\}" /> とする。<InlineMath math="\mathrm{Int}(A) = \emptyset" />、<InlineMath math="\overline{A} = \{b, c\}" /> であるから、境界は <InlineMath math="\partial A = \{b, c\}" /> である。</p>
                <p className="mt-2">導集合を求める。<InlineMath math="c" /> を含む開集合は <InlineMath math="X" /> のみで、<InlineMath math="X \cap (A \setminus \{c\}) = \{b\} \neq \emptyset" /> であるから <InlineMath math="c \in A'" /> である。<InlineMath math="b" /> を含む開集合 <InlineMath math="\{a, b\}" /> と <InlineMath math="X" /> のうち <InlineMath math="\{a, b\}" /> は <InlineMath math="A \setminus \{b\} = \emptyset" /> と交わらないので <InlineMath math="b \notin A'" /> である。<InlineMath math="a" /> を含む開集合 <InlineMath math="\{a\}" /> は <InlineMath math="A" /> と交わらないので <InlineMath math="a \notin A'" /> である。よって <InlineMath math="A' = \{c\}" /> であり、<InlineMath math="\overline{A} = A \cup A' = \{b, c\}" /> が確認できる。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<><InlineMath math="X=\{a,b,c\}" />、<InlineMath math="\mathcal{O}=\{\emptyset,\{a\},\{a,b\},X\}" /> における <InlineMath math="A=\{b\}" /> の内部・境界・閉包。内側の楕円が開集合である。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="mt-4">
                これらの概念の間には、空間を分割するような美しい関係があります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-3 (相互関係)">
                <p>
                    任意の <InlineMath math="A \subset X" /> に対して：
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-4 ml-4">
                    <li><InlineMath math="\overline{A} = \mathrm{Int}(A) \cup \partial A" />（非交和）</li>
                    <li><InlineMath math="\overline{A} = A \cup A'" /></li>
                </ol>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 内部の定義より <InlineMath math="\mathrm{Int}(A) \subset A" /> であり、閉包の定義より <InlineMath math="A \subset \overline{A}" /> であるから、<InlineMath math="\mathrm{Int}(A) \subset \overline{A}" /> である。したがって、<InlineMath math="\partial A = \overline{A} \setminus \mathrm{Int}(A)" /> とあわせて、次の分解を得る。</p>
                <BlockMath math="\overline{A} = \mathrm{Int}(A) \cup (\overline{A} \setminus \mathrm{Int}(A)) = \mathrm{Int}(A) \cup \partial A" />
                <p className="mt-2">差集合の定義から <InlineMath math="\mathrm{Int}(A) \cap \partial A = \emptyset" /> であり、これは非交和である。</p>
                <p className="mt-2">(2) <InlineMath math="A \subset \overline{A}" /> である。<InlineMath math="x \in A'" /> ならば、<InlineMath math="x" /> を含む任意の開集合 <InlineMath math="U" /> について <InlineMath math="U \cap (A \setminus \{x\}) \neq \emptyset" /> であるから <InlineMath math="U \cap A \neq \emptyset" /> となり、Proposition 2.2-2 (1) より <InlineMath math="x \in \overline{A}" /> である。よって <InlineMath math="A \cup A' \subset \overline{A}" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="x \in \overline{A}" /> とする。<InlineMath math="x \in A" /> ならば <InlineMath math="x \in A \cup A'" /> である。<InlineMath math="x \notin A" /> ならば、<InlineMath math="x" /> を含む任意の開集合 <InlineMath math="U" /> について、Proposition 2.2-2 (1) より <InlineMath math="U \cap A \neq \emptyset" /> であり、<InlineMath math="x \notin A" /> であるから <InlineMath math="U \cap (A \setminus \{x\}) = U \cap A \neq \emptyset" /> である。したがって <InlineMath math="x \in A'" /> である。よって <InlineMath math="\overline{A} \subset A \cup A'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p>
                実数直線の部分集合について、内部と閉包を実際に求めます。
            </p>
            <ContentBox type="example" title="Example 2.2-5 (実数直線での例)">
                <p><InlineMath math="\mathbb{R}" /> の通常の位相で <InlineMath math="A = (0, 1]" /> とする。<InlineMath math="A" /> に含まれる開集合の和集合として <InlineMath math="\mathrm{Int}(A) = (0, 1)" /> である。<InlineMath math="A" /> を含む最小の閉集合は <InlineMath math="[0, 1]" /> であるから <InlineMath math="\overline{A} = [0, 1]" /> である。したがって境界は <InlineMath math="\partial A = [0, 1] \setminus (0, 1) = \{0, 1\}" /> である。</p>
                <p className="mt-2">導集合については、<InlineMath math="0" /> を含む任意の開区間は <InlineMath math="(0, 1]" /> の点を含み、また <InlineMath math="1" /> についても <InlineMath math="1 - \varepsilon/2" /> のような <InlineMath math="1" /> 以外の <InlineMath math="A" /> の点を含むので、<InlineMath math="0, 1 \in A'" /> である。<InlineMath math="(0, 1)" /> の点も集積点であるから、<InlineMath math="A' = [0, 1]" /> である。<InlineMath math="A \cup A' = [0, 1] = \overline{A}" /> が確認できる。</p>
            </ContentBox>

            <p>
                内部と閉包の定義に対応して、開集合と閉集合の内部・閉包は特に単純になります。
            </p>

            <ContentBox type="remark" title="開の内部、閉の閉包">
                <p>
                    「<InlineMath math="\mathrm{Int}(A)" /> は開集合か？」「<InlineMath math="\overline{A}" /> は閉集合か？」という問いは、定義を振り返れば自明です。
                    内部は開集合の和集合なので開集合であり、閉包は閉集合の共通部分なので閉集合です。
                    このように抽象的な定義は、一見複雑そうに見えて、実は性質を自動的に保証するように設計されていることが多いのです。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「内部・閉包・境界・導集合」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「稠密性と可分性」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>内部</strong>は含まれる最大の開集合、<strong>閉包</strong>は含む最小の閉集合。</li>
                    <li><strong>境界</strong>は閉包から内部を除いた「ふち」の部分。</li>
                    <li><strong>集積点</strong>は、その近くに自分以外の集合の点がいくらでもあるような点。</li>
                    <li>閉包は、集合そのものに集積点をすべて付け加えたものに等しい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
