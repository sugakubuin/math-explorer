import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SubspaceTopology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                大きな位相空間の中に含まれる部分集合を考えたとき、その部分集合自身もまた「一つの空間」として自然な位相構造を持つべきです。
                例えば、3次元空間 <InlineMath math="\mathbb{R}^3" /> の中の曲面を考えるとき、それは <InlineMath math="\mathbb{R}^3" /> の構造を引き継いでいます。
                このように、もとの空間から「遺伝」してきた位相を<strong>相対位相</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相対位相の定義</h2>

            <p>
                部分集合上の開集合を、もとの空間の開集合との共通部分として定義します。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (相対位相・部分空間)">
                <p>位相空間 <InlineMath math="(X, \mathcal{O})" /> とその部分集合 <InlineMath math="A \subset X" /> に対し、<InlineMath math="A" /> の部分集合族</p>
                <BlockMath math="\mathcal{O}_A = \{ U \cap A \mid U \in \mathcal{O} \}" />
                <p className="mt-2">は <InlineMath math="A" /> 上の位相となる（Proposition 5.1-1）。これを <InlineMath math="X" /> から誘導される <InlineMath math="A" /> 上の <b>相対位相（relative topology、subspace topology）</b> といい、<InlineMath math="(A, \mathcal{O}_A)" /> を <InlineMath math="X" /> の <b>部分空間（subspace）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (閉区間と整数全体)">
                <p>(1) <InlineMath math="X = \mathbb{R}" /> の部分空間 <InlineMath math="A = [0, 1]" /> を考える。<InlineMath math="[0, 1/2) = (-1, 1/2) \cap A" /> であるから、<InlineMath math="[0, 1/2)" /> は <InlineMath math="A" /> の開集合である。しかし <InlineMath math="\mathbb{R}" /> の開集合ではない。<InlineMath math="A" /> 自身も <InlineMath math="A = \mathbb{R} \cap A" /> より <InlineMath math="A" /> の開集合であるが、<InlineMath math="\mathbb{R}" /> の開集合ではない。</p>
                <p className="mt-2">(2) <InlineMath math="X = \mathbb{R}" /> の部分空間 <InlineMath math="A = \mathbb{Z}" /> を考える。任意の <InlineMath math="n \in \mathbb{Z}" /> について <InlineMath math="\{n\} = (n - 1/2, n + 1/2) \cap \mathbb{Z}" /> であるから、一点集合 <InlineMath math="\{n\}" /> は <InlineMath math="\mathbb{Z}" /> の開集合である。したがって <InlineMath math="\mathbb{Z}" /> の相対位相は離散位相である。</p>
            </ContentBox>

            <p>
                定義で位相であると述べた主張を、ここで確かめておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (相対位相は位相である)">
                <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> に対し、<InlineMath math="\mathcal{O}_A = \{ U \cap A \mid U \in \mathcal{O} \}" /> は <InlineMath math="A" /> 上の位相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\emptyset = \emptyset \cap A" />、<InlineMath math="A = X \cap A" /> であり、<InlineMath math="\emptyset, X \in \mathcal{O}" /> であるから <InlineMath math="\emptyset, A \in \mathcal{O}_A" /> である。<InlineMath math="U_\lambda \in \mathcal{O}" /> について <InlineMath math="\displaystyle \bigcup_\lambda (U_\lambda \cap A) = (\bigcup_\lambda U_\lambda) \cap A \in \mathcal{O}_A" /> であり、<InlineMath math="(U_1 \cap A) \cap (U_2 \cap A) = (U_1 \cap U_2) \cap A \in \mathcal{O}_A" /> である。よって <InlineMath math="\mathcal{O}_A" /> は位相の公理を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分空間の諸性質</h2>

            <p>
                閉集合や閉包についても、同様に全体の空間との共通部分を用いて記述できます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (部分空間の閉集合・閉包)">
                <p>位相空間 <InlineMath math="X" /> の部分空間 <InlineMath math="A" /> において、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="F \subset A" /> が <InlineMath math="A" /> の閉集合であることは、<InlineMath math="X" /> のある閉集合 <InlineMath math="E" /> を用いて <InlineMath math="F = E \cap A" /> と書けることと同値である。</p>
                <p className="mt-2">(2) <InlineMath math="S \subset A" /> に対し、<InlineMath math="A" /> における <InlineMath math="S" /> の閉包を <InlineMath math="\overline{S}^A" /> とすると、</p>
                <BlockMath math="\overline{S}^A = \overline{S} \cap A" />
                <p>が成り立つ（ここで <InlineMath math="\overline{S}" /> は <InlineMath math="X" /> での閉包）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F" /> が <InlineMath math="A" /> の閉集合であることは、<InlineMath math="A \setminus F" /> が <InlineMath math="A" /> の開集合であることと同値である。相対位相の定義より、これはある <InlineMath math="U \in \mathcal{O}" /> を用いて <InlineMath math="A \setminus F = U \cap A" /> と書けることを意味する。このとき <InlineMath math="F = A \setminus (U \cap A) = (X \setminus U) \cap A" /> であり、<InlineMath math="E = X \setminus U" /> は <InlineMath math="X" /> の閉集合である。逆に <InlineMath math="F = E \cap A" />（<InlineMath math="E" /> は <InlineMath math="X" /> の閉集合）ならば、<InlineMath math="A \setminus F = (X \setminus E) \cap A" /> は <InlineMath math="A" /> の開集合であるから、<InlineMath math="F" /> は <InlineMath math="A" /> の閉集合である。</p>
                <p className="mt-2">(2) <InlineMath math="\overline{S}^A" /> は <InlineMath math="S" /> を含む <InlineMath math="A" /> の閉集合すべての共通部分である。(1) より、<InlineMath math="S" /> を含む <InlineMath math="A" /> の閉集合は、<InlineMath math="S" /> を含む <InlineMath math="X" /> の閉集合 <InlineMath math="E" /> によって <InlineMath math="E \cap A" /> と表される。したがって <InlineMath math="\displaystyle \overline{S}^A = \bigcap_{E} (E \cap A) = \left( \bigcap_{E} E \right) \cap A = \overline{S} \cap A" /> である。ここで <InlineMath math="E" /> は <InlineMath math="S" /> を含む <InlineMath math="X" /> の閉集合全体を動く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                部分空間の閉包が、全体の閉包とどう関係するかを具体例で見ます。
            </p>
            <ContentBox type="example" title="Example 5.1-2 (部分空間での閉包)">
                <p><InlineMath math="X = \mathbb{R}" />、<InlineMath math="A = (0, 1]" />、<InlineMath math="S = (0, 1/2)" /> とする。<InlineMath math="S" /> の <InlineMath math="\mathbb{R}" /> での閉包は <InlineMath math="[0, 1/2]" /> であるから、Proposition 5.1-2 (2) より、<InlineMath math="A" /> における閉包は <InlineMath math="\overline{S}^A = [0, 1/2] \cap (0, 1] = (0, 1/2]" /> である。<InlineMath math="0 \notin A" /> であるから、<InlineMath math="0" /> は <InlineMath math="A" /> の中では <InlineMath math="S" /> の触点にならない。</p>
            </ContentBox>

            <p>
                部分空間の部分空間や、開集合・閉集合である部分空間では、開集合・閉集合の判定が簡単になります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-3 (部分空間の部分空間と開・閉部分空間)">
                <p>位相空間 <InlineMath math="X" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="B \subset A \subset X" /> とする。<InlineMath math="B" /> に <InlineMath math="A" /> の相対位相を入れたものと、<InlineMath math="B" /> に <InlineMath math="X" /> の相対位相を入れたものは一致する。</p>
                <p className="mt-2">(2) <InlineMath math="A" /> が <InlineMath math="X" /> の開集合ならば、<InlineMath math="V \subset A" /> が <InlineMath math="A" /> の開集合であることと <InlineMath math="X" /> の開集合であることは同値である。</p>
                <p className="mt-2">(3) <InlineMath math="A" /> が <InlineMath math="X" /> の閉集合ならば、<InlineMath math="F \subset A" /> が <InlineMath math="A" /> の閉集合であることと <InlineMath math="X" /> の閉集合であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A" /> の相対位相による <InlineMath math="B" /> の開集合は <InlineMath math="V \cap B" />（<InlineMath math="V" /> は <InlineMath math="A" /> の開集合）であり、<InlineMath math="V = U \cap A" />（<InlineMath math="U" /> は <InlineMath math="X" /> の開集合）と書けば <InlineMath math="V \cap B = U \cap A \cap B = U \cap B" /> である。これは <InlineMath math="X" /> の相対位相による <InlineMath math="B" /> の開集合に他ならない。</p>
                <p className="mt-2">(2) <InlineMath math="V" /> が <InlineMath math="A" /> の開集合ならば <InlineMath math="V = U \cap A" />（<InlineMath math="U" /> は <InlineMath math="X" /> の開集合）と書け、<InlineMath math="A" /> も <InlineMath math="X" /> の開集合であるから、<InlineMath math="V" /> は <InlineMath math="X" /> の開集合である。逆に <InlineMath math="V \subset A" /> が <InlineMath math="X" /> の開集合ならば、<InlineMath math="V = V \cap A" /> は <InlineMath math="A" /> の開集合である。</p>
                <p className="mt-2">(3) <InlineMath math="F" /> が <InlineMath math="A" /> の閉集合ならば、Proposition 5.1-2 (1) より <InlineMath math="F = E \cap A" />（<InlineMath math="E" /> は <InlineMath math="X" /> の閉集合）と書け、<InlineMath math="A" /> も <InlineMath math="X" /> の閉集合であるから、<InlineMath math="F" /> は <InlineMath math="X" /> の閉集合である。逆に <InlineMath math="F \subset A" /> が <InlineMath math="X" /> の閉集合ならば、<InlineMath math="F = F \cap A" /> は <InlineMath math="A" /> の閉集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                部分空間の位相が、よく知られた位相と一致する例を見ます。
            </p>
            <ContentBox type="example" title="Example 5.1-3 (整数全体の部分集合)">
                <p><InlineMath math="\mathbb{Z}" /> は <InlineMath math="\mathbb{R}" /> の閉集合である（補集合は開区間 <InlineMath math="(n, n + 1)" /> の和集合）。<InlineMath math="\mathbb{Z}" /> は離散位相をもつので、任意の部分集合 <InlineMath math="F \subset \mathbb{Z}" /> は <InlineMath math="\mathbb{Z}" /> の閉集合であり、Proposition 5.1-3 (3) より <InlineMath math="\mathbb{R}" /> の閉集合でもある。たとえば <InlineMath math="\{1, 3, 5, \dots\}" /> や <InlineMath math="\mathbb{N}" /> は <InlineMath math="\mathbb{R}" /> の閉集合である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">包含写像と遺伝的性質</h2>

            <p>
                部分空間への写像の連続性は、包含写像との合成を調べれば判定できます。これは、相対位相が包含写像による始位相であること（Example 3.4-1）から従います。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-4 (部分空間への写像の連続性)">
                <p>位相空間 <InlineMath math="X" /> の部分空間 <InlineMath math="A" /> と包含写像 <InlineMath math="i: A \hookrightarrow X" /> について、位相空間 <InlineMath math="Z" /> からの写像 <InlineMath math="g: Z \to A" /> が連続であることは、合成 <InlineMath math="i \circ g: Z \to X" /> が連続であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>相対位相は包含写像 <InlineMath math="i" /> による始位相である（Example 3.4-1）。よって Theorem 3.4-1 より、<InlineMath math="g" /> が連続であることは <InlineMath math="i \circ g" /> が連続であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                包含写像の普遍性を使うと、部分空間への写像の連続性を簡単に示せます。
            </p>
            <ContentBox type="example" title="Example 5.1-4 (放物線への写像)">
                <p>放物線 <InlineMath math="P = \{ (x, y) \in \mathbb{R}^2 \mid y = x^2 \}" /> を <InlineMath math="\mathbb{R}^2" /> の部分空間とする。写像 <InlineMath math="g: [0, 1] \to P" />、<InlineMath math="g(t) = (t, t^2)" /> について、<InlineMath math="i \circ g(t) = (t, t^2)" /> の成分 <InlineMath math="t" />、<InlineMath math="t^2" /> はともに連続であるから、Theorem 5.2-1 より <InlineMath math="i \circ g" /> は連続である。したがって Proposition 5.1-4 より、<InlineMath math="g" /> は <InlineMath math="P" /> への写像として連続である。</p>
            </ContentBox>

            <p>
                最後に、部分空間に引き継がれる性質（遺伝的な性質）を調べます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-5 (遺伝的性質)">
                <p>位相空間 <InlineMath math="X" /> の任意の部分空間 <InlineMath math="A" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> がハウスドルフ空間（異なる2点が互いに素な開集合で分離できる空間、第6章）ならば、<InlineMath math="A" /> もハウスドルフ空間である。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> が第1可算公理を満たすならば、<InlineMath math="A" /> も第1可算公理を満たす。</p>
                <p className="mt-2">(3) <InlineMath math="X" /> が第2可算公理を満たすならば、<InlineMath math="A" /> も第2可算公理を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="a \neq b" /> を <InlineMath math="A" /> の点とする。<InlineMath math="X" /> のハウスドルフ性より、<InlineMath math="a \in U" />、<InlineMath math="b \in V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす <InlineMath math="X" /> の開集合 <InlineMath math="U, V" /> がある。<InlineMath math="U \cap A" />、<InlineMath math="V \cap A" /> は <InlineMath math="A" /> の開集合で、<InlineMath math="a \in U \cap A" />、<InlineMath math="b \in V \cap A" /> であり、<InlineMath math="(U \cap A) \cap (V \cap A) = \emptyset" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="a \in A" /> とし、<InlineMath math="\{B_n\}" /> を <InlineMath math="X" /> における <InlineMath math="a" /> の可算な近傍基とする。<InlineMath math="A" /> における <InlineMath math="a" /> の近傍 <InlineMath math="N" /> は、<InlineMath math="X" /> の開集合 <InlineMath math="U" /> を用いて <InlineMath math="a \in U \cap A \subset N" /> と書け、ある <InlineMath math="B_n \subset U" /> があるから <InlineMath math="B_n \cap A \subset N" /> である。<InlineMath math="B_n \cap A" /> は <InlineMath math="A" /> における <InlineMath math="a" /> の近傍であるから、<InlineMath math="\{B_n \cap A\}" /> は可算な近傍基である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathcal{B}" /> を <InlineMath math="X" /> の可算開基とする。<InlineMath math="A" /> の開集合 <InlineMath math="V = U \cap A" />（<InlineMath math="U" /> は <InlineMath math="X" /> の開集合）と <InlineMath math="a \in V" /> について、<InlineMath math="a \in B \subset U" /> をみたす <InlineMath math="B \in \mathcal{B}" /> がある。このとき <InlineMath math="a \in B \cap A \subset V" /> である。したがって <InlineMath math="\{ B \cap A \mid B \in \mathcal{B} \}" /> は <InlineMath math="A" /> の可算開基である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                どの位相的性質も部分空間に遺伝するとは限りません。可分性が遺伝しない例を見ます。
            </p>
            <ContentBox type="example" title="Example 5.1-5 (遺伝的でない性質：可分性)">
                <p>可分性は部分空間に遺伝するとは限らない。<InlineMath math="\mathbb{R}" /> に開集合系 <InlineMath math="\mathcal{O} = \{\emptyset\} \cup \{ U \subset \mathbb{R} \mid 0 \in U \}" /> を入れる（0 を含む部分集合全体と空集合は位相をなす）。空でない開集合はすべて <InlineMath math="0" /> を含むので、<InlineMath math="\{0\}" /> の閉包は <InlineMath math="\mathbb{R}" /> であり、<InlineMath math="\mathbb{R}" /> は可分である。</p>
                <p className="mt-2">しかし部分空間 <InlineMath math="A = \mathbb{R} \setminus \{0\}" /> では、任意の <InlineMath math="S \subset A" /> について <InlineMath math="S \cup \{0\}" /> が <InlineMath math="\mathbb{R}" /> の開集合であるから、<InlineMath math="S = (S \cup \{0\}) \cap A" /> は <InlineMath math="A" /> の開集合である。よって <InlineMath math="A" /> は非可算な離散空間であり、可分でない（Example 4.3-3）。</p>
            </ContentBox>



            <p>
                部分空間の開集合や閉集合は、全体の中での開閉とは異なる場合があります。この点を整理します。
            </p>
            <ContentBox type="remark" title="開集合・閉集合の相対性">
                <p>部分空間 <InlineMath math="A" /> において開集合であることは、必ずしも全体の空間 <InlineMath math="X" /> で開集合であることを意味しません。同じ集合でも、どの空間の中で考えるかによって、開集合であったり閉集合であったりします。たとえば <InlineMath math="[0, 1/2)" /> は <InlineMath math="[0, 1]" /> の中では開集合ですが、<InlineMath math="\mathbb{R}" /> の中では開集合でも閉集合でもありません。<InlineMath math="A" /> が開集合（あるいは閉集合）であるとき、この区別が消えることを示したのが Proposition 5.1-3 です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で「部分空間（相対位相）」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「有限積位相の定義と普遍性」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>相対位相</strong>は、全体の空間の開集合を「切り取る」ことで得られる。</li>
                    <li>部分空間における性質（開・閉など）は、あくまでその空間内での相対的なものである。</li>
                    <li>T2や可算公理などは部分空間に引き継がれる（遺伝的性質）。</li>
                    <li>部分空間の閉集合は <InlineMath math="X" /> の閉集合と <InlineMath math="A" /> の共通部分であり、閉包は <InlineMath math="\overline{S}^A = \overline{S} \cap A" /> で与えられる。</li>
                    <li>部分空間への写像は、包含写像との合成が連続であれば連続である。</li>
                    <li>ハウスドルフ性と可算公理は遺伝的であるが、可分性は遺伝的でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
