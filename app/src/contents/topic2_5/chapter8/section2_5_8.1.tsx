import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConnectednessDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                位相空間における<strong>連結性 (Connectedness)</strong> とは、直感的には「空間が1つの塊になっていて、バラバラに分かれていない」という性質を指します。
                ユークリッド空間における「区間」の概念を一般の位相空間へと抽象化したものであり、解析学における「中間値の定理」の成立基盤となる極めて重要な概念です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連結性の定義</h2>

            <p>
                連結性を定義するためには、まず「空間を2つの開集合で綺麗に分けることができるか」という視点を導入すると分かりやすくなります。
            </p>

            <ContentBox type="definition" title="Definition 8.1-1 (連結空間)">
                <p>
                    位相空間 <InlineMath math="X" /> が<strong>連結 (Connected)</strong> であるとは、
                    次の条件を満たすような、互いに素で空でない 2 つの開集合 <InlineMath math="U, V \subset X" /> が存在しないことをいう：
                </p>
                <BlockMath math="X = U \cup V, \quad U \cap V = \emptyset, \quad U \neq \emptyset, V \neq \emptyset" />
                <p className="mt-4">
                    連結でない空間を<strong>非連結 (Disconnected)</strong> と呼び、
                    条件を満たす開集合の対 <InlineMath math="(U, V)" /> を <InlineMath math="X" /> の<strong>分割 (Separation)</strong> と呼ぶ。
                </p>
            </ContentBox>

            <p className="mt-4">
                定義が抽象的ですので、まずは非連結な空間の例を見て、何が「バラバラであること」を意味するのかを理解しましょう。
            </p>

            <ContentBox type="example" title="Example 8.1-1 (非連結な空間)">
                <p>
                    実数直線 <InlineMath math="\mathbb{R}" /> の部分集合 <InlineMath math="X = [0, 1] \cup [2, 3]" /> を考える（相対位相を入れる）。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-2 ml-4">
                    <li><InlineMath math="U = [0, 1]" />, <InlineMath math="V = [2, 3]" /> とおくと、これらは <InlineMath math="X" /> における開集合である。</li>
                    <li><InlineMath math="U \cup V = X" />, <InlineMath math="U \cap V = \emptyset" /> であり、ともに空でない。</li>
                </ul>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                    このように、集合が物理的に離れている場合、それらを「開集合」という枠組みで互いに干渉することなく分離できるため、非連結となる。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同値な定義</h2>

            <p>
                連結性の定義は、補集合の概念を用いることで「開かつ閉な集合（Clopen set）」の言葉で言い換えることができます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (連結性の同値条件)">
                <p>位相空間 <InlineMath math="X" /> に対して、次の3条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> は連結である。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> の開かつ閉な部分集合は、空集合 <InlineMath math="\emptyset" /> と全体集合 <InlineMath math="X" /> のみである。</p>
                <p className="mt-2">(3) <InlineMath math="X" /> から2点離散空間 <InlineMath math="\{0, 1\}" /> への連続写像は定数写像に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\iff" /> (2)：<InlineMath math="X" /> が非連結であることと、自明でない（<InlineMath math="\emptyset" /> でも <InlineMath math="X" /> でもない）開かつ閉な集合が存在することが同値であることを示す。<InlineMath math="X" /> が非連結であるとし、分割 <InlineMath math="(U, V)" /> をとる。<InlineMath math="U" /> は開集合であり、補集合 <InlineMath math="X \setminus U = V" /> も開集合であるから、<InlineMath math="U" /> は閉集合でもある。<InlineMath math="U \neq \emptyset" /> かつ <InlineMath math="U \neq X" />（<InlineMath math="V \neq \emptyset" /> より）であるから、<InlineMath math="U" /> は自明でない開かつ閉な集合である。逆に、自明でない開かつ閉な集合 <InlineMath math="A" /> があるとき、<InlineMath math="U = A" />、<InlineMath math="V = X \setminus A" /> はともに開集合で、<InlineMath math="U \cup V = X" />、<InlineMath math="U \cap V = \emptyset" />、<InlineMath math="U \neq \emptyset" />、<InlineMath math="V \neq \emptyset" /> をみたすから、<InlineMath math="(U, V)" /> は分割であり、<InlineMath math="X" /> は非連結である。</p>
                <p className="mt-2">(2) <InlineMath math="\Longrightarrow" /> (3)：<InlineMath math="f: X \to \{0, 1\}" /> を連続写像とする。<InlineMath math="f^{-1}(\{0\})" /> と <InlineMath math="f^{-1}(\{1\})" /> はともに開集合で、互いの補集合であるから、<InlineMath math="f^{-1}(\{0\})" /> は開かつ閉である。(2) より <InlineMath math="f^{-1}(\{0\}) = \emptyset" /> または <InlineMath math="X" /> であり、<InlineMath math="f" /> は定数写像である。</p>
                <p className="mt-2">(3) <InlineMath math="\Longrightarrow" /> (2)：<InlineMath math="A" /> を開かつ閉な部分集合とし、<InlineMath math="f(x) = 1" />（<InlineMath math="x \in A" />）、<InlineMath math="f(x) = 0" />（<InlineMath math="x \notin A" />）と定める。<InlineMath math="\{0, 1\}" /> の開集合 <InlineMath math="\emptyset, \{0\}, \{1\}, \{0, 1\}" /> の逆像は <InlineMath math="\emptyset, X \setminus A, A, X" /> であり、いずれも開集合であるから <InlineMath math="f" /> は連続である。(3) より <InlineMath math="f" /> は定数写像であり、<InlineMath math="A = \emptyset" /> または <InlineMath math="A = X" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                連続写像による像を使うと、空間が連結でないことを示せます。
            </p>
            <ContentBox type="example" title="Example 8.1-2 (連続写像による非連結性の判定)">
                <p>Example 8.1-1 の <InlineMath math="X = [0, 1] \cup [2, 3]" /> について、<InlineMath math="f(x) = 0" />（<InlineMath math="x \in [0, 1]" />）、<InlineMath math="f(x) = 1" />（<InlineMath math="x \in [2, 3]" />）は <InlineMath math="X" /> から <InlineMath math="\{0, 1\}" /> への連続写像であり、定数でない。したがって Proposition 8.1-1 (3) より、<InlineMath math="X" /> は連結でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">具体例</h2>

            <p>
                連結性の最も身近で重要な例は、実数直線の「区間」です。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (実数直線の連結部分集合)">
                <p>実数直線 <InlineMath math="\mathbb{R}" /> の部分集合 <InlineMath math="A" /> が（相対位相に関して）連結であるための必要十分条件は、<InlineMath math="A" /> が区間であること、すなわち <InlineMath math="a, b \in A" />、<InlineMath math="a < c < b" /> ならば <InlineMath math="c \in A" /> であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Longrightarrow" />) <InlineMath math="A" /> が区間でないとすると、<InlineMath math="a, b \in A" />、<InlineMath math="a < c < b" />、<InlineMath math="c \notin A" /> をみたす <InlineMath math="a, b, c" /> がある。<InlineMath math="U = (-\infty, c) \cap A" />、<InlineMath math="V = (c, \infty) \cap A" /> は <InlineMath math="A" /> の空でない開集合であり、<InlineMath math="c \notin A" /> より <InlineMath math="A = U \cup V" />、<InlineMath math="U \cap V = \emptyset" /> となるから、<InlineMath math="A" /> は連結でない。</p>
                <p className="mt-2">(<InlineMath math="\Longleftarrow" />) <InlineMath math="A" /> を区間とし、<InlineMath math="A" /> が連結でないと仮定して、分割 <InlineMath math="(U, V)" /> をとる。<InlineMath math="a \in U" />、<InlineMath math="b \in V" /> をとり、<InlineMath math="a < b" /> としてよい。<InlineMath math="A" /> は区間であるから <InlineMath math="[a, b] \subset A" /> である。<InlineMath math="c = \sup (U \cap [a, b])" /> とおくと、<InlineMath math="c \in [a, b] \subset A" /> である。</p>
                <p className="mt-2"><InlineMath math="c \in U" /> のとき、<InlineMath math="U" /> は <InlineMath math="A" /> の開集合であるから、ある <InlineMath math="\varepsilon > 0" /> で <InlineMath math="(c - \varepsilon, c + \varepsilon) \cap A \subset U" /> となる。<InlineMath math="c \in U" />、<InlineMath math="b \in V" /> より <InlineMath math="c \neq b" /> であるから <InlineMath math="c < b" /> であり、<InlineMath math="c" /> より大きく <InlineMath math="b" /> 以下の点は <InlineMath math="[a, b] \subset A" /> に属し <InlineMath math="U" /> に入るから、<InlineMath math="c = \sup" /> に反する。</p>
                <p className="mt-2"><InlineMath math="c \in V" /> のとき、<InlineMath math="V" /> も開集合であるから <InlineMath math="(c - \varepsilon, c + \varepsilon) \cap A \subset V" /> となる <InlineMath math="\varepsilon > 0" /> がある。<InlineMath math="a \in U" /> より <InlineMath math="c \neq a" /> であるから <InlineMath math="c > a" /> であり、<InlineMath math="c = \sup" /> より <InlineMath math="x \in U \cap [a, b]" /> で <InlineMath math="x > c - \varepsilon" /> となるものがある。<InlineMath math="x \leq c" /> であるから <InlineMath math="x \in (c - \varepsilon, c + \varepsilon) \cap A \subset V" /> となり、<InlineMath math="U \cap V = \emptyset" /> に反する。いずれの場合も矛盾するから、<InlineMath math="A" /> は連結である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                連結な部分集合と、そうでない部分集合の具体例を比べます。
            </p>
            <ContentBox type="example" title="Example 8.1-3 (連結な部分集合と連結でない部分集合)">
                <p><InlineMath math="\mathbb{R}" /> 自身、開区間、閉区間、半開区間はすべて区間であるから連結である。一方、有理数全体 <InlineMath math="\mathbb{Q}" /> は区間でない（<InlineMath math="0, 1 \in \mathbb{Q}" /> だが <InlineMath math="1/\sqrt{2} \notin \mathbb{Q}" />）ので連結でない。実際、無理数 <InlineMath math="\alpha" />（たとえば <InlineMath math="\sqrt{2}" />）について <InlineMath math="U = (-\infty, \alpha) \cap \mathbb{Q}" />、<InlineMath math="V = (\alpha, \infty) \cap \mathbb{Q}" /> は <InlineMath math="\mathbb{Q}" /> の分割を与える。</p>
            </ContentBox>

            <p>
                連結集合の和集合や閉包の連結性は、連結性の議論で頻繁に使われます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.1-2 (連結集合の和集合と閉包)">
                <p>位相空間 <InlineMath math="X" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) 連結部分集合の族 <InlineMath math="\{A_\lambda\}" /> が共通の点 <InlineMath math="p" /> を含むならば、<InlineMath math="\displaystyle \bigcup_\lambda A_\lambda" /> は連結である。</p>
                <p className="mt-2">(2) <InlineMath math="A" /> を連結部分集合とし、<InlineMath math="A \subset B \subset \overline{A}" /> ならば、<InlineMath math="B" /> は連結である。特に <InlineMath math="\overline{A}" /> は連結である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 8.1-1 (3) を用いる。</p>
                <p className="mt-2">(1) <InlineMath math="f: \bigcup A_\lambda \to \{0, 1\}" /> を連続写像とする。各 <InlineMath math="A_\lambda" /> への制限は連続であり（Proposition 3.3-2）、<InlineMath math="A_\lambda" /> は連結であるから定数である。<InlineMath math="p \in A_\lambda" /> であるから、その値は <InlineMath math="f(p)" /> に等しい。よって <InlineMath math="f" /> は <InlineMath math="\bigcup A_\lambda" /> 全体で定数 <InlineMath math="f(p)" /> をとる。</p>
                <p className="mt-2">(2) <InlineMath math="f: B \to \{0, 1\}" /> を連続写像とする。<InlineMath math="A" /> は連結であるから <InlineMath math="f|_A" /> は定数 <InlineMath math="c" /> である。<InlineMath math="b \in B" /> で <InlineMath math="f(b) \neq c" /> となるものがあったとする。<InlineMath math="f^{-1}(\{f(b)\})" /> は <InlineMath math="B" /> の開集合であるから、<InlineMath math="X" /> の開集合 <InlineMath math="W" /> を用いて <InlineMath math="W \cap B" /> と書け、<InlineMath math="b \in W" /> である。<InlineMath math="b \in \overline{A}" /> より <InlineMath math="W \cap A \neq \emptyset" /> であり、<InlineMath math="a \in W \cap A" /> をとると <InlineMath math="a \in W \cap B" /> より <InlineMath math="f(a) = f(b) \neq c" /> となるが、<InlineMath math="a \in A" /> より <InlineMath math="f(a) = c" /> であり矛盾する。よって <InlineMath math="f" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                閉包をとっても連結性が保たれることを、例で確かめます。
            </p>
            <ContentBox type="example" title="Example 8.1-4 (閉包による連結性の判定)">
                <p><InlineMath math="A = (0, 1)" /> は連結である（Theorem 8.1-1）。<InlineMath math="A \subset [0, 1) \subset \overline{A} = [0, 1]" /> であるから、Proposition 8.1-2 (2) より、<InlineMath math="[0, 1)" /> や <InlineMath math="[0, 1]" /> も連結である。</p>
            </ContentBox>


            <p>
                連結性に関しては、実数の完備性が本質的な役割を果たしています。
            </p>
            <ContentBox type="remark" title="連結性と完備性の関係">
                <p>
                    実数直線が連結であることを証明するには、「実数の連続性（完備性）」、例えば上限の存在公理などが必要になります。
                    有理数全体 <InlineMath math="\mathbb{Q}" /> が非連結であるのは、そこに「無理数という穴」があいているからだと解釈できます。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「連結空間の定義と例」の内容を、次にまとめます。続く §8.2 では「連続写像と連結性」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>連結性</strong>：空でない2つの開集合に「分割」できない性質。</li>
                    <li><strong>開閉集合</strong>：連結空間では、開かつ閉な集合は空集合と全体集合しかない。</li>
                    <li><strong>実数直線</strong>：連結な部分集合は、ちょうど「区間」と呼ばれるものに限られる。</li>
                    <li><InlineMath math="\mathbb{R}" /> の連結な部分集合は、区間に限られる。</li>
                    <li>共通点をもつ連結集合の和集合や、連結集合の閉包は連結である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
