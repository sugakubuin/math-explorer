import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SigmaAlgebrasAndExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.1 の有限加法族は有限回の集合演算で閉じていますが、「いつかは表が出る」や「無限回起こる」のような事象は、可算無限回の演算で作られます。この節では、可算回の演算で閉じた集合族である <InlineMath math="\sigma" />-加法族を導入し、それが確率を定義する事象の範囲を決めることを見ます。さらに、集合族が生成する <InlineMath math="\sigma" />-加法族と、実数の上のボレル <InlineMath math="\sigma" />-加法族を扱います。内容は3-3 測度論 Chapter 1 と同じですが、ここでは確率論の言葉で見直します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\sigma" />-加法族の公理</h2>

            <p className="leading-relaxed">
                有限加法族の条件 (3) を、可算無限個の和に強めます。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.2-1 (<InlineMath math="\sigma" />-加法族)</span>}>
                <p><InlineMath math="\Omega" /> の部分集合の族 <InlineMath math="\mathcal{F}" /> が次の 3 条件を満たすとき、<InlineMath math="\mathcal{F}" /> を <InlineMath math="\Omega" /> 上の <b><InlineMath math="\sigma" />-加法族（<InlineMath math="\sigma" />-algebra、完全加法族）</b>という。</p>
                <p>(1) <InlineMath math="\Omega \in \mathcal{F}" />。</p>
                <p>(2) <InlineMath math="A \in \mathcal{F}" /> ならば <InlineMath math="A^c \in \mathcal{F}" />。</p>
                <p>(3) <InlineMath math="A_1, A_2, \ldots \in \mathcal{F}" /> ならば <InlineMath math="\displaystyle \bigcup_{n=1}^\infty A_n \in \mathcal{F}" />。</p>
                <p>組 <InlineMath math="(\Omega, \mathcal{F})" /> を<b>可測空間</b>といい、<InlineMath math="\mathcal{F}" /> の元を<b>事象</b>（または可測集合）という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-1 (基本的な <InlineMath math="\sigma" />-加法族)</span>}>
                <p>(1) <InlineMath math="\{\emptyset, \Omega\}" /> は <InlineMath math="\sigma" />-加法族である。補集合をとると <InlineMath math="\emptyset" /> と <InlineMath math="\Omega" /> が入れ替わるだけで、どんな列の和も <InlineMath math="\emptyset" /> か <InlineMath math="\Omega" /> である。これは最小の <InlineMath math="\sigma" />-加法族である。</p>
                <p>(2) <InlineMath math="\Omega" /> のすべての部分集合の族（<b>冪集合</b>、<InlineMath math="2^\Omega" />、<InlineMath math="P(\Omega)" />、<InlineMath math="\mathfrak{P}(\Omega)" /> と書く）は、どんな集合演算でも閉じているので、最大の <InlineMath math="\sigma" />-加法族である。</p>
                <p>(3) 事象 <InlineMath math="A" /> を 1 つ決めて <InlineMath math="\mathcal{F}_A = \{\emptyset, A, A^c, \Omega\}" /> とおく。4 つの集合の補集合はまたこの 4 つのどれかで、どの和も <InlineMath math="\emptyset, A, A^c, \Omega" /> のいずれかになる（たとえば <InlineMath math="A \cup A^c = \Omega" />）。よって <InlineMath math="\mathcal{F}_A" /> は <InlineMath math="\sigma" />-加法族である。これは「<InlineMath math="A" /> が起こったかどうかだけがわかる」状況を表す。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有限加法族の場合（Proposition 1.1-1）と同じく、定義にない演算についても閉じていることがわかります。とくに、§1.1 の上極限・下極限が事象になることが重要です。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.2-1 (<InlineMath math="\sigma" />-加法族の閉包性)</span>}>
                <p><InlineMath math="\mathcal{F}" /> を <InlineMath math="\sigma" />-加法族とし、<InlineMath math="A, B, A_1, A_2, \ldots \in \mathcal{F}" /> とする。</p>
                <p>(1) <InlineMath math="\emptyset \in \mathcal{F}" /> で、<InlineMath math="\mathcal{F}" /> は有限加法族である。</p>
                <p>(2) <InlineMath math="\displaystyle \bigcap_{n=1}^\infty A_n \in \mathcal{F}" />、<InlineMath math="A \setminus B \in \mathcal{F}" />。</p>
                <p>(3) <InlineMath math="\displaystyle \limsup_n A_n \in \mathcal{F}" />、<InlineMath math="\displaystyle \liminf_n A_n \in \mathcal{F}" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\emptyset = \Omega^c \in \mathcal{F}" /> である。<InlineMath math="A, B \in \mathcal{F}" /> に対し、<InlineMath math="A_1 = A" />、<InlineMath math="A_2 = B" />、<InlineMath math="A_n = \emptyset" />（<InlineMath math="n \ge 3" />）とおけば、条件 (3) より <InlineMath math="\displaystyle A \cup B = \bigcup_n A_n \in \mathcal{F}" /> となる。よって <InlineMath math="\mathcal{F}" /> は有限加法族の条件を満たす。</p>
                <p>(2) ド・モルガンの法則より <InlineMath math="\displaystyle \bigcap_n A_n = \big(\bigcup_n A_n^c\big)^c" /> である。各 <InlineMath math="A_n^c" /> は <InlineMath math="\mathcal{F}" /> に属するので、右辺も <InlineMath math="\mathcal{F}" /> に属する。差については Proposition 1.1-1 (2) を使えばよい。</p>
                <p>(3) 各 <InlineMath math="n" /> について <InlineMath math="\displaystyle B_n = \bigcup_{k \ge n} A_k \in \mathcal{F}" /> であり、(2) より <InlineMath math="\displaystyle \limsup A_n = \bigcap_n B_n \in \mathcal{F}" /> である。同様に <InlineMath math="\displaystyle C_n = \bigcap_{k \ge n} A_k \in \mathcal{F}" /> なので、<InlineMath math="\displaystyle \liminf A_n = \bigcup_n C_n \in \mathcal{F}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                逆に、有限加法族であっても <InlineMath math="\sigma" />-加法族とは限りません。可算個の和をとる条件は本当に強い条件です。
            </p>

            <ContentBox type="example" title={<span>Example 1.2-2 (<InlineMath math="\sigma" />-加法族でない有限加法族)</span>}>
                <p><InlineMath math="\Omega = \mathbb{N} = \{1, 2, \ldots\}" /> とし、<InlineMath math="\mathcal{A}" /> を、有限集合であるか、補集合が有限集合であるような部分集合の全体とする。<InlineMath math="\Omega" /> は補集合 <InlineMath math="\emptyset" /> が有限なので <InlineMath math="\mathcal{A}" /> に属し、補集合をとる操作は「有限」と「補集合が有限」を入れ替えるだけである。2 つの和は、どちらかの補集合が有限ならその和の補集合も有限で、両方が有限なら和も有限である。よって <InlineMath math="\mathcal{A}" /> は有限加法族である。</p>
                <p>一方、各 <InlineMath math="\{2k\}" /> は有限集合なので <InlineMath math="\mathcal{A}" /> に属するが、その可算和である偶数全体 <InlineMath math="\{2, 4, 6, \ldots\}" /> は無限集合で、補集合（奇数全体）も無限集合である。したがって偶数全体は <InlineMath math="\mathcal{A}" /> に属さず、<InlineMath math="\mathcal{A}" /> は <InlineMath math="\sigma" />-加法族ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                なぜ可算和までを要求するのかを、確率論の観点から整理しておきます。
            </p>

            <ContentBox type="remark" title="可算和を要求する理由">
                <p>Example 1.1-3 の「いつかは表が出る」や、§1.1 の上極限「無限回起こる」は、可算無限個の事象の和や共通部分です。極限定理（大数の法則など）を述べるには、このような事象に確率を割り当てる必要があります。一方で、非可算個の和まで要求すると、たとえば <InlineMath math="[0,1]" /> 上で 1 点の確率がすべて 0 なのに全体の確率が 1、という自然な状況と両立しません。可算までという要求は、この 2 つの要請のちょうど釣り合う点です。定義は3-3 測度論 §1.1 のものと同じです。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">生成された <InlineMath math="\sigma" />-加法族</h2>

            <p className="leading-relaxed">
                実際には、確率を考えたい事象の族 <InlineMath math="\mathcal{G}" />（たとえば区間の全体）がまず与えられ、それを含む <InlineMath math="\sigma" />-加法族を作りたい、という場面がよくあります。そのための基本的な事実が次の命題です。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.2-2 (<InlineMath math="\sigma" />-加法族の共通部分)</span>}>
                <p><InlineMath math="\{\mathcal{F}_\lambda\}_{\lambda \in \Lambda}" /> を <InlineMath math="\Omega" /> 上の <InlineMath math="\sigma" />-加法族の族（添字集合 <InlineMath math="\Lambda" /> は任意で、空でないとする）とする。このとき <InlineMath math="\displaystyle \bigcap_{\lambda} \mathcal{F}_\lambda" /> は <InlineMath math="\sigma" />-加法族である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \mathcal{F} = \bigcap_\lambda \mathcal{F}_\lambda" /> とおく。すべての <InlineMath math="\lambda" /> で <InlineMath math="\Omega \in \mathcal{F}_\lambda" /> なので <InlineMath math="\Omega \in \mathcal{F}" /> である。<InlineMath math="A \in \mathcal{F}" /> なら、各 <InlineMath math="\lambda" /> で <InlineMath math="A \in \mathcal{F}_\lambda" />、したがって <InlineMath math="A^c \in \mathcal{F}_\lambda" /> なので <InlineMath math="A^c \in \mathcal{F}" /> である。<InlineMath math="A_1, A_2, \ldots \in \mathcal{F}" /> なら、各 <InlineMath math="\lambda" /> で <InlineMath math="\displaystyle \bigcup_n A_n \in \mathcal{F}_\lambda" /> なので <InlineMath math="\displaystyle \bigcup_n A_n \in \mathcal{F}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                冪集合 <InlineMath math="2^\Omega" /> はどんな族 <InlineMath math="\mathcal{G}" /> も含む <InlineMath math="\sigma" />-加法族なので、<InlineMath math="\mathcal{G}" /> を含む <InlineMath math="\sigma" />-加法族は少なくとも 1 つあります。それらすべての共通部分をとれば、Proposition 1.2-2 により最小のものが得られます。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.2-2 (生成された <InlineMath math="\sigma" />-加法族)</span>}>
                <p><InlineMath math="\mathcal{G}" /> を <InlineMath math="\Omega" /> の部分集合の族とする。<InlineMath math="\mathcal{G}" /> を含むすべての <InlineMath math="\sigma" />-加法族の共通部分を <InlineMath math="\sigma(\mathcal{G})" /> と書き、<InlineMath math="\mathcal{G}" /> が<b>生成する <InlineMath math="\sigma" />-加法族</b>という。<InlineMath math="\mathcal{G}" /> をその<b>生成系</b>という。<InlineMath math="\sigma(\mathcal{G})" /> は <InlineMath math="\mathcal{G}" /> を含む最小の <InlineMath math="\sigma" />-加法族である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-3 (有限分割が生成する <InlineMath math="\sigma" />-加法族)</span>}>
                <p><InlineMath math="\Omega" /> が互いに素な空でない集合 <InlineMath math="B_1, \ldots, B_k" /> の和に分割されているとする。<InlineMath math="I \subset \{1, \ldots, k\}" /> に対して <InlineMath math="\displaystyle B_I = \bigcup_{i \in I} B_i" />（<InlineMath math="B_\emptyset = \emptyset" />）とおき、<InlineMath math="\mathcal{H} = \{B_I : I \subset \{1, \ldots, k\}\}" /> とする。</p>
                <p><InlineMath math="\mathcal{H}" /> は <InlineMath math="\sigma" />-加法族である。実際、<InlineMath math="\Omega = B_{\{1, \ldots, k\}}" />、<InlineMath math="B_I^c = B_{I^c}" /> であり、和は <InlineMath math="\displaystyle \bigcup_n B_{I_n} = B_{\bigcup_n I_n}" /> となる。<InlineMath math="\mathcal{H}" /> は各 <InlineMath math="B_i" /> を含む。逆に <InlineMath math="B_1, \ldots, B_k" /> を含む <InlineMath math="\sigma" />-加法族は、それらの有限和 <InlineMath math="B_I" /> をすべて含む。よって</p>
                <BlockMath math="\sigma(\{B_1, \ldots, B_k\}) = \mathcal{H}" />
                <p>であり、その元の個数は <InlineMath math="2^k" /> である。<InlineMath math="k = 2" />、<InlineMath math="B_1 = A" />、<InlineMath math="B_2 = A^c" /> の場合が Example 1.2-1 (3) である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ボレル <InlineMath math="\sigma" />-加法族</h2>

            <p className="leading-relaxed">
                実数値をとる量の確率を考えるには、<InlineMath math="\mathbb{R}" /> の上の <InlineMath math="\sigma" />-加法族が必要です。「区間に入る確率」が考えられることは最低限の要求なので、開集合（とくに開区間）を含む最小の <InlineMath math="\sigma" />-加法族を採用します。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.2-3 (ボレル <InlineMath math="\sigma" />-加法族)</span>}>
                <p><InlineMath math="\mathbb{R}" /> の開集合全体が生成する <InlineMath math="\sigma" />-加法族を <b>ボレル <InlineMath math="\sigma" />-加法族（ボレル集合族、Borel <InlineMath math="\sigma" />-algebra）</b>といい、<InlineMath math="\mathcal{B}(\mathbb{R})" /> と書く。その元を<b>ボレル集合</b>という。同様に、<InlineMath math="\mathbb{R}^n" /> の開集合全体が生成する <InlineMath math="\sigma" />-加法族を <InlineMath math="\mathcal{B}(\mathbb{R}^n)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (ボレル集合の例)">
                <p>(1) 閉集合は開集合の補集合なのでボレル集合である。とくに 1 点集合 <InlineMath math="\{a\}" /> と閉区間 <InlineMath math="[a, b]" /> はボレル集合である。</p>
                <p>(2) 有理数全体 <InlineMath math="\mathbb{Q}" /> は可算集合なので、1 点集合の可算和 <InlineMath math="\displaystyle \bigcup_{q \in \mathbb{Q}}\{q\}" /> として書け、ボレル集合である。その補集合である無理数全体もボレル集合である。</p>
                <p>(3) 半開区間は <InlineMath math="\displaystyle [a, b) = \bigcap_{n=1}^\infty (a - 1/n, b)" /> と開区間の可算個の共通部分で書けるので、ボレル集合である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                確率変数を扱うときには、開集合全体よりも扱いやすい生成系があると便利です。次の定理は、半直線だけで <InlineMath math="\mathcal{B}(\mathbb{R})" /> が生成されることを示します。これは §2.1 で確率変数の判定条件を、§2.2 で分布関数による分布の決定を導くときに使います。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 1.2-1 (半直線による <InlineMath math="\mathcal{B}(\mathbb{R})" /> の生成)</span>}>
                <p><InlineMath math="\mathcal{P} = \{(-\infty, x] : x \in \mathbb{R}\}" /> とおくと、<InlineMath math="\sigma(\mathcal{P}) = \mathcal{B}(\mathbb{R})" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(-\infty, x]" /> は閉集合なのでボレル集合である。よって <InlineMath math="\mathcal{P} \subset \mathcal{B}(\mathbb{R})" /> であり、<InlineMath math="\sigma(\mathcal{P})" /> は最小性から <InlineMath math="\mathcal{B}(\mathbb{R})" /> に含まれる。</p>
                <p>逆向きの包含を示す。<InlineMath math="a < b" /> とすると、<InlineMath math="(a, b'] = (-\infty, b'] \setminus (-\infty, a]" /> は <InlineMath math="\sigma(\mathcal{P})" /> に属する。開区間は</p>
                <BlockMath math="(a, b) = \bigcup_{n=1}^\infty (a, b - 1/n]" />
                <p>と書けるので（<InlineMath math="b - 1/n \le a" /> となる項は空集合とする）、<InlineMath math="\sigma(\mathcal{P})" /> に属する。次に、<InlineMath math="\mathbb{R}" /> の任意の開集合 <InlineMath math="U" /> は、端点が有理数で <InlineMath math="U" /> に含まれる開区間の和である。実際、<InlineMath math="x \in U" /> なら <InlineMath math="(x - \delta, x + \delta) \subset U" /> となる <InlineMath math="\delta > 0" /> があり、<InlineMath math="x - \delta < p < x < q < x + \delta" /> となる有理数 <InlineMath math="p, q" /> をとれば <InlineMath math="x \in (p, q) \subset U" /> である。端点が有理数の開区間は可算個しかないので、<InlineMath math="U" /> はそれらの可算和であり、<InlineMath math="\sigma(\mathcal{P})" /> に属する。したがって <InlineMath math="\sigma(\mathcal{P})" /> は開集合全体を含む <InlineMath math="\sigma" />-加法族であり、<InlineMath math="\mathcal{B}(\mathbb{R}) \subset \sigma(\mathcal{P})" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の中で使った集合演算を、よく使う区間について具体的に書いておきます。
            </p>

            <ContentBox type="example" title="Example 1.2-5 (半直線から区間を作る)">
                <p><InlineMath math="a < b" /> とする。半直線 <InlineMath math="H_x = (-\infty, x]" /> を使うと</p>
                <BlockMath math="\begin{aligned} (a, b] &= H_b \setminus H_a, \\ (a, b) &= \textstyle\bigcup_{n} (H_{b - 1/n} \setminus H_a), \\ \{a\} &= \textstyle\bigcap_{n} (H_a \setminus H_{a - 1/n}), \\ [a, b] &= \{a\} \cup (a, b] \end{aligned}" />
                <p>と書ける。3 行目は、<InlineMath math="(a - 1/n, a]" /> の共通部分が <InlineMath math="\{a\}" /> であることによる。どの区間も半直線から可算回の集合演算で得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、なぜ <InlineMath math="\mathbb{R}" /> のすべての部分集合ではなく、ボレル集合だけを事象とするのかを説明しておきます。
            </p>

            <ContentBox type="remark" title="冪集合を事象族にしない理由">
                <p><InlineMath math="[0,1]" /> 上の「一様な」確率、つまり区間の確率がその長さに等しい確率を考えます。このとき、平行移動で確率が変わらず <InlineMath math="\sigma" />-加法性をもつような値を、<InlineMath math="[0,1]" /> のすべての部分集合に割り当てることはできません。選択公理を使うと、どんな値も矛盾を生むヴィタリ集合が構成できるからです（3-3 測度論 §1.5）。そこで、確率を割り当てる事象を、区間から可算回の演算で作られる集合、すなわちボレル集合に制限します。応用に現れる集合はほとんどすべてボレル集合なので、この制限で困ることはありません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「<InlineMath math="\sigma" />-加法族の定義と例」を学びました。大切な点を次に整理します。続く §1.3 では「確率測度の定義と基本性質」に進みます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\sigma" />-加法族は全体を含み、補集合と可算和で閉じた族であり、可算個の共通部分や上極限・下極限でも閉じる。</li>
                    <li>有限加法族でも <InlineMath math="\sigma" />-加法族とは限らない（有限集合と補有限集合の族）。</li>
                    <li>族 <InlineMath math="\mathcal{G}" /> を含む最小の <InlineMath math="\sigma" />-加法族 <InlineMath math="\sigma(\mathcal{G})" /> が存在し、有限分割からは <InlineMath math="2^k" /> 個の集合が生成される。</li>
                    <li>ボレル <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{B}(\mathbb{R})" /> は半直線 <InlineMath math="(-\infty, x]" /> の全体で生成される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
