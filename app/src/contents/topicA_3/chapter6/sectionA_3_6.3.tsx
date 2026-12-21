import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1 } from '../figures/Figures';

export default function OmegaRegularLanguagesAndBuchiAutomata() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでの語は、すべて有限の長さでした。しかし、終わらずに動き続けるシステム、たとえば、OS やネットワークのプロトコルの振る舞いは、無限に長い列として記述するのが自然です。「要求がいつかは必ず処理される」のような性質は、有限の語では表せず、無限の列の性質として述べます。この節では、オートマトンの理論を、無限に続く語に広げます。</p>

            <p className="leading-relaxed">まず、無限語と、その言語を定義します。次に、受理の条件を「受理状態を無限回通ること」に変えた、ビュッヒ・オートマトンを導入します。そして、ビュッヒ・オートマトンが受理する言語が、正規言語を使った <InlineMath math="UV^\omega" /> の形の有限個の和集合に一致することを示し、閉包性と、決定性の限界を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限語と <InlineMath math="\omega" /> 言語</h2>

            <ContentBox type="definition" title={<span>Definition 6.3-1 (無限語と <InlineMath math="\omega" /> 言語)</span>}>
                <p>アルファベット <InlineMath math="\Sigma" /> 上の<b>無限語（<InlineMath math="\omega" /> 語、infinite word）</b>とは、自然数の集合 <InlineMath math="\{1, 2, 3, \ldots\}" /> から <InlineMath math="\Sigma" /> への写像 <InlineMath math="w = w_1w_2w_3\cdots" /> のことである。無限語全体の集合を <InlineMath math="\Sigma^\omega" /> と書き、その部分集合を <b><InlineMath math="\omega" /> 言語</b>という。</p>
                <p className="mt-2">有限語の言語 <InlineMath math="V \subseteq \Sigma^+" />（空語を含まない）に対し、<InlineMath math="V" /> の語を無限に連接してできる無限語の集合を、次のように書く。</p>
                <BlockMath math="V^\omega = \{v_1v_2v_3\cdots \mid v_i \in V\}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.3-1 (無限語と <InlineMath math="\omega" /> 言語の例)</span>}>
                <p><InlineMath math="\Sigma = \{a, b\}" /> とする。<InlineMath math="a^\omega = aaa\cdots" /> と、<InlineMath math="(ab)^\omega = ababab\cdots" /> は、無限語である。<InlineMath math="V = \{a, ab\}" /> のとき、<InlineMath math="V^\omega" /> は、<InlineMath math="a" /> と <InlineMath math="ab" /> を無限に並べた語の集合で、<InlineMath math="b" /> が連続して現れず、最初の文字が <InlineMath math="a" /> である無限語の全体と一致する。また、有限語 <InlineMath math="u" /> と <InlineMath math="\omega" /> 言語 <InlineMath math="L" /> に対し、<InlineMath math="uL = \{uw \mid w \in L\}" /> と書く。たとえば <InlineMath math="b\,a^\omega = baaa\cdots" /> は、1 つの無限語である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ビュッヒ・オートマトン</h2>

            <p className="leading-relaxed">無限語を読む NFA の動きを考えます。無限語には「読み終わり」がないので、「最後の状態が受理状態かどうか」では、受理を決められません。そこで、「受理状態を無限回通る」ことを、受理の条件にします。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (ビュッヒ・オートマトン)">
                <p><b>ビュッヒ・オートマトン（Büchi automaton）</b>とは、NFA と同じ組 <InlineMath math="B = (Q, \Sigma, \delta, q_0, F)" /> のことである。無限語 <InlineMath math="w = w_1w_2\cdots" /> に対する <b>run</b> とは、状態の無限列 <InlineMath math="r_0r_1r_2\cdots" /> で、<InlineMath math="r_0 = q_0" /> かつ、すべての <InlineMath math="i \ge 1" /> について <InlineMath math="r_i \in \delta(r_{i-1}, w_i)" /> をみたすものである。<InlineMath math="B" /> が <InlineMath math="w" /> を<b>受理する</b>とは、run で、受理状態 <InlineMath math="F" /> の元が無限回現れるものが存在することである。<InlineMath math="B" /> が受理する無限語の全体を、<InlineMath math="L_\omega(B)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-2 (a が無限回現れる語)">
                <p><InlineMath math="\Sigma = \{a, b\}" /> 上で、状態 <InlineMath math="s_0, s_1" /> をもち、<InlineMath math="s_0" /> が初期状態、<InlineMath math="F = \{s_1\}" /> のビュッヒ・オートマトンを考える。文字 <InlineMath math="a" /> を読むと、どちらの状態からも <InlineMath math="s_1" /> へ、文字 <InlineMath math="b" /> を読むと、どちらの状態からも <InlineMath math="s_0" /> へ移る。この動きは決定的で、<InlineMath math="s_1" /> にいるのは、直前に <InlineMath math="a" /> を読んだときだけである。したがって、<InlineMath math="s_1" /> を無限回通ることは、<InlineMath math="a" /> が無限回現れることと同値で、受理する言語は「<InlineMath math="a" /> が無限回現れる語」の全体である。たとえば、<InlineMath math="(ab)^\omega" /> は受理され、<InlineMath math="a\,b^\omega" /> は受理されない。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>Example 6.3-2 のビュッヒ・オートマトン。二重丸が受理状態 <InlineMath math="s_1" /> で、この状態を無限回通る語だけが受理される。</>}>
                <Fig6_3_1 />
            </Figure>

            <p className="leading-relaxed">ビュッヒ・オートマトンが受理する言語は、正規言語を材料にした、簡単な形で表せます。受理状態を無限回通る run は、ある受理状態 <InlineMath math="q" /> を無限回通るので、語を、<InlineMath math="q" /> に初めて着くまでの部分と、<InlineMath math="q" /> から <InlineMath math="q" /> に戻ってくる部分の無限の繰り返しに、分解できます。</p>

            <ContentBox type="definition" title={<span>Definition 6.3-3 (<InlineMath math="\omega" /> 正規言語)</span>}>
                <p><InlineMath math="\omega" /> 言語 <InlineMath math="L \subseteq \Sigma^\omega" /> が <b><InlineMath math="\omega" /> 正規言語（<InlineMath math="\omega" />-regular language）</b>であるとは、正規言語 <InlineMath math="U_1, \ldots, U_k" /> と、空語を含まない正規言語 <InlineMath math="V_1, \ldots, V_k" /> が存在して、次の形に書けることをいう。</p>
                <BlockMath math="L = U_1V_1^\omega \cup \cdots \cup U_kV_k^\omega" />
            </ContentBox>

            <p className="leading-relaxed">ここで、ビュッヒ・オートマトンが受理する言語の形を、定理として述べます。</p>

            <ContentBox type="theorem" title={<span>Theorem 6.3-1 (ビュッヒ・オートマトンと <InlineMath math="\omega" /> 正規言語)</span>}>
                <p><InlineMath math="\omega" /> 言語 <InlineMath math="L" /> について、次の 2 つは同値である。</p>
                <p>(1) ある ビュッヒ・オートマトン <InlineMath math="B" /> が存在して、<InlineMath math="L = L_\omega(B)" /> となる。</p>
                <p>(2) <InlineMath math="L" /> は <InlineMath math="\omega" /> 正規言語である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ⇒ (2): <InlineMath math="B = (Q, \Sigma, \delta, q_0, F)" /> とする。各 <InlineMath math="q \in Q" /> について、<InlineMath math="B" /> を NFA とみて、<InlineMath math="q_0" /> から <InlineMath math="q" /> に至る語の集合を <InlineMath math="U_q" />、<InlineMath math="q" /> から <InlineMath math="q" /> に戻る空でない語の集合を <InlineMath math="V_q" /> とする。これらは、NFA が受理する言語なので、正規言語である。次の式を示す。</p>
                <BlockMath math="L_\omega(B) = \bigcup_{q \in F} U_qV_q^\omega" />
                <p className="mt-2">(<InlineMath math="\subseteq" />) <InlineMath math="w" /> の受理 run が、受理状態を無限回通るとする。<InlineMath math="Q" /> が有限なので、ある <InlineMath math="q \in F" /> が、run に無限回現れる。<InlineMath math="q" /> が現れる位置を <InlineMath math="i_1 < i_2 < \cdots" /> とすると、<InlineMath math="w_1\cdots w_{i_1} \in U_q" /> で、各 <InlineMath math="j" /> について <InlineMath math="w_{i_j+1}\cdots w_{i_{j+1}} \in V_q" /> である。よって <InlineMath math="w \in U_qV_q^\omega" /> である。</p>
                <p className="mt-2">(<InlineMath math="\supseteq" />) <InlineMath math="w = u v_1 v_2 \cdots" />（<InlineMath math="u \in U_q" />、<InlineMath math="v_j \in V_q" />、<InlineMath math="q \in F" />）とする。<InlineMath math="u" /> に対する <InlineMath math="q_0" /> から <InlineMath math="q" /> への経路と、各 <InlineMath math="v_j" /> に対する <InlineMath math="q" /> から <InlineMath math="q" /> への経路をつなぐと、<InlineMath math="w" /> の run ができ、<InlineMath math="q \in F" /> を無限回通る。</p>
                <p className="mt-2">(2) ⇒ (1): 概略を述べる。ビュッヒ・オートマトンが受理する言語の族は、和集合で閉じている（Theorem 6.3-2）ので、<InlineMath math="L = UV^\omega" /> の場合だけを考えればよい。<InlineMath math="U" /> を受理する NFA <InlineMath math="A_U" /> と、<InlineMath math="V" /> を受理する NFA <InlineMath math="A_V" /> をとる。<InlineMath math="A_V" /> は、初期状態 <InlineMath math="s" /> に入る遷移をもたないと仮定してよい。<InlineMath math="V" /> は空語を含まないので、<InlineMath math="s" /> は受理状態でない。そこで、次のようにビュッヒ・オートマトンを作る。まず、<InlineMath math="A_U" /> と <InlineMath math="A_V" /> の状態を並べる。次に、<InlineMath math="A_U" /> が受理状態に着いたときに、<InlineMath math="A_V" /> の最初の 1 文字を読み始められるように、<InlineMath math="s" /> から出る遷移を <InlineMath math="A_U" /> の受理状態にコピーする。また、<InlineMath math="A_V" /> の受理状態に着く遷移には、同じ文字で <InlineMath math="s" /> に戻る遷移を、もう 1 つ加える。受理状態は、<InlineMath math="\{s\}" /> だけにする。<InlineMath math="s" /> を無限回通ることは、<InlineMath math="V" /> の語を無限回読み切ることに対応するので、この <InlineMath math="B" /> は <InlineMath math="UV^\omega" /> を受理する。<InlineMath math="U" /> が空語を含む場合の場合分けなどの細部は省略する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.3-1 の式を、具体的なオートマトンに当てはめて、確かめてみます。</p>

            <ContentBox type="example" title={<span>Example 6.3-3 (Example 6.3-2 の言語を <InlineMath math="UV^\omega" /> の形で表す)</span>}>
                <p>Example 6.3-2 のオートマトンで、<InlineMath math="q = s_1" /> とおく。<InlineMath math="s_0" /> から <InlineMath math="s_1" /> に至る語は、<InlineMath math="a" /> で終わる語なので、<InlineMath math="U_{s_1} = \Sigma^*a" /> である。<InlineMath math="s_1" /> から <InlineMath math="s_1" /> に戻る空でない語も、<InlineMath math="a" /> で終わる語なので、<InlineMath math="V_{s_1} = \Sigma^*a" /> である。Theorem 6.3-1 の式により、受理する言語は <InlineMath math="\Sigma^*a\,(\Sigma^*a)^\omega" /> で、これは <InlineMath math="(\Sigma^*a)^\omega" /> に等しい。この言語は、<InlineMath math="a" /> が無限回現れる語の全体であり、<InlineMath math="(b^*a)^\omega" /> とも等しい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閉包性と決定性の限界</h2>

            <p className="leading-relaxed">有限語の場合、NFA の言語の族は、和集合と共通部分で閉じていました。ビュッヒ・オートマトンの場合も、和集合と共通部分で閉じていますが、共通部分の構成には、少し工夫が要ります。2 つのオートマトンを同時に動かし、どちらの受理状態にも無限回着くことを、確かめる必要があるからです。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (和集合と共通部分に関する閉包性)">
                <p>ビュッヒ・オートマトンが受理する <InlineMath math="\omega" /> 言語の族は、和集合と共通部分で閉じている。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B_1 = (Q_1, \Sigma, \delta_1, p_0, F_1)" /> と <InlineMath math="B_2 = (Q_2, \Sigma, \delta_2, q_0, F_2)" /> をとる。状態の集合 <InlineMath math="Q_1" /> と <InlineMath math="Q_2" /> は、共通部分をもたないとしてよい。</p>
                <p className="mt-2">和集合：新しい初期状態 <InlineMath math="r_0" /> を加え、<InlineMath math="r_0" /> から、<InlineMath math="p_0" /> と <InlineMath math="q_0" /> が文字 <InlineMath math="a" /> で移る先のすべてに、文字 <InlineMath math="a" /> で移れるようにする。受理状態は <InlineMath math="F_1 \cup F_2" /> とする。run は、<InlineMath math="B_1" /> の run か <InlineMath math="B_2" /> の run のどちらかになり、受理状態を無限回通ることは、そのどちらかの受理条件と同値である。</p>
                <p className="mt-2">共通部分：状態の集合を <InlineMath math="Q_1 \times Q_2 \times \{1, 2\}" /> とし、初期状態を <InlineMath math="(p_0, q_0, 1)" /> とする。文字 <InlineMath math="a" /> による遷移は、<InlineMath math="(p, q, i)" /> から <InlineMath math="(p', q', j)" /> への移動で、<InlineMath math="p' \in \delta_1(p, a)" />、<InlineMath math="q' \in \delta_2(q, a)" /> とし、第 3 成分は次の規則で決める。</p>
                <BlockMath math="j = \begin{cases} 2 & (i = 1,\ p \in F_1) \\ 1 & (i = 2,\ q \in F_2) \\ i & (\text{otherwise}) \end{cases}" />
                <p className="mt-2">受理状態は <InlineMath math="\{(p, q, 1) \mid p \in F_1\}" /> とする。受理 run が、この集合を無限回通れば、そのたびに第 3 成分は 2 に移り、再び 1 に戻るには、<InlineMath math="q \in F_2" /> となる状態を通る必要がある。したがって、<InlineMath math="F_1" /> と <InlineMath math="F_2" /> の両方を、無限回通る。逆に、両方を無限回通る run は、第 3 成分が 1 と 2 の間を無限回行き来し、受理状態を無限回通る。よって、積のオートマトンは <InlineMath math="L_\omega(B_1) \cap L_\omega(B_2)" /> を受理する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共通部分の構成を、具体的な 2 つの言語に当てはめます。</p>

            <ContentBox type="example" title="Example 6.3-4 (a も b も無限回現れる語)">
                <p>Example 6.3-2 のオートマトンと、文字 <InlineMath math="a" /> と <InlineMath math="b" /> の役割を入れ替えたオートマトンの共通部分は、「<InlineMath math="a" /> も <InlineMath math="b" /> も無限回現れる語」を受理する。Theorem 6.3-2 の構成による積のオートマトンの状態数は、<InlineMath math="2 \times 2 \times 2 = 8" /> である。たとえば <InlineMath math="(ab)^\omega" /> は、この言語に属し、<InlineMath math="a^\omega" /> は <InlineMath math="b" /> が現れないので属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">有限語の場合、決定性と非決定性は、受理できる言語の族が同じでした（部分集合構成）。ビュッヒ・オートマトンでは、そうなりません。非決定性は、本当に、力を増やします。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (決定性ビュッヒ・オートマトンの限界)">
                <p><InlineMath math="\Sigma = \{a, b\}" /> 上の、<InlineMath math="a" /> が有限回しか現れない無限語の全体 <InlineMath math="L_{\mathrm{fin}}" /> を受理する、決定性のビュッヒ・オートマトンは存在しない。一方、<InlineMath math="L_{\mathrm{fin}} = \Sigma^*b^\omega" /> は、<InlineMath math="\omega" /> 正規言語であり、したがってビュッヒ・オートマトンで受理できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>後半は、<InlineMath math="\Sigma^*" /> と <InlineMath math="\{b\}" /> が正規言語であることと、Theorem 6.3-1 による。前半を、背理法で示す。決定性のビュッヒ・オートマトン <InlineMath math="B" /> が <InlineMath math="L_{\mathrm{fin}}" /> を受理すると仮定する。決定的なので、各無限語に対する run は、ただ 1 つで、語の接頭辞だけで、途中までの状態が決まる。</p>
                <p className="mt-2"><InlineMath math="b^\omega \in L_{\mathrm{fin}}" /> なので、<InlineMath math="B" /> は <InlineMath math="b^\omega" /> を受理し、受理状態を無限回通る。よって、ある <InlineMath math="k_1 \ge 1" /> で、<InlineMath math="b^{k_1}" /> を読んだ直後の状態が受理状態になる。次に、語 <InlineMath math="b^{k_1}a\,b^\omega" /> を考える。この語も <InlineMath math="L_{\mathrm{fin}}" /> に属するので、同様に、ある <InlineMath math="k_2 \ge 1" /> で、<InlineMath math="b^{k_1}a\,b^{k_2}" /> を読んだ直後の状態が、受理状態になる。これをくり返して、無限語</p>
                <BlockMath math="w = b^{k_1}\,a\,b^{k_2}\,a\,b^{k_3}\,a\cdots" />
                <p className="mt-2">を作る。<InlineMath math="w" /> の run は、各接頭辞 <InlineMath math="b^{k_1}ab^{k_2}\cdots ab^{k_m}" /> を読み終えた時点で、受理状態にいる。決定性なので、これは、<InlineMath math="w" /> の run そのものである。したがって、受理状態を無限回通り、<InlineMath math="B" /> は <InlineMath math="w" /> を受理する。しかし、<InlineMath math="w" /> には <InlineMath math="a" /> が無限回現れるので、<InlineMath math="w \notin L_{\mathrm{fin}}" /> である。これは矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 6.3-1 の結果が、理論全体の中で、どのような意味をもつかを、補足しておきます。</p>

            <ContentBox type="remark" title="決定性と非決定性の違いと、さまざまな受理条件">
                <p>Proposition 6.3-1 は、ビュッヒ・オートマトンでは、決定性が非決定性より弱いことを示しています。有限語の場合に成り立っていた部分集合構成は、無限語の場合に、そのままでは使えません。「受理状態を無限回通る」という条件は、各時刻の状態の集合だけからは、決められないからです。</p>
                <p className="mt-2">この弱さを、受理条件を変えて解消する方法があります。受理状態の集合の組で条件を決める、ミュラー・オートマトンやラビン・オートマトンなどでは、決定性のものと非決定性のものが、同じ <InlineMath math="\omega" /> 正規言語の族を受理します（マクノートンの定理）。ただし、ビュッヒ・オートマトンから決定性の別の受理条件のオートマトンへの変換は、状態数が指数関数以上に増える、複雑なものになります。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、<InlineMath math="\omega" /> 語も含めた「語の性質」を、論理式で記述します。そこでは、オートマトンの言語と論理の言語が、ぴったり一致します。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無限語の集合 <InlineMath math="\Sigma^\omega" /> の部分集合を <InlineMath math="\omega" /> 言語という。ビュッヒ・オートマトンは、受理状態を無限回通る run があるとき、無限語を受理する。</li>
                    <li>ビュッヒ・オートマトンが受理する言語は、<InlineMath math="UV^\omega" /> の形（<InlineMath math="U, V" /> は正規）の言語の有限個の和集合、すなわち <InlineMath math="\omega" /> 正規言語に一致する。</li>
                    <li>ビュッヒ・オートマトンの言語の族は、和集合と共通部分で閉じる。共通部分は、フラグを加えた積のオートマトンで作る。</li>
                    <li>決定性のビュッヒ・オートマトンは、非決定性のものより弱い。「<InlineMath math="a" /> が有限回しか現れない」言語は、決定性では受理できない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
