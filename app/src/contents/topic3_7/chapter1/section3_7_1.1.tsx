import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SampleSpacesAndAlgebrasOfEvents() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                確率論は、結果が偶然に左右される現象を数学として扱う分野です。この最初の章では、コルモゴロフに始まる測度論的な枠組みで確率を定めます。その出発点は、起こりうる結果全体を集合として表し、「事象」をその部分集合として扱うことです。この節では、標本空間と事象を定め、集合演算に確率論的な意味を与えます。さらに、事象の族がもつべき構造（有限加法族）と、事象列の極限を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標本空間と事象</h2>

            <p className="leading-relaxed">
                サイコロを投げる、株価を観測する、といった偶然を含む操作を<b>試行</b>と呼びます。試行の結果は前もって決まりませんが、起こりうる結果の全体ははっきりしています。そこで、まずその全体を一つの集合として固定します。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (標本空間)">
                <p>試行の起こりうる結果全体の集合を<b>標本空間（sample space）</b>といい、<InlineMath math="\Omega" /> で表す。<InlineMath math="\Omega" /> の各元 <InlineMath math="\omega" /> を<b>標本点</b>または<b>根元事象</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (サイコロとコインの標本空間)">
                <p>サイコロを 1 回投げる試行の標本空間は <InlineMath math="\Omega = \{1, 2, 3, 4, 5, 6\}" /> である。コインを 2 回投げる試行では、表を <InlineMath math="H" />、裏を <InlineMath math="T" /> と書けば</p>
                <BlockMath math="\Omega = \{HH, HT, TH, TT\}" />
                <p>であり、4 個の標本点からなる。1 回目と 2 回目を区別するので、<InlineMath math="HT" /> と <InlineMath math="TH" /> は異なる標本点である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                「偶数の目が出る」のように、試行の結果について述べた主張は、それが成り立つ標本点の集合と同一視できます。こうして、主張どうしの「または」「かつ」「でない」は、集合の演算になります。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (事象と事象の演算)">
                <p><InlineMath math="\Omega" /> の部分集合で、確率を考える対象とするものを<b>事象（event）</b>という。<InlineMath math="\Omega" /> 自身を<b>全事象</b>、空集合 <InlineMath math="\emptyset" /> を<b>空事象</b>という。事象 <InlineMath math="A, B" /> に対し、次のように定める。</p>
                <p>(1) <b>和事象</b> <InlineMath math="A \cup B" />：<InlineMath math="A" /> と <InlineMath math="B" /> の少なくとも一方が起こる。</p>
                <p>(2) <b>積事象</b> <InlineMath math="A \cap B" />：<InlineMath math="A" /> と <InlineMath math="B" /> がともに起こる。</p>
                <p>(3) <b>余事象</b> <InlineMath math="A^c = \Omega \setminus A" />：<InlineMath math="A" /> が起こらない。</p>
                <p>(4) <b>差事象</b> <InlineMath math="A \setminus B = A \cap B^c" />：<InlineMath math="A" /> は起こるが <InlineMath math="B" /> は起こらない。</p>
                <p><InlineMath math="A \cap B = \emptyset" /> のとき、<InlineMath math="A" /> と <InlineMath math="B" /> は<b>排反（互いに素）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (サイコロでの事象の演算)">
                <p><InlineMath math="\Omega = \{1, \ldots, 6\}" /> で、「偶数の目」を <InlineMath math="A = \{2, 4, 6\}" />、「4 以上の目」を <InlineMath math="B = \{4, 5, 6\}" /> とする。このとき</p>
                <BlockMath math="\begin{aligned} A \cup B &= \{2, 4, 5, 6\}, \\ A \cap B &= \{4, 6\}, \\ A^c &= \{1, 3, 5\}, \\ A \setminus B &= \{2\} \end{aligned}" />
                <p>である。<InlineMath math="A^c" /> は「奇数の目」である。<InlineMath math="A" /> と <InlineMath math="\{1, 3\}" /> は排反である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (コインの無限回投げ)">
                <p>コインを無限回投げる試行では、表を 1、裏を 0 で表して、標本空間を 0 と 1 の無限列全体</p>
                <BlockMath math="\Omega = \{0,1\}^{\mathbb{N}} = \{\omega = (\omega_1, \omega_2, \ldots) : \omega_k \in \{0, 1\}\}" />
                <p>とする。「初めて表が出るのが <InlineMath math="n" /> 回目」という事象は</p>
                <BlockMath math="E_n = \{\omega : \omega_1 = \cdots = \omega_{n-1} = 0,\ \omega_n = 1\}" />
                <p>と書ける。<InlineMath math="E_1, E_2, \ldots" /> は互いに排反で、「いつかは表が出る」という事象はその和 <InlineMath math="\displaystyle \bigcup_{n=1}^\infty E_n" /> である。このように、可算無限個の事象の和を考える必要が自然に生じる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例で見たように、日常語の「または」「かつ」「でない」は、そのまま集合演算に翻訳されます。この対応を確認しておきます。
            </p>

            <ContentBox type="remark" title="確率論の言葉と集合演算の対応">
                <p>「少なくとも一方が起こる」は和集合、「両方とも起こる」は共通部分、「起こらない」は補集合、「同時には起こらない」は互いに素、「<InlineMath math="A" /> が起これば必ず <InlineMath math="B" /> も起こる」は包含 <InlineMath math="A \subset B" /> に対応します。ド・モルガンの法則 <InlineMath math="(A \cup B)^c = A^c \cap B^c" /> は、「少なくとも一方が起こる、ということはない」と「どちらも起こらない」が同じ意味であることを表しています。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">事象の代数（有限加法族）</h2>

            <p className="leading-relaxed">
                事象に確率を割り当てるとき、事象 <InlineMath math="A, B" /> に確率が与えられているなら、和事象や余事象にも確率が与えられていてほしいはずです。そこで、事象の族に「集合演算で閉じている」という構造を要求します。まず有限回の演算で閉じた族を定めます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 (有限加法族)">
                <p><InlineMath math="\Omega" /> の部分集合の族 <InlineMath math="\mathcal{A}" /> が次の 3 条件を満たすとき、<InlineMath math="\mathcal{A}" /> を<b>有限加法族（集合代数、事象の代数、algebra of sets）</b>という。</p>
                <p>(1) <InlineMath math="\Omega \in \mathcal{A}" />。</p>
                <p>(2) <InlineMath math="A \in \mathcal{A}" /> ならば <InlineMath math="A^c \in \mathcal{A}" />。</p>
                <p>(3) <InlineMath math="A, B \in \mathcal{A}" /> ならば <InlineMath math="A \cup B \in \mathcal{A}" />。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (半開区間の有限和の族)">
                <p><InlineMath math="\Omega = (0, 1]" /> とし、<InlineMath math="\mathcal{A}" /> を、互いに素な有限個の半開区間 <InlineMath math="(a_i, b_i]" />（<InlineMath math="0 \le a_i < b_i \le 1" />）の和として書ける集合と空集合の全体とする。<InlineMath math="\Omega = (0, 1]" /> 自身は 1 個の区間なので (1) が成り立つ。(3) については、2 つの有限和の和は区間を端点の順に並べ直して、重なる区間をつなげれば、再び互いに素な有限和になる。(2) については、<InlineMath math="0 \le a_1 < b_1 \le a_2 < b_2 \le \cdots \le a_k < b_k \le 1" /> と並べると、補集合は</p>
                <BlockMath math="(0, a_1] \cup (b_1, a_2] \cup \cdots \cup (b_k, 1]" />
                <p>（長さ 0 となる項は除く）であり、やはり <InlineMath math="\mathcal{A}" /> に属する。よって <InlineMath math="\mathcal{A}" /> は有限加法族である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義には和と補集合しか含めていませんが、共通部分や差もそこから作れます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (有限加法族の基本性質)">
                <p><InlineMath math="\mathcal{A}" /> を有限加法族とする。</p>
                <p>(1) <InlineMath math="\emptyset \in \mathcal{A}" /> である。</p>
                <p>(2) <InlineMath math="A, B \in \mathcal{A}" /> ならば <InlineMath math="A \cap B" />、<InlineMath math="A \setminus B" /> も <InlineMath math="\mathcal{A}" /> に属する。</p>
                <p>(3) <InlineMath math="A_1, \ldots, A_n \in \mathcal{A}" /> ならば <InlineMath math="\displaystyle \bigcup_{k=1}^n A_k" /> と <InlineMath math="\displaystyle \bigcap_{k=1}^n A_k" /> も <InlineMath math="\mathcal{A}" /> に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 条件 (1)(2) より <InlineMath math="\emptyset = \Omega^c \in \mathcal{A}" /> である。</p>
                <p>(2) ド・モルガンの法則より <InlineMath math="A \cap B = (A^c \cup B^c)^c" /> である。<InlineMath math="A^c, B^c \in \mathcal{A}" /> なので、条件 (3) と (2) から <InlineMath math="A \cap B \in \mathcal{A}" /> となる。また <InlineMath math="A \setminus B = A \cap B^c" /> なので、いま示したことから <InlineMath math="A \setminus B \in \mathcal{A}" /> である。</p>
                <p>(3) 和については <InlineMath math="n" /> に関する帰納法で、<InlineMath math="\displaystyle \bigcup_{k=1}^{n} A_k = \big(\bigcup_{k=1}^{n-1} A_k\big) \cup A_n" /> に条件 (3) を使えばよい。共通部分も (2) を使って同様に帰納法で示せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この性質を Example 1.1-4 の族で具体的に確かめておきます。
            </p>

            <ContentBox type="example" title="Example 1.1-5 (区間の族での確認)">
                <p>Example 1.1-4 の族で、<InlineMath math="A = (0, 1/2]" />、<InlineMath math="B = (1/4, 1]" /> とすると</p>
                <BlockMath math="A \cap B = (1/4, 1/2]" />
                <p>であり、これは 1 個の半開区間なので族に属する。また <InlineMath math="C = (1/4, 1/2]" /> に対して</p>
                <BlockMath math="(0, 1] \setminus C = (0, 1/4] \cup (1/2, 1]" />
                <p>も互いに素な 2 個の半開区間の和なので族に属する。Proposition 1.1-1 の主張どおりである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">事象列の上極限と下極限</h2>

            <p className="leading-relaxed">
                Example 1.1-3 のように、試行を無限に繰り返す状況では、「<InlineMath math="A_n" /> が無限回起こる」や「ある時点から先は <InlineMath math="A_n" /> がずっと起こる」といった事象を考えたくなります。これらは数列の上極限・下極限にならって、集合の演算で表せます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-4 (上極限事象と下極限事象)">
                <p>事象の列 <InlineMath math="A_1, A_2, \ldots" /> に対し</p>
                <BlockMath math="\begin{aligned} \limsup_{n\to\infty} A_n &= \bigcap_{n=1}^\infty \bigcup_{k=n}^\infty A_k, \\ \liminf_{n\to\infty} A_n &= \bigcup_{n=1}^\infty \bigcap_{k=n}^\infty A_k \end{aligned}" />
                <p>をそれぞれ<b>上極限事象</b>、<b>下極限事象</b>という。<InlineMath math="\omega \in \limsup A_n" /> は「無限個の <InlineMath math="n" /> について <InlineMath math="\omega \in A_n" />」と同値であり、<InlineMath math="\omega \in \liminf A_n" /> は「ある <InlineMath math="n" /> から先のすべての <InlineMath math="k" /> について <InlineMath math="\omega \in A_k" />」と同値である。両者が一致するとき、その集合を <InlineMath math="\lim A_n" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-6 (交互に変わる事象列)">
                <p><InlineMath math="\Omega = \mathbb{R}" /> で、<InlineMath math="n" /> が奇数のとき <InlineMath math="A_n = [0, 1]" />、偶数のとき <InlineMath math="A_n = [1, 2]" /> とする。どの <InlineMath math="n" /> についても <InlineMath math="\displaystyle \bigcup_{k \ge n} A_k = [0, 2]" />、<InlineMath math="\displaystyle \bigcap_{k \ge n} A_k = \{1\}" /> なので</p>
                <BlockMath math="\limsup_{n\to\infty} A_n = [0, 2], \qquad \liminf_{n\to\infty} A_n = \{1\}" />
                <p>である。たとえば <InlineMath math="1/2" /> は奇数番目の <InlineMath math="A_n" /> に無限回属するが、偶数番目には属さないので、上極限には入るが下極限には入らない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                上極限と下極限の間には、次の基本的な関係があります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (上極限と下極限の関係)">
                <p>事象の列 <InlineMath math="\{A_n\}" /> について次が成り立つ。</p>
                <p>(1) <InlineMath math="\displaystyle \liminf_n A_n \subset \limsup_n A_n" />。</p>
                <p>(2) <InlineMath math="A_1 \subset A_2 \subset \cdots" /> ならば <InlineMath math="\displaystyle \liminf_n A_n = \limsup_n A_n = \bigcup_{n=1}^\infty A_n" />。</p>
                <p>(3) <InlineMath math="A_1 \supset A_2 \supset \cdots" /> ならば <InlineMath math="\displaystyle \liminf_n A_n = \limsup_n A_n = \bigcap_{n=1}^\infty A_n" />。</p>
                <p>(4) <InlineMath math="\displaystyle \left(\limsup_n A_n\right)^c = \liminf_n A_n^c" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\omega \in \liminf A_n" /> なら、ある <InlineMath math="n_0" /> があって <InlineMath math="k \ge n_0" /> のすべてで <InlineMath math="\omega \in A_k" /> である。とくに無限個の <InlineMath math="k" /> で <InlineMath math="\omega \in A_k" /> なので、<InlineMath math="\omega \in \limsup A_n" /> である。</p>
                <p>(2) 増加列では <InlineMath math="\displaystyle \bigcap_{k \ge n} A_k = A_n" />、<InlineMath math="\displaystyle \bigcup_{k \ge n} A_k = \bigcup_{k=1}^\infty A_k" /> である。よって下極限は <InlineMath math="\displaystyle \bigcup_n A_n" />、上極限も <InlineMath math="\displaystyle \bigcap_n \bigcup_k A_k = \bigcup_k A_k" /> となる。</p>
                <p>(3) 減少列では <InlineMath math="\displaystyle \bigcap_{k \ge n} A_k = \bigcap_{k=1}^\infty A_k" />、<InlineMath math="\displaystyle \bigcup_{k \ge n} A_k = A_n" /> である。よって下極限は <InlineMath math="\displaystyle \bigcap_k A_k" />、上極限も <InlineMath math="\displaystyle \bigcap_n A_n" /> となる。</p>
                <p>(4) ド・モルガンの法則を 2 回使うと</p>
                <BlockMath math="\Big(\bigcap_{n=1}^\infty \bigcup_{k=n}^\infty A_k\Big)^c = \bigcup_{n=1}^\infty \bigcap_{k=n}^\infty A_k^c" />
                <p>であり、右辺は <InlineMath math="\liminf A_n^c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (3) を使う例を見ておきます。区間が 1 点に縮んでいくように見えても、極限の集合が空になることがあります。
            </p>

            <ContentBox type="example" title="Example 1.1-7 (縮んでいく開区間)">
                <p><InlineMath math="\Omega = \mathbb{R}" />、<InlineMath math="A_n = (0, 1/n)" /> とする。これは減少列なので、Proposition 1.1-2 (3) より上極限と下極限はともに <InlineMath math="\displaystyle \bigcap_n (0, 1/n)" /> に等しい。<InlineMath math="x > 0" /> なら <InlineMath math="1/n \le x" /> となる <InlineMath math="n" /> があるので <InlineMath math="x \notin A_n" /> であり、<InlineMath math="x \le 0" /> はどの <InlineMath math="A_n" /> にも属さない。したがって</p>
                <BlockMath math="\limsup_{n\to\infty} A_n = \liminf_{n\to\infty} A_n = \emptyset" />
                <p>である。区間の左端 0 は開いているので、0 も極限に含まれない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                上極限事象は、確率論ではとりわけ重要な役割を果たします。
            </p>

            <ContentBox type="remark" title="「無限回起こる」という事象">
                <p>上極限事象 <InlineMath math="\limsup A_n" /> は、英語で <InlineMath math="\{A_n \text{ i.o.}\}" />（infinitely often、無限回）とも書かれます。たとえば <InlineMath math="A_n" /> を「<InlineMath math="n" /> 回目に表が出る」とすれば、<InlineMath math="\limsup A_n" /> は「表が無限回出る」という事象です。この事象の確率が 0 か 1 かを判定するのが、§8.1 のボレル＝カンテリの補題です。また (4) は、「無限回起こる、ということはない」が「ある時点から先は起こらない」と同じ意味であることを表しています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「標本空間と事象の代数」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「<InlineMath math="\sigma" />-加法族の定義と例」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>試行の結果全体を標本空間 <InlineMath math="\Omega" /> とし、事象をその部分集合として扱う。</li>
                    <li>「または」「かつ」「でない」は和集合・共通部分・補集合に対応する。</li>
                    <li>有限加法族は全体を含み、補集合と有限和で閉じた族であり、共通部分と差でも閉じる。</li>
                    <li>上極限事象は「無限回起こる」、下極限事象は「ある時点から先はずっと起こる」事象である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
